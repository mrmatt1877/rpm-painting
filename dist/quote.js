const quoteForm = document.querySelector(".quote-form");
const submitButton = quoteForm.querySelector('button[type="submit"]');
const status = quoteForm.querySelector(".quote-status");
const phone = quoteForm.elements.namedItem("phone");
const email = quoteForm.elements.namedItem("email");
const endpoint = quoteForm.getAttribute("action");

function validateContact() {
  phone.setCustomValidity(
    phone.value.trim() || email.value.trim() ? "" : "Enter a phone number or email address.",
  );
}

quoteForm.addEventListener("input", validateContact);
validateContact();

if (endpoint) {
  submitButton.disabled = false;
  status.textContent = "";
}

quoteForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!endpoint || submitButton.disabled) return;

  submitButton.disabled = true;
  status.textContent = "Sending your quote request…";
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(quoteForm),
    });
    if (!response.ok) throw new Error("Quote service rejected the request");

    const result = await response.json();
    if (result.ok !== true) throw new Error("Quote service did not confirm receipt");

    quoteForm.reset();
    validateContact();
    status.textContent = "Your quote request was received.";
  } catch {
    status.textContent = "We could not confirm receipt. Your details are still here if you want to retry.";
  } finally {
    submitButton.disabled = false;
  }
});
