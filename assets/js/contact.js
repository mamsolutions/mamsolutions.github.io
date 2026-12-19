/* Contact form: validation, then POST to an endpoint or open an email draft. */
(() => {
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const MOBILE_PATTERN = /^\+?[0-9\s()-]{7,20}$/;
  const MIN_MOBILE_DIGITS = 7;
  const MIN_MESSAGE_LENGTH = 10;
  const MAX_MESSAGE_LENGTH = 1000;
  const config = window.SITE_CONFIG;

  const RULES = Object.freeze({
    email: (value) => (EMAIL_PATTERN.test(value) ? "" : "Enter a valid email address."),
    mobile: (value) =>
      MOBILE_PATTERN.test(value) && value.replace(/\D/g, "").length >= MIN_MOBILE_DIGITS
        ? ""
        : "Enter a valid mobile number (at least 7 digits).",
    message: (value) =>
      value.length >= MIN_MESSAGE_LENGTH && value.length <= MAX_MESSAGE_LENGTH
        ? ""
        : `Write between ${MIN_MESSAGE_LENGTH} and ${MAX_MESSAGE_LENGTH} characters.`,
  });

  const readValues = (form) =>
    Object.fromEntries(Object.keys(RULES).map((name) => [name, form.elements[name].value.trim()]));

  const validate = (values) =>
    Object.fromEntries(Object.entries(RULES).map(([name, rule]) => [name, rule(values[name])]));

  const showError = (form, name, message) => {
    form.elements[name].setAttribute("aria-invalid", String(Boolean(message)));
    form.querySelector(`#${name}-error`).textContent = message;
  };

  const showStatus = (form, message, state) => {
    const status = form.querySelector(".form__status");
    status.textContent = message;
    status.dataset.state = state;
  };

  const openEmailDraft = (values) => {
    const subject = encodeURIComponent("Website enquiry");
    const body = encodeURIComponent(`${values.message}\n\nEmail: ${values.email}\nMobile: ${values.mobile}`);
    window.location.href = `mailto:${config.contactEmail}?subject=${subject}&body=${body}`;
  };

  const postToEndpoint = async (values) => {
    const url = new URL(config.formEndpoint, window.location.href);
    if (url.protocol !== "https:") throw new Error("formEndpoint must use HTTPS");
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(config.requestTimeoutMs),
    });
    if (!response.ok) throw new Error(`Form endpoint returned ${response.status}`);
  };

  const send = async (form, values) => {
    if (!config.formEndpoint) {
      openEmailDraft(values);
      showStatus(form, `Your email app should open with a draft. If not, write to ${config.contactEmail}.`, "info");
      return;
    }
    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    showStatus(form, "Sending…", "info");
    try {
      await postToEndpoint(values);
      form.reset();
      showStatus(form, "Thanks, your message was sent.", "success");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      showStatus(form, `Your message was not sent. Please email ${config.contactEmail}.`, "error");
    } finally {
      button.disabled = false;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (form.elements.website.value) return; // Honeypot: only bots fill this in.
    const values = readValues(form);
    const errors = validate(values);
    Object.entries(errors).forEach(([name, message]) => showError(form, name, message));
    const firstInvalid = Object.keys(errors).find((name) => errors[name]);
    if (firstInvalid) {
      showStatus(form, "Please fix the highlighted fields.", "error");
      form.elements[firstInvalid].focus();
      return;
    }
    send(form, values);
  };

  document.querySelectorAll("[data-contact-form]").forEach((form) => {
    form.addEventListener("submit", handleSubmit);
  });
})();
