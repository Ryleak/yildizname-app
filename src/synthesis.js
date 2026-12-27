// Sentez Motoru: İsim + Anne Adı + Kök Sayı + Harf Elementi + İsteğe Bağlı Doğum Gökyüzü
// Tüm katmanları arka planda birleştirir ve okura tekrarsız, derin, sade İstanbul Türkçesiyle 7-8 bölümlü tek rapor sunar.
import {ELEMENTS,PLANETS_SIMPLE,ZODIAC} from './zodiac-data.js';
import {ROOT_NUMBERS} from './ebced-readings.js';

const ELEMENT_CROSS = {
 'ates-ates':'İsminin harfleri de burcun gibi ateş ağırlıklı; bu durum karar hızını ve cesaretini ikiye katlıyor, ancak sabırsız çıkışlara karşı kendini özellikle frenlemen gerekiyor.',
 'ates-toprak':'Burcun ateşin hızını taşırken isminin harflerindeki toprak ağırlığı seni dengeliyor; hem ilk adımı atacak cesarete hem de başladığın işi kalıcı düzene oturtacak sabra sahipsin.',
 'ates-hava':'Ateş burcunla isminin hava ağırlığı birbirini besliyor; aklına gelen fikri hızla söze ve eyleme dökebiliyorsun, enerjini tek bir ana hedefe topladığında sonuç hemen gelir.',
 'ates-su':'Dışarıda ateş gibi hızlı ve kararlı görünürken isminin su ağırlığı iç dünyanda derin bir hassasiyet taşıyor; kırıldığında bunu belli etmeden sessizce geri çekilme eğilimin buradan geliyor.',
 'toprak-ates':'Dışarıdan ağırbaşlı, sabırlı ve temkinli görünürsün; ama isminin içindeki ateş ağırlığı seni hareketsiz bırakmaz, karar verdiğin anda çevreni şaşırtan bir hızla öne atılırsın.',
 'toprak-toprak':'Hem burcun hem isminin harfleri toprak ağırlıklı; sabrın, güvenilirliğin ve uzun vadeli düzen kurma gücün olağanüstü sağlam, tek sınavın değişime gereğinden fazla direnmemek.',
 'toprak-hava':'Toprak burcunun sağlamlığı isminin hava canlılığıyla yumuşuyor; hem ayakların yere basıyor hem de yeni fikirleri ve insan ilişkilerini akıcı biçimde yönetebiliyorsun.',
 'toprak-su':'Toprak burcunla isminin su ağırlığı birbirini besleyen en verimli birleşimlerden biri; pratik aklın güçlü sezginle birleştiği için hem işinde hem yuvanda bereketli sonuçlar alırsın.',
 'hava-ates':'Hava burcunun hızlı zekâsı isminin ateş enerjisiyle birleşiyor; fikri yalnızca konuşmada bırakmayıp cesaretle hayata geçiren girişken bir yapın var.',
 'hava-toprak':'Zihnin hava gibi hızlı ve meraklı çalışsa da isminin toprak ağırlığı seni dağılmaktan koruyor; fikirlerini somut planlara ve kalıcı kazanca dönüştürme gücün yüksek.',
 'hava-hava':'Hem burcun hem harflerin hava ağırlıklı; öğrenme hızın, sohbet gücün ve bağlantı kurma becerin çok yüksek, dağılmamak için günlük önceliklerini üçe indirmen sana büyük güç katar.',
 'hava-su':'Dışarıda konuşkan ve akılcı görünsen de isminin su ağırlığı kalbinde derin bir sezgi ve kırılganlık taşıyor; karar alırken mantığınla iç sesini birlikte dinlediğinde hiç yanılmazsın.',
 'su-ates':'İç dünyanda derin ve hassas bir su mizacı taşırken isminin ateş ağırlığı gerektiğinde güçlü bir koruma refleksi ve net bir duruş ortaya çıkarıyor.',
 'su-toprak':'Su burcunun güçlü sezgisi isminin toprak sağlamlığıyla buluşuyor; duyguların seni savurmuyor, aksine ailene ve işine kalıcı güven veren olgun bir dayanağa dönüşüyor.',
 'su-hava':'Su burcunun derin hissiyatı isminin hava açıklığıyla birleşiyor; başkalarının içine attığı duyguları sen hem sezebilir hem de anlaşılır cümlelerle ifade edebilirsin.',
 'su-su':'Hem burcun hem harflerin su ağırlıklı; sezgilerin, merhametin ve hafızan son derece keskin, başkalarının dertlerini üstlenirken kendi sınırlarını koruman en önemli dengen.'
};

