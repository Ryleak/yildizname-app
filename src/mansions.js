// 28 Ay Durağı — Sade İstanbul Türkçesi günlük gökyüzü akışı
const SPAN = 360 / 28;

export const MANSIONS = [
 [1,'Hareket ve İlk Adım Günü','Dengeli','Yola çıkmak, bekleyen işi başlatmak, hızlı teknik işler',
  'Bugün uzun uzun beklemek yerine bekleyen bir işe ilk adımı atmak iyi sonuç verir. Kalıcı ortaklık imzalarından çok kısa sürede sonuç alınacak somut işlere odaklan.'],
 [2,'Sessiz Hazırlık ve Plan Günü','Dengeli','Araştırma yapmak, bütçe kontrolü, eksikleri toplamak',
  'Gösterişli çıkışlar yerine perde arkasında hazırlık yapmak ve maddi hesapları netleştirmek için elverişli bir gün. Acele harcamalardan uzak dur.'],
 [3,'Bereketli Başlangıç Günü','Çok Uygun','Ticaret, eğitim, yeni proje, verimli görüşmeler',
  'Yeni bir öğrenme sürecine başlamak, iş teklifi sunmak ve kalıcı bir girişime ilk adımı atmak için ayın en destekleyici günlerinden biri.'],
 [4,'Sabır ve Düzen Günü','Sakin Kal','Tamir, bakım, tek başına yürütülen somut işler',
  'İnsan ilişkilerinde gerilim tırmandırmak yerine evin ya da işin pratik bakım ve düzen işlerine yönelmek seni çok daha rahat ettirir.'],
 [5,'Açık Zihin ve İletişim Günü','Çok Uygun','Eğitim, seyahat, yaratıcı işler, nazik buluşmalar',
  'Zihin berrak ve öğrenmeye açık çalışır. Yeni bir kitap açmak, kursa başlamak ve sevdiklerinle keyifli görüşmeler yapmak için güzel bir akış var.'],
 [6,'Orta Yol ve Strateji Günü','Dengeli','Planlama, arabuluculuk, iş görüşmesi hazırlığı',
  'İkili görüşmelerde denge kurmak ve karmaşık işleri sıraya koymak için uygun bir gün. Önemli anlaşmaları mutlaka yazılı hâle getir.'],
 [7,'Kazanç ve Dostluk Günü','Çok Uygun','İş başvurusu, satış, barışma, yeni bağlantılar',
  'İnsanlardan olumlu karşılık alma ihtimalinin yüksek olduğu açık bir gün. İş başvurusu yapmak, teklif sunmak ve dostlarla görüşmek için çok elverişli.'],
 [8,'Aile ve Gönül Yakınlığı Günü','Çok Uygun','Aile buluşması, ev düzeni, kısa yolculuklar',
  'Ev içinde sıcak sohbetler yapmak, yakınlarla gönül almak ve güvendiğin dostlukları pekiştirmek için yumuşak ve huzurlu bir gün.'],
 [9,'Temkin ve Dinlenme Günü','Sakin Kal','Mevcut işleri gözden geçirmek, sınır korumak',
  'Büyük riskler almak ya da hassas tartışmalar açmak yerine eldeki işleri kontrol etmek ve zihnini dinlendirmek en akılcı seçimdir.'],
 [10,'İtibar ve Sağlam Temel Günü','Çok Uygun','Önemli görüşmeler, uzun vadeli projeler, danışma',
  'Saygın kişilerle görüşmek, büyüklerden fikir almak ve uzun ömürlü bir projeye temel atmak için güçlü bir gün.'],
 [11,'Açıklık ve Hesap Kapatma Günü','Çok Uygun','Satış, sunum, yarım kalan hesapları kapatma',
  'Kendi emeğinin değerini net biçimde ortaya koyabileceğin, bekleyen iş ve hesapları temizleyebileceğin verimli bir gün.'],
 [12,'Emek ve Hasat Günü','Dengeli','Üretim, arşiv, düzenli çalışma gerektiren işler',
  'Hızlı sonuç bekleyen gösterişli adımlardan çok düzenli ve sabırlı emek isteyen işlerde karşılık alırsın.'],
 [13,'Uyum ve Ortaklık Günü','Çok Uygun','Anlaşmalar, eğitim, sanat, gönül işleri',
  'İkili ilişkilerde yumuşak uzlaşma sağlamak, yeni bir eğitim ya da ortak üretim başlatmak için çok uyumlu bir gökyüzü var.'],
 [14,'Sadeleşme ve Yük Atma Günü','Dengeli','Borç kapatma, gereksiz masrafı kesme, toparlanma',
  'Yeni büyük sorumluluklar almak yerine birikmiş işleri bitirmek ve gereksiz yüklerden kurtulmak sana büyük ferahlık verir.'],
 [15,'Barışma ve Nezaket Günü','Çok Uygun','Kırgınlık onarma, dostluk, estetik ve hukuki işler',
  'Kırgınlıkları tatlı bir dille çözmek, yeni dostluklar kurmak ve zarafet isteyen işleri ilerletmek için çok güzel bir gün.'],
 [16,'İnce Tartım ve Kontrol Günü','Sakin Kal','Muhasebe, belge kontrolü, eksikleri ayıklama',
  'Acele imza ya da duygusal karar vermek yerine elindeki verileri sakince kontrol etmek sonradan çıkacak pürüzleri önler.'],
 [17,'Güven ve Kalıcı Söz Günü','Çok Uygun','Sağlam dostluklar, itibar ve güvene dayalı adımlar',
  'Samimi niyetlerle yapılan anlaşmalar ve emeğini görünür kılacak adımlar için destekleyici, güven veren bir gün.'],
 [18,'Derin Odak Günü','Dengeli','Araştırma, zor problemleri çözme, strateji',
  'Kalabalık sohbetler yerine tek başına derin dikkat isteyen çalışma, araştırma ve planlama işlerinde yüksek verim alırsın.'],
 [19,'Karar ve Netlik Günü','Dengeli','Uzayan belirsizlikleri bitirme, sınır çizme',
  'Sürüncemede kalan konuları noktalamak için netlik verir. Söz tonunu sertleştirmeden gereksiz yükleri geride bırakabilirsin.'],
 [20,'Ferahlık ve Yolculuk Günü','Çok Uygun','Seyahat, uzak şehir işleri, yeni çevreler',
  'Ufkunu açan görüşmeler yapmak, yola çıkmak, uzak şehirlerle iş bağlamak ve iyimser bir başlangıç yapmak için açık bir gün.'],
 [21,'Yerleşim ve Mülk Günü','Dengeli','Ev düzeni, taşınma planı, uzun vadeli yatırım',
  'Yaşam alanını düzenlemek, çalışma ortamı kurmak ve geleceğe dönük sağlam temeller atmak için uygun bir akış var.'],
 [22,'Eskiyi Bırakma Günü','Dengeli','Kötü alışkanlığı kesme, onarım, temizlik',
  'Artık işine yaramayan bir alışkanlığı bırakmak, yarım kalan tamirleri bitirmek ve zihnini gereksiz yüklerden arındırmak için iyidir.'],
 [23,'Sessiz Olgunlaşma Günü','Dengeli','Arka planda hazırlık, bilgi derinleştirme',
  'Henüz bitmemiş planları erken duyurmak yerine sessizce eksiklerini tamamlamak çok daha güçlü sonuç getirir.'],
 [24,'Ayın En Şanslı Başlangıç Günü','Çok Uygun','Önemli başlangıçlar, evlilik adımı, barışma, anlaşma',
  'Hayırlı bir işe adım atmak, küskünleri barıştırmak, önemli bir konuşma yapmak ve hayatında temiz bir sayfa açmak için ayın en elverişli günü.'],
 [25,'Koruma ve Toparlanma Günü','Dengeli','Ev içi düzen, önemli belgeleri güvenceye alma',
  'Sakin bir tempoda kendi alanını toparlamak, önemli kayıtları düzenlemek ve kalabalık tartışmalardan uzak kalmak iyi gelir.'],
 [26,'Cömertlik ve Gönül Alma Günü','Çok Uygun','Yardımlaşma, sanat, sevdiklerine zaman ayırma',
  'İnsanlarla sıcak bağ kurmak, gönül almak, paylaşmak ve sanatsal üretim yapmak için yumuşak ve besleyici bir gün.'],
 [27,'Tamamlama ve Bereket Günü','Çok Uygun','Uzun süren işleri sonuca bağlama, gelir düzeni',
  'Emek verdiğin işlerin meyvesini toplamak, bütçeni düzenlemek ve ailece huzurlu vakit geçirmek için verimli bir gün.'],
 [28,'Tatlı Kapanış ve Yeni Sayfa Günü','Çok Uygun','Ticaret, yolculuk, bir dönemi huzurla kapatma',
  'Eski defterleri tatlılıkla kapatıp yeni aya temiz girmek, yola çıkmak ve hayırlı anlaşmalar yapmak için uyumlu bir gün.']
].map(([id,title,nature,goodFor,reading])=>({
 id,title,nature,goodFor,reading,
 startDeg:+((id-1)*SPAN).toFixed(2),
 endDeg:+(id*SPAN).toFixed(2)
}));

export function getMansionById(id){
 return MANSIONS[((id-1)%28+28)%28];
}

export function mansionFromLongitude(moonLon){
 const norm = ((moonLon % 360) + 360) % 360;
 const idx = Math.floor(norm / SPAN);
 const m = MANSIONS[idx];
 const offsetDeg = +(norm - idx * SPAN).toFixed(2);
 return {...m,moonLon:+norm.toFixed(2),offsetDeg};
}
