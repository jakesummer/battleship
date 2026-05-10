import GameBoard from "./GameBoard.js";

export default class Player {
  gameBoard = new GameBoard();
  type;

  constructor(type) {
    this.type = type;
  }
}
