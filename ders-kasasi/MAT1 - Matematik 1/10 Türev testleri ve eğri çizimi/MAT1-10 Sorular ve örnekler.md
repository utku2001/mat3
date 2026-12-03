---
ders: MAT1
modul: "[[MAT1-10 Türev testleri ve eğri çizimi]]"
tags: [mat1, sorular]
---
# Türev testleri ve eğri çizimi · Sorular ve örnekler

> Modül: [[MAT1-10 Türev testleri ve eğri çizimi]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (11)
### S1. Birinci türev işaret tablosu ve çift katlı kökte işaret korunması
_Sınava hazırlık seçkisi · 13–15. hafta · Türev testleri, asimptotlar ve eğri çizimi · 63_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 63](https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph)

$f(x)=3x^4-8x^3+6x^2$ fonksiyonunun birinci türev işaret tablosunu kur, artan–azalan aralıklarını belirle ve yerel ekstremumlarını sınıflandır.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Önce $f'(x)$ türevini alıp tamamen çarpanlarına ayır.
> 2. $$f'(x)=12x^3-24x^2+12x=12x(x^2-2x+1)=12x(x-1)^2$$
> 3. Kritik sayılar $x=0$ (tek katlı) ve $x=1$ (çift katlı) noktalarıdır. $(x-1)^2\ge 0$ olduğundan $x=1$ çevresinde $f'$ işaret değiştirmez.
> 4. İşaret tablosu: $x<0$ için $f'(x)<0$; $0<x<1$ için $f'(x)>0$; $x>1$ için $f'(x)>0$.
> 5. $f$ polinom olup $x=1$’de sürekli olduğundan $(0,1)$ ve $(1,\infty)$ artan aralıkları birleşerek $[0,\infty)$ boyunca kesin artanlık verir. $(-\infty,0]$ üzerinde kesin azalandır.
> 6. Birinci türev testiyle $x=0$’da işaret $-$’den $+$’ya döndüğünden $(0,f(0))=(0,0)$ yerel (hatta mutlak) minimumdur. $x=1$’de işaret değişmediği için $(1,f(1))=(1,1)$ yerel ekstremum değildir.
> 
> **Cevap:** Azalan: $(-\infty,0]$; artan: $[0,\infty)$; yerel minimum $(0,0)$; $(1,1)$ noktasında ekstremum yoktur.

---

### S2. Konkavlık aralıkları ve gerçek büküm noktası koşulu
_Sınava hazırlık seçkisi · 13–15. hafta · Türev testleri, asimptotlar ve eğri çizimi · 64_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 64](https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph)

$f(x)=x^4-4x^3+10$ ve $g(x)=x^4$ fonksiyonlarının konkavlık aralıklarını ve büküm noktalarını bul; $g''(0)=0$ olduğu hâlde $(0,0)$ noktasının neden büküm noktası olmadığını açıkla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $f$ için birinci ve ikinci türevleri hesaplayıp çarpanlarına ayır.
> 2. $$f'(x)=4x^3-12x^2,\qquad f''(x)=12x^2-24x=12x(x-2)$$
> 3. $f''(x)=0$ denkleminin kökleri $x=0$ ve $x=2$’dir (ikisi de tek katlı). İşaret tablosuna göre $(-\infty,0)$ ve $(2,\infty)$ aralıklarında $f''>0$ (yukarı konkav), $(0,2)$ aralığında $f''<0$ (aşağı konkav) olur.
> 4. Her iki kökte de konkavlık yönü değiştiği için büküm noktaları $(0,f(0))=(0,10)$ ve $(2,f(2))=(2,16-32+10)=(2,-6)$ noktalarıdır.
> 5. $g(x)=x^4$ için $g''(x)=12x^2$ bulunur. $g''(0)=0$ çift katlı köktür; hem $x<0$ hem $x>0$ tarafında $g''(x)>0$ (yukarı konkav) kalır.
> 6. Büküm noktası için yalnızca $g''(c)=0$ yetmez, konkavlığın işaret değiştirmesi gerekir. Bu yüzden $(0,0)$, $g$ için büküm noktası değil yerel minimumdur.
> 
> **Cevap:** $f$ yukarı konkav $(-\infty,0)\cup(2,\infty)$, aşağı konkav $(0,2)$, büküm noktaları $(0,10)$ ve $(2,-6)$; $g$ her iki yanda yukarı konkav olup büküm noktası yoktur.

---

### S3. İkinci türev testi ve f″(c) = 0 kararsızlığında birinci türeve dönüş
_Sınava hazırlık seçkisi · 13–15. hafta · Türev testleri, asimptotlar ve eğri çizimi · 65_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 65](https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph)

$f(x)=x^5-5x^4$ fonksiyonunun tüm kritik noktalarını bul; her birini ikinci türev testiyle incele ve testin kararsız kaldığı noktada birinci türev testine dönerek sınıflandır.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Birinci ve ikinci türevleri hesaplayıp çarpanlarına ayır.
> 2. $$f'(x)=5x^4-20x^3=5x^3(x-4),\qquad f''(x)=20x^3-60x^2=20x^2(x-3)$$
> 3. $f'(x)=0$ kökleri $x=0$ ve $x=4$ kritik noktalarını verir. Şimdi her ikisinde ikinci türev testini dene.
> 4. $$f''(4)=20\cdot 4^2\cdot(4-3)=320>0,\qquad f''(0)=0$$
> 5. $x=4$ noktasında $f'(4)=0$ ve $f''(4)>0$ olduğundan ikinci türev testi hemen $(4,f(4))=(4,-256)$ noktasının yerel minimum olduğunu söyler.
> 6. $x=0$ noktasında $f''(0)=0$ olduğundan ikinci türev testi kararsızdır (ekstremum yok anlamına gelmez!). $f'(x)=5x^3(x-4)$ işaretini $0$’ın iki yanında incele: $x<0$ için $(-)(-)=+$, $0<x<4$ için $(+)(-)=-$ olur.
> 7. Birinci türev $x=0$’da $+$’dan $-$’ye geçtiğinden $(0,f(0))=(0,0)$ bir yerel maksimumdur.
> 
> **Cevap:** Yerel maksimum $(0,0)$ (1. türev testiyle); yerel minimum $(4,-256)$ (2. türev testiyle).

