---
ders: MAT3
modul: "[[MAT3-05 Gradyan ve teğet düzlem]]"
tags: [mat3, sorular]
---
# Gradyan ve teğet düzlem · Sorular ve örnekler

> Modül: [[MAT3-05 Gradyan ve teğet düzlem]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (11)
### S1. Logaritmik yüzeye teğet düzlem ve normal doğru
_⭐ Hocanın defter sorusu (öncelikli) · 6_

$z=f(x,y)=\ln(x^2+y^2)$ yüzeyinde $(x,y)=(1,-2)$ noktasına karşılık gelen teğet düzlemi ve normal doğruyu bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Yüzey üzerindeki noktanın yüksekliğini bul.** $x=1$ ve $y=-2$ için $x^2+y^2=1^2+(-2)^2=5$. Dolayısıyla $z_0=\ln5$ ve hem teğet düzlem hem normal doğru $P=(1,-2,\ln5)$’ten geçer.
> 2. **Eğimleri zincir kuralıyla hesapla.** $\ln u$’nun türevi $1/u$. $u=x^2+y^2$ ifadesini $x$’e göre türetirken $y$ sabit, $y$’ye göre türetirken $x$ sabittir.
>    
>    $$
>    \begin{aligned}
>    f_x(x,y)&=\frac{1}{x^2+y^2}\cdot2x, & f_x(1,-2)&=\frac25,\\
>    f_y(x,y)&=\frac{1}{x^2+y^2}\cdot2y, & f_y(1,-2)&=-\frac45.
>    \end{aligned}
>    $$
>    
> 3. **Teğet düzlemi kur.** $z=f(x,y)$ grafiğinin teğet düzleminde $x$ ve $y$ yönlerindeki değişimler, o noktadaki kısmi türevlerle çarpılır. Burada $y-y_0=y-(-2)=y+2$.
>    
>    $$
>    \begin{aligned}
>    z-z_0&=f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0),\\
>    z-\ln5&=\frac25(x-1)-\frac45(y+2).
>    \end{aligned}
>    $$
>    
> 4. **Normal doğrultusunu düzlemden oku.** Teğet düzlem denklemini düzenleyince $2(x-1)-4(y+2)-5(z-\ln5)=0$ olur. $x,y,z$ katsayıları düzleme dik $(2,-4,-5)$ vektörünü verir. Aynı doğrultu $F(x,y,z)=f(x,y)-z$ için $\nabla F(P)=(2/5,-4/5,-1)$ vektörünü 5 ile çarparak da bulunur.
> 5. **Normal doğruyu yaz ve kontrol et.** Başlangıç noktası $P$’ye normal vektörün $t$ katını ekle. Bileşenler $x=1+2t,\ y=-2-4t,\ z=\ln5-5t$ olur. $t=0$ noktayı geri verir. Teğet düzlem denkleminin sol tarafına bu koordinatlar yazıldığında $45t$ elde edilir. Dolayısıyla doğru düzlemi yalnızca $t=0$’da keser ve yönü düzlemin normalidir.
> 
> **Cevap:** Teğet düzlem $z=\ln5+\frac25(x-1)-\frac45(y+2)$. Normal doğru 
> $$
> (x,y,z)=(1,-2,\ln5)+t(2,-4,-5),\qquad t\in\mathbb R.
> $$
> 

---

### S2. Teğet düzlem, normal doğru ve yaklaşık değer
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Öncelikli soru tipleri · TAHMİN 06_  
Defter · 6. soru · Defterde doğrudan örneği var. Teğet düzlemin lineer yaklaşım olarak kullanılması doğal bir ek alt sorudur.

$z=\ln(2x^2+y^2)$ yüzeyinin $(x,y)=(1,1)$ üzerindeki teğet düzlemini ve normal doğrusunu bulun. Lineerleştirmeyle $f(1.03,0.97)$ değerini yaklaşık hesaplayın.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Yüzey noktasını tamamla.** İç ifade $2+1=3>0$, dolayısıyla $P=(1,1,\ln3)$. Logaritma yakın çevrede düzgün olduğundan teğet düzlem kullanılabilir.
> 2. **Kısmi türevleri bul.** $f_x=4x/(2x^2+y^2),\ f_y=2y/(2x^2+y^2)$. P üzerinde değerler $4/3$ ve $2/3$.
> 3. **Teğet düzlemi yaz.** 
>    $$
>    z-\ln3=\frac43(x-1)+\frac23(y-1).
>    $$
>    Her iki yatay fark sıfırken yüzey yüksekliği geri gelir.
> 4. **Normal doğruyu kur.** Kesirleri temizleyerek normal $(4,2,-3)$ seçilir. 
>    $$
>    (x,y,z)=(1,1,\ln3)+t(4,2,-3).
>    $$
>    Bu vektör düzlemin $4(x-1)+2(y-1)-3(z-\ln3)=0$ biçimindeki katsayılarıdır.
> 5. **Küçük değişimleri yerine koy.** $\Delta x=0.03,\Delta y=-0.03$. 
>    $$
>    f(1.03,0.97)\approx\ln3+\frac43(0.03)+\frac23(-0.03)=\ln3+0.02.
>    $$
>    
> 6. **Yaklaşımı kontrol et.** Gerçek logaritma içi $2(1.03)^2+(0.97)^2=3.0627$. Dolayısıyla gerçek değer $\ln(3.0627)$, yaklaşım ise yaklaşık 1.11861. Bunların eşit olması gerekmez; ilk derece yaklaşım küçük ikinci derece katkıları ihmal eder.
> 
> **Cevap:** $z=\ln3+\frac43(x-1)+\frac23(y-1)$; normal $(1,1,\ln3)+t(4,2,-3)$; yaklaşık değer $\ln3+0.02$.

