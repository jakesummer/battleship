import Ship from "./Ship.js";

export default class GameBoard {
  board = Array.from({ length: 10 }, () => new Array(10).fill(null));

  ships = {
    carrier: new Ship("carrier", 5),
    battleship: new Ship("battleship", 4),
    cruiser: new Ship("cruiser", 3),
    submarine: new Ship("submarine", 3),
    destroyer: new Ship("destroyer", 2),
  };

  placedShips = [];
  sunkShips = [];

  hits = [];
  missedShots = [];

  placeShip(shipName, row, col, axis) {
    const ship = this.ships[shipName];

    if (!ship) throw new TypeError(`"${shipName}" is not a valid ship!`);
    this.verifyCoordinates(row, col, shipName, axis);

    const rowStep = axis === "y" ? 1 : 0;
    const colStep = axis === "x" ? 1 : 0;

    for (let i = 0; i < ship.length; i++) {
      const currRow = row + i * rowStep;
      const currCol = col + i * colStep;
      this.board[currRow][currCol] = { shipName, axis };
    }

    this.placedShips.push(shipName);
  }

  receiveAttack(row, col) {
    this.verifyCoordinates();
    if (
      this.missedShots.includes(this.#coords(row, col)) ||
      this.hits.includes(this.#coords(row, col))
    )
      return null;

    const shipName = this.board[row][col]?.shipName;

    const targetArray = shipName ? this.hits : this.missedShots;
    targetArray.push(this.#coords(row, col));

    if (shipName) {
      const ship = this.ships[shipName];

      ship.hit();
      let sunk = false;

      if (ship.isSunk()) {
        sunk = true;
        const coords = this.#getCoordsOfShip(shipName);
        this.sunkShips.push({
          shipName,
          coords,
          axis: this.board[row][col].axis,
        });
      }
      return { hit: true, sunk, shipName };
    }
    return { hit: false, sunk: false };
  }

  allShipsSunk() {
    if (this.placedShips.length === this.sunkShips.length) return true;
    return false;
  }

  verifyCoordinates(row, col, shipName = null, axis = null) {
    if (row > 9 || row < 0 || col > 9 || col < 0)
      throw new RangeError("Invalid Row / Column!");

    if (shipName) {
      const requiredCoords = [];

      const ship = this.ships[shipName];
      const rowStep = axis === "y" ? 1 : 0;
      const colStep = axis === "x" ? 1 : 0;

      for (let i = 0; i < ship.length; i++) {
        const currRow = row + i * rowStep;
        const currCol = col + i * colStep;

        if (currRow > 9 || currCol > 9)
          throw new RangeError("Ship placement out of range!");

        if (this.board[currRow][currCol])
          throw new Error(`Ship already placed at [${currRow},${currCol}]`);

        requiredCoords.push([currRow, currCol]);
      }
      return requiredCoords;
    }
  }

  clearBoard() {
    this.board = Array.from({ length: 10 }, () => new Array(10).fill(null));
    this.placedShips = [];
    this.sunkShips = [];
    this.hits = [];
    this.missedShots = [];
    for (const ship of Object.values(this.ships)) ship.hits = 0;
  }

  #coords(row, col) {
    return `${row},${col}`;
  }

  #getCoordsOfShip(shipName) {
    const coords = [];
    this.board.forEach((row, rowIdx) => {
      row.forEach((col, colIdx) => {
        if (col?.shipName === shipName)
          coords.push(this.#coords(rowIdx, colIdx));
      });
    });
    return coords;
  }
}
