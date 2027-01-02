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

- Obsidian notlarından eklenen seviye eğrisi/gradyan anlatımı, kaynak etiketiyle bir soru ve tüm dönemi kapsayan 12 günlük kısa tekrar rotası

- **Kritik Özet** (`#critical-summary`, `critical-summary.js` + `critical-summary.css`): MAT1'deki gibi 10 modülün 61 bölümünün her biri için tek maddelik kural özeti, KaTeX formülü ve bölüme bağlantı; modül başına “Sınavda kritik” etiketli en çok 3 madde, bir “Sık yapılan hata” kutusu ve kasadaki örnek sınav sorularından uyarlanan çözümlü bir soru (kaynak bağlantısı kasadakiyle aynı). Her modülde ayrıca bölüm bölüm gruplanmış **Formül hatırlatıcı** (`critical-formulas.js`, toplam 108 formül) vardır: kurallar, hazır sonuçlar (kardiyoid alanı, Gauss integrali, küresel koni φ = π/4 vb.) ve ne zaman kullanılacağını söyleyen kısa notlar. Maddeler Gemini 4 Neon (High) ile taslak olarak yazıldı, matematik ve sonuçlar ayrıca elle denetlendi. Kontrol: `node tests/mat3-critical.test.js`

- **Soru ile Öğren** (`#soru-ile-ogren`, `soru-ile-ogren.js` + `soru-ile-ogren.css` + `soru-ile-ogren-{double,polar,triple,line}.js`): 9–15. haftaların (2. Vize & Final) dört integral modülü için toplam **84 rehberli örnek-ders** (modül başına 21 ders: Temel Seri 1–7 + Derinleştirme Serisi 8–14 + Sınav Provası Serisi 15–21) ve 3 aşamalı problem çözme akışı — önce yöntem/ilk adım seçimi, ardından “neden?”, temel kural ve sık yapılan hata notlarıyla kademeli açılan çözüm adımları, sonunda pekiştirme sorusu ve konu anlatımına derin bağlantılar; ilerleme `mat3-soru-ogren-v1` anahtarında yalıtılmış olarak saklanır. Kontrol: `node tests/soru-ile-ogren-content.test.js` ve `node tests/soru-ile-ogren-runtime.test.js`

- Zihin haritası: 10 ana dal, 61 alt konu, ön bilgiler, konu bağlantıları ve anlatımın ilgili bölümüne doğrudan geçiş

