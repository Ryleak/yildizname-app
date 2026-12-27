// Sade Gökyüzü Çemberi SVG Çizici (yalnızca Hesap Ayrıntısı içinde gösterilir)
import {ZODIAC} from './zodiac-data.js';

const PLANET_GLYPHS = ['☉','☽','☿','♀','♂','♃','♄'];
const EL_COLORS = {ates:'#c45c3c',toprak:'#5f7b42',hava:'#3e78a3',su:'#2f6686'};

export function renderZayiceSvg(z){
 const size = 440;
 const cx = size / 2;
 const cy = size / 2;
 const rOuter = 198;
 const rSign = 160;
 const rPlanet = 122;
 const rInner = 78;
 const ascSignStart = Math.floor(z.asc.lon / 30) * 30;

 const angleOf = lon => {
  const rel = ((lon - ascSignStart) % 360 + 360) % 360;
  return (180 - rel) * Math.PI / 180;
 };
 const pt = (r,ang)=>[cx + r * Math.cos(ang), cy + r * Math.sin(ang)];

 let sectors = '';
 for(let i=0;i<12;i++){
  const signIdx = (Math.floor(ascSignStart / 30) + i) % 12;
  const s = ZODIAC[signIdx];
  const a1 = angleOf(ascSignStart + i * 30);
  const aMid = angleOf(ascSignStart + i * 30 + 15);
  const [x1,y1] = pt(rOuter,a1);
  const [x2,y2] = pt(rInner,a1);
  const [lx,ly] = pt((rOuter + rSign) / 2, aMid);
  const [hx,hy] = pt(rInner - 13, aMid);

  sectors += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="z-spoke"/>`;
  sectors += `<text x="${lx.toFixed(1)}" y="${(ly-4).toFixed(1)}" class="z-sign" fill="${EL_COLORS[s.element]}">${s.symbol}</text>`;
  sectors += `<text x="${lx.toFixed(1)}" y="${(ly+10).toFixed(1)}" class="z-sign-name">${s.name}</text>`;
  sectors += `<text x="${hx.toFixed(1)}" y="${(hy+4).toFixed(1)}" class="z-house">${i+1}</text>`;
 }

 const items = z.planets.map(p=>({
  lon:p.lon,
  glyph:PLANET_GLYPHS[p.id],
  color:p.id===0?'#a86c14':p.id===4?'#bc272d':p.id===5?'#2c6ea3':p.id===3?'#116957':'currentColor'
 }));
 items.sort((a,b)=>a.lon - b.lon);

 const placed = [];
 for(const it of items){
  let disp = it.lon;
  for(const prev of placed){
   const d = Math.abs(((disp - prev.disp + 540) % 360) - 180);
   if(d < 12) disp = (prev.disp + 12) % 360;
  }
  placed.push({...it,disp});
 }

 let markers = '';
 for(const p of placed){
  const aTrue = angleOf(p.lon);
  const aDisp = angleOf(p.disp);
  const [tx,ty] = pt(rSign,aTrue);
  const [px,py] = pt(rPlanet,aDisp);
  markers += `<line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" class="z-tick"/>`;
  markers += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="13" class="z-pbg"/>`;
  markers += `<text x="${px.toFixed(1)}" y="${(py+4).toFixed(1)}" class="z-pglyph" fill="${p.color}">${p.glyph}</text>`;
 }

 return `<svg class="zayice-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="Doğum gökyüzü çemberi">
  <circle cx="${cx}" cy="${cy}" r="${rOuter}" class="z-ring-outer"/>
  <circle cx="${cx}" cy="${cy}" r="${rSign}" class="z-ring"/>
  <circle cx="${cx}" cy="${cy}" r="${rInner}" class="z-ring"/>
  <circle cx="${cx}" cy="${cy}" r="${rInner-24}" class="z-ring-core"/>
  ${sectors}
  ${markers}
  <text x="${cx}" y="${cy-4}" class="z-center-title">${z.asc.sign.name}</text>
  <text x="${cx}" y="${cy+12}" class="z-center-sub">Yükselen</text>
 </svg>`;
}
