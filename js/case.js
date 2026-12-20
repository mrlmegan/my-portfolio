// a project, on the stage.
//   dev work is a case study, kept lean: the name, one line, the way to get it (if there is
//   one), its picture, then each slide from data.js: a heading, its words, its pictures. a slide
//   can also tell versions apart (the little desk's three tries), as tabs.
//   design work is a gallery: the name, one line, its numbers in a thin bar, and the pieces.
// the page scrolls normally; nothing takes over the wheel. every project ends on a folder
// holding the next one, like the folders under the hero.
import { tabs } from "./tabs.js";
import { VISIBLE } from "./data.js";

const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const isVid = (src) => /\.mp4$/i.test(src);
const attr = (s) => String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// draws project w into mount; returns a function that takes it down again
export function renderCase(w, mount) {
  mount.setAttribute("aria-label", w.name);
  mount.className = `view view--case view--${w.kind}`;
  mount.innerHTML = (w.kind === "design" ? gallery(w) : head(w) + (w.slides || []).map(section).join("")) + next(w);
  tabs(mount);
  const io = playVisible(mount);
  return () => { io.disconnect(); mount.innerHTML = ""; };
}

function head(w) {
  const pic = w.screen ? { src: w.screen, alt: w.cover?.alt } : w.cover;
  const links = (w.links || []).map((l) => `<a class="pill pill--on" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label} <span aria-hidden="true">↗</span></a>`).join("");
  return `
    <header class="cs__head">
      <h1 class="cs__title">${w.name}</h1>
      <p class="cs__line">${w.line}</p>
      ${links ? `<p class="cs__links">${links}</p>` : ""}
    </header>
    ${pic ? `<figure class="cs__hero">${picture(pic, true)}</figure>` : ""}`;
}

// the end of every project: the hero's dock, with two folders: the next project, and say hi
// (which opens the same pop-up as the hero's)
const FOLDER = (glyph) => `<svg class="fold__svg" viewBox="0 0 72 60" aria-hidden="true">
  <path class="fold__back" d="M6 12 A5 5 0 0 1 11 7 H26.5 A4 4 0 0 1 29.4 8.2 L33 12 H61 A5 5 0 0 1 66 17 V50 A5 5 0 0 1 61 55 H11 A5 5 0 0 1 6 50 Z"/>
  <rect class="fold__paper" x="12" y="14" width="48" height="30" rx="2.5"/>
  <g class="fold__front"><path d="M6 24 A5 5 0 0 1 11 19 H61 A5 5 0 0 1 66 24 V50 A5 5 0 0 1 61 55 H11 A5 5 0 0 1 6 50 Z"/><path class="fold__shine" d="M11 20.2 H61"/><g class="fold__glyph" transform="translate(28 29)">${glyph}</g></g>
</svg>`;
const GLYPH = {
  next: `<path d="M3 8 H13 M9 4 L13 8 L9 12"/>`,
  mail: `<path d="M2 4 H14 V12 H2 Z M2 4.5 L8 9 L14 4.5"/>`,
};
function next(w) {
  const i = VISIBLE.findIndex((x) => x.slug === w.slug);
  const n = VISIBLE[(i + 1) % VISIBLE.length];
  if (!n || n.slug === w.slug) return "";
  return `
    <nav class="nextp" aria-label="Where next">
      <div class="dock dock--end">
        <a class="fold" href="#${n.slug}" aria-label="Next project: ${attr(n.name)}">${FOLDER(GLYPH.next)}<span class="fold__name">${esc(n.name)}</span></a>
        <a class="fold" href="#email" data-pop="email" aria-haspopup="dialog">${FOLDER(GLYPH.mail)}<span class="fold__name">Say hi</span></a>
      </div>
    </nav>`;
}

// a slide: its heading and words side by side, on the same line, then what it shows
function section(s) {
  if (s.layout === "stage") return stage(s);
  const list = s.list ? `<ol class="cs__list">${s.list.map((p) => `<li><span>${p}</span></li>`).join("")}</ol>` : "";
  const stats = s.stats ? `<dl class="cs__stats">${s.stats.map(([n, l]) => `<div><dt>${n}</dt><dd class="lbl">${l}</dd></div>`).join("")}</dl>` : "";
  const code = s.code ? `<div class="cs__code"><p class="lbl">${s.code.file}</p><pre><code>${esc(s.code.text)}</code></pre></div>` : "";
  return `
    <section class="cs__sec">
      <div class="cs__pair">
        <h2 class="cs__h">${s.h}</h2>
        <div class="cs__body">
          ${s.p ? `<p>${s.p}</p>` : ""}
          ${s.sub ? `<p class="sub">${s.sub}</p>` : ""}
          ${list}${stats}
        </div>
      </div>
      ${code || pictures(s.media || [], s.phone)}
      ${s.versions ? versions(s.versions) : ""}
    </section>`;
}

