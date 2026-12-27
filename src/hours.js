// Günün Saatleri (Astronomik gün doğumu ve batımına göre 24 gezegen saati)
// Arka planda hassas güneş hesabı ve klasik sıralamayı yürütür; arayüze sade İstanbul Türkçesi sunar.
import {PLANETS_SIMPLE} from './zodiac-data.js';

export const CHALDEAN_ORDER = [6,5,4,0,3,2,1];
export const DAY_START_CHALDEAN = [3,6,2,5,1,4,0];
export const DAY_NAMES_TR = ['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;

function julianDayUTC(y,m,d){
 let Y=y,M=m;
 if(M<=2){Y-=1;M+=12;}
 const A=Math.floor(Y/100);
 const B=2-A+Math.floor(A/4);
 return Math.floor(365.25*(Y+4716))+Math.floor(30.6001*(M+1))+d+B-1524.5;
}

export function sunTimesMinutes(y,m,d,lat,lon,tzOffsetMin){
 const jd = julianDayUTC(y,m,d) + 0.5 - tzOffsetMin/1440;
 const T = (jd - 2451545.0) / 36525.0;
 const L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
 const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
 const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
 const C = Math.sin(M*RAD)*(1.914602 - T*(0.004817 + 0.000014*T))
  + Math.sin(2*M*RAD)*(0.019993 - 0.000101*T)
  + Math.sin(3*M*RAD)*0.000289;
 const sunTrueLon = L0 + C;
 const omega = 125.04 - 1934.136 * T;
 const lambda = sunTrueLon - 0.00569 - 0.00478 * Math.sin(omega*RAD);
 const obliq0 = 23 + (26 + (21.448 - T*(46.815 + T*(0.00059 - T*0.001813)))/60)/60;
 const obliq = obliq0 + 0.00256 * Math.cos(omega*RAD);
 const decl = Math.asin(Math.sin(obliq*RAD) * Math.sin(lambda*RAD));

 const yVar = Math.tan((obliq/2)*RAD);
 const y2 = yVar * yVar;
 const eqTime = 4 * DEG * (
  y2 * Math.sin(2*L0*RAD)
  - 2 * e * Math.sin(M*RAD)
  + 4 * e * y2 * Math.sin(M*RAD) * Math.cos(2*L0*RAD)
  - 0.5 * y2 * y2 * Math.sin(4*L0*RAD)
  - 1.25 * e * e * Math.sin(2*M*RAD)
 );

 const zenith = 90.833;
 const cosH = (Math.cos(zenith*RAD) / (Math.cos(lat*RAD)*Math.cos(decl))) - Math.tan(lat*RAD)*Math.tan(decl);
 const solarNoon = 720 - 4*lon - eqTime + tzOffsetMin;

 if(cosH > 1 || cosH < -1){
  return {sunriseMin:360,sunsetMin:1080,solarNoonMin:solarNoon,polarFallback:true};
 }
 const haDeg = Math.acos(cosH) * DEG;
 return {
  sunriseMin:solarNoon - 4*haDeg,
  sunsetMin:solarNoon + 4*haDeg,
  solarNoonMin:solarNoon,
  polarFallback:false
 };
}

export function fmtMin(totalMin){
 const m = ((Math.round(totalMin) % 1440) + 1440) % 1440;
 const hh = String(Math.floor(m / 60)).padStart(2,'0');
 const mm = String(m % 60).padStart(2,'0');
 return `${hh}:${mm}`;
}

export function planetaryHours({year,month,day,lat,lon,tzOffsetMin,nowMinutes=null}){
 const baseDate = new Date(Date.UTC(year,month-1,day));
 const weekday = baseDate.getUTCDay();
 const nextDate = new Date(Date.UTC(year,month-1,day+1));
 const prevDate = new Date(Date.UTC(year,month-1,day-1));

 const todaySun = sunTimesMinutes(year,month,day,lat,lon,tzOffsetMin);
 const nextSun = sunTimesMinutes(nextDate.getUTCFullYear(),nextDate.getUTCMonth()+1,nextDate.getUTCDate(),lat,lon,tzOffsetMin);
 const prevSun = sunTimesMinutes(prevDate.getUTCFullYear(),prevDate.getUTCMonth()+1,prevDate.getUTCDate(),lat,lon,tzOffsetMin);

 const beforeSunrise = nowMinutes !== null && nowMinutes < todaySun.sunriseMin;
 const effectiveWeekday = beforeSunrise ? prevDate.getUTCDay() : weekday;

 const sunrise = beforeSunrise ? prevSun.sunriseMin - 1440 : todaySun.sunriseMin;
 const sunset = beforeSunrise ? prevSun.sunsetMin - 1440 : todaySun.sunsetMin;
 const nextSunrise = beforeSunrise ? todaySun.sunriseMin : nextSun.sunriseMin + 1440;

 const dayHourLen = (sunset - sunrise) / 12;
 const nightHourLen = (nextSunrise - sunset) / 12;
 const startCh = DAY_START_CHALDEAN[effectiveWeekday];

 const hours = [];
 for(let i=0;i<24;i++){
  const isDay = i < 12;
  const startMin = isDay ? sunrise + i * dayHourLen : sunset + (i - 12) * nightHourLen;
  const endMin = isDay ? sunrise + (i + 1) * dayHourLen : sunset + (i - 11) * nightHourLen;
  const planetId = CHALDEAN_ORDER[(startCh + i) % 7];
  const planet = PLANETS_SIMPLE.find(p=>p.id===planetId);
  const status = planet.tone; // 'uygun' | 'dengeli' | 'sakin'
  const statusLabel = status==='uygun' ? 'Çok Uygun' : status==='sakin' ? 'Sakin Kal' : 'Dengeli';
  const isCurrent = nowMinutes !== null && nowMinutes >= startMin && nowMinutes < endMin;
  hours.push({
   seq:i+1,
   period:isDay ? 'gunduz' : 'gece',
   periodLabel:isDay ? 'Gündüz' : 'Gece',
   hourNo:isDay ? i+1 : i-11,
   startMin,
   endMin,
   startLabel:fmtMin(startMin),
   endLabel:fmtMin(endMin),
   durationMin:+(endMin - startMin).toFixed(1),
   planet,
   status,
   statusLabel,
   isCurrent
  });
 }

 const dayRulerId = CHALDEAN_ORDER[startCh];
 const dayRuler = PLANETS_SIMPLE.find(p=>p.id===dayRulerId);
 const current = hours.find(h=>h.isCurrent) || null;

 // Günün en verimli gündüz saatlerini pratik 3 kategoriye ayır
 const dayHours = hours.slice(0,12);
 const bestStarts = dayHours.filter(h=>h.planet.id===5 || h.planet.id===0).map(h=>`${h.startLabel}–${h.endLabel} (${h.planet.name})`);
 const bestTalks = dayHours.filter(h=>h.planet.id===3 || h.planet.id===1).map(h=>`${h.startLabel}–${h.endLabel} (${h.planet.name})`);
 const bestWork = dayHours.filter(h=>h.planet.id===2).map(h=>`${h.startLabel}–${h.endLabel} (${h.planet.name})`);

 return {
  weekday:effectiveWeekday,
  weekdayName:DAY_NAMES_TR[effectiveWeekday],
  beforeSunrise,
  dayRuler,
  sunriseMin:sunrise,
  sunsetMin:sunset,
  sunriseLabel:fmtMin(sunrise),
  sunsetLabel:fmtMin(sunset),
  dayHourLen:+dayHourLen.toFixed(1),
  nightHourLen:+nightHourLen.toFixed(1),
  hours,
  current,
  bestWindows:{bestStarts,bestTalks,bestWork}
 };
}
