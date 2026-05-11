import gameManger from "./gameManager.js";

export default (function displayManager() {
  // DOM elements
  const playerBoardDiv = document.querySelector(
    "#player-game-board .game-board",
  );
  const enemyBoardDiv = document.querySelector("#enemy-game-board .game-board");

  const playerBoard = gameManger.playerBoard;
  const enemyBoard = gameManger.enemyBoard;

  const newGrid = (row, col) => {
    const grid = document.createElement("div");
    grid.classList.add("grid");
    grid.dataset.row = row;
    grid.dataset.col = col;

    return grid;
  };

  const renderPlayerBoard = () => {
    playerBoard.board.forEach((row, rowIdx) => {
      row.forEach((col, colIdx) => {
        playerBoardDiv.appendChild(newGrid(rowIdx, colIdx));
      });
    });
  };

  const renderEnemyBoard = () => {
    enemyBoard.board.forEach((row, rowIdx) => {
      row.forEach((col, colIdx) => {
        enemyBoardDiv.appendChild(newGrid(rowIdx, colIdx));
      });
    });
  };

  return { renderPlayerBoard, renderEnemyBoard };
})();
