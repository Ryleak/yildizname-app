# Yıldızname: Yorum Dili ve Ürün Kuralları

## 1. Yorum Dili (Bağlayıcı)

Ölçü tek: Konu hakkında hiçbir şey bilmeyen biri paragrafı bir kez okur, zahmetsizce anlar ve "bu beni anlatıyor" der. Dönüp ikinci kez okumak zorunda kalıyorsa metin yanlış yazılmıştır.

1. **Sade İstanbul Türkçesi kullan.** Ana raporda anlaşılmaz Osmanlıca veya teknik terimler (Hamel, Sevr, Ahlât-ı Erbaa, Safravî, Mübtaz, Firdârât, Sâl-hudâ, Menâzil, Sihâm, Rim, Talip, Matlup, Saîd, Nahs, Mümteziç) kesinlikle kullanılmaz. Burçlar (Koç–Balık), gezegenler (Güneş–Satürn) ve elementler (Ateş, Toprak, Hava, Su) günlük Türkçe adlarıyla yazılır.
2. **Sentezle, ham veri dökme.** İsim hesabı, anne adı, harf tabiatı ve isteğe bağlı doğum gökyüzü arka planda hesaplanır; okura dağınık tablolar yerine tek bir akıcı hikâye olarak sunulur. Aynı fikir iki bölümde tekrar edilmez.
3. **Somut ve net konuş.** "Olabilir, belki, muhtemelen, çoğu zaman, bazen, sanki" gibi kaçamak sözler ve "kozmik enerji, frekans, titreşim, evrenin mesajı" gibi boş klişeler yasaktır. İnsanın günlük hayatta gerçekten ne yaptığını yaz.
4. **Hem güçlü yanı hem zorlandığı yeri söyle.** Sadece övgü inandırmaz, sadece karamsarlık yorar.
5. **Korkutucu dil ve kehanet yok.** Ölüm, hastalık teşhisi, kesin boşanma, ihanet hükmü, büyü/muska/tılsım veya yatırım garantisi yazılmaz.
6. **Kaynak, kitap ve yazar adı hiçbir yerde görünmez.** Arayüzde ve raporlarda hiçbir kitap, yazar, el yazması, makale veya akademik kaynak adı geçmez; bu kural otomatik testle denetlenir.
7. **Teknik ayrıntı yalnızca en altta kapalı durur.** Harf değerleri, mod işlemleri ve derece bilgileri yalnızca kapalı "Hesap ayrıntısı" bölümünde yer alır.

## 2. Gizlilik ve Teknik Yapı

- **%100 Tarayıcıda Hesaplama:** Ad, anne adı ve doğum bilgileri hiçbir sunucuya gönderilmez.
- **Doğrulama:** Her değişiklikten sonra `node --test tests/*.test.js` ve `node build.js` çalıştırılır.
