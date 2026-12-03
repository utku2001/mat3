---
ders: MAT1
modul: "[[MAT1-03 Fonksiyonlar ve grafikler]]"
tags: [mat1, sorular]
---
# Fonksiyonlar ve grafikler · Sorular ve örnekler

> Modül: [[MAT1-03 Fonksiyonlar ve grafikler]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (7)
### S1. Köklü rasyonel fonksiyonun tanım kümesi
_Sınava hazırlık seçkisi · 4. hafta · Fonksiyonlar ve grafikler · 18_  
Türkiye · Çıkmış sınav · [TOBB ETÜ · MAT103, 2016 Güz ara sınavı 1(b)](https://matservis.etu.edu.tr/mat103/calismasorular/eskisinavlar/1617guz/1617guz-arasinav.pdf)

$f(x)=\sqrt{\frac{5-x}{x+2}}$ fonksiyonunun reel tanım kümesini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Karekökün içi sıfır veya pozitif olmalı. Ayrıca payda sıfır olamaz. İşaretin değişebileceği noktalar payın kökü $5$ ve paydanın kökü $-2$’dir.
> 2. $$\frac{5-x}{x+2}\ge 0,\qquad x\ne-2$$
> 3. $x<-2$ iken pay pozitif, payda negatiftir. $-2<x<5$ iken ikisi de pozitiftir. $x>5$ iken pay negatif, payda pozitiftir. Bu yüzden yalnız ortadaki açık aralık uygun işaret taşır.
> 4. $x=5$ için kökün içi $0$ olduğu için bu uç alınır. $x=-2$ için kesir tanımsız olduğu için bu uç açık kalır.
> 
> **Cevap:** $(-2,5]$.

---

### S2. Parabol grafiğinde yatay ve düşey öteleme
_Sınava hazırlık seçkisi · 4. hafta · Fonksiyonlar ve grafikler · 19_  
Türkiye · Çıkmış sınav · [TOBB ETÜ · MAT103, 2016 Güz ara sınavı 2(a)](https://matservis.etu.edu.tr/mat103/calismasorular/eskisinavlar/1617guz/1617guz-arasinav.pdf)

$y=x^2$ grafiğinden hareketle $y=(x+1)^2-2$ grafiğini çiz.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Kareyi sıfır yapan değer $x=-1$’dir. Bu nedenle yatay öteleme bir birim sola doğrudur. Dışarıdaki $-2$ bütün çıktıların iki birim azalması, yani düşeyde aşağı öteleme demektir.
> 2. $$(u,u^2)\longmapsto(u-1,u^2-2)$$
> 3. Tepe noktası $(0,0)$’dan $(-1,-2)$’ye gider. Başlangıç grafiğindeki $u=\pm1$ noktaları $(-2,-1)$ ve $(0,-1)$ olur. $u=\pm2$ noktaları $(-3,2)$ ve $(1,2)$ olur.
> 4. Bu noktaları kullanarak yukarı açılan parabolü çiz. Simetri ekseni $x=-1$’dir. İstersen yatay eksen kesişimlerini $(x+1)^2=2$ denklemiyle $x=-1\pm\sqrt2$ olarak doğrula.
> 
> **Cevap:** Bir birim sola, iki birim aşağı ötelenen parabol. Tepe noktası $(-1,-2)$.

---

### S3. Bileşke fonksiyonun ifadesi ve bir noktadaki türevi
_Sınava hazırlık seçkisi · 4. hafta · Fonksiyonlar ve grafikler · 20_  
Türkiye · Çıkmış vize · [TOBB ETÜ · MAT101, 2013–14 Güz 1. vize 2](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1.pdf#page=1)

$f(x)=\sqrt{2x+1}$ ve $g(x)=3x+1$ için $F=f\circ g$ ifadesini ve $F'(1)$ değerini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $f\circ g$ ifadesinde önce $g$ uygulanır. $f$’nin içindeki her $x$ yerine $3x+1$ yazılır.
> 2. $$F(x)=f(g(x))=\sqrt{2(3x+1)+1}=\sqrt{6x+3}$$
> 3. Kök içinin negatif olmaması için $x\ge-1/2$ gerekir. Türev alırken dış katman karekök, iç katman $6x+3$’tür. Zincir kuralına göre iç katmanın türevi $6$ çarpan olarak gelir.
> 4. $$F'(x)=\frac{6}{2\sqrt{6x+3}}=\frac3{\sqrt{6x+3}}\quad(x>-\tfrac12)$$
> 5. $x=1$ için kök $\sqrt9=3$ olur.
> 
> **Cevap:** $F(x)=\sqrt{6x+3}$ ve $F'(1)=1$.

---

### S4. Polinom ve köklü fonksiyonun iki sıradaki bileşkesi
_Sınava hazırlık seçkisi · 4. hafta · Fonksiyonlar ve grafikler · 21_  
Yurt dışı · Alıştırma · EN · [UC Davis · Precalculus, Functions Pr 5](https://www.math.ucdavis.edu/~marx/func1Pr1/func1Pr1.html)

$f(x)=x^2+4$ ve $g(x)=\sqrt{2x-3}$ için $(f\circ g)(x)$ ile $(g\circ f)(x)$ ifadelerini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $f\circ g$’de iç fonksiyon kareköktür. Önce $g(x)$’in tanımlı olması gerekir, yani $x\ge3/2$.
> 2. $$(f\circ g)(x)=\left(\sqrt{2x-3}\right)^2+4=2x+1$$
> 3. Sadeleşmiş formülün tek başına bütün reel sayılarda tanımlı olması, özgün bileşkenin tanım kümesini genişletmez. Diğer sırada $f$ her reel sayı için tanımlıdır.
> 4. $$(g\circ f)(x)=\sqrt{2(x^2+4)-3}=\sqrt{2x^2+5}$$
> 5. $2x^2+5\ge5$ olduğundan ikinci bileşke tüm reel sayılarda tanımlıdır. İşlem sırası hem formülü hem de tanım kümesini değiştirmiştir.
> 
> **Cevap:** $f\circ g=2x+1$ ($x\ge3/2$) ve $g\circ f=\sqrt{2x^2+5}$ ($x\in\mathbb R$).

---

### S5. Fonksiyonun tek veya çift oluşunu simetriyle ilişkilendirme
_Sınava hazırlık seçkisi · 4. hafta · Fonksiyonlar ve grafikler · 22_  
Yurt dışı · Alıştırma · EN · [Rice / OpenStax · College Algebra 2e §3.5, 49](https://openstax.org/books/college-algebra-2e/pages/3-5-transformation-of-functions)

$h(x)=\frac1x+3x$ fonksiyonunun tek veya çift oluşunu belirle. Sonucu grafik simetrisiyle ilişkilendir.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Tanım kümesi $\mathbb R\setminus\{0\}$ sıfıra göre simetriktir. Yani $x$ tanım kümesindeyse $-x$ de oradadır. Bu, iki değeri kıyaslayabilmemizi sağlar.
> 2. $$h(-x)=\frac1{-x}+3(-x)=-\frac1x-3x=-h(x)$$
> 3. Bu özdeşlik her $x\ne0$ için sağlandığından fonksiyon tektir. Grafikte $(x,h(x))$ noktasının karşılığı $(-x,-h(x))$ olur. Bu dönüşüm orijin etrafında $180^\circ$ dönmeye karşılık gelir.
> 4. Çift olsaydı $h(-x)=h(x)$ gerekirdi. Örneğin $h(1)=4$ ve $h(-1)=-4$ olduğundan bu koşul sağlanmaz.
> 
> **Cevap:** Tek fonksiyon. Grafik orijine göre simetriktir.

---

### S6. Belirli aralıkta sinüs ve kosinüs içeren denklemi çözme
_Sınava hazırlık seçkisi · 4. hafta · Fonksiyonlar ve grafikler · 23_  
Yurt dışı · Çıkmış vize · EN · [Waterloo · MATH137, 2012 Güz vizesi 1(c)](https://www.math.uwaterloo.ca/~snew/MATH137/Tests/Test.pdf#page=2)

$0\le x\le2\pi$ aralığında $\sin(x-\pi/6)=\cos x$ denklemini çöz.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Farkın sinüsünü aç. $\cos(\pi/6)=\sqrt3/2$ ve $\sin(\pi/6)=1/2$ olduğundan
> 2. $$\frac{\sqrt3}{2}\sin x-\frac12\cos x=\cos x \iff \sqrt3\sin x=3\cos x$$
> 3. $\cos x=0$ olsaydı $\sin x=\pm1$ olurdu ve son eşitlik sağlanmazdı. Bu yüzden $\cos x$ ile güvenle bölebiliriz.
> 4. $$\tan x=\sqrt3\iff x=\frac\pi3+k\pi,\quad k\in\mathbb Z$$
> 5. Tanjantın periyodu $\pi$’dir. Aralıkta yalnız $k=0$ ve $k=1$ kalır.
> 
> **Cevap:** $x=\frac\pi3$ veya $x=\frac{4\pi}3$.

---

### S7. İki kat açı özdeşliğiyle ters trigonometrik bileşke değeri
_Sınava hazırlık seçkisi · 4. hafta · Fonksiyonlar ve grafikler · 72_  
Yurt dışı · Çıkmış vize · EN · [Waterloo · MATH137, 2012 Güz vizesi 1(b)](https://www.math.uwaterloo.ca/~snew/MATH137/Tests/Test.pdf#page=2)

$\sin\!\left(2\arctan\!\left(\frac{1}{3}\right)\right)$ ifadesinin tam değerini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $\theta=\arctan\!\left(\frac{1}{3}\right)$ diyelim. $\arctan$ değer kümesi $\left(-\frac{\pi}{2},\frac{\pi}{2}\right)$ ve $\frac{1}{3}>0$ olduğundan $\theta\in\left(0,\frac{\pi}{2}\right)$ birinci bölgededir ve $\tan\theta=\frac{1}{3}$ olur.
> 2. Karşı dik kenarı $1$, komşu dik kenarı $3$ olan dik üçgende hipotenüs $\sqrt{1^2+3^2}=\sqrt{10}$ bulunur. Birinci bölgede sinüs ve kosinüs pozitiftir.
> 3. $$\sin\theta=\frac{1}{\sqrt{10}},\qquad \cos\theta=\frac{3}{\sqrt{10}}$$
> 4. İki kat açı özdeşliği $\sin(2\theta)=2\sin\theta\cos\theta$ uygulayarak tam değeri hesapla.
> 5. $$\sin\!\left(2\arctan\!\left(\frac{1}{3}\right)\right)=2\cdot\frac{1}{\sqrt{10}}\cdot\frac{3}{\sqrt{10}}=\frac{6}{10}=\frac{3}{5}$$
> 
> **Cevap:** $\dfrac{3}{5}$.

## 🧩 Çözümlü örnekler (5)
### Ö1. Bileşkenin tanım kümesi
f(u)=ln u ve g(x)=4−x² için f∘g ve tanım kümesini bul.

> [!example]- Çözüm
> 1. Önce iç fonksiyonu yerleştir: (f∘g)(x)=ln(4−x²).
> 2. Logaritmanın girdisi kesin pozitif olmalı: 4−x²>0.
> 3. x²<4 koşulu −2<x<2 verir; uçlarda ln 0 tanımsızdır.
> 
> **Sonuç:** ln(4−x²), tanım kümesi (−2,2)

### Ö2. Aralıkla ters fonksiyon
f(x)=(x−1)², x≥1 fonksiyonunun tersini bul.

> [!example]- Çözüm
> 1. y=(x−1)² yaz. Tanım kümesi nedeniyle x−1≥0.
> 2. Karekök alınca √y=x−1; negatif kök seçilmez.
> 3. x=1+√y bul ve değişken adlarını değiştir.
> 4. Başlangıç görüntüsü [0,∞) tersin tanım kümesi olur.
> 
> **Sonuç:** f⁻¹(x)=1+√x, x≥0

### Ö3. Trigonometrik özdeşlik ve periyot
[0, 2π) aralığında cos(2x) + cos x = 0 denklemini çöz ve f(x) = 3 sin(2x) fonksiyonunun periyodunu bul.
$$
2\cos^2x+\cos x-1=(2\cos x-1)(\cos x+1)=0\ \Longrightarrow\ x\in\left\{\frac\pi3,\pi,\frac{5\pi}{3}\right\},\quad T=\frac{2\pi}{2}=\pi
$$

> [!example]- Çözüm
> 1. cos(2x) = 2cos²x − 1 çift açı özdeşliğini yerleştir: 2cos²x + cos x − 1 = 0.
> 2. İkinci derece ifadeyi çarpanlarına ayır: (2cos x − 1)(cos x + 1) = 0 ⇒ cos x = 1/2 veya cos x = −1.
> 3. [0, 2π) aralığında cos x = 1/2 çözümleri π/3, 5π/3 ve cos x = −1 çözümü π’dir.
> 4. f(x) = 3 sin(2x) için genlik |3| = 3 ve esas periyot T = 2π/2 = π bulunur.
> 
> **Sonuç:** Kökler {π/3, π, 5π/3}; T = π

### Ö4. Ters trigonometrik bileşkenin tam değeri: sin(2 arctan(1/3)) · _orta_
sin(2 arctan(1/3)) ve cos(2 arctan(1/3)) değerlerini dik üçgen ve çift açı özdeşliğiyle tam olarak hesapla.
$$
\theta=\arctan\frac13\ \Longrightarrow\ \sin\theta=\frac{1}{\sqrt{10}},\ \cos\theta=\frac{3}{\sqrt{10}}\ \Longrightarrow\ \sin(2\theta)=\frac35,\ \cos(2\theta)=\frac45
$$

> [!example]- Çözüm
> 1. θ = arctan(1/3) tanımla. Girdi 1/3 > 0 olduğundan θ ∈ (0, π/2) birinci bölgededir ve tan θ = 1/3 sağlanır.
> 2. Karşı dik kenarı 1, komşu dik kenarı 3 olan dik üçgende hipotenüs √(1² + 3²) = √10 hesaplanır.
> 3. Üçgenden sin θ = 1/√10 ve cos θ = 3/√10 okunur.
> 4. Çift açı özdeşliklerini uygula: sin(2θ) = 2 sin θ cos θ = 2·(1/√10)·(3/√10) = 6/10 = 3/5 ve cos(2θ) = cos²θ − sin²θ = 9/10 − 1/10 = 4/5.
> 
> **Sonuç:** sin(2 arctan(1/3)) = 3/5, cos(2 arctan(1/3)) = 4/5

### Ö5. Sadeleştirme sonrası bileşke tanım kümesi tuzağı · _zor_
f(x) = x / (x − 3) ve g(x) = 3 / (x + 1) fonksiyonları için (f ∘ g)(x) kuralını ve gerçek tanım kümesini bul.
$$
(f\circ g)(x)=\frac{\frac{3}{x+1}}{\frac{3}{x+1}-3}=-\frac{1}{x},\qquad D_{f\circ g}=\{x\ne -1:\ g(x)\ne 3\}=\mathbb{R}\setminus\{-1,0\}
$$

> [!example]- Çözüm
> 1. Önce bileşenlerin doğal tanım kümelerini yaz: D_f = ℝ ∖ {3} ve D_g = ℝ ∖ {−1}.
> 2. Bileşke tanım kümesi D_{f∘g} = {x ∈ D_g : g(x) ∈ D_f} koşulunu kur: ilk şart x ≠ −1, ikinci şart 3/(x + 1) ≠ 3 ⇒ x + 1 ≠ 1 ⇒ x ≠ 0 verir.
> 3. x ∈ ℝ ∖ {−1, 0} için kuralı sadeleştir: (f ∘ g)(x) = [3/(x + 1)] / [3/(x + 1) − 3] = 3 / (−3x) = −1/x.
> 4. Sadeleşmiş −1/x ifadesi x = −1’de tanımlı görünse de g(−1) tanımsız olduğundan x = −1 geri kazanılamaz; gerçek tanım kümesi ℝ ∖ {−1, 0} olur.
> 
> **Sonuç:** (f ∘ g)(x) = −1/x, tanım kümesi ℝ ∖ {−1, 0}

## 📝 Test soruları (11)
### T1. 1/√(x−2) ifadesinin reel tanım kümesi nedir? · _kolay_
A) [2,∞)  
B) ℝ  
C) (−∞,2)  
D) (2,∞)

> [!success]- Cevap
> **D) (2,∞)** — Kök içi negatif olamaz ve payda sıfır olamaz; ikisi birlikte x−2>0 verir.

### T2. f(x)=x³+x fonksiyonu ℝ üzerinde hangisidir? · _kolay_
A) Çift  
B) Tek  
C) Sabit  
D) Ne tek ne çift

