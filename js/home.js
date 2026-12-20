// the whole site is one frame.
//   left: who (my name in two rows, my middle name in mongolian script beside it),
//   the work in two groups (dev projects, then the smaller design pieces), and five doodles:
//   the notebook (back to the about) and the ways to get in touch. it never moves.
//   right: the stage, the only thing that changes. each view has its own address:
//     (no hash)   the landing: one big sentence and three folders, one screen; projects open in place
//     #about      the same, then a bit more, education and skills below it
//     #menkai     a dev project as a case study, or a design project as a wall of pieces
//     #email, #linkedin, #github, #resume   a short page, each with its own object
//   hover a project name and its letters flip, one by one. whatever is open stays lit;
//   click it again, click my name or the notebook, or press Esc, to go back to the about.
import { VISIBLE } from "./data.js";
import { ME, SITE, PAGES, RESUME } from "./site.js";
import { renderCase } from "./case.js";
import { roll } from "./roll.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const year = (y) => y.replace(/\s*·\s*20/, "–").replace(/\s*·\s*/, "–");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EXT = 'target="_blank" rel="noopener noreferrer"';
const PAGE_KEYS = ["email", "linkedin", "github", "resume"];

export function renderHome() {
  const row = (w) => `
    <li><a class="row" href="#${w.slug}" data-slug="${w.slug}"><span data-roll>${w.name}</span><span class="row__year">${year(w.year)}</span></a></li>`;
  $("#index-list").innerHTML = VISIBLE.filter((w) => w.kind === "dev").map(row).join("");
  $("#design-list").innerHTML = VISIBLE.filter((w) => w.kind === "design").map(row).join("");
  $("#view-about").innerHTML = about();
  splitWords($("#view-about .ab__hello"));
  // pointing at a project in the about's opening sentence lights its row in the index
  $$("#view-about [data-hint]").forEach((a) => {
    const r = $(`.row[data-slug="${a.dataset.hint}"]`);
    if (!r) return;
    a.addEventListener("pointerenter", () => r.classList.add("is-hint"));
    a.addEventListener("pointerleave", () => r.classList.remove("is-hint"));
  });
  // the projects folder opens the cards right below it
  const ab = $("#view-about .ab"), fold = $("#fold-projects"), inner = $("#view-about .ab__projects-in");
  fold.addEventListener("click", () => {
    const open = !ab.classList.contains("is-projects");
    ab.classList.toggle("is-projects", open);
    fold.setAttribute("aria-expanded", String(open));
    inner.inert = !open;
    const reel = $("#view-about .ab__reel video");
    if (reel && !reduce) open ? reel.play().catch(() => {}) : reel.pause();
    if (open) setTimeout(() => $("#projects").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }), reduce ? 0 : 320);
    else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-pop]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    openPop(a.dataset.pop, a);
  });
  router();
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
  pop.setAttribute("aria-label", key === "resume" ? "Résumé" : "Say hi");
  const body = pop.querySelector(".pop__body");
  body.innerHTML = page(key);
  copyButtons(body);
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
  folder: `<path d="M2 4.5 C2 3.8 2.5 3.4 3.2 3.4 H6.2 L7.6 4.9 H12.8 C13.5 4.9 14 5.4 14 6.1 V11.8 C14 12.5 13.5 13 12.8 13 H3.2 C2.5 13 2 12.5 2 11.8 Z"/>`,
  page: `<path d="M4 2 H10 L13 5 V14 H4 Z M10 2 V5 H13 M6 8 H11 M6 10.5 H10"/>`,
  wave: `<path d="M3 9 C4 6 6 5 7 7 C7.6 4.5 9.6 4 10.4 6.4 C11.4 4.8 13.6 5.6 13 8 C12.6 10.8 10 13 7.6 13 C5 13 3.4 11.4 3 9 Z"/>`,
  spark: `<path d="M8 2 L9.2 6.8 L14 8 L9.2 9.2 L8 14 L6.8 9.2 L2 8 L6.8 6.8 Z"/>`,
  mail: `<path d="M2 4 H14 V12 H2 Z M2 4.5 L8 9 L14 4.5"/>`,
  arrow: `<path d="M5 11 L11 5 M6 5 H11 V10"/>`,
  grid: `<path d="M3 3 H7 V7 H3 Z M9 3 H13 V7 H9 Z M3 9 H7 V13 H3 Z M9 9 H13 V13 H9 Z"/>`,
};
// a folder: its back, a sheet of paper, and a front that tips open on hover
const folder = (g) => `<svg class="fold__svg" viewBox="0 0 72 60" aria-hidden="true">
  <path class="fold__back" d="M6 12 A5 5 0 0 1 11 7 H26.5 A4 4 0 0 1 29.4 8.2 L33 12 H61 A5 5 0 0 1 66 17 V50 A5 5 0 0 1 61 55 H11 A5 5 0 0 1 6 50 Z"/>
  <rect class="fold__paper" x="12" y="14" width="48" height="30" rx="2.5"/>
  <g class="fold__front"><path d="M6 24 A5 5 0 0 1 11 19 H61 A5 5 0 0 1 66 24 V50 A5 5 0 0 1 61 55 H11 A5 5 0 0 1 6 50 Z"/><path class="fold__shine" d="M11 20.2 H61"/><g class="fold__glyph" transform="translate(28 29)">${ICON[g]}</g></g>
</svg>`;
const icon = (k, cls = "i") => `<svg class="${cls}" viewBox="0 0 16 16" aria-hidden="true">${ICON[k]}</svg>`;

