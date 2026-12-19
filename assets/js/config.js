/* Settings you are expected to edit. Loaded before the other scripts. */
document.documentElement.classList.add("js");

window.SITE_CONFIG = Object.freeze({
  // Where the contact form opens a draft when no endpoint is set.
  contactEmail: "mamsolutions27@gmail.com",
  // HTTPS URL of a form service or your own API. Leave empty to use the email draft.
  // An external URL must also be added to "connect-src" in each page's Content-Security-Policy.
  formEndpoint: "",
  requestTimeoutMs: 10000,
});
