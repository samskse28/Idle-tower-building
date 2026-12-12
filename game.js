let stone = 0;
let floors = 0;
let mineLevel = 1;

const menu = document.querySelector("#menu");
const gameScreen = document.querySelector("#gameScreen");
const menuMessage = document.querySelector("#menuMessage");
const gameMessage = document.querySelector("#gameMessage");

const stoneText = document.querySelector("#stone");
const floorLabel = document.querySelector("#floorLabel");
const progressBar = document.querySelector("#progressBar");
const tower = document.querySelector("#tower");

const mineButton = document.querySelector("#mineButton");
const buildButton = document.querySelector("#buildButton");
const upgradeButton = document.querySelector("#upgradeButton");

function updateGame() {
  stoneText.textContent = Math.floor(stone);
  floorLabel.textContent = `Строим этаж ${floors + 1}`;
  progressBar.style.width = `${Math.min(stone * 10, 100)}%`;

  buildButton.disabled = stone < 10;
  upgradeButton.disabled = stone < 25;
}

document.querySelector("#startButton").addEventListener("click", () => {
  menu.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  updateGame();
});

document.querySelector("#menuButton").addEventListener("click", () => {
  gameScreen.classList.add("hidden");
  menu.classList.remove("hidden");
});

document.querySelector("#aboutButton").addEventListener("click", () => {
  menuMessage.textContent = "Добывай камень, улучшай шахту и строй высокую башню!";
});

document.querySelector("#marketButton").addEventListener("click", () => {
  gameMessage.textContent = "Магазин скоро откроется!";
});

document.querySelector("#boostButton").addEventListener("click", () => {
  gameMessage.textContent = `Уровень шахты: ${mineLevel}. Улучшение стоит 25 камня.`;
});

document.querySelector("#soundButton").addEventListener("click", (event) => {
  const button = event.currentTarget;
  button.textContent = button.textContent === "🔊" ? "🔇" : "🔊";
});

document.querySelector("#languageButton").addEventListener("click", () => {
  menuMessage.textContent = "Пока доступен только русский язык.";
});

mineButton.addEventListener("click", () => {
  stone += mineLevel;
  gameMessage.textContent = `Добыто камня: ${mineLevel}.`;
  updateGame();
});

buildButton.addEventListener("click", () => {
  if (stone < 10) return;

  stone -= 10;
  floors += 1;

  const floor = document.createElement("div");
  floor.className = "floor";
  floor.title = `Этаж ${floors}`;
  tower.appendChild(floor);

  gameMessage.textContent = `Построен этаж ${floors}!`;
  updateGame();
});

upgradeButton.addEventListener("click", () => {
  if (stone < 25) return;

  stone -= 25;
  mineLevel += 1;
  gameMessage.textContent = `Шахта улучшена: теперь добывает ${mineLevel} камня за раз.`;
  updateGame();
});

setInterval(() => {
  stone += mineLevel;
  updateGame();
}, 2000);

updateGame();
