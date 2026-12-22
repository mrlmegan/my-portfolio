// the whole site is one frame.
//   left: who (my name in two rows, my middle name in mongolian script beside it),
//   the work in two groups (dev projects, then the smaller design pieces), then about me and
//   four small icons for the ways to get in touch. it never moves.
//   right: the stage, the only thing that changes. each view has its own address:
//     (no hash)   the landing: one big sentence and three folders, one screen; projects open in place
//     #about      the same, then a bit more, education and skills below it
//     #menkai     a dev project as a case study, or a design project as a gallery
//     #email, #linkedin, #github, #resume   a short page, each with its own object
//   hover a project name and its letters flip, one by one. whatever is open stays lit;
//   click it again, or click my name, or press Esc, to go back to the about.
//   in the hero, pointing at a project lights the room in its colour and shows a small preview.
import { VISIBLE } from "./data.js";
import { ME, SITE, PAGES, RESUME } from "./site.js";
import { renderCase, foldParts } from "./case.js";
import { MARKS } from "./nav.js";
import { keyboard, initKeyboard } from "./keyboard.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const year = (y) => y.replace(/\s*·\s*20/, "–").replace(/\s*·\s*/, "–");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EXT = 'target="_blank" rel="noopener noreferrer"';
const PAGE_KEYS = ["email", "linkedin", "github", "resume"];

export function renderHome() {
  const row = (w) => `
    <li><a class="row" href="#${w.slug}" data-slug="${w.slug}"><span>${w.name}</span><span class="row__year">${year(w.year)}</span></a></li>`;
  $("#index-list").innerHTML = VISIBLE.filter((w) => w.kind === "dev").map(row).join("");
  $("#design-list").innerHTML = VISIBLE.filter((w) => w.kind === "design").map(row).join("");
  $("#view-about").innerHTML = about();
  $$("#view-about .ab__hello").forEach(splitWords);
  initKeyboard($("#view-about"));
  // hearts and stars stay out of the way: any that would sit on words, pictures or the
  // folders' glass panel are hidden, and checked again when the layout changes
  let clearT;
  const reclear = () => { clearTimeout(clearT); clearT = setTimeout(() => { sky($("#view-about")); clearSprites($("#view-about")); }, 120); };
  let lastH = 0;
  new ResizeObserver(() => { const h = $("#view-about").scrollHeight; if (Math.abs(h - lastH) > 40) { lastH = h; reclear(); } }).observe($("#view-about .ab"));
  addEventListener("resize", reclear);
  document.fonts?.ready.then(reclear);
  reclear();
  window.__reclearSprites = reclear;
  glows();
  // pointing at a project in the about's opening sentence lights its row in the index
  $$("#view-about [data-hint]").forEach((a) => {
    const r = $(`.row[data-slug="${a.dataset.hint}"]`);
    if (!r) return;
    a.addEventListener("pointerenter", () => r.classList.add("is-hint"));
    a.addEventListener("pointerleave", () => r.classList.remove("is-hint"));
  });
  // the projects folder opens the cards right below it
  const ab = $("#view-about .ab"), fold = $("#fold-projects"), inner = $("#view-about .ab__projects-in");
  setProjects = (open, move = true) => {
    ab.classList.toggle("is-projects", open);
    fold.setAttribute("aria-expanded", String(open));
    inner.inert = !open;
    if (move) glide(open ? $("#projects").getBoundingClientRect().top + scrollY - 32 : 0);
  };
  fold.addEventListener("click", () => setProjects(!ab.classList.contains("is-projects")));
  // the script stands on the panel's own right edge, not the narrower text column's, so the same
  // share of it shows at every width
  const mark = $("#view-about .hero__mark"), stage = $(".stage");
  if (mark && stage && "ResizeObserver" in window) {
    // it shows as much of itself as the room beside the sentence allows: all of it on a wide
    // screen (a little in from the edge), down to a bit under half when it's tight
    const range = document.createRange();
    const place = () => {
      if (!mark.offsetParent) return;
      const sr = stage.getBoundingClientRect();
      mark.style.setProperty("--mark-r", `${-(sr.right - mark.offsetParent.getBoundingClientRect().right)}px`);
      let right = 0;
      $$("#view-about .hero__text--home :is(.ab__hello, .ab__sub)").forEach((el) => { range.selectNodeContents(el); for (const r of range.getClientRects()) right = Math.max(right, r.right); });
      const mw = mark.offsetWidth, free = sr.right - right - 32;
      const visible = Math.max(mw * 0.44, Math.min(mw, free));
      const tx = visible >= mw ? -Math.min(32, free - mw) : mw - visible;
      mark.style.setProperty("--mark-x", `${Math.round(tx)}px`);
    };
    placeMark = place;
    new ResizeObserver(place).observe(stage);
    document.fonts?.ready.then(place);
  }
  // each card rests on its clip's first frame and plays only while you hover it (or tab to it).
  // the clip loads the first time; leaving stops it and returns it to that first frame.
  // with reduced motion, or on a touch screen with no hover, the still stays
  if (!reduce && matchMedia("(hover: hover)").matches) {
    document.querySelectorAll("#view-about .pcard").forEach((card) => {
      const v = card.querySelector(".pcard__loop");
      if (!v) return;
      let off, wait;
      const start = () => {
        if (!v.src) v.src = v.dataset.src;
        v.play().then(() => { if (card.matches(":hover, :focus")) v.classList.add("is-on"); else v.pause(); }).catch(() => {});
      };
      // a short pause first, so sweeping across the cards doesn't set them all off
      const play = () => { clearTimeout(off); clearTimeout(wait); wait = setTimeout(start, 140); };
      const stop = () => {
        clearTimeout(wait);
        v.classList.remove("is-on");
        off = setTimeout(() => { v.pause(); v.currentTime = 0; }, 600);
      };
      card.addEventListener("pointerenter", play);
      card.addEventListener("pointerleave", stop);
      card.addEventListener("focus", play);
      card.addEventListener("blur", stop);
    });
  }
  // "design work" in the sentence opens the same drawer and glides straight to the three design
  // cards (its pictures still open each project). the target is where the cards will sit once
  // the drawer has opened: their place in the drawer, plus the drawer's top padding (64px)
  const dw = $("#view-about .hl--design");
  if (dw) {
    dw.setAttribute("role", "link");
    dw.tabIndex = 0;
    const toDesign = () => {
      const first = $$("#view-about .pcard").find((c) => VISIBLE.find((w) => w.slug === c.dataset.card)?.kind === "design");
      const y = $("#projects").getBoundingClientRect().top + scrollY + (first.getBoundingClientRect().top - inner.getBoundingClientRect().top) + 64 - 32;
      setProjects(true, false);
      glide(y);
    };
    dw.addEventListener("click", (e) => { if (!e.target.closest("a")) toDesign(); });
    dw.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target === dw) toDesign(); });
  }
  $("#view-about .ab__down")?.addEventListener("click", (e) => {
    e.preventDefault();
    glide($("#more").getBoundingClientRect().top + scrollY - 32);
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-pop]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    openPop(a.dataset.pop, a);
  });
  router();
}

