---
ders: MAT3
sinav: Final
tags: [mat3, sorular, ornek-sinav]
olusturma: 2026-12-01
---
# MAT3 Final Örnek Sınav Soruları

> [!note] Bu sorular nereden geliyor?
> Türk ve yabancı üniversitelerin çıkmış vize/final, quiz ve örnek sınavlarından seçildi ve Türkçeye çevrildi. **Hiçbiri YTÜ çıkmış sorusu değildir.** Her sorunun altında kaynak PDF bağlantısı var. Çözümler bu not için yazıldı; kaynakta resmî cevap varsa karşılaştırıldı. Sınav kapsamı için hocanın duyurusu esastır.
> Önce kendin dene; çözümler katlı. Çözdüğün soruları [[Çözülen Sorular]] tablosuna ekle. Tüm liste: [[Örnek Sınav Soruları]]

**Toplam 13 soru**
- [[MAT3-09 Üç katlı integraller, silindirik ve küresel koordinatlar]]: 6 soru
- [[MAT3-10 Eğrisel integraller ve Green teoremi]]: 7 soru

## 09 Üç katlı integraller, silindirik ve küresel koordinatlar

> Modül: [[MAT3-09 Üç katlı integraller, silindirik ve küresel koordinatlar]] · Bu modülün kendi soruları: [[MAT3-09 Sorular ve örnekler]]

