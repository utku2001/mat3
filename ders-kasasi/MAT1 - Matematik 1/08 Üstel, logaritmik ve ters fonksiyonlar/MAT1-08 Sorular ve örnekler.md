---
ders: MAT1
modul: "[[MAT1-08 Üstel, logaritmik ve ters fonksiyonlar]]"
tags: [mat1, sorular]
---
# Üstel, logaritmik ve ters fonksiyonlar · Sorular ve örnekler

> Modül: [[MAT1-08 Üstel, logaritmik ve ters fonksiyonlar]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (11)
### S1. Ters fonksiyonun bir noktadaki türevini hesaplama
_Sınava hazırlık seçkisi · 9–10. hafta · Transandant, ters trig ve hiperbolik türevler · 51_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 51](https://openstax.org/books/calculus-volume-1/pages/3-7-derivatives-of-inverse-functions)

$f(x)=x^3+2x+e^x$ fonksiyonunun $\mathbb R$ üzerinde bire bir olduğunu göster ve $(f^{-1})'(1)$ değerini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Önce $f$’nin türevini alarak kesin monotonluğunu kontrol et. Her reel $x$ için $3x^2\ge 0$ ve $e^x>0$ olduğundan türev daima pozitiftir.
> 2. $$f'(x)=3x^2+2+e^x>2>0\qquad(\forall x\in\mathbb R)$$
> 3. Türevi her yerde kesin pozitif olduğu için $f$ tüm $\mathbb R$ üzerinde kesin artandır; dolayısıyla bire birdir ve türevlenebilir bir $f^{-1}$ ters fonksiyonuna sahiptir.
> 4. $(f^{-1})'(1)$ için $f(a)=1$ denklemini sağlayan tek $a$ sayısını bul. $a=0$ denendiğinde $f(0)=0^3+2\cdot 0+e^0=1$ eşitliği sağlanır; bire birlik nedeniyle bu tek çözümdür, yani $f^{-1}(1)=0$.
> 5. Şimdi ters fonksiyonun türev kuralını $a=0$ ve $b=1$ için uygula. Paydada $f'(1)$ değil $f'(0)$ kullanıldığına dikkat et.
> 6. $$f'(0)=3\cdot 0^2+2+e^0=3\ne 0\implies (f^{-1})'(1)=\frac{1}{f'(0)}=\frac13$$
> 
> **Cevap:** $(f^{-1})'(1)=\frac13$.

---

### S2. Değişken taban–üs ifadesinde logaritmik türev alma
_Sınava hazırlık seçkisi · 9–10. hafta · Transandant, ters trig ve hiperbolik türevler · 52_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 52](https://openstax.org/books/calculus-volume-1/pages/3-9-derivatives-of-exponential-and-logarithmic-functions)

$y=(x^2+1)^{\sin x}$ fonksiyonunun türevini ($y'$) bul ve $x=\frac{\pi}{2}$ noktasındaki değerini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Her reel $x$ için taban $x^2+1\ge 1>0$ olduğundan $y>0$ her yerde tanımlıdır. Hem taban hem üs $x$’e bağlı olduğu için doğrudan kuvvet ya da üstel kuralı uygulanamaz; iki tarafın doğal logaritmasını al.
> 2. $$\ln y=\sin x\cdot\ln(x^2+1)$$
> 3. İki tarafın $x$’e göre kapalı türevini çarpım ve zincir kurallarıyla hesapla.
> 4. $$\frac{y'}{y}=\cos x\cdot\ln(x^2+1)+\sin x\cdot\frac{2x}{x^2+1}$$
> 5. Her iki tarafı $y=(x^2+1)^{\sin x}$ ile çarparak $y'$ ifadesini açık biçimde yaz.
> 6. $$y'=(x^2+1)^{\sin x}\left(\cos x\cdot\ln(x^2+1)+\frac{2x\sin x}{x^2+1}\right)$$
> 7. $x=\frac{\pi}{2}$ noktasında $\sin\frac{\pi}{2}=1$ ve $\cos\frac{\pi}{2}=0$ olduğundan ilk terim sıfırlanır, baştaki çarpan ise paydadaki $(x^2+1)$ ile sadeleşir.
> 8. $$y'\!\left(\frac{\pi}{2}\right)=\left(\frac{\pi^2}{4}+1\right)^1\left(0+\frac{\pi}{\frac{\pi^2}{4}+1}\right)=\pi$$
> 
> **Cevap:** $y'=(x^2+1)^{\sin x}\left(\cos x\ln(x^2+1)+\frac{2x\sin x}{x^2+1}\right)$ ve $y'\!\left(\frac{\pi}{2}\right)=\pi$.

---

### S3. arcsec ve arccot bileşke türevinde mutlak değer kontrolü
_Sınava hazırlık seçkisi · 9–10. hafta · Transandant, ters trig ve hiperbolik türevler · 53_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 53](https://openstax.org/books/calculus-volume-1/pages/3-7-derivatives-of-inverse-functions)

$f(x)=\operatorname{arcsec}(2x)+\operatorname{arccot}(3x)$ fonksiyonunun tanım kümesini ve türevini bul; ardından $f'(-1)$ değerini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $\operatorname{arccot}(3x)$ tüm reel sayılarda tanımlıdır; $\operatorname{arcsec}(2x)$ için ise $|2x|\ge 1\iff |x|\ge\frac12$ gerekir. Dolayısıyla tanım kümesi $(-\infty,-\frac12]\cup[\frac12,\infty)$ olur ve türev $|x|>\frac12$ üzerinde tanımlıdır.
> 2. $\operatorname{arcsec}u$ türevinde paydada mutlak değer $|u|$ zorunludur. $u=2x$ ve $u'=2$ ile zincir kuralını uygula.
> 3. $$\frac{d}{dx}\bigl[\operatorname{arcsec}(2x)\bigr]=\frac{2}{|2x|\sqrt{(2x)^2-1}}=\frac{1}{|x|\sqrt{4x^2-1}}$$
> 4. $\operatorname{arccot}v$ türevi $-v'/(1+v^2)$ kuralıyla hesaplanır. $v=3x$ ve $v'=3$ yazarak iki terimi birleştir.
> 5. $$f'(x)=\frac{1}{|x|\sqrt{4x^2-1}}-\frac{3}{1+9x^2}\qquad\left(|x|>\frac12\right)$$
> 6. $x=-1$ noktasında $|-1|=1$ alınır; mutlak değer atlanıp $-1$ yazılsaydı ilk terimin işareti hatalı olarak negatif çıkardı.
> 7. $$f'(-1)=\frac{1}{|-1|\sqrt{4(-1)^2-1}}-\frac{3}{1+9(-1)^2}=\frac{1}{\sqrt3}-\frac{3}{10}=\frac{\sqrt3}{3}-\frac{3}{10}$$
> 
> **Cevap:** $D_f=(-\infty,-\frac12]\cup[\frac12,\infty)$, $f'(x)=\frac{1}{|x|\sqrt{4x^2-1}}-\frac{3}{1+9x^2}$ ve $f'(-1)=\frac{\sqrt3}{3}-\frac{3}{10}$.

---

### S4. Üstel ve logaritmik bileşke eğrisinin teğet doğrusu
_Sınava hazırlık seçkisi · 9–10. hafta · Transandant, ters trig ve hiperbolik türevler · 54_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 54](https://openstax.org/books/calculus-volume-1/pages/3-9-derivatives-of-exponential-and-logarithmic-functions)

$f(x)=e^{x^2-1}+\ln(2x-1)$ eğrisinin $x=1$ noktasındaki teğet doğrusunun denklemini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Logaritmanın içi pozitif olmalı: $2x-1>0\iff x>\frac12$. İstenen $x=1$ noktası tanım kümesindedir. Önce değme noktasının ordinatını hesapla.
> 2. $$f(1)=e^{1^2-1}+\ln(2\cdot 1-1)=e^0+\ln 1=1+0=1$$
> 3. Her iki terime de zincir kuralı uygulayarak $f'(x)$ türevini bul: $(e^u)'=e^u u'$ ve $(\ln v)'=v'/v$.
> 4. $$f'(x)=2x\,e^{x^2-1}+\frac{2}{2x-1}$$
> 5. $x=1$ noktasındaki teğet eğimini hesapla ve $(1,1)$ noktasından geçen doğru denklemini kur.
> 6. $$f'(1)=2(1)e^0+\frac{2}{2(1)-1}=2+2=4\implies y-1=4(x-1)$$
> 
> **Cevap:** Teğet doğrusu $y=4x-3$.

---

### S5. Hiperbolik özdeşliklerle değer bulma ve sech/coth türevleri
_Sınava hazırlık seçkisi · 9–10. hafta · Transandant, ters trig ve hiperbolik türevler · 55_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 55](https://openstax.org/books/calculus-volume-1/pages/3-9-derivatives-of-exponential-and-logarithmic-functions)

$\sinh x=\frac34$ olduğuna göre $\cosh x$, $\operatorname{sech}x$ ve $\coth x$ değerlerini bul; ayrıca $g(x)=\operatorname{sech}(2x)+\coth x$ fonksiyonunun türevini ($g'(x)$) hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Temel hiperbolik özdeşlik $\cosh^2x-\sinh^2x=1$ ile $\cosh x$ değerini hesapla. Her reel $x$ için $\cosh x\ge 1>0$ olduğundan yalnız pozitif kök alınır.
> 2. $$\cosh^2x=1+\left(\frac34\right)^2=\frac{25}{16}\implies \cosh x=\frac54$$
> 3. Tanımları kullanarak $\operatorname{sech}x$ ve $\coth x$ değerlerini yaz.
> 4. $$\operatorname{sech}x=\frac{1}{\cosh x}=\frac45,\qquad \coth x=\frac{\cosh x}{\sinh x}=\frac{5/4}{3/4}=\frac53$$
> 5. Sağlama: $\coth^2x-1=\frac{25}{9}-1=\frac{16}{9}=\operatorname{csch}^2x$ özdeşliği de doğrulanır. Şimdi $g(x)$ için $x\ne 0$ koşuluyla $(\operatorname{sech}u)'=-\operatorname{sech}u\tanh u\cdot u'$ ve $(\coth x)'=-\operatorname{csch}^2x$ kurallarını uygula.
> 6. $$g'(x)=-2\operatorname{sech}(2x)\tanh(2x)-\operatorname{csch}^2x\qquad(x\ne 0)$$
> 
> **Cevap:** $\cosh x=\frac54$, $\operatorname{sech}x=\frac45$, $\coth x=\frac53$ ve $g'(x)=-2\operatorname{sech}(2x)\tanh(2x)-\operatorname{csch}^2x$.

---

### S6. Ters hiperbolik fonksiyonlarda tanım aralığı ve türev
_Sınava hazırlık seçkisi · 9–10. hafta · Transandant, ters trig ve hiperbolik türevler · 56_  
Özgün çalışma sorusu · 2. Vize / Final · [Bologna 9–15. hafta · OpenStax Calculus Vol. 1 Çalışma 56](https://openstax.org/books/calculus-volume-1/pages/3-7-derivatives-of-inverse-functions)

$h(x)=\operatorname{arcosh}(2x)-\operatorname{artanh}\!\left(\frac{x}{2}\right)$ fonksiyonunun tanım kümesini, türevlenebilir olduğu aralığı ve $h'(x)$ türevini bul; ardından $h'(1)$ değerini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Her terimin tanım koşulunu ayrı belirle: $\operatorname{arcosh}(2x)$ için $2x\ge 1\iff x\ge\frac12$; $\operatorname{artanh}(x/2)$ için $\left|\frac{x}{2}\right|<1\iff -2<x<2$. İki kümenin kesişimi tanım kümesini verir.
> 2. $$D_h=\left[\frac12,2\right)$$
> 3. $\operatorname{arcosh}u$ fonksiyonu $u=1$ uç noktasında düşey teğet verir, bu nedenle $u>1$ açık bölgesinde türevlenebilirdir. Dolayısıyla $h$, $\left(\frac12,2\right)$ açık aralığında türevlenebilirdir.
> 4. Zincir kuralıyla $(\operatorname{arcosh}u)'=\frac{u'}{\sqrt{u^2-1}}$ ve $(\operatorname{artanh}v)'=\frac{v'}{1-v^2}$ formüllerini uygula (not: $|v|>1$ bölgesinde aynı kesir $\operatorname{arcoth}v$ türevini verir).
> 5. $$h'(x)=\frac{2}{\sqrt{(2x)^2-1}}-\frac{1/2}{1-(x/2)^2}=\frac{2}{\sqrt{4x^2-1}}-\frac{2}{4-x^2}\qquad\left(\frac12<x<2\right)$$
> 6. $x=1\in\left(\frac12,2\right)$ noktasını türevde yerine koy.
> 7. $$h'(1)=\frac{2}{\sqrt{4-1}}-\frac{2}{4-1}=\frac{2}{\sqrt3}-\frac23=\frac{2\sqrt3-2}{3}$$
> 
> **Cevap:** $D_h=\left[\frac12,2\right)$, türev aralığı $\left(\frac12,2\right)$, $h'(x)=\frac{2}{\sqrt{4x^2-1}}-\frac{2}{4-x^2}$ ve $h'(1)=\frac{2\sqrt3-2}{3}$.

---

### S7. Kübik fonksiyonun tersinin sıfır noktasındaki türevi
_Sınava hazırlık seçkisi · 9–10. hafta · Transandant, ters trig ve hiperbolik türevler · 77_  
Yurt dışı · Alıştırma · EN · [OpenStax · Calculus Vol. 1, §3.7 Exercise 269](https://openstax.org/books/calculus-volume-1/pages/3-7-derivatives-of-inverse-functions)

$f(x)=x^3+2x+3$ fonksiyonu için $(f^{-1})'(0)$ değerini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Önce $f$’nin terslenebilir olduğunu doğrula: $f'(x)=3x^2+2\ge 2>0$ her $x\in\mathbb R$ için pozitif olduğundan $f$ kesin artan ve bire birdir.
> 2. $(f^{-1})'(0)$ için $f(a)=0$ denklemini sağlayan tek $a$ sayısını bul. $a=-1$ denendiğinde $f(-1)=(-1)^3+2(-1)+3=0$ sağlanır; dolayısıyla $f^{-1}(0)=-1$.
> 3. Ters fonksiyonun türev kuralını $b=0$ ve $a=f^{-1}(0)=-1$ için uygula. Paydada $f'(0)$ değil $f'(-1)$ kullanıldığına dikkat et.
> 4. $$f'(-1)=3(-1)^2+2=5\ne 0\implies (f^{-1})'(0)=\frac{1}{f'(-1)}=\frac{1}{5}$$
> 
> **Cevap:** $(f^{-1})'(0)=\dfrac{1}{5}$.

---

### S8. Üs kulesi y = x^(x⁸) için logaritmik türev alma
_Sınava hazırlık seçkisi · 9–10. hafta · Transandant, ters trig ve hiperbolik türevler · 78_  
Yurt dışı · Çıkmış final · EN · [UBC · MATH 100A, Aralık 2024 Finali Question 8](https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100_A/December_2024/Question_08)

$x>0$ için $y=x^{x^8}$ fonksiyonunun türevini ($y'$) logaritmik türev alma yöntemiyle bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Üs kulesinin sağdan parantezlendiğine dikkat et: $x^{x^8}=x^{(x^8)}$ olup $(x^x)^8=x^{8x}$ ile aynı değildir. $x>0$ olduğundan $y>0$ tanımlıdır; iki tarafın doğal logaritmasını al.
> 2. $$\ln y=x^8\ln x$$
> 3. İki tarafın $x$’e göre kapalı türevini sağ tarafta çarpım kuralı kullanarak hesapla.
> 4. $$\frac{y'}{y}=8x^7\ln x+x^8\cdot\frac{1}{x}=8x^7\ln x+x^7=x^7(8\ln x+1)$$
> 5. İki tarafı $y=x^{x^8}$ ile çarpıp tabanları aynı olan $x$ kuvvetlerini tek üste topla.
> 6. $$y'=x^{x^8}\cdot x^7(8\ln x+1)=x^{x^8+7}(8\ln x+1)$$
> 
> **Cevap:** $y'=x^{x^8+7}(8\ln x+1)$.

---

### S9. Ters sinüs ve köklü toplamın türevinde terimlerin sadeleşmesi
_Sınava hazırlık seçkisi · 9–10. hafta · Transandant, ters trig ve hiperbolik türevler · 79_  
Yurt dışı · Alıştırma · EN · [UBC · CLP-1, §2.12 Ters Trigonometrik 2.12.2.10](https://personal.math.ubc.ca/~CLP/CLP1/clp_1_dc/sec_inverse_trig.html)

$f(x)=x\arcsin x+\sqrt{1-x^2}$ fonksiyonunun tanım kümesini belirle ve türevini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Hem $\arcsin x$ hem de $\sqrt{1-x^2}$ için $-1\le x\le 1$ gerektiğinden tanım kümesi $[-1,1]$’dir. Türev paydasında $\sqrt{1-x^2}$ sıfır olamayacağı için türevi $(-1,1)$ açık aralığında hesapla.
> 2. İlk terime çarpım kuralı, ikinci terime zincir kuralı uygula.
> 3. $$\frac{d}{dx}(x\arcsin x)=1\cdot\arcsin x+x\cdot\frac{1}{\sqrt{1-x^2}},\qquad \frac{d}{dx}\bigl(\sqrt{1-x^2}\bigr)=\frac{-2x}{2\sqrt{1-x^2}}=-\frac{x}{\sqrt{1-x^2}}$$
> 4. İki türevi topladığında köklü kesirler zıt işaretli olduğu için birbirini tam olarak götürür.
> 5. $$f'(x)=\arcsin x+\frac{x}{\sqrt{1-x^2}}-\frac{x}{\sqrt{1-x^2}}=\arcsin x\qquad(-1<x<1)$$
> 
> **Cevap:** $D_f=[-1,1]$ ve $(-1,1)$ üzerinde $f'(x)=\arcsin x$.

---

### S10. Üstel çarpım eğrisinin verilen noktadaki teğet doğrusu
_Sınava hazırlık seçkisi · 9–10. hafta · Transandant, ters trig ve hiperbolik türevler · 80_  
Yurt dışı · Alıştırma · EN · [OpenStax · Calculus Vol. 1, §3.9 Exercise 354](https://openstax.org/books/calculus-volume-1/pages/3-9-derivatives-of-exponential-and-logarithmic-functions)

$f(x)=4x\,e^{x^2-1}$ eğrisinin $x=-1$ noktasındaki teğet doğrusunun denklemini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Önce değme noktasının ordinatını bul: $f(-1)=4(-1)e^{(-1)^2-1}=-4e^0=-4$. Değme noktası $(-1,-4)$’tür.
> 2. Çarpım ve zincir kurallarıyla $f'(x)$ türevini hesapla.
> 3. $$f'(x)=4e^{x^2-1}+4x\cdot e^{x^2-1}\cdot 2x=4e^{x^2-1}(1+2x^2)$$
> 4. $x=-1$ noktasındaki teğet eğimini hesapla.
> 5. $$f'(-1)=4e^0\bigl(1+2(-1)^2\bigr)=4\cdot 3=12$$
> 6. Nokta-eğim denklemiyle $(-1,-4)$ noktasından geçen eğimi $12$ olan doğruyu yaz: $y-(-4)=12\bigl(x-(-1)\bigr)\iff y=12x+8$.
> 
> **Cevap:** $y=12x+8$.

---

### S11. Üstel ve ters hiperbolik sinüs bileşkesinin türevi
_Sınava hazırlık seçkisi · 9–10. hafta · Transandant, ters trig ve hiperbolik türevler · 81_  
Yurt dışı · Alıştırma · EN · [OpenStax · Calculus Vol. 1, §6.9 Exercise 410](https://openstax.org/books/calculus-volume-1/pages/6-9-calculus-of-the-hyperbolic-functions)

$f(x)=e^{\operatorname{arsinh}(x)}$ fonksiyonunun türevini bul ve sonucu logaritmik özdeşlikle cebirsel biçime dönüştür.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $\operatorname{arsinh}(x)$ tüm reel sayılarda türevlenebilir ve $(\operatorname{arsinh}x)'=\frac{1}{\sqrt{1+x^2}}$’dir. Zincir kuralını uygula.
> 2. $$f'(x)=e^{\operatorname{arsinh}(x)}\cdot\frac{1}{\sqrt{1+x^2}}=\frac{e^{\operatorname{arsinh}(x)}}{\sqrt{1+x^2}}$$
> 3. Ters hiperbolik sinüsün logaritmik tanımı $\operatorname{arsinh}(x)=\ln\!\left(x+\sqrt{1+x^2}\right)$ ($\forall x\in\mathbb R$) olduğundan $e^{\operatorname{arsinh}(x)}=x+\sqrt{1+x^2}$ yazılır.
> 4. Bu özdeşliği türevde yerine koyunca cebirsel biçim elde edilir (doğrudan $x+\sqrt{1+x^2}$ türevlenerek de aynı sonuç doğrulanabilir).
> 5. $$f'(x)=\frac{x+\sqrt{1+x^2}}{\sqrt{1+x^2}}=1+\frac{x}{\sqrt{1+x^2}}$$
> 
> **Cevap:** $f'(x)=\dfrac{e^{\operatorname{arsinh}(x)}}{\sqrt{1+x^2}}=1+\dfrac{x}{\sqrt{1+x^2}}$.

## 🧩 Çözümlü örnekler (6)
### Ö1. Değişken kuvveti aç
y=x^(sin x), x>0 için türevi bul.

> [!example]- Çözüm
> 1. Taban pozitif olduğundan y>0 ve ln y=sin x·ln x yazılabilir.
> 2. Çarpım kuralıyla y′/y=cos x·ln x+sin x/x.
> 3. Her iki tarafı y=x^(sin x) ile çarp.
> 4. İçeride iki bağımsız değişim vardır: üs değişimi ve taban değişimi.
> 
> **Sonuç:** y′=x^(sin x)[cos x ln x+sin x/x]

### Ö2. Ters trigonometrik bileşke
y=arctan(2x)+ln(1+x²) için y′ ve y′(0) değerini bul.

> [!example]- Çözüm
> 1. arctan(2x) için iç türev 2, payda 1+(2x)²; türev 2/(1+4x²).
> 2. ln(1+x²) için türev 2x/(1+x²); logaritma içi her zaman pozitiftir.
> 3. Topla: y′=2/(1+4x²)+2x/(1+x²).
> 4. x=0 koy: ilk terim 2, ikinci terim 0.
> 
> **Sonuç:** y′=2/(1+4x²)+2x/(1+x²), y′(0)=2

### Ö3. arcsec ve mutlak değer bileşkesi
y = arcsec(3x) fonksiyonunun türevini ve x = −2/3 değerindeki eğimini bul.
$$
y'=\frac{3}{|3x|\sqrt{9x^2-1}}=\frac{1}{|x|\sqrt{9x^2-1}},\qquad y'\!\left(-\frac23\right)=\frac{1}{\frac23\sqrt3}=\frac{\sqrt3}{2}
$$

> [!example]- Çözüm
> 1. Tanım alanı |3x| ≥ 1; sonlu türev için |3x| > 1 yani |x| > 1/3 gerekir.
> 2. Zincir kuralıyla u = 3x, u′ = 3: y′ = 3 / (|3x|√(9x²−1)) = 1 / (|x|√(9x²−1)).
> 3. x = −2/3 noktasında |−2/3| = 2/3 ve √(9·(4/9) − 1) = √3 hesaplanır.
> 4. Değerler yerine konur: y′(−2/3) = 1 / ((2/3)√3) = 3 / (2√3) = √3 / 2 > 0.
> 
> **Sonuç:** y′ = 1/(|x|√(9x²−1)); y′(−2/3) = √3/2

### Ö4. Ters hiperbolik ve logaritmik karşılık
y = artanh(sin x) (−π/2 < x < π/2) için y′ değerini bul ve sadeleştir.
$$
y'=\frac{\cos x}{1-\sin^2x}=\frac{\cos x}{\cos^2x}=\sec x\qquad\left(-\frac\pi2<x<\frac\pi2\right)
$$

> [!example]- Çözüm
> 1. −π/2 < x < π/2 aralığında |sin x| < 1 olduğundan artanh(sin x) her noktada reel ve türevlenebilirdir.
> 2. Zincir kuralıyla u = sin x, u′ = cos x alınır: y′ = cos x / (1 − sin²x).
> 3. 1 − sin²x = cos²x özdeşliği uygulanır: y′ = cos x / cos²x = 1 / cos x.
> 4. Aralıkta cos x > 0 olduğundan sadeleştirme doğrudan sec x verir.
> 
> **Sonuç:** y′ = sec x (−π/2 < x < π/2)

### Ö5. Logaritmik türev ile değişken taban ve üs: y = (x² + 1)^(sin x) · _orta_
y = (x² + 1)^(sin x) fonksiyonunun tüm ℝ üzerinde türevini logaritmik türevle bul ve y′(0) değerini hesapla.
$$
y'=(x^2+1)^{\sin x}\!\left[\cos x\ln(x^2+1)+\frac{2x\sin x}{x^2+1}\right],\qquad y'(0)=1\cdot(0+0)=0
$$

> [!example]- Çözüm
> 1. Her x ∈ ℝ için x² + 1 ≥ 1 > 0 olduğundan y > 0’dır ve iki tarafın doğal logaritması alınabilir: ln y = sin x · ln(x² + 1).
> 2. Her iki taraf x’e göre türevlenir (sağda çarpım ve zincir kuralı): y′/y = cos x · ln(x² + 1) + sin x · [2x / (x² + 1)].
> 3. Son adımda her iki taraf özgün y = (x² + 1)^(sin x) ile çarpılarak y′ yalnız bırakılır.
> 4. x = 0 konulduğunda y(0) = 1⁰ = 1, ln(1) = 0 ve sin(0) = 0 olduğundan y′(0) = 1·(0 + 0) = 0 elde edilir.
> 
> **Sonuç:** y′ = (x² + 1)^(sin x)[cos x ln(x² + 1) + (2x sin x)/(x² + 1)]; y′(0) = 0

### Ö6. Negatif argümanda arcsec bileşkesi ve |u| işareti · _zor_
y = arcsec(x² − 3) fonksiyonunun sonlu türev alanını bul ve x = −1 noktasındaki y′(−1) değerini hesapla.
$$
y'=\frac{2x}{|x^2-3|\sqrt{(x^2-3)^2-1}},\qquad y'(-1)=\frac{2(-1)}{|-2|\sqrt{(-2)^2-1}}=-\frac{1}{\sqrt{3}}=-\frac{\sqrt{3}}{3}
$$

> [!example]- Çözüm
> 1. arcsec(u) fonksiyonunun sonlu türevi için |u| > 1 gerekir: |x² − 3| > 1 ⇒ x² > 4 (|x| > 2) veya x² < 2 (|x| < √2). x = −1 değeri (−√2, √2) içinde kalır ve u(−1) = −2 olup |u| = 2 > 1 sağlanır.
> 2. u = x² − 3 ve u′ = 2x ile zincir kuralını kur: y′ = 2x / [|x² − 3| √((x² − 3)² − 1)].
> 3. x = −1 noktasında u′ = −2, |u| = |−2| = 2 ve √((−2)² − 1) = √3 değerlerini hesapla.
> 4. Yerine koy: y′(−1) = (−2) / (2√3) = −1/√3 = −√3/3 < 0. Mutlak değer |u| atlanırsa hatalı biçimde +√3/3 çıkardı; oysa x = −1 çevresinde x artarken x² − 3 azaldığı ve arcsec artan olduğu için eğim gerçekten negatiftir.
> 
> **Sonuç:** Türev alanı |x| < √2 veya |x| > 2; y′(−1) = −√3/3

## 📝 Test soruları (11)
### T1. x>0 için (xˣ)′ nedir? · _orta_
A) x·x^(x−1)  
B) xˣln x  
C) xˣ(ln x+1)  
D) xˣ

> [!success]- Cevap
> **C) xˣ(ln x+1)** — Üs de taban da değişir. ln y=x ln x türevlenince y′/y=ln x+1 olur.

### T2. arcsin x fonksiyonunun tanım kümesi hangisidir? · _kolay_
A) ℝ  
B) [−1,1]  
C) (−1,1)  
D) [0,π]

> [!success]- Cevap
> **B) [−1,1]** — Fonksiyon ±1’de de tanımlıdır; sonlu türev formülü ise yalnız (−1,1)’de geçerlidir. [0,π] arccos’un görüntüsüdür.

### T3. (cosh x)′ nedir? · _kolay_
A) −sinh x  
B) 1/cosh²x  
C) cosh x  
D) sinh x