> [!success]- Cevap
> **B) Tek** — f(−x)=−x³−x=−f(x). Tanım kümesi de sıfıra göre simetriktir.

### T3. f(x)=2x, g(x)=x²+1 ise (g∘f)(x) nedir? · _orta_
A) 4x²+1  
B) 2x²+2  
C) 2x²+1  
D) 4x²+4

> [!success]- Cevap
> **A) 4x²+1** — Dış fonksiyon g’dir. g(2x)=(2x)²+1=4x²+1; 2g(x) farklı bir işlemdir.

### T4. f(x) = 5 sin(4x) − 1 fonksiyonunun esas periyodu kaçtır? · _orta_
A) 2π  
B) π  
C) π/2  
D) π/4

> [!success]- Cevap
> **C) π/2** — Sinüsün temel periyodu 2π olduğundan T = 2π / 4 = π/2 bulunur; dış −1 ötelemesi periyodu değiştirmez.

### T5. y = f(2x) grafiği y = f(x) grafiğinden nasıl elde edilir? · _zor_
A) Yatayda 2 kat genişleterek  
B) Yatayda 1/2 oranında sıkıştırarak  
C) Dikeyde 2 kat büyüterek  
D) x eksenine göre yansıtarak

> [!success]- Cevap
> **B) Yatayda 1/2 oranında sıkıştırarak** — İçerideki 2 çarpanı aynı f çıktısını x’in yarısında ürettiği için grafik yatayda 1/2 oranında sıkışır.

