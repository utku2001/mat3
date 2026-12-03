---
ders: MAT3
modul: "[[MAT3-04 Kısmi türev ve zincir kuralı]]"
tags: [mat3, sorular]
---
# Kısmi türev ve zincir kuralı · Sorular ve örnekler

> Modül: [[MAT3-04 Kısmi türev ve zincir kuralı]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (12)
### S1. Orijinde kısmi türevler
_⭐ Hocanın defter sorusu (öncelikli) · Üstteki soru_  
Fotoğraftaki soru satırında üs x²+y², altındaki çözümde x³+y² yazıyor. Aşağıda her iki üs için kısmi türevler tanımdan hesaplanıyor.

Aşağıdaki fonksiyon için $f_x(0,0)$ ve $f_y(0,0)$ varsa bulun.

$$
f(x,y)=\begin{cases}
\dfrac{e^{x^2+y^2}-1}{x^2+y^2}, &(x,y)\ne(0,0),\\
0, &(x,y)=(0,0).
\end{cases}
$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Kısmi türev tanımını yaz.** Orijinde $f(0,0)=0$ veriliyor. $x$’e göre türevde $y=0$ sabit kalır. $y$’ye göre türevde $x=0$ sabit kalır.
>    
>    $$
>    \begin{aligned}
>    f_x(0,0)&=\lim_{h\to0}\frac{f(h,0)-f(0,0)}{h}=\lim_{h\to0}\frac{f(h,0)}{h},\\
>    f_y(0,0)&=\lim_{h\to0}\frac{f(0,h)-f(0,0)}{h}=\lim_{h\to0}\frac{f(0,h)}{h}.
>    \end{aligned}
>    $$
>    
> 2. **Soru metnindeki üs $x^2+y^2$.** $h\ne0$ iken $(h,0)$ ve $(0,h)$ noktalarının ikisinde de üs ve payda $h^2$ olur. Bu yüzden iki eksende aynı fark oranını elde ederiz.
>    
>    $$
>    \frac{f(h,0)}{h}=\frac{f(0,h)}{h}
>    =\frac{(e^{h^2}-1)/h^2}{h}
>    =\frac{e^{h^2}-1}{h^2}\cdot\frac1h.
>    $$
>    
> 3. **Sağ ve sol limitleri ayrı hesapla.** $\lim_{u\to0}(e^u-1)/u=1$, çünkü bu limit $e^u$ fonksiyonunun 0’daki türevidir. $u=h^2$ koyunca ilk çarpan 1’e yaklaşır ve 0’ın yakınında pozitiftir. Fark oranının işaretini $1/h$ belirler.
>    
>    $$
>    \lim_{h\to0^+}\frac{e^{h^2}-1}{h^3}=+\infty,\qquad
>    \lim_{h\to0^-}\frac{e^{h^2}-1}{h^3}=-\infty.
>    $$
>    
>    İki eksende de sonlu bir iki taraflı limit bulunmadığından iki kısmi türev de yoktur.
> 4. **Defterdeki çözümde üs $x^3+y^2$.** $(h,0)$ noktasında payda yine $h^2$, fakat üs $h^3$ olur. Fark oranının paydasındaki $h^3$, fonksiyonun paydasındaki $h^2$ ile türev tanımındaki $h$’nin çarpımından gelir.
>    
>    $$
>    f_x(0,0)=\lim_{h\to0}\frac{(e^{h^3}-1)/h^2}{h}
>    =\lim_{h\to0}\frac{e^{h^3}-1}{h^3}=1.
>    $$
>    
>    Son eşitlikte $u=h^3$ koyduk. $y$ ekseninde $x=0$ olduğu için üs hâlâ $h^2$ ve fark oranı öncekiyle aynı. Dolayısıyla $f_y(0,0)$ bu durumda da yoktur.
> 
> **Cevap:** $x^2+y^2$ için iki türev de yoktur. $x^3+y^2$ için $f_x(0,0)=1$ ve $f_y(0,0)$ yoktur.

---

### S2. Kısmi türev varlığı ile türevlenebilirliği ayırma
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Öncelikli soru tipleri · TAHMİN 05_  
Defter · Üstteki kısmi türev sorusu; limit ve süreklilik konusu · Defterde doğrudan örneği var. Tanımdan türev sorusu süreklilik ve türevlenebilirlik alt şıklarıyla genişletilebilir.

$$
f(x,y)=\begin{cases}\dfrac{x^2y}{x^2+y^2},&(x,y)\ne(0,0),\\0,&(x,y)=(0,0)\end{cases}
$$
için orijinde sürekliliği, iki kısmi türevi ve türevlenebilirliği araştırın.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Süreklilik için üst sınır bul.** 
>    $$
>    |f(x,y)|=|y|\frac{x^2}{x^2+y^2}\le|y|\le\sqrt{x^2+y^2}.
>    $$
>    Son ifade orijine yaklaşırken sıfırdır. Sıkıştırmayla limit 0, verilen değer de 0 olduğu için f süreklidir.
> 2. **x kısmi türevini tanımdan al.** $f(h,0)=0$. Dolayısıyla $f_x(0,0)=\lim_{h\to0}(0-0)/h=0$.
> 3. **y kısmi türevini tanımdan al.** $f(0,k)=0$. Aynı şekilde $f_y(0,0)=0$. Aday doğrusal yaklaşım sıfır fonksiyonudur.
> 4. **Kalan terimi uzaklığa böl.** Türevlenebilirlik olsaydı 
>    $$
>    \frac{f(h,k)}{\sqrt{h^2+k^2}}\longrightarrow0
>    $$
>    gerekirdi. $k=h=t>0$ yolunda $f(t,t)=t/2$, uzaklık $\sqrt2t$. Oran $1/(2\sqrt2)$ olur ve sıfıra gitmez.
> 5. **Sonuçları ayrı ifade et.** Süreklilik kanıtı tüm yollar için üst sınır kullanır. Kısmi türevlerin ikisi de vardır. Buna rağmen köşegen yolundaki hata birinci dereceden küçük olmadığı için f orijinde türevlenebilir değildir.
> 
> **Cevap:** Orijinde sürekli; $f_x(0,0)=f_y(0,0)=0$; orijinde türevlenebilir değil.

---

### S3. Zincir kuralı ve karma türev
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Kapsamı tamamlayan soru tipleri · TAHMİN 10_  
Kayıtlı ders planı · 4. hafta · Kayıtlı ders planını tamamlayan örnek. Bir fonksiyonun farklı değişkenlere bağlı verilmesi, bağımlılık yollarını takip etmeyi ölçer.

$z=x^2y+\sin y,\ x=s+t,\ y=s-t$. $(s,t)=(1,0)$ noktasında $z_s,z_t,z_{st}$ değerlerini bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Dış fonksiyonun türevlerini yaz.** $f_x=2xy,\ f_y=x^2+\cos y$. İç türevler $x_s=x_t=1,\ y_s=1,y_t=-1$.
> 2. **İki bağımlılık yolunu topla.** $z_s=2xy+x^2+\cos y$, $z_t=2xy-x^2-\cos y$. Eksi işaret y’nin t türevinden gelir.
> 3. **Noktayı doğru değişkenlere aktar.** $s=1,t=0$ için $x=y=1$. Dolayısıyla $z_s=3+\cos1$, $z_t=1-\cos1$. Açılar radyandır.
> 4. **Karma türev için açık ifadeyi kur.** 
>    $$
>    z(s,t)=(s+t)^2(s-t)+\sin(s-t)=s^3+s^2t-st^2-t^3+\sin(s-t).
>    $$
>    Buradan $z_s=3s^2+2st-t^2+\cos(s-t)$.
> 5. **t türevini al ve kontrol et.** $z_{st}=2s-2t+\sin(s-t)$; noktada $2+\sin1$. Artı sinüs, kosinüs türevindeki eksiyle iç türev $-1$’in çarpımından gelir. Önce t sonra s türevi de aynı ifadeyi verir.
> 
> **Cevap:** 
> $$
> z_s(1,0)=3+\cos1,\quad z_t(1,0)=1-\cos1,\quad z_{st}(1,0)=2+\sin1.
> $$
> 

---

### S4. Kapalı yüzeyde kısmi türev ve teğet düzlem
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Kapsamı tamamlayan soru tipleri · TAHMİN 11_  
Kayıtlı ders planı · 4 ve 6. haftalar · Kayıtlı ders planını tamamlayan örnek. Defterde açık verilen yüzey, kapalı denklemle sorulabilir.

$x^2+y^2+z^2+xyz=4$ yüzeyinde $P=(1,1,1)$ noktasında $z_x,z_y$ ve teğet düzlemi bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Noktanın yüzeyde olduğunu doğrula.** $1+1+1+1=4$. $F=x^2+y^2+z^2+xyz-4$ tanımlayalım.
> 2. **F’nin bağımsız değişken türevlerini al.** $F_x=2x+yz,\ F_y=2y+xz,\ F_z=2z+xy$. P’de üçü de 3.
> 3. **Yerel fonksiyon koşulunu kontrol et.** $F_z(P)=3\ne0$, bu yüzden P yakınında z düzgün bir x,y fonksiyonu olarak alınabilir. $z_x(P)=-3/3=-1$, $z_y(P)=-1$.
> 4. **Teğet düzlemi kur.** $z-1=-(x-1)-(y-1)$. Düzenlenince $x+y+z=3$.
> 5. **Gradyanla bağımsız kontrol yap.** $\nabla F(P)=(3,3,3)$. Nokta-normal biçimi $3(x-1)+3(y-1)+3(z-1)=0$, aynı düzlemi verir. Nokta koordinatlarının toplamı da 3’tür.
> 
> **Cevap:** 
> $$
> z_x(P)=z_y(P)=-1,\qquad x+y+z=3.
> $$
> 

---

### S5. İki eksende de sonlu kısmi türev
_Sınav tahmini / benzer alıştırma · Kısmi türevleri tanımdan bulma · AI 01_  
Defter · Üstteki soru — Orijinde kısmi türevler

$$
f(x,y)=\begin{cases}\dfrac{e^{2x^3+3y^3}-1}{x^2+y^2},&(x,y)\ne(0,0),\\0,&(x,y)=(0,0)\end{cases}
$$
için $f_x(0,0)$ ve $f_y(0,0)$ değerlerini tanımdan bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Başlangıç değerini kullan.** Orijinde verilen değer $f(0,0)=0$. Bu yüzden $f_x(0,0)=\lim_{h\to0}f(h,0)/h$, $f_y(0,0)=\lim_{h\to0}f(0,h)/h$. Bölüm kuralını orijin dışındaki ifadeye uygulamak bu özel noktanın türevini vermez.
> 2. **Önce x eksenine in.** $y=0$ koyunca $f(h,0)=(e^{2h^3}-1)/h^2$. Türev tanımındaki ek $h$’ye de böldüğümüzde 
>    $$
>    \frac{f(h,0)}h=\frac{e^{2h^3}-1}{h^3}.
>    $$
>    Paydanın $h^3$ olmasının nedeni iki ayrı bölme işlemidir.
> 3. **Standart üstel limiti oluştur.** Pay ve paydayı aynı katsayıyla eşleştir. 
>    $$
>    \frac{e^{2h^3}-1}{h^3}=2\frac{e^{2h^3}-1}{2h^3}\longrightarrow2\cdot1=2.
>    $$
>    $u=2h^3$ hem sağdan hem soldan sıfıra yaklaşır ve temel limit iki tarafta da geçerlidir.
> 4. **y ekseninde aynı işlemi yap.** $x=0$ için $f(0,h)=(e^{3h^3}-1)/h^2$. Dolayısıyla 
>    $$
>    f_y(0,0)=\lim_{h\to0}\frac{e^{3h^3}-1}{h^3}=3\lim_{h\to0}\frac{e^{3h^3}-1}{3h^3}=3.
>    $$
>    
> 5. **Sonucu küçük değişimlerle kontrol et.** $e^u-1=u+O(u^2)$ olduğundan x ekseninde $f(h,0)=2h+O(h^4)$, y ekseninde $f(0,h)=3h+O(h^4)$. Fark oranları sırasıyla 2 ve 3’e gider. Bu kontrol yalnız eksenlerdeki türevleri doğrular.
> 
> **Cevap:** 
> $$
> f_x(0,0)=2,\qquad f_y(0,0)=3.
> $$
> 

---

### S6. Bir kısmi türev var, diğeri yok
_Sınav tahmini / benzer alıştırma · Kısmi türevleri tanımdan bulma · AI 02_  
Defter · Üstteki soru — Orijinde kısmi türevler

$$
g(x,y)=\begin{cases}\dfrac{e^{4x^3+y^2}-1}{2x^2+y^2},&(x,y)\ne(0,0),\\0,&(x,y)=(0,0)\end{cases}
$$
için orijindeki iki kısmi türevi araştırın.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Tanımı ve fonksiyon değerini yaz.** $g(0,0)=0$. Aranan limitler $g_x(0,0)=\lim_{h\to0}g(h,0)/h$ ve $g_y(0,0)=\lim_{h\to0}g(0,h)/h$. Orijin dışındaki payda pozitiftir, dolayısıyla eksenlerde $h\ne0$ için ifadeler tanımlıdır.
> 2. **x ekseninin fark oranını kur.** $y=0$ olduğunda payda $2h^2$, üs $4h^3$. 
>    $$
>    \frac{g(h,0)}h=\frac{e^{4h^3}-1}{2h^3}=2\frac{e^{4h^3}-1}{4h^3}.
>    $$
>    Katsayının 2 olmasına, paydadaki ilk 2 de katkıda bulunur.
> 3. **x kısmi türevini hesapla.** $u=4h^3\to0$ alırsak $(e^u-1)/u\to1$. Böylece $g_x(0,0)=2$. Limit hem pozitif hem negatif $h$ için aynı sonuca gider.
> 4. **y ekseninin fark oranını kur.** $x=0$ koyunca 
>    $$
>    \frac{g(0,h)}h=\frac{e^{h^2}-1}{h^3}=\frac{e^{h^2}-1}{h^2}\frac1h.
>    $$
>    İlk çarpan 1’e yaklaşır. Ayrıca $h\ne0$ için $h^2>0$ olduğundan ilk çarpan pozitiftir.
> 5. **İki yönü karşılaştır ve kontrol et.** Sağdan yaklaşırken $1/h\to+\infty$, soldan yaklaşırken $1/h\to-\infty$. Dolayısıyla y fark oranının iki taraflı sonlu limiti yoktur. Ek kontrol olarak $g(0,h)\to1$, fakat $g(0,0)=0$. y eksenindeki kesit orijinde sürekli bile olmadığı için burada türev bekleyemeyiz.
> 
> **Cevap:** 
> $$
> g_x(0,0)=2,\qquad g_y(0,0)\text{ yoktur}.
> $$
> 

---

### S7. Kısmi türevi orijinde tanımdan bulma
_Başka üniversite sınav/arşiv sorusu · UBC · §2.2, 9_  
[UBC CLP-3 · §2.2 alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_partials.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$x\ne y$ iken $f(x,y)=(x^2-2y^2)/(x-y)$, $x=y$ iken $f(x,y)=0$. Tanımdan $f_x(0,0)$ ve $f_y(0,0)$’ı hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Başlangıç değerini ve yaklaşım yönlerini belirle.** Orijin $x=y$ üzerinde olduğundan $f(0,0)=0$. $x$ kısmi türevinde $(h,0)$, $y$ kısmi türevinde $(0,h)$ noktaları kullanılır. $h\ne0$ olduğu sürece iki nokta da kesirli dala düşer.
> 2. **$x$ eksenindeki fark oranını sadeleştir.** $f(h,0)=h^2/h=h$. Bu yüzden
>    
>    $$
>    f_x(0,0)=\lim_{h\to0}\frac{h-0}{h}=1.
>    $$
>    
> 3. **$y$ ekseninde paydanın işaretini izle.** $f(0,h)=-2h^2/(-h)=2h$. İki eksi işaret birbirini götürür ve
>    
>    $$
>    f_y(0,0)=\lim_{h\to0}\frac{2h-0}{h}=2.
>    $$
>    
>    Her iki fark oranı da $h$’nin iki işareti için sabit olduğundan sağ ve sol limitler eşittir.
> 
> **Cevap:** $f_x(0,0)=1,\quad f_y(0,0)=2$.

---

### S8. İki aşamalı zincir kuralı
_Başka üniversite sınav/arşiv sorusu · Bilkent · 1. vize, 2_  
[Bilkent MATH116 · 2009 yazı 1. vize ve çözümleri](https://sertoz.bilkent.edu.tr/courses/math116/2009summer/mid1-sol.pdf)

$w=f(u,v)$, $u=x^2y$, $v=x/y$. $f$’nin birinci ve ikinci kısmi türevleri sürekli. $(u,v)=(4,2)$ noktasında $f_u=4,\ f_v=-5,\ f_{uu}=-1,\ f_{vu}=3,\ f_{vv}=2$. $(2,1)$ noktasında $\partial_y(\partial_x w)$’yi hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Türevlerin hangi noktada değerlendirildiğini ayır.** $(x,y)=(2,1)$ iken $(u,v)=(2^2\cdot1,2/1)=(4,2)$. Sürekli ikinci kısmi türevler sayesinde $f_{uv}=f_{vu}=3$.
> 2. **Önce $x$’e göre türet.** $w_x=f_u u_x+f_v v_x$. Sonra $y$’ye göre türev alırken her çarpımda iki çarpan da değişebilir.
>    
>    $$
>    \partial_y w_x=(f_{uu}u_y+f_{uv}v_y)u_x
>    + f_u u_{xy}+(f_{vu}u_y+f_{vv}v_y)v_x+ f_v v_{xy}.
>    $$
>    
> 3. **İç fonksiyonların türevlerini hesapla.** $u_x=2xy,\ u_y=x^2,\ \partial_y u_x=2x$. $v_x=1/y,\ v_y=-x/y^2,\ \partial_y v_x=-1/y^2$. $(2,1)$’de bunlar sırasıyla $4,4,4$ ve $1,-2,-1$.
> 4. **Dört terimi tek tek yerine koy.**
>    
>    $$
>    \begin{aligned}
>    \partial_y w_x
>    &=[(-1)\cdot4+3(-2)]\cdot4+4\cdot4\\
>    &\qquad+[3\cdot4+2(-2)]\cdot1+(-5)(-1)\\
>    &=-40+16+8+5=-11.
>    \end{aligned}
>    $$
>    
>    Son $+5$, $f_v$ ile $\partial_y v_x$’in ikisinin de negatif olmasından gelir.
> 
> **Cevap:** $\partial_y(\partial_x w)(2,1)=-11$.

---

### S9. Kapalı tanımlı yüzeyde kısmi türev
_Başka üniversite sınav/arşiv sorusu · UBC · §2.2, 6_  
[UBC CLP-3 · Kısmi türev alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_partials.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$z=z(x,y)$ yüzeyi $zy-y+x=\ln(xyz)$ eşitliğini sağlıyor. $z_x$ ve $z_y$’yi bul ve $(-1,-2,1/2)$ noktasında hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Nokta ve logaritma koşulunu kontrol et.** $xyz=(-1)(-2)(1/2)=1>0$. Sol taraf $-1+2-1=0$, sağ taraf $\ln1=0$. Nokta yüzeydedir.
> 2. **Yüzeyi $F=0$ olarak yaz.** $F(x,y,z)=zy-y+x-\ln(xyz)$. $F$’nin kısmi türevlerini alırken diğer iki değişken sabittir. Örneğin $\partial_x\ln(xyz)=yz/(xyz)=1/x$. Bu işlem $xyz>0$ olan tüm noktalarda geçerlidir ve $x,y,z$’nin ayrı ayrı pozitif olması gerekmez.
>    
>    $$
>    F_x=1-\frac1x,\qquad F_y=z-1-\frac1y,\qquad F_z=y-\frac1z.
>    $$
>    
> 3. **Zincir kuralıyla $z$’nin bağımlılığını geri getir.** $F(x,y,z(x,y))=0$. Önce $y$ sabitken $x$’e, sonra $x$ sabitken $y$’ye göre türet. $F_x+F_zz_x=0$ ve $F_y+F_zz_y=0$. $F_z\ne0$ iken
>    
>    $$
>    z_x=\frac{1/x-1}{y-1/z},
>    \qquad z_y=\frac{1+1/y-z}{y-1/z}.
>    $$
>    
> 4. **Noktada hesapla ve işareti doğrula.** $(F_x,F_y,F_z)=(2,0,-4)$. Böylece $z_x=-2/(-4)=1/2$, $z_y=-0/(-4)=0$. Bunlar $2-4(1/2)=0$ ve $0-4(0)=0$ denklemlerini sağlar.
> 
> **Cevap:** Verilen noktada $z_x=1/2$, $z_y=0$.

---

### S10. İki kısmi türevi olan süreksiz fonksiyon
_Başka üniversite sınav/arşiv sorusu · UBC · §2.2, 11_  
[UBC CLP-3 · Kısmi türev alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_partials.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$x+y\ne0$ iken $f(x,y)=(x+2y)^2/(x+y)$, $x+y=0$ iken $f(x,y)=0$. Orijindeki kısmi türevleri hesapla ve sürekliliği incele.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Orijindeki değeri doğru daldan oku.** $f(0,0)=0$. Eksen üzerinde $h\ne0$ aldığımızda $x+y=h\ne0$, bu yüzden kesirli dalı kullanırız.
> 2. **Fark oranlarını ayrı hesapla.** $f(h,0)=h^2/h=h$, $f(0,h)=(2h)^2/h=4h$. Orijindeki değer 0 olduğundan $f(h,0)/h=1$, $f(0,h)/h=4$. Bu sabit oranların iki taraflı limitleri 1 ve 4’tür.
> 3. **Süreklilik için paydayı küçük tutan bir eğri seç.** $x=t,\ y=-t+t^2$ alınca $x+y=t^2$ ve $x+2y=-t+2t^2$. $t\ne0$ için
>    
>    $$
>    f(t,-t+t^2)=\frac{(-t+2t^2)^2}{t^2}=(-1+2t)^2\longrightarrow1.
>    $$
>    
> 4. **Değerleri karşılaştır.** $y=-x$ doğrusu üzerinde fonksiyon 0. Eğri boyunca 1’e yaklaşıldığı için iki değişkenli limit yoktur. İki eksendeki fark oranlarının sonlu olması bu eğri boyunca ne olacağını belirlemez.
> 
> **Cevap:** $f_x(0,0)=1$, $f_y(0,0)=4$. $f$ orijinde süreksizdir.

---

### S11. Sürekli ve kısmi türevli, ama diferansiyellenemeyen fonksiyon
_Başka üniversite sınav/arşiv sorusu · UBC · §2.2, 3_  
[UBC CLP-3 · §2.2 alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_partials.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$$
f(x,y)=
\begin{cases}
\dfrac{x^2y}{x^2+y^2},&(x,y)\ne(0,0),\\
0,&(x,y)=(0,0)
\end{cases}
$$

fonksiyonu için: a) Orijinde sürekliliği göster, b) Tanımdan $f_x(0,0)$ ve $f_y(0,0)$ değerlerini hesapla, c) $\left.\dfrac{d}{dt}f(t,t)\right|_{t=0}$ türevini bul ve $f$’nin orijinde neden diferansiyellenebilir olmadığını açıkla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **a) Sıkıştırmayla sürekliliği göster.** Orijin dışında $0\le\frac{x^2}{x^2+y^2}\le1$ olduğundan
>    
>    $$
>    0\le|f(x,y)|=\frac{x^2}{x^2+y^2}|y|\le|y|.
>    $$
>    
>    $(x,y)\to(0,0)$ iken $|y|\to0$, dolayısıyla $\lim_{(x,y)\to(0,0)}f(x,y)=0=f(0,0)$ ve $f$ orijinde süreklidir.
> 2. **b) Kısmi türevleri tanımdan hesapla.** Eksenler üzerinde $h\ne0$ için $f(h,0)=\frac{h^2\cdot0}{h^2}=0$ ve $f(0,h)=\frac{0\cdot h}{h^2}=0$. Böylece
>    
>    $$
>    f_x(0,0)=\lim_{h\to0}\frac{f(h,0)-f(0,0)}{h}=0,\qquad
>    f_y(0,0)=\lim_{h\to0}\frac{f(0,h)-f(0,0)}{h}=0.
>    $$
>    
> 3. **c) $y=x$ doğrusu üzerindeki türevi doğrudan al.** $t\ne0$ için $f(t,t)=\frac{t^2\cdot t}{t^2+t^2}=\frac{t^3}{2t^2}=\frac{t}{2}$; $t=0$ için de $f(0,0)=0=\frac{0}{2}$. Dolayısıyla her $t\in\mathbb R$ için $f(t,t)=\frac{t}{2}$ ve
>    
>    $$
>    \left.\frac{d}{dt}f(t,t)\right|_{t=0}=\frac12.
>    $$
>    
> 4. **Diferansiyellenebilirlik testinin neden başarısız olduğunu gör.** $f$ orijinde diferansiyellenebilir olsaydı zincir kuralı $\left.\frac{d}{dt}f(t,t)\right|_{t=0}=f_x(0,0)\cdot1+f_y(0,0)\cdot1=0+0=0$ verirdi; oysa bulunan değer $\frac12\ne0$. Benzer biçimde doğrusal yaklaşım $L(x,y)=0$ için $\frac{f(t,t)-L(t,t)}{\sqrt{t^2+t^2}}=\frac{t/2}{\sqrt2|t|}=\pm\frac{1}{2\sqrt2}\not\to0$.
> 
> **Cevap:** $f$ orijinde süreklidir, $f_x(0,0)=f_y(0,0)=0$, $\left.\dfrac{d}{dt}f(t,t)\right|_{t=0}=\dfrac12$. Bu yüzden $f$ orijinde diferansiyellenebilir değildir.

