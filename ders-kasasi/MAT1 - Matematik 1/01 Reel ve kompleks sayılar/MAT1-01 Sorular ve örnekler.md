---
ders: MAT1
modul: "[[MAT1-01 Reel ve kompleks sayılar]]"
tags: [mat1, sorular]
---
# Reel ve kompleks sayılar · Sorular ve örnekler

> Modül: [[MAT1-01 Reel ve kompleks sayılar]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (10)
### S1. Mutlak değerli rasyonel eşitsizliğin çözüm aralığı
_Sınava hazırlık seçkisi · 1. hafta · Reel ve kompleks sayılar · 1_  
Türkiye · Çıkmış sınav · [TOBB ETÜ · MAT103, 2016 Güz ara sınavı 1(a)](https://matservis.etu.edu.tr/mat103/calismasorular/eskisinavlar/1617guz/1617guz-arasinav.pdf)

Reel sayılarda $|\frac1x-2|<1$ eşitsizliğinin çözüm kümesini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $x=0$ için kesir tanımsızdır. Mutlak değerin $1$’den küçük olması, içindeki ifadenin $-1$ ile $1$ arasında kalması demektir.
> 2. $$-1<\frac1x-2<1 \iff 1<\frac1x<3$$
> 3. Burada $\frac1x>1>0$ olduğundan $x$ mutlaka pozitiftir. Bu bilgiyle eşitsizliğin her tarafını $x$ ile çarpabiliriz ve yönler korunur.
> 4. $$x<1<3x \iff \frac13<x<1$$
> 5. Uçlarda mutlak değer tam olarak $1$ olur. Başlangıçtaki eşitsizlik kesin olduğu için iki uç da dışarıda kalır.
> 
> **Cevap:** $\left(\frac13,1\right)$.

---

### S2. İki ikinci derece eşitsizliğin ortak çözüm kümesi
_Sınava hazırlık seçkisi · 1. hafta · Reel ve kompleks sayılar · 2_  
Türkiye · Ders örneği · [Çankırı Karatekin · İŞL107 ders notu Örnek 66](https://websitem.karatekin.edu.tr/user_files/burakkeskin/files/20251012_f4fc49571bb3401b8f2832e04fc2c6f5.pdf)

$x^2+x-6\ge 0$ ve $x^2-2x-15\ge 0$ eşitsizliklerini aynı anda sağlayan reel sayıları bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Önce her eşitsizliğin sol tarafını çarpanlarına ayır. İki çarpanın çarpımı, işaretleri aynı olduğunda pozitif, çarpanlardan biri sıfır olduğunda sıfırdır.
> 2. $$x^2+x-6=(x+3)(x-2),\qquad x^2-2x-15=(x+3)(x-5)$$
> 3. İlk çarpım için iki uygun bölge $x\le -3$ ve $x\ge 2$’dir. İkinci çarpım için sınır noktaları $-3$ ve $5$ olduğundan uygun bölgeler $x\le-3$ ve $x\ge5$’tir.
> 4. $$\big((-\infty,-3]\cup[2,\infty)\big)\cap\big((-\infty,-3]\cup[5,\infty)\big)=(-\infty,-3]\cup[5,\infty)$$
> 5. Örneğin $x=3$ birinci eşitsizliği sağlasa da ikinciyi sağlamaz. Ortak çözümde bu yüzden yer almaz.
> 
> **Cevap:** $(-\infty,-3]\cup[5,\infty)$.

---

### S3. i’nin pozitif ve negatif kuvvetleriyle karmaşık işlem
_Sınava hazırlık seçkisi · 1. hafta · Reel ve kompleks sayılar · 3_  
Türkiye · Alıştırma · [Başkent · Turgut Karacay, Calculus §6.10, 2](https://mail.baskent.edu.tr/~tkaracay/etudio/ders/math/calculus/kitap/02/02numbers.pdf)

$2i^6+\frac1{(-i)^3}+6i^{-5}-2i$ ifadesini $a+bi$ biçiminde yaz.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $i^4=1$ olduğundan bir $i$ kuvvetinin üssüne $4$ eklemek veya çıkarmak değeri değiştirmez. Böylece $i^6=i^2=-1$ ve $i^{-5}=i^3=-i$ olur.
> 2. $(-i)^3$ için tabanın eksi işaretini koru. Tek kuvvet bu işareti koruduğundan $(-i)^3=-i^3=i$. Ayrıca $1/i=-i$, çünkü $i(-i)=1$.
> 3. $$2(-1)+(-i)+6(-i)-2i=-2+(-1-6-2)i$$
> 
> **Cevap:** $-2-9i$.

---

### S4. Bir karmaşık sayının modülünü hesaplama
_Sınava hazırlık seçkisi · 1. hafta · Reel ve kompleks sayılar · 4_  
Türkiye · Alıştırma · [Başkent · Turgut Karacay, Calculus §6.22, 1](https://mail.baskent.edu.tr/~tkaracay/etudio/ders/math/calculus/kitap/02/02numbers.pdf)

$z=\left(\frac{\sqrt2}{2}-1\right)^2(2-i)$ için $|z|$ değerini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Karmaşık çarpımın modülü, çarpanların modüllerinin çarpımıdır. İlk çarpan reel bir kare olduğu için değeri zaten sıfırdan büyüktür.
> 2. $$|2-i|=\sqrt{2^2+(-1)^2}=\sqrt5$$
> 3. İlk çarpanı açarken orta terimi de hesaba kat.
> 4. $$\left(\frac{\sqrt2}{2}-1\right)^2=\frac12-\sqrt2+1=\frac32-\sqrt2$$
> 5. Modülün pozitifliğini kontrol etmek için $\sqrt2<\frac32$ olduğunu, iki tarafın karesini alarak görebilirsin.
> 
> **Cevap:** $|z|=\left(\frac32-\sqrt2\right)\sqrt5$.

---

### S5. Bir karmaşık sayı ile eşleniğinin farkı
_Sınava hazırlık seçkisi · 1. hafta · Reel ve kompleks sayılar · 5_  
Türkiye · Alıştırma · [Başkent · Turgut Karacay, Calculus §6.10, 7](https://mail.baskent.edu.tr/~tkaracay/etudio/ders/math/calculus/kitap/02/02numbers.pdf)

$x,y\in\mathbb R$ ve $z=x+yi$ iken $z-\overline z$ ve $\overline z-z$ ifadelerini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Eşlenik alırken reel katsayı aynı kalır, sanal terimin işareti değişir. Bu yüzden $\overline z=x-yi$ olur.
> 2. $$z-\overline z=(x+yi)-(x-yi)=2yi$$
> 3. Çıkarmanın sırasını tersine çevirirsen önceki sonucun işareti de tersine döner.
> 4. $$\overline z-z=(x-yi)-(x+yi)=-2yi$$
> 5. İki ifadede de reel kısımlar birbirini götürür. $y=0$ olursa iki fark da sıfırdır.
> 
> **Cevap:** $2yi$ ve $-2yi$.

---

### S6. Karmaşık çarpım denkleminde reel ve sanal katsayıları bulma
_Sınava hazırlık seçkisi · 1. hafta · Reel ve kompleks sayılar · 6_  
Yurt dışı · Alıştırma · EN · [RMIT · Complex Numbers: Introduction Alıştırma 2, S3](https://learninglab.rmit.edu.au/sites/default/files/01_complex_numbers_introduction.pdf#page=5)

$(x+yi)(2-3i)=-13i$ eşitliğini sağlayan reel $x$ ve $y$ değerlerini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Dağıtma işlemini yap ve $i^2=-1$ kullanarak reel ve sanal terimleri topla.
> 2. $$(x+yi)(2-3i)=(2x+3y)+(2y-3x)i$$
> 3. Sağ tarafta reel kısım $0$, sanal katsayı $-13$’tür. Eşit karmaşık sayıların bu iki bileşeni ayrı ayrı eşit olmalıdır.
> 4. $$2x+3y=0,\qquad 2y-3x=-13$$
> 5. İlk denklemden $x=-3y/2$. Bunu ikinciye koyunca $2y+9y/2=-13$, yani $13y/2=-13$ elde edilir. Böylece $y=-2$ ve $x=3$. Kontrol için $(3-2i)(2-3i)$ açıldığında reel terimler birbirini götürür ve $-13i$ kalır.
> 
> **Cevap:** $x=3,\quad y=-2$.

---

### S7. İki karmaşık sayının çarpımının eşleniği
_Sınava hazırlık seçkisi · 1. hafta · Reel ve kompleks sayılar · 7_  
Yurt dışı · Alıştırma · EN · [RMIT · Complex Numbers: Introduction Alıştırma 3, S2](https://learninglab.rmit.edu.au/sites/default/files/01_complex_numbers_introduction.pdf#page=6)

$(2-i)(4+7i)$ çarpımının eşleniğini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Önce çarpımı aç. $(-i)(7i)=-7i^2=7$ olduğundan bu terim reel kısma eklenir.
> 2. $$(2-i)(4+7i)=8+14i-4i+7=15+10i$$
> 3. Eşlenik, sayıyı reel eksene göre yansıtır. Dolayısıyla $15$ aynı kalır, $10i$ terimi $-10i$ olur.
> 4. Sonucu başka yoldan kontrol etmek için çarpanların eşleniklerini çarpabilirsin. $(2+i)(4-7i)=15-10i$ aynı sonucu verir.
> 
> **Cevap:** $15-10i$.

---

### S8. Karmaşık sayıların bölümünü a + bi biçimine getirme
_Sınava hazırlık seçkisi · 1. hafta · Reel ve kompleks sayılar · 8_  
Yurt dışı · Alıştırma · EN · [RMIT · Complex Numbers: Introduction Alıştırma 4, S1(c)](https://learninglab.rmit.edu.au/sites/default/files/01_complex_numbers_introduction.pdf#page=6)

$\frac{5+i}{2-7i}$ bölümünü $a+bi$ biçimine getir.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Paydada sanal terimi kaldırmak için payı ve paydayı $2+7i$ ile çarp. Bu sayı paydanın eşleniğidir ve işlem kesrin değerini korur.
> 2. $$(2-7i)(2+7i)=2^2+7^2=53$$
> 3. Payı açarken son çarpımı $7i^2=-7$ olarak yaz.
> 4. $$(5+i)(2+7i)=10+35i+2i+7i^2=3+37i$$
> 5. Son adımda iki terimi de aynı reel paydaya böl.
> 
> **Cevap:** $\frac3{53}+\frac{37}{53}i$.

---

### S9. İkinci bölgedeki karmaşık sayıyı kutupsal biçime çevirme
_Sınava hazırlık seçkisi · 1. hafta · Reel ve kompleks sayılar · 9_  
Yurt dışı · Alıştırma · EN · [RMIT · Complex Numbers: Polar Form Alıştırma 1, S1(b)](https://learninglab.rmit.edu.au/sites/default/files/02_complex_numbers_polar_form.pdf#page=4)

$z=-\sqrt3+i$ sayısını radyan cinsinden kutupsal biçime dönüştür.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Orijine uzaklığı bulmak için reel ve sanal katsayıların karelerini topla.
> 2. $$r=\sqrt{(-\sqrt3)^2+1^2}=2$$
> 3. Reel kısım negatif ve sanal kısım pozitif olduğu için açı ikinci bölgededir. Referans açı $\pi/6$’dır, çünkü karşı kenarın komşu kenara mutlak oranı $1/\sqrt3$’tür. Pozitif reel eksenden ölçülen açı $\pi-\pi/6=5\pi/6$ olur.
> 4. Kontrol etmek için $2\cos(5\pi/6)=-\sqrt3$ ve $2\sin(5\pi/6)=1$ değerlerini kullan.
> 
> **Cevap:** $2\big(\cos(5\pi/6)+i\sin(5\pi/6)\big)$.

---

### S10. Çift katlı payda kökü içeren rasyonel eşitsizlik
_Sınava hazırlık seçkisi · 1. hafta · Reel ve kompleks sayılar · 69_  
Yurt dışı · Ders örneği · EN · [Lamar · Algebra §2.13 (Rational Inequalities) Example 3](https://tutorial.math.lamar.edu/Classes/Alg/SolveRationalInequalities.aspx)

Reel sayılarda $\dfrac{x^2-16}{(x-1)^2}<0$ eşitsizliğinin çözüm kümesini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Önce tanım kümesini ayır: payda $x=1$’de sıfır olduğu için $x=1$ çözüme asla giremez. Payı iki kare farkıyla çarpanlarına ayır.
> 2. $$\frac{x^2-16}{(x-1)^2}=\frac{(x+4)(x-4)}{(x-1)^2}<0$$
> 3. İşaret tablosunun sınır noktaları $x=-4$, $x=1$ (çift katlı, payda kökü) ve $x=4$’tür. Her $x\ne 1$ için $(x-1)^2>0$ olduğundan kesrin işareti $x=1$ etrafında değişmez; işareti yalnızca $(x+4)(x-4)$ belirler.
> 4. Aralıklarda işaret kontrolü: $(-\infty,-4)$ üzerinde $+$, $(-4,1)$ üzerinde $-$, $(1,4)$ üzerinde $-$ ve $(4,\infty)$ üzerinde $+$ elde edilir.
> 5. Eşitsizlik kesin ($<0$) olduğu için pay kökleri $-4$ ve $4$ dışarıda kalır; $x=1$ ise payda sıfırlandığından mutlaka çıkarılmalıdır.
> 
> **Cevap:** $(-4,1)\cup(1,4)$.

## 🧩 Çözümlü örnekler (5)
### Ö1. İki koşulun kesişimi
|x−2| ≤ 3 ve 1/(x−1) tanımlı olacak şekilde x değerlerini bul.

> [!example]- Çözüm
> 1. Uzaklık eşitsizliğini −3 ≤ x−2 ≤ 3 biçiminde aç.
> 2. Her tarafa 2 ekleyerek −1 ≤ x ≤ 5 elde et.
> 3. Payda x−1 sıfır olamaz; x=1 değerini aralıktan çıkar.
> 4. −1 ve 5 eşitliğe izin verildiği için çözüme dâhildir.
> 
> **Sonuç:** [-1,1) ∪ (1,5]

### Ö2. Kompleks bölme
(3+2i)/(1−i) sayısını a+bi biçiminde yaz.

> [!example]- Çözüm
> 1. Paydanın eşleniği 1+i ile payı ve paydayı çarp.
> 2. Pay (3+2i)(1+i)=3+5i+2i²=1+5i olur.
> 3. Payda (1−i)(1+i)=1−i²=2 olur.
> 4. Reel ve sanal terimleri 2 ile ayrı ayrı böl.
> 
> **Sonuç:** 1/2 + (5/2)i

### Ö3. Rasyonel eşitsizlikte işaret tablosu
x(x−3)/(x+1) ≥ 0 eşitsizliğini çöz.
$$
\frac{x(x-3)}{x+1}\ge 0\quad(x\ne -1)\ \Longrightarrow\ x\in(-1,0]\cup[3,\infty)
$$

> [!example]- Çözüm
> 1. Pay kökleri x = 0 ve x = 3, payda kökü x = −1 olmak üzere kritik sayılar −1 < 0 < 3 sırasıyla tabloya yazılır.
> 2. x > 3 aralığında her üç çarpan pozitif olduğundan en sağ aralık (+) ile başlar; tüm kökler tek katlı olduğu için soldan sağa işaretler −, +, −, + biçiminde değişir.
> 3. ≥ 0 koşulu (+) aralıklar olan (−1,0] ve [3,∞) kümelerini seçer.
> 4. Paydayı sıfır yapan x = −1 daima açık parantez, pay kökleri 0 ve 3 ise ≥ nedeniyle köşeli parantez alır.
> 
> **Sonuç:** (−1,0] ∪ [3,∞)

### Ö4. Çift katlı köklü rasyonel eşitsizlik · _orta_
(x − 2)²(x + 3) / (x − 1) ≥ 0 eşitsizliğinin reel çözüm kümesini işaret tablosuyla bul.
$$
\frac{(x-2)^2(x+3)}{x-1}\ge 0\quad(x\ne 1)\ \Longrightarrow\ x\in(-\infty,-3]\cup(1,\infty)
$$

> [!example]- Çözüm
> 1. Pay kökleri x = −3 (tek katlı) ve x = 2 (çift katlı), payda kökü x = 1 (tek katlı, kesinlikle hariç) olarak belirlenir.
> 2. Kritik noktalar −3 < 1 < 2 sırasıyla sayı doğrusuna dizilir; en sağ aralık (2, ∞) baş katsayılar pozitif olduğundan (+) ile başlar.
> 3. Sağdan sola geçişte çift katlı x = 2 kökünde işaret değişmez (+ kalır); tek katlı x = 1 ve x = −3 köklerinde işaret değişir: sırasıyla (+), (−), (+), (+).
> 4. ≥ 0 koşulu (+) bölgeler olan (−∞, −3) ile (1, 2) ∪ (2, ∞) aralıklarını seçer. Pay kökleri x = −3 ve x = 2 ifadeyi 0 yaptığından dâhildir; böylece (1, 2) ∪ {2} ∪ (2, ∞) birleşerek (1, ∞) olur (eşitsizlik > 0 olsaydı x = 2 hariç bırakılırdı).
> 
> **Sonuç:** (−∞, −3] ∪ (1, ∞)

### Ö5. De Moivre teoremi ile yüksek kompleks kuvvet · _zor_
z = −√3 + i kompleks sayısı için z⁶ değerini kutupsal gösterim ve De Moivre teoremiyle hesapla.
$$
z=-\sqrt{3}+i=2\!\left(\cos\frac{5\pi}{6}+i\sin\frac{5\pi}{6}\right)\ \Longrightarrow\ z^6=2^6\bigl(\cos 5\pi+i\sin 5\pi\bigr)=-64
$$

> [!example]- Çözüm
> 1. Modülü hesapla: r = √((−√3)² + 1²) = √(3 + 1) = 2.
> 2. Argümanı bölgesiyle belirle: a = −√3 < 0 ve b = 1 > 0 olduğundan nokta II. bölgededir; cos θ = −√3/2 ve sin θ = 1/2 veren esas argüman θ = 5π/6 olur.
> 3. Kutupsal biçimde z = 2(cos(5π/6) + i sin(5π/6)) yaz ve De Moivre teoremini uygula: z⁶ = 2⁶[cos(6·5π/6) + i sin(6·5π/6)] = 64[cos(5π) + i sin(5π)].
> 4. 5π = 4π + π ≡ π (mod 2π) olduğundan cos(5π) = −1 ve sin(5π) = 0 yerleştirilir; sonuç z⁶ = −64 bulunur.
> 
> **Sonuç:** z⁶ = −64

## 📝 Test soruları (11)
### T1. x=−3 için √(x²) kaçtır? · _kolay_
A) −3  
B) 3  
C) 9  
D) Tanımsız

> [!success]- Cevap
> **B) 3** — √(x²)=|x| olduğundan sonuç 3’tür. Karekökün esas değeri negatif değildir.

### T2. i²⁷ kaçtır? · _kolay_
A) 1  
B) i  
C) −1  
D) −i

> [!success]- Cevap
> **D) −i** — i kuvvetleri dört adımda tekrar eder. 27’nin 4 ile bölümünden kalan 3 olduğundan i²⁷=i³=−i.

### T3. |x−1| < 2 eşitsizliğinin çözümü nedir? · _kolay_
A) (−1,3)  
B) [−1,3]  
C) (−∞,−1) ∪ (3,∞)  
D) (−2,2)

