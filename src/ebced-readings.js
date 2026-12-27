// Ebced Hesapla — Detaylı, tekrarsız, sade İstanbul Türkçesi sentez motoru
// Kişi adı, bebek ismi, marka/işyeri adı ve serbest ifadeler için derin yorum üretir.
import {calcEbced} from './ebced.js';
import {ELEMENTS,PLANETS_SIMPLE,getZodiacById} from './zodiac-data.js';
import {matchEsma} from './esma-data.js';

// 1..9 Kök Sayı (Ebced-i Vasat / Tek Haneli Öz) detaylı yorumları
export const ROOT_NUMBERS = {
 1:{
  title:'Öncülük, Bağımsızlık ve İlk Adım Gücü',
  essence:'Bir sayısı başlangıcın, tek başına yol açmanın ve iz bırakmanın sayısıdır. Bu toplamı taşıyan bir isim çevresine hemen net bir duruş, özgüven ve yön duygusu verir. Başkasının açtığı yoldan yürümek yerine kendi çizgisini kuran, ilk adımı atmaktan çekinmeyen bir kararlılık taşır.',
  strength:'Zor bir ortamda kimin sözünün dinleneceği sorulduğunda gözler doğal olarak bu tarafa döner. Yenilik başlatmak, tek başına sorumluluk üstlenmek, rekabetçi alanlarda hızla fark edilmek ve liderlik güveni oluşturmak bu sayının en parlak hediyesidir.',
  balance:'Her yükü tek omuzda taşımaya kalkmak ve başkalarının hızını yetersiz bulmak zamanla yalnızlık hissi doğurabilir. Gücü paylaşmayı ve dinlemeyi ihmal etmediğinde kurduğu etki yıllarca sarsılmadan kalır.',
  brand:'Marka ve girişim adlarında öncü, akılda kalıcı ve sektörde liderlik iddiası taşıyan çok güçlü bir tını verir. Özellikle yeni bir kategori açan, özgün ürün veya kişisel marka kuran işlerde hızlı tanınırlık sağlar.',
  baby:'Bebek ismi olarak çocuğa küçük yaştan itibaren kendi ayakları üstünde duran, ne istediğini bilen ve girişken bir özgüven verir. Ona erken yaşta küçük seçimler yaptırıp sorumluluk tanımak bu yeteneğini çok güzel besler.'
 },
 2:{
  title:'Uyum, Sezgi ve Gönül Köprüsü',
  essence:'İki sayısı ortaklığın, zarafetin, insanları bir araya getirmenin ve incelikli iletişimin sayısıdır. Bu toplam sert çıkışlardan çok sıcak yakınlık, nezaket ve karşılıklı güven üzerinden işler. Girdiği ortamdaki gerginliği hızla yumuşatan, tarafları aynı masada buluşturan bir ağırlığı vardır.',
  strength:'İnsan ilişkilerinde güven kazanmak, uzun ömürlü dostluk ve evlilik kurmak, ekip içinde kimsenin çözemediği kırgınlıkları tatlılıkla çözmek bu sayının en büyük armağanıdır. İnce zevk, estetik bakış ve vefa duygusu belirgindir.',
  balance:'Herkesi kırmamaya çalışırken kendi isteğini ertelemek ve kararsızlıkta uzun süre kalmak enerjiyi düşürür. Nazik ama net sınırlar çizildiğinde bu uyum gücü hem huzur hem büyük saygı getirir.',
  brand:'Danışmanlık, tasarım, güzellik, düğün-organizasyon, aile ve hizmet odaklı markalarda müşteriye ilk saniyede sıcaklık ve güven hissi verir. Tavsiye yoluyla büyüyen işlerde çok bereketli çalışır.',
  baby:'Bebek ismi olarak merhametli, paylaşımcı, insan halinden anlayan ve sevilen bir mizaç destekler. Sıcak aile sohbetleri ve sanatsal etkinlikler çocuğun doğal yeteneklerini parlatır.'
 },
 3:{
  title:'İfade Gücü, Neşe ve Üretkenlik',
  essence:'Üç sayısı canlılığın, söz ustalığının, yaratıcılığın ve sosyal bereketin sayısıdır. Bu toplamı taşıyan bir isim kolay unutulmaz; bulunduğu yere hareket, iyimserlik ve akıcı bir sohbet havası katar. Fikir üretme, anlatma ve insanları kendine çekme kabiliyeti yüksektir.',
  strength:'Kalabalık ortamlarda rahatça parlamak, zor konuları anlaşılır ve keyifli bir dille aktarmak, sanat ya da ticarette yaratıcı çözümler bulmak bu sayının en güçlü yanlarıdır. Şans kapıları insan bağlantıları ve doğru zamanda kurulan bir sohbet üzerinden hızla açılır.',
  balance:'Aynı anda birden fazla hevese dağılmak ve başlayan işleri son rötuşta bırakmak verimi bölebilir. Üretkenliği düzenli bir takvimle desteklediğinde hem neşesi hem kazancı sürekli büyür.',
  brand:'Medya, eğitim, yemek, moda, iletişim, eğlence ve yaratıcı ajanslarda ağızdan ağıza hızla yayılan, enerjisi yüksek bir marka etkisi yaratır. Reklam ve sosyal medyada dikkat çekmesi kolaydır.',
  baby:'Bebek ismi olarak konuşkan, meraklı, erken öğrenen ve neşesiyle evi canlandıran bir karakteri destekler. Hikâye anlatımı, müzik ve oyunla öğrenme ortamları çocuğa çok iyi gelir.'
 },
 4:{
  title:'Sağlamlık, Güven ve Kalıcı Düzen',
  essence:'Dört sayısı toprağa sağlam basmanın, sözünün eri olmanın, sistem kurmanın ve kalıcı eser bırakmanın sayısıdır. Gösterişli ama çabuk sönen hevesler yerine yıllar geçse de değerini koruyan bir temel taşır. Çevresine ilk bakışta ciddiyet, dürüstlük ve dayanıklılık hissi verir.',
  strength:'Zor ve uzun soluklu işleri sabırla tamamlamak, maddi düzen kurmak, güvenilir bir itibar inşa etmek ve kriz anlarında dağılmadan ayakta kalmak bu sayının en belirgin gücünü oluşturur. Emek verildiğinde bereketi sağlam ve kalıcı olur.',
  balance:'Alışılmış kurallara fazla sıkı sarılmak ve yenilik karşısında temkinli davranmak fırsatları geciktirebilir. Sağlam temeli korurken ufak yeniliklere alan açmak yükselişi hızlandırır.',
  brand:'İnşaat, finans, mühendislik, hukuk, üretim, yazılım altyapısı ve kurumsal hizmetlerde müşterinin gözünü kırpmadan güvenebileceği oturaklı bir marka algısı oluşturur.',
  baby:'Bebek ismi olarak sorumluluk bilinci yüksek, düzenli, güvenilir ve başladığı işi bitiren olgun bir yapıyı destekler. Çocuğa sevgiyle birlikte özgür oyun alanı da tanımak iç dengesini güzelleştirir.'
 },
 5:{
  title:'Hareket, Keşif ve Hızlı Uyum',
  essence:'Beş sayısı özgürlüğün, yolculuğun, ticari kıvraklığın ve değişime hızla ayak uydurmanın sayısıdır. Dar kalıplara ve tekdüzeliğe sığmaz; yeni şehirler, yeni insanlar ve taze fikirlerle beslenir. Olaylara pratik bakışı sayesinde başkalarının tıkandığı yerde hemen alternatif bir yol bulur.',
  strength:'Fırsatları çabuk görmek, farklı kesimlerden insanlarla kolayca anlaşmak, satış ve ticarette ikna gücü göstermek ve değişen şartlara hızla uyum sağlamak bu sayının en parlak armağanlarıdır. Hayatına hareket ve çeşitlilik getirir.',
  balance:'Sabırsızlıkla erken yön değiştirmek ve bitmeye yakın bir işi bırakıp yenisine atlamak birikimi azaltabilir. Özgürlüğü temel bir disiplinle dengelediğinde çok geniş bir etki alanı kurar.',
  brand:'Turizm, e-ticaret, lojistik, teknoloji, hızlı tüketim ve yenilikçi girişimlerde dinamik, modern ve hızla büyümeye açık bir ticari çekim gücü verir.',
  baby:'Bebek ismi olarak meraklı, gezgin ruhlu, çabuk kavrayan ve sosyal ortamlarda hiç çekinmeyen canlı bir kişiliği besler. Spor, doğa gezileri ve yeni beceriler çocuğun özgüvenini artırır.'
 },
 6:{
  title:'Yuva, Sorumluluk ve Bereketli Şefkat',
  essence:'Altı sayısı aile sıcaklığının, koruyuculuğun, güzelliğin ve paylaşılan bereketin sayısıdır. Bu toplamı taşıyan isim çevresine huzur, sahiplenme ve incelikli bir düzen duygusu yayar. İnsanlar bu ismin yanında kendini güvende, anlaşılmış ve değer görmüş hisseder.',
  strength:'Sağlam ve sıcak bir yuva kurmak, sevdiklerini koruyup kollamak, estetik zevki yüksek işler çıkarmak ve topluluk içinde sevilen, saygı duyulan bir konum kazanmak bu sayının en güzel yönleridir. Paylaştıkça artan bir bereket taşır.',
  balance:'Başkalarının derdini kendi önceliğinin önüne koymak ve her şeyi kusursuz yapmaya çalışmak yorgunluk biriktirebilir. Kendine özen göstermeyi ihmal etmediğinde etrafına verdiği huzur iki katına çıkar.',
  brand:'Ev ve dekorasyon, gıda, sağlık, eğitim, bebek-aile ürünleri ve misafirperverlik alanlarında sadık müşteri kitlesi oluşturan, sıcak ve güven verici bir marka kimliği kurar.',
  baby:'Bebek ismi olarak ailesine düşkün, vicdanlı, nazik ve çevresinde kolayca sevilen bir karakteri destekler. Paylaşım ve estetik duyarlılığı küçük yaşta belirginleşir.'
 },
 7:{
  title:'Derinlik, Hikmet ve Keskin Sezgi',
  essence:'Yedi sayısı araştırmanın, iç görünün, seçkinliğin ve olayların ardındaki hakikati kavramanın sayısıdır. Yüzeysel gürültüyle ilgilenmez; baktığı her konuda öze iner, başkalarının görmediği ayrıntıları sessizce çözer. Vakarı ve dingin ağırlığıyla bulunduğu yerde özel bir saygı uyandırır.',
  strength:'Yüksek analiz gücü, isabetli önsezi, uzmanlık gerektiren alanlarda derinleşmek ve az konuşup öz söyleyerek güven kazanmak bu sayının en değerli hediyeleridir. Kaliteli ve seçkin çevrelerde takdir görür.',
  balance:'Fazla içine kapanmak ve insanları kolay kolay yanına yaklaştırmamak yalnızlık duvarı örebilir. Derin bilgisini ve sıcaklığını güvendiği kişilerle paylaştığında hem gönlü hem yolu genişler.',
  brand:'Araştırma, yazılım, akademi, sağlık, hukuk, strateji ve niş lüks ürünlerde uzmanlık, kalite ve seçkinlik algısı yaratır. Kalabalık kitlelerden çok değer bilen müşterileri çeker.',
  baby:'Bebek ismi olarak düşünen, gözlemleyen, öğrenmeye meraklı ve olgun bir zihin yapısını destekler. Kitaplar, doğa gözlemi ve sakin çalışma ortamları çocuğun potansiyelini açar.'
 },
 8:{
  title:'Güç, Yönetim ve Büyük Bereket',
  essence:'Sekiz sayısı maddi başarının, yüksek iradenin, yönetim kabiliyetinin ve büyük ölçekli hedeflerin sayısıdır. Küçük hesaplarla yetinmez; kaynakları doğru yöneterek somut güç, itibar ve kalıcı varlık inşa eder. Zorluklar karşısında kolay pes etmeyen dayanıklı bir omurga taşır.',
  strength:'Büyük projeleri omuzlamak, finansal akışı doğru okumak, kriz anlarında soğukkanlı karar vermek ve emeğini somut kazanca çevirmek bu sayının en güçlü yönleridir. Sabırla yüründüğünde yüksek mevkilere ve geniş imkânlara kapı açar.',
  balance:'İşe ve hedefe fazla odaklanıp dinlenmeyi ya da duygusal incelikleri ertelemek iç dengeyi sertleştirebilir. Gücünü adalet, cömertlik ve aile sıcaklığıyla birleştirdiğinde gerçek bir bereket doğar.',
  brand:'Finans, yatırım, gayrimenkul, kurumsal ticaret, büyük ölçekli teknoloji ve yönetim markaları için son derece iddialı, güçlü ve büyüme odaklı bir ticari ağırlık taşır.',
  baby:'Bebek ismi olarak iradesi sağlam, hedef koyabilen, liderlik vasfı güçlü ve özgüvenli bir yapıyı besler. Ona küçük yaşta adaletli paylaşım ve empati kültürü kazandırmak gücünü çok güzelleştirir.'
 },
 9:{
  title:'Gönül Genişliği, Olgunluk ve Kalıcı İz',
  essence:'Dokuz sayısı bütünlüğün, merhametin, geniş ufkun ve insanlara fayda üreterek kalıcı iz bırakmanın sayısıdır. Yalnızca kendi çıkarını değil çevresinin iyiliğini de gözeten olgun bir bakış açısı taşır. Farklı kültürlerden ve kesimlerden insanlarla kolayca gönül bağı kurar.',
  strength:'Geniş vizyon, yüksek empati, sanatsal ve insani alanlarda ilham vermek, zor zamanlarda çevresine umut olmak ve büyük kitlelere ulaşmak bu sayının en parlak armağanlarıdır. İyi niyetle attığı adımlar beklenmedik yerlerden destek bulur.',
  balance:'Sınır çizmekte zorlanıp herkesin yükünü üstlenmek veya geçmişteki konuları gereğinden uzun süre taşımak yorgunluk yaratabilir. Eski defterleri huzurla kapatıp önüne baktığında önü hep açıktır.',
  brand:'Eğitim, yayıncılık, sağlık, kültür-sanat, sosyal etki, küresel ticaret ve büyük kitlelere seslenen markalarda sevilen, kapsayıcı ve saygın bir etki oluşturur.',
  baby:'Bebek ismi olarak gönlü geniş, merhametli, hayal gücü zengin ve insanlara ışık olan bir mizacı destekler. Sanat, dil öğrenimi ve paylaşım odaklı ortamlar yeteneklerini parlatır.'
 }
};

