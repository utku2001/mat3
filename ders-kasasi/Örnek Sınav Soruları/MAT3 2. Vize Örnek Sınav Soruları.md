---
ders: MAT3
sinav: 2. Vize
tags: [mat3, sorular, ornek-sinav]
olusturma: 2026-12-01
---
# MAT3 2. Vize Örnek Sınav Soruları

> [!note] Bu sorular nereden geliyor?
> Türk ve yabancı üniversitelerin çıkmış vize/final, quiz ve örnek sınavlarından seçildi ve Türkçeye çevrildi. **Hiçbiri YTÜ çıkmış sorusu değildir.** "YTÜ · Ders içi örnek" etiketli sorular hocanın derste tahtada çözdüğü örneklerdir; kaynak bağlantısı yoktur. Her sorunun altında kaynak PDF bağlantısı var. Çözümler bu not için yazıldı; kaynakta resmî cevap varsa karşılaştırıldı. Sınav kapsamı için hocanın duyurusu esastır.
> Önce kendin dene; çözümler katlı. Çözdüğün soruları [[Çözülen Sorular]] tablosuna ekle. Tüm liste: [[Örnek Sınav Soruları]]

**Toplam 21 soru**
- [[MAT3-07 İki katlı integraller ve Jakobiyen]]: 9 soru
- [[MAT3-08 Kutupsal iki katlı integral ve değişken dönüşümü]]: 12 soru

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

