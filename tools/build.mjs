// rebuilds everything that's written from data.js: one page per project, the sitemap
// and llms.txt, then copies each page's drawn content into its html.  node tools/build.mjs
await import("./pages.mjs");
await import("./prerender.mjs");
