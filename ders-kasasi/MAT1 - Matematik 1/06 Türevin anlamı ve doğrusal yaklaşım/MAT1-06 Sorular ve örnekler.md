---
ders: MAT1
modul: "[[MAT1-06 Türevin anlamı ve doğrusal yaklaşım]]"
tags: [mat1, sorular]
---
# Türevin anlamı ve doğrusal yaklaşım · Sorular ve örnekler

> Modül: [[MAT1-06 Türevin anlamı ve doğrusal yaklaşım]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (0)
_Bu modül için sitede ayrı sınav tipi soru yok; aşağıdaki örnek ve testleri kullan._

## 🧩 Çözümlü örnekler (6)
### Ö1. Tanımdan türev
f(x)=1/x için a≠0 noktasında türevi tanımdan bul.

> [!example]- Çözüm
> 1. Fark oranını [1/(a+h)−1/a]/h olarak yaz; a+h≠0 olacak kadar küçük h seç.
> 2. Payı ortak paydada birleştir: [−h/(a(a+h))]/h.
> 3. h≠0 için sadeleştir: −1/[a(a+h)].
> 4. h→0 limitinde payda a²≠0 olur.
> 
> **Sonuç:** f′(a)=−1/a²

### Ö2. Teğet ve küçük değişim
f(x)=x² için a=3 teğetini ve 3,02² için doğrusal tahmini bul.

> [!example]- Çözüm
> 1. f(3)=9 ve f′(x)=2x olduğundan f′(3)=6.
> 2. Teğet y−9=6(x−3), yani y=6x−9.
> 3. dx=0,02 için dy=6·0,02=0,12; tahmin 9,12.
> 4. Gerçek değer 9,1204’tür; atlanan ikinci dereceden terim (0,02)²=0,0004.
> 
> **Sonuç:** Teğet y=6x−9; 3,02²≈9,12

### Ö3. f′ işaretinden f yönünü okuma
Sürekli f için f′(x) = (x+2)(x−3) ise f nerede artar ve nerede azalır?
$$
f'(x)=(x+2)(x-3)\ \Longrightarrow\ f'>0\text{ on }(-\infty,-2)\cup(3,\infty),\quad f'<0\text{ on }(-2,3)
$$

> [!example]- Çözüm
> 1. f′(x) = 0 denklemini çözerek kritik kökleri x = −2 ve x = 3 olarak belirle.
> 2. x < −2 için (−)(−) = + olduğundan f artan; −2 < x < 3 için (+)(−) = − olduğundan f azalandır.
> 3. x > 3 için (+)(+) = + olduğundan f yeniden artar.
> 4. Süreklilik nedeniyle uç noktalar kapalı eklenir: (−∞, −2] ve [3, ∞) artan, [−2, 3] azalandır.
> 
> **Sonuç:** Artan: (−∞,−2], [3,∞); Azalan: [−2,3]

### Ö4. Bir aralıkta türev ve yatay teğet
f(x) = x³ − 6x² + 9x + 1 eğrisinin yatay teğetli noktalarını ve artış aralıklarını bul.
$$
f'(x)=3(x-1)(x-3)=0\ \Longrightarrow\ (1,5)\text{ ve }(3,1)\text{ yatay teğet}
$$

> [!example]- Çözüm
> 1. Polinom tüm ℝ’de türevlenebilirdir; türevi al ve çarpanlarına ayır: f′(x) = 3(x−1)(x−3).
> 2. Yatay teğetler f′(x) = 0 kökleri olan x = 1 ve x = 3 noktalarındadır.
> 3. Özgün fonksiyonda yükseklikleri hesapla: f(1) = 5 ve f(3) = 1; noktalar (1,5) ve (3,1) olur.
> 4. f′ işaret tablosu (+, −, +) verdiğinden f, (−∞,1] ve [3,∞) aralıklarında artan, [1,3] aralığında azalandır.
> 
> **Sonuç:** Yatay teğetler (1,5) ve (3,1); artan (−∞,1] ve [3,∞)

### Ö5. Lineerleştirme ve konkavlık ile yaklaşım hatası yönü · _orta_
f(x) = √x için a = 16 noktasında lineerleştirme L(x) kurarak √16,4 değerini tahmin et ve tahminin gerçek değerden büyük mü küçük mü olduğunu gerekçelendir.
$$
L(x)=4+\frac{1}{8}(x-16)\ \Longrightarrow\ \sqrt{16{,}4}\approx L(16{,}4)=4{,}05;\qquad f''(x)=-\frac{1}{4x^{3/2}}<0\Rightarrow L(16{,}4)>\sqrt{16{,}4}
$$

> [!example]- Çözüm
> 1. Dayanak noktası a = 16 için f(16) = √16 = 4 ve f′(x) = 1/(2√x) olduğundan f′(16) = 1/8 hesaplanır.
> 2. Lineerleştirme (teğet doğru) formülünü kur: L(x) = f(16) + f′(16)(x − 16) = 4 + (1/8)(x − 16).
> 3. x = 16,4 yerleştirilince dx = 0,4 ve L(16,4) = 4 + (1/8)·0,4 = 4,05 doğrusal tahmini bulunur.
> 4. İkinci türev f″(x) = −1/(4x^(3/2)) < 0 (x > 0) olduğundan grafik aşağı konkavdır; teğet doğru eğrinin üstünde kaldığı için 4,05 tahmini gerçek √16,4 değerinden büyüktür (4,05² = 16,4025 > 16,4).
> 
> **Sonuç:** √16,4 ≈ 4,05 (gerçek değerden büyük tahmin)

### Ö6. f(x) = x − 3x^(1/3) eğrisinde düşey teğet ve monotonluk · _zor_
f(x) = x − 3x^(1/3) fonksiyonunun türevlenemediği noktayı, yatay teğetlerini ve artan/azalan aralıklarını belirle.
$$
f'(x)=\frac{x^{2/3}-1}{x^{2/3}}\ (x\ne 0),\qquad \lim_{h\to 0}\frac{f(h)-f(0)}{h}=\lim_{h\to 0}\!\left(1-\frac{3}{h^{2/3}}\right)=-\infty
$$

> [!example]- Çözüm
> 1. f tüm ℝ üzerinde süreklidir. x ≠ 0 için türev f′(x) = 1 − x^(−2/3) = (x^(2/3) − 1) / x^(2/3) olur.
> 2. x = 0 noktasında fark oranı [f(h) − f(0)]/h = (h − 3h^(1/3))/h = 1 − 3/h^(2/3) biçimindedir; h → 0⁻ ve h → 0⁺ için h^(2/3) → 0⁺ olduğundan oran iki yandan da −∞’a gider ve (0, 0)’da düşey teğet oluşur (türev yoktur).
> 3. Yatay teğetler f′(x) = 0 ⇔ x^(2/3) = 1 ⇔ x = ±1 noktalarındadır: (−1, 2) ve (1, −2).
> 4. İşaret tablosu: x < −1 ve x > 1 için f′ > 0; −1 < x < 0 ile 0 < x < 1 için f′ < 0. f sıfırda sürekli olduğundan (−∞, −1] ve [1, ∞) aralıklarında artan, [−1, 1] aralığının tamamında azalandır.
> 
> **Sonuç:** x = 0’da düşey teğet; yatay teğetler (−1, 2) ve (1, −2); artan (−∞, −1], [1, ∞); azalan [−1, 1]

## 📝 Test soruları (11)
### T1. Bir iç noktada türevlenebilirlik neyi kesin gerektirir? · _kolay_
A) Türevin pozitif olmasını  
B) Sürekliliği  
C) Yerel maksimumu  
D) İkinci türevin varlığını

