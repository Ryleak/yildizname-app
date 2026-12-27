// Yıldızname Uygulaması — Sade, sentezlenmiş, detaylı ve tekrarsız arayüz kontrolcüsü
import {analyzePersonal} from './yildizname.js';
import {synthesizePersonalReport} from './synthesis.js';
import {analyzeCompatibility} from './compatibility.js';
import {analyzeEbcedDetail,compareEbcedPair} from './ebced-readings.js';
import {planetaryHours} from './hours.js';
import {ZODIAC,ELEMENTS} from './zodiac-data.js';
import {renderZayiceSvg} from './wheel.js';
import {drawShareCard} from './card.js';
import {exportReportPdf} from './pdf.js';

const $ = id => document.getElementById(id);
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const DEFAULT_CITY = {name:'Istanbul',country:'TR',lat:41.01384,lon:28.94966,zone:'Europe/Istanbul'};
let CITIES = [DEFAULT_CITY];
const selectedCities = {p:{...DEFAULT_CITY},h:{...DEFAULT_CITY}};

let lastPersonalArgs = null;
let lastCompatArgs = null;
let lastEbcedArgs = null;

// Web Worker köprüsü
let worker = null;
let reqId = 0;
const pending = new Map();
function askWorker(type,payload){
 if(!worker){
  worker = new Worker(new URL('./worker.js',import.meta.url),{type:'module'});
  worker.onmessage = ({data})=>{
   const cb = pending.get(data.id);
   if(!cb) return;
   pending.delete(data.id);
   if(data.ok) cb.resolve(data.result);
   else cb.reject(new Error(data.error));
  };
 }
 const id = ++reqId;
 return new Promise((resolve,reject)=>{
  pending.set(id,{resolve,reject});
  worker.postMessage({id,type,payload});
 });
}

async function loadCities(){
 try{
  const res = await fetch('./cities.json');
  const raw = await res.json();
  CITIES = raw.map(r=>({name:r[0],country:r[1],lat:r[2],lon:r[3],zone:r[4],alt:r[5]||''}));
 }catch{
  CITIES = [
   DEFAULT_CITY,
   {name:'Ankara',country:'TR',lat:39.91987,lon:32.85427,zone:'Europe/Istanbul',alt:''},
   {name:'Izmir',country:'TR',lat:38.41273,lon:27.13838,zone:'Europe/Istanbul',alt:'İzmir'},
   {name:'Bursa',country:'TR',lat:40.19559,lon:29.06013,zone:'Europe/Istanbul',alt:''}
  ];
 }
}

function normSearch(s){
 return String(s||'').replace(/İ/g,'i').replace(/I/g,'i').replace(/ı/g,'i')
  .toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
}

function bindCityPicker(prefix,inputId,listId,onPick){
 const inp = $(inputId);
 const box = $(listId);
 inp.addEventListener('input',()=>{
  const q = normSearch(inp.value.trim());
  if(q.length < 2){ box.hidden = true; return; }
  const hits = [];
  for(const c of CITIES){
   if(normSearch(c.name).includes(q) || (c.alt && normSearch(c.alt).includes(q))){
    hits.push(c);
    if(hits.length >= 10) break;
   }
  }
  if(!hits.length){ box.hidden = true; return; }
  box.innerHTML = hits.map((c,i)=>`<button type="button" class="city-opt" data-i="${i}">${esc(c.name)}${c.alt?` (${esc(c.alt)})`:''}, ${esc(c.country)}</button>`).join('');
  box.hidden = false;
  box.querySelectorAll('.city-opt').forEach(btn=>{
   btn.addEventListener('click',()=>{
    const c = hits[Number(btn.dataset.i)];
    selectedCities[prefix] = c;
    inp.value = `${c.name}, ${c.country}`;
    box.hidden = true;
    if(onPick) onPick(c);
   });
  });
 });
 document.addEventListener('click',e=>{
  if(!box.contains(e.target) && e.target !== inp) box.hidden = true;
 });
}

function localToUtc(dateStr,timeStr,zone,lon){
 const [y,m,d] = dateStr.split('-').map(Number);
 const [hh,mm] = (timeStr||'12:00').split(':').map(Number);
 if(window.moment && window.moment.tz){
  const mt = window.moment.tz(`${dateStr} ${timeStr||'12:00'}`,'YYYY-MM-DD HH:mm',zone);
  const utc = mt.clone().utc();
  return {
   utcYear:utc.year(),utcMonth:utc.month()+1,utcDay:utc.date(),
   utcHour:utc.hour() + utc.minute()/60 + utc.second()/3600
  };
 }
 const offsetMin = zone==='Europe/Istanbul' ? 180 : Math.round((lon/15)*60);
 const dt = new Date(Date.UTC(y,m-1,d,hh,mm) - offsetMin*60000);
 return {
  utcYear:dt.getUTCFullYear(),utcMonth:dt.getUTCMonth()+1,utcDay:dt.getUTCDate(),
  utcHour:dt.getUTCHours() + dt.getUTCMinutes()/60
 };
}

