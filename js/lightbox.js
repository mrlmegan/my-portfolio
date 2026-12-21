// click anything with [data-zoom] to see it full screen. the arrows (on screen or on the
// keyboard) step through every picture on the same page; esc, the × or a click outside closes it.
let dialog, img, count;
let opener = null;
let list = [];
let at = 0;

export function initLightbox() {
  // enter or space opens the focused picture, like a click
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches?.("img[data-zoom]")) { e.preventDefault(); e.target.click(); }
  });
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-zoom]");
    if (!trigger) return;
    e.preventDefault();
    opener = trigger;
    // every zoomable picture in the same view, in page order, each once
    const scope = trigger.closest(".view, .pop, main") || document;
    const seen = new Set();
    list = [...scope.querySelectorAll("[data-zoom]")].filter((el) => el.offsetParent !== null && !seen.has(el.dataset.zoom) && seen.add(el.dataset.zoom));
    at = Math.max(0, list.findIndex((el) => el.dataset.zoom === trigger.dataset.zoom));
    open();
  });
}

function build() {
  dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Enlarged image");
  dialog.innerHTML = `
    <figure class="lightbox__fig"><img alt=""></figure>
    <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Previous image"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 L5 8 L10 13"/></svg></button>
    <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Next image"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3 L11 8 L6 13"/></svg></button>
    <p class="lightbox__count" aria-live="polite"></p>
    <button class="lightbox__x" type="button" aria-label="Close"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4 L12 12 M12 4 L4 12"/></svg></button>`;
  img = dialog.querySelector("img");
  count = dialog.querySelector(".lightbox__count");
  dialog.querySelector(".lightbox__nav--prev").addEventListener("click", (e) => { e.stopPropagation(); step(-1); });
  dialog.querySelector(".lightbox__nav--next").addEventListener("click", (e) => { e.stopPropagation(); step(1); });
  dialog.querySelector(".lightbox__x").addEventListener("click", () => dialog.close());
  // a click on the dark around the picture closes it; a click on the picture doesn't
  dialog.addEventListener("click", (e) => { if (e.target === dialog || e.target.classList.contains("lightbox__fig")) dialog.close(); });
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });
  // swipe on a phone
  let x0 = null;
  dialog.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  dialog.addEventListener("pointerup", (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) step(e.clientX < x0 ? 1 : -1); x0 = null; });
  // put focus back where it was, so keyboard users don't lose their place
  dialog.addEventListener("close", () => { document.documentElement.classList.remove("lb-open"); opener?.focus({ preventScroll: true }); });
  document.body.append(dialog);
}

function show() {
  const el = list[at];
  if (!el) return;
  img.classList.remove("is-in");
  img.src = el.dataset.zoom;
  img.alt = el.dataset.alt || "";
  count.textContent = list.length > 1 ? `${at + 1} / ${list.length}` : "";
  dialog.classList.toggle("is-single", list.length < 2);
  requestAnimationFrame(() => img.classList.add("is-in"));
}

function step(d) {
  if (list.length < 2) return;
  at = (at + d + list.length) % list.length;
  show();
}

function open() {
  if (!dialog) build();
  show();
  document.documentElement.classList.add("lb-open");
  dialog.showModal();
  dialog.querySelector(".lightbox__x").focus();
}
