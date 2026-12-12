// reads the width and height of every picture in assets/img and every video's still in
// assets/video (the little desk keeps its own)
// and writes them to js/sizes.js, so each page holds a picture's space before it loads.
// run it after adding or swapping a picture, as part of:  node tools/build.mjs
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const SKIP = ["little-desk"];

// width and height from the file's own header: png, jpeg and webp
function size(file) {
  const b = readFileSync(file);
  const ext = extname(file).toLowerCase();
  if (ext === ".png") return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (ext === ".webp") {
    const kind = b.toString("ascii", 12, 16);
    if (kind === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (kind === "VP8L") {
      const n = b.readUInt32LE(21);
      return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1];
    }
    if (kind === "VP8X") return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  }
  if (ext === ".jpg" || ext === ".jpeg") {
    // walk the markers to the first start-of-frame
    for (let i = 2; i < b.length; ) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  throw new Error(`can't read the size of ${file}`);
}

const sizes = {};
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP.includes(e.name)) walk(p); continue; }
    if (/\.(png|jpe?g|webp)$/i.test(e.name)) sizes[relative(root, p).split("\\").join("/")] = size(p);
  }
}
walk(join(root, "assets/img"));
walk(join(root, "assets/video"));

writeFileSync(join(root, "js/sizes.js"), `// every picture's width and height, written by tools/sizes.mjs. don't edit by hand.
export const SIZES = {
${Object.entries(sizes).map(([k, [w, h]]) => `  "${k}": [${w}, ${h}],`).join("\n")}
};

// width and height attributes for an <img>, so the page holds its space before it loads
export const wh = (src) => (SIZES[src] ? \` width="\${SIZES[src][0]}" height="\${SIZES[src][1]}"\` : "");
`);
console.log(`sizes.js (${Object.keys(sizes).length} pictures)`);