let setProjects = () => {};
let placeMark = () => {};

// ---- pointing at a project in the hero: the room takes on its colour, while its little object
// grows out of its place in the line (that part is css: .chip)
const GLOW = { "little-desk": "#ffb35c", menkai: "#e5342b" };
function glows() {
  const hero = $("#view-about .hero");
  if (!hero) return;
  $$("a[data-hint], .hl--design", hero).forEach((el) => {
    const on = () => { hero.style.setProperty("--glow", GLOW[el.dataset.hint] || "#9b7fd4"); hero.classList.add("is-glow"); };
    const out = () => { if (!hero.querySelector("a[data-hint]:hover, .hl--design:hover")) hero.classList.remove("is-glow"); };
    el.addEventListener("pointerenter", on);
    el.addEventListener("pointerleave", out);
    el.addEventListener("focus", on);
    el.addEventListener("blur", out);
  });
}

// the page glides to y in step with the projects drawer (same length, same easing), starting at
// once: the drawer grows as the page scrolls, so the scroll is never stopped short
function glide(y) {
  if (reduce) return window.scrollTo(0, y);
  // the same length and feel as every other move on the site (--move-t, --move-e)
  const from = scrollY, t0 = performance.now(), dur = 600;
  const ease = (t) => 1 - Math.pow(1 - t, 4);
  const step = (now) => {
    const t = Math.min(1, (now - t0) / dur);
    window.scrollTo(0, from + (y - from) * ease(t));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ---- résumé and say hi, opened from the folders: the same pages, as a pop-up over the hero.
// it is as wide as the panel on the right (index open or folded), centred in the window
let pop;
const fitPop = () => {
  if (!pop?.open) return;
  const r = $("#stage").getBoundingClientRect(), gap = 14, frame = 12;
  // as wide as the panel, but centred in the window
  pop.style.setProperty("--pop-l", `${Math.round((innerWidth - (r.width - gap * 2)) / 2)}px`);
  pop.style.setProperty("--pop-t", `${frame + gap}px`);
  pop.style.setProperty("--pop-w", `${Math.round(r.width - gap * 2)}px`);
  pop.style.setProperty("--pop-h", `${innerHeight - (frame + gap) * 2}px`);
};
addEventListener("resize", fitPop);
function openPop(key, opener) {
  if (!pop) {
    pop = document.createElement("dialog");
    pop.className = "pop";
    pop.innerHTML = `<button class="pop__x" type="button" aria-label="Close"><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4 L12 12 M12 4 L4 12"/></svg></button><div class="pop__body"></div>`;
    const shut = () => {
      if (!pop.open || pop.classList.contains("is-closing")) return;
      if (reduce) return pop.close();
      pop.classList.add("is-closing");
      setTimeout(() => { pop.classList.remove("is-closing"); pop.close(); }, 220);
    };
    pop.querySelector(".pop__x").addEventListener("click", shut);
    pop.addEventListener("cancel", (e) => { e.preventDefault(); shut(); });
    // a click on the dimmed page around it closes it too
    pop.addEventListener("click", (e) => { if (e.target === pop) shut(); });
    pop.addEventListener("close", () => { document.documentElement.classList.remove("pop-open"); pop.opener?.focus({ preventScroll: true }); });
    document.body.append(pop);
  }
  pop.opener = opener;
  pop.setAttribute("aria-label", { resume: "Résumé", email: "Say hi", linkedin: "LinkedIn", github: "GitHub" }[key] || key);
  const body = pop.querySelector(".pop__body");
  // the contact pages get a few pixel hearts and stars; the résumé stays plain
  body.innerHTML = page(key) + (key === "resume" ? "" : sprinkle("pop__spr", POP_SPR));
  copyButtons(body);
  requestAnimationFrame(() => clearSprites(body));
  body.scrollTop = 0;
  document.documentElement.classList.add("pop-open");
  pop.showModal();
  fitPop();
  pop.querySelector(".pop__x").focus({ preventScroll: true });
}

// ---- small drawn icons for the notion-ish bits
const ICON = {
  languages: `<path d="M5.5 4.5 L2 8 L5.5 11.5 M10.5 4.5 L14 8 L10.5 11.5"/>`,
  frameworks: `<path d="M8 2 L14 5 L8 8 L2 5 Z M2 8 L8 11 L14 8 M2 11 L8 14 L14 11"/>`,
  design: `<path d="M3 13 L4 9.5 L11 2.5 L13.5 5 L6.5 12 Z M9.5 4 L12 6.5"/>`,
  media: `<path d="M2 4 L14 4 L14 12 L2 12 Z M6.5 6.2 L10.2 8 L6.5 9.8 Z"/>`,
  tools: `<path d="M10 2.5 C12 2 14 4 13.5 6 C13 7.6 11.2 8.2 9.8 7.6 L4.5 13 C3.8 13.7 2.8 13.2 3 12.3 L8.4 6.2 C7.8 4.8 8.4 3 10 2.5 Z"/>`,
};
// the pixel heart and star from my profile picture, drawn on a grid so they stay crisp at any size
const PIX = {
  sparkle: [".#.", "###", ".#."],
  heart: [".###.###.", "#########", "#########", ".#######.", "..#####..", "...###...", "....#...."],
  star: [".....#.....", ".....#.....", "....###....", "....###....", "###########", ".#########.", "..#######..", "...#####...", "..#######..", "..###.###..", ".##.....##."],
};
const pix = (k) => { const g = PIX[k]; return `<svg viewBox="0 0 ${g[0].length} ${g.length}" shape-rendering="crispEdges" aria-hidden="true"><path d="${g.flatMap((r, y) => [...r].map((c, x) => (c === "#" ? `M${x} ${y}h1v1h-1z` : ""))).join("")}"/></svg>`; };
// where they float: x and y in % of the box, size in px, delay in s
const SPRINKLE = [
  ["heart", 6, 14, 26, 0], ["star", 84, 8, 24, 1.2], ["heart", 92, 40, 18, 2.1], ["star", 2, 52, 18, 0.6],
  ["heart", 78, 70, 22, 1.7], ["star", 16, 84, 14, 2.6], ["heart", 50, 2, 12, 0.9],
];
// hides each sprite in root that overlaps something readable or the dock, with a little room
// words are measured line by line (not as whole blocks), so stars can sit in the gaps beside them
const AVOID_TEXT = "h1, h2, h3, p, li, dt, dd, .pill, .tag";
const AVOID = "button, img, video, .dock, .hero__ring, .kb__chat, .kb__foot, .pcard, .postcard, .badge__card, .badge__strap, .repo";
function clearSprites(root) {
  if (!root) return;
  const sprs = $$(".spr", root);
  if (!sprs.length) return;
  sprs.forEach((s) => s.classList.remove("is-hid"));
  const ok = (el) => !el.closest(".sky, .pop__spr, .hero__spr, .kk") && el.offsetParent !== null;
  // what's actually on show: clipped by any ancestor that hides its overflow (a closed drawer)
  const shown = (r, el) => {
    for (let a = el.parentElement; a && a !== root.parentElement; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if (cs.overflow === "visible" && cs.overflowY === "visible") continue;
      const c = a.getBoundingClientRect();
      r = new DOMRect(Math.max(r.left, c.left), Math.max(r.top, c.top), Math.min(r.right, c.right) - Math.max(r.left, c.left), Math.min(r.bottom, c.bottom) - Math.max(r.top, c.top));
      if (r.width <= 0 || r.height <= 0) return null;
    }
    return r;
  };
  const boxes = $$(AVOID, root).filter(ok).map((el) => shown(el.getBoundingClientRect(), el)).filter(Boolean);
  const range = document.createRange(), words = [];
  $$(AVOID_TEXT, root).filter(ok).forEach((el) => { range.selectNodeContents(el); words.push(...range.getClientRects()); });
  boxes.push(...words);
  // the stitched line over each section
  $$(".ab__sec--pair", root).filter(ok).forEach((el) => { const r = el.getBoundingClientRect(); boxes.push(new DOMRect(r.left, r.top, r.width, 16)); });
  // specks only need to miss the words, where they'd read as stray punctuation
  $$(".sky__dust", root).forEach((d) => {
    const r = d.getBoundingClientRect();
    d.classList.toggle("is-hid", words.some((b) => r.right + 4 > b.left && r.left - 4 < b.right && r.bottom + 2 > b.top && r.top - 2 < b.bottom));
  });
  const real = boxes.filter((r) => r.width && r.height);
  const pad = 14;
  sprs.forEach((s) => {
    if (s.closest(".hero__spr")) return; // the few around my photo are placed by hand
    const r = s.getBoundingClientRect();
    if (!r.width) return;
    const hit = real.some((b) => r.right + pad > b.left && r.left - pad < b.right && r.bottom + pad > b.top && r.top - pad < b.bottom);
    s.classList.toggle("is-hid", hit);
  });
}

// the about's sky: a field of hearts, stars, sparkles and specks of dust across the whole page,
// like looking up at night. the same sky every visit (seeded), denser the bigger the page,
// each one twinkling on its own clock. hearts and stars that land on words are hidden
function sky(view) {
  if (!view) return;
  let el = view.querySelector(":scope > .sky");
  if (!el) { el = document.createElement("div"); el.className = "sky"; el.setAttribute("aria-hidden", "true"); view.prepend(el); }
  if (view.dataset.mode !== "about") { el.innerHTML = ""; return; }
  const w = view.clientWidth, h = view.scrollHeight;
  let seed = 20261221;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const n = Math.round((w * h) / 8000), dust = Math.round((w * h) / 6500);
  // on the first screen they gather round the photo and thin out towards (and fade behind) the
  // headline; further down the page they're sparser
  const vr = view.getBoundingClientRect();
  const rel = (el) => { const b = el?.getBoundingClientRect(); return b && b.width ? { l: b.left - vr.left, t: b.top - vr.top, r: b.right - vr.left, b: b.bottom - vr.top } : null; };
  const me = rel(view.querySelector(".hero__me")), hl = rel(view.querySelector(".hero__text--about .ab__hello")), hero = rel(view.querySelector(".hero"));
  const cx = me ? (me.l + me.r) / 2 : w * 0.75, cy = me ? (me.t + me.b) / 2 : 300, R = Math.max(160, w * 0.3);
  const kb = rel(view.querySelector(".ab__sec--kb"));
  let html = "";
  for (let i = 0; i < n; i++) {
    const t = r(), k = t < 0.45 ? "sparkle" : t < 0.75 ? "star" : "heart";
    const size = k === "sparkle" ? 5 + Math.round(r() * 4) : 7 + Math.round(r() * r() * 9);
    const x = r() * 0.98, y = r() * 0.99, px = x * w, py = y * h;
    let o = 0.25 + r() * 0.45, keep = r();
    if (hero && py < hero.b) {
      const near = Math.exp(-Math.hypot(px - cx, py - cy) / R);
      if (keep > 0.12 + 0.88 * near) continue;
      if (hl) {
        const dx = Math.max(hl.l - px, 0, px - hl.r), dy = Math.max(hl.t - py, 0, py - hl.b);
        o *= Math.min(1, Math.hypot(dx, dy) / 140);
        if (o < 0.08) continue;
      }
    } else {
      // full round the keyboard, only a few behind the reading
      const by = kb && py > kb.t - 40 && py < kb.b + 20;
      if (keep > (by ? 0.55 : 0.16)) continue;
      if (!by) o *= 0.75;
    }
    html += `<i class="spr spr--${k}" style="left:${(x * 100).toFixed(2)}%;top:${(y * 100).toFixed(2)}%;width:${size}px;--o:${o.toFixed(2)};--t:${(3 + r() * 5).toFixed(1)}s;animation-delay:${(-r() * 8).toFixed(1)}s">${pix(k)}</i>`;
  }
  for (let i = 0; i < dust; i++) {
    html += `<b class="sky__dust" style="left:${(r() * 100).toFixed(2)}%;top:${(r() * 100).toFixed(2)}%;--o:${(0.15 + r() * 0.4).toFixed(2)};--t:${(2 + r() * 6).toFixed(1)}s;animation-delay:${(-r() * 8).toFixed(1)}s${r() < 0.25 ? ";width:3px;height:3px" : ""}"></b>`;
  }
  el.innerHTML = html;
}

const HOME_SPR = [
  ["heart", 3, 9, 16, 0], ["sparkle", 21, 17, 9, 1.4], ["star", 47, 6, 13, 2.3], ["sparkle", 72, 14, 11, 0.8], ["heart", 83, 24, 11, 2.9],
  ["star", 6, 88, 14, 1.1], ["heart", 24, 95, 11, 2.0], ["sparkle", 30, 83, 8, 0.3], ["sparkle", 69, 86, 10, 1.8], ["heart", 78, 93, 15, 0.6], ["star", 84, 74, 11, 2.5],
];
const POP_SPR = [
  ["heart", 4, 6, 16, 0], ["star", 90, 4, 14, 1.3], ["star", 2, 46, 11, 2.2], ["heart", 95, 38, 12, 0.7],
  ["star", 8, 88, 13, 1.8], ["heart", 88, 84, 15, 2.6], ["heart", 48, 2, 9, 3.1], ["star", 56, 95, 10, 0.4],
];
const sprinkle = (cls, list = SPRINKLE) => `<div class="${cls}" aria-hidden="true">${list.map(([k, x, y, s, d]) => `<i class="spr spr--${k}" style="--x:${x}%;--y:${y}%;--s:${s}px;--d:${d}s">${pix(k)}</i>`).join("")}</div>`;
// a folder: its back, a sheet of paper, and a front that tips open on hover. the three parts are
// small pictures of a real 3D model
const folder = (g) => `<svg class="fold__svg" viewBox="0 0 72 60" aria-hidden="true">
  ${foldParts}<g class="fold__glyph" transform="translate(27.5 28.5) scale(0.72)">${MARKS[g]}</g></g>
</svg>`;
const icon = (k, cls = "i") => `<svg class="${cls}" viewBox="0 0 16 16" aria-hidden="true">${ICON[k]}</svg>`;

// ---- the about: the first thing you see, and the notebook's page.
// it opens on one big sentence. the work in it is linked, each with a small picture set into
// the line, so the sentence is also the way in. then the projects, the skills, a bit more.
function about() {
  const skills = RESUME.skills.map(([k, v]) => ({ key: k.toLowerCase(), label: k, items: v.split(/,\s*/) }));
  const by = (slug) => VISIBLE.find((w) => w.slug === slug);
  // the same 3D objects as the projects below, cut out to sit in the line
  const CUT = { "little-desk": 424, menkai: 654, aplus: 355, yearbook: 310, "umass-design": 355 };
  const chip = (slug) => `<img class="chip" src="assets/img/thumbs/cut/${slug}.webp" alt="" width="${CUT[slug]}" height="440" decoding="async">`;
  // the last word stays on the same line as its picture
  const tail = (words, pic) => { const i = words.lastIndexOf(" "); return `${words.slice(0, i + 1)}<span class="nw">${words.slice(i + 1)}${pic}</span>`; };
  // a phrase that opens its project; a comma after it rides with its picture, so it never starts a line
  const hl = (slug, words, p = "") => `<a class="hl" href="#${slug}" data-hint="${slug}">${tail(words, chip(slug) + (p ? `<span class="hl__p">${p}</span>` : ""))}</a>`;
  // a project is a 3D scene standing straight on the page, its name underneath. the scenes are one
  // set; pointing at one starts it moving from the very frame you were looking at
  const card = (w, k) => `
            <a class="pcard${k === 0 ? " pcard--feature" : ""}" href="#${w.slug}" data-card="${w.slug}" style="--i:${k}">
              <span class="pcard__pic"><img src="assets/video/cards/${w.slug}.jpg" alt="" width="${k ? 1200 : 1600}" height="${k ? 900 : 800}" loading="lazy" decoding="async"><video class="pcard__loop" data-src="assets/video/cards/${w.slug}.mp4" muted loop playsinline preload="none" aria-hidden="true"></video></span>
              <span class="pcard__body">
                <span class="pcard__name"><span class="pcard__title">${w.name}</span><span class="row__year">${year(w.year)}</span></span>
                <span class="pcard__line">${w.line}</span>
              </span>
            </a>`;
  const edu = RESUME.education.map((e) => `
          <li class="edu__item"><div><p class="edu__what">${e.what}</p><p class="edu__where">${e.where}</p></div><span class="row__year">${e.when.replace(/\s*–\s*/, "–")}</span></li>`).join("");
  return `
    <div class="ab">
      <header class="hero">
        <div class="hero__glow" aria-hidden="true"></div>
        <img class="hero__mark" src="assets/img/brand/script-outline.webp" alt="" aria-hidden="true" width="480" height="1642" decoding="async">
        <div class="hero__text hero__text--home">
          <h1 class="ab__hello">Hello, I'm <em>Megan</em>. <span class="ab__soft">Here's an assortment of things I've thought about a little too much:</span> ${hl("little-desk", "a planner that lives in a pixel room", ",")} ${hl("menkai", "a truck dealer's website", ",")}<span class="ab__soft"> and</span> <span class="hl hl--design">${tail("design work", `<span class="chips">${["aplus", "yearbook", "umass-design"].map((k) => `<a href="#${k}" data-hint="${k}" aria-label="${by(k).name}">${chip(k)}</a>`).join("")}</span>`)}</span> <span class="ab__soft nw">along the way.</span></h1>
          <p class="ab__sub">Design, development, and everything in between. CS at UMass Amherst.</p>
        </div>
        <div class="hero__text hero__text--about">
          <figure class="hero__me">
            ${sprinkle("hero__spr", [["heart", -16, 6, 20, 0], ["star", 96, -4, 18, 1.2], ["heart", 104, 62, 14, 2.1], ["star", -12, 78, 14, 0.6], ["heart", 70, 104, 12, 1.7]])}
            <span class="hero__ring"><img src="assets/img/about/me.jpg" alt="Megan Ulambayar" width="900" height="900" decoding="async"></span><svg class="hero__bow" viewBox="0 0 19 11" shape-rendering="crispEdges" aria-hidden="true"><path fill="#f6bdd1" d="M1 0h1v1h-1zM2 0h1v1h-1zM16 0h1v1h-1zM17 0h1v1h-1zM0 1h1v1h-1zM3 1h1v1h-1zM4 1h1v1h-1zM14 1h1v1h-1zM15 1h1v1h-1zM18 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM5 2h1v1h-1zM13 2h1v1h-1zM14 2h1v1h-1zM15 2h1v1h-1zM16 2h1v1h-1zM18 2h1v1h-1zM0 3h1v1h-1zM1 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM5 3h1v1h-1zM6 3h1v1h-1zM12 3h1v1h-1zM13 3h1v1h-1zM14 3h1v1h-1zM15 3h1v1h-1zM16 3h1v1h-1zM17 3h1v1h-1zM18 3h1v1h-1zM0 4h1v1h-1zM1 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM7 4h1v1h-1zM11 4h1v1h-1zM15 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM18 4h1v1h-1zM0 5h1v1h-1zM1 5h1v1h-1zM2 5h1v1h-1zM3 5h1v1h-1zM4 5h1v1h-1zM5 5h1v1h-1zM6 5h1v1h-1zM7 5h1v1h-1zM11 5h1v1h-1zM12 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM15 5h1v1h-1zM16 5h1v1h-1zM17 5h1v1h-1zM18 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM7 6h1v1h-1zM11 6h1v1h-1zM15 6h1v1h-1zM16 6h1v1h-1zM17 6h1v1h-1zM18 6h1v1h-1zM0 7h1v1h-1zM1 7h1v1h-1zM2 7h1v1h-1zM3 7h1v1h-1zM4 7h1v1h-1zM5 7h1v1h-1zM6 7h1v1h-1zM12 7h1v1h-1zM13 7h1v1h-1zM14 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM17 7h1v1h-1zM18 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM3 8h1v1h-1zM4 8h1v1h-1zM5 8h1v1h-1zM13 8h1v1h-1zM14 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM18 8h1v1h-1zM0 9h1v1h-1zM3 9h1v1h-1zM4 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM18 9h1v1h-1zM1 10h1v1h-1zM2 10h1v1h-1zM16 10h1v1h-1zM17 10h1v1h-1z"/><path fill="#fde6ef" d="M1 1h1v1h-1zM2 1h1v1h-1zM16 1h1v1h-1zM17 1h1v1h-1zM1 2h1v1h-1zM17 2h1v1h-1z"/><path fill="#e79bb9" d="M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM12 4h1v1h-1zM13 4h1v1h-1zM14 4h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM12 6h1v1h-1zM13 6h1v1h-1zM14 6h1v1h-1zM1 8h1v1h-1zM17 8h1v1h-1zM1 9h1v1h-1zM2 9h1v1h-1zM16 9h1v1h-1zM17 9h1v1h-1z"/><path fill="#efa6c2" d="M8 3h1v1h-1zM9 3h1v1h-1zM10 3h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM8 5h1v1h-1zM9 5h1v1h-1zM10 5h1v1h-1zM8 6h1v1h-1zM9 6h1v1h-1zM10 6h1v1h-1zM8 7h1v1h-1zM9 7h1v1h-1zM10 7h1v1h-1z"/></svg>
          </figure>
          <div>
            <h1 class="ab__hello">Hello, I'm <em>Megan</em>. <span class="ab__soft">I write code like a designer, and design like someone who'll have to build it.</span></h1>
            <p class="ab__sub">Computer science at UMass Amherst.</p>
            <a class="ab__down" href="#more">Keep scrolling <svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3 V12.5 M4 9 L8 13 L12 9"/></svg></a>
          </div>
        </div>
        ${sprinkle("hero__px", HOME_SPR)}
        <nav class="dock dock--home" aria-label="Open">
          <button class="fold" type="button" id="fold-projects" aria-expanded="false" aria-controls="projects"><span class="fold__ico">${folder("grid")}<span class="fold__count" aria-label="${VISIBLE.length} projects">${VISIBLE.length}</span></span><span class="fold__name">Projects</span></button>
          <a class="fold" href="#resume" data-pop="resume" aria-haspopup="dialog">${folder("resume")}<span class="fold__name">Résumé</span></a>
          <a class="fold" href="#email" data-pop="email" aria-haspopup="dialog">${folder("email")}<span class="fold__name">Say hi</span></a>
        </nav>
        <nav class="dock dock--about" aria-label="Find me">
          <a class="fold" href="#email" data-pop="email" aria-haspopup="dialog">${folder("email")}<span class="fold__name">Email</span></a>
          <a class="fold" href="#linkedin" data-pop="linkedin" aria-haspopup="dialog">${folder("linkedin")}<span class="fold__name">LinkedIn</span></a>
          <a class="fold" href="#github" data-pop="github" aria-haspopup="dialog">${folder("github")}<span class="fold__name">GitHub</span></a>
          <a class="fold" href="#resume" data-pop="resume" aria-haspopup="dialog">${folder("resume")}<span class="fold__name">Résumé</span></a>
        </nav>
      </header>

      <!-- the projects folder opens this, right here; until then the hero is the whole screen -->
      <section class="ab__projects" id="projects" aria-label="Projects">
        <div class="ab__projects-in" inert>
          <div class="pcards">${VISIBLE.map(card).join("")}
          </div>
        </div>
      </section>

      <!-- only on the about (#about): the rest of me, below the hero -->
      <div class="ab__more" id="more">
        <section class="ab__sec ab__sec--pair">
          <h2 class="ab__h">A bit more</h2>
          <div>${ME.paragraphs.map((p, k) => `<p class="ab__p${k ? " sub" : ""}">${p}</p>`).join("")}</div>
        </section>

        <section class="ab__sec ab__sec--pair ab__sec--kb">
          <h2 class="ab__h">On my desk</h2>
${keyboard()}
        </section>

        <section class="ab__sec ab__sec--pair">
          <h2 class="ab__h">Education</h2>
          <ul class="edu">${edu}
          </ul>
        </section>

        <section class="ab__sec ab__sec--pair">
          <h2 class="ab__h">Skills</h2>
          <dl class="props">${skills.map((g) => `
            <div class="prop"><dt>${icon(g.key)}${g.label}</dt><dd>${g.items.map((t) => `<span class="tag">${t}</span>`).join("")}</dd></div>`).join("")}
          </dl>
        </section>

        <nav class="nextp" aria-label="Where next">
          <div class="dock dock--end">
            <a class="fold" href="#projects">${folder("grid")}<span class="fold__name">Projects</span></a>
            <a class="fold" href="#email" data-pop="email" aria-haspopup="dialog">${folder("email")}<span class="fold__name">Say hi</span></a>
          </div>
        </nav>
      </div>
    </div>`;
}

// the opening sentence arrives word by word; its pictures pop in as they come. my name is
// written in letter by letter instead, then a pink glow runs through it. on hover its letters flip over
function splitWords(root) {
  let i = 0;
  const name = root.querySelector("em");
  if (name) {
    name.classList.add("name");
    name.setAttribute("aria-label", name.textContent);
    name.innerHTML = [...name.textContent].map((c, j) => `<span class="l" aria-hidden="true" style="--j:${j}"><span class="flip" data-c="${c}"><span>${c}</span></span></span>`).join("");
    i += 1;
  }
  const walk = (node) => {
    for (const n of [...node.childNodes]) {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        for (const part of n.textContent.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(part); continue; }
          const w = document.createElement("span");
          w.className = "w";
          w.style.setProperty("--i", i++);
          w.textContent = part;
          frag.append(w);
        }
        n.replaceWith(frag);
      } else if (n.nodeType === 1) {
        if (n.matches(".name")) continue;
        if (n.matches("img.chip, .chips")) { n.classList.add("w-pop"); n.style.setProperty("--i", i++); }
        else walk(n);
      }
    }
  };
  walk(root);
}
const playHero = () => {
  const hero = $("#view-about .hero");
  if (!hero || reduce) return;
  clearTimeout(playHero.t);
  hero.classList.remove("is-play");
  void hero.offsetWidth;
  hero.classList.add("is-play");
  playHero.t = setTimeout(() => hero.classList.remove("is-play"), 2800);
};

