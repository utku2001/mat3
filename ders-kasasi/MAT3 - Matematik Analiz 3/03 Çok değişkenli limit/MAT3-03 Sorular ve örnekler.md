---
ders: MAT3
modul: "[[MAT3-03 Çok değişkenli limit]]"
tags: [mat3, sorular]
---
# Çok değişkenli limit · Sorular ve örnekler

> Modül: [[MAT3-03 Çok değişkenli limit]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (14)
### S1. Arccos fonksiyonunun tanım kümesi
_⭐ Hocanın defter sorusu (öncelikli) · 3_

$f(x,y)=\arccos(y-x^2)$ fonksiyonunun tanım kümesini belirleyin ve çizin.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Arccos’un girdisine koşul koy.** Kosinüs yalnızca $[-1,1]$ aralığında değer aldığı için $\arccos u$ ifadesinin gerçel olması $-1\le u\le1$ koşuluna bağlıdır. Burada girdi $u=y-x^2$ olduğundan $-1\le y-x^2\le1$ gerekir.
> 2. **Sabit $x$ için $y$ aralığını bul.** Eşitsizliğin her tarafına $x^2$ ekle.
>    
>    $$
>    -1\le y-x^2\le1 \quad\Longleftrightarrow\quad x^2-1\le y\le x^2+1.
>    $$
>    
>    Her gerçel $x$ için alt ve üst sınır arasında 2 birim vardır. Bu nedenle tüm $x$ değerleri için bölgeden geçen bir dikey aralık bulunur.
> 3. **Parabolleri çiz ve arayı tara.** Alt sınır $y=x^2-1$ parabolünün tepe noktası $(0,-1)$, üst sınır $y=x^2+1$ parabolünün tepe noktası $(0,1)$. Her ikisi yukarı açılır. Örneğin $x=0$ için $-1\le y\le1$, $x=2$ için $3\le y\le5$ aralıkları taranır. Eşitlik dahil olduğundan iki sınırı da sürekli çiz.
> 4. **Bir iç ve bir dış noktayı dene.** $(0,0)$ için girdi $0$, dolayısıyla $f(0,0)=\pi/2$. $(0,2)$ için girdi $2$ olduğu için fonksiyon gerçel değer almaz. Alt sınırda girdi $-1$ ve çıktı $\pi$, üst sınırda girdi $1$ ve çıktı $0$ olur.
> 
> **Cevap:** 
> $$
> D_f=\{(x,y)\in\mathbb R^2:x^2-1\le y\le x^2+1\}.
> $$
> 

---

### S2. İki tanım koşulunu birlikte kullanma
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Öncelikli soru tipleri · TAHMİN 03_  
Defter · 3. soru · Defterde doğrudan örneği var. Arccos sorusuna ikinci bir koşul eklemek tanım kümesi mantığını ölçer.

$f(x,y)=\arccos((y-x^2)/2)+\ln(y+1)$ fonksiyonunun tanım kümesini bulun. Sınırların dahil olup olmadığını açıklayın.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Arccos koşulunu çöz.** $-1\le(y-x^2)/2\le1$. Pozitif 2 ile çarpıp $x^2$ ekleyince $x^2-2\le y\le x^2+2$.
> 2. **Logaritma koşulunu ekle.** $y+1>0$, yani $y>-1$. $y=-1$ doğrusu üzerinde logaritma tanımsızdır.
> 3. **Kesişimi yaz.** 
>    $$
>    D=\{(x,y):x^2-2\le y\le x^2+2,\ y>-1\}.
>    $$
>    İki parabol arasındaki şeridin yalnız $y=-1$ doğrusunun üstünde kalan kısmını tara.
> 4. **Alt sınırın nerede değiştiğini bul.** $x^2-2=-1$ için $x=\pm1$. $|x|\le1$ iken alt sınır $y=-1$ ve hariçtir. $|x|>1$ iken alt parabol $y=x^2-2$ dahildir. Üst parabol her x için dahildir.
> 5. **Noktalarla doğrula.** $(0,0)$ her iki koşulu sağlar. $(0,-1)$ arccos koşulunu sağlasa da logaritmadan elenir. $(2,2)$ alt parabol üzerindedir, girdi $-1$ ve logaritma içi 3 olduğu için dahildir.
> 
> **Cevap:** 
> $$
> D=\{(x,y)\in\mathbb R^2:x^2-2\le y\le x^2+2,\ y>-1\}.
> $$
> 

---

### S3. Limitte yol testi ve sıkıştırma seçimi
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Kapsamı tamamlayan soru tipleri · TAHMİN 09_  
Kayıtlı ders planı · 3. hafta · Kayıtlı ders planını tamamlayan örnek. Eksenlerde aynı limit çıkmasının yeterli olmadığını ölçen bir karşılaştırma sorusu.

Aşağıdaki limitleri araştırın. 
$$
\text{a)}\ \lim_{(x,y)\to(0,0)}\frac{x^2y}{x^4+y^2},\qquad \text{b)}\ \lim_{(x,y)\to(0,0)}\frac{xy^2}{x^2+y^2}.
$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a) Eksenleri kontrol et.** $x=0$ ve $y=0$ yollarında ifade 0 olur. Bu yalnız ilk kontroldür. Paydadaki $x^4$ ve $y^2$ terimlerini eşitleyen eğriyi de düşün.
> 2. **a) Parabol yolunu dene.** $y=x^2$, $x\ne0$ için 
>    $$
>    \frac{x^2x^2}{x^4+x^4}=\frac12.
>    $$
>    Eksen yolunun 0 değeriyle çeliştiği için a limiti yoktur.
> 3. **b) Payın bir parçasını paydayla sınırla.** 
>    $$
>    \left|\frac{xy^2}{x^2+y^2}\right|=|x|\frac{y^2}{x^2+y^2}\le|x|.
>    $$
>    Oran 0 ile 1 arasındadır.
> 4. **b) Uzaklığa geç.** $|x|\le\sqrt{x^2+y^2}=\rho$. Böylece $0\le|f(x,y)|\le\rho\to0$. Sıkıştırmayla b limiti 0.
> 5. **Yöntemlerin neden farklı olduğunu açıkla.** a sorusunda parabol üzerinde sabit bir sıfır dışı değer kalır. b sorusundaki üst sınır tüm noktalarda geçerlidir. Bu nedenle b için ayrı ayrı sonsuz sayıda yol denemeye gerek yoktur.
> 
> **Cevap:** a) Limit yok. b) Limit 0.

