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
              R`(fg)'=f'g+fg',\qquad \left(\frac fg\right)'=\frac{f'g-fg'}{g^2}`,
              R`(f(g(x)))'=f'(g(x))g'(x),\qquad (f^{-1})'(b)=\frac{1}{f'(a)}\ (f(a)=b)`
            ],
            tip: 'f⁻¹ türevinde b’yi değil f(a) = b sağlayan a noktasını f′ içinde kullan.'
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
      }
    ]
  };
})();
