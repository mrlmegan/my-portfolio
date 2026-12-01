// fade + rise elements marked [data-reveal] when they scroll into view.
// optional stagger: data-reveal="120" -> 120ms delay

let observer;

export function initReveal(root = document) {
  // tells the failsafe in each page's <head> that reveal is running
  document.documentElement.classList.add("reveal-ready");

  const els = root.querySelectorAll("[data-reveal]:not(.is-in)");
  els.forEach((el) => {
    const delay = parseInt(el.dataset.reveal, 10);
    if (!Number.isNaN(delay)) el.style.setProperty("--d", `${delay}ms`);
  });

  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-in"));
    return;
  }

  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  els.forEach((el) => observer.observe(el));
}
