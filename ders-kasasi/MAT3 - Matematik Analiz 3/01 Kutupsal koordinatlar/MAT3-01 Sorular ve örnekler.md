---
ders: MAT3
modul: "[[MAT3-01 Kutupsal koordinatlar]]"
tags: [mat3, sorular]
---
# Kutupsal koordinatlar · Sorular ve örnekler

> Modül: [[MAT3-01 Kutupsal koordinatlar]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (16)
### S1. Kutupsal koordinatlarda üç bölge
_⭐ Hocanın defter sorusu (öncelikli) · 1_

Verilen kutupsal koordinat koşullarını sağlayan noktaların grafiğini çiz.

$$
\begin{aligned}
\text{a)}\;&1\le r<2,\quad 0\le\theta\le\pi/2,\\
\text{b)}\;&-3\le r\le2,\quad \theta=\pi/4,\\
\text{c)}\;&2\pi/3\le\theta\le5\pi/6,\quad r\in\mathbb R.
\end{aligned}
$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Kutupsal koordinatları düzleme aktar.** $x=r\cos\theta$ ve $y=r\sin\theta$ olduğundan orijine uzaklık $\sqrt{x^2+y^2}=|r|$. $r>0$ iken $\theta$ yönünde, $r<0$ iken $\theta+\pi$ yönünde ilerleriz. $r=0$ her açı için orijini verir.
> 2. **a) Çeyrek halkanın sınırlarını belirle.** $0\le\theta\le\pi/2$, pozitif $x$ ekseninden pozitif $y$ eksenine kadar olan açıları kapsar. Bu aralıkta $x,y\ge0$ ve $r=\sqrt{x^2+y^2}$ olduğundan bölgeyi şöyle de yazabiliriz.
>    
>    $$
>    x\ge0,\qquad y\ge0,\qquad 1\le x^2+y^2<4.
>    $$
>    
>    İç yay $r=1$ dahildir. Dış yay $r=2$ hariçtir. Eksenler üzerindeki parçalar $1\le r<2$ boyunca bölgeye dahildir. Çizimde dış yayı kesikli, eksenlerdeki dış uçları boş noktayla göster.
> 3. **b) Sabit açıyı yerine koy ve uçları bul.** $\cos(\pi/4)=\sin(\pi/4)=1/\sqrt2$, dolayısıyla
>    
>    $$
>    (x,y)=\left(\frac r{\sqrt2},\frac r{\sqrt2}\right).
>    $$
>    
>    Buradan $x=y$ çıkar. $r=-3$ için uç $(-3/\sqrt2,-3/\sqrt2)$, $r=2$ için uç $(\sqrt2,\sqrt2)$ olur. $r$ bu iki değer arasında değiştikçe iki ucu da dahil olan doğru parçasını tarar. Parça $r=0$ için orijinden geçer.
> 4. **c) Pozitif ve negatif yarıçapı ayrı çiz.** $r>0$ iken $2\pi/3$ ile $5\pi/6$, yani $120^\circ$ ile $150^\circ$ arasındaki ışınlar ikinci bölgededir. $r<0$ iken aynı uzaklıkta karşı yöne geçilir ve açı aralığı
>    
>    $$
>    [\,2\pi/3+\pi,\ 5\pi/6+\pi\,]=[\,5\pi/3,\ 11\pi/6\,]
>    $$
>    
>    olur. Bu açılar dördüncü bölgededir. Örneğin $\theta=2\pi/3$ ve $r=-2$ için $(x,y)=(1,-\sqrt3)$ elde edilir. Açıların uçları dahil, $|r|$ ise sınırsızdır. Her iki sektörü sınır ışınlarıyla birlikte çiz ve orijini de bölgeye dahil et.

---

### S2. Çember içinde, kardiyoid dışında kalan alan
_⭐ Hocanın defter sorusu (öncelikli) · 2_

$a>0$ için $r=a(1+\cos\theta)$ kardiyoidinin dışında ve $r=a$ çemberinin içinde kalan bölgenin alanını bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Kesişim açılarını bul.** İki eğrinin aynı ışın üzerinde kesişmesi için yarıçaplarının eşit olması gerekir. $a>0$ olduğundan $a(1+\cos\theta)=a$ eşitliğini $a$’ya bölüp $\cos\theta=0$ buluruz. $0\le\theta<2\pi$ aralığında çözümler $\pi/2$ ve $3\pi/2$, kesişim noktaları $(0,a)$ ve $(0,-a)$ olur.
> 2. **Her ışında iç ve dış sınırı seç.** Çemberin içinde kalmak için $r\le a$, kardiyoidin dışında kalmak için $r\ge a(1+\cos\theta)$ gerekir. İkisi birden ancak $\cos\theta\le0$ iken sağlanır. Bu yüzden taralı bölge $\pi/2\le\theta\le3\pi/2$ arasındadır. Örneğin $\theta=\pi$ için kardiyoidin yarıçapı 0’dır ve ışın üzerindeki $0\le r\le a$ parçası bölgeye girer.
> 3. **İki sektörün alanını çıkar.** Küçük bir $d\theta$ açısında yarıçapı $R$ olan sektörün alanı $\tfrac12R^2\,d\theta$ olur. Bu yüzden çemberin sektöründen kardiyoidin sektörünü çıkarırız. Eğriler $x$ eksenine göre simetrik olduğundan üst yarıyı $\pi/2\le\theta\le\pi$ aralığında hesaplayıp ikiyle çarparız.
>    
>    $$
>    \begin{aligned}
>    A&=2\cdot\frac12\int_{\pi/2}^{\pi}
>    \bigl[a^2-a^2(1+\cos\theta)^2\bigr]\,d\theta\\
>    &=a^2\int_{\pi/2}^{\pi}(-2\cos\theta-\cos^2\theta)\,d\theta.
>    \end{aligned}
>    $$
>    
> 4. **İntegralleri sınırlarıyla hesapla.** İlk terimin integrali için $\sin\pi=0$ ve $\sin(\pi/2)=1$. İkinci terimde $\cos^2\theta=(1+\cos 2\theta)/2$ kullan.
>    
>    $$
>    \begin{aligned}
>    \int_{\pi/2}^{\pi}-2\cos\theta\,d\theta
>    &=[-2\sin\theta]_{\pi/2}^{\pi}=0-(-2)=2,\\
>    \int_{\pi/2}^{\pi}\cos^2\theta\,d\theta
>    &=\left[\frac{\theta}{2}+\frac{\sin 2\theta}{4}\right]_{\pi/2}^{\pi}
>    =\frac{\pi}{2}-\frac{\pi}{4}=\frac{\pi}{4}.
>    \end{aligned}
>    $$
>    
> 5. **Alanı çizimle kontrol et.** $2-\pi/4\approx1{,}215$, dolayısıyla alan pozitiftir ve şekilde bölgeyi içine alan yarım çemberin alanı $\pi a^2/2$’den küçüktür.
> 
> **Cevap:** 
> $$
> A=a^2\left(2-\frac{\pi}{4}\right).
> $$
> 

---

### S3. Kutupsal bölgede işaret ve sınır okuma
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Öncelikli soru tipleri · TAHMİN 01_  
Defter · 1. soru · Defterde doğrudan örneği var. Açı, negatif yarıçap ve açık sınır aynı soruda değiştirilebilir.

