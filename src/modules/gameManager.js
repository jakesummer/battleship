import Player from "./Player.js";

export default (function gameManager() {
  const player = new Player("player");
  const playerBoard = player.gameBoard;
  const enemy = new Player("enemy");
  const enemyBoard = enemy.gameBoard;

  const currentPlayer = player;

  const getCurrentPlayer = () => {
    return currentPlayer === player ? "player" : "enemy";
  };

  return { getCurrentPlayer, playerBoard, enemyBoard };
})();
