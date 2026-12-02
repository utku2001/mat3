---
ders: MAT3
modul: "[[MAT3-07 İki katlı integraller ve Jakobiyen]]"
tags: [mat3, sorular]
---
# İki katlı integraller ve Jakobiyen · Sorular ve örnekler

> Modül: [[MAT3-07 İki katlı integraller ve Jakobiyen]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (6)
### S1. Fubini teoremiyle integrasyon sırasını tersine çevirme
_Sınav tahmini / benzer alıştırma · Sınav tahmini · 2. Vize ve Final (9–15. Haftalar) · TAHMİN 15_  
Bologna ders planı · 9. hafta · Bologna 9. hafta iki katlı integral başlığının klasik soru tipidir. Verilen sırada temel ilkel bulunamayan integralde bölgeyi çizip sınırları tersine çevirme becerisini ölçer.

Aşağıdaki yinelenen integrali integrasyon sırasını değiştirerek hesaplayın. 
$$
I=\int_0^1\int_{\sqrt y}^1 e^{x^3}\,dx\,dy
$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Verilen sınırları bölgeye çevir.** Dış sınırdan $0\le y\le1$, iç sınırdan $\sqrt y\le x\le1$ gelir. $x\ge\sqrt y\ge0$ olduğundan kare alınınca $y\le x^2$ eşitsizliği elde edilir.
> 2. **Bölgeyi çiz ve köşeleri kontrol et.** $R$ bölgesi $x=1$ dikey doğrusu, $y=0$ ekseni ve $y=x^2$ parabolü arasında kalır. Köşeler $(0,0)$, $(1,0)$ ve $(1,1)$’dir.
> 3. **Dikey taramayla (Tip I) yeni sınırları yaz.** $x$ soldan sağa $0\le x\le1$ aralığında değişir. Sabit bir $x$ için dikey ok altta $y=0$’dan girer, üstte $y=x^2$ parabolünden çıkar: 
>    $$
>    I=\int_0^1\int_0^{x^2} e^{x^3}\,dy\,dx.
>    $$
>    
> 4. **İç integrali hesapla.** $e^{x^3}$ ifadesi $y$’ye bağlı değildir; dolayısıyla iç integral yalnız uzunlukla çarpılır: 
>    $$
>    \int_0^{x^2}e^{x^3}\,dy=e^{x^3}\big[y\big]_0^{x^2}=x^2e^{x^3}.
>    $$
>    
> 5. **Değişken dönüşümüyle dış integrali bitir.** $u=x^3$ alınırsa $du=3x^2\,dx$ ve $x^2\,dx=\tfrac13\,du$ olur. $x=0\Rightarrow u=0$, $x=1\Rightarrow u=1$: 
>    $$
>    I=\frac13\int_0^1 e^u\,du=\frac13\big[e^u\big]_0^1=\frac{e-1}{3}.
>    $$
>    
> 6. **Kaba alt–üst sınırla doğrula.** Bölgenin alanı $A(R)=\int_0^1 x^2\,dx=1/3$ ve bölgede $1\le e^{x^3}\le e$ olduğundan $1/3\le I\le e/3\approx0{,}906$ olmalıdır. $(e-1)/3\approx0{,}573$ bu aralığın içindedir.
> 
> **Cevap:** 
> $$
> I=\frac{e-1}{3}.
> $$
> 

---

### S2. Tip I / Tip II bölge seçimi ve iki yüzey arası hacim
_Sınav tahmini / benzer alıştırma · Sınav tahmini · 2. Vize ve Final (9–15. Haftalar) · TAHMİN 16_  
Bologna ders planı · 9. hafta · Bologna 9. hafta genel bölgelerde iki katlı integral ve hacim uygulamasını birleştirir. Bölgeyi bölmeden tek integral veren tarama yönünü seçmeyi sınar.

Tabanı $x=y^2$ parabolü ve $x=y+2$ doğrusuyla sınırlı $D$ bölgesi olan, altta $z=x$ ve üstte $z=6-y$ düzlemleri arasında kalan cismin hacmini bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Kesişim noktalarını bul.** $y^2=y+2\Rightarrow y^2-y-2=0\Rightarrow (y-2)(y+1)=0$. Kesişim noktaları $(1,-1)$ ve $(4,2)$’dir. $y=0$ test noktasıyla $0=y^2\le y+2=2$ olduğundan parabol solda, doğru sağdadır.
> 2. **Tip II (yatay tarama) seçiminin nedenini gör.** Tip I seçilseydi $x=1$’de bölge ikiye bölünürdü. Yatay oklar tüm $-1\le y\le2$ boyunca hep $x=y^2$’den girer ve $x=y+2$’den çıkar: 
>    $$
>    D=\{(x,y):-1\le y\le2,\ y^2\le x\le y+2\}.
>    $$
>    
> 3. **Üst ve alt yüzey sırasını doğrula.** $D$ üzerinde $x\le y+2$ ve $y\le2$ olduğundan $x+y\le 2y+2\le6$, yani $6-y-x\ge0$ her noktada sağlanır. Dolayısıyla 
>    $$
>    V=\int_{-1}^2\int_{y^2}^{y+2}(6-y-x)\,dx\,dy.
>    $$
>    
> 4. **İç x integralini hesapla.** $y$ sabit tutularak 
>    $$
>    \int_{y^2}^{y+2}(6-y-x)\,dx=\left[(6-y)x-\frac{x^2}{2}\right]_{y^2}^{y+2}.
>    $$
>    Üst sınır $(6-y)(y+2)-\tfrac12(y+2)^2=-\tfrac32y^2+2y+10$, alt sınır $6y^2-y^3-\tfrac12y^4$. Fark alınınca 
>    $$
>    \frac12y^4+y^3-\frac{15}{2}y^2+2y+10.
>    $$
>    
> 5. **Dış y integralini tamamla.** 
>    $$
>    V=\left[\frac{y^5}{10}+\frac{y^4}{4}-\frac{5y^3}{2}+y^2+10y\right]_{-1}^2=\left(\frac{16}{5}+4-20+4+20\right)-\left(-\frac1{10}+\frac14+\frac52+1-10\right)=\frac{56}{5}-\left(-\frac{127}{20}\right)=\frac{351}{20}.
>    $$
>    
> 6. **Alan ve ortalama yükseklikle kontrol et.** Taban alanı $A(D)=\int_{-1}^2(y+2-y^2)\,dy=9/2$. Ortalama yükseklik $V/A=(351/20)/(9/2)=39/10=3{,}9$ olup yükseklik aralığı $[0,6]$ içindedir. İç integral ifadesinin $y=-1$ ve $y=2$’de sıfır vermesi de ara cebiri doğrular.
> 
> **Cevap:** 
> $$
> V=\frac{351}{20}.
> $$
> 

---

### S3. Sıra değişimiyle e^(y²) integralini açma
_Başka üniversite sınav/arşiv sorusu · Lamar Calc III · Örnek 2_  
[Lamar Calc III · Genel Bölgelerde İki Katlı İntegral](https://tutorial.math.lamar.edu/Classes/CalcIII/DIGeneralRegion.aspx)

İntegrasyon sırasını değiştirerek $\displaystyle\int_0^3\int_{x/3}^1 e^{y^2}\,dy\,dx$ iki katlı integralini hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Bölgeyi eşitsizliklerden çıkar.** Verilen sınırlar $0\le x\le3$ ve $x/3\le y\le1$. Bu bölge, $x=0$, $y=1$ ve $y=x/3$ doğrularının sınırladığı $(0,0)$, $(0,1)$, $(3,1)$ köşeli dik üçgendir.
> 2. **Sınırları $dx\,dy$ sırasına çevir.** Üçgende $y$ dikey olarak $0$’dan $1$’e gider. Sabit bir $y\in[0,1]$ için yatay dilim solda $x=0$’dan başlar, sağda $y=x/3\iff x=3y$ doğrusunda biter:
>    
>    $$
>    0\le y\le1,\qquad 0\le x\le3y.
>    $$
>    
> 3. **İç ve dış integralleri hesapla.** $e^{y^2}$ ifadesi $x$’e göre sabittir; iç integral yalnızca uzunluğu verir ve $y$ çarpanını oluşturur:
>    
>    $$
>    \begin{aligned}
>    \int_0^1\int_0^{3y}e^{y^2}\,dx\,dy
>    &=\int_0^1 3y\,e^{y^2}\,dy.
>    \end{aligned}
>    $$
>    
>    $u=y^2$ dönüşümüyle $du=2y\,dy\implies 3y\,dy=\frac32\,du$, sınırlar $u=0$’dan $u=1$’e gider:
>    
>    $$
>    \frac32\int_0^1 e^u\,du=\frac32\bigl[e^u\bigr]_0^1=\frac32(e-1).
>    $$
>    
> 4. **Büyüklüğü alan tahminiyle kontrol et.** Üçgenin alanı $\frac12\cdot3\cdot1=1{,}5$ ve bölgede $1\le e^{y^2}\le e$. İntegral $1{,}5$ ile $1{,}5e\approx4{,}08$ arasında olmalı; $\frac32(e-1)\approx2{,}58$ bu aralıktadır.
> 
> **Cevap:** $\displaystyle\int_0^3\int_{x/3}^1 e^{y^2}\,dy\,dx=\frac32(e-1).$

---

### S4. Üçgen bölgede e^(x/y) integralinin sıra değişimi
_Başka üniversite sınav/arşiv sorusu · UBC · §3.1, 6*_  
[UBC CLP-3 · §3.1 alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_doubleInt.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$\displaystyle\int_0^1\int_x^1 e^{x/y}\,dy\,dx$ integralini integrasyon sırasını değiştirerek hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Bölgeyi tanımla.** Verilen sınırlar $0\le x\le1$ ve $x\le y\le1$. Bu, $x=0$, $y=1$ ve $y=x$ doğrularıyla çevrili $(0,0)$, $(0,1)$, $(1,1)$ üçgenidir.
> 2. **Sınırları $dx\,dy$ sırasıyla yeniden yaz.** Üçgende $y$ dışta $0\le y\le1$ aralığında değişir; her sabit $y>0$ için $x$ solda $0$’dan sağda $y$’ye uzanır:
>    
>    $$
>    \int_0^1\int_x^1 e^{x/y}\,dy\,dx=\int_0^1\int_0^y e^{x/y}\,dx\,dy.
>    $$
>    
> 3. **Önce $x$’e göre integre et.** $y>0$ sabit tutulduğunda $\frac{\partial}{\partial x}(y\,e^{x/y})=e^{x/y}$ olduğundan
>    
>    $$
>    \int_0^y e^{x/y}\,dx=\Bigl[y\,e^{x/y}\Bigr]_{x=0}^{x=y}=y(e^1-e^0)=(e-1)y.
>    $$
>    
> 4. **Dış $y$-integralini tamamla ve kontrol et.**
>    
>    $$
>    \int_0^1 (e-1)y\,dy=(e-1)\left[\frac{y^2}{2}\right]_0^1=\frac{e-1}{2}.
>    $$
>    
>    Kontrol: üçgenin alanı $\frac12$ ve $1\le e^{x/y}\le e$ olduğundan sonuç $\frac12$ ile $\frac e2\approx1{,}36$ arasında olmalı; $\frac{e-1}{2}\approx0{,}86$ uygundur.
> 
> **Cevap:** $\displaystyle\int_0^1\int_x^1 e^{x/y}\,dy\,dx=\frac{e-1}{2}.$

---

### S5. Parabol ile doğru arasındaki bölge ve iki parçalı sıra değişimi
_Başka üniversite sınav/arşiv sorusu · UBC · §3.1, 8*_  
[UBC CLP-3 · §3.1 alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_doubleInt.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$\displaystyle\int_{-1}^3\int_{x^2}^{2x+3}x\,dy\,dx$ integralini hesapla, integrasyon bölgesini tarif et ve aynı integrali ters sıra ($dx\,dy$) ile iki parça hâlinde yaz.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Sınır eğrilerinin kesişimlerini bul.** $x^2=2x+3\iff(x-3)(x+1)=0$ olduğundan parabol ile doğru $(-1,1)$ ve $(3,9)$ noktalarında kesişir. $x\in[-1,3]$ aralığında doğru $y=2x+3$ daima parabol $y=x^2$’nin üzerindedir.
> 2. **Verilen $dy\,dx$ sırasında integrali hesapla.**
>    
>    $$
>    \begin{aligned}
>    \int_{-1}^3\int_{x^2}^{2x+3}x\,dy\,dx
>    &=\int_{-1}^3 x(2x+3-x^2)\,dx
>    =\int_{-1}^3(-x^3+2x^2+3x)\,dx\\
>    &=\left[-\frac{x^4}{4}+\frac{2x^3}{3}+\frac{3x^2}{2}\right]_{-1}^3
>    =\left(-\frac{81}{4}+18+\frac{27}{2}\right)-\left(-\frac14-\frac23+\frac32\right)\\
>    &=\frac{45}{4}-\frac{7}{12}=\frac{128}{12}=\frac{32}{3}.
>    \end{aligned}
>    $$
>    
> 3. **$dx\,dy$ ters sırasını iki parça olarak kur.** Bölgenin en alt noktası parabol tepesi $(0,0)$, en üst noktası $(3,9)$. $y=1$ seviyesinde sol sınır parabolün sol kolu $x=-\sqrt y$’den doğru $x=(y-3)/2$’ye geçer:
>    
>    $$
>    \int_0^1\int_{-\sqrt y}^{\sqrt y}x\,dx\,dy
>    +\int_1^9\int_{(y-3)/2}^{\sqrt y}x\,dx\,dy.
>    $$
>    
> 4. **Ters sırayla aynı sonucu doğrula.** İlk integralde $x$ tek fonksiyon ve aralık simetrik olduğundan değer $0$’dır. İkinci integral:
>    
>    $$
>    \frac12\int_1^9\left(y-\frac{(y-3)^2}{4}\right)dy
>    =\frac18\int_1^9(-y^2+10y-9)\,dy
>    =\frac18\left[-\frac{y^3}{3}+5y^2-9y\right]_1^9
>    =\frac18\left(81+\frac{13}{3}\right)=\frac{32}{3}.
>    $$
>    
> 
> **Cevap:** Değer $\dfrac{32}{3}$. Ters sıra: $\displaystyle\int_0^1\int_{-\sqrt y}^{\sqrt y}x\,dx\,dy+\int_1^9\int_{(y-3)/2}^{\sqrt y}x\,dx\,dy.$

---

### S6. Dik kesişen iki silindirin ortak hacmi (Steinmetz cismi)
_Başka üniversite sınav/arşiv sorusu · Lamar Calc III · Alıştırma 14_  
[Lamar Calc III · Genel Bölge Alıştırmaları](https://tutorial.math.lamar.edu/Problems/CalcIII/DIGeneralRegion.aspx)

$x^2+y^2=4$ ve $x^2+z^2=4$ silindirlerinin kesişimiyle sınırlanan cismin hacmini iki katlı integralle hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Simetriyle birinci oktanta indirge.** Her iki denklem tüm koordinat düzlemlerine göre simetriktir; dolayısıyla toplam hacim $V=8V_1$ olur ($V_1$, $x,y,z\ge0$ bölgesindeki hacim).
> 2. **Taban bölgesini ve tavan yüksekliğini belirle.** Birinci oktantta $x^2+y^2\le4$ koşulu $xy$-düzleminde $0\le x\le2,\ 0\le y\le\sqrt{4-x^2}$ çeyrek diskini verir. Bu taban üzerinde $x^2+z^2\le4$ koşulu $0\le z\le\sqrt{4-x^2}$ tavanını belirler.
> 3. **$dy\,dx$ sırasını seçerek karekökü yok et.**
>    
>    $$
>    \begin{aligned}
>    V_1&=\int_0^2\int_0^{\sqrt{4-x^2}}\sqrt{4-x^2}\,dy\,dx
>    =\int_0^2\sqrt{4-x^2}\cdot\sqrt{4-x^2}\,dx\\
>    &=\int_0^2(4-x^2)\,dx
>    =\left[4x-\frac{x^3}{3}\right]_0^2
>    =8-\frac83=\frac{16}{3}.
>    \end{aligned}
>    $$
>    
> 4. **Toplam hacmi bul ve bilinen formülle doğrula.** $V=8V_1=8\cdot\frac{16}{3}=\frac{128}{3}$. Yarıçapı $R$ olan iki dik silindirin kesişim hacmi $\frac{16}{3}R^3$ formülünü verir; $R=2$ için $\frac{16}{3}\cdot8=\frac{128}{3}$ tam uyumludur.
> 
> **Cevap:** Ortak cismin hacmi $V=\dfrac{128}{3}$.

## 🧩 Çözümlü örnekler (5)
### Ö1. Genel bölgede iki katlı integral
y = 0, y = 2x ve x = 2 ile sınırlı üçgen üzerinde ∬_R (x + y) dA değerini hesapla.
$$
\iint_R(x+y)\,dA=\int_0^2\int_0^{2x}(x+y)\,dy\,dx=\int_0^2 4x^2\,dx=\left[\frac{4x^3}{3}\right]_0^2=\frac{32}{3}
$$

> [!example]- Çözüm
> 1. Üç doğrunun kesişimleriyle köşe noktalarını belirle: (0,0), (2,0) ve (2,4).
> 2. Tip I (dikey) seç: 0 ≤ x ≤ 2 sabit aralığında her x için y alttan 0’dan üstten y = 2x doğrusuna gider.
> 3. İç y integralini x sabitken hesapla: ∫[0,2x] (x+y) dy = [xy + y²/2]₀^(2x) = 2x² + 2x² = 4x².
> 4. Dış x integralini [0,2] üzerinde bitir: ∫[0,2] 4x² dx = [4x³/3]₀² = 32/3.
> 
> **Sonuç:** 32/3

### Ö2. Sıra değiştirerek imkânsız integrali çöz
∫[0,1] ∫[y,1] sin(x²) dx dy integralini integrasyon sırasını değiştirerek hesapla.
$$
\int_0^1\int_y^1\sin(x^2)\,dx\,dy=\int_0^1\int_0^x\sin(x^2)\,dy\,dx=\int_0^1 x\sin(x^2)\,dx=\left[-\frac12\cos(x^2)\right]_0^1=\frac{1-\cos 1}{2}
$$

> [!example]- Çözüm
> 1. Verilen bölge 0 ≤ y ≤ 1 ve y ≤ x ≤ 1 üçgenidir; köşe noktaları (0,0), (1,0) ve (1,1) olur.
> 2. sin(x²) fonksiyonunun temel ilkel fonksiyonu olmadığından Tip II (dx dy) yerine Tip I (dy dx) sırasına geçilir.
> 3. Bölge çiziminden yeni sınırlar okunur: 0 ≤ x ≤ 1 ve her x için 0 ≤ y ≤ x.
> 4. İç y integralinden x çarpanı gelir: ∫[0,1] x sin(x²) dx; u = x², du = 2x dx dönüşümüyle (1 − cos 1)/2 elde edilir.
> 
> **Sonuç:** (1 − cos 1)/2

### Ö3. Doğrusal dönüşümde Jakobiyen
x = 3u + v, y = u − 2v dönüşümünün fonksiyonel determinantı J(u,v) ve alan ölçeği |J| kaçtır?
$$
J(u,v)=\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}3&1\\1&-2\end{vmatrix}=-7,\qquad dA=|J(u,v)|\,du\,dv=7\,du\,dv
$$

> [!example]- Çözüm
> 1. Kısmi türevleri sırayla yaz: x_u = 3, x_v = 1, y_u = 1, y_v = −2.
> 2. 2×2 Jakobiyen determinantını kur: J(u,v) = x_u y_v − x_v y_u = 3(−2) − 1·1 = −7.
> 3. Negatif işaret dönüşümün düzlem yönelimini ters çevirdiğini gösterir.
> 4. İki katlı integralde alan ölçekleme çarpanı mutlak değerle |J(u,v)| = 7 olarak kullanılır.
> 
> **Sonuç:** J(u,v) = −7, alan ölçeği |J| = 7

### Ö4. İki dik silindirin kesişim hacmi (Steinmetz cismi) · _orta_
x² + z² ≤ a² ve y² + z² ≤ a² (a > 0) dik dairesel silindirlerinin kesişim bölgesinin birinci sekizlideki (x ≥ 0, y ≥ 0, z ≥ 0) ve tam cisimdeki hacmini iki katlı integralle hesapla.
$$
\begin{aligned}
V_{\text{1. sekizli}}&=2\int_0^a\int_0^x\sqrt{a^2-x^2}\,dy\,dx=2\int_0^a x\sqrt{a^2-x^2}\,dx \\
&=2\left[-\frac13(a^2-x^2)^{3/2}\right]_0^a=\frac{2a^3}{3}\ \Longrightarrow\ V_{\text{tam}}=8\cdot\frac{2a^3}{3}=\frac{16a^3}{3}
\end{aligned}
$$

> [!example]- Çözüm
> 1. Birinci sekizlide taban [0, a] × [0, a] karesidir ve tavan yüksekliği z = min(√(a² − x²), √(a² − y²)) ile verilir.
> 2. Kareyi y = x köşegeni boyunca simetrik iki üçgene ayır: T₁ = {0 ≤ x ≤ a, 0 ≤ y ≤ x} üçgeninde y ≤ x olduğundan √(a² − x²) ≤ √(a² − y²) ve tavan z = √(a² − x²) olur.
> 3. T₁ üzerinde integrali hesapla: ∫[0, a] ∫[0, x] √(a² − x²) dy dx = ∫[0, a] x √(a² − x²) dx; u = a² − x² dönüşümüyle bu parça a³/3 verir.
> 4. T₂ üçgeni simetriden aynı a³/3 hacmine sahip olduğundan birinci sekizli hacmi 2a³/3, 8 sekizliden oluşan tam cismin hacmi 16a³/3 bulunur.
> 
> **Sonuç:** Birinci sekizlide 2a³/3, tam cismin hacmi 16a³/3

### Ö5. Sıra değiştirmeyle (y/x) e^(y/x) yinelenen integrali · _zor_
∫[0, 2] ∫[y, 2] (y / x) e^(y/x) dx dy integralini integrasyon sırasını değiştirerek hesapla.
$$
\begin{aligned}
\int_0^2\int_y^2\frac{y}{x}e^{y/x}\,dx\,dy&=\int_0^2\int_0^x\frac{y}{x}e^{y/x}\,dy\,dx\qquad\left(u=\frac{y}{x},\;dy=x\,du\right) \\
&=\int_0^2 x\left(\int_0^1 u e^u\,du\right)dx=\int_0^2 x\Bigl[ue^u-e^u\Bigr]_0^1 dx=\int_0^2 x\cdot 1\,dx=2
\end{aligned}
$$

> [!example]- Çözüm
> 1. Verilen eşitsizlikleri çiz: 0 ≤ y ≤ 2 ve y ≤ x ≤ 2. Bu bölge köşeleri (0, 0), (2, 0) ve (2, 2) olan dik üçgendir.
> 2. İntegrasyon sırasını dy dx yap: dış sınır 0 ≤ x ≤ 2, her sabit x için iç sınır 0 ≤ y ≤ x olur.
> 3. İç integralde u = y/x (y = xu, dy = x du, u ∈ [0, 1]) dönüşümünü uygula: ∫[0, x] (y/x) e^(y/x) dy = x ∫[0, 1] u e^u du.
> 4. Kısmi integrasyonla ∫[0, 1] u e^u du = [u e^u − e^u]₀¹ = 0 − (−1) = 1 çıkar; kalan dış integral ∫[0, 2] x dx = 2 olarak tamamlanır.
> 
> **Sonuç:** 2

## 📝 Test soruları (11)
### T1. R = [0,1] × [0,2] üzerinde ∬_R (3x² + y) dA kaçtır? · _kolay_
A) 2  
B) 4  
C) 5  
D) 6

