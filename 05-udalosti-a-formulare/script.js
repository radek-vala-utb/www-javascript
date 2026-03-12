const form = document.querySelector("#signup-form");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const email = String(formData.get("email")).trim();
  const course = formData.get("course");

  if (!email) {
    message.textContent = "E-mail je povinný. JavaScript zastavil odeslání formuláře.";
    return;
  }

  message.textContent = `Formulář byl zpracovaný bez reloadu. Uživatel ${email} se hlásí do kurzu ${course}.`;
});
