const pieces = {
  r: "♜", n: "♞", b: "♝", q: "♛", k: "♚", p: "♟",
  R: "♖", N: "♘", B: "♗", Q: "♕", K: "♔", P: "♙"
};

let board, selected = null, turn = "white";

function initBoard() {
  board = [
    ["r","n","b","q","k","b","n","r"],
    ["p","p","p","p","p","p","p","p"],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["P","P","P","P","P","P","P","P"],
    ["R","N","B","Q","K","B","N","R"]
  ];
}

function drawBoard() {
  const boardDiv = document.getElementById("board");
  boardDiv.innerHTML = "";

  board.forEach((row, y) => {
    row.forEach((cell, x) => {
      const square = document.createElement("div");
      square.className = "square " + ((x + y) % 2 === 0 ? "white" : "black");
      square.textContent = pieces[cell] || "";
      square.onclick = () => handleClick(x, y);

      if (selected && selected.x === x && selected.y === y) {
        square.classList.add("selected");
      }

      boardDiv.appendChild(square);
    });
  });

  document.getElementById("status").textContent = "Turno: " + turn;
}

function handleClick(x, y) {
  if (!selected) {
    const piece = board[y][x];
    if (piece && isTurn(piece)) {
      selected = {x, y};
    }
  } else {
    movePiece(selected.x, selected.y, x, y);
    selected = null;
    turn = turn === "white" ? "black" : "white";
  }
  drawBoard();
}

function isTurn(piece) {
  return (turn === "white" && piece === piece.toUpperCase()) ||
         (turn === "black" && piece === piece.toLowerCase());
}

function movePiece(x1, y1, x2, y2) {
  board[y2][x2] = board[y1][x1];
  board[y1][x1] = "";
}

function resetGame() {
  initBoard();
  selected = null;
  turn = "white";
  drawBoard();
}

initBoard();
drawBoard();