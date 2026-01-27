// Bouton light/dark
const btn = document.getElementById("themeToggle");
const html = document.documentElement;

btn.addEventListener("click", () => {
  // Vérifie si la page est déjà en dark soit par classe, soit par système (merci l'IA pour celle-là)
  const isSystemDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;
  const hasDarkClass = html.classList.contains("force-dark");
  const hasLightClass = html.classList.contains("force-light");

  // État actuel effectif
  const isCurrentlyDark = hasDarkClass || (!hasLightClass && isSystemDark);

  if (isCurrentlyDark) {
    // Si la page est en dark, ça force le light
    html.classList.remove("force-dark");
    html.classList.add("force-light");
  } else {
    // Sinon ça force le dark
    html.classList.remove("force-light");
    html.classList.add("force-dark");
  }
});

//Background dynamique chié par IA (faut que j'apprenne ça à l'air simple)
const diceBg = document.querySelector(".dice-bg");

function createFallingDice() {
  const el = document.createElement("span");
  el.classList.add("dice");
  el.textContent = "🎲";

  const size = 1.5 + Math.random() * 2; // rem
  el.style.fontSize = `${size}rem`;

  el.style.left = Math.random() * 100 + "%";

  const duration = 6 + Math.random() * 6;
  const delay = Math.random() * -duration;
  el.style.animationDuration = `${duration}s`;
  el.style.animationDelay = `${delay}s`;

  diceBg.appendChild(el);

  setTimeout(() => el.remove(), (duration + Math.abs(delay)) * 1000);
}

for (let i = 0; i < 20; i++) {
  createFallingDice();
}

setInterval(createFallingDice, 1500);

//Avatar du joueur
const avatarWrapper = document.querySelector(".avatar_wrapper");
const avatarInput = document.getElementById("avatarInput");
const avatarImg = document.getElementById("playerAvatar");

avatarWrapper.addEventListener("click", () => {
  avatarInput.click();
});

avatarInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const dataURL = reader.result;
    avatarImg.src = dataURL;
    localStorage.setItem("playerAvatar", dataURL);
  };
  reader.readAsDataURL(file);
});

// Stock l'avatar en local
window.addEventListener("DOMContentLoaded", () => {
  const savedAvatar = localStorage.getItem("playerAvatar");
  if (savedAvatar) {
    avatarImg.src = savedAvatar;
  }
});

// Logique du jeu
const playbtn = document.querySelector("#playBTN");
const rules = document.querySelector(".rules");
const players = document.querySelector(".players");
const launch_dicesBTN = document.querySelector("#launch_dicesBTN");
const player_scores = document.getElementById("scores");
const ai_scores = document.getElementById("scores2");

playbtn.addEventListener("click", () => {
  rules.style.display = "none";
  playbtn.style.display = "none";
  players.style.display = "flex";
  launch_dicesBTN.style.display = "flex";
  player_scores.style.display = "flex";
  ai_scores.style.display = "flex";
});

const choosenDice = getElementById("dice");

function getDice() {
  const random = Math.floor(Math.random() * 6);
  return choosenDice[random];
}

if ()