---

### S3. Yönlü türev, en hızlı artış ve değişmeyen yön
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Kapsamı tamamlayan soru tipleri · TAHMİN 12_  
Kayıtlı ders planı · 5. hafta · Kayıtlı ders planını tamamlayan örnek. Gradyanı bulma, yönü birimleştirme ve geometrik yorum tek soruda birleşebilir.

$f(x,y)=x^2y+3y^2$, $P=(1,-1)$, $Q=(4,3)$. P’den Q’ya yönlü türevi, en hızlı artış yönünü ve türevin sıfır olduğu bir birim yönü bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Gradyanı hesapla.** $f_x=2xy,\ f_y=x^2+6y$. P’de $\nabla f=(-2,-5)$.
> 2. **Yönü birimleştir.** $Q-P=(3,4)$, uzunluğu 5. Bu yüzden $u=(3/5,4/5)$. Ham $(3,4)$ vektörünü kullanmak sonucu 5 kat büyütür.
> 3. **İç çarpımı al.** 
>    $$
>    D_uf(P)=(-2)\frac35+(-5)\frac45=-\frac{26}5.
>    $$
>    Sonucun negatif olması Q’ya doğru küçük harekette f’nin azaldığını gösterir.
> 4. **En hızlı artış yönünü bul.** $\|\nabla f\|=\sqrt{29}$. Birim artış yönü $(-2,-5)/\sqrt{29}$, en büyük yönlü türev $\sqrt{29}$.
> 5. **Değişmeyen yönü kontrol et.** $(5,-2)$ ile gradyanın iç çarpımı $-10+10=0$. Uzunluk $\sqrt{29}$ olduğundan $v=(5,-2)/\sqrt{29}$ geçerli birim yöndür; $-v$ de aynı sıfır türevi verir.
> 
> **Cevap:** $D_uf=-26/5$. En hızlı yön $(-2,-5)/\sqrt{29}$, en büyük türev $\sqrt{29}$. Sıfır türev yönlerinden biri $(5,-2)/\sqrt{29}$.

---

### S4. Eliptik logaritmik yüzey
_Sınav tahmini / benzer alıştırma · Teğet düzlem ve normal doğru · AI 13_  
Defter · 6 — Logaritmik yüzeye teğet düzlem ve normal doğru

$z=\ln(x^2+2y^2)$ yüzeyinin $(x,y)=(2,-1)$ noktasına karşılık gelen teğet düzlemini ve normal doğrusunu bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Yüzey noktasını ve tanımlılığı bul.** $2^2+2(-1)^2=6>0$, yani logaritma burada ve yakınında tanımlıdır. Yükseklik $z_0=\ln6$, nokta $P=(2,-1,\ln6)$.
> 2. **Zincir kuralını iki değişkene uygula.** İç fonksiyon $u=x^2+2y^2$ için $u_x=2x$, $u_y=4y$. Dolayısıyla 
>    $$
>    f_x=\frac{2x}{x^2+2y^2},\qquad f_y=\frac{4y}{x^2+2y^2}.
>    $$
>    y türevindeki 4, $2y^2$’nin türevidir.
> 3. **Noktadaki eğimleri hesapla.** $f_x(2,-1)=4/6=2/3$, $f_y(2,-1)=-4/6=-2/3$. Teğet düzlem 
>    $$
>    z-\ln6=\frac23(x-2)-\frac23(y+1).
>    $$
>    y farkı $y-(-1)=y+1$ olduğundan işarete dikkat et.
> 4. **Normal vektörü düzlemden çıkar.** Denklemi 3 ile çarpıp tek tarafa taşı. 
>    $$
>    2(x-2)-2(y+1)-3(z-\ln6)=0.
>    $$
>    Katsayılar $\mathbf n=(2,-2,-3)$ normalini verir. Bu, $(2/3,-2/3,-1)$ vektörünün 3 katıdır.
> 5. **Normal doğruyu parametreleştir.** P’ye normalin t katını ekle. 
>    $$
>    (x,y,z)=(2,-1,\ln6)+t(2,-2,-3),\quad t\in\mathbb R.
>    $$
>    Bileşenler $x=2+2t,\ y=-1-2t,\ z=\ln6-3t$.
> 6. **Nokta ve diklik kontrolü yap.** $t=0$ P’yi verir ve P teğet düzlem denkleminde sıfır farklar oluşturur. Teğet yönler $(1,0,2/3)$ ve $(0,1,-2/3)$ seçilebilir. Normalle iç çarpımları $2-2=0$ ve $-2+2=0$. Böylece normal doğru iki bağımsız teğet yöne de diktir.
> 
> **Cevap:** Teğet düzlem 
> $$
> z=\ln6+\frac23(x-2)-\frac23(y+1).
> $$
> Normal doğru 
> $$
> (x,y,z)=(2,-1,\ln6)+t(2,-2,-3),\quad t\in\mathbb R.
> $$
> 

