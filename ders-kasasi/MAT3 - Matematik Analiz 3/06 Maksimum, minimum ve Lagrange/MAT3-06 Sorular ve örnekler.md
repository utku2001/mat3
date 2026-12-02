---
ders: MAT3
modul: "[[MAT3-06 Maksimum, minimum ve Lagrange]]"
tags: [mat3, sorular]
---
# Maksimum, minimum ve Lagrange · Sorular ve örnekler

> Modül: [[MAT3-06 Maksimum, minimum ve Lagrange]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (8)
### S1. Kritik nokta ve ikinci türev testi
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Kapsamı tamamlayan soru tipleri · TAHMİN 13_  
Kayıtlı ders planı · 7. hafta · Kayıtlı ders planını tamamlayan örnek. Paylaşılan defterde örneği yok; kayıtlı sınav öncesi planda yer aldığı için ek hazırlık sorusu.

$f(x,y)=x^3+y^3-3xy$ fonksiyonunun kritik noktalarını sınıflandırın. Bütün düzlemde mutlak maksimum veya minimumu var mı?

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Birinci türevleri sıfırla.** $f_x=3x^2-3y=0$, $f_y=3y^2-3x=0$. Buradan $y=x^2,\ x=y^2$.
> 2. **Sistemin bütün gerçel çözümlerini bul.** Yerine koyunca $x=x^4$, yani $x(x^3-1)=0$. Gerçel kökler 0 ve 1. Karşılık gelen noktalar $(0,0),(1,1)$.
> 3. **Hessian determinantını yaz.** $f_{xx}=6x,f_{yy}=6y,f_{xy}=-3$. $D=36xy-9$. $(0,0)$’da $D=-9<0$, nokta eyerdir.
> 4. **İkinci noktayı sınıflandır.** $(1,1)$’de $D=27>0$ ve $f_{xx}=6>0$. Bu bir yerel minimumdur; fonksiyon değeri $1+1-3=-1$. Yerel maksimum veren kritik nokta yoktur.
> 5. **Mutlak ekstremumu ayrıca araştır.** $y=0$ boyunca $f(x,0)=x^3$, sağa giderken sınırsız artar ve sola giderken sınırsız azalır. Bu yüzden bütün düzlemde mutlak maksimum ve minimum yoktur; bulunan minimum yalnız yereldir.
> 
> **Cevap:** $(0,0)$ eyer; $(1,1)$ yerel minimum ve değeri $-1$. Mutlak maksimum ve minimum yok.

---

### S2. Elips üzerinde Lagrange çarpanları
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Kapsamı tamamlayan soru tipleri · TAHMİN 14_  
Kayıtlı ders planı · 7. hafta · Kayıtlı ders planını tamamlayan örnek. Kısıtlı ekstremum, serbest kritik nokta sorusundan farklı yöntem seçimini ölçer.

$f(x,y)=xy$ fonksiyonunun $x^2+4y^2=4$ elipsi üzerindeki mutlak maksimum ve minimumlarını Lagrange yöntemiyle bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Denklem sistemini kur.** $g=x^2+4y^2-4$. $\nabla f=(y,x)$, $\nabla g=(2x,8y)$. 
>    $$
>    y=2\lambda x,\qquad x=8\lambda y,\qquad x^2+4y^2=4.
>    $$
>    Kısıtta gradyan sıfır olamaz; aksi halde orijin elips üzerinde olmalıydı.
> 2. **Sıfır olasılıklarını ele.** x sıfırsa ilk eşitlik y’yi de sıfır yapar; kısıt bozulur. y sıfırsa ikinci eşitlik aynı çelişkiyi verir. Dolayısıyla adaylarda x ve y sıfır değildir.
> 3. **Çarpanı yok et.** İlk eşitliği x ile, ikinciyi y ile çarp. $xy=2\lambda x^2=8\lambda y^2$. $\lambda=0$ da x ve y’yi sıfır yapacağından $x^2=4y^2$ elde edilir.
> 4. **Dört adayı bul.** Kısıtta $8y^2=4$, yani $y=\pm1/\sqrt2$; $x=\pm\sqrt2$. İşaretlerin dört birleşimi de adaydır; aynı işaretlerde $\lambda=1/4$, zıt işaretlerde $\lambda=-1/4$.
> 5. **Değerleri karşılaştır.** Aynı işaretli iki noktada xy=1, zıt işaretli iki noktada xy=-1. Elips kompakt, fonksiyon sürekli ve tüm düzenli adaylar listelendiği için bunlar mutlak ekstremumlardır.
> 6. **Bir eşitsizlikle doğrula.** $0\le(|x|-2|y|)^2=x^2+4y^2-4|xy|=4-4|xy|$. Buradan $|xy|\le1$; adaylar eşitliği sağladığından sonuç doğrulanır.
> 
> **Cevap:** Maksimum $1$, noktalar $(\sqrt2,1/\sqrt2),(-\sqrt2,-1/\sqrt2)$. Minimum $-1$, noktalar $(\sqrt2,-1/\sqrt2),(-\sqrt2,1/\sqrt2)$.

---

### S3. Elipsin en yüksek ve en alçak noktası
_Başka üniversite sınav/arşiv sorusu · Bilkent · 1. vize, 4_  
[Bilkent MATH116 · 2009 yazı 1. vize ve çözümleri](https://sertoz.bilkent.edu.tr/courses/math116/2009summer/mid1-sol.pdf)

$3x^2+2xy+2y^2+x-7y=7$ elipsinde $y$’nin en büyük ve en küçük olduğu noktaları bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Amaç ve kısıt fonksiyonlarını seç.** Yükseklik $f(x,y)=y$. $g(x,y)=3x^2+2xy+2y^2+x-7y-7=0$. Elips kapalı ve sınırlı olduğu için en büyük ve en küçük yükseklikler alınır. $\nabla g=(6x+2y+1,2x+4y-7)$ yalnızca $(-9/10,11/5)$’te sıfır olur ve bu nokta elips üzerinde değildir.
> 2. **Lagrange denklemlerini yaz.** $(0,1)=\lambda(6x+2y+1,\ 2x+4y-7)$. İkinci bileşen 1 olduğundan $\lambda\ne0$. İlk bileşen $6x+2y+1=0$, yani $x=-(2y+1)/6$ verir.
> 3. **Kısıta geri dön.** $x$’in ifadesini yerine koyup 12 ile çarparsak
>    
>    $$
>    (2y+1)^2-4y(2y+1)+24y^2-2(2y+1)-84y-84=0.
>    $$
>    
>    Terimleri toplayınca $20y^2-88y-85=0$.
> 4. **Kökleri ve eşleşen $x$ değerlerini bul.** Diskriminant $88^2+4\cdot20\cdot85=144\cdot101$. Bu nedenle
>    
>    $$
>    y_\pm=\frac{88\pm12\sqrt{101}}{40}
>    =\frac{22\pm3\sqrt{101}}{10},
>    \qquad
>    x_\pm=\frac{-9\mp\sqrt{101}}{10}.
>    $$
>    
>    $x$ ve $y$ işaretlerinin ters eşleşmesi $x=-(2y+1)/6$’dan gelir.
> 5. **İki adayı karşılaştır.** $y_+>y_-$. Kısıtın sağlandığını görmek için $x_\pm=-(2y_\pm+1)/6$ bağıntısını kullan. Yerine konunca elips denklemi köklerin sağladığı $20y_\pm^2-88y_\pm-85=0$ denklemine dönüyor.
> 
> **Cevap:** En yüksek nokta $\left(\frac{-9-\sqrt{101}}{10},\frac{22+3\sqrt{101}}{10}\right)$. En alçak nokta $\left(\frac{-9+\sqrt{101}}{10},\frac{22-3\sqrt{101}}{10}\right)$.

---

### S4. Dört kritik noktanın sınıflandırılması
_Başka üniversite sınav/arşiv sorusu · Bilkent · 1. vize, 5_  
[Bilkent MATH116 · 2009 yazı 1. vize ve çözümleri](https://sertoz.bilkent.edu.tr/courses/math116/2009summer/mid1-sol.pdf)

$f(x,y)=4x^3+xy^2-2yx^2-x$ için tüm kritik noktaları bul ve sınıflandır.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **İlk türevleri sıfırla.** $f_x=12x^2+y^2-4xy-1$ ve $f_y=2xy-2x^2=2x(y-x)$. İkinci denklem iki durum verir. $x$’e bölmek $x=0$ çözümlerini kaybettirir.
> 2. **Her durumu ilk denkleme koy.** $x=0$ için $y^2-1=0$, noktalar $(0,1),(0,-1)$. $y=x$ için $12x^2+x^2-4x^2-1=9x^2-1=0$, noktalar $(1/3,1/3),(-1/3,-1/3)$.
> 3. **İkinci türev testinin determinantını hesapla.** $f_{xx}=24x-4y,\ f_{yy}=2x,\ f_{xy}=2y-4x$. $D=f_{xx}f_{yy}-f_{xy}^2$. $x=0,\ y=\pm1$ için $f_{yy}=0$, $D=-4$. İki nokta da eyer.
> 4. **Kalan iki noktada $f_{xx}$’in işaretine bak.** $y=x$ iken $f_{xx}=20x$ ve $D=40x^2-4x^2=36x^2$. $x=\pm1/3$ için $D=4>0$. Pozitif $x$’te $f_{xx}>0$ ve yerel minimum, negatif $x$’te $f_{xx}<0$ ve yerel maksimum vardır.
> 
> **Cevap:** Eyer noktaları $(0,\pm1)$. Yerel minimum $(1/3,1/3)$, yerel maksimum $(-1/3,-1/3)$.

---

### S5. Kritik nokta testi ve elips üzerinde mutlak ekstremum
_Başka üniversite sınav/arşiv sorusu · UBC · Aralık 2006 finali, 3(a–b)_  
[UBC MATH 200 · Aralık 2006 finali ve çözümleri](https://www.math.ubc.ca/~feldman/m200/M200sln_06D.pdf)

a) $f(x,y)=x^3-y^3-2xy+6$ için kritik noktaları sınıflandır.

b) $x^2+2y^2=1$ elipsinde $h(x,y)=xy$’nin en büyük ve en küçük değerini Lagrange çarpanlarıyla bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a) Kritik noktaları çıkar.** $f_x=3x^2-2y=0$ den $y=3x^2/2$. Bunu $f_y=-3y^2-2x=0$’da kullan. $-27x^4/4-2x=-x(27x^3+8)/4=0$. Buradan $x=0$ veya $x=-2/3$, karşılık gelen $y$ değerleri 0 ve $2/3$.
> 2. **a) Determinant ve işaretle sınıflandır.** $f_{xx}=6x,\ f_{yy}=-6y,\ f_{xy}=-2$, dolayısıyla $D=-36xy-4$. Orijinde $D=-4$ ve eyer var. $(-2/3,2/3)$’te $D=12$ ve $f_{xx}=-4$ olduğundan yerel maksimum var.
> 3. **b) Lagrange sistemini kur.** $g=x^2+2y^2-1$ için $\nabla g=(2x,4y)$, elips üzerinde sıfır olmaz. $\nabla h=(y,x)$, dolayısıyla $y=2\lambda x,\ x=4\lambda y$. $x$ veya $y$ sıfır olsaydı diğerinin de sıfır olması gerekirdi. Bu, kısıtı sağlamaz.
> 4. **b) Çarpanı yok et ve adayları bul.** İlk denklemi $2y$ ile, ikincisini $x$ ile çarp. $2y^2=4\lambda xy=x^2$. Kısıta koyunca $4y^2=1$, yani $y=\pm1/2$ ve $x=\pm1/\sqrt2$. Dört işaret eşleşmesi de uygundur.
> 5. **b) Aday değerlerini karşılaştır.** Aynı işaretlerde $xy=1/(2\sqrt2)$, zıt işaretlerde $xy=-1/(2\sqrt2)$. Elips üzerinde $h$ sürekli ve elips kapalı, sınırlı olduğundan bu değerler mutlak maksimum ve minimumdur.
> 
> **Cevap:** a) $(0,0)$ eyer, $(-2/3,2/3)$ yerel maksimum. b) En büyük $1/(2\sqrt2)$, en küçük $-1/(2\sqrt2)$.

