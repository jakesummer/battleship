import gameManager from "./gameManager.js";
import displayManager from "./displayManager.js";

export default (function placementManager() {
  const placementBoard = document.getElementById("placement-board");
  const rotateBtn = document.getElementById("rotate-btn");
  const shipSelector = document.getElementById("ship-selector");

  const humanBoard = gameManager.humanBoard;

  let hoveredGrid;
  let currAxis = "x";
  let currShip = "carrier";

  const init = () => {
    renderBoard();
    renderShipSelector();

    placementBoard.addEventListener("mouseover", (e) => {
      const grid = e.target.closest(".grid");
      if (!grid || grid === hoveredGrid) return;
      hoveredGrid = grid;
      addHoverStyle(grid);
      grid.addEventListener("mouseleave", () => removeHoverStyle());
    });

    placementBoard.addEventListener("click", (e) => {
      const grid = e.target.closest(".grid");
      if (!grid) return;
      placeShip(grid);
    });

    rotateBtn.addEventListener("click", () => {
      currAxis = currAxis === "x" ? "y" : "x";
    });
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
  };

  return { init };
})();
