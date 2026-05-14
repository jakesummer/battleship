import gameManager from "./gameManager.js";
import displayManager from "./displayManager.js";

export default (function placementManager() {
  const placementBoard = document.getElementById("placement-board");
  const rotateBtn = document.getElementById("rotate-btn");

  const humanBoard = gameManager.humanBoard;

  let hoveredGrid;
  let currAxis = "x";

  const init = () => {
    renderBoard();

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

  const addHoverStyle = (grid) => {
    const row = Number(grid.dataset.row);
    const col = Number(grid.dataset.col);

    try {
      const coords = humanBoard.verifyCoordinates(
        row,
        col,
        "carrier",
        currAxis,
      );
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
      humanBoard.placeShip("carrier", row, col, currAxis);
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