---

### S6. Kapalı üçgende mutlak maksimum ve minimum
_Başka üniversite sınav/arşiv sorusu · UBC · Örnek 2.9.24_  
[UBC CLP-3 · Maksimum ve minimum, Örnek 2.9.24](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_max.html)

$f(x,y)=xy+2x+y$ fonksiyonunun köşeleri $(0,0),(1,0),(0,2)$ olan dolu üçgen üzerindeki en büyük ve en küçük değerlerini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Adayların nerede olabileceğini belirle.** Fonksiyon sürekli, üçgen kapalı ve sınırlı. Dolayısıyla mutlak ekstremumlar vardır. İç bölgede ekstremum için $f_x=y+2=0$ ve $f_y=x+1=0$ gerekir. Tek aday $(-1,-2)$ üçgenin dışında. Bu nedenle üç kenarı incele.
> 2. **Eksenler üzerindeki kenarlara bak.** $x=0,\ 0\le y\le2$ boyunca $f=y$. $y=0,\ 0\le x\le1$ boyunca $f=2x$. İkisi de artan fonksiyon, bu yüzden adaylar köşelerde ve değerler $0,2,2$.
> 3. **Eğik kenarı tek değişkene indir.** $(0,2)$ ile $(1,0)$ arasındaki doğru $y=2-2x$, $x\in[0,1]$. Yerine koyunca
>    
>    $$
>    g(x)=x(2-2x)+2x+(2-2x)=2+2x-2x^2.
>    $$
>    
>    $g'(x)=2-4x=0$ için $x=1/2$, buradan $y=1$. Aday değeri $g(1/2)=5/2$.
> 4. **Tüm adayları karşılaştır.** Eğik kenarın iki ucunda değer 2, iç adayında $5/2$. Diğer iki kenar $0$ ile $2$ arasında kaldığından genel minimum 0, genel maksimum $5/2$. Maksimum bir köşede değil, kenarın ortasındadır.
> 
> **Cevap:** Minimum $0$, $(0,0)$’da. Maksimum $5/2$, $(1/2,1)$’de.

