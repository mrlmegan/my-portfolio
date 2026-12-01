// click anything with [data-zoom] to see the full image. esc or click to close.
let dialog;

export function initLightbox() {
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-zoom]");
    if (!trigger) return;
    e.preventDefault();
    open(trigger.dataset.zoom, trigger.dataset.alt || "");
  });
}

function open(src, alt) {
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.innerHTML = `<img alt=""><button class="lightbox__x mono" type="button" aria-label="close">esc ✕</button>`;
    dialog.addEventListener("click", () => dialog.close());
    document.body.append(dialog);
  }
  const img = dialog.querySelector("img");
  img.src = src;
  img.alt = alt;
  dialog.showModal();
}
