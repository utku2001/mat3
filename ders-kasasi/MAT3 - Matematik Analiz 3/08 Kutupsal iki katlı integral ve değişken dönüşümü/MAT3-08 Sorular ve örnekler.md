---
ders: MAT3
modul: "[[MAT3-08 Kutupsal iki katlı integral ve değişken dönüşümü]]"
tags: [mat3, sorular]
---
# Kutupsal iki katlı integral ve değişken dönüşümü · Sorular ve örnekler

> Modül: [[MAT3-08 Kutupsal iki katlı integral ve değişken dönüşümü]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (7)
### S1. Kutupsal koordinatlarda üst yarı halka üzerinde iki katlı integral
_Sınav tahmini / benzer alıştırma · Sınav tahmini · 2. Vize ve Final (9–15. Haftalar) · TAHMİN 17_  
Bologna ders planı · 10. hafta · Bologna 10. hafta kutupsal iki katlı integral başlığına dayanır. Dairesel halka sınırlarını kutupsala çevirme, dA = r dr dθ çarpanını koruma ve kısmi integrasyon becerisini birlikte ölçer.

Üst yarı halka bölgesi $R=\{(x,y)\in\mathbb R^2:1\le x^2+y^2\le e^2,\ y\ge0\}$ üzerinde 
$$
I=\iint_R \ln(x^2+y^2)\,dA
$$
integralini hesaplayın.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Bölgeyi kutupsal sınırlara çevir.** $1\le r^2\le e^2$ ve $r\ge0$ olduğundan $1\le r\le e$. $y=r\sin\theta\ge0$ koşulu üst yarı düzlemi, yani $0\le\theta\le\pi$ aralığını verir.
> 2. **İntegrandı ve alan elemanını yaz.** $\ln(x^2+y^2)=\ln(r^2)=2\ln r$ ve $dA=r\,dr\,d\theta$. Sınırlar sabit ve integrand ayrılabilir olduğu için 
>    $$
>    I=\int_0^\pi\int_1^e (2\ln r)\,r\,dr\,d\theta=\left(\int_0^\pi d\theta\right)\left(\int_1^e 2r\ln r\,dr\right).
>    $$
>    
> 3. **Kısmi integrasyonu kur.** $u=\ln r\Rightarrow du=\tfrac1r\,dr$ ve $dv=2r\,dr\Rightarrow v=r^2$ seçelim: 
>    $$
>    \int_1^e 2r\ln r\,dr=\big[r^2\ln r\big]_1^e-\int_1^e r^2\cdot\frac1r\,dr.
>    $$
>    
> 4. **Radyal integrali tamamla.** $\big[r^2\ln r\big]_1^e=e^2\cdot1-1^2\cdot0=e^2$. Kalan integral $\int_1^e r\,dr=\big[\tfrac{r^2}{2}\big]_1^e=\tfrac{e^2-1}{2}$. Dolayısıyla radyal parça 
>    $$
>    e^2-\frac{e^2-1}{2}=\frac{e^2+1}{2}.
>    $$
>    
> 5. **Açı integralini çarp ve büyüklüğü kontrol et.** $\int_0^\pi d\theta=\pi$ olduğundan $I=\tfrac{\pi(e^2+1)}{2}$. Bölge alanı $\tfrac\pi2(e^2-1)$ ve bölgede $0\le\ln(x^2+y^2)\le2$ olduğu için $0\le I\le\pi(e^2-1)$ sağlanır; ayrıca $\tfrac{d}{dr}(r^2\ln r-\tfrac{r^2}{2})=2r\ln r$ türev sağlamasını verir.
> 
> **Cevap:** 
> $$
> I=\frac{\pi(e^2+1)}{2}.
> $$
> 

---

### S2. Doğrusal (u, v) dönüşümü ve Jakobiyen determinantıyla iki katlı integral
_Sınav tahmini / benzer alıştırma · Sınav tahmini · 2. Vize ve Final (9–15. Haftalar) · TAHMİN 18_  
Bologna ders planı · 11. hafta · Bologna 11. hafta iki katlı integralde değişken dönüşümü başlığı için temel soru tipidir. Paralelkenar bölgeyi dikdörtgene indirgeme ve ters Jakobiyen kuralını kullanma becerisini sınar.

$R$ bölgesi $x+y=1$, $x+y=4$, $y-2x=0$ ve $y-2x=3$ doğrularıyla sınırlı paralelkenar olmak üzere 
$$
I=\iint_R \frac{y-2x}{x+y}\,dA
$$
integralini uygun bir $(u,v)$ dönüşümüyle hesaplayın.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Doğrusal dönüşümü seç ve yeni bölgeyi yaz.** $u=x+y$ ve $v=y-2x$ seçelim. Sınır doğruları $u=1,\ u=4,\ v=0,\ v=3$ olduğundan $uv$-düzlemindeki görüntü bölge $S=[1,4]\times[0,3]$ dikdörtgenidir. $u\ge1>0$ olduğu için payda sıfır olmaz.
> 2. **Ters Jakobiyenle alan ölçeğini hesapla.** 
>    $$
>    \frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}u_x & u_y\\ v_x & v_y\end{vmatrix}=\begin{vmatrix}1 & 1\\ -2 & 1\end{vmatrix}=1(1)-1(-2)=3.
>    $$
>    Buradan $\tfrac{\partial(x,y)}{\partial(u,v)}=\tfrac13$ ve mutlak Jakobiyen $|J|=\tfrac13$ bulunur.
> 3. **Açık dönüşümle Jakobiyeni çapraz kontrol et.** $u-v=3x\Rightarrow x=\tfrac{u-v}{3}$ ve $2u+v=3y\Rightarrow y=\tfrac{2u+v}{3}$. Doğrudan determinant $\begin{vmatrix}1/3 & -1/3\\ 2/3 & 1/3\end{vmatrix}=\tfrac19+\tfrac29=\tfrac13$ aynı sonucu verir.
> 4. **İntegrali S dikdörtgeninde ayır.** 
>    $$
>    I=\iint_S \frac{v}{u}\cdot\frac13\,du\,dv=\frac13\left(\int_1^4\frac{du}{u}\right)\left(\int_0^3 v\,dv\right).
>    $$
>    
> 5. **Tek değişkenli integralleri hesapla ve sadeleştir.** $\int_1^4\tfrac{du}{u}=\ln4-\ln1=2\ln2$ ve $\int_0^3 v\,dv=\big[\tfrac{v^2}{2}\big]_0^3=\tfrac92$. Çarpım 
>    $$
>    I=\frac13\cdot(2\ln2)\cdot\frac92=3\ln2.
>    $$
>    
> 6. **Geometrik alan kontrolü yap.** $S$ dikdörtgeninin alanı $3\cdot3=9$, ölçek çarpanı $|J|=1/3$ olduğundan $R$ paralelkenarının alanı $3$’tür. İntegrand $v/u\in[0,3]$ olduğundan $0\le I\le9$ beklenir; $3\ln2\approx2{,}079$ tutarlıdır.
> 
> **Cevap:** 
> $$
> I=3\ln2.
> $$
> 

