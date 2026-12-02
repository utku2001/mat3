---
ders: MAT3
modul: "[[MAT3-09 Üç katlı integraller, silindirik ve küresel koordinatlar]]"
tags: [mat3, sorular]
---
# Üç katlı integraller, silindirik ve küresel koordinatlar · Sorular ve örnekler

> Modül: [[MAT3-09 Üç katlı integraller, silindirik ve küresel koordinatlar]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (7)
### S1. Dik koordinatlarda üç katlı integral ile dörtyüzlünün hacmi ve kütlesi
_Sınav tahmini / benzer alıştırma · Sınav tahmini · 2. Vize ve Final (9–15. Haftalar) · TAHMİN 20_  
Bologna ders planı · 12–13. haftalar · Bologna 12–13. hafta üç katlı integral ve kütle uygulamasına dayanır. Düzlemlerle sınırlı 3B bölgeden z sınırlarını ve xy izdüşümünü eksiksiz çıkarmayı sınar.

Birinci sekizlide ($x\ge0,\ y\ge0,\ z\ge0$) $2x+y+z=2$ düzlemiyle sınırlı $E$ dörtyüzlüsünün hacmini ve yoğunluğu $\delta(x,y,z)=x+z$ olduğunda toplam kütlesini üç katlı integralle bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **z sınırlarını ve xy izdüşümünü belirle.** Altta $z=0$, üstte $z=2-2x-y$ düzlemi vardır. $z=0$ kesitinde $2x+y\le2,\ x\ge0,\ y\ge0$ üçgeni elde edilir. Böylece 
>    $$
>    0\le x\le1,\qquad 0\le y\le2-2x,\qquad 0\le z\le2-2x-y.
>    $$
>    
> 2. **Hacmi üç katlı integralle hesapla.** $a=2-2x$ kısaltmasıyla 
>    $$
>    V=\int_0^1\int_0^a\int_0^{a-y}1\,dz\,dy\,dx=\int_0^1\int_0^a(a-y)\,dy\,dx=\int_0^1\frac{a^2}{2}\,dx.
>    $$
>    $a=2(1-x)$ yazılınca $V=\int_0^1 2(1-x)^2\,dx=2\left[-\tfrac{(1-x)^3}{3}\right]_0^1=\tfrac23$.
> 3. **Kütle için iç z integralini al.** 
>    $$
>    M=\int_0^1\int_0^a\int_0^{a-y}(x+z)\,dz\,dy\,dx.
>    $$
>    İç integral 
>    $$
>    \int_0^{a-y}(x+z)\,dz=x(a-y)+\frac{(a-y)^2}{2}.
>    $$
>    
> 4. **Orta y integralini t = a − y dönüşümüyle çöz.** $y\in[0,a]\iff t\in[0,a]$ olduğundan 
>    $$
>    \int_0^a\left(xt+\frac{t^2}{2}\right)dt=\frac{xa^2}{2}+\frac{a^3}{6}=2x(1-x)^2+\frac43(1-x)^3.
>    $$
>    
> 5. **Dış x integralini tamamla.** İlk parça $2\int_0^1(x-2x^2+x^3)\,dx=2\left(\tfrac12-\tfrac23+\tfrac14\right)=2\cdot\tfrac1{12}=\tfrac16$. İkinci parça $\tfrac43\int_0^1(1-x)^3\,dx=\tfrac43\cdot\tfrac14=\tfrac13$. Toplam kütle 
>    $$
>    M=\frac16+\frac13=\frac12.
>    $$
>    
> 6. **Ağırlık merkezi ve piramit hacmiyle bağımsız kontrol yap.** Eksen kesimleri $1,2,2$ olan dörtyüzlünün hacmi $\tfrac16(1)(2)(2)=\tfrac23$. Homojen dörtyüzlünün ağırlık merkezi dört köşenin ortalaması $(\tfrac14,\tfrac12,\tfrac12)$ olduğundan $\iiint_E(x+z)\,dV=(\bar x+\bar z)V=(\tfrac14+\tfrac12)\tfrac23=\tfrac12$ sonucu doğrular.
> 
> **Cevap:** 
> $$
> V=\frac23,\qquad M=\frac12.
> $$
> 

---

### S2. Silindirik koordinatlarla iki paraboloid arasında hacim ve kütle
_Sınav tahmini / benzer alıştırma · Sınav tahmini · 2. Vize ve Final (9–15. Haftalar) · TAHMİN 21_  
Bologna ders planı · 13. hafta · Bologna 13. hafta silindirik koordinatlarda üç katlı integral başlığının çekirdek soru tipidir. İki paraboloidin kesişim çemberini bulmayı ve dV = r dz dr dθ hacim elemanını doğru kurmayı ölçer.

Altta $z=x^2+y^2$ ve üstte $z=12-2x^2-2y^2$ paraboloidleri arasında kalan $E$ cisminin hacmini ve yoğunluğu $\delta(x,y,z)=z$ iken toplam kütlesini silindirik koordinatlarla bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Yüzeyleri silindirik biçime yaz ve kesişimi bul.** Alt yüzey $z=r^2$, üst yüzey $z=12-2r^2$. Kesişimde $r^2=12-2r^2\Rightarrow 3r^2=12\Rightarrow r=2$ (ve $z=4$). İzdüşüm bölgesi $0\le r\le2,\ 0\le\theta\le2\pi$ diskidir.
> 2. **Hacim integralini kur ve çöz.** $dV=r\,dz\,dr\,d\theta$ ile 
>    $$
>    V=\int_0^{2\pi}\int_0^2\int_{r^2}^{12-2r^2}r\,dz\,dr\,d\theta=2\pi\int_0^2 r(12-3r^2)\,dr=2\pi\left[6r^2-\frac34r^4\right]_0^2=2\pi(24-12)=24\pi.
>    $$
>    
> 3. **Kütle için iç z integralini hesapla.** $E$ üzerinde $z\ge r^2\ge0$ olduğundan yoğunluk pozitif ve 
>    $$
>    M=\int_0^{2\pi}\int_0^2\int_{r^2}^{12-2r^2}zr\,dz\,dr\,d\theta.
>    $$
>    İç integral 
>    $$
>    \int_{r^2}^{12-2r^2}z\,dz=\frac12\Big[(12-2r^2)^2-r^4\Big]=\frac12(144-48r^2+3r^4).
>    $$
>    
> 4. **Radyal ve açısal integralleri tamamla.** $r$ ile çarpıp $0$’dan $2$’ye entegre edelim: 
>    $$
>    \int_0^2\frac12(144r-48r^3+3r^5)\,dr=\frac12\left[72r^2-12r^4+\frac12r^6\right]_0^2=\frac12(288-192+32)=64.
>    $$
>    $\theta$ üzerinden $2\pi$ ile çarpınca $M=128\pi$.
> 5. **Yatay z kesitleriyle bağımsız sağlama yap.** $0\le z\le4$ için kesit alanı $\pi z$, $4\le z\le12$ için $\tfrac\pi2(12-z)$. Buradan $V=\int_0^4\pi z\,dz+\int_4^{12}\tfrac\pi2(12-z)\,dz=8\pi+16\pi=24\pi$ ve $M=\int_0^4\pi z^2\,dz+\int_4^{12}\tfrac\pi2z(12-z)\,dz=\tfrac{64\pi}{3}+\tfrac{320\pi}{3}=128\pi$ her iki değeri doğrular.
> 
> **Cevap:** 
> $$
> V=24\pi,\qquad M=128\pi.
> $$
> 

---

### S3. Küresel koordinatlarda küre–koni kesiminde üstel üç katlı integral
_Sınav tahmini / benzer alıştırma · Sınav tahmini · 2. Vize ve Final (9–15. Haftalar) · TAHMİN 22_  
Bologna ders planı · 13. hafta · Bologna 13. hafta küresel koordinatlar başlığının en seçici soru tipidir. Thomas düzeninde koni açısı φ’yi doğru okumayı ve ρ² sin φ hacim elemanını üstel integralle birleştirmeyi sınar.

$E=\left\{(x,y,z)\in\mathbb R^3:1\le x^2+y^2+z^2\le4,\ z\ge\sqrt{\dfrac{x^2+y^2}{3}}\right\}$ bölgesi üzerinde 
$$
I=\iiint_E e^{-(x^2+y^2+z^2)^{3/2}}\,dV
$$
integralini küresel koordinatlarla hesaplayın.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Küresel kabuk sınırlarını yaz.** $x^2+y^2+z^2=\rho^2$ olduğundan $1\le\rho^2\le4\iff 1\le\rho\le2$. Tam dönel simetri nedeniyle $0\le\theta\le2\pi$.
> 2. **Koni koşulundan φ aralığını çıkar.** $z\ge\sqrt{(x^2+y^2)/3}\ge0$ olduğundan $\phi\in[0,\pi/2]$. Küresel ifadeleri yerleştirince $\rho\cos\phi\ge\tfrac{\rho\sin\phi}{\sqrt3}$, yani $\tan\phi\le\sqrt3$ ve buradan $0\le\phi\le\pi/3$ elde edilir.
> 3. **İntegrali üç bağımsız çarpana ayır.** $dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ ve $(x^2+y^2+z^2)^{3/2}=\rho^3$ ile 
>    $$
>    I=\left(\int_0^{2\pi}d\theta\right)\left(\int_0^{\pi/3}\sin\phi\,d\phi\right)\left(\int_1^2 \rho^2e^{-\rho^3}\,d\rho\right).
>    $$
>    
> 4. **Açısal integralleri hesapla.** $\int_0^{2\pi}d\theta=2\pi$ ve 
>    $$
>    \int_0^{\pi/3}\sin\phi\,d\phi=\big[-\cos\phi\big]_0^{\pi/3}=-\frac12-(-1)=\frac12.
>    $$
>    
> 5. **Radyal integralde u = ρ³ dönüşümünü uygula.** $du=3\rho^2\,d\rho\Rightarrow\rho^2\,d\rho=\tfrac13\,du$; $\rho=1\Rightarrow u=1$, $\rho=2\Rightarrow u=8$: 
>    $$
>    \int_1^2 \rho^2e^{-\rho^3}\,d\rho=\frac13\int_1^8 e^{-u}\,du=\frac13\big[-e^{-u}\big]_1^8=\frac{e^{-1}-e^{-8}}{3}.
>    $$
>    
> 6. **Sonucu birleştir ve işaret/büyüklük kontrolü yap.** $I=(2\pi)\cdot\tfrac12\cdot\tfrac{e^{-1}-e^{-8}}{3}=\tfrac{\pi}{3}(e^{-1}-e^{-8})$. Bölge hacmi $2\pi\cdot\tfrac12\cdot\tfrac{8-1}{3}=\tfrac{7\pi}{3}$ ve $e^{-8}\le e^{-\rho^3}\le e^{-1}$ olduğundan sonuç beklenen $[\tfrac{7\pi}{3}e^{-8},\ \tfrac{7\pi}{3}e^{-1}]$ aralığındadır.
> 
> **Cevap:** 
> $$
> I=\frac{\pi}{3}\left(e^{-1}-e^{-8}\right).
> $$
> 

---

### S4. Birinci oktantta iki düzlem arasında üç katlı integral
_Başka üniversite sınav/arşiv sorusu · Bilkent MATH116 · 2009 Yaz 2. Vize, 2_  
[Bilkent MATH116 · 2009 Yaz 2. Vize çözümleri](https://sertoz.bilkent.edu.tr/courses/math116/2009summer/m2sol.pdf)

Birinci oktantta ($x,y,z\ge0$) $z+x+2y=4$ ve $2z+2x+y=8$ düzlemleri arasında kalan $E$ bölgesi üzerinde $\displaystyle\iiint_E y\,dV$ integralini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **İki düzlemi $y$ cinsinden karşılaştır.** Birinci oktantta iki düzlem:
>    
>    $$
>    y_1=\frac{4-x-z}{2},\qquad y_2=8-2x-2z=2(4-x-z).
>    $$
>    
>    $x+z\le4$ olduğu sürece $0\le y_1\le y_2$ sağlanır. İki düzlem $y=0,\ x+z=4$ doğrusu boyunca kesişir; dolayısıyla $E$’nin $xz$-düzlemine izdüşümü $0\le x\le4$, $0\le z\le4-x$ üçgenidir.
> 2. **Önce $y$’ye göre integre et.** $u=4-x-z\ge0$ kısaltmasıyla $y$ sınırları $u/2$ ile $2u$ arasındadır:
>    
>    $$
>    \int_{u/2}^{2u} y\,dy
>    =\left[\frac{y^2}{2}\right]_{u/2}^{2u}
>    =\frac12\left(4u^2-\frac{u^2}{4}\right)
>    =\frac{15}{8}u^2
>    =\frac{15}{8}(4-x-z)^2.
>    $$
>    
> 3. **Sırayla $z$ ve $x$ integrallerini hesapla.**
>    
>    $$
>    \begin{aligned}
>    \iiint_E y\,dV
>    &=\int_0^4\int_0^{4-x}\frac{15}{8}(4-x-z)^2\,dz\,dx\\
>    &=\int_0^4\frac{15}{8}\left[-\frac{(4-x-z)^3}{3}\right]_{z=0}^{z=4-x}dx
>    =\int_0^4\frac58(4-x)^3\,dx\\
>    &=\frac58\left[-\frac{(4-x)^4}{4}\right]_0^4
>    =\frac{5}{32}\cdot4^4=\frac{5\cdot256}{32}=40.
>    \end{aligned}
>    $$
>    
> 4. **İki dörtyüzlü farkıyla sonucu doğrula.** Eksenleri $a,b,c$’de kesen $T(a,b,c)$ dörtyüzlüsünün hacmi $\frac{abc}{6}$ ve ağırlık merkezi $(\frac a4,\frac b4,\frac c4)$ olduğundan $\iiint_{T(a,b,c)}y\,dV=\frac{ab^2c}{24}$. Burada $E=T(4,8,4)\setminus T(4,2,4)$ ve
>    
>    $$
>    \frac{4\cdot8^2\cdot4}{24}-\frac{4\cdot2^2\cdot4}{24}=\frac{128}{3}-\frac{8}{3}=\frac{120}{3}=40.
>    $$
>    
> 
> **Cevap:** $\displaystyle\iiint_E y\,dV=40.$

---

### S5. Paraboloid ile eğik düzlem arasındaki hacim (silindirik koordinatlar)
_Başka üniversite sınav/arşiv sorusu · UBC · §3.6, 6(c)_  
[UBC CLP-3 · §3.6 alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_cyl_int.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

Silindirik koordinatları kullanarak $z=x^2+y^2$ paraboloidinin üstünde ve $z=2y$ düzleminin altında kalan cismin hacmini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **İki yüzeyin kesişim izdüşümünü silindirik yaz.** $x^2+y^2\le2y\iff x^2+(y-1)^2\le1$. Silindirik koordinatlarda $r^2\le2r\sin\theta$, dolayısıyla $0\le r\le2\sin\theta$ ve $0\le\theta\le\pi$. Dikey sınırlar $r^2\le z\le2r\sin\theta$ olur.
> 2. **$z$ ve $r$ integrallerini hesapla.**
>    
>    $$
>    \begin{aligned}
>    V&=\int_0^\pi\int_0^{2\sin\theta}\int_{r^2}^{2r\sin\theta}r\,dz\,dr\,d\theta
>    =\int_0^\pi\int_0^{2\sin\theta}\bigl(2r^2\sin\theta-r^3\bigr)\,dr\,d\theta\\
>    &=\int_0^\pi\left[\frac23 r^3\sin\theta-\frac{r^4}{4}\right]_0^{2\sin\theta}d\theta
>    =\int_0^\pi\left(\frac{16}{3}-4\right)\sin^4\theta\,d\theta
>    =\frac43\int_0^\pi\sin^4\theta\,d\theta.
>    \end{aligned}
>    $$
>    
> 3. **Derece düşürme özdeşliğiyle $\theta$-integralini tamamla.**
>    
>    $$
>    \sin^4\theta
>    =\left(\frac{1-\cos2\theta}{2}\right)^2
>    =\frac14\left(1-2\cos2\theta+\frac{1+\cos4\theta}{2}\right)
>    =\frac38-\frac12\cos2\theta+\frac18\cos4\theta.
>    $$
>    
>    $[0,\pi]$ aralığında $\cos2\theta$ ve $\cos4\theta$ terimlerinin integrali sıfırdır. Böylece
>    
>    $$
>    V=\frac43\cdot\frac{3\pi}{8}=\frac{\pi}{2}.
>    $$
>    
> 4. **Kaydırılmış koordinatlarla sonucu kontrol et.** $u=x,\ v=y-1$ alınırsa taban $u^2+v^2\le1$ birim diski ve yükseklik $2y-(x^2+y^2)=1-(u^2+v^2)$ olur. Yarıçapı $1$, yüksekliği $1$ olan dairesel paraboloidin hacmi $\frac12\pi R^2H=\frac{\pi}{2}$.
> 
> **Cevap:** Cismin hacmi $V=\dfrac{\pi}{2}$.

---

### S6. Koni ile küre arasındaki bölgede küresel üç katlı integral
_Başka üniversite sınav/arşiv sorusu · UBC MATH 200 · Aralık 2006 Finali, 6(b)_  
[UBC MATH 200 · Aralık 2006 finali ve çözümleri](https://www.math.ubc.ca/~feldman/m200/M200sln_06D.pdf)

$z=\sqrt{x^2+y^2}$ konisinin üstünde ve $x^2+y^2+z^2=4$ küresinin içinde kalan $D$ bölgesi üzerinde $\displaystyle\iiint_D z\,dV$ integralini küresel koordinatlarla (Thomas notasyonu $\rho,\phi,\theta$) hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Küresel sınırları belirle.** Küre $x^2+y^2+z^2=4\iff\rho=2$ olduğundan $0\le\rho\le2$. Koni $z=\sqrt{x^2+y^2}\iff\rho\cos\phi=\rho\sin\phi$ ($z\ge0$) olduğundan $\tan\phi=1\implies\phi=\pi/4$; koninin üst tarafı $0\le\phi\le\pi/4$ aralığıdır. $z$-ekseni etrafında tam tur için $0\le\theta\le2\pi$.
> 2. **İntegrandı ve hacim elemanını yerleştir.** $z=\rho\cos\phi$ ve $dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ olduğundan
>    
>    $$
>    \iiint_D z\,dV
>    =\int_0^{2\pi}\int_0^{\pi/4}\int_0^2 (\rho\cos\phi)\,\rho^2\sin\phi\,d\rho\,d\phi\,d\theta.
>    $$
>    
> 3. **Ayrılabilir üç integrali hesapla.**
>    
>    $$
>    \begin{aligned}
>    \iiint_D z\,dV
>    &=\left(\int_0^{2\pi}d\theta\right)\left(\int_0^{\pi/4}\sin\phi\cos\phi\,d\phi\right)\left(\int_0^2\rho^3\,d\rho\right)\\
>    &=2\pi\cdot\left[\frac{\sin^2\phi}{2}\right]_0^{\pi/4}\cdot\left[\frac{\rho^4}{4}\right]_0^2
>    =2\pi\cdot\frac14\cdot4=2\pi.
>    \end{aligned}
>    $$
>    
> 4. **Silindirik koordinatlarla çapraz kontrol et.** Koni ile küre $r=\sqrt2$ çemberinde kesişir; $r\le z\le\sqrt{4-r^2}$ aralığında $2\pi\int_0^{\sqrt2}\frac12(4-r^2-r^2)r\,dr=\pi\bigl[2r^2-\frac{r^4}{2}\bigr]_0^{\sqrt2}=\pi(4-2)=2\pi$.
> 
> **Cevap:** $\displaystyle\iiint_D z\,dV=2\pi.$

---

### S7. Birinci oktant birim küresinde z-momenti ve yarım kürenin ağırlık merkezi
_Başka üniversite sınav/arşiv sorusu · UBC · §3.7, 17*_  
[UBC CLP-3 · §3.7 alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_sph_int.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

a) Birim kürenin birinci oktantta kalan $B=\{(x,y,z):x^2+y^2+z^2\le1,\ x,y,z\ge0\}$ parçası üzerinde $\displaystyle\iiint_B z\,dV$ integralini küresel koordinatlarla hesapla.

b) Bu sonucu ve simetriyi kullanarak üst birim yarım kürenin ($x^2+y^2+z^2\le1,\ z\ge0$) ağırlık merkezini $(\bar x,\bar y,\bar z)$ bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a) Birinci oktant için küresel sınırları yaz.** Thomas notasyonunda $0\le\rho\le1$, $0\le\phi\le\pi/2$ ve $0\le\theta\le\pi/2$. İntegrand $z=\rho\cos\phi$ ve hacim elemanı $dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$.
> 2. **a) Ayrılabilir integrali hesapla.**
>    
>    $$
>    \begin{aligned}
>    \iiint_B z\,dV
>    &=\left(\int_0^{\pi/2}d\theta\right)\left(\int_0^{\pi/2}\sin\phi\cos\phi\,d\phi\right)\left(\int_0^1\rho^3\,d\rho\right)\\
>    &=\frac{\pi}{2}\cdot\left[\frac{\sin^2\phi}{2}\right]_0^{\pi/2}\cdot\left[\frac{\rho^4}{4}\right]_0^1
>    =\frac{\pi}{2}\cdot\frac12\cdot\frac14=\frac{\pi}{16}.
>    \end{aligned}
>    $$
>    
> 3. **b) Simetriden $\bar x,\bar y$ ve üst yarım kürenin toplam $z$-momentini bul.** Üst birim yarım küre $H$, $xz$- ve $yz$-düzlemlerine göre simetrik olduğundan $\bar x=0$ ve $\bar y=0$. Ayrıca $z\ge0$ olan dört oktant parçası eş olduğundan
>    
>    $$
>    \iiint_H z\,dV=4\iiint_B z\,dV=4\cdot\frac{\pi}{16}=\frac{\pi}{4}.
>    $$
>    
> 4. **b) Hacme bölerek $\bar z$’yi bul.** Birim yarım kürenin hacmi $V(H)=\frac12\cdot\frac43\pi(1)^3=\frac{2\pi}{3}$. Buradan
>    
>    $$
>    \bar z=\frac{\iiint_H z\,dV}{V(H)}=\frac{\pi/4}{2\pi/3}=\frac38.
>    $$
>    
>    $\bar z=3/8=0{,}375<1/2$ çıkması, yarım kürenin kütlesinin tabana ($z=0$ yakınına) doğru daha yoğun toplanmasıyla uyumludur.
> 
> **Cevap:** a) $\displaystyle\iiint_B z\,dV=\frac{\pi}{16}$. b) Üst yarım kürenin ağırlık merkezi $\left(0,\ 0,\ \dfrac38\right)$.

