(() => {
  const splash = document.querySelector("[data-intro-splash]");
  const startButton = splash?.querySelector("[data-intro-start]");
  const main = document.querySelector("#main");
  if (!(splash instanceof HTMLElement) || !(startButton instanceof HTMLButtonElement) || !(main instanceof HTMLElement)) return;

  let isClosing = false;
  const closeSplash = () => {
    if (isClosing) return;
    isClosing = true;
    splash.classList.add("is-closing");
    window.setTimeout(() => {
      splash.hidden = true;
      main.focus({ preventScroll: true });
    }, 300);
  };

  startButton.addEventListener("click", closeSplash);
  splash.querySelector(".intro-splash__skip")?.addEventListener("click", closeSplash);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !splash.hidden) closeSplash();
  });

  startButton.focus({ preventScroll: true });
  window.setTimeout(closeSplash, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 700 : 2200);
})();
