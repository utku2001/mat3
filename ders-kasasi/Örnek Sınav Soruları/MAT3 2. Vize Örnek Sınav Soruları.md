---
ders: MAT3
sinav: 2. Vize
tags: [mat3, sorular, ornek-sinav]
olusturma: 2026-12-01
---
# MAT3 2. Vize Örnek Sınav Soruları

> [!note] Bu sorular nereden geliyor?
> Türk ve yabancı üniversitelerin çıkmış vize/final, quiz ve örnek sınavlarından seçildi ve Türkçeye çevrildi. **Hiçbiri YTÜ çıkmış sorusu değildir.** Her sorunun altında kaynak PDF bağlantısı var. Çözümler bu not için yazıldı; kaynakta resmî cevap varsa karşılaştırıldı. Sınav kapsamı için hocanın duyurusu esastır.
> Önce kendin dene; çözümler katlı. Çözdüğün soruları [[Çözülen Sorular]] tablosuna ekle. Tüm liste: [[Örnek Sınav Soruları]]

**Toplam 11 soru**
- [[MAT3-07 İki katlı integraller ve Jakobiyen]]: 6 soru
- [[MAT3-08 Kutupsal iki katlı integral ve değişken dönüşümü]]: 5 soru

## 07 İki katlı integraller ve Jakobiyen

> Modül: [[MAT3-07 İki katlı integraller ve Jakobiyen]] · Bu modülün kendi soruları: [[MAT3-07 Sorular ve örnekler]]