---

### S3. Eliptik dönüşüm x = au, y = bv ile elips üzerinde iki katlı integral
_Sınav tahmini / benzer alıştırma · Sınav tahmini · 2. Vize ve Final (9–15. Haftalar) · TAHMİN 19_  
Bologna ders planı · 11. hafta · Bologna 11. hafta değişken dönüşümünde elips bölgelerini birim diske dönüştürüp ardından kutupsala geçme iki aşamalı standart yöntemdir.

Elips bölgesi $R=\left\{(x,y)\in\mathbb R^2:\dfrac{x^2}{4}+\dfrac{y^2}{9}\le1\right\}$ üzerinde 
$$
I=\iint_R \sqrt{1-\frac{x^2}{4}-\frac{y^2}{9}}\,dA
$$
integralini eliptik dönüşümle hesaplayın.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Eliptik dönüşümü tanımla.** $x=2u,\ y=3v$ seçelim. Bu durumda $\tfrac{x^2}{4}+\tfrac{y^2}{9}=u^2+v^2$ olur ve $R$ bölgesi $uv$-düzlemindeki $D=\{(u,v):u^2+v^2\le1\}$ birim diskine dönüşür.
> 2. **Eliptik Jakobiyeni hesapla.** 
>    $$
>    \frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}2 & 0\\ 0 & 3\end{vmatrix}=6\quad\Longrightarrow\quad dA=6\,du\,dv.
>    $$
>    İntegral 
>    $$
>    I=6\iint_D \sqrt{1-(u^2+v^2)}\,du\,dv
>    $$
>    biçimine gelir.
> 3. **Birim diskte kutupsala geç.** $u=r\cos\theta,\ v=r\sin\theta$ ile $0\le r\le1$, $0\le\theta\le2\pi$ ve $du\,dv=r\,dr\,d\theta$: 
>    $$
>    I=6\int_0^{2\pi}\int_0^1 r\sqrt{1-r^2}\,dr\,d\theta.
>    $$
>    
> 4. **Radyal integralde yerine koyma yap.** $w=1-r^2$ için $dw=-2r\,dr$, yani $r\,dr=-\tfrac12\,dw$. $r=0\Rightarrow w=1$, $r=1\Rightarrow w=0$: 
>    $$
>    \int_0^1 r\sqrt{1-r^2}\,dr=\frac12\int_0^1 w^{1/2}\,dw=\frac12\left[\frac23w^{3/2}\right]_0^1=\frac13.
>    $$
>    
> 5. **Açı integralini çarp ve geometriyle doğrula.** $I=6\cdot(2\pi)\cdot\tfrac13=4\pi$. Bu integral $\tfrac{x^2}{4}+\tfrac{y^2}{9}+z^2\le1$ ($a=2,b=3,c=1$) elipsoidinin üst yarısının hacmidir. Tam elipsoit hacmi $\tfrac43\pi abc=\tfrac43\pi(2)(3)(1)=8\pi$ olduğundan yarısı gerçekten $4\pi$’dir.
> 
> **Cevap:** 
> $$
> I=4\pi.
> $$
> 