---

### S4. Daha geniş bir parabol şeridi
_Sınav tahmini / benzer alıştırma · Ters trigonometrik fonksiyonlarda tanım kümesi · AI 07_  
Defter · 3 — Arccos fonksiyonunun tanım kümesi

$f(x,y)=\arccos\bigl((y-2x^2)/3\bigr)$ fonksiyonunun tanım kümesini bulun ve çizin.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Arccos koşulunu yaz.** 
>    $$
>    -1\le\frac{y-2x^2}{3}\le1.
>    $$
>    Payda sabit 3 olduğu için başka bir sıfıra bölme koşulu yoktur.
> 2. **Pozitif sayıyla çarp.** Her tarafı 3 ile çarpınca eşitsizlik yönleri değişmez. $-3\le y-2x^2\le3$. Ardından tüm taraflara $2x^2$ ekleyerek $2x^2-3\le y\le2x^2+3$ elde et.
> 3. **Sınır eğrilerini yerleştir.** Alt parabol $y=2x^2-3$ ve tepe noktası $(0,-3)$. Üst parabol $y=2x^2+3$, tepe noktası $(0,3)$. İkisi de yukarı açılır ve y eksenine göre simetriktir. Her x için aralarındaki dikey uzaklık 6’dır.
> 4. **Çizimi birkaç kesitle kur.** $x=0$ doğrusu üzerinde $[-3,3]$, $x=\pm1$ üzerinde $[-1,5]$, $x=\pm2$ üzerinde $[5,11]$ y aralıklarını işaretle. Bu aralıkları paraboller arasında sürekli bir şerit olarak tara. Her iki parabolü de sürekli çiz.
> 5. **İç, dış ve sınır noktalarını dene.** $(0,0)$ girdiyi 0 yapar ve içeridedir. $(0,4)$ girdiyi $4/3$ yapar ve dışarıdadır. Alt parabolde girdi $-1$ ve fonksiyon $\pi$, üst parabolde girdi 1 ve fonksiyon 0 olur; sınırların dahil olması doğrulanır.
> 
> **Cevap:** 
> $$
> D_f=\{(x,y)\in\mathbb R^2:2x^2-3\le y\le2x^2+3\}.
> $$
> 

---

### S5. Yatay parabol şeridinde arcsin
_Sınav tahmini / benzer alıştırma · Ters trigonometrik fonksiyonlarda tanım kümesi · AI 08_  
Defter · 3 — Arccos fonksiyonunun tanım kümesi

$g(x,y)=\arcsin\bigl((x-y^2+1)/2\bigr)$ fonksiyonunun tanım kümesini bulun ve çizin.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Girdi aralığını kur.** 
>    $$
>    -1\le\frac{x-y^2+1}{2}\le1.
>    $$
>    2 pozitif olduğundan her tarafı 2 ile çarpmak eşitsizlik yönlerini korur ve $-2\le x-y^2+1\le2$ verir.
> 2. **x için çöz.** Her taraftan 1 çıkarınca $-3\le x-y^2\le1$. Her tarafa $y^2$ ekleyince 
>    $$
>    y^2-3\le x\le y^2+1.
>    $$
>    Dolayısıyla soldaki sınır $x=y^2-3$, sağdaki sınır $x=y^2+1$.
> 3. **Parabollerin yönünü belirle.** Her iki parabol sağa açılır. Tepe noktaları sırasıyla $(-3,0)$ ve $(1,0)$. x eksenine göre simetri vardır; çünkü y yerine $-y$ yazmak $y^2$’yi değiştirmez.
> 4. **Yatay aralıklarla bölgeyi tara.** $y=0$ için $-3\le x\le1$, $y=\pm1$ için $-2\le x\le2$, $y=\pm2$ için $1\le x\le5$. Bu aralıkları birleştirerek iki parabol arasını tara. Arcsin uç girdilerde tanımlı olduğu için iki sınırı da sürekli çiz.
> 5. **Nokta kontrolü yap.** $(0,0)$’da girdi $1/2$ ve çıktı $\pi/6$, yani nokta içeride. $(2,0)$’da girdi $3/2$, yani nokta dışarıda. Sol sınırda çıktı $-\pi/2$, sağ sınırda $\pi/2$ olur.
> 
> **Cevap:** 
> $$
> D_g=\{(x,y)\in\mathbb R^2:y^2-3\le x\le y^2+1\}.
> $$
> 

---