## 🧩 Çözümlü örnekler (5)
### Ö1. Silindirik koordinatlarla iki paraboloid arası hacim
Altta z = 2(x² + y²) ve üstte z = 8 − 2(x² + y²) paraboloidleri arasında kalan cismin hacmini silindirik koordinatla bul.
$$
V=\int_0^{2\pi}\int_0^{\sqrt2}\int_{2r^2}^{8-2r^2}r\,dz\,dr\,d\theta=2\pi\Bigl[4r^2-r^4\Bigr]_0^{\sqrt2}=8\pi
$$

> [!example]- Çözüm
> 1. Silindirikte alt yüzey z = 2r², üst yüzey z = 8 − 2r² olur. Kesişim: 2r² = 8 − 2r² ⇒ 4r² = 8 ⇒ r = √2.
> 2. xy düzlemindeki taban izdüşümü 0 ≤ r ≤ √2, 0 ≤ θ ≤ 2π diskidir.
> 3. Hacim V = ∫[0,2π] ∫[0,√2] ∫[2r², 8−2r²] r dz dr dθ = 2π ∫[0,√2] (8r − 4r³) dr.
> 4. r integralini hesapla: 2π · [4r² − r⁴]₀^(√2) = 2π · (4·2 − 4) = 8π.
> 
> **Sonuç:** 8π