---

### S4. Halka diliminde arctan(y/x) iki katlı integrali
_Başka üniversite sınav/arşiv sorusu · Bilkent MATH116 · 2009 Yaz 2. Vize, 1_  
[Bilkent MATH116 · 2009 Yaz 2. Vize çözümleri](https://sertoz.bilkent.edu.tr/courses/math116/2009summer/m2sol.pdf)

$R=\{(x,y):1\le x^2+y^2\le4,\ 0\le y\le x\}$ bölgesi üzerinde $\displaystyle\iint_R\arctan\!\left(\frac{y}{x}\right)dA$ integralini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Bölgeyi kutupsal sınırlara çevir.** $x^2+y^2=r^2$ olduğundan $1\le r^2\le4\iff1\le r\le2$. $y\ge0$ ve $y\le x$ (ve $r\ge1$ nedeniyle $x>0$) koşulları $0\le\tan\theta\le1$, yani $0\le\theta\le\pi/4$ verir.
> 2. **İntegrandı ve alan elemanını kutupsal yaz.** $\theta\in[0,\pi/4]$ olduğundan $\arctan(y/x)=\arctan(\tan\theta)=\theta$. Ayrıca $dA=r\,dr\,d\theta$.
> 3. **Ayrılabilir integrali hesapla.**
>    
>    $$
>    \begin{aligned}
>    \iint_R\arctan\!\left(\frac{y}{x}\right)dA
>    &=\int_0^{\pi/4}\int_1^2 \theta\,r\,dr\,d\theta
>    =\left(\int_0^{\pi/4}\theta\,d\theta\right)\left(\int_1^2 r\,dr\right)\\
>    &=\left[\frac{\theta^2}{2}\right]_0^{\pi/4}\cdot\left[\frac{r^2}{2}\right]_1^2
>    =\frac{\pi^2}{32}\cdot\frac32=\frac{3\pi^2}{64}.
>    \end{aligned}
>    $$
>    
> 4. **Ortalama değerle sonucu kontrol et.** $R$’nin alanı $\frac18\pi(2^2-1^2)=\frac{3\pi}{8}$. İntegrand $\theta$’nın $[0,\pi/4]$ aralığındaki ortalaması $\frac{\pi}{8}$ ve $r$’den bağımsız; çarpımları $\frac{3\pi}{8}\cdot\frac{\pi}{8}=\frac{3\pi^2}{64}$ sonucu doğrular.
> 
> **Cevap:** $\displaystyle\iint_R\arctan\!\left(\frac{y}{x}\right)dA=\frac{3\pi^2}{64}.$

---

### S5. Paraboloid ile yatay düzlem arasındaki hacim
_Başka üniversite sınav/arşiv sorusu · OpenStax Vol. 3 · §5.3, 161_  
[OpenStax Calculus Vol. 3 · §5.3, Alıştırma 161](https://openstax.org/books/calculus-volume-3/pages/5-3-double-integrals-in-polar-coordinates)

Üstten $z=2-9x^2-9y^2$ paraboloidi ve alttan $z=1$ düzlemi ile sınırlanan cismin hacmini kutupsal iki katlı integralle bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Kesişim eğrisinden taban diskini bul.** İki yüzeyi eşitle:
>    
>    $$
>    2-9(x^2+y^2)=1\quad\Longleftrightarrow\quad x^2+y^2=\frac19.
>    $$
>    
>    Taban $D$, merkezi orijinde ve yarıçapı $1/3$ olan disktir: $0\le r\le1/3$, $0\le\theta\le2\pi$.
> 2. **Yükseklik farkını yaz.** $D$ üzerinde $z_{\rm üst}-z_{\rm alt}=(2-9r^2)-1=1-9r^2\ge0$.
> 3. **Kutupsal hacim integralini hesapla.**
>    
>    $$
>    \begin{aligned}
>    V&=\int_0^{2\pi}\int_0^{1/3}(1-9r^2)\,r\,dr\,d\theta
>    =2\pi\int_0^{1/3}(r-9r^3)\,dr\\
>    &=2\pi\left[\frac{r^2}{2}-\frac{9r^4}{4}\right]_0^{1/3}
>    =2\pi\left(\frac1{18}-\frac{9}{4\cdot81}\right)
>    =2\pi\left(\frac1{18}-\frac1{36}\right)
>    =\frac{\pi}{18}.
>    \end{aligned}
>    $$
>    
> 4. **Geometrik kural ile doğrula.** Dairesel bir paraboloid başlığının hacmi çevreleyen silindirin yarısıdır: $\frac12\cdot\pi R^2 H=\frac12\cdot\pi(1/3)^2\cdot1=\frac{\pi}{18}$.
> 
> **Cevap:** Cismin hacmi $V=\dfrac{\pi}{18}$.

---

### S6. Paralelkenarda doğrusal dönüşüm ve Jakobiyen
_Başka üniversite sınav/arşiv sorusu · Lamar Calc III · Değişken Değiştirme, 8_  
[Lamar Calc III · Değişken Değiştirme Alıştırmaları](https://tutorial.math.lamar.edu/Problems/CalcIII/ChangeOfVariables.aspx)

Köşeleri $(2,0)$, $(5,3)$, $(6,7)$ ve $(3,4)$ olan $R$ paralelkenarı üzerinde $\displaystyle\iint_R(6x-3y)\,dA$ integralini $x=\frac13(v-u)$, $y=\frac13(4v-u)$ dönüşümüyle hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Ters dönüşümü bularak $uv$-dikdörtgenini çıkar.** $y-x=\frac13\bigl((4v-u)-(v-u)\bigr)=v$ ve $y-4x=\frac13\bigl((4v-u)-4(v-u)\bigr)=u$. Dört köşeyi $(u,v)=(y-4x,\ y-x)$ altında dönüştür:
>    
>    $$
>    (2,0)\mapsto(-8,-2),\quad (5,3)\mapsto(-17,-2),\quad (6,7)\mapsto(-17,1),\quad (3,4)\mapsto(-8,1).
>    $$
>    
>    Doğrusal dönüşüm doğruları doğrulara götürdüğünden yeni bölge $S=[-17,-8]\times[-2,1]$ dikdörtgenidir.
> 2. **Jakobiyen determinantının mutlak değerini hesapla.**
>    
>    $$
>    \frac{\partial(x,y)}{\partial(u,v)}
>    =\begin{vmatrix}x_u&x_v\\ y_u&y_v\end{vmatrix}
>    =\begin{vmatrix}-1/3&1/3\\ -1/3&4/3\end{vmatrix}
>    =-\frac49+\frac19=-\frac13
>    \implies \left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac13.
>    $$
>    
> 3. **İntegrandı $u,v$ cinsinden yaz ve integrali hesapla.**
>    
>    $$
>    6x-3y=2(v-u)-(4v-u)=-u-2v.
>    $$
>    
>    Böylece
>    
>    $$
>    \begin{aligned}
>    \iint_R(6x-3y)\,dA
>    &=\int_{-2}^1\int_{-17}^{-8}(-u-2v)\cdot\frac13\,du\,dv\\
>    &=\frac13\int_{-2}^1\left[-\frac{u^2}{2}-2uv\right]_{-17}^{-8}dv
>    =\frac13\int_{-2}^1\left(\frac{225}{2}-18v\right)dv\\
>    &=\int_{-2}^1\left(\frac{75}{2}-6v\right)dv
>    =\left[\frac{75}{2}v-3v^2\right]_{-2}^1
>    =\frac{69}{2}-(-87)=\frac{243}{2}.
>    \end{aligned}
>    $$
>    
> 4. **Ağırlık merkeziyle sonucu hızlıca doğrula.** $R$’nin kenar vektörleri $(3,3)$ ve $(1,4)$ olduğundan $\text{Alan}(R)=|3\cdot4-3\cdot1|=9$. Doğrusal bir fonksiyonun paralelkenar üzerindeki integrali, alan ile merkez $(4,7/2)$ değerinin çarpımıdır: $9\cdot\bigl(6\cdot4-3\cdot\tfrac72\bigr)=9\cdot\frac{27}{2}=\frac{243}{2}$.
> 
> **Cevap:** $\displaystyle\iint_R(6x-3y)\,dA=\frac{243}{2}.$

---

### S7. Hiperbol ve parabollerle sınırlı bölgenin Jakobiyenle alanı
_Başka üniversite sınav/arşiv sorusu · MIT 18.02 · 2007 Deneme 3A, 5_  
[MIT 18.02 · 2007 Deneme 3A](https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/resources/practice-exam-3a/) · [MIT 18.02 · 2007 Deneme 3A çözümleri](https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/resources/practice-exam-3a-solutions/)

Birinci bölgede ($x>0,\ y>0$) $y=x^2$, $y=x^2/5$, $xy=2$ ve $xy=4$ eğrileriyle sınırlanan $R$ bölgesi için $u=x^2/y$ ve $v=xy$ değişken dönüşümünü kullan.

a) $dx\,dy$ alan elemanını $u,v$ ve $du\,dv$ cinsinden ifade et.

b) $R$ bölgesinin alanını hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **$uv$-düzlemindeki yeni sınırları belirle.** $x,y>0$ için $y=x^2\iff u=1$ ve $y=x^2/5\iff u=5$. Ayrıca $xy=2\iff v=2$ ve $xy=4\iff v=4$. Böylece $R$, $S=[1,5]\times[2,4]$ dikdörtgenine dönüşür.
> 2. **a) Ters Jakobiyen determinantını hesapla.**
>    
>    $$
>    \frac{\partial(u,v)}{\partial(x,y)}
>    =\begin{vmatrix}u_x&u_y\\ v_x&v_y\end{vmatrix}
>    =\begin{vmatrix}\dfrac{2x}{y}&-\dfrac{x^2}{y^2}\\ y&x\end{vmatrix}
>    =\frac{2x^2}{y}-\left(-\frac{x^2}{y}\right)=\frac{3x^2}{y}=3u.
>    $$
>    
>    Birinci bölgede $u>0$ olduğundan $\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac{1}{3u}$ ve $dx\,dy=\frac{1}{3u}\,du\,dv$.
> 3. **b) Alan integralini $uv$-dikdörtgeni üzerinde hesapla.**
>    
>    $$
>    \text{Alan}(R)=\iint_R dx\,dy
>    =\int_2^4\int_1^5\frac{1}{3u}\,du\,dv
>    =\left(\int_2^4 dv\right)\left(\frac13\int_1^5\frac{du}{u}\right)
>    =2\cdot\frac13\bigl[\ln u\bigr]_1^5=\frac23\ln5.
>    $$
>    
> 4. **Doğrudan çözümle Jakobiyeni kontrol et.** $uv=x^3\implies x=u^{1/3}v^{1/3}$ ve $y=v/x=u^{-1/3}v^{2/3}$. Bu açık ifadeden $\frac{\partial(x,y)}{\partial(u,v)}=\frac29 u^{-1}-\bigl(-\frac19 u^{-1}\bigr)=\frac{1}{3u}$ çıkar ve önceki sonuçla tam örtüşür.
> 
> **Cevap:** a) $dx\,dy=\dfrac{1}{3u}\,du\,dv$. b) $\text{Alan}(R)=\dfrac23\ln5$.

