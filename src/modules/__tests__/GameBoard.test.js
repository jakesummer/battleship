import GameBoard from "../GameBoard";

const gameBoard = new GameBoard();

test("board is a 10x10 grid with all values initially set to 'null'", () => {
  expect(gameBoard.board.length).toBe(10);
  gameBoard.board.forEach((row) => {
    expect(row.length).toBe(10);
    row.forEach((val) => expect(val).toBeNull());
  });
});