### S6. Arccos içeren fonksiyonun tanım kümesi
_Başka üniversite sınav/arşiv sorusu · TOBB ETÜ · İlk bölüm 1(b)_  
[TOBB ETÜ MAT102 · Çok değişkenli fonksiyonlar](https://matservis.etu.edu.tr/mat102/calismasorular/LimSurekTurev.pdf)

$f(x,y)=y+\arccos x$ fonksiyonunun gerçel tanım kümesini bul ve düzlemde göster.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Kısıt koyan parçayı belirle.** $y$ tek başına her gerçel değeri alabilir. $\arccos x$ ise kosinüsün $[0,\pi]$ aralığındaki tersidir. Kosinüs burada $[-1,1]$ değerlerini aldığı için $x$ bu aralıkta kalmalı.
> 2. **Uç değerleri kontrol et.** $x=-1$ iken $\arccos(-1)=\pi$, $x=1$ iken $\arccos(1)=0$. İki uçta da ifade tanımlı. Böylece $-1\le x\le1$ ve $y\in\mathbb R$.
> 3. **Bölgeyi çiz.** $x=-1$ ve $x=1$ dikey doğrularını sürekli çiz. Aralarındaki şeridi yukarı ve aşağı sınırsız tara. Örneğin $(0,20)$ şeridin içindedir, $(2,0)$ içinse $\arccos 2$ gerçel değildir.
> 
> **Cevap:** $D_f=[-1,1]\times\mathbb R$.

---

### S7. Yedi iki değişkenli limit
_Başka üniversite sınav/arşiv sorusu · TOBB ETÜ · İlk bölüm 4(a–g)_  
[TOBB ETÜ MAT102 · Çok değişkenli fonksiyonlar](https://matservis.etu.edu.tr/mat102/calismasorular/LimSurekTurev.pdf)

Her ifadenin belirtilen noktadaki limitini hesapla veya limitin neden olmadığını göster.

$$
\begin{array}{c|c|c}
& (x,y)\text{ yaklaşım noktası} & \text{İfade}\\ \hline
a&(0,0)& x^2y/(x^4+y^4)\\
b&(0,0)& \sin(xy)/x\\
c&(\pi,1/4)& x^2/\tan(xy)\\
d&(0,0)& (\sqrt{1+x^2+y^2}-1)/(x^2+y^2)\\
e&(0,0)& (x-y)/\sqrt{x^2+y^2}\\
f&(0,1)& x^2(y-1)^2/(x^2+(y-1)^2)\\
g&(0,0)& \sin(xy)/(x^2+y^2)
\end{array}
$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a) Pay ile paydanın derecesini karşılaştır.** $y=x=t\ne0$ boyunca oran $t^3/(2t^4)=1/(2t)$. Örneğin $t\to0^+$ için ifade sınırsız büyür. Buna karşılık $y=0$ boyunca sıfırdır. Dolayısıyla iki değişkenli limit yoktur.
> 2. **b) Mutlak değerle sıkıştır.** $|\sin u|\le |u|$ olduğundan $x\ne0$ için $0\le|\sin(xy)/x|\le|y|$. $(x,y)\to(0,0)$ iken sağ taraf 0’a gider. $x=0$ doğrusu ifadenin tanım kümesinde olmadığı için limit, $x\ne0$ noktalarından alınır.
> 3. **c) Önce doğrudan yerine koymayı dene.** Yaklaşım noktasında $xy=\pi/4$, dolayısıyla $\tan(xy)=1$. Tanjant bu açıda sürekli ve payda sıfırdan farklı. Bölüm süreklidir ve limit $\pi^2/1=\pi^2$.
> 4. **d) Eşlenikle çarp.** $s=x^2+y^2>0$ yaz. $(\sqrt{1+s}-1)/s$ ifadesini $\sqrt{1+s}+1$ ile genişlet. Pay $s$ olur ve sadeleşir.
>    
>    $$
>    \frac{\sqrt{1+s}-1}{s}=\frac{1}{\sqrt{1+s}+1}\longrightarrow\frac12.
>    $$
>    
> 5. **e) Aynı eksenin iki yönünü dene.** $y=0$ iken oran $x/|x|$. $x\to0^+$ için 1, $x\to0^-$ için $-1$. Bu iki farklı değer limitin olmadığını gösterir.
> 6. **f) Yaklaşım noktasını kaydır.** $u=x$, $v=y-1$ ile nokta $(0,0)$ olur. $0\le u^2v^2/(u^2+v^2)\le v^2$ çünkü $u^2\le u^2+v^2$. Sıkıştırmayla limit 0’dır.
> 7. **g) Eksenler dışında bir yol seç.** $y=0$ boyunca ifade sıfır. $x=y=t$ boyunca $\sin(t^2)/(2t^2)\to1/2$, çünkü $\sin u/u\to1$. Eksenlerde aynı değer çıksa bile bu çapraz yol limitin olmadığını gösterir.
> 
> **Cevap:** a) Yok · b) $0$ · c) $\pi^2$ · d) $1/2$ · e) Yok · f) $0$ · g) Yok.

---

### S8. Sürekli olunan kümeler
_Başka üniversite sınav/arşiv sorusu · TOBB ETÜ · İlk bölüm 5(a–c)_  
[TOBB ETÜ MAT102 · Çok değişkenli fonksiyonlar](https://matservis.etu.edu.tr/mat102/calismasorular/LimSurekTurev.pdf)

$\frac1{x^2-y^2}$, $\frac{x+y+z}{x^2+y^2+z^2-1}$ ve $x\ln(yz)$ fonksiyonlarının gerçel olarak sürekli olduğu kümeleri belirle.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a) Paydanın sıfırlarını ayır.** $x^2-y^2=(x-y)(x+y)$. Payda $y=x$ ve $y=-x$ doğrularında sıfırdır. Pay ve payda her yerde sürekli polinomlar olduğundan oran, bu iki doğru dışındaki bütün noktalarda süreklidir.
> 2. **b) Çıkarılacak yüzeyi tanı.** $x^2+y^2+z^2-1=0$, merkezî birim kürenin yüzeyidir. Payda hem kürenin içinde hem dışında sıfırdan farklıdır. Pay bu yüzeyin bazı noktalarında sıfır olsa bile verilen kesir o noktalarda tanımlı değildir.
> 3. **c) Logaritmanın girdisini denetle.** $\ln(yz)$ yalnızca $yz>0$ için gerçeldir. Yani $y,z$ ikisi de pozitif veya ikisi de negatif. $x$ serbesttir. Çarpım ve bileşke kurallarından $x\ln(yz)$ bu kümenin tamamında süreklidir. $x=0$ olması $yz\le0$ için ifadeyi tanımlı hâle getirmez.
> 
> **Cevap:** a) $x^2\ne y^2$. b) $x^2+y^2+z^2\ne1$. c) $yz>0$.

