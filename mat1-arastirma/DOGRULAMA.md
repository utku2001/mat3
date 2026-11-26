# MAT1001 araştırmasının doğrulama kaydı

Kontrol tarihi: 9 Kasım 2026. İstenen model: **Gemini 4 Argon (Medium)** (`gemini-4-argon-medium`).

## Resmî kaynak

[İstatistik programı bağlamında MAT1001 ders bilgi formu](https://bologna.yildiz.edu.tr/index.php?aid=11&id=1047&pid=9&r=course%2Fview) Codex tarafından doğrudan, TLS sertifika doğrulaması açıkken indirildi. Kaynak kopyası `bologna-mat1001.html`, okunabilir metin `bologna-mat1001.txt`, tablodan çıkarılmış yapılandırılmış veri `ders-verisi.json` dosyasındadır.

- Ders: Matematik 1 / MAT1001; İstatistik Lisans Programı için zorunlu, 3 yerel kredi, 5 AKTS, haftada 2 saat ders ve 2 saat uygulama.
- Ders planında ara sınav 1: 8. hafta; ara sınav 2: 12. hafta; final: 16. hafta. Bunlar takvim günü değildir.
- 12. haftada sınavla Rolle ve Ortalama Değer teoremleri aynı satırda yer alır. Bu iki konunun ikinci vizeye dahil olduğu yalnızca tablodan anlaşılamaz.
- Ara sınavların birlikte katkısı %60, finalin katkısı %40. Form, iki vizenin ayrı ayrı ağırlığını belirtmez; %30 + %30 varsayımı doğrulanmış veri olarak kullanılmamalıdır.
- Formdaki boş değerlendirme hücreleri doğrudan “%0” veya dönem boyunca başka etkinlik kesinlikle olmayacağı anlamına gelmez.
- 1–7. haftaların 1. vizeye, 9–11. haftaların 2. vizeye hazırlanırken temel alınması haftalık sıradan yapılan planlama çıkarımıdır. Güncel sınav kapsamını şube duyurusu belirler. Finalin tüm dönemi kapsayacak biçimde çalışılması da çalışma önerisidir; resmî soru dağılımı doğrulanmadı.
- İntegral ve sonsuz seriler bu formun haftalık kapsamına eklenmedi. Diziler 2–3. haftalarda bulunur.

## Kaynaklardan çıkarılan veri

`kaynaklar.json` içinde 13 açık kaynak için bağlantı, yayıncı, dil, erişim sonucu, kısa özgün Türkçe konu özeti ve mevcutsa doğrudan YouTube bağlantıları bulunur. Codex bu sayfaların HTML içeriklerini okuyup video bağlantılarını çıkardı. Video ve transkript içerikleri incelenmedi; video soruları ve zaman damgaları çıkarılmadı.

BUders listelerinde MAT1001 dışındaki içerikler de bulunabilir. Özellikle integral, parametrik türev ve diğer üniversitelerin sınavları, listede yer aldığı için MAT1001 kapsamı veya YTÜ çıkmış sınavı sayılmaz. OpenStax diziler kaynağı Calculus Volume 2 içinde olsa da yalnız 5.1 diziler bölümü seçildi. MIT dersinin yalnız eşleşen türev konuları destekleyicidir.

## Gemini çıktısını okurken

İlk Antigravity denemesi, etkileşimsiz modda bir `command` araç isteğinin otomatik reddedilmesi nedeniyle rapor üretmedi. Sonuç `gemini-argon-medium-ham.txt` içinde korunur. İzin denetimleri kapatılmadı.

İkinci istekte Codex'in doğruladığı resmî metin ve kaynak özetleri Gemini'ye iletildi. Gemini'nin kendi beyanına göre bu rapor için web araması yapmadan sağlanan verileri analiz etti. Dolayısıyla bu dosya, Gemini'nin bizzat açıp okuduğu kaynakların raporu gibi sunulmamalıdır. Araştırma ve kaynak çıkarımının bu aşaması Codex, planın yazımı Gemini tarafından yapılmıştır.

Gemini'nin özgün yanıtı `gemini-argon-medium-yanit.md` dosyasında olduğu gibi korunur. Aşağıdaki ek yorumlar resmî doğrulama sayılmaz:

- Thomas kitabının alternatif cilt/bölüm numaraları baskıdan kontrol edilmedi; çalışma sırasında konu adına göre ilerlenmelidir. Resmî formun verdiği bölüm numaraları `ders-verisi.json` içindedir.
- Haftalık tablonun Gemini tarafından eklenen “kritik not” sütunu yorumdur; resmî tablonun parçası değildir. Kompleks sayılarda kutupsal biçim gibi alt başlıkların derste ne kadar işlendiği ayrıca kontrol edilmelidir.
- Kitap baskıları ve formda isimleri geçen öğretim üyeleri güncel şube ataması olarak doğrulanmadı.
- Planlardaki oturum süreleri, soru sayıları, deneme süreleri ve başarı eşikleri öneridir; YTÜ sınav formatı veya resmî başarı kuralı değildir.

## Gemini'nin bağımsız internet taraması

Üçüncü istekte Gemini, `search_web` aracını kullanarak 7 arama gerçekleştirdiğini bildirdi ve arama yönlendirme bağlantılarıyla birlikte sonucunu `gemini-web-arastirma.md` dosyasına yazdı. Bu çıktı, ilk ayrıntılı planın ardından tamamlanan bağımsız arama ekidir; tam sayfa veya PDF okuması değildir.

Bu taramanın **14 haftalık özet sıralaması**, İstatistik programı bağlamından doğrudan indirilen **16 satırlı resmî tabloyla uyuşmuyor**. Özellikle dizileri 1. haftada gösterirken doğrudan kaynak 2–3. haftalarda gösteriyor. Bu nedenle Gemini'nin arama özetindeki hafta ve sınav eşleştirmeleri kullanılmadı. Düzenlenmiş `CALISMA-PLANI.md` ile `ders-verisi.json`, doğrudan indirilen İstatistik programı tablosuna dayanır. Güncel şube duyurusu yine ayrıca gereklidir.

Taramanın getirdiği AVESİS adayları ayrıca kontrol edildi:

- [Yusuf Zeren dokümanları](https://avesis.yildiz.edu.tr/yzeren/dokumanlar): fonksiyonlar, limit, türev ve uygulama/cevap PDF başlıkları listede görüldü. Aynı sayfada integral de var. Bu içeriklerin özellikle İstatistik MAT1001 için yayımlandığı doğrulanmadığından ana kaynak envanterine MAT1001 notu etiketiyle eklenmedi. PDF içerikleri incelenmedi.
- [Melih Çınar dokümanları](https://avesis.yildiz.edu.tr/mcinar/dokumanlar): görülen Calculus-1 kaydı **MTM1501** için. MAT1001'e özel kaynak sayılmadı.
- Pınar Albayrak ve Servet Es için Gemini'nin verdiği doküman adresleri web aracında açılamadı. Bu adaylardan doğrulanmış ders notu çıkarılmadı.

OpenStax açık lisanslıdır; “telif gerektirmeyen” ifadesi uygun değildir. İçerik kullanımı ilgili lisansın atıf ve diğer koşullarına tabidir. Bu pakette uzun içerik kopyası yerine kısa özgün konu özeti ve kaynak bağlantısı kullanıldı.

## Düzenlenmiş teslim

Asıl uygulanacak dosya **CALISMA-PLANI.md**. Ham Gemini metnindeki “L’Hôpital yasağı”, “kesin final konusu”, tüm limitleri çözme garantisi ve belirli sınav soru dağılımı gibi doğrulanmamış ifadeler bu dosyada kullanılmadı. Soru sayısı ve deneme süresi hedefleri zaman bütçesine uyacak biçimde esnetildi; ham metindeki yaklaşık toplamlar resmî veri veya hesaplanmış kesin toplam olarak aktarılmadı.