- **Detaylı integral notu** (`#notes/integral`, `integral-notes.js` + `integral-notes.css`): Bilmen gerekenler sayfasından açılır. 11 bölüm (temel kurallar ve temel teorem, integral tablosu, üstel/logaritmik, u-dönüşümü, kısmi integrasyon/LAPTÜ, trigonometrik integraller, trigonometrik dönüşüm, kısmi kesirler, belirli integral kısayolları, genelleştirilmiş integraller, hiperbolik), 80 formül, 26 adım adım örnek, “hangi yöntem?” karar tablosu ve tuzak notları. Örnek sonuçları testte sayısal olarak doğrulanır: `node tests/mat3-integral-notes.test.js`
- 4–15. hafta kapsamlı Kritik Konu Özeti (`#critical-summary/odak`, `mat3-critical-summary.js`; maddeler ve formül hatırlatıcı `critical-summary.js` + `critical-formulas.js`): 7 modülün tüm 36 alt başlığını kapsayan konu özetleri, çok değişkenli türev / `ln` / trigonometri başvuru paketleri, sorularda çıkan kalıplar ve kritik tuzaklar
- İntegral, trigonometri ve çok değişkenli/çok katlı hızlı başvuru notu (`notes.js`): özel açılar, 12 çok değişkenli/integral formül kartı ve 8 formüllü uygulamalı örnek
- Tüm dönem çalışma ve video rehberi (`youtube-guide.js`): 1–7. hafta BUders videoları + 9–15. hafta OpenStax Vol. 3 / MIT OCW açık kaynakları, kontrol görevleri ve 15 oturumluk dağılım
- AI alıştırmaları ve sınav tahminleri (`sinav-tahminleri.js`, `ai-sorulari.js`): 1–7. hafta (14) + 9–15. hafta (10) toplam 24 tahmin ve 14 benzer alıştırma (38 tam çözümlü soru)
- Kutupsal koordinatlarda öğretim üyesi notlarına göre genişletilmiş anlatım ve üç grafik
- Kesir, integral, kök ve türevler için ders notlarına benzer matematik gösterimi
- Konu arama ve 10 öğrenme modülü (1. vize + 2. vize & final)
- 61 küçük adımlı anlatım, cevaplı kontrol soruları ve 57 çözümlü örnek (her modülde en az 5 örnek, formüllü ve zorluk etiketli)
- Her konuda kavramsal gerekçe, kullanım alanı, sembol açıklamaları, ara işlemleriyle ek örnek ve yaygın hata notu
- Bologna’daki tüm 16 haftayı (14 öğretim haftası + 8/12/16. hafta sınavları) gösteren sınav kapsamı sayfası
- Adım adım çözümler, açılır örnekler ve konu kontrol listeleri
- Konu, zorluk (`Kolay / Orta / Zor`) ve yanıt durumuna göre filtrelenen soru bankası (**122 soru** — her modülde dengeli Kolay/Orta/Zor)
- Diğer üniversitelerin (TOBB ETÜ, Bilkent, UBC, MIT 18.02, Lamar, OpenStax) sınav ve arşivlerinden 10 başlıkta **56 çözümlü üniversite sorusu** (`universite-sorulari.js`)
- **Örnek Sınav Soruları** (`#ornek-sinav`, her iki sitede): Obsidian kasasındaki 257 soru (MAT3 83, MAT1 174; MAT1 türev ve sonrası için ayrıca zor sorular) sınav (1. vize / 2. vize / final), modül ve zorluğa göre filtrelenir; çözümler katlıdır, kaynak PDF bağlantıları yeni sekmede açılır. Diğer üniversitelerin sınavlarından seçilmiştir, YTÜ çıkmış sorusu değildir; MAT3'te ayrıca hocanın derste çözdüğü 7 tahta örneği (“YTÜ · Ders içi örnek”, bağlantısız) bulunur. Veri `node tools/build-ornek-sinav.js` ile `ders-kasasi/Örnek Sınav Soruları/` notlarından yeniden üretilir (`ornek-sinav-sorulari.js`, `mat1/ornek-sinav-sorulari.js`; ortak görünüm `ornek-sinav-view.js` + `ornek-sinav.css`)
- BUders videolarından üç kaynaklı soru, videodan sorular filtresi ve 13 video çalışma bağlantısı
- Her yanıtın ardından açıklama ve yeniden deneme
- Tarayıcıda saklanan modül ilerlemesi ve soru yanıtları
- 1. vize için 5 oturum (10 saat) + 2. vize/final için 6 oturumluk çalışma planı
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
- `detailed-explanations.js`: 1–7. hafta konularında ayrıntılı kavram açıklaması ve ek çözümlü örnek
- `mat3-extensions.js`: 1–7. hafta eksik alt konular (kutupsal eşitsizlikler, vektörel çarpım/nokta–düzlem uzaklığı/uzay eğrisi yay uzunluğu, ters trig tanım kümeleri/kutupsal limit, parçalı tanımdan kısmi türev & diferansiyellenebilirlik/iki parametreli zincir, 3B Lagrange), eksik ipuçları ve çok değişkenli özet notları
- `mat3-integrals.js`: 9–15. hafta dört yeni modül (`double-integrals`, `polar-jacobian`, `triple-integrals`, `line-integrals`), zihin haritası bağlantıları, tam Bologna 16 hafta kapsamı ve 2. faz çalışma planı
- `soru-ile-ogren.js`, `soru-ile-ogren.css`, `soru-ile-ogren-{double,polar,triple,line}.js`: 9–15. hafta 4 modül için 3 aşamalı rehberli “Soru ile Öğren” arayüzü ve ders verileri
- `mat3-critical-summary.js`: 4–15. hafta MAT2001 konuları için kapsamlı konu özeti, kısmi türev / `ln` / trigonometri kritik not kartları ve sınav kalıpları
- `bologna-scope.js` / `BOLOGNA-RESEARCH.md`: Doğrulanan haftalık plan
- `study-scope.js`: Kapsama göre beş oturumluk çalışma rotası
- `math-format.js` ve `vendor/katex/`: Yerel matematik gösterimi (KaTeX, MIT lisansı)
- `ders-notlari/`: İndirilen iki MAT2001 kutupsal koordinatlar PDF dosyası
- `SOURCES.md`: Araştırma ve kaynak notları

Google Fonts erişimi isteğe bağlıdır; bağlantı yoksa sistem yazı tipleri kullanılır. Uygulamanın kendisi çevrimdışı çalışır. Harici kaynak bağlantıları internet gerektirir.

## Kapsam

