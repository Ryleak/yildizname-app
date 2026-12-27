import {createServer} from 'node:http';
import {createReadStream,existsSync,statSync} from 'node:fs';
import {extname,join,resolve} from 'node:path';

const PORT = Number(process.env.PORT) || 4218;
const ROOT = resolve('dist');
const MIME = {
 '.html':'text/html; charset=utf-8',
 '.js':'application/javascript; charset=utf-8',
 '.css':'text/css; charset=utf-8',
 '.json':'application/json; charset=utf-8',
 '.svg':'image/svg+xml',
 '.png':'image/png',
 '.woff2':'font/woff2',
 '.wasm':'application/wasm',
 '.data':'application/octet-stream',
 '.txt':'text/plain; charset=utf-8'
};

const server = createServer((req,res)=>{
 const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
 const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/,'');
 const full = resolve(ROOT, rel);
 if(!full.startsWith(ROOT) || !existsSync(full) || !statSync(full).isFile()){
  res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});
  res.end('Not found');
  return;
 }
 const type = MIME[extname(full).toLowerCase()] || 'application/octet-stream';
 res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'});
 createReadStream(full).pipe(res);
});

server.listen(PORT,'127.0.0.1',()=>{
 console.log(`Yıldızname yerel sunucusu hazır: http://127.0.0.1:${PORT}/`);
});
