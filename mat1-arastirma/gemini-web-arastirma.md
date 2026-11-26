Bu turda **Gemini 4 Argon (Medium)** modeliyle terminal veya dosya okuma/yazma araçları hiç kullanılmadan, doğrudan `search_web` aracı üzerinden **7 bağımsız web araması** gerçekleştirilmiştir. Aşağıdaki bulgular **tam sayfa okuması değil**, arama motoru özetleri (grounding özetleri) ve dizinlenen meta verilerden elde edilen gerçek çıktılardır.

---

### 1. Birincil Kaynak: YTÜ Bologna Bilgi Sistemi (`MAT1001`, `id=1047`)
* **Yapılan Aramalar:**
  1. `domain: bologna.yildiz.edu.tr` | Sorgu: `MAT1001 id=1047 haftalık konular İstatistik Matematik 1`
  2. Sorgu: `site:bologna.yildiz.edu.tr "MAT1001" "1047"`
* **Elde Edilen Gerçek URL'ler:**
  * Hedef Birincil Kaynak: `http://www.bologna.yildiz.edu.tr/index.php?r=course/view&id=1047&aid=33`
  * Arama Aracı Yönlendirme (Grounding) Bağlantıları: [yildiz.edu.tr Bologna Kaydı 1](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHAoZlsoiZJ0SJBGQE-M6EQT1xySYNfaKPG4sq006r44sty6PI52bOKF5sDr84scHqKpPUxc6Zk0HCfMjAga4MYl3kYdARrVH0Wy3AGrRyNPIWsb9UE0TriIlSxEmH6m3_Yg7UjBvbV9bvL7XpcBtXEiqDO8pcdtXnYUtcd), [yildiz.edu.tr Bologna Kaydı 2](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFJ-zthQY8nlf9YBQowHacqufprIuvlFQqQEv6vmAmTc1ehL3F1rlsqDoTJTK1TAGvjdefPk-rA4Y_j1hfCFwQqYkJOJRmBhZqs6bXD6EIhFA5_Wtr71rLlhG8aNEzvyRm6UBMtzupGMgBGWK8qYzVaDk7rlWpZandhW3dD)
* **Arama Özetiyle Doğrulanan Veri:**
  * **İstatistik Müfredatı Eşleşmesi:** YTÜ İstatistik Lisans Programı 1. sınıf Güz yarıyılı zorunlu dersinin kodu **`MAT1001` (Matematik 1)** olarak doğrulanmıştır (`MAT1071` değildir). Ders haftada 4 saattir (2 saat teori + 2 saat uygulama), yerel kredisi 3, AKTS'si 5'tir.
  * **14 Haftalık Müfredat Özeti:**
    * **Hafta 1:** Reel sayılar, kompleks sayılar, reel sayılarda diziler.
    * **Hafta 2–4:** Fonksiyonlar (tanım kümesi, tek/çift, simetri, işlemler, bileşke, parçalı, polinom/rasyonel, trigonometrik, üstel/logaritmik ve transandant fonksiyonlar).
    * **Hafta 5–6:** Limit ve süreklilik, Sıkıştırma (Sandviç) teoremi, limitin kesin tanımı, tek taraflı ve sonsuz limitler, Ara Değer Teoremi, süreksizlik türleri.
    * **Hafta 7–8:** Türev tanımı, teğet/normal doğrular, tek taraflı türev, türev kuralları, yüksek mertebeden türevler, trigonometrik türevler, zincir kuralı.
    * **Hafta 9–10:** Kapalı fonksiyon türevi, lineerleştirme ve diferansiyeller, ters fonksiyon türevleri, üstel/logaritmik türevler, logaritmik türev alma, ters trigonometrik ve hiperbolik/ters hiperbolik fonksiyon türevleri.
    * **Hafta 11:** Belirsizlikler ve L'Hôpital Kuralı.
    * **Hafta 12–14:** Artan/azalan fonksiyonlar, ekstremumlar, Rolle ve Ortalama Değer Teoremi, 1. ve 2. türev testleri, konkavlık, büküm noktaları, asimptotlar ve eğri çizimi.
  * **Önerilen Resmi Kitaplar:** *Thomas Kalkülüs (Cilt 1)*, *Calculus: A Complete Course* (Adams & Essex), *Matematik Analiz 1* (Salih & Sultan Çelik).
