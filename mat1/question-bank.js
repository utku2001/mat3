/* MAT1001 kademeli soru bankası (kolay · orta · zor) ve ek çözümlü örnekler.
 * Mevcut 54 soruyu zorluk seviyesine göre etiketler, 10 modülün her birine
 * 6 yeni çoktan seçmeli soru (2 kolay, 2 orta, 2 zor = 60 soru) ve
 * 2 yeni çözümlü örnek (1 orta, 1 zor = 20 örnek) ekler.
 * Özgün çalışma sorularıdır; çıkmış YTÜ sınav sorusu değildir. */
(() => {
  'use strict';
  const content = window.MAT1_CONTENT;
  if (!content || !Array.isArray(content.modules)) return;
  const R = String.raw;

  const mcq = (id, difficulty, question, options, correctIndex, explanation) => ({
    id,
    difficulty,
    question,
    options,
    correctIndex,
    explanation
  });

  const worked = (title, difficulty, question, steps, formulaLatex, answer) => ({
    title,
    difficulty,
    question,
    steps,
    formulaLatex,
    answer
  });

  /* Mevcut 54 MAT1001 sorusunun tamamı için açık zorluk haritası */
  const existingDifficulty = {
    // 1. numbers (5)
    'numbers-1': 'kolay',
    'numbers-2': 'kolay',
    'numbers-3': 'kolay',
    'numbers-4': 'orta',
    'numbers-5': 'zor',

    // 2. sequences (5)
    'sequences-1': 'kolay',
    'sequences-2': 'kolay',
    'sequences-3': 'orta',
    'sequences-4': 'orta',
    'sequences-5': 'zor',

    // 3. functions (5)
    'functions-1': 'kolay',
    'functions-2': 'kolay',
    'functions-3': 'orta',
    'functions-4': 'orta',
    'functions-5': 'zor',

    // 4. limits (9)
    'limits-1': 'kolay',
    'limits-2': 'kolay',
    'limits-3': 'orta',
    'limits-4': 'orta',
    'limits-5': 'zor',
    'limits-6': 'orta',
    'limits-7': 'kolay',
    'limits-8': 'zor',
    'limits-9': 'orta',

    // 5. continuity (4)
    'continuity-1': 'kolay',
    'continuity-2': 'orta',
    'continuity-3': 'orta',
    'continuity-4': 'zor',

    // 6. derivative-basics (5)
    'derivative-basics-1': 'kolay',
    'derivative-basics-2': 'kolay',
    'derivative-basics-3': 'orta',
    'derivative-basics-4': 'zor',
    'derivative-basics-5': 'orta',

    // 7. derivative-rules (4)
    'derivative-rules-1': 'kolay',
    'derivative-rules-2': 'orta',
    'derivative-rules-3': 'orta',
    'derivative-rules-4': 'zor',

    // 8. transcendentals (5)
    'transcendentals-1': 'orta',
    'transcendentals-2': 'kolay',
    'transcendentals-3': 'kolay',
    'transcendentals-4': 'zor',
    'transcendentals-5': 'orta',

    // 9. lhopital-extrema (6)
    'lhopital-extrema-1': 'kolay',
    'lhopital-extrema-2': 'kolay',
    'lhopital-extrema-3': 'orta',
    'lhopital-extrema-4': 'zor',
    'lhopital-extrema-5': 'zor',
    'lhopital-extrema-6': 'orta',

    // 10. curve-analysis (6)
    'curve-analysis-1': 'kolay',
    'curve-analysis-2': 'orta',
    'curve-analysis-3': 'kolay',
    'curve-analysis-4': 'orta',
    'curve-analysis-5': 'orta',
    'curve-analysis-6': 'zor'
  };

  /* Her modül için 6 yeni kademeli soru (2 kolay, 2 orta, 2 zor = 60 soru) */
  const newQuestionsByModule = {
    numbers: [
      mcq(
        'numbers-k1',
        'kolay',
        '|x + 3| ≥ 5 eşitsizliğinin reel çözüm kümesi hangisidir?',
        ['[−8, 2]', '(−∞, −8) ∪ (2, ∞)', '(−∞, −8] ∪ [2, ∞)', '(−∞, −2] ∪ [8, ∞)'],
        2,
        '|x + 3| ≥ 5 koşulu x + 3 ≤ −5 veya x + 3 ≥ 5 anlamına gelir. Buradan x ≤ −8 veya x ≥ 2 elde edilir; eşitlik olduğu için uç noktalar dâhildir: (−∞, −8] ∪ [2, ∞).'
      ),
      mcq(
        'numbers-k2',
        'kolay',
        'z = 6 − 8i kompleks sayısının modülü |z| ve eşleniği z̄ sırasıyla hangisidir?',
        ['10 ve 6 + 8i', '100 ve 6 + 8i', '10 ve −6 − 8i', '14 ve 6 + 8i'],
        0,
        '|z| = √(6² + (−8)²) = √(36 + 64) = 10’dur. Eşlenik alınırken yalnız sanal kısmın işareti değişir: z̄ = 6 + 8i.'
      ),
      mcq(
        'numbers-o1',
        'orta',
        '(x − 1)² / [(x + 2)(x − 4)] < 0 eşitsizliğinin çözüm kümesi hangisidir?',
        ['(−2, 4)', '(−2, 1) ∪ (1, 4)', '[−2, 1) ∪ (1, 4]', '(−∞, −2) ∪ (4, ∞)'],
        1,
        'Payda (x + 2)(x − 4) yalnız (−2, 4) aralığında negatiftir. Pay (x − 1)² daima ≥ 0 olup x = 1’de 0 olur; eşitsizlik sıkı (< 0) olduğundan x = 1 dışlanır: (−2, 1) ∪ (1, 4).'
      ),
      mcq(
        'numbers-o2',
        'orta',
        'z = −1 + √3 i kompleks sayısının modülü r ve [0, 2π) aralığındaki esas argümanı θ hangisidir?',
        ['r = 2, θ = π/3', 'r = 4, θ = 2π/3', 'r = 2, θ = 5π/3', 'r = 2, θ = 2π/3'],
        3,
        'r = √((−1)² + (√3)²) = 2’dir. (−1, √3) noktası II. bölgede olduğundan cos θ = −1/2 ve sin θ = √3/2 veren [0, 2π) açısı θ = 2π/3 olur.'
      ),
      mcq(
        'numbers-z1',
        'zor',
        '(x + 1)²(x − 2) / [(x − 3)(x² + 1)] ≤ 0 eşitsizliğinin çözüm kümesi hangisidir?',
        ['[2, 3)', '(−∞, −1] ∪ [2, 3)', '[−1, 2] ∪ (3, ∞)', '[2, 3) ∪ {−1}'],
        3,
        'x² + 1 her x ∈ ℝ için pozitiftir. İşaret tablosunda kesir yalnız (2, 3) aralığında negatiftir; x = 3 payda kökü olduğundan hariç, x = 2 dâhildir. Çift katlı pay kökü x = −1 kesri tam 0 yaptığı için ≤ 0 şartını sağlar ve tek nokta olarak eklenir: [2, 3) ∪ {−1}.'
      ),
      mcq(
        'numbers-z2',
        'zor',
        'De Moivre teoremi kullanılarak (−1 − i)⁶ kompleks sayısı aşağıdakilerden hangisine eşittir?',
        ['8i', '−8i', '−8', '8 − 8i'],
        1,
        'z = −1 − i için r = √2 ve III. bölgede θ = 5π/4 olur. De Moivre teoremiyle z⁶ = (√2)⁶[cos(30π/4) + i sin(30π/4)] = 8[cos(3π/2) + i sin(3π/2)] = −8i bulunur.'
      )
    ],

    sequences: [
      mcq(
        'sequences-k1',
        'kolay',
        'aₙ = (4n³ − n) / (2n³ + 7n² + 1) dizisinin n → ∞ limiti kaçtır?',
        ['0', '2', '4', '+∞'],
        1,
        'Pay ve paydanın dereceleri eşittir (n³). En yüksek kuvvet olan n³ ile bölündüğünde (4 − 1/n²)/(2 + 7/n + 1/n³) → 4/2 = 2 elde edilir.'
      ),
      mcq(
        'sequences-k2',
        'kolay',
        'r ∈ ℝ için aₙ = rⁿ geometrik dizisi hangi r değerleri için sonlu bir reel limite yakınsar?',
        ['Yalnız (−1, 1)', '[−1, 1]', '[0, 1)', '(−1, 1]'],
        3,
        '|r| < 1 için rⁿ → 0 ve r = 1 için rⁿ = 1 → 1 olduğundan dizi (−1, 1] aralığında yakınsaktır. r = −1 salınır, |r| > 1 ise sınırsız büyür.'
      ),
      mcq(
        'sequences-o1',
        'orta',
        'lim[n→∞] ((n + 2) / n)^(3n) limiti aşağıdakilerden hangisidir?',
        ['e⁶', 'e⁵', 'e²', '1'],
        0,
        'İfade [(1 + 2/n)ⁿ]³ biçiminde yazılır. Temel Euler limitiyle (1 + 2/n)ⁿ → e² olduğundan sonuç (e²)³ = e⁶ olur.'
      ),
      mcq(
        'sequences-o2',
        'orta',
        'aₙ = √(n² + 5n) − √(n² − 3n) dizisinin n → ∞ limiti kaçtır?',
        ['0', '8', '4', '1'],
        2,
        'Eşlenik √(n² + 5n) + √(n² − 3n) ile genişletilince pay (n² + 5n) − (n² − 3n) = 8n olur. Pay ve payda n > 0 ile bölündüğünde 8 / [√(1 + 5/n) + √(1 − 3/n)] → 8/(1 + 1) = 4 bulunur.'
      ),
      mcq(
        'sequences-z1',
        'zor',
        'aₙ = (3ⁿ + 5ⁿ)^(1/n) dizisinin n → ∞ limiti kaçtır?',
        ['1', '8', '5', '3'],
        2,
        'Her n ≥ 1 için 5ⁿ < 3ⁿ + 5ⁿ < 2·5ⁿ olduğundan n. kök alınınca 5 < aₙ < 2^(1/n)·5 eşitsizliği elde edilir. 2^(1/n) → 1 olduğundan Sıkıştırma Teoremi ile aₙ → 5 bulunur.'
      ),
      mcq(
        'sequences-z2',
        'zor',
        'a₁ = 2 ve aₙ₊₁ = 2aₙ − 1 özyinelemeli dizisinde L = 2L − 1 denkleminden L = 1 bulunması neden geçerli bir limit kanıtı değildir?',
        [
          'Dizi sınırsız büyüyüp +∞’a ıraksadığı için L ∈ ℝ sonlu limiti hiç yoktur',
          'Denklem hatalı çözülmüştür; doğru kök L = 2’dir',
          'Dizi salındığı için çift ve tek alt diziler 1 ve 2’ye gider',
          'Özyinelemeli dizilerde L = F(L) denklemi hiçbir zaman kullanılamaz'
        ],
        0,
        'Terimler a₁ = 2, a₂ = 3, a₃ = 5, a₄ = 9, genel olarak aₙ = 2ⁿ⁻¹ + 1 biçiminde sınırsız büyür (+∞). Sonlu limitin varlığı kanıtlanmadan aₙ ve aₙ₊₁ yerine L yazmak var olmayan bir aday üretir.'
      )
    ],

    functions: [
      mcq(
        'functions-k1',
        'kolay',
        'f(x) = √(5 − x) + ln(x + 1) fonksiyonunun en geniş reel tanım kümesi hangisidir?',
        ['[−1, 5]', '(−1, 5)', '(−1, 5]', '[−1, 5)'],
        2,
        'Karekök için 5 − x ≥ 0 (x ≤ 5), logaritma için x + 1 > 0 (x > −1) gerekir. İki koşulun kesişimi (−1, 5] aralığıdır.'
      ),
      mcq(
        'functions-k2',
        'kolay',
        'f(x) = x² · cos(x) fonksiyonu ℝ üzerinde hangi simetri özelliğine sahiptir?',
        [
          'Çift fonksiyondur (y eksenine göre simetrik)',
          'Tek fonksiyondur (orijine göre simetrik)',
          'Ne tek ne çifttir',
          'Yalnız x ≥ 0 için tanımlıdır'
        ],
        0,
        'Tanım kümesi ℝ simetriktir ve f(−x) = (−x)² cos(−x) = x² cos(x) = f(x) sağlanır; iki çift fonksiyonun çarpımı çifttir.'
      ),
      mcq(
        'functions-o1',
        'orta',
        'y = f(2x − 6) grafiği, y = f(x) grafiğinden hangi iki dönüşümle elde edilebilir?',
        [
          'Önce yatayda 1/2 oranında sıkıştırma, sonra 6 birim sağa öteleme',
          'Önce 3 birim sağa öteleme, sonra yatayda 1/2 oranında sıkıştırma',
          'Önce yatayda 2 kat genişletme, sonra 3 birim sola öteleme',
          'Önce yatayda 1/2 oranında sıkıştırma, sonra 3 birim sağa öteleme'
        ],
        3,
        'f(2x − 6) = f(2(x − 3)) olarak çarpan parantezine alınır. Önce x → 2x ile yatayda 1/2 oranında sıkıştırılır, ardından x → x − 3 ile 3 birim sağa ötelenir.'
      ),
      mcq(
        'functions-o2',
        'orta',
        'θ ∈ (π/2, π) ve sin θ = 3/5 ise sin(2θ) kaçtır?',
        ['24/25', '−24/25', '−7/25', '7/25'],
        1,
        'θ ikinci bölgede olduğundan cos θ < 0 ve cos θ = −√(1 − 9/25) = −4/5 olur. Çift açı özdeşliğiyle sin(2θ) = 2 sin θ cos θ = 2·(3/5)·(−4/5) = −24/25 bulunur.'
      ),
      mcq(
        'functions-z1',
        'zor',
        'f(x) = 1 / (x − 2) ve g(x) = 1 / x fonksiyonları için (f ∘ g)(x) bileşkesinin gerçek tanım kümesi hangisidir?',
        ['ℝ ∖ {1/2}', 'ℝ ∖ {0, 2}', 'ℝ ∖ {0, 1/2}', 'ℝ ∖ {2}'],
        2,
        'Bileşke sadeleşip x/(1 − 2x) biçimine gelse de x ∈ D_g (x ≠ 0) ve g(x) ∈ D_f (1/x ≠ 2 ⇒ x ≠ 1/2) koşulları birlikte korunmalıdır. Bu nedenle tanım kümesi ℝ ∖ {0, 1/2} olur.'
      ),
      mcq(
        'functions-z2',
        'zor',
        'sin(2 arctan(1/2)) ifadesinin tam değeri kaçtır?',
        ['4/5', '3/5', '2/√5', '1'],
        0,
        'θ = arctan(1/2) ∈ (0, π/2) seçilirse dik üçgende karşı 1, komşu 2, hipotenüs √5 olur. Buradan sin θ = 1/√5, cos θ = 2/√5 ve sin(2θ) = 2 sin θ cos θ = 2·(1/√5)·(2/√5) = 4/5 elde edilir.'
      )
    ],

    limits: [
      mcq(
        'limits-k1',
        'kolay',
        'lim[x→3] (x² − 9) / (x² − x − 6) limiti kaçtır?',
        ['6/5', '0', '3/2', 'Yoktur'],
        0,
        '0/0 belirsizliğinde pay (x − 3)(x + 3) ve payda (x − 3)(x + 2) olarak çarpanlarına ayrılır. x ≠ 3 için sadeleşen (x + 3)/(x + 2) ifadesinin x → 3 limiti 6/5’tir.'
      ),
      mcq(
        'limits-k2',
        'kolay',
        'lim[x→2⁻] (x + 3) / (x − 2) limiti aşağıdakilerden hangisidir?',
        ['+∞', '0', '−∞', '5'],
        2,
        'x → 2⁻ iken pay x + 3 → 5 > 0, payda x − 2 ise sıfıra negatif taraftan (0⁻) yaklaşır. Pozitif bir sayının negatif sıfıra yaklaşan paydaya oranı −∞’a gider.'
      ),
      mcq(
        'limits-o1',
        'orta',
        'lim[x→0] (1 − cos(5x)) / (2x²) limiti kaçtır?',
        ['5/2', '25/2', '5/4', '25/4'],
        3,
        '1 − cos(5x) = 2 sin²(5x/2) yazılırsa kesir [sin(5x/2)/x]² = (5/2)²·[sin(5x/2)/(5x/2)]² biçimine gelir ve x → 0 iken 25/4’e yaklaşır.'
      ),
      mcq(
        'limits-o2',
        'orta',
        'lim[x→−∞] (4x − 1) / √(9x² + 5) limiti kaçtır?',
        ['4/3', '−4/3', '−4/9', '0'],
        1,
        'Paydadaki √(9x² + 5) = |x|√(9 + 5/x²) olup x → −∞ için |x| = −x alınır. Pay ve payda x ile bölündüğünde (4 − 1/x)/(−√(9 + 5/x²)) → −4/3 elde edilir.'
      ),
      mcq(
        'limits-z1',
        'zor',
        'lim[x→−∞] [√(x² + 6x) + x] limiti aşağıdakilerden hangisidir?',
        ['3', '−3', '0', '−∞'],
        1,
        'x → −∞ iken √(x² + 6x) → +∞ ve x → −∞ olduğundan ∞ − ∞ belirsizliği vardır. Eşlenik √(x² + 6x) − x ile genişletilince 6x / [|x|√(1 + 6/x) − x] elde edilir; x < 0 için |x| = −x konulduğunda payda −x[√(1 + 6/x) + 1] olur ve limit 6/(−2) = −3 çıkar.'
      ),
      mcq(
        'limits-z2',
        'zor',
        'lim[x→3] x² = 9 limitinin ε–δ kanıtında önce |x − 3| < 1 kısıtı konularak |x² − 9| = |x − 3|·|x + 3| ifadesi üstten sınırlandırılıyor. Her ε > 0 için geçerli standart δ seçimi hangisidir?',
        ['δ = ε / |x + 3|', 'δ = ε / 7', 'δ = min(1, ε/6)', 'δ = min(1, ε/7)'],
        3,
        '|x − 3| < 1 koşulu 2 < x < 4 ⇒ 5 < x + 3 < 7 ⇒ |x + 3| < 7 verir. Hem |x − 3| < 1 hem 7|x − 3| < ε şartının aynı anda sağlanması için δ = min(1, ε/7) seçilmelidir; δ ayrıca x’e bağlı olamaz.'
      )
    ],

    continuity: [
      mcq(
        'continuity-k1',
        'kolay',
        'f(x) = (x² − 4) / (x − 2) (x ≠ 2) ve f(2) = c fonksiyonunun x = 2 noktasında sürekli olması için c kaç olmalıdır?',
        ['0', '2', '4', 'Böyle bir c yoktur'],
        2,
        'x ≠ 2 için f(x) = x + 2 olduğundan lim[x→2] f(x) = 4’tür. Süreklilik f(2) = lim[x→2] f(x) koşulunu istediğinden c = 4 olmalıdır.'
      ),
      mcq(
        'continuity-k2',
        'kolay',
        'f(x) = 3x − 1 (x < 1) ve f(x) = x² + 5 (x ≥ 1) fonksiyonunun x = 1 noktasındaki süreksizlik türü hangisidir?',
        ['Giderilebilir süreksizlik', 'Sıçrama süreksizliği', 'Sonsuz süreksizlik', 'Fonksiyon x = 1’de süreklidir'],
        1,
        'Sol limit 3(1) − 1 = 2 ve sağ limit 1² + 5 = 6 sonlu fakat farklıdır. Bu nedenle x = 1’de sıçrama süreksizliği vardır ve tek bir nokta atamasıyla giderilemez.'
      ),
      mcq(
        'continuity-o1',
        'orta',
        'f(x) = sin(3x) / x (x ≠ 0) ve f(0) = 2k − 1 fonksiyonu tüm ℝ üzerinde sürekli ise k kaçtır?',
        ['1', '3/2', '3', '2'],
        3,
        'lim[x→0] sin(3x)/x = 3’tür. Sıfırda süreklilik için f(0) = 2k − 1 = 3 denklemi çözülür ve k = 2 bulunur.'
      ),
      mcq(
        'continuity-o2',
        'orta',
        'eˣ = 3 − 2x denkleminin hangi aralıkta en az bir reel kökü olduğu Ara Değer Teoremi ile doğrudan garanti edilir?',
        ['(0, 1)', '(−2, −1)', '(−1, 0)', '(1, 2)'],
        0,
        'h(x) = eˣ + 2x − 3 fonksiyonu tüm ℝ’de süreklidir. h(0) = −2 < 0 ve h(1) = e − 1 > 0 olduğundan Ara Değer Teoremi (0, 1) aralığında en az bir kök garanti eder.'
      ),
      mcq(
        'continuity-z1',
        'zor',
        'f(x) = ax² + bx + 1 (x ≤ 1) ve f(x) = 3x + 2 (x > 1) fonksiyonu x = 1 noktasında türevlenebilir ise a ve b değerleri kaçtır?',
        ['a = 1, b = 1', 'a = −1, b = 5', 'a = 1, b = 3', 'a = 3, b = 1'],
        1,
        'Süreklilik için f(1) = a + b + 1 = 5 ⇒ a + b = 4 gerekir. Sol ve sağ türevlerin eşitliği 2a + b = 3 verir. İki denklem birlikte çözüldüğünde a = −1 ve b = 5 bulunur.'
      ),
      mcq(
        'continuity-z2',
        'zor',
        'x³ + 3x + cos x = 0 denkleminin reel kök sayısı hakkında aşağıdakilerden hangisi kesindir?',
        [
          'Reel kökü yoktur',
          'En az iki reel kökü vardır',
          'Sonsuz sayıda reel kökü vardır',
          'Tam olarak bir reel kökü vardır'
        ],
        3,
        'f(x) = x³ + 3x + cos x süreklidir; f(−1) = −4 + cos 1 < 0 ve f(0) = 1 > 0 olduğundan Ara Değer Teoremi (−1, 0)’da en az bir kök verir. Ayrıca f′(x) = 3x² + 3 − sin x ≥ 3 − 1 = 2 > 0 olduğundan Rolle Teoremi gereği ikinci bir kök olamaz; tam 1 reel kök vardır.'
      )
    ],

    'derivative-basics': [
      mcq(
        'derivative-basics-k1',
        'kolay',
        'y = x³ − x + 2 eğrisinin x = 1 noktasındaki normal doğrusunun eğimi kaçtır?',
        ['2', '−2', '1/2', '−1/2'],
        3,
        'y′(x) = 3x² − 1 olduğundan x = 1’deki teğet eğimi m_T = y′(1) = 2’dir. Normal doğru teğete dik olduğundan eğimi m_N = −1/m_T = −1/2 olur.'
      ),
      mcq(
        'derivative-basics-k2',
        'kolay',
        'lim[h→0] [(2 + h)⁴ − 16] / h limitinin değeri aşağıdakilerden hangisidir?',
        ['32', '16', '8', '0'],
        0,
        'Bu limit f(x) = x⁴ fonksiyonunun x = 2 noktasındaki türev tanımıdır. f′(x) = 4x³ olduğundan f′(2) = 4·2³ = 32 bulunur.'
      ),
      mcq(
        'derivative-basics-o1',
        'orta',
        'f(x) = ∛x fonksiyonunun a = 8 noktasındaki lineerleştirmesi L(x) kullanılarak ∛8,12 için elde edilen doğrusal yaklaşım hangisidir?',
        ['2,04', '2,01', '2,03', '2,12'],
        1,
        'f(8) = 2 ve f′(x) = (1/3)x^(−2/3) olduğundan f′(8) = 1/12’dir. Lineerleştirme L(8,12) = 2 + (1/12)·0,12 = 2,01 verir.'
      ),
      mcq(
        'derivative-basics-o2',
        'orta',
        'Sürekli f fonksiyonunun türevi f′(x) = (x + 2)²(x − 1)(x − 4) olarak veriliyor. f fonksiyonu hangi x noktasında yerel maksimum yapar?',
        ['x = −2', 'x = 4', 'x = 1', 'x = −2 ve x = 1'],
        2,
        '(x + 2)² ≥ 0 olduğundan x = −2’de f′ işaret değiştirmez (+ → +). x = 1’de f′ işareti (+)’dan (−)’ye geçtiği için yerel maksimum yalnız x = 1’dedir; x = 4 yerel minimumdur.'
      ),
      mcq(
        'derivative-basics-z1',
        'zor',
        'f(x) = (x − 2)^(2/3) fonksiyonunun x = 2 noktasındaki davranışı için hangisi doğrudur?',
        [
          'Süreklidir ve f′(2) = 0 olduğundan yatay teğeti vardır',
          'Süreksizdir, dolayısıyla türevlenebilir değildir',
          'Süreklidir; sol fark oranı −∞, sağ fark oranı +∞ olduğundan türevi yoktur (düşey sivri uç)',
          'Süreklidir ve sol/sağ türevleri sırasıyla −2/3 ve +2/3’tür'
        ],
        2,
        'f(2) = 0 ve lim[x→2] f(x) = 0 olduğundan f süreklidir. Fark oranı h^(2/3)/h = 1/h^(1/3) olup h → 0⁻ için −∞’a, h → 0⁺ için +∞’a gittiğinden x = 2’de sonlu türev yoktur; grafik düşey sivri uç (kasp) oluşturur.'
      ),
      mcq(
        'derivative-basics-z2',
        'zor',
        'İki kez türevlenebilir bir f fonksiyonunun türev grafiği y = f′(x), x = 3 noktasında yerel minimum yapmakta ve f′(3) = 2 değerini almaktadır. Özgün f grafiği hakkında x = 3 çevresinde hangisi kesinlikle doğrudur?',
        [
          'f, x = 3’te yerel minimum yapar',
          'f, x = 3’te artmaktadır ve (3, f(3)) bir büküm (enfleksiyon) noktasıdır',
          'f, x = 3’te yatay teğete sahiptir',
          'f, x = 3’ün solunda azalan, sağında artandır'
        ],
        1,
        'f′(3) = 2 > 0 olduğu için f bu çevrede artmaktadır (yerel minimum veya yatay teğet yoktur). f′ grafiği x = 3’te yerel minimum yaptığından f′ solda azalır (f″ < 0), sağda artar (f″ > 0); yani f’de konkavlık değişir ve x = 3 büküm noktasıdır.'
      )
    ],

    'derivative-rules': [
      mcq(
        'derivative-rules-k1',
        'kolay',
        'f(x) = x³ cos x fonksiyonunun türevi f′(x) hangisidir?',
        ['−3x² sin x', '3x² cos x + x³ sin x', '3x² cos x − x³ sin x', '3x² sin x − x³ cos x'],
        2,
        'Çarpım kuralıyla (x³)′ cos x + x³ (cos x)′ = 3x² cos x − x³ sin x bulunur.'
      ),
      mcq(
        'derivative-rules-k2',
        'kolay',
        'f(x) = sin(2x) fonksiyonunun üçüncü türevi f‴(x) hangisidir?',
        ['−8 cos(2x)', '8 cos(2x)', '−8 sin(2x)', '−2 cos(2x)'],
        0,
        'Sırasıyla f′(x) = 2 cos(2x), f″(x) = −4 sin(2x) ve f‴(x) = −8 cos(2x) elde edilir; her adımda zincir kuralından 2 çarpanı gelir.'
      ),
      mcq(
        'derivative-rules-o1',
        'orta',
        'f(x) = tan(3x) / x (x ≠ 0, cos(3x) ≠ 0) fonksiyonunun türevi hangisidir?',
        [
          '3 sec²(3x)',
          '[x sec²(3x) − tan(3x)] / x²',
          '[tan(3x) − 3x sec²(3x)] / x²',
          '[3x sec²(3x) − tan(3x)] / x²'
        ],
        3,
        'Bölüm kuralında payın türevi (tan(3x))′ = 3 sec²(3x), paydanın türevi 1’dir. Dolayısıyla f′(x) = [3x sec²(3x) − tan(3x)] / x² olur.'
      ),
      mcq(
        'derivative-rules-o2',
        'orta',
        'sin(xy) = x + y eğrisinin (0, 0) noktasındaki teğet eğimi y′(0) kaçtır?',
        ['0', '−1', '1', 'Tanımsız'],
        1,
        'Her iki tarafın x’e göre türevi cos(xy)·(y + xy′) = 1 + y′ verir. (0, 0) noktası yerleştirildiğinde cos(0)·0 = 1 + y′ ⇒ y′ = −1 bulunur.'
      ),
      mcq(
        'derivative-rules-z1',
        'zor',
        'x³ + y³ = 9 eğrisinin (1, 2) noktasındaki ikinci türevi y″ kaçtır?',
        ['−1/4', '−9/16', '−7/16', '9/16'],
        1,
        'x² + y²y′ = 0 denkleminden (1, 2)’de y′ = −1/4 bulunur. Denklem tekrar türevlenince 2x + 2y(y′)² + y²y″ = 0 çıkar; değerler konulduğunda 2 + 4·(1/16) + 4y″ = 0 ⇒ y″ = −9/16 elde edilir.'
      ),
      mcq(
        'derivative-rules-z2',
        'zor',
        'f(2) = 3, f′(2) = −4, g(1) = 2, g′(1) = 5 ve h(x) = [f(g(x))]² olduğuna göre h′(1) kaçtır?',
        ['−60', '−24', '120', '−120'],
        3,
        'Üç katmanlı zincir kuralıyla h′(x) = 2 f(g(x)) · f′(g(x)) · g′(x) yazılır. x = 1 için h′(1) = 2·f(2)·f′(2)·g′(1) = 2·3·(−4)·5 = −120 bulunur.'
      )
    ],

    transcendentals: [
      mcq(
        'transcendentals-k1',
        'kolay',
        'f(x) = 3ˣ + ln(5x) (x > 0) fonksiyonunun türevi f′(x) hangisidir?',
        ['3ˣ ln 3 + 1/x', '3ˣ + 1/(5x)', 'x·3^(x−1) + 1/x', '3ˣ ln 3 + 5/x'],
        0,
        '(aˣ)′ = aˣ ln a olduğundan (3ˣ)′ = 3ˣ ln 3’tür. Ayrıca ln(5x) = ln 5 + ln x olduğundan türevi 5/(5x) = 1/x olur.'
      ),
      mcq(
        'transcendentals-k2',
        'kolay',
        'f(x) = tanh(4x) fonksiyonunun türevi hangisidir?',
        ['−4 sech²(4x)', '4 / sinh²(4x)', '4 sech²(4x)', 'sech²(4x)'],
        2,
        '(tanh u)′ = sech²(u)·u′ = u′/cosh²(u) kuralı gereği u = 4x, u′ = 4 ile f′(x) = 4 sech²(4x) elde edilir.'
      ),
      mcq(
        'transcendentals-o1',
        'orta',
        'f(x) = x³ + 2x + 1 fonksiyonu tüm ℝ’de kesin artan olup tersi f⁻¹ vardır. (f⁻¹)′(4) değeri kaçtır?',
        ['1/50', '5', '1/2', '1/5'],
        3,
        'f(a) = 4 denklemi a³ + 2a + 1 = 4 ⇒ a = 1 verir (f′(x) = 3x² + 2 > 0 olduğundan tektir). Ters fonksiyon türeviyle (f⁻¹)′(4) = 1/f′(1) = 1/5 bulunur.'
      ),
      mcq(
        'transcendentals-o2',
        'orta',
        'y = arcosh(eˣ) (x > 0) fonksiyonunun türevi en sade biçimde hangisidir?',
        ['1 / √(e^(2x) − 1)', 'eˣ / √(e^(2x) − 1)', 'eˣ / √(e^(2x) + 1)', 'eˣ / √(1 − e^(2x))'],
        1,
        'x > 0 için u = eˣ > 1 sağlanır. (arcosh u)′ = u′/√(u² − 1) formülüne u′ = eˣ yerleştirildiğinde y′ = eˣ/√(e^(2x) − 1) çıkar.'
      ),
      mcq(
        'transcendentals-z1',
        'zor',
        'f(x) = arcsec(2x) (|x| > 1/2) fonksiyonunun x = −1 noktasındaki türevi f′(−1) kaçtır?',
        ['−1/√3', '2/√3', '1/√3', '−2/√3'],
        2,
        '(arcsec u)′ = u′/(|u|√(u² − 1)) olduğundan f′(x) = 2/(|2x|√(4x² − 1)) = 1/(|x|√(4x² − 1)) olur. x = −1’de |−1| = 1 konulduğunda f′(−1) = 1/√3 > 0 elde edilir; mutlak değer unutulursa işaret hatalı çıkar.'
      ),
      mcq(
        'transcendentals-z2',
        'zor',
        'g(x) = artanh(x) ve h(x) = arcoth(x) fonksiyonlarının ikisinin de türev formülü 1/(1 − x²) biçimindedir. Bu iki fonksiyon neden bir sabit farkıyla aynı fonksiyon değildir?',
        [
          'Tanım kümeleri tamamen ayrık olduğu için: artanh yalnız |x| < 1 üzerinde (türev > 0), arcoth yalnız |x| > 1 üzerinde (türev < 0) tanımlıdır',
          'arcoth(x) türevinde payda x² + 1 olduğu için formüller aslında farklıdır',
          'İkisi de tüm ℝ ∖ {±1} üzerinde tanımlıdır fakat aralarında π/2 farkı vardır',
          'artanh x çift, arcoth x tek fonksiyon olduğu için türev işaretleri zıttır'
        ],
        0,
        'Aynı 1/(1 − x²) cebirsel ifadesi farklı bölgelerde geçerlidir: artanh yalnız |x| < 1’de tanımlı olup türevi pozitiftir; arcoth ise yalnız |x| > 1’de tanımlı olup türevi negatiftir. Tanım kümeleri kesişmediğinden sabit farkla özdeş olamazlar.'
      )
    ],

    'lhopital-extrema': [
      mcq(
        'lhopital-extrema-k1',
        'kolay',
        'lim[x→0] (e^(3x) − 1) / (2x) limiti kaçtır?',
        ['3/2', '1/2', '3', '0'],
        0,
        '0/0 belirsizliğinde pay ve payda ayrı türevlenir: lim[x→0] (3e^(3x))/2 = 3/2.'
      ),
      mcq(
        'lhopital-extrema-k2',
        'kolay',
        'lim[x→1] (x² + 2) / (x + 1) limitini hesaplarken L’Hôpital kuralı neden uygulanamaz?',
        [
          'Paydanın türevi 0 olduğu için',
          '0/0 veya ∞/∞ belirsizliği yoktur; doğrudan yerine koyma 3/2 verir',
          'Fonksiyon x = 1’de türevlenemediği için',
          'Limiti sonsuz olduğu için'
        ],
        1,
        'x = 1 konulduğunda 3/2 elde edilir; 0/0 veya ∞/∞ belirsizliği yoktur. Kural hatalı uygulanırsa 2x/1 → 2 yanlış sonucu çıkar.'
      ),
      mcq(
        'lhopital-extrema-o1',
        'orta',
        'lim[x→0] (1 + 4x)^(1/x) limiti kaçtır?',
        ['4', '1', 'e⁴', 'e^(1/4)'],
        2,
        '1^∞ belirsizliğinde ln y = ln(1 + 4x)/x (0/0) yazılır. L’Hôpital ile 4/(1 + 4x) → 4 bulunduğundan asıl limit e⁴ olur.'
      ),
      mcq(
        'lhopital-extrema-o2',
        'orta',
        'f(x) = x³ − 3x² + 2 fonksiyonunun [−1, 4] kapalı aralığındaki mutlak maksimum değeri kaçtır?',
        ['2', '−2', '16', '18'],
        3,
        'Kritik sayılar f′(x) = 3x(x − 2) = 0 denkleminden x = 0 ve x = 2’dir. Uçlarla birlikte f(−1) = −2, f(0) = 2, f(2) = −2, f(4) = 18 karşılaştırılır; mutlak maksimum sağ uç noktada 18’dir.'
      ),
      mcq(
        'lhopital-extrema-z1',
        'zor',
        'f(x) = 1 − x^(2/3) fonksiyonu [−1, 1] aralığında f(−1) = f(1) = 0 sağladığı hâlde (−1, 1) içinde f′(c) = 0 olan hiçbir c yoktur. Bunun nedeni ve [−1, 1]’deki mutlak maksimumu hangisidir?',
        [
          'Rolle’ün açık aralıkta türevlenebilirlik şartı x = 0’da bozulur; mutlak maksimum x = 0’da 1’dir',
          'Fonksiyon x = 0’da süreksiz olduğu için mutlak maksimumu yoktur',
          'Rolle Teoremi bu fonksiyonda geçersizdir ve mutlak maksimum uç noktalarda 0’dır',
          'f′(0) = 0 olduğu için aslında çelişki yoktur'
        ],
        0,
        'f(x) = 1 − x^(2/3) fonksiyonu [−1, 1]’de süreklidir (mutlak ekstremum alır) fakat f′(x) = −2/(3x^(1/3)) sıfırda tanımsızdır; bu yüzden Rolle’ün (−1, 1) türevlenebilirlik koşulu sağlanmaz. Mutlak maksimum, türevsiz kritik nokta x = 0’da f(0) = 1 olarak alınır.'
      ),
      mcq(
        'lhopital-extrema-z2',
        'zor',
        'Tüm ℝ üzerinde türevlenebilir bir f fonksiyonu için f(1) = 4 ve her x ∈ [1, 5] için 2 ≤ f′(x) ≤ 3 sağlanıyor. Ortalama Değer Teoremi ile f(5) için elde edilen en dar kesin aralık hangisidir?',
        ['[6, 7]', '[8, 12]', '[14, 19]', '[12, 16]'],
        3,
        'Ortalama Değer Teoremi gereği bir c ∈ (1, 5) için f(5) − f(1) = 4 f′(c) olur. 2 ≤ f′(c) ≤ 3 eşitsizliği 4 ile çarpılıp f(1) = 4 eklendiğinde 12 ≤ f(5) ≤ 16 bulunur.'
      )
    ],

    'curve-analysis': [
      mcq(
        'curve-analysis-k1',
        'kolay',
        'İki kez türevlenebilir bir f fonksiyonu için f′(2) = 0 ve f″(2) = −5 ise x = 2 noktasında hangisi kesindir?',
        ['Yerel minimum vardır', 'Yerel maksimum vardır', 'Büküm noktası vardır', 'Test kararsızdır'],
        1,
        'İkinci türev testine göre f′(2) = 0 ve f″(2) = −5 < 0 (aşağı konkav) olduğundan x = 2 noktasında yerel maksimum vardır.'
      ),
      mcq(
        'curve-analysis-k2',
        'kolay',
        'f(x) = x³ − 6x² + 5 fonksiyonunun grafiği hangi aralıkta yukarı konkavdır (konvekstir)?',
        ['(−∞, 2)', '(0, 4)', '(2, ∞)', '(−∞, 0)'],
        2,
        'f″(x) = 6x − 12’dir. Yukarı konkavlık f″(x) > 0 ⇔ x > 2 koşuluyla (2, ∞) aralığında sağlanır.'
      ),
      mcq(
        'curve-analysis-o1',
        'orta',
        'f(x) = x⁴ − 6x² + 4 fonksiyonunun büküm (enfleksiyon) noktalarının x koordinatları hangileridir?',
        ['x = −1 ve x = 1', 'Yalnız x = 0', 'x = −√3, x = 0 ve x = √3', 'Büküm noktası yoktur'],
        0,
        'f″(x) = 12(x − 1)(x + 1) ifadesi x = −1 ve x = 1’de işaret değiştirir (sırasıyla +, −, +). Polinom her yerde sürekli olduğundan iki büküm noktası x = −1 ve x = 1’dedir.'
      ),
      mcq(
        'curve-analysis-o2',
        'orta',
        'f(x) = (2x² − 3x + 5) / (x − 2) fonksiyonunun eğik asimptotu hangisidir?',
        ['y = 2x − 3', 'y = 2x − 1', 'y = 2x + 5', 'y = 2x + 1'],
        3,
        'Polinom bölmesiyle f(x) = 2x + 1 + 7/(x − 2) yazılır. x → ±∞ iken kalan 7/(x − 2) → 0 olduğundan eğik asimptot y = 2x + 1 doğrusudur.'
      ),
      mcq(
        'curve-analysis-z1',
        'zor',
        'f(x) = x⁴, g(x) = −x⁴ ve h(x) = x³ fonksiyonlarının üçü de x = 0’da ilk iki türevi sıfırlar. Bu üç örnek birlikte ikinci türev testi hakkında neyi kanıtlar?',
        [
          'f″(c) = 0 ise x = c her zaman büküm noktasıdır',
          'f″(c) = 0 ise yerel ekstremum kesinlikle yoktur',
          'f″(c) = 0 olduğunda test kararsızdır; yerel minimum, yerel maksimum veya ekstremumsuzluk üçü de mümkündür',
          'f″(c) = 0 ise f‴(c) ≠ 0 olmak zorundadır'
        ],
        2,
        'x⁴ yerel minimum, −x⁴ yerel maksimum ve x³ ise ekstremumsuz büküm verirken üçünde de ilk iki türev sıfırda 0’dır. Dolayısıyla f″(c) = 0 durumunda test karar vermez; birinci türev işaret tablosuna geçilir.'
      ),
      mcq(
        'curve-analysis-z2',
        'zor',
        'f(x) = (x³ + x² − 2x + 1) / (x² + 1) fonksiyonunun eğik asimptotu ve grafiğin bu asimptotu kestiği nokta hangisidir?',
        [
          'Asimptot y = x + 1; grafik asimptotu (0, 1) noktasında keser',
          'Asimptot y = x + 1; grafik hiçbir asimptotu kesemez',
          'Asimptot y = x − 2; grafik asimptotu (0, −2) noktasında keser',
          'Asimptot y = x + 1; grafik asimptotu (1, 2) noktasında keser'
        ],
        0,
        'Polinom bölmesiyle f(x) = x + 1 − 3x/(x² + 1) elde edilir; eğik asimptot y = x + 1’dir. Kesişim için kalan −3x/(x² + 1) = 0 çözülünce x = 0 ve y = 1 bulunur; grafik asimptotu (0, 1)’de kesip üstten alta geçer.'
      )
    ]
  };

  /* Her modül için 2 yeni çözümlü örnek (1 orta + 1 zor = 20 örnek) */
  const newExamplesByModule = {
    numbers: [
      worked(
        'Çift katlı köklü rasyonel eşitsizlik',
        'orta',
        '(x − 2)²(x + 3) / (x − 1) ≥ 0 eşitsizliğinin reel çözüm kümesini işaret tablosuyla bul.',
        [
          'Pay kökleri x = −3 (tek katlı) ve x = 2 (çift katlı), payda kökü x = 1 (tek katlı, kesinlikle hariç) olarak belirlenir.',
          'Kritik noktalar −3 < 1 < 2 sırasıyla sayı doğrusuna dizilir; en sağ aralık (2, ∞) baş katsayılar pozitif olduğundan (+) ile başlar.',
          'Sağdan sola geçişte çift katlı x = 2 kökünde işaret değişmez (+ kalır); tek katlı x = 1 ve x = −3 köklerinde işaret değişir: sırasıyla (+), (−), (+), (+).',
          '≥ 0 koşulu (+) bölgeler olan (−∞, −3) ile (1, 2) ∪ (2, ∞) aralıklarını seçer. Pay kökleri x = −3 ve x = 2 ifadeyi 0 yaptığından dâhildir; böylece (1, 2) ∪ {2} ∪ (2, ∞) birleşerek (1, ∞) olur (eşitsizlik > 0 olsaydı x = 2 hariç bırakılırdı).'
        ],
        R`\frac{(x-2)^2(x+3)}{x-1}\ge 0\quad(x\ne 1)\ \Longrightarrow\ x\in(-\infty,-3]\cup(1,\infty)`,
        '(−∞, −3] ∪ (1, ∞)'
      ),
      worked(
        'De Moivre teoremi ile yüksek kompleks kuvvet',
        'zor',
        'z = −√3 + i kompleks sayısı için z⁶ değerini kutupsal gösterim ve De Moivre teoremiyle hesapla.',
        [
          'Modülü hesapla: r = √((−√3)² + 1²) = √(3 + 1) = 2.',
          'Argümanı bölgesiyle belirle: a = −√3 < 0 ve b = 1 > 0 olduğundan nokta II. bölgededir; cos θ = −√3/2 ve sin θ = 1/2 veren esas argüman θ = 5π/6 olur.',
          'Kutupsal biçimde z = 2(cos(5π/6) + i sin(5π/6)) yaz ve De Moivre teoremini uygula: z⁶ = 2⁶[cos(6·5π/6) + i sin(6·5π/6)] = 64[cos(5π) + i sin(5π)].',
          '5π = 4π + π ≡ π (mod 2π) olduğundan cos(5π) = −1 ve sin(5π) = 0 yerleştirilir; sonuç z⁶ = −64 bulunur.'
        ],
        R`z=-\sqrt{3}+i=2\!\left(\cos\frac{5\pi}{6}+i\sin\frac{5\pi}{6}\right)\ \Longrightarrow\ z^6=2^6\bigl(\cos 5\pi+i\sin 5\pi\bigr)=-64`,
        'z⁶ = −64'
      )
    ],

    sequences: [
      worked(
        '(aⁿ + bⁿ)^(1/n) dizisinde Sıkıştırma Teoremi',
        'orta',
        'aₙ = (2ⁿ + 7ⁿ)^(1/n) dizisinin n → ∞ limitini Sıkıştırma Teoremi ile kanıtlayarak hesapla.',
        [
          'Baskın taban 7 olduğundan her n ≥ 1 için 7ⁿ < 2ⁿ + 7ⁿ < 7ⁿ + 7ⁿ = 2·7ⁿ çift eşitsizliğini kur.',
          'Pozitif sayılarda n. kök fonksiyonu kesin artan olduğundan her terimin 1/n kuvvetini al: 7 < (2ⁿ + 7ⁿ)^(1/n) < 2^(1/n)·7.',
          'c = 2 > 0 için temel kök limiti 2^(1/n) → 1 olduğundan üst sınır dizisi 2^(1/n)·7 → 1·7 = 7 olur.',
          'Alt sınır sabit 7 ve üst sınır 7’ye yakınsadığından Sıkıştırma Teoremi ile lim[n→∞] aₙ = 7 elde edilir.'
        ],
        R`7<(2^n+7^n)^{1/n}<2^{1/n}\cdot 7\quad(n\ge 1),\qquad \lim_{n\to\infty}2^{1/n}\cdot 7=7\ \Longrightarrow\ \lim_{n\to\infty}a_n=7`,
        'aₙ → 7'
      ),
      worked(
        'Köklü özyinelemeli dizide monotonluk, sınırlılık ve limit',
        'zor',
        'a₁ = √2 ve aₙ₊₁ = √(2 + aₙ) (n ≥ 1) dizisinin yakınsak olduğunu kanıtla ve limitini bul.',
        [
          'Üst sınır (tümevarım): 0 < a₁ = √2 < 2’dir. 0 < aₙ < 2 varsayılırsa 2 < 2 + aₙ < 4 ⇒ √2 < √(2 + aₙ) < 2 olur; dolayısıyla tüm n ≥ 1 için 0 < aₙ < 2 korunur.',
          'Artanlık: aₙ₊₁² − aₙ² = 2 + aₙ − aₙ² = (2 − aₙ)(aₙ + 1) yazılır. 0 < aₙ < 2 iken iki çarpan da pozitif olduğundan aₙ₊₁² > aₙ² ve pozitiflikten aₙ₊₁ > aₙ elde edilir.',
          'Yakınsaklık: Dizi kesin artan ve üstten 2 ile sınırlı olduğundan Monoton Yakınsaklık Teoremi gereği sonlu bir L ∈ [√2, 2] limitine yakınsar.',
          'Limit denklemi: Karekök fonksiyonunun sürekliliğiyle L = √(2 + L) ⇒ L² − L − 2 = (L − 2)(L + 1) = 0 çözülür; L ≥ √2 > 0 olduğundan L = −1 elenir ve L = 2 bulunur.'
        ],
        R`a_{n+1}^2-a_n^2=(2-a_n)(a_n+1)>0\ (0<a_n<2),\qquad L=\sqrt{2+L}\ \Longrightarrow\ L^2-L-2=0\ \Longrightarrow\ L=2`,
        'Dizi yakınsaktır ve L = 2'
      )
    ],

    functions: [
      worked(
        'Ters trigonometrik bileşkenin tam değeri: sin(2 arctan(1/3))',
        'orta',
        'sin(2 arctan(1/3)) ve cos(2 arctan(1/3)) değerlerini dik üçgen ve çift açı özdeşliğiyle tam olarak hesapla.',
        [
          'θ = arctan(1/3) tanımla. Girdi 1/3 > 0 olduğundan θ ∈ (0, π/2) birinci bölgededir ve tan θ = 1/3 sağlanır.',
          'Karşı dik kenarı 1, komşu dik kenarı 3 olan dik üçgende hipotenüs √(1² + 3²) = √10 hesaplanır.',
          'Üçgenden sin θ = 1/√10 ve cos θ = 3/√10 okunur.',
          'Çift açı özdeşliklerini uygula: sin(2θ) = 2 sin θ cos θ = 2·(1/√10)·(3/√10) = 6/10 = 3/5 ve cos(2θ) = cos²θ − sin²θ = 9/10 − 1/10 = 4/5.'
        ],
        R`\theta=\arctan\frac13\ \Longrightarrow\ \sin\theta=\frac{1}{\sqrt{10}},\ \cos\theta=\frac{3}{\sqrt{10}}\ \Longrightarrow\ \sin(2\theta)=\frac35,\ \cos(2\theta)=\frac45`,
        'sin(2 arctan(1/3)) = 3/5, cos(2 arctan(1/3)) = 4/5'
      ),
      worked(
        'Sadeleştirme sonrası bileşke tanım kümesi tuzağı',
        'zor',
        'f(x) = x / (x − 3) ve g(x) = 3 / (x + 1) fonksiyonları için (f ∘ g)(x) kuralını ve gerçek tanım kümesini bul.',
        [
          'Önce bileşenlerin doğal tanım kümelerini yaz: D_f = ℝ ∖ {3} ve D_g = ℝ ∖ {−1}.',
          'Bileşke tanım kümesi D_{f∘g} = {x ∈ D_g : g(x) ∈ D_f} koşulunu kur: ilk şart x ≠ −1, ikinci şart 3/(x + 1) ≠ 3 ⇒ x + 1 ≠ 1 ⇒ x ≠ 0 verir.',
          'x ∈ ℝ ∖ {−1, 0} için kuralı sadeleştir: (f ∘ g)(x) = [3/(x + 1)] / [3/(x + 1) − 3] = 3 / (−3x) = −1/x.',
          'Sadeleşmiş −1/x ifadesi x = −1’de tanımlı görünse de g(−1) tanımsız olduğundan x = −1 geri kazanılamaz; gerçek tanım kümesi ℝ ∖ {−1, 0} olur.'
        ],
        R`(f\circ g)(x)=\frac{\frac{3}{x+1}}{\frac{3}{x+1}-3}=-\frac{1}{x},\qquad D_{f\circ g}=\{x\ne -1:\ g(x)\ne 3\}=\mathbb{R}\setminus\{-1,0\}`,
        '(f ∘ g)(x) = −1/x, tanım kümesi ℝ ∖ {−1, 0}'
      )
    ],

    limits: [
      worked(
        'L’Hôpital olmadan (cos(4x) − 1) / x² limiti',
        'orta',
        'lim[x→0] (cos(4x) − 1) / x² limitini temel trigonometrik limitlerle (L’Hôpital kullanmadan) hesapla.',
        [
          'x = 0 konulduğunda 0/0 belirsizliği doğar; yarım açı özdeşliğiyle cos(4x) − 1 = −(1 − cos(4x)) = −2 sin²(2x) yaz.',
          'Kesri temel sin u / u kalıbına göre düzenle: −2 sin²(2x) / x² = −2 · 4 · [sin(2x)/(2x)]² = −8 · [sin(2x)/(2x)]².',
          'u = 2x dönüşümüyle x → 0 iken u → 0 ve sin u / u → 1 temel radyan limiti uygulanır.',
          'Kuvvet ve sabit kat limit kurallarıyla sonuç −8 · 1² = −8 bulunur.'
        ],
        R`\lim_{x\to 0}\frac{\cos(4x)-1}{x^2}=\lim_{x\to 0}\frac{-2\sin^2(2x)}{x^2}=-8\left(\lim_{x\to 0}\frac{\sin 2x}{2x}\right)^2=-8`,
        '−8'
      ),
      worked(
        'Negatif sonsuzda |x| = −x: kesirli kök ve eşlenik fark',
        'zor',
        'x → −∞ için (3x − 2) / √(4x² + 5) ve √(x² − 4x) + x limitlerini ayrı ayrı hesapla.',
        [
          'İlk limitte √(4x² + 5) = |x|√(4 + 5/x²) yazılır; x → −∞ yönünde x < 0 olduğundan |x| = −x alınır.',
          'Pay ve payda x ile bölününce (3 − 2/x) / (−√(4 + 5/x²)) elde edilir ve 2/x, 5/x² → 0 olduğundan ilk limit −3/2 bulunur.',
          'İkinci limitte √(x² − 4x) → +∞ ve x → −∞ olduğundan ∞ − ∞ belirsizliği vardır; eşlenik √(x² − 4x) − x ile çarpıp bölerek −4x / [√(x² − 4x) − x] kesrini kur.',
          'x < 0 için kökten yine |x| = −x çıkar: payda −x[√(1 − 4/x) + 1] olur; x sadeleşince −4 / [−(√(1 − 4/x) + 1)] → 4/(1 + 1) = 2 elde edilir.'
        ],
        R`\lim_{x\to-\infty}\frac{3x-2}{\sqrt{4x^2+5}}=\lim_{x\to-\infty}\frac{3-2/x}{-\sqrt{4+5/x^2}}=-\frac32,\qquad \lim_{x\to-\infty}\!\left(\sqrt{x^2-4x}+x\right)=\lim_{x\to-\infty}\frac{-4x}{-x\bigl(\sqrt{1-4/x}+1\bigr)}=2`,
        'İlk limit −3/2, ikinci limit 2'
      )
    ],

    continuity: [
      worked(
        'Parçalı fonksiyonda süreklilik ve türevlenebilirlik için iki parametre',
        'orta',
        'f(x) = cx + d (x ≤ 2) ve f(x) = x³ − 4x (x > 2) fonksiyonunun x = 2’de hem sürekli hem türevlenebilir olması için c ve d sabitlerini bul.',
        [
          'Önce süreklilik şartını yaz: f(2) = lim[x→2⁻] f(x) = 2c + d ve sağ limit lim[x→2⁺] (x³ − 4x) = 8 − 8 = 0 olduğundan 2c + d = 0 olmalıdır.',
          '2c + d = 0 sağlandığında f(2) = 0 olur. Sol fark oranı [c(2 + h) + d − (2c + d)]/h = c → c (sol türev c).',
          'Sağ fark oranı [(2 + h)³ − 4(2 + h) − 0]/h = (8h + 6h² + h³)/h = 8 + 6h + h² → 8 (sağ türev 8).',
          'Türevlenebilirlik için sol ve sağ türev eşitlenir: c = 8; bunu 2c + d = 0 denklemine koyunca d = −16 bulunur.'
        ],
        R`\begin{cases}2c+d=2^3-4(2)=0\\ c=\left.(3x^2-4)\right|_{x=2}=8\end{cases}\ \Longrightarrow\ c=8,\quad d=-16`,
        'c = 8, d = −16 ve f′(2) = 8'
      ),
      worked(
        'Ara Değer ve Rolle teoremleriyle tek kök ispatı',
        'zor',
        'cos x = 2x − 1 denkleminin [0, π/2] aralığında tam olarak bir reel kökü olduğunu Ara Değer ve Rolle teoremleriyle kanıtla.',
        [
          'g(x) = cos x − 2x + 1 fonksiyonunu tanımla; cos x ve 2x − 1 her yerde türevlenebilir olduğundan g, [0, π/2]’de sürekli ve (0, π/2)’de türevlenebilirdir.',
          'Kök varlığı (Ara Değer Teoremi): g(0) = cos 0 + 1 = 2 > 0 ve g(π/2) = 0 − π + 1 = 1 − π < 0 olduğundan (0, π/2) içinde en az bir c kökü vardır.',
          'Kök tekliği (Rolle Teoremi): İki farklı a < b kökü olsaydı g(a) = g(b) = 0 koşuluyla Rolle Teoremi bir ξ ∈ (a, b) için g′(ξ) = 0 verirdi.',
          'Oysa g′(x) = −sin x − 2 ve sin x ≥ −1 olduğundan her x için g′(x) ≤ −1 < 0 olur; sıfır olamaması çelişki doğurur ve kökün tekliğini kanıtlar.'
        ],
        R`g(x)=\cos x-2x+1:\quad g(0)=2>0,\ g\!\left(\frac\pi2\right)=1-\pi<0\ \text{(IVT)};\qquad g'(x)=-\sin x-2\le -1<0\ \text{(Rolle)}`,
        '[0, π/2] aralığında tam olarak 1 reel kök vardır'
      )
    ],

    'derivative-basics': [
      worked(
        'Lineerleştirme ve konkavlık ile yaklaşım hatası yönü',
        'orta',
        'f(x) = √x için a = 16 noktasında lineerleştirme L(x) kurarak √16,4 değerini tahmin et ve tahminin gerçek değerden büyük mü küçük mü olduğunu gerekçelendir.',
        [
          'Dayanak noktası a = 16 için f(16) = √16 = 4 ve f′(x) = 1/(2√x) olduğundan f′(16) = 1/8 hesaplanır.',
          'Lineerleştirme (teğet doğru) formülünü kur: L(x) = f(16) + f′(16)(x − 16) = 4 + (1/8)(x − 16).',
          'x = 16,4 yerleştirilince dx = 0,4 ve L(16,4) = 4 + (1/8)·0,4 = 4,05 doğrusal tahmini bulunur.',
          'İkinci türev f″(x) = −1/(4x^(3/2)) < 0 (x > 0) olduğundan grafik aşağı konkavdır; teğet doğru eğrinin üstünde kaldığı için 4,05 tahmini gerçek √16,4 değerinden büyüktür (4,05² = 16,4025 > 16,4).'
        ],
        R`L(x)=4+\frac{1}{8}(x-16)\ \Longrightarrow\ \sqrt{16{,}4}\approx L(16{,}4)=4{,}05;\qquad f''(x)=-\frac{1}{4x^{3/2}}<0\Rightarrow L(16{,}4)>\sqrt{16{,}4}`,
        '√16,4 ≈ 4,05 (gerçek değerden büyük tahmin)'
      ),
      worked(
        'f(x) = x − 3x^(1/3) eğrisinde düşey teğet ve monotonluk',
        'zor',
        'f(x) = x − 3x^(1/3) fonksiyonunun türevlenemediği noktayı, yatay teğetlerini ve artan/azalan aralıklarını belirle.',
        [
          'f tüm ℝ üzerinde süreklidir. x ≠ 0 için türev f′(x) = 1 − x^(−2/3) = (x^(2/3) − 1) / x^(2/3) olur.',
          'x = 0 noktasında fark oranı [f(h) − f(0)]/h = (h − 3h^(1/3))/h = 1 − 3/h^(2/3) biçimindedir; h → 0⁻ ve h → 0⁺ için h^(2/3) → 0⁺ olduğundan oran iki yandan da −∞’a gider ve (0, 0)’da düşey teğet oluşur (türev yoktur).',
          'Yatay teğetler f′(x) = 0 ⇔ x^(2/3) = 1 ⇔ x = ±1 noktalarındadır: (−1, 2) ve (1, −2).',
          'İşaret tablosu: x < −1 ve x > 1 için f′ > 0; −1 < x < 0 ile 0 < x < 1 için f′ < 0. f sıfırda sürekli olduğundan (−∞, −1] ve [1, ∞) aralıklarında artan, [−1, 1] aralığının tamamında azalandır.'
        ],
        R`f'(x)=\frac{x^{2/3}-1}{x^{2/3}}\ (x\ne 0),\qquad \lim_{h\to 0}\frac{f(h)-f(0)}{h}=\lim_{h\to 0}\!\left(1-\frac{3}{h^{2/3}}\right)=-\infty`,
        'x = 0’da düşey teğet; yatay teğetler (−1, 2) ve (1, −2); artan (−∞, −1], [1, ∞); azalan [−1, 1]'
      )
    ],

    'derivative-rules': [
      worked(
        'Üç katmanlı trigonometrik zincir kuralı',
        'orta',
        'y = √(1 + sin²(3x)) fonksiyonunun türevini her katmanı açıkça ayırarak hesapla.',
        [
          'Dış katman kareköktür: u = 1 + sin²(3x) seçildiğinde y′ = u′ / (2√(1 + sin²(3x))) olur (kök içi ≥ 1 > 0 olduğundan tüm ℝ’de tanımlıdır).',
          'Orta katmanda (sin²(3x))′ = 2 sin(3x)·(sin(3x))′ uygulanır.',
          'En iç katmanda (sin(3x))′ = 3 cos(3x) elde edilir; dolayısıyla u′ = 6 sin(3x) cos(3x) = 3 sin(6x) olur.',
          '2 çarpanı sadeleştirildiğinde y′ = [3 sin(3x) cos(3x)] / √(1 + sin²(3x)) = [3 sin(6x)] / [2√(1 + sin²(3x))] bulunur.'
        ],
        R`y'=\frac{2\sin(3x)\cdot\cos(3x)\cdot 3}{2\sqrt{1+\sin^2(3x)}}=\frac{3\sin(3x)\cos(3x)}{\sqrt{1+\sin^2(3x)}}=\frac{3\sin(6x)}{2\sqrt{1+\sin^2(3x)}}`,
        'y′ = [3 sin(3x) cos(3x)] / √(1 + sin²(3x))'
      ),
      worked(
        'Kapalı eğride birinci ve ikinci türev: x² − xy + y² = 3',
        'zor',
        'x² − xy + y² = 3 kapalı eğrisinin (1, 2) noktasındaki y′ ve y″ değerlerini hesapla.',
        [
          'Noktayı doğrula: 1² − 1·2 + 2² = 3 olduğundan (1, 2) eğri üzerindedir.',
          'x’e göre ilk kapalı türevi al: 2x − (y + xy′) + 2yy′ = 0 ⇒ 2x − y + (2y − x)y′ = 0.',
          '(1, 2) noktası yerleştirildiğinde 2 − 2 + 3y′ = 0 ⇒ y′(1, 2) = 0 (yatay teğet) bulunur.',
          '2x − y + (2y − x)y′ = 0 denklemini x’e göre bir kez daha türevle: 2 − y′ + (2y′ − 1)y′ + (2y − x)y″ = 0 ⇒ 2 − 2y′ + 2(y′)² + (2y − x)y″ = 0.',
          'x = 1, y = 2, y′ = 0 değerlerini yerleştir: 2 + 3y″ = 0 ⇒ y″(1, 2) = −2/3 elde edilir.'
        ],
        R`2x-y+(2y-x)y'=0\ \Longrightarrow\ y'(1,2)=0;\qquad 2-2y'+2(y')^2+(2y-x)y''=0\ \Longrightarrow\ y''(1,2)=-\frac23`,
        'y′(1, 2) = 0 ve y″(1, 2) = −2/3'
      )
    ],

    transcendentals: [
      worked(
        'Logaritmik türev ile değişken taban ve üs: y = (x² + 1)^(sin x)',
        'orta',
        'y = (x² + 1)^(sin x) fonksiyonunun tüm ℝ üzerinde türevini logaritmik türevle bul ve y′(0) değerini hesapla.',
        [
          'Her x ∈ ℝ için x² + 1 ≥ 1 > 0 olduğundan y > 0’dır ve iki tarafın doğal logaritması alınabilir: ln y = sin x · ln(x² + 1).',
          'Her iki taraf x’e göre türevlenir (sağda çarpım ve zincir kuralı): y′/y = cos x · ln(x² + 1) + sin x · [2x / (x² + 1)].',
          'Son adımda her iki taraf özgün y = (x² + 1)^(sin x) ile çarpılarak y′ yalnız bırakılır.',
          'x = 0 konulduğunda y(0) = 1⁰ = 1, ln(1) = 0 ve sin(0) = 0 olduğundan y′(0) = 1·(0 + 0) = 0 elde edilir.'
        ],
        R`y'=(x^2+1)^{\sin x}\!\left[\cos x\ln(x^2+1)+\frac{2x\sin x}{x^2+1}\right],\qquad y'(0)=1\cdot(0+0)=0`,
        'y′ = (x² + 1)^(sin x)[cos x ln(x² + 1) + (2x sin x)/(x² + 1)]; y′(0) = 0'
      ),
      worked(
        'Negatif argümanda arcsec bileşkesi ve |u| işareti',
        'zor',
        'y = arcsec(x² − 3) fonksiyonunun sonlu türev alanını bul ve x = −1 noktasındaki y′(−1) değerini hesapla.',
        [
          'arcsec(u) fonksiyonunun sonlu türevi için |u| > 1 gerekir: |x² − 3| > 1 ⇒ x² > 4 (|x| > 2) veya x² < 2 (|x| < √2). x = −1 değeri (−√2, √2) içinde kalır ve u(−1) = −2 olup |u| = 2 > 1 sağlanır.',
          'u = x² − 3 ve u′ = 2x ile zincir kuralını kur: y′ = 2x / [|x² − 3| √((x² − 3)² − 1)].',
          'x = −1 noktasında u′ = −2, |u| = |−2| = 2 ve √((−2)² − 1) = √3 değerlerini hesapla.',
          'Yerine koy: y′(−1) = (−2) / (2√3) = −1/√3 = −√3/3 < 0. Mutlak değer |u| atlanırsa hatalı biçimde +√3/3 çıkardı; oysa x = −1 çevresinde x artarken x² − 3 azaldığı ve arcsec artan olduğu için eğim gerçekten negatiftir.'
        ],
        R`y'=\frac{2x}{|x^2-3|\sqrt{(x^2-3)^2-1}},\qquad y'(-1)=\frac{2(-1)}{|-2|\sqrt{(-2)^2-1}}=-\frac{1}{\sqrt{3}}=-\frac{\sqrt{3}}{3}`,
        'Türev alanı |x| < √2 veya |x| > 2; y′(−1) = −√3/3'
      )
    ],

    'lhopital-extrema': [
      worked(
        '1^∞ belirsizliğinde logaritma ve L’Hôpital: (1 − 2/x)^(3x)',
        'orta',
        'lim[x→+∞] (1 − 2/x)^(3x) limitini logaritmik dönüşüm ve L’Hôpital kuralıyla hesapla.',
        [
          'x > 2 için 1 − 2/x > 0 olduğundan y = (1 − 2/x)^(3x) > 0’dır ve x → +∞ iken 1^∞ belirsizliği oluşur.',
          'İki tarafın doğal logaritmasını al ve 0/0 bölümüne çevir: ln y = 3x ln(1 − 2/x) = [3 ln(1 − 2/x)] / (1/x).',
          'Pay ve payda 0’a gittiğinden L’Hôpital uygula: payın türevi 3·[1/(1 − 2/x)]·(2/x²) = 6/[x²(1 − 2/x)], paydanın türevi −1/x² olur.',
          'Oran sadeleşince −6/(1 − 2/x) → −6 bulunur. Üstel fonksiyonun sürekliliğiyle asıl limit lim y = e⁻⁶ elde edilir.'
        ],
        R`\ln y=\frac{3\ln(1-2/x)}{1/x}\ \xrightarrow{\text{L'Hôpital}}\ \lim_{x\to+\infty}\frac{-6}{1-2/x}=-6\ \Longrightarrow\ \lim_{x\to+\infty}\left(1-\frac2x\right)^{3x}=e^{-6}`,
        'e⁻⁶'
      ),
      worked(
        'Ortalama Değer Teoremi ile x/(1 + x) < ln(1 + x) < x ispatı',
        'zor',
        'Her x > 0 için x/(1 + x) < ln(1 + x) < x çift eşitsizliğini Ortalama Değer Teoremi ile kanıtla.',
        [
          'Sabit bir x > 0 seç ve f(t) = ln(1 + t) fonksiyonunu [0, x] aralığında incele. 1 + t ≥ 1 > 0 olduğundan f, [0, x]’te sürekli ve (0, x)’te türevlenebilirdir; f′(t) = 1/(1 + t).',
          'Ortalama Değer Teoremi gereği bir c ∈ (0, x) noktası için [f(x) − f(0)]/(x − 0) = f′(c) yani [ln(1 + x) − ln 1]/x = 1/(1 + c) sağlanır.',
          '0 < c < x olduğundan 1 < 1 + c < 1 + x eşitsizliği geçerlidir. Pozitif ifadelerin çarpmaya göre tersi alındığında yön değişir: 1/(1 + x) < 1/(1 + c) < 1.',
          'Orta terim 1/(1 + c) = ln(1 + x)/x yerine yazılıp her taraf pozitif x ile çarpıldığında x/(1 + x) < ln(1 + x) < x ispatı tamamlanır.'
        ],
        R`\frac{\ln(1+x)-\ln 1}{x-0}=\frac{1}{1+c}\ (0<c<x),\qquad \frac{1}{1+x}<\frac{1}{1+c}<1\ \Longrightarrow\ \frac{x}{1+x}<\ln(1+x)<x`,
        'Her x > 0 için x/(1 + x) < ln(1 + x) < x sağlanır'
      )
    ],

    'curve-analysis': [
      worked(
        'İki farklı yatay asimptotlu üstel eğri: f(x) = 2 / (1 + e⁻ˣ)',
        'orta',
        'f(x) = 2 / (1 + e⁻ˣ) fonksiyonunun asimptotlarını, monotonluğunu, konkavlığını ve büküm noktasını tam olarak analiz et.',
        [
          'Payda 1 + e⁻ˣ > 1 olduğundan tanım kümesi tüm ℝ’dir ve düşey asimptot yoktur; f(0) = 1’dir.',
          'İki sonsuz yönü ayrı incele: x → +∞ iken e⁻ˣ → 0 olduğundan y = 2 sağ yatay asimptot; x → −∞ iken e⁻ˣ → +∞ olduğundan y = 0 sol yatay asimptot olur.',
          'Birinci türev f′(x) = 2e⁻ˣ / (1 + e⁻ˣ)² her x ∈ ℝ için kesin pozitiftir; fonksiyon tüm ℝ’de kesin artandır ve yerel ekstremumu yoktur.',
          'İkinci türev f″(x) = [2e⁻ˣ(e⁻ˣ − 1)] / (1 + e⁻ˣ)³ olur. x < 0 için e⁻ˣ > 1 ⇒ f″ > 0 (yukarı konkav), x > 0 için e⁻ˣ < 1 ⇒ f″ < 0 (aşağı konkav); konkavlık değiştiği için (0, 1) büküm noktasıdır.'
        ],
        R`\lim_{x\to+\infty}\frac{2}{1+e^{-x}}=2,\quad \lim_{x\to-\infty}\frac{2}{1+e^{-x}}=0,\qquad f'(x)=\frac{2e^{-x}}{(1+e^{-x})^2}>0,\qquad f''(x)=\frac{2e^{-x}(e^{-x}-1)}{(1+e^{-x})^3}`,
        'Yatay asimptotlar y = 0 (sol) ve y = 2 (sağ); daima artan; büküm noktası (0, 1)'
      ),
      worked(
        'Eğik asimptotu kesen ve f″(c) = 0 barındıran rasyonel eğri',
        'zor',
        'f(x) = (x³ + 3x − 1) / x² fonksiyonunun asimptotlarını, asimptotu kestiği noktayı, yerel ekstremumlarını ve büküm noktasını bul.',
        [
          'Tanım kümesi ℝ ∖ {0} olup f(x) = x + 3/x − 1/x² = x + (3x − 1)/x² biçiminde ayrılır. x → 0 iken −1/x² baskın olduğundan iki yandan da −∞’a gider (düşey asimptot x = 0).',
          'x → ±∞ iken (3x − 1)/x² → 0 olduğundan eğik asimptot y = x’tir. Grafik bu asimptotu (3x − 1)/x² = 0 ⇔ x = 1/3 noktasında, yani (1/3, 1/3)’te keser.',
          'Birinci türev f′(x) = 1 − 3/x² + 2/x³ = (x³ − 3x + 2)/x³ = (x + 2)(x − 1)²/x³ olur. Kritik sayılar x = −2 ve x = 1’dir.',
          'f′ işaret tablosu (−∞, −2)’de +, (−2, 0)’da −, (0, 1)’de +, (1, ∞)’da + verir: (−2, −15/4) yerel maksimumdur; x = 1’de işaret değişmediği için ekstremum yoktur.',
          'İkinci türev f″(x) = 6/x³ − 6/x⁴ = 6(x − 1)/x⁴ olur: x < 1 (x ≠ 0) için aşağı konkav, x > 1 için yukarı konkavdır. f′(1) = f″(1) = 0 (ikinci türev testi kararsız) olmasına karşın konkavlık değiştiğinden (1, 3) yatay teğetli büküm noktasıdır.'
        ],
        R`f(x)=x+\frac{3x-1}{x^2},\qquad f'(x)=\frac{(x+2)(x-1)^2}{x^3},\qquad f''(x)=\frac{6(x-1)}{x^4}`,
        'Asimptotlar x = 0 ve y = x (kesişim (1/3, 1/3)); yerel maksimum (−2, −15/4); büküm (1, 3)'
      )
    ]
  };

  /* Mevcut 54 soruyu etiketle, 60 yeni soruyu ve 20 yeni çözümlü örneği ekle */
  for (const mod of content.modules) {
    if (!Array.isArray(mod.questions)) mod.questions = [];
    if (!Array.isArray(mod.examples)) mod.examples = [];

    const existingQuestionIds = new Set();
    for (const q of mod.questions) {
      if (!q.difficulty) {
        q.difficulty = Object.prototype.hasOwnProperty.call(existingDifficulty, q.id)
          ? existingDifficulty[q.id]
          : 'orta';
      }
      existingQuestionIds.add(q.id);
    }

    const extraQuestions = newQuestionsByModule[mod.id] || [];
    for (const q of extraQuestions) {
      if (!existingQuestionIds.has(q.id)) {
        mod.questions.push(q);
        existingQuestionIds.add(q.id);
      }
    }

    const existingExampleTitles = new Set(mod.examples.map(e => e.title));
    const extraExamples = newExamplesByModule[mod.id] || [];
    for (const ex of extraExamples) {
      if (!existingExampleTitles.has(ex.title)) {
        mod.examples.push(ex);
        existingExampleTitles.add(ex.title);
      }
    }
  }
})();