Aşağıdaki kümeleri çizimlerini tarif ederek ve sınırlarını belirterek göster. 
$$
\begin{aligned}\text{a)}\;&1<r\le3,\quad-\pi/2\le\theta\le0,\\\text{b)}\;&-2\le r\le3,\quad\theta=2\pi/3,\\\text{c)}\;&\pi/3\le\theta\le\pi/2,\quad r\in\mathbb R.\end{aligned}
$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a) Açıyı yerleştir.** Negatif açılar saat yönünde ölçülür. $[-\pi/2,0]$ dördüncü bölgedir. Pozitif yarıçap nedeniyle $x\ge0,y\le0$.
> 2. **a) Yayların dahil oluşunu belirle.** Bölge $x\ge0,y\le0,\ 1<x^2+y^2\le9$. İç yay kesikli, dış yay sürekli çizilir. Eksen parçalarında yarıçapı 1 olan uçlar boş, 3 olan uçlar doludur.
> 3. **b) Uç noktaları hesapla.** $\cos(2\pi/3)=-1/2,\sin(2\pi/3)=\sqrt3/2$. Dolayısıyla $(x,y)=(-r/2,\sqrt3r/2)$. $r=-2$ için $(1,-\sqrt3)$, $r=3$ için $(-3/2,3\sqrt3/2)$. İki ucu dahil doğru parçası $y=-\sqrt3x$ üzerindedir.
> 4. **c) İki yönü ayrı tara.** Pozitif yarıçaplar $[\pi/3,\pi/2]$ sektörünü, negatifler açıya $\pi$ eklenmesiyle $[4\pi/3,3\pi/2]$ sektörünü oluşturur. İkisi sınırsızdır; sınır ışınları ve orijin dahildir.
> 5. **Örnek noktalarla kontrol et.** a için $(2,0)$ içeride, $(1,0)$ dışarıdadır. b için $r=0$ orijini verir. c için $r=-2,\theta=\pi/2$ noktası $(0,-2)$ olduğundan negatif y ışını da taranmalıdır.
> 
> **Cevap:** a) Dördüncü bölgede $1<x^2+y^2\le9$. b) $(1,-\sqrt3)$ ile $(-3/2,3\sqrt3/2)$ arasındaki kapalı parça. c) $[\pi/3,\pi/2]$ ve $[4\pi/3,3\pi/2]$ yönlerinde iki kapalı sektör.

---

### S4. Kardiyoid içinde, çember dışında alan
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Öncelikli soru tipleri · TAHMİN 02_  
Defter · 2. soru · Defterde doğrudan örneği var. Defterdeki iç/dış koşulunun ters çevrilmesi yöntem seçimini sınar.

$r=1+\cos\theta$ kardiyoidinin içinde ve $r=1$ çemberinin dışında kalan alanı bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Kesişim açılarını bul.** $1+\cos\theta=1$ eşitliği $\cos\theta=0$ verir. Kesişimler $(0,1)$ ve $(0,-1)$.
> 2. **Radyal aralığı yaz.** $1\le r\le1+\cos\theta$ ancak $\cos\theta\ge0$ iken vardır. Tek aralık olarak $[-\pi/2,\pi/2]$ seçebiliriz. Bölge sağ yarı düzlemdedir.
> 3. **Simetriyle alanı kur.** Üst ve alt parçalar eşittir. 
>    $$
>    A=2\cdot\frac12\int_0^{\pi/2}\big[(1+\cos\theta)^2-1\big]d\theta=\int_0^{\pi/2}(2\cos\theta+\cos^2\theta)d\theta.
>    $$
>    
> 4. **İntegrali hesapla.** $\int_0^{\pi/2}2\cos\theta\,d\theta=2$. $\cos^2\theta=(1+\cos2\theta)/2$ ile diğer integral $[\theta/2+\sin2\theta/4]_0^{\pi/2}=\pi/4$.
> 5. **İşareti ve büyüklüğü kontrol et.** $A=2+\pi/4>0$. Kardiyoidin toplam alanı $\tfrac12\int_0^{2\pi}(1+\cos\theta)^2d\theta=3\pi/2$; bulunan alan bu toplamdan küçüktür. $\theta=0$ ışınında $1\le r\le2$ olması da bölgeyle uyumludur.
> 
> **Cevap:** 
> $$
> A=2+\frac\pi4.
> $$
> 

---

### S5. Kutupsal eğrinin uzunluğu ve teğet eğimi
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Kapsamı tamamlayan soru tipleri · TAHMİN 07_  
Kayıtlı ders planı · 1. hafta; defter · kardiyoid sorusu · Kayıtlı ders planını tamamlayan örnek. Alan dışında uzunluk ve teğet sorusu da kutupsal eğri bilgisini ölçer.

$r=1-\cos\theta$ kardiyoidinin bir tam turdaki uzunluğunu ve $\theta=\pi/2$ noktasındaki teğet doğrusunu bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Yay uzunluğunun içini sadeleştir.** $r'=\sin\theta$. 
>    $$
>    r^2+(r')^2=(1-\cos\theta)^2+\sin^2\theta=2-2\cos\theta=4\sin^2(\theta/2).
>    $$
>    
> 2. **Mutlak değerin işaretini belirle.** $0\le\theta\le2\pi$ iken $0\le\theta/2\le\pi$, dolayısıyla sinüs negatif değildir. Karekök $2\sin(\theta/2)$ olur.
> 3. **Uzunluğu hesapla.** 
>    $$
>    L=\int_0^{2\pi}2\sin(\theta/2)d\theta=[-4\cos(\theta/2)]_0^{2\pi}=4-(-4)=8.
>    $$
>    
> 4. **Teğet noktasını ve türevleri bul.** $\theta=\pi/2$ için $r=1,r'=1$, nokta $(0,1)$. $x'=r'\cos\theta-r\sin\theta=-1$, $y'=r'\sin\theta+r\cos\theta=1$.
> 5. **Doğruyu kur ve kontrol et.** $x'\ne0$ olduğu için eğim $-1$. $y-1=-1(x-0)$, yani $y=1-x$. Yön vektörü $(-1,1)$ bu doğrunun normaline $(1,1)$ diktir.
> 
> **Cevap:** 
> $$
> L=8,\qquad y=1-x.
> $$
> 

---

### S6. İkinci bölgede halka ve ters yönlü yarıçap
_Sınav tahmini / benzer alıştırma · Kutupsal bölgeler ve kardiyoid alanı · AI 03_  
Defter · 1 — Kutupsal koordinatlarda üç bölge

Aşağıdaki nokta kümelerini ayrı ayrı çizin ve sınırlarını açıklayın. 
$$
\begin{aligned}\text{a)}\;&2\le r<4,\quad \pi/2\le\theta\le\pi,\\\text{b)}\;&-2\le r\le4,\quad\theta=\pi/6,\\\text{c)}\;&\pi/6\le\theta\le\pi/3,\quad r\in\mathbb R.\end{aligned}
$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a şıkkında açıyı belirle.** $\pi/2$ pozitif y ekseni, $\pi$ negatif x eksenidir. Aradaki açılar ikinci bölgeyi tarar. Yarıçap pozitif olduğundan karşı tarafa geçiş yoktur.
> 2. **a şıkkında iki yayı çiz.** Orijin merkezli yarıçapları 2 ve 4 olan çemberlerin ikinci bölgedeki yaylarını çiz. İç yayı sürekli, dış yayı kesikli göster ve aralarını tara. Kartezyen tanım $x\le0,\ y\ge0,\ 4\le x^2+y^2<16$. Eksenler üzerindeki parçaların iç uçları dahil, dış uçları hariçtir.
> 3. **b şıkkını parametreleştir.** $\cos(\pi/6)=\sqrt3/2$, $\sin(\pi/6)=1/2$. Böylece $(x,y)=(\sqrt3r/2,r/2)$ ve noktalar $y=x/\sqrt3$ doğrusu üzerindedir. $r=-2$ için $(-\sqrt3,-1)$, $r=4$ için $(2\sqrt3,2)$ bulunur. İki ucu dolu noktayla birleştir.
> 4. **c şıkkının pozitif yarısını çiz.** $r>0$ için birinci bölgede $30^\circ$ ile $60^\circ$ arasındaki sınırsız sektörü tara. Sınır ışınları $y=x/\sqrt3$ ve $y=\sqrt3x$ doğrularının pozitif x taraflarıdır. Açı eşitlikleri nedeniyle ışınlar dahildir.
> 5. **c şıkkının negatif yarısını ve kontrolünü ekle.** $r<0$ için açı aralığına $\pi$ eklenir, yani $7\pi/6\le\theta_{\rm geometrik}\le4\pi/3$. Üçüncü bölgede karşı sektörü de tara. $r=0$ orijini ekler. Örneğin $r=-2,\theta=\pi/6$ noktası $(-\sqrt3,-1)$ olmalı; bu, karşı sektörün alt sınırındadır.
> 
> **Cevap:** a) İkinci bölgede iç yayı dahil, dış yayı hariç çeyrek halka. b) $(-\sqrt3,-1)$ ile $(2\sqrt3,2)$ arasında kapalı doğru parçası. c) $[\pi/6,\pi/3]$ ve $[7\pi/6,4\pi/3]$ yönlerinde, orijin ve sınırları dahil iki sektör.

