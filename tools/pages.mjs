// writes one page per project (little-desk.html, menkai.html, ...) from work.html,
// so every case study has a real address to share, with its own title and link preview.
// it also writes sitemap.xml and llms.txt (a plain-text guide to the site
// for ai tools). run it after adding or renaming a project, as part of:  node tools/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { WORKS } from "../js/data.js";
import { SITE as LINKS } from "../js/site.js";

const SITE = "https://mrlmegan.github.io/my-portfolio/";
const root = new URL("../", import.meta.url);
const template = readFileSync(new URL("work.html", root), "utf8");
const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const sentence = (s) => s.charAt(0).toUpperCase() + s.slice(1);

for (const w of WORKS) {
  const url = `${SITE}${w.slug}.html`;
  const title = `${w.name || w.title} · Megan Ulambayar`;
  const desc = attr(sentence(w.line));
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${attr(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${desc}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${attr(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${desc}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace('<body data-page="work">', `<body data-page="work" data-slug="${w.slug}">`)
    // a page that brings its own styles gets them up front, so its first paint is styled
    .replace('<link rel="stylesheet" href="css/style.css">', `<link rel="stylesheet" href="css/style.css">${w.custom ? `
  <link rel="stylesheet" href="css/${w.custom}.css">` : ""}`)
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

// ---- for search engines and ai tools
const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
// one page: the project addresses (menkai.html) only point back to it
const pages = [""];

writeFileSync(new URL("sitemap.xml", root), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join("\n")}
</urlset>
`);

const entry = (w) => {
  const lines = [`### ${w.title}`, "", `${sentence(strip(w.line))}`, "", `- case study: ${SITE}#${w.slug}`];
  if (w.role) lines.push(`- role: ${strip(w.role)}`);
  if (w.year) lines.push(`- year: ${w.year}`);
  if (w.client) lines.push(`- client: ${strip(w.client)}`);
  if (w.tags?.length) lines.push(`- tools: ${w.tags.join(", ")}`);
  if (w.status) lines.push(`- status: ${strip(w.status)}`);
  for (const l of w.links || []) lines.push(`- ${l.label}: ${l.href}`);
  return lines.join("\n");
};
writeFileSync(new URL("llms.txt", root), `# Megan Ulambayar

> Computer science student at UMass Amherst (class of 2029) working across software engineering and interface design: "i design interfaces, then i build them." This is Megan's portfolio of case studies.

Each case study page carries its full text in the HTML. Home: ${SITE}

## Development

${WORKS.filter((w) => w.kind === "dev" && !w.hidden).map(entry).join("\n\n")}

## Design

${WORKS.filter((w) => w.kind === "design" && !w.hidden).map(entry).join("\n\n")}

## Contact

- email: ${LINKS.email}
- linkedin: ${LINKS.linkedin}
- github: ${LINKS.github}
- resume: ${SITE}${LINKS.resume}
`);
console.log("sitemap.xml, llms.txt");
