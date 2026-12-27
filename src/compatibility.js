// Eş, İlişki ve Ortaklık Uyumu Motoru
// Doğrudan iki kişinin gerçek isimleriyle hitap eder; benzerlikler, farklılıklar, zıtlıklar,
// beklentiler, huy-su, çocuk/aile yaklaşımı, para ve pratik çözüm rehberini tek akışta sentezler.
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

// İsimle kişiselleştirilmiş 10 element eşleşmesi — "su tarafı / toprak tarafı" yerine gerçek adları yazar!
function buildElementDynamic(nameA, signA, nameB, signB){
 const eA = signA.element, eB = signB.element;
 const pair = [eA, eB].sort().join('-');
 const who = el => eA === el ? nameA : nameB;
 const signOfEl = el => eA === el ? signA.name : signB.name;

 if(pair === 'ates-ates'){
  return {
   label:'İki Ateş · Yüksek Tutku ve Hız',score:85,
   sameView:`Hem ${nameA} (${signA.name}) hem ${nameB} (${signB.name}) Ateş grubunda yer alıyor. İkiniz de doğrudan konuşmayı, hızlı karar almayı ve hayatı ertelemeden yaşamayı seviyorsunuz; aranızda yalın, enerjik ve samimi bir bakış açısı ortaklığı var.`,
   diffView:`Farklılık noktası hızdan değil liderlik çekişmesinden doğar: ${nameA} ile ${nameB} aynı anda sözü eline almak istediğinde ortam çabuk ısınır. İkiniz de kırıldığınızda içinize atmaz, anında tepki verirsiniz.`,
   strength:`${nameA} ile ${nameB} birbirini saniyeler içinde motive eder; ikinizin cesareti birleştiğinde ertelediğiniz büyük hedefleri hızla gerçeğe dönüştürürsünüz. Sıkıcı bir rutin yerine canlı, üretken ve heyecanlı bir ortak yol yürürsünüz.`,
   watch:`Tartışma anında hem ${nameA} hem ${nameB} aynı anda ses yükseltip son sözü söylemeye çalıştığında küçük bir konu büyür. Biri parladığında diğerinin on dakika sessiz kalıp ortamı soğutması bütün gerilimi anında bitirir.`,
   habit:`Birlikte hareketli geziler, spor ya da ortak bir hedef projesi yürütmek ikinizin yüksek enerjisini çatışmaya değil başarıya çevirir.`
  };
 }
 if(pair === 'toprak-toprak'){
  return {
   label:'İki Toprak · Sarsılmaz Güven ve Huzur',score:88,
   sameView:`Hem ${nameA} (${signA.name}) hem ${nameB} (${signB.name}) Toprak grubunda yer alıyor. Sadakat, sözünün arkasında durma, kaliteli yaşam ve uzun vadeli maddi güvence konusunda neredeyse aynı dili konuşuyorsunuz.`,
   diffView:`Zıtlık değil ama sessiz inatlaşma riski vardır: ${nameA} kendi alıştığı düzeni korumak isterken ${nameB} de kendi yönteminden kolay vazgeçmez; ikiniz de kırgınlığı uzun süre hafızada tutmaya yatkınsınız.`,
   strength:`${nameA} ve ${nameB} birbirinin sözüne gözü kapalı güvenebilir; gösterişli ama boş vaatler yerine somut emekle yıllarca ayakta kalacak sağlam, huzurlu bir yuva kurarsınız.`,
   watch:`Alışkanlıklarınıza fazla bağlanıp iki taraf da ilk adımı karşıdan beklediğinde soğukluk uzar. Arada küçük esneklikler göstermek ve takdiri sesli söylemek ortamı hemen ısıtır.`,
   habit:`Rutinlerin dışına çıkan hafta sonu kaçamakları ve birlikte evinizde estetik bir köşe yenilemek bağınıza taze bir heyecan katar.`
  };
 }
 if(pair === 'hava-hava'){
  return {
   label:'İki Hava · Bitmeyen Sohbet ve Zihin Uyumu',score:86,
   sameView:`Hem ${nameA} (${signA.name}) hem ${nameB} (${signB.name}) Hava grubunda yer alıyor. Özgürlüğe saygı, canlı sohbet, merak ve yeni fikirlere açıklık konusunda harika bir zihin ortaklığınız var.`,
   diffView:`İkiniz de olayları akılla konuşmayı seviyorsunuz ama duygusal kırgınlıklar gündeme geldiğinde ${nameA} ile ${nameB} konuyu şakaya ya da mantığa çevirip asıl hissi erteleyebilir.`,
   strength:`${nameA} ve ${nameB} birbirini yarım cümleden anlar, saatlerce sıkılmadan konuşur ve sosyal çevrelerde çok uyumlu bir çift olarak parlar. Mizahınız ve merakınız ilişkinizi hep genç tutar.`,
   watch:`Güzel fikirlerin yalnız sohbette kalmaması için ev düzeni, fatura ve takvim gibi pratik sorumlulukları aranızda net paylaşmanız gerekir.`,
   habit:`Birlikte yeni yerler keşfetmek, ortak kitap/film akşamları yapmak ve ara sıra telefonu kapatıp yalnız duygularınızdan konuşmak bağınızı derinleştirir.`
  };
 }
 if(pair === 'su-su'){
  return {
   label:'İki Su · Derin Şefkat ve Gönül Birliği',score:89,
   sameView:`Hem ${nameA} (${signA.name}) hem ${nameB} (${signB.name}) Su grubunda yer alıyor. İkiniz de sadakate, duygusal derinliğe, aile sıcaklığına ve sözsüz anlaşmaya aynı derecede değer veriyorsunuz.`,
   diffView:`İkiniz de sezgisel ve hassas olduğunuz için ortamın en ufak gerginliğini hemen çekersiniz; ${nameA} alındığında susarsa ${nameB} de hemen kendi kabuğuna çekilir ve karşılıklı sessizlik büyür.`,
   strength:`${nameA} ile ${nameB} birbirinin moralini ve ihtiyacını tek kelime etmeden hisseder; aranızda çok şefkatli, merhametli, koruyucu ve ruhsal derinliği yüksek bir yuva duygusu kurulur.`,
   watch:`Kırgınlık anında "nasıl olsa anlaması gerekir" diye susmak yerine ikinizin de "şuna üzüldüm" diyebilmesi aranızdaki tüm sisleri dakikalar içinde dağıtır.`,
   habit:`Su kenarında sakin yürüyüşler, baş başa dingin akşam yemekleri ve birbirinize duyduğunuz şükranı sık sık dile getirmek kalbinizi hep yakın tutar.`
  };
 }
 if(pair === 'ates-hava'){
  const fire = who('ates'), air = who('hava');
  return {
   label:`Ateş (${fire}) ve Hava (${air}) · Birbirini Besleyen Uyum`,score:93,
   sameView:`${fire} Ateş (${signOfEl('ates')}), ${air} ise Hava (${signOfEl('hava')}) grubunda. İkiniz de hareketi, yeniliği, açıklığı ve ileri bakmayı seviyorsunuz; durağanlıktan hoşlanmadığınız için hayata bakış temponuz son derece uyumlu.`,
   diffView:`${fire} duygularını ve tepkisini doğrudan, sıcak biçimde ortaya koyarken ${air} olaylara biraz daha mesafeli ve akıl süzgecinden bakarak yaklaşır. ${fire} hemen adım atmak ister, ${air} önce tüm seçenekleri konuşmayı sever.`,
   strength:`${air} harika fikirler ve geniş bir bakış açısı getirir, ${fire} ise bu fikirleri cesaretle hayata geçirir. Birbirinizi hiç sıkmadan besleyen, hem aşkta hem dostlukta en enerjik eşleşmelerden birisiniz.`,
   watch:`Yüksek hız içinde günlük ayrıntıları, dinlenmeyi ya da bütçe hesabını ihmal etme eğiliminiz doğar; ayda bir sakin bir plan masası kurup öncelikleri gözden geçirmek her şeyi dengeler.`,
   habit:`Ortak hayallerinizi kâğıda döküp birlikte adım adım gerçekleştirmek ${fire} ile ${air} arasındaki hayranlığı ve heyecanı hep zirvede tutar.`
  };
 }
 if(pair === 'su-toprak'){
  const water = who('su'), earth = who('toprak');
  return {
   label:`Su (${water}) ve Toprak (${earth}) · En Bereketli Yuva Uyumu`,score:94,
   sameView:`${water} Su (${signOfEl('su')}), ${earth} ise Toprak (${signOfEl('toprak')}) grubunda. İkiniz de güvene, sadakate, aile huzuruna ve uzun ömürlü bir yuva kurmaya aynı ciddiyetle yaklaşıyorsunuz.`,
   diffView:`${water} kararlarında kalbini, sezgilerini ve ortamın sıcaklığını ön planda tutarken ${earth} somut gerçeklere, plana ve mantığa dayanır. ${earth} sevgisini sözden çok icraatla gösterir, ${water} ise duyguyu duymak ister.`,
   strength:`${water}’in sıcak şefkati ${earth}’in düzenli dünyasını yumuşatıp bereketlendirir; ${earth}’in sağlam duruşu ise ${water}’in hassas kalbine sarsılmaz bir güven ve yatak sunar. Evlilik ve aile kurmak için en uyumlu eşleşmedir.`,
   watch:`${earth} iş veya düzen telaşıyla duygusunu az gösterdiğinde ${water} ihmal edildiğini hissedip içine kapanır. ${earth}’in sıcak sözlerini esirgememesi, ${water}’in de beklentisini açık söylemesi bu uyumu kusursuzlaştırır.`,
   habit:`Birlikte güzel sofralar kurmak, doğada vakit geçirmek ve ortak aile gelenekleri oluşturmak aranızdaki bereketi ve huzuru her yıl katlar.`
  };
 }
 if(pair === 'ates-toprak'){
  const fire = who('ates'), earth = who('toprak');
  return {
   label:`Ateş (${fire}) ve Toprak (${earth}) · Hız ve Sabır Dengesi`,score:75,
   sameView:`${fire} Ateş (${signOfEl('ates')}), ${earth} ise Toprak (${signOfEl('toprak')}) grubunda. İkiniz de sonuca odaklanan, dürüstlüğe değer veren ve sorumluluk almaktan kaçmayan sağlam karakterlersiniz.`,
   diffView:`En belirgin farklılık karar hızınızdadır: ${fire} fikri beğendiği anda hemen harekete geçmek isterken ${earth} önce bütün riskleri hesaplayıp emin olmadan adım atmaz. ${fire} cesaretle, ${earth} ise sabırla ilerler.`,
   strength:`${fire} ilişkiye canlılık, cesaret ve ilk kıvılcımı getirir; ${earth} ise bu girişimi sabırla büyütüp kalıcı bir kazanca ve güvenli bir yuvaya dönüştürür. Birbirinizin eksiğini harika tamamlarsınız.`,
   watch:`${fire} sabırsızlanıp ${earth}’i fazla ağır bulabilir, ${earth} ise ${fire}’in acele kararlarından yorulabilir. Hız farkını eleştirmek yerine "başlatan ve sağlamlaştıran" iş bölümüne çevirmek büyük rahatlık verir.`,
   habit:`Büyük kararlarda ${fire}’in heyecanını dinleyip ${earth}’in planıyla takvime bağlamak ikinize de hem güven hem ivme kazandırır.`
  };
 }
 if(pair === 'hava-su'){
  const air = who('hava'), water = who('su');
  return {
   label:`Hava (${air}) ve Su (${water}) · Akıl ve Sezgi Buluşması`,score:74,
   sameView:`${air} Hava (${signOfEl('hava')}), ${water} ise Su (${signOfEl('su')}) grubunda. İkiniz de ince düşünen, insan psikolojisine meraklı, kaba güç yerine anlayışla hareket eden hassas zihinlersiniz.`,
   diffView:`Aynı olaya tamamen farklı pencerelerden bakarsınız: ${air} meseleyi soğukkanlı mantıkla ve kelimelerle çözmek isterken ${water} satır aralarındaki duyguyu ve niyeti okur. ${air} dışa dönük sosyalleşmeden, ${water} ise sakin yakınlıktan beslenir.`,
   strength:`${air} olaylara berrak akıl ve objektif bakış getirir, ${water} ise derin sezgi, şefkat ve sadakat katar. Birbirinizi gerçekten dinlediğinizde tek başınıza göremeyeceğiniz çok isabetli kararlar alırsınız.`,
   watch:`${air}’in mantıklı ve serin üslubu ${water}’e mesafeli gelebilir; ${water}’in alıngan suskunluğu ise ${air}’i şaşırtır. ${air}’in önce duyguyu anlayıp sonra çözüm önermesi, ${water}’in de aklındakini saklamadan söylemesi bağı sağlamlaştırır.`,
   habit:`Günün sonunda on beş dakika kesintisiz sohbet etmek ve önemli kararlarda hem ${air}’in mantığını hem ${water}’in iç sesini masaya koymak uyumunuzu hızla büyütür.`
  };
 }
 if(pair === 'ates-su'){
  const fire = who('ates'), water = who('su');
  return {
   label:`Ateş (${fire}) ve Su (${water}) · Yüksek Çekim ve Zıtlık Sınavı`,score:64,
   sameView:`${fire} Ateş (${signOfEl('ates')}), ${water} ise Su (${signOfEl('su')}) grubunda. Zıt elementler olmanıza karşın ikiniz de samimi, tutkulu, sevdiklerini bütün kalbiyle sahiplenen güçlü duygulara sahipsiniz.`,
   diffView:`Tepki biçiminiz tamamen zıttır: ${fire} öfkesini ve isteğini o anda yüksek sesle dışa vurup beş dakika sonra unuturken, ${water} kırıldığında ses çıkarmadan içine çekilir ve o sözü uzun süre kalbinde taşır.`,
   strength:`Aranızda güçlü bir çekim ve birbirini olgunlaştıran derin bir etki vardır. ${fire}, ${water}’e cesaret, özgüven ve harekete geçme gücü verir; ${water} ise ${fire}’e merhamet, sabır ve derinlik kazandırır.`,
   watch:`${fire}’in sert ve acele çıkışı ${water}’in hassas kalbini kolayca incitir, ${water}’in uzun küskünlüğü ise ${fire}’i hızla gerer. ${fire}’in ses tonunu yumuşatması, ${water}’in de kırgınlığını biriktirmeden söylemesi ilişkiyi mucizevi biçimde ferahlatır.`,
   habit:`Zor konuları gece geç saatte ve öfkeyle değil, ertesi gün sakin bir yürüyüşte konuşmayı kural yapmak aranızdaki çekimi kalıcı huzura dönüştürür.`
  };
 }
 // hava-toprak
 const air = who('hava'), earth = who('toprak');
 return {
  label:`Hava (${air}) ve Toprak (${earth}) · Özgürlük ve Düzen Dengesi`,score:66,
  sameView:`${air} Hava (${signOfEl('hava')}), ${earth} ise Toprak (${signOfEl('toprak')}) grubunda. İkiniz de gürültülü dramalardan uzak, aklı başında, mantıklı ve medeni iletişimden yana duruş sergilersiniz.`,
  diffView:`Hayat ritminiz farklı akar: ${air} değişim, yenilik, sosyallik ve esneklik ararken ${earth} net plan, sabit düzen ve somut güvence ister. ${air} anlık fikirlere açıktır, ${earth} ise önceden planlı adımları sever.`,
  strength:`${air} ilişkiye taze fikirler, sosyal canlılık ve ferahlık getirir; ${earth} ise bu fikirleri somut, güvenilir ve kalıcı bir düzene oturtur. Birlikte hem keyifli hem sağlam bir dünya kurabilirsiniz.`,
  watch:`${air} aşırı kuralcılıktan bunalabilir, ${earth} ise son dakika değişen planlardan yorulabilir. Kişisel özgürlük alanı ile ortak ev kurallarını baştan netleştirmek her iki tarafı da çok rahatlatır.`,
  habit:`Hafta içi ${earth}’in sevdiği düzenli planla ilerleyip hafta sonu ${air}’in keyif aldığı plansız keşiflere alan açmak ikinizin de gönlünü hoş tutar.`
 };
}