### Ö2. Küresel koordinatlarla küre–koni kesimi
x²+y²+z² ≤ 9 küresi içinde ve z ≥ √(3(x²+y²)) konisinin üstünde kalan bölgenin hacmini küresel koordinatla hesapla.
$$
V=\int_0^{2\pi}d\theta\int_0^{\pi/6}\sin\phi\,d\phi\int_0^3\rho^2\,d\rho=2\pi\left(1-\frac{\sqrt3}{2}\right)\cdot 9=9\pi(2-\sqrt3)
$$

> [!example]- Çözüm
> 1. Küre ρ = 3. Koni sınırı z = √3 r ⇒ ρ cos φ = √3 ρ sin φ ⇒ tan φ = 1/√3 ⇒ φ = π/6.
> 2. Koninin üst kısmı (içi) +z eksenine yakın bölgedir: 0 ≤ φ ≤ π/6, 0 ≤ ρ ≤ 3, 0 ≤ θ ≤ 2π.
> 3. Sabit sınırlar nedeniyle hacim V = (∫[0,2π] dθ)(∫[0,π/6] sin φ dφ)(∫[0,3] ρ² dρ) olarak ayrılır.
> 4. Hesap: V = 2π · (1 − √3/2) · 9 = 9π(2 − √3).
> 
> **Sonuç:** 9π(2 − √3)