---

### S5. Sabit eklenmiş logaritmik yüzey
_Sınav tahmini / benzer alıştırma · Teğet düzlem ve normal doğru · AI 14_  
Defter · 6 — Logaritmik yüzeye teğet düzlem ve normal doğru

$z=\ln(3x^2+y^2+1)$ yüzeyinin $(x,y)=(-1,2)$ noktasındaki teğet düzlemini ve normal doğrusunu bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Üç boyutlu noktayı tamamla.** İç ifade $3(-1)^2+2^2+1=3+4+1=8$. Böylece $z_0=\ln8$ ve $P=(-1,2,\ln8)$.
> 2. **Kısmi türevleri zincir kuralıyla bul.** 
>    $$
>    f_x(x,y)=\frac{6x}{3x^2+y^2+1},\qquad f_y(x,y)=\frac{2y}{3x^2+y^2+1}.
>    $$
>    Sabit 1’in türevi sıfırdır, ancak logaritmanın türevinden gelen paydada 1 durur.
> 3. **Noktada yerine koy.** $f_x(-1,2)=-6/8=-3/4$, $f_y(-1,2)=4/8=1/2$. Dolayısıyla 
>    $$
>    z-\ln8=-\frac34(x+1)+\frac12(y-2).
>    $$
>    x farkı $x-(-1)=x+1$ olur.
> 4. **Normal yönünü bul.** Denklemin iki tarafını 4 ile çarpıp düzenleyince 
>    $$
>    -3(x+1)+2(y-2)-4(z-\ln8)=0.
>    $$
>    Buradan $\mathbf n=(-3,2,-4)$ elde edilir. Pozitif katı veya negatif katı da aynı normal doğruyu verir.
> 5. **Normal doğruyu yaz.** 
>    $$
>    (x,y,z)=(-1,2,\ln8)+t(-3,2,-4),\quad t\in\mathbb R.
>    $$
>    Ayrı denklemler $x=-1-3t,\ y=2+2t,\ z=\ln8-4t$.
> 6. **Sonucu iki yolla kontrol et.** P teğet düzlemi sağlar ve $t=0$ normal doğruda P’yi verir. Teğet yönler $(1,0,-3/4)$ ve $(0,1,1/2)$ ile normalin iç çarpımları sırasıyla $-3+3=0$, $2-2=0$. Ayrıca normal doğruyu düzlemin sol tarafına yazınca $9t+4t+16t=29t$ çıkar; doğru düzlemi yalnız P’de keser.
> 
> **Cevap:** Teğet düzlem 
> $$
> z=\ln8-\frac34(x+1)+\frac12(y-2).
> $$
> Normal doğru 
> $$
> (x,y,z)=(-1,2,\ln8)+t(-3,2,-4),\quad t\in\mathbb R.
> $$
> 

---

