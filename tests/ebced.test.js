import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calcEbced,combineEbced,mod1} from '../src/ebced.js';

test('Klasik referans isimlerin Ebced-i Kebîr değerleri doğrudur',()=>{
 const cases = [
  ['Mehmet',92],
  ['Muhammed',92],
  ['Ahmet',53],
  ['Ali',110],
  ['Hasan',118],
  ['Hüseyin',128],
  ['Fatma',530],
  ['Ayşe',781],
  ['Zeynep',69],
  ['Meryem',290],
  ['Elif',111],
  ['Ömer',310],
  ['Osman',661],
  ['İbrahim',259],
  ['Yusuf',156],
  ['Mustafa',229]
 ];
 for(const [name,expected] of cases){
  const r = calcEbced(name);
  assert.equal(r.kebir,expected,`${name} için beklenen ${expected}, gelen ${r.kebir} (${r.arabic})`);
  assert.equal(r.source,'dict');
 }
});

test('Te-i Merbûta ekol farkı (400 vs 5) doğru çalışır',()=>{
 const f400 = calcEbced('Fatma',{teMerbuta:400});
 const f5 = calcEbced('Fatma',{teMerbuta:5});
 assert.equal(f400.kebir,530);
 assert.equal(f5.kebir,135);
 assert.equal(f400.kebir - f5.kebir,395);
});

test('Şedde tek ve çift ekol farkı doğru çalışır',()=>{
 const s1 = calcEbced('مُحَمَّد',{sedde:1});
 const s2 = calcEbced('مُحَمَّد',{sedde:2});
 assert.equal(s1.kebir,92);
 assert.equal(s2.kebir,132); // Mim(40) tekrar sayılır
});

test('Ebced-i Kebîr mod 12 ile Ebced-i Sagîr mod 12 her zaman özdeştir',()=>{
 for(const name of ['Mehmet','Fatma','Ayşe','Ali','Hasan','Hüseyin','Zeynep','Ahmet Can','Süleyman','Gamze']){
  const r = calcEbced(name);
  assert.equal(mod1(r.kebir,12),mod1(r.sagir,12),`${name} için Kebîr ve Sagîr mod 12 eşit olmalı`);
 }
});

test('Çift isim ve anne adı birleştirme çalışır',()=>{
 const p = calcEbced('Ahmet Can');
 assert.equal(p.kebir,53 + 54);
 const m = calcEbced('Fatma');
 const sum = combineEbced(p,m);
 assert.equal(sum.kebir,107 + 530);
 assert.equal(sum.mod12,mod1(637,12)); // 637 % 12 = 1 -> Hamel (Koç)
 assert.equal(sum.mod12,1);
});

test('Sözlükte olmayan Türkçe isimler kural tabanlı çevrilir ve boş dönmez',()=>{
 const r = calcEbced('Kıvançer');
 assert.equal(r.source,'rule');
 assert.ok(r.kebir > 0);
 assert.ok(r.mod12 >= 1 && r.mod12 <= 12);
});

test('TÜİK popüler ve ünlü isimler sözlükte tekrarsız biçimde yer alır',async ()=>{
 const {readFileSync} = await import('node:fs');
 const raw = readFileSync('src/names-dict.js','utf8');
 const keys = [...raw.matchAll(/([a-zçğıöşüâîû]+):'/g)].map(m=>m[1]);
 assert.equal(keys.length, new Set(keys).size, 'names-dict.js içinde tekrar eden anahtar olmamalı');
 for(const nm of ['Alparslan','Göktuğ','Defne','Asel','Zümra','Alya','Umay','Eymen','Miran','Atlas','Mustafa Kemal','Zübeyde']){
  const r = calcEbced(nm);
  assert.equal(r.source,'dict',`${nm} sözlükten çözülmeli`);
  assert.ok(r.kebir > 0);
 }
});
