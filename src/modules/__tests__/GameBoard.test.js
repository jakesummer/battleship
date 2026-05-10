import GameBoard from "../GameBoard";

const gameBoard = new GameBoard();

test("board is a 10x10 grid with all values initially set to 'null'", () => {
  expect(gameBoard.board.length).toBe(10);
  gameBoard.board.forEach((row) => {
    expect(row.length).toBe(10);
    row.forEach((val) => expect(val).toBeNull());
  });
});

test("placeShip('carrier', 1, 4) places the carrier at row 1, column 4", () => {
  gameBoard.placeShip("carrier", 1, 4);
  [4, 5, 6, 7, 8].forEach((col) =>
    expect(gameBoard.board[1][col]).toBe("carrier"),
  );
});

test("placeShip throws error from invalid ship name", () => {
  expect(() => gameBoard.placeShip("carier", 1, 4)).toThrow(TypeError);
});

test("placeShip throws error from invalid row/column", () => {
  expect(() => gameBoard.placeShip("carrier", 10, 4)).toThrow(RangeError);
  expect(() => gameBoard.placeShip("carrier", 4, 10)).toThrow(RangeError);
});

test("placeShip throws error from column going out of bounds from ship length", () => {
  expect(() => gameBoard.placeShip("carrier", 0, 7)).toThrow(RangeError);
});