---

### S7. Elips üzerinde bir noktaya en uzak noktalar
_Başka üniversite sınav/arşiv sorusu · TOBB ETÜ · Türev ve gradyan, 24_  
[TOBB ETÜ MAT102 · Türev, gradyan ve uygulamaları](https://matservis.etu.edu.tr/mat102/calismasorular/turevGradUygulamalari.pdf)

$x^2+y^2/4=1$ elipsinde $P=(-1,0)$’a en uzak noktaları Lagrange çarpanlarıyla bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Uzaklığın karesini hedef seç.** $D=(x+1)^2+y^2$. Karekök artan olduğu için $D$’yi büyütmek uzaklığı da büyütür. Kısıt $g=x^2+y^2/4-1=0$. $\nabla g=(2x,y/2)$ elips üzerinde sıfır olmaz. Elips kapalı ve sınırlı olduğundan en uzak noktalar vardır.
> 2. **Lagrange denklemlerini kur.**
>    
>    $$
>    2(x+1)=2\lambda x,\qquad
>    2y=\frac{\lambda y}{2},\qquad
>    x^2+\frac{y^2}{4}=1.
>    $$
>    
>    İkinci eşitlik için $y=0$ ve $y\ne0$ durumlarını ayrı incele.
> 3. **$y=0$ dalını hesapla.** Kısıttan $x=1$ veya $x=-1$. Bu iki noktada uzaklığın karesi sırasıyla 4 ve 0.
> 4. **$y\ne0$ dalını hesapla.** İkinci denklemi $y$’ye bölünce $\lambda=4$. İlk denklem $x+1=4x$, dolayısıyla $x=1/3$. Kısıt $y^2/4=8/9$ verir ve $y=\pm4\sqrt2/3$. Her iki noktada $D=16/9+32/9=16/3$.
> 5. **Adayları karşılaştır ve sonucu denetle.** $16/3>4$, dolayısıyla en uzak iki nokta $y\ne0$ dalındadır. Kısıttan $y^2=4(1-x^2)$ yazıp yerine koy. $D=-3x^2+2x+5=-3(x-1/3)^2+16/3$ elde edilir ve tepe noktası yine $x=1/3$.
> 
> **Cevap:** En uzak noktalar $(1/3,\pm4\sqrt2/3)$, uzaklık $4/\sqrt3$.

---

### S8. Düzlem üzerinde orijine en yakın nokta
_Başka üniversite sınav/arşiv sorusu · MIT 18.02SC · 2010 Deneme Finali, 7_  
[MIT 18.02SC · 2010 Deneme Finali](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/904c6ca3318bd35307bb65ba3dd0f50e_MIT18_02SC_pracfinal.pdf) · [MIT 18.02SC · Deneme Finali çözümleri](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/a0d43da5e56f31dd1e41e874fe5415d2_MIT18_02SC_pracfinalsol.pdf)

Lagrange çarpanlarını kullanarak $2x+y-z=6$ düzlemi üzerinde orijine en yakın noktayı ve bu en küçük uzaklığı bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Amaç fonksiyonunu ve kısıtı yaz.** $f(x,y,z)=x^2+y^2+z^2$ ve $g(x,y,z)=2x+y-z-6=0$. $\nabla f=(2x,2y,2z)$ ile $\nabla g=(2,1,-1)$ olduğundan Lagrange denklemi $\nabla f=\lambda\nabla g$ şu sistemi verir:
>    
>    $$
>    2x=2\lambda,\qquad 2y=\lambda,\qquad 2z=-\lambda.
>    $$
>    
> 2. **Koordinatları $\lambda$ cinsinden ifade et.** Sistemden $x=\lambda$, $y=\lambda/2$ ve $z=-\lambda/2$ elde edilir.
> 3. **Kısıt denkleminde yerine koyup $\lambda$’yı bul.**
>    
>    $$
>    2(\lambda)+\frac{\lambda}{2}-\left(-\frac{\lambda}{2}\right)=6
>    \quad\Longrightarrow\quad 3\lambda=6
>    \quad\Longrightarrow\quad \lambda=2.
>    $$
>    
>    Buradan en yakın aday nokta $(x,y,z)=(2,1,-1)$ olur.
> 4. **Minimum uzaklığı hesapla ve formülle doğrula.** Nokta düzlemdedir: $2(2)+1-(-1)=6$. Orijine uzaklık
>    
>    $$
>    d=\sqrt{2^2+1^2+(-1)^2}=\sqrt6.
>    $$
>    
>    Düzlem sınırsız olduğundan $\|(x,y,z)\|\to\infty$ iken $f\to\infty$; dolayısıyla tek aday mutlak minimumdur. Nokta–düzlem uzaklık formülü de $|0-6|/\sqrt{2^2+1^2+(-1)^2}=6/\sqrt6=\sqrt6$ vererek sonucu doğrular.
> 
> **Cevap:** En yakın nokta $(2,1,-1)$, en küçük uzaklık $\sqrt6$.

## 🧩 Çözümlü örnekler (5)
### Ö1. Kritik noktadan minimuma
f(x,y) = x² + 2y² − 4x + 8y fonksiyonunun kritik noktasını ve türünü bul.

> [!example]- Çözüm
> 1. Önce kısmi türevleri al: fₓ = 2x−4, fᵧ = 4y+8.
> 2. İkisini de sıfıra eşitle: x = 2 ve y = −2.
> 3. İkinci türevler fₓₓ = 2, fᵧᵧ = 4, fₓᵧ = 0; D = 8.
> 4. D > 0 ve fₓₓ > 0 olduğundan nokta yerel minimumdur.
> 5. f(2,−2) = −12. Tam kare biçimi f = (x−2)²+2(y+2)²−12 olduğu için aynı zamanda mutlak minimumdur.
> 
> **Sonuç:** (2,−2) noktasında mutlak minimum; minimum değer −12

### Ö2. Çember üzerinde en büyük ve en küçük
f(x,y) = x+y fonksiyonunun x²+y² = 2 kısıtı üzerindeki mutlak ekstremumlarını bul.

> [!example]- Çözüm
> 1. Kısıt kapalı ve sınırlı çemberdir; f sürekli olduğundan iki uç değere de ulaşır.
> 2. ∇f = (1,1), ∇g = (2x,2y). Çemberde ∇g sıfır değildir.
> 3. 1 = 2λx ve 1 = 2λy; λ sıfır olamayacağı için x = y.
> 4. Kısıtta yerine koy: 2x² = 2; adaylar (1,1) ve (−1,−1).
> 5. f(1,1) = 2, f(−1,−1) = −2. Bütün düzenli adaylar karşılaştırıldı.
> 
> **Sonuç:** Mutlak maksimum 2: (1,1); mutlak minimum −2: (−1,−1)

### Ö3. Dikdörtgenler prizmasının en büyük hacmi
x, y, z > 0 olmak üzere x + 2y + 3z = 18 düzlemiyle birinci sekizliden kesilen en büyük hacimli xyz prizmasının boyutlarını ve hacmini bul.
$$
\begin{aligned}yz=\lambda,\ xz=2\lambda,\ xy=3\lambda\ &\Longrightarrow\ x=2y=3z\\ x+x+x=18\ &\Longrightarrow\ (x,y,z)=(6,3,2),\quad V_{\max}=36\end{aligned}
$$

> [!example]- Çözüm
> 1. Amaç V(x,y,z) = xyz, kısıt g(x,y,z) = x + 2y + 3z = 18. x, y, z ≥ 0 kapalı üçgeninde sınırda V = 0, içeride V > 0 olduğundan maksimum mutlaka iç bölgededir.
> 2. ∇V = λ∇g denklemleri: yz = λ, xz = 2λ, xy = 3λ.
> 3. İlk denklemi x, ikinciyi y, üçüncüyü z ile çarp: xyz = λx = 2λy = 3λz. İç bölgede xyz > 0 olduğundan λ ≠ 0 ve x = 2y = 3z elde edilir.
> 4. Kısıt denkleminde 2y = x ve 3z = x koy: x + x + x = 18 ⇒ x = 6, buradan y = 3 ve z = 2. Maksimum hacim V = 6·3·2 = 36.
> 
> **Sonuç:** (x,y,z) = (6,3,2) noktasında maksimum hacim 36

### Ö4. Kapalı disk üzerinde mutlak maksimum ve minimum · _orta_
f(x,y) = x² + 2y² − 2x fonksiyonunun D: x² + y² ≤ 4 kapalı diski üzerindeki mutlak maksimum ve mutlak minimum değerlerini bul.
$$
\begin{aligned}
\text{İç bölge: }\nabla f&=(2x-2,\,4y)=(0,0)\ \Longrightarrow\ (1,0)\in D^\circ,\quad f(1,0)=-1 \\
\text{Sınır }(y^2=4-x^2):\ h(x)&=-x^2-2x+8,\quad x\in[-2,2],\quad h'(x)=0\Rightarrow x=-1 \\
f(-1,\pm\sqrt{3})&=9,\qquad f(-2,0)=8,\qquad f(2,0)=0
\end{aligned}
$$

> [!example]- Çözüm
> 1. İç kritik noktaları bul: fₓ = 2x − 2 = 0 ⇒ x = 1 ve fᵧ = 4y = 0 ⇒ y = 0. Nokta (1, 0), 1² + 0² = 1 < 4 koşuluyla diskin içindedir ve f(1, 0) = −1 değerini alır.
> 2. Sınır çemberi x² + y² = 4 üzerinde y² = 4 − x² (−2 ≤ x ≤ 2) yerine yazarak tek değişkenli h(x) = x² + 2(4 − x²) − 2x = −x² − 2x + 8 fonksiyonunu elde et.
> 3. h′(x) = −2x − 2 = 0 ⇒ x = −1 sınır içi adayıdır; y² = 3 ⇒ (−1, ±√3) noktalarında f(−1, ±√3) = 9 bulunur.
> 4. Aralık uç noktalarını da kontrol et: x = −2 ⇒ (−2, 0)’da f = 8 ve x = 2 ⇒ (2, 0)’da f = 0. Tüm adaylar karşılaştırılarak mutlak uç değerler belirlenir.
> 
> **Sonuç:** Mutlak minimum f(1, 0) = −1; mutlak maksimum f(−1, ±√3) = 9

### Ö5. İki kısıtlı Lagrange çarpanları (silindir–düzlem kesiti) · _zor_
x² + y² = 5 silindiri ile x + y + z = 1 düzleminin kesişim elipsi üzerinde f(x,y,z) = x + 2y + 3z fonksiyonunun mutlak maksimum ve minimum değerlerini iki kısıtlı Lagrange yöntemiyle bul.
$$
\begin{aligned}
(1,2,3)&=\lambda(2x,2y,0)+\mu(1,1,1)\ \Longrightarrow\ \mu=3,\quad x=-\frac{1}{\lambda},\quad y=-\frac{1}{2\lambda} \\
x^2+y^2&=5\ \Longrightarrow\ \frac{1}{\lambda^2}+\frac{1}{4\lambda^2}=5\ \Longrightarrow\ \lambda=\pm\frac12 \\
\lambda=\frac12&:\ (-2,-1,4)\Rightarrow f=8;\qquad \lambda=-\frac12:\ (2,1,-2)\Rightarrow f=-2
\end{aligned}
$$

> [!example]- Çözüm
> 1. Kısıtları g(x,y,z) = x² + y² = 5 ve h(x,y,z) = x + y + z = 1 olarak tanımla; gradyanlar ∇f = (1, 2, 3), ∇g = (2x, 2y, 0) ve ∇h = (1, 1, 1) olur.
> 2. ∇f = λ∇g + μ∇h vektör eşitliğinin üçüncü bileşeninden doğrudan 3 = μ, ilk iki bileşeninden ise 2λx = −2 (λx = −1) ve 2λy = −1 (λy = −1/2) elde edilir.
> 3. λ ≠ 0 olduğundan x = −1/λ ve y = −1/(2λ) ifadelerini x² + y² = 5 silindir denkleminde yerine yaz: 5/(4λ²) = 5 ⇒ λ = ±1/2.
> 4. λ = 1/2 için (−2, −1, 4) noktasında f = 8, λ = −1/2 için (2, 1, −2) noktasında f = −2 elde edilir; kesişim elipsi kompakt olduğundan bunlar mutlak maksimum ve minimumdur.
> 
> **Sonuç:** Mutlak maksimum f(−2, −1, 4) = 8; mutlak minimum f(2, 1, −2) = −2

## 📝 Test soruları (12)
### T1. f(x,y) = x²+y²−2x+4y fonksiyonunun kritik noktası hangisidir? · _kolay_
A) (−1,2)  
B) (1,−2)  
C) (2,−4)  
D) (0,0)

