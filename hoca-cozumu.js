(() => {
  'use strict';

  const math = String.raw;
  const problems = [
    {
      number: 'Üstteki soru',
      title: 'Orijinde kısmi türevler',
      module: 'partials',
      question: [
        math`Aşağıdaki fonksiyon için \(f_x(0,0)\) ve \(f_y(0,0)\) varsa bulun.`,
        math`\[
          f(x,y)=\begin{cases}
          \dfrac{e^{x^2+y^2}-1}{x^2+y^2}, &(x,y)\ne(0,0),\\
          0, &(x,y)=(0,0).
          \end{cases}
        \]`
      ],
      note: 'Fotoğraftaki soru satırında üs x²+y², altındaki çözümde x³+y² yazıyor. Aşağıda her iki üs için kısmi türevler tanımdan hesaplanıyor.',
      steps: [
        math`**Kısmi türev tanımını yaz.** Orijinde \(f(0,0)=0\) veriliyor. \(x\)’e göre türevde \(y=0\) sabit kalır. \(y\)’ye göre türevde \(x=0\) sabit kalır.
        \[
        \begin{aligned}
        f_x(0,0)&=\lim_{h\to0}\frac{f(h,0)-f(0,0)}{h}=\lim_{h\to0}\frac{f(h,0)}{h},\\
        f_y(0,0)&=\lim_{h\to0}\frac{f(0,h)-f(0,0)}{h}=\lim_{h\to0}\frac{f(0,h)}{h}.
        \end{aligned}
        \]`,
        math`**Soru metnindeki üs \(x^2+y^2\).** \(h\ne0\) iken \((h,0)\) ve \((0,h)\) noktalarının ikisinde de üs ve payda \(h^2\) olur. Bu yüzden iki eksende aynı fark oranını elde ederiz.
        \[
        \frac{f(h,0)}{h}=\frac{f(0,h)}{h}
        =\frac{(e^{h^2}-1)/h^2}{h}
        =\frac{e^{h^2}-1}{h^2}\cdot\frac1h.
        \]`,
        math`**Sağ ve sol limitleri ayrı hesapla.** \(\lim_{u\to0}(e^u-1)/u=1\), çünkü bu limit \(e^u\) fonksiyonunun 0’daki türevidir. \(u=h^2\) koyunca ilk çarpan 1’e yaklaşır ve 0’ın yakınında pozitiftir. Fark oranının işaretini \(1/h\) belirler.
        \[
        \lim_{h\to0^+}\frac{e^{h^2}-1}{h^3}=+\infty,\qquad
        \lim_{h\to0^-}\frac{e^{h^2}-1}{h^3}=-\infty.
        \]
        İki eksende de sonlu bir iki taraflı limit bulunmadığından iki kısmi türev de yoktur.`,
        math`**Defterdeki çözümde üs \(x^3+y^2\).** \((h,0)\) noktasında payda yine \(h^2\), fakat üs \(h^3\) olur. Fark oranının paydasındaki \(h^3\), fonksiyonun paydasındaki \(h^2\) ile türev tanımındaki \(h\)’nin çarpımından gelir.
        \[
        f_x(0,0)=\lim_{h\to0}\frac{(e^{h^3}-1)/h^2}{h}
        =\lim_{h\to0}\frac{e^{h^3}-1}{h^3}=1.
        \]
        Son eşitlikte \(u=h^3\) koyduk. \(y\) ekseninde \(x=0\) olduğu için üs hâlâ \(h^2\) ve fark oranı öncekiyle aynı. Dolayısıyla \(f_y(0,0)\) bu durumda da yoktur.`
      ],
      answer: math`\(x^2+y^2\) için iki türev de yoktur. \(x^3+y^2\) için \(f_x(0,0)=1\) ve \(f_y(0,0)\) yoktur.`
    },
    {
      number: '1',
      title: 'Kutupsal koordinatlarda üç bölge',
      module: 'polar',
      question: [
        'Verilen kutupsal koordinat koşullarını sağlayan noktaların grafiğini çiz.',
        math`\[
        \begin{aligned}
          \text{a)}\;&1\le r<2,\quad 0\le\theta\le\pi/2,\\
          \text{b)}\;&-3\le r\le2,\quad \theta=\pi/4,\\
          \text{c)}\;&2\pi/3\le\theta\le5\pi/6,\quad r\in\mathbb R.
        \end{aligned}
        \]`
      ],
      steps: [
        math`**Kutupsal koordinatları düzleme aktar.** \(x=r\cos\theta\) ve \(y=r\sin\theta\) olduğundan orijine uzaklık \(\sqrt{x^2+y^2}=|r|\). \(r>0\) iken \(\theta\) yönünde, \(r<0\) iken \(\theta+\pi\) yönünde ilerleriz. \(r=0\) her açı için orijini verir.`,
        math`**a) Çeyrek halkanın sınırlarını belirle.** \(0\le\theta\le\pi/2\), pozitif \(x\) ekseninden pozitif \(y\) eksenine kadar olan açıları kapsar. Bu aralıkta \(x,y\ge0\) ve \(r=\sqrt{x^2+y^2}\) olduğundan bölgeyi şöyle de yazabiliriz.
        \[
        x\ge0,\qquad y\ge0,\qquad 1\le x^2+y^2<4.
        \]
        İç yay \(r=1\) dahildir. Dış yay \(r=2\) hariçtir. Eksenler üzerindeki parçalar \(1\le r<2\) boyunca bölgeye dahildir. Çizimde dış yayı kesikli, eksenlerdeki dış uçları boş noktayla göster.`,
        math`**b) Sabit açıyı yerine koy ve uçları bul.** \(\cos(\pi/4)=\sin(\pi/4)=1/\sqrt2\), dolayısıyla
        \[
        (x,y)=\left(\frac r{\sqrt2},\frac r{\sqrt2}\right).
        \]
        Buradan \(x=y\) çıkar. \(r=-3\) için uç \((-3/\sqrt2,-3/\sqrt2)\), \(r=2\) için uç \((\sqrt2,\sqrt2)\) olur. \(r\) bu iki değer arasında değiştikçe iki ucu da dahil olan doğru parçasını tarar. Parça \(r=0\) için orijinden geçer.`,
        math`**c) Pozitif ve negatif yarıçapı ayrı çiz.** \(r>0\) iken \(2\pi/3\) ile \(5\pi/6\), yani \(120^\circ\) ile \(150^\circ\) arasındaki ışınlar ikinci bölgededir. \(r<0\) iken aynı uzaklıkta karşı yöne geçilir ve açı aralığı
        \[
        [\,2\pi/3+\pi,\ 5\pi/6+\pi\,]=[\,5\pi/3,\ 11\pi/6\,]
        \]
        olur. Bu açılar dördüncü bölgededir. Örneğin \(\theta=2\pi/3\) ve \(r=-2\) için \((x,y)=(1,-\sqrt3)\) elde edilir. Açıların uçları dahil, \(|r|\) ise sınırsızdır. Her iki sektörü sınır ışınlarıyla birlikte çiz ve orijini de bölgeye dahil et.`
      ],
      plots: [
        {id: 'quarter-annulus', caption: 'a) Çeyrek halka. Kesikli dış yay bölgenin açık sınırını gösterir.'},
        {id: 'polar-segment', caption: 'b) y=x doğrusu üzerindeki iki ucu kapalı parça.'},
        {id: 'opposite-sectors', caption: 'c) İkinci ve dördüncü bölgede karşılıklı iki sınırsız sektör.'}
      ]
    },
    {
      number: '2',
      title: 'Çember içinde, kardiyoid dışında kalan alan',
      module: 'polar',
      question: [
        math`\(a>0\) için \(r=a(1+\cos\theta)\) kardiyoidinin dışında ve \(r=a\) çemberinin içinde kalan bölgenin alanını bulun.`
      ],
      steps: [
        math`**Kesişim açılarını bul.** İki eğrinin aynı ışın üzerinde kesişmesi için yarıçaplarının eşit olması gerekir. \(a>0\) olduğundan \(a(1+\cos\theta)=a\) eşitliğini \(a\)’ya bölüp \(\cos\theta=0\) buluruz. \(0\le\theta<2\pi\) aralığında çözümler \(\pi/2\) ve \(3\pi/2\), kesişim noktaları \((0,a)\) ve \((0,-a)\) olur.`,
        math`**Her ışında iç ve dış sınırı seç.** Çemberin içinde kalmak için \(r\le a\), kardiyoidin dışında kalmak için \(r\ge a(1+\cos\theta)\) gerekir. İkisi birden ancak \(\cos\theta\le0\) iken sağlanır. Bu yüzden taralı bölge \(\pi/2\le\theta\le3\pi/2\) arasındadır. Örneğin \(\theta=\pi\) için kardiyoidin yarıçapı 0’dır ve ışın üzerindeki \(0\le r\le a\) parçası bölgeye girer.`,
        math`**İki sektörün alanını çıkar.** Küçük bir \(d\theta\) açısında yarıçapı \(R\) olan sektörün alanı \(\tfrac12R^2\,d\theta\) olur. Bu yüzden çemberin sektöründen kardiyoidin sektörünü çıkarırız. Eğriler \(x\) eksenine göre simetrik olduğundan üst yarıyı \(\pi/2\le\theta\le\pi\) aralığında hesaplayıp ikiyle çarparız.
        \[
        \begin{aligned}
        A&=2\cdot\frac12\int_{\pi/2}^{\pi}
           \bigl[a^2-a^2(1+\cos\theta)^2\bigr]\,d\theta\\
         &=a^2\int_{\pi/2}^{\pi}(-2\cos\theta-\cos^2\theta)\,d\theta.
        \end{aligned}
        \]`,
        math`**İntegralleri sınırlarıyla hesapla.** İlk terimin integrali için \(\sin\pi=0\) ve \(\sin(\pi/2)=1\). İkinci terimde \(\cos^2\theta=(1+\cos 2\theta)/2\) kullan.
        \[
        \begin{aligned}
        \int_{\pi/2}^{\pi}-2\cos\theta\,d\theta
          &=[-2\sin\theta]_{\pi/2}^{\pi}=0-(-2)=2,\\
        \int_{\pi/2}^{\pi}\cos^2\theta\,d\theta
          &=\left[\frac{\theta}{2}+\frac{\sin 2\theta}{4}\right]_{\pi/2}^{\pi}
          =\frac{\pi}{2}-\frac{\pi}{4}=\frac{\pi}{4}.
        \end{aligned}
        \]`,
        math`**Alanı çizimle kontrol et.** \(2-\pi/4\approx1{,}215\), dolayısıyla alan pozitiftir ve şekilde bölgeyi içine alan yarım çemberin alanı \(\pi a^2/2\)’den küçüktür.`
      ],
      answer: math`\[A=a^2\left(2-\frac{\pi}{4}\right).\]`,
      plots: [{id: 'cardioid-circle', caption: 'a=1 ölçeğinde yeşil çember ile turuncu kardiyoid arasındaki taralı alan.'}]
    },
    {
      number: '3',
      title: 'Arccos fonksiyonunun tanım kümesi',
      module: 'limits',
      question: [math`\(f(x,y)=\arccos(y-x^2)\) fonksiyonunun tanım kümesini belirleyin ve çizin.`],
      steps: [
        math`**Arccos’un girdisine koşul koy.** Kosinüs yalnızca \([-1,1]\) aralığında değer aldığı için \(\arccos u\) ifadesinin gerçel olması \(-1\le u\le1\) koşuluna bağlıdır. Burada girdi \(u=y-x^2\) olduğundan \(-1\le y-x^2\le1\) gerekir.`,
        math`**Sabit \(x\) için \(y\) aralığını bul.** Eşitsizliğin her tarafına \(x^2\) ekle.
        \[
        -1\le y-x^2\le1 \quad\Longleftrightarrow\quad x^2-1\le y\le x^2+1.
        \]
        Her gerçel \(x\) için alt ve üst sınır arasında 2 birim vardır. Bu nedenle tüm \(x\) değerleri için bölgeden geçen bir dikey aralık bulunur.`,
        math`**Parabolleri çiz ve arayı tara.** Alt sınır \(y=x^2-1\) parabolünün tepe noktası \((0,-1)\), üst sınır \(y=x^2+1\) parabolünün tepe noktası \((0,1)\). Her ikisi yukarı açılır. Örneğin \(x=0\) için \(-1\le y\le1\), \(x=2\) için \(3\le y\le5\) aralıkları taranır. Eşitlik dahil olduğundan iki sınırı da sürekli çiz.`,
        math`**Bir iç ve bir dış noktayı dene.** \((0,0)\) için girdi \(0\), dolayısıyla \(f(0,0)=\pi/2\). \((0,2)\) için girdi \(2\) olduğu için fonksiyon gerçel değer almaz. Alt sınırda girdi \(-1\) ve çıktı \(\pi\), üst sınırda girdi \(1\) ve çıktı \(0\) olur.`
      ],
      answer: math`\[D_f=\{(x,y)\in\mathbb R^2:x^2-1\le y\le x^2+1\}.\]`,
      plots: [{id: 'parabola-band', caption: 'Üst sınır y=x²+1, alt sınır y=x²−1. İki sınır da dahildir.'}]
    },
    {
      number: '4',
      title: 'Bir noktadan geçen ve bir doğruyu içeren düzlem',
      module: 'vectors',
      question: [math`\(P=(3,-1,0)\) noktasından geçen ve \(x=3-t,\ y=1+t,\ z=-2+3t\) doğrusunu içeren düzlemin denklemini bulun.`],
      steps: [
        math`**Doğrudan bir nokta ve bir doğrultu al.** \(t=0\) için \(A=(3,1,-2)\). Parametrenin \(x,y,z\) denklemlerindeki katsayıları doğrultu vektörünü verir. Böylece doğru üzerindeki her nokta \(A+t\mathbf d\) biçiminde yazılır ve \(\mathbf d=(-1,1,3)\) olur.`,
        math`**Düzlemde ikinci bir doğrultu bul.** Aranan düzlem hem \(A\)’yı hem \(P\)’yi içerdiği için \(\overrightarrow{AP}\) bu düzlemde uzanır.
        \[
        \overrightarrow{AP}=(3-3,\,-1-1,\,0-(-2))=(0,-2,2).
        \]
        \(\mathbf d\)’nin ilk bileşeni \(-1\), \(\overrightarrow{AP}\)’nin ilk bileşeni \(0\). İkinci vektör sıfırdan farklı olduğundan bu iki vektör paralel değildir ve düzlemin iki bağımsız doğrultusunu verir.`,
        math`**Normal vektörü hesapla.** Vektörel çarpım iki doğrultuya da diktir. Bileşenleri sırayla yazalım.
        \[
        \begin{aligned}
        \mathbf d\times\overrightarrow{AP}
        &=\bigl(1\cdot2-3(-2),\ 3\cdot0-(-1)\cdot2,\ (-1)(-2)-1\cdot0\bigr)\\
        &=(8,2,2).
        \end{aligned}
        \]
        Vektörü 2’ye bölüp aynı doğrultudaki \(\mathbf n=(4,1,1)\) normalini kullanabiliriz.`,
        math`**Nokta-normal denklemini kur.** Düzlemin üzerindeki genel nokta \(X=(x,y,z)\) ise \(X-P=(x-3,y+1,z)\) vektörü normale diktir. İç çarpımı sıfıra eşitleyip aç.
        \[
        \mathbf n\cdot(X-P)=4(x-3)+(y+1)+z=4x+y+z-11=0.
        \]`,
        math`**Noktayı ve doğrunun tamamını doğrula.** \(P\) için \(4\cdot3-1+0=11\). Doğrunun parametreli koordinatlarını yerine koyunca \(4(3-t)+(1+t)+(-2+3t)=11+(-4+1+3)t=11\) elde edilir. Eşitlik her \(t\) için sağlanır.`
      ],
      answer: math`\[4x+y+z=11.\]`
    },
    {
      number: '5',
      title: 'İki noktadan geçen ve başka bir düzleme dik olan düzlem',
      module: 'vectors',
      question: [math`\(P=(1,2,3)\) ve \(Q=(3,2,1)\) noktalarından geçen ve \(4x-y+2z=7\) düzlemine dik olan düzlemin denklemini bulun.`],
      steps: [
        math`**Normalin hangi vektörlere dik olması gerektiğini belirle.** Aranan düzlem \(P\) ve \(Q\)’dan geçtiği için \(\overrightarrow{PQ}=Q-P=(3-1,2-2,1-3)=(2,0,-2)\) düzlemde uzanır. Verilen düzlemin normalini \(x,y,z\) katsayılarından okuruz. Bu normal \(\mathbf n_2=(4,-1,2)\). İki düzlemin dik olması, normallerinin dik olması demektir. Bu yüzden aranan normal hem \(\overrightarrow{PQ}\)’ya hem \(\mathbf n_2\)’ye dik olmalıdır.`,
        math`**İki diklik koşulunu vektörel çarpımla sağla.** İki vektör paralel olmadığından çarpımları sıfırdan farklıdır. Aradığımız normalin bir katını verir.
        \[
        \begin{aligned}
        \mathbf n_2\times\overrightarrow{PQ}
        &=\bigl((-1)(-2)-2\cdot0,\ 2\cdot2-4(-2),\ 4\cdot0-(-1)\cdot2\bigr)\\
        &=(2,12,2)=2(1,6,1).
        \end{aligned}
        \]
        Normal olarak \(\mathbf n=(1,6,1)\) al.`,
        math`**Nokta-normal denklemini yaz.** \(P\)’yi ve \(\mathbf n\)’yi nokta-normal formuna yerleştir.
        \[
        (x-1)+6(y-2)+(z-3)=0
        \quad\Longleftrightarrow\quad x+6y+z=16.
        \]`,
        math`**Üç koşulu da kontrol et.** \(P\) için \(1+6\cdot2+3=16\), \(Q\) için \(3+6\cdot2+1=16\). Ayrıca \((1,6,1)\cdot(4,-1,2)=4-6+2=0\). İki nokta düzlemdedir ve normaller birbirine diktir.`
      ],
      answer: math`\[x+6y+z=16.\]`
    },
    {
      number: '6',
      title: 'Logaritmik yüzeye teğet düzlem ve normal doğru',
      module: 'gradient',
      question: [math`\(z=f(x,y)=\ln(x^2+y^2)\) yüzeyinde \((x,y)=(1,-2)\) noktasına karşılık gelen teğet düzlemi ve normal doğruyu bulun.`],
      steps: [
        math`**Yüzey üzerindeki noktanın yüksekliğini bul.** \(x=1\) ve \(y=-2\) için \(x^2+y^2=1^2+(-2)^2=5\). Dolayısıyla \(z_0=\ln5\) ve hem teğet düzlem hem normal doğru \(P=(1,-2,\ln5)\)’ten geçer.`,
        math`**Eğimleri zincir kuralıyla hesapla.** \(\ln u\)’nun türevi \(1/u\). \(u=x^2+y^2\) ifadesini \(x\)’e göre türetirken \(y\) sabit, \(y\)’ye göre türetirken \(x\) sabittir.
        \[
        \begin{aligned}
        f_x(x,y)&=\frac{1}{x^2+y^2}\cdot2x, & f_x(1,-2)&=\frac25,\\
        f_y(x,y)&=\frac{1}{x^2+y^2}\cdot2y, & f_y(1,-2)&=-\frac45.
        \end{aligned}
        \]`,
        math`**Teğet düzlemi kur.** \(z=f(x,y)\) grafiğinin teğet düzleminde \(x\) ve \(y\) yönlerindeki değişimler, o noktadaki kısmi türevlerle çarpılır. Burada \(y-y_0=y-(-2)=y+2\).
        \[
        \begin{aligned}
        z-z_0&=f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0),\\
        z-\ln5&=\frac25(x-1)-\frac45(y+2).
        \end{aligned}
        \]`,
        math`**Normal doğrultusunu düzlemden oku.** Teğet düzlem denklemini düzenleyince \(2(x-1)-4(y+2)-5(z-\ln5)=0\) olur. \(x,y,z\) katsayıları düzleme dik \((2,-4,-5)\) vektörünü verir. Aynı doğrultu \(F(x,y,z)=f(x,y)-z\) için \(\nabla F(P)=(2/5,-4/5,-1)\) vektörünü 5 ile çarparak da bulunur.`,
        math`**Normal doğruyu yaz ve kontrol et.** Başlangıç noktası \(P\)’ye normal vektörün \(t\) katını ekle. Bileşenler \(x=1+2t,\ y=-2-4t,\ z=\ln5-5t\) olur. \(t=0\) noktayı geri verir. Teğet düzlem denkleminin sol tarafına bu koordinatlar yazıldığında \(45t\) elde edilir. Dolayısıyla doğru düzlemi yalnızca \(t=0\)’da keser ve yönü düzlemin normalidir.`
      ],
      answer: math`Teğet düzlem \(z=\ln5+\frac25(x-1)-\frac45(y+2)\). Normal doğru \[(x,y,z)=(1,-2,\ln5)+t(2,-4,-5),\qquad t\in\mathbb R.\]`
    },
    {
      number: '1',
      title: "Kritik noktaları bulma ve sınıflandırma",
      vize2Group: 'ekstremum',
      module: 'extrema',
      difficulty: 'orta',
      board: true,
      question: [math`\(f(x,y) = x(x^2 + y^2 - 1)\) fonksiyonunun kritik noktalarını bulunuz ve sınıflandırınız.`],
      topic: {
        title: "Yerel ekstremum ve ikinci türev testi",
        explanation: [math`\(f\) tüm \(\mathbb{R}^2\) üzerinde pürüzsüz bir polinom olduğundan yerel ekstremum adayları yalnızca birinci kısmi türevlerin aynı anda sıfırlandığı kritik noktalarda çıkar; bu noktaları sınıflandırmak için ikinci türev testi uygulanır. Önce parantezi açarak türev almayı sadeleştir.
\[f(x,y) = x^3 + xy^2 - x\]`, math`Birinci kısmi türevlerin sıfırlanması yalnızca yüzeyin o noktada yatay teğet düzleme sahip olduğunu gösterir, tepede mi çukurda mı yoksa geçitte mi olduğumuzu söylemez. İkinci türevlerden kurulan \(B^2 - AC\) ifadesi (Hessian determinantının eksilisi) eğriliklerin yönünü ölçer: \(B^2 - AC < 0\) tüm yönlerde aynı tarafa bükülen bir çanak, \(B^2 - AC > 0\) ise bir yönde yukarı diğer yönde aşağı bükülen bir eyer geometrisi demektir.`]
      },
      steps: [
        math`**Birinci kısmi türevleri sıfıra eşitleyip kritik noktaları bul.** Teğet düzlemin yatay olduğu adayları bulmak için \(f_x = 0\) ve \(f_y = 0\) sistemini kur; çarpım halindeki \(f_y = 2xy = 0\) denkleminden başlamak çözümü \(x = 0\) ve \(y = 0\) olarak iki temiz dala ayırır.
\[f_x(x,y) = 3x^2 + y^2 - 1 = 0, \qquad f_y(x,y) = 2xy = 0\]
\[x = 0 \implies y^2 - 1 = 0 \implies (0,-1),\ (0,1)\]
\[y = 0 \implies 3x^2 - 1 = 0 \implies \left(-\frac{1}{\sqrt{3}}, 0\right),\ \left(\frac{1}{\sqrt{3}}, 0\right)\]`,
        math`**İkinci kısmi türevleri hesapla.** Her kritik noktanın civarında yüzeyin yukarı mı, aşağı mı, yoksa iki yönde zıt mı büküldüğünü ölçmek için \(A = f_{xx}\), \(B = f_{xy}\) ve \(C = f_{yy}\) ifadelerini çıkar.
\[A = f_{xx} = 6x, \qquad B = f_{xy} = 2y, \qquad C = f_{yy} = 2x\]`,
        math`**Her kritik noktada \(B^2 - AC\) işaretini inceleyip sınıflandır.** \(B^2 - AC > 0\) eyer noktası, \(B^2 - AC < 0\) ise yerel ekstremum verir; ekstremumun maksimum mu minimum mu olduğunu \(A = f_{xx}\) işareti belirler.
\[(0,\pm 1): \ A = 0,\ B = \pm 2,\ C = 0 \implies B^2 - AC = 4 > 0\]
\[\left(-\frac{1}{\sqrt{3}}, 0\right): \ A = -\frac{6}{\sqrt{3}},\ B = 0,\ C = -\frac{2}{\sqrt{3}} \implies B^2 - AC = 0 - \frac{12}{3} = -4 < 0,\quad A < 0\]
\[\left(\frac{1}{\sqrt{3}}, 0\right): \ A = \frac{6}{\sqrt{3}},\ B = 0,\ C = \frac{2}{\sqrt{3}} \implies B^2 - AC = 0 - \frac{12}{3} = -4 < 0,\quad A > 0\]`,
        math`**Sık yapılan hata.** \(2xy = 0\) denkleminden yalnızca bir dalı (\(x = 0\) veya \(y = 0\)) çözüp dört kritik noktadan ikisini kaçırmak çok yaygındır. Ayrıca ders notundaki \(B^2 - AC\) kuralı ile bazı kitaplardaki \(AC - B^2\) kuralının işaretlerini karıştırıp eyer noktasıyla yerel ekstremumu ters yazmamaya dikkat et.`
      ],
      answer: math`\((0,-1)\) ve \((0,1)\) eyer noktası; \(\left(-\frac{1}{\sqrt{3}}, 0\right)\) yerel maksimum; \(\left(\frac{1}{\sqrt{3}}, 0\right)\) yerel minimumdur.`
    },
    {
      number: '2',
      title: "Jakobiyen ile fonksiyonel bağımlılık",
      vize2Group: 'jakobiyen',
      module: 'double-integrals',
      difficulty: 'zor',
      board: true,
      question: [math`\(x = \ln u - \ln v\) ve \(y = \dfrac{u^2 - v^2 + uv}{u^2 - 2uv + v^2}\) fonksiyonlarının Jakobiyen determinantının sıfır olduğunu göstererek fonksiyonel bağımlı olduklarını belirleyiniz ve \(y\)'yi \(x\) cinsinden yazınız.`],
      topic: {
        title: "Jakobiyen ve fonksiyonel bağımlılık",
        explanation: [math`İki fonksiyon arasında değişkenlerden bağımsız bir \(F(x,y) = 0\) ilişkisi olup olmadığını göstermenin doğrudan testi Jakobiyen determinantını hesaplamaktır; determinant özdeş olarak sıfırsa fonksiyonlar bağımlıdır. İkinci kısım için \(x = \ln u - \ln v = \ln(u/v)\) yapısından \(u/v\) oranını çekip \(y\)'de yerine koyacağız.`, math`Jakobiyen determinantı \(\nabla x\) ve \(\nabla y\) gradyan vektörlerinin doğrusal bağımlı olup olmadığını ölçer; her noktada sıfır olması bu iki fonksiyonun seviye eğrilerinin çakıştığını, yani \(x\) sabitlenince \(y\)'nin de sabitlendiğini gösterir. Burada hem \(x\) hem \(y\) yalnızca \(u/v\) oranına bağlı olduğundan iki değişkenli ifade aslında tek parametreye indirgenir.`]
      },
      steps: [
        math`**\(x\)'in kısmi türevlerini al.** Jakobiyen matrisinin ilk satırını oluşturmak için \(x = \ln u - \ln v\) ifadesinin \(u\) ve \(v\)'ye göre kısmi türevlerini hesapla.
\[x_u = \frac{1}{u}, \qquad x_v = -\frac{1}{v}\]`,
        math`**Paydayı tam kare yazıp \(y\)'nin kısmi türevlerini hesapla.** Paydadaki \(u^2 - 2uv + v^2\) ifadesini \((u - v)^2\) biçiminde yazmak bölüm türevinde ortak \((u - v)\) çarpanını hemen sadeleştirmeni sağlar.
\[y_u = \frac{(2u+v)(u-v)^2 - 2(u-v)(u^2-v^2+uv)}{(u-v)^4} = \frac{(2u^2 - uv - v^2) - (2u^2 - 2v^2 + 2uv)}{(u-v)^3} = \frac{v^2 - 3uv}{(u-v)^3}\]
\[y_v = \frac{(-2v+u)(u-v)^2 + 2(u-v)(u^2-v^2+uv)}{(u-v)^4} = \frac{(u^2 - 3uv + 2v^2) + (2u^2 - 2v^2 + 2uv)}{(u-v)^3} = \frac{3u^2 - uv}{(u-v)^3}\]`,
        math`**Jakobiyen determinantını hesaplayıp bağımlılığı doğrula.** İki satırı \(2 \times 2\) determinantta birleştir; köşegen çarpımlarda \(1/u\) ve \(1/v\) çarpanları paylardaki \(u\) ve \(v\)'yi götürünce iki terim birbirini sıfırlar.
\[\frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} \frac{1}{u} & -\frac{1}{v} \\ \frac{v^2 - 3uv}{(u-v)^3} & \frac{3u^2 - uv}{(u-v)^3} \end{vmatrix} = \frac{3u - v}{(u-v)^3} + \frac{v - 3u}{(u-v)^3} = 0\]`,
        math`**\(u\)'yu \(v\) ve \(x\) cinsinden çekip \(y\)'yi \(x\)'e bağlı yaz.** Jakobiyen sıfır çıktığına göre \(y\) yalnızca \(x\)'e bağlı yazılabilir; \(x = \ln(u/v)\) eşitliğinden \(u = ve^x\) çekip \(y\)'de yerine koyduğunda \(v^2\) çarpanları sadeleşir.
\[x = \ln\left(\frac{u}{v}\right) \implies \frac{u}{v} = e^x \implies u = ve^x\]
\[y = \frac{(ve^x)^2 - v^2 + (ve^x)v}{(ve^x - v)^2} = \frac{v^2(e^{2x} + e^x - 1)}{v^2(e^x - 1)^2} = \frac{e^{2x} + e^x - 1}{(e^x - 1)^2}\]`,
        math`**Sık yapılan hata.** \(y_v\) alınırken paydadaki \((u - v)^2\) türevinden gelen zincir kuralı eksisini (\(-2(u - v)\)) atlamak bölüm türevindeki artı işaretini bozar ve determinant sıfır çıkmaz. Bir diğer yaygın hata da Jakobiyen'i sıfır gösterip sorunun istediği \(y(x)\) bağıntısını açıkça yazmayı unutmaktır.`
      ],
      answer: math`\(\dfrac{\partial(x,y)}{\partial(u,v)} = 0\) olduğundan \(x\) ve \(y\) fonksiyonel bağımlıdır; \(y = \dfrac{e^{2x} + e^x - 1}{(e^x - 1)^2}\).`
    },
    {
      number: '3',
      title: "Yarım diskte kutupsal koordinatlarla iki katlı integral",
      vize2Group: 'kutupsal',
      module: 'polar-jacobian',
      difficulty: 'kolay',
      board: true,
      question: [math`\(D\) bölgesi \(y = 0\) ve \(y = \sqrt{1 - x^2}\) eğrileriyle sınırlı olmak üzere aşağıdaki iki katlı integrali kutupsal koordinatlar kullanarak hesaplayınız:`, math`\[\iint_D e^{x^2 + y^2}\,dy\,dx\]`],
      topic: {
        title: "Kutupsal koordinatlarda iki katlı integral",
        explanation: [math`İntegrandda \(x^2 + y^2\) toplamı var (üstelik \(e^{x^2}\)'nin kartezyende ilkel fonksiyonu yok) ve \(y = \sqrt{1 - x^2}\) sınırı orijin merkezli bir çember yayıdır; bu iki özellik doğrudan kutupsal koordinatlara (\(x = r\cos\theta\), \(y = r\sin\theta\)) geçmemizi işaret eder.`, math`Kutupsal koordinatlarda bir \((r,\theta)\) hücresinin açı yönündeki kenarı \(d\theta\) değil \(r\,d\theta\) yay uzunluğuna eşittir; dolayısıyla alan elemanı \(dA = r\,dr\,d\theta\) olur ve bu \(r\) çarpanı kutupsal dönüşümün Jakobiyen'idir. Burada o \(r\) çarpanı yalnızca alanı düzeltmekle kalmaz, kartezyende çözülemeyen \(e^{x^2+y^2}\) integralini basit bir zincir kuralı tersine çevirir.`]
      },
      steps: [
        math`**\(D\) bölgesini kutupsal sınırlara çevir.** \(y = \sqrt{1 - x^2}\) eğrisi \(x^2 + y^2 = 1\) birim çemberinin \(y \ge 0\) üst yarısını verir; bu nedenle yarıçap \(0\)'dan \(1\)'e, açı ise üst yarı düzlemi tarayacak biçimde \(0\)'dan \(\pi\)'ye uzanır.
\[0 \le r \le 1, \qquad 0 \le \theta \le \pi\]`,
        math`**İntegrandı ve alan elemanını kutupsal forma yaz.** \(x^2 + y^2 = r^2\) dönüşümünü uygula ve alan elemanını Jakobiyen çarpanıyla birlikte \(dy\,dx = r\,dr\,d\theta\) olarak güncelle.
\[\iint_D e^{x^2 + y^2}\,dy\,dx = \int_0^\pi \int_0^1 e^{r^2} r\,dr\,d\theta\]`,
        math`**İç ve dış integralleri sırayla hesapla.** Jakobiyen'den gelen \(r\) çarpanı sayesinde \(e^{r^2}r\) ifadesinin \(r\)'ye göre ilkeli doğrudan \(\frac{1}{2}e^{r^2}\) olur; ardından sabit kalan sonucu \(\theta \in [0,\pi]\) üzerinde entegre et.
\[\int_0^1 e^{r^2} r\,dr = \left[\frac{1}{2}e^{r^2}\right]_0^1 = \frac{e - 1}{2}\]
\[\int_0^\pi \frac{e - 1}{2}\,d\theta = \left[\frac{e - 1}{2}\theta\right]_0^\pi = \frac{\pi(e - 1)}{2}\]`,
        math`**Sık yapılan hata.** Alan elemanındaki \(r\) çarpanını unutup \(\int_0^1 e^{r^2}\,dr\) integralinde takılmak, ya da üst yarım disk için \(\theta\) sınırını \([0,\pi]\) yerine tam disk gibi \([0,2\pi]\) veya çeyrek disk gibi \([0,\pi/2]\) yazmak.`
      ],
      answer: math`\(\dfrac{\pi(e - 1)}{2}\)`
    },
    {
      number: '4',
      title: "Çeyrek diskte kutupsal koordinatlarla iki katlı integral",
      vize2Group: 'kutupsal',
      module: 'polar-jacobian',
      difficulty: 'kolay',
      board: true,
      question: [math`Aşağıdaki iki katlı integrali kutupsal koordinatlara geçerek hesaplayınız:`, math`\[\int_0^1 \int_0^{\sqrt{1 - x^2}} (x^2 + y^2)\,dy\,dx\]`],
      topic: {
        title: "Kutupsal koordinatlarda iki katlı integral",
        explanation: [math`Üst sınırda \(\sqrt{1 - x^2}\) çember yayı, integrandda ise \(x^2 + y^2\) toplamı yer alıyor; kutupsal koordinatlar köklü sınırı sabit sınırlara çevirirken integrandı da tek terimli bir kuvvete indirger.`, math`Dairesel simetride kutupsal dönüşüm \(x\) ile \(y\) arasındaki köklü bağımlılığı koparıp bölgeyi \(r \in [0,1]\), \(\theta \in [0,\pi/2]\) dikdörtgenine dönüştürür. Jakobiyen'den gelen \(r\) çarpanı, orijinden uzaklaştıkça aynı \(d\theta\) açısının daha geniş bir alan taramasını (\(dA = r\,dr\,d\theta\)) doğru biçimde hesaba katar.`]
      },
      steps: [
        math`**Verilen sınırlardan bölgeyi okuyup \((r,\theta)\) aralığını belirle.** \(0 \le x \le 1\) ve \(0 \le y \le \sqrt{1 - x^2}\) eşitsizlikleri her iki koordinatın da negatif olmadığını gösterir; yani bölge birim diskin yalnızca birinci bölgedeki çeyrek parçasıdır.
\[0 \le r \le 1, \qquad 0 \le \theta \le \frac{\pi}{2}\]`,
        math`**İntegrandı ve alan elemanını kutupsal koordinatlara aktar.** \(x^2 + y^2 = r^2\) ve \(dy\,dx = r\,dr\,d\theta\) yazarak iki \(r\) çarpanını \(r^3\) şeklinde birleştir.
\[\int_0^1 \int_0^{\sqrt{1 - x^2}} (x^2 + y^2)\,dy\,dx = \int_0^{\pi/2} \int_0^1 r^2 \cdot r\,dr\,d\theta = \int_0^{\pi/2} \int_0^1 r^3\,dr\,d\theta\]`,
        math`**Önce \(r\), ardından \(\theta\) üzerinden integralleri hesapla.** İç integral sabit bir sayı üretir; bunu \([0, \pi/2]\) aralığı boyunca entegre ederek sonuca ulaş.
\[\int_0^{\pi/2} \left[\frac{r^4}{4}\right]_0^1 d\theta = \int_0^{\pi/2} \frac{1}{4}\,d\theta = \left[\frac{\theta}{4}\right]_0^{\pi/2} = \frac{\pi}{8}\]`,
        math`**Sık yapılan hata.** İntegranddan gelen \(r^2\) terimini yazıp \(dA = r\,dr\,d\theta\) içindeki ek \(r\) çarpanını unutarak \(r^3\) yerine \(r^2\) entegre etmek, ya da \(0 \le x \le 1\) alt sınırına dikkat etmeyip bölgeyi üst yarım disk (\(0 \le \theta \le \pi\)) almak.`
      ],
      answer: math`\(\dfrac{\pi}{8}\)`
    },
    {
      number: '5',
      title: "Üçgen bölgede değişken dönüşümüyle iki katlı integral",
      vize2Group: 'jakobiyen',
      module: 'polar-jacobian',
      difficulty: 'orta',
      board: true,
      question: [math`\(D\) bölgesi \(x = 0\), \(y = 0\) ve \(x + y = 1\) doğrularıyla sınırlı olmak üzere \(u = x\), \(v = x + y\) dönüşümünü kullanarak aşağıdaki integrali hesaplayınız:`, math`\[\iint_D e^{\frac{x}{x + y}}\,dx\,dy\]`],
      topic: {
        title: "İki katlı integrallerde değişken dönüşümü",
        explanation: [math`İntegranddaki \(e^{\frac{x}{x+y}}\) üssünde paydada \(x + y\) toplamı olduğu için kartezyende doğrudan ilkel fonksiyon alınamaz; \(u = x\) ve \(v = x + y\) dönüşümü üssü \(u/v\) haline getirip \(v\) sabitken \(u\)'ya göre temel bir üstel integral oluşturur.`, math`Bu dönüşüm geometrik olarak bir kesme (shear) hareketidir; üçgenin taban ve yüksekliğini koruduğu için alan değişmez ve Jakobiyen \(|J| = 1\) çıkar. Dönüşümün asıl gücü bölgeyi dikdörtgen yapmak değil, paydadaki \(x + y\)'yi tek bir dış değişkene (\(v\)) atayıp iç integrali \(e^{u/v}\) şeklinde çözülebilir kılmaktır.`]
      },
      steps: [
        math`**Ters dönüşümü yaz ve Jakobiyen determinantını bul.** Alan elemanını \(dx\,dy = |J(u,v)|\,du\,dv\) olarak güncellemek için önce \(x\) ve \(y\)'yi \((u,v)\) cinsinden çöz, sonra \(2 \times 2\) Jakobiyen determinantını hesapla.
\[x = u, \qquad y = v - u\]
\[J(u,v) = \frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 1 & 0 \\ -1 & 1 \end{vmatrix} = 1 \implies |J(u,v)| = 1\]`,
        math`**\(D\) sınırlarını \(uv\)-düzlemine aktar.** Üçgenin her kenar denklemini \(u\) ve \(v\) cinsinden yeniden yazarak yeni \(G\) bölgesinin sınırlarını çıkar.
\[x = 0 \implies u = 0, \qquad y = 0 \implies v = u, \qquad x + y = 1 \implies v = 1\]
\[G = \{(u,v) : 0 \le v \le 1,\ 0 \le u \le v\}\]`,
        math`**İntegrali \((u,v)\) değişkenlerinde kur ve iç integrali \(u\)'ya göre al.** \(e^{u/v}\) üssünde \(u\) payda değil pay kısmında olduğundan iç integral \(u\)'ya göre alınmalıdır; \(v\) sabit tutulurken \(e^{u/v}\)'nin \(u\)'ya göre ilkeli \(v e^{u/v}\) olur.
\[\iint_D e^{\frac{x}{x + y}}\,dx\,dy = \int_0^1 \int_0^v e^{u/v} \cdot 1\,du\,dv = \int_0^1 \left[v e^{u/v}\right]_0^v dv = \int_0^1 v(e - 1)\,dv\]`,
        math`**Dış integrali \(v\) üzerinden tamamla.** \((e - 1)\) sabitini integral dışına alıp basit kuvvet integralini hesapla.
\[(e - 1)\int_0^1 v\,dv = (e - 1)\left[\frac{v^2}{2}\right]_0^1 = \frac{e - 1}{2}\]`,
        math`**Sık yapılan hata.** İntegrasyon sırasını \(dv\,du\) alıp \(\int_u^1 e^{u/v}\,dv\) gibi kapalı formu olmayan bir iç integralle uğraşmak, ya da \(e^{u/v}\)'nin \(u\)'ya göre ilkelinde \(v\) çarpanı yerine yanlışlıkla \(\frac{1}{v}\) yazmak.`
      ],
      answer: math`\(\dfrac{e - 1}{2}\)`
    },
    {
      number: '6',
      title: "Paralelkenar bölgede değişken dönüşümüyle iki katlı integral",
      vize2Group: 'jakobiyen',
      module: 'polar-jacobian',
      difficulty: 'orta',
      board: true,
      question: [math`\(u = \dfrac{2x - y}{2}\) ve \(v = \dfrac{y}{2}\) dönüşümünü uygulayarak aşağıdaki integrali hesaplayınız:`, math`\[\int_0^4 \int_{y/2}^{y/2 + 1} \frac{2x - y}{2}\,dx\,dy\]`],
      topic: {
        title: "İki katlı integrallerde değişken dönüşümü",
        explanation: [math`İç sınırlar \(x - \frac{y}{2} = 0\) ve \(x - \frac{y}{2} = 1\) paralel doğrularını tanımlıyor, integrand da aynı \(\frac{2x - y}{2} = x - \frac{y}{2}\) kombinasyonudur; \(u = \frac{2x - y}{2}\) ve \(v = \frac{y}{2}\) dönüşümü bu paralelkenarı sabit sınırlı bir dikdörtgene dönüştürür.`, math`Doğrusal dönüşüm \(xy\)-düzlemindeki eğik paralelkenarı \(uv\)-düzleminde eksenlere paralel bir dikdörtgene düzleştirirken alanını sabit bir oranda değiştirir. Orijinal paralelkenarın alanı \(1 \times 4 = 4\), yeni \(G = [0,1] \times [0,2]\) dikdörtgeninin alanı ise \(2\)'dir; Jakobiyen'in \(|J| = 2\) çıkması tam olarak bu alan sıkışmasını geri ölçekler.`]
      },
      steps: [
        math`**Ters dönüşümü bul ve Jakobiyen'i hesapla.** Alan ölçek çarpanını görmek için \(x\) ve \(y\)'yi \((u,v)\) cinsinden yazıp \(\frac{\partial(x,y)}{\partial(u,v)}\) determinantını hesapla.
\[v = \frac{y}{2} \implies y = 2v, \qquad u = x - v \implies x = u + v\]
\[J(u,v) = \frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 1 & 1 \\ 0 & 2 \end{vmatrix} = 2 \implies |J(u,v)| = 2\]`,
        math`**Dört sınır doğrusunu \(uv\)-düzlemine taşı.** Verilen integraldeki alt ve üst sınırları \(u\) ve \(v\) cinsinden ifade et; tüm sınırlar sabit sayıya döndüğünden yeni \(G\) bölgesi bir dikdörtgen olur.
\[y = 0 \implies v = 0, \qquad y = 4 \implies v = 2\]
\[x = \frac{y}{2} \implies u = 0, \qquad x = \frac{y}{2} + 1 \implies u = 1 \implies G = [0,1] \times [0,2]\]`,
        math`**İntegrali \(|J(u,v)| = 2\) çarpanıyla yeni değişkenlerde kur.** İntegrandı \(u\) olarak, alan elemanını da \(dx\,dy = 2\,dv\,du\) olarak yazıp \(G\) dikdörtgeni üzerinde düzenle.
\[\int_0^4 \int_{y/2}^{y/2 + 1} \frac{2x - y}{2}\,dx\,dy = \int_0^1 \int_0^2 u \cdot 2\,dv\,du = \int_0^1 \int_0^2 2u\,dv\,du\]`,
        math`**İç ve dış integralleri hesapla.** Sınırlar sabit olduğundan önce \(v \in [0,2]\), sonra \(u \in [0,1]\) integralini sırayla al.
\[\int_0^1 \left[2uv\right]_0^2 du = \int_0^1 4u\,du = \left[2u^2\right]_0^1 = 2\]`,
        math`**Sık yapılan hata.** \(\frac{\partial(u,v)}{\partial(x,y)} = \frac{1}{2}\) ile \(\frac{\partial(x,y)}{\partial(u,v)} = 2\) determinantlarını karıştırıp integrali \(2\) yerine \(\frac{1}{2}\) ile çarpmak, ya da \(v = \frac{y}{2}\) değişimini unutup \(v\) sınırlarını \(y\) gibi \([0,4]\) bırakmak.`
      ],
      answer: math`\(2\)`
    },
    {
      number: '7',
      title: "Doğrusal dönüşümle iki katlı integral",
      vize2Group: 'jakobiyen',
      module: 'polar-jacobian',
      difficulty: 'zor',
      board: true,
      question: [math`\(u = x + y\) ve \(v = y - 2x\) dönüşümünü kullanarak aşağıdaki iki katlı integrali hesaplayınız:`, math`\[\int_0^1 \int_0^{1 - x} \sqrt{x + y}\,(y - 2x)^2\,dy\,dx\]`],
      topic: {
        title: "İki katlı integrallerde değişken dönüşümü",
        explanation: [math`İntegrandda \(\sqrt{x + y}\) ve \((y - 2x)^2\) kombinasyonları çarpım halinde, üst sınırda da \(x + y = 1\) doğrusu var; \(u = x + y\) ve \(v = y - 2x\) dönüşümü karekök içini tek değişkene indirip integrandı \(u^{1/2}v^2\) çarpımına ayırır.`, math`Doğrusal dönüşüm yalnızca eğik \(x + y = 1\) sınırını dikey \(u = 1\) doğrusuna çevirmekle kalmaz, integrandı da iç ve dış değişkenlerde ayrılabilir \(u^{1/2}v^2\) kuvvetlerine dönüştürür. \(uv\)-düzlemindeki yeni \(G\) üçgeninin alanı orijinal \(D\) üçgeninin \(3\) katı olduğu için \(|J| = \frac{1}{3}\) çarpanı bu genişlemeyi telafi ederek gerçek integral değerini korur.`]
      },
      steps: [
        math`**Ters dönüşümü çöz ve Jakobiyen determinantını hesapla.** Verilen iki doğrusal denklemden \(x\) ve \(y\)'yi çekerek hem sınırları taşımaya hem de \(|J(u,v)|\) alan çarpanını bulmaya hazırlan.
\[u - v = 3x \implies x = \frac{u - v}{3}, \qquad 2u + v = 3y \implies y = \frac{2u + v}{3}\]
\[J(u,v) = \frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} \frac{1}{3} & -\frac{1}{3} \\ \frac{2}{3} & \frac{1}{3} \end{vmatrix} = \frac{1}{9} + \frac{2}{9} = \frac{1}{3}\]`,
        math`**\(D\) üçgeninin sınırlarını \(uv\)-düzlemine aktar.** Orijinal üçgenin \(x = 0\), \(y = 0\) ve \(y = 1 - x\) kenarlarını ters dönüşümle \(u\) ve \(v\) cinsinden yaz; \(x \ge 0\) ve \(y \ge 0\) koşulları \(v\)'nin \(-2u\) ile \(u\) arasında kaldığını verir.
\[x = 0 \implies v = u, \qquad y = 0 \implies v = -2u, \qquad y = 1 - x \implies u = 1\]
\[G = \{(u,v) : 0 \le u \le 1,\ -2u \le v \le u\}\]`,
        math`**İntegrali dönüştür ve iç integrali \(v\)'ye göre hesapla.** \(\sqrt{x + y} = u^{1/2}\), \((y - 2x)^2 = v^2\) ve \(|J| = \frac{1}{3}\) çarpanını yerleştirip önce \(v \in [-2u, u]\) integralini al; alt sınırdaki \((-2u)^3 = -8u^3\) işaretine dikkat et.
\[I = \frac{1}{3}\int_0^1 \int_{-2u}^u u^{1/2} v^2\,dv\,du = \frac{1}{3}\int_0^1 u^{1/2}\left[\frac{v^3}{3}\right]_{-2u}^u du = \frac{1}{3}\int_0^1 u^{1/2}\left(\frac{u^3}{3} + \frac{8u^3}{3}\right)du\]`,
        math`**Üsleri birleştirip \(u\) üzerinden dış integrali hesapla.** Parantez içi \(\frac{9u^3}{3} = 3u^3\) olur ve baştaki \(\frac{1}{3}\) ile sadeleşir; kalan tek kuvvet integralini tamamla.
\[I = \frac{1}{3}\int_0^1 3u^{7/2}\,du = \int_0^1 u^{7/2}\,du = \left[\frac{2}{9}u^{9/2}\right]_0^1 = \frac{2}{9}\]`,
        math`**Sık yapılan hata.** Alt sınır \(v = -2u\) yerine koyulurken \((-2u)^3 = -8u^3\) eksisini çıkarma işlemiyle birleştirmeyi unutup \(\frac{u^3}{3} - \frac{8u^3}{3}\) yazmak, ya da \(v\)'nin alt ve üst sınırını ters koyup (\(\int_u^{-2u}\)) pozitif bir integranddan negatif sonuç elde etmek.`
      ],
      answer: math`\(\dfrac{2}{9}\)`
    },
    {
      number: '1',
      title: 'Orijinin z = xy + 1 yüzeyine uzaklığı',
      vize2Group: 'ekstremum',
      module: 'extrema',
      difficulty: 'orta',
      vize2: true,
      question: [math`Orijinin \(z = xy + 1\) yüzeyine olan uzaklığını bulunuz.`],
      topic: {
        title: 'Uzaklığı iki değişkenli fonksiyon olarak minimize etmek',
        explanation: [
          math`Yüzeydeki bir nokta \(P(x,y,xy+1)\) biçimindedir. Orijine uzaklık \(d=\sqrt{x^2+y^2+z^2}\) olur. Karekök artan bir fonksiyon olduğu için \(d\)'yi küçültmek ile \(d^2\)'yi küçültmek aynı noktayı verir. Bu yüzden kökten kurtulup \(f(x,y)=d^2\) fonksiyonunun minimumunu ararız.`,
          math`Minimum adayları \(f_x=0\) ve \(f_y=0\) sisteminin çözümleri, yani kritik noktalardır. Sistem simetrik olduğu için iki denklemi birbirinden çıkarmak işi çarpanlara ayırmaya indirger.`
        ]
      },
      steps: [
        math`**Uzaklığın karesini tek değişkenli hâle getir.** \(z=xy+1\) yerine konunca \(d^2\) yalnızca \(x\) ve \(y\)'ye bağlı kalır.
\[d=\sqrt{x^2+y^2+z^2}=\sqrt{x^2+y^2+(xy+1)^2},\qquad f(x,y)=x^2+y^2+(xy+1)^2.\]`,
        math`**Kısmi türevleri sıfıra eşitle.** Zincir kuralıyla \((xy+1)^2\)'nin \(x\)'e göre türevi \(2y(xy+1)\) olur. Her iki denklemi 2'ye bölerek sadeleştir.
\[f_x=2x+2y(xy+1)=0\ \Longrightarrow\ x+xy^2+y=0\quad(1)\]
\[f_y=2y+2x(xy+1)=0\ \Longrightarrow\ y+x^2y+x=0\quad(2)\]`,
        math`**İki denklemi çıkar ve çarpanlara ayır.** \((1)-(2)\) işleminde \(x+y\) terimleri sadeleşir.
\[xy^2-x^2y=0\ \Longrightarrow\ xy(y-x)=0.\]
**i) \(xy=0\):** \(x=0\) ise (1)'den \(y=0\); \(y=0\) ise (1)'den \(x=0\) çıkar.
**ii) \(y=x\):** (1) denklemi \(x+x^3+x=x(x^2+2)=0\) olur. \(x^2+2>0\) olduğundan tek çözüm \(x=0\), dolayısıyla \(y=0\).
Tek kritik nokta \((0,0)\)'dır.`,
        math`**Yüzeydeki noktayı ve uzaklığı bul.** \((0,0)\) için \(z=0\cdot0+1=1\), yani en yakın nokta \(P(0,0,1)\).
\[d=\sqrt{0^2+0^2+1^2}=1.\]`,
        math`**Bunun gerçekten minimum olduğunu kontrol et.** Parantezi açıp düzenle:
\[f(x,y)=x^2+2xy+y^2+x^2y^2+1=(x+y)^2+(xy)^2+1\ \ge\ 1.\]
Eşitlik yalnızca \(x+y=0\) ve \(xy=0\), yani \((0,0)\) noktasında sağlanır. Dolayısıyla \(d^2\)'nin en küçük değeri 1'dir. (İkinci türev testi de \(f_{xx}=f_{yy}=4\), \(f_{xy}=2\) ile \(B^2-AC=4-16<0,\ A>0\) verip yerel minimumu doğrular.)`,
        math`**Sık yapılan hata.** Kökün türevini alıp uğraşmak, ya da \(xy(y-x)=0\) denkleminde \(y=x\) dalını unutmak. Kare almak uzaklığı değiştirmez ama hesabı çok kısaltır; sonunda kökü almayı unutma.`
      ],
      answer: math`En yakın nokta \(P(0,0,1)\) ve uzaklık \(d=1\).`
    },
    {
      number: '2',
      title: 'Sıra değiştirme: e^(cos x) integrali',
      vize2Group: 'sira',
      module: 'double-integrals',
      difficulty: 'orta',
      vize2: true,
      question: [math`\[\int_0^1\int_{\arcsin y}^{\pi/2} e^{\cos x}\,dx\,dy=\ ?\]`],
      topic: {
        title: 'İntegrasyon sırasını değiştirme',
        explanation: [
          math`\(e^{\cos x}\) fonksiyonunun \(x\)'e göre elemanter ilkeli yoktur; verilen sırada iç integral hesaplanamaz. Bölgeyi çizip sırayı \(dy\,dx\)'e çevirince iç integral \(y\)'ye göre olur ve \(e^{\cos x}\) sabit gibi davranır. Dışarıda kalan \(\sin x\,e^{\cos x}\) ise tam bir zincir kuralı türevidir.`,
          math`Sıra değiştirirken integrandı değil, yalnızca \(D\) bölgesinin tarifini değiştiririz. Önce eşitsizlikleri yaz, sınır eğrilerini diğer değişken cinsinden çöz, sonra bölgeyi diğer yönden dilimle.`
        ]
      },
      steps: [
        math`**Bölgeyi eşitsizliklerle yaz.**
\[D:\ 0\le y\le1,\qquad \arcsin y\le x\le\frac{\pi}{2}.\]
Sol sınır \(x=\arcsin y\) eğrisi, \(y=\sin x\) eğrisiyle aynıdır. Yani \(D\), \(0\le x\le\pi/2\) aralığında \(y=\sin x\) eğrisinin altında ve \(x\) ekseninin üstünde kalan bölgedir.`,
        math`**Dikey dilimlerle yeniden tarif et.** Sabit bir \(x\in[0,\pi/2]\) için \(y\), \(0\)'dan \(\sin x\)'e kadar gider.
\[D:\ 0\le x\le\frac{\pi}{2},\qquad 0\le y\le\sin x.\]
\[\iint_D e^{\cos x}\,dA=\int_0^{\pi/2}\int_0^{\sin x} e^{\cos x}\,dy\,dx.\]`,
        math`**İç integrali al.** \(y\)'ye göre integralde \(e^{\cos x}\) sabittir.
\[\int_0^{\sin x} e^{\cos x}\,dy=e^{\cos x}\Big[y\Big]_0^{\sin x}=\sin x\,e^{\cos x}.\]`,
        math`**Dış integrali zincir kuralının tersiyle bitir.** \((e^{\cos x})'=-\sin x\,e^{\cos x}\) olduğundan ilkel \(-e^{\cos x}\)'tir.
\[\int_0^{\pi/2}\sin x\,e^{\cos x}\,dx=-e^{\cos x}\Big|_0^{\pi/2}=-e^{0}+e^{1}=e-1.\]`,
        math`**Sık yapılan hata.** Yeni sırada üst sınırı \(\arcsin x\) yazmak. \(x=\arcsin y\) eğrisinden \(y\) çekilince \(y=\sin x\) gelir. Bir de \(\cos(\pi/2)=0\) olduğundan \(e^{\cos(\pi/2)}=e^0=1\), \(0\) değil.`
      ],
      answer: math`\(e-1\)`,
      plots: [{id: 'vize2-arcsin', caption: 'D: y = sin x eğrisinin altı, 0 ≤ x ≤ π/2. Dikey dilimler yeni sırayı (dy dx) gösterir.'}]
    },
    {
      number: '3',
      title: 'Sıra değiştirme: y / ln y integrali',
      vize2Group: 'sira',
      module: 'double-integrals',
      difficulty: 'orta',
      vize2: true,
      question: [math`\[\int_0^1\int_{e^x}^{e}\frac{y}{\ln y}\,dy\,dx=\ ?\]`],
      topic: {
        title: 'İntegrasyon sırasını değiştirme',
        explanation: [
          math`\(y/\ln y\) fonksiyonunun \(y\)'ye göre elemanter ilkeli yoktur. Sırayı \(dx\,dy\)'ye çevirince iç integral \(x\)'e göre olur ve uzunluğu \(\ln y\) çıkar. Bu \(\ln y\), integranddaki paydayı tam olarak sadeleştirir.`
        ]
      },
      steps: [
        math`**Bölgeyi yaz ve çiz.**
\[D:\ 0\le x\le1,\qquad e^x\le y\le e.\]
Alt sınır \(y=e^x\) eğrisi \((0,1)\)'den \((1,e)\)'ye çıkar, üst sınır \(y=e\) yatay doğrusudur. Bölge bu eğri ile \(y=e\) doğrusu ve \(y\) ekseni arasında kalır.`,
        math`**Yatay dilimlerle yeniden tarif et.** \(y=e^x\) eğrisinden \(x=\ln y\) çekilir. Sabit bir \(y\in[1,e]\) için \(x\), \(y\) ekseninden (\(x=0\)) eğriye (\(x=\ln y\)) kadar gider.
\[D:\ 1\le y\le e,\qquad 0\le x\le\ln y.\]
\[\int_1^{e}\int_0^{\ln y}\frac{y}{\ln y}\,dx\,dy.\]`,
        math`**İç integrali al; payda sadeleşir.**
\[\int_0^{\ln y}\frac{y}{\ln y}\,dx=\frac{y}{\ln y}\Big[x\Big]_0^{\ln y}=\frac{y}{\ln y}\cdot\ln y=y.\]`,
        math`**Dış integrali hesapla.**
\[\int_1^{e}y\,dy=\frac{y^2}{2}\Big|_1^{e}=\frac{e^2-1}{2}.\]`,
        math`**Sık yapılan hata.** Yeni sırada \(y\)'nin alt sınırını \(0\) yazmak. \(x=0\) için \(e^0=1\) olduğundan bölge \(y=1\)'den başlar. Ayrıca \(x\) sınırlarını ters çevirip \(\ln y\le x\le1\) yazmak bölgenin dışını alır.`
      ],
      answer: math`\(\dfrac{e^2-1}{2}\)`,
      plots: [{id: 'vize2-exp', caption: 'D: y = eˣ eğrisi ile y = e doğrusu arasında, 0 ≤ x ≤ 1. Yatay dilimler 0 ≤ x ≤ ln y.'}]
    },
    {
      number: '4',
      title: 'Üçgen bölgede ∬ x dA',
      vize2Group: 'bolge',
      module: 'double-integrals',
      difficulty: 'kolay',
      vize2: true,
      question: [math`\(D\) bölgesi köşeleri \((0,0)\), \((2,0)\) ve \((1,2)\) olan üçgen bölge olmak üzere \(\displaystyle\iint_D x\,dA\) integralini hesaplayınız.`],
      topic: {
        title: 'Kenar doğrularından integral sınırı kurmak',
        explanation: [
          math`Üçgende önce kenar doğrularının denklemlerini bul. Dikey dilimlerde (\(dy\,dx\)) üst kenar \(x=1\)'de kırıldığı için integral ikiye bölünür. Yatay dilimlerde (\(dx\,dy\)) sol ve sağ kenar her \(y\) için tek bir doğrudur; tek integral yeter. Hoca tahtada önce yatay dilimlerle çözdü, sonra dikey dilimli kurulumu "veya" diye yazdı.`
        ]
      },
      steps: [
        math`**Kenar doğrularını yaz.** \((0,0)\)–\((1,2)\) kenarı: \(y=2x\ \Rightarrow\ x=y/2\). \((2,0)\)–\((1,2)\) kenarı: eğim \(m=-2\), \(y=-2(x-2)=4-2x\ \Rightarrow\ x=\dfrac{4-y}{2}\).`,
        math`**Yatay dilimlerle sınırları kur.**
\[D:\ 0\le y\le2,\qquad \frac{y}{2}\le x\le\frac{4-y}{2}.\]
\[\iint_D x\,dA=\int_0^2\int_{y/2}^{(4-y)/2}x\,dx\,dy=\int_0^2\frac{x^2}{2}\bigg|_{y/2}^{(4-y)/2}dy.\]`,
        math`**İç integralin sonucunu sadeleştir.**
\[\frac12\left(\frac{(4-y)^2}{4}-\frac{y^2}{4}\right)=\frac12\cdot\frac{16-8y+y^2-y^2}{4}=\frac12\,(4-2y).\]`,
        math`**Dış integrali hesapla.**
\[\frac12\int_0^2(4-2y)\,dy=\frac12\Big(4y-y^2\Big)\Big|_0^2=\frac12(8-4)=2.\]`,
        math`**Kontrol: dikey dilimlerle.** Üst kenar \(x=1\)'de değiştiği için iki parça:
\[\int_0^1\int_0^{2x}x\,dy\,dx+\int_1^2\int_0^{4-2x}x\,dy\,dx=\int_0^1 2x^2\,dx+\int_1^2(4x-2x^2)\,dx=\frac23+\frac43=2.\]
Ayrıca \(\iint_D x\,dA=\bar x\cdot\text{Alan}=1\cdot2=2\) (üçgenin ağırlık merkezi \(\bar x=1\), alanı \(2\)).`,
        math`**Sık yapılan hata.** Dikey dilimlerde tek integralle \(\int_0^2\int_0^{2x}\) yazmak; \(x>1\) için üst kenar \(4-2x\)'tir. Yatay dilimlerde ise \(x\) sınırlarını \(y\) cinsinden çözmeyi unutup \(2x\le\ldots\) gibi \(x\)'li sınır bırakmak.`
      ],
      answer: math`\(\displaystyle\iint_D x\,dA=2\)`,
      plots: [{id: 'vize2-triangle', caption: 'Köşeleri (0,0), (2,0), (1,2) olan üçgen. Sol kenar x = y/2, sağ kenar x = (4−y)/2.'}]
    },
    {
      number: '5',
      title: 'Sıra değiştirme: e^(x²) integrali (hoca yıldızladı)',
      vize2Group: 'sira',
      module: 'double-integrals',
      difficulty: 'orta',
      vize2: true,
      question: [math`\[\int_0^{2\sqrt{\ln3}}\int_{y/2}^{\sqrt{\ln3}} e^{x^2}\,dx\,dy=\ ?\]`],
      note: 'Hoca bu soruyu tahtada yıldızla işaretledi; sınav tipi olarak öne çıkıyor.',
      topic: {
        title: 'İntegrasyon sırasını değiştirme',
        explanation: [
          math`\(e^{x^2}\) fonksiyonunun \(x\)'e göre elemanter ilkeli yoktur. Sırayı \(dy\,dx\)'e çevirince iç integral \(y\)'ye göre olur ve uzunluğu \(2x\) çıkar. \(2x\,e^{x^2}\) ise \(e^{x^2}\)'nin türevidir. Bu üç soru aynı kalıbı izliyor: ilkeli olmayan integrand + sıra değişimi = zincir kuralı.`
        ]
      },
      steps: [
        math`**Bölgeyi yaz ve çiz.**
\[D:\ 0\le y\le2\sqrt{\ln3},\qquad \frac{y}{2}\le x\le\sqrt{\ln3}.\]
Sol sınır \(x=y/2\), yani \(y=2x\) doğrusu; sağ sınır \(x=\sqrt{\ln3}\) dikey doğrusu. Bölge köşeleri \((0,0)\), \((\sqrt{\ln3},0)\), \((\sqrt{\ln3},2\sqrt{\ln3})\) olan üçgendir.`,
        math`**Dikey dilimlerle yeniden tarif et.**
\[D:\ 0\le x\le\sqrt{\ln3},\qquad 0\le y\le2x.\]
\[\int_0^{\sqrt{\ln3}}\int_0^{2x}e^{x^2}\,dy\,dx.\]`,
        math`**İç integrali al.**
\[\int_0^{2x}e^{x^2}\,dy=e^{x^2}\Big[y\Big]_0^{2x}=2x\,e^{x^2}.\]`,
        math`**Dış integrali hesapla.** \((e^{x^2})'=2x\,e^{x^2}\).
\[\int_0^{\sqrt{\ln3}}2x\,e^{x^2}\,dx=e^{x^2}\Big|_0^{\sqrt{\ln3}}=e^{\ln3}-e^0=3-1=2.\]`,
        math`**Sık yapılan hata.** \(\left(\sqrt{\ln3}\right)^2=\ln3\) olduğunu görmeden \(e^{\sqrt{\ln3}}\) yazmak. Bir de \(y=2x\) doğrusunu \(x=2y\) diye ters okumak; \(x=y/2\) ifadesinden \(y\) çekilince \(y=2x\) gelir.`
      ],
      answer: math`\(2\)`,
      plots: [{id: 'vize2-ln3', caption: 'D: y = 2x doğrusu, x = √ln3 ve x ekseni arasındaki üçgen. Dikey dilimler 0 ≤ y ≤ 2x.'}]
    },
    {
      number: 'Örnek 1',
      title: 'Orijinin z² = xy + 4 yüzeyine uzaklığı',
      vize2Group: 'ekstremum',
      module: 'extrema',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Vize 2 · 1. soru (orijinin z = xy + 1 yüzeyine uzaklığı)',
      question: [math`Orijinin \(z^2 = xy + 4\) yüzeyine olan uzaklığını ve en yakın noktaları bulunuz.`],
      topic: {
        title: 'Bir noktanın yüzeye uzaklığı = kısıtlı minimum problemi',
        explanation: [
          math`"Uzaklık" kelimesi bir **minimum** problemi demektir: yüzeydeki sonsuz noktanın her birinin orijine uzaklığı farklıdır ve biz en küçüğünü arıyoruz. Üç değişken var ama yüzey denklemi birini diğer ikisine bağladığı için problemi iki değişkenli bir fonksiyonun ekstremumuna indirebiliriz.`,
          math`İki hile işi kolaylaştırır. Birincisi: \(\sqrt{\ }\) artan bir fonksiyon olduğu için \(d\)'yi değil \(d^2\)'yi minimize ederiz; en küçük nokta aynıdır ama türevler kökten kurtulur. İkincisi: yüzey \(z^2\) cinsinden verildiyse \(d^2\) içindeki \(z^2\)'nin yerine doğrudan koyarız; \(z\)'yi çözmeye (ve \(\pm\) ile uğraşmaya) gerek kalmaz. \(\pm\) işaretini yalnızca en sonda, noktayı yazarken hatırlarız.`
        ]
      },
      steps: [
        math`**Neyi minimize ettiğini yaz.** Yüzeydeki bir \(P(x,y,z)\) noktasının orijine uzaklığının karesi \(x^2+y^2+z^2\)'dir. Kısıt \(z^2=xy+4\) olduğundan \(z^2\)'nin yerine bunu koy:
\[f(x,y)=x^2+y^2+(xy+4)=x^2+y^2+xy+4.\]
Artık kısıt fonksiyonun içine gömüldü; serbest bir iki değişkenli minimum problemi çözüyoruz.`,
        math`**Kritik noktaları bul.** Minimum, yüzeyin "düz" olduğu yerde, yani iki kısmi türevin birlikte sıfır olduğu yerde aranır.
\[f_x=2x+y=0,\qquad f_y=2y+x=0.\]
Bu doğrusal bir sistem: ilk denklemden \(y=-2x\), ikinciye koyunca \(-4x+x=-3x=0\). Yani \(x=0\) ve \(y=0\). Tek kritik nokta \((0,0)\).`,
        math`**Bunun gerçekten minimum olduğunu göster.** Kritik nokta maksimum ya da eyer de olabilirdi; bunu kontrol etmeden cevap yazma. En temiz yol kareye tamamlamaktır:
\[x^2+xy+y^2=\left(x+\frac y2\right)^2+\frac34y^2\ \ge\ 0\ \Longrightarrow\ f(x,y)\ge4.\]
İki kare toplamı ancak ikisi de sıfırken sıfırdır, yani yalnızca \((0,0)\)'da. Bu bize yerel değil **mutlak** minimumu verir. (İkinci türev testi: \(A=2,\ B=1,\ C=2\Rightarrow B^2-AC=-3<0,\ A>0\): yerel minimum.)`,
        math`**Noktaları ve uzaklığı yaz.** \((0,0)\)'da \(z^2=0\cdot0+4=4\Rightarrow z=\pm2\). Yüzey \(z^2\) ile verildiği için \(xy\)-düzleminin hem üstünde hem altında bir yaprağı vardır; iki yaprak da orijine aynı uzaklıktadır.
\[d=\sqrt{f(0,0)}=\sqrt4=2,\qquad P_1(0,0,2),\ P_2(0,0,-2).\]`,
        math`**Sezgi.** \(x=y=0\) iken yüzey \(z=\pm2\) yüksekliğindedir. \(x\) ve \(y\)'yi sıfırdan uzaklaştırınca \(x^2+y^2\) terimi \(xy\) teriminin yapabileceği azalmadan her zaman daha hızlı büyür (kareye tamamlamada gördüğümüz bu). Bu yüzden en yakın noktalar tam olarak \(z\) ekseni üzerindedir.`,
        math`**Sık yapılan hata.** (1) \(d\)'nin kendisinin türevini alıp kesirli ifadelerle boğuşmak. (2) \(z=\sqrt{xy+4}\) yazıp alt yaprağı, yani \((0,0,-2)\)'yi kaybetmek. (3) Son adımda karekök almayı unutup \(d=4\) yazmak: \(4\), uzaklığın **karesidir**.`
      ],
      answer: math`\(d=2\); en yakın noktalar \((0,0,2)\) ve \((0,0,-2)\).`
    },
    {
      number: 'Örnek 2',
      title: 'Sıra değiştirme: e^(x³) integrali',
      vize2Group: 'sira',
      module: 'double-integrals',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Vize 2 · 5. soru (e^(x²) integrali)',
      question: [math`\[\int_0^1\int_{\sqrt y}^{1} e^{x^3}\,dx\,dy=\ ?\]`],
      topic: {
        title: 'İlkeli olmayan integrand: sırayı değiştir',
        explanation: [
          math`Verilen sırada önce \(x\)'e göre \(\int e^{x^3}dx\) almamız gerekiyor; bu integralin elemanter ilkeli **yoktur**. Sınavda böyle bir iç integral görürsen bu, hocanın "sırayı değiştir" demesidir. Sıra değişince iç integral \(y\)'ye göre olur, \(e^{x^3}\) sabit gibi davranır ve dışarıya \(y\)'nin aralık uzunluğu çarpan olarak çıkar.`,
          math`Kalıbı aklında tut: dışarı çıkan uzunluk genellikle tam ihtiyacımız olan zincir kuralı çarpanıdır. Burada uzunluk \(x^2\), ve \((e^{x^3})'=3x^2e^{x^3}\). Sıra değiştirmenin tarifi her zaman aynı: (1) eşitsizlikleri yaz, (2) bölgeyi çiz, (3) sınır eğrilerini diğer değişkene göre çöz, (4) diğer yönden dilimle.`
        ]
      },
      steps: [
        math`**Sınırlardan bölgeyi oku.** Dış integral \(y\)'nin, iç integral \(x\)'in sınırlarını verir:
\[D:\ 0\le y\le1,\qquad \sqrt y\le x\le1.\]
Sol sınır \(x=\sqrt y\); iki tarafın karesini alınca \(y=x^2\) parabolü (\(x\ge0\) kolu). Sağ sınır \(x=1\) dikey doğrusu. Her yatay çizgi parabolden başlayıp \(x=1\)'de bitiyor: bölge parabolün **altında**, \(x\) ekseni ile \(x=1\) arasında kalan "kavisli üçgen"dir.`,
        math`**Bölgeyi diğer yönden, dikey dilimlerle tarif et.** Önce \(x\)'in toplam aralığına bak: bölge \(x=0\)'dan \(x=1\)'e kadar uzanıyor. Sonra sabit bir \(x\) için dikey bir çizgi çiz: alttan \(x\) ekseninde (\(y=0\)) girip parabolde (\(y=x^2\)) çıkar.
\[D:\ 0\le x\le1,\qquad 0\le y\le x^2\ \Longrightarrow\ \int_0^1\int_0^{x^2}e^{x^3}\,dy\,dx.\]
**Kendini kontrol et:** bölgenin bir iç noktasını, örneğin \((0.8,\ 0.3)\)'ü iki tarifte de dene. Eski: \(\sqrt{0.3}\approx0.55\le0.8\le1\) ✓. Yeni: \(0\le0.3\le0.64\) ✓.`,
        math`**İç integrali al.** \(y\)'ye göre integralde \(e^{x^3}\) sabittir, sonuç "sabit \(\times\) aralık uzunluğu"dur:
\[\int_0^{x^2}e^{x^3}\,dy=e^{x^3}\Big[y\Big]_0^{x^2}=x^2e^{x^3}.\]
İşte ihtiyacımız olan \(x^2\) çarpanı geldi.`,
        math`**Dış integrali yerine koyma ile bitir.** \(u=x^3\) dersen \(du=3x^2\,dx\), yani \(x^2\,dx=du/3\); sınırlar \(x=0\to u=0\), \(x=1\to u=1\).
\[\int_0^1x^2e^{x^3}\,dx=\frac13\int_0^1e^{u}\,du=\frac13e^{u}\Big|_0^1=\frac{e-1}{3}.\]`,
        math`**Sık yapılan hata.** (1) \(\sqrt y\le x\) eşitsizliğini \(y\le\sqrt x\) diye ters çevirmek; doğrusu kare alarak \(y\le x^2\)'dir. (2) Yeni iç sınırı \(0\le y\le1\) yazmak: o zaman bölge karenin tamamı olur. (3) \(\frac13\) çarpanını unutup \(e-1\) yazmak.`
      ],
      answer: math`\(\dfrac{e-1}{3}\)`,
      plots: [{id: 'vize2p-parabola', caption: 'D: y = x² parabolünün altı, 0 ≤ x ≤ 1. Dikey dilimler yeni sırayı (dy dx) gösterir.'}]
    },
    {
      number: 'Örnek 3',
      title: 'Sıra değiştirme: sin y / y integrali',
      vize2Group: 'sira',
      module: 'double-integrals',
      difficulty: 'kolay',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Vize 2 · 3. soru (y / ln y integrali)',
      question: [math`\[\int_0^{\pi}\int_x^{\pi}\frac{\sin y}{y}\,dy\,dx=\ ?\]`],
      topic: {
        title: 'Paydayı sadeleştiren sıra değişimi',
        explanation: [
          math`\(\int\frac{\sin y}{y}\,dy\) integrali (sinüs integrali) elemanter fonksiyonlarla yazılamaz. Tahtadaki \(\frac{y}{\ln y}\) sorusunda olduğu gibi burada da çözüm, sırayı değiştirip iç integralin uzunluğunun paydayı götürmesini sağlamaktır.`,
          math`Ne zaman işe yarar? Sınır eğrisi integrandın paydasıyla "uyumlu"ysa. Burada sınır \(y=x\) doğrusu: yatay dilimde \(x\) \(0\)'dan \(y\)'ye gider, uzunluk tam olarak \(y\) olur ve paydadaki \(y\)'yi sadeleştirir.`
        ]
      },
      steps: [
        math`**Bölgeyi yaz ve çiz.**
\[D:\ 0\le x\le\pi,\qquad x\le y\le\pi.\]
\(y\ge x\), \(y=x\) doğrusunun **üstü** demektir; üstten \(y=\pi\) ile, soldan \(x=0\) ile sınırlıdır. Köşeleri \((0,0)\), \((0,\pi)\), \((\pi,\pi)\) olan bir dik üçgen.`,
        math`**Yatay dilimlerle yeniden tarif et.** Bölgede \(y\), \(0\)'dan \(\pi\)'ye kadar değişir. Sabit bir \(y\) için yatay çizgi \(y\) ekseninde (\(x=0\)) girip \(y=x\) doğrusunda, yani \(x=y\)'de çıkar.
\[D:\ 0\le y\le\pi,\qquad 0\le x\le y\ \Longrightarrow\ \int_0^{\pi}\int_0^{y}\frac{\sin y}{y}\,dx\,dy.\]`,
        math`**İç integrali al; payda sadeleşir.** \(x\)'e göre integralde \(\frac{\sin y}{y}\) sabittir:
\[\int_0^{y}\frac{\sin y}{y}\,dx=\frac{\sin y}{y}\Big[x\Big]_0^{y}=\frac{\sin y}{y}\cdot y=\sin y.\]
(\(y=0\)'da ifade tanımsız görünse de \(\frac{\sin y}{y}\to1\) olduğu için integrand sınırlıdır, sorun yok.)`,
        math`**Dış integral.**
\[\int_0^{\pi}\sin y\,dy=-\cos y\Big|_0^{\pi}=-(-1)+1=2.\]`,
        math`**Sezgi.** Sonuç, \(\sin y\) eğrisinin bir kemerinin altındaki alana eşit çıktı. Çünkü her yatay şeritte \(\frac{\sin y}{y}\) yüksekliğini \(y\) uzunluğu boyunca topladık; uzunluk ile payda birbirini götürdü.`,
        math`**Sık yapılan hata.** Bölgeyi \(y=x\) doğrusunun **altı** sanmak (\(y\ge x\) üstü demektir) ve \(x\) sınırlarını \(y\le x\le\pi\) yazmak. Bu durumda payda sadeleşmez; bu da sınırın yanlış olduğunun işaretidir.`
      ],
      answer: math`\(2\)`,
      plots: [{id: 'vize2p-sin', caption: 'D: y = x doğrusunun üstü, y = π doğrusunun altı. Yatay dilimler 0 ≤ x ≤ y.'}]
    },
    {
      number: 'Örnek 4',
      title: 'Sıra değiştirme: 1 / (x⁴ + 1) integrali',
      vize2Group: 'sira',
      module: 'double-integrals',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Vize 2 · 2. ve 5. soru (sıra değiştirince zincir kuralı)',
      question: [math`\[\int_0^{8}\int_{\sqrt[3]{y}}^{2}\frac{1}{x^4+1}\,dx\,dy=\ ?\]`],
      topic: {
        title: 'Sıra değişimi + logaritmik yerine koyma',
        explanation: [
          math`\(\int\frac{dx}{x^4+1}\) teorik olarak alınabilir ama çok uzun bir kısmi kesir hesabı ister; sınavda beklenen yol bu değildir. Sırayı değiştirince dışarı \(x^3\) çarpanı çıkar ve \(\frac{x^3}{x^4+1}\) "pay = paydanın türevi (bir sabit katı)" kalıbına girer.`,
          math`\(\int\frac{g'(x)}{g(x)}dx=\ln|g(x)|+C\) kalıbını ezberle. Sıra değiştirme sorularında dışarı çıkan çarpan neredeyse her zaman ya \(e^{g}\) için \(g'\) ya da \(\frac1g\) için \(g'\) olur.`
        ]
      },
      steps: [
        math`**Bölgeyi yaz.**
\[D:\ 0\le y\le8,\qquad \sqrt[3]y\le x\le2.\]
Sol sınır \(x=\sqrt[3]y\); küpünü alınca \(y=x^3\). Sağ sınır \(x=2\). Kontrol: \(x=2\) için \(y=2^3=8\); yani eğri, \(y\)'nin üst sınırı olan 8'e tam \(x=2\)'de ulaşıyor. Bölge \(0\le x\le2\) aralığında \(y=x^3\) eğrisinin **altındadır**.`,
        math`**Dikey dilimlerle yeniden tarif et.** Sabit \(x\in[0,2]\) için dikey çizgi \(y=0\)'dan girip \(y=x^3\)'te çıkar.
\[D:\ 0\le x\le2,\qquad 0\le y\le x^3\ \Longrightarrow\ \int_0^{2}\int_0^{x^3}\frac{dy\,dx}{x^4+1}.\]`,
        math`**İç integral.** \(y\)'ye göre \(\frac1{x^4+1}\) sabittir:
\[\int_0^{x^3}\frac{dy}{x^4+1}=\frac{x^3}{x^4+1}.\]`,
        math`**Dış integrali yerine koyma ile bitir.** \(u=x^4+1\Rightarrow du=4x^3\,dx\Rightarrow x^3\,dx=\frac{du}4\). Sınırlar: \(x=0\to u=1\), \(x=2\to u=17\).
\[\int_0^2\frac{x^3}{x^4+1}\,dx=\frac14\int_1^{17}\frac{du}{u}=\frac14\ln u\Big|_1^{17}=\frac14(\ln17-\ln1)=\frac14\ln17.\]`,
        math`**Sık yapılan hata.** (1) Yerine koymada sınırları da değiştirmeyi unutup \(\frac14\ln u\Big|_0^2\) yazmak. (2) \(\sqrt[3]y\le x\)'ten \(y\le x^3\) yerine \(y\ge x^3\) çıkarmak; bölgenin eğrinin üstü olduğunu sanmak. Bir iç nokta, örneğin \((1.5,\ 1)\) ile test et: \(\sqrt[3]1=1\le1.5\) ✓ ve \(1\le1.5^3\) ✓.`
      ],
      answer: math`\(\dfrac14\ln17\)`,
      plots: [{id: 'vize2p-cube', caption: 'D: y = x³ eğrisinin altı, 0 ≤ x ≤ 2 (y ekseni sıkıştırılmış ölçekte). Dikey dilimler 0 ≤ y ≤ x³.'}]
    },
    {
      number: 'Örnek 5',
      title: 'Üçgen bölgede ∬ xy dA',
      vize2Group: 'bolge',
      module: 'double-integrals',
      difficulty: 'kolay',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Vize 2 · 4. soru (üçgende ∬ x dA)',
      question: [math`\(D\) köşeleri \((0,0)\), \((2,0)\) ve \((1,1)\) olan üçgen bölge olmak üzere \(\displaystyle\iint_D xy\,dA\) integralini hesaplayınız.`],
      topic: {
        title: 'Köşeleri verilen bölgede doğru dilim yönünü seçmek',
        explanation: [
          math`Köşeleri verilen bir üçgende ilk iş kenar doğrularını yazmak, ikinci iş dilim yönünü seçmektir. Kural: dilimin iki ucu bölge boyunca **tek bir formülle** ifade edilebiliyorsa o yön tek integral verir. Bu üçgende tepe noktası \(x=1\)'de olduğundan dikey dilimin üst ucu orada kırılır (iki integral gerekir); yatay dilimin sol ve sağ ucu ise hep aynı iki doğrudadır (tek integral yeter).`,
          math`Seçtiğin yöndeki her sınırı **diğer değişken cinsinden** yazmalısın: yatay dilimde \(x\)-sınırları \(y\)'nin fonksiyonu olur. Bunun için kenar denklemlerini \(x\)'e göre çözersin.`
        ]
      },
      steps: [
        math`**Kenar doğrularını yaz ve \(x\)'e göre çöz.** \((0,0)\)–\((1,1)\) kenarı: \(y=x\Rightarrow x=y\). \((2,0)\)–\((1,1)\) kenarı: eğim \(\frac{1-0}{1-2}=-1\), denklem \(y=-(x-2)=2-x\Rightarrow x=2-y\). Taban \(y=0\).`,
        math`**Yatay dilimlerle sınırları kur.** \(y\), tabandan (0) tepeye (1) kadar gider. Sabit \(y\) için yatay çizgi soldaki \(x=y\) kenarından girip sağdaki \(x=2-y\) kenarından çıkar.
\[D:\ 0\le y\le1,\qquad y\le x\le2-y.\]`,
        math`**İç integrali \(x\)'e göre al.** \(y\) sabit, \(\int x\,dx=\frac{x^2}2\):
\[\int_y^{2-y}xy\,dx=y\cdot\frac{(2-y)^2-y^2}{2}=y\cdot\frac{4-4y}{2}=2y-2y^2.\]
\((2-y)^2-y^2\) bir kare farkıdır: \((2-y-y)(2-y+y)=2(2-2y)\). Açmadan sadeleştirmek hata riskini azaltır.`,
        math`**Dış integrali al.**
\[\int_0^1(2y-2y^2)\,dy=\Big(y^2-\frac23y^3\Big)\Big|_0^1=1-\frac23=\frac13.\]`,
        math`**Kontrol: dikey dilimlerle.** Üst kenar \(x=1\)'de \(y=x\)'ten \(y=2-x\)'e değiştiği için bölgeyi ikiye böl:
\[\int_0^1\int_0^{x}xy\,dy\,dx+\int_1^2\int_0^{2-x}xy\,dy\,dx=\int_0^1\frac{x^3}2dx+\int_1^2\frac{x(2-x)^2}2dx=\frac18+\frac5{24}=\frac13.\]
Aynı sonuç çıktı. Yatay dilimlerin neden daha kısa olduğu burada açıkça görülüyor.`,
        math`**Sık yapılan hata.** Dikey dilimlerde tek integralle \(\int_0^2\int_0^{x}\) yazmak: \(x>1\) için üst kenar artık \(y=x\) değil \(y=2-x\)'tir. Ayrıca yatay dilimde sınırları \(x\) cinsinden bırakmak (\(0\le x\le2\)) bölgeyi dikdörtgene çevirir.`
      ],
      answer: math`\(\dfrac13\)`,
      plots: [{id: 'vize2p-triangle', caption: 'Köşeleri (0,0), (2,0), (1,1) olan üçgen. Sol kenar x = y, sağ kenar x = 2 − y.'}]
    },
    {
      number: 'Örnek 6',
      title: 'Alan: y = x² ile y = x + 2 arası',
      vize2Group: 'alan',
      module: 'double-integrals',
      difficulty: 'kolay',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Hocanın 2. vize başlığı: Alan',
      question: [math`\(y=x^2\) parabolü ile \(y=x+2\) doğrusu arasında kalan bölgenin alanını iki katlı integralle bulunuz.`],
      topic: {
        title: 'İki katlı integralle alan',
        explanation: [
          math`Bir bölgenin alanı, integrandı 1 olan iki katlı integraldir: \(A(D)=\iint_D 1\,dA\). Sezgisi şu: \(z=1\) yüksekliğindeki düz bir "çatının" altındaki hacim sayısal olarak taban alanına eşittir.`,
          math`Pratikte iç integral her zaman "üst eğri \(-\) alt eğri" verir, yani Matematik 1'deki eğriler arası alan formülüne geri döneriz. İki katlı yazmanın faydası, sınavda sınırları sistematik kurmaktır: önce kesişim noktaları (dış sınırlar), sonra hangi eğrinin üstte olduğu (iç sınırlar).`
        ]
      },
      steps: [
        math`**Kesişim noktalarını bul; bunlar dış sınırlardır.** İki eğriyi eşitle:
\[x^2=x+2\ \Rightarrow\ x^2-x-2=0\ \Rightarrow\ (x-2)(x+1)=0\ \Rightarrow\ x=-1,\ x=2.\]
Noktalar \((-1,1)\) ve \((2,4)\).`,
        math`**Hangi eğrinin üstte olduğunu test et.** Aralıktan bir değer seç, örneğin \(x=0\): doğru \(y=2\), parabol \(y=0\). Doğru üstte. Bu iç sınırları belirler:
\[D:\ -1\le x\le2,\qquad x^2\le y\le x+2.\]`,
        math`**Alanı integral olarak yaz ve iç integrali al.**
\[A=\int_{-1}^{2}\int_{x^2}^{x+2}1\,dy\,dx=\int_{-1}^{2}\big[(x+2)-x^2\big]\,dx.\]
İç integral tam olarak "üst \(-\) alt" farkını verdi.`,
        math`**Dış integrali hesapla.** İlkel \(F(x)=\frac{x^2}2+2x-\frac{x^3}3\).
\[F(2)=2+4-\frac83=\frac{10}3,\qquad F(-1)=\frac12-2+\frac13=-\frac76,\]
\[A=F(2)-F(-1)=\frac{10}3+\frac76=\frac{20+7}{6}=\frac92.\]`,
        math`**Kontrol.** Parabol ile doğru arasındaki alan için hazır formül \(A=\frac{|a|\,(x_2-x_1)^3}{6}\)'dır (\(a\): farkın baş katsayısı). Burada \(\frac{1\cdot3^3}{6}=\frac{27}6=\frac92\) ✓.`,
        math`**Sık yapılan hata.** (1) Alt sınırdaki \(F(-1)\)'i hesaplarken işaret kaybetmek; negatif sayıların kuvvetlerini parantezle yaz. (2) Üst ve alt eğriyi karıştırıp negatif alan bulmak: alan asla negatif olamaz, negatif çıktıysa sınırları ters kurmuşsundur.`
      ],
      answer: math`\(A=\dfrac92\)`,
      plots: [{id: 'vize2p-area', caption: 'D: y = x² parabolü (alt) ile y = x + 2 doğrusu (üst) arasında, −1 ≤ x ≤ 2.'}]
    },
    {
      number: 'Örnek 7',
      title: 'Hacim: z = 6 − 2x − 3y düzleminin altı (I. bölge)',
      vize2Group: 'hacim',
      module: 'double-integrals',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Hocanın 2. vize başlığı: Hacim',
      question: [math`Birinci sekizde birlik bölgede \(z=6-2x-3y\) düzlemi ile koordinat düzlemleri arasında kalan cismin hacmini bulunuz.`],
      topic: {
        title: 'İki katlı integralle hacim',
        explanation: [
          math`Bir yüzeyin altında, \(xy\)-düzleminin üstünde kalan cismin hacmi \(V=\iint_D f(x,y)\,dA\)'dır; burada \(f\) üst yüzeyin yüksekliği, \(D\) ise cismin \(xy\)-düzlemindeki **gölgesi** (tabanı)'dır. Her küçük \(dA\) parçasının üstüne \(f\) yüksekliğinde ince bir sütun dikip bütün sütunları topluyoruz.`,
          math`Hacim sorularında asıl iş tabanı bulmaktır. "Koordinat düzlemleri ile arasında" ifadesi \(x\ge0,\ y\ge0,\ z\ge0\) demektir. \(z\ge0\) koşulu, yani \(f(x,y)\ge0\), tabanın dış sınırını verir: tavan yere değdiği yerde (\(z=0\)) cisim biter.`
        ]
      },
      steps: [
        math`**Tabanı bul: tavanın yere değdiği çizgi.** \(z=0\) koy: \(6-2x-3y=0\Rightarrow 2x+3y=6\). Bu doğru eksenleri \(x=3\) ve \(y=2\)'de keser. \(x\ge0,\ y\ge0\) ile birlikte taban, köşeleri \((0,0),(3,0),(0,2)\) olan üçgendir.
\[D:\ 0\le x\le3,\qquad 0\le y\le\frac{6-2x}3.\]`,
        math`**Hacmi integral olarak yaz.**
\[V=\int_0^3\int_0^{(6-2x)/3}(6-2x-3y)\,dy\,dx.\]`,
        math`**İç integrali al; kısaltma kullan.** \(x\) sabitken \(a=6-2x\) bir sabittir. Böylece hem integrand \(a-3y\) hem üst sınır \(a/3\) olur ve hesap temizleşir:
\[\int_0^{a/3}(a-3y)\,dy=\Big(ay-\frac32y^2\Big)\Big|_0^{a/3}=\frac{a^2}3-\frac32\cdot\frac{a^2}9=\frac{a^2}3-\frac{a^2}6=\frac{a^2}6=\frac{(6-2x)^2}{6}.\]
Bu ifade, \(x\) sabitken cismi kesen dik üçgen dilimin alanıdır.`,
        math`**Dış integrali yerine koyma ile al.** \(u=6-2x\Rightarrow dx=-\frac{du}2\); \(x=0\to u=6\), \(x=3\to u=0\). Eksi işaret sınırları ters çevirir:
\[V=\int_0^3\frac{(6-2x)^2}{6}\,dx=\frac16\cdot\frac12\int_0^6u^2\,du=\frac1{12}\cdot\frac{6^3}{3}=\frac{72}{12}=6.\]`,
        math`**Kontrol: geometri.** Cisim, eksen kesimleri \(3,\ 2,\ 6\) olan bir dört yüzlüdür; hacmi \(\frac16\cdot3\cdot2\cdot6=6\) ✓. Sınavda bu kontrol bir dakika sürer ve hesap hatasını yakalar.`,
        math`**Sık yapılan hata.** (1) Tabanı dikdörtgen \([0,3]\times[0,2]\) almak; bu, tavanın negatif olduğu (yerin altına indiği) bölgeyi de katar. (2) İç sınırı \(y\le6-2x\) yazıp 3'e bölmeyi unutmak: \(2x+3y=6\)'dan \(y=\frac{6-2x}3\).`
      ],
      answer: math`\(V=6\)`,
      plots: [{id: 'vize2p-base', caption: 'Cismin tabanı (gölgesi): 2x + 3y = 6 doğrusu ve eksenler arasındaki üçgen. Her noktada sütun yüksekliği z = 6 − 2x − 3y.'}]
    },
    {
      number: 'Örnek 8',
      title: 'Ortalama değer: f = xy, y = x² ile y = √x arası',
      vize2Group: 'ortalama',
      module: 'double-integrals',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Hocanın 2. vize başlığı: Ortalama değer',
      question: [math`\(D\), \(y=x^2\) ve \(y=\sqrt x\) eğrileriyle sınırlı bölge olmak üzere \(f(x,y)=xy\) fonksiyonunun \(D\) üzerindeki ortalama değerini bulunuz.`],
      topic: {
        title: 'Bir fonksiyonun bölge üzerindeki ortalama değeri',
        explanation: [
          math`Tek değişkende ortalama \(\frac1{b-a}\int_a^bf\,dx\) idi: toplamı uzunluğa böleriz. İki değişkende uzunluğun yerini alan alır:
\[f_{\text{ort}}=\frac{1}{A(D)}\iint_D f\,dA,\qquad A(D)=\iint_D1\,dA.\]`,
          math`Geometrik anlamı: \(f\)'nin altındaki hacmi, tabanı \(D\) olan ve aynı hacme sahip **düz tavanlı** bir kutuya dönüştürürsek kutunun yüksekliği \(f_{\text{ort}}\) olur. Yani iki ayrı integral hesaplayacağız: biri hacim (pay), biri alan (payda). İkisi aynı sınırları kullanır.`
        ]
      },
      steps: [
        math`**Bölgeyi bul.** Kesişim: \(x^2=\sqrt x\Rightarrow x^4=x\Rightarrow x(x^3-1)=0\Rightarrow x=0,\ x=1\). Hangisi üstte? \(x=\frac14\) için \(\sqrt x=\frac12\), \(x^2=\frac1{16}\); \(\sqrt x\) üstte.
\[D:\ 0\le x\le1,\qquad x^2\le y\le\sqrt x.\]`,
        math`**Paydayı, yani alanı hesapla.**
\[A=\int_0^1\int_{x^2}^{\sqrt x}dy\,dx=\int_0^1(\sqrt x-x^2)\,dx=\Big(\frac23x^{3/2}-\frac{x^3}3\Big)\Big|_0^1=\frac23-\frac13=\frac13.\]`,
        math`**Payı, yani \(f\)'nin integralini hesapla.** İç integralde \(x\) sabittir, \(\int y\,dy=\frac{y^2}2\):
\[\int_{x^2}^{\sqrt x}xy\,dy=x\cdot\frac{(\sqrt x)^2-(x^2)^2}{2}=\frac{x(x-x^4)}2=\frac{x^2-x^5}2.\]
\[\iint_D xy\,dA=\frac12\int_0^1(x^2-x^5)\,dx=\frac12\Big(\frac13-\frac16\Big)=\frac1{12}.\]`,
        math`**Böl.**
\[f_{\text{ort}}=\frac{\iint_D xy\,dA}{A(D)}=\frac{1/12}{1/3}=\frac{3}{12}=\frac14.\]`,
        math`**Mantık kontrolü.** Bölgede \(0\le x\le1,\ 0\le y\le1\) olduğu için \(0\le xy\le1\); ortalama bu aralıkta olmalı. Bölge \((0,0)\)–\((1,1)\) köşegeni etrafında simetrik ve \(xy\) köşegen üzerinde \(x^2\)'dir; \(\frac14\), \(x=\frac12\) civarındaki tipik değerle uyumludur.`,
        math`**Sık yapılan hata.** (1) Alana bölmeyi unutup \(\frac1{12}\) yazmak; soru "ortalama" diyorsa sonuçta mutlaka bir bölme olmalı. (2) \((\sqrt x)^2=x\) yerine \(\sqrt x\) yazmak. (3) Alanı bölge yerine birim kare (1) sanmak.`
      ],
      answer: math`\(f_{\text{ort}}=\dfrac14\)`,
      plots: [{id: 'vize2p-avg', caption: 'D: y = x² (alt) ile y = √x (üst) arasında, 0 ≤ x ≤ 1.'}]
    },
    {
      number: 'AI S1',
      title: 'Sıra değiştirme: e^(y³) integrali',
      vize2Group: 'sira',
      module: 'double-integrals',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki e^(x²) sorusu (hoca yıldızladı)',
      question: [math`\[\int_0^{4}\int_{\sqrt x}^{2} e^{y^3}\,dy\,dx=\ ?\]`],
      topic: {
        title: 'Yıldızlı soru kalıbı: ilkeli olmayan üstel',
        explanation: [math`Hocanın yıldızladığı soruyla aynı yapı: iç integral \(\int e^{y^3}dy\) elemanter değil. Bu kez değişkenler yer değiştirmiş; ilkeli olmayan fonksiyon \(y\)'ye bağlı olduğu için sırayı \(dx\,dy\)'ye çevirip \(y\)'yi dışarı almalıyız. Dışarı çıkacak uzunluk \(y^2\), ve \(\left(e^{y^3}\right)'=3y^2e^{y^3}\). Kalıp yine tutuyor.`]
      },
      steps: [
        math`**Sınırlardan bölgeyi oku.** \(D:\ 0\le x\le4,\ \sqrt x\le y\le2\). Alt sınır \(y=\sqrt x\) eğrisi, üst sınır \(y=2\) doğrusu. \(x=4\)'te eğri \(y=2\)'ye ulaşıyor; yani bölge eğrinin **üstünde**, \(y=2\)'nin altında ve \(y\) ekseninin sağında kalan kavisli üçgendir.`,
        math`**Yatay dilimlerle yeniden tarif et.** \(y=\sqrt x\) eğrisini \(x\)'e göre çöz: \(x=y^2\). Sabit bir \(y\in[0,2]\) için yatay çizgi \(y\) ekseninden (\(x=0\)) girip eğride (\(x=y^2\)) çıkar.
\[D:\ 0\le y\le2,\qquad 0\le x\le y^2\ \Longrightarrow\ \int_0^2\int_0^{y^2}e^{y^3}\,dx\,dy.\]`,
        math`**İç integral: \(e^{y^3}\) sabit.**
\[\int_0^{y^2}e^{y^3}\,dx=y^2e^{y^3}.\]`,
        math`**Dış integral: \(u=y^3\), \(du=3y^2\,dy\).** Sınırlar \(y=0\to u=0\), \(y=2\to u=8\).
\[\int_0^2y^2e^{y^3}\,dy=\frac13\int_0^8e^u\,du=\frac{e^8-1}{3}.\]`,
        math`**Sık yapılan hata.** Yeni \(x\) sınırını \(y^2\le x\le4\) yazmak. Bu, eğrinin **sağını**, yani bölgenin dışını alır. Bir iç noktayla, örneğin \((1,\ 1.5)\) ile dene: \(\sqrt1=1\le1.5\le2\) ✓ ve \(0\le1\le1.5^2\) ✓.`
      ],
      answer: math`\(\dfrac{e^8-1}{3}\)`,
      plots: [{id: 'ai2-s1', caption: 'D: y = √x eğrisinin üstü, y = 2 doğrusunun altı. Yatay dilimler 0 ≤ x ≤ y².'}]
    },
    {
      number: 'AI S2',
      title: 'Sıra değiştirme: sin(x²) integrali',
      vize2Group: 'sira',
      module: 'double-integrals',
      difficulty: 'kolay',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki e^(x²) sorusu, doğrusal sınırlı üçgen bölge',
      question: [math`\[\int_0^{1}\int_{y}^{1}\sin\!\left(x^2\right)dx\,dy=\ ?\]`],
      topic: {
        title: 'Üçgen bölgede sıra değiştirme',
        explanation: [math`\(\int\sin(x^2)\,dx\) (Fresnel integrali) elemanter değildir. Sınır \(y=x\) doğrusu olduğu için bölge bir üçgendir; sıra değişince dışarıya \(x\) çarpanı çıkar ve \(x\sin(x^2)\), \(-\frac12\cos(x^2)\)'nin türevidir.`]
      },
      steps: [
        math`**Bölgeyi oku.** \(D:\ 0\le y\le1,\ y\le x\le1\). \(x\ge y\) demek \(y\le x\), yani \(y=x\) doğrusunun **altı**. Sağdan \(x=1\), alttan \(y=0\) ile sınırlı; köşeler \((0,0),(1,0),(1,1)\).`,
        math`**Dikey dilimlerle yeniden tarif et.** Sabit \(x\in[0,1]\) için dikey çizgi \(y=0\)'dan girip \(y=x\)'te çıkar.
\[D:\ 0\le x\le1,\qquad 0\le y\le x\ \Longrightarrow\ \int_0^1\int_0^{x}\sin(x^2)\,dy\,dx.\]`,
        math`**İç integral.**
\[\int_0^{x}\sin(x^2)\,dy=x\sin(x^2).\]`,
        math`**Dış integral: \(u=x^2\), \(du=2x\,dx\).**
\[\int_0^1x\sin(x^2)\,dx=\frac12\int_0^1\sin u\,du=\frac12\Big[-\cos u\Big]_0^1=\frac{1-\cos1}{2}.\]`,
        math`**Sık yapılan hata.** \(-\cos u\) ifadesini \(0\)'da değerlendirirken \(\cos0=1\)'i unutup sonucu \(-\frac{\cos1}{2}\) yazmak. Sonuç pozitif olmalı, çünkü \(0\le x\le1\) aralığında \(\sin(x^2)\ge0\).`
      ],
      answer: math`\(\dfrac{1-\cos1}{2}\)`,
      plots: [{id: 'ai2-s2', caption: 'D: y = x doğrusunun altı, 0 ≤ x ≤ 1. Dikey dilimler 0 ≤ y ≤ x.'}]
    },
    {
      number: 'AI S3',
      title: 'Sıra değiştirme: x³ sin(y³) integrali',
      vize2Group: 'sira',
      module: 'double-integrals',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki y / ln y sorusu (eğri sınırlı bölge, yatay dilim)',
      question: [math`\[\int_0^{1}\int_{x^2}^{1}x^3\sin\!\left(y^3\right)dy\,dx=\ ?\]`],
      topic: {
        title: 'Çarpım integrand: bir çarpan kolay, diğeri ilkelsiz',
        explanation: [math`Integrand iki çarpandan oluşuyor: \(x^3\) kolay, \(\sin(y^3)\) ise \(y\)'ye göre ilkelsiz. Sırayı değiştirince önce kolay olan \(x^3\)'ü integre ederiz; bu bize \(y\) cinsinden tam gereken \(y^2\) çarpanını üretir. Hocanın \(y/\ln y\) sorusundaki gibi, iç integralin sonucu dış integrali çözülebilir yapar.`]
      },
      steps: [
        math`**Bölgeyi oku.** \(D:\ 0\le x\le1,\ x^2\le y\le1\): \(y=x^2\) parabolünün **üstü**, \(y=1\)'in altı, \(x\ge0\).`,
        math`**Yatay dilimlerle yeniden tarif et.** \(y=x^2\Rightarrow x=\sqrt y\) (\(x\ge0\) kolu). Sabit \(y\in[0,1]\) için yatay çizgi \(x=0\)'dan \(x=\sqrt y\)'ye gider.
\[\int_0^1\int_0^{\sqrt y}x^3\sin(y^3)\,dx\,dy.\]`,
        math`**İç integral: \(\sin(y^3)\) sabit, \(x^3\)'ü integre et.**
\[\int_0^{\sqrt y}x^3\,dx\cdot\sin(y^3)=\frac{(\sqrt y)^4}{4}\sin(y^3)=\frac{y^2}{4}\sin(y^3).\]
\((\sqrt y)^4=y^2\): tam ihtiyacımız olan çarpan.`,
        math`**Dış integral: \(u=y^3\), \(du=3y^2\,dy\).**
\[\frac14\int_0^1y^2\sin(y^3)\,dy=\frac1{12}\int_0^1\sin u\,du=\frac{1-\cos1}{12}.\]`,
        math`**Sık yapılan hata.** \((\sqrt y)^4\)'ü \(y^4\) ya da \(y\) yazmak. \((\sqrt y)^4=(y^{1/2})^4=y^2\). Ayrıca \(\frac14\) ile \(\frac13\) çarpanlarını birleştirmeyi unutmak.`
      ],
      answer: math`\(\dfrac{1-\cos1}{12}\)`,
      plots: [{id: 'ai2-s3', caption: 'D: y = x² parabolünün üstü, y = 1 doğrusunun altı. Yatay dilimler 0 ≤ x ≤ √y.'}]
    },
    {
      number: 'AI S4',
      title: 'Sıra değiştirme: cos x √(1 + cos² x) integrali',
      vize2Group: 'sira',
      module: 'double-integrals',
      difficulty: 'zor',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki e^(cos x) sorusu (aynı bölge)',
      question: [math`\[\int_0^{1}\int_{\arcsin y}^{\pi/2}\cos x\,\sqrt{1+\cos^2x}\;dx\,dy=\ ?\]`],
      topic: {
        title: 'Tahtadaki arcsin bölgesi, farklı integrand',
        explanation: [math`Bölge, tahtadaki \(e^{\cos x}\) sorusunun bölgesiyle aynı: \(y=\sin x\) eğrisinin altı. Sıra değişince dışarı yine \(\sin x\) çarpanı çıkar. Bu kez integrand \(\sin x\cos x\sqrt{1+\cos^2x}\) olur; \(u=1+\cos^2x\) yerine koyması ile çözülür, çünkü \(du=-2\sin x\cos x\,dx\). Sınavda bölge aynı kalıp integrand değişebilir; bölgeyi bir kez iyi öğrenmek yeter.`]
      },
      steps: [
        math`**Bölgeyi oku.** \(D:\ 0\le y\le1,\ \arcsin y\le x\le\frac\pi2\). \(x=\arcsin y\iff y=\sin x\) (\(0\le x\le\pi/2\) aralığında). Bölge, \(y=\sin x\) eğrisinin altında, \(x\) ekseninin üstünde, \(0\le x\le\pi/2\).`,
        math`**Dikey dilimlerle yeniden tarif et.**
\[D:\ 0\le x\le\frac\pi2,\quad0\le y\le\sin x\ \Longrightarrow\ \int_0^{\pi/2}\int_0^{\sin x}\cos x\sqrt{1+\cos^2x}\,dy\,dx.\]`,
        math`**İç integral.**
\[\int_0^{\sin x}\cos x\sqrt{1+\cos^2x}\,dy=\sin x\cos x\sqrt{1+\cos^2x}.\]`,
        math`**Dış integral: \(u=1+\cos^2x\).** \(du=-2\sin x\cos x\,dx\Rightarrow\sin x\cos x\,dx=-\frac{du}2\). Sınırlar: \(x=0\to u=2\), \(x=\frac\pi2\to u=1\). Eksi işaret sınırları ters çevirir:
\[\int_0^{\pi/2}\sin x\cos x\sqrt{1+\cos^2x}\,dx=\frac12\int_1^2\sqrt u\,du=\frac12\cdot\frac23u^{3/2}\Big|_1^2=\frac{2\sqrt2-1}{3}.\]`,
        math`**Sık yapılan hata.** \((\cos^2x)'=-2\sin x\cos x\) türevindeki eksiyi kaybedip sınırları \(2\to1\) bırakmak; bu negatif sonuç verir. Pozitif integrandın integrali negatif çıkamaz. Ayrıca \(2^{3/2}=2\sqrt2\).`
      ],
      answer: math`\(\dfrac{2\sqrt2-1}{3}\)`,
      plots: [{id: 'vize2-arcsin', caption: 'Tahtadaki e^(cos x) sorusuyla aynı bölge: y = sin x eğrisinin altı, 0 ≤ x ≤ π/2.'}]
    },
    {
      number: 'AI S5',
      title: 'İki integrali tek integrale birleştirme',
      vize2Group: 'sira',
      module: 'double-integrals',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki üçgen sorusu ("veya" ile yazılan iki parçalı kurulum)',
      question: [math`Aşağıdaki toplamı integrasyon sırasını değiştirerek **tek** bir iki katlı integral olarak yazınız ve hesaplayınız:`, math`\[\int_0^{1}\int_0^{x}y\,dy\,dx+\int_1^{2}\int_0^{2-x}y\,dy\,dx.\]`],
      topic: {
        title: 'Parçalı bölgeyi birleştirmek',
        explanation: [math`Hoca üçgen sorusunda dikey dilimlerle bölgenin ikiye bölündüğünü göstermişti. Bu sorunun tersi de sınavda sık gelir: iki parça verilir, "tek integral olarak yazınız" denir. Yapılacak iş, iki parçanın bölgelerini çizip birleştirmek ve öbür yönden dilimlemektir.`]
      },
      steps: [
        math`**Her parçanın bölgesini çiz.** Birinci: \(0\le x\le1,\ 0\le y\le x\) (köşeler \((0,0),(1,0),(1,1)\)). İkinci: \(1\le x\le2,\ 0\le y\le2-x\) (köşeler \((1,0),(2,0),(1,1)\)). İkisi \(x=1\) kenarında birleşir ve köşeleri \((0,0),(2,0),(1,1)\) olan üçgeni oluşturur.`,
        math`**Birleşik bölgeyi yatay dilimlerle tarif et.** Sol kenar \(y=x\Rightarrow x=y\); sağ kenar \(y=2-x\Rightarrow x=2-y\). Yatay dilimde iki uç da tek formülle yazılır, bölme gerekmez.
\[\int_0^1\int_y^{2-y}y\,dx\,dy.\]`,
        math`**Hesapla.**
\[\int_y^{2-y}y\,dx=y(2-2y),\qquad\int_0^1(2y-2y^2)\,dy=1-\frac23=\frac13.\]`,
        math`**Kontrol: parçaları ayrı hesapla.** \(\int_0^1\frac{x^2}2dx=\frac16\) ve \(\int_1^2\frac{(2-x)^2}2dx=\frac16\); toplam \(\frac13\) ✓.`,
        math`**Sık yapılan hata.** Birleştirirken dış sınırı \(0\le y\le2\) yazmak; üçgenin tepesi \(y=1\)'dedir. Tepe noktasını iki kenar denklemini eşitleyerek bul: \(x=2-x\Rightarrow x=1,\ y=1\).`
      ],
      answer: math`\(\displaystyle\int_0^1\int_y^{2-y}y\,dx\,dy=\frac13\)`,
      plots: [{id: 'vize2p-triangle', caption: 'İki parçanın birleşimi: köşeleri (0,0), (2,0), (1,1) olan üçgen. Yatay dilimler y ≤ x ≤ 2 − y.'}]
    },
    {
      number: 'AI S6',
      vize2Group: 'sira',
      vize2: true,
      practice: true,
      title: 'Sıra değiştirme: √(x³ + 1) integrali',
      module: 'double-integrals',
      difficulty: 'orta',
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki üç sıra değiştirme sorusu; özellikle yıldızlı e^(x²) sorusu',
      question: [
        math`\[I=\int_0^{1}\int_{\sqrt y}^{1}\sqrt{x^3+1}\;dx\,dy\]`,
        math`**a)** İntegrasyon bölgesini çiziniz. **b)** İntegrasyon sırasını değiştiriniz. **c)** \(I\)'yı hesaplayınız.`
      ],
      topic: {
        title: 'Neden sıra değiştirmek zorundayız?',
        explanation: [math`\(\int\sqrt{x^3+1}\,dx\) elemanter değildir; verilen sırada iç integral alınamaz. "a) çiziniz, b) sırayı değiştiriniz" şıkları zaten yolu söylüyor. Sırayı değiştirince iç integral \(y\)'ye göre olur, dışarıya \(x^2\) çıkar ve \(x^2\sqrt{x^3+1}\), \(u=x^3+1\) ile çözülür.`]
      },
      steps: [
        math`**a) Bölgeyi çiz.** \(D:\ 0\le y\le1,\ \sqrt y\le x\le1\). \(x=\sqrt y\iff y=x^2\) (\(x\ge0\)). Her yatay çizgi parabolden girip \(x=1\)'de çıkıyor: bölge \(y=x^2\) parabolünün **altında**, \(x\) ekseni ile \(x=1\) arasında. Köşeler \((0,0)\), \((1,0)\), \((1,1)\).`,
        math`**b) Sırayı değiştir.** Dikey dilim: sabit \(x\in[0,1]\) için \(y\), \(0\)'dan \(x^2\)'ye.
\[I=\int_0^1\int_0^{x^2}\sqrt{x^3+1}\;dy\,dx.\]
Kontrol noktası \((0.8,\ 0.3)\): eski \(\sqrt{0.3}\approx0.55\le0.8\le1\) ✓, yeni \(0\le0.3\le0.64\) ✓.`,
        math`**c) İç integral.** \(\sqrt{x^3+1}\) sabit:
\[\int_0^{x^2}\sqrt{x^3+1}\,dy=x^2\sqrt{x^3+1}.\]`,
        math`**c) Dış integral.** \(u=x^3+1,\ du=3x^2dx\); \(x=0\to u=1,\ x=1\to u=2\).
\[I=\frac13\int_1^2\sqrt u\,du=\frac13\cdot\frac23u^{3/2}\Big|_1^2=\frac29\left(2\sqrt2-1\right)=\frac{4\sqrt2-2}{9}\approx0.41.\]`,
        math`**Sık yapılan hata.** \(\sqrt y\le x\)'ten \(y\ge x^2\) çıkarmak (doğrusu \(y\le x^2\)); \(u\) yerine koymasında sınırları değiştirmemek; \(2^{3/2}=2\sqrt2\) yerine \(\sqrt8\) bırakıp sadeleştirmemek (yanlış değil ama \(2\sqrt2\) yaz).`
      ],
      answer: math`\(I=\dfrac{2}{9}\left(2\sqrt2-1\right)=\dfrac{4\sqrt2-2}{9}\)`,
      plots: [{id: 'vize2p-parabola', caption: 'D: y = x² parabolünün altı, 0 ≤ x ≤ 1. Dikey dilimler yeni sırayı gösterir.'}]
    },
    {
      number: 'AI S7',
      vize2Group: 'sira',
      vize2: true,
      practice: true,
      title: 'Sıra değiştirme: 1 / ln x integrali',
      module: 'double-integrals',
      difficulty: 'orta',
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki y / ln y sorusu (alt sınır e^x, payda ln)',
      question: [
        math`\[I=\int_0^{1}\int_{e^{y}}^{e}\frac{1}{\ln x}\;dx\,dy\]`,
        math`**a)** İntegrasyon bölgesini çiziniz. **b)** İntegrasyon sırasını değiştirerek \(I\)'yı hesaplayınız.`
      ],
      topic: {
        title: 'Uzunluk paydayı götürür',
        explanation: [math`\(\int\frac{dx}{\ln x}\) (logaritmik integral) elemanter değildir. Tahtadaki \(y/\ln y\) sorusunun aynısı, \(x\) ile \(y\) yer değiştirmiş: alt sınır \(x=e^y\), yani \(y=\ln x\). Sıra değişince iç integral \(y\)'ye göre olur ve \(\int_0^{\ln x}dy=\ln x\) paydayı sadeleştirir. Geriye \(\int1\,dx\) kalır.`]
      },
      steps: [
        math`**a) Bölgeyi çiz.** \(D:\ 0\le y\le1,\ e^y\le x\le e\). Sol sınır \(x=e^y\iff y=\ln x\), sağ sınır \(x=e\). \(y=0\)'da \(x=1\), \(y=1\)'de \(x=e\). Bölge \(y=\ln x\) eğrisinin **altında**, \(x\) ekseninin üstünde, \(1\le x\le e\) aralığında.`,
        math`**b) Sırayı değiştir.** Dikey dilim: sabit \(x\in[1,e]\) için \(y\), \(0\)'dan \(\ln x\)'e.
\[I=\int_1^{e}\int_0^{\ln x}\frac{1}{\ln x}\,dy\,dx.\]
Kontrol noktası \((2,\ 0.3)\): eski \(e^{0.3}\approx1.35\le2\le e\) ✓, yeni \(0\le0.3\le\ln2\approx0.69\) ✓.`,
        math`**İç integral: payda sadeleşir.**
\[\int_0^{\ln x}\frac{dy}{\ln x}=\frac{\ln x}{\ln x}=1.\]`,
        math`**Dış integral.**
\[I=\int_1^e1\,dx=e-1.\]
Sonuç, bölgenin \(x\) yönündeki genişliği oldu; çünkü her dikey şeritte \(\frac1{\ln x}\) yüksekliği ile \(\ln x\) uzunluğu çarpılınca 1 kalıyor.`,
        math`**Sık yapılan hata.** (1) Yeni \(x\) sınırlarını \(0\le x\le e\) yazmak: \(y=0\)'da \(x=e^0=1\), bölge \(x=1\)'den başlar. (2) \(x=e^y\)'den \(y=e^x\) çıkarmak; tersi \(y=\ln x\)'tir. (3) Bölgeyi eğrinin üstü sanıp \(\ln x\le y\le1\) yazmak: o zaman payda sadeleşmez, bu da yanlış kurduğunun işaretidir.`
      ],
      answer: math`\(I=e-1\)`,
      plots: [{id: 't2-q1', caption: 'D: y = ln x (x = eʸ) eğrisinin altı, 1 ≤ x ≤ e. Dikey dilimler 0 ≤ y ≤ ln x.'}]
    },
    {
      number: 'AI A1',
      title: 'Alan: x = y² ile x = 2 − y² arası',
      vize2Group: 'alan',
      module: 'double-integrals',
      difficulty: 'kolay',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki y / ln y sorusu (x = g(y) biçiminde sınır, yatay dilim)',
      question: [math`\(x=y^2\) ve \(x=2-y^2\) eğrileri arasında kalan bölgenin alanını iki katlı integralle bulunuz.`],
      topic: {
        title: 'Sınırlar x = g(y) ise yatay dilimle',
        explanation: [math`Eğriler \(x\) cinsinden verilmişse (\(x=g(y)\)) yatay dilim doğaldır: her yatay çizgi soldaki eğriden girip sağdakinden çıkar. Dikey dilim seçseydin her iki eğri de \(y=\pm\sqrt{\ }\) biçiminde ikiye ayrılır ve bölgeyi \(x=1\)'de bölmen gerekirdi. Doğru yönü seçmek işin yarısıdır.`]
      },
      steps: [
        math`**Kesişim noktaları.** \(y^2=2-y^2\Rightarrow y^2=1\Rightarrow y=\pm1\), noktalar \((1,1)\) ve \((1,-1)\).`,
        math`**Hangisi solda?** \(y=0\) için \(x=y^2=0\), \(x=2-y^2=2\). \(x=y^2\) solda, \(x=2-y^2\) sağda.
\[D:\ -1\le y\le1,\qquad y^2\le x\le2-y^2.\]`,
        math`**Alan.**
\[A=\int_{-1}^{1}\int_{y^2}^{2-y^2}dx\,dy=\int_{-1}^{1}(2-2y^2)\,dy=\Big(2y-\frac23y^3\Big)\Big|_{-1}^{1}=\frac43+\frac43=\frac83.\]`,
        math`**Simetri kısayolu.** Bölge \(x\) eksenine göre simetrik, integrand çift: \(A=2\int_0^1(2-2y^2)dy=2\cdot\frac43=\frac83\).`,
        math`**Sık yapılan hata.** Dikey dilimle tek integral kurmaya çalışıp \(\int_0^2(\ldots)dx\) yazmak: \(x<1\) için sınırlar \(y=\pm\sqrt x\), \(x>1\) için \(y=\pm\sqrt{2-x}\)'tir. Böyle bir bölünme görürsen öbür yönü dene.`
      ],
      answer: math`\(A=\dfrac83\)`,
      plots: [{id: 'ai2-a1', caption: 'x = y² (sol) ile x = 2 − y² (sağ) arası. Yatay dilimler tek integralle kurulur.'}]
    },
    {
      number: 'AI A2',
      title: 'Alan: y = eˣ, y = e ve y ekseni arası (iki yoldan)',
      vize2Group: 'alan',
      module: 'double-integrals',
      difficulty: 'kolay',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki y / ln y sorusunun bölgesi',
      question: [math`\(y=e^x\), \(y=e\) ve \(x=0\) ile sınırlı bölgenin alanını iki katlı integralle, **her iki integrasyon sırasında** hesaplayınız.`],
      topic: {
        title: 'Aynı alan, iki sıra',
        explanation: [math`Bu bölge tahtadaki \(y/\ln y\) sorusunun bölgesidir. Alan sorusunda sıranın sonucu değiştirmediğini görmek, sıra değiştirme sorularında sınırların doğruluğunu kontrol etmenin en iyi yoludur: alan iki sırada da aynı çıkmalı.`]
      },
      steps: [
        math`**Bölge.** \(e^x=e\Rightarrow x=1\). \(D:\ 0\le x\le1,\ e^x\le y\le e\).`,
        math`**Dikey dilimler (\(dy\,dx\)).**
\[A=\int_0^1\int_{e^x}^{e}dy\,dx=\int_0^1(e-e^x)\,dx=\Big(ex-e^x\Big)\Big|_0^1=(e-e)-(0-1)=1.\]`,
        math`**Yatay dilimler (\(dx\,dy\)).** \(x=\ln y\); \(y\in[1,e]\) için \(0\le x\le\ln y\).
\[A=\int_1^{e}\int_0^{\ln y}dx\,dy=\int_1^e\ln y\,dy=\Big(y\ln y-y\Big)\Big|_1^e=(e-e)-(0-1)=1.\]
\(\int\ln y\,dy=y\ln y-y\) kısmi integrasyonla gelir (\(u=\ln y,\ dv=dy\)).`,
        math`**Sezgi.** İki hesap aynı sayıyı verdi. Sıra değiştirme sorusunda sınırlarından emin değilsen \(f=1\) koyup iki sırada alanı karşılaştır; tutmuyorsa bölgeyi yanlış çevirmişsindir.`,
        math`**Sık yapılan hata.** Yatay dilimde \(y\)'yi \(0\)'dan başlatmak. \(x=0\)'da \(e^0=1\), bölge \(y=1\)'den başlar.`
      ],
      answer: math`\(A=1\)`,
      plots: [{id: 'vize2-exp', caption: 'Tahtadaki y / ln y sorusunun bölgesi: y = eˣ ile y = e arası, 0 ≤ x ≤ 1.'}]
    },
    {
      number: 'AI A3',
      title: 'Alan: köşeleri (0,0), (4,0), (1,3) olan üçgen',
      vize2Group: 'alan',
      module: 'double-integrals',
      difficulty: 'kolay',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki köşeleri verilen üçgen sorusu',
      question: [math`Köşeleri \((0,0)\), \((4,0)\) ve \((1,3)\) olan üçgenin alanını iki katlı integralle bulunuz.`],
      topic: {
        title: 'Köşeleri verilen bölgede alan',
        explanation: [math`Tahtadaki üçgen sorusunun aynısı, integrand 1. Önce kenar doğrularını yaz, sonra tek integral veren yönü seç. Tepe noktası \(x=1\)'de olduğu için dikey dilim ikiye bölünür; yatay dilim tek integral verir. Sonucu \(\frac12\cdot\text{taban}\cdot\text{yükseklik}\) ile kontrol edebilirsin.`]
      },
      steps: [
        math`**Kenar doğruları.** \((0,0)\)–\((1,3)\): \(y=3x\Rightarrow x=\frac y3\). \((4,0)\)–\((1,3)\): eğim \(\frac{3-0}{1-4}=-1\), \(y=-(x-4)=4-x\Rightarrow x=4-y\).`,
        math`**Yatay dilimler.**
\[D:\ 0\le y\le3,\qquad\frac y3\le x\le4-y.\]`,
        math`**Hesapla.**
\[A=\int_0^3\Big(4-y-\frac y3\Big)dy=\int_0^3\Big(4-\frac43y\Big)dy=\Big(4y-\frac23y^2\Big)\Big|_0^3=12-6=6.\]`,
        math`**Kontrol.** Taban \(4\), yükseklik \(3\): \(\frac12\cdot4\cdot3=6\) ✓.`,
        math`**Sık yapılan hata.** Sağ kenarın eğimini \(+1\) almak. Eğimi her zaman \(\frac{y_2-y_1}{x_2-x_1}\) ile hesapla ve doğrunun iki köşeden de geçtiğini kontrol et: \(x=4-y\) için \(y=0\Rightarrow x=4\) ✓, \(y=3\Rightarrow x=1\) ✓.`
      ],
      answer: math`\(A=6\)`,
      plots: [{id: 'ai2-a3', caption: 'Üçgen: sol kenar x = y/3, sağ kenar x = 4 − y. Yatay dilimler tek integral verir.'}]
    },
    {
      number: 'AI A4',
      title: 'Alan: kardioid içinde, çember dışında (kutupsal)',
      vize2Group: 'alan',
      module: 'polar-jacobian',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: 1. defterdeki "çember içinde, kardioid dışında kalan alan" sorusu',
      question: [math`\(r=1+\sin\theta\) kardioidinin içinde ve \(r=1\) çemberinin dışında kalan bölgenin alanını bulunuz.`],
      topic: {
        title: 'Kutupsal alan: dA = r dr dθ',
        explanation: [math`Kutupsal bölgede alan \(A=\iint_D r\,dr\,d\theta\). İç integral \(\int_{r_1}^{r_2}r\,dr=\frac12(r_2^2-r_1^2)\) verir; bu, Matematik 1'deki \(\frac12\int(r_{\text{dış}}^2-r_{\text{iç}}^2)\,d\theta\) formülünün kendisidir.`, math`Kutupsal alan sorularında üç adım: (1) eğrileri eşitleyip kesişim açılarını bul, (2) hangi açılarda hangi eğrinin dışarıda olduğunu belirle, (3) \(r\) iç eğriden dış eğriye, \(\theta\) kesişim açıları arasında.`]
      },
      steps: [
        math`**Kesişim açıları.** \(1+\sin\theta=1\Rightarrow\sin\theta=0\Rightarrow\theta=0,\ \pi\).`,
        math`**Hangi aralıkta kardioid dışarıda?** \(1+\sin\theta>1\iff\sin\theta>0\iff0<\theta<\pi\). Yani bölge üst yarı düzlemde: \(r\) çemberden (\(r=1\)) kardioide (\(r=1+\sin\theta\)) gider.
\[D:\ 0\le\theta\le\pi,\qquad1\le r\le1+\sin\theta.\]`,
        math`**İç integral.**
\[\int_1^{1+\sin\theta}r\,dr=\frac12\big[(1+\sin\theta)^2-1\big]=\frac12\big(2\sin\theta+\sin^2\theta\big).\]`,
        math`**Dış integral.** \(\int_0^\pi\sin\theta\,d\theta=2\) ve \(\int_0^\pi\sin^2\theta\,d\theta=\frac\pi2\) (\(\sin^2\theta=\frac{1-\cos2\theta}2\)).
\[A=\frac12\Big(2\cdot2+\frac\pi2\Big)=2+\frac\pi4.\]`,
        math`**Sık yapılan hata.** (1) \(r\,dr\)'deki \(r\)'yi unutup \(\int(r_2-r_1)\,d\theta\) yazmak. (2) \(\theta\)'yı \([0,2\pi]\) almak: alt yarıda kardioid çemberin **içindedir** ve bölgeye girmez. (3) \((1+\sin\theta)^2\)'yi \(1+\sin^2\theta\) diye açmak.`
      ],
      answer: math`\(A=2+\dfrac\pi4\)`,
      plots: [{id: 'ai2-a4', caption: 'Turuncu kardioid r = 1 + sin θ, yeşil çember r = 1. Taralı bölge 0 ≤ θ ≤ π, 1 ≤ r ≤ 1 + sin θ.'}]
    },
    {
      number: 'AI A5',
      title: 'Alan: halka diliminde kutupsal iki katlı integral',
      vize2Group: 'alan',
      module: 'polar-jacobian',
      difficulty: 'kolay',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: Defter 2 (11 Aralık) yarım disk ve çeyrek disk kutupsal soruları',
      question: [math`\(D=\{(x,y):\ 1\le x^2+y^2\le4,\ 0\le y\le x\}\) bölgesinin alanını kutupsal koordinatlarla bulunuz.`],
      topic: {
        title: 'Kartezyen eşitsizliği kutupsala çevirmek',
        explanation: [math`\(x^2+y^2\) gördüğün yerde \(r^2\) yaz; \(y=x\) gibi orijinden geçen doğrular sabit açıdır (\(\tan\theta=1\Rightarrow\theta=\pi/4\)). Böylece eğri sınırlı bölge kutupsalda bir "dikdörtgen" olur: \(r\) ve \(\theta\) sabit aralıklarda.`]
      },
      steps: [
        math`**Halka koşulu.** \(1\le x^2+y^2\le4\iff1\le r^2\le4\iff1\le r\le2\).`,
        math`**Açı koşulu.** \(y\ge0\) ve \(y\le x\): \(x\) ekseni (\(\theta=0\)) ile \(y=x\) doğrusu (\(\theta=\pi/4\)) arası. \(0\le\theta\le\frac\pi4\).`,
        math`**Alan.**
\[A=\int_0^{\pi/4}\int_1^2r\,dr\,d\theta=\frac\pi4\cdot\frac{r^2}{2}\Big|_1^2=\frac\pi4\cdot\frac32=\frac{3\pi}8.\]`,
        math`**Kontrol.** Halkanın tam alanı \(\pi(2^2-1^2)=3\pi\); \(\frac{\pi/4}{2\pi}=\frac18\)'i alındı: \(\frac{3\pi}8\) ✓.`,
        math`**Sık yapılan hata.** \(y\le x\) koşulunu \(\theta\ge\pi/4\) diye ters okumak. Bir test noktası seç: \((1.5,\ 0.5)\) için \(y<x\), açısı \(\arctan(1/3)\approx0.32<\pi/4\) ✓.`
      ],
      answer: math`\(A=\dfrac{3\pi}8\)`,
      plots: [{id: 'ai2-a5', caption: 'Halka dilimi: 1 ≤ r ≤ 2, 0 ≤ θ ≤ π/4 (x ekseni ile y = x doğrusu arası).'}]
    },
    {
      number: 'AI H1',
      title: 'Hacim: z = 4 − x² − y² paraboloidinin altı',
      vize2Group: 'hacim',
      module: 'polar-jacobian',
      difficulty: 'kolay',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: Defter 2 (11 Aralık) e^(x²+y²) yarım disk sorusu (kutupsala geçiş)',
      question: [math`\(z=4-x^2-y^2\) paraboloidi ile \(xy\)-düzlemi arasında kalan cismin hacmini bulunuz.`],
      topic: {
        title: 'Hacim + kutupsal: x² + y² gördüysen r²',
        explanation: [math`\(V=\iint_D f\,dA\); taban \(D\), tavanın yere değdiği çizgiyle sınırlıdır: \(4-x^2-y^2=0\Rightarrow x^2+y^2=4\), yani yarıçapı 2 olan disk. Hem integrand hem taban \(x^2+y^2\) içerdiği için kutupsala geçmek hesabı tek satıra indirir.`]
      },
      steps: [
        math`**Tabanı bul.** \(z=0\Rightarrow x^2+y^2=4\). Taban: \(0\le r\le2,\ 0\le\theta\le2\pi\).`,
        math`**Kutupsala çevir.** \(4-x^2-y^2=4-r^2\), \(dA=r\,dr\,d\theta\).
\[V=\int_0^{2\pi}\int_0^2(4-r^2)\,r\,dr\,d\theta.\]`,
        math`**İç integral.**
\[\int_0^2(4r-r^3)\,dr=\Big(2r^2-\frac{r^4}4\Big)\Big|_0^2=8-4=4.\]`,
        math`**Dış integral.** \(\int_0^{2\pi}4\,d\theta=8\pi\).`,
        math`**Sık yapılan hata.** Kartezyende \(\int_{-2}^{2}\int_{-\sqrt{4-x^2}}^{\sqrt{4-x^2}}\) kurup kökler içinde boğulmak, ya da kutupsalda \(r\) çarpanını unutup \(\int_0^2(4-r^2)dr=\frac{16}3\) bulmak.`
      ],
      answer: math`\(V=8\pi\)`,
      plots: [{id: 'ai2-disk2', caption: 'Cismin tabanı: x² + y² ≤ 4 diski (tavanın z = 0 olduğu çember).'}]
    },
    {
      number: 'AI H2',
      title: 'Hacim: z = 1 + x + y düzleminin altı, üçgen taban',
      vize2Group: 'hacim',
      module: 'double-integrals',
      difficulty: 'kolay',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki üçgende ∬ x dA sorusu',
      question: [math`Tabanı köşeleri \((0,0)\), \((1,0)\), \((0,1)\) olan üçgen, tavanı \(z=1+x+y\) düzlemi olan cismin hacmini bulunuz.`],
      topic: {
        title: 'Taban verilmiş hacim',
        explanation: [math`Bu kez taban açıkça verilmiş; tek iş \(\iint_D(1+x+y)\,dA\) integralini kurmak. Tavan doğrusal (düzlem) olduğunda güzel bir kontrol var: hacim = taban alanı \(\times\) tavanın tabanın ağırlık merkezindeki yüksekliği.`]
      },
      steps: [
        math`**Taban.** Hipotenüs \(x+y=1\Rightarrow y=1-x\). \(D:\ 0\le x\le1,\ 0\le y\le1-x\).`,
        math`**İç integral.** \(x\) sabit:
\[\int_0^{1-x}(1+x+y)\,dy=(1+x)(1-x)+\frac{(1-x)^2}{2}.\]`,
        math`**Dış integral.**
\[\int_0^1(1-x^2)\,dx=\frac23,\qquad\int_0^1\frac{(1-x)^2}2dx=\frac16,\qquad V=\frac23+\frac16=\frac56.\]`,
        math`**Kontrol: ağırlık merkezi.** Üçgenin ağırlık merkezi \(\left(\frac13,\frac13\right)\), oradaki yükseklik \(1+\frac13+\frac13=\frac53\), taban alanı \(\frac12\): \(V=\frac12\cdot\frac53=\frac56\) ✓.`,
        math`**Sık yapılan hata.** \((1+x)(1-x)\)'i \(1-x\) diye sadeleştirmek ya da \(\frac{y^2}2\)'yi \(y=1-x\)'te \(\frac{1-x^2}{2}\) yazmak. Doğrusu \(\frac{(1-x)^2}2\).`
      ],
      answer: math`\(V=\dfrac56\)`,
      plots: [{id: 'ai2-unit-tri', caption: 'Taban: köşeleri (0,0), (1,0), (0,1) olan üçgen. Her noktada sütun yüksekliği z = 1 + x + y.'}]
    },
    {
      number: 'AI H3',
      title: 'Hacim: iki paraboloid arası',
      vize2Group: 'hacim',
      module: 'polar-jacobian',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: Defter 2 (11 Aralık) kutupsal iki katlı integral soruları',
      question: [math`\(z=x^2+y^2\) ve \(z=2-x^2-y^2\) paraboloidleri arasında kalan cismin hacmini bulunuz.`],
      topic: {
        title: 'İki yüzey arası hacim: üst − alt',
        explanation: [math`Cisim iki yüzey arasındaysa sütun yüksekliği "üst yüzey \(-\) alt yüzey"dir: \(V=\iint_D(z_{\text{üst}}-z_{\text{alt}})\,dA\). Taban \(D\), iki yüzeyin kesiştiği eğrinin \(xy\)-düzlemine izdüşümüyle sınırlıdır.`]
      },
      steps: [
        math`**Kesişim eğrisi ve taban.** \(x^2+y^2=2-x^2-y^2\Rightarrow x^2+y^2=1\). Taban birim disk: \(0\le r\le1\).`,
        math`**Hangisi üstte?** Orijinde \(z_1=0\), \(z_2=2\): \(2-x^2-y^2\) üstte. Yükseklik:
\[(2-x^2-y^2)-(x^2+y^2)=2-2r^2.\]`,
        math`**Kutupsal integral.**
\[V=\int_0^{2\pi}\int_0^1(2-2r^2)\,r\,dr\,d\theta=2\pi\Big(r^2-\frac{r^4}2\Big)\Big|_0^1=2\pi\cdot\frac12=\pi.\]`,
        math`**Sezgi.** Kesişim yüksekliği \(z=1\). Cisim, \(z=1\) düzlemine göre simetrik iki "kubbe"den oluşur.`,
        math`**Sık yapılan hata.** Tabanı \(z=0\)'dan bulmaya çalışmak (\(x^2+y^2=2\)). İki yüzey arası hacimde taban, yüzeylerin **birbirini** kestiği yerden gelir, \(z=0\)'dan değil.`
      ],
      answer: math`\(V=\pi\)`,
      plots: [{id: 'ai2-disk1', caption: 'Taban: iki paraboloidin kesişim eğrisinin izdüşümü x² + y² ≤ 1.'}]
    },
    {
      number: 'AI H4',
      title: 'Hacim: z = y yüzeyinin altı, parabol bölgesi',
      vize2Group: 'hacim',
      module: 'double-integrals',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki eğri sınırlı bölgeler (eğri + yatay doğru)',
      question: [math`Tabanı \(y=x^2\) parabolü ile \(y=4\) doğrusu arasındaki bölge, tavanı \(z=y\) düzlemi olan cismin hacmini bulunuz.`],
      topic: {
        title: 'Eğri sınırlı tabanda hacim, iki sıra seçeneği',
        explanation: [math`Taban eğri ile doğru arasında. Dikey dilimle de yatay dilimle de tek integral kurulur; integrandın \(y\)'ye bağlı olması iki yolu da kolay yapar. Simetriyi (bölge \(y\) eksenine göre simetrik, integrand \(x\)'e bağlı değil) kullanmak hesabı yarıya indirir.`]
      },
      steps: [
        math`**Taban.** \(x^2=4\Rightarrow x=\pm2\). \(D:\ -2\le x\le2,\ x^2\le y\le4\). Bölgede \(y\ge0\), yani tavan \(z=y\) negatif değil.`,
        math`**Dikey dilimle iç integral.**
\[\int_{x^2}^4y\,dy=\frac{16-x^4}{2}.\]`,
        math`**Dış integral (simetri ile).**
\[V=\int_{-2}^2\frac{16-x^4}2dx=\int_0^2(16-x^4)\,dx=32-\frac{32}5=\frac{128}5.\]`,
        math`**Kontrol: yatay dilim.** \(0\le y\le4,\ -\sqrt y\le x\le\sqrt y\):
\[\int_0^4y\cdot2\sqrt y\,dy=2\int_0^4y^{3/2}dy=2\cdot\frac25\cdot4^{5/2}=\frac45\cdot32=\frac{128}5\ ✓.\]`,
        math`**Sık yapılan hata.** Yatay dilimde \(x\)'i \(0\)'dan \(\sqrt y\)'ye alıp bölgenin yarısını kaybetmek; \(y=x^2\)'nin iki kolu var: \(x=\pm\sqrt y\).`
      ],
      answer: math`\(V=\dfrac{128}5\)`,
      plots: [{id: 'ai2-h4', caption: 'Taban: y = x² parabolü ile y = 4 doğrusu arası, −2 ≤ x ≤ 2. Sütun yüksekliği z = y.'}]
    },
    {
      number: 'AI H5',
      title: 'Hacim: silindir içinde, z = 3 − x düzleminin altı',
      vize2Group: 'hacim',
      module: 'polar-jacobian',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: Defter 2 (11 Aralık) kutupsal soruları ve simetri kullanımı',
      question: [math`\(x^2+y^2=1\) silindiri, \(z=0\) düzlemi ve \(z=3-x\) düzlemi ile sınırlı cismin hacmini bulunuz.`],
      topic: {
        title: 'Simetri ile tek terimi sıfırlamak',
        explanation: [math`Taban birim disk. Integrand \(3-x\) iki parçaya ayrılır: \(\iint3\,dA\) disk alanının 3 katı, \(\iint x\,dA\) ise disk \(y\) eksenine göre simetrik ve \(x\) tek fonksiyon olduğu için sıfırdır. Sınavda bu gözlem dakikalar kazandırır.`]
      },
      steps: [
        math`**Taban ve tavanın pozitifliği.** Taban \(x^2+y^2\le1\). Diskte \(x\le1\) olduğundan \(z=3-x\ge2>0\): tavan hep yerin üstünde.`,
        math`**İntegrali ayır.**
\[V=\iint_D(3-x)\,dA=3\iint_DdA-\iint_Dx\,dA.\]`,
        math`**Her parçayı hesapla.** \(\iint_DdA=\pi\). Kutupsalda \(\iint_Dx\,dA=\int_0^{2\pi}\int_0^1r\cos\theta\cdot r\,dr\,d\theta=\frac13\int_0^{2\pi}\cos\theta\,d\theta=0\).`,
        math`**Sonuç.** \(V=3\pi-0=3\pi\).`,
        math`**Sık yapılan hata.** \(\iint x\,dA=0\) diye hacmin de sıfır olabileceğini sanmak ya da tavanın negatif olup olmadığını kontrol etmemek. Hacim için tavanın taban üzerinde \(\ge0\) olması gerekir; burada sağlanıyor.`
      ],
      answer: math`\(V=3\pi\)`,
      plots: [{id: 'ai2-disk1', caption: 'Taban: x² + y² ≤ 1 diski. Sütun yüksekliği z = 3 − x (sağda alçak, solda yüksek).'}]
    },
    {
      number: 'AI O1',
      title: 'Ortalama değer: f = x²y, dikdörtgen bölge',
      vize2Group: 'ortalama',
      module: 'double-integrals',
      difficulty: 'kolay',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: hocanın 2. vize başlığı "Ortalama değer", en temel bölge',
      question: [math`\(f(x,y)=x^2y\) fonksiyonunun \(R=[0,2]\times[0,3]\) dikdörtgeni üzerindeki ortalama değerini bulunuz.`],
      topic: {
        title: 'Dikdörtgende ortalama: integral çarpanlara ayrılır',
        explanation: [math`\(f_{\text{ort}}=\frac1{A(R)}\iint_Rf\,dA\). Bölge dikdörtgen ve integrand \(g(x)h(y)\) biçiminde olduğunda iki katlı integral iki tek integralin çarpımına ayrılır: \(\iint_Rg(x)h(y)\,dA=\int g\,dx\cdot\int h\,dy\).`]
      },
      steps: [
        math`**Alan.** \(A(R)=2\cdot3=6\).`,
        math`**İntegral (çarpanlara ayırarak).**
\[\iint_Rx^2y\,dA=\int_0^2x^2\,dx\cdot\int_0^3y\,dy=\frac83\cdot\frac92=12.\]`,
        math`**Ortalama.** \(f_{\text{ort}}=\frac{12}{6}=2\).`,
        math`**Mantık kontrolü.** \(f\), \(R\) üzerinde \(0\) ile \(f(2,3)=12\) arasında; ortalama 2 bu aralıkta ve \(f\) çoğu noktada küçük olduğu için düşük çıkması makul.`,
        math`**Sık yapılan hata.** Ortalamayı köşelerdeki değerlerin ortalaması sanmak ya da alanı \(2+3\) almak.`
      ],
      answer: math`\(f_{\text{ort}}=2\)`,
      plots: [{id: 'ai2-rect', caption: 'R = [0, 2] × [0, 3] dikdörtgeni, alanı 6.'}]
    },
    {
      number: 'AI O2',
      title: 'Ortalama değer: f = x + y, üçgen bölge',
      vize2Group: 'ortalama',
      module: 'double-integrals',
      difficulty: 'kolay',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki üçgende ∬ x dA sorusu',
      question: [math`\(f(x,y)=x+y\) fonksiyonunun köşeleri \((0,0)\), \((1,0)\), \((0,1)\) olan üçgen üzerindeki ortalama değerini bulunuz.`],
      topic: {
        title: 'Doğrusal fonksiyonun ortalaması = ağırlık merkezindeki değeri',
        explanation: [math`Üçgende integral kurmak tahtadaki soruyla aynı. Bonus kontrol: \(f\) doğrusal olduğunda ortalama değer, \(f\)'nin bölgenin ağırlık merkezindeki değerine eşittir. Üçgenin ağırlık merkezi köşelerin ortalamasıdır.`]
      },
      steps: [
        math`**Bölge ve alan.** \(D:\ 0\le x\le1,\ 0\le y\le1-x\), \(A=\frac12\).`,
        math`**İç integral.**
\[\int_0^{1-x}(x+y)\,dy=x(1-x)+\frac{(1-x)^2}2=\frac{(1-x)(1+x)}{2}=\frac{1-x^2}2.\]`,
        math`**Dış integral.**
\[\iint_D(x+y)\,dA=\frac12\int_0^1(1-x^2)\,dx=\frac12\cdot\frac23=\frac13.\]`,
        math`**Ortalama ve kontrol.** \(f_{\text{ort}}=\frac{1/3}{1/2}=\frac23\). Ağırlık merkezi \(\left(\frac13,\frac13\right)\)'te \(f=\frac23\) ✓.`,
        math`**Sık yapılan hata.** İç integrali \(x(1-x)+\frac{1-x^2}{2}\) yazmak: \(\frac{y^2}2\) ifadesinde \(y=1-x\) koyunca \((1-x)^2\) gelir, \(1-x^2\) değil.`
      ],
      answer: math`\(f_{\text{ort}}=\dfrac23\)`,
      plots: [{id: 'ai2-unit-tri', caption: 'D: köşeleri (0,0), (1,0), (0,1) olan üçgen; alanı 1/2, ağırlık merkezi (1/3, 1/3).'}]
    },
    {
      number: 'AI O3',
      title: 'Ortalama değer: f = e^(−(x²+y²)), birim disk',
      vize2Group: 'ortalama',
      module: 'polar-jacobian',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: Defter 2 (11 Aralık) e^(x²+y²) yarım disk sorusu',
      question: [math`\(f(x,y)=e^{-(x^2+y^2)}\) fonksiyonunun \(x^2+y^2\le1\) diski üzerindeki ortalama değerini bulunuz.`],
      topic: {
        title: 'Ortalama değer + kutupsal',
        explanation: [math`Defter 2'deki \(e^{x^2+y^2}\) sorusunun aynısı, üstüne alana bölme eklenmiş. Kartezyende \(e^{-x^2}\)'nin ilkeli yok; kutupsalda \(dA=r\,dr\,d\theta\)'daki \(r\), \(e^{-r^2}\)'nin zincir kuralı çarpanını sağlar.`]
      },
      steps: [
        math`**Alan.** Birim disk: \(A=\pi\).`,
        math`**Kutupsal integral.**
\[\iint_De^{-(x^2+y^2)}dA=\int_0^{2\pi}\int_0^1e^{-r^2}r\,dr\,d\theta.\]`,
        math`**İç integral: \(u=r^2\).**
\[\int_0^1e^{-r^2}r\,dr=\Big[-\frac12e^{-r^2}\Big]_0^1=\frac{1-e^{-1}}2.\]
Dış: \(2\pi\cdot\frac{1-e^{-1}}2=\pi(1-e^{-1})\).`,
        math`**Ortalama.**
\[f_{\text{ort}}=\frac{\pi(1-e^{-1})}{\pi}=1-\frac1e\approx0.63.\]
Kontrol: \(f\), merkezde 1, kenarda \(e^{-1}\approx0.37\); ortalama ikisinin arasında ✓.`,
        math`**Sık yapılan hata.** \(-\frac12e^{-r^2}\) ilkelindeki eksiyi kaybedip negatif bir ortalama bulmak. Pozitif fonksiyonun ortalaması pozitiftir.`
      ],
      answer: math`\(f_{\text{ort}}=1-\dfrac1e\)`,
      plots: [{id: 'ai2-disk1', caption: 'D: x² + y² ≤ 1 birim diski, alanı π.'}]
    },
    {
      number: 'AI O4',
      title: 'Ortalama değer: orijine ortalama uzaklık, disk',
      vize2Group: 'ortalama',
      module: 'polar-jacobian',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: Defter 2 (11 Aralık) çeyrek disk (x² + y²) sorusu',
      question: [math`\(x^2+y^2\le4\) diskindeki noktaların orijine olan uzaklığının ortalama değerini bulunuz. (\(f(x,y)=\sqrt{x^2+y^2}\))`],
      topic: {
        title: 'Uzaklık fonksiyonu kutupsalda r olur',
        explanation: [math`\(\sqrt{x^2+y^2}=r\). Integrand \(r\), alan elemanı \(r\,dr\,d\theta\), çarpım \(r^2\). Cevabın sezgisi şaşırtıcıdır: ortalama uzaklık yarıçapın yarısı değil, \(\frac23\)'üdür; çünkü dış halkalarda daha çok nokta vardır.`]
      },
      steps: [
        math`**Alan.** \(A=\pi\cdot2^2=4\pi\).`,
        math`**İntegral.**
\[\iint_D\sqrt{x^2+y^2}\,dA=\int_0^{2\pi}\int_0^2r\cdot r\,dr\,d\theta=2\pi\cdot\frac{r^3}3\Big|_0^2=\frac{16\pi}3.\]`,
        math`**Ortalama.**
\[f_{\text{ort}}=\frac{16\pi/3}{4\pi}=\frac43.\]`,
        math`**Sezgi.** Yarıçap \(a\) için sonuç \(\frac{2a}3\). Yarıçapı \(r\) olan ince halkanın alanı \(2\pi r\,dr\), yani \(r\) ile büyür; büyük uzaklıklar ortalamada daha çok ağırlık taşır, bu yüzden sonuç \(\frac a2\)'den büyüktür.`,
        math`**Sık yapılan hata.** Integranddaki \(r\)'yi yazıp alan elemanındaki \(r\)'yi unutmak: \(\int_0^2r\,dr\) ile \(f_{\text{ort}}=\frac{2\pi\cdot2}{4\pi}=1\) bulunur ki bu yanlıştır.`
      ],
      answer: math`\(f_{\text{ort}}=\dfrac43\)`,
      plots: [{id: 'ai2-disk2', caption: 'D: x² + y² ≤ 4 diski, alanı 4π.'}]
    },
    {
      number: 'AI O5',
      title: 'Ortalama değer: f = y, sinüs kemerinin altı',
      vize2Group: 'ortalama',
      module: 'double-integrals',
      difficulty: 'orta',
      vize2: true,
      practice: true,
      generated: true,
      sourceQuestion: 'Defter kalıbı: 12. hafta tahtasındaki e^(cos x) sorusunun y = sin x bölgesi',
      question: [math`\(D\), \(y=\sin x\) eğrisi ile \(x\) ekseni arasında \(0\le x\le\pi\) aralığında kalan bölge olmak üzere \(f(x,y)=y\) fonksiyonunun \(D\) üzerindeki ortalama değerini bulunuz.`],
      topic: {
        title: 'Ortalama yükseklik = ağırlık merkezinin y koordinatı',
        explanation: [math`\(f=y\) için ortalama değer, bölgenin ağırlık merkezinin \(y\) koordinatıdır (\(\bar y\)). Bölge tahtadaki \(e^{\cos x}\) sorusunun bölgesi, bu kez tam kemer \(0\le x\le\pi\). Hesapta \(\int\sin^2x\,dx\) için yarım açı formülü gerekir.`]
      },
      steps: [
        math`**Bölge ve alan.** \(D:\ 0\le x\le\pi,\ 0\le y\le\sin x\).
\[A=\int_0^\pi\sin x\,dx=2.\]`,
        math`**İç integral.**
\[\int_0^{\sin x}y\,dy=\frac{\sin^2x}2.\]`,
        math`**Dış integral (yarım açı).** \(\sin^2x=\frac{1-\cos2x}2\):
\[\iint_Dy\,dA=\frac12\int_0^\pi\sin^2x\,dx=\frac12\cdot\frac\pi2=\frac\pi4.\]`,
        math`**Ortalama.**
\[f_{\text{ort}}=\frac{\pi/4}{2}=\frac\pi8\approx0.39.\]
Kontrol: kemerin tepesi 1; ortalama yükseklik bunun yarısından az olmalı (bölge tepeye doğru daralıyor) ✓.`,
        math`**Sık yapılan hata.** \(\int_0^\pi\sin^2x\,dx\)'i \(\int_0^\pi\sin x\,dx=2\) ile karıştırmak ya da yarım açı formülündeki \(\frac12\)'yi unutup \(\pi\) bulmak.`
      ],
      answer: math`\(f_{\text{ort}}=\dfrac\pi8\)`,
      plots: [{id: 'ai2-sin', caption: 'D: y = sin x kemerinin altı, 0 ≤ x ≤ π; alanı 2.'}]
    }
  ];

  const claudeExam = [
    {
      number: '1',
      points: 25,
      minutes: 14,
      title: 'Bir noktanın koniye en kısa uzaklığı',
      topicLabel: 'Ekstremum ve uzaklık',
      module: 'extrema',
      difficulty: 'orta',
      generated: true,
      sourceQuestion: '12. hafta tahtasındaki "orijinin z = xy + 1 yüzeyine uzaklığı" sorusu',
      prediction: 'Son duyuma göre integrasyon sırasını değiştirme çıkmayabilir; o 25 puanın en olası yeri, hocanın 2. vize başlıklarını yazmadan hemen önce tahtada çözdüğü uzaklık sorusu. Kalıp: uzaklığın karesini iki değişkenli fonksiyon yap, kritik noktayı bul, minimum olduğunu göster.',
      question: [
        math`\(P(4,2,0)\) noktasının \(z^2=x^2+y^2\) konisine olan en kısa uzaklığını ve koni üzerindeki en yakın noktaları bulunuz.`
      ],
      topic: {
        title: 'Uzaklık = kısıtlı minimum, kısıtı içine göm',
        explanation: [math`Tahtadaki sorunun aynı yöntemi: \(d\) yerine \(d^2\)'yi minimize et (kök artan olduğu için aynı noktayı verir), yüzey denklemini \(d^2\)'nin içine koyarak üç değişkeni ikiye indir. Burada yüzey \(z^2\) cinsinden verildiği için \(z^2\) doğrudan yerine konur; \(\pm\) işareti yalnızca en sonda, noktaları yazarken gelir.`]
      },
      steps: [
        math`**Uzaklığın karesini yaz ve kısıtı yerine koy.** Koni üzerindeki \((x,y,z)\) için \(z^2=x^2+y^2\):
\[f(x,y)=(x-4)^2+(y-2)^2+z^2=(x-4)^2+(y-2)^2+x^2+y^2.\]`,
        math`**Kritik nokta.**
\[f_x=2(x-4)+2x=4x-8=0\Rightarrow x=2,\qquad f_y=2(y-2)+2y=4y-4=0\Rightarrow y=1.\]
Tek kritik nokta \((2,1)\).`,
        math`**Minimum olduğunu göster.** İkinci türevler \(A=f_{xx}=4,\ B=f_{xy}=0,\ C=f_{yy}=4\): \(B^2-AC=-16<0\) ve \(A>0\), yerel minimum. Daha güçlüsü, kareye tamamlayınca
\[f(x,y)=2(x-2)^2+2(y-1)^2+10\ \ge\ 10,\]
yani bu **mutlak** minimum.`,
        math`**Noktaları ve uzaklığı yaz.** \(z^2=2^2+1^2=5\Rightarrow z=\pm\sqrt5\).
\[d_{\min}=\sqrt{f(2,1)}=\sqrt{10},\qquad Q_{1,2}=\left(2,\ 1,\ \pm\sqrt5\right).\]
Kontrol: \(|PQ|^2=(2-4)^2+(1-2)^2+5=4+1+5=10\) ✓.`,
        math`**Puanlama (25 p).** \(d^2\) fonksiyonunu kısıtla kurmak 7 p · kritik nokta 6 p · minimum gerekçesi 5 p · noktalar (iki işaret) ve uzaklık 7 p.`,
        math`**Sık yapılan hata.** (1) Kökün türevini alıp kesirlerle uğraşmak. (2) \(z=\sqrt{x^2+y^2}\) yazıp alt yaprağı, yani \(z=-\sqrt5\) noktasını kaybetmek. (3) Sonda kök almayı unutup \(d=10\) yazmak: 10 uzaklığın karesidir.`
      ],
      answer: math`\(d_{\min}=\sqrt{10}\); en yakın noktalar \(\left(2,1,\sqrt5\right)\) ve \(\left(2,1,-\sqrt5\right)\).`
    },
    {
      number: '2',
      points: 25,
      minutes: 12,
      title: 'İki katlı integralle alan',
      topicLabel: 'Alan',
      module: 'double-integrals',
      difficulty: 'orta',
      generated: true,
      sourceQuestion: 'Hocanın listesindeki 1. başlık; 12. hafta tahtasındaki üçgen ve y / ln y sorularındaki dilim yönü seçimi',
      prediction: 'Listede 1. başlık. Hoca kutupsal çıkmayacak dediği için alan sorusu kartezyen, iki eğri arası gelir. Tahtada iki kez dilim yönünü seçtirdi (üçgende "veya" ile iki kurulum, y / ln y\'de yatay dilim); bir yönde bölünen, öbür yönde tek integral veren bölge en olası tip.',
      question: [
        math`\(y=\sqrt x\), \(y=2-x\) ve \(y=0\) ile sınırlı \(D\) bölgesini çiziniz ve alanını **uygun integrasyon sırasını seçerek** iki katlı integralle hesaplayınız.`
      ],
      topic: {
        title: 'Dilim yönünü bölge seçer',
        explanation: [math`Dikey dilimde üst sınır \(x=1\)'de \(\sqrt x\)'ten \(2-x\)'e değişir; iki integral gerekir. Yatay dilimde her çizgi soldaki eğriden (\(x=y^2\)) girip sağdaki doğrudan (\(x=2-y\)) çıkar; tek integral yeter. "Uygun sırayı seçiniz" ifadesi bunu soruyor. İki yolla da aynı sonuç çıkar, ama sınavda tek integral hem kısa hem güvenli.`]
      },
      steps: [
        math`**Köşe noktalarını bul.** \(\sqrt x=2-x\): \(t=\sqrt x\) dersen \(t^2+t-2=(t+2)(t-1)=0\Rightarrow t=1\), yani \((1,1)\). \(y=0\) ile: \(\sqrt x=0\Rightarrow(0,0)\), \(2-x=0\Rightarrow(2,0)\).`,
        math`**Yatay dilimlerle kur.** \(y=\sqrt x\Rightarrow x=y^2\) (sol), \(y=2-x\Rightarrow x=2-y\) (sağ).
\[D:\ 0\le y\le1,\qquad y^2\le x\le2-y.\]`,
        math`**Hesapla.**
\[A=\int_0^1\int_{y^2}^{2-y}dx\,dy=\int_0^1\left(2-y-y^2\right)dy=2-\frac12-\frac13=\frac76.\]`,
        math`**Kontrol: dikey dilimler (iki parça).**
\[\int_0^1\sqrt x\,dx+\int_1^2(2-x)\,dx=\frac23+\frac12=\frac76\ ✓.\]`,
        math`**Puanlama (25 p).** Çizim ve kesişim noktası 7 p · sınırların kurulması 10 p (dikey seçen ve iki parçayı doğru kuran da tam puan alır) · hesap 8 p.`,
        math`**Sık yapılan hata.** Dikey dilimde tek integralle \(\int_0^2\int_0^{\sqrt x}\) ya da \(\int_0^2\int_{\sqrt x}^{2-x}\) yazmak; ilki doğruyu, ikincisi \(x\) eksenini yok sayar. Kesişimde \(\sqrt x=2-x\)'in karesini alıp \(x=4\) kökünü de kabul etmek: \(x=4\)'te \(\sqrt4=2\ne-2\), yabancı kök.`
      ],
      answer: math`\(A=\dfrac76\)`,
      plots: [{id: 'ct-q2', caption: 'D: soldan y = √x (x = y²), sağdan y = 2 − x (x = 2 − y), alttan y = 0. Yatay dilimler tek integral verir.'}]
    },
    {
      number: '3',
      points: 25,
      minutes: 15,
      title: 'Parabolik silindir altında hacim',
      topicLabel: 'Hacim',
      module: 'double-integrals',
      difficulty: 'orta',
      generated: true,
      sourceQuestion: 'Hocanın listesindeki 2. başlık; tabanı z = 0 kesişiminden bulma',
      prediction: 'Listede 2. başlık. Kutupsal çıkmayınca paraboloid tipi hacim soruları elenir; kartezyende en tipik soru bir parabolik silindir (z = a − x²) ile düzlemlerin sınırladığı cisim. Ölçülen şey tabanı bulmak: tavanın z = 0 olduğu çizgi ve verilen düzlemler.',
      question: [
        math`\(z=4-x^2\) parabolik silindiri ile \(z=0\), \(y=0\) ve \(y=x\) düzlemleri tarafından sınırlanan ve \(x\ge0\) bölgesinde kalan cismin hacmini bulunuz.`
      ],
      topic: {
        title: 'Hacimde asıl iş: taban',
        explanation: [math`\(V=\iint_D(4-x^2)\,dA\). Taban \(D\), cismin \(xy\)-düzlemine düşen gölgesidir: \(y=0\) ve \(y=x\) düzlemleri yan duvarlar, \(z=0\) zemin, tavanın zemine değdiği yer (\(4-x^2=0\Rightarrow x=2\)) arka duvardır. Integrand \(y\)'ye bağlı olmadığı için \(dy\,dx\) sırası iç integrali çarpmaya indirger.`]
      },
      steps: [
        math`**Tabanı bul.** \(z=0\Rightarrow x^2=4\Rightarrow x=2\) (\(x\ge0\)). Yan duvarlar \(y=0\) ve \(y=x\). Taban, köşeleri \((0,0),(2,0),(2,2)\) olan üçgen:
\[D:\ 0\le x\le2,\qquad0\le y\le x.\]`,
        math`**Tavanın pozitifliği.** \(0\le x\le2\)'de \(4-x^2\ge0\) ✓.`,
        math`**İç integral.** \(y\)'ye göre \(4-x^2\) sabit:
\[\int_0^x(4-x^2)\,dy=x(4-x^2)=4x-x^3.\]`,
        math`**Dış integral.**
\[V=\int_0^2(4x-x^3)\,dx=\Big(2x^2-\frac{x^4}4\Big)\Big|_0^2=8-4=4.\]`,
        math`**Kontrol: öbür sıra.** \(0\le y\le2,\ y\le x\le2\):
\[\int_0^2\Big[4x-\frac{x^3}3\Big]_y^2dy=\int_0^2\Big(\frac{16}3-4y+\frac{y^3}3\Big)dy=\frac{32}3-8+\frac43=4\ ✓.\]`,
        math`**Puanlama (25 p).** Tabanın bulunması ve çizimi 10 p · integralin kurulması 7 p · hesap 8 p.`,
        math`**Sık yapılan hata.** Tabanı \(0\le x\le2,\ 0\le y\le2\) karesi almak (\(y=x\) düzlemini unutmak) ya da \(y=x\)'i yan duvar değil tavan sanmak. Hangi yüzeyin \(z\) cinsinden verildiğine bak: yalnızca \(z=4-x^2\) tavandır, \(y=0\) ve \(y=x\) dik duvarlardır.`
      ],
      answer: math`\(V=4\)`,
      plots: [{id: 'ct-q3', caption: 'Cismin tabanı: y = 0, y = x ve x = 2 (tavanın z = 0 olduğu çizgi) arasındaki üçgen. Sütun yüksekliği z = 4 − x².'}]
    },
    {
      number: '4',
      points: 25,
      minutes: 13,
      title: 'Ortalama değer (sıra seçimiyle)',
      topicLabel: 'Ortalama değer',
      module: 'double-integrals',
      difficulty: 'orta',
      generated: true,
      sourceQuestion: 'Hocanın listesindeki 3. başlık; integrali bölgeden doğru sırayla kurma (e^(x²) tipi integrand)',
      prediction: 'Listede 3. başlık. Son duyuma göre hazır bir integralin sırasını değiştirmek sorulmayabilir; ama ortalama değerde integrali bölgeden kendin kurarken doğru sırayı seçmek yine gerekir. e^(x²) gibi bir integrand bunu ölçmenin en doğal yolu: yanlış sırayı seçen takılır, doğru sırayı seçen iki satırda bitirir.',
      question: [
        math`\(D\) köşeleri \((0,0)\), \((1,0)\) ve \((1,1)\) olan üçgen bölge olmak üzere \(f(x,y)=e^{x^2}\) fonksiyonunun \(D\) üzerindeki ortalama değerini bulunuz.`
      ],
      topic: {
        title: 'Ortalama değer + doğru sıra',
        explanation: [math`\(f_{\text{ort}}=\frac{1}{A(D)}\iint_Df\,dA\). Payda kolay (üçgen alanı \(\frac12\)). Payda dikkat: \(e^{x^2}\)'nin \(x\)'e göre ilkeli yok, bu yüzden \(x\) **dışta** olmalı, yani \(dy\,dx\) sırası. Bu sırada dışarıya \(x\) çarpanı çıkar ve \(xe^{x^2}\) doğrudan integre edilir.`]
      },
      steps: [
        math`**Bölge ve alan.** Kenarlar \(y=0\), \(x=1\), \(y=x\). \(D:\ 0\le x\le1,\ 0\le y\le x\). \(A(D)=\frac12\cdot1\cdot1=\frac12\).`,
        math`**Sırayı seç.** \(dx\,dy\) sırasında iç integral \(\int_y^1e^{x^2}dx\) olur: alınamaz. \(dy\,dx\) sırası:
\[\iint_De^{x^2}dA=\int_0^1\int_0^xe^{x^2}\,dy\,dx=\int_0^1xe^{x^2}\,dx.\]`,
        math`**Hesapla.**
\[\int_0^1xe^{x^2}dx=\frac12e^{x^2}\Big|_0^1=\frac{e-1}2.\]`,
        math`**Ortalama.**
\[f_{\text{ort}}=\frac{(e-1)/2}{1/2}=e-1\approx1.72.\]
Kontrol: \(D\)'de \(1\le e^{x^2}\le e\approx2.72\); ortalama bu aralıkta ✓.`,
        math`**Puanlama (25 p).** Bölge ve alan 6 p · doğru sıranın seçilmesi ve sınırlar 9 p · integral 6 p · alana bölme 4 p.`,
        math`**Sık yapılan hata.** (1) \(dx\,dy\) sırasıyla başlayıp \(\int e^{x^2}dx\)'te takılmak; böyle bir an gelirse hemen sıra değiştir. (2) En sonda alana bölmeyi unutup \(\frac{e-1}2\) yazmak: soru "ortalama" diyorsa sonuçta bir bölme olmalı.`
      ],
      answer: math`\(f_{\text{ort}}=e-1\)`,
      plots: [{id: 'ai2-s2', caption: 'D: köşeleri (0,0), (1,0), (1,1) olan üçgen; dikey dilimler 0 ≤ y ≤ x (x dışta).'}]
    }
  ];

  const claudeExam2 = [
    {
      number: '1',
      points: 25,
      minutes: 13,
      title: 'Kritik noktaları bulma ve sınıflandırma',
      topicLabel: 'Ekstremum ve uzaklık',
      module: 'extrema',
      difficulty: 'orta',
      generated: true,
      sourceQuestion: '11 Aralık tahtasındaki kritik nokta sorusu ve 12. hafta tahtasının köşesinde yarım kalan kritik nokta sorusu',
      prediction: 'Hoca kritik nokta sınıflandırmayı iki derste üst üste tahtaya yazdı (11 Aralık\'ta tam, 12. haftada köşede yarım kalan bir soru). Sıra değiştirme çıkmazsa boşalan yere en uygun aday; Tahmin 1\'deki uzaklık sorusunun kardeşi.',
      question: [
        math`\(f(x,y)=x^3+y^3-3xy\) fonksiyonunun kritik noktalarını bulunuz ve ikinci türev testi ile sınıflandırınız.`
      ],
      topic: {
        title: 'Kritik nokta + ikinci türev testi',
        explanation: [math`Kritik noktalar \(f_x=0\) ve \(f_y=0\)'ın ortak çözümleridir. Sınıflandırmada ders notundaki kural: \(A=f_{xx},\ B=f_{xy},\ C=f_{yy}\) olmak üzere \(B^2-AC>0\) eyer noktası; \(B^2-AC<0\) ise yerel ekstremum (\(A>0\) minimum, \(A<0\) maksimum); \(B^2-AC=0\) test sonuç vermez.`, math`Sistemi çözerken bir denklemden bir değişkeni çekip öbürüne koy; çıkan polinomu çarpanlarına ayır. Kök kaçırmamak için çarpanları tek tek sıfıra eşitle.`]
      },
      steps: [
        math`**Birinci türevler.**
\[f_x=3x^2-3y=0\Rightarrow y=x^2,\qquad f_y=3y^2-3x=0\Rightarrow x=y^2.\]`,
        math`**Sistemi çöz.** \(y=x^2\)'yi ikinciye koy: \(x=x^4\Rightarrow x(x^3-1)=0\Rightarrow x=0\) ya da \(x=1\). Karşılık gelen \(y=x^2\): \((0,0)\) ve \((1,1)\). (\(x^3=1\)'in tek reel kökü 1'dir.)`,
        math`**İkinci türevler.**
\[A=f_{xx}=6x,\qquad B=f_{xy}=-3,\qquad C=f_{yy}=6y.\]`,
        math`**Sınıflandır.**
\[(0,0):\ A=0,\ B=-3,\ C=0\Rightarrow B^2-AC=9>0\ \Rightarrow\ \text{eyer noktası}.\]
\[(1,1):\ A=6,\ B=-3,\ C=6\Rightarrow B^2-AC=9-36=-27<0,\ A>0\ \Rightarrow\ \text{yerel minimum},\ f(1,1)=-1.\]`,
        math`**Sezgi.** \((0,0)\) yakınında \(y=x\) doğrusu boyunca \(f=2x^3-3x^2\approx-3x^2<0\), \(y=-x\) boyunca \(f=3x^2>0\): bir yönde düşüyor, öbüründe artıyor, yani eyer.`,
        math`**Puanlama (25 p).** Birinci türevler 4 p · iki kritik noktanın bulunması 8 p · ikinci türevler 4 p · iki sınıflandırma ve minimum değer 9 p.`,
        math`**Sık yapılan hata.** (1) \(x=x^4\)'ü \(x^4\)'e bölerek \(x^3=1\) yazıp \(x=0\) kökünü kaybetmek; asla değişkene bölme, çarpanlara ayır. (2) \(B^2-AC\) ile kitaplardaki \(AC-B^2\) kuralının işaretlerini karıştırmak. (3) Yerel minimum noktasını verip değerini (\(-1\)) yazmamak.`
      ],
      answer: math`\((0,0)\) eyer noktası; \((1,1)\) yerel minimum, \(f(1,1)=-1\).`
    },
    {
      number: '2',
      points: 25,
      minutes: 12,
      title: 'İki parçalı bölgede alan',
      topicLabel: 'Alan',
      module: 'double-integrals',
      difficulty: 'orta',
      generated: true,
      sourceQuestion: 'Hocanın listesindeki 1. başlık; iki eğri arası alan, kesişimde taraf değiştiren eğriler',
      prediction: 'Tahmin 1\'de alan sorusu dilim yönü seçtiriyordu. Diğer klasik tuzak: iki eğri ikiden fazla noktada kesişir ve aralarda "üstteki" eğri değişir. Hoca alanın negatif çıkmayacağını ve bölgeyi parçalara ayırmayı ölçmek için bu tipi sorabilir.',
      question: [
        math`\(y=x^3\) ve \(y=4x\) eğrileri arasında kalan bölgenin (tüm parçalarıyla) alanını iki katlı integralle hesaplayınız.`
      ],
      topic: {
        title: 'Eğriler taraf değiştirirse bölgeyi böl',
        explanation: [math`Alan \(\iint_D1\,dA\) ve iç integral "üst \(-\) alt" verir. Ama iki eğri üç noktada kesişiyorsa her aralıkta hangisinin üstte olduğu değişebilir. Tek integralle \(\int_{-2}^{2}(4x-x^3)\,dx\) yazarsan iki parça birbirini götürür ve \(0\) bulursun; alan sıfır olamaz. Çözüm: kesişim noktalarında böl, her parçada üst eğriyi test et. Simetri varsa bir parçayı hesaplayıp iki ile çarp.`]
      },
      steps: [
        math`**Kesişim noktaları.** \(x^3=4x\Rightarrow x(x^2-4)=0\Rightarrow x=-2,\ 0,\ 2\). Noktalar \((-2,-8)\), \((0,0)\), \((2,8)\).`,
        math`**Her aralıkta üst eğriyi test et.** \(x=1\): \(4x=4>x^3=1\), doğru üstte. \(x=-1\): \(4x=-4<x^3=-1\), kübik üstte. İki parça:
\[D_1:\ 0\le x\le2,\ x^3\le y\le4x;\qquad D_2:\ -2\le x\le0,\ 4x\le y\le x^3.\]`,
        math`**Sağ parça.**
\[A_1=\int_0^2\int_{x^3}^{4x}dy\,dx=\int_0^2(4x-x^3)\,dx=\Big(2x^2-\frac{x^4}4\Big)\Big|_0^2=8-4=4.\]`,
        math`**Sol parça ve toplam.** Bölge orijine göre simetrik (\(x\to-x,\ y\to-y\) iki eğriyi de korur), dolayısıyla \(A_2=4\). Kontrol: \(\int_{-2}^0(x^3-4x)\,dx=\Big(\frac{x^4}4-2x^2\Big)\Big|_{-2}^0=0-(4-8)=4\) ✓.
\[A=A_1+A_2=8.\]`,
        math`**Puanlama (25 p).** Kesişim noktaları 5 p · her parçada doğru üst/alt eğri 8 p · integrallerin hesabı 8 p · toplam 4 p. Tek integralle \(0\) bulan öğrenci büyük ölçüde puan kaybeder.`,
        math`**Sık yapılan hata.** \(\int_{-2}^{2}(4x-x^3)dx=0\) yazıp "alan 0" demek; ya da yalnızca sağ parçayı hesaplayıp \(4\) yazmak. Soru "tüm parçalarıyla" diyorsa iki parçayı da topla.`
      ],
      answer: math`\(A=8\)`,
      plots: [{id: 't2-q2', caption: 'y = x³ (turuncu) ile y = 4x (yeşil) arası iki parça; sağda doğru üstte, solda kübik üstte. (Dikey ölçek sıkıştırılmış.)'}]
    },
    {
      number: '3',
      points: 25,
      minutes: 16,
      title: 'Parabolik silindir ve eğik düzlem arasında hacim',
      topicLabel: 'Hacim',
      module: 'double-integrals',
      difficulty: 'zor',
      generated: true,
      sourceQuestion: 'Hocanın listesindeki 2. başlık; tabanı bir yan yüzey ile z = 0 kesişiminden bulma',
      prediction: 'Tahmin 1\'deki hacimde taban üçgendi. Bir adım zorunu: yan yüzey parabolik silindir (y = x²), tavan eğik düzlem (y + z = 2). Tabanın sınırını tavanın z = 0 olduğu doğru (y = 2) ile parabol belirler. Kutupsal olmayan hacim sorularının en sık gelen tipi.',
      question: [
        math`\(y=x^2\) parabolik silindiri ile \(z=0\) ve \(y+z=2\) düzlemleri tarafından sınırlanan cismin hacmini bulunuz.`
      ],
      topic: {
        title: 'Tavan, yan yüzey ve zemin',
        explanation: [math`Üç yüzeyin rolünü ayır: \(z=0\) zemin, \(y+z=2\) yani \(z=2-y\) tavan, \(y=x^2\) ise \(z\) içermediği için dikey bir yan duvardır (parabolik silindir). Taban \(D\): parabolün içi (\(y\ge x^2\)) ve tavanın zemine değdiği \(y=2\) doğrusunun altı.`, math`Integrand \(2-y\) yalnızca \(y\)'ye bağlı olduğu için yatay dilim (\(dx\,dy\)) iç integrali çarpmaya indirger: \(\int_{-\sqrt y}^{\sqrt y}dx=2\sqrt y\).`]
      },
      steps: [
        math`**Tabanı bul.** Tavan \(z=2-y\ge0\iff y\le2\). Yan duvar \(y=x^2\), cisim parabolün içinde (\(y\ge x^2\)). \(x^2=2\Rightarrow x=\pm\sqrt2\).
\[D:\ 0\le y\le2,\qquad-\sqrt y\le x\le\sqrt y.\]`,
        math`**Hacmi kur.**
\[V=\iint_D(2-y)\,dA=\int_0^2\int_{-\sqrt y}^{\sqrt y}(2-y)\,dx\,dy.\]`,
        math`**İç integral.**
\[\int_{-\sqrt y}^{\sqrt y}(2-y)\,dx=2\sqrt y\,(2-y)=4y^{1/2}-2y^{3/2}.\]`,
        math`**Dış integral.**
\[V=\int_0^2\left(4y^{1/2}-2y^{3/2}\right)dy=\Big(\frac83y^{3/2}-\frac45y^{5/2}\Big)\Big|_0^2=\frac83\cdot2\sqrt2-\frac45\cdot4\sqrt2=\frac{16\sqrt2}{3}-\frac{16\sqrt2}{5}=\frac{32\sqrt2}{15}.\]
(\(2^{3/2}=2\sqrt2\), \(2^{5/2}=4\sqrt2\).) Yaklaşık \(3.02\).`,
        math`**Kontrol: dikey dilim.** \(-\sqrt2\le x\le\sqrt2,\ x^2\le y\le2\):
\[\int_{x^2}^2(2-y)\,dy=\frac{(2-x^2)^2}{2},\qquad V=\int_0^{\sqrt2}(2-x^2)^2dx=\int_0^{\sqrt2}(4-4x^2+x^4)dx=4\sqrt2-\frac{8\sqrt2}3+\frac{4\sqrt2}5=\frac{32\sqrt2}{15}\ ✓.\]`,
        math`**Puanlama (25 p).** Yüzeylerin rolü ve taban 9 p · integralin kurulması 7 p · hesap 9 p.`,
        math`**Sık yapılan hata.** (1) \(y=x^2\)'yi tavan sanıp \(\iint x^2\,dA\) kurmak; \(z\) içermeyen denklem dikey duvardır. (2) Yatay dilimde \(x\)'i \(0\)'dan \(\sqrt y\)'ye alıp yarım hacim bulmak. (3) \(2^{3/2}\) ve \(2^{5/2}\)'yi yanlış hesaplamak.`
      ],
      answer: math`\(V=\dfrac{32\sqrt2}{15}\)`,
      plots: [{id: 't2-q3', caption: 'Cismin tabanı: y = x² parabolü ile y = 2 doğrusu (tavanın z = 0 olduğu yer) arası. Yatay dilimler −√y ≤ x ≤ √y.'}]
    },
    {
      number: '4',
      points: 25,
      minutes: 13,
      title: 'Ortalama değer (yatay sıra zorunlu)',
      topicLabel: 'Ortalama değer',
      module: 'double-integrals',
      difficulty: 'orta',
      generated: true,
      sourceQuestion: 'Hocanın listesindeki 3. başlık; sin(y²) ile sıra seçimi (e^(x²) kalıbının y\'li hâli)',
      prediction: 'Tahmin 1\'deki ortalama değer sorusunda x dışarıda olmalıydı. Hoca aynı fikri değişkenleri çevirerek sorabilir: integrand yalnızca y\'ye bağlı ve ilkelsiz, bu yüzden y dışarıda, yani yatay dilimle (dx dy) çalışmak gerekir. Bu bir sıra değiştirme sorusu değil; integrali bölgeden ilk kez kurarken doğru sırayı seçiyorsun. Bölge üçgen olduğu için alan kolay, puan sırayı doğru seçmekte.',
      question: [
        math`\(D\) köşeleri \((0,0)\), \((0,\sqrt\pi)\) ve \((\sqrt\pi,\sqrt\pi)\) olan üçgen bölge olmak üzere \(f(x,y)=\sin\!\left(y^2\right)\) fonksiyonunun \(D\) üzerindeki ortalama değerini bulunuz.`
      ],
      topic: {
        title: 'İlkelsiz değişken dışarıda kalır',
        explanation: [math`\(\int\sin(y^2)\,dy\) elemanter değil; bu yüzden \(y\) **dış** integral olmalı. Sabit \(y\) için \(x\), \(0\)'dan \(y\)'ye gider ve dışarıya \(y\) çarpanı çıkar: \(y\sin(y^2)\), \(-\frac12\cos(y^2)\)'nin türevidir. Sonra her ortalama değer sorusundaki gibi alana böl.`]
      },
      steps: [
        math`**Bölge ve alan.** Kenarlar \(x=0\), \(y=\sqrt\pi\) ve \(y=x\). Üçgen \(y=x\) doğrusunun **üstünde**: \(D:\ 0\le y\le\sqrt\pi,\ 0\le x\le y\). Alan \(\frac12\cdot\sqrt\pi\cdot\sqrt\pi=\frac\pi2\).`,
        math`**Sırayı seç.** \(dy\,dx\) sırasında iç integral \(\int_x^{\sqrt\pi}\sin(y^2)\,dy\) olur: alınamaz. Yatay dilim (\(dx\,dy\)):
\[\iint_D\sin(y^2)\,dA=\int_0^{\sqrt\pi}\int_0^{y}\sin(y^2)\,dx\,dy=\int_0^{\sqrt\pi}y\sin(y^2)\,dy.\]`,
        math`**Hesapla: \(u=y^2\).**
\[\int_0^{\sqrt\pi}y\sin(y^2)\,dy=-\frac12\cos(y^2)\Big|_0^{\sqrt\pi}=-\frac12(\cos\pi-\cos0)=-\frac12(-1-1)=1.\]`,
        math`**Ortalama.**
\[f_{\text{ort}}=\frac{1}{\pi/2}=\frac2\pi\approx0.64.\]
Kontrol: \(D\)'de \(0\le y^2\le\pi\), yani \(0\le\sin(y^2)\le1\); ortalama bu aralıkta ✓.`,
        math`**Puanlama (25 p).** Bölge ve alan 6 p · doğru sıra ve sınırlar 9 p · integral 6 p · alana bölme 4 p.`,
        math`**Sık yapılan hata.** (1) Üçgeni \(y=x\)'in altı sanıp \(0\le y\le x\) yazmak: köşe \((0,\sqrt\pi)\) \(y\) ekseni üzerinde, bölge doğrunun üstünde. (2) \(\cos\pi=-1\) işaretinde hata yapıp integrali \(0\) bulmak. (3) Alana bölmeyi unutup \(1\) yazmak.`
      ],
      answer: math`\(f_{\text{ort}}=\dfrac2\pi\)`,
      plots: [{id: 't2-q4', caption: 'D: y = x doğrusunun üstü, y = √π doğrusunun altı, x ≥ 0. Yatay dilimler 0 ≤ x ≤ y (y dışta).'}]
    }
  ];

  const claudeExams = [
    {id: 'tahmin-1', title: 'Tahmin 1', questions: claudeExam},
    {id: 'tahmin-2', title: 'Tahmin 2', questions: claudeExam2}
  ];

  const green = '#436a51';
  const orange = '#ba694a';
  const shade = '#d8e7cd';
  const tau = 2 * Math.PI;
  const polarPoint = (r, theta) => [r * Math.cos(theta), r * Math.sin(theta)];
  const universityPolarPlots = {
    'university-cardioid': {
      inner: theta => 1 + Math.cos(theta)
    },
    'university-polar-tobb4': {
      inner: theta => 1 + Math.sin(theta),
      outer: theta => 3 * Math.sin(theta),
      bounds: [Math.PI / 6, 5 * Math.PI / 6],
      outerEnd: Math.PI,
      centerY: 1.5
    },
    'university-polar-tobb5': {
      inner: theta => 2 * (1 + Math.sin(theta)),
      outer: () => 3,
      bounds: [5 * Math.PI / 6, 13 * Math.PI / 6],
      centerY: 0.5,
      scale: 43
    },
    'university-polar-wisconsin': {
      inner: theta => 1 + Math.cos(theta),
      outer: theta => 3 * Math.cos(theta),
      bounds: [-Math.PI / 3, Math.PI / 3],
      outerStart: -Math.PI / 2,
      outerEnd: Math.PI / 2
    }
  };

  const regionViews = {
    'vize2-arcsin': {scale: 150, centerX: 0.8, centerY: 0.45},
    'vize2-exp': {scale: 95, centerX: 0.9, centerY: 1.3},
    'vize2-triangle': {scale: 115, centerX: 1, centerY: 1.05},
    'vize2-ln3': {scale: 120, centerX: 0.6, centerY: 1},
    'vize2p-parabola': {scale: 150, centerX: 0.6, centerY: 0.45},
    'vize2p-sin': {scale: 52, centerX: 1.6, centerY: 1.6},
    'vize2p-cube': {scale: 110, scaleY: 34, centerX: 0.9, centerY: 4},
    'vize2p-triangle': {scale: 140, centerX: 1, centerY: 0.45},
    'vize2p-area': {scale: 55, centerX: 0.5, centerY: 1.8},
    'vize2p-base': {scale: 72, centerX: 1.4, centerY: 0.9},
    'vize2p-avg': {scale: 190, centerX: 0.5, centerY: 0.45}
  };

  const circle = radius => ({param: 'polar', fn: () => radius, range: [0, tau], color: 'green'});
  const aiPlots = {
    'ai2-s1': {view: {scale: 62, centerX: 2, centerY: 1}, kind: 'h', range: [0, 2], lo: () => 0, hi: y => y * y,
      curves: [{fn: Math.sqrt, range: [0, 4.6], color: 'orange'}, {fn: () => 2, range: [0, 4], color: 'green'}],
      labels: [['y = √x  (x = y²)', 3, 1.73, 8, 18, 'orange'], ['y = 2', 0, 2, -46, 5], ['4', 4, 0, -4, 20]]},
    'ai2-s2': {view: {scale: 200, centerX: 0.55, centerY: 0.4}, kind: 'v', range: [0, 1], lo: () => 0, hi: x => x,
      curves: [{fn: x => x, range: [-0.1, 1.12], color: 'orange'}, {param: 'y', fn: () => 1, range: [0, 1], color: 'green'}],
      labels: [['y = x', 1.1, 1.1, 8, 4, 'orange'], ['x = 1', 1, 0.45, 8, 0], ['1', 1, 0, -4, 20]]},
    'ai2-s3': {view: {scale: 200, centerX: 0.55, centerY: 0.4}, kind: 'h', range: [0, 1], lo: () => 0, hi: Math.sqrt,
      curves: [{fn: x => x * x, range: [0, 1.1], color: 'orange'}, {fn: () => 1, range: [0, 1], color: 'green'}],
      labels: [['y = x²  (x = √y)', 0.8, 0.64, 8, 16, 'orange'], ['y = 1', 0, 1, -44, 5]]},
    'ai2-a1': {view: {scale: 100, centerX: 1, centerY: 0}, kind: 'h', range: [-1, 1], lo: y => y * y, hi: y => 2 - y * y,
      curves: [{param: 'y', fn: y => y * y, range: [-1.35, 1.35], color: 'orange'}, {param: 'y', fn: y => 2 - y * y, range: [-1.35, 1.35], color: 'green'}],
      points: [[1, 1], [1, -1]],
      labels: [['x = y²', 0.64, -0.8, -58, 5, 'orange'], ['x = 2 − y²', 1.36, -0.8, 8, 5], ['(1, 1)', 1, 1, 8, -6], ['(1, −1)', 1, -1, 8, 18]]},
    'ai2-a3': {view: {scale: 62, centerX: 2, centerY: 1.3}, kind: 'h', range: [0, 3], lo: y => y / 3, hi: y => 4 - y,
      curves: [{param: 'y', fn: y => y / 3, range: [0, 3], color: 'green'}, {param: 'y', fn: y => 4 - y, range: [0, 3], color: 'green'}],
      points: [[0, 0], [4, 0], [1, 3]],
      labels: [['x = y/3', 0.5, 1.5, -66, 0], ['x = 4 − y', 2.5, 1.5, 8, 0], ['(1, 3)', 1, 3, 8, 0], ['(4, 0)', 4, 0, -8, 20]]},
    'ai2-a4': {view: {scale: 70, centerX: 0, centerY: 0.55}, kind: 'polar', range: [0, Math.PI], lo: () => 1, hi: t => 1 + Math.sin(t),
      curves: [circle(1), {param: 'polar', fn: t => 1 + Math.sin(t), range: [0, tau], color: 'orange'}],
      labels: [['r = 1 + sin θ', 0, 2, 8, -4, 'orange'], ['r = 1', 1, 0, 4, 18]]},
    'ai2-a5': {view: {scale: 70, centerX: 0.8, centerY: 0.6}, kind: 'polar', range: [0, Math.PI / 4], lo: () => 1, hi: () => 2,
      curves: [{...circle(1), range: [0, Math.PI / 2]}, {...circle(2), range: [0, Math.PI / 2]}, {fn: x => x, range: [0, 2.1], color: 'orange'}],
      labels: [['y = x  (θ = π/4)', 1.5, 1.5, 10, 0, 'orange'], ['r = 1', 1, 0, -14, 18], ['r = 2', 2, 0, -14, 18]]},
    'ai2-disk1': {view: {scale: 110, centerX: 0, centerY: 0}, kind: 'polar', range: [0, tau], lo: () => 0, hi: () => 1, slices: 6,
      curves: [circle(1)], labels: [['x² + y² = 1', 0.72, 0.72, 8, -4]]},
    'ai2-disk2': {view: {scale: 62, centerX: 0, centerY: 0}, kind: 'polar', range: [0, tau], lo: () => 0, hi: () => 2, slices: 6,
      curves: [circle(2)], labels: [['x² + y² = 4', 1.42, 1.42, 8, -4]]},
    'ai2-unit-tri': {view: {scale: 200, centerX: 0.45, centerY: 0.4}, kind: 'v', range: [0, 1], lo: () => 0, hi: x => 1 - x,
      curves: [{fn: x => 1 - x, range: [0, 1], color: 'green'}], points: [[1, 0], [0, 1], [1 / 3, 1 / 3]],
      labels: [['x + y = 1', 0.5, 0.5, 8, -6], ['(1/3, 1/3)', 1 / 3, 1 / 3, 8, 16]]},
    'ai2-h4': {view: {scale: 48, centerX: 0, centerY: 2}, kind: 'v', range: [-2, 2], lo: x => x * x, hi: () => 4,
      curves: [{fn: x => x * x, range: [-2.3, 2.3], color: 'orange'}, {fn: () => 4, range: [-2, 2], color: 'green'}],
      points: [[-2, 4], [2, 4]], labels: [['y = x²', 1.6, 2.56, 10, 10, 'orange'], ['y = 4', 2, 4, 8, -6]]},
    'ai2-rect': {view: {scale: 70, centerX: 1, centerY: 1.4}, kind: 'v', range: [0, 2], lo: () => 0, hi: () => 3,
      curves: [{param: 'y', fn: () => 2, range: [0, 3], color: 'green'}, {fn: () => 3, range: [0, 2], color: 'green'}],
      labels: [['2', 2, 0, -4, 20], ['3', 0, 3, -16, 5]]},
    'ai2-sin': {view: {scale: 80, centerX: 1.6, centerY: 0.6}, kind: 'v', range: [0, Math.PI], lo: () => 0, hi: Math.sin,
      curves: [{fn: Math.sin, range: [0, Math.PI], color: 'orange'}],
      labels: [['y = sin x', Math.PI / 2, 1, 8, -6, 'orange'], ['π', Math.PI, 0, -4, 20]]},
    'ct-q2': {view: {scale: 110, centerX: 1, centerY: 0.5}, kind: 'h', range: [0, 1], lo: y => y * y, hi: y => 2 - y,
      curves: [{fn: Math.sqrt, range: [0, 2.3], color: 'orange'}, {fn: x => 2 - x, range: [0.4, 2.2], color: 'green'}],
      points: [[0, 0], [1, 1], [2, 0]],
      labels: [['y = √x  (x = y²)', 0, 0.6, -128, 0, 'orange'], ['y = 2 − x  (x = 2 − y)', 1.5, 0.5, 10, 0], ['(1, 1)', 1, 1, 6, -8], ['(2, 0)', 2, 0, -8, 20]]},
    'ct-q3': {view: {scale: 85, centerX: 1, centerY: 0.9}, kind: 'v', range: [0, 2], lo: () => 0, hi: x => x,
      curves: [{fn: x => x, range: [0, 2.15], color: 'orange'}, {param: 'y', fn: () => 2, range: [0, 2], color: 'green'}],
      points: [[2, 0], [2, 2]],
      labels: [['y = x', 1, 1.15, -50, 0, 'orange'], ['x = 2  (4 − x² = 0)', 2, 1, 8, 0], ['(2, 2)', 2, 2, 8, -4]]},
    't2-q1': {view: {scale: 120, centerX: 1.6, centerY: 0.45}, kind: 'v', range: [1, Math.E], lo: () => 0, hi: Math.log,
      curves: [{fn: Math.log, range: [0.35, 3.1], color: 'orange'}, {param: 'y', fn: () => Math.E, range: [0, 1], color: 'green'}, {fn: () => 1, range: [0, Math.E], color: 'green', dash: [3, 4]}],
      points: [[1, 0], [Math.E, 1]],
      labels: [['y = ln x  (x = eʸ)', 1.6, 0.47, -150, -4, 'orange'], ['x = e', Math.E, 0.5, 8, 0], ['1', 1, 0, -4, 20], ['y = 1', 0, 1, -44, 5]]},
    't2-q2': {view: {scale: 60, scaleY: 18, centerX: 0, centerY: 0}, kind: 'v', range: [0, 2], lo: x => x ** 3, hi: x => 4 * x,
      extra: [{kind: 'v', range: [-2, 0], lo: x => 4 * x, hi: x => x ** 3}],
      curves: [{fn: x => x ** 3, range: [-2.15, 2.15], color: 'orange'}, {fn: x => 4 * x, range: [-2.3, 2.3], color: 'green'}],
      points: [[-2, -8], [0, 0], [2, 8]],
      labels: [['y = x³', 2.05, 8.5, 8, 4, 'orange'], ['y = 4x', 2.25, 7, 8, 18], ['(2, 8)', 2, 8, -50, -4], ['(−2, −8)', -2, -8, 10, 4]]},
    't2-q3': {view: {scale: 80, centerX: 0, centerY: 1}, kind: 'h', range: [0, 2], lo: y => -Math.sqrt(y), hi: Math.sqrt,
      curves: [{fn: x => x * x, range: [-1.6, 1.6], color: 'orange'}, {fn: () => 2, range: [-Math.SQRT2, Math.SQRT2], color: 'green'}],
      points: [[-Math.SQRT2, 2], [Math.SQRT2, 2]],
      labels: [['y = x²', 1.25, 1.56, 10, 10, 'orange'], ['y = 2  (z = 0)', Math.SQRT2, 2, 8, -6]]},
    't2-q4': {view: {scale: 110, centerX: 0.8, centerY: 0.85}, kind: 'h', range: [0, Math.sqrt(Math.PI)], lo: () => 0, hi: y => y,
      curves: [{fn: x => x, range: [-0.1, 1.9], color: 'orange'}, {fn: () => Math.sqrt(Math.PI), range: [0, Math.sqrt(Math.PI)], color: 'green'}],
      points: [[0, Math.sqrt(Math.PI)], [Math.sqrt(Math.PI), Math.sqrt(Math.PI)]],
      labels: [['y = x', 1.2, 1.0, 8, 12, 'orange'], ['y = √π', 0, Math.sqrt(Math.PI), -50, 5], ['(√π, √π)', Math.sqrt(Math.PI), Math.sqrt(Math.PI), 8, -6]]}
  };

  function sample(start, end, point, count = 100) {
    return Array.from({length: count + 1}, (_, i) => point(start + (end - start) * i / count));
  }

  function drawPlot(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const {width, height} = canvas;
    const plotId = canvas.dataset.teacherPlot;
    const polarPlot = universityPolarPlots[plotId];
    const aiPlot = aiPlots[plotId];
    const view = polarPlot || regionViews[plotId] || aiPlot?.view;
    const scale = view?.scale ?? 62;
    const scaleY = view?.scaleY ?? scale;
    const axisY = height / 2 + scaleY * (view?.centerY ?? 0);
    const axisX = width / 2 - scale * (view?.centerX ?? 0);
    const pixel = ([x, y]) => [axisX + scale * x, axisY - scaleY * y];
    function path(points, {stroke, fill, dash = []} = {}) {
      ctx.beginPath();
      ctx.moveTo(...pixel(points[0]));
      points.slice(1).forEach(point => ctx.lineTo(...pixel(point)));
      if (fill) {
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.setLineDash(dash);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    function point(x, y, included = true) {
      ctx.beginPath();
      ctx.arc(...pixel([x, y]), 4, 0, tau);
      ctx.fillStyle = included ? green : '#f4f6ed';
      ctx.fill();
      ctx.strokeStyle = green;
      ctx.stroke();
    }
    function axes() {
      path([[-axisX / scale, 0], [(width - axisX) / scale, 0]], {stroke: '#92998b'});
      path([[0, (axisY - height) / scaleY], [0, axisY / scaleY]], {stroke: '#92998b'});
      ctx.fillStyle = '#52634f';
      ctx.font = '15px sans-serif';
      ctx.fillText('x', width - 20, axisY - 8);
      ctx.fillText('y', axisX + 8, 20);
    }
    function label(text, x, y, dx = 6, dy = -6, color = green) {
      const [px, py] = pixel([x, y]);
      ctx.fillStyle = color;
      ctx.font = '14px sans-serif';
      ctx.fillText(text, px + dx, py + dy);
    }
    function slices(segments) {
      segments.forEach(segment => path(segment, {stroke: '#9bb58c', dash: [4, 4]}));
    }
    const arc = (r, a, b) => sample(a, b, theta => polarPoint(r, theta));
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 2;

    if (aiPlot) {
      const {kind, range: [a, b], lo, hi} = aiPlot;
      const regions = [{kind, range: [a, b], lo, hi}, ...(aiPlot.extra || [])];
      const atOf = region => ({v: (x, f) => [x, f(x)], h: (y, f) => [f(y), y], polar: (t, f) => polarPoint(f(t), t)})[region.kind];
      regions.forEach(region => {
        const [ra, rb] = region.range, place = atOf(region);
        path([...sample(ra, rb, s => place(s, region.lo), 200), ...sample(rb, ra, s => place(s, region.hi), 200)], {fill: shade});
      });
      axes();
      const count = aiPlot.slices ?? 4;
      regions.forEach(region => {
        const [ra, rb] = region.range, place = atOf(region);
        for (let i = 1; i <= count; i++) {
          const s = ra + (rb - ra) * i / (count + 1);
          path([place(s, region.lo), place(s, region.hi)], {stroke: '#9bb58c', dash: [4, 4]});
        }
      });
      (aiPlot.curves || []).forEach(({param = 'x', fn, range: [start, end], color, dash = []}) => {
        const point = param === 'y' ? t => [fn(t), t] : param === 'polar' ? t => polarPoint(fn(t), t) : t => [t, fn(t)];
        path(sample(start, end, point, 240), {stroke: color === 'orange' ? orange : green, dash});
      });
      (aiPlot.points || []).forEach(([x, y]) => point(x, y));
      (aiPlot.labels || []).forEach(([text, x, y, dx, dy, color]) => label(text, x, y, dx, dy, color === 'orange' ? orange : green));
      return;
    }

    if (polarPlot) {
      const {inner, outer, bounds, outerStart = 0, outerEnd = tau} = polarPlot;
      const curve = (radius, start, end) => sample(start, end, theta => polarPoint(radius(theta), theta), 180);
      if (bounds) {
        const [start, end] = bounds;
        path([...curve(outer, start, end), ...curve(inner, end, start)], {fill: shade});
      }
      axes();
      if (outer) path(curve(outer, outerStart, outerEnd), {stroke: green});
      path(curve(inner, 0, tau), {stroke: orange});
      return;
    }

    switch (plotId) {
      case 'university-domain-strip': {
        const bottom = (axisY - height) / scale;
        const top = axisY / scale;
        path([[-1, bottom], [1, bottom], [1, top], [-1, top]], {fill: shade});
        axes();
        path([[-1, bottom], [-1, top]], {stroke: green});
        path([[1, bottom], [1, top]], {stroke: green});
        ctx.fillStyle = green;
        ctx.fillText('−1', width / 2 - scale - 23, axisY + 21);
        ctx.fillText('1', width / 2 + scale + 7, axisY + 21);
        break;
      }
      case 'quarter-annulus': {
        const inner = arc(1, 0, Math.PI / 2);
        const outer = arc(2, 0, Math.PI / 2);
        path([...inner, ...outer.slice().reverse()], {fill: shade});
        axes();
        path(inner, {stroke: green});
        path(outer, {stroke: green, dash: [6, 4]});
        path([[1, 0], [2, 0]], {stroke: green});
        path([[0, 1], [0, 2]], {stroke: green});
        point(2, 0, false);
        point(0, 2, false);
        break;
      }
      case 'polar-segment': {
        const a = -3 / Math.sqrt(2);
        const b = Math.sqrt(2);
        axes();
        path([[a, a], [b, b]], {stroke: green});
        point(a, a);
        point(b, b);
        break;
      }
      case 'opposite-sectors': {
        const sectors = [0, Math.PI].map(offset => arc(6, 2 * Math.PI / 3 + offset, 5 * Math.PI / 6 + offset));
        sectors.forEach(sector => path([[0, 0], ...sector], {fill: shade}));
        axes();
        sectors.forEach(sector => {
          path([sector[0], [0, 0], sector[sector.length - 1]], {stroke: green});
        });
        break;
      }
      case 'cardioid-circle': {
        const cardioid = (a, b) => sample(a, b, theta => polarPoint(1 + Math.cos(theta), theta));
        path([...arc(1, Math.PI / 2, 3 * Math.PI / 2), ...cardioid(3 * Math.PI / 2, Math.PI / 2)], {fill: shade});
        axes();
        path(arc(1, 0, tau), {stroke: green});
        path(cardioid(0, tau), {stroke: orange});
        break;
      }
      case 'vize2-arcsin': {
        const sine = sample(0, Math.PI / 2, x => [x, Math.sin(x)]);
        path([...sine, [Math.PI / 2, 0]], {fill: shade});
        axes();
        slices([0.3, 0.6, 0.9, 1.2].map(x => [[x, 0], [x, Math.sin(x)]]));
        path(sine, {stroke: orange});
        path([[Math.PI / 2, 0], [Math.PI / 2, 1]], {stroke: green});
        path([[0, 1], [Math.PI / 2, 1]], {stroke: '#92998b', dash: [3, 4]});
        label('y = sin x', 1.62, 0.62, 8, 0, orange);
        label('(x = arcsin y)', 1.62, 0.62, 8, 18, orange);
        label('π/2', Math.PI / 2, 0, -10, 20);
        label('1', 0, 1, -16, 5);
        break;
      }
      case 'vize2-exp': {
        const e = Math.E;
        const curve = sample(0, 1, x => [x, Math.exp(x)]);
        path([[0, e], ...curve.slice().reverse(), [0, 1]], {fill: shade});
        axes();
        slices([1.3, 1.7, 2.1, 2.5].map(y => [[0, y], [Math.log(y), y]]));
        path(sample(-1.6, 1.08, x => [x, Math.exp(x)]), {stroke: orange});
        path([[0, e], [1, e]], {stroke: green});
        path([[1, 0], [1, e]], {stroke: '#92998b', dash: [3, 4]});
        label('y = eˣ  (x = ln y)', 1.05, 2.2, 6, 0, orange);
        label('y = e', 0, e, -48, 5);
        label('1', 0, 1, -16, 5);
        label('1', 1, 0, -4, 20);
        break;
      }
      case 'vize2-triangle': {
        const corners = [[0, 0], [2, 0], [1, 2]];
        path(corners, {fill: shade});
        axes();
        slices([0.4, 0.8, 1.2, 1.6].map(y => [[y / 2, y], [(4 - y) / 2, y]]));
        path([...corners, [0, 0]], {stroke: green});
        corners.forEach(([x, y]) => point(x, y));
        label('x = y/2', 0, 1.2, -66, 0);
        label('x = (4−y)/2', 1.6, 1.2, 6, 0);
        label('(1,2)', 1, 2, 8, 0);
        label('(2,0)', 2, 0, -8, 20);
        break;
      }
      case 'vize2-ln3': {
        const a = Math.sqrt(Math.log(3));
        path([[0, 0], [a, 0], [a, 2 * a]], {fill: shade});
        axes();
        slices([0.25, 0.5, 0.75].map(x => [[x, 0], [x, 2 * x]]));
        path([[0, 0], [a, 2 * a]], {stroke: orange});
        path([[a, 0], [a, 2 * a]], {stroke: green});
        path([[0, 2 * a], [a, 2 * a]], {stroke: '#92998b', dash: [3, 4]});
        label('y = 2x  (x = y/2)', 0, 1.2, -132, 0, orange);
        label('x = √ln3', a, 1, 8, 0);
        label('2√ln3', 0, 2 * a, -52, 5);
        break;
      }
      case 'vize2p-parabola': {
        const curve = sample(0, 1, x => [x, x * x]);
        path([...curve, [1, 0]], {fill: shade});
        axes();
        slices([0.3, 0.5, 0.7, 0.9].map(x => [[x, 0], [x, x * x]]));
        path(sample(0, 1.15, x => [x, x * x]), {stroke: orange});
        path([[1, 0], [1, 1]], {stroke: green});
        label('y = x²  (x = √y)', 0, 0.6, -122, 0, orange);
        label('x = 1', 1, 0.5, 8, 0);
        label('1', 1, 0, -4, 20);
        break;
      }
      case 'vize2p-sin': {
        const pi = Math.PI;
        path([[0, 0], [0, pi], [pi, pi]], {fill: shade});
        axes();
        slices([0.6, 1.2, 1.8, 2.4].map(y => [[0, y], [y, y]]));
        path([[-0.6, -0.6], [3.6, 3.6]], {stroke: orange});
        path([[0, pi], [pi, pi]], {stroke: green});
        label('y = x  (x = y)', 2.1, 1.7, 8, 0, orange);
        label('y = π', 0, pi, -44, 5);
        point(pi, pi);
        label('(π, π)', pi, pi, 8, -4);
        break;
      }
      case 'vize2p-cube': {
        const curve = sample(0, 2, x => [x, x ** 3]);
        path([...curve, [2, 0]], {fill: shade});
        axes();
        slices([0.8, 1.2, 1.6, 1.85].map(x => [[x, 0], [x, x ** 3]]));
        path(sample(0, 2.02, x => [x, x ** 3]), {stroke: orange});
        path([[2, 0], [2, 8]], {stroke: green});
        path([[0, 8], [2, 8]], {stroke: '#92998b', dash: [3, 4]});
        label('y = x³  (x = ∛y)', 1.2, 4, -125, 0, orange);
        label('8', 0, 8, -18, 5);
        label('2', 2, 0, -4, 20);
        break;
      }
      case 'vize2p-triangle': {
        const corners = [[0, 0], [2, 0], [1, 1]];
        path(corners, {fill: shade});
        axes();
        slices([0.25, 0.5, 0.75].map(y => [[y, y], [2 - y, y]]));
        path([...corners, [0, 0]], {stroke: green});
        corners.forEach(([x, y]) => point(x, y));
        label('x = y', 0.4, 0.55, -50, 0);
        label('x = 2 − y', 1.6, 0.55, 8, 0);
        label('(1,1)', 1, 1, 8, -4);
        label('(2,0)', 2, 0, -8, 20);
        break;
      }
      case 'vize2p-area': {
        const lower = sample(-1, 2, x => [x, x * x]);
        path([...lower, [-1, 1]], {fill: shade});
        axes();
        slices([-0.5, 0, 0.5, 1, 1.5].map(x => [[x, x * x], [x, x + 2]]));
        path(sample(-1.9, 2.2, x => [x, x * x]), {stroke: orange});
        path([[-2.5, -0.5], [2.5, 4.5]], {stroke: green});
        point(-1, 1);
        point(2, 4);
        label('(−1, 1)', -1, 1, -60, 0);
        label('(2, 4)', 2, 4, 10, 4);
        label('y = x + 2', 0.3, 3.4, -95, 0);
        label('y = x²', 1.85, 2.5, 8, 0, orange);
        break;
      }
      case 'vize2p-base': {
        const corners = [[0, 0], [3, 0], [0, 2]];
        path(corners, {fill: shade});
        axes();
        slices([0.6, 1.2, 1.8, 2.4].map(x => [[x, 0], [x, (6 - 2 * x) / 3]]));
        path([[0, 2], [3, 0]], {stroke: orange});
        corners.slice(1).forEach(([x, y]) => point(x, y));
        label('2x + 3y = 6  (z = 0)', 1.5, 1, 8, 0, orange);
        label('3', 3, 0, -4, 20);
        label('2', 0, 2, -16, 5);
        break;
      }
      case 'vize2p-avg': {
        const upper = sample(0, 1, x => [x, Math.sqrt(x)], 200);
        const lower = sample(0, 1, x => [x, x * x]);
        path([...upper, ...lower.slice().reverse()], {fill: shade});
        axes();
        slices([0.2, 0.4, 0.6, 0.8].map(x => [[x, x * x], [x, Math.sqrt(x)]]));
        path(upper, {stroke: green});
        path(lower, {stroke: orange});
        point(1, 1);
        label('y = √x', 0.3, 0.6, -70, 0);
        label('y = x²', 0.75, 0.45, 8, 8, orange);
        label('(1, 1)', 1, 1, 8, -4);
        break;
      }
      case 'parabola-band': {
        const upper = sample(-3, 3, x => [x, x * x + 1]);
        const lower = sample(-3, 3, x => [x, x * x - 1]);
        path([...upper, ...lower.slice().reverse()], {fill: shade});
        axes();
        path(upper, {stroke: green});
        path(lower, {stroke: green});
        break;
      }
    }
  }

  window.MAT3_TEACHER_SOLUTIONS = {
    problems,
    claudeExam,
    claudeExams,
    drawPlots(root) {
      root.querySelectorAll('[data-teacher-plot]').forEach(drawPlot);
    }
  };
})();
