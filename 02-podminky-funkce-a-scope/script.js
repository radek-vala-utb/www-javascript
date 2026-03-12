const scoreInput = document.querySelector("#score");
const scoreValue = document.querySelector("#score-value");
const result = document.querySelector("#result");
const scopeNote = document.querySelector("#scope-note");

function evaluateScore(score) {
  let grade = "F";

  if (score >= 90) {
    grade = "A";
  } else if (score >= 75) {
    grade = "B";
  } else if (score >= 60) {
    grade = "C";
  } else if (score >= 45) {
    grade = "D";
  }

  const passed = score >= 45;
  return { grade, passed };
}

function renderEvaluation() {
  const score = Number(scoreInput.value);
  const evaluation = evaluateScore(score);
  const message = evaluation.passed ? "Student prošel." : "Student neprošel.";

  scoreValue.textContent = String(score);
  result.textContent = `Funkce evaluateScore(${score}) vrátila známku ${evaluation.grade}. ${message}`;

  {
    const localOnly = "Tato proměnná existuje jen uvnitř bloku.";
    scopeNote.textContent = localOnly;
  }
}

scoreInput.addEventListener("input", renderEvaluation);
renderEvaluation();
