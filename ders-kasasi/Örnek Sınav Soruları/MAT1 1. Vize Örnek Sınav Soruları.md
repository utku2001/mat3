---
ders: MAT1
sinav: 1. Vize
tags: [mat1, sorular, ornek-sinav]
olusturma: 2026-12-01
---
# MAT1 1. Vize Örnek Sınav Soruları

> [!note] Bu sorular nereden geliyor?
> Türk ve yabancı üniversitelerin çıkmış vize/final, quiz ve örnek sınavlarından seçildi ve Türkçeye çevrildi. **Hiçbiri YTÜ çıkmış sorusu değildir.** Her sorunun altında kaynak PDF bağlantısı var. Çözümler bu not için yazıldı; kaynakta resmî cevap varsa karşılaştırıldı. Sınav kapsamı için hocanın duyurusu esastır.
> Önce kendin dene; çözümler katlı. Çözdüğün soruları [[Çözülen Sorular]] tablosuna ekle. Tüm liste: [[Örnek Sınav Soruları]]

**Toplam 59 soru**
- [[MAT1-01 Reel ve kompleks sayılar]]: 7 soru
- [[MAT1-02 Reel sayı dizileri]]: 7 soru
- [[MAT1-03 Fonksiyonlar ve grafikler]]: 7 soru
- [[MAT1-04 Limit – yaklaşma ve yöntem seçimi]]: 8 soru
- [[MAT1-05 Süreklilik ve ara değer]]: 6 soru
- [[MAT1-06 Türevin anlamı ve doğrusal yaklaşım]]: 13 soru
- [[MAT1-07 Türev kuralları ve kapalı türev]]: 11 soru

## 01 Reel ve kompleks sayılar

> Modül: [[MAT1-01 Reel ve kompleks sayılar]] · Bu modülün kendi soruları: [[MAT1-01 Sorular ve örnekler]]

### S1. Mutlak değerli eşitsizlik
_Konu: Mutlak değerli eşitsizlik · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 32, Bahar 2019 Midterm 1 soru 4](https://math.berkeley.edu/~jhicks/classes/spring19math32/coursefiles/midterm1b.pdf#page=5)

$|3x-3| < x$ eşitsizliğini sağlayan reel sayılar kümesini aralık gösterimiyle yazınız.

> [!example]- Çözüm (önce kendin dene)
> 1. Sol taraf $\ge 0$ olduğundan bir çözüm için $x>0$ olmalıdır.
> 2. $x>0$ iken $|3x-3|<x \iff -x < 3x-3 < x$.
> 3. Sağ eşitsizlik: $3x-3<x \Rightarrow x<\tfrac32$. Sol eşitsizlik: $-x<3x-3 \Rightarrow x>\tfrac34$.
> 4. İkisi birlikte (ve $x>0$ zaten sağlanıyor):
> $$\tfrac34 < x < \tfrac32$$
>
> **Cevap:** $\left(\tfrac34,\ \tfrac32\right)$

---

### S2. Rasyonel eşitsizlik (işaret tablosu)
_Konu: Rasyonel eşitsizlik · Zorluk: Kolay_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 32 (Precalculus), Güz 2016 Pratik 1. ara sınav soru 1](https://math.berkeley.edu/~appelton/math32/practice_midterm1.pdf#page=2)

$\dfrac{x-1}{x+1} > 0$ eşitsizliğini çözünüz; cevabı aralık(lar) olarak yazınız.

> [!example]- Çözüm (önce kendin dene)
> 1. Kritik noktalar: pay için $x=1$, payda için $x=-1$ (tanımsız).
> 2. İşaret tablosu: $x<-1$ iken $\frac{-}{-}=+$; $-1<x<1$ iken $\frac{-}{+}=-$; $x>1$ iken $\frac{+}{+}=+$.
> 3. Kesin eşitsizlik olduğundan $x=1$ dahil değil; $x=-1$ zaten tanımsız.
>
> **Cevap:** $(-\infty,-1)\cup(1,\infty)$

---

### S3. Apollonius çemberi: $|z-p| = 2|z-q|$
_Konu: Kompleks sayılarda modül ve geometri · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [Purdue Üniv. · MA 425/525, 1. ara sınav hazırlık soruları soru 4](https://www.math.purdue.edu/~kdatchev/425%7C525/mid1prac.pdf#page=1)

Kompleks düzlemde $1+5i$ noktasına uzaklığı, $1-i$ noktasına uzaklığının iki katı olan noktaların oluşturduğu eğri bir $C$ çemberidir. $C$'nin merkezini ve yarıçapını bulunuz. Sonucu, çemberin $\operatorname{Re} z = 1$ doğrusu üzerindeki çap uç noktalarını hesaplayarak doğrulayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. $z=x+iy$ ve $u=x-1$ diyelim. Koşul: $|z-(1+5i)|^2 = 4\,|z-(1-i)|^2$.
> $$u^2+(y-5)^2 = 4\big[u^2+(y+1)^2\big]$$
> 2. Açalım: $u^2+y^2-10y+25 = 4u^2+4y^2+8y+4 \Rightarrow 3u^2+3y^2+18y-21=0$.
> 3. $3$'e bölüp tam kare: $u^2+(y+3)^2 = 16$, yani $(x-1)^2+(y+3)^2=16$.
> 4. Kontrol: $x=1$ doğrusunda $y=1$ ve $y=-7$ noktaları. $z=1+i$: $|1+i-(1+5i)|=4$, $|1+i-(1-i)|=2$ ✓. $z=1-7i$: uzaklıklar $12$ ve $6$ ✓. Çap uçları $1+i$ ve $1-7i$, orta nokta $1-3i$, çap $8$.
>
> **Cevap:** Merkez $1-3i$, yarıçap $4$.

---

### S4. De Moivre ile $\cos 5\theta$ ve $\sin 5\theta$
_Konu: De Moivre formülü · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [UC San Diego · Math 120A, Kış 2020 1. ara sınav pratik soruları soru 2](https://mathweb.ucsd.edu/~jmckerna/Teaching/19-20/Winter/120A/practice1.pdf#page=1)

$\cos 5\theta$ ve $\sin 5\theta$ için yalnızca $\cos\theta$ ve $\sin\theta$ içeren formüller bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. $c=\cos\theta$, $s=\sin\theta$. De Moivre: $(c+is)^5 = \cos 5\theta + i\sin 5\theta$.
> 2. Binom açılımı: $(c+is)^5 = c^5 + 5c^4(is) + 10c^3(is)^2 + 10c^2(is)^3 + 5c(is)^4 + (is)^5$.
> 3. $i^2=-1$, $i^3=-i$, $i^4=1$, $i^5=i$ kullanılarak:
> $$(c+is)^5 = \big(c^5 - 10c^3s^2 + 5cs^4\big) + i\big(5c^4s - 10c^2s^3 + s^5\big)$$
> 4. Reel ve sanal kısımlar eşitlenir.
>
> **Cevap:** $\cos 5\theta = \cos^5\theta - 10\cos^3\theta\sin^2\theta + 5\cos\theta\sin^4\theta$, $\quad \sin 5\theta = 5\cos^4\theta\sin\theta - 10\cos^2\theta\sin^3\theta + \sin^5\theta$

---

### S5. $z^2=4j$ ve $z^3=-8j$ denklemlerinin kökleri
_Konu: Kompleks n. kökler · Zorluk: Orta_  
Yabancı · Çıkmış final · [Univ. of Liverpool · MATH 191, Ocak 2007 sınavı soru 15](https://liverpool.ac.uk/~maryrees/homepagemath191/math191_jan07.pdf#page=4)

($j$ sanal birimdir, $j^2=-1$.) $a,b$ reel olmak üzere $a+bj$ biçimindeki tüm $z$'leri bulunuz:
a) $z^2 = 4j$; b) $z^3 = -8j$. (İpucu: De Moivre teoremi işe yarayabilir.)

> [!example]- Çözüm (önce kendin dene)
> 1. a) $4j = 4e^{j\pi/2}$. Kökler: $z_k = 2\,e^{j(\pi/4 + k\pi)}$, $k=0,1$.
> $$z_0 = 2\left(\tfrac{\sqrt2}{2}+j\tfrac{\sqrt2}{2}\right)=\sqrt2+\sqrt2\,j,\qquad z_1=-\sqrt2-\sqrt2\,j$$
> 2. b) $-8j = 8e^{j3\pi/2}$ (veya $8e^{-j\pi/2}$). Modül: $\sqrt[3]{8}=2$; argümanlar $\frac{\pi}{2}+\frac{2k\pi}{3}$, $k=0,1,2$ ($\frac{3\pi/2}{3}=\frac{\pi}{2}$).
> 3. $k=0$: $2e^{j\pi/2}=2j$. $k=1$: $2e^{j7\pi/6}=-\sqrt3-j$. $k=2$: $2e^{j11\pi/6}=\sqrt3-j$.
> 4. Kontrol: $(2j)^3 = 8j^3=-8j$ ✓.
>
> **Cevap:** a) $\pm(\sqrt2+\sqrt2\,j)$; b) $2j,\ -\sqrt3-j,\ \sqrt3-j$

---

### S6. Kümelerin supremum ve infimumu
_Konu: Supremum-infimum · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Univ. of Utah · Math 3210, Güz 2023 Midterm 1 soru 1](https://www.math.utah.edu/~bragg/3210_F23_MT1_solutions.pdf#page=2)

Aşağıdaki $\mathbb{R}$ alt kümelerinin supremum ve infimumunu bulunuz (gerekçe istenmiyor):
(a) $(-4,3]\cup(5,7]$ (b) $\{x\in\mathbb{R} \mid x^2<1\}$ (c) $\left\{\dfrac{15n-1}{3n+1} \;\middle|\; n\in\mathbb{N}\right\}$

> [!example]- Çözüm (önce kendin dene)
> 1. (a) En büyük eleman $7$ (kümeye ait), alt sınırların en büyüğü $-4$ (kümeye ait değil): $\sup=7$, $\inf=-4$.
> 2. (b) Küme $(-1,1)$: $\sup=1$, $\inf=-1$ (ikisi de kümede değil).
> 3. (c) Bölme yapalım:
> $$\frac{15n-1}{3n+1} = 5 - \frac{6}{3n+1}$$
> $\frac{6}{3n+1}$, $n$ arttıkça azalır ve $0$'a gider; dolayısıyla dizi artandır. En küçük değer $n=1$'de: $5-\frac64=\frac72$. Terimler $5$'i hiç geçmez ama $5$'e keyfi yaklaşır.
> 4. Kaynaktaki resmî çözümle aynı.
>
> **Cevap:** (a) $\sup=7,\ \inf=-4$; (b) $\sup=1,\ \inf=-1$; (c) $\sup=5$ (maksimum yok), $\inf=\min=\frac72$

---

### S7. $\sup(kS) = k\sup S$
_Konu: Supremum ve tamlık aksiyomu · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Texas A&M · MATH 409, Güz 2021 Midterm 1 soru 4](https://sites.brown.edu/drpeyam/files/2023/01/Midterm-1-1.pdf#page=5)

$S$, $\mathbb{R}$'nin boş olmayan sınırlı bir alt kümesi olsun.
(a) $\sup S = M$ tanımını veriniz.
(b) $k>0$ için $kS=\{ks \mid s\in S\}$ olsun. $\sup(kS) = k\,\sup(S)$ olduğunu gösteriniz. (İpucu: $M=\sup S$ deyip $\sup(kS)=kM$ olduğunu gösterin.)
(c) (b) şıkkı $k<0$ için de doğru mudur? Neden?

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $M=\sup S$: (i) her $s\in S$ için $s\le M$ (üst sınır); (ii) $S$'nin her üst sınırı $b$ için $M\le b$ (en küçük üst sınır). Eşdeğeri: her $\varepsilon>0$ için $s>M-\varepsilon$ olan bir $s\in S$ vardır.
> 2. (b) Üst sınır: $s\le M$ ve $k>0$ ⇒ $ks\le kM$; yani $kM$, $kS$'nin üst sınırıdır.
> 3. En küçük olma: $\varepsilon>0$ verilsin. $\frac{\varepsilon}{k}>0$ için $s>M-\frac{\varepsilon}{k}$ olan $s\in S$ vardır. O zaman $ks > kM-\varepsilon$ ve $ks\in kS$. Demek ki $kM-\varepsilon$ üst sınır değildir.
> $$\Rightarrow \sup(kS) = kM = k\sup S$$
> 4. (c) Hayır. $k<0$ ile çarpmak eşitsizliği ters çevirir: $s\ge m=\inf S$ ⇒ $ks\le km$. Aynı argümanla $\sup(kS)=k\inf S$ olur. Örnek: $S=[0,1]$, $k=-1$: $kS=[-1,0]$, $\sup(kS)=0$ ama $k\sup S=-1$.
>
> **Cevap:** (b) $\sup(kS)=k\sup S$ ($k>0$); (c) Yanlış; $k<0$ için $\sup(kS)=k\inf S$.

---

## 02 Reel sayı dizileri

> Modül: [[MAT1-02 Reel sayı dizileri]] · Bu modülün kendi soruları: [[MAT1-02 Sorular ve örnekler]]

### S8. Tanımla limit ispatı
_Konu: Dizi limiti (ε–N tanımı) · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Texas A&M · MATH 409, Güz 2021 Midterm 1 soru 2](https://sites.brown.edu/drpeyam/files/2023/01/Midterm-1-1.pdf#page=3)

(a) "$(s_n)$ dizisi $s$'ye yakınsar" ifadesini tanımlayınız.
(b) Limit tanımını kullanarak
$$\lim_{n\to\infty}\frac{2n+3}{5n+7}=\frac25$$
olduğunu gösteriniz.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) Her $\varepsilon>0$ için öyle bir $N$ vardır ki $n>N$ olduğunda $|s_n-s|<\varepsilon$ olur.
> 2. (b) Farkı sadeleştirelim:
> $$\left|\frac{2n+3}{5n+7}-\frac25\right| = \left|\frac{5(2n+3)-2(5n+7)}{5(5n+7)}\right| = \frac{1}{5(5n+7)} < \frac{1}{25n}$$
> 3. $\varepsilon>0$ verilsin; $N=\frac{1}{25\varepsilon}$ seçelim. $n>N$ ise $\frac{1}{25n}<\varepsilon$, dolayısıyla fark $<\varepsilon$.
>
> **Cevap:** $N=\dfrac{1}{25\varepsilon}$ seçimi yeterlidir; limit $\frac25$'tir.

---

