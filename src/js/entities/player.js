class Player extends Entity {
  layer = 1;
  #face = '';
  update = () => {
    if (this.#face === '') {
      for (let i of ['w', 'a', 's', 'd', 'ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft']) {
        if (isKeydown(i)) this.#face = i;
      }
    }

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
      let ents = getEntitiesInCell(x, y);
      let boxes = ents.filter(i => i instanceof Box);
      if (boxes.length > 0) {
        let r = true;
        boxes.forEach(b => {
          if (this.#face !== b.getFace()) {
            r = false;
          }
          b.setFace(this.#face);
        });
        if (r) {
          this.#face = '';
        }
        return;
      }

      let doors = ents.filter(i => i instanceof Door);
      if (doors.length > 0) {
        this.#face = '';
        return
      }
      
      this.setX(x);
      this.setY(y);
      ents.filter(i => i.collect).forEach(i => i.collect());
    } else {
      this.#face = '';
    }
  }
}