---

### S4. İki uçta farklı yatay asimptot ve düşey asimptot analizi
_Sınava hazırlık seçkisi · 13–15. hafta · Türev testleri, asimptotlar ve eğri çizimi · 66_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 66](https://openstax.org/books/calculus-volume-1/pages/4-6-limits-at-infinity-and-asymptotes)

$f(x)=\frac{\sqrt{4x^2+1}}{x-1}$ fonksiyonunun düşey ve yatay asimptotlarını sağ ve sol uçlarda ayrı inceleyerek bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Kök içi $4x^2+1>0$ her reel $x$ için pozitiftir; yalnız payda $x=1$’de sıfır olur. $x\to 1$ iken pay $\sqrt5>0$ sayısına gider.
> 2. $$\lim_{x\to 1^+}\frac{\sqrt{4x^2+1}}{x-1}=+\infty,\qquad \lim_{x\to 1^-}\frac{\sqrt{4x^2+1}}{x-1}=-\infty$$
> 3. Tek taraflı limitler sonsuz olduğundan $x=1$ doğrusu düşey asimptottur. Yatay asimptotlar için kök dışına $x^2$ çıkarırken $\sqrt{x^2}=|x|$ kuralını uygula.
> 4. $$f(x)=\frac{|x|\sqrt{4+1/x^2}}{x(1-1/x)}$$
> 5. $x\to +\infty$ için $|x|=x$ olduğundan $\frac{|x|}{x}=1$; $x\to -\infty$ için $|x|=-x$ olduğundan $\frac{|x|}{x}=-1$ olur.
> 6. $$\lim_{x\to +\infty}f(x)=\lim_{x\to +\infty}\frac{\sqrt{4+1/x^2}}{1-1/x}=2,\qquad \lim_{x\to -\infty}f(x)=\lim_{x\to -\infty}\frac{-\sqrt{4+1/x^2}}{1-1/x}=-2$$
> 
> **Cevap:** Düşey asimptot $x=1$; yatay asimptotlar $x\to +\infty$ için $y=2$ ve $x\to -\infty$ için $y=-2$.

---

### S5. Eğik asimptot, kesim noktası ve grafiğin asimptota göre konumu
_Sınava hazırlık seçkisi · 13–15. hafta · Türev testleri, asimptotlar ve eğri çizimi · 67_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 67](https://openstax.org/books/calculus-volume-1/pages/4-6-limits-at-infinity-and-asymptotes)

$f(x)=\frac{x^3+2x^2+1}{x^2-1}$ fonksiyonunun düşey ve eğik asimptotlarını bul; eğrinin eğik asimptotu kestiği noktayı ve asimptotun üstünde/altında kaldığı aralıkları belirle.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Tanım kümesi $x\ne\pm 1$’dir. $x=1$ için pay $4\ne 0$ ve $x=-1$ için pay $2\ne 0$ olduğundan $x=-1$ ile $x=1$ düşey asimptotlardır.
> 2. Payın derecesi paydanın derecesinden $1$ büyük olduğundan polinom bölmesiyle eğik asimptotu çıkar (veya $m=\lim f(x)/x=1$, $b=\lim(f(x)-x)=2$ limitlerini hesapla).
> 3. $$f(x)=\frac{(x+2)(x^2-1)+(x+3)}{x^2-1}=x+2+\frac{x+3}{x^2-1}$$
> 4. $x\to\pm\infty$ iken kalan terim $\frac{x+3}{x^2-1}\to 0$ olduğundan $y=x+2$ iki uçta da eğik asimptottur. Eğrinin asimptota göre konumunu fark fonksiyonu $d(x)=f(x)-(x+2)$ belirler.
> 5. $$d(x)=\frac{x+3}{(x+1)(x-1)}$$
> 6. Kesim noktası: $d(x)=0\iff x=-3$ (tanım kümesinde!). Ordinat $y=-3+2=-1$ olup eğri asimptotu $(-3,-1)$ noktasında keser.
> 7. $-3<-1<1$ tek katlı kökleriyle $d(x)$ işaret tablosu kurulur: $(-3,-1)\cup(1,\infty)$ üzerinde $d(x)>0$ (eğri asimptotun üstünde); $(-\infty,-3)\cup(-1,1)$ üzerinde $d(x)<0$ (eğri asimptotun altında).
> 
> **Cevap:** Düşey asimptotlar $x=\pm 1$, eğik asimptot $y=x+2$; kesim noktası $(-3,-1)$; üstte $(-3,-1)\cup(1,\infty)$, altta $(-\infty,-3)\cup(-1,1)$.

---

### S6. Tam eğri çizimi: simetri, asimptot, ekstremum ve büküm koordinatları
_Sınava hazırlık seçkisi · 13–15. hafta · Türev testleri, asimptotlar ve eğri çizimi · 68_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 68](https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph)