## 🧩 Çözümlü örnekler (5)
### Ö1. Eksen dışı çemberde kutupsal iki katlı integral
x² + y² ≤ 4y diski üzerinde ∬_R y dA integralini hesapla.
$$
\int_0^\pi\int_0^{4\sin\theta}r^2\sin\theta\,dr\,d\theta=\frac{64}{3}\int_0^\pi\sin^4\theta\,d\theta=\frac{64}{3}\cdot\frac{3\pi}{8}=8\pi
$$

> [!example]- Çözüm
> 1. x² + y² = 4y ⇒ r² = 4r sin θ ⇒ r = 4 sin θ. Disk üst yarı düzlemde (y ≥ 0) olduğundan 0 ≤ θ ≤ π ve 0 ≤ r ≤ 4 sin θ alınır.
> 2. y = r sin θ ve dA = r dr dθ ile integrand r² sin θ olur.
> 3. İç r integrali: ∫[0, 4 sin θ] r² sin θ dr = [r³/3]₀^(4 sin θ) · sin θ = (64/3) sin⁴θ.
> 4. sin⁴θ = [(1 − cos 2θ)/2]² açılarak ∫[0,π] sin⁴θ dθ = 3π/8 bulunur; çarpım (64/3)·(3π/8) = 8π verir.
> 
> **Sonuç:** 8π

