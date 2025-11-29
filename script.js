// Time-Elemente
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const hundredthsEl = document.getElementById("hundredths");

// Buttons
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const roundBtn = document.getElementById("round");

// Optional: Liste für Runden
let roundsList = document.getElementById("rounds-list");
if (!roundsList) {
  roundsList = document.createElement("ul");
  roundsList.id = "rounds-list";
  document.body.appendChild(roundsList);
}

// Variablen
let totalMilliseconds = 0;
let interval = null;
let running = false;
let rounds = [];

// Hilfsfunktion
function pad(num, size = 2) {
  return num.toString().padStart(size, "0");
}

// Anzeige updaten
function updateDisplay() {
  const hrs = Math.floor(totalMilliseconds / 3600000);
  const mins = Math.floor((totalMilliseconds % 3600000) / 60000);
  const secs = Math.floor((totalMilliseconds % 60000) / 1000);
  const hundredths = Math.floor((totalMilliseconds % 1000) / 10);

  hoursEl.textContent = pad(hrs);
  minutesEl.textContent = pad(mins);
  secondsEl.textContent = pad(secs);
  hundredthsEl.textContent = pad(hundredths);
}

// Tick alle 10ms
function tick() {
  totalMilliseconds += 10;
  updateDisplay();
}

// Buttons
startBtn.addEventListener("click", () => {
  if (!running) {
    interval = setInterval(tick, 10);
    running = true;
    roundBtn.disabled = false;
  }
});

stopBtn.addEventListener("click", () => {
  if (running) {
    clearInterval(interval);
    running = false;
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  running = false;
  totalMilliseconds = 0;
  rounds = [];
  updateDisplay();
  roundsList.innerHTML = "";
  roundBtn.disabled = true;
});

roundBtn.addEventListener("click", () => {
  rounds.push(totalMilliseconds);

  const hrs = Math.floor(totalMilliseconds / 3600000);
  const mins = Math.floor((totalMilliseconds % 3600000) / 60000);
  const secs = Math.floor((totalMilliseconds % 60000) / 1000);
  const hundredths = Math.floor((totalMilliseconds % 1000) / 10);

  const li = document.createElement("li");
  li.textContent = `Runde ${rounds.length}: ${pad(hrs)}:${pad(mins)}:${pad(
    secs
  )}:${pad(hundredths)}`;
  roundsList.appendChild(li);
});

// Display initialisieren
updateDisplay();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").then(
      () => console.log("Service Worker registriert!"),
      (err) => console.log("Service Worker Fehler:", err)
    );
  });
}
