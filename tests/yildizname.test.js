import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import Swiss from 'swisseph-wasm';
import {analyzePersonal} from '../src/yildizname.js';
import {synthesizePersonalReport} from '../src/synthesis.js';
import {MARRIAGE_MOD9,analyzeCompatibility,rimAnalysis} from '../src/compatibility.js';
import {ROOT_NUMBERS,analyzeEbcedDetail,compareEbcedPair} from '../src/ebced-readings.js';
import {planetaryHours} from '../src/hours.js';
import {MANSIONS,mansionFromLongitude} from '../src/mansions.js';
import {ZODIAC,PLANETS_SIMPLE} from '../src/zodiac-data.js';
import {ESMA_LIST,matchEsma} from '../src/esma-data.js';
import {calcSkyNow,calcZayice,firdariaTimeline,profectionAt} from '../src/zayice.js';

const swe = new Swiss();
await swe.initSwissEph();

function assertNoDuplicateSentences(paragraphs, label){
 const seen = new Set();
 for(const p of paragraphs){
  for(const raw of p.split(/(?<=[.!?])\s+/)){
   const s = raw.trim().toLowerCase();
   if(s.length < 25) continue;
   assert.ok(!seen.has(s), `${label} içinde tekrar eden cümle: ${raw}`);
   seen.add(s);
  }
 }
}

test('Kişisel Yıldızname 7-8 derin, tekrarsız bölüm üretir',()=>{
 const p = analyzePersonal({name:'Mehmet',motherName:'Fatma',gender:'male'});
 assert.equal(p.person.kebir,92);
 assert.equal(p.mother.kebir,530);
 assert.equal(p.combined.kebir,622);
 assert.equal(p.combined.mod12,10);
 assert.equal(p.sign.name,'Oğlak');

 const rep = synthesizePersonalReport(p,null);
 assert.equal(rep.sections.length,7);
 assertNoDuplicateSentences([rep.overview,...rep.sections.flatMap(s=>s.paragraphs)],'Kişisel Rapor');
 assert.equal(ESMA_LIST.length,99);
 assert.ok(matchEsma(92));

 const jd = swe.julday(1992,5,14,10.5);
 const z = calcZayice(swe,{jd,lat:41.01,lon:28.95,city:'Istanbul, TR',birthYear:1992,currentAge:34});
 const repWithSky = synthesizePersonalReport(p,z,4);
 assert.equal(repWithSky.sections.length,8);
 assertNoDuplicateSentences([repWithSky.overview,...repWithSky.sections.flatMap(s=>s.paragraphs)],'Doğum Gökyüzlü Kişisel Rapor');
});

test('Eş ve İlişki Uyumu (Evlilik 9 bölüm, İş 7 bölüm, isimle hitap ve aynı burç tekrarsız)',()=>{
 const love = analyzeCompatibility({p1Name:'Ali',p1Mother:'Fatma',p2Name:'Zeynep',p2Mother:'Ayşe',mode:'love',includeMothers:false});
 assert.equal(love.marriage.bakiye,6);
 assert.equal(love.synthesized.sections.length,9);
 const loveJoined = [love.synthesized.overview,...love.synthesized.sections.flatMap(s=>s.paragraphs)].join(' ');
 assert.ok(loveJoined.includes('Ali') && loveJoined.includes('Zeynep'), 'Gerçek isimlerle hitap etmeli');
 assert.doesNotMatch(loveJoined,/\b(su tarafı|toprak tarafı|ateş tarafı|hava tarafı)\b/i, 'Genel "tarafı" yerine gerçek isim kullanılmalı');
 assertNoDuplicateSentences([love.synthesized.overview,...love.synthesized.sections.flatMap(s=>s.paragraphs)],'Eş Uyumu');

 // Aynı burç çifti tekrarsızlık testi
 const sameSign = analyzeCompatibility({p1Name:'Ali',p1Mother:'Fatma',p2Name:'Ali',p2Mother:'Fatma',mode:'love',includeMothers:false});
 assertNoDuplicateSentences([sameSign.synthesized.overview,...sameSign.synthesized.sections.flatMap(s=>s.paragraphs)],'Aynı Burç Çifti');

 const work = analyzeCompatibility({p1Name:'Ahmet',p1Mother:'Emine',p2Name:'Murat',p2Mother:'Hatice',mode:'work',includeMothers:false});
 assert.equal(work.synthesized.sections.length,7);
 assertNoDuplicateSentences([work.synthesized.overview,...work.synthesized.sections.flatMap(s=>s.paragraphs)],'İş Ortaklığı');

 assert.equal(rimAnalysis(5,5,'A','B').dominant,1);
 assert.equal(rimAnalysis(4,4,'A','B').dominant,2);
 assert.equal(rimAnalysis(3,7,'A','B').dominant,1);
 assert.equal(rimAnalysis(4,7,'A','B').dominant,2);
});

test('Ebced Hesapla motoru 4 bağlam ve 9 kök sayı için eksiksiz analiz üretir',()=>{
 assert.equal(Object.keys(ROOT_NUMBERS).length,9);
 for(const [input,ctx] of [['Zeynep','person'],['Miraç','baby'],['Aslan','brand'],['Bereket','word']]){
  const e = analyzeEbcedDetail({input,context:ctx});
  assert.ok(e.calc.kebir > 0);
  assert.ok(e.rootNo >= 1 && e.rootNo <= 9);
  assert.equal(e.sections.length,4);
  assertNoDuplicateSentences([e.overview,...e.sections.flatMap(s=>s.paragraphs)],`Ebced (${input}/${ctx})`);
 }
 const cmp = compareEbcedPair({input:'Asel',context:'baby'},'Defne');
 assert.ok(cmp.summary.length > 60);
 assert.ok(cmp.a.calc.kebir > 0 && cmp.b.calc.kebir > 0);
});

