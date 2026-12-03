---
ders: MAT1
modul: "[[MAT1-02 Reel sayı dizileri]]"
tags: [mat1, sorular]
---
# Reel sayı dizileri · Sorular ve örnekler

> Modül: [[MAT1-02 Reel sayı dizileri]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (10)
### S1. Köklü dizinin yakınsaklığını ε–N tanımıyla gösterme
_Sınava hazırlık seçkisi · 2–3. hafta · Reel diziler · 10_  
Türkiye · Ders örneği · [Ankara Üniversitesi · Diziler Örnek 3](https://acikders.ankara.edu.tr/pluginfile.php/65718/mod_resource/content/0/7.%20Hafta.pdf#page=1)

$a_n=\frac1{\sqrt{n+1}}$ dizisinin $0$’a yakınsadığını $\varepsilon$–$N$ tanımıyla kanıtla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Her $\varepsilon>0$ için, $n>N$ olduğunda $|a_n-0|<\varepsilon$ sağlayan bir $N$ seçmemiz gerekiyor. Uygun $N$’yi bulmak için eşitsizliği $n$ cinsinden çöz.
> 2. $$\frac1{\sqrt{n+1}}<\varepsilon\iff \sqrt{n+1}>\frac1\varepsilon\iff n>\frac1{\varepsilon^2}-1$$
> 3. Bütün nicelikler pozitif olduğundan kare alma eşitsizliğin yönünü korur. $N=\lceil 1/\varepsilon^2\rceil$ seçersek $n>N$ her zaman gereken son eşitsizliği sağlar.
> 4. Şimdi kanıtın yönünü kontrol et. Önce $\varepsilon$ verilir, sonra ona bağlı bir $N$ seçilir. Bundan sonraki her $n$ için uzaklık $\varepsilon$’dan küçüktür.
> 
> **Cevap:** $\displaystyle\lim_{n\to\infty}a_n=0$.

---

### S2. Rasyonel dizinin monotonluğu, sınırlılığı ve yakınsaklığı
_Sınava hazırlık seçkisi · 2–3. hafta · Reel diziler · 11_  
Türkiye · Ders örneği · [Ankara Üniversitesi · Diziler Örnek 10](https://acikders.ankara.edu.tr/pluginfile.php/65718/mod_resource/content/0/7.%20Hafta.pdf#page=3)

$a_n=\frac{3n-2}{n+1}$ dizisinin monotonluğunu ve sınırlılığını incele. Yakınsaklığını belirle.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Payı, paydanın katı ve bir kalan şeklinde yazmak dizinin davranışını görünür kılar.
> 2. $$a_n=3-\frac5{n+1}$$
> 3. $n$ artınca çıkarılan pozitif kesir küçülür. İşareti cebirle de doğrulayabiliriz.
> 4. $$a_{n+1}-a_n=\frac5{n+1}-\frac5{n+2}=\frac5{(n+1)(n+2)}>0$$
> 5. En küçük terim $a_1=1/2$’dir. Tüm terimler $3$’ten küçüktür. Monoton ve sınırlı dizi yakınsaktır. Kalan kesir sıfıra gittiği için limit $3$’tür.
> 
> **Cevap:** Dizi artandır, $\frac12\le a_n<3$ ve $a_n\to3$.

---

### S3. Özyinelemeli bir dizinin limitini kanıtlama
_Sınava hazırlık seçkisi · 2–3. hafta · Reel diziler · 12_  
Türkiye · Alıştırma · [TÜBA Açık Ders · Ali Nesin, Analiz I 7.21](https://acikders.tuba.gov.tr/pluginfile.php/4193/mod_resource/content/2/hafta_6.pdf)

$a_1=3$ ve $a_{n+1}=\frac{3(1+a_n)}{3+a_n}$ için $a_n\to\sqrt3$ olduğunu göster.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Limit denklemi yazabilmek için önce yakınsaklığı kur. $a_1=3>\sqrt3$. $a_n>\sqrt3$ varsayımında
> 2. $$a_{n+1}-\sqrt3=\frac{(3-\sqrt3)(a_n-\sqrt3)}{3+a_n}>0$$
> 3. olur. Böylece tüm terimler $\sqrt3$’ün üzerinde kalır. Ayrıca
> 4. $$a_{n+1}-a_n=\frac{3-a_n^2}{3+a_n}<0$$
> 5. olduğundan dizi azalır. Alttan sınırlı ve azalan bir reel dizi bir $L$ limitine yakınsar. $L\ge\sqrt3$ olduğundan limitte payda sıfır olmaz.
> 6. $$L=\frac{3(1+L)}{3+L}\iff L^2=3$$
> 7. Alt sınır negatif kökü eler.
> 
> **Cevap:** $\displaystyle\lim_{n\to\infty}a_n=\sqrt3$.

---

### S4. Köklü payda içeren dizinin limiti
_Sınava hazırlık seçkisi · 2–3. hafta · Reel diziler · 13_  
Yurt dışı · Alıştırma · EN · [Rutgers · MATH152, Worksheet 13 Learning Problems 1](https://sites.math.rutgers.edu/~mpc163/Courses/SM20/Math152/Worksheets_HTML/Math152_Sequences_Worksheet.html)

$\frac{n^2-5n}{\sqrt{3n^4+4n+2}}$ dizisinin limitini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Payda kök içinde $n^4$ mertebesinde görünür, fakat kök alındığında baskın büyüklük $n^2$’dir. Pay ve paydayı $n^2$’ye böl.
> 2. $$\frac{n^2-5n}{\sqrt{3n^4+4n+2}}=\frac{1-5/n}{\sqrt{3+4/n^3+2/n^4}}$$
> 3. Kökte $\sqrt{n^4}=n^2$ kullandık. Negatif üs içeren terimler sıfıra gider. Kök içi $3$’e yaklaştığından paydanın limiti sıfırdan farklıdır ve bölümün limit kuralı uygulanabilir.
> 
> **Cevap:** $\frac1{\sqrt3}$.

---

### S5. Faktöriyel içeren dizinin ilk beş terimi
_Sınava hazırlık seçkisi · 2–3. hafta · Reel diziler · 14_  
Yurt dışı · Alıştırma · EN · [Rutgers · MATH152, Worksheet 13 Learning Problems 3](https://sites.math.rutgers.edu/~mpc163/Courses/SM20/Math152/Worksheets_HTML/Math152_Sequences_Worksheet.html)

$a_n=\frac{n^2}{n!}$ dizisinin $n=1$’den başlayan ilk beş terimini yaz.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $n!=1\cdot2\cdots n$ olduğundan her adımda paya $n^2$, paydaya o indise ait faktöriyel yazılır.
> 2. $$a_1=\frac11=1,\qquad a_2=\frac42=2,\qquad a_3=\frac96=\frac32$$
> 3. Sonraki faktöriyeller $4!=4\cdot6=24$ ve $5!=5\cdot24=120$ olur.
> 4. $$a_4=\frac{16}{24}=\frac23,\qquad a_5=\frac{25}{120}=\frac5{24}$$
> 5. Sorudaki başlangıç indisi $1$ olduğu için bu beş terim $a_1$ ile $a_5$ arasındadır.
> 
> **Cevap:** $1,\ 2,\ \frac32,\ \frac23,\ \frac5{24}$.

---

### S6. Sinüslü dizinin limitini sıkıştırmayla bulma
_Sınava hazırlık seçkisi · 2–3. hafta · Reel diziler · 15_  
Yurt dışı · Alıştırma · EN · [Rutgers · MATH152, Worksheet 13 Learning Problems 4](https://sites.math.rutgers.edu/~mpc163/Courses/SM20/Math152/Worksheets_HTML/Math152_Sequences_Worksheet.html)

$\frac{3n^2+5n-\sin n}{4n^2+1}$ dizisinin limitini sıkıştırma kullanarak hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Sinüsün değeri salınsa da büyüklüğü $1$ ile sınırlıdır. Önce pay ve paydayı $n^2$’ye böl.
> 2. $$\frac{3+5/n-\sin n/n^2}{4+1/n^2}$$
> 3. Salınımlı terimi iki sıfıra yaklaşan dizi arasına al.
> 4. $$-\frac1{n^2}\le\frac{\sin n}{n^2}\le\frac1{n^2}$$
> 5. Sıkıştırma Teoremi ile $\sin n/n^2\to0$. Böylece pay $3$’e ve payda $4$’e yaklaşır. Sinüsün tek başına limitini bilmemiz gerekmez.
> 
> **Cevap:** $\frac34$.

---

### S7. Özyinelemeli dizide monotonluk, sınırlılık ve limit
_Sınava hazırlık seçkisi · 2–3. hafta · Reel diziler · 16_  
Yurt dışı · Alıştırma · EN · [IIT Kanpur · MTH101, Practice Problems 2 7(a)](https://home.iitk.ac.in/~psraj/mth101/practice-problems/pp2.pdf)

$x_1=2$ ve $x_{n+1}=2-\frac1{x_n}$ dizisinin sınırlı ve monoton olduğunu gösterip limitini bul.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Alt sınır olarak $1$’i dene. $x_1>1$ ve $x_n>1$ ise $1/x_n<1$, dolayısıyla $x_{n+1}>1$. Bu tümevarım aynı zamanda tüm paydaların tanımlı olduğunu gösterir.
> 2. $$x_{n+1}-x_n=2-\frac1{x_n}-x_n=-\frac{(x_n-1)^2}{x_n}<0$$
> 3. Bu yüzden dizi azalır ve $1<x_n\le2$ olur. Yakınsaklık sağlandıktan sonra özyineleme bağıntısında limite geçebiliriz. $L\ge1$ olduğundan $1/L$ tanımlıdır.
> 4. $$L=2-\frac1L\iff (L-1)^2=0$$
> 5. İstersen sonucu doğrudan da kontrol edebilirsin. Bağıntı $x_{n+1}-1=(x_n-1)/x_n$ verir, dolayısıyla $1/(x_{n+1}-1)=1+1/(x_n-1)$. Buradan $x_n=1+1/n$ çıkar.
> 
> **Cevap:** Dizi azalan ve sınırlıdır, limiti $1$’dir.

---

### S8. Rasyonel dizide monotonluk ve sınırlılık
_Sınava hazırlık seçkisi · 2–3. hafta · Reel diziler · 17_  
Yurt dışı · Alıştırma · EN · [Lamar · More on Sequences 5](https://tutorial.math.lamar.edu/problems/calcii/moresequences.aspx)

$a_n=\frac{4-n}{2n+3}$, $n\ge1$ dizisinin monotonluğunu ve alt-üst sınırlarını incele.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Payı paydaya göre ayırmak işaret ve limit incelemesini kolaylaştırır.
> 2. $$a_n=-\frac12+\frac{11}{2(2n+3)}$$
> 3. İkinci terim pozitiftir ve $n$ arttıkça paydası büyüdüğü için kesin olarak azalır. Dolayısıyla bütün terimler $-\frac12$’nin üzerindedir ve en büyük terim ilk terimdir.
> 4. $$a_1=\frac35,\qquad a_n\longrightarrow-\frac12$$
> 5. Dizi $-\frac12$ değerine istediğimiz kadar yaklaşabildiğinden daha büyük bir sayı bütün terimlere alt sınır olamaz. Alt sınırların en büyüğü $-\frac12$’dir ve bu değer hiçbir terimde alınmaz.
> 
> **Cevap:** Azalan dizi. $-\frac12<a_n\le\frac35$.

---

### S9. Üstel toplamın n’inci kökünde Sıkıştırma Teoremi
_Sınava hazırlık seçkisi · 2–3. hafta · Reel diziler · 70_  
Yurt dışı · Alıştırma · EN · [IIT Kanpur · MTH101, Practice Problems 2 1(b)](https://home.iitk.ac.in/~psraj/mth101/practice-problems/pp2.pdf)

$0<a<b$ olmak üzere $x_n=(a^n+b^n)^{1/n}$ dizisinin limitini Sıkıştırma Teoremiyle hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $0<a<b$ koşulu her $n\ge 1$ için $0<a^n<b^n$ verir. Bu eşitsizliğe $b^n$ ekleyerek $a^n+b^n$ toplamını büyük taban $b^n$ cinsinden iki yandan sınırla.
> 2. $$b^n<a^n+b^n<b^n+b^n=2b^n$$
> 3. Pozitif reel sayılarda $n$’inci kök alma artan bir işlem olduğundan eşitsizliklerin yönü korunur.
> 4. $$b<(a^n+b^n)^{1/n}<2^{1/n}\,b$$
> 5. Üst sınırdaki $2^{1/n}$ için $2^{1/n}=1+t_n$ ($t_n>0$) yazarsak Bernoulli eşitsizliğiyle $2=(1+t_n)^n\ge 1+nt_n$, yani $0<t_n\le\frac{1}{n}$ elde edilir; buradan $2^{1/n}\to 1$ ve $2^{1/n}b\to b$ olur.
> 6. Alt sınır sabit $b$, üst sınır ise $b$’ye yakınsadığından Sıkıştırma Teoremi $x_n\to b$ sonucunu verir.
> 
> **Cevap:** $\displaystyle\lim_{n\to\infty}(a^n+b^n)^{1/n}=b$.

---

### S10. Euler biçimine dönüştürerek (1 − 2/n)ⁿ dizisinin limiti
_Sınava hazırlık seçkisi · 2–3. hafta · Reel diziler · 71_  
Yurt dışı · Alıştırma · EN · [OpenStax · Calculus Vol. 2, §5.1 Exercise 49](https://openstax.org/books/calculus-volume-2/pages/5-1-sequences)

L’Hôpital kuralı kullanmadan $a_n=\left(1-\frac{2}{n}\right)^n$ dizisinin limitini temel Euler dönüşümüyle hesapla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $n\ge 3$ için taban $1-\frac{2}{n}=\frac{n-2}{n}$ pozitiftir. İşareti artıya çevirmek için kesri ters çevirip $\left(1+\frac{1}{u}\right)^u$ kalıbına yaklaştır.
> 2. $$a_n=\left(\frac{n-2}{n}\right)^n=\frac{1}{\left(\frac{n}{n-2}\right)^n}=\frac{1}{\left(1+\frac{2}{n-2}\right)^n}$$
> 3. Şimdi $u_n=\frac{n-2}{2}$ tanımla; böylece $n=2u_n+2$ ve $n\to\infty$ iken $u_n\to+\infty$ olur. Paydadaki kuvveti $u_n$ cinsinden ayır.
> 4. $$a_n=\frac{1}{\left(1+\frac{1}{u_n}\right)^{2u_n+2}}=\frac{1}{\left[\left(1+\frac{1}{u_n}\right)^{u_n}\right]^2\left(1+\frac{1}{u_n}\right)^2}$$
> 5. $k_n=\lfloor u_n\rfloor$ tam sayısıyla $\left(1+\frac{1}{k_n+1}\right)^{k_n}\le\left(1+\frac{1}{u_n}\right)^{u_n}\le\left(1+\frac{1}{k_n}\right)^{k_n+1}$ sıkıştırmasından $\left(1+\frac{1}{u_n}\right)^{u_n}\to e$ ve $\left(1+\frac{1}{u_n}\right)^2\to 1$ bulunur.
> 6. Bölümün limit kuralıyla $a_n\to\frac{1}{e^2\cdot 1}=e^{-2}$ elde edilir.
> 
> **Cevap:** $e^{-2}=\dfrac{1}{e^2}$.

## 🧩 Çözümlü örnekler (6)
### Ö1. Rasyonel dizinin limiti
aₙ=(3n²−n)/(2n²+5) dizisinin limitini bul.

> [!example]- Çözüm
> 1. Pay ve paydayı n² ile böl: aₙ=(3−1/n)/(2+5/n²).
> 2. n→∞ iken 1/n ve 5/n² sıfıra yaklaşır.
> 3. Payda limiti 2 sıfır olmadığı için bölümün limit kuralı uygulanabilir.
> 
> **Sonuç:** aₙ → 3/2

### Ö2. Özyineleme için kanıt sırası
a₁=0, aₙ₊₁=(aₙ+4)/2 dizisinin yakınsaklığını ve limitini göster.

> [!example]- Çözüm
> 1. 0≤a₁<4. 0≤aₙ<4 ise 2≤(aₙ+4)/2<4; dolayısıyla 0≤aₙ<4 tüm n için korunur.
> 2. aₙ₊₁−aₙ=(4−aₙ)/2>0; dizi artandır.
> 3. Artan ve üstten 4 ile sınırlı olduğundan sonlu limiti L vardır.
> 4. Sürekli doğrusal ifadede limite geç: L=(L+4)/2; 2L=L+4.
> 
> **Sonuç:** L=4

### Ö3. Dizide sıkıştırma ve köklü eşlenik
aₙ = √(n²+6n) − n ve bₙ = (−1)ⁿ / n² dizilerinin limitlerini bul.
$$
a_n=\frac{6}{\sqrt{1+6/n}+1}\to 3,\qquad -\frac{1}{n^2}\le\frac{(-1)^n}{n^2}\le\frac{1}{n^2}\ \Longrightarrow\ b_n\to 0
$$

> [!example]- Çözüm
> 1. aₙ için ∞ − ∞ belirsizliğini eşlenik √(n²+6n)+n ile çarpıp bölerek 6n / (√(n²+6n)+n) kesrine çevir.
> 2. n > 0 olduğundan pay ve paydayı n ile böl: 6 / (√(1+6/n) + 1) → 6/(1+1) = 3.
> 3. bₙ için −1 ≤ (−1)ⁿ ≤ 1 olduğundan her n ≥ 1 için −1/n² ≤ (−1)ⁿ/n² ≤ 1/n² eşitsizliğini kur.
> 4. Alt ve üst sınır ±1/n² → 0 olduğundan Sıkıştırma Teoremi ile bₙ → 0 bulunur.
> 
> **Sonuç:** aₙ → 3, bₙ → 0

### Ö4. Euler sayısı e ve n^(1/n) limitleri
aₙ = ((n+3)/n)ⁿ ve bₙ = (5n²)^(1/n) dizilerinin limitlerini hesapla.
$$
\lim_{n\to\infty}\left(1+\frac3n\right)^n=e^3,\qquad \lim_{n\to\infty}(5n^2)^{1/n}=\lim_{n\to\infty}5^{1/n}\cdot\bigl(n^{1/n}\bigr)^2=1\cdot 1^2=1
$$

> [!example]- Çözüm
> 1. aₙ = (1 + 3/n)ⁿ biçiminde yazılır; bu doğrudan (1 + a/n)ⁿ → eᵃ temel Euler kalıbında a = 3 durumudur.
> 2. Dolayısıyla n → ∞ iken aₙ → e³ elde edilir.
> 3. bₙ = 5^(1/n) · (n^(1/n))² biçiminde çarpıma ayrılır.
> 4. c = 5 > 0 için 5^(1/n) → 1 ve n^(1/n) → 1 olduğundan limit kurallarıyla bₙ → 1 · 1² = 1 bulunur.
> 
> **Sonuç:** aₙ → e³, bₙ → 1

### Ö5. (aⁿ + bⁿ)^(1/n) dizisinde Sıkıştırma Teoremi · _orta_
aₙ = (2ⁿ + 7ⁿ)^(1/n) dizisinin n → ∞ limitini Sıkıştırma Teoremi ile kanıtlayarak hesapla.
$$
7<(2^n+7^n)^{1/n}<2^{1/n}\cdot 7\quad(n\ge 1),\qquad \lim_{n\to\infty}2^{1/n}\cdot 7=7\ \Longrightarrow\ \lim_{n\to\infty}a_n=7
$$

> [!example]- Çözüm
> 1. Baskın taban 7 olduğundan her n ≥ 1 için 7ⁿ < 2ⁿ + 7ⁿ < 7ⁿ + 7ⁿ = 2·7ⁿ çift eşitsizliğini kur.
> 2. Pozitif sayılarda n. kök fonksiyonu kesin artan olduğundan her terimin 1/n kuvvetini al: 7 < (2ⁿ + 7ⁿ)^(1/n) < 2^(1/n)·7.
> 3. c = 2 > 0 için temel kök limiti 2^(1/n) → 1 olduğundan üst sınır dizisi 2^(1/n)·7 → 1·7 = 7 olur.
> 4. Alt sınır sabit 7 ve üst sınır 7’ye yakınsadığından Sıkıştırma Teoremi ile lim[n→∞] aₙ = 7 elde edilir.
> 
> **Sonuç:** aₙ → 7

### Ö6. Köklü özyinelemeli dizide monotonluk, sınırlılık ve limit · _zor_
a₁ = √2 ve aₙ₊₁ = √(2 + aₙ) (n ≥ 1) dizisinin yakınsak olduğunu kanıtla ve limitini bul.
$$
a_{n+1}^2-a_n^2=(2-a_n)(a_n+1)>0\ (0<a_n<2),\qquad L=\sqrt{2+L}\ \Longrightarrow\ L^2-L-2=0\ \Longrightarrow\ L=2
$$

> [!example]- Çözüm
> 1. Üst sınır (tümevarım): 0 < a₁ = √2 < 2’dir. 0 < aₙ < 2 varsayılırsa 2 < 2 + aₙ < 4 ⇒ √2 < √(2 + aₙ) < 2 olur; dolayısıyla tüm n ≥ 1 için 0 < aₙ < 2 korunur.
> 2. Artanlık: aₙ₊₁² − aₙ² = 2 + aₙ − aₙ² = (2 − aₙ)(aₙ + 1) yazılır. 0 < aₙ < 2 iken iki çarpan da pozitif olduğundan aₙ₊₁² > aₙ² ve pozitiflikten aₙ₊₁ > aₙ elde edilir.
> 3. Yakınsaklık: Dizi kesin artan ve üstten 2 ile sınırlı olduğundan Monoton Yakınsaklık Teoremi gereği sonlu bir L ∈ [√2, 2] limitine yakınsar.
> 4. Limit denklemi: Karekök fonksiyonunun sürekliliğiyle L = √(2 + L) ⇒ L² − L − 2 = (L − 2)(L + 1) = 0 çözülür; L ≥ √2 > 0 olduğundan L = −1 elenir ve L = 2 bulunur.
> 
> **Sonuç:** Dizi yakınsaktır ve L = 2

## 📝 Test soruları (11)
### T1. aₙ=(−1)ⁿ için doğru ifade hangisidir? · _kolay_
A) Artan ve yakınsak  
B) Sınırsız  
C) Sınırlı fakat yakınsak değil  
D) Limiti 0

> [!success]- Cevap
> **C) Sınırlı fakat yakınsak değil** — Terimler −1 ve 1 arasındadır fakat çift ve tek alt diziler farklı değerlere yaklaşır.

### T2. (5n+2)/(2n−1) dizisinin limiti nedir? · _kolay_
A) 0  
B) 5/2  
C) 2/5  
D) +∞

> [!success]- Cevap
> **B) 5/2** — Pay ve paydayı n ile böl: (5+2/n)/(2−1/n)→5/2.

### T3. Hangi koşullar sonlu yakınsaklığı garanti eder? · _orta_
A) Artan olması  
B) Pozitif olması  
C) Sınırlı olması  
D) Azalmayan ve üstten sınırlı olması

