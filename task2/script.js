let startTime = 0;
let updatedTime = 0;
let difference = 0;
let timerInterval;
let running = false;
let laps = [];

const display = document.getElementById("display");
const startStopBtn = document.getElementById("startStopBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsContainer = document.getElementById("laps");

function updateDisplay() {
  updatedTime = new Date().getTime() - startTime + difference;
  let hours = Math.floor(updatedTime / (1000 * 60 * 60));
  let minutes = Math.floor((updatedTime % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((updatedTime % (1000 * 60)) / 1000);
  let milliseconds = Math.floor((updatedTime % 1000) / 10);

  display.textContent =
    (hours < 10 ? "0" + hours : hours) + ":" +
    (minutes < 10 ? "0" + minutes : minutes) + ":" +
    (seconds < 10 ? "0" + seconds : seconds) + "." +
    (milliseconds < 10 ? "0" + milliseconds : milliseconds);
}

startStopBtn.onclick = function () {
  if (!running) {
    startTime = new Date().getTime() - difference;
    timerInterval = setInterval(updateDisplay, 10);
    running = true;
    startStopBtn.textContent = "Pause";
  } else {
    clearInterval(timerInterval);
    difference = updatedTime;
    running = false;
    startStopBtn.textContent = "Start";
  }
};

resetBtn.onclick = function () {
  clearInterval(timerInterval);
  running = false;
  startTime = 0;
  difference = 0;
  display.textContent = "00:00:00.00";
  startStopBtn.textContent = "Start";
  laps = [];
  lapsContainer.innerHTML = "";
};

lapBtn.onclick = function () {
  if (running) {
    laps.push(display.textContent);
    const lapItem = document.createElement("li");
    lapItem.textContent = `Lap ${laps.length}: ${display.textContent}`;
    lapsContainer.appendChild(lapItem);
  }
};