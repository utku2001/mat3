# mat3

YTÜ İstatistik MAT2001 için Türkçe konu anlatımları, çözümlü örnekler, açıklamalı alıştırmalar ve üç haftaya yayılan beş günlük çalışma planı.

## Açılış

`index.html` dosyasını tarayıcıda açın. Kurulum ve derleme gerekmez. Dosyaları aynı klasörde tutun.

İsterseniz klasörde statik sunucu çalıştırın:

```sh
python3 -m http.server 8033
```

Ardından http://localhost:8033 adresini açın.

## Özellikler

- Obsidian notlarından eklenen seviye eğrisi ve gradyan anlatımı, kaynak etiketiyle bir soru ve isteğe bağlı yedi günlük tekrar rotası

- Zihin haritası: altı ana dal, 32 alt konu, ön bilgiler, konu bağlantıları ve anlatımın ilgili bölümüne doğrudan geçiş

- İntegral ve trigonometri hızlı başvuru notu: özel açılar, formüller ve iki uygulamalı örnek
- Kutupsal koordinatlarda öğretim üyesi notlarına göre genişletilmiş anlatım ve üç grafik
- Kesir, integral, kök ve türevler için ders notlarına benzer matematik gösterimi
- Konu arama ve altı öğrenme modülü
- 32 küçük adımlı anlatım, cevaplı kontrol soruları ve 17 çözümlü örnek
- Her konuda kavramsal gerekçe, kullanım alanı, sembol açıklamaları, ara işlemleriyle ek örnek ve yaygın hata notu
- Bologna’daki ilk yedi haftayı gösteren 1. vize kapsam sayfası
- Adım adım çözümler, açılır örnekler ve konu kontrol listeleri
- Konu ve yanıt durumuna göre filtrelenen soru bankası
- BUders videolarından üç kaynaklı soru, videodan sorular filtresi ve 13 video çalışma bağlantısı
- Her yanıtın ardından açıklama ve yeniden deneme
- Tarayıcıda saklanan modül ilerlemesi ve soru yanıtları
- Toplam 10 saatlik, üç haftaya yayılan beş oturum
- Mobil ve masaüstü düzeni; klavye desteği

İlerleme bu tarayıcının yerel depolamasında saklanır; cihazlar arasında eşitlenmez. Tarayıcı yerel depolamayı engellerse ilerleme yalnızca mevcut sayfa oturumunda tutulur. Kaynaklar sayfasından tüm ilerlemeyi, soru bankasından yalnızca yanıtları sıfırlayabilirsiniz.

## Dosyalar

- obsidian-content.js: Ev sunucusundaki kişisel Obsidian MAT 3 notlarından türetilen anlatım, soru ve alternatif çalışma rotası

- `index.html`: Sayfa iskeleti
- `styles.css`: Duyarlı görsel tasarım
- `app.js`: Gezinme, alıştırmalar ve ilerleme
- `mind-map.js`: Konuların haritadaki grupları, ön bilgileri ve aralarındaki bağlantılar
- `content.js`: Eğitim içeriği ve kaynak verileri
- `notes.js`: İntegral ve trigonometri hatırlatma notları
- `videos.js`: BUders video bağlantıları ve kaynaklı sorular
- `polar-notes.js`: Öğretim üyesi notlarıyla genişletilen kutupsal içerik
- `learning-guide.js`: Küçük adımlı anlatım, sembol sözlüğü ve kontrol soruları
- `detailed-explanations.js`: 32 konuda ayrıntılı kavram açıklaması ve 32 ek çözümlü örnek
- `bologna-scope.js` / `BOLOGNA-RESEARCH.md`: Doğrulanan haftalık plan
- `study-scope.js`: Kapsama göre beş oturumluk çalışma rotası
- `math-format.js` ve `vendor/katex/`: Yerel matematik gösterimi (KaTeX, MIT lisansı)
- `ders-notlari/`: İndirilen iki MAT2001 kutupsal koordinatlar PDF dosyası
- `SOURCES.md`: Araştırma ve kaynak notları

Google Fonts erişimi isteğe bağlıdır; bağlantı yoksa sistem yazı tipleri kullanılır. Uygulamanın kendisi çevrimdışı çalışır. Harici kaynak bağlantıları internet gerektirir.

## Kapsam

Bologna haftalık planında 1. ara sınav 8. haftadadır. Site ilk 7 haftanın konularını kapsar: kutupsal, vektörler, çok değişkenli limit, kısmi türev, gradyan/teğet düzlem, maksimum–minimum ve Lagrange. Güncel şubede hocanın sınav duyurusu önceliklidir. Özgün alıştırmaların yanında BUders videolarından doğrulanan, kaynak etiketli üç soru vardır. Bunlar çıkmış YTÜ sınav sorusu olarak sunulmaz.

## Matematik 1

`mat1/index.html`, MAT1001 Matematik 1 için ayrı çalışma alanını açar. Kenar çubuğundaki ders seçiciyle MAT1 ve MAT3 arasında geçilebilir. MAT1 ders verisi, kaynaklar ve çalışma planı `mat1-arastirma/` içindeki araştırmaya dayanır; çevrimdışı kullanım için `mat1/data.js` içinde de bulunur. İlerleme her ders için ayrı saklanır. Harici video ve kaynak bağlantıları internet gerektirir. Sınav kapsamına ilişkin güncel ders duyuruları esas alınmalıdır.

MAT1’in ilk konu anlatımları Astra medium ile hazırlandı. Güncel içerikte 10 modül, 54 konu bölümü, 29 çözümlü örnek, 38 açıklamalı soru ve bölüm başına cevaplı kontrol sorusu bulunur. İlk vize, ikinci vize ve final için 15 + 12 + 15 oturumluk plan, zihin haritası, kaynak/video listesi ve ayrı ilerleme takibi bulunur. MAT3'ün mevcut içerik ve ilerleme anahtarı korunmuştur.

MAT1 YouTube rehberinde 115 videoluk çalışma listesi Bologna haftalarına göre sıralanır. 1. vize için 77, 2. vize için 24, final için 14 video bulunur. 5. haftadaki sonsuzda limit grubunda 7 video vardır. Konu grupları, izleme sonrası görevler, bölüm bağlantıları ve tamamlandı işaretleri vardır. `mat1/youtube-guide.js` listeyi, `mat1/YOUTUBE-LISTESI.md` okunabilir bağlantı dökümünü, `mat1/youtube-verification.json` YouTube başlık/kanal kontrolünü içerir. Videoların tamamı veya transkriptleri izlenmedi. Liste kontrolü: `node tests/mat1-youtube.test.js`.

Kontroller: `node tests/mat1-data.test.js`, `node tests/mat1-content.test.js`, `node tests/mat1-runtime.test.js`. Son test gerçek tarayıcı yerine simüle edilmiş sayfa ortamında etkileşim senaryolarını kontrol eder. Görsel tarayıcı doğrulaması tamamlanmamıştır; ayrıntılar `MAT1-DELIVERY.md` içindedir.
