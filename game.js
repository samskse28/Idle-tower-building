let stone = 0;
let floors = 0;
let mineLevel = 1;

const stoneText = document.querySelector("#stone");
const floorsText = document.querySelector("#floors");
const mineLevelText = document.querySelector("#mineLevel");
const tower = document.querySelector("#tower");
const message = document.querySelector("#message");

const mineButton = document.querySelector("#mineButton");
const buildButton = document.querySelector("#buildButton");
const upgradeButton = document.querySelector("#upgradeButton");

function updateScreen() {
  stoneText.textContent = Math.floor(stone);
  floorsText.textContent = floors;
  mineLevelText.textContent = mineLevel;

  buildButton.disabled = stone < 10;
  upgradeButton.disabled = stone < 25;
}

mineButton.addEventListener("click", () => {
  stone += mineLevel;
  message.textContent = `Ты добыл ${mineLevel} камня. Отличная работа!`;
  updateScreen();
});

buildButton.addEventListener("click", () => {
  if (stone < 10) return;

  stone -= 10;
  floors += 1;

  const floor = document.createElement("div");
  floor.className = "floor";
  floor.textContent = "🪟";
  tower.appendChild(floor);

  message.textContent = `Построен этаж ${floors}!`;
  updateScreen();
});

upgradeButton.addEventListener("click", () => {
  if (stone < 25) return;

  stone -= 25;
  mineLevel += 1;
  message.textContent = `Шахта улучшена! Теперь добывает ${mineLevel} камня за раз.`;
  updateScreen();
});

setInterval(() => {
  stone += mineLevel;
  updateScreen();
}, 2000);

updateScreen();