> [!success]- Cevap
> **B) Sürekliliği** — Türevlenebilirlik sürekliliği gerektirir. Türevin işareti veya ikinci türevin varlığı ayrıca belirlenir.

### T2. y=x² eğrisinin x=2 noktasındaki teğeti nedir? · _kolay_
A) y=4x−4  
B) y=2x  
C) y=4x+4  
D) y=−x/4

> [!success]- Cevap
> **A) y=4x−4** — Nokta (2,4), eğim 4’tür. y−4=4(x−2) denklemi y=4x−4 verir.

### T3. |x| fonksiyonunun 0’daki türevi için hangisi doğrudur? · _orta_
A) 0  
B) 1  
C) −1  
D) Sağ ve sol eğimler farklı olduğundan yoktur

> [!success]- Cevap
> **D) Sağ ve sol eğimler farklı olduğundan yoktur** — Sağ fark oranı 1, sol fark oranı −1’dir. Süreklilik var olsa da sonlu ortak türev yoktur.

### T4. Bir aralık boyunca f′(x) > 0 iken f′ grafiği azalıyorsa f hakkında ne doğrudur? · _zor_
A) f azalmaktadır  
B) f artmaktadır ama artış hızı yavaşlar  
C) f’nin maksimumu vardır  
D) f sabittir

> [!success]- Cevap
> **B) f artmaktadır ama artış hızı yavaşlar** — f’nin artış veya azalışını f′’nin işareti belirler. f′ > 0 olduğu için f artmaya devam eder; f′’nin azalması sadece eğimin küçüldüğünü (aşağı konkavlık) gösterir.