$f(x)=\frac{x}{x^2+1}$ fonksiyonunun tam eğri analizini yap: tanım kümesi, simetri, eksen kesişimleri, asimptotlar, artan–azalan aralıklar, yerel ekstremumlar, konkavlık ve tüm büküm noktalarının koordinatlarını bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Tanım kümesi, simetri ve kesişimler: Payda $x^2+1\ge 1>0$ olduğundan $D_f=\mathbb R$’dir. $f(-x)=-f(x)$ sağlandığı için $f$ tek fonksiyondur (orijine göre simetrik). Tek eksen kesişimi $(0,0)$ noktasıdır.
> 2. Asimptotlar: Payda hiç sıfır olmadığından düşey asimptot yoktur. İki uçta yatay asimptot $y=0$ doğrusudur ($x\to +\infty$ iken $0^+$’dan, $x\to -\infty$ iken $0^-$’den yaklaşır).
> 3. $$\lim_{x\to\pm\infty}\frac{x}{x^2+1}=0$$
> 4. Birinci türev: Bölüm kuralıyla $f'(x)$ hesaplanır. Payda $(x^2+1)^2>0$ olduğundan işareti yalnız $1-x^2$ belirler.
> 5. $$f'(x)=\frac{(x^2+1)-x(2x)}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}$$
> 6. Kritik noktalar $x=-1$ ve $x=1$’dir. $(-\infty,-1)$ ve $(1,\infty)$ aralıklarında $f'<0$ (azalan), $(-1,1)$ aralığında $f'>0$ (artan). Yerel ve mutlak minimum $\left(-1,-\frac12\right)$, yerel ve mutlak maksimum $\left(1,\frac12\right)$ olur.
> 7. İkinci türev: Bölüm kuralını sadeleştirerek $f''(x)$ ifadesini çarpanlarına ayır.
> 8. $$f''(x)=\frac{-2x(x^2+1)^2-(1-x^2)\cdot 4x(x^2+1)}{(x^2+1)^4}=\frac{2x(x^2-3)}{(x^2+1)^3}$$
> 9. Kökler $x=-\sqrt3$, $x=0$ ve $x=\sqrt3$ (hepsi tek katlı) olup konkavlık her üçünde de yön değiştirir: $(-\infty,-\sqrt3)$ ve $(0,\sqrt3)$ aralıklarında $f''<0$ (aşağı konkav); $(-\sqrt3,0)$ ve $(\sqrt3,\infty)$ aralıklarında $f''>0$ (yukarı konkav).
> 10. Büküm noktalarının ordinatlarını özgün $f$’de yerine koy: $f(\pm\sqrt3)=\frac{\pm\sqrt3}{3+1}=\pm\frac{\sqrt3}{4}$ ve $f(0)=0$. Böylece üç büküm noktası $\left(-\sqrt3,-\frac{\sqrt3}{4}\right)$, $(0,0)$ ve $\left(\sqrt3,\frac{\sqrt3}{4}\right)$ olur.
> 
> **Cevap:** $D_f=\mathbb R$, tek fonksiyon, yatay asimptot $y=0$; azalan $(-\infty,-1]\cup[1,\infty)$, artan $[-1,1]$; min $\left(-1,-\frac12\right)$, max $\left(1,\frac12\right)$; büküm noktaları $\left(-\sqrt3,-\frac{\sqrt3}{4}\right)$, $(0,0)$ ve $\left(\sqrt3,\frac{\sqrt3}{4}\right)$.

---

### S7. Köşe noktalı parçalı fonksiyonda süreklilik, kritik noktalar ve ekstremumlar
_Sınava hazırlık seçkisi · 13–15. hafta · Türev testleri, asimptotlar ve eğri çizimi · 87_  
Yurt dışı · Çıkmış final · EN · [UBC · MATH 100, Aralık 2010 Finali Question 4(c)](https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100/December_2010/Question_04_(c))

Aşağıdaki parçalı fonksiyonun $x=1$ noktasındaki sürekliliğini kontrol et; tüm kritik noktalarını, artan–azalan aralıklarını ve yerel ekstremumlarını bul.

$$f(x)=\begin{cases}\dfrac{4}{\pi}\arctan x,&x\ge 1,\\2-x^4,&x<1.\end{cases}$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Önce birleşim noktası $x=1$’deki sürekliliği kontrol et. Her iki parça kendi açık aralığında süreklidir; sınırda sol ve sağ değerleri karşılaştır.
> 2. $$\lim_{x\to 1^-}f(x)=2-1^4=1,\qquad f(1)=\lim_{x\to 1^+}f(x)=\frac{4}{\pi}\arctan 1=\frac{4}{\pi}\cdot\frac{\pi}{4}=1$$
> 3. Sol limit, sağ limit ve $f(1)$ eşit olduğundan $f$ tüm $\mathbb R$ üzerinde süreklidir. Şimdi her iki açık dalda türev al.
> 4. $$f'(x)=\begin{cases}\dfrac{4}{\pi(1+x^2)},&x>1,\\-4x^3,&x<1.\end{cases}$$
> 5. $x<1$ dalında $f'(x)=0\iff x=0$ (kritik nokta). $x>1$ dalında $f'(x)>0$ hiç sıfırlanmaz. $x=1$’de sol türev $-4(1)^3=-4$ ile sağ türev $\frac{4}{\pi(1+1^2)}=\frac{2}{\pi}$ farklı olduğundan $f'(1)$ yoktur; $1\in D_f$ olduğundan $x=1$ de köşe tipinde bir kritik noktadır.
> 6. İşaret tablosu: $(-\infty,0)$ üzerinde $f'>0$ (artan), $(0,1)$ üzerinde $f'<0$ (azalan), $(1,\infty)$ üzerinde $f'>0$ (artan). Süreklilik nedeniyle birinci türev testi her iki kritik noktada da geçerlidir: $(0,f(0))=(0,2)$ yerel maksimum, $(1,f(1))=(1,1)$ ise köşe noktasında yerel minimumdur.
> 
> **Cevap:** $x=1$’de sürekli; kritik noktalar $x=0$ ve $x=1$ (köşe); artan $(-\infty,0)$ ve $(1,\infty)$, azalan $(0,1)$; yerel maksimum $(0,2)$, yerel minimum $(1,1)$.