---

### S9. Parçalı fonksiyonu sürekli tamamlama
_Başka üniversite sınav/arşiv sorusu · TOBB ETÜ · İlk bölüm 6_  
[TOBB ETÜ MAT102 · Çok değişkenli fonksiyonlar](https://matservis.etu.edu.tr/mat102/calismasorular/LimSurekTurev.pdf)

$x\ne2y$ için $f(x,y)=(x^2-4y^2)/(x-2y)$, $x=2y$ için $f(x,y)=g(x)$. $f$’yi tüm düzlemde sürekli yapan $g$’yi bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Doğru dışındaki ifadeyi sadeleştir.** $x^2-4y^2=(x-2y)(x+2y)$. $x\ne2y$ iken ortak çarpanı sadeleştirip $f(x,y)=x+2y$ buluruz.
> 2. **Doğru üzerindeki genel noktaya yaklaş.** Doğru üzerindeki nokta $(a,a/2)$. Örneğin $(a,a/2+t)$ noktaları $t\ne0$ iken doğrunun dışındadır. Bu yolda $f=a+2(a/2+t)=2a+2t\to2a$. Süreklilik için noktadaki değer $g(a)$ da $2a$ olmak zorunda.
> 3. **Bulduğun seçimin yeterli olduğunu göster.** $g(x)=2x$ koyarsak $x=2y$ doğrusu üzerinde de $2x=x+2y$. Böylece parçalı fonksiyon her yerde aynı $x+2y$ polinomuna eşit olur ve süreklidir.
> 
> **Cevap:** $g(x)=2x$ her $x\in\mathbb R$ için.

---

### S10. Yol testi ve sıkıştırma
_Başka üniversite sınav/arşiv sorusu · Waterloo · Bölüm 3, 2(a–c)_  
[Waterloo MATH 247 · Sorular](https://www.math.uwaterloo.ca/~snew/MATH247/Exercises/Ex3.pdf) · [Waterloo MATH 247 · Çözümler](https://www.math.uwaterloo.ca/~snew/MATH247/Exercises/Ex3Soln.pdf)

$(x,y)\to(0,0)$ iken a) $\frac{x^2-y^2}{x^2+y^2}$, b) $\frac{x^2y^3}{x^4+y^6}$, c) $\frac{x^4y^5}{x^8+y^6}$ ifadelerinin limitlerini incele.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a) İki ekseni karşılaştır.** $y=0$ ve $x\ne0$ için oran $x^2/x^2=1$. $x=0$ ve $y\ne0$ için oran $-y^2/y^2=-1$. İki yolun sonuçları farklı olduğundan limit yok.
> 2. **b) Paydadaki kuvvetleri eşitle.** $x^4$ ve $y^6$’nın aynı büyüklükte olması için $(x,y)=(t^3,t^2)$ seç. $t\ne0$ iken pay $t^6t^6=t^{12}$, payda $2t^{12}$. Bu yol $1/2$ verir. $x=0$ ise 0 verir, dolayısıyla limit yok.
> 3. **c) Paydanın içinden bir üst sınır çıkar.** $2|ab|\le a^2+b^2$ eşitsizliğinde $a=x^4,\ b=y^3$ al. Paydaki $y^5$’i $y^3y^2$ olarak ayır.
>    
>    $$
>    0\le\left|\frac{x^4y^5}{x^8+y^6}\right|
>    =\frac{|x^4y^3|}{x^8+y^6}\,y^2\le\frac{y^2}{2}.
>    $$
>    
>    Sağ taraf her yaklaşımda 0’a gittiği için limit 0’dır.
> 
> **Cevap:** a) Yok · b) Yok · c) $0$.

---

### S11. Aynı noktada iki farklı limit tekniği
_Başka üniversite sınav/arşiv sorusu · Bilkent · 1. vize, 1_  
[Bilkent MATH116 · 2009 yazı 1. vize ve çözümleri](https://sertoz.bilkent.edu.tr/courses/math116/2009summer/mid1-sol.pdf)

$(x,y)\to(0,0)$ iken a) $\frac{x^2y\sin x}{x^2+y^2}$, b) $\frac{x^2y}{x^4+y^2}$ ifadelerinin limitlerini incele.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a) Paydanın denetleyebildiği çarpanı ayır.** $x^2\le x^2+y^2$ ve $|\sin x|\le1$. Böylece
>    
>    $$
>    \left|\frac{x^2y\sin x}{x^2+y^2}\right|
>    =\frac{x^2}{x^2+y^2}|y|\,|\sin x|\le|y|.
>    $$
>    
>    Bu sınır bütün yollar için geçerlidir. $|y|\to0$ olduğundan limit 0.
> 2. **b) Eksenlerin aynı sonucu verdiğini gör.** İki eksende de pay sıfır. Bu gözlemden sonra paydadaki $x^4$ ve $y^2$ terimlerini dengeleyen bir yol ara. $y=kx^2$ seçimi ikisini de $x^4$ ölçeğine getirir.
> 3. **Parabol ailesini yerine koy.** $x\ne0$ için
>    
>    $$
>    \frac{x^2(kx^2)}{x^4+k^2x^4}=\frac{k}{1+k^2}.
>    $$
>    
>    $k=0$ için 0, $k=1$ için $1/2$. Aynı noktaya iki farklı limit değeriyle ulaşıldığından ikinci limit yoktur.
> 
> **Cevap:** a) $0$. b) Limit yoktur.