> [!success]- Cevap
> **B) (1,−2)** — fₓ = 2x−2 = 0 ile x = 1; fᵧ = 2y+4 = 0 ile y = −2. İki koşul aynı anda sağlanmalıdır.

### T2. Bir kritik noktada D < 0 ise ikinci türev testi ne söyler? · _kolay_
A) Yerel minimum  
B) Yerel maksimum  
C) Eyer noktası  
D) Mutlak minimum

> [!success]- Cevap
> **C) Eyer noktası** — D negatif olduğunda yüzey farklı yönlerde farklı biçimde değişir; nokta eyerdir. D = 0 durumunda ise test sonuç vermez.

### T3. f(x,y) = x²+y² için x²+y² ≤ 4 kapalı diski üzerindeki mutlak maksimum değer kaçtır? · _kolay_
A) 0  
B) 2  
C) 4  
D) 8

> [!success]- Cevap
> **C) 4** — İç kritik nokta orijinde değer 0’dır. Sınır çemberinde x²+y² = 4 olduğundan f = 4. Bütün disk için 0 ≤ f ≤ 4.

### T4. f = x+y ve x²+y² = 2 için Lagrange sistemine hangi denklem mutlaka eklenmelidir? · _orta_
A) x+y = 0  
B) x²+y² = 2  
C) λ = 0  
D) x = 0

