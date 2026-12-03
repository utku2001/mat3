---
ders: MAT1
modul: "[[MAT1-09 Belirsizlikler, ekstremum ve teoremler]]"
tags: [mat1, sorular]
---
# Belirsizlikler, ekstremum ve teoremler · Sorular ve örnekler

> Modül: [[MAT1-09 Belirsizlikler, ekstremum ve teoremler]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (11)
### S1. 0/0 ve ∞/∞ belirsizliklerinde adım adım L’Hôpital kontrolü
_Sınava hazırlık seçkisi · 11–12. hafta · L’Hôpital, Rolle, ODT ve optimizasyon · 57_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 57](https://openstax.org/books/calculus-volume-1/pages/4-8-lhopitals-rule)

L’Hôpital kuralının koşullarını her adımda doğrulayarak (a) $\lim_{x\to 0}\frac{e^{2x}-1-2x}{x^2}$ ve (b) $\lim_{x\to\infty}\frac{\ln(x^2+1)}{x}$ limitlerini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. (a) $x\to 0$ iken pay $e^0-1-0=0$ ve payda $0^2=0$ olduğundan $\frac00$ belirsizliği vardır. Pay ve payda $0$ civarında türevlenebilir, payda türevi $2x\ne 0$ ($x\ne 0$) koşulunu sağlar. İlk kez L’Hôpital uygula.
> 2. $$\lim_{x\to 0}\frac{e^{2x}-1-2x}{x^2}\stackrel{\text{L’H}}{=}\lim_{x\to 0}\frac{2e^{2x}-2}{2x}=\lim_{x\to 0}\frac{e^{2x}-1}{x}$$
> 3. İkinci adıma geçmeden önce biçimi yeniden kontrol et: $x\to 0$ iken $e^{2x}-1\to 0$ ve $x\to 0$ olduğundan yine $\frac00$ belirsizliği vardır. İkinci kez L’Hôpital uygula.
> 4. $$\lim_{x\to 0}\frac{e^{2x}-1}{x}\stackrel{\text{L’H}}{=}\lim_{x\to 0}\frac{2e^{2x}}{1}=2e^0=2$$
> 5. (b) $x\to\infty$ iken $\ln(x^2+1)\to\infty$ ve $x\to\infty$ olduğundan $\frac{\infty}{\infty}$ belirsizliği oluşur. $x>0$ için payda türevi $1\ne 0$’dır; L’Hôpital uygula.
> 6. $$\lim_{x\to\infty}\frac{\ln(x^2+1)}{x}\stackrel{\text{L’H}}{=}\lim_{x\to\infty}\frac{\frac{2x}{x^2+1}}{1}=\lim_{x\to\infty}\frac{2x}{x^2+1}=\lim_{x\to\infty}\frac{2}{x+1/x}=0$$
> 
> **Cevap:** (a) $2$, (b) $0$.

---

### S2. 1^∞ kuvvet belirsizliğini logaritmayla çözme
_Sınava hazırlık seçkisi · 11–12. hafta · L’Hôpital, Rolle, ODT ve optimizasyon · 58_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 58](https://openstax.org/books/calculus-volume-1/pages/4-8-lhopitals-rule)

$\lim_{x\to 0^+}(\cos x+2x)^{1/x}$ limitini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $x\to 0^+$ iken taban $\cos x+2x\to 1>0$, üs $\frac1x\to +\infty$ olduğundan bu bir $1^\infty$ belirsizliğidir; doğrudan $1$ yazılamaz. Küçük pozitif $x$ için $y=(\cos x+2x)^{1/x}>0$ tanımlayıp iki tarafın doğal logaritmasını al.
> 2. $$\ln y=\frac{\ln(\cos x+2x)}{x}$$
> 3. $x\to 0^+$ iken pay $\ln(1)=0$ ve payda $0$ olduğundan $\frac00$ biçimine ulaşıldı. L’Hôpital kuralını uygula.
> 4. $$\lim_{x\to 0^+}\ln y=\lim_{x\to 0^+}\frac{\frac{-\sin x+2}{\cos x+2x}}{1}=\frac{-0+2}{1+0}=2$$
> 5. $\ln y\to 2$ bulunduktan sonra üstel fonksiyonun sürekliliğini kullanarak $y=e^{\ln y}$ ifadesine geri dön.
> 6. $$\lim_{x\to 0^+}(\cos x+2x)^{1/x}=e^2$$
> 
> **Cevap:** $e^2$.

---

### S3. Türevsiz kritik nokta içeren kapalı aralıkta mutlak ekstremum
_Sınava hazırlık seçkisi · 11–12. hafta · L’Hôpital, Rolle, ODT ve optimizasyon · 59_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 59](https://openstax.org/books/calculus-volume-1/pages/4-3-maxima-and-minima)

$f(x)=3x^{2/3}-2x$ fonksiyonunun $[-1,2]$ kapalı aralığındaki mutlak maksimum ve mutlak minimum değerlerini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $f$ kapalı ve sınırlı $[-1,2]$ aralığında sürekli olduğundan Aşırı Değer Teoremine göre mutlak minimum ve mutlak maksimum alır. Önce türevi alıp tek kesir biçiminde yaz.
> 2. $$f'(x)=2x^{-1/3}-2=\frac{2\bigl(1-x^{1/3}\bigr)}{x^{1/3}}$$
> 3. $(-1,2)$ içindeki kritik noktaları iki kaynaktan çıkar: $f'(x)=0\iff x^{1/3}=1\iff x=1$ ve $f'(x)$ tanımsız $\iff x=0$ ($f(0)=0$ tanımlı olduğundan $x=0$ geçerli bir kritik noktadır!).
> 4. Aday kümesi uç noktalarla birlikte $\{-1,0,1,2\}$ olur. Her adayda $f$ değerini hesapla.
> 5. $$f(-1)=3(-1)^{2/3}-2(-1)=5,\qquad f(0)=0,\qquad f(1)=3-2=1,\qquad f(2)=3\sqrt[3]{4}-4$$
> 6. $f(2)$ değerini hesap makinesi olmadan sırala: $(3\sqrt[3]{4})^3=108>64=4^3$ olduğundan $f(2)>0$’dır; ayrıca $(1,2)$ üzerinde $x^{1/3}>1\implies f'(x)<0$ olduğundan $f(2)<f(1)=1$.
> 7. Dolayısıyla $0=f(0)<f(2)<f(1)=1<f(-1)=5$ sıralaması elde edilir. Türevsiz kritik nokta $x=0$ atlanırsa mutlak minimum kaçırılır.
> 
> **Cevap:** Mutlak maksimum $f(-1)=5$; mutlak minimum $f(0)=0$.

---

### S4. Ara Değer ve Rolle Teoremiyle tam olarak bir reel kök kanıtı
_Sınava hazırlık seçkisi · 11–12. hafta · L’Hôpital, Rolle, ODT ve optimizasyon · 60_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 60](https://openstax.org/books/calculus-volume-1/pages/4-4-the-mean-value-theorem)

$x^5+2x^3+4x-3=0$ denkleminin $(0,1)$ aralığında (ve tüm $\mathbb R$ üzerinde) tam olarak bir reel kökü olduğunu Ara Değer Teoremi ve Rolle Teoremiyle kanıtla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Varlık (Ara Değer Teoremi): $f(x)=x^5+2x^3+4x-3$ bir polinom olduğundan $[0,1]$ kapalı aralığında süreklidir. Uç nokta değerlerini hesapla.
> 2. $$f(0)=-3<0,\qquad f(1)=1+2+4-3=4>0$$
> 3. $f(0)<0<f(1)$ olduğu için Ara Değer Teoremine göre $f(c)=0$ sağlayan en az bir $c\in(0,1)$ vardır.
> 4. Teklik (Rolle Teoremiyle olmayana ergi): Denklemin $x_1<x_2$ gibi iki farklı reel kökü olduğunu varsay, yani $f(x_1)=f(x_2)=0$ olsun. Polinom $[x_1,x_2]$ üzerinde sürekli ve $(x_1,x_2)$ üzerinde türevlenebilir olduğundan Rolle Teoremi $f'(r)=0$ sağlayan bir $r\in(x_1,x_2)$ verir.
> 5. $$f'(x)=5x^4+6x^2+4\ge 4>0\qquad(\forall x\in\mathbb R)$$
> 6. Türev hiçbir reel noktada sıfır olamadığından $f'(r)=0$ çelişki doğurur. Dolayısıyla en fazla bir reel kök olabilir; varlıkla birleştiğinde $(0,1)$ içinde tam olarak bir reel kök bulunduğu kanıtlanır.
> 
> **Cevap:** Ara Değer Teoremi $(0,1)$ içinde en az bir kök verir; $f'(x)=5x^4+6x^2+4>0$ olduğundan Rolle Teoremi ikinci bir kökü imkânsız kılar, dolayısıyla tam olarak bir reel kök vardır.

---

### S5. Ortalama Değer Teoremi (ODT) ile iki temel eşitsizlik kanıtı
_Sınava hazırlık seçkisi · 11–12. hafta · L’Hôpital, Rolle, ODT ve optimizasyon · 61_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 61](https://openstax.org/books/calculus-volume-1/pages/4-4-the-mean-value-theorem)

Lagrange Ortalama Değer Teoremini (ODT) kullanarak (a) her $a,b\in\mathbb R$ için $|\sin b-\sin a|\le |b-a|$, (b) her $x>0$ için $\frac{x}{1+x}<\ln(1+x)<x$ eşitsizliklerini kanıtla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. (a) $a=b$ iken iki taraf da $0$ olup eşitsizlik açıktır. Genelliği bozmadan $a<b$ al ve $f(t)=\sin t$ fonksiyonunu $[a,b]$ üzerinde incele. $f$ kapalı aralıkta sürekli ve açık aralıkta türevlenebilirdir ($f'(t)=\cos t$).
> 2. $$\exists c\in(a,b):\quad \frac{\sin b-\sin a}{b-a}=\cos c\implies \left|\frac{\sin b-\sin a}{b-a}\right|=|\cos c|\le 1$$
> 3. Her iki tarafı $|b-a|>0$ ile çarpınca $|\sin b-\sin a|\le |b-a|$ elde edilir.
> 4. (b) Her $x>0$ için $g(t)=\ln(1+t)$ fonksiyonu $[0,x]$ üzerinde sürekli ve $(0,x)$ üzerinde türevlenebilirdir ($g'(t)=\frac{1}{1+t}$). ODT’yi $[0,x]$ aralığına uygula.
> 5. $$\exists c\in(0,x):\quad \frac{\ln(1+x)-\ln 1}{x-0}=\frac{\ln(1+x)}{x}=\frac{1}{1+c}$$
> 6. $0<c<x$ olduğundan $1<1+c<1+x$ yazılır; pozitif sayıların tersini almak eşitsizliği ters çevirir.
> 7. $$\frac{1}{1+x}<\frac{1}{1+c}<1\implies \frac{1}{1+x}<\frac{\ln(1+x)}{x}<1\implies \frac{x}{1+x}<\ln(1+x)<x$$
> 
> **Cevap:** Her iki eşitsizlik de ilgili kapalı aralıkta sürekli, açık aralıkta türevlenebilir fonksiyonlara ODT uygulanarak kanıtlanır.

---

### S6. Sabit yüzey alanlı üstü açık kutunun hacmini en büyükleme
_Sınava hazırlık seçkisi · 11–12. hafta · L’Hôpital, Rolle, ODT ve optimizasyon · 62_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 62](https://openstax.org/books/calculus-volume-1/pages/4-7-applied-optimization)

Üstü açık, kare tabanlı dik prizma biçimindeki bir kutunun toplam yüzey alanı $108\text{ cm}^2$ olarak veriliyor. Hacmi en büyük yapan taban kenarı $x$ ile yüksekliği $h$ bul ve sonucun maksimum olduğunu ikinci türevle doğrula.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Taban kenarı $x>0$ ve yükseklik $h>0$ olsun. Kutu üstü açık olduğundan yüzey alanı bir taban ve dört yan yüzden oluşur; bu kısıttan $h$’yi $x$ cinsinden çek.
> 2. $$A=x^2+4xh=108\implies h=\frac{108-x^2}{4x}$$
> 3. Fiziksel tanım aralığını yaz: $x>0$ ve $h>0\iff 108-x^2>0\iff 0<x<6\sqrt3$. Şimdi hacim fonksiyonunu tek değişkene indir.
> 4. $$V(x)=x^2h=x^2\cdot\frac{108-x^2}{4x}=27x-\frac{x^3}{4}\qquad\bigl(0<x<6\sqrt3\bigr)$$
> 5. Birinci türevi sıfıra eşitleyerek izinli aralıktaki kritik noktayı bul.
> 6. $$V'(x)=27-\frac{3}{4}x^2=0\iff x^2=36\iff x=6\in\bigl(0,6\sqrt3\bigr)$$
> 7. İkinci türevi incele: $V''(x)=-\frac32x$. Yalnız $V''(6)=-9<0$ değil, tüm $(0,6\sqrt3)$ aralığında $V''(x)<0$ (aşağı konkav) olduğundan $x=6$ tek ve mutlak maksimumdur.
> 8. $$h=\frac{108-6^2}{4\cdot 6}=\frac{72}{24}=3\text{ cm},\qquad V_{\max}=V(6)=6^2\cdot 3=108\text{ cm}^3$$
> 
> **Cevap:** $x=6\text{ cm}$, $h=3\text{ cm}$ ve en büyük hacim $108\text{ cm}^3$.

---

### S7. İki kez L’Hôpital uygulamasıyla logaritma–sinüs farkı limiti
_Sınava hazırlık seçkisi · 11–12. hafta · L’Hôpital, Rolle, ODT ve optimizasyon · 82_  
Yurt dışı · Çıkmış final · EN · [UBC · MATH 100, Aralık 2015 Finali Question 5(d)](https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100/December_2015/Question_05_(d))

$\displaystyle\lim_{x\to 0}\frac{\ln(1+x)-\sin x}{x^2}$ limitini L’Hôpital kuralıyla hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $x\to 0$ iken pay $\ln(1)-\sin 0=0$ ve payda $0^2=0$ olduğundan $\frac{0}{0}$ belirsizliği vardır. $x>-1$ için fonksiyonlar türevlenebilir ve $x\ne 0$ için payda türevi $2x\ne 0$’dır; ilk kez L’Hôpital uygula.
> 2. $$\lim_{x\to 0}\frac{\ln(1+x)-\sin x}{x^2}\stackrel{\text{L’H}}{=}\lim_{x\to 0}\frac{\frac{1}{1+x}-\cos x}{2x}$$
> 3. Yeni limitte biçimi yeniden kontrol et: $x\to 0$ iken $\frac{1}{1+0}-\cos 0=1-1=0$ ve $2x\to 0$ olduğundan yine $\frac{0}{0}$ belirsizliği oluşur. İkinci kez L’Hôpital uygula.
> 4. $$\lim_{x\to 0}\frac{\frac{1}{1+x}-\cos x}{2x}\stackrel{\text{L’H}}{=}\lim_{x\to 0}\frac{-\frac{1}{(1+x)^2}+\sin x}{2}=\frac{-1+0}{2}=-\frac{1}{2}$$
> 
> **Cevap:** $-\dfrac{1}{2}$.

---

### S8. 1^∞ belirsizliğini logaritma ve L’Hôpital ile çözme
_Sınava hazırlık seçkisi · 11–12. hafta · L’Hôpital, Rolle, ODT ve optimizasyon · 83_  
Yurt dışı · Çıkmış final · EN · [UBC · MATH 100, Aralık 2012 Finali Question 4(c)](https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100/December_2012/Question_04_(c))

$\displaystyle\lim_{x\to\infty}\left(1+\frac{5}{x}\right)^x$ limitini logaritma ve L’Hôpital kuralıyla hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $x\to\infty$ iken $1+\frac{5}{x}\to 1^+$ ve üs $x\to\infty$ olduğundan $1^\infty$ belirsizliği vardır. $x>0$ için $y=\left(1+\frac{5}{x}\right)^x>0$ yazıp iki tarafın doğal logaritmasını al.
> 2. $$\ln y=x\ln\!\left(1+\frac{5}{x}\right)=\frac{\ln(1+5/x)}{1/x}$$
> 3. $x\to\infty$ iken pay $\ln 1=0$ ve payda $1/x\to 0$ olduğundan $\frac{0}{0}$ belirsizliği elde edilir. L’Hôpital kuralını uygula.
> 4. $$\lim_{x\to\infty}\ln y\stackrel{\text{L’H}}{=}\lim_{x\to\infty}\frac{\frac{1}{1+5/x}\cdot\left(-\frac{5}{x^2}\right)}{-\frac{1}{x^2}}=\lim_{x\to\infty}\frac{5}{1+5/x}=5$$
> 5. Üstel fonksiyon sürekli olduğundan $y=e^{\ln y}$ dönüşüyle asıl limite geç: $\lim_{x\to\infty}y=e^5$.
> 
> **Cevap:** $e^5$.

---

### S9. İki köşe noktalı mutlak değer toplamının mutlak ekstremumları
_Sınava hazırlık seçkisi · 11–12. hafta · L’Hôpital, Rolle, ODT ve optimizasyon · 84_  
Yurt dışı · Alıştırma · EN · [OpenStax · Calculus Vol. 1, §4.3 Exercise 125](https://openstax.org/books/calculus-volume-1/pages/4-3-maxima-and-minima)

$y=|x+1|+|x-1|$ fonksiyonunun $[-3,2]$ kapalı aralığındaki mutlak maksimum ve mutlak minimum değerlerini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $y$ kapalı ve sınırlı $[-3,2]$ aralığında sürekli olduğundan Aşırı Değer Teoremine göre mutlak maksimum ve mutlak minimum alır. İç ifadelerin kökleri $x=-1$ ve $x=1$ etrafında fonksiyonu parçalı yaz.
> 2. $$y=\begin{cases}-2x,&-3\le x<-1,\\2,&-1\le x\le 1,\\2x,&1<x\le 2.\end{cases}$$
> 3. İç bölgelerdeki türevler: $(-3,-1)$ üzerinde $y'=-2$, $(-1,1)$ üzerinde $y'=0$ (aralıktaki her nokta kritik!) ve $(1,2)$ üzerinde $y'=2$ olur. Ayrıca $x=-1$ ve $x=1$ noktalarında sol–sağ türevler uyuşmadığından türev yoktur; bu iki köşe de kritik noktadır.
> 4. Uç noktalar ile kritik noktalarda (ve sabit $[-1,1]$ parçasında) fonksiyon değerlerini karşılaştır.
> 5. $$y(-3)=|-2|+|-4|=6,\qquad y(x)=2\ (\forall x\in[-1,1]),\qquad y(2)=|3|+|1|=4$$
> 6. Buna göre en büyük değer $6$ ($x=-3$ ucunda), en küçük değer ise $2$ (tüm $[-1,1]$ aralığında) elde edilir.
> 
> **Cevap:** Mutlak maksimum $6$ ($x=-3$ noktasında); mutlak minimum $2$ ($[-1,1]$ aralığındaki her noktada).

---

### S10. Ara Değer ve Rolle Teoremiyle kübik denklemin tek kökünü kanıtlama ve bulma
_Sınava hazırlık seçkisi · 11–12. hafta · L’Hôpital, Rolle, ODT ve optimizasyon · 85_  
Yurt dışı · Alıştırma · EN · [OpenStax · Calculus Vol. 1, §4.4 Exercise 182](https://openstax.org/books/calculus-volume-1/pages/4-4-the-mean-value-theorem)

$x^3+4x+16=0$ denkleminin tam olarak bir reel kökü olduğunu Ara Değer Teoremi ve Rolle Teoremiyle kanıtla; ardından bu kökü bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $f(x)=x^3+4x+16$ polinomu tüm $\mathbb R$ üzerinde sürekli ve türevlenebilirdir. Varlık için $[-3,0]$ aralığında işaret değişimini kontrol et.
> 2. $$f(-3)=(-3)^3+4(-3)+16=-23<0,\qquad f(0)=16>0$$
> 3. Ara Değer Teoremi $(-3,0)$ açık aralığında $f(c)=0$ sağlayan en az bir reel kök bulunduğunu garanti eder.
> 4. Teklik için olmayana ergi uygula: $x_1<x_2$ gibi iki farklı reel kök olsaydı $f(x_1)=f(x_2)=0$ koşuluyla Rolle Teoremi $[x_1,x_2]$ üzerinde $f'(r)=0$ sağlayan bir $r\in(x_1,x_2)$ verirdi.
> 5. $$f'(x)=3x^2+4\ge 4>0\qquad(\forall x\in\mathbb R)$$
> 6. Türev hiçbir reel noktada sıfır olamadığından çelişki doğar; yani en fazla bir reel kök vardır. Şimdi tam sayı adaylarını deneyerek kökü bul: $f(-2)=(-2)^3+4(-2)+16=-8-8+16=0$. Teklik nedeniyle $x=-2$ yegâne reel köktür.
> 
> **Cevap:** Denklemin tam olarak bir reel kökü vardır ve bu kök $x=-2$’dir.

---

### S11. 45 m² malzeme ile üstü açık kare tabanlı kutuda hacim maksimizasyonu
_Sınava hazırlık seçkisi · 11–12. hafta · L’Hôpital, Rolle, ODT ve optimizasyon · 86_  
Yurt dışı · Alıştırma · EN · [Lamar · Calculus I §4.8 (Optimization) Problem 5](https://tutorial.math.lamar.edu/Problems/CalcI/Optimization.aspx)

Toplam $45\text{ m}^2$ malzeme kullanılarak üstü açık, kare tabanlı dik prizma biçiminde bir kutu yapılacaktır. Kutunun hacmini en büyük yapan taban kenarı $x$, yükseklik $h$ ve maksimum hacim $V_{\max}$ değerlerini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Taban kenarı $x>0$ ve yükseklik $h>0$ olsun. Kutu üstü açık olduğundan alan kısıtı $x^2+4xh=45$ biçimindedir; buradan $h$’yi çek ve fiziksel tanım aralığını belirle.
> 2. $$h=\frac{45-x^2}{4x},\qquad h>0\iff 0<x<3\sqrt{5}$$
> 3. Hacim fonksiyonunu yalnızca $x$ cinsinden yaz ve türevini al.
> 4. $$V(x)=x^2h=\frac{45}{4}x-\frac{1}{4}x^3,\qquad V'(x)=\frac{45}{4}-\frac{3}{4}x^2=\frac{3}{4}(15-x^2)$$
> 5. İzinli aralıktaki kritik nokta $V'(x)=0\iff x^2=15\iff x=\sqrt{15}\in(0,3\sqrt{5})$ olur.
> 6. İkinci türev $V''(x)=-\frac{3}{2}x$ her $x\in(0,3\sqrt{5})$ için kesin negatiftir (özellikle $V''(\sqrt{15})=-\frac{3\sqrt{15}}{2}<0$). Dolayısıyla $x=\sqrt{15}$ tek ve mutlak maksimumu verir.
> 7. $$h=\frac{45-15}{4\sqrt{15}}=\frac{15}{2\sqrt{15}}=\frac{\sqrt{15}}{2}\text{ m},\qquad V_{\max}=(\sqrt{15})^2\cdot\frac{\sqrt{15}}{2}=\frac{15\sqrt{15}}{2}\text{ m}^3$$
> 
> **Cevap:** $x=\sqrt{15}\text{ m}$, $h=\dfrac{\sqrt{15}}{2}\text{ m}$ ve $V_{\max}=\dfrac{15\sqrt{15}}{2}\text{ m}^3$.

## 🧩 Çözümlü örnekler (7)
### Ö1. L’Hôpital’i iki kez kontrol et
x→0 için (eˣ−1−x)/x² limitini bul.

> [!example]- Çözüm
> 1. Yerine koyunca 0/0; fonksiyonlar türevlenebilir, 2x delik çevrede sıfır değildir.
> 2. Bir uygulama sonrası oran (eˣ−1)/(2x) olur; hâlâ 0/0.
> 3. İkinci uygulamada oran eˣ/2 olur; yeni payda türevi 2 sıfır değildir.
> 4. Bu oran 1/2’ye gider; koşullar sağlandığı için özgün limit aynıdır.
> 
> **Sonuç:** 1/2

### Ö2. Kapalı aralıkta en büyük ve en küçük
f(x)=x³−3x fonksiyonunun [−2,2] üzerindeki mutlak ekstremumlarını bul.

> [!example]- Çözüm
> 1. Polinom kapalı aralıkta süreklidir; ekstremumlar alınır.
> 2. f′=3x²−3=3(x−1)(x+1); iç kritik sayılar −1 ve 1.
> 3. Uç ve kritik değerler: f(−2)=−2, f(−1)=2, f(1)=−2, f(2)=2.
> 4. Aynı ekstremum değerinin birden fazla noktada alınabileceğini koru.
> 
> **Sonuç:** Mutlak maksimum 2: x=−1,2. Mutlak minimum −2: x=−2,1.

### Ö3. Kuvvet belirsizliğinde logaritma
x→+∞ için (1+2/x)ˣ limitini bul.

> [!example]- Çözüm
> 1. İfade pozitif. Logaritması x ln(1+2/x) olur.
> 2. u=1/x al. Logaritmanın limiti u→0⁺ için ln(1+2u)/u olur.
> 3. Oran 0/0 biçimindedir. Türevlerin oranı 2/(1+2u) ve limiti 2’dir.
> 4. Logaritmadan asıl ifadeye üstel fonksiyonla dön.
> 
> **Sonuç:** e²

### Ö4. IVT ve Rolle ile tek kök ispatı
x⁵ + 2x + 1 = 0 denkleminin tüm reel sayılarda tam olarak bir reel kökü olduğunu kanıtla.
$$
f(-1)=-2<0<1=f(0)\ \text{(IVT)},\qquad f'(x)=5x^4+2\ge 2>0\ \text{(Rolle çelişkisi)}
$$

> [!example]- Çözüm
> 1. f(x) = x⁵ + 2x + 1 polinomdur, her yerde sürekli ve türevlenebilirdir.
> 2. Varlık (IVT): f(−1) = −1 − 2 + 1 = −2 < 0 ve f(0) = 1 > 0 olduğundan Ara Değer Teoremi (−1,0) aralığında en az 1 kök verir.
> 3. Teklik (Rolle): İki farklı a < b kökü olsaydı f(a) = f(b) = 0 koşuluyla Rolle Teoremi bir c ∈ (a,b) için f′(c) = 0 verirdi.
> 4. Ancak f′(x) = 5x⁴ + 2 ≥ 2 > 0 olduğundan f′ hiçbir noktada sıfır olamaz; bu çelişki ikinci bir kökü imkânsız kılar.
> 
> **Sonuç:** Denklemin tam olarak 1 reel kökü vardır.

### Ö5. ODT ile c noktası ve eşitsizlik
f(x) = x³ − x için [0,2] aralığında ODT’yi sağlayan c’yi bul ve |sin b − sin a| ≤ |b − a| eşitsizliğini göster.
$$
3c^2-1=\frac{6-0}{2-0}=3\Rightarrow c=\frac{2}{\sqrt3};\qquad |\sin b-\sin a|=|\cos c|\,|b-a|\le|b-a|
$$

> [!example]- Çözüm
> 1. Polinom [0,2]’de sürekli, (0,2)’de türevlenebilirdir. Ortalama eğim (f(2)−f(0))/(2−0) = (6−0)/2 = 3.
> 2. f′(c) = 3c² − 1 = 3 ⇒ c² = 4/3 ⇒ c ∈ (0,2) olduğundan c = 2/√3 bulunur.
> 3. Eşitsizlik için g(x) = sin x her yerde türevlenebilirdir; a < b için ODT ile sin b − sin a = (cos c)(b − a) olur.
> 4. |cos c| ≤ 1 olduğundan |sin b − sin a| ≤ |b − a| her a, b ∈ ℝ için sağlanır.
> 
> **Sonuç:** c = 2/√3 ve |sin b − sin a| ≤ |b − a|

### Ö6. 1^∞ belirsizliğinde logaritma ve L’Hôpital: (1 − 2/x)^(3x) · _orta_
lim[x→+∞] (1 − 2/x)^(3x) limitini logaritmik dönüşüm ve L’Hôpital kuralıyla hesapla.
$$
\ln y=\frac{3\ln(1-2/x)}{1/x}\ \xrightarrow{\text{L'Hôpital}}\ \lim_{x\to+\infty}\frac{-6}{1-2/x}=-6\ \Longrightarrow\ \lim_{x\to+\infty}\left(1-\frac2x\right)^{3x}=e^{-6}
$$

> [!example]- Çözüm
> 1. x > 2 için 1 − 2/x > 0 olduğundan y = (1 − 2/x)^(3x) > 0’dır ve x → +∞ iken 1^∞ belirsizliği oluşur.
> 2. İki tarafın doğal logaritmasını al ve 0/0 bölümüne çevir: ln y = 3x ln(1 − 2/x) = [3 ln(1 − 2/x)] / (1/x).
> 3. Pay ve payda 0’a gittiğinden L’Hôpital uygula: payın türevi 3·[1/(1 − 2/x)]·(2/x²) = 6/[x²(1 − 2/x)], paydanın türevi −1/x² olur.
> 4. Oran sadeleşince −6/(1 − 2/x) → −6 bulunur. Üstel fonksiyonun sürekliliğiyle asıl limit lim y = e⁻⁶ elde edilir.
> 
> **Sonuç:** e⁻⁶

### Ö7. Ortalama Değer Teoremi ile x/(1 + x) < ln(1 + x) < x ispatı · _zor_
Her x > 0 için x/(1 + x) < ln(1 + x) < x çift eşitsizliğini Ortalama Değer Teoremi ile kanıtla.
$$
\frac{\ln(1+x)-\ln 1}{x-0}=\frac{1}{1+c}\ (0<c<x),\qquad \frac{1}{1+x}<\frac{1}{1+c}<1\ \Longrightarrow\ \frac{x}{1+x}<\ln(1+x)<x
$$

> [!example]- Çözüm
> 1. Sabit bir x > 0 seç ve f(t) = ln(1 + t) fonksiyonunu [0, x] aralığında incele. 1 + t ≥ 1 > 0 olduğundan f, [0, x]’te sürekli ve (0, x)’te türevlenebilirdir; f′(t) = 1/(1 + t).
> 2. Ortalama Değer Teoremi gereği bir c ∈ (0, x) noktası için [f(x) − f(0)]/(x − 0) = f′(c) yani [ln(1 + x) − ln 1]/x = 1/(1 + c) sağlanır.
> 3. 0 < c < x olduğundan 1 < 1 + c < 1 + x eşitsizliği geçerlidir. Pozitif ifadelerin çarpmaya göre tersi alındığında yön değişir: 1/(1 + x) < 1/(1 + c) < 1.
> 4. Orta terim 1/(1 + c) = ln(1 + x)/x yerine yazılıp her taraf pozitif x ile çarpıldığında x/(1 + x) < ln(1 + x) < x ispatı tamamlanır.
> 
> **Sonuç:** Her x > 0 için x/(1 + x) < ln(1 + x) < x sağlanır

## 📝 Test soruları (12)
### T1. L’Hôpital’in doğrudan uygulanabildiği belirsizlik çiftleri hangileridir? · _kolay_
A) 0·∞ ve 1^∞  
B) ∞−∞ ve 0⁰  
C) 0/0 ve ∞/∞  
D) 1/0 ve 0/1

> [!success]- Cevap
> **C) 0/0 ve ∞/∞** — Teorem uygun koşullarda bölüm biçimindeki 0/0 veya sonsuz büyüklükler oranına uygulanır; diğer biçimler önce dönüştürülür.

### T2. f(x)=|x| için x=0 hangi tür adaydır? · _kolay_
A) Tanım dışı nokta  
B) Türev yokken tanımlı bir kritik sayı  
C) Türevi sıfır olan nokta  
D) Düşey asimptot