// ---- the four short pages behind the contact links, each with its own object
function page(key) {
  if (key === "resume") return resume();
  const p = PAGES[key];
  const btn = (b, k) => b.copy
    ? `<button class="pill${k ? "" : " pill--on"}" type="button" data-copy="${b.copy}">${b.label}</button>`
    : `<a class="pill${k ? "" : " pill--on"}" href="${b.href}"${b.href.startsWith("mailto:") ? "" : ` ${EXT}`}>${b.label} <span aria-hidden="true">↗︎</span></a>`;
  const object = { email: postcard, linkedin: badge, github: repo }[key](p);
  return `
    <div class="pg pg--${key}">
      ${object}
      <div class="pg__foot">
        <p class="pg__line">${p.line}</p>
        <p class="pg__btns">${p.buttons.map(btn).join("")}</p>
      </div>
    </div>`;
}

// email: a postcard addressed to me, waiting for your message
const postcard = (p) => `
      <div class="postcard">
        <div class="postcard__msg">
          <p class="postcard__dear">Dear <em>Megan</em>,</p>
          <span class="postcard__rule"></span><span class="postcard__rule"></span><span class="postcard__rule"></span>
          <p class="postcard__from">From, you</p>
        </div>
        <div class="postcard__to">
          <span class="stamp"><img src="assets/img/brand/script.webp" alt="" width="98" height="360"></span>
          <p class="postcard__k">To</p>
          <p class="postcard__addr">${p.big}</p>
          <span class="postcard__rule"></span><span class="postcard__rule"></span>
        </div>
      </div>`;

