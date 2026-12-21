// a project, on the stage.
//   dev work is a case study, kept lean: the name, one line, the way to get it (if there is
//   one), its picture, then each slide from data.js: a heading, its words, its pictures. a slide
//   can also tell versions apart (the little desk's three tries), as tabs.
//   every project opens on its facts (role, when, client, tools, status) as notion-style rows.
//   design work is a gallery: the name, one line, its facts, the thinking behind it in short
//   beats, its numbers in a thin bar, and the pieces.
// the page scrolls normally; nothing takes over the wheel. every project ends on a folder
// holding the next one, like the folders under the hero.
import { tabs } from "./tabs.js";
import { VISIBLE } from "./data.js";
import { DIMS } from "./dims.js";

const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const isVid = (src) => /\.mp4$/i.test(src);
const attr = (s) => String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// a quiet way back to every project: the landing, with the projects folder open
const back = `<a class="cs__back" href="#projects"><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8 H3 M7 4 L3 8 L7 12"/></svg>All projects</a>`;

// the facts, as notion-style rows: a small icon and a label, then the value
const FICON = {
  role: `<path d="M8 7.5 A2.5 2.5 0 1 0 8 2.5 A2.5 2.5 0 1 0 8 7.5 Z M3 14 C3.4 11.2 5.4 9.6 8 9.6 C10.6 9.6 12.6 11.2 13 14"/>`,
  when: `<path d="M2.5 4 H13.5 V13.5 H2.5 Z M2.5 7 H13.5 M5.5 2.5 V5 M10.5 2.5 V5"/>`,
  client: `<path d="M3 14 V3.5 H9.5 V14 M9.5 7 H13 V14 M1.8 14 H14.2 M5.2 6 H7.2 M5.2 8.5 H7.2 M5.2 11 H7.2"/>`,
  tools: `<path d="M10 2.5 C12 2 14 4 13.5 6 C13 7.6 11.2 8.2 9.8 7.6 L4.5 13 C3.8 13.7 2.8 13.2 3 12.3 L8.4 6.2 C7.8 4.8 8.4 3 10 2.5 Z"/>`,
  status: `<path d="M8 14 A6 6 0 1 0 8 2 A6 6 0 1 0 8 14 Z M5.5 8.2 L7.2 9.8 L10.6 6.2"/>`,
};
function facts(w) {
  const rows = [
    ["role", "Role", esc(w.role)],
    ["when", "When", esc(w.timeline || w.year)],
    w.client && ["client", "Client", esc(w.client)],
    w.tags?.length && ["tools", "Tools", w.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")],
    w.status && ["status", "Status", esc(w.status)],
  ].filter(Boolean);
  return `<dl class="props cs__facts">${rows.map(([k, l, v]) => `
        <div class="prop"><dt><svg class="i" viewBox="0 0 16 16" aria-hidden="true">${FICON[k]}</svg>${l}</dt><dd>${v}</dd></div>`).join("")}
      </dl>`;
}

// the facts as one compact strip under the hero: when, role, client, tools, status
function strip(w) {
  const bits = [
    ["when", esc(w.timeline || w.year)],
    ["role", esc(w.role)],
    w.client && ["client", esc(w.client)],
    w.status && ["status", esc(w.status)],
  ].filter(Boolean);
  return `<div class="strip">${bits.map(([k, v]) => `<span class="strip__i"><svg class="i" viewBox="0 0 16 16" aria-hidden="true">${FICON[k]}</svg>${v}</span>`).join("")}${
    w.tags?.length ? `<span class="strip__tags">${w.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</span>` : ""}</div>`;
}

// draws project w into mount; returns a function that takes it down again
export function renderCase(w, mount) {
  mount.setAttribute("aria-label", w.name);
  const art = w.kind === "design" && w.theme;
  mount.className = `view view--case view--${w.kind}${art?.variant ? ` art--${art.variant}` : ""}`;
  // a design project wears its own colour; the frame around it stays the same
  if (art?.accent) mount.style.setProperty("--accent", art.accent); else mount.style.removeProperty("--accent");
  mount.innerHTML = (w.kind === "design" ? gallery(w) : head(w) + (w.slides || []).map(section).join("")) + next(w);
  tabs(mount);
  wire(mount);
  stacks(mount);
  const io = playVisible(mount);
  return () => { io.disconnect(); mount.innerHTML = ""; };
}

function head(w) {
  const pic = w.screen ? { src: w.screen, alt: w.cover?.alt } : w.cover;
  const links = (w.links || []).map((l) => `<a class="pill pill--on" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label} <span aria-hidden="true">↗︎</span></a>`).join("");
  return `
    <header class="cs__head">
      ${back}
      <h1 class="cs__title">${w.name}</h1>
      <p class="cs__line">${w.line}</p>
    </header>
    ${w.compare ? `<div class="cs__hero cs__hero--cmp">${compare(w.compare)}<p class="cmp__hint">Drag across to compare 2024 with 2026</p></div>`
      : pic ? `<figure class="cs__hero">${picture(pic, true)}</figure>` : ""}
    <div class="cs__meta">${strip(w)}${links ? `<p class="cs__links">${links}</p>` : ""}</div>`;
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
  if (s.brand) return brand(s);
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
      ${code || (s.toggle ? toggle(s.toggle) : pictures(s.media || [], s.phone))}
      ${s.compare ? compare(s.compare) : ""}
      ${s.versions ? versions(s.versions) : ""}
    </section>`;
}

// a brand: the direction shown in its own colours, on its own paper: the typeface set large,
// its button, then each colour as a swatch, and the old red against the new one
function brand(s) {
  const b = s.brand;
  if (b.font && !document.querySelector(`link[data-font="${b.font}"]`)) {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.dataset.font = b.font;
    l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(b.font)}:wght@400;600&display=swap`;
    document.head.append(l);
  }
  const ff = b.font ? ` style="font-family:'${attr(b.font)}', sans-serif"` : "";
  return `
    <section class="cs__sec">
      <div class="cs__pair">
        <h2 class="cs__h">${s.h}</h2>
        <div class="cs__body">
          ${s.p ? `<p>${s.p}</p>` : ""}
          ${s.sub ? `<p class="sub">${s.sub}</p>` : ""}
        </div>
      </div>
      <div class="brand">
        <div class="brand__top">
          <div>
            <p class="brand__spec"${ff}>${esc(b.specimen)}</p>
            <p class="brand__font">${esc(b.font)} · 400 / 600 · Cyrillic and Latin</p>
          </div>
          <span class="brand__btn" style="background:${b.colors[0][1]}">${esc(b.button)}</span>
        </div>
        <ul class="brand__sw">${b.colors.map(([n, c]) => `
          <li><span class="sw" style="background:${c}"></span><span class="sw__n">${n}</span><span class="sw__c">${c}</span></li>`).join("")}
        </ul>
        ${b.before ? `<p class="brand__shift"><span class="sw sw--sm" style="background:${b.before}"></span>${b.before} in 2024<span aria-hidden="true">→︎</span><span class="sw sw--sm" style="background:${b.colors[0][1]}"></span>${b.colors[0][1]} now</p>` : ""}
      </div>
    </section>`;
}

// ---- things to play with -------------------------------------------------------------

// before and after: drag across the picture (or tab to it and use the arrow keys)
const compare = (list) => `
      <div class="cmp" data-compare>
        ${list.length > 1 ? `<div class="seg" role="group" aria-label="Page">${list.map((c, k) => `
          <button type="button" aria-pressed="${!k}" data-pair data-b="${attr(c.before.src)}" data-ba="${attr(c.before.alt)}" data-a="${attr(c.after.src)}" data-aa="${attr(c.after.alt)}">${c.name}</button>`).join("")}
        </div>` : ""}
        <div class="cmp__frame" style="--x:50%">
          <img class="cmp__after" src="${list[0].after.src}" alt="${attr(list[0].after.alt)}" draggable="false" loading="lazy" decoding="async">
          <div class="cmp__before"><img src="${list[0].before.src}" alt="${attr(list[0].before.alt)}" draggable="false" loading="lazy" decoding="async"></div>
          <span class="cmp__tag cmp__tag--l" aria-hidden="true">2024</span><span class="cmp__tag cmp__tag--r" aria-hidden="true">2026</span>
          <span class="cmp__line" aria-hidden="true"><span class="cmp__knob"><svg viewBox="0 0 16 16"><path d="M6 4 L2 8 L6 12 M10 4 L14 8 L10 12"/></svg></span></span>
          <input class="cmp__range" type="range" min="0" max="100" value="50" aria-label="Slide between the 2024 page and the 2026 redesign">
        </div>
      </div>`;

// a picture with one part you can click: the little desk's window turns the room to day
const toggle = (t) => `
      <div class="tog" data-toggle>
        <div class="tog__frame">
          <img class="tog__a" src="${t.a.src}" alt="${attr(t.a.alt)}" loading="lazy" decoding="async">
          <img class="tog__b" src="${t.b.src}" alt="${attr(t.b.alt)}" loading="lazy" decoding="async">
          <button class="tog__spot" type="button" aria-pressed="false" data-say="${attr(t.say[0])}" data-unsay="${attr(t.say[1])}" aria-label="${attr(t.say[0])}"
            style="left:${t.spot[0]}%;top:${t.spot[1]}%;width:${t.spot[2]}%;height:${t.spot[3]}%"><span class="tog__dot"></span><span class="tog__say">${t.say[0]}</span></button>
        </div>
        ${t.hint ? `<p class="lbl tog__hint">${t.hint}</p>` : ""}
      </div>`;

function wire(root) {
  $$("[data-compare]", root).forEach((c) => {
    const frame = c.querySelector(".cmp__frame"), range = c.querySelector(".cmp__range");
    const after = c.querySelector(".cmp__after"), before = c.querySelector(".cmp__before img");
    const set = (v) => { v = Math.max(0, Math.min(100, v)); frame.style.setProperty("--x", `${v}%`); range.value = Math.round(v); };
    range.addEventListener("input", () => set(+range.value));
    let drag = false;
    const at = (e) => { const r = frame.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
    frame.addEventListener("pointerdown", (e) => { drag = true; frame.setPointerCapture(e.pointerId); frame.classList.add("is-drag"); at(e); });
    frame.addEventListener("pointermove", (e) => { if (drag) at(e); });
    for (const t of ["pointerup", "pointercancel"]) frame.addEventListener(t, () => { drag = false; frame.classList.remove("is-drag"); });
    $$("[data-pair]", c).forEach((b) => b.addEventListener("click", () => {
      $$("[data-pair]", c).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      after.src = b.dataset.a; after.alt = b.dataset.aa;
      before.src = b.dataset.b; before.alt = b.dataset.ba;
      set(50);
    }));
  });
  $$("[data-toggle]", root).forEach((t) => {
    const f = t.querySelector(".tog__frame"), b = t.querySelector(".tog__spot"), say = t.querySelector(".tog__say");
    b.addEventListener("click", () => {
      const on = f.classList.toggle("is-b");
      const words = on ? b.dataset.unsay : b.dataset.say;
      b.setAttribute("aria-pressed", String(on));
      b.setAttribute("aria-label", words);
      say.textContent = words;
      t.querySelector(".tog__hint")?.classList.add("is-done");
    });
  });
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
    <figure class="fig">${picture(m)}${m.label ? (m.note ? `<figcaption><span class="lbl">${m.label}</span> <span class="fig__note">${m.note}</span></figcaption>` : `<figcaption class="lbl">${m.label}</figcaption>`) : ""}</figure>`).join("")}
  </div>`;
}

// design work: its head (title, line, beats, numbers), then the work itself, either as a
// gallery of rows (w.exhibit) or as a scrapbook spread (w.scrapbook)
function gallery(w) {
  const stats = (w.slides || []).flatMap((s) => s.stats || []);
  const beats = (w.slides || []).filter((s) => s.h && s.p);
  // every alt the slides already wrote, so the gallery can name its pictures
  const alts = new Map([w.cover, ...(w.slides || []).flatMap((s) => s.media || [])].filter((m) => m?.src).map((m) => [m.src, m.alt]));
  const asM = (m) => (typeof m === "string" ? { src: m, alt: alts.get(m) || "" } : m);
  // a gallery whose rows carry their own notes says its thinking beside the work, so the head
  // is just the name, the line and the strip, and the work starts right under it
  const noted = (w.exhibit || []).some((r) => !Array.isArray(r));
  const slide = (h) => (w.slides || []).find((s) => s.h === h);
  return `
    <header class="cs__head">
      ${back}
      <h1 class="cs__title">${w.name}</h1>
      <p class="cs__line">${w.line}</p>
      <div class="cs__meta">${strip(w)}</div>
    </header>
    ${w.scrapbook ? scrapbook(w, asM) : exhibit(w.exhibit || [], asM, slide)}
    ${noted ? "" : `<div class="cs__after">
      ${beats.length ? `<ol class="beats">${beats.map((b) => `<li class="beat"><h2 class="beat__h">${b.h}</h2><p>${b.p}</p></li>`).join("")}</ol>` : ""}
      ${stats.length ? `<dl class="statbar">${stats.map(([n, l]) => `<div><dt>${n}</dt><dd>${l}</dd></div>`).join("")}</dl>` : ""}
    </div>`}`;
}

// rows of work, every piece in a row the same height. a list inside a row is a carousel,
// shown as a stack of cards: click (or tap, or press enter) to send the top one to the back
const ratio = (m) => { const d = DIMS[m.poster || m.src]; return d ? d[0] / d[1] : 0.8; };
// a row can also be { note, items }: the slide called note is set beside its pieces
function exhibit(rows, asM, slide) {
  const items = (row) => row.map((it) => Array.isArray(it) ? stack(it.map(asM)) : `
      <figure class="ex__item" style="--ar:${ratio(asM(it)).toFixed(3)}">${picture(asM(it))}</figure>`).join("");
  return `<div class="ex">${rows.map((row) => {
    if (Array.isArray(row)) return `
    <div class="ex__row">${items(row)}
    </div>`;
    const s = slide(row.note) || {};
    return `
    <section class="ex__noted">
      <div class="ex__note">
        <h2 class="ex__h">${s.h || ""}</h2>
        ${s.p ? `<p>${s.p}</p>` : ""}
        ${s.stats ? `<dl class="ex__stats">${s.stats.map(([n, l]) => `<div><dt>${n}</dt><dd>${l}</dd></div>`).join("")}</dl>` : ""}
      </div>
      <div class="ex__row">${items(row.items)}
      </div>
    </section>`;
  }).join("")}
  </div>`;
}
function stack(list) {
  const ar = ratio(list[0]).toFixed(3);
  return `
      <div class="ex__item ex__item--stack" style="--ar:${ar}">
        <div class="stack" data-stack role="group" aria-roledescription="carousel" aria-label="${attr(list[0].alt)}">
          <div class="stack__deck" style="--ar:${ar}">${list.map((m, i) => `
            <button class="stack__card" type="button" style="--d:${Math.min(i, 3)}" aria-label="${i + 1} of ${list.length}. Show the next one"${i ? ' tabindex="-1"' : ""}>
              <img src="${m.src}" alt="${attr(m.alt)}"${wh(m.src)} decoding="async" loading="lazy" draggable="false">
            </button>`).join("")}
          </div>
          <div class="stack__dots" aria-hidden="true">${list.map((_, i) => `<i${i ? "" : ' class="is-on"'}></i>`).join("")}</div>
        </div>
      </div>`;
}
function stacks(root) {
  $$("[data-stack]", root).forEach((st) => {
    const cards = $$(".stack__card", st), dots = $$(".stack__dots i", st), n = cards.length;
    let top = 0, busy = false;
    const lay = () => cards.forEach((c, i) => {
      const d = (i - top + n) % n;
      c.style.setProperty("--d", Math.min(d, 3));
      c.classList.toggle("is-deep", d > 2);
      c.tabIndex = d ? -1 : 0;
      dots[i].classList.toggle("is-on", d === 0);
    });
    st.addEventListener("click", (e) => {
      const card = e.target.closest(".stack__card");
      if (!card || busy) return;
      const leaving = cards[top], refocus = document.activeElement === leaving;
      if (reduce) { top = (top + 1) % n; lay(); if (refocus) cards[top].focus(); return; }
      busy = true;
      leaving.classList.add("is-out");
      setTimeout(() => {
        top = (top + 1) % n;
        leaving.classList.remove("is-out");
        leaving.classList.add("is-back");
        lay();
        if (refocus) cards[top].focus({ preventScroll: true });
        setTimeout(() => { leaving.classList.remove("is-back"); busy = false; }, 420);
      }, 260);
    });
  });
}

// the yearbook, laid out like its own pages: spreads and photos of the printed book,
// tilted and overlapping, with a few pink tags
function scrapbook(w, asM) {
  const p = (src, cls) => { const m = asM(`assets/img/yearbook/${src}`); return `<img class="${cls || ""}" src="${m.src}" alt="${attr(m.alt)}"${wh(m.src)} decoding="async" tabindex="0" role="button" aria-haspopup="dialog" data-zoom="${m.src}" data-alt="${attr(m.alt)}">`; };
  return `
    <div class="sb">
      <figure class="sb__p sb__note">${p("book-editors-note.jpg")}</figure>
      <figure class="sb__p sb__cover">${p("cover.jpg")}</figure>
      <figure class="sb__p sb__sup">${p("book-superlatives-1.jpg")}<span class="sb__tag">hand-drawn doodles</span></figure>
      <figure class="sb__p sb__spread sb__hs">${p("high-school-1.jpg")}${p("high-school-2.jpg")}<span class="sb__tag sb__tag--b">section openers</span></figure>
      <figure class="sb__p sb__home">${p("book-homeroom.jpg")}<span class="sb__tag sb__tag--c">editor-in-chief, twice</span></figure>
      <figure class="sb__p sb__spread sb__hc">${p("homecoming-1.jpg")}${p("homecoming-2.jpg")}</figure>
    </div>`;
}

// a picture or a video; with a still to show, a video loads nothing until it's on screen
// its width and height go on the tag, so it holds its place before it loads
const wh = (src) => (DIMS[src] ? ` width="${DIMS[src][0]}" height="${DIMS[src][1]}"` : "");
function picture(m, eager) {
  return isVid(m.src)
    ? `<video src="${m.src}"${m.poster ? ` poster="${m.poster}" preload="none"` : ' preload="metadata"'}${wh(m.poster)} muted loop playsinline aria-label="${attr(m.alt)}"></video>`
    : `<img src="${m.src}" alt="${attr(m.alt)}"${wh(m.src)} decoding="async"${eager ? "" : ' loading="lazy"'} tabindex="0" role="button" aria-haspopup="dialog" data-zoom="${m.src}" data-alt="${attr(m.alt)}">`;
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
