// Sample paragraphs (you can add more)
const paragraphs = [
  "The quick brown fox jumps over the lazy dog.",
  "Practice makes perfect. Keep typing and you will improve.",
  "Typing speed tests measure words per minute and accuracy."
];

const textDisplay = document.getElementById("text-display");
const input = document.getElementById("input");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const errorsEl = document.getElementById("errors");
const restartBtn = document.getElementById("restart");
const durationSelect = document.getElementById("duration");

let target = "";
let timer = null;
let totalTime = parseInt(durationSelect.value, 10);
let timeLeft = totalTime;
let started = false;
let correctChars = 0;
let totalTyped = 0;
let errors = 0;

function pickParagraph() {
  target = paragraphs[Math.floor(Math.random() * paragraphs.length)];
  renderTarget();
}

function renderTarget() {
  textDisplay.innerHTML = "";
  for (let i = 0; i < target.length; i++) {
    const span = document.createElement("span");
    span.className = "char";
    span.textContent = target[i];
    textDisplay.appendChild(span);
  }
}

/* Start timer on first keystroke */
function startTimer() {
  if (started) return;
  started = true;
  totalTime = parseInt(durationSelect.value, 10);
  timeLeft = totalTime;
  timeEl.textContent = timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    updateStats();
    if (timeLeft <= 0) {
      stopTest();
    }
  }, 1000);
}

function stopTest() {
  clearInterval(timer);
  input.disabled = true;
  started = false;
  updateStats(); 
}


input.addEventListener("paste", e => e.preventDefault());

input.addEventListener("input", (e) => {
  if (!started) startTimer();

  const typed = input.value;
  totalTyped = typed.length;
  correctChars = 0;
  errors = 0;

  const spans = textDisplay.querySelectorAll("span");
  for (let i = 0; i < spans.length; i++) {
    const ch = spans[i].textContent;
    const typedCh = typed[i];

    spans[i].classList.remove("correct", "incorrect", "current");

    if (typedCh == null) {
    
    } else if (typedCh === ch) {
      spans[i].classList.add("correct");
      correctChars++;
    } else {
      spans[i].classList.add("incorrect");
      errors++;
    }
  }

  
  const currentIndex = typed.length;
  if (spans[currentIndex]) spans[currentIndex].classList.add("current");

 
  if (typed.length >= target.length) stopTest();

  updateStats();
});

function updateStats() {
  // WPM: (correct characters / 5) / minutes elapsed
  const elapsed = totalTime - timeLeft;
  const minutes = Math.max(elapsed / 60, 1 / 60); // avoid divide by zero
  const wpm = Math.round((correctChars / 5) / minutes);
  const accuracy = totalTyped === 0 ? 100 : Math.max(0, Math.round((correctChars / totalTyped) * 100));

  wpmEl.textContent = isFinite(wpm) ? wpm : 0;
  accuracyEl.textContent = accuracy;
  errorsEl.textContent = errors;
}

function resetTest() {
  clearInterval(timer);
  started = false;
  input.disabled = false;
  input.value = "";
  correctChars = 0;
  totalTyped = 0;
  errors = 0;
  timeLeft = parseInt(durationSelect.value, 10);
  timeEl.textContent = timeLeft;
  wpmEl.textContent = 0;
  accuracyEl.textContent = 100;
  errorsEl.textContent = 0;
  pickParagraph();
  input.focus();
}

restartBtn.addEventListener("click", resetTest);
durationSelect.addEventListener("change", resetTest);

// initialize
resetTest();
