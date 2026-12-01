// click anything with [data-zoom] to see the full image. esc or click to close.
let dialog;
let opener = null;

export function initLightbox() {
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-zoom]");
    if (!trigger) return;
    e.preventDefault();
    opener = trigger;
    open(trigger.dataset.zoom, trigger.dataset.alt || "");
  });
}

function open(src, alt) {
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-label", "enlarged image");
    dialog.innerHTML = `<img alt=""><button class="lightbox__x mono" type="button">close <span aria-hidden="true">✕</span></button>`;
    dialog.addEventListener("click", () => dialog.close());
    // put focus back where it was, so keyboard users don't lose their place
    dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));
    document.body.append(dialog);
  }
  const img = dialog.querySelector("img");
  img.src = src;
  img.alt = alt;
  dialog.showModal();
  dialog.querySelector(".lightbox__x").focus();
}