> [!success]- Cevap
> **B) x²+y² = 2** — ∇f = λ∇g yalnız paralellik koşuludur. Adayların izin verilen eğri üzerinde kalması için kısıt denklemi x²+y² = 2 de çözülmelidir.

### T5. Bir yüzeye en yakın noktayı bulurken karekök yerine mesafenin karesi D² = (x−x₀)²+(y−y₀)²+(z−z₀)² neden kullanılır? · _orta_
A) Uzaklık negatif çıkabileceği için  
B) D ≥ 0 iken D ve D² aynı noktalarda ekstremum alır, ayrıca karekök türevi kalkar  
C) Lagrange çarpanını sıfıra eşitlemek için  
D) Sadece iki değişkende geçerli olduğu için

> [!success]- Cevap
> **B) D ≥ 0 iken D ve D² aynı noktalarda ekstremum alır, ayrıca karekök türevi kalkar** — t ↦ t² fonksiyonu t ≥ 0 için kesin artandır; dolayısıyla D²’yi minimum yapan nokta D’yi de minimum yapar ve kısmi türevler çok daha kolay alınır.

### T6. x,y,z > 0 ve x + y + z = 12 koşulu altında f(x,y,z) = xyz en çok kaç olur? · _zor_
A) 12  
B) 36  
C) 64  
D) 144