function tzOffsetForDate(dateStr,zone,lon){
 if(window.moment && window.moment.tz){
  return window.moment.tz(`${dateStr} 12:00`,'YYYY-MM-DD HH:mm',zone).utcOffset();
 }
 return zone==='Europe/Istanbul' ? 180 : Math.round((lon/15)*60);
}

function nowPartsInZone(zone,lon){
 const now = new Date();
 if(window.moment && window.moment.tz){
  const m = window.moment.tz(now,zone);
  return {
   year:m.year(),month:m.month()+1,day:m.date(),
   dateStr:m.format('YYYY-MM-DD'),
   tzOffsetMin:m.utcOffset(),
   nowMinutes:m.hour()*60 + m.minute() + m.second()/60
  };
 }
 const off = zone==='Europe/Istanbul' ? 180 : Math.round((lon/15)*60);
 const loc = new Date(now.getTime() + off*60000);
 return {
  year:loc.getUTCFullYear(),month:loc.getUTCMonth()+1,day:loc.getUTCDate(),
  dateStr:loc.toISOString().slice(0,10),
  tzOffsetMin:off,
  nowMinutes:loc.getUTCHours()*60 + loc.getUTCMinutes()
 };
}

function switchTab(tab){
 document.querySelectorAll('main > section').forEach(s=>s.hidden = (s.id !== 'tab-'+tab));
 document.querySelectorAll('#topNav button').forEach(b=>{
  if(b.dataset.tab === tab) b.setAttribute('aria-current','page');
  else b.removeAttribute('aria-current');
 });
 if(tab === 'hours') renderHoursView();
 if(tab === 'guide' && !$('guideBody').innerHTML) renderGuide(0);
 window.scrollTo({top:0,behavior:'instant'});
}

// Paylaşım kartı
let currentCard = null;
let currentCardFmt = 'post';
function openShare(payload){
 currentCard = payload;
 refreshCard();
 $('shareDialog').showModal();
}
function refreshCard(){
 if(!currentCard) return;
 const url = drawShareCard({...currentCard,includeName:$('cardShowName').checked,format:currentCardFmt});
 $('cardPreview').src = url;
 $('cardDownload').href = url;
 $('cardDownload').download = `yildizname-${currentCardFmt}.png`;
}

const letterChips = res => `<div class="letters-row">${res.letters.map(l=>`<div class="l-chip"><b>${esc(l.ch)}</b><span>${l.kebir}</span></div>`).join('')}</div>`;

