---
ders: MAT3
modul: "[[MAT3-10 Eğrisel integraller ve Green teoremi]]"
tags: [mat3, sorular]
---
# Eğrisel integraller ve Green teoremi · Sorular ve örnekler

> Modül: [[MAT3-10 Eğrisel integraller ve Green teoremi]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (6)
### S1. 3B konservatiflik testi, potansiyel fonksiyon ve eğrisel integralde iş
_Sınav tahmini / benzer alıştırma · Sınav tahmini · 2. Vize ve Final (9–15. Haftalar) · TAHMİN 23_  
Bologna ders planı · 14. hafta · Bologna 14. hafta eğrisel integraller ve yoldan bağımsızlık başlığına dayanır. Karmaşık bir eğride doğrudan parametrizasyon yerine konservatiflik testi ve Temel Teorem seçmeyi ölçer.

$\mathbf F(x,y,z)=\big(2xye^z-3,\ x^2e^z+2yz,\ x^2ye^z+y^2\big)$ vektör alanının konservatif olduğunu gösterin, bir potansiyel fonksiyon $f(x,y,z)$ bulun ve $\mathbf r(t)=\big(\cos(\pi t),\ t^2+1,\ \ln(1+t)\big)$ ($0\le t\le1$) eğrisi boyunca yapılan işi $\int_C\mathbf F\cdot d\mathbf r$ hesaplayın.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Tanım kümesi ve rotasyonel testini yap.** Bileşenler tüm $\mathbb R^3$ (basit bağlantılı) üzerinde sonsuz türevlidir. Üç çapraz türev farkı: 
>    $$
>    \begin{aligned}R_y-Q_z&=(x^2e^z+2y)-(x^2e^z+2y)=0,\\ P_z-R_x&=2xye^z-2xye^z=0,\\ Q_x-P_y&=2xe^z-2xe^z=0.\end{aligned}
>    $$
>    Böylece $\nabla\times\mathbf F=\mathbf 0$ ve $\mathbf F$ konservatiftir.
> 2. **P’yi x’e göre integre ederek f’yi kur.** $f_x=2xye^z-3$ olduğundan 
>    $$
>    f(x,y,z)=x^2ye^z-3x+g(y,z).
>    $$
>    
> 3. **Q ve R ile kalan terimleri belirle.** $f_y=x^2e^z+g_y(y,z)=x^2e^z+2yz\Rightarrow g_y=2yz\Rightarrow g(y,z)=y^2z+h(z)$. Şimdi $f_z=x^2ye^z+y^2+h'(z)=x^2ye^z+y^2\Rightarrow h'(z)=0\Rightarrow h(z)=C_0$. $C_0=0$ seçersek 
>    $$
>    f(x,y,z)=x^2ye^z+y^2z-3x.
>    $$
>    
> 4. **Eğrinin başlangıç ve bitiş noktalarını bul.** $t=0$ için $A=\mathbf r(0)=(\cos0,\ 1,\ \ln1)=(1,1,0)$. $t=1$ için $B=\mathbf r(1)=(\cos\pi,\ 2,\ \ln2)=(-1,2,\ln2)$.
> 5. **Temel Teoremle işi hesapla.** 
>    $$
>    \begin{aligned}f(1,1,0)&=1^2\cdot1\cdot e^0+1^2\cdot0-3(1)=1-3=-2,\\ f(-1,2,\ln2)&=(-1)^2\cdot2\cdot e^{\ln2}+2^2\ln2-3(-1)=4+4\ln2+3=7+4\ln2.\end{aligned}
>    $$
>    Fark alınınca $W=f(B)-f(A)=(7+4\ln2)-(-2)=9+4\ln2$.
> 6. **Gradyanı geri alarak doğrula.** Bulunan $f$’nin kısmi türevleri $f_x=2xye^z-3$, $f_y=x^2e^z+2yz$, $f_z=x^2ye^z+y^2$ tam olarak $\mathbf F$’yi geri verir; eğri boyunca zahmetli parametrik integral almaya gerek kalmaz.
> 
> **Cevap:** $f(x,y,z)=x^2ye^z+y^2z-3x+C_0$, yapılan iş $W=9+4\ln2$.

---

### S2. Green teoremiyle kapalı eğride dolaşım ve yönelim kontrolü
_Sınav tahmini / benzer alıştırma · Sınav tahmini · 2. Vize ve Final (9–15. Haftalar) · TAHMİN 24_  
Bologna ders planı · 15. hafta · Bologna 15. hafta Green teoremi başlığının en tipik sınav sorusudur. Saat yönü/tersi yönelim işaretini kontrol etmeyi, tek değişkenli karmaşık terimleri elemeyi ve kutupsal geçişle tamamlamayı ölçer.

$C$, üst yarım disk $D=\{(x,y)\in\mathbb R^2:x^2+y^2\le4,\ y\ge0\}$ bölgesinin **saat yönünde** (negatif yönde) taranan kapalı sınırı olmak üzere 
$$
I=\oint_C \Big[\big(\sin(x^2)-y^3\big)\,dx+\big(x^3+\ln(1+y^2)\big)\,dy\Big]
$$
integralini Green teoremiyle hesaplayın.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Koşulları ve bileşen türevlerini kontrol et.** $P(x,y)=\sin(x^2)-y^3$ ve $Q(x,y)=x^3+\ln(1+y^2)$ fonksiyonları $1+y^2\ge1>0$ olduğundan tüm $\mathbb R^2$’de $C^1$ sınıfındadır. Kısmi türevler: 
>    $$
>    \frac{\partial Q}{\partial x}=3x^2,\qquad \frac{\partial P}{\partial y}=-3y^2.
>    $$
>    
> 2. **Skaler rotasyoneli yaz.** Tek değişkenli $\sin(x^2)$ ve $\ln(1+y^2)$ terimleri türevde yok olur: 
>    $$
>    \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=3x^2-(-3y^2)=3(x^2+y^2).
>    $$
>    
> 3. **Yönelim işaretini uygula.** $C$ eğrisi $D$’nin sınırını saat yönünde döndüğü için $C=-\partial D^+$ olur. Green teoremi eksi işaretiyle yazılır: 
>    $$
>    I=-\iint_D 3(x^2+y^2)\,dA.
>    $$
>    
> 4. **Üst yarım diskte kutupsal koordinatlara geç.** $D$ bölgesi $0\le r\le2$, $0\le\theta\le\pi$ ile tanımlanır; $x^2+y^2=r^2$ ve $dA=r\,dr\,d\theta$: 
>    $$
>    I=-3\int_0^\pi\int_0^2 r^2\cdot r\,dr\,d\theta=-3\left(\int_0^\pi d\theta\right)\left(\int_0^2 r^3\,dr\right).
>    $$
>    
> 5. **İntegrali tamamla.** $\int_0^\pi d\theta=\pi$ ve $\int_0^2 r^3\,dr=\left[\tfrac{r^4}{4}\right]_0^2=4$. Dolayısıyla 
>    $$
>    I=-3\cdot\pi\cdot4=-12\pi.
>    $$
>    
> 6. **Sınır üzerinden bağımsız kontrol yap.** $\sin(x^2)\,dx$ ve $\ln(1+y^2)\,dy$ tam diferansiyel olduğundan kapalı eğride sıfır verir. $x$-ekseni çapında $y=0,dy=0$ olduğundan katkı yoktur. Üst yarım çemberde $x=2\cos\theta,y=2\sin\theta$ ($\theta:\pi\to0$) yazılınca $16\int_\pi^0(\sin^4\theta+\cos^4\theta)\,d\theta=16\int_\pi^0(\tfrac34+\tfrac14\cos4\theta)\,d\theta=-12\pi$ bulunur.
> 
> **Cevap:** 
> $$
> I=-12\pi.
> $$
> 

---

### S3. Alt yarım çember boyunca skaler eğrisel integral
_Başka üniversite sınav/arşiv sorusu · Lamar Calc III · Eğrisel İntegral I, 2_  
[Lamar Calc III · Eğrisel İntegraller I Alıştırmaları](https://tutorial.math.lamar.edu/Problems/CalcIII/LineIntegralsPtI.aspx)

$C$, $x^2+y^2=9$ çemberinin $(3,0)$’dan $(-3,0)$’a saat yönünde ilerleyen alt yarısı olmak üzere $\displaystyle\int_C(2yx^2-4x)\,ds$ skaler eğrisel integralini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Alt yarım çemberi saat yönünde parametreleştir.**
>    
>    $$
>    \mathbf r(t)=(3\cos t,\ -3\sin t),\qquad 0\le t\le\pi.
>    $$
>    
>    Kontrol: $t=0$ için $(3,0)$, $t=\pi/2$ için $(0,-3)$, $t=\pi$ için $(-3,0)$ ve her $t$’de $x^2+y^2=9$.
> 2. **Yay uzunluğu elemanını $ds$ olarak hesapla.** $\mathbf r'(t)=(-3\sin t,\ -3\cos t)$, dolayısıyla
>    
>    $$
>    ds=\|\mathbf r'(t)\|\,dt=\sqrt{9\sin^2t+9\cos^2t}\,dt=3\,dt.
>    $$
>    
> 3. **İntegrandı $t$ cinsinden yaz ve belirli integrali al.**
>    
>    $$
>    2yx^2-4x=2(-3\sin t)(9\cos^2t)-4(3\cos t)=-54\sin t\cos^2t-12\cos t.
>    $$
>    
>    $ds=3\,dt$ ile çarpıp $0$’dan $\pi$’ye integre et:
>    
>    $$
>    \begin{aligned}
>    \int_C(2yx^2-4x)\,ds
>    &=\int_0^\pi\bigl(-162\sin t\cos^2t-36\cos t\bigr)\,dt\\
>    &=\Bigl[54\cos^3t-36\sin t\Bigr]_0^\pi
>    =\bigl(54(-1)-0\bigr)-\bigl(54(1)-0\bigr)=-108.
>    \end{aligned}
>    $$
>    
> 4. **İşareti ve simetriyi kontrol et.** Alt yarım çember $y$-eksenine göre simetrik olduğundan tek fonksiyon $-4x$’in integrali $0$’dır. Kalan $2yx^2$ terimi alt yarıda ($y\le0$) hep negatif ya da sıfır olduğu için toplamın negatif çıkması beklenir.
> 
> **Cevap:** $\displaystyle\int_C(2yx^2-4x)\,ds=-108.$

---

### S4. İki farklı yolda iş integrali ve yola bağımlılık
_Başka üniversite sınav/arşiv sorusu · Lamar Calc III · Vektör Alanları, 1_  
[Lamar Calc III · Vektör Alanlarında Eğrisel İntegral](https://tutorial.math.lamar.edu/Problems/CalcIII/LineIntegralsVectorFields.aspx)

$\mathbf F(x,y)=(6x-2y)\mathbf i+x^2\mathbf j$ vektör alanı için $\displaystyle\int_C\mathbf F\cdot d\mathbf r$ integralini aynı uç noktalar arasında şu iki yol boyunca hesapla:

a) $(6,-3)$’ten $(0,0)$’a giden $C_1$ doğru parçası ve ardından $(0,0)$’dan $(6,3)$’e giden $C_2$ doğru parçası;

b) Doğrudan $(6,-3)$’ten $(6,3)$’e giden $C_3$ dikey doğru parçası.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a) $C_1$ parçası boyunca işi hesapla.** $(6,-3)\to(0,0)$ için $\mathbf r_1(t)=(6-6t,\ -3+3t)$, $0\le t\le1$ ve $\mathbf r_1'(t)=(-6,3)$. Yol boyunca $6x-2y=42(1-t)$ ve $x^2=36(1-t)^2$.
>    
>    $$
>    \begin{aligned}
>    \int_{C_1}\mathbf F\cdot d\mathbf r
>    &=\int_0^1\bigl[-6\cdot42(1-t)+3\cdot36(1-t)^2\bigr]\,dt\\
>    &=\int_0^1\bigl(-252(1-t)+108(1-t)^2\bigr)\,dt
>    =\left[126(1-t)^2-36(1-t)^3\right]_0^1\\
>    &=0-(126-36)=-90.
>    \end{aligned}
>    $$
>    
> 2. **a) $C_2$ parçası boyunca işi hesapla ve topla.** $(0,0)\to(6,3)$ için $\mathbf r_2(t)=(6t,3t)$, $0\le t\le1$ ve $\mathbf r_2'(t)=(6,3)$. Yol boyunca $6x-2y=30t$ ve $x^2=36t^2$.
>    
>    $$
>    \int_{C_2}\mathbf F\cdot d\mathbf r
>    =\int_0^1\bigl(180t+108t^2\bigr)\,dt
>    =\left[90t^2+36t^3\right]_0^1=90+36=126.
>    $$
>    
>    Toplam: $\int_{C_1\cup C_2}\mathbf F\cdot d\mathbf r=-90+126=36$.
> 3. **b) $C_3$ dikey parçası boyunca işi hesapla.** $(6,-3)\to(6,3)$ için $\mathbf r_3(t)=(6,t)$, $-3\le t\le3$ ve $\mathbf r_3'(t)=(0,1)$. Burada $x=6$ sabit olduğundan $\mathbf F\cdot\mathbf r_3'(t)=0\cdot(36-2t)+1\cdot36=36$:
>    
>    $$
>    \int_{C_3}\mathbf F\cdot d\mathbf r=\int_{-3}^3 36\,dt=36\cdot6=216.
>    $$
>    
> 4. **İki yol farkını Green teoremiyle doğrula.** $P=6x-2y,\ Q=x^2$ için $Q_x-P_y=2x+2\ne0$, yani $\mathbf F$ konservatif değildir ve iş yola bağlıdır. Pozitif (saat yönü tersi) yönlü üçgen sınırı $C_3-(C_1\cup C_2)$ boyunca fark $216-36=180$; üçgen içindeki çift integral de $\int_0^6\int_{-x/2}^{x/2}(2x+2)\,dy\,dx=\int_0^6(2x^2+2x)\,dx=144+36=180$ verir.
> 
> **Cevap:** a) $36$. b) $216$. Sonuçlar farklıdır çünkü $\mathbf F$ konservatif değildir.