// ---- the about: the first thing you see, and the notebook's page.
// it opens on one big sentence. the work in it is linked, each with a small picture set into
// the line, so the sentence is also the way in. then the projects, the skills, a bit more.
function about() {
  const skills = RESUME.skills.map(([k, v]) => ({ key: k.toLowerCase(), label: k, items: v.split(/,\s*/) }));
  const by = (slug) => VISIBLE.find((w) => w.slug === slug);
  const chip = (slug) => { const w = by(slug); return w ? `<img class="chip" src="${w.thumb || w.cover.src}" alt="" width="1440" height="1080" decoding="async">` : ""; };
  // the last word stays on the same line as its picture
  const tail = (words, pic) => { const i = words.lastIndexOf(" "); return `${words.slice(0, i + 1)}<span class="nw">${words.slice(i + 1)}${pic}</span>`; };
  const hl = (slug, words) => `<a class="hl" href="#${slug}" data-hint="${slug}">${tail(words, chip(slug))}</a>`;
  const card = (w) => `
            <a class="pcard" href="#${w.slug}" data-card="${w.slug}">
              <span class="pcard__pic"><img src="${w.thumb || w.cover.src}" alt="" width="1440" height="1080" loading="lazy" decoding="async"></span>
              <span class="pcard__body">
                <span class="pcard__name"><span class="pcard__title" data-roll>${w.name}</span><span class="row__year">${year(w.year)}</span></span>
                <span class="pcard__line">${w.line}</span>
              </span>
            </a>`;
  const dev = VISIBLE.filter((w) => w.kind === "dev"), design = VISIBLE.filter((w) => w.kind === "design");
  const edu = RESUME.education.map((e) => `
          <li class="edu__item"><div><p class="edu__what">${e.what}</p><p class="edu__where">${e.where}</p></div><span class="row__year">${e.when.replace(/\s*–\s*/, "–")}</span></li>`).join("");
  return `
    <div class="ab">
      <header class="hero">
        <div class="hero__text">
          <h2 class="ab__hello">Hello, I'm <em>Megan</em>. <span class="ab__soft">I design in Figma, then build it myself:</span> ${hl("little-desk", "a planner that lives in a pixel room")}<span class="ab__soft">,</span> ${hl("menkai", "a truck dealer's website")}<span class="ab__soft">, and</span> <span class="hl">${tail("design work", `<span class="chips">${["aplus", "yearbook", "umass-design"].map((k) => `<a href="#${k}" data-hint="${k}" aria-label="${by(k).name}">${chip(k)}</a>`).join("")}</span>`)}</span> <span class="ab__soft">along the way.</span></h2>
          <p class="ab__sub">Computer science at UMass Amherst, working where engineering meets design.</p>
        </div>
        <nav class="dock" aria-label="Open">
          <button class="fold" type="button" id="fold-projects" aria-expanded="false" aria-controls="projects">${folder("grid")}<span class="fold__name">Projects</span></button>
          <a class="fold" href="#resume" data-pop="resume" aria-haspopup="dialog">${folder("page")}<span class="fold__name">Résumé</span></a>
          <a class="fold" href="#email" data-pop="email" aria-haspopup="dialog">${folder("mail")}<span class="fold__name">Say hi</span></a>
        </nav>
      </header>

      <!-- the projects folder opens this, right here; until then the hero is the whole screen -->
      <section class="ab__projects" id="projects" aria-label="Projects">
        <div class="ab__projects-in" inert>
          <div class="pcards" style="--n:2">${dev.map(card).join("")}
          </div>
          <a class="ab__reel" href="#little-desk">
            <span class="ab__reel-pic"><video src="assets/img/little-desk/demo.mp4" poster="assets/img/little-desk/demo.jpg" width="1152" height="720" muted loop playsinline preload="none"></video></span>
            <span class="ab__reel-cap"><span><b>The Little Desk</b>, running</span><span>Open the project ${icon("arrow")}</span></span>
          </a>
          <div class="pcards pcards--small" style="--n:3">${design.map(card).join("")}
          </div>
        </div>
      </section>

      <!-- only on the about (#about): the rest of me, below the hero -->
      <div class="ab__more">
        <section class="ab__sec ab__sec--pair">
          <h3 class="ab__h">A bit more</h3>
          <div>${ME.paragraphs.map((p, k) => `<p class="ab__p${k ? " sub" : ""}">${p}</p>`).join("")}</div>
        </section>

        <section class="ab__sec ab__sec--pair">
          <h3 class="ab__h">Education</h3>
          <ul class="edu">${edu}
          </ul>
        </section>

        <section class="ab__sec ab__sec--pair">
          <h3 class="ab__h">Skills</h3>
          <dl class="props">${skills.map((g) => `
            <div class="prop"><dt>${icon(g.key)}${g.label}</dt><dd>${g.items.map((t) => `<span class="tag">${t}</span>`).join("")}</dd></div>`).join("")}
          </dl>
        </section>
      </div>
    </div>`;
}