---

### S12. Laplace denkleminin doğrusal dönüşüm altında korunumu
_Başka üniversite sınav/arşiv sorusu · UBC · §2.4, 9*_  
[UBC CLP-3 · §2.4 alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_chain_rule.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$f(x,y)$ fonksiyonunun ikinci mertebeden kısmi türevleri sürekli ($f\in C^2$) ve $f_{xx}+f_{yy}=0$ (Laplace denklemi) olsun. $g(s,t)=f(s-t,\ s+t)$ için $g_{ss}+g_{tt}=2(f_{xx}+f_{yy})=0$ olduğunu göster.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Ara değişkenleri ve türevlerini yaz.** $x(s,t)=s-t$ ve $y(s,t)=s+t$ olsun. Sabit kısmi türevler:
>    
>    $$
>    x_s=1,\qquad x_t=-1,\qquad y_s=1,\qquad y_t=1.
>    $$
>    
> 2. **Birinci mertebeden zincir kuralını uygula.**
>    
>    $$
>    \begin{aligned}
>    g_s&=f_x x_s+f_y y_s=f_x+f_y,\\
>    g_t&=f_x x_t+f_y y_t=-f_x+f_y.
>    \end{aligned}
>    $$
>    
>    Burada $f_x$ ve $f_y$ fonksiyonları $(s-t,s+t)$ noktasında değerlendirilmektedir.
> 3. **İkinci mertebeden türevleri al ve Clairaut teoremini kullan.** $f\in C^2$ olduğundan $f_{xy}=f_{yx}$.
>    
>    $$
>    \begin{aligned}
>    g_{ss}&=\frac{\partial}{\partial s}(f_x+f_y)
>    =(f_{xx}x_s+f_{xy}y_s)+(f_{yx}x_s+f_{yy}y_s)\\
>    &=f_{xx}+2f_{xy}+f_{yy},\\
>    g_{tt}&=\frac{\partial}{\partial t}(-f_x+f_y)
>    =-(f_{xx}x_t+f_{xy}y_t)+(f_{yx}x_t+f_{yy}y_t)\\
>    &=-(-f_{xx}+f_{xy})+(-f_{yx}+f_{yy})
>    =f_{xx}-2f_{xy}+f_{yy}.
>    \end{aligned}
>    $$
>    
> 4. **İki ifadeyi toplayıp sonucu tamamla.** Karma $+2f_{xy}$ ve $-2f_{xy}$ terimleri birbirini sıfırlar:
>    
>    $$
>    g_{ss}+g_{tt}=(f_{xx}+2f_{xy}+f_{yy})+(f_{xx}-2f_{xy}+f_{yy})=2(f_{xx}+f_{yy}).
>    $$
>    
>    Varsayımdan $f_{xx}+f_{yy}=0$ olduğundan $g_{ss}+g_{tt}=0$ elde edilir.
> 
> **Cevap:** $g_{ss}+g_{tt}=2(f_{xx}+f_{yy})=0.$

## 🧩 Çözümlü örnekler (6)
### Ö1. Karma türevi adım adım
f(x,y) = x³y² + 2xy için fₓ, fᵧ ve fₓᵧ değerlerini bul.

> [!example]- Çözüm
> 1. Üç farklı türev isteniyor. Önce fₓ ve fᵧ’yi ayrı hesaplayıp sonra karma türeve geçeceğiz.
> 2. fₓ için y sabit: x³y²’nin x türevi 3x²y²; 2xy’nin x türevi 2y. Toplam fₓ = 3x²y²+2y.
> 3. fᵧ için x sabit: x³y²’nin y türevi 2x³y; 2xy’nin y türevi 2x. Toplam fᵧ = 2x³y+2x.
> 4. Bu nottaki fₓᵧ gösterimi önce x sonra y türevidir. Bu nedenle fₓ satırını alıp y’ye göre türevle.
> 5. 3x²y²’nin y türevi 6x²y; 2y’nin türevi 2. Sonuç fₓᵧ = 6x²y+2.
> 6. Kontrol için fᵧ’nin x türevini al: 6x²y+2 çıkar. Bu polinomda karma türevlerin eşit olması beklenir.
> 
> **Sonuç:** fₓ = 3x²y²+2y; fᵧ = 2x³y+2x; fₓᵧ = 6x²y+2

### Ö2. İki kanal üzerinden değişim
z = x²y, x = t+1, y = t² için t = 1 anında dz/dt kaçtır?

> [!example]- Çözüm
> 1. z, hem x hem y’ye; x ve y ise t’ye bağlı. t değiştiğinde iki kanaldan da etki gelir.
> 2. Önce z = x²y’nin kısmi türevleri: fₓ = 2xy, fᵧ = x².
> 3. Sonra x = t+1 ve y = t²’nin t türevleri: x′ = 1, y′ = 2t.
> 4. Her kanalı çarpıp topla: dz/dt = (2xy)·1+(x²)·2t.
> 5. t = 1 anında önce x = 2, y = 1 bul. Yalnız t yerine 1 yazıp x,y’yi bırakmak işlemi tamamlamaz.
> 6. Yerleştir: 2·2·1 + 2²·2·1 = 4+8 = 12.
> 7. Kontrol: z(t) = (t+1)²t² doğrudan türevlenirse yine t = 1 için 12 çıkar.
> 
> **Sonuç:** dz/dt | t=1 = 12

### Ö3. Orijinde tanımdan kısmi türev ve süreksizlik
f(x,y) = xy/(x²+y²) ((x,y)≠(0,0)), f(0,0) = 0 için fₓ(0,0) ve fᵧ(0,0) değerlerini bul; sürekliliği ve diferansiyellenebilirliği yorumla.
$$
f_x(0,0)=\lim_{h\to0}\frac{0-0}{h}=0,\quad f_y(0,0)=0,\qquad \lim_{x\to0}f(x,x)=\frac12\ne 0
$$

> [!example]- Çözüm
> 1. Tanım gereği fₓ(0,0) = lim[h→0] (f(h,0)−f(0,0))/h. h ≠ 0 için f(h,0) = 0/h² = 0 olduğundan fₓ(0,0) = 0.
> 2. Simetriyle fᵧ(0,0) = lim[k→0] (f(0,k)−f(0,0))/k = 0 bulunur.
> 3. Süreklilik kontrolü: y = x yolunda x ≠ 0 için f(x,x) = x²/(2x²) = 1/2 → 1/2 ≠ f(0,0) = 0.
> 4. Fonksiyon orijinde sürekli olmadığından diferansiyellenebilir de değildir.
> 
> **Sonuç:** fₓ(0,0) = 0, fᵧ(0,0) = 0; ancak orijinde süreksiz ve diferansiyellenemez.

### Ö4. Ağaç diyagramıyla iki parametreli zincir
z = eˣ sin y, x = s t², y = s² t için s = 0, t = 1 noktasında ∂z/∂s ve ∂z/∂t değerlerini bul.
$$
\left.\frac{\partial z}{\partial s}\right|_{(0,1)}=f_x(0,0)x_s+f_y(0,0)y_s=0\cdot1+1\cdot0=0,\qquad \left.\frac{\partial z}{\partial t}\right|_{(0,1)}=0
$$

> [!example]- Çözüm
> 1. Önce (s,t) = (0,1) için ara koordinatları bul: x = 0·1² = 0 ve y = 0²·1 = 0.
> 2. Dış türevler: fₓ = eˣ sin y, fᵧ = eˣ cos y ⇒ (0,0) noktasında fₓ = 0 ve fᵧ = 1.
> 3. İç türevler: xₛ = t² = 1, yₛ = 2st = 0; xₜ = 2st = 0, yₜ = s² = 0.
> 4. Zincir kuralıyla ∂z/∂s = 0·1 + 1·0 = 0 ve ∂z/∂t = 0·0 + 1·0 = 0 hesaplanır.
> 
> **Sonuç:** ∂z/∂s = 0 ve ∂z/∂t = 0

### Ö5. Üç değişkenli kapalı denklemde sadeleşen kısmi türevler · _orta_
e^z = xyz denklemiyle kapalı olarak tanımlanan z = z(x,y) fonksiyonu için ∂z/∂x ve ∂z/∂y kısmi türevlerini bul (x, y ≠ 0 ve z ≠ 1).
$$
\begin{aligned}
F(x,y,z)&=e^z-xyz=0\ \Longrightarrow\ F_x=-yz,\quad F_y=-xz,\quad F_z=e^z-xy=xy(z-1) \\
\frac{\partial z}{\partial x}&=-\frac{F_x}{F_z}=\frac{yz}{xy(z-1)}=\frac{z}{x(z-1)},\qquad \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}=\frac{xz}{xy(z-1)}=\frac{z}{y(z-1)}
\end{aligned}
$$