### S6. Rasyonel yüzeye teğet düzlem ve normal doğru
_Başka üniversite sınav/arşiv sorusu · UBC · §2.5, 10_  
[UBC CLP-3 · §2.5 alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_tangent_planes.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$z=f(x,y)=2y/(x^2+y^2)$ yüzeyi için $(x,y)=(-1,2)$ noktasına karşılık gelen teğet düzlemi ve normal doğruyu bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Yüzey üzerindeki üç boyutlu noktayı bul.** Pay $2y=4$, payda $x^2+y^2=5$. Dolayısıyla $P=(-1,2,4/5)$.
> 2. **Bölüm kuralını her değişken için uygula.** $x$’e göre türevde pay sabittir. $y$’ye göre türevde payın türevi 2, paydanın türevi $2y$.
>    
>    $$
>    \begin{aligned}
>    f_x&=\frac{-4xy}{(x^2+y^2)^2}, & f_x(-1,2)&=\frac8{25},\\
>    f_y&=\frac{2(x^2+y^2)-4y^2}{(x^2+y^2)^2}, & f_y(-1,2)&=-\frac6{25}.
>    \end{aligned}
>    $$
>    
> 3. **Teğet düzlemi kur.** Noktadan olan yatay değişimler $x+1,\ y-2$. Bunları ilgili eğimle çarpıp topla.
>    
>    $$
>    z-\frac45=\frac8{25}(x+1)-\frac6{25}(y-2).
>    $$
>    
>    25 ile çarpıp düzenleyince $8x-6y-25z=-40$ elde edilir.
> 4. **Normal doğruyu yaz ve yönü kontrol et.** Düzlem katsayılarından normal $\mathbf n=(8,-6,-25)$. Normal doğru $P+t\mathbf n$. $t=0$ nokta $P$’yi verir. Doğrunun yönü, teğet düzlemdeki $(1,0,8/25)$ ve $(0,1,-6/25)$ yönlerinin ikisine de diktir.
> 
> **Cevap:** Teğet düzlem $8x-6y-25z=-40$. Normal doğru $(x,y,z)=(-1,2,4/5)+t(8,-6,-25)$.

---

### S7. İki yüzeyin ortak teğet düzlemi
_Başka üniversite sınav/arşiv sorusu · Bilkent · 1. vize, 3_  
[Bilkent MATH116 · 2009 yazı 1. vize ve çözümleri](https://sertoz.bilkent.edu.tr/courses/math116/2009summer/mid1-sol.pdf)

$3x^2+2y^2+z^2=4$ elipsoidi ile $x^2+y^2+z^2-5x+3z+6=0$ küresinin $P=(1,0,-1)$ noktasında aynı teğet düzleme sahip olduğunu göster ve düzlemi bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Noktanın iki yüzeyde de olduğunu kontrol et.** Elipsoid için $3(1)^2+2(0)^2+(-1)^2=4$. Küre için $1+0+1-5-3+6=0$.
> 2. **Seviye fonksiyonlarını türet.** $F=3x^2+2y^2+z^2$ ve $G=x^2+y^2+z^2-5x+3z+6$. Gradyanlar $(6x,4y,2z)$ ve $(2x-5,2y,2z+3)$. $P$’de $\nabla F=(6,0,-2)$ ve $\nabla G=(-3,0,1)$.
> 3. **İki normali karşılaştır.** $\nabla F(P)=-2\nabla G(P)$. Sıfırdan farklı bu vektörler aynı normal doğrultusunda ve iki düzlem aynı $P$’den geçiyor. Bu yüzden nokta-normal formu iki yüzey için de aynı düzlemi verir.
> 4. **Nokta-normal denklemini aç.** $(3,0,-1)$ normalini seç. $P$’ye göre $3(x-1)-(z+1)=0$, yani $3x-z=4$. $P$ için $3(1)-(-1)=4$ doğrulanır.
> 
> **Cevap:** Ortak teğet düzlem $3x-z=4$.

---

### S8. Yönlü türevle küçük değişimi tahmin etme
_Başka üniversite sınav/arşiv sorusu · MIT · Deneme finali, 5_  
[MIT 18.02SC · Deneme finali](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/904c6ca3318bd35307bb65ba3dd0f50e_MIT18_02SC_pracfinal.pdf) · [MIT 18.02SC · Çözümler](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/a0d43da5e56f31dd1e41e874fe5415d2_MIT18_02SC_pracfinalsol.pdf)

$\omega=x^2y-xy^3$ için $(2,1)$’de $(3,4)$ yönündeki türevi hesapla. Bu yönde $0{,}01$ birim ilerlenirse $\omega$’nın değişimini bir anlamlı basamağa yuvarla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Gradyanı başlangıç noktasında hesapla.** $\omega_x=2xy-y^3,\ \omega_y=x^2-3xy^2$. $(2,1)$’de $\nabla\omega=(4-1,4-6)=(3,-2)$.
> 2. **Yönü birim uzunluğa getir.** $\|(3,4)\|=5$. Dolayısıyla $\mathbf u=(3/5,4/5)$. Böylece iç çarpım, gidilen bir birim uzunluk başına değişimi verir.
> 3. **Yönlü türevi al.** $\nabla\omega\cdot\mathbf u=3(3/5)-2(4/5)=(9-8)/5=1/5$. İlk bileşenden gelen artış ikinci bileşenden gelen azalıştan biraz daha büyük.
> 4. **Türevi mesafeyle çarp.** $\Delta\omega\approx D_{\mathbf u}\omega\cdot0{,}01=0{,}002$. Kontrol için yeni nokta $(2{,}006,1{,}008)$. Tam farkı hesaplayınca yaklaşık $0{,}001698$ bulunur ve bir anlamlı basamakta $0{,}002$’ye yuvarlanır.
> 
> **Cevap:** Yönlü türev $1/5$. Yaklaşık değişim $+0{,}002$.

---

### S9. Uzaklığı lineerleştirmeyle tahmin etme
_Başka üniversite sınav/arşiv sorusu · TOBB ETÜ · Türev ve gradyan, 2_  
[TOBB ETÜ MAT102 · Türev, gradyan ve uygulamaları](https://matservis.etu.edu.tr/mat102/calismasorular/turevGradUygulamalari.pdf)

$f(x,y)=\sqrt{x^2+y^2}$ fonksiyonunu $(3,4)$ noktasında lineerleştir. Sonucu $\sqrt{(2{,}98)^2+(4{,}03)^2}$ ifadesini yaklaşık hesaplamak için kullan.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Başlangıç noktasını kullan.** $(3,4)$, hedef nokta $(2{,}98,4{,}03)$’e yakındır ve $f(3,4)=\sqrt{9+16}=5$ tam olarak hesaplanır.
> 2. **Kısmi türevleri zincir kuralıyla bul.** $f_x=x/\sqrt{x^2+y^2}$ ve $f_y=y/\sqrt{x^2+y^2}$. Başlangıç noktasında eğimler sırasıyla $3/5$ ve $4/5$. Dolayısıyla
>    
>    $$
>    L(x,y)=5+\frac35(x-3)+\frac45(y-4).
>    $$
>    
> 3. **İki değişimin katkısını ayrı hesapla.** $\Delta x=-0{,}02$ ve $\Delta y=+0{,}03$. Birinci katkı $-0{,}012$, ikinci katkı $+0{,}024$. Toplam değişim $+0{,}012$, yaklaşık değer $5{,}012$.
> 4. **Yaklaşımı tam değerle karşılaştır.** Karekök içi $(2{,}98)^2+(4{,}03)^2=25{,}1213$. Karekök yaklaşık $5{,}012115$. Doğrusal yaklaşımın mutlak hatası yaklaşık $0{,}000115$.
> 
> **Cevap:** $L(x,y)=5+\frac35(x-3)+\frac45(y-4)$. Yaklaşık uzaklık $5{,}012$.

---

### S10. Üç yönlü türevden gradyanı bulma
_Başka üniversite sınav/arşiv sorusu · UBC · §2.7, 18_  
[UBC CLP-3 · Yönlü türev alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_directional_derivatives.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$P$ noktasında $(1,0,0)$, $(1,1,0)$ ve $(1,1,1)$ yönlerindeki türevler sırasıyla $2,-\sqrt2,-5/\sqrt3$. En hızlı artışın yönünü ve artış hızını bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Yön vektörlerini birim uzunluğa getir.** Yönlü türev $\nabla f(P)\cdot\mathbf u$ ile bulunur ve $\mathbf u$ birim vektördür. Üç yönün normları sırasıyla $1,\sqrt2,\sqrt3$. $\nabla f(P)=(a,b,c)$ yaz.
> 2. **Verileri doğrusal denklemlere çevir.**
>    
>    $$
>    a=2,\qquad
>    \frac{a+b}{\sqrt2}=-\sqrt2,\qquad
>    \frac{a+b+c}{\sqrt3}=-\frac5{\sqrt3}.
>    $$
>    
>    İkinci denklemden $a+b=-2$, üçüncüden $a+b+c=-5$. Sırasıyla $b=-4$ ve $c=-3$.
> 3. **En hızlı yönü ve hızı ayır.** Gradyanın normu $\sqrt{2^2+(-4)^2+(-3)^2}=\sqrt{29}$. Birim yön $(2,-4,-3)/\sqrt{29}$. Cauchy–Schwarz eşitsizliğine göre birim yönle iç çarpım en çok $\sqrt{29}$ olur ve bu yön o değeri verir.
> 4. **Verilen türevleri geri hesapla.** İkinci yöndeki iç çarpım $(2-4)/\sqrt2=-\sqrt2$. Üçüncüde $(2-4-3)/\sqrt3=-5/\sqrt3$. Birinci yön doğrudan $a=2$’yi verir.
> 
> **Cevap:** Gradyan $(2,-4,-3)$, en hızlı artışın birim yönü $(2,-4,-3)/\sqrt{29}$, artış hızı $\sqrt{29}$.

---

### S11. İki fonksiyonun gradyanıyla lineer yaklaşım, yönlü türev ve ortak sabit yön
_Başka üniversite sınav/arşiv sorusu · UBC · §2.7, 31*_  
[UBC CLP-3 · §2.7 alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_directional_derivatives.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$F(x,y,z)=z^3+xy^2+xz$ ve $G(x,y,z)=3x-y+4z$ fonksiyonları ile $P=(0,1,2)$ noktası verilsin.

a) $P$ noktasında doğrusal yaklaşımla $(0{,}1,\ 0{,}9,\ 1{,}8)$ noktasına giderken $\Delta F$ değişimini yaklaşık hesapla.

b) $P$’den başlayarak $G$’nin en hızlı arttığı yönde ilerlersek $F$ artar mı azalır mı? Bu yöndeki $D_{\mathbf u}F(P)$ türevini bul.

c) $P$’de hem $F$’nin hem $G$’nin anlık değişim hızının sıfır olduğu sıfırdan farklı bir yön vektörü bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **İki fonksiyonun gradyanlarını $P=(0,1,2)$’de hesapla.**
>    
>    $$
>    \nabla F(x,y,z)=(y^2+z,\ 2xy,\ 3z^2+x)\implies\nabla F(0,1,2)=(3,0,12),
>    $$
>    
>    
>    $$
>    \nabla G(x,y,z)=(3,-1,4)\implies\nabla G(0,1,2)=(3,-1,4).
>    $$
>    
>    Ayrıca $F(0,1,2)=2^3+0+0=8$.
> 2. **a) Doğrusal yaklaşımla $\Delta F$’yi bul.** Yer değiştirme $\Delta\mathbf r=(0{,}1-0,\ 0{,}9-1,\ 1{,}8-2)=(0{,}1,\ -0{,}1,\ -0{,}2)$.
>    
>    $$
>    \Delta F\approx\nabla F(P)\cdot\Delta\mathbf r
>    =3(0{,}1)+0(-0{,}1)+12(-0{,}2)=0{,}3-2{,}4=-2{,}1.
>    $$
>    
>    Buradan $F(0{,}1,\ 0{,}9,\ 1{,}8)\approx8-2{,}1=5{,}9$ elde edilir.
> 3. **b) $G$’nin en hızlı artış yönünde $F$’nin yönlü türevini al.** $G$’nin en hızlı arttığı birim yön $\mathbf u=\nabla G/\|\nabla G\|$. $\|\nabla G\|=\sqrt{3^2+(-1)^2+4^2}=\sqrt{26}$ olduğundan $\mathbf u=\frac{1}{\sqrt{26}}(3,-1,4)$.
>    
>    $$
>    D_{\mathbf u}F(P)=\nabla F(P)\cdot\mathbf u
>    =\frac{3(3)+0(-1)+12(4)}{\sqrt{26}}
>    =\frac{9+0+48}{\sqrt{26}}=\frac{57}{\sqrt{26}}>0.
>    $$
>    
>    Türev pozitif olduğu için $F$ bu yönde artar.
> 4. **c) İki gradyana birden dik yönü vektörel çarpımla kur.** Hem $\mathbf v\cdot\nabla F(P)=0$ hem $\mathbf v\cdot\nabla G(P)=0$ olması için $\mathbf v$, $\nabla F(P)\times\nabla G(P)$’ye paralel olmalıdır:
>    
>    $$
>    \nabla F(P)\times\nabla G(P)
>    =\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ 3&0&12\\ 3&-1&4\end{vmatrix}
>    =(12,\ 24,\ -3)=3\langle4,8,-1\rangle.
>    $$
>    
>    Kontrol: $(4,8,-1)\cdot(3,0,12)=12-12=0$ ve $(4,8,-1)\cdot(3,-1,4)=12-8-4=0$. (Birim vektör olarak $\pm\frac19\langle4,8,-1\rangle$ de yazılabilir.)
> 
> **Cevap:** a) $\Delta F\approx-2{,}1$ ($F\approx5{,}9$). b) $D_{\mathbf u}F(P)=\dfrac{57}{\sqrt{26}}>0$, yani $F$ artar. c) $\nabla F\times\nabla G=3\langle4,8,-1\rangle$ (veya sıfırdan farklı herhangi bir katı $\langle4,8,-1\rangle$).