> [!success]- Cevap
> **B) Türev yokken tanımlı bir kritik sayı** — f(0)=0 tanımlıdır fakat türev yoktur. Bu nedenle kritik sayıdır ve ayrıca minimum noktasıdır.

### T3. ODT’nin süreklilik ve türevlenebilirlik varsayımlarına ek olarak Rolle hangi koşulu ister? · _orta_
A) f(a)=f(b)  
B) f′(a)=f′(b)  
C) f(a)=0  
D) Fonksiyonun çift olması

> [!success]- Cevap
> **A) f(a)=f(b)** — Uç değerlerin eşitliği ortalama eğimi sıfır yapar. Bu durumda ODT sonucu yatay teğet veren Rolle sonucudur.

### T4. (x+sin x)/x için x→+∞ limiti nedir? · _zor_
A) Yoktur  
B) 0  
C) 1  
D) +∞

> [!success]- Cevap
> **C) 1** — 1+sin(x)/x biçiminde ayır. |sin(x)/x|≤1/x olduğu için salınan terim sıfıra gider.

### T5. Bir denklemin en fazla 1 kökü olduğunu Rolle Teoremi ile nasıl gösterirsin? · _zor_
A) f(a)f(b) < 0 bularak  
B) İki kök varsayıp arada f′(c) = 0 çıkararak f′ > 0 ile çelişki kurarak  
C) L’Hôpital uygulayarak  
D) f″ > 0 bularak