> [!example]- Çözüm
> 1. Denklemi F(x,y,z) = e^z − xyz = 0 biçiminde tek tarafa topla.
> 2. Üç birinci mertebe kısmi türevi hesapla: Fₓ = −yz, Fᵧ = −xz ve F_z = e^z − xy.
> 3. Yüzey üzerindeki e^z = xyz eşitliğini paydada yerine koyarak F_z = xyz − xy = xy(z − 1) biçiminde çarpanlara ayır.
> 4. Kapalı türev formüllerini ∂z/∂x = −Fₓ/F_z ve ∂z/∂y = −Fᵧ/F_z şeklinde uygula ve ortak çarpanları sadeleştir.
> 
> **Sonuç:** ∂z/∂x = z / (x(z − 1)) ve ∂z/∂y = z / (y(z − 1))

### Ö6. Kutupsal koordinatlarda Laplace operatörü (2. mertebe zincir kuralı) · _zor_
u(x,y) iki kez sürekli türevlenebilir bir fonksiyon ve x = r cos θ, y = r sin θ olmak üzere u_{rr} + (1/r) u_r + (1/r²) u_{θθ} = u_{xx} + u_{yy} özdeşliğini türet.
$$
\begin{aligned}
u_r&=u_x\cos\theta+u_y\sin\theta,\qquad u_\theta=-r u_x\sin\theta+r u_y\cos\theta \\
u_{rr}&=u_{xx}\cos^2\theta+2u_{xy}\sin\theta\cos\theta+u_{yy}\sin^2\theta \\
\frac{1}{r^2}u_{\theta\theta}&=-\frac{1}{r}u_r+u_{xx}\sin^2\theta-2u_{xy}\sin\theta\cos\theta+u_{yy}\cos^2\theta \\
u_{rr}&+\frac{1}{r}u_r+\frac{1}{r^2}u_{\theta\theta}=u_{xx}(\cos^2\theta+\sin^2\theta)+u_{yy}(\sin^2\theta+\cos^2\theta)=u_{xx}+u_{yy}
\end{aligned}
$$