### Ö3. Değişken yoğunluklu silindirin kütlesi
x²+y² ≤ 4 ve 0 ≤ z ≤ 3 silindirinde yoğunluk δ(x,y,z) = z√(x²+y²) ise toplam kütleyi bul.
$$
m=\left(\int_0^{2\pi}d\theta\right)\left(\int_0^2 r^2\,dr\right)\left(\int_0^3 z\,dz\right)=2\pi\cdot\frac83\cdot\frac92=24\pi
$$

> [!example]- Çözüm
> 1. Silindirik koordinatlarda bölge sabit sınırlarla 0 ≤ r ≤ 2, 0 ≤ θ ≤ 2π, 0 ≤ z ≤ 3 olur.
> 2. Yoğunluk δ = z·r ve hacim elemanı dV = r dz dr dθ çarpılınca integrand z r² hâline gelir.
> 3. Üç sınır sabit ve integrand ayrılabilir olduğundan m = (∫[0,2π] dθ)(∫[0,2] r² dr)(∫[0,3] z dz) yazılır.
> 4. Değerler çarpılır: m = 2π · (8/3) · (9/2) = 24π.
> 
> **Sonuç:** 24π

### Ö4. Eksen dışı paraboloid–düzlem kesitinin hacmi (silindirik) · _orta_
Alttan z = x² + y² paraboloidi, üstten z = 2y düzlemi ile sınırlı katı cismin hacmini silindirik koordinatlarda hesapla.
$$
\begin{aligned}
V&=\int_0^\pi\int_0^{2\sin\theta}\int_{r^2}^{2r\sin\theta} r\,dz\,dr\,d\theta=\int_0^\pi\int_0^{2\sin\theta}\bigl(2r^2\sin\theta-r^3\bigr)\,dr\,d\theta \\
&=\int_0^\pi\left(\frac{16}{3}-4\right)\sin^4\theta\,d\theta=\frac43\cdot\frac{3\pi}{8}=\frac{\pi}{2}
\end{aligned}
$$