// 1. KİŞİSEL YILDIZNAME
async function runPersonal(args){
 lastPersonalArgs = args;
 const errBox = $('personalError');
 errBox.classList.remove('show');
 try{
  const personal = analyzePersonal(args);
  let zayice = null;
  let birthWeekday = null;
  if(args.birthDate){
   const [by,bm,bd] = args.birthDate.split('-').map(Number);
   birthWeekday = new Date(Date.UTC(by,bm-1,bd)).getUTCDay();
   const c = args.city || DEFAULT_CITY;
   const u = localToUtc(args.birthDate,args.birthTime || '12:00',c.zone,c.lon);
   const birthYear = Number(args.birthDate.slice(0,4));
   const age = (Date.now() - new Date(args.birthDate+'T12:00:00Z').getTime()) / (365.2425*86400000);
   zayice = await askWorker('zayice',{
    ...u,lat:c.lat,lon:c.lon,city:`${c.name}, ${c.country}`,
    birthYear,currentAge:age >= 0 ? age : null
   });
  }
  const rep = synthesizePersonalReport(personal,zayice,birthWeekday);
  const esmaShow = personal.esmaPersonal?.exact?.length ? personal.esmaPersonal.exact[0] : personal.esmaPersonal?.nearest;

  const jumpHtml = rep.sections.map(s=>`<a href="#psec-${s.id}">${esc(s.title)}</a>`).join('');
  const sectionsHtml = rep.sections.map(s=>`
   <section class="story-sec" id="psec-${s.id}">
    <h2>${esc(s.title)}</h2>
    ${s.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}
   </section>`).join('');

  const techZayice = zayice ? `
   <h3>Doğum gökyüzü çemberi ve konumlar</h3>
   ${renderZayiceSvg(zayice)}
   <div class="table-wrap"><table class="clean">
    <thead><tr><th>Gezegen</th><th>Konum</th><th>Ev</th></tr></thead>
    <tbody>${zayice.planets.map(p=>`<tr><td>${esc(p.name)}${p.retro?' (Geri)':''}</td><td>${esc(p.degText)}</td><td>${p.house}. Ev</td></tr>`).join('')}</tbody>
   </table></div>` : '';

  const printableBody = `
   <div class="pills">${rep.highlights.map(h=>`<span class="pill">${esc(h.label)}: ${esc(h.value)}</span>`).join('')}</div>
   <div class="lead-box">${esc(rep.overview)}</div>
   ${sectionsHtml}
   <div class="facts">
    <div><strong>Uğurlu gün:</strong> ${esc(rep.quickFacts.day)}</div>
    <div><strong>Uyumlu renk:</strong> ${esc(rep.quickFacts.color)}</div>
    <div><strong>Doğal taş:</strong> ${esc(rep.quickFacts.stone)}</div>
    <div><strong>En rahat anlaştığın burçlar:</strong> ${esc(rep.quickFacts.friends)}</div>
   </div>
  `;

  const out = $('personalReport');
  out.innerHTML = `
   <div class="report-top no-print">
    <button type="button" class="back-btn" id="btnBackPersonal">← Bilgileri düzenle</button>
    <div class="report-actions">
     <button type="button" class="act-btn hi" id="btnSharePersonal">Kartını paylaş</button>
     <button type="button" class="act-btn" id="btnPdfPersonal">PDF indir</button>
     <button type="button" class="act-btn" id="btnCopyPersonal">Özeti kopyala</button>
    </div>
   </div>

   <div class="report-head">
    <h1>${esc(rep.title)}</h1>
    <p class="report-sub">${esc(rep.subtitle)}</p>
    <div class="pill-row">${rep.highlights.map(h=>`<span class="pill">${esc(h.label)}: <strong>${esc(h.value)}</strong></span>`).join('')}</div>
   </div>

   <div class="lead-quote">${esc(rep.overview)}</div>
   <nav class="jump-links no-print" aria-label="Bölümler">${jumpHtml}</nav>

   ${sectionsHtml}

   <div class="facts-strip">
    <div><small>Uğurlu günün</small><strong>${esc(rep.quickFacts.day)}</strong></div>
    <div><small>Uyumlu rengin</small><strong>${esc(rep.quickFacts.color)}</strong></div>
    <div><small>Doğal taşın</small><strong>${esc(rep.quickFacts.stone)}</strong></div>
    <div><small>Rahat anlaştığın burçlar</small><strong>${esc(rep.quickFacts.friends)}</strong></div>
   </div>

   <details class="tech">
    <summary>Hesap ayrıntısı (harf değerleri ve isteğe bağlı ayarlar)</summary>
    <div class="tech-body">
     <p><strong>${esc(personal.person.input)}</strong> (${personal.person.arabic}) = <strong>${personal.person.kebir}</strong> · Kök sayı: <strong>${personal.person.vasat}</strong></p>
     ${letterChips(personal.person)}
     <p><strong>${esc(personal.mother.input)}</strong> (${personal.mother.arabic}) = <strong>${personal.mother.kebir}</strong></p>
     ${letterChips(personal.mother)}
     <p><strong>Toplam:</strong> ${personal.person.kebir} + ${personal.mother.kebir} = <strong>${personal.combined.kebir}</strong> · 12'ye bölümünden kalan: <strong>${personal.combined.mod12} (${esc(personal.sign.name)})</strong>.</p>
     ${esmaShow ? `<p><strong>İsim sayısı karşılığı:</strong> ${esc(esmaShow.name)} (${esmaShow.ebced}) — ${esc(esmaShow.meaning)}.</p>` : ''}
     <div class="split-2" style="margin-top:14px">
      <div class="field">
       <label for="techTe">Son harf (ة) hesabı</label>
       <select id="techTe">
        <option value="400" ${args.teMerbuta!==5?'selected':''}>400 (Yaygın usul)</option>
        <option value="5" ${args.teMerbuta===5?'selected':''}>5 (Alternatif usul)</option>
       </select>
      </div>
      <div class="field">
       <label for="techSedde">Tekrarlı harf işareti</label>
       <select id="techSedde">
        <option value="1" ${args.sedde!==2?'selected':''}>Tek sayılır</option>
        <option value="2" ${args.sedde===2?'selected':''}>Çift sayılır</option>
       </select>
      </div>
     </div>
     ${techZayice}
    </div>
   </details>
  `;

  $('personalEntry').hidden = true;
  out.hidden = false;
  window.scrollTo({top:0,behavior:'smooth'});

  $('btnBackPersonal').addEventListener('click',()=>{
   out.hidden = true;
   $('personalEntry').hidden = false;
   window.scrollTo({top:0,behavior:'smooth'});
  });
  $('btnSharePersonal').addEventListener('click',()=>{
   openShare({
    title:personal.sign.name,
    subtitle:`${personal.element.label} elementi · ${personal.ruler.name} · ${personal.sign.day}`,
    badge:'Yıldızname Özeti',
    body:rep.overview,
    meta:`Uyumlu burçlar: ${rep.quickFacts.friends}`,
    personLabel:personal.person.input
   });
  });
  $('btnPdfPersonal').addEventListener('click',()=>exportReportPdf(`Yıldızname · ${personal.person.input}`, printableBody));
  $('btnCopyPersonal').addEventListener('click',async e=>{
   const txt = `${rep.title}\n${rep.overview}\n\n${rep.sections.map(s=>`${s.title}\n${s.paragraphs.join(' ')}`).join('\n\n')}`;
   try{ await navigator.clipboard.writeText(txt); e.target.textContent = 'Kopyalandı'; setTimeout(()=>e.target.textContent='Özeti kopyala',1800); }catch{}
  });
  $('techTe')?.addEventListener('change',e=>runPersonal({...lastPersonalArgs,teMerbuta:Number(e.target.value)}));
  $('techSedde')?.addEventListener('change',e=>runPersonal({...lastPersonalArgs,sedde:Number(e.target.value)}));
 }catch(err){
  errBox.textContent = err.message;
  errBox.classList.add('show');
 }
}