---

### S5. Konservatiflik parametreleri, potansiyel fonksiyon ve spiralde iş
_Başka üniversite sınav/arşiv sorusu · MIT 18.02 · 2007 Deneme 3A, 3_  
[MIT 18.02 · 2007 Deneme 3A](https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/resources/practice-exam-3a/) · [MIT 18.02 · 2007 Deneme 3A çözümleri](https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/resources/practice-exam-3a-solutions/)

$\mathbf F(x,y)=(ax^2y+y^3+1)\mathbf i+(2x^3+bxy^2+2)\mathbf j$ vektör alanı verilsin.

a) $\mathbf F$’nin $\mathbb R^2$’de konservatif olması için $a$ ve $b$ sabitlerini bul.

b) Bu $a,b$ değerleri için $\nabla f=\mathbf F$ koşulunu sağlayan bir $f(x,y)$ potansiyel fonksiyonu bul.

c) $0\le t\le\pi$ aralığında $\mathbf r(t)=(e^t\cos t,\ e^t\sin t)$ eğrisi boyunca $\displaystyle\int_C\mathbf F\cdot d\mathbf r$ işini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a) $M_y=N_x$ koşulundan $a,b$’yi çöz.** $M=ax^2y+y^3+1$ ve $N=2x^3+bxy^2+2$ için
>    
>    $$
>    M_y=ax^2+3y^2,\qquad N_x=6x^2+by^2.
>    $$
>    
>    Eşitliğin tüm $(x,y)\in\mathbb R^2$ için sağlanması için $a=6$ ve $b=3$ olmalıdır.
> 2. **b) Kısmi integrasyonla potansiyel fonksiyonu kur.** $f_x=6x^2y+y^3+1$ eşitliğini $x$’e göre integre et:
>    
>    $$
>    f(x,y)=2x^3y+xy^3+x+g(y).
>    $$
>    
>    Şimdi $y$’ye göre türetip $N$ ile eşleştir:
>    
>    $$
>    f_y=2x^3+3xy^2+g'(y)=2x^3+3xy^2+2\implies g'(y)=2\implies g(y)=2y+C.
>    $$
>    
>    Dolayısıyla $f(x,y)=2x^3y+xy^3+x+2y+C$. Kontrol: $f_x=6x^2y+y^3+1$ ve $f_y=2x^3+3xy^2+2$.
> 3. **c) Eğrinin uç noktalarını hesapla.**
>    
>    $$
>    \mathbf r(0)=(e^0\cos0,\ e^0\sin0)=(1,0),\qquad
>    \mathbf r(\pi)=(e^\pi\cos\pi,\ e^\pi\sin\pi)=(-e^\pi,0).
>    $$
>    
> 4. **c) Temel teoremle işi tek adımda bul.** $C=0$ alarak $f(1,0)=1$ ve $f(-e^\pi,0)=-e^\pi$.
>    
>    $$
>    \int_C\mathbf F\cdot d\mathbf r=f(-e^\pi,0)-f(1,0)=-e^\pi-1.
>    $$
>    
>    Ek kontrol: yol bağımsızlığından $(1,0)\to(-e^\pi,0)$ boyunca $x$-ekseninde ($y=0,dy=0$) $\int_1^{-e^\pi}1\,dx=-e^\pi-1$.
> 
> **Cevap:** a) $a=6,\ b=3$. b) $f(x,y)=2x^3y+xy^3+x+2y+C$. c) İş $-e^\pi-1$.

