class Position {
  /**@type {number} */
  #x;
  /**@type {number} */
  #y;
  constructor(x, y) {
    this.set(x, y);
  }

  static of = (x, y) => new Position(x, y);

  getX = () => this.#x;
  getY = () => this.#y;
  
  /**
   * @param {Position} position 
   */
  move = position => {
    this.#x += position.#x;
    this.#y += position.#y;
  }

  /**
   * @param {Position} position
   */
  getPositionAfterMove = position => {
    return Position.of(this.#x + position.#x, this.#y + position.#y);
  }

  set = (x, y) => {
    this.#x = x;
    this.#y = y;
  }

  /**
   * @param {number} scale
   */
  multiply = (scale) => Position.of(this.#x * scale, this.#y * scale);

  /**
   * @param {Position} position 
   */
  equals = (position) => this.#x === position.#x && this.#y === position.#y;
}
