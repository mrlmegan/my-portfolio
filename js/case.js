// <slug>.html (made from work.html by tools/pages.mjs) — one template. each project gets its own accent, a title
// treatment, and the blocks its sections ask for (see the schema in data.js)
import { WORKS, bySlug } from "./data.js";
import { icon } from "./icons.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const pad = (n) => String(n).padStart(2, "0");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

export async function renderCase() {
  const slug = document.body.dataset.slug || new URLSearchParams(location.search).get("p");
  const w = bySlug(slug);
  const mount = document.getElementById("case");

  if (!w) {
    document.title = "not found · megan ulambayar";
    mount.innerHTML = `
      <div class="wrap cs__missing">
        <p class="mono pink">404 / ${slug ? `${escape(slug)}.case` : "no project picked"}</p>
        <h1 class="cs__h">nothing here<span class="cursor" aria-hidden="true"></span></h1>
        <p class="cs__tag">that project doesn't exist (yet). try <a class="pink" href="dev.html">dev</a> or <a class="pink" href="design.html">design</a>.</p>
      </div>`;
    return null;
  }

  document.title = `${w.title} · megan ulambayar`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", `${w.title}: ${w.line}`);
  document.body.dataset.section = w.kind;
  const i = WORKS.indexOf(w);
  const next = WORKS[(i + 1) % WORKS.length];

  // a project can bring its own page instead of the template
  if (w.custom) {
    const mod = await import(`./${w.custom}.js`);
    await mod.render(w, mount, next);
    return w;
  }

  mount.innerHTML = `
    <article class="cs cs--${w.theme.variant}" style="--accent:${w.theme.accent}">
      <header class="cs__head wrap" id="s-intro">
        <p class="cs__crumb mono" data-reveal><a href="${w.kind}.html">${w.kind}</a> / ${w.slug}.case</p>
        <h1 class="cs__h" data-reveal="80">${withCursor(w.title)}</h1>
        <p class="cs__tag" data-reveal="140">${w.line}</p>
        <dl class="cs__meta" data-reveal="200">
          ${meta("role", w.role)}
          ${meta("client", w.client)}
          ${meta("year", w.year)}
          ${meta("tools", w.tags.join(" · "))}
        </dl>
        ${w.status ? `<p class="cs__status" data-reveal="240"><span class="cs__status-tag mono">status</span>${w.status}</p>` : ""}
        ${w.links ? `<p class="cs__links" data-reveal="260">${w.links.map((l) => `<a class="btn" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label} <span class="arrow" aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`).join("")}</p>` : ""}
      </header>


      ${w.sections.map((s) => section(w, s)).join("")}

      <a class="cs__next wrap" href="${next.slug}.html" data-reveal>
        <span><small class="mono">next: ${next.slug}.case</small><strong>${next.title}</strong></span>
        <span class="cs__arrow" aria-hidden="true">&gt;</span>
      </a>
    </article>`;

  // interactive pieces: each stage names its widget and where its data lives
  $$("[data-widget]", mount).forEach((stage) => {
    const s = w.sections[+stage.dataset.sec];
    const data = stage.dataset.ser ? s.series[+stage.dataset.ser].data : s.data;
    WIDGETS[stage.dataset.widget]?.(stage, w, data || {});
  });
  initFlip(mount);
  initAudit(mount, w);
  initReels(mount);
  countUp($$("[data-count]", mount));
  litLeads($$(".cs__lead", mount));
  return w;
}

// keep the blinking cursor glued to the last word so it never wraps onto its own line
export function withCursor(title) {
  const k = title.lastIndexOf(" ");
  return `${title.slice(0, k + 1)}<span class="nowrap">${title.slice(k + 1)}<span class="cursor" aria-hidden="true"></span></span>`;
}

export const meta = (label, value) => (value ? `<div><dt class="mono">${label}</dt><dd>${value}</dd></div>` : "");
const list = (items) => `<ul class="cs__list">${items.map((p) => `<li>${p}</li>`).join("")}</ul>`;
const zoom = (g, inner, cls = "") =>
  `<button type="button" class="${cls}" data-zoom="${g.src}" data-alt="${g.alt}" aria-label="enlarge: ${g.alt}">${inner}</button>`;

