---
ders: MAT3
sinav: 1. Vize
tags: [mat3, sorular, ornek-sinav]
olusturma: 2026-12-01
---
# MAT3 1. Vize Örnek Sınav Soruları

> [!note] Bu sorular nereden geliyor?
> Türk ve yabancı üniversitelerin çıkmış vize/final, quiz ve örnek sınavlarından seçildi ve Türkçeye çevrildi. **Hiçbiri YTÜ çıkmış sorusu değildir.** "YTÜ · Ders içi örnek" etiketli sorular hocanın derste tahtada çözdüğü örneklerdir; kaynak bağlantısı yoktur. Her sorunun altında kaynak PDF bağlantısı var. Çözümler bu not için yazıldı; kaynakta resmî cevap varsa karşılaştırıldı. Sınav kapsamı için hocanın duyurusu esastır.
> Önce kendin dene; çözümler katlı. Çözdüğün soruları [[Çözülen Sorular]] tablosuna ekle. Tüm liste: [[Örnek Sınav Soruları]]

**Toplam 30 soru**
- [[MAT3-01 Kutupsal koordinatlar]]: 6 soru
- [[MAT3-02 Vektörler ve uzay geometrisi]]: 5 soru
- [[MAT3-03 Çok değişkenli limit]]: 5 soru
- [[MAT3-04 Kısmi türev ve zincir kuralı]]: 5 soru
- [[MAT3-05 Gradyan ve teğet düzlem]]: 4 soru
- [[MAT3-06 Maksimum, minimum ve Lagrange]]: 5 soru

## 01 Kutupsal koordinatlar

> Modül: [[MAT3-01 Kutupsal koordinatlar]] · Bu modülün kendi soruları: [[MAT3-01 Sorular ve örnekler]]

