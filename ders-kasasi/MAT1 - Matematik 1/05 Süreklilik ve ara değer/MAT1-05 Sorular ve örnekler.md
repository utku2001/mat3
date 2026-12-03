---
ders: MAT1
modul: "[[MAT1-05 Süreklilik ve ara değer]]"
tags: [mat1, sorular]
---
# Süreklilik ve ara değer · Sorular ve örnekler

> Modül: [[MAT1-05 Süreklilik ve ara değer]]. Çözümler katlanmış durumda; önce Utku dener, AI ipucu verir.
> Birlikte çözülen sorular [[Çözülen Sorular]] dosyasına kaydedilir.

## 🎯 Sınav tipi sorular (8)
### S1. Parçalı fonksiyonun grafiğini çizip sürekliliği inceleme
_Sınava hazırlık seçkisi · 6. hafta · Süreklilik ve türevlenebilirlik · 34_  
Türkiye · Çıkmış sınav · [TOBB ETÜ · MAT103, 2016 Güz ara sınavı 3(b)](https://matservis.etu.edu.tr/mat103/calismasorular/eskisinavlar/1617guz/1617guz-arasinav.pdf)

Aşağıdaki fonksiyonun grafiğini çiz ve $x=1$’deki sürekliliğini incele.

$$f(x)=\begin{cases}x-1,&x<1,\\x^2+1,&x\ge1.\end{cases}$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Önce her formülü yalnız kendi aralığında çiz. $x<1$ tarafı, $(0,-1)$ noktasından geçen eğimi $1$ olan doğrudur. $(1,0)$ bu parçaya ait olmadığı için açık nokta koy.
> 2. $x\ge1$ tarafı, $y=x^2+1$ parabolünün sağdaki parçasıdır. $x=1$ bu parçaya dahil olduğundan $(1,2)$ dolu noktadır. Örneğin $(2,5)$ de bu parçanın üzerindedir.
> 3. $$\lim_{x\to1^-}f(x)=0,\qquad \lim_{x\to1^+}f(x)=2,\qquad f(1)=2$$
> 4. Sol ve sağ limit eşit olmadığından iki taraflı limit yoktur. Noktanın değeri sağ limite eşit olsa bile bu durum iki taraflı süreklilik için yeterli değildir.
> 
> **Cevap:** $x=1$’de sıçrama süreksizliği vardır.

---

### S2. Parçalı fonksiyonu sürekli yapan iki parametre ve grafik
_Sınava hazırlık seçkisi · 6. hafta · Süreklilik ve türevlenebilirlik · 35_  
Türkiye · Çıkmış vize · [TOBB ETÜ · MAT101, 2013–14 Güz 1. vize 6(a)](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1.pdf#page=4)

Aşağıdaki fonksiyonu sürekli yapan $a,b$ değerlerini bul ve o durumdaki grafiği çiz.

$$f(x)=\begin{cases}x+1,&x<1,\\\frac1x+a,&1\le x<3,\\\sqrt{x-3}+b,&x\ge3.\end{cases}$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Üç formül de kendi aralığının içinde süreklidir. Eşleşmeyi kontrol edeceğimiz noktalar $1$ ve $3$’tür. $x=1$’de sol parça $2$’ye yaklaşır. Orta parça hem sağ limiti hem de fonksiyon değerini $1+a$ olarak verir.
> 2. $$2=1+a\implies a=1$$
> 3. $x=3$’te orta parçanın sol limiti $1/3+1=4/3$’tür. Son parçanın başlangıç değeri ve sağ limiti $b$’dir.
> 4. $$\frac13+1=b\implies b=\frac43$$
> 5. Grafikte doğrusal parça $(1,2)$’ye kadar yükselir. Orta parça $(1,2)$’den $(3,4/3)$’e doğru azalır. Karekök parçası $(3,4/3)$’ten başlayarak yükselir. İki birleşim noktası grafikte doludur ve komşu parçaların uçları aynı yüksekliğe gelir.
> 
> **Cevap:** $a=1,\quad b=\frac43$.

---

### S3. Ara Değer Teoremi ve artanlıkla kökün varlığı ve tekliği
_Sınava hazırlık seçkisi · 6. hafta · Süreklilik ve türevlenebilirlik · 36_  
Türkiye · Çıkmış vize · EN · [ODTÜ · MATH119, 2005–06 Güz 1. vize 4(a–b)](https://users.metu.edu.tr/muhid/Calculus-First%20Term/Math%20119%202005-2006%20Fall%20MidTerm1.pdf)

$x^5+15x+1=0$ denkleminin tek bir reel çözümü olduğunu kanıtla.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. $f(x)=x^5+15x+1$ bir polinom olduğundan $\mathbb R$ üzerinde süreklidir. Bir kök yakalamak için zıt işaretli iki değer ara.
> 2. $$f(-1)=-1-15+1=-15<0,\qquad f(0)=1>0$$
> 3. Ara Değer Teoremi, sürekli fonksiyonun $-15$ ile $1$ arasındaki $0$ değerini $(-1,0)$ içinde almasını sağlar. Bu adım en az bir kök olduğunu kanıtlar.
> 4. $$f'(x)=5x^4+15\ge15>0$$
> 5. Türev her yerde pozitif olduğundan $f$ tüm reel eksende kesin artandır. İki farklı $x$ aynı $0$ değerini veremez. Böylece en fazla bir kök olduğunu da göstermiş oluruz.
> 
> **Cevap:** Tek reel kök vardır ve $(-1,0)$ aralığındadır.

---

### S4. Parçalı fonksiyonu her noktada türevlenebilir yapan parametreler
_Sınava hazırlık seçkisi · 6. hafta · Süreklilik ve türevlenebilirlik · 37_  
Türkiye · Çıkmış vize · [TOBB ETÜ · MAT101, 2013–14 Güz 1. vize telafisi 4](https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1_telafi.pdf#page=4)

Aşağıdaki fonksiyonun her noktada türevlenebilmesi için $a,c$ değerlerini bul.

$$f(x)=\begin{cases}ax^3+x^2+c,&x<2,\\\sqrt{x-1},&x\ge2.\end{cases}$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Her formül kendi aralığının içinde türevlenebilir. Birleşim noktası $2$’de türevlenebilirlik önce süreklilik gerektirir. Sol limit $8a+4+c$, sağ parça ve nokta değeri $\sqrt{2-1}=1$’dir.
> 2. $$8a+4+c=1$$
> 3. Süreklilik sağlandıktan sonra her iki formülün $2$’ye uzatılmış hâlinin türevini karşılaştırabiliriz. Sol formülün türevi $3ax^2+2x$, sağın türevi $1/(2\sqrt{x-1})$’dir.
> 4. $$12a+4=\frac12\implies a=-\frac7{24}$$
> 5. Bunu süreklilik koşulunda kullanınca $c=1-4-8a=-2/3$ olur. Bu değerlerle iki parça aynı yükseklikte birleşir ve sol-sağ fark bölümlerinin limiti $1/2$’dir. Böylece iki koşul birlikte yeterlidir.
> 
> **Cevap:** $a=-\frac7{24},\quad c=-\frac23$.

---

### S5. Parçalı fonksiyonun ayrım noktasını süreklilikten belirleme
_Sınava hazırlık seçkisi · 6. hafta · Süreklilik ve türevlenebilirlik · 38_  
Yurt dışı · Çıkmış vize · EN · [Washington · MATH124, 2012 Güz 1. vize A 4](https://sites.math.washington.edu/~conroy/m124-general/exams/aut2012/mt01a-math124-aut2012.pdf#page=5)

Hangi $k$ değeri için aşağıdaki fonksiyon bütün reel sayılarda süreklidir?

$$g(x)=\begin{cases}3x-2,&x\le k,\\4-x,&x>k.\end{cases}$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Her iki parça doğrusaldır. Kendi aralıklarında süreklilikleri hazır olduğundan yalnız $x=k$ birleşimini incele.
> 2. $$\lim_{x\to k^-}g(x)=g(k)=3k-2,\qquad \lim_{x\to k^+}g(x)=4-k$$
> 3. Sol parçanın eşitliği içermesi $g(k)$’nin hangi formülle hesaplanacağını belirler. Süreklilik için sağ limitin de bu değere eşit olması gerekir.
> 4. $$3k-2=4-k\iff 4k=6$$
> 5. $k=3/2$ yazınca iki taraf da $5/2$ verir. Bu nedenle aralık boyunca başka bir koşul kalmaz.
> 
> **Cevap:** $k=\frac32$.

---

### S6. Ara Değer Teoremi ile kök varlığını gösterme
_Sınava hazırlık seçkisi · 6. hafta · Süreklilik ve türevlenebilirlik · 39_  
Yurt dışı · Örnek vize · EN · [UC Davis · Sample Midterm Exam 2 5(b)](https://math.ucdavis.edu/~calculus/exams/mt1/mt1.html)

$f(x)=x^2+2\tan x-2$ fonksiyonunun en az bir kökü olduğunu göster.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Ara Değer Teoremi için hem sürekliliğin hem işaret değişiminin olduğu bir aralık seç. $[0,\pi/4]$ uygundur, çünkü bu aralıkta $\cos x\ne0$ ve dolayısıyla $\tan x$ süreklidir.
> 2. $$f(0)=-2,\qquad f(\pi/4)=\left(\frac\pi4\right)^2+2\cdot1-2=\frac{\pi^2}{16}>0$$
> 3. $0$, uçlardaki fonksiyon değerlerinin tam arasındadır. Bu yüzden teorem $(0,\pi/4)$ içinde $f(c)=0$ olan bir $c$ bulunduğunu söyler.
> 4. Yalnız işaret değişimini göstermek yeterli olmazdı. Arada tanımsız bir nokta olup olmadığını da kontrol etmek gerekir.
> 
> **Cevap:** En az bir kök $\left(0,\frac\pi4\right)$ aralığındadır.

---

### S7. Sürekli olup belirli bir noktada türevlenmeyen örnek verme
_Sınava hazırlık seçkisi · 6. hafta · Süreklilik ve türevlenebilirlik · 40_  
Yurt dışı · Örnek vize · EN · [UC Davis · Sample Midterm Exam 2 7](https://math.ucdavis.edu/~calculus/exams/mt1/mt1.html)

$x=1$’de sürekli olan ve aynı noktada türevi bulunmayan bir fonksiyon örneği ver.

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Bir köşe oluşturmak için $f(x)=|x-1|$ seç. $x\to1$ iken mutlak değer $0$’a yaklaşır ve $f(1)=0$. Dolayısıyla süreklilik koşulu sağlanır.
> 2. Türev için $x=1+h$ yaz ve $h\ne0$ iken fark bölümüne bak.
> 3. $$\frac{f(1+h)-f(1)}h=\frac{|h|}h=\begin{cases}1,&h>0,\\-1,&h<0.\end{cases}$$
> 4. Sağdan eğim $1$, soldan eğim $-1$’dir. İki tek taraflı türev farklı olduğu için birleşimde türev yoktur. Grafik bir V oluşturur ve iki kol $(1,0)$ noktasında birbirine değdiği için süreklidir.
> 
> **Cevap:** $f(x)=|x-1|$ istenen örnektir.

---

### S8. Parçalı fonksiyonu birleşim noktasında sürekli ve türevlenebilir yapma
_Sınava hazırlık seçkisi · 6. hafta · Süreklilik ve türevlenebilirlik · 75_  
Yurt dışı · Ders örneği · EN · [OpenStax · Calculus Vol. 1, §3.2 Example 3.14](https://openstax.org/books/calculus-volume-1/pages/3-2-the-derivative-as-a-function)

Aşağıdaki parçalı fonksiyonun $x=-10$ noktasında hem sürekli hem de türevlenebilir olması için $b$ ve $c$ değerlerini bul.

$$f(x)=\begin{cases}\dfrac{1}{10}x^2+bx+c,&x<-10,\\-\dfrac{1}{4}x+\dfrac{5}{2},&x\ge -10.\end{cases}$$

> [!example]- Çözüm adımları (birlikte çözdükten sonra aç)
> 1. Bir noktada türevlenebilirlik için önce süreklilik sağlanmalıdır. $x=-10$ noktasındaki sağ limit ve fonksiyon değerini ikinci parçadan hesapla.
> 2. $$f(-10)=\lim_{x\to -10^+}f(x)=-\frac{1}{4}(-10)+\frac{5}{2}=\frac{5}{2}+\frac{5}{2}=5$$
> 3. Sol limiti ilk parçadan hesaplayıp sağ limite eşitle.
> 4. $$\lim_{x\to -10^-}f(x)=\frac{1}{10}(-10)^2+b(-10)+c=10-10b+c=5\implies c=10b-5$$
> 5. Süreklilik sağlandığında iki parçanın tek taraflı türevleri $x=-10$ noktasında eşit olmalıdır. $x<-10$ için $f'(x)=\frac{1}{5}x+b$ ve $x>-10$ için $f'(x)=-\frac{1}{4}$ olur.
> 6. $$\frac{1}{5}(-10)+b=-\frac{1}{4}\implies -2+b=-\frac{1}{4}\implies b=\frac{7}{4}$$
> 7. Bulunan $b=\frac{7}{4}$ değerini süreklilik denkleminde yerine koyarak $c$’yi bul ve kontrol et.
> 8. $$c=10\cdot\frac{7}{4}-5=\frac{35}{2}-\frac{10}{2}=\frac{25}{2}$$
> 
> **Cevap:** $b=\dfrac{7}{4}$ ve $c=\dfrac{25}{2}$.

## 🧩 Çözümlü örnekler (5)
### Ö1. Bir deliği kapat
f(x)=(x²−9)/(x−3), x≠3 ve f(3)=k olsun. Süreklilik için k nedir?

> [!example]- Çözüm
> 1. x²−9=(x−3)(x+3) olarak çarpanlara ayrılır.
> 2. x≠3 için f(x)=x+3 olduğundan iki taraflı limit 6’dır.
> 3. Süreklilik limitin nokta değerine eşitliğini ister: k=6.
> 4. Yeni atama özgün bölümün tanımını genişleten parçalı fonksiyona aittir.
> 
> **Sonuç:** k=6

### Ö2. Kök aralığı
x³−2x−2=0 denkleminin (1,2)’de bir kökü olduğunu göster.

> [!example]- Çözüm
> 1. f(x)=x³−2x−2 polinomdur; [1,2] üzerinde süreklidir.
> 2. f(1)=1−2−2=−3, f(2)=8−4−2=2.
> 3. 0, −3 ile 2 arasında kalır. Ara Değer Teoremi bir c∈(1,2) için f(c)=0 verir.
> 
> **Sonuç:** (1,2) aralığında en az bir kök vardır.

### Ö3. İki parametreli birleşme
x<0 için x²+ax+b, x≥0 için 3x+2 olan fonksiyon hangi a ve b ile 0’da türevlenebilir?

> [!example]- Çözüm
> 1. f(0)=2 ve sol limit b olduğundan süreklilik b=2 ister.
> 2. Bu seçimle sol fark oranı h+a, sağ fark oranı 3 olur.
> 3. h→0 iken oranları eşitle. a=3 elde edilir.
> 
> **Sonuç:** a=3, b=2 ve f′(0)=3

### Ö4. Parçalı fonksiyonda süreklilik ve türevlenebilirlik için iki parametre · _orta_
f(x) = cx + d (x ≤ 2) ve f(x) = x³ − 4x (x > 2) fonksiyonunun x = 2’de hem sürekli hem türevlenebilir olması için c ve d sabitlerini bul.
$$
\begin{cases}2c+d=2^3-4(2)=0\\ c=\left.(3x^2-4)\right|_{x=2}=8\end{cases}\ \Longrightarrow\ c=8,\quad d=-16
$$

> [!example]- Çözüm
> 1. Önce süreklilik şartını yaz: f(2) = lim[x→2⁻] f(x) = 2c + d ve sağ limit lim[x→2⁺] (x³ − 4x) = 8 − 8 = 0 olduğundan 2c + d = 0 olmalıdır.
> 2. 2c + d = 0 sağlandığında f(2) = 0 olur. Sol fark oranı [c(2 + h) + d − (2c + d)]/h = c → c (sol türev c).
> 3. Sağ fark oranı [(2 + h)³ − 4(2 + h) − 0]/h = (8h + 6h² + h³)/h = 8 + 6h + h² → 8 (sağ türev 8).
> 4. Türevlenebilirlik için sol ve sağ türev eşitlenir: c = 8; bunu 2c + d = 0 denklemine koyunca d = −16 bulunur.
> 
> **Sonuç:** c = 8, d = −16 ve f′(2) = 8

### Ö5. Ara Değer ve Rolle teoremleriyle tek kök ispatı · _zor_
cos x = 2x − 1 denkleminin [0, π/2] aralığında tam olarak bir reel kökü olduğunu Ara Değer ve Rolle teoremleriyle kanıtla.
$$
g(x)=\cos x-2x+1:\quad g(0)=2>0,\ g\!\left(\frac\pi2\right)=1-\pi<0\ \text{(IVT)};\qquad g'(x)=-\sin x-2\le -1<0\ \text{(Rolle)}
$$

> [!example]- Çözüm
> 1. g(x) = cos x − 2x + 1 fonksiyonunu tanımla; cos x ve 2x − 1 her yerde türevlenebilir olduğundan g, [0, π/2]’de sürekli ve (0, π/2)’de türevlenebilirdir.
> 2. Kök varlığı (Ara Değer Teoremi): g(0) = cos 0 + 1 = 2 > 0 ve g(π/2) = 0 − π + 1 = 1 − π < 0 olduğundan (0, π/2) içinde en az bir c kökü vardır.
> 3. Kök tekliği (Rolle Teoremi): İki farklı a < b kökü olsaydı g(a) = g(b) = 0 koşuluyla Rolle Teoremi bir ξ ∈ (a, b) için g′(ξ) = 0 verirdi.
> 4. Oysa g′(x) = −sin x − 2 ve sin x ≥ −1 olduğundan her x için g′(x) ≤ −1 < 0 olur; sıfır olamaması çelişki doğurur ve kökün tekliğini kanıtlar.
> 
> **Sonuç:** [0, π/2] aralığında tam olarak 1 reel kök vardır

## 📝 Test soruları (10)
### T1. Sonlu limit 4 ve f(a)=7 ise hangisi doğrudur? · _kolay_
A) Süreklidir  
B) Giderilebilir süreksizlik vardır  
C) Sıçrama vardır  
D) Limit yoktur

> [!success]- Cevap
> **B) Giderilebilir süreksizlik vardır** — Limit var fakat değerle uyuşmuyor. f(a)=4 olarak değiştirilirse süreklilik sağlanır.

### T2. Ara Değer Teoremi için temel varsayım hangisidir? · _orta_
A) Fonksiyonun türevi pozitif olmalı  
B) Uç değerler eşit olmalı  
C) Kapalı aralıkta süreklilik  
D) Fonksiyon çift olmalı

