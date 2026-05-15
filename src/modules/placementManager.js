import gameManager from "./gameManager.js";
import displayManager from "./displayManager.js";

export default (function placementManager() {
  const placementScreen = document.getElementById("placement-screen");
  const gameScreen = document.getElementById("game-screen");
  const placementBoard = document.getElementById("placement-board");
  const rotateBtn = document.getElementById("rotate-btn");
  const shipSelector = document.getElementById("ship-selector");
  const shipSelectorHeading = document.querySelector(".ship-selector-heading");
  const startBtn = document.getElementById("start-btn");
  const randomPlacementBtn = document.getElementById("random-placement-btn");

  const humanBoard = gameManager.humanBoard;

  const numOfShipsToPlace = Object.keys(humanBoard.ships).length;
  let hoveredGrid;
  let currAxis = "x";
  let currShip = "carrier";

  const init = () => {
    loadDisplay();

    placementBoard.addEventListener("mouseover", (e) => {
      const grid = e.target.closest(".grid");
      if (!grid || grid === hoveredGrid || currShip === null) return;
      hoveredGrid = grid;
      addHoverStyle(grid);
      grid.addEventListener(
        "mouseleave",
        () => {
          hoveredGrid = null;
          removeHoverStyle();
        },
        { once: true },
      );
    });

    placementBoard.addEventListener("click", (e) => {
      const grid = e.target.closest(".grid");
      if (!grid) return;
      placeShip(grid);
    });

    shipSelector.addEventListener("click", (e) => {
      const btn = e.target.closest(".ship-selector-btn:not(.placed)");
      if (!btn) return;
      changeShip(btn.dataset.ship);
    });

    rotateBtn.addEventListener("click", () => {
      currAxis = currAxis === "x" ? "y" : "x";
    });

    startBtn.addEventListener("click", () => startGame());

    randomPlacementBtn.addEventListener("click", () => {
      humanBoard.clearBoard();
      placeRandomShips(humanBoard);
      startGame();
    });
  };

  const startGame = () => {
    placeRandomShips(gameManager.enemyBoard);
    gameManager.resetCurrentPlayer();
    displayManager.init();
    placementScreen.classList.add("hidden-screen");
    gameScreen.classList.remove("hidden-screen");
  };

  const loadDisplay = () => {
    displayManager.clearChildren(placementBoard);
    displayManager.clearChildren(shipSelector, [shipSelectorHeading]);
    currShip = "carrier";
    renderBoard();
    renderShipSelector();
    gameScreen.classList.add("hidden-screen");
    placementScreen.classList.remove("hidden-screen");
  };

  const renderBoard = () => {
    humanBoard.board.forEach((row, rowIdx) => {
      row.forEach((col, colIdx) => {
        placementBoard.appendChild(
          displayManager.newGrid(
            rowIdx,
            colIdx,
            humanBoard.board[rowIdx][colIdx],
          ),
        );
      });
    });
  };

  const renderShipSelector = () => {
    Object.values(humanBoard.ships).forEach((ship) => {
      const shipName = ship.shipName;

      const btn = document.createElement("button");
      btn.classList.add("ship-selector-btn");
      btn.dataset.ship = shipName;
      currShip === shipName ? btn.classList.add("selected") : "";

      const nameText = document.createElement("p");
      nameText.classList.add("ship-name");
      nameText.textContent = shipName;

      const lengthText = document.createElement("p");
      lengthText.classList.add("ship-length");
      lengthText.textContent = `Size: ${ship.length}`;

      const shipDisplay = document.createElement("div");
      shipDisplay.classList.add("ship-selector-display");
      for (let i = 0; i < ship.length; i++) {
        const divider = document.createElement("div");
        shipDisplay.appendChild(divider);
      }

      btn.appendChild(nameText);
      btn.appendChild(lengthText);
      btn.appendChild(shipDisplay);

      shipSelector.appendChild(btn);
    });
  };

  const getShipSelectorBtn = (shipName) => {
    return document.querySelector(
      `.ship-selector-btn[data-ship="${shipName}"]`,
    );
  };

  const getSelectedShipSelectorBtn = () => {
    return document.querySelector(".ship-selector-btn.selected");
  };

  const addHoverStyle = (grid) => {
    const row = Number(grid.dataset.row);
    const col = Number(grid.dataset.col);

    try {
      const coords = humanBoard.verifyCoordinates(row, col, currShip, currAxis);
      coords.forEach(([currRow, currCol]) => {
        const nextGrid = placementBoard.querySelector(
          `.grid[data-row="${currRow}"][data-col="${currCol}"]`,
        );
        nextGrid.classList.add("valid-placement");
      });
    } catch {
      grid.classList.add("invalid-placement");
    }
  };

  const removeHoverStyle = () => {
    const styledGrids = document.querySelectorAll(
      ".valid-placement, .invalid-placement",
    );
    styledGrids.forEach((grid) => {
      grid.classList.remove("valid-placement");
      grid.classList.remove("invalid-placement");
    });
  };

  const placeShip = (grid) => {
    const row = Number(grid.dataset.row);
    const col = Number(grid.dataset.col);

    try {
      humanBoard.placeShip(currShip, row, col, currAxis);
    } catch {
      return;
    }
    const grids = document.querySelectorAll(".valid-placement");
    grids.forEach((grid) => {
      grid.classList.remove("valid-placement");
      const ship = displayManager.newShipDiv(currAxis);
      grid.appendChild(ship);
    });

    const selectedShip = getShipSelectorBtn(currShip);
    selectedShip.classList.add("placed");
    selectedShip.querySelector(".ship-length").textContent = "Deployed";

    if (humanBoard.placedShips.length != numOfShipsToPlace) {
      for (const shipName in humanBoard.ships) {
        const shipSelectorBtn = getShipSelectorBtn(shipName);
        if (!shipSelectorBtn.matches(".selected, .placed")) {
          changeShip(shipName);
          return;
        }
      }
    } else {
      currShip = null;
      getSelectedShipSelectorBtn().classList.remove("selected");
      startBtn.disabled = false;
    }
  };

  const changeShip = (shipName) => {
    getSelectedShipSelectorBtn().classList.remove("selected");

    getShipSelectorBtn(shipName).classList.add("selected");

    currShip = shipName;
  };

  const placeRandomShips = (board) => {
    for (const shipName in board.ships) {
      let success = false;
      while (!success) {
        try {
          const row = gameManager.getRandomGridCoords();
          const col = gameManager.getRandomGridCoords();
          const axis = Math.round(Math.random()) === 0 ? "x" : "y";
          board.placeShip(shipName, row, col, axis);
          success = true;
        } catch {
          success = false;
        }
      }
    }
  };

  return { init, loadDisplay };
})();
