// Doğum Gökyüzü Hesaplama Motoru (swisseph-wasm tabanlı)
// Arka planda 7 klasik gezegen, Tam Burç evleri, Gündüz/Gece ayrımı, asalet puanları,
// şans/evlilik noktaları, 75 yıllık yaşam dönemleri ve yıllık döngüyü hesaplar.
import {PLANETS_SIMPLE,ZODIAC} from './zodiac-data.js';
import {mansionFromLongitude} from './mansions.js';

export const wrap = x => ((x % 360) + 360) % 360;
export const signOf = lon => Math.floor(wrap(lon) / 30);

const FLAGS = 4 | 256;

export const DOMICILE_RULER = [4,3,2,1,0,2,3,4,5,6,6,5];
export const EXALTATION_SIGN = [0,1,5,11,9,3,6];
export const DETRIMENT_SIGNS = [[10],[9],[8,11],[0,7],[1,6],[2,5],[3,4]];
export const FALL_SIGN = [6,7,11,5,3,9,0];

const TRIPLICITY = {
 ates:[0,5,6],
 toprak:[3,1,4],
 hava:[6,2,5],
 su:[3,4,1]
};

const EGYPTIAN_TERMS = [
 [[6,5],[12,3],[20,2],[25,4],[30,6]],
 [[8,3],[14,2],[22,5],[27,6],[30,4]],
 [[6,2],[12,5],[17,3],[24,4],[30,6]],
 [[7,4],[13,3],[19,2],[26,5],[30,6]],
 [[6,5],[11,3],[18,6],[24,2],[30,4]],
 [[7,2],[17,3],[21,5],[28,4],[30,6]],
 [[6,6],[14,2],[21,5],[28,3],[30,4]],
 [[7,4],[11,3],[19,2],[24,5],[30,6]],
 [[12,5],[17,3],[21,2],[26,6],[30,4]],
 [[7,2],[14,5],[22,3],[26,6],[30,4]],
 [[7,2],[13,3],[20,5],[25,4],[30,6]],
 [[12,3],[16,5],[19,2],[28,4],[30,6]]
];

const FACE_SEQ = [4,0,3,2,1,6,5];

export function termRuler(lon){
 const s = signOf(lon);
 const d = wrap(lon) % 30;
 for(const [end,p] of EGYPTIAN_TERMS[s]) if(d < end) return p;
 return EGYPTIAN_TERMS[s][4][1];
}

export function faceRuler(lon){
 return FACE_SEQ[Math.floor(wrap(lon) / 10) % 7];
}

export function triplicityRulers(lon){
 return TRIPLICITY[ZODIAC[signOf(lon)].element];
}

export function dignityAt(planetId,lon,isDay){
 const s = signOf(lon);
 let score = 0;
 const tags = [];
 if(DOMICILE_RULER[s] === planetId){ score += 5; tags.push('Yönetici (+5)'); }
 if(EXALTATION_SIGN[planetId] === s){ score += 4; tags.push('Yücelim (+4)'); }
 const trip = triplicityRulers(lon);
 if(trip[isDay ? 0 : 1] === planetId || trip[2] === planetId){ score += 3; tags.push('Element Desteği (+3)'); }
 if(termRuler(lon) === planetId){ score += 2; tags.push('Sınır (+2)'); }
 if(faceRuler(lon) === planetId){ score += 1; tags.push('Yüz (+1)'); }
 if(DETRIMENT_SIGNS[planetId].includes(s)){ score -= 5; tags.push('Zorlu Yerleşim (-5)'); }
 if(FALL_SIGN[planetId] === s){ score -= 4; tags.push('Düşük Konum (-4)'); }
 if(!tags.length) tags.push('Nötr (0)');
 return {score,tags};
}

const FIRDARIA_CHALDEAN = [0,3,2,1,6,5,4];
const FIRDARIA_DAY = [[0,10],[3,8],[2,13],[1,9],[6,11],[5,12],[4,7],[10,3],[11,2]];
const FIRDARIA_NIGHT = [[1,9],[6,11],[5,12],[4,7],[0,10],[3,8],[2,13],[10,3],[11,2]];