### Ö2. Doğrusal değişken dönüşümü
Köşeleri (0,0), (1,1), (2,0), (1,−1) olan R karesi üzerinde ∬_R (x−y)² cos(x+y) dA integralini hesapla.
$$
\iint_R(x-y)^2\cos(x+y)\,dA=\frac12\left(\int_0^2 u^2\,du\right)\left(\int_0^2\cos v\,dv\right)=\frac12\cdot\frac83\cdot\sin 2=\frac43\sin 2
$$

> [!example]- Çözüm
> 1. Dört kenar doğrusu x − y = 0, x − y = 2 ve x + y = 0, x + y = 2 olduğundan u = x − y, v = x + y seçilir.
> 2. Yeni bölge uv-düzleminde S = [0,2] × [0,2] karesidir.
> 3. Ters Jakobiyen ∂(u,v)/∂(x,y) = det([1,−1],[1,1]) = 1 − (−1) = 2 ⇒ |∂(x,y)/∂(u,v)| = 1/2.
> 4. Ayrılabilir dikdörtgen integrali: (1/2)(∫[0,2] u² du)(∫[0,2] cos v dv) = (1/2)·(8/3)·sin 2 = (4/3) sin 2.
> 
> **Sonuç:** (4/3) sin 2

### Ö3. Gauss tipi radyal integral
x² + y² ≤ 1 birim diski üzerinde ∬_R e^(x²+y²) dA değerini bul.
$$
\int_0^{2\pi}\int_0^1 e^{r^2}\,r\,dr\,d\theta=2\pi\left[\frac12 e^{r^2}\right]_0^1=\pi(e-1)
$$