// linkedin: a name badge on a lanyard
const badge = (p) => `
      <div class="badge">
        <span class="badge__strap" aria-hidden="true"></span>
        <div class="badge__card">
          <span class="badge__hole" aria-hidden="true"></span>
          <div class="badge__photo"><img src="assets/img/about/me.jpg" alt="Megan Ulambayar" width="900" height="900"></div>
          <p class="badge__name">Megan<br>Ulambayar</p>
          <p class="badge__role">Computer science, UMass Amherst</p>
          <p class="badge__foot"><span>${p.big}</span><span class="badge__in" aria-hidden="true">in</span></p>
        </div>
      </div>`;

// github: a pinned repository card, wide, like the badge's place on the linkedin page
const repo = (p) => `
      <a class="repo" href="${SITE.repo}" ${EXT}>
        <span class="repo__top"><img class="repo__av" src="assets/img/about/pfp-pixel.jpg" alt="" width="640" height="640"><span><span class="sub">${p.big.replace("@", "")} /</span> my-portfolio</span><span class="tag tag--quiet">public</span></span>
        <span class="repo__desc">This site: designed in Figma, hand-coded with no framework. Every project on it comes from one data file.</span>
        <span class="repo__meta"><span class="repo__lang"><i aria-hidden="true"></i>JavaScript</span><span>HTML</span><span>CSS</span></span>
      </a>`;

