import Player from "./Player.js";

export default (function gameManager() {
  const human = new Player("human");
  const humanBoard = human.gameBoard;
  const enemy = new Player("enemy");
  const enemyBoard = enemy.gameBoard;

  let currentPlayer = human;

  const resetCurrentPlayer = () => (currentPlayer = human);

  const getRandomGridCoords = () => {
    return Math.floor(Math.random() * (9 - 0 + 1)) + 0;
  };

  const changeCurrentPlayer = () => {
    currentPlayer = currentPlayer === human ? enemy : human;
  };

  const getCurrentPlayer = () => {
    return currentPlayer === human ? "human" : "enemy";
  };

  const humanTurn = (row, col) => {
    if (currentPlayer !== human) return null;

    const result = enemyBoard.receiveAttack(row, col);
    if (result === null) return null;

    return result;
  };

  const enemyTurn = async () => {
    if (currentPlayer !== enemy) return null;

    const ms = Math.floor(Math.random() * 500) + 500;
    await new Promise((res) => setTimeout(res, ms));

    let row, col, result;
    do {
      row = getRandomGridCoords();
      col = getRandomGridCoords();
      result = humanBoard.receiveAttack(row, col);
    } while (result === null);

    return { result, row, col };
  };

  return {
    resetCurrentPlayer,
    getRandomGridCoords,
    changeCurrentPlayer,
    getCurrentPlayer,
    humanTurn,
    enemyTurn,
    humanBoard,
    enemyBoard,
  };
})();
