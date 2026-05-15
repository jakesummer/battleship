import gameManger from "./gameManager.js";
import placementManager from "./placementManager.js";
import Typed from "typed.js";

export default (function displayManager() {
  // DOM elements
  const humanBoardDiv = document.querySelector("#human-game-board .game-board");
  const enemyBoardDiv = document.querySelector("#enemy-game-board .game-board");
  // End Dialog
  const endDialog = document.getElementById("end-dialog");
  const endText = document.getElementById("end-text");
  const playAgainBtn = document.getElementById("play-again-btn");

  const humanBoard = gameManger.humanBoard;
  const enemyBoard = gameManger.enemyBoard;

  let isGameOver = false;
  let typedStatus = null;

  const init = () => {
    renderHumanBoard();
    renderEnemyBoard();

    updateStatusText("Awaiting Attack...");

    let isProcessing = false;
    enemyBoardDiv.addEventListener("click", async (e) => {
      const grid = e.target;
      if (
        grid.matches(":not(.grid), .hit, .miss") ||
        isProcessing ||
        isGameOver
      )
        return;

      isProcessing = true;

      await updateStatusText("Attacking Enemy Waters...");
      const { row, col } = grid.dataset;
      const result = gameManger.humanTurn(row, col);

      if (result !== null) {
        if (result.sunk) {
          handleSunkShip(result);
          await updateStatusText(`Enemy ${result.shipName} sunk!`);
          checkGameOver();
        } else {
          await updateGrid(result, row, col);
        }

        gameManger.changeCurrentPlayer();
        await handleEnemyTurn();
      }

      isProcessing = false;
    });

    endDialog.addEventListener("cancel", (e) => e.preventDefault());

    playAgainBtn.addEventListener("click", () => {
      if (!isGameOver) return;
      humanBoard.clearBoard();
      enemyBoard.clearBoard();
      placementManager.loadDisplay();
      endDialog.close();
      isGameOver = false;
    });
  };

  const updateStatusText = (text) => {
    if (isGameOver) return;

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

  const updateGrid = async (result, row, col, axis = null) => {
    const player =
      gameManger.getCurrentPlayer() === "human" ? "enemy" : "human";
    const grid = document.querySelector(
      `#${player}-game-board [data-row="${row}"][data-col="${col}"]`,
    );

    if (result.sunk) {
      grid.classList.add("hit");
      grid.classList.add("sunk");
      if (player === "enemy") {
        const shipDiv = newShipDiv(axis);
        grid.appendChild(shipDiv);
      }
    } else {
      const status = result.hit ? "hit" : "miss";

      grid.classList.add(status);
      await updateStatusText(`${status}!`);
    }
  };

  const checkGameOver = () => {
    const player = gameManger.getCurrentPlayer();
    const board = player === "human" ? enemyBoard : humanBoard;
    if (board.allShipsSunk()) {
      isGameOver = true;

      endText.innerHTML =
        player === "human"
          ? '<svg id="end-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9"/> </svg> You Sunk All of The Enemies Ships!'
          : '<svg id="end-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>alert-rhombus-outline</title><path d="M12 2C11.5 2 11 2.19 10.59 2.59L2.59 10.59C1.8 11.37 1.8 12.63 2.59 13.41L10.59 21.41C11.37 22.2 12.63 22.2 13.41 21.41L21.41 13.41C22.2 12.63 22.2 11.37 21.41 10.59L13.41 2.59C13 2.19 12.5 2 12 2M12 4L20 12L12 20L4 12M11 7V13H13V7M11 15V17H13V15Z" /></svg> All of your ships have been sunk!';
      playAgainBtn.innerHTML = player === "human" ? "New Mission" : "Try Again";
      endDialog.className = player === "human" ? "win" : "lose";

      endDialog.showModal();
    }
  };

  const handleSunkShip = (result) => {
    const board =
      gameManger.getCurrentPlayer() === "human" ? enemyBoard : humanBoard;
    const sunkShipObj = board.sunkShips.find(
      (obj) => obj.shipName === result.shipName,
    );

    sunkShipObj.coords.forEach((coord) => {
      let [row, col] = coord.split(",").map(Number);
      updateGrid(result, row, col, sunkShipObj.axis);
    });
  };

  const handleEnemyTurn = async () => {
    if (isGameOver) return;

    await updateStatusText("Incoming Attack...");

    const { result, row, col } = await gameManger.enemyTurn();
    if (result.sunk) {
      handleSunkShip(result);
      await updateStatusText(`Your ${result.shipName} has sunk!`);
      checkGameOver();
    } else {
      await updateGrid(result, row, col);
    }

    gameManger.changeCurrentPlayer();
    updateStatusText("Awaiting Attack...");
  };

  const newGrid = (row, col, val = null) => {
    const grid = document.createElement("div");
    grid.classList.add("grid");
    grid.dataset.row = row;
    grid.dataset.col = col;

    if (val !== null) {
      const ship = newShipDiv(val.axis);
      grid.appendChild(ship);
    }

    return grid;
  };

  const newShipDiv = (axis) => {
    const shipDiv = document.createElement("div");
    shipDiv.classList.add("ship");
    shipDiv.classList.add(axis);
    return shipDiv;
  };

  const clearChildren = (parent, exclusionList = []) => {
    Array.from(parent.children).forEach((child) => {
      if (exclusionList.includes(child)) return;
      child.remove();
    });
  };

  const renderHumanBoard = () => {
    clearChildren(humanBoardDiv);
    humanBoard.board.forEach((row, rowIdx) => {
      row.forEach((col, colIdx) => {
        humanBoardDiv.appendChild(
          newGrid(rowIdx, colIdx, humanBoard.board[rowIdx][colIdx]),
        );
      });
    });
  };

  const renderEnemyBoard = () => {
    clearChildren(enemyBoardDiv);

    enemyBoard.board.forEach((row, rowIdx) => {
      row.forEach((col, colIdx) => {
        enemyBoardDiv.appendChild(newGrid(rowIdx, colIdx));
      });
    });
  };

  return { init, newGrid, newShipDiv, clearChildren };
})();