> [!success]- Cevap
> **A) (−1,3)** — −2 < x−1 < 2 eşitsizliğinin her tarafına 1 eklenir. Eşitsizlik sıkı olduğundan uçlar dışlanır.

### T4. (x−2)/(x+3) ≤ 0 eşitsizliğinin çözümü nedir? · _orta_
A) [−3,2]  
B) (−3,2]  
C) (−∞,−3) ∪ [2,∞)  
D) (−3,2)

> [!success]- Cevap
> **B) (−3,2]** — Kritik noktalar −3 (payda kökü, hariç) ve 2 (pay kökü, dâhil). İki kök arasında ifade ≤ 0 olur: (−3,2].

### T5. (x−1)²/(x−4) > 0 eşitsizliğinin çözümü hangisidir? · _zor_
A) (4,∞)  
B) (1,4) ∪ (4,∞)  
C) (−∞,1) ∪ (4,∞)  
D) [4,∞)

> [!success]- Cevap
> **A) (4,∞)** — Pay (x−1)² ≥ 0 olup x = 1’de sıfırdır, işaret değiştirmez. Kesrin kesin pozitif olması için payda x − 4 > 0 yani x > 4 olmalıdır.

### T6. |x + 3| ≥ 5 eşitsizliğinin reel çözüm kümesi hangisidir? · _kolay_
A) [−8, 2]  
B) (−∞, −8) ∪ (2, ∞)  
C) (−∞, −8] ∪ [2, ∞)  
D) (−∞, −2] ∪ [8, ∞)