---

### S6. Birim çemberde parametrik kurulum ve Green teoremi
_Başka üniversite sınav/arşiv sorusu · MIT 18.02 · 2007 Deneme 3B, 4_  
[MIT 18.02 · 2007 Deneme 3B](https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/resources/practice-exam-3b/) · [MIT 18.02 · 2007 Deneme 3B çözümleri](https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/resources/practice-exam-3b-solutions/)

$\mathbf F(x,y)=(5x+3y)\mathbf i+(1+\cos y)\mathbf j$ vektör alanı ve saat yönünün tersine (CCW) dönülen $C:\ x^2+y^2=1$ birim çemberi verilsin.

a) $\displaystyle\oint_C\mathbf F\cdot d\mathbf r$ integralini doğrudan parametreleştirmeyle tek değişkenli $t$-integrali olarak kur (hesaplama gerekmez).

b) Green teoremini kullanarak $\displaystyle\oint_C\mathbf F\cdot d\mathbf r$ değerini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a) Birim çemberi pozitif yönde parametreleştir.** $\mathbf r(t)=(\cos t,\ \sin t)$, $0\le t\le2\pi$. Buradan $dx=-\sin t\,dt$ ve $dy=\cos t\,dt$ elde edilir.
> 2. **a) Parametrik integrali kur.** $\mathbf F(\mathbf r(t))=(5\cos t+3\sin t,\ 1+\cos(\sin t))$ olduğundan
>    
>    $$
>    \oint_C\mathbf F\cdot d\mathbf r
>    =\int_0^{2\pi}\Bigl[-(5\cos t+3\sin t)\sin t+\bigl(1+\cos(\sin t)\bigr)\cos t\Bigr]\,dt.
>    $$
>    
> 3. **b) Green teoreminin koşullarını ve rotasyoneli kontrol et.** $C$ basit, kapalı, pozitif yönlüdür ve $D=\{x^2+y^2\le1\}$ birim diskini çevreler. $P=5x+3y$ ve $Q=1+\cos y$ tüm düzlemde $C^1$’dir:
>    
>    $$
>    \frac{\partial Q}{\partial x}=0,\qquad \frac{\partial P}{\partial y}=3.
>    $$
>    
> 4. **b) Çift integrali hesapla ve parametrik kurulumla doğrula.**
>    
>    $$
>    \oint_C\mathbf F\cdot d\mathbf r
>    =\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA
>    =\iint_D(0-3)\,dA=-3\cdot\text{Alan}(D)=-3\pi.
>    $$
>    
>    Kontrol: (a)’daki integralde $\int_0^{2\pi}(-5\cos t\sin t)\,dt=0$, $\int_0^{2\pi}\cos t\,dt=0$, $\int_0^{2\pi}\cos(\sin t)\cos t\,dt=[\sin(\sin t)]_0^{2\pi}=0$ ve yalnızca $\int_0^{2\pi}(-3\sin^2t)\,dt=-3\pi$ kalır.
> 
> **Cevap:** a) $\displaystyle\int_0^{2\pi}\Bigl[-(5\cos t+3\sin t)\sin t+\bigl(1+\cos(\sin t)\bigr)\cos t\Bigr]\,dt$. b) $-3\pi$.

