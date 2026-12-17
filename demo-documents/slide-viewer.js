(() => {
  const slides = Array.from(document.querySelectorAll("[data-deck] > figure"));
  const previous = document.querySelector("[data-previous]");
  const next = document.querySelector("[data-next]");
  const position = document.querySelector("[data-position]");
  const controls = document.querySelector("[data-controls]");
  if (!slides.length || !previous || !next || !position || !controls) return;

  let active = Math.max(0, slides.findIndex((slide) => `#${slide.id}` === location.hash));

  function show(index) {
    active = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== active;
    });
    previous.disabled = active === 0;
    next.disabled = active === slides.length - 1;
    position.textContent = `Slide ${active + 1} of ${slides.length}`;
  }

  previous.addEventListener("click", () => show(active - 1));
  next.addEventListener("click", () => show(active + 1));
  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    show(active + (event.key === "ArrowLeft" ? -1 : 1));
  });
  controls.hidden = false;
  show(active);
})();