> [!success]- Cevap
> **C) Kapalı aralıkta süreklilik** — Teorem [a,b] boyunca süreklilik ister. Türevlenebilirlik, artış veya simetri şart değildir.

### T3. Sürekli f için f(0)=−1, f(2)=3 ise ne kesin söylenir? · _orta_
A) (0,2)’de en az bir kök vardır  
B) Tek kök x=1’dir  
C) Fonksiyon artandır  
D) f′(1)=0

> [!success]- Cevap
> **A) (0,2)’de en az bir kök vardır** — Ara Değer Teoremi yalnız en az bir kökün varlığını garanti eder; yer, teklik veya türev bilgisi vermez.

### T4. x<0 için x+1, x≥0 için x+2 olan fonksiyon x=0’da türevlenebilir mi? · _zor_
A) Evet, türev 1  
B) Evet, türev 0  
C) Hayır, süreksiz  
D) Hayır, süreklidir ama köşesi var

> [!success]- Cevap
> **C) Hayır, süreksiz** — İki parçanın eğimi 1 olsa da sol limit 1 ve f(0)=2 olduğundan süreklilik sağlanmaz.

### T5. f(x) = (x² − 4) / (x − 2) (x ≠ 2) ve f(2) = c fonksiyonunun x = 2 noktasında sürekli olması için c kaç olmalıdır? · _kolay_
A) 0  
B) 2  
C) 4  
D) Böyle bir c yoktur