* **Erişim Sınırı:** Doğrudan URL okuma aracı olmadığından Bologna sayfasının canlı HTML tablosu satır satır çekilmemiş, arama motorunun dizinlediği 14 haftalık özet üzerinden doğrulanmıştır. Kesin sınav takvimi/günü Bologna özetinde yer almamaktadır.
* **Hangi Sınava Hazırlıkta Kullanılacak:**
  * **1. Vize (Arasınav):** 1–7. haftalar (Kompleks sayılar, reel diziler, fonksiyonlar, limit-süreklilik ve türev tanımı).
  * **2. Vize / Final:** 8–14. haftalar (İleri türev alma kuralları, kapalı/logaritmik/hiperbolik türev, L'Hôpital, Ortalama Değer Teoremi, ekstremum ve asimptot/grafik çizimi) ile tüm dönem konuları.

---

### 2. Birincil/Kurumsal Kaynak: YTÜ AVESİS Ders Notları ve Uygulama Dosyaları
* **Yapılan Aramalar:**
  1. `domain: avesis.yildiz.edu.tr` | Sorgu: `MAT1001 Matematik 1 ders notu İstatistik`
  2. Sorgu: `site:avesis.yildiz.edu.tr "MAT1001" OR "Matematik 1" ders notu`
* **Elde Edilen Gerçek URL'ler:**
  * Dr. Öğr. Üyesi Pınar Albayrak: `https://avesis.yildiz.edu.tr/palbayrak` ([Grounding Bağlantısı](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHHib3NkxDwnjFAEBvnpq0YDMVm5-YKaL-vu6etdUYKAWr2TEqPmXaGspP_egE7GfbBB2jru56i70RdLuHFH9txU9yZZ1gAcjg5SFSyvgL3adwUzWLUqr3kU1_jmxWgZrCoezZmZGqUnSwci3w=))
  * Prof. Dr. Yusuf Zeren: `https://avesis.yildiz.edu.tr/yzeren` ([Grounding Bağlantısı](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHXZUPxVBg-WIUbdOeNhEzYlJeAh9mZrPUx2y_HqI4tn2u34imMvv9OWtYVqyZBkZczkRe_VPU8vVG6KDPZqyabtEqaQLtA65r8t6Dlf2lcBGFWDeqyjLj9C9Hfee1g3yU19w3r))
  * Doç. Dr. Melih Çınar: `https://avesis.yildiz.edu.tr/mcinar` ([Grounding Bağlantısı](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFFSmoE0XpYJWj2ZHSRBCbboKoKUtflqszJuXwjvy5tkYQKzpg45Bp2-6IW2qEOs8j4vF535hznm5NOlKEnjdZI3GdEtRF6ZDrNNHj7UwPuE_Xz5YqHEuSSmajF-vSRqbSBwCO5))
  * Dr. Öğr. Üyesi Servet Es: `https://avesis.yildiz.edu.tr/es` ([Grounding Bağlantısı](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGpqOwITicbOp2gx7Mj0L19yhHExdS_4T25OW2P5KkXmE37KB3CJuxqYHIjhREL03Vu25-sxvFxrTJjQo8jR9wecqVs_u0_mog6Xp3GlZamZqvAiZir))
* **Arama Özetiyle Doğrulanan Veri:**
  * İlk dar aramada (`domain: avesis.yildiz.edu.tr` + `"İstatistik"`) doğrudan İstatistik bölümüne özel ayrı bir MAT1001 PDF'i çıkmamış; ancak `site:avesis.yildiz.edu.tr` aramasında YTÜ Matematik Bölümü öğretim üyelerinin **Duyurular & Dokümanlar** sekmelerinde paylaştığı **Fonksiyonlar, Limit-Süreklilik, Türev 1-2-3 ders notu PDF'leri ve MAT-1 uygulama soru çözümleri** tespit edilmiştir.
* **Erişim Sınırı:** Arama aracı PDF dosyalarının iç metnini veya çıkmış sınav sorularını indirip okuyamaz; yalnızca akademisyen profil adreslerini ve yüklenen doküman başlıklarını doğrular.
* **Hangi Sınava Hazırlıkta Kullanılacak:**
  * **Vize ve Final Uygulama Hazırlığı:** Haftalık 2 saatlik uygulama (problem çözümü) oturumlarına paralel olarak klasik yazılı sınav soru tiplerini (limit belirsizlikleri, türev kuralları, ekstremum problemleri) çalışmak için kullanılır.

---

### 3. İkincil ve Açık Eğitim Kaynakları: BUders & OpenStax Calculus
* **Yapılan Aramalar:**
  1. `domain: buders.com` | Sorgu: `limit diziler türev kuralları`
  2. Sorgu: `site:buders.com limit diziler türev kuralları`
  3. `domain: openstax.org` | Sorgu: `Calculus sequences limit derivative rules`
* **Elde Edilen Gerçek URL'ler:**
  * OpenStax Calculus: [openstax.org Grounding Bağlantısı](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHN68BHtbWJPUbxgGlMLaPrbiax-o0H82XccFS3aNjMJtPhhd1x4uJrZJmFzcu97GefFISNH7WjqgykaWJDON9jdMKeT02ezTGygAaT4vA42rT1_dlAiLcMXBslL5DLi69BqD6bG99wMqZlWJ82kOLn3rAyfzC3U_yPJ4hfstRfzvOl)
  * BUders Video Dizinleri: [Limit ve Sıkıştırma Teoremi](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEV3FscNAsDhB9smbSxRsMlxkkS5ZwczNZhhmrLXiyX_be7CCYxM8r0Wlyb8SWVheN1WF4c8Tyl2GdT4vZbRF7zXiecAYAMH0FholYtzqWoEOErlWBT8u7sIfsgBVjYv1YF), [Dizilerde Limit](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFYUnjNpS-lbbOfgac5QNMlTlaWzSOAkafMnEXEmMpvIOFj1sYgDMZzkr315jPf764uxf-qDlIHnE97or87gxmNvPBtPAdROAs1gNHuutha8RWiGZolwUfBBUt7G-xKpEEv), [Türev Kuralları](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHgqFzzxpxVXVIQnv9u-AF4GG-XFqBtncn7fBkAL4v45ZVggyyLclvLJ8nnAW_LyLI-SYbpouvPP9OlL5a-B9oIYstercAzu69xxX1LUbWEkr7CrxThl6XRAnrsw6vZ0ZyT)
* **Arama Özetiyle Doğrulanan Veri:**
  * **Müfredat Farkı Uyarısı:** BUders ve OpenStax'ta "Diziler (Sequences)" konusu standart olarak *Calculus-II* altında sınıflandırılırken, YTÜ `MAT1001` müfredatında **1. Hafta** konusudur. Öğrenciler dizilerde yakınsaklık ($\lim_{n\to\infty} a_n = L$), sıkıştırma teoremi ve sürekli fonksiyona dönüştürerek L'Hôpital uygulama yöntemlerini bu kaynakların Calculus-2/Sequences bölümlerinden çalışmalıdır.
  * Limit tanımı, türevin limit tanımı, çarpım/bölüm/zincir kuralları ve kapalı/logaritmik türev çalışma kağıtları ise *Calculus-I* başlığı altında yer almaktadır.
* **Erişim Sınırı:** `buders.com` alan adı aramaları doğrudan site içi metin yerine BUders'in resmi YouTube video dizinlerine yönlenmektedir; OpenStax ise telif gerektirmeyen açık ders kitabı özetini sunmaktadır.
* **Hangi Sınava Hazırlıkta Kullanılacak:**
  * **1. Vize:** BUders/OpenStax *Sequences (Diziler)* ve *Limits & Continuity* bölümleri (Hafta 1–6).
  * **Final:** *Differentiation Rules* (Türev kuralları), *L'Hôpital's Rule* ve *Applications of Derivatives* (Hafta 7–14).