---

### S12. Payda sıfıra giderken yaklaşım yolunu seçme
_Başka üniversite sınav/arşiv sorusu · UBC · §2.1, 12_  
[UBC CLP-3 · Limit alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_limits.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$n=2$ ve $n=8$ için aşağıdaki fonksiyonun orijindeki limitini incele.

$$
f_n(x,y)=
\begin{cases}
\dfrac{x^n}{y-x},&y\ne x,\\
0,&y=x.
\end{cases}
$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Önce tanımlı olan doğruyu kullan.** $y=x$ boyunca ikinci dal geçerlidir ve $f_n(t,t)=0$. Limit varsa 0 olmalı.
> 2. **Düz doğruların neden yetmediğini gör.** $y=kx$ ve $k\ne1$ boyunca $f_n(x,kx)=x^{n-1}/(k-1)\to0$. Dikey $x=0$ doğrusu da 0 verir. Bütün bu sonuçlar aynı olsa bile eğri yolları ayrıca incelemek gerekir.
> 3. **Paydayı pay ile aynı ölçekte küçült.** $y=x+x^n$ seçince $y-x=x^n$. $x\ne0$ iken oran 1’dir. Hem $n=2$ hem $n=8$ için bu yol orijine yaklaşır ve $y=x$ yolundan farklı bir sonuç verir.
> 4. **Karşılaştırmayı açıkça yaz.** $n=2$ için $(t,t+t^2)$, $n=8$ için $(t,t+t^8)$ boyunca limit 1. $(t,t)$ boyunca limit 0. Payın kuvveti büyüse de payda aynı hızla küçülebilir.
> 
> **Cevap:** Her iki durumda da iki değişkenli limit yoktur.

---

### S13. Süreklilik ve kısmi türevler neden yeterli olmayabilir?
_Başka üniversite sınav/arşiv sorusu · TOBB ETÜ · Türev ve gradyan, 1_  
[TOBB ETÜ MAT102 · Türev, gradyan ve uygulamaları](https://matservis.etu.edu.tr/mat102/calismasorular/turevGradUygulamalari.pdf)

Orijin dışında $f(x,y)=xy/\sqrt{x^2+y^2}$, orijinde $f(0,0)=0$. Orijinde sürekliliği ve iki kısmi türevin varlığını göster.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Mutlak değeri uzaklıkla sınırla.** $(|x|-|y|)^2\ge0$ eşitsizliği $2|xy|\le x^2+y^2$ verir. Bu nedenle orijin dışında
>    
>    $$
>    0\le |f(x,y)|\le\frac{\sqrt{x^2+y^2}}2.
>    $$
>    
>    Sağ taraf orijinde 0’a gittiği için $f(x,y)\to0=f(0,0)$.
> 2. **Kısmi türevleri tanımdan bul.** Eksenler üzerinde pay sıfır olduğu için $f(h,0)=f(0,h)=0$. Her iki fark oranı $(0-0)/h=0$, dolayısıyla $f_x(0,0)=f_y(0,0)=0$.
> 3. **Ek kontrol olarak diferansiyellenebilirliği incele.** Eğer fonksiyon diferansiyellenebilir olsaydı, iki kısmi türev de 0 olduğundan doğrusal terim 0 olurdu. O zaman $|f(x,y)|/\sqrt{x^2+y^2}\to0$ gerekirdi.
> 4. **Çapraz yol bu koşulu bozuyor.** $x=y=t\ne0$ boyunca $|f(t,t)|=t^2/(\sqrt2|t|)=|t|/\sqrt2$. Uzaklık $\sqrt2|t|$ olduğundan oran $1/2$ kalır. Böylece süreklilik ve iki kısmi türevin varlığına rağmen orijinde diferansiyellenebilirlik sağlanmaz.
> 
> **Cevap:** $f$ orijinde süreklidir ve $f_x(0,0)=f_y(0,0)=0$. Orijinde diferansiyellenebilir değildir.

---

### S14. Kutupsal koordinatlarla radyal limit
_Başka üniversite sınav/arşiv sorusu · OpenStax Vol. 3 · §4.2, 107_  
[OpenStax Calculus Vol. 3 · §4.2, Alıştırma 107](https://openstax.org/books/calculus-volume-3/pages/4-2-limits-and-continuity)

Kutupsal koordinatları kullanarak $\displaystyle\lim_{(x,y)\to(0,0)}\frac{\sin(x^2+y^2)}{x^2+y^2}$ limitini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Kutupsal dönüşümü uygula.** $x=r\cos\theta,\ y=r\sin\theta$ ($r>0$) yazınca $x^2+y^2=r^2$ olur. Orijine yaklaşmak $r\to0^+$ ile eşdeğerdir.
> 2. **İfadeyi yalnızca $r$ cinsinden yaz.**
>    
>    $$
>    \frac{\sin(x^2+y^2)}{x^2+y^2}=\frac{\sin(r^2)}{r^2}.
>    $$
>    
>    Sonuç $\theta$ açısına hiçbir şekilde bağlı değildir; yani uzaklık $r$ küçülürken hata tüm yönlerde aynı hızda küçülür.
> 3. **Temel trigonometrik limiti kullan.** $u=r^2$ değişkenini tanımla. $r\to0^+$ iken $u\to0^+$ olduğundan
>    
>    $$
>    \lim_{(x,y)\to(0,0)}\frac{\sin(x^2+y^2)}{x^2+y^2}
>    =\lim_{r\to0^+}\frac{\sin(r^2)}{r^2}
>    =\lim_{u\to0^+}\frac{\sin u}{u}=1.
>    $$
>    
> 4. **Tek biçimliliği eşitsizlikle doğrula.** $u>0$ için $u-\tfrac{u^3}{6}\le\sin u\le u$, dolayısıyla $1-\tfrac{r^4}{6}\le\frac{\sin(r^2)}{r^2}\le1$. İki yan da $\theta$’dan bağımsız olarak 1’e gittiğinden sıkıştırma teoremi limiti kesinleştirir.
> 
> **Cevap:** $\displaystyle\lim_{(x,y)\to(0,0)}\frac{\sin(x^2+y^2)}{x^2+y^2}=1.$

## 🧩 Çözümlü örnekler (6)
### Ö1. İki yol, iki sonuç
f(x,y) = xy/(x²+y²) için orijindeki limiti incele.

> [!example]- Çözüm
> 1. Orijine farklı yollarla yaklaşacağız. Amaç aynı fonksiyonun bu yollarda farklı limitlere gidip gitmediğini görmek.
> 2. İlk yol y = 0 olsun. Orijin dışında pay xy = 0, payda x² ≠ 0 olur; bu yol boyunca fonksiyon 0’dır.
> 3. İkinci yol y = x olsun. Pay x², payda x²+x² = 2x² olur.
> 4. x ≠ 0 iken sadeleştir: x²/(2x²) = 1/2. İkinci yolun limiti 1/2’dir.
> 5. Her iki yol da orijine gelir; fakat 0 ile 1/2 aynı sayı değildir. Bütün yolların aynı değere gelmesi şartı bozuldu.
> 6. Bu nedenle iki değişkenli limit yoktur. Fonksiyonun orijinde tanımlı olmaması tek başına gerekçe değildi; belirleyici olan iki farklı yol sonucudur.
> 
> **Sonuç:** Limit yoktur.

### Ö2. Sıkıştırmayla varlık kanıtı
f(x,y) = x²y/(x²+y²) için orijindeki limiti bul.

> [!example]- Çözüm
> 1. Bu kez limitin varlığını göstereceğiz; yalnız birkaç yolun aynı çıkması yeterli olmaz. Bütün noktalar için geçerli bir eşitsizlik arıyoruz.
> 2. Orijin dışında x²+y² ≥ x² olduğundan 0 ≤ x²/(x²+y²) ≤ 1.
> 3. Kesri |y| ile çarpınca |x²y/(x²+y²)| ≤ |y| elde edilir. Karmaşık ifadenin büyüklüğünü basit bir ifadeyle sınırladık.
> 4. (x,y) orijine yaklaşırken y de 0’a gider; dolayısıyla |y| → 0.
> 5. Fonksiyonun mutlak değeri 0’dan küçük olamaz ve sıfıra giden |y|’den büyük olamaz. Sıkıştırma ile limit 0’dır.
> 6. Noktaya f(0,0) = 0 atanırsa çevreden gelen limit nokta değerine eşit olur; fonksiyon o noktada sürekli olur.
> 
> **Sonuç:** Limit = 0

### Ö3. Ters kosinüslü tanım kümesi
f(x,y) = arccos(y − x²) fonksiyonunun tanım kümesini ve sınır çizgilerinin durumunu bul.
$$
-1\le y-x^2\le 1\ \Longleftrightarrow\ D_f=\{(x,y)\in\mathbb R^2:\ x^2-1\le y\le x^2+1\}
$$

> [!example]- Çözüm
> 1. arccos(u) fonksiyonu reel sayılarda yalnızca −1 ≤ u ≤ 1 kapalı aralığında tanımlıdır.
> 2. −1 ≤ y − x² ≤ 1 çift eşitsizliğinin her tarafına x² ekle: x² − 1 ≤ y ≤ x² + 1.
> 3. Alt sınır y = x² − 1 parabolü ve üst sınır y = x² + 1 parabolü eşitlik içerdiği için bölgeye dâhildir (dolu çizgi).
> 4. Bölge, iki eş parabol arasında kalan kapalı parabolik şerittir.
> 
> **Sonuç:** D = {(x,y) ∈ ℝ² : x² − 1 ≤ y ≤ x² + 1} (sınırlar dâhil)

### Ö4. Kutupsal dönüşümle orijin limiti
lim[(x,y)→(0,0)] (3x²y)/(x² + y²) limitini kutupsal koordinatlarla kanıtla.
$$
0\le\left|\frac{3x^2y}{x^2+y^2}\right|=3r\cos^2\theta|\sin\theta|\le 3r\xrightarrow[r\to0^+]{}0
$$

> [!example]- Çözüm
> 1. x = r cos θ, y = r sin θ ve x² + y² = r² (r > 0) yerleştir: (3r³ cos²θ sin θ)/r² = 3r cos²θ sin θ.
> 2. Mutlak değer al: |3r cos²θ sin θ| = 3r cos²θ |sin θ| ≤ 3r (tüm θ için |cos θ| ≤ 1 ve |sin θ| ≤ 1).
> 3. Üst sınır g(r) = 3r ifadesi θ’dan tamamen bağımsızdır ve r → 0⁺ iken 0’a yaklaşır.
> 4. Sıkıştırma teoremiyle iki değişkenli limit 0’dır.
> 
> **Sonuç:** Limit = 0

### Ö5. Üç değişkenli fonksiyonun tanım kümesi ve hariç yüzey · _orta_
g(x,y,z) = √(16 − x² − y² − z²) / ln(x² + y² + z² − 3) fonksiyonunun doğal tanım kümesini belirle ve geometrik olarak yorumla.
$$
\begin{aligned}
&\text{1) }x^2+y^2+z^2\le 16,\qquad \text{2) }x^2+y^2+z^2>3,\qquad \text{3) }x^2+y^2+z^2\ne 4 \\
&D_g=\bigl\{(x,y,z)\in\mathbb R^3:\ 3<x^2+y^2+z^2\le 16\ \text{ ve }\ x^2+y^2+z^2\ne 4\bigr\}
\end{aligned}
$$

