const ROWS = 6;
const COLS = 7;
let board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
let currentPlayer = "red";

const boardDiv = document.getElementById("board");
const statusDiv = document.getElementById("status");
const resetBtn = document.getElementById("reset");

// Create board cells
function createBoard() {
  boardDiv.innerHTML = "";
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cell = document.createElement("div");
      cell.classList.add("cell", "empty");
      cell.dataset.row = r;
      cell.dataset.col = c;
      cell.addEventListener("click", () => dropDisc(c));
      if (board[r][c]) {
        const disc = document.createElement("div");
        disc.classList.add(board[r][c]);
        cell.appendChild(disc);
      }
      boardDiv.appendChild(cell);
    }
  }
}

// Drop disc into column
function dropDisc(col) {
  for (let r = ROWS - 1; r >= 0; r--) {
    if (!board[r][col]) {
      board[r][col] = currentPlayer;
      if (checkWin(r, col)) {
        statusDiv.textContent = `Player ${capitalize(currentPlayer)} wins!`;
        disableBoard();
      } else {
        currentPlayer = currentPlayer === "red" ? "yellow" : "red";
        statusDiv.textContent = `Player ${capitalize(currentPlayer)}'s turn`;
      }
      createBoard();
      return;
    }
  }
}

// Check win condition
function checkWin(row, col) {
  const directions = [
    [[0,1],[0,-1]],   // horizontal
    [[1,0],[-1,0]],   // vertical
    [[1,1],[-1,-1]],  // diagonal down-right
    [[1,-1],[-1,1]]   // diagonal down-left
  ];
  for (let dir of directions) {
    let count = 1;
    for (let [dr, dc] of dir) {
      let r = row + dr, c = col + dc;
      while (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === currentPlayer) {
        count++;
        r += dr; c += dc;
      }
    }
    if (count >= 4) return true;
  }
  return false;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function disableBoard() {
  boardDiv.querySelectorAll(".cell").forEach(cell => cell.style.pointerEvents = "none");
}

function resetGame() {
  board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  currentPlayer = "red";
  statusDiv.textContent = "Player Red's turn";
  createBoard();
}

resetBtn.addEventListener("click", resetGame);

createBoard();