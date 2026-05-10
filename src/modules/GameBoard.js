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

  placeShip(shipName, row, col) {
    const ship = this.ships[shipName];

    if (!ship) throw new TypeError(`"${shipName}" is not a valid ship!`);
    if (row > 9 || row < 0 || col + ship.length > 9 || row < 0)
      throw new RangeError("Row and/or column out of range!");

    for (let i = col; i < col + ship.length; i++) {
      this.board[row][i] = shipName;
    }
  }
}
