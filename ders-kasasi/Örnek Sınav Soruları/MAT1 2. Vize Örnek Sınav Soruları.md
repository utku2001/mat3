---
ders: MAT1
sinav: 2. Vize
tags: [mat1, sorular, ornek-sinav]
olusturma: 2026-12-01
---
# MAT1 2. Vize Örnek Sınav Soruları

> [!note] Bu sorular nereden geliyor?
> Türk ve yabancı üniversitelerin çıkmış vize/final, quiz ve örnek sınavlarından seçildi ve Türkçeye çevrildi. **Hiçbiri YTÜ çıkmış sorusu değildir.** Her sorunun altında kaynak PDF bağlantısı var. Çözümler bu not için yazıldı; kaynakta resmî cevap varsa karşılaştırıldı. Sınav kapsamı için hocanın duyurusu esastır.
> Önce kendin dene; çözümler katlı. Çözdüğün soruları [[Çözülen Sorular]] tablosuna ekle. Tüm liste: [[Örnek Sınav Soruları]]

**Toplam 70 soru**
- [[MAT1-08 Üstel, logaritmik ve ters fonksiyonlar]]: 25 soru
- [[MAT1-09 Belirsizlikler, ekstremum ve teoremler]]: 45 soru

## 08 Üstel, logaritmik ve ters fonksiyonlar

> Modül: [[MAT1-08 Üstel, logaritmik ve ters fonksiyonlar]] · Bu modülün kendi soruları: [[MAT1-08 Sorular ve örnekler]]

### S1. $e^x-e^{-x}$ fonksiyonunun tersi ve türevi
_Konu: Ters fonksiyonun türevi, hiperbolik fonksiyon · Zorluk: Orta_  
Yabancı · Çıkmış vize · [UBC · MATH 100 (Sec. 105), 2010 Güz Midterm, Soru 4](https://personal.math.ubc.ca/~lior/teaching/1011/100_F10/100_MT2.soln.pdf#page=6)

$f(x)=e^x-e^{-x}$ olsun.

a) $(f'(x))^2=4+(f(x))^2$ olduğunu doğrulayın.  
b) $f$'nin ters fonksiyonu olduğunu gösterin.  
c) $x=g(y)$ ters fonksiyon olsun. $g'(y)$ için $x$ ve $y$ cinsinden bir formül bulun.  
d) $g'(y)$ için yalnızca $y$ içeren bir formül bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. $f'(x)=e^x+e^{-x}$. $e^x e^{-x}=1$ olduğundan
> $$ (f')^2=e^{2x}+2+e^{-2x},\qquad f^2=e^{2x}-2+e^{-2x}\ \Rightarrow\ (f')^2-f^2=4. $$
> 2. Her $x$ için $e^{\pm x}>0$, dolayısıyla $f'(x)=e^x+e^{-x}>0$. $f$ kesin artandır, yani bire birdir ve tersi vardır.
> 3. Ters fonksiyonun türevi kuralından ($y=f(x)$):
> $$ g'(y)=\frac{1}{f'(x)}=\frac{1}{e^x+e^{-x}}. $$
> 4. (a)'dan $f'(x)=+\sqrt{4+f(x)^2}=\sqrt{4+y^2}$ ($f'>0$ olduğu için pozitif kök alınır). Buradan:
> $$ g'(y)=\frac{1}{\sqrt{4+y^2}}. $$
> 5. Kontrol: $f(x)=2\sinh x$ olduğundan $g(y)=\operatorname{arsinh}(y/2)=\ln\!\big(\tfrac y2+\sqrt{\tfrac{y^2}{4}+1}\big)$ olur. Bunun türevi de $\dfrac{1}{\sqrt{4+y^2}}$ çıkar.
>
> **Cevap:** $g'(y)=\dfrac{1}{e^x+e^{-x}}=\dfrac{1}{\sqrt{4+y^2}}$ (kaynaktaki resmi çözümle aynı).

---

### S2. $\ln(x+1)-\ln x$: limit ve ters fonksiyon
_Konu: Logaritma, ters fonksiyon bulma · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Northwestern University · MATH 220, 2018 Güz Midterm 2, Soru 4](https://sites.math.northwestern.edu/scg479/courses/exams/220-midterm2-fa18.pdf#page=5)

$f(x)=\ln(x+1)-\ln x$ olsun.

a) $\displaystyle\lim_{x\to\infty} f(x)$ limitini hesaplayın.  
b) Ters fonksiyon $f^{-1}$'i bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. Tanım kümesi $x>0$. Logaritma kuralıyla $f(x)=\ln\dfrac{x+1}{x}=\ln\!\left(1+\dfrac1x\right)$.
> 2. $x\to\infty$ iken $1+\frac1x\to1$ olur. $\ln$ sürekli olduğundan
> $$ \lim_{x\to\infty}f(x)=\ln 1=0. $$
> 3. $y=\ln(1+1/x)$ eşitliğini $x$ için çözelim: $e^y=1+\dfrac1x\Rightarrow x=\dfrac{1}{e^y-1}$.
> 4. $x>0$ iken $1+1/x\in(1,\infty)$ olduğundan $f$'nin görüntü kümesi $(0,\infty)$'dur. Bu, $f^{-1}$'in tanım kümesidir.
>
> **Cevap:** a) $0$. b) $f^{-1}(x)=\dfrac{1}{e^x-1}$, $x>0$.

---

### S3. $\arcsin(e^{-x})$ fonksiyonunun türevi
_Konu: Ters trigonometrik fonksiyonların türevi · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Northwestern University · MATH 220, 2018 Güz Midterm 2, Soru 6(a)](https://sites.math.northwestern.edu/scg479/courses/exams/220-midterm2-fa18.pdf#page=7)

$f(x)=\arcsin(e^{-x})$ fonksiyonunun türevini hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. $\arcsin u$ yalnızca $|u|\le1$ için tanımlı. $e^{-x}\le1\iff x\ge0$, yani tanım kümesi $[0,\infty)$. Türev $x>0$ için vardır.
> 2. $(\arcsin u)'=\dfrac{u'}{\sqrt{1-u^2}}$ ve $u=e^{-x}$, $u'=-e^{-x}$:
> $$ f'(x)=\frac{-e^{-x}}{\sqrt{1-e^{-2x}}}. $$
> 3. İstenirse pay ve paydayı $e^{x}$ ile çarparak sadeleştirilebilir: $f'(x)=-\dfrac{1}{\sqrt{e^{2x}-1}}$.
>
> **Cevap:** $f'(x)=-\dfrac{e^{-x}}{\sqrt{1-e^{-2x}}}=-\dfrac{1}{\sqrt{e^{2x}-1}}$, $x>0$.

---

### S4. Tablodan bileşke, $\cos^{-1}$ ve $f^{-1}$ türevleri
_Konu: Ters fonksiyonun türevi, $\arccos$ türevi · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Cornell University · MATH 1110, 2013 Güz Prelim 2, Soru 4](https://pi.math.cornell.edu/~apatotski/math%201110/Prelim2_Fall2013.pdf#page=6)

$f$ ve $g$ türevlenebilir fonksiyonlar ve $f$ bire bir. Tablo:

| $x$ | $f(x)$ | $g(x)$ | $f'(x)$ | $g'(x)$ |
|---|---|---|---|---|
| $-2$ | $-6$ | $1/2$ | $10$ | $-7$ |
| $-1$ | $-2$ | $0$ | $3$ | $1$ |
| $0$ | $2$ | $-1$ | $1/3$ | $4$ |
| $1$ | $5/2$ | $-4$ | $8$ | $2$ |
| $2$ | $11$ | $3$ | $2$ | $5$ |

Aşağıdaki fonksiyonların verilen noktadaki türevlerini bulun:

a) $h(x)=g(f(x))$, $x=-1$'de  
b) $j(x)=\dfrac{\cos^{-1}(x)}{g(x)}$, $x=0$'da  
c) $p(x)=\sqrt{f^{-1}(x)+1}$, $x=2$'de

(Not: Kaynak PDF'in metninden kök işaretinin kapsamı tam okunamadı. Burada türevi tanımlı olan yorum $\sqrt{f^{-1}(x)+1}$ alındı.)

> [!example]- Çözüm (önce kendin dene)
> 1. (a) Zincir kuralı: $h'(-1)=g'(f(-1))\,f'(-1)=g'(-2)\cdot 3=(-7)(3)=-21$.
> 2. (b) $(\cos^{-1}x)'=-\dfrac{1}{\sqrt{1-x^2}}$. Bölüm kuralı:
> $$ j'(x)=\frac{-\frac{1}{\sqrt{1-x^2}}\,g(x)-\cos^{-1}(x)\,g'(x)}{g(x)^2}. $$
> $x=0$'da $g(0)=-1$, $g'(0)=4$, $\cos^{-1}0=\pi/2$:
> $$ j'(0)=\frac{(-1)(-1)-\frac{\pi}{2}\cdot4}{(-1)^2}=1-2\pi. $$
> 3. (c) $f(0)=2$ olduğundan $f^{-1}(2)=0$. Ters fonksiyonun türevi: $(f^{-1})'(2)=\dfrac{1}{f'(0)}=\dfrac{1}{1/3}=3$.
> 4. $p'(x)=\dfrac{(f^{-1})'(x)}{2\sqrt{f^{-1}(x)+1}}\Rightarrow p'(2)=\dfrac{3}{2\sqrt{0+1}}=\dfrac32$.
>
> **Cevap:** a) $-21$ b) $1-2\pi$ c) $3/2$

---

