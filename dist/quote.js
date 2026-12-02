const quoteForm = document.querySelector(".quote-form");
const status = quoteForm.querySelector(".quote-status");
const emailLink = quoteForm.querySelector(".quote-email");

quoteForm.hidden = false;

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(quoteForm);
  const type = fields.get("type");
  const subject = `RPM Painting quote request - ${type}`;
  const body = [
    `Project type: ${type}`,
    `Project location: ${fields.get("location").trim()}`,
    "",
    fields.get("details").trim(),
  ].join("\r\n");

  status.textContent = "Review the draft in your email app and send it there.";
  window.location.href = `${emailLink.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
