// the hover on names: each letter flips up, one after another, into the italic serif and back.
// letters are grouped by word, so a long name can wrap between words but never inside one.
// the text itself stays in the dom once (as a label) for screen readers.
export function roll(root = document) {
  root.querySelectorAll("[data-roll]:not(.is-rolled)").forEach((el) => {
    const text = el.textContent.trim();
    if (!text) return;
    el.classList.add("is-rolled");
    el.setAttribute("aria-label", el.getAttribute("aria-label") || text);
    let n = 0;
    const word = (w) => `<span class="roll__w">${[...w].map((c) => `<span class="roll__c" style="--n:${n++}"><span>${esc(c)}</span><span>${esc(c)}</span></span>`).join("")}</span>`;
    el.innerHTML = `<span class="roll" aria-hidden="true">${text.split(/\s+/).map(word).join(" ")}</span>`;
  });
}
const esc = (c) => c.replace(/&/g, "&amp;").replace(/</g, "&lt;");