> [!example]- Çözüm
> 1. Birinci mertebe zincir kuralıyla u_r = u_x cos θ + u_y sin θ ve u_θ = −r u_x sin θ + r u_y cos θ türevlerini yaz.
> 2. u_r ifadesini r’ye göre tekrar türetirken cos θ ve sin θ sabit kalır; Clairaut teoremi (u_{xy} = u_{yx}) ile u_{rr} = u_{xx} cos²θ + 2u_{xy} sin θ cos θ + u_{yy} sin²θ elde edilir.
> 3. u_θ ifadesini θ’ya göre türetirken hem trig katsayılarına çarpım kuralını hem u_x, u_y’ye zincir kuralını uygula: u_{θθ} = −r u_r + r²(u_{xx} sin²θ − 2u_{xy} sin θ cos θ + u_{yy} cos²θ).
> 4. u_{θθ} eşitliğini r²’ye bölüp u_{rr} + (1/r) u_r ile topladığında −(1/r)u_r ve ±2u_{xy} sin θ cos θ terimleri sadeleşir, geriye u_{xx} + u_{yy} kalır.
> 
> **Sonuç:** u_{rr} + (1/r) u_r + (1/r²) u_{θθ} = u_{xx} + u_{yy}

## 📝 Test soruları (12)
### T1. f(x,y) = x²y + sin y için fₓ nedir? · _kolay_
A) x² + cos y  
B) 2x + cos y  
C) 2xy  
D) 2xy + cos y