> [!success]- Cevap
> **B) 4** — ∫[0,1] [3x²y + y²/2]₀² dx = ∫[0,1] (6x² + 2) dx = [2x³ + 2x]₀¹ = 4.

### T2. 0 ≤ x ≤ 1 ve x² ≤ y ≤ x bölgesinde integral sırası dx dy yapılırsa yeni sınırlar ne olur? · _orta_
A) 0 ≤ y ≤ 1, y ≤ x ≤ √y  
B) 0 ≤ y ≤ 1, √y ≤ x ≤ y  
C) 0 ≤ y ≤ 1, 0 ≤ x ≤ y²  
D) 0 ≤ y ≤ x, 0 ≤ x ≤ 1

> [!success]- Cevap
> **A) 0 ≤ y ≤ 1, y ≤ x ≤ √y** — y = x² ⇒ x = √y sağ sınır, y = x ⇒ x = y sol sınırdır; 0 < y < 1 için y < √y olduğundan y ≤ x ≤ √y yazılır.

### T3. ∫[0,1] ∫[x,1] e^(y²) dy dx integralinin değeri nedir? · _zor_
A) e − 1  
B) (e − 1)/2  
C) e/2  
D) 2e − 1

> [!success]- Cevap
> **B) (e − 1)/2** — Sıra değişince ∫[0,1] ∫[0,y] e^(y²) dx dy = ∫[0,1] y e^(y²) dy = [½e^(y²)]₀¹ = (e − 1)/2.

