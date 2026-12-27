// Eş, İlişki ve Ortaklık Uyumu Motoru
// Arka planda 3 klasik hesabı (+7 mod 9, rol dengesi mod 9, element & burç uyumu + isim kök sayıları) birleştirir
// ve okura 6 detaylı, olumlu yanları çekinmeden anlatan, tekrarsız İstanbul Türkçesi sentez raporu üretir.
import {calcEbced,combineEbced,mod1} from './ebced.js';
import {ELEMENTS,getZodiacById} from './zodiac-data.js';
import {ROOT_NUMBERS} from './ebced-readings.js';

export const MARRIAGE_MOD9 = {
 1:{level:'sinavli',score:58,
  summary:'İkiniz de kendi ayakları üstünde duran, ne istediğini bilen ve hayatta iz bırakma gücü taşıyan iki kişisiniz.',
  gift:'Birlikte hareket etmeye karar verdiğinizde kimsenin cesaret edemediği büyük hedefleri sırtlayıp başaracak kadar güçlü bir ortak iradeniz var. Birbirinizin bağımsızlığına ve kişisel başarısına gururla destek verebilirsiniz.',
  home:'Ev içinde herkesin kendine ait küçük bir özgürlük alanı olması ortamı anında ferahlatır; tek taraflı kurallar yerine karşılıklı konuşarak belirlenen sade bir düzen sizi mutlu eder.',
  money:'İkinizin de ayrı ayrı üretme ve kazanma potansiyeli yüksektir. Bütçede şeffaf bir ortak havuz yanında kişisel harcama özgürlüğü bırakmak para kaynaklı gerilimleri sıfırlar.',
  future:'Kararları eşit paylaştığınızda ve kırgınlıkları bekletmeden açık konuştuğunuzda bu güçlü bireysellik, birbirini yukarı taşıyan çok saygın bir ortaklığa dönüşür.'},
 2:{level:'guclu',score:94,
  summary:'Doğal bir huzur, tatlı bir sohbet ve yumuşak bir anlaşma zemini taşıyorsunuz; yan yana geldiğinizde ikinizin de omuzlarındaki ağırlık hafifliyor.',
  gift:'En büyük şansınız, birbirinizin niyetini uzun açıklamalara gerek kalmadan anlayabilmeniz. Zor bir günün ardından eve geldiğinizde birbirinize gerçek bir sığınak olursunuz; nezaketiniz ve vefanız çevrenize bile örnek olur.',
  home:'Evinizde yüksek sesli kavgalar değil, sıcak çay sohbetleri, misafirperverlik ve karşılıklı incelik hâkim olur. Küçük günlük özenler aranızdaki sevgiyi her yıl daha da tazeler.',
  money:'Büyük riskli hamleler yerine birlikte istişare ederek, adım adım ve güvenle birikim yapmaya yatkınsınız. Ortak mülk ve aile yatırımlarında çok bereketli sonuçlar alırsınız.',
  future:'Bu rahat uyumun sıradanlığa dönüşmemesi için birlikte yeni hedefler koymak, ara sıra küçük geziler planlamak ve birbirinize duyduğunuz takdiri sesli söylemek mutluluğunuzu ömür boyu diri tutar.'},
 3:{level:'dengeli',score:78,
  summary:'Başlangıçta birlikte yeni bir düzen kurmak için emek isteyen, ancak zaman geçtikçe bereketi ve keyfi belirgin biçimde artan olgun bir bağınız var.',
  gift:'Zor zamanlarda birbirinizi bırakmadan omuz omuza durabilmeniz ilişkinizin en kıymetli sermayesidir. Birlikte çözdüğünüz her engel aranızdaki güveni beton gibi sağlamlaştırır ve ilerleyen yıllarda büyük bir rahatlık getirir.',
  home:'Ev düzeniniz başta deneme yanılmayla oturur; ancak kendi kurallarınızı ve aile sınırlarınızı kurduğunuz andan itibaren çok sıcak, canlı ve bereketli bir yuvaya dönüşür.',
  money:'İlk dönemlerde bütçe kurmak ve öncelik sıralamak dikkat ister; sabırla düzenli birikim yaptığınızda ilerleyen yıllarda belirgin bir maddi genişlik ve refah yakalarsınız.',
  future:'Acele hüküm vermeden sabırla yan yana yürümeyi seçtiğinizde, dışarıdan bakıldığında bile imrenilen oturmuş ve ferah bir hayat kurarsınız.'},
 4:{level:'sinavli',score:62,
  summary:'Birlikteliğinizde güven, sadakat ve dış çevreye karşı ortak cephe durmak bütün başarının anahtarıdır.',
  gift:'Birbirinize tam açıklıkla kenetlendiğinizde dışarıdan gelecek hiçbir zorluğun sarsamayacağı kadar sağlam bir dayanışma kurarsınız. Karşılıklı dürüstlük ve koruyuculuk bu bağı derinden besler.',
  home:'Ev içi meseleleri aile büyüklerine ya da üçüncü kişilere taşımadan yalnız kendi aranızda çözmeniz evinizin huzurunu ve mahremiyetini anında korur.',
  money:'Maddi konularda gizli borç, habersiz harcama ya da belirsiz planlar yerine her kalemi birlikte görüp yazılı planlamak hem kazancınızı hem güveninizi büyütür.',
  future:'Şeffaflığı ve karşılıklı güveni temel ilke hâline getirdiğinizde, başlangıçtaki hassasiyet yerini yıllar boyu sarsılmayan güçlü bir bağlılığa bırakır.'},
 5:{level:'guclu',score:91,
  summary:'Sıcak bir yuva, paylaşılan bereket, canlılık ve birlikte çoğalan bir mutluluk bu eşleşmenin en parlak imzasıdır.',
  gift:'Yan yana geldiğinizde ikinizin de hayat düzeni toparlanır ve bereketi artar. Kalabalık sofralar, aile sıcaklığı, birlikte üretmek ve geleceğe umutla bakmak sizin doğal alanınızdır.',
  home:'Eviniz canlı, hareketli ve bereketlidir; dostların ve ailenin gelmekten keyif aldığı sıcak bir buluşma noktası olur. Çocuklar, neşe ve paylaşılan anılar yuvayı sürekli büyütür.',
  money:'Birlikte çalışmaya, yeni gelir kapıları açmaya ve evi büyütmeye çok elverişlisiniz. Cömert harcamaların yanında ortak bir kenar birikimi tutmak refahınızı kalıcı kılar.',
  future:'Yoğun aile ve sosyal tempo içinde haftada bir yalnız ikinize ait sakin bir baş başa zaman ayırmak bu güzel bereketi ve romantizmi yıllarca taze tutar.'},
 6:{level:'sinavli',score:64,
  summary:'Aranızdaki gerilim sevgi eksikliğinden değil, iki güçlü mizacın aynı doğruları farklı bir üslupla savunmasından doğar.',
  gift:'İkiniz de birbirinize gerçekten değer verir ve sorumluluk almaktan kaçmazsınız. Üslubu yumuşatmayı başardığınız anda aynı hedef için inanılmaz bir dayanışma ve koruyuculuk sergilersiniz.',
  home:'Ev işlerinde ve günlük sorumluluklarda kimin neyi üstlendiğini açıkça paylaşmak, biriken küçük kırgınlıkları tamamen ortadan kaldırır ve evi çok daha huzurlu kılar.',
  money:'Harcama öncelikleriniz birbirinden farklı işler; her ay başında sabit giderler ve ortak hedefler üzerine on dakikalık sakin bir bütçe konuşması yapmak tüm pürüzleri çözer.',
  future:'Tartışma anında ses yükseltmeden durmayı ve haklı çıkmak yerine birbirinizi anlamayı seçtiğinizde, ilişkinizin seyri kökten yumuşar ve çok sağlam bir olgunluğa ulaşır.'},
 7:{level:'guclu',score:93,
  summary:'Derin bir gönül yakınlığı, güçlü bir sevgi bağı ve birbirini yargılamadan tamamlayan sıcak bir çekim taşıyorsunuz.',
  gift:'İlişkinizin en güzel yanı zaman geçtikçe soğumak yerine derinleşmesidir. Birbirinizin eksiklerini kusur gibi yüze vurmadan tamamlar, zor günlerde bakışınızla bile birbirinize güç verirsiniz.',
  home:'Evinizde duygusal sıcaklık, anlayış ve samimi sohbet öne çıkar. Birbirinizin halini hatırını sormak ve küçük sürprizlerle gönül almak evin havasını hep bahar gibi tutar.',
  money:'Kazanç konusunda biri diğerine gönülden destek olur; büyük maddi kararlarda duygusal iyimserliği somut bir hesap planıyla birleştirdiğinizde çok rahat bir refaha ulaşırsınız.',
  future:'Bu güçlü sevgiyi günlük hayatın pratik sorumluluklarında da dengeli paylaştığınızda yıllar boyu eksilmeyen, sarsılmaz bir yol arkadaşlığı yaşarsınız.'},
 8:{level:'guclu',score:89,
  summary:'Yalnızca duygusal yakınlık değil; rızık, düzen, saygınlık ve ortak gelecek kurma konusunda da birbirini zirveye taşıyan güçlü bir çiftsiniz.',
  gift:'Bir araya geldiğinizde işiniz, düzeniniz ve maddi gücünüz gözle görülür biçimde büyür. Hem aşkta hem hayatta aynı takımın iki güçlü oyuncusu gibi omuz omuza yürürsünüz.',
  home:'Düzenli, kaliteli ve güven veren bir yaşam standardı kurarsınız. Misafirlerinize karşı cömert, ailenize karşı son derece koruyucu bir çatı oluşturursunuz.',
  money:'Ortak yatırım, mülk edinme, iş kurma ve uzun vadeli finansal güvence oluşturma konusunda en şanslı ve verimli eşleşmelerden birisiniz.',
  future:'İş ve gelecek hedeflerinin yoğunluğu arasında romantizmi, birlikte gülmeyi ve dinlenme tatillerini ihmal etmemeniz bu güçlü evliliği hem varlıklı hem çok mutlu kılar.'},
 9:{level:'dengeli',score:68,
  summary:'Karşılıklı saygı, nezaket ve dinleme özeni korunduğunda çok olgun, geniş ufuklu ve birbirini geliştiren bir beraberlik kurarsınız.',
  gift:'İkiniz de birbirinize yeni pencereler açabilir, hayat görüşünüzü büyütebilir ve olgun bir dostluk kurabilirsiniz. Birbirinizi küçümsemeden dinlediğinizde derin bir hayranlık doğar.',
  home:'Ev içinde saygılı bir konuşma dili ve karşılıklı takdir kültürünü canlı tutmak bütün atmosferi yumuşatır; önemli konularda birbirinize danışmak bağı güçlendirir.',
  money:'Büyük maddi kararları tek başına vermek yerine birlikte değerlendirmek ve ortak öncelik listesi yapmak finansal dengenizi sağlam tutar.',
  future:'Beklentilerinizi gizlemeden nazikçe ifade ettiğiniz ve geçmişteki küçük tartışmaları geride bırakabildiğiniz sürece ilişkiniz her yıl daha sağlam bir temele oturur.'}
};