function section(w, s) {
  const id = `s-${s.key}`;
  const idx = w.sections.indexOf(s);
  // blocks render in the order the section lists them
  const BLOCKS = {
    body: () => `
      <div class="cs__body wrap" data-reveal>
        ${(s.body || []).map((p) => `<p>${p}</p>`).join("")}
        ${s.points ? list(s.points) : ""}
        ${(s.lists || []).map((l) => `<h3 class="cs__lt mono">${l.title}</h3>${list(l.items)}`).join("")}
      </div>`,
    ratios: () => ratios(s.ratios),
    scrapbook: () => scrapbook(s.scrapbook),
    code: () => `
      <figure class="snip wrap" data-reveal>
        <figcaption class="snip__bar mono"><i></i><i></i><i></i><span>${s.code.file}</span></figcaption>
        <pre class="mono"><code>${escape(s.code.text)}</code></pre>
      </figure>`,
    steps: () => `
      <ol class="steps wrap">
        ${s.steps.map((st, k) => `
          <li class="steps__i" data-reveal="${k * 90}">
            <span class="steps__n pixel">${k + 1}</span>
            <h3 class="steps__t">${st.title}</h3>
            <p>${st.text}</p>
          </li>`).join("")}
      </ol>`,
    compare: () => compareCards(s.compare),
    campaigns: () => campaigns(s.campaigns),
    figma: () => figma(s.figma),
    specimen: () => specimen(),
    widget: () => `<div class="cs__stage wrap" data-widget="${s.widget}" data-sec="${idx}" data-reveal></div>`,
    phones: () => phones(s),
    pages: () => pages(s.pages),
    bento: () => bento(s.bento, s.flip, s.solo),
    reels: () => reels(s.reels),
    series: () => series(s.series, idx),
    video: () => video(s.video),
    polaroids: () => polaroids(s.polaroids),
    devices: () => devices(s.devices),
    weights: () => weights(s.weights),
    thenNow: () => thenNow(s.thenNow),
    wip: () => `<div class="wrap" data-reveal><div class="wip"><span class="wip__tag mono">${s.wip.title}</span><p>${s.wip.body}</p></div></div>`,
    stats: () => `
      <div class="cs__stats wrap">
        ${s.stats.map(([num, l], k) => `
          <div class="cs__stat" data-reveal="${k * 90}"><b data-count="${num}">${num}</b><span>${l}</span></div>`).join("")}
      </div>`,
  };
  const keys = [...new Set(Object.keys(s).map((k) => (k === "points" || k === "lists" ? "body" : k)))].filter((k) => BLOCKS[k]);
  const head = `
      <header class="cs__sec-head wrap" data-reveal>
        ${s.label ? `<p class="cs__n mono">${s.label}</p>` : ""}
        <h2 class="cs__sh" id="${id}-h">${s.title}</h2>
        ${s.lead ? `<p class="cs__lead">${s.lead}</p>` : ""}
      </header>`;
  if (s.split) {
    const unwrap = (html) => html.replace(/ wrap"/g, '"');
    const full = s.full || [];
    const words = keys.filter((k) => k === "body" || k === "stats").map((k) => BLOCKS[k]()).join("");
    const piece = keys.filter((k) => k !== "body" && k !== "stats" && !full.includes(k)).map((k) => BLOCKS[k]()).join("");
    if (s.split === "below") {
      return `
    <section class="cs__sec" id="${id}" aria-labelledby="${id}-h">${head}
      ${full.map((k) => BLOCKS[k]()).join("")}
      <div class="split split--below wrap">
        <div class="split__words">${unwrap(words)}</div>
        <div class="split__piece">${unwrap(piece)}</div>
      </div>
    </section>`;
    }
    return `
    <section class="cs__sec" id="${id}" aria-labelledby="${id}-h">
      <div class="split wrap">
        <div class="split__words">${unwrap(head + words)}</div>
        <div class="split__piece">${unwrap(piece)}</div>
      </div>
    </section>`;
  }
  return `
    <section class="cs__sec" id="${id}" aria-labelledby="${id}-h">${head}
      ${keys.map((k) => BLOCKS[k]()).join("")}
    </section>`;
}

// format sizes, drawn to scale on a grid, with the channel's logo
function ratios(list) {
  return `
    <ul class="ratios wrap" aria-label="the formats every event needs">
      ${list.map((f, k) => `
        <li class="ratios__i" data-reveal="${k * 70}" style="--w:${f.r[0]};--h:${f.r[1]}">
          <span class="ratios__box">${icon(f.icon, "logo ratios__logo")}<b class="mono">${f.r[0]}:${f.r[1]}</b></span>
          <span class="ratios__name mono">${f.name}</span>
        </li>`).join("")}
    </ul>`;
}

// horizontal bars, drawn to scale
function weights({ title, rows }) {
  const max = Math.max(...rows.map((r) => r[1]));
  return `
    <figure class="wts wrap" data-reveal>
      <figcaption class="wts__t mono">${title}</figcaption>
      ${rows.map(([label, mb], k) => `
        <div class="wts__row">
          <span class="wts__label">${label}</span>
          <span class="wts__track"><i style="--p:${(mb / max) * 100}%;--k:${k}"></i></span>
          <b class="wts__mb mono">${mb} mb</b>
        </div>`).join("")}
    </figure>`;
}

/* ------------------------------------------------------------------ */
/* blocks                                                             */
/* ------------------------------------------------------------------ */

// before → after, one card per problem
function compareCards(rows) {
  return `
    <ol class="cmp wrap">
      ${rows.map((r, k) => `
        <li class="cmp__card${r.detail ? " cmp__card--open" : ""}" data-reveal="${(k % 2) * 80}"${r.detail ? ` data-audit="${k}" tabindex="0" role="button" aria-label="${r.topic}: open a closer look"` : ""}>
          <p class="cmp__topic mono">${r.topic}</p>
          <p class="cmp__row cmp__row--then"><span class="cmp__k mono">2024</span><span>${r.before}</span></p>
          <p class="cmp__row cmp__row--now"><span class="cmp__k mono">2026</span><span>${r.after}</span></p>
        </li>`).join("")}
    </ol>`;
}

// a carousel laid out flat: every slide visible, in order, captioned
function campaigns(list) {
  return list.map((c) => `
    <div class="camp wrap" data-reveal>
      <div class="camp__head">
        <h3 class="camp__name">${c.name}</h3>
        <p class="camp__note">${c.note}</p>
      </div>
      <ol class="camp__slides">
        ${c.slides.map((sl, k) => `
          <li class="cs__media">
            ${zoom(sl, `<img src="${sl.src}" alt="${sl.alt}" loading="lazy">`)}
            <p class="camp__cap mono"><span>${k + 1}</span>${sl.cap}</p>
          </li>`).join("")}
      </ol>
    </div>`).join("");
}

function figma(frames) {
  return `
    <div class="figma wrap">
      ${frames.map((f, k) => `
        <figure class="figma__frame cs__media" data-reveal="${k * 80}">
          <span class="figma__bar mono" aria-hidden="true"><i></i>${f.cap}</span>
          ${zoom(f, `<img src="${f.src}" alt="${f.alt}" loading="lazy">`)}
        </figure>`).join("")}
    </div>`;
}

function specimen() {
  const type = [
    ["poppins", "the voice", "&this is my portfolio", "font-weight:800;letter-spacing:-.04em"],
    ["silkscreen", "section heads", "> selected works", "font-family:var(--pixel)"],
    ["marck script", "the hand", "сайн байна уу,", "font-family:var(--script);color:var(--pink)"],
    ["jetbrains mono", "labels + code", "dev / menkai.case", "font-family:var(--mono)"],
  ];
  const colours = [["pink", "#ea9cc4", "anything you can click"], ["baby blue", "#a9d2f2", "tools + code"], ["charcoal", "#101012", "panels"], ["black", "#000000", "the page"]];
  return `
    <div class="spec wrap">
      <ul class="spec__type">
        ${type.map(([n, job, sample, css], k) => `
          <li data-reveal="${k * 70}"><span class="spec__sample" style="${css}">${sample}</span><span class="spec__name mono">${n} · ${job}</span></li>`).join("")}
      </ul>
      <ul class="spec__col">
        ${colours.map(([n, hex, job], k) => `
          <li data-reveal="${k * 70}"><span class="spec__chip" style="background:${hex}"></span><span class="mono">${n}<br><small>${hex} · ${job}</small></span></li>`).join("")}
      </ul>
    </div>`;
}

// phones side by side, 2024 next to 2026. no slider: just look.
function phones(s) {
  return `
    <div class="phn wrap">
      ${s.phonesTitle ? `<h3 class="phn__title" data-reveal>${s.phonesTitle}</h3>` : ""}
      <div class="phn__grid">
        ${s.phones.map((p) => `
          <div class="phn__pair" data-reveal>
            ${["before", "after"].map((side) => `
              <figure class="phn__fig phn__fig--${side} cs__media">
                ${zoom(p[side], `<span class="phn__screen"><img src="${p[side].src}" alt="${p[side].alt}" loading="lazy"></span>`, "phn__phone")}
                <figcaption class="mono"><b>${side === "before" ? "2024" : "2026"}</b> ${p.name}</figcaption>
              </figure>`).join("")}
          </div>`).join("")}
      </div>
      ${s.phonesNote ? `<p class="phn__note" data-reveal>${s.phonesNote}</p>` : ""}
    </div>`;
}

// print pages, fanned out like they're on a table
function pages(list) {
  return `
    <ol class="pages wrap" style="--n:${list.length}">
      ${list.map((p, k) => `
        <li class="pages__p" style="--k:${k}" data-reveal="${k * 70}">
          ${zoom(p, `<img src="${p.src}" alt="${p.alt}" loading="lazy">`)}
        </li>`).join("")}
    </ol>`;
}

// justified rows: pieces in a row share a height and keep their own shape
function bento(rows, flip, solo) {
  const item = (g, k) => g.flip ? `
        <li class="bento__i" style="--ar:${g.ar}" data-reveal="${k * 70}">
          <button class="w-flip" type="button" aria-label="flip the door hanger">
            <span class="w-flip__in">
              <img class="w-flip__front" src="${flip.front.src}" alt="${flip.front.alt}" loading="lazy">
              <img class="w-flip__back" src="${flip.back.src}" alt="${flip.back.alt}" loading="lazy">
            </span>
          </button>
          <p class="bento__cap">${flip.cap}</p>
        </li>` : `
        <li class="bento__i cs__media" style="--ar:${g.ar}" data-reveal="${k * 70}">
          ${zoom(g, `<img src="${g.src}" alt="${g.alt}" loading="lazy">`, "bento__img")}
          <p class="bento__cap">${g.cap}</p>
        </li>`;
  return `
    <div class="bento wrap${solo ? " bento--solo" : ""}">
      ${rows.map((r) => `<ul class="bento__row">${r.map(item).join("")}</ul>`).join("")}
    </div>`;
}

function reels(list) {
  return `
    <ul class="reels wrap">
      ${list.map((r, k) => `
        <li class="reels__i${r.big ? " reels__i--big" : ""}" data-reveal="${k * 70}">
          <button class="w-reel" type="button" aria-label="play reel ${k + 1}: ${r.cap}">
            <video src="${r.src}#t=0.1" muted loop playsinline preload="metadata"></video>
            <span class="w-reel__play" aria-hidden="true">▶</span>
            ${r.big ? `<span class="w-reel__badge mono">featured</span>` : ""}
          </button>
          <p class="reels__cap mono">${r.cap}</p>
        </li>`).join("")}
    </ul>
    <p class="w-hint wrap mono">hover to play on a computer · tap on a phone (sound on)</p>`;
}

// sub-projects: the words on the left, the piece on the right
function series(list, idx) {
  return `
    <div class="ser">
      ${list.map((p, k) => `
        <article class="ser__item${p.widget === "select" ? " ser__item--wide" : ""}" style="--accent:${p.accent || "var(--accent)"}">
          <div class="ser__grid wrap">
            <header class="ser__head" data-reveal>
              <p class="ser__meta mono">${p.year} · ${p.tags.join(" · ")}</p>
              <h3 class="ser__name">${p.name}</h3>
              <p class="ser__line">${p.line}</p>
            </header>
            <div class="ser__piece">
              ${p.widget ? `<div class="cs__stage" data-widget="${p.widget}" data-sec="${idx}" data-ser="${k}" data-reveal></div>` : ""}
              ${p.gallery ? `
              <ol class="ser__gallery">
                ${p.gallery.map((g, j) => `
                  <li class="cs__media" data-reveal="${j * 80}">${zoom(g, `<img src="${g.src}" alt="${g.alt}" loading="lazy">`)}<p class="mono">${g.cap}</p></li>`).join("")}
              </ol>` : ""}
            </div>
          </div>
        </article>`).join("")}
    </div>`;
}

function video(v) {
  return `
    <figure class="vid wrap" data-reveal>
      <div class="vid__frame cs__media"><video src="${v.src}#t=0.1" controls playsinline preload="metadata"></video></div>
      <figcaption class="mono">${v.cap}</figcaption>
    </figure>`;
}

// recap photos, pinned up in a loose cluster
function polaroids(list) {
  const tilt = [-4, 3, -2, 5, -3, 2, -5, 4, -1, 3];
  return `
    <ul class="pola wrap">
      ${list.map((p, k) => `
        <li class="pola__i" style="--r:${tilt[k % tilt.length]}deg" data-reveal="${(k % 5) * 70}">
          ${zoom(p, `<span class="pola__photo"><img src="${p.src}" alt="${p.alt}" loading="lazy"></span>`, "pola__card")}
          <span class="pola__tape" aria-hidden="true"></span>
        </li>`).join("")}
    </ul>`;
}

function devices(list) {
  return `
    <div class="dev wrap">
      ${list.map((d, k) => `
        <figure class="dev__${d.kind} cs__media" data-reveal="${k * 100}">
          <span class="dev__screen"><img src="${d.src}" alt="${d.alt}" loading="lazy"></span>
        </figure>`).join("")}
    </div>`;
}

function thenNow({ then, now }) {
  const col = (c, side) => `
    <div class="tn__col tn__col--${side}" data-reveal="${side === "now" ? 120 : 0}">
      <p class="tn__year">${c.year}</p>
      <h3 class="tn__name">${c.name}</h3>
      <p class="tn__stack mono">${c.stack}</p>
      ${list(c.items)}
      ${c.stats ? `<div class="tn__stats">${c.stats.map(([num, l]) => `<div><b data-count="${num}">${num}</b><span>${l}</span></div>`).join("")}</div>` : ""}
    </div>`;
  return `
    <div class="tn wrap">
      ${col(then, "then")}
      <span class="tn__arrow" aria-hidden="true">→</span>
      ${col(now, "now")}
    </div>`;
}

function scrapbook(items) {
  return `
    <div class="scrap wrap" aria-label="the printed yearbook, photographed">
      ${items.map((g, k) => `
        <figure class="scrap__i scrap__i--${k + 1}" style="--d:${k * 110}ms">
          ${zoom(g, `<img src="${g.src}" alt="${g.alt}">`)}
          <span class="scrap__tape" aria-hidden="true"></span>
        </figure>`).join("")}
      <span class="scrap__doodle scrap__doodle--star" aria-hidden="true">✶</span>
      <span class="scrap__doodle scrap__doodle--note script" aria-hidden="true">2024–25 ♡</span>
    </div>`;
}

function escape(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

/* ------------------------------------------------------------------ */
/* behaviour                                                          */
/* ------------------------------------------------------------------ */

// numbers count up the first time they scroll into view: "4,000+" -> 0..4000 + "+"
function countUp(els) {
  if (reduceMotion || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      const raw = e.target.dataset.count;
      const m = raw.match(/^(\D*)([\d,]+)(.*)$/);
      if (!m || /[–→]/.test(raw)) continue;
      const [, pre, num, post] = m;
      const end = Number(num.replace(/,/g, ""));
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 900);
        const v = Math.round(end * (1 - Math.pow(1 - k, 3)));
        e.target.textContent = pre + v.toLocaleString("en-US") + post;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }, { threshold: 0.6 });
  els.forEach((el) => io.observe(el));
}

