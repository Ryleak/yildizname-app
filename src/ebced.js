// Ebced-i Kebîr, Ebced-i Sagîr ve Osmanlıca imla motoru.
import {NAMES_DICT} from './names-dict.js';

export const ARABIC_LETTERS = {
 'ا':{name:'Elif',kebir:1,element:'ates',dotted:false},
 'أ':{name:'Elif',kebir:1,element:'ates',dotted:false},
 'إ':{name:'Elif',kebir:1,element:'ates',dotted:false},
 'آ':{name:'Elif',kebir:1,element:'ates',dotted:false},
 'ء':{name:'Hemze',kebir:1,element:'ates',dotted:false},
 'ب':{name:'Be',kebir:2,element:'toprak',dotted:true},
 'پ':{name:'Pe (Be)',kebir:2,element:'toprak',dotted:true},
 'ج':{name:'Cim',kebir:3,element:'hava',dotted:true},
 'چ':{name:'Çim (Cim)',kebir:3,element:'hava',dotted:true},
 'د':{name:'Dal',kebir:4,element:'su',dotted:false},
 'ه':{name:'He',kebir:5,element:'ates',dotted:false},
 'ة':{name:'Te-i Merbûta',kebir:400,altKebir:5,element:'toprak',dotted:true},
 'و':{name:'Vav',kebir:6,element:'toprak',dotted:false},
 'ؤ':{name:'Vav (Hemzeli)',kebir:6,element:'toprak',dotted:false},
 'ز':{name:'Ze',kebir:7,element:'hava',dotted:true},
 'ژ':{name:'Je (Ze)',kebir:7,element:'hava',dotted:true},
 'ح':{name:'Ha',kebir:8,element:'su',dotted:false},
 'ط':{name:'Tı',kebir:9,element:'ates',dotted:false},
 'ي':{name:'Ye',kebir:10,element:'toprak',dotted:true},
 'ى':{name:'Ye (Maksûre)',kebir:10,element:'toprak',dotted:false},
 'ئ':{name:'Ye (Hemzeli)',kebir:10,element:'toprak',dotted:true},
 'ك':{name:'Kef',kebir:20,element:'hava',dotted:false},
 'ک':{name:'Kef',kebir:20,element:'hava',dotted:false},
 'گ':{name:'Gef (Kef)',kebir:20,element:'hava',dotted:false},
 'ڭ':{name:'Sağır Kef',kebir:20,element:'hava',dotted:false},
 'ل':{name:'Lam',kebir:30,element:'su',dotted:false},
 'م':{name:'Mim',kebir:40,element:'ates',dotted:false},
 'ن':{name:'Nun',kebir:50,element:'toprak',dotted:true},
 'س':{name:'Sin',kebir:60,element:'hava',dotted:false},
 'ع':{name:'Ayın',kebir:70,element:'su',dotted:false},
 'ف':{name:'Fe',kebir:80,element:'ates',dotted:true},
 'ص':{name:'Sad',kebir:90,element:'toprak',dotted:false},
 'ق':{name:'Kaf',kebir:100,element:'hava',dotted:true},
 'ر':{name:'Rı',kebir:200,element:'su',dotted:false},
 'ش':{name:'Şın',kebir:300,element:'ates',dotted:true},
 'ت':{name:'Te',kebir:400,element:'toprak',dotted:true},
 'ث':{name:'Se',kebir:500,element:'hava',dotted:true},
 'خ':{name:'Hı',kebir:600,element:'su',dotted:true},
 'ذ':{name:'Zel',kebir:700,element:'ates',dotted:true},
 'ض':{name:'Dad',kebir:800,element:'toprak',dotted:true},
 'ظ':{name:'Zı',kebir:900,element:'hava',dotted:true},
 'غ':{name:'Gayın',kebir:1000,element:'su',dotted:true}
};

