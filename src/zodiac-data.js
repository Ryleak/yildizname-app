// 12 Burç — Sade, akıcı, somut İstanbul Türkçesi Yıldızname metinleri.
// Her bölüm farklı bir açıdan konuşur; tekrar, klişe, muğlak söz ve teknik jargon içermez.

export const ELEMENTS = {
 ates:{
  id:'ates',label:'Ateş',
  short:'Hızlı, atılgan ve doğrudan sonuca yürüyen yapı',
  blend:'İçinde beklemeye tahammülü olmayan, adım attığında çevresini harekete geçiren canlı bir ateş baskın.'
 },
 toprak:{
  id:'toprak',label:'Toprak',
  short:'Ağırbaşlı, sabırlı ve kalıcı düzen kuran yapı',
  blend:'Ayakların yere sağlam basar; gösterişli vaatler yerine zamanla sınanmış somut emeğe güvenirsin.'
 },
 hava:{
  id:'hava',label:'Hava',
  short:'Meraklı, konuşkan ve hızla bağ kuran yapı',
  blend:'Zihnin durmadan çalışır; yeni fikirler, canlı sohbetler ve hareketli çevreler seni diri tutar.'
 },
 su:{
  id:'su',label:'Su',
  short:'Derin hisseden, sezgisi güçlü ve koruyucu yapı',
  blend:'İnsanların sözünden çok ses tonunu ve niyetini okursun; bağ kurduğun kişileri sessizce korursun.'
 }
};

export const PLANETS_SIMPLE = [
 {id:0,name:'Güneş',day:'Pazar',tone:'dengeli',
  windowTitle:'Görünürlük ve Karar Saati',
  nowText:'Önemli kişilerle görüşmek, fikrini masaya koymak ve bekleyen bir kararı netleştirmek için elverişli bir saat. Kendini geriye çekmeden açık konuşmak işini kolaylaştırır.'},
 {id:1,name:'Ay',day:'Pazartesi',tone:'dengeli',
  windowTitle:'Ev, Aile ve İç Huzur Saati',
  nowText:'Aile içi konuşmalar, ev düzenini toplamak ve yakınlarınla gönül almak için yumuşak bir saat. Keskin hesaplar yerine sakin ve anlayışlı adımlar daha iyi sonuç verir.'},
 {id:2,name:'Merkür',day:'Çarşamba',tone:'dengeli',
  windowTitle:'Yazışma, Hesap ve İş Saati',
  nowText:'E-posta yazmak, sözleşme okumak, pazarlık yapmak, ders çalışmak ve dağınık işleri sıraya koymak için zihnin en berrak olduğu saatlerden biri.'},
 {id:3,name:'Venüs',day:'Cuma',tone:'uygun',
  windowTitle:'Gönül Alma, Barışma ve Uyum Saati',
  nowText:'Sevdiklerinle buluşmak, kırgınlıkları tatlıya bağlamak, davet düzenlemek, alışveriş ve estetik işler için günün en tatlı saatlerinden biri.'},
 {id:4,name:'Mars',day:'Salı',tone:'sakin',
  windowTitle:'Hızlı İş Bitirme Saati (Üsluba Dikkat)',
  nowText:'Fiziksel emek, spor ve tek başına bitirilecek teknik işler için güçlü bir saat. Ancak tartışmaya açık nazik konuşmaları ve ani tepkileri bu saatte ertelemek daha doğrudur.'},
 {id:5,name:'Jüpiter',day:'Perşembe',tone:'uygun',
  windowTitle:'Günün En Bereketli Başlangıç Saati',
  nowText:'Yeni bir işe adım atmak, başvuru yapmak, önemli bir anlaşmayı konuşmak ve büyük planları başlatmak için günün en açık ve destekleyici saati.'},
 {id:6,name:'Satürn',day:'Cumartesi',tone:'sakin',
  windowTitle:'Düzen, Hesap ve Sabır Saati',
  nowText:'Hızlı sonuç bekleyen yeni girişimler yerine yarım kalan işleri kapatmak, borç ve bütçe düzenlemek, arşiv yapmak ve sessizce derin çalışmak için doğru bir saat.'}
];

