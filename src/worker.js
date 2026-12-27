// Web Worker: Swiss Ephemeris WASM hesaplamalarını arayüzü dondurmadan yürütür.
import Swiss from './vendor/src/swisseph.js';
import {calcSkyNow,calcZayice} from './zayice.js';

let ready = null;
async function getSwe(){
 if(!ready){
  ready = (async()=>{
   const s = new Swiss();
   await s.initSwissEph();
   return s;
  })();
 }
 return ready;
}

self.onmessage = async ({data})=>{
 const {id,type,payload} = data;
 try{
  const swe = await getSwe();
  if(type==='skyNow'){
   const date = payload?.iso ? new Date(payload.iso) : new Date();
   self.postMessage({id,ok:true,result:calcSkyNow(swe,date)});
  } else if(type==='zayice'){
   const jd = swe.julday(payload.utcYear,payload.utcMonth,payload.utcDay,payload.utcHour);
   const result = calcZayice(swe,{...payload,jd});
   self.postMessage({id,ok:true,result});
  } else {
   throw new Error('Bilinmeyen worker komutu: '+type);
  }
 }catch(err){
  self.postMessage({id,ok:false,error:err?.message || String(err)});
 }
};
