import gameManager from "./gameManager.js";
import displayManager from "./displayManager.js";

export default (function placementManager() {
  const placementBoard = document.getElementById("placement-board");
  const humanBoard = gameManager.humanBoard;

  const init = () => {
    renderBoard();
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

  return { init };
})();
