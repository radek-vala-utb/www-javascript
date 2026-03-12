const nameInput = document.querySelector("#name");
const yearInput = document.querySelector("#year");
const runButton = document.querySelector("#run");
const output = document.querySelector("#output");

function renderBasics() {
  const name = nameInput.value.trim() || "Neznámý uživatel";
  const birthYear = Number(yearInput.value);
  const currentYear = new Date().getFullYear();
  let age = currentYear - birthYear;

  if (Number.isNaN(age)) {
    age = "neznámý";
  }

  output.textContent =
    `const name = "${name}"\n` +
    `const birthYear = ${birthYear}\n` +
    `let age = ${age}\n\n` +
    `Ahoj, ${name}. V roce ${currentYear} je ti přibližně ${age} let.`;
}

runButton.addEventListener("click", renderBasics);
renderBasics();
