const clock = document.querySelector("#clock");
const tickCount = document.querySelector("#tick-count");
const startButton = document.querySelector("#start");
const stopButton = document.querySelector("#stop");

let timerId = null;
let ticks = 0;

function updateClock() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString("cs-CZ");
  ticks += 1;
  tickCount.textContent = String(ticks);
}

startButton.addEventListener("click", () => {
  if (timerId !== null) {
    return;
  }

  updateClock();
  timerId = window.setInterval(updateClock, 1000);
});

stopButton.addEventListener("click", () => {
  if (timerId === null) {
    return;
  }

  window.clearInterval(timerId);
  timerId = null;
});

updateClock();