---

### S8. f(x) = ln x / √x fonksiyonunda konkavlık aralıkları ve büküm noktası
_Sınava hazırlık seçkisi · 13–15. hafta · Türev testleri, asimptotlar ve eğri çizimi · 88_  
Yurt dışı · Çıkmış final · EN · [UBC · MATH 100, Aralık 2014 Finali Question 8(f)](https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100/December_2014/Question_08_(f))

$x>0$ için tanımlı $f(x)=\dfrac{\ln x}{\sqrt{x}}$ fonksiyonunun ikinci türevini hesapla; konkavlık aralıklarını ve büküm noktasının koordinatlarını bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $f(x)=x^{-1/2}\ln x$ yazarak çarpım (veya bölüm) kuralıyla birinci türevi hesapla.
> 2. $$f'(x)=-\frac{1}{2}x^{-3/2}\ln x+x^{-1/2}\cdot\frac{1}{x}=\frac{2-\ln x}{2x^{3/2}}$$
> 3. Şimdi ikinci türevi alıp tek kesir hâlinde sadeleştir.
> 4. $$f''(x)=\frac{\left(-\frac{1}{x}\right)(2x^{3/2})-(2-\ln x)(3x^{1/2})}{4x^3}=\frac{-2x^{1/2}-6x^{1/2}+3x^{1/2}\ln x}{4x^3}=\frac{3\ln x-8}{4x^{5/2}}$$
> 5. $x>0$ için payda $4x^{5/2}>0$ olduğundan $f''$ işaretini yalnız $3\ln x-8$ belirler. Sıfırı $3\ln x-8=0\iff \ln x=\frac{8}{3}\iff x=e^{8/3}$ noktasındadır.
> 6. $(0,e^{8/3})$ aralığında $\ln x<\frac{8}{3}\implies f''(x)<0$ (aşağı konkav); $(e^{8/3},\infty)$ aralığında $\ln x>\frac{8}{3}\implies f''(x)>0$ (yukarı konkav). Ordinatı $f(e^{8/3})=\frac{8/3}{e^{4/3}}=\frac{8}{3e^{4/3}}$ olup tek büküm noktası bulunur.
> 
> **Cevap:** Aşağı konkav $(0,e^{8/3})$, yukarı konkav $(e^{8/3},\infty)$; büküm noktası $\left(e^{8/3},\dfrac{8}{3e^{4/3}}\right)$.

---

### S9. Düşey asimptotlu rasyonel fonksiyonda monotonluk ve ikinci türev testi
_Sınava hazırlık seçkisi · 13–15. hafta · Türev testleri, asimptotlar ve eğri çizimi · 89_  
Yurt dışı · Çıkmış final · EN · [UBC · MATH 104, Aralık 2016 Finali Question 11(b)](https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH104/December_2016/Question_11_(b))

$f(x)=\dfrac{x^2-2}{(x-2)^2}$ fonksiyonu için $f'(x)$ ve $f''(x)$ türevlerini hesapla; artan–azalan aralıkları ve varsa tüm yerel ekstremumları belirle.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Tanım kümesi $D_f=\mathbb R\setminus\{2\}$’dir ($x=2$ noktasında pay $2\ne 0$ olduğundan düşey asimptot vardır). Bölüm kuralıyla $f'(x)$’i bul ve $(x-2)$ çarpanını sadeleştir.
> 2. $$f'(x)=\frac{2x(x-2)^2-(x^2-2)\cdot 2(x-2)}{(x-2)^4}=\frac{2x(x-2)-2(x^2-2)}{(x-2)^3}=\frac{4(1-x)}{(x-2)^3}$$
> 3. Benzer biçimde $f''(x)$’i hesapla.
> 4. $$f''(x)=\frac{-4(x-2)^3-4(1-x)\cdot 3(x-2)^2}{(x-2)^6}=\frac{-4(x-2)-12(1-x)}{(x-2)^4}=\frac{4(2x-1)}{(x-2)^4}$$
> 5. $f'(x)$ işaret tablosunda hem kritik nokta $x=1$ ($f'(1)=0$) hem de tanımsızlık noktası $x=2$ yer alır: $(-\infty,1)$ üzerinde $f'<0$ (azalan), $(1,2)$ üzerinde $f'>0$ (artan), $(2,\infty)$ üzerinde $f'<0$ (azalan).
> 6. $x=1$ noktasında $f(1)=\frac{1-2}{(-1)^2}=-1$ ve $f''(1)=\frac{4(2-1)}{(-1)^4}=4>0$ olduğundan $(1,-1)$ yerel minimumdur. $x=2$ tanım kümesinde olmadığından $f'$’nin $+\to -$ değişimi yerel maksimum vermez; yerel maksimum yoktur.
> 
> **Cevap:** $f'(x)=\dfrac{4(1-x)}{(x-2)^3}$, $f''(x)=\dfrac{4(2x-1)}{(x-2)^4}$; azalan $(-\infty,1)$ ve $(2,\infty)$, artan $(1,2)$; yerel minimum $(1,-1)$, yerel maksimum yoktur.