> [!success]- Cevap
> **C) (−∞, −8] ∪ [2, ∞)** — |x + 3| ≥ 5 koşulu x + 3 ≤ −5 veya x + 3 ≥ 5 anlamına gelir. Buradan x ≤ −8 veya x ≥ 2 elde edilir; eşitlik olduğu için uç noktalar dâhildir: (−∞, −8] ∪ [2, ∞).

### T7. z = 6 − 8i kompleks sayısının modülü |z| ve eşleniği z̄ sırasıyla hangisidir? · _kolay_
A) 10 ve 6 + 8i  
B) 100 ve 6 + 8i  
C) 10 ve −6 − 8i  
D) 14 ve 6 + 8i

> [!success]- Cevap
> **A) 10 ve 6 + 8i** — |z| = √(6² + (−8)²) = √(36 + 64) = 10’dur. Eşlenik alınırken yalnız sanal kısmın işareti değişir: z̄ = 6 + 8i.

### T8. (x − 1)² / [(x + 2)(x − 4)] < 0 eşitsizliğinin çözüm kümesi hangisidir? · _orta_
A) (−2, 4)  
B) (−2, 1) ∪ (1, 4)  
C) [−2, 1) ∪ (1, 4]  
D) (−∞, −2) ∪ (4, ∞)