### T4. R bölgesinin alanı 5 ve ∬_R f(x,y) dA = 20 ise f’nin R üzerindeki ortalama değeri kaçtır? · _kolay_
A) 100  
B) 1/4  
C) 4  
D) 15

> [!success]- Cevap
> **C) 4** — Ortalama değer f_ort = (∬_R f dA) / Alan(R) = 20 / 5 = 4.

### T5. u = 2x + y, v = x − y dönüşümü için ∂(x,y)/∂(u,v) fonksiyonel determinantı kaçtır? · _zor_
A) −3  
B) 3  
C) −1/3  
D) 1/3

> [!success]- Cevap
> **C) −1/3** — ∂(u,v)/∂(x,y) = 2·(−1) − 1·1 = −3 olduğundan ters Jakobiyen ∂(x,y)/∂(u,v) = −1/3 bulunur.

### T6. R = [0, 2] × [0, π/2] dikdörtgeni üzerinde ∬_R x cos y dA integralinin değeri kaçtır? · _kolay_
A) 2  
B) 4  
C) π  
D) 0

> [!success]- Cevap
> **A) 2** — Bölge dikdörtgen ve integrand ayrılabilir olduğundan (∫[0,2] x dx)(∫[0,π/2] cos y dy) = [x²/2]₀² · [sin y]₀^(π/2) = 2 · 1 = 2 bulunur.