## 🧩 Çözümlü örnekler (5)
### Ö1. Skaler eğrisel integral (tel kütlesi)
r(t) = (cos t, sin t, t), 0 ≤ t ≤ π helis teli boyunca ∫_C (x² + y² + z) ds değerini hesapla.
$$
\int_C(x^2+y^2+z)\,ds=\int_0^\pi(1+t)\sqrt2\,dt=\sqrt2\left(\pi+\frac{\pi^2}{2}\right)
$$

> [!example]- Çözüm
> 1. Hız vektörü r′(t) = (−sin t, cos t, 1) olduğundan sürat ‖r′(t)‖ = √(sin²t + cos²t + 1) = √2 sabittir.
> 2. Eğri üzerinde x² + y² = cos²t + sin²t = 1 ve z = t olduğundan f(r(t)) = 1 + t bulunur.
> 3. ds = √2 dt ile tek katlı integral kurulur: ∫[0,π] (1 + t)√2 dt.
> 4. İntegral hesaplanır: √2 [t + t²/2]₀^π = √2 (π + π²/2).
> 
> **Sonuç:** √2 (π + π²/2)

### Ö2. Konservatiflik testi ve potansiyel ile iş
F(x,y) = (2x cos y, −x² sin y + 3) alanı altında (1,0)’dan (2,π/2)’ye giden herhangi bir eğri boyunca ∫_C F · dr değerini bul.
$$
f(x,y)=x^2\cos y+3y\ \Longrightarrow\ \int_{(1,0)}^{(2,\pi/2)}\mathbf F\cdot d\mathbf r=f\left(2,\frac\pi2\right)-f(1,0)=\frac{3\pi}{2}-1
$$