> [!example]- Çözüm
> 1. Paydaki karekökün tanımlı olması için 16 − x² − y² − z² ≥ 0, yani x² + y² + z² ≤ 16 (yarıçapı 4 olan kapalı küre) gerekir.
> 2. Paydadaki logaritmanın argümanı kesin pozitif olmalıdır: x² + y² + z² − 3 > 0 ⇔ x² + y² + z² > 3 (yarıçapı √3 olan kürenin dışı).
> 3. Payda sıfır olamayacağından ln(x² + y² + z² − 3) ≠ 0 ⇔ x² + y² + z² − 3 ≠ 1 ⇔ x² + y² + z² ≠ 4 şartı eklenir.
> 4. Üç şart kesiştirildiğinde yarıçapları √3 (hariç) ve 4 (dâhil) olan küresel kabuktan yarıçapı 2 olan küre yüzeyi çıkarılır.
> 
> **Sonuç:** {(x,y,z) ∈ ℝ³ : 3 < x² + y² + z² ≤ 16 ve x² + y² + z² ≠ 4}

### Ö6. Eğrisel yol testi ile AM–GM sıkıştırma karşılaştırması · _zor_
f(x,y) = (2x³ y) / (x⁶ + y²) ve g(x,y) = (2x⁴ y) / (x⁶ + y²) fonksiyonlarının (x,y) → (0,0) limitlerini karşılaştır.
$$
\begin{aligned}
f(x,kx^3)&=\frac{2kx^6}{(1+k^2)x^6}=\frac{2k}{1+k^2}\quad(k=0\Rightarrow 0,\; k=1\Rightarrow 1)\ \Longrightarrow\ \lim_{(x,y)\to(0,0)}f\ \text{yoktur} \\
x^6+y^2&\ge 2|x|^3|y|\ \Longrightarrow\ 0\le \left|\frac{2x^4y}{x^6+y^2}\right|\le |x|\xrightarrow{(x,y)\to(0,0)} 0\ \Longrightarrow\ \lim_{(x,y)\to(0,0)}g=0
\end{aligned}
$$