---

### S7. Açık iç sınır ve iki karşı sektör
_Sınav tahmini / benzer alıştırma · Kutupsal bölgeler ve kardiyoid alanı · AI 04_  
Defter · 1 — Kutupsal koordinatlarda üç bölge

Aşağıdaki nokta kümelerini ayrı ayrı çizin. 
$$
\begin{aligned}\text{a)}\;&1<r\le3,\quad\pi\le\theta\le3\pi/2,\\\text{b)}\;&-4\le r\le1,\quad\theta=3\pi/4,\\\text{c)}\;&-\pi/6\le\theta\le\pi/6,\quad r\in\mathbb R.\end{aligned}
$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a şıkkının yerini bul.** $\pi$ ile $3\pi/2$ arasındaki pozitif yarıçaplar üçüncü bölgededir. Bu nedenle $x\le0,y\le0$. Orijine uzaklık 1’den büyük ve 3’ten küçük ya da eşittir.
> 2. **a şıkkının sınırlarını göster.** Kartezyen koşul $1<x^2+y^2\le9$. İçteki yarıçapı 1 olan yayı kesikli, dıştaki yarıçapı 3 olan yayı sürekli çiz. Negatif eksenlerdeki parçaları da göster; iç uçlar boş, dış uçlar dolu nokta olmalıdır.
> 3. **b şıkkının uçlarını hesapla.** $(x,y)=(-r/\sqrt2,r/\sqrt2)$. $r=-4$ için $(2\sqrt2,-2\sqrt2)$, $r=1$ için $(-1/\sqrt2,1/\sqrt2)$. İki uç arasında $y=-x$ doğrusu üzerinde kapalı parça elde edilir. Negatif yarıçaplı uzun kısım dördüncü bölgededir.
> 4. **c şıkkında sağ sektörü çiz.** $r>0$, $-30^\circ$ ile $30^\circ$ arasında sağa açılan sektörü verir. Sınır ışınları pozitif x tarafında $y=\pm x/\sqrt3$ üzerindedir. İç bölge $x\ge0, |y|\le x/\sqrt3$ biçimindedir.
> 5. **Karşı sektörü ve kontrolü tamamla.** Negatif yarıçaplar $5\pi/6$ ile $7\pi/6$ arasındaki sola açılan sektörü verir. İki sektörün birleşimini $|y|\le|x|/\sqrt3$ ile yazabiliriz. Bu tanım orijini ve sınırları içerir. Kontrol için $(1,0)$ ve $(-1,0)$ içeride, $(0,1)$ dışarıdadır.
> 
> **Cevap:** a) Üçüncü bölgede $1<x^2+y^2\le9$ çeyrek halkası. b) $(2\sqrt2,-2\sqrt2)$ ile $(-1/\sqrt2,1/\sqrt2)$ arasındaki kapalı parça. c) $|y|\le|x|/\sqrt3$ ile verilen iki karşı sektör.

---

### S8. Yukarı açılan kardiyoidin dışında alan
_Sınav tahmini / benzer alıştırma · Kutupsal bölgeler ve kardiyoid alanı · AI 05_  
Defter · 2 — Çember içinde, kardiyoid dışında kalan alan

$r=2(1+\sin\theta)$ kardiyoidinin dışında ve $r=2$ çemberinin içinde kalan bölgenin alanını bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Eğrileri zihinde yerleştir.** Çember orijin merkezli ve yarıçapı 2. Kardiyoid yukarı açılır; $\theta=\pi/2$’de yarıçapı 4, $\theta=3\pi/2$’de yarıçapı 0 olur. Aranan boşluk çemberin alt tarafındadır.
> 2. **Kesişimleri hesapla.** $2(1+\sin\theta)=2$ eşitliği $\sin\theta=0$ verir. Bir tam turda farklı kesişim açıları 0 ve $\pi$, noktalar $(2,0)$ ve $(-2,0)$. $2\pi$ açısı 0 ile aynı noktayı temsil eder.
> 3. **Sınırları seç.** $2(1+\sin\theta)\le r\le2$ aralığı ancak $\sin\theta\le0$ iken mümkündür. Dolayısıyla $\pi\le\theta\le2\pi$, iç sınır kardiyoid, dış sınır çemberdir.
> 4. **Alan integralini kur ve aç.** 
>    $$
>    A=\frac12\int_\pi^{2\pi}\left[4-4(1+\sin\theta)^2\right]d\theta=2\int_\pi^{2\pi}(-2\sin\theta-\sin^2\theta)\,d\theta.
>    $$
>    $1/2$ katsayısını işlem boyunca koru.
> 5. **İki integrali hesapla.** $\int_\pi^{2\pi}\sin\theta\,d\theta=[-\cos\theta]_\pi^{2\pi}=-2$. Ayrıca $\sin^2\theta=(1-\cos2\theta)/2$ ile $\int_\pi^{2\pi}\sin^2\theta\,d\theta=\pi/2$. Böylece $A=2[4-\pi/2]=8-\pi$.
> 6. **Geometrik büyüklüğü kontrol et.** $8-\pi\approx4{,}858$ pozitiftir ve bölgeyi içine alan alt yarım diskin alanı $2\pi\approx6{,}283$’ten küçüktür. $\theta=3\pi/2$’de iç yarıçap sıfır olduğundan o ışının tamamının taranması da bölge seçimiyle uyumludur.
> 
> **Cevap:** 
> $$
> A=8-\pi\quad\text{birim}^2.
> $$
> 

---

### S9. Sola açılan kardiyoid ve çember
_Sınav tahmini / benzer alıştırma · Kutupsal bölgeler ve kardiyoid alanı · AI 06_  
Defter · 2 — Çember içinde, kardiyoid dışında kalan alan

