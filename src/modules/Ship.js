export default class Ship {
  shipName;
  length;
  hits = 0;

  constructor(shipName, length) {
    this.shipName = shipName;
    this.length = length;
  }

  hit() {
    this.hits++;
  }

  isSunk() {
    return this.length === this.hits;
  }
}
