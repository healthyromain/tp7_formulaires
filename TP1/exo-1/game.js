// 1.3 Jeu
const gameArea = document.getElementById('game-container');
const gameButton = document.getElementById('game-btn');

// Textes possibles pour le bouton
const messages = [
  "Attrape-moi !",
  "Trop lent ",
  "Encore raté !",
  "Essaie encore...",
  "Tu ne m'auras pas !"
];

function moveButton() {
  const containerRect = gameArea.getBoundingClientRect();
  const buttonRect = gameButton.getBoundingClientRect();

  const maxLeft = containerRect.width - buttonRect.width;
  const maxTop = containerRect.height - buttonRect.height;

  const newLeft = Math.floor(Math.random() * maxLeft);
  const newTop = Math.floor(Math.random() * maxTop);

  gameButton.style.left = `${newLeft}px`;
  gameButton.style.top = `${newTop}px`;
}

function changeText() {
  const randomIndex = Math.floor(Math.random() * messages.length);
  gameButton.textContent = messages[randomIndex];
}

gameButton.addEventListener("mouseenter", () => {
  moveButton();
  changeText();
});