> [!success]- Cevap
> **D) Azalmayan ve üstten sınırlı olması** — Monoton yakınsaklık teoremi iki koşulu birlikte ister. Sınırlı ama salınan veya artan ama sınırsız diziler karşı örnektir.

### T4. aₙ = sin(n²) / √n dizisinin n → ∞ limiti kaçtır? · _orta_
A) Yoktur  
B) 1  
C) 0  
D) +∞

> [!success]- Cevap
> **C) 0** — |sin(n²)/√n| ≤ 1/√n ve 1/√n → 0 olduğundan Sıkıştırma Teoremiyle limit 0 olur.

### T5. lim[n→∞] (1 − 3/n)ⁿ aşağıdakilerden hangisidir? · _zor_
A) 1  
B) 0  
C) e³  
D) e⁻³

> [!success]- Cevap
> **D) e⁻³** — (1 + a/n)ⁿ → eᵃ temel dizi limitinde a = −3 alınır; sonuç e⁻³ olur.

### T6. aₙ = (4n³ − n) / (2n³ + 7n² + 1) dizisinin n → ∞ limiti kaçtır? · _kolay_
A) 0  
B) 2  
C) 4  
D) +∞

> [!success]- Cevap
> **B) 2** — Pay ve paydanın dereceleri eşittir (n³). En yüksek kuvvet olan n³ ile bölündüğünde (4 − 1/n²)/(2 + 7/n + 1/n³) → 4/2 = 2 elde edilir.

