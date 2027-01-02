---
ders: MAT1
sinav: Final
tags: [mat1, sorular, ornek-sinav]
olusturma: 2026-12-01
---
# MAT1 Final Örnek Sınav Soruları

> [!note] Bu sorular nereden geliyor?
> Türk ve yabancı üniversitelerin çıkmış vize/final, quiz ve örnek sınavlarından seçildi ve Türkçeye çevrildi. **Hiçbiri YTÜ çıkmış sorusu değildir.** Her sorunun altında kaynak PDF bağlantısı var. Çözümler bu not için yazıldı; kaynakta resmî cevap varsa karşılaştırıldı. Sınav kapsamı için hocanın duyurusu esastır.
> Önce kendin dene; çözümler katlı. Çözdüğün soruları [[Çözülen Sorular]] tablosuna ekle. Tüm liste: [[Örnek Sınav Soruları]]

**Toplam 45 soru**
- [[MAT1-10 Türev testleri ve eğri çizimi]]: 45 soru

## 10 Türev testleri ve eğri çizimi

> Modül: [[MAT1-10 Türev testleri ve eğri çizimi]] · Bu modülün kendi soruları: [[MAT1-10 Sorular ve örnekler]]

### S1. $y=xe^{-x}$: ekstremum, büküm ve grafik
_Konu: Birinci ve ikinci türev testi, büküm noktası, asimptot · Zorluk: Kolay_  
Türkiye · Çıkmış vize · [Marmara Üniversitesi · Calculus I, 2019 Güz Midterm Exam 2, Soru 5](https://taylansengul.github.io/home/files/calc1%2019%20exam2.pdf#page=2)

$y=xe^{-x}$ fonksiyonunun yerel ve mutlak ekstremum noktalarının ve büküm noktalarının koordinatlarını bulun. Fonksiyonun grafiğini çizin.

> [!example]- Çözüm (önce kendin dene)
> 1. Uç davranış: $\lim_{x\to\infty}\dfrac{x}{e^x}=\lim\dfrac{1}{e^x}=0$ (L'Hôpital), dolayısıyla sağda $y=0$ yatay asimptottur. $x\to-\infty$ iken $y\to-\infty$.
> 2. $y'=e^{-x}(1-x)$. Tek kritik nokta $x=1$. $x<1$'de $y'>0$ (artan), $x>1$'de $y'<0$ (azalan). Bu yüzden $(1,1/e)$ yerel ve aynı zamanda mutlak maksimumdur.
> 3. Mutlak minimum yoktur, çünkü $y\to-\infty$.
> 4. $y''=e^{-x}(x-2)$. $x<2$'de aşağı bükülü, $x>2$'de yukarı bükülü. Büküm noktası $(2,2/e^2)$.
> 5. Grafik: $(0,0)$'dan geçer, $(1,1/e)$'de tepe yapar, $(2,2/e^2)$'de bükülür ve sağda $x$-eksenine yaklaşır.
>
> **Cevap:** Mutlak (ve yerel) maksimum $(1,1/e)$, minimum yok, büküm noktası $(2,2/e^2)$, $x\to\infty$'da yatay asimptot $y=0$.

---

### S2. $f(x)=x^{7/3}-7x^{1/3}$ eğrisi
_Konu: Kritik nokta (türevsiz nokta dahil), türev testleri, büküm · Zorluk: Orta_  
Yabancı · Çıkmış vize · [University of Toronto · MAT186H1F, 2017 Güz Term Test 2, Soru 5](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov17.pdf#page=6)

$f(x)=x^{7/3}-7x^{1/3}$ olsun. Şunları kabul edebilirsiniz:
$$ f'(x)=\tfrac73x^{4/3}-\tfrac73x^{-2/3},\qquad f''(x)=\tfrac{28}{9}x^{1/3}+\tfrac{14}{9}x^{-5/3}. $$

a) $f$'nin tüm kritik noktalarını bulun ve her birinde maksimum mu minimum mu olduğunu belirleyin.  
b) Varsa büküm noktalarını bulun.  
c) Kritik noktaları, büküm noktalarını ve eksen kesişimlerini işaretleyerek grafiği çizin.

> [!example]- Çözüm (önce kendin dene)
> 1. $f'(x)=\dfrac{7(x^2-1)}{3x^{2/3}}$. $f'=0\Rightarrow x=\pm1$. $x=0$'da $f'$ tanımsız ama $f$ tanımlı. Kritik noktalar: $-1,0,1$.
> 2. Payda $x\ne0$ için pozitiftir. İşaret $x^2-1$'den gelir: $|x|>1$'de $+$, $|x|<1$'de $-$.
> 3. Bu yüzden $(-1,6)$ yerel maksimum, $(1,-6)$ yerel minimumdur. $x=0$'da işaret değişmez, ekstremum yoktur (orada dikey teğet vardır).
> 4. Kontrol: $f''(\pm1)=\pm\tfrac{14}{3}$, ikinci türev testi de aynı sonucu verir.
> 5. $f''(x)=\dfrac{14(2x^2+1)}{9x^{5/3}}$. İşareti $x$'in işaretiyle aynıdır: $x<0$'da aşağı, $x>0$'da yukarı bükülü. Büküm noktası $(0,0)$.
> 6. Kesişimler: $f=x^{1/3}(x^2-7)=0\Rightarrow x=0,\pm\sqrt7$.
>
> **Cevap:** Yerel maksimum $(-1,6)$, yerel minimum $(1,-6)$, $x=0$'da ekstremum yok. Büküm noktası $(0,0)$. Kesişimler $(0,0)$, $(\pm\sqrt7,0)$.

---

### S3. İki direk arasındaki en kısa ip
_Konu: Optimizasyon · Zorluk: Zor_  
Yabancı · Çıkmış vize · [University of Toronto · MAT186H1F, 2017 Güz Term Test 2, Soru 8](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov17.pdf#page=9)

Yükseklikleri $m$ ve $n$ olan iki dikey direk arasında yatay $d$ uzaklığı var. Bir ip, bir direğin tepesinden iki direk arasındaki zeminde bir noktaya, oradan da diğer direğin tepesine geriliyor. İpin toplam uzunluğunun en küçük olması için ip zemine hangi noktadan bağlanmalıdır? ($x$, noktanın yüksekliği $m$ olan direğin dibine uzaklığı olsun.)

> [!example]- Çözüm (önce kendin dene)
> 1. Uzunluk: $L(x)=\sqrt{x^2+m^2}+\sqrt{(d-x)^2+n^2}$, $0\le x\le d$.
> 2. Türev:
> $$ L'(x)=\frac{x}{\sqrt{x^2+m^2}}-\frac{d-x}{\sqrt{(d-x)^2+n^2}}=0. $$
> 3. Kare alıp düzenleyince $n^2x^2=m^2(d-x)^2$ çıkar. $x,d-x\ge0$ olduğundan $nx=m(d-x)$, yani
> $$ x=\frac{md}{m+n}. $$
> 4. Neden minimum: Her iki terim de $x$'in dışbükey fonksiyonu olduğundan $L''>0$ ve $L$ dışbükeydir. Kritik nokta tektir, dolayısıyla mutlak minimumdur. Uç noktalarla karşılaştırma da aynı sonucu verir.
> 5. Geometrik yorum: Bu noktada iki ipin zeminle yaptığı açılar eşittir (yansıma ilkesi). Bir direği zeminin altına yansıtınca en kısa yol düz bir doğru olur ve en küçük uzunluk $L_{\min}=\sqrt{d^2+(m+n)^2}$ çıkar.
>
> **Cevap:** $x=\dfrac{md}{m+n}$ ($m$ yüksekliğindeki direğin dibinden). Bu durumda $L_{\min}=\sqrt{d^2+(m+n)^2}$.

---

### S4. $f'=\arctan\!\big((2x-3)^2/(x+1)^3\big)$ verilen fonksiyonun ekstremum ve büküm noktaları
_Konu: Birinci türev testi (ikinci test başarısız olunca), büküm · Zorluk: Zor_  
Yabancı · Çıkmış vize · [University of Michigan · Math 115, 2016 Güz Exam 2, Problem 7](https://dhsp.math.lsa.umich.edu/exams/115exam2/f16/s7.pdf#page=1)

$f(x)$ tüm reel sayılarda tanımlı, sürekli bir fonksiyon. Türevleri:
$$ f'(x)=\arctan\!\left(\frac{(2x-3)^2}{(x+1)^3}\right),\qquad f''(x)=\frac{(x+1)^3(2x-3)(13-2x)}{(x+1)\big[(x+1)^6+(2x-3)^4\big]}. $$

a) $f$'nin tüm kritik noktalarını ve yerel ekstremumlarının olduğu tüm $x$ değerlerini bulun. Cevabınızı gerekçelendirin.  
b) $f$'nin tüm büküm noktalarının $x$-koordinatlarını bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $\arctan u=0\iff u=0$, yani $f'=0\iff x=\tfrac32$. $x=-1$'de $f'$ tanımsızdır ama $f$ süreklidir. Kritik noktalar: $x=-1,\ \tfrac32$.
> 2. İkinci türev testi işe yaramaz: $f''(-1)$ tanımsız, $f''(3/2)=0$. Birinci türev testi kullanılır.
> 3. $\arctan$ işareti korur, dolayısıyla $\operatorname{sgn} f'=\operatorname{sgn}\dfrac{(2x-3)^2}{(x+1)^3}=\operatorname{sgn}(x+1)$ ($x\ne\tfrac32$ için).
> 4. $x<-1$'de $f'<0$, $-1<x<\tfrac32$'de $f'>0$, $x>\tfrac32$'de $f'>0$. Buna göre $x=-1$ yerel minimumdur, $x=\tfrac32$'de ekstremum yoktur.
> 5. (b) $x\ne-1$ için $f''=\dfrac{(x+1)^2(2x-3)(13-2x)}{(x+1)^6+(2x-3)^4}$. Payda ve $(x+1)^2$ pozitif olduğundan işaret $(2x-3)(13-2x)$'ten gelir.
> 6. İşaretler: $x<-1$: $-$; $-1<x<\tfrac32$: $-$; $\tfrac32<x<\tfrac{13}2$: $+$; $x>\tfrac{13}{2}$: $-$. $x=-1$'de bükülme yönü değişmez.
>
> **Cevap:** a) Kritik noktalar $x=-1$ ve $x=\tfrac32$. Yerel minimum $x=-1$'de, yerel maksimum yok. b) Büküm noktaları $x=\tfrac32$ ve $x=\tfrac{13}{2}$ (kaynaktaki çözümle aynı).

---

