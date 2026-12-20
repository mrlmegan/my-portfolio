// copies what the scripts draw into the html files themselves, so search engines,
// link previews and ai tools that don't run javascript still read every page.
// the scripts redraw the same thing on load, so nothing changes for visitors.
//
// run it after changing data.js or any page:  node tools/build.mjs
// (it opens each page in headless edge, so it needs microsoft edge installed)
import { createServer } from "node:http";
import { readFileSync, writeFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { extname, join } from "node:path";
import { tmpdir } from "node:os";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { WORKS } from "../js/data.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const EDGE = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
].find(existsSync);
if (!EDGE) throw new Error("prerender needs microsoft edge installed");

// which parts of each page the scripts fill in
const PAGES = [
  { file: "index.html", mounts: ["index-list", "design-list", "view-about", "site-out", "rail-icons"] },
];

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".mp4": "video/mp4", ".woff2": "font/woff2" };
const server = createServer((req, res) => {
  const path = join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!path.startsWith(root) || !existsSync(path)) return res.writeHead(404).end();
  try {
    res.writeHead(200, { "content-type": TYPES[extname(path)] || "application/octet-stream" }).end(readFileSync(path));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const base = `http://127.0.0.1:${server.address().port}/`;
const profile = mkdtempSync(join(tmpdir(), "prerender-"));

// one headless edge for every page, driven through its devtools port
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const edge = spawn(EDGE, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--mute-audio", "--remote-debugging-port=0",
  `--user-data-dir=${profile}`, "--window-size=1440,900", "about:blank",
], { stdio: "ignore" });
let port;
for (let i = 0; i < 120 && !port; i++) {
  await sleep(250);
  try { port = readFileSync(join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch { /* not up yet */ }
}
if (!port) throw new Error("headless edge didn't start");
const tab = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page");
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((ok) => (ws.onopen = ok));
let seq = 0;
const waiting = new Map();
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && waiting.has(d.id)) waiting.get(d.id)(d.result);
};
const send = (method, params = {}) => new Promise((ok) => {
  waiting.set(++seq, ok);
  ws.send(JSON.stringify({ id: seq, method, params }));
});
const run = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true }))?.result?.value;
// reduced motion: counters land on their final numbers and nothing is caught mid-animation
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });

// the page as it stands once its scripts have run (main.js marks the page last of all)
async function rendered(file) {
  await send("Page.navigate", { url: base + file });
  await sleep(300);
  for (let i = 0; i < 100; i++) {
    if (await run(`document.readyState === "complete" && document.documentElement.classList.contains("reveal-ready")`)) break;
    await sleep(100);
  }
  await sleep(300);
  // the hover roll splits each name into two copies of every letter; readers that don't run
  // scripts would see "MMeennkkaaii", so write the plain name back. roll() splits it again on load
  await run(`document.querySelectorAll(".is-rolled").forEach((el) => {
    el.textContent = el.getAttribute("aria-label");
    el.classList.remove("is-rolled");
    el.removeAttribute("aria-label");
  })`);
  return run("document.documentElement.outerHTML");
}

// the element with this id, start tag to its own end tag
function element(html, id) {
  const open = html.search(new RegExp(`<([a-z]+)[^>]*\\sid="${id}"`));
  if (open < 0) return null;
  const tag = html.slice(open + 1).match(/^[a-z]+/)[0];
  const re = new RegExp(`<${tag}[\\s>]|</${tag}>`, "g");
  re.lastIndex = open + 1;
  let depth = 1;
  for (let m; (m = re.exec(html)); ) {
    depth += m[0][1] === "/" ? -1 : 1;
    if (depth === 0) return html.slice(open, m.index + m[0].length);
  }
  return null;
}
const inner = (el) => el.slice(el.indexOf(">") + 1, el.lastIndexOf("<"));

// leave out what only makes sense once the page is running: revealed-on-scroll,
// scrolled-nav and similar states, so the first paint matches what the scripts draw
const clean = (html) => html
  .replace(/ class="([^"]*)"/g, (_, c) => {
    const kept = c.split(/\s+/).filter((k) => k && !/^(is-in|is-scrolled|is-hidden|is-lit)$/.test(k)).join(" ");
    return kept ? ` class="${kept}"` : "";
  });

// put the drawn copy inside the empty mount, between markers so it can be redone
const PRE = /<!--pre-->[\s\S]*?<!--\/pre-->/;
function fill(src, id, content) {
  const el = element(src, id);
  if (!el) throw new Error(`no #${id}`);
  const start = el.slice(0, el.indexOf(">") + 1);
  const end = el.slice(el.lastIndexOf("<"));
  return src.replace(el, `${start}<!--pre-->${content}<!--/pre-->${end}`);
}

try {
  for (const { file, mounts } of PAGES) {
    let src = readFileSync(join(root, file), "utf8");
    // start from the empty page, so old copies never leak into the new one
    for (const id of ["site-nav", "site-footer", ...mounts]) {
      const el = element(src, id);
      if (el && PRE.test(el)) src = src.replace(el, el.replace(PRE, ""));
    }
    writeFileSync(join(root, file), src);

    const dom = await rendered(file);
    // nav and footer replace their placeholder outright, so their copy goes inside it
    const nav = element(dom, "site-nav");
    const foot = element(dom, "contact");
    // (the nav copy drops its id: the placeholder already has it, and the script swaps both out)
    if (nav) src = fill(src, "site-nav", "\n" + clean(nav).replace(' id="site-nav"', "") + "\n");
    if (foot) src = fill(src, "site-footer", "\n" + clean(foot) + "\n");
    for (const id of mounts) {
      const el = element(dom, id);
      if (!el || !inner(el).trim()) throw new Error(`${file}: #${id} came out empty`);
      src = fill(src, id, clean(inner(el)));
    }
    writeFileSync(join(root, file), src);
    console.log(`prerendered ${file}`);
  }
} finally {
  ws.close();
  edge.kill();
  server.close();
  await sleep(500);
  // edge lets go of its profile a moment after it closes
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); } catch { /* temp folder, the os clears it */ }
}