function resume() {
  const r = RESUME;
  const item = (a, b, c) => `<div class="cv__item"><div class="cv__row"><span class="cv__what">${a}</span><span class="row__year">${c}</span></div><p class="sub">${b}</p></div>`;
  return `
    <div class="pg pg--resume">
      <div class="cv__head">
        <div><h1 class="cs__title">Résumé</h1><p class="pg__line">${r.line}</p></div>
        <a class="pill pill--on" href="${r.pdf}" ${EXT}>PDF <span aria-hidden="true">↗︎</span></a>
      </div>
${[["Experience", r.experience], ["Projects", r.projects]].map(([h, list]) => `
      <section class="cv__sec">
        <h2 class="cv__h">${h}</h2>
        ${list.map((e) => `
          <div class="cv__item">
            <div class="cv__row"><span class="cv__what">${e.role}</span><span class="row__year">${e.when}</span></div>
            <p class="sub">${e.where}</p>
            <ul class="cv__points">${e.points.map((x) => `<li>${x}</li>`).join("")}</ul>
          </div>`).join("")}
      </section>`).join("")}
      <section class="cv__sec">
        <h2 class="cv__h">Education</h2>
        ${r.education.map((e) => item(e.what, e.where, e.when)).join("")}
      </section>
      <section class="cv__sec">
        <h2 class="cv__h">Honors</h2>
        ${r.honors.map((e) => item(e.what, e.where, e.when)).join("")}
      </section>
      <section class="cv__sec">
        <h2 class="cv__h">Skills</h2>
        <dl class="props">${r.skills.map(([k, v]) => `<div class="prop"><dt>${icon(k.toLowerCase())}${k}</dt><dd>${v.split(/,\s*/).map((t) => `<span class="tag">${t}</span>`).join("")}</dd></div>`).join("")}</dl>
      </section>
    </div>`;
}