$r=3(1-\cos\theta)$ kardiyoidinin dışında ve $r=3$ çemberinin içinde kalan bölgenin alanını bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Kesişim açılarını bul.** $3(1-\cos\theta)=3$ eşitliği $\cos\theta=0$ verir. Açılar $\pi/2,3\pi/2$, kesişim noktaları $(0,3)$ ve $(0,-3)$.
> 2. **Doğru tarafı seç.** İstenen radyal aralık $3(1-\cos\theta)\le r\le3$. Bunun için $\cos\theta\ge0$ gerekir. Açıyı $[-\pi/2,\pi/2]$ aralığında seçmek sağ yarı düzlemdeki bölgeyi tek parçada verir.
> 3. **Üst yarıda integral kur.** x eksenine göre simetri kullanınca 
>    $$
>    A=2\cdot\frac12\int_0^{\pi/2}\left[9-9(1-\cos\theta)^2\right]d\theta=9\int_0^{\pi/2}(2\cos\theta-\cos^2\theta)\,d\theta.
>    $$
>    
> 4. **Kosinüs terimlerini integre et.** $\int_0^{\pi/2}2\cos\theta\,d\theta=2$. $\cos^2\theta=(1+\cos2\theta)/2$ kullanarak 
>    $$
>    \int_0^{\pi/2}\cos^2\theta\,d\theta=\left[\frac\theta2+\frac{\sin2\theta}4\right]_0^{\pi/2}=\frac\pi4.
>    $$
>    
> 5. **Sonucu birleştir ve kontrol et.** $A=9(2-\pi/4)=18-9\pi/4\approx10{,}931$. Bu değer pozitif ve sağ yarım diskin alanı $9\pi/2\approx14{,}137$’ten küçüktür. Tüm uzunluklar 3 katına çıktığı için birim ölçekli benzer şekle göre alanın 9 kat olması da beklenir.
> 
> **Cevap:** 
> $$
> A=18-\frac{9\pi}{4}\quad\text{birim}^2.
> $$
> 

---

