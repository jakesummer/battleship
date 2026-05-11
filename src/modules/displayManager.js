import gameManger from "./gameManager.js";

export default (function displayManager() {
  // DOM elements
  const playerBoardDiv = document.querySelector(
    "#player-game-board .game-board",
  );
  const enemyBoardDiv = document.querySelector("#enemy-game-board .game-board");

  const playerBoard = gameManger.playerBoard;
  const enemyBoard = gameManger.enemyBoard;

  // Temp code for pre determined coordinates of ships
  playerBoard.placeShip("carrier", 0, 0, "x");
  playerBoard.placeShip("battleship", 5, 5, "y");

  const newGrid = (row, col, val = null) => {
    const grid = document.createElement("div");
    grid.classList.add("grid");
    grid.dataset.row = row;
    grid.dataset.col = col;

    if (val !== null) {
      const ship = document.createElement("div");
      ship.classList.add("ship");
      ship.classList.add(val.axis);
      grid.appendChild(ship);
    }

    return grid;
  };

  const renderPlayerBoard = () => {
    playerBoard.board.forEach((row, rowIdx) => {
      row.forEach((col, colIdx) => {
        playerBoardDiv.appendChild(
          newGrid(rowIdx, colIdx, playerBoard.board[rowIdx][colIdx]),
        );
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