function handlePersonalSubmit(e){
 e.preventDefault();
 const gender = document.querySelector('input[name="pGender"]:checked')?.value || 'general';
 runPersonal({
  name:$('pName').value.trim(),
  motherName:$('pMother').value.trim(),
  gender,teMerbuta:400,sedde:1,
  birthDate:$('pBirthDate').value,
  birthTime:$('pBirthTime').value || '12:00',
  city:selectedCities.p
 });
}

// 2. EŞ VE İLİŞKİ UYUMU
function runCompat(args){
 lastCompatArgs = args;
 const errBox = $('compatError');
 errBox.classList.remove('show');
 try{
  const r = analyzeCompatibility(args);
  const syn = r.synthesized;
  const jumpHtml = syn.sections.map(s=>`<a href="#csec-${s.id}">${esc(s.title)}</a>`).join('');
  const sectionsHtml = syn.sections.map(s=>`
   <section class="story-sec" id="csec-${s.id}">
    <h2>${esc(s.title)}</h2>
    ${s.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}
   </section>`).join('');

  const printableBody = `
   <div class="pills">
    <span class="pill">${esc(r.p1.name.input)}: ${esc(r.p1.sign.name)} (${esc(r.p1.element.label)})</span>
    <span class="pill">${esc(r.p2.name.input)}: ${esc(r.p2.sign.name)} (${esc(r.p2.element.label)})</span>
    <span class="pill">Uyum: %${syn.overallScore}</span>
   </div>
   <div class="lead-box">${esc(syn.overview)}</div>
   ${sectionsHtml}
  `;

  const out = $('compatReport');
  out.innerHTML = `
   <div class="report-top no-print">
    <button type="button" class="back-btn" id="btnBackCompat">← Yeni uyum bak</button>
    <div class="report-actions">
     <button type="button" class="act-btn hi" id="btnShareCompat">Kartını paylaş</button>
     <button type="button" class="act-btn" id="btnPdfCompat">PDF indir</button>
     <button type="button" class="act-btn" id="btnCopyCompat">Özeti kopyala</button>
    </div>
   </div>

   <div class="report-head">
    <h1>${esc(r.p1.name.input)} &amp; ${esc(r.p2.name.input)}</h1>
    <p class="report-sub">${esc(r.elementMatch.label)}</p>
    <div class="pill-row">
     <span class="pill"><strong>${esc(r.p1.name.input)}:</strong> ${esc(r.p1.sign.name)} · ${esc(r.p1.element.label)} grubu</span>
     <span class="pill"><strong>${esc(r.p2.name.input)}:</strong> ${esc(r.p2.sign.name)} · ${esc(r.p2.element.label)} grubu</span>
    </div>
   </div>

   <div class="score-box">
    <div class="score-top">
     <strong>${esc(syn.verdict)}</strong>
     <strong>%${syn.overallScore}</strong>
    </div>
    <div class="score-track"><div class="score-bar" style="width:${syn.overallScore}%"></div></div>
   </div>

   <div class="lead-quote">${esc(syn.overview)}</div>
   <nav class="jump-links no-print" aria-label="Bölümler">${jumpHtml}</nav>

   ${sectionsHtml}

   <details class="tech">
    <summary>Hesap ayrıntısı</summary>
    <div class="tech-body">
     <p><strong>${esc(r.p1.name.input)}</strong> (${r.p1.name.arabic} = ${r.p1.name.kebir})${r.p1.mother?` + ${esc(r.p1.mother.input)} (${r.p1.mother.kebir})`:''} → ${esc(r.p1.sign.name)} · Kök sayı: ${r.p1.name.vasat}</p>
     <p><strong>${esc(r.p2.name.input)}</strong> (${r.p2.name.arabic} = ${r.p2.name.kebir})${r.p2.mother?` + ${esc(r.p2.mother.input)} (${r.p2.mother.kebir})`:''} → ${esc(r.p2.sign.name)} · Kök sayı: ${r.p2.name.vasat}</p>
     <p>Evlilik döngüsü kalanı: <strong>${r.marriage.bakiye}</strong> · Denge oranları: <strong>${r.rim.r1} / ${r.rim.r2}</strong> · Element eşleşmesi: <strong>${esc(r.elementMatch.label)}</strong>.</p>
     <label style="display:inline-flex;align-items:center;gap:8px;margin-top:8px;cursor:pointer">
      <input type="checkbox" id="techCompatMothers" ${args.includeMothers?'checked':''}> Evlilik hesabına anne adlarını da kat
     </label>
    </div>
   </details>
  `;

  $('compatEntry').hidden = true;
  out.hidden = false;
  window.scrollTo({top:0,behavior:'smooth'});

  $('btnBackCompat').addEventListener('click',()=>{
   out.hidden = true;
   $('compatEntry').hidden = false;
   window.scrollTo({top:0,behavior:'smooth'});
  });
  $('btnShareCompat').addEventListener('click',()=>{
   openShare({
    title:`${r.p1.name.input} & ${r.p2.name.input}`,
    subtitle:`${syn.verdict} · %${syn.overallScore}`,
    badge:`${r.p1.sign.name} × ${r.p2.sign.name}`,
    body:syn.overview,
    meta:r.elementMatch.label,
    personLabel:args.mode==='work'?'İş Ortaklığı Uyumu':'Eş ve İlişki Uyumu'
   });
  });
  $('btnPdfCompat').addEventListener('click',()=>exportReportPdf(`Eş ve İlişki Uyumu · ${r.p1.name.input} & ${r.p2.name.input}`, printableBody));
  $('btnCopyCompat').addEventListener('click',async e=>{
   const txt = `${r.p1.name.input} & ${r.p2.name.input} (${syn.verdict} · %${syn.overallScore})\n${syn.overview}\n\n${syn.sections.map(s=>`${s.title}\n${s.paragraphs.join(' ')}`).join('\n\n')}`;
   try{ await navigator.clipboard.writeText(txt); e.target.textContent = 'Kopyalandı'; setTimeout(()=>e.target.textContent='Özeti kopyala',1800); }catch{}
  });
  $('techCompatMothers')?.addEventListener('change',e=>runCompat({...lastCompatArgs,includeMothers:e.target.checked}));
 }catch(err){
  errBox.textContent = err.message;
  errBox.classList.add('show');
 }
}