> [!example]- Çözüm
> 1. Birim disk kutupsalda 0 ≤ r ≤ 1 ve 0 ≤ θ ≤ 2π sabit sınırlarını verir.
> 2. x² + y² = r² ve dA = r dr dθ yazınca integrand r e^(r²) olur.
> 3. u = r², du = 2r dr dönüşümüyle iç integral ∫[0,1] r e^(r²) dr = [(1/2)e^(r²)]₀¹ = (e − 1)/2 bulunur.
> 4. θ ∈ [0, 2π] çarpanı 2π ile çarpıldığında sonuç π(e − 1) çıkar.
> 
> **Sonuç:** π(e − 1)

### Ö4. Küreden eksen dışı silindirle kesilen cismin hacmi (Viviani) · _orta_
x² + y² + z² ≤ 4 küresi ile x² + y² ≤ 2x silindirinin kesişiminde kalan katı cismin hacmini kutupsal iki katlı integralle hesapla.
$$
\begin{aligned}
V&=4\int_0^{\pi/2}\int_0^{2\cos\theta}\sqrt{4-r^2}\,r\,dr\,d\theta=4\int_0^{\pi/2}\left[-\frac13(4-r^2)^{3/2}\right]_0^{2\cos\theta}d\theta \\
&=\frac{32}{3}\int_0^{\pi/2}\bigl(1-\sin^3\theta\bigr)\,d\theta=\frac{32}{3}\left(\frac{\pi}{2}-\frac23\right)=\frac{16\pi}{3}-\frac{64}{9}
\end{aligned}
$$

