/* Page transitions. The fade-in is pure CSS (base.css); this file adds the fade-out
   before following an internal link. */
(() => {
  const LEAVING_CLASS = "is-leaving";
  const MAX_LEAVE_WAIT_MS = 1000; // Never let a stuck animation block navigation.
  const NAVIGABLE_PROTOCOLS = ["http:", "https:", "file:"];

  const isPlainLeftClick = (event) =>
    event.button === 0 && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);

  const isSamePage = (url) =>
    url.pathname === window.location.pathname && url.search === window.location.search;

  // Returns the destination for a link we should animate, or null to let the browser handle it.
  const getInternalDestination = (link) => {
    if (link.target && link.target !== "_self") return null;
    if (link.hasAttribute("download")) return null;
    const url = new URL(link.href, window.location.href);
    if (!NAVIGABLE_PROTOCOLS.includes(url.protocol)) return null;
    if (url.origin !== window.location.origin) return null;
    if (isSamePage(url)) return null; // In-page anchors and reloads need no transition.
    return url;
  };

  const waitForLeaveAnimation = () => {
    if (typeof document.body.getAnimations !== "function") return Promise.resolve();
    const running = document.body.getAnimations({ subtree: true }).map((animation) => animation.finished);
    const timeout = new Promise((resolve) => setTimeout(resolve, MAX_LEAVE_WAIT_MS));
    // allSettled never rejects, even if an animation is cancelled.
    return Promise.race([Promise.allSettled(running), timeout]);
  };

  const handleClick = async (event) => {
    if (event.defaultPrevented || !isPlainLeftClick(event)) return;
    const link = event.target.closest("a[href]");
    if (!link || document.body.classList.contains(LEAVING_CLASS)) return;
    const destination = getInternalDestination(link);
    if (!destination) return;

    event.preventDefault();
    document.body.classList.add(LEAVING_CLASS);
    await waitForLeaveAnimation(); // Resolves at once when the visitor prefers reduced motion.
    window.location.assign(destination.href);
  };

  // Pressing Back can restore this page from the browser cache while it is still faded out.
  const handlePageShow = (event) => {
    if (event.persisted) document.body.classList.remove(LEAVING_CLASS);
  };

  document.addEventListener("click", handleClick);
  window.addEventListener("pageshow", handlePageShow);
})();
