class Key extends Box {
  
  moveTo = (x, y) => {
    let ents = getEntitiesInCell(x, y);
    if (ents.filter(i => i instanceof Box).length > 0) {
      this.setFace('')
      return
    }

    for (let door of ents.filter(i => i instanceof Door)) {
      deleteEntity(door)
      deleteEntity(this)
    }

    ents.filter(i => i.collect).forEach(deleteEntity);
    this.setX(x);
    this.setY(y);
  }
}