## 🧩 Çözümlü örnekler (5)
### Ö1. Birim yönü unutma
f(x,y) = x²+2y² için P = (1,−1) noktasında v = (3,4) yönündeki türevi bul.

> [!example]- Çözüm
> 1. Önce verilen v = (3,4)’ün birim vektör olup olmadığını kontrol et. Uzunluğu √(9+16) = 5; birim değildir.
> 2. Yönü değiştirmeden 5’e böl: u = (3/5,4/5). Artık birim mesafedeki değişimi ölçebiliriz.
> 3. f = x²+2y² için fₓ = 2x ve fᵧ = 4y; gradyan (2x,4y).
> 4. P = (1,−1) noktasında gradyan (2,−4) olur.
> 5. İç çarpım yap: (2,−4)·(3/5,4/5) = 6/5−16/5 = −10/5 = −2.
> 6. Negatif sonuç bu yönde fonksiyonun başlangıçta azaldığını söyler. Birimleştirmeden hesaplasaydık −10 çıkardı ve birim yönlü türev olmazdı.
> 
> **Sonuç:** Dᵤf(1,−1) = −2

### Ö2. Teğet düzlemle yaklaşım
f(x,y) = x²+xy için (1,2) noktasındaki teğet düzlemi ve f(1.02,1.99) yaklaşımını bul.

