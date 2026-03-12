const loadPostButton = document.querySelector("#load-post");
const statusElement = document.querySelector("#status");
const postTitle = document.querySelector("#post-title");
const postBody = document.querySelector("#post-body");

async function loadPost() {
  statusElement.textContent = "Načítám data z API...";
  postTitle.textContent = "";
  postBody.textContent = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");

    if (!response.ok) {
      throw new Error(`HTTP chyba ${response.status}`);
    }

    const data = await response.json();
    statusElement.textContent = "Data byla úspěšně načtena.";
    postTitle.textContent = data.title;
    postBody.textContent = data.body;
  } catch (error) {
    statusElement.textContent =
      "Načtení selhalo. Pokud stránku otevíráš bez internetu nebo API není dostupné, fetch skončí chybou.";
    postBody.textContent = String(error);
  }
}

loadPostButton.addEventListener("click", loadPost);
