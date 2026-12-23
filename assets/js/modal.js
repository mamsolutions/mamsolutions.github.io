/* Project popup for the "Know more" buttons in Recent Work.
   Each button stays a normal link, so it still works if this script does not run. */
(() => {
  const dialog = document.getElementById("project-modal");
  const triggers = [...document.querySelectorAll("[data-project-modal]")];
  if (!dialog || !triggers.length || typeof dialog.showModal !== "function") return;

  const CLOSING_CLASS = "is-closing";
  const image = dialog.querySelector(".modal__image");
  const title = dialog.querySelector("[data-modal-title]");
  const summary = dialog.querySelector("[data-modal-summary]");
  const details = dialog.querySelector("[data-modal-details]");
  // const website = dialog.querySelector("[data-modal-website]");
  const caseStudyLink = dialog.querySelector("[data-modal-link]");

  // Copy the clicked slide's content into the popup. textContent keeps it text-only.
  const fill = (trigger) => {
    const slide = trigger.closest(".swiper-slide");
    const slideImage = slide.querySelector("img");
    image.src = slideImage.getAttribute("src");
    image.alt = slideImage.alt;
    title.textContent = slide.querySelector("h3").textContent;
    summary.textContent = slide.querySelector("p").textContent;
    details.textContent = trigger.dataset.details || "";
    details.hidden = !trigger.dataset.details;
    // website.setAttribute("href", trigger.getAttribute("href") || "");

    const href = trigger.getAttribute("href");
    if (href && href !== "#" && !href.startsWith("javascript:")) {
      caseStudyLink.setAttribute("href", href);
      caseStudyLink.style.display = "";
    } else {
      caseStudyLink.style.display = "none";
    }
  };

  let openedBy = null; // Some browsers do not focus a link on click, so remember it ourselves.

  const open = (trigger) => {
    openedBy = trigger;
    fill(trigger);
    dialog.classList.remove(CLOSING_CLASS);
    dialog.showModal();
  };

  const close = async () => {
    if (!dialog.open || dialog.classList.contains(CLOSING_CLASS)) return;
    dialog.classList.add(CLOSING_CLASS);
    // No animations are running when the visitor prefers reduced motion, so this resolves at once.
    await Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished));
    dialog.classList.remove(CLOSING_CLASS);
    dialog.close();
    if (openedBy) openedBy.focus({ preventScroll: true });
  };

  const isOutsideDialog = (event) => {
    const box = dialog.getBoundingClientRect();
    return event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom;
  };

  triggers.forEach((trigger) => {
    trigger.setAttribute("aria-haspopup", "dialog");
    // Attached to the link itself so it runs before the page transition's document listener.
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      open(trigger);
    });
  });

  dialog.querySelector("[data-modal-close]").addEventListener("click", close);

  // Close on a backdrop click, but not when a text selection merely ends outside the popup.
  let pressStartedOutside = false;
  dialog.addEventListener("pointerdown", (event) => {
    pressStartedOutside = event.target === dialog && isOutsideDialog(event);
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog && pressStartedOutside && isOutsideDialog(event)) close();
  });

  // Escape: use the animated close instead of the browser's instant one.
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });

  // Keep arrow keys from moving the carousel behind the popup.
  dialog.addEventListener("keydown", (event) => event.stopPropagation());
})();