### T7. D bölgesi 0 ≤ x ≤ 3 ve 0 ≤ y ≤ 2x eşitsizlikleriyle tanımlı bir üçgendir. ∬_D 1 dA değeri kaçtır? · _kolay_
A) 6  
B) 18  
C) 9  
D) 9/2

> [!success]- Cevap
> **C) 9** — ∬_D 1 dA doğrudan D üçgeninin alanıdır: ∫[0,3] ∫[0,2x] 1 dy dx = ∫[0,3] 2x dx = [x²]₀³ = 9.

### T8. ∫[0, 1] ∫[√y, 1] √(x³ + 1) dx dy integralinin sırası dy dx olarak değiştirilip hesaplandığında değeri kaç olur? · _orta_
A) (2/3)(2√2 − 1)  
B) (1/3)(2√2 − 1)  
C) (2/9)(√2 − 1)  
D) (2/9)(2√2 − 1)

> [!success]- Cevap
> **D) (2/9)(2√2 − 1)** — 0 ≤ y ≤ 1, √y ≤ x ≤ 1 bölgesi dy dx sırasında 0 ≤ x ≤ 1, 0 ≤ y ≤ x² olur. ∫[0,1] x²√(x³+1) dx integralinde u = x³+1 ile (1/3)·(2/3)[u^(3/2)]₁² = (2/9)(2√2 − 1) bulunur.