### T5. f(x) = x³ − 3x fonksiyonu hangi aralıkta kesin azalandır? · _orta_
A) (−∞, −1)  
B) (1, ∞)  
C) (−1, 1)  
D) Hiçbir yerde

> [!success]- Cevap
> **C) (−1, 1)** — f′(x) = 3(x²−1). −1 < x < 1 aralığında f′ < 0 olduğu için f bu aralıkta azalır.

### T6. y = x³ − x + 2 eğrisinin x = 1 noktasındaki normal doğrusunun eğimi kaçtır? · _kolay_
A) 2  
B) −2  
C) 1/2  
D) −1/2

> [!success]- Cevap
> **D) −1/2** — y′(x) = 3x² − 1 olduğundan x = 1’deki teğet eğimi m_T = y′(1) = 2’dir. Normal doğru teğete dik olduğundan eğimi m_N = −1/m_T = −1/2 olur.

### T7. lim[h→0] [(2 + h)⁴ − 16] / h limitinin değeri aşağıdakilerden hangisidir? · _kolay_
A) 32  
B) 16  
C) 8  
D) 0

> [!success]- Cevap
> **A) 32** — Bu limit f(x) = x⁴ fonksiyonunun x = 2 noktasındaki türev tanımıdır. f′(x) = 4x³ olduğundan f′(2) = 4·2³ = 32 bulunur.

### T8. f(x) = ∛x fonksiyonunun a = 8 noktasındaki lineerleştirmesi L(x) kullanılarak ∛8,12 için elde edilen doğrusal yaklaşım hangisidir? · _orta_
A) 2,04  
B) 2,01  
C) 2,03  
D) 2,12

> [!success]- Cevap
> **B) 2,01** — f(8) = 2 ve f′(x) = (1/3)x^(−2/3) olduğundan f′(8) = 1/12’dir. Lineerleştirme L(8,12) = 2 + (1/12)·0,12 = 2,01 verir.

### T9. Sürekli f fonksiyonunun türevi f′(x) = (x + 2)²(x − 1)(x − 4) olarak veriliyor. f fonksiyonu hangi x noktasında yerel maksimum yapar? · _orta_
A) x = −2  
B) x = 4  
C) x = 1  
D) x = −2 ve x = 1

> [!success]- Cevap
> **C) x = 1** — (x + 2)² ≥ 0 olduğundan x = −2’de f′ işaret değiştirmez (+ → +). x = 1’de f′ işareti (+)’dan (−)’ye geçtiği için yerel maksimum yalnız x = 1’dedir; x = 4 yerel minimumdur.

### T10. f(x) = (x − 2)^(2/3) fonksiyonunun x = 2 noktasındaki davranışı için hangisi doğrudur? · _zor_
A) Süreklidir ve f′(2) = 0 olduğundan yatay teğeti vardır  
B) Süreksizdir, dolayısıyla türevlenebilir değildir  
C) Süreklidir; sol fark oranı −∞, sağ fark oranı +∞ olduğundan türevi yoktur (düşey sivri uç)  
D) Süreklidir ve sol/sağ türevleri sırasıyla −2/3 ve +2/3’tür

> [!success]- Cevap
> **C) Süreklidir; sol fark oranı −∞, sağ fark oranı +∞ olduğundan türevi yoktur (düşey sivri uç)** — f(2) = 0 ve lim[x→2] f(x) = 0 olduğundan f süreklidir. Fark oranı h^(2/3)/h = 1/h^(1/3) olup h → 0⁻ için −∞’a, h → 0⁺ için +∞’a gittiğinden x = 2’de sonlu türev yoktur; grafik düşey sivri uç (kasp) oluşturur.

### T11. İki kez türevlenebilir bir f fonksiyonunun türev grafiği y = f′(x), x = 3 noktasında yerel minimum yapmakta ve f′(3) = 2 değerini almaktadır. Özgün f grafiği hakkında x = 3 çevresinde hangisi kesinlikle doğrudur? · _zor_
A) f, x = 3’te yerel minimum yapar  
B) f, x = 3’te artmaktadır ve (3, f(3)) bir büküm (enfleksiyon) noktasıdır  
C) f, x = 3’te yatay teğete sahiptir  
D) f, x = 3’ün solunda azalan, sağında artandır

> [!success]- Cevap
> **B) f, x = 3’te artmaktadır ve (3, f(3)) bir büküm (enfleksiyon) noktasıdır** — f′(3) = 2 > 0 olduğu için f bu çevrede artmaktadır (yerel minimum veya yatay teğet yoktur). f′ grafiği x = 3’te yerel minimum yaptığından f′ solda azalır (f″ < 0), sağda artar (f″ > 0); yani f’de konkavlık değişir ve x = 3 büküm noktasıdır.
