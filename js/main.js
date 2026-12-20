// entry point: the page first, then the shared pieces. there is one page now; the old
// project pages (menkai.html, ...) send you to their place on it (index.html#menkai)
import { renderNav } from "./nav.js";
import { initLightbox } from "./lightbox.js";
import { roll } from "./roll.js";

// vercel web analytics, loaded as vercel's plain script (a browser can't import the npm package
// without a bundler, and that import stopped the whole page). vercel serves the script itself, so
// it only runs where vercel hosts the site; on github pages and locally it isn't loaded at all
if (!/(^|\.)github\.io$|^localhost$|^127\.0\.0\.1$/.test(location.hostname)) {
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  const s = document.createElement("script");
  s.defer = true;
  s.src = "/_vercel/insights/script.js";
  document.head.append(s);
}

// the contact links first: the home page lights the one whose page is open
renderNav();

if (document.body.dataset.page === "home") {
  const { renderHome } = await import("./home.js");
  renderHome();
}

roll();
initLightbox();
// everything is drawn: the prerender (tools/prerender.mjs) waits for this before it copies the page
document.documentElement.classList.add("reveal-ready");