> [!example]- Çözüm
> 1. Kesişim eğrisinin xy düzlemindeki izdüşümünü bul: x² + y² = 2y ⇔ x² + (y − 1)² = 1. Silindirik koordinatlarda bu taban r ≤ 2 sin θ ve 0 ≤ θ ≤ π ile taranır.
> 2. Taban diski içinde r² ≤ 2r sin θ olduğundan z sınırları r² ≤ z ≤ 2r sin θ olur.
> 3. z ve r integrallerini sırayla al: ∫[0, 2 sin θ] (2r² sin θ − r³) dr = (16/3 − 4) sin⁴θ = (4/3) sin⁴θ.
> 4. sin⁴θ = 3/8 − (1/2) cos(2θ) + (1/8) cos(4θ) indirgemesiyle ∫[0, π] sin⁴θ dθ = 3π/8 bulunur ve V = (4/3)·(3π/8) = π/2 elde edilir.
> 
> **Sonuç:** π/2

### Ö5. Homojen yarım kürenin kütle merkezi (küresel koordinatlar) · _zor_
Sabit yoğunluklu δ = 1 olan E: x² + y² + z² ≤ a², z ≥ 0 (a > 0) yarım küresinin kütle merkezi (x̄, ȳ, z̄) koordinatlarını küresel koordinatlarla hesapla.
$$
\begin{aligned}
M&=\int_0^{2\pi}\int_0^{\pi/2}\int_0^a \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=\frac{2\pi a^3}{3} \\
M_{xy}&=\int_0^{2\pi}d\theta\int_0^{\pi/2}\sin\varphi\cos\varphi\,d\varphi\int_0^a \rho^3\,d\rho=2\pi\cdot\frac12\cdot\frac{a^4}{4}=\frac{\pi a^4}{4} \\
\bar z&=\frac{M_{xy}}{M}=\frac{\pi a^4/4}{2\pi a^3/3}=\frac{3a}{8}\ \Longrightarrow\ (\bar x,\bar y,\bar z)=\left(0,\,0,\,\frac{3a}{8}\right)
\end{aligned}
$$

