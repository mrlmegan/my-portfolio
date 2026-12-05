// writes one page per project (little-desk.html, menkai.html, ...) from work.html,
// so every case study has a real address to share, with its own title and link preview.
// run it after adding or renaming a project:  node tools/pages.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { WORKS } from "../js/data.js";

const SITE = "https://mrlmegan.github.io/my-portfolio/";
const root = new URL("../", import.meta.url);
const template = readFileSync(new URL("work.html", root), "utf8");
const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const sentence = (s) => s.charAt(0).toUpperCase() + s.slice(1);

for (const w of WORKS) {
  const url = `${SITE}${w.slug}.html`;
  const title = `${w.title} · megan ulambayar`;
  const desc = attr(sentence(w.line));
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${attr(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${desc}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${attr(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${desc}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace('<body data-page="work">', `<body data-page="work" data-slug="${w.slug}">`)
    // work.html sends old ?p= links on to these pages; these pages stay put
    .replace(/\s*<script>\s*\/\/ old links[\s\S]*?<\/script>/, "");
  if (w.cover) {
    html = html
      .replace(/(<meta property="og:image" content=")[^"]*/, `$1${SITE}${w.cover.src}`)
      .replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, "");
  }
  writeFileSync(new URL(`${w.slug}.html`, root), html);
  console.log(`${w.slug}.html`);
}
