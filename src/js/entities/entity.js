class Entity {
  #x;
  #y;

  layer = 0;
  getImage = () => images[this.constructor.name]
  constructor(x, y) {
    this.#x = x;
    this.#y = y;
  }

  getX = () => this.#x;
  getY = () => this.#y;
  setX = (x) => this.#x = x;
  setY = (y) => this.#y = y;
  moveX = (x) => this.setX(this.#x + x);
  moveY = (y) => this.setY(this.#y + y);

  draw = () => {
    ctx.fillStyle = 'black'
    ctx.drawImage(this.getImage(), this.getX() * FACTOR, this.getY() * FACTOR, FACTOR, FACTOR);
  }
}