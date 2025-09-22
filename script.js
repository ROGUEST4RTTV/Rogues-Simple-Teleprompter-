// ===== GET ELEMENTS =====
const scriptInput = document.getElementById("scriptInput");
const prompter = document.getElementById("prompter");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const speedRange = document.getElementById("speedRange");
const mirrorToggle = document.getElementById("mirrorToggle");
const fileUpload = document.getElementById("fileUpload");
const scriptSelector = document.getElementById("scriptSelector");

// ===== VARIABLES =====
let scrollInterval;
let scrollSpeed = 3;
let position = window.innerHeight;
let isPaused = false;

// ===== START SCROLLING =====
startBtn.addEventListener("click", () => {
  prompter.textContent = scriptInput.value;
  if (!prompter.textContent.trim()) return;
  position = window.innerHeight;
  clearInterval(scrollInterval);
  scrollLoop();
});

// ===== STOP SCROLLING =====
stopBtn.addEventListener("click", () => {
  clearInterval(scrollInterval);
  scrollInterval = null;
  isPaused = false;
  pauseBtn.textContent = "⏯ Pause/Resume";
});

// ===== RESET =====
resetBtn.addEventListener("click", () => {
  clearInterval(scrollInterval);
  scrollInterval = null;
  position = window.innerHeight;
  prompter.style.transform = `translateY(${position}px)`;
  isPaused = false;
  pauseBtn.textContent = "⏯ Pause/Resume";
});

// ===== PAUSE / RESUME =====
pauseBtn.addEventListener("click", togglePause);
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "p") togglePause(); // Hotkey for Stream Deck
});

function togglePause() {
  if (!scrollInterval && !isPaused) return;
  if (isPaused) {
    scrollLoop();
    pauseBtn.textContent = "⏯ Pause";
    isPaused = false;
  } else {
    clearInterval(scrollInterval);
    scrollInterval = null;
    pauseBtn.textContent = "▶ Resume";
    isPaused = true;
  }
}

// ===== SPEED CONTROL =====
speedRange.addEventListener("input", () => {
  scrollSpeed = parseInt(speedRange.value, 10);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") {
    scrollSpeed++;
    speedRange.value = scrollSpeed;
  }
  if (e.key === "ArrowDown") {
    scrollSpeed = Math.max(1, scrollSpeed - 1);
    speedRange.value = scrollSpeed;
  }
});

// ===== MIRROR TOGGLE =====
mirrorToggle.addEventListener("change", () => {
  if (mirrorToggle.checked) {
    prompter.classList.add("mirror");
  } else {
    prompter.classList.remove("mirror");
  }
});

// ===== FILE UPLOAD =====
fileUpload.addEventListener("change", () => {
  const file = fileUpload.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      scriptInput.value = e.target.result;
    };
    reader.readAsText(file);
  }
});

// ===== LOAD PRESET SCRIPTS =====
scriptSelector.addEventListener("change", () => {
  const file = scriptSelector.value;
  if (file) {
    fetch("scripts/" + file)
      .then(response => response.text())
      .then(data => {
        scriptInput.value = data;
      })
      .catch(err => {
        alert("Error loading script: " + err);
      });
  }
});

// ===== SCROLL LOOP =====
function scrollLoop() {
  clearInterval(scrollInterval);
  scrollInterval = setInterval(() => {
    position -= scrollSpeed;
    prompter.style.transform = `translateY(${position}px)`;
    if (position + prompter.offsetHeight < 0) {
      clearInterval(scrollInterval);
      scrollInterval = null;
    }
  }, 30);
}