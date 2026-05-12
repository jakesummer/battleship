import Player from "./Player.js";

export default (function gameManager() {
  const human = new Player("human");
  const humanBoard = human.gameBoard;
  const enemy = new Player("enemy");
  const enemyBoard = enemy.gameBoard;

  let currentPlayer = human;

  const getRandomGridCoords = () => {
    return Math.floor(Math.random() * (9 - 0 + 1)) + 0;
  };

  const changeCurrentPlayer = () => {
    currentPlayer = currentPlayer === human ? enemy : human;
  };

  const humanTurn = (row, col) => {
    if (currentPlayer !== human) return null;

    const result = enemyBoard.receiveAttack(row, col);
    if (result === null) return null;

    changeCurrentPlayer();

    return result;
  };

  const enemyTurn = async () => {
    if (currentPlayer !== enemy) return null;

    const timeout = (Math.random() * (2.5 - 0.5) + 0.5) * 1000;
    await new Promise((res) => setTimeout(res, timeout));

    let row, col, result;
    do {
      row = getRandomGridCoords();
      col = getRandomGridCoords();
      result = humanBoard.receiveAttack(row, col);
    } while (result === null);

    changeCurrentPlayer();
    return { result, row, col };
  };

  return {
    humanTurn,
    enemyTurn,
    currentPlayer,
    humanBoard,
    enemyBoard,
  };
})();