function handleCompatSubmit(e){
 e.preventDefault();
 const mode = document.querySelector('input[name="cMode"]:checked')?.value || 'love';
 runCompat({
  p1Name:$('cName1').value.trim(),
  p1Mother:$('cMother1').value.trim(),
  p2Name:$('cName2').value.trim(),
  p2Mother:$('cMother2').value.trim(),
  mode,includeMothers:false
 });
}

// 3. EBCED HESAPLA VE YORUMLA
function runEbced(args){
 lastEbcedArgs = args;
 const errBox = $('ebcedError');
 errBox.classList.remove('show');
 try{
  const r = analyzeEbcedDetail(args);
  const cmp = args.compareWith ? compareEbcedPair(args, args.compareWith) : null;
  const compareBlock = cmp ? `
   <section class="story-sec" style="padding:18px 20px;background:var(--wash);border-radius:16px">
    <h2>İki İsim Kıyaslaması · ${esc(cmp.a.calc.input)} (${cmp.a.calc.kebir}) ve ${esc(cmp.b.calc.input)} (${cmp.b.calc.kebir})</h2>
    <p>${esc(cmp.summary)}</p>
    <div class="split-2" style="margin-top:12px">
     <div><strong>${esc(cmp.a.calc.input)}</strong> · Ebced ${cmp.a.calc.kebir} · Kök ${cmp.a.rootNo} · ${esc(cmp.a.sign.name)} · ${esc(cmp.a.topEl.label)} (%${cmp.a.topEl.pct})</div>
     <div><strong>${esc(cmp.b.calc.input)}</strong> · Ebced ${cmp.b.calc.kebir} · Kök ${cmp.b.rootNo} · ${esc(cmp.b.sign.name)} · ${esc(cmp.b.topEl.label)} (%${cmp.b.topEl.pct})</div>
    </div>
   </section>` : '';
  const jumpHtml = r.sections.map(s=>`<a href="#esec-${s.id}">${esc(s.title)}</a>`).join('');
  const sectionsHtml = r.sections.map(s=>`
   <section class="story-sec" id="esec-${s.id}">
    <h2>${esc(s.title)}</h2>
    ${s.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}
   </section>`).join('');

  const elBars = `<div class="el-bars">${r.elDist.map(e=>`
   <div class="el-bar-item">
    <small>${esc(e.label)} harfleri</small>
    <strong>%${e.pct}</strong>
    <div class="el-bar-track"><div class="el-bar-fill" style="width:${e.pct}%"></div></div>
   </div>`).join('')}</div>`;

  const printableBody = `
   <div class="pills">
    <span class="pill">Ebced Toplamı: ${r.calc.kebir}</span>
    <span class="pill">Kök Sayı: ${r.rootNo}</span>
    <span class="pill">Burç Etkisi: ${esc(r.sign.name)}</span>
    <span class="pill">Baskın Element: ${esc(r.topEl.label)}</span>
   </div>
   <div class="lead-box">${esc(r.overview)}</div>
   ${sectionsHtml}
  `;

  const out = $('ebcedReport');
  out.innerHTML = `
   <div class="report-top no-print">
    <button type="button" class="back-btn" id="btnBackEbced">← Yeni ebced hesapla</button>
    <div class="report-actions">
     <button type="button" class="act-btn hi" id="btnShareEbced">Kartını paylaş</button>
     <button type="button" class="act-btn" id="btnPdfEbced">PDF indir</button>
     <button type="button" class="act-btn" id="btnCopyEbced">Özeti kopyala</button>
    </div>
   </div>

   <div class="report-head">
    <h1>${esc(r.calc.input)} · Ebced ${r.calc.kebir}</h1>
    <p class="report-sub">${esc(r.ctxLabel)} · Kök sayı ${r.rootNo} · ${esc(r.sign.name)} (${esc(r.planet.name)})</p>
    <div class="pill-row">
     <span class="pill">Ebced Toplamı: <strong>${r.calc.kebir}</strong></span>
     <span class="pill">Kök Sayı: <strong>${r.rootNo}</strong></span>
     <span class="pill">Burç Etkisi: <strong>${esc(r.sign.name)}</strong></span>
     <span class="pill">Baskın Harf: <strong>${esc(r.topEl.label)} (%${r.topEl.pct})</strong></span>
     <span class="pill">Destekli Gün: <strong>${esc(r.sign.day)}</strong></span>
    </div>
   </div>

   <div class="lead-quote">${esc(r.overview)}</div>
   ${compareBlock}
   ${elBars}
   <nav class="jump-links no-print" aria-label="Bölümler">${jumpHtml}</nav>

   ${sectionsHtml}

   <details class="tech">
    <summary>Hesap ayrıntısı (harf dökümü ve elle düzeltme)</summary>
    <div class="tech-body">
     <p><strong>Çözülen yazım:</strong> ${esc(r.calc.arabic)} · Toplam: <strong>${r.calc.kebir}</strong> · Küçük toplam: <strong>${r.calc.sagir}</strong></p>
     ${letterChips(r.calc)}
     <div class="split-2" style="margin-top:14px">
      <div class="field">
       <label for="eTechTe">Son harf (ة) hesabı</label>
       <select id="eTechTe">
        <option value="400" ${args.teMerbuta!==5?'selected':''}>400 (Yaygın usul)</option>
        <option value="5" ${args.teMerbuta===5?'selected':''}>5 (Alternatif usul)</option>
       </select>
      </div>
      <div class="field">
       <label for="eTechSedde">Tekrarlı harf işareti</label>
       <select id="eTechSedde">
        <option value="1" ${args.sedde!==2?'selected':''}>Tek sayılır</option>
        <option value="2" ${args.sedde===2?'selected':''}>Çift sayılır</option>
       </select>
      </div>
     </div>
     <div class="field" style="margin-top:6px">
      <label for="eTechArabic">Arapça harfleri elle düzenle <small>Enter’a basınca yenilenir</small></label>
      <input id="eTechArabic" type="text" dir="rtl" value="${esc(r.calc.arabic)}">
     </div>
    </div>
   </details>
  `;

  $('ebcedEntry').hidden = true;
  out.hidden = false;
  window.scrollTo({top:0,behavior:'smooth'});

  $('btnBackEbced').addEventListener('click',()=>{
   out.hidden = true;
   $('ebcedEntry').hidden = false;
   window.scrollTo({top:0,behavior:'smooth'});
  });
  $('btnShareEbced').addEventListener('click',()=>{
   openShare({
    title:`${r.calc.input} · ${r.calc.kebir}`,
    subtitle:`Kök Sayı ${r.rootNo} · ${r.root.title}`,
    badge:r.ctxLabel,
    body:r.overview,
    meta:`Baskın Element: ${r.topEl.label} · Burç: ${r.sign.name} · Gün: ${r.sign.day}`,
    personLabel:r.calc.input
   });
  });
  $('btnPdfEbced').addEventListener('click',()=>exportReportPdf(`Ebced Analizi · ${r.calc.input}`, printableBody));
  $('btnCopyEbced').addEventListener('click',async e=>{
   const txt = `${r.calc.input} · Ebced ${r.calc.kebir} (Kök ${r.rootNo})\n${r.overview}\n\n${r.sections.map(s=>`${s.title}\n${s.paragraphs.join(' ')}`).join('\n\n')}`;
   try{ await navigator.clipboard.writeText(txt); e.target.textContent = 'Kopyalandı'; setTimeout(()=>e.target.textContent='Özeti kopyala',1800); }catch{}
  });
  $('eTechTe')?.addEventListener('change',e=>runEbced({...lastEbcedArgs,teMerbuta:Number(e.target.value)}));
  $('eTechSedde')?.addEventListener('change',e=>runEbced({...lastEbcedArgs,sedde:Number(e.target.value)}));
  $('eTechArabic')?.addEventListener('keydown',e=>{
   if(e.key==='Enter'){
    e.preventDefault();
    runEbced({...lastEbcedArgs,rawArabic:e.target.value.trim()});
   }
  });
 }catch(err){
  errBox.textContent = err.message;
  errBox.classList.add('show');
 }
}