> [!example]- Çözüm
> 1. Konservatiflik testi: Pᵧ = −2x sin y ve Qₓ = −2x sin y. Tüm ℝ² (basit bağlantılı) üzerinde eşit olduğundan F konservatiftir.
> 2. P’yi x’e göre entegre et: f(x,y) = ∫ 2x cos y dx = x² cos y + g(y).
> 3. y’ye göre türevle ve Q ile eşitle: −x² sin y + g′(y) = −x² sin y + 3 ⇒ g′(y) = 3 ⇒ g(y) = 3y.
> 4. Potansiyel f(x,y) = x² cos y + 3y ile Temel Teorem: f(2,π/2) − f(1,0) = (4·0 + 3π/2) − (1·1 + 0) = 3π/2 − 1.
> 
> **Sonuç:** 3π/2 − 1

### Ö3. Green teoremi ve saat yönü işareti
C, x² + y² = 9 çemberi saat yönünde (CW) dönülerek alındığında ∮_C (2y dx + 5x dy) değerini bul.
$$
\oint_{C_{\text{CW}}}(2y\,dx+5x\,dy)=-\iint_{x^2+y^2\le 9}(5-2)\,dA=-3\cdot(9\pi)=-27\pi
$$

> [!example]- Çözüm
> 1. C eğrisi saat yönünde (negatif yönlü) tanımlandığından Green Teoreminin önüne eksi (−) işareti konur.
> 2. P = 2y ⇒ Pᵧ = 2 ve Q = 5x ⇒ Qₓ = 5; dolayısıyla Qₓ − Pᵧ = 5 − 2 = 3.
> 3. Green Teoremi: ∮_C (2y dx + 5x dy) = −∬_R 3 dA = −3 · Alan(R).
> 4. Yarıçapı 3 olan diskin alanı π·3² = 9π olduğundan sonuç −3 · 9π = −27π bulunur.
> 
> **Sonuç:** −27π