### S5. Kutu hacmi $V(x)=x(10-2x)(16-2x)$
_Konu: Optimizasyon, açık aralıkta ekstremum · Zorluk: Kolay_  
Türkiye · Çıkmış vize · [Okan Üniversitesi · MAT 113, 2019 Güz İkinci Arasınav, Soru 1(a)](https://users.okan.edu.tr/sezgin.sezer/Fall2019/Mat113f19/pastexams/113t2f19.pdf#page=1)

Bir kutunun hacmini modelleyen $V(x)=x(10-2x)(16-2x)$ fonksiyonunun $0<x<5$ aralığındaki ekstremum (maksimum ve minimum) değerlerini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. Açılım: $V=4x^3-52x^2+160x$.
> 2. Türev: $V'=12x^2-104x+160=4(3x^2-26x+40)=4(3x-20)(x-2)$.
> 3. Kökler $x=2$ ve $x=\tfrac{20}{3}$. İkincisi $(0,5)$ aralığının dışındadır.
> 4. $V''=24x-104$ ve $V''(2)=-56<0$: $x=2$ yerel maksimumdur. Aralıktaki tek kritik nokta olduğundan mutlak maksimumdur.
> 5. $V(2)=2\cdot6\cdot12=144$.
> 6. Açık aralığın uçlarında $V\to0$ olur ama bu değere ulaşılmaz. Bu yüzden $(0,5)$'te minimum yoktur.
>
> **Cevap:** Maksimum $V(2)=144$ birim³. Açık aralıkta minimum yoktur.

---

### S6. $f(x)=\tfrac{x^4}{4}+2x^3-\tfrac{135}{2}x^2$: kritik noktalar ve büküm
_Konu: İkinci türev testi, büküm noktası · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [UCLA · Math 31A, Practice Final, Problem 5(b)](https://www.math.ucla.edu/~mjandr/Math31A/finalprac.pdf#page=3)

$f(x)=\dfrac{x^4}{4}+2x^3-\dfrac{135}{2}x^2$ olsun. Birinci türev hesaplanıp çarpanlarına ayrıldığında $f'(x)=(x+15)x(x-9)$ bulunuyor. $f$'nin kritik noktalarını bulun ve sınıflandırın. $f$'nin büküm noktalarını bulun. (İpucu: $3\cdot3\cdot3\cdot5=135$.)

> [!example]- Çözüm (önce kendin dene)
> 1. Kritik noktalar: $x=-15,\ 0,\ 9$.
> 2. $f''(x)=3x^2+12x-135=3(x^2+4x-45)=3(x+9)(x-5)$.
> 3. İkinci türev testi:
> $$ f''(-15)=3(-6)(-20)=360>0,\quad f''(0)=-135<0,\quad f''(9)=3(18)(4)=216>0. $$
> Buna göre $x=-15$ yerel minimum, $x=0$ yerel maksimum, $x=9$ yerel minimumdur.
> 4. Değerler (isteğe bağlı): $f(0)=0$, $f(9)=-\tfrac{9477}{4}$, $f(-15)=-\tfrac{37125}{4}$. Mutlak minimum $x=-15$'tedir.
> 5. $f''$, $x=-9$ ve $x=5$'te işaret değiştirir ($+,-,+$). Büküm noktalarının apsisleri bunlardır.
>
> **Cevap:** Yerel minimumlar $x=-15$ ve $x=9$'da, yerel maksimum $x=0$'da. Büküm noktaları $x=-9$ ve $x=5$.

---

### S7. $y=\ln\!\dfrac{x}{2x^2-x^3}$ eğrisinin çizimi
_Konu: Tam eğri çizimi (tanım kümesi, dikey asimptot, ekstremum, konkavlık) · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 1A (Prof. Paulin), Final Practice 2, Soru 5](https://math.berkeley.edu/~apaulin/1AFinal%28Practice2%29.pdf#page=6)

Aşağıdaki eğriyi çizin. Asimptotları, yerel maksimum ve minimumları ve konkavlığı belirtin:
$$ y=\ln\!\left(\frac{x}{2x^2-x^3}\right). $$

> [!example]- Çözüm (önce kendin dene)
> 1. Sadeleştirme ($x\ne0$): $\dfrac{x}{x^2(2-x)}=\dfrac{1}{x(2-x)}$, yani $y=-\ln\big(x(2-x)\big)$.
> 2. Tanım kümesi: $\dfrac{1}{x(2-x)}>0\iff 0<x<2$.
> 3. Asimptotlar: $x\to0^+$ ve $x\to2^-$ iken $x(2-x)\to0^+$ olur ve $y\to+\infty$. Dolayısıyla $x=0$ ve $x=2$ dikey asimptottur. Tanım kümesi sınırlı olduğundan yatay asimptot yoktur.
> 4. Türev: $y'=-\dfrac{2-2x}{2x-x^2}=\dfrac{2(x-1)}{x(2-x)}$. $(0,1)$'de $y'<0$ (azalan), $(1,2)$'de $y'>0$ (artan). Yerel ve mutlak minimum $(1,0)$; maksimum yoktur.
> 5. İkinci türev:
> $$ y''=\frac{2(2x-x^2)-2(x-1)(2-2x)}{(2x-x^2)^2}=\frac{2\big((x-1)^2+1\big)}{(2x-x^2)^2}>0. $$
> Eğri her yerde yukarı bükülüdür, büküm noktası yoktur.
> 6. $x(2-x)$, $x=1$'e göre simetrik olduğundan grafik $x=1$ doğrusuna göre simetriktir. Görünüşü iki dikey asimptot arasında, $(1,0)$'a oturan bir U'dur.
>
> **Cevap:** Tanım kümesi $(0,2)$. Dikey asimptotlar $x=0$ ve $x=2$ (her ikisinde $y\to+\infty$). Mutlak minimum $(1,0)$. Her yerde yukarı bükülü, büküm noktası yok.

---

### S8. En ucuz silindirik kutu
_Konu: Optimizasyon (maliyet) · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 1A (Prof. Paulin), Final Practice 2, Soru 7](https://math.berkeley.edu/~apaulin/1AFinal%28Practice2%29.pdf#page=9)

Bir içecek, hacmi $40\ \text{in}^3$ olan silindirik bir kutuya konacak. Kutunun alt ve üst yüzeyleri inç kare başına 4 sent, yan yüzeyi inç kare başına 3 sent tutuyor. Maliyeti en küçük yapan kutu boyutlarını bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. Yarıçap $r$, yükseklik $h$ olsun. Hacim kısıtı: $\pi r^2h=40\Rightarrow h=\dfrac{40}{\pi r^2}$.
> 2. Maliyet: $C=4\cdot2\pi r^2+3\cdot2\pi rh=8\pi r^2+6\pi r\cdot\dfrac{40}{\pi r^2}=8\pi r^2+\dfrac{240}{r}$, $r>0$.
> 3. $C'(r)=16\pi r-\dfrac{240}{r^2}=0\Rightarrow r^3=\dfrac{15}{\pi}\Rightarrow r=\left(\dfrac{15}{\pi}\right)^{1/3}$.
> 4. $C''(r)=16\pi+\dfrac{480}{r^3}>0$: tek kritik nokta mutlak minimumdur. Ayrıca $r\to0^+$ ve $r\to\infty$ iken $C\to\infty$.
> 5. $h=\dfrac{40}{\pi r^2}=\dfrac{40r}{\pi r^3}=\dfrac{40r}{15}=\dfrac83r$.
>
> **Cevap:** $r=\sqrt[3]{15/\pi}\approx1{,}68$ in, $h=\tfrac83r=\tfrac83\sqrt[3]{15/\pi}\approx4{,}49$ in.

---

### S9. $x\arctan\dfrac1x$ ve $e^{-1/x}$ grafikleri (asimptot, kırık nokta, büküm)
_Konu: Tam eğri çizimi (arctan, $e^{-1/x}$) · Zorluk: Zor_  
Yabancı · Çıkmış vize (honors) · [University of Toronto · Math 157 (Analysis I), 2002 Şubat Exam 3, Soru 3(a),(c)](https://www.math.utoronto.ca/drorbn/classes/0203/157AnalysisI/TermExam3/LastYear.pdf#page=1)

Aşağıdaki fonksiyonların her biri için dikkatli bir grafik çizin; fonksiyonun tek/çift olup olmadığını, $\pm\infty$'daki davranışını ve tekil noktalarını belirtin (artan/azalan aralıkları, konkavlığı ve varsa bükümleri bulun):

(a) $f(x)=x\arctan\dfrac1x$  (b) $g(x)=e^{-1/x}$

> [!example]- Çözüm (önce kendin dene)
> **(a)** $x\neq0$ için tanımlı. $\arctan$ tek olduğundan $f(-x)=(-x)\arctan(-1/x)=f(x)$: **çift**; $x>0$'a bakmak yeter.
> 1. Sınırlar: $x\to\infty$'da $\arctan\frac1x=\frac1x-\frac1{3x^3}+\dots$ olduğundan $f(x)\to1$ (ve $f(x)=1-\frac1{3x^2}+\dots<1$). $y=1$ her iki yönde yatay asimptot. $x\to0^{\pm}$'da $f\to0\cdot\frac{\pm\pi}2=0$: $(0,0)$'da kaldırılabilir süreksizlik (grafikte boşluk; $f(0)=0$ alınırsa sürekli olur).
> 2. $\dfrac{d}{dx}\arctan\dfrac1x=\dfrac{1}{1+1/x^2}\cdot\Big(-\dfrac1{x^2}\Big)=-\dfrac1{1+x^2}$. Böylece
> $$f'(x)=\arctan\frac1x-\frac{x}{1+x^2}.$$
> 3. $f''(x)=-\dfrac1{1+x^2}-\dfrac{(1+x^2)-2x^2}{(1+x^2)^2}=-\dfrac{(1+x^2)+(1-x^2)}{(1+x^2)^2}=-\dfrac{2}{(1+x^2)^2}<0.$ Yani $x>0$'da $f'$ **azalan**.
> 4. $x\to\infty$'da $f'(x)=\Big(\frac1x-\frac1{3x^3}\Big)-\Big(\frac1x-\frac1{x^3}\Big)+\dots=\frac2{3x^3}>0$; yani $f'\to0^+$. $f'$ azalan ve $0$'a iniyorsa her $x>0$'da $f'>0$: $f$, $(0,\infty)$'da **artan**, $0$'dan $1$'e. $f'(0^+)=\pi/2$.
> 5. Çiftlikle: $(-\infty,0)$'da azalan, $f'(0^-)=-\pi/2$. $f''<0$ her yerde (her iki yarıda) konkav aşağı; **büküm yok**. $x=0$'da (boşluk doldurulursa) bir **kırık nokta** (V gibi açısı olan uç) var, $f(0)=0$ alınırsa yerel ve global minimum $0$. Aralık: $0<f<1$.
>
> **(b)** Tanım kümesi $x\neq0$.
> 1. $x\to\pm\infty$: $-1/x\to0$, $g\to1$; $y=1$ yatay asimptot (sağda $1$'in altından, solda $1$'in üstünden yaklaşır).
> 2. $x\to0^+$: $-1/x\to-\infty$, $g\to0$. $x\to0^-$: $-1/x\to+\infty$, $g\to+\infty$. Yani $x=0$ **yalnızca soldan** dikey asimptot.
> 3. $g'(x)=\dfrac{e^{-1/x}}{x^2}>0$: her iki aralıkta da artan, kritik nokta yok. $g'(0^+)=0$ (üstel sıfır olma polinomu yener): sağ dal $(0,0)$'a yatay teğetle girer.
> 4. $g''(x)=e^{-1/x}\Big(\dfrac1{x^4}-\dfrac2{x^3}\Big)=\dfrac{e^{-1/x}(1-2x)}{x^4}$. İşaret $1-2x$'e bağlı: $g''>0$ için $x<\frac12$ ($x\ne0$), $g''<0$ için $x>\frac12$. Büküm: $x=\frac12$, $g\!\left(\tfrac12\right)=e^{-2}$.
> 5. Sol dal $(-\infty,0)$: $1$'den $+\infty$'a artan, konveks. Sağ dal: $0$'dan $1$'e artan; $(0,\tfrac12)$ konveks, $(\tfrac12,\infty)$ konkav.
>
> **Tuzak:** (b)'de $x=0$'ı "dikey asimptot" diye iki yandan alırsanız hata olur; sağdan limit $0$'dır (asimptot değil), soldan $+\infty$'dır. (a)'da $f(0)$ tanımsız olduğu için grafikte boşluk vardır, ama sınırdan gelen $\pm\pi/2$ eğimleri bir kırık oluşturur.
>
> **Cevap:** (a) çift; $y=1$ yatay asimptot; $(0,\infty)$'da artan ve konkav aşağı; büküm yok; $x=0$'da kırık (eğimler $\pm\pi/2$). (b) $y=1$ yatay, $x=0$ yalnızca soldan dikey asimptot; her yerde artan; büküm $\big(\tfrac12,e^{-2}\big)$.

---

### S10. $f(x)=\dfrac{x^2}{x^3+1}$ tam grafiği ve konkavlık
_Konu: Tam eğri çizimi (rasyonel fonksiyon, büküm noktaları) · Zorluk: Zor_  
Yabancı · Çıkmış final/vize (honors) · [University of Toronto · Math 157 (Analysis I), 2001 Güz Exam 2, Soru 2](https://www.math.utoronto.ca/drorbn/classes/0203/157AnalysisI/TermExam2/LastYear.pdf#page=3)

$f(x)=\dfrac{x^2}{x^3+1}$ fonksiyonunun grafiğini çizin; $\pm\infty$'daki davranışı, tanımsız olduğu noktaları, artan/azalan ve konveks/konkav olduğu aralıkları gösterin. Tüm yerel maksimum, minimum ve kritik noktaları bulun (büküm noktalarını tam hesaplamak gerekmez, ancak sayısını ve yerini belirleyin).

> [!example]- Çözüm (önce kendin dene)
> 1. **Tanım:** $x^3+1=0\Rightarrow x=-1$, tanım kümesi $x\neq-1$. Kesişim: $f(0)=0$ ve başka kök yok.
> 2. **Asimptotlar:** $x\to-1^-$'de payda $0^-$, pay $1$: $f\to-\infty$; $x\to-1^+$'da $f\to+\infty$. Dikey asimptot $x=-1$. Derece $2<3$ olduğundan $y=0$ yatay asimptot; $x\to+\infty$'da $f\sim\frac1x>0$ (yukarıdan), $x\to-\infty$'da $f<0$ (aşağıdan).
> 3. **Birinci türev:**
> $$f'(x)=\frac{2x(x^3+1)-x^2\cdot3x^2}{(x^3+1)^2}=\frac{x(2-x^3)}{(x^3+1)^2}.$$
> Kritik noktalar $x=0$ ve $x=\sqrt[3]2$ ($x=-1$ tanım dışı). İşaret: $(-\infty,-1)$'de $x<0$, $2-x^3>0\Rightarrow f'<0$; $(-1,0)$'da da $f'<0$; $(0,\sqrt[3]2)$'de $f'>0$; $(\sqrt[3]2,\infty)$'da $f'<0$.
> 4. **Ekstremumlar:** $x=0$'da azalandan artana: **yerel min** $f(0)=0$. $x=\sqrt[3]2$'de artandan azalana: **yerel maks** $f(\sqrt[3]2)=\dfrac{2^{2/3}}{3}\approx0.53$. $x=-1$ tanımsız olduğundan kritik nokta değil ama $(-\infty,-1)$ ve $(-1,0)$'da fonksiyon azalır.
> 5. **İkinci türev:**
> $$f''(x)=\frac{(2-4x^3)(x^3+1)-6x^2(2x-x^4)}{(x^3+1)^3}=\frac{2\,(x^6-7x^3+1)}{(x^3+1)^3}.$$
> $u=x^3$ ile $u^2-7u+1=0\Rightarrow u=\dfrac{7\pm3\sqrt5}2$, yani $x_1=\sqrt[3]{\tfrac{7-3\sqrt5}2}\approx0.53$ ve $x_2=\sqrt[3]{\tfrac{7+3\sqrt5}2}\approx1.90$.
> 6. **Konkavlık:** $x<-1$'de payda negatif, pay pozitif ($u<-1$ için $u^2-7u+1>0$): $f''<0$ (konkav aşağı). $x>-1$'de payda pozitif; pay $x<x_1$ ve $x>x_2$'de pozitif, $(x_1,x_2)$'de negatif. Yani $(-1,x_1)$ konveks, $(x_1,x_2)$ konkav, $(x_2,\infty)$ konveks. **İki büküm noktası:** $x_1\approx0.53$ ve $x_2\approx1.90$. ($x=-1$'de işaret değişir ama tanım dışı olduğundan büküm değil.)
> 7. **Kontrol:** $x=0$'da yerel min ve $f''(0)=2>0$ tutarlı; $x=\sqrt[3]2\approx1.26\in(x_1,x_2)$'de konkav ve yerel maks tutarlı.
>
> **Tuzak:** $x=-1$'de $f''$ işaret değiştirir ama $f$ orada tanımsız; büküm noktası sayılmaz. Ayrıca $f'$'nin payı $x(2-x^3)$ olduğunda $x=0$'ı unutup yalnızca $\sqrt[3]2$'yi almak yaygın hatadır.
>
> **Cevap:** Yerel min $(0,0)$, yerel maks $\big(\sqrt[3]2,\,2^{2/3}/3\big)$; dikey asimptot $x=-1$, yatay asimptot $y=0$; $(-\infty,-1)$ ve $(x_1,x_2)$ konkav aşağı, $(-1,x_1)$ ve $(x_2,\infty)$ konveks; iki büküm: $x^3=\frac{7\pm3\sqrt5}2$.

---

### S11. Parametreye bağlı minimum: $f(x)=\dfrac{x^3}3+tx$, $0\le x\le1$ için $m(t)$
_Konu: Parametreli fonksiyon ailesi, kapalı aralıkta minimum, $m(t)$'nin yorumu · Zorluk: Zor_  
Yabancı · Çıkmış final/vize (honors) · [University of Toronto · Math 157 (Analysis I), 2001 Güz Exam 2, Soru 5](https://www.math.utoronto.ca/drorbn/classes/0203/157AnalysisI/TermExam2/LastYear.pdf#page=6)

$t$ herhangi bir gerçel sayı olmak üzere $f_t(x)=\dfrac13x^3+tx$ olsun. $m(t)$, $f_t$'nin $0\le x\le1$ üzerindeki minimum değeridir (minimumun nerede alındığı önemli değil).

(a) $m(t)$ her $t$ için var mıdır?
(b) $m(t)$ için $t$'ye göre parçalı bir formül bulun ve grafiğini çizin.
(c) $t_1<t_2$ ise $f_{t_1}$ ve $f_{t_2}$ grafikleri arasında nasıl bir ilişki vardır? Bundan $m(t)$'nin azalmayan olduğunu kanıtlayın.

> [!example]- Çözüm (önce kendin dene)
> **(a)** $f_t$ polinom, $[0,1]$ kapalı ve sınırlı: Ekstremum Değer Teoremi gereği minimum her $t$ için vardır.
>
> **(b)** $f_t'(x)=x^2+t$. Durumlar $t$'ye göre ayrılır:
> 1. $t\ge0$: $f_t'\ge0$, $f_t$ artan, minimum $x=0$'da: $m(t)=0$.
> 2. $t\le-1$: $x\in[0,1]$ için $x^2\le1\le-t$, yani $f_t'\le0$, $f_t$ azalan, minimum $x=1$'de: $m(t)=\frac13+t$.
> 3. $-1<t<0$: $f_t'=0\Rightarrow x_0=\sqrt{-t}\in(0,1)$; $f_t'$ solunda negatif, sağında pozitif: minimum $x_0$'da.
> $$m(t)=\frac{x_0^3}3+t\,x_0=\frac{(-t)^{3/2}}3-(-t)(-t)^{1/2}=-\frac23(-t)^{3/2}.$$
> 4. **Süreklilik kontrolü:** $t=0$'da $0$; $t=-1$'de ikinci formül $-\tfrac23$, üçüncü formül $\tfrac13-1=-\tfrac23$. Eşit, $m$ sürekli.
> $$m(t)=\begin{cases}\tfrac13+t,&t\le-1\\[2pt]-\tfrac23(-t)^{3/2},&-1\le t\le0\\[2pt]0,&t\ge0.\end{cases}$$
> Grafik: $t\to-\infty$'da eğimi $1$ olan doğru, $[-1,0]$'da $0$'da yatay teğetle biten eğri (türev $m'(t)=(-t)^{1/2}\to0$), $t\ge0$'da sıfır doğrusu.
>
> **(c)** $t_1<t_2$ ve $x\in[0,1]$ ise $f_{t_1}(x)=f_{t_2}(x)-(t_2-t_1)x\le f_{t_2}(x)$: $f_{t_1}$'in grafiği $f_{t_2}$'nin grafiğinin (her $x$ için $(t_2-t_1)x$ kadar) altındadır; $x=0$'da çakışırlar. $f_{t_2}$'nin minimumunun alındığı nokta $x^*$ ise
> $$m(t_1)\le f_{t_1}(x^*)\le f_{t_2}(x^*)=m(t_2).$$
> Yani $m$ azalmayandır. (Doğrudan formülden de $m'(t)=\sqrt{-t}\ge0$ ya da sabit/artan çıkar.)
>
> **Tuzak:** $x_0=\sqrt{-t}$ yalnızca $0<-t<1$ iken $[0,1]$ içindedir; $t\le-1$ iken uç nokta, $t\ge0$ iken $x=0$ uç noktası alınmalıdır. Üç durumu ayırmadan tek formül yazmak yanlış sonuç verir. (c)'de "$\min$ karşılaştırması"nı $m(t_1)\le f_{t_1}(x^*)$ ile başlatın: $x^*$, $f_{t_1}$'in minimumu olmak zorunda değildir.
>
> **Cevap:** (a) Evet. (b) Yukarıdaki üç parçalı $m(t)$. (c) $f_{t_1}\le f_{t_2}$ ve bu yüzden $m(t_1)\le m(t_2)$.

---

### S12. $f''>1$ ve $f(0)>0$ iken $f(x)/x$'in kritik noktaları
_Konu: $f'$ ve $f''$ bilgisiyle $f/x$'in ekstremum sayısı ve türü · Zorluk: Zor_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 1A (Prof. Weinstein), 2000 Güz Midterm 2, Soru 5](https://tbp.studentorg.berkeley.edu/exams/1905/download#page=2)

$f$, gerçel doğrunun her noktasında tanımlı ve $f$, $f'$, $f''$ var olsun. Ayrıca $f(0)>0$, $f'(0)=0$ ve her $x$ için $f''(x)>1$ olsun.

(A) $f(x)/x$ fonksiyonunun kritik noktalarını belirleyen denklemi yazın.
(B) $f$ için bu koşulları sağlayan bir grafik çizin; (A)'daki denklemin geometrik anlamını açıklayın: kritik nokta $x_0$ ise $(x_0,f(x_0))$'daki teğetin $y$-keseni nedir?
(C) $f(x)/x$'in kaç kritik noktası vardır?
(D) (Bonus) Bu kritik noktalar yerel maksimum mu, yerel minimum mu?

> [!example]- Çözüm (önce kendin dene)
> **(A)** $g(x)=\dfrac{f(x)}x$ ($x\ne0$), $g'(x)=\dfrac{xf'(x)-f(x)}{x^2}$. Kritik nokta için
> $$x\,f'(x)=f(x),\quad x\neq0.$$
> **(B)** $(x_0,f(x_0))$'daki teğet: $y=f(x_0)+f'(x_0)(x-x_0)$; $y$-keseni $f(x_0)-x_0f'(x_0)$, ki (A)'dan bu $0$ olur. Yani kritik noktalarda teğet **orijinden geçer**. Örnek: $f(x)=1+x^2$ ($f(0)=1>0$, $f'(0)=0$, $f''=2>1$): orijinden $f$'ye çizilen teğetler $x=\pm1$'de değer.
> **(C)** $h(x)=xf'(x)-f(x)$ olsun; $g'(x)=h(x)/x^2$ ve $h$'nin işareti önemlidir.
> 1. $h(0)=-f(0)<0$.
> 2. $h'(x)=f'(x)+xf''(x)-f'(x)=x\,f''(x)$. $f''>1>0$ olduğundan $h'<0$ ($x<0$) ve $h'>0$ ($x>0$): $h$, $x=0$'da (global) minimum değerini $-f(0)$ ile alır; $(-\infty,0)$'da azalan, $(0,\infty)$'da artan.
> 3. Büyüme: $x>0$ için $h(x)=h(0)+\int_0^x t\,f''(t)\,dt>-f(0)+\dfrac{x^2}2\to+\infty$. $x<0$ için $h(x)=h(0)+\int_x^0(-t)\,f''(t)\,dt>-f(0)+\dfrac{x^2}2\to+\infty$.
> 4. $h$ $(0,\infty)$'da sürekli, kesin artan, $0$'da negatif, $+\infty$'a gidiyor: orada **tam bir** kök $a>0$ (ADT + monotonluk). Aynı şekilde $(-\infty,0)$'da tam bir kök $b<0$.
> 5. Böylece $f(x)/x$'in **tam iki** kritik noktası vardır: $a>0$ ve $b<0$.
> **(D)** $g'=h/x^2$ ile işaret $h$'nin işareti. $x<b$'de $h>0$, $(b,0)$'da $h<0$: $b$'de artandan azalana: **yerel maksimum**. $(0,a)$'da $h<0$, $x>a$'da $h>0$: $a$'da azalandan artana: **yerel minimum**. (Örnekte $g=x+\tfrac1x$: $x=-1$ maks, $x=1$ min.)
>
> **Tuzak:** $f(x)/x$ fonksiyonunda $x=0$ tanım dışıdır; kritik nokta sayımına katılmaz. Ayrıca "tek kök" demek için $h$'nin monoton olduğu her yarıda ayrı ayrı kök varlığı ve tekliği göstermelisiniz; $h$ tek parça monoton değildir (minimumu $0$'da).
>
> **Cevap:** (A) $xf'(x)=f(x)$. (B) Teğetin $y$-keseni $0$; teğet orijinden geçer. (C) Tam iki kritik nokta. (D) $x<0$'daki yerel maks, $x>0$'daki yerel min.

---

### S13. $f'>0,\ f''>0$ olan fonksiyonun yatay asimptot sayısı
_Konu: $f'$ ve $f''$ bilgisiyle $f$'nin uç davranışını yorumlama · Zorluk: Zor_  
Yabancı · Çıkmış final · [UBC · Math 100, 2023 Güz (2023WT1) Final C, Soru 30 (4 yıldızlı soru)](https://www.math.ubc.ca/sites/default/files/documents/Ugrad/PastExams/math100_180/100C_2023WT1.pdf#page=36)

$f(x)$, her $x$ için $f'(x)>0$ ve $f''(x)>0$ olan bir fonksiyon olsun. Böyle bir $f$'nin sahip olabileceği **en fazla** ve **en az** kaç yatay asimptot vardır? Cevaplarınızı dikkatle gerekçelendirin.

> [!example]- Çözüm (önce kendin dene)
> 1. $f'>0$: $f$ kesin artan. Bu yüzden $x\to\pm\infty$'daki limitler vardır (sonlu ya da $\pm\infty$). Yatay asimptot sayısı $0$, $1$ ya da $2$ olabilir.
> 2. **$x\to+\infty$'da yatay asimptot yoktur.** $f''>0$ olduğundan $f'$ artan; $f'(1)=:m>0$ için $x\ge1$'de $f'(x)\ge m$. ODT ile $f(x)-f(1)=f'(c)(x-1)\ge m(x-1)$, yani $f(x)\ge f(1)+m(x-1)\to+\infty$. Limit sonlu değil.
> 3. Demek ki yatay asimptot yalnızca $x\to-\infty$'da olabilir: **en fazla $1$**. Örnek: $f(x)=e^x$ ($f'=f''=e^x>0$), $x\to-\infty$'da $f\to0$, $y=0$ yatay asimptot. Sonuç: en fazla $=1$.
> 4. **En az $0$:** $f(x)=e^x+x$. $f'=e^x+1>0$, $f''=e^x>0$; $x\to-\infty$'da $f\to-\infty$, $x\to+\infty$'da $f\to+\infty$: hiç yatay asimptot yok. Sonuç: en az $=0$.
>
> **Tuzak:** "Artan ve konveks" derken sağ uçta sonlu limit olamayacağını ODT ile (en az bir doğrusal büyüme) göstermelisiniz; sadece "konveks bir şey yukarı kıvrılır" yetersizdir. Sol uçta ise artan fonksiyon sonlu limite yaklaşabilir; bunun için örnek vermek şarttır.
>
> **Cevap:** En fazla $1$, en az $0$.

---

### S14. $y=\dfrac{x^3}{(x+1)^2}$: eğik asimptot, ekstremum ve büküm
_Konu: Tam eğri çizimi (eğik asimptot) · Zorluk: Zor_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 1A (Prof. Paulin), Midterm 2 Practice 1, Soru 4](https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice1%29sol.pdf#page=5)

$y=\dfrac{x^3}{(x+1)^2}$ eğrisini çizin; asimptotları, yerel maksimum/minimumları ve konkavlığı gösterin.

> [!example]- Çözüm (önce kendin dene)
> 1. **Tanım:** $x\ne-1$. Kesişim: $(0,0)$. Simetri yok.
> 2. **Dikey asimptot:** $x\to-1$'de pay $\to-1$, payda $\to0^+$: her iki yandan $y\to-\infty$. $x=-1$.
> 3. **Eğik asimptot:** polinom bölmesiyle $x^3=(x-2)(x+1)^2+(3x+2)$. Yani
> $$y=x-2+\frac{3x+2}{(x+1)^2}.$$
> Son terim $x\to\pm\infty$'da $0$'a gider: $y=x-2$ eğik asimptot. $x>-\frac23$'te eğri asimptotun üstünde, $x<-\frac23$'te altında.
> 4. **Birinci türev:**
> $$y'=\frac{3x^2(x+1)^2-x^3\cdot2(x+1)}{(x+1)^4}=\frac{x^2(3(x+1)-2x)}{(x+1)^3}=\frac{x^2(x+3)}{(x+1)^3}.$$
> Kritik: $x=0$, $x=-3$. İşaret: $x<-3$'te $+$ (artan); $(-3,-1)$'de $-$ (azalan); $(-1,0)$'da $+$; $(0,\infty)$'da $+$. $x=-3$'te artandan azalana: **yerel maks** $y(-3)=-\frac{27}4$. $x=0$'da işaret değişmez: ekstremum **yok** (yatay teğetli geçiş).
> 5. **İkinci türev:** $y'=\dfrac{x^3+3x^2}{(x+1)^3}$;
> $$y''=\frac{(3x^2+6x)(x+1)-3(x^3+3x^2)}{(x+1)^4}=\frac{6x}{(x+1)^4}.$$
> $x<0$ ($x\ne-1$) konkav aşağı, $x>0$ konkav yukarı. Büküm: $(0,0)$ (yatay teğetle).
> 6. **Çizim:** $x<-1$'de eğri $(-3,-\tfrac{27}4)$ tepesinden $-\infty$'a (dikey asimptota) iner, solda $y=x-2$'nin altından yaklaşır; $x>-1$'de $-\infty$'dan başlar, $(0,0)$'dan yatay geçip büküm yapar, sonra $y=x-2$'ye yukarıdan yaklaşır.
>
> **Tuzak:** $x=-1$'de $y'$ işaret değiştirir ama tanımsız: ekstremum değil. $x=0$'da $y'=0$ olması ekstremum anlamına gelmez; $y''$ burada işaret değiştirdiği için büküm noktasıdır.
>
> **Cevap:** Dikey asimptot $x=-1$, eğik asimptot $y=x-2$; yerel maks $\big(-3,-\tfrac{27}4\big)$; ekstremumsuz kritik nokta ve büküm $(0,0)$; $x<0$ konkav aşağı, $x>0$ konkav yukarı.

---

### S15. $y=x^{2/3}-x^{5/3}$: sivri uç ve büküm
_Konu: Tam eğri çizimi (kesirli üs, sivri uç) · Zorluk: Zor_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 1A (Prof. Paulin), Midterm 2 Practice 3, Soru 3](https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice3%29sol.pdf#page=4)

$y=x^{2/3}-x^{5/3}$ eğrisini çizin; asimptotları, yerel maksimum/minimumları ve konkavlığı belirtin (ekstremum ve büküm noktalarının $y$ koordinatlarını tam vermek gerekmez).

> [!example]- Çözüm (önce kendin dene)
> 1. **Tanım:** tüm $\mathbb R$ ($x^{1/3}$ negatif $x$ için de tanımlı). $y=x^{2/3}(1-x)$: sıfırları $x=0$ ve $x=1$. $x\to+\infty$'da $y\to-\infty$, $x\to-\infty$'da $y\to+\infty$ (negatif $x$'te $-x^{5/3}>0$). Asimptot yok.
> 2. **Türev:**
> $$y'=\tfrac23x^{-1/3}-\tfrac53x^{2/3}=\frac{2-5x}{3\,x^{1/3}}.$$
> Kritik: $x=\tfrac25$ ve $x=0$ ($y'$ tanımsız). İşaret: $x<0$'da $x^{1/3}<0$, $2-5x>0\Rightarrow y'<0$ (azalan); $0<x<\tfrac25$'te $y'>0$ (artan); $x>\tfrac25$'te $y'<0$ (azalan).
> 3. **Ekstremum:** $x=0$'da azalandan artana: **yerel min** $y(0)=0$. $x=\tfrac25$'te **yerel maks**, $y=(\tfrac25)^{2/3}\cdot\tfrac35\approx0.33$.
> 4. $x\to0^-$'da $y'\to-\infty$, $x\to0^+$'da $y'\to+\infty$: $x=0$'da **dikey teğetli sivri uç** (cusp), alttadır.
> 5. **İkinci türev:**
> $$y''=-\tfrac29x^{-4/3}-\tfrac{10}9x^{-1/3}=-\frac{2(1+5x)}{9\,x^{4/3}}.$$
> $x^{4/3}>0$ ($x\neq0$): $y''>0\iff 1+5x<0\iff x<-\tfrac15$ (konkav yukarı); $-\tfrac15<x<0$ ve $x>0$ için $y''<0$ (konkav aşağı). **Büküm:** $x=-\tfrac15$ ($y\approx0.41$). $x=0$'da $y''$ tanımsız ama **işaret değiştirmez** (iki yanda da negatif): büküm değil, sivri uç.
> 6. **Çizim:** soldan yüksekten gelen eğri $x=-\tfrac15$'te bükülür, $(0,0)$'a dik inip sivri uç yapar, $(\tfrac25,0.33)$'e tırmanır, $(1,0)$'dan geçip $-\infty$'a gider.
>
> **Tuzak:** $x=0$'da $y'$ tanımsız diye ekstremum olmadığını düşünmeyin; birinci türev testi işaret değişimine bakar (yerel min). Bir de $y''$'nün tanımsız olduğu her nokta büküm değildir; işaret değişimi gerekir.
>
> **Cevap:** Yerel min $(0,0)$ (sivri uç), yerel maks $x=\tfrac25$; büküm $x=-\tfrac15$; asimptot yok.

---

### S16. Kare ve eşkenar üçgen için 6 m çit: toplam alanı maksimize etme
_Konu: Zor optimizasyon (uç nokta maksimumu) · Zorluk: Zor_  
Yabancı · Sınav arşivi (ödül sınavı) · [UT Austin · Albert A. Bennett Calculus Prize Exam, 8 Mayıs 2017, Soru 5](https://www.ma.utexas.edu/users/rusin/Bennett/Ben-Spr17-ans.pdf#page=2)

6 metre çitim var. Bununla tamamen ayrık iki bölge çevireceğim: biri kare, diğeri eşkenar üçgen. Bölgelerin çevreleri toplamı 6 m ise çevrelenebilecek toplam alanın en büyük değeri nedir?

> [!example]- Çözüm (önce kendin dene)
> 1. Eşkenar üçgenin kenarı $2x$ olsun: çevresi $6x$, alanı $\tfrac12\cdot2x\cdot\sqrt3x=\sqrt3x^2$. Kalan $6-6x$ m çit kareye gider: kenar $\tfrac32(1-x)$, alan $\tfrac94(1-x)^2$; $0\le x\le1$.
> 2. $A(x)=\sqrt3\,x^2+\tfrac94(1-x)^2$, $[0,1]$ üzerinde.
> 3. $A'(x)=2\sqrt3\,x-\tfrac92(1-x)=0\Rightarrow x_0=\dfrac{9}{9+4\sqrt3}\approx0.565$.
> 4. $A''(x)=2\sqrt3+\tfrac92>0$: $A$ konveks (parabol); $x_0$'daki kritik nokta **minimumdur**, maksimum uç noktalardadır.
> 5. $A(0)=\tfrac94=2.25$ (yalnız kare), $A(1)=\sqrt3\approx1.73$ (yalnız üçgen), $A(x_0)=\dfrac{27\sqrt3-36}{11}\approx0.98$ (minimum).
> 6. Maksimum $x=0$'da: bütün çit kareye gider, $A=\tfrac94$ m$^2$.
>
> **Tuzak:** $A'=0$ çözülüp "bulunan değer maksimum" demek tipik hatadır: $A''>0$ ise bu bir minimumdur. Kapalı aralıkta uç noktalar mutlaka kontrol edilmeli. Ayrıca iki bölgenin de gerçekten var olması isteniyorsa ($0<x<1$) maksimum alınamaz, yalnızca $\tfrac94$'e yaklaşılır (supremum).
>
> **Cevap:** $\tfrac94$ m$^2$ (tüm çit tek bir kareye).

---

### S17. Aile $g(x)=e^x-kx$: global minimum ve $k$'ya göre en iyi değer
_Konu: Parametreli fonksiyon ailesi, kritik nokta ve global minimum · Zorluk: Orta_  
Yabancı · Çıkmış final · [University of Michigan · Math 115, 2017 Güz Final, Soru 10](https://dhsp.math.lsa.umich.edu/exams/115exam3/f17/s10.pdf#page=1)

$k>0$ sabit olmak üzere $g(x)=e^x-kx$ fonksiyon ailesini ele alın.

(a) $\big(\ln k,\ k-k\ln k\big)$ noktasının her $k>0$ için $g$'nin tek kritik noktası olduğunu gösterin.
(b) $g$'nin $(-\infty,\infty)$ üzerinde $x=\ln k$'de global minimumu olduğunu gösterin.
(c) $0.5\le k\le2$ için global minimumun $y$-değerini en büyük yapan $k$ değerini bulun.

> [!example]- Çözüm (önce kendin dene)
> **(a)** $g'(x)=e^x-k$ her yerde tanımlı; $g'=0\iff e^x=k\iff x=\ln k$. Başka kritik nokta yok (türev her yerde var). Değer: $g(\ln k)=e^{\ln k}-k\ln k=k-k\ln k$.
> **(b)** $x\to\pm\infty$'da $e^x-kx\to+\infty$ (sağda $e^x$ doğrusal terimi yener, solda $-kx\to+\infty$). Tek kritik nokta ve iki uçta $+\infty$ ise bu nokta global minimumdur. (Alternatif: $g''=e^x>0$; $g'$ $x<\ln k$'da negatif, sonra pozitif.)
> **(c)** $h(k)=k-k\ln k$, $[0.5,2]$ üzerinde. $h'(k)=1-\ln k-1=-\ln k=0\Rightarrow k=1$. Uç değerlerle karşılaştır:
> $$h(0.5)=0.5(1+\ln2)\approx0.85,\quad h(1)=1,\quad h(2)=2(1-\ln2)\approx0.61.$$
> En büyüğü $k=1$'dir ($h'$ $k<1$'de $+$, $k>1$'de $-$, yani $h$ maksimum).
>
> **Tuzak:** (c)'de $h$ bir $k$ fonksiyonudur, $x$ değil. $x=\ln k$'yi yerine koyduktan sonra $k$'ya göre türev almak gerekir. Uç noktalar yine kontrol edilmeli (burada kritik nokta içeride).
>
> **Not (ek, sınav sorusunun parçası değil):** $g$'nin minimumu $k(1-\ln k)$ olduğundan $e^x=kx$ denkleminin kök sayısı buradan okunur: $0<k<e$'de $0$ kök, $k=e$'de $1$ kök, $k>e$'de $2$ kök.
>
> **Cevap:** (a) tek kritik nokta $x=\ln k$; (b) global min; (c) $k=1$ (min değer $1$).

---

### S18. $y'=(x-1)^2(x-2)(x-4)$ verilen $f$: yerel ekstremum ve büküm noktaları
_Konu: $f'$ bilgisinden $f$'nin ekstremum ve bükümlerini yorumlama · Zorluk: Orta_  
Türkiye · Çıkmış final · [Okan Üniversitesi · MAT 113, 2017 Güz Final (21 Aralık 2017) (α), Soru 4(b)](https://users.okan.edu.tr/sezgin.sezer/Fall2017/Mat113/pastexams/113fxf17.pdf#page=3)

$y=f(x)$ fonksiyonunun türevi $y'=(x-1)^2(x-2)(x-4)$ olsun. $f$'nin grafiği hangi noktalarda yerel maksimuma, yerel minimuma veya büküm noktasına sahiptir?

> [!example]- Çözüm (önce kendin dene)
> 1. **Kritik noktalar:** $y'=0\iff x=1$ (çift katlı), $x=2$, $x=4$.
> 2. **Birinci türev işareti:** $(x-1)^2\ge0$ olduğu için işareti $(x-2)(x-4)$ belirler: $x<2$'de $+$ ($x=1$'de $0$ ama işaret değişmez), $(2,4)$'te $-$, $x>4$'te $+$. Yani artan $(-\infty,2)$, azalan $(2,4)$, artan $(4,\infty)$.
> 3. **Ekstremum:** $x=2$'de **yerel maks**, $x=4$'te **yerel min**. $x=1$'de $y'=0$ ama işaret değişmediği için ekstremum **değil**.
> 4. **İkinci türev (çarpım kuralı):**
> $$y''=2(x-1)(x-2)(x-4)+(x-1)^2(x-4)+(x-1)^2(x-2)=(x-1)\big[2(x-2)(x-4)+(x-1)(x-4)+(x-1)(x-2)\big].$$
> Köşeli parantez $=2x^2-12x+16+x^2-5x+4+x^2-3x+2=4x^2-20x+22$. Yani
> $$y''=2(x-1)(2x^2-10x+11),\qquad 2x^2-10x+11=0\Rightarrow x=\frac{5\pm\sqrt3}2\ (\approx1.63,\ 3.37).$$
> 5. **Konkavlık:** $x<1$: $y''<0$ (aşağı); $(1,\tfrac{5-\sqrt3}2)$: $+$ (yukarı); $(\tfrac{5-\sqrt3}2,\tfrac{5+\sqrt3}2)$: $-$ (aşağı); $x>\tfrac{5+\sqrt3}2$: $+$ (yukarı). Üç noktada da işaret değişir: **üç büküm**.
> 6. **Kontrol:** $x=2\in(1.63,3.37)$'te $y''<0$ yerel maks ile uyumlu; $x=4>3.37$'te $y''>0$ yerel min ile uyumlu.
>
> **Tuzak:** $x=1$'de $y'=0$ olduğu halde ekstremum yoktur ($(x-1)^2$ işareti değiştirmez), ama $x=1$ aynı zamanda bir büküm noktasıdır (yatay teğetli). İkinci türevi hesaplarken tek bir köşeli parantezde toplayıp $(x-1)$'i dışarı almak çarpanlara ayırmayı kolaylaştırır.
>
> **Cevap:** Yerel maks $x=2$; yerel min $x=4$; büküm noktaları $x=1,\ x=\dfrac{5-\sqrt3}2,\ x=\dfrac{5+\sqrt3}2$.

---

### S19. 1. ve 2. Türev Tablosundan Tam Eğri Çizimi
_Konu: Artan/azalan, 1. ve 2. türev testi, konkavlık-büküm, tam eğri çizimi · Zorluk: Orta_  
Türkiye · Çıkmış bütünleme · [İstanbul Okan Üniv. · MAT 113, 2018 Bütünleme, Soru 4(a)](https://users.okan.edu.tr/sezgin.sezer/Fall2018/Mat113/pastexams/113buts18.pdf#page=4)

İki kere-türevli bir $y = f(x)$ fonksiyonunun verilen özelliklerini kullanarak grafiğini çiziniz. Bütün önemli noktaları belirtiniz.

| $x$ | $y$ | Türevler |
| :--- | :---: | :--- |
| $x < -4$ | | $y' > 0,\; y'' < 0$ |
| $-4$ | $-3$ | $y' = 0,\; y'' = 0$ |
| $-4 < x < 0$ | | $y' > 0,\; y'' > 0$ |
| $0$ | $0$ | $y' > 0,\; y'' = 0$ |
| $0 < x < 3$ | | $y' > 0,\; y'' < 0$ |
| $3$ | $2$ | $y' = 0,\; y'' < 0$ |
| $x > 3$ | | $y' < 0,\; y'' < 0$ |

> [!example]- Çözüm (önce kendin dene)
> 1. **Artanlık ve azalanlık:** $x \in (-\infty, 3)$ üzerinde $y' \ge 0$ (yalnızca $x = -4$'te $0$) olduğundan $f$ fonksiyonu $(-\infty, 3]$ aralığında artan, $(3, \infty)$ aralığında $y' < 0$ olduğundan azalandır.
> 2. **Ekstremumlar:** $x = -4$'te $y' = 0$ olmasına karşın $y'$ işaret değiştirmediği ($+$'dan $+$'a) için burada ekstremum yoktur (yatay teğet). $x = 3$'te $y' = 0$ ve $y'' < 0$ (ayrıca $y'$ işareti $+$'dan $-$'ye geçer) olduğundan $(3, 2)$ noktası yerel maksimumdur.
> 3. **Konkavlık ve büküm noktaları:**
>    - $(-\infty, -4)$ üzerinde $y'' < 0$ (aşağı bükük / konkav aşağı),
>    - $(-4, 0)$ üzerinde $y'' > 0$ (yukarı bükük / konkav yukarı),
>    - $(0, \infty)$ üzerinde $y'' < 0$ (aşağı bükük / konkav aşağı).
>    Dolayısıyla $(-4, -3)$ (yatay teğetli) ve $(0, 0)$ (pozitif eğimli) noktaları büküm (dönüm) noktalarıdır.
> 4. **Grafiğin çizimi:** İki kez türevli olduğundan eğri köşesiz ve süreklidir; $(-4, -3)$ noktasına kadar artarak ve aşağı bükük gelip yataylaşır, $(-4, -3)$'ten $(0, 0)$'a kadar yukarı bükük olarak artar, $(0, 0)$'da büküm değiştirip $(3, 2)$ yerel maksimumuna kadar aşağı bükük biçimde yükselir ve $x > 3$ için aşağı bükük olarak azalır. Kaynaktaki cevapla aynı.
>
> **Cevap:** $(-\infty, 3]$'te artan, $[3, \infty)$'da azalan; $(-4,-3)$ yatay büküm noktası, $(0,0)$ büküm noktası ve $(3,2)$ yerel maksimum noktası olan pürüzsüz eğri.

---

### S20. Tam Eğri Çizimi (Kesenler, Asimptotlar, Ekstremum, Konkavlık ve Büküm)
_Konu: Tam eğri çizimi, artan/azalan, konkavlık-büküm, asimptotlar · Zorluk: Zor_  
Yabancı · Çıkmış final · [McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 12](https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=2)

$f(x) = x\sqrt[3]{x + 4}$, $f'(x) = \frac{4(x+3)}{3(x+4)^{2/3}}$ ve $f''(x) = \frac{4(x+6)}{9(x+4)^{5/3}}$ verildiğine göre aşağıdakilerin tümünü bulunuz:  
(a) $x$ ve $y$ eksenlerini kestiği noktalar.  
(b) Düşey ve yatay asimptotlar.  
(c) $f(x)$'in artan ve azalan olduğu aralıklar.  
(d) Yerel (bağıl) ekstremumlar.  
(e) Yukarı ve aşağı konkavlık aralıkları.  
(f) Büküm noktası / noktaları.  
(g) $f(x)$'in grafiğini çiziniz. Tüm eksen kesim noktalarını, asimptotları, ekstremumları ve büküm noktalarını işaretleyiniz.

> [!example]- Çözüm (önce kendin dene)
> 1. **(a) Eksen kesimleri:** $f$ tüm $\mathbb{R}$'de tanımlıdır. $y$-kesimi: $f(0) = 0 \implies (0,0)$. $x$-kesimleri: $x\sqrt[3]{x+4} = 0 \implies x = 0$ veya $x = -4$, yani $(0,0)$ ve $(-4,0)$.
> 2. **(b) Asimptotlar:** $f$ her yerde sürekli olduğundan düşey asimptot yoktur ($x = -4$'te $f'$ tanımsızdır, yani düşey teğet vardır). $\lim_{x\to\infty} x\sqrt[3]{x+4} = \infty$ ve $\lim_{x\to -\infty} x\sqrt[3]{x+4} = \infty$ olduğundan yatay asimptot da yoktur.
> 3. **(c) Artan/azalan:** $x \ne -4$ için $(x+4)^{2/3} > 0$ olduğundan $f'(x)$'in işareti $x + 3$'e bağlıdır. $x < -4$ ve $-4 < x < -3$ için $f'(x) < 0$, $x > -3$ için $f'(x) > 0$'dır. $f$ sürekli olduğundan $(-\infty, -3)$ aralığında azalan, $(-3, \infty)$ aralığında artandır.
> 4. **(d) Yerel ekstremumlar:** $x = -4$'te işaret değişimi yoktur. $x = -3$'te $f'$ negatiften pozitife geçtiğinden yerel minimum vardır: $f(-3) = -3\sqrt[3]{1} = -3$. Yani $(-3, -3)$ yerel minimumdur; yerel maksimum yoktur.
> 5. **(e)–(f) Konkavlık ve büküm noktaları:** $(x+4)^{5/3}$ ifadesi $x < -4$ için negatif, $x > -4$ için pozitiftir:
>    - $(-\infty, -6)$'da $x+6 < 0$ ve $(x+4)^{5/3} < 0 \implies f''(x) > 0$ (yukarı bükük / konkav yukarı),
>    - $(-6, -4)$'te $x+6 > 0$ ve $(x+4)^{5/3} < 0 \implies f''(x) < 0$ (aşağı bükük / konkav aşağı),
>    - $(-4, \infty)$'da $x+6 > 0$ ve $(x+4)^{5/3} > 0 \implies f''(x) > 0$ (yukarı bükük / konkav yukarı).
>    İşaret değişimi $x = -6$ ve $x = -4$ noktalarında gerçekleşir; $f(-6) = -6\sqrt[3]{-2} = 6\sqrt[3]{2}$ ve $f(-4) = 0$ olduğundan büküm noktaları $(-6, 6\sqrt[3]{2})$ ve $(-4, 0)$'dır.
> 6. **(g) Grafik:** Eğri sol uçta $+\infty$'dan azalıp yukarı bükük gelir, $(-6, 6\sqrt[3]{2})$'de aşağı bükük olur, $(-4, 0)$'da düşey teğetle büküm değiştirip yukarı bükük olarak $(-3, -3)$ yerel minimumuna iner, ardından $(0,0)$'dan geçerek $+\infty$'a yükselir. Kaynaktaki cevapla aynı.
>
> **Cevap:** (a) $(0,0), (-4,0)$; (b) Asimptot yok; (c) $(-\infty, -3)$'te azalan, $(-3, \infty)$'da artan; (d) Yerel min $(-3,-3)$; (e) Yukarı konkav $(-\infty,-6)\cup(-4,\infty)$, aşağı konkav $(-6,-4)$; (f) Büküm noktaları $(-6, 6\sqrt[3]{2})$ ve $(-4,0)$.

---

### S21. Renkli Yarım Daireli Pencere Optimizasyonu
_Konu: Optimizasyon ve 2. türev testi · Zorluk: Zor_  
Türkiye · Çıkmış bütünleme · [İstanbul Okan Üniv. · MAT 113, 2018 Bütünleme, Soru 3(b)](https://users.okan.edu.tr/sezgin.sezer/Fall2018/Mat113/pastexams/113buts18.pdf#page=3)

Şekildeki pencerenin toplam çevresi $P$ birim olup dikdörtgen kısmına düz cam takılmıştır. Yarım daire kısmın camı da renklidir. Renkli camın birim alanda ışık geçirgenliği düz camın yarısıdır. En fazla ışık geçirecek şekilde pencerenin oranlarını bulunuz. *(Şekilde dikdörtgenin tabanı $2r$, yüksekliği $h$ ve üstteki yarım dairenin yarıçapı $r$ olarak verilmiştir.)*

> [!example]- Çözüm (önce kendin dene)
> 1. Toplam çevre koşulundan $P = 2r + 2h + \pi r \implies 2h = P - 2r - \pi r$ elde edilir ($0 < r < \frac{P}{2+\pi}$).
> 2. Düz camın birim alan geçirgenliği $1$ alınırsa renkli camınki $\frac{1}{2}$ olur; iletilen ışık miktarıyla orantılı $A$ fonksiyonu:
> $$A(r) = 2rh + \frac{1}{2}\left(\frac{1}{2}\pi r^2\right) = r(P - 2r - \pi r) + \frac{1}{4}\pi r^2 = Pr - 2r^2 - \frac{3}{4}\pi r^2.$$
> 3. Birinci türev sıfıra eşitlenir:
> $$\frac{dA}{dr} = P - 4r - \frac{3}{2}\pi r = 0 \implies r\left(\frac{8 + 3\pi}{2}\right) = P \implies r = \frac{2P}{8 + 3\pi}.$$
> 4. İkinci türev $\frac{d^2A}{dr^2} = -4 - \frac{3}{2}\pi < 0$ olduğundan bu kritik nokta mutlak maksimumu verir.
> 5. $2h$ ve genişlik/yükseklik oranı hesaplanır:
> $$2h = P - \frac{4P}{8+3\pi} - \frac{2\pi P}{8+3\pi} = \frac{(4+\pi)P}{8+3\pi} \implies \frac{2r}{h} = \frac{\frac{4P}{8+3\pi}}{\frac{(4+\pi)P}{2(8+3\pi)}} = \frac{8}{4 + \pi}.$$
> Kaynaktaki cevapla aynı.
>
> **Cevap:** $\frac{2r}{h} = \frac{8}{4 + \pi}$

---

### S22. Dikdörtgen Alanı Optimizasyonu
_Konu: Optimizasyon ve 1. türev testi / kapalı aralık · Zorluk: Orta_  
Yabancı · Çıkmış final · [University of Georgia · MATH 2250, 2019 Bahar Final, Soru 15](https://math.uga.edu/sites/default/files/inline-files/final_S19_solutions.pdf#page=16)

Tabanı $x$ birim olan bir dikdörtgende, bir köşeyi karşı kenarın orta noktası $M$'ye birleştiren $4\text{ cm}$ uzunluğunda bir doğru parçası bulunmaktadır. Dikdörtgenin alanı $A(x) = 2x\sqrt{16 - x^2}$ fonksiyonu ile verilmektedir.  
(a) $A(x)$ fonksiyonu için uygun bir tanım kümesi belirleyiniz ve cevabınızı kısaca açıklayınız.  
(b) Dikdörtgenin mümkün olan maksimum alanını bulunuz. Cevabınızı türev (kalkülüs) kullanarak gerekçelendiriniz.

> [!example]- Çözüm (önce kendin dene)
> 1. **(a)** $x$ uzunluk olduğundan $x > 0$ (dejenere "düz" dikdörtgenlere izin verilirse $x \ge 0$) ve karekökün içi için $16 - x^2 \ge 0 \implies x \le 4$ olmalıdır. Dolayısıyla uygun tanım kümesi $(0, 4)$ veya $[0, 4]$'tür.
> 2. **(b)** $A(x) = 2x(16 - x^2)^{1/2}$ fonksiyonunun türevi alınır:
> $$A'(x) = 2\sqrt{16 - x^2} + 2x \cdot \frac{-2x}{2\sqrt{16 - x^2}} = \frac{2(16 - x^2) - 2x^2}{\sqrt{16 - x^2}} = \frac{32 - 4x^2}{\sqrt{16 - x^2}} = \frac{4(8 - x^2)}{\sqrt{16 - x^2}}.$$
> 3. $(0, 4)$ aralığında $A'(x)$ her yerde tanımlıdır; $A'(x) = 0 \implies 8 - x^2 = 0 \implies x = \sqrt{8}$ ($-\sqrt{8}$ tanım kümesinde değildir).
> 4. **Gerekçelendirme:** $(0, \sqrt{8})$ üzerinde $A'(x) > 0$ ve $(\sqrt{8}, 4)$ üzerinde $A'(x) < 0$ olduğundan (1. türev testi ve tek kritik nokta olması nedeniyle) $x = \sqrt{8}$'de mutlak maksimum vardır (kapalı aralık $[0,4]$ alınırsa $A(0)=A(4)=0$ ve $A(\sqrt{8})=16$ bulunur).
> 5. Maksimum alan $A(\sqrt{8}) = 2\sqrt{8}\sqrt{16 - 8} = 2\sqrt{8}\sqrt{8} = 16\text{ cm}^2$ olur. Kaynaktaki cevapla aynı.
>
> **Cevap:** (a) $[0, 4]$ veya $(0, 4)$; (b) Maksimum alan $16\text{ cm}^2$

---

### S23. Nehir Boyunca Boru Hattı Maliyet Optimizasyonu
_Konu: Optimizasyon · Zorluk: Zor_  
Yabancı · Çıkmış final · [McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 14](https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=2)

Bir petrol şirketinin $1\text{ km}$ genişliğinde düz bir nehrin kıyısındaki $A$ noktasında bir rafinerisi vardır. Şirket, $A$ noktasından karşı kıyıdaki bir $P$ noktasına su altından, ardından nehir kıyısı boyunca $A$'nın $3\text{ km}$ akıntı aşağısındaki bir $T$ tankına düz bir boru hattı döşeyecektir. Boruyu su altından döşemenin maliyeti kilometre başına $15$ bin dolar, kıyı boyunca döşemenin maliyeti ise kilometre başına $9$ bin dolardır. Boru hattının toplam maliyetini en aza indirmek için $P$ ile $T$ arasındaki uzaklık ne olmalıdır?

> [!example]- Çözüm (önce kendin dene)
> 1. $A$'nın tam karşısındaki kıyı noktasından $P$'ye olan uzaklık $u$ km olsun ($0 \le u \le 3$). Bu durumda su altındaki boru uzunluğu $\sqrt{1 + u^2}$ km, kıyıdaki $PT$ uzunluğu ise $3 - u$ km olur.
> 2. Toplam maliyet fonksiyonu (bin dolar cinsinden):
> $$C(u) = 15\sqrt{1 + u^2} + 9(3 - u), \quad u \in [0, 3].$$
> 3. Türev alınıp sıfıra eşitlenir:
> $$C'(u) = \frac{15u}{\sqrt{1 + u^2}} - 9 = 0 \implies 15u = 9\sqrt{1 + u^2} \implies 5u = 3\sqrt{1 + u^2}.$$
> $u \ge 0$ olduğundan her iki tarafın karesi alınır:
> $$25u^2 = 9 + 9u^2 \implies 16u^2 = 9 \implies u = \frac{3}{4}\text{ km} \in [0, 3].$$
> 4. Kapalı aralık $[0, 3]$ üzerinde uç ve kritik nokta değerleri kontrol edilir: $C(0) = 15 + 27 = 42$, $C\!\left(\frac{3}{4}\right) = 15\cdot\frac{5}{4} + 9\cdot\frac{9}{4} = \frac{156}{4} = 39$, $C(3) = 15\sqrt{10} \approx 47{,}43$. Dolayısıyla minimum maliyet $u = \frac{3}{4}\text{ km}$ değerinde sağlanır.
> 5. İstenen $P$ ile $T$ arasındaki uzaklık $3 - u = 3 - \frac{3}{4} = \frac{9}{4}\text{ km}$ olarak bulunur. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\frac{9}{4}\text{ km}$

---

### S24. Trigonometrik Köklü Fonksiyonda Konkavlık ve Büküm Noktaları
_Konu: Konkavlık ve Büküm Noktaları · Zorluk: Zor_  
Yabancı · Çıkmış final · [McGill University · 201-NYA-05, Kış 2016 Final, Soru 11](https://www.math.mcgill.ca/rags/jacarc/exam16/NYA-Winter2016-short.pdf#page=1)

$$f(x) = (1 + \sin(x))^{2/3}, \qquad f''(x) = \frac{-2(1 + 2\sin(x))}{9\sqrt[3]{1 + \sin(x)}}$$
verildiğine göre, $f(x)$ fonksiyonunun $[0, 2\pi]$ aralığındaki konkavlık aralıklarını ve büküm noktalarını bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. $f(x) = (1 + \sin(x))^{2/3}$ fonksiyonu $[0, 2\pi]$ aralığının her noktasında tanımlı ve süreklidir. İkinci türevin işaret değiştirebileceği aday noktalar $f''(x) = 0$ ve $f''(x)$'in tanımsız olduğu yerlerdir.
> 2. Payın sıfır olması için $1 + 2\sin(x) = 0 \implies \sin(x) = -\frac{1}{2}$ olmalıdır; $[0, 2\pi]$ aralığında bu değerler $x = \frac{7\pi}{6}$ ve $x = \frac{11\pi}{6}$'dır. Paydanın sıfır olması için $1 + \sin(x) = 0 \implies \sin(x) = -1$ olmalıdır; bu da $x = \frac{3\pi}{2}$ noktasını verir.
> 3. Her $x \in [0, 2\pi]$ için $1 + \sin(x) \ge 0$ olduğundan $x \neq \frac{3\pi}{2}$ iken payda $9\sqrt[3]{1 + \sin(x)} > 0$'dır. Bu nedenle $f''(x)$'in işaretini yalnızca $-2(1 + 2\sin(x))$ payı belirler.
> 4. Alt aralıklarda $f''(x)$'in işaretini inceleyelim: $\left(0, \frac{7\pi}{6}\right)$ aralığında $\sin(x) > -\frac{1}{2}$ olduğundan $f''(x) < 0$ (aşağı konkav); $\left(\frac{7\pi}{6}, \frac{3\pi}{2}\right)$ ve $\left(\frac{3\pi}{2}, \frac{11\pi}{6}\right)$ aralıklarında $-1 < \sin(x) < -\frac{1}{2}$ olduğundan her iki aralıkta da $f''(x) > 0$ (yukarı konkav); $\left(\frac{11\pi}{6}, 2\pi\right)$ aralığında $\sin(x) > -\frac{1}{2}$ olduğundan $f''(x) < 0$ (aşağı konkav) olur.
> 5. $x = \frac{3\pi}{2}$ noktasının her iki yanında da $f''(x) > 0$ kaldığından ve $f$ burada sürekli olduğundan büküm noktası değildir; yukarı konkavlık aralığı $\left[\frac{7\pi}{6}, \frac{11\pi}{6}\right]$ olarak birleşir. Konkavlığın değiştiği büküm noktaları $x = \frac{7\pi}{6}$ ve $x = \frac{11\pi}{6}$'dadır.
> 6. Fonksiyon değerleri $f\left(\frac{7\pi}{6}\right) = \left(1 - \frac{1}{2}\right)^{2/3} = \left(\frac{1}{2}\right)^{2/3} = \frac{1}{\sqrt[3]{4}}$ ve $f\left(\frac{11\pi}{6}\right) = \left(1 - \frac{1}{2}\right)^{2/3} = \frac{1}{\sqrt[3]{4}}$ olur.
> 7. Kaynaktaki cevapla aynı.
>
> **Cevap:** Yukarı konkav: $\left[\frac{7\pi}{6}, \frac{11\pi}{6}\right]$; aşağı konkav: $\left[0, \frac{7\pi}{6}\right], \left[\frac{11\pi}{6}, 2\pi\right]$; büküm noktaları: $\left(\frac{7\pi}{6}, \frac{1}{\sqrt[3]{4}}\right)$ ve $\left(\frac{11\pi}{6}, \frac{1}{\sqrt[3]{4}}\right)$.

---

### S25. Kesirli Üslü Fonksiyonda Artanlık-Azalanlık ve Ekstremum
_Konu: Artan-Azalan Aralıklar ve Yerel Ekstremum · Zorluk: Orta_  
Yabancı · Çıkmış final · [McGill University · 201-NYA-05, Kış 2016 Final, Soru 10](https://www.math.mcgill.ca/rags/jacarc/exam16/NYA-Winter2016-short.pdf#page=1)

$f(x) = 9x^{2/3}(x - 20)$ fonksiyonunun artan/azalan olduğu aralıkları ve tüm yerel ekstremum noktalarının koordinatlarını bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. Fonksiyonun tanım kümesi $\mathbb{R}$'dir. Parantezi açarak $f(x) = 9x^{5/3} - 180x^{2/3}$ biçiminde yazalım.
> 2. Birinci türevi hesaplayalım: $f'(x) = 9 \cdot \frac{5}{3}x^{2/3} - 180 \cdot \frac{2}{3}x^{-1/3} = 15x^{2/3} - 120x^{-1/3} = \frac{15(x - 8)}{x^{1/3}}$.
> 3. Kritik noktalar $f'(x) = 0$ veren $x = 8$ ve $f'(x)$'in tanımsız olduğu (ancak $f$'nin tanımlı olduğu) $x = 0$ noktalarıdır.
> 4. İşaret incelemesi yapalım: $x \in (-\infty, 0)$ için $x - 8 < 0$ ve $x^{1/3} < 0$ olduğundan $f'(x) > 0$ ($f$ artan); $x \in (0, 8)$ için $x - 8 < 0$ ve $x^{1/3} > 0$ olduğundan $f'(x) < 0$ ($f$ azalan); $x \in (8, \infty)$ için $x - 8 > 0$ ve $x^{1/3} > 0$ olduğundan $f'(x) > 0$ ($f$ artan).
> 5. Birinci türev testine göre $x = 0$'da yerel maksimum vardır ve $f(0) = 0$ olduğundan koordinatı $(0, 0)$'dır. $x = 8$'de yerel minimum vardır ve $f(8) = 9 \cdot 8^{2/3}(8 - 20) = 9 \cdot 4 \cdot (-12) = -432$ olduğundan koordinatı $(8, -432)$'dir.
> 6. Kaynaktaki cevapla aynı.
>
> **Cevap:** Artan: $(-\infty, 0)$ ve $(8, \infty)$; azalan: $(0, 8)$; yerel maksimum: $(0, 0)$; yerel minimum: $(8, -432)$.

---

### S26. Üstel Fonksiyonun Yatay ve Dikey Asimptotları
_Konu: Yatay ve Dikey Asimptotlar (Üstel Fonksiyon) · Zorluk: Orta_  
Yabancı · Çıkmış final · [Rutgers University · Math 135, Güz 2005 Final, Soru 13](https://ow3.math.rutgers.edu/courses/135/resources/f05finalasolns.pdf#page=7)

$$\frac{4e^{-x} + 3}{7e^{-x} - 2}$$
fonksiyonunun tüm yatay ve dikey asimptotlarının denklemlerini bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. Fonksiyona $f(x) = \frac{4e^{-x} + 3}{7e^{-x} - 2}$ diyelim. Yatay asimptotları bulmak için $x \to \infty$ ve $x \to -\infty$ limitlerini ayrı ayrı hesaplamalıyız.
> 2. $x \to \infty$ iken $e^{-x} \to 0$ olduğundan $\lim_{x \to \infty} f(x) = \frac{4 \cdot 0 + 3}{7 \cdot 0 - 2} = -\frac{3}{2}$ elde edilir; yani $y = -\frac{3}{2}$ bir yatay asimptottur.
> 3. $x \to -\infty$ iken pay ve paydayı $e^x$ ile çarpalım: $\lim_{x \to -\infty} f(x) = \lim_{x \to -\infty} \frac{4 + 3e^x}{7 - 2e^x} = \frac{4 + 3 \cdot 0}{7 - 2 \cdot 0} = \frac{4}{7}$ olur; dolayısıyla $y = \frac{4}{7}$ ikinci bir yatay asimptottur.
> 4. Pay her yerde tanımlı ve sürekli olduğundan dikey asimptot yalnızca paydanın sıfır olduğu yerde oluşabilir: $7e^{-x} - 2 = 0 \implies e^{-x} = \frac{2}{7} \implies -x = \ln\left(\frac{2}{7}\right) \implies x = -\ln\left(\frac{2}{7}\right) = \ln\left(\frac{7}{2}\right)$. Bu noktada pay $4\left(\frac{2}{7}\right) + 3 = \frac{29}{7} \neq 0$ olduğundan $x = \ln\left(\frac{7}{2}\right)$ tek dikey asimptottur.
> 5. Kaynaktaki cevapla aynı.
>
> **Cevap:** Yatay asimptotlar: $y = -\frac{3}{2}$ ve $y = \frac{4}{7}$; dikey asimptot: $x = \ln\left(\frac{7}{2}\right)$.

---

### S27. Optimizasyon: Parkta En Büyük Alanlı Oyun Alanı
_Konu: Optimizasyon · Zorluk: Orta_  
Yabancı · Çıkmış final · [McGill University · 201-NYA-05, Kış 2016 Final, Soru 13](https://www.math.mcgill.ca/rags/jacarc/exam16/NYA-Winter2016-short.pdf#page=1)

$600\text{ m}$'ye $800\text{ m}$ boyutlarında dikdörtgen biçimindeki bir parkı köşegen boyunca kesen bir bisiklet yolu vardır (şekilde parkın sol üst köşesinden sağ alt köşesine uzanan köşegenin altındaki dik üçgen bölgede, kenarları park kenarlarına paralel ve bir köşesi köşegen üzerinde olan dikdörtgen oyun alanı gösterilmektedir). Bisiklet yolunun altındaki alanda dikdörtgen bir oyun alanı çitle çevrilecektir. Oyun alanının mümkün olan en büyük alana sahip olması için boyutları ne olmalıdır?

> [!example]- Çözüm (önce kendin dene)
> 1. Parkın yatay kenarını $800\text{ m}$, dikey kenarını $600\text{ m}$ alalım ve sol alt köşeyi orijin $(0, 0)$ seçelim (kenarların yeri değiştirilse de sonuç simetrik olarak aynı boyutları verir). Bisiklet yolu $(0, 600)$ ve $(800, 0)$ noktalarını birleştirdiğinden denklemi $\frac{x}{800} + \frac{y}{600} = 1$, yani $y = 600 - \frac{3}{4}x$ olur.
> 2. Oyun alanının boyutları $x$ ve $y$ olmak üzere ($0 \le x \le 800$), alan fonksiyonu $A(x) = xy = x\left(600 - \frac{3}{4}x\right) = 600x - \frac{3}{4}x^2$ biçimindedir.
> 3. Türevi alıp sıfıra eşitleyelim: $A'(x) = 600 - \frac{3}{2}x = 0 \implies \frac{3}{2}x = 600 \implies x = 400\text{ m}$.
> 4. $A''(x) = -\frac{3}{2} < 0$ olduğundan (ve uç noktalarda $A(0) = A(800) = 0$ olduğundan) $x = 400\text{ m}$ mutlak maksimum verir. Bu değer için $y = 600 - \frac{3}{4}(400) = 600 - 300 = 300\text{ m}$ bulunur.
> 5. Kaynaktaki cevapla aynı.
>
> **Cevap:** Oyun alanının boyutları $300\text{ m} \times 400\text{ m}$ olmalıdır.

---

### S28. Optimizasyon: Eğri Üzerindeki En Yakın Nokta
_Konu: Optimizasyon · Zorluk: Kolay_  
Yabancı · Çıkmış final · [Rutgers University · Math 135, Güz 2005 Final, Soru 12](https://ow3.math.rutgers.edu/courses/135/resources/f05finalasolns.pdf#page=6)

$y = \sqrt{x}$ grafiği üzerindeki hangi nokta $(3, 0)$ noktasına en yakındır?

> [!example]- Çözüm (önce kendin dene)
> 1. Grafik üzerindeki genel bir nokta $x \ge 0$ olmak üzere $P = (x, \sqrt{x})$ şeklindedir. Uzaklığı en aza indirmek için uzaklığın karesini en aza indirmek yeterlidir.
> 2. $P$ ile $(3, 0)$ arasındaki uzaklığın karesi $f(x) = (x - 3)^2 + (\sqrt{x})^2 = x^2 - 6x + 9 + x = x^2 - 5x + 9$ ($x \ge 0$) olur.
> 3. Türevi alıp kritik noktayı bulalım: $f'(x) = 2x - 5 = 0 \implies x = \frac{5}{2}$.
> 4. $0 \le x < \frac{5}{2}$ için $f'(x) < 0$ ve $x > \frac{5}{2}$ için $f'(x) > 0$ olduğundan birinci türev testine göre $x = \frac{5}{2}$ noktasında yerel minimum vardır; uç nokta $x = 0$'da $f(0) = 9 > 2{,}75 = f\left(\frac{5}{2}\right)$ olduğu için bu nokta mutlak minimumdur.
> 5. $x = \frac{5}{2}$ için $y = \sqrt{\frac{5}{2}}$ olduğundan aranan nokta $\left(\frac{5}{2}, \sqrt{\frac{5}{2}}\right)$'dir.
> 6. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\left(\frac{5}{2}, \sqrt{\frac{5}{2}}\right)$

---

### S29. Optimizasyon: Çarpımı Sabit Pozitif İki Sayı
_Konu: Optimizasyon · Zorluk: Kolay_  
Yabancı · Çıkmış final · [University of Kentucky · MA 113, Güz 2010 Final, Soru 7](https://www.ms.uky.edu/~MA113/exams/t4.f.10-sol.pdf#page=8)

$a$ ve $b$, çarpımları $8$ olan pozitif sayılar olsun. $a^2 + 2b$ ifadesinin alabileceği en küçük değeri bulunuz. Bu en küçük değerin hangi $a$ ve $b$ değerleri için elde edildiğini belirleyiniz (her zamanki gibi yanıtınızı gerekçelendiriniz).

> [!example]- Çözüm (önce kendin dene)
> 1. $a > 0$, $b > 0$ ve $ab = 8$ olduğundan $b = \frac{8}{a}$ yazabiliriz. Buna göre en aza indirmek istediğimiz ifade tek değişkene bağlı olarak $F(a) = a^2 + 2b = a^2 + \frac{16}{a}$ ($a > 0$) olur.
> 2. $a$'ya göre türev alıp sıfıra eşitleyelim: $F'(a) = 2a - \frac{16}{a^2} = 0 \implies 2a = \frac{16}{a^2} \implies a^3 = 8 \implies a = 2$.
> 3. İşaret tablosuna göre $0 < a < 2$ için $F'(a) < 0$ ($F$ azalan) ve $a > 2$ için $F'(a) > 0$ ($F$ artan) olduğundan $F(a)$'nın mutlak minimumu $a = 2$ noktasında elde edilir.
> 4. Bu durumda $b = \frac{8}{2} = 4$ ve en küçük değer $F(2) = 2^2 + \frac{16}{2} = 4 + 8 = 12$ olarak bulunur.
> 5. Kaynaktaki cevapla aynı.
>
> **Cevap:** En küçük değer $12$'dir; $a = 2$ ve $b = 4$ için elde edilir.

---

### S30. Koni içine çizilen en büyük hacimli silindir
_Konu: Optimizasyon, benzer üçgen · Zorluk: Orta_  
Türkiye · Çıkmış vize · [TOBB ETÜ · MAT 101 Matematik I, 2013 Güz 2. Ara Sınav (20 Kasım 2013), Soru 4](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_2.pdf#page=3)

Taban yarıçapı $3$ ve yüksekliği $15$ olan bir koni içerisine dairesel dik bir silindir çiziliyor. Böyle bir silindirin sahip olabileceği en büyük hacmi bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. **Değişkenler:** Silindirin yarıçapı $r$, yüksekliği $h$. Amaç $V=\pi r^2h$; iki değişken var, bir bağ gerekir.
> 2. **Bağ (benzer üçgen):** Silindirin üstünde kalan küçük koninin yarıçapı $r$, yüksekliği $15-h$'dir ve büyük koniye benzer:
> $$\frac{15-h}{r}=\frac{15}{3}=5\ \Longrightarrow\ h=15-5r.$$
> 3. **Tek değişken ve aralık:** $0\le r\le3$ için
> $$V(r)=\pi r^2(15-5r)=\pi(15r^2-5r^3).$$
> 4. **Kritik nokta:** $V'(r)=\pi(30r-15r^2)=15\pi r(2-r)=0\Rightarrow r=0$ veya $r=2$.
> 5. **Mutlak maksimum:** $V$ sürekli, aralık kapalı. $V(0)=0$, $V(3)=0$, $V(2)=\pi\cdot4\cdot5=20\pi$. En büyüğü $20\pi$.
> 6. **Kontrol:** Genel sonuç $r=\frac23R$, $h=\frac13H$'dir; burada $r=2$, $h=5$ ✓.
>
> **Tuzak:** Benzerliği $\frac hr=5$ diye kurmak. Benzer olan, silindirin **üstünde** kalan konidir; onun yüksekliği $15-h$'dir.
>
> **Cevap:** $r=2$, $h=5$ için $V_{\max}=20\pi$.

---

### S31. 150 cm tel: kare ve çember alanları toplamının minimumu
_Konu: Optimizasyon, uç nokta karşılaştırması · Zorluk: Orta_  
Türkiye · Çıkmış final · [TOBB ETÜ · MAT 101 Matematik I, 2014 Güz Final (8 Aralık 2014), Soru 2](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1415guz/final.pdf#page=2)

Uzunluğu $150$ cm olan bir tel iki parçaya ayrılıyor. Birinci parçadan bir kare, ikinci parçadan yarıçapı $r$ olan bir çember yapılıyor. Bu iki şeklin alanları toplamının minimum olması için parçaların uzunlukları ne olmalıdır? Türev yardımıyla bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. Kareye giden parça $x$ cm olsun, $0\le x\le150$. Karenin kenarı $\frac x4$. Çembere kalan $150-x=2\pi r$, yani $r=\frac{150-x}{2\pi}$.
> 2. **Toplam alan:**
> $$A(x)=\frac{x^2}{16}+\pi\left(\frac{150-x}{2\pi}\right)^2=\frac{x^2}{16}+\frac{(150-x)^2}{4\pi}.$$
> 3. **Türev:**
> $$A'(x)=\frac x8-\frac{150-x}{2\pi}=0\ \Longrightarrow\ \pi x=4(150-x)\ \Longrightarrow\ x=\frac{600}{\pi+4}\approx84{,}01.$$
> 4. $A''(x)=\frac18+\frac1{2\pi}>0$ (her $x$): $A$ yukarı konkavdır ve tek kritik nokta **mutlak minimumdur**. Uçları ayrıca denemeye gerek kalmaz.
> 5. Çembere kalan: $150-\dfrac{600}{\pi+4}=\dfrac{150\pi}{\pi+4}\approx65{,}99$ cm.
> 6. **Kontrol:** Minimumda karenin kenarı $\frac{150}{\pi+4}$, çemberin yarıçapı $\frac{75}{\pi+4}$. Yani kenar $=2r$ (çemberin çapı) ✓; bu tür sorunun bilinen sonucudur.
>
> **Tuzak:** Soru **maksimumu** isteseydi kritik nokta cevap olmazdı. Yukarı konkav fonksiyonun maksimumu uçtadır ($x=0$, telin tamamı çember). Ne istendiğini oku.
>
> **Cevap:** Kare için $\dfrac{600}{\pi+4}\approx84{,}0$ cm, çember için $\dfrac{150\pi}{\pi+4}\approx66{,}0$ cm.

---

### S32. $y=\dfrac{x^2-4}{x^2-1}$ fonksiyonunun tam grafik incelemesi
_Konu: Tam eğri çizimi, asimptotlar · Zorluk: Orta_  
Türkiye · Çıkmış vize · [TOBB ETÜ · MAT 101 Matematik I, 2013 Güz 2. Ara Sınav (20 Kasım 2013), Soru 5](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_2.pdf#page=4)

$y=\dfrac{x^2-4}{x^2-1}$ fonksiyonunun tanım kümesini, artan–azalan olduğu aralıkları, varsa asimptotlarını, maksimum/minimum noktalarını ve bükeyliğini inceleyerek grafiğini çizin.

> [!example]- Çözüm (önce kendin dene)
> 1. **Önce sadeleştir:** $y=\dfrac{(x^2-1)-3}{x^2-1}=1-\dfrac{3}{x^2-1}$. Türevler bu biçimde çok kısalır.
> 2. **Tanım, simetri, kesişim:** $D=\mathbb R\setminus\{-1,1\}$. $y(-x)=y(x)$, çift fonksiyon. $x$-kesişimleri $(\pm2,0)$, $y$-kesişimi $(0,4)$.
> 3. **Asimptotlar:** $x\to\pm\infty$ iken $y\to1$: yatay asimptot $y=1$. $x\to1^+$ iken $x^2-1\to0^+$, $y\to-\infty$; $x\to1^-$ iken $y\to+\infty$. Simetriden $x\to-1^-$: $-\infty$, $x\to-1^+$: $+\infty$. Düşey asimptotlar $x=\pm1$.
> 4. **Birinci türev:**
> $$y'=\frac{6x}{(x^2-1)^2}.$$
> Payda pozitif, işareti $x$ belirler: $(-\infty,-1)$ ve $(-1,0)$'da azalan, $(0,1)$ ve $(1,\infty)$'da artan. $x=0$'da **yerel minimum** $y(0)=4$.
> 5. **İkinci türev:**
> $$y''=\frac{6(x^2-1)^2-6x\cdot4x(x^2-1)}{(x^2-1)^4}=\frac{-6(3x^2+1)}{(x^2-1)^3}.$$
> $3x^2+1>0$ olduğundan işareti payda belirler: $|x|<1$'de $y''>0$ (yukarı bükey), $|x|>1$'de $y''<0$ (aşağı bükey).
> 6. **Büküm yok:** Konkavlık $x=\pm1$'de değişir ama bu noktalar tanım kümesinde değildir.
> 7. **Çizim:** Ortada, $x=\pm1$ arasında tabanı $(0,4)$ olan U biçimli kol. Dışarıda $x=\pm1$'de $-\infty$'dan başlayıp $(\pm2,0)$'dan geçerek $y=1$'e **alttan** yaklaşan iki kol ($1-\frac3{x^2-1}<1$).
>
> **Tuzak:** $y(0)=4$ yerel minimumdur ama mutlak değildir; dış kollar $-\infty$'a iner. Mutlak maksimum ve minimum yoktur.
>
> **Cevap:** DA: $x=\pm1$; YA: $y=1$; yerel min $(0,4)$; $(-1,1)$'de yukarı, $|x|>1$'de aşağı bükey; büküm noktası yok.

---

### S33. Verilen özelliklerden $f(x)=\dfrac{ax^3+b}{|x|^3+c}$ için $a,b,c$ bulma
_Konu: Grafik özelliklerinden parametre belirleme · Zorluk: Zor_  
Türkiye · Çıkmış vize · [Bilkent Üniversitesi · Math 101, 2021 Güz Midterm, Soru 5 (Sertöz derlemesi)](https://sertoz.bilkent.edu.tr/depo/BoxProblems.pdf#page=12)

$(-\infty,\infty)$'da iki kez türevlenebilen $f$ şu koşulları sağlıyor:

1. koşul: $f(-5)=0,\ f(-3)=A,\ f(0)=B,\ f(3)=C$ ve $2<A<C$.  
2. koşul: $\displaystyle\lim_{x\to-\infty}f(x)=-2,\ \lim_{x\to\infty}f(x)=2$.  
3. koşul: $x<0$ için $f'>0$; $x>0$ için $f'<0$.  
4. koşul: $f''(0)=0$; $x<-3$ ve $x>3$ için $f''>0$; $-3<x<0$ ve $0<x<3$ için $f''<0$.

a) $y=f(x)$ grafiğini kabaca çizin.  
b) $f(x)=\dfrac{ax^3+b}{|x|^3+c}$ bu koşulları sağlıyorsa $a,b,c$ kaçtır?

> [!example]- Çözüm (önce kendin dene)
> 1. **(a) Koşulları çevir:** $y=-2$ (solda) ve $y=2$ (sağda) yatay asimptot. $f$, $0$'a kadar artıp sonra azalır, dolayısıyla $x=0$'da mutlak maksimum $B$. $x=\pm3$'te konkavlık değişir: $(-3,A)$ ve $(3,C)$ büküm noktaları. $f''(0)=0$ olduğu hâlde $0$'da işaret değişmez (iki yanda da $-$), büküm yoktur.
> 2. **Çizim:** Soldan $y=-2$'den yukarı konkav yükselir, $(-5,0)$'dan geçer, $(-3,A)$'da bükülür, aşağı konkav olarak $(0,B)$ tepesine çıkar, iner, $(3,C)$'de bükülür ve $y=2$'ye üstten yaklaşır.
> 3. **(b) $a$:** $x\to\infty$ iken $f\to a$, buna göre $a=2$. ($x\to-\infty$'da $|x|^3=-x^3$ olur ve limit $-a=-2$ ✓.)
> 4. **$b$:** $f(-5)=0\Rightarrow-125a+b=0\Rightarrow b=250$.
> 5. **$c$ için büküm bilgisini kullan.** $x<0$'da $|x|^3=-x^3$:
> $$f=\frac{2x^3+250}{c-x^3},\qquad f'=\frac{6x^2(c-x^3)+3x^2(2x^3+250)}{(c-x^3)^2}=\frac{(6c+750)x^2}{(c-x^3)^2}.$$
> 6. Bir kez daha türev al ve ortak çarpanları topla:
> $$f''=(6c+750)\,\frac{2x(c-x^3)+6x^4}{(c-x^3)^3}=(6c+750)\,\frac{2x\,(c+2x^3)}{(c-x^3)^3}.$$
> 7. $f''$, $x=-3$'te işaret değiştirdiği ve orada sürekli olduğu için $f''(-3)=0$: $c+2(-27)=0\Rightarrow c=54$.
> 8. **Sağ tarafı doğrula:** $x>0$'da $f'=\dfrac{(6c-750)x^2}{(x^3+c)^2}$. $c=54$ için $6c-750=-426<0$ ✓. $f''$'nün sıfırı $c-2x^3=0\Rightarrow x=3$ ✓.
> 9. **Kalan koşul:** $A=f(-3)=\frac{196}{81}\approx2{,}42$ ve $C=f(3)=\frac{304}{81}\approx3{,}75$; $2<A<C$ ✓.
>
> **Tuzak:** $|x|^3$'ü iki yanda da $x^3$ almak. Sol limit $-2$ olmaz ve hesap çöker. Yalnız sağ taraftan gidilirse $c$ için ikinci dereceden denklem çıkar ($54$ veya $125$); $f'<0$ koşulu $c<125$ gerektirdiğinden $125$ elenir.
>
> **Cevap:** $a=2,\ b=250,\ c=54$.

---

### S34. $a+\dfrac{b}{x^2}+\dfrac{c}{x^5}$: asimptot, kök ve bükümden katsayı bulma
_Konu: Grafik özelliklerinden parametre belirleme · Zorluk: Zor_  
Türkiye · Çıkmış vize · [Bilkent Üniversitesi · Math 101, 2026 Güz Midterm 2, Soru 1 (Sertöz derlemesi)](https://sertoz.bilkent.edu.tr/depo/BoxProblems.pdf#page=26)

$(-\infty,0)\cup(0,\infty)$'da iki kez türevlenebilen $f$ şu koşulları sağlıyor ($A,B,C$ pozitif sabitler):

1. koşul: $f(-2)=0,\ f(A)=B,\ f(2)=C$.  
2. koşul: $\displaystyle\lim_{x\to\infty}f(x)=3,\ \lim_{x\to-\infty}f(x)=3$.  
3. koşul: $\displaystyle\lim_{x\to0^+}f(x)=\infty,\ \lim_{x\to0^-}f(x)=-\infty$.  
4. koşul: $x<0$ ve $0<x<A$ için $f'<0$; $x>A$ için $f'>0$.  
5. koşul: $x<0$ ve $x>2$ için $f''<0$; $0<x<2$ için $f''>0$.

a) $y=f(x)$ grafiğini kabaca çizin.  
b) $f(x)=a+\dfrac{b}{x^2}+\dfrac{c}{x^5}$ bu koşulları sağlıyorsa $a,b,c$ kaçtır?

> [!example]- Çözüm (önce kendin dene)
> 1. **(a)** $y=3$ iki yönde yatay asimptot, $x=0$ düşey asimptot. **Sol kol:** $y=3$'ün altından başlar, hep azalır ve aşağı konkavdır, $(-2,0)$'dan geçip $-\infty$'a iner. **Sağ kol:** $+\infty$'dan iner, $(A,B)$'de yerel minimum yapar, artarken $(2,C)$'de bükülür ve $y=3$'e alttan yaklaşır.
> 2. **(b) $a$:** $x\to\pm\infty$'da $\frac b{x^2},\frac c{x^5}\to0$, dolayısıyla $a=3$.
> 3. **Kök koşulu:** $f(-2)=3+\dfrac b4-\dfrac c{32}=0$. Her iki yanı $32$ ile çarp: $8b-c=-96$.
> 4. **Büküm koşulu:** $f'=-\dfrac{2b}{x^3}-\dfrac{5c}{x^6}$ ve $f''=\dfrac{6b}{x^4}+\dfrac{30c}{x^7}$. $f''$, $x=2$'de sürekli ve işaret değiştiriyor, dolayısıyla $f''(2)=0$:
> $$\frac{6b}{16}+\frac{30c}{128}=0\ \Longrightarrow\ 48b+30c=0\ \Longrightarrow\ b=-\frac58c.$$
> 5. Yerine koy: $-5c-c=-96\Rightarrow c=16$, $b=-10$.
> 6. **Diğer koşulları doğrula:** $f(x)=3-\dfrac{10}{x^2}+\dfrac{16}{x^5}$ için
> $$f'(x)=\frac{20}{x^3}-\frac{80}{x^6}=\frac{20(x^3-4)}{x^6}.$$
> $A=\sqrt[3]4\approx1{,}59$; $x<A$'da $f'<0$, $x>A$'da $f'>0$ ✓. $B=f(\sqrt[3]4)\approx0{,}62>0$ ve $C=f(2)=1>0$ ✓. $0$ yakınında $\frac{16}{x^5}$ baskındır: sağda $+\infty$, solda $-\infty$ ✓.
>
> **Tuzak:** $(-2)^5=-32$ işaretini kaçırmak. Ayrıca bulunan katsayıları kullanılmayan koşullarla (burada $A,B,C>0$ ve $f'$ işareti) denetlemeden bırakma.
>
> **Cevap:** $a=3,\ b=-10,\ c=16$.

---

### S35. $\frac{P(x)}{P'(x)}$ grafiğinin eğik asimptotundan $P$'yi bulma
_Konu: Eğik asimptot, kritik nokta ve kök sayısı · Zorluk: Zor_  
Türkiye · Çıkmış final · [Bilkent Üniversitesi · Math 101, 2025 Güz Final, Soru 4(a–d) (Sertöz derlemesi)](https://sertoz.bilkent.edu.tr/depo/BoxProblems.pdf#page=24)

Her şıkta, koşulu sağlayan **en küçük dereceli** bir $P(x)$ polinomu örneği verin; böyle bir polinom yoksa "yoktur" yazın.

a) $y=\frac12x+\frac34$ doğrusu $y=\dfrac{P(x)}{P'(x)}$ grafiğinin eğik asimptotudur.  
b) $y=\frac34x+\frac12$ doğrusu $y=\dfrac{P(x)}{P'(x)}$ grafiğinin eğik asimptotudur.  
c) $P$'nin tam iki kritik noktası vardır: $x=-2$ ve $x=1$.  
d) $P$'nin tam üç kritik noktası ve tam iki reel kökü vardır.

(Not: Sınavdaki e şıkkı genelleştirilmiş integral sorduğu için MAT1 kapsamı dışında kaldı, alınmadı.)

> [!example]- Çözüm (önce kendin dene)
> 1. **Eğim neyi söyler?** $P(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots$ olsun. $P'$ baş katsayısı $na_n$'dir, buna göre
> $$\lim_{x\to\infty}\frac{P(x)}{xP'(x)}=\frac{a_n}{na_n}=\frac1n.$$
> Demek ki eğim **her zaman** $\frac1n$ biçimindedir.
> 2. **(a)** $\frac1n=\frac12\Rightarrow n=2$. $P=x^2+px+q$ al ve böl:
> $$\frac{x^2+px+q}{2x+p}=\frac x2+\frac p4+\frac{q-p^2/4}{2x+p}.$$
> $\frac p4=\frac34\Rightarrow p=3$. $q$ asimptotu etkilemez; $q=0$ seç: $P(x)=x^2+3x$.
> 3. **(b)** $\frac1n=\frac34\Rightarrow n=\frac43$, tam sayı değil. Böyle bir polinom **yoktur**.
> 4. **(c)** $P'$ yalnız $-2$ ve $1$'de sıfırlanmalı; en küçük dereceli seçim $P'(x)=(x+2)(x-1)=x^2+x-2$. Buradan (türevi bu olan bir polinom)
> $$P(x)=\frac{x^3}3+\frac{x^2}2-2x.$$
> 5. **(d)** Üç kritik nokta $P'$'nin üç farklı kökü demektir; $P'$ en az $3$., $P$ en az $4$. derecedendir. $P'(x)=4x^3-4x=4x(x-1)(x+1)$ dersek $P(x)=x^4-2x^2+k$ olur. Yerel maksimum $P(0)=k$, yerel minimumlar $P(\pm1)=k-1$.
> 6. Tam iki kök için yerel maksimum bile eksenin altında kalmalı: $k<0$. $k=-1$ seç: $P(x)=x^4-2x^2-1$. ($u=x^2$ ile $u=1\pm\sqrt2$; yalnız $1+\sqrt2>0$, iki reel kök ✓.) Kaynağın örneği $x^4-x^2-1$ de aynı mantıkla doğrudur.
>
> **Tuzak:** (d)'de $k=1$ de iki kök verir ($x=\pm1$, çift katlı), ama $0<k<1$ dört, $k=0$ üç kök verir. "W biçimli grafiğin iki kökü vardır" diye ezberleme; yerel uç **değerlerine** bak.
>
> **Cevap:** (a) $x^2+3x$; (b) yoktur; (c) $\frac{x^3}3+\frac{x^2}2-2x$; (d) örneğin $x^4-2x^2-1$.

---

### S36. Yerel maksimumu $(0,0)$, yerel minimumu $(1,-1)$ olan kübik
_Konu: Ekstremumdan katsayı bulma, ikinci türev testi · Zorluk: Kolay_  
Türkiye · Çıkmış vize · [Okan Üniversitesi · MAT 113, 2014 Güz İkinci Arasınav (5 Aralık 2014), Soru 1](https://users.okan.edu.tr/sezgin.sezer/summer2016/mat113/113t2f2014_sols.pdf#page=1)

$f(x)=ax^3+bx^2+cx+d$ fonksiyonunun $(0,0)$'da yerel maksimumu ve $(1,-1)$'de yerel minimumu olacak şekilde $a,b,c,d$ sabitlerini belirleyin.

> [!example]- Çözüm (önce kendin dene)
> 1. Her ekstremum noktası **iki** bilgi verir: nokta grafiğin üstündedir ve (polinom türevlenebilir olduğu için) orada $f'=0$'dır. Dört bilinmeyene dört denklem.
> 2. $f(0)=0\Rightarrow d=0$; $f'(x)=3ax^2+2bx+c$, $f'(0)=0\Rightarrow c=0$.
> 3. $f(1)=-1\Rightarrow a+b=-1$; $f'(1)=0\Rightarrow3a+2b=0$.
> 4. $b=-\frac32a$ yaz: $a-\frac32a=-1\Rightarrow a=2$, $b=-3$. Yani $f(x)=2x^3-3x^2$.
> 5. **Doğrulama şart:** $f'=0$ yalnız adaydır; tür istenen gibi mi bakılmalı. $f''(x)=12x-6$: $f''(0)=-6<0$ (yerel maks ✓), $f''(1)=6>0$ (yerel min ✓).
>
> **Tuzak:** Son adımı atlamak. Denklemler maksimum ile minimumu ayırt etmez; türlerin yer değiştirmediğini ikinci türev testi gösterir.
>
> **Cevap:** $a=2,\ b=-3,\ c=0,\ d=0$.

---

### S37. $\frac xa+\frac yb=1$ doğrusunun orijine en yakın noktası
_Konu: Parametreli optimizasyon, uzaklığın karesi · Zorluk: Orta_  
Türkiye · Çıkmış vize · [Okan Üniversitesi · MAT 113, 2019 Yaz İkinci Arasınav (16 Temmuz 2019), Soru 2(a)](https://users.okan.edu.tr/sezgin.sezer/Fall2019/Mat113f19/pastexams/113t2u19.pdf#page=2)

$\dfrac xa+\dfrac yb=1$ doğrusu üzerindeki orijine en yakın noktayı optimizasyon problemi olarak bulun ($a,b\ne0$).

> [!example]- Çözüm (önce kendin dene)
> 1. Doğru üzerindeki nokta: $y=b-\frac bax$. Uzaklık $d=\sqrt{x^2+y^2}$.
> 2. **Köktan kurtul:** $\sqrt{\cdot}$ kesin artan olduğundan $d$ ile $D=d^2$ aynı $x$'te minimum olur:
> $$D(x)=x^2+\left(b-\frac bax\right)^2,\qquad x\in\mathbb R.$$
> 3. **Türev** ($a,b$ sabit!):
> $$D'(x)=2x-\frac{2b}{a}\left(b-\frac bax\right)=0\ \Longrightarrow\ x\left(1+\frac{b^2}{a^2}\right)=\frac{b^2}{a}\ \Longrightarrow\ x=\frac{ab^2}{a^2+b^2}.$$
> 4. $y=b-\dfrac ba\cdot\dfrac{ab^2}{a^2+b^2}=\dfrac{b(a^2+b^2)-b^3}{a^2+b^2}=\dfrac{a^2b}{a^2+b^2}$.
> 5. $D''(x)=2+\dfrac{2b^2}{a^2}>0$ (her $x$): tek kritik nokta mutlak minimumdur.
> 6. **Geometrik kontrol:** Bulunan noktanın orijine bağlantı eğimi $\frac yx=\frac ab$; doğrunun eğimi $-\frac ba$. Çarpımları $-1$, yani dikme ayağı ✓. En kısa uzaklık $\dfrac{|ab|}{\sqrt{a^2+b^2}}$.
>
> **Tuzak:** $a$ ve $b$'yi değişken sanıp onlara göre de türev almak. Tek değişken $x$'tir.
>
> **Cevap:** $\left(\dfrac{ab^2}{a^2+b^2},\ \dfrac{a^2b}{a^2+b^2}\right)$.

---

### S38. $y=27-x^2$ parabolü altında tepesi orijinde ikizkenar üçgen
_Konu: Optimizasyon, alan · Zorluk: Kolay_  
Türkiye · Çıkmış vize · [Okan Üniversitesi · MAT 113, 2014 Güz İkinci Arasınav (5 Aralık 2014), Soru 3](https://users.okan.edu.tr/sezgin.sezer/summer2016/mat113/113t2f2014_sols.pdf#page=3)

Bir ikizkenar üçgenin tepesi orijinde, tabanı $x$-eksenine paralel ve taban köşeleri $x$-ekseninin üstünde, $y=27-x^2$ eğrisi üzerindedir. Bu üçgenin alanı en çok kaç olabilir?

> [!example]- Çözüm (önce kendin dene)
> 1. Sağ taban köşesi $(x,27-x^2)$ olsun. Simetriden taban uzunluğu $2x$, yükseklik $27-x^2$.
> 2. Köşeler eksenin üstünde olmalı: $0<x<3\sqrt3$.
> 3. **Alan:**
> $$A(x)=\tfrac12(2x)(27-x^2)=27x-x^3.$$
> 4. $A'(x)=27-3x^2=0\Rightarrow x=3$ ($x=-3$ aralık dışı).
> 5. $A''(x)=-6x<0$ (aralığın tamamında): tek kritik nokta mutlak maksimumdur. $A(3)=81-27=54$.
> 6. Uçlarda $A\to0$ olması da sonucu destekler.
>
> **Tuzak:** Tabanı $x$ almak; taban $2x$'tir. Bu hata alanı yarıya indirir.
>
> **Cevap:** En büyük alan $54$ birimkare (taban $6$, yükseklik $18$).

---

### S39. Kenar boşluklu posterde en büyük baskı alanı
_Konu: Açık aralıkta optimizasyon · Zorluk: Orta_  
Türkiye · Çıkmış final · [Marmara Üniversitesi · Calculus I, 2019 Güz Final (9 Ocak 2020), Soru 2](https://taylansengul.github.io/home/files/calc1%2019%20final.pdf#page=1)

Toplam alanı $200$ inç² olan bir poster tasarlanacak. Yanlarda $1$'er inç, üstte $2$ inç ve altta $1{,}5$ inç boşluk bırakılacak. Boşluklar dışında kalan alanın en büyük olması için posterin genişliği kaç inç olmalıdır? Sonucunuzu gerekçelendirin.

> [!example]- Çözüm (önce kendin dene)
> 1. Genişlik $w$, yükseklik $h$; $wh=200\Rightarrow h=\frac{200}w$. Baskı alanının boyutları $w-2$ ve $h-3{,}5$'tir.
> 2. **Aralık:** $w>2$ ve $h>3{,}5\Rightarrow w<\frac{200}{3{,}5}=\frac{400}7$. Yani $2<w<\frac{400}7$.
> 3. **Amaç fonksiyonu:**
> $$A(w)=(w-2)\left(\frac{200}w-3{,}5\right)=207-3{,}5w-\frac{400}w.$$
> 4. **Türev:** $A'(w)=-3{,}5+\dfrac{400}{w^2}=0\Rightarrow w^2=\dfrac{400}{3{,}5}=\dfrac{800}7$, $w=\sqrt{\dfrac{800}7}\approx10{,}69$. Aralığın içinde ✓.
> 5. **Neden mutlak maksimum?** Aralık açık olduğu için uç değer karşılaştırması yapılamaz. İşarete bakılır: $w$ bu değerden küçükken $A'>0$, büyükken $A'<0$. $A$ önce artıp sonra azaldığından tek kritik nokta mutlak maksimumdur. ($A''=-\frac{800}{w^3}<0$ da aynı sonucu verir.)
> 6. Yükseklik $h=\frac{200}w\approx18{,}71$ inç.
>
> **Tuzak:** Yan boşlukları bir kez çıkarmak ($w-1$). Boşluk iki yandadır: $w-2$; dikeyde $2+1{,}5=3{,}5$.
>
> **Cevap:** $w=\sqrt{800/7}\approx10{,}69$ inç.

---

### S40. Dikdörtgenin tabanındaki noktadan görülen en büyük açı
_Konu: Ters trigonometrik fonksiyonla optimizasyon · Zorluk: Zor_  
Yabancı · Çıkmış vize · [University of Toronto · MAT186H1F Calculus I, 2014 Güz Term Test 2, Soru 8](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov14.pdf#page=9)

Genişliği $4$, yüksekliği $3$ olan bir dikdörtgenin alt kenarı üzerinde, sol alt köşeden $x$ uzaklıkta bir nokta alınıyor. Bu noktadan üst iki köşeye çizilen doğru parçaları arasındaki açı $\theta$ olsun. $\theta$'yı en büyük yapan $x$ değerini bulun ve çözümünüzü açıklayın.

(Not: Kaynakta soru şekille verilmiş; şekil burada sözle anlatıldı.)

> [!example]- Çözüm (önce kendin dene)
> 1. **Açıyı parçala:** Noktanın solundaki eğik parçanın tabanla yaptığı açı $\alpha$, sağındakinin $\beta$ olsun. $\alpha+\theta+\beta=\pi$ olduğundan $\theta$'yı büyütmek $\alpha+\beta$'yı küçültmektir.
> 2. Dik üçgenlerden $\tan\alpha=\frac3x$, $\tan\beta=\frac3{4-x}$. $0<x<4$ için
> $$\theta(x)=\pi-\arctan\frac3x-\arctan\frac3{4-x}.$$
> 3. **Türev** ($\left(\arctan\frac3x\right)'=\frac{1}{1+9/x^2}\cdot\left(-\frac3{x^2}\right)=-\frac{3}{x^2+9}$):
> $$\theta'(x)=\frac{3}{x^2+9}-\frac{3}{(4-x)^2+9}.$$
> 4. $\theta'=0\iff x^2=(4-x)^2\iff x=2$.
> 5. **İşaret:** $x<2$ iken $x^2<(4-x)^2$, ilk kesir büyüktür, $\theta'>0$; $x>2$'de $\theta'<0$. Tek kritik nokta, artandan azalana geçiş: **mutlak maksimum**.
> 6. En büyük açı: $\theta(2)=\pi-2\arctan\frac32\approx1{,}176$ rad ($\approx67{,}4^\circ$). Uçlarda $\theta\to\frac\pi2-\arctan\frac34\approx0{,}927$ rad, daha küçük ✓.
>
> **Tuzak:** "Simetriden orta nokta" demek doğru **adayı** verir ama maksimum olduğunu kanıtlamaz; simetri noktası minimum da olabilirdi. İşaret incelemesi gerekir. Ayrıca $\arctan\frac3x$'in türevinde iç türev $-\frac3{x^2}$'yi unutma.
>
> **Cevap:** $x=2$.

---

### S41. $f(x)=\dfrac{30\ln x}{x^2}$ grafiği
_Konu: Logaritmalı eğri çizimi · Zorluk: Orta_  
Yabancı · Çıkmış vize · [University of Toronto · MAT186H1F Calculus I, 2014 Güz Term Test 2, Soru 2](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov14.pdf#page=3)

$f(x)=\dfrac{30\ln x}{x^2}$ için $f$'nin arttığı/azaldığı aralıkları, konkavlığını ve $\displaystyle\lim_{x\to\infty}f(x)$ limitini bulun. Kritik noktayı, büküm noktasını ve asimptotları işaretleyerek grafiği çizin.

> [!example]- Çözüm (önce kendin dene)
> 1. **Tanım:** $x>0$. $x$-kesişimi $\ln x=0\Rightarrow(1,0)$.
> 2. **Birinci türev** (bölüm kuralı, $x$ sadeleşir):
> $$f'(x)=30\cdot\frac{\frac1x x^2-2x\ln x}{x^4}=\frac{30(1-2\ln x)}{x^3}.$$
> $x^3>0$; işareti $1-2\ln x$ belirler. $\ln x<\frac12$, yani $0<x<\sqrt e$'de artan; $x>\sqrt e$'de azalan.
> 3. **Maksimum:** $f(\sqrt e)=\dfrac{30\cdot\frac12}{e}=\dfrac{15}e\approx5{,}52$ (mutlak maksimum).
> 4. **İkinci türev:**
> $$f''(x)=30\cdot\frac{-\frac2x x^3-3x^2(1-2\ln x)}{x^6}=\frac{30(6\ln x-5)}{x^4}.$$
> $0<x<e^{5/6}$'da aşağı, $x>e^{5/6}$'da yukarı konkav. **Büküm:** $\left(e^{5/6},\dfrac{30\cdot\frac56}{e^{5/3}}\right)=\left(e^{5/6},\dfrac{25}{e^{5/3}}\right)\approx(2{,}30;\ 4{,}72)$.
> 5. **Asimptotlar:** $x\to\infty$'da L'Hôpital: $\dfrac{30/x}{2x}=\dfrac{15}{x^2}\to0$, yatay asimptot $y=0$. $x\to0^+$'da $\ln x\to-\infty$ ve $\frac1{x^2}\to\infty$, çarpım $-\infty$; düşey asimptot $x=0$.
> 6. **Çizim:** $-\infty$'dan yükselir, $(1,0)$'ı keser, $(\sqrt e,\frac{15}e)$'de tepe yapar, $e^{5/6}$'da bükülür, $y=0$'a üstten yaklaşır.
>
> **Tuzak:** $x\to0^+$ limitinde L'Hôpital kullanmak. Biçim $\frac{-\infty}{0^+}$'dır, belirsiz değildir; sonuç doğrudan $-\infty$'dur.
>
> **Cevap:** $(0,\sqrt e)$'de artan, $(\sqrt e,\infty)$'da azalan; maks $(\sqrt e,\frac{15}e)$; büküm $(e^{5/6},\frac{25}{e^{5/3}})$; $\lim_{x\to\infty}f=0$; asimptotlar $x=0$, $y=0$.

---

### S42. $f(x)=\sqrt[3]{x^3+9x^2}-x$: sivri uç, düşey teğet ve yatay asimptot
_Konu: Türevsiz kritik noktalar, tam eğri çizimi · Zorluk: Zor_  
Yabancı · Çıkmış vize · [University of Toronto · MAT186H1F Calculus I, 2019 Güz Term Test 2, Soru 2](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov19.pdf#page=3)

$f(x)=(x^3+9x^2)^{1/3}-x$ için şunlar veriliyor:
$$f'(x)=\frac{x+6}{x^{1/3}(x+9)^{2/3}}-1,\qquad f''(x)=\frac{-18}{x^{4/3}(x+9)^{5/3}}.$$

a) $f'(-8)=0$ olduğunu gösterin. $x=-8$'in $f'(x)=0$'ın tek çözümü olduğu bilindiğine göre bütün kritik noktaları bulun.  
b) $f'$ ve $f''$ işaret tablolarını yapın; büküm noktalarını bulun.  
c) $\displaystyle\lim_{x\to\pm\infty}f(x)$ limitlerini bulun.  
d) $f$'nin mutlak maksimum ve minimum değerleri nedir?

> [!example]- Çözüm (önce kendin dene)
> 1. **(a)** $f'(-8)=\dfrac{-2}{(-8)^{1/3}\cdot1^{2/3}}-1=\dfrac{-2}{-2}-1=0$ ✓. $f'$, $x=0$ ve $x=-9$'da tanımsızdır ama $f$ bu noktalarda tanımlıdır; ikisi de **kritiktir**. Değerler:
> $$f(-9)=0+9=9,\qquad f(-8)=\sqrt[3]{64}+8=12,\qquad f(0)=0.$$
> 2. **(b) $f'$ işareti:** Test noktalarıyla $(-\infty,-9)$: $+$; $(-9,-8)$: $+$; $(-8,0)$: $-$; $(0,\infty)$: $+$. ($0^+$'da kesir $+\infty$, $0^-$'de $-\infty$'dur.)
> 3. **$f''$ işareti:** $x^{4/3}\ge0$; işareti $-(x+9)^{5/3}$ belirler. $x<-9$: $+$; $(-9,0)$ ve $(0,\infty)$: $-$.
> 4. **Noktaların türü:** $x=-9$: $f'$ işaret değiştirmez, $f''$ değiştirir; $(-9,9)$ düşey teğetli **büküm**. $x=-8$: $+\to-$, yerel maks. $x=0$: $-\to+$ ve $f'\to\mp\infty$, **sivri uçlu** yerel min. $x=0$'da $f''$ işaret değiştirmez, büküm değildir.
> 5. **(c)** $x\ne0$ için $f(x)=x\left[\left(1+\frac9x\right)^{1/3}-1\right]$, biçim $\infty\cdot0$. $s=\frac1x\to0$ koy:
> $$\lim_{s\to0}\frac{(1+9s)^{1/3}-1}{s}=\lim_{s\to0}\frac{\frac13(1+9s)^{-2/3}\cdot9}{1}=3.$$
> $s\to0^+$ ve $s\to0^-$ aynı sonucu verir; $y=3$ iki yönde yatay asimptottur.
> 6. **(d)** $f$ soldan $3$'ten başlayıp $12$'ye çıkar, $0$'a iner, tekrar $3$'e yükselir. Mutlak maksimum $f(-8)=12$, mutlak minimum $f(0)=0$.
>
> **Tuzak:** Yalnız $f'=0$'a bakıp $x=-9$ ve $x=0$'ı kaçırmak; mutlak minimum tam da türevin olmadığı $x=0$'dadır. $\lim f=0$ sanmak da yaygındır: $\sqrt[3]{x^3+9x^2}\approx x$ demek farkı yok saymaktır.
>
> **Cevap:** Kritik $x=-9,-8,0$; tek büküm $(-9,9)$; iki limit de $3$; mutlak maks $12$, mutlak min $0$.

---

### S43. İçine sığan en büyük dikdörtgenin alanı 18 olan yarım daire
_Konu: Parametreli (ters) optimizasyon · Zorluk: Zor_  
Yabancı · Çıkmış vize · [University of Toronto · MAT186H1F Calculus I, 2019 Güz Term Test 2, Soru 7](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov19.pdf#page=9)

Bir yarım dairenin içine, bir kenarı çap üzerinde olan dikdörtgenler çiziliyor. Bu dikdörtgenlerin **en büyüğünün** alanı $18$ olacak şekilde yarım dairenin $r$ yarıçapını belirleyin. Maksimumun gerçekten $18$ olduğunu gerekçelendirin.

(Not: Sınavın soru ortalaması 3,5/10 olarak verilmiş; testin en zorlanılan sorusu.)

> [!example]- Çözüm (önce kendin dene)
> 1. **Soruyu ters çevir:** $r$ sabit bir parametre. Önce maksimum alanı $r$ cinsinden bul, sonra $18$'e eşitle.
> 2. Merkez orijinde, sağ üst köşe $(x,y)$, $y=\sqrt{r^2-x^2}$. Taban $2x$:
> $$A(x)=2x\sqrt{r^2-x^2},\qquad0\le x\le r.$$
> 3. **Kareyle kolaylaştır:** $A\ge0$ olduğundan $A$ ile $A^2$ aynı yerde maksimumdur.
> $$Q(x)=A^2=4x^2(r^2-x^2)=4r^2x^2-4x^4,\qquad Q'(x)=8r^2x-16x^3=8x(r^2-2x^2).$$
> 4. $(0,r)$ içindeki tek kritik nokta $x=\frac r{\sqrt2}$. Uçlarda $Q(0)=Q(r)=0$, içeride $Q>0$; kapalı aralıkta sürekli olduğundan mutlak maksimum buradadır.
> 5. **Maksimum alan:**
> $$A_{\max}=2\cdot\frac r{\sqrt2}\cdot\sqrt{r^2-\frac{r^2}2}=2\cdot\frac r{\sqrt2}\cdot\frac r{\sqrt2}=r^2.$$
> 6. $r^2=18\Rightarrow r=3\sqrt2$. Dikdörtgenin boyutları $2x=6$ ve $y=3$; alan $18$ ✓.
>
> **Tuzak:** $18$'i en başta yerine koyup $2x\sqrt{r^2-x^2}=18$ denkleminden $r$'yi türevlemek. Bu, "alanı $18$ olan bir dikdörtgen" der; "**en büyüğü** $18$" demez. Türev $x$'e göre alınır, $r$ sabittir.
>
> **Cevap:** $r=3\sqrt2$.

---

### S44. $f'(x)=(x-4)^3(x+2)^{2/3}$ verilen $f$ için ekstremum ve büküm
_Konu: Türev bilgisinden ekstremum ve büküm · Zorluk: Orta_  
Yabancı · Çıkmış vize · [University of Michigan · Math 115, 2015 Güz Exam 2 (17 Kasım 2015), Soru 2](https://dhsp.math.lsa.umich.edu/exams/115/f15e2.pdf#page=3)

Tüm reel sayılarda tanımlı $f$ için
$$f'(x)=(x-4)^3(x+2)^{2/3},\qquad f''(x)=\frac{(11x+10)(x-4)^2}{3(x+2)^{1/3}}$$
veriliyor.

a) $f$'nin bütün kritik noktalarını ve yerel ekstremumlarının $x$ değerlerini bulun.  
b) $f$'nin bütün büküm noktalarının $x$ değerlerini bulun.

Yanıtlarınızı gerekçelendirin.

> [!example]- Çözüm (önce kendin dene)
> 1. **(a)** $f'$ her yerde tanımlı; $f'=0\iff x=4$ veya $x=-2$. İki kritik nokta vardır.
> 2. **İşaret:** $(x+2)^{2/3}\ge0$ (bir karenin küp kökü), işareti $(x-4)^3$ belirler:
> $$x<-2:\ -,\qquad -2<x<4:\ -,\qquad x>4:\ +.$$
> 3. $x=-2$'de işaret değişmez: ekstremum **yok**. $x=4$'te $-\to+$: **yerel minimum**. Yerel maksimum yoktur.
> 4. **(b) Adaylar:** $f''=0\iff x=-\frac{10}{11}$ veya $x=4$; $f''$ tanımsız: $x=-2$. $f$ üçünde de süreklidir.
> 5. **İşaret tablosu** ($(x-4)^2\ge0$; işaret $\frac{11x+10}{(x+2)^{1/3}}$'ten gelir):
> $$x<-2:\ \tfrac{-}{-}=+,\qquad -2<x<-\tfrac{10}{11}:\ \tfrac{-}{+}=-,\qquad x>-\tfrac{10}{11}:\ +\ (x=4\text{'ün iki yanında da}).$$
> 6. $x=-2$ ve $x=-\frac{10}{11}$'de işaret değişir: ikisi de **büküm**. $x=4$'te değişmez: büküm değil (zaten yerel minimum).
>
> **Tuzak:** $f''(-2)$ tanımsız diye $-2$'yi atlamak. $f$ orada tanımlı ve süreklidir, konkavlık değişir. Tersi de var: $f''(4)=0$ büküm garantisi değildir.
>
> **Cevap:** (a) Kritik $x=-2,4$; yerel min $x=4$; yerel maks yok. (b) Büküm $x=-2$ ve $x=-\dfrac{10}{11}$.

---

### S45. $x+y^2=4$ kısıtı altında $x+6y$'nin en büyük değeri
_Konu: Kısıtlı optimizasyon, uç noktada maksimum · Zorluk: Orta_  
Yabancı · Örnek sınav · [UC Berkeley · Math 1A (Prof. Paulin), Midterm 2 Practice 2, Soru 5](https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice2%29sol.pdf#page=7)

$x$ ve $y$ negatif olmayan reel sayılar ve $x+y^2=4$ olmak üzere $x+6y$ ifadesinin alabileceği en büyük değer nedir?

> [!example]- Çözüm (önce kendin dene)
> 1. **Hangi değişkeni yok etmeli?** $x=4-y^2$ kök içermez, onu seç:
> $$g(y)=4-y^2+6y.$$
> 2. **Aralık** (en kritik adım): $y\ge0$ ve $x=4-y^2\ge0\Rightarrow0\le y\le2$.
> 3. $g'(y)=6-2y=0\Rightarrow y=3$. Bu nokta $[0,2]$ **dışındadır**; aralıkta kritik nokta yoktur.
> 4. $[0,2]$'de $g'(y)\ge2>0$, $g$ artandır. Maksimum sağ uçta:
> $$g(0)=4,\qquad g(2)=4-4+12=12.$$
> 5. $y=2\Rightarrow x=0$; kısıt sağlanır ✓.
>
> **Tuzak:** $y=3$'ü kabul edip $g(3)=13$ yazmak. O zaman $x=4-9=-5<0$ olur ve koşul bozulur. Aralığı yazmadan türev alma.
>
> **Cevap:** En büyük değer $12$; $(x,y)=(0,2)$'de alınır.

---

## Kaynak listesi

- [University of Toronto · MAT186H1F, 2017 Güz Term Test 2 (çözümlü)](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov17.pdf)
- [Marmara Üniversitesi · Calculus I, 2019 Güz Midterm Exam 2 (çözümlü)](https://taylansengul.github.io/home/files/calc1%2019%20exam2.pdf)
- [UC Berkeley · Math 1A, Final Practice 2 (Paulin)](https://math.berkeley.edu/~apaulin/1AFinal%28Practice2%29.pdf)
- [Okan Üniversitesi · MAT 113, 2019 Güz İkinci Arasınav (çözümlü)](https://users.okan.edu.tr/sezgin.sezer/Fall2019/Mat113f19/pastexams/113t2f19.pdf)
- [University of Michigan · Math 115, 2016 Güz Exam 2, Problem 7 (çözümlü)](https://dhsp.math.lsa.umich.edu/exams/115exam2/f16/s7.pdf)
- [UCLA · Math 31A, Practice Final](https://www.math.ucla.edu/~mjandr/Math31A/finalprac.pdf)
- [UC Berkeley · Math 1A (Prof. Paulin) · Midterm 2 Practice 3 (çözümlü)](https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice3%29sol.pdf)
- [University of Toronto · Math 157 (Analysis I), 2001 Güz Exam 2 (çözümsüz)](https://www.math.utoronto.ca/drorbn/classes/0203/157AnalysisI/TermExam2/LastYear.pdf)
- [University of Toronto · Math 157 (Analysis I), 2002 Şubat Exam 3 (çözümsüz)](https://www.math.utoronto.ca/drorbn/classes/0203/157AnalysisI/TermExam3/LastYear.pdf)
- [UC Berkeley · Math 1A (Prof. Weinstein), 2000 Güz Midterm 2](https://tbp.studentorg.berkeley.edu/exams/1905/download)
- [UBC · Math 100, 2023 Güz (2023WT1) Final C](https://www.math.ubc.ca/sites/default/files/documents/Ugrad/PastExams/math100_180/100C_2023WT1.pdf)
- [UC Berkeley · Math 1A (Prof. Paulin) · Midterm 2 Practice 1 (çözümlü)](https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice1%29sol.pdf)
- [UT Austin · Albert A. Bennett Calculus Prize Exam, Mayıs 2017 (cevaplı)](https://www.ma.utexas.edu/users/rusin/Bennett/Ben-Spr17-ans.pdf)
- [University of Michigan · Math 115, 2017 Güz Final, Soru 10 (çözümlü)](https://dhsp.math.lsa.umich.edu/exams/115exam3/f17/s10.pdf)
- [Okan Üniversitesi · MAT 113, 2017 Güz Final (çözümlü)](https://users.okan.edu.tr/sezgin.sezer/Fall2017/Mat113/pastexams/113fxf17.pdf)
- [İstanbul Okan Üniv. · MAT 113, 2018 Bütünleme](https://users.okan.edu.tr/sezgin.sezer/Fall2018/Mat113/pastexams/113buts18.pdf)
- [McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final](https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf)
- [University of Georgia · MATH 2250, 2019 Bahar Final](https://math.uga.edu/sites/default/files/inline-files/final_S19_solutions.pdf)
- [McGill University · 201-NYA-05, Kış 2016 Final](https://www.math.mcgill.ca/rags/jacarc/exam16/NYA-Winter2016-short.pdf)
- [Rutgers University · Math 135, Güz 2005 Final](https://ow3.math.rutgers.edu/courses/135/resources/f05finalasolns.pdf)
- [University of Kentucky · MA 113, Güz 2010 Final](https://www.ms.uky.edu/~MA113/exams/t4.f.10-sol.pdf)
- [TOBB ETÜ · MAT 101 Matematik I, 2013 Güz 2. Ara Sınav (20 Kasım 2013)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_2.pdf)
- [TOBB ETÜ · MAT 101 Matematik I, 2014 Güz Final (8 Aralık 2014)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1415guz/final.pdf)
- [Bilkent Üniversitesi · Math 101 sınav soruları derlemesi, 2017–2026 (Sertöz, çözümlü)](https://sertoz.bilkent.edu.tr/depo/BoxProblems.pdf)
- [Okan Üniversitesi · MAT 113, 2014 Güz İkinci Arasınav (5 Aralık 2014)](https://users.okan.edu.tr/sezgin.sezer/summer2016/mat113/113t2f2014_sols.pdf)
- [Okan Üniversitesi · MAT 113, 2019 Yaz İkinci Arasınav (16 Temmuz 2019)](https://users.okan.edu.tr/sezgin.sezer/Fall2019/Mat113f19/pastexams/113t2u19.pdf)
- [Marmara Üniversitesi · Calculus I, 2019 Güz Final (9 Ocak 2020)](https://taylansengul.github.io/home/files/calc1%2019%20final.pdf)
- [University of Toronto · MAT186H1F Calculus I, 2014 Güz Term Test 2](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov14.pdf)
- [University of Toronto · MAT186H1F Calculus I, 2019 Güz Term Test 2](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov19.pdf)
- [University of Michigan · Math 115, 2015 Güz Exam 2 (17 Kasım 2015)](https://dhsp.math.lsa.umich.edu/exams/115/f15e2.pdf)
- [UC Berkeley · Math 1A (Prof. Paulin), Midterm 2 Practice 2](https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice2%29sol.pdf)
