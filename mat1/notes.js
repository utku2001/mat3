/* MAT1001 hızlı başvuru notları: cebir, trigonometri, limit, türev ve temel teorem özet kartları. */
(() => {
  'use strict';
  const R = String.raw;
  window.MAT1_QUICK_NOTES = {
    angles: [
      ['0°', '0', '0', '1', '0'],
      ['30°', 'π/6', '1/2', '√3/2', '√3/3'],
      ['45°', 'π/4', '√2/2', '√2/2', '1'],
      ['60°', 'π/3', '√3/2', '1/2', '√3'],
      ['90°', 'π/2', '1', '0', 'Tanımsız'],
      ['180°', 'π', '0', '−1', '0'],
      ['270°', '3π/2', '−1', '0', 'Tanımsız'],
      ['360°', '2π', '0', '1', '0']
    ],
    groups: [
      {
        id: 'algebra-trig',
        title: 'Cebir, mutlak değer ve trigonometri',
        cards: [
          {
            title: 'Cebir, eşitsizlik ve √(x²)',
            body: 'Payda sıfır olamaz; reel karekökte iç ≥ 0, logaritmada iç > 0 olmalıdır. Rasyonel eşitsizliklerde içler-dışlar çarpımı yerine işaret tablosu kur.',
            formulaLatex: [
              R`a^2-b^2=(a-b)(a+b),\qquad \sqrt{x^2}=|x|`,
              R`|x-a|<r\iff a-r<x<a+r\quad(r>0)`
            ],
            tip: 'x → −∞ iken √(x²) = |x| = −x işaretini unutma.'
          },
          {
            title: 'Kompleks sayılar ve De Moivre',
            body: 'Bölmede paydayı eşlenikle reel yap. Kutupsal biçimde argüman için (a,b) noktasının bölgesini kontrol et.',
            formulaLatex: [
              R`z=a+bi,\quad \bar z=a-bi,\quad z\bar z=a^2+b^2,\quad |z|=\sqrt{a^2+b^2}`,
              R`z=r(\cos\theta+i\sin\theta)\ \Longrightarrow\ z^n=r^n(\cos n\theta+i\sin n\theta)`
            ],
            tip: 'i² = −1 ve i³ = −i, i⁴ = 1 periyodunu kullan.'
          },
          {
            title: 'Trigonometrik özdeşlikler',
            body: 'Birim çember özdeşlikleri ve çift açı formülleri hem fonksiyon grafiklerinde hem limit/türev sadeleştirmelerinde temel araçtır.',
            formulaLatex: [
              R`\sin^2x+\cos^2x=1,\qquad 1+\tan^2x=\sec^2x`,
              R`\sin(2x)=2\sin x\cos x,\qquad \cos(2x)=2\cos^2x-1=1-2\sin^2x`
            ],
            tip: 'Matematikte tüm türev ve limit formülleri için açılar mutlaka radyandır.'
          },
          {
            title: 'İşaret tablosu ve katlılık',
            body: 'İkinci derece ve rasyonel eşitsizliklerde işareti bilinmeyen çarpanla içler-dışlar çarpımı yapma; tüm terimleri tek P(x)/Q(x) kesrinde toplayıp kök katlılığına göre işaret tablosu kur.',
            formulaLatex: [
              R`\frac{P(x)}{Q(x)}\le 0\ \Longleftrightarrow\ \text{tek kesir yap,}\quad Q(x)\ne 0`,
              R`(x-r)^{2m+1}:\ \text{işaret değişir},\qquad (x-r)^{2m}:\ \text{işaret sabit kalır}`
            ],
            tip: '≤ veya ≥ durumunda pay kökleri köşeli parantez alabilir, ancak payda kökleri daima açık parantezle dışlanır.'
          },
          {
            title: 'Grafik ölçekleme, yansıma ve yarım açı',
            body: 'y = A f(b(x − c)) + d dönüşümünde |A| dikey ölçekleme, 1/|b| yatay ölçekleme verir. Dış eksi x eksenine, iç eksi y eksenine göre yansıma yapar; yarım açı ve periyot kalıpları grafik ve limitlerde doğrudan kullanılır.',
            formulaLatex: [
              R`y=A\,f\bigl(b(x-c)\bigr)+d:\quad \text{dikey }|A|,\ \text{yatay }\frac{1}{|b|},\quad -f(x)\ (x\text{ yansıma}),\ f(-x)\ (y\text{ yansıma})`,
              R`1+\cot^2x=\csc^2x,\qquad T_{\sin(bx)}=T_{\cos(bx)}=\frac{2\pi}{|b|},\quad T_{\tan(bx)}=\frac{\pi}{|b|}`,
              R`\sin^2\frac{x}{2}=\frac{1-\cos x}{2},\qquad \cos^2\frac{x}{2}=\frac{1+\cos x}{2}`
            ],
            tip: 'Yatay ölçekleme ters yönde çalışır: f(2x) grafiği yatayda 2 kat genişletmez, 1/2 oranında daraltır.'
          },
          {
            title: 'Logaritma (ln) cebiri ve ters trig dik üçgen özdeşlikleri',
            body: 'Türev veya limit almadan önce ln içindeki çarpım, bölüm ve kökleri mutlaka toplam–farka parçala. sin(2 arctan x) veya tan(arcsin x) ifadelerinde ise açıya θ deyip dik üçgen çizerek cebirsel kesre geç.',
            formulaLatex: [
              R`\ln(AB)=\ln A+\ln B,\quad \ln\!\left(\frac{A}{B}\right)=\ln A-\ln B,\quad \ln(u^k)=k\ln u,\quad \ln(x^2)=2\ln|x|\ (x\ne0)`,
              R`\tan(\arcsin x)=\frac{x}{\sqrt{1-x^2}}\ (|x|<1),\qquad \sin(2\arctan x)=\frac{2x}{1+x^2},\qquad \arccos(\cos\alpha)\in[0,\pi]`
            ],
            tip: 'ln(x²) ifadesini x < 0 olabilecek bir soruda 2 ln x diye açma; mutlak değerle 2 ln|x| yaz.'
          }
        ]
      },
      {
        id: 'sequences-limits',
        title: 'Diziler, limitler ve süreklilik',
        cards: [
          {
            title: 'Özel dizi limitleri ve monotonluk',
            body: 'Üstten sınırlı azalmayan her reel dizi yakınsaktır. Özyinelemeli dizide L = F(L) çözmeden önce yakınsaklığı kanıtla.',
            formulaLatex: [
              R`\lim_{n\to\infty}r^n=0\ (|r|<1),\quad \lim_{n\to\infty}n^{1/n}=1`,
              R`\lim_{n\to\infty}\left(1+\frac an\right)^n=e^a,\quad \lim_{n\to\infty}\frac{x^n}{n!}=0`
            ],
            tip: 'İki alt dizi farklı limite gidiyorsa dizi ıraksar.'
          },
          {
            title: 'Dizilerde Sıkıştırma, alt diziler ve köklü eşlenik',
            body: 'Salınan sınırlı terimlerde Sıkıştırma Teoremiyle aynı limite giden iki sınır kur. Yakınsak dizinin tüm alt dizileri aynı limite yaklaşır; ∞ − ∞ köklü farklarda ifadeyi eşleniğiyle çarpıp böl.',
            formulaLatex: [
              R`b_n\le a_n\le c_n\ (n\ge N_0),\quad b_n,c_n\to L\ \Longrightarrow\ a_n\to L`,
              R`a_{2k}\to L_1\ne L_2\leftarrow a_{2k-1}\ \Longrightarrow\ (a_n)\ \text{ıraksak}`,
              R`\sqrt{n^2+an}-n=\frac{an}{\sqrt{n^2+an}+n}=\frac{a}{\sqrt{1+a/n}+1}\xrightarrow[n\to\infty]{}\frac{a}{2}`
            ],
            tip: 'n → ∞ iken √(n² + an) − n farkı 0 değil a/2 limitine gider; eşlenik çarpımı yapmadan karar verme.'
          },
          {
            title: 'Limit kuralları, (1 − cos u)/u ve belirsizlik araçları',
            body: 'Sonlu L ve M limitlerinde toplam, fark, çarpım ve M ≠ 0 iken bölüm kuralları geçerlidir. 0/0 durumunda çarpanlara ayırma, eşlenik ve trig kalıpları kullan; L’Hôpital yalnızca 0/0 ve ∞/∞ bölümlerinde uygulanır.',
            formulaLatex: [
              R`\lim(af\pm bg)=aL\pm bM,\quad \lim(fg)=LM,\quad \lim\frac{f}{g}=\frac{L}{M}\ (M\ne0)`,
              R`\lim_{u\to0}\frac{\sin u}{u}=1,\quad \lim_{u\to0}\frac{1-\cos u}{u}=0,\quad \lim_{u\to0}\frac{1-\cos u}{u^2}=\frac12`,
              R`y=u^v>0\ \Longrightarrow\ \ln y=v\ln u\to\ell\ \Longrightarrow\ y\to e^\ell`
            ],
            tip: '1^∞ bir belirsizliktir; doğrudan 1 yazma, logaritma alarak incele.'
          },
          {
            title: 'Sorularda çıkan ln, e^(1/x) ve üstel büyüme limitleri',
            body: 'e^(1/x) sıfır noktasında sağdan +∞, soldan 0 üretir. x → +∞ ucunda üstel fonksiyon her polinomu, her pozitif kuvvetli polinom da ln x’i bastırır; u → 0’da (eᵘ − 1)/u = 1 ve ln(1 + u)/u = 1 temel kalıplardır.',
            formulaLatex: [
              R`\lim_{u\to 0}\frac{e^u-1}{u}=1,\qquad \lim_{u\to 0}\frac{\ln(1+u)}{u}=1,\qquad \lim_{x\to 0^+}e^{1/x}=+\infty,\quad \lim_{x\to 0^-}e^{1/x}=0`,
              R`p,k>0,\ a>1:\quad \lim_{x\to+\infty}\frac{(\ln x)^k}{x^p}=0,\quad \lim_{x\to+\infty}\frac{x^p}{a^x}=0,\quad \lim_{x\to 0^+}x^p\ln x=0,\quad \lim_{x\to 0^+}x^x=1`
            ],
            tip: '0 · ∞ biçimindeki x ln x limitinde her zaman ln x’i payda üstünde bırakıp polinom çarpanı 1/x olarak paydaya indir.'
          },
          {
            title: 'Süreklilik ve Ara Değer Teoremi',
            body: 'a noktasında süreklilik için f(a) tanımlı, limit var ve limit = f(a) olmalıdır. Parçalı fonksiyonda türevden önce sürekliliği kontrol et.',
            formulaLatex: [
              R`\lim_{x\to a^-}f(x)=f(a)=\lim_{x\to a^+}f(x)`,
              R`f\in C[a,b],\ f(a)f(b)<0\ \Longrightarrow\ \exists c\in(a,b):\ f(c)=0`
            ],
            tip: 'IVT aralık içindeki bir sıçrama veya tanımsız nokta üzerinden uygulanamaz.'
          }
        ]
      },
      {
        id: 'derivatives-theorems',
        title: 'Türev kuralları, transandantlar ve teoremler',
        cards: [
          {
            title: 'Temel, çarpım, bölüm ve zincir',
            body: 'Bileşik ifadelerde dıştan içe katmanları çarp. Kapalı türevde y içeren her terimde zincir kuralından y′ gelir.',
            formulaLatex: [
              R`(fg)'=f'g+fg',\qquad \left(\frac fg\right)'=\frac{f'g-fg'}{g^2},\qquad (\sqrt{u})'=\frac{u'}{2\sqrt{u}},\qquad \left(\frac{1}{u^n}\right)'=-\frac{n\,u'}{u^{n+1}}`,
              R`(f(g(x)))'=f'(g(x))g'(x),\qquad (f^{-1})'(b)=\frac{1}{f'(a)}\ (f(a)=b),\qquad (f^{-1})''(b)=-\frac{f''(a)}{[f'(a)]^3}`
            ],
            tip: 'f⁻¹ türevinde b’yi değil f(a) = b sağlayan a noktasını f′ içinde kullan.'
          },
          {
            title: '6 trigonometrik türev, katman sırası ve kapalı–parametrik türev',
            body: '“co-” ile başlayan üç trigonometrik fonksiyonun (cos, cot, csc) türevleri daima eksi işaretlidir. sinⁿ(u) ile sin(uⁿ) katman sırasını ayır; kapalı F(x,y) = 0 denkleminde dy/dx = −F_x / F_y kısayolunu kullan.',
            formulaLatex: [
              R`\begin{gathered}(\sin u)'=\cos u\cdot u',\quad (\cos u)'=-\sin u\cdot u',\quad (\tan u)'=\sec^2u\cdot u'\\ (\cot u)'=-\csc^2u\cdot u',\quad (\sec u)'=\sec u\tan u\cdot u',\quad (\csc u)'=-\csc u\cot u\cdot u'\end{gathered}`,
              R`\bigl[\sin^n(u)\bigr]'=n\sin^{n-1}(u)\cos(u)\,u',\qquad F(x,y)=0\Rightarrow y'=-\frac{F_x}{F_y},\qquad \frac{d^2y}{dx^2}=\frac{\frac{d}{dt}(dy/dx)}{dx/dt}`
            ],
            tip: 'Parametrik ikinci türevde d²y/dt² ifadesini d²x/dt²’ye bölme; birinci türev dy/dx’i t’ye göre türevleyip tekrar dx/dt’ye böl.'
          },
          {
            title: 'Sorularda çıkan ln ve üstel türev kısayolları',
            body: 'ln içinde çarpım, bölüm veya kök gördüğünde türev almadan önce toplam–farka aç. Çok çarpanlı ifadelerde ve değişken üslü u(x)^v(x) fonksiyonlarında her iki tarafın doğal logaritmasını alıp türevle.',
            formulaLatex: [
              R`(e^u)'=e^u u',\quad (a^u)'=a^u(\ln a)u',\quad (\ln|u|)'=\frac{u'}{u},\quad (u^v)'=u^v\left(v'\ln u+v\frac{u'}{u}\right)`,
              R`\frac{d}{dx}\ln\!\left(\frac{A^p\sqrt{B}}{C^r}\right)=p\frac{A'}{A}+\frac{B'}{2B}-r\frac{C'}{C},\qquad \left(\frac{\ln x}{x}\right)'=\frac{1-\ln x}{x^2},\qquad \bigl(\ln|\sec x+\tan x|\bigr)'=\sec x`
            ],
            tip: 'f(x) = (ln x)/x eğrisi x = e’de 1/e mutlak maksimumunu, x = e^(3/2) noktasında ise büküm noktasını alır.'
          },
          {
            title: 'f ve f′ grafik sözlüğü ve aralıkta monotonluk',
            body: 'f′(x) grafiğinin işareti f’nin artış yönünü, f′’nin artan–azalan oluşu ise f’nin konkavlığını belirler. Kapalı [a,b] aralığında türevlenebilirlik için iç noktalarda sonlu f′(x) ve uçlarda sonlu tek taraflı türevler gerekir.',
            formulaLatex: [
              R`f'(x)>0\Rightarrow f\text{ artan},\qquad f'(x)<0\Rightarrow f\text{ azalan},\qquad f'\text{ artan}\iff f''>0`,
              R`f\text{, }[a,b]\text{’de türevlenebilir}\iff f'(x)\in\mathbb R\ \forall x\in(a,b)\ \text{ve}\ f'_+(a),f'_-(b)\in\mathbb R`
            ],
            tip: 'Grafik sorularında verilen eğrinin f mi yoksa f′ mü olduğunu en başta işaretle; f′’nin yerel uç noktası f’nin büküm adayıdır.'
          },
          {
            title: 'Tüm 6 ters trig ve 6 hiperbolik / ters hiperbolik türevler',
            body: 'u(x)^v(x) ifadelerinde logaritmik türev al. Altı ters trig türevinde arcsec ve arccsc paydasında |u| zorunludur; coth, sech, csch türevlerinin üçü de eksilidir ve ters hiperboliklerde tanım aralıklarını koru.',
            formulaLatex: [
              R`\begin{gathered}(\arcsin u)'=\frac{u'}{\sqrt{1-u^2}},\quad (\arccos u)'=-\frac{u'}{\sqrt{1-u^2}},\quad (\arctan u)'=\frac{u'}{1+u^2}\\ (\operatorname{arccot}u)'=-\frac{u'}{1+u^2},\quad (\operatorname{arcsec}u)'=\frac{u'}{|u|\sqrt{u^2-1}},\quad (\operatorname{arccsc}u)'=-\frac{u'}{|u|\sqrt{u^2-1}}\end{gathered}`,
              R`\begin{gathered}\cosh^2x-\sinh^2x=1,\quad 1-\tanh^2x=\operatorname{sech}^2x,\quad \coth^2x-1=\operatorname{csch}^2x\\ (\sinh u)'=\cosh u\cdot u',\quad (\cosh u)'=\sinh u\cdot u',\quad (\tanh u)'=\operatorname{sech}^2u\cdot u'\\ (\coth u)'=-\operatorname{csch}^2u\cdot u',\quad (\operatorname{sech}u)'=-\operatorname{sech}u\tanh u\cdot u',\quad (\operatorname{csch}u)'=-\operatorname{csch}u\coth u\cdot u'\end{gathered}`,
              R`\begin{gathered}(\operatorname{arsinh}u)'=\frac{u'}{\sqrt{1+u^2}},\quad (\operatorname{arcosh}u)'=\frac{u'}{\sqrt{u^2-1}}\ (u>1)\\ (\operatorname{artanh}u)'=\frac{u'}{1-u^2}\ (|u|<1),\quad (\operatorname{arcoth}u)'=\frac{u'}{1-u^2}\ (|u|>1)\\ (\operatorname{arsech}u)'=-\frac{u'}{u\sqrt{1-u^2}}\ (0<u<1),\quad (\operatorname{arcsch}u)'=-\frac{u'}{|u|\sqrt{1+u^2}}\ (u\ne0)\end{gathered}`
            ],
            tip: 'arsinh u tüm reelde, arcosh u için u > 1, artanh u için |u| < 1, arcoth u için |u| > 1, arsech u için 0 < u < 1 ve arcsch u için u ≠ 0 gerekir.'
          },
          {
            title: 'Rolle, ODT, türev testleri ve asimptotlar',
            body: 'Kapalı aralık [a,b] süreklilik ve açık aralık (a,b) türevlenebilirlik hipotezlerini her soruda doğrula.',
            formulaLatex: [
              R`f'(c)=\frac{f(b)-f(a)}{b-a},\qquad m=\lim_{x\to\pm\infty}\frac{f(x)}x,\quad b=\lim_{x\to\pm\infty}(f(x)-mx)`,
              R`f'(c)=0:\ f''(c)>0\Rightarrow\text{yerel min},\quad f''(c)<0\Rightarrow\text{yerel max}`
            ],
            tip: 'Eğri çiziminde asimptotları sağ (+∞) ve sol (−∞) uçlarda ayrı incele.'
          }
        ]
      }
    ],
    examples: [
      {
        title: 'Özel açı ve trig limit birlikte',
        question: 'x → π/6 iken sin(2x) değerini ve x → 0 iken (1 − cos(4x))/x² limitini bul.',
        steps: [
          'İlk ifadede x = π/6 yerine konur: sin(π/3) = √3/2.',
          'İkinci ifadede 1 − cos(4x) = 2sin²(2x) yazılır.',
          '2 · [sin(2x)/x]² = 2 · 4 · [sin(2x)/(2x)]² → 8 · 1² = 8.'
        ],
        formulaLatex: R`\sin\!\left(2\cdot\frac{\pi}{6}\right)=\frac{\sqrt3}{2},\qquad \lim_{x\to0}\frac{1-\cos(4x)}{x^2}=\lim_{x\to0}\frac{2\sin^2(2x)}{x^2}=8\lim_{x\to0}\left(\frac{\sin(2x)}{2x}\right)^2=8`,
        answer: 'sin(π/3) = √3/2 ve limit = 8'
      },
      {
        title: 'Logaritmik türev ve teğet birlikte',
        question: 'y = xˣ (x > 0) eğrisinin x = 1 noktasındaki teğet doğrusunu bul.',
        steps: [
          'x = 1 için y(1) = 1¹ = 1; teğet noktası (1,1).',
          'ln y = x ln x ⇒ y′/y = ln x + 1 ⇒ y′ = xˣ(ln x + 1).',
          'x = 1’de eğim y′(1) = 1 · (0 + 1) = 1. Teğet: y − 1 = 1(x − 1).'
        ],
        formulaLatex: R`\ln y=x\ln x\ \Longrightarrow\ y'=x^x(\ln x+1),\qquad y(1)=1,\ y'(1)=1\ \Longrightarrow\ y=x`,
        answer: 'y = x'
      },
      {
        title: 'İşaret tablosu ve köklü dizi eşleniği birlikte',
        question: '(x − 2)²/(x + 1) ≤ 0 eşitsizliğini çöz ve aₙ = √(n² + 6n) − n dizisinin limitini bul.',
        steps: [
          'Pay kökü x = 2 çift katlı, payda kökü x = −1 tek katlıdır; x > 2 için kesir pozitif olduğundan soldan sağa işaretler −, +, + biçiminde dizilir.',
          '≤ 0 koşulu (−∞, −1) aralığıyla birlikte payı sıfır yapan tekil x = 2 noktasını da kapsar; payda kökü x = −1 daima açık parantezle dışlanır.',
          'Dizi için eşlenik çarpımı yapılır: √(n² + 6n) − n = 6n / (√(n² + 6n) + n).',
          'Pay ve payda n > 0 ile bölünür: 6 / (√(1 + 6/n) + 1) → 6 / (1 + 1) = 3.'
        ],
        formulaLatex: R`\frac{(x-2)^2}{x+1}\le0\iff x\in(-\infty,-1)\cup\{2\},\qquad \lim_{n\to\infty}\left(\sqrt{n^2+6n}-n\right)=\lim_{n\to\infty}\frac{6}{\sqrt{1+6/n}+1}=3`,
        answer: 'Çözüm kümesi (−∞, −1) ∪ {2} ve dizi limiti 3'
      },
      {
        title: 'arcsec ve ters hiperbolik türev birlikte',
        question: 'f(x) = arcsec(3x) ve g(x) = artanh(2x) için f′(−1) ve g′(1/4) değerlerini bul.',
        steps: [
          'arcsec(u) kuralıyla u = 3x için f′(x) = 3 / (|3x|√(9x² − 1)) = 1 / (|x|√(9x² − 1)) (|x| > 1/3) elde edilir.',
          'x = −1 noktasında |−1| = 1 alınarak f′(−1) = 1 / (1 · √8) = √2/4 bulunur.',
          'artanh(2x) için tanım aralığı |2x| < 1 ⇔ |x| < 1/2 olup x = 1/4 bu aralıktadır; g′(x) = 2 / (1 − 4x²).',
          'x = 1/4 yerine konur: g′(1/4) = 2 / (1 − 1/4) = 2 / (3/4) = 8/3.'
        ],
        formulaLatex: R`f'(-1)=\frac{1}{|-1|\sqrt{9-1}}=\frac{\sqrt2}{4},\qquad g'\!\left(\frac14\right)=\frac{2}{1-4\cdot\frac{1}{16}}=\frac83`,
        answer: 'f′(−1) = √2/4 ve g′(1/4) = 8/3'
      },
      {
        title: '1^∞ limiti ve iki uçlu yatay asimptot birlikte',
        question: 'x → ∞ iken (1 − 3/x)^(2x) limitini ve h(x) = √(9x² + 4)/x fonksiyonunun iki uçtaki yatay asimptotlarını bul.',
        steps: [
          'İlk limitte taban 1’e, üs +∞’a gittiği için y = (1 − 3/x)^(2x) için ln y = 2x ln(1 − 3/x) yazılır.',
          't = 1/x → 0⁺ dönüşümüyle 2 ln(1 − 3t)/t ifadesine L’Hôpital uygulanır: 2 · (−3)/(1 − 3t) → −6, böylece y → e⁻⁶.',
          'h(x) için kök dışına √(x²) = |x| çıkarılarak h(x) = (|x|/x)√(9 + 4/x²) biçimine getirilir.',
          'x → +∞ iken |x|/x = 1 olduğundan y = 3, x → −∞ iken |x|/x = −1 olduğundan y = −3 yatay asimptotudur.'
        ],
        formulaLatex: R`\lim_{x\to\infty}\left(1-\frac3x\right)^{2x}=e^{-6},\qquad \lim_{x\to\pm\infty}\frac{\sqrt{9x^2+4}}{x}=\lim_{x\to\pm\infty}\frac{|x|}{x}\sqrt{9+\frac{4}{x^2}}=\pm 3`,
        answer: 'Limit e⁻⁶; yatay asimptotlar y = 3 (x → +∞) ve y = −3 (x → −∞)'
      },
      {
        title: 'ln parçalama kısayolu ve trigonometrik katman türevi birlikte',
        question: 'f(x) = ln(x² √(1 + sin²x) / (2x − 1)³) (x > 1/2) ve g(x) = tan³(2x) fonksiyonlarının birinci türevlerini bul.',
        steps: [
          'f(x) içinde bölüm ve karekök türevi almamak için önce logaritmayı aç: f(x) = 2 ln x + (1/2) ln(1 + sin²x) − 3 ln(2x − 1).',
          'Her terimi u′/u kuralıyla türevle; (sin²x)′ = 2 sin x cos x = sin(2x) olduğundan ortadaki terimin payında 2 çarpanları sadeleşir.',
          'g(x) = [tan(2x)]³ ifadesinde en dış katman küp, orta katman tanjant, en iç katman 2x’tir.',
          'Zincir kuralıyla g′(x) = 3 tan²(2x) · sec²(2x) · 2 = 6 tan²(2x) sec²(2x) elde edilir.'
        ],
        formulaLatex: R`f'(x)=\frac{2}{x}+\frac{\sin x\cos x}{1+\sin^2x}-\frac{6}{2x-1},\qquad g'(x)=6\tan^2(2x)\sec^2(2x)`,
        answer: 'f′(x) = 2/x + (sin 2x)/(2(1 + sin²x)) − 6/(2x − 1) ve g′(x) = 6 tan²(2x) sec²(2x)'
      },
      {
        title: 'ln–trigo L’Hôpital limiti ve (ln x)/x eğri analizi birlikte',
        question: 'x → 0 iken [ln(1 + x) − sin x] / x² limitini ve y = (ln x)/x (x > 0) eğrisinin mutlak maksimum ile büküm noktasını bul.',
        steps: [
          'Limitte x = 0 için pay ln 1 − 0 = 0, payda 0 olduğundan 1. L’Hôpital uygulanır: [1/(1 + x) − cos x] / (2x) yine 0/0 verir.',
          '2. L’Hôpital uygulanır: [−1/(1 + x)² + sin x] / 2 ifadesinde x → 0 için (−1 + 0)/2 = −1/2 bulunur.',
          'y = (ln x)/x için y′ = (1 − ln x)/x² = 0 ⇒ x = e; y′ işareti + → − olduğundan (e, 1/e) mutlak maksimumdur.',
          'İkinci türev y″ = (2 ln x − 3)/x³ = 0 ⇒ ln x = 3/2 ⇒ x = e^(3/2) noktasında konkavlık yön değiştirdiğinden büküm oluşur.'
        ],
        formulaLatex: R`\lim_{x\to 0}\frac{\ln(1+x)-\sin x}{x^2}\stackrel{\text{2}\times\text{L’H}}{=}-\frac12,\qquad y=\frac{\ln x}{x}:\ \text{max }\left(e,\frac1e\right),\ \text{büküm }\left(e^{3/2},\frac{3}{2e^{3/2}}\right)`,
        answer: 'Limit = −1/2; mutlak maksimum (e, 1/e), büküm noktası (e^(3/2), 3/(2e^(3/2)))'
      }
    ]
  };
})();