export const ZODIAC = [
 {
  id:1,name:'Koç',symbol:'♈',dates:'21 Mart – 20 Nisan',
  planet:'Mars',planetId:4,element:'ates',parity:'tek',
  day:'Salı',stone:'Yakut ve Akik',color:'Kırmızı',
  friends:[3,5,9],foes:[4,10],
  core:'İçgüdün beklemek değil, hemen harekete geçmektir. Bir mesele uzadığında ya da insanlar lafı dolandırdığında sabrın hızla tükenir ve işi bizzat eline alırsın. Açık sözlü ve koruyucu olduğun için zor anlarda çevren senden güç alır; ancak öfkelendiğin anlarda sözlerin niyetinden daha sert çıkabilir. Tepki vermeden önce kısa bir nefes payı bıraktığında cesaretin seni hep öne taşır.',
  male:'Kendi yolunu kendin çizmeyi seçersin; başkasının gölgesinde kalmak ya da gereksiz talimat dinlemek seni çabuk gerer. Sorumluluk almaktan kaçmazsın, sevdiklerine karşı mert ve cömert davranırsın. İnat ettiğin yerde geri adım atmakta zorlandığın için yakın ilişkilerde haklı çıkmaktan çok meseleyi çözmeye odaklanman işini kolaylaştırır.',
  female:'Kendi ayakların üstünde durmak senin için pazarlık konusu değildir. Evde de işte de düzeni kendin kurarsın; yarım sözlerden, oyalamadan ve samimiyetsiz tavırlardan bir anda soğursun. Değer verdiğin insanları sonuna kadar savunursun; aynı açıklığı ve kararlılığı karşı taraftan da beklediğin için belirsiz ilişkilerde uzun süre kalmazsın.',
  love:'Sevdiğini saklamaz, ilgini net davranışlarla gösterirsin. Aşkta oyun oynanmasından ve imalı konuşmalardan hiç hoşlanmazsın; doğrudan konuşan, omurgası sağlam bir eşle hızla bağ kurarsın. Tartışma anında son sözü söylemek yerine ortamı beş dakika soğutmak ev içindeki sıcaklığı uzun yıllar korur.',
  work:'Rekabetin olduğu, hızlı karar gereken ve inisiyatif alabildiğin işlerde çabuk yükselirsin. Kendi işini kurmak, ekip yönetmek, satış ya da teknik çözümler üretmek sana dar masa başı rutininden çok daha fazla kazandırır. Kazancın hareketle gelir; ani harcamalara ve yazılı olmayan ortaklıklara sınır koyduğunda birikimin sağlam büyür.',
  social:'İnsanlarla ya hemen ısınırsın ya da hiç zorlamadan mesafeni koyarsın. Samimi, enerjik ve açık fikirli çevrelerde keyfin yerine gelir; sürekli şikâyet eden ya da aşırı alıngan kişiler seni yorar. Dostlarına zor günde ilk koşan kişi olduğun için az ama güvenilir bir çevre kurarsın.',
  gifts:'Zor ve belirsiz anlarda herkesin tereddüt ettiği ilk adımı senin atabilmen en nadir yeteneğindir. Sıfırdan iş kurmak, tıkanmış bir ekibi harekete geçirmek ve kimsenin cesaret edemediği gerçeği açıkça dile getirmek seni hızla öne çıkarır. Hızlı toparlanma gücün yüksektir; bir aksilik yaşandığında geride takılıp kalmadan ertesi sabah yeni planla ayağa kalkarsın.',
  luck:'Şansın ve bereketin beklemekle değil, doğrudan harekete geçtiğin anlarda açılır. Cesur bir telefon açtığında, yeni bir girişime ilk elini uzattığında ya da rekabetçi bir masada fikrini net sunduğunda kapılar hızla aralanır. Kendi emeğinle başlattığın bağımsız işler sana her zaman en temiz kazancı getirir.',
  balance:'İçinde biriken hızı ve gerginliği düzenli yürüyüşle, sporla ve su kenarında vakit geçirerek atarsın. Akşam öfkesiyle karar vermek yerine ertesi sabahın sakinliğini beklemek en büyük kazancındır.'
 },
 {
  id:2,name:'Boğa',symbol:'♉',dates:'21 Nisan – 20 Mayıs',
  planet:'Venüs',planetId:3,element:'toprak',parity:'cift',
  day:'Cuma',stone:'Zümrüt ve Firuze',color:'Yeşil',
  friends:[4,6,10],foes:[5,11],
  core:'Hayatta aradığın ilk şey geçici heyecan değil, ayağını yere sağlam basacağın huzurlu bir düzendir. Süslü laflara çabuk kanmazsın; bir insanı da bir işi de zamana yayarak, davranışlarına bakarak tartarsın. Güven verdiğin için çevren zor zamanlarda sana danışır; ancak alıştığın düzen aniden değiştiğinde sert direnç gösterirsin. Yeniliği tehdit görmeden adım adım kabul ettiğinde kurduğun hayat çok uzun ömürlü olur.',
  male:'Sözünün arkasında duran, çalışkan ve ailesinin geçimini her şeyin önünde tutan sağlam bir yapın var. Gösterişten uzak durursun ama kaliteli eşyayı, güzel sofrayı ve sakin bir evi seversin. Kırıldığında bunu hemen belli etmezsin fakat uzun süre unutmazsın; içinde büyütmeden konuşmak omuzlarındaki yükü hafifletir.',
  female:'Bulunduğun yere sıcaklık, zarafet ve güven katan sakin bir duruşun var. Tutarsız ve sözünde durmayan insanlarla arana erken mesafe koyarsın. Pratik aklın ve estetik zevkin sayesinde hem işinde hem evinde sağlam bir düzen kurarsın; başkalarının rahatını düşünürken kendi yorgunluğunu ihmal etmemen gerekir.',
  love:'İlişkide sadakat, sıcak ilgi ve güven duygusu senin temel ölçündür. Sevdiğin kişiyi sahiplenir, onun hayatını kolaylaştırmak için elinden geleni yaparsın. Kırıldığında susup içine kapanmak yerine neye üzüldüğünü açıkça dile getirdiğinde karşındaki kişi seni çok daha kolay anlar ve aranızdaki bağ derinleşir.',
  work:'Para yönetimi, gayrimenkul, gıda, tasarım, üretim, zanaat ve uzun vadeli yatırım alanlarında güçlü bir yeteneğin var. Riskli sıçramalar yerine adım adım büyüyen güvenli kazanç yolları sana çok daha iyi gelir. Birikim yapma becerin yüksektir; değişen koşullara zamanında uyum sağlamak gelirini büyütür.',
  social:'Kalabalık ve gürültülü çevreler yerine yıllardır tanıdığın, yanında rahat ettiğin birkaç gerçek dostu tercih edersin. Misafir ağırlamayı ve sofranı paylaşmayı seversin; aceleci ya da sürekli fikir değiştiren insanlar seni yorar.',
  gifts:'Dağınık bir ortamı kısa sürede huzurlu, düzenli ve kaliteli bir yaşam alanına dönüştürme becerin çok güçlüdür. İnsanlar yanında kendini güvende hisseder; çünkü paniğe kapılmadan, sağlam adımlarla ve sözünden dönmeden yürürsün. Kaliteli olanı sahtesinden ilk bakışta ayıran incelikli bir zevkin ve sabırlı bir üretim gücün vardır.',
  luck:'Bereketin uzun vadeli güven bağlarından, sabırla büyüttüğün birikimlerden ve somut değer üreten işlerden gelir. Toprak, mülk, kaliteli gıda, tasarım ve yıllar içinde oturmuş müşteri ilişkileri sana hem huzur hem kalıcı refah taşır. Cömertçe paylaştığın sofralar evinin bereketini hep artırır.',
  balance:'Hareketsizlik ve fazla yük biriktirmek seni ağırlaştırır; açık havada düzenli yürüyüş ve kullanmadığın eşyaları sadeleştirmek zihnini hemen açar.'
 },
 {
  id:3,name:'İkizler',symbol:'♊',dates:'21 Mayıs – 21 Haziran',
  planet:'Merkür',planetId:2,element:'hava',parity:'cift',
  day:'Çarşamba',stone:'Akik ve Sitrin',color:'Açık Mavi ve Sarı',
  friends:[5,7,11],foes:[6,12],
  core:'Zihnin çok hızlı çalışır; başkalarının saatlerce çözemediği bir konuyu birkaç dakikada kavrar ve yalın biçimde anlatırsın. Konuşma, yazma ve insanları birbirine bağlama yeteneğin sayesinde her ortamda kolayca yer bulursun. Tek zorlandığın yer, aynı anda üç dört farklı hevese dağılıp elindeki işi yarım bırakma eğilimindir. Önündeki seçenekleri iki ana hedefe indirdiğinde zekân gözle görülür bir başarıya dönüşür.',
  male:'Hazırcevap, meraklı, ticarete ve iletişime doğal yatkınlığı olan hareketli bir yapın var. Tekdüze bir hayat seni çabuk sıkar; seyahat, yeni projeler ve farklı insanlarla tanışmak enerjini tazeler. Söz verdiğin işleri takvime bağlayıp sonuna kadar götürdüğünde çevrende itibarın hızla yükselir.',
  female:'İfade gücün, gözlem yeteneğin ve hızlı öğrenme becerinle girdiğin her ortamda fark edilirsin. İnsanları rahatlatan, sohbeti akıtan canlı bir dilin var. Karar aşamasında iki seçenek arasında fazla gidip gelmek seni yorar; kendine net bir karar günü koyup tek yöne yürüdüğünde hem işinde hem özel hayatında rahatlarsın.',
  love:'Aşkta her şeyden önce sohbet edebileceğin, zihnine denk ve seni kısıtlamayan bir eş ararsın. Sürekli hesap soran, boğucu kıskançlıklar barındıran ilişkilerden hızla uzaklaşırsın. Duygularını yalnızca şakayla ya da mantıkla geçiştirmek yerine kalbinden geçeni açık söylediğinde ilişkinde derin bir güven doğar.',
  work:'İletişim, eğitim, yazılım, medya, satış, danışmanlık, ticaret ve aracılık alanlarında doğal bir avantajın var. Bilgiyi ve insan ağını kazanca çevirmekte çok başarılısın. Gelirini tek kapıya bağlamak yerine uzmanlaştığın iki tamamlayıcı alanda düzenli sistem kurman sana en iyi kazancı getirir.',
  social:'Farklı yaşlardan ve mesleklerden insanlarla kolayca arkadaş olursun. Meraklı, esprili ve yeni fikirlere açık sohbetler seni besler; aşırı katı, değişime kapalı ve ağırkanlı çevrelerde çabuk bunalırsın.',
  gifts:'Zor ve teknik konuları herkesin anlayacağı berrak cümlelere çevirme yeteneğin seni girdiğin her masada vazgeçilmez kılar. Farklı alanlardan iki fikri birleştirip kimsenin aklına gelmeyen pratik çözümler üretirsin. Yeni araçları, dilleri ve yöntemleri yaşıtlarından çok daha kısa sürede kavrayıp uygulamaya dökersin.',
  luck:'Fırsatların en çok sohbet, tavsiye, doğru zamanda gelen bir haber ve insan bağlantıları üzerinden açılır. Kısa yolculuklar, eğitimler, yazı ve dijital projeler hayatına beklenmedik kapılar getirir. Merakını somut bir ürüne çevirdiğinde kazancın birden fazla koldan akmaya başlar.',
  balance:'Sürekli bilgi ve ekran akışı zihnini yorduğu için akşamları telefona sınır koymak ve aklındakileri kâğıda yazmak uyku kaliteni doğrudan düzeltir.'
 },
 {
  id:4,name:'Yengeç',symbol:'♋',dates:'22 Haziran – 22 Temmuz',
  planet:'Ay',planetId:1,element:'su',parity:'tek',
  day:'Pazartesi',stone:'İnci ve Aytaşı',color:'Beyaz ve Gümüş',
  friends:[2,8,12],foes:[1,7],
  core:'İnsanların ne söylediğinden çok nasıl hissettiğini ilk bakışta anlayan güçlü bir sezgin var. Ailene, köklerine ve güvendiğin birkaç insana derin bir vefayla bağlanırsın; onların derdini kendi derdin gibi sırtlanırsın. Kırıldığında sert kavga çıkarmak yerine kabuğuna çekilir ve o kırgınlığı uzun süre hafızanda tutarsın. Sınırlarını küsmek yerine sakin bir dille ortaya koyduğunda şefkatin hem seni hem çevreni iyileştirir.',
  male:'Evine, ailesine ve sözüne sahip çıkan, dışarıda temkinli ama yakınlarının yanında son derece sıcak bir duruşun var. Gerçekten güvenmediğin kimseye içini açmazsın. Geçmişteki bir kırgınlığı bugünkü kararlarına taşımadığında iş ve aile hayatında çok huzurlu ve bereketli bir düzen kurarsın.',
  female:'Yüksek empatin, güçlü hafızan ve sıcak yuva kurma becerinle çevrenin sığınağı olursun. Sevdiklerin için fedakârlık yapmaktan çekinmezsin; ancak emeğin görülmediğinde sessizce yorulursun. Kalbinin sesini somut gerçeklerle tartarak karar verdiğinde yanılma payın çok düşer.',
  love:'İlişkide geçici hevesler değil, sadakat, güven ve ortak bir yuva kurma niyeti ararsın. Sevdiğin kişinin en küçük moral bozukluğunu fark eder ve hemen yanında durursun. Alındığında susup karşı tarafın anlamasını beklemek yerine neye ihtiyacın olduğunu doğrudan söylemek evliliğini çok rahatlatır.',
  work:'Eğitim, danışmanlık, sağlık, gıda, emlak, aile işletmeleri ve insanla doğrudan temas eden işlerde yüksek başarı yakalarsın. Müşteri ve ekip ilişkilerinde uzun ömürlü güven kurarsın. İş hayatında kişisel alınganlık yerine yazılı kurallarla ilerlediğinde maddi istikrarın düzenli artar.',
  social:'Herkesle hemen samimi olmazsın ama dost bildiğin kişiyi yıllarca bırakmazsın. Sıcak, samimi ve vefalı sofralar seni besler; kaba üslup, yüksek ses ve vefasızlık arana kalın bir duvar örer.',
  gifts:'İnsanların söylenmeyen ihtiyacını sezme ve kırgın gönülleri onarma becerin olağanüstü güçlüdür. Güçlü hafızan ve koruyucu liderliğin sayesinde kurduğun aile ya da ekip içinde herkes kendini evinde hisseder. Zamanlamayı sezgisel olarak çok iyi yakalar, ne zaman susup ne zaman destek vereceğini doğal biçimde bilirsin.',
  luck:'Bereketin en çok aile bağlarından, ev ve mülk düzeninden ve insanlara güven veren samimi hizmetlerden gelir. Gönül alarak kurduğun uzun ömürlü dostluklar zor zamanlarında sana beklenmedik destek kapıları açar. Yuva huzurun yerinde olduğunda iş ve kazanç yolların da hızla açılır.',
  balance:'Başkalarının dertlerini sünger gibi çektiğin için kalabalıktan sonra tek başına sessiz bir mola vermek ve uyku düzenini korumak ruh hâlini hemen dengeler.'
 },
 {
  id:5,name:'Aslan',symbol:'♌',dates:'23 Temmuz – 22 Ağustos',
  planet:'Güneş',planetId:0,element:'ates',parity:'tek',
  day:'Pazar',stone:'Yakut ve Kehribar',color:'Altın Sarısı',
  friends:[1,3,9],foes:[2,8],
  core:'Bulunduğun ortamda duruşunla, sıcaklığınla ve sözünün ağırlığıyla doğal olarak öne çıkarsın. Küçük hesapların ve dedikodunun peşine düşmezsin; açık yüreklilikle, büyük düşünerek ve sevdiklerini koruyarak hareket edersin. Emeğinin görülmemesi ya da saygısız bir üslup gururunu hızla yaralar ve bir anda soğumana yol açar. Gücünü mütevazı bir olgunlukla taşıdığında insanların gönlünde sarsılmaz bir yer edinirsin.',
  male:'Onuruna düşkün, mert, cömert ve verdiği sözü tutan bir kişiliğin var. Çevrene destek olmaktan ve sofranı paylaşmaktan büyük keyif alırsın. Eleştiri aldığında hemen savunmaya geçmek yerine işine yarayan payı ayırdığında liderliğin çok daha olgunlaşır.',
  female:'Sıcak gülüşün, kendinden emin tavrın ve zarafetinle girdiğin her ortamda dikkat çekersin. Sevdiklerine karşı son derece koruyucu ve cömertsin; ancak saygı ve sadakat konusunda asla taviz vermezsin. Kendi üretim alanını ve söz hakkını koruduğun bir yaşamda enerjin hep parlak kalır.',
  love:'Aşkta gösterişten çok yürekten gelen sadakat, takdir ve açık sevgi ararsın. Eşini gururla sahiplenir, onun başarısını kendi başarın gibi kutlarsın. Tartışmalarda gururu araya sokmadan duygusunu samimi biçimde paylaşan bir tavır, ilişkini yıllarca sıcak tutar.',
  work:'Yönetim, girişimcilik, sahne, medya, tasarım, eğitim ve marka kurma alanlarında güçlü bir yolun var. İnsanları motive etme ve büyük resmi gösterme becerin yüksektir. Cömert harcama eğilimini düzenli bir bütçe planıyla dengelediğinde kalıcı bir varlık kurarsın.',
  social:'Neşeli, dürüst ve cömert insanlarla bir arada olmaktan keyif alırsın. Arkadan konuşan, kıskanç ya da cimri tavırlar seni anında soğutur; dostların için her zaman güvenilir bir dayanak olursun.',
  gifts:'İnsanlara cesaret aşılama, dağılmış bir topluluğa moral verme ve büyük hedefleri görünür kılma yeteneğin doğuştandır. İşine kendi imzanı ve zarafetini kattığın için yaptığın eserler sıradan kalmaz, çabuk takdir görür. Cömertliğin ve açık sözlü duruşun seni saygın çevrelerde hızla güvenilen bir yüz hâline getirir.',
  luck:'Şansın ve bereketin saklandığın yerde değil, kendi yeteneğini ve emeğini gururla ortaya koyduğun sahnede açılır. Liderlik üstlendiğin, yaratıcı yönünü gösterdiğin ve cömertçe paylaşım yaptığın işlerde itibarınla birlikte kazancın da büyür. Saygın kişilerden gördüğün destek yolunu sık sık kısaltır.',
  balance:'Güneş ışığı, yaratıcı hobiler ve açık havada vakit geçirmek enerjini hızla toplar. Dinlenmeyi zayıflık görmeden kendine haftalık nefes alanı ayırman seni diri tutar.'
 },
 {
  id:6,name:'Başak',symbol:'♍',dates:'23 Ağustos – 22 Eylül',
  planet:'Merkür',planetId:2,element:'toprak',parity:'tek',
  day:'Çarşamba',stone:'Yeşim ve Ametist',color:'Lacivert ve Toprak Tonları',
  friends:[2,8,10],foes:[3,9],
  core:'Başkalarının gözünden kaçan en küçük eksiği ilk bakışta yakalayan keskin bir dikkatin var. Bir işi üstlendiğinde yarım bırakmazsın; kimse kontrol etmese bile en düzgün hâline gelene kadar uğraşırsın. Bu yüzden zor ve ince işler hep sana emanet edilir; ancak her şeyin kusursuz olmasını beklemek hem seni hem yakınlarını yorar. Yeterince iyi olanı kabul edip kendini biraz serbest bıraktığında zihnin ferahlar ve üretimin katlanır.',
  male:'Planlı, ölçülü, gereksiz riske girmeyen ve sözünden önce yaptığı işle konuşan güvenilir bir yapın var. Sorunları büyümeden çözer, düzen kurarsın. Çevrendekileri düzeltirken önce takdirini dile getirmen insanlarla bağını çok daha sıcak hâle getirir.',
  female:'Yüksek dikkatin, temiz zevkin ve pratik aklın sayesinde hem evde hem işte her işi kolaylaştırırsın. Sevdiklerinin ihtiyacını onlar söylemeden düşünürsün. Başkalarının sorumluluğunu tek başına sırtlanmadığında ve kendi emeğini küçümsemediğinde hayatın belirgin biçimde hafifler.',
  love:'Sevgini abartılı laflarla değil, günlük özenle, sadakatle ve zor günde yanında durarak gösterirsin. Dağınık, sorumsuz ve sözünde durmayan insanlara güvenemezsin. İlişkide kusur arayan iç sesi susturup takdirini sesli söylediğinde çok huzurlu bir evlilik kurarsın.',
  work:'Mühendislik, yazılım, finans, muhasebe, sağlık, editörlük, araştırma ve planlama gerektiren her alanda üst düzey verim üretirsin. Hataları önceden gördüğün için bulunduğun yerin bel kemiği olursun. Emeğinin maddi karşılığını alçakgönüllülükle düşük tutmamaya özen göstermelisin.',
  social:'Samimi, aklı başında ve sözüne güvenilir az sayıda dostla derin sohbetler etmeyi seversin. Aşırı gürültülü, dağınık ve boş vaatlerle dolu çevrelerde çabuk yorulursun.',
  gifts:'Karmaşık bir sorunu sade adımlara bölüp kusursuz bir sisteme dönüştürme becerin çok değerlidir. Başkalarının gözden kaçırdığı ince hataları büyümeden yakaladığın için hem zaman hem para kurtarırsın. Güvenilirliğin ve temiz işçiliğin en büyük kartvizitindir; bir kez seninle çalışan kimse başka adres aramaz.',
  luck:'Bereketin uzmanlıktan, tertipli çalışma disiplininden ve temiz referanslardan gelir. İnsanlar işini eksiksiz ve zamanında teslim ettiğini gördükçe yeni fırsatlar kendiliğinden kapını çalar. Bilgiye ve el becerisine yaptığın her yatırım katlanarak geri döner.',
  balance:'Zihnin ayrıntılarda fazla dolaştığı için düzenli uyku, sade beslenme ve haftada bir hiçbir plan yapmadan geçirdiğin serbest zaman gerginliğini tamamen çözer.'
 },
 {
  id:7,name:'Terazi',symbol:'♎',dates:'23 Eylül – 22 Ekim',
  planet:'Venüs',planetId:3,element:'hava',parity:'cift',
  day:'Cuma',stone:'Zümrüt ve Opal',color:'Açık Yeşil ve Pastel Mavi',
  friends:[3,9,11],foes:[4,10],
  core:'İncelikli, adalet duygusu güçlü ve taraflar arasında denge kuran uzlaşmacı bir yapın var. Kabalıktan, yüksek sesten ve tek taraflı yargıdan uzak durursun; iki tarafı da dinlemeden hüküm vermezsin. İnsanlar anlaşmazlık yaşadığında sana danışır; ancak herkesi memnun etmeye çalışmak kendi kararını geciktirir ve içinde sessiz bir yorgunluk biriktirir. Gerektiğinde nazik ama kesin bir "hayır" diyebildiğinde hem saygınlığın hem huzurun büyür.',
  male:'Zarif tavırlı, hoşsohbet, ortaklık ve ekip işine yatkın bir duruşun var. Kavga yerine konuşarak çözmeyi seçersin. Zor kararları ertelemek yerine kısa bir değerlendirmeden sonra net adım attığında iş ve aile hayatında güçlü bir liderlik kurarsın.',
  female:'Estetik zevkin, tatlı dilin ve insanları bir araya getiren uyumlu doğanla her ortamda aranan bir yüz olursun. İlişkilerde karşılıklılık ve nezaket senin temel ölçündür. Başkalarının beklentisini kendi isteğinin önüne koymadığın sürece iç huzurun hiç bozulmaz.',
  love:'Hayatı bir eşle paylaşmak, karşılıklı saygı ve zarafet içinde yürümek doğanda var. Kaba üslup ve ilgisizlik bağını hızla aşındırır; ortak zevkler ve düzenli sohbet ise aşkını canlı tutar. İçindeki rahatsızlığı barış bozulmasın diye saklamayıp sakin bir dille paylaştığında gerçek uyumu yakalarsın.',
  work:'Hukuk, arabuluculuk, tasarım, mimarlık, halkla ilişkiler, danışmanlık ve ortaklı işlerde çok başarılı olursun. İnsanlar arasında güven köprüsü kurmak en güçlü yeteneğindir. Ortaklıklarda görev ve gelir paylaşımını baştan yazılı belirlemen sonradan çıkacak pürüzleri önler.',
  social:'Kültürlü, nazik ve karşılıklı saygıya değer veren çevrelerde keyfin açılır. Sert, kavgacı ya da empatisiz ortamlar enerjini hızla tüketir.',
  gifts:'Zıt fikirdeki iki insanı kırmadan aynı masada uzlaştırma ve gergin havayı zarafetle yumuşatma yeteneğin çok güçlüdür. Güzelliği, ölçüyü ve uyumu ilk bakışta seçen doğal bir estetik gözün vardır. Nezaketinle en zor kapıları bile kavga etmeden açabilir, insanlarda uzun ömürlü bir güven duygusu bırakırsın.',
  luck:'Şansın ve bereketin doğru ortaklıklardan, nezaketle kurduğun insan ilişkilerinden ve estetik değer taşıyan işlerden akar. Tek başına boğuşmak yerine güvenilir bir eş ya da iş ortağıyla yürüdüğünde kazancın ve huzurun belirgin biçimde katlanır.',
  balance:'Temiz ve ferah bir yaşam alanı, güzel müzik ve günde on dakika yalnız kendi önceliklerini yazmak kararsızlığını ortadan kaldırır.'
 },
 {
  id:8,name:'Akrep',symbol:'♏',dates:'23 Ekim – 21 Kasım',
  planet:'Mars',planetId:4,element:'su',parity:'tek',
  day:'Salı',stone:'Lal ve Kırmızı Akik',color:'Bordo ve Koyu Kırmızı',
  friends:[3,4,6,12],foes:[5,11],
  core:'Yüzeysel olanla asla yetinmez, her insanın ve her olayın ardındaki gerçek niyeti okursun. İraden son derece güçlüdür; kriz anlarında başkaları paniğe kapılırken sen soğukkanlı kalıp çıkış yolunu bulursun. Güvenini kazanmak kolay değildir; bir kez güvendiğinde ise sonuna kadar sadık kalır ve sır tutarsın. Eski kırgınlıkları ve şüpheleri içinde büyütmek yerine affedip önüne baktığında olağanüstü bir yenilenme gücü sergilersin.',
  male:'Az konuşup öz söyleyen, başladığı işi bitirmeden bırakmayan kararlı bir duruşun var. Gösterişten hoşlanmazsın; gerçek gücü sessiz disiplinde ve stratejide görürsün. Her şeyi kontrol etme dürtünü biraz gevşetip güvendiğin insanlara alan açtığında ilişkilerin çok daha huzurlu akar.',
  female:'Keskin önsezin, güçlü iraden ve mahremiyete verdiğin önemle hemen fark edilirsin. Yapmacık tavırları saniyesinde sezersin; dürüstlük ve sadakat senin için her şeyden önce gelir. İçinde büyüttüğün soruları sınama oyununa çevirmeden doğrudan ve sakin sorduğunda gönül yükün hafifler.',
  love:'Yüzeysel flörtlerle vakit kaybetmezsin; ilişkide tam sadakat, dürüstlük ve derin bir bağ ararsın. Sevdiğinde bütün kalbinle sahiplenir ve eşini her şartta desteklersin. Kıskançlık ve şüpheyi konuşarak çözdüğünde ömürlük, sarsılmaz bir birliktelik kurarsın.',
  work:'Araştırma, finans, yatırım, psikoloji, güvenlik, tıp, veri analizi ve strateji gerektiren derin işlerde fark yaratırsın. Başkalarının gözden kaçırdığı gizli bağlantıları hızla çözersin. Ortak bütçe ve işlerde şeffaflık ilkesini korumak uzun vadeli güveni pekiştirir.',
  social:'Herkese açılmazsın; birkaç gerçek sırdaş senin için yüz yüzeysel tanıdıktan değerlidir. İkiyüzlülüğe ve tutarsızlığa tahammülün yoktur; dostluğuna ihanet edilmediği sürece sonuna kadar vefalısın.',
  gifts:'İnsan sarraflığın, kriz anındaki sarsılmaz soğukkanlılığın ve bir konunun köküne inen derin araştırma gücün en büyük üstünlüğündür. Başkalarının yarım bıraktığı zorlu dönüşüm süreçlerini sen tek başına sonuca götürebilirsin. Sır saklama ve sadakat gücün sayesinde çevrenin en kritik emanetleri hep sana güvenilir.',
  luck:'Bereketin yüzeysel işlerden değil, derin uzmanlık, stratejik yatırım ve ortak kaynakları doğru yönetmekten gelir. Bir dönemi kapatıp yenisine geçtiğin büyük karar anlarında eskisinden çok daha güçlü bir yükseliş yakalarsın.',
  balance:'Yoğun duyguları içine attığında baskı birikir; düzenli fiziksel egzersiz, su kenarında yürüyüş ve güvendiğin biriyle açıkça konuşmak seni hızla rahatlatır.'
 },
 {
  id:9,name:'Yay',symbol:'♐',dates:'22 Kasım – 21 Aralık',
  planet:'Jüpiter',planetId:5,element:'ates',parity:'cift',
  day:'Perşembe',stone:'Firuze ve Mavi Safir',color:'Koyu Mavi ve Mor',
  friends:[1,5,11],foes:[6,12],
  core:'Ufku geniş, iyimser, öğrenmeye ve yeni yerler görmeye açık, cömert bir yapın var. Küçük kısıtlamalara, dar kalıplara ve kısır tartışmalara sığmazsın; olaylara hep büyük pencereden bakarsın. Çevrene umut ve ferahlık verirsin; ancak ayrıntıları hafife almak ve iyi niyetle fazla söz vermek zaman zaman gecikme yaratır. Büyük hedeflerini somut bir takvime bağladığında hem bilgi hem bereket bakımından çok geniş kapılar açarsın.',
  male:'Açık sözlü, misafirperver, araştırmacı ve özgürlüğüne düşkün bir yapın var. Farklı şehirler, yeni kültürler ve büyük fikirler seni canlı tutar. Doğrudan konuşurken kırıcı olmamaya özen gösterdiğinde her mecliste kolayca dost kazanırsın.',
  female:'Neşeli, meraklı, dürüst ve ufkunu sürekli genişleten canlı bir kişiliğin var. Baskıcı ortamlarda duramazsın; güvenle özgürlüğün bir arada olduğu bağlarda çiçek açarsın. Büyük hayallerini günlük küçük adımlara böldüğünde hepsini gerçeğe dönüştürürsün.',
  love:'İlişkide önce sağlam bir dostluk, ortak keşif ve karşılıklı güven ararsın. Seni kısıtlamayan, birlikte gülebileceğin ve büyüyebileceğin bir eşle çok cömert, neşeli bir yuva kurarsın. Verdiğin sözleri ve gündelik sorumlulukları aksatmamak aranızdaki güveni sarsılmaz kılar.',
  work:'Eğitim, akademi, yayıncılık, dış ticaret, hukuk, turizm, yazılım ve uluslararası projelerde parlak fırsatlar yakalarsın. Uzak şehirlerle ve farklı kültürlerle yapılan işler kazancını artırır. İyimser harcamalar yanında mutlaka kenarda bir yedek birikim tutman rahatlığını korur.',
  social:'Farklı görüşlere açık, güler yüzlü ve samimi insanlarla çabuk kaynaşırsın. Sürekli şikâyet eden, karamsar ya da küçük hesapçı ortamlar enerjini hızla düşürür.',
  gifts:'En dar zamanlarda bile çıkış yolunu gören iyimser bakışın ve insanlara umut aşılayan canlı anlatımın çok değerlidir. Büyük resmi hızla okur, farklı kültürler ve disiplinler arasında kolayca köprü kurarsın. Öğrenme sevgin ve cömert ruhun sayesinde yaşın ilerledikçe bilgeliğin ve etkin büyür.',
  luck:'Şansın ve bereketin hareketle, yolculuklarla, yüksek eğitimle ve geniş çevrelerle katlanır. Uzak şehirlerle kurduğun işler, yeni diller ve ufkunu büyüten cesur adımlar sana hep beklenmedik ferahlıklar ve geniş fırsatlar getirir.',
  balance:'Açık havada uzun yürüyüşler, yeni bir beceri öğrenmek ve kısa seyahatler seni hemen tazeler; her işte ölçüyü korumak enerjini uzun süre diri tutar.'
 },
 {
  id:10,name:'Oğlak',symbol:'♑',dates:'22 Aralık – 19 Ocak',
  planet:'Satürn',planetId:6,element:'toprak',parity:'tek',
  day:'Cumartesi',stone:'Oniks ve Siyah Akik',color:'Koyu Lacivert ve Kahve',
  friends:[2,6,12],foes:[1,7],
  core:'Sabırlı, disiplinli, sorumluluk duygusu yüksek ve hedefe ağır ama emin adımlarla yürüyen olgun bir yapın var. Kolay yollara ve geçici alkışlara itibar etmezsin; yıllar sonra bile ayakta duracak kalıcı bir düzen kurmak istersin. Genç yaşta bile yaşıtlarından ağırbaşlı bir duruş sergilersin; ancak her yükü tek başına taşıma alışkanlığı seni gereksiz yere katılaştırabilir. Dinlenmeye, neşeye ve yakınlarından destek almaya izin verdiğinde kurduğun başarı gerçek bir huzura dönüşür.',
  male:'Sözünün ağırlığı olan, planlı ve ailesinin geleceğini yıllar öncesinden düşünen güvenilir bir duruşun var. Duygularını kolay dışa vurmazsın ama zor günde ilk koşan kişi olursun. Kendine ve yakınlarına koyduğun standartları biraz yumuşattığında hem saygı hem sıcak sevgi görürsün.',
  female:'Vakur, çalışkan, kararlı ve kendi emeğiyle sağlam bir konum inşa eden güçlü bir yapın var. Boş sözlere kanmaz, tutarlılığa ve karaktere bakarsın. Kusursuzluk baskısını gevşetip kendi kalbine de şefkat gösterdiğinde yaşamın çok daha akıcı ve keyifli olur.',
  love:'Aşkta ciddiyet, sadakat ve geleceği birlikte kurma iradesi ararsın. Başta mesafeli görünsen de bir kez bağlandığında ömür boyu sırtını dönmeyen sağlam bir eş olursun. Sevgini yalnızca sorumluluk alarak değil, sıcak sözlerle ve ortak keyif zamanlarıyla da gösterdiğinde yuvan bereketlenir.',
  work:'Yönetim, mühendislik, mimarlık, finans, hukuk, kamu ve kurumsal yapı kurma alanlarında en yüksek istikrarı yakalarsın. Uzun vadeli sabır isteyen işlerde başkalarının yorulduğu yerde sen yeni başlarsın. İş yükünü güvendiğin kişilere devretmeyi öğrenmek büyümeni hızlandırır.',
  social:'Az ama kaliteli dostluklar kurarsın; sözünün eri, olgun ve dürüst insanlara değer verirsin. Yapmacık kalabalıklardan ve boş gürültüden uzak durursun.',
  gifts:'Başkalarının iki ayda vazgeçtiği hedeflere yıllarca aynı ciddiyetle emek verip kalıcı eser kurma gücün en nadir yeteneğindir. Kriz anlarında telaşa kapılmadan mantıklı plan çıkarır, insanlara sağlam bir çatı olursun. Zaman senin lehine çalışır; yaşın ve tecrüben ilerledikçe itibarın, sözünün ağırlığı ve konumun sürekli yükselir.',
  luck:'Bereketin tesadüflerden değil, sabırla ördüğün güvenden, uzun vadeli yatırımlardan ve kurumsal itibardan gelir. Kimsenin göze alamadığı sorumlulukları üstlendiğinde büyük kapılar ve kalıcı maddi güvence doğrudan önüne açılır.',
  balance:'Aşırı ciddiyet ve bitmeyen iş listeleri bedenini sertleştirir; hafta sonu işten tamamen kopmak, sıcak ortamlar ve düzenli esneme hareketleri seni tazeler.'
 },
 {
  id:11,name:'Kova',symbol:'♒',dates:'20 Ocak – 18 Şubat',
  planet:'Satürn',planetId:6,element:'hava',parity:'cift',
  day:'Cumartesi',stone:'Safir ve Ametist',color:'Lacivert ve Gümüş',
  friends:[1,3,7,9],foes:[2,8],
  core:'Özgün düşünen, alışılmış kalıpları sorgulayan ve sorunlara kimsenin aklına gelmeyen pratik çözümler bulan bağımsız bir yapın var. Herkesle medeni ve dostça ilişki kurarsın; fakat iç dünyana çok az kişiyi yaklaştırırsın. Fikirlerini tek başına savunmakta diretmek yerine yakınlarınla duygusal temasını sıcak tuttuğunda hem yenilikçi hem çok sevilen bir öncü olursun.',
  male:'İleri görüşlü, ilkelerine bağlı, özgürlüğüne değer veren ve gereksiz baskı karşısında hemen mesafe koyan bir duruşun var. Bilim, teknoloji, fikir üretimi ve topluluk projeleri sana güçlü bir yön verir. Yakın ilişkilerde mantık mesafesini biraz azaltıp duygularını açıkça paylaşman bağlarını derinleştirir.',
  female:'Zarif bir özgünlüğe, keskin akla ve güçlü bir dostluk duygusuna sahipsin. Kimsenin gölgesinde kalmaz, kendi bakış açını sakin bir özgüvenle taşırsın. Duygusal ihtiyaçlarını mantık perdesinin arkasına saklamadığında ilişkilerinde aradığın gerçek yakınlığı bulursun.',
  love:'İlişkide önce sağlam bir dostluk, eşitlik ve karşılıklı alan ararsın. Boğucu kıskançlıklar seni uzaklaştırır; fikrine ve özgürlüğüne saygı duyan bir eşle sadık bir yol arkadaşlığı kurarsın. Küçük günlük jestler ve sıcak ilgi zihinsel bağını kalbe indirir.',
  work:'Teknoloji, yazılım, bilim, topluluk yönetimi, yenilikçi girişimler ve stratejik danışmanlık alanlarında doğal bir üstünlüğün var. Geleceğin ihtiyaçlarını erkenden sezersin. Parlak fikirlerini düzenli takvim ve takip alışkanlığıyla desteklediğinde büyük sonuçlar alırsın.',
  social:'Farklı düşüncelere saygılı, özgün ve samimi çevrelerde kendini bulursun. Dar kalıplar, dedikodu ve baskıcı grup kuralları seni anında uzaklaştırır.',
  gifts:'Herkesin aynı şekilde baktığı bir soruna bambaşka bir pencereden bakıp modern ve akılcı çözüm üretmen en parlak yeteneğindir. Geleceğin eğilimlerini ve yeni teknolojileri erkenden fark edersin. Önyargısız ve adil bakışın sayesinde farklı insanları ortak bir amaç etrafında kolayca toplayabilirsin.',
  luck:'Şansın ve bereketin ekip çalışmalarından, yenilikçi projelerden, teknoloji ve özgün fikirlerinden gelir. Kalıpların dışına çıkıp kendi farklılığını saklamadığın anlarda doğru dostlar ve beklenmedik destekçiler hızla karşına çıkar.',
  balance:'Zihnin sürekli gelecek planlarında gezdiği için toprağa basmak, düzenli nefes molaları ve sevdiğin dostlarla yüz yüze sohbet iç dengeni korur.'
 },
 {
  id:12,name:'Balık',symbol:'♓',dates:'19 Şubat – 20 Mart',
  planet:'Jüpiter',planetId:5,element:'su',parity:'cift',
  day:'Perşembe',stone:'Ametist ve Akuamarin',color:'Deniz Mavisi ve Mor',
  friends:[2,4,8,10],foes:[3,9],
  core:'Merhametli, sezgisi derin, hayal gücü zengin ve gönlü geniş bir yapın var. Karşındaki insanın sıkıntısını söylemeden hissedersin; elinden gelen yardımı karşılık beklemeden uzatırsın. Tek zorlandığın yer sınır koyamamak: başkalarının yükünü sırtlanıp kendi yönünü ertelediğinde yorgunluk büyür. Merhametini net bir günlük düzen ve sağlıklı sınırlarla koruduğunda ilhamın bereketli işlere dönüşür.',
  male:'Yumuşak huylu, anlayışlı ve incelikli bir gönül yapın var. Sert kavgalardan hoşlanmazsın; insanlara fayda sağlayan, anlam taşıyan işlerde huzur bulursun. Kararlarını ertelemeden ve gerektiğinde net biçimde hayır diyerek yürüdüğünde çevrenin derin saygısını kazanırsın.',
  female:'Zarif, şefkatli, sanatsal duyarlılığı yüksek ve bulunduğu yere sakinlik veren bir yapın var. İnsanların içindeki iyiliği hemen görürsün; bu iyi niyetin suiistimal edilmemesi için erken sınır çizmen önemlidir. Kendi üretimine ve dinlenmene düzenli zaman ayırdığında iç ışığın hiç sönmez.',
  love:'Aşkta derin şefkat, ruhsal yakınlık ve koşulsuz vefa ararsın. Sevdiğin kişinin dünyasını güzelleştirmek için elinden geleni yaparsın. Karşı tarafı olduğundan farklı hayal etmek yerine olduğu gibi görüp açık iletişim kurduğunda huzurlu ve sadık bir birliktelik yaşarsın.',
  work:'Sanat, müzik, tasarım, edebiyat, danışmanlık, eğitim, sağlık, denizcilik ve insan odaklı işlerde yüksek başarı yakalarsın. Sezgisel kavrayışın en büyük gücündür. Maddi konularda yazılı bütçe ve net ödeme takvimi kullanman emeğinin karşılığını eksiksiz almanı sağlar.',
  social:'Sıcak, anlayışlı ve samimi dostlarla derin bağlar kurarsın. Sert rekabet, kaba üslup ve gürültülü kalabalıklar enerjini hızla tüketir.',
  gifts:'İnsanların kalbine doğrudan dokunan şefkatin, güçlü hayal gücün ve yüksek sezgin seni çok özel kılar. Sanat, müzik, yazı ya da insanlara rehberlik etme konusunda başkalarının uzun eğitimlerle ulaşamadığı doğal bir incelik taşırsın. Zorlanan insanların yanında durduğunda ortamın ağırlığını hızla ferahlatırsın.',
  luck:'Bereketin iyi niyetle yaptığın yardımlardan, ilhamını somut üretime döktüğün yaratıcı işlerden ve güçlü sezgine güvendiğin kararlardan gelir. Gönül ferahlığıyla paylaştığın iyilikler hayatına hiç beklemediğin kapılardan misliyle geri döner.',
  balance:'Kalabalık yorgunluğunu çabuk çektiğin için sessiz yürüyüşler, düzenli uyku ve ertesi günü üç maddelik sade bir listeyle planlamak zihnini berraklaştırır.'
 }
];

export function getZodiacById(id){
 return ZODIAC[((id-1)%12+12)%12];
}