### T7. r ∈ ℝ için aₙ = rⁿ geometrik dizisi hangi r değerleri için sonlu bir reel limite yakınsar? · _kolay_
A) Yalnız (−1, 1)  
B) [−1, 1]  
C) [0, 1)  
D) (−1, 1]

> [!success]- Cevap
> **D) (−1, 1]** — |r| < 1 için rⁿ → 0 ve r = 1 için rⁿ = 1 → 1 olduğundan dizi (−1, 1] aralığında yakınsaktır. r = −1 salınır, |r| > 1 ise sınırsız büyür.

### T8. lim[n→∞] ((n + 2) / n)^(3n) limiti aşağıdakilerden hangisidir? · _orta_
A) e⁶  
B) e⁵  
C) e²  
D) 1

> [!success]- Cevap
> **A) e⁶** — İfade [(1 + 2/n)ⁿ]³ biçiminde yazılır. Temel Euler limitiyle (1 + 2/n)ⁿ → e² olduğundan sonuç (e²)³ = e⁶ olur.

### T9. aₙ = √(n² + 5n) − √(n² − 3n) dizisinin n → ∞ limiti kaçtır? · _orta_
A) 0  
B) 8  
C) 4  
D) 1

> [!success]- Cevap
> **C) 4** — Eşlenik √(n² + 5n) + √(n² − 3n) ile genişletilince pay (n² + 5n) − (n² − 3n) = 8n olur. Pay ve payda n > 0 ile bölündüğünde 8 / [√(1 + 5/n) + √(1 − 3/n)] → 8/(1 + 1) = 4 bulunur.