const ELEMENT_EBCED_DETAIL = {
 ates:{
  person:'Harflerinde ateş ağırlığı baskın. Bu durum isme çabuk dikkat çeken, enerjik, girişken ve sözü etkili bir hız kazandırıyor; durağan ortamlarda bile ilk hareketi başlatan taraf olmanı kolaylaştırıyor.',
  brand:'Harflerindeki ateş ağırlığı markaya hızlı fark edilme, güçlü ilk izlenim ve yüksek satış enerjisi veriyor; tanıtım ve rekabet ortamlarında öne çıkması kolay olur.',
  baby:'Harflerindeki ateş ağırlığı çocuğa canlılık, cesaret ve oyunbaz bir girişkenlik katar; fiziksel hareket ve keşif alanları enerjisini çok sağlıklı yönlendirir.'
 },
 toprak:{
  person:'Harflerinde toprak ağırlığı baskın. Bu durum isme ağırbaşlılık, güven veren bir ton ve kalıcı düzen kurma sabrı veriyor; insanlar bu ismi duyduğunda istikrar ve ciddiyet hisseder.',
  brand:'Harflerindeki toprak ağırlığı markaya sağlamlık, uzun ömür ve müşteri sadakati kazandırıyor; güvene dayalı uzun vadeli işlerde çok verimli çalışır.',
  baby:'Harflerindeki toprak ağırlığı çocuğa sakinlik, düzenli alışkanlık kurma kolaylığı ve sağlam bir güven duygusu verir.'
 },
 hava:{
  person:'Harflerinde hava ağırlığı baskın. Bu durum isme akıcı bir iletişim gücü, hızlı kavrama ve insanlarla kolay bağ kurma hafifliği veriyor; farklı çevrelerde çabuk sevilip kabul görür.',
  brand:'Harflerindeki hava ağırlığı markaya dilde kolay dönen, hızla yayılan ve modern çağrışımlı bir akıcılık veriyor; iletişim, dijital dünya ve ticarette avantaj sağlar.',
  baby:'Harflerindeki hava ağırlığı çocuğa meraklı bir zihin, erken konuşma ve güçlü arkadaşlık kurma yeteneği kazandırır.'
 },
 su:{
  person:'Harflerinde su ağırlığı baskın. Bu durum isme derinlik, güçlü sezgi, sıcak bir samimiyet ve gönül alıcı bir yumuşaklık katıyor; insanların kalbine kolayca dokunan bir etki taşır.',
  brand:'Harflerindeki su ağırlığı markaya duygusal bağ kurma, sadakat oluşturma ve müşteriyle sıcak yakınlık geliştirme gücü veriyor.',
  baby:'Harflerindeki su ağırlığı çocuğa ince bir sezgi, güçlü hayal gücü ve şefkatli bir kalp kazandırır.'
 }
};