> [!example]- Çözüm
> 1. Bölge ve yoğunluk xz ile yz düzlemlerine göre tamamen simetrik olduğundan x̄ = 0 ve ȳ = 0 doğrudan elde edilir.
> 2. Yarım kürenin sınırları 0 ≤ ρ ≤ a, 0 ≤ φ ≤ π/2 ve 0 ≤ θ ≤ 2π’dir; toplam kütle (hacim) M = 2π·(1)·(a³/3) = 2πa³/3 bulunur.
> 3. xy düzlemine göre birinci moment M_{xy} = ∭_E z dV integralini küresel koordinatlarda kur: z dV = (ρ cos φ)(ρ² sin φ dρ dφ dθ).
> 4. Üç ayrılabilir tek katlı integralin çarpımından M_{xy} = πa⁴/4 ve z̄ = M_{xy}/M = 3a/8 elde edilir.
> 
> **Sonuç:** (0, 0, 3a/8)

## 📝 Test soruları (11)
### T1. x ≥ 0, y ≥ 0, z ≥ 0 ve x + y + z ≤ 1 dörtyüzlüsünün hacmi kaçtır? · _orta_
A) 1/2  
B) 1/3  
C) 1/6  
D) 1

> [!success]- Cevap
> **C) 1/6** — Taban üçgeninin alanı 1/2, yükseklik 1. Piramit hacmi V = ∫[0,1] ∫[0,1−x] (1−x−y) dy dx = 1/6.

