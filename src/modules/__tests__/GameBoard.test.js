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
    expect(gameBoard.board[1][col]).toBe("carrier"),
  );
});

test("placeShip('cruiser', 5, 3, 'y') places the cruiser at row 5, column 3 on the y axis", () => {
  gameBoard.placeShip("cruiser", 5, 3, "y");
  [5, 6, 7].forEach((row) => expect(gameBoard.board[row][3]).toBe("cruiser"));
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
  expect(() => gameBoard.placeShip("carrier", 7, 0, "y")).toThrow(RangeError);
});
