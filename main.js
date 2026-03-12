const cards = document.querySelectorAll(".card");
const lessonCount = document.querySelector("#lesson-count");

lessonCount.textContent = `Celkem ${cards.length} lekcí v doporučeném pořadí od základů po práci s Web API.`;