### S7. İntegral Bölgesi İçin İki Farklı Sırada Sınır Kurma
_Konu: İki katlı integralde sınır kurma · Zorluk: Kolay_  
Türkiye · Çıkmış final · [İstanbul Okan Üniversitesi · Math 114, Güz 2018 Final, Soru 1b](https://users.okan.edu.tr/sezgin.sezer/Fall2018/Math114/pastexams/114fxf18.pdf#page=2)

$R$, $y = x^3$, $x = 0$ ve $y = 8$ ile sınırlanan bölge ise, $\iint_R dA$ için (i) önce $y$'ye göre sonra $x$'e göre, (ii) önce $x$'e göre sonra $y$'ye göre bir ardışık integral yazınız. (İntegralleri hesaplamayınız.)

> [!example]- Çözüm (önce kendin dene)
> 1. Kesişim noktalarını bulalım: $y = x^3$ ve $y = 8$ doğrusu $x^3 = 8 \Rightarrow x = 2$ noktasında kesişir; $x = 0$ ile $y = x^3$ ise $(0,0)$ noktasında kesişir.
> 2. (i) Önce $y$, sonra $x$ (dikey kesitler): $x$ değerleri $0$'dan $2$'ye değişirken, sabit bir $x$ için $y$ alt sınır $y = x^3$'ten üst sınır $y = 8$'e gider: $\int_0^2 \int_{x^3}^8 dy\,dx$.
> 3. (ii) Önce $x$, sonra $y$ (yatay kesitler): $y$ değerleri $0$'dan $8$'e değişirken, $y = x^3 \Rightarrow x = y^{1/3}$ olduğundan sabit bir $y$ için $x$ sol sınır $x = 0$'dan sağ sınır $x = y^{1/3}$'e gider: $\int_0^8 \int_0^{y^{1/3}} dx\,dy$.
> 4. Kaynaktaki cevapla aynı (kaynakta (ii) şıkkının sonunda diferansiyel yazım hatası olarak `dydx` basılmış olsa da sınırlar aynıdır).
>
> **Cevap:** (i) $\displaystyle \int_0^2 \int_{x^3}^8 dy\,dx$, (ii) $\displaystyle \int_0^8 \int_0^{y^{1/3}} dx\,dy$

---

### S8. İntegral Sırası Değiştirme ile Hesaplama (Okan)
_Konu: İki katlı integralde sıra değiştirme · Zorluk: Orta_  
Türkiye · Çıkmış final · [İstanbul Okan Üniversitesi · Math 114, Güz 2018 Final, Soru 1a](https://users.okan.edu.tr/sezgin.sezer/Fall2018/Math114/pastexams/114fxf18.pdf#page=2)

$$\int_0^1 \int_y^1 x^2 e^{xy}\,dx\,dy$$
iki katlı integralinin integrasyon sırasını değiştiriniz ve değerini hesaplayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. Verilen sınırlara göre bölge $0 \le y \le 1$ ve $y \le x \le 1$ eşitsizlikleriyle tanımlıdır. Bu bölge, köşeleri $(0,0)$, $(1,0)$ ve $(1,1)$ olan üçgendir.
> 2. Sırayı $dy\,dx$ olarak değiştirdiğimizde $0 \le x \le 1$ ve $0 \le y \le x$ sınırlarını elde ederiz:
> $$\int_0^1 \int_0^x x^2 e^{xy}\,dy\,dx$$
> 3. İç integrali $y$'ye göre alalım ($x \neq 0$ için):
> $$\int_0^x x^2 e^{xy}\,dy = \left[x^2 \cdot \frac{1}{x}e^{xy}\right]_0^x = x\left(e^{x^2} - 1\right) = xe^{x^2} - x$$
> 4. Dış integrali $x$'e göre hesaplayalım:
> $$\int_0^1 \left(xe^{x^2} - x\right)dx = \left[\frac{1}{2}e^{x^2} - \frac{x^2}{2}\right]_0^1 = \left(\frac{e}{2} - \frac{1}{2}\right) - \left(\frac{1}{2} - 0\right) = \frac{e - 2}{2}$$
> 5. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\dfrac{e - 2}{2}$

---

### S9. İntegral Sırası Değiştirme ile Hesaplama (OMÜ)
_Konu: İki katlı integralde sıra değiştirme · Zorluk: Orta_  
Türkiye · Çıkmış bütünleme · [Ondokuz Mayıs Üniversitesi · MAT 212, 16.07.2024 Bütünleme, Soru 6](https://mat-fen.omu.edu.tr/en/degisken/odevler-quizler-calisma-sorulari-cevap-anahtarlari-2/AnalizIV18072024.pdf#page=1)

$D = \{(x,y) \in \mathbb{R}^2 \mid 0 \le x \le 1,\; x \le y \le 1\}$ olmak üzere
$$\iint_D x\cos(y^3)\,dA$$
integralini hesaplayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. $\cos(y^3)$ fonksiyonunun $y$'ye göre ilkelini elementer olarak yazamadığımızdan integrali önce $x$, sonra $y$ sırasıyla kuralım. $0 \le x \le 1$ ve $x \le y \le 1$ bölgesi, $0 \le y \le 1$ ve $0 \le x \le y$ olarak yazılabilir.
> 2. İntegrali kuralım ve iç integrali hesaplayalım:
> $$\int_0^1 \int_0^y x\cos(y^3)\,dx\,dy = \int_0^1 \left[\frac{x^2}{2}\cos(y^3)\right]_0^y dy = \int_0^1 \frac{y^2}{2}\cos(y^3)\,dy$$
> 3. $u = y^3$ dönüşümü yapalım; $du = 3y^2\,dy \Rightarrow y^2\,dy = \frac{du}{3}$ olur. Sınırlar $y = 0 \Rightarrow u = 0$ ve $y = 1 \Rightarrow u = 1$ şeklinde değişir:
> $$\frac{1}{6}\int_0^1 \cos u\,du = \frac{1}{6}\Big[\sin u\Big]_0^1 = \frac{\sin 1}{6}$$
> 4. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\dfrac{\sin 1}{6}$

---

## 08 Kutupsal iki katlı integral ve değişken dönüşümü

> Modül: [[MAT3-08 Kutupsal iki katlı integral ve değişken dönüşümü]] · Bu modülün kendi soruları: [[MAT3-08 Sorular ve örnekler]]

### S10. Üst yarım diskte $e^{-(x^2+y^2)}$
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

### S11. Kartezyen sınırları kutupsala çevirme (dilim bölge)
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

### S12. Diskin dörtte üçü üzerinde kutupsal integral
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

### S13. Paralelkenarı birim kareye götürme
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

### S14. $x=u^2,\ y=v^2$ ile üçgeni çeyrek diske açma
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

### S15. Jakobiyen ile Değişken Dönüşümü
_Konu: İki katlı integralde Jakobiyen ile değişken dönüşümü · Zorluk: Zor_  
Yabancı · Çıkmış final · [University of Maryland · MATH 241, Güz 2020 Final, Soru 8](https://www.math.umd.edu/~immortal/MATH241/exams/Final2020Fall_soln.pdf#page=9)

($0<G<H$ pozitif sabitlerdir; sınavda bu sabitler öğrenci numarasından üretiliyordu.)  
$R$, birinci bölgede şu dört eğri ile sınırlanan bölge olsun:
$$y = Gx^2, \qquad y = Hx^2, \qquad y = \frac{G}{x}, \qquad y = \frac{H}{x}$$
$$\iint_R xy\,dA$$
integralini hesaplamak için $u = \dfrac{y}{x^2}$ ve $v = xy$ değişken dönüşümünü kullanınız.

> [!example]- Çözüm (önce kendin dene)
> 1. Verilen eğriler $u = \frac{y}{x^2}$ ve $v = xy$ cinsinden $u = G$, $u = H$, $v = G$ ve $v = H$ doğrularına dönüşür. Dolayısıyla $uv$-düzlemindeki yeni bölge $S = [G, H] \times [G, H]$ dikdörtgenidir ($0 < G < H$).
> 2. Ters dönüşümün Jakobiyenini bulmak için $\frac{\partial(u,v)}{\partial(x,y)}$ determinantını hesaplayıp tersini alalım:
> $$\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} -2x^{-3}y & x^{-2} \\ y & x \end{vmatrix} = -2x^{-2}y - x^{-2}y = -3\frac{y}{x^2} = -3u$$
> 3. Birinci bölgede $x,y > 0$ olduğundan $u > 0$'dır ve alan dönüşüm çarpanı:
> $$\left|\frac{\partial(x,y)}{\partial(u,v)}\right| = \frac{1}{|-3u|} = \frac{1}{3u}$$
> 4. İntegrand $xy = v$ olduğundan yeni integrali hesaplayalım:
> $$\int_G^H \int_G^H v \cdot \frac{1}{3u}\,dv\,du = \int_G^H \left[\frac{v^2}{6u}\right]_G^H du = \int_G^H \frac{H^2 - G^2}{6u}\,du = \frac{H^2 - G^2}{6}\Big[\ln|u|\Big]_G^H = \frac{H^2 - G^2}{6}(\ln H - \ln G)$$
> 5. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\dfrac{H^2 - G^2}{6}(\ln H - \ln G)$

---

### S16. Jakobiyen ile fonksiyonel bağımlılık
_Konu: Jakobiyen ve fonksiyonel bağımlılık · Zorluk: Zor_  
YTÜ · Ders içi örnek (tahta) · YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü

$x = \ln u - \ln v$ ve $y = \dfrac{u^2 - v^2 + uv}{u^2 - 2uv + v^2}$ fonksiyonlarının Jakobiyen determinantının sıfır olduğunu göstererek fonksiyonel bağımlı olduklarını belirleyiniz ve $y$'yi $x$ cinsinden yazınız.

> [!example]- Çözüm (önce kendin dene)
> 1. **Yöntemi seç** — İki fonksiyon arasında değişkenlerden bağımsız bir $F(x,y) = 0$ ilişkisi olup olmadığını göstermenin doğrudan testi Jakobiyen determinantını hesaplamaktır; determinant özdeş olarak sıfırsa fonksiyonlar bağımlıdır. İkinci kısım için $x = \ln u - \ln v = \ln(u/v)$ yapısından $u/v$ oranını çekip $y$'de yerine koyacağız.
> 2. **$x$'in kısmi türevlerini al** — Jakobiyen matrisinin ilk satırını oluşturmak için $x = \ln u - \ln v$ ifadesinin $u$ ve $v$'ye göre kısmi türevlerini hesapla.
> $$x_u = \frac{1}{u}, \qquad x_v = -\frac{1}{v}$$
> 3. **Paydayı tam kare yazıp $y$'nin kısmi türevlerini hesapla** — Paydadaki $u^2 - 2uv + v^2$ ifadesini $(u - v)^2$ biçiminde yazmak bölüm türevinde ortak $(u - v)$ çarpanını hemen sadeleştirmeni sağlar.
> $$y_u = \frac{(2u+v)(u-v)^2 - 2(u-v)(u^2-v^2+uv)}{(u-v)^4} = \frac{(2u^2 - uv - v^2) - (2u^2 - 2v^2 + 2uv)}{(u-v)^3} = \frac{v^2 - 3uv}{(u-v)^3}$$
> $$y_v = \frac{(-2v+u)(u-v)^2 + 2(u-v)(u^2-v^2+uv)}{(u-v)^4} = \frac{(u^2 - 3uv + 2v^2) + (2u^2 - 2v^2 + 2uv)}{(u-v)^3} = \frac{3u^2 - uv}{(u-v)^3}$$
> 4. **Jakobiyen determinantını hesaplayıp bağımlılığı doğrula** — İki satırı $2 \times 2$ determinantta birleştir; köşegen çarpımlarda $1/u$ ve $1/v$ çarpanları paylardaki $u$ ve $v$'yi götürünce iki terim birbirini sıfırlar.
> $$\frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} \frac{1}{u} & -\frac{1}{v} \\ \frac{v^2 - 3uv}{(u-v)^3} & \frac{3u^2 - uv}{(u-v)^3} \end{vmatrix} = \frac{3u - v}{(u-v)^3} + \frac{v - 3u}{(u-v)^3} = 0$$
> 5. **$u$'yu $v$ ve $x$ cinsinden çekip $y$'yi $x$'e bağlı yaz** — Jakobiyen sıfır çıktığına göre $y$ yalnızca $x$'e bağlı yazılabilir; $x = \ln(u/v)$ eşitliğinden $u = ve^x$ çekip $y$'de yerine koyduğunda $v^2$ çarpanları sadeleşir.
> $$x = \ln\left(\frac{u}{v}\right) \implies \frac{u}{v} = e^x \implies u = ve^x$$
> $$y = \frac{(ve^x)^2 - v^2 + (ve^x)v}{(ve^x - v)^2} = \frac{v^2(e^{2x} + e^x - 1)}{v^2(e^x - 1)^2} = \frac{e^{2x} + e^x - 1}{(e^x - 1)^2}$$
> 6. **Neden böyle?** — Jakobiyen determinantı $\nabla x$ ve $\nabla y$ gradyan vektörlerinin doğrusal bağımlı olup olmadığını ölçer; her noktada sıfır olması bu iki fonksiyonun seviye eğrilerinin çakıştığını, yani $x$ sabitlenince $y$'nin de sabitlendiğini gösterir. Burada hem $x$ hem $y$ yalnızca $u/v$ oranına bağlı olduğundan iki değişkenli ifade aslında tek parametreye indirgenir.
> 7. **Sık yapılan hata** — $y_v$ alınırken paydadaki $(u - v)^2$ türevinden gelen zincir kuralı eksisini ($-2(u - v)$) atlamak bölüm türevindeki artı işaretini bozar ve determinant sıfır çıkmaz. Bir diğer yaygın hata da Jakobiyen'i sıfır gösterip sorunun istediği $y(x)$ bağıntısını açıkça yazmayı unutmaktır.
>
> **Cevap:** $\dfrac{\partial(x,y)}{\partial(u,v)} = 0$ olduğundan $x$ ve $y$ fonksiyonel bağımlıdır; $y = \dfrac{e^{2x} + e^x - 1}{(e^x - 1)^2}$.

---

### S17. Yarım diskte kutupsal koordinatlarla iki katlı integral
_Konu: Kutupsal koordinatlarda iki katlı integral · Zorluk: Kolay_  
YTÜ · Ders içi örnek (tahta) · YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü

$D$ bölgesi $y = 0$ ve $y = \sqrt{1 - x^2}$ eğrileriyle sınırlı olmak üzere aşağıdaki iki katlı integrali kutupsal koordinatlar kullanarak hesaplayınız:

$$\iint_D e^{x^2 + y^2}\,dy\,dx$$

> [!example]- Çözüm (önce kendin dene)
> 1. **Yöntemi seç** — İntegrandda $x^2 + y^2$ toplamı var (üstelik $e^{x^2}$'nin kartezyende ilkel fonksiyonu yok) ve $y = \sqrt{1 - x^2}$ sınırı orijin merkezli bir çember yayıdır; bu iki özellik doğrudan kutupsal koordinatlara ($x = r\cos\theta$, $y = r\sin\theta$) geçmemizi işaret eder.
> 2. **$D$ bölgesini kutupsal sınırlara çevir** — $y = \sqrt{1 - x^2}$ eğrisi $x^2 + y^2 = 1$ birim çemberinin $y \ge 0$ üst yarısını verir; bu nedenle yarıçap $0$'dan $1$'e, açı ise üst yarı düzlemi tarayacak biçimde $0$'dan $\pi$'ye uzanır.
> $$0 \le r \le 1, \qquad 0 \le \theta \le \pi$$
> 3. **İntegrandı ve alan elemanını kutupsal forma yaz** — $x^2 + y^2 = r^2$ dönüşümünü uygula ve alan elemanını Jakobiyen çarpanıyla birlikte $dy\,dx = r\,dr\,d\theta$ olarak güncelle.
> $$\iint_D e^{x^2 + y^2}\,dy\,dx = \int_0^\pi \int_0^1 e^{r^2} r\,dr\,d\theta$$
> 4. **İç ve dış integralleri sırayla hesapla** — Jakobiyen'den gelen $r$ çarpanı sayesinde $e^{r^2}r$ ifadesinin $r$'ye göre ilkeli doğrudan $\frac{1}{2}e^{r^2}$ olur; ardından sabit kalan sonucu $\theta \in [0,\pi]$ üzerinde entegre et.
> $$\int_0^1 e^{r^2} r\,dr = \left[\frac{1}{2}e^{r^2}\right]_0^1 = \frac{e - 1}{2}$$
> $$\int_0^\pi \frac{e - 1}{2}\,d\theta = \left[\frac{e - 1}{2}\theta\right]_0^\pi = \frac{\pi(e - 1)}{2}$$
> 5. **Neden böyle?** — Kutupsal koordinatlarda bir $(r,\theta)$ hücresinin açı yönündeki kenarı $d\theta$ değil $r\,d\theta$ yay uzunluğuna eşittir; dolayısıyla alan elemanı $dA = r\,dr\,d\theta$ olur ve bu $r$ çarpanı kutupsal dönüşümün Jakobiyen'idir. Burada o $r$ çarpanı yalnızca alanı düzeltmekle kalmaz, kartezyende çözülemeyen $e^{x^2+y^2}$ integralini basit bir zincir kuralı tersine çevirir.
> 6. **Sık yapılan hata** — Alan elemanındaki $r$ çarpanını unutup $\int_0^1 e^{r^2}\,dr$ integralinde takılmak, ya da üst yarım disk için $\theta$ sınırını $[0,\pi]$ yerine tam disk gibi $[0,2\pi]$ veya çeyrek disk gibi $[0,\pi/2]$ yazmak.
>
> **Cevap:** $\dfrac{\pi(e - 1)}{2}$

---

### S18. Çeyrek diskte kutupsal koordinatlarla iki katlı integral
_Konu: Kutupsal koordinatlarda iki katlı integral · Zorluk: Kolay_  
YTÜ · Ders içi örnek (tahta) · YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü

Aşağıdaki iki katlı integrali kutupsal koordinatlara geçerek hesaplayınız:

$$\int_0^1 \int_0^{\sqrt{1 - x^2}} (x^2 + y^2)\,dy\,dx$$

> [!example]- Çözüm (önce kendin dene)
> 1. **Yöntemi seç** — Üst sınırda $\sqrt{1 - x^2}$ çember yayı, integrandda ise $x^2 + y^2$ toplamı yer alıyor; kutupsal koordinatlar köklü sınırı sabit sınırlara çevirirken integrandı da tek terimli bir kuvvete indirger.
> 2. **Verilen sınırlardan bölgeyi okuyup $(r,\theta)$ aralığını belirle** — $0 \le x \le 1$ ve $0 \le y \le \sqrt{1 - x^2}$ eşitsizlikleri her iki koordinatın da negatif olmadığını gösterir; yani bölge birim diskin yalnızca birinci bölgedeki çeyrek parçasıdır.
> $$0 \le r \le 1, \qquad 0 \le \theta \le \frac{\pi}{2}$$
> 3. **İntegrandı ve alan elemanını kutupsal koordinatlara aktar** — $x^2 + y^2 = r^2$ ve $dy\,dx = r\,dr\,d\theta$ yazarak iki $r$ çarpanını $r^3$ şeklinde birleştir.
> $$\int_0^1 \int_0^{\sqrt{1 - x^2}} (x^2 + y^2)\,dy\,dx = \int_0^{\pi/2} \int_0^1 r^2 \cdot r\,dr\,d\theta = \int_0^{\pi/2} \int_0^1 r^3\,dr\,d\theta$$
> 4. **Önce $r$, ardından $\theta$ üzerinden integralleri hesapla** — İç integral sabit bir sayı üretir; bunu $[0, \pi/2]$ aralığı boyunca entegre ederek sonuca ulaş.
> $$\int_0^{\pi/2} \left[\frac{r^4}{4}\right]_0^1 d\theta = \int_0^{\pi/2} \frac{1}{4}\,d\theta = \left[\frac{\theta}{4}\right]_0^{\pi/2} = \frac{\pi}{8}$$
> 5. **Neden böyle?** — Dairesel simetride kutupsal dönüşüm $x$ ile $y$ arasındaki köklü bağımlılığı koparıp bölgeyi $r \in [0,1]$, $\theta \in [0,\pi/2]$ dikdörtgenine dönüştürür. Jakobiyen'den gelen $r$ çarpanı, orijinden uzaklaştıkça aynı $d\theta$ açısının daha geniş bir alan taramasını ($dA = r\,dr\,d\theta$) doğru biçimde hesaba katar.
> 6. **Sık yapılan hata** — İntegranddan gelen $r^2$ terimini yazıp $dA = r\,dr\,d\theta$ içindeki ek $r$ çarpanını unutarak $r^3$ yerine $r^2$ entegre etmek, ya da $0 \le x \le 1$ alt sınırına dikkat etmeyip bölgeyi üst yarım disk ($0 \le \theta \le \pi$) almak.
>
> **Cevap:** $\dfrac{\pi}{8}$

---

### S19. Üçgen bölgede değişken dönüşümüyle iki katlı integral
_Konu: İki katlı integrallerde değişken dönüşümü · Zorluk: Orta_  
YTÜ · Ders içi örnek (tahta) · YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü

$D$ bölgesi $x = 0$, $y = 0$ ve $x + y = 1$ doğrularıyla sınırlı olmak üzere $u = x$, $v = x + y$ dönüşümünü kullanarak aşağıdaki integrali hesaplayınız:

$$\iint_D e^{\frac{x}{x + y}}\,dx\,dy$$

> [!example]- Çözüm (önce kendin dene)
> 1. **Yöntemi seç** — İntegranddaki $e^{\frac{x}{x+y}}$ üssünde paydada $x + y$ toplamı olduğu için kartezyende doğrudan ilkel fonksiyon alınamaz; $u = x$ ve $v = x + y$ dönüşümü üssü $u/v$ haline getirip $v$ sabitken $u$'ya göre temel bir üstel integral oluşturur.
> 2. **Ters dönüşümü yaz ve Jakobiyen determinantını bul** — Alan elemanını $dx\,dy = |J(u,v)|\,du\,dv$ olarak güncellemek için önce $x$ ve $y$'yi $(u,v)$ cinsinden çöz, sonra $2 \times 2$ Jakobiyen determinantını hesapla.
> $$x = u, \qquad y = v - u$$
> $$J(u,v) = \frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 1 & 0 \\ -1 & 1 \end{vmatrix} = 1 \implies |J(u,v)| = 1$$
> 3. **$D$ sınırlarını $uv$-düzlemine aktar** — Üçgenin her kenar denklemini $u$ ve $v$ cinsinden yeniden yazarak yeni $G$ bölgesinin sınırlarını çıkar.
> $$x = 0 \implies u = 0, \qquad y = 0 \implies v = u, \qquad x + y = 1 \implies v = 1$$
> $$G = \{(u,v) : 0 \le v \le 1,\ 0 \le u \le v\}$$
> 4. **İntegrali $(u,v)$ değişkenlerinde kur ve iç integrali $u$'ya göre al** — $e^{u/v}$ üssünde $u$ payda değil pay kısmında olduğundan iç integral $u$'ya göre alınmalıdır; $v$ sabit tutulurken $e^{u/v}$'nin $u$'ya göre ilkeli $v e^{u/v}$ olur.
> $$\iint_D e^{\frac{x}{x + y}}\,dx\,dy = \int_0^1 \int_0^v e^{u/v} \cdot 1\,du\,dv = \int_0^1 \left[v e^{u/v}\right]_0^v dv = \int_0^1 v(e - 1)\,dv$$
> 5. **Dış integrali $v$ üzerinden tamamla** — $(e - 1)$ sabitini integral dışına alıp basit kuvvet integralini hesapla.
> $$(e - 1)\int_0^1 v\,dv = (e - 1)\left[\frac{v^2}{2}\right]_0^1 = \frac{e - 1}{2}$$
> 6. **Neden böyle?** — Bu dönüşüm geometrik olarak bir kesme (shear) hareketidir; üçgenin taban ve yüksekliğini koruduğu için alan değişmez ve Jakobiyen $|J| = 1$ çıkar. Dönüşümün asıl gücü bölgeyi dikdörtgen yapmak değil, paydadaki $x + y$'yi tek bir dış değişkene ($v$) atayıp iç integrali $e^{u/v}$ şeklinde çözülebilir kılmaktır.
> 7. **Sık yapılan hata** — İntegrasyon sırasını $dv\,du$ alıp $\int_u^1 e^{u/v}\,dv$ gibi kapalı formu olmayan bir iç integralle uğraşmak, ya da $e^{u/v}$'nin $u$'ya göre ilkelinde $v$ çarpanı yerine yanlışlıkla $\frac{1}{v}$ yazmak.
>
> **Cevap:** $\dfrac{e - 1}{2}$

---

### S20. Paralelkenar bölgede değişken dönüşümüyle iki katlı integral
_Konu: İki katlı integrallerde değişken dönüşümü · Zorluk: Orta_  
YTÜ · Ders içi örnek (tahta) · YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü

$u = \dfrac{2x - y}{2}$ ve $v = \dfrac{y}{2}$ dönüşümünü uygulayarak aşağıdaki integrali hesaplayınız:

$$\int_0^4 \int_{y/2}^{y/2 + 1} \frac{2x - y}{2}\,dx\,dy$$

> [!example]- Çözüm (önce kendin dene)
> 1. **Yöntemi seç** — İç sınırlar $x - \frac{y}{2} = 0$ ve $x - \frac{y}{2} = 1$ paralel doğrularını tanımlıyor, integrand da aynı $\frac{2x - y}{2} = x - \frac{y}{2}$ kombinasyonudur; $u = \frac{2x - y}{2}$ ve $v = \frac{y}{2}$ dönüşümü bu paralelkenarı sabit sınırlı bir dikdörtgene dönüştürür.
> 2. **Ters dönüşümü bul ve Jakobiyen'i hesapla** — Alan ölçek çarpanını görmek için $x$ ve $y$'yi $(u,v)$ cinsinden yazıp $\frac{\partial(x,y)}{\partial(u,v)}$ determinantını hesapla.
> $$v = \frac{y}{2} \implies y = 2v, \qquad u = x - v \implies x = u + v$$
> $$J(u,v) = \frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 1 & 1 \\ 0 & 2 \end{vmatrix} = 2 \implies |J(u,v)| = 2$$
> 3. **Dört sınır doğrusunu $uv$-düzlemine taşı** — Verilen integraldeki alt ve üst sınırları $u$ ve $v$ cinsinden ifade et; tüm sınırlar sabit sayıya döndüğünden yeni $G$ bölgesi bir dikdörtgen olur.
> $$y = 0 \implies v = 0, \qquad y = 4 \implies v = 2$$
> $$x = \frac{y}{2} \implies u = 0, \qquad x = \frac{y}{2} + 1 \implies u = 1 \implies G = [0,1] \times [0,2]$$
> 4. **İntegrali $|J(u,v)| = 2$ çarpanıyla yeni değişkenlerde kur** — İntegrandı $u$ olarak, alan elemanını da $dx\,dy = 2\,dv\,du$ olarak yazıp $G$ dikdörtgeni üzerinde düzenle.
> $$\int_0^4 \int_{y/2}^{y/2 + 1} \frac{2x - y}{2}\,dx\,dy = \int_0^1 \int_0^2 u \cdot 2\,dv\,du = \int_0^1 \int_0^2 2u\,dv\,du$$
> 5. **İç ve dış integralleri hesapla** — Sınırlar sabit olduğundan önce $v \in [0,2]$, sonra $u \in [0,1]$ integralini sırayla al.
> $$\int_0^1 \left[2uv\right]_0^2 du = \int_0^1 4u\,du = \left[2u^2\right]_0^1 = 2$$
> 6. **Neden böyle?** — Doğrusal dönüşüm $xy$-düzlemindeki eğik paralelkenarı $uv$-düzleminde eksenlere paralel bir dikdörtgene düzleştirirken alanını sabit bir oranda değiştirir. Orijinal paralelkenarın alanı $1 \times 4 = 4$, yeni $G = [0,1] \times [0,2]$ dikdörtgeninin alanı ise $2$'dir; Jakobiyen'in $|J| = 2$ çıkması tam olarak bu alan sıkışmasını geri ölçekler.
> 7. **Sık yapılan hata** — $\frac{\partial(u,v)}{\partial(x,y)} = \frac{1}{2}$ ile $\frac{\partial(x,y)}{\partial(u,v)} = 2$ determinantlarını karıştırıp integrali $2$ yerine $\frac{1}{2}$ ile çarpmak, ya da $v = \frac{y}{2}$ değişimini unutup $v$ sınırlarını $y$ gibi $[0,4]$ bırakmak.
>
> **Cevap:** $2$

---

### S21. Doğrusal dönüşümle iki katlı integral
_Konu: İki katlı integrallerde değişken dönüşümü · Zorluk: Zor_  
YTÜ · Ders içi örnek (tahta) · YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü

$u = x + y$ ve $v = y - 2x$ dönüşümünü kullanarak aşağıdaki iki katlı integrali hesaplayınız:

$$\int_0^1 \int_0^{1 - x} \sqrt{x + y}\,(y - 2x)^2\,dy\,dx$$

> [!example]- Çözüm (önce kendin dene)
> 1. **Yöntemi seç** — İntegrandda $\sqrt{x + y}$ ve $(y - 2x)^2$ kombinasyonları çarpım halinde, üst sınırda da $x + y = 1$ doğrusu var; $u = x + y$ ve $v = y - 2x$ dönüşümü karekök içini tek değişkene indirip integrandı $u^{1/2}v^2$ çarpımına ayırır.
> 2. **Ters dönüşümü çöz ve Jakobiyen determinantını hesapla** — Verilen iki doğrusal denklemden $x$ ve $y$'yi çekerek hem sınırları taşımaya hem de $|J(u,v)|$ alan çarpanını bulmaya hazırlan.
> $$u - v = 3x \implies x = \frac{u - v}{3}, \qquad 2u + v = 3y \implies y = \frac{2u + v}{3}$$
> $$J(u,v) = \frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} \frac{1}{3} & -\frac{1}{3} \\ \frac{2}{3} & \frac{1}{3} \end{vmatrix} = \frac{1}{9} + \frac{2}{9} = \frac{1}{3}$$
> 3. **$D$ üçgeninin sınırlarını $uv$-düzlemine aktar** — Orijinal üçgenin $x = 0$, $y = 0$ ve $y = 1 - x$ kenarlarını ters dönüşümle $u$ ve $v$ cinsinden yaz; $x \ge 0$ ve $y \ge 0$ koşulları $v$'nin $-2u$ ile $u$ arasında kaldığını verir.
> $$x = 0 \implies v = u, \qquad y = 0 \implies v = -2u, \qquad y = 1 - x \implies u = 1$$
> $$G = \{(u,v) : 0 \le u \le 1,\ -2u \le v \le u\}$$
> 4. **İntegrali dönüştür ve iç integrali $v$'ye göre hesapla** — $\sqrt{x + y} = u^{1/2}$, $(y - 2x)^2 = v^2$ ve $|J| = \frac{1}{3}$ çarpanını yerleştirip önce $v \in [-2u, u]$ integralini al; alt sınırdaki $(-2u)^3 = -8u^3$ işaretine dikkat et.
> $$I = \frac{1}{3}\int_0^1 \int_{-2u}^u u^{1/2} v^2\,dv\,du = \frac{1}{3}\int_0^1 u^{1/2}\left[\frac{v^3}{3}\right]_{-2u}^u du = \frac{1}{3}\int_0^1 u^{1/2}\left(\frac{u^3}{3} + \frac{8u^3}{3}\right)du$$
> 5. **Üsleri birleştirip $u$ üzerinden dış integrali hesapla** — Parantez içi $\frac{9u^3}{3} = 3u^3$ olur ve baştaki $\frac{1}{3}$ ile sadeleşir; kalan tek kuvvet integralini tamamla.
> $$I = \frac{1}{3}\int_0^1 3u^{7/2}\,du = \int_0^1 u^{7/2}\,du = \left[\frac{2}{9}u^{9/2}\right]_0^1 = \frac{2}{9}$$
> 6. **Neden böyle?** — Doğrusal dönüşüm yalnızca eğik $x + y = 1$ sınırını dikey $u = 1$ doğrusuna çevirmekle kalmaz, integrandı da iç ve dış değişkenlerde ayrılabilir $u^{1/2}v^2$ kuvvetlerine dönüştürür. $uv$-düzlemindeki yeni $G$ üçgeninin alanı orijinal $D$ üçgeninin $3$ katı olduğu için $|J| = \frac{1}{3}$ çarpanı bu genişlemeyi telafi ederek gerçek integral değerini korur.
> 7. **Sık yapılan hata** — Alt sınır $v = -2u$ yerine koyulurken $(-2u)^3 = -8u^3$ eksisini çıkarma işlemiyle birleştirmeyi unutup $\frac{u^3}{3} - \frac{8u^3}{3}$ yazmak, ya da $v$'nin alt ve üst sınırını ters koyup ($\int_u^{-2u}$) pozitif bir integranddan negatif sonuç elde etmek.
>
> **Cevap:** $\dfrac{2}{9}$

---

## Kaynak listesi

- [UC Berkeley · Math 53 · Spring 2007 · Midterm 2 (M. Hutchings)](https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf)
- [Harvard · Math 21a · Summer 2024 · Second Hourly (çözümlü, O. Knill)](https://people.math.harvard.edu/~knill/teaching/summer2024/hourly2/mid2sol.pdf)
- [Cornell · Math 1920 · Fall 2016 · Final](https://pi.math.cornell.edu/%7Eweb1920/pdf/2016.fall.final.pdf)
- [Johns Hopkins · Calculus III · Fall 2008 · Exam 2 (W. S. Wilson)](https://math.jhu.edu/~wsw/F08/EXAM2/exam2.pdf)
- [University of Kentucky · MA 213 · Fall 2017 · Exam 3](https://www.ms.uky.edu/~ma213/213-f18/_assets/old-exams/MA213_F17_Exam_3.pdf)
- [Bilkent Üniversitesi · MATH 102 · Bahar 2026 · Quiz 11, Bölüm 10 (çözüm anahtarı, A. S. Sertöz)](https://sertoz.bilkent.edu.tr/courses/math102/2026/Quiz11-Sec10-sol.pdf)
- [İstanbul Okan Üniversitesi · Math 114, Güz 2018 Final](https://users.okan.edu.tr/sezgin.sezer/Fall2018/Math114/pastexams/114fxf18.pdf)
- [Ondokuz Mayıs Üniversitesi · MAT 212, 16.07.2024 Bütünleme](https://mat-fen.omu.edu.tr/en/degisken/odevler-quizler-calisma-sorulari-cevap-anahtarlari-2/AnalizIV18072024.pdf)
- [University of Maryland · MATH 241, Güz 2020 Final](https://www.math.umd.edu/~immortal/MATH241/exams/Final2020Fall_soln.pdf)
