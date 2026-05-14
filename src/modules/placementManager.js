import gameManager from "./gameManager.js";
import displayManager from "./displayManager.js";

export default (function placementManager() {
  const placementBoard = document.getElementById("placement-board");
  const humanBoard = gameManager.humanBoard;

  const init = () => {
    renderBoard();

    placementBoard.addEventListener("mouseover", (e) => {
      const grid = e.target;
      if (!grid.classList.contains("grid")) return;
      addHoverStyle(grid);
      grid.addEventListener("mouseleave", () => removeHoverStyle());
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
      const coords = humanBoard.verifyCoordinates(row, col, "carrier", "x");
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

  return { init };
})();