function handleEbcedSubmit(e){
 e.preventDefault();
 const context = document.querySelector('input[name="eCtx"]:checked')?.value || 'person';
 runEbced({
  input:$('eInput').value.trim(),
  compareWith:$('eCompare').value.trim(),
  context,teMerbuta:400,sedde:1,rawArabic:''
 });
}

// 4. CANLI GÖKYÜZÜ VE GÜNÜN SAATLERİ
let cachedSky = null;
async function getSky(){
 if(!cachedSky){
  try{ cachedSky = await askWorker('skyNow',{iso:new Date().toISOString()}); }
  catch{ cachedSky = null; }
 }
 return cachedSky;
}

async function renderLivePreview(){
 const c = DEFAULT_CITY;
 const np = nowPartsInZone(c.zone,c.lon);
 const ph = planetaryHours({year:np.year,month:np.month,day:np.day,lat:c.lat,lon:c.lon,tzOffsetMin:np.tzOffsetMin,nowMinutes:np.nowMinutes});
 const cur = ph.current || ph.hours[0];
 const sky = await getSky();

 $('livePreviewTitle').textContent = `${cur.startLabel} – ${cur.endLabel} · ${cur.planet.windowTitle}`;
 $('livePreviewText').textContent = cur.planet.nowText;
 $('livePreviewMeta').innerHTML = `
  <span class="pill ${cur.status}">${esc(cur.statusLabel)}</span>
  <span class="pill">${esc(cur.planet.name)} saati</span>
  ${sky ? `<span class="pill">${esc(sky.mansion.title)}</span>` : ''}
 `;
}