Bologna haftalık planında 1. ara sınav 8., 2. ara sınav 12. ve final 16. haftadadır. Site resmî plandaki tüm 14 öğretim haftasını (kutupsal, vektörler, çok değişkenli limit, kısmi türev, gradyan/teğet düzlem, maksimum–minimum/Lagrange, iki katlı integraller ve Jakobiyen, kutupsal iki katlı ve değişken dönüşümü, üç katlı/silindirik/küresel koordinatlar, eğrisel integraller ve Green teoremi) kapsar. Güncel şubede hocanın sınav duyurusu önceliklidir. Özgün alıştırmaların yanında BUders videolarından doğrulanan, kaynak etiketli üç soru vardır. Bunlar çıkmış YTÜ sınav sorusu olarak sunulmaz.

## Matematik 1

`mat1/index.html`, MAT1001 Matematik 1 için ayrı çalışma alanını açar. Kenar çubuğundaki ders seçiciyle MAT1 ve MAT3 arasında geçilebilir. MAT1 ders verisi, kaynaklar ve çalışma planı `mat1-arastirma/` içindeki araştırmaya dayanır; çevrimdışı kullanım için `mat1/data.js` içinde de bulunur. İlerleme her ders için ayrı saklanır. Harici video ve kaynak bağlantıları internet gerektirir. Sınav kapsamına ilişkin güncel ders duyuruları esas alınmalıdır.

MAT1’in ilk konu anlatımları Astra medium ile hazırlandı; ardından resmî YTÜ MAT1001 Bologna 14 haftalık içeriğine ve ders kitaplarına göre baştan sona genişletilip derinleştirildi. Güncel içerikte 10 modül, tümü 4 adımlı KaTeX rehberli ve derin kavramsal/ispat destekli **77 konu bölümü** (`mat1/curriculum-*.js`), **82 çözümlü örnek**, zorluk filtreli (`Kolay / Orta / Zor`) **184 test sorusu** (`mat1/question-bank.js`, `mat1/question-bank-ytumat1001.js`), 9 başlıklı **91 soruluk** tüm dönem çok üniversiteli Sınava Hazırlık seçkisi (`mat1/exam-prep.js`), 4–15. haftalarda tüm alt konuları, türev/`ln`/trigonometri tablolarını ve soru kalıplarını içeren kapsamlı Kritik Özet (`mat1/critical-summary-*.js`; 2. vize ve final modüllerinde her alt konu için hızlı örnek ve `mat1/critical-formulas.js` formül hatırlatıcısı), 17 kartlı / 7 formüllü örnekli Temel Notlar (`mat1/notes.js`) ve bölüm başına KaTeX çözümlü kontrol sorusu bulunur. İlk vize, ikinci vize ve final için 15 + 12 + 15 oturumluk plan, ayrıntılı zihin haritası (`mat1/mind-map.js`), kaynak/video listesi ve ayrı ilerleme takibi bulunur. MAT3'ün mevcut içerik ve ilerleme anahtarı korunmuştur. MAT1’de ayrıca “Örnek sınav soruları” bölümü (`#ornek-sinav`) diğer üniversitelerin vize/final sorularından 174 çözümlü soru sunar (türev ve sonrası için ek zor sorular dahil); 1. vize, 2. vize ve final filtreleriyle çalışır.

**Hoca ders notları** (`mat1/index.html#ders-notlari`, `mat1/ders-notlari.js`): hocanın tahta notlarından aktarılan dersler. İlk kayıt belirsiz biçimler ve L’Hôpital kuralı: 4 maddelik biçim özeti, adım adım çözümlü 12 örnek ve yalnızca tahtayı gösteren 8 kırpılmış fotoğraf (`mat1/ders-notlari/lhopital/`). Tahtada yarım kalan veya düzeltilen yerler ilgili soruda belirtilir. Kontrol: `node tests/mat1-ders-notlari.test.js`.

MAT1 YouTube rehberinde 115 videoluk çalışma listesi Bologna haftalarına göre sıralanır. 1. vize için 77, 2. vize için 24, final için 14 video bulunur. 5. haftadaki sonsuzda limit grubunda 7 video vardır. Konu grupları, izleme sonrası görevler, bölüm bağlantıları ve tamamlandı işaretleri vardır. `mat1/youtube-guide.js` listeyi, `mat1/YOUTUBE-LISTESI.md` okunabilir bağlantı dökümünü, `mat1/youtube-verification.json` YouTube başlık/kanal kontrolünü içerir. Videoların tamamı veya transkriptleri izlenmedi. Liste kontrolü: `node tests/mat1-youtube.test.js`.

Kontroller: `node tests/mat1-data.test.js`, `node tests/mat1-content.test.js`, `node tests/mat1-runtime.test.js`, `node tests/mat1-youtube.test.js`, `node tests/mat1-deep.test.js`, `node tests/mat3-content.test.js` ve `node tests/mat3-runtime.test.js`. Runtime testleri simüle edilmiş sayfa ortamında etkileşim senaryolarını kontrol eder.