const YEAR_FOCUS_SIMPLE = [
 'Bu yılın ana konusu doğrudan sensin: duruşunu, dış görüntünü, kararlarını ve hayatında yeni bir sayfa açacak kişisel adımlarını netleştiriyorsun.',
 'Bu yılın ana konusu para, gelir düzeni ve emeğinin gerçek karşılığını almak. Gereksiz giderleri kesip kazancını somut bir temele oturtmak ön planda.',
 'Bu yılın ana konusu iletişim, öğrenme, yazışmalar, kısa yolculuklar ve yakın çevre ilişkileri. Yeni bir eğitim ya da sözleşme gündemine oturuyor.',
 'Bu yılın ana konusu ev, aile, taşınma, mülk ve köklerin. Yaşam alanını düzenlemek ve aile içi bağları güçlendirmek bütün yılın eksenini kuruyor.',
 'Bu yılın ana konusu aşk, keyif, yaratıcılık ve gönülden gelen üretimler. Hayattan zevk aldığın işlere ve özel hayatına daha çok yer açıyorsun.',
 'Bu yılın ana konusu günlük çalışma düzeni, iş alışkanlıkları ve beden sağlığına özen göstermek. Dağınık rutinleri topladığında büyük bir ferahlık geliyor.',
 'Bu yılın ana konusu ikili ilişkiler, evlilik ve iş ortaklıkları. Mevcut bağlar netleşiyor; dengesiz şartlar konuşularak yeni bir zemine oturuyor.',
 'Bu yılın ana konusu ortak bütçe, borçların kapanması, miras veya derin güven meseleleri. Eski bir maddi ya da duygusal defter temiz biçimde kapanıyor.',
 'Bu yılın ana konusu uzak yolculuklar, yeni şehirler, yüksek eğitim ve ufkunu büyüten adımlar. Alıştığın dar çevrenin dışına çıkmak sana yeni kapılar açıyor.',
 'Bu yılın ana konusu kariyer, itibar ve toplumsal görünürlük. Uzun süredir verdiğin emeğin karşılığını alacağın, sorumluluğunun artacağı bir yıl.',
 'Bu yılın ana konusu dostluk çevresi, ekipler ve uzun vadeli gelecek hedefleri. Doğru insanlarla yan yana gelmek tek başına yapacağından çok daha hızlı sonuç veriyor.',
 'Bu yılın ana konusu sadeleşme, dinlenme ve perde arkasında yeni bir döneme hazırlanma. Seni yoran eski yükleri sessizce bırakmak önümüzdeki yılın önünü açıyor.'
];

const CHAPTER_SIMPLE = {
 0:'Güneş dönemindesin: görünür olmak, kendi imzanı atmak ve liderlik sorumluluğu almak öne çıkıyor.',
 1:'Ay dönemindesin: ev, aile, iç huzur ve duygusal güven kurmak bu yılların temel ihtiyacı.',
 2:'Merkür dönemindesin: öğrenme, yazma, ticaret, iletişim ve yeni beceriler edinme yıllarındasın.',
 3:'Venüs dönemindesin: ilişkiler, uyum, sanat, estetik ve hayattan keyif alma kapıları daha rahat açılıyor.',
 4:'Mars dönemindesin: yüksek tempo, cesur hamleler ve kendi sınırlarını net biçimde savunma yıllarındasın.',
 5:'Jüpiter dönemindesin: büyüme, bereket, yeni şehirler, eğitim ve uzun vadeli fırsatların genişlediği bir dönemdesin.',
 6:'Satürn dönemindesin: sabır, kalıcı yapı kurma, olgunlaşma ve gereksiz yüklerden arınma yıllarındasın.',
 10:'Yön değişimi dönemindesin: seni büyüten yeni çevrelere ve alışılmışın dışındaki fırsatlara doğru çekiliyorsun.',
 11:'Sadeleşme dönemindesin: artık sana hizmet etmeyen eski alışkanlıkları ve gereksiz yükleri geride bırakıyorsun.'
};