function firdariaLabel(id){
 if(id===10) return 'Kuzey Ay Düğümü';
 if(id===11) return 'Güney Ay Düğümü';
 return PLANETS_SIMPLE.find(x=>x.id===id).name;
}

export function firdariaTimeline(isDay,birthYear,currentAge){
 const seq = isDay ? FIRDARIA_DAY : FIRDARIA_NIGHT;
 const periods = [];
 let startAge = 0;
 for(const [main,dur] of seq){
  const endAge = startAge + dur;
  const subs = [];
  if(main < 10){
   const idx = FIRDARIA_CHALDEAN.indexOf(main);
   const subDur = dur / 7;
   for(let k=0;k<7;k++){
    const subId = FIRDARIA_CHALDEAN[(idx + k) % 7];
    subs.push({
     id:subId,
     label:firdariaLabel(subId),
     startAge:+(startAge + k*subDur).toFixed(2),
     endAge:+(startAge + (k+1)*subDur).toFixed(2)
    });
   }
  }
  const active = currentAge !== null && (((currentAge % 75) + 75) % 75) >= startAge && (((currentAge % 75) + 75) % 75) < endAge;
  periods.push({
   main,label:firdariaLabel(main),dur,startAge,endAge,
   startYear:birthYear ? birthYear + startAge : null,
   endYear:birthYear ? birthYear + endAge : null,
   active,subs
  });
  startAge = endAge;
 }
 const activeMain = periods.find(p=>p.active) || periods[0];
 let activeSub = null;
 if(activeMain && activeMain.subs.length && currentAge !== null){
  const a75 = ((currentAge % 75) + 75) % 75;
  activeSub = activeMain.subs.find(s=>a75 >= s.startAge && a75 < s.endAge) || activeMain.subs[0];
 }
 return {periods,activeMain,activeSub};
}

export function profectionAt(ascSignIdx,age){
 const a = Math.max(0,Math.floor(age));
 const house = (a % 12) + 1;
 const signIdx = (ascSignIdx + a) % 12;
 const rulerId = DOMICILE_RULER[signIdx];
 const ruler = PLANETS_SIMPLE.find(p=>p.id===rulerId);
 return {age:a,house,sign:ZODIAC[signIdx],ruler};
}

export function formatDeg(lon){
 const w = wrap(lon);
 const s = ZODIAC[Math.floor(w / 30)];
 const d = Math.floor(w % 30);
 const m = Math.floor(((w % 30) - d) * 60);
 return `${d}°${String(m).padStart(2,'0')}' ${s.name}`;
}

export function calcSkyNow(swe,date=new Date()){
 const jd = swe.julday(
  date.getUTCFullYear(),
  date.getUTCMonth()+1,
  date.getUTCDate(),
  date.getUTCHours() + date.getUTCMinutes()/60 + date.getUTCSeconds()/3600
 );
 const sun = wrap(swe.calc_ut(jd,0,FLAGS)[0]);
 const moon = wrap(swe.calc_ut(jd,1,FLAGS)[0]);
 return {
  jd,
  sunLon:sun,
  moonLon:moon,
  sunSign:ZODIAC[signOf(sun)],
  moonSign:ZODIAC[signOf(moon)],
  mansion:mansionFromLongitude(moon)
 };
}