> [!success]- Cevap
> **C) 64** — yz = λ, xz = λ, xy = λ sisteminden x = y = z bulunur. 3x = 12 ise x = y = z = 4; maksimum değer 4·4·4 = 64.

### T7. f(x,y) = −x² − 3y² + 4x + 6y − 1 fonksiyonunun tek kritik noktası olan (2, 1) noktası ne tür bir noktadır? · _kolay_
A) Yerel minimum  
B) Yerel maksimum  
C) Eyer noktası  
D) Test sonuçsuz (D = 0)

> [!success]- Cevap
> **B) Yerel maksimum** — fₓₓ = −2, fᵧᵧ = −6 ve fₓᵧ = 0 olduğundan D = (−2)(−6) − 0 = 12 > 0 ve fₓₓ = −2 < 0’dır; bu nedenle (2, 1) yerel maksimumdur.

### T8. g(x,y) = c kısıtı altında f(x,y) fonksiyonunun Lagrange çarpanı koşulu ∇f = λ∇g geometrik olarak ne ifade eder? · _kolay_
A) ∇f ile ∇g birbirine diktir  
B) f ile g aynı sabit değere eşittir  
C) Kısıt eğrisinin eğimi sıfırdır  
D) f’nin seviye eğrisi ile g(x,y) = c kısıt eğrisi o noktada birbirine teğettir

