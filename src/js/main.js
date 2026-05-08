const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const card = {
  width: 100,
  height: 150,
  radius: 7,
  gap: 15,
  defaultColor: "blue",
  flippedColor: "red",
};

const ROWS = 4;
const COLS = 4;
canvas.width = card.width * ROWS + 80;
canvas.height = card.height * COLS + 80;

const EMOJIS = ["🍎", "🍌", "🍒", "🍇", "🍓", "🍑", "🥝", "🍋"];
const cards = [...EMOJIS, ...EMOJIS];

let cardsFinal = cards
  .sort(() => Math.random() - 0.5)
  .map((value, id) => {
    return {
      id,
      value,
      isFlipped: false,
      isMatched: false,
      dx: id === 0 ? 10 : 130,
      dy: 10,
    };
  });

function drawCard(value, dx, dy) {
  if (value.isFlipped) {
    ctx.strokeStyle = card.flippedColor;
  } else {
    ctx.strokeStyle = card.defaultColor;
  }
  ctx.beginPath();
  ctx.roundRect(dx, dy, card.width, card.height, card.radius);
  ctx.stroke();

  if (value.isFlipped) {
    ((ctx.font = "bold 50px arial"),
      (ctx.textAlign = "center"),
      (ctx.textBaseLine = "middle"),
      ctx.fillText(value.value, dx + card.width / 2, dy + card.height / 2));
  } else {
    ctx.font = "bold 50px arial";
    ((ctx.textAlign = "center"),
      (ctx.textBaseLine = "middle"),
      ctx.fillText("?", dx + card.width / 2, dy + card.height / 2));
  }
}

function renderAll(value) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let index = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const value = cardsFinal[index];
      let dx = c * (card.width + card.gap) + card.gap;
      let dy = r * (card.height + card.gap) + card.gap;
      drawCard(value, dx, dy);
      index++;
      winningCondition();
    }
  }
}

function getCardIndexFromClick(clickX, clickY) {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      let dx = c * (card.width + card.gap) + card.gap;
      let dy = r * (card.height + card.gap) + card.gap;

      if (
        clickX >= dx &&
        clickX <= dx + card.width &&
        clickY >= dy &&
        clickY <= dy + card.height
      ) {
        return r * COLS + c;
      }
    }
  }
}

let card1, card2;

canvas.addEventListener("click", (event) => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const mouseX = (event.clientX - rect.left) * scaleX;
  const mouseY = (event.clientY - rect.top) * scaleY;

  const idx = getCardIndexFromClick(mouseX, mouseY);

  if (idx !== -1 && !cardsFinal[idx].isMatched) {
    if (card1 === undefined) {
      card1 = idx;
    } else if (typeof card1 == "number") {
      card2 = idx;
      if (cardsFinal[card1].value === cardsFinal[card2].value) {
        cardsFinal[card1].isMatched = true;
        cardsFinal[card2].isMatched = true;
        card1 = undefined;
        card2 = undefined;
        renderAll();
      } else {
        setTimeout(() => {
          cardsFinal[card1].isFlipped = false;
          cardsFinal[card2].isFlipped = false;
          card1 = undefined;
          card2 = undefined;
          renderAll();
        }, 500);
      }
    }
    cardsFinal[idx].isFlipped = true;
    renderAll();
  }
});

function winningCondition() {
  const winningCard = cardsFinal.every((card) => card.isMatched === true);

  if (winningCard) {
    const winningElement = document.getElementById("winning");
    winningElement.classList.remove("hidden");
    winningElement.classList.add("flex");
  }
}

function playAgain() {
  const playAgain = document.getElementById("play-again");
  const winningElement = document.getElementById("winning");

  playAgain.addEventListener("click", () => {
    winningElement.classList.add("hidden");
    winningElement.classList.remove("flex");

    cardsFinal = cards
      .sort(() => Math.random() - 0.5)
      .map((value, id) => {
        return {
          id,
          value,
          isFlipped: false,
          isMatched: false,
        };
      });
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    renderAll();
  });
}

renderAll();
playAgain();