### S1. Logaritmik spiralin yay uzunluğu
_Konu: Kutupsal yay uzunluğu · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 53, Güz 2003 Vize 1 soru 1](https://math.berkeley.edu/~hutching/teach/53-2008/midterm1-2003.pdf#page=1)

(a) Kutupsal koordinatlarda $r = e^{2\theta},\ 0 \le \theta \le 2\pi$ ile verilen eğrinin kabaca grafiğini çizin.  
(b) Bu eğrinin uzunluğunu hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $r$, $\theta$ arttıkça üstel olarak büyür. $\theta=0$'da $r=1$ olur ve eğri orijinden uzaklaşarak saat yönünün tersine bir tur döner. Bu bir logaritmik spiraldir. Tur sonunda $r=e^{4\pi}$ olur.
> 2. (b) Kutupsal yay uzunluğu formülünde $r' = 2e^{2\theta}$ alınır:
> $$L=\int_0^{2\pi}\sqrt{r^2+(r')^2}\,d\theta=\int_0^{2\pi}\sqrt{e^{4\theta}+4e^{4\theta}}\,d\theta=\sqrt5\int_0^{2\pi}e^{2\theta}\,d\theta$$
> 3. $$L=\frac{\sqrt5}{2}\left(e^{4\pi}-1\right)$$
>
> **Cevap:** $L=\dfrac{\sqrt5}{2}\,(e^{4\pi}-1)$

---

### S2. $r = 5\sec\theta$ ile iki ışın arasındaki alan
_Konu: Kutupsal alan · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 53, Güz 2007 Vize 1 soru 1](https://math.berkeley.edu/~hutching/teach/53-2008/midterm1-2007f.pdf#page=1)

$r = 5\sec\theta$, $\theta=-\pi/4$ ve $\theta=\pi/4$ kutupsal eğrilerinin sınırladığı bölgenin alanını bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. $r=5\sec\theta \iff r\cos\theta=5 \iff x=5$ olduğundan bu eğri düşey bir doğrudur. Bölge, orijinden çıkan $\theta=\pm\pi/4$ ışınlarıyla $x=5$ doğrusunun arasında kalan üçgendir.
> 2. Kutupsal alan formülüyle:
> $$A=\frac12\int_{-\pi/4}^{\pi/4}25\sec^2\theta\,d\theta=\frac{25}{2}\Big[\tan\theta\Big]_{-\pi/4}^{\pi/4}=\frac{25}{2}\cdot 2=25$$
> 3. Kontrol: Üçgenin köşeleri $(0,0)$, $(5,5)$ ve $(5,-5)$'tir. Alan $\tfrac12\cdot 10\cdot 5=25$ çıkar.
>
> **Cevap:** $A=25$

---

### S3. Bir doğrunun kutupsal denklemi
_Konu: Kartezyen–kutupsal dönüşüm · Zorluk: Kolay_  
Yabancı · Örnek/pratik sınav · [UCLA · Math 32A, Bahar 2002 Pratik Vize 1 soru 4](https://www.math.ucla.edu/~shlyakht/32a.2.02s/midterm1/32a-practice-midterm1.pdf#page=6)

$y = 3x + 1$ doğrusunu kutupsal koordinatlarda veren bir denklem bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. $x=r\cos\theta$ ve $y=r\sin\theta$ yazılır: $r\sin\theta = 3r\cos\theta + 1$.
> 2. $r(\sin\theta-3\cos\theta)=1$ olur. Doğru orijinden geçmediği için $\sin\theta-3\cos\theta\neq 0$ olan açılarda:
> $$r=\frac{1}{\sin\theta-3\cos\theta}$$
>
> **Cevap:** $r=\dfrac{1}{\sin\theta-3\cos\theta}$

---

### S4. Gülün bir yaprağının içinde, çemberin dışında kalan alan
_Konu: Kutupsal alan, kesişim noktaları · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [Lehigh University · Math 22, Kutupsal koordinatlar pratik sınavı soru 6](https://www.lehigh.edu/~mas906/pex/lu22pex1003-04polar.pdf#page=5)

$r = 4\cos(2\theta)$ eğrisinin bir yaprağının içinde ve $r = 2$ eğrisinin dışında kalan bölgenin alanını bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. Kesişim için $4\cos 2\theta = 2$ çözülür: $\cos 2\theta=\tfrac12$, yani $\theta=\pm\pi/6$. Bu açılar $x$ ekseni üzerindeki yaprakta, $-\pi/4\le\theta\le\pi/4$ aralığındadır.
> 2. Simetriden yararlanarak:
> $$A=\frac12\int_{-\pi/6}^{\pi/6}\left(16\cos^2 2\theta-4\right)d\theta=\int_0^{\pi/6}\left(8+8\cos4\theta-4\right)d\theta$$
> 3. $$A=\Big[4\theta+2\sin4\theta\Big]_0^{\pi/6}=\frac{2\pi}{3}+2\cdot\frac{\sqrt3}{2}=\frac{2\pi}{3}+\sqrt3$$
>
> **Cevap:** $A=\dfrac{2\pi}{3}+\sqrt3$

---

### S5. Kardioidin yatay ve düşey teğetleri
_Konu: Kutupsal teğet eğimi · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [Lehigh University · Math 22, Kutupsal koordinatlar pratik sınavı soru 7](https://www.lehigh.edu/~mas906/pex/lu22pex1003-04polar.pdf#page=6)

$r = 1 + \sin\theta$ eğrisi üzerinde teğet doğrusunun yatay ya da düşey olduğu noktaları bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. $x=r\cos\theta=\cos\theta+\sin\theta\cos\theta$ ve $y=r\sin\theta=\sin\theta+\sin^2\theta$ olur.
> 2. Türevler:
> $$\frac{dy}{d\theta}=\cos\theta(1+2\sin\theta),\qquad \frac{dx}{d\theta}=1-\sin\theta-2\sin^2\theta=-(2\sin\theta-1)(\sin\theta+1)$$
> 3. **Yatay teğet** ($dy/d\theta=0$, $dx/d\theta\ne0$): $\theta=\pi/2$ için nokta $(0,2)$'dir. $\sin\theta=-\tfrac12$ için ($\theta=7\pi/6$ ve $11\pi/6$, $r=\tfrac12$) noktalar $\left(\mp\tfrac{\sqrt3}{4},-\tfrac14\right)$'tür.
> 4. **Düşey teğet** ($dx/d\theta=0$, $dy/d\theta\ne0$): $\sin\theta=\tfrac12$ için ($\theta=\pi/6$ ve $5\pi/6$, $r=\tfrac32$) noktalar $\left(\pm\tfrac{3\sqrt3}{4},\tfrac34\right)$'tür.
> 5. $\theta=3\pi/2$'de iki türev de sıfırdır; bu nokta kutuptur ($r=0$). $\theta\to3\pi/2$ iken $dy/dx\approx \dfrac{-\cos\theta}{3(1+\sin\theta)}\to\pm\infty$ olur. Yani kardioidin sivri ucunda teğet düşeydir.
>
> **Cevap:** Yatay teğet: $(0,2)$ ve $(\pm\sqrt3/4,\,-1/4)$. Düşey teğet: $(\pm 3\sqrt3/4,\,3/4)$; ayrıca kutupta $(0,0)$ sivri uçta düşey teğet vardır.

---

### S6. $r = 3+\cos 3\theta$ eğrisinde teğet eğimi
_Konu: Kutupsal teğet eğimi · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [Lehigh University · Math 22, Kutupsal koordinatlar pratik sınavı soru 8](https://www.lehigh.edu/~mas906/pex/lu22pex1003-04polar.pdf#page=7)

$r = 3 + \cos(3\theta)$ eğrisinin $\theta = \pi/2$ noktasındaki teğet doğrusunun eğimini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. $\theta=\pi/2$'de $r=3+\cos(3\pi/2)=3$ ve $r'=-3\sin3\theta=-3\sin(3\pi/2)=3$ olur.
> 2. Kutupsal eğim formülü:
> $$\frac{dy}{dx}=\frac{r'\sin\theta+r\cos\theta}{r'\cos\theta-r\sin\theta}=\frac{3\cdot1+3\cdot0}{3\cdot0-3\cdot1}=-1$$
>
> **Cevap:** $dy/dx=-1$

---

## 02 Vektörler ve uzay geometrisi

> Modül: [[MAT3-02 Vektörler ve uzay geometrisi]] · Bu modülün kendi soruları: [[MAT3-02 Sorular ve örnekler]]

### S7. Doğru ile düzlemin kesişimi ve bir vektörün düzleme izdüşümü
_Konu: Doğru–düzlem kesişimi, izdüşüm · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [UCLA · Math 32A, Güz 2025 Pratik Vize 1 soru 1](https://jsempliner.github.io/Teaching/Math32A2025F/Practice_Midterm.pdf#page=2)

$P:\ 2x - 3y + z = 5$ düzlemi ve $\vec l(t) = (1,2,-4) + t\,(3,1,2)$ ile parametrelenen $L$ doğrusu veriliyor.  
(a) $L$ doğrusunun $P$ düzlemiyle kesişim noktasını bulun.  
(b) $(3,1,2)$ vektörünün $P$ düzlemine izdüşümünü hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) Doğrunun noktası düzlem denkleminde yerine yazılır: $2(1+3t)-3(2+t)+(-4+2t)=5t-8=5$, buradan $t=\tfrac{13}{5}$.
> 2. Kesişim noktası $\left(1+\tfrac{39}{5},\ 2+\tfrac{13}{5},\ -4+\tfrac{26}{5}\right)=\left(\tfrac{44}{5},\tfrac{23}{5},\tfrac65\right)$'tir. Kontrol: $\tfrac{88-69+6}{5}=5$ ✓.
> 3. (b) Düzlemin normali $\vec n=(2,-3,1)$, $|\vec n|^2=14$ ve $\vec v\cdot\vec n=6-3+2=5$'tir. Normal bileşen çıkarılır:
> $$\vec v_{\parallel}=\vec v-\frac{\vec v\cdot\vec n}{|\vec n|^2}\vec n=(3,1,2)-\frac{5}{14}(2,-3,1)=\left(\frac{16}{7},\frac{29}{14},\frac{23}{14}\right)$$
> 4. Kontrol: $\vec v_\parallel\cdot\vec n=\tfrac{64-87+23}{14}=0$ ✓.
>
> **Cevap:** (a) $\left(\tfrac{44}{5},\tfrac{23}{5},\tfrac{6}{5}\right)$; (b) $\left(\tfrac{16}{7},\tfrac{29}{14},\tfrac{23}{14}\right)$

---

### S8. Uzay üçgeni: alan, düzlem ve bir doğruyla kesişim
_Konu: Vektörel çarpım, düzlem denklemi · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1A soru 1](https://people.math.harvard.edu/~auroux/53f17/prac1A.pdf#page=1)

$P_0(2,1,0)$, $P_1(1,0,1)$ ve $P_2(2,-1,1)$ noktaları veriliyor.  
(a) Köşeleri bu üç nokta olan üçgenin alanını bulun.  
(b) Üç noktayı içeren düzlemin denklemini bulun.  
(c) $\vec V=\langle 1,1,1\rangle$ vektörüne paralel olup $S(-1,0,0)$ noktasından geçen doğrunun bu düzlemle kesişim noktasını bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. $\overrightarrow{P_0P_1}=\langle-1,-1,1\rangle$ ve $\overrightarrow{P_0P_2}=\langle0,-2,1\rangle$ olur.
> 2. Vektörel çarpım:
> $$\overrightarrow{P_0P_1}\times\overrightarrow{P_0P_2}=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\-1&-1&1\\0&-2&1\end{vmatrix}=\langle1,1,2\rangle$$
> 3. (a) Alan $=\tfrac12|\langle1,1,2\rangle|=\tfrac{\sqrt6}{2}$.
> 4. (b) Normal $\langle1,1,2\rangle$ ve $P_0$ noktası kullanılınca $x+y+2z=3$ bulunur. $P_1$ ve $P_2$ de bu denklemi sağlar.
> 5. (c) Doğru: $(-1+t,\ t,\ t)$. Yerine yazınca $-1+t+t+2t=3$, yani $t=1$; kesişim noktası $(0,1,1)$'dir.
>
> **Cevap:** (a) $\sqrt6/2$; (b) $x+y+2z=3$; (c) $(0,1,1)$. (Kaynaktaki resmi çözümle aynı.)

---

### S9. İki düzlem arasındaki açı ve kesişim doğrusunun doğrultusu
_Konu: Düzlemler arası açı, vektörel çarpım · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 53, Güz 2003 Vize 1 soru 5](https://math.berkeley.edu/~hutching/teach/53-2008/midterm1-2003.pdf#page=1)

(a) $2x + 2y + z = 5$ ve $2x - y - 2z = -1$ düzlemlerinin normal vektörlerini bulun.  
(b) Bu iki düzlem bir $L$ doğrusu boyunca kesişir. Düzlemler hangi açıyla kesişir? (İpucu: Bu açı, iki normal vektör arasındaki açıdır.)  
(c) $L$ doğrusuna teğet bir vektör bulun. (İpucu: Bu vektör iki normale de dik olmalıdır.)

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $\vec n_1=\langle2,2,1\rangle$ ve $\vec n_2=\langle2,-1,-2\rangle$.
> 2. (b) $\vec n_1\cdot\vec n_2=4-2-2=0$ olduğundan $\cos\theta=0$ ve $\theta=\pi/2$ olur; düzlemler diktir.
> 3. (c) Doğrultu vektörü:
> $$\vec n_1\times\vec n_2=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\2&2&1\\2&-1&-2\end{vmatrix}=\langle-3,6,-6\rangle\ \parallel\ \langle1,-2,2\rangle$$
>
> **Cevap:** (a) $\langle2,2,1\rangle$, $\langle2,-1,-2\rangle$; (b) $90^\circ$; (c) $\langle1,-2,2\rangle$ (ya da herhangi bir katı)

---

### S10. Paralel düzlem, dik doğru ve izdüşüm noktası
_Konu: Düzlem/doğru denklemleri, nokta–düzlem uzaklığı · Zorluk: Orta_  
Yabancı · Çıkmış vize (telafi) · [Georgia Tech · MATH 2551, Yaz 2025 Vize 1 telafi (C) soru 4](https://sbarone7.math.gatech.edu/ma2551su25_exam1C_makeup.pdf#page=4)

$P_1$ düzlemi $2x - 2y + z = 1$ denklemiyle veriliyor ve $Q=(1,2,1)$ bir nokta.  
(a) $Q$ noktasını içeren ve $P_1$'e paralel olan $P_2$ düzleminin denklemini bulun.  
(b) $Q$'dan geçen ve iki düzleme de dik olan $\ell$ doğrusunun denklemini bulun.  
(c) $\ell$ doğrusunun $P_1$ düzlemini kestiği $R$ noktasını bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) Paralel düzlemlerin normali aynıdır, $\vec n=\langle2,-2,1\rangle$. $Q$ noktasında $2-4+1=-1$ olduğundan $P_2:\ 2x-2y+z=-1$.
> 2. (b) $\ell(t)=(1+2t,\ 2-2t,\ 1+t)$.
> 3. (c) $2(1+2t)-2(2-2t)+(1+t)=9t-1=1$, buradan $t=\tfrac29$ ve $R=\left(\tfrac{13}{9},\tfrac{14}{9},\tfrac{11}{9}\right)$.
> 4. Not: $|QR|=\tfrac29|\vec n|=\tfrac29\cdot3=\tfrac23$ çıkar. Bu, nokta–düzlem uzaklık formülünün verdiği $\dfrac{|-1-1|}{3}=\tfrac23$ değeriyle aynıdır. Aynı değer iki paralel düzlem arasındaki uzaklıktır.
>
> **Cevap:** (a) $2x-2y+z=-1$; (b) $\ell(t)=(1+2t,\,2-2t,\,1+t)$; (c) $R=\left(\tfrac{13}{9},\tfrac{14}{9},\tfrac{11}{9}\right)$

---

### S11. Helis üzerinde verilen yay uzunluğundaki nokta
_Konu: Uzay eğrisi yay uzunluğu · Zorluk: Orta_  
Yabancı · Çıkmış vize (telafi) · [Georgia Tech · MATH 2550, Güz 2025 Vize 1 telafi (C) soru 3](https://sbarone7.math.gatech.edu/ma2550f25_exam1C_makeup.pdf#page=3)

$\vec r(t) = \langle \cos t, \sin t, t\rangle$ helisi üzerinde, $(1,0,0)$ noktasından başlayıp parametre artış yönünde $\sqrt2\,\pi/2$ uzaklıkta bulunan noktanın koordinatlarını bulun. (İpucu: Uygun bir $t_0$ için $s(t)=\int_{t_0}^{t}|\vec r\,'(\tau)|\,d\tau$ yay uzunluğu parametresini bulun.)

> [!example]- Çözüm (önce kendin dene)
> 1. $(1,0,0)=\vec r(0)$ olduğundan $t_0=0$ seçilir.
> 2. $\vec r\,'(t)=\langle-\sin t,\cos t,1\rangle$ ve $|\vec r\,'(t)|=\sqrt2$ olduğundan $s(t)=\sqrt2\,t$ bulunur.
> 3. $s=\sqrt2\,\pi/2$ için $t=\pi/2$ olur ve nokta $\vec r(\pi/2)=\left(0,1,\tfrac{\pi}{2}\right)$'dir.
>
> **Cevap:** $\left(0,\,1,\,\pi/2\right)$

---

## 03 Çok değişkenli limit

> Modül: [[MAT3-03 Çok değişkenli limit]] · Bu modülün kendi soruları: [[MAT3-03 Sorular ve örnekler]]

### S12. Kök içeren fonksiyonun tanım kümesi
_Konu: Tanım kümesi · Zorluk: Kolay_  
Yabancı · Çıkmış vize (telafi) · [Georgia Tech · MATH 2551, Yaz 2025 Vize 1 telafi (C) soru 7](https://sbarone7.math.gatech.edu/ma2551su25_exam1C_makeup.pdf#page=7)

$f(x,y)=\dfrac{1}{\sqrt{9-x^2-y^2}}$ fonksiyonunun tanım kümesini bulun ve $xy$-düzleminde çizin. Sınırın her parçasının tanım kümesine dahil olup olmadığını belirtin.

> [!example]- Çözüm (önce kendin dene)
> 1. Kökün içi negatif olamaz ve payda sıfır olamaz. Bu yüzden $9-x^2-y^2>0$, yani $x^2+y^2<9$ olmalıdır.
> 2. Tanım kümesi, merkezi orijinde ve yarıçapı $3$ olan açık disktir. Sınırdaki $x^2+y^2=9$ çemberinde payda sıfır olduğundan çember dahil değildir; çizimde kesikli gösterilir.
>
> **Cevap:** $D=\{(x,y): x^2+y^2<9\}$; sınır çemberi dahil değildir.

---

### S13. Sadeleştirmeyle limit
_Konu: Limit hesabı · Zorluk: Kolay_  
Yabancı · Çıkmış vize (telafi) · [Georgia Tech · MATH 2550, Güz 2025 Vize 1 telafi (C) soru 6](https://sbarone7.math.gatech.edu/ma2550f25_exam1C_makeup.pdf#page=6)

Limiti bulun ya da limitin olmadığını gösterin. Kullandığınız yöntemi belirtin.
$$\lim_{(x,y)\to(8,8)}\frac{x+y-16}{\sqrt{x+y}-4}$$

> [!example]- Çözüm (önce kendin dene)
> 1. $u=\sqrt{x+y}$ denirse $x+y-16=u^2-16=(u-4)(u+4)$ olur.
> 2. $\sqrt{x+y}\ne4$ olan noktalarda kesir $\sqrt{x+y}+4$'e sadeleşir. Bu fonksiyon $(8,8)$'de süreklidir:
> $$\lim_{(x,y)\to(8,8)}\left(\sqrt{x+y}+4\right)=\sqrt{16}+4=8$$
>
> **Cevap:** $8$

---

### S14. İki yol testi: $(1,1)$ noktasında limit yok
_Konu: İki yol testi · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 53, Güz 2003 Vize 1 soru 2](https://math.berkeley.edu/~hutching/teach/53-2008/midterm1-2003.pdf#page=1)

Aşağıdaki limitin olmadığını gösterin:
$$\lim_{(x,y)\to(1,1)}\frac{x+2y-3}{x+y-2}$$

> [!example]- Çözüm (önce kendin dene)
> 1. $y=1$ doğrusu boyunca ($x\ne1$): $\dfrac{x-1}{x-1}=1\to1$.
> 2. $x=1$ doğrusu boyunca ($y\ne1$): $\dfrac{2y-2}{y-1}=2\to2$.
> 3. İki yol farklı değer verdiği için limit yoktur.
>
> **Cevap:** Limit yoktur (yol limitleri $1$ ve $2$).

---

### S15. Kuvvet fonksiyonlarıyla üç limit
_Konu: Sıkıştırma, eğri boyunca yol testi · Zorluk: Zor_  
Türkiye · Çıkmış vize · [Bilkent Üniversitesi · MATH 102, Bahar 2026 Vize 2 soru 2](https://sertoz.bilkent.edu.tr/courses/math102/2026/Mid02-sol.pdf#page=2)

Aşağıdaki limitleri hesaplayın.

a. $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^3y^8}{x^8+y^{12}}$  b. $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y^9}{x^8+y^{12}}$  c. $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^7y^2}{x^8-x^5y^5+y^{12}}$

> [!example]- Çözüm (önce kendin dene)
> 1. **Ortak fikir:** $u=x^8$ ve $v=y^{12}$ olsun; $S=u+v$ denirse $u\le S$ ve $v\le S$ olur. $|x|^a|y|^b=u^{a/8}v^{b/12}\le S^{a/8+b/12}$ olduğundan
> $$\frac{|x|^a|y|^b}{x^8+y^{12}}\le S^{\frac a8+\frac b{12}-1}$$
> Üs pozitifse ($\tfrac a8+\tfrac b{12}>1$) bu ifade $S\to0$ iken sıfıra gider.
> 2. (a) $\tfrac38+\tfrac8{12}=\tfrac{25}{24}>1$. Sınır $S^{1/24}\to0$ olduğundan sıkıştırmayla limit $0$'dır.
> 3. (b) $\tfrac28+\tfrac9{12}=1$ olduğu için sıkıştırma işe yaramaz. Paydanın iki terimini eşitleyen $x=t^3,\ y=t^2$ ($t>0$) eğrisi denenir: $x^8=y^{12}=t^{24}$ ve $\dfrac{t^6\,t^{18}}{2t^{24}}=\tfrac12$ çıkar. $x=0$ ekseni boyunca ise değer $0$'dır. Değerler farklı olduğu için limit yoktur.
> 4. (c) Pay ve payda $x^8+y^{12}$'ye bölünür:
> $$\frac{x^7y^2}{x^8-x^5y^5+y^{12}}=\frac{\dfrac{x^7y^2}{x^8+y^{12}}}{1-\dfrac{x^5y^5}{x^8+y^{12}}}$$
> $x^7y^2$ için $\tfrac78+\tfrac2{12}=\tfrac{25}{24}>1$, $x^5y^5$ için $\tfrac58+\tfrac5{12}=\tfrac{25}{24}>1$ olur. İki oran da $0$'a gider, dolayısıyla limit $\dfrac{0}{1-0}=0$'dır.
>
> **Cevap:** (a) $0$; (b) limit yoktur; (c) $0$. (Kaynaktaki resmi çözümle aynı; orada hazır bir "üs toplamı" kuralı kullanılmış.)

---

### S16. Doğrular boyunca limit var, süreklilik yok
_Konu: Süreklilik, yol testi · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Cornell University · MATH 2220, Bahar 2013 Prelim 1 soru 5](https://pi.math.cornell.edu/~gomez/Math2220/Files/PE4.pdf#page=6)

$$f(x,y)=\begin{cases}1, & x>0 \text{ ve } y>\sqrt{x}\\ 0, & \text{diğer durumlarda}\end{cases}$$
(a) Orijinden geçen her $y=mx$ doğrusu boyunca $(x,y)\to(0,0)$ iken $f(x,y)$'nin limitini hesaplayın.  
(b) $f$, $(0,0)$ noktasında sürekli midir? Kanıtlayın ya da çürütün. (İpucu: $f$'nin $0$ ve $1$ olduğu bölgeleri çizin.)

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $m\le0$ ise doğru üzerinde $x>0$ için $y=mx\le0<\sqrt x$ olur, yani $f=0$. $x\le0$ için de tanım gereği $f=0$'dır.
> 2. $m>0$ ise $x>0$ için $mx>\sqrt x\iff\sqrt x>\tfrac1m\iff x>\tfrac1{m^2}$ olur. $0<x\le 1/m^2$ aralığında $f=0$'dır. Düşey doğru $x=0$ üzerinde de $f=0$'dır.
> 3. Orijinin yakınında her doğru üzerinde $f\equiv0$ olduğundan her doğru boyunca limit $0$'dır.
> 4. (b) $y=2\sqrt x$ eğrisi ($x>0$) boyunca $2\sqrt x>\sqrt x$ olduğundan $f=1$ olur ve limit $1\ne f(0,0)=0$ çıkar. $f$, $(0,0)$'da sürekli değildir. Bu örnek, bütün doğrular boyunca aynı limiti bulmanın limitin varlığını kanıtlamadığını gösterir.
>
> **Cevap:** (a) Her doğru boyunca $0$; (b) sürekli değil ($y=2\sqrt x$ boyunca limit $1$).

---

## 04 Kısmi türev ve zincir kuralı

> Modül: [[MAT3-04 Kısmi türev ve zincir kuralı]] · Bu modülün kendi soruları: [[MAT3-04 Sorular ve örnekler]]

### S17. Harmonik olma koşulu
_Konu: İkinci mertebe kısmi türevler · Zorluk: Orta_  
Türkiye · Çıkmış vize · [Bilkent Üniversitesi · MATH 102, Bahar 2026 Vize 2 soru 1](https://sertoz.bilkent.edu.tr/courses/math102/2026/Mid02-sol.pdf#page=1)

Açık bir $D$ kümesindeki her $(x,y)$ için $f_{xx}+f_{yy}=0$ sağlanıyorsa $f(x,y)$'ye $D$ üzerinde harmonik denir. $f(x,y)=xy\,(x^2+y^2)^c$ fonksiyonunu $D=\{(x,y):(x,y)\ne(0,0)\}$ üzerinde harmonik yapan bütün $c$ sabitlerini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. $f_x=y(x^2+y^2)^c+2c\,x^2y\,(x^2+y^2)^{c-1}$.
> 2. Bir kez daha türev alınınca:
> $$f_{xx}=6c\,xy(x^2+y^2)^{c-1}+4c(c-1)\,x^3y\,(x^2+y^2)^{c-2}$$
> 3. Simetriden $f_{yy}=6c\,xy(x^2+y^2)^{c-1}+4c(c-1)\,xy^3(x^2+y^2)^{c-2}$ bulunur.
> 4. Toplarken $x^3y+xy^3=xy(x^2+y^2)$ kullanılır:
> $$f_{xx}+f_{yy}=\big(12c+4c(c-1)\big)xy(x^2+y^2)^{c-1}=4c(c+2)\,xy\,(x^2+y^2)^{c-1}$$
> 5. Bunun $D$'nin her noktasında sıfır olması için $c(c+2)=0$ gerekir. (Kontrol: Kutupsal yazımla $f=\tfrac12r^{2c+2}\sin2\theta$ olur ve $\Delta(r^n\sin2\theta)=(n^2-4)r^{n-2}\sin2\theta$ formülüyle aynı sonuç çıkar.)
>
> **Cevap:** $c=0$ veya $c=-2$

---

### S18. Parçalı tanımlı fonksiyonda tanımla kısmi türev
_Konu: Tanımla kısmi türev, süreklilik, diferansiyellenebilirlik · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Cornell University · MATH 2220, Bahar 2013 Prelim 1 soru 1](https://pi.math.cornell.edu/~gomez/Math2220/Files/PE4.pdf#page=2)

$$f(x,y)=\begin{cases}\dfrac{x}{\sqrt{x^2+y^2}}, & (x,y)\ne(0,0)\\[2mm] 0, & (x,y)=(0,0)\end{cases}$$
(a) $f$'nin sürekli olduğu noktaların kümesini bulun.  
(b) Kısmi türevleri var oldukları yerlerde hesaplayın.  
(c) Kısmi türevler $\mathbb R^2$'nin her noktasında sürekli midir?

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $(0,0)$ dışında $f$, paydası sıfır olmayan sürekli fonksiyonların bölümü olduğu için süreklidir. Orijinde $y=0,\ x>0$ boyunca $f=1$, $x=0$ boyunca $f=0$ olur. Limit yoktur ve $f$ yalnızca orijinde süreksizdir.
> 2. (b) $(x,y)\ne(0,0)$ için:
> $$f_x=\frac{y^2}{(x^2+y^2)^{3/2}},\qquad f_y=-\frac{xy}{(x^2+y^2)^{3/2}}$$
> 3. Orijinde tanım kullanılır:
> $$f_x(0,0)=\lim_{h\to0}\frac{h/|h|-0}{h}=\lim_{h\to0}\frac{1}{|h|}=\infty$$
> Bu limit yoktur. Öte yandan $f_y(0,0)=\lim_{h\to0}\dfrac{0-0}{h}=0$'dır.
> 4. (c) Hayır. $f_x$ orijinde tanımlı bile değildir. Kısmi türevler her yerde sürekli olsaydı $f$ diferansiyellenebilir, dolayısıyla sürekli olurdu; oysa $f$ orijinde süreksizdir.
>
> **Cevap:** (a) $\mathbb R^2\setminus\{(0,0)\}$; (b) yukarıdaki formüller, $f_x(0,0)$ yok, $f_y(0,0)=0$; (c) hayır.

---

### S19. Kapalı fonksiyonun kısmi türevleri
_Konu: Kapalı türev · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 53, Güz 2003 Vize 1 soru 6](https://math.berkeley.edu/~hutching/teach/53-2008/midterm1-2003.pdf#page=1)

$z$, $x$ ve $y$'nin bir fonksiyonu olarak $z\,e^{x+2y+3z}=4$ denklemiyle kapalı biçimde tanımlanıyor. $\partial z/\partial x$ ve $\partial z/\partial y$'yi $x$, $y$ ve/veya $z$ cinsinden hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. $F(x,y,z)=z\,e^{x+2y+3z}-4$ ve $E=e^{x+2y+3z}$ olsun. Kısmi türevler: $F_x=zE$, $F_y=2zE$, $F_z=E+3zE=E(1+3z)$.
> 2. $$\frac{\partial z}{\partial x}=-\frac{F_x}{F_z}=-\frac{z}{1+3z},\qquad \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}=-\frac{2z}{1+3z}$$
>
> **Cevap:** $z_x=-\dfrac{z}{1+3z}$, $z_y=-\dfrac{2z}{1+3z}$

---

### S20. Zincir kuralı: $u=y/x$, $v=x^2+y^2$
_Konu: Zincir kuralı (ağaç diyagramı) · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1B soru 8](https://people.math.harvard.edu/~auroux/53f17/prac1B.pdf#page=2)

$u=y/x$, $v=x^2+y^2$ ve $w=w(u,v)$ olsun.  
(a) $w_x$ ve $w_y$ kısmi türevlerini $w_u$, $w_v$ (ve $x$, $y$) cinsinden yazın.  
(b) $x w_x + y w_y$ ifadesini $w_u$ ve $w_v$ cinsinden yazın; katsayıları $u$ ve $v$'nin fonksiyonu olarak verin.  
(c) $w=v^5$ ise $x w_x + y w_y$'yi bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. Ağaç diyagramında $w\to(u,v)\to(x,y)$ dalları vardır. Gerekli türevler: $u_x=-y/x^2$, $u_y=1/x$, $v_x=2x$, $v_y=2y$.
> 2. (a) $$w_x=-\frac{y}{x^2}\,w_u+2x\,w_v,\qquad w_y=\frac1x\,w_u+2y\,w_v$$
> 3. (b) $x w_x+y w_y=\left(-\tfrac yx+\tfrac yx\right)w_u+2(x^2+y^2)w_v=0\cdot w_u+2v\,w_v$.
> 4. (c) $w_v=5v^4$ olduğundan $2v\cdot5v^4=10v^5=10(x^2+y^2)^5$.
>
> **Cevap:** (a) yukarıdaki formüller; (b) $x w_x+y w_y=2v\,w_v$; (c) $10v^5=10(x^2+y^2)^5$

---

### S21. İki yüzeyin kesişim eğrisinde $dy/dx$
_Konu: Toplam diferansiyel, kapalı türev · Zorluk: Zor_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1B soru 10](https://people.math.harvard.edu/~auroux/53f17/prac1B.pdf#page=2)

$x^2 + y^3 - z^4 = 1$ ve $z^3 + zx + xy = 3$ olsun.  
(a) Her iki denklemin toplam diferansiyelini alın.  
(b) İki yüzey, boyunca $y$'nin $x$'in fonksiyonu olduğu bir eğri üzerinde kesişir. $(x,y,z)=(1,1,1)$ noktasında $dy/dx$'i bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $2x\,dx+3y^2\,dy-4z^3\,dz=0$ ve $(z+y)\,dx+x\,dy+(3z^2+x)\,dz=0$.
> 2. (b) $(1,1,1)$ iki denklemi de sağlar ($1+1-1=1$ ve $1+1+1=3$). Bu noktada sistem:
> $$2\,dx+3\,dy-4\,dz=0,\qquad 2\,dx+dy+4\,dz=0$$
> 3. İki denklem toplanınca $dz$ yok olur: $4\,dx+4\,dy=0$, dolayısıyla $dy/dx=-1$.
>
> **Cevap:** $dy/dx=-1$

---

## 05 Gradyan ve teğet düzlem

> Modül: [[MAT3-05 Gradyan ve teğet düzlem]] · Bu modülün kendi soruları: [[MAT3-05 Sorular ve örnekler]]

### S22. Gradyan, teğet düzlem, lineer yaklaşım ve yönlü türev
_Konu: Gradyan, teğet düzlem, lineer yaklaşım, yönlü türev · Zorluk: Kolay_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1B soru 6](https://people.math.harvard.edu/~auroux/53f17/prac1B.pdf#page=2)

$f(x,y)=x^2y^2-x$ olsun.  
(a) $(2,1)$ noktasında $\nabla f$'yi bulun.  
(b) $f$'nin grafiğine $(2,1,2)$ noktasındaki teğet düzlemin denklemini yazın.  
(c) Lineer yaklaşımla $f(1.9,\,1.1)$ değerini yaklaşık hesaplayın.  
(d) $(2,1)$ noktasında $-\mathbf i+\mathbf j$ yönündeki yönlü türevi bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $\nabla f=\langle2xy^2-1,\ 2x^2y\rangle$ olduğundan $\nabla f(2,1)=\langle3,8\rangle$.
> 2. (b) $z=2+3(x-2)+8(y-1)$, yani $z=3x+8y-12$.
> 3. (c) $f(1.9,1.1)\approx2+3(-0.1)+8(0.1)=2.5$. Gerçek değer $2.4681$'dir.
> 4. (d) Birim vektör $\vec u=\tfrac1{\sqrt2}\langle-1,1\rangle$ olur ve $D_{\vec u}f=\tfrac{-3+8}{\sqrt2}=\tfrac{5}{\sqrt2}$.
>
> **Cevap:** (a) $\langle3,8\rangle$; (b) $z=3x+8y-12$; (c) $\approx2.5$; (d) $5/\sqrt2$

---

### S23. Seviye yüzeyine teğet düzlem (1)
_Konu: Teğet düzlem · Zorluk: Kolay_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1A soru 6](https://people.math.harvard.edu/~auroux/53f17/prac1A.pdf#page=2)

$x^3y + z^2 = 3$ yüzeyine $(-1,1,2)$ noktasındaki teğet düzlemin denklemini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. $F=x^3y+z^2$ alınınca $\nabla F=\langle3x^2y,\ x^3,\ 2z\rangle$ ve $\nabla F(-1,1,2)=\langle3,-1,4\rangle$ olur.
> 2. $3(x+1)-(y-1)+4(z-2)=0$, yani $3x-y+4z=4$. Kontrol: $-3-1+8=4$ ✓.
> 3. Normal doğru da istenirse: $(-1,1,2)+t\langle3,-1,4\rangle$.
>
> **Cevap:** $3x-y+4z=4$

---

### S24. Seviye yüzeyine teğet düzlem (2)
_Konu: Teğet düzlem · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Cornell University · MATH 2220, Bahar 2013 Prelim 1 soru 4](https://pi.math.cornell.edu/~gomez/Math2220/Files/PE4.pdf#page=5)

$z + 1 = x\,e^{y}\cos z$ yüzeyine $(1,0,0)$ noktasındaki teğet düzlemin denklemini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. Yüzey $F(x,y,z)=xe^y\cos z-z=1$ seviye yüzeyi olarak yazılır.
> 2. Gradyan:
> $$\nabla F=\langle e^y\cos z,\ xe^y\cos z,\ -xe^y\sin z-1\rangle,\qquad \nabla F(1,0,0)=\langle1,1,-1\rangle$$
> 3. $1(x-1)+1(y-0)-1(z-0)=0$, yani $x+y-z=1$.
>
> **Cevap:** $x+y-z=1$

---

### S25. En hızlı artışın verilen yönde olduğu noktalar
_Konu: Gradyan, maksimum artış yönü · Zorluk: Zor_  
Türkiye · Çıkmış vize · [Bilkent Üniversitesi · MATH 102, Bahar 2026 Vize 2 soru 3](https://sertoz.bilkent.edu.tr/courses/math102/2026/Mid02-sol.pdf#page=3)

$f(x,y,z)=3xy+z^3$ fonksiyonu ve $\mathbf A=2\mathbf i+\mathbf j+2\mathbf k$ vektörü veriliyor.  
(a) $\nabla f$'yi hesaplayın.  
$f$'nin en hızlı $\mathbf A$ yönünde arttığı $P(x,y,z)$ noktalarının kümesi bir $\mathscr C$ eğrisidir.  
(b) $\mathscr C$'yi iki silindirin kesişimi $\mathscr S_1\cap\mathscr S_2$ olarak yazın; her silindirin denklemini bulun.  
(c) $\mathscr C$ için türevlenebilir bir parametrizasyon bulun.  
(d) $\mathscr C$'ye $P_0(1/8,\,1/4,\,1/2)$ noktasındaki teğet doğrunun parametrik denklemlerini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $\nabla f=\langle3y,\ 3x,\ 3z^2\rangle$.
> 2. (b) $f$, $\nabla f$ yönünde en hızlı artar. Koşul, bir $c>0$ için $\nabla f=c\,\mathbf A$ olmasıdır: $3y=2c$, $3x=c$, $3z^2=2c$.
> 3. $c$ yok edilince $y=2x$ ve $z^2=2x$ bulunur. Yani $\mathscr S_1:\ x=\tfrac12z^2$ ve $\mathscr S_2:\ y=z^2$. Not: $c>0$ olması için $z\ne0$ gerekir. $z=0$'da gradyan sıfırdır ve "en hızlı artış yönü" tanımsızdır.
> 4. (c) $z=t$ alınırsa $\vec r(t)=\left\langle\tfrac{t^2}{2},\ t^2,\ t\right\rangle$, $t\ne0$.
> 5. (d) $P_0$ noktası $t=\tfrac12$'ye karşılık gelir. $\vec r\,'(t)=\langle t,2t,1\rangle$ olduğundan $\vec r\,'(1/2)=\langle\tfrac12,1,1\rangle$ olur. Teğet doğru:
> $$x=\tfrac18+\tfrac12 s,\quad y=\tfrac14+s,\quad z=\tfrac12+s,\qquad s\in\mathbb R$$
>
> **Cevap:** (a) $\langle3y,3x,3z^2\rangle$; (b) $x=z^2/2$ ve $y=z^2$; (c) $\vec r(t)=\langle t^2/2,\,t^2,\,t\rangle$; (d) yukarıdaki doğru. (Kaynaktaki resmi çözümle aynı.)

---

## 06 Maksimum, minimum ve Lagrange

> Modül: [[MAT3-06 Maksimum, minimum ve Lagrange]] · Bu modülün kendi soruları: [[MAT3-06 Sorular ve örnekler]]

### S26. Parametreye bağlı kritik nokta sınıflandırması
_Konu: Kritik nokta, ikinci türev (D) testi · Zorluk: Zor_  
Türkiye · Çıkmış vize · [Bilkent Üniversitesi · MATH 102, Bahar 2026 Vize 2 soru 4](https://sertoz.bilkent.edu.tr/courses/math102/2026/Mid02-sol.pdf#page=4)

$c$ sabitinin her değeri için $f(x,y)=y^2-c^2y+cx^2y$ fonksiyonunun kritik noktalarını bulun ve sınıflandırın.

> [!example]- Çözüm (önce kendin dene)
> 1. Kritik nokta denklemleri: $f_x=2cxy=0$ ve $f_y=2y-c^2+cx^2=0$. İkinci türevler: $f_{xx}=2cy$, $f_{xy}=2cx$, $f_{yy}=2$. Buradan $D=4cy-4c^2x^2$.
> 2. **$c\ne0$:** $x=0$ ise $y=c^2/2$ ve nokta $(0,c^2/2)$ olur; burada $D=2c^3$'tür.
>    - $c>0$: $D>0$ ve $f_{yy}=2>0$ olduğundan **yerel minimum**.
>    - $c<0$: $D<0$ olduğundan **eyer noktası**.
> 3. $y=0$ ise $cx^2=c^2$, yani $x^2=c$. Çözüm yalnızca $c>0$ iken vardır: $(\pm\sqrt c,0)$. Burada $D=-4c^3<0$ olduğundan bu noktalar **eyer noktasıdır**.
> 4. **$c=0$:** $f=y^2$ olur. $x$ ekseni üzerindeki her $(a,0)$ noktası kritiktir ve $f(a,0)=0\le y^2$ olduğundan hepsi yerel (hatta mutlak) minimumdur. Bu noktalarda $D=0$ çıktığı için test sonuç vermez; doğrudan inceleme gerekir.
>
> **Cevap:** $c>0$: $(0,c^2/2)$ yerel minimum, $(\pm\sqrt c,0)$ eyer. $c<0$: $(0,c^2/2)$ eyer. $c=0$: $x$ eksenindeki her nokta (non-strict) yerel minimum.

---

### S27. Paraboloid altındaki en büyük kutu (3 değişkenli Lagrange)
_Konu: Lagrange çarpanları (3 değişken) · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1A soru 8](https://people.math.harvard.edu/~auroux/53f17/prac1A.pdf#page=2)

Birinci bölgeye bir dikdörtgenler prizması yerleştiriliyor: bir köşesi orijinde, orijine komşu üç yüzü koordinat düzlemlerinde. Karşı köşe $P(x,y,z)$, $x^2+y^2+z=1$ paraboloidi üzerinde olmak zorunda. Hangi $P$ noktası en büyük hacimli kutuyu verir?

> [!example]- Çözüm (önce kendin dene)
> 1. $V=xyz$, $x,y,z>0$ koşuluyla ve $g=x^2+y^2+z=1$ kısıtı altında maksimize edilecek.
> 2. Lagrange denklemleri $\nabla V=\lambda\nabla g$: $yz=2\lambda x$, $xz=2\lambda y$, $xy=\lambda$.
> 3. İlk iki denklem bölünürse $y/x=x/y$, yani $x=y$ (pozitif değerler) çıkar. Üçüncüden $\lambda=x^2$, ilkinden $z=2\lambda=2x^2$ bulunur.
> 4. Kısıtta yerine yazınca $x^2+x^2+2x^2=1$, buradan $x=\tfrac12$, $y=\tfrac12$, $z=\tfrac12$ ve $V=\tfrac18$.
> 5. Sınırda (herhangi bir koordinat $0$ olduğunda) $V=0$'dır ve bölge kapalı-sınırlıdır. Bulunan iç nokta bu yüzden mutlak maksimumdur.
>
> **Cevap:** $P=\left(\tfrac12,\tfrac12,\tfrac12\right)$, $V_{\max}=\tfrac18$

---

### S28. Kritik nokta ve birinci bölgede mutlak maksimum
_Konu: D testi, sınırlı olmayan bölgede mutlak ekstremum · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1B soru 7](https://people.math.harvard.edu/~auroux/53f17/prac1B.pdf#page=2)

(a) $w=-3x^2-4xy-y^2-12y+16x$ fonksiyonunun kritik noktalarını bulun ve her birinin türünü belirtin.  
(b) Birinci bölgede ($x\ge0,\ y\ge0$) $w$'nin en büyük olduğu noktayı bulun. Cevabınızı gerekçelendirin.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $w_x=-6x-4y+16=0$ ve $w_y=-4x-2y-12=0$. İkinciden $y=-2x-6$ elde edilir; birincide yerine yazınca $2x+40=0$ bulunur. Kritik nokta $(-20,34)$'tür.
> 2. $w_{xx}=-6$, $w_{yy}=-2$, $w_{xy}=-4$ olduğundan $D=12-16=-4<0$ ve nokta **eyer noktasıdır**.
> 3. (b) Kritik nokta birinci bölgede değildir, bu yüzden maksimum sınırda aranır. Bölgede $-3x^2-4xy-y^2\le0$ ve ikinci derece terimler baskın olduğundan $w\to-\infty$ olur; maksimum vardır ve sınırdadır.
> 4. $y=0$ kenarında $w=-3x^2+16x$ olur. Maksimum $x=\tfrac83$'te ve değeri $\tfrac{64}{3}$'tür.
> 5. $x=0$ kenarında $w=-y^2-12y\le0$ olur; maksimum $(0,0)$'da ve değeri $0$'dır.
>
> **Cevap:** (a) $(-20,34)$ eyer noktası; (b) maksimum $\left(\tfrac83,0\right)$ noktasında, $w=\tfrac{64}{3}$.

---

### S29. 27 m² kartondan kapaksız kutu
_Konu: Kısıtlı optimizasyon (yerine koyma veya Lagrange) · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Cornell University · MATH 2220, Bahar 2013 Prelim 1 soru 6](https://pi.math.cornell.edu/~gomez/Math2220/Files/PE4.pdf#page=7)

Kapağı olmayan (5 yüzlü) dikdörtgenler prizması biçiminde bir kutu $27\ \text{m}^2$ kartondan yapılıyor. Mümkün olan en büyük hacmi bulmak istiyoruz.  
(a) Problemi çözülebilir bir maksimizasyon problemi olarak kurun.  
(b) Çözün.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) Boyutlar $l,w,h>0$ olsun. Kısıt $lw+2lh+2wh=27$, amaç $V=lwh$'yi maksimize etmektir.
> 2. (b) Lagrange denklemleri: $wh=\lambda(w+2h)$, $lh=\lambda(l+2h)$, $lw=\lambda(2l+2w)$.
> 3. İlk ikisinden $\lambda=\dfrac{wh}{w+2h}=\dfrac{lh}{l+2h}$ olur; içler dışlar çarpımından $2h^2(w-l)=0$, yani $l=w$ bulunur.
> 4. Üçüncüde $l=w$ yazılırsa $l^2=4\lambda l$, yani $\lambda=l/4$. İlkinde yerine konunca $lh=\tfrac l4(l+2h)$, buradan $h=l/2$.
> 5. Kısıtta yerine yazınca $l^2+l^2+l^2=27$, yani $l=w=3$ ve $h=\tfrac32$ olur. Hacim $V=\tfrac{27}{2}$'dir. Kenarlar sıfıra giderken $V\to0$ olduğundan bu değer maksimumdur.
>
> **Cevap:** $3\times3\times\tfrac32$ boyutlarında, $V_{\max}=\tfrac{27}{2}\ \text{m}^3$. (Kaynakta $h$ yok edilerek iki değişkenli kritik nokta yoluyla aynı sonuç bulunuyor.)

---

### S30. Kritik noktaları bulma ve sınıflandırma
_Konu: Yerel ekstremum ve ikinci türev testi · Zorluk: Orta_  
YTÜ · Ders içi örnek (tahta) · YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü

$f(x,y) = x(x^2 + y^2 - 1)$ fonksiyonunun kritik noktalarını bulunuz ve sınıflandırınız.

> [!example]- Çözüm (önce kendin dene)
> 1. **Yöntemi seç ve ifadeyi aç** — $f$ tüm $\mathbb{R}^2$ üzerinde pürüzsüz bir polinom olduğundan yerel ekstremum adayları yalnızca birinci kısmi türevlerin aynı anda sıfırlandığı kritik noktalarda çıkar; bu noktaları sınıflandırmak için ikinci türev testi uygulanır. Önce parantezi açarak türev almayı sadeleştir.
> $$f(x,y) = x^3 + xy^2 - x$$
> 2. **Birinci kısmi türevleri sıfıra eşitleyip kritik noktaları bul** — Teğet düzlemin yatay olduğu adayları bulmak için $f_x = 0$ ve $f_y = 0$ sistemini kur; çarpım halindeki $f_y = 2xy = 0$ denkleminden başlamak çözümü $x = 0$ ve $y = 0$ olarak iki temiz dala ayırır.
> $$f_x(x,y) = 3x^2 + y^2 - 1 = 0, \qquad f_y(x,y) = 2xy = 0$$
> $$x = 0 \implies y^2 - 1 = 0 \implies (0,-1),\ (0,1)$$
> $$y = 0 \implies 3x^2 - 1 = 0 \implies \left(-\frac{1}{\sqrt{3}}, 0\right),\ \left(\frac{1}{\sqrt{3}}, 0\right)$$
> 3. **İkinci kısmi türevleri hesapla** — Her kritik noktanın civarında yüzeyin yukarı mı, aşağı mı, yoksa iki yönde zıt mı büküldüğünü ölçmek için $A = f_{xx}$, $B = f_{xy}$ ve $C = f_{yy}$ ifadelerini çıkar.
> $$A = f_{xx} = 6x, \qquad B = f_{xy} = 2y, \qquad C = f_{yy} = 2x$$
> 4. **Her kritik noktada $B^2 - AC$ işaretini inceleyip sınıflandır** — $B^2 - AC > 0$ eyer noktası, $B^2 - AC < 0$ ise yerel ekstremum verir; ekstremumun maksimum mu minimum mu olduğunu $A = f_{xx}$ işareti belirler.
> $$(0,\pm 1): \ A = 0,\ B = \pm 2,\ C = 0 \implies B^2 - AC = 4 > 0$$
> $$\left(-\frac{1}{\sqrt{3}}, 0\right): \ A = -\frac{6}{\sqrt{3}},\ B = 0,\ C = -\frac{2}{\sqrt{3}} \implies B^2 - AC = 0 - \frac{12}{3} = -4 < 0,\quad A < 0$$
> $$\left(\frac{1}{\sqrt{3}}, 0\right): \ A = \frac{6}{\sqrt{3}},\ B = 0,\ C = \frac{2}{\sqrt{3}} \implies B^2 - AC = 0 - \frac{12}{3} = -4 < 0,\quad A > 0$$
> 5. **Neden böyle?** — Birinci kısmi türevlerin sıfırlanması yalnızca yüzeyin o noktada yatay teğet düzleme sahip olduğunu gösterir, tepede mi çukurda mı yoksa geçitte mi olduğumuzu söylemez. İkinci türevlerden kurulan $B^2 - AC$ ifadesi (Hessian determinantının eksilisi) eğriliklerin yönünü ölçer: $B^2 - AC < 0$ tüm yönlerde aynı tarafa bükülen bir çanak, $B^2 - AC > 0$ ise bir yönde yukarı diğer yönde aşağı bükülen bir eyer geometrisi demektir.
> 6. **Sık yapılan hata** — $2xy = 0$ denkleminden yalnızca bir dalı ($x = 0$ veya $y = 0$) çözüp dört kritik noktadan ikisini kaçırmak çok yaygındır. Ayrıca ders notundaki $B^2 - AC$ kuralı ile bazı kitaplardaki $AC - B^2$ kuralının işaretlerini karıştırıp eyer noktasıyla yerel ekstremumu ters yazmamaya dikkat et.
>
> **Cevap:** $(0,-1)$ ve $(0,1)$ eyer noktası; $\left(-\frac{1}{\sqrt{3}}, 0\right)$ yerel maksimum; $\left(\frac{1}{\sqrt{3}}, 0\right)$ yerel minimumdur.

---

## Kaynak listesi

- UC Berkeley · Math 53 (M. Hutchings arşivi), Güz 2003 Vize 1: https://math.berkeley.edu/~hutching/teach/53-2008/midterm1-2003.pdf
- UC Berkeley · Math 53 (M. Hutchings arşivi), Güz 2007 Vize 1: https://math.berkeley.edu/~hutching/teach/53-2008/midterm1-2007f.pdf
- UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1A (çözümleri: prac1Asol.pdf): https://people.math.harvard.edu/~auroux/53f17/prac1A.pdf
- UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1B: https://people.math.harvard.edu/~auroux/53f17/prac1B.pdf
- UCLA · Math 32A (J. Sempliner), Güz 2025 Pratik Vize 1: https://jsempliner.github.io/Teaching/Math32A2025F/Practice_Midterm.pdf
- UCLA · Math 32A (D. Shlyakhtenko), Bahar 2002 Pratik Vize 1: https://www.math.ucla.edu/~shlyakht/32a.2.02s/midterm1/32a-practice-midterm1.pdf
- Lehigh University · Math 22, Kutupsal koordinatlar pratik sınavı: https://www.lehigh.edu/~mas906/pex/lu22pex1003-04polar.pdf
- Cornell University · MATH 2220, Bahar 2013 Prelim 1 (çözümleri: PE4Sol.pdf): https://pi.math.cornell.edu/~gomez/Math2220/Files/PE4.pdf
- Georgia Tech · MATH 2551, Yaz 2025 Vize 1 telafi (Versiyon C): https://sbarone7.math.gatech.edu/ma2551su25_exam1C_makeup.pdf
- Georgia Tech · MATH 2550, Güz 2025 Vize 1 telafi (Versiyon C): https://sbarone7.math.gatech.edu/ma2550f25_exam1C_makeup.pdf
- Bilkent Üniversitesi · MATH 102 (A. S. Sertöz), Bahar 2026 Vize 2 çözümlü: https://sertoz.bilkent.edu.tr/courses/math102/2026/Mid02-sol.pdf
