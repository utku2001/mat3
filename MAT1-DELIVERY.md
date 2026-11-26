# MAT1 entegrasyonu teslim kaydı

9 Kasım 2026.

## Teslim

- MAT1: `mat1/index.html`; MAT3: kökteki `index.html`. İki sayfada karşılıklı ders seçici bulunur.
- MAT1 sayfası MAT3'ün mevcut stilini ve yerel KaTeX varlıklarını kullanır. Ders içeriği, kayıtları ve gezinmesi ayrıdır.
- MAT1: 10 modül, 46 bölüm, 46 cevaplı bölüm kontrolü, 20 çözümlü örnek, 30 dört seçenekli soru, 46 ana KaTeX formülü.
- Genel bakış, kapsam, zihin haritası, konu arama/anlatım, soru bankası, üç aşamalı plan, video rehberi, temel notlar ve kaynaklar eklendi.
- 16 haftalık resmî veri, 42 oturum, 13 kaynak sayfası ve 218 video bağlantısı araştırma JSON nesnelerinden çevrimdışı JS paketine aktarıldı.
- MAT1 `mat1-progress-v1`, MAT3 mevcut `mat3-progress-v1` anahtarını kullanır. Yanıt, modül, plan ve video kayıtları MAT1'e özeldir.

## Ekip ve katkı

- Yönetici: ana oturum `gpt-6.1-sol` / high; yerel oturum kaydıyla doğrulandı.
- Takipçi ve Mimar: `gpt-6.1-terra` / high; başlangıç/risk/son inceleme yapıldı.
- İki kodcu: `gpt-6.1-terra` / medium; MAT1 davranışları ile HTML/stil/veri/test dosyaları ayrıldı.
- Konu anlatımı: kullanıcının istediği `gpt-6-astra` / medium. İçerik dosyası tamamen yazıldı; final raporu sırasında kullanım sınırı hatası geldi. Yönetici dosyanın tamamlandığını, matematik örneklerini ve testlerini ayrıca kontrol etti.
- İkinci kodcu da son rapor aşamasında kullanım sınırına takıldı. Hazırladığı testleri ve son kontrolleri yönetici çalıştırdı. İlk türev testi sorusuna süreklilik varsayımı açıkça eklendi ve kaynak kartları URL bazında tekilleştirildi.
- Rol bazında token/önbellek sayaçları araç raporlarında sağlanmadı; kullanımlar bilinmiyor.

## Doğrulama

- `node --check mat1/app.js`, `node --check mat1/content.js`, `node --check mat1/data.js`.
- `node tests/mat1-data.test.js`: araştırma verisiyle tam eşitlik, sayılar, URL protokolleri ve yerel dosya yolları.
- `node tests/mat1-content.test.js`: benzersiz kimlikler, asgari içerik kapsamı, soru alanları/seçenekleri/doğru indeksleri, bölüm kontrol cevapları ve KaTeX yazımı.
- `node tests/mat1-runtime.test.js`: simüle edilmiş sayfada gezinme, arama, cevap/yeniden deneme, modül/plan/video kaydı, yeniden yükleme, sıfırlama, MAT3 kayıt izolasyonu, bozuk ve engelli depolama.
- Yönetici 20 çözümlü örneğin ara işlemlerini ve 30 sorunun doğru seçeneklerini içerik üzerinden inceledi. Otomatik içerik testi matematiksel doğruluğu tek başına kanıtlamaz.
- MAT3'ün yedi temel JS/CSS dosyasının SHA-256 değerleri başlangıçla karşılaştırıldı. Kök HTML'ye ders seçici ve ona ait ek stil bağlantısı eklendi; eski içerik dosyaları değiştirilmedi.

## Kontrol sınırı

Gerçek tarayıcıda masaüstü/mobil görsel ve uçtan uca doğrulama yapılmadı. CUA `file://` protokolünü politika gereği engelledi ve aynı eyleme alternatif yüzeyle ulaşmayı yasakladı; engel aşılmaya çalışılmadı. Yerel sunucu ilk denemede ortam izin kısıtı verdi. Simüle sayfa testleri gerçek tarayıcı veya ekran görüntüsü kanıtı olarak sunulmaz. Görsel kabul bu nedenle açık kalır.

Kesin sınav tarihleri ve güncel şube kapsamı doğrulanmadı. 12. haftadaki Rolle/ODT kapsam sınırı sitede açıklanır. Video/transkript içerikleri incelenmedi; özgün alıştırmalar YTÜ çıkmış sorusu olarak etiketlenmedi. Yayınlama/dağıtım yapılmadı; teslim mevcut yerel siteye entegrasyondur.