### S10. Kardiyoidin grafiği
_Başka üniversite sınav/arşiv sorusu · TOBB ETÜ · 3(b)_  
[TOBB ETÜ MAT102 · Kutupsal koordinatlar](https://matservis.etu.edu.tr/mat102/calismasorular/polar.pdf)

$r=1+\cos\theta$ eğrisini $0\le\theta\le2\pi$ aralığında çiz.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Yarıçapın aralığını ve yönünü bul.** $-1\le\cos\theta\le1$ olduğundan $0\le r\le2$. En büyük değer $\theta=0$’da, sıfır değeriyse $\theta=\pi$’de alınır. Yarıçap negatif olmadığı için her nokta kendi açı ışını üzerindedir.
> 2. **Dört açıyla çizime başla.** $x=r\cos\theta$, $y=r\sin\theta$. $\theta=0,\pi/2,\pi,3\pi/2$ için sırasıyla $(2,0),(0,1),(0,0),(0,-1)$ elde edilir. $\theta=2\pi$ başlangıç noktasına döner.
> 3. **Eğrinin sol tarafa da uzandığını gör.** Örneğin $\theta=2\pi/3$ için $r=1/2$, dolayısıyla nokta $(-1/4,\sqrt3/4)$. Üst yarıda $(0,1)$’den sonra eğri kısa bir süre negatif $x$ tarafında ilerleyip orijindeki sivri uca gelir.
> 4. **Alt yarıyı simetriyle tamamla.** $\cos(-\theta)=\cos\theta$ ve $\sin(-\theta)=-\sin\theta$ olduğundan $(x,y)$ ile $(x,-y)$ birlikte eğri üzerindedir. Üst yarının $x$ eksenine göre yansıması alt yarıyı verir.
> 
> **Cevap:** Grafik, sivri ucu orijinde olan ve sağa doğru açılan bir kardiyoiddir.

---

### S11. Merkezi yukarı kaymış çember ile kardiyoid
_Başka üniversite sınav/arşiv sorusu · TOBB ETÜ · 4_  
[TOBB ETÜ MAT102 · Kutupsal koordinatlar](https://matservis.etu.edu.tr/mat102/calismasorular/polar.pdf)

$r=3\sin\theta$ çemberini ve $r=1+\sin\theta$ kardiyoidini çiz. Kesişimleri ve çemberin içinde, kardiyoidin dışında kalan alanı bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Çemberin yerini belirle.** Denklemi $r$ ile çarpınca $x^2+y^2=3y$. Kareyi tamamlayınca $x^2+(y-3/2)^2=(3/2)^2$. Çember $x$ eksenine orijinde teğet ve bütünüyle üst yarı düzlemde. Kardiyoidin en uzak noktası $(0,2)$, sivri ucu orijindir.
> 2. **Kesişimleri ayrı ayrı bul.** Pozitif yarıçapla $3\sin\theta=1+\sin\theta$ eşitliği $\sin\theta=1/2$ verir. Açılar $\pi/6$ ve $5\pi/6$, yarıçap $3/2$. Kartezyen noktalar $(\pm3\sqrt3/4,3/4)$. Orijin de iki eğri üzerindedir. Çember ve kardiyoid orijine farklı açılarla ulaştığı için bu nokta yarıçapları eşitlerken görünmez.
> 3. **Tarama aralığını kur.** Üst yarı düzlemde çemberin yarıçapı ancak $3\sin\theta\ge1+\sin\theta$ ise dış sınır olabilir. Bu koşul $\theta\in[\pi/6,5\pi/6]$ verir. Her ışında $1+\sin\theta\le r\le3\sin\theta$ arasını boya.
> 4. **Simetriyle integrali hesapla.** $\phi=\theta-\pi/2$ ile $\sin\theta=\cos\phi$. Aralık $[-\pi/3,\pi/3]$ ve integrand çift. Üst yarıçapın karesinden alt yarıçapın karesini çıkarıp alanı hesapla.
>    
>    $$
>    \begin{aligned}
>    A&=\int_0^{\pi/3}\bigl(8\cos^2\phi-2\cos\phi-1\bigr)\,d\phi\\
>    &=\left[3\phi+2\sin2\phi-2\sin\phi\right]_0^{\pi/3}
>    =\pi+\sqrt3-\sqrt3=\pi.
>    \end{aligned}
>    $$
>    
> 
> **Cevap:** Kesişimler $(0,0)$ ve $(\pm3\sqrt3/4,3/4)$. Taralı alan $\pi$.

---

### S12. Merkezi orijinde olan çember ile kardiyoid
_Başka üniversite sınav/arşiv sorusu · TOBB ETÜ · 5_  
[TOBB ETÜ MAT102 · Kutupsal koordinatlar](https://matservis.etu.edu.tr/mat102/calismasorular/polar.pdf)

$x^2+y^2=9$ ve $r=2(1+\sin\theta)$ eğrilerini çiz. Kesişimleri işaretle ve çemberin içinde, kardiyoidin dışında kalan bölgenin alanını bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Yarıçapları karşılaştır.** Çember $r=3$. Kardiyoid orijinde sivrilir ve $\theta=\pi/2$’de $r=4$ değerine ulaşır. Kesişimde $3=2(1+\sin\theta)$, yani $\sin\theta=1/2$. $r=3$ ile iki nokta $(\pm3\sqrt3/2,3/2)$ olur.
> 2. **Geniş açı aralığını seç.** Aranan bölge için $2(1+\sin\theta)\le r\le3$. $\theta=\pi/2$’de iç sınır 4 olduğu için orada tarama yok. $\phi=\theta-\pi/2$ yazınca koşul $\cos\phi\le1/2$, dolayısıyla $\pi/3\le\phi\le5\pi/3$.
> 3. **İki simetrik yarıdan birini hesapla.** Aralık $\phi=\pi$’ye göre simetrik. Alan formülündeki $1/2$, simetriden gelen 2 ile sadeleşir.
>    
>    $$
>    A=\int_{\pi/3}^{\pi}\bigl(9-4(1+\cos\phi)^2\bigr)\,d\phi.
>    $$
>    
>    Kareyi aç ve $\cos^2\phi=(1+\cos2\phi)/2$ kullan. İntegrand $3-8\cos\phi-2\cos2\phi$ olur.
> 4. **Uç değerleri çıkar.** İlkel fonksiyon $3\phi-8\sin\phi-\sin2\phi$. Üst uçta $3\pi$, alt uçta $\pi-4\sqrt3-\sqrt3/2$. Aradaki fark $2\pi+9\sqrt3/2$. Bu değer, yarıçapı 3 olan çemberin alanı $9\pi$’den küçüktür.
> 
> **Cevap:** Kesişimler $(\pm3\sqrt3/2,3/2)$. Alan $2\pi+\tfrac{9\sqrt3}{2}$.

---

### S13. Çember ile kardiyoid arasındaki alan
_Başka üniversite sınav/arşiv sorusu · Wisconsin–Madison · 2. sınav, 3. soru_  
[Wisconsin MATH 222 · Sınav PDF’si](https://people.math.wisc.edu/~rwilson/Courses/Math222/222spr04/EXAM2.pdf) · [Lethbridge APEX · Örnek 9.5.15](https://opentext.uleth.ca/apex-standard/sec_polarcalc.html)

$r=3\cos\theta$ çemberinin içinde ve $r=1+\cos\theta$ kardiyoidinin dışında kalan alanı bul. Açı sınırlarının nasıl seçildiğini göster.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Çemberin hangi ışınlara düştüğünü bul.** $x^2+y^2=3x$ olduğundan çemberin merkezi $(3/2,0)$, yarıçapı $3/2$. Pozitif yarıçaplı kısmı sağ yarı düzlemde, $-\pi/2\le\theta\le\pi/2$ arasındadır.
> 2. **Çemberin dış sınır olduğu açıları seç.** $3\cos\theta\ge1+\cos\theta$ eşitsizliği $\cos\theta\ge1/2$ verir. Bu yüzden $-\pi/3\le\theta\le\pi/3$. Uçlarda iki yarıçap da $3/2$, ortada ise çember için 3 ve kardiyoid için 2. Orijin iki eğrinin üzerinde olsa da taralı bölgenin açı sınırlarını pozitif yarıçaplı kesişimler belirler.
> 3. **Alan integralini aç.** $x$ eksenine göre simetri nedeniyle $\tfrac12$ ile üst yarıyı ikiyle çarpma birbirini götürür.
>    
>    $$
>    \begin{aligned}
>    A&=\int_0^{\pi/3}\bigl(9\cos^2\theta-(1+\cos\theta)^2\bigr)\,d\theta\\
>    &=\int_0^{\pi/3}\bigl(3+4\cos2\theta-2\cos\theta\bigr)\,d\theta.
>    \end{aligned}
>    $$
>    
> 4. **Sınırları yerine koy.** $3\theta+2\sin2\theta-2\sin\theta$ alt uçta sıfır. Üst uçta iki sinüs $\sqrt3/2$ olduğundan trigonometrik terimler birbirini götürür. Sonuç $\pi$. TOBB ETÜ 4 ile alan eşitliği beklenir, çünkü iki şekil birbirinin $90^\circ$ döndürülmüş hâlidir.
> 
> **Cevap:** Açı aralığı $[-\pi/3,\pi/3]$ ve alan $\pi$.

---

### S14. Kardiyoidin yay uzunluğu
_Başka üniversite sınav/arşiv sorusu · TOBB ETÜ · 6_  
[TOBB ETÜ MAT102 · Kutupsal koordinatlar](https://matservis.etu.edu.tr/mat102/calismasorular/polar.pdf)

$r=1+\sin\theta$ kardiyoidinin toplam yay uzunluğunu hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Kutupsal yay uzunluğu formülünü çıkar.** $x=r\cos\theta,\ y=r\sin\theta$. Çarpım kuralıyla $x'=r'\cos\theta-r\sin\theta$, $y'=r'\sin\theta+r\cos\theta$. Kareleri topladığında çapraz terimler birbirini götürür ve $x'^2+y'^2=r'^2+r^2$ kalır.
> 2. **Eğriyi bir kez dolaşan açı aralığını seç.** $\phi=\theta-\pi/2$ yazınca $r=1+\cos\phi$. Açı $-\pi$ ile $\pi$ arasında değişirken eğri orijinden başlar, orijine döner ve arada her ışında bir pozitif yarıçap çizer.
> 3. **Karekökü yarım açıyla sadeleştir.** $dr/d\phi=-\sin\phi$. Bu nedenle
>    
>    $$
>    r^2+(r')^2=(1+\cos\phi)^2+\sin^2\phi
>    =2+2\cos\phi=4\cos^2(\phi/2).
>    $$
>    
>    Karekök $2|\cos(\phi/2)|$. Seçilen aralıkta $|\phi/2|\le\pi/2$ olduğundan kosinüs negatif olmaz.
> 4. **İntegrali hesapla.**
>    
>    $$
>    L=\int_{-\pi}^{\pi}2\cos(\phi/2)\,d\phi
>    =\bigl[4\sin(\phi/2)\bigr]_{-\pi}^{\pi}=4-(-4)=8.
>    $$
>    
>    Uçlarda hız sıfırdır. Bu, sivri uca karşılık gelir ve integral sonludur.
> 
> **Cevap:** Toplam yay uzunluğu $8$ birimdir.

---

### S15. Kardiyoidde yatay ve dikey teğetler
_Başka üniversite sınav/arşiv sorusu · Lethbridge · §10.5, 14_  
[Lethbridge APEX · Kutupsal eğriler, §10.5](https://opentext.uleth.ca/apex-calculus/sec_polarcalc.html)

$r=1+\cos\theta$ eğrisinde $0\le\theta<2\pi$ aralığındaki yatay ve dikey teğetleri belirle.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Önce $x'$ ve $y'$ bileşenlerini yaz.** $x=(1+\cos\theta)\cos\theta$, $y=(1+\cos\theta)\sin\theta$. Çarpım kuralıyla
>    
>    $$
>    \begin{aligned}
>    x'&=-\sin\theta(1+2\cos\theta),\\
>    y'&=-\sin^2\theta+(1+\cos\theta)\cos\theta\\
>    &=(2\cos\theta-1)(\cos\theta+1).
>    \end{aligned}
>    $$
>    
> 2. **Yatay adayları kontrol et.** $y'=0$ için $\cos\theta=1/2$ veya $\cos\theta=-1$. İlk koşul $\theta=\pi/3,5\pi/3$ verir ve iki noktada da $x'\ne0$. $r=3/2$ olduğundan yatay doğrular $y=\pm3\sqrt3/4$. İkinci koşul $\theta=\pi$’yi verir ve orada iki türev de sıfırdır.
> 3. **Dikey adayları kontrol et.** $x'=0$ için $\sin\theta=0$ veya $\cos\theta=-1/2$. $\theta=0,2\pi/3,4\pi/3$ için $y'\ne0$, dolayısıyla teğetler dikeydir. İlk nokta $x=2$, son iki nokta $x=(1/2)(-1/2)=-1/4$ doğrusu üzerindedir.
> 4. **Sivri ucu kiriş eğimiyle çöz.** $\theta=\pi$’de $r=0$ ve nokta orijindir. Yakındaki bir noktayı orijine bağlayan doğrunun eğimi $y/x=\tan\theta$, çünkü $\theta\ne\pi$ iken $r$ sadeleşir. $\theta\to\pi$ iken eğim 0’a yaklaşır. Bu yüzden sivri uçtaki teğet $y=0$.
> 
> **Cevap:** Yatay açılar $\pi/3,\pi,5\pi/3$. Dikey açılar $0,2\pi/3,4\pi/3$.

---

### S16. Logaritmik spiralin kutupsal yay uzunluğu
_Başka üniversite sınav/arşiv sorusu · OpenStax Vol. 2 · §7.4, 219_  
[OpenStax Calculus Vol. 2 · §7.4, Alıştırma 219](https://openstax.org/books/calculus-volume-2/pages/7-4-area-and-arc-length-in-polar-coordinates)

$r=e^{3\theta}$ logaritmik spiralinin $0\le\theta\le2$ aralığındaki yay uzunluğunu hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Yarıçapın türevini hesapla.** $r(\theta)=e^{3\theta}$ için $r'(\theta)=3e^{3\theta}$. Verilen aralıkta eğri kendi üzerinden geçmeden tek yönlü olarak dışa açılır.
> 2. **Karekökün içini sadeleştir.**
>    
>    $$
>    r(\theta)^2+r'(\theta)^2=e^{6\theta}+(3e^{3\theta})^2=e^{6\theta}+9e^{6\theta}=10e^{6\theta}.
>    $$
>    
>    $e^{3\theta}>0$ olduğundan $\sqrt{r^2+(r')^2}=\sqrt{10}\,e^{3\theta}$.
> 3. **Belirli integrali hesapla.**
>    
>    $$
>    L=\int_0^2\sqrt{10}\,e^{3\theta}\,d\theta
>    =\sqrt{10}\left[\frac{e^{3\theta}}{3}\right]_0^2
>    =\frac{\sqrt{10}}{3}\bigl(e^6-1\bigr).
>    $$
>    
> 4. **Sonucu radyal değişimle kontrol et.** $\theta=0$’da $r=1$, $\theta=2$’de $r=e^6$. Yalnızca radyal uzaklık artışı $e^6-1$ birimdir; $\sqrt{10}/3\approx1{,}054>1$ çarpanı eğrinin aynı zamanda dönerek ilerlemesinden gelen ek uzunluğu gösterir.
> 
> **Cevap:** Yay uzunluğu $L=\dfrac{\sqrt{10}}{3}(e^6-1)$.

## 🧩 Çözümlü örnekler (8)
### Ö1. Bir çemberin alanı
r = 6 cos θ eğrisinin sınırladığı tüm alanı bul.

> [!example]- Çözüm
> 1. İstenen şey eğrinin içindeki alan; bu nedenle uzunluk formülü değil kutupsal alan formülü kullanılacak.
> 2. Önce şekli tanı: r = 6 cos θ denklemini r ile çarpınca r² = 6r cos θ olur. x²+y² = 6x, yani (x−3)²+y² = 9.
> 3. Merkez (3,0), yarıçap 3’tür. Bu bilgi birazdan integral sonucunu kontrol etmemizi sağlar.
> 4. Çemberi bir kez taramak için −π/2 ≤ θ ≤ π/2 seç. Bu aralıkta cos θ ve r negatife düşmez; çemberin orijindeki noktasından başlayıp aynı noktaya bir tam turla dönülür.
> 5. Alanı kur: A = ½ ∫[−π/2,π/2] (6 cos θ)² dθ = 18 ∫[−π/2,π/2] cos²θ dθ. 6’nın da karesini aldığımıza dikkat et.
> 6. cos²θ = (1+cos 2θ)/2 yaz. Bu aralıktaki integral π/2 olduğundan A = 18·π/2 = 9π.
> 7. Kontrol: yarıçapı 3 olan çemberin alanı π·3² = 9π. İki yöntem aynı sonucu verdi.
> 
> **Sonuç:** A = 9π birim²

### Ö2. Yarım çember yayı
r = 4 için 0 ≤ θ ≤ π aralığındaki eğri uzunluğunu bul.

> [!example]- Çözüm
> 1. Soruda “eğri uzunluğu” isteniyor; hedef birim uzunluktur. Alan formülünü kullanmayacağız.
> 2. r = 4 sabit olduğundan θ’ya göre türevi r′ = 0’dır. Yarıçap değişmeden açı değişir.
> 3. Uzunluk integrandına yerleştir: √(r²+(r′)²) = √(16+0) = 4.
> 4. Böylece L = ∫[0,π] 4 dθ olur. Sabitin integrali 4θ’dır.
> 5. Üst sınır eksi alt sınır: 4π−0 = 4π.
> 6. Kontrol: 0’dan π’ye açı yarım turdur; yarıçapı 4 olan çemberin 8π çevresinin yarısı 4π olmalıdır.
> 
> **Sonuç:** L = 4π birim

### Ö3. Negatif r ile noktayı yerleştir
(−2, 2π/3) noktasını Kartezyen biçimde bul ve pozitif r ile yeniden göster.

> [!example]- Çözüm
> 1. Önce açıyı düşün: 2π/3 ikinci bölgede, yani yukarı-sola bakan ışındır. Ancak r = −2 olduğu için nokta bunun ters tarafına yerleşecek.
> 2. Kosinüs ve sinüs değerlerini yaz: cos(2π/3) = −1/2, sin(2π/3) = √3/2.
> 3. x = r cos θ = (−2)·(−1/2) = 1. İki negatif çarpıldığı için x pozitiftir.
> 4. y = r sin θ = (−2)·(√3/2) = −√3. Nokta dördüncü bölgededir; yön yorumumuzla uyumlu.
> 5. Pozitif yarıçap için r’yi 2 yaparken açıya π ekle: 2π/3+π = 5π/3.
> 6. Kontrol: (2,5π/3) ile x = 1 ve y = −√3 elde edilir; iki çift gerçekten aynı noktadır.
> 
> **Sonuç:** (x,y) = (1,−√3), eşdeğer gösterim (2,5π/3)

### Ö4. Bir kardiyoidin teğeti
r = 2 + 2 sin θ eğrisine θ = 0 noktasında teğet doğrunun denklemini bul.

> [!example]- Çözüm
> 1. Hedef, verilen açının belirlediği Kartezyen noktadaki doğrunun denklemidir. Bu yüzden hem noktayı hem eğimi bulacağız.
> 2. r(0) = 2+2 sin 0 = 2. Nokta (r cos 0,r sin 0) = (2,0).
> 3. r′(θ) = 2 cos θ; verilen açıda r′(0) = 2.
> 4. x = r cos θ için çarpım kuralıyla dx/dθ = r′ cos θ−r sin θ. θ = 0’da sonuç 2’dir.
> 5. y = r sin θ için dy/dθ = r′ sin θ+r cos θ. θ = 0’da bu da 2’dir.
> 6. dx/dθ sıfır olmadığı için eğim dy/dx = 2/2 = 1. Nokta–eğim formu y−0 = 1(x−2) verir.
> 7. Sonuç y = x−2. Kontrol için (2,0)’ı yerine koy: 0 = 2−2 sağlanır.
> 
> **Sonuç:** y = x − 2

### Ö5. İç döngüyü tespit et
r = 1 + 2 cos θ eğrisinde iç döngünün tarandığı açı aralığını bul.

> [!example]- Çözüm
> 1. İç döngü orijinden çıkıp orijine döndüğü için önce kutup geçişlerini, yani r = 0 açılarını arıyoruz.
> 2. 1+2 cos θ = 0 denklemi cos θ = −1/2 verir.
> 3. [0,2π] aralığında kosinüsün −1/2 olduğu açılar 2π/3 ve 4π/3’tür.
> 4. Bu iki açı arasından θ = π seç: r = 1+2(−1) = −1. Aradaki bölümde yarıçap negatiftir.
> 5. Negatif r nedeniyle çizilen noktalar karşı ışına geçer; örneğin (−1,π), Kartezyen düzlemde (1,0)’dır. Bu parça küçük iç döngüdür.
> 6. Dolayısıyla iç döngü 2π/3 ≤ θ ≤ 4π/3 aralığında bir kez taranır. Uçlarda r = 0 olduğu için iki uç da orijine gelir.
> 
> **Sonuç:** 2π/3 ≤ θ ≤ 4π/3

### Ö6. Kutupsal halka dilimi bölgesi ve alanı
1 ≤ r < 3 ve π/3 ≤ θ ≤ 2π/3 bölgesini sınır türleriyle birlikte tanımla ve alanını hesapla.
$$
A=\frac12\int_{\pi/3}^{2\pi/3}\bigl(3^2-1^2\bigr)\,d\theta=\frac12\cdot 8\cdot\left(\frac{2\pi}{3}-\frac{\pi}{3}\right)=4\cdot\frac\pi3=\frac{4\pi}{3}
$$

> [!example]- Çözüm
> 1. Yarıçap 1 ≤ r < 3 aralığında tümüyle pozitif olduğundan karşı ışında (III./IV. bölgede) herhangi bir parça oluşmaz.
> 2. Açı aralığı 60° ile 120° arasında olup y eksenine göre simetrik bir üst kama oluşturur; θ = π/3 ve θ = 2π/3 ışınları dâhildir (dolu çizgi).
> 3. İç sınır r = 1 çember yayı dâhildir (dolu çizgi), dış sınır r = 3 çember yayı hariçtir (kesik çizgi); sınır çizgisinin hariç olması integral alanını değiştirmez.
> 4. İki çember arası kutupsal alan formülü kurulur ve Δθ = π/3 genişliğiyle sonuç hesaplanır.
> 
> **Sonuç:** r = 1 dolu, r = 3 kesik üst halka dilimi; A = 4π/3 birim²

### Ö7. Logaritmik spiralin yay uzunluğu · _orta_
r = 2 e^(θ/2) kutupsal eğrisinin 0 ≤ θ ≤ 2π aralığındaki yay uzunluğunu hesapla.
$$
\begin{aligned}
r(\theta)&=2e^{\theta/2},\qquad \frac{dr}{d\theta}=e^{\theta/2} \\
\sqrt{r^2+\left(\frac{dr}{d\theta}\right)^2}&=\sqrt{4e^\theta+e^\theta}=\sqrt{5}\,e^{\theta/2} \\
L&=\int_0^{2\pi}\sqrt{5}\,e^{\theta/2}\,d\theta=\sqrt{5}\Bigl[2e^{\theta/2}\Bigr]_0^{2\pi}=2\sqrt{5}\,(e^\pi-1)
\end{aligned}
$$

> [!example]- Çözüm
> 1. Kutupsal yay uzunluğu formülü L = ∫[α,β] √(r² + (dr/dθ)²) dθ için önce dr/dθ türevini bul: dr/dθ = 2·(1/2)e^(θ/2) = e^(θ/2).
> 2. Karekök içindeki ifadeyi tek üssel terimde topla: r² + (dr/dθ)² = 4e^θ + e^θ = 5e^θ.
> 3. e^(θ/2) > 0 olduğundan karekökü doğrudan dışarı çıkar: √(5e^θ) = √5 e^(θ/2).
> 4. 0 ≤ θ ≤ 2π aralığında belirli integrali al ve sınır değerlerini yerine yaz.
> 
> **Sonuç:** 2√5 (e^π − 1)

### Ö8. İç döngülü limasonun yalnız iç döngü alanı · _zor_
r = 1 − 2 sin θ limasonunun oluşturduğu iç döngünün sınırladığı alanı hesapla.
$$
\begin{aligned}
A&=\frac12\int_{\pi/6}^{5\pi/6}(1-2\sin\theta)^2\,d\theta=\int_{\pi/6}^{\pi/2}\bigl(1-4\sin\theta+4\sin^2\theta\bigr)\,d\theta \\
&=\int_{\pi/6}^{\pi/2}\bigl(3-4\sin\theta-2\cos 2\theta\bigr)\,d\theta=\Bigl[3\theta+4\cos\theta-\sin 2\theta\Bigr]_{\pi/6}^{\pi/2} \\
&=\frac{3\pi}{2}-\left(\frac{\pi}{2}+2\sqrt{3}-\frac{\sqrt{3}}{2}\right)=\pi-\frac{3\sqrt{3}}{2}
\end{aligned}
$$

> [!example]- Çözüm
> 1. İç döngünün başlangıç ve bitiş açılarını bulmak için r = 0 denklemini çöz: 1 − 2 sin θ = 0 ⇒ sin θ = 1/2 ⇒ θ = π/6 ve θ = 5π/6.
> 2. π/6 < θ < 5π/6 aralığında sin θ > 1/2 olduğu için r < 0 değerleri iç döngüyü tam bir kez tarar; ayrıca şekil θ = π/2 eksenine göre simetriktir.
> 3. Simetriyi kullanarak integrali 2 · (1/2) ∫[π/6, π/2] (1 − 2 sin θ)² dθ biçiminde kur ve 4 sin²θ = 2 − 2 cos(2θ) indirgemesini uygula.
> 4. İntegrand 3 − 4 sin θ − 2 cos(2θ) olur; ilkel fonksiyonu [3θ + 4 cos θ − sin(2θ)] sınırlarında değerlendir.
> 
> **Sonuç:** π − 3√3/2

## 📝 Test soruları (19)
### T1. (r, θ) = (2, 2π/3) noktasının Kartezyen koordinatları nedir? · _kolay_
A) (1, √3)  
B) (−1, √3)  
C) (−√3, 1)  
D) (−1, −√3)

> [!success]- Cevap
> **B) (−1, √3)** — cos(2π/3) = −1/2 ve sin(2π/3) = √3/2. İkisini de r = 2 ile çarpınca (−1, √3) bulunur.

### T2. r = 3 çemberinde 0 ≤ θ ≤ π/3 diliminin alanı kaçtır? · _kolay_
A) 3π  
B) 9π  
C) 3π/2  
D) π/2

> [!success]- Cevap
> **C) 3π/2** — A = ½ ∫[0,π/3] 9 dθ = 9π/6 = 3π/2. Alan için 1/2 katsayısını unutma.