const ELEMENT_PAIR = {
 'ates-ates':{label:'İki Ateş · Yüksek Tutku ve Hız',score:85,
  strength:'İkinizde de yüksek enerji, cesaret, samimiyet ve canlı bir tutku var. Birbirinizi anında motive edersiniz; sıkıcı ve durgun bir hayat yerine heyecanlı, üretken ve cesur bir ortak yol yürürsünüz.',
  watch:'İkiniz de aynı anda parlayıp son sözü söylemeye çalıştığınızda kıvılcım çabuk büyür; biri yükseldiğinde diğerinin on dakika sessiz kalıp ortamı soğutması bütün gerginliği bitirir.',
  habit:'Birlikte hareketli geziler, spor ya da ortak bir hedef projesi yürütmek yüksek enerjinizi kavgaya değil başarıya çevirir.'},
 'toprak-toprak':{label:'İki Toprak · Sarsılmaz Güven ve Huzur',score:88,
  strength:'Sadakat, dürüstlük, kaliteli yaşam ve uzun vadeli güven konusunda aynı dili konuşursunuz. Birbirinizin sözüne gözünüz kapalı güvenebilir, yıllarca ayakta kalacak sağlam bir yuva kurabilirsiniz.',
  watch:'Alışkanlıklarınıza fazla bağlanıp iki taraf da kendi bildiğinde direttiğinde inatlaşma uzayabilir; arada küçük esneklikler göstermek ortamı hemen yumuşatır.',
  habit:'Rutinlerin dışına çıkan hafta sonu kaçamakları ve birlikte estetik bir ev köşesi yenilemek ilişkinize taze bir heyecan katar.'},
 'hava-hava':{label:'İki Hava · Bitmeyen Sohbet ve Zihin Uyumu',score:86,
  strength:'Birbirinizi yarım cümleden anlar, saatlerce sıkılmadan sohbet eder ve her ortamda çok uyumlu bir çift olarak parıldarsınız. Merakınız ve espri anlayışınız ilişkinizi hep genç tutar.',
  watch:'Her şeyi konuşup kararları eyleme dökmekte gecikmek ya da duyguları fazla mantıkla geçiştirmek mesafe yaratabilir; pratik görevleri net paylaşmak işinizi kolaylaştırır.',
  habit:'Birlikte yeni yerler keşfetmek, ortak kitap/film akşamları yapmak ve ara sıra telefonu kapatıp yalnız duygularınızdan konuşmak bağınızı derinleştirir.'},
 'su-su':{label:'İki Su · Derin Şefkat ve Gönül Birliği',score:89,
  strength:'Birbirinizin moralini ve kalbinden geçeni tek kelime etmeden hissedersiniz. Aranızda çok sıcak, merhametli, koruyucu ve ruhsal derinliği yüksek bir yuva duygusu oluşur.',
  watch:'İkiniz de kırıldığınızda açıkça söylemek yerine susup içine kapanmaya yatkınsınız; küsmek yerine "şuna üzüldüm" diyebilmek aranızdaki tüm sisleri anında dağıtır.',
  habit:'Su kenarında sakin yürüyüşler, baş başa dingin akşam yemekleri ve birbirinize duyduğunuz şükranı sık sık dile getirmek kalbinizi hep yakın tutar.'},
 'ates-hava':{label:'Ateş ve Hava · Birbirini Büyüten Canlı Uyum',score:93,
  strength:'Hava ateşi büyütür, ateş de havaya sıcaklık ve yön verir. Biri harika fikirler üretir, diğeri cesaretle hayata geçirir; hem aşkta hem dostlukta en enerjik ve birbirini besleyen eşleşmelerdendir.',
  watch:'Yüksek hız ve hareket içinde günlük ayrıntıları, dinlenmeyi ya da bütçe hesabını ihmal etme eğiliminiz olabilir; ayda bir sakin bir plan masası kurmak her şeyi dengeler.',
  habit:'Ortak hayallerinizi kâğıda döküp birlikte adım adım gerçekleştirmek aranızdaki hayranlığı ve heyecanı hep zirvede tutar.'},
 'su-toprak':{label:'Su ve Toprak · En Bereketli Yuva Uyumu',score:94,
  strength:'Su toprağı yumuşatıp bereketlendirir, toprak ise suya güven veren sağlam bir yatak sunar. Hem duygusal sıcaklık hem maddi-manevi istikrar bakımından evlilik ve aile kurmak için en uyumlu eşleşmedir.',
  watch:'Toprak tarafı duygusunu az gösterdiğinde su tarafı ihmal edildiğini hissedebilir; sıcak sarılmalar, tatlı sözler ve sabırlı dinleme bu uyumu kusursuzlaştırır.',
  habit:'Birlikte güzel sofralar hazırlamak, doğada vakit geçirmek ve aile ritüelleri oluşturmak aranızdaki bereketi ve huzuru her yıl katlar.'},
 'ates-toprak':{label:'Ateş ve Toprak · Hız ve Sabır Dengesi',score:75,
  strength:'Biri cesaretle ilk adımı atar ve heyecan getirir, diğeri o adımı sabırla büyütüp kalıcı bir kazanca çevirir. Birbirinizin eksiğini doğal olarak tamamlayan çok güçlü bir hayat ekibi olabilirsiniz.',
  watch:'Ateş tarafı sabırsızlanıp karşısındakini yavaş bulabilir, toprak tarafı ise acele kararlardan yorulabilir; hız farkını eleştirmek yerine görev paylaşımına dönüştürmek sihirli etki yapar.',
  habit:'Büyük kararlarda ateşin heyecanını dinleyip toprağın planıyla takvime bağlamak ikinize de hem güven hem hız kazandırır.'},
 'hava-su':{label:'Hava ve Su · Akıl ve Sezgi Buluşması',score:74,
  strength:'Biri olaylara berrak akıl ve objektif bakış getirir, diğeri derin sezgi, empati ve sıcaklık katar. Birbirinizi dinlediğinizde tek başınıza göremeyeceğiniz çok isabetli kararlar alırsınız.',
  watch:'Hava tarafının serin ve mantıklı üslubu su tarafına mesafeli gelebilir; konuşurken önce duyguyu anlayıp sonra çözüm önermek aranızdaki köprüyü sarsılmaz kılar.',
  habit:'Günün sonunda on beş dakika kesintisiz sohbet etmek ve önemli kararlarda hem mantığı hem iç sesi masaya koymak bağınızı çok güçlendirir.'},
 'ates-su':{label:'Ateş ve Su · Yüksek Çekim ve Derin Dönüşüm',score:64,
  strength:'Aranızda güçlü bir mıknatıs etkisi ve birbirini büyüten derin bir çekim vardır. Ateş suya cesaret ve canlılık, su da ateşe merhamet, derinlik ve kalp yumuşaklığı kazandırır.',
  watch:'Ateşin hızlı ve sert çıkışı suyun hassas gönlünü çabuk kırar, suyun uzun sessizliği ise ateşi gerer; ateşin ses tonunu yumuşatması, suyun da alınmadan açık konuşması ilişkiyi mucizevi biçimde rahatlatır.',
  habit:'Tartışmayı gece geç saatte değil, ertesi gün sakin bir yürüyüşte konuşmayı kural yapmak aranızdaki çekimi huzura dönüştürür.'},
 'hava-toprak':{label:'Hava ve Toprak · Özgürlük ve Güven Dengesi',score:66,
  strength:'Biri hayata taze fikirler, sosyallik ve ferahlık getirir; diğeri bu fikirleri somut, güvenli ve kalıcı bir düzene oturtur. Birlikte hem keyifli hem düzenli bir dünya kurabilirsiniz.',
  watch:'Hava tarafı aşırı kuralcılıktan bunalabilir, toprak tarafı ise belirsizlikten yorulabilir; kişisel alan sınırları ile ortak ev düzenini baştan netleştirmek her iki tarafı da çok rahatlatır.',
  habit:'Hafta içi düzenli planla ilerleyip hafta sonu plansız, keyifli keşiflere alan açmak iki mizacın da gönlünü hoş tutar.'}
};

