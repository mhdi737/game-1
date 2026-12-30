class Letter extends Entity {
  static MARGIN = .1;
  static WIDTH = 1 - this.MARGIN * 2;
  static RADII = 10;
  #letter;
  constructor(x, y, letter) {
    super(x, y);
    this.#letter = letter;
  }

  draw = () => {
    ctx.font = '50px Tahoma';
    ctx.fillStyle = 'lightgrey';
    ctx.roundRect(
      (this.getX() + Letter.MARGIN) * FACTOR,
      (this.getY() + Letter.MARGIN) * FACTOR,
      FACTOR * Letter.WIDTH,
      FACTOR * Letter.WIDTH,
      Letter.RADII
    );
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = 'black';
    ctx.textAlign = 'center';
    ctx.fillText(this.#letter, (this.getX() + .5) * FACTOR, (this.getY() + .7) * FACTOR);
  }

  collect = () => {
    for (let b of topDiv.querySelectorAll('button')) {
      if (b.innerHTML === '') {
        b.innerHTML = this.#letter;
        deleteEntity(this);
        return;
      }
    }
  }
}