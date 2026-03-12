const title = document.querySelector("#lesson-title");
const topicList = document.querySelector("#topic-list");
const card = title.closest(".card");

document.querySelector("#change-title").addEventListener("click", () => {
  title.textContent = "Nadpis změněný pomocí JavaScriptu";
});

document.querySelector("#toggle-theme").addEventListener("click", () => {
  card.classList.toggle("highlight");
});

document.querySelector("#add-item").addEventListener("click", () => {
  const item = document.createElement("li");
  item.textContent = `Nová položka přidaná v ${new Date().toLocaleTimeString("cs-CZ")}`;
  topicList.append(item);
});
