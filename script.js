// @ts-nocheck
const pages = ["home", "welcome", "scrapbook", "envelope", "final"];
let current = 0;

function go(page) {
  const target = pages.indexOf(page);
  if (target < 0) return;

  const activeScreen = document.querySelector(".screen.active");
  if (activeScreen) activeScreen.classList.remove("active");

  current = target;
  const nextScreen = document.getElementById(page);
  if (nextScreen) nextScreen.classList.add("active");

  const progress = document.getElementById("progress");
  if (progress) {
    progress.style.width = ((target / (pages.length - 1)) * 100) + "%";
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openGift() {
  const gift = document.getElementById("gift");
  if (!gift || gift.classList.contains("open")) return;

  gift.classList.add("open");
  confetti();

  setTimeout(() => go("welcome"), 1000);
}

const messages = [
  {
    label: "01 / NOTE",
    title: "Before the rush starts",
    text: "You don't have to have your whole year figured out today. Showing up, taking things one weird week at a time, and surviving the annoying days is already more than enough.",
  
  },
  {
    label: "02 / WISHES",
    title: "What I hope you get",
    text: "Good sleep that actually fixes you. Songs you play on repeat till you're sick of them. People who text back without making you overthink. And random little wins you didn't even see coming.",

  },
  {
    label: "03 / REMINDER",
    title: "For the loud days",
    text: "Whenever everything feels a bit too much, you don't always have to act tough or fix it right away. You can just vent, disappear for a nap, or hit me up to talk about literally nothing.",
  
  }
];

function showCard(index) {
  const item = messages[index];
  const modal = document.getElementById("modal");
  if (!item || !modal) return;

  document.getElementById("modal-label").textContent = item.label;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-text").textContent = item.text;
  document.getElementById("modal-sign").textContent = item.sign;
  modal.classList.add("show");
}

function hideCard() {
  const modal = document.getElementById("modal");
  if (modal) modal.classList.remove("show");
}

function closeModal(event) {
  if (event && event.target && event.target.id === "modal") hideCard();
}

function revealLetter() {
  const envelope = document.getElementById("envelopeBox");
  if (!envelope || envelope.classList.contains("open")) return;

  envelope.classList.add("open");

  setTimeout(() => {
    hideCard();
    go("final");
    confetti();
  }, 1100);
}

function confetti() {
  const container = document.getElementById("confetti");
  if (!container) return;

  const symbols = ["✦", "✧", "♡", "✳"];
  const colors = ["#a7b9d0", "#e5cda1", "#d9a9a0", "#a9bba1"];

  for (let i = 0; i < 22; i++) {
    const piece = document.createElement("span");
    const driftX = (Math.random() * 100 - 50).toFixed(1);
    const fallY = window.innerHeight + 50;
    const rotateDeg = (Math.random() * 500).toFixed(0);

    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    Object.assign(piece.style, {
      position: "fixed",
      left: (Math.random() * 100) + "vw",
      top: "-20px",
      color: colors[i % colors.length],
      fontSize: (12 + Math.random() * 15) + "px",
      pointerEvents: "none",
      zIndex: "30",
      opacity: "1",
      transition: "transform 2s ease-in, opacity 2s ease-out"
    });

    container.appendChild(piece);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        piece.style.transform = `translate(${driftX}px, ${fallY}px) rotate(${rotateDeg}deg)`;
        piece.style.opacity = "0";
      });
    });

    setTimeout(() => piece.remove(), 2200);
  }
}

Object.assign(window, {
  go,
  openGift,
  showCard,
  hideCard,
  closeModal,
  revealLetter,
  current
});