> [!success]- Cevap
> **D) sinh x** — Üstel tanımın türevi (eˣ−e⁻ˣ)/2=sinh x verir; cos türevindeki eksi işaret burada yoktur.

### T4. |x| > 1 için (arcsec x)′ hangisidir? · _zor_
A) 1/(x√(x²−1))  
B) 1/(|x|√(x²−1))  
C) −1/(|x|√(x²−1))  
D) 1/√(1−x²)

> [!success]- Cevap
> **B) 1/(|x|√(x²−1))** — Temel dal seçimi gereği arcsec x her iki bölgede de artandır; bu yüzden paydada mutlak değer |x| bulunmalıdır.

### T5. arsinh x fonksiyonunun logaritmik eşdeğeri hangisidir? · _orta_
A) ln(x + √(x²+1))  
B) ln(x + √(x²−1))  
C) ½ ln((1+x)/(1−x))  
D) ln(x²+1)

> [!success]- Cevap
> **A) ln(x + √(x²+1))** — (eʸ−e⁻ʸ)/2 = x denkleminden e²ʸ − 2x eʸ − 1 = 0 ve pozitif kök eʸ = x + √(x²+1) çıkar.

### T6. f(x) = 3ˣ + ln(5x) (x > 0) fonksiyonunun türevi f′(x) hangisidir? · _kolay_
A) 3ˣ ln 3 + 1/x  
B) 3ˣ + 1/(5x)  
C) x·3^(x−1) + 1/x  
D) 3ˣ ln 3 + 5/x