### S1. Dikdörtgen üzerinde işaret değiştiren fonksiyonun hacmi
_Konu: Dikdörtgen bölgede iki katlı integral, hacim · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Johns Hopkins · Calculus III, Fall 2008 Exam 2 soru 2](https://math.jhu.edu/~wsw/F08/EXAM2/exam2.pdf#page=2)

$f(x,y)=xy$ fonksiyonunun grafiği ile $xy$-düzlemi arasında, $0\le x\le 1,\ -1\le y\le 1$ bölgesi üzerinde kalan hacmi hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. Dikkat: $y<0$ iken $xy<0$ olur. Hacim pozitif bir büyüklüktür, bu yüzden $|xy|$ integre edilir. Doğrudan $\iint xy\,dA$ hesaplanırsa sonuç $0$ çıkar ve bu yanlıştır.
> 2. Simetri nedeniyle:
> $$V=\int_0^1\!\int_{-1}^{1}|xy|\,dy\,dx = 2\int_0^1 x\,dx\int_0^1 y\,dy = 2\cdot\tfrac12\cdot\tfrac12$$
>
> **Cevap:** $V=\tfrac12$

---

### S2. Üçgen üzerinde ortalama değer
_Konu: Tip I bölge, ortalama değer · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [University of Kentucky · MA 213, Fall 2017 Exam 3 soru 2](https://www.ms.uky.edu/~ma213/213-f18/_assets/old-exams/MA213_F17_Exam_3.pdf#page=2)

$f(x,y)=xy$ fonksiyonunun köşeleri $(0,0)$, $(1,0)$ ve $(1,3)$ olan üçgen üzerindeki ortalama değerini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. Üçgeni Tip I bölge olarak yazın: $0\le x\le 1,\ 0\le y\le 3x$. Alan $A=\tfrac12\cdot1\cdot3=\tfrac32$.
> 2. İntegral:
> $$\iint_D xy\,dA=\int_0^1 x\cdot\frac{(3x)^2}{2}\,dx=\frac92\int_0^1 x^3\,dx=\frac98$$
> 3. Ortalama değer $\dfrac{1}{A}\iint_D f\,dA=\dfrac{9/8}{3/2}$.
>
> **Cevap:** $f_{\text{ort}}=\tfrac34$

---

### S3. Sırayı değiştirerek $\int\!\!\int \frac{\cos y}{y}$
_Konu: İntegrasyon sırasını değiştirme · Zorluk: Orta_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 53, Spring 2007 Midterm 2 soru 3](https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf#page=1)

Aşağıdaki ardışık integrali hesaplayın:
$$\int_0^1\int_x^1 \frac{\cos y}{y}\,dy\,dx$$

> [!example]- Çözüm (önce kendin dene)
> 1. $\cos y/y$ fonksiyonunun elementer bir ters türevi yoktur, bu yüzden integrasyon sırası değiştirilmelidir.
> 2. Bölge $0\le x\le y\le 1$ üçgenidir. Bunu $0\le y\le 1,\ 0\le x\le y$ olarak yazın.
> 3. $$\int_0^1\int_0^y \frac{\cos y}{y}\,dx\,dy=\int_0^1 \frac{\cos y}{y}\cdot y\,dy=\int_0^1\cos y\,dy$$
>
> **Cevap:** $\sin 1$

---

### S4. Bölgeyi çiz, sırayı ters çevir, hesapla
_Konu: Tip I/II bölge, sıra değiştirme · Zorluk: Orta_  
Türkiye · Quiz · [Bilkent Üniversitesi · MATH 102, Bahar 2026 Quiz 11 (Bölüm 10) soru 1](https://sertoz.bilkent.edu.tr/courses/math102/2026/Quiz11-Sec10-sol.pdf#page=1)

$\displaystyle\int_0^1\int_{y^{1/3}}^{1} y^2 e^{x^{10}}\,dx\,dy$ integrali veriliyor.
(a) İntegrasyon bölgesini çizin.
(b) İntegrali ters sırada kurun.
(c) İntegrali hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. Bölge: $0\le y\le 1$ ve $y^{1/3}\le x\le 1$. Bu, $x\ge y^{1/3}$ yani $y\le x^3$ demektir. Bölge $y=x^3$ eğrisinin altında, $0\le x\le 1$ aralığında kalır (Tip I).
> 2. Ters sıra:
> $$\int_0^1\int_0^{x^3} y^2 e^{x^{10}}\,dy\,dx$$
> 3. İç integral $\tfrac13 x^9 e^{x^{10}}$ olur. Ardından $u=x^{10}$ dönüşümüyle:
> $$\frac13\int_0^1 x^9e^{x^{10}}\,dx=\frac13\cdot\frac1{10}\left[e^{x^{10}}\right]_0^1$$
>
> **Cevap:** $\dfrac{e-1}{30}\approx 0{,}057$ (kaynaktaki çözüm anahtarıyla aynı)

---

### S5. Ters türevi olmayan integrali sırayı değiştirerek hesaplama
_Konu: İntegrasyon sırasını değiştirme · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Harvard · Math 21a, Summer 2024 Second Hourly soru 8](https://people.math.harvard.edu/~knill/teaching/summer2024/hourly2/mid2sol.pdf#page=14)

Aşağıdaki iki katlı integrali hesaplayın:
$$\int_0^1\int_{-y^{1/4}}^{\,y^{1/4}} e^{\,x-x^5/5}\,dx\,dy$$

> [!example]- Çözüm (önce kendin dene)
> 1. Bölge: $0\le y\le 1$ ve $|x|\le y^{1/4}$. Bu, $x^4\le y$ demektir. Dolayısıyla $-1\le x\le 1,\ x^4\le y\le 1$.
> 2. Sırayı değiştirin:
> $$\int_{-1}^{1}\int_{x^4}^{1} e^{x-x^5/5}\,dy\,dx=\int_{-1}^{1}(1-x^4)\,e^{x-x^5/5}\,dx$$
> 3. $u=x-x^5/5$ dönüşümüyle $du=(1-x^4)\,dx$ olur. $x=\pm1$ için $u=\pm\tfrac45$.
> $$\int_{-4/5}^{4/5}e^u\,du=e^{4/5}-e^{-4/5}$$
>
> **Cevap:** $e^{4/5}-e^{-4/5}=2\sinh(4/5)$ (kaynaktaki çözümle aynı)

---

### S6. Ölçekleme dönüşümü ve Jakobiyen
_Konu: Jakobiyen tanımı, dikdörtgenden birim kareye dönüşüm · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Johns Hopkins · Calculus III, Fall 2008 Exam 2 soru 5](https://math.jhu.edu/~wsw/F08/EXAM2/exam2.pdf#page=5)

$\displaystyle\int_0^3\int_0^2 xy\,dy\,dx$ integralini hesaplayın. Sonra bu integrali $\displaystyle\int_0^1\int_0^1 g(u,v)\,dv\,du$ biçimine getiren bir $T(u,v)=(x,y)$ değişken dönüşümü bulun. $g(u,v)$'yi belirleyin ve yeni integrali hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. Doğrudan hesap: $\int_0^3 x\,dx\cdot\int_0^2 y\,dy=\tfrac92\cdot 2=9$.
> 2. $T(u,v)=(3u,\,2v)$ dönüşümü $[0,1]^2$ karesini $[0,3]\times[0,2]$ dikdörtgenine götürür.
> 3. Jakobiyen:
> $$\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}3&0\\0&2\end{vmatrix}=6$$
> 4. $g(u,v)=(3u)(2v)\cdot 6=36uv$ olur ve $\int_0^1\int_0^1 36uv\,dv\,du=36\cdot\tfrac14=9$.
>
> **Cevap:** İntegral $9$, $T(u,v)=(3u,2v)$, $g(u,v)=36uv$. Yeni integral de $9$ verir.

---

## 08 Kutupsal iki katlı integral ve değişken dönüşümü

> Modül: [[MAT3-08 Kutupsal iki katlı integral ve değişken dönüşümü]] · Bu modülün kendi soruları: [[MAT3-08 Sorular ve örnekler]]

### S7. Üst yarım diskte $e^{-(x^2+y^2)}$
_Konu: Kutupsal koordinatlara geçiş · Zorluk: Kolay_  
Yabancı · Çıkmış final · [Cornell · Math 1920, Fall 2016 Final soru 1](https://pi.math.cornell.edu/%7Eweb1920/pdf/2016.fall.final.pdf#page=1)

$\displaystyle\int_{-1}^{1}\int_0^{\sqrt{1-x^2}} e^{-(x^2+y^2)}\,dy\,dx$ integrali veriliyor.
(a) Bu Kartezyen integrali kutupsal koordinatlarda denk bir integrale dönüştürün.
(b) İntegrali hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. Bölge birim diskin üst yarısıdır: $0\le r\le1,\ 0\le\theta\le\pi$. Ayrıca $dA=r\,dr\,d\theta$.
> 2. (a)
> $$\int_0^{\pi}\int_0^1 e^{-r^2}\,r\,dr\,d\theta$$
> 3. (b) İç integral $\left[-\tfrac12e^{-r^2}\right]_0^1=\tfrac12(1-e^{-1})$ olur. $\pi$ ile çarpın.
>
> **Cevap:** $\dfrac{\pi}{2}\left(1-e^{-1}\right)$

---

### S8. Kartezyen sınırları kutupsala çevirme (dilim bölge)
_Konu: Kutupsal koordinatlara geçiş · Zorluk: Orta_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 53, Spring 2007 Midterm 2 soru 6](https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf#page=1)

Aşağıdaki ardışık integrali hesaplayın:
$$\int_0^{1/\sqrt2}\int_x^{\sqrt{1-x^2}} e^{x^2+y^2}\,dy\,dx$$

> [!example]- Çözüm (önce kendin dene)
> 1. Bölge $y=x$ doğrusu ile $x^2+y^2=1$ çemberi arasında, $x\ge0$ tarafında kalır. İkisi $x=1/\sqrt2$ noktasında kesişir.
> 2. Kutupsal olarak $\pi/4\le\theta\le\pi/2$ ve $0\le r\le1$ yazılır.
> 3. $$\int_{\pi/4}^{\pi/2}\int_0^1 e^{r^2}r\,dr\,d\theta=\frac{\pi}{4}\cdot\frac{e-1}{2}$$
>
> **Cevap:** $\dfrac{\pi(e-1)}{8}$

---

### S9. Diskin dörtte üçü üzerinde kutupsal integral
_Konu: Kutupsal integral, açı aralığını doğru belirleme · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Harvard · Math 21a, Summer 2024 Second Hourly soru 9](https://people.math.harvard.edu/~knill/teaching/summer2024/hourly2/mid2sol.pdf#page=15)

$$\iint_G (x^2+y^2)\,e^{-(x^2+y^2)^2}\,dx\,dy$$
integralini hesaplayın. Burada $G$ bölgesi $\{x\ge0 \text{ veya } y\ge0\}$ kümesi ile $\{0\le x^2+y^2\le4\}$ kümesinin kesişimidir.

> [!example]- Çözüm (önce kendin dene)
> 1. "$x\ge0$ veya $y\ge0$" koşulu yalnızca üçüncü çeyreği dışarıda bırakır. Yani $\theta\in[-\pi/2,\ \pi]$ ve açı aralığının uzunluğu $3\pi/2$ olur. Ayrıca $0\le r\le2$.
> 2. $$\int_{-\pi/2}^{\pi}\int_0^2 r^2e^{-r^4}\,r\,dr\,d\theta=\frac{3\pi}{2}\int_0^2 r^3e^{-r^4}\,dr$$
> 3. $u=r^4$ dönüşümüyle $\int_0^2 r^3e^{-r^4}dr=\tfrac14(1-e^{-16})$ olur.
>
> **Cevap:** $\dfrac{3\pi}{8}\left(1-e^{-16}\right)$ (kaynaktaki çözümle aynı)

---

### S10. Paralelkenarı birim kareye götürme
_Konu: Doğrusal dönüşüm, Jakobiyen, iki sırada kurma · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Johns Hopkins · Calculus III, Fall 2008 Exam 2 soru 8–9](https://math.jhu.edu/~wsw/F08/EXAM2/exam2.pdf#page=8)

$f(x,y)=xy$ fonksiyonunun $y=0$, $y=1$, $y=x$ ve $y=x-1$ doğrularıyla sınırlı bölge üzerindeki integralini iki şekilde kurun: önce dış integral $x$'e göre, sonra dış integral $y$'ye göre olsun. İkinci yolla hesaplayın. Ardından integrali $0\le u\le1,\ 0\le v\le1$ karesi üzerinde hesaplamaya izin veren bir değişken dönüşümü bulun, integrali kurun ve hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. Bölge, köşeleri $(0,0),(1,0),(2,1),(1,1)$ olan paralelkenardır. Bunu $0\le y\le1,\ y\le x\le y+1$ olarak yazabiliriz.
> 2. Dış integral $x$'e göre iki parçaya bölünür:
> $$\int_0^1\int_0^{x}xy\,dy\,dx+\int_1^2\int_{x-1}^{1}xy\,dy\,dx$$
> 3. Dış integral $y$'ye göre:
> $$\int_0^1\int_y^{y+1}xy\,dx\,dy=\int_0^1 y\cdot\frac{(y+1)^2-y^2}{2}\,dy=\int_0^1\left(y^2+\tfrac{y}{2}\right)dy=\tfrac13+\tfrac14$$
> 4. Dönüşüm: $u=x-y,\ v=y$, yani $x=u+v,\ y=v$. Bu dönüşüm kareyi paralelkenara götürür. Jakobiyen $\begin{vmatrix}1&1\\0&1\end{vmatrix}=1$ olur.
> 5. $$\int_0^1\int_0^1 (u+v)v\,du\,dv=\int_0^1\left(\tfrac{v}{2}+v^2\right)dv=\tfrac14+\tfrac13$$
>
> **Cevap:** $\dfrac{7}{12}$ (iki yöntem de aynı sonucu verir)

---

### S11. $x=u^2,\ y=v^2$ ile üçgeni çeyrek diske açma
_Konu: Doğrusal olmayan değişken dönüşümü, Jakobiyen · Zorluk: Zor_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 53, Spring 2007 Midterm 2 soru 5](https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf#page=1)

$R$, $xy$-düzleminde köşeleri $(0,0)$, $(1,0)$ ve $(0,1)$ olan üçgen olsun. $x=u^2,\ y=v^2$ değişken dönüşümünü kullanarak
$$\iint_R \frac{1}{\sqrt{xy}}\,dA$$
integralini hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. $u,v\ge0$ alın. $x+y\le1$ koşulu $u^2+v^2\le1$ olur. Yani yeni bölge birinci çeyrekteki çeyrek birim disktir.
> 2. Jakobiyen:
> $$\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}2u&0\\0&2v\end{vmatrix}=4uv$$
> 3. $\sqrt{xy}=uv$ olduğundan integrand $\dfrac{1}{uv}\cdot 4uv=4$ olur.
> 4. $\iint 4\,du\,dv=4\cdot(\text{çeyrek disk alanı})=4\cdot\tfrac{\pi}{4}$.
>
> **Cevap:** $\pi$

---

## Kaynak listesi

- [UC Berkeley · Math 53 · Spring 2007 · Midterm 2 (M. Hutchings)](https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf)
- [Harvard · Math 21a · Summer 2024 · Second Hourly (çözümlü, O. Knill)](https://people.math.harvard.edu/~knill/teaching/summer2024/hourly2/mid2sol.pdf)
- [Cornell · Math 1920 · Fall 2016 · Final](https://pi.math.cornell.edu/%7Eweb1920/pdf/2016.fall.final.pdf)
- [Johns Hopkins · Calculus III · Fall 2008 · Exam 2 (W. S. Wilson)](https://math.jhu.edu/~wsw/F08/EXAM2/exam2.pdf)
- [University of Kentucky · MA 213 · Fall 2017 · Exam 3](https://www.ms.uky.edu/~ma213/213-f18/_assets/old-exams/MA213_F17_Exam_3.pdf)
- [Bilkent Üniversitesi · MATH 102 · Bahar 2026 · Quiz 11, Bölüm 10 (çözüm anahtarı, A. S. Sertöz)](https://sertoz.bilkent.edu.tr/courses/math102/2026/Quiz11-Sec10-sol.pdf)
