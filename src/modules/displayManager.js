import gameManger from "./gameManager.js";
import Typed from "typed.js";

export default (function displayManager() {
  // DOM elements
  const humanBoardDiv = document.querySelector("#human-game-board .game-board");
  const enemyBoardDiv = document.querySelector("#enemy-game-board .game-board");

  const humanBoard = gameManger.humanBoard;
  const enemyBoard = gameManger.enemyBoard;

  // Temp code for pre determined coordinates of ships
  humanBoard.placeShip("carrier", 0, 0, "x");
  humanBoard.placeShip("battleship", 5, 5, "y");
  enemyBoard.placeShip("carrier", 0, 0, "x");
  enemyBoard.placeShip("battleship", 5, 5, "y");

  let typedStatus = null;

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

  const updateStatusText = (text) => {
    return new Promise((resolve) => {
      if (typedStatus) typedStatus.destroy();

      typedStatus = new Typed("#status-text", {
        strings: [`${text}`],
        typeSpeed: 20,
        showCursor: false,
        onComplete: () => setTimeout(resolve, 1000),
      });
    });
  };

  const updateGrid = async (player, result, row, col) => {
    const grid = document.querySelector(
      `#${player}-game-board [data-row="${row}"][data-col="${col}"]`,
    );

    const status = result.hit ? "hit" : "miss";

    grid.classList.add(status);
    await updateStatusText(`${status}!`);
  };

  const init = () => {
    updateStatusText("Awaiting Attack...");

    let isProcessing = false;
    enemyBoardDiv.addEventListener("click", async (e) => {
      if (!e.target.classList.contains("grid") || isProcessing) return;

      isProcessing = true;

      await updateStatusText("Attacking Enemy Waters...");
      const { row, col } = e.target.dataset;
      const result = gameManger.humanTurn(row, col);

      if (result !== null) {
        await updateGrid("enemy", result, row, col);
        await handleEnemyTurn();
      }

      isProcessing = false;
    });
  };

  const handleEnemyTurn = async () => {
    await updateStatusText("Incoming Attack...");
    const { result, row, col } = await gameManger.enemyTurn();
    await updateGrid("human", result, row, col);
    updateStatusText("Awaiting Attack...");
  };

  const renderHumanBoard = () => {
    humanBoard.board.forEach((row, rowIdx) => {
      row.forEach((col, colIdx) => {
        humanBoardDiv.appendChild(
          newGrid(rowIdx, colIdx, humanBoard.board[rowIdx][colIdx]),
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

  return { init, renderHumanBoard, renderEnemyBoard };
})();