// the opening sentence of each section lights up word by word as you scroll past it
function litLeads(els) {
  if (reduceMotion || !els.length) return;
  const items = els.map((el) => {
    el.innerHTML = el.textContent.split(/(\s+)/).map((t) => (t.trim() ? `<span>${t}</span>` : t)).join("");
    el.classList.add("is-scrub");
    return { el, words: $$("span", el) };
  });
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight;
    for (const { el, words } of items) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      // 0 when the top reaches 88% of the screen, 1 when the bottom reaches 55%
      const p = Math.min(1, Math.max(0, (vh * 0.88 - r.top) / (vh * 0.33 + r.height)));
      const lit = Math.round(p * words.length);
      words.forEach((s, k) => s.classList.toggle("on", k < lit));
    }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  update();
}

// an audit card opens a closer look: the original next to the fix, with notes in the margin
function initAudit(root, w) {
  const rows = w.sections.find((s) => s.compare)?.compare;
  if (!rows) return;
  let dlg;
  const media = (m, side) => `
    <figure class="aud__m aud__m--${side}">
      <p class="aud__label mono">${m.label}</p>
      <div class="aud__frame">
        ${m.kind === "img"
          ? `<img src="${m.src}" alt="${m.alt}">`
          : `<div class="snip"><p class="snip__bar mono"><i></i><i></i><i></i><span>${m.file}</span></p><pre class="mono"><code>${escape(m.text)}</code></pre></div>`}
        ${(m.notes || []).map((n) => `
          <span class="aud__note aud__note--${side}" style="--y:${n.y}%">
            <span class="script">${n.t}</span>
            <svg viewBox="0 0 60 24" aria-hidden="true"><path d="${side === "l" ? "M2 12c18-10 34-10 52 0M54 12l-8-6M54 12l-9 3" : "M58 12c-18-10-34-10-52 0M6 12l8-6M6 12l9 3"}"/></svg>
          </span>`).join("")}
      </div>
    </figure>`;
  const open = (e) => {
    const b = e.target.closest("[data-audit]");
    if (!b) return;
    const r = rows[+b.dataset.audit];
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.className = "aud";
      dlg.addEventListener("click", (ev) => { if (ev.target === dlg || ev.target.closest(".aud__x")) dlg.close(); });
      dlg.addEventListener("close", () => b.focus({ preventScroll: true }));
      document.body.append(dlg);
    }
    dlg.innerHTML = `
      <div class="aud__in${r.detail.phone ? " aud__in--phone" : ""}" style="--accent:${w.theme.accent}">
        <header class="aud__head">
          <p class="cs__n mono">audit · ${r.topic}</p>
          <h3 class="aud__t">${r.before} <span aria-hidden="true">→</span> ${r.after}</h3>
          <button class="aud__x mono" type="button">close <span aria-hidden="true">✕</span></button>
        </header>
        <div class="aud__grid">${r.detail.media.map((m, k) => media(m, k === 0 ? "l" : "r")).join("")}</div>
      </div>`;
    dlg.showModal();
    dlg.querySelector(".aud__x").focus();
  };
  root.addEventListener("click", open);
  root.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-audit]")) { e.preventDefault(); open(e); }
  });
}