---

### S10. Polinom bölmesiyle düşey ve eğik asimptotların belirlenmesi
_Sınava hazırlık seçkisi · 13–15. hafta · Türev testleri, asimptotlar ve eğri çizimi · 90_  
Yurt dışı · Çıkmış final · EN · [UBC · MATH 104, Aralık 2012 Finali Question 2(d)](https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH104/December_2012/Question_02_(d))

$f(x)=\dfrac{2x^3}{3x^2-9}$ fonksiyonunun tüm düşey, yatay ve eğik asimptotlarını bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Paydayı çarpanlarına ayır: $3x^2-9=3(x^2-3)=3(x-\sqrt{3})(x+\sqrt{3})$. Pay $x=\pm\sqrt{3}$ noktalarında $\pm 6\sqrt{3}\ne 0$ olduğundan her iki nokta da sadeleşmez ve tek taraflı limitler $\pm\infty$ olur.
> 2. Bu nedenle $x=-\sqrt{3}$ ve $x=\sqrt{3}$ doğruları düşey asimptotlardır. Payın derecesi ($3$) paydanın derecesinden ($2$) büyük olduğundan $\lim_{x\to\pm\infty}f(x)=\pm\infty$ çıkar; dolayısıyla yatay asimptot yoktur.
> 3. Derece farkı tam $1$ olduğundan eğik asimptot vardır. Polinom bölmesiyle $2x^3=\frac{2}{3}x(3x^2-9)+6x$ özdeşliğini yazıp her terimi $3x^2-9$ ile böl.
> 4. $$f(x)=\frac{2}{3}x+\frac{6x}{3x^2-9}=\frac{2}{3}x+\frac{2x}{x^2-3}$$
> 5. $x\to\pm\infty$ iken kalan terim $\frac{2x}{x^2-3}\to 0$ olduğundan $y=\frac{2}{3}x$ doğrusu her iki uçta da eğik asimptottur.
> 
> **Cevap:** Düşey asimptotlar $x=-\sqrt{3}$ ve $x=\sqrt{3}$; yatay asimptot yoktur; eğik asimptot $y=\dfrac{2}{3}x$.

---

### S11. Dördüncü derece polinomda tam eğri çizimi ve yatay eyer büküm noktası
_Sınava hazırlık seçkisi · 13–15. hafta · Türev testleri, asimptotlar ve eğri çizimi · 91_  
Yurt dışı · Çıkmış final · EN · [UBC · MATH 102, Aralık 2011 Finali Question 4(i–vi)](https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH102/December_2011/Question_04_(vi))

$f(x)=\dfrac{1}{4}x^4-2x^3+\dfrac{9}{2}x^2$ fonksiyonunun tam eğri analizini yap: tanım kümesi, eksen kesişimleri, asimptotlar, artan–azalan aralıklar, ekstremumlar, konkavlık ve tüm büküm noktalarını bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Tanım kümesi, asimptotlar ve kesişimler: $f$ bir polinom olduğundan $D_f=\mathbb R$’dir, $\lim_{x\to\pm\infty}f(x)=+\infty$ ve düşey, yatay veya eğik asimptot yoktur. Çarpanlara ayırınca $f(x)=\frac{1}{4}x^2(x^2-8x+18)$ elde edilir; $x^2-8x+18=(x-4)^2+2>0$ olduğundan tek eksen kesişimi $(0,0)$’dır.
> 2. Birinci türev ve monotonluk: $f'(x)$’i çarpanlarına ayırarak kritik noktaları bul.
> 3. $$f'(x)=x^3-6x^2+9x=x(x-3)^2$$
> 4. Kritik noktalar $x=0$ (tek katlı) ve $x=3$ (çift katlı) noktalarıdır. $(-\infty,0)$ üzerinde $f'<0$ (azalan); $(0,3)$ ve $(3,\infty)$ üzerinde $f'>0$ (artan) olur. Süreklilik nedeniyle $f$, $(-\infty,0)$ üzerinde kesin azalan ve $(0,\infty)$ üzerinde kesin artandır.
> 5. Ekstremumlar: $x=0$’da türev $-\to +$ döndüğünden $(0,0)$ yerel ve aynı zamanda mutlak minimumdur. $x=3$’te $(x-3)^2\ge 0$ işaret değiştirmediğinden ekstremum oluşmaz; $(3,\frac{27}{4})$ yatay teğetli eyer (büküm) noktasıdır.
> 6. İkinci türev ve büküm noktaları: $f''(x)=3x^2-12x+9=3(x-1)(x-3)$ kökleri $x=1$ ve $x=3$ (ikisi de tek katlı) olup $(-\infty,1)\cup(3,\infty)$ üzerinde $f''>0$ (yukarı konkav), $(1,3)$ üzerinde $f''<0$ (aşağı konkav) bulunur.
> 7. $$f(1)=\frac{1}{4}-2+\frac{9}{2}=\frac{11}{4},\qquad f(3)=\frac{81}{4}-54+\frac{81}{2}=\frac{27}{4}$$
> 
> **Cevap:** $D_f=\mathbb R$, tek kesişim $(0,0)$, asimptot yok; azalan $(-\infty,0)$, artan $(0,\infty)$; yerel ve mutlak minimum $(0,0)$, $x=3$’te yatay teğetli büküm; yukarı konkav $(-\infty,1)\cup(3,\infty)$, aşağı konkav $(1,3)$; büküm noktaları $\left(1,\dfrac{11}{4}\right)$ ve $\left(3,\dfrac{27}{4}\right)$.

