---
ders: MAT3
modul: "[[MAT3-02 Vektörler ve uzay geometrisi]]"
tags: [mat3, sorular]
---
# Vektörler ve uzay geometrisi · Sorular ve örnekler

> Modül: [[MAT3-02 Vektörler ve uzay geometrisi]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (14)
### S1. Bir noktadan geçen ve bir doğruyu içeren düzlem
_⭐ Hocanın defter sorusu (öncelikli) · 4_

$P=(3,-1,0)$ noktasından geçen ve $x=3-t,\ y=1+t,\ z=-2+3t$ doğrusunu içeren düzlemin denklemini bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Doğrudan bir nokta ve bir doğrultu al.** $t=0$ için $A=(3,1,-2)$. Parametrenin $x,y,z$ denklemlerindeki katsayıları doğrultu vektörünü verir. Böylece doğru üzerindeki her nokta $A+t\mathbf d$ biçiminde yazılır ve $\mathbf d=(-1,1,3)$ olur.
> 2. **Düzlemde ikinci bir doğrultu bul.** Aranan düzlem hem $A$’yı hem $P$’yi içerdiği için $\overrightarrow{AP}$ bu düzlemde uzanır.
>    
>    $$
>    \overrightarrow{AP}=(3-3,\,-1-1,\,0-(-2))=(0,-2,2).
>    $$
>    
>    $\mathbf d$’nin ilk bileşeni $-1$, $\overrightarrow{AP}$’nin ilk bileşeni $0$. İkinci vektör sıfırdan farklı olduğundan bu iki vektör paralel değildir ve düzlemin iki bağımsız doğrultusunu verir.
> 3. **Normal vektörü hesapla.** Vektörel çarpım iki doğrultuya da diktir. Bileşenleri sırayla yazalım.
>    
>    $$
>    \begin{aligned}
>    \mathbf d\times\overrightarrow{AP}
>    &=\bigl(1\cdot2-3(-2),\ 3\cdot0-(-1)\cdot2,\ (-1)(-2)-1\cdot0\bigr)\\
>    &=(8,2,2).
>    \end{aligned}
>    $$
>    
>    Vektörü 2’ye bölüp aynı doğrultudaki $\mathbf n=(4,1,1)$ normalini kullanabiliriz.
> 4. **Nokta-normal denklemini kur.** Düzlemin üzerindeki genel nokta $X=(x,y,z)$ ise $X-P=(x-3,y+1,z)$ vektörü normale diktir. İç çarpımı sıfıra eşitleyip aç.
>    
>    $$
>    \mathbf n\cdot(X-P)=4(x-3)+(y+1)+z=4x+y+z-11=0.
>    $$
>    
> 5. **Noktayı ve doğrunun tamamını doğrula.** $P$ için $4\cdot3-1+0=11$. Doğrunun parametreli koordinatlarını yerine koyunca $4(3-t)+(1+t)+(-2+3t)=11+(-4+1+3)t=11$ elde edilir. Eşitlik her $t$ için sağlanır.
> 
> **Cevap:** 
> $$
> 4x+y+z=11.
> $$
> 

---

### S2. İki noktadan geçen ve başka bir düzleme dik olan düzlem
_⭐ Hocanın defter sorusu (öncelikli) · 5_

$P=(1,2,3)$ ve $Q=(3,2,1)$ noktalarından geçen ve $4x-y+2z=7$ düzlemine dik olan düzlemin denklemini bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Normalin hangi vektörlere dik olması gerektiğini belirle.** Aranan düzlem $P$ ve $Q$’dan geçtiği için $\overrightarrow{PQ}=Q-P=(3-1,2-2,1-3)=(2,0,-2)$ düzlemde uzanır. Verilen düzlemin normalini $x,y,z$ katsayılarından okuruz. Bu normal $\mathbf n_2=(4,-1,2)$. İki düzlemin dik olması, normallerinin dik olması demektir. Bu yüzden aranan normal hem $\overrightarrow{PQ}$’ya hem $\mathbf n_2$’ye dik olmalıdır.
> 2. **İki diklik koşulunu vektörel çarpımla sağla.** İki vektör paralel olmadığından çarpımları sıfırdan farklıdır. Aradığımız normalin bir katını verir.
>    
>    $$
>    \begin{aligned}
>    \mathbf n_2\times\overrightarrow{PQ}
>    &=\bigl((-1)(-2)-2\cdot0,\ 2\cdot2-4(-2),\ 4\cdot0-(-1)\cdot2\bigr)\\
>    &=(2,12,2)=2(1,6,1).
>    \end{aligned}
>    $$
>    
>    Normal olarak $\mathbf n=(1,6,1)$ al.
> 3. **Nokta-normal denklemini yaz.** $P$’yi ve $\mathbf n$’yi nokta-normal formuna yerleştir.
>    
>    $$
>    (x-1)+6(y-2)+(z-3)=0
>    \quad\Longleftrightarrow\quad x+6y+z=16.
>    $$
>    
> 4. **Üç koşulu da kontrol et.** $P$ için $1+6\cdot2+3=16$, $Q$ için $3+6\cdot2+1=16$. Ayrıca $(1,6,1)\cdot(4,-1,2)=4-6+2=0$. İki nokta düzlemdedir ve normaller birbirine diktir.
> 
> **Cevap:** 
> $$
> x+6y+z=16.
> $$
> 

---

### S3. Doğruyu içeren düzlem ve orijine uzaklık
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Öncelikli soru tipleri · TAHMİN 04_  
Defter · 4 ve 5. sorular · Defterde doğrudan örneği var. Düzlemi kurduktan sonra normal vektörle kısa bir uzaklık alt sorusu eklenebilir.

$P=(0,1,1)$ noktasından geçen ve $(x,y,z)=(1,0,2)+t(1,2,-1)$ doğrusunu içeren düzlemi bulun. Orijinin bu düzleme uzaklığını hesaplayın.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **İki doğrultuyu belirle.** $A=(1,0,2),\mathbf d=(1,2,-1)$. $P-A=(-1,1,-1)$. Bu iki vektör birbirinin katı değildir.
> 2. **Normali hesapla.** 
>    $$
>    \mathbf d\times(P-A)=(2(-1)-(-1)1,\ (-1)(-1)-1(-1),\ 1\cdot1-2(-1))=(-1,2,3).
>    $$
>    
> 3. **Nokta-normal denklemini kur.** $-(x-0)+2(y-1)+3(z-1)=0$. Böylece $-x+2y+3z=5$.
> 4. **Uzaklığı hesapla.** Normalin uzunluğu $\sqrt{1+4+9}=\sqrt{14}$. Orijinde sol taraf sıfırdır, bu yüzden uzaklık $5/\sqrt{14}$.
> 5. **Doğrunun tamamını kontrol et.** Yerine koyunca $-(1+t)+2(2t)+3(2-t)=5$, t terimleri yok olur. P için $0+2+3=5$. Normalin $\mathbf d$ ile iç çarpımı $-1+4-3=0$.
> 
> **Cevap:** 
> $$
> -x+2y+3z=5,\qquad d(O,\Pi)=\frac5{\sqrt{14}}.
> $$
> 

---

### S4. Uzay eğrisinde hız ve teğet doğru
_Sınav tahmini / benzer alıştırma · Sınav tahmini · Kapsamı tamamlayan soru tipleri · TAHMİN 08_  
Kayıtlı ders planı · 2. hafta · Kayıtlı ders planını tamamlayan örnek. Doğru denklemi bilgisi vektör değerli fonksiyonun türeviyle birleştirilebilir.

$\mathbf r(t)=(t^2,2t,t^3)$ için $t=1$ anındaki hız vektörünü, sürati, birim teğeti ve teğet doğruyu bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Eğri noktasını hesapla.** $\mathbf r(1)=(1,2,1)$. Doğru bu noktadan geçmelidir.
> 2. **Bileşenleri ayrı türet.** $\mathbf r'(t)=(2t,2,3t^2)$. $t=1$ için $\mathbf v=(2,2,3)$, sıfır vektörü olmadığı için teğet yönü geçerlidir.
> 3. **Sürati bul.** $\|\mathbf v\|=\sqrt{2^2+2^2+3^2}=\sqrt{17}$. Bu bir skaler büyüklüktür.
> 4. **Birim teğeti yaz.** $\mathbf T=(2,2,3)/\sqrt{17}$. Uzunluğunun karesi $(4+4+9)/17=1$, yani doğru normalize edildi.
> 5. **Teğet doğruyu yeni parametreyle kur.** 
>    $$
>    (x,y,z)=(1,2,1)+s(2,2,3).
>    $$
>    $s=0$ eğri noktasını verir. Eğrinin yakın noktasının ilk derece açılımı da $\mathbf r(1+h)=\mathbf r(1)+h\mathbf r'(1)+O(h^2)$ olduğundan yön seçimi doğrulanır.
> 
> **Cevap:** $\mathbf v=(2,2,3),\ |\mathbf v|=\sqrt{17},\ \mathbf T=(2,2,3)/\sqrt{17}$; teğet doğru $(1,2,1)+s(2,2,3)$.

---

### S5. Bir doğruyu içeren yeni düzlem
_Sınav tahmini / benzer alıştırma · Doğru, nokta ve diklik koşuluyla düzlem · AI 09_  
Defter · 4 — Bir noktadan geçen ve bir doğruyu içeren düzlem

$P=(2,0,3)$ noktasından geçen ve $x=1+2t,\ y=-1+t,\ z=2-t$ doğrusunu içeren düzlemin denklemini bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Doğrudan bir nokta ve yön oku.** $t=0$ için $A=(1,-1,2)$. t katsayıları $\mathbf d=(2,1,-1)$ doğrultusunu verir. Doğru $A+t\mathbf d$ biçimindedir.
> 2. **İkinci düzlem vektörünü oluştur.** $\overrightarrow{AP}=P-A=(1,1,1)$. Bu vektör $\mathbf d$’nin katı değildir. Örneğin ikinci bileşen aynı katsayıyı 1 gerektirirken ilk bileşenler 1 ve 2’dir. Dolayısıyla iki bağımsız doğrultu elde ettik.
> 3. **Vektörel çarpımı hesapla.** 
>    $$
>    \mathbf n=\mathbf d\times\overrightarrow{AP}=\bigl(1\cdot1-(-1)\cdot1,\ (-1)\cdot1-2\cdot1,\ 2\cdot1-1\cdot1\bigr)=(2,-3,1).
>    $$
>    İkinci bileşendeki işarete dikkat et.
> 4. **P noktasından denklemi kur.** 
>    $$
>    2(x-2)-3(y-0)+(z-3)=0.
>    $$
>    Sabitleri toplayınca $2x-3y+z-7=0$, yani $2x-3y+z=7$.
> 5. **Noktayı, yönü ve doğrunun tamamını kontrol et.** P için $4+3=7$. Normal ile doğrultunun iç çarpımı $4-3-1=0$. Parametrik koordinatları yazınca $2(1+2t)-3(-1+t)+(2-t)=7+(4-3-1)t=7$. Böylece bütün doğru düzlemdedir.
> 
> **Cevap:** 
> $$
> 2x-3y+z=7.
> $$
> 

---

### S6. Normal vektörü sadeleştirerek düzlem bulma
_Sınav tahmini / benzer alıştırma · Doğru, nokta ve diklik koşuluyla düzlem · AI 10_  
Defter · 4 — Bir noktadan geçen ve bir doğruyu içeren düzlem

$P=(-1,2,1)$ noktasından geçen ve $x=2+t,\ y=-2t,\ z=-1+2t$ doğrusunu içeren düzlemin denklemini bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Doğrunun verilerini ayır.** $t=0$ için $A=(2,0,-1)$ ve t katsayılarından $\mathbf d=(1,-2,2)$. Verilen P noktasına giden vektör $\overrightarrow{AP}=(-1-2,2-0,1-(-1))=(-3,2,2)$.
> 2. **Tek bir düzlem bulunduğunu denetle.** $\overrightarrow{AP}$, $\mathbf d$’ye paralel değildir. İlk bileşen katsayısı $-3$ olsaydı ikinci bileşen 6 olmalıydı, oysa 2. Bu nedenle P doğru üzerinde değildir ve doğru ile P tek bir düzlem belirler.
> 3. **Normal vektörü hesapla ve küçült.** 
>    $$
>    \mathbf d\times\overrightarrow{AP}=((-2)2-2\cdot2,\ 2(-3)-1\cdot2,\ 1\cdot2-(-2)(-3))=(-8,-8,-4).
>    $$
>    $-4$’e bölerek $\mathbf n=(2,2,1)$ seçebiliriz.
> 4. **Nokta-normal formunu aç.** 
>    $$
>    2(x+1)+2(y-2)+(z-1)=0.
>    $$
>    Sol taraftaki sabit $2-4-1=-3$, dolayısıyla $2x+2y+z=3$.
> 5. **Sonucu yerine koyarak doğrula.** P için $-2+4+1=3$. Doğru için $2(2+t)+2(-2t)+(-1+2t)=3+(2-4+2)t=3$. Parametre yok olduğundan doğru bütünüyle düzlemdedir. Ayrıca $\mathbf n\cdot\mathbf d=2-4+2=0$.
> 
> **Cevap:** 
> $$
> 2x+2y+z=3.
> $$
> 

---

### S7. İki noktayı içeren dik düzlem
_Sınav tahmini / benzer alıştırma · Doğru, nokta ve diklik koşuluyla düzlem · AI 11_  
Defter · 5 — İki noktadan geçen ve başka bir düzleme dik olan düzlem

$P=(1,-1,2)$ ve $Q=(3,0,1)$ noktalarından geçen, $x+2y+3z=5$ düzlemine dik düzlemin denklemini bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Verilen düzlemin normalini oku.** x, y, z katsayıları $\mathbf n_2=(1,2,3)$ verir. Sağdaki 5 sabiti düzlemin yerini belirler; diklik için yalnız normal yönü gerekir.
> 2. **İki nokta arasındaki doğrultuyu bul.** $\overrightarrow{PQ}=Q-P=(2,1,-1)$. Aranan normalin bu vektöre dik olması, P’den geçen düzlemin Q’yu da içermesini sağlar.
> 3. **İki vektöre ortak dik yönü hesapla.** 
>    $$
>    \mathbf n_2\times\overrightarrow{PQ}=(2(-1)-3\cdot1,\ 3\cdot2-1(-1),\ 1\cdot1-2\cdot2)=(-5,7,-3).
>    $$
>    İşareti değiştirip $\mathbf n=(5,-7,3)$ alalım.
> 4. **P ile düzlemi yaz.** 
>    $$
>    5(x-1)-7(y+1)+3(z-2)=0.
>    $$
>    Sabit terim $-5-7-6=-18$, dolayısıyla $5x-7y+3z=18$.
> 5. **Her koşulu ayrı doğrula.** P için $5+7+6=18$, Q için $15+0+3=18$. Normallerin iç çarpımı $(5,-7,3)\cdot(1,2,3)=5-14+9=0$. Böylece iki nokta üzerinde olma ve dik olma koşulları birlikte sağlanır.
> 
> **Cevap:** 
> $$
> 5x-7y+3z=18.
> $$
> 

---

### S8. Diklik koşulunu iç çarpımla doğrulama
_Sınav tahmini / benzer alıştırma · Doğru, nokta ve diklik koşuluyla düzlem · AI 12_  
Defter · 5 — İki noktadan geçen ve başka bir düzleme dik olan düzlem

$P=(0,2,-1)$ ve $Q=(1,0,2)$ noktalarından geçen, $2x-y+z=4$ düzlemine dik düzlemi bulun.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **İki temel vektörü yaz.** Verilen düzlemin normali $\mathbf n_2=(2,-1,1)$. Noktaların farkı $\overrightarrow{PQ}=(1,-2,3)$. Aranan normalin bu ikisine de dik olması gerekir.
> 2. **Vektörel çarpımı al.** 
>    $$
>    \mathbf n_2\times\overrightarrow{PQ}=((-1)3-1(-2),\ 1\cdot1-2\cdot3,\ 2(-2)-(-1)1)=(-1,-5,-3).
>    $$
>    Eşdeğer normal $\mathbf n=(1,5,3)$ olarak seçilebilir.
> 3. **Normalin iki dikliğini kontrol et.** $\mathbf n\cdot\mathbf n_2=2-5+3=0$ ve $\mathbf n\cdot\overrightarrow{PQ}=1-10+9=0$. Vektör sıfırdan farklı olduğundan geçerli bir düzlem normalidir.
> 4. **Konumu P ile belirle.** 
>    $$
>    1(x-0)+5(y-2)+3(z+1)=0.
>    $$
>    Açınca $x+5y+3z-7=0$. Denklem $x+5y+3z=7$.
> 5. **İkinci noktayı da denetle.** P için $0+10-3=7$, Q için $1+0+6=7$. Önceden doğruladığımız normal dikliği de korunduğu için bütün koşullar sağlanmıştır. Verilen düzlemin 4 sabitini aranan düzleme taşımamız gerekmiyordu.
> 
> **Cevap:** 
> $$
> x+5y+3z=7.
> $$
> 

---

### S9. Verilen noktayı ve kesişim doğrusunu içeren düzlem
_Başka üniversite sınav/arşiv sorusu · UBC · §1.4, 10(b)_  
[UBC CLP-3 · §1.4 alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_planes_3d.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$A=(2,3,4)$ noktasını ve $x+y=1,\ x+2y+z=3$ düzlemlerinin ortak doğrusunu içeren düzlemi bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Ortak doğru üzerinde bir nokta seç.** $y=0$ alırsak ilk düzlem $x=1$, ikinci düzlem $z=2$ verir. Dolayısıyla $B=(1,0,2)$ ortak doğru üzerindedir.
> 2. **Doğrunun yönünü iki normalden çıkar.** Doğru iki düzlemde de uzandığından yönü $(1,1,0)$ ve $(1,2,1)$ normallerinin ikisine de diktir. Vektörel çarpımları $\mathbf d=(1,-1,1)$. Aranan düzlem ayrıca $\overrightarrow{BA}=(1,3,2)$ yönünü içerir.
> 3. **Aranan düzlemin normalini bul.** $\mathbf d\times\overrightarrow{BA}=(-2-3,\ 1-2,\ 3+1)=(-5,-1,4)$. İşareti ters çevirip $\mathbf n=(5,1,-4)$ kullan. $A$ noktasına göre denklem
>    
>    $$
>    5(x-2)+(y-3)-4(z-4)=0
>    \quad\Longleftrightarrow\quad 5x+y-4z=-3.
>    $$
>    
> 4. **Tüm doğruyu kontrol et.** Ortak doğrunun genel noktası $B+t\mathbf d=(1+t,-t,2+t)$. Denklemde sol taraf $5(1+t)-t-4(2+t)=-3$. Ayrıca $A$ için $10+3-16=-3$.
> 
> **Cevap:** $5x+y-4z=-3$.

---

### S10. Kesişim doğrusundan geçen düzlem ailesi
_Başka üniversite sınav/arşiv sorusu · UBC · §1.4, 15_  
[UBC CLP-3 · §1.4 alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_planes_3d.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$P=(-2,0,1)$ noktasından ve $2x+3y-z=0$ ile $x-4y+2z=-5$ düzlemlerinin kesişiminden geçen düzlemi bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **İki denklemi sıfıra eşitle.** $F=2x+3y-z$, $G=x-4y+2z+5$ olsun. Kesişim doğrusu boyunca $F=G=0$. Bu yüzden $F+\lambda G=0$ biçimindeki her düzlem ortak doğruyu içerir.
> 2. **Verilen noktayı kullan.** $F(P)=2(-2)+3(0)-1=-5$, $G(P)=-2-4(0)+2(1)+5=5$. $P$ de düzlemde olsun diye $-5+5\lambda=0$ yaz. Buradan $\lambda=1$.
> 3. **Katsayıları topla.** $F+G=(2+1)x+(3-4)y+(-1+2)z+5=3x-y+z+5$. Dolayısıyla $3x-y+z=-5$.
> 4. **Denklemi doğrula.** $P$ için $3(-2)-0+1=-5$. Kesişimde ilk denklemin sol tarafı 0, ikinci denklemin sol tarafı $-5$. Toplamları her ortak noktada $-5$ eder. $P$ ortak doğru üzerinde olmadığından bu doğruyla birlikte tek düzlemi belirler.
> 
> **Cevap:** $3x-y+z=-5$.

---

### S11. Doğru-düzlem kesişimi ve düzlemin tarafları
_Başka üniversite sınav/arşiv sorusu · MIT · 2006 Deneme Finali A, 2_  
[MIT 18.02 · 2006 Deneme Finali A](https://ocw.mit.edu/courses/18-02-multivariable-calculus-spring-2006/8b58cfd68a0128cd3567446795af1f6d_pracfinala.pdf) · [MIT 18.02 · Deneme Finali A çözümleri](https://ocw.mit.edu/courses/18-02-multivariable-calculus-spring-2006/585d5c7040c9089f65aa80c600a69223_pracfinalasol.pdf)

$P_1=(-1,2,-1)$ ve $P_2=(1,4,0)$ noktalarından geçen doğrunun $3x-2y+z=1$ ile kesişimini bul. $P_2$ ile orijin düzlemin aynı tarafında mı?

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Doğruyu parametreleştir.** $\mathbf d=P_2-P_1=(2,2,1)$. Dolayısıyla $x=-1+2t,\ y=2+2t,\ z=-1+t$. $t=0$ ilk noktayı, $t=1$ ikinci noktayı verir.
> 2. **Düzlem koşulunu uygula.** Sol tarafa doğru denklemini koyunca $3(-1+2t)-2(2+2t)+(-1+t)=-8+3t$. Bunu 1’e eşitle ve $t=3$ bul. Katsayı 3 sıfırdan farklı olduğundan kesişim tektir.
> 3. **Kesişimi yerine koyarak doğrula.** $t=3$ için $(5,8,2)$. Düzlem denklemi $15-16+2=1$ ile sağlanır. $3>1$ olduğundan kesişim $P_2$’nin ötesinde, doğrunun uzantısındadır.
> 4. **Tarafları işaretle karşılaştır.** $F(x,y,z)=3x-2y+z-1$ düzlem üzerinde 0’dır. Düzlemin iki açık tarafında işaretleri farklıdır. $F(P_2)=3-8-1=-6$, $F(0,0,0)=-1$. İkisi de negatif olduğundan aynı taraftadır.
> 
> **Cevap:** Kesişim $(5,8,2)$. $P_2$ ve orijin aynı taraftadır.

---

### S12. Spiralde hız, sürat ve konumla yapılan açı
_Başka üniversite sınav/arşiv sorusu · MIT · 2006 Deneme Finali A, 4_  
[MIT 18.02 · 2006 Deneme Finali A](https://ocw.mit.edu/courses/18-02-multivariable-calculus-spring-2006/8b58cfd68a0128cd3567446795af1f6d_pracfinala.pdf) · [MIT 18.02 · Deneme Finali A çözümleri](https://ocw.mit.edu/courses/18-02-multivariable-calculus-spring-2006/585d5c7040c9089f65aa80c600a69223_pracfinalasol.pdf)

$x=e^t\cos t,\ y=e^t\sin t$ eğrisinde hız vektörünü ve sürati bul. Hız vektörü ile konum vektörü arasındaki açının sabit olduğunu göster.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Hızı bileşenleriyle türet.** $\mathbf r(t)=e^t(\cos t,\sin t)$. Çarpım kuralı
>    
>    $$
>    \mathbf v(t)=e^t(\cos t-\sin t,\ \sin t+\cos t)
>    $$
>    
>    verir.
> 2. **Sürati normdan hesapla.** $(\cos t-\sin t)^2+(\sin t+\cos t)^2=2$. Bu yüzden $\|\mathbf v(t)\|=\sqrt2\,e^t$. Konum vektörünün normu $\|\mathbf r(t)\|=e^t$.
> 3. **Açıyı iç çarpımdan bul.** $\mathbf r\cdot\mathbf v=e^{2t}(\cos^2t+\sin^2t)=e^{2t}$, çünkü iki karışık terim ters işaretlidir. Dolayısıyla
>    
>    $$
>    \cos\alpha=\frac{\mathbf r\cdot\mathbf v}{\|\mathbf r\|\|\mathbf v\|}
>    =\frac{e^{2t}}{\sqrt2\,e^{2t}}=\frac1{\sqrt2}.
>    $$
>    
>    Böylece $\alpha=\pi/4$ her $t$ için aynıdır.
> 4. **Sonucu geometrik olarak kontrol et.** Hız, aynı büyüklükte iki dik bileşenin toplamıdır. Birincisi radyal $e^t(\cos t,\sin t)$, ikincisi dönme yönündeki $e^t(-\sin t,\cos t)$. İki bileşenin uzunluğu da $e^t$ olduğundan bileşke radyal yönle $45^\circ$ yapar.
> 
> **Cevap:** $\mathbf v=e^t(\cos t-\sin t,\sin t+\cos t)$, sürat $\sqrt2 e^t$, açı $\pi/4$.

---

### S13. Üç noktadan geçen düzleme uzaklık
_Başka üniversite sınav/arşiv sorusu · UBC · §1.4, 12*_  
[UBC CLP-3 · §1.4 alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_planes_3d.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$Q=(1,2,3)$ noktasının $A=(0,1,1)$, $B=(1,-1,3)$ ve $C=(2,0,-1)$ noktalarından geçen düzleme olan uzaklığını hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Düzlem içinde iki yön vektörü oluştur.** $A$’yı başlangıç seçerek $\overrightarrow{AB}=B-A=(1,-2,2)$ ve $\overrightarrow{AC}=C-A=(2,-1,-2)$ vektörlerini bul.
> 2. **Vektörel çarpımla normali bul.**
>    
>    $$
>    \overrightarrow{AB}\times\overrightarrow{AC}
>    =\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ 1&-2&2\\ 2&-1&-2\end{vmatrix}
>    =(4+2,\ -(-2-4),\ -1+4)=(6,6,3)=3(2,2,1).
>    $$
>    
>    Sadeleştirerek normali $\mathbf n=(2,2,1)$ seçebiliriz. Hem $\mathbf n\cdot\overrightarrow{AB}=0$ hem de $\mathbf n\cdot\overrightarrow{AC}=0$ sağlanır.
> 3. **Düzlem denklemini yaz ve üç noktayı doğrula.** $A=(0,1,1)$ üzerinden
>    
>    $$
>    2(x-0)+2(y-1)+1(z-1)=0\quad\Longleftrightarrow\quad 2x+2y+z=3.
>    $$
>    
>    Kontrol: $B$ için $2-2+3=3$, $C$ için $4+0-1=3$.
> 4. **Nokta–düzlem uzaklık formülünü uygula.** $\|\mathbf n\|=\sqrt{2^2+2^2+1^2}=\sqrt9=3$ olduğundan
>    
>    $$
>    D=\frac{|2(1)+2(2)+1(3)-3|}{\sqrt{2^2+2^2+1^2}}=\frac{|9-3|}{3}=2.
>    $$
>    
>    Alternatif kontrol: $\overrightarrow{AQ}=(1,1,2)$ ve $|\overrightarrow{AQ}\cdot\mathbf n|/\|\mathbf n\|=|2+2+2|/3=2$.
> 
> **Cevap:** Düzlem $2x+2y+z=3$, uzaklık $D=2$.

---

### S14. Parametrik uzay eğrisinin genel yay uzunluğu
_Başka üniversite sınav/arşiv sorusu · UBC · §1.6, 19*_  
[UBC CLP-3 · §1.6 alıştırmaları](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/sec_curves.html) · [UBC CLP-3 · Çözüm kitabı](https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/app_soln.html)

$0\le a\le b$ ve $m>0$ olmak üzere $\mathbf r(t)=(t^m,\ t^m,\ t^{3m/2})$ uzay eğrisinin $a\le t\le b$ aralığındaki yay uzunluğunu bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. **Hız vektörünü bileşen bileşen türet.** $t>0$ için
>    
>    $$
>    \mathbf r'(t)=\left(m t^{m-1},\ m t^{m-1},\ \frac{3m}{2}t^{\frac{3m}{2}-1}\right).
>    $$
>    
> 2. **Sürati ortak çarpanla sadeleştir.** Kareleri toplayıp $m^2t^{2m-2}$ parantezine al.
>    
>    $$
>    \|\mathbf r'(t)\|^2
>    =m^2t^{2m-2}+m^2t^{2m-2}+\frac{9m^2}{4}t^{3m-2}
>    =m^2t^{2m-2}\left(2+\frac{9}{4}t^m\right).
>    $$
>    
>    $m>0$ ve $t>0$ iken $m t^{m-1}>0$ olduğundan $\|\mathbf r'(t)\|=m t^{m-1}\sqrt{2+\tfrac{9}{4}t^m}$.
> 3. **$u$-dönüşümüyle integrali hesapla.** $u=2+\frac{9}{4}t^m$ seç. O zaman $du=\frac{9}{4}m t^{m-1}\,dt$, yani $m t^{m-1}\,dt=\frac{4}{9}\,du$. Yeni sınırlar $u(a)=2+\frac{9}{4}a^m$ ve $u(b)=2+\frac{9}{4}b^m$ olur ($0<m<1$ ve $a=0$ durumunda da genelleşmiş integral aynı dönüşümle yakınsaktır).
>    
>    $$
>    \begin{aligned}
>    L&=\int_{2+\frac{9}{4}a^m}^{2+\frac{9}{4}b^m}\frac{4}{9}u^{1/2}\,du
>    =\frac{4}{9}\cdot\frac{2}{3}\left[u^{3/2}\right]_{2+\frac{9}{4}a^m}^{2+\frac{9}{4}b^m}\\
>    &=\frac{8}{27}\left[\left(2+\frac{9}{4}b^m\right)^{3/2}-\left(2+\frac{9}{4}a^m\right)^{3/2}\right].
>    \end{aligned}
>    $$
>    
> 4. **Üst sınıra göre türevle sonucu doğrula.** Sonucun $b$’ye göre türevi $\frac{8}{27}\cdot\frac{3}{2}\bigl(2+\frac{9}{4}b^m\bigr)^{1/2}\cdot\frac{9}{4}m b^{m-1}=m b^{m-1}\sqrt{2+\frac{9}{4}b^m}=\|\mathbf r'(b)\|$ verir ve $b=a$ iken $L=0$ olur.
> 
> **Cevap:** $L=\dfrac{8}{27}\left[\left(2+\dfrac{9}{4}b^m\right)^{3/2}-\left(2+\dfrac{9}{4}a^m\right)^{3/2}\right].$

## 🧩 Çözümlü örnekler (7)
### Ö1. İki noktadan doğru
A = (1,−2,0) ve B = (3,1,−1) noktalarından geçen doğruyu yaz.

> [!example]- Çözüm
> 1. A ve B aynı doğru üzerinde. Önce A’dan B’ye hangi hareketle gidildiğini bulacağız.
> 2. B−A hesabını bileşen bileşen yap: 3−1 = 2, 1−(−2) = 3, −1−0 = −1. Doğrultu (2,3,−1).
> 3. Başlangıç olarak A’yı seç. Genel nokta, A’ya bu doğrultunun t katını ekleyerek elde edilir.
> 4. Bu yüzden (x,y,z) = (1,−2,0)+t(2,3,−1). t bütün gerçek sayıları alır.
> 5. Bileşen denklemleri x = 1+2t, y = −2+3t, z = −t biçimindedir.
> 6. Kontrol: t = 0 için A; t = 1 için B elde edilir. Negatif t, A’nın öbür tarafındaki noktaları verir.
> 
> **Sonuç:** (x,y,z) = (1,−2,0) + t(2,3,−1), t ∈ ℝ

### Ö2. Normalden düzleme
P = (2,−1,3) noktasından geçen ve n = (1,2,−2) normaline sahip düzlemi bul.

> [!example]- Çözüm
> 1. Verilen (1,2,−2) vektörü düzlem boyunca ilerleyen yön değildir; düzleme dik normaldir.
> 2. Düzlemdeki genel nokta (x,y,z) ile bilinen P arasındaki hareket (x−2,y+1,z−3). y+1 yazmamızın nedeni y−(−1) olmasıdır.
> 3. Bu hareket normalle dik olduğundan iç çarpımları sıfır: (x−2)+2(y+1)−2(z−3) = 0.
> 4. Parantezleri aç: x−2+2y+2−2z+6 = 0. Son terimin +6 olduğuna dikkat et.
> 5. Sabitleri topla; −2+2+6 = 6. Böylece x+2y−2z+6 = 0.
> 6. Kontrol: P = (2,−1,3) yazınca 2−2−6+6 = 0; ayrıca değişken katsayıları verilen normalle aynıdır.
> 
> **Sonuç:** x + 2y − 2z + 6 = 0

### Ö3. Bileşen bileşen belirli integral
∫[0,1] (2t, cos t, 1) dt vektör integralini hesapla.

> [!example]- Çözüm
> 1. Vektördeki üç bileşeni ayrı integre edeceğiz; hepsine aynı 0 ve 1 sınırları uygulanacak.
> 2. İlk bileşenin ilkel fonksiyonu t². Sınırları koy: 1²−0² = 1.
> 3. İkinci bileşenin ilkeli sin t. Sınırları koy: sin 1−sin 0 = sin 1. Burada 1 radyandır.
> 4. Üçüncü bileşenin ilkeli t. Sınırları koy: 1−0 = 1.
> 5. Üç sonucu aynı sırayla birleştir: (1,sin 1,1). Belirli integral olduğu için sonuca +C ekleme.
> 
> **Sonuç:** (1, sin 1, 1)

### Ö4. Nokta–düzlem uzaklığı ve normal
A(1,0,1), B(2,1,0), C(0,2,2) noktalarından geçen düzlemi ve Q(3,3,1) noktasının bu düzleme uzaklığını bul.
$$
\mathbf n=\overrightarrow{AB}\times\overrightarrow{AC}=(3,0,3)\parallel(1,0,1),\qquad x+z=2,\qquad d(Q,\Pi)=\frac{|3+1-2|}{\sqrt{1^2+1^2}}=\sqrt2
$$

> [!example]- Çözüm
> 1. Düzlem içinde iki bağımsız yön vektörü oluştur: AB = B − A = (1,1,−1) ve AC = C − A = (−1,2,1).
> 2. Normali vektörel çarpımla bul: n = AB × AC = (1·1−(−1)·2, −(1·1−(−1)(−1)), 1·2−1·(−1)) = (3, 0, 3).
> 3. Sade normal (1,0,1) ve A(1,0,1) noktasıyla düzlem: 1(x−1) + 0(y−0) + 1(z−1) = 0 ⇒ x + z = 2.
> 4. Q(3,3,1) noktasının x + 0y + z − 2 = 0 düzlemine uzaklığı d = |3 + 1 − 2|/√(1² + 0² + 1²) = 2/√2 = √2.
> 
> **Sonuç:** Düzlem x + z = 2; uzaklık √2

### Ö5. Helisin yay uzunluğu ve teğeti
r(t) = (cos t, sin t, t) eğrisinin t = π/2’deki teğet doğrusunu ve 0 ≤ t ≤ π aralığındaki yay uzunluğunu bul.
$$
\mathbf L(s)=\left(0,1,\frac\pi2\right)+s(-1,0,1),\qquad L=\int_0^\pi\sqrt{\sin^2t+\cos^2t+1}\,dt=\pi\sqrt2
$$

> [!example]- Çözüm
> 1. Konum: r(π/2) = (0, 1, π/2). Hız: r′(t) = (−sin t, cos t, 1) ⇒ r′(π/2) = (−1, 0, 1).
> 2. Teğet doğru parametrik olarak x = −s, y = 1, z = π/2 + s (s ∈ ℝ) biçimindedir.
> 3. Sürat ‖r′(t)‖ = √((−sin t)² + cos²t + 1²) = √(1 + 1) = √2 sabit çıkar.
> 4. 0 ≤ t ≤ π aralığında yay uzunluğu L = ∫[0,π] √2 dt = π√2 bulunur.
> 
> **Sonuç:** Teğet (−s, 1, π/2 + s); yay uzunluğu π√2

### Ö6. İki düzlemin kesişim doğrusu ve dar açısı · _orta_
Π₁: x + 2y − z = 3 ve Π₂: 2x − y + z = 1 düzlemlerinin kesişim doğrusunun parametrik denklemini ve aralarındaki dar açının kosinüsünü bul.
$$
\begin{aligned}
\mathbf d&=\mathbf n_1\times\mathbf n_2=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\1&2&-1\\2&-1&1\end{vmatrix}=(1,-3,-5) \\
\mathbf r(t)&=(1,1,0)+t(1,-3,-5)=(1+t,\;1-3t,\;-5t) \\
\cos\alpha&=\frac{|\mathbf n_1\cdot\mathbf n_2|}{\|\mathbf n_1\|\,\|\mathbf n_2\|}=\frac{|2-2-1|}{\sqrt{6}\,\sqrt{6}}=\frac16
\end{aligned}
$$

> [!example]- Çözüm
> 1. Düzlemlerin normal vektörlerini katsayılardan oku: n₁ = (1, 2, −1) ve n₂ = (2, −1, 1).
> 2. Kesişim doğrusu her iki düzlemin içinde olduğundan doğrultu vektörü her iki normale diktir: d = n₁ × n₂ = (1, −3, −5).
> 3. Doğru üzerinde bir ortak nokta bulmak için z = 0 seç; x + 2y = 3 ve 2x − y = 1 sisteminden x = 1, y = 1, yani P₀(1, 1, 0) bulunur.
> 4. Doğruyu P₀ + t d olarak yaz ve iki düzlem arasındaki dar açının kosinüsünü cos α = |n₁ · n₂| / (‖n₁‖ ‖n₂‖) ile hesapla.
> 
> **Sonuç:** (x, y, z) = (1 + t, 1 − 3t, −5t) ve cos α = 1/6

### Ö7. Aykırı iki doğru arasındaki en kısa uzaklık · _zor_
L₁: r₁(t) = (1 + t, 2t, 2) ve L₂: r₂(s) = (4, −2 + 2s, s) aykırı doğruları arasındaki en kısa uzaklığı hesapla.
$$
\begin{aligned}
\mathbf n&=\mathbf d_1\times\mathbf d_2=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\1&2&0\\0&2&1\end{vmatrix}=(2,-1,2),\qquad \|\mathbf n\|=\sqrt{4+1+4}=3 \\
\overrightarrow{P_1P_2}&=(3,-2,-2)\ \Longrightarrow\ \overrightarrow{P_1P_2}\cdot\mathbf n=6+2-4=4 \\
d(L_1,L_2)&=\frac{\bigl|\overrightarrow{P_1P_2}\cdot\mathbf n\bigr|}{\|\mathbf n\|}=\frac43
\end{aligned}
$$

> [!example]- Çözüm
> 1. Her iki doğrunun geçtiği birer nokta ve doğrultu vektörünü çıkar: P₁(1, 0, 2), d₁ = (1, 2, 0) ve P₂(4, −2, 0), d₂ = (0, 2, 1).
> 2. Doğrultular paralel olmadığından (ve kesişmediklerinden) iki doğruyu paralel düzlemlere yerleştiren ortak dik normali hesapla: n = d₁ × d₂ = (2, −1, 2).
> 3. Birinci doğrudan ikinci doğruya uzanan bağlantı vektörünü oluştur: P₁P₂ = P₂ − P₁ = (3, −2, −2).
> 4. En kısa uzaklık, P₁P₂ vektörünün birim normal n/‖n‖ üzerine skaler izdüşümü olan |P₁P₂ · n| / ‖n‖ değeridir.
> 
> **Sonuç:** 4/3 birim

## 📝 Test soruları (12)
### T1. u = (2,−1,3), v = (1,4,0) için u · v kaçtır? · _kolay_
A) 6  
B) 2  
C) −2  
D) −6

> [!success]- Cevap
> **C) −2** — İç çarpım bileşen çarpımlarının toplamıdır: 2·1 + (−1)·4 + 3·0 = −2.

### T2. 2x − y + 3z = 7 düzleminin bir normal vektörü hangisidir? · _kolay_
A) (2,−1,3)  
B) (2,1,3)  
C) (7,7,7)  
D) (1,2,0)