### T6. f(x) = √(5 − x) + ln(x + 1) fonksiyonunun en geniş reel tanım kümesi hangisidir? · _kolay_
A) [−1, 5]  
B) (−1, 5)  
C) (−1, 5]  
D) [−1, 5)

> [!success]- Cevap
> **C) (−1, 5]** — Karekök için 5 − x ≥ 0 (x ≤ 5), logaritma için x + 1 > 0 (x > −1) gerekir. İki koşulun kesişimi (−1, 5] aralığıdır.

### T7. f(x) = x² · cos(x) fonksiyonu ℝ üzerinde hangi simetri özelliğine sahiptir? · _kolay_
A) Çift fonksiyondur (y eksenine göre simetrik)  
B) Tek fonksiyondur (orijine göre simetrik)  
C) Ne tek ne çifttir  
D) Yalnız x ≥ 0 için tanımlıdır

> [!success]- Cevap
> **A) Çift fonksiyondur (y eksenine göre simetrik)** — Tanım kümesi ℝ simetriktir ve f(−x) = (−x)² cos(−x) = x² cos(x) = f(x) sağlanır; iki çift fonksiyonun çarpımı çifttir.

### T8. y = f(2x − 6) grafiği, y = f(x) grafiğinden hangi iki dönüşümle elde edilebilir? · _orta_
A) Önce yatayda 1/2 oranında sıkıştırma, sonra 6 birim sağa öteleme  
B) Önce 3 birim sağa öteleme, sonra yatayda 1/2 oranında sıkıştırma  
C) Önce yatayda 2 kat genişletme, sonra 3 birim sola öteleme  
D) Önce yatayda 1/2 oranında sıkıştırma, sonra 3 birim sağa öteleme

