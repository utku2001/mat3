---
ders: MAT1
modul: "[[MAT1-07 Türev kuralları ve kapalı türev]]"
tags: [mat1, sorular]
---
# Türev kuralları ve kapalı türev · Sorular ve örnekler

> Modül: [[MAT1-07 Türev kuralları ve kapalı türev]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (11)
### S1. Parabolün teğeti ve normali, eğimin tanımdan bulunması
_Sınava hazırlık seçkisi · 6–7. hafta · Türev ve uygulamaları · 41_  
Türkiye · Ders örneği · [Ondokuz Mayıs · 11. hafta ders notu Örnek 4.7](https://avys.omu.edu.tr/storage/app/public/yoner/132937/11.Hafta.pdf)

$y=x^2$ parabolünün $(1,1)$ noktasındaki teğetini ve normalini bul. Teğet eğimini limit tanımından hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Teğet eğimi, sabit noktayla hareketli nokta arasındaki kiriş eğiminin limitidir. $h\ne0$ için
> 2. $$\frac{f(1+h)-f(1)}h=\frac{(1+h)^2-1}h=\frac{2h+h^2}h=2+h$$
> 3. $h\to0$ iken bu eğim $2$ olur. Teğet $(1,1)$’den geçtiği için nokta-eğim biçimi $y-1=2(x-1)$’dir.
> 4. Normal de aynı noktadan geçer ve teğete diktir. Sonlu, sıfırdan farklı iki dik doğrunun eğim çarpımı $-1$ olduğundan normal eğimi $-1/2$’dir.
> 5. $$y-1=-\tfrac12(x-1)$$
> 
> **Cevap:** Teğet $y=2x-1$. Normal $y=-\frac12x+\frac32$.

---

### S2. Kapalı eğrinin verilen noktadaki teğeti
_Sınava hazırlık seçkisi · 6–7. hafta · Türev ve uygulamaları · 42_  
Türkiye · Çıkmış vize · [TOBB ETÜ · MAT101, 2013–14 Güz 1. vize 4](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1.pdf#page=2)

$x^2+2xy-y^2+x=1$ eğrisinin $(2,-1)$ noktasındaki teğet denklemini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Önce noktayı doğrula. Sol taraf $4-4-1+2=1$ çıkar. Eğri $y$’yi açık biçimde vermediği için $y=y(x)$ kabul edip her iki tarafı $x$’e göre türevle.
> 2. $$2x+2(y+xy')-2yy'+1=0$$
> 3. $2xy$ için çarpım kuralı, $y^2$ için zincir kuralı kullanıldı. $y'$ terimlerini bir tarafa topla.
> 4. $$(2x-2y)y'=-(2x+2y+1)$$
> 5. $(2,-1)$ noktasında katsayı $6$, sağ taraf $-3$ olur. Teğetin eğimi $-1/2$’dir. Nokta-eğim denkleminde verilen noktayı kullan.
> 
> **Cevap:** $y+1=-\frac12(x-2)$, yani $y=-\frac x2$.

---

### S3. Trigonometrik bileşkede zincir ve bölüm kuralları
_Sınava hazırlık seçkisi · 6–7. hafta · Türev ve uygulamaları · 43_  
Türkiye · Çıkmış vize · EN · [ODTÜ · MATH119, 2005–06 Güz 1. vize 3(b)](https://users.metu.edu.tr/muhid/Calculus-First%20Term/Math%20119%202005-2006%20Fall%20MidTerm1.pdf)

$\tan\left(\frac{\cos x}{x}\right)$ ifadesinin türevini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Dış fonksiyon $\tan u$, iç fonksiyon $u(x)=\cos x/x$’tir. Zincir kuralıyla dış türev $\sec^2(u)$, iç türevle çarpılır.
> 2. İç fonksiyonda payın türevi $-\sin x$, paydanın türevi $1$’dir. Bölüm kuralında ilk çarpım payın türeviyle başlar.
> 3. $$u'(x)=\frac{x(-\sin x)-(\cos x)\cdot1}{x^2}$$
> 4. İç türevi yerine koyunca
> 5. $$\frac{d}{dx}\tan\left(\frac{\cos x}{x}\right)=-\sec^2\left(\frac{\cos x}{x}\right)\frac{x\sin x+\cos x}{x^2}$$
> 6. Formül $x\ne0$ ve $\cos(\cos x/x)\ne0$ olan noktalarda geçerlidir. İkinci koşul dıştaki tanjantın tanımlı olmasını sağlar.
> 
> **Cevap:** $-\dfrac{x\sin x+\cos x}{x^2}\sec^2\!\left(\dfrac{\cos x}{x}\right)$.

---

### S4. Karekökü lineerleştirme veya diferansiyelle yaklaşık hesaplama
_Sınava hazırlık seçkisi · 6–7. hafta · Türev ve uygulamaları · 44_  
Türkiye · Çıkmış sınav · [TOBB ETÜ · MAT101, 2014–15 Güz ara sınavı 2(a)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1415guz/vize_cozum.pdf#page=2)

$\sqrt{9{,}2}$ değerini lineerleştirme veya diferansiyel yardımıyla yaklaşık hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $f(x)=\sqrt x$ ve $a=9$ seç. $9$, hedefe yakın bir tam karedir. Hem $f(9)=3$ hem de $f'(9)=1/(2\sqrt9)=1/6$ kolayca hesaplanır.
> 2. $$L(x)=f(9)+f'(9)(x-9)=3+\frac{x-9}{6}$$
> 3. Girdideki değişim $9{,}2-9=0{,}2$’dir. Teğet yaklaşımı çıktının yaklaşık $0{,}2/6$ artacağını söyler.
> 4. $$L(9{,}2)=3+\frac{0{,}2}{6}=3+\frac1{30}=\frac{91}{30}$$
> 5. Bu değerin biraz büyük olduğunu cebirle kontrol edebiliriz. $(91/30)^2=9{,}2+1/900$ olduğu için pozitif $91/30$, gerçek karekökten biraz büyüktür.
> 
> **Cevap:** $\sqrt{9{,}2}\approx 3{,}0333$.

---

### S5. Bölüm kuralıyla türev ve azalan aralıkları belirleme
_Sınava hazırlık seçkisi · 6–7. hafta · Türev ve uygulamaları · 45_  
Türkiye · Çıkmış sınav · [TOBB ETÜ · MAT101, 2014–15 Güz ara sınavı 4(b)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1415guz/vize_cozum.pdf#page=4)

$f(x)=\frac{x}{x^2-4}$ fonksiyonunun birinci türevini ve artan-azalan aralıklarını bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Önce tanım kümesini ayır. Payda $x=\pm2$’de sıfır olduğu için bu iki değer grafiği üç ayrı aralığa böler.
> 2. $$f'(x)=\frac{(x^2-4)\cdot1-x(2x)}{(x^2-4)^2}=\frac{-x^2-4}{(x^2-4)^2}$$
> 3. Pay her zaman negatiftir. Payda, tanım kümesindeki her noktada pozitif bir karedir. Demek ki türev her üç aralıkta da negatiftir.
> 4. Aralıkları ayrı ayrı yazmak önemlidir. Örneğin $f(-3)=-3/5$ ve $f(-1)=1/3$ olduğundan tanımsız noktanın iki yanına geçince azalanlık tüm birleşime taşınmaz.
> 
> **Cevap:** $f'(x)=-\dfrac{x^2+4}{(x^2-4)^2}$. Fonksiyon $(-\infty,-2)$, $(-2,2)$ ve $(2,\infty)$ aralıklarının her birinde azalır.

---

### S6. Köklü fonksiyonun türevini limit tanımından bulma
_Sınava hazırlık seçkisi · 6–7. hafta · Türev ve uygulamaları · 46_  
Yurt dışı · Çıkmış vize · EN · [Waterloo · MATH137, 2012 Güz vizesi 5(a)](https://www.math.uwaterloo.ca/~snew/MATH137/Tests/Test.pdf#page=6)

$x>0$ için $f(x)=1/\sqrt{x}$ fonksiyonunun türevini limit tanımıyla bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Sabit bir $x>0$ seç. Yeterince küçük $h$ için $x+h>0$ kalır. Fark bölümünü ortak paydada yaz.
> 2. $$\frac{f(x+h)-f(x)}h=\frac{\sqrt{x}-\sqrt{x+h}}{h\sqrt{x+h}\sqrt{x}}$$
> 3. Paydaki kök farkını eşlenikle çarpınca $x-(x+h)=-h$ olur. $h\ne0$ olduğu için bu çarpan sadeleşir.
> 4. $$-\frac1{\sqrt{x+h}\sqrt{x}\big(\sqrt{x}+\sqrt{x+h}\big)}$$
> 5. $h\to0$ iken köklerin her biri $\sqrt{x}$’e gider. Son payda $x\cdot2\sqrt{x}=2x^{3/2}$ olur. Sonucu kuvvet kuralıyla da kontrol edebilirsin.
> 
> **Cevap:** $f'(x)=-\frac1{2x^{3/2}}$.

---

### S7. Kapalı verilen eğrinin bir noktadaki teğeti
_Sınava hazırlık seçkisi · 6–7. hafta · Türev ve uygulamaları · 47_  
Yurt dışı · Yayımlanan sınav · EN · [MIT OCW · 18.01SC, 2010 Güz Exam 1 2](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/887263248c3f66128de1205f06993524_MIT18_01SCF10_exam1.pdf#page=2)

$x^{2/3}+y^{2/3}=4$ eğrisinin $(-\sqrt{27},1)$ noktasındaki teğetini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Negatif $x$ için $x^{2/3}=(\sqrt[3]{x})^2$ anlamındadır. $(-\sqrt{27})^{2/3}=3$ ve $1^{2/3}=1$ olduğundan nokta eğri üzerindedir.
> 2. $$\frac23x^{-1/3}+\frac23y^{-1/3}y'=0$$
> 3. İkinci terimde $y$ bir $x$ fonksiyonu olduğundan zincir kuralıyla $y'$ gelir. İki koordinat da sıfırdan farklı olduğu için bu türev ifadeleri noktada tanımlıdır.
> 4. $$y'=-\frac{x^{-1/3}}{y^{-1/3}},\qquad y'(-\sqrt{27})=\frac1{\sqrt3}$$
> 5. Çünkü $-\sqrt{27}=-(\sqrt3)^3$ ve küpkökü $-\sqrt3$’tür. Son olarak noktayı ve eğimi doğru denklemine koy.
> 
> **Cevap:** $y-1=\frac1{\sqrt3}(x+\sqrt{27})$, yani $y=\frac{x}{\sqrt3}+4$.

---

### S8. Trigonometrik bileşkenin dördüncü türevi
_Sınava hazırlık seçkisi · 6–7. hafta · Türev ve uygulamaları · 48_  
Yurt dışı · Alıştırma · EN · [Lamar · Higher Order Derivatives 4](https://tutorial.math.lamar.edu/problems/calci/HigherOrderDerivatives.aspx)

$f(w)=7\sin(w/3)+\cos(1-2w)$ fonksiyonunun dördüncü türevini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Her türevde ilk terimin içinden $1/3$, ikinci terimin içinden $-2$ çarpanı gelir. İlk adımda kosinüsün kendi eksi işareti, iç türevin eksi işaretiyle birleşip artı verir.
> 2. $$f'(w)=\tfrac73\cos(w/3)+2\sin(1-2w)$$
> 3. $$f''(w)=-\tfrac79\sin(w/3)-4\cos(1-2w)$$
> 4. $$f'''(w)=-\tfrac7{27}\cos(w/3)-8\sin(1-2w)$$
> 5. Son adımda ilk kosinüs türevinde iki eksi işaret birbirini götürür. İkinci terimdeki $-8$, iç türev $-2$ ile çarpılıp $16$ olur. Dört türev sonunda sinüs ve kosinüs türleri başlangıçtaki hâllerine döner.
> 
> **Cevap:** $f^{(4)}(w)=\frac7{81}\sin(w/3)+16\cos(1-2w)$.

---

### S9. Polinom için diferansiyel dy ile gerçek değişim Δy’yi karşılaştırma
_Sınava hazırlık seçkisi · 6–7. hafta · Türev ve uygulamaları · 49_  
Yurt dışı · Alıştırma · EN · [Lamar · Differentials 5](https://tutorial.math.lamar.edu/problems/calci/Differentials.aspx)

$y=x^5-2x^3+7x$ için $x$ değeri $6$’dan $5{,}9$’a düşerken $dy$ ve $\Delta y$ değerlerini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $\Delta x=5{,}9-6=-0{,}1$. Gerçek değişim, yeni çıktıdan eski çıktıyı çıkararak bulunur.
> 2. $$f(6)=7776-432+42=7386$$
> 3. $$f(5{,}9)=7149{,}24299-410{,}758+41{,}3=6779{,}78499$$
> 4. Dolayısıyla $\Delta y=6779{,}78499-7386=-606{,}21501$. Diferansiyel için türevi başlangıç noktası $6$’da değerlendir ve $dx=\Delta x$ al.
> 5. $$f'(6)=5\cdot6^4-6\cdot6^2+7=6271,\qquad dy=6271(-0{,}1)=-627{,}1$$
> 6. Teğet yaklaşımı değişimin büyüklüğünü yaklaşık $20{,}885$ fazla tahmin eder. Bu fark, aralık boyunca eğimin değişmesinden gelir. $dy$ yalnız başlangıç eğimini kullanır.
> 
> **Cevap:** $\Delta y=-606{,}21501$ ve $dy=-627{,}1$.

---

### S10. Türevin grafiğinden artan ve azalan aralıkları okuma
_Sınava hazırlık seçkisi · 6–7. hafta · Türev ve uygulamaları · 50_  
Yurt dışı · Alıştırma · EN · [Lamar · The Shape of a Graph, Part I 3](https://tutorial.math.lamar.edu/problems/calci/ShapeofGraphPtI.aspx)

Verilen $f'$ grafiğinden $f$’nin artan ve azalan olduğu aralıkları belirle.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Grafikteki yükseklikler $f$’nin eğimlerini verir. Bu yüzden eğrinin çizimde yukarı ya da aşağı gidişini değil, yatay eksenin hangi tarafında olduğunu oku.
> 2. Grafik ekseni $-7$ ve $5$’te keser. $-2$’de eksene dokunur, fakat işaret değiştirmez. Böylece $f'>0$ aralıkları $(-7,-2)$ ve $(-2,5)$’tir. $f'<0$ aralıkları $(-\infty,-7)$ ve $(5,\infty)$’dir.
> 3. $f$ iki pozitif türev aralığında da artar. Birleşim noktasındaki tek sıfır, artanlığı bozmaz. $f$ türevlenebilir olduğu için $-2$’de süreklidir. $-2$’nin solundaki değerler $f(-2)$’den küçük, sağındaki değerler büyüktür. Bu nedenle $f$ bütün $(-7,5)$ boyunca kesin artandır.
> 
> **Cevap:** Artan bölge $(-7,5)$. Azalan bölgeler $(-\infty,-7)$ ve $(5,\infty)$.

---

### S11. Düşey teğet ve türevsiz büküm noktası içeren f(x) = x − 3x¹/³ analizi
_Sınava hazırlık seçkisi · 6–7. hafta · Türev ve uygulamaları · 76_  
Yurt dışı · Yayımlanan sınav · EN · [MIT OCW · 18.01SC, 2010 Güz Exam 2 Problem 3](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/exam-2/)

$f(x)=x-3x^{1/3}$ fonksiyonunun artan–azalan aralıklarını, yerel ekstremumlarını, konkavlık yapısını, büküm noktasını ve $x=0$’daki teğet davranışını incele.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Tek dereceli kök tüm reel sayılarda tanımlı olduğundan $D_f=\mathbb R$’dir ve $f(-x)=-f(x)$ (tek fonksiyon). Birinci türevi $x\ne 0$ için tek kesir biçiminde yaz.
> 2. $$f'(x)=1-x^{-2/3}=\frac{x^{2/3}-1}{x^{2/3}}$$
> 3. Kritik noktalar: $f'(x)=0\iff x^{2/3}=1\iff x=\pm 1$ ve $f'(x)$ tanımsız $\iff x=0$ ($f(0)=0$ tanımlı!). $\lim_{x\to 0}f'(x)=-\infty$ olduğundan $(0,0)$ noktasında düşey teğet vardır.
> 4. Her $x\ne 0$ için $x^{2/3}>0$ olduğundan işareti $x^{2/3}-1$ belirler: $(-\infty,-1)$ ve $(1,\infty)$ üzerinde $f'>0$ (artan); $(-1,0)$ ve $(0,1)$ üzerinde $f'<0$ (azalan). $f$ sıfırda sürekli olduğundan $(-1,1)$ boyunca kesin azalandır.
> 5. Birinci türev testiyle $x=-1$’de ($+\to -$) yerel maksimum $(-1,f(-1))=(-1,2)$, $x=1$’de ($-\to +$) yerel minimum $(1,f(1))=(1,-2)$ bulunur. $x=0$’da işaret değişmediğinden ekstremum yoktur.
> 6. İkinci türevi $x\ne 0$ için hesapla: $f''(x)=\frac{2}{3}x^{-5/3}=\frac{2}{3x^{5/3}}$. $x<0$ iken $f''(x)<0$ (aşağı konkav), $x>0$ iken $f''(x)>0$ (yukarı konkav) olduğundan sürekli birleşim noktası $(0,0)$ düşey teğetli bir büküm noktasıdır.
> 
> **Cevap:** Artan $(-\infty,-1)\cup(1,\infty)$, azalan $(-1,1)$; yerel maksimum $(-1,2)$, yerel minimum $(1,-2)$; aşağı konkav $(-\infty,0)$, yukarı konkav $(0,\infty)$; $(0,0)$ noktasında düşey teğet ve büküm noktası vardır.

## 🧩 Çözümlü örnekler (5)
### Ö1. Çarpım içinde zincir
y=x²sin(3x) fonksiyonunun türevini bul.

> [!example]- Çözüm
> 1. u=x², v=sin(3x) seç; u′=2x.
> 2. Zincir kuralıyla v′=3cos(3x).
> 3. Çarpım kuralı u′v+uv′ uygula.
> 4. İki terimin farklı kaynaklardan geldiğini kontrol et; birini atlama.
> 
> **Sonuç:** y′=2x sin(3x)+3x² cos(3x)

### Ö2. Kapalı eğrinin teğeti
x²+xy+y²=7 eğrisinin (1,2) noktasındaki teğetini bul.

> [!example]- Çözüm
> 1. Noktayı doğrula: 1+2+4=7.
> 2. Türev al: 2x+y+xy′+2yy′=0.
> 3. y′(x+2y)=−(2x+y); (1,2)’de y′=−4/5.
> 4. Nokta-eğim denklemine yerleştir: y−2=−(4/5)(x−1).
> 
> **Sonuç:** y−2=−(4/5)(x−1)

### Ö3. Zincir ve çarpım aynı ifadede
f(x)=(1+x²)³ cos(2x) fonksiyonunun türevini bul.

> [!example]- Çözüm
> 1. İlk çarpanın dış türevi 3(1+x²)². İç türev 2x ile çarpınca 6x(1+x²)² olur.
> 2. cos(2x) türevi −2 sin(2x) olur. İç türevden 2 gelir.
> 3. Çarpım kuralında ilk türevi cos(2x) ile, ikinci türevi (1+x²)³ ile çarp ve topla.
> 
> **Sonuç:** f′(x)=6x(1+x²)² cos(2x)−2(1+x²)³ sin(2x)

### Ö4. Üç katmanlı trigonometrik zincir kuralı · _orta_
y = √(1 + sin²(3x)) fonksiyonunun türevini her katmanı açıkça ayırarak hesapla.
$$
y'=\frac{2\sin(3x)\cdot\cos(3x)\cdot 3}{2\sqrt{1+\sin^2(3x)}}=\frac{3\sin(3x)\cos(3x)}{\sqrt{1+\sin^2(3x)}}=\frac{3\sin(6x)}{2\sqrt{1+\sin^2(3x)}}
$$

> [!example]- Çözüm
> 1. Dış katman kareköktür: u = 1 + sin²(3x) seçildiğinde y′ = u′ / (2√(1 + sin²(3x))) olur (kök içi ≥ 1 > 0 olduğundan tüm ℝ’de tanımlıdır).
> 2. Orta katmanda (sin²(3x))′ = 2 sin(3x)·(sin(3x))′ uygulanır.
> 3. En iç katmanda (sin(3x))′ = 3 cos(3x) elde edilir; dolayısıyla u′ = 6 sin(3x) cos(3x) = 3 sin(6x) olur.
> 4. 2 çarpanı sadeleştirildiğinde y′ = [3 sin(3x) cos(3x)] / √(1 + sin²(3x)) = [3 sin(6x)] / [2√(1 + sin²(3x))] bulunur.
> 
> **Sonuç:** y′ = [3 sin(3x) cos(3x)] / √(1 + sin²(3x))

### Ö5. Kapalı eğride birinci ve ikinci türev: x² − xy + y² = 3 · _zor_
x² − xy + y² = 3 kapalı eğrisinin (1, 2) noktasındaki y′ ve y″ değerlerini hesapla.
$$
2x-y+(2y-x)y'=0\ \Longrightarrow\ y'(1,2)=0;\qquad 2-2y'+2(y')^2+(2y-x)y''=0\ \Longrightarrow\ y''(1,2)=-\frac23
$$

> [!example]- Çözüm
> 1. Noktayı doğrula: 1² − 1·2 + 2² = 3 olduğundan (1, 2) eğri üzerindedir.
> 2. x’e göre ilk kapalı türevi al: 2x − (y + xy′) + 2yy′ = 0 ⇒ 2x − y + (2y − x)y′ = 0.
> 3. (1, 2) noktası yerleştirildiğinde 2 − 2 + 3y′ = 0 ⇒ y′(1, 2) = 0 (yatay teğet) bulunur.
> 4. 2x − y + (2y − x)y′ = 0 denklemini x’e göre bir kez daha türevle: 2 − y′ + (2y′ − 1)y′ + (2y − x)y″ = 0 ⇒ 2 − 2y′ + 2(y′)² + (2y − x)y″ = 0.
> 5. x = 1, y = 2, y′ = 0 değerlerini yerleştir: 2 + 3y″ = 0 ⇒ y″(1, 2) = −2/3 elde edilir.
> 
> **Sonuç:** y′(1, 2) = 0 ve y″(1, 2) = −2/3

## 📝 Test soruları (10)
### T1. ((x²+1)³)′ hangisidir? · _kolay_
A) 3(x²+1)²  
B) 6x(x²+1)²  
C) 6x(x²+1)³  
D) (2x)³

> [!success]- Cevap
> **B) 6x(x²+1)²** — Dış kuvvetten 3(x²+1)², iç türevden 2x gelir; çarpımları 6x(x²+1)².

### T2. x≠1 için (x/(x−1))′ nedir? · _orta_
A) 1  
B) 1/(x−1)²  
C) −1/(x−1)²  
D) x/(x−1)²

> [!success]- Cevap
> **C) −1/(x−1)²** — Pay (x−1)·1−x·1=−1, payda (x−1)² olur.

### T3. x²+y²=25 eğrisinin (3,4) noktasında y′ kaçtır? · _orta_
A) −3/4  
B) 3/4  
C) −4/3  
D) 0

> [!success]- Cevap
> **A) −3/4** — 2x+2yy′=0 denkleminden y′=−x/y. y=4 sıfır olmadığından bölme geçerlidir.

### T4. y, x’e bağlıysa (yy′)′ hangisidir? · _zor_
A) yy″  
B) (y′)²+yy″  
C) 2yy′  
D) y′y″

> [!success]- Cevap
> **B) (y′)²+yy″** — Çarpım kuralı ilk çarpanı türevleyince (y′)², ikinci çarpanı türevleyince yy″ verir.

### T5. f(x) = x³ cos x fonksiyonunun türevi f′(x) hangisidir? · _kolay_
A) −3x² sin x  
B) 3x² cos x + x³ sin x  
C) 3x² cos x − x³ sin x  
D) 3x² sin x − x³ cos x

> [!success]- Cevap
> **C) 3x² cos x − x³ sin x** — Çarpım kuralıyla (x³)′ cos x + x³ (cos x)′ = 3x² cos x − x³ sin x bulunur.

### T6. f(x) = sin(2x) fonksiyonunun üçüncü türevi f‴(x) hangisidir? · _kolay_
A) −8 cos(2x)  
B) 8 cos(2x)  
C) −8 sin(2x)  
D) −2 cos(2x)

> [!success]- Cevap
> **A) −8 cos(2x)** — Sırasıyla f′(x) = 2 cos(2x), f″(x) = −4 sin(2x) ve f‴(x) = −8 cos(2x) elde edilir; her adımda zincir kuralından 2 çarpanı gelir.

### T7. f(x) = tan(3x) / x (x ≠ 0, cos(3x) ≠ 0) fonksiyonunun türevi hangisidir? · _orta_
A) 3 sec²(3x)  
B) [x sec²(3x) − tan(3x)] / x²  
C) [tan(3x) − 3x sec²(3x)] / x²  
D) [3x sec²(3x) − tan(3x)] / x²

> [!success]- Cevap
> **D) [3x sec²(3x) − tan(3x)] / x²** — Bölüm kuralında payın türevi (tan(3x))′ = 3 sec²(3x), paydanın türevi 1’dir. Dolayısıyla f′(x) = [3x sec²(3x) − tan(3x)] / x² olur.

### T8. sin(xy) = x + y eğrisinin (0, 0) noktasındaki teğet eğimi y′(0) kaçtır? · _orta_
A) 0  
B) −1  
C) 1  
D) Tanımsız

> [!success]- Cevap
> **B) −1** — Her iki tarafın x’e göre türevi cos(xy)·(y + xy′) = 1 + y′ verir. (0, 0) noktası yerleştirildiğinde cos(0)·0 = 1 + y′ ⇒ y′ = −1 bulunur.

### T9. x³ + y³ = 9 eğrisinin (1, 2) noktasındaki ikinci türevi y″ kaçtır? · _zor_
A) −1/4  
B) −9/16  
C) −7/16  
D) 9/16

> [!success]- Cevap
> **B) −9/16** — x² + y²y′ = 0 denkleminden (1, 2)’de y′ = −1/4 bulunur. Denklem tekrar türevlenince 2x + 2y(y′)² + y²y″ = 0 çıkar; değerler konulduğunda 2 + 4·(1/16) + 4y″ = 0 ⇒ y″ = −9/16 elde edilir.

### T10. f(2) = 3, f′(2) = −4, g(1) = 2, g′(1) = 5 ve h(x) = [f(g(x))]² olduğuna göre h′(1) kaçtır? · _zor_
A) −60  
B) −24  
C) 120  
D) −120

> [!success]- Cevap
> **D) −120** — Üç katmanlı zincir kuralıyla h′(x) = 2 f(g(x)) · f′(g(x)) · g′(x) yazılır. x = 1 için h′(1) = 2·f(2)·f′(2)·g′(1) = 2·3·(−4)·5 = −120 bulunur.
