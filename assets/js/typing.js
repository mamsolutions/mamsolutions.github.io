(() => {
  const target = document.querySelector("[data-typing]");
  if (!(target instanceof HTMLElement)) return;

  const characters = Array.from(target.textContent ?? "");
  if (!characters.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  target.textContent = "";
  let index = 0;
  const typeNextCharacter = () => {
    target.textContent = characters.slice(0, ++index).join("");
    if (index < characters.length) window.setTimeout(typeNextCharacter, 90);
  };

  window.setTimeout(typeNextCharacter, 250);
})();