### T2. Silindirik koordinatlarda hacim elemanı dV aşağıdakilerden hangisidir? · _kolay_
A) dz dr dθ  
B) r dz dr dθ  
C) r² dz dr dθ  
D) ρ² sin φ dρ dφ dθ

> [!success]- Cevap
> **B) r dz dr dθ** — Silindirikte xy kutupsal elemanı r dr dθ yükseklik dz ile çarpılır: dV = r dz dr dθ.

### T3. Thomas konvansiyonunda z = √(x²+y²) üst konisi küresel koordinatlarda hangi denkleme karşılık gelir? · _orta_
A) φ = π/4  
B) φ = π/2  
C) θ = π/4  
D) ρ = 1

> [!success]- Cevap
> **A) φ = π/4** — ρ cos φ = ρ sin φ ⇒ tan φ = 1; +z ekseninden açı 0 ≤ φ < π/2 olduğu için φ = π/4 bulunur.

### T4. Tam küre x²+y²+z² ≤ a² için küresel koordinatlarda φ ve θ aralıkları nedir? · _kolay_
A) 0 ≤ φ ≤ 2π, 0 ≤ θ ≤ π  
B) 0 ≤ φ ≤ π/2, 0 ≤ θ ≤ 2π  
C) 0 ≤ φ ≤ π, 0 ≤ θ ≤ 2π  
D) 0 ≤ φ ≤ π, 0 ≤ θ ≤ π

> [!success]- Cevap
> **C) 0 ≤ φ ≤ π, 0 ≤ θ ≤ 2π** — Kuzey kutbundan güney kutbuna φ ∈ [0, π], tam tur yatay dönüş için θ ∈ [0, 2π] alınır.

### T5. x²+y²+z² ≤ 1, z ≥ 0 yarım küresi üzerinde ∭_E z dV kaçtır? · _zor_
A) π/2  
B) π/4  
C) 2π/3  
D) π/3