> [!success]- Cevap
> **D) f’nin seviye eğrisi ile g(x,y) = c kısıt eğrisi o noktada birbirine teğettir** — Gradyanlar ilgili seviye eğrilerine diktir. ∇f ile ∇g’nin paralel olması, f(x,y) = k seviye eğrisi ile g(x,y) = c kısıt eğrisinin aynı teğet doğrusunu paylaştığını (birbirine teğet olduğunu) gösterir.

### T9. f(x,y) = x³ + y³ − 3xy fonksiyonunun kaç tane kritik noktası vardır ve bunların türleri nedir? · _orta_
A) 2 kritik nokta: (0,0) eyer, (1,1) yerel minimum  
B) 2 kritik nokta: ikisi de yerel minimum  
C) 1 kritik nokta: (0,0) eyer  
D) 2 kritik nokta: (0,0) yerel maksimum, (1,1) eyer

> [!success]- Cevap
> **A) 2 kritik nokta: (0,0) eyer, (1,1) yerel minimum** — 3x² − 3y = 0 ve 3y² − 3x = 0 sisteminden (0,0) ve (1,1) bulunur. D = 36xy − 9 değeri (0,0)’da −9 < 0 (eyer), (1,1)’de 27 > 0 ve fₓₓ = 6 > 0 (yerel minimum) verir.