> [!success]- Cevap
> **A) 3ˣ ln 3 + 1/x** — (aˣ)′ = aˣ ln a olduğundan (3ˣ)′ = 3ˣ ln 3’tür. Ayrıca ln(5x) = ln 5 + ln x olduğundan türevi 5/(5x) = 1/x olur.

### T7. f(x) = tanh(4x) fonksiyonunun türevi hangisidir? · _kolay_
A) −4 sech²(4x)  
B) 4 / sinh²(4x)  
C) 4 sech²(4x)  
D) sech²(4x)

> [!success]- Cevap
> **C) 4 sech²(4x)** — (tanh u)′ = sech²(u)·u′ = u′/cosh²(u) kuralı gereği u = 4x, u′ = 4 ile f′(x) = 4 sech²(4x) elde edilir.

### T8. f(x) = x³ + 2x + 1 fonksiyonu tüm ℝ’de kesin artan olup tersi f⁻¹ vardır. (f⁻¹)′(4) değeri kaçtır? · _orta_
A) 1/50  
B) 5  
C) 1/2  
D) 1/5

> [!success]- Cevap
> **D) 1/5** — f(a) = 4 denklemi a³ + 2a + 1 = 4 ⇒ a = 1 verir (f′(x) = 3x² + 2 > 0 olduğundan tektir). Ters fonksiyon türeviyle (f⁻¹)′(4) = 1/f′(1) = 1/5 bulunur.