## 🧩 Çözümlü örnekler (7)
### Ö1. Kübik eğrinin tam analizi
f(x)=x³−3x fonksiyonunun artışını, ekstremumlarını ve bükümünü bul.

> [!example]- Çözüm
> 1. Tanım kümesi ℝ. f′=3(x−1)(x+1), kritik sayılar −1 ve 1.
> 2. Türev işaretleri +,−,+; artan aralıklar (−∞,−1) ve (1,∞), azalan aralık (−1,1).
> 3. f(−1)=2 yerel maksimum, f(1)=−2 yerel minimumdur.
> 4. f″=6x; solda negatif, sağda pozitif. Sürekli (0,0) noktası bükümdür.
> 5. Sonsuzda kübik terim baskındır; tüm ℝ üzerinde mutlak maksimum veya minimum yoktur.
> 
> **Sonuç:** Yerel maksimum (−1,2), yerel minimum (1,−2), büküm (0,0).

### Ö2. Rasyonel eğri ve asimptot
f(x)=x+1/x fonksiyonunu temel grafik özellikleriyle incele.

> [!example]- Çözüm
> 1. Tanım kümesi ℝ∖{0}; f tek fonksiyondur. x²+1=0 reel çözüm vermediğinden eksen kesişimi yoktur.
> 2. x=0 düşey, y=x eğik asimptottur; f(x)−x=1/x→0.
> 3. f′=1−1/x²=(x²−1)/x². Türev (−∞,−1) ve (1,∞)’de pozitif, (−1,0) ve (0,1)’de negatiftir.
> 4. x=−1’de f=−2 yerel maksimum; x=1’de f=2 yerel minimum.
> 5. f″=2/x³ solda negatif, sağda pozitif. 0 tanımsız olduğundan büküm noktası yoktur.
> 
> **Sonuç:** İki ayrı dal; yerel maksimum (−1,−2), yerel minimum (1,2); asimptotlar x=0 ve y=x.

### Ö3. Bir rasyonel grafiği baştan sona kur
f(x)=(x²+1)/(x−1) için kesişimleri, asimptotları, ekstremumları ve konkavlığı bul.

> [!example]- Çözüm
> 1. x=1 tanım dışıdır. Payın reel kökü yoktur ve f(0)=−1 olduğundan y eksenini (0,−1) noktasında keser.
> 2. Bölüm x+1+2/(x−1) olur. Düşey asimptot x=1, eğik asimptot y=x+1. x→1⁻ iken değer −∞, x→1⁺ iken +∞ olur.
> 3. f′(x)=1−2/(x−1)². Adaylar 1−√2 ve 1+√2. Türev bu iki adayın dışında pozitif, aralarında ve x≠1 iken negatiftir.
> 4. Sol adayda yerel maksimum değeri 2−2√2, sağ adayda yerel minimum değeri 2+2√2.
> 5. f″(x)=4/(x−1)³. Sol dal aşağı, sağ dal yukarı konkavdır. x=1 grafiğin üzerinde olmadığı için büküm noktası yoktur.
> 
> **Sonuç:** Sol dalda yerel maksimum, sağ dalda yerel minimum ve x=1’de düşey asimptot vardır.

### Ö4. Üstel fonksiyonun tam eğri analizi
f(x) = x e⁻ˣ fonksiyonunun asimptotlarını, ekstremumunu ve büküm noktasını bul.
$$
\lim_{x\to+\infty}\frac{x}{e^x}=0,\qquad f'(x)=(1-x)e^{-x},\qquad f''(x)=(x-2)e^{-x}
$$

> [!example]- Çözüm
> 1. Tanım kümesi ℝ; eksen kesişimi yalnızca (0,0). Düşey asimptot yoktur.
> 2. Uç davranış: x → +∞ için x/eˣ (L’Hôpital) → 0 olduğundan y = 0 sağ yatay asimptottur; x → −∞ için −∞ olur.
> 3. f′(x) = (1 − x)e⁻ˣ ⇒ kritik nokta x = 1. x < 1 için f′ > 0, x > 1 için f′ < 0; (1, 1/e) mutlak ve yerel maksimumdur.
> 4. f″(x) = (x − 2)e⁻ˣ ⇒ x < 2 için aşağı konkav, x > 2 için yukarı konkav; büküm noktası (2, 2/e²).
> 
> **Sonuç:** Sağ yatay asimptot y = 0; maksimum (1, 1/e); büküm (2, 2/e²)

### Ö5. Köklü ve çift yatay asimptotlu eğri analizi
f(x) = x / √(x² + 1) fonksiyonunu tam olarak incele.
$$
\lim_{x\to\pm\infty}\frac{x}{|x|\sqrt{1+1/x^2}}=\pm 1,\qquad f'(x)=\frac{1}{(x^2+1)^{3/2}}>0,\qquad f''(x)=\frac{-3x}{(x^2+1)^{5/2}}
$$

> [!example]- Çözüm
> 1. Payda ≥ 1 olduğu için tanım kümesi ℝ, düşey asimptot yok; tek fonksiyon olup orijinden geçer.
> 2. Uç davranış: √(x²) = |x| olduğundan x → +∞ iken 1, x → −∞ iken −1 yatay asimptotları çıkar.
> 3. f′(x) = 1 / (x² + 1)^(3/2) > 0 her x için pozitiftir; fonksiyon tüm ℝ’de kesin artandır ve yerel ekstremumu yoktur.
> 4. f″(x) = −3x / (x² + 1)^(5/2) ⇒ x < 0 için yukarı konkav, x > 0 için aşağı konkav; (0,0) büküm noktasıdır.
> 
> **Sonuç:** Yatay asimptotlar y = 1 (sağ) ve y = −1 (sol); daima artan; büküm (0,0)