// copy the address on the email page
function copyButtons(root) {
  $$("[data-copy]", root).forEach((b) => b.addEventListener("click", () => {
    navigator.clipboard?.writeText(b.dataset.copy).then(() => {
      const was = b.textContent;
      b.textContent = "Copied";
      setTimeout(() => (b.textContent = was), 1600);
    });
  }));
}

// ---- the zoom: each scene holds the very picture its project opens with (the computer's screen,
// the browser window, the front post, the book's cover, the notebook). FOCUS says where, in % of the
// scene: left, top, width, height
const FOCUS = {
  "little-desk": [32.45, 16.2, 34.43, 45.55],
  "menkai": [10.83, 18.36, 67.31, 57.03],
  "aplus": [31.22, 20.39, 37.47, 62.17],
  "yearbook": [21.69, 16.92, 32.44, 64.99],
  "umass-design": [31.22, 20.39, 37.47, 62.17],
};
// the picture a project opens with
const lead = (root) => root.querySelector(".cs__hero--cmp .cmp__frame, .cs__hero img, .stack__card img, .sb__cover img");
// where a scene is, and where its picture is inside it (the scene may be cropped to fill its box)
function sceneBox(el, slug) {
  const box = el.getBoundingClientRect(), i = el.querySelector("img"), [l, t, fw, fh] = FOCUS[slug];
  const iw = +i.getAttribute("width"), ih = +i.getAttribute("height"), k = Math.max(box.width / iw, box.height / ih);
  const x0 = box.left + (box.width - iw * k) / 2, y0 = box.top + (box.height - ih * k) / 2;
  const w = (iw * k * fw) / 100, h = (ih * k * fh) / 100;
  return { box, cx: x0 + (iw * k * l) / 100 + w / 2, cy: y0 + (ih * k * t) / 100 + h / 2, w, h };
}
// a picture's own size, centre and tilt on the page
function leadBox(el) {
  const b = el.getBoundingClientRect();
  let turn = 0;
  for (let p = el; p && p.id !== "stage"; p = p.parentElement) { const c = getComputedStyle(p), m = c.transform; if (m !== "none") { const d = new DOMMatrix(m); turn += Math.atan2(d.b, d.a); } if (c.rotate !== "none") turn += (parseFloat(c.rotate) * Math.PI) / 180; }
  return { cx: b.left + b.width / 2, cy: b.top + b.height / 2, w: el.offsetWidth, h: el.offsetHeight, turn };
}
// both move as one camera: the scene grows until its picture lies exactly on the page's, and the
// page's picture grows out of that same spot
function zoom(s, l, backwards) {
  const k = l.w / s.w, opt = { duration: 950, easing: "cubic-bezier(0.62, 0, 0.18, 1)", fill: "both", direction: backwards ? "reverse" : "normal" };
  const go = (part, frames, o) => document.documentElement.animate(frames, { ...opt, ...o, pseudoElement: `::view-transition-${part}` });
  const at = (x, y, scale) => `translate(${x}px, ${y}px) scale(${scale})`;
  go("group(scene)", { transform: [at(s.box.left, s.box.top, 1), at(l.cx - (s.cx - s.box.left) * k, l.cy - (s.cy - s.box.top) * k, k)] });
  const pic = (cx, cy, turn, scale) => `translate(${cx}px, ${cy}px) rotate(${turn}rad) scale(${scale}) translate(${-l.w / 2}px, ${-l.h / 2}px)`;
  go("group(lead)", { transform: [pic(s.cx, s.cy, 0, 1 / k), pic(l.cx, l.cy, l.turn, 1)] });
  go("old(scene)", { opacity: [1, 1, 0, 0], offset: [0, 0.5, 0.86, 1] }, { easing: "linear" });
  go("new(scene)", { opacity: [1, 1, 0, 0], offset: [0, 0.5, 0.86, 1] }, { easing: "linear" });
  go("new(lead)", { opacity: [0, 0, 1, 1], offset: [0, 0.18, 0.5, 1] }, { easing: "linear" });
  go("old(lead)", { opacity: [0, 0, 1, 1], offset: [0, 0.18, 0.5, 1] }, { easing: "linear" });
}