### S9. Rekürsif dizi: $s_{n+1}=\frac{s_n}{2}+\frac{1}{s_n}$
_Konu: Sınırlı monoton dizi teoremi, rekürsif dizi · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Texas A&M · MATH 409, Güz 2021 Midterm 1 soru 3](https://sites.brown.edu/drpeyam/files/2023/01/Midterm-1-1.pdf#page=4)

(a) Monoton dizi teoremini ifade ediniz.
(b) $s_1=2$ ve $s_{n+1}=\dfrac{s_n}{2}+\dfrac{1}{s_n}$ ile tanımlı $(s_n)$ dizisinin yakınsak olduğunu gösterip limitini bulunuz. (İpucu: Önce tümevarımla $s_n\ge\sqrt2$ olduğunu gösterin.)

> [!example]- Çözüm (önce kendin dene)
> 1. (a) Monoton ve sınırlı her reel dizi yakınsaktır (artan + üstten sınırlı ⇒ $\sup$'a; azalan + alttan sınırlı ⇒ $\inf$'e yakınsar).
> 2. Alt sınır: $s_1=2\ge\sqrt2$. $s_n>0$ ise aritmetik–geometrik ortalama eşitsizliğiyle
> $$s_{n+1}=\frac12\left(s_n+\frac{2}{s_n}\right)\ge\sqrt{s_n\cdot\frac{2}{s_n}}=\sqrt2$$
> 3. Monotonluk: $s_{n+1}-s_n = \frac{1}{s_n}-\frac{s_n}{2} = \frac{2-s_n^2}{2s_n}\le 0$ (çünkü $s_n^2\ge2$). Dizi azalandır.
> 4. Azalan ve alttan sınırlı ⇒ yakınsak, limit $L\ge\sqrt2$. Rekürsiyonda limit alınırsa $L=\frac L2+\frac1L \Rightarrow L^2=2 \Rightarrow L=\sqrt2$.
>
> **Cevap:** Dizi azalan ve $\sqrt2$ ile alttan sınırlıdır; $\lim s_n=\sqrt2$.

---

### S10. Rekürsif dizi: $a_{n+1}=\frac{5a_n}{3+a_n}$
_Konu: Rekürsif dizi limiti · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Rutgers Üniv. · Math 311H, Midterm 1 soru 3](https://sites.math.rutgers.edu/~kh754/Math311H/Math311H_Midterm1.pdf#page=4)

$a_1=1$ ve $a_{n+1}=\dfrac{5a_n}{3+a_n}$ ile tanımlı diziyi düşünün.
(a) Her $n$ için $1\le a_n\le 2$ olduğunu ve $(a_n)$'nin artan olduğunu ispatlayınız.
(b) $(a_n)$'nin yakınsadığını ispatlayıp limitini adımlarını gerekçelendirerek hesaplayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. $f(x)=\frac{5x}{3+x}=5-\frac{15}{3+x}$, $x>-3$ için artandır.
> 2. Tümevarım: $a_1=1\in[1,2]$. $1\le a_n\le2$ ise $f(1)\le a_{n+1}\le f(2)$, yani $\frac54\le a_{n+1}\le 2$; dolayısıyla $a_{n+1}\in[1,2]$.
> 3. Artanlık:
> $$a_{n+1}-a_n = \frac{5a_n-3a_n-a_n^2}{3+a_n}=\frac{a_n(2-a_n)}{3+a_n}\ge 0$$
> 4. (b) Artan ve üstten $2$ ile sınırlı ⇒ yakınsak; $L=\lim a_n$ ve $1\le L\le2$. Limit alınırsa $L=\frac{5L}{3+L}\Rightarrow L^2-2L=0\Rightarrow L\in\{0,2\}$. $L\ge1$ olduğundan $L=2$.
>
> **Cevap:** $\lim a_n = 2$

---

### S11. Yakınsak mı, ıraksak mı? (beş dizi)
_Konu: Dizi limiti, alt diziler, $a^n$ · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [Univ. of Oregon · Math 253, Kış 2019 Pratik Midterm 1 soru 1](https://pages.uoregon.edu/belias/Classes/253-winter-2019/practice-midterm-1-solutions.pdf#page=1)

Her dizinin yakınsak mı ıraksak mı olduğunu NEDENİYLE belirtiniz; yakınsaksa limitini bulunuz.
(a) $a_n=\sqrt{\dfrac{4n^2-2n+3}{2n^2+17}}$ (b) $b_n=\dfrac{n^n}{n!}$ (c) $c_n=\left(\tfrac12,-\tfrac12,\tfrac13,-\tfrac23,\tfrac14,-\tfrac34,\tfrac15,-\tfrac45,\dots\right)$ (d) $d_n=8000\left(\tfrac{99}{100}\right)^n$ (e) $e_n=\dfrac{\ln n}{\ln(\ln n)}$

> [!example]- Çözüm (önce kendin dene)
> 1. (a) Kök içi: pay ve paydayı $n^2$'ye bölünce $\to\frac42=2$. $\sqrt{\ }$ sürekli olduğundan $a_n\to\sqrt2$.
> 2. (b) $b_n=\frac{n}{1}\cdot\frac{n}{2}\cdots\frac{n}{n}\ge n$ (her çarpan $\ge1$, ilki $n$). $b_n\ge n\to\infty$: ıraksak.
> 3. (c) Tek indisli alt dizi $\frac1k\to0$, çift indisli alt dizi $-\frac{k-1}{k}\to-1$. İki alt dizi farklı limitlere gittiğinden dizi ıraksak.
> 4. (d) $|r|=\frac{99}{100}<1$ ⇒ $r^n\to0$; $d_n\to0$.
> 5. (e) $t=\ln n\to\infty$ dersek $e_n=\frac{t}{\ln t}\to\infty$ ($\ln t$, $t$'den çok yavaş büyür). Iraksak.
>
> **Cevap:** (a) $\sqrt2$; (b) $\infty$ (ıraksak); (c) ıraksak; (d) $0$; (e) $\infty$ (ıraksak)

---

### S12. Köklü eşlenik ile dizi limiti
_Konu: Köklü eşlenik, dizi limiti · Zorluk: Zor_  
Yabancı · Örnek/pratik sınav · [Charles Üniv. (Prag) · Mathematics 1, 2024/25 Örnek ara sınav soru 1](https://www.karlin.mff.cuni.cz/~minakov/data/docs/teaching/mathematics1_2024_2025/midtermsample.pdf#page=1)

Limiti bulunuz:
$$\lim_{n\to\infty}\frac{\sqrt{2n-3}-\sqrt{2n+3}}{\sqrt[6]{n}\left(\sqrt[3]{n+4}-\sqrt[3]{n-2}\right)}$$

> [!example]- Çözüm (önce kendin dene)
> 1. Pay (kare kök eşleniği):
> $$\sqrt{2n-3}-\sqrt{2n+3}=\frac{-6}{\sqrt{2n-3}+\sqrt{2n+3}}$$
> 2. Küp kök farkı ($A^3-B^3=(A-B)(A^2+AB+B^2)$):
> $$\sqrt[3]{n+4}-\sqrt[3]{n-2}=\frac{6}{A^2+AB+B^2},\quad A=\sqrt[3]{n+4},\ B=\sqrt[3]{n-2}$$
> 3. Bölüm:
> $$\frac{-6\,(A^2+AB+B^2)}{6\,\sqrt[6]{n}\,\big(\sqrt{2n-3}+\sqrt{2n+3}\big)}$$
> 4. Pay ve paydayı $n^{2/3}$ ile bölelim: $\frac{A^2+AB+B^2}{n^{2/3}}\to3$, $\frac{\sqrt[6]{n}\,(\sqrt{2n-3}+\sqrt{2n+3})}{n^{2/3}}=\sqrt{2-\frac3n}+\sqrt{2+\frac3n}\to2\sqrt2$.
> 5. Limit $= -\dfrac{3}{2\sqrt2}$.
>
> **Cevap:** $-\dfrac{3\sqrt2}{4}$

---

### S13. Faktöriyel, üstel ve polinom: büyüme ölçeği
_Konu: Özel limitler, sıkıştırma · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [Charles Üniv. (Prag) · Mathematics 1, 2024/25 Örnek ara sınav soru 2](https://www.karlin.mff.cuni.cz/~minakov/data/docs/teaching/mathematics1_2024_2025/midtermsample.pdf#page=1)

Limiti bulunuz:
$$\lim_{n\to\infty}\frac{n!+2^n-3\cos(n^2)+3n^4}{2n^4+\ln n-2(n!)-e^n}$$

> [!example]- Çözüm (önce kendin dene)
> 1. En hızlı büyüyen terim $n!$; pay ve paydayı $n!$'e bölelim.
> 2. Bilinen limitler: $\frac{2^n}{n!}\to0$, $\frac{e^n}{n!}\to0$, $\frac{n^4}{n!}\to0$, $\frac{\ln n}{n!}\to0$. Ayrıca $\left|\frac{3\cos(n^2)}{n!}\right|\le\frac{3}{n!}\to0$ (sıkıştırma).
> 3. Böylece
> $$\frac{1+\frac{2^n}{n!}-\frac{3\cos(n^2)}{n!}+\frac{3n^4}{n!}}{\frac{2n^4}{n!}+\frac{\ln n}{n!}-2-\frac{e^n}{n!}}\to\frac{1}{-2}$$
>
> **Cevap:** $-\dfrac12$

---

### S14. Sınırlılık ve monotonluk
_Konu: Monotonluk ve sınırlılık · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Dartmouth College · Math 1, Güz 2015 Midterm 1 soru 5](https://math.dartmouth.edu/~m1f15/Math1_Exam1.pdf#page=8)

(a) $\{2n+5\}_{n=0}^{\infty}$ dizisini düşünün. I) İlk 5 terimini yazınız. II) Dizinin sınırlı olup olmadığını açıklayınız.
(b) $\{-3,\,6,\,-9,\,12,\,-15,\dots\}$ dizisini düşünün. I) Genel terimini kapalı formda yazınız. II) Dizi artan mı, azalan mı, hiçbiri mi?

> [!example]- Çözüm (önce kendin dene)
> 1. (a) I) $n=0,\dots,4$: $5,7,9,11,13$.
> 2. II) $2n+5\ge5$ olduğundan alttan sınırlı; ama her $M$ için $n>\frac{M-5}{2}$ alınca $2n+5>M$: üstten sınırsız. Dolayısıyla dizi sınırlı değildir.
> 3. (b) I) $n\ge1$ için $a_n=(-1)^n\,3n$ ($a_1=-3$, $a_2=6$, …).
> 4. II) Terimlerin işareti sürekli değişiyor: $a_1<a_2$ ama $a_2>a_3$. Ne artan ne azalan.
>
> **Cevap:** (a) $5,7,9,11,13$; alttan sınırlı, üstten sınırsız ⇒ sınırlı değil. (b) $a_n=(-1)^n3n$; hiçbiri (monoton değil).

---

## 03 Fonksiyonlar ve grafikler

> Modül: [[MAT1-03 Fonksiyonlar ve grafikler]] · Bu modülün kendi soruları: [[MAT1-03 Sorular ve örnekler]]

