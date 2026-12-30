class Box extends Entity {
  layer = 1;
  #face = '';

  setFace = (face) => {
    this.#face = face;
  }

  getFace = () => this.#face;

  moveTo = (x, y) => {
    let ents = getEntitiesInCell(x, y);
    if (ents.filter(i => i instanceof Box || i instanceof Door).length > 0) {
      this.setFace('')
      return
    }
    ents.filter(i => i.collect).forEach(deleteEntity);
    this.setX(x);
    this.setY(y);
  }

  update = () => {
    let x = this.getX();
    let y = this.getY();
    switch(this.#face) {
      case 'w':
      case 'ArrowUp':
        y--;
        break;
      case 'a':
      case 'ArrowLeft':
        x--;
        break;
      case 's':
      case 'ArrowDown':
        y++;
        break;
      case 'd':
      case 'ArrowRight':
        x++;
        break;
    }
    if (inTable(x, y)) {
      this.moveTo(x,y)
    }
  }
}