async function renderHoursView(){
 const c = selectedCities.h;
 const inp = $('hDate');
 const np = nowPartsInZone(c.zone,c.lon);
 if(!inp.value) inp.value = np.dateStr;
 const dateStr = inp.value;
 const [year,month,day] = dateStr.split('-').map(Number);
 const tzOffsetMin = tzOffsetForDate(dateStr,c.zone,c.lon);
 const isToday = dateStr === np.dateStr;
 const ph = planetaryHours({year,month,day,lat:c.lat,lon:c.lon,tzOffsetMin,nowMinutes:isToday ? np.nowMinutes : null});
 const sky = isToday ? await getSky() : null;

 const bw = ph.bestWindows;
 const rows = ph.hours.map(h=>`
  <tr class="${h.isCurrent?'live-row':''}">
   <td><strong>${h.startLabel} – ${h.endLabel}</strong><br><small style="color:var(--muted)">${h.periodLabel} ${h.hourNo}. dilim</small></td>
   <td><span class="pill ${h.status}">${esc(h.statusLabel)}</span></td>
   <td><strong>${esc(h.planet.windowTitle)}</strong><br><span style="color:var(--muted);font-size:.86rem">${esc(h.planet.nowText)}</span></td>
  </tr>`).join('');

 $('hoursContent').innerHTML = `
  ${ph.current ? `
   <div class="lead-quote" style="margin-top:0">
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px">
     <strong>Şu an: ${ph.current.startLabel} – ${ph.current.endLabel}</strong>
     <span class="pill ${ph.current.status}">${esc(ph.current.statusLabel)}</span>
     <span class="pill">${esc(ph.current.planet.name)}</span>
    </div>
    <div>${esc(ph.current.planet.nowText)}</div>
   </div>` : ''}

  ${sky ? `
   <div class="story-sec" style="margin-bottom:24px">
    <h2>Bugünün genel akışı: ${esc(sky.mansion.title)}</h2>
    <p>${esc(sky.mansion.reading)} <strong>Öne çıkan işler:</strong> ${esc(sky.mansion.goodFor)}.</p>
   </div>` : ''}

  <div class="best-grid">
   <div class="best-card"><small>Önemli başlangıçlar</small><strong>${esc(bw.bestStarts.join(' · ') || '—')}</strong></div>
   <div class="best-card"><small>Konuşma ve barışma</small><strong>${esc(bw.bestTalks.join(' · ') || '—')}</strong></div>
   <div class="best-card"><small>Yazışma, hesap ve iş</small><strong>${esc(bw.bestWork.join(' · ') || '—')}</strong></div>
  </div>

  <p style="font-size:.86rem;color:var(--muted);margin-bottom:10px">${esc(ph.weekdayName)} · Gün doğumu ${ph.sunriseLabel}, gün batımı ${ph.sunsetLabel}</p>
  <div class="table-wrap"><table class="clean">
   <thead><tr><th>Saat aralığı</th><th>Durum</th><th>Neye uygun?</th></tr></thead>
   <tbody>${rows}</tbody>
  </table></div>
 `;
}

