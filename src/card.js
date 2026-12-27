// Paylaşım Kartı Çizici (1080x1080 Gönderi & 1080x1920 Hikâye)
function wrapLines(ctx,text,maxW){
 const words = String(text||'').split(/\s+/);
 const lines = [];
 let cur = '';
 for(const w of words){
  const test = cur ? cur + ' ' + w : w;
  if(ctx.measureText(test).width > maxW && cur){ lines.push(cur); cur = w; }
  else cur = test;
 }
 if(cur) lines.push(cur);
 return lines;
}

export function drawShareCard({title,subtitle,badge,body,meta,includeName=true,personLabel='',format='post'}){
 const W = 1080;
 const H = format === 'story' ? 1920 : 1080;
 const canvas = document.createElement('canvas');
 canvas.width = W;
 canvas.height = H;
 const ctx = canvas.getContext('2d');

 const g = ctx.createLinearGradient(0,0,W,H);
 g.addColorStop(0,'#111827');
 g.addColorStop(1,'#1e293b');
 ctx.fillStyle = g;
 ctx.fillRect(0,0,W,H);

 ctx.strokeStyle = 'rgba(235,194,114,0.34)';
 ctx.lineWidth = 2.5;
 ctx.strokeRect(52,52,W-104,H-104);

 const padX = 112;
 let y = format === 'story' ? 240 : 150;

 ctx.fillStyle = '#ebc272';
 ctx.font = '600 25px Inter, sans-serif';
 ctx.fillText('YILDIZNAME', padX, y);
 y += 52;

 if(includeName && personLabel){
  ctx.fillStyle = 'rgba(245,242,235,0.85)';
  ctx.font = '500 32px Inter, sans-serif';
  ctx.fillText(personLabel, padX, y);
  y += 58;
 }

 if(badge){
  ctx.fillStyle = 'rgba(235,194,114,0.16)';
  ctx.font = '600 25px Inter, sans-serif';
  const bw = ctx.measureText(badge).width + 40;
  ctx.fillRect(padX, y-30, bw, 44);
  ctx.fillStyle = '#f5d996';
  ctx.fillText(badge, padX + 20, y);
  y += 66;
 }

 ctx.fillStyle = '#ffffff';
 ctx.font = '700 62px Inter, sans-serif';
 for(const line of wrapLines(ctx, title, W - padX*2)){
  ctx.fillText(line, padX, y);
  y += 74;
 }

 if(subtitle){
  ctx.fillStyle = '#ebc272';
  ctx.font = '500 29px Inter, sans-serif';
  y += 4;
  for(const line of wrapLines(ctx, subtitle, W - padX*2)){
   ctx.fillText(line, padX, y);
   y += 42;
  }
 }

 y += 22;
 ctx.fillStyle = 'rgba(235,194,114,0.45)';
 ctx.fillRect(padX, y, 130, 3);
 y += 52;

 ctx.fillStyle = '#ece9e1';
 ctx.font = '400 31px Inter, sans-serif';
 const bodyLines = wrapLines(ctx, body, W - padX*2).slice(0, format==='story' ? 14 : 7);
 for(const line of bodyLines){
  ctx.fillText(line, padX, y);
  y += 49;
 }

 if(meta){
  ctx.fillStyle = 'rgba(236,233,225,0.72)';
  ctx.font = '500 24px Inter, sans-serif';
  ctx.fillText(meta, padX, H - 140);
 }

 ctx.fillStyle = 'rgba(235,194,114,0.68)';
 ctx.font = '500 22px Inter, sans-serif';
 ctx.fillText('Sembolik mizaç yorumu · Tarayıcıda gizli hesaplandı', padX, H - 94);

 return canvas.toDataURL('image/png');
}
