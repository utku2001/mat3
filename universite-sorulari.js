(() => {
  'use strict';

  const math = String.raw;
  const polar = {label: 'TOBB ETÜ MAT102 · Kutupsal koordinatlar', url: 'https://matservis.etu.edu.tr/mat102/calismasorular/polar.pdf'};
  const tobb = {label: 'TOBB ETÜ MAT102 · Çok değişkenli fonksiyonlar', url: 'https://matservis.etu.edu.tr/mat102/calismasorular/LimSurekTurev.pdf'};
  const bilkent = {label: 'Bilkent MATH116 · 2009 yazı 1. vize ve çözümleri', url: 'https://sertoz.bilkent.edu.tr/courses/math116/2009summer/mid1-sol.pdf'};
  const ubc = 'https://personal.math.ubc.ca/~CLP/CLP3/clp_3_mc/';
  const ubcSolutions = {label: 'UBC CLP-3 · Çözüm kitabı', url: ubc + 'app_soln.html'};
  const planes = [{label: 'UBC CLP-3 · §1.4 alıştırmaları', url: ubc + 'sec_planes_3d.html'}, ubcSolutions];
  const ubcFinal = {label: 'UBC MATH 200 · Aralık 2006 finali ve çözümleri', url: 'https://www.math.ubc.ca/~feldman/m200/M200sln_06D.pdf'};
  const tobbApplications = {label: 'TOBB ETÜ MAT102 · Türev, gradyan ve uygulamaları', url: 'https://matservis.etu.edu.tr/mat102/calismasorular/turevGradUygulamalari.pdf'};
  const lethbridge = {label: 'Lethbridge APEX · Kutupsal eğriler, §10.5', url: 'https://opentext.uleth.ca/apex-calculus/sec_polarcalc.html'};
  const mitFinalA = [
    {label: 'MIT 18.02 · 2006 Deneme Finali A', url: 'https://ocw.mit.edu/courses/18-02-multivariable-calculus-spring-2006/8b58cfd68a0128cd3567446795af1f6d_pracfinala.pdf'},
    {label: 'MIT 18.02 · Deneme Finali A çözümleri', url: 'https://ocw.mit.edu/courses/18-02-multivariable-calculus-spring-2006/585d5c7040c9089f65aa80c600a69223_pracfinalasol.pdf'}
  ];

  window.MAT3_UNIVERSITY_PROBLEMS = [
    {
      title: 'Kutupsal koordinatlar ve alan',
      problems: [
        {
          number: 'TOBB ETÜ · 3(b)', title: 'Kardiyoidin grafiği', module: 'polar', sources: [polar],
          topic: {
            title: 'Kutupsal denklemden grafik çizme',
            explanation: [
              math`Kutupsal denklem, her \(\theta\) açısı için orijinden ne kadar gidileceğini söyler. Açı pozitif \(x\) ekseninden ölçülür. \(r\ge0\) ise nokta açı ışını üzerindedir ve \(r=0\) bütün açılar için orijini verir. Noktayı düzleme taşımak için \(x=r\cos\theta,\ y=r\sin\theta\) kullanılır.`,
              math`Bir çizimde önce \(r=0\) olan açıları, en büyük yarıçapı ve eksen kesişimlerini bul. \(r(-\theta)=r(\theta)\) ise iki açının \(x\) değerleri aynı, \(y\) değerleri zıt işaretlidir. Bu soruda bu simetriyi kullanarak önce üst yarıyı kurabiliriz.`
            ]
          },
          question: [math`\(r=1+\cos\theta\) eğrisini \(0\le\theta\le2\pi\) aralığında çiz.`],
          steps: [
            math`**Yarıçapın aralığını ve yönünü bul.** \(-1\le\cos\theta\le1\) olduğundan \(0\le r\le2\). En büyük değer \(\theta=0\)’da, sıfır değeriyse \(\theta=\pi\)’de alınır. Yarıçap negatif olmadığı için her nokta kendi açı ışını üzerindedir.`,
            math`**Dört açıyla çizime başla.** \(x=r\cos\theta\), \(y=r\sin\theta\). \(\theta=0,\pi/2,\pi,3\pi/2\) için sırasıyla \((2,0),(0,1),(0,0),(0,-1)\) elde edilir. \(\theta=2\pi\) başlangıç noktasına döner.`,
            math`**Eğrinin sol tarafa da uzandığını gör.** Örneğin \(\theta=2\pi/3\) için \(r=1/2\), dolayısıyla nokta \((-1/4,\sqrt3/4)\). Üst yarıda \((0,1)\)’den sonra eğri kısa bir süre negatif \(x\) tarafında ilerleyip orijindeki sivri uca gelir.`,
            math`**Alt yarıyı simetriyle tamamla.** \(\cos(-\theta)=\cos\theta\) ve \(\sin(-\theta)=-\sin\theta\) olduğundan \((x,y)\) ile \((x,-y)\) birlikte eğri üzerindedir. Üst yarının \(x\) eksenine göre yansıması alt yarıyı verir.`
          ],
          answer: 'Grafik, sivri ucu orijinde olan ve sağa doğru açılan bir kardiyoiddir.',
          plots: [{id: 'university-cardioid', caption: 'r = 1 + cos θ kardiyoidi. Sağ uç (2, 0), sivri uç orijindedir.'}]
        },
        {
          number: 'TOBB ETÜ · 4', title: 'Merkezi yukarı kaymış çember ile kardiyoid', module: 'polar', sources: [polar],
          topic: {
            title: 'Bir ışın üzerinde iç ve dış sınırı seçme',
            explanation: [
              math`Çemberin içinde ve kardiyoidin dışında kalmak için sabit bir açıdaki noktanın yarıçapı kardiyoidin yarıçapından büyük, çemberinkinden küçük olmalı. Işın üzerinde böyle bir parça ancak \(r_{\rm çember}\ge r_{\rm kardiyoid}\) olduğunda vardır. Bu eşitsizlik alan integralinin açı aralığını belirler.`,
              math`Bir sektörün alanı \(\tfrac12r^2\,d\theta\) olduğundan iki sınır arasındaki alan için \(\tfrac12\int(r_{\rm dış}^2-r_{\rm iç}^2)\,d\theta\) kullanırız. Yarıçapları eşitlemek, aynı ışındaki kesişimleri verir. Orijini ayrıca denetle, çünkü iki eğri orijine farklı açılarda ulaşabilir.`
            ]
          },
          question: [math`\(r=3\sin\theta\) çemberini ve \(r=1+\sin\theta\) kardiyoidini çiz. Kesişimleri ve çemberin içinde, kardiyoidin dışında kalan alanı bul.`],
          steps: [
            math`**Çemberin yerini belirle.** Denklemi \(r\) ile çarpınca \(x^2+y^2=3y\). Kareyi tamamlayınca \(x^2+(y-3/2)^2=(3/2)^2\). Çember \(x\) eksenine orijinde teğet ve bütünüyle üst yarı düzlemde. Kardiyoidin en uzak noktası \((0,2)\), sivri ucu orijindir.`,
            math`**Kesişimleri ayrı ayrı bul.** Pozitif yarıçapla \(3\sin\theta=1+\sin\theta\) eşitliği \(\sin\theta=1/2\) verir. Açılar \(\pi/6\) ve \(5\pi/6\), yarıçap \(3/2\). Kartezyen noktalar \((\pm3\sqrt3/4,3/4)\). Orijin de iki eğri üzerindedir. Çember ve kardiyoid orijine farklı açılarla ulaştığı için bu nokta yarıçapları eşitlerken görünmez.`,
            math`**Tarama aralığını kur.** Üst yarı düzlemde çemberin yarıçapı ancak \(3\sin\theta\ge1+\sin\theta\) ise dış sınır olabilir. Bu koşul \(\theta\in[\pi/6,5\pi/6]\) verir. Her ışında \(1+\sin\theta\le r\le3\sin\theta\) arasını boya.`,
            math`**Simetriyle integrali hesapla.** \(\phi=\theta-\pi/2\) ile \(\sin\theta=\cos\phi\). Aralık \([-\pi/3,\pi/3]\) ve integrand çift. Üst yarıçapın karesinden alt yarıçapın karesini çıkarıp alanı hesapla.
            \[
            \begin{aligned}
            A&=\int_0^{\pi/3}\bigl(8\cos^2\phi-2\cos\phi-1\bigr)\,d\phi\\
             &=\left[3\phi+2\sin2\phi-2\sin\phi\right]_0^{\pi/3}
              =\pi+\sqrt3-\sqrt3=\pi.
            \end{aligned}
            \]`
          ],
          answer: math`Kesişimler \((0,0)\) ve \((\pm3\sqrt3/4,3/4)\). Taralı alan \(\pi\).`,
          plots: [{id: 'university-polar-tobb4', caption: 'Yeşil çemberin içinde ve turuncu kardiyoidin dışında kalan üst bölge.'}]
        },
        {
          number: 'TOBB ETÜ · 5', title: 'Merkezi orijinde olan çember ile kardiyoid', module: 'polar', sources: [polar],
          topic: {
            title: 'Bir tam turdan uygun açı aralığını ayırma',
            explanation: [
              math`Merkezi orijinde olan çemberin yarıçapı açıdan bağımsızdır. Kardiyoidin yarıçapı ise değişir. Kesişim açılarını bulduktan sonra her aralıktan bir açı seçip iki yarıçapı karşılaştır. Çemberin dış sınır olduğu aralıkta \(r_{\rm kardiyoid}\le r\le r_{\rm çember}\) yazılabilir.`,
              math`Açı aralığı \(0\) yönünü aşıyorsa, açıya \(2\pi\) ekleyerek bölgeyi tek aralıkta yazabiliriz. Bu soruda \(\phi=\theta-\pi/2\) ile simetri ekseninden ölçmek daha kolaydır. Alanı yarı bölgede hesaplayıp ikiyle çarpmadan önce hangi eksene göre simetri olduğunu belirle.`
            ]
          },
          question: [math`\(x^2+y^2=9\) ve \(r=2(1+\sin\theta)\) eğrilerini çiz. Kesişimleri işaretle ve çemberin içinde, kardiyoidin dışında kalan bölgenin alanını bul.`],
          steps: [
            math`**Yarıçapları karşılaştır.** Çember \(r=3\). Kardiyoid orijinde sivrilir ve \(\theta=\pi/2\)’de \(r=4\) değerine ulaşır. Kesişimde \(3=2(1+\sin\theta)\), yani \(\sin\theta=1/2\). \(r=3\) ile iki nokta \((\pm3\sqrt3/2,3/2)\) olur.`,
            math`**Geniş açı aralığını seç.** Aranan bölge için \(2(1+\sin\theta)\le r\le3\). \(\theta=\pi/2\)’de iç sınır 4 olduğu için orada tarama yok. \(\phi=\theta-\pi/2\) yazınca koşul \(\cos\phi\le1/2\), dolayısıyla \(\pi/3\le\phi\le5\pi/3\).`,
            math`**İki simetrik yarıdan birini hesapla.** Aralık \(\phi=\pi\)’ye göre simetrik. Alan formülündeki \(1/2\), simetriden gelen 2 ile sadeleşir.
            \[
            A=\int_{\pi/3}^{\pi}\bigl(9-4(1+\cos\phi)^2\bigr)\,d\phi.
            \]
            Kareyi aç ve \(\cos^2\phi=(1+\cos2\phi)/2\) kullan. İntegrand \(3-8\cos\phi-2\cos2\phi\) olur.`,
            math`**Uç değerleri çıkar.** İlkel fonksiyon \(3\phi-8\sin\phi-\sin2\phi\). Üst uçta \(3\pi\), alt uçta \(\pi-4\sqrt3-\sqrt3/2\). Aradaki fark \(2\pi+9\sqrt3/2\). Bu değer, yarıçapı 3 olan çemberin alanı \(9\pi\)’den küçüktür.`
          ],
          answer: math`Kesişimler \((\pm3\sqrt3/2,3/2)\). Alan \(2\pi+\tfrac{9\sqrt3}{2}\).`,
          plots: [{id: 'university-polar-tobb5', caption: 'Yeşil çember ile turuncu kardiyoidin kesiştiği üst noktalar ve alttaki taralı alan.'}]
        },
        {
          number: 'Wisconsin–Madison · 2. sınav, 3. soru', title: 'Çember ile kardiyoid arasındaki alan', module: 'polar',
          topic: {
            title: 'Kutupsal çemberi Kartezyen denklemle tanıma',
            explanation: [
              math`\(r=b\cos\theta\) denklemini \(r\) ile çarpınca \(x^2+y^2=bx\) elde edilir. Kareyi tamamlayınca çemberin merkezi \((b/2,0)\), yarıçapı \(b/2\) çıkar. \(b>0\) için çember sağ taraftadır. Alan hesabında \(r\ge0\) kullanarak sağa bakan ışınlar üzerinde çalışabiliriz.`,
              math`Çemberi çizdikten sonra hangi açılarda yarıçapının kardiyoidinkinden büyük olduğunu bul. İki sınırın kareleri arasındaki farkı yalnız o açılarda integre et. Eğrilerin her ikisi de \(x\) eksenine göre simetrikse bir yarının alanı yeterlidir.`
            ]
          },
          sources: [
            {label: 'Wisconsin MATH 222 · Sınav PDF’si', url: 'https://people.math.wisc.edu/~rwilson/Courses/Math222/222spr04/EXAM2.pdf'},
            {label: 'Lethbridge APEX · Örnek 9.5.15', url: 'https://opentext.uleth.ca/apex-standard/sec_polarcalc.html'}
          ],
          question: [math`\(r=3\cos\theta\) çemberinin içinde ve \(r=1+\cos\theta\) kardiyoidinin dışında kalan alanı bul. Açı sınırlarının nasıl seçildiğini göster.`],
          steps: [
            math`**Çemberin hangi ışınlara düştüğünü bul.** \(x^2+y^2=3x\) olduğundan çemberin merkezi \((3/2,0)\), yarıçapı \(3/2\). Pozitif yarıçaplı kısmı sağ yarı düzlemde, \(-\pi/2\le\theta\le\pi/2\) arasındadır.`,
            math`**Çemberin dış sınır olduğu açıları seç.** \(3\cos\theta\ge1+\cos\theta\) eşitsizliği \(\cos\theta\ge1/2\) verir. Bu yüzden \(-\pi/3\le\theta\le\pi/3\). Uçlarda iki yarıçap da \(3/2\), ortada ise çember için 3 ve kardiyoid için 2. Orijin iki eğrinin üzerinde olsa da taralı bölgenin açı sınırlarını pozitif yarıçaplı kesişimler belirler.`,
            math`**Alan integralini aç.** \(x\) eksenine göre simetri nedeniyle \(\tfrac12\) ile üst yarıyı ikiyle çarpma birbirini götürür.
            \[
            \begin{aligned}
            A&=\int_0^{\pi/3}\bigl(9\cos^2\theta-(1+\cos\theta)^2\bigr)\,d\theta\\
             &=\int_0^{\pi/3}\bigl(3+4\cos2\theta-2\cos\theta\bigr)\,d\theta.
            \end{aligned}
            \]`,
            math`**Sınırları yerine koy.** \(3\theta+2\sin2\theta-2\sin\theta\) alt uçta sıfır. Üst uçta iki sinüs \(\sqrt3/2\) olduğundan trigonometrik terimler birbirini götürür. Sonuç \(\pi\). TOBB ETÜ 4 ile alan eşitliği beklenir, çünkü iki şekil birbirinin \(90^\circ\) döndürülmüş hâlidir.`
          ],
          answer: math`Açı aralığı \([-\pi/3,\pi/3]\) ve alan \(\pi\).`,
          plots: [{id: 'university-polar-wisconsin', caption: 'Sağa kaymış yeşil çember ile turuncu kardiyoid arasındaki taralı bölge.'}]
        },
        {
          number: 'TOBB ETÜ · 6', title: 'Kardiyoidin yay uzunluğu', module: 'polar', sources: [polar],
          topic: {
            title: 'Yay uzunluğu hızın integralidir',
            explanation: [
              math`Parametre çok az değiştiğinde eğri üzerinde gidilen mesafe yaklaşık \(\sqrt{(dx)^2+(dy)^2}\) olur. Bu küçük parçaları toplamak \(\int\sqrt{x'(\theta)^2+y'(\theta)^2}\,d\theta\) integralini verir. Kutupsal denklemde açı değiştikçe hem \(r\) değişebilir hem de ışın döner. İki değişimin katkısı \((r')^2+r^2\) olarak birleşir.`,
              math`İntegral aralığı eğriyi bir kez dolaşmalı. Bu kardiyoidde yarım açı özdeşliği kök içini tam kareye dönüştürür. \(\sqrt{a^2}=|a|\) olduğu için mutlak değeri kaldırmadan önce işareti açı aralığında kontrol et.`
            ]
          },
          question: [math`\(r=1+\sin\theta\) kardiyoidinin toplam yay uzunluğunu hesapla.`],
          steps: [
            math`**Kutupsal yay uzunluğu formülünü çıkar.** \(x=r\cos\theta,\ y=r\sin\theta\). Çarpım kuralıyla \(x'=r'\cos\theta-r\sin\theta\), \(y'=r'\sin\theta+r\cos\theta\). Kareleri topladığında çapraz terimler birbirini götürür ve \(x'^2+y'^2=r'^2+r^2\) kalır.`,
            math`**Eğriyi bir kez dolaşan açı aralığını seç.** \(\phi=\theta-\pi/2\) yazınca \(r=1+\cos\phi\). Açı \(-\pi\) ile \(\pi\) arasında değişirken eğri orijinden başlar, orijine döner ve arada her ışında bir pozitif yarıçap çizer.`,
            math`**Karekökü yarım açıyla sadeleştir.** \(dr/d\phi=-\sin\phi\). Bu nedenle
            \[
            r^2+(r')^2=(1+\cos\phi)^2+\sin^2\phi
            =2+2\cos\phi=4\cos^2(\phi/2).
            \]
            Karekök \(2|\cos(\phi/2)|\). Seçilen aralıkta \(|\phi/2|\le\pi/2\) olduğundan kosinüs negatif olmaz.`,
            math`**İntegrali hesapla.**
            \[
            L=\int_{-\pi}^{\pi}2\cos(\phi/2)\,d\phi
             =\bigl[4\sin(\phi/2)\bigr]_{-\pi}^{\pi}=4-(-4)=8.
            \]
            Uçlarda hız sıfırdır. Bu, sivri uca karşılık gelir ve integral sonludur.`
          ],
          answer: math`Toplam yay uzunluğu \(8\) birimdir.`
        },
        {
          number: 'Lethbridge · §10.5, 14', title: 'Kardiyoidde yatay ve dikey teğetler', module: 'polar', sources: [lethbridge],
          topic: {
            title: 'Teğet yönünü parametrik türevlerden okuma',
            explanation: [
              math`\((x(\theta),y(\theta))\) eğrisinde \((x',y')\) sıfırdan farklıysa bu vektör teğet yönüdür. \(y'=0,\ x'\ne0\) yatay, \(x'=0,\ y'\ne0\) dikey teğet verir. Bu yüzden bir bileşenin sıfır olduğu açılarda diğer bileşeni de kontrol ederiz.`,
              math`İki bileşen de sıfırsa \(\tfrac{dy}{dx}=\tfrac{y'}{x'}\) doğrudan uygulanamaz. Noktaya yaklaşan kirişlerin yönü tek bir doğruya yaklaşıyorsa teğeti o limitten bulabiliriz. Bu soruda sivri uç orijin olduğundan kiriş eğimi \(y/x\) olur.`
            ]
          },
          question: [math`\(r=1+\cos\theta\) eğrisinde \(0\le\theta<2\pi\) aralığındaki yatay ve dikey teğetleri belirle.`],
          steps: [
            math`**Önce \(x'\) ve \(y'\) bileşenlerini yaz.** \(x=(1+\cos\theta)\cos\theta\), \(y=(1+\cos\theta)\sin\theta\). Çarpım kuralıyla
            \[
            \begin{aligned}
            x'&=-\sin\theta(1+2\cos\theta),\\
            y'&=-\sin^2\theta+(1+\cos\theta)\cos\theta\\
              &=(2\cos\theta-1)(\cos\theta+1).
            \end{aligned}
            \]`,
            math`**Yatay adayları kontrol et.** \(y'=0\) için \(\cos\theta=1/2\) veya \(\cos\theta=-1\). İlk koşul \(\theta=\pi/3,5\pi/3\) verir ve iki noktada da \(x'\ne0\). \(r=3/2\) olduğundan yatay doğrular \(y=\pm3\sqrt3/4\). İkinci koşul \(\theta=\pi\)’yi verir ve orada iki türev de sıfırdır.`,
            math`**Dikey adayları kontrol et.** \(x'=0\) için \(\sin\theta=0\) veya \(\cos\theta=-1/2\). \(\theta=0,2\pi/3,4\pi/3\) için \(y'\ne0\), dolayısıyla teğetler dikeydir. İlk nokta \(x=2\), son iki nokta \(x=(1/2)(-1/2)=-1/4\) doğrusu üzerindedir.`,
            math`**Sivri ucu kiriş eğimiyle çöz.** \(\theta=\pi\)’de \(r=0\) ve nokta orijindir. Yakındaki bir noktayı orijine bağlayan doğrunun eğimi \(y/x=\tan\theta\), çünkü \(\theta\ne\pi\) iken \(r\) sadeleşir. \(\theta\to\pi\) iken eğim 0’a yaklaşır. Bu yüzden sivri uçtaki teğet \(y=0\).`
          ],
          answer: math`Yatay açılar \(\pi/3,\pi,5\pi/3\). Dikey açılar \(0,2\pi/3,4\pi/3\).`
        }
      ]
    },
    {
      title: 'Uzayda doğru ve düzlem',
      problems: [
        {
          number: 'UBC · §1.4, 10(b)', title: 'Verilen noktayı ve kesişim doğrusunu içeren düzlem', module: 'vectors', sources: planes,
          topic: {
            title: 'Düzlemdeki iki bağımsız doğrultudan normal bulma',
            explanation: [
              math`Bir düzlem denklemi için düzlemde bir nokta \(A\) ve ona dik bir vektör \(\mathbf n\) yeterlidir. Denklem \(\mathbf n\cdot((x,y,z)-A)=0\). Düzlem içinde birbirine paralel olmayan iki doğrultu biliniyorsa, vektörel çarpımları her ikisine de dik bir normal verir.`,
              math`Buradaki ilk doğrultu, verilen iki düzlemin ortak doğrusunun yönüdür. İki normale de dik olduğu için bu yönü normallerin vektörel çarpımından elde ederiz. İkinci doğrultu ise ortak doğru üzerindeki bir noktadan dışarıdaki \(A\) noktasına gider.`
            ]
          },
          question: [math`\(A=(2,3,4)\) noktasını ve \(x+y=1,\ x+2y+z=3\) düzlemlerinin ortak doğrusunu içeren düzlemi bul.`],
          steps: [
            math`**Ortak doğru üzerinde bir nokta seç.** \(y=0\) alırsak ilk düzlem \(x=1\), ikinci düzlem \(z=2\) verir. Dolayısıyla \(B=(1,0,2)\) ortak doğru üzerindedir.`,
            math`**Doğrunun yönünü iki normalden çıkar.** Doğru iki düzlemde de uzandığından yönü \((1,1,0)\) ve \((1,2,1)\) normallerinin ikisine de diktir. Vektörel çarpımları \(\mathbf d=(1,-1,1)\). Aranan düzlem ayrıca \(\overrightarrow{BA}=(1,3,2)\) yönünü içerir.`,
            math`**Aranan düzlemin normalini bul.** \(\mathbf d\times\overrightarrow{BA}=(-2-3,\ 1-2,\ 3+1)=(-5,-1,4)\). İşareti ters çevirip \(\mathbf n=(5,1,-4)\) kullan. \(A\) noktasına göre denklem
            \[
            5(x-2)+(y-3)-4(z-4)=0
            \quad\Longleftrightarrow\quad 5x+y-4z=-3.
            \]`,
            math`**Tüm doğruyu kontrol et.** Ortak doğrunun genel noktası \(B+t\mathbf d=(1+t,-t,2+t)\). Denklemde sol taraf \(5(1+t)-t-4(2+t)=-3\). Ayrıca \(A\) için \(10+3-16=-3\).`
          ],
          answer: math`\(5x+y-4z=-3\).`
        },
        {
          number: 'UBC · §1.4, 15', title: 'Kesişim doğrusundan geçen düzlem ailesi', module: 'vectors', sources: planes,
          topic: {
            title: 'Ortak doğrudan geçen düzlemleri doğrusal birleşimle kurma',
            explanation: [
              math`Düzlemleri \(F(x,y,z)=0\) ve \(G(x,y,z)=0\) olarak yaz. Ortak doğru üzerindeki her noktada iki ifade de sıfırdır. Bu yüzden \(aF+bG=0\) denklemi ortak doğruyu içerir. Katsayılar aynı sayıyla çarpılınca düzlem değişmez.`,
              math`Ayrıca verilen \(P\) noktasının düzlemde olması için \(aF(P)+bG(P)=0\) gerekir. Bu soruda \(G(P)\ne0\) olduğundan \(a=1\) seçip tek bilinmeyen \(b\)’yi bulabiliriz. Böylece doğrunun ayrı parametre denklemini yazmadan ilerleriz.`
            ]
          },
          question: [math`\(P=(-2,0,1)\) noktasından ve \(2x+3y-z=0\) ile \(x-4y+2z=-5\) düzlemlerinin kesişiminden geçen düzlemi bul.`],
          steps: [
            math`**İki denklemi sıfıra eşitle.** \(F=2x+3y-z\), \(G=x-4y+2z+5\) olsun. Kesişim doğrusu boyunca \(F=G=0\). Bu yüzden \(F+\lambda G=0\) biçimindeki her düzlem ortak doğruyu içerir.`,
            math`**Verilen noktayı kullan.** \(F(P)=2(-2)+3(0)-1=-5\), \(G(P)=-2-4(0)+2(1)+5=5\). \(P\) de düzlemde olsun diye \(-5+5\lambda=0\) yaz. Buradan \(\lambda=1\).`,
            math`**Katsayıları topla.** \(F+G=(2+1)x+(3-4)y+(-1+2)z+5=3x-y+z+5\). Dolayısıyla \(3x-y+z=-5\).`,
            math`**Denklemi doğrula.** \(P\) için \(3(-2)-0+1=-5\). Kesişimde ilk denklemin sol tarafı 0, ikinci denklemin sol tarafı \(-5\). Toplamları her ortak noktada \(-5\) eder. \(P\) ortak doğru üzerinde olmadığından bu doğruyla birlikte tek düzlemi belirler.`
          ],
          answer: math`\(3x-y+z=-5\).`
        },
        {
          number: 'MIT · 2006 Deneme Finali A, 2', title: 'Doğru-düzlem kesişimi ve düzlemin tarafları', module: 'vectors', sources: mitFinalA,
          topic: {
            title: 'Parametre ve işaretle uzayda kesişim',
            explanation: [
              math`İki noktanın farkı doğrunun yön vektörüdür. \(\mathbf p(t)=P_1+t(P_2-P_1)\) biçiminde \(t\) tüm gerçel sayıları alır. \(0\le t\le1\) sadece iki nokta arasındaki parçadır. Kesişim için \(\mathbf p(t)\)’yi düzlem denklemine koyup \(t\)’yi çöz.`,
              math`Düzlemi \(F=ax+by+cz-d=0\) biçiminde yazınca \(F>0\) ve \(F<0\) iki açık yarı uzayı verir. İki noktada aynı işaret bulunursa aynı taraftadırlar. \(F=0\) çıkan nokta düzlemin üzerindedir.`
            ]
          },
          question: [math`\(P_1=(-1,2,-1)\) ve \(P_2=(1,4,0)\) noktalarından geçen doğrunun \(3x-2y+z=1\) ile kesişimini bul. \(P_2\) ile orijin düzlemin aynı tarafında mı?`],
          steps: [
            math`**Doğruyu parametreleştir.** \(\mathbf d=P_2-P_1=(2,2,1)\). Dolayısıyla \(x=-1+2t,\ y=2+2t,\ z=-1+t\). \(t=0\) ilk noktayı, \(t=1\) ikinci noktayı verir.`,
            math`**Düzlem koşulunu uygula.** Sol tarafa doğru denklemini koyunca \(3(-1+2t)-2(2+2t)+(-1+t)=-8+3t\). Bunu 1’e eşitle ve \(t=3\) bul. Katsayı 3 sıfırdan farklı olduğundan kesişim tektir.`,
            math`**Kesişimi yerine koyarak doğrula.** \(t=3\) için \((5,8,2)\). Düzlem denklemi \(15-16+2=1\) ile sağlanır. \(3>1\) olduğundan kesişim \(P_2\)’nin ötesinde, doğrunun uzantısındadır.`,
            math`**Tarafları işaretle karşılaştır.** \(F(x,y,z)=3x-2y+z-1\) düzlem üzerinde 0’dır. Düzlemin iki açık tarafında işaretleri farklıdır. \(F(P_2)=3-8-1=-6\), \(F(0,0,0)=-1\). İkisi de negatif olduğundan aynı taraftadır.`
          ],
          answer: math`Kesişim \((5,8,2)\). \(P_2\) ve orijin aynı taraftadır.`
        },
        {
          number: 'MIT · 2006 Deneme Finali A, 4', title: 'Spiralde hız, sürat ve konumla yapılan açı', module: 'vectors', sources: mitFinalA,
          topic: {
            title: 'Hız vektörü, sürat ve iç çarpım',
            explanation: [
              math`\(\mathbf r(t)\) konumu gösterir. Zamana göre türevi \(\mathbf v(t)=\mathbf r'(t)\) hareketin yönünü ve büyüklüğünü birlikte verir. Sürat ise yalnızca büyüklüktür ve \(\|\mathbf v\|\) ile hesaplanır. Örneğin süratin artması tek başına hareket yönü hakkında bilgi vermez.`,
              math`İki sıfırdan farklı vektör arasındaki açı için \(\cos\alpha=(\mathbf r\cdot\mathbf v)/(\|\mathbf r\|\|\mathbf v\|)\). Açı sabit mi diye bakarken iç çarpımı ve iki normu ayrı hesapla. Bu soruda ikisindeki ortak \(e^{2t}\) çarpanı açıyı hesaplarken sadeleşir.`
            ]
          },
          question: [math`\(x=e^t\cos t,\ y=e^t\sin t\) eğrisinde hız vektörünü ve sürati bul. Hız vektörü ile konum vektörü arasındaki açının sabit olduğunu göster.`],
          steps: [
            math`**Hızı bileşenleriyle türet.** \(\mathbf r(t)=e^t(\cos t,\sin t)\). Çarpım kuralı
            \[
            \mathbf v(t)=e^t(\cos t-\sin t,\ \sin t+\cos t)
            \]
            verir.`,
            math`**Sürati normdan hesapla.** \((\cos t-\sin t)^2+(\sin t+\cos t)^2=2\). Bu yüzden \(\|\mathbf v(t)\|=\sqrt2\,e^t\). Konum vektörünün normu \(\|\mathbf r(t)\|=e^t\).`,
            math`**Açıyı iç çarpımdan bul.** \(\mathbf r\cdot\mathbf v=e^{2t}(\cos^2t+\sin^2t)=e^{2t}\), çünkü iki karışık terim ters işaretlidir. Dolayısıyla
            \[
            \cos\alpha=\frac{\mathbf r\cdot\mathbf v}{\|\mathbf r\|\|\mathbf v\|}
            =\frac{e^{2t}}{\sqrt2\,e^{2t}}=\frac1{\sqrt2}.
            \]
            Böylece \(\alpha=\pi/4\) her \(t\) için aynıdır.`,
            math`**Sonucu geometrik olarak kontrol et.** Hız, aynı büyüklükte iki dik bileşenin toplamıdır. Birincisi radyal \(e^t(\cos t,\sin t)\), ikincisi dönme yönündeki \(e^t(-\sin t,\cos t)\). İki bileşenin uzunluğu da \(e^t\) olduğundan bileşke radyal yönle \(45^\circ\) yapar.`
          ],
          answer: math`\(\mathbf v=e^t(\cos t-\sin t,\sin t+\cos t)\), sürat \(\sqrt2 e^t\), açı \(\pi/4\).`
        }
      ]
    },
    {
      title: 'Tanım kümesi, limit ve süreklilik',
      problems: [
        {
          number: 'TOBB ETÜ · İlk bölüm 1(b)', title: 'Arccos içeren fonksiyonun tanım kümesi', module: 'limits', sources: [tobb],
          topic: {
            title: 'Ters trigonometrik fonksiyonda girdi aralığı',
            explanation: [
              math`Tanım kümesi, formüldeki bütün işlemlerin gerçel sayılarda yapılabildiği noktaların kümesidir. Kosinüsü \([0,\pi]\) aralığına kısıtladığımızda ters fonksiyonu \(\arccos\) olur. Bu yüzden arccos’un girdisi \([-1,1]\), çıktısı \([0,\pi]\) aralığındadır. Tanım kümesini bulurken girdi aralığı kullanılır.`,
              math`Bir ifadenin dışında serbest bir değişken toplanıyorsa bu toplama yeni koşul getirmez. Burada \(x\) doğrudan arccos’un girdisidir, \(y\) ise bu işlemin dışındadır. Düzlemde yalnız \(x\)’i sınırlamak dikey bir şerit verir.`
            ]
          },
          question: [math`\(f(x,y)=y+\arccos x\) fonksiyonunun gerçel tanım kümesini bul ve düzlemde göster.`],
          steps: [
            math`**Kısıt koyan parçayı belirle.** \(y\) tek başına her gerçel değeri alabilir. \(\arccos x\) ise kosinüsün \([0,\pi]\) aralığındaki tersidir. Kosinüs burada \([-1,1]\) değerlerini aldığı için \(x\) bu aralıkta kalmalı.`,
            math`**Uç değerleri kontrol et.** \(x=-1\) iken \(\arccos(-1)=\pi\), \(x=1\) iken \(\arccos(1)=0\). İki uçta da ifade tanımlı. Böylece \(-1\le x\le1\) ve \(y\in\mathbb R\).`,
            math`**Bölgeyi çiz.** \(x=-1\) ve \(x=1\) dikey doğrularını sürekli çiz. Aralarındaki şeridi yukarı ve aşağı sınırsız tara. Örneğin \((0,20)\) şeridin içindedir, \((2,0)\) içinse \(\arccos 2\) gerçel değildir.`
          ],
          answer: math`\(D_f=[-1,1]\times\mathbb R\).`,
          plots: [{id: 'university-domain-strip', caption: 'x = −1 ile x = 1 arasındaki dikey şerit. İki sınır da tanım kümesine dahildir.'}]
        },
        {
          number: 'TOBB ETÜ · İlk bölüm 4(a–g)', title: 'Yedi iki değişkenli limit', module: 'limits', sources: [tobb],
          topic: {
            title: 'İki değişkenli limitte yöntemi ifadeye göre seçme',
            explanation: [
              math`Önce yaklaşım noktasında ifadenin sürekli olup olmadığını kontrol et. Payda sıfır olmuyorsa çoğu zaman doğrudan yerine koyabilirsin. Kök farkı \(0/0\) veriyorsa eşlenikle çarpmayı, sinüs varsa \(|\sin u|\le|u|\) veya \(\sin u/u\to1\) özelliğini düşün.`,
              math`Limitin varlığını göstermek için tüm yaklaşım yollarında geçerli bir bağıntı gerekir. Örneğin \(0\le|f-L|\le g\) ve \(g\to0\) ise sıkıştırmayla limit \(L\)’dir. Limitin olmadığını göstermek için iki farklı sonuç veren yol yeterlidir. Bu yedi şıkta önce paydaya, sonra payın hangi yolda nasıl küçüldüğüne bak.`
            ]
          },
          question: [
            'Her ifadenin belirtilen noktadaki limitini hesapla veya limitin neden olmadığını göster.',
            math`\[
            \begin{array}{c|c|c}
            & (x,y)\text{ yaklaşım noktası} & \text{İfade}\\ \hline
            a&(0,0)& x^2y/(x^4+y^4)\\
            b&(0,0)& \sin(xy)/x\\
            c&(\pi,1/4)& x^2/\tan(xy)\\
            d&(0,0)& (\sqrt{1+x^2+y^2}-1)/(x^2+y^2)\\
            e&(0,0)& (x-y)/\sqrt{x^2+y^2}\\
            f&(0,1)& x^2(y-1)^2/(x^2+(y-1)^2)\\
            g&(0,0)& \sin(xy)/(x^2+y^2)
            \end{array}
            \]`
          ],
          steps: [
            math`**a) Pay ile paydanın derecesini karşılaştır.** \(y=x=t\ne0\) boyunca oran \(t^3/(2t^4)=1/(2t)\). Örneğin \(t\to0^+\) için ifade sınırsız büyür. Buna karşılık \(y=0\) boyunca sıfırdır. Dolayısıyla iki değişkenli limit yoktur.`,
            math`**b) Mutlak değerle sıkıştır.** \(|\sin u|\le |u|\) olduğundan \(x\ne0\) için \(0\le|\sin(xy)/x|\le|y|\). \((x,y)\to(0,0)\) iken sağ taraf 0’a gider. \(x=0\) doğrusu ifadenin tanım kümesinde olmadığı için limit, \(x\ne0\) noktalarından alınır.`,
            math`**c) Önce doğrudan yerine koymayı dene.** Yaklaşım noktasında \(xy=\pi/4\), dolayısıyla \(\tan(xy)=1\). Tanjant bu açıda sürekli ve payda sıfırdan farklı. Bölüm süreklidir ve limit \(\pi^2/1=\pi^2\).`,
            math`**d) Eşlenikle çarp.** \(s=x^2+y^2>0\) yaz. \((\sqrt{1+s}-1)/s\) ifadesini \(\sqrt{1+s}+1\) ile genişlet. Pay \(s\) olur ve sadeleşir.
            \[
            \frac{\sqrt{1+s}-1}{s}=\frac{1}{\sqrt{1+s}+1}\longrightarrow\frac12.
            \]`,
            math`**e) Aynı eksenin iki yönünü dene.** \(y=0\) iken oran \(x/|x|\). \(x\to0^+\) için 1, \(x\to0^-\) için \(-1\). Bu iki farklı değer limitin olmadığını gösterir.`,
            math`**f) Yaklaşım noktasını kaydır.** \(u=x\), \(v=y-1\) ile nokta \((0,0)\) olur. \(0\le u^2v^2/(u^2+v^2)\le v^2\) çünkü \(u^2\le u^2+v^2\). Sıkıştırmayla limit 0’dır.`,
            math`**g) Eksenler dışında bir yol seç.** \(y=0\) boyunca ifade sıfır. \(x=y=t\) boyunca \(\sin(t^2)/(2t^2)\to1/2\), çünkü \(\sin u/u\to1\). Eksenlerde aynı değer çıksa bile bu çapraz yol limitin olmadığını gösterir.`
          ],
          answer: math`a) Yok · b) \(0\) · c) \(\pi^2\) · d) \(1/2\) · e) Yok · f) \(0\) · g) Yok.`
        },
        {
          number: 'TOBB ETÜ · İlk bölüm 5(a–c)', title: 'Sürekli olunan kümeler', module: 'limits', sources: [tobb],
          topic: {
            title: 'Bileşke ve bölümün süreklilik koşulları',
            explanation: [
              math`Polinomlar tüm gerçel girdilerde süreklidir. İki sürekli fonksiyonun bölümü, payda sıfır olmadığında süreklidir. Payın sıfır olması tek başına sorun oluşturmaz. Logaritma ise pozitif girdilerde süreklidir, dolayısıyla \(\ln(g)\) yazıldığında \(g>0\) koşulunu çözmek gerekir.`,
              math`Sonucu bir nokta kümesi olarak düşün. İki değişkende bir payda iki doğru boyunca, üç değişkende ise bir yüzey boyunca sıfır olabilir. Örneğin \(x^2+y^2+z^2=1\) yalnızca kürenin yüzeyidir. İç ve dış bölgelerdeki noktalar eşitliği sağlamaz.`
            ]
          },
          question: [math`\(\frac1{x^2-y^2}\), \(\frac{x+y+z}{x^2+y^2+z^2-1}\) ve \(x\ln(yz)\) fonksiyonlarının gerçel olarak sürekli olduğu kümeleri belirle.`],
          steps: [
            math`**a) Paydanın sıfırlarını ayır.** \(x^2-y^2=(x-y)(x+y)\). Payda \(y=x\) ve \(y=-x\) doğrularında sıfırdır. Pay ve payda her yerde sürekli polinomlar olduğundan oran, bu iki doğru dışındaki bütün noktalarda süreklidir.`,
            math`**b) Çıkarılacak yüzeyi tanı.** \(x^2+y^2+z^2-1=0\), merkezî birim kürenin yüzeyidir. Payda hem kürenin içinde hem dışında sıfırdan farklıdır. Pay bu yüzeyin bazı noktalarında sıfır olsa bile verilen kesir o noktalarda tanımlı değildir.`,
            math`**c) Logaritmanın girdisini denetle.** \(\ln(yz)\) yalnızca \(yz>0\) için gerçeldir. Yani \(y,z\) ikisi de pozitif veya ikisi de negatif. \(x\) serbesttir. Çarpım ve bileşke kurallarından \(x\ln(yz)\) bu kümenin tamamında süreklidir. \(x=0\) olması \(yz\le0\) için ifadeyi tanımlı hâle getirmez.`
          ],
          answer: math`a) \(x^2\ne y^2\). b) \(x^2+y^2+z^2\ne1\). c) \(yz>0\).`
        },
        {
          number: 'TOBB ETÜ · İlk bölüm 6', title: 'Parçalı fonksiyonu sürekli tamamlama', module: 'limits', sources: [tobb],
          topic: {
            title: 'Parçalı fonksiyonda birleşme doğrusu',
            explanation: [
              math`Süreklilik için noktadaki değer ile noktaya yaklaşırken elde edilen limit eşit olmalıdır. Bir parça bir doğru üzerinde, diğer parça doğrunun dışında tanımlanmışsa, önce dış parçanın o doğruya hangi değere yaklaştığını hesapla. Bu limit doğru üzerindeki parçayı belirler.`,
              math`Sadeleştirme ancak paydanın sıfır olmadığı yerlerde yapılabilir. Bu soruda sadeleşen ifade bir polinomdur. Doğru üzerindeki parçayı da aynı polinomun değeriyle tanımlarsak, bütün düzlemde tek bir sürekli fonksiyon elde ederiz.`
            ]
          },
          question: [math`\(x\ne2y\) için \(f(x,y)=(x^2-4y^2)/(x-2y)\), \(x=2y\) için \(f(x,y)=g(x)\). \(f\)’yi tüm düzlemde sürekli yapan \(g\)’yi bul.`],
          steps: [
            math`**Doğru dışındaki ifadeyi sadeleştir.** \(x^2-4y^2=(x-2y)(x+2y)\). \(x\ne2y\) iken ortak çarpanı sadeleştirip \(f(x,y)=x+2y\) buluruz.`,
            math`**Doğru üzerindeki genel noktaya yaklaş.** Doğru üzerindeki nokta \((a,a/2)\). Örneğin \((a,a/2+t)\) noktaları \(t\ne0\) iken doğrunun dışındadır. Bu yolda \(f=a+2(a/2+t)=2a+2t\to2a\). Süreklilik için noktadaki değer \(g(a)\) da \(2a\) olmak zorunda.`,
            math`**Bulduğun seçimin yeterli olduğunu göster.** \(g(x)=2x\) koyarsak \(x=2y\) doğrusu üzerinde de \(2x=x+2y\). Böylece parçalı fonksiyon her yerde aynı \(x+2y\) polinomuna eşit olur ve süreklidir.`
          ],
          answer: math`\(g(x)=2x\) her \(x\in\mathbb R\) için.`
        },
        {
          number: 'Waterloo · Bölüm 3, 2(a–c)', title: 'Yol testi ve sıkıştırma', module: 'limits',
          topic: {
            title: 'Kuvvetleri dengelemek veya bir üst sınır bulmak',
            explanation: [
              math`Paydada \(x^4+y^6\) gibi iki kuvvet varsa, eksenler bu terimlerden birini tamamen sıfırlar. İki terimin de etkili olduğu bir yol denemek için \(x=t^3,\ y=t^2\) seçebiliriz. Böylece iki terim de \(t^{12}\) mertebesine gelir.`,
              math`Payda \(a^2+b^2\) biçimindeyse ve payda bir \(ab\) çarpanı varsa \(2|ab|\le a^2+b^2\) eşitsizliğini kullan. Bu eşitsizlik \((|a|-|b|)^2\ge0\)’dan gelir. \(|ab|/(a^2+b^2)\) oranı en fazla \(1/2\) olur. (c) şıkkında geriye kalan \(y^2\) çarpanı sıfıra gittiği için sıkıştırma uygulanabilir.`
            ]
          },
          sources: [
            {label: 'Waterloo MATH 247 · Sorular', url: 'https://www.math.uwaterloo.ca/~snew/MATH247/Exercises/Ex3.pdf'},
            {label: 'Waterloo MATH 247 · Çözümler', url: 'https://www.math.uwaterloo.ca/~snew/MATH247/Exercises/Ex3Soln.pdf'}
          ],
          question: [math`\((x,y)\to(0,0)\) iken a) \(\frac{x^2-y^2}{x^2+y^2}\), b) \(\frac{x^2y^3}{x^4+y^6}\), c) \(\frac{x^4y^5}{x^8+y^6}\) ifadelerinin limitlerini incele.`],
          steps: [
            math`**a) İki ekseni karşılaştır.** \(y=0\) ve \(x\ne0\) için oran \(x^2/x^2=1\). \(x=0\) ve \(y\ne0\) için oran \(-y^2/y^2=-1\). İki yolun sonuçları farklı olduğundan limit yok.`,
            math`**b) Paydadaki kuvvetleri eşitle.** \(x^4\) ve \(y^6\)’nın aynı büyüklükte olması için \((x,y)=(t^3,t^2)\) seç. \(t\ne0\) iken pay \(t^6t^6=t^{12}\), payda \(2t^{12}\). Bu yol \(1/2\) verir. \(x=0\) ise 0 verir, dolayısıyla limit yok.`,
            math`**c) Paydanın içinden bir üst sınır çıkar.** \(2|ab|\le a^2+b^2\) eşitsizliğinde \(a=x^4,\ b=y^3\) al. Paydaki \(y^5\)’i \(y^3y^2\) olarak ayır.
            \[
            0\le\left|\frac{x^4y^5}{x^8+y^6}\right|
            =\frac{|x^4y^3|}{x^8+y^6}\,y^2\le\frac{y^2}{2}.
            \]
            Sağ taraf her yaklaşımda 0’a gittiği için limit 0’dır.`
          ],
          answer: math`a) Yok · b) Yok · c) \(0\).`
        },
        {
          number: 'Bilkent · 1. vize, 1', title: 'Aynı noktada iki farklı limit tekniği', module: 'limits', sources: [bilkent],
          topic: {
            title: 'Var olan limit ile var olmayan limiti ayırt etme',
            explanation: [
              math`Bir ifadeyi sınırlı bir çarpanla sıfıra giden bir çarpanın çarpımı olarak yazabilirsen limit 0’dır. Örneğin \(x^2/(x^2+y^2)\), orijin dışında her yönde 0 ile 1 arasındadır. Sınırın tüm noktalar için geçerli olması önemlidir.`,
              math`Öte yandan pay ve payda uygun bir eğri üzerinde aynı kuvvette küçülürse oran sıfırdan farklı kalabilir. \(x^4+y^2\) görünce \(y=kx^2\) yolunu düşün. Sonuç \(k\)’ya göre değişiyorsa tek bir iki değişkenli limit bulunamaz.`
            ]
          },
          question: [math`\((x,y)\to(0,0)\) iken a) \(\frac{x^2y\sin x}{x^2+y^2}\), b) \(\frac{x^2y}{x^4+y^2}\) ifadelerinin limitlerini incele.`],
          steps: [
            math`**a) Paydanın denetleyebildiği çarpanı ayır.** \(x^2\le x^2+y^2\) ve \(|\sin x|\le1\). Böylece
            \[
            \left|\frac{x^2y\sin x}{x^2+y^2}\right|
            =\frac{x^2}{x^2+y^2}|y|\,|\sin x|\le|y|.
            \]
            Bu sınır bütün yollar için geçerlidir. \(|y|\to0\) olduğundan limit 0.`,
            math`**b) Eksenlerin aynı sonucu verdiğini gör.** İki eksende de pay sıfır. Bu gözlemden sonra paydadaki \(x^4\) ve \(y^2\) terimlerini dengeleyen bir yol ara. \(y=kx^2\) seçimi ikisini de \(x^4\) ölçeğine getirir.`,
            math`**Parabol ailesini yerine koy.** \(x\ne0\) için
            \[
            \frac{x^2(kx^2)}{x^4+k^2x^4}=\frac{k}{1+k^2}.
            \]
            \(k=0\) için 0, \(k=1\) için \(1/2\). Aynı noktaya iki farklı limit değeriyle ulaşıldığından ikinci limit yoktur.`
          ],
          answer: math`a) \(0\). b) Limit yoktur.`
        },
        {
          number: 'UBC · §2.1, 12', title: 'Payda sıfıra giderken yaklaşım yolunu seçme', module: 'limits',
          topic: {
            title: 'Sıfır paydalı doğrunun yakınından yaklaşma',
            explanation: [
              math`\(y-x\) paydası, \((x,y)\) noktasının \(y=x\) doğrusundan dikey farkını ölçer. Bu farkı bağımsız seçmek için \(y=x+\delta(x)\) yazabiliriz. \(\delta(x)\to0\) iken eğri, doğruya yaklaşır. \(\delta(x)\ne0\) kaldığı sürece kesirli dal kullanılır.`,
              math`Doğrusal bir yolda fark çoğunlukla \(x\) ile aynı hızda küçülür. Pay \(x^n\) olduğunda, \(\delta(x)=x^n\) seçerek çok daha yakın bir eğri kurarız. Bu, bütün doğrulardan elde edilen ortak değerin tek başına limit kanıtı sayılamayacağını gösterir.`
            ]
          },
          sources: [{label: 'UBC CLP-3 · Limit alıştırmaları', url: ubc + 'sec_limits.html'}, ubcSolutions],
          question: [
            math`\(n=2\) ve \(n=8\) için aşağıdaki fonksiyonun orijindeki limitini incele.
            \[
            f_n(x,y)=
            \begin{cases}
            \dfrac{x^n}{y-x},&y\ne x,\\
            0,&y=x.
            \end{cases}
            \]`
          ],
          steps: [
            math`**Önce tanımlı olan doğruyu kullan.** \(y=x\) boyunca ikinci dal geçerlidir ve \(f_n(t,t)=0\). Limit varsa 0 olmalı.`,
            math`**Düz doğruların neden yetmediğini gör.** \(y=kx\) ve \(k\ne1\) boyunca \(f_n(x,kx)=x^{n-1}/(k-1)\to0\). Dikey \(x=0\) doğrusu da 0 verir. Bütün bu sonuçlar aynı olsa bile eğri yolları ayrıca incelemek gerekir.`,
            math`**Paydayı pay ile aynı ölçekte küçült.** \(y=x+x^n\) seçince \(y-x=x^n\). \(x\ne0\) iken oran 1’dir. Hem \(n=2\) hem \(n=8\) için bu yol orijine yaklaşır ve \(y=x\) yolundan farklı bir sonuç verir.`,
            math`**Karşılaştırmayı açıkça yaz.** \(n=2\) için \((t,t+t^2)\), \(n=8\) için \((t,t+t^8)\) boyunca limit 1. \((t,t)\) boyunca limit 0. Payın kuvveti büyüse de payda aynı hızla küçülebilir.`
          ],
          answer: 'Her iki durumda da iki değişkenli limit yoktur.'
        },
        {
          number: 'TOBB ETÜ · Türev ve gradyan, 1', title: 'Süreklilik ve kısmi türevler neden yeterli olmayabilir?', module: 'limits', sources: [tobbApplications],
          topic: {
            title: 'Süreklilik, kısmi türev ve diferansiyellenebilirlik',
            explanation: [
              math`Süreklilik, fonksiyon değerinin her yoldan aynı değere yaklaşmasıdır. Kısmi türev ise yalnızca tek bir koordinatı değiştirerek bir fark oranı hesaplar. Bu nedenle iki kısmi türevin varlığı, çapraz yönlerdeki davranışı belirlemez.`,
              math`Diferansiyellenebilirlikte doğrusal yaklaşımın hatası, noktaya olan uzaklıktan daha hızlı küçülür. Orijinde aday doğrusal terim \(f_x(0,0)x+f_y(0,0)y\). Bu terimi ve \(f(0,0)\)’ı çıkarıp hatayı \(\sqrt{x^2+y^2}\)’ye böl. Limit her yoldan 0 ise yaklaşım geçerlidir. Çözümde bu testi ayrıca uyguluyoruz.`
            ]
          },
          question: [math`Orijin dışında \(f(x,y)=xy/\sqrt{x^2+y^2}\), orijinde \(f(0,0)=0\). Orijinde sürekliliği ve iki kısmi türevin varlığını göster.`],
          steps: [
            math`**Mutlak değeri uzaklıkla sınırla.** \((|x|-|y|)^2\ge0\) eşitsizliği \(2|xy|\le x^2+y^2\) verir. Bu nedenle orijin dışında
            \[
            0\le |f(x,y)|\le\frac{\sqrt{x^2+y^2}}2.
            \]
            Sağ taraf orijinde 0’a gittiği için \(f(x,y)\to0=f(0,0)\).`,
            math`**Kısmi türevleri tanımdan bul.** Eksenler üzerinde pay sıfır olduğu için \(f(h,0)=f(0,h)=0\). Her iki fark oranı \((0-0)/h=0\), dolayısıyla \(f_x(0,0)=f_y(0,0)=0\).`,
            math`**Ek kontrol olarak diferansiyellenebilirliği incele.** Eğer fonksiyon diferansiyellenebilir olsaydı, iki kısmi türev de 0 olduğundan doğrusal terim 0 olurdu. O zaman \(|f(x,y)|/\sqrt{x^2+y^2}\to0\) gerekirdi.`,
            math`**Çapraz yol bu koşulu bozuyor.** \(x=y=t\ne0\) boyunca \(|f(t,t)|=t^2/(\sqrt2|t|)=|t|/\sqrt2\). Uzaklık \(\sqrt2|t|\) olduğundan oran \(1/2\) kalır. Böylece süreklilik ve iki kısmi türevin varlığına rağmen orijinde diferansiyellenebilirlik sağlanmaz.`
          ],
          answer: math`\(f\) orijinde süreklidir ve \(f_x(0,0)=f_y(0,0)=0\). Orijinde diferansiyellenebilir değildir.`
        }
      ]
    },
    {
      title: 'Kısmi türev ve zincir kuralı',
      problems: [
        {
          number: 'UBC · §2.2, 9', title: 'Kısmi türevi orijinde tanımdan bulma', module: 'partials',
          topic: {
            title: 'Kısmi türev için bir değişkeni sabitleme',
            explanation: [
              math`\(f_x(a,b)\), \(y=b\) sabitken \(x\) yönündeki eğimdir. \(f_y(a,b)\) için \(x=a\) sabit tutulur. Tanımdaki fark oranlarını ayrı yaz.
              \[
              f_x(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}h,\qquad
              f_y(a,b)=\lim_{h\to0}\frac{f(a,b+h)-f(a,b)}h.
              \]`,
              math`Parçalı fonksiyonda başlangıç noktası ve yakındaki nokta farklı dallara düşebilir. Bu örnekte orijin \(x=y\) dalındadır. Eksenlerdeki \((h,0)\) ve \((0,h)\) noktaları ise \(h\ne0\) iken kesirli dala düşer. Bu ayrımı fark oranını kurmadan önce yap.`
            ]
          },
          sources: [{label: 'UBC CLP-3 · §2.2 alıştırmaları', url: ubc + 'sec_partials.html'}, ubcSolutions],
          question: [math`\(x\ne y\) iken \(f(x,y)=(x^2-2y^2)/(x-y)\), \(x=y\) iken \(f(x,y)=0\). Tanımdan \(f_x(0,0)\) ve \(f_y(0,0)\)’ı hesapla.`],
          steps: [
            math`**Başlangıç değerini ve yaklaşım yönlerini belirle.** Orijin \(x=y\) üzerinde olduğundan \(f(0,0)=0\). \(x\) kısmi türevinde \((h,0)\), \(y\) kısmi türevinde \((0,h)\) noktaları kullanılır. \(h\ne0\) olduğu sürece iki nokta da kesirli dala düşer.`,
            math`**\(x\) eksenindeki fark oranını sadeleştir.** \(f(h,0)=h^2/h=h\). Bu yüzden
            \[
            f_x(0,0)=\lim_{h\to0}\frac{h-0}{h}=1.
            \]`,
            math`**\(y\) ekseninde paydanın işaretini izle.** \(f(0,h)=-2h^2/(-h)=2h\). İki eksi işaret birbirini götürür ve
            \[
            f_y(0,0)=\lim_{h\to0}\frac{2h-0}{h}=2.
            \]
            Her iki fark oranı da \(h\)’nin iki işareti için sabit olduğundan sağ ve sol limitler eşittir.`
          ],
          answer: math`\(f_x(0,0)=1,\quad f_y(0,0)=2\).`
        },
        {
          number: 'Bilkent · 1. vize, 2', title: 'İki aşamalı zincir kuralı', module: 'partials', sources: [bilkent],
          topic: {
            title: 'Bir bileşkenin karma kısmi türevini kurma',
            explanation: [
              math`\(w=f(u(x,y),v(x,y))\) için \(x\)’teki değişim \(u\) ve \(v\) üzerinden iki ayrı yoldan \(w\)’ye ulaşır. Bu yüzden \(w_x=f_u u_x+f_v v_x\). Dış fonksiyonun türevleri \((u,v)\)’de, iç fonksiyonların türevleri \((x,y)\)’de değerlendirilir.`,
              math`Sonra \(y\)’ye göre türetirken her terime çarpım kuralı uygula. Örneğin \(f_u\) da \(u,v\) üzerinden \(y\)’ye bağlıdır. Bu yüzden \(\partial_y(f_u)=f_{uu}u_y+f_{uv}v_y\). Karma türevlerin eşitliğini burada kullanabiliriz, çünkü soruda ikinci kısmi türevlerin sürekli olduğu verilmiş.`
            ]
          },
          question: [
            math`\(w=f(u,v)\), \(u=x^2y\), \(v=x/y\). \(f\)’nin birinci ve ikinci kısmi türevleri sürekli. \((u,v)=(4,2)\) noktasında \(f_u=4,\ f_v=-5,\ f_{uu}=-1,\ f_{vu}=3,\ f_{vv}=2\). \((2,1)\) noktasında \(\partial_y(\partial_x w)\)’yi hesapla.`
          ],
          steps: [
            math`**Türevlerin hangi noktada değerlendirildiğini ayır.** \((x,y)=(2,1)\) iken \((u,v)=(2^2\cdot1,2/1)=(4,2)\). Sürekli ikinci kısmi türevler sayesinde \(f_{uv}=f_{vu}=3\).`,
            math`**Önce \(x\)’e göre türet.** \(w_x=f_u u_x+f_v v_x\). Sonra \(y\)’ye göre türev alırken her çarpımda iki çarpan da değişebilir.
            \[
            \partial_y w_x=(f_{uu}u_y+f_{uv}v_y)u_x
            + f_u u_{xy}+(f_{vu}u_y+f_{vv}v_y)v_x+ f_v v_{xy}.
            \]`,
            math`**İç fonksiyonların türevlerini hesapla.** \(u_x=2xy,\ u_y=x^2,\ \partial_y u_x=2x\). \(v_x=1/y,\ v_y=-x/y^2,\ \partial_y v_x=-1/y^2\). \((2,1)\)’de bunlar sırasıyla \(4,4,4\) ve \(1,-2,-1\).`,
            math`**Dört terimi tek tek yerine koy.**
            \[
            \begin{aligned}
            \partial_y w_x
              &=[(-1)\cdot4+3(-2)]\cdot4+4\cdot4\\
              &\qquad+[3\cdot4+2(-2)]\cdot1+(-5)(-1)\\
              &=-40+16+8+5=-11.
            \end{aligned}
            \]
            Son \(+5\), \(f_v\) ile \(\partial_y v_x\)’in ikisinin de negatif olmasından gelir.`
          ],
          answer: math`\(\partial_y(\partial_x w)(2,1)=-11\).`
        },
        {
          number: 'UBC · §2.2, 6', title: 'Kapalı tanımlı yüzeyde kısmi türev', module: 'partials',
          topic: {
            title: 'Yüzey denklemini çözmeden türev almak',
            explanation: [
              math`\(F(x,y,z)=0\) yüzeyi yakın çevrede \(z=z(x,y)\) biçiminde yazılabiliyorsa \(F(x,y,z(x,y))\) sabit sıfırdır. \(x\)’e göre türevde \(F_x\) doğrudan değişimden, \(F_z z_x\) ise \(z\)’nin değişmesinden gelir. \(y\) için de aynı düşünce geçerlidir.`,
              math`\(F\) sürekli türevlenebilir ve \(F_z\ne0\) olduğunda kapalı fonksiyon teoremi, \(z\)’yi yerel olarak \(x,y\)’nin fonksiyonu olarak yazmaya izin verir. Aynı koşul altında \(z_x=-F_x/F_z,\ z_y=-F_y/F_z\). Bu soruda önce \(\ln(xyz)\)’nin girdisini, sonra \(F_z\)’yi denetleyeceğiz.`
            ]
          },
          sources: [{label: 'UBC CLP-3 · Kısmi türev alıştırmaları', url: ubc + 'sec_partials.html'}, ubcSolutions],
          question: [math`\(z=z(x,y)\) yüzeyi \(zy-y+x=\ln(xyz)\) eşitliğini sağlıyor. \(z_x\) ve \(z_y\)’yi bul ve \((-1,-2,1/2)\) noktasında hesapla.`],
          steps: [
            math`**Nokta ve logaritma koşulunu kontrol et.** \(xyz=(-1)(-2)(1/2)=1>0\). Sol taraf \(-1+2-1=0\), sağ taraf \(\ln1=0\). Nokta yüzeydedir.`,
            math`**Yüzeyi \(F=0\) olarak yaz.** \(F(x,y,z)=zy-y+x-\ln(xyz)\). \(F\)’nin kısmi türevlerini alırken diğer iki değişken sabittir. Örneğin \(\partial_x\ln(xyz)=yz/(xyz)=1/x\). Bu işlem \(xyz>0\) olan tüm noktalarda geçerlidir ve \(x,y,z\)’nin ayrı ayrı pozitif olması gerekmez.
            \[
            F_x=1-\frac1x,\qquad F_y=z-1-\frac1y,\qquad F_z=y-\frac1z.
            \]`,
            math`**Zincir kuralıyla \(z\)’nin bağımlılığını geri getir.** \(F(x,y,z(x,y))=0\). Önce \(y\) sabitken \(x\)’e, sonra \(x\) sabitken \(y\)’ye göre türet. \(F_x+F_zz_x=0\) ve \(F_y+F_zz_y=0\). \(F_z\ne0\) iken
            \[
            z_x=\frac{1/x-1}{y-1/z},
            \qquad z_y=\frac{1+1/y-z}{y-1/z}.
            \]`,
            math`**Noktada hesapla ve işareti doğrula.** \((F_x,F_y,F_z)=(2,0,-4)\). Böylece \(z_x=-2/(-4)=1/2\), \(z_y=-0/(-4)=0\). Bunlar \(2-4(1/2)=0\) ve \(0-4(0)=0\) denklemlerini sağlar.`
          ],
          answer: math`Verilen noktada \(z_x=1/2\), \(z_y=0\).`
        },
        {
          number: 'UBC · §2.2, 11', title: 'İki kısmi türevi olan süreksiz fonksiyon', module: 'partials',
          topic: {
            title: 'Eksenlerdeki eğim, düzlemdeki sürekliliği belirlemez',
            explanation: [
              math`Kısmi türev için yalnızca iki eksen doğrultusu incelenir. Süreklilik içinse orijine giden her yolda fonksiyon değeri \(f(0,0)\)’a yaklaşmalıdır. Bu yüzden fark oranlarını hesapladıktan sonra süreklilik için ayrı bir test gerekir.`,
              math`Bu kesirde \(x+y\) çok küçükken pay da küçülür. İki terimin göreli hızını görmek için \(y=-x+\delta\) yaz. \(x+y=\delta\) olur. \(\delta=x^2\) seçimi payı ve paydayı aynı kuvvette küçültür. Tam \(y=-x\) doğrusu ise parçalı tanımın ayrı dalıdır.`
            ]
          },
          sources: [{label: 'UBC CLP-3 · Kısmi türev alıştırmaları', url: ubc + 'sec_partials.html'}, ubcSolutions],
          question: [math`\(x+y\ne0\) iken \(f(x,y)=(x+2y)^2/(x+y)\), \(x+y=0\) iken \(f(x,y)=0\). Orijindeki kısmi türevleri hesapla ve sürekliliği incele.`],
          steps: [
            math`**Orijindeki değeri doğru daldan oku.** \(f(0,0)=0\). Eksen üzerinde \(h\ne0\) aldığımızda \(x+y=h\ne0\), bu yüzden kesirli dalı kullanırız.`,
            math`**Fark oranlarını ayrı hesapla.** \(f(h,0)=h^2/h=h\), \(f(0,h)=(2h)^2/h=4h\). Orijindeki değer 0 olduğundan \(f(h,0)/h=1\), \(f(0,h)/h=4\). Bu sabit oranların iki taraflı limitleri 1 ve 4’tür.`,
            math`**Süreklilik için paydayı küçük tutan bir eğri seç.** \(x=t,\ y=-t+t^2\) alınca \(x+y=t^2\) ve \(x+2y=-t+2t^2\). \(t\ne0\) için
            \[
            f(t,-t+t^2)=\frac{(-t+2t^2)^2}{t^2}=(-1+2t)^2\longrightarrow1.
            \]`,
            math`**Değerleri karşılaştır.** \(y=-x\) doğrusu üzerinde fonksiyon 0. Eğri boyunca 1’e yaklaşıldığı için iki değişkenli limit yoktur. İki eksendeki fark oranlarının sonlu olması bu eğri boyunca ne olacağını belirlemez.`
          ],
          answer: math`\(f_x(0,0)=1\), \(f_y(0,0)=4\). \(f\) orijinde süreksizdir.`
        }
      ]
    },
    {
      title: 'Gradyan, yönlü türev ve teğet düzlem',
      problems: [
        {
          number: 'UBC · §2.5, 10', title: 'Rasyonel yüzeye teğet düzlem ve normal doğru', module: 'gradient',
          topic: {
            title: 'Bir grafiğin teğet düzlemi ve normal doğrultusu',
            explanation: [
              math`\(z=f(x,y)\) grafiğinde temas noktası \((a,b,f(a,b))\)’dir. \(f\) diferansiyellenebilirse teğet düzlem yatay değişimleri kısmi türevlerle ağırlıklandırır.
              \[
              z-f(a,b)=f_x(a,b)(x-a)+f_y(a,b)(y-b).
              \]`,
              math`Terimleri aynı tarafa taşırsan katsayılardan \((f_x,f_y,-1)\) normalini okursun. Normal doğru, temas noktasından bu vektör yönünde geçer. Normalin sıfırdan farklı bir katını almak denklemleri kolaylaştırır ve doğruyu değiştirmez.`
            ]
          },
          sources: [{label: 'UBC CLP-3 · §2.5 alıştırmaları', url: ubc + 'sec_tangent_planes.html'}, ubcSolutions],
          question: [math`\(z=f(x,y)=2y/(x^2+y^2)\) yüzeyi için \((x,y)=(-1,2)\) noktasına karşılık gelen teğet düzlemi ve normal doğruyu bul.`],
          steps: [
            math`**Yüzey üzerindeki üç boyutlu noktayı bul.** Pay \(2y=4\), payda \(x^2+y^2=5\). Dolayısıyla \(P=(-1,2,4/5)\).`,
            math`**Bölüm kuralını her değişken için uygula.** \(x\)’e göre türevde pay sabittir. \(y\)’ye göre türevde payın türevi 2, paydanın türevi \(2y\).
            \[
            \begin{aligned}
            f_x&=\frac{-4xy}{(x^2+y^2)^2}, & f_x(-1,2)&=\frac8{25},\\
            f_y&=\frac{2(x^2+y^2)-4y^2}{(x^2+y^2)^2}, & f_y(-1,2)&=-\frac6{25}.
            \end{aligned}
            \]`,
            math`**Teğet düzlemi kur.** Noktadan olan yatay değişimler \(x+1,\ y-2\). Bunları ilgili eğimle çarpıp topla.
            \[
            z-\frac45=\frac8{25}(x+1)-\frac6{25}(y-2).
            \]
            25 ile çarpıp düzenleyince \(8x-6y-25z=-40\) elde edilir.`,
            math`**Normal doğruyu yaz ve yönü kontrol et.** Düzlem katsayılarından normal \(\mathbf n=(8,-6,-25)\). Normal doğru \(P+t\mathbf n\). \(t=0\) nokta \(P\)’yi verir. Doğrunun yönü, teğet düzlemdeki \((1,0,8/25)\) ve \((0,1,-6/25)\) yönlerinin ikisine de diktir.`
          ],
          answer: math`Teğet düzlem \(8x-6y-25z=-40\). Normal doğru \((x,y,z)=(-1,2,4/5)+t(8,-6,-25)\).`
        },
        {
          number: 'Bilkent · 1. vize, 3', title: 'İki yüzeyin ortak teğet düzlemi', module: 'gradient', sources: [bilkent],
          topic: {
            title: 'Seviye yüzeyine gradyanla teğet düzlem kurma',
            explanation: [
              math`\(F(x,y,z)=c\) yüzeyinde hareket ederken \(F\) sabit kalır. Yüzey üzerindeki bir eğrinin teğet vektörü \(\mathbf v\) ise zincir kuralından \(\nabla F(P)\cdot\mathbf v=0\). Bu nedenle sıfırdan farklı gradyan, yüzeyin teğet düzlemine normaldir.`,
              math`İki yüzeyin aynı teğet düzleme sahip olması için ortak bir temas noktası ve paralel, sıfırdan farklı normaller gerekir. Ters yönlü normaller de aynı düzlemi verebilir. Bu soruda önce \(P\)’nin iki denklemi sağladığını, sonra gradyanların birbirinin katı olduğunu göstereceğiz.`
            ]
          },
          question: [math`\(3x^2+2y^2+z^2=4\) elipsoidi ile \(x^2+y^2+z^2-5x+3z+6=0\) küresinin \(P=(1,0,-1)\) noktasında aynı teğet düzleme sahip olduğunu göster ve düzlemi bul.`],
          steps: [
            math`**Noktanın iki yüzeyde de olduğunu kontrol et.** Elipsoid için \(3(1)^2+2(0)^2+(-1)^2=4\). Küre için \(1+0+1-5-3+6=0\).`,
            math`**Seviye fonksiyonlarını türet.** \(F=3x^2+2y^2+z^2\) ve \(G=x^2+y^2+z^2-5x+3z+6\). Gradyanlar \((6x,4y,2z)\) ve \((2x-5,2y,2z+3)\). \(P\)’de \(\nabla F=(6,0,-2)\) ve \(\nabla G=(-3,0,1)\).`,
            math`**İki normali karşılaştır.** \(\nabla F(P)=-2\nabla G(P)\). Sıfırdan farklı bu vektörler aynı normal doğrultusunda ve iki düzlem aynı \(P\)’den geçiyor. Bu yüzden nokta-normal formu iki yüzey için de aynı düzlemi verir.`,
            math`**Nokta-normal denklemini aç.** \((3,0,-1)\) normalini seç. \(P\)’ye göre \(3(x-1)-(z+1)=0\), yani \(3x-z=4\). \(P\) için \(3(1)-(-1)=4\) doğrulanır.`
          ],
          answer: math`Ortak teğet düzlem \(3x-z=4\).`
        },
        {
          number: 'MIT · Deneme finali, 5', title: 'Yönlü türevle küçük değişimi tahmin etme', module: 'gradient',
          topic: {
            title: 'Birim uzunluk başına değişimden toplam değişime',
            explanation: [
              math`Bir yön vektörü \(\mathbf a\) verilince önce \(\mathbf u=\mathbf a/\|\mathbf a\|\) ile birim uzunluğa getir. Diferansiyellenebilir \(f\) için \(D_{\mathbf u}f(P)=\nabla f(P)\cdot\mathbf u\), o yönde birim mesafe başına anlık değişimdir. \(\mathbf a\)’yı olduğu gibi kullanmak sonucu vektörün normuyla çarpar.`,
              math`Küçük bir \(s\) mesafesi gidilirse yeni nokta \(P+s\mathbf u\) ve \(\Delta f\approx sD_{\mathbf u}f(P)\). Bu tahmin başlangıç eğimini kullanır. Tam değişimi kontrol etmek için \(f(P+s\mathbf u)-f(P)\) hesaplanabilir.`
            ]
          },
          sources: [
            {label: 'MIT 18.02SC · Deneme finali', url: 'https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/904c6ca3318bd35307bb65ba3dd0f50e_MIT18_02SC_pracfinal.pdf'},
            {label: 'MIT 18.02SC · Çözümler', url: 'https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/a0d43da5e56f31dd1e41e874fe5415d2_MIT18_02SC_pracfinalsol.pdf'}
          ],
          question: [math`\(\omega=x^2y-xy^3\) için \((2,1)\)’de \((3,4)\) yönündeki türevi hesapla. Bu yönde \(0{,}01\) birim ilerlenirse \(\omega\)’nın değişimini bir anlamlı basamağa yuvarla.`],
          steps: [
            math`**Gradyanı başlangıç noktasında hesapla.** \(\omega_x=2xy-y^3,\ \omega_y=x^2-3xy^2\). \((2,1)\)’de \(\nabla\omega=(4-1,4-6)=(3,-2)\).`,
            math`**Yönü birim uzunluğa getir.** \(\|(3,4)\|=5\). Dolayısıyla \(\mathbf u=(3/5,4/5)\). Böylece iç çarpım, gidilen bir birim uzunluk başına değişimi verir.`,
            math`**Yönlü türevi al.** \(\nabla\omega\cdot\mathbf u=3(3/5)-2(4/5)=(9-8)/5=1/5\). İlk bileşenden gelen artış ikinci bileşenden gelen azalıştan biraz daha büyük.`,
            math`**Türevi mesafeyle çarp.** \(\Delta\omega\approx D_{\mathbf u}\omega\cdot0{,}01=0{,}002\). Kontrol için yeni nokta \((2{,}006,1{,}008)\). Tam farkı hesaplayınca yaklaşık \(0{,}001698\) bulunur ve bir anlamlı basamakta \(0{,}002\)’ye yuvarlanır.`
          ],
          answer: math`Yönlü türev \(1/5\). Yaklaşık değişim \(+0{,}002\).`
        },
        {
          number: 'TOBB ETÜ · Türev ve gradyan, 2', title: 'Uzaklığı lineerleştirmeyle tahmin etme', module: 'gradient', sources: [tobbApplications],
          topic: {
            title: 'Lineerleştirme için hesaplanabilir bir merkez seçme',
            explanation: [
              math`\(f(a,b)\) ve kısmi türevleri biliniyorsa yakındaki bir noktada \(f(a+\Delta x,b+\Delta y)\approx f(a,b)+f_x(a,b)\Delta x+f_y(a,b)\Delta y\). Buradaki doğrusal model iki değişimin katkısını ayrı toplar. Bir değişim negatif, diğeri pozitif olabilir.`,
              math`Merkez hedefe yakın ve hesabı kolay olmalı. Bu soruda \((3,4)\), hem iki hedef koordinata yakın hem de Pisagor üçlüsü sayesinde uzaklığı tam bilinen bir nokta. Hedefi doğrudan karekök almak yerine merkezden olan küçük farklarla ifade edeceğiz.`
            ]
          },
          question: [math`\(f(x,y)=\sqrt{x^2+y^2}\) fonksiyonunu \((3,4)\) noktasında lineerleştir. Sonucu \(\sqrt{(2{,}98)^2+(4{,}03)^2}\) ifadesini yaklaşık hesaplamak için kullan.`],
          steps: [
            math`**Başlangıç noktasını kullan.** \((3,4)\), hedef nokta \((2{,}98,4{,}03)\)’e yakındır ve \(f(3,4)=\sqrt{9+16}=5\) tam olarak hesaplanır.`,
            math`**Kısmi türevleri zincir kuralıyla bul.** \(f_x=x/\sqrt{x^2+y^2}\) ve \(f_y=y/\sqrt{x^2+y^2}\). Başlangıç noktasında eğimler sırasıyla \(3/5\) ve \(4/5\). Dolayısıyla
            \[
            L(x,y)=5+\frac35(x-3)+\frac45(y-4).
            \]`,
            math`**İki değişimin katkısını ayrı hesapla.** \(\Delta x=-0{,}02\) ve \(\Delta y=+0{,}03\). Birinci katkı \(-0{,}012\), ikinci katkı \(+0{,}024\). Toplam değişim \(+0{,}012\), yaklaşık değer \(5{,}012\).`,
            math`**Yaklaşımı tam değerle karşılaştır.** Karekök içi \((2{,}98)^2+(4{,}03)^2=25{,}1213\). Karekök yaklaşık \(5{,}012115\). Doğrusal yaklaşımın mutlak hatası yaklaşık \(0{,}000115\).`
          ],
          answer: math`\(L(x,y)=5+\frac35(x-3)+\frac45(y-4)\). Yaklaşık uzaklık \(5{,}012\).`
        },
        {
          number: 'UBC · §2.7, 18', title: 'Üç yönlü türevden gradyanı bulma', module: 'gradient',
          topic: {
            title: 'Yönlü türevleri gradyanın izdüşümleri olarak okuma',
            explanation: [
              math`Her yönlü türev, gradyanın verilen birim yön üzerindeki işaretli izdüşümüdür. Üç bileşenli gradyan bilinmiyorsa her bağımsız yön bir doğrusal denklem verir. Buradaki yönler sırayla bir, iki ve üç bileşeni içerdiğinden denklemler art arda çözülebilir.`,
              math`\(\nabla f\ne0\) için en hızlı artış yönü \(\nabla f/\|\nabla f\|\), artış hızı \(\|\nabla f\|\)’dir. İlk ifade birim vektör, ikincisi skalerdir. Bu ayrımı sonuçta ikisini ayrı yazarak göster.`
            ]
          },
          sources: [{label: 'UBC CLP-3 · Yönlü türev alıştırmaları', url: ubc + 'sec_directional_derivatives.html'}, ubcSolutions],
          question: [math`\(P\) noktasında \((1,0,0)\), \((1,1,0)\) ve \((1,1,1)\) yönlerindeki türevler sırasıyla \(2,-\sqrt2,-5/\sqrt3\). En hızlı artışın yönünü ve artış hızını bul.`],
          steps: [
            math`**Yön vektörlerini birim uzunluğa getir.** Yönlü türev \(\nabla f(P)\cdot\mathbf u\) ile bulunur ve \(\mathbf u\) birim vektördür. Üç yönün normları sırasıyla \(1,\sqrt2,\sqrt3\). \(\nabla f(P)=(a,b,c)\) yaz.`,
            math`**Verileri doğrusal denklemlere çevir.**
            \[
            a=2,\qquad
            \frac{a+b}{\sqrt2}=-\sqrt2,\qquad
            \frac{a+b+c}{\sqrt3}=-\frac5{\sqrt3}.
            \]
            İkinci denklemden \(a+b=-2\), üçüncüden \(a+b+c=-5\). Sırasıyla \(b=-4\) ve \(c=-3\).`,
            math`**En hızlı yönü ve hızı ayır.** Gradyanın normu \(\sqrt{2^2+(-4)^2+(-3)^2}=\sqrt{29}\). Birim yön \((2,-4,-3)/\sqrt{29}\). Cauchy–Schwarz eşitsizliğine göre birim yönle iç çarpım en çok \(\sqrt{29}\) olur ve bu yön o değeri verir.`,
            math`**Verilen türevleri geri hesapla.** İkinci yöndeki iç çarpım \((2-4)/\sqrt2=-\sqrt2\). Üçüncüde \((2-4-3)/\sqrt3=-5/\sqrt3\). Birinci yön doğrudan \(a=2\)’yi verir.`
          ],
          answer: math`Gradyan \((2,-4,-3)\), en hızlı artışın birim yönü \((2,-4,-3)/\sqrt{29}\), artış hızı \(\sqrt{29}\).`
        }
      ]
    },
    {
      title: 'Ekstremum ve Lagrange çarpanları',
      problems: [
        {
          number: 'Bilkent · 1. vize, 4', title: 'Elipsin en yüksek ve en alçak noktası', module: 'extrema', sources: [bilkent],
          topic: {
            title: 'Kısıt üzerinde yüksekliği Lagrange ile bulma',
            explanation: [
              math`Bir eğri üzerinde \(f\) en büyük veya en küçük değerini aldığında eğri boyunca anlık değişim sıfırdır. Dolayısıyla \(\nabla f\) eğriye teğet olan her doğrultuya diktir. \(g=0\) kısıtında \(\nabla g\ne0\) ise \(\nabla g\) de eğriye diktir. Bu iki normal \(\nabla f=\lambda\nabla g\) ile ilişkilidir.`,
              math`Burada amaç yükseklik olduğu için \(f(x,y)=y\) seçilir ve \(\nabla f=(0,1)\). İlk bileşenin sıfır olması \(x,y\) arasında basit bir bağıntı verir. Kısıta geri koyunca çıkan iki noktanın \(y\) değerlerini karşılaştırarak en yüksek ve en alçak noktaları ayırırız.`
            ]
          },
          question: [math`\(3x^2+2xy+2y^2+x-7y=7\) elipsinde \(y\)’nin en büyük ve en küçük olduğu noktaları bul.`],
          note: 'Kaynak PDF’de ikinci derece denklem doğru yazılmış, fakat y köklerinde karekökün önündeki 3 eksik. Aşağıdaki çözümde kökler denklemden hesaplandı.',
          steps: [
            math`**Amaç ve kısıt fonksiyonlarını seç.** Yükseklik \(f(x,y)=y\). \(g(x,y)=3x^2+2xy+2y^2+x-7y-7=0\). Elips kapalı ve sınırlı olduğu için en büyük ve en küçük yükseklikler alınır. \(\nabla g=(6x+2y+1,2x+4y-7)\) yalnızca \((-9/10,11/5)\)’te sıfır olur ve bu nokta elips üzerinde değildir.`,
            math`**Lagrange denklemlerini yaz.** \((0,1)=\lambda(6x+2y+1,\ 2x+4y-7)\). İkinci bileşen 1 olduğundan \(\lambda\ne0\). İlk bileşen \(6x+2y+1=0\), yani \(x=-(2y+1)/6\) verir.`,
            math`**Kısıta geri dön.** \(x\)’in ifadesini yerine koyup 12 ile çarparsak
            \[
            (2y+1)^2-4y(2y+1)+24y^2-2(2y+1)-84y-84=0.
            \]
            Terimleri toplayınca \(20y^2-88y-85=0\).`,
            math`**Kökleri ve eşleşen \(x\) değerlerini bul.** Diskriminant \(88^2+4\cdot20\cdot85=144\cdot101\). Bu nedenle
            \[
            y_\pm=\frac{88\pm12\sqrt{101}}{40}
                 =\frac{22\pm3\sqrt{101}}{10},
            \qquad
            x_\pm=\frac{-9\mp\sqrt{101}}{10}.
            \]
            \(x\) ve \(y\) işaretlerinin ters eşleşmesi \(x=-(2y+1)/6\)’dan gelir.`,
            math`**İki adayı karşılaştır.** \(y_+>y_-\). Kısıtın sağlandığını görmek için \(x_\pm=-(2y_\pm+1)/6\) bağıntısını kullan. Yerine konunca elips denklemi köklerin sağladığı \(20y_\pm^2-88y_\pm-85=0\) denklemine dönüyor.`
          ],
          answer: math`En yüksek nokta \(\left(\frac{-9-\sqrt{101}}{10},\frac{22+3\sqrt{101}}{10}\right)\). En alçak nokta \(\left(\frac{-9+\sqrt{101}}{10},\frac{22-3\sqrt{101}}{10}\right)\).`
        },
        {
          number: 'Bilkent · 1. vize, 5', title: 'Dört kritik noktanın sınıflandırılması', module: 'extrema', sources: [bilkent],
          topic: {
            title: 'İkinci türev testiyle kritik noktayı sınıflandırma',
            explanation: [
              math`İç noktada yerel ekstremum için önce \(f_x=f_y=0\) çözülür. Bir denklem çarpanlara ayrılıyorsa her çarpanın sıfır olduğu durumu ayrı ele al. Doğrudan bir çarpana bölmek, o çarpanı sıfırlayan adayları kaybettirir.`,
              math`İkinci türevler sürekli olduğunda bir kritik noktada \(D=f_{xx}f_{yy}-f_{xy}^2\) hesapla. \(D<0\) ise yüzey bazı yönlerde yükselir, bazılarında alçalır ve nokta eyerdir. \(D>0\) ise \(f_{xx}>0\) yerel minimum, \(f_{xx}<0\) yerel maksimum verir. \(D=0\) ise test karar vermez.`
            ]
          },
          question: [math`\(f(x,y)=4x^3+xy^2-2yx^2-x\) için tüm kritik noktaları bul ve sınıflandır.`],
          steps: [
            math`**İlk türevleri sıfırla.** \(f_x=12x^2+y^2-4xy-1\) ve \(f_y=2xy-2x^2=2x(y-x)\). İkinci denklem iki durum verir. \(x\)’e bölmek \(x=0\) çözümlerini kaybettirir.`,
            math`**Her durumu ilk denkleme koy.** \(x=0\) için \(y^2-1=0\), noktalar \((0,1),(0,-1)\). \(y=x\) için \(12x^2+x^2-4x^2-1=9x^2-1=0\), noktalar \((1/3,1/3),(-1/3,-1/3)\).`,
            math`**İkinci türev testinin determinantını hesapla.** \(f_{xx}=24x-4y,\ f_{yy}=2x,\ f_{xy}=2y-4x\). \(D=f_{xx}f_{yy}-f_{xy}^2\). \(x=0,\ y=\pm1\) için \(f_{yy}=0\), \(D=-4\). İki nokta da eyer.`,
            math`**Kalan iki noktada \(f_{xx}\)’in işaretine bak.** \(y=x\) iken \(f_{xx}=20x\) ve \(D=40x^2-4x^2=36x^2\). \(x=\pm1/3\) için \(D=4>0\). Pozitif \(x\)’te \(f_{xx}>0\) ve yerel minimum, negatif \(x\)’te \(f_{xx}<0\) ve yerel maksimum vardır.`
          ],
          answer: math`Eyer noktaları \((0,\pm1)\). Yerel minimum \((1/3,1/3)\), yerel maksimum \((-1/3,-1/3)\).`
        },
        {
          number: 'UBC · Aralık 2006 finali, 3(a–b)', title: 'Kritik nokta testi ve elips üzerinde mutlak ekstremum', module: 'extrema', sources: [ubcFinal],
          topic: {
            title: 'Kısıtsız kritik nokta ile kısıtlı ekstremumu ayırma',
            explanation: [
              math`Düzlemin tamamında çalışırken \(x\) ve \(y\) bağımsız değişebilir. Bu yüzden yerel ekstremumda iki kısmi türev de sıfır olmalı. (a) şıkkında önce bu denklemleri çöz, sonra her adayda ikinci türev testini uygula.`,
              math`(b) şıkkında yalnızca elips üzerinde hareket edebiliriz. Fonksiyonun tüm yönlerde değişimi sıfır olmak zorunda değildir, eğri boyunca değişimi sıfırdır. Bu yüzden \(\nabla h=\lambda\nabla g\) ve \(g=0\) birlikte çözülür. Elips kapalı ve sınırlı, \(h\) sürekli olduğu için aday değerleri karşılaştırmak mutlak maksimum ve minimumu verir.`
            ]
          },
          question: [
            math`a) \(f(x,y)=x^3-y^3-2xy+6\) için kritik noktaları sınıflandır.`,
            math`b) \(x^2+2y^2=1\) elipsinde \(h(x,y)=xy\)’nin en büyük ve en küçük değerini Lagrange çarpanlarıyla bul.`
          ],
          steps: [
            math`**a) Kritik noktaları çıkar.** \(f_x=3x^2-2y=0\) den \(y=3x^2/2\). Bunu \(f_y=-3y^2-2x=0\)’da kullan. \(-27x^4/4-2x=-x(27x^3+8)/4=0\). Buradan \(x=0\) veya \(x=-2/3\), karşılık gelen \(y\) değerleri 0 ve \(2/3\).`,
            math`**a) Determinant ve işaretle sınıflandır.** \(f_{xx}=6x,\ f_{yy}=-6y,\ f_{xy}=-2\), dolayısıyla \(D=-36xy-4\). Orijinde \(D=-4\) ve eyer var. \((-2/3,2/3)\)’te \(D=12\) ve \(f_{xx}=-4\) olduğundan yerel maksimum var.`,
            math`**b) Lagrange sistemini kur.** \(g=x^2+2y^2-1\) için \(\nabla g=(2x,4y)\), elips üzerinde sıfır olmaz. \(\nabla h=(y,x)\), dolayısıyla \(y=2\lambda x,\ x=4\lambda y\). \(x\) veya \(y\) sıfır olsaydı diğerinin de sıfır olması gerekirdi. Bu, kısıtı sağlamaz.`,
            math`**b) Çarpanı yok et ve adayları bul.** İlk denklemi \(2y\) ile, ikincisini \(x\) ile çarp. \(2y^2=4\lambda xy=x^2\). Kısıta koyunca \(4y^2=1\), yani \(y=\pm1/2\) ve \(x=\pm1/\sqrt2\). Dört işaret eşleşmesi de uygundur.`,
            math`**b) Aday değerlerini karşılaştır.** Aynı işaretlerde \(xy=1/(2\sqrt2)\), zıt işaretlerde \(xy=-1/(2\sqrt2)\). Elips üzerinde \(h\) sürekli ve elips kapalı, sınırlı olduğundan bu değerler mutlak maksimum ve minimumdur.`
          ],
          answer: math`a) \((0,0)\) eyer, \((-2/3,2/3)\) yerel maksimum. b) En büyük \(1/(2\sqrt2)\), en küçük \(-1/(2\sqrt2)\).`
        },
        {
          number: 'UBC · Örnek 2.9.24', title: 'Kapalı üçgende mutlak maksimum ve minimum', module: 'extrema',
          topic: {
            title: 'Kapalı bir bölgenin içini, kenarlarını ve köşelerini tarama',
            explanation: [
              math`Sürekli bir fonksiyon kapalı ve sınırlı bir bölgede en büyük ve en küçük değerlerini alır. Dolu bir üçgende adaylar iç bölgede, bir kenarın açık kısmında veya köşelerde olabilir. İç bölgedeki adaylar için \(f_x=f_y=0\) çözülür ve adayın üçgende olup olmadığına bakılır.`,
              math`Her kenarda bir koordinatı diğerinden yazarak tek değişkenli bir fonksiyon elde et. O fonksiyonun türevini sıfırlayan noktaları yalnız ilgili kenar aralığında kabul et. Son olarak köşeleri ve bulduğun adayları aynı \(f\) fonksiyonunda karşılaştır.`
            ]
          },
          sources: [{label: 'UBC CLP-3 · Maksimum ve minimum, Örnek 2.9.24', url: ubc + 'sec_max.html'}],
          question: [math`\(f(x,y)=xy+2x+y\) fonksiyonunun köşeleri \((0,0),(1,0),(0,2)\) olan dolu üçgen üzerindeki en büyük ve en küçük değerlerini bul.`],
          steps: [
            math`**Adayların nerede olabileceğini belirle.** Fonksiyon sürekli, üçgen kapalı ve sınırlı. Dolayısıyla mutlak ekstremumlar vardır. İç bölgede ekstremum için \(f_x=y+2=0\) ve \(f_y=x+1=0\) gerekir. Tek aday \((-1,-2)\) üçgenin dışında. Bu nedenle üç kenarı incele.`,
            math`**Eksenler üzerindeki kenarlara bak.** \(x=0,\ 0\le y\le2\) boyunca \(f=y\). \(y=0,\ 0\le x\le1\) boyunca \(f=2x\). İkisi de artan fonksiyon, bu yüzden adaylar köşelerde ve değerler \(0,2,2\).`,
            math`**Eğik kenarı tek değişkene indir.** \((0,2)\) ile \((1,0)\) arasındaki doğru \(y=2-2x\), \(x\in[0,1]\). Yerine koyunca
            \[
            g(x)=x(2-2x)+2x+(2-2x)=2+2x-2x^2.
            \]
            \(g'(x)=2-4x=0\) için \(x=1/2\), buradan \(y=1\). Aday değeri \(g(1/2)=5/2\).`,
            math`**Tüm adayları karşılaştır.** Eğik kenarın iki ucunda değer 2, iç adayında \(5/2\). Diğer iki kenar \(0\) ile \(2\) arasında kaldığından genel minimum 0, genel maksimum \(5/2\). Maksimum bir köşede değil, kenarın ortasındadır.`
          ],
          answer: math`Minimum \(0\), \((0,0)\)’da. Maksimum \(5/2\), \((1/2,1)\)’de.`
        },
        {
          number: 'TOBB ETÜ · Türev ve gradyan, 24', title: 'Elips üzerinde bir noktaya en uzak noktalar', module: 'extrema', sources: [tobbApplications],
          topic: {
            title: 'Uzaklık yerine uzaklığın karesini optimize etme',
            explanation: [
              math`\(P=(a,b)\)’ye uzaklık \(\sqrt{(x-a)^2+(y-b)^2}\). Karekök negatif olmayan sayılarda artan olduğundan, uzaklığı en büyük yapan noktalar uzaklığın karesini de en büyük yapar. Böylece türevleri daha kolay alınan \(D=(x-a)^2+(y-b)^2\) ile çalışabiliriz.`,
              math`Lagrange denkleminde bir bileşen \(y(4-\lambda)=0\) biçimine gelirse \(y=0\) ile \(\lambda=4\) durumlarını ayrı dene. Simetrik bir kısıt iki aday verebilir, ancak hangisinin en uzak olduğunu görmek için eksen üzerindeki adaylarla da karşılaştırmak gerekir.`
            ]
          },
          question: [math`\(x^2+y^2/4=1\) elipsinde \(P=(-1,0)\)’a en uzak noktaları Lagrange çarpanlarıyla bul.`],
          steps: [
            math`**Uzaklığın karesini hedef seç.** \(D=(x+1)^2+y^2\). Karekök artan olduğu için \(D\)’yi büyütmek uzaklığı da büyütür. Kısıt \(g=x^2+y^2/4-1=0\). \(\nabla g=(2x,y/2)\) elips üzerinde sıfır olmaz. Elips kapalı ve sınırlı olduğundan en uzak noktalar vardır.`,
            math`**Lagrange denklemlerini kur.**
            \[
            2(x+1)=2\lambda x,\qquad
            2y=\frac{\lambda y}{2},\qquad
            x^2+\frac{y^2}{4}=1.
            \]
            İkinci eşitlik için \(y=0\) ve \(y\ne0\) durumlarını ayrı incele.`,
            math`**\(y=0\) dalını hesapla.** Kısıttan \(x=1\) veya \(x=-1\). Bu iki noktada uzaklığın karesi sırasıyla 4 ve 0.`,
            math`**\(y\ne0\) dalını hesapla.** İkinci denklemi \(y\)’ye bölünce \(\lambda=4\). İlk denklem \(x+1=4x\), dolayısıyla \(x=1/3\). Kısıt \(y^2/4=8/9\) verir ve \(y=\pm4\sqrt2/3\). Her iki noktada \(D=16/9+32/9=16/3\).`,
            math`**Adayları karşılaştır ve sonucu denetle.** \(16/3>4\), dolayısıyla en uzak iki nokta \(y\ne0\) dalındadır. Kısıttan \(y^2=4(1-x^2)\) yazıp yerine koy. \(D=-3x^2+2x+5=-3(x-1/3)^2+16/3\) elde edilir ve tepe noktası yine \(x=1/3\).`
          ],
          answer: math`En uzak noktalar \((1/3,\pm4\sqrt2/3)\), uzaklık \(4/\sqrt3\).`
        }
      ]
    }
  ];
})();
