class Images {
  static images = {
    Cell: null,
    Box: null,
    BoxTarget: null,
    Player1: null,
    Player2: null,
    PlayerTarget: null,
    Breakable: null
  };

  static #scale = 100;
  static getScale = () => this.#scale;

  /**
   * 
   * @param {() => void} callback 
   */
  static loadImages = (callback) => {
    let loadingImages = 0;
    for (let image in this.images) {
      loadingImages++;
      this.images[image] = new Image();
      this.images[image].onload = () => {
        if (--loadingImages == 0) 
          callback();
      };
      this.images[image].src = `images/${image}.png`;
    }
  }
}