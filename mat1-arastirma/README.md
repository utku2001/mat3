# YTÜ İstatistik — MAT1 araştırma ve planlama paketi

9 Kasım 2026 · **Gemini 4 Argon (Medium)** (`gemini-4-argon-medium`)

Başlangıç dosyası: [Çalışma planı](CALISMA-PLANI.md).

MAT1001 Matematik 1 için resmî kapsam kontrolü, açık çalışma kaynaklarından veri çıkarımı ve üç sınav için oturum planı hazırlandı. Araştırma mevcut `mat3` projesinin bu alt klasöründe saklanır. Sonraki entegrasyonda [ayrı MAT1 çalışma alanı](../mat1/index.html) eklendi; MAT3 ile karşılıklı ders seçicisi ve ayrı ilerleme kayıtları kullanır.

| Aşama | Planın odağı | Çalışma günü |
| --- | --- | --- |
| 1. vize | Reel/kompleks sayılar, diziler, fonksiyonlar, limit-süreklilik, temel türev ve ilk uygulamalar | 15 oturum |
| 2. vize | Ters/üstel/logaritmik/hiperbolik türevler, L’Hôpital, kritik noktalar; Rolle/ODT koşullu | 12 oturum |
| Final | Türev testleri, konkavlık, asimptotlar, eğri çizimi ve iki vizenin eksiklerinin tekrarı | 15 oturum |

Varsayım: haftada 5 gün, normal oturumlarda 60–90 dakika. Plan soru hedefleri, kaynak eşleştirmeleri, tekrar ve deneme/yanlış analizini içerir. Kesin sınav tarihleri ve güncel şube kapsamı bilinmiyor. Resmî planda sınavlar 8., 12. ve 16. haftada; bunlar takvim günü değildir.

## Çıktılar

- [CALISMA-PLANI.md](CALISMA-PLANI.md): kaynak kontrolünden geçirilmiş, uygulanabilir ana plan.
- [kaynaklar.json](kaynaklar.json): 13 kaynak sayfası için özgün Türkçe konu özeti, yayıncı/dil/erişim bilgisi ve 218 benzersiz doğrudan video bağlantısı. Video/transkript içerikleri incelenmedi.
- [ders-verisi.json](ders-verisi.json): doğrudan resmî tablodan çıkarılan 16 haftalık plan, ders kimliği, değerlendirme oranları ve belirsizlikler.
- [calisma-plani.json](calisma-plani.json): 42 oturumun ileride siteye aktarılabilecek yapılandırılmış verisi.
- [gemini-argon-medium-yanit.md](gemini-argon-medium-yanit.md): Gemini'nin sağlanan doğrulanmış metinlerden hazırladığı ayrıntılı özgün yanıt; kontrol notlarıyla birlikte okunmalı.
- [gemini-web-arastirma.md](gemini-web-arastirma.md): Gemini'nin ayrıca yaptığı bağımsız web araması; arama özeti düzeyindedir, hafta eşleştirmelerindeki uyuşmazlık ana plana aktarılmadı.
- [DOGRULAMA.md](DOGRULAMA.md): yöntem, düzeltmeler, AVESİS adaylarının kontrolü ve kanıt sınırları.
- `bologna-mat1001.html` / `bologna-mat1001.txt`: indirilen resmî kaynak kanıtı ve okunabilir metni.
- `GEMINI-ISTEK*.md`, `GEMINI-WEB-ISTEK.md`, `gemini-argon-medium-ham.txt`: model istemleri ve ilk denemenin araç izni hatası; izlenebilirlik için saklandı.

## Yöntem

Gemini bağımsız web taraması ve ayrıntılı planlama için kullanıldı. Codex, resmî ders sayfasını doğrudan indirip ders kimliğini ve haftalık tabloyu doğruladı; 13 açık kaynak sayfasından özet ve bağlantıları çıkardı; modelin çıktısını bu kanıtlarla karşılaştırarak ana planı düzenledi.

Kaynak sayfalarındaki integral gibi ek içerikler MAT1001 kapsamı sayılmadı. Materyaller doğrulanmış YTÜ çıkmış sınav soruları olarak etiketlenmedi. [İstatistik programı bağlamındaki resmî MAT1001 ders formu](https://bologna.yildiz.edu.tr/index.php?aid=11&id=1047&pid=9&r=course%2Fview) esas alındı.