### S15. Bileşke fonksiyon
_Konu: Bileşke fonksiyon · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Dartmouth College · Math 1, Güz 2015 Midterm 1 soru 3a](https://math.dartmouth.edu/~m1f15/Math1_Exam1.pdf#page=6)

$f(x)=\dfrac{2}{x-1}$ ve $g(x)=\dfrac{2+x}{x}$ olsun. $(f\circ g)(x)$'i bulup sadeleştiriniz.

> [!example]- Çözüm (önce kendin dene)
> 1. $g(x)=1+\frac2x$, tanımı için $x\ne0$.
> 2. $f(g(x))=\dfrac{2}{g(x)-1}=\dfrac{2}{2/x}=x$.
> 3. Tanım kümesi: $x\ne0$ ve $g(x)\ne1$; $g(x)=1+\frac2x$ hiçbir zaman $1$ olmadığından ek kısıt yok.
>
> **Cevap:** $(f\circ g)(x)=x$, $x\ne0$.

---

### S16. Ters fonksiyon ve birebirlik
_Konu: Ters fonksiyon · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Dartmouth College · Math 1, Güz 2015 Midterm 1 soru 6](https://math.dartmouth.edu/~m1f15/Math1_Exam1.pdf#page=9)

(a) $f(x)=\dfrac{4}{2x+1}$ fonksiyonunun tersini bulunuz.
(b) $f^{-1}$'in tanım ve görüntü kümelerini bulunuz.
(c) $h(x)=\cos x$ birebir midir? Değilse $h(a)=h(b)$ olan $a\ne b$ bulunuz.
(d) $j(x)=3x^3-4$ birebir midir? Açıklayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $y=\frac{4}{2x+1}\Rightarrow 2x+1=\frac4y\Rightarrow x=\frac{4-y}{2y}$.
> $$f^{-1}(x)=\frac{4-x}{2x}=\frac2x-\frac12$$
> 2. (b) $f$'nin tanım kümesi $x\ne-\frac12$, görüntü kümesi $y\ne0$ (pay sabit $4$). Ters fonksiyonda yer değiştirir: $f^{-1}$'in tanım kümesi $\mathbb{R}\setminus\{0\}$, görüntü kümesi $\mathbb{R}\setminus\{-\frac12\}$.
> 3. (c) Hayır: $\cos0=\cos2\pi=1$ (ya da $\cos(-x)=\cos x$).
> 4. (d) Evet: $x^3$ kesin artan, dolayısıyla $3x^3-4$ kesin artan; $a<b\Rightarrow j(a)<j(b)$. (Ya da $3a^3-4=3b^3-4\Rightarrow a^3=b^3\Rightarrow a=b$.)
>
> **Cevap:** $f^{-1}(x)=\frac{4-x}{2x}$; $D=\mathbb{R}\setminus\{0\}$, $R=\mathbb{R}\setminus\{-\frac12\}$; $\cos$ birebir değil; $3x^3-4$ birebir.

---

### S17. $\cos(\arctan x)$
_Konu: Ters trigonometrik ifade, trig özdeşlikler · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Dartmouth College · Math 1, Güz 2015 Midterm 1 soru 8a](https://math.dartmouth.edu/~m1f15/Math1_Exam1.pdf#page=11)

$\cos(\arctan x)$ için cebirsel bir ifade yazınız.

> [!example]- Çözüm (önce kendin dene)
> 1. $\theta=\arctan x$ olsun; $\theta\in\left(-\frac\pi2,\frac\pi2\right)$ ve $\tan\theta=x$.
> 2. $1+\tan^2\theta=\sec^2\theta\Rightarrow \cos^2\theta=\frac{1}{1+x^2}$.
> 3. Bu aralıkta $\cos\theta>0$ olduğundan pozitif kök alınır.
>
> **Cevap:** $\cos(\arctan x)=\dfrac{1}{\sqrt{1+x^2}}$

---

### S18. Üstel rasyonel fonksiyonun tersi ve görüntü kümesi
_Konu: Tanım/görüntü kümesi, ters fonksiyon · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [McGill Üniv. · MATH 140 (Calculus I), Deneme ara sınavı soru 2](https://math.mcgill.ca/~shahabi/mock140.pdf#page=1)

$f(x)=\dfrac{e^x+10}{2e^x-12}$ olsun.
(i) Tanım kümesini bulunuz. (ii) $f$'nin birebir olduğunu gösteriniz. (iii) $f^{-1}(x)$ formülünü bulunuz. (iv) $f$'nin görüntü kümesini bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. (i) $2e^x-12\ne0\iff e^x\ne6\iff x\ne\ln6$. Tanım kümesi $\mathbb{R}\setminus\{\ln6\}$.
> 2. (ii) $t=e^x$ dersek $f=\frac{t+10}{2(t-6)}=\frac12+\frac{8}{t-6}$. $t\mapsto e^x$ birebir, $t\mapsto\frac12+\frac{8}{t-6}$ de birebir ($\frac{8}{t_1-6}=\frac{8}{t_2-6}\Rightarrow t_1=t_2$); bileşke birebirdir.
> 3. (iii) $y=\frac{t+10}{2t-12}\Rightarrow 2ty-12y=t+10\Rightarrow t(2y-1)=12y+10$:
> $$f^{-1}(x)=\ln\!\left(\frac{12x+10}{2x-1}\right)$$
> 4. (iv) $t\in(0,6)$: $t-6\in(-6,0)$, $\frac{8}{t-6}\in(-\infty,-\frac43)$, $f\in(-\infty,-\frac56)$. $t>6$: $\frac{8}{t-6}\in(0,\infty)$, $f\in(\frac12,\infty)$. (Kontrol: $\frac{12x+10}{2x-1}>0\iff x<-\frac56$ veya $x>\frac12$.)
>
> **Cevap:** $D=\mathbb{R}\setminus\{\ln6\}$; $f^{-1}(x)=\ln\frac{12x+10}{2x-1}$; görüntü $(-\infty,-\frac56)\cup(\frac12,\infty)$.

---

### S19. Tek mi, çift mi?
_Konu: Tek/çift fonksiyon · Zorluk: Kolay_  
Yabancı · Örnek/pratik sınav · [McGill Üniv. · MATH 140 (Calculus I), Deneme ara sınavı soru 3](https://math.mcgill.ca/~shahabi/mock140.pdf#page=1)

Fonksiyonların tek, çift ya da hiçbiri olduğunu belirleyiniz:
$$f(x)=e^{-x^2}\cos x,\qquad g(x)=x^4\sin x-x,\qquad h(x)=\sin x+\cos x$$

> [!example]- Çözüm (önce kendin dene)
> 1. $f(-x)=e^{-x^2}\cos(-x)=e^{-x^2}\cos x=f(x)$: çift.
> 2. $g(-x)=x^4\sin(-x)-(-x)=-x^4\sin x+x=-g(x)$: tek.
> 3. $h(-x)=-\sin x+\cos x$. $h(\frac\pi4)=\sqrt2$, $h(-\frac\pi4)=0$; bu değer ne $h(\frac\pi4)$ ne de $-h(\frac\pi4)$. Hiçbiri.
>
> **Cevap:** $f$ çift, $g$ tek, $h$ ne tek ne çift.

---

### S20. $-3/(x+4)^2$: simetri, tanım/görüntü, grafik
_Konu: Rasyonel fonksiyon grafiği, grafik dönüşümleri · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Univ. of Colorado Boulder · APPM 1350, Yaz 2025 Exam 1 soru 1](https://www.colorado.edu/amath/media/6095#page=1)

$g(x)=\dfrac{-3}{(x+4)^2}$ olsun.
(a) $g$ tek mi, çift mi, hiçbiri mi? Matematiksel olarak gerekçelendiriniz.
(b) Tanım ve görüntü kümelerini aralık gösterimiyle yazınız.
(c) $y=g(x)$ grafiğini çiziniz; tüm asimptotları ve eksen kesim noktalarını belirtiniz.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $g(-x)=\frac{-3}{(4-x)^2}$. Örneğin $g(1)=-\frac{3}{25}$, $g(-1)=-\frac{3}{9}=-\frac13$: $g(-1)\ne g(1)$ ve $g(-1)\ne-g(1)$. Hiçbiri.
> 2. (b) Tanım: $(-\infty,-4)\cup(-4,\infty)$. $(x+4)^2$ tüm pozitif değerleri alır ⇒ $\frac{-3}{(x+4)^2}$ tüm negatif değerleri alır: görüntü $(-\infty,0)$.
> 3. (c) $y=\frac1{x^2}$'den: 4 birim sola kaydır, dikeyde 3 kat uzat, $x$-eksenine göre yansıt. Düşey asimptot $x=-4$, yatay asimptot $y=0$; $y$-kesişimi $g(0)=-\frac{3}{16}$; $x$-kesişimi yok. Grafik $x=-4$ doğrusuna göre simetrik, her iki yanda $-\infty$'a iner.
> 4. Kaynaktaki resmî çözümle aynı.
>
> **Cevap:** Hiçbiri; $D=(-\infty,-4)\cup(-4,\infty)$, $R=(-\infty,0)$; asimptotlar $x=-4$, $y=0$; $y$-kesişimi $(0,-\frac3{16})$.

---

### S21. $|x+1|-|x-1|$: parçalı yazım, teklik ve dönüşüm
_Konu: Parçalı fonksiyon, tek/çift, grafik dönüşümleri · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 32 (Precalculus), Güz 2016 Pratik 1. ara sınav soru 4](https://math.berkeley.edu/~appelton/math32/practice_midterm1.pdf#page=5)

$f(x)=|x+1|-|x-1|$ olsun.
(a) $f$'nin grafiğini çiziniz. (b) $f$ birebir midir? Gerekçelendiriniz. (c) $f$ tek mi, çift mi? Gerekçelendiriniz. (d) Basit dönüşümlerle $\frac12 f(x+2)+2$'nin grafiğini çiziniz.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) Kritik noktalar $x=\pm1$:
> $$f(x)=\begin{cases}-2, & x\le-1\\ 2x, & -1\le x\le 1\\ 2, & x\ge1\end{cases}$$
> Grafik: solda $y=-2$ yatay, $[-1,1]$'de $(-1,-2)$'den $(1,2)$'ye doğru parçası, sağda $y=2$ yatay.
> 2. (b) Birebir değil: $f(2)=f(3)=2$ (yatay doğru testi başarısız).
> 3. (c) $f(-x)=|-x+1|-|-x-1|=|x-1|-|x+1|=-f(x)$: tek fonksiyon (orijine göre simetrik).
> 4. (d) 2 birim sola kaydır, dikeyde $\frac12$ ile sıkıştır, 2 birim yukarı taşı:
> $$\tfrac12f(x+2)+2=\begin{cases}1, & x\le-3\\ x+4, & -3\le x\le-1\\ 3, & x\ge-1\end{cases}$$
>
> **Cevap:** $f$ parçalı ($-2$, $2x$, $2$); birebir değil; tek. Dönüşmüş grafik: $y=1$ ($x\le-3$), $y=x+4$ ($-3\le x\le-1$), $y=3$ ($x\ge-1$).

---

## 04 Limit – yaklaşma ve yöntem seçimi

> Modül: [[MAT1-04 Limit – yaklaşma ve yöntem seçimi]] · Bu modülün kendi soruları: [[MAT1-04 Sorular ve örnekler]]

### S22. Sinüslü limit ve köklü fark
_Konu: sin x/x limiti, sonsuzda köklü fark · Zorluk: Orta_  
Türkiye · Çıkmış vize · [ODTÜ Kuzey Kıbrıs Kampüsü · Math 119, 2007–2008 Güz 1. Ara Sınav, Soru 1(a),(d)](https://users.metu.edu.tr/mat119/exams/119ncc07fallm1.pdf#page=1)

Aşağıdaki limitleri, varsa, hesaplayınız; yoksa neden olmadığını gösteriniz. (L'Hôpital kuralı kullanmayınız.)

(a) $\displaystyle\lim_{x\to 6}\frac{\sin(x-6)}{x^2-36}$  (b) $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^6+5x^3}-x^3\right)$

> [!example]- Çözüm (önce kendin dene)
> 1. (a) Paydayı çarpanlarına ayır: $x^2-36=(x-6)(x+6)$.
> $$\frac{\sin(x-6)}{x^2-36}=\frac{\sin(x-6)}{x-6}\cdot\frac{1}{x+6}$$
> 2. $u=x-6\to0$ olduğundan $\dfrac{\sin u}{u}\to1$, ikinci çarpan da $\dfrac1{12}$'ye gider.
> 3. (b) $\infty-\infty$ belirsizliği var, eşlenikle çarp:
> $$\sqrt{x^6+5x^3}-x^3=\frac{(x^6+5x^3)-x^6}{\sqrt{x^6+5x^3}+x^3}=\frac{5x^3}{\sqrt{x^6+5x^3}+x^3}$$
> 4. $x>0$ için $\sqrt{x^6}=x^3$. Pay ve paydayı $x^3$'e böl:
> $$=\frac{5}{\sqrt{1+5/x^3}+1}\ \longrightarrow\ \frac{5}{1+1}=\frac52$$
>
> **Cevap:** (a) $\dfrac{1}{12}$  (b) $\dfrac{5}{2}$

---

### S23. Sonsuz tek taraflı limitin formal ispatı
_Konu: Sonsuz limitin kesin tanımı · Zorluk: Zor_  
Türkiye · Çıkmış vize · [ODTÜ · Math 153, 2016 Bahar Midterm 1, Soru 2 (3. ve 4. madde)](https://users.metu.edu.tr/home305/komer/wwwhome/153/spring2016/pdf/m153_mt1_s16.pdf#page=2)

(a) $\displaystyle\lim_{x\to a^+}f(x)=\infty$ ifadesinin formal (kesin) tanımını yazınız.
(b) Bu tanımı kullanarak $\displaystyle\lim_{x\to 1^+}\frac{3}{x-1}=\infty$ olduğunu gösteriniz.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) Tanım: her $M>0$ için öyle bir $\delta>0$ vardır ki $a<x<a+\delta$ olduğunda $f(x)>M$ olur.
> 2. (b) $M>0$ verilsin. $\dfrac{3}{x-1}>M$ eşitsizliği, $x>1$ iken $x-1<\dfrac{3}{M}$ eşitsizliğine denktir.
> 3. Bu yüzden $\delta=\dfrac{3}{M}$ seç. $1<x<1+\delta$ ise $0<x-1<\dfrac3M$ olur, buradan
> $$\frac{3}{x-1}>\frac{3}{3/M}=M$$
> 4. $M$ keyfî olduğu için tanım sağlanır.
>
> **Cevap:** $\delta=3/M$ seçimi tanımı sağlar, yani $\displaystyle\lim_{x\to1^+}\frac{3}{x-1}=\infty$.

---

### S24. Verilen ε için δ bulma
_Konu: Epsilon–delta tanımı · Zorluk: Kolay_  
Türkiye · Çıkmış vize · [Okan Üniversitesi · Mat 113, 2016 Güz 1. Arasınav, Soru 3(a)](https://users.okan.edu.tr/sezgin.sezer/Fall2016/Mat113/exams/113t1f16.pdf#page=2)

$f(x)=\sqrt{x+1}$, $x_0=0$, $L=1$ ve $\varepsilon=\dfrac{1}{10}$ olsun. $0<|x-x_0|<\delta$ koşulunu sağlayan her $x$ için $|f(x)-L|<\varepsilon$ olacak şekilde bir $\delta>0$ bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. $|\sqrt{x+1}-1|<0{,}1$ eşitsizliğini çöz:
> $$0{,}9<\sqrt{x+1}<1{,}1\iff 0{,}81<x+1<1{,}21\iff -0{,}19<x<0{,}21$$
> 2. Bu aralık $x_0=0$ etrafında simetrik değil. Sol uzaklık $0{,}19$, sağ uzaklık $0{,}21$.
> 3. $(-\delta,\delta)$ aralığının tamamının yukarıdaki aralıkta kalması için küçük olanı seç: $\delta=\min\{0{,}19;\,0{,}21\}=0{,}19$. Daha küçük her pozitif $\delta$ da işe yarar.
>
> **Cevap:** $\delta=0{,}19$ (veya daha küçük pozitif bir sayı). Kaynaktaki resmî cevapla aynı.

---

### S25. Sıkıştırma teoremi
_Konu: Sıkıştırma (sandviç) teoremi · Zorluk: Kolay_  
Türkiye · Çıkmış vize · [Okan Üniversitesi · Mat 113, 2016 Güz 1. Arasınav, Soru 3(b)](https://users.okan.edu.tr/sezgin.sezer/Fall2016/Mat113/exams/113t1f16.pdf#page=2)

Her $x$ için $2-x^2\le g(x)\le 2\cos x$ ise $\displaystyle\lim_{x\to0}g(x)$ limitini bulunuz. Cevabınızı açıklayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. Alt sınırın limiti: $\displaystyle\lim_{x\to0}(2-x^2)=2$.
> 2. Üst sınırın limiti: $\cos$ sürekli olduğundan $\displaystyle\lim_{x\to0}2\cos x=2\cos0=2$.
> 3. İki sınırın limiti var ve ikisi de 2, $g$ da aralarında kalıyor. Sıkıştırma teoremine göre $g$'nin limiti de 2'dir.
>
> **Cevap:** $\displaystyle\lim_{x\to0}g(x)=2$

---

### S26. İki köklü farkla 0/0 belirsizliği
_Konu: Eşlenik ile sadeleştirme · Zorluk: Orta_  
Yabancı · Çıkmış vize · [UCLA · Math 31A, Midterm 1, Soru 4(b)](https://www.math.ucla.edu/~mjandr/Math31A/midterm1.pdf#page=5)

$\displaystyle\lim_{x\to4}\frac{x-4}{\sqrt{x}-\sqrt{8-x}}$ limitini hesaplayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. $x=4$ yazınca $\dfrac00$ çıkıyor. Paydanın eşleniği $\sqrt x+\sqrt{8-x}$ ile çarp:
> $$\frac{(x-4)(\sqrt x+\sqrt{8-x})}{x-(8-x)}=\frac{(x-4)(\sqrt x+\sqrt{8-x})}{2(x-4)}$$
> 2. $x\ne4$ için $x-4$ sadeleşir: $\dfrac{\sqrt x+\sqrt{8-x}}{2}$.
> 3. Bu ifade $x=4$'te sürekli, doğrudan yerine koy: $\dfrac{2+2}{2}=2$.
>
> **Cevap:** $2$ (kaynaktaki resmî çözümle aynı)

---

### S27. Sonsuzda köklü fark ve tanjantlı limit
_Konu: Köklü fark, sin x/x limiti · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Toronto Üniversitesi · MAT135H1, 2015 Yaz Term Test, Soru 1(d),(e)](https://danieltsoukup.github.io/academic/termtest_sols.pdf#page=3)

(a) $\displaystyle\lim_{x\to\infty}\left(\sqrt{x^4+1}-(x^2+1)\right)$  (b) $\displaystyle\lim_{\alpha\to0}\frac{\sin\alpha}{3\alpha+\tan\alpha}$

> [!example]- Çözüm (önce kendin dene)
> 1. (a) Eşlenikle çarp:
> $$\frac{(x^4+1)-(x^2+1)^2}{\sqrt{x^4+1}+x^2+1}=\frac{-2x^2}{\sqrt{x^4+1}+x^2+1}$$
> 2. Pay ve paydayı $x^2$'ye böl:
> $$=\frac{-2}{\sqrt{1+x^{-4}}+1+x^{-2}}\longrightarrow\frac{-2}{2}=-1$$
> 3. (b) Pay ve paydayı $\alpha$'ya böl:
> $$\frac{\sin\alpha/\alpha}{3+\tan\alpha/\alpha}$$
> 4. $\dfrac{\sin\alpha}{\alpha}\to1$ ve $\dfrac{\tan\alpha}{\alpha}=\dfrac{\sin\alpha}{\alpha}\cdot\dfrac1{\cos\alpha}\to1$ olduğundan limit $\dfrac{1}{3+1}$ olur.
>
> **Cevap:** (a) $-1$  (b) $\dfrac14$ (resmî çözümle aynı)

---

### S28. Negatif sonsuzda kök: eğik asimptotlar
_Konu: Negatif sonsuzda kök, köklü fark, asimptot · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Toronto Üniversitesi · MAT186H1, 2019 Güz Term Test 1, Soru 8(b)](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186oct19.pdf#page=9)

$f(x)=\sqrt{x^2+6x+5}$ olsun. $\displaystyle\lim_{x\to\infty}[f(x)-(mx+b)]=0$ veya $\displaystyle\lim_{x\to-\infty}[f(x)-(mx+b)]=0$ ise $y=mx+b$ doğrusuna $f$'nin eğik asimptotu denir. $f$'nin eğik asimptotlarının $y=x+3$ ve $y=-x-3$ olduğunu gösteriniz.

> [!example]- Çözüm (önce kendin dene)
> 1. $x\to+\infty$ için eşlenikle çarp:
> $$\sqrt{x^2+6x+5}-(x+3)=\frac{(x^2+6x+5)-(x+3)^2}{\sqrt{x^2+6x+5}+x+3}=\frac{-4}{\sqrt{x^2+6x+5}+x+3}\to0$$
> Payda $+\infty$'a gittiği için limit 0, yani $y=x+3$ sağda asimptot.
> 2. $x\to-\infty$ için dikkat: $x<0$ iken $\sqrt{x^2}=|x|=-x$. Bu yüzden $f(x)\approx -x$ gibi davranır ve aday doğru $y=-x-3$ olur.
> 3. Eşlenikle çarp:
> $$\sqrt{x^2+6x+5}-(-x-3)=\frac{(x^2+6x+5)-(x+3)^2}{\sqrt{x^2+6x+5}-x-3}=\frac{-4}{\sqrt{x^2+6x+5}-x-3}$$
> 4. $x\to-\infty$ iken $\sqrt{x^2+6x+5}\to+\infty$ ve $-x-3\to+\infty$. Payda $+\infty$'a gider, limit 0 olur.
>
> **Cevap:** $x\to+\infty$'da $y=x+3$, $x\to-\infty$'da $y=-x-3$ eğik asimptottur.

---

### S29. Rasyonel fonksiyonda asimptot, kök ve kaldırılabilir nokta
_Konu: Rasyonel fonksiyonda derece, yatay/düşey asimptot · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Michigan Üniversitesi · Math 115, 2022 Güz Exam 1, Soru 4](https://dhsp.math.lsa.umich.edu/exams/115/f22e1.pdf#page=4)

$\displaystyle r(x)=\frac{x(x-1)(x+4)^2}{(x^2-1)(x+4)}$ olsun.
(a) (i) $r$'nin yatay asimptotlarını bulunuz (yoksa "yok" yazınız). (ii) $r$'nin tüm köklerini bulunuz. (iii) $\displaystyle\lim_{x\to c}r(x)$ limiti var olduğu hâlde $r(c)$'nin tanımsız olduğu tüm $c$ değerlerini bulunuz.
(b) $r(x)\cdot h(x)$ fonksiyonunun hiç düşey asimptotu olmayacak şekilde doğrusal bir $h(x)$ fonksiyonu bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. Tanım kümesi: $x^2-1\neq0$ ve $x+4\ne0$, yani $x\ne\pm1,\,-4$.
> 2. Sadeleştir: $x\ne1,-4$ için
> $$r(x)=\frac{x(x-1)(x+4)^2}{(x-1)(x+1)(x+4)}=\frac{x(x+4)}{x+1}$$
> 3. (i) Sadeleşmiş hâlde payın derecesi 2, paydanınki 1. $|x|\to\infty$ iken $r(x)\to\pm\infty$ olduğu için yatay asimptot **yoktur**.
> 4. (ii) $x(x+4)=0$ denklemi $x=0$ ve $x=-4$ verir. $x=-4$ tanım kümesinde olmadığı için tek kök $x=0$.
> 5. (iii) $x=1$'de limit $\dfrac{1\cdot5}{2}=\dfrac52$, $x=-4$'te limit $\dfrac{-4\cdot 0}{-3}=0$. İkisinde de limit var ama $r$ tanımsız. $x=-1$'de ise limit sonsuz (düşey asimptot).
> 6. (b) Tek düşey asimptot $x=-1$. $h(x)=x+1$ alınırsa $r(x)h(x)=x(x+4)$ olur (yalnızca deliklerle), yani düşey asimptot kalmaz.
>
> **Cevap:** (i) yok (ii) $x=0$ (iii) $c=1$ ve $c=-4$ (b) $h(x)=x+1$ (veya sıfırdan farklı bir sabitle çarpılmışı)

---

## 05 Süreklilik ve ara değer

> Modül: [[MAT1-05 Süreklilik ve ara değer]] · Bu modülün kendi soruları: [[MAT1-05 Sorular ve örnekler]]

### S30. Parçalı fonksiyonda parametre
_Konu: Parçalı fonksiyonda süreklilik için parametre · Zorluk: Kolay_  
Türkiye · Çıkmış vize · [Okan Üniversitesi · Mat 113, 2016 Güz 1. Arasınav, Soru 4(a)](https://users.okan.edu.tr/sezgin.sezer/Fall2016/Mat113/exams/113t1f16.pdf#page=3)

$a$'nın hangi değerleri için
$$f(x)=\begin{cases}a^2x-2a, & x\ge2\\ 12, & x<2\end{cases}$$
fonksiyonu her noktada süreklidir?

> [!example]- Çözüm (önce kendin dene)
> 1. $x\ne2$ noktalarında iki parça da polinom (sabit veya doğrusal), yani sürekli. Kontrol edilecek tek nokta $x=2$.
> 2. Sağ limit ve fonksiyon değeri: $\displaystyle\lim_{x\to2^+}f(x)=f(2)=2a^2-2a$.
> 3. Sol limit: $\displaystyle\lim_{x\to2^-}f(x)=12$.
> 4. Eşitle: $2a^2-2a=12\iff a^2-a-6=0\iff(a-3)(a+2)=0$.
>
> **Cevap:** $a=3$ veya $a=-2$ (resmî çözümle aynı)

---

### S31. Süreklilik parametresi ve yatay asimptotlar
_Konu: Parçalı fonksiyonda parametre, sonsuzda limit · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Toronto Üniversitesi · MAT135H1, 2015 Yaz Term Test, Soru 3](https://danieltsoukup.github.io/academic/termtest_sols.pdf#page=6)

$$f(x)=\begin{cases}\dfrac{4-x^2}{x^3-8}, & x>2\\[2mm] \dfrac{c-x}{x+1}, & x\le2\end{cases}$$
(a) $f$'yi sürekli yapan $c$ değerini bulunuz. (b) Aynı fonksiyonun yatay asimptotlarını bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $x\ne2$ için iki parça da tanım kümelerinde sürekli. $x\le2$ parçasında payda yalnızca $x=-1$'de sıfır olur, orası zaten tanım kümesinin dışında. Kontrol edilecek nokta $x=2$.
> 2. Sağ limit (0/0, çarpanlara ayır):
> $$\lim_{x\to2^+}\frac{-(x-2)(x+2)}{(x-2)(x^2+2x+4)}=\frac{-4}{12}=-\frac13$$
> 3. $f(2)=\dfrac{c-2}{3}$ değerini $-\dfrac13$'e eşitle: $c-2=-1$, yani $c=1$.
> 4. (b) $x\to+\infty$: $\dfrac{4-x^2}{x^3-8}$'de payın derecesi paydanınkinden küçük, limit $0$.
> 5. $x\to-\infty$: $\dfrac{1-x}{x+1}$'de dereceler eşit, baş katsayıların oranı $\dfrac{-1}{1}=-1$.
>
> **Cevap:** (a) $c=1$  (b) $y=0$ (sağda) ve $y=-1$ (solda)

---

### S32. Süreksizlik türünü parametre belirler
_Konu: Süreksizlik türleri (kaldırılabilir, sıçrama, sonsuz) · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Toronto Üniversitesi · MAT186H1, 2019 Güz Term Test 1, Soru 3](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186oct19.pdf#page=4)

$\displaystyle f(x)=\frac{|x+2|(x-7)}{x-c}$ fonksiyonu veriliyor.
(a) $f$ hangi $x$ değerlerinde süreklidir?
(b) $c$'nin hangi değer(ler)i için $f$'nin kaldırılabilir süreksizliği vardır?
(c) $c$'nin hangi değer(ler)i için sıçrama süreksizliği vardır?
(d) $c$'nin hangi değer(ler)i için sonsuz süreksizliği vardır?

> [!example]- Çözüm (önce kendin dene)
> 1. (a) Pay her yerde sürekli, payda yalnızca $x=c$'de sıfır. $f$, $x\ne c$ olan her noktada süreklidir.
> 2. (b) $c=7$ olsun. $x\ne7$ için $f(x)=|x+2|$ ve $\displaystyle\lim_{x\to7}f(x)=9$. Limit var ama $f(7)$ tanımsız, yani süreksizlik kaldırılabilir.
> 3. (c) $c=-2$ olsun. $x>-2$ için $|x+2|=x+2$ ve $f(x)=x-7\to-9$. $x<-2$ için $|x+2|=-(x+2)$ ve $f(x)=-(x-7)\to9$. Tek taraflı limitler var ama farklı, yani sıçrama süreksizliği.
> 4. (d) $c\neq-2,7$ ise $x\to c$ iken pay $|c+2|(c-7)\neq0$'a, payda ise $0$'a gider. Tek taraflı limitler $\pm\infty$ olur. Örneğin $c>7$ için $x\to c^+$ iken $f\to+\infty$.
>
> **Cevap:** (a) $x\neq c$ (b) $c=7$ (c) $c=-2$ (d) $c\ne-2,\,7$ olan her $c$

---

### S33. Ara Değer Teoremi ile iki kök
_Konu: Ara Değer Teoremi ile kök varlığı · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Toronto Üniversitesi · MAT135H1, 2015 Yaz Term Test, Soru 4(b)](https://danieltsoukup.github.io/academic/termtest_sols.pdf#page=7)

Ara Değer Teoremini kullanarak $x\cdot2^{x}=2+x$ denkleminin en az iki çözümü olduğunu gösteriniz. (İpucu: çözümlerden biri pozitif, diğeri negatif.)

> [!example]- Çözüm (önce kendin dene)
> 1. $f(x)=x\,2^x-(2+x)$ tanımla. $f$, sürekli fonksiyonların çarpımı ve farkı olduğu için her yerde süreklidir.
> 2. Pozitif kök: $f(1)=2-3=-1<0$ ve $f(2)=8-4=4>0$. ADT'ye göre $(1,2)$ aralığında bir kök var.
> 3. Negatif kök: $f(-1)=-\tfrac12-1=-\tfrac32<0$ ve $f(-4)=-\tfrac{4}{16}+2=\tfrac74>0$. ADT'ye göre $(-4,-1)$ aralığında bir kök var.
> 4. İki aralık ayrık olduğu için en az iki farklı çözüm vardır.
>
> **Cevap:** $(-4,-1)$ ve $(1,2)$ aralıklarında birer kök var. Not: kaynağın resmî çözümünde $f(2)$ ve $f(-1)$ değerleri yanlış yazılmış ($f(2)=2$, $f(-1)=+\tfrac32$), ama vardığı aralıklar aynı.

---

### S34. Koşucu problemi: ADT ile zaman aralığı
_Konu: Ara Değer Teoremi · Zorluk: Kolay_  
Yabancı · Çıkmış vize · [Toronto Üniversitesi · MAT186H1, 2019 Güz Term Test 1, Soru 5(a)](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186oct19.pdf#page=6)

50 metre koşan bir atletin konumu $s(t)=\dfrac{t^3}{6}+4t$ ile veriliyor ($s(t)$: $t$ saniye sonra başlangıç çizgisine uzaklık, metre). Atletin yarışı 5 ile 6 saniye arasında bitireceğini açıklayınız. Kullandığınız teoremin adını veriniz.

> [!example]- Çözüm (önce kendin dene)
> 1. $s$ bir polinom, yani $[5,6]$ aralığında sürekli.
> 2. $s(5)=\dfrac{125}{6}+20=\dfrac{245}{6}\approx40{,}8<50$ ve $s(6)=36+24=60>50$.
> 3. Ara Değer Teoremine göre $s(c)=50$ olacak bir $c\in(5,6)$ vardır.
> 4. Ek not: $s'(t)=\tfrac{t^2}{2}+4>0$ olduğu için $s$ artandır. Bu yüzden 50 metreye ilk ve tek kez bu aralıkta varılır.
>
> **Cevap:** Ara Değer Teoremi gereği bitiş anı $(5,6)$ aralığındadır.

---

### S35. Süreklilik için ε–δ ispatı
_Konu: Noktada süreklilik (ε–δ) · Zorluk: Zor_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 1A, 2019 Güz Midterm 1 (Paulin), Soru 4](https://math.berkeley.edu/~apaulin/1AMidterm1%28001%29Fall2019sol.pdf#page=6)

$$f(x)=\begin{cases}1, & x\le1\\ 3-2x, & x>1\end{cases}$$
$f$'nin $x=1$'de sürekli olduğunu $\varepsilon$–$\delta$ yöntemiyle kanıtlayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. Göstermemiz gereken: her $\varepsilon>0$ için bir $\delta>0$ vardır ki $|x-1|<\delta$ olduğunda $|f(x)-f(1)|<\varepsilon$ olur. Burada $f(1)=1$.
> 2. $x\le1$ ise $|f(x)-1|=0<\varepsilon$, bu taraf her zaman sağlanır.
> 3. $x>1$ ise $|f(x)-1|=|3-2x-1|=|2-2x|=2|x-1|$.
> 4. $\delta=\dfrac{\varepsilon}{2}$ seç. $|x-1|<\delta$ ve $x>1$ ise $|f(x)-1|=2|x-1|<2\cdot\dfrac\varepsilon2=\varepsilon$.
> 5. İki durumda da eşitsizlik sağlandığı için $f$, $x=1$'de süreklidir.
>
> **Cevap:** $\delta=\varepsilon/2$ seçimi işe yarar.

---

## 06 Türevin anlamı ve doğrusal yaklaşım

> Modül: [[MAT1-06 Türevin anlamı ve doğrusal yaklaşım]] · Bu modülün kendi soruları: [[MAT1-06 Sorular ve örnekler]]

### S36. Türev tanımıyla eğim ve teğet
_Konu: Limit tanımıyla türev, teğet doğru · Zorluk: Kolay_  
Türkiye · Çıkmış vize · [Okan Üniversitesi · Mat 113, 2016 Güz 1. Arasınav, Soru 1](https://users.okan.edu.tr/sezgin.sezer/Fall2016/Mat113/exams/113t1f16.pdf#page=1)

$f(x)=\dfrac{8}{x^2}$ eğrisi ve $x_0=2$ noktası veriliyor.
(a) Türev tanımını kullanarak eğrinin $x_0$'daki eğimini bulunuz.
(b) Grafiğin bu noktadaki teğetinin denklemini bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $f(2)=2$.
> $$f'(2)=\lim_{h\to0}\frac{\frac{8}{(2+h)^2}-2}{h}=\lim_{h\to0}\frac{8-2(2+h)^2}{h(2+h)^2}=\lim_{h\to0}\frac{-8h-2h^2}{h(2+h)^2}$$
> 2. $h$ sadeleşir:
> $$=\lim_{h\to0}\frac{-8-2h}{(2+h)^2}=\frac{-8}{4}=-2$$
> 3. (b) Teğet $(2,2)$ noktasından geçer ve eğimi $-2$: $y-2=-2(x-2)$.
>
> **Cevap:** (a) $m=-2$  (b) $y=-2x+6$ (resmî çözümle aynı)

---

### S37. Köklü fonksiyonda türev tanımı
_Konu: Limit tanımıyla türev · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Toronto Üniversitesi · MAT186H1, 2019 Güz Term Test 1, Soru 6(b)](https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186oct19.pdf#page=7)

$f(x)=\dfrac{1}{\sqrt{x+4}}$ olsun. Türevin limit tanımını kullanarak $f'(5)$'i bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. $f(5)=\dfrac13$.
> $$f'(5)=\lim_{h\to0}\frac{\frac{1}{\sqrt{9+h}}-\frac13}{h}=\lim_{h\to0}\frac{3-\sqrt{9+h}}{3h\sqrt{9+h}}$$
> 2. Payı eşleniği $3+\sqrt{9+h}$ ile çarp:
> $$=\lim_{h\to0}\frac{9-(9+h)}{3h\sqrt{9+h}\,(3+\sqrt{9+h})}=\lim_{h\to0}\frac{-1}{3\sqrt{9+h}\,(3+\sqrt{9+h})}$$
> 3. $h=0$ koy: $\dfrac{-1}{3\cdot3\cdot6}=-\dfrac1{54}$.
> 4. Kontrol: $f'(x)=-\tfrac12(x+4)^{-3/2}$, buradan $f'(5)=-\tfrac12\cdot\tfrac1{27}=-\tfrac1{54}$.
>
> **Cevap:** $f'(5)=-\dfrac{1}{54}$ (resmî çözümle aynı)

---

### S38. Dışarıdaki bir noktadan teğet var mı?
_Konu: Teğet doğru, limit tanımıyla türev · Zorluk: Zor_  
Yabancı · Çıkmış vize · [UC Berkeley · Math 1A, 2019 Güz Midterm 1 (Paulin), Soru 5](https://math.berkeley.edu/~apaulin/1AMidterm1%28001%29Fall2019sol.pdf#page=7)

$y=\dfrac{x+2}{x+1}$ eğrisine, $(-1,1)$ noktasından geçen bir teğet doğru var mıdır? Cevabınızı dikkatle gerekçelendiriniz. Türev hesaplarsanız limit tanımıyla hesaplayınız ($\varepsilon$–$\delta$ gerekmez).

> [!example]- Çözüm (önce kendin dene)
> 1. Fonksiyonu sadeleştir: $f(x)=\dfrac{x+2}{x+1}=1+\dfrac1{x+1}$ ($x\ne-1$).
> 2. Türev tanımı, $a\ne-1$ için:
> $$f'(a)=\lim_{h\to0}\frac{\frac1{a+h+1}-\frac1{a+1}}{h}=\lim_{h\to0}\frac{-h}{h(a+h+1)(a+1)}=-\frac{1}{(a+1)^2}$$
> 3. $x=a$'daki teğet:
> $$y=1+\frac1{a+1}-\frac{x-a}{(a+1)^2}$$
> 4. Doğrunun $(-1,1)$'den geçip geçmediğine bak. $x=-1$ koyunca $x-a=-(a+1)$ olur:
> $$y=1+\frac1{a+1}+\frac{a+1}{(a+1)^2}=1+\frac{2}{a+1}$$
> 5. $1+\dfrac{2}{a+1}=1$ denklemi $\dfrac2{a+1}=0$ demek ve bunun çözümü yok.
> 6. Geometrik yorum: $(-1,1)$ noktası, düşey asimptot $x=-1$ ile yatay asimptot $y=1$'in kesişimi, yani hiperbolün merkezi. Hiçbir teğet merkezden geçmez.
>
> **Cevap:** Hayır. $(-1,1)$ noktasından geçen teğet doğru yoktur.

---

### S39. Salınan fonksiyonun sıfırdaki türevi
_Konu: Türev tanımı, sıkıştırma, türevlenebilirlik · Zorluk: Orta_  
Yabancı · Çıkmış vize · [UCLA · Math 31A, Midterm 1, Soru 5 (bonus)](https://www.math.ucla.edu/~mjandr/Math31A/midterm1.pdf#page=6)

$$f(x)=\begin{cases}x^2\sin\left(\dfrac1x\right), & x\ne0\\ 0, & x=0\end{cases}$$
Türevin tanımını ($f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$) kullanarak $f'(0)$'ı bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. Tanım:
> $$f'(0)=\lim_{h\to0}\frac{h^2\sin(1/h)-0}{h}=\lim_{h\to0}h\sin\left(\frac1h\right)$$
> 2. $-1\le\sin(1/h)\le1$ olduğundan $-|h|\le h\sin(1/h)\le|h|$.
> 3. İki sınırın limiti de 0. Sıkıştırma teoremine göre limit 0.
> 4. Not: $x\ne0$ için $f'(x)=2x\sin(1/x)-\cos(1/x)$ ve bunun $x\to0$'da limiti yok. Yani $f$, 0'da türevlenebilir ama $f'$ orada sürekli değil. Türevi kurallarla alıp limitine bakmak burada yanlış sonuç verir.
>
> **Cevap:** $f'(0)=0$

---

### S40. Lineerleştirme ile beşinci dereceden kök
_Konu: Lineerleştirme / diferansiyel · Zorluk: Orta_  
Türkiye · Çıkmış vize · [ODTÜ Kuzey Kıbrıs Kampüsü · Math 119, 2007–2008 Güz 1. Ara Sınav, Soru 5(a)](https://users.metu.edu.tr/mat119/exams/119ncc07fallm1.pdf#page=5)

$\sqrt[5]{99999}$ sayısını yaklaşık olarak hesaplayınız.

> [!example]- Çözüm (önce kendin dene)
> 1. $f(x)=x^{1/5}$ al ve kolay hesaplanan $a=100000=10^5$ noktasını seç: $f(a)=10$.
> 2. $f'(x)=\tfrac15x^{-4/5}$, buradan $f'(10^5)=\tfrac15\cdot10^{-4}=\dfrac1{50000}$.
> 3. Lineerleştirme: $L(x)=f(a)+f'(a)(x-a)$. $x=99999$ için $\Delta x=-1$:
> $$\sqrt[5]{99999}\approx10+\frac{1}{50000}\cdot(-1)=10-0{,}00002$$
>
> **Cevap:** $\sqrt[5]{99999}\approx9{,}99998$

---

### S41. Parçalı fonksiyonda süreklilik ve tek taraflı türevler
_Konu: Tek taraflı türev, türevlenebilirlik–süreklilik · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [Cornell Üniversitesi · Math 1110, 2012 Yaz Midterm (2015'te pratik sınav olarak paylaşılmış), Soru 2](https://pi.math.cornell.edu/~kpueschel/1110Summer2015/tests/Practice2.pdf#page=2)

$$f(x)=\begin{cases}\sin x, & x<0\\ ax+b, & 0\le x<1\\ \tfrac12x^2+\tfrac12, & 1\le x\end{cases}$$
Burada $a,b$ reel sayılardır.
(a) $f$'nin tanım kümesindeki her noktada sürekli olması için $a$ ve $b$ ne olmalıdır?
(b) (a)'da bulunan değerlerle $f$ hangi $x$ değerlerinde türevlenebilirdir?
(c) (a)'daki değerlerle, (b)'de bulduğunuz küme üzerinde $f'(x)$ için bir ifade yazınız.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) $x=0$'da: $\displaystyle\lim_{x\to0^-}\sin x=0$ ve $f(0)=b$, yani $b=0$.
> 2. $x=1$'de: $\displaystyle\lim_{x\to1^-}(ax+b)=a+b$ ve $f(1)=\tfrac12+\tfrac12=1$, yani $a+b=1$, buradan $a=1$.
> 3. (b) Parçaların iç noktalarında $f$ türevlenebilir. Ek noktalarda tek taraflı türevlere bak:
> $$x=0:\quad f'_-(0)=\lim_{h\to0^-}\frac{\sin h-0}{h}=1,\qquad f'_+(0)=\lim_{h\to0^+}\frac{h-0}{h}=1$$
> $$x=1:\quad f'_-(1)=\lim_{h\to0^-}\frac{(1+h)-1}{h}=1,\qquad f'_+(1)=\lim_{h\to0^+}\frac{\frac{(1+h)^2+1}{2}-1}{h}=\lim_{h\to0^+}\frac{2h+h^2}{2h}=1$$
> 4. Her iki noktada sağ ve sol türevler eşit, yani $f$ her yerde türevlenebilir.
>
> **Cevap:** (a) $a=1,\ b=0$  (b) tüm $\mathbb R$  (c) $f'(x)=\begin{cases}\cos x,&x<0\\1,&0\le x\le1\\x,&x>1\end{cases}$ ($x=1$'de iki ifade de 1 verir)

---

### S42. Üstel sınırlı fonksiyonda türev: $|f|\le |x|^\alpha$ ve $|f|\ge |x|^\beta$
_Konu: Limit tanımıyla türev, sıkıştırma ile türevlenebilirlik · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Stony Brook Üniversitesi · MAT141, 2016 Güz Midterm 2 Çözümleri, Soru 1(b)](https://www.math.stonybrook.edu/~rdhough/mat141-fall16/exams/midterm2_solutions.pdf#page=2)

(a) $\alpha>1$ olsun ve her $x$ için $|f(x)|\le |x|^{\alpha}$ sağlansın. $f$'nin $x=0$'da türevlenebilir olduğunu ve $f'(0)$ değerini kanıtlayınız.

(b) $0<\beta<1$ olsun; $f(0)=0$ ve her $x\neq 0$ için $|f(x)|\ge |x|^{\beta}$ olsun. $f$'nin $x=0$'da türevlenebilir **olmadığını** kanıtlayınız.

> [!example]- Çözüm (önce kendin dene)
> **(a)** $f$ hakkında yalnızca bir eşitsizlik biliyoruz, formül yok; bu yüzden türevi doğrudan limit tanımıyla, sıkıştırmayla hesaplarız.
> 1. $x=0$ için $|f(0)|\le 0^{\alpha}=0$ olduğundan $f(0)=0$. (Tanımdaki $f(0)$ bu eşitsizlikten gelir.)
> 2. $x\ne 0$ için fark oranını mutlak değerle sınırlarız:
> $$\left|\frac{f(x)-f(0)}{x-0}\right|=\frac{|f(x)|}{|x|}\le \frac{|x|^{\alpha}}{|x|}=|x|^{\alpha-1}.$$
> 3. $\alpha-1>0$ olduğundan $|x|^{\alpha-1}\to 0$ ($x\to 0$). Sıkıştırma teoremiyle $\dfrac{f(x)}{x}\to 0$, yani $f'(0)=0$ ve $f$, $0$'da türevlenebilirdir.
>
> **(b)** 
> 1. Aynı fark oranında bu kez alttan sınır kullanırız: $\left|\dfrac{f(x)-f(0)}{x}\right|=\dfrac{|f(x)|}{|x|}\ge |x|^{\beta-1}$.
> 2. $\beta-1<0$ olduğundan $|x|^{\beta-1}\to\infty$ ($x\to0$). Fark oranının mutlak değeri sonsuza gittiği için limit (sonlu bir sayı olarak) **yoktur**; $f$, $0$'da türevlenebilir değildir.
>
> **Tuzak:** (a)'da "$f(0)=0$"ı yazmadan fark oranına geçmek puan kaybettirir; $f(0)=0$ eşitsizlikten çıkarılmalıdır. Ayrıca $|f(x)|\le|x|^\alpha$ bilgisi **$f'(x)$'in** ($x\ne0$) sürekli olduğunu söylemez ($x^2\sin(1/x)$ örneği: $\alpha=2$ için bile $f'$ sürekli değildir). (b)'de $\beta<1$ koşulu kritiktir: $\beta=1$ olsaydı fark oranı sınırlı kalırdı ve sonuç değişirdi (ör. $f(x)=x$ türevlenebilir).
>
> **Cevap:** (a) $f$, $0$'da türevlenebilir ve $f'(0)=0$. (b) $\left|\frac{f(x)}{x}\right|\ge|x|^{\beta-1}\to\infty$ olduğundan $f'(0)$ yoktur.

---

### S43. $f(x)|x|$ fonksiyonunun türevlenebilirliği
_Konu: Limit tanımıyla türev, çarpım kuralının sınırı · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Toronto Üniversitesi (Mississauga) · MAT137Y, 2019–2020 Term Test II, Soru 2](https://www.utm.utoronto.ca/rgasc/student-resource-hub/math-resources/mat137y-term-test-ii-fall-winter-2019-2020)

$f$, tüm $x\in\mathbb R$ için türevlenebilir bir fonksiyon olsun ve $f(0)=0$ olsun. $g(x)=f(x)\,|x|$ tanımlansın.

(a) $g$'nin $x=0$'da türevlenebilir olduğunu kanıtlayınız.

(b) $g$'nin her yerde türevlenebilir olduğunu kanıtlayınız.

> [!example]- Çözüm (önce kendin dene)
> **(a)** $|x|$ fonksiyonu $0$'da türevlenebilir değildir; bu yüzden çarpım kuralı kullanılamaz. Tanıma dönmek zorundayız.
> 1. $g(0)=f(0)\cdot|0|=0$.
> 2. $h\ne0$ için
> $$\frac{g(h)-g(0)}{h}=\frac{f(h)\,|h|}{h}=f(h)\cdot\operatorname{sgn}(h),$$
> çünkü $|h|/h=\pm1$.
> 3. $f$ türevlenebilir olduğundan $0$'da süreklidir: $f(h)\to f(0)=0$. $|\operatorname{sgn}(h)|=1$ sınırlı olduğundan $|f(h)\operatorname{sgn}(h)|=|f(h)|\to0$.
> 4. Dolayısıyla $g'(0)=\displaystyle\lim_{h\to0}f(h)\operatorname{sgn}(h)=0$ vardır.
>
> **(b)** $x\ne0$ için $|x|$ türevlenebilirdir ($x>0$: $x$; $x<0$: $-x$), $f$ de öyle; çarpım kuralı geçerlidir. $x=0$ için (a) uygulanır. Böylece $g$ her yerde türevlenebilirdir.
>
> **Tuzak:** $f(0)=0$ koşulu gereklidir. $f\equiv1$ için $g=|x|$ ve $g'(0)$ yoktur. Çözümde "$|x|$ türevlenebilir olmadığı için $g$ de olmaz" demek yanlıştır: $f(0)=0$ olduğundan terim $f(h)\operatorname{sgn}(h)$ ile sıfıra sıkışır. Sürekliliği (limit $f(0)$) kullanmayı unutmayın.
>
> **Cevap:** $g'(0)=0$; $g$ tüm $\mathbb R$'de türevlenebilirdir ($x\neq0$ için $g'(x)=f'(x)|x|+f(x)\operatorname{sgn}x$).

---

### S44. Doğru/yanlış: türevlenebilirlik, süreklilik ve ekstremum üzerine beş önerme
_Konu: Türevlenebilirlik kavramı, karşıt örnek ve ispat · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Toronto Üniversitesi (Mississauga) · MAT137Y, 2019–2020 Term Test II, Soru 5](https://www.utm.utoronto.ca/rgasc/student-resource-hub/math-resources/mat137y-term-test-ii-fall-winter-2019-2020)

Aşağıdaki önermelerin doğru mu yanlış mı olduğunu belirleyiniz. Doğruysa tanım/özellik/teorem kullanarak açıklayınız (örnek yetmez); yanlışsa nedenini ya da karşıt örneği veriniz.

(a) $f$, $[a,b]$ üzerinde sınırlıysa, $f$'nin $[a,b]$ üzerinde bir genel maksimumu vardır.

(b) $h(x)=e^{x}g(x)$ tüm $x\in\mathbb R$ için türevlenebilirse, $g$ tüm $x\in\mathbb R$ için türevlenebilirdir.

(c) $f^{3}$ tüm $x\in\mathbb R$ için sürekliyse, $f$ tüm $x\in\mathbb R$ için süreklidir.

(d) $f,g$ tüm $\mathbb R$'de türevlenebilirse, $M(x)=\max\{f(x),g(x)\}$ tüm $\mathbb R$'de türevlenebilirdir.

(e) $f$ ve $g$ ikisi de $x=c$'de yerel maksimuma sahipse, $fg$ de $x=c$'de yerel maksimuma sahiptir.

> [!example]- Çözüm (önce kendin dene)
> 1. **(a) Yanlış.** Ekstremum değer teoremi **sürekliliği** ister, sınırlılık yetmez. $f(x)=x$ ($0\le x<1$), $f(1)=0$ fonksiyonu $[0,1]$'de sınırlıdır; üstten sınırı $1$ olan supremum hiç alınmaz, genel maksimum yoktur.
> 2. **(b) Doğru.** $e^{-x}$ türevlenebilir olduğundan $g(x)=e^{-x}h(x)$ iki türevlenebilir fonksiyonun çarpımıdır; çarpım kuralıyla türevlenebilirdir. ($e^x\neq0$ olması burada kritik: bölebiliriz.)
> 3. **(c) Doğru.** $f(x)=\sqrt[3]{f(x)^3}$ ve $t\mapsto\sqrt[3]{t}$ tüm $\mathbb R$'de süreklidir (negatifler dahil). Sürekli fonksiyonların bileşkesi süreklidir. (Karekök için bu geçerli olmazdı; küp kök tek fonksiyondur.)
> 4. **(d) Yanlış.** $f(x)=x$, $g(x)=-x$: $M(x)=|x|$, $0$'da türevlenebilir değildir. (Formül $M=\frac{f+g+|f-g|}{2}$; $f=g$ olan noktada $|f-g|$ köşe yapar.)
> 5. **(e) Yanlış.** $f(x)=g(x)=-x^{2}$ ikisi de $c=0$'da yerel maksimuma sahiptir; fakat $fg=x^{4}$, $0$'da yerel **minimumdur**. Negatif değerlerde çarpım sırayı tersine çevirir. (Eğer $f,g\ge0$ olsaydı önerme doğru olurdu.)
>
> **Tuzak:** (a)'da "kapalı aralık, sınırlı $\Rightarrow$ maksimum var" sanmak en sık hata; süreklilik gerekir. (c)'de "$f=\sqrt[3]{f^3}$" yerine $f^3$ sürekli olduğu için $f$'nin de sürekli olduğunu "açıkça" yazmak yeterli sayılmaz; hangi sürekli fonksiyonla bileşke yaptığınızı belirtin. Bu sınavda "yalnızca doğru/yanlış yazmak" puan getirmez.
>
> **Cevap:** (a) Y, (b) D, (c) D, (d) Y, (e) Y.

---

### S45. $x+x^{2}\sin(1/x)$: türevli ama yerelde artan değil
_Konu: $x^n\sin(1/x)$ tipi parçalı fonksiyonlarda türevlenebilirlik, $f'(0)>0$ ile monotonluğun ilişkisi · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Alberta Üniversitesi · Math 117, 2014 Güz Midterm 3 çözümleri, Soru 2 ve ek Soru 5 (s. 6)](https://www.math.ualberta.ca/~xinweiyu/117-118.14-15/20141121Midterm3_sol.pdf#page=3)

(a) $f(x)=\begin{cases}x+x^{2}\sin\frac1x,& x\neq0\\[2pt] 0,& x=0\end{cases}$ fonksiyonunun $\mathbb R$'nin her noktasında türevlenebilir olduğunu gösteriniz ve $f'(x)$'i bulunuz. $f'$ sürekli midir?

(b) Her yerde türevlenebilen, $f'(0)>0$ olan, fakat hiçbir $\delta>0$ için $(-\delta,\delta)$ üzerinde artan **olmayan** bir fonksiyon bulunuz (gerekçeleyiniz).

> [!example]- Çözüm (önce kendin dene)
> **(a)**
> 1. $x\ne0$: bileşke ve çarpım kuralı (neden: $1/x$ ve $\sin$ türevlenebilir):
> $$f'(x)=1+2x\sin\frac1x+x^{2}\cos\frac1x\cdot\left(-\frac1{x^{2}}\right)=1+2x\sin\frac1x-\cos\frac1x.$$
> 2. $x=0$: formül yok, tanıma dönülür:
> $$\frac{f(h)-f(0)}{h}=\frac{h+h^{2}\sin(1/h)}{h}=1+h\sin\frac1h\xrightarrow[h\to0]{}1,$$
> çünkü $|h\sin(1/h)|\le|h|\to0$ (sıkıştırma). Yani $f'(0)=1$.
> 3. $x\to0$ iken $2x\sin(1/x)\to0$ ama $\cos(1/x)$ limiti yoktur; dolayısıyla $\lim_{x\to0}f'(x)$ yoktur, $f'$, $0$'da **sürekli değildir**.
>
> **(b)** İlk düşünce "$f'(0)>0$ ise $0$ civarında artandır" doğru değildir; bunun için $f'$'nin $0$'da sürekli olması gerekir.
> 1. $g(x)=\dfrac x2+x^{2}\sin\dfrac1x$, $g(0)=0$ alalım. (a)'daki hesabın aynısıyla $g'(0)=\tfrac12>0$ ve $x\ne0$ için $g'(x)=\tfrac12+2x\sin\frac1x-\cos\frac1x$.
> 2. $x_n=\dfrac1{2n\pi}$ için $\sin(1/x_n)=0$, $\cos(1/x_n)=1$: $g'(x_n)=\tfrac12-1=-\tfrac12<0$.
> 3. $g'$, $x_n\ne0$ civarında süreklidir; bu yüzden $x_n$'in küçük bir komşuluğunda $g'<0$ ve $g$ orada azalandır.
> 4. $x_n\to0$ olduğundan, hiçbir $(-\delta,\delta)$ aralığı bütünüyle artan değildir.
>
> **Tuzak:** $f'(0)>0$ bilgisinden "yakında artan" sonucunu çıkarmak. Türev tek noktada pozitifse bu **yerel** bir bilgidir, aralık üzerinde monotonluk vermez (süreklilik gerekir). Ayrıca $x\ne0$ türevinde $\cos(1/x)$ teriminin işaretini ($-$) unutmayın.
>
> **Cevap:** (a) $f'(x)=1+2x\sin\frac1x-\cos\frac1x$ ($x\ne0$), $f'(0)=1$; $f'$, $0$'da süreksizdir. (b) Örnek: $g(x)=\frac x2+x^2\sin\frac1x$, $g(0)=0$.

---

### S46. Doğru/yanlış: $|f|$, ara değer ve Rolle ile ilgili beş önerme
_Konu: Türevlenebilirlik, $|f|$ türevi, ODT/Rolle ile ispat · Zorluk: Zor_  
Türkiye · Çıkmış vize · [ODTÜ · Math 153, 2016 Bahar Midterm 2, Soru 5](https://users.metu.edu.tr/home305/komer/wwwhome/153/spring2016/pdf/m153_mt2_s16.pdf#page=3)

Aşağıdaki önermelerin her biri için doğru mu yanlış mı olduğunu belirtiniz. Doğruysa ispatlayınız, yanlışsa karşıt örnek veriniz.

(i) $f$, $[0,2]$'de sürekli ve $f(0)=f(2)$ ise, $f(c)=f(c+1)$ olacak şekilde bir $c\in[0,1]$ vardır.

(ii) $f$, tüm $\mathbb R$'de türevlenebilir, $f(0)=0$ ve $f(1)=1$ ise, $f'(c)=2c$ olacak şekilde bir $c\in(0,1)$ vardır.

(iii) $f'(x)=|x|$ olacak şekilde bir $f$ fonksiyonu vardır.

(iv) $f$, $x_0$'da türevlenebilirse, $|f|$ da $x_0$'da türevlenebilirdir.

(v) $|f|$, $x_0$'da türevlenebilirse, $f$ de $x_0$'da türevlenebilirdir.

> [!example]- Çözüm (önce kendin dene)
> 1. **(i) Doğru.** Yardımcı fonksiyon: $h(x)=f(x+1)-f(x)$, $x\in[0,1]$ ($f$ $[0,2]$'de sürekli olduğundan $h$ sürekli). $h(0)=f(1)-f(0)$ ve $h(1)=f(2)-f(1)=f(0)-f(1)=-h(0)$. Zıt işaretli (ya da ikisi de $0$) iki değer aldığı için ara değer teoremiyle $h(c)=0$, yani $f(c)=f(c+1)$.
> 2. **(ii) Doğru.** $g(x)=f(x)-x^{2}$: $g(0)=0$, $g(1)=1-1=0$. $g$ türevlenebilir; Rolle teoremi $g'(c)=0$ yani $f'(c)=2c$ olan $c\in(0,1)$ verir.
> 3. **(iii) Doğru.** $f(x)=\dfrac{x|x|}{2}$: $x>0$ için $f=\frac{x^2}2$, $f'=x$; $x<0$ için $f=-\frac{x^2}2$, $f'=-x=|x|$; $0$'da $\frac{f(h)}{h}=\frac{|h|}{2}\to0=|0|$. Böylece her $x$ için $f'(x)=|x|$.
> 4. **(iv) Yanlış.** $f(x)=x$, $x_0=0$: $|f|=|x|$, $0$'da türevsiz. (Sıfır olduğu noktada mutlak değer köşe yapar. $f(x_0)\neq0$ olsaydı doğru olurdu.)
> 5. **(v) Yanlış.** $f(x)=\begin{cases}1,&x\ge0\\-1,&x<0\end{cases}$, $x_0=0$: $|f|\equiv1$ her yerde türevlenebilir, fakat $f$, $0$'da süreksiz, dolayısıyla türevsizdir.
>
> **Tuzak:** (i)'de $h(0)h(1)\le0$ için "$h(0)=0$ olabilir" durumunu atlamak; (iii)'de $f$ için "$|x|$'in türevi yok" diye düşünüp yanlış demek: sorulan $f'=|x|$'tir, yani $|x|$'in **anti-türevi**. (iv)/(v)'de önermeleri ters sırayla karıştırmak çok yaygın.
>
> **Cevap:** (i) D, (ii) D, (iii) D, (iv) Y, (v) Y.

---

### S47. Ortak teğet: parabol ve çember
_Konu: Ortak teğet doğrusu, teğet-dik uzaklık ilişkisi · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Washington Üniversitesi · Math 124, 2025 Güz Midterm I, Soru 3](https://sites.math.washington.edu/~m124/source/Exams/Midterm1/bekyel_mid1_au25.pdf#page=4)

Parabol $y=\dfrac18x^{2}-3x+\dfrac{231}{8}$ denklemiyle verilmiştir. Çemberin merkezi $(0,7)$'dir. Bir doğru, parabole $R$ noktasında ve çembere $P$ noktasında teğettir. $R$ noktasının apsisi $x=15$'tir.

(a) Ortak teğet doğrusunun denklemini $y=mx+b$ biçiminde bulunuz.

(b) $P$ noktasının koordinatlarını bulunuz.

(c) Çemberin yarıçapını bulunuz.

> [!example]- Çözüm (önce kendin dene)
> **(a)** Teğetin parabol üzerindeki noktasını ve eğimini türevden alırız.
> 1. $y(15)=\frac{225}{8}-45+\frac{231}{8}=\frac{456}{8}-45=57-45=12$, yani $R=(15,12)$.
> 2. $y'=\frac x4-3$; $y'(15)=\frac{15}{4}-3=\frac34$. Eğim $m=\frac34$.
> 3. Teğet: $y=12+\frac34(x-15)=\frac34x+\frac34$. ($12-\frac{45}{4}=\frac34$.)
>
> **(b)** Çembere teğet olan doğru, merkezden çizilen yarıçapa diktir; yani $P$, merkezin doğruya izdüşümüdür.
> 1. Doğru: $3x-4y+3=0$; normal vektörü $(3,-4)$. Merkez $(0,7)$ için $3\cdot0-4\cdot7+3=-25$.
> 2. $P=(0,7)-\dfrac{-25}{3^2+(-4)^2}(3,-4)=(0,7)+(3,-4)=(3,3)$.
> 3. Kontrol: $\frac34\cdot3+\frac34=3$ ✓. (Ayrıca $P$ yarıçap doğrusunun eğimi $\frac{3-7}{3-0}=-\frac43$, teğetin eğimi $\frac34$ ile çarpımı $-1$ ✓.)
>
> **(c)** Yarıçap, merkez ile $P$ arasındaki uzaklıktır: $\sqrt{3^2+(7-3)^2}=5$. (Merkezden doğruya uzaklık $\frac{|{-25}|}{5}=5$ ile aynı.)
>
> **Tuzak:** Çembere teğeti "çember denklemini türeterek" bulmaya çalışmak zaman kaybıdır; yarıçapın teğete dik olduğunu kullanın. Eğim çarpımı $-1$ koşulunu kontrol olarak yazmak puan kurtarır. $y(15)$ hesabında kesirli toplamda hata yapmak yaygındır ($\frac{225+231}{8}=57$).
>
> **Cevap:** (a) $y=\frac34x+\frac34$; (b) $P=(3,3)$; (c) $r=5$.

---

### S48. Parametre bulma: hem sürekli hem türevlenebilir (kırılma noktası da parametre)
_Konu: Parçalı fonksiyonda süreklilik ve türevlenebilirlik, parametre bulma · Zorluk: Orta_  
Türkiye · Çıkmış vize · [ODTÜ · Math 153, 2016 Bahar Midterm 2, Soru 7](https://users.metu.edu.tr/home305/komer/wwwhome/153/spring2016/pdf/m153_mt2_s16.pdf#page=4)

$$g(x)=\begin{cases}ax+a,& x<a\\ 2a+2,& x=a\\ bx-1,& x>a\end{cases}$$

(a) $g$'nin $x=a$'da sürekli olması için $a$ ve $b$'nin alabileceği tüm değerleri bulunuz.

(b) $g$'nin $x=a$'da türevlenebilir olması için $a$ ve $b$'nin alabileceği tüm değerleri bulunuz.

> [!example]- Çözüm (önce kendin dene)
> **(a)** Süreklilik için sol limit = sağ limit = fonksiyon değeri olmalı. Kırılma noktası $x=a$ **parametre** olduğundan, limitlerde $x$ yerine $a$ yazılır.
> 1. $\lim_{x\to a^-}(ax+a)=a^2+a$, $\lim_{x\to a^+}(bx-1)=ab-1$, $g(a)=2a+2$.
> 2. $a^2+a=2a+2\Rightarrow a^2-a-2=0\Rightarrow a=2$ veya $a=-1$.
> 3. $a=2$: $ab-1=6\Rightarrow b=\frac72$. $a=-1$: $ab-1=0\Rightarrow -b-1=0\Rightarrow b=-1$.
>
> **(b)** Türevlenebilirlik için önce süreklilik şart; sonra soldan ve sağdan türevler eşit olmalı.
> 1. Sol parça $ax+a$'nın türevi $a$; sağ parça $bx-1$'in türevi $b$. Koşul: $a=b$.
> 2. $(a,b)=(2,\frac72)$ için $2\ne\frac72$, olmaz. $(a,b)=(-1,-1)$ için $-1=-1$ ✓.
>
> **Tuzak:** $x=a$ noktasının kendisinin de $a$'ya bağlı olduğunu görmeden "$x=a$ için $a\cdot a$" yerine $a\cdot x$ bırakmak ya da yalnızca bir kökle ($a=2$) yetinmek. Türevlenebilirlik için yalnız türevleri eşitleyip sürekliliği unutmak da hata.
>
> **Cevap:** (a) $(a,b)=(2,\tfrac72)$ veya $(-1,-1)$. (b) Yalnızca $(a,b)=(-1,-1)$.

---

## 07 Türev kuralları ve kapalı türev

> Modül: [[MAT1-07 Türev kuralları ve kapalı türev]] · Bu modülün kendi soruları: [[MAT1-07 Sorular ve örnekler]]

### S49. Teğet doğrulardan zincir kuralı
_Konu: Zincir kuralı, teğet doğru · Zorluk: Orta_  
Yabancı · Çıkmış vize · [UCLA · Math 31A, Midterm 1, Soru 2](https://www.math.ucla.edu/~mjandr/Math31A/midterm1.pdf#page=3)

$f$ ve $g$ fonksiyonları hakkında şunlar biliniyor:
- $y=g(x)$'in $x=1$'deki teğeti $y=2x+1$,
- $y=f(x)$'in $x=1$'deki teğeti $y=4x+6$,
- $y=f(x)$'in $x=3$'teki teğeti $y=5x-3$.

(a) İlk madde size hangi bilgiyi verir?
(b) $h(x)=4x^2+f(g(x))$ fonksiyonunun $x=1$'deki teğetini bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. (a) Teğet, değme noktasında fonksiyonla aynı değeri ve aynı eğimi taşır: $g(1)=2\cdot1+1=3$ ve $g'(1)=2$.
> 2. (b) $g(1)=3$ olduğu için $f$'nin $x=3$'teki bilgisi lazım (ikinci madde bir tuzak): $f(3)=5\cdot3-3=12$ ve $f'(3)=5$.
> 3. $h(1)=4+f(g(1))=4+f(3)=16$.
> 4. Zincir kuralı: $h'(x)=8x+f'(g(x))\,g'(x)$, buradan $h'(1)=8+f'(3)\cdot g'(1)=8+5\cdot2=18$.
>
> **Cevap:** (a) $g(1)=3,\ g'(1)=2$  (b) $y-16=18(x-1)$, yani $y=18x-2$ (resmî çözümle aynı)

---

### S50. Lemniskatta yatay teğetler
_Konu: Kapalı türev · Zorluk: Zor_  
Yabancı · Çıkmış vize · [UCLA · Math 31A, Midterm 1, Soru 3](https://www.math.ucla.edu/~mjandr/Math31A/midterm1.pdf#page=4)

$(x^2+y^2)^2=4(x^2-y^2)$ eğrisi veriliyor.
(a) Kapalı türev alarak $y'$'yi $x$ ve $y$ cinsinden bulunuz. (İpucu: türev aldıktan sonra geçici olarak $r^2=x^2+y^2$ yazmak cebiri kolaylaştırır.)
(b) Teğetin yatay olduğu dört noktayı bulunuz. (Bu noktaların hiçbirinde $x=0$ değildir. Eğrinin $x=0$ olan tek noktası $(0,0)$ ve orada $y'$ formülü tanımsızdır.)

> [!example]- Çözüm (önce kendin dene)
> 1. (a) İki tarafın $x$'e göre türevini al:
> $$2(x^2+y^2)(2x+2yy')=4(2x-2yy')$$
> 2. 4'e böl: $(x^2+y^2)(x+yy')=2x-2yy'$.
> 3. $y'$'li terimleri bir tarafa topla: $y'\,y\,\big[(x^2+y^2)+2\big]=x\big[2-(x^2+y^2)\big]$, buradan
> $$y'=\frac{x\,\big(2-(x^2+y^2)\big)}{y\,\big(2+(x^2+y^2)\big)}$$
> 4. (b) $x\neq0$ iken $y'=0$ olması için $x^2+y^2=2$ gerekir. Bunu eğri denklemine koy: $4=4(x^2-y^2)$, yani $x^2-y^2=1$.
> 5. $x^2+y^2=2$ ve $x^2-y^2=1$ sistemini çöz: $x^2=\tfrac32$, $y^2=\tfrac12$.
>
> **Cevap:** (a) yukarıdaki $y'$ formülü  (b) $\left(\pm\sqrt{\tfrac32},\ \pm\tfrac{1}{\sqrt2}\right)$ (dört işaret kombinasyonu)

---

### S51. Kesirli üslü eğride teğet
_Konu: Kapalı türev, teğet doğru · Zorluk: Orta_  
Türkiye · Çıkmış vize · [ODTÜ Kuzey Kıbrıs Kampüsü · Math 119, 2007–2008 Güz 1. Ara Sınav, Soru 4(b)](https://users.metu.edu.tr/mat119/exams/119ncc07fallm1.pdf#page=4)

$x^{3/4}+y^{3/4}+xy=25$ eğrisinin $(1,16)$ noktasındaki teğet doğrusunun denklemini bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. Kontrol: $1+16^{3/4}+16=1+8+16=25$, nokta eğrinin üzerinde.
> 2. Kapalı türev:
> $$\tfrac34x^{-1/4}+\tfrac34y^{-1/4}\,y'+y+x\,y'=0$$
> 3. $(1,16)$'yı koy. $16^{-1/4}=\tfrac12$ olduğundan:
> $$\tfrac34+\tfrac38y'+16+y'=0\ \Longrightarrow\ \tfrac{11}{8}y'=-\tfrac{67}{4}\ \Longrightarrow\ y'=-\frac{134}{11}$$
> 4. Teğet: $y-16=-\dfrac{134}{11}(x-1)$.
>
> **Cevap:** $y=16-\dfrac{134}{11}(x-1)$

---

### S52. İlk beş türev
_Konu: Yüksek mertebe türev, trig türevler · Zorluk: Kolay_  
Yabancı · Örnek/pratik sınav · [Cornell Üniversitesi · Math 1110, 2012 Yaz Midterm (2015'te pratik sınav olarak paylaşılmış), Soru 1(c)](https://pi.math.cornell.edu/~kpueschel/1110Summer2015/tests/Practice2.pdf#page=1)

$f(x)=2\sin(2x)+e^{-x}+x$ olsun. $n=1,2,3,4,5$ için $f^{(n)}(x)$'i bulunuz.

> [!example]- Çözüm (önce kendin dene)
> 1. Her türevde $\sin(2x)$ terimi 2 katına çıkıp sin/cos arasında döner, $e^{-x}$'in işareti değişir, $x$ ise ilk türevden sonra kaybolur.
> $$f'(x)=4\cos(2x)-e^{-x}+1$$
> $$f''(x)=-8\sin(2x)+e^{-x}$$
> $$f'''(x)=-16\cos(2x)-e^{-x}$$
> $$f^{(4)}(x)=32\sin(2x)+e^{-x}$$
> $$f^{(5)}(x)=64\cos(2x)-e^{-x}$$
> 2. Kontrol: $f^{(4)}$, $f$'nin trig kısmının $2^4=16$ katı ($2\cdot16=32$), üstel kısım da aynı.
>
> **Cevap:** yukarıdaki beş ifade

---

### S53. Fener ışığının zemindeki hızı
_Konu: İlişkili oranlar, trig türev · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [Cornell Üniversitesi · Math 1110, 2012 Yaz Midterm (2015'te pratik sınav olarak paylaşılmış), Soru 7](https://pi.math.cornell.edu/~kpueschel/1110Summer2015/tests/Practice2.pdf#page=5)

Bir ağaçta oturuyor ve elinizdeki feneri saat yönünün tersine sallıyorsunuz. Fenerin ucu (sallarken yer değiştirmiyor) yerden 1 metre yükseklikte. Feneri saniyede $2\pi$ radyanlık açısal hızla döndürüyorsunuz. $\theta$, aşağı doğru düşey yön ile fenerin gösterdiği yön arasındaki açı olsun. $\theta=\pi/4$ iken ışık huzmesi zeminde ne kadar hızlı ilerler? (Kaynakta şekil var. Burada huzmenin zemine çarptığı nokta, fenerin tam altındaki noktadan yatay olarak ölçülüyor.)

> [!example]- Çözüm (önce kendin dene)
> 1. Huzmenin zemine çarptığı noktanın, fenerin altındaki noktaya yatay uzaklığı $x$ olsun. Dik üçgende düşey kenar 1 m, açı düşeyle $\theta$: $\tan\theta=\dfrac{x}{1}$, yani $x=\tan\theta$.
> 2. Zamana göre türev al (zincir kuralı):
> $$\frac{dx}{dt}=\sec^2\theta\,\frac{d\theta}{dt}$$
> 3. $\theta=\pi/4$ iken $\sec^2\theta=2$, ayrıca $\dfrac{d\theta}{dt}=2\pi$ rad/s:
> $$\frac{dx}{dt}=2\cdot2\pi=4\pi\ \text{m/s}$$
>
> **Cevap:** $4\pi\approx12{,}6$ m/s

---

### S54. Leibniz formülünün ispatı
_Konu: Leibniz kuralı (çarpımın n. türevi) · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Stony Brook Üniversitesi · MAT141, 2016 Güz Midterm 2, Soru 2](https://www.math.stonybrook.edu/~rdhough/mat141-fall16/exams/midterm2.pdf#page=3)

$f^{(n)}(a)$ ve $g^{(n)}(a)$'nın var olduğunu varsayın. Leibniz formülünü kanıtlayınız:
$$(f\cdot g)^{(n)}(a)=\sum_{k=0}^{n}\binom{n}{k}f^{(k)}(a)\,g^{(n-k)}(a).$$

> [!example]- Çözüm (önce kendin dene)
> 1. $n$ üzerinden tümevarım. $n=1$ durumu çarpım kuralıdır: $(fg)'=f'g+fg'$.
> 2. Formülün $n-1$ için, $a$'nın bir komşuluğundaki her $x$'te doğru olduğunu varsay. ($f^{(n)}(a)$ var ise $f^{(n-1)}$, $a$'nın bir komşuluğunda tanımlıdır; $g$ için de aynısı geçerli.)
> $$(fg)^{(n-1)}(x)=\sum_{k=0}^{n-1}\binom{n-1}{k}f^{(k)}(x)\,g^{(n-1-k)}(x)$$
> 3. Her terim iki fonksiyonun çarpımı. $a$'da çarpım kuralıyla türev al:
> $$(fg)^{(n)}(a)=\sum_{k=0}^{n-1}\binom{n-1}{k}\Big[f^{(k+1)}(a)g^{(n-1-k)}(a)+f^{(k)}(a)g^{(n-k)}(a)\Big]$$
> 4. İlk toplamda $j=k+1$ yaz. $f^{(j)}g^{(n-j)}$ teriminin katsayısı $\binom{n-1}{j-1}+\binom{n-1}{j}$ olur. Uçlarda ($j=0$ ve $j=n$) yalnızca birer terim kalır ve katsayı 1'dir.
> 5. Pascal özdeşliği: $\binom{n-1}{j-1}+\binom{n-1}{j}=\binom{n}{j}$. Böylece
> $$(fg)^{(n)}(a)=\sum_{j=0}^{n}\binom{n}{j}f^{(j)}(a)\,g^{(n-j)}(a)$$
>
> **Cevap:** Tümevarım ve Pascal özdeşliğiyle formül her $n\ge1$ için doğrudur. Uygulama örneği: $(x^2\sin x)^{(10)}=x^2\sin^{(10)}x+20x\sin^{(9)}x+90\sin^{(8)}x$.

---

### S55. Lamba direği ve gölge: iki boyutlu ilişkili oranlar
_Konu: İlişkili oranlar, benzer üçgenler · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Toronto Üniversitesi (Mississauga) · MAT137Y, 2019–2020 Term Test II, Soru 4](https://www.utm.utoronto.ca/rgasc/student-resource-hub/math-resources/mat137y-term-test-ii-fall-winter-2019-2020)

Emery $6$ ft boyundadır ve düz zeminde, doğrusal bir yol boyunca sabit $3$ ft/s hızla yürümektedir. $18$ ft yüksekliğindeki bir lamba direğinin tepesinde ışık vardır; direk yoldan $4$ ft yan tarafta durmaktadır. Emery, yolda direğin tam karşısındaki noktayı $3$ ft geçtiğinde, gölgesinin uzunluğu ne kadar hızla artmaktadır? (İpucu: Hem yukarıdan hem yandan bir şekil çizin.)

> [!example]- Çözüm (önce kendin dene)
> 1. **Yukarıdan bakış:** Direğin tabanı $O$, yol $O$'dan $4$ ft uzakta bir doğru. Emery'nin ayakları, $O$'nun karşısındaki noktadan $s$ kadar ilerlemiş: $O$'ya uzaklığı $d=\sqrt{16+s^{2}}$. Gölge, $O$'dan Emery'ye giden doğrunun devamında uzanır.
> 2. **Yandan bakış (ışık, Emery'nin başı, gölgenin ucu aynı düzlemde):** Işık $18$ ft yükseklikte, baş $6$ ft yükseklikte. Gölge uzunluğu $\ell$ ise benzer üçgenlerden
> $$\frac{18}{d+\ell}=\frac{6}{\ell}\ \Longrightarrow\ 18\ell=6d+6\ell\ \Longrightarrow\ \ell=\frac d2.$$
> 3. Zamana göre türev (neden: $s$ zamanla değişiyor, $d$ ve $\ell$ ona bağlı):
> $$\frac{d\ell}{dt}=\frac12\frac{dd}{dt}=\frac12\cdot\frac{s}{\sqrt{16+s^{2}}}\cdot\frac{ds}{dt}.$$
> 4. $s=3$: $d=5$; $\dfrac{ds}{dt}=3$:
> $$\frac{d\ell}{dt}=\frac12\cdot\frac35\cdot3=\frac{9}{10}\ \text{ft/s}.$$
>
> **Tuzak:** Gölgeyi "yolun doğrultusunda" sanıp tek boyutlu benzer üçgen kurmak. Gölge, direğin tabanından Emery'ye çizilen doğru üzerindedir; yol boyunca değildir. Ayrıca sorulan **gölgenin uzunluğunun** (ayaktan uca) değişimidir, gölge ucunun hızı ($\frac{dD}{dt}$, $D=d+\ell=\frac32d$) değildir. Sonuç $\frac{9}{10}$ değil $\frac{27}{10}$ çıkardı.
>
> **Cevap:** $\dfrac{9}{10}$ ft/s.

---

### S56. Makara ve iki araba: ilişkili oranlar
_Konu: İlişkili oranlar, sabit uzunluklu ip · Zorluk: Zor_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 1A, 2008 Bahar Sample Midterm 2 (ikinci örnek), Soru 5](https://math.berkeley.edu/~wilken/1A.S08/mid2sample1.pdf#page=2)

Zeminden $12$ ft yükseklikteki bir makaradan geçen $35$ ft uzunluğunda bir ip iki arabayı birbirine bağlamaktadır. A arabası sola doğru $2$ ft/s hızla çekilmektedir. A arabası makaranın hemen altındaki zemin noktasından $9$ ft uzaktayken B arabası ne kadar hızla hareket etmektedir? (Şekle göre iplerin parçaları ve A, B'nin yatay uzaklıkları: A tarafı $15$ ft ip, B tarafı $20$ ft ip; B makara altından $16$ ft uzaktadır.)

> [!example]- Çözüm (önce kendin dene)
> 1. A'nın makara tabanından yatay uzaklığı $x$, B'ninki $z$ olsun. İpin makaradan arabaya olan parçaları $\sqrt{144+x^{2}}$ ve $\sqrt{144+z^{2}}$; toplamları ipin uzunluğuna eşit ve **sabittir** (neden: ip uzamaz):
> $$\sqrt{144+x^{2}}+\sqrt{144+z^{2}}=35.$$
> 2. $t$'ye göre türev:
> $$\frac{x}{\sqrt{144+x^{2}}}\,x'+\frac{z}{\sqrt{144+z^{2}}}\,z'=0.$$
> 3. Anda: $x=9$, $\sqrt{144+81}=15$; ipin kalan parçası $35-15=20$, dolayısıyla $z=\sqrt{400-144}=16$.
> 4. A sola, makaradan **uzaklaşıyor** (şekilde A solda): $x'=+2$. Yerine koyarsak:
> $$\frac{9}{15}\cdot2+\frac{16}{20}\,z'=0\ \Longrightarrow\ \frac65+\frac45z'=0\ \Longrightarrow\ z'=-\frac32.$$
> 5. $z'<0$: B, makaraya yaklaşmaktadır (şekilde sola doğru), hızı $\frac32$ ft/s.
>
> **Tuzak:** $x'$'in işaretini (A makaradan uzaklaşıyor $\Rightarrow$ $x'>0$) yanlış almak ve yönü karıştırmak. Ayrıca $z$'yi ($16$) ipin kalan parçasından ($20$) yatay uzaklığa çevirmeyi unutup $z=20$ almak. Sonucun birimi ft/s ve işaret yön bilgisi verir.
>
> **Cevap:** B arabası makaraya doğru $\dfrac32$ ft/s hızla hareket eder ($z'=-\frac32$ ft/s).

---

### S57. Soyut fonksiyonlar: ters fonksiyon ve bileşke ile oran
_Konu: Ters fonksiyonun türevi, zincir kuralı (soyut veri), türevin yorumu · Zorluk: Zor_  
Yabancı · Çıkmış vize · [Michigan Üniversitesi · Math 115, 2022 Bahar Midterm 2 (22 Mart 2022), Soru 8](https://dhsp.math.lsa.umich.edu/exams/115/w22s2.pdf#page=9)

Bir tünel kazılmaktadır. $L(w)$: $w$ pound toprak çıkarıldığında tünelin uzunluğu (ft), $C(w)$: $w$ pound toprak çıkarıldığında harcanan toplam kalori. $L$ ve $C$ ters çevrilebilir ve türevlenebilir fonksiyonlardır.

(a) $(L^{-1})'(10)=24$ eşitliğinin pratik yorumunu "Tünelin uzunluğunu $10$ ft'ten $10.25$ ft'e çıkarmak için, ..." cümlesini tamamlayarak yazınız.

(b) i) Toplam $x$ kalori harcandığında tünelin uzunluğunu veren ifade $C(L^{-1}(x))$, $C^{-1}(L(x))$, $L(C^{-1}(x))$, $L^{-1}(C(x))$ ifadelerinden hangisidir?
ii) Bu ifadeyi kullanarak, toplam $2000$ kalori harcandığı andaki uzunluğun değişim hızını (ft/kalori) $(L^{-1})'$ ve $(C^{-1})'$ içermeyecek biçimde $L, L', C, C', C^{-1}$ cinsinden yazınız.

> [!example]- Çözüm (önce kendin dene)
> **(a)** $(L^{-1})'(10)$, uzunluk $10$ ft iken uzunluktaki $1$ ft'lik artış için gereken toprak miktarıdır (pound/ft). Türev doğrusal yaklaşımdır: $\Delta w\approx (L^{-1})'(10)\,\Delta L=24\cdot0.25=6$. Cümle: "... yaklaşık $6$ pound toprak çıkarılmalıdır."
>
> **(b) i)** Kalori $x$ biliniyor; toprak miktarını bulmak için $C$'nin tersi gerekir: $w=C^{-1}(x)$. Sonra uzunluk $L(w)$. Doğru ifade $L\big(C^{-1}(x)\big)$.
>
> **ii)** Zincir kuralı ve ters türev formülü ($(C^{-1})'(x)=\dfrac1{C'(C^{-1}(x))}$):
> $$\frac{d}{dx}L\big(C^{-1}(x)\big)=L'\big(C^{-1}(x)\big)\cdot\big(C^{-1}\big)'(x)=\frac{L'\big(C^{-1}(x)\big)}{C'\big(C^{-1}(x)\big)}.$$
> $x=2000$ için:
> $$\frac{L'\big(C^{-1}(2000)\big)}{C'\big(C^{-1}(2000)\big)}\ \text{ft/kalori}.$$
>
> **Tuzak:** Bileşke sırasını karıştırmak (yanlış seçenekler: $L^{-1}(C(x))$ vb.). Birim analizi yardımcı olur: $x$ (kalori) $\to C^{-1}\to$ toprak (pound) $\to L\to$ uzunluk (ft). Ters fonksiyonun türevi, tersin **argümanında** değil, fonksiyonun $C^{-1}(x)$ noktasında hesaplanır; $C'(2000)$ yazmak yanlıştır.
>
> **Cevap:** (a) Yaklaşık $6$ pound toprak. (b) i) $L(C^{-1}(x))$; ii) $\dfrac{L'(C^{-1}(2000))}{C'(C^{-1}(2000))}$.

---

### S58. $x^{x}$ ile bileşke ve logaritmik türev
_Konu: Logaritmik türev, bileşke fonksiyonun türevi · Zorluk: Orta_  
Yabancı · Örnek/pratik sınav · [UC Berkeley · Math 1A, 2008 Bahar Sample Midterm 2 (ikinci örnek), Soru 3](https://math.berkeley.edu/~wilken/1A.S08/mid2sample1.pdf#page=2)

$f(x)=x^{x}$ ($x>0$) olsun. $f'(2)$, $f'(4)$ ve $(f\circ f)'(2)$ değerlerini bulunuz. ($4^{4}=256$ olduğunu kullanabilirsiniz.)

> [!example]- Çözüm (önce kendin dene)
> 1. Üs de tabanda olduğundan kuvvet kuralı/üstel kural tek başına çalışmaz; logaritmik türev: $\ln f=x\ln x\Rightarrow\dfrac{f'}{f}=\ln x+1$, yani
> $$f'(x)=x^{x}(\ln x+1).$$
> 2. $f(2)=4$; $f'(2)=4(\ln2+1)$.
> 3. $f'(4)=256(\ln4+1)=256(2\ln2+1)$.
> 4. Zincir kuralı: $(f\circ f)'(2)=f'(f(2))\,f'(2)=f'(4)\,f'(2)$ (neden: iç fonksiyon $f(2)=4$ noktasında dıştaki türev alınır):
> $$(f\circ f)'(2)=256(1+2\ln2)\cdot4(1+\ln2)=1024(1+\ln2)(1+2\ln2).$$
>
> **Tuzak:** $f'(x)=x\cdot x^{x-1}$ gibi kuvvet kuralını uygulamak. Bileşkede $f'(f(2))$ yerine $f'(2)^2$ yazmak ya da $f(2)$'yi hesaplamadan ilerlemek.
>
> **Cevap:** $f'(2)=4(1+\ln2)$, $f'(4)=256(1+2\ln2)$, $(f\circ f)'(2)=1024(1+\ln2)(1+2\ln2)$.

---

### S59. Tablodan kapalı türev ve teğet doğrusu
_Konu: Kapalı türev, zincir kuralı (tablolu soyut $q$), teğet doğrusu · Zorluk: Orta_  
Yabancı · Çıkmış vize · [Michigan Üniversitesi · Math 115, 2022 Bahar Midterm 2 (22 Mart 2022), Soru 2](https://dhsp.math.lsa.umich.edu/exams/115/w22s2.pdf#page=3)

$q$ türevlenebilir ve tersi alınabilir bir fonksiyondur; değerleri aşağıdaki tabloda verilmiştir.

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|---|
| $q(x)$ | $14$ | $10$ | $3$ | $2$ | $-5$ | $-6$ | $-15$ |
| $q'(x)$ | $-10$ | $-12$ | $-4$ | $0$ | $-2$ | $-5$ | $-6$ |

$C$ eğrisi $xy^{2}+\sin\big(2\pi q(x)\big)=6e^{\,y-4}+10$ denklemiyle kapalı olarak tanımlıdır.

(a) $(-2,1),\ (1,4),\ (0,4),\ (0,10)$ noktalarından tam olarak biri $C$ üzerindedir. Hangisi?

(b) Bu noktada $C$'ye teğet doğrunun denklemini bulunuz.

> [!example]- Çözüm (önce kendin dene)
> **(a)** Noktaları denkleme yerleştirelim; $\sin(2\pi\cdot\text{tam sayı})=0$ olduğundan tablo değerleri hesabı kolaylaştırır.
> 1. $(1,4)$: $q(1)=-5$, $\sin(-10\pi)=0$. Sol: $1\cdot16+0=16$. Sağ: $6e^{0}+10=16$ ✓.
> 2. Diğerleri: $(-2,1)$: sol $=-2+\sin(20\pi)=-2$, sağ $=6e^{-3}+10>10$ ✗. $(0,4)$: sol $=0$, sağ $=16$ ✗. $(0,10)$: sol $=\sin(4\pi)=0$, sağ $=6e^{6}+10$ ✗. Doğru nokta $(1,4)$.
>
> **(b)** İki tarafı $x$'e göre türetelim ($y=y(x)$):
> $$y^{2}+2xy\,y'+2\pi\cos\big(2\pi q(x)\big)\,q'(x)=6e^{y-4}y'.$$
> 1. $y'$'yi çekelim:
> $$y'=\frac{-y^{2}-2\pi\cos(2\pi q(x))\,q'(x)}{2xy-6e^{y-4}}.$$
> 2. $(1,4)$'te: $\cos(2\pi q(1))=\cos(-10\pi)=1$, $q'(1)=-2$:
> $$y'=\frac{-16-2\pi\cdot1\cdot(-2)}{8-6}=\frac{-16+4\pi}{2}=2\pi-8.$$
> 3. Teğet: $y=4+(2\pi-8)(x-1)$.
>
> **Tuzak:** $\frac{d}{dx}\sin(2\pi q(x))$'te iç türev $q'(x)$'i ($2\pi$ ile birlikte) unutmak; $\cos(-10\pi)=1$ olduğunu fark etmeyip hesapta kalmak. Nokta seçimi yanlışsa tüm çözüm gider; önce noktayı denkleme yerleştirin.
>
> **Cevap:** (a) $(1,4)$. (b) $y=4+(2\pi-8)(x-1)$.

---

## Kaynak listesi

- [UC Berkeley · Math 32, Bahar 2019 Midterm 1 (versiyon B)](https://math.berkeley.edu/~jhicks/classes/spring19math32/coursefiles/midterm1b.pdf)
- [UC Berkeley · Math 32 (Precalculus), Güz 2016 Pratik 1. ara sınav](https://math.berkeley.edu/~appelton/math32/practice_midterm1.pdf)
- [Purdue Üniv. · MA 425/525, 1. ara sınav hazırlık soruları](https://www.math.purdue.edu/~kdatchev/425%7C525/mid1prac.pdf)
- [UC San Diego · Math 120A, Kış 2020 1. ara sınav pratik soruları](https://mathweb.ucsd.edu/~jmckerna/Teaching/19-20/Winter/120A/practice1.pdf)
- [Univ. of Liverpool · MATH 191, Ocak 2007 sınavı](https://liverpool.ac.uk/~maryrees/homepagemath191/math191_jan07.pdf)
- [Univ. of Utah · Math 3210, Güz 2023 Midterm 1 (çözümlü)](https://www.math.utah.edu/~bragg/3210_F23_MT1_solutions.pdf)
- [Texas A&M · MATH 409, Güz 2021 Midterm 1 (eğitmenin Brown sitesinde barındırılıyor)](https://sites.brown.edu/drpeyam/files/2023/01/Midterm-1-1.pdf)
- [Rutgers Üniv. · Math 311H, Midterm 1](https://sites.math.rutgers.edu/~kh754/Math311H/Math311H_Midterm1.pdf)
- [Univ. of Oregon · Math 253, Kış 2019 Pratik Midterm 1 (çözümlü)](https://pages.uoregon.edu/belias/Classes/253-winter-2019/practice-midterm-1-solutions.pdf)
- [Charles Üniv. (Prag) · Mathematics 1, 2024/25 Örnek ara sınav](https://www.karlin.mff.cuni.cz/~minakov/data/docs/teaching/mathematics1_2024_2025/midtermsample.pdf)
- [Dartmouth College · Math 1, Güz 2015 Midterm 1](https://math.dartmouth.edu/~m1f15/Math1_Exam1.pdf)
- [McGill Üniv. · MATH 140 (Calculus I), Deneme ara sınavı](https://math.mcgill.ca/~shahabi/mock140.pdf)
- [Univ. of Colorado Boulder · APPM 1350, Yaz 2025 Exam 1 (çözümlü)](https://www.colorado.edu/amath/media/6095)
- ODTÜ Kuzey Kıbrıs Kampüsü · Math 119 Calculus with Analytic Geometry · 2007–2008 Güz · 1. Ara Sınav: https://users.metu.edu.tr/mat119/exams/119ncc07fallm1.pdf
- ODTÜ · Math 153 Calculus for Mathematics Students I · 2016 Bahar · Midterm 1: https://users.metu.edu.tr/home305/komer/wwwhome/153/spring2016/pdf/m153_mt1_s16.pdf
- Okan Üniversitesi · Mat 113 · 2016 Güz · 1. Arasınav (çözümlü): https://users.okan.edu.tr/sezgin.sezer/Fall2016/Mat113/exams/113t1f16.pdf
- UCLA · Math 31A Differential and Integral Calculus · Midterm 1 (çözümlü, dönem belirtilmemiş): https://www.math.ucla.edu/~mjandr/Math31A/midterm1.pdf
- Toronto Üniversitesi · MAT135H1F Calculus I (A) · 2015 Yaz · Term Test, 1 Haziran 2015 (çözümlü): https://danieltsoukup.github.io/academic/termtest_sols.pdf
- Toronto Üniversitesi · MAT186H1F Calculus I · 2019 Güz · Term Test 1, 15 Ekim 2019 (çözümlü): https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186oct19.pdf
- UC Berkeley · Math 1A (Prof. Paulin) · 2019 Güz · Midterm 1 (001): https://math.berkeley.edu/~apaulin/1AMidterm1%28001%29Fall2019sol.pdf
- Michigan Üniversitesi · Math 115 · 2022 Güz · Exam 1, 3 Ekim 2022: https://dhsp.math.lsa.umich.edu/exams/115/f22e1.pdf
- Cornell Üniversitesi · Math 1110 · 2012 Yaz Midterm (13 Temmuz 2012), 2015 Yaz dersinde pratik sınav olarak paylaşılmış: https://pi.math.cornell.edu/~kpueschel/1110Summer2015/tests/Practice2.pdf
- Stony Brook Üniversitesi · MAT141 · 2016 Güz · Midterm 2: https://www.math.stonybrook.edu/~rdhough/mat141-fall16/exams/midterm2.pdf
- [Stony Brook Üniversitesi · MAT141, 2016 Güz Midterm 2 çözümleri](https://www.math.stonybrook.edu/~rdhough/mat141-fall16/exams/midterm2_solutions.pdf)
- [Toronto Üniversitesi (Mississauga) · MAT137Y, 2019–2020 Term Test II](https://www.utm.utoronto.ca/rgasc/student-resource-hub/math-resources/mat137y-term-test-ii-fall-winter-2019-2020)
- [Alberta Üniversitesi · Math 117, 2014 Güz Midterm 3 çözümleri](https://www.math.ualberta.ca/~xinweiyu/117-118.14-15/20141121Midterm3_sol.pdf)
- [ODTÜ · Math 153, 2016 Bahar Midterm 2](https://users.metu.edu.tr/home305/komer/wwwhome/153/spring2016/pdf/m153_mt2_s16.pdf)
- [Washington Üniversitesi · Math 124, 2025 Güz Midterm I](https://sites.math.washington.edu/~m124/source/Exams/Midterm1/bekyel_mid1_au25.pdf)
- [UC Berkeley · Math 1A, 2008 Bahar Sample Midterm 2 (Wilkening)](https://math.berkeley.edu/~wilken/1A.S08/mid2sample1.pdf)
- [Michigan Üniversitesi · Math 115, 2022 Bahar Midterm 2 çözümleri](https://dhsp.math.lsa.umich.edu/exams/115/w22s2.pdf)