### T3. r = 2 sin θ eğrisi hangi çemberdir? · _kolay_
A) Merkez (0,1), yarıçap 1  
B) Merkez (1,0), yarıçap 1  
C) Merkez (0,2), yarıçap 2  
D) Merkez (0,0), yarıçap 2

> [!success]- Cevap
> **A) Merkez (0,1), yarıçap 1** — r² = 2r sin θ ile x² + y² = 2y elde edilir. Tam kareye tamamla: x² + (y−1)² = 1.

### T4. r = 5 eğrisinin 0 ≤ θ ≤ 2π/5 aralığındaki uzunluğu kaçtır? · _kolay_
A) 5π  
B) π  
C) 10π  
D) 2π

> [!success]- Cevap
> **D) 2π** — dr/dθ = 0 olduğundan integrand 5'tir. L = 5 · (2π/5) = 2π. Açı radyan olmalıdır.

### T5. r = 1 + cos θ kardiyoidinin sınırladığı tüm bölgenin alanı kaçtır? · _orta_
A) π/2  
B) π  
C) 3π/2  
D) 3π

> [!success]- Cevap
> **C) 3π/2** — Eğri [0,2π] aralığında bir kez taranır. A = ½∫[0,2π](1+cos θ)² dθ = ½(2π + 0 + π) = 3π/2. Kare açılımındaki 2cos θ terimini unutma. Çözüm burada bağımsız olarak yeniden yazılmıştır.