> [!example]- Çözüm
> 1. Paydadaki x⁶ ile y² terimlerini aynı mertebede dengelemek için y = kx³ eğrisel yol ailesini seç.
> 2. f(x, kx³) = 2kx⁶ / ((1 + k²)x⁶) = 2k/(1 + k²) sonucu k’ya bağlıdır (k = 0 için 0, k = 1 için 1); bu nedenle f’nin orijinde limiti yoktur.
> 3. g(x,y) için a = |x|³, b = |y| ile a² + b² ≥ 2ab eşitsizliğini uygula: x⁶ + y² ≥ 2|x|³|y|.
> 4. Buradan tüm (x,y) ≠ (0,0) noktalarında 0 ≤ |g(x,y)| = (2|x|⁴|y|)/(x⁶ + y²) ≤ |x| elde edilir ve (x,y) → (0,0) iken sıkıştırma teoremiyle lim g(x,y) = 0 kanıtlanır.
> 
> **Sonuç:** f için (0,0)’da limit yoktur; g için sıkıştırma teoremiyle limit 0’dır

## 📝 Test soruları (12)
### T1. ln(9−x²−y²) fonksiyonunun tanım kümesi hangisidir? · _kolay_
A) x²+y² ≤ 9  
B) x²+y² ≥ 9  
C) x²+y² > 9  
D) x²+y² < 9

> [!success]- Cevap
> **D) x²+y² < 9** — Logaritmanın içi kesinlikle pozitif olmalı: 9−x²−y² > 0. Yarıçapı 3 olan açık disk bulunur; çember dâhil değildir.

### T2. (x,y) → (1,−1) iken 2x² + xy − y limitinin değeri nedir? · _kolay_
A) 0  
B) 2  
C) 3  
D) 4

> [!success]- Cevap
> **B) 2** — Polinom her yerde süreklidir; doğrudan yerine koyabiliriz. 2·1² + 1·(−1) − (−1) = 2.

### T3. İki değişkenli limit için hangi ifade doğrudur? · _kolay_
A) İki yol farklı sonuç verirse limit yoktur.  
B) Eksenlerde sonuç aynıysa limit vardır.  
C) Fonksiyon orijinde tanımlıysa limit vardır.  
D) Her doğruyu denemek her zaman yeterlidir.

> [!success]- Cevap
> **A) İki yol farklı sonuç verirse limit yoktur.** — İki farklı yol limiti, limitin yokluğu için yeterlidir. Aynı sonuç veren yollar ise eğrisel yaklaşımları dışlamaz; varlık için genel bir gerekçe gerekir.

### T4. f = x²y/(x²+y²) orijin dışında tanımlı. Orijinde süreklilik için f(0,0) ne seçilmeli? · _orta_
A) 1  
B) 1/2  
C) 0  
D) Hiçbir değer işe yaramaz