export function analyzeEbcedDetail({input,context='person',teMerbuta=400,sedde=1,rawArabic=''}){
 const calc = calcEbced(input,{teMerbuta,sedde,rawArabic:rawArabic||undefined});
 if(!calc.kebir){
  throw new Error('Hesaplamak için geçerli bir isim veya kelime yazmalısın.');
 }
 const root = ROOT_NUMBERS[calc.vasat];
 const sign = getZodiacById(calc.mod12);
 const planet = PLANETS_SIMPLE.find(p=>p.id===sign.planetId) || PLANETS_SIMPLE[0];
 const signEl = ELEMENTS[sign.element];
 const esma = matchEsma(calc.kebir);

 const ec = calc.elementCounts;
 const totalL = ec.ates + ec.toprak + ec.hava + ec.su || 1;
 const elDist = ['ates','toprak','hava','su']
  .map(k=>({id:k,label:ELEMENTS[k].label,count:ec[k],pct:Math.round((ec[k]/totalL)*100)}))
  .sort((a,b)=>b.count - a.count);
 const topEl = elDist[0];
 const secondEl = elDist[1];

 const ctxKey = context==='brand' ? 'brand' : context==='baby' ? 'baby' : 'person';
 const ctxLabel = context==='brand' ? 'Marka ve İşyeri Analizi'
  : context==='baby' ? 'Bebek İsmi Analizi'
  : context==='word' ? 'Kelime ve İfade Analizi'
  : 'İsim ve Karakter Analizi';

 let contextParagraph = root.essence;
 if(context==='brand') contextParagraph = `${root.essence} ${root.brand}`;
 else if(context==='baby') contextParagraph = `${root.essence} ${root.baby}`;
 else if(context==='word') contextParagraph = `${root.essence} Bu ifade kullanıldığı alanda ${root.title.toLowerCase()} yönünde belirgin bir etki oluşturur.`;

 const secondNote = secondEl && secondEl.count > 0
  ? ` İkinci sıradaki ${secondEl.label.toLowerCase()} payı (%${secondEl.pct}) bu ana karakteri yumuşatarak denge kuruyor.`
  : ' Harflerin tamamı tek bir elementte toplandığı için bu etki son derece saf ve belirgin çalışır.';

 const letterText = `${ELEMENT_EBCED_DETAIL[topEl.id][ctxKey]}${secondNote}`;

 const signPlanetText = context==='brand'
  ? `Toplam değerin burç döngüsündeki karşılığı ${sign.name}, yönetici gezegeni ise ${planet.name}. Bu bileşim markaya ${signEl.short.toLowerCase()} kazandırır; özellikle ${sign.day} günleri yapılan duyuru, açılış ve önemli görüşmelerde akış daha rahat desteklenir.`
  : `Toplam değerin burç döngüsündeki karşılığı ${sign.name}, yönetici gezegeni ise ${planet.name}. Bu etki isme ${signEl.short.toLowerCase()} katar. ${sign.day} günü bu ismin ritmine en rahat uyan gündür; doğal renklerden ${sign.color.toLowerCase()} tonları bu dengeyi destekler.`;

 const esmaPick = esma?.exact?.length ? esma.exact[0] : esma?.nearest;
 const esmaText = esma?.exact?.length
  ? `Sayısal toplam (${calc.kebir}) tam olarak ${esmaPick.name} (${esmaPick.ebced}) ismine denk düşer: "${esmaPick.meaning}".`
  : `Sayısal toplam (${calc.kebir}) en yakın değer olarak ${esmaPick.name} (${esmaPick.ebced}) ismine yaklaşır ("${esmaPick.meaning}"); 99'lu sıradaki karşılığı ise ${esma.byOrder.name} (${esma.byOrder.no}. sıra) olur.`;

 const overview = `"${calc.input}" ifadesinin Ebced toplamı ${calc.kebir}, tek haneli kök sayısı ise ${calc.vasat} çıkıyor. Bu sayı ${root.title.toLowerCase()} ile öne çıkarken, harflerindeki %${topEl.pct} ${topEl.label.toLowerCase()} ağırlığı ve ${sign.name} (${planet.name}) etkisi ismin genel tonunu belirliyor.`;

 return {
  calc,
  context,
  ctxLabel,
  rootNo:calc.vasat,
  root,
  sign,
  planet,
  elDist,
  topEl,
  esma,
  esmaPick,
  overview,
  sections:[
   {id:'oz',title:`Kök Sayı ${calc.vasat} · ${root.title}`,paragraphs:[contextParagraph]},
   {id:'guclu',title:'Öne Çıkan Güçlü Yanları ve Fırsatları',paragraphs:[root.strength, signPlanetText]},
   {id:'harfler',title:'Harflerin Element Dengesi',paragraphs:[letterText]},
   {id:'denge',title:'Denge Noktası ve Manevi Karşılık',paragraphs:[root.balance, esmaText]}
  ]
 };
}