> [!example]- Çözüm
> 1. Önce başlangıç yüksekliği: f(1,2) = 1²+1·2 = 3. Teğet düzlem (1,2,3)’ten geçecek.
> 2. Kısmi türevler fₓ = 2x+y, fᵧ = x. Başlangıç noktasında bunlar 4 ve 1.
> 3. Düzlemi yaz: z = 3+4(x−1)+1(y−2). Sabitleri toplarsan z = 4x+y−3.
> 4. Yeni nokta (1.02,1.99), başlangıca yakın. Değişimler dx = 0.02 ve dy = −0.01.
> 5. Yaklaşık değişim df = 4·0.02+1·(−0.01) = 0.08−0.01 = 0.07.
> 6. Bu değişimi eski değere ekle: f(1.02,1.99) ≈ 3+0.07 = 3.07.
> 7. Kontrol için doğrudan hesaplanan gerçek değer 3.0702’dir; 3.07 yakın bir tahmindir, tam eşitlik değildir.
> 
> **Sonuç:** z = 4x+y−3; f(1.02,1.99) ≈ 3.07

### Ö3. Küreye normal doğru
x²+y²+z² = 9 küresine P = (1,2,2) noktasında normal doğruyu bul.

> [!example]- Çözüm
> 1. Önce P’nin yüzeyde olduğunu kontrol et: 1²+2²+2² = 9.
> 2. Yüzeyi F(x,y,z) = 9 biçiminde düşün; F = x²+y²+z².
> 3. Üç kısmi türevi al: Fₓ = 2x, Fᵧ = 2y, F_z = 2z. Gradyan (2x,2y,2z).
> 4. P’de gradyan (2,4,4) olur ve sıfır değildir; bu vektör küreye diktir.
> 5. Doğru için bir nokta ve bir doğrultu gerekiyor. Nokta P, doğrultu gradyandır: (x,y,z) = (1,2,2)+t(2,4,4).
> 6. Kontrol: t = 0 için P bulunur. Doğrultu P ile aynı radyal yöndedir; kürede normalin merkezden geçen doğruda olmasıyla uyumludur.
> 
> **Sonuç:** (x,y,z) = (1,2,2) + t(2,4,4), t ∈ ℝ

