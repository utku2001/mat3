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
    }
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

  function sample(start, end, point, count = 100) {
    return Array.from({length: count + 1}, (_, i) => point(start + (end - start) * i / count));
  }

  function drawPlot(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const {width, height} = canvas;
    const plotId = canvas.dataset.teacherPlot;
    const polarPlot = universityPolarPlots[plotId];
    const scale = polarPlot?.scale ?? 62;
    const axisY = height / 2 + scale * (polarPlot?.centerY ?? 0);
    const pixel = ([x, y]) => [width / 2 + scale * x, axisY - scale * y];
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
      path([[-width / (2 * scale), 0], [width / (2 * scale), 0]], {stroke: '#92998b'});
      path([[0, (axisY - height) / scale], [0, axisY / scale]], {stroke: '#92998b'});
      ctx.fillStyle = '#52634f';
      ctx.font = '15px sans-serif';
      ctx.fillText('x', width - 20, axisY - 8);
      ctx.fillText('y', width / 2 + 8, 20);
    }
    const arc = (r, a, b) => sample(a, b, theta => polarPoint(r, theta));
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 2;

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
    drawPlots(root) {
      root.querySelectorAll('[data-teacher-plot]').forEach(drawPlot);
    }
  };
})();
