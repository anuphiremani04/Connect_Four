const ROWS = 6, COLS = 7;
let board = [];
let currentPlayer = 'red';
let gameOver = false;

const boardDiv = document.getElementById('board');
const messageDiv = document.getElementById('message');
const restartBtn = document.getElementById('restart');

function createBoard() {
  board = [];
  boardDiv.innerHTML = '';
  for (let r = 0; r < ROWS; r++) {
    board[r] = [];
    for (let c = 0; c < COLS; c++) {
      board[r][c] = '';
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.row = r;
      cell.dataset.col = c;
      cell.addEventListener('click', handleCellClick);
      boardDiv.appendChild(cell);
    }
  }
}

function handleCellClick(e) {
  if (gameOver) return;
  const col = +e.target.dataset.col;
  for (let row = ROWS - 1; row >= 0; row--) {
    if (!board[row][col]) {
      board[row][col] = currentPlayer;
      updateCell(row, col, currentPlayer);
      if (checkWin(row, col, currentPlayer)) {
        messageDiv.textContent = (currentPlayer === 'red' ? 'Player 1 (Red)' : 'Player 2 (Yellow)') + ' wins!';
        gameOver = true;
      } else if (isBoardFull()) {
        messageDiv.textContent = "It's a draw!";
        gameOver = true;
      } else {
        currentPlayer = currentPlayer === 'red' ? 'yellow' : 'red';
        messageDiv.textContent = (currentPlayer === 'red' ? "Player 1's turn (Red)" : "Player 2's turn (Yellow)");
      }
      break;
    }
  }
}

function updateCell(row, col, player) {
  const idx = row * COLS + col;
  const cell = boardDiv.children[idx];
  cell.className = 'cell ' + player;
}

function checkWin(row, col, player) {
  return (
    count(row, col, 0, 1, player) + count(row, col, 0, -1, player) > 2 ||
    count(row, col, 1, 0, player) + count(row, col, -1, 0, player) > 2 ||
    count(row, col, 1, 1, player) + count(row, col, -1, -1, player) > 2 ||
    count(row, col, 1, -1, player) + count(row, col, -1, 1, player) > 2
  );
}

function count(r, c, dr, dc, player) {
  let total = 0;
  for (let i = 1; i < 4; i++) {
    const nr = r + dr * i, nc = c + dc * i;
    if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) break;
    if (board[nr][nc] === player) total++;
    else break;
  }
  return total;
}

function isBoardFull() {
  for (let c = 0; c < COLS; c++) {
    if (!board[0][c]) return false;
  }
  return true;
}

function restartGame() {
  createBoard();
  currentPlayer = 'red';
  gameOver = false;
  messageDiv.textContent = "Player 1's turn (Red)";
}

restartBtn.addEventListener('click', restartGame);

createBoard();
messageDiv.textContent = "Player 1's turn (Red)";