### Ö4. İki yönlü türevden gradyanın ve yeni bir yönün yeniden kurulması · _orta_
Diferansiyellenebilir f(x,y) fonksiyonunun P(2, 1) noktasında v₁ = (1, 2) yönündeki yönlü türevi 2√5, v₂ = (2, −1) yönündeki yönlü türevi √5’tir. Buna göre ∇f(2, 1) vektörünü ve v₃ = (3, 4) yönündeki yönlü türevi bul.
$$
\begin{aligned}
\frac{a+2b}{\sqrt{5}}=2\sqrt{5}&\Rightarrow a+2b=10,\qquad \frac{2a-b}{\sqrt{5}}=\sqrt{5}\Rightarrow 2a-b=5 \\
&\Longrightarrow\ a=4,\; b=3\ \Longrightarrow\ \nabla f(2,1)=(4,3) \\
D_{\mathbf u_3}f(2,1)&=(4,3)\cdot\left(\frac35,\frac45\right)=\frac{12+12}{5}=\frac{24}{5}
\end{aligned}
$$

> [!example]- Çözüm
> 1. Verilen yön vektörlerini birimleştir: ‖v₁‖ = ‖v₂‖ = √5 olduğundan u₁ = (1/√5, 2/√5) ve u₂ = (2/√5, −1/√5) olur.
> 2. ∇f(2, 1) = (a, b) yazarak D_{u₁}f = 2√5 ve D_{u₂}f = √5 koşullarından a + 2b = 10 ve 2a − b = 5 doğrusal sistemini kur.
> 3. İkinci denklemi 2 ile çarpıp birinciyle toplayarak 5a = 20 ⇒ a = 4 ve buradan b = 3, yani ∇f(2, 1) = (4, 3) bul.
> 4. Üçüncü yönü birimleştir (u₃ = (3/5, 4/5)) ve D_{u₃}f(2, 1) = ∇f(2, 1) · u₃ iç çarpımını hesapla.
> 
> **Sonuç:** ∇f(2, 1) = (4, 3) ve D_{u₃}f(2, 1) = 24/5

### Ö5. İki kuadrik yüzeyin kesişim eğrisine teğet doğru (∇F × ∇G) · _zor_
S₁: x² + 2y² + z² = 7 elipsoidi ile S₂: xy + z² = 5 yüzeyinin kesişim eğrisine P(1, 1, 2) noktasında teğet olan doğrunun parametrik denklemini bul.
$$
\begin{aligned}
\nabla F(1,1,2)&=(2,4,4)=2(1,2,2),\qquad \nabla G(1,1,2)=(1,1,4) \\
\mathbf d&=(1,2,2)\times(1,1,4)=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\1&2&2\\1&1&4\end{vmatrix}=(6,-2,-1) \\
\mathbf L(t)&=(1,1,2)+t(6,-2,-1)=(1+6t,\;1-2t,\;2-t)
\end{aligned}
$$

> [!example]- Çözüm
> 1. Önce P(1, 1, 2) noktasının her iki yüzey üzerinde olduğunu doğrula: 1 + 2 + 4 = 7 ve 1·1 + 4 = 5.
> 2. F(x,y,z) = x² + 2y² + z² ve G(x,y,z) = xy + z² fonksiyonlarının P noktasındaki normal (gradyan) vektörlerini hesapla: ∇F(1,1,2) = (2, 4, 4) ve ∇G(1,1,2) = (1, 1, 4).
> 3. Kesişim eğrisinin teğet vektörü her iki yüzeyin teğet düzleminde yer aldığından hem ∇F’ye hem ∇G’ye diktir; sadeleştirilmiş (1, 2, 2) ile (1, 1, 4) vektörel çarpılarak d = (6, −2, −1) bulunur.
> 4. P(1, 1, 2) noktasından geçen ve d = (6, −2, −1) doğrultulu parametrik doğruyu yaz.
> 
> **Sonuç:** (x, y, z) = (1 + 6t, 1 − 2t, 2 − t)

## 📝 Test soruları (11)
### T1. f = x²+y² için (2,−1) noktasındaki gradyan nedir? · _kolay_
A) (2,−1)  
B) (4,−2)  
C) (4,2)  
D) √20

> [!success]- Cevap
> **B) (4,−2)** — ∇f = (2x,2y). Noktada (4,−2) bulunur. √20 ise gradyanın normudur; vektörün kendisi değildir.

### T2. f = 3x+4y fonksiyonunun birim yönler arasındaki en büyük yönlü türevi kaçtır? · _kolay_
A) 7  
B) 25  
C) 1  
D) 5

> [!success]- Cevap
> **D) 5** — ∇f = (3,4). En büyük yönlü türev ‖∇f‖ = √(9+16) = 5'tir ve (3/5,4/5) yönünde elde edilir.

### T3. z = x²+y² yüzeyinin (1,1,2) noktasındaki teğet düzlemi hangisidir? · _orta_
A) z = 2x+2y−2  
B) z = x+y  
C) z = 2x+2y+2  
D) z = x+y−2

> [!success]- Cevap
> **A) z = 2x+2y−2** — f(1,1) = 2 ve fₓ = fᵧ = 2. z = 2+2(x−1)+2(y−1) = 2x+2y−2. Verilen nokta düzlemi sağlamalıdır.

### T4. ∇f(P) = (2,−1) ise v = (0,−2) yönündeki yönlü türev kaçtır? · _orta_
A) 2  
B) −1  
C) 1  
D) −2