> [!success]- Cevap
> **C) 0** — |f| ≤ |y| olduğundan limit 0'dır. Süreklilik için noktadaki değer de 0 olmalıdır.

### T5. f(x,y) = arcsin(x² + y² − 3) fonksiyonunun tanım kümesi hangisidir? · _orta_
A) x² + y² ≤ 4  
B) 2 ≤ x² + y² ≤ 4  
C) 2 < x² + y² < 4  
D) x² + y² ≥ 2

> [!success]- Cevap
> **B) 2 ≤ x² + y² ≤ 4** — −1 ≤ x² + y² − 3 ≤ 1 eşitsizliğine 3 eklenince 2 ≤ x² + y² ≤ 4 kapalı halkası elde edilir.

### T6. Kutupsal dönüşüm sonrası |f(r cos θ, r sin θ)| ≤ 5r² elde edilirse (x,y) → (0,0) limiti hakkında ne söylenir? · _zor_
A) θ’ya bağlıdır, limit yoktur  
B) Sadece doğrusal yollarda 0’dır  
C) Sıkıştırma ile limit 0’dır  
D) 5’tir

> [!success]- Cevap
> **C) Sıkıştırma ile limit 0’dır** — Üst sınır 5r² açılardan bağımsızdır ve r → 0⁺ iken 0’a gider; dolayısıyla tüm yaklaşma yollarında limit 0’dır.

### T7. f(x,y) = √(y − x²) fonksiyonunun doğal tanım kümesi hangisidir? · _kolay_
A) y ≥ x² (sınır parabolü dâhil)  
B) y > x² (sınır parabolü hariç)  
C) y ≤ x²  
D) x² + y² ≥ 0

> [!success]- Cevap
> **A) y ≥ x² (sınır parabolü dâhil)** — Karekök içi negatif olamayacağından y − x² ≥ 0, yani y ≥ x² (parabol sınırı dâhil olmak üzere üst bölgesi) gerekir.

### T8. f(x,y) = x² + 4y² fonksiyonunun k = 4 için seviye eğrisi hangi geometrik şekildir? · _kolay_
A) Yarıçapı 2 olan çember  
B) y = x² parabolü  
C) Yarı eksenleri 2 ve 1 olan elips  
D) İki kesişen doğru

> [!success]- Cevap
> **C) Yarı eksenleri 2 ve 1 olan elips** — x² + 4y² = 4 denklemi 4’e bölündüğünde x²/4 + y²/1 = 1 elde edilir; bu merkezi orijinde, yarı eksenleri 2 ve 1 olan bir elipstir.

### T9. lim[(x,y)→(0,0)] sin(x² + y²) / (x² + y²) limitinin değeri nedir? · _orta_
A) 0  
B) 1  
C) 2  
D) Limit yoktur

> [!success]- Cevap
> **B) 1** — u = x² + y² değişken dönüşümüyle (x,y) → (0,0) iken u → 0⁺ olur ve temel tek değişkenli limit lim[u→0⁺] (sin u)/u = 1 bulunur.

### T10. f(x,y) = (x² − y²) / (x² + y²) fonksiyonu için (x,y) → (0,0) limiti hakkında ne söylenebilir? · _orta_
A) Limit 0’dır  
B) Limit 1’dir  
C) Limit −1’dir  
D) x ve y eksenleri farklı sonuç verdiğinden limit yoktur

> [!success]- Cevap
> **D) x ve y eksenleri farklı sonuç verdiğinden limit yoktur** — y = 0 (x ekseni) boyunca f(x,0) = x²/x² = 1; x = 0 (y ekseni) boyunca f(0,y) = −y²/y² = −1 çıkar. İki yol farklı sonuç verdiğinden limit yoktur.

### T11. f(x,y) = (x² y) / (x⁴ + y²) fonksiyonu için tüm doğrusal y = mx yolları boyunca (x,y) → (0,0) limiti 0 çıkar. Buna göre orijindeki gerçek limit nedir? · _zor_
A) Tüm doğrusal yollar 0 verdiğinden limit 0’dır  
B) Sıkıştırma teoremiyle limit 1/2’dir  
C) y = x² parabolü boyunca 1/2 çıktığından limit yoktur  
D) Kutupsal dönüşümle limit ∞’dur

> [!success]- Cevap
> **C) y = x² parabolü boyunca 1/2 çıktığından limit yoktur** — Doğrusal yollarda 0 çıkması varlık kanıtı değildir. y = x² parabolik yolu seçildiğinde f(x, x²) = x⁴ / (2x⁴) = 1/2 ≠ 0 elde edilir; dolayısıyla limit yoktur.

### T12. f(x,y) = (x² y) / (x² + y⁴) fonksiyonu için (x,y) → (0,0) limiti hakkında hangisi doğrudur? · _zor_
A) 0 ≤ x²/(x² + y⁴) ≤ 1 olduğundan |f(x,y)| ≤ |y| elde edilir ve limit 0’dır  
B) x = y² yolu boyunca 1/2 çıktığından limit yoktur  
C) Payın derecesi 3, paydanın derecesi 4 olduğundan limit ∞’dur  
D) Yalnız y = 0 boyunca tanımlı olduğundan limit incelenemez

> [!success]- Cevap
> **A) 0 ≤ x²/(x² + y⁴) ≤ 1 olduğundan |f(x,y)| ≤ |y| elde edilir ve limit 0’dır** — (x,y) ≠ (0,0) için x² ≥ 0 ve y⁴ ≥ 0 olduğundan 0 ≤ x²/(x² + y⁴) ≤ 1 kesri daima sınırlıdır. Bu nedenle 0 ≤ |f(x,y)| ≤ |y| → 0 olup sıkıştırma teoremiyle limit 0’dır.
