(() => {
  'use strict';
  const R = String.raw;

  window.MAT3_CONTENT.quickNotes = {
    trig: [
      { title: 'Açıları radyanla kullan', body: 'Kutupsal integrallerde ve aşağıdaki türev–integral formüllerinde açı radyandır. Derece cinsinden verilen sınırları önce dönüştür.', formula: '180° = π radyan  ·  90° = π/2  ·  360° = 2π', tip: 'Hesap makinesinde RAD modunu kontrol et.' },
      { title: 'Temel özdeşlikler', body: 'Karekök içini sadeleştirirken ve trigonometrik ifadeleri tek bir fonksiyona indirgerken ilk bakacağın eşitlikler.', formula: 'sin²θ + cos²θ = 1\n1 + tan²θ = sec²θ\ntan θ = sin θ / cos θ  ·  sec θ = 1 / cos θ', tip: 'Bölme içeren eşitlikleri yalnızca paydalar sıfır değilken kullan.' },
      { title: 'Alan sorularının anahtarı: kareleri indir', body: 'Kutupsal alanda r² bulunduğu için sin²θ ve cos²θ çok sık karşına çıkar. Bunları doğrudan integre etmeye çalışmak yerine çift açıya dönüştür.', formula: 'sin²θ = (1 − cos 2θ)/2\ncos²θ = (1 + cos 2θ)/2\n2 sin θ cos θ = sin 2θ', tip: 'sin²θ + cos²θ = 1 olsa da sin²θ ve cos²θ ayrı ayrı sabit değildir.' },
      { title: 'Yarım açı ve eğri uzunluğu', body: 'Kardiyoid gibi eğrilerde uzunluk hesabını sadeleştirebilir. Karekökte mutlak değer gerektiğini unutma.', formula: '1 + cos θ = 2 cos²(θ/2)\n1 − cos θ = 2 sin²(θ/2)\n√(u²) = |u|', tip: '√(2 + 2 cos θ) = 2|cos(θ/2)|. Mutlak değeri kaldırmadan önce integral aralığında işareti incele.' },
      { title: 'Simetri ve periyot', body: 'Grafiği tanımayı ve belirli integrali kısaltmayı sağlar. Fonksiyonun simetrisini kontrol ettikten sonra uygula.', formula: 'sin(−θ) = −sin θ  ·  cos(−θ) = cos θ\nsin(θ + 2π) = sin θ  ·  cos(θ + 2π) = cos θ\nsin(π − θ) = sin θ  ·  cos(π − θ) = −cos θ', tip: 'Sürekli tek fonksiyonun [−a,a] integrali 0; çift fonksiyonunki [0,a] integralinin 2 katıdır.' },
      { title: 'Sık kullanılan türevler', body: 'Eğri uzunluğunda dr/dθ hesaplamak ve integral sonucunu kontrol etmek için.', formula: '(sin θ)′ = cos θ  ·  (cos θ)′ = −sin θ\n(tan θ)′ = sec²θ\n(sin(kθ))′ = k cos(kθ)\n(cos(kθ))′ = −k sin(kθ)', tip: 'İçte kθ varsa zincir kuralından k çarpanı gelir.' }
    ],
    integrals: [
      { title: 'Doğrusallık ve kuvvet kuralı', body: 'Sabit çarpanı dışarı çıkar; toplamı ayrı ayrı integre et. Burada C integral sabitidir.', formula: '∫(af + bg) dθ = a∫f dθ + b∫g dθ\n∫θⁿ dθ = θⁿ⁺¹/(n+1) + C  (n ≠ −1)\n∫1/θ dθ = ln|θ| + C  (θ ≠ 0)', tip: 'Belirsiz integralde +C yaz. Belirli integralin sonucuna +C ekleme.' },
      { title: 'Temel trigonometrik integraller', body: 'Sabit k ≠ 0 için içteki katsayı integralde bölene geçer.', formula: '∫sin(kθ) dθ = −cos(kθ)/k + C\n∫cos(kθ) dθ = sin(kθ)/k + C\n∫sec²θ dθ = tan θ + C\n∫sin θ cos θ dθ = sin²θ/2 + C', tip: 'Sonucun türevini al: başlangıçtaki ifadeyi geri elde etmelisin.' },
      { title: 'Karelerin hazır integralleri', body: 'Bunlar kare indirgeme özdeşliklerinden çıkar. Ezberlemenin yanında nasıl elde edildiğini de bil.', formula: '∫cos²θ dθ = θ/2 + sin(2θ)/4 + C\n∫sin²θ dθ = θ/2 − sin(2θ)/4 + C', tip: 'Kontrol: iki sonucu toplarsan ∫1 dθ = θ + C elde edilir.' },
      { title: 'Belirli integral ve sık çıkan sonuçlar', body: 'Önce bir ilkel fonksiyon F bul; üst sınırdaki değerden alt sınırdakini çıkar.', formula: '∫[a,b] f(θ) dθ = F(b) − F(a)\n∫[0,π/2] sin²θ dθ = ∫[0,π/2] cos²θ dθ = π/4\n∫[0,π] sin²θ dθ = ∫[0,π] cos²θ dθ = π/2\n∫[0,2π] sin²θ dθ = ∫[0,2π] cos²θ dθ = π', tip: 'Sınırları ters çevirirsen integralin işareti değişir.' },
      { title: 'Değişken değiştirme', body: 'Bir iç fonksiyon ve onun türevinin çarpımını görürsen u dönüşümünü düşün. Belirli integralde ya sınırları u cinsinden değiştir ya da sonuçta eski değişkene geri dön.', formula: 'u = g(θ)  ⇒  du = g′(θ) dθ\n∫2 sin θ cos θ dθ: u = sin θ\n∫2u du = u² + C = sin²θ + C', tip: 'Yeni değişkenle eski değişkenin sınırlarını aynı integralde karıştırma.' },
      { title: 'Mutlak değerde aralığı böl', body: 'İşaret değişimi varsa tek bir işaret seçemezsin. Sıfır noktalarını bulup integrali parçalara ayır.', formula: '∫[0,2π] |cos(θ/2)| dθ\n= ∫[0,π] cos(θ/2) dθ − ∫[π,2π] cos(θ/2) dθ\n= 2 + 2 = 4', tip: 'Uzunluk negatif çıkamaz. Beklenmedik sıfır sonucu genellikle düşen mutlak değeri veya yanlış tarama aralığını düşündürür.' }
    ],
    multivariable: [
      {
        title: 'Vektörel çarpım, açı ve nokta–düzlem uzaklığı',
        body: 'İki 3B vektöre birden dik normal vektörü u × v ile kurarsın; büyüklüğü ‖u × v‖ paralelkenarın alanını verir. İki vektör arasındaki açı iç çarpımla, bir P(x₀, y₀, z₀) noktasının ax + by + cz + d = 0 düzlemine en kısa uzaklığı ise normal vektörün normuna bölünerek bulunur.',
        formulaLatex: [
          R`\mathbf u\times\mathbf v=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix},\qquad \cos\theta=\frac{\mathbf u\cdot\mathbf v}{\lVert\mathbf u\rVert\,\lVert\mathbf v\rVert}`,
          R`\lVert\mathbf u\times\mathbf v\rVert=\lVert\mathbf u\rVert\,\lVert\mathbf v\rVert\sin\theta,\qquad d(P,\Pi)=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}`
        ],
        tip: 'u × v = −(v × u) olduğundan sıra yönü ters çevirir. Düzlem denkleminde d sabitini eşitliğin sol tarafına (+d = 0) toplayıp mutlak değere yaz.'
      },
      {
        title: 'Uzay eğrisi r(t), teğet doğru ve yay uzunluğu',
        body: 'Konum vektörü r(t) = (x(t), y(t), z(t)) için hız vektörü r′(t) eğriye teğettir ve t = t₀ anındaki teğet doğrunun doğrultusunu verir. Birim teğet vektör T(t) yalnızca yön bilgisini taşır; [a, b] aralığındaki yay uzunluğu ise ‖r′(t)‖ hız büyüklüğünün belirli integralidir.',
        formulaLatex: [
          R`\mathbf L(s)=\mathbf r(t_0)+s\,\mathbf r'(t_0),\qquad \mathbf T(t)=\frac{\mathbf r'(t)}{\lVert\mathbf r'(t)\rVert}\quad(\mathbf r'(t)\ne\mathbf 0)`,
          R`L=\int_a^b\lVert\mathbf r'(t)\rVert\,dt=\int_a^b\sqrt{\bigl(x'(t)\bigr)^2+\bigl(y'(t)\bigr)^2+\bigl(z'(t)\bigr)^2}\,dt`
        ],
        tip: 'Teğet doğruyu yazarken nokta r(t₀) ile doğrultu r′(t₀)’ı karıştırma; doğru parametresi için s gibi ayrı bir harf kullan.'
      },
      {
        title: 'Kutupsal limit testi ve iki parametreli zincir kuralı',
        body: '(x, y) → (0, 0) limitinde farklı yollar farklı değerler verirse limit yoktur; varlığı göstermek için x = r cos θ, y = r sin θ yazıp θ’dan bağımsız bir g(r) → 0 üst sınırı aranır. İki ara değişkenli z = f(x(u, v), y(u, v)) bileşiminde ağaç diyagramındaki her yolun türevi toplanır.',
        formulaLatex: [
          R`0\le\lvert f(r\cos\theta,r\sin\theta)-L\rvert\le g(r)\xrightarrow[r\to0^+]{}0\;\Longrightarrow\;\lim_{(x,y)\to(0,0)}f(x,y)=L`,
          R`\frac{\partial z}{\partial u}=\frac{\partial f}{\partial x}\frac{\partial x}{\partial u}+\frac{\partial f}{\partial y}\frac{\partial y}{\partial u},\qquad \frac{\partial z}{\partial v}=\frac{\partial f}{\partial x}\frac{\partial x}{\partial v}+\frac{\partial f}{\partial y}\frac{\partial y}{\partial v}`
        ],
        tip: 'Sadece tek bir θ açısı için limitin L çıkması yetmez; g(r) üst sınırı tüm θ ∈ [0, 2π] açılarında tekdüze sağlanmalıdır.'
      },
      {
        title: 'İkinci türev testi (Hessian) ve 2B/3B Lagrange çarpanları',
        body: 'İç kritik noktada (fₓ = fᵧ = 0) Hessian determinantı D = fₓₓfᵧᵧ − (fₓᵧ)² yerel türü ayırır: D > 0 ve fₓₓ > 0 yerel minimum, D > 0 ve fₓₓ < 0 yerel maksimum, D < 0 eyer noktası, D = 0 ise test sonuç vermez. Kısıt altında ekstremum adayları ∇f = λ∇g sistemiyle bulunur; mesafe sorularında karekök yerine D²’yi optimize etmek cebri sadeleştirir.',
        formulaLatex: [
          R`D(a,b)=\det H_f(a,b)=f_{xx}f_{yy}-(f_{xy})^2\quad\bigl(\text{kritik noktada }\nabla f=\mathbf 0\bigr)`,
          R`\nabla f(x,y,z)=\lambda\nabla g(x,y,z),\qquad g(x,y,z)=c\quad(\nabla g\ne\mathbf 0)`
        ],
        tip: 'Lagrange denkleminde bir değişkene bölmeden önce o değişkenin 0 olduğu durumu ayrı incele; kapalı bölgede tüm aday değerlerini karşılaştır.'
      },
      {
        title: 'İki katlı integraller: Fubini, Tip I / Tip II ve sıra değişimi',
        body: 'Sürekli f(x, y) için dikdörtgende integral sırası serbestçe değişir (Fubini). Genel bölgelerde Tip I’de dikey kesitlerle önce y (alt eğriden üst eğriye), Tip II’de yatay kesitlerle önce x (sol eğriden sağ eğriye) integre edilir. İlk ilkel bulunamıyorsa bölgeyi çizip sırayı değiştirmek çözümü açar.',
        formulaLatex: [
          R`\text{Tip I: }\iint_D f(x,y)\,dA=\int_a^b\!\!\int_{g_1(x)}^{g_2(x)} f(x,y)\,dy\,dx`,
          R`\text{Tip II: }\iint_D f(x,y)\,dA=\int_c^d\!\!\int_{h_1(y)}^{h_2(y)} f(x,y)\,dx\,dy`
        ],
        tip: 'Dış sınırlar her zaman sabit sayıdır; iç sınırlar yalnızca dış değişkene bağlı olabilir. Sıra değiştirirken D bölgesini mutlaka çiz.'
      },
      {
        title: 'Kutupsal iki katlı integral (r dr dθ) ve çember sınırları',
        body: 'Bölge daire, halka, daire dilimi veya x² + y² içeriyorsa kutupsal koordinatlara (x = r cos θ, y = r sin θ) geçmek işlemi büyük ölçüde sadeleştirir. Alan elemanı dA = r dr dθ olarak alınır; eksen dışı çemberlerde a > 0 için r = 2a cos θ eğrisi [−π/2, π/2], r = 2a sin θ eğrisi ise [0, π] aralığında taranır.',
        formulaLatex: [
          R`\iint_D f(x,y)\,dA=\int_\alpha^\beta\!\!\int_{r_1(\theta)}^{r_2(\theta)} f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta`,
          R`x^2+y^2=2ax\iff r=2a\cos\theta\;\Bigl(\theta\in\bigl[-\tfrac\pi2,\tfrac\pi2\bigr]\Bigr),\qquad x^2+y^2=2ay\iff r=2a\sin\theta\;\bigl(\theta\in[0,\pi]\bigr)`
        ],
        tip: 'dA yerine sadece dr dθ yazmak en sık yapılan hatadır; Jakobiyen r çarpanını her zaman iç integrale ekle.'
      },
      {
        title: 'Genel koordinat dönüşümü ve 2B Jakobiyen |∂(x,y)/∂(u,v)|',
        body: 'Paralelkenar, elips veya eğik hiperbol sınırlarını (u, v) düzleminde dikdörtgene çevirmek için bire bir C¹ dönüşüm x = x(u, v), y = y(u, v) kurulur. Alan bozulma oranı Jakobiyen determinantının mutlak değeridir; dönüşüm u(x, y), v(x, y) olarak verilmişse ters Jakobiyen kuralı doğrudan hız kazandırır.',
        formulaLatex: [
          R`\iint_R f(x,y)\,dx\,dy=\iint_S f\bigl(x(u,v),y(u,v)\bigr)\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv`,
          R`\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}x_u&x_v\\y_u&y_v\end{vmatrix}=x_u y_v-x_v y_u=\left(\frac{\partial(u,v)}{\partial(x,y)}\right)^{-1}`
        ],
        tip: 'Jakobiyen negatif çıkabilir ama integralde mutlaka mutlak değer |J| kullanılır; x = au, y = bv elips dönüşümünde alan çarpanı |ab| olur.'
      },
      {
        title: 'Üç katlı integral ve silindirik koordinatlar (r dz dr dθ)',
        body: 'Üç boyutlu E cisminde hacim ∭_E 1 dV, kütle ∭_E δ dV olarak hesaplanır; dik koordinatta önce alt yüzeyden üst yüzeye z sınırları kesilir, sonra xy-düzlemindeki D gölgesi üzerinde iki katlı integral alınır. Silindir, paraboloid veya z ekseni etrafında dönel simetri varsa silindirik koordinatlar (x = r cos θ, y = r sin θ, z = z) seçilir.',
        formulaLatex: [
          R`\iiint_E f(x,y,z)\,dV=\iint_D\left[\int_{u_1(x,y)}^{u_2(x,y)} f(x,y,z)\,dz\right]dA,\qquad \bar z=\frac1M\iiint_E z\,\delta\,dV`,
          R`\iiint_E f(x,y,z)\,dV=\int_\alpha^\beta\!\!\int_{r_1(\theta)}^{r_2(\theta)}\!\!\int_{z_1(r,\theta)}^{z_2(r,\theta)} f(r\cos\theta,r\sin\theta,z)\,r\,dz\,dr\,d\theta`
        ],
        tip: 'Paraboloid z = x² + y² silindirikte z = r², üst koni z = √(x² + y²) ise z = r olur; dV = r dz dr dθ içindeki r çarpanını unutma.'
      },
      {
        title: 'Küresel koordinatlar (ρ² sin φ dρ dφ dθ, Thomas konvansiyonu)',
        body: 'Küre x² + y² + z² = R² veya orijin tepeli koni z = √(x² + y²) içeren cisimlerde küresel koordinatlar en kısa yolu verir. Thomas konvansiyonunda ρ orijine uzaklık (ρ ≥ 0), φ pozitif z ekseninden ölçülen kutup açısı (0 ≤ φ ≤ π), θ ise xy-düzlemindeki azimut açısıdır (0 ≤ θ ≤ 2π).',
        formulaLatex: [
          R`x=\rho\sin\phi\cos\theta,\quad y=\rho\sin\phi\sin\theta,\quad z=\rho\cos\phi,\quad x^2+y^2+z^2=\rho^2`,
          R`\iiint_E f\,dV=\int_{\theta_1}^{\theta_2}\!\!\int_{\phi_1}^{\phi_2}\!\!\int_{\rho_1}^{\rho_2} f(\rho\sin\phi\cos\theta,\rho\sin\phi\sin\theta,\rho\cos\phi)\,\rho^2\sin\phi\,d\rho\,d\phi\,d\theta`
        ],
        tip: 'Üst koni z = √(x² + y²) için φ = π/4, z = √3·√(x² + y²) için tan φ = 1/√3 olduğundan φ = π/6’dır; φ yalnızca [0, π] aralığındadır.'
      },
      {
        title: 'Eğrisel integraller (ds vs dr), konservatif alan ve Green Teoremi',
        body: 'Skaler eğrisel integralde yay uzunluğu elemanı ds = ‖r′(t)‖ dt kullanıldığından sonuç yönden bağımsızdır; vektörel iş integralinde dr = r′(t) dt kullanılır ve yön ters çevrilirse işaret değişir. Basit bağlantılı bölgede Qₓ = Pᵧ ise F = ∇f konservatiftir ve integral f(B) − f(A) olur; basit kapalı pozitif yönlü (saat yönü tersi) eğride dolaşım Green Teoremi ile iki katlı integrale döner.',
        formulaLatex: [
          R`\int_C f\,ds=\int_a^b f(\mathbf r(t))\lVert\mathbf r'(t)\rVert\,dt,\qquad \int_C \mathbf F\cdot d\mathbf r=\int_a^b \mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt`,
          R`\mathbf F=\nabla f\Rightarrow\int_C\mathbf F\cdot d\mathbf r=f(B)-f(A),\qquad \oint_C(P\,dx+Q\,dy)=\iint_R\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA`
        ],
        tip: 'Green Teoreminde C saat yönündeyse (CW) önüne eksi koy. P = −y/2, Q = x/2 seçimiyle kapalı bölge alanı A = (1/2)∮(x dy − y dx) olarak hesaplanır.'
      },
      {
        title: 'Çok değişkenli ln, üstel ve ters trigo kısmi türevleri ve teğet düzlem',
        body: 'Defter ve vize sorularında çok çıkan logaritmik z = ln(ax² + by² + c), ters trigonometrik arctan(y/x) ve üstel e^(xy) ifadelerinde diğer değişken sabit sayı gibi tutulur. Açık z = f(x, y) yüzeyinde normal vektör n = (fₓ, fᵧ, −1) iken kapalı F(x, y, z) = c yüzeyinde normal doğrudan ∇F vektörüdür.',
        formulaLatex: [
          R`z=\ln(ax^2+by^2+c)\ \Longrightarrow\ z_x=\frac{2ax}{ax^2+by^2+c},\qquad z_y=\frac{2by}{ax^2+by^2+c},\qquad \mathbf n=\bigl(z_x(P_0),\,z_y(P_0),\,-1\bigr)`,
          R`z=\arctan\!\left(\frac{y}{x}\right)\ \Longrightarrow\ \nabla z=\left(-\frac{y}{x^2+y^2},\,\frac{x}{x^2+y^2}\right),\qquad F(x,y,z)=0\ \Longrightarrow\ z_x=-\frac{F_x}{F_z},\ \ z_y=-\frac{F_y}{F_z}`
        ],
        tip: 'Kapalı denklemde ln(xyz) varsa türev almadan önce ln x + ln y + ln z diye aç; kesirli türev karmaşası tek satıra iner.'
      },
      {
        title: 'Kutupsal, küresel ve Green sorularında ln – trigo integral kısayolları',
        body: 'Kutupsal iki katlı integralde ln(x² + y²) = 2 ln r dönüşümü r Jakobiyeniyle çarpılıp ∫ r ln r dr kısmi integralini doğurur. Green Teoreminde ise P içinde yalnız x’li (sin(x²), e^(x²)), Q içinde yalnız y’li (ln(1 + y²)) korkutucu terimler kısmi türev farkı Qₓ − Pᵧ alınırken anında sıfırlanır.',
        formulaLatex: [
          R`\iint_R\ln(x^2+y^2)\,dA=\int_\alpha^\beta\!\!\int_a^b 2r\ln r\,dr\,d\theta,\qquad \int r\ln r\,dr=\frac{r^2}{2}\ln r-\frac{r^2}{4}+C`,
          R`P=g(x)-y^3,\ Q=x^3+h(y)\ \Longrightarrow\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=3(x^2+y^2)\quad\bigl(g(x)\text{ ve }h(y)\text{ türevde yok olur!}\bigr)`
        ],
        tip: 'Sıra değişimi gerektiren iki katlı integralleri e^(x²), e^(y³), sin(y²) ve 1/ln y integrantlarından tanı; bölgeyi çizip tarama okunu 90° çevir.'
      }
    ],
    examples: [
      {
        title: 'Kutupsal alan: kare indirgeme',
        question: 'r = 4 sin θ eğrisinin sınırladığı alanı bul.',
        steps: [
          '0 ≤ θ ≤ π aralığında r ≥ 0; çember bir kez taranır.',
          'A = ½∫[0,π]16 sin²θ dθ = 8∫[0,π]sin²θ dθ.',
          'sin²θ = (1 − cos 2θ)/2 yaz: A = 4[θ − sin(2θ)/2]₀^π.',
          'Sonuç 4π. Kontrol: x² + (y−2)² = 4 çemberinin yarıçapı 2, alanı 4π.'
        ],
        formulaLatex: [
          R`A=\frac12\int_0^\pi (4\sin\theta)^2\,d\theta=8\int_0^\pi\frac{1-\cos 2\theta}{2}\,d\theta=4\left[\theta-\frac{\sin 2\theta}{2}\right]_0^\pi=4\pi`
        ],
        answer: 'A = 4π birim²'
      },
      {
        title: 'Kutupsal uzunluk: yarım açı',
        question: 'r = 1 + cos θ kardiyoidinin 0 ≤ θ ≤ 2π aralığındaki toplam uzunluğunu bul.',
        steps: [
          'r′ = −sin θ. r² + (r′)² = (1+cos θ)² + sin²θ = 2 + 2 cos θ.',
          'Yarım açıyla √(2+2 cos θ) = 2|cos(θ/2)|.',
          'cos(θ/2), [0,π] aralığında pozitif; [π,2π] aralığında negatiftir. İntegrali π noktasında böl.',
          'L = 2∫[0,π]cos(θ/2) dθ − 2∫[π,2π]cos(θ/2) dθ = 4 + 4.'
        ],
        formulaLatex: [
          R`L=\int_0^{2\pi}\sqrt{(1+\cos\theta)^2+\sin^2\theta}\,d\theta=\int_0^{2\pi}2\left|\cos\frac\theta2\right|d\theta=2\int_0^\pi\cos\frac\theta2\,d\theta-2\int_\pi^{2\pi}\cos\frac\theta2\,d\theta=4+4=8`
        ],
        answer: 'L = 8 birim'
      },
      {
        title: 'Fubini sıra değişimi: e^(x²) integrali',
        question: '∫[0,1] ∫[y,1] e^(x²) dx dy iki katlı integralini sırayı değiştirerek hesapla.',
        steps: [
          'Verilen sınırlar 0 ≤ y ≤ 1 ve y ≤ x ≤ 1 eşitsizlikleriyle köşeleri (0, 0), (1, 0), (1, 1) olan üçgeni tanımlar.',
          'Aynı üçgeni Tip I olarak yeniden yaz: 0 ≤ x ≤ 1 için y, altta y = 0 ile üstte y = x doğruları arasında değişir.',
          'İç integrali y’ye göre al: ∫[0,x] e^(x²) dy = x·e^(x²); böylece e^(x²) için gereken x türev çarpanı ortaya çıkar.',
          'u = x² (du = 2x dx) değişken değiştirmesiyle ∫[0,1] x·e^(x²) dx = (1/2)∫[0,1] e^u du = (e − 1)/2 elde edilir.'
        ],
        formulaLatex: [
          R`\int_0^1\!\!\int_y^1 e^{x^2}\,dx\,dy=\int_0^1\!\!\int_0^x e^{x^2}\,dy\,dx=\int_0^1 x e^{x^2}\,dx=\left[\frac12 e^{x^2}\right]_0^1=\frac{e-1}{2}`
        ],
        answer: 'I = (e − 1)/2'
      },
      {
        title: 'Jakobiyen dönüşümü: paralelkenar bölgesi',
        question: 'x + y = 0, x + y = 2, x − y = 0 ve x − y = 4 doğrularıyla sınırlı R paralelkenarı üzerinde ∬_R (x² − y²) dA integralini hesapla.',
        steps: [
          'u = x + y ve v = x − y seçilirse R bölgesi S = [0, 2] × [0, 4] dikdörtgenine, integrant ise x² − y² = (x + y)(x − y) = uv çarpımına dönüşür.',
          'Ters dönüşüm x = (u + v)/2, y = (u − v)/2 olarak çözülür; Jakobiyen ∂(x, y)/∂(u, v) = (1/2)(−1/2) − (1/2)(1/2) = −1/2 bulunur.',
          'Alan çarpanı mutlak değerle |J| = |−1/2| = 1/2 alınır; integral S dikdörtgeninde u ve v çarpımına ayrılır.',
          'I = (1/2) · (∫[0,2] u du) · (∫[0,4] v dv) = (1/2) · 2 · 8 = 8 elde edilir.'
        ],
        formulaLatex: [
          R`x=\frac{u+v}{2},\quad y=\frac{u-v}{2}\;\Longrightarrow\;\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\left|\begin{vmatrix}\tfrac12&\tfrac12\\\tfrac12&-\tfrac12\end{vmatrix}\right|=\frac12`,
          R`\iint_R (x^2-y^2)\,dA=\int_0^4\!\!\int_0^2 uv\cdot\frac12\,du\,dv=\frac12\left[\frac{u^2}{2}\right]_0^2\left[\frac{v^2}{2}\right]_0^4=\frac12\cdot 2\cdot 8=8`
        ],
        answer: 'I = 8'
      },
      {
        title: 'Küresel koordinatla küre–koni kesimi hacmi',
        question: 'x² + y² + z² ≤ 4 küresinin içinde ve z = √((x² + y²)/3) üst konisinin üzerinde kalan E cisminin hacmini küresel koordinatlarla bul.',
        steps: [
          'Küre eşitsizliği x² + y² + z² ≤ 4, küresel koordinatta 0 ≤ ρ ≤ 2 aralığını verir.',
          'Koni yüzeyinde z = ρ cos φ ve √(x² + y²) = ρ sin φ yazılır: tan φ = √3 olduğundan koni açısı φ = π/3’tür; böylece 0 ≤ φ ≤ π/3 ve 0 ≤ θ ≤ 2π olur.',
          'Küresel hacim elemanı dV = ρ² sin φ dρ dφ dθ yerleştirilir; tüm sınırlar sabit olduğundan üç integral ayrı ayrı çarpılır.',
          'V = (∫[0,2π] dθ) · (∫[0,π/3] sin φ dφ) · (∫[0,2] ρ² dρ) = 2π · (1 − 1/2) · (8/3) = 8π/3 birim³ bulunur.'
        ],
        formulaLatex: [
          R`V=\int_0^{2\pi}\!\!\int_0^{\pi/3}\!\!\int_0^2 \rho^2\sin\phi\,d\rho\,d\phi\,d\theta=(2\pi)\bigl[-\cos\phi\bigr]_0^{\pi/3}\left[\frac{\rho^3}{3}\right]_0^2=2\pi\cdot\frac12\cdot\frac83=\frac{8\pi}{3}`
        ],
        answer: 'V = 8π/3 birim³'
      },
      {
        title: 'Green Teoremi: kapalı üçgen dolaşımı',
        question: 'Köşeleri (0, 0), (2, 0), (0, 2) olan üçgenin saat yönü tersi (pozitif yönlü) C sınırı boyunca ∮_C [(e^(x²) − y²) dx + (2xy + cos(y²)) dy] integralini hesapla.',
        steps: [
          'P(x, y) = e^(x²) − y² ve Q(x, y) = 2xy + cos(y²) tüm düzlemde C¹ olduğundan ve C pozitif yönlü basit kapalı eğri olduğundan Green Teoremi uygulanır.',
          'Kısmi türevleri hesapla: Qₓ = 2y ve Pᵧ = −2y; zorlu e^(x²) ve cos(y²) terimleri türevde sıfırlanır ve Qₓ − Pᵧ = 4y kalır.',
          'Üçgen R bölgesi Tip I olarak 0 ≤ x ≤ 2 ve 0 ≤ y ≤ 2 − x eşitsizlikleriyle yazılır.',
          '∬_R 4y dA = ∫[0,2] 2(2 − x)² dx; u = 2 − x dönüşümüyle 2∫[0,2] u² du = 2 · (8/3) = 16/3 bulunur.'
        ],
        formulaLatex: [
          R`\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=2y-(-2y)=4y`,
          R`\oint_C(P\,dx+Q\,dy)=\int_0^2\!\!\int_0^{2-x}4y\,dy\,dx=\int_0^2 2(2-x)^2\,dx=\left[-\frac{2(2-x)^3}{3}\right]_0^2=\frac{16}{3}`
        ],
        answer: 'I = 16/3'
      },
      {
        title: 'Logaritmik yüzeyde teğet düzlem, normal doğru ve yaklaşık değer',
        question: 'z = f(x, y) = ln(2x² + y²) yüzeyinin (x, y) = (1, 1) noktasındaki teğet düzlemini, normal doğrusunu ve f(1.03, 0.97) doğrusal yaklaşımını bul.',
        steps: [
          'Başlangıç yüksekliğini bul: z₀ = f(1, 1) = ln(2 + 1) = ln 3; yüzey üzerindeki değme noktası P₀(1, 1, ln 3).',
          'Kısmi türevleri al: fₓ = 4x / (2x² + y²) ve fᵧ = 2y / (2x² + y²); (1, 1) noktasında fₓ(1, 1) = 4/3 ve fᵧ(1, 1) = 2/3.',
          'Teğet düzlemi z = ln 3 + (4/3)(x − 1) + (2/3)(y − 1), normal doğruyu ise n = (4/3, 2/3, −1) doğrultusuyla r(t) = (1 + 4t/3, 1 + 2t/3, ln 3 − t) biçiminde yaz.',
          'dx = 0.03 ve dy = −0.03 için df = (4/3)(0.03) + (2/3)(−0.03) = 0.04 − 0.02 = 0.02 eklenerek f(1.03, 0.97) ≈ ln 3 + 0.02 elde edilir.'
        ],
        formulaLatex: [
          R`f_x(1,1)=\frac43,\quad f_y(1,1)=\frac23\;\Longrightarrow\;z=\ln 3+\frac43(x-1)+\frac23(y-1)`,
          R`\mathbf r_N(t)=\left(1+\frac43 t,\,1+\frac23 t,\,\ln 3-t\right),\qquad f(1{,}03,0{,}97)\approx\ln 3+0{,}02`
        ],
        answer: 'Teğet düzlem z = ln 3 + (4/3)(x−1) + (2/3)(y−1); f(1.03, 0.97) ≈ ln 3 + 0.02'
      },
      {
        title: 'Kutupsal halka diliminde ln(x² + y²) iki katlı integrali',
        question: 'Birinci bölgedeki 1 ≤ x² + y² ≤ e², x ≥ 0, y ≥ 0 çeyrek halkası R üzerinde ∬_R ln(x² + y²) dA integralini hesapla.',
        steps: [
          'Çeyrek halka kutupsal koordinatlarda 1 ≤ r ≤ e ve 0 ≤ θ ≤ π/2 sabit sınırlı kutusuna dönüşür.',
          'İntegrant ln(r²) = 2 ln r ve alan elemanı dA = r dr dθ yerleştirilir: I = (∫[0,π/2] dθ) · (∫[1,e] 2r ln r dr).',
          'u = ln r, dv = 2r dr kısmi integraliyle ∫ 2r ln r dr = r² ln r − r²/2 ilkel fonksiyonu bulunur.',
          '1’den e’ye sınırlar yazıldığında (e² − e²/2) − (0 − 1/2) = (e² + 1)/2 çıkar; π/2 ile çarpılınca π(e² + 1)/4 elde edilir.'
        ],
        formulaLatex: [
          R`\iint_R\ln(x^2+y^2)\,dA=\int_0^{\pi/2}d\theta\int_1^e 2r\ln r\,dr=\frac\pi2\left[r^2\ln r-\frac{r^2}{2}\right]_1^e=\frac{\pi(e^2+1)}{4}`
        ],
        answer: 'I = π(e² + 1)/4'
      }
    ]
  };
})();