> [!success]- Cevap
> **A) (2,−1,3)** — Düzlem denkleminin x, y, z katsayıları normal vektörün bileşenleridir. Sıfır olmayan katları da normaldir.

### T3. r(t) = (t², 3t, 1) için t = 1 anındaki sürat kaçtır? · _orta_
A) 5  
B) √10  
C) 13  
D) √13

> [!success]- Cevap
> **D) √13** — r′(t) = (2t,3,0). t = 1 için hız (2,3,0), sürat ise bu vektörün normu √(4+9) = √13'tür.

### T4. (x,y,z) = (1,0,2) + t(0,−1,3) doğrusu boyunca hangi koordinat sabittir? · _kolay_
A) y = 0  
B) x = 1  
C) z = 2  
D) Hiçbiri

> [!success]- Cevap
> **B) x = 1** — x = 1+0t = 1. Doğrultunun x bileşeninin sıfır olması x'in değişmediğini söyler; y ve z t'ye bağlıdır.

### T5. Q = (1,−2,2) noktasının 2x + 2y − z = 5 düzlemine uzaklığı kaçtır? · _orta_
A) 1  
B) 7/3  
C) 3  
D) 9

> [!success]- Cevap
> **C) 3** — Pay |2·1 + 2·(−2) − 2 − 5| = |2 − 4 − 2 − 5| = |−9| = 9. Payda √(4+4+1) = 3. Uzaklık 9/3 = 3 bulunur.