> [!success]- Cevap
> **C) 2xy** — x'e göre türevde y sabittir. x²y'nin türevi 2xy, sin y'nin türevi ise 0'dır.

### T2. f(x,y) = x²y³ için fₓᵧ hangisidir? · _kolay_
A) 6xy²  
B) 2xy³  
C) 3x²y²  
D) 6x²y

> [!success]- Cevap
> **A) 6xy²** — Önce x'e göre türev: fₓ = 2xy³. Sonra y'ye göre türev: fₓᵧ = 6xy².

### T3. z = x+y², x = t², y = 3t için t = 1'de dz/dt kaçtır? · _orta_
A) 8  
B) 10  
C) 18  
D) 20

> [!success]- Cevap
> **D) 20** — dz/dt = 1·2t + 2y·3 = 2t+18t = 20t. t = 1 için 20 bulunur. Doğrudan z = 10t² de aynı sonucu verir.

### T4. x²+y²+z² = 14 üzerinde (1,2,3) noktasında, y sabitken zₓ kaçtır? · _orta_
A) 1/3  
B) −1/3  
C) −2/3  
D) −3

> [!success]- Cevap
> **B) −1/3** — 2x + 2z·zₓ = 0, dolayısıyla zₓ = −x/z. Noktada −1/3 bulunur; z = 3 sıfır olmadığı için formül kullanılabilir.

