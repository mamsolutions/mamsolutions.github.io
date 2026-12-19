/* Project carousels, powered by Swiper. */
(() => {
  const SLIDE_GAP_PX = 30;
  const TWO_UP_MIN_WIDTH_PX = 700;
  const SLIDE_SPEED_MS = 450;

  if (typeof window.Swiper !== "function") {
    console.warn("Swiper did not load; projects are shown as a grid.");
    return;
  }
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const buildOptions = (root) => ({
    slidesPerView: 1,
    spaceBetween: SLIDE_GAP_PX,
    speed: prefersReducedMotion ? 0 : SLIDE_SPEED_MS,
    breakpoints: { [TWO_UP_MIN_WIDTH_PX]: { slidesPerView: 2 } },
    keyboard: { enabled: true, onlyInViewport: true },
    navigation: {
      prevEl: root.querySelector(".carousel__arrow--prev"),
      nextEl: root.querySelector(".carousel__arrow--next"),
      addIcons: false,
    },
    pagination: { el: root.querySelector(".carousel__dots"), clickable: true },
    a11y: { enabled: true },
  });

  document.querySelectorAll("[data-carousel]").forEach((root) => {
    root.classList.add("is-ready");
    new window.Swiper(root.querySelector(".swiper"), buildOptions(root));
  });
})();