### T6. r = 4 cos θ eğrisinin x ekseninin üstünde sınırladığı bölgenin alanı kaçtır? · _orta_
A) π  
B) 2π  
C) 4π  
D) 8π

> [!success]- Cevap
> **B) 2π** — Bu eğri (x−2)²+y² = 4 çemberidir. Üst yarı için 0 ≤ θ ≤ π/2 alınır. A = ½∫[0,π/2]16cos²θ dθ = 8·π/4 = 2π. [0,π] aralığı çemberin üst ve alt yarılarını birlikte tarar.

### T7. Kutupsal denklemi r = 2 olan çemberin iç bölgesinin alanı kaçtır? · _kolay_
A) 2π  
B) π  
C) 8π  
D) 4π

> [!success]- Cevap
> **D) 4π** — Tüm çemberi bir kez taramak için 0 ≤ θ ≤ 2π. A = ½∫[0,2π]2² dθ = ½·4·2π = 4π. Geometrik kontrol: yarıçap 2 olduğundan πr² = 4π.

### T8. (−2, π/3) noktasının pozitif yarıçaplı eşdeğeri hangisidir? · _kolay_
A) (2, π/3)  
B) (2, 2π/3)  
C) (2, 4π/3)  
D) (2, 5π/3)

> [!success]- Cevap
> **C) (2, 4π/3)** — r’nin işaretini değiştirdiğinde aynı noktayı korumak için açıya π eklenir: π/3 + π = 4π/3.