> [!success]- Cevap
> **B) İki kök varsayıp arada f′(c) = 0 çıkararak f′ > 0 ile çelişki kurarak** — IVT en az 1 kök verir; iki kök varsayımı Rolle gereği f′(c) = 0 üretir, f′’nin hiç sıfır olmaması teklik kanıtıdır.

### T6. x→0⁺ için xˣ limiti kaçtır? · _orta_
A) 0  
B) e  
C) 1  
D) Yoktur

> [!success]- Cevap
> **C) 1** — ln y = x ln x = ln x / (1/x) → −∞/∞; L’Hôpital ile (1/x)/(−1/x²) = −x → 0 bulunur. Sonuç e⁰ = 1.

### T7. lim[x→0] (e^(3x) − 1) / (2x) limiti kaçtır? · _kolay_
A) 3/2  
B) 1/2  
C) 3  
D) 0

> [!success]- Cevap
> **A) 3/2** — 0/0 belirsizliğinde pay ve payda ayrı türevlenir: lim[x→0] (3e^(3x))/2 = 3/2.

### T8. lim[x→1] (x² + 2) / (x + 1) limitini hesaplarken L’Hôpital kuralı neden uygulanamaz? · _kolay_
A) Paydanın türevi 0 olduğu için  
B) 0/0 veya ∞/∞ belirsizliği yoktur; doğrudan yerine koyma 3/2 verir  
C) Fonksiyon x = 1’de türevlenemediği için  
D) Limiti sonsuz olduğu için