### Ö4. 3B konservatif alan: rotasyonel testi, potansiyel ve iş · _orta_
F(x,y,z) = (2xy + z³, x² + 2y, 3xz² − 1) vektör alanının ℝ³’te konservatif olduğunu göster, f(x,y,z) potansiyelini bul ve (1, 1, 0)’dan (2, 1, 2)’ye giden herhangi bir C eğrisi boyunca ∫_C F · dr işini hesapla.
$$
\begin{aligned}
\nabla\times\mathbf F&=(0-0,\;3z^2-3z^2,\;2x-2x)=\mathbf 0\ \Longrightarrow\ \mathbf F=\nabla f \\
f(x,y,z)&=x^2y+xz^3+y^2-z+C \\
\int_C \mathbf F\cdot d\mathbf r&=f(2,1,2)-f(1,1,0)=(4+16+1-2)-(1+0+1-0)=17
\end{aligned}
$$

> [!example]- Çözüm
> 1. Rotasyonel (curl) bileşenlerini kontrol et: R_y − Q_z = 0 − 0 = 0, P_z − R_x = 3z² − 3z² = 0 ve Q_x − P_y = 2x − 2x = 0. Alan tüm basit bağlantılı ℝ³’te C¹ olduğundan konservatiftir.
> 2. fₓ = 2xy + z³ eşitliğini x’e göre entegre et: f(x,y,z) = x²y + xz³ + g(y,z).
> 3. fᵧ = x² + gᵧ(y,z) = x² + 2y ⇒ g(y,z) = y² + h(z); ardından f_z = 3xz² + h′(z) = 3xz² − 1 ⇒ h(z) = −z + C bulunur.
> 4. Eğrisel integrallerin temel teoremiyle işi yalnız uç noktalardan hesapla: W = f(2, 1, 2) − f(1, 1, 0) = 19 − 2 = 17.
> 
> **Sonuç:** f(x,y,z) = x²y + xz³ + y² − z + C ve iş W = 17