### T10. f(x,y) = x² + 2y² fonksiyonunun x² + y² = 1 birim çemberi üzerindeki mutlak maksimum ve minimum değerleri nedir? · _orta_
A) Min = 0, Max = 2  
B) Min = 1, Max = 3  
C) Min = 1, Max = 2  
D) Min = −1, Max = 2

> [!success]- Cevap
> **C) Min = 1, Max = 2** — Çember üzerinde x² + y² = 1 olduğundan f(x,y) = 1 + y² yazılır. 0 ≤ y² ≤ 1 aralığında mutlak minimum (±1, 0)’da 1, mutlak maksimum (0, ±1)’de 2 bulunur.

### T11. f(x,y) = x⁴ + y⁴ − 2x²y² = (x² − y²)² fonksiyonunun (0, 0) kritik noktasında ikinci türev testi D = 0 verir. Doğrudan işaret analizi ne gösterir? · _zor_
A) D = 0 çıktığından (0,0)’da ekstremum yoktur  
B) (0,0) bir eyer noktasıdır  
C) (0,0) bir yerel maksimumdur  
D) Her (x,y) için f(x,y) ≥ 0 = f(0,0) olduğundan (0,0) yerel ve mutlak minimumdur

> [!success]- Cevap
> **D) Her (x,y) için f(x,y) ≥ 0 = f(0,0) olduğundan (0,0) yerel ve mutlak minimumdur** — D = 0 olduğunda ikinci türev testi sonuçsuzdur; ekstremum yok demek değildir. f(x,y) = (x² − y²)² ≥ 0 = f(0,0) tüm ℝ²’de geçerli olduğundan orijin yerel ve mutlak minimumdur.

### T12. İki kısıtlı Lagrange probleminde g(x,y,z) = c₁ ve h(x,y,z) = c₂ yüzeylerinin kesişim eğrisi üzerinde f(x,y,z)’nin ekstremumu aranırken (∇g × ∇h ≠ 0) gerekli vektör koşulu hangisidir? · _zor_
A) ∇f = λ(∇g × ∇h)  
B) ∇f = λ∇g + μ∇h ve g = c₁, h = c₂  
C) ∇f · (∇g + ∇h) = 0  
D) ∇f = λ∇g ve ∇h = 0

> [!success]- Cevap
> **B) ∇f = λ∇g + μ∇h ve g = c₁, h = c₂** — Kesişim eğrisinin teğetine dik olan ∇f vektörü, normal düzlemi geren ∇g ve ∇h vektörlerinin doğrusal bileşimi olmalıdır: ∇f = λ∇g + μ∇h (iki kısıt denklemiyle birlikte).