### T9. y = arcosh(eˣ) (x > 0) fonksiyonunun türevi en sade biçimde hangisidir? · _orta_
A) 1 / √(e^(2x) − 1)  
B) eˣ / √(e^(2x) − 1)  
C) eˣ / √(e^(2x) + 1)  
D) eˣ / √(1 − e^(2x))

> [!success]- Cevap
> **B) eˣ / √(e^(2x) − 1)** — x > 0 için u = eˣ > 1 sağlanır. (arcosh u)′ = u′/√(u² − 1) formülüne u′ = eˣ yerleştirildiğinde y′ = eˣ/√(e^(2x) − 1) çıkar.

### T10. f(x) = arcsec(2x) (|x| > 1/2) fonksiyonunun x = −1 noktasındaki türevi f′(−1) kaçtır? · _zor_
A) −1/√3  
B) 2/√3  
C) 1/√3  
D) −2/√3

> [!success]- Cevap
> **C) 1/√3** — (arcsec u)′ = u′/(|u|√(u² − 1)) olduğundan f′(x) = 2/(|2x|√(4x² − 1)) = 1/(|x|√(4x² − 1)) olur. x = −1’de |−1| = 1 konulduğunda f′(−1) = 1/√3 > 0 elde edilir; mutlak değer unutulursa işaret hatalı çıkar.

