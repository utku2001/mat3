---
ders: MAT1
modul: "[[MAT1-04 Limit – yaklaşma ve yöntem seçimi]]"
tags: [mat1, sorular]
---
# Limit: yaklaşma ve yöntem seçimi · Sorular ve örnekler

> Modül: [[MAT1-04 Limit – yaklaşma ve yöntem seçimi]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (12)
### S1. Köklü ifadenin sonsuzdaki limiti
_Sınava hazırlık seçkisi · 5. hafta · Limit · 24_  
Türkiye · Çıkmış vize · [TOBB ETÜ · MAT101, 2013–14 Güz 1. vize 5(a)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1.pdf#page=3)

L’Hôpital kullanmadan $\displaystyle\lim_{x\to+\infty}\frac{6x+3}{\sqrt{x^2+10x}+2x}$ limitini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Pay ve paydanın başat terimleri $x$ mertebesindedir. $x$ pozitif yönde sonsuza gittiği için yeterince büyük $x$ için $\sqrt{x^2}=x$ kullanabiliriz.
> 2. $$\sqrt{x^2+10x}=x\sqrt{1+10/x}$$
> 3. Şimdi tüm pay ve paydayı $x$ ile böl. Kökün dışındaki $2x$ de $2$’ye dönüşür.
> 4. $$\frac{6x+3}{\sqrt{x^2+10x}+2x}=\frac{6+3/x}{\sqrt{1+10/x}+2}$$
> 5. $3/x$ ve $10/x$ sıfıra gider. Payda $1+2=3$’e yaklaştığı için limitte bölme yapılabilir. Negatif sonsuzda $\sqrt{x^2}=|x|$ olduğu için aynı işaret adımını doğrudan uygulayamazdık.
> 
> **Cevap:** $2$.

---

### S2. Mutlak değerli ifadede sağ ve sol limit
_Sınava hazırlık seçkisi · 5. hafta · Limit · 25_  
Türkiye · Çıkmış vize · [TOBB ETÜ · MAT101, 2013–14 Güz 1. vize 5(b)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1.pdf#page=3)

$\displaystyle\lim_{x\to1}\left(\frac1{x-1}-\frac1{|x-1|}\right)$ için sağ ve sol limitleri karşılaştır.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Sağdan yaklaşımda $x>1$ olduğundan $|x-1|=x-1$. İki kesir eşit ve fark her zaman sıfırdır.
> 2. $$\lim_{x\to1^+}\left(\frac1{x-1}-\frac1{|x-1|}\right)=0$$
> 3. Soldan yaklaşımda $|x-1|=-(x-1)$ olduğundan ikinci kesir $-1/(x-1)$ olur. Önündeki çıkarma işaretiyle iki aynı terim toplanır.
> 4. $$\lim_{x\to1^-}\frac2{x-1}=-\infty$$
> 5. Payda soldan sıfıra negatif değerlerle yaklaştığı için bölüm sınırsız şekilde azalır. Tek taraflı davranışlar farklıdır.
> 
> **Cevap:** Sağ limit $0$, sol limit $-\infty$. İki taraflı limit yoktur.

---

### S3. Eşlenik ve trigonometrik limitin birlikte kullanımı
_Sınava hazırlık seçkisi · 5. hafta · Limit · 26_  
Türkiye · Çıkmış vize · [TOBB ETÜ · MAT101, 2013–14 Güz 1. vize 5(c)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1.pdf#page=3)

L’Hôpital kullanmadan $\displaystyle\lim_{x\to0}\frac{\sqrt{4+x^2}-\sqrt{4-x^2}}{x\sin x}$ limitini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Doğrudan yerine koyma $0/0$ verir. Paydaki iki kökün farkını yok etmek için kesri köklerin toplamıyla genişlet.
> 2. $$\big(\sqrt{4+x^2}-\sqrt{4-x^2}\big)\big(\sqrt{4+x^2}+\sqrt{4-x^2}\big)=2x^2$$
> 3. Sıfırın yakınında $x\ne0$ iken bir $x$ sadeleşir. Kalan ifadeyi iki çarpana ayır.
> 4. $$\frac{2}{\sqrt{4+x^2}+\sqrt{4-x^2}}\cdot\frac{x}{\sin x}$$
> 5. İlk çarpan $2/(2+2)=1/2$’ye gider. Açı radyan cinsindeyken $\sin x/x\to1$ olduğundan ikinci çarpan $1$’e gider.
> 
> **Cevap:** $\frac12$.

---

### S4. Doğrusal ifadenin limitini ε–δ ile kanıtlama
_Sınava hazırlık seçkisi · 5. hafta · Limit · 27_  
Türkiye · Çıkmış vize · EN · [ODTÜ · MATH119, 2005–06 Güz 1. vize 1(d)](https://users.metu.edu.tr/muhid/Calculus-First%20Term/Math%20119%202005-2006%20Fall%20MidTerm1.pdf)

$f(x)=x/2$ ($x\ne1$) ve $f(1)=1$ olsun. $\lim_{x\to0}f(x)=0$ eşitliğini $\varepsilon$–$\delta$ tanımıyla kanıtla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Verilen her $\varepsilon>0$ için $0<|x|<\delta$ koşulundan $|f(x)|<\varepsilon$ sonucunu çıkarmalıyız. $x=1$’deki özel değeri dışarıda tutmak için $\delta\le1$ seç.
> 2. $$|f(x)-0|=\frac{|x|}{2}<\frac{\delta}{2}$$
> 3. Sağ tarafın en fazla $\varepsilon$ olması için $\delta\le 2\varepsilon$ yeterlidir. İki ihtiyacı birleştirerek $\delta=\min(1,2\varepsilon)$ seç.
> 4. Artık $0<|x|<\delta$ için $x\ne1$ ve $|f(x)|<\delta/2\le\varepsilon$ sağlanır. Bu, tanımdaki istenen koşuldur.
> 
> **Cevap:** $\delta=\min(1,2\varepsilon)$ seçimiyle limit $0$.

---

### S5. Köklü ifadede eşlenikle limit hesaplama
_Sınava hazırlık seçkisi · 5. hafta · Limit · 28_  
Yurt dışı · Çıkmış vize · EN · [Waterloo · MATH137, 2012 Güz vizesi 3(a)](https://www.math.uwaterloo.ca/~snew/MATH137/Tests/Test.pdf#page=4)

$\displaystyle\lim_{x\to1}\frac{\sqrt{3x+1}-2}{x-1}$ limitini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $x=1$ yazınca pay ve payda birlikte sıfır olur. Kökün eşleniğiyle genişletirsek paydaki fark karelerin farkına dönüşür.
> 2. $$\frac{\sqrt{3x+1}-2}{x-1}=\frac{3x+1-4}{(x-1)(\sqrt{3x+1}+2)}$$
> 3. Pay $3(x-1)$’dir. Limitte $x$ hedefe yaklaşır ve $x\ne1$ olduğu için $x-1$ çarpanı sadeleşebilir.
> 4. $$\frac{3}{\sqrt{3x+1}+2}\longrightarrow\frac{3}{2+2}$$
> 5. Sadeleşmiş ifadenin paydası hedefte sıfır olmadığı için son yerine koyma geçerlidir.
> 
> **Cevap:** $\frac34$.

---

### S6. Mutlak değer içeren bir ifadede soldan limit
_Sınava hazırlık seçkisi · 5. hafta · Limit · 29_  
Yurt dışı · Çıkmış vize · EN · [Waterloo · MATH137, 2012 Güz vizesi 3(b)](https://www.math.uwaterloo.ca/~snew/MATH137/Tests/Test.pdf#page=4)

$\displaystyle\lim_{x\to2^-}\frac{|x^2-3x+2|}{x-2}$ değerini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Mutlak değerin içini $(x-1)(x-2)$ olarak çarpanlarına ayır. $x$ soldan $2$’ye yaklaşırken $1<x<2$ alabiliriz. Bu aralıkta $x-1>0$ ve $x-2<0$ olduğu için çarpım negatiftir.
> 2. $$|(x-1)(x-2)|=-(x-1)(x-2)$$
> 3. $x\ne2$ için bölme ve sadeleştirme yapılabilir.
> 4. $$\frac{-(x-1)(x-2)}{x-2}=-(x-1)\longrightarrow-1$$
> 5. Mutlak değer payı pozitif yapar. Payda solda negatif kaldığı için sonucun negatif çıkması tutarlıdır.
> 
> **Cevap:** $-1$.

---

### S7. Polinomun limitini ε–δ ile kanıtlama
_Sınava hazırlık seçkisi · 5. hafta · Limit · 30_  
Yurt dışı · Çıkmış vize · EN · [Waterloo · MATH137, 2012 Güz vizesi 4(a)](https://www.math.uwaterloo.ca/~snew/MATH137/Tests/Test.pdf#page=5)

$\displaystyle\lim_{x\to2}(x^2-x-3)=-1$ olduğunu $\varepsilon$–$\delta$ tanımıyla göster.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Hedeften sapmayı çarpanlarına ayır. Bu adım $|x-2|$’yi açıkça ortaya çıkarır.
> 2. $$|(x^2-x-3)-(-1)|=|x^2-x-2|=|x-2||x+1|$$
> 3. $|x-2|<1$ seçersek $1<x<3$ ve $|x+1|<4$ olur. Böylece sapma $4|x-2|$ ile üstten sınırlanır.
> 4. Her $\varepsilon>0$ için $\delta=\min(1,\varepsilon/4)$ al. $0<|x-2|<\delta$ ise
> 5. $$|x-2||x+1|<4|x-2|<4\delta\le\varepsilon$$
> 6. İlk kısıtlama değişken çarpanı kontrol eder, ikinci kısıtlama istenen hata payını sağlar.
> 
> **Cevap:** $\delta=\min(1,\varepsilon/4)$ ile limit $-1$.

---

### S8. Rasyonel ifadede sağdan sonsuz limit
_Sınava hazırlık seçkisi · 5. hafta · Limit · 31_  
Yurt dışı · Çıkmış vize · EN · [Washington · MATH124, 2012 Güz 1. vize A 1(b)](https://sites.math.washington.edu/~conroy/m124-general/exams/aut2012/mt01a-math124-aut2012.pdf#page=2)

$\displaystyle\lim_{x\to3^+}\frac{1-x}{x^2-9}$ değerini belirle.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Payda $(x-3)(x+3)$ biçiminde ayrılır. $x>3$ iken iki çarpan da pozitiftir. $x-3$ sıfıra yaklaşır, $x+3$ ise yaklaşık $6$ kalır.
> 2. $$\frac{1-x}{x^2-9}=\frac{1-x}{x+3}\cdot\frac1{x-3}$$
> 3. İlk çarpan $-2/6=-1/3$’e gider. Dolayısıyla $3$’ün yeterince yakın sağında bu çarpan, örneğin $-1/6$’dan küçüktür. İkinci çarpan pozitif ve sınırsız büyür.
> 4. Her $M>0$ için ek olarak $0<x-3<1/(6M)$ alırsak tüm ifade $-1/[6(x-3)]<-M$ olur. Bu, negatif sonsuz davranışını gerekçelendirir.
> 
> **Cevap:** $-\infty$.

---

### S9. Sıkıştırma Teoremi ile sonsuzda limit
_Sınava hazırlık seçkisi · 5. hafta · Limit · 32_  
Yurt dışı · Örnek vize · EN · [UC Davis · Sample Midterm Exam 2 4(c)](https://math.ucdavis.edu/~calculus/exams/mt1/mt1.html)

$\displaystyle\lim_{x\to+\infty}\frac{\cos x}{x^2-\sin x}$ limitini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $x>1$ için $x^2-\sin x\ge x^2-1>0$. Payın mutlak değeri en fazla $1$ olduğundan
> 2. $$0\le\left|\frac{\cos x}{x^2-\sin x}\right|\le\frac1{x^2-1}$$
> 3. Sağdaki rasyonel ifade sıfıra gider. Sıkıştırma Teoremi mutlak değerin de sıfıra gittiğini verir. İfadenin mutlak değeri sıfıra yaklaştığında ifade de sıfıra yaklaşır.
> 4. Paydaki kosinüsün salınması sorun yaratmaz, çünkü kesrin tamamı küçülen bir üst sınırın içinde kalır.
> 
> **Cevap:** $0$.

---

### S10. İki sinüsün oranında trigonometrik limit
_Sınava hazırlık seçkisi · 5. hafta · Limit · 33_  
Yurt dışı · Alıştırma · EN · [Lamar · Differentiation of Trig Functions 2](https://tutorial.math.lamar.edu/problems/calci/difftrigfcns.aspx)

$\displaystyle\lim_{\alpha\to0}\frac{\sin(12\alpha)}{\sin(5\alpha)}$ limitini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Standart $\sin u/u$ limitini uygulamak için her sinüsü kendi iç açısıyla eşleştir.
> 2. $$\frac{\sin(12\alpha)}{\sin(5\alpha)}=\frac{\sin(12\alpha)}{12\alpha}\cdot\frac{12}{5}\cdot\frac{5\alpha}{\sin(5\alpha)}$$
> 3. $\alpha$ sıfıra giderken $12\alpha$ ve $5\alpha$ da sıfıra gider. Radyan cinsinden ölçümle ilk çarpan $1$’e gider. Son çarpan, limiti $1$ olan bir ifadenin tersidir ve onun da limiti $1$’dir.
> 4. Ortadaki $12/5$ katsayısı, iç açılardaki ölçek farkından gelir.
> 
> **Cevap:** $\frac{12}{5}$.

---

### S11. Eşlenik ve temel sinüs limiti ile kosinüslü 0/0 limiti
_Sınava hazırlık seçkisi · 5. hafta · Limit · 73_  
Yurt dışı · Alıştırma · EN · [Lamar · Calculus I §3.5 3](https://tutorial.math.lamar.edu/Problems/CalcI/DiffTrigFcns.aspx)

L’Hôpital kuralı kullanmadan $\displaystyle\lim_{x\to 0}\frac{\cos(4x)-1}{x}$ limitini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $x=0$ yerine konduğunda $\frac{\cos 0-1}{0}=\frac{0}{0}$ belirsizliği çıkar. $0$ civarında $\cos(4x)+1\ne 0$ olduğundan kesri $\cos(4x)+1$ eşleniğiyle genişlet.
> 2. $$\frac{\cos(4x)-1}{x}=\frac{\cos^2(4x)-1}{x\bigl(\cos(4x)+1\bigr)}=\frac{-\sin^2(4x)}{x\bigl(\cos(4x)+1\bigr)}$$
> 3. Temel $\lim_{u\to 0}\frac{\sin u}{u}=1$ limitini $u=4x$ için kullanabilecek biçimde pay ve paydayı $4$ ile dengeleyerek iki çarpana ayır.
> 4. $$\frac{-\sin^2(4x)}{x\bigl(\cos(4x)+1\bigr)}=-4\cdot\frac{\sin(4x)}{4x}\cdot\frac{\sin(4x)}{\cos(4x)+1}$$
> 5. $x\to 0$ iken $4x\to 0$ olduğundan $\frac{\sin(4x)}{4x}\to 1$, $\sin(4x)\to 0$ ve $\cos(4x)+1\to 2$ olur.
> 6. $$\lim_{x\to 0}\frac{\cos(4x)-1}{x}=-4\cdot 1\cdot\frac{0}{2}=0$$
> 
> **Cevap:** $0$.

---

### S12. Artı ve eksi sonsuzda köklü kesrin iki farklı limiti
_Sınava hazırlık seçkisi · 5. hafta · Limit · 74_  
Yurt dışı · Ders örneği · EN · [OpenStax · Calculus Vol. 1, §4.6 Example 4.26](https://openstax.org/books/calculus-volume-1/pages/4-6-limits-at-infinity-and-asymptotes)

$\displaystyle\lim_{x\to+\infty}\frac{3x-2}{\sqrt{4x^2+5}}$ ve $\displaystyle\lim_{x\to-\infty}\frac{3x-2}{\sqrt{4x^2+5}}$ limitlerini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $x\ne 0$ için paydadaki kökten $x^2$ çarpanını dışarı alırken mutlak değer kuralı $\sqrt{x^2}=|x|$ mutlaka korunmalıdır.
> 2. $$\frac{3x-2}{\sqrt{4x^2+5}}=\frac{x(3-2/x)}{|x|\sqrt{4+5/x^2}}=\frac{x}{|x|}\cdot\frac{3-2/x}{\sqrt{4+5/x^2}}$$
> 3. $x\to+\infty$ iken $x>0$ olduğundan $|x|=x$ ve $\frac{x}{|x|}=1$ olur. $2/x\to 0$ ve $5/x^2\to 0$ kullanılarak ilk limit bulunur.
> 4. $$\lim_{x\to+\infty}\frac{3x-2}{\sqrt{4x^2+5}}=1\cdot\frac{3-0}{\sqrt{4+0}}=\frac{3}{2}$$
> 5. $x\to-\infty$ iken $x<0$ olduğundan $|x|=-x$ ve $\frac{x}{|x|}=-1$ gelir. Bu işaret değişikliği negatif sonsuzdaki limiti ters çevirir.
> 6. $$\lim_{x\to-\infty}\frac{3x-2}{\sqrt{4x^2+5}}=(-1)\cdot\frac{3-0}{\sqrt{4+0}}=-\frac{3}{2}$$
> 
> **Cevap:** $x\to+\infty$ için $+\dfrac{3}{2}$, $x\to-\infty$ için $-\dfrac{3}{2}$.

## 🧩 Çözümlü örnekler (10)
### Ö1. Köklü belirsizlik
x→0 için (√(1+2x)−1)/x limitini bul.

> [!example]- Çözüm
> 1. Yerine koyunca 0/0 oluşur; x=0 yakınında kök tanımlıdır.
> 2. Pay ve paydayı √(1+2x)+1 ile çarp: 2x/[x(√(1+2x)+1)].
> 3. x≠0 için ortak x çarpanını sadeleştir.
> 4. Yeni ifadenin limiti 2/(1+1) olur.
> 
> **Sonuç:** 1

### Ö2. Sonsuzda eşit dereceler
x→−∞ için (3x²+x)/(x²−2) limitini hesapla.

> [!example]- Çözüm
> 1. Pay ve paydayı x² ile böl. Yeni ifade (3+1/x)/(1−2/x²) olur.
> 2. Negatif sonsuzda da 1/x→0 ve 1/x²→0 olur.
> 3. Payda limiti 1 olduğu için bölümün limiti 3/1 olur.
> 
> **Sonuç:** 3

### Ö3. Payın derecesi büyükse yönü denetle
f(x)=(2x³−1)/(x²+4) için iki sonsuz yönündeki limitleri bul.

> [!example]- Çözüm
> 1. Payı ve paydayı x² ile böl. f(x)=(2x−1/x²)/(1+4/x²).
> 2. Payda iki yönde de 1’e yaklaşır ve pozitiftir. Paydaki −1/x² sıfıra gider.
> 3. Baskın terim 2x olduğu için sağ uçta değerler +∞ yönünde büyür, sol uçta −∞ yönünde azalır.
> 
> **Sonuç:** x→+∞ için +∞, x→−∞ için −∞

### Ö4. Kökteki mutlak değer iki ayrı sonuç verir
f(x)=√(9x²+4)/(2x−1) için yatay asimptotları bul.

> [!example]- Çözüm
> 1. Kökü |x|√(9+4/x²) biçiminde yaz.
> 2. Payı ve paydayı x ile böl. İfade (|x|/x)√(9+4/x²)/(2−1/x) olur.
> 3. Sağ uçta |x|/x=1, sol uçta |x|/x=−1. Kalan oran iki yönde de 3/2’ye gider.
> 
> **Sonuç:** Sağda y=3/2, solda y=−3/2

### Ö5. Köklü farkı eşlenikle aç
x→+∞ için √(x²+6x)−x limitini bul.

> [!example]- Çözüm
> 1. İki terim de +∞ yönünde büyür. Kalan farkı görmek için √(x²+6x)+x ile genişlet.
> 2. Payda iki terimin toplamı, pay ise (x²+6x)−x²=6x olur.
> 3. x pozitifken payı ve paydayı x ile böl. İfade 6/[√(1+6/x)+1] biçimini alır.
> 
> **Sonuç:** 3

### Ö6. Bir noktadaki sonsuz limitin işareti
f(x)=(x+1)/(x−2) için x=2 çevresindeki iki yönlü davranışı bul.

> [!example]- Çözüm
> 1. Pay iki yönde de 3’e yaklaşır ve yakın çevrede pozitiftir.
> 2. x<2 iken payda sıfıra negatif taraftan yaklaşır. Bölüm −∞ yönünde azalır.
> 3. x>2 iken payda sıfıra pozitif taraftan yaklaşır. Bölüm +∞ yönünde büyür.
> 
> **Sonuç:** Sol limit −∞, sağ limit +∞. Düşey asimptot x=2.

### Ö7. Doğrusal olmayan epsilon–delta kanıtı
x→2 iken x²→4 sonucunu kesin tanımla göster.

> [!example]- Çözüm
> 1. |x²−4|=|x−2|·|x+2| biçiminde çarpanlara ayır.
> 2. Önce |x−2|<1 koşulunu koy. Böylece 1<x<3 ve |x+2|<5 olur.
> 3. δ=min(1, ε/5) seç. 0<|x−2|<δ olduğunda |x²−4|<5δ≤ε.
> 
> **Sonuç:** δ=min(1, ε/5) her ε>0 için yeterlidir.

### Ö8. Kosinüslü trigonometrik belirsizlik
x→0 için (1 − cos(3x))/x² limitini L’Hôpital kullanmadan bul.
$$
\lim_{x\to0}\frac{1-\cos(3x)}{x^2}=\lim_{x\to0}9\left(\frac{\sin 3x}{3x}\right)^2\frac{1}{1+\cos 3x}=9\cdot 1^2\cdot\frac12=\frac92
$$

> [!example]- Çözüm
> 1. x = 0 konulduğunda 0/0 belirsizliği doğar; L’Hôpital yerine eşlenik 1 + cos(3x) ile çarpıp böl.
> 2. Pay 1 − cos²(3x) = sin²(3x) olur ve kesir sin²(3x) / [x²(1 + cos(3x))] biçimine gelir.
> 3. İfadeyi temel limit kalıbına göre 9 · [sin(3x)/(3x)]² · [1/(1 + cos(3x))] olarak düzenle.
> 4. x → 0 iken sin(3x)/(3x) → 1 ve cos(3x) → 1 olduğundan limit 9 · 1² · (1/2) = 9/2 bulunur.
> 
> **Sonuç:** 9/2

### Ö9. L’Hôpital olmadan (cos(4x) − 1) / x² limiti · _orta_
lim[x→0] (cos(4x) − 1) / x² limitini temel trigonometrik limitlerle (L’Hôpital kullanmadan) hesapla.
$$
\lim_{x\to 0}\frac{\cos(4x)-1}{x^2}=\lim_{x\to 0}\frac{-2\sin^2(2x)}{x^2}=-8\left(\lim_{x\to 0}\frac{\sin 2x}{2x}\right)^2=-8
$$

> [!example]- Çözüm
> 1. x = 0 konulduğunda 0/0 belirsizliği doğar; yarım açı özdeşliğiyle cos(4x) − 1 = −(1 − cos(4x)) = −2 sin²(2x) yaz.
> 2. Kesri temel sin u / u kalıbına göre düzenle: −2 sin²(2x) / x² = −2 · 4 · [sin(2x)/(2x)]² = −8 · [sin(2x)/(2x)]².
> 3. u = 2x dönüşümüyle x → 0 iken u → 0 ve sin u / u → 1 temel radyan limiti uygulanır.
> 4. Kuvvet ve sabit kat limit kurallarıyla sonuç −8 · 1² = −8 bulunur.
> 
> **Sonuç:** −8

### Ö10. Negatif sonsuzda |x| = −x: kesirli kök ve eşlenik fark · _zor_
x → −∞ için (3x − 2) / √(4x² + 5) ve √(x² − 4x) + x limitlerini ayrı ayrı hesapla.
$$
\lim_{x\to-\infty}\frac{3x-2}{\sqrt{4x^2+5}}=\lim_{x\to-\infty}\frac{3-2/x}{-\sqrt{4+5/x^2}}=-\frac32,\qquad \lim_{x\to-\infty}\!\left(\sqrt{x^2-4x}+x\right)=\lim_{x\to-\infty}\frac{-4x}{-x\bigl(\sqrt{1-4/x}+1\bigr)}=2
$$

> [!example]- Çözüm
> 1. İlk limitte √(4x² + 5) = |x|√(4 + 5/x²) yazılır; x → −∞ yönünde x < 0 olduğundan |x| = −x alınır.
> 2. Pay ve payda x ile bölününce (3 − 2/x) / (−√(4 + 5/x²)) elde edilir ve 2/x, 5/x² → 0 olduğundan ilk limit −3/2 bulunur.
> 3. İkinci limitte √(x² − 4x) → +∞ ve x → −∞ olduğundan ∞ − ∞ belirsizliği vardır; eşlenik √(x² − 4x) − x ile çarpıp bölerek −4x / [√(x² − 4x) − x] kesrini kur.
> 4. x < 0 için kökten yine |x| = −x çıkar: payda −x[√(1 − 4/x) + 1] olur; x sadeleşince −4 / [−(√(1 − 4/x) + 1)] → 4/(1 + 1) = 2 elde edilir.
> 
> **Sonuç:** İlk limit −3/2, ikinci limit 2

## 📝 Test soruları (15)
### T1. x→0 için |x|/x limiti nedir? · _kolay_
A) 0  
B) 1  
C) −1  
D) Yoktur

> [!success]- Cevap
> **D) Yoktur** — Sol limit −1 ve sağ limit 1’dir. İki taraflı limit için bu değerlerin eşit olması gerekirdi.

### T2. x→0 için sin(4x)/x limiti nedir? Açılar radyandır. · _kolay_
A) 1  
B) 0  
C) 4  
D) 1/4

> [!success]- Cevap
> **C) 4** — 4·sin(4x)/(4x) olarak düzenle. İç oran 1’e, çarpım 4’e gider.

### T3. x→−∞ için √(x²)/x limiti nedir? · _orta_
A) −1  
B) 1  
C) 0  
D) +∞

