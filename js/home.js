// home page: the three featured case studies, the about collage, the 1P sprite
// and the tool logos around skills.ts
import { FLAGSHIPS, SPOTLIGHT } from "./data.js";
import { walker } from "./sprite.js";
import { icon } from "./icons.js";

const caseUrl = (w) => `${w.slug}.html`;

// a card is just the picture, the name and one line
function card(w, i) {
  return `
    <li data-reveal="${i * 90}"><article class="fcard" style="--accent:${w.theme.accent}">
      <span class="fcard__thumb"><img src="${w.thumb || w.cover.src}" alt="" loading="lazy"></span>
      <div class="fcard__body">
        <p class="fcard__meta mono">${w.kind} · ${w.year}</p>
        <h3 class="fcard__title"><a href="${caseUrl(w)}">${w.title}</a></h3>
        <p class="fcard__line">${w.line}</p>
        <span class="fcard__cta mono" aria-hidden="true">view case study <span class="arrow">↗</span></span>
      </div>
    </article></li>`;
}

// the newest project gets the whole row above the cards: the picture, why it exists,
// and a way to get it, not only to read about it
function spotlight(w) {
  const get = w.links.find((l) => l.fill) || w.links[0];
  return `
    <article class="spot" style="--accent:${w.theme.accent}" data-reveal>
      <a class="spot__pic" href="${caseUrl(w)}" tabindex="-1" aria-hidden="true"><img src="${w.cover.src}" alt="" loading="lazy" width="1280" height="800"></a>
      <div class="spot__body">
        <p class="spot__kick mono"><span class="spot__dot" aria-hidden="true"></span>${w.spotlight.kicker}</p>
        <h3 class="spot__title"><a href="${caseUrl(w)}">${w.title}</a></h3>
        <p class="spot__line">${w.line}</p>
        <p class="spot__meta mono">${w.tags.join(" · ")}</p>
        <div class="spot__btns">
          <a class="btn btn--fill" href="${get.href}" target="_blank" rel="noopener noreferrer">${w.spotlight.cta} <span class="arrow" aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>
          <a class="btn" href="${caseUrl(w)}">read the case study <span class="arrow" aria-hidden="true">→</span></a>
        </div>
      </div>
    </article>`;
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
];
// on a phone the same photos are stacked two across instead
const PHONE = ["lanterns", "icecream", "girls", "mirror", "dogman", "arena", "classroom", "restaurant", "toddler", "baby"];
const DIR = "assets/img/about/collage/";

function collage() {
  const desk = PIECES.map(([f, l, t, w]) => `
    <img class="collage__p" src="${DIR}${f}" alt="" style="left:${l}%;top:${t}%;width:${w}%" loading="lazy" decoding="async">`).join("");
  const tilt = [-3, 2.5, -1.5, 3, -2.5, 1.5, -3.5, 2, -2, 3];
  const phone = PHONE.map((n, k) => `
    <li style="--r:${tilt[k]}deg;--k:${k}"><img src="${DIR}m-${n}.jpg" alt="" loading="lazy" decoding="async"></li>`).join("");
  return `
    <div class="collage__board">${desk}</div>
    <ul class="collage__phone">${phone}</ul>`;
}

// tool logos either side of skills.ts. hovering a logo lights up that skill in the code.
const LEFT = ["javascript", "html", "css", "python", "java", "c++", "react", "vite", "git", "github"];
const RIGHT = ["vs code", "intellij", "figma", "canva", "davinci resolve", "mailchimp", "meta business suite", "notion", "blender"];
const logos = (names) => names.map((n, k) => `<li style="--k:${k}" data-skill="${n}" title="${n}">${icon(n)}</li>`).join("");

export function renderHome() {
  const works = document.getElementById("selected-list");
  if (works) works.innerHTML = FLAGSHIPS().map(card).join("");
  const spot = document.getElementById("spotlight");
  const w = SPOTLIGHT();
  if (spot && w) spot.innerHTML = spotlight(w);

  // the photos stay in their folder until you open it
  const board = document.getElementById("collage");
  const folder = document.querySelector(".folder__btn");
  if (board && folder) {
    board.innerHTML = collage();
    folder.addEventListener("click", () => {
      const open = folder.getAttribute("aria-expanded") !== "true";
      folder.setAttribute("aria-expanded", open);
      folder.parentElement.classList.toggle("is-open", open);
      if (open) {
        board.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => board.classList.add("is-in")));
        // nudge the page so the photos come into view under the folder
        const top = board.getBoundingClientRect().top;
        const by = top - innerHeight * 0.4;
        if (by > 0) scrollBy({ top: by, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      } else {
        board.classList.remove("is-in");
        board.hidden = true;
      }
    });
  }

  // 1P walks across under the heading, over and over
  const walk = document.getElementById("walk");
  if (walk) walker(walk, document.getElementById("about-title"));

  const l = document.getElementById("logos-l");
  const r = document.getElementById("logos-r");
  if (l && r) {
    l.innerHTML = logos(LEFT);
    r.innerHTML = logos(RIGHT);
    const code = document.querySelector(".code");
    const tokens = [...code.querySelectorAll("pre .s")];
    const word = (t) => t.firstChild.textContent.replace(/"/g, "");
    const ALIAS = { html: "html/css", css: "html/css", "meta business suite": "meta business suite" };
    const match = (name) => tokens.filter((t) => word(t) === (ALIAS[name] || name));
    [l, r].forEach((ul) => ul.addEventListener("pointerover", (e) => {
      const li = e.target.closest("li");
      tokens.forEach((t) => t.classList.remove("is-lit"));
      if (li) match(li.dataset.skill).forEach((t) => t.classList.add("is-lit"));
    }));
    [l, r].forEach((ul) => ul.addEventListener("pointerleave", () => tokens.forEach((t) => t.classList.remove("is-lit"))));
  }
}