### T6. r(t) = (2t, cos t, sin t) eğrisinin 0 ≤ t ≤ 3 aralığındaki yay uzunluğu kaçtır? · _zor_
A) 3√5  
B) 6  
C) √5  
D) 3

> [!success]- Cevap
> **A) 3√5** — r′(t) = (2, −sin t, cos t). Sürat √(4 + sin²t + cos²t) = √5 sabittir. Uzunluk ∫[0,3] √5 dt = 3√5 olur.

### T7. u = (3, −4, 0) vektörüyle aynı yönlü birim vektör hangisidir? · _kolay_
A) (3/7, −4/7, 0)  
B) (3/5, −4/5, 0)  
C) (−3/5, 4/5, 0)  
D) (1, −1, 0)

> [!success]- Cevap
> **B) (3/5, −4/5, 0)** — ‖u‖ = √(3² + (−4)² + 0²) = 5 olduğundan aynı yönlü birim vektör u / ‖u‖ = (3/5, −4/5, 0) olur.

### T8. u = (1, 0, 2) ve v = (0, 3, 1) vektörlerinin vektörel çarpımı u × v nedir? · _kolay_
A) (−6, 1, 3)  
B) (6, −1, −3)  
C) (−6, −1, −3)  
D) (−6, −1, 3)