> [!success]- Cevap
> **A) −1** — √(x²)=|x| ve negatif x için |x|=−x. Oran bu bölgede tam olarak −1’dir.

### T4. x→−∞ için (x³+2)/(2x²+1) neye gider? · _orta_
A) +∞  
B) −∞  
C) 1/2  
D) 0

> [!success]- Cevap
> **B) −∞** — Baskın oran x³/(2x²)=x/2. x negatif yönde büyüdüğü için bölüm −∞ yönünde gider.

### T5. x→+∞ için √(x²+4x)−x limiti nedir? · _zor_
A) 0  
B) 4  
C) 2  
D) +∞

> [!success]- Cevap
> **C) 2** — Eşlenikle genişletip x ile bölünce 4/[√(1+4/x)+1] kalır. Payda 2’ye gider.

### T6. x→+∞ için sin(x)/x limiti nedir? · _orta_
A) −1  
B) 1  
C) Yoktur  
D) 0

> [!success]- Cevap
> **D) 0** — x>0 için ifade −1/x ile 1/x arasındadır. İki sınır da 0’a yaklaşır.

### T7. x→−∞ için (4x²−1)/(x³+2) limiti nedir? · _kolay_
A) 0  
B) 4  
C) −∞  
D) +∞

> [!success]- Cevap
> **A) 0** — Pay ve paydayı x³ ile böl. Pay 0’a, payda 1’e gider.

