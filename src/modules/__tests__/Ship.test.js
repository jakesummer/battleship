import Ship from "../Ship";

let ship;

beforeEach(() => {
  ship = new Ship("Test Ship", 1);
});

test("shipName is 'Test Ship'", () => {
  expect(ship.shipName).toBe("Test Ship");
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