### S1. Değişken sınırlı ardışık üç katlı integral
_Konu: Üç katlı integral sınırları · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [University of Kentucky · MA 213, Fall 2017 Exam 3 soru 6](https://www.ms.uky.edu/~ma213/213-f18/_assets/old-exams/MA213_F17_Exam_3.pdf#page=5)

Aşağıdaki integrali hesaplayın:
$$\int_0^2\int_0^{z^2}\int_0^{y-z}(2x-y)\,dx\,dy\,dz$$

> [!example]- Çözüm (önce kendin dene)
> 1. En içteki integral:
> $$\left[x^2-yx\right]_0^{y-z}=(y-z)^2-y(y-z)=(y-z)(-z)=z^2-yz$$
> 2. Ortadaki integral:
> $$\int_0^{z^2}(z^2-yz)\,dy=z^4-\frac{z\cdot z^4}{2}=z^4-\frac{z^5}{2}$$
> 3. En dıştaki integral: $\int_0^2\left(z^4-\tfrac{z^5}{2}\right)dz=\tfrac{32}{5}-\tfrac{64}{12}=\tfrac{32}{5}-\tfrac{16}{3}$.
>
> **Cevap:** $\dfrac{16}{15}$

---

### S2. Küre ile silindirin ortak hacmi
_Konu: Silindirik koordinatlarla hacim · Zorluk: Orta_  
Yabancı · Çıkmış final · [Cornell · Math 1920, Fall 2016 Final soru 2](https://pi.math.cornell.edu/%7Eweb1920/pdf/2016.fall.final.pdf#page=1)

Merkezleri orijinde olan, yarıçapı 2 olan kürenin içinde ve yarıçapı 1 olan silindirin içinde kalan bölgenin hacmini hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. Silindirik koordinatlarda bölge $0\le r\le1,\ 0\le\theta\le2\pi$ ve $-\sqrt{4-r^2}\le z\le\sqrt{4-r^2}$ olarak yazılır.
> 2. $$V=\int_0^{2\pi}\int_0^1 2\sqrt{4-r^2}\;r\,dr\,d\theta=2\pi\left[-\tfrac23(4-r^2)^{3/2}\right]_0^1=2\pi\cdot\tfrac23\left(8-3\sqrt3\right)$$
>
> **Cevap:** $V=\dfrac{4\pi}{3}\left(8-3\sqrt3\right)$

---

### S3. Küre ile paraboloit arasında, birinci oktantta
_Konu: Silindirik koordinatlarla üç katlı integral · Zorluk: Orta_  
Yabancı · Çıkmış final · [UCLA · Math 32B, Final (dönem belirtilmemiş) soru 3](https://www.math.ucla.edu/~mjandr/Math32B/final.pdf#page=2)

$\mathcal E$, $x^2+y^2+z^2=8$ ve $x^2+y^2=2z$ yüzeylerinin $x,y,z\ge0$ oktantında sınırladığı bölge olsun. $f(x,y,z)=3z$ için $\iiint_{\mathcal E} f\,dV$ integralini hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. Kesişim: $r^2+z^2=8$ ve $r^2=2z$ denklemlerinden $z^2+2z-8=0$ elde edilir. Buradan $z=2$ ve $r=2$ bulunur.
> 2. Silindirik koordinatlarda: $0\le\theta\le\pi/2,\ 0\le r\le2,\ \tfrac{r^2}{2}\le z\le\sqrt{8-r^2}$.
> 3. İç integral $\int 3z\,dz=\tfrac32\left(8-r^2-\tfrac{r^4}{4}\right)$ olur.
> 4. $$\frac{\pi}{2}\int_0^2\frac32\left(8r-r^3-\frac{r^5}{4}\right)dr=\frac{\pi}{2}\cdot\frac32\left(16-4-\frac{8}{3}\right)=\frac{\pi}{2}\cdot 14$$
>
> **Cevap:** $7\pi$ (kaynaktaki çözümle aynı)

---

### S4. Koni dışında, yarım kürede küresel integral
_Konu: Küresel koordinatlar, $\varphi$ sınırlarını belirleme · Zorluk: Orta_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 53, Spring 2007 Midterm 2 soru 4](https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf#page=1)

$E$ bölgesi $x^2+y^2+z^2\le1$, $z\ge0$ ve $z^2\le x^2+y^2$ eşitsizlikleriyle belirleniyor. Aşağıdaki üç katlı integrali hesaplayın:
$$\iiint_E (x^2+y^2+z^2)^{3/2}\,dV$$

> [!example]- Çözüm (önce kendin dene)
> 1. $z^2\le x^2+y^2$ koşulu $\cos^2\varphi\le\sin^2\varphi$ demektir. $z\ge0$ ile birlikte $\pi/4\le\varphi\le\pi/2$ elde edilir. Ayrıca $0\le\rho\le1$ ve $0\le\theta\le2\pi$.
> 2. İntegrand $\rho^3$, hacim elemanı $\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$ olur.
> 3. $$\int_0^{2\pi}\!d\theta\int_{\pi/4}^{\pi/2}\sin\varphi\,d\varphi\int_0^1\rho^5\,d\rho=2\pi\cdot\frac{\sqrt2}{2}\cdot\frac16$$
>
> **Cevap:** $\dfrac{\sqrt2\,\pi}{6}$

---

### S5. İki küre arasındaki kabuk
_Konu: Küresel koordinatlarda bölge tanımı ve integral kurma · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [University of Kentucky · MA 213, Fall 2017 Exam 3 soru 10](https://www.ms.uky.edu/~ma213/213-f18/_assets/old-exams/MA213_F17_Exam_3.pdf#page=8)

(a) $x^2+y^2+z^2=4$ ve $x^2+y^2+z^2=9$ küreleri arasında kalan $E$ bölgesini küresel koordinatlarla tanımlayın.
(b) $x^2+y^2$ ifadesini küresel koordinatlarla $(\rho,\theta,\varphi)$ yazın.
(c) $\iiint_E (x^2+y^2)\,dV$ integralini küresel koordinatlarda ardışık integral olarak yazın. (Kaynakta hesaplanması istenmiyor. Pratik olsun diye burada değeri de bulun.)

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $E=\{\,2\le\rho\le3,\ 0\le\theta\le2\pi,\ 0\le\varphi\le\pi\,\}$.
> 2. (b) $x^2+y^2=\rho^2\sin^2\varphi$.
> 3. (c)
> $$\int_0^{2\pi}\int_0^{\pi}\int_2^3 \rho^2\sin^2\varphi\cdot\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$$
> 4. Değeri: $\int_0^\pi\sin^3\varphi\,d\varphi=\tfrac43$ ve $\int_2^3\rho^4\,d\rho=\tfrac{243-32}{5}=\tfrac{211}{5}$. Böylece $2\pi\cdot\tfrac43\cdot\tfrac{211}{5}$ bulunur.
>
> **Cevap:** (c)'deki integral. Değeri $\dfrac{1688\pi}{15}$.

---

### S6. Değişken yoğunluklu çeyrek disk levhanın kütle merkezi
_Konu: Kütle ve kütle merkezi (kutupsal koordinatlarla) · Zorluk: Orta_  
Yabancı · Çıkmış vize · [University of Kentucky · MA 213, Fall 2017 Exam 3 soru 4](https://www.ms.uky.edu/~ma213/213-f18/_assets/old-exams/MA213_F17_Exam_3.pdf#page=4)

Bir levha, $x^2+y^2\le1$ diskinin birinci çeyrekte kalan kısmını kaplıyor. Yoğunluk $\rho(x,y)=x+y$ ise levhanın kütle merkezini bulun.

> [!example]- Çözüm (önce kendin dene)
> 1. Kütle:
> $$M=\int_0^{\pi/2}\int_0^1 r(\cos\theta+\sin\theta)\,r\,dr\,d\theta=\frac13\cdot(1+1)=\frac23$$
> 2. $y$-eksenine göre moment:
> $$M_y=\iint x(x+y)\,dA=\int_0^{\pi/2}\!\!\int_0^1 r^3(\cos^2\theta+\sin\theta\cos\theta)\,dr\,d\theta=\frac14\left(\frac{\pi}{4}+\frac12\right)$$
> 3. $\bar x=\dfrac{M_y}{M}=\dfrac{3}{2}\cdot\dfrac14\left(\dfrac\pi4+\dfrac12\right)=\dfrac{3\pi+6}{32}$.
> 4. Hem bölge hem yoğunluk $y=x$ doğrusuna göre simetrik olduğundan $\bar y=\bar x$.
>
> **Cevap:** $(\bar x,\bar y)=\left(\dfrac{3\pi+6}{32},\ \dfrac{3\pi+6}{32}\right)\approx(0{,}482,\ 0{,}482)$

---

## 10 Eğrisel integraller ve Green teoremi

> Modül: [[MAT3-10 Eğrisel integraller ve Green teoremi]] · Bu modülün kendi soruları: [[MAT3-10 Sorular ve örnekler]]

### S7. Parabol üzerinde skaler eğrisel integral
_Konu: Skaler eğrisel integral ($ds$) · Zorluk: Orta_  
Yabancı · Çıkmış final · [UCLA · Math 32B, Final (dönem belirtilmemiş) soru 1(b)](https://www.math.ucla.edu/~mjandr/Math32B/final.pdf#page=2)

$C$, $xy$-düzleminde $z=0,\ y=x^2,\ -2\le x\le2$ ile verilen eğri olsun. $f(x,y,z)=12\left(x+\sqrt y+z^3\right)$ için $\int_C f\,ds$ integralini hesaplayın.

> [!example]- Çözüm (önce kendin dene)
> 1. Eğriyi $\mathbf r(t)=(t,t^2,0)$ ile parametrize edin. Bu durumda $ds=\sqrt{1+4t^2}\,dt$ olur.
> 2. Eğri üzerinde $z=0$ ve $\sqrt y=|t|$ olduğundan $f=12(t+|t|)$.
> 3. $12t\sqrt{1+4t^2}$ tek fonksiyondur ve $[-2,2]$ üzerindeki integrali $0$ olur. Geriye çift kısım kalır:
> $$2\int_0^2 12t\sqrt{1+4t^2}\,dt=24\cdot\frac{1}{12}\left[(1+4t^2)^{3/2}\right]_0^2$$
>
> **Cevap:** $2\left(17^{3/2}-1\right)$ (kaynaktaki çözümle aynı)

---

### S8. Doğru parçası boyunca iş
_Konu: Vektörel eğrisel integral (parametrizasyon) · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [University of Maryland · MATH 241, Spring 2023 Exam 4 soru 5](https://www.math.umd.edu/~immortal/MATH241/exams/exam4spring2023.pdf#page=5)

$C$, $(0,1)$ noktasından $(8,3)$ noktasına giden doğru parçası olsun. Aşağıdaki integrali hesaplayın:
$$\int_C \left(x\,\mathbf i+xy\,\mathbf j\right)\cdot d\mathbf r$$

> [!example]- Çözüm (önce kendin dene)
> 1. $\mathbf r(t)=(8t,\ 1+2t)$, $0\le t\le1$ alın. Bu durumda $dx=8\,dt$ ve $dy=2\,dt$.
> 2. $$\int_0^1\left[8t\cdot8+8t(1+2t)\cdot2\right]dt=\int_0^1\left(80t+32t^2\right)dt=40+\frac{32}{3}$$
>
> **Cevap:** $\dfrac{152}{3}$

---

### S9. Korunumlu alan: karmaşık eğri, kolay hesap
_Konu: Potansiyel fonksiyon, eğrisel integraller için temel teorem · Zorluk: Orta_  
Yabancı · Çıkmış vize · [University of Maryland · MATH 241, Spring 2023 Exam 4 soru 4(a)](https://www.math.umd.edu/~immortal/MATH241/exams/exam4spring2023.pdf#page=4)

$C$, $\mathbf r(t)=t^2\,\mathbf i+t\cos t\,\mathbf j$, $0\le t\le\pi$ ile parametrize edilen eğri olsun. Kullandığınız teoremi belirterek hesaplayın:
$$\int_C (1+y)\,dx+x\,dy$$

> [!example]- Çözüm (önce kendin dene)
> 1. $P=1+y,\ Q=x$ için $P_y=1=Q_x$ olur ve alan $\mathbb R^2$'nin tamamında tanımlıdır. Dolayısıyla alan korunumludur.
> 2. Potansiyel fonksiyon: $f_x=1+y$ ise $f=x+xy+g(y)$ olur. $f_y=x$ koşulundan $g'=0$ çıkar. Böylece $f=x+xy$.
> 3. Uç noktalar: $\mathbf r(0)=(0,0)$ ve $\mathbf r(\pi)=(\pi^2,-\pi)$.
> 4. Eğrisel integraller için temel teoreme göre integral $f(\pi^2,-\pi)-f(0,0)=\pi^2+\pi^2(-\pi)$ olur.
>
> **Cevap:** $\pi^2-\pi^3$

---

### S10. Saat yönünde üçgende Green teoremi
_Konu: Green teoremi, yönlendirme işareti · Zorluk: Orta_  
Yabancı · Çıkmış vize · [University of Maryland · MATH 241, Spring 2023 Exam 4 soru 4(b)](https://www.math.umd.edu/~immortal/MATH241/exams/exam4spring2023.pdf#page=4)

$C$, köşeleri $(0,0)$, $(2,2)$ ve $(6,0)$ olan, saat yönünde dolaşılan üçgen olsun. Kullandığınız teoremi belirterek hesaplayın:
$$\oint_C 2xy\,dx+(x^2-7x)\,dy$$

> [!example]- Çözüm (önce kendin dene)
> 1. Green teoremine göre (pozitif yönde, yani saat yönünün tersine dolaşımda) $\oint P\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA$.
> 2. $Q_x-P_y=(2x-7)-2x=-7$ sabittir.
> 3. Üçgenin alanı $\tfrac12\cdot6\cdot2=6$ olduğundan saat yönünün tersine dolaşımda integral $-7\cdot6=-42$ olur.
> 4. Eğri saat yönünde dolaşıldığı için işaret değişir.
>
> **Cevap:** $42$

---

### S11. Yamuk sınırında Green teoremi
_Konu: Green teoremi (alanla ilişki) · Zorluk: Kolay_  
Yabancı · Çıkmış final · [Cornell · Math 1920, Fall 2016 Final soru 8](https://pi.math.cornell.edu/%7Eweb1920/pdf/2016.fall.final.pdf#page=2)

Düzlemde $\mathbf F=\langle x^2-y,\ x-y^2\rangle$ vektör alanı veriliyor. Green teoremini kullanarak $\oint_{\partial T}\mathbf F\cdot d\mathbf r$ integralini hesaplayın. Burada $\partial T$, $x$-eksenine paralel kenarlarının uzunlukları 1 ve 2, yüksekliği 1 olan bir yamuğun saat yönünün tersine yönlendirilmiş sınırıdır.

> [!example]- Çözüm (önce kendin dene)
> 1. $Q_x-P_y=1-(-1)=2$ sabittir. Bu yüzden integral $2\cdot\text{Alan}(T)$ olur ve yamuğun tam konumu önemli değildir.
> 2. Yamuğun alanı $\dfrac{(1+2)}{2}\cdot1=\dfrac32$.
> 3. Not: $\mathbf F=\langle -y/2,\ x/2\rangle$ alınırsa $Q_x-P_y=1$ olur ve Green teoremi doğrudan alanı verir: $A=\tfrac12\oint x\,dy-y\,dx$.
>
> **Cevap:** $3$

---

### S12. Rotasyoneli sıfır ama korunumlu mu?
_Konu: Korunumlu alan, yoldan bağımsızlık, tanım bölgesinin rolü · Zorluk: Zor_  
Yabancı · Çıkmış final · [UCLA · Math 32B, Final (dönem belirtilmemiş) soru 4(a)(b)](https://www.math.ucla.edu/~mjandr/Math32B/final.pdf#page=3)

Cevaplarınızı tam olarak gerekçelendirin.
(a) $\mathbf F(x,y,z)=\dfrac{(x,y,0)}{x^2+y^2}$ alanı $\mathbb R^3-(z\text{-ekseni})$ üzerinde korunumlu mudur?
(b) $\mathbf F(x,y,z)=\dfrac{(-y,x,0)}{x^2+y^2}$ alanı $\mathbb R^3-(z\text{-ekseni})$ üzerinde korunumlu mudur?

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $f=\tfrac12\ln(x^2+y^2)$ fonksiyonunu deneyin: $\nabla f=\left(\dfrac{x}{x^2+y^2},\dfrac{y}{x^2+y^2},0\right)=\mathbf F$. Potansiyel, tanım bölgesinin tamamında tanımlı olduğundan alan korunumludur.
> 2. (b) Rotasyonel sıfırdır, çünkü $\partial_x\!\left(\tfrac{x}{x^2+y^2}\right)-\partial_y\!\left(\tfrac{-y}{x^2+y^2}\right)=\tfrac{y^2-x^2}{(x^2+y^2)^2}+\tfrac{x^2-y^2}{(x^2+y^2)^2}=0$. Ancak bölge basit bağlantılı değildir, bu yüzden bu tek başına yeterli değildir.
> 3. $z=0$ düzleminde birim çemberi $\mathbf r(t)=(\cos t,\sin t,0)$ ile saat yönünün tersine dolaşın. Bu durumda $\mathbf F\cdot\mathbf r'=\sin^2t+\cos^2t=1$ olur ve $\oint\mathbf F\cdot d\mathbf r=2\pi\ne0$ bulunur.
> 4. Kapalı bir eğri üzerindeki integral sıfırdan farklı olduğundan alan yoldan bağımsız değildir.
>
> **Cevap:** (a) Evet, potansiyel $\tfrac12\ln(x^2+y^2)$. (b) Hayır, birim çember üzerindeki dolaşım $2\pi\neq0$ (kaynaktaki çözümle aynı).

---

### S13. Bir alanın korunumlu olmadığını gösterme
_Konu: Korunumlu alan testi (rotasyonel) · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [University of Maryland · MATH 241, Spring 2023 Exam 4 soru 3](https://www.math.umd.edu/~immortal/MATH241/exams/exam4spring2023.pdf#page=3)

Aşağıdaki vektör alanının korunumlu olmadığını kanıtlayın:
$$\mathbf F(x,y,z)=xz\,\mathbf i+(z-y)\,\mathbf j+y\,\mathbf k$$

> [!example]- Çözüm (önce kendin dene)
> 1. $P=xz,\ Q=z-y,\ R=y$ alın. Korunumlu bir $C^1$ alanda karışık türevler eşleşmelidir: $P_z=R_x$, $P_y=Q_x$ ve $Q_z=R_y$.
> 2. $P_z=x$ fakat $R_x=0$ olduğundan bu koşul $x\neq0$ için sağlanmaz. Yani $\nabla\times\mathbf F=(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)=(1-1,\ x-0,\ 0-0)=(0,x,0)\neq\mathbf 0$.
> 3. Rotasyoneli sıfır olmayan bir alan bir gradyan olamaz.
>
> **Cevap:** $\nabla\times\mathbf F=(0,x,0)\ne\mathbf 0$ olduğundan $\mathbf F$ korunumlu değildir.

---

## Kaynak listesi

- [UC Berkeley · Math 53 · Spring 2007 · Midterm 2 (M. Hutchings)](https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf)
- [UCLA · Math 32B · Final (dönem belirtilmemiş, çözümlü)](https://www.math.ucla.edu/~mjandr/Math32B/final.pdf)
- [Cornell · Math 1920 · Fall 2016 · Final](https://pi.math.cornell.edu/%7Eweb1920/pdf/2016.fall.final.pdf)
- [University of Maryland · MATH 241 · Spring 2023 · Exam 4](https://www.math.umd.edu/~immortal/MATH241/exams/exam4spring2023.pdf)
- [University of Kentucky · MA 213 · Fall 2017 · Exam 3](https://www.ms.uky.edu/~ma213/213-f18/_assets/old-exams/MA213_F17_Exam_3.pdf)
