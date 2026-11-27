/* MAT2001 (MAT 3) seviyelendirilmiş soru bankası (kolay / orta / zor) ve ek çözümlü örnekler. */
(() => {
  'use strict';
  const content = window.MAT3_CONTENT;
  if (!content || !Array.isArray(content.modules)) return;
  const R = String.raw;

  // 1. Mevcut 62 sorunun tamamı için açık zorluk seviyesi eşlemesi ('kolay' | 'orta' | 'zor')
  const existingDifficulty = {
    // polar (13)
    'polar-1': 'kolay',
    'polar-2': 'kolay',
    'polar-3': 'kolay',
    'polar-4': 'kolay',
    'buders-cardioid-area': 'orta',
    'buders-circle-upper': 'orta',
    'buders-circle-full': 'kolay',
    'polar-notes-negative': 'kolay',
    'polar-notes-rose': 'kolay',
    'polar-notes-symmetry': 'kolay',
    'polar-notes-tangent': 'orta',
    'polar-notes-loop': 'zor',
    'polar-ext-1': 'zor',

    // vectors (6)
    'vectors-1': 'kolay',
    'vectors-2': 'kolay',
    'vectors-3': 'orta',
    'vectors-4': 'kolay',
    'vectors-ext-1': 'orta',
    'vectors-ext-2': 'zor',

    // limits (6)
    'limits-1': 'kolay',
    'limits-2': 'kolay',
    'limits-3': 'kolay',
    'limits-4': 'orta',
    'limits-ext-1': 'orta',
    'limits-ext-2': 'zor',

    // partials (6)
    'partials-1': 'kolay',
    'partials-2': 'kolay',
    'partials-3': 'orta',
    'partials-4': 'orta',
    'partials-ext-1': 'zor',
    'partials-ext-2': 'zor',

    // gradient (5)
    'gradient-1': 'kolay',
    'gradient-2': 'kolay',
    'gradient-3': 'orta',
    'gradient-4': 'orta',
    'gradient-obsidian-1': 'zor',

    // extrema (6)
    'extrema-1': 'kolay',
    'extrema-2': 'kolay',
    'extrema-3': 'kolay',
    'extrema-4': 'orta',
    'extrema-ext-1': 'orta',
    'extrema-ext-2': 'zor',

    // double-integrals (5)
    'double-integrals-1': 'kolay',
    'double-integrals-2': 'orta',
    'double-integrals-3': 'zor',
    'double-integrals-4': 'kolay',
    'double-integrals-5': 'zor',

    // polar-jacobian (5)
    'polar-jacobian-1': 'orta',
    'polar-jacobian-2': 'kolay',
    'polar-jacobian-3': 'kolay',
    'polar-jacobian-4': 'orta',
    'polar-jacobian-5': 'zor',

    // triple-integrals (5)
    'triple-integrals-1': 'orta',
    'triple-integrals-2': 'kolay',
    'triple-integrals-3': 'orta',
    'triple-integrals-4': 'kolay',
    'triple-integrals-5': 'zor',

    // line-integrals (5)
    'line-integrals-1': 'orta',
    'line-integrals-2': 'orta',
    'line-integrals-3': 'kolay',
    'line-integrals-4': 'zor',
    'line-integrals-5': 'kolay'
  };

  // 2. Her modül için 6 yeni seviyelendirilmiş soru (2 kolay + 2 orta + 2 zor = 60 yeni soru)
  const newQuestionsByModule = {
    polar: [
      {
        id: 'polar-k1',
        difficulty: 'kolay',
        question: 'Kartezyen koordinatları (−3, −3) olan noktanın r > 0 ve 0 ≤ θ < 2π koşulunu sağlayan kutupsal temsili hangisidir?',
        options: ['(3√2, π/4)', '(3√2, 3π/4)', '(3√2, 5π/4)', '(6, 5π/4)'],
        correctIndex: 2,
        explanation: 'r = √((−3)² + (−3)²) = √18 = 3√2 bulunur. Nokta III. bölgede (x < 0, y < 0) olduğundan tan θ = 1 açısı π/4 değil π + π/4 = 5π/4 seçilir.'
      },
      {
        id: 'polar-k2',
        difficulty: 'kolay',
        question: 'Kutupsal düzlemde θ = π/3 (r ∈ ℝ) denkleminin xy düzlemindeki Kartezyen karşılığı hangisidir?',
        options: ['y = √3 x doğrusu', 'y = (√3/3) x doğrusu', 'Merkezi orijinde olan çember', 'x = √3 düşey doğrusu'],
        correctIndex: 0,
        explanation: 'Sabit θ = π/3 açısı ve r ∈ ℝ koşulu orijinden geçen ve eğimi tan(π/3) = √3 olan y = √3 x doğrusunun tamamını verir.'
      },
      {
        id: 'polar-o1',
        difficulty: 'orta',
        question: 'r = e^θ logaritmik spiralinin 0 ≤ θ ≤ ln 2 aralığındaki yay uzunluğu kaçtır?',
        options: ['1', '√2', '2√2', '√2 ln 2'],
        correctIndex: 1,
        explanation: 'r′ = e^θ olduğundan √(r² + (r′)²) = √(2e^(2θ)) = √2 e^θ olur. [0, ln 2] üzerinde integral √2[e^θ]₀^(ln 2) = √2(2 − 1) = √2 verir.'
      },
      {
        id: 'polar-o2',
        difficulty: 'orta',
        question: 'r = 2 cos(3θ) üç yapraklı gül eğrisinin yalnızca BİR yaprağının sınırladığı alan kaçtır?',
        options: ['π/6', 'π/2', 'π', 'π/3'],
        correctIndex: 3,
        explanation: 'Sağdaki tek yaprak −π/6 ≤ θ ≤ π/6 aralığında taranır. A = (1/2) ∫[−π/6, π/6] 4 cos²(3θ) dθ = ∫[−π/6, π/6] (1 + cos 6θ) dθ = π/3 bulunur.'
      },
      {
        id: 'polar-z1',
        difficulty: 'zor',
        question: 'r = 1 − cos θ ve r = 1 + cos θ kardiyoidlerinin xy düzleminde toplam kaç kesişim noktası vardır?',
        options: [
          '1 (yalnızca orijin)',
          '2 (yalnızca (0,1) ve (0,−1))',
          '3 ((0,1), (0,−1) ve farklı açılarda ulaşılan orijin)',
          '4 (her bölgede birer nokta)'
        ],
        correctIndex: 2,
        explanation: 'Eşitlik 1 − cos θ = 1 + cos θ çözüldüğünde cos θ = 0 ⇒ (0,1) ve (0,−1) bulunur. İlk eğri θ = 0’da, ikinci eğri θ = π’de r = 0’dan geçtiği için orijin (0,0) üçüncü (gizli) kesişim noktasıdır.'
      },
      {
        id: 'polar-z2',
        difficulty: 'zor',
        question: 'r = 2 − 2 cos θ kardiyoidinin yatay teğete (dy/dx = 0, dx/dθ ≠ 0) sahip olduğu noktalar hangi θ ∈ (0, 2π) açılarında oluşur?',
        options: ['θ = 2π/3 ve θ = 4π/3', 'θ = π/3 ve θ = 5π/3', 'θ = π/2 ve θ = 3π/2', 'θ = 0 ve θ = π'],
        correctIndex: 0,
        explanation: 'y = (2 − 2 cos θ) sin θ için dy/dθ = −2(2 cos θ + 1)(cos θ − 1) = 0 elde edilir. θ = 0 noktasında dx/dθ = 0 olup sivri uç vardır; cos θ = −1/2 veren θ = 2π/3 ve θ = 4π/3 açılarında dx/dθ ≠ 0 olduğundan teğet yataydır.'
      }
    ],

    vectors: [
      {
        id: 'vectors-k1',
        difficulty: 'kolay',
        question: 'u = (3, −4, 0) vektörüyle aynı yönlü birim vektör hangisidir?',
        options: ['(3/7, −4/7, 0)', '(3/5, −4/5, 0)', '(−3/5, 4/5, 0)', '(1, −1, 0)'],
        correctIndex: 1,
        explanation: '‖u‖ = √(3² + (−4)² + 0²) = 5 olduğundan aynı yönlü birim vektör u / ‖u‖ = (3/5, −4/5, 0) olur.'
      },
      {
        id: 'vectors-k2',
        difficulty: 'kolay',
        question: 'u = (1, 0, 2) ve v = (0, 3, 1) vektörlerinin vektörel çarpımı u × v nedir?',
        options: ['(−6, 1, 3)', '(6, −1, −3)', '(−6, −1, −3)', '(−6, −1, 3)'],
        correctIndex: 3,
        explanation: 'u × v = (0·1 − 2·3, −(1·1 − 2·0), 1·3 − 0·0) = (−6, −1, 3). Diklik kontrolü: u·(−6,−1,3) = 0 ve v·(−6,−1,3) = 0.'
      },
      {
        id: 'vectors-o1',
        difficulty: 'orta',
        question: 'x + y − z = 4 ve 2x − y + z = 5 düzlemlerinin kesişim doğrusunun bir doğrultu vektörü hangisidir?',
        options: ['(0, 1, 1)', '(1, 0, 1)', '(3, −1, 0)', '(0, 1, −1)'],
        correctIndex: 0,
        explanation: 'Normaller n₁ = (1, 1, −1) ve n₂ = (2, −1, 1) için kesişim doğrultusu n₁ × n₂ = (0, −3, −3) olur; bu vektör (0, 1, 1) ile paraleldir.'
      },
      {
        id: 'vectors-o2',
        difficulty: 'orta',
        question: 'Köşeleri P(1, 0, 0), Q(1, 2, 1) ve R(3, 0, 2) olan PQR üçgeninin alanı kaç birim²’dir?',
        options: ['6', '2√5', '3', '3/2'],
        correctIndex: 2,
        explanation: 'PQ = (0, 2, 1) ve PR = (2, 0, 2) için PQ × PR = (4, 2, −4) bulunur. Normu √(16 + 4 + 16) = 6 olduğundan üçgenin alanı (1/2)·6 = 3 birim²’dir.'
      },
      {
        id: 'vectors-z1',
        difficulty: 'zor',
        question: 'L₁: r₁(t) = (1, 0, 0) + t(1, 1, 0) ve L₂: r₂(s) = (0, 0, 2) + s(0, 1, 1) aykırı doğruları arasındaki en kısa uzaklık kaçtır?',
        options: ['2/√3', '√3/3', '√3', '2'],
        correctIndex: 1,
        explanation: 'Ortak dik yön n = d₁ × d₂ = (1, 1, 0) × (0, 1, 1) = (1, −1, 1) ve ‖n‖ = √3. P₁P₂ = (−1, 0, 2) olduğundan d = |P₁P₂ · n| / ‖n‖ = |−1 + 0 + 2| / √3 = 1/√3 = √3/3.'
      },
      {
        id: 'vectors-z2',
        difficulty: 'zor',
        question: 'r(t) = (e^t cos t, e^t sin t, e^t) uzay eğrisinde hız r′(t) ile ivme r″(t) vektörlerinin iç çarpımı r′(t) · r″(t) aşağıdakilerden hangisidir?',
        options: ['0', 'e^(2t)', '2 e^(2t)', '3 e^(2t)'],
        correctIndex: 3,
        explanation: 'r′(t) = e^t(cos t − sin t, sin t + cos t, 1) için ‖r′(t)‖² = 3e^(2t) bulunur. (d/dt)‖r′(t)‖² = 2 r′(t)·r″(t) özdeşliğinden 2 r′·r″ = 6e^(2t) ⇒ r′(t)·r″(t) = 3e^(2t) elde edilir.'
      }
    ],

    limits: [
      {
        id: 'limits-k1',
        difficulty: 'kolay',
        question: 'f(x,y) = √(y − x²) fonksiyonunun doğal tanım kümesi hangisidir?',
        options: ['y ≥ x² (sınır parabolü dâhil)', 'y > x² (sınır parabolü hariç)', 'y ≤ x²', 'x² + y² ≥ 0'],
        correctIndex: 0,
        explanation: 'Karekök içi negatif olamayacağından y − x² ≥ 0, yani y ≥ x² (parabol sınırı dâhil olmak üzere üst bölgesi) gerekir.'
      },
      {
        id: 'limits-k2',
        difficulty: 'kolay',
        question: 'f(x,y) = x² + 4y² fonksiyonunun k = 4 için seviye eğrisi hangi geometrik şekildir?',
        options: ['Yarıçapı 2 olan çember', 'y = x² parabolü', 'Yarı eksenleri 2 ve 1 olan elips', 'İki kesişen doğru'],
        correctIndex: 2,
        explanation: 'x² + 4y² = 4 denklemi 4’e bölündüğünde x²/4 + y²/1 = 1 elde edilir; bu merkezi orijinde, yarı eksenleri 2 ve 1 olan bir elipstir.'
      },
      {
        id: 'limits-o1',
        difficulty: 'orta',
        question: 'lim[(x,y)→(0,0)] sin(x² + y²) / (x² + y²) limitinin değeri nedir?',
        options: ['0', '1', '2', 'Limit yoktur'],
        correctIndex: 1,
        explanation: 'u = x² + y² değişken dönüşümüyle (x,y) → (0,0) iken u → 0⁺ olur ve temel tek değişkenli limit lim[u→0⁺] (sin u)/u = 1 bulunur.'
      },
      {
        id: 'limits-o2',
        difficulty: 'orta',
        question: 'f(x,y) = (x² − y²) / (x² + y²) fonksiyonu için (x,y) → (0,0) limiti hakkında ne söylenebilir?',
        options: [
          'Limit 0’dır',
          'Limit 1’dir',
          'Limit −1’dir',
          'x ve y eksenleri farklı sonuç verdiğinden limit yoktur'
        ],
        correctIndex: 3,
        explanation: 'y = 0 (x ekseni) boyunca f(x,0) = x²/x² = 1; x = 0 (y ekseni) boyunca f(0,y) = −y²/y² = −1 çıkar. İki yol farklı sonuç verdiğinden limit yoktur.'
      },
      {
        id: 'limits-z1',
        difficulty: 'zor',
        question: 'f(x,y) = (x² y) / (x⁴ + y²) fonksiyonu için tüm doğrusal y = mx yolları boyunca (x,y) → (0,0) limiti 0 çıkar. Buna göre orijindeki gerçek limit nedir?',
        options: [
          'Tüm doğrusal yollar 0 verdiğinden limit 0’dır',
          'Sıkıştırma teoremiyle limit 1/2’dir',
          'y = x² parabolü boyunca 1/2 çıktığından limit yoktur',
          'Kutupsal dönüşümle limit ∞’dur'
        ],
        correctIndex: 2,
        explanation: 'Doğrusal yollarda 0 çıkması varlık kanıtı değildir. y = x² parabolik yolu seçildiğinde f(x, x²) = x⁴ / (2x⁴) = 1/2 ≠ 0 elde edilir; dolayısıyla limit yoktur.'
      },
      {
        id: 'limits-z2',
        difficulty: 'zor',
        question: 'f(x,y) = (x² y) / (x² + y⁴) fonksiyonu için (x,y) → (0,0) limiti hakkında hangisi doğrudur?',
        options: [
          '0 ≤ x²/(x² + y⁴) ≤ 1 olduğundan |f(x,y)| ≤ |y| elde edilir ve limit 0’dır',
          'x = y² yolu boyunca 1/2 çıktığından limit yoktur',
          'Payın derecesi 3, paydanın derecesi 4 olduğundan limit ∞’dur',
          'Yalnız y = 0 boyunca tanımlı olduğundan limit incelenemez'
        ],
        correctIndex: 0,
        explanation: '(x,y) ≠ (0,0) için x² ≥ 0 ve y⁴ ≥ 0 olduğundan 0 ≤ x²/(x² + y⁴) ≤ 1 kesri daima sınırlıdır. Bu nedenle 0 ≤ |f(x,y)| ≤ |y| → 0 olup sıkıştırma teoremiyle limit 0’dır.'
      }
    ],

    partials: [
      {
        id: 'partials-k1',
        difficulty: 'kolay',
        question: 'f(x,y) = e^(2x) cos(3y) fonksiyonunun (0, 0) noktasındaki fᵧ(0, 0) kısmi türevi kaçtır?',
        options: ['2', '−3', '3', '0'],
        correctIndex: 3,
        explanation: 'x sabit tutulup y’ye göre türev alındığında fᵧ(x,y) = −3 e^(2x) sin(3y) olur. (0,0) noktasında sin 0 = 0 olduğundan fᵧ(0,0) = 0’dır.'
      },
      {
        id: 'partials-k2',
        difficulty: 'kolay',
        question: 'f(x,y) = x⁴ − 3x²y + 5y³ fonksiyonu için fₓₓ(x,y) aşağıdakilerden hangisidir?',
        options: ['12x² − 3y', '12x² − 6y', '4x³ − 6xy', '12x² + 30y'],
        correctIndex: 1,
        explanation: 'İlk türev fₓ = 4x³ − 6xy’dir. Tekrar x’e göre kısmi türev alındığında fₓₓ = 12x² − 6y elde edilir.'
      },
      {
        id: 'partials-o1',
        difficulty: 'orta',
        question: 'z = x²y − y³ fonksiyonunda x = 2s + t ve y = s − t ise s = 1, t = 0 noktasında ∂z/∂t kaçtır?',
        options: ['3', '5', '9', '−3'],
        correctIndex: 0,
        explanation: 's = 1, t = 0 için x = 2, y = 1. zₓ = 2xy = 4, zᵧ = x² − 3y² = 1, ∂x/∂t = 1 ve ∂y/∂t = −1 olduğundan ∂z/∂t = 4·1 + 1·(−1) = 3 bulunur.'
      },
      {
        id: 'partials-o2',
        difficulty: 'orta',
        question: 'x²y + 2yz² + xz = 4 kapalı denkleminin (1, 1, 1) noktası civarında tanımladığı z(x,y) için ∂z/∂x kaçtır?',
        options: ['3/5', '−5/3', '−3/5', '5/3'],
        correctIndex: 2,
        explanation: 'F(x,y,z) = x²y + 2yz² + xz − 4 = 0 için (1,1,1)’de Fₓ = 2xy + z = 3 ve F_z = 4yz + x = 5’tir. Kapalı türev formülünden ∂z/∂x = −Fₓ/F_z = −3/5 elde edilir.'
      },
      {
        id: 'partials-z1',
        difficulty: 'zor',
        question: 'f(x,y) = √|xy| fonksiyonunun (0, 0) noktasındaki davranışıyla ilgili hangisi doğrudur?',
        options: [
          'Sürekli ve kısmi türevleri var olduğundan (0,0)’da diferansiyellenebilirdir',
          '(0,0)’da süreklidir ve fₓ(0,0) = fᵧ(0,0) = 0’dır, ancak diferansiyellenebilir değildir',
          '(0,0)’da süreksizdir ve kısmi türevleri yoktur',
          'fₓ(0,0) = 1/2 ve fᵧ(0,0) = 1/2 olup diferansiyellenebilirdir'
        ],
        correctIndex: 1,
        explanation: '0 ≤ √|xy| ≤ √((x²+y²)/2) → 0 olduğundan süreklidir ve eksenlerde f = 0 olduğu için fₓ(0,0) = fᵧ(0,0) = 0’dır. Ancak y = x (x > 0) boyunca |f(x,y) − 0|/√(x²+y²) = 1/√2 ≠ 0 kaldığından diferansiyellenebilir değildir.'
      },
      {
        id: 'partials-z2',
        difficulty: 'zor',
        question: 'w = f(x − y, y − z, z − x) (f sürekli türevlenebilir) fonksiyonu için ∂w/∂x + ∂w/∂y + ∂w/∂z toplamı daima kaça eşittir?',
        options: ['f_u + f_v + f_s', '3(f_u + f_v + f_s)', '1', '0'],
        correctIndex: 3,
        explanation: 'u = x − y, v = y − z, s = z − x yazılırsa zincir kuralıyla wₓ = f_u − f_s, wᵧ = −f_u + f_v ve w_z = −f_v + f_s olur; üçünün toplamı özdeş olarak 0’dır.'
      }
    ],

    gradient: [
      {
        id: 'gradient-k1',
        difficulty: 'kolay',
        question: 'f(x,y,z) = x²y − 3xz + y³ fonksiyonunun (1, 2, −1) noktasındaki ∇f gradyan vektörü hangisidir?',
        options: ['(1, 13, −3)', '(7, 7, −3)', '(7, 13, −3)', '(7, 13, 3)'],
        correctIndex: 2,
        explanation: '∇f = (2xy − 3z, x² + 3y², −3x). (1, 2, −1) yerleştirildiğinde (4 − (−3), 1 + 12, −3) = (7, 13, −3) elde edilir.'
      },
      {
        id: 'gradient-k2',
        difficulty: 'kolay',
        question: 'f(x,y) fonksiyonunun P noktasındaki gradyanı ∇f(P) = (6, −8) ise, f’nin P noktasında en hızlı AZALDIĞI birim yön ve bu yöndeki değişim hızı nedir?',
        options: [
          'u = (−3/5, 4/5) ve değişim hızı −10',
          'u = (3/5, −4/5) ve değişim hızı 10',
          'u = (−6, 8) ve değişim hızı −10',
          'u = (4/5, 3/5) ve değişim hızı 0'
        ],
        correctIndex: 0,
        explanation: '‖∇f(P)‖ = √(36 + 64) = 10’dur. En hızlı azalış −∇f yönünde olup birim vektör u = (−6, 8)/10 = (−3/5, 4/5) ve değişim hızı −‖∇f‖ = −10 olur.'
      },
      {
        id: 'gradient-o1',
        difficulty: 'orta',
        question: 'f(x,y) = x e^(xy) fonksiyonunun P(1, 0) noktasında v = (3, −4) yönündeki yönlü türevi D_u f(1, 0) kaçtır?',
        options: ['−1', '−1/5', '1/5', '7/5'],
        correctIndex: 1,
        explanation: 'fₓ = (1 + xy)e^(xy) ⇒ fₓ(1,0) = 1 ve fᵧ = x²e^(xy) ⇒ fᵧ(1,0) = 1, yani ∇f(1,0) = (1,1). Birim yön u = (3/5, −4/5) ile D_u f = 1·(3/5) + 1·(−4/5) = −1/5.'
      },
      {
        id: 'gradient-o2',
        difficulty: 'orta',
        question: 'x² + 2y² + 3z² = 6 elipsoidinin (1, 1, 1) noktasındaki teğet düzleminin denklemi hangisidir?',
        options: ['2x + 4y + 6z = 6', 'x + y + z = 3', 'x + 2y + 3z = 0', 'x + 2y + 3z = 6'],
        correctIndex: 3,
        explanation: 'F = x² + 2y² + 3z² için ∇F(1,1,1) = (2, 4, 6) = 2(1, 2, 3) normal vektördür. Teğet düzlem 1(x−1) + 2(y−1) + 3(z−1) = 0 ⇔ x + 2y + 3z = 6 olur.'
      },
      {
        id: 'gradient-z1',
        difficulty: 'zor',
        question: 'x² + y² + z² = 6 küresi ile z = x² + y² paraboloidinin kesişim eğrisine P(1, 1, 2) noktasında teğet olan bir doğrultu vektörü hangisidir?',
        options: ['(−1, 1, 0)', '(1, 1, 0)', '(2, 2, 3)', '(0, 0, 1)'],
        correctIndex: 0,
        explanation: 'F = x² + y² + z² − 6 ve G = x² + y² − z için P(1,1,2)’de ∇F = (2,2,4) ve ∇G = (2,2,−1). Kesişim eğrisinin teğet yönü ∇F × ∇G = (−10, 10, 0) olup (−1, 1, 0) ile paraleldir.'
      },
      {
        id: 'gradient-z2',
        difficulty: 'zor',
        question: 'Diferansiyellenebilir f(x,y) fonksiyonunun (0, 0) noktasında u = (1, 0) yönündeki yönlü türevi 3, w = (3/5, 4/5) yönündeki yönlü türevi 5 ise ‖∇f(0, 0)‖ kaçtır?',
        options: ['√34', '8', '5', '4'],
        correctIndex: 2,
        explanation: 'D_u f = fₓ(0,0) = 3 ve D_w f = (3/5)fₓ + (4/5)fᵧ = 5 eşitliğinden 9/5 + (4/5)fᵧ = 5 ⇒ fᵧ(0,0) = 4 bulunur. Dolayısıyla ∇f(0,0) = (3,4) ve ‖∇f(0,0)‖ = √(3²+4²) = 5’tir.'
      }
    ],

    extrema: [
      {
        id: 'extrema-k1',
        difficulty: 'kolay',
        question: 'f(x,y) = −x² − 3y² + 4x + 6y − 1 fonksiyonunun tek kritik noktası olan (2, 1) noktası ne tür bir noktadır?',
        options: ['Yerel minimum', 'Yerel maksimum', 'Eyer noktası', 'Test sonuçsuz (D = 0)'],
        correctIndex: 1,
        explanation: 'fₓₓ = −2, fᵧᵧ = −6 ve fₓᵧ = 0 olduğundan D = (−2)(−6) − 0 = 12 > 0 ve fₓₓ = −2 < 0’dır; bu nedenle (2, 1) yerel maksimumdur.'
      },
      {
        id: 'extrema-k2',
        difficulty: 'kolay',
        question: 'g(x,y) = c kısıtı altında f(x,y) fonksiyonunun Lagrange çarpanı koşulu ∇f = λ∇g geometrik olarak ne ifade eder?',
        options: [
          '∇f ile ∇g birbirine diktir',
          'f ile g aynı sabit değere eşittir',
          'Kısıt eğrisinin eğimi sıfırdır',
          'f’nin seviye eğrisi ile g(x,y) = c kısıt eğrisi o noktada birbirine teğettir'
        ],
        correctIndex: 3,
        explanation: 'Gradyanlar ilgili seviye eğrilerine diktir. ∇f ile ∇g’nin paralel olması, f(x,y) = k seviye eğrisi ile g(x,y) = c kısıt eğrisinin aynı teğet doğrusunu paylaştığını (birbirine teğet olduğunu) gösterir.'
      },
      {
        id: 'extrema-o1',
        difficulty: 'orta',
        question: 'f(x,y) = x³ + y³ − 3xy fonksiyonunun kaç tane kritik noktası vardır ve bunların türleri nedir?',
        options: [
          '2 kritik nokta: (0,0) eyer, (1,1) yerel minimum',
          '2 kritik nokta: ikisi de yerel minimum',
          '1 kritik nokta: (0,0) eyer',
          '2 kritik nokta: (0,0) yerel maksimum, (1,1) eyer'
        ],
        correctIndex: 0,
        explanation: '3x² − 3y = 0 ve 3y² − 3x = 0 sisteminden (0,0) ve (1,1) bulunur. D = 36xy − 9 değeri (0,0)’da −9 < 0 (eyer), (1,1)’de 27 > 0 ve fₓₓ = 6 > 0 (yerel minimum) verir.'
      },
      {
        id: 'extrema-o2',
        difficulty: 'orta',
        question: 'f(x,y) = x² + 2y² fonksiyonunun x² + y² = 1 birim çemberi üzerindeki mutlak maksimum ve minimum değerleri nedir?',
        options: ['Min = 0, Max = 2', 'Min = 1, Max = 3', 'Min = 1, Max = 2', 'Min = −1, Max = 2'],
        correctIndex: 2,
        explanation: 'Çember üzerinde x² + y² = 1 olduğundan f(x,y) = 1 + y² yazılır. 0 ≤ y² ≤ 1 aralığında mutlak minimum (±1, 0)’da 1, mutlak maksimum (0, ±1)’de 2 bulunur.'
      },
      {
        id: 'extrema-z1',
        difficulty: 'zor',
        question: 'f(x,y) = x⁴ + y⁴ − 2x²y² = (x² − y²)² fonksiyonunun (0, 0) kritik noktasında ikinci türev testi D = 0 verir. Doğrudan işaret analizi ne gösterir?',
        options: [
          'D = 0 çıktığından (0,0)’da ekstremum yoktur',
          '(0,0) bir eyer noktasıdır',
          '(0,0) bir yerel maksimumdur',
          'Her (x,y) için f(x,y) ≥ 0 = f(0,0) olduğundan (0,0) yerel ve mutlak minimumdur'
        ],
        correctIndex: 3,
        explanation: 'D = 0 olduğunda ikinci türev testi sonuçsuzdur; ekstremum yok demek değildir. f(x,y) = (x² − y²)² ≥ 0 = f(0,0) tüm ℝ²’de geçerli olduğundan orijin yerel ve mutlak minimumdur.'
      },
      {
        id: 'extrema-z2',
        difficulty: 'zor',
        question: 'İki kısıtlı Lagrange probleminde g(x,y,z) = c₁ ve h(x,y,z) = c₂ yüzeylerinin kesişim eğrisi üzerinde f(x,y,z)’nin ekstremumu aranırken (∇g × ∇h ≠ 0) gerekli vektör koşulu hangisidir?',
        options: [
          '∇f = λ(∇g × ∇h)',
          '∇f = λ∇g + μ∇h ve g = c₁, h = c₂',
          '∇f · (∇g + ∇h) = 0',
          '∇f = λ∇g ve ∇h = 0'
        ],
        correctIndex: 1,
        explanation: 'Kesişim eğrisinin teğetine dik olan ∇f vektörü, normal düzlemi geren ∇g ve ∇h vektörlerinin doğrusal bileşimi olmalıdır: ∇f = λ∇g + μ∇h (iki kısıt denklemiyle birlikte).'
      }
    ],

    'double-integrals': [
      {
        id: 'double-integrals-k1',
        difficulty: 'kolay',
        question: 'R = [0, 2] × [0, π/2] dikdörtgeni üzerinde ∬_R x cos y dA integralinin değeri kaçtır?',
        options: ['2', '4', 'π', '0'],
        correctIndex: 0,
        explanation: 'Bölge dikdörtgen ve integrand ayrılabilir olduğundan (∫[0,2] x dx)(∫[0,π/2] cos y dy) = [x²/2]₀² · [sin y]₀^(π/2) = 2 · 1 = 2 bulunur.'
      },
      {
        id: 'double-integrals-k2',
        difficulty: 'kolay',
        question: 'D bölgesi 0 ≤ x ≤ 3 ve 0 ≤ y ≤ 2x eşitsizlikleriyle tanımlı bir üçgendir. ∬_D 1 dA değeri kaçtır?',
        options: ['6', '18', '9', '9/2'],
        correctIndex: 2,
        explanation: '∬_D 1 dA doğrudan D üçgeninin alanıdır: ∫[0,3] ∫[0,2x] 1 dy dx = ∫[0,3] 2x dx = [x²]₀³ = 9.'
      },
      {
        id: 'double-integrals-o1',
        difficulty: 'orta',
        question: '∫[0, 1] ∫[√y, 1] √(x³ + 1) dx dy integralinin sırası dy dx olarak değiştirilip hesaplandığında değeri kaç olur?',
        options: ['(2/3)(2√2 − 1)', '(1/3)(2√2 − 1)', '(2/9)(√2 − 1)', '(2/9)(2√2 − 1)'],
        correctIndex: 3,
        explanation: '0 ≤ y ≤ 1, √y ≤ x ≤ 1 bölgesi dy dx sırasında 0 ≤ x ≤ 1, 0 ≤ y ≤ x² olur. ∫[0,1] x²√(x³+1) dx integralinde u = x³+1 ile (1/3)·(2/3)[u^(3/2)]₁² = (2/9)(2√2 − 1) bulunur.'
      },
      {
        id: 'double-integrals-o2',
        difficulty: 'orta',
        question: 'z = 12 − 3x − 4y düzleminin birinci sekizlide (x ≥ 0, y ≥ 0, z ≥ 0) sınırladığı dörtyüzlünün hacmi kaçtır?',
        options: ['12', '24', '36', '48'],
        correctIndex: 1,
        explanation: 'Düzlem eksenleri x = 4, y = 3 ve z = 12 noktalarında keser. Taban üçgeni üzerinde ∬_R (12 − 3x − 4y) dA = (1/6)·4·3·12 = 24 birim³ bulunur.'
      },
      {
        id: 'double-integrals-z1',
        difficulty: 'zor',
        question: 'I = ∫[0, 1] ∫[0, y] f(x,y) dx dy + ∫[1, 2] ∫[0, 2−y] f(x,y) dx dy toplamı, integrasyon sırası dy dx yapıldığında tek bir yinelenen integral olarak hangisine eşittir?',
        options: [
          '∫[0, 2] ∫[x, 2−x] f(x,y) dy dx',
          '∫[0, 1] ∫[0, 2−x] f(x,y) dy dx',
          '∫[0, 1] ∫[x, 2−x] f(x,y) dy dx',
          '∫[0, 1] ∫[2−x, x] f(x,y) dy dx'
        ],
        correctIndex: 2,
        explanation: 'İki parça birleştiğinde köşeleri (0,0), (1,1) ve (0,2) olan üçgeni verir. Dikey taramada 0 ≤ x ≤ 1 sabit aralığı için y altta y = x doğrusundan üstte y = 2 − x doğrusuna çıkar.'
      },
      {
        id: 'double-integrals-z2',
        difficulty: 'zor',
        question: 'x = u² − v² ve y = 2uv dönüşümünün Jakobiyen determinantı J(u,v) = ∂(x,y)/∂(u,v) aşağıdakilerden hangisidir?',
        options: ['4(u² + v²)', '4(u² − v²)', '2(u² + v²)', '4uv'],
        correctIndex: 0,
        explanation: 'x_u = 2u, x_v = −2v, y_u = 2v ve y_v = 2u olduğundan J(u,v) = (2u)(2u) − (−2v)(2v) = 4u² + 4v² = 4(u² + v²) elde edilir.'
      }
    ],

    'polar-jacobian': [
      {
        id: 'polar-jacobian-k1',
        difficulty: 'kolay',
        question: '1 ≤ x² + y² ≤ 9 halkası üzerinde ∬_R (1 / √(x² + y²)) dA integralinin değeri kaçtır?',
        options: ['2π', '8π', '2π ln 3', '4π'],
        correctIndex: 3,
        explanation: 'Kutupsal koordinatlarda 1 ≤ r ≤ 3 ve 0 ≤ θ ≤ 2π. (1/r)·r dr dθ = dr dθ sadeleşmesiyle integral ∫[0,2π] ∫[1,3] 1 dr dθ = 2π·(3 − 1) = 4π bulunur.'
      },
      {
        id: 'polar-jacobian-k2',
        difficulty: 'kolay',
        question: 'D = {(x,y) : x² + y² ≤ 16, y ≥ 0} üst yarım diski üzerinde ∬_D (x² + y²) dA integralini veren kutupsal integral hangisidir?',
        options: [
          '∫[0, π] ∫[0, 4] r² dr dθ',
          '∫[0, π] ∫[0, 4] r³ dr dθ',
          '∫[0, 2π] ∫[0, 4] r³ dr dθ',
          '∫[0, π] ∫[0, 16] r³ dr dθ'
        ],
        correctIndex: 1,
        explanation: 'Üst yarım diskte 0 ≤ θ ≤ π ve 0 ≤ r ≤ 4’tür. İntegrand x² + y² = r² ifadesi alan elemanı r dr dθ ile çarpıldığında r³ dr dθ elde edilir.'
      },
      {
        id: 'polar-jacobian-o1',
        difficulty: 'orta',
        question: '∫[0, 1] ∫[0, √(1−x²)] (x² + y²)^(3/2) dy dx integralinin değeri kaçtır?',
        options: ['π/10', 'π/8', 'π/5', '2π/5'],
        correctIndex: 0,
        explanation: 'Bölge I. bölgedeki birim çeyrek disktir (0 ≤ θ ≤ π/2, 0 ≤ r ≤ 1). (r³)·r dr dθ = r⁴ dr dθ integre edildiğinde (π/2)·(1/5) = π/10 elde edilir.'
      },
      {
        id: 'polar-jacobian-o2',
        difficulty: 'orta',
        question: 'x²/9 + y²/4 ≤ 1 elipsi üzerinde ∬_R 1 dA alanını bulmak için x = 3u, y = 2v dönüşümü yapıldığında |∂(x,y)/∂(u,v)| çarpanı ve alan kaç olur?',
        options: ['|J| = 5 ve Alan = 5π', '|J| = 1/6 ve Alan = π/6', '|J| = 6 ve Alan = 6π', '|J| = 36 ve Alan = 36π'],
        correctIndex: 2,
        explanation: '∂(x,y)/∂(u,v) = 3·2 − 0 = 6 olduğundan |J| = 6’dır. Yeni bölge u² + v² ≤ 1 birim diski (alanı π) olup elipsin alanı 6π bulunur.'
      },
      {
        id: 'polar-jacobian-z1',
        difficulty: 'zor',
        question: 'I. bölgede (x > 0, y > 0) u = xy ve v = y/x dönüşümü için dx dy alan elemanındaki |∂(x,y)/∂(u,v)| Jakobiyen çarpanı u ve v cinsinden hangisidir?',
        options: ['2v', '1/(2v)', '1/(2u)', '1/(2uv)'],
        correctIndex: 1,
        explanation: 'Ters Jakobiyen ∂(u,v)/∂(x,y) = uₓvᵧ − uᵧvₓ = y(1/x) − x(−y/x²) = 2y/x = 2v bulunur. Dolayısıyla |∂(x,y)/∂(u,v)| = 1/|2v| = 1/(2v) olur.'
      },
      {
        id: 'polar-jacobian-z2',
        difficulty: 'zor',
        question: 'R = {(x,y) : x² + y² ≤ 2y, x ≥ 0} sağ yarım diski üzerinde ∬_R x dA integralinin değeri kaçtır?',
        options: ['4/3', 'π/2', '1/3', '2/3'],
        correctIndex: 3,
        explanation: 'Kutupsalda 0 ≤ θ ≤ π/2 ve 0 ≤ r ≤ 2 sin θ. ∫[0,π/2] ∫[0, 2 sin θ] r² cos θ dr dθ = (8/3) ∫[0,π/2] sin³θ cos θ dθ = (8/3)·(1/4) = 2/3 bulunur.'
      }
    ],

    'triple-integrals': [
      {
        id: 'triple-integrals-k1',
        difficulty: 'kolay',
        question: 'E = [0, 2] × [−1, 1] × [0, 3] dikdörtgenler prizması üzerinde ∭_E (x + z) dV integralinin değeri kaçtır?',
        options: ['15', '30', '24', '36'],
        correctIndex: 1,
        explanation: 'İçten dışa: ∫[0,3] (x + z) dz = 3x + 9/2; y ∈ [−1,1] üzerinde 2 ile çarpılır (6x + 9); x ∈ [0,2] üzerinde [3x² + 9x]₀² = 12 + 18 = 30 elde edilir.'
      },
      {
        id: 'triple-integrals-k2',
        difficulty: 'kolay',
        question: 'Thomas konvansiyonunda küresel koordinatların (ρ, φ, θ) hacim elemanı dV aşağıdakilerden hangisidir?',
        options: ['ρ² sin φ dρ dφ dθ', 'ρ² cos φ dρ dφ dθ', 'ρ sin φ dρ dφ dθ', 'ρ² sin²φ dρ dφ dθ'],
        correctIndex: 0,
        explanation: 'x = ρ sin φ cos θ, y = ρ sin φ sin θ, z = ρ cos φ dönüşümünün Jakobiyeni |J| = ρ² sin φ olduğundan hacim elemanı dV = ρ² sin φ dρ dφ dθ olur.'
      },
      {
        id: 'triple-integrals-o1',
        difficulty: 'orta',
        question: 'x² + y² ≤ 9 ve 0 ≤ z ≤ 4 silindiri üzerinde ∭_E (x² + y²) dV integralinin değeri kaçtır?',
        options: ['81π', '108π', '162π', '324π'],
        correctIndex: 2,
        explanation: 'Silindirik koordinatlarda 0 ≤ θ ≤ 2π, 0 ≤ r ≤ 3, 0 ≤ z ≤ 4 ve integrand r²·r = r³’tür. Sonuç 2π · 4 · [r⁴/4]₀³ = 8π · (81/4) = 162π bulunur.'
      },
      {
        id: 'triple-integrals-o2',
        difficulty: 'orta',
        question: 'x² + y² + z² = 4z küresinin Thomas konvansiyonunda küresel koordinatlardaki denklemi hangisidir?',
        options: ['ρ = 4 sin φ', 'ρ = 2 cos φ', 'ρ = 4 cos θ', 'ρ = 4 cos φ'],
        correctIndex: 3,
        explanation: 'x² + y² + z² = ρ² ve z = ρ cos φ yerine yazıldığında ρ² = 4ρ cos φ elde edilir; orijin de φ = π/2 ile dâhil olduğundan denklem ρ = 4 cos φ (0 ≤ φ ≤ π/2) olur.'
      },
      {
        id: 'triple-integrals-z1',
        difficulty: 'zor',
        question: 'E = {(x,y,z) : 0 ≤ z ≤ x² + y², x² + y² ≤ 2y} bölgesinin hacmi silindirik koordinatlarda kaçtır?',
        options: ['3π/2', '3π/4', 'π', '2π'],
        correctIndex: 0,
        explanation: 'Taban 0 ≤ θ ≤ π, 0 ≤ r ≤ 2 sin θ ve 0 ≤ z ≤ r². V = ∫[0,π] ∫[0, 2 sin θ] r³ dr dθ = 4 ∫[0,π] sin⁴θ dθ = 4·(3π/8) = 3π/2 bulunur.'
      },
      {
        id: 'triple-integrals-z2',
        difficulty: 'zor',
        question: '∫[0, 1] ∫[0, √(1−x²)] ∫[√(x²+y²), √(2−x²−y²)] z dz dy dx integralinin küresel koordinatlardaki (Thomas konvansiyonu) eşdeğeri hangisidir?',
        options: [
          '∫[0, 2π] ∫[0, π/4] ∫[0, √2] ρ³ sin φ cos φ dρ dφ dθ',
          '∫[0, π/2] ∫[0, π/4] ∫[0, 2] ρ³ sin φ cos φ dρ dφ dθ',
          '∫[0, π/2] ∫[0, π/4] ∫[0, √2] ρ³ sin φ cos φ dρ dφ dθ',
          '∫[0, π/2] ∫[π/4, π/2] ∫[0, √2] ρ² sin φ cos φ dρ dφ dθ'
        ],
        correctIndex: 2,
        explanation: 'x, y ≥ 0 olduğundan 0 ≤ θ ≤ π/2; z ≥ √(x²+y²) konisi 0 ≤ φ ≤ π/4; x²+y²+z² ≤ 2 küresi 0 ≤ ρ ≤ √2 verir. İntegrand z dV = (ρ cos φ)(ρ² sin φ dρ dφ dθ) = ρ³ sin φ cos φ dρ dφ dθ olur.'
      }
    ],

    'line-integrals': [
      {
        id: 'line-integrals-k1',
        difficulty: 'kolay',
        question: 'C¹ sınıfından F(x,y) = (P(x,y), Q(x,y)) vektör alanının basit bağlantılı bir D bölgesinde konservatif olması için gerek ve yeter koşul hangisidir?',
        options: ['∂P/∂x = ∂Q/∂y', '∂Q/∂x = ∂P/∂y', '∂P/∂x + ∂Q/∂y = 0', 'P(x,y) = Q(x,y)'],
        correctIndex: 1,
        explanation: 'Basit bağlantılı bölgede 2B alanın bir f potansiyeline sahip olması (fₓ = P, fᵧ = Q) Clairaut teoremiyle ∂Q/∂x = ∂P/∂y koşuluna denktir.'
      },
      {
        id: 'line-integrals-k2',
        difficulty: 'kolay',
        question: 'C, pozitif yönlü (saat yönünün tersi) x² + y² = 9 çemberi ise ∮_C (2y dx + 2x dy) integralinin değeri kaçtır?',
        options: ['18π', '36π', '−18π', '0'],
        correctIndex: 3,
        explanation: 'P = 2y ve Q = 2x için ∂Q/∂x − ∂P/∂y = 2 − 2 = 0’dır. Alan tüm ℝ²’de konservatif (f = 2xy) olduğundan her kapalı eğride integral 0 çıkar.'
      },
      {
        id: 'line-integrals-o1',
        difficulty: 'orta',
        question: 'C, (0, 0)’dan (1, 1)’e y = x² parabolü boyunca yönlendirilmiş eğri ise ∫_C (y dx + 2x dy) integralinin değeri kaçtır?',
        options: ['3/2', '2', '5/3', '4/3'],
        correctIndex: 2,
        explanation: 'x = t, y = t² (0 ≤ t ≤ 1) ile dx = dt, dy = 2t dt olur. ∫[0,1] (t² + 2t·2t) dt = ∫[0,1] 5t² dt = 5/3 bulunur.'
      },
      {
        id: 'line-integrals-o2',
        difficulty: 'orta',
        question: 'C, köşeleri (0,0), (2,0), (2,3) ve (0,3) olan dikdörtgenin saat yönünün tersi (CCW) sınırı ise ∮_C (y² dx + 4xy dy) integralinin Green teoremiyle değeri kaçtır?',
        options: ['18', '9', '36', '−18'],
        correctIndex: 0,
        explanation: '∂Q/∂x − ∂P/∂y = 4y − 2y = 2y. Pozitif yönlü dikdörtgen üzerinde Green teoremiyle ∫[0,2] ∫[0,3] 2y dy dx = 2 · [y²]₀³ = 18 bulunur.'
      },
      {
        id: 'line-integrals-z1',
        difficulty: 'zor',
        question: 'F(x,y) = (−y/(x²+y²), x/(x²+y²)) girdap alanı ℝ² ∖ {(0,0)} üzerinde ∂Q/∂x = ∂P/∂y koşulunu sağlar; ancak pozitif yönlü x² + y² = 1 çemberi boyunca ∮_C F · dr = 2π ≠ 0 çıkar. Bu durum teoremle neden çelişmez?',
        options: [
          'Çünkü birim çemberin çevresi 2π’dir ve her alan çemberde 2π verir',
          'Çünkü ∂Q/∂x = ∂P/∂y eşitliği bu alanda yanlış hesaplanmıştır',
          'Çünkü Green teoremi yalnızca çokgen bölgelerde geçerlidir',
          'Çünkü tanım bölgesi ℝ² ∖ {(0,0)} orijindeki delik yüzünden basit bağlantılı değildir ve F orijinde tanımsızdır'
        ],
        correctIndex: 3,
        explanation: 'Green teoremi ve ∂Q/∂x = ∂P/∂y ⇒ konservatiflik sonucu, bölgenin deliksiz (basit bağlantılı) olmasını ve alanın iç bölgenin tamamında C¹ olmasını şart koşar; F(0,0) tanımsızdır.'
      },
      {
        id: 'line-integrals-z2',
        difficulty: 'zor',
        question: 'Basit kapalı, pozitif yönlü (CCW) bir C eğrisinin sınırladığı D bölgesinin alanı A(D) için Green teoreminden türetilen ifadelerden hangisi YANLIŞTIR?',
        options: [
          'A(D) = (1/2) ∮_C (x dy − y dx)',
          'A(D) = (1/2) ∮_C (x dy + y dx)',
          'A(D) = ∮_C x dy',
          'A(D) = −∮_C y dx'
        ],
        correctIndex: 1,
        explanation: 'x dy + y dx = d(xy) tam diferansiyeldir; ∂(x)/∂x − ∂(y)/∂y = 1 − 1 = 0 olduğundan (1/2) ∮_C (x dy + y dx) her zaman 0 verir, alanı vermez.'
      }
    ]
  };

  // 3. Her modül için 2 yeni çözümlü örnek (1 orta + 1 zor = 20 yeni çözümlü örnek)
  const newExamplesByModule = {
    polar: [
      {
        title: 'Logaritmik spiralin yay uzunluğu',
        difficulty: 'orta',
        question: 'r = 2 e^(θ/2) kutupsal eğrisinin 0 ≤ θ ≤ 2π aralığındaki yay uzunluğunu hesapla.',
        steps: [
          'Kutupsal yay uzunluğu formülü L = ∫[α,β] √(r² + (dr/dθ)²) dθ için önce dr/dθ türevini bul: dr/dθ = 2·(1/2)e^(θ/2) = e^(θ/2).',
          'Karekök içindeki ifadeyi tek üssel terimde topla: r² + (dr/dθ)² = 4e^θ + e^θ = 5e^θ.',
          'e^(θ/2) > 0 olduğundan karekökü doğrudan dışarı çıkar: √(5e^θ) = √5 e^(θ/2).',
          '0 ≤ θ ≤ 2π aralığında belirli integrali al ve sınır değerlerini yerine yaz.'
        ],
        formulaLatex: R`\begin{aligned}
r(\theta)&=2e^{\theta/2},\qquad \frac{dr}{d\theta}=e^{\theta/2} \\
\sqrt{r^2+\left(\frac{dr}{d\theta}\right)^2}&=\sqrt{4e^\theta+e^\theta}=\sqrt{5}\,e^{\theta/2} \\
L&=\int_0^{2\pi}\sqrt{5}\,e^{\theta/2}\,d\theta=\sqrt{5}\Bigl[2e^{\theta/2}\Bigr]_0^{2\pi}=2\sqrt{5}\,(e^\pi-1)
\end{aligned}`,
        answer: '2√5 (e^π − 1)'
      },
      {
        title: 'İç döngülü limasonun yalnız iç döngü alanı',
        difficulty: 'zor',
        question: 'r = 1 − 2 sin θ limasonunun oluşturduğu iç döngünün sınırladığı alanı hesapla.',
        steps: [
          'İç döngünün başlangıç ve bitiş açılarını bulmak için r = 0 denklemini çöz: 1 − 2 sin θ = 0 ⇒ sin θ = 1/2 ⇒ θ = π/6 ve θ = 5π/6.',
          'π/6 < θ < 5π/6 aralığında sin θ > 1/2 olduğu için r < 0 değerleri iç döngüyü tam bir kez tarar; ayrıca şekil θ = π/2 eksenine göre simetriktir.',
          'Simetriyi kullanarak integrali 2 · (1/2) ∫[π/6, π/2] (1 − 2 sin θ)² dθ biçiminde kur ve 4 sin²θ = 2 − 2 cos(2θ) indirgemesini uygula.',
          'İntegrand 3 − 4 sin θ − 2 cos(2θ) olur; ilkel fonksiyonu [3θ + 4 cos θ − sin(2θ)] sınırlarında değerlendir.'
        ],
        formulaLatex: R`\begin{aligned}
A&=\frac12\int_{\pi/6}^{5\pi/6}(1-2\sin\theta)^2\,d\theta=\int_{\pi/6}^{\pi/2}\bigl(1-4\sin\theta+4\sin^2\theta\bigr)\,d\theta \\
&=\int_{\pi/6}^{\pi/2}\bigl(3-4\sin\theta-2\cos 2\theta\bigr)\,d\theta=\Bigl[3\theta+4\cos\theta-\sin 2\theta\Bigr]_{\pi/6}^{\pi/2} \\
&=\frac{3\pi}{2}-\left(\frac{\pi}{2}+2\sqrt{3}-\frac{\sqrt{3}}{2}\right)=\pi-\frac{3\sqrt{3}}{2}
\end{aligned}`,
        answer: 'π − 3√3/2'
      }
    ],

    vectors: [
      {
        title: 'İki düzlemin kesişim doğrusu ve dar açısı',
        difficulty: 'orta',
        question: 'Π₁: x + 2y − z = 3 ve Π₂: 2x − y + z = 1 düzlemlerinin kesişim doğrusunun parametrik denklemini ve aralarındaki dar açının kosinüsünü bul.',
        steps: [
          'Düzlemlerin normal vektörlerini katsayılardan oku: n₁ = (1, 2, −1) ve n₂ = (2, −1, 1).',
          'Kesişim doğrusu her iki düzlemin içinde olduğundan doğrultu vektörü her iki normale diktir: d = n₁ × n₂ = (1, −3, −5).',
          'Doğru üzerinde bir ortak nokta bulmak için z = 0 seç; x + 2y = 3 ve 2x − y = 1 sisteminden x = 1, y = 1, yani P₀(1, 1, 0) bulunur.',
          'Doğruyu P₀ + t d olarak yaz ve iki düzlem arasındaki dar açının kosinüsünü cos α = |n₁ · n₂| / (‖n₁‖ ‖n₂‖) ile hesapla.'
        ],
        formulaLatex: R`\begin{aligned}
\mathbf d&=\mathbf n_1\times\mathbf n_2=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\1&2&-1\\2&-1&1\end{vmatrix}=(1,-3,-5) \\
\mathbf r(t)&=(1,1,0)+t(1,-3,-5)=(1+t,\;1-3t,\;-5t) \\
\cos\alpha&=\frac{|\mathbf n_1\cdot\mathbf n_2|}{\|\mathbf n_1\|\,\|\mathbf n_2\|}=\frac{|2-2-1|}{\sqrt{6}\,\sqrt{6}}=\frac16
\end{aligned}`,
        answer: '(x, y, z) = (1 + t, 1 − 3t, −5t) ve cos α = 1/6'
      },
      {
        title: 'Aykırı iki doğru arasındaki en kısa uzaklık',
        difficulty: 'zor',
        question: 'L₁: r₁(t) = (1 + t, 2t, 2) ve L₂: r₂(s) = (4, −2 + 2s, s) aykırı doğruları arasındaki en kısa uzaklığı hesapla.',
        steps: [
          'Her iki doğrunun geçtiği birer nokta ve doğrultu vektörünü çıkar: P₁(1, 0, 2), d₁ = (1, 2, 0) ve P₂(4, −2, 0), d₂ = (0, 2, 1).',
          'Doğrultular paralel olmadığından (ve kesişmediklerinden) iki doğruyu paralel düzlemlere yerleştiren ortak dik normali hesapla: n = d₁ × d₂ = (2, −1, 2).',
          'Birinci doğrudan ikinci doğruya uzanan bağlantı vektörünü oluştur: P₁P₂ = P₂ − P₁ = (3, −2, −2).',
          'En kısa uzaklık, P₁P₂ vektörünün birim normal n/‖n‖ üzerine skaler izdüşümü olan |P₁P₂ · n| / ‖n‖ değeridir.'
        ],
        formulaLatex: R`\begin{aligned}
\mathbf n&=\mathbf d_1\times\mathbf d_2=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\1&2&0\\0&2&1\end{vmatrix}=(2,-1,2),\qquad \|\mathbf n\|=\sqrt{4+1+4}=3 \\
\overrightarrow{P_1P_2}&=(3,-2,-2)\ \Longrightarrow\ \overrightarrow{P_1P_2}\cdot\mathbf n=6+2-4=4 \\
d(L_1,L_2)&=\frac{\bigl|\overrightarrow{P_1P_2}\cdot\mathbf n\bigr|}{\|\mathbf n\|}=\frac43
\end{aligned}`,
        answer: '4/3 birim'
      }
    ],

    limits: [
      {
        title: 'Üç değişkenli fonksiyonun tanım kümesi ve hariç yüzey',
        difficulty: 'orta',
        question: 'g(x,y,z) = √(16 − x² − y² − z²) / ln(x² + y² + z² − 3) fonksiyonunun doğal tanım kümesini belirle ve geometrik olarak yorumla.',
        steps: [
          'Paydaki karekökün tanımlı olması için 16 − x² − y² − z² ≥ 0, yani x² + y² + z² ≤ 16 (yarıçapı 4 olan kapalı küre) gerekir.',
          'Paydadaki logaritmanın argümanı kesin pozitif olmalıdır: x² + y² + z² − 3 > 0 ⇔ x² + y² + z² > 3 (yarıçapı √3 olan kürenin dışı).',
          'Payda sıfır olamayacağından ln(x² + y² + z² − 3) ≠ 0 ⇔ x² + y² + z² − 3 ≠ 1 ⇔ x² + y² + z² ≠ 4 şartı eklenir.',
          'Üç şart kesiştirildiğinde yarıçapları √3 (hariç) ve 4 (dâhil) olan küresel kabuktan yarıçapı 2 olan küre yüzeyi çıkarılır.'
        ],
        formulaLatex: R`\begin{aligned}
&\text{1) }x^2+y^2+z^2\le 16,\qquad \text{2) }x^2+y^2+z^2>3,\qquad \text{3) }x^2+y^2+z^2\ne 4 \\
&D_g=\bigl\{(x,y,z)\in\mathbb R^3:\ 3<x^2+y^2+z^2\le 16\ \text{ ve }\ x^2+y^2+z^2\ne 4\bigr\}
\end{aligned}`,
        answer: '{(x,y,z) ∈ ℝ³ : 3 < x² + y² + z² ≤ 16 ve x² + y² + z² ≠ 4}'
      },
      {
        title: 'Eğrisel yol testi ile AM–GM sıkıştırma karşılaştırması',
        difficulty: 'zor',
        question: 'f(x,y) = (2x³ y) / (x⁶ + y²) ve g(x,y) = (2x⁴ y) / (x⁶ + y²) fonksiyonlarının (x,y) → (0,0) limitlerini karşılaştır.',
        steps: [
          'Paydadaki x⁶ ile y² terimlerini aynı mertebede dengelemek için y = kx³ eğrisel yol ailesini seç.',
          'f(x, kx³) = 2kx⁶ / ((1 + k²)x⁶) = 2k/(1 + k²) sonucu k’ya bağlıdır (k = 0 için 0, k = 1 için 1); bu nedenle f’nin orijinde limiti yoktur.',
          'g(x,y) için a = |x|³, b = |y| ile a² + b² ≥ 2ab eşitsizliğini uygula: x⁶ + y² ≥ 2|x|³|y|.',
          'Buradan tüm (x,y) ≠ (0,0) noktalarında 0 ≤ |g(x,y)| = (2|x|⁴|y|)/(x⁶ + y²) ≤ |x| elde edilir ve (x,y) → (0,0) iken sıkıştırma teoremiyle lim g(x,y) = 0 kanıtlanır.'
        ],
        formulaLatex: R`\begin{aligned}
f(x,kx^3)&=\frac{2kx^6}{(1+k^2)x^6}=\frac{2k}{1+k^2}\quad(k=0\Rightarrow 0,\; k=1\Rightarrow 1)\ \Longrightarrow\ \lim_{(x,y)\to(0,0)}f\ \text{yoktur} \\
x^6+y^2&\ge 2|x|^3|y|\ \Longrightarrow\ 0\le \left|\frac{2x^4y}{x^6+y^2}\right|\le |x|\xrightarrow{(x,y)\to(0,0)} 0\ \Longrightarrow\ \lim_{(x,y)\to(0,0)}g=0
\end{aligned}`,
        answer: 'f için (0,0)’da limit yoktur; g için sıkıştırma teoremiyle limit 0’dır'
      }
    ],

    partials: [
      {
        title: 'Üç değişkenli kapalı denklemde sadeleşen kısmi türevler',
        difficulty: 'orta',
        question: 'e^z = xyz denklemiyle kapalı olarak tanımlanan z = z(x,y) fonksiyonu için ∂z/∂x ve ∂z/∂y kısmi türevlerini bul (x, y ≠ 0 ve z ≠ 1).',
        steps: [
          'Denklemi F(x,y,z) = e^z − xyz = 0 biçiminde tek tarafa topla.',
          'Üç birinci mertebe kısmi türevi hesapla: Fₓ = −yz, Fᵧ = −xz ve F_z = e^z − xy.',
          'Yüzey üzerindeki e^z = xyz eşitliğini paydada yerine koyarak F_z = xyz − xy = xy(z − 1) biçiminde çarpanlara ayır.',
          'Kapalı türev formüllerini ∂z/∂x = −Fₓ/F_z ve ∂z/∂y = −Fᵧ/F_z şeklinde uygula ve ortak çarpanları sadeleştir.'
        ],
        formulaLatex: R`\begin{aligned}
F(x,y,z)&=e^z-xyz=0\ \Longrightarrow\ F_x=-yz,\quad F_y=-xz,\quad F_z=e^z-xy=xy(z-1) \\
\frac{\partial z}{\partial x}&=-\frac{F_x}{F_z}=\frac{yz}{xy(z-1)}=\frac{z}{x(z-1)},\qquad \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}=\frac{xz}{xy(z-1)}=\frac{z}{y(z-1)}
\end{aligned}`,
        answer: '∂z/∂x = z / (x(z − 1)) ve ∂z/∂y = z / (y(z − 1))'
      },
      {
        title: 'Kutupsal koordinatlarda Laplace operatörü (2. mertebe zincir kuralı)',
        difficulty: 'zor',
        question: 'u(x,y) iki kez sürekli türevlenebilir bir fonksiyon ve x = r cos θ, y = r sin θ olmak üzere u_{rr} + (1/r) u_r + (1/r²) u_{θθ} = u_{xx} + u_{yy} özdeşliğini türet.',
        steps: [
          'Birinci mertebe zincir kuralıyla u_r = u_x cos θ + u_y sin θ ve u_θ = −r u_x sin θ + r u_y cos θ türevlerini yaz.',
          'u_r ifadesini r’ye göre tekrar türetirken cos θ ve sin θ sabit kalır; Clairaut teoremi (u_{xy} = u_{yx}) ile u_{rr} = u_{xx} cos²θ + 2u_{xy} sin θ cos θ + u_{yy} sin²θ elde edilir.',
          'u_θ ifadesini θ’ya göre türetirken hem trig katsayılarına çarpım kuralını hem u_x, u_y’ye zincir kuralını uygula: u_{θθ} = −r u_r + r²(u_{xx} sin²θ − 2u_{xy} sin θ cos θ + u_{yy} cos²θ).',
          'u_{θθ} eşitliğini r²’ye bölüp u_{rr} + (1/r) u_r ile topladığında −(1/r)u_r ve ±2u_{xy} sin θ cos θ terimleri sadeleşir, geriye u_{xx} + u_{yy} kalır.'
        ],
        formulaLatex: R`\begin{aligned}
u_r&=u_x\cos\theta+u_y\sin\theta,\qquad u_\theta=-r u_x\sin\theta+r u_y\cos\theta \\
u_{rr}&=u_{xx}\cos^2\theta+2u_{xy}\sin\theta\cos\theta+u_{yy}\sin^2\theta \\
\frac{1}{r^2}u_{\theta\theta}&=-\frac{1}{r}u_r+u_{xx}\sin^2\theta-2u_{xy}\sin\theta\cos\theta+u_{yy}\cos^2\theta \\
u_{rr}&+\frac{1}{r}u_r+\frac{1}{r^2}u_{\theta\theta}=u_{xx}(\cos^2\theta+\sin^2\theta)+u_{yy}(\sin^2\theta+\cos^2\theta)=u_{xx}+u_{yy}
\end{aligned}`,
        answer: 'u_{rr} + (1/r) u_r + (1/r²) u_{θθ} = u_{xx} + u_{yy}'
      }
    ],

    gradient: [
      {
        title: 'İki yönlü türevden gradyanın ve yeni bir yönün yeniden kurulması',
        difficulty: 'orta',
        question: 'Diferansiyellenebilir f(x,y) fonksiyonunun P(2, 1) noktasında v₁ = (1, 2) yönündeki yönlü türevi 2√5, v₂ = (2, −1) yönündeki yönlü türevi √5’tir. Buna göre ∇f(2, 1) vektörünü ve v₃ = (3, 4) yönündeki yönlü türevi bul.',
        steps: [
          'Verilen yön vektörlerini birimleştir: ‖v₁‖ = ‖v₂‖ = √5 olduğundan u₁ = (1/√5, 2/√5) ve u₂ = (2/√5, −1/√5) olur.',
          '∇f(2, 1) = (a, b) yazarak D_{u₁}f = 2√5 ve D_{u₂}f = √5 koşullarından a + 2b = 10 ve 2a − b = 5 doğrusal sistemini kur.',
          'İkinci denklemi 2 ile çarpıp birinciyle toplayarak 5a = 20 ⇒ a = 4 ve buradan b = 3, yani ∇f(2, 1) = (4, 3) bul.',
          'Üçüncü yönü birimleştir (u₃ = (3/5, 4/5)) ve D_{u₃}f(2, 1) = ∇f(2, 1) · u₃ iç çarpımını hesapla.'
        ],
        formulaLatex: R`\begin{aligned}
\frac{a+2b}{\sqrt{5}}=2\sqrt{5}&\Rightarrow a+2b=10,\qquad \frac{2a-b}{\sqrt{5}}=\sqrt{5}\Rightarrow 2a-b=5 \\
&\Longrightarrow\ a=4,\; b=3\ \Longrightarrow\ \nabla f(2,1)=(4,3) \\
D_{\mathbf u_3}f(2,1)&=(4,3)\cdot\left(\frac35,\frac45\right)=\frac{12+12}{5}=\frac{24}{5}
\end{aligned}`,
        answer: '∇f(2, 1) = (4, 3) ve D_{u₃}f(2, 1) = 24/5'
      },
      {
        title: 'İki kuadrik yüzeyin kesişim eğrisine teğet doğru (∇F × ∇G)',
        difficulty: 'zor',
        question: 'S₁: x² + 2y² + z² = 7 elipsoidi ile S₂: xy + z² = 5 yüzeyinin kesişim eğrisine P(1, 1, 2) noktasında teğet olan doğrunun parametrik denklemini bul.',
        steps: [
          'Önce P(1, 1, 2) noktasının her iki yüzey üzerinde olduğunu doğrula: 1 + 2 + 4 = 7 ve 1·1 + 4 = 5.',
          'F(x,y,z) = x² + 2y² + z² ve G(x,y,z) = xy + z² fonksiyonlarının P noktasındaki normal (gradyan) vektörlerini hesapla: ∇F(1,1,2) = (2, 4, 4) ve ∇G(1,1,2) = (1, 1, 4).',
          'Kesişim eğrisinin teğet vektörü her iki yüzeyin teğet düzleminde yer aldığından hem ∇F’ye hem ∇G’ye diktir; sadeleştirilmiş (1, 2, 2) ile (1, 1, 4) vektörel çarpılarak d = (6, −2, −1) bulunur.',
          'P(1, 1, 2) noktasından geçen ve d = (6, −2, −1) doğrultulu parametrik doğruyu yaz.'
        ],
        formulaLatex: R`\begin{aligned}
\nabla F(1,1,2)&=(2,4,4)=2(1,2,2),\qquad \nabla G(1,1,2)=(1,1,4) \\
\mathbf d&=(1,2,2)\times(1,1,4)=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\1&2&2\\1&1&4\end{vmatrix}=(6,-2,-1) \\
\mathbf L(t)&=(1,1,2)+t(6,-2,-1)=(1+6t,\;1-2t,\;2-t)
\end{aligned}`,
        answer: '(x, y, z) = (1 + 6t, 1 − 2t, 2 − t)'
      }
    ],

    extrema: [
      {
        title: 'Kapalı disk üzerinde mutlak maksimum ve minimum',
        difficulty: 'orta',
        question: 'f(x,y) = x² + 2y² − 2x fonksiyonunun D: x² + y² ≤ 4 kapalı diski üzerindeki mutlak maksimum ve mutlak minimum değerlerini bul.',
        steps: [
          'İç kritik noktaları bul: fₓ = 2x − 2 = 0 ⇒ x = 1 ve fᵧ = 4y = 0 ⇒ y = 0. Nokta (1, 0), 1² + 0² = 1 < 4 koşuluyla diskin içindedir ve f(1, 0) = −1 değerini alır.',
          'Sınır çemberi x² + y² = 4 üzerinde y² = 4 − x² (−2 ≤ x ≤ 2) yerine yazarak tek değişkenli h(x) = x² + 2(4 − x²) − 2x = −x² − 2x + 8 fonksiyonunu elde et.',
          'h′(x) = −2x − 2 = 0 ⇒ x = −1 sınır içi adayıdır; y² = 3 ⇒ (−1, ±√3) noktalarında f(−1, ±√3) = 9 bulunur.',
          'Aralık uç noktalarını da kontrol et: x = −2 ⇒ (−2, 0)’da f = 8 ve x = 2 ⇒ (2, 0)’da f = 0. Tüm adaylar karşılaştırılarak mutlak uç değerler belirlenir.'
        ],
        formulaLatex: R`\begin{aligned}
\text{İç bölge: }\nabla f&=(2x-2,\,4y)=(0,0)\ \Longrightarrow\ (1,0)\in D^\circ,\quad f(1,0)=-1 \\
\text{Sınır }(y^2=4-x^2):\ h(x)&=-x^2-2x+8,\quad x\in[-2,2],\quad h'(x)=0\Rightarrow x=-1 \\
f(-1,\pm\sqrt{3})&=9,\qquad f(-2,0)=8,\qquad f(2,0)=0
\end{aligned}`,
        answer: 'Mutlak minimum f(1, 0) = −1; mutlak maksimum f(−1, ±√3) = 9'
      },
      {
        title: 'İki kısıtlı Lagrange çarpanları (silindir–düzlem kesiti)',
        difficulty: 'zor',
        question: 'x² + y² = 5 silindiri ile x + y + z = 1 düzleminin kesişim elipsi üzerinde f(x,y,z) = x + 2y + 3z fonksiyonunun mutlak maksimum ve minimum değerlerini iki kısıtlı Lagrange yöntemiyle bul.',
        steps: [
          'Kısıtları g(x,y,z) = x² + y² = 5 ve h(x,y,z) = x + y + z = 1 olarak tanımla; gradyanlar ∇f = (1, 2, 3), ∇g = (2x, 2y, 0) ve ∇h = (1, 1, 1) olur.',
          '∇f = λ∇g + μ∇h vektör eşitliğinin üçüncü bileşeninden doğrudan 3 = μ, ilk iki bileşeninden ise 2λx = −2 (λx = −1) ve 2λy = −1 (λy = −1/2) elde edilir.',
          'λ ≠ 0 olduğundan x = −1/λ ve y = −1/(2λ) ifadelerini x² + y² = 5 silindir denkleminde yerine yaz: 5/(4λ²) = 5 ⇒ λ = ±1/2.',
          'λ = 1/2 için (−2, −1, 4) noktasında f = 8, λ = −1/2 için (2, 1, −2) noktasında f = −2 elde edilir; kesişim elipsi kompakt olduğundan bunlar mutlak maksimum ve minimumdur.'
        ],
        formulaLatex: R`\begin{aligned}
(1,2,3)&=\lambda(2x,2y,0)+\mu(1,1,1)\ \Longrightarrow\ \mu=3,\quad x=-\frac{1}{\lambda},\quad y=-\frac{1}{2\lambda} \\
x^2+y^2&=5\ \Longrightarrow\ \frac{1}{\lambda^2}+\frac{1}{4\lambda^2}=5\ \Longrightarrow\ \lambda=\pm\frac12 \\
\lambda=\frac12&:\ (-2,-1,4)\Rightarrow f=8;\qquad \lambda=-\frac12:\ (2,1,-2)\Rightarrow f=-2
\end{aligned}`,
        answer: 'Mutlak maksimum f(−2, −1, 4) = 8; mutlak minimum f(2, 1, −2) = −2'
      }
    ],

    'double-integrals': [
      {
        title: 'İki dik silindirin kesişim hacmi (Steinmetz cismi)',
        difficulty: 'orta',
        question: 'x² + z² ≤ a² ve y² + z² ≤ a² (a > 0) dik dairesel silindirlerinin kesişim bölgesinin birinci sekizlideki (x ≥ 0, y ≥ 0, z ≥ 0) ve tam cisimdeki hacmini iki katlı integralle hesapla.',
        steps: [
          'Birinci sekizlide taban [0, a] × [0, a] karesidir ve tavan yüksekliği z = min(√(a² − x²), √(a² − y²)) ile verilir.',
          'Kareyi y = x köşegeni boyunca simetrik iki üçgene ayır: T₁ = {0 ≤ x ≤ a, 0 ≤ y ≤ x} üçgeninde y ≤ x olduğundan √(a² − x²) ≤ √(a² − y²) ve tavan z = √(a² − x²) olur.',
          'T₁ üzerinde integrali hesapla: ∫[0, a] ∫[0, x] √(a² − x²) dy dx = ∫[0, a] x √(a² − x²) dx; u = a² − x² dönüşümüyle bu parça a³/3 verir.',
          'T₂ üçgeni simetriden aynı a³/3 hacmine sahip olduğundan birinci sekizli hacmi 2a³/3, 8 sekizliden oluşan tam cismin hacmi 16a³/3 bulunur.'
        ],
        formulaLatex: R`\begin{aligned}
V_{\text{1. sekizli}}&=2\int_0^a\int_0^x\sqrt{a^2-x^2}\,dy\,dx=2\int_0^a x\sqrt{a^2-x^2}\,dx \\
&=2\left[-\frac13(a^2-x^2)^{3/2}\right]_0^a=\frac{2a^3}{3}\ \Longrightarrow\ V_{\text{tam}}=8\cdot\frac{2a^3}{3}=\frac{16a^3}{3}
\end{aligned}`,
        answer: 'Birinci sekizlide 2a³/3, tam cismin hacmi 16a³/3'
      },
      {
        title: 'Sıra değiştirmeyle (y/x) e^(y/x) yinelenen integrali',
        difficulty: 'zor',
        question: '∫[0, 2] ∫[y, 2] (y / x) e^(y/x) dx dy integralini integrasyon sırasını değiştirerek hesapla.',
        steps: [
          'Verilen eşitsizlikleri çiz: 0 ≤ y ≤ 2 ve y ≤ x ≤ 2. Bu bölge köşeleri (0, 0), (2, 0) ve (2, 2) olan dik üçgendir.',
          'İntegrasyon sırasını dy dx yap: dış sınır 0 ≤ x ≤ 2, her sabit x için iç sınır 0 ≤ y ≤ x olur.',
          'İç integralde u = y/x (y = xu, dy = x du, u ∈ [0, 1]) dönüşümünü uygula: ∫[0, x] (y/x) e^(y/x) dy = x ∫[0, 1] u e^u du.',
          'Kısmi integrasyonla ∫[0, 1] u e^u du = [u e^u − e^u]₀¹ = 0 − (−1) = 1 çıkar; kalan dış integral ∫[0, 2] x dx = 2 olarak tamamlanır.'
        ],
        formulaLatex: R`\begin{aligned}
\int_0^2\int_y^2\frac{y}{x}e^{y/x}\,dx\,dy&=\int_0^2\int_0^x\frac{y}{x}e^{y/x}\,dy\,dx\qquad\left(u=\frac{y}{x},\;dy=x\,du\right) \\
&=\int_0^2 x\left(\int_0^1 u e^u\,du\right)dx=\int_0^2 x\Bigl[ue^u-e^u\Bigr]_0^1 dx=\int_0^2 x\cdot 1\,dx=2
\end{aligned}`,
        answer: '2'
      }
    ],

    'polar-jacobian': [
      {
        title: 'Küreden eksen dışı silindirle kesilen cismin hacmi (Viviani)',
        difficulty: 'orta',
        question: 'x² + y² + z² ≤ 4 küresi ile x² + y² ≤ 2x silindirinin kesişiminde kalan katı cismin hacmini kutupsal iki katlı integralle hesapla.',
        steps: [
          'Taban diski x² + y² ≤ 2x kutupsalda r ≤ 2 cos θ (−π/2 ≤ θ ≤ π/2) verir; küre z = ±√(4 − r²) ile xy ve xz düzlemlerine göre simetrik olduğundan 4 · (I. bölge üst parça) şeklinde kur.',
          'θ ∈ [0, π/2] aralığında sin θ ≥ 0 olduğundan iç integralde u = 4 − r² dönüşümüyle √(4 − 4 cos²θ) = 2 sin θ mutlak değer hatası olmadan dışarı çıkar.',
          'İç integral (1/2) ∫[4 sin²θ, 4] √u du = (8/3)(1 − sin³θ) olarak hesaplanır.',
          'Dış integralde ∫[0, π/2] sin³θ dθ = ∫[0, 1] (1 − w²) dw = 2/3 sonucunu yerleştirerek V = (32/3)(π/2 − 2/3) değerini tamamla.'
        ],
        formulaLatex: R`\begin{aligned}
V&=4\int_0^{\pi/2}\int_0^{2\cos\theta}\sqrt{4-r^2}\,r\,dr\,d\theta=4\int_0^{\pi/2}\left[-\frac13(4-r^2)^{3/2}\right]_0^{2\cos\theta}d\theta \\
&=\frac{32}{3}\int_0^{\pi/2}\bigl(1-\sin^3\theta\bigr)\,d\theta=\frac{32}{3}\left(\frac{\pi}{2}-\frac23\right)=\frac{16\pi}{3}-\frac{64}{9}
\end{aligned}`,
        answer: '16π/3 − 64/9'
      },
      {
        title: 'Doğrusal olmayan dönüşümde ters Jakobiyen: u = y/x², v = xy',
        difficulty: 'zor',
        question: 'I. bölgede y = x², y = 2x², xy = 1 ve xy = 3 eğrileriyle sınırlı R bölgesi üzerinde ∬_R (y² / x) dA integralini uygun değişken dönüşümüyle hesapla.',
        steps: [
          'Sınır eğrilerini sabitlere dönüştürmek için u = y/x² ve v = xy seç; böylece yeni bölge S = [1, 2] × [1, 3] dikdörtgenine dönüşür.',
          'x, y’yi doğrudan çözmeden ters Jakobiyeni hesapla: ∂(u,v)/∂(x,y) = (−2y/x³)(x) − (1/x²)(y) = −3y/x² = −3u.',
          'Alan ölçeği |∂(x,y)/∂(u,v)| = 1 / |−3u| = 1/(3u) (u > 0) bulunur.',
          'İntegrandı yeni değişkenlerle yaz: y²/x = (y/x²)(xy) = uv. Çarpım (uv)·(1/(3u)) = v/3 sadeleşir ve dikdörtgen integrali doğrudan 4/3 verir.'
        ],
        formulaLatex: R`\begin{aligned}
\frac{\partial(u,v)}{\partial(x,y)}&=\begin{vmatrix}-2y/x^3 & 1/x^2 \\ y & x\end{vmatrix}=-\frac{3y}{x^2}=-3u\ \Longrightarrow\ \left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac{1}{3u} \\
\iint_R \frac{y^2}{x}\,dA&=\int_1^3\int_1^2 (uv)\cdot\frac{1}{3u}\,du\,dv=\frac13\left(\int_1^2 1\,du\right)\left(\int_1^3 v\,dv\right)=\frac13\cdot 1\cdot 4=\frac43
\end{aligned}`,
        answer: '4/3'
      }
    ],

    'triple-integrals': [
      {
        title: 'Eksen dışı paraboloid–düzlem kesitinin hacmi (silindirik)',
        difficulty: 'orta',
        question: 'Alttan z = x² + y² paraboloidi, üstten z = 2y düzlemi ile sınırlı katı cismin hacmini silindirik koordinatlarda hesapla.',
        steps: [
          'Kesişim eğrisinin xy düzlemindeki izdüşümünü bul: x² + y² = 2y ⇔ x² + (y − 1)² = 1. Silindirik koordinatlarda bu taban r ≤ 2 sin θ ve 0 ≤ θ ≤ π ile taranır.',
          'Taban diski içinde r² ≤ 2r sin θ olduğundan z sınırları r² ≤ z ≤ 2r sin θ olur.',
          'z ve r integrallerini sırayla al: ∫[0, 2 sin θ] (2r² sin θ − r³) dr = (16/3 − 4) sin⁴θ = (4/3) sin⁴θ.',
          'sin⁴θ = 3/8 − (1/2) cos(2θ) + (1/8) cos(4θ) indirgemesiyle ∫[0, π] sin⁴θ dθ = 3π/8 bulunur ve V = (4/3)·(3π/8) = π/2 elde edilir.'
        ],
        formulaLatex: R`\begin{aligned}
V&=\int_0^\pi\int_0^{2\sin\theta}\int_{r^2}^{2r\sin\theta} r\,dz\,dr\,d\theta=\int_0^\pi\int_0^{2\sin\theta}\bigl(2r^2\sin\theta-r^3\bigr)\,dr\,d\theta \\
&=\int_0^\pi\left(\frac{16}{3}-4\right)\sin^4\theta\,d\theta=\frac43\cdot\frac{3\pi}{8}=\frac{\pi}{2}
\end{aligned}`,
        answer: 'π/2'
      },
      {
        title: 'Homojen yarım kürenin kütle merkezi (küresel koordinatlar)',
        difficulty: 'zor',
        question: 'Sabit yoğunluklu δ = 1 olan E: x² + y² + z² ≤ a², z ≥ 0 (a > 0) yarım küresinin kütle merkezi (x̄, ȳ, z̄) koordinatlarını küresel koordinatlarla hesapla.',
        steps: [
          'Bölge ve yoğunluk xz ile yz düzlemlerine göre tamamen simetrik olduğundan x̄ = 0 ve ȳ = 0 doğrudan elde edilir.',
          'Yarım kürenin sınırları 0 ≤ ρ ≤ a, 0 ≤ φ ≤ π/2 ve 0 ≤ θ ≤ 2π’dir; toplam kütle (hacim) M = 2π·(1)·(a³/3) = 2πa³/3 bulunur.',
          'xy düzlemine göre birinci moment M_{xy} = ∭_E z dV integralini küresel koordinatlarda kur: z dV = (ρ cos φ)(ρ² sin φ dρ dφ dθ).',
          'Üç ayrılabilir tek katlı integralin çarpımından M_{xy} = πa⁴/4 ve z̄ = M_{xy}/M = 3a/8 elde edilir.'
        ],
        formulaLatex: R`\begin{aligned}
M&=\int_0^{2\pi}\int_0^{\pi/2}\int_0^a \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=\frac{2\pi a^3}{3} \\
M_{xy}&=\int_0^{2\pi}d\theta\int_0^{\pi/2}\sin\varphi\cos\varphi\,d\varphi\int_0^a \rho^3\,d\rho=2\pi\cdot\frac12\cdot\frac{a^4}{4}=\frac{\pi a^4}{4} \\
\bar z&=\frac{M_{xy}}{M}=\frac{\pi a^4/4}{2\pi a^3/3}=\frac{3a}{8}\ \Longrightarrow\ (\bar x,\bar y,\bar z)=\left(0,\,0,\,\frac{3a}{8}\right)
\end{aligned}`,
        answer: '(0, 0, 3a/8)'
      }
    ],

    'line-integrals': [
      {
        title: '3B konservatif alan: rotasyonel testi, potansiyel ve iş',
        difficulty: 'orta',
        question: 'F(x,y,z) = (2xy + z³, x² + 2y, 3xz² − 1) vektör alanının ℝ³’te konservatif olduğunu göster, f(x,y,z) potansiyelini bul ve (1, 1, 0)’dan (2, 1, 2)’ye giden herhangi bir C eğrisi boyunca ∫_C F · dr işini hesapla.',
        steps: [
          'Rotasyonel (curl) bileşenlerini kontrol et: R_y − Q_z = 0 − 0 = 0, P_z − R_x = 3z² − 3z² = 0 ve Q_x − P_y = 2x − 2x = 0. Alan tüm basit bağlantılı ℝ³’te C¹ olduğundan konservatiftir.',
          'fₓ = 2xy + z³ eşitliğini x’e göre entegre et: f(x,y,z) = x²y + xz³ + g(y,z).',
          'fᵧ = x² + gᵧ(y,z) = x² + 2y ⇒ g(y,z) = y² + h(z); ardından f_z = 3xz² + h′(z) = 3xz² − 1 ⇒ h(z) = −z + C bulunur.',
          'Eğrisel integrallerin temel teoremiyle işi yalnız uç noktalardan hesapla: W = f(2, 1, 2) − f(1, 1, 0) = 19 − 2 = 17.'
        ],
        formulaLatex: R`\begin{aligned}
\nabla\times\mathbf F&=(0-0,\;3z^2-3z^2,\;2x-2x)=\mathbf 0\ \Longrightarrow\ \mathbf F=\nabla f \\
f(x,y,z)&=x^2y+xz^3+y^2-z+C \\
\int_C \mathbf F\cdot d\mathbf r&=f(2,1,2)-f(1,1,0)=(4+16+1-2)-(1+0+1-0)=17
\end{aligned}`,
        answer: 'f(x,y,z) = x²y + xz³ + y² − z + C ve iş W = 17'
      },
      {
        title: 'Saat yönünde (CW) yarım daire sınırında Green teoremi',
        difficulty: 'zor',
        question: 'C, üst yarım daire D = {(x,y) : x² + y² ≤ 4, y ≥ 0} bölgesinin SAAT YÖNÜNDE (CW, negatif yönlü) dönülen kapalı sınırı olsun. ∮_C [(−y³ + e^(x²)) dx + (x³ + sin(y²)) dy] integralini Green teoremiyle hesapla.',
        steps: [
          'Yön kontrolü yap: C kapalı sınırı saat yönünde (negatif yönlü) tanımlandığından Green teoremi başına eksi (−) işareti alır.',
          'P = −y³ + e^(x²) ve Q = x³ + sin(y²) için ∂Q/∂x − ∂P/∂y = 3x² − (−3y²) = 3(x² + y²) hesapla; ilkel fonksiyonu olmayan e^(x²) ve sin(y²) terimleri türevde tamamen yok olur.',
          'D üst yarım diski üzerinde kutupsal koordinatlara geç: 0 ≤ θ ≤ π ve 0 ≤ r ≤ 2, alan elemanı dA = r dr dθ.',
          'Çift integrali −∫[0, π] ∫[0, 2] 3r³ dr dθ olarak hesapla ve saat yönü eksisini koruyarak sonucu −12π bul.'
        ],
        formulaLatex: R`\begin{aligned}
\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}&=3x^2-(-3y^2)=3(x^2+y^2) \\
\oint_{C_{\text{CW}}}(P\,dx+Q\,dy)&=-\iint_D 3(x^2+y^2)\,dA=-\int_0^\pi\int_0^2 3r^2\cdot r\,dr\,d\theta \\
&=-3\pi\left[\frac{r^4}{4}\right]_0^2=-3\pi\cdot 4=-12\pi
\end{aligned}`,
        answer: '−12π'
      }
    ]
  };

  for (const m of content.modules) {
    if (!Array.isArray(m.questions)) m.questions = [];
    for (const q of m.questions) {
      q.difficulty = existingDifficulty[q.id] || 'orta';
    }
    const extraQ = newQuestionsByModule[m.id] || [];
    for (const q of extraQ) {
      if (!m.questions.some(item => item.id === q.id)) {
        m.questions.push(q);
      }
    }

    if (!Array.isArray(m.examples)) m.examples = [];
    const extraE = newExamplesByModule[m.id] || [];
    for (const ex of extraE) {
      if (!m.examples.some(item => item.title === ex.title)) {
        m.examples.push(ex);
      }
    }
  }
})();