### T8. x→0 için (1 − cos(2x))/x² limiti kaçtır? · _zor_
A) 0  
B) 1  
C) 2  
D) 4

> [!success]- Cevap
> **C) 2** — 1 − cos(2x) = 2sin²x olduğundan ifade 2 · (sin x/x)² → 2 · 1 = 2 olur.

### T9. x→0 için tan(6x)/sin(2x) limiti kaçtır? · _orta_
A) 1/3  
B) 3  
C) 6  
D) 2

> [!success]- Cevap
> **B) 3** — [sin(6x)/(6x)] · [2x/sin(2x)] · [3/cos(6x)] = 1 · 1 · 3 = 3 bulunur.

### T10. lim[x→3] (x² − 9) / (x² − x − 6) limiti kaçtır? · _kolay_
A) 6/5  
B) 0  
C) 3/2  
D) Yoktur

> [!success]- Cevap
> **A) 6/5** — 0/0 belirsizliğinde pay (x − 3)(x + 3) ve payda (x − 3)(x + 2) olarak çarpanlarına ayrılır. x ≠ 3 için sadeleşen (x + 3)/(x + 2) ifadesinin x → 3 limiti 6/5’tir.

### T11. lim[x→2⁻] (x + 3) / (x − 2) limiti aşağıdakilerden hangisidir? · _kolay_
A) +∞  
B) 0  
C) −∞  
D) 5