const BIRTH_WEEKDAY_NOTE = [
 'Pazar günü doğduğun için Güneş’in sıcaklığı seni öne çıkarır; kendi sözünü açıkça söylediğinde ve sorumluluk aldığında çevrenin saygısını hızla kazanırsın.',
 'Pazartesi günü doğduğun için Ay’ın sezgisi seni korur; insanları içten okur, aile ve güven bağlarını kurduğunda çok verimli yaşarsın.',
 'Salı günü doğduğun için Mars’ın hızı ve cesareti kanında vardır; bekleyen işleri ilk sen çözer, zorlukta geri adım atmazsın.',
 'Çarşamba günü doğduğun için Merkür’ün kıvrak zekâsı elini güçlendirir; konuşma, yazı, eğitim ve ticaret kapıları sana doğal olarak açık durur.',
 'Perşembe günü doğduğun için Jüpiter’in genişliği ve bereketi yolunu açar; büyük hedefler koyduğunda ve cömert davrandığında fırsatlar büyür.',
 'Cuma günü doğduğun için Venüs’ün zarafeti ve uyum gücü sende belirgindir; güzel ilişkiler, sanat ve gönül kazanma konusunda doğal bir şansın vardır.',
 'Cumartesi günü doğduğun için Satürn’ün sabrı ve dayanıklılığı seni sağlamlaştırır; zaman ilerledikçe birikimin, itibarın ve sözünün ağırlığı düzenli yükselir.'
];

const ELEMENT_FAMILY_NOTE = {
 ates:'Ev içinde canlı, hareketli ve açık sözlü bir aile ortamı kurarsın; sevdiklerinin önünde dağ gibi durur, pasif beklemek yerine sorunları hemen çözersin.',
 toprak:'Evinin huzurunu, sofrasını ve maddi güvencesini her şeyin önüne koyarsın; ailenin tüm fertleri zor zamanlarda senin sakinliğine ve sağlamlığına yaslanır.',
 hava:'Evde konuşkan, meraklı ve neşeli bir ortam kurarsın; aile içinde baskı kurmak yerine fikir alışverişiyle ve ortak sohbetle bağ kurmayı seçersin.',
 su:'Aile bağları senin için hayatın kalbidir; evdekilerin moralini sözsüz anlar, sıcak ve koruyucu bir yuva duygusunu yıllarca yaşatırsın.'
};

