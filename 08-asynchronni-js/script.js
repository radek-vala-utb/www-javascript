const runDemoButton = document.querySelector("#run-demo");
const logList = document.querySelector("#log");

function addLog(message) {
  const item = document.createElement("li");
  item.textContent = message;
  logList.append(item);
}

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

async function runDemo() {
  logList.innerHTML = "";
  addLog("1. Start programu");
  addLog("2. Čekám na Promise...");
  await wait(1200);
  addLog("3. Promise byla splněna po 1,2 s");
  addLog("4. Pokračuji dál v async funkci");
}

runDemoButton.addEventListener("click", runDemo);
