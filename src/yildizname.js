// Kişisel Yıldızname Hesaplama Motoru (Ad + Anne Adı + Cinsiyet)
import {calcEbced,combineEbced} from './ebced.js';
import {ELEMENTS,PLANETS_SIMPLE,getZodiacById} from './zodiac-data.js';
import {matchEsma} from './esma-data.js';

export function analyzePersonal({
 name,
 motherName,
 gender='general',
 teMerbuta=400,
 sedde=1,
 rawNameArabic='',
 rawMotherArabic=''
}){
 const person = calcEbced(name,{teMerbuta,sedde,rawArabic:rawNameArabic||undefined});
 const mother = calcEbced(motherName,{teMerbuta,sedde,rawArabic:rawMotherArabic||undefined});
 if(!person.kebir || !mother.kebir){
  throw new Error('Hem kendi adını hem anne adını eksiksiz yazmalısın.');
 }
 const combined = combineEbced(person,mother);
 const sign = getZodiacById(combined.mod12);
 const element = ELEMENTS[sign.element];
 const ruler = PLANETS_SIMPLE.find(p=>p.id===sign.planetId) || PLANETS_SIMPLE[0];
 const friends = sign.friends.map(id=>getZodiacById(id));
 const foes = sign.foes.map(id=>getZodiacById(id));
 const esmaPersonal = matchEsma(person.kebir);
 const esmaCombined = matchEsma(combined.kebir);

 const ec = combined.elementCounts;
 const totalLetters = ec.ates + ec.toprak + ec.hava + ec.su || 1;
 const letterElements = ['ates','toprak','hava','su']
  .map(k=>({id:k,label:ELEMENTS[k].label,count:ec[k],pct:Math.round((ec[k]/totalLetters)*100)}))
  .sort((a,b)=>b.count - a.count);

 const genderReading = gender==='male' ? sign.male : gender==='female' ? sign.female : null;

 return {
  person,
  mother,
  combined,
  gender,
  sign,
  element,
  ruler,
  friends,
  foes,
  mansionIndex:combined.mod28,
  esmaPersonal,
  esmaCombined,
  letterElements,
  genderReading
 };
}