function router() {
  const stage = $("#stage");
  const views = { about: $("#view-about"), case: $("#view-case"), page: $("#view-page") };
  const rows = $$(".side__list .row");
  const doodles = $$("#site-out .link, #rail-icons .rail__i");
  let current = null;
  let teardown = null;
  // on a computer: the folded bar brings back the full index, and the fold button folds it
  // again. it stays as you leave it, from page to page and visit to visit
  const root = document.documentElement;
  const setSide = (open) => {
    root.classList.toggle("side-open", open);
    $("#rail-open").setAttribute("aria-expanded", String(open));
    $("#side-fold").setAttribute("aria-expanded", String(open));
    try { localStorage.setItem("index", open ? "open" : "folded"); } catch (e) {}
  };
  setSide(root.classList.contains("side-open"));
  // the whole bar opens it, except its icons, which go straight to their page
  $(".rail").addEventListener("click", (e) => { if (!e.target.closest(".rail__i")) setSide(true); });
  $("#side-fold").addEventListener("click", () => setSide(false));
  // on a phone: the menu button opens the work list and the contact list; any move closes them
  const menu = $("#menu-btn");
  const isOpen = () => root.classList.contains("menu-open");
  const setMenu = (open) => { root.classList.toggle("menu-open", open); menu.setAttribute("aria-expanded", String(open)); };
  menu.addEventListener("click", () => setMenu(!isOpen()));

  // where you were among the projects, so coming back puts you there again
  let gallery = null, back = false;
  // the browser's own scroll jump on "back" would come before the zoom out; a reload still keeps your place
  history.scrollRestoration = "manual";
  addEventListener("pagehide", () => { history.scrollRestoration = "auto"; });
  addEventListener("pageshow", () => { history.scrollRestoration = "manual"; });
  window.navigation?.addEventListener("navigate", (e) => { back = e.navigationType === "traverse"; });
  const go = (hash, first) => {
    const slug = hash.replace(/^#/, "");
    const w = VISIBLE.find((v) => v.slug === slug);
    const isPage = PAGE_KEYS.includes(slug);
    const view = w ? "case" : isPage ? "page" : ["", "about", "projects"].includes(slug) ? "about" : null;
    if (!view) return first ? go("", true) : undefined; // an unknown link opens the home page; later on (the skip link) the stage is left alone
    const key = view === "about" ? (slug || "home") : slug;
    if (key === current) return;
    // leaving the landing with its projects open: remember the spot
    if (current === "home" || current === "projects") gallery = $("#view-about .ab").classList.contains("is-projects") && !first ? scrollY : null;
    const restore = view === "about" && key !== "about" && gallery !== null && (key === "projects" || back) ? gallery : null;
    back = false;
    const was = current;
    current = key;
    // once the new view has settled: #projects opens the drawer
    const after = () => {
      if (key === "projects" && restore === null) setProjects(true);
    };

    const swap = () => {
      setMenu(false);
      teardown?.();
      teardown = null;
      if (w) {
        teardown = renderCase(w, views.case);
      }
      if (isPage) {
        // the contact pages get the same hearts and stars as their pop-ups; the résumé stays plain
        views.page.innerHTML = (slug === "resume" ? "" : `<h1 class="sr-only">${PAGES[slug].title}</h1>`) + page(slug) + (slug === "resume" ? "" : sprinkle("pop__spr pop__spr--page", POP_SPR));
        copyButtons(views.page);
        requestAnimationFrame(() => clearSprites(views.page));
      }
      for (const [k, el] of Object.entries(views)) el.hidden = k !== view;
      views.about.dataset.mode = key === "about" ? "about" : "home";
      window.__reclearSprites?.();
      placeMark();
      if (restore !== null) {
        // straight back to the open projects, without replaying the opening
        const ab = $("#view-about .ab");
        ab.classList.add("is-instant");
        setProjects(true, false);
        requestAnimationFrame(() => requestAnimationFrame(() => ab.classList.remove("is-instant")));
      } else if (key === "home" || key === "about") setProjects(false, false);
      if (view === "about") playHero();
      document.documentElement.dataset.view = view;
      // whatever is open stays lit; clicking it again goes back to the about
      rows.forEach((a) => {
        const on = a.dataset.slug === slug;
        a.toggleAttribute("aria-current", on);
        a.setAttribute("href", on ? "#" : `#${a.dataset.slug}`);
      });
      doodles.forEach((a) => {
        const on = a.dataset.page === slug;
        a.toggleAttribute("aria-current", on);
        a.setAttribute("href", on ? "#" : `#${a.dataset.page}`);
      });
      const title = w ? w.name : isPage ? (PAGES[slug]?.title || "Résumé") : key === "about" ? "About" : "";
      document.title = title ? `${title} · Megan Ulambayar` : "Megan Ulambayar · Design and development";
      if (!first) {
        window.scrollTo(0, restore ?? 0);
        stage.focus({ preventScroll: true });
      }
    };
    // the stage slides its new view in where the browser can. opening a project from its scene
    // goes through the scene instead, and coming back to the projects pulls out of it again
    const from = view === "about" && restore !== null ? VISIBLE.find((v) => v.slug === was) : null;
    const slugZ = w ? slug : from?.slug;
    const scene = slugZ && FOCUS[slugZ] ? $(`#view-about [data-card="${slugZ}"] .pcard__pic`) : null;
    const into = w && scene && fromCard?.dataset.card === slug;
    const leadNow = from && scene ? lead(views.case) : null;
    const out = leadNow && leadNow.getBoundingClientRect().bottom > 120;
    fromCard = null;
    if (!first && !reduce && document.startViewTransition) {
      let shot = null, name = null;
      if (into) { shot = sceneBox(scene, slug); name = scene; scene.style.viewTransitionName = "scene"; }
      if (out) { name = leadNow; leadNow.style.viewTransitionName = "lead"; }
      const box = out ? leadBox(leadNow) : null;
      let end = null, other = null;
      const t = document.startViewTransition(() => {
        if (name) name.style.viewTransitionName = "";
        swap();
        if (into && (other = lead(views.case))) { other.style.viewTransitionName = "lead"; end = { scene: shot, lead: leadBox(other) }; }
        if (out) {
          const s = sceneBox(scene, slugZ);
          if (s.box.bottom > 0 && s.box.top < innerHeight) { other = scene; scene.style.viewTransitionName = "scene"; end = { scene: s, lead: box }; }
        }
        root.classList.toggle("vt-zoom", !!end);
      });
      t.ready.then(() => { if (end) zoom(end.scene, end.lead, !into); }).catch(() => {});
      t.finished.catch(() => {}).finally(() => {
        if (other) other.style.viewTransitionName = "";
        root.classList.remove("vt-zoom");
        after();
      });
    } else {
      swap();
      requestAnimationFrame(after);
    }
  };

  // remember which card was clicked, so its picture can become the project's
  let fromCard = null;
  views.about.addEventListener("click", (e) => { fromCard = e.target.closest("[data-card]"); });

  addEventListener("hashchange", () => go(location.hash));
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || document.querySelector("dialog[open]")) return;
    if (isOpen()) setMenu(false);
    else if (current !== "home") location.hash = "";
  });
  go(location.hash, true);
}