### Ö6. İki farklı yatay asimptotlu üstel eğri: f(x) = 2 / (1 + e⁻ˣ) · _orta_
f(x) = 2 / (1 + e⁻ˣ) fonksiyonunun asimptotlarını, monotonluğunu, konkavlığını ve büküm noktasını tam olarak analiz et.
$$
\lim_{x\to+\infty}\frac{2}{1+e^{-x}}=2,\quad \lim_{x\to-\infty}\frac{2}{1+e^{-x}}=0,\qquad f'(x)=\frac{2e^{-x}}{(1+e^{-x})^2}>0,\qquad f''(x)=\frac{2e^{-x}(e^{-x}-1)}{(1+e^{-x})^3}
$$

> [!example]- Çözüm
> 1. Payda 1 + e⁻ˣ > 1 olduğundan tanım kümesi tüm ℝ’dir ve düşey asimptot yoktur; f(0) = 1’dir.
> 2. İki sonsuz yönü ayrı incele: x → +∞ iken e⁻ˣ → 0 olduğundan y = 2 sağ yatay asimptot; x → −∞ iken e⁻ˣ → +∞ olduğundan y = 0 sol yatay asimptot olur.
> 3. Birinci türev f′(x) = 2e⁻ˣ / (1 + e⁻ˣ)² her x ∈ ℝ için kesin pozitiftir; fonksiyon tüm ℝ’de kesin artandır ve yerel ekstremumu yoktur.
> 4. İkinci türev f″(x) = [2e⁻ˣ(e⁻ˣ − 1)] / (1 + e⁻ˣ)³ olur. x < 0 için e⁻ˣ > 1 ⇒ f″ > 0 (yukarı konkav), x > 0 için e⁻ˣ < 1 ⇒ f″ < 0 (aşağı konkav); konkavlık değiştiği için (0, 1) büküm noktasıdır.
> 
> **Sonuç:** Yatay asimptotlar y = 0 (sol) ve y = 2 (sağ); daima artan; büküm noktası (0, 1)

### Ö7. Eğik asimptotu kesen ve f″(c) = 0 barındıran rasyonel eğri · _zor_
f(x) = (x³ + 3x − 1) / x² fonksiyonunun asimptotlarını, asimptotu kestiği noktayı, yerel ekstremumlarını ve büküm noktasını bul.
$$
f(x)=x+\frac{3x-1}{x^2},\qquad f'(x)=\frac{(x+2)(x-1)^2}{x^3},\qquad f''(x)=\frac{6(x-1)}{x^4}
$$

> [!example]- Çözüm
> 1. Tanım kümesi ℝ ∖ {0} olup f(x) = x + 3/x − 1/x² = x + (3x − 1)/x² biçiminde ayrılır. x → 0 iken −1/x² baskın olduğundan iki yandan da −∞’a gider (düşey asimptot x = 0).
> 2. x → ±∞ iken (3x − 1)/x² → 0 olduğundan eğik asimptot y = x’tir. Grafik bu asimptotu (3x − 1)/x² = 0 ⇔ x = 1/3 noktasında, yani (1/3, 1/3)’te keser.
> 3. Birinci türev f′(x) = 1 − 3/x² + 2/x³ = (x³ − 3x + 2)/x³ = (x + 2)(x − 1)²/x³ olur. Kritik sayılar x = −2 ve x = 1’dir.
> 4. f′ işaret tablosu (−∞, −2)’de +, (−2, 0)’da −, (0, 1)’de +, (1, ∞)’da + verir: (−2, −15/4) yerel maksimumdur; x = 1’de işaret değişmediği için ekstremum yoktur.
> 5. İkinci türev f″(x) = 6/x³ − 6/x⁴ = 6(x − 1)/x⁴ olur: x < 1 (x ≠ 0) için aşağı konkav, x > 1 için yukarı konkavdır. f′(1) = f″(1) = 0 (ikinci türev testi kararsız) olmasına karşın konkavlık değiştiğinden (1, 3) yatay teğetli büküm noktasıdır.
> 
> **Sonuç:** Asimptotlar x = 0 ve y = x (kesişim (1/3, 1/3)); yerel maksimum (−2, −15/4); büküm (1, 3)

## 📝 Test soruları (12)
### T1. Fonksiyon kritik noktada sürekli, f′ bu noktanın solunda negatif ve sağında pozitifse ne olur? · _kolay_
A) Yerel maksimum  
B) Düşey asimptot  
C) Yerel minimum  
D) Mutlaka büküm

> [!success]- Cevap
> **C) Yerel minimum** — Fonksiyon azalıştan artışa geçer. Uygun süreklilik koşuluyla birinci türev testi yerel minimum verir.

### T2. f″(c)=0 tek başına neyi gösterir? · _orta_
A) Kesin büküm  
B) Kesin maksimum  
C) Kesin minimum  
D) İleri inceleme gereken aday

> [!success]- Cevap
> **D) İleri inceleme gereken aday** — Konkavlık işaret değişimi ayrıca kontrol edilir. x⁴’te ikinci türev sıfır olduğu hâlde büküm yoktur.

### T3. (x²+1)/x fonksiyonunun eğik asimptotu nedir? · _kolay_
A) y=x  
B) y=0  
C) x=0  
D) y=x+1

> [!success]- Cevap
> **A) y=x** — İfade x+1/x’tir. f(x)−x=1/x sonsuzda sıfıra gider; y=x eğik, x=0 düşey asimptottur.

### T4. f(x)=(x²+1)/(x−1) grafiği x>1 için y=x+1’e göre nerededir? · _orta_
A) Üstünde  
B) Altında  
C) Asimptotla çakışır  
D) Sürekli taraf değiştirir

