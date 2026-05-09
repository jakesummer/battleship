import Ship from "../Ship";

let ship;

beforeEach(() => {
  ship = new Ship(1);
});

test("hit() decreases hit count by 1", () => {
  ship.hit();
  expect(ship.hits).toBe(1);
});

test("isSunk() returns true when hit count === length", () => {
  ship.hit();
  expect(ship.isSunk()).toBe(true);
});

test("isSunk() returns false when hit count !== length", () => {
  expect(ship.isSunk()).toBe(false);
});
