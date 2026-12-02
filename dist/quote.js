const quoteForm = document.querySelector(".quote-form");
const status = quoteForm.querySelector(".quote-status");
const copyField = quoteForm.querySelector(".quote-copy");
const summary = copyField.querySelector("textarea");

quoteForm.hidden = false;

quoteForm.addEventListener("input", () => {
  status.textContent = "";
  copyField.hidden = true;
});

quoteForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const fields = new FormData(quoteForm);
  const project = [
    `Project type: ${fields.get("type")}`,
    `Project location: ${fields.get("location").trim()}`,
    "",
    fields.get("details").trim(),
  ].join("\n");

  try {
    await navigator.clipboard.writeText(project);
    status.textContent = "Copied. Open Angi to submit your quote request.";
  } catch {
    summary.value = project;
    copyField.hidden = false;
    summary.focus();
    summary.select();
    status.textContent = "Copy the selected details and paste them into your Angi request.";
  }
});