// the versions of a project (the little desk's three tries), as tabs: one version at a time,
// each with what changed in its design and its logic, then its screens
const versions = (list) => `
      <div class="vers" data-tabs>
        <div class="tabs" role="tablist" aria-label="versions">${list.map((v, k) => `
          <button class="tab" type="button" role="tab" aria-selected="${!k}" data-tab="v${k}">${v.name}</button>`).join("")}
        </div>
        ${list.map((v, k) => `
        <div class="ver" role="tabpanel" data-panel="v${k}"${k ? " hidden" : ""}>
          <dl class="ver__notes">
            <div><dt class="lbl">Design</dt><dd>${v.design}</dd></div>
            <div><dt class="lbl">Logic</dt><dd>${v.logic}</dd></div>
          </dl>
          ${pictures(v.media || [])}
          ${v.more ? pictures(v.more) : ""}
        </div>`).join("")}
      </div>`;

// one picture across the panel, or a few side by side
function pictures(items, phone) {
  if (!items.length) return "";
  return `<div class="cs__media${items.length > 1 ? " cs__media--set" : ""}${phone ? " is-phone" : ""}" style="--n:${items.length}">${items.map((m) => `
    <figure class="fig">${picture(m)}${m.label ? `<figcaption class="lbl">${m.label}</figcaption>` : ""}</figure>`).join("")}
  </div>`;
}

// design work: every piece once, in a loose wall
function gallery(w) {
  const seen = new Set();
  const pieces = [w.cover, ...(w.slides || []).flatMap((s) => s.media || [])]
    .filter((m) => m?.src && !seen.has(m.src) && seen.add(m.src));
  // its numbers, if any slide has them, as one thin bar under the line
  const stats = (w.slides || []).flatMap((s) => s.stats || []);
  return `
    <header class="cs__head">
      <h1 class="cs__title">${w.name}</h1>
      <p class="cs__line">${w.line}</p>
      ${stats.length ? `<dl class="statbar">${stats.map(([n, l]) => `<div><dt>${n}</dt><dd>${l}</dd></div>`).join("")}</dl>` : ""}
    </header>
    <div class="wall wall--${w.wall || "plain"}">${pieces.map((m) => `
      <figure class="fig">${picture(m)}${m.label ? `<figcaption class="lbl">${m.label}</figcaption>` : ""}</figure>`).join("")}
    </div>`;
}

// a stage slide, apple-style: a centred headline and a line or two, then the thing itself:
// phones in device frames, two big numbers, or a picture; a list becomes a set of tiles
function stage(s) {
  const phones = s.phone && s.media ? `
      <div class="devices">${s.media.map((m) => `
        <figure class="device">
          ${m.label ? `<figcaption class="device__label">${m.label}</figcaption>` : ""}
          <div class="device__frame"><img src="${m.src}" alt="${attr(m.alt)}" decoding="async" loading="lazy" data-zoom="${m.src}" data-alt="${attr(m.alt)}"></div>
        </figure>`).join("")}
      </div>` : "";
  const nums = s.bignums ? `
      <div class="bignums">${s.bignums.map(([n, l], k) => `
        ${k ? `<svg class="bignums__arrow" viewBox="0 0 80 24" aria-hidden="true"><path d="M2 13 C20 10 40 15 70 11 M60 4 L72 11 L61 19"/></svg>` : ""}
        <div class="bignum"><span class="bignum__n">${n}</span><span class="bignum__l">${l}</span></div>`).join("")}
      </div>` : "";
  const tiles = s.list ? `<ul class="tiles">${s.list.map((p) => `<li class="tile">${p}</li>`).join("")}</ul>` : "";
  return `
    <section class="cs__sec cs__sec--stage">
      <div class="stg__head">
        <h2 class="stg__h">${s.h}</h2>
        ${s.p ? `<p class="stg__p">${s.p}</p>` : ""}
      </div>
      ${phones || nums || (s.media ? pictures(s.media) : "")}
      ${tiles}
      ${s.sub ? `<p class="stg__sub">${s.sub}</p>` : ""}
    </section>`;
}

// a picture or a video; with a still to show, a video loads nothing until it's on screen
function picture(m, eager) {
  return isVid(m.src)
    ? `<video src="${m.src}"${m.poster ? ` poster="${m.poster}" preload="none"` : ' preload="metadata"'} muted loop playsinline aria-label="${attr(m.alt)}"></video>`
    : `<img src="${m.src}" alt="${attr(m.alt)}" decoding="async"${eager ? "" : ' loading="lazy"'} data-zoom="${m.src}" data-alt="${attr(m.alt)}">`;
}

// videos play only while they're on screen
function playVisible(root) {
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    const v = en.target;
    if (en.isIntersecting && !reduce) v.play().catch(() => {});
    else v.pause();
  }), { threshold: 0.5 });
  $$("video", root).forEach((v) => io.observe(v));
  return io;
}
