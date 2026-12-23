(function () {
  const hero = document.querySelector(".hero");
  const slides = [...document.querySelectorAll(".hero-slide")];
  if (!hero || slides.length < 2) return;

  const images = [
    "assets/hero-world.png",
    "assets/screenshots/2026-12-23_03.26.10.png",
    "assets/screenshots/2026-12-23_03.45.08.png",
    "assets/screenshots/2026-12-23_03.46.31.png",
    "assets/screenshots/2026-12-23_03.46.48.png",
    "assets/screenshots/2026-12-23_03.47.06.png",
    "assets/screenshots/2026-12-23_03.49.37.png",
    "assets/screenshots/2026-12-23_03.50.15.png"
  ];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let imageIndex = 0;
  let activeSlide = 0;

  slides[0].style.backgroundImage = `url("${images[0]}")`;

  async function showNext() {
    if (document.hidden || reduceMotion.matches) return;

    const nextIndex = (imageIndex + 1) % images.length;
    const nextImage = new Image();
    nextImage.src = images[nextIndex];
    try {
      await nextImage.decode();
    } catch {
      imageIndex = nextIndex;
      window.setTimeout(showNext, 8000);
      return;
    }

    const nextSlide = 1 - activeSlide;
    slides[nextSlide].style.backgroundImage = `url("${images[nextIndex]}")`;
    slides[nextSlide].classList.toggle("is-screenshot", nextIndex !== 0);
    requestAnimationFrame(() => {
      slides[nextSlide].classList.add("is-active");
      slides[activeSlide].classList.remove("is-active");
      activeSlide = nextSlide;
      imageIndex = nextIndex;
    });
    window.setTimeout(showNext, 8000);
  }

  if (!reduceMotion.matches) window.setTimeout(showNext, 8000);
})();
