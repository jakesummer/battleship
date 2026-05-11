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
    console.log(playerBoardDiv);
    playerBoard.board.forEach((row) => {
      row.forEach((col) => {
        playerBoardDiv.appendChild(newGrid(row, col));
      });
    });
  };

  const renderEnemyBoard = () => {
    enemyBoard.board.forEach((row) => {
      row.forEach((col) => {
        enemyBoardDiv.appendChild(newGrid(row, col));
      });
    });
  };

  return { renderPlayerBoard, renderEnemyBoard };
})();
