import express, { json, Request, Response } from 'express';
import morgan from 'morgan';
import cors from 'cors';
import bodyParser from 'body-parser';
import config from './config.json';
import { readFile } from 'fs';
import { networkInterfaces } from 'os';

const app = express();

app.use(json());
app.use(cors());
app.use(morgan('dev'));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


const PORT: number = config.port;
const HOST: string = config.url;



app.get('/admin/game/:level', (req: Request, res: Response) => {
  const { level } = req.params;
  // userUpdateLevel(getUserCookie(req), parseInt(level));
  res.type('txt');
  readFile(`src/data/games/${level}.json`, (err, data) => res.end(data));
});

app.get('/admin/qr', (req: Request, res: Response) => {
  try {
    const interfaces = networkInterfaces();
    for (const name in interfaces) {
      const interfaceList = interfaces[name];
      if (!interfaceList) continue;

      for (const iface of interfaceList) {
        // Filter for IPv4 and skip internal/loopback (like 127.0.0.1)
        if (iface.family === 'IPv4' && !iface.internal) {
          res.end(iface.address);
          return
        }
      }
    }
  } catch {
    res.end('127.0.0.1');
    return
  }
});

app.get('/', (req: Request, res: Response) => {
  res.redirect('/container');
});

app.get(`/:file.html`, (req: Request, res: Response) => {
  readFile(`src/${req.params.file}.html`, (err, data) => res.end(data));
});

// Reads html file
app.get(`/:file`, (req: Request, res: Response) => {
  readFile(`src/${req.params.file}.html`, (err, data) => res.end(data));
});

app.get(`/games/:level.json`, (req: Request, res: Response) => {
  readFile(`src/games/${req.params.level}.json`, (err, data) => res.end(data));
});

app.get(`/games/:topic/:level.json`, (req: Request, res: Response) => {
  const { topic, level } = req.params;
  readFile(`src/games/${topic}/${level}.json`, (err, data) => res.end(data));
});


// Returns favicon.ico
app.get('/favicon.ico', (req: Request, res: Response) => {
  res.type('json');
  readFile('favicon.ico', (err, data) => res.end(data));
});

// Reads js file
app.get('/js/:file', (req: Request, res: Response) => {
  res.type('js');
  readFile(`src/js/${req.params.file}`, (err, data) => res.end(data));
});

// Reads entity js file
app.get('/js/entities/:file', (req: Request, res: Response) => {
  res.type('js');
  readFile(`src/js/entities/${req.params.file}`, (err, data) => res.end(data));
});

// Reads css file
app.get('/css/:file', (req: Request, res: Response) => {
  readFile(`src/css/${req.params.file}`, (err, data) => res.end(data));
});

// Reads image
app.get('/images/:file', (req: Request, res: Response) => {
  res.setHeader('Content-Type', 'image/png');
  readFile(`src/images/${req.params.file}`, (err, data) => res.end(data));
});

app.get('/svg/:file', (req: Request, res: Response) => {
  res.setHeader('Content-Type', 'image/svg+xml');
  readFile(`src/svg/${req.params.file}`, (err, data) => res.end(data));
});

// Launches the server
const server = app.listen(PORT, HOST, () => {
  console.log(`⚡️ Server started on port ${PORT} at ${HOST}`);
});

process.on('SIGINT', () => {
  server.close(() => {
    console.log('Shutting down server gracefully.');
    process.exit();
  });
});