> [!success]- Cevap
> **B) 0/0 veya ∞/∞ belirsizliği yoktur; doğrudan yerine koyma 3/2 verir** — x = 1 konulduğunda 3/2 elde edilir; 0/0 veya ∞/∞ belirsizliği yoktur. Kural hatalı uygulanırsa 2x/1 → 2 yanlış sonucu çıkar.

### T9. lim[x→0] (1 + 4x)^(1/x) limiti kaçtır? · _orta_
A) 4  
B) 1  
C) e⁴  
D) e^(1/4)

> [!success]- Cevap
> **C) e⁴** — 1^∞ belirsizliğinde ln y = ln(1 + 4x)/x (0/0) yazılır. L’Hôpital ile 4/(1 + 4x) → 4 bulunduğundan asıl limit e⁴ olur.

### T10. f(x) = x³ − 3x² + 2 fonksiyonunun [−1, 4] kapalı aralığındaki mutlak maksimum değeri kaçtır? · _orta_
A) 2  
B) −2  
C) 16  
D) 18

> [!success]- Cevap
> **D) 18** — Kritik sayılar f′(x) = 3x(x − 2) = 0 denkleminden x = 0 ve x = 2’dir. Uçlarla birlikte f(−1) = −2, f(0) = 2, f(2) = −2, f(4) = 18 karşılaştırılır; mutlak maksimum sağ uç noktada 18’dir.