### T5. Parçalı bir f(x,y) fonksiyonu için fₓ(0,0) ve fᵧ(0,0) sonlu olarak mevcutsa hangisi kesinlikle doğrudur? · _zor_
A) Fonksiyon (0,0)’da süreklidir.  
B) Fonksiyon (0,0)’da diferansiyellenebilirdir.  
C) Sadece eksen yönlerindeki limit türevleri mevcuttur; süreklilik garanti değildir.  
D) fₓᵧ(0,0) = fᵧₓ(0,0) olur.

> [!success]- Cevap
> **C) Sadece eksen yönlerindeki limit türevleri mevcuttur; süreklilik garanti değildir.** — Kısmi türevler yalnızca x ve y eksenleri boyunca alınan limitlerdir. Parçalı fonksiyonlarda fₓ ve fᵧ var olduğu hâlde y = x yolu boyunca süreksizlik bulunabilir.

### T6. w = f(x,y) ve x = u² − v², y = 2uv için ∂w/∂u ifadesi hangisidir? · _zor_
A) 2u fₓ + 2v fᵧ  
B) 2u fₓ − 2v fᵧ  
C) −2v fₓ + 2u fᵧ  
D) fₓ + fᵧ

> [!success]- Cevap
> **A) 2u fₓ + 2v fᵧ** — x_u = 2u ve y_u = 2v. Zincir kuralıyla ∂w/∂u = fₓ x_u + fᵧ y_u = 2u fₓ + 2v fᵧ.