export function calcZayice(swe,{jd,lat,lon,city,birthYear,currentAge=null}){
 const hRes = swe.houses(jd,lat,lon,'P');
 const asc = wrap(hRes.ascmc[0]);
 const mc = wrap(hRes.ascmc[1]);
 const ascSignIdx = signOf(asc);

 const raw7 = [0,1,2,3,4,5,6].map(p=>swe.calc_ut(jd,p,FLAGS));
 const sunAlt = swe.azalt(jd,0,[lon,lat,0],0,15,Array.from(raw7[0].slice(0,3))).trueAltitude;
 const isDay = sunAlt >= 0;

 const planets = raw7.map((r,id)=>{
  const plon = wrap(r[0]);
  const speed = r[3];
  const sIdx = signOf(plon);
  const wholeHouse = ((sIdx - ascSignIdx + 12) % 12) + 1;
  const dig = dignityAt(id,plon,isDay);
  const info = PLANETS_SIMPLE.find(p=>p.id===id);
  return {
   id,name:info.name,lon:plon,degText:formatDeg(plon),
   sign:ZODIAC[sIdx],house:wholeHouse,retro:speed < 0,
   speed:+speed.toFixed(4),dignity:dig
  };
 });

 const nodeRaw = swe.calc_ut(jd,11,FLAGS);
 const rasLon = wrap(nodeRaw[0]);
 const zenebLon = wrap(rasLon + 180);

 const sunLon = planets[0].lon;
 const moonLon = planets[1].lon;
 const venusLon = planets[3].lon;
 const saturnLon = planets[6].lon;

 const sehmSaadet = wrap(asc + (isDay ? 1 : -1) * (moonLon - sunLon));
 const sehmGayb = wrap(asc + (isDay ? -1 : 1) * (moonLon - sunLon));
 const sehmNikah = wrap(asc + venusLon - saturnLon);
 const house2Sign = (ascSignIdx + 1) % 12;
 const house2RulerLon = planets[DOMICILE_RULER[house2Sign]].lon;
 const sehmMal = wrap(asc + house2RulerLon - house2Sign * 30);

 const lots = [
  {id:'saadet',name:'Şans ve Bereket Noktası',lon:sehmSaadet,degText:formatDeg(sehmSaadet),sign:ZODIAC[signOf(sehmSaadet)],house:((signOf(sehmSaadet)-ascSignIdx+12)%12)+1},
  {id:'gayb',name:'Niyet ve Hedef Noktası',lon:sehmGayb,degText:formatDeg(sehmGayb),sign:ZODIAC[signOf(sehmGayb)],house:((signOf(sehmGayb)-ascSignIdx+12)%12)+1},
  {id:'nikah',name:'Evlilik Noktası',lon:sehmNikah,degText:formatDeg(sehmNikah),sign:ZODIAC[signOf(sehmNikah)],house:((signOf(sehmNikah)-ascSignIdx+12)%12)+1},
  {id:'mal',name:'Kazanç Noktası',lon:sehmMal,degText:formatDeg(sehmMal),sign:ZODIAC[signOf(sehmMal)],house:((signOf(sehmMal)-ascSignIdx+12)%12)+1}
 ];

 const keyPoints = [sunLon,moonLon,asc,sehmSaadet];
 const almutenScores = [0,1,2,3,4,5,6].map(pid=>{
  let total = 0;
  for(const pt of keyPoints){
   if(DOMICILE_RULER[signOf(pt)]===pid) total += 5;
   if(EXALTATION_SIGN[pid]===signOf(pt)) total += 4;
   const tr = triplicityRulers(pt);
   if(tr[isDay?0:1]===pid || tr[2]===pid) total += 3;
   if(termRuler(pt)===pid) total += 2;
   if(faceRuler(pt)===pid) total += 1;
  }
  const info = PLANETS_SIMPLE.find(p=>p.id===pid);
  return {id:pid,name:info.name,score:total};
 }).sort((a,b)=>b.score - a.score);

 return {
  city,jd,isDay,
  sectLabel:isDay ? 'Gündüz Doğumu' : 'Gece Doğumu',
  asc:{lon:asc,degText:formatDeg(asc),sign:ZODIAC[ascSignIdx]},
  mc:{lon:mc,degText:formatDeg(mc),sign:ZODIAC[signOf(mc)],house:((signOf(mc)-ascSignIdx+12)%12)+1},
  planets,
  nodes:{
   ras:{lon:rasLon,degText:formatDeg(rasLon),sign:ZODIAC[signOf(rasLon)],house:((signOf(rasLon)-ascSignIdx+12)%12)+1},
   zeneb:{lon:zenebLon,degText:formatDeg(zenebLon),sign:ZODIAC[signOf(zenebLon)],house:((signOf(zenebLon)-ascSignIdx+12)%12)+1}
  },
  lots,
  mubtaz:almutenScores[0],
  almutenScores,
  birthMansion:mansionFromLongitude(moonLon),
  firdaria:firdariaTimeline(isDay,birthYear,currentAge),
  profection:currentAge !== null ? profectionAt(ascSignIdx,currentAge) : null
 };
}