> [!success]- Cevap
> **B) π/4** — Küreselde z = ρ cos φ. ∫[0,2π] dθ · ∫[0,π/2] sin φ cos φ dφ · ∫[0,1] ρ³ dρ = 2π · (1/2) · (1/4) = π/4.

### T6. E = [0, 2] × [−1, 1] × [0, 3] dikdörtgenler prizması üzerinde ∭_E (x + z) dV integralinin değeri kaçtır? · _kolay_
A) 15  
B) 30  
C) 24  
D) 36

> [!success]- Cevap
> **B) 30** — İçten dışa: ∫[0,3] (x + z) dz = 3x + 9/2; y ∈ [−1,1] üzerinde 2 ile çarpılır (6x + 9); x ∈ [0,2] üzerinde [3x² + 9x]₀² = 12 + 18 = 30 elde edilir.

### T7. Thomas konvansiyonunda küresel koordinatların (ρ, φ, θ) hacim elemanı dV aşağıdakilerden hangisidir? · _kolay_
A) ρ² sin φ dρ dφ dθ  
B) ρ² cos φ dρ dφ dθ  
C) ρ sin φ dρ dφ dθ  
D) ρ² sin²φ dρ dφ dθ

> [!success]- Cevap
> **A) ρ² sin φ dρ dφ dθ** — x = ρ sin φ cos θ, y = ρ sin φ sin θ, z = ρ cos φ dönüşümünün Jakobiyeni |J| = ρ² sin φ olduğundan hacim elemanı dV = ρ² sin φ dρ dφ dθ olur.

### T8. x² + y² ≤ 9 ve 0 ≤ z ≤ 4 silindiri üzerinde ∭_E (x² + y²) dV integralinin değeri kaçtır? · _orta_
A) 81π  
B) 108π  
C) 162π  
D) 324π

> [!success]- Cevap
> **C) 162π** — Silindirik koordinatlarda 0 ≤ θ ≤ 2π, 0 ≤ r ≤ 3, 0 ≤ z ≤ 4 ve integrand r²·r = r³’tür. Sonuç 2π · 4 · [r⁴/4]₀³ = 8π · (81/4) = 162π bulunur.

### T9. x² + y² + z² = 4z küresinin Thomas konvansiyonunda küresel koordinatlardaki denklemi hangisidir? · _orta_
A) ρ = 4 sin φ  
B) ρ = 2 cos φ  
C) ρ = 4 cos θ  
D) ρ = 4 cos φ

> [!success]- Cevap
> **D) ρ = 4 cos φ** — x² + y² + z² = ρ² ve z = ρ cos φ yerine yazıldığında ρ² = 4ρ cos φ elde edilir; orijin de φ = π/2 ile dâhil olduğundan denklem ρ = 4 cos φ (0 ≤ φ ≤ π/2) olur.

### T10. E = {(x,y,z) : 0 ≤ z ≤ x² + y², x² + y² ≤ 2y} bölgesinin hacmi silindirik koordinatlarda kaçtır? · _zor_
A) 3π/2  
B) 3π/4  
C) π  
D) 2π

> [!success]- Cevap
> **A) 3π/2** — Taban 0 ≤ θ ≤ π, 0 ≤ r ≤ 2 sin θ ve 0 ≤ z ≤ r². V = ∫[0,π] ∫[0, 2 sin θ] r³ dr dθ = 4 ∫[0,π] sin⁴θ dθ = 4·(3π/8) = 3π/2 bulunur.

### T11. ∫[0, 1] ∫[0, √(1−x²)] ∫[√(x²+y²), √(2−x²−y²)] z dz dy dx integralinin küresel koordinatlardaki (Thomas konvansiyonu) eşdeğeri hangisidir? · _zor_
A) ∫[0, 2π] ∫[0, π/4] ∫[0, √2] ρ³ sin φ cos φ dρ dφ dθ  
B) ∫[0, π/2] ∫[0, π/4] ∫[0, 2] ρ³ sin φ cos φ dρ dφ dθ  
C) ∫[0, π/2] ∫[0, π/4] ∫[0, √2] ρ³ sin φ cos φ dρ dφ dθ  
D) ∫[0, π/2] ∫[π/4, π/2] ∫[0, √2] ρ² sin φ cos φ dρ dφ dθ

> [!success]- Cevap
> **C) ∫[0, π/2] ∫[0, π/4] ∫[0, √2] ρ³ sin φ cos φ dρ dφ dθ** — x, y ≥ 0 olduğundan 0 ≤ θ ≤ π/2; z ≥ √(x²+y²) konisi 0 ≤ φ ≤ π/4; x²+y²+z² ≤ 2 küresi 0 ≤ ρ ≤ √2 verir. İntegrand z dV = (ρ cos φ)(ρ² sin φ dρ dφ dθ) = ρ³ sin φ cos φ dρ dφ dθ olur.