export function compareEbcedPair(firstArgs, secondInput){
 const a = analyzeEbcedDetail(firstArgs);
 const b = analyzeEbcedDetail({...firstArgs,input:secondInput,rawArabic:''});
 const sameRoot = a.rootNo === b.rootNo;
 const sameEl = a.topEl.id === b.topEl.id;
 const summary = sameRoot
  ? `${a.calc.input} (${a.calc.kebir}) ve ${b.calc.input} (${b.calc.kebir}) aynı kök sayıda (${a.rootNo}) buluşuyor; ikisi de ${a.root.title.toLowerCase()} taşıyor. Farkı yaratan nokta harflerin element dengesi: ${a.calc.input} %${a.topEl.pct} ${a.topEl.label.toLowerCase()}, ${b.calc.input} ise %${b.topEl.pct} ${b.topEl.label.toLowerCase()} ağırlıklı çalışıyor.`
  : `${a.calc.input} (${a.calc.kebir}, kök ${a.rootNo}) daha çok ${a.root.title.toLowerCase()} ve ${a.topEl.label.toLowerCase()} ağırlığıyla öne çıkarken; ${b.calc.input} (${b.calc.kebir}, kök ${b.rootNo}) tarafı ${b.root.title.toLowerCase()} ve ${b.topEl.label.toLowerCase()} tonuyla dikkat çekiyor.${sameEl ? ' İki isimde de aynı harf elementi baskın olduğundan benzer bir tempo taşırlar.' : ' İki ismin element tonu farklı olduğu için hangisini seçeceğin aradığın enerjiye göre netleşir.'}`;
 return {a,b,summary};
}