function buildParentingSynthesis(n1, s1, n2, s2){
 const e1 = s1.element, e2 = s2.element;
 let style = '';
 if(e1 === e2){
  style = `İkiniz de ${ELEMENTS[e1].label} grubunda olduğunuz için çocuk yetiştirmede temel değerleriniz büyük ölçüde örtüşür; ev içinde ortak bir dil kurmanız kolay olur. Tek dikkat edeceğiniz nokta aynı huyu ikiye katlamamaktır: farklı yönleri de dengeleyerek çocuğa hem sıcaklık hem sağlam sınırlar sunmak evinizi çok sağlıklı kılar.`;
 } else {
  const pair = [e1,e2].sort().join('-');
  const who = el => e1 === el ? n1 : n2;
  if(pair === 'su-toprak'){
   style = `Çocuk büyütmek için en dengeli aile iklimlerinden biri kurulur: ${who('su')} evlada derin şefkat, empati ve duygusal güven verirken ${who('toprak')} düzenli alışkanlıklar, sabır ve sağlam bir gelecek çatısı sunar.`;
  } else if(pair === 'ates-hava'){
   style = `Evinizde meraklı, özgüvenli ve sosyal çocuklar büyür: ${who('ates')} çocuğa cesaret, spor ve dik durma gücü aşılarken ${who('hava')} öğrenme sevgisi, konuşma becerisi ve geniş bir vizyon kazandırır; günlük uyku ve ödev saatlerinde ortak bir rutin belirlemeniz harika sonuç verir.`;
  } else if(pair === 'ates-toprak'){
   style = `${who('ates')} çocuğun cesaretini, girişkenliğini ve özgüvenini parlatırken ${who('toprak')} ona sabrı, emeğin değerini ve düzenli yaşamı öğretir. Disiplin konusunda çocuğun yanında ayrı kararlar vermeyip önceden baş başa anlaşmanız ebeveynliğinizi çok güçlendirir.`;
  } else if(pair === 'hava-su'){
   style = `${who('su')} çocuğun kalbini ve duygusal ihtiyacını ilk bakışta anlarken ${who('hava')} onunla arkadaş gibi sohbet edip zihnini açar. Evde sevgi ve iletişimin güçlü olduğu çok bilinçli bir aile ortamı doğar.`;
  } else if(pair === 'ates-su'){
   style = `${who('ates')} çocuğa cesaret ve kendi ayakları üstünde durma gücü verirken ${who('su')} ona şefkat, merhamet ve güvenli bir sığınak sunar. ${who('ates')}’in sertleşmeden rehberlik etmesi, ${who('su')}’nun da kaygıyla fazla korumacı olmaması çocuğa müthiş bir denge kazandırır.`;
  } else {
   style = `${who('hava')} çocuğun ufkunu, merakını ve sosyal becerilerini büyütürken ${who('toprak')} ona sorumluluk bilinci, düzen ve sağlam temeller kazandırır. Kurallarda birbirinizi desteklediğinizde hem özgür hem ayakları yere basan çocuklar yetiştirirsiniz.`;
  }
 }
 return s1.id === s2.id
  ? [style, `${n1} ve ${n2} aynı burcun (${s1.name}) ebeveynlik yaklaşımını paylaşır: ${s1.parenting}`]
  : [style, `${n1} (${s1.name} · ${ELEMENTS[s1.element].label}): ${s1.parenting}`, `${n2} (${s2.name} · ${ELEMENTS[s2.element].label}): ${s2.parenting}`];
}

