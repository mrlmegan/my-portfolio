// tabs, shared by every page that has them (the little desk's versions): one panel at a
// time. the underline slides from the old tab to the new one, and the new panel rises in.
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export function tabs(root) {
  $$("[data-tabs]", root).forEach((box) => {
    const bar = box.querySelector(".tabs");
    const btns = $$(".tab", box);
    if (!bar || !btns.length) return;
    const line = document.createElement("span");
    line.className = "tabs__line";
    line.setAttribute("aria-hidden", "true");
    bar.append(line);
    // put the line under a tab (measured, so it fits each label's width)
    const place = (b) => {
      line.style.width = `${b.offsetWidth}px`;
      line.style.transform = `translateX(${b.offsetLeft}px)`;
    };
    const pick = (b) => {
      btns.forEach((o) => o.setAttribute("aria-selected", String(o === b)));
      $$("[data-panel]", box).forEach((p) => (p.hidden = p.dataset.panel !== b.dataset.tab));
      place(b);
    };
    btns.forEach((b) => b.addEventListener("click", () => pick(b)));
    // the first placement happens once the tabs are laid out (and again if fonts shift them)
    requestAnimationFrame(() => place(btns.find((b) => b.getAttribute("aria-selected") === "true") || btns[0]));
    document.fonts?.ready.then(() => place(btns.find((b) => b.getAttribute("aria-selected") === "true") || btns[0]));
  });
}