> [!success]- Cevap
> **D) (−6, −1, 3)** — u × v = (0·1 − 2·3, −(1·1 − 2·0), 1·3 − 0·0) = (−6, −1, 3). Diklik kontrolü: u·(−6,−1,3) = 0 ve v·(−6,−1,3) = 0.

### T9. x + y − z = 4 ve 2x − y + z = 5 düzlemlerinin kesişim doğrusunun bir doğrultu vektörü hangisidir? · _orta_
A) (0, 1, 1)  
B) (1, 0, 1)  
C) (3, −1, 0)  
D) (0, 1, −1)

> [!success]- Cevap
> **A) (0, 1, 1)** — Normaller n₁ = (1, 1, −1) ve n₂ = (2, −1, 1) için kesişim doğrultusu n₁ × n₂ = (0, −3, −3) olur; bu vektör (0, 1, 1) ile paraleldir.

### T10. Köşeleri P(1, 0, 0), Q(1, 2, 1) ve R(3, 0, 2) olan PQR üçgeninin alanı kaç birim²’dir? · _orta_
A) 6  
B) 2√5  
C) 3  
D) 3/2

> [!success]- Cevap
> **C) 3** — PQ = (0, 2, 1) ve PR = (2, 0, 2) için PQ × PR = (4, 2, −4) bulunur. Normu √(16 + 4 + 16) = 6 olduğundan üçgenin alanı (1/2)·6 = 3 birim²’dir.

