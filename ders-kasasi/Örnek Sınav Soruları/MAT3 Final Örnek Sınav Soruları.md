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

**Toplam 32 soru**
- [[MAT3-09 Üç katlı integraller, silindirik ve küresel koordinatlar]]: 15 soru
- [[MAT3-10 Eğrisel integraller ve Green teoremi]]: 17 soru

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

### S7. Küresel Koordinatlarda Üç Katlı İntegral Kurma
_Konu: Üç katlı integraller (küresel koordinatlar) · Zorluk: Kolay_  
Türkiye · Çıkmış bütünleme · [Ondokuz Mayıs Üniversitesi · MAT 212, 16.07.2024 Bütünleme, Soru 7](https://mat-fen.omu.edu.tr/en/degisken/odevler-quizler-calisma-sorulari-cevap-anahtarlari-2/AnalizIV18072024.pdf#page=1)

$D = \{(x,y,z) \in \mathbb{R}^3 \mid x^2 + y^2 + z^2 \le 4\}$ olmak üzere
$$\iiint_D e^{\sqrt{x^2+y^2+z^2}}\,dV$$
integralini küresel koordinatlarda ifade ediniz.

> [!example]- Çözüm (önce kendin dene)
> 1. Küresel koordinat dönüşümü $x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$ şeklinde tanımlanır.
> 2. $D$ bölgesi merkezi orijinde ve yarıçapı $2$ olan dolu küre olduğundan sınırlar $0 \le \rho \le 2$, $0 \le \phi \le \pi$ ve $0 \le \theta \le 2\pi$ olur.
> 3. İntegrandda $\sqrt{x^2+y^2+z^2} = \rho$ ve hacim elemanı (Jakobiyen mutlak değeriyle) $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ olarak yazılır.
> 4. İntegral üç katlı ardışık integral biçiminde $\int_0^{2\pi} \int_0^\pi \int_0^2 e^{\rho}\,\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ şeklinde elde edilir.
> 5. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\displaystyle \int_0^{2\pi} \int_0^\pi \int_0^2 e^{\rho}\,\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$

---

### S8. Küresel Koordinat Dönüşümünün Jakobiyeni
_Konu: Üç katlı integrallerde Jakobiyen (küresel koordinatlar) · Zorluk: Orta_  
Türkiye · Çıkmış bütünleme · [Ondokuz Mayıs Üniversitesi · MAT 212, 2020-2021 Bütünleme, Soru 7b](https://mat-fen.omu.edu.tr/en/degisken/odevler-quizler-calisma-sorulari-cevap-anahtarlari-2/analiz%20IV%20b%C3%BCt%C3%BCnleme%20%C3%A7%C3%B6z%C3%BCmleri.pdf#page=1)

$x = r\sin\theta\cos\varphi$, $y = r\sin\theta\sin\varphi$, $z = r\cos\theta$ ise $\dfrac{\partial(x,y,z)}{\partial(r,\theta,\varphi)}$ Jakobiyenini (Jakobyen matrisinin determinantı) bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. Kısmi türevlerden oluşan $3\times 3$ Jakobyen matrisinin determinantını yazalım:
> $$\frac{\partial(x,y,z)}{\partial(r,\theta,\varphi)} = \begin{vmatrix} \sin\theta\cos\varphi & r\cos\theta\cos\varphi & -r\sin\theta\sin\varphi \\ \sin\theta\sin\varphi & r\cos\theta\sin\varphi & r\sin\theta\cos\varphi \\ \cos\theta & -r\sin\theta & 0 \end{vmatrix}$$
> 2. Üçüncü satıra göre açılım yapalım:
> $$\cos\theta\Big(r^2\cos\theta\sin\theta\cos^2\varphi + r^2\cos\theta\sin\theta\sin^2\varphi\Big) - (-r\sin\theta)\Big(r\sin^2\theta\cos^2\varphi + r\sin^2\theta\sin^2\varphi\Big)$$
> 3. $\cos^2\varphi + \sin^2\varphi = 1$ özdeşliğini kullanalım:
> $$r^2\cos^2\theta\sin\theta + r^2\sin^3\theta = r^2\sin\theta(\cos^2\theta + \sin^2\theta) = r^2\sin\theta$$
> 4. Kaynaktaki cevapla aynı.
>
> **Cevap:** $r^2\sin\theta$

---

### S9. İki paraboloid arasındaki hacim (silindirik koordinatlar)
_Konu: Üç katlı integraller — silindirik koordinatlar ve hacim · Zorluk: Orta_  
Yabancı · Çıkmış vize · [University of Kentucky · MA 213, Güz 2018 Exam 3, Soru 3](https://www.ms.uky.edu/~perry/213-s19/_assets/old-exams/MA213_F18_Exam_3_KEY.pdf#page=4)

Bu sorunun amacı, $y = x^2 + z^2$ ve $y = 8 - x^2 - z^2$ paraboloidleri tarafından çevrelenen cismin hacmini bulmaktır.

(a) $x = r\cos\theta$, $z = r\sin\theta$ silindirik koordinatlarını kullanarak bölgeyi tanımlayınız.  
(b) Cismin hacmi için silindirik koordinatlarda bir üç katlı integral yazınız.  
(c) Üç katlı integrali hesaplayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. Verilen koordinatlarda $x^2 + z^2 = r^2$ olduğundan paraboloidler $y = r^2$ ve $y = 8 - r^2$ biçimini alır. İki yüzeyin kesişimini bulmak için $r^2 = 8 - r^2$ denklemini çözelim: $2r^2 = 8 \implies r^2 = 4 \implies r = 2$ ($r \ge 0$).
> 2. Bölgenin $xz$-düzlemindeki izdüşümü $x^2 + z^2 \le 4$ diski olduğundan $0 \le r \le 2$ ve $0 \le \theta \le 2\pi$ olur. Bu aralıkta $r^2 \le 8 - r^2$ sağlandığından $y$ sınırları $r^2 \le y \le 8 - r^2$ şeklindedir.
> 3. Hacim elemanı $dV = r\,dy\,dr\,d\theta$ olmak üzere hacim integrali:
> $$V = \int_0^{2\pi} \int_0^2 \int_{r^2}^{8-r^2} r\,dy\,dr\,d\theta$$
> 4. En içteki $y$ integralini hesaplayalım:
> $$\int_{r^2}^{8-r^2} r\,dy = r(8 - r^2 - r^2) = (8 - 2r^2)r$$
> 5. $r$'ye göre integrali hesaplayalım:
> $$\int_0^2 (8r - 2r^3)\,dr = \left[4r^2 - \frac{1}{2}r^4\right]_0^2 = 4(4) - \frac{1}{2}(16) = 16 - 8 = 8$$
> 6. En dıştaki $\theta$ integralini alalım:
> $$\int_0^{2\pi} 8\,d\theta = 16\pi$$
> 7. Kaynaktaki cevapla aynı.
>
> **Cevap:** (a) $0 \le r \le 2$, $0 \le \theta \le 2\pi$, $r^2 \le y \le 8 - r^2$; (b) $\int_0^{2\pi} \int_0^2 \int_{r^2}^{8-r^2} r\,dy\,dr\,d\theta$; (c) $16\pi$

---

### S10. Silindir ve küre kesişiminin hacmi (silindirik koordinatlar)
_Konu: Üç katlı integraller — silindirik koordinatlar ve hacim · Zorluk: Orta_  
Yabancı · Çıkmış vize · [University of Kentucky · MA 213, Güz 2018 Exam 3, Soru 5](https://www.ms.uky.edu/~perry/213-s19/_assets/old-exams/MA213_F18_Exam_3_KEY.pdf#page=6)

Bu sorunun amacı, hem $x^2 + y^2 = 1$ silindirinin hem de $x^2 + y^2 + z^2 = 4$ küresinin içinde kalan cismin hacmini bulmaktır.

(a) Cismi silindirik koordinatlarda tanımlayarak $r$, $\theta$ ve $z$ aralıklarını yazınız.  
(b) Hacim integralini silindirik koordinatlarda kurunuz.  
(c) İntegrali hesaplayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. Silindirik koordinatlarda $x^2 + y^2 = r^2$ olduğundan $x^2 + y^2 \le 1$ koşulu $0 \le r \le 1$ ve $0 \le \theta \le 2\pi$ sınırlarını verir.
> 2. Küre denklemi $r^2 + z^2 = 4$ olur. Soru metnine göre tam cisim için $-\sqrt{4 - r^2} \le z \le \sqrt{4 - r^2}$ olur; kaynakta verilen şekil ise yalnızca üst yarıyı ($0 \le z \le \sqrt{4 - r^2}$) göstermektedir (cevap anahtarı her iki yorumu da tutarlı olduğu sürece doğru kabul etmektedir).
> 3. Şekildeki üst yarı ($z \ge 0$) için hacim integrali:
> $$V_{\text{üst}} = \int_0^{2\pi} \int_0^1 \int_0^{\sqrt{4-r^2}} r\,dz\,dr\,d\theta$$
> (Tam cisim için $z$ alt sınırı $-\sqrt{4-r^2}$ alınır ve $V = 2V_{\text{üst}}$ olur.)
> 4. Önce $z$ integralini alalım:
> $$\int_0^{\sqrt{4-r^2}} r\,dz = r\sqrt{4 - r^2}$$
> 5. $r$ integralinde $u = 4 - r^2$ değişken değiştirmesi yapalım ($du = -2r\,dr$; $r=0 \implies u=4$, $r=1 \implies u=3$):
> $$\int_0^1 r\sqrt{4 - r^2}\,dr = \int_3^4 \frac{\sqrt{u}}{2}\,du = \left[\frac{1}{3}u^{3/2}\right]_3^4 = \frac{1}{3}(4^{3/2} - 3^{3/2}) = \frac{8 - 3\sqrt{3}}{3}$$
> 6. $\theta$ üzerinden $[0, 2\pi]$ aralığında integral alınca $V_{\text{üst}} = \frac{2\pi}{3}(8 - 3\sqrt{3})$, tam cisim için $V = \frac{4\pi}{3}(8 - 3\sqrt{3})$ bulunur.
> 7. Kaynaktaki cevapla aynı (kaynakta şekle göre $0 \le z \le \sqrt{4-r^2}$ ile $\frac{2\pi}{3}(8-3\sqrt{3})$ hesaplanmış, $-\sqrt{4-r^2} \le z \le \sqrt{4-r^2}$ sınırlarının da geçerli olduğu belirtilmiştir).
>
> **Cevap:** Üst yarı şekline göre $0 \le r \le 1,\ 0 \le \theta \le 2\pi,\ 0 \le z \le \sqrt{4-r^2}$ ve $\frac{2\pi}{3}(8 - 3\sqrt{3})$ (metindeki tam cisim için $-\sqrt{4-r^2} \le z \le \sqrt{4-r^2}$ ve $\frac{4\pi}{3}(8 - 3\sqrt{3})$).

---

### S11. Dikdörtgen koordinatlarda üç katlı integral ile kütle kurulumu
_Konu: Üç katlı integraller — sınır kurma · Zorluk: Orta_  
Yabancı · Çıkmış vize · [University of Maryland · MATH 241, Güz 2020 Exam 3, Soru 4](https://www.math.umd.edu/~immortal/MATH241/exams/exam3fall2020soln.pdf#page=5)

$C\ge 1$ bir sabit olsun (sınavda öğrenci numarasından üretiliyordu).

$D$, aşağıdaki dört yüzeyle sınırlı katı cisim olsun:
$$y = C^2 - x^2, \quad y = x + C, \quad z = y, \quad z = 2y$$
Bir noktadaki yoğunluk $f(x, y, z) = z$ fonksiyonu ile veriliyorsa, $D$'nin kütlesi için dikdörtgen koordinatlarda katlı (iterated) üç katlı integrali kurunuz; ancak hesaplamayınız.  
*(Ortaya çıkan integrali hesaplamamalısınız!)*

> [!example]- Çözüm (önce kendin dene)
> 1. $C \ge 1$ olmak üzere, cismin $xy$-düzlemindeki izdüşüm bölgesi $R$'nin yan sınırları $y = C^2 - x^2$ parabolü ve $y = x + C$ doğrusudur. Kesişim noktalarını bulalım:
> $$C^2 - x^2 = x + C \implies x^2 + x + (C - C^2) = 0 \implies x^2 + x - C(C - 1) = 0$$
> 2. Çarpanlara ayıralım:
> $$(x + C)(x - (C - 1)) = 0 \implies x = -C \text{ ve } x = C - 1$$
> 3. $[-C, C - 1]$ aralığında $(C^2 - x^2) - (x + C) = -(x + C)(x - C + 1) \ge 0$ olduğundan üst eğri $y = C^2 - x^2$, alt eğri $y = x + C$'dir. Ayrıca bu aralıkta $x \ge -C \implies y \ge x + C \ge 0$ olduğundan $y \le 2y$ sağlanır; yani $y \le z \le 2y$ olur.
> 4. Yoğunluk $f(x, y, z) = z$ ve hacim elemanı $dV = dz\,dy\,dx$ ile kütle integrali kurulur:
> $$\text{Kütle} = \iiint_D z\,dV = \int_{-C}^{C-1} \int_{x+C}^{C^2-x^2} \int_y^{2y} z\,dz\,dy\,dx$$
> 5. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\displaystyle \int_{-C}^{C-1} \int_{x+C}^{C^2-x^2} \int_y^{2y} z\,dz\,dy\,dx$

---

### S12. Paraboloid ve koni arasındaki cismin kütlesi (silindirik koordinatlar)
_Konu: Üç katlı integraller — sınır kurma ve silindirik koordinatlar · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [University of Maryland · MATH 241, Güz 2020 Exam 3, Soru 5](https://www.math.umd.edu/~immortal/MATH241/exams/exam3fall2020soln.pdf#page=6)

$D$, birinci oktantta bulunan ve $z = x^2 + y^2$ paraboloidi ile $z = 2\sqrt{x^2 + y^2}$ konisi arasında kalan katı cisim olsun.

Bir noktadaki yoğunluk $f(x, y, z) = x^2$ fonksiyonu ile veriliyorsa, $D$'nin kütlesi için silindirik koordinatlarda katlı (iterated) üç katlı integrali kurunuz; ancak hesaplamayınız.  
*(Ortaya çıkan integrali hesaplamamalısınız!)*

> [!example]- Çözüm (önce kendin dene)
> 1. Silindirik koordinatlarda $x = r\cos\theta$, $y = r\sin\theta$, $x^2 + y^2 = r^2$ olduğundan paraboloid $z = r^2$, koni ise $z = 2r$ ($r \ge 0$) olur.
> 2. İki yüzeyin kesişimini bulalım:
> $$r^2 = 2r \implies r(r - 2) = 0 \implies r = 0 \ (z = 0) \text{ ve } r = 2 \ (z = 4)$$
> 3. $0 \le r \le 2$ için $r^2 \le 2r$ olduğundan (örneğin $r = 1$ için $1 \le 2$), $z$ sınırları $r^2 \le z \le 2r$ şeklindedir.
> 4. Cisim birinci oktantta ($x \ge 0, y \ge 0, z \ge 0$) yer aldığından $xy$-düzlemindeki izdüşüm bölgesi $R$, yarıçapı $2$ olan birinci bölgedeki çeyrek disktir: $0 \le r \le 2$ ve $0 \le \theta \le \frac{\pi}{2}$.
> 5. Yoğunluk $f(x, y, z) = x^2 = r^2\cos^2\theta$ ve $dV = r\,dz\,dr\,d\theta$ olduğundan kütle integrali:
> $$\text{Kütle} = \iiint_D x^2\,dV = \int_0^{\pi/2} \int_0^2 \int_{r^2}^{2r} r^2\cos^2\theta \cdot r\,dz\,dr\,d\theta$$
> 6. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\displaystyle \int_0^{\pi/2} \int_0^2 \int_{r^2}^{2r} r^2\cos^2\theta \, r \, dz \, dr \, d\theta$

---

### S13. Küre içi, silindir dışı bölgenin hacmi (küresel koordinatlar)
_Konu: Üç katlı integraller — küresel koordinatlar ve sınır kurma · Zorluk: Orta_  
Yabancı · Çıkmış vize · [University of Maryland · MATH 241, Güz 2020 Exam 3, Soru 7](https://www.math.umd.edu/~immortal/MATH241/exams/exam3fall2020soln.pdf#page=8)

$D$, $x^2 + y^2 + z^2 = 16$ küresinin içinde ve $x^2 + y^2 = 4$ silindirinin dışında kalan katı cisim olsun.

$D$'nin hacmini veren, küresel koordinatlarda bir katlı (iterated) üç katlı integral yazınız.  
*(Ortaya çıkan integrali hesaplamamalısınız!)*

> [!example]- Çözüm (önce kendin dene)
> 1. Küresel koordinatlarda $x^2 + y^2 + z^2 = \rho^2$ ve $x^2 + y^2 = \rho^2\sin^2\phi$'dir. Küre $\rho = 4$, silindir ise $\rho^2\sin^2\phi = 4 \implies \rho\sin\phi = 2$ ($\rho \ge 0,\ \sin\phi \ge 0$) yani $\rho = 2\csc\phi$ denklemiyle verilir.
> 2. Küre içinde ($\rho \le 4$) ve silindir dışında ($\rho\sin\phi \ge 2 \implies \rho \ge 2\csc\phi$) kalmak için $2\csc\phi \le \rho \le 4$ olmalıdır.
> 3. Bu sınırların kesiştiği $\phi$ açılarını bulalım:
> $$2\csc\phi = 4 \implies \sin\phi = \frac{1}{2} \implies \phi = \frac{\pi}{6} \text{ ve } \phi = \frac{5\pi}{6}$$
> (Not: Kaynak çözümünde ara adımda yazım hatasıyla $\sin\phi = 2$ yazılmış olsa da açılar $\frac{\pi}{6}$ ve $\frac{5\pi}{6}$ olarak doğru bulunmuştur.)
> 4. $\phi \in [\frac{\pi}{6}, \frac{5\pi}{6}]$ aralığında $2\csc\phi \le 4$ sağlanır. Bölge $z$-ekseni etrafında tam dönme simetrisine sahip olduğundan $0 \le \theta \le 2\pi$ olur.
> 5. Hacim elemanı $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ ile integral:
> $$V = \iiint_D 1\,dV = \int_0^{2\pi} \int_{\pi/6}^{5\pi/6} \int_{2\csc\phi}^{4} \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$$
> 6. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\displaystyle \int_0^{2\pi} \int_{\pi/6}^{5\pi/6} \int_{2\csc\phi}^{4} \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$

---

### S14. İki koni ve iki küre arasındaki bölgenin hacmi (küresel koordinatlar)
_Konu: Üç katlı integraller — küresel koordinatlar ve hacim · Zorluk: Zor_  
Yabancı · Örnek/pratik sınav · [Harvard University · Math 21a, Güz 2009 Final Practice III, Soru 9](https://legacy-www.math.harvard.edu/archive/21a_fall_09/final/solution3.pdf#page=11)

$\mathbf{R}^3$ uzayındaki bir $W$ bölgesi aşağıdaki bağıntılarla verilmektedir:
$$x^2 + y^2 \le z^2 \le 3(x^2 + y^2)$$
$$1 \le x^2 + y^2 + z^2 \le 4$$
$$x \ge 0$$

1. $W$ bölgesini çiziniz.  
2. $W$ bölgesinin hacmini bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. Küresel koordinatlarda $1 \le \rho^2 \le 4$ koşulu $1 \le \rho \le 2$ (yarıçapları $1$ ve $2$ olan iki küre arasındaki kabuk) anlamına gelir. $x \ge 0$ koşulu ise $\cos\theta \ge 0$ yani $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ demektir.
> 2. Konik eşitsizlikte $x^2 + y^2 = \rho^2\sin^2\phi$ ve $z^2 = \rho^2\cos^2\phi$ yerine yazılırsa:
> $$\sin^2\phi \le \cos^2\phi \le 3\sin^2\phi$$
> $z \ge 0$ ($\phi \in [0, \frac{\pi}{2}]$) için $\tan\phi \le 1$ ve $\tan\phi \ge \frac{1}{\sqrt{3}}$, dolayısıyla $\frac{\pi}{6} \le \phi \le \frac{\pi}{4}$ bulunur.  
> $z \le 0$ ($\phi \in [\frac{\pi}{2}, \pi]$) için simetriyle $\frac{3\pi}{4} \le \phi \le \frac{5\pi}{6}$ bulunur.
> 3. Geometrik olarak $W$, $x \ge 0$ yarı uzayında, $1$ ve $2$ yarıçaplı iki eşmerkezli küre arasında ve $\phi = \frac{\pi}{6}, \frac{\pi}{4}$ (ile alt yarıda $\phi = \frac{3\pi}{4}, \frac{5\pi}{6}$) çift konilerinin arasında sıkışmış iki simetrik parçadan oluşan bölgedir.
> 4. Hacmi iki parçanın toplamı olarak yazalım:
> $$V = \int_1^2 \int_{\pi/6}^{\pi/4} \int_{-\pi/2}^{\pi/2} \rho^2\sin\phi\,d\theta\,d\phi\,d\rho + \int_1^2 \int_{3\pi/4}^{5\pi/6} \int_{-\pi/2}^{\pi/2} \rho^2\sin\phi\,d\theta\,d\phi\,d\rho$$
> 5. İki parça $\phi = \frac{\pi}{2}$ düzlemine göre simetrik olduğundan değerleri eşittir. İlk integralin ayrılabilir çarpanlarını hesaplayalım:
> $$\int_1^2 \rho^2\,d\rho = \left[\frac{\rho^3}{3}\right]_1^2 = \frac{8 - 1}{3} = \frac{7}{3}, \qquad \int_{-\pi/2}^{\pi/2} d\theta = \pi$$
> $$\int_{\pi/6}^{\pi/4} \sin\phi\,d\phi = [-\cos\phi]_{\pi/6}^{\pi/4} = -\frac{\sqrt{2}}{2} + \frac{\sqrt{3}}{2} = \frac{\sqrt{3} - \sqrt{2}}{2}$$
> 6. Bir parçanın hacmi $\frac{7}{3} \cdot \pi \cdot \frac{\sqrt{3}-\sqrt{2}}{2}$ olduğundan iki parçanın toplamı:
> $$V = 2 \cdot \frac{7\pi(\sqrt{3} - \sqrt{2})}{6} = \frac{7}{3}\pi(\sqrt{3} - \sqrt{2})$$
> 7. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\displaystyle \frac{7}{3}\pi(\sqrt{3} - \sqrt{2})$

---

### S15. Üç koordinat sisteminde üç katlı integral kurulumu
_Konu: Üç katlı integraller — sınır kurma, silindirik ve küresel koordinatlar · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [Harvard University · Math 21a, Güz 2009 Final Practice III, Soru 11](https://legacy-www.math.harvard.edu/archive/21a_fall_09/final/solution3.pdf#page=13)

$f(x, y, z) = xyz$ fonksiyonunu, uzayda
$$0 \le z \le \sqrt{1 - x^2 - y^2}, \quad x^2 + y^2 \le 1, \quad x - y \ge 0, \quad y \ge 0$$
eşitsizlikleriyle tanımlanan katı cisim üzerinden integre etmek için sırasıyla dikdörtgen, silindirik ve küresel koordinatları kullanınız.

> [!example]- Çözüm (önce kendin dene)
> 1. **Dikdörtgen koordinatlar:** $xy$-düzlemindeki izdüşüm bölgesi $x^2 + y^2 \le 1$, $0 \le y \le x$ koşullarıyla birinci bölgede $y = 0$ ile $y = x$ doğruları arasında kalan $\frac{\pi}{4}$ açılı daire dilimidir. $y = x$ ile $x^2 + y^2 = 1$ çemberinin birinci bölgedeki kesişimi $2y^2 = 1 \implies y = \frac{1}{\sqrt{2}}$ noktasındadır. Tek integral olarak yazmak için $dx\,dy$ sırasını seçelim: $0 \le y \le \frac{1}{\sqrt{2}}$ iken $y \le x \le \sqrt{1 - y^2}$ ve $0 \le z \le \sqrt{1 - x^2 - y^2}$ olur:
> $$\int_0^{1/\sqrt{2}} \int_y^{\sqrt{1-y^2}} \int_0^{\sqrt{1-x^2-y^2}} xyz\,dz\,dx\,dy$$
> 2. **Silindirik koordinatlar:** $xy$-düzlemindeki daire dilimi $0 \le r \le 1$ ve $0 \le \theta \le \frac{\pi}{4}$ ile tanımlanır; $z$ sınırları $0 \le z \le \sqrt{1 - r^2}$ olur. $xyz = (r\cos\theta)(r\sin\theta)z$ ve $dV = r\,dz\,d\theta\,dr$ ile:
> $$\int_0^1 \int_0^{\pi/4} \int_0^{\sqrt{1-r^2}} r^3\cos\theta\sin\theta \, z\,dz\,d\theta\,dr$$
> 3. **Küresel koordinatlar:** Üst yarım kürede $0 \le \rho \le 1$ ve $0 \le \phi \le \frac{\pi}{2}$, daire diliminde $0 \le \theta \le \frac{\pi}{4}$ olur. $x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$ ve $dV = \rho^2\sin\phi\,d\phi\,d\theta\,d\rho$ yerine yazılırsa:
> $$\int_0^1 \int_0^{\pi/4} \int_0^{\pi/2} \rho^3\cos\phi\sin^2\phi\cos\theta\sin\theta \cdot \rho^2\sin\phi\,d\phi\,d\theta\,d\rho$$
> 4. (İsteğe bağlı sayısal kontrol: Küresel integralden $\left(\int_0^1 \rho^5\,d\rho\right)\left(\int_0^{\pi/4}\cos\theta\sin\theta\,d\theta\right)\left(\int_0^{\pi/2}\sin^3\phi\cos\phi\,d\phi\right) = \frac{1}{6}\cdot\frac{1}{4}\cdot\frac{1}{4} = \frac{1}{96}$ bulunur.)
> 5. Kaynaktaki cevapla aynı (kaynakta her üç koordinat sistemindeki integral kurulumu verilmiş, sayısal değer ayrıca hesaplanmamıştır).
>
> **Cevap:** Dikdörtgen: $\displaystyle \int_0^{1/\sqrt{2}} \int_y^{\sqrt{1-y^2}} \int_0^{\sqrt{1-x^2-y^2}} xyz\,dz\,dx\,dy$; Silindirik: $\displaystyle \int_0^1 \int_0^{\pi/4} \int_0^{\sqrt{1-r^2}} r^3\cos\theta\sin\theta \, z\,dz\,d\theta\,dr$; Küresel: $\displaystyle \int_0^1 \int_0^{\pi/4} \int_0^{\pi/2} \rho^5\cos\phi\sin^3\phi\cos\theta\sin\theta\,d\phi\,d\theta\,d\rho$ (sayısal değer: $\frac{1}{96}$).

---

## 10 Eğrisel integraller ve Green teoremi

> Modül: [[MAT3-10 Eğrisel integraller ve Green teoremi]] · Bu modülün kendi soruları: [[MAT3-10 Sorular ve örnekler]]

### S16. Parabol üzerinde skaler eğrisel integral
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

### S17. Doğru parçası boyunca iş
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

### S18. Korunumlu alan: karmaşık eğri, kolay hesap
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

### S19. Saat yönünde üçgende Green teoremi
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

### S20. Yamuk sınırında Green teoremi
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

### S21. Rotasyoneli sıfır ama korunumlu mu?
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

### S22. Bir alanın korunumlu olmadığını gösterme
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

### S23. Üç Boyutta Doğru Parçası Üzerinde Vektörel Eğrisel İntegral
_Konu: Vektörel eğrisel integral · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Louisiana State University · MATH 2057, Yaz 2006 Test 3, Soru 1](https://www.math.lsu.edu/~rich/2057downloads/2057T3Su06_Solutions.pdf#page=1)

$\vec{F}(x,y,z) = y\,\vec{i} + x\,\vec{j} + (x+y)\,\vec{k}$ ve $C$, $(1,0,2)$ noktasından $(4,4,7)$ noktasına giden doğru parçası ise $\int_C \vec{F}\cdot d\vec{r}$ integralini bulunuz. *(İpucu: Doğru parçasını parametreleştiriniz.)*

> [!example]- Çözüm (önce kendin dene)
> 1. Doğrultu vektörü $(4-1,\, 4-0,\, 7-2) = (3, 4, 5)$ olduğundan $C$ doğru parçasını $0 \le t \le 1$ için
> $$\vec{r}(t) = (1 + 3t,\, 4t,\, 2 + 5t)$$
> şeklinde parametreleştirelim. Türev vektörü $\vec{r}'(t) = (3, 4, 5)$ olur.
> 2. $\vec{F}$ alanını eğri üzerinde değerlendirelim:
> $$\vec{F}(\vec{r}(t)) = (4t,\, 1+3t,\, (1+3t)+4t) = (4t,\, 1+3t,\, 1+7t)$$
> 3. İç çarpımı alıp $0$'dan $1$'e integre edelim:
> $$\int_C \vec{F}\cdot d\vec{r} = \int_0^1 \big(4t(3) + (1+3t)(4) + (1+7t)(5)\big)\,dt = \int_0^1 (59t + 9)\,dt$$
> 4. Hesabı tamamlayalım:
> $$\left[\frac{59}{2}t^2 + 9t\right]_0^1 = \frac{59}{2} + 9 = \frac{77}{2}$$
> 5. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\dfrac{77}{2}$

---

### S24. Vektörel Eğrisel İntegral ve Green Teoremi (Dört Farklı Yöntem)
_Konu: Vektörel eğrisel integral ve Green teoremi · Zorluk: Orta_  
Yabancı · Çıkmış final · [University of Oklahoma · MATH 2443, Bahar 2003 Final, Soru I](https://math.ou.edu/~dmccullough/teaching/s03-2443-5/tests/finala.pdf#page=1)

$C$, $xy$-düzleminde saat yönünün tersine yönlendirilmiş $x^2 + y^2 = 1$ çemberi olsun. $C$'yi $0 \le t \le 2\pi$ için $\vec{r}(t) = \cos(t)\,\vec{i} + \sin(t)\,\vec{j}$ vektör değerli fonksiyonuyla parametrelendirilmiş olarak ele alınız. Hız vektörü $\vec{r}'(t) = -\sin(t)\,\vec{i} + \cos(t)\,\vec{j} = -y\,\vec{i} + x\,\vec{j}$'nin uzunluğu $1$ olduğundan birim teğet vektör $\vec{T}$'ye eşit olduğuna dikkat ediniz.
1. $\int_C (y\,\vec{i} - x\,\vec{j}) \cdot d\vec{r}$ integralini doğrudan bir vektör alanının eğrisel integrali tanımından hesaplayınız.
2. $\int_C (y\,\vec{i} - x\,\vec{j}) \cdot d\vec{r}$ integralini $\int_C (P\,\vec{i} + Q\,\vec{j})\cdot d\vec{r} = \int_C P\,dx + Q\,dy$ eşitliğini kullanarak doğrudan hesaplayınız.
3. $\int_C (y\,\vec{i} - x\,\vec{j}) \cdot d\vec{r}$ integralini, bir vektör alanının eğrisel integralinin $\vec{F}\cdot\vec{T}$ ifadesini içeren yorumunu kullanarak hesaplayınız.
4. $\int_C (y\,\vec{i} - x\,\vec{j}) \cdot d\vec{r}$ integralini Green Teoremi'ni kullanarak hesaplayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. **Tanım ile:** $\vec{F}(\vec{r}(t)) = \sin(t)\,\vec{i} - \cos(t)\,\vec{j}$ ve $\vec{r}'(t) = -\sin(t)\,\vec{i} + \cos(t)\,\vec{j}$ olduğundan:
> $$\int_0^{2\pi} \vec{F}(\vec{r}(t))\cdot\vec{r}'(t)\,dt = \int_0^{2\pi} \left(-\sin^2 t - \cos^2 t\right)dt = \int_0^{2\pi} (-1)\,dt = -2\pi$$
> 2. **$P\,dx + Q\,dy$ biçimiyle:** $P = y$, $Q = -x$, $dx = -\sin(t)\,dt$, $dy = \cos(t)\,dt$ yazılırsa:
> $$\int_C y\,dx - x\,dy = \int_0^{2\pi} \big(\sin(t)(-\sin t) - \cos(t)(\cos t)\big)\,dt = \int_0^{2\pi} (-1)\,dt = -2\pi$$
> 3. **$\vec{F}\cdot\vec{T}$ yorumuyla:** $\vec{T} = -y\,\vec{i} + x\,\vec{j}$ olduğundan $C$ üzerinde $\vec{F}\cdot\vec{T} = (y)(-y) + (-x)(x) = -(x^2 + y^2) = -1$ olur. Böylece:
> $$\int_C \vec{F}\cdot\vec{T}\,ds = \int_C (-1)\,ds = -\text{Uzunluk}(C) = -2\pi(1) = -2\pi$$
> 4. **Green Teoremi ile:** $D$ birim daire içi olmak üzere $P = y$, $Q = -x$ için $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = -1 - 1 = -2$ bulunur. $C$ pozitif yönlü olduğundan:
> $$\oint_C y\,dx - x\,dy = \iint_D (-2)\,dA = -2\cdot \text{Alan}(D) = -2\pi$$
> 5. Kaynakta cevap yok; çözüm bu not için yazıldı.
>
> **Cevap:** Her dört yöntemle de $-2\pi$

---

### S25. Yoldan Bağımsızlık ve Potansiyel Fonksiyon Bulma
_Konu: Yoldan bağımsızlık ve potansiyel fonksiyon · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Louisiana State University · MATH 2057, Yaz 2006 Test 3, Soru 2](https://www.math.lsu.edu/~rich/2057downloads/2057T3Su06_Solutions.pdf#page=2)

$\vec{F}(x,y) = 3x^2 y\,\vec{i} + (x^3 + y^2)\,\vec{j}$ olsun.
(a) $\int_{(0,0)}^{(2,3)} \vec{F}\cdot d\vec{r}$ integralinin yoldan bağımsız olduğunu doğrulayan basit bir hesap gösteriniz.  
(b) $\vec{F}$ için bir $f$ potansiyel fonksiyonu bulunuz.  
(c) $\int_{(0,0)}^{(2,3)} \vec{F}\cdot d\vec{r}$ integralini hesaplayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. **(a) Yoldan bağımsızlık:** $M(x,y) = 3x^2 y$ ve $N(x,y) = x^3 + y^2$ tüm $\mathbb{R}^2$ (basit bağlantılı bölge) üzerinde sürekli kısmi türevlere sahiptir ve
> $$\frac{\partial M}{\partial y} = 3x^2 = \frac{\partial N}{\partial x}$$
> olduğundan $\vec{F}$ korunumludur ve eğrisel integral yoldan bağımsızdır.
> 2. **(b) Potansiyel fonksiyon:** $\frac{\partial f}{\partial x} = 3x^2 y$ eşitliğini $x$'e göre integre edelim: $f(x,y) = x^3 y + h(y)$. Şimdi $y$'ye göre türev alıp $N$'ye eşitleyelim:
> $$\frac{\partial f}{\partial y} = x^3 + h'(y) = x^3 + y^2 \implies h'(y) = y^2 \implies h(y) = \frac{y^3}{3} + C$$
> $C = 0$ seçersek $f(x,y) = x^3 y + \frac{y^3}{3}$ bir potansiyel fonksiyondur.
> 3. **(c) İntegral değeri:** Eğrisel İntegrallerin Temel Teoremi ile:
> $$\int_{(0,0)}^{(2,3)} \vec{F}\cdot d\vec{r} = f(2,3) - f(0,0) = \left(2^3 \cdot 3 + \frac{3^3}{3}\right) - 0 = 24 + 9 = 33$$
> 4. Kaynaktaki cevapla aynı.
>
> **Cevap:** (a) $\frac{\partial M}{\partial y} = 3x^2 = \frac{\partial N}{\partial x}$, (b) $f(x,y) = x^3 y + \frac{y^3}{3}$, (c) $33$

---

### S26. Yoldan Bağımsızlık Koşulunu Sağlayan Vektör Alanı Oluşturma
_Konu: Korunumlu alan / yoldan bağımsızlık · Zorluk: Orta_  
Yabancı · Çıkmış final · [University of Oklahoma · MATH 2443, Bahar 2003 Final, Soru VII](https://math.ou.edu/~dmccullough/teaching/s03-2443-5/tests/finala.pdf#page=4)

Düzlemde öyle bir $\vec{F}$ vektör alanı bulunuz ki, $C$ düzlemde $P$ noktasında başlayıp $Q$ noktasında biten herhangi bir yol olduğunda, $\int_C \vec{F}\cdot d\vec{r}$ integrali $Q$'nun $x$ ve $y$ koordinatlarının çarpımından $P$'nin $x$ ve $y$ koordinatlarının çarpımının çıkarılmasına eşit olsun.

> [!example]- Çözüm (önce kendin dene)
> 1. $P = (x_1, y_1)$ ve $Q = (x_2, y_2)$ noktaları için istenen koşul $\int_C \vec{F}\cdot d\vec{r} = x_2 y_2 - x_1 y_1$ biçimindedir.
> 2. $f(x,y) = xy$ fonksiyonunu tanımlarsak koşul tüm $C$ yolları için $\int_C \vec{F}\cdot d\vec{r} = f(Q) - f(P)$ anlamına gelir.
> 3. Eğrisel İntegrallerin Temel Teoremi gereği, $\vec{F}$ alanının $f(x,y) = xy$ potansiyel fonksiyonunun gradyanı olması yeterlidir (ve süreklilik altında gereklidir):
> $$\vec{F}(x,y) = \nabla f(x,y) = \frac{\partial(xy)}{\partial x}\,\vec{i} + \frac{\partial(xy)}{\partial y}\,\vec{j} = y\,\vec{i} + x\,\vec{j}$$
> 4. Sağlama: $\int_C (y\,dx + x\,dy) = \int_C d(xy) = x_2 y_2 - x_1 y_1$.
> 5. Kaynakta cevap yok; çözüm bu not için yazıldı.
>
> **Cevap:** $\vec{F}(x,y) = y\,\vec{i} + x\,\vec{j}$

---

### S27. Açık Potansiyel Bulunamayan Korunumlu Alanda Değer Hesabı
_Konu: Korunumlu alan ve yoldan bağımsızlık · Zorluk: Zor_  
Yabancı · Çıkmış final · [University of Oklahoma · MATH 2443, Bahar 2003 Final, Soru XIV](https://math.ou.edu/~dmccullough/teaching/s03-2443-5/tests/finala.pdf#page=6)

Bir $f(x,y)$ fonksiyonunun gradyanı $e^{x^2}\,\vec{i} + y\cos(y^2)\,\vec{j}$'dir. $(0,0)$ noktasındaki değeri $6$'dır. $(0,1)$ noktasındaki değerini bulunuz. *(Not: $e^{x^2}$ fonksiyonunun integralini alamazsınız; dolayısıyla $f(x,y)$ için açık bir ifade hesaplayamazsınız.)*

> [!example]- Çözüm (önce kendin dene)
> 1. $\nabla f(x,y) = e^{x^2}\,\vec{i} + y\cos(y^2)\,\vec{j}$ tüm $\mathbb{R}^2$'de sürekli bir gradyan alanıdır. Eğrisel İntegrallerin Temel Teoremi'ne göre $(0,0)$'dan $(0,1)$'e giden herhangi bir $C$ yolu için
> $$f(0,1) - f(0,0) = \int_C \nabla f \cdot d\vec{r}$$
> geçerlidir.
> 2. $e^{x^2}$ teriminden kaçınmak için $x = 0$'ın sabit kaldığı dikey doğru parçasını seçelim: $0 \le t \le 1$ için $\vec{r}(t) = (0, t)$, dolayısıyla $\vec{r}'(t) = (0, 1)$.
> 3. Eğrisel integrali hesaplayalım:
> $$\int_C \nabla f \cdot d\vec{r} = \int_0^1 \Big(e^0 \cdot 0 + t\cos(t^2) \cdot 1\Big)\,dt = \int_0^1 t\cos(t^2)\,dt$$
> 4. $u = t^2$ koyarsak $du = 2t\,dt$ olur ve
> $$\int_0^1 t\cos(t^2)\,dt = \frac{1}{2}\Big[\sin(t^2)\Big]_0^1 = \frac{1}{2}\sin(1)$$
> bulunur.
> 5. $f(0,0) = 6$ olduğundan $f(0,1) = 6 + \frac{1}{2}\sin(1)$ elde edilir.
> 6. Kaynakta cevap yok; çözüm bu not için yazıldı.
>
> **Cevap:** $6 + \dfrac{\sin 1}{2}$

---

### S28. Üçgensel Bölge Üzerinde Green Teoremi
_Konu: Green teoremi · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Louisiana State University · MATH 2057, Yaz 2006 Test 3, Soru 3](https://www.math.lsu.edu/~rich/2057downloads/2057T3Su06_Solutions.pdf#page=2)

$C$, köşeleri $(0,0)$, $(1,0)$ ve $(1,2)$ olan üçgensel bölgenin pozitif yönlendirilmiş sınırı olmak üzere,
$$\oint_C \left(e^{-x^2} - \frac{y^2}{2}\right)dx + \left(xy + \arctan\sqrt{y}\right)dy$$
integralini Green Teoremi'ni kullanarak hesaplayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. $P(x,y) = e^{-x^2} - \frac{y^2}{2}$ ve $Q(x,y) = xy + \arctan\sqrt{y}$ olsun. Kısmi türevleri hesaplayalım:
> $$\frac{\partial Q}{\partial x} = y, \qquad \frac{\partial P}{\partial y} = -y \implies \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = y - (-y) = 2y$$
> 2. $(0,0)$, $(1,0)$ ve $(1,2)$ köşeli $D$ üçgeni $x = 0$, $x = 1$, $y = 0$ ve $y = 2x$ doğruları ile sınırlanır; yani $0 \le x \le 1$ ve $0 \le y \le 2x$.
> 3. Green Teoremi'ni uygulayalım:
> $$\oint_C P\,dx + Q\,dy = \iint_D 2y\,dA = \int_0^1 \int_0^{2x} 2y\,dy\,dx = \int_0^1 \Big[y^2\Big]_0^{2x}\,dx = \int_0^1 4x^2\,dx$$
> 4. Dış integrali hesaplayalım:
> $$\left[\frac{4}{3}x^3\right]_0^1 = \frac{4}{3}$$
> 5. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\dfrac{4}{3}$

---

### S29. Green Teoremi ile Parametrik Kapalı Eğrinin Alanı
_Konu: Green teoremi ile alan hesabı · Zorluk: Orta_  
Yabancı · Çıkmış final · [University of Maryland · MATH 241, Güz 2020 Final, Soru 3](https://www.math.umd.edu/~immortal/MATH241/exams/Final2020Fall_soln.pdf#page=4)

$C$, $0 \le t \le 1$ için $\bar{r}(t) = (t - t^2)\,\hat{i} + (t^2 - t^3)\,\hat{j}$ ile parametrelendirilmiş ve saat yönünün tersine çizilen kapalı eğri olsun.  
Green Teoremi bize saat yönünün tersine yönlendirilmiş $C$ kenarına sahip bir $R$ bölgesi için $\int_C (M\,\hat{i} + N\,\hat{j})\cdot d\bar{r} = \iint_R (N_x - M_y)\,dA$ olduğunu söyler. Dolayısıyla özel olarak:
$$\int_C (0\,\hat{i} + x\,\hat{j})\cdot d\bar{r} = \iint_R 1\,dA = R\text{'nin Alanı}$$
olur. Eğrinin içindeki $R$ bölgesinin alanını hesaplamak için bu eğrisel integrali kullanınız.

> [!example]- Çözüm (önce kendin dene)
> 1. $\bar{r}(t) = (t - t^2)\,\hat{i} + (t^2 - t^3)\,\hat{j}$ için türev vektörünü bulalım:
> $$\bar{r}'(t) = (1 - 2t)\,\hat{i} + (2t - 3t^2)\,\hat{j}$$
> 2. Eğri üzerinde $x = t - t^2$ olduğundan verilen eğrisel integrali yazalım:
> $$\text{Alan} = \int_C (0\,\hat{i} + x\,\hat{j})\cdot d\bar{r} = \int_0^1 (t - t^2)(2t - 3t^2)\,dt$$
> 3. Çarpımı açıp $t$'ye göre integre edelim:
> $$\int_0^1 (2t^2 - 5t^3 + 3t^4)\,dt = \left[\frac{2}{3}t^3 - \frac{5}{4}t^4 + \frac{3}{5}t^5\right]_0^1 = \frac{2}{3} - \frac{5}{4} + \frac{3}{5}$$
> 4. Payda eşitleyelim ($60$):
> $$\frac{40 - 75 + 36}{60} = \frac{1}{60}$$
> 5. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\dfrac{1}{60}$

---

### S30. Eğrisel İntegrali İki Farklı Yolla (FTOLI ve Doğrudan) Hesaplama
_Konu: Korunumlu alan (FTOLI) ve vektörel eğrisel integral · Zorluk: Zor_  
Yabancı · Çıkmış final · [University of Maryland · MATH 241, Güz 2020 Final, Soru 5](https://www.math.umd.edu/~immortal/MATH241/exams/Final2020Fall_soln.pdf#page=6)

$C$, $0 \le t \le \dfrac{1}{12}$ için
$$\bar{r}(t) = 12t\,\hat{i} + \cos(2\pi t)\,\hat{j} + \sin(2\pi t)\,\hat{k}$$
parametrelendirmesine sahip eğri olsun. Aşağıdaki eğrisel integral bildiğimiz iki yolla hesaplanabilir; her iki yolun da aynı sonucu verdiğini gösteriniz:
$$\int_C y\,dx + x\,dy + 3\,dz$$

> [!example]- Çözüm (önce kendin dene)
> 1. **1. Yol (Eğrisel İntegrallerin Temel Teoremi — FTOLI):** $\vec{F}(x,y,z) = (y, x, 3)$ alanı $f(x,y,z) = xy + 3z$ potansiyel fonksiyonunun gradyanı olduğu için korunumludur. Başlangıç ve bitiş noktaları:
> $$\bar{r}(0) = (0, 1, 0), \qquad \bar{r}\!\left(\frac{1}{12}\right) = \left(1,\, \cos\frac{\pi}{6},\, \sin\frac{\pi}{6}\right) = \left(1,\, \frac{\sqrt{3}}{2},\, \frac{1}{2}\right)$$
> Dolayısıyla integral:
> $$\int_C y\,dx + x\,dy + 3\,dz = f\!\left(1,\, \frac{\sqrt{3}}{2},\, \frac{1}{2}\right) - f(0, 1, 0) = \left(\frac{\sqrt{3}}{2} + \frac{3}{2}\right) - 0 = \frac{\sqrt{3}}{2} + \frac{3}{2}$$
> 2. **2. Yol (Doğrudan parametrizasyon):** $dx = 12\,dt$, $dy = -2\pi\sin(2\pi t)\,dt$ ve $dz = 2\pi\cos(2\pi t)\,dt$ yerine yazılırsa:
> $$\int_0^{1/12} \Big(12\cos(2\pi t) - 24\pi t\sin(2\pi t) + 6\pi\cos(2\pi t)\Big)\,dt$$
> 3. Ortadaki $-24\pi t\sin(2\pi t)$ terimi için kısmi integrasyon ($u = -24\pi t$, $dv = \sin(2\pi t)\,dt \Rightarrow v = -\frac{1}{2\pi}\cos(2\pi t)$) uygulayalım:
> $$\int (-24\pi t\sin(2\pi t))\,dt = 12t\cos(2\pi t) - \int 12\cos(2\pi t)\,dt = 12t\cos(2\pi t) - \frac{6}{\pi}\sin(2\pi t)$$
> 4. İlk terimin ilkelinin $\frac{6}{\pi}\sin(2\pi t)$ ve son terimin ilkelinin $3\sin(2\pi t)$ olmasıyla $\pm\frac{6}{\pi}\sin(2\pi t)$ terimleri sadeleşir:
> $$\Big[12t\cos(2\pi t) + 3\sin(2\pi t)\Big]_0^{1/12} = \left(1\cdot\frac{\sqrt{3}}{2} + 3\cdot\frac{1}{2}\right) - (0 + 0) = \frac{\sqrt{3}}{2} + \frac{3}{2}$$
> 5. Her iki yol da aynı sonucu verir. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\dfrac{\sqrt{3}}{2} + \dfrac{3}{2}$

---

### S31. Tekilliği olan vektör alanında Green teoremi ve eğrisel integral
_Konu: Eğrisel integral (iş) ve Green teoremi · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [Harvard University · Math 21a, Güz 2009 Final Practice III, Soru 10](https://legacy-www.math.harvard.edu/archive/21a_fall_09/final/solution3.pdf#page=12)

Düzlemde orijin hariç her yerde tanımlı olan
$$\vec{F}(x, y) = \left\langle \frac{-y}{x^2 + y^2}, \frac{x}{x^2 + y^2} \right\rangle$$
vektör alanını göz önüne alınız.

(a) $C$, bir $D$ bölgesini sınırlayan herhangi bir kapalı eğri olsun. $(0, 0)$ noktasının $D$ içinde bulunmadığını ve $C$ üzerinde yer almadığını varsayınız. Neden
$$\int_C \vec{F} \cdot d\vec{r} = 0$$
olduğunu açıklayınız.

(b) $C$, saat yönünün tersine yönlendirilmiş birim çember olsun. $\int_C \vec{F} \cdot d\vec{r}$ değeri nedir? Cevabınızın, her yerde $\vec{F}(x, y) = \nabla f(x, y)$ olacak biçimde bir $f$ fonksiyonunun bulunmadığını nasıl gösterdiğini açıklayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. $\vec{F} = \langle P, Q \rangle$ için $P = \frac{-y}{x^2+y^2}$ ve $Q = \frac{x}{x^2+y^2}$ yazalım. $(0, 0)$ dışındaki her noktada kısmi türevler süreklidir:
> $$P_y = \frac{-(x^2+y^2) - (-y)(2y)}{(x^2+y^2)^2} = \frac{y^2 - x^2}{(x^2+y^2)^2}, \qquad Q_x = \frac{(x^2+y^2) - x(2x)}{(x^2+y^2)^2} = \frac{y^2 - x^2}{(x^2+y^2)^2}$$
> Dolayısıyla orijin dışındaki her noktada $Q_x - P_y = 0$ olur.
> 2. **(a)** $(0, 0)$ noktası $D$ bölgesinde ve $C$ sınırında yer almadığından $\vec{F}$ bileşenleri $D \cup C$ üzerinde sürekli türevlenebilirdir. Green teoremine göre (eğrinin yönüne bağlı olası bir işaret farkıyla):
> $$\int_C \vec{F} \cdot d\vec{r} = \pm \iint_D (Q_x - P_y)\,dA = \iint_D 0\,dA = 0$$
> 3. **(b)** Saat yönünün tersine yönlendirilmiş birim çemberi $\vec{r}(t) = \langle \cos t, \sin t \rangle$, $0 \le t \le 2\pi$ ile parametrelendirelim. Bu durumda $\vec{r}'(t) = \langle -\sin t, \cos t \rangle$ ve çember üzerinde $x^2 + y^2 = 1$ olduğundan $\vec{F}(\vec{r}(t)) = \langle -\sin t, \cos t \rangle$ olur.
> 4. Doğrudan hesapla:
> $$\int_C \vec{F} \cdot d\vec{r} = \int_0^{2\pi} \langle -\sin t, \cos t \rangle \cdot \langle -\sin t, \cos t \rangle\,dt = \int_0^{2\pi} (\sin^2 t + \cos^2 t)\,dt = \int_0^{2\pi} 1\,dt = 2\pi$$
> 5. Eğer tüm düzlemde (veya $\mathbf{R}^2 \setminus \{(0,0)\}$ üzerinde) $\vec{F} = \nabla f$ sağlayan bir $f$ potansiyel fonksiyonu olsaydı, Eğrisel İntegrallerin Temel Teoremi gereği herhangi bir kapalı eğri boyunca $\int_C \vec{F} \cdot d\vec{r} = 0$ olmalıydı. Birim çember için sonucun $2\pi \ne 0$ çıkması bununla çelişir; dolayısıyla böyle bir $f$ yoktur.
> 6. Kaynaktaki cevapla aynı.
>
> **Cevap:** (a) $(0,0) \notin D \cup C$ ve $Q_x - P_y = 0$ olduğundan Green teoremi gereği $0$; (b) $2\pi$, bu değer $0$'dan farklı olduğundan $\vec{F} = \nabla f$ sağlayan bir potansiyel fonksiyonu $f$ yoktur.

---

### S32. Yarım çember boyunca Green teoremi ile iş hesabı
_Konu: Green teoremi ve eğrisel integral · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [Harvard University · Math 21a, Güz 2009 Final Practice III, Soru 12](https://legacy-www.math.harvard.edu/archive/21a_fall_09/final/solution3.pdf#page=14)

Düzlemde
$$\vec{F}(x, y) = \left\langle x^2 - 2xye^{-x^2} + 2y,\ e^{-x^2} + \frac{1}{\sqrt{y^4 + 1}} \right\rangle$$
formülüyle verilen bir $\vec{F}(x, y)$ vektör alanı tanımlansın.

$C$, $x^2 + y^2 = 1,\ y \ge 0$ yarım çemberi boyunca $(-1, 0)$ noktasından $(1, 0)$ noktasına giden yol ise $\int_C \vec{F} \cdot d\vec{r}$ integralini hesaplayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. $\vec{F} = \langle P, Q \rangle$ bileşenlerinin skaler rotasyonelini ($Q_x - P_y$) hesaplayalım:
> $$\frac{\partial Q}{\partial x} = -2xe^{-x^2}, \qquad \frac{\partial P}{\partial y} = -2xe^{-x^2} + 2$$
> $$\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = -2xe^{-x^2} - (-2xe^{-x^2} + 2) = -2$$
> 2. $D = \{(x, y) : x^2 + y^2 \le 1,\ y \ge 0\}$ üst yarım diski olsun. $C$ yolu $(-1, 0)$'dan $(1, 0)$'a saat yönünde ilerlemektedir. $(-1, 0)$'dan $(1, 0)$'a $x$-ekseni üzerindeki doğru parçasını $C_2: \vec{r}(t) = \langle t, 0 \rangle$ ($t \in [-1, 1]$) olarak alırsak, $D$ bölgesinin saat yönünün tersine yönlendirilmiş sınırı $\partial D = C_2 - C$ olur.
> 3. Green teoremini uygulayalım ($D$ yarıçapı $1$ olan bir yarım daire olduğundan $\text{Alan}(D) = \frac{\pi}{2}$):
> $$-\int_C \vec{F} \cdot d\vec{r} + \int_{C_2} \vec{F} \cdot d\vec{r} = \iint_D (-2)\,dA = -2 \cdot \frac{\pi}{2} = -\pi$$
> 4. $C_2$ doğru parçası üzerindeki integrali hesaplayalım. $y = 0$, $\vec{r}'(t) = \langle 1, 0 \rangle$ ve $\vec{F}(t, 0) = \langle t^2, e^{-t^2} + 1 \rangle$ olduğundan:
> $$\int_{C_2} \vec{F} \cdot d\vec{r} = \int_{-1}^{1} t^2\,dt = \left[\frac{t^3}{3}\right]_{-1}^{1} = \frac{1}{3} - \left(-\frac{1}{3}\right) = \frac{2}{3}$$
> 5. Bulduğumuz değeri Green teoremi eşitliğinde yerine koyalım:
> $$-\int_C \vec{F} \cdot d\vec{r} + \frac{2}{3} = -\pi \implies \int_C \vec{F} \cdot d\vec{r} = \frac{2}{3} + \pi$$
> 6. Kaynaktaki cevapla aynı.
>
> **Cevap:** $\displaystyle \frac{2}{3} + \pi$

---

## Kaynak listesi

- [UC Berkeley · Math 53 · Spring 2007 · Midterm 2 (M. Hutchings)](https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf)
- [UCLA · Math 32B · Final (dönem belirtilmemiş, çözümlü)](https://www.math.ucla.edu/~mjandr/Math32B/final.pdf)
- [Cornell · Math 1920 · Fall 2016 · Final](https://pi.math.cornell.edu/%7Eweb1920/pdf/2016.fall.final.pdf)
- [University of Maryland · MATH 241 · Spring 2023 · Exam 4](https://www.math.umd.edu/~immortal/MATH241/exams/exam4spring2023.pdf)
- [University of Kentucky · MA 213 · Fall 2017 · Exam 3](https://www.ms.uky.edu/~ma213/213-f18/_assets/old-exams/MA213_F17_Exam_3.pdf)
- [Ondokuz Mayıs Üniversitesi · MAT 212, 16.07.2024 Bütünleme](https://mat-fen.omu.edu.tr/en/degisken/odevler-quizler-calisma-sorulari-cevap-anahtarlari-2/AnalizIV18072024.pdf)
- [Ondokuz Mayıs Üniversitesi · MAT 212, 2020-2021 Bütünleme](https://mat-fen.omu.edu.tr/en/degisken/odevler-quizler-calisma-sorulari-cevap-anahtarlari-2/analiz%20IV%20b%C3%BCt%C3%BCnleme%20%C3%A7%C3%B6z%C3%BCmleri.pdf)
- [University of Kentucky · MA 213, Güz 2018 Exam 3](https://www.ms.uky.edu/~perry/213-s19/_assets/old-exams/MA213_F18_Exam_3_KEY.pdf)
- [University of Maryland · MATH 241, Güz 2020 Exam 3](https://www.math.umd.edu/~immortal/MATH241/exams/exam3fall2020soln.pdf)
- [Harvard University · Math 21a, Güz 2009 Final Practice III](https://legacy-www.math.harvard.edu/archive/21a_fall_09/final/solution3.pdf)
- [Louisiana State University · MATH 2057, Yaz 2006 Test 3](https://www.math.lsu.edu/~rich/2057downloads/2057T3Su06_Solutions.pdf)
- [University of Oklahoma · MATH 2443, Bahar 2003 Final](https://math.ou.edu/~dmccullough/teaching/s03-2443-5/tests/finala.pdf)
- [University of Maryland · MATH 241, Güz 2020 Final](https://www.math.umd.edu/~immortal/MATH241/exams/Final2020Fall_soln.pdf)