### Ö5. Saat yönünde (CW) yarım daire sınırında Green teoremi · _zor_
C, üst yarım daire D = {(x,y) : x² + y² ≤ 4, y ≥ 0} bölgesinin SAAT YÖNÜNDE (CW, negatif yönlü) dönülen kapalı sınırı olsun. ∮_C [(−y³ + e^(x²)) dx + (x³ + sin(y²)) dy] integralini Green teoremiyle hesapla.
$$
\begin{aligned}
\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}&=3x^2-(-3y^2)=3(x^2+y^2) \\
\oint_{C_{\text{CW}}}(P\,dx+Q\,dy)&=-\iint_D 3(x^2+y^2)\,dA=-\int_0^\pi\int_0^2 3r^2\cdot r\,dr\,d\theta \\
&=-3\pi\left[\frac{r^4}{4}\right]_0^2=-3\pi\cdot 4=-12\pi
\end{aligned}
$$

> [!example]- Çözüm
> 1. Yön kontrolü yap: C kapalı sınırı saat yönünde (negatif yönlü) tanımlandığından Green teoremi başına eksi (−) işareti alır.
> 2. P = −y³ + e^(x²) ve Q = x³ + sin(y²) için ∂Q/∂x − ∂P/∂y = 3x² − (−3y²) = 3(x² + y²) hesapla; ilkel fonksiyonu olmayan e^(x²) ve sin(y²) terimleri türevde tamamen yok olur.
> 3. D üst yarım diski üzerinde kutupsal koordinatlara geç: 0 ≤ θ ≤ π ve 0 ≤ r ≤ 2, alan elemanı dA = r dr dθ.
> 4. Çift integrali −∫[0, π] ∫[0, 2] 3r³ dr dθ olarak hesapla ve saat yönü eksisini koruyarak sonucu −12π bul.
> 
> **Sonuç:** −12π

## 📝 Test soruları (11)
### T1. r(t) = (2t, 1, 0), 0 ≤ t ≤ 3 doğru parçası boyunca ∫_C x ds kaçtır? · _orta_
A) 9  
B) 18  
C) 6  
D) 12

> [!success]- Cevap
> **B) 18** — r′(t) = (2,0,0) ⇒ ds = 2 dt. İntegral ∫[0,3] (2t)·2 dt = [2t²]₀³ = 18.

### T2. F(x,y) = (3x² + y, x + 2y) için hangi ifade doğrudur? · _orta_
A) Konservatif değildir  
B) Konservatiftir, potansiyeli x³ + xy + y² + C  
C) Konservatiftir, potansiyeli x³ + 2xy + y²  
D) Sadece orijin dışında tanımlıdır

> [!success]- Cevap
> **B) Konservatiftir, potansiyeli x³ + xy + y² + C** — Pᵧ = 1 = Qₓ tüm ℝ²’de sağlanır. x³ + xy + y² gradyanı (3x²+y, x+2y) verir.

### T3. ∫_C F · dr değerinin yoldan bağımsız olması ne anlama gelir? · _kolay_
A) F alanı her zaman sıfırdır  
B) Her kapalı eğride integral 0’dır (F konservatiftir)  
C) Skaler ds ile vektör dr eşittir  
D) Eğri mutlaka doğru olmalıdır

> [!success]- Cevap
> **B) Her kapalı eğride integral 0’dır (F konservatiftir)** — Açık bağlantılı bölgede yoldan bağımsızlık, her kapalı eğride integralin 0 olması ve alanın konservatif olmasıyla denktir.

### T4. Pozitif yönlü (CCW) x² + y² = 4 çemberi üzerinde ∮_C (−y dx + 4x dy) kaçtır? · _zor_
A) 5π  
B) 10π  
C) 20π  
D) −20π

> [!success]- Cevap
> **C) 20π** — Qₓ − Pᵧ = 4 − (−1) = 5. Alan = 4π olduğundan Green teoremi 5 · 4π = 20π verir.

### T5. Kapalı C eğrisi saat yönünde (negatif yönlü) tanımlanmışsa Green teoremi nasıl uygulanır? · _kolay_
A) ∬_R (Qₓ − Pᵧ) dA aynı kalır  
B) İki katlı integralin önüne eksi (−) konur  
C) Teorem uygulanamaz  
D) P ve Q yer değiştirilir

> [!success]- Cevap
> **B) İki katlı integralin önüne eksi (−) konur** — ∮_{−C} = −∮_C olduğundan yön saat yönündeyse ∮_C = −∬_R (Qₓ − Pᵧ) dA yazılır.