### T7. f(x,y) = e^(2x) cos(3y) fonksiyonunun (0, 0) noktasındaki fᵧ(0, 0) kısmi türevi kaçtır? · _kolay_
A) 2  
B) −3  
C) 3  
D) 0

> [!success]- Cevap
> **D) 0** — x sabit tutulup y’ye göre türev alındığında fᵧ(x,y) = −3 e^(2x) sin(3y) olur. (0,0) noktasında sin 0 = 0 olduğundan fᵧ(0,0) = 0’dır.

### T8. f(x,y) = x⁴ − 3x²y + 5y³ fonksiyonu için fₓₓ(x,y) aşağıdakilerden hangisidir? · _kolay_
A) 12x² − 3y  
B) 12x² − 6y  
C) 4x³ − 6xy  
D) 12x² + 30y

> [!success]- Cevap
> **B) 12x² − 6y** — İlk türev fₓ = 4x³ − 6xy’dir. Tekrar x’e göre kısmi türev alındığında fₓₓ = 12x² − 6y elde edilir.

### T9. z = x²y − y³ fonksiyonunda x = 2s + t ve y = s − t ise s = 1, t = 0 noktasında ∂z/∂t kaçtır? · _orta_
A) 3  
B) 5  
C) 9  
D) −3

> [!success]- Cevap
> **A) 3** — s = 1, t = 0 için x = 2, y = 1. zₓ = 2xy = 4, zᵧ = x² − 3y² = 1, ∂x/∂t = 1 ve ∂y/∂t = −1 olduğundan ∂z/∂t = 4·1 + 1·(−1) = 3 bulunur.

