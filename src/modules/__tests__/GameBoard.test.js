import GameBoard from "../GameBoard";

const gameBoard = new GameBoard();

test("board is a 10x10 grid with all values initially set to 'null'", () => {
  expect(gameBoard.board.length).toBe(10);
  gameBoard.board.forEach((row) => {
    expect(row.length).toBe(10);
    row.forEach((val) => expect(val).toBeNull());
  });
});

test("placeShip('carrier', 1, 4, 'x') places the carrier at row 1, column 4 on the x axis", () => {
  gameBoard.placeShip("carrier", 1, 4, "x");
  [4, 5, 6, 7, 8].forEach((col) =>
    expect(gameBoard.board[1][col].shipName).toBe("carrier"),
  );
});

test("placeShip('cruiser', 5, 3, 'y') places the cruiser at row 5, column 3 on the y axis", () => {
  gameBoard.placeShip("cruiser", 5, 3, "y");
  [5, 6, 7].forEach((row) =>
    expect(gameBoard.board[row][3].shipName).toBe("cruiser"),
  );
});

test("placeShip throws error from invalid ship name", () => {
  expect(() => gameBoard.placeShip("carier", 1, 4, "x")).toThrow(TypeError);
});

test("placeShip throws error from invalid row/column", () => {
  expect(() => gameBoard.placeShip("carrier", 10, 4, "x")).toThrow(RangeError);
  expect(() => gameBoard.placeShip("carrier", 4, 10, "y")).toThrow(RangeError);
});

test("placeShip throws error from column going out of bounds from ship length", () => {
  expect(() => gameBoard.placeShip("carrier", 0, 7, "x")).toThrow(RangeError);
  [7, 8, 9].forEach((val) => expect(gameBoard.board[0][val]).toBeNull());
});

test("placeShip throws error from placing ship on other ship", () => {
  expect(() => gameBoard.placeShip("carrier", 1, 4, "x")).toThrow(Error);
});

test("receiveAttack handles sinking ship", () => {
  [4, 5, 6, 7, 8].forEach((col) => gameBoard.receiveAttack(1, col));
  expect(gameBoard.ships.carrier.isSunk()).toBe(true);
  expect(gameBoard.allShipsSunk()).toBe(false);
});

test("sunkShips contains correct info", () => {
  const tempGB = new GameBoard();
  tempGB.placeShip("carrier", 1, 4, "x");
  [4, 5, 6, 7, 8].forEach((col) => tempGB.receiveAttack(1, col));
  expect(tempGB.sunkShips[0]).toEqual({
    shipName: "carrier",
    coords: ["1,4", "1,5", "1,6", "1,7", "1,8"],
    axis: "x",
  });
});

test("receiveAttack records missed shot", () => {
  gameBoard.receiveAttack(8, 6);
  expect(gameBoard.missedShots[0]).toEqual("8,6");
});

test("receive attack returns null from attack that has already been made", () => {
  expect(gameBoard.receiveAttack(8, 6)).toBeNull;
});

test("allShipsSunk returns true when all ships are sunk", () => {
  const tempGB = new GameBoard();
  const shipNames = Object.keys(tempGB.ships);
  shipNames.forEach((shipName, idx) => {
    tempGB.placeShip(shipName, idx, 0, "x");
  });

  shipNames.forEach((shipName, rowIdx) => {
    const ship = tempGB.ships[shipName];
    for (let colIdx = 0; colIdx < ship.length; colIdx++) {
      tempGB.receiveAttack(rowIdx, colIdx);
    }
  });
  expect(tempGB.allShipsSunk()).toBe(true);
});