### T9. z = 12 − 3x − 4y düzleminin birinci sekizlide (x ≥ 0, y ≥ 0, z ≥ 0) sınırladığı dörtyüzlünün hacmi kaçtır? · _orta_
A) 12  
B) 24  
C) 36  
D) 48

> [!success]- Cevap
> **B) 24** — Düzlem eksenleri x = 4, y = 3 ve z = 12 noktalarında keser. Taban üçgeni üzerinde ∬_R (12 − 3x − 4y) dA = (1/6)·4·3·12 = 24 birim³ bulunur.

### T10. I = ∫[0, 1] ∫[0, y] f(x,y) dx dy + ∫[1, 2] ∫[0, 2−y] f(x,y) dx dy toplamı, integrasyon sırası dy dx yapıldığında tek bir yinelenen integral olarak hangisine eşittir? · _zor_
A) ∫[0, 2] ∫[x, 2−x] f(x,y) dy dx  
B) ∫[0, 1] ∫[0, 2−x] f(x,y) dy dx  
C) ∫[0, 1] ∫[x, 2−x] f(x,y) dy dx  
D) ∫[0, 1] ∫[2−x, x] f(x,y) dy dx

> [!success]- Cevap
> **C) ∫[0, 1] ∫[x, 2−x] f(x,y) dy dx** — İki parça birleştiğinde köşeleri (0,0), (1,1) ve (0,2) olan üçgeni verir. Dikey taramada 0 ≤ x ≤ 1 sabit aralığı için y altta y = x doğrusundan üstte y = 2 − x doğrusuna çıkar.

### T11. x = u² − v² ve y = 2uv dönüşümünün Jakobiyen determinantı J(u,v) = ∂(x,y)/∂(u,v) aşağıdakilerden hangisidir? · _zor_
A) 4(u² + v²)  
B) 4(u² − v²)  
C) 2(u² + v²)  
D) 4uv

> [!success]- Cevap
> **A) 4(u² + v²)** — x_u = 2u, x_v = −2v, y_u = 2v ve y_v = 2u olduğundan J(u,v) = (2u)(2u) − (−2v)(2v) = 4u² + 4v² = 4(u² + v²) elde edilir.
