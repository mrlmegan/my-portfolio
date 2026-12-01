// home page: the three featured case studies, the about collage, the 1P sprite
// and the tool logos around skills.ts
import { FLAGSHIPS } from "./data.js";
import { spriteSVG } from "./sprite.js";
import { icon } from "./icons.js";

const caseUrl = (w) => `work.html?p=${w.slug}`;
const tags = (list) => list.map((t) => `<li>${t}</li>`).join("");

function card(w, i) {
  return `
    <li data-reveal="${i * 90}"><article class="fcard" style="--accent:${w.theme.accent}">
      <span class="fcard__thumb"><img src="${w.thumb || w.cover.src}" alt="" loading="lazy"></span>
      <div class="fcard__body">
        <p class="fcard__meta mono"><span class="fcard__badge">featured</span>${String(i + 1).padStart(2, "0")} · ${w.kind} · ${w.year}</p>
        <h3 class="fcard__title"><a href="${caseUrl(w)}">${w.title}</a></h3>
        <p class="fcard__line">${w.line}</p>
        <dl class="fcard__dl">
          <div><dt class="mono">role</dt><dd>${w.role}</dd></div>
          <div><dt class="mono">disciplines</dt><dd>${w.disciplines}</dd></div>
        </dl>
        <ul class="tags mono" aria-label="tools">${tags(w.tags)}</ul>
        <span class="fcard__cta mono" aria-hidden="true">view case study <span class="arrow">↗</span></span>
      </div>
    </article></li>`;
}

// the senior-page collage from the yearbook, cut into its polaroids.
// [file, left %, top %, width %] — bottom of the pile first
const PIECES = [
  ["p01-classroom.webp", 0.5, 35.35, 25.01],
  ["p02-icecream.webp", 27.71, 0.85, 25.34],
  ["p03-mirror.webp", 25.28, 26.34, 23.78],
  ["p04-lanterns.webp", 3.52, 3.26, 27.57],
  ["p05-restaurant.webp", 7.04, 53.57, 27.01],
  ["p06-dogman.webp", 68.65, 5.03, 28.39],
  ["p07-girls.webp", 51.35, 4.95, 19.41],
  ["p08-arena.webp", 43.11, 30.36, 29.33],
  ["p09-toddler.webp", 41.06, 53.57, 28.42],
  ["p10-baby.webp", 66.66, 51.04, 26.63],
  ["signature.webp", 69.5, 78.86, 30.21],
  ["caption.webp", 41.35, 87.53, 9.38],
];
// on a phone the same photos are stacked two across instead
const PHONE = ["lanterns", "icecream", "girls", "mirror", "dogman", "arena", "classroom", "restaurant", "toddler", "baby"];
const DIR = "assets/img/about/collage/";

function collage() {
  const desk = PIECES.map(([f, l, t, w], k) => `
    <img class="collage__p${f.startsWith("p") ? "" : " collage__p--ink"}" src="${DIR}${f}" alt="" style="left:${l}%;top:${t}%;width:${w}%;--k:${k}" loading="lazy" decoding="async">`).join("");
  const tilt = [-3, 2.5, -1.5, 3, -2.5, 1.5, -3.5, 2, -2, 3];
  const phone = PHONE.map((n, k) => `
    <li style="--r:${tilt[k]}deg;--k:${k}"><img src="${DIR}m-${n}.jpg" alt="" loading="lazy" decoding="async"></li>`).join("");
  return `
    <div class="collage__board">${desk}</div>
    <ul class="collage__phone">${phone}</ul>
    <img class="collage__sig" src="${DIR}signature.webp" alt="" loading="lazy">`;
}

// pop the polaroids in one at a time, the first time the collage is on screen
function dropIn(el) {
  if (!("IntersectionObserver" in window)) return el.classList.add("is-in");
  const io = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) { el.classList.add("is-in"); io.disconnect(); }
  }, { threshold: 0.2 });
  io.observe(el);
}

// tool logos either side of skills.ts. hovering a logo lights up that skill in the code.
const LEFT = ["javascript", "html", "css", "python", "java", "c++", "react", "vite", "git", "github", "vs code", "intellij"];
const RIGHT = ["figma", "canva", "davinci resolve", "mailchimp", "meta business suite", "notion", "blender"];
const logos = (names) => names.map((n, k) => `<li style="--k:${k}" data-skill="${n}" title="${n}">${icon(n)}</li>`).join("");

export function renderHome() {
  const works = document.getElementById("selected-list");
  if (works) works.innerHTML = FLAGSHIPS().map(card).join("");

  const board = document.getElementById("collage");
  if (board) { board.innerHTML = collage(); dropIn(board); }

  const sprite = document.getElementById("sprite");
  if (sprite) sprite.innerHTML = spriteSVG();

  const l = document.getElementById("logos-l");
  const r = document.getElementById("logos-r");
  if (l && r) {
    l.innerHTML = logos(LEFT);
    r.innerHTML = logos(RIGHT);
    const code = document.querySelector(".code");
    const tokens = [...code.querySelectorAll("pre .s")];
    const word = (t) => t.firstChild.textContent.replace(/"/g, "");
    const ALIAS = { html: "html/css", css: "html/css", blender: "3d / blender" };
    const match = (name) => tokens.filter((t) => word(t) === (ALIAS[name] || name));
    [l, r].forEach((ul) => ul.addEventListener("pointerover", (e) => {
      const li = e.target.closest("li");
      tokens.forEach((t) => t.classList.remove("is-lit"));
      if (li) match(li.dataset.skill).forEach((t) => t.classList.add("is-lit"));
    }));
    [l, r].forEach((ul) => ul.addEventListener("pointerleave", () => tokens.forEach((t) => t.classList.remove("is-lit"))));
  }
}