> [!success]- Cevap
> **C) 1** — v'nin normu 2 olduğu için u = (0,−1). İç çarpım (2,−1)·(0,−1) = 1. Birimleştirmeden hesaplamak 2 sonucunu verirdi.

### T5. f(x,y) fonksiyonunda P₀=(1,2) noktasında i+j yönündeki yönlü türev 2√2, −2j yönündeki yönlü türev −3. Aynı noktada −i−2j yönündeki yönlü türev nedir? · _zor_
A) −7/√5  
B) −1/√5  
C) 7/√5  
D) −7√5

> [!success]- Cevap
> **A) −7/√5** — Her yönü önce birim vektöre çevir. i+j için u=(1/√2,1/√2); (fₓ+fᵧ)/√2=2√2 olduğundan fₓ+fᵧ=4. −2j yönünün birim vektörü (0,−1); −fᵧ=−3 olduğundan fᵧ=3 ve fₓ=1. Böylece ∇f(1,2)=(1,3). İstenen yönün birim vektörü (−1/√5,−2/√5); iç çarpım −1/√5−6/√5=−7/√5.

### T6. f(x,y,z) = x²y − 3xz + y³ fonksiyonunun (1, 2, −1) noktasındaki ∇f gradyan vektörü hangisidir? · _kolay_
A) (1, 13, −3)  
B) (7, 7, −3)  
C) (7, 13, −3)  
D) (7, 13, 3)

> [!success]- Cevap
> **C) (7, 13, −3)** — ∇f = (2xy − 3z, x² + 3y², −3x). (1, 2, −1) yerleştirildiğinde (4 − (−3), 1 + 12, −3) = (7, 13, −3) elde edilir.

### T7. f(x,y) fonksiyonunun P noktasındaki gradyanı ∇f(P) = (6, −8) ise, f’nin P noktasında en hızlı AZALDIĞI birim yön ve bu yöndeki değişim hızı nedir? · _kolay_
A) u = (−3/5, 4/5) ve değişim hızı −10  
B) u = (3/5, −4/5) ve değişim hızı 10  
C) u = (−6, 8) ve değişim hızı −10  
D) u = (4/5, 3/5) ve değişim hızı 0

> [!success]- Cevap
> **A) u = (−3/5, 4/5) ve değişim hızı −10** — ‖∇f(P)‖ = √(36 + 64) = 10’dur. En hızlı azalış −∇f yönünde olup birim vektör u = (−6, 8)/10 = (−3/5, 4/5) ve değişim hızı −‖∇f‖ = −10 olur.

### T8. f(x,y) = x e^(xy) fonksiyonunun P(1, 0) noktasında v = (3, −4) yönündeki yönlü türevi D_u f(1, 0) kaçtır? · _orta_
A) −1  
B) −1/5  
C) 1/5  
D) 7/5

> [!success]- Cevap
> **B) −1/5** — fₓ = (1 + xy)e^(xy) ⇒ fₓ(1,0) = 1 ve fᵧ = x²e^(xy) ⇒ fᵧ(1,0) = 1, yani ∇f(1,0) = (1,1). Birim yön u = (3/5, −4/5) ile D_u f = 1·(3/5) + 1·(−4/5) = −1/5.

### T9. x² + 2y² + 3z² = 6 elipsoidinin (1, 1, 1) noktasındaki teğet düzleminin denklemi hangisidir? · _orta_
A) 2x + 4y + 6z = 6  
B) x + y + z = 3  
C) x + 2y + 3z = 0  
D) x + 2y + 3z = 6

> [!success]- Cevap
> **D) x + 2y + 3z = 6** — F = x² + 2y² + 3z² için ∇F(1,1,1) = (2, 4, 6) = 2(1, 2, 3) normal vektördür. Teğet düzlem 1(x−1) + 2(y−1) + 3(z−1) = 0 ⇔ x + 2y + 3z = 6 olur.

### T10. x² + y² + z² = 6 küresi ile z = x² + y² paraboloidinin kesişim eğrisine P(1, 1, 2) noktasında teğet olan bir doğrultu vektörü hangisidir? · _zor_
A) (−1, 1, 0)  
B) (1, 1, 0)  
C) (2, 2, 3)  
D) (0, 0, 1)

> [!success]- Cevap
> **A) (−1, 1, 0)** — F = x² + y² + z² − 6 ve G = x² + y² − z için P(1,1,2)’de ∇F = (2,2,4) ve ∇G = (2,2,−1). Kesişim eğrisinin teğet yönü ∇F × ∇G = (−10, 10, 0) olup (−1, 1, 0) ile paraleldir.

### T11. Diferansiyellenebilir f(x,y) fonksiyonunun (0, 0) noktasında u = (1, 0) yönündeki yönlü türevi 3, w = (3/5, 4/5) yönündeki yönlü türevi 5 ise ‖∇f(0, 0)‖ kaçtır? · _zor_
A) √34  
B) 8  
C) 5  
D) 4

> [!success]- Cevap
> **C) 5** — D_u f = fₓ(0,0) = 3 ve D_w f = (3/5)fₓ + (4/5)fᵧ = 5 eşitliğinden 9/5 + (4/5)fᵧ = 5 ⇒ fᵧ(0,0) = 4 bulunur. Dolayısıyla ∇f(0,0) = (3,4) ve ‖∇f(0,0)‖ = √(3²+4²) = 5’tir.
