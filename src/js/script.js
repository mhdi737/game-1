/**
 * @type {Entity[]}
 */
let entities;

let table;

const deleteEntity = (entity) => {
  entities.splice(entities.indexOf(entity), 1);
  if (entity instanceof Player) setTimeout(restart, 400);
}

const max = (a, b) => Math.max(a, b);
const min = (a, b) => Math.min(a, b);

/**
 * @type {CanvasRenderingContext2D}
 */
let ctx;
/**
 * @type {HTMLCanvasElement}
 */
let cnv;

let gameJSON;

const FACTOR = 100;
const images = {
  Cell: null,
  Box: null,
  Key: null,
  Player: null,
  Door: null,
  Breakable: null
};
const loadImages = (callback) => {
  let loadingImages = 0;
  for (let image in images) {
    loadingImages++;
    images[image] = new Image();
    images[image].onload = () => {
      if (--loadingImages == 0)
        callback();
    };
    images[image].src = `images/${image}.png`;
  }
}

onload = () => {
  cnv = document.querySelector('canvas');
  ctx = cnv.getContext('2d');
  level = location.search.slice(1).split('&');
  level[1] = parseInt(level[1])
  setGameStr();

  loadImages(() => {
    setInterval(() => {
      update();
      draw();
      if (checkGoal()) nextLevel();
    }, 30)
  });

  for (let d of 'wasd') {
    document.getElementById('p' + d).onpointerdown = () => {
      if (!keys.includes(d))
        keys.push(d);
    }
    
    document.getElementById('p' + d).onpointerout = () => {
    let index = keys.indexOf(d);
    if (index !== -1)
      keys.splice(index, 1);
    }

    document.getElementById('p' + d).onclick = () => {
      if (!keys.includes(d))
        keys.push(d);
      setTimeout(() => {
        let index = keys.indexOf(d);
        if (index !== -1)
          keys.splice(index, 1);
      }, 50);
    }
  }
}

let keys = [];

onkeydown = (e) => {
  let key = e.key;
  if (!keys.includes(key))
    keys.push(e.key);
}

onkeyup = (e) => {
  let index = keys.indexOf(e.key);
  if (index !== -1)
    keys.splice(index, 1);
}

/**
 * @type {HTMLButtonElement[]}
 */
let answerLetters = [];

/**
 * @param {Area} area 
 */
const getEntitiesInCell = (x, y) => entities.filter(i => i.getX() === x && i.getY() === y);

const isKeydown = (key) => keys.includes(key);

const update = () => entities.filter(i => i.update).forEach(i => i.update());

const draw = () => {
  ctx.fillStyle = '#fff';
  for (let y = 0; y < table.length; y++) {
    for (let x = 0; x < table[y].length; x++) {
      if (table[y][x]) {
        ctx.fillRect(x * FACTOR, y * FACTOR, FACTOR, FACTOR);
      }
    }
  }
  entities.forEach(i => i.draw());
}

let level;

const inTable = (x, y) => y >= 0 && y < table.length && x >= 0 && x < table[y].length && table[y][x];

const checkGoal = () => {
  if (gameStopped) return false;
  for (let i = 0; i < gameJSON.answer.length; i++) {
    if (answerLetters[i].innerHTML[0] !== gameJSON.answer[i])
      return false;
  }
  return true;
}

const setGameStr = () => {
  ServerCall.getGameStr(level, (str) => {
    gameJSON = JSON.parse(str);
    setEntities();
    document.getElementById('levelSpan').innerHTML = level[1];
    gameStopped = false;
  });
}

let width;

const setEntities = () => {
  for (let b of answerLetters) {
    answerDiv.removeChild(b);
  }
  answerLetters = [];
  table = gameJSON.map.split('\n').map(word => {
    let row = [];
    for (let letter of word) {
      row.push(letter === '0');
    }
    return row;
  });
  width = table.map(i => i.length).reduce(max);

  cnv.height = table.length * FACTOR;
  cnv.width = width * FACTOR;

  entities = gameJSON.entities.map(i => {
    switch (i.type) {
      case 'player':
        return new Player(i.x, i.y);
      case 'box':
        return new Box(i.x, i.y);
      case 'letter':
        return new Letter(i.x, i.y, i.letter);
      case 'key':
        return new Key(i.x, i.y)
      case 'door':
        return new Door(i.x, i.y)
      default:
        return null;
    }
  }).sort((a, b) => a.layer - b.layer);

  questionSpan.innerHTML = gameJSON.question;
  for (let i of gameJSON.answer) {
    let button = document.createElement('button');
    answerDiv.appendChild(button);
    answerLetters.push(button);
  }

  if (gameJSON.direction) {
    answerDiv.style.direction = gameJSON.direction
  } else {
    answerDiv.style.direction = 'rtl';
  }
}

const restart = () => {
  setTimeout(setEntities, 200);
}

const pause = () => {
  locationassign(`menu?${level[0]}`);
}

const getGameMap = () => readGameMap(gameJSON);

/**
 * 
 * @param {HTMLImageElement} img 
 */
const zoom = (img) => {
  document.documentElement.requestFullscreen();
  img.src = 'svg/unzoom.svg';
  img.onclick = () => { unzoom(img); };
}

/**
 * 
 * @param {HTMLImageElement} img 
 */
const unzoom = (img) => {
  document.exitFullscreen();
  img.src = 'svg/zoom.svg';
  img.onclick = () => { zoom(img); };
}

let gameStopped = false;

const nextLevel = () => {
  gameStopped = true;
  keys = [];
  level[1]++;
  setGameStr();
}