### S5. $y=x^{(2^x)}$ fonksiyonunun türevi
_Konu: Logaritmik türev, $a^x$ türevi · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Cornell University · MATH 1110, 2013 Güz Prelim 2, Soru 1(d)](https://pi.math.cornell.edu/~apatotski/math%201110/Prelim2_Fall2013.pdf#page=3)

$x>0$ için $y=x^{(2^x)}$ olsun (üs, $2$'nin $x$'inci kuvveti). $\dfrac{dy}{dx}$'i bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. Hem taban hem üs değişken olduğundan logaritmik türev kullanılır: $\ln y=2^x\ln x$.
> 2. Her iki tarafın türevi alınır. $(2^x)'=2^x\ln2$ olduğunu kullanalım:
> $$ \frac{y'}{y}=2^x\ln 2\,\ln x+\frac{2^x}{x}. $$
> 3. $y$ ile çarpılır:
> $$ y'=x^{(2^x)}\,2^x\left(\ln2\,\ln x+\frac1x\right). $$
>
> **Cevap:** $\dfrac{dy}{dx}=x^{(2^x)}\,2^x\left(\ln 2\ln x+\dfrac1x\right)$

---

### S6. $(1+\sin^2x)^{\cos x}$ fonksiyonunun $\pi/2$'deki türevi
_Konu: Logaritmik türev · Zorluk: Orta_  
Yabancı · Çıkmış vize · [University of Toronto · MAT186H1F, 2017 Güz Term Test 2, Soru 2(b)](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov17.pdf#page=3)

$G(x)=(1+\sin^2x)^{\cos x}$ ise $G'(\pi/2)$'yi bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. $\ln G=\cos x\,\ln(1+\sin^2x)$.
> 2. Türev alınır:
> $$ \frac{G'}{G}=-\sin x\,\ln(1+\sin^2x)+\cos x\cdot\frac{2\sin x\cos x}{1+\sin^2x}. $$
> 3. $x=\pi/2$'de $\sin=1$, $\cos=0$, $G(\pi/2)=(1+1)^0=1$.
> 4. $G'(\pi/2)=1\cdot\big(-1\cdot\ln2+0\big)=-\ln2$.
>
> **Cevap:** $G'(\pi/2)=-\ln 2$ (kaynaktaki çözümle aynı).

---

### S7. $y=(1/x)^{\ln x}$ fonksiyonunun türevi
_Konu: Logaritmik türev · Zorluk: Kolay_  
Türkiye · Çıkmış vize · [Marmara Üniversitesi · MATH 101/1001 Calculus I, 2016 Güz Midterm-2, Problem 5](https://taylansengul.github.io/home/files/calc1%2016%20exam2.pdf#page=3)

$y=\left(\dfrac1x\right)^{\ln x}$ ise $\dfrac{dy}{dx}$'i bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. $x>0$. Logaritma alınır: $\ln y=\ln x\cdot\ln(1/x)=\ln x\cdot(-\ln x)=-(\ln x)^2$.
> 2. Türev alınır: $\dfrac{y'}{y}=-2\ln x\cdot\dfrac1x$.
> 3. Sonuç:
> $$ y'=-\frac{2\ln x}{x}\left(\frac1x\right)^{\ln x}=-2\ln x\;x^{-\ln x-1}. $$
>
> **Cevap:** $\dfrac{dy}{dx}=-\dfrac{2\ln x}{x}\left(\dfrac1x\right)^{\ln x}$

---

### S8. Telefon teli üzerinde kedi ve sincap: ters hiperbolik sinüs ile ilişkili oran
_Konu: Ters hiperbolik fonksiyonlar, ilişkili oranlar · Zorluk: Zor_  
Yabancı · Çıkmış final · [UC Berkeley · Math 1A, 2008 Bahar Final (Wilkening, Version A), Soru 10](https://math.berkeley.edu/~wilken/1B.F08/final1A.pdf#page=2)

Bir kedi, sincabı yakalamak için telefon direğine tırmanır; sincap ise zincir eğrisi (catenary) biçimindeki telefon teli boyunca koşarak kaçar. Konumları (metre cinsinden) şöyledir:

$$x_{kedi}(t)=-4,\qquad y_{kedi}(t)=2+t,$$
$$x_{s}(t)=10\sinh^{-1}\!\Big(\frac{t}{10}\Big),\qquad y_{s}(t)=10\cosh\!\Big(\frac{x_{s}(t)}{10}\Big)-5=-5+10\sqrt{1+\Big(\frac{t}{10}\Big)^{2}}.$$

Kedi ile sincap arasındaki uzaklık $s$ olsun. $t=0$ anında $s$'nin değişim hızını bulunuz. (İpucu: $s^2=x^2+y^2$, $x=x_s-x_{kedi}$, $y=y_s-y_{kedi}$.)

> [!example]- Çözüm (önce kendin dene)
> 1. $t=0$ anındaki konumlar: $x_s(0)=10\sinh^{-1}0=0$, $y_s(0)=10\cdot1-5=5$; kedi $(-4,\,2)$ noktasında. Buna göre $x=0-(-4)=4$, $y=5-2=3$ ve $s=\sqrt{4^2+3^2}=5$.
> 2. $s^2=x^2+y^2$ ifadesini $t$'ye göre türetiriz (neden: $s$ doğrudan değil, karesi üzerinden ilişkili): $\;s\,s'=x\,x'+y\,y'.$
> 3. $\dfrac{d}{du}\sinh^{-1}u=\dfrac1{\sqrt{1+u^2}}$ olduğundan
> $$x_s'(t)=10\cdot\frac{1}{10}\cdot\frac{1}{\sqrt{1+(t/10)^2}}=\frac{1}{\sqrt{1+(t/10)^2}}\;\Rightarrow\;x_s'(0)=1.$$
> Kedinin $x$ konumu sabit olduğundan $x'=x_s'-0=1$.
> 4. $y_s'(t)=10\cdot\dfrac{1}{2\sqrt{1+(t/10)^2}}\cdot\dfrac{2t}{100}=\dfrac{t/10}{\sqrt{1+(t/10)^2}}\Rightarrow y_s'(0)=0$ ve $y_{kedi}'=1$ olduğundan $y'=0-1=-1$.
> 5. Yerine koyarsak: $5\,s'=4\cdot1+3\cdot(-1)=1\Rightarrow s'(0)=\dfrac15.$
>
> **Tuzak:** $y_s$ için $\cosh(\sinh^{-1}u)=\sqrt{1+u^2}$ sadeleştirmesini soru zaten veriyor; yine de $y_{kedi}'=+1$ olduğundan $y'=y_s'-y_{kedi}'$ işaretini ($-1$) yanlış yazmak çok yaygın. Ayrıca $s'$ için $5$'e bölmeyi (yani $s\,s'=\dots$ denkleminden $s'$'yi çekmeyi) unutmayın.
>
> **Cevap:** $\dfrac{ds}{dt}\Big|_{t=0}=\dfrac15=0{,}2$ m/s (uzaklık artıyor).

---

### S9. $x\to\infty$ için $\tanh$ ve $\arctan$ oranının limiti
_Konu: Hiperbolik ve ters trigonometrik fonksiyonlar, L'Hôpital · Zorluk: Zor_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 1A, 2008 Bahar Sample Midterm 2 (Wilkening), Soru 6](https://math.berkeley.edu/~wilken/1A.S08/mid2sample1.pdf#page=1)

Aşağıdaki limiti hesaplayınız:
$$\lim_{x\to\infty}\frac{\tanh x-1}{\tan^{-1}x-\pi/2}.$$

> [!example]- Çözüm (önce kendin dene)
> 1. Pay: $\tanh x-1=\dfrac{e^{x}-e^{-x}}{e^{x}+e^{-x}}-1=\dfrac{-2e^{-x}}{e^{x}+e^{-x}}\to0$. Payda: $\tan^{-1}x\to\pi/2$ olduğundan $\tan^{-1}x-\pi/2\to0$. Yani $\dfrac00$ belirsizliği; L'Hôpital uygulanabilir (neden: iki fonksiyon da türevlenebilir ve paydanın türevi $\neq0$).
> 2. Türevler: $(\tanh x)'=\operatorname{sech}^2x=\dfrac1{\cosh^2x}$, $(\tan^{-1}x)'=\dfrac{1}{1+x^2}$. Böylece
> $$L=\lim_{x\to\infty}\frac{1/\cosh^2x}{1/(1+x^2)}=\lim_{x\to\infty}\frac{1+x^2}{\cosh^2x}.$$
> 3. Bu kez $\dfrac\infty\infty$. Bir daha L'Hôpital: $\dfrac{2x}{2\cosh x\sinh x}=\dfrac{2x}{\sinh 2x}$, tekrar $\dfrac\infty\infty$ ve bir kez daha: $\dfrac{2}{2\cosh 2x}\to0$.
> 4. Doğrulama (L'Hôpital'siz): $\cosh^2x\ge e^{2x}/4$ olduğundan $0<\dfrac{1+x^2}{\cosh^2x}\le\dfrac{4(1+x^2)}{e^{2x}}\to0$ (üstel, polinomdan hızlı büyür). Ayrıca $\tanh x-1\sim-2e^{-2x}$, $\tan^{-1}x-\pi/2=-\tan^{-1}(1/x)\sim-1/x$ olduğundan oran $\sim 2xe^{-2x}\to0$.
>
> **Tuzak:** "$\tanh x\to1$ ve $\tan^{-1}x\to\pi/2$, yani oran $1$ civarıdır" demek; payda ve pay ayrı ayrı $0$'a gidiyor. Ayrıca $\operatorname{sech}^2x$ türevini ($-\operatorname{sech}x\tanh x$ ile karıştırarak) yanlış yazmak.
>
> **Cevap:** $0$

---

### S10. $y=x^{1/x}$ eğrisi: logaritmik türev ve limitler
_Konu: Logaritmik türev, $\ln x/x$ analizi, eğri çizimi · Zorluk: Zor_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 1A, 2009 Midterm 2 (Borcherds; çözüm dosyası), Soru 10](https://math.berkeley.edu/~ianagol/1A.F11/1Amid22009solutions.pdf#page=3)

$x>0$ için $y=x^{1/x}$ eğrisini çiziniz. Bunun için artan/azalan olduğu aralıkları, yerel ekstremumları ve $x\to0^+$, $x\to\infty$ limitlerini bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. Hem taban hem üs $x$'e bağlı olduğundan $y=e^{(\ln x)/x}$ yazarız (ya da iki tarafın $\ln$'ini alırız): $\ln y=\dfrac{\ln x}{x}$.
> 2. Türev: $\dfrac{y'}{y}=\dfrac{\frac1x\cdot x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2}\;\Rightarrow\; y'=x^{1/x}\,\dfrac{1-\ln x}{x^2}.$
> 3. $x^{1/x}>0$ ve $x^2>0$ olduğundan $y'$'nin işareti $1-\ln x$'in işaretidir: $0<x<e$ için $y'>0$ (artan), $x>e$ için $y'<0$ (azalan). Dolayısıyla $x=e$'de yerel (ve genel) maksimum var: $y(e)=e^{1/e}\approx1{,}445$.
> 4. $x\to\infty$: $\ln y=\dfrac{\ln x}{x}\to0$ (L'Hôpital: $\dfrac{1/x}{1}\to0$), yani $y\to e^0=1$; $y=1$ yatay asimptot.
> 5. $x\to0^+$: $\ln x\to-\infty$ ve $1/x\to+\infty$ olduğundan $\dfrac{\ln x}{x}\to-\infty$ (belirsizlik yok), dolayısıyla $y\to e^{-\infty}=0$.
> 6. Ek bilgi: $y(1)=1$; $x<1$ için $\ln x<0\Rightarrow y<1$, $x>1$ için $y>1$. Grafik $(0,0)$'dan başlar, $x=1$'de $1$'i kesip $x=e$'de $e^{1/e}$'ye çıkar ve sonra $1$'e doğru yavaşça düşer.
>
> **Tuzak:** $x\to0^+$ için "$0^\infty$" biçimini $1$ ya da belirsiz sanmak; burada $\frac{\ln x}{x}\to-\infty$ doğrudan görüldüğü için limit $0$'dır. Ayrıca $y'$'yi $y'=\frac1x x^{1/x-1}$ gibi kuvvet kuralıyla yazmak yanlıştır (üs sabit değil).
>
> **Cevap:** $(0,e)$'de artan, $(e,\infty)$'da azalan; maksimum $(e,e^{1/e})$; $\lim_{x\to0^+}y=0$, $\lim_{x\to\infty}y=1$.

---

### S11. Tersin ikinci türevi ve $\tanh$ fonksiyonunun tersi
_Konu: Ters fonksiyonun türevi (soyut veriler), ters hiperbolik fonksiyon · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Oklahoma Üniversitesi · Honors Calculus II (2423-001), 2002 Güz Midterm II (çözümlü kopya), Soru 3](https://math.ou.edu/~nbrady/teaching/f02-2423/aM2.pdf#page=3)

(a) $y=\tanh x=\dfrac{e^{x}-e^{-x}}{e^{x}+e^{-x}}$ fonksiyonunun tersini bulunuz (tanım kümesini de belirtiniz).

(b) $f$ türevlenebilir ve bir $g$ tersine sahip olsun; $f(2)=3$, $f'(2)=4$, $f''(2)=7$ olduğuna göre $g'(3)$ ve $g''(3)$ değerlerini bulunuz.

> [!example]- Çözüm (önce kendin dene)
> **(a)** 1. $x$ ile $y$'nin yerini değiştiririz: $x=\dfrac{e^{y}-e^{-y}}{e^{y}+e^{-y}}$. Paydayı kaldırıp $e^{y}$ ile çarparız: $x(e^{2y}+1)=e^{2y}-1$.
> 2. $e^{2y}$'yi yalnız bırakırız: $1+x=e^{2y}(1-x)\Rightarrow e^{2y}=\dfrac{1+x}{1-x}$. Bu ancak $\dfrac{1+x}{1-x}>0$, yani $-1<x<1$ için çözülebilir (neden: $\tanh$ değer kümesi $(-1,1)$'dir).
> 3. $\ln$ alınır: $\tanh^{-1}x=\dfrac12\ln\dfrac{1+x}{1-x},\;-1<x<1.$
>
> **(b)** 1. $f(g(x))=x$ ifadesini türetiriz: $f'(g(x))\,g'(x)=1\Rightarrow g'(x)=\dfrac{1}{f'(g(x))}$.
> 2. $f(2)=3$ olduğundan $g(3)=2$; böylece $g'(3)=\dfrac{1}{f'(2)}=\dfrac14$.
> 3. $g'(x)=\big(f'(g(x))\big)^{-1}$ ifadesini bir kez daha türetiriz (zincir kuralı):
> $$g''(x)=-\frac{f''(g(x))\,g'(x)}{\big(f'(g(x))\big)^2}=-\frac{f''(g(x))}{\big(f'(g(x))\big)^3}.$$
> 4. $x=3$: $g''(3)=-\dfrac{f''(2)}{(f'(2))^3}=-\dfrac{7}{64}.$
>
> **Tuzak:** $g''$'yi bulurken $g'$'nin içindeki $g(x)$'in de türetilmesi gerektiğini ($g'(x)$ çarpanı) unutmak. Paydanın $(f')^2$ değil $(f')^3$ çıktığına dikkat: bir $f'$ çarpanı $g'(x)=1/f'(g(x))$'ten gelir.
>
> **Cevap:** (a) $\tanh^{-1}x=\tfrac12\ln\frac{1+x}{1-x}$, $(-1,1)$. (b) $g'(3)=\tfrac14$, $g''(3)=-\tfrac7{64}$.

---

### S12. $e^{\pi}$ mi, $\pi^{e}$ mi büyük? ($\ln x/x$ ile)
_Konu: Logaritmik fonksiyon, monotonluk ile karşılaştırma · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Oklahoma Üniversitesi · Honors Calculus II (2423-001), 2002 Güz Midterm II (çözümlü kopya), Soru 4](https://math.ou.edu/~nbrady/teaching/f02-2423/aM2.pdf#page=4)

$x>0$ için $h(x)=\dfrac{\ln x}{x}$ olsun.

(a) $0<x<e$ için $h'(x)>0$ olduğunu gösteriniz.
(b) $x>e$ için $h'(x)<0$ olduğunu gösteriniz.
(c) $(e,h(e))$ noktası $h$ için yerel maksimum mudur, yerel minimum mudur?
(d) $e^{\pi}$ ve $\pi^{e}$ sayılarından hangisi daha büyüktür? (İpucu: önceki şıklarla ilgili.)

> [!example]- Çözüm (önce kendin dene)
> 1. $h'(x)=\dfrac{\frac1x\cdot x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2}$. Payda her zaman pozitif olduğundan işareti $1-\ln x$ belirler.
> 2. (a) $1-\ln x>0\iff x<e$ ($\ln$ artan olduğundan). (b) $1-\ln x<0\iff x>e$.
> 3. (c) $h'$ işaret değiştirmeden önce $+$, sonra $-$: $x=e$'de **yerel maksimum** (hatta $h(e)=1/e$ genel maksimum).
> 4. (d) $h$, $[e,\infty)$ üzerinde kesin azalan; $e<\pi$ olduğundan $h(e)>h(\pi)$:
> $$\frac{\ln e}{e}>\frac{\ln\pi}{\pi}.$$
> İki yanı pozitif $e\pi$ ile çarparsak (eşitsizlik yönü değişmez): $\pi\ln e>e\ln\pi\iff\ln(e^{\pi})>\ln(\pi^{e}).$
> 5. $\exp$ artan olduğundan her iki yana uygulanır: $e^{\pi}>\pi^{e}$ (sayısal kontrol: $e^\pi\approx23{,}14$, $\pi^e\approx22{,}46$).
>
> **Tuzak:** $e$ ve $\pi$'nin $h$'nin **azalan** olduğu bölgede ($x\ge e$) olduğunu belirtmeden karşılaştırmak; ayrıca $\ln$'ı ya da $\exp$'i uygularken işlemin artan olduğunu (yönün değişmediğini) söylemeyi atlamak.
>
> **Cevap:** (c) yerel maksimum; (d) $e^{\pi}>\pi^{e}$.

---

### S13. $\left(\dfrac{\sin x}{x}\right)^{1/x^{2}}$ limiti ($1^\infty$ belirsizliği)
_Konu: Logaritmik limit, L'Hôpital · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Oklahoma Üniversitesi · Honors Calculus II (2423-001), 2002 Güz Midterm II (çözümlü kopya), Bonus soru](https://math.ou.edu/~nbrady/teaching/f02-2423/aM2.pdf#page=6)

Aşağıdaki limiti hesaplayınız:
$$\lim_{x\to0}\Big(\frac{\sin x}{x}\Big)^{1/x^{2}}.$$

> [!example]- Çözüm (önce kendin dene)
> 1. $x\to0$ için taban $1$'e, üs $+\infty$'a gider: $1^\infty$ belirsizliği. $y=\Big(\dfrac{\sin x}{x}\Big)^{1/x^2}$ alıp $\ln y=\dfrac{\ln(\sin x/x)}{x^2}$ limitini inceleriz ($\dfrac00$ biçimi).
> 2. L'Hôpital: pay türevi $\dfrac{\cos x}{\sin x}-\dfrac1x=\dfrac{x\cos x-\sin x}{x\sin x}$, payda türevi $2x$:
> $$\lim\frac{x\cos x-\sin x}{2x^{2}\sin x}\quad(\tfrac00).$$
> 3. Tekrar L'Hôpital: pay türevi $\cos x-x\sin x-\cos x=-x\sin x$; payda türevi $4x\sin x+2x^2\cos x$:
> $$\lim_{x\to0}\frac{-x\sin x}{4x\sin x+2x^{2}\cos x}=\lim_{x\to0}\frac{-\sin x}{4\sin x+2x\cos x}.$$
> 4. $x$'e bölersek: $\dfrac{-\frac{\sin x}{x}}{4\frac{\sin x}{x}+2\cos x}\to\dfrac{-1}{4+2}=-\dfrac16.$
> 5. Yani $\ln y\to-\tfrac16$ ve $y=e^{\ln y}\to e^{-1/6}$. (Seri ile kontrol: $\ln\frac{\sin x}{x}=-\frac{x^2}{6}+O(x^4)$.)
>
> **Tuzak:** "$1^\infty=1$" demek. Ayrıca limit $\ln y$ için bulunduğundan en sonda $e^{(\cdot)}$ almayı unutmak (cevabı $-1/6$ yazmak).
>
> **Cevap:** $e^{-1/6}$

---

### S14. $\arctan$ toplam özdeşliği doğru mu? (aralık kontrolü)
_Konu: Ters trigonometrik fonksiyon özdeşlikleri · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Toronto Üniversitesi (Mississauga) · MAT135H, Term Test No.1 (yıl belirtilmemiş; UTM Math Aid Centre arşivi), Soru 2](https://utm.utoronto.ca/rgasc/media/2741/download#page=2)

Şu özdeşlik verilmiştir:
$$\arctan x+\arctan y=\arctan\!\Big(\frac{x+y}{1-xy}\Big),\qquad -\frac\pi2\le\arctan x+\arctan y\le\frac\pi2 .$$
Aşağıdaki eşitliklerin her birinin doğru olup olmadığını gerekçelendirerek belirleyiniz:

(a) $2\arctan\dfrac13+\arctan\dfrac17=\dfrac\pi4$

(b) $\arctan\dfrac15+2\arctan\dfrac13=\dfrac\pi4$

> [!example]- Çözüm (önce kendin dene)
> 1. Özdeşliği önce $x=y=\tfrac13$ için kullanalım. Koşul: $0<2\arctan\tfrac13<\tfrac\pi2$ sağlanır (çünkü $\arctan\tfrac13<\arctan1=\tfrac\pi4$). Böylece
> $$2\arctan\tfrac13=\arctan\frac{2/3}{1-1/9}=\arctan\frac{2/3}{8/9}=\arctan\frac34.$$
> 2. **(a)** $\arctan\tfrac34+\arctan\tfrac17$: toplam $\le\tfrac\pi4+\arctan\tfrac17<\tfrac\pi2$, koşul sağlanır:
> $$\arctan\frac{\frac34+\frac17}{1-\frac34\cdot\frac17}=\arctan\frac{25/28}{25/28}=\arctan1=\frac\pi4.$$
> Eşitlik **doğru**.
> 3. **(b)** $\arctan\tfrac15+\arctan\tfrac34$ için de koşul sağlanır:
> $$\arctan\frac{\frac15+\frac34}{1-\frac15\cdot\frac34}=\arctan\frac{19/20}{17/20}=\arctan\frac{19}{17}\ne\arctan1,$$
> çünkü $\arctan$ birebirdir ve $\tfrac{19}{17}\ne1$. Eşitlik **yanlış** (sayısal: $0{,}1974+0{,}6435\approx0{,}841\ne0{,}785$).
>
> **Tuzak:** Özdeşliği aralık koşulunu denetlemeden kullanmak: $\arctan x+\arctan y$ toplamı $\pm\pi/2$ dışına çıkarsa ($xy>1$ olduğunda) sonuç $\pm\pi$ kadar kayar. Burada her adımda toplam $\pi/2$'den küçük olduğu için sorun çıkmaz; ayrıca (b)'de "$\tfrac{19}{17}$'nin $1$ olmadığını" fark etmek gerekir.
>
> **Cevap:** (a) doğru, (b) yanlış.

---

### S15. Hiperbolik–ters hiperbolik özdeşliği ve tersin türevi
_Konu: Hiperbolik fonksiyonlar, tersin türevi · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 1A, 2008 Bahar "Another Sample Midterm 2" (Wilkening), Soru 7](https://math.berkeley.edu/~wilken/1A.S08/mid2sample2.pdf#page=1)

(a) Her $x\in\mathbb R$ için $\tanh(\sinh^{-1}x)=\dfrac{x}{\sqrt{1+x^{2}}}$ olduğunu gösteriniz.

(b) $g(x)=1+x+e^{x}$ olsun. $g^{-1}(2)$ ve $(g^{-1})'(2)$ değerlerini bulunuz. (Orijinal soruda iki şıktan biri istenmişti; burada ikisi de var.)

> [!example]- Çözüm (önce kendin dene)
> **(a)** 1. $y=\sinh^{-1}x$ olsun; yani $\sinh y=x$ ($\sinh$ tüm $\mathbb R$'de artan ve örten olduğundan $y$ her $x$ için vardır).
> 2. $\cosh^2y-\sinh^2y=1$ ve $\cosh y>0$ olduğundan $\cosh y=\sqrt{1+x^2}$.
> 3. $\tanh y=\dfrac{\sinh y}{\cosh y}=\dfrac{x}{\sqrt{1+x^2}}$.
>
> **(b)** 1. $g'(x)=1+e^x>0$ olduğundan $g$ kesin artan, yani birebir; ters fonksiyon vardır.
> 2. $g(0)=1+0+1=2\Rightarrow g^{-1}(2)=0$.
> 3. $(g^{-1})'(2)=\dfrac{1}{g'(g^{-1}(2))}=\dfrac1{g'(0)}=\dfrac1{1+e^{0}}=\dfrac12.$
>
> **Tuzak:** (a)'da $\cosh y=\pm\sqrt{1+x^2}$ yazmak ($\cosh$ her zaman pozitif). (b)'de $g'(2)$ ile hesaplamak: formül $g'$'yi $g^{-1}(2)=0$ noktasında, yani $g'(0)$'da hesaplar.
>
> **Cevap:** (b) $g^{-1}(2)=0$, $(g^{-1})'(2)=\tfrac12$.

---

### S16. Newton soğuma tipi diferansiyel denklem: $u'=-3(u-5)$
_Konu: Üstel azalma/yaklaşma uygulaması · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 1A, 2008 Bahar Sample Midterm 2 (Wilkening), Soru 4](https://math.berkeley.edu/~wilken/1A.S08/mid2sample1.pdf#page=1)

$\dfrac{du}{dt}=-3(u-5),\; u(0)=1$ koşulunu sağlayan $u(t)$ fonksiyonunu bulunuz ve $u(\ln2)$ değerini hesaplayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. $v=u-5$ dersek $v'=u'=-3v$ ve $v(0)=1-5=-4$. Bu, üstel azalma denklemi $v'=kv$ ($k=-3$) olduğundan $v(t)=v(0)e^{-3t}=-4e^{-3t}$ (neden: $v'=kv$'nin tek çözümü $v(0)e^{kt}$'dir).
> 2. $u(t)=5-4e^{-3t}$ (denge değeri $5$; $u$ buna $e^{-3t}$ hızıyla yaklaşır).
> 3. $u(\ln2)=5-4e^{-3\ln2}=5-4\cdot(e^{\ln2})^{-3}=5-4\cdot2^{-3}=5-\dfrac12=\dfrac92.$
>
> **Tuzak:** $u(0)=1$ koşulunu $u$ yerine $v=u-5$ için uygulayıp $v(0)=1$ almak; doğru başlangıç $v(0)=-4$. Ayrıca $e^{-3\ln2}$ yerine $e^{-3}\ln2$ yazmak.
>
> **Cevap:** $u(t)=5-4e^{-3t}$, $u(\ln2)=\dfrac92$.

---

### S50. $(1+x+\sin 2x)^{x^2+1}$ ve $\arcsin(3x-1)$: noktada türev
_Konu: Logaritmik türev, arcsin türevi · Zorluk: Orta_  
Türkiye · Çıkmış vize · [TOBB ETÜ · MAT 101 Matematik I, 2013 Güz 2. Ara Sınav (20 Kasım 2013), Soru 1(a,b)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_2.pdf#page=1)

a) $y=(1+x+\sin(2x))^{x^2+1}$ olmak üzere $\left.\dfrac{dy}{dx}\right|_{x=0}$ değerini bulun.  
b) $y=\arcsin(3x-1)$ olmak üzere $\left.\dfrac{dy}{dx}\right|_{x=1/2}$ değerini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. **(a) Yöntem seçimi:** Hem taban hem üs $x$'e bağlı. Kuvvet kuralı ($nx^{n-1}$) üs sabitken, üstel kural ($a^x\ln a$) taban sabitken geçerlidir; ikisi de tek başına çalışmaz. Bu yüzden logaritma alınır.
> 2. $u=1+x+\sin 2x$ diyelim. $x=0$'da $u=1>0$ ve $u$ sürekli olduğundan $0$'ın yakınında $\ln u$ tanımlıdır:
> $$\ln y=(x^2+1)\ln u\ \Longrightarrow\ \frac{y'}{y}=2x\ln u+(x^2+1)\frac{u'}{u},\qquad u'=1+2\cos 2x.$$
> 3. $x=0$ koy: $u(0)=1$, $\ln u(0)=0$, $u'(0)=1+2=3$, $y(0)=1^1=1$. Genel türevi sadeleştirmeye gerek yok, değerleri doğrudan yerleştirmek daha hızlıdır:
> $$y'(0)=1\cdot\left(0+1\cdot\frac31\right)=3.$$
> 4. **(b)** Zincir kuralı, iç fonksiyon $u=3x-1$:
> $$y'=\frac{3}{\sqrt{1-(3x-1)^2}}.$$
> 5. $x=\frac12$ için $u=\frac12$ (yani $|u|<1$, türev var):
> $$y'\!\left(\tfrac12\right)=\frac{3}{\sqrt{1-\frac14}}=\frac{3}{\sqrt3/2}=2\sqrt3.$$
>
> **Tuzak:** (a)'da $\frac{y'}{y}$ bulunca $y(0)$ ile çarpmayı unutmak. Burada $y(0)=1$ olduğu için hata gizlenir, başka noktada sonucu bozar. (b)'de ise içteki $3$ çarpanı sık atlanır.
>
> **Cevap:** (a) $3$; (b) $2\sqrt3$.

---

### S51. $x^x+(\ln x)^{\cosh x}$ fonksiyonunun türevi
_Konu: Değişken taban–değişken üs, hiperbolik fonksiyon · Zorluk: Zor_  
Türkiye · Çıkmış vize · [Bilkent Üniversitesi · Math 113, 2005 Güz Second Midterm (2 Aralık 2005), Soru 1(a)](https://sertoz.bilkent.edu.tr/courses/math113/2005/midterm2-sol.pdf#page=1)

$f(x)=x^x+(\ln x)^{\cosh x}$ fonksiyonunun türevini bulun. (Sonucu sadeleştirmeniz gerekmez.)

> [!example]- Çözüm (önce kendin dene)
> 1. **Tanım kümesi:** $(\ln x)^{\cosh x}$ için taban pozitif olmalı: $\ln x>0\Rightarrow x>1$. Bu aralıkta $x^x$ de tanımlıdır.
> 2. **Toplam tuzağı:** $\ln\big(x^x+(\ln x)^{\cosh x}\big)$ ayrılamaz. Bu yüzden iki terimin türevi **ayrı ayrı** alınır. Her terimi $e^{v\ln u}$ biçiminde yazmak en güvenli yoldur:
> $$x^x=e^{x\ln x},\qquad (\ln x)^{\cosh x}=e^{\cosh x\,\ln(\ln x)}.$$
> 3. **Birinci terim:** $(x\ln x)'=\ln x+1$ olduğundan $(x^x)'=x^x(\ln x+1)$.
> 4. **İkinci terim:** Üssün türevinde çarpım kuralı, $\ln(\ln x)$ için zincir kuralı gerekir:
> $$\big(\cosh x\,\ln(\ln x)\big)'=\sinh x\,\ln(\ln x)+\cosh x\cdot\frac{1}{\ln x}\cdot\frac1x.$$
> 5. İki parçayı topla:
> $$f'(x)=x^x(\ln x+1)+(\ln x)^{\cosh x}\left(\sinh x\,\ln(\ln x)+\frac{\cosh x}{x\ln x}\right),\qquad x>1.$$
>
> **Tuzak:** $(\cosh x)'=+\sinh x$ olur; $\cos x$'e benzetip eksi yazma. Ayrıca toplamın logaritmasını toplamların logaritması gibi açma.
>
> **Cevap:** $f'(x)=x^x(\ln x+1)+(\ln x)^{\cosh x}\left(\sinh x\,\ln\ln x+\dfrac{\cosh x}{x\ln x}\right)$, $x>1$.

---

### S52. $g(x)=x^3-3x^2+5$ fonksiyonunun tersinin $(3,1)$ noktasındaki eğimi
_Konu: Ters fonksiyonun türevi, doğru dalı seçme · Zorluk: Orta_  
Türkiye · Çıkmış vize · [Bilkent Üniversitesi · Math 113, 2005 Güz Second Midterm (2 Aralık 2005), Soru 1(d)](https://sertoz.bilkent.edu.tr/courses/math113/2005/midterm2-sol.pdf#page=1)

$g(x)=x^3-3x^2+5$ olmak üzere $1\le x\le 5$ için $f(x)=g^{-1}(x)$ olsun. $y=f(x)$ eğrisine $(3,1)$ noktasında çizilen teğetin eğimini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. **Ters hangi dalda?** $g'(x)=3x^2-6x=3x(x-2)$. $g$ tüm $\mathbb R$'de bire bir değildir, ama $(0,2)$'de $g'<0$ olduğundan $[0,2]$ üzerinde kesin azalandır. $g(0)=5$ ve $g(2)=1$, yani $g:[0,2]\to[1,5]$ bire bir ve örtendir. Soruda $f$'nin tanım kümesinin $[1,5]$ verilmesinin sebebi budur.
> 2. **Noktayı kontrol et:** $g(1)=1-3+5=3$ ve $1\in[0,2]$. Demek ki $f(3)=1$; $(3,1)$ gerçekten grafiğin üstündedir.
> 3. $g(f(x))=x$ eşitliğinin türevi $g'(f(x))\,f'(x)=1$ verir. Buradan:
> $$f'(3)=\frac{1}{g'(f(3))}=\frac{1}{g'(1)}=\frac{1}{3-6}=-\frac13.$$
> 4. **Kontrol:** Azalan bir fonksiyonun tersi de azalandır; eğimin negatif çıkması tutarlıdır.
>
> **Tuzak:** $\dfrac{1}{g'(3)}=\dfrac19$ yazmak. $g'$ fonksiyonu $3$'te değil, $f(3)=1$'de hesaplanır.
>
> **Cevap:** Eğim $-\dfrac13$.

---

### S53. $\ln(x^2y)=y^2+x$ eğrisinde kapalı türev
_Konu: Logaritmalı kapalı türev · Zorluk: Orta_  
Türkiye · Çıkmış final · [TOBB ETÜ · MAT 103 Genel Matematik I, 2016 Güz Dönem Sonu Sınavı (29 Aralık 2016), Soru 1(a)](https://matservis.etu.edu.tr/mat103/calismasorular/eskisinavlar/1617guz/1617guz-final.pdf#page=1)

$\ln(x^2y)=y^2+x$ denklemiyle kapalı olarak verilen $y=f(x)$ fonksiyonunun türevini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. **Tanım:** $x^2y>0$ olmalı, yani $x\ne0$ ve $y>0$.
> 2. **Önce logaritmayı aç, sonra türev al.** $y>0$ olduğundan
> $$\ln(x^2)+\ln y=2\ln|x|+\ln y=y^2+x.$$
> Bu adım, $\frac{(x^2y)'}{x^2y}$ kesriyle uğraşmaktan kurtarır.
> 3. Her iki yanın $x$'e göre türevi ($y$'li her terim $y'$ üretir):
> $$\frac2x+\frac{y'}{y}=2y\,y'+1.$$
> 4. $y'$ içeren terimleri bir yanda topla:
> $$y'\left(\frac1y-2y\right)=1-\frac2x\ \Longrightarrow\ y'\cdot\frac{1-2y^2}{y}=\frac{x-2}{x}.$$
> 5. Sonuç:
> $$y'=\frac{y(x-2)}{x(1-2y^2)},\qquad y\ne\frac1{\sqrt2}.$$
>
> **Tuzak:** $\ln(x^2)=2\ln x$ yazmak negatif $x$'leri kaybettirir; doğrusu $2\ln|x|$'tir (türevi yine $2/x$). Sağdaki $y^2$'nin türevinde $y'$ çarpanını unutma.
>
> **Cevap:** $y'=\dfrac{y(x-2)}{x(1-2y^2)}$.

---

### S54. $\frac54+\arctan x=\cosh(\ln 2)$ denklemi
_Konu: Hiperbolik fonksiyonun üstel tanımı, arctan · Zorluk: Kolay_  
Türkiye · Çıkmış bütünleme · [Ondokuz Mayıs Üniversitesi · Analiz I, Bütünleme Sınavı (3 Şubat 2024), Soru 4](https://mat-fen.omu.edu.tr/en/degisken/odevler-quizler-calisma-sorulari-cevap-anahtarlari-2/analizI05022024.pdf#page=1)

$\dfrac54+\arctan x=\operatorname{ch}(\ln 2)$ eşitliğini sağlayan $x$ değerlerini varsa bulun. ($\operatorname{ch}$, $\cosh$ fonksiyonunun diğer yazılışıdır.)

> [!example]- Çözüm (önce kendin dene)
> 1. $\cosh$ değerini üstel tanımdan hesapla:
> $$\cosh(\ln2)=\frac{e^{\ln2}+e^{-\ln2}}{2}=\frac{2+\frac12}{2}=\frac54.$$
> Burada $e^{-\ln 2}=(e^{\ln2})^{-1}=\frac12$ kullanıldı.
> 2. Denklem $\arctan x=0$ hâline gelir.
> 3. $\arctan$ kesin artandır (türevi $\frac1{1+x^2}>0$), yani bire birdir. $\arctan 0=0$ olduğundan **tek** çözüm $x=0$'dır.
>
> **Tuzak:** $e^{-\ln2}=-2$ yazmak. Eksi işareti üstte olduğundan sonuç $\frac12$'dir. Ayrıca $\tan$ periyodik diye $x=k\pi$ gibi çözümler ekleme; $\arctan$ periyodik değildir.
>
> **Cevap:** Yalnız $x=0$.

---

### S55. $y=(4\arctan x)^x$ fonksiyonunun $(1,\pi)$ noktasındaki türevi
_Konu: Logaritmik türev, arctan · Zorluk: Orta_  
Yabancı · Çıkmış vize · [University of Toronto · MAT186H1F Calculus I, 2014 Güz Term Test 2, Soru 3(b)](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov14.pdf#page=4)

$y=(4\arctan x)^x$ eğrisi için $(x,y)=(1,\pi)$ noktasında $\dfrac{dy}{dx}$ değerini bulun ve sadeleştirin.

> [!example]- Çözüm (önce kendin dene)
> 1. **Nokta kontrolü:** $\arctan1=\frac\pi4$, dolayısıyla $y(1)=(4\cdot\frac\pi4)^1=\pi$. ✓
> 2. Taban ve üs birlikte değiştiği için logaritma al ($x>0$ iken $4\arctan x>0$):
> $$\ln y=x\ln(4\arctan x).$$
> 3. Çarpım ve zincir kuralıyla türev al:
> $$\frac{y'}{y}=\ln(4\arctan x)+x\cdot\frac{1}{4\arctan x}\cdot\frac{4}{1+x^2}.$$
> 4. $x=1$ koy: $4\arctan1=\pi$ ve $\dfrac{4}{1+1}=2$:
> $$\frac{y'}{\pi}=\ln\pi+\frac{2}{\pi}.$$
> 5. $y=\pi$ ile çarp: $y'=\pi\ln\pi+2$.
>
> **Tuzak:** $\pi$ ile yalnız ilk terimi çarpmak. Parantezin tamamı çarpılır: $\pi\cdot\frac2\pi=2$.
>
> **Cevap:** $\left.\dfrac{dy}{dx}\right|_{(1,\pi)}=\pi\ln\pi+2$.

---

### S56. $e^{2y}+x=y$: kapalı fonksiyonda $y'$ ve $y''$
_Konu: Üstel kapalı türev, ikinci türev · Zorluk: Orta_  
Yabancı · Çıkmış vize · [University of Toronto · MAT186H1F Calculus I, 2016 Güz Term Test 2, Soru 4](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov16.pdf#page=5)

$e^{2y}+x=y$ olsun. $(x,y)=(-1,0)$ noktasında

a) $\dfrac{dy}{dx}$ değerini,  
b) $\dfrac{d^2y}{dx^2}$ değerini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. Nokta kontrolü: $e^0+(-1)=0$ ✓.
> 2. **(a)** Kapalı türev ($y=y(x)$):
> $$2e^{2y}y'+1=y'.\qquad(*)$$
> 3. $y=0$ koy: $2y'+1=y'\Rightarrow y'=-1$.
> 4. **(b)** $(*)$ eşitliğini **sayı koymadan önce** bir kez daha türevle. $2e^{2y}y'$ terimi, ikisi de $x$'e bağlı iki çarpandan oluşur:
> $$\underbrace{4e^{2y}(y')^2}_{(2e^{2y})'\,\cdot\,y'}+2e^{2y}y''=y''.$$
> 5. $y=0$, $y'=-1$ koy: $4+2y''=y''\Rightarrow y''=-4$.
> 6. **Kontrol (açık formül):** $(*)$'dan $y'=\dfrac{1}{1-2e^{2y}}$. Bunun türevi $y''=\dfrac{4e^{2y}y'}{(1-2e^{2y})^2}$ olur ve noktada $\dfrac{4\cdot(-1)}{1}=-4$ verir. ✓
>
> **Tuzak:** $y'=-1$ sayısını bulup onun türevini almak ($0$ çıkar). İkinci türev için $(*)$ denklemi, değişkenler dururken türevlenmelidir. $(y')^2$ terimini unutmak da sık görülür.
>
> **Cevap:** (a) $-1$; (b) $-4$.

---

### S57. $f(x)=xe^x$ için $(f^{-1})'(e)$
_Konu: Ters fonksiyonun türevi · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [University of Toronto · MAT186H1F Calculus I, 2019 Güz Term Test 2, Soru 1(c)](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov19.pdf#page=2)

$x\ge0$ için $f(x)=xe^x$ olsun. $(f^{-1})'(e)$ değerini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. **Ters var mı?** $f'(x)=e^x+xe^x=(1+x)e^x>0$ ($x\ge0$). $f$ kesin artandır, dolayısıyla tersi vardır.
> 2. **$f^{-1}(e)$'yi bul:** $xe^x=e$ denklemini $x=1$ sağlar; $f$ bire bir olduğu için başka çözüm yoktur. $f^{-1}(e)=1$. Ters fonksiyonun formülünü bulmaya gerek yoktur (temel fonksiyonlarla yazılamaz zaten).
> 3. Formül:
> $$(f^{-1})'(e)=\frac{1}{f'(f^{-1}(e))}=\frac{1}{f'(1)}=\frac{1}{2e}.$$
>
> **Tuzak:** $\dfrac1{f'(e)}$ hesaplamak. $e$, $f$'nin **çıktısıdır**; $f'$ ise girdi olan $1$'de alınır.
>
> **Cevap:** $\dfrac{1}{2e}$.

---

### S58. Soğuyan cisim: sıcaklık ne zaman $50^\circ$C idi?
_Konu: Üstel azalma, Newton soğuma yasası · Zorluk: Orta_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 1A (Prof. Paulin), 2019 Güz Midterm 2 (002), Soru 2](https://math.berkeley.edu/~apaulin/1AMidterm2%28002%29Fall2019sol.pdf#page=4)

Sıcak bir cisim $10^\circ$C'lik serin bir odaya konuyor. Saat 14.00'te cismin sıcaklığı $30^\circ$C, 15.00'te $15^\circ$C'dir. Cismin sıcaklığı saat kaçta $50^\circ$C idi?

> [!example]- Çözüm (önce kendin dene)
> 1. **Model:** Newton soğuma yasası, soğuma hızının oda ile sıcaklık **farkıyla** orantılı olduğunu söyler: $T'=k(T-10)$. $u=T-10$ dersek $u'=ku$, yani $u=u_0e^{kt}$.
> 2. $t$ saat, $t=0$ saat 14.00 olsun. $u(0)=30-10=20$:
> $$T(t)=10+20e^{kt}.$$
> 3. $T(1)=15$'ten $20e^{k}=5\Rightarrow e^k=\frac14$. $k$'yi ondalığa çevirmeye gerek yok: $e^{kt}=\left(\frac14\right)^t$.
> $$T(t)=10+20\cdot4^{-t}.$$
> 4. $T(t)=50$: $20\cdot4^{-t}=40\Rightarrow4^{-t}=2\Rightarrow2^{-2t}=2^1\Rightarrow t=-\frac12$.
> 5. **Yorum:** $t=-\frac12$, 14.00'ten yarım saat **öncesi**, yani 13.30'dur.
> 6. **Kontrol:** Fark her yarım saatte yarıya iner: $40\to20\to10\to5$. Bunlar 13.30, 14.00, 14.30 ve 15.00'e karşılık gelir ve $50,30,20,15$ derece verir. ✓
>
> **Tuzak:** $T=30e^{kt}$ yazmak. Üstel azalan şey sıcaklığın kendisi değil, oda ile **farkıdır**. Negatif $t$ çıkması da hata değildir; geçmiş bir anı gösterir.
>
> **Cevap:** Saat 13.30'da.

---

## 09 Belirsizlikler, ekstremum ve teoremler

> Modül: [[MAT1-09 Belirsizlikler, ekstremum ve teoremler]] · Bu modülün kendi soruları: [[MAT1-09 Sorular ve örnekler]]

### S17. $\dfrac{x-\ln(x+1)}{1-\cos x}$ limiti
_Konu: L'Hôpital ($0/0$) · Zorluk: Orta_  
Yabancı · Çıkmış final · [UC Berkeley · Math 1A, 2017 Bahar Final, Soru 4](https://math.berkeley.edu/~mhaiman/math1A-fall21/prior-exams/17-spring/final.pdf#page=3)

Limiti hesaplayın. Limit sonsuz olabilir; yoksa nedenini açıklayın:
$$ \lim_{x\to0}\frac{x-\ln(x+1)}{1-\cos x}. $$

> [!example]- Çözüm (önce kendin dene)
> 1. $x=0$'da pay $0-\ln1=0$, payda $1-1=0$: $0/0$ belirsizliği.
> 2. L'Hôpital:
> $$ \lim_{x\to0}\frac{1-\frac{1}{x+1}}{\sin x}=\lim_{x\to0}\frac{\frac{x}{x+1}}{\sin x}=\lim_{x\to0}\frac{x}{\sin x}\cdot\frac{1}{x+1}. $$
> 3. $\dfrac{x}{\sin x}\to1$ ve $\dfrac1{x+1}\to1$ olduğundan limit $1$ olur. (İkinci kez L'Hôpital uygulamak da aynı sonucu verir: $\frac{1/(x+1)^2}{\cos x}\to1$.)
> 4. Kontrol: $x-\ln(1+x)\approx \frac{x^2}{2}$ ve $1-\cos x\approx\frac{x^2}{2}$.
>
> **Cevap:** $1$

---

### S18. $y=x^3$ için Ortalama Değer Teoremi noktası
_Konu: Ortalama Değer Teoremi · Zorluk: Kolay_  
Yabancı · Çıkmış final · [UC Berkeley · Math 1A, 2017 Bahar Final, Soru 11](https://math.berkeley.edu/~mhaiman/math1A-fall21/prior-exams/17-spring/final.pdf#page=5)

a) Hiç hesap yapmadan, $y=x^3$ grafiği üzerinde $0<a<1$ olan ve teğeti $(0,0)$ ile $(1,1)$ noktalarından geçen kesene paralel olan bir $(a,b)$ noktası bulunması gerektiğini gerekçelendirin.  
b) Bu $(a,b)$ noktasının koordinatlarını hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $f(x)=x^3$ bir polinom olduğundan $[0,1]$'de sürekli, $(0,1)$'de türevlenebilir. Ortalama Değer Teoremi'ne göre bir $a\in(0,1)$ için
> $$ f'(a)=\frac{f(1)-f(0)}{1-0}=1 $$
> olur. Yani teğetin eğimi kesenin eğimine eşittir.
> 2. (b) $3a^2=1\Rightarrow a=\dfrac{1}{\sqrt3}$ (aralıkta olan pozitif kök).
> 3. $b=a^3=\dfrac{1}{3\sqrt3}=\dfrac{\sqrt3}{9}$.
>
> **Cevap:** $(a,b)=\left(\dfrac{1}{\sqrt3},\dfrac{1}{3\sqrt3}\right)$

---

### S19. $\dfrac{x-\sin x}{x-\tan x}$ limiti
_Konu: L'Hôpital (art arda $0/0$) · Zorluk: Orta_  
Türkiye · Çıkmış vize · [Marmara Üniversitesi · Calculus I, 2019 Güz Midterm Exam 2, Soru 2](https://taylansengul.github.io/home/files/calc1%2019%20exam2.pdf#page=1)

$$ \lim_{x\to0}\frac{x-\sin x}{x-\tan x}=\ ? $$

> [!example]- Çözüm (önce kendin dene)
> 1. $0/0$. Birinci L'Hôpital: $\dfrac{1-\cos x}{1-\sec^2x}=\dfrac{1-\cos x}{-\tan^2x}$. Hâlâ $0/0$.
> 2. L'Hôpital yerine cebirle ilerlemek daha temiz. $\tan^2x=\dfrac{\sin^2x}{\cos^2x}=\dfrac{(1-\cos x)(1+\cos x)}{\cos^2x}$ olduğundan:
> $$ \frac{1-\cos x}{-\tan^2x}=-\frac{\cos^2x}{1+\cos x}\ \xrightarrow{x\to0}\ -\frac{1}{2}. $$
> 3. Kontrol: $x-\sin x\approx\frac{x^3}{6}$ ve $x-\tan x\approx-\frac{x^3}{3}$, oranları $-\frac12$.
>
> **Cevap:** $-\dfrac12$ (kaynaktaki çözümle aynı).

---

### S20. $3(\tan x)^{\tan 2x}$ limiti ($1^\infty$)
_Konu: L'Hôpital ($1^\infty$ belirsizliği) · Zorluk: Zor_  
Yabancı · Çıkmış vize · [University of Toronto · MAT186H1F, 2017 Güz Term Test 2, Soru 1(c)](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov17.pdf#page=2)

$$ \lim_{x\to\pi/4}3\,(\tan x)^{\tan(2x)} $$
limitini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. $x\to\pi/4$ iken $\tan x\to1$ ve $|\tan2x|\to\infty$: $3$ çarpanı dışında $1^\infty$ belirsizliği var.
> 2. $L=\lim 3(\tan x)^{\tan 2x}$ olsun. $\ln(L/3)=\lim \tan2x\,\ln(\tan x)=\lim\dfrac{\ln(\tan x)}{\cot2x}$. Bu limit $0/0$ biçimindedir.
> 3. L'Hôpital:
> $$ \lim_{x\to\pi/4}\frac{\frac{\sec^2x}{\tan x}}{-2\csc^2(2x)}=\frac{2/1}{-2\cdot1}=-1. $$
> 4. Sonuç: $L/3=e^{-1}$, yani $L=3/e$. Payda iki yönden de aynı limiti verdiği için soldan ve sağdan limit eşittir.
>
> **Cevap:** $\dfrac{3}{e}$ (kaynaktaki çözümle aynı).

---

### S21. $(1+x)^{1/x}$, $x\to\infty$ ($\infty^0$)
_Konu: L'Hôpital ($\infty^0$ belirsizliği) · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Northwestern University · MATH 220, 2018 Güz Midterm 2, Soru 7(b)](https://sites.math.northwestern.edu/scg479/courses/exams/220-midterm2-fa18.pdf#page=8)

$$ \lim_{x\to\infty}(1+x)^{1/x} $$
limitini hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. Taban $\to\infty$, üs $\to0$: $\infty^0$ belirsizliği. Bunu $x\to0$'daki $(1+x)^{1/x}\to e$ limitiyle karıştırmayın.
> 2. $y=(1+x)^{1/x}$ olsun. $\ln y=\dfrac{\ln(1+x)}{x}$; bu $\infty/\infty$ biçimindedir.
> 3. L'Hôpital: $\displaystyle\lim_{x\to\infty}\frac{1/(1+x)}{1}=0$.
> 4. $\ln y\to0$ olduğundan $y\to e^0=1$.
>
> **Cevap:** $1$

---

### S22. Dört kökü olan fonksiyon ve Rolle teoremi
_Konu: Rolle teoremi, kök sayısı · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Columbia University · Calculus I (V1101, Sec. 3), 2008 Bahar Second Midterm, Soru 5](https://math.columbia.edu/~dejong/courses/V1101_003/second_midterm.pdf#page=5)

a) Rolle teoremini ifade edin.  
b) $f$, $(-1,4)$ aralığında türevlenebilir bir fonksiyon ve $f(0)=f(1)=f(2)=f(3)=0$ olsun. $f'$'nin 3'ten az sıfırı olması mümkün müdür?  
c) (b)'deki koşulları sağlayan ve türevinin tam olarak 3 sıfırı olan bir $f$ örneği verin.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $f$, $[a,b]$'de sürekli, $(a,b)$'de türevlenebilir ve $f(a)=f(b)$ ise, en az bir $c\in(a,b)$ için $f'(c)=0$ olur.
> 2. (b) $f$, $(-1,4)$'te türevlenebilir olduğundan oradaki her kapalı alt aralıkta süreklidir. Rolle teoremini $[0,1]$, $[1,2]$ ve $[2,3]$ aralıklarına ayrı ayrı uygulayalım. Sırasıyla $c_1\in(0,1)$, $c_2\in(1,2)$, $c_3\in(2,3)$ için $f'(c_i)=0$ olur.
> 3. Açık aralıklar ayrık olduğundan $c_1<c_2<c_3$ birbirinden farklıdır. Yani $f'$'nin en az 3 sıfırı vardır ve 3'ten azı mümkün değildir.
> 4. (c) $f(x)=x(x-1)(x-2)(x-3)$. $f'$ üçüncü dereceden bir polinomdur, dolayısıyla en fazla 3 kökü vardır. (b)'den en az 3 kökü olduğu bilindiği için tam 3 kökü vardır.
>
> **Cevap:** b) Mümkün değildir, $f'$'nin en az 3 sıfırı vardır. c) Örnek: $f(x)=x(x-1)(x-2)(x-3)$.

---

### S23. $2|x-1|-2x^2+3x$ fonksiyonunun $[-1,2]$'deki ekstremumları
_Konu: Kritik nokta (türevin olmadığı nokta), yerel ve mutlak ekstremum · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Columbia University · Calculus I (V1101, Sec. 3), 2008 Bahar Second Midterm, Soru 4](https://math.columbia.edu/~dejong/courses/V1101_003/second_midterm.pdf#page=4)

$[-1,2]$ aralığında $f(x)=2|x-1|-2x^2+3x$ olsun.

a) $f$'nin kritik noktalarını bulun.  
b) Yerel minimum ve maksimumları bulun.  
c) Mutlak minimum ve maksimumu bulun.  
d) Bu bilgilerle $f$'nin grafiğini çizin.

> [!example]- Çözüm (önce kendin dene)
> 1. Mutlak değeri parçalayalım:
> $$ f(x)=\begin{cases}2+x-2x^2, & x<1\\ -2x^2+5x-2, & x\ge1\end{cases} $$
> 2. $x<1$ için $f'=1-4x=0\Rightarrow x=\tfrac14$. $x>1$ için $f'=-4x+5=0\Rightarrow x=\tfrac54$.
> 3. $x=1$'de soldan türev $1-4=-3$, sağdan türev $-4+5=1$. Bunlar farklı olduğundan türev yoktur ve $x=1$ de kritik noktadır.
> 4. Kritik noktalar: $x=\tfrac14,\ 1,\ \tfrac54$.
> 5. İşaret: $f'$, $(-1,\tfrac14)$'te $+$, $(\tfrac14,1)$'de $-$, $(1,\tfrac54)$'te $+$, $(\tfrac54,2)$'de $-$. Buna göre $x=\tfrac14$ yerel maksimum, $x=1$ yerel minimum, $x=\tfrac54$ yerel maksimumdur.
> 6. Değerler:
> $$ f(-1)=-1,\quad f(\tfrac14)=\tfrac{17}{8},\quad f(1)=1,\quad f(\tfrac54)=\tfrac98,\quad f(2)=0. $$
> 7. Grafik: $-1$'den $17/8$'e çıkar, $(1,1)$'deki köşeye iner, $9/8$'e çıkar, $(2,0)$'a iner. İki parça da aşağı bükülü paraboldür.
>
> **Cevap:** Kritik noktalar $\tfrac14,1,\tfrac54$. Yerel maksimumlar $(\tfrac14,\tfrac{17}8)$ ve $(\tfrac54,\tfrac98)$, yerel minimum $(1,1)$. Mutlak maksimum $\tfrac{17}{8}$ ($x=\tfrac14$), mutlak minimum $-1$ ($x=-1$).

---

### S24. $\sqrt t+\sqrt{1+t}-4$ fonksiyonunun tek sıfırı
_Konu: Kök sayısı (Ara Değer Teoremi + monotonluk) · Zorluk: Orta_  
Türkiye · Çıkmış vize · [Okan Üniversitesi · MAT 113, 2019 Güz İkinci Arasınav, Soru 1(b)](https://users.okan.edu.tr/sezgin.sezer/Fall2019/Mat113f19/pastexams/113t2f19.pdf#page=1)

$g(t)=\sqrt t+\sqrt{1+t}-4$ fonksiyonunun $(0,\infty)$ aralığında yalnızca bir sıfırı olduğunu gösterin.

> [!example]- Çözüm (önce kendin dene)
> 1. **Varlık:** $g$, $[0,\infty)$'da süreklidir. $g(0)=0+1-4=-3<0$ ve $g(9)=3+\sqrt{10}-4>0$. Ara Değer Teoremi'ne göre $(0,9)$'da bir $c$ için $g(c)=0$ olur.
> 2. **Teklik:** $t>0$ için
> $$ g'(t)=\frac{1}{2\sqrt t}+\frac{1}{2\sqrt{1+t}}>0. $$
> Yani $g$ kesin artandır. İki farklı kökü olsaydı, Rolle teoremi aralarında $g'=0$ olan bir nokta verirdi. Bu çelişki olduğundan en fazla bir kök vardır.
> 3. (Ek kontrol) Kök açıkça da bulunabilir: $\sqrt{1+t}=4-\sqrt t\Rightarrow 1+t=16-8\sqrt t+t\Rightarrow\sqrt t=\tfrac{15}{8}$, yani $t=\tfrac{225}{64}$.
>
> **Cevap:** $(0,\infty)$'da tam bir sıfır vardır: $t=\dfrac{225}{64}$.

---

### S25. $x\sqrt{1-\tfrac34x^2}$ fonksiyonunun $[0,1]$'deki maksimumu
_Konu: Kapalı aralıkta mutlak ekstremum · Zorluk: Orta_  
Yabancı · Çıkmış vize · [UBC · MATH 100 (Sec. 105), 2010 Güz Midterm, Soru 2](https://personal.math.ubc.ca/~lior/teaching/1011/100_F10/100_MT2.soln.pdf#page=4)

$f(x)=x\sqrt{1-\tfrac34x^2}$ fonksiyonunun $[0,1]$ aralığındaki maksimum değerini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. $[0,1]$'de $\tfrac34x^2\le\tfrac34<1$ olduğundan kök içi pozitiftir. $f$ kapalı aralıkta sürekli, açık aralıkta türevlenebilir. Maksimum uç noktada ya da kritik noktada olur.
> 2. Türev:
> $$ f'(x)=\sqrt{1-\tfrac34x^2}+x\cdot\frac{-\tfrac32x}{2\sqrt{1-\tfrac34x^2}}=\frac{1-\tfrac32x^2}{\sqrt{1-\tfrac34x^2}}. $$
> 3. $f'=0\Rightarrow x^2=\tfrac23\Rightarrow x_0=\sqrt{2/3}\in(0,1)$.
> 4. Değerler: $f(0)=0$, $f(1)=\sqrt{1/4}=\tfrac12$, $f(x_0)=\sqrt{\tfrac23}\sqrt{1-\tfrac12}=\dfrac{1}{\sqrt3}\approx0{,}577$.
> 5. $\tfrac1{\sqrt3}>\tfrac12$ olduğundan maksimum kritik noktadadır.
>
> **Cevap:** Maksimum değer $\dfrac{1}{\sqrt3}$, $x=\sqrt{2/3}$'te (kaynaktaki çözümle aynı).

---

### S26. Ortalama Değer Teoremi ile |sin a − sin b| ≤ |a − b|
_Konu: Ortalama Değer Teoremi ile eşitsizlik ispatı · Zorluk: Zor_  
Yabancı · Çıkmış final · [Waterloo tarzı MATH 137 (M. Girard ders sayfası), 2018 Güz Final, Soru 7](https://markwgirard.github.io/academic/teaching/math137_2020/137%20Final%20Exam%20F18.pdf#page=8)

Ortalama Değer Teoremi'ni kullanarak tüm $a,b\in\mathbb{R}$ için
$$|\sin(a)-\sin(b)|\le |a-b|$$
olduğunu kanıtlayın.

> [!example]- Çözüm (önce kendin dene)
> 1. $a=b$ ise iki taraf da $0$; eşitlik sağlanır. Genelliği bozmadan $a<b$ alalım (roller değişince mutlak değer aynı kalır).
> 2. $f(x)=\sin x$ her yerde sürekli ve türevlenebilir; dolayısıyla $[a,b]$ üzerinde ODT'nin şartları sağlanır. (Şart kontrolünü yazmayı unutma, puan buradan kırılır.)
> 3. ODT: $\exists\, c\in(a,b)$ için
> $$\frac{\sin b-\sin a}{b-a}=\cos c .$$
> 4. Her $c$ için $|\cos c|\le 1$ olduğundan
> $$|\sin b-\sin a|=|\cos c|\,|b-a|\le |b-a| .$$
>
> **Tuzak:** "$\sin$ fonksiyonunun türevi $\cos$ ve $|\cos|\le1$" demek tek başına yetmez; türev sınırı ile fonksiyon farkı arasındaki köprü ODT'dir. $c$'nin değerini bulmaya çalışmak da gereksizdir. Ayrıca $a=b$ durumunda bölme tanımsızdır, ayrı yazılmalıdır.
>
> **Cevap:** ODT'den $|\sin b-\sin a|=|\cos c|\,|b-a|\le|b-a|$.

---

### S27. Limit değeri verilip $a,b$ bulma (0/0 ve L'Hôpital)
_Konu: L'Hôpital · parametre bulma · Zorluk: Zor_  
Yabancı · Çıkmış final · [Waterloo tarzı MATH 137 (M. Girard ders sayfası), 2018 Güz Final, Soru 9](https://markwgirard.github.io/academic/teaching/math137_2020/137%20Final%20Exam%20F18.pdf#page=10)

Aşağıdaki eşitliği sağlayan tüm $a,b\in\mathbb{R}$ değerlerini bulun:
$$\lim_{x\to 3}\frac{ax^2+bx}{\ln(x-2)}=3 .$$

(Not: PDF'in metin çıkarımında kesir çizgisi okunamadı; ifade kesir olarak yorumlandı (parametre bulma sorusunun anlamlı tek okuması budur).)

> [!example]- Çözüm (önce kendin dene)
> 1. $x\to3$ için payda $\ln(x-2)\to\ln 1=0$. Limit sonlu (3) olduğundan pay da $0$'a gitmek zorunda; aksi halde limit $\pm\infty$ olurdu:
> $$9a+3b=0\ \Rightarrow\ b=-3a .$$
> 2. Artık $0/0$ belirsizliği var, L'Hôpital uygulanır:
> $$\lim_{x\to3}\frac{2ax+b}{\frac{1}{x-2}}=\lim_{x\to3}(2ax+b)(x-2)=(6a+b)\cdot 1 .$$
> 3. Bu değer $3$ olmalı: $6a+b=3$. $b=-3a$ ile birleştirince $3a=3\Rightarrow a=1,\ b=-3$.
> 4. Kontrol: $\dfrac{x^2-3x}{\ln(x-2)}$, $x\to3$ için $0/0$; L'Hôpital: $(2x-3)(x-2)\to 3$. ✓
>
> **Tuzak:** Doğrudan L'Hôpital uygulayıp $6a+b=3$ tek denklemiyle bırakmak; "pay sıfıra gitmeli" koşulunu (1. adım) atlamak eksik cevaptır. Çünkü $0/0$ olmadığında L'Hôpital kullanılamaz.
>
> **Cevap:** $a=1,\ b=-3$.

---

### S28. İkinci simetrik fark limiti ($f''(a)$)
_Konu: L'Hôpital'in tekrarlı ve akıllı kullanımı · Zorluk: Zor_  
Yabancı · Çıkmış final · [Waterloo tarzı MATH 137 (M. Girard ders sayfası), 2018 Güz Final, Soru 10](https://markwgirard.github.io/academic/teaching/math137_2020/137%20Final%20Exam%20F18.pdf#page=10)

$f$, $\mathbb{R}$ üzerinde her mertebeden türeve sahip bir fonksiyon olsun. $a\in\mathbb{R}$ için aşağıdaki limiti bulun:
$$\lim_{h\to0}\frac{f(a+h)-2f(a)+f(a-h)}{h^2}.$$

> [!example]- Çözüm (önce kendin dene)
> 1. $h\to0$ için pay $f(a)-2f(a)+f(a)=0$, payda $0$: $0/0$. Değişken $h$; $a$ sabit. L'Hôpital ($h$'ye göre türev, zincir kuralı $f(a-h)$ için $-f'(a-h)$ verir):
> $$\lim_{h\to0}\frac{f'(a+h)-f'(a-h)}{2h}.$$
> 2. Yine $f'(a)-f'(a)=0$ ve $2h\to0$: $0/0$. Bir kez daha L'Hôpital:
> $$\lim_{h\to0}\frac{f''(a+h)+f''(a-h)}{2}=\frac{f''(a)+f''(a)}{2}=f''(a).$$
> 3. Son adımda $f''$'nin $a$'da sürekli olması gerekir; her mertebeden türev varsa $f''$ türevlenebilir, dolayısıyla sürekli olduğundan geçerlidir.
>
> **Tuzak:** $f(a-h)$'nin $h$'ye göre türevinin $-f'(a-h)$ olduğunu unutup işareti yanlış yazmak; payda $2h$'nin ikinci kez türevinde $2$ gelir ve paydadaki $2$ ile toplamda $\tfrac12$ çarpanı kalır. Ayrıca ikinci L'Hôpital'in sonucunun $f''(a)$ olması $f''$'nin sürekliliğine dayanır.
>
> **Cevap:** $f''(a)$.

---

### S29. Türevi hiç sıfır olmayan fonksiyon en fazla bir köke sahiptir
_Konu: Rolle ile kök sayısı · Zorluk: Zor_  
Yabancı · Örnek/pratik sınav · [Waterloo tarzı MATH 137 (M. Girard ders sayfası), 2019 Güz Practice Final, Soru 8](https://markwgirard.github.io/academic/teaching/math137_2020/F19%20Practice%20Final.pdf#page=4)

$f$ türevlenebilir ve kritik noktası olmayan bir fonksiyon ise (yani hiçbir $x$ için $f'(x)=0$ değil) $f$'nin en fazla bir reel kökü olabileceğini kanıtlayın.

> [!example]- Çözüm (önce kendin dene)
> 1. Çelişki ile: $f$'nin iki farklı kökü olsun, $f(x_1)=f(x_2)=0$ ve $x_1<x_2$.
> 2. $f$ türevlenebilir olduğundan $\mathbb{R}$'de sürekli; yani $[x_1,x_2]$'de sürekli ve $(x_1,x_2)$'de türevlenebilir. $f(x_1)=f(x_2)$ olduğundan Rolle şartları tamam.
> 3. Rolle: $\exists\, c\in(x_1,x_2)$ için $f'(c)=0$. Bu, "kritik nokta yok" varsayımıyla çelişir.
> 4. Dolayısıyla iki farklı kök olamaz; en fazla bir kök vardır.
>
> **Tuzak:** "Kök sayısı bir" demiyoruz, "en fazla bir" diyoruz (kök hiç olmayabilir, örn. $e^x$). Varlık için ayrıca Ara Değer Teoremi gerekir. Ayrıca Rolle'ü kullanmadan önce sürekliliği/türevlenebilirliği açıkça yazın.
>
> **Cevap:** İki kök varsa Rolle bir kritik nokta verir; çelişki. Kök sayısı $\le 1$.

---

### S30. Türev sınırı verilince fonksiyon değeri tahmini (kesin eşitsizlik)
_Konu: Ortalama Değer Teoremi ile eşitsizlik ispatı · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Toronto (UofT) · MAT157Y, 2018 Aralık Term Test 2, Soru 3](https://www.math.utoronto.ca/karshon/courses/mat157/test2.2018-19.pdf#page=1)

$f:\mathbb{R}\to\mathbb{R}$ türevlenebilir bir fonksiyon olsun. $f(0)=0$ ve her $x$ için $|f'(x)|<\tfrac12$ olsun. $f(10)<5$ olduğunu kanıtlayın.

> [!example]- Çözüm (önce kendin dene)
> 1. $f$ her yerde türevlenebilir, dolayısıyla $[0,10]$'da sürekli ve $(0,10)$'da türevlenebilir. ODT uygulanabilir.
> 2. ODT: $\exists\, c\in(0,10)$ için
> $$f(10)-f(0)=f'(c)\,(10-0)\ \Rightarrow\ f(10)=10\,f'(c).$$
> 3. $|f'(c)|<\tfrac12$ olduğundan $f'(c)<\tfrac12$ ve
> $$f(10)=10f'(c)<10\cdot\tfrac12=5 .$$
>
> **Tuzak:** Eşitsizlik KESİN ($<$) olduğu için sonuç da kesindir; "$\le 5$" yazmak soruyu yarım bırakır. Kesinliğin kaynağı, ODT'nin tek bir $c$ noktasında kullanılması ve orada $|f'(c)|<\tfrac12$ olmasıdır. Ayrıca bu noktada $f'$'nin sürekliliği gerekmez.
>
> **Cevap:** $f(10)=10f'(c)<5$.

---

### S31. Türev sürekli iken Lipschitz (sabiti $M$ kurarak) kanıtı
_Konu: Ortalama Değer Teoremi ile eşitsizlik ispatı · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Toronto (UofT) · MAT137Y, Test 2 Part B (dönem belirtilmemiş), Soru 2](https://www.math.utoronto.ca/alfonso/137/tests/Test2-PartB-Sol.pdf#page=1)

$f:\mathbb{R}\to\mathbb{R}$ türevlenebilir ve $f'$ sürekli olsun. $a<b$ verilsin. Şunu kanıtlayın: öyle bir $M\in\mathbb{R}$ vardır ki
$$\forall\, x,y\in[a,b]:\quad |f(x)-f(y)|\le M\,|x-y| .$$
(İpucu: önce kaba çalışma yapın; ODT ve Ekstremum Değer Teoremi'ni kullanın.)

> [!example]- Çözüm (önce kendin dene)
> 1. **$M$'yi kur:** $f'$ sürekli ise $|f'|$ de süreklidir (iki sürekli fonksiyonun bileşkesi). Ekstremum Değer Teoremi'ne göre $|f'|$, $[a,b]$ üzerinde bir maksimuma ulaşır; bu değere $M$ diyelim. Demek ki her $t\in[a,b]$ için $|f'(t)|\le M$. ($M$ yalnızca $f,a,b$'ye bağlıdır.)
> 2. **$M$ işe yarar:** $x,y\in[a,b]$ keyfi olsun. $x=y$ ise iki taraf $0$. $x\neq y$ ise genelliği bozmadan $x<y$ alalım.
> 3. $f$ türevlenebilir $\Rightarrow$ $[x,y]$'de sürekli ve $(x,y)$'de türevlenebilir: ODT şartları tamam. ODT: $\exists\, c\in(x,y)\subset[a,b]$ için $f(y)-f(x)=f'(c)(y-x)$.
> 4. $c\in[a,b]$ olduğundan $|f'(c)|\le M$ ve
> $$|f(y)-f(x)|=|f'(c)|\,|y-x|\le M|x-y| .$$
>
> **Tuzak:** İspata $M$'yi kurarak başlamalısınız ve $M$ yalnızca $f,a,b$'ye bağlı olmalıdır. $c$ veya $x,y$'ye bağlı bir $M$ seçmek ispatı anlamsızlaştırır (ODT'deki $c$, $x,y$'ye bağlıdır). Ayrıca $M=\max f'$ yazmak yanlıştır; $f'$ negatif olabilir, $|f'|$'nin maksimumu alınmalıdır.
>
> **Cevap:** $M=\max_{[a,b]}|f'|$ alınır; ODT ile $|f(x)-f(y)|\le M|x-y|$.

---

### S32. ODT ile $\ln(1+t)$ için iki yönlü sınır ve çıkarım
_Konu: Ortalama Değer Teoremi ile eşitsizlik ispatı (ln(1+x) < x) · Zorluk: Zor_  
Yabancı · Sınav arşivi (sınıf içi test, çözüm anahtarlı) · [Imperial College London · M1M1 (2014 sonbahar), Soru 1](https://www.ma.ic.ac.uk/~ajm8/M1M1/20148A.pdf)

(a) $[0,t]$ aralığında $\ln(1+x)$ fonksiyonuna Ortalama Değer Teoremi uygulayarak $t>0$ için
$$t>\ln(1+t)>\frac{t}{1+t}$$
olduğunu gösterin.  
(b) $[-t,0]$ aralığında benzer bir sonuç elde edin ($0<t<1$) ve ikisini birleştirerek
$$\frac{2t-t^2}{1-t}>\ln\!\left(\frac{1+t}{1-t}\right)>\frac{2t+t^2}{1+t}$$
olduğunu gösterin.

(Not: Kaynağın metin çıkarımında kesir çizgileri kaybolmuştu; eşitsizlik, kaynağın cevap anahtarındaki ara adımlarla ($t+\frac{t}{1-t}$ ve $t+\frac{t}{1+t}$) tutarlı biçimde kesir olarak yazıldı.)

> [!example]- Çözüm (önce kendin dene)
> 1. **(a)** $f(x)=\ln(1+x)$, $[0,t]$'de sürekli, $(0,t)$'de türevlenebilir. ODT: $\exists\,\xi\in(0,t)$,
> $$\frac{\ln(1+t)-\ln1}{t-0}=\frac{1}{1+\xi}.$$
> 2. $0<\xi<t$ iken $1+\xi\in(1,1+t)$, yani $\dfrac1{1+t}<\dfrac1{1+\xi}<1$. Dolayısıyla $\dfrac1{1+t}<\dfrac{\ln(1+t)}{t}<1$. $t>0$ ile çarpınca (yön değişmez):
> $$\frac{t}{1+t}<\ln(1+t)<t.$$
> 3. **(b)** $[-t,0]$ üzerinde ODT: $\exists\,\eta\in(-t,0)$,
> $$\frac{\ln1-\ln(1-t)}{0-(-t)}=\frac{-\ln(1-t)}{t}=\frac1{1+\eta}.$$
> $-t<\eta<0$ iken $1+\eta\in(1-t,1)$, yani $1<\dfrac1{1+\eta}<\dfrac1{1-t}$ (bunun için $t<1$ gerekir; $1+\eta>0$ olsun diye). Böylece
> $$t<-\ln(1-t)<\frac{t}{1-t}.$$
> 4. **Toplama:** $\ln\dfrac{1+t}{1-t}=\ln(1+t)-\ln(1-t)$. Alt sınırları ve üst sınırları ayrı ayrı toplayın:
> $$\frac{t}{1+t}+t=\frac{2t+t^2}{1+t}<\ln\frac{1+t}{1-t}<t+\frac{t}{1-t}=\frac{t(1-t)+t}{1-t}=\frac{2t-t^2}{1-t}.$$
> Bu, sorudaki eşitsizliğin tam kendisidir.
>
> **Tuzak:** İki ODT'de $\xi$ ve $\eta$ farklı noktalardır; aynı harfi kullanmak puan kaybettirir. Ayrıca (b)'de $\ln(1-t)$ negatiftir; işaret yönüne dikkat edin ($-\ln(1-t)$ üzerinden çalışın). Son toplamada aynı yönlü eşitsizlikler toplanır.
>
> **Cevap:** $\dfrac{2t+t^2}{1+t}<\ln\dfrac{1+t}{1-t}<\dfrac{2t-t^2}{1-t}$ ($0<t<1$).

---

### S33. ODT ve türev uç değerleriyle $\dfrac{20}{9}\le\sqrt5\le\dfrac94$
_Konu: Ortalama Değer Teoremi ile eşitsizlik ispatı · Zorluk: Zor_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 1A (Prof. Paulin), Midterm 2 Practice 3, Soru 4](https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice3%29sol.pdf#page=5)

$f(x)=\sqrt{x}$ olsun. $f'(x)$ türevinin $[4,5]$ aralığındaki mutlak ekstremum değerleri nelerdir? Bu bilgiyi Ortalama Değer Teoremi ile birlikte kullanarak
$$\frac{20}{9}\le\sqrt5\le\frac94$$
olduğunu kanıtlayın.

> [!example]- Çözüm (önce kendin dene)
> 1. $f'(x)=\dfrac1{2\sqrt x}$. $f'$ azalan olduğundan $[4,5]$'te mutlak maksimum $f'(4)=\dfrac14$, mutlak minimum $f'(5)=\dfrac1{2\sqrt5}$.
> 2. $f$, $[4,5]$'te sürekli, $(4,5)$'te türevlenebilir. ODT: $\exists\,c\in(4,5)$,
> $$\sqrt5-\sqrt4=f'(c)\cdot(5-4)\ \Rightarrow\ \sqrt5-2=\frac1{2\sqrt c}.$$
> 3. $f'$ azalan: $\dfrac1{2\sqrt5}<f'(c)<\dfrac14$, yani
> $$\frac1{2\sqrt5}<\sqrt5-2<\frac14 .$$
> 4. **Üst sınır:** Sağ eşitsizlikten $\sqrt5<2+\tfrac14=\tfrac94$.
> 5. **Alt sınır:** Sol tarafta hâlâ $\sqrt5$ var. Üst sınırı kullan: $\sqrt5<\tfrac94\Rightarrow 2\sqrt5<\tfrac92\Rightarrow \dfrac1{2\sqrt5}>\dfrac29$. O halde
> $$\sqrt5-2>\frac1{2\sqrt5}>\frac29\ \Rightarrow\ \sqrt5>2+\frac29=\frac{20}9 .$$
>
> **Tuzak:** Alt sınırda $\dfrac1{2\sqrt5}$ içinde yine $\sqrt5$ vardır; hesap makinesi yok, bu yüzden önce üst sınır $\tfrac94$ kanıtlanmalı. Sonra $\sqrt5<\tfrac94$ ile payda $2\sqrt5<\tfrac92$ olur ve payda küçüldüğü için $\dfrac1{2\sqrt5}>\dfrac29$ çıkar (yön değişimi burada). Sırayı ters kurarsanız döngüsel (çemberel) akıl yürütmüş olursunuz.
>
> **Cevap:** $\max f'=\tfrac14,\ \min f'=\tfrac1{2\sqrt5}$ ve $\tfrac{20}{9}<\sqrt5<\tfrac94$.

---

### S34. $f'(x)-1=0$ denkleminin kökü: iki ODT + Ara Değer Teoremi
_Konu: ODT sonuçları, f(a), f(b) değerleriyle türev için varlık ispatı · Zorluk: Zor_  
Yabancı · Çıkmış final · [McGill · MATH 201-NYA-05 (Calculus I), 20 Mayıs 2015 Final, Soru 15](https://www.math.mcgill.ca/rags/jacarc/exam15/201-NYA-05-may2015.pdf#page=4)

$f'$ tüm $\mathbb{R}$ üzerinde sürekli olsun ve $f(-1)=7$, $f(3)=1$, $f(9)=9$ olsun. $f'(x)-1=0$ denkleminin en az bir reel çözümü olduğunu gösterin.

> [!example]- Çözüm (önce kendin dene)
> 1. $f'$ sürekli ise $f$ türevlenebilirdir; ODT her kapalı aralıkta uygulanır.
> 2. $[-1,3]$ üzerinde: $\exists\,c_1\in(-1,3)$,
> $$f'(c_1)=\frac{f(3)-f(-1)}{3-(-1)}=\frac{1-7}{4}=-\frac32 .$$
> 3. $[3,9]$ üzerinde: $\exists\,c_2\in(3,9)$,
> $$f'(c_2)=\frac{f(9)-f(3)}{9-3}=\frac{9-1}{6}=\frac43 .$$
> 4. $c_1<3<c_2$ ve $f'$ sürekli. $f'(c_1)=-\tfrac32<1<\tfrac43=f'(c_2)$ olduğundan, Ara Değer Teoremi'ni $f'$'ye $[c_1,c_2]$'de uygulayınca $\exists\,c\in(c_1,c_2)$ için $f'(c)=1$ olur.
>
> **Tuzak:** ODT'yi tek aralıkta uygulamaya çalışmak ($[-1,9]$'da ortalama eğim $\tfrac{9-7}{10}=\tfrac15\neq1$) işe yaramaz; aralığı $x=3$'ten ikiye bölmek hilesidir. ADT'yi $f$'ye değil, türev $f'$'ye uyguluyorsunuz; bu yüzden $f'$'nin sürekliliği (soruda verilmiş) kritik.
>
> **Cevap:** $f'(c_1)=-\tfrac32,\ f'(c_2)=\tfrac43$; ADT ile $f'(c)=1$ olan $c\in(c_1,c_2)$ vardır.

---

### S35. $\dfrac1{x-1}-\dfrac1{\ln x}$, $x\to1^+$ ($\infty-\infty$)
_Konu: L'Hôpital · ∞−∞ belirsizliği · Zorluk: Orta_  
Yabancı · Çıkmış final · [Waterloo tarzı MATH 137 (M. Girard ders sayfası), 2018 Güz Final, Soru 8(b)](https://markwgirard.github.io/academic/teaching/math137_2020/137%20Final%20Exam%20F18.pdf#page=9)

Limiti hesaplayın:
$$\lim_{x\to1^+}\left(\frac1{x-1}-\frac1{\ln x}\right).$$

> [!example]- Çözüm (önce kendin dene)
> 1. $x\to1^+$ için $\dfrac1{x-1}\to+\infty$, $\dfrac1{\ln x}\to+\infty$: $\infty-\infty$. Ortak payda ile $0/0$'a çeviririz:
> $$\frac{\ln x-(x-1)}{(x-1)\ln x}.$$
> 2. L'Hôpital: pay türevi $\dfrac1x-1=\dfrac{1-x}{x}$; payda türevi $\ln x+\dfrac{x-1}{x}$. Oran:
> $$\frac{1-x}{x\ln x+x-1}.$$
> 3. Yine $0/0$. Bir daha L'Hôpital: pay türevi $-1$; payda türevi $\ln x+1+1=\ln x+2$. Limit
> $$\frac{-1}{0+2}=-\frac12 .$$
>
> **Tuzak:** $\infty-\infty$ doğrudan "0" veya "belirsiz" diye bırakılamaz; önce tek kesre çevirmek gerekir. İkinci L'Hôpital öncesi $0/0$ olduğunu kontrol edin.
>
> **Cevap:** $-\dfrac12$.

---

### S36. $f'=g'\Rightarrow f=g+k$ ve uygulaması
_Konu: ODT sonuçları (f′=g′ ⇒ fark sabit) · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [Waterloo tarzı MATH 137 (M. Girard ders sayfası), 2019 Güz Practice Final, Soru 11](https://markwgirard.github.io/academic/teaching/math137_2020/F19%20Practice%20Final.pdf#page=5)

(a) $I$ açık bir aralıkta $f'(x)=g'(x)$ ise $I$ üzerinde $f(x)=g(x)+k$ olacak şekilde bir $k\in\mathbb{R}$ bulunduğunu kanıtlayın.  
(b) (a)'yı kullanarak, $I$ üzerinde $f'(x)-g'(x)=2x$ ise $f(x)=g(x)+x^2+k$ ($k\in\mathbb{R}$) olduğunu kanıtlayın.

> [!example]- Çözüm (önce kendin dene)
> 1. **(a)** $h=f-g$ diyelim ($f,g$ türevlenebilir varsayılır). $h'(x)=0$ her $x\in I$. $I$'dan bir $x_0$ sabitleyelim ve keyfi $x\in I$ alalım ($x\ne x_0$).
> 2. $h$, $x_0$ ile $x$ arasındaki kapalı aralıkta sürekli, açığında türevlenebilir. ODT: $\exists\,c$ bu iki nokta arasında,
> $$h(x)-h(x_0)=h'(c)(x-x_0)=0 .$$
> 3. Demek ki $h(x)=h(x_0)=:k$ her $x\in I$ için; yani $f(x)=g(x)+k$.
> 4. **(b)** $u(x)=g(x)+x^2$ tanımlayalım. $u'(x)=g'(x)+2x=f'(x)$ (koşuldan). Yani $f'=u'$ ve (a) gereği $f=u+k=g+x^2+k$.
>
> **Tuzak:** "Aralık" şartı önemlidir: $I$ bağlantılı değilse (örn. $\mathbb{R}\setminus\{0\}$) fark parçalarda farklı sabitler alabilir ($\mathrm{sgn}$-türü örnekler). ODT'yi iki nokta arasında uyguladığınız için aralığın bütünüyle $I$ içinde kalması gerekir.
>
> **Cevap:** (a) $f-g$ sabit (ODT ile). (b) $(f-g-x^2)'=0\Rightarrow f=g+x^2+k$.

---

### S37. $p$ ikinci derece: iki limit koşulundan katsayıları bulma
_Konu: L'Hôpital · parametre bulma · Zorluk: Orta_  
Yabancı · Çıkmış final · [McGill · MATH 201-NYA-05 (Calculus I), 2014 Aralık Final, Soru 18](https://www.math.mcgill.ca/rags/jacarc/exam14/201-NYA-05-dec2014.pdf#page=2)

$p(x)=ax^2+bx+c$ ikinci derece polinomu hem
$$\lim_{x\to\infty}\frac{p(x)}{x^2-x-6}=2\qquad\text{hem de}\qquad\lim_{x\to3}\frac{p(x)}{x^2-x-6}=1$$
koşullarını sağlıyor. $p(x)$'i bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. $x\to\infty$: aynı derece olduğundan limit baş katsayıların oranıdır: $\dfrac a1=2\Rightarrow a=2$.
> 2. $x\to3$: payda $x^2-x-6=(x-3)(x+2)\to0$. Limit sonlu olduğundan pay da $0$ olmalı: $p(3)=0\Rightarrow 18+3b+c=0$.
> 3. $0/0$ oldu; L'Hôpital: $\dfrac{p'(x)}{2x-1}\to\dfrac{p'(3)}{5}=1\Rightarrow p'(3)=5$. $p'(x)=4x+b$ olduğundan $12+b=5\Rightarrow b=-7$.
> 4. $18-21+c=0\Rightarrow c=3$. Böylece $p(x)=2x^2-7x+3$.
> 5. Kontrol: $p(x)=(2x-1)(x-3)$ ve $\dfrac{(2x-1)(x-3)}{(x-3)(x+2)}=\dfrac{2x-1}{x+2}\to\dfrac55=1$ ✓.
>
> **Tuzak:** $x\to3$ koşulunda yalnızca L'Hôpital'e koşmak; önce "pay sıfır olmalı" ($p(3)=0$) şartını yazmazsanız denklem sayısı eksik kalır.
>
> **Cevap:** $p(x)=2x^2-7x+3$.

---

### S38. Doğrunun grafiği kestiği noktadan $f''$'nün sıfırlandığını Rolle ile göstermek
_Konu: Rolle teoremi, $f''$'nün kökü (ispat) · Zorluk: Zor_  
Yabancı · Çıkmış final/vize (honors) · [University of Toronto · Math 157 (Analysis I), 2001 Güz Exam 2, Soru 4](https://www.math.utoronto.ca/drorbn/classes/0203/157AnalysisI/TermExam2/LastYear.pdf#page=5)

$f$, $a\le x\le b$ aralığında sürekli olsun ve $a<x<b$ aralığının her noktasında ikinci türevi var olsun. $(a,f(a))$ ve $(b,f(b))$ noktalarını birleştiren doğru, $f$'nin grafiğini $a<c<b$ olacak şekilde en az bir $(c,f(c))$ noktasında kessin. $a<t<b$ olacak şekilde en az bir $t$ için $f''(t)=0$ olduğunu kanıtlayın.

> [!example]- Çözüm (önce kendin dene)
> 1. Kirişin denklemi $L(x)=f(a)+\dfrac{f(b)-f(a)}{b-a}(x-a)$ olsun. $h(x)=f(x)-L(x)$ tanımla. Neden? $L$ doğrusal olduğu için $h''=f''$ olur ve "doğru grafiği kesiyor" bilgisi $h(c)=0$ demektir.
> 2. $h(a)=h(b)=0$ (kiriş uç noktalardan geçer) ve $h(c)=0$ ($c\in(a,b)$ kesişme noktası). Demek ki $h$, $a<c<b$ noktalarında üç kez sıfır.
> 3. $h$, $[a,b]$'de sürekli; $(a,b)$'de $h''$ var olduğundan $h'$ de var ve $h'$ türevlenebilir (dolayısıyla sürekli). Rolle'yi $[a,c]$ üzerinde uygula: $\exists\,t_1\in(a,c)$, $h'(t_1)=0$. Rolle'yi $[c,b]$ üzerinde uygula: $\exists\,t_2\in(c,b)$, $h'(t_2)=0$.
> 4. $t_1<c<t_2$ ve $h'(t_1)=h'(t_2)=0$. Rolle'yi bu kez $h'$ fonksiyonuna $[t_1,t_2]$ üzerinde uygula ($h'$ burada sürekli ve $(t_1,t_2)$'de türevlenebilir): $\exists\,t\in(t_1,t_2)\subset(a,b)$ için $(h')'(t)=h''(t)=0$.
> 5. $h''=f''$ olduğundan $f''(t)=0$. $\blacksquare$
>
> **Tuzak:** $c$'nin $a$ ya da $b$ olmasına izin verilmez; kesişme noktası kesinlikle iç noktadır, yoksa üç ayrı sıfır elde edemezsiniz. Ayrıca Rolle'yi $h'$ için kullanmadan önce $h'$'nün sürekli olduğunu söylemeyi unutmayın (varlığı $h''$'nün olmasından gelir).
>
> **Cevap:** Rolle iki kez (önce $h$, sonra $h'$) uygulanır; $t\in(a,b)$ vardır ve $f''(t)=0$.

---

### S39. Polinom Oranında İki Adımlı L'Hôpital Belirsizliği
_Konu: L'Hôpital belirsizlikleri (0/0) · Zorluk: Kolay_  
Türkiye · Çıkmış bütünleme · [İstanbul Okan Üniv. · MAT 113, 2018 Bütünleme, Soru 1(b)](https://users.okan.edu.tr/sezgin.sezer/Fall2018/Mat113/pastexams/113buts18.pdf#page=1)

Mevcutsa, L'Hôpital kuralı kullanarak $\lim_{x\to 1} \frac{7x^3 - 17x^2 + 13x - 3}{3x^3 - 7x^2 + 5x - 1}$ limitini bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. $x = 1$ yerine konulduğunda pay $7(1)^3 - 17(1)^2 + 13(1) - 3 = 0$ ve payda $3(1)^3 - 7(1)^2 + 5(1) - 1 = 0$ olduğundan $\frac{0}{0}$ belirsizliği vardır; pay ve payda polinom olduğu için her yerde türevlenebilirdir.
> 2. İlk kez L'Hôpital kuralı uygulanırsa:
> $$\lim_{x\to 1} \frac{21x^2 - 34x + 13}{9x^2 - 14x + 5}$$
> elde edilir. $x = 1$ için pay $21 - 34 + 13 = 0$ ve payda $9 - 14 + 5 = 0$ olduğundan yeniden $\frac{0}{0}$ belirsizliği oluşur.
> 3. İkinci kez L'Hôpital kuralı uygulanırsa:
> $$\lim_{x\to 1} \frac{42x - 34}{18x - 14} = \frac{42(1) - 34}{18(1) - 14} = \frac{8}{4} = 2$$
> bulunur. Kaynaktaki cevapla aynı.
>
> **Cevap:** $2$

---

### S40. Trigonometrik Paylı $0/0$ Belirsizliği
_Konu: L'Hôpital belirsizlikleri (0/0) · Zorluk: Kolay_  
Yabancı · Çıkmış final · [University of Georgia · MATH 2250, 2019 Bahar Final, Soru 1(c)](https://math.uga.edu/sites/default/files/inline-files/final_S19_solutions.pdf#page=2)

Aşağıdaki limiti hesaplayınız; her adımda düşüncenizi kısaca açıklayınız. L'Hôpital kuralı uygularsanız nerede ve neden uygulayabildiğinizi belirtiniz:
$$\lim_{x\to \pi/2} \frac{\cos(x)}{x - \frac{\pi}{2}}$$

> [!example]- Çözüm (önce kendin dene)
> 1. $x \to \pi/2$ iken $\cos(\pi/2) = 0$ ve $\frac{\pi}{2} - \frac{\pi}{2} = 0$ olduğundan $\frac{0}{0}$ belirsizliği vardır.
> 2. Pay ve payda $x = \pi/2$ civarında türevlenebilir ve paydanın türevi $1 \ne 0$ olduğundan L'Hôpital kuralı uygulanabilir:
> $$\lim_{x\to \pi/2} \frac{\cos(x)}{x - \frac{\pi}{2}} = \lim_{x\to \pi/2} \frac{-\sin(x)}{1} = -\sin\!\left(\frac{\pi}{2}\right) = -1.$$
> 3. Limit değeri $-1$ olarak bulunur. Kaynaktaki cevapla aynı.
>
> **Cevap:** $-1$

---

### S41. Tanjant Paydalı $0/0$ Belirsizliği
_Konu: L'Hôpital belirsizlikleri (0/0) · Zorluk: Kolay_  
Yabancı · Çıkmış final · [McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 2(b)](https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=1)

Aşağıdaki limiti hesaplayınız (uygun olan yerlerde $\infty$, $-\infty$ veya "mevcut değil" ifadelerini kullanınız):
$$\lim_{\theta\to 0} \frac{\theta^2 - \theta}{\tan(4\theta)}$$

> [!example]- Çözüm (önce kendin dene)
> 1. $\theta \to 0$ iken $\theta^2 - \theta \to 0$ ve $\tan(0) = 0$ olduğundan $\frac{0}{0}$ belirsizliği vardır; pay ve payda $\theta = 0$ civarında türevlenebilirdir.
> 2. L'Hôpital kuralı uygulandığında payın türevi $2\theta - 1$, paydanın türevi $4\sec^2(4\theta)$ olur:
> $$\lim_{\theta\to 0} \frac{\theta^2 - \theta}{\tan(4\theta)} = \lim_{\theta\to 0} \frac{2\theta - 1}{4\sec^2(4\theta)}.$$
> 3. $\theta = 0$ yerine konulduğunda $\frac{2(0) - 1}{4\sec^2(0)} = \frac{-1}{4\cdot 1^2} = -\frac{1}{4}$ bulunur. Kaynaktaki cevapla aynı.
>
> **Cevap:** $-\frac{1}{4}$

---

### S42. Sonsuzda $\infty/\infty$ Belirsizliği
_Konu: L'Hôpital belirsizlikleri ($\infty/\infty$) · Zorluk: Kolay_  
Yabancı · Çıkmış final · [University of Georgia · MATH 2250, 2019 Bahar Final, Soru 1(d)](https://math.uga.edu/sites/default/files/inline-files/final_S19_solutions.pdf#page=2)

Aşağıdaki limiti hesaplayınız; düşüncenizi kısaca açıklayınız. L'Hôpital kuralı uygularsanız nerede ve neden uygulayabildiğinizi belirtiniz. Sonuç $\infty$, $-\infty$ veya "mevcut değil" ise cevabınızı kısaca açıklayınız:
$$\lim_{x\to \infty} \frac{3x^2(x - 1)}{x^2 - 2}$$

> [!example]- Çözüm (önce kendin dene)
> 1. $x \to \infty$ iken $3x^2(x-1) = 3x^3 - 3x^2 \to \infty$ ve $x^2 - 2 \to \infty$ olduğundan $\frac{\infty}{\infty}$ belirsizliği vardır. Pay ve payda polinomdur.
> 2. İlk kez L'Hôpital kuralı uygulanırsa:
> $$\lim_{x\to \infty} \frac{9x^2 - 6x}{2x}$$
> elde edilir; $9x^2 - 6x = x(9x - 6) \to \infty$ ve $2x \to \infty$ olduğundan yeniden $\frac{\infty}{\infty}$ belirsizliği vardır.
> 3. İkinci kez L'Hôpital kuralı uygulanırsa:
> $$\lim_{x\to \infty} \frac{18x - 6}{2} = \lim_{x\to \infty} (9x - 3) = \infty$$
> bulunur (pay ve payda $x^2$'ye bölünerek de $\lim_{x\to\infty}\frac{3(x-1)}{1-2/x^2}=\infty$ görülür). Kaynaktaki cevapla aynı.
>
> **Cevap:** $\infty$

---

### S43. Köklü İfadelerde $\infty - \infty$ Belirsizliği
_Konu: L'Hôpital belirsizlikleri ($\infty - \infty$) · Zorluk: Orta_  
Yabancı · Çıkmış final · [McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 2(c)](https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=1)

Aşağıdaki limiti hesaplayınız (uygun olan yerlerde $\infty$, $-\infty$ veya "mevcut değil" ifadelerini kullanınız):
$$\lim_{x\to \infty} \left(\sqrt{x^2 + 5x} - \sqrt{x^2 + 2x}\right)$$

> [!example]- Çözüm (önce kendin dene)
> 1. $x \to \infty$ iken her iki karekök de $\infty$'a gittiğinden $\infty - \infty$ belirsizliği oluşur. $t = \frac{1}{x}$ dönüşümü yapılırsa $x \to \infty$ iken $t \to 0^+$ olur:
> $$\sqrt{\frac{1}{t^2} + \frac{5}{t}} - \sqrt{\frac{1}{t^2} + \frac{2}{t}} = \frac{\sqrt{1 + 5t} - \sqrt{1 + 2t}}{t}.$$
> 2. $t \to 0^+$ iken pay $1 - 1 = 0$ ve payda $0$ olduğundan $\frac{0}{0}$ belirsizliği elde edilir. L'Hôpital kuralı uygulanırsa:
> $$\lim_{t\to 0^+} \frac{\frac{5}{2\sqrt{1+5t}} - \frac{2}{2\sqrt{1+2t}}}{1} = \frac{5}{2} - \frac{2}{2} = \frac{3}{2}.$$
> 3. Aynı sonuç eşlenikle çarpma yoluyla $\lim_{x\to\infty}\frac{3x}{\sqrt{x^2+5x}+\sqrt{x^2+2x}} = \frac{3}{1+1} = \frac{3}{2}$ şeklinde de doğrulanır. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\frac{3}{2}$

---

### S44. Çarpım Fonksiyonunda Yatay Teğet (Kritik Noktalar)
_Konu: Kritik nokta · Zorluk: Orta_  
Yabancı · Çıkmış final · [McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 9](https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=2)

$y = (x - 5)^4(2x - 1)^5$ eğrisine çizilen teğet doğrusunun hangi $x$ değerleri için yatay olduğunu bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. Teğet doğrusunun yatay olması için eğimin sıfır, yani $\frac{dy}{dx} = 0$ olması gerekir. Çarpım ve zincir kuralı ile türev alınır:
> $$\frac{dy}{dx} = 4(x-5)^3(2x-1)^5 + (x-5)^4 \cdot 5(2x-1)^4 \cdot 2 = 4(x-5)^3(2x-1)^5 + 10(x-5)^4(2x-1)^4.$$
> 2. Ortak çarpan olan $2(x-5)^3(2x-1)^4$ parantezine alınır:
> $$\frac{dy}{dx} = 2(x-5)^3(2x-1)^4 \big[2(2x-1) + 5(x-5)\big] = 2(x-5)^3(2x-1)^4 (9x - 27) = 18(x-5)^3(2x-1)^4(x-3).$$
> 3. $\frac{dy}{dx} = 0$ denkleminin kökleri $x = 5$, $x = \frac{1}{2}$ ve $x = 3$ olarak bulunur. Kaynaktaki cevapla aynı.
>
> **Cevap:** $x = 5,\; x = \frac{1}{2},\; x = 3$

---

### S45. Kapalı Aralıkta Rasyonel Fonksiyonun Mutlak Ekstremumu
_Konu: Kapalı aralıkta mutlak ekstremum · Zorluk: Orta_  
Yabancı · Çıkmış final · [University of Georgia · MATH 2250, 2019 Bahar Final, Soru 8](https://math.uga.edu/sites/default/files/inline-files/final_S19_solutions.pdf#page=9)

$[-10, 1]$ aralığı üzerinde aşağıdaki fonksiyonun mutlak maksimum ve mutlak minimum değerlerini türev kullanarak bulunuz:
$$f(x) = \frac{x}{x^2 + 9}$$

> [!example]- Çözüm (önce kendin dene)
> 1. Payda $x^2 + 9 \ge 9 > 0$ olduğundan $f$ tüm gerçel sayılarda, dolayısıyla $[-10, 1]$ kapalı aralığında sürekli ve türevlenebilirdir. Bölüm kuralıyla türev:
> $$f'(x) = \frac{(x^2 + 9)(1) - x(2x)}{(x^2 + 9)^2} = \frac{9 - x^2}{(x^2 + 9)^2}.$$
> 2. Kritik noktalar için $f'(x) = 0 \implies 9 - x^2 = 0 \implies x = \pm 3$ bulunur. Bunlardan yalnızca $x = -3$, $[-10, 1]$ aralığının içindedir ($x = 3$ aralık dışındadır).
> 3. Uç noktalar ve aralıktaki kritik noktada fonksiyon değerleri hesaplanır:
> $$f(-10) = \frac{-10}{100 + 9} = -\frac{10}{109}, \qquad f(-3) = \frac{-3}{9 + 9} = -\frac{1}{6}, \qquad f(1) = \frac{1}{1 + 9} = \frac{1}{10}.$$
> 4. $-\frac{1}{6} < -\frac{10}{109} < \frac{1}{10}$ olduğundan mutlak minimum değer $-\frac{1}{6}$ ($x = -3$'te) ve mutlak maksimum değer $\frac{1}{10}$ ($x = 1$'de) olur. Kaynaktaki cevapla aynı.
>
> **Cevap:** Mutlak maksimum $\frac{1}{10}$ ($x = 1$), mutlak minimum $-\frac{1}{6}$ ($x = -3$)

---

### S46. Köşeli Kritik Noktalı Fonksiyonun Mutlak Ekstremumu
_Konu: Kapalı aralıkta mutlak ekstremum · Zorluk: Orta_  
Yabancı · Çıkmış final · [McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 13](https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=2)

$f(x) = (2x - 1)\sqrt[3]{x}$ fonksiyonunun $[-1, 1]$ aralığındaki mutlak ekstremumlarını bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. $f(x) = 2x^{4/3} - x^{1/3}$ fonksiyonu $[-1, 1]$ kapalı aralığında süreklidir. Türevi:
> $$f'(x) = \frac{8}{3}x^{1/3} - \frac{1}{3}x^{-2/3} = \frac{8x - 1}{3x^{2/3}}.$$
> 2. Kritik noktalar: $f'(x) = 0 \implies x = \frac{1}{8}$ ve $f'(x)$'in tanımsız olduğu $x = 0$ noktalarının ikisi de $(-1, 1)$ aralığındadır.
> 3. Uç noktalarda ve kritik noktalarda $f$ değerleri hesaplanır:
> $$f(-1) = (2(-1) - 1)\sqrt[3]{-1} = (-3)(-1) = 3, \qquad f(0) = 0,$$
> $$f\!\left(\frac{1}{8}\right) = \left(2\cdot\frac{1}{8} - 1\right)\sqrt[3]{\frac{1}{8}} = \left(-\frac{3}{4}\right)\left(\frac{1}{2}\right) = -\frac{3}{8}, \qquad f(1) = (2 - 1)\sqrt[3]{1} = 1.$$
> 4. Değerler karşılaştırıldığında en büyük değer $(-1, 3)$ noktasında $3$, en küçük değer $(\frac{1}{8}, -\frac{3}{8})$ noktasında $-\frac{3}{8}$ bulunur. Kaynaktaki cevapla aynı.
>
> **Cevap:** Mutlak maksimum $(-1, 3)$, mutlak minimum $\left(\frac{1}{8}, -\frac{3}{8}\right)$

---

### S47. Ortalama Değer Teoremi ve Hipotez İhlali
_Konu: Ortalama Değer Teoremi · Zorluk: Orta_  
Yabancı · Çıkmış final · [McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 5](https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=1)

$f(x) = \frac{4}{x - 1}$ olsun.  
(a) $[2, 5]$ aralığında bu $f$ fonksiyonu için Ortalama Değer Teoremi'nin sonucunu sağlayan tüm $c$ sayılarını bulunuz.  
(b) $[0, 2]$ aralığında bu $f$ fonksiyonu için Ortalama Değer Teoremi'nin sonucunu sağlayan hiçbir $c$ değeri olmadığını gösteriniz. Bu durum Ortalama Değer Teoremi ile neden çelişmez?

> [!example]- Çözüm (önce kendin dene)
> 1. $f'(x) = -\frac{4}{(x-1)^2}$ olur.
> 2. **(a)** $f$, $[2, 5]$ üzerinde sürekli ve $(2, 5)$ üzerinde türevlenebilir olduğundan Ortalama Değer Teoremi uygulanır. Ortalama değişim hızı:
> $$\frac{f(5) - f(2)}{5 - 2} = \frac{\frac{4}{4} - \frac{4}{1}}{3} = \frac{1 - 4}{3} = -1.$$
> $f'(c) = -1$ eşitliğinden $-\frac{4}{(c-1)^2} = -1 \implies (c-1)^2 = 4 \implies c - 1 = \pm 2$, yani $c = 3$ veya $c = -1$ bulunur. $(2, 5)$ açık aralığında yer alan tek değer $c = 3$'tür.
> 3. **(b)** $[0, 2]$ aralığında ortalama değişim hızı $\frac{f(2) - f(0)}{2 - 0} = \frac{4 - (-4)}{2} = 4$'tür. $f'(c) = 4$ için $-\frac{4}{(c-1)^2} = 4 \implies (c-1)^2 = -1$ gerekir; ancak her $c \in (0, 2)\setminus\{1\}$ için $-\frac{4}{(c-1)^2} < 0 \ne 4$ olduğundan sağlayan bir $c$ değeri yoktur.
> 4. Bu durum Ortalama Değer Teoremi ile çelişmez; çünkü $f$ fonksiyonu $x = 1 \in [0, 2]$ noktasında süreksizdir (teoremin $[0, 2]$ üzerinde süreklilik hipotezi sağlanmaz). Kaynaktaki cevapla aynı.
>
> **Cevap:** (a) $c = 3$; (b) Tüm $c \in (0,2)$ için $f'(c) < 0 \ne 4$ olduğundan $c$ yoktur; $f$, $x=1$'de süreksiz olduğu için teoremle çelişmez.

---

### S48. L'Hôpital ile $\infty \cdot 0$ Belirsizliği
_Konu: L'Hôpital Kuralı ($\infty \cdot 0$ Belirsizliği) · Zorluk: Kolay_  
Yabancı · Çıkmış final · [University of Kentucky · MA 113, Güz 2010 Final, Soru 1(b)](https://www.ms.uky.edu/~MA113/exams/t4.f.10-sol.pdf#page=2)

Aşağıdaki limiti hesaplayınız:
$$\lim_{x \to \infty} x \sin\left(\frac{\pi}{x}\right)$$

> [!example]- Çözüm (önce kendin dene)
> 1. $x \to \infty$ iken $x \to \infty$ ve $\frac{\pi}{x} \to 0$ olduğundan $\sin\left(\frac{\pi}{x}\right) \to 0$ olur; yani ifade $\infty \cdot 0$ belirsizliği biçimindedir.
> 2. L'Hôpital kuralını uygulayabilmek için ifadeyi $\frac{0}{0}$ kesrine dönüştürelim: $\lim_{x \to \infty} x \sin\left(\frac{\pi}{x}\right) = \lim_{x \to \infty} \frac{\sin\left(\frac{\pi}{x}\right)}{\frac{1}{x}}$.
> 3. Pay ve paydanın $x$'e göre türevlerini alarak L'Hôpital kuralını uygulayalım: $\lim_{x \to \infty} \frac{-\frac{\pi}{x^2}\cos\left(\frac{\pi}{x}\right)}{-\frac{1}{x^2}} = \lim_{x \to \infty} \pi \cos\left(\frac{\pi}{x}\right)$.
> 4. $x \to \infty$ iken $\frac{\pi}{x} \to 0$ ve kosinüs fonksiyonu $0$'da sürekli olduğundan $\lim_{x \to \infty} \pi \cos\left(\frac{\pi}{x}\right) = \pi \cos(0) = \pi$ elde edilir.
> 5. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\pi$

---

### S49. Ortalama Değer ve Rolle Teoremi ile İkinci Türev Kökü
_Konu: Ortalama Değer Teoremi ve Rolle Teoremi · Zorluk: Orta_  
Yabancı · Çıkmış final · [McGill University · 201-NYA-05, Kış 2016 Final, Soru 9](https://www.math.mcgill.ca/rags/jacarc/exam16/NYA-Winter2016-short.pdf#page=1)

(a) Ortalama Değer Teoremi'ni ifade ediniz (veya açıklayınız).

(b) $f(x)$ iki kez türevlenebilir bir fonksiyon olsun ve $f(x)$'in en az iki kritik değeri bulunsun. $f''(x)$'in en az bir kökü olduğunu gösteriniz.

> [!example]- Çözüm (önce kendin dene)
> 1. **(a) Ortalama Değer Teoremi:** Eğer $f$ fonksiyonu $[a, b]$ kapalı aralığında sürekli ve $(a, b)$ açık aralığında türevlenebilir ise, $(a, b)$ aralığında $f(b) - f(a) = f'(c)(b - a)$ (yani $f'(c) = \frac{f(b) - f(a)}{b - a}$) eşitliğini sağlayan en az bir $c \in (a, b)$ sayısı vardır.
> 2. **(b)** $f$ fonksiyonu iki kez türevlenebilir olduğu için $f'$ her noktada tanımlıdır; dolayısıyla $f$'nin kritik değerleri yalnızca $f'(x) = 0$ denkleminin kökleri olabilir.
> 3. $f$'nin en az iki kritik değeri bulunduğundan $x_1 < x_2$ olmak üzere $f'(x_1) = 0$ ve $f'(x_2) = 0$ sağlayan iki nokta vardır.
> 4. $f''$ her yerde mevcut olduğundan $f'$ fonksiyonu $[x_1, x_2]$ aralığında sürekli ve $(x_1, x_2)$ aralığında türevlenebilirdir; ayrıca $f'(x_1) = f'(x_2) = 0$'dır. Rolle Teoremi gereğince $(x_1, x_2)$ aralığında $f''(c) = 0$ sağlayan en az bir $c \in (x_1, x_2)$ noktası vardır.
> 5. Kaynaktaki cevapla aynı.
>
> **Cevap:** (a) $[a, b]$'de sürekli, $(a, b)$'de türevlenebilir $f$ için $f(b) - f(a) = f'(c)(b - a)$ sağlayan $c \in (a, b)$ vardır. (b) Kritik noktalarda $f'(x_1) = f'(x_2) = 0$ olduğundan, $f'$'ye $[x_1, x_2]$ üzerinde Rolle Teoremi uygulanarak $f''(c) = 0$ sağlayan $c \in (x_1, x_2)$ elde edilir.

---

### S59. $\frac{5x}{3^{\sqrt x}}$ ve $(x+1)^{101/(e^x-1)}$ limitleri
_Konu: Büyüme hızı, $1^\infty$ belirsizliği · Zorluk: Orta_  
Türkiye · Çıkmış vize · [TOBB ETÜ · MAT 101 Matematik I, 2013 Güz 2. Ara Sınav (20 Kasım 2013), Soru 3](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_2.pdf#page=3)

Limitleri (varsa) hesaplayın.

a) $\displaystyle\lim_{x\to\infty}\frac{5x}{3^{\sqrt x}}$  
b) $\displaystyle\lim_{x\to0}(x+1)^{\frac{101}{e^x-1}}$

> [!example]- Çözüm (önce kendin dene)
> 1. **(a)** Biçim $\frac\infty\infty$. Doğrudan türev almak yerine $t=\sqrt x$ ($x=t^2$, $t\to\infty$) koymak ifadeyi temizler:
> $$\lim_{t\to\infty}\frac{5t^2}{3^t}.$$
> 2. İki kez L'Hôpital uygula (her adımda biçim yine $\frac\infty\infty$):
> $$\lim_{t\to\infty}\frac{10t}{3^t\ln3}=\lim_{t\to\infty}\frac{10}{3^t(\ln3)^2}=0.$$
> 3. **(b)** $x\to0$ iken taban $\to1$, üs $\to\pm\infty$: biçim $1^\infty$. $y$ ifadenin kendisi olsun:
> $$\ln y=\frac{101\ln(1+x)}{e^x-1}\qquad\left(\tfrac00\right).$$
> 4. L'Hôpital:
> $$\lim_{x\to0}\ln y=101\lim_{x\to0}\frac{\frac1{1+x}}{e^x}=101.$$
> 5. Üstele geri dön: $\lim y=e^{101}$.
> 6. **Kısa yol kontrolü:** $1^\infty$ biçiminde $\lim u^v=e^{\lim v(u-1)}$. Burada $v(u-1)=\dfrac{101x}{e^x-1}\to101$. ✓
>
> **Tuzak:** (b)'de "$1$'in her kuvveti $1$'dir" deyip $1$ yazmak. $1^\infty$ belirsizdir. Diğer hata, $101$'i bulup $e^{101}$'e geri dönmemektir.
>
> **Cevap:** (a) $0$; (b) $e^{101}$.

---

### S60. $\displaystyle\lim_{x\to\infty}(e^{6x}+11x)^{17/x}$
_Konu: $\infty^0$ belirsizliği, baskın terim · Zorluk: Orta_  
Türkiye · Çıkmış final · [TOBB ETÜ · MAT 101 Matematik I, 2014 Güz Final (8 Aralık 2014), Soru 5(b)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1415guz/final.pdf#page=4)

$\displaystyle\lim_{x\to\infty}\left(e^{6x}+11x\right)^{\frac{17}{x}}$ limitini hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. Taban $\to\infty$, üs $\to0$: biçim $\infty^0$, belirsiz. Logaritma al:
> $$\ln y=\frac{17\ln(e^{6x}+11x)}{x}\qquad\left(\tfrac\infty\infty\right).$$
> 2. **L'Hôpital yerine baskın terim:** Logaritmanın içinde $e^{6x}$'i paranteze al:
> $$\ln(e^{6x}+11x)=\ln\!\big(e^{6x}(1+11xe^{-6x})\big)=6x+\ln(1+11xe^{-6x}).$$
> 3. $xe^{-6x}\to0$ olduğundan ikinci terim $\ln1=0$'a gider. Buna göre
> $$\ln y=17\cdot\frac{6x+\ln(1+11xe^{-6x})}{x}\to17\cdot6=102.$$
> 4. $\lim y=e^{102}$.
> 5. **L'Hôpital ile kontrol:** $17\cdot\dfrac{6e^{6x}+11}{e^{6x}+11x}$; pay ve paydayı $e^{6x}$'e böl: $17\cdot\dfrac{6+11e^{-6x}}{1+11xe^{-6x}}\to102$ ✓.
>
> **Tuzak:** $\ln(e^{6x}+11x)=6x+\ln(11x)$ yazmak. Toplamın logaritması ayrılmaz; önce ortak çarpan parantezine al.
>
> **Cevap:** $e^{102}$.

---

### S61. $\displaystyle\lim_{x\to0^+}\left(\frac{3x+1}{\sin x}-\frac1x\right)$
_Konu: $\infty-\infty$ belirsizliği · Zorluk: Orta_  
Türkiye · Çıkmış final · [TOBB ETÜ · MAT 101 Matematik I, 2013 Güz Final (19 Aralık 2013), Soru 5](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/final.pdf#page=4)

$\displaystyle\lim_{x\to0^+}\left(\frac{3x+1}{\sin x}-\frac1x\right)$ limitini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. İki terim de $+\infty$'a gider: $\infty-\infty$. L'Hôpital yalnız bölüme uygulanır, bu yüzden payda eşitle:
> $$\frac{(3x+1)x-\sin x}{x\sin x}=\frac{3x^2+x-\sin x}{x\sin x}\qquad\left(\tfrac00\right).$$
> 2. Birinci L'Hôpital:
> $$\lim_{x\to0^+}\frac{6x+1-\cos x}{\sin x+x\cos x}\qquad\left(\tfrac00\right).$$
> 3. Biçim hâlâ $\frac00$, ikinci L'Hôpital:
> $$\lim_{x\to0^+}\frac{6+\sin x}{2\cos x-x\sin x}=\frac{6}{2}=3.$$
> 4. **Parçalayarak kontrol:** $\dfrac{3x+1}{\sin x}-\dfrac1x=3\cdot\dfrac{x}{\sin x}+\dfrac{x-\sin x}{x\sin x}$. İlk terim $3$'e, ikincisi $\dfrac{x^3/6}{x^2}\to0$'a gider. Toplam $3$ ✓.
>
> **Tuzak:** "$\infty-\infty=0$" demek. Ayrıca paydadaki $x\sin x$'in türevinde çarpım kuralı gerekir; $(x\sin x)'=\cos x$ değildir.
>
> **Cevap:** $3$.

---

### S62. $4x^4-2x-3$ polinomunun tam iki reel kökü olduğunu gösterme
_Konu: Ara Değer Teoremi + Rolle, kök sayısı · Zorluk: Orta_  
Türkiye · Çıkmış vize · [TOBB ETÜ · MAT 101 Matematik I, 2013 Güz 2. Ara Sınav (20 Kasım 2013), Soru 2(b)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_2.pdf#page=2)

$P(x)=4x^4-2x-3$ polinomunun tam olarak iki reel kökü olduğunu gösterin.

> [!example]- Çözüm (önce kendin dene)
> 1. **İspat planı:** "Tam iki" iki ayrı iddiadır: *en az iki* (Ara Değer Teoremi) ve *en çok iki* (Rolle).
> 2. **En az iki kök:** $P$ polinom olduğu için her yerde süreklidir.
> $$P(-1)=4+2-3=3>0,\quad P(0)=-3<0,\quad P(1)=-1<0,\quad P(2)=64-4-3=57>0.$$
> İşaret $(-1,0)$'da ve $(1,2)$'de değişir. Ara Değer Teoremi'ne göre bu iki **ayrık** aralığın her birinde en az bir kök vardır.
> 3. **En çok iki kök:** Çelişki için üç farklı kök $r_1<r_2<r_3$ olsun. $P$ her yerde türevlenebilir ve $P(r_1)=P(r_2)=P(r_3)=0$ olduğundan Rolle, $(r_1,r_2)$ ve $(r_2,r_3)$ aralıklarının her birinde $P'=0$ olan bir nokta verir. Yani $P'$'nin en az iki farklı kökü olmalıdır.
> 4. Oysa $P'(x)=16x^3-2=0\iff x^3=\frac18\iff x=\frac12$; tek reel kök. Çelişki.
> 5. Kök sayısı hem en az hem en çok $2$, yani tam $2$'dir. $\blacksquare$
>
> **Tuzak:** Yalnız işaret değişimini gösterip bırakmak. Bu "en az iki" demektir; soru "tam iki" istiyor. Rolle'yi kullanırken türevlenebilirliği de yaz.
>
> **Cevap:** Kökler $(-1,0)$ ve $(1,2)$ aralıklarındadır; $P'$'nin tek kökü olduğundan üçüncü kök olamaz.

---

### S63. $\displaystyle\lim_{x\to0}\frac{e^{-1/x^2}}{x^3}$
_Konu: Değişken değiştirip L'Hôpital uygulama · Zorluk: Zor_  
Türkiye · Çıkmış final · [Bilkent Üniversitesi · Math 113, 2005 Güz Final (28 Aralık 2005), Soru 2(a)](https://sertoz.bilkent.edu.tr/courses/math113/2005/final-sol.pdf#page=1)

$\displaystyle\lim_{x\to0}\frac{e^{-1/x^2}}{x^3}$ limitini hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. $x\to0$ iken $-\frac1{x^2}\to-\infty$, pay $\to0$; payda da $0$: biçim $\frac00$.
> 2. **Neden doğrudan L'Hôpital olmaz?** Payın türevi $\frac{2}{x^3}e^{-1/x^2}$ olur ve ifade $\dfrac{2e^{-1/x^2}}{3x^5}$'e döner. Paydanın derecesi **artar**, ifade kötüleşir. Yöntemi değiştirmek gerekir.
> 3. $t=\frac1x$ koy. $x\to0^\pm$ iken $t\to\pm\infty$ olur:
> $$\frac{e^{-1/x^2}}{x^3}=t^3e^{-t^2}=\frac{t^3}{e^{t^2}}\qquad\left(\tfrac{\pm\infty}{\infty}\right).$$
> 4. Şimdi L'Hôpital işe yarar:
> $$\lim_{t\to\pm\infty}\frac{3t^2}{2te^{t^2}}=\lim_{t\to\pm\infty}\frac{3t}{2e^{t^2}}=\lim_{t\to\pm\infty}\frac{3}{4te^{t^2}}=0.$$
> 5. İki tek taraflı limit de $0$ olduğundan limit $0$'dır.
> 6. **Anlamı:** $e^{-1/x^2}$, $0$ yakınında $x$'in her kuvvetinden hızlı sıfıra gider. Aynı yöntem $\frac{e^{-1/x^2}}{x^n}\to0$ sonucunu her $n$ için verir.
>
> **Tuzak:** L'Hôpital'i kör biçimde tekrarlamak. İfade her adımda büyüyorsa dur, $t=\frac1x$ dene. $t\to-\infty$ yönünü de kontrol etmeyi unutma.
>
> **Cevap:** $0$.

---

### S64. Parçalı fonksiyonun $[0,8]$ üzerindeki mutlak ekstremumları
_Konu: Kapalı aralık yöntemi, birleşme noktası · Zorluk: Orta_  
Türkiye · Çıkmış vize · [Bilkent Üniversitesi · Math 113, 2005 Güz Second Midterm (2 Aralık 2005), Soru 3](https://sertoz.bilkent.edu.tr/courses/math113/2005/midterm2-sol.pdf#page=2)

$$f(x)=\begin{cases}x^3-4x^2-3x+8,&0\le x\le5\\ x^2-14x+63,&5\le x\le8\end{cases}$$
fonksiyonunun $[0,8]$ üzerindeki en küçük ve en büyük değerlerini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. **Süreklilik:** $x=5$'te birinci parça $125-100-15+8=18$, ikinci parça $25-70+63=18$ verir. $f$ sürekli, aralık kapalı; Ekstremum Değer Teoremi'ne göre maksimum ve minimum **vardır**.
> 2. **$(0,5)$ içindeki kritik noktalar:** $f'(x)=3x^2-8x-3=(3x+1)(x-3)=0$. $x=-\frac13$ aralık dışında, $x=3$ içeride.
> 3. **$(5,8)$ içindeki kritik noktalar:** $f'(x)=2x-14=0\Rightarrow x=7$.
> 4. **Birleşme noktası:** $f'_-(5)=75-40-3=32$, $f'_+(5)=10-14=-4$. Eşit değiller, yani $f'(5)$ yok; $x=5$ de **kritik noktadır**.
> 5. Aday listesi (uçlar + kritik noktalar):
> $$f(0)=8,\quad f(3)=27-36-9+8=-10,\quad f(5)=18,\quad f(7)=49-98+63=14,\quad f(8)=64-112+63=15.$$
> 6. En küçük $-10$, en büyük $18$.
>
> **Tuzak:** $x=5$'i listeye almamak. Burada maksimum tam olarak o köşede oluşuyor; atlayan $15$ bulur.
>
> **Cevap:** Mutlak minimum $f(3)=-10$; mutlak maksimum $f(5)=18$.

---

### S65. Parçalı fonksiyonda Ortalama Değer Teoremi
_Konu: ODT koşulları ve $c$ değerleri · Zorluk: Orta_  
Türkiye · Çıkmış vize · [Okan Üniversitesi · MAT 113, 2014 Güz İkinci Arasınav (5 Aralık 2014), Soru 7](https://users.okan.edu.tr/sezgin.sezer/summer2016/mat113/113t2f2014_sols.pdf#page=5)

$$g(x)=\begin{cases}x^3,&-2\le x\le0\\ x^2,&0<x\le2\end{cases}$$

a) $x=0$'daki sol ve sağ türevleri bulun.  
b) $g$ bu aralıkta Ortalama Değer Teoremi'nin koşullarını sağlar mı? Açıklayın.  
c) Teoremin sonucundaki $\dfrac{g(b)-g(a)}{b-a}=g'(c)$ eşitliğini sağlayan bütün $c$ değerlerini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. **(a)** $g(0)=0$. Tanımdan:
> $$g'_-(0)=\lim_{h\to0^-}\frac{h^3-0}{h}=0,\qquad g'_+(0)=\lim_{h\to0^+}\frac{h^2-0}{h}=0.$$
> Eşit olduklarından $g'(0)=0$ vardır.
> 2. **(b)** $x\ne0$ noktalarında $g$ polinomdur, $0$'da (a)'ya göre türevlenebilir. Türevlenebilirlik sürekliliği gerektirir. Buna göre $g$, $[-2,2]$'de sürekli ve $(-2,2)$'de türevlenebilirdir; koşullar **sağlanır**.
> 3. **(c)** Kirişin eğimi:
> $$\frac{g(2)-g(-2)}{2-(-2)}=\frac{4-(-8)}{4}=3.$$
> 4. **Sol parça** ($-2<c<0$): $3c^2=3\Rightarrow c=\pm1$; yalnız $c=-1$ bu parçada.
> 5. **Sağ parça** ($0<c<2$): $2c=3\Rightarrow c=\frac32$, parçanın içinde.
> 6. $c=0$: $g'(0)=0\ne3$. Sonuç: $c\in\{-1,\frac32\}$. Teorem "en az bir" der; burada iki tane var.
>
> **Tuzak:** Bulunan her kökü kabul etmek. $c=1$, $3c^2=3$'ü sağlar ama orada kural $x^3$ değil $x^2$'dir. Her kökü kendi parçasında kontrol et.
>
> **Cevap:** (a) ikisi de $0$; (b) evet; (c) $c=-1$ ve $c=\dfrac32$.

---

### S66. $\ln\cos x$ ve $\cot^2 2x$ içeren parçalı fonksiyonun sürekliliği
_Konu: Belirsizlikle süreklilik inceleme · Zorluk: Orta_  
Türkiye · Çıkmış bütünleme · [Ondokuz Mayıs Üniversitesi · Analiz I, Bütünleme Sınavı (3 Şubat 2024), Soru 9](https://mat-fen.omu.edu.tr/en/degisken/odevler-quizler-calisma-sorulari-cevap-anahtarlari-2/analizI05022024.pdf#page=1)

$$f(x)=\begin{cases}(x+2)^2+\ln\cos x,&x\le0\\[4pt] \dfrac{e^x}{x^2\cot^2 2x},&x>0\end{cases}$$
fonksiyonunun $x=0$ noktasındaki sürekliliğini inceleyin.

> [!example]- Çözüm (önce kendin dene)
> 1. **Süreklilik için üç şey gerekir:** $f(0)$ tanımlı, iki tek taraflı limit var ve üçü de eşit.
> 2. **Değer ve sol limit:** $x\le0$ kuralı $0$'da süreklidir ($\cos0=1>0$):
> $$f(0)=\lim_{x\to0^-}f(x)=(0+2)^2+\ln1=4.$$
> 3. **Sağ limit:** $x^2\cot^2 2x$ ifadesi $0\cdot\infty$ biçimindedir. $\cot=\frac1{\tan}$ yazmak belirsizliği tanıdık hâle getirir:
> $$\frac{e^x}{x^2\cot^2 2x}=e^x\cdot\frac{\tan^2 2x}{x^2}=e^x\left(\frac{\tan 2x}{x}\right)^2.$$
> 4. $\displaystyle\lim_{x\to0}\frac{\tan2x}{x}=\lim_{x\to0}2\cdot\frac{\tan 2x}{2x}=2$ (L'Hôpital ile de $\frac{2\sec^2 2x}{1}\to2$). Böylece
> $$\lim_{x\to0^+}f(x)=1\cdot2^2=4.$$
> 5. $f(0)=\lim_{x\to0^-}f=\lim_{x\to0^+}f=4$, yani $f$ $x=0$'da **süreklidir**.
>
> **Tuzak:** $\left(\frac{\tan2x}{x}\right)^2$ limitinde kareyi unutup $2$ yazmak; o zaman yanlışlıkla "süreksiz" denir.
>
> **Cevap:** Üç değer de $4$; $f$, $x=0$'da süreklidir.

---

### S67. $(e^{-x}+3x)^{2/x}$ ve arcsec–arctan limiti
_Konu: $1^\infty$ ve sonsuzda $0/0$ · Zorluk: Zor_  
Yabancı · Çıkmış vize · [University of Toronto · MAT186H1F Calculus I, 2015 Güz Term Test 2, Soru 5](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov15.pdf#page=6)

Her limitin hangi belirsizlik türünde olduğunu belirtin, sonra hesaplayın.

a) $\displaystyle\lim_{x\to0^+}\left(e^{-x}+3x\right)^{2/x}$  
b) $\displaystyle\lim_{x\to-\infty}\frac{\pi-2\operatorname{arcsec}(2x)}{\pi+2\arctan(3x)}$

(Not: Sınavın soru ortalaması 5,93/10 olarak verilmiş. $\operatorname{arcsec}u=\arccos\frac1u$, $|u|\ge1$.)

> [!example]- Çözüm (önce kendin dene)
> 1. **(a)** Taban $\to1$, üs $\to\infty$: biçim $1^\infty$. Logaritma al, sonra L'Hôpital uygula:
> $$\lim_{x\to0^+}\frac{2\ln(e^{-x}+3x)}{x}=2\lim_{x\to0^+}\frac{-e^{-x}+3}{e^{-x}+3x}=2\cdot\frac{-1+3}{1}=4.$$
> 2. Limit $e^4$'tür.
> 3. **(b)** $x\to-\infty$ iken $\operatorname{arcsec}(2x)=\arccos\frac1{2x}\to\arccos0=\frac\pi2$ ve $\arctan(3x)\to-\frac\pi2$. Pay ve payda $0$'a gider: $\frac00$.
> 4. **Türevler:** $\operatorname{arcsec}(2x)=\arccos\frac{1}{2x}$ için zincir kuralı, $x<0$ iken
> $$\frac{d}{dx}\operatorname{arcsec}(2x)=\frac{2}{|2x|\sqrt{4x^2-1}}=\frac{1}{|x|\sqrt{4x^2-1}},\qquad \frac{d}{dx}\arctan(3x)=\frac{3}{1+9x^2}.$$
> 5. L'Hôpital:
> $$\lim_{x\to-\infty}\frac{-\dfrac{2}{|x|\sqrt{4x^2-1}}}{\dfrac{6}{1+9x^2}}=-\frac13\lim_{x\to-\infty}\frac{1+9x^2}{|x|\sqrt{4x^2-1}}.$$
> 6. $\sqrt{4x^2-1}=|x|\sqrt{4-\frac1{x^2}}$ olduğundan payda $x^2\sqrt{4-\frac1{x^2}}$ olur:
> $$-\frac13\cdot\lim_{x\to-\infty}\frac{\frac1{x^2}+9}{\sqrt{4-\frac1{x^2}}}=-\frac13\cdot\frac92=-\frac32.$$
> 7. Burada ikinci kez L'Hôpital uygulamak ifadeyi karmaşıklaştırır; en yüksek kuvvete bölmek yeterlidir.
>
> **Tuzak:** arcsec türevindeki mutlak değeri düşürmek. $x\to-\infty$ olduğu için $|x|=-x$'tir; mutlak değer unutulursa işaret ters çıkar ve $+\frac32$ bulunur.
>
> **Cevap:** (a) $1^\infty$, $e^4$; (b) $\frac00$, $-\dfrac32$.

---

### S68. $\frac{x}{\ln x}=4$ denkleminin kaç çözümü var?
_Konu: Monotonlukla kök sayısı, parametreye genelleme · Zorluk: Zor_  
Yabancı · Çıkmış final · [UBC · MATH 100, Aralık 2019 Final, Soru 12](https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100/December_2019/Question_12)

$\dfrac{x}{\ln x}=4$ denkleminin kaç çözümü vardır? Cevabınızı gerekçelendirin.

> [!example]- Çözüm (önce kendin dene)
> 1. **Tanım:** $x>0$ ve $x\ne1$. Payda sorununu kaldırmak için $x=4\ln x$ yaz ve $f(x)=x-4\ln x$ ($x>0$) tanımla. $f(1)=1\ne0$ olduğundan bu dönüşüm yeni kök eklemez; iki denklemin çözümleri aynıdır.
> 2. **Monotonluk:** $f'(x)=1-\frac4x$. $(0,4)$'te $f'<0$ (azalan), $(4,\infty)$'da $f'>0$ (artan). $x=4$ mutlak minimumdur:
> $$f(4)=4-4\ln4=4(1-\ln4)<0\qquad(4>e\Rightarrow\ln4>1).$$
> 3. **Her kolda bir kök:** $f(1)=1>0$ ve $f(4)<0$, dolayısıyla Ara Değer Teoremi $(1,4)$'te bir kök verir. $f(16)=16-16\ln2=16(1-\ln2)>0$, dolayısıyla $(4,16)$'da da bir kök vardır.
> 4. **Başka kök yok:** $f$, $(0,4)$ ve $(4,\infty)$ üzerinde kesin monoton olduğundan her kolda en çok bir kök bulunur. Toplam **iki** çözüm (yaklaşık $1{,}43$ ve $8{,}61$).
> 5. **Genelleme ($\frac{x}{\ln x}=k$):** $h(x)=\frac x{\ln x}$ için $h'(x)=\dfrac{\ln x-1}{(\ln x)^2}$. $(1,\infty)$'da minimum $h(e)=e$; $(0,1)$'de ise $h$ azalır ve bütün negatif değerleri birer kez alır. Buna göre
> $$k<0:\ 1\text{ çözüm},\qquad 0\le k<e:\ 0,\qquad k=e:\ 1,\qquad k>e:\ 2.$$
> $4>e$ olduğundan iki çözüm bulunması bu tabloyla uyumludur.
>
> **Tuzak:** Yalnız "kritik nokta bir tane, demek ki bir kök var" demek. Kök sayısını **minimum değerin işareti** ile uç davranış belirler.
>
> **Cevap:** Tam iki çözüm; biri $(1,4)$, diğeri $(4,16)$ aralığında.

---

### S69. $2<f'(x)<5$ ve $f(4)=2$ ise $f(1)$ hangi değerleri alabilir?
_Konu: ODT ile değer aralığı bulma · Zorluk: Orta_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 1A (Prof. Paulin), 2019 Güz Midterm 2 (002), Soru 3](https://math.berkeley.edu/~apaulin/1AMidterm2%28002%29Fall2019sol.pdf#page=5)

$f$, $\mathbb R$ üzerinde türevlenebilir ve her $x$ için $2<f'(x)<5$ olsun. $f(4)=2$ ise $f(1)$'in alabileceği değerler nelerdir?

> [!example]- Çözüm (önce kendin dene)
> 1. $f$ her yerde türevlenebilir, dolayısıyla $[1,4]$'te sürekli ve $(1,4)$'te türevlenebilir. ODT uygulanabilir: bir $c\in(1,4)$ için
> $$\frac{f(4)-f(1)}{4-1}=f'(c).$$
> 2. $2<f'(c)<5$ olduğundan
> $$6<2-f(1)<15.$$
> 3. $2$ çıkar ve $-1$ ile çarp (eşitsizlik yön değiştirir): $4<-f(1)<13\Rightarrow-13<f(1)<-4$.
> 4. **Hepsi gerçekten alınır mı?** "Alabileceği değerler" sorulduğu için bunu da göstermek gerekir. $2<m<5$ olan her $m$ için $f(x)=2+m(x-4)$ koşulları sağlar ve $f(1)=2-3m$ olur. $m$, $(2,5)$'i tararken $2-3m$ tam olarak $(-13,-4)$'ü tarar.
> 5. Bu yüzden cevap yalnız bir sınır değil, kümenin **tamamıdır**.
>
> **Tuzak:** $-1$ ile çarparken eşitsizlik yönünü çevirmemek ve uçları dahil etmek. $f'$ kesin eşitsizlik sağladığı için $-13$ ve $-4$ alınamaz.
>
> **Cevap:** $f(1)\in(-13,-4)$.

---

### S70. $\arctan x=2+7x$ denkleminin tam bir reel çözümü olduğunu gösterme
_Konu: Ara Değer Teoremi + ODT, teklik · Zorluk: Orta_  
Yabancı · Örnek sınav · [UC Berkeley · Math 1A (Prof. Paulin), Midterm 2 Practice 2, Soru 4](https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice2%29sol.pdf#page=6)

$\arctan x=2+7x$ denkleminin tam olarak bir reel çözümü olduğunu gösterin. Kullandığınız teoremleri açıkça belirtin.

> [!example]- Çözüm (önce kendin dene)
> 1. $h(x)=\arctan x-7x-2$ tanımla; denklemin çözümleri $h$'nin kökleridir. $h$ her yerde sürekli ve türevlenebilirdir.
> 2. **Varlık (Ara Değer Teoremi):**
> $$h(0)=-2<0,\qquad h(-1)=-\frac\pi4+7-2=5-\frac\pi4>0.$$
> $h$, $[-1,0]$'da sürekli olduğundan $(-1,0)$'da en az bir kök vardır.
> 3. **Teklik:** $a<b$ iki farklı kök olsaydı Rolle (ya da ODT) ile bir $c\in(a,b)$ için $h'(c)=0$ olurdu. Oysa
> $$h'(x)=\frac{1}{1+x^2}-7\le1-7=-6<0\qquad(\forall x).$$
> Çelişki; ikinci kök olamaz.
> 4. Varlık ile teklik birlikte "tam bir çözüm" demektir. $\blacksquare$
>
> **Tuzak:** $\frac1{1+x^2}$ ifadesinin en büyük değerinin $1$ olduğunu yazmadan "$h'$ açıkça negatif" demek. Puan bu sınırlama adımındadır.
>
> **Cevap:** Kök $(-1,0)$ aralığındadır (yaklaşık $-0{,}33$) ve $h'\le-6$ olduğu için tektir.

---

## Kaynak listesi

- [UBC · MATH 100 Sec. 105, 2010 Güz Midterm (çözümlü)](https://personal.math.ubc.ca/~lior/teaching/1011/100_F10/100_MT2.soln.pdf)
- [Northwestern University · MATH 220, 2018 Güz Midterm 2](https://sites.math.northwestern.edu/scg479/courses/exams/220-midterm2-fa18.pdf)
- [Cornell University · MATH 1110, 2013 Güz Prelim 2](https://pi.math.cornell.edu/~apatotski/math%201110/Prelim2_Fall2013.pdf)
- [University of Toronto · MAT186H1F, 2017 Güz Term Test 2 (çözümlü)](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov17.pdf)
- [Marmara Üniversitesi · MATH 101/1001 Calculus I, 2016 Güz Midterm-2 (çözümlü)](https://taylansengul.github.io/home/files/calc1%2016%20exam2.pdf)
- [Marmara Üniversitesi · Calculus I, 2019 Güz Midterm Exam 2 (çözümlü)](https://taylansengul.github.io/home/files/calc1%2019%20exam2.pdf)
- [UC Berkeley · Math 1A, 2017 Bahar Final (Haiman)](https://math.berkeley.edu/~mhaiman/math1A-fall21/prior-exams/17-spring/final.pdf)
- [Columbia University · Calculus I V1101 Sec. 3, 2008 Bahar Second Midterm](https://math.columbia.edu/~dejong/courses/V1101_003/second_midterm.pdf)
- [Okan Üniversitesi · MAT 113, 2019 Güz İkinci Arasınav (çözümlü)](https://users.okan.edu.tr/sezgin.sezer/Fall2019/Mat113f19/pastexams/113t2f19.pdf)
- [UC Berkeley · Math 1A, 2008 Bahar Sample Midterm 2 (Wilkening)](https://math.berkeley.edu/~wilken/1A.S08/mid2sample1.pdf)
- [UC Berkeley · Math 1A, 2008 Bahar Final (Wilkening, Version A)](https://math.berkeley.edu/~wilken/1B.F08/final1A.pdf)
- [UC Berkeley · Math 1A, 2008 Bahar "Another Sample Midterm 2" (Wilkening)](https://math.berkeley.edu/~wilken/1A.S08/mid2sample2.pdf)
- [UC Berkeley · Math 1A, 2009 Midterm 2 (Borcherds), çözüm dosyası](https://math.berkeley.edu/~ianagol/1A.F11/1Amid22009solutions.pdf)
- [Oklahoma Üniversitesi · Honors Calculus II (2423-001), 2002 Güz Midterm II (çözümlü)](https://math.ou.edu/~nbrady/teaching/f02-2423/aM2.pdf)
- [Toronto Üniversitesi (Mississauga) · MAT135H Term Test No.1](https://utm.utoronto.ca/rgasc/media/2741/download)
- [Waterloo tarzı MATH 137 (M. Girard ders sayfası) · 2018 Güz Final, Soru 7, 8(b), 9, 10](https://markwgirard.github.io/academic/teaching/math137_2020/137%20Final%20Exam%20F18.pdf)
- [Waterloo tarzı MATH 137 (M. Girard ders sayfası) · 2019 Güz Practice Final, Soru 8, 11](https://markwgirard.github.io/academic/teaching/math137_2020/F19%20Practice%20Final.pdf)
- [Toronto (UofT) · MAT157Y · 2018 Aralık Term Test 2](https://www.math.utoronto.ca/karshon/courses/mat157/test2.2018-19.pdf)
- [Toronto (UofT) · MAT137Y · Test 2 Part B (çözümlü)](https://www.math.utoronto.ca/alfonso/137/tests/Test2-PartB-Sol.pdf)
- [Imperial College London · M1M1 · 2014 sonbahar sınıf içi test, Soru 1](https://www.ma.ic.ac.uk/~ajm8/M1M1/20148A.pdf)
- [UC Berkeley · Math 1A (Prof. Paulin) · Midterm 2 Practice 3 (çözümlü)](https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice3%29sol.pdf)
- [McGill · MATH 201-NYA-05 · 20 Mayıs 2015 Final](https://www.math.mcgill.ca/rags/jacarc/exam15/201-NYA-05-may2015.pdf)
- [McGill · MATH 201-NYA-05 · 2014 Aralık Final](https://www.math.mcgill.ca/rags/jacarc/exam14/201-NYA-05-dec2014.pdf)
- [University of Toronto · Math 157 (Analysis I), 2001 Güz Exam 2 (çözümsüz)](https://www.math.utoronto.ca/drorbn/classes/0203/157AnalysisI/TermExam2/LastYear.pdf)
- [İstanbul Okan Üniv. · MAT 113, 2018 Bütünleme](https://users.okan.edu.tr/sezgin.sezer/Fall2018/Mat113/pastexams/113buts18.pdf)
- [University of Georgia · MATH 2250, 2019 Bahar Final](https://math.uga.edu/sites/default/files/inline-files/final_S19_solutions.pdf)
- [McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final](https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf)
- [University of Kentucky · MA 113, Güz 2010 Final](https://www.ms.uky.edu/~MA113/exams/t4.f.10-sol.pdf)
- [McGill University · 201-NYA-05, Kış 2016 Final](https://www.math.mcgill.ca/rags/jacarc/exam16/NYA-Winter2016-short.pdf)
- [TOBB ETÜ · MAT 101 Matematik I, 2013 Güz 2. Ara Sınav (20 Kasım 2013)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_2.pdf)
- [Bilkent Üniversitesi · Math 113, 2005 Güz Second Midterm (2 Aralık 2005)](https://sertoz.bilkent.edu.tr/courses/math113/2005/midterm2-sol.pdf)
- [TOBB ETÜ · MAT 103 Genel Matematik I, 2016 Güz Dönem Sonu Sınavı (29 Aralık 2016)](https://matservis.etu.edu.tr/mat103/calismasorular/eskisinavlar/1617guz/1617guz-final.pdf)
- [Ondokuz Mayıs Üniversitesi · Analiz I, Bütünleme Sınavı (3 Şubat 2024)](https://mat-fen.omu.edu.tr/en/degisken/odevler-quizler-calisma-sorulari-cevap-anahtarlari-2/analizI05022024.pdf)
- [University of Toronto · MAT186H1F Calculus I, 2014 Güz Term Test 2](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov14.pdf)
- [University of Toronto · MAT186H1F Calculus I, 2016 Güz Term Test 2](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov16.pdf)
- [University of Toronto · MAT186H1F Calculus I, 2019 Güz Term Test 2](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov19.pdf)
- [UC Berkeley · Math 1A (Prof. Paulin), 2019 Güz Midterm 2 (002)](https://math.berkeley.edu/~apaulin/1AMidterm2%28002%29Fall2019sol.pdf)
- [TOBB ETÜ · MAT 101 Matematik I, 2014 Güz Final (8 Aralık 2014)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1415guz/final.pdf)
- [TOBB ETÜ · MAT 101 Matematik I, 2013 Güz Final (19 Aralık 2013)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/final.pdf)
- [Bilkent Üniversitesi · Math 113, 2005 Güz Final (28 Aralık 2005)](https://sertoz.bilkent.edu.tr/courses/math113/2005/final-sol.pdf)
- [Okan Üniversitesi · MAT 113, 2014 Güz İkinci Arasınav (5 Aralık 2014)](https://users.okan.edu.tr/sezgin.sezer/summer2016/mat113/113t2f2014_sols.pdf)
- [University of Toronto · MAT186H1F Calculus I, 2015 Güz Term Test 2](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov15.pdf)
- [UBC · MATH 100, Aralık 2019 Final](https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100/December_2019/Question_12)
- [UC Berkeley · Math 1A (Prof. Paulin), Midterm 2 Practice 2](https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice2%29sol.pdf)
