import Ship from "./Ship.js";

export default class GameBoard {
  board = Array.from({ length: 10 }, () => new Array(10).fill(null));

  ships = {
    carrier: new Ship(5),
    battleship: new Ship(4),
    cruiser: new Ship(3),
    submarine: new Ship(3),
    destroyer: new Ship(2),
  };

  #sunkShips = [];

  hits = [];
  missedShots = [];

  placeShip(shipName, row, col, axis) {
    const ship = this.ships[shipName];

    if (!ship) throw new TypeError(`"${shipName}" is not a valid ship!`);
    this.#verifyCoordinates(row, col);

    const rowStep = axis === "y" ? 1 : 0;
    const colStep = axis === "x" ? 1 : 0;

    for (let i = 0; i < ship.length; i++) {
      const currRow = row + i * rowStep;
      const currCol = col + i * colStep;

      if (currRow > 9 || currCol > 9)
        throw new RangeError("Ship placement out of range!");

      this.board[currRow][currCol] = { shipName, axis };
    }
  }

  // Return true if attack hit ship, false if attack was missed
  receiveAttack(row, col) {
    this.#verifyCoordinates(row, col);

    const shipName = this.board[row][col]?.shipName;

    const targetArray = shipName ? this.hits : this.missedShots;
    targetArray.push(`${row},${col}`);

    if (shipName) {
      const ship = this.ships[shipName];

      ship.hit();
      if (ship.isSunk()) this.#sunkShips.push(shipName);
      return true;
    } else {
      return false;
    }
  }

  allShipsSunk() {
    if (Object.keys(this.ships).length === this.#sunkShips.length) return true;
    return false;
  }

  #verifyCoordinates(row, col) {
    if (row > 9 || row < 0 || col > 9 || row < 0)
      throw new RangeError("Coordinates out of range!");
  }
}