// the opening sentence arrives word by word; its pictures pop in as they come
function splitWords(root) {
  let i = 0;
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

// ---- the four short pages behind the doodles, each with its own object
function page(key) {
  if (key === "resume") return resume();
  const p = PAGES[key];
  const btn = (b, k) => b.copy
    ? `<button class="pill${k ? "" : " pill--on"}" type="button" data-copy="${b.copy}">${b.label}</button>`
    : `<a class="pill${k ? "" : " pill--on"}" href="${b.href}"${b.href.startsWith("mailto:") ? "" : ` ${EXT}`}>${b.label} <span aria-hidden="true">↗</span></a>`;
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
          <div class="badge__photo"><img src="assets/img/about/megan.jpg" alt="Megan Ulambayar" width="640" height="640"></div>
          <p class="badge__name">Megan<br>Ulambayar</p>
          <p class="badge__role">Computer science, UMass Amherst</p>
          <p class="badge__foot"><span>${p.big}</span><span class="badge__in" aria-hidden="true">in</span></p>
        </div>
      </div>`;

// github: a pinned repository card, wide, like the badge's place on the linkedin page
const repo = (p) => `
      <a class="repo" href="${SITE.repo}" ${EXT}>
        <span class="repo__top">${icon("page")}<span><span class="sub">${p.big.replace("@", "")} /</span> my-portfolio</span><span class="tag tag--quiet">public</span></span>
        <span class="repo__desc">This site: designed in Figma, hand-coded with no framework. Every project on it comes from one data file.</span>
        <span class="repo__meta"><span class="repo__lang"><i aria-hidden="true"></i>JavaScript</span><span>HTML</span><span>CSS</span></span>
      </a>`;

function resume() {
  const r = RESUME;
  const item = (a, b, c) => `<div class="cv__item"><div class="cv__row"><span class="cv__what">${a}</span><span class="row__year">${c}</span></div><p class="sub">${b}</p></div>`;
  return `
    <div class="pg pg--resume">
      <div class="cv__head">
        <p class="pg__line">${r.line}</p>
        <a class="pill pill--on" href="${r.pdf}" ${EXT}>PDF <span aria-hidden="true">↗</span></a>
      </div>
      <section class="cv__sec">
        <h2 class="cv__h">Experience</h2>
        ${r.experience.map((e) => `
          <div class="cv__item">
            <div class="cv__row"><span class="cv__what">${e.role}</span><span class="row__year">${e.when}</span></div>
            <p class="sub">${e.where}</p>
            <ul class="cv__points">${e.points.map((x) => `<li>${x}</li>`).join("")}</ul>
          </div>`).join("")}
      </section>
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

function router() {
  const stage = $("#stage");
  const views = { about: $("#view-about"), case: $("#view-case"), page: $("#view-page") };
  const rows = $$(".side__list .row");
  const doodles = $$("#site-out .doodle, #rail-icons .rail__i");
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
  // on a phone: the menu button opens the work list and the doodles; any move closes them
  const menu = $("#menu-btn");
  const isOpen = () => root.classList.contains("menu-open");
  const setMenu = (open) => { root.classList.toggle("menu-open", open); menu.setAttribute("aria-expanded", String(open)); };
  menu.addEventListener("click", () => setMenu(!isOpen()));

  const go = (hash, first) => {
    const slug = hash.replace(/^#/, "");
    const w = VISIBLE.find((v) => v.slug === slug);
    const isPage = PAGE_KEYS.includes(slug);
    const view = w ? "case" : isPage ? "page" : slug === "" || slug === "about" ? "about" : null;
    if (!view) return;                          // some other anchor (the skip link): leave the stage alone
    const key = view === "about" ? (slug === "about" ? "about" : "home") : slug;
    if (key === current) return;
    current = key;

    const swap = () => {
      setMenu(false);
      teardown?.();
      teardown = null;
      if (w) {
        teardown = renderCase(w, views.case);
        roll(views.case);
        // the picture the card handed over
        const hero = views.case.querySelector(".cs__hero img, .wall .fig img");
        if (hero && card) hero.style.viewTransitionName = "lead";
      }
      if (isPage) { views.page.innerHTML = page(slug); copyButtons(views.page); }
      for (const [k, el] of Object.entries(views)) el.hidden = k !== view;
      views.about.dataset.mode = key === "about" ? "about" : "home";
      const reel = views.about.querySelector(".ab__reel video");
      if (reel && view !== "about") reel.pause();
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
      document.title = title ? `${title} · Megan Ulambayar` : "Megan Ulambayar";
      if (!first) {
        window.scrollTo(0, 0);
        stage.focus({ preventScroll: true });
      }
    };
    // the stage slides its new view in where the browser can (it may skip it, e.g. in a
    // hidden tab). a card that was just clicked hands its picture over to the project it opens
    const card = w && fromCard?.dataset.card === slug ? fromCard.querySelector("img") : null;
    fromCard = null;
    if (card) card.style.viewTransitionName = "lead";
    if (!first && !reduce && document.startViewTransition) {
      const t = document.startViewTransition(() => { if (card) card.style.viewTransitionName = ""; swap(); });
      t.ready.catch(() => {});
      t.finished.catch(() => {}).finally(() => views.case.querySelectorAll("img").forEach((i) => (i.style.viewTransitionName = "")));
    } else {
      if (card) card.style.viewTransitionName = "";
      swap();
      views.case.querySelectorAll("img").forEach((i) => (i.style.viewTransitionName = ""));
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