function pairKey(a,b){ return [a,b].sort().join('-'); }

export function rimAnalysis(r1,r2,name1,name2){
 let dominant = 1;
 if(r1 === r2) dominant = (r1 % 2 === 0) ? 2 : 1;
 else if((r1 % 2) === (r2 % 2)) dominant = r1 < r2 ? 1 : 2;
 else dominant = r1 > r2 ? 1 : 2;

 const leaderName = dominant === 1 ? name1 : name2;
 const anchorName = dominant === 1 ? name2 : name1;
 return {
  r1,r2,dominant,leaderName,anchorName,
  text:`Karar anlarında ve ilişkinin temposunda ${leaderName} ilk adımı atan, yönü belirleyen ve gündemi hızlandıran tarafta duruyor; ${anchorName} ise süreci tartıp dengeleyen, acele hataları önleyen ve ortamı olgunlaştıran rolde. Bu bir üstünlük yarışı değil, birbirini tamamlayan doğal bir rol dağılımıdır; büyük kararlarda ikiniz de söz hakkını eşit koruduğunuzda birbirinizi yormadan çok uyumlu ilerlersiniz.`
 };
}

export function analyzeCompatibility({
 p1Name,p1Mother='',p2Name,p2Mother='',
 mode='love',includeMothers=false,teMerbuta=400,sedde=1
}){
 const n1 = calcEbced(p1Name,{teMerbuta,sedde});
 const n2 = calcEbced(p2Name,{teMerbuta,sedde});
 if(!n1.kebir || !n2.kebir){
  throw new Error('Her iki kişinin de adını eksiksiz yazmalısın.');
 }
 const m1 = p1Mother.trim() ? calcEbced(p1Mother,{teMerbuta,sedde}) : null;
 const m2 = p2Mother.trim() ? calcEbced(p2Mother,{teMerbuta,sedde}) : null;

 const sum1 = (m1 && m1.kebir) ? combineEbced(n1,m1) : n1;
 const sum2 = (m2 && m2.kebir) ? combineEbced(n2,m2) : n2;

 const marriageBase = includeMothers ? (sum1.kebir + sum2.kebir) : (n1.kebir + n2.kebir);
 const bakiye = mod1(marriageBase + 7, 9);
 const marriage = {bakiye,baseTotal:marriageBase,includeMothers,...MARRIAGE_MOD9[bakiye]};

 const r1 = mod1(includeMothers ? sum1.kebir : n1.kebir, 9);
 const r2 = mod1(includeMothers ? sum2.kebir : n2.kebir, 9);
 const rim = rimAnalysis(r1,r2,p1Name.trim(),p2Name.trim());

 const sign1 = getZodiacById(sum1.mod12);
 const sign2 = getZodiacById(sum2.mod12);
 const elemInfo = ELEMENT_PAIR[pairKey(sign1.element,sign2.element)];
 const isFriend = sign1.friends.includes(sign2.id) || sign2.friends.includes(sign1.id);
 const isFoe = sign1.foes.includes(sign2.id) || sign2.foes.includes(sign1.id);
 const parityMatch = sign1.parity === sign2.parity;

 const root1 = ROOT_NUMBERS[n1.vasat];
 const root2 = ROOT_NUMBERS[n2.vasat];

 const bonus = isFriend ? 6 : isFoe ? -5 : 0;
 const overallScore = Math.max(48,Math.min(98,Math.round(marriage.score * 0.55 + elemInfo.score * 0.45 + bonus)));
 const verdict = overallScore >= 85 ? 'Güçlü, Huzurlu ve Bereketli Uyum'
  : overallScore >= 74 ? 'Emekle Büyüyen Sağlam Denge'
  : overallScore >= 64 ? 'Tamamlayıcı ve Özenle Parlayan Bağ'
  : 'Farklı Huyların Olgunlaştırıcı Sınavı';

 let signBlend = '';
 if(sign1.id === sign2.id){
  signBlend = `İkiniz de ${sign1.name} mizacı taşıdığınız için birbirinizin reflekslerini, beklentilerini ve hassasiyetlerini çabuk çözersiniz; tek dikkat edeceğiniz nokta aynı konuda karşılıklı inatlaşmamaktır.`;
 } else if(isFriend){
  signBlend = `${sign1.name} ile ${sign2.name} birbirini doğal olarak destekleyen iki dost mizaçtır; kendinizi zorlamadan aynı masada kolayca buluşursunuz.`;
 } else if(isFoe){
  signBlend = `${sign1.name} ile ${sign2.name} hayata farklı hızlardan bakar; birbirinizi değiştirmeye çalışmak yerine huy farkına saygı gösterdiğinizde çok güçlü bir tamamlayıcılık doğar.`;
 } else {
  signBlend = `${sign1.name} ile ${sign2.name} arasında keskin bir çatışma yoktur; bağınızın sıcaklığını karşılıklı özeniniz ve ortak hedefleriniz belirler.`;
 }

 const isWork = mode === 'work';
 const roleParagraph2 = `İsim kök sayılarınız da bu tabloyu tamamlıyor: ${n1.input} (${n1.vasat}) ilişkiye ${root1.title.toLowerCase()} getirirken, ${n2.input} (${n2.vasat}) tarafı ${root2.title.toLowerCase()} ile dengeyi büyütüyor.`;

 const sharedDayNote = sign1.day === sign2.day
  ? `İkinizin de uğurlu günü ${sign1.day}; önemli konuşmalar, nişan/imza ya da yeni ortak başlangıçlar için bu gün ikinize de çok rahat akar.`
  : `${n1.input} için ${sign1.day}, ${n2.input} için ${sign2.day} günleri destekleyicidir; ikiniz için önemli kararları bu iki günden birine denk getirmek akışı kolaylaştırır.`;

 const sections = isWork ? [
  {id:'guc',title:'Ortaklıkta En Güçlü Yanlarınız',paragraphs:[marriage.gift, elemInfo.strength]},
  {id:'rol',title:'Görev Paylaşımı ve Karar Dengesi',paragraphs:[rim.text, roleParagraph2]},
  {id:'para',title:'Kazanç, Bütçe ve Büyüme Potansiyeli',paragraphs:[marriage.money]},
  {id:'cozum',title:'Anlaşmazlık Çıkabilecek Nokta ve Çözümü',paragraphs:[elemInfo.watch]},
  {id:'gelecek',title:'Uzun Vadeli Başarı İçin Öneriler',paragraphs:[marriage.future, `${elemInfo.habit} ${sharedDayNote}`]}
 ] : [
  {id:'guc',title:'Birbirinize En İyi Gelen Yanlarınız',paragraphs:[marriage.gift, elemInfo.strength]},
  {id:'rol',title:'İlişkide Denge, Karar Alma ve Roller',paragraphs:[rim.text, roleParagraph2]},
  {id:'ev',title:'Ev Hayatı, Aile ve Günlük Ritim',paragraphs:[marriage.home]},
  {id:'para',title:'Para, Ortak Hedefler ve Bereket',paragraphs:[marriage.money]},
  {id:'cozum',title:'Sürtüşme Çıkan Anlar ve Hızlı Çözüm Yolu',paragraphs:[elemInfo.watch]},
  {id:'gelecek',title:'İlişkinizi Yıllarca Canlı Tutacak Adımlar',paragraphs:[marriage.future, `${elemInfo.habit} ${sharedDayNote}`]}
 ];

 const synthesized = {
  verdict,
  overallScore,
  mode,
  overview:`${n1.input} (${sign1.name}) ve ${n2.input} (${sign2.name}) bir araya geldiğinde ${verdict.toLowerCase()} ortaya çıkıyor. ${marriage.summary} ${signBlend}`,
  sections
 };

 return {
  p1:{name:n1,mother:m1,total:sum1,sign:sign1,element:ELEMENTS[sign1.element]},
  p2:{name:n2,mother:m2,total:sum2,sign:sign2,element:ELEMENTS[sign2.element]},
  marriage,
  rim,
  elementMatch:{...elemInfo,isFriend,isFoe,parityMatch},
  overallScore,
  synthesized
 };
}