### T11. L₁: r₁(t) = (1, 0, 0) + t(1, 1, 0) ve L₂: r₂(s) = (0, 0, 2) + s(0, 1, 1) aykırı doğruları arasındaki en kısa uzaklık kaçtır? · _zor_
A) 2/√3  
B) √3/3  
C) √3  
D) 2

> [!success]- Cevap
> **B) √3/3** — Ortak dik yön n = d₁ × d₂ = (1, 1, 0) × (0, 1, 1) = (1, −1, 1) ve ‖n‖ = √3. P₁P₂ = (−1, 0, 2) olduğundan d = |P₁P₂ · n| / ‖n‖ = |−1 + 0 + 2| / √3 = 1/√3 = √3/3.

### T12. r(t) = (e^t cos t, e^t sin t, e^t) uzay eğrisinde hız r′(t) ile ivme r″(t) vektörlerinin iç çarpımı r′(t) · r″(t) aşağıdakilerden hangisidir? · _zor_
A) 0  
B) e^(2t)  
C) 2 e^(2t)  
D) 3 e^(2t)

> [!success]- Cevap
> **D) 3 e^(2t)** — r′(t) = e^t(cos t − sin t, sin t + cos t, 1) için ‖r′(t)‖² = 3e^(2t) bulunur. (d/dt)‖r′(t)‖² = 2 r′(t)·r″(t) özdeşliğinden 2 r′·r″ = 6e^(2t) ⇒ r′(t)·r″(t) = 3e^(2t) elde edilir.
