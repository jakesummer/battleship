import Player from "./Player.js";

export default (function gameManager() {
  const player = new Player("player");
  const playerBoard = player.gameBoard;
  const enemy = new Player("enemy");
  const enemyBoard = enemy.gameBoard;

  let currentPlayer = player;

  const getRandomGridCoords = () => {
    return Math.floor(Math.random() * (9 - 0 + 1)) + 0;
  };

  const getCurrentPlayer = () => {
    return currentPlayer === player ? "player" : "enemy";
  };

  const changeCurrentPlayer = () => {
    currentPlayer = getCurrentPlayer() === "player" ? enemy : player;
  };

  const playerTurn = (row, col) => {
    if (getCurrentPlayer() !== "player") return null;

    const result = enemyBoard.receiveAttack(row, col);
    if (result === null) return null;

    changeCurrentPlayer();

    return result;
  };

  const enemyTurn = async () => {
    if (getCurrentPlayer() !== "enemy") return null;

    const timeout = (Math.random() * (2.5 - 0.5) + 0.5) * 1000;
    await new Promise((res) => setTimeout(res, timeout));

    let row, col, result;
    do {
      row = getRandomGridCoords();
      col = getRandomGridCoords();
      result = playerBoard.receiveAttack(row, col);
    } while (result === null);

    changeCurrentPlayer();
    return { result, row, col };
  };

  return {
    getCurrentPlayer,
    playerTurn,
    enemyTurn,
    playerBoard,
    enemyBoard,
  };
})();