> [!success]- Cevap
> **D) Önce yatayda 1/2 oranında sıkıştırma, sonra 3 birim sağa öteleme** — f(2x − 6) = f(2(x − 3)) olarak çarpan parantezine alınır. Önce x → 2x ile yatayda 1/2 oranında sıkıştırılır, ardından x → x − 3 ile 3 birim sağa ötelenir.

### T9. θ ∈ (π/2, π) ve sin θ = 3/5 ise sin(2θ) kaçtır? · _orta_
A) 24/25  
B) −24/25  
C) −7/25  
D) 7/25

> [!success]- Cevap
> **B) −24/25** — θ ikinci bölgede olduğundan cos θ < 0 ve cos θ = −√(1 − 9/25) = −4/5 olur. Çift açı özdeşliğiyle sin(2θ) = 2 sin θ cos θ = 2·(3/5)·(−4/5) = −24/25 bulunur.

### T10. f(x) = 1 / (x − 2) ve g(x) = 1 / x fonksiyonları için (f ∘ g)(x) bileşkesinin gerçek tanım kümesi hangisidir? · _zor_
A) ℝ ∖ {1/2}  
B) ℝ ∖ {0, 2}  
C) ℝ ∖ {0, 1/2}  
D) ℝ ∖ {2}

> [!success]- Cevap
> **C) ℝ ∖ {0, 1/2}** — Bileşke sadeleşip x/(1 − 2x) biçimine gelse de x ∈ D_g (x ≠ 0) ve g(x) ∈ D_f (1/x ≠ 2 ⇒ x ≠ 1/2) koşulları birlikte korunmalıdır. Bu nedenle tanım kümesi ℝ ∖ {0, 1/2} olur.

### T11. sin(2 arctan(1/2)) ifadesinin tam değeri kaçtır? · _zor_
A) 4/5  
B) 3/5  
C) 2/√5  
D) 1

> [!success]- Cevap
> **A) 4/5** — θ = arctan(1/2) ∈ (0, π/2) seçilirse dik üçgende karşı 1, komşu 2, hipotenüs √5 olur. Buradan sin θ = 1/√5, cos θ = 2/√5 ve sin(2θ) = 2 sin θ cos θ = 2·(1/√5)·(2/√5) = 4/5 elde edilir.