### T11. g(x) = artanh(x) ve h(x) = arcoth(x) fonksiyonlarının ikisinin de türev formülü 1/(1 − x²) biçimindedir. Bu iki fonksiyon neden bir sabit farkıyla aynı fonksiyon değildir? · _zor_
A) Tanım kümeleri tamamen ayrık olduğu için: artanh yalnız |x| < 1 üzerinde (türev > 0), arcoth yalnız |x| > 1 üzerinde (türev < 0) tanımlıdır  
B) arcoth(x) türevinde payda x² + 1 olduğu için formüller aslında farklıdır  
C) İkisi de tüm ℝ ∖ {±1} üzerinde tanımlıdır fakat aralarında π/2 farkı vardır  
D) artanh x çift, arcoth x tek fonksiyon olduğu için türev işaretleri zıttır

> [!success]- Cevap
> **A) Tanım kümeleri tamamen ayrık olduğu için: artanh yalnız |x| < 1 üzerinde (türev > 0), arcoth yalnız |x| > 1 üzerinde (türev < 0) tanımlıdır** — Aynı 1/(1 − x²) cebirsel ifadesi farklı bölgelerde geçerlidir: artanh yalnız |x| < 1’de tanımlı olup türevi pozitiftir; arcoth ise yalnız |x| > 1’de tanımlı olup türevi negatiftir. Tanım kümeleri kesişmediğinden sabit farkla özdeş olamazlar.