export function rimAnalysis(r1,r2,name1,name2){
 let dominant = 1;
 if(r1 === r2) dominant = (r1 % 2 === 0) ? 2 : 1;
 else if((r1 % 2) === (r2 % 2)) dominant = r1 < r2 ? 1 : 2;
 else dominant = r1 > r2 ? 1 : 2;

 const leaderName = dominant === 1 ? name1 : name2;
 const anchorName = dominant === 1 ? name2 : name1;
 return {
  r1,r2,dominant,leaderName,anchorName,
  text:`Karar anlarında ve ilişkinin temposunda ${leaderName} ilk adımı atan, yönü belirleyen ve gündemi hızlandıran tarafta duruyor; ${anchorName} ise süreci tartıp dengeleyen, acele hataları önleyen ve ortamı olgunlaştıran rolde. Bu bir üstünlük yarışı değil, birbirini tamamlayan doğal bir iş bölümüdür; önemli kararlarda ikiniz de söz hakkını eşit koruduğunuzda birbirinizi yormadan çok uyumlu ilerlersiniz.`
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
 const rim = rimAnalysis(r1,r2,n1.input,n2.input);

 const sign1 = getZodiacById(sum1.mod12);
 const sign2 = getZodiacById(sum2.mod12);
 const el1 = ELEMENTS[sign1.element];
 const el2 = ELEMENTS[sign2.element];
 const elemInfo = buildElementDynamic(n1.input, sign1, n2.input, sign2);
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
  signBlend = `İkiniz de ${sign1.name} (${el1.label}) mizacı taşıdığınız için birbirinizin reflekslerini, beklentilerini ve hassasiyetlerini çabuk çözersiniz; tek dikkat edeceğiniz nokta aynı konuda karşılıklı inatlaşmamaktır.`;
 } else if(isFriend){
  signBlend = `${n1.input} (${sign1.name}) ile ${n2.input} (${sign2.name}) birbirini doğal olarak destekleyen iki dost burçtur; kendinizi zorlamadan aynı masada kolayca buluşursunuz.`;
 } else if(isFoe){
  signBlend = `${n1.input} (${sign1.name}) ile ${n2.input} (${sign2.name}) hayata farklı tempolardan bakar; birbirinizi değiştirmeye çalışmak yerine huy farkına saygı gösterdiğinizde çok güçlü bir tamamlayıcılık doğar.`;
 } else {
  signBlend = `${n1.input} (${sign1.name}) ile ${n2.input} (${sign2.name}) arasında keskin bir çatışma yoktur; bağınızın sıcaklığını karşılıklı özeniniz ve ortak hedefleriniz belirler.`;
 }

 const isWork = mode === 'work';
 const roleParagraph2 = `İsim kök sayılarınız da bu tabloyu tamamlıyor: ${n1.input} (${n1.vasat}) ilişkiye ${root1.title.toLowerCase()} getirirken, ${n2.input} (${n2.vasat}) tarafı ${root2.title.toLowerCase()} ile dengeyi büyütüyor.`;

 const sharedDayNote = sign1.day === sign2.day
  ? `İkinizin de uğurlu günü ${sign1.day}; önemli konuşmalar, nişan/imza ya da yeni ortak başlangıçlar için bu gün ikinize de çok rahat akar.`
  : `${n1.input} için ${sign1.day}, ${n2.input} için ${sign2.day} günleri destekleyicidir; ikiniz için önemli kararları bu iki günden birine denk getirmek akışı kolaylaştırır.`;

 const huyParagraphs = sign1.id === sign2.id
  ? [elemInfo.diffView, `${n1.input} ve ${n2.input} aynı burçta (${sign1.name} · ${el1.label}) buluştukları için benzer refleksler taşır: ${sign1.temperamentDetail}`]
  : [
     elemInfo.diffView,
     `${n1.input} (${sign1.name} · ${el1.label}): ${sign1.temperamentDetail}`,
     `${n2.input} (${sign2.name} · ${el2.label}): ${sign2.temperamentDetail}`
    ];

 const expectParagraphs = sign1.id === sign2.id
  ? [`${n1.input} ve ${n2.input} ilişkide aynı temel değerleri arar: ${sign1.expectation}`]
  : [
     `${n1.input} (${sign1.name} · ${el1.label}) ne bekler, ona ne iyi gelir? ${sign1.expectation}`,
     `${n2.input} (${sign2.name} · ${el2.label}) ne bekler, ona ne iyi gelir? ${sign2.expectation}`
    ];

 const sections = isWork ? [
  {id:'profil',title:'Benzerlikleriniz ve Ortak Bakış Açınız',paragraphs:[elemInfo.sameView, signBlend]},
  {id:'huylar',title:'Çalışma Huylarınız ve Farklılıklarınız',paragraphs:huyParagraphs},
  {id:'guc',title:'Ortaklıkta En Güçlü Yanlarınız',paragraphs:[marriage.gift, elemInfo.strength]},
  {id:'rol',title:'Görev Paylaşımı ve Karar Dengesi',paragraphs:[rim.text, roleParagraph2]},
  {id:'para',title:'Kazanç, Bütçe ve Büyüme Potansiyeli',paragraphs:[marriage.money]},
  {id:'cozum',title:'Anlaşmazlık Çıkabilecek Nokta ve Doğru Çözüm',paragraphs:[elemInfo.watch]},
  {id:'gelecek',title:'Uzun Vadeli Başarı İçin Öneriler',paragraphs:[marriage.future, `${elemInfo.habit} ${sharedDayNote}`]}
 ] : [
  {id:'profil',title:'Benzerlikleriniz ve Ortak Bakış Açınız',paragraphs:[elemInfo.sameView, signBlend]},
  {id:'huylar',title:'Huylarınız, Sularınız ve Farklılıklarınız',paragraphs:huyParagraphs},
  {id:'beklenti',title:'Birbirinizden Beklentileriniz: Kime Ne İyi Gelir?',paragraphs:expectParagraphs},
  {id:'guc',title:'Birbirinize En İyi Gelen Yanlarınız',paragraphs:[marriage.gift, elemInfo.strength]},
  {id:'rol',title:'Karar Alma, Denge ve İlişkideki Roller',paragraphs:[rim.text, roleParagraph2]},
  {id:'ev',title:'Ev Hayatı, Aile ve Günlük Düzen',paragraphs:[marriage.home]},
  {id:'cocuk',title:'Çocuk, Ebeveynlik ve Aile Büyütme Yaklaşımınız',paragraphs:buildParentingSynthesis(n1.input, sign1, n2.input, sign2)},
  {id:'para',title:'Para, Ortak Hedefler ve Bereket',paragraphs:[marriage.money]},
  {id:'cozum',title:'Tartışma Anları, Doğru Adımlar ve Uzun Ömürlü İlişki',paragraphs:[elemInfo.watch, marriage.future, `${elemInfo.habit} ${sharedDayNote}`]}
 ];

 const synthesized = {
  verdict,
  overallScore,
  mode,
  overview:`${n1.input} (${sign1.name} · ${el1.label}) ile ${n2.input} (${sign2.name} · ${el2.label}) bir araya geldiğinde ${verdict.toLowerCase()} ortaya çıkıyor. ${marriage.summary}`,
  sections
 };

 return {
  p1:{name:n1,mother:m1,total:sum1,sign:sign1,element:el1},
  p2:{name:n2,mother:m2,total:sum2,sign:sign2,element:el2},
  marriage,
  rim,
  elementMatch:{...elemInfo,isFriend,isFoe,parityMatch},
  overallScore,
  synthesized
 };
}
