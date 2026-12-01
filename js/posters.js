// poster strip used by home (side quests) and design.html (more posters).
// posters in the same series are drawn as one linked set.
import { SERIES, groupPosters } from "./data.js";

// mode "link": each poster links to design.html. mode "zoom": click opens the lightbox.
export function postersHTML(mode) {
  let n = 0;
  const poster = (p, k, total) => {
    const inner = `
      <span class="pst__img">${p.tag ? `<span class="sticker">${p.tag}</span>` : ""}<img src="${p.src}" alt="${p.alt}" loading="lazy"></span>
      <span class="pst__file mono">${total ? `<b>${k + 1}/${total}</b> ` : ""}${p.cap}</span>`;
    return mode === "zoom"
      ? `<button class="pst" type="button" data-zoom="${p.src}" data-alt="${p.alt}">${inner}</button>`
      : `<a class="pst" href="design.html">${inner}</a>`;
  };

  return groupPosters().map((g) => {
    const delay = (n++ % 4) * 60;
    if (!g.series) {
      return `<li class="pst-one" data-reveal="${delay}">${poster(g.items[0])}</li>`;
    }
    const s = SERIES[g.series] || { name: g.series, note: "" };
    return `
      <li class="pst-series" data-reveal="${delay}" style="--n:${g.items.length}">
        <p class="pst-series__head mono"><span class="pst-series__tag">series</span>${s.name}${s.note ? ` <span>· ${s.note}</span>` : ""}</p>
        <ol class="pst-series__row">
          ${g.items.map((p, k) => `<li>${poster(p, k, g.items.length)}</li>`).join("")}
        </ol>
      </li>`;
  }).join("");
}