### T11. f(x) = 1 − x^(2/3) fonksiyonu [−1, 1] aralığında f(−1) = f(1) = 0 sağladığı hâlde (−1, 1) içinde f′(c) = 0 olan hiçbir c yoktur. Bunun nedeni ve [−1, 1]’deki mutlak maksimumu hangisidir? · _zor_
A) Rolle’ün açık aralıkta türevlenebilirlik şartı x = 0’da bozulur; mutlak maksimum x = 0’da 1’dir  
B) Fonksiyon x = 0’da süreksiz olduğu için mutlak maksimumu yoktur  
C) Rolle Teoremi bu fonksiyonda geçersizdir ve mutlak maksimum uç noktalarda 0’dır  
D) f′(0) = 0 olduğu için aslında çelişki yoktur

> [!success]- Cevap
> **A) Rolle’ün açık aralıkta türevlenebilirlik şartı x = 0’da bozulur; mutlak maksimum x = 0’da 1’dir** — f(x) = 1 − x^(2/3) fonksiyonu [−1, 1]’de süreklidir (mutlak ekstremum alır) fakat f′(x) = −2/(3x^(1/3)) sıfırda tanımsızdır; bu yüzden Rolle’ün (−1, 1) türevlenebilirlik koşulu sağlanmaz. Mutlak maksimum, türevsiz kritik nokta x = 0’da f(0) = 1 olarak alınır.

### T12. Tüm ℝ üzerinde türevlenebilir bir f fonksiyonu için f(1) = 4 ve her x ∈ [1, 5] için 2 ≤ f′(x) ≤ 3 sağlanıyor. Ortalama Değer Teoremi ile f(5) için elde edilen en dar kesin aralık hangisidir? · _zor_
A) [6, 7]  
B) [8, 12]  
C) [14, 19]  
D) [12, 16]

> [!success]- Cevap
> **D) [12, 16]** — Ortalama Değer Teoremi gereği bir c ∈ (1, 5) için f(5) − f(1) = 4 f′(c) olur. 2 ≤ f′(c) ≤ 3 eşitsizliği 4 ile çarpılıp f(1) = 4 eklendiğinde 12 ≤ f(5) ≤ 16 bulunur.
