const browserInfo = document.querySelector("#browser-info");
const dateInfo = document.querySelector("#date-info");
const copyButton = document.querySelector("#copy-button");
const copyStatus = document.querySelector("#copy-status");

const today = new Date();
const formattedDate = new Intl.DateTimeFormat("cs-CZ", {
  dateStyle: "full",
  timeStyle: "short",
}).format(today);

browserInfo.textContent = `User agent prohlížeče: ${navigator.userAgent}`;
dateInfo.textContent = `Formátované datum přes Intl: ${formattedDate}`;

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(formattedDate);
    copyStatus.textContent = "Datum bylo zkopírované do schránky.";
  } catch (error) {
    copyStatus.textContent =
      "Clipboard API nemusí fungovat bez zabezpečeného kontextu nebo oprávnění.";
  }
});
