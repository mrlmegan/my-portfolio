// home page: the three flagship case studies + side quests strip
import { FLAGSHIPS } from "./data.js";
import { postersHTML } from "./posters.js";

const caseUrl = (w) => `work.html?p=${w.slug}`;
const tags = (list) => list.map((t) => `<li>${t}</li>`).join("");

// menkai shows both versions side by side, labelled, so it's clear which one shipped
function thumb(w) {
  if (w.compare) {
    const { before, after } = w.compare;
    return `
      <span class="fcard__thumb fcard__thumb--split">
        <img src="${after.src}" alt="" loading="lazy">
        <span class="fcard__half"><img src="${before.src}" alt="" loading="lazy"></span>
        <span class="fcard__lbl fcard__lbl--l mono">${before.label}</span>
        <span class="fcard__lbl fcard__lbl--r mono">${after.label}</span>
      </span>`;
  }
  return `<span class="fcard__thumb"><img src="${w.cover.src}" alt="" loading="lazy"></span>`;
}

function card(w, i) {
  return `
    <li data-reveal="${i * 90}"><article class="fcard" style="--accent:${w.theme.accent}">
      ${thumb(w)}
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

export function renderHome() {
  const works = document.getElementById("selected-list");
  if (works) works.innerHTML = FLAGSHIPS().map(card).join("");

  const strip = document.getElementById("side-quests");
  if (strip) strip.innerHTML = postersHTML("link");
}