// 5. SADE BURÇ REHBERİ
function renderGuide(idx){
 const tabs = $('signTabs');
 tabs.innerHTML = ZODIAC.map((s,i)=>`<button type="button" class="sign-tab" data-i="${i}" aria-pressed="${i===idx}">${s.symbol} ${esc(s.name)}</button>`).join('');
 tabs.querySelectorAll('.sign-tab').forEach(b=>b.addEventListener('click',()=>renderGuide(Number(b.dataset.i))));

 const s = ZODIAC[idx];
 const el = ELEMENTS[s.element];
 const friends = s.friends.map(id=>ZODIAC[id-1].name).join(', ');
 const foes = s.foes.map(id=>ZODIAC[id-1].name).join(' ve ');

 $('guideBody').innerHTML = `
  <article style="max-width:72ch">
   <div class="report-head">
    <h2 style="font-size:1.8rem;margin-bottom:6px">${s.symbol} ${esc(s.name)}</h2>
    <p class="report-sub">${esc(el.label)} elementi · ${esc(s.planet)} · Uğurlu gün: ${esc(s.day)} · ${esc(s.dates)}</p>
   </div>
   <section class="story-sec"><h2>Temel mizaç, huy ve su</h2><p>${esc(s.core)}</p><p>${esc(s.temperamentDetail)}</p></section>
   <section class="story-sec"><h2>Parlayan yetenekler ve şans kapıları</h2><p>${esc(s.gifts)}</p><p>${esc(s.luck)}</p></section>
   <section class="story-sec"><h2>Kadınlarda öne çıkan yanlar</h2><p>${esc(s.female)}</p></section>
   <section class="story-sec"><h2>Erkeklerde öne çıkan yanlar</h2><p>${esc(s.male)}</p></section>
   <section class="story-sec"><h2>Aşk, evlilik ve ilişkide beklentisi</h2><p>${esc(s.love)}</p><p>${esc(s.expectation)}</p></section>
   <section class="story-sec"><h2>Aile ve çocuklara yaklaşımı</h2><p>${esc(s.parenting)}</p></section>
   <section class="story-sec"><h2>İş ve para</h2><p>${esc(s.work)}</p></section>
   <section class="story-sec"><h2>Çevre, denge ve ona ne iyi gelir?</h2><p>${esc(s.social)} En rahat anlaştığı burçlar ${esc(friends)}; tempo farkı yaşadığı burçlar ${esc(foes)}.</p><p>${esc(s.doAndDont)}</p><p>${esc(s.balance)}</p></section>
  </article>
 `;
}

function toggleTheme(){
 const dark = document.documentElement.classList.toggle('dark');
 $('btnTheme').textContent = dark ? 'Açık tema' : 'Koyu tema';
 $('btnTheme').setAttribute('aria-pressed',String(dark));
}

async function init(){
 await loadCities();
 bindCityPicker('p','pCitySearch','pCityList');
 bindCityPicker('h','hCitySearch','hCityList',()=>renderHoursView());

 document.querySelectorAll('#topNav button').forEach(b=>b.addEventListener('click',()=>switchTab(b.dataset.tab)));
 document.querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>switchTab(b.dataset.jump)));
 $('brandLink').addEventListener('click',e=>{e.preventDefault();switchTab('personal');});
 $('btnTheme').addEventListener('click',toggleTheme);

 $('personalForm').addEventListener('submit',handlePersonalSubmit);
 $('compatForm').addEventListener('submit',handleCompatSubmit);
 $('ebcedForm').addEventListener('submit',handleEbcedSubmit);
 $('hDate').addEventListener('change',renderHoursView);

 $('cardFmtPost').addEventListener('click',()=>{
  currentCardFmt='post';
  $('cardFmtPost').setAttribute('aria-pressed','true');
  $('cardFmtStory').setAttribute('aria-pressed','false');
  refreshCard();
 });
 $('cardFmtStory').addEventListener('click',()=>{
  currentCardFmt='story';
  $('cardFmtPost').setAttribute('aria-pressed','false');
  $('cardFmtStory').setAttribute('aria-pressed','true');
  refreshCard();
 });
 $('cardShowName').addEventListener('change',refreshCard);

 document.querySelectorAll('[data-personal-sample]').forEach(btn=>{
  btn.addEventListener('click',()=>{
   const [nm,mo,gn,bd,bt] = btn.dataset.personalSample.split('|');
   $('pName').value = nm;
   $('pMother').value = mo;
   const gr = document.querySelector(`input[name="pGender"][value="${gn}"]`);
   if(gr) gr.checked = true;
   $('pBirthDate').value = bd || '';
   $('pBirthTime').value = bt || '12:00';
   const city = bd ? {name:'Thessaloniki',country:'GR',lat:40.64361,lon:22.93086,zone:'Europe/Athens'} : selectedCities.p;
   runPersonal({name:nm,motherName:mo,gender:gn,teMerbuta:400,sedde:1,birthDate:bd||'',birthTime:bt||'12:00',city});
  });
 });
 $('btnSampleCompat').addEventListener('click',()=>{
  $('cName1').value = 'Ali';
  $('cMother1').value = 'Fatma';
  $('cName2').value = 'Zeynep';
  $('cMother2').value = 'Ayşe';
  runCompat({p1Name:'Ali',p1Mother:'Fatma',p2Name:'Zeynep',p2Mother:'Ayşe',mode:'love',includeMothers:false});
 });
 document.querySelectorAll('[data-ebced-sample]').forEach(btn=>{
  btn.addEventListener('click',()=>{
   const [val,ctx,cmp] = btn.dataset.ebcedSample.split('|');
   $('eInput').value = val;
   $('eCompare').value = cmp || '';
   const r = document.querySelector(`input[name="eCtx"][value="${ctx}"]`);
   if(r) r.checked = true;
   runEbced({input:val,compareWith:cmp||'',context:ctx,teMerbuta:400,sedde:1,rawArabic:''});
  });
 });

 renderLivePreview();
}

init();
