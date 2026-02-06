let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
let isPlaying = false;

setInterval(() => {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}, 3000);

function startLove() {
  const music = document.getElementById("bgMusic");
  music.muted = false;
  music.play();
  isPlaying = true;

  document.getElementById("surprise").innerText =
    "I choose you.Today.Tomorrow.Always. ❤️Forever us 🫶";

  createHearts();
}

function toggleMusic() {
  const music = document.getElementById("bgMusic");
  const btn = document.querySelector(".music-btn");

  if (music.paused) {
    music.play();
    music.muted = false;
    btn.innerText = "🔊 Music ON";
  } else {
    music.pause();
    btn.innerText = "🔇 Music OFF";
  }
}

function createHearts() {
  const heartsContainer = document.querySelector(".hearts");

  for (let i = 0; i < 60; i++) {
    const heart = document.createElement("span");
    heart.innerText = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 15) + "px";
    heart.style.animationDuration = (Math.random() * 5 + 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
  }
}