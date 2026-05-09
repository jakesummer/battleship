import Ship from "./Ship";

export default class GameBoard {
  board = Array.from({ length: 10 }, () => new Array(10).fill(null));

  ships = {
    carrier: new Ship(5),
    battleship: new Ship(4),
    cruiser: new Ship(3),
    submarine: new Ship(3),
    destroyer: new Ship(2),
  };
}