function initFlip(root) {
  $$(".w-flip", root).forEach((b) => b.addEventListener("click", () => b.classList.toggle("is-flipped")));
}

// reels: only play on hover (mouse) or tap; one at a time
function initReels(root) {
  const reels = $$(".w-reel", root);
  const stopAll = (except) => reels.forEach((r) => {
    if (r === except) return;
    $("video", r).pause();
    r.classList.remove("is-playing");
  });
  const play = (r) => {
    stopAll(r);
    $("video", r).play().then(() => r.classList.add("is-playing")).catch(() => {});
  };
  reels.forEach((r) => {
    const v = $("video", r);
    r.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") play(r); });
    r.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { v.pause(); r.classList.remove("is-playing"); } });
    r.addEventListener("click", () => {
      if (r.classList.contains("is-playing")) { v.pause(); r.classList.remove("is-playing"); }
      else { v.muted = false; play(r); }
    });
  });
}

/* ------------------------------------------------------------------ */
/* interactive pieces                                                  */
/* ------------------------------------------------------------------ */

const WIDGETS = {
  // menkai: before/after slider. pointer drag on the frame (vertical scroll still
  // works on phones), plus a real range input for keyboards and screen readers
  compare(stage, w) {
    stage.innerHTML = `
      <div class="w-compare">
        <div class="w-seg" role="group" aria-label="page">
          ${w.pairs.map((p, k) => `<button type="button" data-pair="${k}" aria-pressed="${k === 0}">${p.name}</button>`).join("")}
        </div>
        <div class="w-compare__frame cs__media" style="--x:50%">
          <img class="w-compare__after" src="${w.pairs[0].after}" alt="${w.pairs[0].afterAlt}" draggable="false">
          <div class="w-compare__before"><img src="${w.pairs[0].before}" alt="${w.pairs[0].beforeAlt}" draggable="false"></div>
          <span class="w-compare__handle" aria-hidden="true"><span>‹ ›</span></span>
          <input class="w-compare__range" type="range" min="0" max="100" value="50" aria-label="how much of the 2024 page to show, the rest is the 2026 redesign">
        </div>
        <p class="w-compare__legend mono"><span>← 2024</span><span>drag, or tab here and use ← →</span><span>2026 →</span></p>
      </div>`;

    const frame = $(".w-compare__frame", stage);
    const range = $(".w-compare__range", frame);
    const [imgAfter, imgBefore] = [$(".w-compare__after", frame), $(".w-compare__before img", frame)];
    const set = (pct) => {
      const v = Math.max(0, Math.min(100, pct));
      frame.style.setProperty("--x", `${v}%`);
      range.value = Math.round(v);
    };
    range.addEventListener("input", () => set(+range.value));
    let dragging = false;
    const fromEvent = (e) => {
      const r = frame.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 100);
    };
    frame.addEventListener("pointerdown", (e) => { dragging = true; frame.setPointerCapture(e.pointerId); fromEvent(e); });
    frame.addEventListener("pointermove", (e) => { if (dragging) fromEvent(e); });
    const stop = () => { dragging = false; };
    frame.addEventListener("pointerup", stop);
    frame.addEventListener("pointercancel", stop);
    $$("[data-pair]", stage).forEach((b) => b.addEventListener("click", () => {
      const p = w.pairs[+b.dataset.pair];
      $$("[data-pair]", stage).forEach((x) => x.setAttribute("aria-pressed", x === b));
      imgAfter.src = p.after; imgAfter.alt = p.afterAlt;
      imgBefore.src = p.before; imgBefore.alt = p.beforeAlt;
    }));
  },

  // umass: pick an event and a channel. the image keeps its own shape inside a
  // fixed-height stage, so every format shows whole, nothing cropped
  formats(stage, w) {
    let set = 0, fmt = 0;
    stage.innerHTML = `
      <div class="w-formats">
        <div class="w-formats__controls">
          <div class="w-seg" role="group" aria-label="event">
            ${w.sets.map((s, k) => `<button type="button" data-set="${k}" aria-pressed="${k === 0}">${s.name}</button>`).join("")}
          </div>
          <div class="w-seg" role="group" aria-label="format">
            ${w.sets[0].items.map((it, k) => `<button type="button" data-fmt="${k}" aria-pressed="${k === 0}">${it.cap}<small>${it.ratio.replace(/ /g, "")}</small></button>`).join("")}
          </div>
        </div>
        <div class="w-formats__stage">
          <img class="w-formats__img" src="${w.sets[0].items[0].src}" alt="${w.sets[0].items[0].alt}">
          <span class="w-formats__ratio mono"></span>
        </div>
        <ul class="w-formats__all" aria-label="every format">
          ${w.sets.map((s, k) => s.items.map((it, j) => `
            <li><button type="button" data-pick="${k}:${j}" style="aspect-ratio:${it.ratio}" aria-label="${s.name}, ${it.cap}"><img src="${it.src}" alt="" loading="lazy"></button></li>`).join("")).join("")}
        </ul>
      </div>`;

    const img = $(".w-formats__img", stage);
    const ratio = $(".w-formats__ratio", stage);
    const show = () => {
      const it = w.sets[set].items[fmt];
      $$("[data-set]", stage).forEach((b) => b.setAttribute("aria-pressed", +b.dataset.set === set));
      $$("[data-fmt]", stage).forEach((b) => b.setAttribute("aria-pressed", +b.dataset.fmt === fmt));
      $$("[data-pick]", stage).forEach((b) => b.classList.toggle("is-on", b.dataset.pick === `${set}:${fmt}`));
      ratio.textContent = `${it.cap} · ${it.ratio.replace(/ /g, "")}`;
      if (img.getAttribute("src") === it.src) return;
      img.classList.add("is-swapping");
      const next = new Image();
      next.src = it.src;
      const swap = () => { img.src = it.src; img.alt = it.alt; img.classList.remove("is-swapping"); };
      (next.decode ? next.decode() : Promise.resolve()).then(swap, swap);
    };
    stage.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.set) set = +b.dataset.set;
      if (b.dataset.fmt) fmt = +b.dataset.fmt;
      if (b.dataset.pick) [set, fmt] = b.dataset.pick.split(":").map(Number);
      show();
    });
    show();
  },

  // industry panel: the carousel as a character-select screen, the event poster beside it
  select(stage, w, d) {
    const roster = d.roster;
    let at = 0;
    stage.innerHTML = `
      <div class="w-select">
        <ul class="w-select__roster" role="listbox" aria-label="slides in the post, use the arrow keys" tabindex="0">
          ${roster.map((r, k) => `
            <li role="option" aria-selected="${k === 0}" data-k="${k}">
              <img src="${r.src}" alt="" loading="lazy"><span class="pixel">${r.cap}</span>
            </li>`).join("")}
        </ul>
        <figure class="w-select__big">
          <img src="${roster[0].src}" alt="${roster[0].alt}">
          <figcaption class="mono">the carousel · pick a slide</figcaption>
        </figure>
        <figure class="w-select__poster">
          ${zoom(d.poster, `<img src="${d.poster.src}" alt="${d.poster.alt}" loading="lazy">`)}
          <figcaption class="mono">${d.poster.cap}</figcaption>
        </figure>
      </div>`;
    const big = $(".w-select__big", stage);
    const bigImg = $("img", big);
    const list = $(".w-select__roster", stage);
    const pick = (k, confirm = false) => {
      at = (k + roster.length) % roster.length;
      $$("[role=option]", stage).forEach((o) => o.setAttribute("aria-selected", +o.dataset.k === at));
      bigImg.src = roster[at].src;
      bigImg.alt = roster[at].alt;
      big.classList.remove("is-chosen");
      if (confirm) { void big.offsetWidth; big.classList.add("is-chosen"); }
    };
    list.addEventListener("click", (e) => { const o = e.target.closest("[role=option]"); if (o) pick(+o.dataset.k, true); });
    list.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); pick(at + 1); }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); pick(at - 1); }
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(at, true); }
    });
    $$("[role=option]", stage).forEach((o) => o.addEventListener("pointerenter", () => pick(+o.dataset.k)));
  },

  // thanksgiving: a deck — click to deal the next slide
  deck(stage, w, d) {
    const cards = d.cards;
    stage.innerHTML = `
      <div class="w-deck">
        <div class="w-deck__pile" tabindex="0" role="button" aria-label="deal the next slide">
          ${cards.map((c, k) => `<img src="${c.src}" alt="${c.alt}" style="--k:${k}" draggable="false" loading="lazy">`).join("")}
        </div>
        <p class="w-deck__side mono"><span class="w-deck__count">1 / ${cards.length}</span> · <span class="w-deck__cap">${cards[0].cap}</span> · click to deal the next slide</p>
      </div>`;
    const pile = $(".w-deck__pile", stage);
    const imgs = $$("img", pile);
    const order = imgs.map((_, k) => k);
    const layout = () => order.forEach((idx, pos) => {
      imgs[idx].style.setProperty("--pos", Math.min(pos, 4));
      imgs[idx].style.zIndex = cards.length - pos;
    });
    const deal = () => {
      const top = order.shift();
      imgs[top].classList.add("is-dealt");
      setTimeout(() => { imgs[top].classList.remove("is-dealt"); order.push(top); layout(); }, reduceMotion ? 0 : 380);
      $(".w-deck__count", stage).textContent = `${order[0] + 1} / ${cards.length}`;
      $(".w-deck__cap", stage).textContent = cards[order[0]].cap;
    };
    pile.addEventListener("click", deal);
    pile.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); deal(); } });
    layout();
  },

  // yearbook: flip through spreads like the real book
  book(stage, w) {
    const spreads = w.spreads;
    let at = 0;
    stage.innerHTML = `
      <div class="w-book">
        <div class="w-book__spread" tabindex="0" aria-label="yearbook spreads, use arrow keys">
          <img class="w-book__l" alt="">
          <img class="w-book__r" alt="">
          <span class="w-book__turn" aria-hidden="true"></span>
        </div>
        <div class="w-book__bar">
          <button type="button" class="w-book__prev" aria-label="previous spread">←</button>
          <span class="w-book__n mono"></span>
          <button type="button" class="w-book__next" aria-label="next spread">→</button>
        </div>
        <p class="w-hint mono">click the right page to turn it · ← → on the keyboard</p>
      </div>`;
    const spread = $(".w-book__spread", stage);
    const [L, R] = [$(".w-book__l", stage), $(".w-book__r", stage)];
    const turn = $(".w-book__turn", stage);
    const show = () => {
      const [a, b] = spreads[at];
      L.src = a.src; L.alt = a.alt;
      if (b) { R.src = b.src; R.alt = b.alt; R.hidden = false; } else { R.hidden = true; }
      spread.classList.toggle("is-single", !b);
      $(".w-book__n", stage).textContent = `${a.cap}${b ? ` – ${b.cap}` : ""}`;
      $(".w-book__prev", stage).disabled = at === 0;
      $(".w-book__next", stage).disabled = at === spreads.length - 1;
    };
    const go = (dir) => {
      const n = at + dir;
      if (n < 0 || n >= spreads.length) return;
      if (!reduceMotion) {
        turn.style.backgroundImage = `url("${(dir > 0 ? R : L).src}")`;
        turn.className = `w-book__turn is-${dir > 0 ? "fwd" : "back"}`;
        setTimeout(() => (turn.className = "w-book__turn"), 600);
      }
      at = n;
      show();
    };
    spread.addEventListener("click", (e) => go(e.clientX > spread.getBoundingClientRect().left + spread.offsetWidth / 2 ? 1 : -1));
    spread.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
    $(".w-book__prev", stage).addEventListener("click", () => go(-1));
    $(".w-book__next", stage).addEventListener("click", () => go(1));
    show();
  },

  // this portfolio: the grid and the snapping cursor, up close. the box is drawn 2.5x the
  // site's scale, and the marker snaps to its points as you move
  cursor(stage) {
    stage.innerHTML = `
      <div class="w-cur">
        <canvas class="w-cur__c" data-own-cursor aria-label="the drafting grid and snapping cursor, enlarged; move over it to try the cursor"></canvas>
        <p class="w-cur__read mono">x 00 · y 00</p>
        <p class="w-hint mono">the site's grid at 2.5x · the marker snaps to the nearest point</p>
      </div>`;
    const c = $(".w-cur__c", stage);
    const read = $(".w-cur__read", stage);
    const ctx = c.getContext("2d");
    const CELL = 70; // 28px at 2.5x
    let W = 0, H = 0, mx = 0, my = 0, sx = -1, sy = -1, on = false;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (let x = 0, i = 0; x <= W; x += CELL, i++) {
        const near = on ? Math.max(0, 1 - Math.abs(x - mx) / 260) : 0;
        ctx.strokeStyle = `rgba(234,156,196,${(i % 4 === 0 ? 0.45 : 0.2) + near * 0.35})`;
        ctx.lineWidth = i % 4 === 0 ? 1.5 : 1;
        ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); ctx.stroke();
      }
      for (let y = 0, j = 0; y <= H; y += CELL, j++) {
        const near = on ? Math.max(0, 1 - Math.abs(y - my) / 260) : 0;
        ctx.strokeStyle = `rgba(234,156,196,${(j % 4 === 0 ? 0.45 : 0.2) + near * 0.35})`;
        ctx.lineWidth = j % 4 === 0 ? 1.5 : 1;
        ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke();
      }
      ctx.lineWidth = 1;
      if (!on) return;
      // guide lines through the snapped point
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = "rgba(255,255,255,0.35)";
      ctx.beginPath(); ctx.moveTo(sx + 0.5, 0); ctx.lineTo(sx + 0.5, H); ctx.moveTo(0, sy + 0.5); ctx.lineTo(W, sy + 0.5); ctx.stroke();
      ctx.setLineDash([]);
      // the marker, at 2.5x: a box and a cross
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2.5;
      ctx.strokeRect(sx - 9, sy - 9, 18, 18);
      ctx.beginPath(); ctx.moveTo(sx - 22, sy); ctx.lineTo(sx + 22, sy); ctx.moveTo(sx, sy - 22); ctx.lineTo(sx, sy + 22); ctx.stroke();
      // the exact pointer
      ctx.fillStyle = "#fff"; ctx.fillRect(Math.round(mx) - 2.5, Math.round(my) - 2.5, 5, 5);
      ctx.lineWidth = 1;
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.font = "500 18px JetBrains Mono, monospace";
      const label = `X${String(Math.round(sx / CELL)).padStart(3, "0")}  Y${String(Math.round(sy / CELL)).padStart(3, "0")}`;
      ctx.fillText(label, Math.min(sx + 30, W - 170), Math.max(sy - 24, 24));
      read.textContent = `x ${String(Math.round(sx / CELL)).padStart(2, "0")} · y ${String(Math.round(sy / CELL)).padStart(2, "0")}`;
    };
    const size = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const move = (e) => {
      const r = c.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
      sx = Math.round(mx / CELL) * CELL; sy = Math.round(my / CELL) * CELL;
      on = true;
      draw();
    };
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerdown", move);
    c.addEventListener("pointerleave", () => { on = false; draw(); });
    new ResizeObserver(size).observe(c);
  },

  // this portfolio: blueprint mode outlines every box on the page
  blueprint(stage, w) {
    stage.innerHTML = `
      <div class="w-blue">
        <figure class="w-blue__shot cs__media"><img src="${w.gallery[0].src}" alt="${w.gallery[0].alt}"></figure>
        <div class="w-blue__panel">
          <label class="w-switch">
            <input type="checkbox" id="blueprint">
            <span class="w-switch__track" aria-hidden="true"></span>
            <span class="mono">blueprint mode</span>
          </label>
          <p class="w-hint mono">turn it on to see every box this page is made of.</p>
          <pre class="w-blue__tree mono">my-portfolio/
├─ index.html
├─ dev.html · design.html
├─ portfolio.html   <span class="pink">← you are here</span>
├─ css/style.css
├─ js/
│  ├─ main.js     entry
│  ├─ grid.js     canvas grid + cursor
│  ├─ nav.js · footer.js
│  ├─ data.js     every project
│  └─ case.js     this page
└─ assets/</pre>
        </div>
      </div>`;
    $("#blueprint", stage).addEventListener("change", (e) => {
      document.documentElement.classList.toggle("is-blueprint", e.target.checked);
    });
  },
};