> [!success]- Cevap
> **C) 4** — x ≠ 2 için f(x) = x + 2 olduğundan lim[x→2] f(x) = 4’tür. Süreklilik f(2) = lim[x→2] f(x) koşulunu istediğinden c = 4 olmalıdır.

### T6. f(x) = 3x − 1 (x < 1) ve f(x) = x² + 5 (x ≥ 1) fonksiyonunun x = 1 noktasındaki süreksizlik türü hangisidir? · _kolay_
A) Giderilebilir süreksizlik  
B) Sıçrama süreksizliği  
C) Sonsuz süreksizlik  
D) Fonksiyon x = 1’de süreklidir

> [!success]- Cevap
> **B) Sıçrama süreksizliği** — Sol limit 3(1) − 1 = 2 ve sağ limit 1² + 5 = 6 sonlu fakat farklıdır. Bu nedenle x = 1’de sıçrama süreksizliği vardır ve tek bir nokta atamasıyla giderilemez.

### T7. f(x) = sin(3x) / x (x ≠ 0) ve f(0) = 2k − 1 fonksiyonu tüm ℝ üzerinde sürekli ise k kaçtır? · _orta_
A) 1  
B) 3/2  
C) 3  
D) 2

> [!success]- Cevap
> **D) 2** — lim[x→0] sin(3x)/x = 3’tür. Sıfırda süreklilik için f(0) = 2k − 1 = 3 denklemi çözülür ve k = 2 bulunur.