test('Günün saatleri 24 kesintisiz dilim ve günün en iyi aralıklarını üretir',()=>{
 const ph = planetaryHours({year:2026,month:6,day:21,lat:41.01384,lon:28.94966,tzOffsetMin:180,nowMinutes:750});
 assert.equal(ph.hours.length,24);
 assert.equal(ph.weekdayName,'Pazar');
 assert.equal(ph.dayRuler.name,'Güneş');
 assert.equal(ph.hours[0].planet.name,'Güneş');
 assert.equal(ph.hours[1].planet.name,'Venüs');
 assert.ok(ph.current);
 assert.ok(ph.bestWindows.bestStarts.length >= 1);
 assert.ok(ph.bestWindows.bestTalks.length >= 1);
});

test('28 Ay akışı ve doğum gökyüzü hesapları doğrudur',()=>{
 assert.equal(MANSIONS.length,28);
 assert.equal(mansionFromLongitude(0).id,1);
 assert.equal(mansionFromLongitude(359.9).id,28);
 const jd = swe.julday(1881,1,4,9.8);
 const z = calcZayice(swe,{jd,lat:40.64361,lon:22.93086,city:'Selanik, GR',birthYear:1881,currentAge:42});
 assert.equal(z.planets.length,7);
 assert.equal(z.lots.length,4);
 assert.equal(z.firdaria.periods.reduce((a,p)=>a+p.dur,0),75);
 assert.equal(z.profection.house,(42 % 12) + 1);
 assert.ok(calcSkyNow(swe,new Date('2026-12-27T12:00:00Z')).mansion.id >= 1);
 assert.equal(firdariaTimeline(false,2000,26).periods[0].main,1);
 assert.equal(profectionAt(0,12).house,1);
});

test('Arayüzde hiçbir kitap, yazar veya kaynak adı geçmez (telif koruması)',()=>{
 const bannedSources = /Kenzü|Marifetname|Şemsü|Avanzâde|Avanzade|Bîrûnî|Biruni|İbn Haldun|İbn Arabî|İbn Arabi|Eyuboğlu|Cafer-i|Seyyid Süleyman|Nagihan|DergiPark|Kitâb-ı|İloğlu|Ebû Ma|Ebu Ma|Ankaravî|Ankaravi|Kabîsî|Kabisi|Müneccimbaşı|Tefhîm|Fütûhât|Mukaddime|Kaynaklar\s*&|Kaynakça/i;
 const files = ['src/index.html','src/app.js','src/zodiac-data.js','src/synthesis.js','src/compatibility.js','src/ebced-readings.js','src/hours.js','src/mansions.js','src/card.js','src/pdf.js'];
 for(const f of files){
  const content = readFileSync(f,'utf8');
  assert.doesNotMatch(content,bannedSources,`${f} içinde yasak kaynak/kitap/yazar adı bulundu`);
 }
});

test('Yorumlar sade İstanbul Türkçesidir (Osmanlıca jargon, muğlak söz ve korkutucu dil yok)',()=>{
 const bannedJargon = /\b(Hamel|Sevr|Cevzâ|Seretân|Esed|Sünbüle|Mîzân|Akreb|Kavs|Cedî|Delv|Hût|Ahlât-ı|Safravî|Sevdavî|Demevî|Balgamî|Münkalib|Mübtaz|Firdârât|Sâl-hudâ|Menâzil|Sihâm|Nehârî|Leylî|Talip|Matlup|Saîd|Nahs|Mümteziç|Kalde)\b/;
 const bannedHedges = /\b(olabilir|belki|muhtemelen|çoğu zaman|bazen|sanki)\b/i;
 const bannedScary = /\b(ölüm yaşı|kesin boşan|muska yaz|büyü yap|cin çarp|kesin ihanet)\b/i;

 const texts = [
  ...ZODIAC.flatMap(x=>[x.core,x.temperamentDetail,x.expectation,x.parenting,x.doAndDont,x.male,x.female,x.love,x.work,x.social,x.gifts,x.luck,x.balance]),
  ...Object.values(MARRIAGE_MOD9).flatMap(m=>[m.summary,m.gift,m.home,m.money,m.future]),
  ...Object.values(ROOT_NUMBERS).flatMap(r=>[r.essence,r.strength,r.balance,r.brand,r.baby]),
  ...MANSIONS.map(m=>m.reading),
  ...PLANETS_SIMPLE.map(x=>x.nowText)
 ];

 for(const t of texts){
  assert.ok(t.length >= 80, `Metin çok kısa: ${t}`);
  assert.doesNotMatch(t,bannedJargon,`Anlaşılmaz teknik/Osmanlıca terim bulundu: ${t}`);
  assert.doesNotMatch(t,bannedHedges,`Yasak muğlak ifade bulundu: ${t}`);
  assert.doesNotMatch(t,bannedScary,`Yasak korkutucu ifade bulundu: ${t}`);
 }
});