> [!success]- Cevap
> **A) Üstünde** — Fonksiyon ile doğrunun farkı 2/(x−1)>0 olduğundan sağ dal doğrunun üstündedir.

### T5. f(x) = x e⁻ˣ fonksiyonu hangi noktada büküm (enfleksiyon) noktasına sahiptir? · _orta_
A) x = 0  
B) x = 1  
C) x = 2  
D) Büküm noktası yoktur

> [!success]- Cevap
> **C) x = 2** — f″(x) = (x−2)e⁻ˣ ifadesi x = 2’de (−)’den (+)’ya işaret değiştirir ve f süreklidir; büküm (2, 2/e²).

### T6. f(x) = x / √(x² + 4) fonksiyonunun yatay asimptotları nelerdir? · _zor_
A) Yalnız y = 1  
B) y = 1 ve y = −1  
C) y = 2 ve y = −2  
D) Yatay asimptotu yoktur

> [!success]- Cevap
> **B) y = 1 ve y = −1** — Kökten |x| çıkar; x → +∞ için 1, x → −∞ için −1 olur.

### T7. İki kez türevlenebilir bir f fonksiyonu için f′(2) = 0 ve f″(2) = −5 ise x = 2 noktasında hangisi kesindir? · _kolay_
A) Yerel minimum vardır  
B) Yerel maksimum vardır  
C) Büküm noktası vardır  
D) Test kararsızdır

> [!success]- Cevap
> **B) Yerel maksimum vardır** — İkinci türev testine göre f′(2) = 0 ve f″(2) = −5 < 0 (aşağı konkav) olduğundan x = 2 noktasında yerel maksimum vardır.

### T8. f(x) = x³ − 6x² + 5 fonksiyonunun grafiği hangi aralıkta yukarı konkavdır (konvekstir)? · _kolay_
A) (−∞, 2)  
B) (0, 4)  
C) (2, ∞)  
D) (−∞, 0)

> [!success]- Cevap
> **C) (2, ∞)** — f″(x) = 6x − 12’dir. Yukarı konkavlık f″(x) > 0 ⇔ x > 2 koşuluyla (2, ∞) aralığında sağlanır.

### T9. f(x) = x⁴ − 6x² + 4 fonksiyonunun büküm (enfleksiyon) noktalarının x koordinatları hangileridir? · _orta_
A) x = −1 ve x = 1  
B) Yalnız x = 0  
C) x = −√3, x = 0 ve x = √3  
D) Büküm noktası yoktur

> [!success]- Cevap
> **A) x = −1 ve x = 1** — f″(x) = 12(x − 1)(x + 1) ifadesi x = −1 ve x = 1’de işaret değiştirir (sırasıyla +, −, +). Polinom her yerde sürekli olduğundan iki büküm noktası x = −1 ve x = 1’dedir.

### T10. f(x) = (2x² − 3x + 5) / (x − 2) fonksiyonunun eğik asimptotu hangisidir? · _orta_
A) y = 2x − 3  
B) y = 2x − 1  
C) y = 2x + 5  
D) y = 2x + 1

> [!success]- Cevap
> **D) y = 2x + 1** — Polinom bölmesiyle f(x) = 2x + 1 + 7/(x − 2) yazılır. x → ±∞ iken kalan 7/(x − 2) → 0 olduğundan eğik asimptot y = 2x + 1 doğrusudur.

### T11. f(x) = x⁴, g(x) = −x⁴ ve h(x) = x³ fonksiyonlarının üçü de x = 0’da ilk iki türevi sıfırlar. Bu üç örnek birlikte ikinci türev testi hakkında neyi kanıtlar? · _zor_
A) f″(c) = 0 ise x = c her zaman büküm noktasıdır  
B) f″(c) = 0 ise yerel ekstremum kesinlikle yoktur  
C) f″(c) = 0 olduğunda test kararsızdır; yerel minimum, yerel maksimum veya ekstremumsuzluk üçü de mümkündür  
D) f″(c) = 0 ise f‴(c) ≠ 0 olmak zorundadır

> [!success]- Cevap
> **C) f″(c) = 0 olduğunda test kararsızdır; yerel minimum, yerel maksimum veya ekstremumsuzluk üçü de mümkündür** — x⁴ yerel minimum, −x⁴ yerel maksimum ve x³ ise ekstremumsuz büküm verirken üçünde de ilk iki türev sıfırda 0’dır. Dolayısıyla f″(c) = 0 durumunda test karar vermez; birinci türev işaret tablosuna geçilir.

### T12. f(x) = (x³ + x² − 2x + 1) / (x² + 1) fonksiyonunun eğik asimptotu ve grafiğin bu asimptotu kestiği nokta hangisidir? · _zor_
A) Asimptot y = x + 1; grafik asimptotu (0, 1) noktasında keser  
B) Asimptot y = x + 1; grafik hiçbir asimptotu kesemez  
C) Asimptot y = x − 2; grafik asimptotu (0, −2) noktasında keser  
D) Asimptot y = x + 1; grafik asimptotu (1, 2) noktasında keser

> [!success]- Cevap
> **A) Asimptot y = x + 1; grafik asimptotu (0, 1) noktasında keser** — Polinom bölmesiyle f(x) = x + 1 − 3x/(x² + 1) elde edilir; eğik asimptot y = x + 1’dir. Kesişim için kalan −3x/(x² + 1) = 0 çözülünce x = 0 ve y = 1 bulunur; grafik asimptotu (0, 1)’de kesip üstten alta geçer.
