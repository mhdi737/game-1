class ServerCall {

  /**
   * @param {string} method 
   * @param {string} url 
   * @param {(string) => void} callback 
   * @param {string} body 
   */
  static callServer = (method, url, callback, body) => {
    let x = new XMLHttpRequest();
    x.open(method, url);
    x.onload = () => callback(x.responseText);
    x.send(body);
  }

  /**
   * @param {string} url 
   * @param {(string) => void} callback 
   */
  static serverGet = (url, callback) => {
    let x = new XMLHttpRequest();
    x.open('GET', url);
    x.onload = () => callback(x.responseText);
    x.send();
  };

  /**
   * @param {string} url 
   * @param {string} body 
   */
  static serverPost = (url, callback, body) => this.callServer('POST', url, callback, body);

  static serverPut = (url, body, callback) => this.callServer('PUT', url, callback, body);

  /**
   * @param {string} level 
   * @param {(string) => void} callback 
   */
  static getGameStr = (level, callback) => this.serverGet(`games/${level[0]}/${level[1]}.json`, callback);

  static nextLevel = (callback) => this.serverPost('/admin/user/level/next', callback);

  static getLevel = (callback) => this.serverGet('/admin/user', callback)
}