> [!example]- Çözüm
> 1. Taban diski x² + y² ≤ 2x kutupsalda r ≤ 2 cos θ (−π/2 ≤ θ ≤ π/2) verir; küre z = ±√(4 − r²) ile xy ve xz düzlemlerine göre simetrik olduğundan 4 · (I. bölge üst parça) şeklinde kur.
> 2. θ ∈ [0, π/2] aralığında sin θ ≥ 0 olduğundan iç integralde u = 4 − r² dönüşümüyle √(4 − 4 cos²θ) = 2 sin θ mutlak değer hatası olmadan dışarı çıkar.
> 3. İç integral (1/2) ∫[4 sin²θ, 4] √u du = (8/3)(1 − sin³θ) olarak hesaplanır.
> 4. Dış integralde ∫[0, π/2] sin³θ dθ = ∫[0, 1] (1 − w²) dw = 2/3 sonucunu yerleştirerek V = (32/3)(π/2 − 2/3) değerini tamamla.
> 
> **Sonuç:** 16π/3 − 64/9

### Ö5. Doğrusal olmayan dönüşümde ters Jakobiyen: u = y/x², v = xy · _zor_
I. bölgede y = x², y = 2x², xy = 1 ve xy = 3 eğrileriyle sınırlı R bölgesi üzerinde ∬_R (y² / x) dA integralini uygun değişken dönüşümüyle hesapla.
$$
\begin{aligned}
\frac{\partial(u,v)}{\partial(x,y)}&=\begin{vmatrix}-2y/x^3 & 1/x^2 \\ y & x\end{vmatrix}=-\frac{3y}{x^2}=-3u\ \Longrightarrow\ \left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac{1}{3u} \\
\iint_R \frac{y^2}{x}\,dA&=\int_1^3\int_1^2 (uv)\cdot\frac{1}{3u}\,du\,dv=\frac13\left(\int_1^2 1\,du\right)\left(\int_1^3 v\,dv\right)=\frac13\cdot 1\cdot 4=\frac43
\end{aligned}
$$

> [!example]- Çözüm
> 1. Sınır eğrilerini sabitlere dönüştürmek için u = y/x² ve v = xy seç; böylece yeni bölge S = [1, 2] × [1, 3] dikdörtgenine dönüşür.
> 2. x, y’yi doğrudan çözmeden ters Jakobiyeni hesapla: ∂(u,v)/∂(x,y) = (−2y/x³)(x) − (1/x²)(y) = −3y/x² = −3u.
> 3. Alan ölçeği |∂(x,y)/∂(u,v)| = 1 / |−3u| = 1/(3u) (u > 0) bulunur.
> 4. İntegrandı yeni değişkenlerle yaz: y²/x = (y/x²)(xy) = uv. Çarpım (uv)·(1/(3u)) = v/3 sadeleşir ve dikdörtgen integrali doğrudan 4/3 verir.
> 
> **Sonuç:** 4/3

## 📝 Test soruları (11)
### T1. x² + y² ≤ 4 diski üzerinde ∬_R e^(−(x²+y²)) dA kaçtır? · _orta_
A) π(1 − e⁻⁴)  
B) 2π(1 − e⁻⁴)  
C) π(1 − e⁻²)  
D) e⁻⁴

> [!success]- Cevap
> **A) π(1 − e⁻⁴)** — ∫[0,2π] ∫[0,2] e^(−r²) r dr dθ = 2π · [−½ e^(−r²)]₀² = π(1 − e⁻⁴).

### T2. x² + y² ≤ 2x diski kutupsal iki katlı integralde hangi θ aralığıyla taranır? · _kolay_
A) [0, 2π]  
B) [0, π]  
C) [−π/2, π/2]  
D) [0, π/2]

> [!success]- Cevap
> **C) [−π/2, π/2]** — r = 2 cos θ sağ yarı düzlemdedir ve cos θ yalnız [−π/2, π/2] aralığında pozitif kalarak çemberi bir kez tarar.

### T3. Gauss integralinde ∫[−∞,∞] e^(−x²) dx değeri aşağıdakilerden hangisidir? · _kolay_
A) π  
B) √π  
C) 2π  
D) √(2π)

> [!success]- Cevap
> **B) √π** — I² = ∬ e^(−(x²+y²)) dA = ∫[0,2π] ∫[0,∞) e^(−r²) r dr dθ = π olduğundan I = √π.

### T4. u = x + y, v = x − y seçilirse ∬_R f(x,y) dx dy dönüşümünde du dv önündeki |J| çarpanı kaç olur? · _orta_
A) 2  
B) 1  
C) 1/2  
D) 1/4

> [!success]- Cevap
> **C) 1/2** — ∂(u,v)/∂(x,y) = 1·(−1) − 1·1 = −2; tersinin mutlak değeri 1/2’dir.

### T5. x = 2r cos θ, y = 3r sin θ eliptik kutupsal dönüşümünün |J(r,θ)| çarpanı nedir? · _zor_
A) 6  
B) 6r  
C) r  
D) 5r