> [!success]- Cevap
> **B) (−2, 1) ∪ (1, 4)** — Payda (x + 2)(x − 4) yalnız (−2, 4) aralığında negatiftir. Pay (x − 1)² daima ≥ 0 olup x = 1’de 0 olur; eşitsizlik sıkı (< 0) olduğundan x = 1 dışlanır: (−2, 1) ∪ (1, 4).

### T9. z = −1 + √3 i kompleks sayısının modülü r ve [0, 2π) aralığındaki esas argümanı θ hangisidir? · _orta_
A) r = 2, θ = π/3  
B) r = 4, θ = 2π/3  
C) r = 2, θ = 5π/3  
D) r = 2, θ = 2π/3

> [!success]- Cevap
> **D) r = 2, θ = 2π/3** — r = √((−1)² + (√3)²) = 2’dir. (−1, √3) noktası II. bölgede olduğundan cos θ = −1/2 ve sin θ = √3/2 veren [0, 2π) açısı θ = 2π/3 olur.

### T10. (x + 1)²(x − 2) / [(x − 3)(x² + 1)] ≤ 0 eşitsizliğinin çözüm kümesi hangisidir? · _zor_
A) [2, 3)  
B) (−∞, −1] ∪ [2, 3)  
C) [−1, 2] ∪ (3, ∞)  
D) [2, 3) ∪ {−1}

> [!success]- Cevap
> **D) [2, 3) ∪ {−1}** — x² + 1 her x ∈ ℝ için pozitiftir. İşaret tablosunda kesir yalnız (2, 3) aralığında negatiftir; x = 3 payda kökü olduğundan hariç, x = 2 dâhildir. Çift katlı pay kökü x = −1 kesri tam 0 yaptığı için ≤ 0 şartını sağlar ve tek nokta olarak eklenir: [2, 3) ∪ {−1}.

### T11. De Moivre teoremi kullanılarak (−1 − i)⁶ kompleks sayısı aşağıdakilerden hangisine eşittir? · _zor_
A) 8i  
B) −8i  
C) −8  
D) 8 − 8i

> [!success]- Cevap
> **B) −8i** — z = −1 − i için r = √2 ve III. bölgede θ = 5π/4 olur. De Moivre teoremiyle z⁶ = (√2)⁶[cos(30π/4) + i sin(30π/4)] = 8[cos(3π/2) + i sin(3π/2)] = −8i bulunur.