### T9. r = 3 sin(2θ) eğrisinin kaç yaprağı vardır? · _kolay_
A) 2  
B) 3  
C) 4  
D) 6

> [!success]- Cevap
> **C) 4** — n = 2 çift olduğundan yaprak sayısı 2n = 4. Negatif yarıçapların çizdiği yaprakları da say.

### T10. r = 1 − cos θ için hangi simetri doğrudan f(−θ) = f(θ) ile gösterilir? · _kolay_
A) x eksenine göre  
B) y eksenine göre  
C) orijine göre  
D) hiçbiri

> [!success]- Cevap
> **A) x eksenine göre** — Kosinüs çift fonksiyondur: 1 − cos(−θ) = 1 − cos θ. Bu eşitlik x eksenine göre simetri için yeterlidir.

### T11. r = 2 + 2 sin θ eğrisinin θ = 0 noktasındaki teğet eğimi kaçtır? · _orta_
A) −1  
B) 0  
C) 1  
D) 2

> [!success]- Cevap
> **C) 1** — r = 2, r′ = 2; dx/dθ = 2 ve dy/dθ = 2. dx/dθ sıfır olmadığı için dy/dx = 1.

### T12. r = 1 + 2 cos θ iç döngüsü [0,2π] içinde hangi açılar arasında taranır? · _zor_
A) 0 ile π/3  
B) π/3 ile 5π/3  
C) 2π/3 ile 4π/3  
D) π ile 2π

> [!success]- Cevap
> **C) 2π/3 ile 4π/3** — r = 0 için cos θ = −1/2; çözümler 2π/3 ve 4π/3’tür. Bu açılar arasında r negatif ve çizilen parça iç döngüdür.

### T13. −2 ≤ r ≤ 2 ve 0 ≤ θ ≤ π/4 eşitsizliğinin kutupsal düzlemde taradığı bölge için hangisi doğrudur? · _zor_
A) Yalnız I. bölgede yarıçapı 2 olan tek bir daire dilimi  
B) I. ve III. bölgelerde yarıçapı 2 olan karşılıklı iki daire dilimi  
C) Yarıçapı 2 olan tam çemberin tamamı  
D) Alanı sıfır olan bir doğru parçası

> [!success]- Cevap
> **B) I. ve III. bölgelerde yarıçapı 2 olan karşılıklı iki daire dilimi** — 0 ≤ r ≤ 2 kısmı I. bölgede 0 ≤ θ ≤ π/4 dilimini, −2 ≤ r < 0 kısmı ise karşı ışınlar olan π ≤ θ ≤ 5π/4 aralığında III. bölgede yarıçapı 2 olan eş dilimi çizer.

### T14. Kartezyen koordinatları (−3, −3) olan noktanın r > 0 ve 0 ≤ θ < 2π koşulunu sağlayan kutupsal temsili hangisidir? · _kolay_
A) (3√2, π/4)  
B) (3√2, 3π/4)  
C) (3√2, 5π/4)  
D) (6, 5π/4)

> [!success]- Cevap
> **C) (3√2, 5π/4)** — r = √((−3)² + (−3)²) = √18 = 3√2 bulunur. Nokta III. bölgede (x < 0, y < 0) olduğundan tan θ = 1 açısı π/4 değil π + π/4 = 5π/4 seçilir.

### T15. Kutupsal düzlemde θ = π/3 (r ∈ ℝ) denkleminin xy düzlemindeki Kartezyen karşılığı hangisidir? · _kolay_
A) y = √3 x doğrusu  
B) y = (√3/3) x doğrusu  
C) Merkezi orijinde olan çember  
D) x = √3 düşey doğrusu

> [!success]- Cevap
> **A) y = √3 x doğrusu** — Sabit θ = π/3 açısı ve r ∈ ℝ koşulu orijinden geçen ve eğimi tan(π/3) = √3 olan y = √3 x doğrusunun tamamını verir.

### T16. r = e^θ logaritmik spiralinin 0 ≤ θ ≤ ln 2 aralığındaki yay uzunluğu kaçtır? · _orta_
A) 1  
B) √2  
C) 2√2  
D) √2 ln 2

> [!success]- Cevap
> **B) √2** — r′ = e^θ olduğundan √(r² + (r′)²) = √(2e^(2θ)) = √2 e^θ olur. [0, ln 2] üzerinde integral √2[e^θ]₀^(ln 2) = √2(2 − 1) = √2 verir.

### T17. r = 2 cos(3θ) üç yapraklı gül eğrisinin yalnızca BİR yaprağının sınırladığı alan kaçtır? · _orta_
A) π/6  
B) π/2  
C) π  
D) π/3

> [!success]- Cevap
> **D) π/3** — Sağdaki tek yaprak −π/6 ≤ θ ≤ π/6 aralığında taranır. A = (1/2) ∫[−π/6, π/6] 4 cos²(3θ) dθ = ∫[−π/6, π/6] (1 + cos 6θ) dθ = π/3 bulunur.

### T18. r = 1 − cos θ ve r = 1 + cos θ kardiyoidlerinin xy düzleminde toplam kaç kesişim noktası vardır? · _zor_
A) 1 (yalnızca orijin)  
B) 2 (yalnızca (0,1) ve (0,−1))  
C) 3 ((0,1), (0,−1) ve farklı açılarda ulaşılan orijin)  
D) 4 (her bölgede birer nokta)

> [!success]- Cevap
> **C) 3 ((0,1), (0,−1) ve farklı açılarda ulaşılan orijin)** — Eşitlik 1 − cos θ = 1 + cos θ çözüldüğünde cos θ = 0 ⇒ (0,1) ve (0,−1) bulunur. İlk eğri θ = 0’da, ikinci eğri θ = π’de r = 0’dan geçtiği için orijin (0,0) üçüncü (gizli) kesişim noktasıdır.

### T19. r = 2 − 2 cos θ kardiyoidinin yatay teğete (dy/dx = 0, dx/dθ ≠ 0) sahip olduğu noktalar hangi θ ∈ (0, 2π) açılarında oluşur? · _zor_
A) θ = 2π/3 ve θ = 4π/3  
B) θ = π/3 ve θ = 5π/3  
C) θ = π/2 ve θ = 3π/2  
D) θ = 0 ve θ = π

> [!success]- Cevap
> **A) θ = 2π/3 ve θ = 4π/3** — y = (2 − 2 cos θ) sin θ için dy/dθ = −2(2 cos θ + 1)(cos θ − 1) = 0 elde edilir. θ = 0 noktasında dx/dθ = 0 olup sivri uç vardır; cos θ = −1/2 veren θ = 2π/3 ve θ = 4π/3 açılarında dx/dθ ≠ 0 olduğundan teğet yataydır.
