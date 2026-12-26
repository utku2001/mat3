/* YTÜ MAT1001 genişletilmiş örnek soru bankası ve çözümlü örnek seçkisi.
 * 10 modülün her birine 7 yeni çoktan seçmeli soru (toplam 70 soru) ve
 * 2 yeni çözümlü örnek (1 orta, 1 zor = 20 örnek) ekler.
 * YTÜ MAT1001 müfredatına uygun özgün çalışma sorularıdır; çıkmış YTÜ sınav kâğıdı değildir. */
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

  const extraQuestionsByModule = {
    numbers: [
      mcq(
        'numbers-k3',
        'kolay',
        'x² − 5x + 6 ≤ 0 eşitsizliğinin reel çözüm kümesi hangisidir?',
        ['(2, 3)', '[2, 3]', '(−∞, 2] ∪ [3, ∞)', '[−3, −2]'],
        1,
        'İfade (x − 2)(x − 3) ≤ 0 biçiminde çarpanlarına ayrılır. Baş katsayı pozitif olduğundan çarpım kökler arasında negatiftir; ≤ nedeniyle uç noktalar dâhil edilerek [2, 3] bulunur.'
      ),
      mcq(
        'numbers-k4',
        'kolay',
        'z = (4 + 2i) / (1 + i) kompleks sayısının reel kısmı Re(z) ve sanal katsayısı Im(z) sırasıyla kaçtır?',
        ['3 ve −1', '3 ve 1', '1 ve −3', '6 ve −2'],
        0,
        'Pay ve payda eşlenik 1 − i ile çarpıldığında (4 + 2i)(1 − i) / (1 − i²) = (4 − 4i + 2i − 2i²) / 2 = (6 − 2i) / 2 = 3 − i elde edilir. Buradan Re(z) = 3 ve Im(z) = −1 olur.'
      ),
      mcq(
        'numbers-o3',
        'orta',
        '2 / (x − 1) ≥ 1 eşitsizliğinin reel çözüm kümesi hangisidir?',
        ['(−∞, 3]', '[1, 3]', '(1, 3]', '(−∞, 1) ∪ [3, ∞)'],
        2,
        'x − 1 ifadesinin işareti bilinmediğinden içler–dışlar çarpımı yapılmaz; 1 sola alınır: 2/(x − 1) − 1 = (3 − x)/(x − 1) ≥ 0. İşaret tablosunda kesir (1, 3] kümesinde ≥ 0 olur; payda kökü x = 1 hariç, pay kökü x = 3 dâhildir.'
      ),
      mcq(
        'numbers-o4',
        'orta',
        'z = (3 − 4i)² / (1 + i)⁴ kompleks sayısının modülü |z| kaçtır?',
        ['25/2', '5/4', '25/16', '25/4'],
        3,
        'Modülün çarpım/bölüm özelliğiyle |z| = |3 − 4i|² / |1 + i|⁴ yazılır. |3 − 4i| = √(9 + 16) = 5 ve |1 + i| = √2 olduğundan |z| = 5² / (√2)⁴ = 25/4 bulunur.'
      ),
      mcq(
        'numbers-o5',
        'orta',
        'A = {1 − 1/n : n ∈ ℕ, n ≥ 1} kümesinin supremum (en küçük üst sınır) ve maksimum durumu için hangisi doğrudur?',
        [
          'sup(A) = 1’dir ve kümenin maksimumu yoktur',
          'sup(A) = 1’dir ve max(A) = 1’dir',
          'A üstten sınırlı olmadığı için sup(A) yoktur',
          'sup(A) = 0’dır ve max(A) = 1’dir'
        ],
        0,
        'Tüm n ≥ 1 için 0 ≤ 1 − 1/n < 1 olup n büyüdükçe terimler 1’e keyfi derecede yaklaşır; bu yüzden en küçük üst sınır sup(A) = 1’dir. Ancak 1 − 1/n = 1 sağlayan bir doğal sayı olmadığından 1 ∉ A ve kümenin maksimumu yoktur.'
      ),
      mcq(
        'numbers-z3',
        'zor',
        '|x − 1| < |x + 3| eşitsizliğinin reel çözüm kümesi hangisidir?',
        ['(−∞, −1)', '(−3, 1)', '[−1, ∞)', '(−1, ∞)'],
        3,
        'Her iki taraf ≥ 0 olduğundan kare almak eşdeğerdir: (x − 1)² < (x + 3)² ⇔ x² − 2x + 1 < x² + 6x + 9 ⇔ −8 < 8x ⇔ x > −1. Geometrik olarak x’in 1’e uzaklığı −3’e uzaklığından küçükse x orta nokta −1’in sağındadır: (−1, ∞).'
      ),
      mcq(
        'numbers-z4',
        'zor',
        'z³ = 8i denkleminin kompleks düzlemdeki üç kökünden I. bölgede bulunanı hangisidir?',
        ['1 + √3 i', '√3 + i', '√2 + √2 i', '2 + 2i'],
        1,
        '8i = 8(cos(π/2) + i sin(π/2)) biçiminde yazılır. Küpköklerin modülü r = ∛8 = 2, açıları θₖ = (π/2 + 2kπ)/3 = π/6 + 2kπ/3 (k = 0, 1, 2) olur. k = 0 için I. bölgedeki kök 2(cos(π/6) + i sin(π/6)) = √3 + i bulunur.'
      )
    ],

    sequences: [
      mcq(
        'sequences-k3',
        'kolay',
        'aₙ = (2ⁿ + 3ⁿ) / (3ⁿ⁺¹ − 2ⁿ) dizisinin n → ∞ limiti kaçtır?',
        ['1', '1/3', '3', '0'],
        1,
        'Pay ve payda baskın üstel terim 3ⁿ ile bölünür: [(2/3)ⁿ + 1] / [3 − (2/3)ⁿ]. |2/3| < 1 olduğundan (2/3)ⁿ → 0 ve limit (0 + 1)/(3 − 0) = 1/3 olur.'
      ),
      mcq(
        'sequences-k4',
        'kolay',
        'aₙ = (−1)ⁿ · (2n + 1) / (n + 4) dizisinin n → ∞ davranışı için hangisi doğrudur?',
        ['2’ye yakınsar', '0’a yakınsar', 'Çift alt dizi 2’ye, tek alt dizi −2’ye gittiğinden ıraksaktır', '+∞’a ıraksar'],
        2,
        'Çift indislerde a₂ₖ = (4k + 1)/(2k + 4) → 2, tek indislerde a₂ₖ₋₁ = −(4k − 1)/(2k + 3) → −2 bulunur. Farklı limitlere giden iki alt dizi olduğundan ana dizi sınırlı fakat ıraksaktır.'
      ),
      mcq(
        'sequences-o3',
        'orta',
        'lim[n→∞] ((n + 3) / (n − 1))^(2n) limiti aşağıdakilerden hangisidir?',
        ['e⁴', 'e⁶', 'e²', 'e⁸'],
        3,
        'İfade [(1 + 3/n)ⁿ / (1 − 1/n)ⁿ]² biçiminde ayrılır. Temel Euler limitiyle pay e³’e, payda e⁻¹’e yakınsadığından sonuç (e³/e⁻¹)² = (e⁴)² = e⁸ olur.'
      ),
      mcq(
        'sequences-o4',
        'orta',
        'aₙ = 5ⁿ / n! dizisinin n → ∞ limiti kaçtır?',
        ['0', '1', 'e⁵', '+∞'],
        0,
        'Diziler için Oran Testiyle aₙ₊₁/aₙ = 5/(n + 1) → 0 < 1 olduğundan (ya da n ≥ 5 için Sıkıştırma Teoremiyle) aₙ → 0 elde edilir.'
      ),
      mcq(
        'sequences-z3',
        'zor',
        'aₙ = (2n + 5) / (n + 1) dizisinin limiti 2’dir. ε = 0,05 için tüm n > N tam sayılarında |aₙ − 2| < 0,05 eşitsizliğini garanti eden en küçük pozitif tam sayı N kaçtır?',
        ['58', '59', '60', '61'],
        1,
        '|aₙ − 2| = 3/(n + 1) olur. 3/(n + 1) < 1/20 ⇔ n + 1 > 60 ⇔ n > 59 bulunur. N = 59 seçildiğinde tüm n > 59 (n ≥ 60) için hata ≤ 3/61 < 0,05 sağlanır; N = 58 için n = 59’da hata tam 3/60 = 0,05 olup sıkı eşitsizlik bozulur.'
      ),
      mcq(
        'sequences-z4',
        'zor',
        'a₁ = 4 ve aₙ₊₁ = (aₙ + 2) / 3 (n ≥ 1) özyinelemeli dizisi için hangisi doğrudur?',
        [
          'Kesin azalan ve alttan 1 ile sınırlıdır; L = 1’e yakınsar',
          'Kesin artan ve üstten 4 ile sınırlıdır; L = 4’e yakınsar',
          'Alttan 0 ile sınırlıdır; L = 0’a yakınsar',
          '1 ile 4 arasında salındığı için ıraksaktır'
        ],
        0,
        'Tümevarımla a₁ = 4 > 1 ve aₙ > 1 ⇒ aₙ₊₁ = (aₙ + 2)/3 > 1 korunur. Ayrıca aₙ₊₁ − aₙ = 2(1 − aₙ)/3 < 0 olduğundan dizi kesin azalandır. Monoton Yakınsaklık Teoremiyle yakınsar ve L = (L + 2)/3 ⇒ L = 1 bulunur.'
      ),
      mcq(
        'sequences-z5',
        'zor',
        'Reel sayı dizilerinde Bolzano–Weierstrass Teoremi ve Cauchy ölçütü hakkında hangisi kesinlikle doğrudur?',
        [
          'Her sınırlı reel dizi yakınsaktır',
          'aₙ₊₁ − aₙ → 0 sağlanıyorsa dizi mutlaka Cauchy dizisidir',
          'Her sınırlı reel dizinin yakınsak bir alt dizisi vardır ve bir reel dizi ancak ve ancak Cauchy dizisiyse yakınsaktır',
          'Cauchy dizileri sınırsız olabilir'
        ],
        2,
        'Bolzano–Weierstrass Teoremi her sınırlı reel dizinin yakınsak bir alt dizisi olduğunu söyler; ℝ’nin tamlığı gereği yakınsak ⇔ Cauchy eşdeğerliği geçerlidir. aₙ = √n için aₙ₊₁ − aₙ → 0 olsa da dizi Cauchy değildir.'
      )
    ],

    functions: [
      mcq(
        'functions-k3',
        'kolay',
        'f(x) = (2x − 1) / (x + 3) (x ≠ −3) fonksiyonunun tersi f⁻¹(x) ve f’nin görüntü kümesi hangisidir?',
        [
          'f⁻¹(x) = (3x + 1) / (2 − x) ve görüntü kümesi ℝ ∖ {2}',
          'f⁻¹(x) = (3x − 1) / (x − 2) ve görüntü kümesi ℝ ∖ {2}',
          'f⁻¹(x) = (x + 3) / (2x − 1) ve görüntü kümesi ℝ ∖ {1/2}',
          'f⁻¹(x) = (3x + 1) / (2 − x) ve görüntü kümesi ℝ ∖ {−3}'
        ],
        0,
        'y = (2x − 1)/(x + 3) ⇒ xy + 3y = 2x − 1 ⇒ x(2 − y) = 3y + 1 ⇒ x = (3y + 1)/(2 − y) elde edilir. Değişken adları değiştirilince f⁻¹(x) = (3x + 1)/(2 − x) ve f’nin görüntü kümesi tersin tanım kümesi ℝ ∖ {2} olur.'
      ),
      mcq(
        'functions-k4',
        'kolay',
        'f(x) = 3 − √(4 − x²) fonksiyonunun en geniş reel tanım kümesi üzerindeki görüntü kümesi hangisidir?',
        ['[−2, 2]', '[1, 3]', '[0, 3]', '(−∞, 3]'],
        1,
        'Tanım kümesi 4 − x² ≥ 0 ⇔ [−2, 2] olup bu aralıkta 0 ≤ √(4 − x²) ≤ 2 sağlanır. −2 ≤ −√(4 − x²) ≤ 0 eşitsizliğine 3 eklenince 1 ≤ f(x) ≤ 3, yani görüntü kümesi [1, 3] bulunur.'
      ),
      mcq(
        'functions-o3',
        'orta',
        'f(x) = arcsin(2x − 3) + 1 / √(x − 1) fonksiyonunun en geniş reel tanım kümesi hangisidir?',
        ['[1, 2]', '(1, 2)', '(1, 2]', '[1, 2)'],
        2,
        'arcsin(2x − 3) için −1 ≤ 2x − 3 ≤ 1 ⇔ 1 ≤ x ≤ 2 gerekir. Paydadaki karekök 1/√(x − 1) için ise x − 1 > 0 ⇔ x > 1 şartı eklenir. İki koşulun kesişimi (1, 2] aralığıdır.'
      ),
      mcq(
        'functions-o4',
        'orta',
        'arccos(cos(4π/3)) + arcsin(sin(5π/6)) ifadesinin tam değeri kaçtır?',
        ['13π/6', 'π/2', '−π/2', '5π/6'],
        3,
        'arccos çıktısı [0, π], arcsin çıktısı [−π/2, π/2] esas dallarında olmalıdır. cos(4π/3) = −1/2 ⇒ arccos(−1/2) = 2π/3; sin(5π/6) = 1/2 ⇒ arcsin(1/2) = π/6. Toplamları 2π/3 + π/6 = 5π/6 bulunur.'
      ),
      mcq(
        'functions-o5',
        'orta',
        'Tam değer (taban) fonksiyonu ⌊x⌋ ve işaret fonksiyonu sgn(x) kullanılarak ⌊−2,3⌋ + sgn(−5) + ⌊3,9⌋ toplamı kaçtır?',
        ['0', '−1', '1', '−2'],
        1,
        '⌊x⌋, x’ten küçük veya eşit en büyük tam sayı olduğundan ⌊−2,3⌋ = −3 (dikkat: −2 değil!) ve ⌊3,9⌋ = 3 olur. Negatif sayı için sgn(−5) = −1 olduğundan toplam −3 + (−1) + 3 = −1 bulunur.'
      ),
      mcq(
        'functions-z3',
        'zor',
        'f(x) = ln((1 + x) / (1 − x)) fonksiyonunun en geniş reel tanım kümesi ve simetri özelliği hangisidir?',
        [
          'Tanım kümesi (−1, 1) ve tek fonksiyondur',
          'Tanım kümesi (−1, 1) ve çift fonksiyondur',
          'Tanım kümesi ℝ ∖ {1} ve ne tek ne çifttir',
          'Tanım kümesi (−1, 1] ve tek fonksiyondur'
        ],
        0,
        'Logaritma için (1 + x)/(1 − x) > 0 ⇔ x ∈ (−1, 1) gerekir; bu aralık sıfıra göre simetriktir. Ayrıca f(−x) = ln((1 − x)/(1 + x)) = −ln((1 + x)/(1 − x)) = −f(x) olduğundan fonksiyon tektir.'
      ),
      mcq(
        'functions-z4',
        'zor',
        'x ∈ (−1, 1) için tan(arcsin x) ifadesinin x cinsinden en sade cebirsel eşiti hangisidir?',
        ['√(1 − x²) / x', 'x / √(1 + x²)', '|x| / √(1 − x²)', 'x / √(1 − x²)'],
        3,
        'θ = arcsin x ∈ (−π/2, π/2) seçilirse sin θ = x ve bu bölgede cos θ > 0 olduğundan cos θ = √(1 − x²) elde edilir. Buradan tan(arcsin x) = sin θ / cos θ = x / √(1 − x²) bulunur.'
      )
    ],

    limits: [
      mcq(
        'limits-k3',
        'kolay',
        'lim[x→3] (1 − x) / (x − 3)² limiti aşağıdakilerden hangisidir?',
        ['+∞', '−∞', '0', 'Sağ ve sol limit zıt işaretli olduğundan yoktur'],
        1,
        'x → 3 iken pay 1 − x → −2 < 0, payda (x − 3)² ise x = 3’ün hem sağında hem solunda 0⁺’a yaklaşır. Dolayısıyla iki taraflı limit −∞ olur.'
      ),
      mcq(
        'limits-k4',
        'kolay',
        'Her x ∈ (0, 2) için 2x − 1 ≤ f(x) ≤ x² eşitsizliğini sağlayan f fonksiyonunun lim[x→1] f(x) limiti kaçtır?',
        ['0', '2', '1', 'f’nin formülü bilinmeden bulunamaz'],
        2,
        'x → 1 iken alt sınır 2x − 1 → 1 ve üst sınır x² → 1 olduğundan Sıkıştırma (Sandviç) Teoremi gereği lim[x→1] f(x) = 1 olur.'
      ),
      mcq(
        'limits-o3',
        'orta',
        'L’Hôpital kuralı kullanmadan lim[x→8] (∛x − 2) / (x − 8) limiti kaçtır?',
        ['1/12', '1/4', '1/6', '1/3'],
        0,
        'u = ∛x dönüşümüyle x = u³ ve x → 8 iken u → 2 olur. (u − 2)/(u³ − 8) = (u − 2)/[(u − 2)(u² + 2u + 4)] = 1/(u² + 2u + 4) → 1/(4 + 4 + 4) = 1/12 bulunur.'
      ),
      mcq(
        'limits-o4',
        'orta',
        'lim[x→1] sin(πx) / (x − 1) limiti kaçtır?',
        ['π', '−π', '0', '−1'],
        1,
        'u = x − 1 dönüşümüyle x = u + 1 ve u → 0 olur. sin(π(u + 1)) = sin(πu + π) = −sin(πu) yazıldığında limit lim[u→0] −π·[sin(πu)/(πu)] = −π bulunur.'
      ),
      mcq(
        'limits-o5',
        'orta',
        'Temel üstel ve logaritmik limit kalıplarıyla lim[x→0] (e^(3x) − 1) / ln(1 + 2x) limiti kaçtır?',
        ['1', '2/3', '3/2', '3'],
        2,
        'İfade [(e^(3x) − 1)/(3x)] · [2x / ln(1 + 2x)] · (3/2) biçiminde düzenlenir. u → 0 iken (eᵘ − 1)/u → 1 ve ln(1 + u)/u → 1 olduğundan limit 1 · 1 · (3/2) = 3/2 bulunur.'
      ),
      mcq(
        'limits-z3',
        'zor',
        'f(x) = 1 / (1 + e^(1/x)) fonksiyonunun x → 0⁺ sağ limiti ve x → 0⁻ sol limiti sırasıyla kaçtır?',
        ['1 ve 0', '0 ve 0', '0 ve 1', '+∞ ve 0'],
        2,
        'x → 0⁺ iken 1/x → +∞, e^(1/x) → +∞ olduğundan kesir 0’a yaklaşır. x → 0⁻ iken 1/x → −∞, e^(1/x) → 0⁺ olduğundan kesir 1/(1 + 0) = 1’e yaklaşır.'
      ),
      mcq(
        'limits-z4',
        'zor',
        'lim[x→2] (x² + ax + b) / (x − 2) = 5 olduğuna göre a + b toplamı kaçtır?',
        ['−7', '5', '−1', '−5'],
        3,
        'Payda x = 2’de sıfır iken limitin sonlu (5) çıkması için pay da x = 2’de sıfır olmalıdır: 4 + 2a + b = 0 ⇒ b = −2a − 4. Pay (x − 2)(x + 2 + a) olarak çarpanlarına ayrılır ve limit 4 + a = 5 ⇒ a = 1, b = −6 verir; a + b = −5 bulunur.'
      )
    ],

    continuity: [
      mcq(
        'continuity-k3',
        'kolay',
        'f(x) = (x² − 1) / (x² − x − 2) fonksiyonunun x = −1 ve x = 2 noktalarındaki süreksizlik türleri sırasıyla hangisidir?',
        [
          'x = −1 giderilebilir, x = 2 sonsuz süreksizlik',
          'Her ikisi de sonsuz süreksizlik',
          'x = −1 sıçrama, x = 2 giderilebilir süreksizlik',
          'x = −1 sonsuz, x = 2 giderilebilir süreksizlik'
        ],
        0,
        'f(x) = [(x − 1)(x + 1)] / [(x + 1)(x − 2)] biçiminde yazılır. x = −1’de (x + 1) sadeleşip sonlu limit (−2)/(−3) = 2/3 verdiği için giderilebilir; x = 2’de payda sıfırlanıp pay 1 ≠ 0 kaldığı için sonsuz süreksizlik vardır.'
      ),
      mcq(
        'continuity-k4',
        'kolay',
        'f(x) = √(9 − x²) fonksiyonunun en geniş süreklilik aralığı hangisidir?',
        ['(−3, 3)', '[−3, 3]', '[0, 3]', 'ℝ'],
        1,
        'Tanım kümesi [−3, 3] olup iç noktalarda bileşke süreklidir; uç noktalarda lim[x→−3⁺] f(x) = 0 = f(−3) ve lim[x→3⁻] f(x) = 0 = f(3) tek taraflı süreklilik sağlandığından fonksiyon kapalı [−3, 3] aralığında süreklidir.'
      ),
      mcq(
        'continuity-o3',
        'orta',
        'lim[x→0] cos((π/3) · sin(2x) / x) limiti kaçtır?',
        ['1/2', '√3/2', '−1/2', '−√3/2'],
        2,
        'İç ifadenin limiti lim[x→0] (π/3)·[2 sin(2x)/(2x)] = 2π/3’tür. Kosinüs fonksiyonu 2π/3 noktasında sürekli olduğundan limit içeri taşınır ve cos(2π/3) = −1/2 bulunur.'
      ),
      mcq(
        'continuity-o4',
        'orta',
        'f(x) = x sin(1/x) (x ≠ 0), f(0) = 0 ve g(x) = sin(1/x) (x ≠ 0), g(0) = 0 fonksiyonlarının x = 0’daki sürekliliği için hangisi doğrudur?',
        [
          'İkisi de x = 0’da süreklidir',
          'İkisi de x = 0’da süreksizdir',
          'f, x = 0’da süreksiz; g, x = 0’da süreklidir',
          'f, x = 0’da sürekli; g, x = 0’da salınımlı süreksizdir'
        ],
        3,
        '|x sin(1/x)| ≤ |x| → 0 olduğundan Sıkıştırma Teoremiyle lim[x→0] f(x) = 0 = f(0) olup f süreklidir. Buna karşın g(x) = sin(1/x) sıfır çevresinde −1 ile 1 arasında sınırsız hızla salındığı için limiti yoktur ve süreksizdir.'
      ),
      mcq(
        'continuity-o5',
        'orta',
        'Weierstrass Aşırı Değer Teoremi (EVT) açısından f(x) = 1/x fonksiyonunun (0, 1] aralığında mutlak maksimum almaması neden teoremle çelişmez?',
        [
          'Fonksiyon (0, 1] içinde türevlenebilir değildir',
          'Fonksiyon (0, 1] üzerinde sürekli değildir',
          'Fonksiyon (0, 1] aralığında artan değildir',
          'Aralık x = 0 ucunda kapalı olmadığından kapalı [a, b] aralığı hipotezi sağlanmaz'
        ],
        3,
        'Weierstrass Aşırı Değer Teoremi fonksiyonun kapalı ve sınırlı bir [a, b] aralığında sürekli olmasını ister. f(x) = 1/x, (0, 1] üzerinde sürekli olsa da aralık sol uçta açık olduğundan teoremin hipotezi sağlanmaz ve x → 0⁺ iken değerler sınırsız büyür.'
      ),
      mcq(
        'continuity-z3',
        'zor',
        'f(x) = x + 2 (x ≤ −1), f(x) = ax + b (−1 < x < 2) ve f(x) = x² + 3 (x ≥ 2) fonksiyonu tüm ℝ üzerinde sürekli ise a ve b sırasıyla kaçtır?',
        ['a = 2, b = 3', 'a = 3, b = 2', 'a = 2, b = 1', 'a = −2, b = −1'],
        0,
        'x = −1’de süreklilik −1 + 2 = −a + b ⇒ −a + b = 1; x = 2’de süreklilik 2a + b = 2² + 3 = 7 verir. İki denklem çıkarılınca 3a = 6 ⇒ a = 2 ve buradan b = 3 bulunur.'
      ),
      mcq(
        'continuity-z4',
        'zor',
        'Sürekli bir f : [0, 1] → [0, 1] fonksiyonu için f(c) = c sağlayan bir sabit noktanın varlığını Ara Değer Teoremi ile kanıtlamak adına hangi yardımcı fonksiyon kurulur?',
        [
          'g(x) = f(x) + x; g(0) ≥ 0 ve g(1) ≥ 1',
          'g(x) = f(x) − x; g(0) ≥ 0 ve g(1) ≤ 0',
          'g(x) = f(x) / x; g(0) = 0 ve g(1) = 1',
          'g(x) = f′(x) − 1; g(0) > 0 ve g(1) < 0'
        ],
        1,
        'g(x) = f(x) − x fonksiyonu [0, 1] üzerinde süreklidir. f([0, 1]) ⊆ [0, 1] olduğundan g(0) = f(0) ≥ 0 ve g(1) = f(1) − 1 ≤ 0 olur. Uçlardan biri sıfırsa sabit nokta uçtadır; değilse Ara Değer Teoremi (0, 1) içinde g(c) = 0 ⇔ f(c) = c verir.'
      )
    ],

    'derivative-basics': [
      mcq(
        'derivative-basics-k3',
        'kolay',
        'lim[x→π/4] (tan x − 1) / (x − π/4) limitinin değeri kaçtır?',
        ['1', '2', '√2', '1/2'],
        1,
        'tan(π/4) = 1 olduğundan bu limit f(x) = tan x fonksiyonunun x = π/4 noktasındaki türev tanımıdır. f′(x) = sec²x olduğundan f′(π/4) = 1 / cos²(π/4) = 2 bulunur.'
      ),
      mcq(
        'derivative-basics-k4',
        'kolay',
        'f(x) = ln x fonksiyonunun a = 1 noktasındaki lineerleştirmesi L(x) ve bununla elde edilen ln(1,04) yaklaşık değeri hangisidir?',
        [
          'L(x) = x − 1 ve ln(1,04) ≈ 0,04',
          'L(x) = x ve ln(1,04) ≈ 1,04',
          'L(x) = 1 − x ve ln(1,04) ≈ −0,04',
          'L(x) = x − 1 ve ln(1,04) ≈ 0,02'
        ],
        0,
        'f(1) = ln 1 = 0 ve f′(x) = 1/x ⇒ f′(1) = 1 olur. Lineerleştirme L(x) = 0 + 1·(x − 1) = x − 1 olup x = 1,04 konulduğunda ln(1,04) ≈ 0,04 bulunur.'
      ),
      mcq(
        'derivative-basics-o3',
        'orta',
        'Bir kürenin yarıçapı r ölçülürken %2’lik küçük bir göreli hata (dr/r ≈ 0,02) yapılıyor. Hacim V = (4/3)πr³ formülünde diferansiyel yaklaşımıyla tahmini göreli hacim hatası dV/V yaklaşık yüzde kaçtır?',
        ['%2', '%4', '%6', '%8'],
        2,
        'dV = 4πr² dr ifadesi V = (4/3)πr³ ile bölündüğünde dV/V = 3(dr/r) elde edilir. dr/r ≈ 0,02 için dV/V ≈ 3·0,02 = 0,06, yani yaklaşık %6 bulunur.'
      ),
      mcq(
        'derivative-basics-o4',
        'orta',
        'y = x³ − 3x² + 2 eğrisinin hangi noktalarındaki teğet doğruları y = 9x − 5 doğrusuna paraleldir?',
        ['(1, 0) ve (3, 2)', '(−1, 2) ve (3, −2)', 'Yalnız (3, 2)', '(−1, −2) ve (3, 2)'],
        3,
        'Paralel teğet için y′ = 3x² − 6x = 9 ⇒ x² − 2x − 3 = (x − 3)(x + 1) = 0 çözülür ve x = −1 ile x = 3 bulunur. Eğride y(−1) = −2 ve y(3) = 2 olduğundan noktalar (−1, −2) ve (3, 2)’dir.'
      ),
      mcq(
        'derivative-basics-o5',
        'orta',
        'f(x) = √x fonksiyonunun a = 4 noktasındaki lineerleştirmesi L(x) = 2 + (x − 4)/4 ile √4,2 tahmin edildiğinde tahmin gerçek değere göre nasıldır?',
        [
          'x > 0 için f″(x) < 0 (aşağı konkav) olduğundan teğet eğrinin üstünde kalır ve tahmin gerçek değerden büyüktür',
          'f′(4) > 0 olduğundan tahmin gerçek değerden küçüktür',
          'Teğet doğru eğriyle çakıştığından tahmin tam eşittir',
          'f″(x) > 0 olduğundan tahmin gerçek değerden küçüktür'
        ],
        0,
        'f′(x) = 1/(2√x) ve f″(x) = −1/(4x^(3/2)) < 0 olduğundan y = √x eğrisi x > 0 boyunca aşağı konkavdır. Aşağı konkav bir eğrinin teğet doğrusu daima eğrinin üstünde yer alır; dolayısıyla L(4,2) = 2,05 > √4,2 ≈ 2,0494 olur.'
      ),
      mcq(
        'derivative-basics-z3',
        'zor',
        'x = a noktasında türevlenebilir bir f fonksiyonu için f′(a) = 5 olduğuna göre lim[h→0] [f(a + 3h) − f(a − h)] / h limiti kaçtır?',
        ['10', '15', '20', '5'],
        2,
        'Paya f(a) ekleyip çıkarınca 3·[f(a + 3h) − f(a)]/(3h) + [f(a − h) − f(a)]/(−h) yazılır. h → 0 iken iki terim sırasıyla 3f′(a) ve f′(a) değerlerine gittiğinden sonuç 4f′(a) = 20 bulunur.'
      ),
      mcq(
        'derivative-basics-z4',
        'zor',
        'f(x) = x|x| fonksiyonunun x = 0 noktasındaki türevlenebilirliği için hangisi doğrudur?',
        [
          'Mutlak değer içerdiği için x = 0’da türevlenemez',
          'x = 0’da sol türev −1, sağ türev +1 olduğundan köşe yapar',
          'x = 0’da türevlenebilir ve f′(0) = 1’dir',
          'x = 0’da türevlenebilir ve f′(0) = 0’dır'
        ],
        3,
        'f(0) = 0 olup fark oranı [f(h) − f(0)] / h = h|h| / h = |h| biçimindedir. h → 0 iken |h| → 0 (iki taraflı) olduğundan f sıfırda türevlenebilir ve f′(0) = 0’dır.'
      )
    ],

    'derivative-rules': [
      mcq(
        'derivative-rules-k3',
        'kolay',
        'f(2) = 4, f′(2) = −1, g(2) = 2 ve g′(2) = 3 olduğuna göre h(x) = f(x) / g(x) fonksiyonu için h′(2) kaçtır?',
        ['−7/2', '7/2', '−1/3', '5/2'],
        0,
        'Bölüm kuralıyla h′(2) = [f′(2)g(2) − f(2)g′(2)] / [g(2)]² = [(−1)(2) − (4)(3)] / 2² = −14/4 = −7/2 bulunur.'
      ),
      mcq(
        'derivative-rules-k4',
        'kolay',
        'f(x) = sec(x²) (cos(x²) ≠ 0) fonksiyonunun türevi f′(x) hangisidir?',
        ['sec(2x) tan(2x)', '2x sec(x²) tan(x²)', '−2x sec(x²) tan(x²)', '2x sec²(x²)'],
        1,
        '(sec u)′ = sec u tan u · u′ kuralına u = x² ve u′ = 2x yerleştirildiğinde f′(x) = 2x sec(x²) tan(x²) elde edilir.'
      ),
      mcq(
        'derivative-rules-o3',
        'orta',
        'f(x) = cos(2x) fonksiyonunun 10. mertebeden türevi f⁽¹⁰⁾(x) hangisidir?',
        ['1024 cos(2x)', '−1024 sin(2x)', '−1024 cos(2x)', '−20 cos(2x)'],
        2,
        'cos(2x)’in türevleri her adımda 2 çarpanı üretir ve 4 mertebede bir trigonometrik döngü tamamlar: 10 ≡ 2 (mod 4) olduğundan f⁽¹⁰⁾(x) = −2¹⁰ cos(2x) = −1024 cos(2x) bulunur.'
      ),
      mcq(
        'derivative-rules-o4',
        'orta',
        'x > 0 için y = √(x + √x) fonksiyonunun türevi y′ hangisidir?',
        [
          '1 / [2√(x + √x)]',
          '(2√x + 1) / [2√x · √(x + √x)]',
          '(1 + √x) / [4√x · √(x + √x)]',
          '(2√x + 1) / [4√x · √(x + √x)]'
        ],
        3,
        'Zincir kuralıyla y′ = [1 / (2√(x + √x))] · [1 + 1/(2√x)] yazılır. İkinci çarpan (2√x + 1)/(2√x) olarak ortak paydaya alındığında (2√x + 1) / [4√x · √(x + √x)] elde edilir.'
      ),
      mcq(
        'derivative-rules-z3',
        'zor',
        'x² + xy + y² = 3 kapalı eğrisinin teğetlerinin yatay (y′ = 0) olduğu noktalar hangileridir?',
        ['(1, −2) ve (−1, 2)', '(2, −1) ve (−2, 1)', '(1, 1) ve (−1, −1)', '(0, √3) ve (0, −√3)'],
        0,
        'Kapalı türev 2x + y + (x + 2y)y′ = 0 ⇒ y′ = −(2x + y)/(x + 2y) verir. Yatay teğet için y = −2x eğri denklemine konunca 3x² = 3 ⇒ x = ±1 bulunur. (1, −2) ve (−1, 2) noktalarında payda x + 2y = ∓3 ≠ 0 olduğundan ikisi de geçerlidir.'
      ),
      mcq(
        'derivative-rules-z4',
        'zor',
        'f(x) = 1 / (1 − 2x) (x ≠ 1/2) fonksiyonunun n. mertebeden türevi f⁽ⁿ⁾(x) (n ≥ 1) hangisidir?',
        [
          '(−1)ⁿ · 2ⁿ · n! / (1 − 2x)ⁿ⁺¹',
          '2ⁿ · n! / (1 − 2x)ⁿ⁺¹',
          'n! / (1 − 2x)ⁿ⁺¹',
          '2ⁿ · (n − 1)! / (1 − 2x)ⁿ'
        ],
        1,
        'f(x) = (1 − 2x)⁻¹ için her türevde negatif üs ile iç türev −2’nin eksileri birbirini götürür: f′ = 2·1!·(1 − 2x)⁻², f″ = 2²·2!·(1 − 2x)⁻³, genel olarak f⁽ⁿ⁾(x) = 2ⁿ · n! / (1 − 2x)ⁿ⁺¹ elde edilir.'
      ),
      mcq(
        'derivative-rules-z5',
        'zor',
        'Leibniz çarpım türev kuralı kullanılarak f(x) = x² eˣ fonksiyonunun 10. mertebeden türevinin x = 0 noktasındaki değeri f⁽¹⁰⁾(0) kaçtır?',
        ['45', '90', '100', '110'],
        1,
        'Leibniz kuralında u = x² için yalnız u = x², u′ = 2x, u″ = 2 terimleri sıfırdan farklıdır (k ≥ 3 için u⁽ᵏ⁾ = 0) ve (eˣ)⁽ᵐ⁾ = eˣ olur. Böylece f⁽¹⁰⁾(x) = [x² + C(10,1)·2x + C(10,2)·2]eˣ ve x = 0 için f⁽¹⁰⁾(0) = 45 · 2 = 90 bulunur.'
      )
    ],

    transcendentals: [
      mcq(
        'transcendentals-k3',
        'kolay',
        'f(x) = log₂(x² + 1) fonksiyonunun türevi f′(x) hangisidir?',
        ['2x / (x² + 1)', '2x ln 2 / (x² + 1)', '2x / [(x² + 1) ln 2]', '1 / [(x² + 1) ln 2]'],
        2,
        '(logₐ u)′ = u′ / (u ln a) kuralında a = 2, u = x² + 1 ve u′ = 2x alındığında f′(x) = 2x / [(x² + 1) ln 2] bulunur.'
      ),
      mcq(
        'transcendentals-k4',
        'kolay',
        'sinh(ln 3) ve cosh(ln 3) değerleri sırasıyla hangisidir?',
        ['4/3 ve 5/3', '5/3 ve 4/3', '3/4 ve 5/4', '8/3 ve 10/3'],
        0,
        'e^(ln 3) = 3 ve e^(−ln 3) = 1/3 olduğundan sinh(ln 3) = (3 − 1/3)/2 = 4/3 ve cosh(ln 3) = (3 + 1/3)/2 = 5/3 elde edilir.'
      ),
      mcq(
        'transcendentals-o3',
        'orta',
        'f(x) = x + e^(2x) fonksiyonu tüm ℝ’de kesin artandır ve tersi f⁻¹ vardır. (f⁻¹)′(1) değeri kaçtır?',
        ['1 / (1 + 2e²)', '1/3', '3', '1/2'],
        1,
        'f(a) = 1 denklemi a + e^(2a) = 1 ⇒ a = 0 tek çözümünü verir. f′(x) = 1 + 2e^(2x) olduğundan (f⁻¹)′(1) = 1 / f′(0) = 1 / (1 + 2) = 1/3 bulunur.'
      ),
      mcq(
        'transcendentals-o4',
        'orta',
        'e^(xy) + ln(y) = 3x + 1 (y > 0) kapalı eğrisinin (0, 1) noktasındaki teğet eğimi y′(0) kaçtır?',
        ['0', '1', '3', '2'],
        3,
        'İki taraf x’e göre türevlendiğinde e^(xy)(y + xy′) + y′/y = 3 elde edilir. (0, 1) yerleştirilince 1·(1 + 0) + y′/1 = 3 ⇒ y′ = 2 bulunur.'
      ),
      mcq(
        'transcendentals-z3',
        'zor',
        'x > 0 için y = [x³ · √(3x + 1)] / (x + 2)⁴ fonksiyonunun x = 1 noktasındaki y′(1) / y(1) oranı kaçtır?',
        ['49/24', '25/24', '37/24', '13/8'],
        0,
        'Logaritmik türevle ln y = 3 ln x + (1/2) ln(3x + 1) − 4 ln(x + 2) ⇒ y′/y = 3/x + 3/[2(3x + 1)] − 4/(x + 2) elde edilir. x = 1 konulduğunda 3 + 3/8 − 4/3 = (72 + 9 − 32)/24 = 49/24 bulunur.'
      ),
      mcq(
        'transcendentals-z4',
        'zor',
        '0 < x < π aralığında f(x) = arsinh(cot x) fonksiyonunun türevi f′(x) en sade biçimde hangisidir?',
        ['csc x', '−csc x', '−sec x', '−csc²x'],
        1,
        '(arsinh u)′ = u′/√(1 + u²) formülünde u = cot x, u′ = −csc²x yazılır. 1 + cot²x = csc²x ve (0, π) aralığında csc x > 0 olduğundan √(csc²x) = csc x çıkar ve f′(x) = −csc²x / csc x = −csc x bulunur.'
      ),
      mcq(
        'transcendentals-z5',
        'zor',
        'f(x) = x³ + 2x fonksiyonu tüm ℝ’de kesin artan olup f(1) = 3’tür. Ters fonksiyonun ikinci türevi (f⁻¹)″(3) değeri kaçtır?',
        ['1/6', '−6/25', '−6/125', '6/125'],
        2,
        'f(f⁻¹(y)) = y iki kez türevlendiğinde (f⁻¹)″(b) = −f″(a) / [f′(a)]³ (f(a) = b) elde edilir. a = 1 için f′(1) = 3(1)² + 2 = 5 ve f″(1) = 6(1) = 6 olduğundan (f⁻¹)″(3) = −6 / 5³ = −6/125 bulunur.'
      )
    ],

    'lhopital-extrema': [
      mcq(
        'lhopital-extrema-k3',
        'kolay',
        'f(x) = ln x fonksiyonu için [1, e] kapalı aralığında Ortalama Değer Teoremini sağlayan c ∈ (1, e) sayısı kaçtır?',
        ['e − 1', '1 / (e − 1)', '√e', '(e + 1) / 2'],
        0,
        'Ortalama eğim (ln e − ln 1) / (e − 1) = 1 / (e − 1)’dir. f′(c) = 1/c = 1/(e − 1) denkleminden c = e − 1 ∈ (1, e) bulunur.'
      ),
      mcq(
        'lhopital-extrema-k4',
        'kolay',
        'lim[x→+∞] x · (e^(1/x) − 1) limiti kaçtır?',
        ['0', 'e', '1', '+∞'],
        2,
        '∞·0 belirsizliği (e^(1/x) − 1) / (1/x) (0/0) biçimine getirilir. t = 1/x → 0⁺ dönüşümüyle lim[t→0⁺] (eᵗ − 1)/t = lim[t→0⁺] eᵗ/1 = 1 elde edilir.'
      ),
      mcq(
        'lhopital-extrema-o3',
        'orta',
        'lim[x→0] (x − sin x) / x³ limiti kaçtır?',
        ['0', '1/3', '1/2', '1/6'],
        3,
        '0/0 belirsizliğinde art arda L’Hôpital uygulanır: (1 − cos x)/(3x²) (0/0) → sin x / (6x) (0/0) → cos x / 6 → 1/6.'
      ),
      mcq(
        'lhopital-extrema-o4',
        'orta',
        'lim[x→+∞] x^(1/x) limiti kaçtır?',
        ['1', '0', 'e', '+∞'],
        0,
        '∞⁰ belirsizliğinde y = x^(1/x) > 0 için ln y = (ln x)/x (∞/∞) yazılır. L’Hôpital ile (1/x)/1 → 0 bulunduğundan asıl limit e⁰ = 1 olur.'
      ),
      mcq(
        'lhopital-extrema-z3',
        'zor',
        'lim[x→1] [1 / ln x − 1 / (x − 1)] limiti kaçtır?',
        ['0', '1', '1/2', '−1/2'],
        2,
        '∞ − ∞ belirsizliğinde ortak payda alınır: [(x − 1) − ln x] / [(x − 1) ln x] (0/0). İlk L’Hôpital (1 − 1/x) / [ln x + (x − 1)/x] = (x − 1) / (x ln x + x − 1) (0/0), ikinci L’Hôpital 1 / (ln x + 2) → 1/2 verir.'
      ),
      mcq(
        'lhopital-extrema-z4',
        'zor',
        'Alt kenarı x ekseni üzerinde, üst iki köşesi y = 12 − x² parabolü üzerinde olacak biçimde birinci ve ikinci bölgelere simetrik çizilebilecek en büyük alanlı dikdörtgenin alanı kaç birimkaredir?',
        ['16', '24', '48', '32'],
        3,
        'Sağ üst köşe (x, 12 − x²) (0 < x < 2√3) alınırsa alan A(x) = 2x(12 − x²) = 24x − 2x³ olur. A′(x) = 24 − 6x² = 0 ⇒ x = 2 ve A″(2) = −24 < 0 olduğundan maksimum alan A(2) = 4·8 = 32’dir.'
      ),
      mcq(
        'lhopital-extrema-z5',
        'zor',
        'f(x) = x⁵ + 3x + 1 = 0 denkleminin tam olarak bir reel kökü olduğunu kanıtlamak için Ara Değer Teoremi (IVT) ile Rolle Teoremi nasıl birlikte kullanılır?',
        [
          'f(−1) = −3 < 0 < 1 = f(0) ile IVT en az bir kök verir; iki kök olsaydı Rolle Teoremi f′(c) = 5c⁴ + 3 = 0 sağlayan bir c gerektirirdi ki bu imkânsızdır',
          'Yalnız f(−1)f(0) < 0 olması kökün tekliğini kanıtlamak için yeterlidir',
          'f(0) = f(1) olduğu için Rolle Teoremi doğrudan tek kökü bulur',
          'Polinomun derecesi 5 olduğu için en az beş reel kökü vardır'
        ],
        0,
        'IVT yalnızca en az bir kökün varlığını (f(−1) = −3 < 0 < f(0) = 1) kanıtlar. Teklik için çelişki yöntemiyle iki farklı kök r₁ < r₂ varsayılır; Rolle Teoremi (r₁, r₂) içinde f′(c) = 5c⁴ + 3 = 0 gerektirir, oysa 5c⁴ + 3 ≥ 3 > 0 olduğundan bu imkânsızdır.'
      )
    ],

    'curve-analysis': [
      mcq(
        'curve-analysis-k3',
        'kolay',
        'f(x) = (x² − 4) / (x² − x − 2) fonksiyonunun düşey asimptotu ve yatay asimptotu hangileridir?',
        [
          'Düşey asimptotlar x = −1 ve x = 2; yatay asimptot y = 1',
          'Yalnız düşey asimptot x = −1; yatay asimptot y = 1',
          'Yalnız düşey asimptot x = 2; yatay asimptot y = 0',
          'Düşey asimptotu yoktur; yatay asimptot y = 1'
        ],
        1,
        'f(x) = [(x − 2)(x + 2)] / [(x − 2)(x + 1)] = (x + 2)/(x + 1) (x ≠ 2, −1) olur. x = 2’de delik vardır (düşey asimptot değil); tek düşey asimptot x = −1 ve sonsuzdaki limitten yatay asimptot y = 1’dir.'
      ),
      mcq(
        'curve-analysis-k4',
        'kolay',
        'f(x) = (x − 2)^(1/3) fonksiyonunun x = 2 noktasındaki büküm (enfleksiyon) davranışı için hangisi doğrudur?',
        [
          'f″(2) tanımsız olduğundan (2, 0) büküm noktası olamaz',
          'x = 2’de yerel maksimum vardır',
          'f sürekli olup konkavlık yukarıdan aşağıya değiştiği için (2, 0) büküm noktasıdır',
          'Konkavlık her iki yanda yukarı olduğundan büküm noktası yoktur'
        ],
        2,
        'x ≠ 2 için f″(x) = −(2/9)(x − 2)^(−5/3) olup x < 2’de pozitif (yukarı konkav), x > 2’de negatiftir (aşağı konkav). f, x = 2’de sürekli ve konkavlık değiştiği için (2, 0) düşey teğetli büküm noktasıdır.'
      ),
      mcq(
        'curve-analysis-o3',
        'orta',
        'İstatistikteki standart çan eğrisine karşılık gelen f(x) = e^(−x²/2) fonksiyonunun büküm (enfleksiyon) noktalarının x koordinatları hangileridir?',
        ['x = −1 ve x = 1', 'Yalnız x = 0', 'x = −√2 ve x = √2', 'Büküm noktası yoktur'],
        0,
        'f′(x) = −x e^(−x²/2) ve f″(x) = (x² − 1)e^(−x²/2) olur. e^(−x²/2) > 0 olduğundan f″ işaretini x² − 1 belirler: x = −1 ve x = 1 noktalarında konkavlık yön değiştirdiğinden büküm noktaları x = ±1’dedir.'
      ),
      mcq(
        'curve-analysis-o4',
        'orta',
        'f(x) = x³ + ax² + bx + 1 polinomu x = −1 noktasında yerel ekstremum ve x = 1 noktasında büküm noktası yapıyorsa a ve b sırasıyla kaçtır?',
        ['a = 3, b = −9', 'a = −3, b = −9', 'a = −3, b = 9', 'a = −6, b = 3'],
        1,
        'f″(x) = 6x + 2a = 0 (x = 1) denkleminden a = −3 bulunur. f′(x) = 3x² + 2ax + b = 0 (x = −1) denklemine a = −3 konulduğunda 3 + 6 + b = 0 ⇒ b = −9 elde edilir; f″(−1) = −12 < 0 ile x = −1’de yerel maksimum doğrulanır.'
      ),
      mcq(
        'curve-analysis-z3',
        'zor',
        'x > 0 için f(x) = (ln x) / x fonksiyonunun mutlak maksimum noktası ve büküm (enfleksiyon) noktasının x koordinatı sırasıyla hangisidir?',
        [
          'Maksimum (e, 1/e); büküm x = e²',
          'Maksimum (1, 0); büküm x = e',
          'Maksimum (e, 1/e); büküm x = e^(3/2)',
          'Maksimum (e^(3/2), 3/(2e^(3/2))); büküm x = e'
        ],
        2,
        'f′(x) = (1 − ln x)/x² ⇒ x = e noktasında (+ → −) geçişle mutlak maksimum (e, 1/e) oluşur. f″(x) = (2 ln x − 3)/x³ ifadesi x = e^(3/2) noktasında (− → +) işaret değiştirdiğinden büküm noktası x = e^(3/2)’dedir.'
      ),
      mcq(
        'curve-analysis-z4',
        'zor',
        'f(x) = √(x² + 2x) fonksiyonunun x → +∞ ve x → −∞ yönlerindeki eğik asimptotları sırasıyla hangileridir?',
        [
          'Her iki uçta y = x + 1',
          'x → +∞ için y = x + 1; x → −∞ için y = −x + 1',
          'x → +∞ için y = x; x → −∞ için y = −x',
          'x → +∞ için y = x + 1; x → −∞ için y = −x − 1'
        ],
        3,
        'x → +∞ için m = 1 ve b = lim [√(x² + 2x) − x] = lim 2x/[√(x² + 2x) + x] = 1 olduğundan y = x + 1 çıkar. x → −∞ için √(x²) = −x nedeniyle m = −1 ve b = lim [√(x² + 2x) + x] = lim 2x/[−x√(1 + 2/x) − x] = −1 olduğundan y = −x − 1 elde edilir.'
      ),
      mcq(
        'curve-analysis-z5',
        'zor',
        'f(x) = x · e^(1/x) (x ≠ 0) fonksiyonunun x → +∞ yönündeki eğik asimptot doğrusu hangisidir?',
        ['y = x', 'y = x + 1', 'y = x − 1', 'y = e x'],
        1,
        'Eğim m = lim[x→+∞] f(x)/x = lim e^(1/x) = e⁰ = 1 olur. Kesişim b = lim[x→+∞] [x e^(1/x) − x] = lim[t→0⁺] (eᵗ − 1)/t = 1 bulunduğundan eğik asimptot y = x + 1 doğrusudur.'
      )
    ]
  };

  const extraExamplesByModule = {
    numbers: [
      worked(
        'İçler–dışlar tuzağı olmadan kesirli eşitsizlik: (x + 2) / (x − 3) ≤ 2',
        'orta',
        '(x + 2) / (x − 3) ≤ 2 eşitsizliğinin reel çözüm kümesini işaret tablosuyla bul.',
        [
          'x − 3 ifadesinin işareti x’e göre değiştiğinden eşitsizliği x − 3 ile çarpma; sağdaki 2’yi sola alıp tek kesir kur: (x + 2)/(x − 3) − 2 ≤ 0.',
          'Ortak paydada düzenle: [x + 2 − 2(x − 3)] / (x − 3) = (8 − x) / (x − 3) ≤ 0.',
          'Kritik sayılar payda kökü x = 3 (kesinlikle hariç) ve pay kökü x = 8 (≤ nedeniyle dâhil) olur. Paydaki −x nedeniyle en sağ aralık (8, ∞) negatif (−) ile başlar; aralık işaretleri soldan sağa (−), (+), (−) olur.',
          '≤ 0 koşulu negatif bölgeler olan (−∞, 3) ve [8, ∞) aralıklarını seçer: çözüm (−∞, 3) ∪ [8, ∞).'
        ],
        R`\frac{x+2}{x-3}-2=\frac{8-x}{x-3}\le 0\quad(x\ne 3)\ \Longrightarrow\ x\in(-\infty,3)\cup[8,\infty)`,
        '(−∞, 3) ∪ [8, ∞)'
      ),
      worked(
        'Kompleks sayının n. kökleri: z³ = −8i denkleminin tüm kökleri',
        'zor',
        'z³ = −8i denkleminin tüm kompleks köklerini kutupsal biçim ve De Moivre kök formülüyle bul.',
        [
          'Sağ tarafı kutupsal biçimde yaz: w = −8i = 0 − 8i negatif sanal eksendedir; modülü R = 8 ve esas argümanı φ = 3π/2 olur.',
          'De Moivre kök formülünde n = 3 için köklerin modülü r = ∛8 = 2 ve argümanları θₖ = (3π/2 + 2kπ)/3 = π/2 + 2kπ/3 (k = 0, 1, 2) olarak hesaplanır.',
          'k = 0 için θ₀ = π/2 ⇒ z₀ = 2(cos(π/2) + i sin(π/2)) = 2i. k = 1 için θ₁ = 7π/6 ⇒ z₁ = 2(−√3/2 − i/2) = −√3 − i.',
          'k = 2 için θ₂ = 11π/6 ⇒ z₂ = 2(√3/2 − i/2) = √3 − i bulunur. Üç kök yarıçapı 2 olan çember üzerinde 120° aralıkla dizilir.'
        ],
        R`z^3=-8i=8\!\left(\cos\frac{3\pi}{2}+i\sin\frac{3\pi}{2}\right)\ \Longrightarrow\ z_k=2\!\left(\cos\!\left(\frac{\pi}{2}+\frac{2k\pi}{3}\right)+i\sin\!\left(\frac{\pi}{2}+\frac{2k\pi}{3}\right)\right),\ k=0,1,2`,
        'z₀ = 2i, z₁ = −√3 − i, z₂ = √3 − i'
      )
    ],

    sequences: [
      worked(
        'Faktöriyelli dizide Sıkıştırma Teoremi: aₙ = n! / nⁿ',
        'orta',
        'aₙ = n! / nⁿ (n ≥ 1) dizisinin n → ∞ limitini Sıkıştırma Teoremi ile kanıtlayarak hesapla.',
        [
          'Her n ≥ 1 için pay ve payda pozitif olduğundan alt sınır olarak 0 < n! / nⁿ eşitsizliği hemen yazılır.',
          'Oranı n tane pozitif kesrin çarpımı olarak aç: n! / nⁿ = (1/n) · (2/n) · (3/n) ··· (n/n).',
          'İlk çarpan 1/n dışındaki tüm k/n (2 ≤ k ≤ n) çarpanları en fazla 1’e eşit olduğundan 0 < n! / nⁿ ≤ (1/n) · 1 · 1 ··· 1 = 1/n üst sınırı kurulur.',
          'Alt sınır 0 ve üst sınır 1/n → 0 olduğundan Sıkıştırma Teoremi gereği lim[n→∞] (n! / nⁿ) = 0 bulunur.'
        ],
        R`0<\frac{n!}{n^n}=\frac{1}{n}\cdot\frac{2}{n}\cdots\frac{n}{n}\le\frac{1}{n}\ \Longrightarrow\ \lim_{n\to\infty}\frac{n!}{n^n}=0`,
        'aₙ → 0'
      ),
      worked(
        'Azalan özyinelemeli Babil dizisi: a₁ = 3, aₙ₊₁ = (aₙ² + 4) / (2aₙ)',
        'zor',
        'a₁ = 3 ve aₙ₊₁ = (aₙ² + 4) / (2aₙ) (n ≥ 1) özyinelemeli dizisinin yakınsak olduğunu kanıtla ve limitini bul.',
        [
          'Alttan sınırlılık (tümevarım): a₁ = 3 > 2’dir. aₙ > 2 varsayıldığında aₙ₊₁ − 2 = (aₙ² − 4aₙ + 4)/(2aₙ) = (aₙ − 2)²/(2aₙ) > 0 olduğundan tüm n ≥ 1 için aₙ > 2 korunur.',
          'Azalanlık: Ardışık fark aₙ₊₁ − aₙ = (aₙ² + 4 − 2aₙ²)/(2aₙ) = (4 − aₙ²)/(2aₙ) yazılır. aₙ > 2 olduğundan 4 − aₙ² < 0 ve 2aₙ > 0, dolayısıyla aₙ₊₁ < aₙ (kesin azalan) elde edilir.',
          'Yakınsaklık: Dizi kesin azalan ve alttan 2 ile sınırlı olduğundan Monoton Yakınsaklık Teoremi sonlu bir L ≥ 2 limitinin varlığını garanti eder.',
          'Limit denklemi: L ≥ 2 > 0 olduğundan payda sıfır olmaz ve L = (L² + 4)/(2L) ⇒ 2L² = L² + 4 ⇒ L² = 4 çözülür; L ≥ 2 şartı L = −2’yi eler ve L = 2 bulunur.'
        ],
        R`a_{n+1}-2=\frac{(a_n-2)^2}{2a_n}>0,\quad a_{n+1}-a_n=\frac{4-a_n^2}{2a_n}<0\ \Longrightarrow\ L=\frac{L^2+4}{2L}\ \Longrightarrow\ L=2`,
        'Dizi yakınsaktır ve L = 2'
      )
    ],

    functions: [
      worked(
        'Logaritma içinde rasyonel eşitsizlikle en geniş tanım kümesi',
        'orta',
        'f(x) = ln((x − 2) / (x + 1)) + √(5 − x) fonksiyonunun en geniş reel tanım kümesini bul.',
        [
          'Logaritmanın tanımlı olması için içindeki kesir kesin pozitif olmalıdır: (x − 2)/(x + 1) > 0 (x ≠ −1).',
          'İşaret tablosunda kökler −1 ve 2 olup kesir (−∞, −1) ∪ (2, ∞) kümesinde pozitiftir.',
          'Karekökün reel tanımlı olması için 5 − x ≥ 0 ⇒ x ≤ 5, yani (−∞, 5] koşulu ayrıca sağlanmalıdır.',
          'İki kümenin kesişimi [(−∞, −1) ∪ (2, ∞)] ∩ (−∞, 5] = (−∞, −1) ∪ (2, 5] olarak bulunur.'
        ],
        R`\frac{x-2}{x+1}>0\ \text{ve}\ 5-x\ge 0\ \Longrightarrow\ D_f=(-\infty,-1)\cup(2,5]`,
        '(−∞, −1) ∪ (2, 5]'
      ),
      worked(
        'Kısıtlı parabol dalında bire birlik, görüntü kümesi ve ters fonksiyon',
        'zor',
        'f(x) = x² − 4x + 7 fonksiyonunun x ≤ 2 tanım kümesi üzerinde bire bir olduğunu göster, görüntü kümesini ve ters fonksiyonu f⁻¹(x)’i bul.',
        [
          'Tam kareye tamamla: f(x) = (x − 2)² + 3. Tepe noktası (2, 3) olup verilen x ≤ 2 tanım kümesi parabolün sol koludur.',
          'Bire birlik: x₁ < x₂ ≤ 2 seçilirse x₁ − 2 < x₂ − 2 ≤ 0 olur; negatif sayılarda kare alma eşitsizliği ters çevirdiğinden (x₁ − 2)² > (x₂ − 2)² ⇒ f(x₁) > f(x₂) (kesin azalan, dolayısıyla bire bir).',
          'Görüntü kümesi: x ≤ 2 için (x − 2)² tüm [0, ∞) değerlerini aldığından f(x) = (x − 2)² + 3 fonksiyonunun görüntü kümesi [3, ∞) olur.',
          'Ters fonksiyon: y = (x − 2)² + 3 ⇒ (x − 2)² = y − 3 çözülür. Tanım kümesinde x − 2 ≤ 0 olduğu için negatif karekök seçilir: x = 2 − √(y − 3). Değişken adları değiştirilince f⁻¹(x) = 2 − √(x − 3) (x ≥ 3) elde edilir.'
        ],
        R`f(x)=(x-2)^2+3\ (x\le 2)\ \Longrightarrow\ f^{-1}(x)=2-\sqrt{x-3}\quad(x\ge 3)`,
        'Görüntü [3, ∞); f⁻¹(x) = 2 − √(x − 3) (x ≥ 3)'
      )
    ],

    limits: [
      worked(
        'Değişken dönüşümü ile küpkök–karekök belirsizliği (L’Hôpital olmadan)',
        'orta',
        'L’Hôpital kuralı kullanmadan lim[x→1] (√x − 1) / (∛x − 1) limitini hesapla.',
        [
          'x = 1 yerine konulduğunda 0/0 belirsizliği oluşur. Hem karekökü hem küpkökü aynı anda tam kuvvete dönüştürmek için ortak kat 6 ile x = t⁶ (t > 0) değişken dönüşümünü seç.',
          'x → 1 iken t = x^(1/6) → 1 olur; √x = t³ ve ∛x = t² yazılarak limit lim[t→1] (t³ − 1) / (t² − 1) biçimine döner.',
          'Payı küp farkı (t − 1)(t² + t + 1), paydayı iki kare farkı (t − 1)(t + 1) olarak çarpanlarına ayır ve t ≠ 1 için ortak (t − 1) çarpanını sadeleştir.',
          'Kalan sürekli kesir (t² + t + 1) / (t + 1) ifadesinde t → 1 limiti (1 + 1 + 1) / (1 + 1) = 3/2 bulunur.'
        ],
        R`x=t^6\ (t\to 1):\quad \lim_{x\to 1}\frac{\sqrt{x}-1}{\sqrt[3]{x}-1}=\lim_{t\to 1}\frac{t^3-1}{t^2-1}=\lim_{t\to 1}\frac{t^2+t+1}{t+1}=\frac{3}{2}`,
        '3/2'
      ),
      worked(
        'Rasyonel fonksiyonda ε–δ kesin limit kanıtı: lim[x→2] (1/x) = 1/2',
        'zor',
        'lim[x→2] (1/x) = 1/2 eşitliğini ε–δ kesin limit tanımıyla kanıtla.',
        [
          'Verilen ε > 0 için |1/x − 1/2| = |2 − x| / (2|x|) = |x − 2| / (2|x|) hata ifadesini düzenle.',
          'Paydadaki |x| çarpanını sıfırdan uzak tutup alttan sınırlamak için önce |x − 2| < 1 ön kısıtını koy: 1 < x < 3 ⇒ |x| > 1 ⇒ 1/(2|x|) < 1/2.',
          'Bu kısıt altında |1/x − 1/2| < (1/2)|x − 2| olur; sağ tarafın ε’dan küçük kalması için |x − 2| < 2ε yeterlidir.',
          'Her iki şartı aynı anda sağlamak için δ = min(1, 2ε) seç. 0 < |x − 2| < δ iken hem |x| > 1 hem |1/x − 1/2| < δ/2 ≤ ε sağlanır ve kanıt tamamlanır.'
        ],
        R`|x-2|<1\Rightarrow |x|>1\Rightarrow \left|\frac{1}{x}-\frac{1}{2}\right|=\frac{|x-2|}{2|x|}<\frac{|x-2|}{2};\qquad \delta=\min(1,2\varepsilon)`,
        'δ = min(1, 2ε) her ε > 0 için kanıtı tamamlar'
      )
    ],

    continuity: [
      worked(
        'Üç parçalı fonksiyonda iki birleşim noktasında süreklilik',
        'orta',
        'f(x) = x² + 1 (x < 0), f(x) = ax + b (0 ≤ x ≤ 3) ve f(x) = 2x + 4 (x > 3) fonksiyonunun tüm ℝ’de sürekli olması için a ve b sabitlerini bul.',
        [
          'Her üç parça da polinom olduğundan kendi açık aralıklarında süreklidir; yalnızca x = 0 ve x = 3 birleşim noktalarını incelemek gerekir.',
          'x = 0’da sol limit lim[x→0⁻] (x² + 1) = 1, fonksiyon değeri ve sağ limit f(0) = a·0 + b = b olduğundan süreklilik doğrudan b = 1 verir.',
          'x = 3’te fonksiyon değeri ve sol limit f(3) = 3a + b = 3a + 1, sağ limit ise lim[x→3⁺] (2x + 4) = 10’dur.',
          '3a + 1 = 10 denklemi çözülerek a = 3 elde edilir; a = 3, b = 1 ile her iki birleşim noktasında sol limit, sağ limit ve nokta değeri eşleşir.'
        ],
        R`\begin{cases}\lim_{x\to 0^-}f(x)=1=b\\ f(3)=3a+b=10=\lim_{x\to 3^+}f(x)\end{cases}\ \Longrightarrow\ a=3,\quad b=1`,
        'a = 3, b = 1'
      ),
      worked(
        'Rasyonel fonksiyonda süreksizlik türleri ve sürekli genişletme',
        'zor',
        'f(x) = (x² − 3x + 2) / (x³ − 4x² + 3x) fonksiyonunun tüm süreksizlik noktalarını bul, türlerini belirle ve giderilebilir olan için sürekli genişletme değerini hesapla.',
        [
          'Pay ve paydayı tamamen çarpanlarına ayır: pay (x − 1)(x − 2), payda x(x² − 4x + 3) = x(x − 1)(x − 3). Süreksizlik adayları payda kökleri x = 0, x = 1 ve x = 3’tür.',
          'x ≠ 1 için ortak (x − 1) çarpanı sadeleşir: f(x) = (x − 2) / [x(x − 3)]. Buradan lim[x→1] f(x) = (1 − 2) / [1·(−2)] = 1/2 sonlu limiti çıkar; dolayısıyla x = 1 giderilebilir süreksizliktir ve f(1) = 1/2 atanırsa sürekli genişler.',
          'x = 0 noktasında sadeleşmiş pay −2 ≠ 0, payda 0’a yaklaşır: x → 0⁺ için x(x − 3) → 0⁻ olduğundan f(x) → +∞; x → 0⁻ için f(x) → −∞. x = 0 sonsuz süreksizliktir.',
          'x = 3 noktasında pay 1 ≠ 0, payda 0’a yaklaşır: x → 3⁺ için +∞, x → 3⁻ için −∞ olduğundan x = 3 de sonsuz süreksizliktir.'
        ],
        R`f(x)=\frac{(x-1)(x-2)}{x(x-1)(x-3)}=\frac{x-2}{x(x-3)}\ (x\ne 1),\qquad \lim_{x\to 1}f(x)=\frac{1}{2}`,
        'x = 1 giderilebilir (genişletme değeri 1/2); x = 0 ve x = 3 sonsuz süreksizlik'
      )
    ],

    'derivative-basics': [
      worked(
        'Dışarıdaki bir noktadan parabole çizilen teğet doğruları',
        'orta',
        'P(1, −3) noktasından y = x² parabolüne çizilen teğet doğrularının değme noktalarını ve denklemlerini bul.',
        [
          'Önce P(1, −3) noktasının eğri üzerinde olmadığını doğrula: 1² = 1 ≠ −3. Değme noktasını T(a, a²) olarak adlandır.',
          'Parabolün T(a, a²) noktasındaki teğet eğimi y′(a) = 2a’dır; aynı teğet P(1, −3) noktasından geçtiğinden iki nokta arasındaki eğim de 2a olmalıdır: (a² + 3)/(a − 1) = 2a.',
          'Denklemi düzenle: a² + 3 = 2a² − 2a ⇔ a² − 2a − 3 = (a − 3)(a + 1) = 0 ⇒ a = −1 veya a = 3 elde edilir.',
          'a = −1 için T₁(−1, 1), eğim −2 ⇒ y = −2x − 1; a = 3 için T₂(3, 9), eğim 6 ⇒ y = 6x − 9 teğetleri bulunur (ikisi de (1, −3)’ten geçer).'
        ],
        R`\frac{a^2-(-3)}{a-1}=2a\ \Longleftrightarrow\ a^2-2a-3=(a-3)(a+1)=0\ \Longrightarrow\ y=-2x-1,\quad y=6x-9`,
        'Değme noktaları (−1, 1) ve (3, 9); teğetler y = −2x − 1 ve y = 6x − 9'
      ),
      worked(
        'Diferansiyel ile küpte mutlak ve bağıl hata yayılımı',
        'zor',
        'Bir küpün bir ayrıtı x = 10 cm olarak ölçülmüş olup en fazla ±0,05 cm ölçüm hatası içermektedir. Hacim V = x³ ve yüzey alanı A = 6x² için en büyük tahmini mutlak hatalar (|dV|, |dA|) ile bağıl hataları (|dV/V|, |dA/A|) hesapla.',
        [
          'Verilenleri yaz: x = 10 cm, |dx| ≤ 0,05 cm ve ayrıt bağıl hatası |dx/x| ≤ 0,05/10 = 0,005 (%0,5).',
          'Hacim diferansiyeli dV = 3x² dx olduğundan |dV| ≤ 3·10²·0,05 = 15 cm³ bulunur. V(10) = 1000 cm³ için bağıl hata |dV/V| = 3|dx/x| ≤ 0,015 (%1,5) olur.',
          'Yüzey alanı diferansiyeli dA = 12x dx olduğundan |dA| ≤ 12·10·0,05 = 6 cm² bulunur.',
          'A(10) = 600 cm² için bağıl hata |dA/A| = (12x |dx|)/(6x²) = 2|dx/x| ≤ 0,01 (%1) elde edilir; kuvvet derecesi bağıl hatanın çarpanını doğrudan belirler.'
        ],
        R`dV=3x^2\,dx\ \Longrightarrow\ \frac{dV}{V}=3\frac{dx}{x};\qquad dA=12x\,dx\ \Longrightarrow\ \frac{dA}{A}=2\frac{dx}{x}`,
        '|dV| ≤ 15 cm³ (%1,5); |dA| ≤ 6 cm² (%1)'
      )
    ],

    'derivative-rules': [
      worked(
        'Kapalı elips eğrisinde yatay ve düşey teğet noktaları',
        'orta',
        'x² + xy + y² = 12 kapalı eğrisinin yatay teğetli ve düşey teğetli tüm noktalarını bul.',
        [
          'Denklemi x’e göre kapalı türevle: 2x + y + xy′ + 2yy′ = 0 ⇒ y′ = −(2x + y) / (x + 2y).',
          'Yatay teğet için pay 2x + y = 0 ⇒ y = −2x ve payda x + 2y ≠ 0 olmalıdır. y = −2x eğri denklemine konulduğunda x² − 2x² + 4x² = 12 ⇒ 3x² = 12 ⇒ x = ±2 çıkar; noktalar (2, −4) ve (−2, 4) olur.',
          'Düşey teğet için dx/dy = 0 yani payda x + 2y = 0 ⇒ x = −2y ve pay 2x + y ≠ 0 aranır. Eğri denkleminde 4y² − 2y² + y² = 12 ⇒ 3y² = 12 ⇒ y = ±2 bulunur; noktalar (−4, 2) ve (4, −2) olur.',
          'Bulunan dört noktanın tamamında diğer ifade ±6 ≠ 0 olduğundan 0/0 tekilliği yoktur ve tüm noktalar geçerlidir.'
        ],
        R`y'=-\frac{2x+y}{x+2y}:\quad y'=0\Rightarrow(2,-4),(-2,4);\qquad x+2y=0\Rightarrow(-4,2),(4,-2)`,
        'Yatay teğetler (2, −4) ve (−2, 4); düşey teğetler (−4, 2) ve (4, −2)'
      ),
      worked(
        'Yüksek mertebeden türev örüntüsü ve tümevarım: f(x) = x e^(2x)',
        'zor',
        'f(x) = x e^(2x) fonksiyonunun ilk üç türevini hesaplayarak n. mertebeden türev formülü f⁽ⁿ⁾(x)’i bul, tümevarımla doğrula ve f⁽⁵⁾(0) değerini hesapla.',
        [
          'Çarpım kuralıyla ilk üç türevi hesapla: f′(x) = (2x + 1)e^(2x), f″(x) = 2(2x + 2)e^(2x), f‴(x) = 4(2x + 3)e^(2x).',
          'Örüntüden n ≥ 1 için genel formülü öner: f⁽ⁿ⁾(x) = 2ⁿ⁻¹(2x + n)e^(2x). n = 1 için 2⁰(2x + 1)e^(2x) = f′(x) doğrulanır.',
          'Tümevarım adımı: Formülün n için doğru olduğunu varsayıp bir kez daha türev al: f⁽ⁿ⁺¹⁾(x) = 2ⁿ⁻¹[2e^(2x) + 2(2x + n)e^(2x)] = 2ⁿ(2x + n + 1)e^(2x); böylece tüm n ≥ 1 için kanıt tamamlanır.',
          'n = 5 ve x = 0 yerleştirilince f⁽⁵⁾(0) = 2⁴(0 + 5)e⁰ = 16 · 5 = 80 bulunur.'
        ],
        R`f^{(n)}(x)=2^{n-1}(2x+n)e^{2x}\ (n\ge 1)\ \Longrightarrow\ f^{(5)}(0)=2^4\cdot 5=80`,
        'f⁽ⁿ⁾(x) = 2ⁿ⁻¹(2x + n)e^(2x); f⁽⁵⁾(0) = 80'
      )
    ],

    transcendentals: [
      worked(
        'Çok çarpanlı köklü kesirde logaritmik türev alma',
        'orta',
        'x > 1 için y = [(x + 1)² · √(x − 1)] / (2x + 1)³ fonksiyonunun türevini logaritmik türevle bul ve y′(2) değerini hesapla.',
        [
          'x > 1 için tüm çarpanlar pozitif olduğundan y > 0’dır. İki tarafın doğal logaritmasını alıp çarpım, bölüm ve kuvvetleri ayrıştır: ln y = 2 ln(x + 1) + (1/2) ln(x − 1) − 3 ln(2x + 1).',
          'İki tarafın x’e göre türevini al: y′/y = 2/(x + 1) + 1/[2(x − 1)] − 6/(2x + 1).',
          'x = 2 değerinde özgün fonksiyonu ve oranı hesapla: y(2) = (3² · √1) / 5³ = 9/125 ve y′(2)/y(2) = 2/3 + 1/2 − 6/5 = (20 + 15 − 36)/30 = −1/30.',
          'Son adımda y′(2) = y(2) · [y′(2)/y(2)] = (9/125)·(−1/30) = −3/1250 elde edilir.'
        ],
        R`\frac{y'}{y}=\frac{2}{x+1}+\frac{1}{2(x-1)}-\frac{6}{2x+1},\qquad y'(2)=\frac{9}{125}\!\left(-\frac{1}{30}\right)=-\frac{3}{1250}`,
        'y′(2) = −3/1250'
      ),
      worked(
        'Üstel tanımla hiperbolik denklem çözümü: 2 cosh x + sinh x = 2',
        'zor',
        '2 cosh x + sinh x = 2 denkleminin tüm reel çözümlerini üstel tanımla bul ve her çözüm için tanh x değerini hesapla.',
        [
          'Hiperbolik tanımları yerleştir: 2·(eˣ + e⁻ˣ)/2 + (eˣ − e⁻ˣ)/2 = 2 ⇒ (3eˣ + e⁻ˣ)/2 = 2 ⇒ 3eˣ + e⁻ˣ = 4.',
          'Her tarafı daima pozitif olan eˣ ile çarp ve t = eˣ > 0 dönüşümü yap: 3t² − 4t + 1 = 0.',
          'İkinci derece denklemi çarpanlarına ayır: (3t − 1)(t − 1) = 0 ⇒ t = 1 veya t = 1/3. Her iki kök de pozitif olduğundan iki reel çözüm doğar: x₁ = ln 1 = 0 ve x₂ = ln(1/3) = −ln 3.',
          'tanh x = (t² − 1)/(t² + 1) ifadesiyle t = 1 için tanh(0) = 0; t = 1/3 için tanh(−ln 3) = (1/9 − 1)/(1/9 + 1) = (−8/9)/(10/9) = −4/5 bulunur.'
        ],
        R`2\cosh x+\sinh x=2\ \Longleftrightarrow\ 3e^{2x}-4e^x+1=(3e^x-1)(e^x-1)=0\ \Longrightarrow\ x=0,\ x=-\ln 3`,
        'x = 0 (tanh x = 0) ve x = −ln 3 (tanh x = −4/5)'
      )
    ],

    'lhopital-extrema': [
      worked(
        '∞ − ∞ belirsizliğinde ortak payda ve iki aşamalı L’Hôpital',
        'orta',
        'lim[x→0] [1/x − 1/(eˣ − 1)] limitini L’Hôpital kuralıyla hesapla.',
        [
          'x → 0 iken iki terim de sonsuza gider ve ∞ − ∞ belirsizliği oluşur; ortak payda alarak kesre çevir: (eˣ − 1 − x) / [x(eˣ − 1)].',
          'x → 0 için 0/0 belirsizliği doğar. Pay ve paydayı ayrı türevle (1. L’Hôpital): (eˣ − 1) / (eˣ − 1 + x eˣ).',
          'Yeni oranı yeniden kontrol et: x → 0 iken 0/0 belirsizliği sürdüğünden ikinci kez L’Hôpital uygula: eˣ / (eˣ + eˣ + x eˣ) = eˣ / [(2 + x)eˣ].',
          'eˣ > 0 sadeleştirildiğinde 1 / (2 + x) kalır ve x → 0 limiti 1/2 bulunur.'
        ],
        R`\lim_{x\to 0}\!\left(\frac{1}{x}-\frac{1}{e^x-1}\right)=\lim_{x\to 0}\frac{e^x-1-x}{x(e^x-1)}\stackrel{\text{L'H}}{=}\lim_{x\to 0}\frac{e^x-1}{e^x-1+xe^x}\stackrel{\text{L'H}}{=}\lim_{x\to 0}\frac{e^x}{(2+x)e^x}=\frac{1}{2}`,
        '1/2'
      ),
      worked(
        'Optimizasyon: Bir noktaya en yakın eğri noktası',
        'zor',
        'y = √x (x ≥ 0) eğrisi üzerinde P(4, 0) noktasına en yakın noktayı ve en kısa uzaklığı bul.',
        [
          'Eğri üzerindeki genel nokta (x, √x) (x ≥ 0) ile P(4, 0) arasındaki uzaklık d(x) = √((x − 4)² + (√x − 0)²) = √(x² − 7x + 16) olur.',
          'd(x) ≥ 0 olduğundan d(x)’i en küçüklemek, karekökten kurtulup karesi olan S(x) = x² − 7x + 16 (x ≥ 0) fonksiyonunu en küçüklemeye eşdeğerdir.',
          'Türev al: S′(x) = 2x − 7 = 0 ⇒ x = 7/2 ∈ (0, ∞). İkinci türev S″(x) = 2 > 0 tüm [0, ∞) boyunca pozitif (yukarı konkav) olduğundan x = 7/2 mutlak minimum verir (uç değer S(0) = 16 > S(7/2) = 15/4).',
          'En yakın nokta (7/2, √(7/2)) = (7/2, √14 / 2) ve en kısa uzaklık d_min = √(15/4) = √15 / 2 bulunur.'
        ],
        R`S(x)=(x-4)^2+x=x^2-7x+16,\quad S'(x)=2x-7=0\Rightarrow x=\frac{7}{2},\quad d_{\min}=\frac{\sqrt{15}}{2}`,
        'En yakın nokta (7/2, √14 / 2); en kısa uzaklık √15 / 2'
      )
    ],

    'curve-analysis': [
      worked(
        'Standart çan eğrisinin tam analizi: f(x) = e^(−x²/2)',
        'orta',
        'f(x) = e^(−x²/2) fonksiyonunun tanım kümesini, simetrisini, asimptotlarını, ekstremumunu, konkavlık aralıklarını ve büküm noktalarını bul.',
        [
          'Tanım kümesi ℝ, f(−x) = f(x) olduğundan çift fonksiyondur (y eksenine göre simetrik). Daima f(x) > 0 olduğundan x eksenini kesmez; y kesişimi (0, 1)’dir.',
          'Asimptotlar: Düşey asimptot yoktur. x → ±∞ iken −x²/2 → −∞ olduğundan lim[x→±∞] e^(−x²/2) = 0 ve her iki uçta yatay asimptot y = 0’dır.',
          'Birinci türev: f′(x) = −x e^(−x²/2) olup x < 0 için pozitif (artan), x > 0 için negatiftir (azalan); dolayısıyla (0, 1) hem yerel hem mutlak maksimumdur.',
          'İkinci türev: f″(x) = (x² − 1)e^(−x²/2). (−∞, −1) ve (1, ∞) aralıklarında yukarı konkav, (−1, 1) aralığında aşağı konkavdır; iki büküm noktası (−1, e^(−1/2)) ve (1, e^(−1/2)) olur.'
        ],
        R`f(x)=e^{-x^2/2},\qquad f'(x)=-xe^{-x^2/2},\qquad f''(x)=(x^2-1)e^{-x^2/2}`,
        'Çift; yatay asimptot y = 0; maks (0, 1); büküm noktaları (±1, 1/√e)'
      ),
      worked(
        'İki büküm noktalı üstel–polinom eğri analizi: f(x) = x² e⁻ˣ',
        'zor',
        'f(x) = x² e⁻ˣ fonksiyonunun asimptotlarını, artan–azalan aralıklarını, yerel ekstremumlarını ve büküm noktalarını tam olarak belirle.',
        [
          'Tanım kümesi ℝ, tek eksen kesişimi (0, 0) olup her x için f(x) ≥ 0’dır ve düşey asimptot yoktur. x → +∞ için iki kez L’Hôpital ile x²/eˣ → 0 (sağ yatay asimptot y = 0); x → −∞ için +∞ olur.',
          'Birinci türev: f′(x) = (2x − x²)e⁻ˣ = x(2 − x)e⁻ˣ ⇒ kritik noktalar x = 0 ve x = 2. İşaret tablosu (−∞, 0)’da − (azalan), (0, 2)’de + (artan), (2, ∞)’da − (azalan) verir.',
          'Ekstremumlar: Birinci türev testiyle (0, 0) yerel ve mutlak minimum, (2, 4/e²) ise yerel maksimumdur.',
          'İkinci türev: f″(x) = (x² − 4x + 2)e⁻ˣ = 0 denkleminden kökler x = 2 − √2 ve x = 2 + √2 (tek katlı) bulunur. (−∞, 2 − √2) ve (2 + √2, ∞) aralıklarında yukarı konkav, (2 − √2, 2 + √2) aralığında aşağı konkavdır; bu iki x değerinde büküm noktaları vardır.'
        ],
        R`f(x)=x^2e^{-x},\qquad f'(x)=x(2-x)e^{-x},\qquad f''(x)=(x^2-4x+2)e^{-x}`,
        'Sağ yatay asimptot y = 0; min (0, 0), maks (2, 4/e²); bükümler x = 2 ± √2'
      )
    ]
  };

  for (const mod of content.modules) {
    if (!Array.isArray(mod.questions)) mod.questions = [];
    if (!Array.isArray(mod.examples)) mod.examples = [];

    const existingQIds = new Set(mod.questions.map(q => q.id));
    for (const q of extraQuestionsByModule[mod.id] || []) {
      if (!existingQIds.has(q.id)) {
        mod.questions.push(q);
        existingQIds.add(q.id);
      }
    }

    const existingExTitles = new Set(mod.examples.map(e => e.title));
    for (const ex of extraExamplesByModule[mod.id] || []) {
      if (!existingExTitles.has(ex.title)) {
        mod.examples.push(ex);
        existingExTitles.add(ex.title);
      }
    }
  }
})();