export const EBCED_TABLE = [
 ['ا','Elif',1,1,'Ateş'],['ب','Be',2,2,'Toprak'],['ج','Cim',3,3,'Hava'],['د','Dal',4,4,'Su'],
 ['ه','He',5,5,'Ateş'],['و','Vav',6,6,'Toprak'],['ز','Ze',7,7,'Hava'],['ح','Ha',8,8,'Su'],
 ['ط','Tı',9,9,'Ateş'],['ي','Ye',10,10,'Toprak'],['ك','Kef',20,8,'Hava'],['ل','Lam',30,6,'Su'],
 ['م','Mim',40,4,'Ateş'],['ن','Nun',50,2,'Toprak'],['س','Sin',60,0,'Hava'],['ع','Ayın',70,10,'Su'],
 ['ف','Fe',80,8,'Ateş'],['ص','Sad',90,6,'Toprak'],['ق','Kaf',100,4,'Hava'],['ر','Rı',200,8,'Su'],
 ['ش','Şın',300,0,'Ateş'],['ت','Te',400,4,'Toprak'],['ث','Se',500,8,'Hava'],['خ','Hı',600,0,'Su'],
 ['ذ','Zel',700,4,'Ateş'],['ض','Dad',800,8,'Toprak'],['ظ','Zı',900,0,'Hava'],['غ','Gayın',1000,4,'Su']
];

const SHADDA = '\u0651';
const DIACRITICS = /[\u064B-\u0650\u0652-\u065F\u0670\u0640]/g;
const BACK_VOWELS = /[aıouâû]/;
const VOWELS = /[aeıioöuüâîû]/;