### T6. C¹ sınıfından F(x,y) = (P(x,y), Q(x,y)) vektör alanının basit bağlantılı bir D bölgesinde konservatif olması için gerek ve yeter koşul hangisidir? · _kolay_
A) ∂P/∂x = ∂Q/∂y  
B) ∂Q/∂x = ∂P/∂y  
C) ∂P/∂x + ∂Q/∂y = 0  
D) P(x,y) = Q(x,y)

> [!success]- Cevap
> **B) ∂Q/∂x = ∂P/∂y** — Basit bağlantılı bölgede 2B alanın bir f potansiyeline sahip olması (fₓ = P, fᵧ = Q) Clairaut teoremiyle ∂Q/∂x = ∂P/∂y koşuluna denktir.

### T7. C, pozitif yönlü (saat yönünün tersi) x² + y² = 9 çemberi ise ∮_C (2y dx + 2x dy) integralinin değeri kaçtır? · _kolay_
A) 18π  
B) 36π  
C) −18π  
D) 0

> [!success]- Cevap
> **D) 0** — P = 2y ve Q = 2x için ∂Q/∂x − ∂P/∂y = 2 − 2 = 0’dır. Alan tüm ℝ²’de konservatif (f = 2xy) olduğundan her kapalı eğride integral 0 çıkar.

### T8. C, (0, 0)’dan (1, 1)’e y = x² parabolü boyunca yönlendirilmiş eğri ise ∫_C (y dx + 2x dy) integralinin değeri kaçtır? · _orta_
A) 3/2  
B) 2  
C) 5/3  
D) 4/3

> [!success]- Cevap
> **C) 5/3** — x = t, y = t² (0 ≤ t ≤ 1) ile dx = dt, dy = 2t dt olur. ∫[0,1] (t² + 2t·2t) dt = ∫[0,1] 5t² dt = 5/3 bulunur.

### T9. C, köşeleri (0,0), (2,0), (2,3) ve (0,3) olan dikdörtgenin saat yönünün tersi (CCW) sınırı ise ∮_C (y² dx + 4xy dy) integralinin Green teoremiyle değeri kaçtır? · _orta_
A) 18  
B) 9  
C) 36  
D) −18

> [!success]- Cevap
> **A) 18** — ∂Q/∂x − ∂P/∂y = 4y − 2y = 2y. Pozitif yönlü dikdörtgen üzerinde Green teoremiyle ∫[0,2] ∫[0,3] 2y dy dx = 2 · [y²]₀³ = 18 bulunur.

### T10. F(x,y) = (−y/(x²+y²), x/(x²+y²)) girdap alanı ℝ² ∖ {(0,0)} üzerinde ∂Q/∂x = ∂P/∂y koşulunu sağlar; ancak pozitif yönlü x² + y² = 1 çemberi boyunca ∮_C F · dr = 2π ≠ 0 çıkar. Bu durum teoremle neden çelişmez? · _zor_
A) Çünkü birim çemberin çevresi 2π’dir ve her alan çemberde 2π verir  
B) Çünkü ∂Q/∂x = ∂P/∂y eşitliği bu alanda yanlış hesaplanmıştır  
C) Çünkü Green teoremi yalnızca çokgen bölgelerde geçerlidir  
D) Çünkü tanım bölgesi ℝ² ∖ {(0,0)} orijindeki delik yüzünden basit bağlantılı değildir ve F orijinde tanımsızdır

> [!success]- Cevap
> **D) Çünkü tanım bölgesi ℝ² ∖ {(0,0)} orijindeki delik yüzünden basit bağlantılı değildir ve F orijinde tanımsızdır** — Green teoremi ve ∂Q/∂x = ∂P/∂y ⇒ konservatiflik sonucu, bölgenin deliksiz (basit bağlantılı) olmasını ve alanın iç bölgenin tamamında C¹ olmasını şart koşar; F(0,0) tanımsızdır.

### T11. Basit kapalı, pozitif yönlü (CCW) bir C eğrisinin sınırladığı D bölgesinin alanı A(D) için Green teoreminden türetilen ifadelerden hangisi YANLIŞTIR? · _zor_
A) A(D) = (1/2) ∮_C (x dy − y dx)  
B) A(D) = (1/2) ∮_C (x dy + y dx)  
C) A(D) = ∮_C x dy  
D) A(D) = −∮_C y dx

> [!success]- Cevap
> **B) A(D) = (1/2) ∮_C (x dy + y dx)** — x dy + y dx = d(xy) tam diferansiyeldir; ∂(x)/∂x − ∂(y)/∂y = 1 − 1 = 0 olduğundan (1/2) ∮_C (x dy + y dx) her zaman 0 verir, alanı vermez.
