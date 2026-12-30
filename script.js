// Determine the next upcoming 9th March automatically
function getNextWeddingDate() {
  const now = new Date();
  let year = now.getFullYear();
  let target = new Date(year, 2, 9, 18, 0, 0); // Month 2 = March (0-indexed)
  if (now > target) {
    year += 1;
    target = new Date(year, 2, 9, 18, 0, 0);
  }
  return target;
}

const weddingDate = getNextWeddingDate();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = weddingDate.getTime() - now;

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML =
      "<p class='card-main'>The wedding celebration is here! 🎉</p>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Create decorative floating petals in the hero section
function createPetals() {
  const container = document.getElementById("petalsContainer");
  if (!container) return;

  const colors = ["#f5e6ad", "#c9a227", "#f2b6b6", "#ffe8b6"];
  const petalCount = 24;

  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";

    const size = Math.random() * 8 + 7;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.2}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    petal.style.animationDuration = `${Math.random() * 6 + 7}s`;
    petal.style.animationDelay = `${Math.random() * 8}s`;

    container.appendChild(petal);
  }
}

createPetals();

// Scroll-reveal animation for sections and cards
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// Background Instrumental Music Toggle
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");

if (bgMusic && musicToggle && musicIcon) {
  bgMusic.volume = 0.35; // Soft background volume

  function updateMusicUI(isPlaying) {
    if (isPlaying) {
      musicIcon.textContent = "🔊";
      musicToggle.classList.add("playing");
      musicToggle.setAttribute("aria-label", "Mute background music");
    } else {
      musicIcon.textContent = "🔇";
      musicToggle.classList.remove("playing");
      musicToggle.setAttribute("aria-label", "Play background music");
    }
  }

  function tryStartMusic() {
    bgMusic
      .play()
      .then(() => updateMusicUI(true))
      .catch(() => updateMusicUI(false));
  }

  // Toggle manually on button click
  musicToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (bgMusic.paused) {
      tryStartMusic();
    } else {
      bgMusic.pause();
      updateMusicUI(false);
    }
  });

  // Start softly on first user interaction if autoplay was blocked
  const startOnFirstInteract = () => {
    if (bgMusic.paused) {
      tryStartMusic();
    }
    document.removeEventListener("click", startOnFirstInteract);
    document.removeEventListener("touchstart", startOnFirstInteract);
  };

  document.addEventListener("click", startOnFirstInteract, { once: true });
  document.addEventListener("touchstart", startOnFirstInteract, { once: true });
}