> [!success]- Cevap
> **B) 6r** — det([2cosθ, −2r sinθ], [3sinθ, 3r cosθ]) = 6r(cos²θ + sin²θ) = 6r.

### T6. 1 ≤ x² + y² ≤ 9 halkası üzerinde ∬_R (1 / √(x² + y²)) dA integralinin değeri kaçtır? · _kolay_
A) 2π  
B) 8π  
C) 2π ln 3  
D) 4π

> [!success]- Cevap
> **D) 4π** — Kutupsal koordinatlarda 1 ≤ r ≤ 3 ve 0 ≤ θ ≤ 2π. (1/r)·r dr dθ = dr dθ sadeleşmesiyle integral ∫[0,2π] ∫[1,3] 1 dr dθ = 2π·(3 − 1) = 4π bulunur.

### T7. D = {(x,y) : x² + y² ≤ 16, y ≥ 0} üst yarım diski üzerinde ∬_D (x² + y²) dA integralini veren kutupsal integral hangisidir? · _kolay_
A) ∫[0, π] ∫[0, 4] r² dr dθ  
B) ∫[0, π] ∫[0, 4] r³ dr dθ  
C) ∫[0, 2π] ∫[0, 4] r³ dr dθ  
D) ∫[0, π] ∫[0, 16] r³ dr dθ

> [!success]- Cevap
> **B) ∫[0, π] ∫[0, 4] r³ dr dθ** — Üst yarım diskte 0 ≤ θ ≤ π ve 0 ≤ r ≤ 4’tür. İntegrand x² + y² = r² ifadesi alan elemanı r dr dθ ile çarpıldığında r³ dr dθ elde edilir.

### T8. ∫[0, 1] ∫[0, √(1−x²)] (x² + y²)^(3/2) dy dx integralinin değeri kaçtır? · _orta_
A) π/10  
B) π/8  
C) π/5  
D) 2π/5

> [!success]- Cevap
> **A) π/10** — Bölge I. bölgedeki birim çeyrek disktir (0 ≤ θ ≤ π/2, 0 ≤ r ≤ 1). (r³)·r dr dθ = r⁴ dr dθ integre edildiğinde (π/2)·(1/5) = π/10 elde edilir.

### T9. x²/9 + y²/4 ≤ 1 elipsi üzerinde ∬_R 1 dA alanını bulmak için x = 3u, y = 2v dönüşümü yapıldığında |∂(x,y)/∂(u,v)| çarpanı ve alan kaç olur? · _orta_
A) |J| = 5 ve Alan = 5π  
B) |J| = 1/6 ve Alan = π/6  
C) |J| = 6 ve Alan = 6π  
D) |J| = 36 ve Alan = 36π

> [!success]- Cevap
> **C) |J| = 6 ve Alan = 6π** — ∂(x,y)/∂(u,v) = 3·2 − 0 = 6 olduğundan |J| = 6’dır. Yeni bölge u² + v² ≤ 1 birim diski (alanı π) olup elipsin alanı 6π bulunur.

### T10. I. bölgede (x > 0, y > 0) u = xy ve v = y/x dönüşümü için dx dy alan elemanındaki |∂(x,y)/∂(u,v)| Jakobiyen çarpanı u ve v cinsinden hangisidir? · _zor_
A) 2v  
B) 1/(2v)  
C) 1/(2u)  
D) 1/(2uv)

> [!success]- Cevap
> **B) 1/(2v)** — Ters Jakobiyen ∂(u,v)/∂(x,y) = uₓvᵧ − uᵧvₓ = y(1/x) − x(−y/x²) = 2y/x = 2v bulunur. Dolayısıyla |∂(x,y)/∂(u,v)| = 1/|2v| = 1/(2v) olur.

### T11. R = {(x,y) : x² + y² ≤ 2y, x ≥ 0} sağ yarım diski üzerinde ∬_R x dA integralinin değeri kaçtır? · _zor_
A) 4/3  
B) π/2  
C) 1/3  
D) 2/3

> [!success]- Cevap
> **D) 2/3** — Kutupsalda 0 ≤ θ ≤ π/2 ve 0 ≤ r ≤ 2 sin θ. ∫[0,π/2] ∫[0, 2 sin θ] r² cos θ dr dθ = (8/3) ∫[0,π/2] sin³θ cos θ dθ = (8/3)·(1/4) = 2/3 bulunur.