export function synthesizePersonalReport(personal, zayice = null, birthWeekday = null){
 const {person,sign,element,ruler,friends,foes,letterElements,genderReading,esmaPersonal} = personal;
 const dominantLetterEl = letterElements[0]?.id || sign.element;
 const crossNote = ELEMENT_CROSS[`${sign.element}-${dominantLetterEl}`] || '';
 const nameRoot = ROOT_NUMBERS[person.vasat];

 // 1. Üst Özet
 let overview = `${person.input}, adın ve anne adın birlikte hesaplandığında Yıldızname burcun ${sign.name}, grubun ${element.label} ve yönetici gezegenin ${ruler.name} çıkıyor. ${crossNote}`;
 if(zayice){
  const sunS = zayice.planets[0].sign;
  const moonS = zayice.planets[1].sign;
  const ascS = zayice.asc.sign;
  overview += sunS.id === sign.id
   ? ` Doğum gökyüzünde de Güneş’in ${sunS.name} burcunda yer aldığı için isminle doğum anın aynı yönde çalışıyor; bu da karakterinde tutarlı ve güçlü bir bütünlük oluşturuyor.`
   : ` Doğum gökyüzünde Güneş’in ${sunS.name}, Ay’ın ${moonS.name} ve Yükselen’in ${ascS.name} burcunda; bu yüzden ${sign.name} mizacın dışarıya ${ascS.name} duruşuyla yansırken iç dünyanda ${moonS.name} duygusallığı ağır basıyor.`;
 }

 // 2. Karakterin, Huyun ve Suyun
 const characterParagraphs = [sign.core, sign.temperamentDetail];
 if(genderReading) characterParagraphs.push(genderReading);
 if(birthWeekday !== null && BIRTH_WEEKDAY_NOTE[birthWeekday]){
  characterParagraphs.push(BIRTH_WEEKDAY_NOTE[birthWeekday]);
 }
 if(zayice){
  const topPlanet = PLANETS_SIMPLE.find(p=>p.id===zayice.mubtaz.id);
  const sectSentence = zayice.isDay
   ? 'Gündüz doğduğun için olayları açık sahnede, görünür hedefler ve net planlar üzerinden yönetmek sana daha doğal gelir.'
   : 'Gece doğduğun için sezgilerin, iç gözlemin ve perde arkasından kurduğun sakin stratejiler seni en doğru kararlara götürür.';
  characterParagraphs.push(`${sectSentence} Doğum haritanda en baskın çalışan gezegen ${topPlanet.name}; bu yüzden hayatındaki büyük dönüm noktalarında ${topPlanet.name} niteliği belirleyici olur.`);
 }

 // 3. Parladığın Yetenekler ve Şans Kapıların
 const giftParagraphs = [
  sign.gifts,
  `Kendi adının taşıdığı ${person.vasat} kök sayısı (${nameRoot.title.toLowerCase()}) sana ayrı bir destek katmanı ekliyor. ${nameRoot.strength}`
 ];

 // 4. Aşk, Evlilik ve İlişkide Beklentilerin
 const loveParagraphs = [sign.love, sign.expectation];
 if(zayice){
  const marriageLot = zayice.lots.find(l=>l.id==='nikah');
  const moonS = zayice.planets[1].sign;
  loveParagraphs.push(`Doğum anında Ay’ın ${moonS.name}, evlilik göstergenin ise ${marriageLot.sign.name} burcunda yer alması duygusal güven ihtiyacını belirginleştiriyor. Ev içinde ${moonS.name} burcunun aradığı sıcaklığı bulduğunda ve ${marriageLot.sign.name} dengesiyle iletişim kurduğunda ilişkinin ömrü çok uzun olur.`);
 }

 // 5. Aile Düzeni ve Çocuklara Yaklaşımın
 const familyParagraphs = [
  sign.parenting,
  `${ELEMENT_FAMILY_NOTE[sign.element]} Kendi kurduğun yuvada ${sign.name} burcunun doğasına uygun olarak sevgiyi hem sorumlulukla hem açık iletişimle birleştirdiğinde evin bereketi ve huzuru yıllarca sürer.`
 ];

 // 6. İş, Para ve Bereket Yolun
 const workParagraphs = [sign.work, sign.luck];
 if(zayice){
  const fortuneLot = zayice.lots.find(l=>l.id==='saadet');
  workParagraphs.push(`Doğum gökyüzündeki bereket göstergen ${fortuneLot.sign.name} burcunda yerleşiyor; bu alanın gerektirdiği sabırlı ve planlı adımları attığında emeğin çok daha rahat karşılık bulur.`);
 }

 // 7. İnsan İlişkilerin, Benzerlerin ve Zıtların
 const friendList = friends.map(f=>`${f.name} (${ELEMENTS[f.element].label})`).join(', ');
 const foeList = foes.map(f=>`${f.name} (${ELEMENTS[f.element].label})`).join(' ve ');
 const socialParagraphs = [
  sign.social,
  `Mizaç olarak aynı frekansta buluştuğun ve birlikte üretmekten keyif aldığın burçlar ${friendList}. Buna karşılık ${foeList} burçlarıyla tempo ve üslup zıtlığı daha çabuk hissedilir; onlarla dostluk ya da iş kurarken sınırları ve beklentileri baştan açık konuşmak gereksiz gerilimi önler.`
 ];

 // 8. Sana Ne İyi Gelir, Ne Doğrudur? (+ varsa Dönem ve Yıl Odağı)
 const esmaShow = esmaPersonal?.exact?.length ? esmaPersonal.exact[0] : esmaPersonal?.nearest;
 const adviceParagraphs = [
  sign.doAndDont,
  `${sign.balance} ${nameRoot.balance}`,
  `Haftanın sana en rahat akan günü ${sign.day}. Önemli görüşmelerini, yeni adımlarını ve kişisel kararlarını bu güne koymak ritmini destekler; doğal renklerden ${sign.color.toLowerCase()}, taşlardan ise ${sign.stone.toLowerCase()} mizacınla uyumludur.${esmaShow ? ` İsminin sayısal karşılığına en yakın manevi anlam ${esmaShow.name} ("${esmaShow.meaning}") kavramında toplanır.` : ''}`
 ];

 const sections = [
  {id:'karakter',title:'Karakterin, Huyun ve Suyun',paragraphs:characterParagraphs},
  {id:'yetenek',title:'Parladığın Yetenekler ve Şans Kapıların',paragraphs:giftParagraphs},
  {id:'ask',title:'Aşk, Evlilik ve İlişkide Beklentilerin',paragraphs:loveParagraphs},
  {id:'aile',title:'Aile Düzeni ve Çocuklara Yaklaşımın',paragraphs:familyParagraphs},
  {id:'is',title:'İş, Para ve Bereket Yolun',paragraphs:workParagraphs},
  {id:'cevre',title:'İnsan İlişkilerin, Benzerlerin ve Zıtların',paragraphs:socialParagraphs},
  {id:'rehber',title:'Sana Ne İyi Gelir, Ne Doğrudur?',paragraphs:adviceParagraphs}
 ];

 if(zayice){
  const timingParagraphs = [];
  if(zayice.profection){
   const yFocus = YEAR_FOCUS_SIMPLE[(zayice.profection.house - 1) % 12];
   const yRuler = PLANETS_SIMPLE.find(p=>p.id===zayice.profection.ruler.id);
   timingParagraphs.push(`${zayice.profection.age} yaş döngünde ${yFocus} Yılın ana tonunu ${yRuler.name} yönettiği için kararlarını bu yönde sadeleştirmek önünü açar.`);
  }
  if(zayice.firdaria?.activeMain){
   const chText = CHAPTER_SIMPLE[zayice.firdaria.activeMain.main] || '';
   const span = zayice.firdaria.activeMain.startYear
    ? `${zayice.firdaria.activeMain.startYear}–${zayice.firdaria.activeMain.endYear}`
    : `${zayice.firdaria.activeMain.startAge}–${zayice.firdaria.activeMain.endAge} yaş`;
   timingParagraphs.push(`Uzun vadeli yaşam çizginde (${span}) ${chText}`);
  }
  if(timingParagraphs.length){
   sections.push({id:'donem',title:'Şu Anki Yaşam Dönemin ve Yılın Odağı',paragraphs:timingParagraphs});
  }
 }

 const highlights = [
  {label:'Yıldızname Burcun',value:sign.name},
  {label:'Element Grubun',value:element.label},
  {label:'Yönetici Gezegen',value:ruler.name},
  {label:'İsim Kök Sayın',value:`${person.vasat} · ${nameRoot.title.split(',')[0]}`},
  {label:'Uğurlu Günün',value:sign.day}
 ];
 if(zayice){
  highlights.push({label:'Doğum Güneş / Yükselen',value:`${zayice.planets[0].sign.name} / ${zayice.asc.sign.name}`});
 }

 return {
  title:`${person.input} · ${sign.name}`,
  subtitle:zayice
   ? `${element.label} grubu · ${ruler.name} yönetimi · Doğum: ${zayice.planets[0].sign.name} Güneş, ${zayice.asc.sign.name} Yükselen`
   : `${element.label} grubu · ${ruler.name} yönetimi · ${sign.day} günü destekli`,
  overview,
  highlights,
  sections,
  quickFacts:{
   day:sign.day,
   color:sign.color,
   stone:sign.stone,
   friends:friends.map(f=>f.name).join(', '),
   foes:foes.map(f=>f.name).join(' ve ')
  }
 };
}

export function getSimplePlanet(id){
 return PLANETS_SIMPLE.find(p=>p.id===id) || PLANETS_SIMPLE[0];
}

export function getSignByIndex(idx){
 return ZODIAC[((idx%12)+12)%12];
}
