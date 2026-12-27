import {cpSync,mkdirSync,readdirSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

rmSync('dist',{recursive:true,force:true});
mkdirSync('dist/vendor',{recursive:true});
cpSync('src','dist',{recursive:true});

const vendor=(from,to)=>cpSync('node_modules/'+from,'dist/vendor/'+to,{recursive:true});
for(const f of ['src','wasm','LICENSE']) vendor('swisseph-wasm/'+f,f);
for(const f of ['latin','latin-ext']) vendor('@fontsource-variable/inter/files/inter-'+f+'-wght-normal.woff2','inter-'+f+'.woff2');
for(const f of ['latin-400','latin-700']) vendor('@fontsource/philosopher/files/philosopher-'+f+'-normal.woff2','philosopher-'+f+'.woff2');
vendor('moment/min/moment.min.js','moment.js');
vendor('moment-timezone/builds/moment-timezone-with-data.min.js','tz.js');

const hash=createHash('sha256');
for(const f of readdirSync('src').sort()) hash.update(f).update(readFileSync('src/'+f));
hash.update(readFileSync('package.json'));
const v='?v='+hash.digest('hex').slice(0,10);

for(const f of readdirSync('src').filter(f=>/\.(js|html)$/.test(f))){
 const text=readFileSync('dist/'+f,'utf8')
  .replace(/(["'])(\.\/[\w./-]+\.(?:js|css))\1/g,(_,q,path)=>q+path+v+q)
  .replace("+'.json')","+'.json"+v+"')");
 writeFileSync('dist/'+f,text);
}
console.log('Build tamamlandı -> dist/ ('+v+')');
