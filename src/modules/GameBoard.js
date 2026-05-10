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

  placeShip(shipName, row, col, axis) {
    const ship = this.ships[shipName];

    if (!ship) throw new TypeError(`"${shipName}" is not a valid ship!`);
    if (row > 9 || row < 0 || col > 9 || row < 0)
      throw new RangeError("Coordinates out of range!");

    const rowStep = axis === "y" ? 1 : 0;
    const colStep = axis === "x" ? 1 : 0;

    for (let i = 0; i < ship.length; i++) {
      const currRow = row + i * rowStep;
      const currCol = col + i * colStep;

      if (currRow > 9 || currCol > 9)
        throw new RangeError("Ship placement out of range!");

      this.board[currRow][currCol] = shipName;
    }
  }
}