### T10. aₙ = (3ⁿ + 5ⁿ)^(1/n) dizisinin n → ∞ limiti kaçtır? · _zor_
A) 1  
B) 8  
C) 5  
D) 3

> [!success]- Cevap
> **C) 5** — Her n ≥ 1 için 5ⁿ < 3ⁿ + 5ⁿ < 2·5ⁿ olduğundan n. kök alınınca 5 < aₙ < 2^(1/n)·5 eşitsizliği elde edilir. 2^(1/n) → 1 olduğundan Sıkıştırma Teoremi ile aₙ → 5 bulunur.

### T11. a₁ = 2 ve aₙ₊₁ = 2aₙ − 1 özyinelemeli dizisinde L = 2L − 1 denkleminden L = 1 bulunması neden geçerli bir limit kanıtı değildir? · _zor_
A) Dizi sınırsız büyüyüp +∞’a ıraksadığı için L ∈ ℝ sonlu limiti hiç yoktur  
B) Denklem hatalı çözülmüştür; doğru kök L = 2’dir  
C) Dizi salındığı için çift ve tek alt diziler 1 ve 2’ye gider  
D) Özyinelemeli dizilerde L = F(L) denklemi hiçbir zaman kullanılamaz

> [!success]- Cevap
> **A) Dizi sınırsız büyüyüp +∞’a ıraksadığı için L ∈ ℝ sonlu limiti hiç yoktur** — Terimler a₁ = 2, a₂ = 3, a₃ = 5, a₄ = 9, genel olarak aₙ = 2ⁿ⁻¹ + 1 biçiminde sınırsız büyür (+∞). Sonlu limitin varlığı kanıtlanmadan aₙ ve aₙ₊₁ yerine L yazmak var olmayan bir aday üretir.
