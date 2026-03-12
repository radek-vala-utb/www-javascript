const themeInput = document.querySelector("#theme");
const storageOutput = document.querySelector("#storage-output");
const urlOutput = document.querySelector("#url-output");
const saveButton = document.querySelector("#save-theme");
const clearButton = document.querySelector("#clear-theme");

function renderStoredTheme() {
  const savedTheme = localStorage.getItem("favoriteTopic");

  if (savedTheme) {
    themeInput.value = savedTheme;
    storageOutput.textContent = `Poslední uložené téma: ${savedTheme}`;
    return;
  }

  themeInput.value = "";
  storageOutput.textContent = "V LocalStorage zatím není uložené žádné téma.";
}

const currentUrl = new URL(window.location.href);
const lessonParam = currentUrl.searchParams.get("lekce");

urlOutput.textContent = lessonParam
  ? `V URL je parametr lekce=${lessonParam}.`
  : "Do adresy můžeš přidat třeba ?lekce=dom a parametr se tu zobrazí.";

saveButton.addEventListener("click", () => {
  const value = themeInput.value.trim();

  if (!value) {
    storageOutput.textContent = "Nejdřív zadej hodnotu, kterou chceš uložit.";
    return;
  }

  localStorage.setItem("favoriteTopic", value);
  storageOutput.textContent = `Do LocalStorage bylo uložené téma: ${value}`;
});

clearButton.addEventListener("click", () => {
  localStorage.removeItem("favoriteTopic");
  renderStoredTheme();
  storageOutput.textContent = "Uložené téma bylo z LocalStorage smazané.";
});

renderStoredTheme();
