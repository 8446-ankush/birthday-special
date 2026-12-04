
const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");
const musicBtn = document.getElementById("musicBtn");

let audioContext;
let musicTimer;
let musicPlaying = false;
let noteIndex = 0;

// Surprise button
surpriseBtn.addEventListener("click", () => {
  surprise.classList.remove("hidden");
  surpriseBtn.textContent = "Your Surprise Is Opened! 💖";
  surpriseBtn.disabled = true;

  createConfetti();
  startMusic();
});

// Confetti animation
function createConfetti() {
  const container = document.getElementById("confetti-container");

  for (let i = 0; i < 100; i++) {
    const piece = document.createElement("div");

    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.backgroundColor =
      ["#ff8ac5", "#ffe66d", "#8be9fd",
       "#c4a1ff", "#ffffff"][Math.floor(Math.random() * 5)];

    piece.style.animationDelay = Math.random() * 2 + "s";

    container.appendChild(piece);

    setTimeout(() => piece.remove(), 5000);
  }
}

// Original birthday melody using Web Audio
function playNote(frequency, duration) {
  if (!audioContext || !musicPlaying) return;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;

  gain.gain.setValueAtTime(0.08, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + duration
  );

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

const melody = [
  523, 523, 587, 523, 698, 659,
  523, 523, 587, 523, 784, 698,
  523, 523, 1046, 880, 698, 659, 587
];

function startMusic() {
  if (!audioContext) {
    audioContext = new (
      window.AudioContext || window.webkitAudioContext
    )();
  }

  audioContext.resume();

  if (musicPlaying) return;

  musicPlaying = true;
  musicBtn.textContent = "⏸ Pause Birthday Music";

  musicTimer = setInterval(() => {
    playNote(melody[noteIndex], 0.35);

    noteIndex = (noteIndex + 1) % melody.length;
  }, 450);
}

function stopMusic() {
  musicPlaying = false;
  clearInterval(musicTimer);
  musicBtn.textContent = "🎵 Play Birthday Music";
}

musicBtn.addEventListener("click", () => {
  if (musicPlaying) {
    stopMusic();
  } else {
    startMusic();
  }
});
