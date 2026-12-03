/* MAT2001 4–15. hafta kapsamlı Kritik Konu Özetleri, çok değişkenli türev / ln / trigonometri başvuru tabloları ve sınav kalıpları. */
(() => {
  'use strict';
  const R = String.raw;

  window.MAT3_CRITICAL_SUMMARY = [
    {
      id: 'partials',
      week: '4. Hafta · Kısmi Türev ve Zincir Kuralı',
      takeaway: 'Kısmi türev alırken diğer değişkenleri sabit sayı gibi dondur; parçalı fonksiyonlarda orijinde formül değil limit tanımını kullan, bileşkede ise ağaçtaki tüm bağımlılık kollarını topla.',
      overview: [
        'Çok değişkenli diferansiyel hesabın başlangıç noktası olan 4. hafta; kısmi türevleri, Clairaut karma türev simetrisini, parçalı fonksiyonlarda limit tanımıyla kısmi türev ve diferansiyellenebilirlik ayrımını, tek/çok parametreli zincir kurallarını ve kapalı fonksiyon türevlerini kapsar.',
        'Tek değişkenli analizden en kritik fark şudur: fₓ(a,b) ve fᵧ(a,b) kısmi türevlerinin sonlu olarak var olması fonksiyonun o noktada sürekli veya diferansiyellenebilir olduğunu GARANTİ ETMEZ! Süreklilik ve teğet düzlem garantisi veren asıl özellik diferansiyellenebilirliktir (C¹ koşulu: fₓ ve fᵧ’nin komşulukta sürekli olması bunun için yeterlidir).'
      ],
      points: [
        {
          title: 'Birinci mertebe kısmi türev: diğer değişkenleri dondurma',
          body: 'z = f(x, y) yüzeyinde fₓ(a, b) = ∂f/∂x, y = b düzlemiyle kesilen eğrinin x yönündeki teğet eğimidir; hesaplanırken y tam bir sabit sayı gibi tutulur ve tek değişkenli tüm çarpım, bölüm, zincir, ln ve trigo türev kuralları x’e uygulanır. Sayısal nokta sorulduğunda ASLA önce tüm değişkenleri sayıya çevirme; sembolik türevi aldıktan sonra (a, b) noktasını yerleştir.',
          formula: R`f_x(a,b)=\lim_{h\to 0}\frac{f(a+h,b)-f(a,b)}{h},\qquad f_y(a,b)=\lim_{k\to 0}\frac{f(a,b+k)-f(a,b)}{k}`,
          section: 0
        },
        {
          title: 'İkinci mertebe kısmi türevler ve Clairaut Teoremi (fₓᵧ = fᵧₓ)',
          body: 'İki değişkenli fonksiyonda dört adet ikinci mertebe kısmi türev vardır: fₓₓ, fₓᵧ = (fₓ)ᵧ, fᵧₓ = (fᵧ)ₓ ve fᵧᵧ. Clairaut Teoremi gereği fₓᵧ ve fᵧₓ karma türevleri (a, b) noktasını içeren açık bir disk üzerinde SÜREKLİ ise bu noktada birbirine eşittir; bu simetri zor türev yönü yerine kolay yönü seçmeni sağlar (ör. x cos(y³) + ln(1+x⁴) ifadesinde karışık türev tek adımda −3y² sin(y³) verir).',
          formula: R`f_{xx}=\frac{\partial^2 f}{\partial x^2},\quad f_{xy}=\frac{\partial^2 f}{\partial y\partial x}=\frac{\partial}{\partial y}(f_x);\qquad f_{xy},f_{yx}\text{ sürekli}\ \Longrightarrow\ f_{xy}(a,b)=f_{yx}(a,b)`,
          section: 1
        },
        {
          title: 'Tek parametreli zincir kuralı: z = f(x(t), y(t))',
          body: 'f(x, y) diferansiyellenebilir ve x = x(t), y = y(t) türevlenebilir olduğunda t parametresi z çıktısını hem x kanalı hem y kanalı üzerinden değiştirir. Toplam türev dz/dt (adi türev d ile yazılır!), her kanal boyunca kısmi türev ile iç türevin çarpımlarının toplamıdır.',
          formula: R`\frac{dz}{dt}=\frac{\partial f}{\partial x}\frac{dx}{dt}+\frac{\partial f}{\partial y}\frac{dy}{dt}=\nabla f\bigl(x(t),y(t)\bigr)\cdot\mathbf r'(t)`,
          section: 2
        },
        {
          title: 'Kapalı fonksiyon türevi: F(x, y) = 0 ve F(x, y, z) = 0',
          body: 'F(x, y, z) = 0 denklemi F_z ≠ 0 koşulu altında z = z(x, y) yüzeyini kapalı tanımladığında, denklemin iki yanına x’e göre (y sabit tutularak!) zincir kuralı uygulamak Fₓ + F_z zₓ = 0 verir. Formüldeki EKSİ işaretini ve paydadaki F_z ≠ 0 kontrolünü unutma; ln(xyz) gibi terimler varsa türevden önce ln x + ln y + ln z olarak açmak işlemi çok hızlandırır.',
          formula: R`F(x,y)=0\Rightarrow \frac{dy}{dx}=-\frac{F_x}{F_y}\ (F_y\ne0);\qquad F(x,y,z)=0\Rightarrow \frac{\partial z}{\partial x}=-\frac{F_x}{F_z},\ \ \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}\ (F_z\ne0)`,
          section: 3
        },
        {
          title: 'Parçalı fonksiyonda tanımdan kısmi türev ve diferansiyellenebilirlik',
          body: '(0, 0) noktasında parçalı tanımlı f(x, y) fonksiyonlarında orijindeki kısmi türevler ASLA genel kuralın türevi alınıp (0, 0) konularak bulunmaz; doğrudan eksen limitleri lim[h→0] [f(h,0)−f(0,0)]/h ve lim[k→0] [f(0,k)−f(0,0)]/k hesaplanır! Diferansiyellenebilirlik içinse doğrusal yaklaşım hatası E(h,k) = f(a+h, b+k) − f(a,b) − fₓh − fᵧk değerinin √(h²+k²) uzaklığına oranının sıfıra gitmesi gerekir.',
          formula: R`f\text{, }(0,0)\text{’da diferansiyellenebilir}\iff \lim_{(h,k)\to(0,0)}\frac{f(h,k)-f(0,0)-f_x(0,0)h-f_y(0,0)k}{\sqrt{h^2+k^2}}=0`,
          section: 4
        },
        {
          title: 'İki parametreli zincir kuralı, ağaç diyagramı ve ikinci türevler',
          body: 'w = f(x(u, v), y(u, v)) bileşiminde ∂w/∂u için ağaçta w’den u’ya giden tüm yolların çarpımları toplanır. ∂²w/∂v∂u gibi ikinci mertebe zincir türevlerinde DİKKAT: fₓ(x(u,v), y(u,v)) ifadesi hâlâ u ve v’ye x ve y üzerinden bağlı bir bileşke fonksiyondur; dolayısıyla ∂(fₓ)/∂v = fₓₓ x_v + fₓᵧ y_v açılımı çarpım kuralı içinde mutlaka uygulanmalıdır!',
          formula: R`\begin{gathered}\frac{\partial w}{\partial u}=f_x x_u+f_y y_u,\qquad \frac{\partial w}{\partial v}=f_x x_v+f_y y_v\\ \frac{\partial}{\partial v}\bigl(f_x(x,y)\bigr)=f_{xx}x_v+f_{xy}y_v,\qquad \frac{\partial}{\partial v}\bigl(f_y(x,y)\bigr)=f_{yx}x_v+f_{yy}y_v\end{gathered}`,
          section: 5
        }
      ],
      formulaSheet: [
        {
          badge: 'LN & TRİGO KISMİ TÜREV PAKETİ',
          title: 'Sorularda en sık çıkan logaritmik, üstel ve ters trigo kısmi türevleri',
          body: 'Hocanın defterinde, üniversite vize arşivlerinde ve konservatif alan testlerinde tekrar tekrar çıkan dört temel iki değişkenli yapının hazır kısmi türevleri:',
          formulas: [
            R`z=\ln(ax^2+by^2+c)\ \Longrightarrow\ z_x=\frac{2ax}{ax^2+by^2+c},\qquad z_y=\frac{2by}{ax^2+by^2+c}`,
            R`z=\arctan\!\left(\frac{y}{x}\right)\ \Longrightarrow\ z_x=-\frac{y}{x^2+y^2},\qquad z_y=\frac{x}{x^2+y^2}\qquad\bigl(x\,z_x+y\,z_y=0\bigr)`,
            R`z=e^{xy}\ \Longrightarrow\ z_x=ye^{xy},\quad z_y=xe^{xy},\quad z_{xy}=(1+xy)e^{xy};\qquad r=\sqrt{x^2+y^2}\ \Longrightarrow\ r_x=\frac{x}{r},\ r_y=\frac{y}{r}`
          ]
        },
        {
          badge: 'TEOREM ZİNCİRİ',
          title: 'Süreklilik, kısmi türev ve diferansiyellenebilirlik mantık şeması',
          body: 'Çoktan seçmeli kavramsal sorularda hangi özelliğin hangisini gerektirdiğini karıştırmamak için tek yönlü okları ezbere bil:',
          formulas: [
            R`f\in C^1\ (\text{kısmi türevler sürekli})\ \Longrightarrow\ f\text{ diferansiyellenebilir}\ \Longrightarrow\ \begin{cases}f\text{ sürekli}\\ \forall\mathbf u,\ D_{\mathbf u}f=\nabla f\cdot\mathbf u\text{ (ve }f_x,f_y\text{ var)}\end{cases}`,
            R`\text{DİKKAT: }\ (f_x,\ f_y\text{ var})\ \nRightarrow\ (f\text{ sürekli})\qquad\text{ve}\qquad (f\text{ sürekli} + f_x,f_y\text{ var})\ \nRightarrow\ (f\text{ diferansiyellenebilir})`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'Parçalı üstel/rasyonel fonksiyonda tanımdan kısmi türev ve diferansiyellenememe',
          when: '(x,y) ≠ (0,0) için f(x,y) = x²y/(x²+y²) (veya (e^(2x³+3y³)−1)/(x²+y²)), f(0,0) = 0 verildiğinde:',
          steps: [
            'fₓ(0,0) için y = 0 sabitle: lim[h→0] [f(h,0) − 0]/h. İlk örnekte f(h,0) = 0 ⇒ fₓ(0,0) = 0; üstel örnekte (e^(2h³) − 1)/h³ → 2!',
            'f(x,y) = x²y/(x²+y²) için fₓ(0,0) = fᵧ(0,0) = 0 olduğu hâlde y = x doğrusu boyunca d/dt f(t,t)|₀ = d/dt (t/2) = 1/2 çıkar.',
            'Diferansiyellenebilir olsaydı zincir kuralı fₓ(0,0)·1 + fᵧ(0,0)·1 = 0 vermeliydi; 1/2 ≠ 0 çelişkisi fonksiyonun orijinde diferansiyellenemediğini kanıtlar!'
          ],
          formula: R`f(x,y)=\frac{x^2y}{x^2+y^2}:\quad f_x(0,0)=f_y(0,0)=0,\quad \left.\frac{d}{dt}f(t,t)\right|_{t=0}=\frac12\ne 0\ \Longrightarrow\ \text{diferansiyellenemez}`
        },
        {
          title: 'ln(xyz) içeren kapalı yüzey türevi: zy − y + x = ln(xyz)',
          when: 'Kapalı denklem içinde çarpımlı logaritma varken (x₀, y₀, z₀) noktasında zₓ ve zᵧ sorulduğunda:',
          steps: [
            'Türev almadan önce sağ tarafı aç: zy − y + x − ln x − ln y − ln z = 0 = F(x, y, z).',
            'Kısmi türevleri yaz: Fₓ = 1 − 1/x, Fᵧ = z − 1 − 1/y, F_z = y − 1/z.',
            'zₓ = −Fₓ/F_z ve zᵧ = −Fᵧ/F_z formüllerinde verilen noktayı yerine koy.'
          ],
          formula: R`F(x,y,z)=zy-y+x-\ln x-\ln y-\ln z=0\ \Longrightarrow\ z_x=-\frac{1-1/x}{y-1/z},\qquad z_y=-\frac{z-1-1/y}{y-1/z}`
        }
      ],
      trap: 'Parçalı tanımlı fonksiyonda orijindeki kısmi türev için genel kesri türevleyip (0,0) yazma; 0/0 çıkar. Mutlaka tek değişkenli limit tanımını kullan.',
      traps: [
        'İkinci mertebe zincir kuralında (ör. g(s,t) = f(s−t, s+t) için g_ss + g_tt) f_u ifadesini s’ye göre tekrar türevlerken iç türev zincirini unutup sadece f_uu yazma; ∂(f_u)/∂s = f_uu u_s + f_uv v_s toplamı gelir!',
        'Kapalı türev formülü zₓ = −Fₓ / F_z içindeki baştaki EKSİ işaretini unutmak şıklarda her zaman hazır bekleyen tuzaktır.',
        'w = f(x − y, y − z, z − x) gibi döngüsel fark argümanlarında u = x−y, v = y−z, t = z−x seçildiğinde ∂w/∂x + ∂w/∂y + ∂w/∂z toplamı (f_u − f_t) + (f_v − f_u) + (f_t − f_v) = 0 olur.'
      ],
      studentNote: {
        title: 'Defter & UBC Notu: Kısmi türev var ama fonksiyon süreksiz olabilir!',
        body: 'Eksenler üzerinde sıfır olan bir fonksiyonun fₓ(0,0) ve fᵧ(0,0) kısmi türevleri sıfır çıkabilir; ancak y = x gibi çapraz bir yolda limit sıfırdan farklıysa fonksiyon orijinde sürekli bile değildir.',
        prompt: '(x,y) ≠ (0,0) için f(x,y) = xy/(x² + y²) ve f(0,0) = 0 fonksiyonunun fₓ(0,0), fᵧ(0,0) türevleri ve orijindeki sürekliliği nedir?',
        answer: 'f(h,0) = 0 ve f(0,k) = 0 olduğundan tanımdan fₓ(0,0) = 0 ve fᵧ(0,0) = 0’dır. Oysa y = x yolunda f(x,x) = 1/2 → 1/2 ≠ 0 çıktığından limit yoktur ve fonksiyon orijinde süreksizdir.',
        formula: R`f_x(0,0)=\lim_{h\to0}\frac{0-0}{h}=0,\quad f_y(0,0)=0,\qquad \lim_{x\to0}f(x,x)=\frac12\ne f(0,0)`,
        context: 'YTÜ MAT2001 defter & UBC §2.2 uyarlaması'
      }
    },

    {
      id: 'gradient',
      week: '5–6. Hafta · Gradyan ve Teğet Düzlem',
      takeaway: 'Yönlü türevde yön vektörünü mutlaka birimleştir; gradyanın seviye eğrisine/yüzeyine dik olduğunu ve açık yüzeyde normalin (fₓ, fᵧ, −1) olduğunu unutma.',
      overview: [
        '5 ve 6. haftalar kısmi türevleri geometrik bir vektörde birleştirir: ∇f gradyan vektörü bir yandan yönlü türevi ve en hızlı artış/azalış doğrultusunu yönetir, diğer yandan seviye eğrilerine ve seviye yüzeylerine dik olarak teğet düzlem ile normal doğru denklemlerini kurar.',
        'Hocanın paylaşılan defterinde (Soru 6: z = ln(x²+y²)) ve üniversite sınavlarında logaritmik, rasyonel ve kuadrik yüzeylerin teğet düzlemi, normal doğrusu, lineerleştirmesi ve iki yüzeyin kesişim eğrisinin teğet doğrultusu banko soru grubudur.'
      ],
      points: [
        {
          title: 'Gradyan vektörü ∇f ve en hızlı değişim özellikleri',
          body: 'Diferansiyellenebilir f fonksiyonunun kısmi türevlerinden oluşan ∇f(P) vektörü (∇f(P) ≠ 0 iken) P noktasından itibaren fonksiyonun EN HIZLI ARTTIĞI yönü gösterir ve bu yöndeki maksimum değişim hızı ‖∇f(P)‖ normudur. En hızlı azalış yönü −∇f(P)/‖∇f(P)‖ ve minimum değişim hızı −‖∇f(P)‖ olur.',
          formula: R`\nabla f(x,y)=\bigl(f_x,\,f_y\bigr),\quad \nabla f(x,y,z)=\bigl(f_x,\,f_y,\,f_z\bigr);\qquad \max_{\lVert\mathbf u\rVert=1}D_{\mathbf u}f(P)=\lVert\nabla f(P)\rVert,\quad \min_{\lVert\mathbf u\rVert=1}D_{\mathbf u}f(P)=-\lVert\nabla f(P)\rVert`,
          section: 0
        },
        {
          title: 'Yönlü türev: D_u f(P) = ∇f(P) · u (birim vektör şartı!)',
          body: 'P noktasından v vektörü (veya P’den Q’ya PQ = Q − P vektörü) yönündeki anlık değişim hızı hesaplanırken v vektörü bir BİRİM VEKTÖR değilse önce ‖v‖ uzunluğuna bölünerek u = v/‖v‖ birim yönü elde edilir. Diferansiyellenebilirlik altında yönlü türev D_u f(P) = ∇f(P) · u = ‖∇f(P)‖ cos θ iç çarpımıdır.',
          formula: R`\mathbf u=\frac{\mathbf v}{\lVert\mathbf v\rVert}\quad(\lVert\mathbf u\rVert=1),\qquad D_{\mathbf u}f(P)=\nabla f(P)\cdot\mathbf u=\lVert\nabla f(P)\rVert\cos\theta`,
          section: 1
        },
        {
          title: 'Açık z = f(x, y) yüzeyinde teğet düzlem ve lineerleştirme',
          body: 'z = f(x, y) yüzeyinin P₀(a, b, f(a,b)) noktasındaki teğet düzlemi hem f(a, b) başlangıç yüksekliğini hem fₓ(a, b), fᵧ(a, b) kısmi eğimlerini kullanır. Aynı sağ taraf L(x, y) fonksiyonu olarak yazıldığında (a, b) yakınındaki (a + Δx, b + Δy) noktalarında f değerini doğrusal olarak yaklaşıklar.',
          formula: R`\text{Teğet düzlem / Lineerleştirme: }\ z=L(x,y)=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)`,
          section: 2
        },
        {
          title: 'Toplam diferansiyel df, kapalı yüzey teğeti ve normal doğru',
          body: 'Küçük dx, dy, dz değişimleri için toplam diferansiyel df = fₓ dx + fᵧ dy (+ f_z dz) gerçek Δf değişiminin doğrusal kestirimidir. F(x, y, z) = c kapalı seviye yüzeyinde ∇F(P₀) ≠ 0 yüzeyin normal vektörüdür! Açık z = f(x, y) yüzeyi F(x, y, z) = f(x, y) − z = 0 olarak yazılırsa normal vektör n = (fₓ(a,b), fᵧ(a,b), −1) olur ve normal doğru P₀ + t n biçiminde kurulur.',
          formula: R`\begin{gathered}F(x,y,z)=c:\quad F_x(P_0)(x-x_0)+F_y(P_0)(y-y_0)+F_z(P_0)(z-z_0)=0,\qquad \mathbf r_N(t)=P_0+t\,\nabla F(P_0)\\ z=f(x,y):\quad \mathbf n=\bigl(f_x(a,b),\,f_y(a,b),\,-1\bigr),\qquad \mathbf r_N(t)=\bigl(a+tf_x,\,b+tf_y,\,f(a,b)-t\bigr)\end{gathered}`,
          section: 3
        },
        {
          title: 'Seviye eğrisi dikliği ve iki yüzeyin kesişim eğrisi teğeti',
          body: 'f(x, y) = k eşyükselti (seviye) eğrisinin teğet vektörü boyunca f sabit kaldığından ∇f(P) seviye eğrisine DİKTİR; dolayısıyla P noktasında fonksiyonun hiç değişmediği (D_u f = 0) birim yönler ±(−fᵧ, fₓ)/‖∇f‖ teğet yönleridir. Uzayda F(x,y,z) = c₁ ve G(x,y,z) = c₂ iki yüzeyin kesişim eğrisi her iki yüzeye de ait olduğundan eğrinin teğet doğrultusu her iki normale de dik olan ∇F(P) × ∇G(P) vektörel çarpımıdır!',
          formula: R`D_{\mathbf u}f(P)=0\iff \mathbf u\perp\nabla f(P);\qquad \text{Kesişim eğrisi teğet doğrultusu: }\ \mathbf v=\nabla F(P)\times\nabla G(P)`,
          section: 4
        }
      ],
      formulaSheet: [
        {
          badge: 'DEFTER SORU KALIBI (LN YÜZEYİ)',
          title: 'z = ln(ax² + by² + c) logaritmik yüzeyinde teğet düzlem ve normal doğru',
          body: 'Paydadaki ax² + by² + c ifadesi (x₀, y₀) noktasında z₀ = ln(K) yüksekliğinin içindeki aynı K sayısıdır! Bu sayede fₓ(x₀, y₀) ve fᵧ(x₀, y₀) kesirlerinin paydası doğrudan K olur.',
          formulas: [
            R`z=\ln(x^2+2y^2),\ (x_0,y_0)=(2,-1):\quad K=4+2=6,\ z_0=\ln 6,\quad z_x(2,-1)=\frac{4}{6}=\frac23,\ \ z_y(2,-1)=\frac{-4}{6}=-\frac23`,
            R`\text{Teğet düzlem: }z=\ln 6+\frac23(x-2)-\frac23(y+1),\qquad \text{Normal doğru: }\mathbf r(t)=\Bigl(2+\frac23 t,\,-1-\frac23 t,\,\ln 6-t\Bigr)`
          ]
        },
        {
          badge: 'YÖNLÜ TÜREVDEN GRADYAN BULMA',
          title: 'İki farklı yöndeki yönlü türev biliniyorsa ∇f = (A, B) vektörünü çözme',
          body: 'Soruda f(x, y) kuralı verilmeyip P noktasında iki bağımsız yöndeki yönlü türevler verildiyse ∇f(P) = (A, B) seç ve iki birim yönle iç çarpım denklemi kurup A ile B’yi çöz.',
          formulas: [
            R`\nabla f(P)=(A,B):\quad \begin{cases}D_{\mathbf u_1}f(P)=A u_{1x}+B u_{1y}=d_1\\ D_{\mathbf u_2}f(P)=A u_{2x}+B u_{2y}=d_2\end{cases}\ \Longrightarrow\ (A,B)\ \text{ve}\ \lVert\nabla f(P)\rVert=\sqrt{A^2+B^2}`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'İki yüzeyin kesişim eğrisine teğet doğru: Küre ∩ Paraboloid',
          when: 'x² + y² + z² = 6 küresi ile z = x² + y² paraboloidinin P(1, 1, 2) noktasındaki kesişim eğrisine teğet doğru sorulduğunda:',
          steps: [
            'Her iki yüzeyi kapalı formda yaz: F = x² + y² + z² − 6 = 0 ve G = x² + y² − z = 0.',
            'P(1, 1, 2) noktasında gradyanları bul: ∇F(P) = (2, 2, 4) ve ∇G(P) = (2, 2, −1).',
            'Doğrultu vektörü için vektörel çarpım al: ∇F × ∇G = (−10, 10, 0) ∥ (−1, 1, 0); doğru r(t) = (1 − t, 1 + t, 2).'
          ],
          formula: R`\nabla F(1,1,2)=(2,2,4),\ \ \nabla G(1,1,2)=(2,2,-1)\ \Longrightarrow\ \nabla F\times\nabla G=(-10,10,0)\parallel(-1,1,0)`
        },
        {
          title: 'Köklü veya logaritmik ifadede diferansiyelle yaklaşık hesap',
          when: 'f(x,y) = √(x² + y²) ile √(2,98² + 4,03²) veya f(1,03; 0,97) yaklaşık değeri istendiğinde:',
          steps: [
            'Tam değer veren yakın (a, b) merkezini seç: (3, 4) için f(3, 4) = 5, dx = −0,02 ve dy = +0,03.',
            'Merkezde kısmi türevleri bul: fₓ(3,4) = 3/5 = 0,6 ve fᵧ(3,4) = 4/5 = 0,8.',
            'df = fₓ dx + fᵧ dy = 0,6(−0,02) + 0,8(0,03) = +0,012 ekleyerek f ≈ 5,012 bul.'
          ],
          formula: R`f(3-0{,}02,\,4+0{,}03)\approx f(3,4)+f_x(3,4)(-0{,}02)+f_y(3,4)(0{,}03)=5+\frac35(-0{,}02)+\frac45(0{,}03)=5{,}012`
        }
      ],
      trap: 'Yönlü türevde v vektörünü birimleştirmeden ∇f · v almak sonucu ‖v‖ kat büyütür; z = f(x,y) normalinde z bileşeni +1 değil −1’dir.',
      traps: [
        '“P noktasından Q noktasına doğru yönlü türev” dendiğinde yön vektörü Q değil, v = PQ = Q − P fark vektörüdür ve ardından ‖v‖’ye bölünmelidir!',
        'Bir birim yönde yönlü türev |D_u f(P)| değeri hiçbir zaman ‖∇f(P)‖ normundan büyük çıkamaz; hesapladığın sayı ‖∇f‖’yi aşıyorsa birimleştirmeyi unutmuşsundur.',
        'Teğet düzlem denkleminde fₓ(x, y) ve fᵧ(x, y) sembolik türevlerini x ve y’li bırakma; mutlaka değme noktasında sayıya çevir, aksi hâlde düzlem değil eğri yüzey yazmış olursun!',
        'z = f(x, y) yüzeyinin normal vektörünü (fₓ, fᵧ, 0) veya (fₓ, fᵧ, +1) yazma; z − f(x, y) = 0 düzeninden normal (fₓ, fᵧ, −1) veya (−fₓ, −fᵧ, +1) olur.'
      ],
      studentNote: {
        title: 'Hoca Defteri Soru 6: Logaritmik yüzeyde z₀ yüksekliğini unutma',
        body: 'Soru yalnızca (x, y) = (1, −2) taban koordinatlarını verdiğinde normal doğru ve teğet düzlem için üçüncü koordinat olan z₀ = f(1, −2) değerini yüzeye koyarak senin bulman gerekir.',
        prompt: 'z = ln(x² + y²) yüzeyinin (x, y) = (1, −2) noktasına karşılık gelen teğet düzlemi ve normal doğrusu nedir?',
        answer: 'z₀ = ln(1 + 4) = ln 5. zₓ = 2x/(x²+y²) ⇒ zₓ(1,−2) = 2/5; zᵧ = 2y/(x²+y²) ⇒ zᵧ(1,−2) = −4/5. Teğet düzlem z = ln 5 + (2/5)(x−1) − (4/5)(y+2), normal doğru r(t) = (1 + (2/5)t, −2 − (4/5)t, ln 5 − t) olur.',
        formula: R`z-\ln 5=\frac25(x-1)-\frac45(y+2),\qquad \mathbf r(t)=\left(1+\frac25 t,\,-2-\frac45 t,\,\ln 5-t\right)`,
        context: 'YTÜ MAT2001 ders defteri · Soru 6'
      }
    },

    {
      id: 'extrema',
      week: '7. Hafta · Ekstremum ve Lagrange',
      takeaway: 'Serbest ekstremumda ∇f = 0 sistemini çarpanlara ayırarak çöz ve Hessian D işaretine bak; kapalı bölgede iç + sınır + köşe adaylarını yarıştır, kısıtta ise ∇f = λ∇g sistemine g = c denklemini ekle.',
      overview: [
        '1. vizenin zirve konusu olan 7. hafta üç farklı optimizasyon problemini çözer: (1) Açık bölgede yerel ekstremum ve eyer noktası sınıflandırması (Hessian testi), (2) Kapalı ve sınırlı kompakt bölgede mutlak maksimum–minimum (Weierstrass protokolü), (3) Eşitlik kısıtı g = c altında Lagrange çarpanları.',
        'Sınavlarda en çok puan kaybettiren yer doğrusal olmayan ∇f = 0 veya ∇f = λ∇g denklem sistemlerinde bir değişkeni her iki taraftan sadeleştirip x = 0 veya λ = 0 kök ailesini kaybetmektir!'
      ],
      points: [
        {
          title: 'İç kritik noktalar: fₓ(a, b) = 0 ve fᵧ(a, b) = 0 sistemi',
          body: 'Açık bölgede yerel maksimum veya minimum yalnızca ∇f = (0, 0) olan durağan noktalarda (veya kısmi türevlerden birinin var olmadığı tekil noktalarda) oluşabilir. Denklem sistemini çözerken bir denklemden bulduğun her dalı (ör. x = 0 VEYA y = 2x) ayrı bir alt durum olarak ikinci denkleme taşıyıp tüm sıralı (x, y) ikililerini eksiksiz listele.',
          formula: R`\nabla f(a,b)=\mathbf 0\ \Longleftrightarrow\ \begin{cases}f_x(a,b)=0\\ f_y(a,b)=0\end{cases}`,
          section: 0
        },
        {
          title: 'İkinci türev (Hessian) testi: D = fₓₓ fᵧᵧ − (fₓᵧ)²',
          body: 'C² sınıfından f fonksiyonunun her kritik (a, b) noktasında 2×2 Hessian determinantı D(a, b) = fₓₓfᵧᵧ − (fₓᵧ)² hesaplanır. D > 0 ise iki ana eğrilik aynı yönlüdür: fₓₓ > 0 çanak (yerel minimum), fₓₓ < 0 kubbe (yerel maksimum) verir. D < 0 ise bir yönde yukarı bir yönde aşağı bükülen EYER NOKTASI oluşur (yerel ekstremum değildir!). D = 0 ise test kararsızdır; doğrudan Δf = f(x,y) − f(a,b) işaretini incele.',
          formula: R`D=\begin{vmatrix}f_{xx}&f_{xy}\\f_{yx}&f_{yy}\end{vmatrix}=f_{xx}f_{yy}-(f_{xy})^2:\quad \begin{cases}D>0,\ f_{xx}>0&\Rightarrow\text{yerel minimum}\\ D>0,\ f_{xx}<0&\Rightarrow\text{yerel maksimum}\\ D<0&\Rightarrow\text{eyer noktası}\\ D=0&\Rightarrow\text{kararsız (doğrudan işaret testi)}\end{cases}`,
          section: 1
        },
        {
          title: 'Kapalı ve sınırlı bölgede mutlak maksimum ve minimum',
          body: 'Kapalı ve sınırlı (kompakt) K bölgesinde sürekli f fonksiyonu mutlak uçlarına mutlaka ulaşır ve Hessian testi yapmak ZORUNLU DEĞİLDİR! Üç aşamalı aday havuzu kurulur: (1) K’nın İÇİNDE kalan ∇f = 0 noktaları (dışarı düşenleri ele!), (2) Her bir sınır parçasında kısıt parametrizasyonuyla (veya Lagrange ile) bulunan tek değişkenli sınır kritik noktaları, (3) Sınırların kesiştiği KÖŞE noktaları. Hepsinde f(x, y) hesaplanıp en büyüğü ve en küçüğü seçilir.',
          formula: R`\text{Adaylar}=\bigl(\text{İç }\nabla f=\mathbf 0\bigr)\ \cup\ \bigl(\partial K\text{ sınır kritik noktaları}\bigr)\ \cup\ \bigl(\text{Köşeler}\bigr)`,
          section: 2
        },
        {
          title: '2B Lagrange çarpanları: g(x, y) = c kısıtı altında ekstremum',
          body: 'g(x, y) = c düzgün kısıt eğrisi (∇g ≠ 0) üzerinde f’nin uç noktasında f’nin seviye eğrisi kısıt eğrisine teğet olur; yani normal vektörleri paraleldir: ∇f = λ∇g. Bu vektör eşitliği g(x, y) = c kısıtıyla birlikte 3 bilinmeyenli (x, y, λ) 3 denklem üretir. Amaç λ’yı değil aday (x, y) noktalarını bulmaktır; kapalı kısıt eğrisinde (çember, elips) tüm adaylarda f değerlerini karşılaştırmak yeterlidir.',
          formula: R`\begin{cases}f_x(x,y)=\lambda\,g_x(x,y)\\ f_y(x,y)=\lambda\,g_y(x,y)\\ g(x,y)=c\end{cases}\qquad\bigl(\nabla g(x,y)\ne\mathbf 0\bigr)`,
          section: 3
        },
        {
          title: '3B / iki kısıtlı Lagrange ve D² uzaklık karesi kısayolu',
          body: 'Üç değişkende g(x,y,z) = c yüzey kısıtı ∇f = λ∇g (4 denklem), iki yüzeyin kesişim eğrisi g = c₁, h = c₂ kısıtı ise ∇f = λ∇g + μ∇h (∇g × ∇h ≠ 0, 5 denklem) sistemini verir. Bir P₀(x₀,y₀,z₀) noktasına en yakın veya en uzak noktayı ararken kareköklü d fonksiyonu yerine her zaman d² = (x−x₀)² + (y−y₀)² + (z−z₀)² KARESİNİ optimize et; d ≥ 0 üzerinde kare alma artan olduğundan aynı noktada ekstremum verir ve türevlerde karekök tamamen yok olur!',
          formula: R`\min/\max\ \sqrt{(x-x_0)^2+(y-y_0)^2+(z-z_0)^2}\ \Longleftrightarrow\ \min/\max\ F(x,y,z)=(x-x_0)^2+(y-y_0)^2+(z-z_0)^2`,
          section: 4
        }
      ],
      formulaSheet: [
        {
          badge: 'ÇEMBER & ELİPS TRİGO ALTERNATİFİ',
          title: 'x²/a² + y²/b² = 1 kısıtında trigonometrik tek değişken kısayolu',
          body: 'Klasik sınavda “Lagrange yöntemiyle çözünüz” denmemişse (veya Lagrange sonucunu 10 saniyede doğrulamak istiyorsan) elips/çember sınırını x = a cos t, y = b sin t ile parametrize edip tek değişkenli trigonometrik maksimum–minimuma çevir!',
          formulas: [
            R`\frac{x^2}{4}+y^2=1\text{ üzerinde }f(x,y)=xy:\quad x=2\cos t,\ y=\sin t\ \Longrightarrow\ f(t)=2\cos t\sin t=\sin(2t)\in[-1,1]`
          ]
        },
        {
          badge: 'D = 0 KARARSIZLIK ÇÖZÜMÜ',
          title: 'Hessian D(a, b) = 0 çıktığında doğrudan işaret ve yol testi',
          body: 'D = 0 olduğunda f(x, y) − f(a, b) farkını tam kare olarak yazmaya veya iki farklı yolda zıt işaret aramaya çalış: fark her yerde ≥ 0 ise yerel min, bazı noktalarda + bazı noktalarda − ise eyer noktasıdır.',
          formulas: [
            R`f(x,y)=(x^2-y^2)^2:\quad D(0,0)=0,\quad f(x,y)-f(0,0)=(x^2-y^2)^2\ge 0\ \Longrightarrow\ (0,0)\text{ zayıf yerel (ve mutlak) minimum}`,
            R`g(x,y)=x^3-y^3:\quad D(0,0)=0,\quad g(t,0)=t^3\ (\text{işaret değiştirir})\ \Longrightarrow\ (0,0)\text{ eyer noktası}`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'Kübik sistemde dört/iki kritik nokta ve tüm R² davranışı: f(x,y) = x³ + y³ − 3xy',
          when: 'Kritik noktaları sınıflandırma ve “tüm ℝ² üzerinde mutlak maksimum/minimum var mı?” sorulduğunda:',
          steps: [
            'fₓ = 3x² − 3y = 0 ⇒ y = x²; bunu fᵧ = 3y² − 3x = 0 içine yaz: x⁴ − x = x(x³ − 1) = 0 ⇒ (0, 0) ve (1, 1).',
            'fₓₓ = 6x, fᵧᵧ = 6y, fₓᵧ = −3 ⇒ D(x, y) = 36xy − 9: D(0, 0) = −9 < 0 (eyer), D(1, 1) = 27 > 0 ve fₓₓ(1, 1) = 6 > 0 (yerel min, f(1,1) = −1).',
            'Tüm ℝ² kompakt olmadığından y = 0 ekseninde lim[x→+∞] f(x,0) = +∞ ve lim[x→−∞] f(x,0) = −∞ yazarak mutlak max/min OLMADIĞINI kanıtla!'
          ],
          formula: R`D(0,0)=-9<0\ (\text{eyer}),\quad D(1,1)=27>0,\ f_{xx}(1,1)=6>0\ (\text{yerel min});\quad f(x,0)=x^3\to\pm\infty\Rightarrow\text{mutlak uç yok}`
        },
        {
          title: 'Lagrange denkleminde kök kaybetmeme: Elips üzerinde noktaya en uzak nokta',
          when: 'x² + y²/4 = 1 elipsi üzerinde P(−1, 0) noktasına en uzak noktalar sorulduğunda:',
          steps: [
            'F(x,y) = (x + 1)² + y² ve g(x,y) = x² + y²/4 = 1 için ∇F = λ∇g yaz: 2(x + 1) = 2λx ve 2y = (λ/2)y.',
            'İkinci denklemi y ile SADELEŞTİRME, çarpanlara ayır: y(2 − λ/2) = 0 ⇒ Durum 1: y = 0 (buradan x = ±1) VEYA Durum 2: λ = 4 (ilk denklemden 2x + 2 = 8x ⇒ x = 1/3, elipsten y = ±(4√2)/3).',
            'Adaylarda F değerlerini karşılaştır: F(−1,0) = 0 (min), F(1,0) = 4, F(1/3, ±4√2/3) = 16/9 + 32/9 = 16/3 (mutlak max, uzaklık 4/√3!).'
          ],
          formula: R`2y=\frac{\lambda}{2}y\ \Longleftrightarrow\ y\left(2-\frac{\lambda}{2}\right)=0\ \Longrightarrow\ y=0\ \text{veya}\ \lambda=4\quad\Bigl(\text{maksimum uzaklık }=\sqrt{\tfrac{16}{3}}=\frac{4}{\sqrt3}\Bigr)`
        }
      ],
      trap: 'Lagrange sisteminde 2y = λy gördüğünde y’leri sadeleştirip yalnız λ = 2 yazma; y = 0 kritik aday ailesini tamamen silmiş olursun!',
      traps: [
        'D > 0 bulur bulmaz yerel maksimum veya minimum deme; fₓₓ > 0 ise MİNİMUM (yukarı bükük), fₓₓ < 0 ise MAKSİMUMDUR (işaret tek değişkenli ikinci türev testiyle aynıdır!).',
        'D < 0 ise fₓₓ işaretine bakmaya bile gerek yoktur; nokta kesinlikle eyer noktasıdır.',
        'Kapalı bölge (ör. üçgen veya disk) sorusunda ∇f = 0 çözümünün verilen bölgenin İÇİNE düşüp düşmediğini kontrol et; bölge dışındaki kritik noktayı aday tablosuna alma ve köşe noktalarını asla unutma!'
      ],
      studentNote: {
        title: 'UBC & Vize Klasiği: Kapalı üçgende 3 aşamalı aday kontrolü',
        body: 'Köşeleri (0,0), (1,0), (0,2) olan üçgende sınır y = 0, x = 0 ve y = 2 − 2x olmak üzere üç ayrı doğru parçasından oluşur; içte kritik nokta çıkmasa bile uç değerler sınırda veya köşelerde yakalanır.',
        prompt: 'f(x,y) = xy + 2x + y fonksiyonunun köşeleri (0,0), (1,0), (0,2) olan kapalı üçgendeki mutlak maksimum ve minimumu kaçtır?',
        answer: '∇f = (y+2, x+1) = (0,0) ⇒ (−1, −2) üçgenin dışındadır! Köşeler: f(0,0) = 0, f(1,0) = 2, f(0,2) = 2. Hipotenüs y = 2 − 2x (0 ≤ x ≤ 1) üzerinde h(x) = −2x² + 2x + 2 ⇒ h′(x) = −4x + 2 = 0 ⇒ x = 1/2, y = 1 ve f(1/2, 1) = 5/2. Mutlak min = 0, mutlak max = 5/2.',
        formula: R`h(x)=f(x,2-2x)=-2x^2+2x+2,\quad h'\!\left(\frac12\right)=0\ \Longrightarrow\ \max=\frac52,\ \ \min=0`,
        context: 'UBC Calculus III · Örnek 2.9.24'
      }
    },

    {
      id: 'double-integrals',
      week: '9. Hafta · İki Katlı İntegral ve Sıra Değişimi',
      takeaway: 'Dış sınırlar daima sabit sayıdır; iç integralde e^(x²), e^(y³), sin(y²) veya 1/ln y kilitlendiğinde bölgeyi çizip tarama okunu 90° çevirerek integrasyon sırasını değiştir.',
      overview: [
        '2. vizenin ilk ana konusu olan 9. hafta; dikdörtgen ve eğrisel düzlem bölgeleri üzerinde iki katlı integrali (Tip I dikey kesit dy dx ve Tip II yatay kesit dx dy), Fubini sıra değişimini, alan–hacim–ortalama değer uygulamalarını ve 2B Jakobiyen determinantını kurar.',
        'Sınavda en yüksek puanlı standart soru, verilen sırada ilkel fonksiyonu bulunamayan yinelenen bir integrali (ör. ∫₀¹ ∫_(√y)¹ e^(x³) dx dy) düzlemde çizip sırayı tersine çevirerek tek satırda çözmektir.'
      ],
      points: [
        {
          title: 'Dikdörtgen bölgede Fubini Teoremi ve g(x)h(y) ayrılabilirliği',
          body: 'Sürekli f(x, y) için R = [a, b] × [c, d] sabit sınırlı dikdörtgende dy dx ve dx dy sıraları aynı sonucu verir. İntegrand g(x)·h(y) çarpımı biçimindeyse VE bölge sabit sınırlı dikdörtgense (üçgen veya daire DEĞİLSE!) iki katlı integral doğrudan iki tek katlı integralin çarpımına ayrılır.',
          formula: R`\iint_{[a,b]\times[c,d]}f(x,y)\,dA=\int_a^b\!\left[\int_c^d f(x,y)\,dy\right]dx=\int_c^d\!\left[\int_a^b f(x,y)\,dx\right]dy;\qquad \iint_{[a,b]\times[c,d]}g(x)h(y)\,dA=\left(\int_a^b g\,dx\right)\!\left(\int_c^d h\,dy\right)`,
          section: 0
        },
        {
          title: 'Genel düzlemsel bölgeler: Tip I (dikey) ve Tip II (yatay)',
          body: 'Tip I (dy dx) kurulumunda x sabit [a, b] aralığında tutulur; bölgeye aşağıdan yukarıya dikey bir ok çizildiğinde okun girdiği alt eğri y = g₁(x), çıktığı üst eğri y = g₂(x) olur. Tip II (dx dy) kurulumunda ise y sabit [c, d] aralığındayken soldan sağa yatay okun girdiği sol eğri x = h₁(y), çıktığı sağ eğri x = h₂(y) olur. Hangi yön bölgeyi parçalamadan tek eğri çiftiyle tarıyorsa o tipi seç!',
          formula: R`\text{Tip I: }\int_a^b\!\!\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy\,dx\quad(\text{alt}\to\text{üst}),\qquad \text{Tip II: }\int_c^d\!\!\int_{h_1(y)}^{h_2(y)}f(x,y)\,dx\,dy\quad(\text{sol}\to\text{sağ})`,
          section: 1
        },
        {
          title: 'İntegrasyon sırasını tersine çevirme algoritması (4 adım)',
          body: 'Sınırları ASLA doğrudan x ↔ y takas ederek çevirme! (1) Verilen sınırları eşitsizlik olarak yaz (ör. 0 ≤ y ≤ 1 ve √y ≤ x ≤ 1), (2) Sınır eğrilerini (x = √y ⇔ y = x², x = 1, y = 0) xy-düzleminde çizip doğru bölgeyi tara, (3) Şimdi diğer eksenden ok geçirerek yeni sabit dış sınırları ve yeni iç eğri sınırlarını oku, (4) Yeni iç integrali hesaplayıp ortaya çıkan türev çarpanıyla dış integrali çöz.',
          formula: R`\int_0^1\!\!\int_{\sqrt{y}}^1 e^{x^3}\,dx\,dy\ \xrightarrow{0\le x\le 1,\ 0\le y\le x^2}\ \int_0^1\!\!\int_0^{x^2}e^{x^3}\,dy\,dx=\int_0^1 x^2 e^{x^3}\,dx=\frac{e-1}{3}`,
          section: 2
        },
        {
          title: 'İki katlı integralle alan, iki yüzey arası hacim ve ortalama değer',
          body: 'f(x, y) = 1 seçildiğinde ∬_D 1 dA doğrudan D bölgesinin düzlemsel alanını A(D) verir. Altta z = z_alt(x, y) ve üstte z = z_üst(x, y) yüzeyleri arasında kalan katı cismin hacmi V = ∬_D [z_üst(x,y) − z_alt(x,y)] dA olup taban gölgesi D, iki yüzeyin z_üst = z_alt kesişim eğrisinin xy-düzlemindeki izdüşümüdür. Ortalama değer ise integralin A(D) alanına bölümüdür.',
          formula: R`A(D)=\iint_D 1\,dA,\qquad V=\iint_D\bigl(z_{\text{üst}}(x,y)-z_{\text{alt}}(x,y)\bigr)\,dA,\qquad f_{\text{ort}}=\frac{1}{A(D)}\iint_D f(x,y)\,dA`,
          section: 3
        },
        {
          title: 'Fonksiyonel determinant (2B Jakobiyen) kavramı',
          body: 'x = x(u, v), y = y(u, v) koordinat dönüşümünün yerel alan ölçekleme çarpanı 2×2 kısmi türev matrisinin determinantı olan ∂(x,y)/∂(u,v) Jakobiyenidir. Doğrusal dönüşümlerde Jakobiyen sabittir; kutupsal dönüşüm x = r cos θ, y = r sin θ için hesaplandığında r(cos²θ + sin²θ) = r çıkar ve dA = |J| du dv kuralının temelini oluşturur.',
          formula: R`J(u,v)=\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}\dfrac{\partial x}{\partial u}&\dfrac{\partial x}{\partial v}\\[6pt]\dfrac{\partial y}{\partial u}&\dfrac{\partial y}{\partial v}\end{vmatrix}=x_u y_v-x_v y_u,\qquad \left(\frac{\partial(x,y)}{\partial(u,v)}\right)\!\left(\frac{\partial(u,v)}{\partial(x,y)}\right)=1`,
          section: 4
        }
      ],
      formulaSheet: [
        {
          badge: 'SIRA DEĞİŞİMİ TETİKLEYİCİLERİ',
          title: 'Sorularda sıra değiştirmeyi zorunlu kılan 6 klasik ln–üstel–trigo integrantı',
          body: 'İç integralde aşağıdaki altı ifadeden birini gördüğünde temel fonksiyonlarla ilkel aramayı hemen bırak; sıra değiştiğinde ilk adım bu ifadeyi sabit sayıp yanına tam aradığın u′ çarpanını getirir!',
          formulas: [
            R`\int e^{\pm x^2}\,dx,\quad \int e^{\pm x^3}\,dx,\quad \int\sin(x^2)\,dx,\quad \int\cos(x^2)\,dx,\quad \int\frac{1}{\ln y}\,dy,\quad \int\sqrt{x^3+1}\,dx`,
            R`\text{Örnek: }\int_0^1\!\!\int_x^1\frac{1}{\ln y}\,dy\,dx\ (\text{veya }e^{x/y}\,dy\,dx)\ \xrightarrow{\text{sıra değişimi}}\ \int_0^1\!\!\int_0^y e^{x/y}\,dx\,dy=\int_0^1 y(e-1)\,dy=\frac{e-1}{2}`
          ]
        },
        {
          badge: 'BİRİNCİ OKTANT HACİM PRATİĞİ',
          title: 'ax + by + cz = d düzleminin birinci sekizlide sınırladığı dörtyüzlü',
          body: 'a, b, c, d > 0 için düzlemin eksen kesim noktaları A = d/a, B = d/b, C = d/c’dir. Taban gölgesi D, xy-düzleminde z = 0 yazılarak ax + by ≤ d üçgeni olarak bulunur; hızlı hacim kontrolü V = (1/6)·A·B·C’dir!',
          formulas: [
            R`z=\frac{d-ax-by}{c}\ge 0,\quad D=\left\{(x,y):\ 0\le x\le\frac{d}{a},\ 0\le y\le\frac{d-ax}{b}\right\},\qquad V_{\text{kontrol}}=\frac{1}{6}\cdot\frac{d}{a}\cdot\frac{d}{b}\cdot\frac{d}{c}`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'Üçgen bölgede trigonometrik/üstel sıra değişimi: ∫₀³ ∫_(x/3)¹ e^(y²) dy dx',
          when: 'İç integral y’ye göre e^(y²) veya sin(y²) yüzünden kilitlendiğinde:',
          steps: [
            'Eşitsizlikleri çıkar: 0 ≤ x ≤ 3 ve x/3 ≤ y ≤ 1. Sınır doğruları y = x/3 (⇔ x = 3y), y = 1 ve x = 0.',
            'Üçgende yatay ok (dx dy) solda x = 0’dan girip sağda x = 3y’den çıkar; y ise 0’dan 1’e değişir.',
            'Yeni integral ∫₀¹ ∫₀^(3y) e^(y²) dx dy = ∫₀¹ 3y e^(y²) dy; u = y² (du = 2y dy) ile sonuç (3/2)(e − 1).'
          ],
          formula: R`\int_0^3\!\!\int_{x/3}^1 e^{y^2}\,dy\,dx=\int_0^1\!\!\int_0^{3y}e^{y^2}\,dx\,dy=\int_0^1 3ye^{y^2}\,dy=\frac32(e-1)`
        },
        {
          title: 'Parabol–doğru bölgesinde iki yüzey arası hacim',
          when: 'Tabanı x = y² ve x = y + 2 ile sınırlı, z = x ile z = 6 − y düzlemleri arasındaki hacim sorulduğunda:',
          steps: [
            'Kesişim y² = y + 2 ⇒ (y − 2)(y + 1) = 0 ⇒ y = −1 ve y = 2. Yatay tarama (Tip II) tek parça verir: y² ≤ x ≤ y + 2!',
            'Bu bölgede x ≤ y + 2 ≤ 4 ve 6 − y ≥ 4 olduğundan üst yüzey z_üst = 6 − y, alt yüzey z_alt = x’tir.',
            'V = ∫₋₁² ∫_(y²)^(y+2) (6 − y − x) dx dy kurulup içten dışa polinom integraliyle hesaplanır.'
          ],
          formula: R`V=\int_{-1}^2\!\!\int_{y^2}^{y+2}(6-y-x)\,dx\,dy`
        }
      ],
      trap: 'Dış integralin sınırlarında asla değişken bırakamazsın; sonuç x veya y içeriyorsa iç ve dış sınırları ters kurmuşsundur.',
      traps: [
        'Sıra değiştirirken ∫₀¹ ∫_(x²)¹ f dy dx integralini ezbere ∫_(x²)¹ ∫₀¹ f dx dy diye yazmak sıfır puanlık hatadır; x² ≤ y ≤ 1 çizildiğinde doğru karşılığı ∫₀¹ ∫₀^(√y) f dx dy olur!',
        'g(x)·h(y) çarpım kısayolunu üçgen (0 ≤ y ≤ x) gibi sınırları değişkene bağlı bölgelerde uygulama; iç integral sınırı dış değişkene yeni bir çarpan ekler.',
        'İki parabol veya doğru–parabol sıra değişiminde tek parça olan Tip I bölgesi Tip II’ye çevrilirken iki ayrı alt bölge toplamına (D₁ ∪ D₂) bölünebilir; köşe noktalarını çizmeden karar verme.'
      ],
      studentNote: {
        title: 'Sıra değişiminde ne zaman iki integrale bölünür?',
        body: 'Eğer yatay ok alt kısımda parabolün sol ve sağ kolları arasında kalırken üst kısımda doğru ile parabol arasında kalıyorsa, kırılma yüksekliğinden yatay bir çizgi çekip bölgeyi ikiye ayır.',
        prompt: '∫₋₁³ ∫_(x²)^(2x+3) f(x,y) dy dx integrali dx dy sırasına çevrilirse neden iki parça gerekir?',
        answer: 'y = x² ve y = 2x + 3 eğrileri (−1, 1) ve (3, 9) noktalarında kesişir, tepe (0, 0)’dır. 0 ≤ y ≤ 1 bandında yatay ok −√y’den +√y’ye giderken, 1 ≤ y ≤ 9 bandında soldan (y−3)/2 doğrusundan sağda +√y koluna gider!',
        formula: R`\int_{-1}^3\!\!\int_{x^2}^{2x+3}f\,dy\,dx=\int_0^1\!\!\int_{-\sqrt{y}}^{\sqrt{y}}f\,dx\,dy+\int_1^9\!\!\int_{(y-3)/2}^{\sqrt{y}}f\,dx\,dy`,
        context: 'UBC Calculus III · §3.1, Soru 8*'
      }
    },

    {
      id: 'polar-jacobian',
      week: '10–11. Hafta · Kutupsal İki Katlı ve Jakobiyen',
      takeaway: 'Daire/halka/x²+y² gördüğünde dA = r dr dθ yaz (r çarpanını unutma!); paralelkenar ve eğrisel bölgelerde ise sınır denklemlerini u, v seçip |∂(x,y)/∂(u,v)| mutlak değerini ekle.',
      overview: [
        '10 ve 11. haftalar Kartezyen koordinatta karekökler veya parçalı sınırlar yüzünden tıkanan iki katlı integralleri koordinat dönüşümüyle dikdörtgene taşır: kutupsal dönüşüm dairesel bölgeleri ve radyal f(x²+y²) integrantlarını çözerken, genel (u, v) dönüşümü paralelkenar, elips ve hiperbol şeritlerini [a, b] × [c, d] kutusuna çevirir.',
        'Her iki konunun ortak kalbi alan bozulma çarpanı olan |J| Jakobiyen mutlak değeridir: kutupsalda bu çarpan r, eliptik x = au, y = bv dönüşümünde |ab|, doğrusal dönüşümde ise sabit bir kesirdir.'
      ],
      points: [
        {
          title: 'Kutupsal koordinatlarda alan elemanı: dA = r dr dθ',
          body: 'x = r cos θ, y = r sin θ dönüşümünde x² + y² = r² ve y/x = tan θ olur; sonsuz küçük kutupsal dilimin alanı dr·dθ DEĞİL, dA = r dr dθ’dır! Merkezli halka veya dilim R = {(r,θ) : α ≤ θ ≤ β, a ≤ r ≤ b} kutupsal düzlemde sabit sınırlı bir dikdörtgen olduğundan g(r)·h(θ) çarpımları iki ayrı tek katlı integrale bölünebilir.',
          formula: R`x=r\cos\theta,\quad y=r\sin\theta,\quad x^2+y^2=r^2,\quad dA=r\,dr\,d\theta;\qquad \iint_D f(x,y)\,dA=\int_\alpha^\beta\!\!\int_{r_1(\theta)}^{r_2(\theta)}f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta`,
          section: 0
        },
        {
          title: 'Eksen dışı (kayık) çemberler ve açı tarama aralıkları',
          body: 'Merkezi eksen üzerinde olup orijinden geçen çemberler kutupsalda r = 2a cos θ veya r = 2a sin θ biçimini alır ve TAM ÇEMBER 2π’de değil π genişlikli aralıkta taranır! a > 0 için (x − a)² + y² ≤ a² ⇔ x² + y² ≤ 2ax diski sağ yarı düzlemde kaldığından θ ∈ [−π/2, π/2] (I. bölgedeyse [0, π/2]); x² + (y − a)² ≤ a² ⇔ x² + y² ≤ 2ay diski ise üst yarı düzlemde kaldığından θ ∈ [0, π] aralığında taranır.',
          formula: R`x^2+y^2\le 2ax\iff 0\le r\le 2a\cos\theta,\ \theta\in\left[-\frac{\pi}{2},\frac{\pi}{2}\right];\qquad x^2+y^2\le 2ay\iff 0\le r\le 2a\sin\theta,\ \theta\in[0,\pi]`,
          section: 1
        },
        {
          title: 'Dönel hacimler (paraboloid/koni) ve Gauss olasılık integrali',
          body: 'z = c − k(x² + y²) paraboloidi, z = √(x² + y²) konisi veya x² + y² + z² = R² küresi içeren hacim integralleri kutupsalda z = c − kr², z = r ve z = √(R² − r²) ifadelerine sadeleşir. İstatistik için temel olan ∫₋∞^∞ e^(−x²) dx = √π Gauss integrali de karesi ∬_(ℝ²) e^(−(x²+y²)) dA = ∫₀^(2π) ∫₀^∞ e^(−r²) r dr dθ = π alınarak kanıtlanır.',
          formula: R`\iint_{\mathbb R^2}e^{-(x^2+y^2)}\,dA=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2}r\,dr\,d\theta=\pi\ \Longrightarrow\ \int_{-\infty}^\infty e^{-x^2}\,dx=\sqrt{\pi}`,
          section: 2
        },
        {
          title: 'Genel (u, v) değişken dönüşümü ve |J| mutlak değeri',
          body: 'S bölgesini R bölgesine bire bir örten C¹ dönüşüm x = x(u, v), y = y(u, v) altında iki katlı integral uv-düzlemine taşınırken integranta Jakobiyen determinantının MUTLAK DEĞERİ |∂(x,y)/∂(u,v)| çarpılır. Determinant u ve v’nin yazılış sırasına göre negatif çıkabilir; ancak alan ölçekleme oranı her zaman pozitiftir, mutlak değer konulmazsa pozitif bir alan negatif çıkabilir!',
          formula: R`\iint_R f(x,y)\,dx\,dy=\iint_S f\bigl(x(u,v),y(u,v)\bigr)\,\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\,du\,dv,\qquad |J|=\bigl|x_u y_v-x_v y_u\bigr|>0`,
          section: 3
        },
        {
          title: 'Doğrusal paralelkenar, eliptik ve hiperbolik ters Jakobiyen dönüşümleri',
          body: 'ax + by = c₁, c₂ ve dx + ey = k₁, k₂ paralelkenarlarında doğrudan u = ax + by, v = dx + ey seç! x ve y’yi u, v cinsinden çözmek yerine ters Jakobiyen ∂(u,v)/∂(x,y) = ae − bd hesaplayıp |∂(x,y)/∂(u,v)| = 1/|ae − bd| yazmak süreyi yarıya indirir. Elips x²/a² + y²/b² ≤ 1 bölgesinde x = au, y = bv (veya doğrudan x = ar cos θ, y = br sin θ, dA = abr dr dθ) elipsi birim diske dönüştürür.',
          formula: R`\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac{1}{\left|\dfrac{\partial(u,v)}{\partial(x,y)}\right|};\qquad x=ar\cos\theta,\ y=br\sin\theta\ \Longrightarrow\ \frac{x^2}{a^2}+\frac{y^2}{b^2}=r^2,\quad dA=ab\,r\,dr\,d\theta`,
          section: 4
        }
      ],
      formulaSheet: [
        {
          badge: 'KUTUPSAL LN & TRİGO HAZIR İNTEGRALLERİ',
          title: 'Sorularda çıkan ln(x²+y²), arctan(y/x) ve kareli açı integralleri',
          body: 'Kutupsal halka sorularında ln(x² + y²) = 2 ln r dönüşümü r Jakobiyeniyle çarpılınca ∫ r ln r dr kısmi integralini üretir; bu ilkel fonksiyonu ve açı integrallerini hazır bilmek büyük hız kazandırır.',
          formulas: [
            R`\iint_R\ln(x^2+y^2)\,dA=\int_\alpha^\beta\!\!\int_a^b (2\ln r)\,r\,dr\,d\theta,\qquad \int r\ln r\,dr=\frac{r^2}{2}\ln r-\frac{r^2}{4}+C`,
            R`\arctan\!\left(\frac{y}{x}\right)=\theta\ (\text{I. bölge}),\qquad \int_0^{2\pi}\cos^2\theta\,d\theta=\int_0^{2\pi}\sin^2\theta\,d\theta=\pi,\qquad \int_0^{2\pi}\sin\theta\cos\theta\,d\theta=0`
          ]
        },
        {
          badge: 'EĞRİSEL BÖLGE SEÇİMİ',
          title: 'Hiperbol–parabol ağında u ve v seçimi: xy = c ve y/x² = k',
          body: 'Bölge dört eğri ailesi g₁(x,y) = a, g₁(x,y) = b ve g₂(x,y) = c, g₂(x,y) = d arasında sıkışmışsa hiç düşünmeden u = g₁(x,y), v = g₂(x,y) tanımla ve ters Jakobiyen ∂(u,v)/∂(x,y) al!',
          formulas: [
            R`u=\frac{x^2}{y},\ v=xy\ \Longrightarrow\ \frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}2x/y&-x^2/y^2\\y&x\end{vmatrix}=\frac{2x^2}{y}+\frac{x^2}{y}=3u\ \Longrightarrow\ \left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac{1}{3u}`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'Üst yarı halkada logaritmik integral: ∬_R ln(x² + y²) dA (1 ≤ x²+y² ≤ e², y ≥ 0)',
          when: 'Halka dilimi üzerinde ln(x² + y²) veya 1/(x² + y²) integrali sorulduğunda:',
          steps: [
            'Bölgeyi kutupsala çevir: 1 ≤ r² ≤ e² ⇒ 1 ≤ r ≤ e ve y ≥ 0 ⇒ 0 ≤ θ ≤ π.',
            'ln(r²) = 2 ln r ve dA = r dr dθ yerleştir: I = (∫₀^π dθ) · ∫₁^e 2r ln r dr.',
            'Kısmi integralle [r² ln r − r²/2]₁^e = (e²·1 − e²/2) − (0 − 1/2) = (e² + 1)/2; π ile çarp: π(e² + 1)/2.'
          ],
          formula: R`I=\int_0^\pi d\theta\int_1^e 2r\ln r\,dr=\pi\left[r^2\ln r-\frac{r^2}{2}\right]_1^e=\frac{\pi(e^2+1)}{2}`
        },
        {
          title: 'Elips üzerinde köklü hacim: ∬_R √(1 − x²/4 − y²/9) dA',
          when: 'x²/a² + y²/b² ≤ 1 elipsi üzerinde elipsoid/konik integral sorulduğunda:',
          steps: [
            'Eliptik kutupsal dönüşüm kur: x = 2r cos θ, y = 3r sin θ (0 ≤ r ≤ 1, 0 ≤ θ ≤ 2π).',
            'Alan elemanı dA = (2·3) r dr dθ = 6r dr dθ ve kök içi √(1 − r²) olur.',
            'I = (∫₀^(2π) dθ) · ∫₀¹ 6r√(1 − r²) dr = 2π · [−2(1 − r²)^(3/2)]₀¹ = 4π.'
          ],
          formula: R`x=2r\cos\theta,\ y=3r\sin\theta\ (dA=6r\,dr\,d\theta)\ \Longrightarrow\ I=\int_0^{2\pi}\!\!\int_0^1 6r\sqrt{1-r^2}\,dr\,d\theta=2\pi\cdot 2=4\pi`
        }
      ],
      trap: 'Kutupsal dA = r dr dθ içindeki r çarpanını veya genel dönüşümde Jakobiyenin mutlak değerini unutmak en yaygın sınav hatasıdır.',
      traps: [
        'x² + y² ≤ 4x kayık çemberinde θ aralığını ezbere [0, 2π] alma; cos θ negatifken r = 4 cos θ < 0 karşı bölgeyi ikinci kez tarar! Doğru tam çember aralığı [−π/2, π/2]’dir.',
        'Ters Jakobiyen J* = ∂(u,v)/∂(x,y) = 3 bulduğunda integrale 3 yazma; integrale giren çarpan tersi olan |J| = 1/3’tür!',
        '0 ≤ y ≤ x ve 1 ≤ x² + y² ≤ 4 kama bölgesinde y = 0 doğrusu θ = 0, y = x doğrusu θ = π/4 verir; açı sınırlarını daima doğruların eğiminden (tan θ = m) oku.'
      ],
      studentNote: {
        title: 'Bilkent Vize Notu: Halka diliminde arctan(y/x) görünce sevin!',
        body: 'Kartezyende hiç alınamayacak gibi duran arctan(y/x) integrantı I. bölgede doğrudan kutupsal açı θ’ya eşittir ve halka dilimi sabit sınırlı kutuya dönüşür.',
        prompt: 'R = {(x,y) : 1 ≤ x² + y² ≤ 4, 0 ≤ y ≤ x} üzerinde ∬_R arctan(y/x) dA kaçtır?',
        answer: '1 ≤ r ≤ 2 ve 0 ≤ θ ≤ π/4; arctan(y/x) = θ ve dA = r dr dθ yazılır. I = (∫₀^(π/4) θ dθ) · (∫₁² r dr) = [(π/4)²/2] · [(4 − 1)/2] = (π²/32) · (3/2) = 3π²/64.',
        formula: R`\iint_R\arctan\!\left(\frac{y}{x}\right)dA=\left(\int_0^{\pi/4}\theta\,d\theta\right)\!\left(\int_1^2 r\,dr\right)=\frac{\pi^2}{32}\cdot\frac32=\frac{3\pi^2}{64}`,
        context: 'Bilkent MATH116 · 2. Vize Arşivi'
      }
    },

    {
      id: 'triple-integrals',
      week: '12–13. Hafta · Üç Katlı, Silindirik ve Küresel',
      takeaway: 'Önce cismin simetrisine göre koordinat seç: düzlemler ve prizmalarda dik (dz dA), silindir ve paraboloidde silindirik (r dz dr dθ), küre ve orijin tepeli konide küresel (ρ² sin φ dρ dφ dθ).',
      overview: [
        '12 ve 13. haftalar hacim, kütle ve ağırlık merkezi hesaplarını üç boyutlu E katı cisimlerine taşır. Üç katlı integral sorularının %80’i integrali çözmekten değil; doğru koordinat sistemini seçip üç sınır çiftini doğru sırayla kurmaktan ibarettir.',
        'YTÜ ve Thomas Calculus konvansiyonunda küresel açılara çok dikkat et: φ pozitif z ekseninden aşağıya inen kutup açısıdır (yalnızca [0, π] aralığında değişir!), θ ise xy-düzlemindeki standart kutupsal açıdır ([0, 2π]).'
      ],
      points: [
        {
          title: 'Dik koordinatlarda üç katlı integral: kesit + gölge izdüşümü',
          body: 'En yaygın kurulumda (dz dy dx) E cisminin içinden aşağıdan yukarıya z eksenine paralel bir ok geçirilir: okun girdiği alt yüzey z = u₁(x, y), çıktığı üst yüzey z = u₂(x, y) iç integral sınırlarıdır. Ardından cismin xy-düzlemine düşen D gölgesi (genellikle u₁ = u₂ kesişiminden veya z = 0 kesitinden bulunur) Tip I veya Tip II iki katlı integral olarak tamamlanır.',
          formula: R`\iiint_E f(x,y,z)\,dV=\iint_D\left[\int_{u_1(x,y)}^{u_2(x,y)}f(x,y,z)\,dz\right]dA`,
          section: 0
        },
        {
          title: 'Fiziksel uygulamalar: hacim, kütle, moment ve ağırlık merkezi',
          body: 'f = 1 seçimi cismin V hacmini, δ(x, y, z) yoğunluk fonksiyonunun integrali ise toplam M kütlesini verir. Ağırlık merkezi (x̄, ȳ, z̄) koordinatları x, y, z ağırlıklı integrallerin M kütlesine bölünmesiyle bulunur; yoğunluk sabitse ve cisim bir eksene göre simetrikse ilgili merkez koordinatları doğrudan sıfır alınarak işlem üçte bire indirilir!',
          formula: R`V=\iiint_E 1\,dV,\qquad M=\iiint_E\delta(x,y,z)\,dV,\qquad \bar x=\frac{1}{M}\iiint_E x\,\delta\,dV,\ \ \bar y=\frac{1}{M}\iiint_E y\,\delta\,dV,\ \ \bar z=\frac{1}{M}\iiint_E z\,\delta\,dV`,
          section: 1
        },
        {
          title: 'Silindirik koordinatlar: dV = r dz dr dθ',
          body: 'z ekseni etrafında dönel simetri taşıyan dairesel silindir (x² + y² = R² ⇔ r = R), paraboloid (z = x² + y² ⇔ z = r²) ve koni–düzlem kesimlerinde xy tabanı kutupsala çevrilir, z koordinatı ise aynen korunur. Hacim elemanı dV = r dz dr dθ olup iç z integralinden sonra gelen iki katlı integral bildiğin kutupsal integraldir.',
          formula: R`x=r\cos\theta,\quad y=r\sin\theta,\quad z=z,\quad x^2+y^2=r^2,\qquad dV=r\,dz\,dr\,d\theta`,
          section: 2
        },
        {
          title: 'Küresel koordinatlar (Thomas konvansiyonu): dV = ρ² sin φ dρ dφ dθ',
          body: 'ρ ≥ 0 orijine olan 3B uzaklık, φ ∈ [0, π] pozitif z ekseniyle yapılan açı (kuzey kutbu φ = 0, ekvator xy-düzlemi φ = π/2, güney kutbu φ = π), θ ∈ [0, 2π] ise yatay azimut açısıdır. Temel dik üçgen bağıntıları z = ρ cos φ ve r = √(x² + y²) = ρ sin φ olup 3×3 Jakobiyen mutlak değeri dV = ρ² sin φ dρ dφ dθ hacim elemanını üretir.',
          formula: R`\begin{gathered}x=\rho\sin\phi\cos\theta,\quad y=\rho\sin\phi\sin\theta,\quad z=\rho\cos\phi,\quad x^2+y^2+z^2=\rho^2,\quad \sqrt{x^2+y^2}=\rho\sin\phi\\ \iiint_E f\,dV=\int_{\theta_1}^{\theta_2}\!\!\int_{\phi_1}^{\phi_2}\!\!\int_{\rho_1(\phi,\theta)}^{\rho_2(\phi,\theta)}f(\rho,\phi,\theta)\,\rho^2\sin\phi\,d\rho\,d\phi\,d\theta\end{gathered}`,
          section: 3
        },
        {
          title: 'Küre, koni ve paraboloid bölgelerinde sistem seçim rehberi',
          body: 'Küre (ρ = R) ile tepe noktası orijinde olan koni (z = k√(x²+y²) ⇔ tan φ = 1/k sabit açı!) kesiştiğinde küresel koordinat tüm sınırları SABİT sayılara çevirir ("dondurma külahı"). Buna karşılık iki paraboloid arasında veya silindir (r = R) ile düzlem arasında kalan cisimlerde küresel koordinat kötü kesirli sınırlar üretir; bu bölgelerde silindirik koordinat en temiz yoldur.',
          formula: R`\begin{gathered}\text{Küre }x^2+y^2+z^2=R^2\iff \rho=R;\qquad \text{Kayık küre }x^2+y^2+z^2=2az\iff \rho=2a\cos\phi\ \bigl(\phi\in[0,\tfrac\pi2]\bigr)\\ \text{Üst koni }z=k\sqrt{x^2+y^2}\ (k>0)\iff \tan\phi=\frac{1}{k}\qquad\bigl(k=1\Rightarrow\phi=\tfrac\pi4,\ k=\sqrt3\Rightarrow\phi=\tfrac\pi6,\ k=\tfrac1{\sqrt3}\Rightarrow\phi=\tfrac\pi3\bigr)\end{gathered}`,
          section: 4
        }
      ],
      formulaSheet: [
        {
          badge: 'KÜRESEL TRİGO & ÜSTEL KALIPLAR',
          title: 'Küresel integrallerde en çok çıkan φ ve ρ çarpan kombinasyonları',
          body: 'İntegrand içinde z, x²+y² veya e^(−(x²+y²+z²)^(3/2)) varken dV = ρ² sin φ dρ dφ dθ hacim elemanıyla çarpıldığında oluşan hazır trigonometrik ve üstel integraller:',
          formulas: [
            R`z\,dV=(\rho\cos\phi)(\rho^2\sin\phi)\,d\rho\,d\phi\,d\theta=\rho^3\sin\phi\cos\phi\,d\rho\,d\phi\,d\theta,\qquad \int\sin\phi\cos\phi\,d\phi=\frac12\sin^2\phi`,
            R`(x^2+y^2)\,dV=\rho^4\sin^3\phi\,d\rho\,d\phi\,d\theta,\qquad \int\sin^3\phi\,d\phi=\int(1-\cos^2\phi)\sin\phi\,d\phi=-\cos\phi+\frac{\cos^3\phi}{3}`,
            R`\int e^{-\rho^3}\rho^2\,d\rho\stackrel{u=\rho^3}{=}-\frac13 e^{-\rho^3}+C\qquad\Bigl(e^{-(x^2+y^2+z^2)^{3/2}}\text{ küresel integrali için!}\Bigr)`
          ]
        },
        {
          badge: 'KARTEZYENDEN KÜRESELE ÇEVİRME',
          title: 'Kareköklü üç katlı integrali okuyup küresele çevirme sözlüğü',
          body: 'Sınırları kareköklerle dolu bir dik koordinat integralinde her sınırın geometrisini oku: birinci oktant x ≥ 0, y ≥ 0 ⇔ θ ∈ [0, π/2] demektir!',
          formulas: [
            R`\int_0^1\!\!\int_0^{\sqrt{1-x^2}}\!\!\int_{\sqrt{x^2+y^2}}^{\sqrt{2-x^2-y^2}}z\,dz\,dy\,dx=\int_0^{\pi/2}\!\!\int_0^{\pi/4}\!\!\int_0^{\sqrt2}(\rho\cos\phi)\,\rho^2\sin\phi\,d\rho\,d\phi\,d\theta`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'İki paraboloid arasında silindirik hacim: z = x² + y² ve z = 12 − 2x² − 2y²',
          when: 'Alt ve üst sınırları dönel paraboloid olan cismin hacmi veya kütlesi sorulduğunda:',
          steps: [
            'Kesişim çemberini bul: r² = 12 − 2r² ⇒ 3r² = 12 ⇒ r = 2; xy-düzlemindeki gölge D, 0 ≤ r ≤ 2 tam diskidir (0 ≤ θ ≤ 2π).',
            'Silindirik sınırları yaz: r² ≤ z ≤ 12 − 2r² ve dV = r dz dr dθ.',
            'V = ∫₀^(2π) ∫₀² ∫_(r²)^(12−2r²) r dz dr dθ = 2π ∫₀² (12r − 3r³) dr = 2π [6r² − (3/4)r⁴]₀² = 2π(24 − 12) = 24π.'
          ],
          formula: R`V=\int_0^{2\pi}\!\!\int_0^2\!\!\int_{r^2}^{12-2r^2}r\,dz\,dr\,d\theta=2\pi\int_0^2(12r-3r^3)\,dr=24\pi`
        },
        {
          title: 'Küre kabuğu ve koni kesiminde küresel üstel integral',
          when: '1 ≤ x²+y²+z² ≤ 4 ve z ≥ √((x²+y²)/3) üzerinde ∭_E e^(−(x²+y²+z²)^(3/2)) dV sorulduğunda:',
          steps: [
            'Küre kabuğu 1 ≤ ρ² ≤ 4 ⇒ 1 ≤ ρ ≤ 2; koni ρ cos φ ≥ (ρ sin φ)/√3 ⇒ tan φ ≤ √3 ⇒ 0 ≤ φ ≤ π/3; tam dönüş 0 ≤ θ ≤ 2π.',
            'Sınırlar sabit olduğundan üç integrali ayır: (∫₀^(2π) dθ)(∫₀^(π/3) sin φ dφ)(∫₁² e^(−ρ³) ρ² dρ).',
            '2π · (1 − 1/2) · [(e⁻¹ − e⁻⁸)/3] = π(e⁻¹ − e⁻⁸)/3 elde edilir.'
          ],
          formula: R`I=\left(\int_0^{2\pi}d\theta\right)\!\left(\int_0^{\pi/3}\sin\phi\,d\phi\right)\!\left(\int_1^2 e^{-\rho^3}\rho^2\,d\rho\right)=2\pi\cdot\frac12\cdot\frac{e^{-1}-e^{-8}}{3}=\frac{\pi(e^{-1}-e^{-8})}{3}`
        }
      ],
      trap: 'Küresel koordinatta φ açısını asla 2π’ye kadar götürme (φ ∈ [0, π]); yarım kürede z ≥ 0 ise φ yalnızca [0, π/2] aralığındadır!',
      traps: [
        'Küresel hacim elemanında ρ² veya sin φ çarpanlarından birini unutmak (ör. ρ dρ dφ dθ yazmak) tüm integrali geçersiz kılar.',
        'Üst yarı küre (z ≥ 0) sorularında φ sınırını [0, π] almak kürenin tamamını tarar; z ≥ 0 ekvatorda bittiği için üst sınır φ = π/2 olmalıdır!',
        'z = √3 √(x²+y²) konisinde φ açısını ezbere π/3 sanma: ρ cos φ = √3 ρ sin φ ⇒ tan φ = 1/√3 ⇒ φ = π/6 (30°) olur!'
      ],
      studentNote: {
        title: 'Yarım kürenin ağırlık merkezinde simetri hızı',
        body: 'Sabit yoğunluklu x² + y² + z² ≤ R², z ≥ 0 üst yarım küresi z eksenine göre simetrik olduğundan x̄ = 0 ve ȳ = 0 integrale hiç girmeden söylenir; yalnız z̄ hesaplanır.',
        prompt: 'Sabit yoğunluklu R yarıçaplı üst yarım kürenin ağırlık merkezi z̄ nerededir?',
        answer: 'V = (2/3)πR³. Küresel koordinatta ∭ z dV = (∫₀^(2π) dθ)(∫₀^(π/2) sin φ cos φ dφ)(∫₀^R ρ³ dρ) = 2π · (1/2) · (R⁴/4) = πR⁴/4. Bölünce z̄ = (πR⁴/4) / (2πR³/3) = 3R/8 bulunur.',
        formula: R`\bar z=\frac{\iiint_E z\,dV}{V}=\frac{\pi R^4/4}{2\pi R^3/3}=\frac{3R}{8}`,
        context: 'UBC Calculus III · §3.7, Soru 17*'
      }
    },

    {
      id: 'line-integrals',
      week: '14–15. Hafta · Eğrisel İntegral ve Green Teoremi',
      takeaway: 'Önce eğri açık mı kapalı mı ve alan konservatif mi diye bak: konservatif alanda f(B) − f(A) bitiş–başlangıç farkını al, konservatif olmayan kapalı düzlem eğrisinde ise yönü kontrol edip Green Teoremine geç!',
      overview: [
        'Dönemin final konusu olan 14 ve 15. haftalar tek katlı ve iki katlı integralleri vektör analizinde birleştirir: eğri üzerinde skaler yoğunluk integrali (∫_C f ds) ile vektör alanı işi (∫_C F · dr), konservatif alanların potansiyel fonksiyonu ve kapalı düzlem eğrilerinde Green Teoremi bu modülün dört temel ayağıdır.',
        'Sınavda bir eğrisel integral gördüğünde hemen r(t) parametrizasyonuna atlama! Karmaşık cos(πt), ln(1+t), sin(x²), ln(1+y²) terimleri içeren soruların neredeyse tamamı ya konservatif potansiyel testiyle (yoldan bağımsızlık) ya da Green Teoremiyle türevde sıfırlanacak şekilde tasarlanmıştır.'
      ],
      points: [
        {
          title: 'Eğri parametrizasyonu ve skaler eğrisel integral: ∫_C f ds',
          body: 'Düzgün C eğrisi r(t) = (x(t), y(t), z(t)), a ≤ t ≤ b ile parametrize edildiğinde yay uzunluğu diferansiyeli ds = ‖r′(t)‖ dt = √((x′)² + (y′)² + (z′)²) dt olur. Skaler eğrisel integral telin kütlesi gibi yönsüz bir büyüklüğü ölçtüğünden eğrinin taranma yönü ters çevrilse bile (ds ≥ 0 olduğundan) sonuç DEĞİŞMEZ.',
          formula: R`ds=\lVert\mathbf r'(t)\rVert\,dt,\qquad \int_C f\,ds=\int_a^b f\bigl(\mathbf r(t)\bigr)\,\lVert\mathbf r'(t)\rVert\,dt,\qquad \int_{-C}f\,ds=+\int_C f\,ds`,
          section: 0
        },
        {
          title: 'Vektör alanı işi ve diferansiyel form: ∫_C F · dr = ∫_C P dx + Q dy',
          body: 'Kuvvet alanı F = (P, Q, R) boyunca yapılan iş integralinde dr = r′(t) dt = (dx, dy, dz) vektörü kullanılır; burada norm kök işareti YOKTUR, bileşenlerin iç çarpımı alınır! Skaler integralin aksine yön ters çevrildiğinde (−C) hız vektörü işaret değiştirdiği için iş integrali EKSİ işaret alır.',
          formula: R`\int_C\mathbf F\cdot d\mathbf r=\int_C(P\,dx+Q\,dy+R\,dz)=\int_a^b\mathbf F\bigl(\mathbf r(t)\bigr)\cdot\mathbf r'(t)\,dt,\qquad \int_{-C}\mathbf F\cdot d\mathbf r=-\int_C\mathbf F\cdot d\mathbf r`,
          section: 1
        },
        {
          title: 'Eğrisel İntegrallerin Temel Teoremi ve yoldan bağımsızlık',
          body: 'Eğer F = ∇f (yani f potansiyel fonksiyonunun gradyanı) ise A = r(a) başlangıç noktasından B = r(b) bitiş noktasına giden HER parçalı düzgün C eğrisi boyunca iş integrali aradaki yoldan tamamen bağımsızdır ve yalnızca f(B) − f(A) potansiyel farkına eşittir! Özel olarak konservatif bir alanda her kapalı eğri dolaşımı ∮_C F · dr = 0’dır.',
          formula: R`\mathbf F=\nabla f\ \Longrightarrow\ \int_C\mathbf F\cdot d\mathbf r=f\bigl(\mathbf r(b)\bigr)-f\bigl(\mathbf r(a)\bigr)=f(B)-f(A),\qquad \oint_C\nabla f\cdot d\mathbf r=0`,
          section: 2
        },
        {
          title: 'Konservatif alan testi (Qₓ = Pᵧ / ∇×F = 0) ve potansiyel f bulma',
          body: 'İçinde delik bulunmayan BASİT BAĞLANTILI bir D düzlem bölgesinde C¹ sınıfından F = (P, Q) alanının konservatif olması için gerek ve yeter koşul ∂Q/∂x = ∂P/∂y eşitliğidir (3B’de rotasyonel ∇ × F = 0, yani Rᵧ = Q_z, P_z = Rₓ, Qₓ = Pᵧ). Potansiyel f’yi bulmak için önce fₓ = P denklemini x’e göre entegre edip +g(y) fonksiyon sabiti ekle, ardından y’ye göre türevleyip Q’ya eşitleyerek g′(y)’yi çöz.',
          formula: R`\text{2B basit bağlantılı: }\frac{\partial Q}{\partial x}=\frac{\partial P}{\partial y}\iff \mathbf F=\nabla f;\qquad f(x,y)=\int P(x,y)\,dx+g(y)\ \xrightarrow{f_y=Q}\ g'(y)`,
          section: 3
        },
        {
          title: 'Green Teoremi ve kapalı eğri integraliyle düzlemsel alan',
          body: 'Basit kapalı, parçalı düzgün ve POZİTİF YÖNLÜ (saat yönünün tersi, CCW — yürürken bölge solunda kalır!) C eğrisinin sınırladığı R bölgesinin tamamında P ve Q sürekli kısmi türevliyse ∮_C (P dx + Q dy) dolaşımı ∬_R (∂Q/∂x − ∂P/∂y) dA iki katlı integraline eşittir. Eğri SAAT YÖNÜNDE (CW) verildiyse iki katlı integralin önüne mutlaka EKSİ işareti koy! Ayrıca Qₓ − Pᵧ = 1 yapan seçimlerle R’nin alanı eğrisel integralle bulunur.',
          formula: R`\oint_{C^+}(P\,dx+Q\,dy)=\iint_R\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA,\qquad A(R)=\oint_{C^+}x\,dy=-\oint_{C^+}y\,dx=\frac12\oint_{C^+}(x\,dy-y\,dx)`,
          section: 4
        }
      ],
      formulaSheet: [
        {
          badge: 'GREEN TEOREMİ SADELEŞME TUZAĞI',
          title: 'P içinde yalnız x’li (sin x², e^(x²)), Q içinde yalnız y’li (ln(1+y²)) terimler!',
          body: 'Kapalı eğri sorularında P(x,y) = u(x) + p(x,y) ve Q(x,y) = v(y) + q(x,y) verildiğinde korkutucu u(x) ve v(y) terimleri Green teoreminde ∂u(x)/∂y = 0 ve ∂v(y)/∂x = 0 olduğundan ANINDA YOK OLUR!',
          formulas: [
            R`P=\sin(x^2)-y^3,\ \ Q=x^3+\ln(1+y^2)\ \Longrightarrow\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=3x^2-(-3y^2)=3(x^2+y^2)\quad\bigl(\text{kutupsalda }3r^2\cdot r\,dr\,d\theta!\bigr)`
          ]
        },
        {
          badge: 'STANDART PARAMETRİZASYON & TEKİLLİK',
          title: 'Doğru parçası, çember yönleri ve delikli bölge (−y/(x²+y²), x/(x²+y²)) istisnası',
          body: 'Parametrizasyon gerektiğinde doğru parçasını t ∈ [0, 1] ile kur. Orijinde tanımsız olan girdap alanında ise bölge basit bağlantılı olmadığı için Qₓ = Pᵧ sağlanmasına rağmen birim çember dolaşımı 2π çıkar!',
          formulas: [
            R`A\to B:\ \mathbf r(t)=(1-t)A+tB\ (0\le t\le 1);\qquad \text{Çember CCW: }(R\cos t,R\sin t),\quad \text{CW: }(R\cos t,-R\sin t)`,
            R`\mathbf F=\left(-\frac{y}{x^2+y^2},\,\frac{x}{x^2+y^2}\right):\quad Q_x=P_y\ \bigl((x,y)\ne(0,0)\bigr),\quad \text{fakat }\oint_{x^2+y^2=1}\mathbf F\cdot d\mathbf r=2\pi\ne 0\ (\text{orijinde tekillik!})`
          ]
        }
      ],
      examPatterns: [
        {
          title: '3B üstel alanda potansiyel bulma ve ln–trigo eğrisinde yoldan bağımsız iş',
          when: 'F = (2xy eᶻ − 3, x² eᶻ + 2yz, x²y eᶻ + y²) ve r(t) = (cos(πt), t²+1, ln(1+t)) (0 ≤ t ≤ 1) işi sorulduğunda:',
          steps: [
            '∇ × F = 0 kontrolüyle alanın tüm ℝ³’te konservatif olduğunu doğrula (sakın r(t)’yi türevleyip integrale yazma!).',
            'fₓ = 2xy eᶻ − 3 ⇒ f = x²y eᶻ − 3x + g(y,z); fᵧ = x² eᶻ + gᵧ = x² eᶻ + 2yz ⇒ g = y²z + h(z); f_z kontrolüyle h′(z) = 0 ⇒ f(x,y,z) = x²y eᶻ − 3x + y²z.',
            'Başlangıç A = r(0) = (1, 1, 0) ve bitiş B = r(1) = (−1, 2, ln 2) noktalarını bul; e^(ln 2) = 2 sadeleşmesiyle f(B) − f(A) = (4 + 3 + 4 ln 2) − (1 − 3 + 0) = 9 + 4 ln 2.'
          ],
          formula: R`f(x,y,z)=x^2ye^z-3x+y^2z\ \Longrightarrow\ \int_C\mathbf F\cdot d\mathbf r=f(-1,2,\ln 2)-f(1,1,0)=9+4\ln 2`
        },
        {
          title: 'Saat yönünde (CW) yarım disk sınırında Green Teoremi',
          when: 'Üst yarım disk x² + y² ≤ 4, y ≥ 0 bölgesinin SAAT YÖNÜNDEKİ (CW) kapalı C sınırı üzerinde ∮_C [(sin(x²)−y³) dx + (x³+ln(1+y²)) dy] sorulduğunda:',
          steps: [
            'P ve Q tüm yarım diskte C¹ olduğundan Green uygulanır; ancak yön CW (negatif) olduğu için formülün önüne EKSİ işareti konulur!',
            'Qₓ − Pᵧ = 3x² − (−3y²) = 3(x² + y²) hesaplanır; sin(x²) ve ln(1+y²) türevde sıfırlanır.',
            'I = −∬_D 3(x²+y²) dA = −∫₀^π ∫₀² 3r² · r dr dθ = −π · [3r⁴/4]₀² = −12π bulunur.'
          ],
          formula: R`\oint_{C^{\text{CW}}}(P\,dx+Q\,dy)=-\iint_D 3(x^2+y^2)\,dA=-\int_0^\pi\!\!\int_0^2 3r^3\,dr\,d\theta=-12\pi`
        }
      ],
      trap: 'Açık bir eğride (başlangıcı ve bitişi farklıysa) doğrudan Green Teoremi uygulanamaz; kapalı eğride ise saat yönü (CW) verildiğinde eksi işaretini unutma!',
      traps: [
        'Green Teoreminde ∂P/∂x + ∂Q/∂y (diverjans) değil, ∂Q/∂x − ∂P/∂y (2B rotasyonel) alınır; harf sırasını ve ortadaki eksiyi karıştırma!',
        'Skaler integral ∫_C f ds içinde yay uzunluğu normu ‖r′(t)‖ varken vektörel ∫_C F · dr integralinde norm YOKTUR (doğrudan iç çarpım yapılır).',
        'Potansiyel fonksiyon f(x, y) bulurken P’den gelen x²y gibi ortak terimi Q’nun integralinden bir kez daha ekleyip iki katına çıkarma; ardışık kısmi türev eşitlemesiyle g(y) bulmak bu hatayı tamamen önler.'
      ],
      studentNote: {
        title: 'Karar Ağacı: Sınavda eğrisel integral sorusuna ilk 10 saniyede nasıl yaklaşılır?',
        body: '1) İntegral ds içeriyorsa doğrudan parametrize et. 2) F · dr içeriyorsa önce Qₓ = Pᵧ testini yap: eşitse ve tekillik yoksa potansiyel f bul (kapalıysa cevap 0!). 3) Qₓ ≠ Pᵧ ise ve eğri kapalıysa Green Teoremine geç; açıksa doğrudan parametrize et.',
        prompt: 'Pozitif yönlü x² + y² = 9 çemberi üzerinde ∮_C (2y dx + 2x dy) integralini hiç işlem yapmadan nasıl söylersin?',
        answer: 'P = 2y, Q = 2x tüm ℝ²’de tanımlıdır ve Qₓ = 2 = Pᵧ olduğundan F = ∇(2xy) konservatiftir (veya Green ile Qₓ − Pᵧ = 0). Dolayısıyla kapalı eğri dolaşımı anında 0’dır!',
        formula: R`\frac{\partial Q}{\partial x}=2=\frac{\partial P}{\partial y}\ \Longrightarrow\ \oint_C(2y\,dx+2x\,dy)=\iint_R(2-2)\,dA=0`,
        context: 'MAT2001 Sınav Strateji Özeti'
      }
    }
  ];
})();