> [!success]- Cevap
> **C) −∞** — x → 2⁻ iken pay x + 3 → 5 > 0, payda x − 2 ise sıfıra negatif taraftan (0⁻) yaklaşır. Pozitif bir sayının negatif sıfıra yaklaşan paydaya oranı −∞’a gider.

### T12. lim[x→0] (1 − cos(5x)) / (2x²) limiti kaçtır? · _orta_
A) 5/2  
B) 25/2  
C) 5/4  
D) 25/4

> [!success]- Cevap
> **D) 25/4** — 1 − cos(5x) = 2 sin²(5x/2) yazılırsa kesir [sin(5x/2)/x]² = (5/2)²·[sin(5x/2)/(5x/2)]² biçimine gelir ve x → 0 iken 25/4’e yaklaşır.

### T13. lim[x→−∞] (4x − 1) / √(9x² + 5) limiti kaçtır? · _orta_
A) 4/3  
B) −4/3  
C) −4/9  
D) 0

> [!success]- Cevap
> **B) −4/3** — Paydadaki √(9x² + 5) = |x|√(9 + 5/x²) olup x → −∞ için |x| = −x alınır. Pay ve payda x ile bölündüğünde (4 − 1/x)/(−√(9 + 5/x²)) → −4/3 elde edilir.

