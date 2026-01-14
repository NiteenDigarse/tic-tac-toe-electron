// ================== SOUNDS ==================
const clickSound = new Audio("./assets/sounds/click.mp3");
const winSound = new Audio("./assets/sounds/win.mp3");
const bgMusic = new Audio("./assets/sounds/background.mp3");

bgMusic.loop = true;
bgMusic.volume = 0.3;

let musicStarted = false;
let isMuted = false;

// ================== DOM ELEMENTS ==================
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const statusText = document.getElementById("statusText");
const restartBtn = document.getElementById("restartBtn");
const muteBtn = document.getElementById("muteBtn");

// ================== GRID ==================
function drawGrid() {
  ctx.clearRect(0, 0, 300, 300);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "black";
  ctx.beginPath();

  ctx.moveTo(100, 0); ctx.lineTo(100, 300);
  ctx.moveTo(200, 0); ctx.lineTo(200, 300);
  ctx.moveTo(0, 100); ctx.lineTo(300, 100);
  ctx.moveTo(0, 200); ctx.lineTo(300, 200);

  ctx.stroke();
}

// ================== GAME STATE ==================
let currentPlayer = "X";
let board = Array(9).fill(null);
let gameOver = false;

statusText.innerText = "Player X Turn";
statusText.style.color = "#38bdf8";

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

// ================== DRAW X / O ==================
function drawSymbol(player, cellX, cellY) {
  ctx.font = "60px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = player === "X" ? "#22c55e" : "#ef4444";

  const x = cellX * 100 + 50;
  const y = cellY * 100 + 50;

  ctx.fillText(player, x, y);
}

// ================== CHECK WIN ==================
function checkWin(player) {
  return winPatterns.find(pattern =>
    pattern.every(index => board[index] === player)
  );
}

// ================== DRAW WINNING LINE ==================
function drawWinningLine(pattern) {
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 6;

  const start = pattern[0];
  const end = pattern[2];

  const startX = (start % 3) * 100 + 50;
  const startY = Math.floor(start / 3) * 100 + 50;
  const endX = (end % 3) * 100 + 50;
  const endY = Math.floor(end / 3) * 100 + 50;

  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.lineTo(endX, endY);
  ctx.stroke();
}

// ================== RESET GAME ==================
function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = "X";
  gameOver = false;

  ctx.clearRect(0, 0, 300, 300);
  drawGrid();

  statusText.innerText = "Player X Turn";
  statusText.style.color = "#38bdf8";
}

// ================== CLICK HANDLER ==================
canvas.addEventListener("mousedown", (e) => {

  // 🎵 Start background music on first interaction
  if (!musicStarted && !isMuted) {
    bgMusic.play().catch(() => {});
    musicStarted = true;
  }

  if (gameOver) return;

  const cellX = Math.floor(e.offsetX / 100);
  const cellY = Math.floor(e.offsetY / 100);
  const index = cellY * 3 + cellX;

  if (board[index] !== null) return;

  board[index] = currentPlayer;
  drawSymbol(currentPlayer, cellX, cellY);

  // 🔊 Click sound
  if (!isMuted) {
    clickSound.currentTime = 0;
    clickSound.play();
  }

  // 🏆 Win check
  const winPattern = checkWin(currentPlayer);
  if (winPattern) {
    gameOver = true;
    drawWinningLine(winPattern);

    // 🎉 Win sound
    if (!isMuted) {
      winSound.play();
    }

    statusText.innerText = `${currentPlayer} Wins 🎉`;
    statusText.style.color = "#facc15";
    return;
  }

  // Switch turn
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.innerText = `Player ${currentPlayer} Turn`;
});

// ================== MUTE / UNMUTE BUTTON ==================
muteBtn.addEventListener("click", () => {
  isMuted = !isMuted;

  if (isMuted) {
    bgMusic.pause();
    clickSound.muted = true;
    winSound.muted = true;
    muteBtn.innerText = "🔇 Sound Off";
  } else {
    clickSound.muted = false;
    winSound.muted = false;
    muteBtn.innerText = "🔊 Sound On";

    if (musicStarted) {
      bgMusic.play().catch(() => {});
    }
  }
});

// ================== RESTART BUTTON ==================
restartBtn.addEventListener("click", resetGame);

// ================== INIT ==================
drawGrid();