### T10. x²y + 2yz² + xz = 4 kapalı denkleminin (1, 1, 1) noktası civarında tanımladığı z(x,y) için ∂z/∂x kaçtır? · _orta_
A) 3/5  
B) −5/3  
C) −3/5  
D) 5/3

> [!success]- Cevap
> **C) −3/5** — F(x,y,z) = x²y + 2yz² + xz − 4 = 0 için (1,1,1)’de Fₓ = 2xy + z = 3 ve F_z = 4yz + x = 5’tir. Kapalı türev formülünden ∂z/∂x = −Fₓ/F_z = −3/5 elde edilir.

### T11. f(x,y) = √|xy| fonksiyonunun (0, 0) noktasındaki davranışıyla ilgili hangisi doğrudur? · _zor_
A) Sürekli ve kısmi türevleri var olduğundan (0,0)’da diferansiyellenebilirdir  
B) (0,0)’da süreklidir ve fₓ(0,0) = fᵧ(0,0) = 0’dır, ancak diferansiyellenebilir değildir  
C) (0,0)’da süreksizdir ve kısmi türevleri yoktur  
D) fₓ(0,0) = 1/2 ve fᵧ(0,0) = 1/2 olup diferansiyellenebilirdir

> [!success]- Cevap
> **B) (0,0)’da süreklidir ve fₓ(0,0) = fᵧ(0,0) = 0’dır, ancak diferansiyellenebilir değildir** — 0 ≤ √|xy| ≤ √((x²+y²)/2) → 0 olduğundan süreklidir ve eksenlerde f = 0 olduğu için fₓ(0,0) = fᵧ(0,0) = 0’dır. Ancak y = x (x > 0) boyunca |f(x,y) − 0|/√(x²+y²) = 1/√2 ≠ 0 kaldığından diferansiyellenebilir değildir.

### T12. w = f(x − y, y − z, z − x) (f sürekli türevlenebilir) fonksiyonu için ∂w/∂x + ∂w/∂y + ∂w/∂z toplamı daima kaça eşittir? · _zor_
A) f_u + f_v + f_s  
B) 3(f_u + f_v + f_s)  
C) 1  
D) 0

> [!success]- Cevap
> **D) 0** — u = x − y, v = y − z, s = z − x yazılırsa zincir kuralıyla wₓ = f_u − f_s, wᵧ = −f_u + f_v ve w_z = −f_v + f_s olur; üçünün toplamı özdeş olarak 0’dır.