### T14. lim[x→−∞] [√(x² + 6x) + x] limiti aşağıdakilerden hangisidir? · _zor_
A) 3  
B) −3  
C) 0  
D) −∞

> [!success]- Cevap
> **B) −3** — x → −∞ iken √(x² + 6x) → +∞ ve x → −∞ olduğundan ∞ − ∞ belirsizliği vardır. Eşlenik √(x² + 6x) − x ile genişletilince 6x / [|x|√(1 + 6/x) − x] elde edilir; x < 0 için |x| = −x konulduğunda payda −x[√(1 + 6/x) + 1] olur ve limit 6/(−2) = −3 çıkar.

### T15. lim[x→3] x² = 9 limitinin ε–δ kanıtında önce |x − 3| < 1 kısıtı konularak |x² − 9| = |x − 3|·|x + 3| ifadesi üstten sınırlandırılıyor. Her ε > 0 için geçerli standart δ seçimi hangisidir? · _zor_
A) δ = ε / |x + 3|  
B) δ = ε / 7  
C) δ = min(1, ε/6)  
D) δ = min(1, ε/7)

> [!success]- Cevap
> **D) δ = min(1, ε/7)** — |x − 3| < 1 koşulu 2 < x < 4 ⇒ 5 < x + 3 < 7 ⇒ |x + 3| < 7 verir. Hem |x − 3| < 1 hem 7|x − 3| < ε şartının aynı anda sağlanması için δ = min(1, ε/7) seçilmelidir; δ ayrıca x’e bağlı olamaz.