### T8. eˣ = 3 − 2x denkleminin hangi aralıkta en az bir reel kökü olduğu Ara Değer Teoremi ile doğrudan garanti edilir? · _orta_
A) (0, 1)  
B) (−2, −1)  
C) (−1, 0)  
D) (1, 2)

> [!success]- Cevap
> **A) (0, 1)** — h(x) = eˣ + 2x − 3 fonksiyonu tüm ℝ’de süreklidir. h(0) = −2 < 0 ve h(1) = e − 1 > 0 olduğundan Ara Değer Teoremi (0, 1) aralığında en az bir kök garanti eder.

### T9. f(x) = ax² + bx + 1 (x ≤ 1) ve f(x) = 3x + 2 (x > 1) fonksiyonu x = 1 noktasında türevlenebilir ise a ve b değerleri kaçtır? · _zor_
A) a = 1, b = 1  
B) a = −1, b = 5  
C) a = 1, b = 3  
D) a = 3, b = 1

> [!success]- Cevap
> **B) a = −1, b = 5** — Süreklilik için f(1) = a + b + 1 = 5 ⇒ a + b = 4 gerekir. Sol ve sağ türevlerin eşitliği 2a + b = 3 verir. İki denklem birlikte çözüldüğünde a = −1 ve b = 5 bulunur.

### T10. x³ + 3x + cos x = 0 denkleminin reel kök sayısı hakkında aşağıdakilerden hangisi kesindir? · _zor_
A) Reel kökü yoktur  
B) En az iki reel kökü vardır  
C) Sonsuz sayıda reel kökü vardır  
D) Tam olarak bir reel kökü vardır

> [!success]- Cevap
> **D) Tam olarak bir reel kökü vardır** — f(x) = x³ + 3x + cos x süreklidir; f(−1) = −4 + cos 1 < 0 ve f(0) = 1 > 0 olduğundan Ara Değer Teoremi (−1, 0)’da en az bir kök verir. Ayrıca f′(x) = 3x² + 3 − sin x ≥ 3 − 1 = 2 > 0 olduğundan Rolle Teoremi gereği ikinci bir kök olamaz; tam 1 reel kök vardır.