export function normalizeTr(s){
 return String(s||'')
  .replace(/İ/g,'i')
  .replace(/I/g,'ı')
  .toLowerCase()
  .replace(/[^a-zçğıöşüâîû\u0600-\u06FF\s'-]/g,' ')
  .replace(/['-]/g,' ')
  .replace(/\s+/g,' ')
  .trim();
}

export function hasArabic(s){
 return /[\u0600-\u06FF]/.test(String(s||''));
}

// Kural tabanlı Osmanlıca imla çevirici (sözlükte olmayan isimler için)
export function transliterateWord(raw){
 const w = normalizeTr(raw);
 if(!w) return '';
 const back = BACK_VOWELS.test(w);
 let out = '';
 for(let i=0;i<w.length;i++){
  const ch = w[i];
  const prev = i>0 ? w[i-1] : '';
  const next = i<w.length-1 ? w[i+1] : '';
  const first = i===0;
  const last = i===w.length-1;

  if(ch==='a'||ch==='â'){
   out += 'ا';
  } else if(ch==='e'){
   if(first) out += 'ا';
   else if(last) out += 'ه';
   // İç kısa e Osmanlıcada genellikle okutucu olmadan yazılır
  } else if(ch==='ı'||ch==='i'||ch==='î'){
   if(first) out += 'اي';
   else out += 'ي';
  } else if(ch==='o'||ch==='ö'||ch==='u'||ch==='ü'||ch==='û'){
   if(first) out += 'او';
   else out += 'و';
  } else if(ch==='b') out += 'ب';
  else if(ch==='p') out += 'پ';
  else if(ch==='c') out += 'ج';
  else if(ch==='ç') out += 'چ';
  else if(ch==='d') out += 'د';
  else if(ch==='f') out += 'ف';
  else if(ch==='g') out += 'گ';
  else if(ch==='ğ') out += 'غ';
  else if(ch==='h') out += 'ه';
  else if(ch==='j') out += 'ژ';
  else if(ch==='k') out += (back && (!next || BACK_VOWELS.test(next) || !VOWELS.test(next))) ? 'ق' : 'ك';
  else if(ch==='l') out += 'ل';
  else if(ch==='m') out += 'م';
  else if(ch==='n') out += 'ن';
  else if(ch==='r') out += 'ر';
  else if(ch==='s') out += (back && first) ? 'ص' : 'س';
  else if(ch==='ş') out += 'ش';
  else if(ch==='t') out += (back && first) ? 'ط' : 'ت';
  else if(ch==='v'||ch==='w') out += 'و';
  else if(ch==='y') out += 'ي';
  else if(ch==='z') out += 'ز';
  else if(ch==='q') out += 'ق';
  else if(ch==='x') out += 'كس';
  if(prev && false) out += '';
 }
 return out;
}

export function latinToArabic(input){
 const raw = String(input||'').trim();
 if(!raw) return {arabic:'',tokens:[],source:'empty'};
 if(hasArabic(raw)){
  return {arabic:raw,tokens:[{input:raw,arabic:raw,source:'arabic'}],source:'arabic'};
 }
 const norm = normalizeTr(raw);
 if(!norm) return {arabic:'',tokens:[],source:'empty'};
 // Tam ifade sözlükte varsa (örn. "ayşe nur" veya tek kelime)
 if(NAMES_DICT[norm]){
  return {arabic:NAMES_DICT[norm],tokens:[{input:norm,arabic:NAMES_DICT[norm],source:'dict'}],source:'dict'};
 }
 const parts = norm.split(' ').filter(Boolean);
 const tokens = parts.map(p=>{
  if(NAMES_DICT[p]) return {input:p,arabic:NAMES_DICT[p],source:'dict'};
  // Şapkalı harfleri sadeleştirip tekrar dene
  const plain = p.replace(/â/g,'a').replace(/î/g,'i').replace(/û/g,'u');
  if(NAMES_DICT[plain]) return {input:p,arabic:NAMES_DICT[plain],source:'dict'};
  return {input:p,arabic:transliterateWord(p),source:'rule'};
 });
 const sources = new Set(tokens.map(t=>t.source));
 const source = sources.size===1 ? [...sources][0] : 'mixed';
 return {arabic:tokens.map(t=>t.arabic).join(' '),tokens,source};
}

export const mod1 = (n,m)=> n<=0 ? m : ((n-1)%m)+1;

export function calcEbced(input, opts={}){
 const teMerbuta = opts.teMerbuta === 5 ? 5 : 400;
 const sedde = opts.sedde === 2 ? 2 : 1;
 const resolved = opts.rawArabic ? {arabic:String(opts.rawArabic).trim(),tokens:[{input:String(input||''),arabic:String(opts.rawArabic).trim(),source:'arabic'}],source:'arabic'} : latinToArabic(input);
 const cleaned = resolved.arabic.replace(DIACRITICS,'');
 const letters = [];
 let kebir = 0;
 let sagir = 0;
 const elementCounts = {ates:0,toprak:0,hava:0,su:0};
 let dottedCount = 0, undottedCount = 0;

 const chars = Array.from(cleaned);
 for(let i=0;i<chars.length;i++){
  const ch = chars[i];
  if(ch === SHADDA){
   if(sedde === 2 && letters.length){
    const prev = letters[letters.length-1];
    letters.push({...prev,fromShadda:true});
    kebir += prev.kebir;
    sagir += prev.sagir;
    elementCounts[prev.element]++;
    if(prev.dotted) dottedCount++; else undottedCount++;
   }
   continue;
  }
  const info = ARABIC_LETTERS[ch];
  if(!info) continue;
  const val = (ch === 'ة') ? teMerbuta : info.kebir;
  const sag = val % 12;
  letters.push({ch,name:info.name,kebir:val,sagir:sag,element:info.element,dotted:info.dotted});
  kebir += val;
  sagir += sag;
  elementCounts[info.element]++;
  if(info.dotted) dottedCount++; else undottedCount++;
 }

 return {
  input:String(input||'').trim(),
  arabic:resolved.arabic,
  tokens:resolved.tokens,
  source:resolved.source,
  options:{teMerbuta,sedde},
  letters,
  kebir,
  sagir,
  vasat:kebir>0 ? mod1(kebir,9) : 0,
  mod12:kebir>0 ? mod1(kebir,12) : 0,
  mod9:kebir>0 ? mod1(kebir,9) : 0,
  mod7:kebir>0 ? mod1(kebir,7) : 0,
  mod4:kebir>0 ? mod1(kebir,4) : 0,
  mod28:kebir>0 ? mod1(kebir,28) : 0,
  elementCounts,
  dottedCount,
  undottedCount
 };
}

export function combineEbced(a,b){
 const kebir = a.kebir + b.kebir;
 const sagir = a.sagir + b.sagir;
 const elementCounts = {
  ates:a.elementCounts.ates + b.elementCounts.ates,
  toprak:a.elementCounts.toprak + b.elementCounts.toprak,
  hava:a.elementCounts.hava + b.elementCounts.hava,
  su:a.elementCounts.su + b.elementCounts.su
 };
 return {
  kebir,
  sagir,
  mod12:kebir>0 ? mod1(kebir,12) : 0,
  mod9:kebir>0 ? mod1(kebir,9) : 0,
  mod7:kebir>0 ? mod1(kebir,7) : 0,
  mod4:kebir>0 ? mod1(kebir,4) : 0,
  mod28:kebir>0 ? mod1(kebir,28) : 0,
  elementCounts
 };
}
