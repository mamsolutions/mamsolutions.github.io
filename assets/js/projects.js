/* Case study filter, and opening the case study named in the URL (#fintech). */
(() => {
  const buttons = [...document.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll("[data-category]")];
  const status = document.querySelector("[data-filter-status]");

  const applyFilter = (filter) => {
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    });
    cards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
    const visibleCount = cards.filter((card) => !card.hidden).length;
    if (status) status.textContent = `${visibleCount} case studies shown`;
  };

  const openFromHash = () => {
    // Compare ids instead of building a selector from the URL, which is untrusted input.
    const target = cards.find((card) => `#${card.id}` === window.location.hash);
    if (!target) return;
    applyFilter("all");
    const details = target.querySelector("details");
    if (details) details.open = true;
    target.scrollIntoView();
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  });
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
})();
