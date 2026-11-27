/* MAT2001 1–7. hafta eksik alt konular, ayrıntılı formül pekiştirmeleri, ipuçları, formül notları ve kaynak ekleri. */
(() => {
  'use strict';
  const content = window.MAT3_CONTENT;
  const mindMap = window.MAT3_MIND_MAP;
  if (!content || !Array.isArray(content.modules)) return;
  const R = String.raw;
  const p = (text, latex) => ({ text, ...(latex ? { latex } : {}) });
  const mod = id => content.modules.find(m => m.id === id);

  // Mevcut bölümlerdeki eksik tip alanlarını ve formül LaTeX karşılığını tamamla.
  const missingTips = {
    'Düzlem: bir nokta ve bir normal': 'Düzlem denklemindeki sabit terim normalin bir bileşeni değildir; normal yalnız x, y, z katsayılarından okunur.',
    'Vektör değerli fonksiyonlar': 'Birim teğet vektör T(t) kurulurken mutlaka r′(t) ≠ 0 olduğu kontrol edilmelidir; hız sıfırsa teğet yönü buradan okunmaz.',
    'Her yoldan aynı sonuç': 'Doğrusal yollarda (y = mx) aynı sonucun çıkması parabolik veya başka eğrisel yaklaşımları dışlamaz; varlık kanıtı yerine geçmez.',
    'Sürekliliğin üç şartı': 'Noktadaki değer ile limit farklıysa süreksizlik giderilebilir; limit yoksa sadece f(a,b)’yi değiştirmek fonksiyonu sürekli yapmaz.',
    'İkinci ve karma türev': 'fₓᵧ ile fᵧₓ’in eşitliği karma türevlerin bir açık diskte sürekli olmasına dayanır; keyfi parçalı fonksiyonlarda ayrı hesapla.',
    'Kapalı fonksiyonda türev': 'Kapalı türev formülündeki eksi işaretini ve F_z ≠ 0 şartını her adımda koru.',
    'Gradyan bir vektördür': 'Gradyan bir sayı değil vektördür; yönü en hızlı artışı, normu ‖∇f‖ bu en büyük değişim hızını verir.',
    'Yüzeye yerel bir düzlem': 'z = f(x,y) için fₓ ve fᵧ değerlerini teğet noktasında sayıya çevirmeden düzlem denklemine bırakma; düzlem denklemi lineerdir.',
    'Diferansiyel ve normal': 'z = f(x,y) yüzeyini F(x,y,z) = f(x,y) − z = 0 olarak yazdığında normal vektör (fₓ, fᵧ, −1) olur; son bileşenin −1 olduğuna dikkat et.'
  };
  for (const m of content.modules) {
    for (const s of m.sections) {
      if (!s.tip && missingTips[s.title]) s.tip = missingTips[s.title];
      if (s.title === 'Mutlak en büyük ve en küçük değer' && !s.formulaLatex) {
        s.formulaLatex = R`f\in C(K),\ K\text{ kapalı ve sınırlı}\ \Longrightarrow\ \text{iç kritik}\ \cup\ \text{sınır adayları}\ \cup\ \text{köşeler}`;
      }
    }
  }

  // 1. POLAR — Hafta 1 eksik alt konu
  const polar = mod('polar');
  if (polar) {
    const startIdx = polar.sections.length;
    polar.sections.push({
      title: 'Kutupsal eşitsizliklerle bölge çizimi',
      body: 'Kutupsal düzlemde r₁ ≤ r ≤ r₂ ve α ≤ θ ≤ β biçimindeki eşitsizlik sistemleri, merkezi orijinde bulunan iki çember (veya r(θ) eğrileri) ile iki ışın arasında sıkışmış bir daire halkası dilimini tanımlar. Sınır eşitsizliğinde eşitlik yoksa (< veya >) o yay veya ışın bölgeye dâhil edilmez ve kesik çizgiyle gösterilir; eşitlik varsa (≤ veya ≥) dolu çizgi çizilir. Soruda r ∈ ℝ veya a < 0 ≤ b biçiminde negatif yarıçaplara izin veriliyorsa, (−r, θ) = (r, θ + π) özdeşliği gereği seçilen açının tam karşısındaki θ + π dilimi de bölgeye eklenir.',
      formula: 'r₁ ≤ r ≤ r₂, α ≤ θ ≤ β  ·  (−r, θ) = (r, θ + π)  ·  A = ½ ∫[α,β] (r₂² − r₁²) dθ',
      formulaLatex: [
        R`D_+=\{(r,\theta):\ 0\le r_1\le r\le r_2,\ \alpha\le\theta\le\beta\}`,
        R`r<0\text{ izinliyse: }\ (r,\theta)=(|r|,\theta+\pi)\ \Longrightarrow\ \alpha+\pi\le\theta'\le\beta+\pi`,
        R`A(D_+)=\frac12\int_\alpha^\beta \bigl(r_2(\theta)^2-r_1(\theta)^2\bigr)\,d\theta,\qquad A_{\text{sabit}}=\frac12(r_2^2-r_1^2)(\beta-\alpha)`
      ],
      tip: '“1 ≤ r < 2” koşulunda r = 1 çemberi dolu, r = 2 çemberi kesik çizgidir. Negatif r parçası her zaman pozitif alan üretir; toplam alanda iki parçanın alanları toplanır, çıkarılmaz.',
      guide: {
        goal: 'Verilen r ve θ eşitsizliklerinin kutupsal düzlemde hangi kapalı/açık bölgeyi taradığını negatif yarıçaplar dâhil eksiksiz çiz ve alanını formülle kur.',
        steps: [
          {
            title: 'Açı dilimini (kamayı) ve sınır türünü çiz',
            body: 'α ≤ θ ≤ β ışınlarını başlangıçtan itibaren saat yönünün tersinde aç. < veya > olan ışınları kesik, ≤ veya ≥ olanları dolu çiz.',
            latex: R`\theta=\alpha\text{ ve }\theta=\beta\text{ ışınları: }\Delta\theta=\beta-\alpha`
          },
          {
            title: 'r ≥ 0 ve r < 0 aralıklarını iki ayrı parçaya böl',
            body: 'Örneğin −a ≤ r ≤ b (a, b > 0) verildiyse bunu [0, b] (θ aralığında) ve [−a, 0) ⇔ (0, a] (θ + π karşı aralığında) şeklinde iki ayrı pozitif yarıçaplı dilime ayır.',
            latex: R`[-a,b]\times[\alpha,\beta]\ =\ \bigl([0,b]\times[\alpha,\beta]\bigr)\ \cup\ \bigl([0,a]\times[\alpha+\pi,\beta+\pi]\bigr)`
          },
          {
            title: 'İç ve dış çember yaylarını yerleştir',
            body: 'r = r₁ iç çemberini ve r = r₂ dış çemberini sadece ilgili kama içinde çiz; sınırların dolu veya kesik olduğunu kontrol et.'
          },
          {
            title: 'Alanı dış kare eksi iç kare formülüyle hesapla',
            body: 'İki parça yalnız orijinde kesiştiği için toplam alan iki parçanın alanları toplamıdır.',
            latex: R`A=\frac12\int_\alpha^\beta b^2\,d\theta+\frac12\int_{\alpha+\pi}^{\beta+\pi} a^2\,d\theta=\frac{a^2+b^2}{2}(\beta-\alpha)`
          }
        ],
        check: {
          question: '−1 ≤ r ≤ 3 ve 0 ≤ θ ≤ π/4 eşitsizliğinin tanımladığı bölgenin toplam alanı kaçtır?',
          answer: 'I. bölgede r ∈ [0,3] diliminin alanı (1/2)·9·(π/4) = 9π/8; III. bölgede |r| ∈ [0,1] karşı diliminin alanı (1/2)·1·(π/4) = π/8. Toplam alan 10π/8 = 5π/4 birim²’dir.',
          latex: R`A=\frac12\int_0^{\pi/4}3^2\,d\theta+\frac12\int_{\pi}^{5\pi/4}1^2\,d\theta=\frac{9\pi}{8}+\frac{\pi}{8}=\frac{5\pi}{4}`
        }
      },
      deepDive: {
        why: [
          'Kartezyen koordinatlarda iki çember ve iki doğru arasında kalan bir halka dilimini tanımlamak için birden fazla parçalı karekök eşitsizliği gerekir. Kutupsal eşitsizlikler aynı geometriyi yalnızca r₁ ≤ r ≤ r₂ ve α ≤ θ ≤ β gibi iki basit sayısal aralığa indirir.',
          'Öğrencilerin en çok şaşırdığı nokta r’nin negatif olabildiği durumlardır. (−r, θ) noktası, θ ışınının ters yönü olan θ + π ışını üzerinde |r| uzaklıkta bulunur. Dolayısıyla r ∈ [−1, 2] demek, [0, 2] yarıçaplı ana dilim ile [0, 1] yarıçaplı orijin simetriği olan karşı dilimin birleşimidir.',
          'Bu görsel alışkanlık yalnızca 1. hafta çizim soruları için değil, 10. haftadaki kutupsal iki katlı integrallerde sınır okumak için de doğrudan temel oluşturur; ayrıca yatay/düşey teğet analizinde sınır açılarını kaçırmamanı sağlar.'
        ],
        when: '“Verilen kutupsal eşitsizlik bölgesini çiziniz”, “açık/kapalı sınırları gösteriniz” veya “negatif r izinliyken alanı hesaplayınız” sorularında.',
        reading: [
          'α ≤ θ ≤ β: başlangıç ışınından ölçülen saat yönü tersi açı tarama aralığı.',
          'r₁ < r ≤ r₂: iç sınır r = r₁ kesik (hariç), dış sınır r = r₂ dolu (dâhil) halka bölgesi.',
          'r ∈ ℝ: tüm pozitif ve negatif yarıçaplar izinli; iki zıt çeyrekte sonsuza uzanan çift kama oluşur.',
          'A = ½(r₂² − r₁²)(β − α): sabit yarıçaplı halka dilimi için hızlı geometrik kontrol formülü.'
        ],
        worked: {
          question: '−1 ≤ r ≤ 2 ve π/6 ≤ θ ≤ π/3 eşitsizlikleriyle verilen bölgenin çizimi ve toplam alanı',
          steps: [
            p('Önce eşitsizliği r ≥ 0 ve r < 0 olmak üzere iki ayrık kutupsal parçaya ayır.', R`D_1:\ 0\le r\le 2,\ \frac\pi6\le\theta\le\frac\pi3;\qquad D_2:\ -1\le r<0,\ \frac\pi6\le\theta\le\frac\pi3`),
            p('D₁, I. bölgede 30° ile 60° ışınları arasında kalan yarıçapı 2 olan kapalı daire dilimidir. D₂ için (−|r|, θ) = (|r|, θ + π) dönüşümünü uygula.', R`D_2\ \Longleftrightarrow\ 0<r'\le 1,\quad \frac{7\pi}{6}\le\theta'\le\frac{4\pi}{3}`),
            p('İki dilim yalnız orijinde temas eder; alanları örtüşmediğinden integralleri topla.', R`A=A(D_1)+A(D_2)=\frac12\int_{\pi/6}^{\pi/3}2^2\,d\theta+\frac12\int_{7\pi/6}^{4\pi/3}1^2\,d\theta`),
            p('Her iki dilimin açı genişliği Δθ = π/3 − π/6 = π/6 olduğundan hesap doğrudan tamamlanır.', R`A=\frac12\cdot 4\cdot\frac\pi6+\frac12\cdot 1\cdot\frac\pi6=\frac{4\pi}{12}+\frac{\pi}{12}=\frac{5\pi}{12}`)
          ]
        },
        mistake: '−1 ≤ r ≤ 2 görünce r’yi 1 ile 2 arasında sanıp alan formülüne (2² − 1²) yazmak. Negatif r karşı ışındadır ve ikinci bir pozitif alan ekler: doğru toplam 2² + 1² üzerinden kurulur.'
      }
    });
    polar.examples.push({
      title: 'Kutupsal halka dilimi bölgesi ve alanı',
      question: '1 ≤ r < 3 ve π/3 ≤ θ ≤ 2π/3 bölgesini sınır türleriyle birlikte tanımla ve alanını hesapla.',
      steps: [
        'Yarıçap 1 ≤ r < 3 aralığında tümüyle pozitif olduğundan karşı ışında (III./IV. bölgede) herhangi bir parça oluşmaz.',
        'Açı aralığı 60° ile 120° arasında olup y eksenine göre simetrik bir üst kama oluşturur; θ = π/3 ve θ = 2π/3 ışınları dâhildir (dolu çizgi).',
        'İç sınır r = 1 çember yayı dâhildir (dolu çizgi), dış sınır r = 3 çember yayı hariçtir (kesik çizgi); sınır çizgisinin hariç olması integral alanını değiştirmez.',
        'İki çember arası kutupsal alan formülü kurulur ve Δθ = π/3 genişliğiyle sonuç hesaplanır.'
      ],
      formulaLatex: R`A=\frac12\int_{\pi/3}^{2\pi/3}\bigl(3^2-1^2\bigr)\,d\theta=\frac12\cdot 8\cdot\left(\frac{2\pi}{3}-\frac{\pi}{3}\right)=4\cdot\frac\pi3=\frac{4\pi}{3}`,
      answer: 'r = 1 dolu, r = 3 kesik üst halka dilimi; A = 4π/3 birim²'
    });
    polar.questions.push({
      id: 'polar-ext-1',
      question: '−2 ≤ r ≤ 2 ve 0 ≤ θ ≤ π/4 eşitsizliğinin kutupsal düzlemde taradığı bölge için hangisi doğrudur?',
      options: [
        'Yalnız I. bölgede yarıçapı 2 olan tek bir daire dilimi',
        'I. ve III. bölgelerde yarıçapı 2 olan karşılıklı iki daire dilimi',
        'Yarıçapı 2 olan tam çemberin tamamı',
        'Alanı sıfır olan bir doğru parçası'
      ],
      correctIndex: 1,
      explanation: '0 ≤ r ≤ 2 kısmı I. bölgede 0 ≤ θ ≤ π/4 dilimini, −2 ≤ r < 0 kısmı ise karşı ışınlar olan π ≤ θ ≤ 5π/4 aralığında III. bölgede yarıçapı 2 olan eş dilimi çizer.'
    });
    polar.checklist.push('Kutupsal eşitsizliklerde açık/kapalı sınırı ve negatif r’nin oluşturduğu karşı dilimi çiziyorum.');
    if (mindMap?.polar) mindMap.polar.groups[0].sections.push(startIdx);
  }

  // 2. VECTORS — Hafta 2 eksik alt konular
  const vectors = mod('vectors');
  if (vectors) {
    const idx1 = vectors.sections.length;
    vectors.sections.push(
      {
        title: 'Vektörel çarpım, açı ve nokta–düzlem uzaklığı',
        body: 'Üç boyutlu uzayda iki u ve v vektörünün vektörel (cross) çarpımı u × v, her iki vektöre de aynı anda dik olan bir vektör üretir ve büyüklüğü ‖u × v‖ = ‖u‖‖v‖ sin θ bu iki vektörün kurduğu paralelkenarın alanına eşittir. İki vektör ya da iki düzlemin normalleri arasındaki açı ise iç çarpımdan cos θ = (u·v)/(‖u‖‖v‖) formülüyle bulunur. Q = (x₁,y₁,z₁) noktasının Ax + By + Cz = D düzlemine en kısa dik uzaklığı, düzlem üzerindeki bir P₀ noktasından Q’ya çizilen vektörün düzlemin birim normali üzerine izdüşüm uzunluğudur.',
        formula: 'u × v = det[i,j,k; u; v]  ·  ‖u × v‖ = ‖u‖‖v‖ sin θ  ·  d = |Ax₁+By₁+Cz₁−D|/√(A²+B²+C²)',
        formulaLatex: [
          R`\mathbf u\times\mathbf v=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}=(u_2v_3-u_3v_2)\mathbf i-(u_1v_3-u_3v_1)\mathbf j+(u_1v_2-u_2v_1)\mathbf k`,
          R`\cos\theta=\frac{\mathbf u\cdot\mathbf v}{\|\mathbf u\|\,\|\mathbf v\|},\qquad \mathrm{Alan}(\text{paralelkenar})=\|\mathbf u\times\mathbf v\|=\|\mathbf u\|\,\|\mathbf v\|\sin\theta`,
          R`d(Q,\Pi)=\frac{|\mathbf n\cdot\overrightarrow{P_0Q}|}{\|\mathbf n\|}=\frac{|Ax_1+By_1+Cz_1-D|}{\sqrt{A^2+B^2+C^2}}\quad(\Pi:\ Ax+By+Cz=D)`
        ],
        tip: 'Düzlem denklemi Ax + By + Cz + D₀ = 0 biçiminde verilmişse pay |Ax₁ + By₁ + Cz₁ + D₀| olur; Ax + By + Cz = D biçiminde ise −D alınır. İki düzlemin kesişim doğrusunun doğrultusu n₁ × n₂’dir.',
        guide: {
          goal: 'Vektörel çarpımla ortak dik normal üret, iki düzlem/vektör açısını hesapla ve nokta–düzlem uzaklığını izdüşümle kur.',
          steps: [
            {
              title: '3×3 determinantı işaret düzeniyle aç',
              body: 'İlk satıra i, j, k; ikinci satıra u; üçüncü satıra v bileşenlerini yerleştir. Ortadaki j teriminin önüne daima eksi (−) koy.',
              latex: R`\mathbf u\times\mathbf v=\bigl(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1\bigr)`
            },
            {
              title: 'Diklik ve alan kontrolünü uygula',
              body: 'Hesap hatası olup olmadığını anında görmek için u·(u×v) = 0 ve v·(u×v) = 0 kontrolünü yap; üçgen alanı için ‖u×v‖ değerini 2’ye böl.',
              latex: R`\mathbf u\cdot(\mathbf u\times\mathbf v)=0,\qquad \mathrm{Alan}(\triangle PQR)=\frac12\bigl\|\overrightarrow{PQ}\times\overrightarrow{PR}\bigr\|`
            },
            {
              title: 'İki düzlem arasındaki açıyı ve kesişim doğrultusunu oku',
              body: 'Düzlemlerin normalleri n₁ ve n₂ ise aralarındaki dar açı |n₁·n₂|/(‖n₁‖‖n₂‖) ile, kesişim doğrularının yönü ise d = n₁ × n₂ ile bulunur.',
              latex: R`\cos\alpha=\frac{|\mathbf n_1\cdot\mathbf n_2|}{\|\mathbf n_1\|\,\|\mathbf n_2\|},\qquad \mathbf d=\mathbf n_1\times\mathbf n_2`
            },
            {
              title: 'Nokta–düzlem uzaklığını tek kesirde hesapla',
              body: 'Düzlem katsayılarını Ax + By + Cz − D = 0 biçimine getirip Q koordinatlarını yerine koy ve normal normu √(A²+B²+C²)’ye böl.',
              latex: R`d(Q,\Pi)=\frac{|Ax_1+By_1+Cz_1-D|}{\sqrt{A^2+B^2+C^2}}`
            }
          ],
          check: {
            question: 'Q = (3,1,−2) noktasının 2x − y + 2z = 3 düzlemine dik uzaklığı kaçtır?',
            answer: 'Düzlemi 2x − y + 2z − 3 = 0 olarak yaz: pay |2·3 − 1 + 2·(−2) − 3| = |−2| = 2. Normal normu √(4+1+4) = 3 olduğundan uzaklık 2/3’tür.',
            latex: R`d=\frac{|2(3)-1+2(-2)-3|}{\sqrt{2^2+(-1)^2+2^2}}=\frac{|-2|}{3}=\frac23`
          }
        },
        deepDive: {
          why: [
            'Uzayda bir düzlem kurabilmek için düzleme dik bir normal vektöre ihtiyaç vardır. Elinde yalnızca üç nokta P, Q, R veya kesişen iki doğru varsa, düzlem içindeki iki bağımsız yön vektörünün vektörel çarpımı o düzleme dik normali doğrudan verir.',
            'Noktanın düzleme uzaklığı da ayrı bir formül ezberi değildir: düzlem üzerindeki herhangi bir P₀ noktası için Ax₀+By₀+Cz₀ = D olduğundan n·(Q − P₀) = Ax₁+By₁+Cz₁ − D elde edilir. Bunu ‖n‖ uzunluğuna bölmek, P₀Q vektörünün birim normal doğrultusundaki skaler izdüşümünü (en kısa mesafeyi) verir.',
            'YTÜ MAT2001 sınavlarında “üç noktadan geçen düzlem”, “iki düzlemin kesişim doğrusu” ve “noktanın düzleme uzaklığı” birbirine bağlı tek paket soru olarak sıklıkla sorulur.'
          ],
          when: 'Üç noktadan düzlem kurarken, iki düzlemin kesişim doğrusunu/açısını ararken veya nokta–düzlem uzaklığı sorularında.',
          reading: [
            'u × v: hem u’ya hem v’ye dik vektör; anti-komütatiftir: v × u = −(u × v).',
            '‖u × v‖ = 0: sıfır olmayan u ve v vektörlerinin paralel olduğunu gösterir.',
            'n = (A, B, C): Ax + By + Cz = D düzleminin normal vektörü.',
            'd(Q, Π) = 0 ⇔ Q noktası Π düzleminin tam üzerindedir.'
          ],
          worked: {
            question: 'u = (1,2,−1), v = (2,0,3) için u × v vektörünü ve P(1,0,0), Q(0,2,0), R(0,0,3) düzlemi ile O(0,0,0)’ın bu düzleme uzaklığını bul.',
            steps: [
              p('Determinant açılımında ortadaki j bileşeninin eksi işaretini koruyarak u × v’yi hesapla.', R`\mathbf u\times\mathbf v=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\1&2&-1\\2&0&3\end{vmatrix}=(6-0)\mathbf i-(3-(-2))\mathbf j+(0-4)\mathbf k=(6,-5,-4)`),
              p('Diklik kontrolünü yap: u·(6,−5,−4) = 6−10+4 = 0 ve v·(6,−5,−4) = 12+0−12 = 0 (doğru!).'),
              p('İkinci soruda P’den çıkan iki kenar vektörü oluştur ve vektörel çarpımla düzlem normalini elde et.', R`\overrightarrow{PQ}=(-1,2,0),\quad \overrightarrow{PR}=(-1,0,3)\ \Longrightarrow\ \mathbf n=\overrightarrow{PQ}\times\overrightarrow{PR}=(6,3,2)`),
              p('P(1,0,0) noktasını kullanarak düzlem denklemini kur ve orijinin uzaklığını hesapla.', R`6(x-1)+3y+2z=0\ \Longleftrightarrow\ 6x+3y+2z=6,\qquad d(O,\Pi)=\frac{|0-6|}{\sqrt{36+9+4}}=\frac67`)
            ]
          },
          mistake: 'Determinant açılımında ortadaki j bileşeninin eksi işaretini unutmak veya düzlem denklemindeki sabiti D yerine yanlış işaretle koymak.'
        }
      },
      {
        title: 'Uzay eğrisine teğet doğru ve yay uzunluğu',
        body: 'r(t) = (x(t), y(t), z(t)) düzgün bir uzay eğrisinde t = t₀ noktasında hız vektörü r′(t₀) ≠ 0 ise, eğrinin bu noktadaki teğet doğrusu r(t₀) konum noktasından geçer ve doğrultu vektörü sabit r′(t₀) vektörüdür. Doğru üzerindeki yeni parametreyi eğri parametresi t ile karıştırmamak için s ile göstermek en sağlıklı yoldur. Eğrinin a ≤ t ≤ b aralığındaki toplam yay uzunluğu ise anlık sürat fonksiyonu ‖r′(t)‖’nin belirli integralidir.',
        formula: 'Teğet doğru: L(s) = r(t₀) + s r′(t₀)  ·  L = ∫[a,b] ‖r′(t)‖ dt  ·  ds = ‖r′(t)‖ dt',
        formulaLatex: [
          R`\mathbf L(s)=\mathbf r(t_0)+s\,\mathbf r'(t_0),\qquad \begin{cases}x=x(t_0)+x'(t_0)\,s\\y=y(t_0)+y'(t_0)\,s\\z=z(t_0)+z'(t_0)\,s\end{cases}`,
          R`L=\int_a^b \|\mathbf r'(t)\|\,dt=\int_a^b \sqrt{\bigl(x'(t)\bigr)^2+\bigl(y'(t)\bigr)^2+\bigl(z'(t)\bigr)^2}\,dt`,
          R`s(t)=\int_{t_0}^t \|\mathbf r'(u)\|\,du\ \Longrightarrow\ \frac{ds}{dt}=\|\mathbf r'(t)\|,\qquad \mathbf T(t)=\frac{\mathbf r'(t)}{\|\mathbf r'(t)\|}`
        ],
        tip: 'Teğet doğru denkleminde r′(t)’yi mutlaka t = t₀ anında sayısal vektöre çevir; t değişkenini doğru denkleminde bırakırsan doğru değil başka bir eğri elde edersin.',
        guide: {
          goal: 'Bir uzay eğrisinin verilen noktadaki teğet doğrusunu ve [a,b] aralığındaki yay uzunluğunu formüllerle eksiksiz hesapla.',
          steps: [
            {
              title: 'Konum vektörü r(t₀) ve hız vektörü r′(t₀)’ı hesapla',
              body: 'Her bileşenin türevini al, ardından t = t₀ koyarak nokta ve sabit teğet yönünü sayısal olarak bul.',
              latex: R`\mathbf r'(t)=\bigl(x'(t),y'(t),z'(t)\bigr),\qquad \mathbf r'(t_0)\ne\mathbf 0`
            },
            {
              title: 'Teğet doğruyu yeni s parametresiyle yaz',
              body: 'Başlangıç noktası r(t₀), yön vektörü r′(t₀) olacak şekilde parametrik doğruyu kur.',
              latex: R`\mathbf L(s)=\mathbf r(t_0)+s\,\mathbf r'(t_0)\quad(s\in\mathbb R)`
            },
            {
              title: 'Sürat karekökünü cebirsel olarak sadeleştir',
              body: '(x′)² + (y′)² + (z′)² toplamında sıkça sin²t + cos²t = 1 özdeşliği veya (a + bt)² tam karesi çıkar; √(u²) = |u| işaretini kontrol et.',
              latex: R`\|\mathbf r'(t)\|=\sqrt{(x')^2+(y')^2+(z')^2}`
            },
            {
              title: 'Belirli integralle yay uzunluğunu tamamla',
              body: 'Sürati a’dan b’ye (a < b) integre et; uzunluk her zaman pozitif bir reel sayı çıkmalıdır.',
              latex: R`L=\int_a^b \|\mathbf r'(t)\|\,dt`
            }
          ],
          check: {
            question: 'r(t) = (3cos t, 3sin t, 4t) helisinin 0 ≤ t ≤ 2π aralığındaki yay uzunluğu kaçtır?',
            answer: 'r′(t) = (−3sin t, 3cos t, 4) olduğundan sürat √(9sin²t + 9cos²t + 16) = √25 = 5 sabittir. Uzunluk ∫[0,2π] 5 dt = 10π birimdir.',
            latex: R`\|\mathbf r'(t)\|=\sqrt{9\sin^2t+9\cos^2t+16}=5\ \Longrightarrow\ L=\int_0^{2\pi}5\,dt=10\pi`
          }
        },
        deepDive: {
          why: [
            'Bir parçacık uzayda r(t) yörüngesinde hareket ederken t = t₀ anında dış kuvvetler aniden kalkarsa parçacık o andaki hız vektörü r′(t₀) boyunca doğrusal hareketine devam eder; işte o yol r(t₀) + s r′(t₀) teğet doğrusudur.',
            'Yay uzunluğu formülü ise çok kısa Δt zaman dilimlerinde katedilen küçük vektör yer değiştirmelerinin ‖Δr‖ ≈ ‖r′(t)‖ Δt toplanıp limite geçilmesiyle doğar. Bu formül 14. haftadaki skaler eğrisel integral ∫_C f ds hesabındaki ds = ‖r′(t)‖ dt elemanının tam kendisidir.',
            'Sınavlarda kök içini tam kareye toplayan (t, t², (2/3)t³) veya (eᵗ cos t, eᵗ sin t, eᵗ) ve dairesel helis kalıpları çok sık sorulur.'
          ],
          when: '“r(t) uzay eğrisinin P noktasındaki teğet doğrusu” veya “a ≤ t ≤ b yay uzunluğu / ds yay elemanı” sorularında.',
          reading: [
            'r(t₀): teğet doğrunun geçtiği uzay noktası (bazen nokta verilir, t₀’ı senin çözmen istenir).',
            'r′(t₀): teğet doğrunun sabit doğrultu vektörü (t içermez!).',
            '‖r′(t)‖: skaler sürat fonksiyonu (ds/dt).',
            'T(t) = r′(t)/‖r′(t)‖: uzunluğu 1 olan birim teğet vektör.'
          ],
          worked: {
            question: 'r(t) = (t, t², (2/3)t³) eğrisinin t = 1’deki teğet doğrusunu ve 0 ≤ t ≤ 1 yay uzunluğunu bul.',
            steps: [
              p('t = 1 için konumu ve genel hız vektörünü hesapla.', R`\mathbf r(1)=\left(1,1,\frac23\right),\qquad \mathbf r'(t)=(1,2t,2t^2),\qquad \mathbf r'(1)=(1,2,2)`),
              p('Teğet doğruyu s ∈ ℝ parametresiyle parametrik biçimde yaz.', R`\mathbf L(s)=\left(1,1,\frac23\right)+s(1,2,2)\ \Longleftrightarrow\ x=1+s,\ y=1+2s,\ z=\frac23+2s`),
              p('Yay uzunluğu için sürat karekökünün içini tam kare olarak topla.', R`\|\mathbf r'(t)\|=\sqrt{1^2+(2t)^2+(2t^2)^2}=\sqrt{1+4t^2+4t^4}=\sqrt{(1+2t^2)^2}=1+2t^2`),
              p('1 + 2t² ≥ 1 > 0 olduğundan mutlak değer pozitif çıkar; [0,1] aralığında integre et.', R`L=\int_0^1 (1+2t^2)\,dt=\left[t+\frac{2t^3}{3}\right]_0^1=1+\frac23=\frac53`)
            ]
          },
          mistake: 'Teğet doğru denkleminde doğrultu olarak sabit r′(t₀) yerine t’ye bağlı r′(t) yazmak veya kök içindeki (1 + 2t²)² karesini açmadan terim terim karekök alıp 1 + 2t + 2t² çıkarmak.'
        }
      }
    );
    vectors.examples.push(
      {
        title: 'Nokta–düzlem uzaklığı ve normal',
        question: 'A(1,0,1), B(2,1,0), C(0,2,2) noktalarından geçen düzlemi ve Q(3,3,1) noktasının bu düzleme uzaklığını bul.',
        steps: [
          'Düzlem içinde iki bağımsız yön vektörü oluştur: AB = B − A = (1,1,−1) ve AC = C − A = (−1,2,1).',
          'Normali vektörel çarpımla bul: n = AB × AC = (1·1−(−1)·2, −(1·1−(−1)(−1)), 1·2−1·(−1)) = (3, 0, 3).',
          'Sade normal (1,0,1) ve A(1,0,1) noktasıyla düzlem: 1(x−1) + 0(y−0) + 1(z−1) = 0 ⇒ x + z = 2.',
          'Q(3,3,1) noktasının x + 0y + z − 2 = 0 düzlemine uzaklığı d = |3 + 1 − 2|/√(1² + 0² + 1²) = 2/√2 = √2.'
        ],
        formulaLatex: R`\mathbf n=\overrightarrow{AB}\times\overrightarrow{AC}=(3,0,3)\parallel(1,0,1),\qquad x+z=2,\qquad d(Q,\Pi)=\frac{|3+1-2|}{\sqrt{1^2+1^2}}=\sqrt2`,
        answer: 'Düzlem x + z = 2; uzaklık √2'
      },
      {
        title: 'Helisin yay uzunluğu ve teğeti',
        question: 'r(t) = (cos t, sin t, t) eğrisinin t = π/2’deki teğet doğrusunu ve 0 ≤ t ≤ π aralığındaki yay uzunluğunu bul.',
        steps: [
          'Konum: r(π/2) = (0, 1, π/2). Hız: r′(t) = (−sin t, cos t, 1) ⇒ r′(π/2) = (−1, 0, 1).',
          'Teğet doğru parametrik olarak x = −s, y = 1, z = π/2 + s (s ∈ ℝ) biçimindedir.',
          'Sürat ‖r′(t)‖ = √((−sin t)² + cos²t + 1²) = √(1 + 1) = √2 sabit çıkar.',
          '0 ≤ t ≤ π aralığında yay uzunluğu L = ∫[0,π] √2 dt = π√2 bulunur.'
        ],
        formulaLatex: R`\mathbf L(s)=\left(0,1,\frac\pi2\right)+s(-1,0,1),\qquad L=\int_0^\pi\sqrt{\sin^2t+\cos^2t+1}\,dt=\pi\sqrt2`,
        answer: 'Teğet (−s, 1, π/2 + s); yay uzunluğu π√2'
      }
    );
    vectors.questions.push(
      {
        id: 'vectors-ext-1',
        question: 'Q = (1,−2,2) noktasının 2x + 2y − z = 5 düzlemine uzaklığı kaçtır?',
        options: ['1', '7/3', '3', '9'],
        correctIndex: 2,
        explanation: 'Pay |2·1 + 2·(−2) − 2 − 5| = |2 − 4 − 2 − 5| = |−9| = 9. Payda √(4+4+1) = 3. Uzaklık 9/3 = 3 bulunur.'
      },
      {
        id: 'vectors-ext-2',
        question: 'r(t) = (2t, cos t, sin t) eğrisinin 0 ≤ t ≤ 3 aralığındaki yay uzunluğu kaçtır?',
        options: ['3√5', '6', '√5', '3'],
        correctIndex: 0,
        explanation: 'r′(t) = (2, −sin t, cos t). Sürat √(4 + sin²t + cos²t) = √5 sabittir. Uzunluk ∫[0,3] √5 dt = 3√5 olur.'
      }
    );
    vectors.checklist.push('Vektörel çarpımla ortak normal kurup nokta–düzlem uzaklığını hesaplıyorum.', 'Uzay eğrisinin teğet doğrusunu ve yay uzunluğunu buluyorum.');
    if (mindMap?.vectors) {
      mindMap.vectors.groups[1].sections.push(idx1);
      mindMap.vectors.groups[2].sections.push(idx1 + 1);
    }
  }

  // 3. LIMITS — Hafta 3 eksik alt konular
  const limits = mod('limits');
  if (limits) {
    const idx1 = limits.sections.length;
    limits.sections.push(
      {
        title: 'Ters trigonometrik tanım kümeleri ve seviye yüzeyleri',
        body: 'İki değişkenli fonksiyonlarda arcsin g(x,y) ve arccos g(x,y) ifadelerinin reel değer alması için iç fonksiyon −1 ≤ g(x,y) ≤ 1 çift eşitsizliğini sağlamalıdır; bu eşitsizlik düzlemde iki kapalı eğri arasında kalan bir şerit veya halka oluşturur. Üç değişkenli f(x,y,z) fonksiyonlarında ise f(x,y,z) = c denklemleri uzayda birer seviye yüzeyi tanımlar. Küre, dairesel silindir, eliptik paraboloid ve dik koni gibi temel kuadrik yüzeyleri denklem yapısından anında tanımak, hem çok değişkenli limit hem de 12–13. hafta üç katlı integral sınırları için vazgeçilmezdir.',
        formula: 'arcsin g, arccos g ⇒ −1 ≤ g(x,y) ≤ 1  ·  Seviye yüzeyi: F(x,y,z) = c',
        formulaLatex: [
          R`\arcsin g(x,y),\ \arccos g(x,y)\ \Longrightarrow\ -1\le g(x,y)\le 1\quad(\text{sınırlar dâhil})`,
          R`S_c=\{(x,y,z)\in\mathbb R^3:\ F(x,y,z)=c\}\text{ (seviye yüzeyi)}`,
          R`\underbrace{x^2+y^2+z^2=R^2}_{\text{küre}},\quad \underbrace{z=x^2+y^2}_{\text{paraboloid}},\quad \underbrace{z=\sqrt{x^2+y^2}}_{\text{üst koni}},\quad \underbrace{x^2+y^2=R^2}_{\text{silindir}}`
        ],
        tip: 'arccos(g) ve arcsin(g) için −1 ile +1 uç değerleri tanım kümesine dâhildir (dolu sınırlar). Birden fazla kısıt varsa her eşitsizliğin sınır türünü (dolu/kesik) ayrı işaretleyip kesişimi tara.',
        guide: {
          goal: 'Ters trigonometrik bileşen içeren tanım kümelerini iki sınır eğrisi arasında çiz ve 3B seviye yüzeylerini denkleminden tanı.',
          steps: [
            {
              title: '−1 ≤ g(x,y) ≤ 1 çift eşitsizliğini iki eğriye ayır',
              body: 'g(x,y) = −1 alt/iç sınır eğrisini ve g(x,y) = 1 üst/dış sınır eğrisini dolu çizgiyle çiz; aradaki noktaları test ederek şeridi tara.',
              latex: R`\arccos(y-x^2)\ \Longleftrightarrow\ -1\le y-x^2\le 1\ \Longleftrightarrow\ x^2-1\le y\le x^2+1`
            },
            {
              title: 'Kök, logaritma ve payda şartlarını kesiştir',
              body: 'Aynı ifadede ln h(x,y) veya 1/√h(x,y) varsa h > 0 açık bölgesini de çizip ortak kesişimi al; kesişimde açık olan sınır kesik kalır.',
              latex: R`D_f=D_1\cap D_2=\{(x,y):\ -1\le g\le 1\text{ ve }h>0\}`
            },
            {
              title: 'Üç değişkende sabit c değerlerine göre yüzeyi sınıflandır',
              body: 'F(x,y,z) = c denkleminde eksik değişken varsa yüzey o eksen boyunca uzanan bir silindirdir; x²+y²+z² = c küre, z − x² − y² = c paraboloid ailesi verir.',
              latex: R`F(x,y,z)=x^2+y^2+z^2=c\ \Longrightarrow\ \begin{cases}c>0:&\text{yarıçapı }\sqrt c\text{ küre}\\c=0:&\text{orijin }(0,0,0)\\c<0:&\varnothing\end{cases}`
            }
          ],
          check: {
            question: 'f(x,y) = arcsin(x² + y² − 2) fonksiyonunun tanım kümesi geometrik olarak nedir?',
            answer: '−1 ≤ x² + y² − 2 ≤ 1 eşitsizliğine 2 eklenince 1 ≤ x² + y² ≤ 3 kapalı halkası bulunur (yarıçapları 1 ve √3 olan iki eş merkezli çember ve arası).',
            latex: R`-1\le x^2+y^2-2\le 1\ \Longleftrightarrow\ 1\le x^2+y^2\le 3`
          }
        },
        deepDive: {
          why: [
            'Reel sayılarda sinüs ve kosinüs fonksiyonları yalnızca [−1, 1] aralığında değer üretir; dolayısıyla tersleri olan arcsin ve arccos sadece bu kapalı aralıktaki sayıları girdi kabul eder. İki değişkenli ortamda bu koşul, tek bir sayı aralığı yerine düzlemde parabol, doğru veya çemberlerle çevrili 2B bölgeler doğurur.',
            'Üç değişkenli bir f(x,y,z) fonksiyonunun grafiği 4 boyutlu uzayda yaşadığından doğrudan çizilemez. Onu görselleştirmenin tek yolu, sıcaklığın ya da potansiyelin sabit kaldığı f(x,y,z) = c seviye yüzeylerini 3B uzayda incelemektir.',
            'YTÜ MAT2001 1. vizesinde hoca defterinde doğrudan arccos(y − x²) tanım kümesi yer alır; 3B kuadrik yüzeyler ise 12–13. haftalardaki üç katlı integrallerde alt/üst yüzey sınırlarını doğru yazmanın ön koşuludur.'
          ],
          when: 'Tanım kümesinde arccos/arcsin gördüğünde veya “f(x,y,z) fonksiyonunun c = 0, 1, 4 seviye yüzeylerini belirleyiniz” sorularında.',
          reading: [
            '−1 ≤ g(x,y) ≤ 1: her iki ucu da dâhil (kapalı) iki eğri arası bölge.',
            'arctan g(x,y): tüm reel sayılarda tanımlıdır; ek sınır getirmez (g’nin kendi tanım kümesi yeterlidir).',
            'F(x,y,z) = c: her farklı c sabiti için bir yüzey veren seviye yüzeyi ailesi.',
            'D_f ∩ …: toplam veya çarpım fonksiyonlarda tüm terimlerin tanım kümelerinin ortak kesişimi.'
          ],
          worked: {
            question: 'f(x,y) = arccos(y − x²) + ln(4 − x²) fonksiyonunun tanım kümesini bul ve sınır türlerini belirt.',
            steps: [
              p('Birinci terim arccos(y − x²) için çift eşitsizliği kur ve y’yi ortaya al.', R`-1\le y-x^2\le 1\ \Longleftrightarrow\ x^2-1\le y\le x^2+1`),
              p('İkinci terim ln(4 − x²) için logaritma içinin kesin pozitifliğini yaz.', R`4-x^2>0\ \Longleftrightarrow\ x^2<4\ \Longleftrightarrow\ -2<x<2`),
              p('İki bölgeyi kesiştir: yatayda x = −2 ve x = 2 düşey doğruları açık (kesik çizgi), altta y = x² − 1 ve üstte y = x² + 1 parabolleri kapalıdır (dolu çizgi).', R`D_f=\{(x,y)\in\mathbb R^2:\ -2<x<2,\ x^2-1\le y\le x^2+1\}`),
              p('Köşe kontrolü: x = ±2 doğruları hariç olduğu için (±2, 3) ve (±2, 5) kesişim noktaları da tanım kümesine dâhil değildir.')
            ]
          },
          mistake: 'arcsin/arccos için yalnızca g ≤ 1 veya −1 < g < 1 (açık sınır) almak ya da arctan(g) için de yanlışlıkla −1 ≤ g ≤ 1 şartı dayatmak.'
        }
      },
      {
        title: 'Kutupsal koordinatlarla limit testi',
        body: 'İki değişkenli bir fonksiyonun (x,y) → (0,0) limitini incelerken x = r cos θ ve y = r sin θ dönüşümü orijine olan uzaklığı tek bir r = √(x²+y²) → 0⁺ değişkenine indirir. Eğer r → 0⁺ iken |f(r cos θ, r sin θ) − L| ≤ g(r) → 0 biçiminde θ açısından tamamen bağımsız tekdüze bir üst sınır kurulabiliyorsa, sıkıştırma teoremiyle limitin var olduğu ve L’ye eşit olduğu kesinleşir. Buna karşılık r’ler sadeleşip ifade θ’ya bağlı kalıyorsa farklı ışınlardan farklı limitler çıktığından limit yoktur.',
        formula: 'x = r cos θ, y = r sin θ  ·  |f(r cos θ, r sin θ) − L| ≤ g(r) → 0 (θ’dan bağımsız) ⇒ lim = L',
        formulaLatex: [
          R`x=r\cos\theta,\quad y=r\sin\theta,\quad x^2+y^2=r^2\quad\bigl((x,y)\to(0,0)\iff r\to0^+\bigr)`,
          R`\bigl|f(r\cos\theta,r\sin\theta)-L\bigr|\le g(r)\ \text{ve}\ \lim_{r\to0^+}g(r)=0\ \Longrightarrow\ \lim_{(x,y)\to(0,0)}f(x,y)=L`,
          R`f(r\cos\theta,r\sin\theta)=h(\theta)\text{ (sabit değil)}\ \Longrightarrow\ \text{limit yoktur}`
        ],
        tip: 'r → 0⁺ iken sadece sabit θ için limitin 0 çıkması varlık kanıtı değildir; mutlaka bütün θ ∈ [0, 2π] açıları için ortak çalışan θ’dan bağımsız bir g(r) üst sınırı yaz.',
        guide: {
          goal: 'Orijine yaklaşan çok değişkenli limitleri kutupsal dönüşümle sınıflandır ve tekdüze r üst sınırı ile varlık kanıtı kur.',
          steps: [
            {
              title: 'x, y yerine kutupsal bileşenleri yerleştir',
              body: 'Paydada x² + y² = r² sadeleşmesi yap ve tüm r kuvvetlerini tek çarpan altında topla.',
              latex: R`\frac{x^m y^k}{(x^2+y^2)^p}=r^{m+k-2p}\cos^m\theta\sin^k\theta`
            },
            {
              title: 'Kalan r kuvvetinin işaretini incele',
              body: 'm + k − 2p ≤ 0 ise ifade r → 0⁺ iken θ’ya bağlı veya sınırsız kalır; iki farklı θ seçerek limitin olmadığını göster.',
              latex: R`\frac{x^2-y^2}{x^2+y^2}=\frac{r^2(\cos^2\theta-\sin^2\theta)}{r^2}=\cos(2\theta)\ \text{(}\theta\text{’ya bağlı }\Rightarrow\text{ yok)}`
            },
            {
              title: 'Pozitif r kuvvetinde θ çarpanını sabitle sınırla',
              body: '|cos θ| ≤ 1 ve |sin θ| ≤ 1 eşitsizliklerini kullanarak θ’yı tamamen kaldır ve yalnız r’ye bağlı g(r) → 0 elde et.',
              latex: R`\left|\frac{x^3+y^3}{x^2+y^2}\right|=r\left|\cos^3\theta+\sin^3\theta\right|\le 2r\xrightarrow[r\to0^+]{}0`
            },
            {
              title: 'Payda θ’ya göre sıfır olabiliyorsa eğrisel yol dene',
              body: 'Paydada r² cos⁴θ + sin²θ gibi sin θ’nın sıfır yapabildiği bir karışım varsa kutupsal testte tekdüze sınır çıkmaz; parabolik yol (y = kx²) dene.',
              latex: R`\frac{x^2y}{x^4+y^2}:\ y=mx\Rightarrow 0,\quad\text{ama }y=x^2\Rightarrow\frac{x^4}{2x^4}=\frac12\text{ (limit yok)}`
            }
          ],
          check: {
            question: 'lim[(x,y)→(0,0)] (x² − y²)/(x² + y²) limiti kutupsal dönüşümle nasıl sonuçlanır?',
            answer: 'r²(cos²θ − sin²θ)/r² = cos(2θ) kalır. Sonuç θ’ya bağlıdır: θ = 0 için +1, θ = π/2 için −1 verdiğinden limit yoktur.',
            latex: R`f(r\cos\theta,r\sin\theta)=\cos(2\theta):\quad \theta=0\Rightarrow 1,\quad \theta=\frac\pi2\Rightarrow -1`
          }
        },
        deepDive: {
          why: [
            'Çok değişkenli limitin varlığını kanıtlamak için (0,0)’a gelen sonsuz sayıdaki tüm yolları aynı anda kontrol etmek gerekir. x = r cos θ, y = r sin θ dönüşümü bütün yönleri tek çatı altında toplar ve orijine uzaklığı doğrudan r olarak görünür kılar.',
            'Homojen pay–payda yapılarında (örneğin pay derecesi m + k, payda derecesi 2p olan x² + y² kuvvetleri) r^(m+k−2p) ifadesi sonucu bir bakışta haber verir: pay derecesi paydadan büyükse ve payda yalnız r’nin kuvvetiyse limit 0’dır; eşitse θ’ya bağlı kalıp limit yoktur.',
            'Kritik mantıksal ayrım tekdüzeliktir: |f(r cos θ, r sin θ) − L| ≤ g(r) → 0 şartı, θ ne olursa olsun (hatta r küçülürken θ’nın değiştiği y = x² gibi eğriler boyunca bile!) hatanın g(r)’yi aşamayacağını garanti eder.'
          ],
          when: '(x,y) → (0,0) limitinde paydada x² + y², √(x² + y²) veya ln(x² + y²) gibi radyal ifadeler bulunduğunda.',
          reading: [
            'r = √(x²+y²): orijine Öklid uzaklığı; r → 0⁺ tüm yönlerden orijine yaklaşmayı kapsar.',
            'g(r) → 0: θ içermeyen, yalnızca r’ye bağlı sıkıştırma üst sınırı.',
            '|cos θ| ≤ 1, |sin θ| ≤ 1: θ çarpanlarını sabitle sınırlamanın temel araçları.',
            'Orijin dışı (a,b) noktası: önce x = a + r cos θ, y = b + r sin θ ötelemesi yapılır.'
          ],
          worked: {
            question: 'lim[(x,y)→(0,0)] (x³ + y³)/(x² + y²) limitini kutupsal dönüşümle kesin olarak kanıtla.',
            steps: [
              p('x = r cos θ ve y = r sin θ yaz; payda x² + y² = r² (r > 0) olur.', R`\frac{x^3+y^3}{x^2+y^2}=\frac{r^3(\cos^3\theta+\sin^3\theta)}{r^2}=r\bigl(\cos^3\theta+\sin^3\theta\bigr)`),
              p('Hedef limit L = 0 için mutlak değeri al ve üçgen eşitsizliğini uygula.', R`\left|\frac{x^3+y^3}{x^2+y^2}-0\right|=r\left|\cos^3\theta+\sin^3\theta\right|\le r\bigl(|\cos\theta|^3+|\sin\theta|^3\bigr)`),
              p('Tüm θ ∈ [0, 2π] için |cos θ| ≤ 1 ve |sin θ| ≤ 1 olduğundan θ’dan bağımsız g(r) = 2r üst sınırını kur.', R`0\le\left|\frac{x^3+y^3}{x^2+y^2}\right|\le 2r`),
              p('r → 0⁺ iken 2r → 0 olduğundan Sıkıştırma Teoremi gereği tüm yaklaşma yollarında limit 0’dır.', R`\lim_{(x,y)\to(0,0)}\frac{x^3+y^3}{x^2+y^2}=0`)
            ]
          },
          mistake: 'f(r cos θ, r sin θ) ifadesinde θ’yı sabit sayı sayıp r → 0⁺ limitini 0 bulunca hemen “limit 0” demek! Örneğin x²y/(x⁴+y²) her sabit θ doğrusunda 0’a gider ama y = x² parabolünde 1/2 verir.'
        }
      }
    );
    limits.examples.push(
      {
        title: 'Ters kosinüslü tanım kümesi',
        question: 'f(x,y) = arccos(y − x²) fonksiyonunun tanım kümesini ve sınır çizgilerinin durumunu bul.',
        steps: [
          'arccos(u) fonksiyonu reel sayılarda yalnızca −1 ≤ u ≤ 1 kapalı aralığında tanımlıdır.',
          '−1 ≤ y − x² ≤ 1 çift eşitsizliğinin her tarafına x² ekle: x² − 1 ≤ y ≤ x² + 1.',
          'Alt sınır y = x² − 1 parabolü ve üst sınır y = x² + 1 parabolü eşitlik içerdiği için bölgeye dâhildir (dolu çizgi).',
          'Bölge, iki eş parabol arasında kalan kapalı parabolik şerittir.'
        ],
        formulaLatex: R`-1\le y-x^2\le 1\ \Longleftrightarrow\ D_f=\{(x,y)\in\mathbb R^2:\ x^2-1\le y\le x^2+1\}`,
        answer: 'D = {(x,y) ∈ ℝ² : x² − 1 ≤ y ≤ x² + 1} (sınırlar dâhil)'
      },
      {
        title: 'Kutupsal dönüşümle orijin limiti',
        question: 'lim[(x,y)→(0,0)] (3x²y)/(x² + y²) limitini kutupsal koordinatlarla kanıtla.',
        steps: [
          'x = r cos θ, y = r sin θ ve x² + y² = r² (r > 0) yerleştir: (3r³ cos²θ sin θ)/r² = 3r cos²θ sin θ.',
          'Mutlak değer al: |3r cos²θ sin θ| = 3r cos²θ |sin θ| ≤ 3r (tüm θ için |cos θ| ≤ 1 ve |sin θ| ≤ 1).',
          'Üst sınır g(r) = 3r ifadesi θ’dan tamamen bağımsızdır ve r → 0⁺ iken 0’a yaklaşır.',
          'Sıkıştırma teoremiyle iki değişkenli limit 0’dır.'
        ],
        formulaLatex: R`0\le\left|\frac{3x^2y}{x^2+y^2}\right|=3r\cos^2\theta|\sin\theta|\le 3r\xrightarrow[r\to0^+]{}0`,
        answer: 'Limit = 0'
      }
    );
    limits.questions.push(
      {
        id: 'limits-ext-1',
        question: 'f(x,y) = arcsin(x² + y² − 3) fonksiyonunun tanım kümesi hangisidir?',
        options: ['x² + y² ≤ 4', '2 ≤ x² + y² ≤ 4', '2 < x² + y² < 4', 'x² + y² ≥ 2'],
        correctIndex: 1,
        explanation: '−1 ≤ x² + y² − 3 ≤ 1 eşitsizliğine 3 eklenince 2 ≤ x² + y² ≤ 4 kapalı halkası elde edilir.'
      },
      {
        id: 'limits-ext-2',
        question: 'Kutupsal dönüşüm sonrası |f(r cos θ, r sin θ)| ≤ 5r² elde edilirse (x,y) → (0,0) limiti hakkında ne söylenir?',
        options: ['θ’ya bağlıdır, limit yoktur', 'Sadece doğrusal yollarda 0’dır', 'Sıkıştırma ile limit 0’dır', '5’tir'],
        correctIndex: 2,
        explanation: 'Üst sınır 5r² açılardan bağımsızdır ve r → 0⁺ iken 0’a gider; dolayısıyla tüm yaklaşma yollarında limit 0’dır.'
      }
    );
    limits.checklist.push('arccos/arcsin tanım kümelerinde −1 ≤ g ≤ 1 sınırlarını kuruyorum.', 'Kutupsal limit testinde θ’dan bağımsız r üst sınırı arıyorum.');
    if (mindMap?.limits) {
      mindMap.limits.groups[0].sections.push(idx1);
      mindMap.limits.groups[1].sections.push(idx1 + 1);
    }
  }

  // 4. PARTIALS — Hafta 4 eksik alt konular
  const partials = mod('partials');
  if (partials) {
    const idx1 = partials.sections.length;
    partials.sections.push(
      {
        title: 'Parçalı fonksiyonda tanımdan kısmi türev ve diferansiyellenebilirlik',
        body: 'Parçalı tanımlı bir f(x,y) fonksiyonunun ayrım noktasındaki (genellikle orijindeki) kısmi türevleri, dış bölgedeki formüle bölüm veya çarpım kuralı uygulayıp (0,0) yerine koyarak bulunmaz; mutlaka fₓ(0,0) = lim[h→0] (f(h,0)−f(0,0))/h ve fᵧ(0,0) = lim[k→0] (f(0,k)−f(0,0))/k limit tanımlarına gidilmelidir. Çok değişkenli analizde fₓ ve fᵧ’nin mevcut olması tek başına sürekliliği veya diferansiyellenebilirliği garanti etmez. Bir fonksiyonun (a,b)’de diferansiyellenebilir olması için teğet düzlem yaklaşım hatasının √(h²+k²) mesafesinden daha hızlı sıfıra gitmesi gerekir; yeter koşul olarak fₓ ve fᵧ’nin bir komşulukta sürekli olması (C¹) diferansiyellenebilirliği güvenceye alır.',
        formula: 'fₓ(0,0) = lim[h→0] (f(h,0)−f(0,0))/h  ·  C¹ ⇒ Diferansiyellenebilir ⇒ Sürekli & fₓ, fᵧ var',
        formulaLatex: [
          R`f_x(0,0)=\lim_{h\to0}\frac{f(h,0)-f(0,0)}{h},\qquad f_y(0,0)=\lim_{k\to0}\frac{f(0,k)-f(0,0)}{k}`,
          R`\text{Diferansiyellenebilirlik: }\lim_{(h,k)\to(0,0)}\frac{f(a+h,b+k)-f(a,b)-f_x(a,b)h-f_y(a,b)k}{\sqrt{h^2+k^2}}=0`,
          R`f_x,f_y\text{ komşulukta sürekli }(C^1)\ \Longrightarrow\ \text{diferansiyellenebilir}\ \Longrightarrow\ \text{sürekli ve }D_{\mathbf u}f=\nabla f\cdot\mathbf u`
        ],
        tip: 'Parçalı fonksiyonda (0,0)’da kısmi türev sorulunca doğrudan bölüm kuralıyla fₓ(x,y) bulup 0/0 çıkarmaya çalışma; x ve y eksenlerinde f(h,0) ile f(0,k) genellikle anında sadeleşir.',
        guide: {
          goal: 'Parçalı çok değişkenli fonksiyonda ayrım noktasındaki kısmi türevleri limit tanımından bul ve süreklilik–diferansiyellenebilirlik hiyerarşisini test et.',
          steps: [
            {
              title: 'Eksenler üzerindeki kesit değerlerini yaz',
              body: 'fₓ(0,0) için y = 0, x = h al; fᵧ(0,0) için x = 0, y = k al ve önce f(h,0) ile f(0,k) değerlerini sadeleştir.',
              latex: R`f_x(0,0)=\lim_{h\to0}\frac{f(h,0)-f(0,0)}{h},\qquad f_y(0,0)=\lim_{k\to0}\frac{f(0,k)-f(0,0)}{k}`
            },
            {
              title: 'Sürekliliği kontrol ederek hızlı eleme yap',
              body: 'Eğer lim[(x,y)→(0,0)] f(x,y) ≠ f(0,0) ise (ör. iki yol farklıysa) fonksiyon orijinde süreksizdir ve dolayısıyla diferansiyellenebilir OLAMAZ.',
              latex: R`f\text{ süreksiz}\ \Longrightarrow\ f\text{ diferansiyellenebilir değildir}`
            },
            {
              title: 'Doğrusal yaklaşım hata kesrini kur',
              body: 'Fonksiyon sürekli ve fₓ(0,0), fᵧ(0,0) mevcutsa E(h,k) = [f(h,k) − f(0,0) − fₓ(0,0)h − fᵧ(0,0)k]/√(h²+k²) limitini incele.',
              latex: R`E(h,k)=\frac{f(h,k)-f(0,0)-f_x(0,0)h-f_y(0,0)k}{\sqrt{h^2+k^2}}\xrightarrow[(h,k)\to(0,0)]{}0\ ?`
            },
            {
              title: 'Sonucu hiyerarşiyle yorumla',
              body: 'E(h,k) → 0 ise diferansiyellenebilirdir; bir yolda (ör. k = h) sıfırdan farklı limite gidiyorsa sürekli ve kısmi türevli olsa dahi diferansiyellenebilir değildir.'
            }
          ],
          check: {
            question: 'f(x,y) = xy/(x²+y²) ((x,y)≠(0,0)), f(0,0)=0 için fₓ(0,0)=0 ve fᵧ(0,0)=0 bulunmuştur. Fonksiyon (0,0)’da diferansiyellenebilir midir?',
            answer: 'Hayır. y = x yolunda lim f(x,x) = 1/2 ≠ 0 olduğundan fonksiyon (0,0)’da sürekli değildir; sürekli olmayan fonksiyon diferansiyellenebilir olamaz.',
            latex: R`f_x(0,0)=f_y(0,0)=0,\quad\text{ama }\lim_{x\to0}f(x,x)=\frac12\ne f(0,0)\ \Longrightarrow\ \text{diferansiyellenemez}`
          }
        },
        deepDive: {
          why: [
            'Tek değişkenli kalkülüste türevin varlığı sürekliliği otomatik garantiler çünkü tek bir doğrultu (x ekseni) vardır. Çok değişkenli kalkülüste fₓ ve fᵧ yalnızca x ve y ekseni boyunca alınan iki tek boyutlu limittir; düzlemdeki diğer çapraz veya eğrisel yönlerde fonksiyon sıçrama yapıyor olabilir.',
            'Diferansiyellenebilirlik, fonksiyonun o nokta civarında teğet düzlemi tarafından gerçekten iyi yaklaşıklanması demektir: doğrusal yaklaşım hatası noktaya olan √(h²+k²) mesafesinden daha hızlı sıfıra gitmelidir. Bu koşul sağlandığında süreklilik, zincir kuralı ve Dᵤf = ∇f·u formüllerinin tamamı güvence altına alınır.',
            'YTÜ MAT2001 hoca defterinde doğrudan ilk çözülen soru tipi orijinde parçalı fonksiyonun kısmi türevidir; bu nedenle limit tanımı adımı sınav puanının temelidir.'
          ],
          when: 'Parçalı çok değişkenli fonksiyonda “orijinde fₓ, fᵧ bul”, “sürekli mi?” veya “diferansiyellenebilir mi?” soruları geldiğinde.',
          reading: [
            'fₓ(0,0), fᵧ(0,0): yalnız eksenler üzerindeki kesit türevleri; varlıkları süreklilik vermez.',
            'E(h,k) → 0: teğet düzlem hatasının mesafeye oranının sıfıra gitmesi (gerçek diferansiyellenebilirlik).',
            'C¹ yeter koşulu: fₓ ve fᵧ bir açık diskte var ve noktada sürekli ise E(h,k) testine gerek kalmadan diferansiyellenebilirlik garanti edilir.',
            'Karşı örnekler: xy/(x²+y²) (kısmi türev var, süreksiz); x³/(x²+y²) (sürekli ve kısmi türev var, ama diferansiyellenemez).'
          ],
          worked: {
            question: 'f(x,y) = x³/(x²+y²) ((x,y)≠(0,0)), f(0,0) = 0 için orijinde fₓ, fᵧ, süreklilik ve diferansiyellenebilirliği incele.',
            steps: [
              p('Eksenlerde h ≠ 0 için f(h,0) = h³/h² = h ve k ≠ 0 için f(0,k) = 0 olur. Limit tanımıyla kısmi türevleri bul.', R`f_x(0,0)=\lim_{h\to0}\frac{h-0}{h}=1,\qquad f_y(0,0)=\lim_{k\to0}\frac{0-0}{k}=0`),
              p('Sürekliliği kontrol et: x²/(x²+y²) ≤ 1 olduğundan |f(x,y)| ≤ |x| → 0 = f(0,0); dolayısıyla f orijinde süreklidir.', R`0\le\left|\frac{x^3}{x^2+y^2}\right|\le|x|\longrightarrow0`),
              p('Doğrusal yaklaşım f(0,0) + 1·h + 0·k = h olur. Diferansiyellenebilirlik hata oranını kur.', R`E(h,k)=\frac{\dfrac{h^3}{h^2+k^2}-h}{\sqrt{h^2+k^2}}=\frac{h^3-h(h^2+k^2)}{(h^2+k^2)^{3/2}}=\frac{-hk^2}{(h^2+k^2)^{3/2}}`),
              p('k = h yolundan (h → 0⁺) yaklaş: E(h,h) = −h³/(2√2 h³) = −1/(2√2) ≠ 0. Hata sıfıra gitmediği için fonksiyon orijinde sürekli ve kısmi türevli olsa da diferansiyellenebilir değildir.', R`\lim_{h\to0^+}E(h,h)=-\frac{1}{2\sqrt2}\ne0\ \Longrightarrow\ \text{diferansiyellenemez}`)
            ]
          },
          mistake: 'Parçalı soruda “(0,0) dışında bölüm kuralıyla fₓ buldum, (0,0) koyunca 0/0 geldi, demek ki fₓ(0,0) yoktur” demek veya fₓ ve fᵧ mevcut diye fonksiyonu otomatik sürekli/diferansiyellenebilir saymak.'
        }
      },
      {
        title: 'İki parametreli zincir kuralı ve ağaç diyagramı',
        body: 'z = f(x,y) türevlenebilir fonksiyonunun x = x(s,t) ve y = y(s,t) ara değişkenleri iki bağımsız parametreye bağlıysa, her parametrenin z üzerindeki toplam etkisi ağaç diyagramıyla izlenir. ∂z/∂s hesaplanırken t sabit tutulur ve s’ye ulaşan tüm dallardaki türevler çarpılıp toplanır; ∂z/∂t için de t’ye ulaşan tüm dallar toplanır. İkinci mertebeden kısmi türev (ör. ∂²z/∂s²) istendiğinde fₓ ve fᵧ’nin de (x,y) üzerinden hâlâ (s,t)’ye bağlı olduğu unutulmamalıdır.',
        formula: '∂z/∂s = fₓ xₛ + fᵧ yₛ  ·  ∂z/∂t = fₓ xₜ + fᵧ yₜ',
        formulaLatex: [
          R`\frac{\partial z}{\partial s}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial s}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial s},\qquad \frac{\partial z}{\partial t}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial t}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial t}`,
          R`\text{Kutupsal }x=r\cos\theta,\ y=r\sin\theta:\qquad z_r=f_x\cos\theta+f_y\sin\theta,\quad z_\theta=-r f_x\sin\theta+r f_y\cos\theta`,
          R`\frac{\partial}{\partial s}\bigl(f_x(x,y)\bigr)=f_{xx}\frac{\partial x}{\partial s}+f_{xy}\frac{\partial y}{\partial s}\quad(\text{ikinci mertebe zincir!})`
        ],
        tip: 'İkinci mertebe zincir kuralı alınırken fₓ’i sabit sanma; ∂(fₓ)/∂s alırken fₓ için aynı ağaç diyagramını yeniden uygulayarak fₓₓ xₛ + fₓᵧ yₛ yaz.',
        guide: {
          goal: 'Çok parametreli bileşke fonksiyonlarda ağaç diyagramı kurarak birinci ve ikinci mertebeden zincir kuralını eksiksiz uygula.',
          steps: [
            {
              title: 'Üç katmanlı bağımlılık ağacını çiz',
              body: 'En üstte bağımlı değişken z, ortada ara değişkenler (x, y), en altta bağımsız parametreler (s, t) yer alır.',
              latex: R`z\ \longrightarrow\ (x,y)\ \longrightarrow\ (s,t)`
            },
            {
              title: 'Hedef parametreye giden tüm dalları çarpıp topla',
              body: '∂z/∂s için z → x → s ve z → y → s dallarını; ∂z/∂t için z → x → t ve z → y → t dallarını topla.',
              latex: R`z_s=f_x x_s+f_y y_s,\qquad z_t=f_x x_t+f_y y_t`
            },
            {
              title: 'Sayısal nokta verilmişse ara koordinatları önce hesapla',
              body: '(s₀, t₀) noktasını x(s,t) ve y(s,t) içine koyarak (x₀, y₀) noktasını bul; fₓ ve fᵧ’yi mutlaka (x₀, y₀)’da değerlendir.'
            },
            {
              title: 'İstenirse doğrudan yerine koyma ile sağlama yap',
              body: 'Basit polinomlarda z(s,t) ifadesini açıkça yazıp doğrudan türev almak, zincir kuralı sonucunu doğrulamanın en hızlı yoludur.',
              latex: R`z=x^2-y^2=s^2\cos(2t)\ \Longrightarrow\ z_s=2s\cos(2t),\quad z_t=-2s^2\sin(2t)`
            }
          ],
          check: {
            question: 'z = f(x,y) ve x = u + v, y = u − v için ∂z/∂u ve ∂z/∂v nedir?',
            answer: 'x_u = 1, y_u = 1 ve x_v = 1, y_v = −1 olduğundan ∂z/∂u = fₓ + fᵧ ve ∂z/∂v = fₓ − fᵧ bulunur.',
            latex: R`\frac{\partial z}{\partial u}=f_x+f_y,\qquad \frac{\partial z}{\partial v}=f_x-f_y`
          }
        },
        deepDive: {
          why: [
            'Fizikte, istatistikte ve kısmi diferansiyel denklemlerde sık sık koordinat değiştiririz (örneğin Kartezyen (x,y) yerine kutupsal (r,θ) veya u = x+y, v = x−y). Bu durumda elimizdeki fonksiyonun kısmi türevlerini yeni koordinatlara aktarmanın yolu iki parametreli zincir kuralıdır.',
            'Tek parametreli dz/dt = fₓ x′ + fᵧ y′ kuralından temel fark, s ve t’nin iki ayrı bağımsız değişken olmasıdır; bu yüzden her türev ∂ kısmi türev simgesiyle yazılır ve s’ye göre türev alırken t sabit kalır.',
            'Özellikle kutupsal dönüşümdeki fₓ² + fᵧ² = fᵣ² + (1/r²) f_θ² özdeşliği veya dalga/Laplace denklemlerindeki değişken değişimi soruları doğrudan bu ağaç diyagramıyla çözülür.'
          ],
          when: 'z = f(x,y) ve x = g(s,t), y = h(s,t) verildiğinde ∂z/∂s, ∂z/∂t veya kutupsal türev özdeşlikleri sorulduğunda.',
          reading: [
            'xₛ = ∂x/∂s: t sabitken x’in s’ye göre kısmi türevi.',
            'fₓ, fᵧ: dış fonksiyonun (x,y) ara değişkenlerine göre kısmi türevleri.',
            'Çoklu kanal toplamı: s değişkeni kaç ara değişkene etki ediyorsa o kadar çarpım terimi toplanır.',
            'İkinci türev tuzağı: ∂(fₓ)/∂s = fₓₓ xₛ + fₓᵧ yₛ (fₓ sabit değildir!).'
          ],
          worked: {
            question: 'z = x² − y², x = s cos t ve y = s sin t için ∂z/∂s, ∂z/∂t ve (∂z/∂s)² + (1/s²)(∂z/∂t)² ifadesini bul.',
            steps: [
              p('Dış ve iç kısmi türevleri ayrı satırda listele.', R`f_x=2x,\quad f_y=-2y;\qquad x_s=\cos t,\quad y_s=\sin t;\qquad x_t=-s\sin t,\quad y_t=s\cos t`),
              p('s’ye göre zincir kuralını kur ve x, y yerine (s, t) ifadelerini yaz.', R`\frac{\partial z}{\partial s}=2x\cos t-2y\sin t=2s(\cos^2 t-\sin^2 t)=2s\cos(2t)`),
              p('t’ye göre zincir kuralını kur ve çift açı özdeşliğiyle sadeleştir.', R`\frac{\partial z}{\partial t}=2x(-s\sin t)-2y(s\cos t)=-4s^2\sin t\cos t=-2s^2\sin(2t)`),
              p('Kareler toplamı kontrolünü yap: (2s cos 2t)² + (1/s²)(−2s² sin 2t)² = 4s² = 4(x²+y²) = fₓ² + fᵧ².', R`z_s^2+\frac{1}{s^2}z_t^2=4s^2(\cos^2 2t+\sin^2 2t)=4s^2=f_x^2+f_y^2`)
            ]
          },
          mistake: 'fₓ(x,y) ifadesini ikinci mertebe türevde sabit sanıp ∂(fₓ)/∂s = 0 yazmak veya (s₀,t₀) değerlerini doğrudan fₓ(s₀,t₀) diye yerine koymak.'
        }
      }
    );
    partials.examples.push(
      {
        title: 'Orijinde tanımdan kısmi türev ve süreksizlik',
        question: 'f(x,y) = xy/(x²+y²) ((x,y)≠(0,0)), f(0,0) = 0 için fₓ(0,0) ve fᵧ(0,0) değerlerini bul; sürekliliği ve diferansiyellenebilirliği yorumla.',
        steps: [
          'Tanım gereği fₓ(0,0) = lim[h→0] (f(h,0)−f(0,0))/h. h ≠ 0 için f(h,0) = 0/h² = 0 olduğundan fₓ(0,0) = 0.',
          'Simetriyle fᵧ(0,0) = lim[k→0] (f(0,k)−f(0,0))/k = 0 bulunur.',
          'Süreklilik kontrolü: y = x yolunda x ≠ 0 için f(x,x) = x²/(2x²) = 1/2 → 1/2 ≠ f(0,0) = 0.',
          'Fonksiyon orijinde sürekli olmadığından diferansiyellenebilir de değildir.'
        ],
        formulaLatex: R`f_x(0,0)=\lim_{h\to0}\frac{0-0}{h}=0,\quad f_y(0,0)=0,\qquad \lim_{x\to0}f(x,x)=\frac12\ne 0`,
        answer: 'fₓ(0,0) = 0, fᵧ(0,0) = 0; ancak orijinde süreksiz ve diferansiyellenemez.'
      },
      {
        title: 'Ağaç diyagramıyla iki parametreli zincir',
        question: 'z = eˣ sin y, x = s t², y = s² t için s = 0, t = 1 noktasında ∂z/∂s ve ∂z/∂t değerlerini bul.',
        steps: [
          'Önce (s,t) = (0,1) için ara koordinatları bul: x = 0·1² = 0 ve y = 0²·1 = 0.',
          'Dış türevler: fₓ = eˣ sin y, fᵧ = eˣ cos y ⇒ (0,0) noktasında fₓ = 0 ve fᵧ = 1.',
          'İç türevler: xₛ = t² = 1, yₛ = 2st = 0; xₜ = 2st = 0, yₜ = s² = 0.',
          'Zincir kuralıyla ∂z/∂s = 0·1 + 1·0 = 0 ve ∂z/∂t = 0·0 + 1·0 = 0 hesaplanır.'
        ],
        formulaLatex: R`\left.\frac{\partial z}{\partial s}\right|_{(0,1)}=f_x(0,0)x_s+f_y(0,0)y_s=0\cdot1+1\cdot0=0,\qquad \left.\frac{\partial z}{\partial t}\right|_{(0,1)}=0`,
        answer: '∂z/∂s = 0 ve ∂z/∂t = 0'
      }
    );
    partials.questions.push(
      {
        id: 'partials-ext-1',
        question: 'Parçalı bir f(x,y) fonksiyonu için fₓ(0,0) ve fᵧ(0,0) sonlu olarak mevcutsa hangisi kesinlikle doğrudur?',
        options: [
          'Fonksiyon (0,0)’da süreklidir.',
          'Fonksiyon (0,0)’da diferansiyellenebilirdir.',
          'Sadece eksen yönlerindeki limit türevleri mevcuttur; süreklilik garanti değildir.',
          'fₓᵧ(0,0) = fᵧₓ(0,0) olur.'
        ],
        correctIndex: 2,
        explanation: 'Kısmi türevler yalnızca x ve y eksenleri boyunca alınan limitlerdir. Parçalı fonksiyonlarda fₓ ve fᵧ var olduğu hâlde y = x yolu boyunca süreksizlik bulunabilir.'
      },
      {
        id: 'partials-ext-2',
        question: 'w = f(x,y) ve x = u² − v², y = 2uv için ∂w/∂u ifadesi hangisidir?',
        options: ['2u fₓ + 2v fᵧ', '2u fₓ − 2v fᵧ', '−2v fₓ + 2u fᵧ', 'fₓ + fᵧ'],
        correctIndex: 0,
        explanation: 'x_u = 2u ve y_u = 2v. Zincir kuralıyla ∂w/∂u = fₓ x_u + fᵧ y_u = 2u fₓ + 2v fᵧ.'
      }
    );
    partials.checklist.push('Parçalı fonksiyonun ayrım noktasında fₓ ve fᵧ’yi limit tanımıyla hesaplıyorum.', 'İki parametreli zincir kuralında ağaç diyagramını kurup tüm yolları topluyorum.');
    if (mindMap?.partials) {
      mindMap.partials.groups[0].sections.push(idx1);
      mindMap.partials.groups[2].sections.push(idx1 + 1);
    }
  }

  // 5. EXTREMA — Hafta 7 eksik alt konu
  const extrema = mod('extrema');
  if (extrema) {
    const idx1 = extrema.sections.length;
    extrema.sections.push({
      title: 'Üç değişkende Lagrange çarpanı ve mesafe optimizasyonu',
      body: 'Üç değişkenli f(x,y,z) fonksiyonunun g(x,y,z) = c seviye yüzeyi üzerindeki ekstremum noktalarında (düzenli ∇g ≠ 0 noktasında) iki yüzey birbirine teğet olduğundan gradyan vektörleri paraleldir: ∇f(x,y,z) = λ∇g(x,y,z). Bu paralellik koşulu g(x,y,z) = c kısıtıyla birleşince dört bilinmeyenli (x, y, z, λ) bir sistem oluşur. Bir noktaya en yakın veya en uzak noktayı ararken karekök içeren mesafe D yerine mesafenin karesi D² = (x−x₀)² + (y−y₀)² + (z−z₀)² fonksiyonunu optimize etmek türevleri sadeleştirir ve ekstremum noktalarını korur.',
      formula: '∇f(x,y,z) = λ∇g(x,y,z) ve g(x,y,z) = c  ·  D² en küçük ⇔ D en küçük (D ≥ 0)',
      formulaLatex: [
        R`f_x=\lambda g_x,\qquad f_y=\lambda g_y,\qquad f_z=\lambda g_z,\qquad g(x,y,z)=c`,
        R`D^2(x,y,z)=(x-x_0)^2+(y-y_0)^2+(z-z_0)^2,\qquad \arg\min D=\arg\min D^2`,
        R`\text{İki kısıt }g=c_1,\ h=c_2:\qquad \nabla f=\lambda\nabla g+\mu\nabla h`
      ],
      tip: 'D² için minimum değeri bulduktan sonra sorunun “nokta” mı yoksa “uzaklık” mı istediğini kontrol et: uzaklık isteniyorsa en sonda √(D²) karekökünü al.',
      guide: {
        goal: 'Üç değişkenli kısıtlı optimizasyonu 4 denklemli Lagrange sistemiyle çöz ve mesafe sorularında D² tekniğini kullan.',
        steps: [
          {
            title: 'Hedef f ile kısıt yüzeyi g = c’yi net biçimde ayır',
            body: 'Mesafe sorularında kareköksüz D² = (x−x₀)²+(y−y₀)²+(z−z₀)² hedefini, hacim/yüzey sorularında V = xyz gibi ifadeyi f seç.',
            latex: R`f(x,y,z)=(x-x_0)^2+(y-y_0)^2+(z-z_0)^2,\qquad g(x,y,z)=c`
          },
          {
            title: 'Dört denklemli Lagrange sistemini kur',
            body: '∇f = λ∇g eşitliğinden üç skaler denklem ve dördüncü olarak g(x,y,z) = c kısıtını alt alta yaz.',
            latex: R`2(x-x_0)=\lambda g_x,\quad 2(y-y_0)=\lambda g_y,\quad 2(z-z_0)=\lambda g_z,\quad g(x,y,z)=c`
          },
          {
            title: 'Sıfıra bölmeden λ’yı ele ve x, y, z bağıntısını bul',
            body: 'Bir değişkene bölmeden önce onun sıfır olma durumunu ayrıca incele; aksi hâlde geçerli aday noktalarını kaybedersin.',
            latex: R`x=\frac\lambda2,\quad y=\lambda,\quad z=\lambda\ \Longrightarrow\ \frac\lambda2+2\lambda+2\lambda=9\ \Longrightarrow\ \lambda=2`
          },
          {
            title: 'Adayları f içinde karşılaştır ve gerekirse karekök al',
            body: 'Kısıt küre/elipsoid gibi kapalı-sınırlı ise en büyük ve en küçük değer doğrudan karşılaştırmayla kesinleşir; düzlem gibi açık kısıtta geometrik minimumu yorumla.'
          }
        ],
        check: {
          question: 'x + 2y + 2z = 9 düzlemi üzerinde orijine en yakın nokta ve en kısa uzaklık nedir?',
          answer: 'f = x²+y²+z² için λ = 2 ve nokta (1,2,2) bulunur. D² = 1²+2²+2² = 9 olduğundan en kısa uzaklık √9 = 3’tür.',
          latex: R`(x,y,z)=(1,2,2),\qquad D_{\min}=\sqrt{1^2+2^2+2^2}=3`
        }
      },
      deepDive: {
        why: [
          'u ≥ 0 için u ↦ u² kesin artan bir fonksiyon olduğundan, D(x,y,z) hangi noktada minimum veya maksimum alıyorsa karesi D² de birebir aynı noktada ekstremum alır. Karekökü baştan kaldırmak, kesirli kısmi türevlerle uğraşmayı tamamen ortadan kaldırır.',
          'Geometrik olarak üç boyutta g(x,y,z) = c bir yüzeydir. Bu yüzey üzerinde hareket ederken f(x,y,z) = k seviye yüzeyinin g = c yüzeyine dıştan veya içten teğet olduğu noktada iki yüzeyin normal vektörleri (∇f ve ∇g) aynı doğru üzerindedir; ∇f = λ∇g denklemi bu teğetlik şartıdır.',
          'Ayrıca iki yüzeyin kesişim eğrisi (g = c₁ ve h = c₂) boyunca ekstremum aranırsa, ∇f vektörü iki normalin gerdiği düzlemde yer alır: ∇f = λ∇g + μ∇h.'
        ],
        when: '“Bir düzleme/yüzeye en yakın nokta”, “en büyük hacimli prizma (xyz)” veya 3 değişkenli kısıtlı optimizasyon sorularında.',
        reading: [
          '∇f = λ∇g: üç bileşenli paralellik koşulu (fₓ = λgₓ, fᵧ = λgᵧ, f_z = λg_z).',
          '∇g ≠ 0: düzenlilik şartı; ∇g = 0 olan tekil kısıt noktaları ayrıca kontrol edilir.',
          'D² hedefi: nokta–yüzey mesafesinde türevi doğrusallaştıran kare-uzaklık dönüşümü.',
          'Simetri / çarpım hilesi: V = xyz sorularında denklemleri sırayla x, y, z ile çarparak xyz = λx gₓ biçimine getirmek çok hızlıdır.'
        ],
        worked: {
          question: 'x + 2y + 2z = 9 düzlemi üzerinde orijine en yakın noktayı ve en kısa uzaklığı Lagrange yöntemiyle bul.',
          steps: [
            p('Karekökü kaldırmak için f(x,y,z) = x²+y²+z² ve g(x,y,z) = x+2y+2z = 9 seç. Her noktada ∇g = (1,2,2) ≠ 0.'),
            p('∇f = λ∇g eşitliğinden üç skaler denklemi yaz ve x, y, z’yi λ cinsinden ifade et.', R`2x=\lambda,\quad 2y=2\lambda,\quad 2z=2\lambda\ \Longrightarrow\ x=\frac\lambda2,\ y=\lambda,\ z=\lambda`),
            p('Bulduğun ifadeleri kısıt düzlemine yerleştir ve λ değerini çöz.', R`\frac\lambda2+2\lambda+2\lambda=9\ \Longrightarrow\ \frac{9\lambda}{2}=9\ \Longrightarrow\ \lambda=2`),
            p('Nokta (1, 2, 2) çıkar. Düzlem üzerinde orijine en uzak nokta yoktur ama tek kritik nokta geometrik olarak en yakın noktadır; uzaklık için karekök al.', R`D_{\min}=\sqrt{1^2+2^2+2^2}=\sqrt9=3\quad\left(\text{kontrol: }\frac{|0-9|}{\sqrt{1+4+4}}=3\right)`)
          ]
        },
        mistake: 'D² = 9 değerini bulduktan sonra “en kısa uzaklık 9’dur” diye karekök almayı unutmak veya x = 0 ihtimalini incelemeden denklemleri x’e bölmek.'
      }
    });
    extrema.examples.push({
      title: 'Dikdörtgenler prizmasının en büyük hacmi',
      question: 'x, y, z > 0 olmak üzere x + 2y + 3z = 18 düzlemiyle birinci sekizliden kesilen en büyük hacimli xyz prizmasının boyutlarını ve hacmini bul.',
      steps: [
        'Amaç V(x,y,z) = xyz, kısıt g(x,y,z) = x + 2y + 3z = 18. x, y, z ≥ 0 kapalı üçgeninde sınırda V = 0, içeride V > 0 olduğundan maksimum mutlaka iç bölgededir.',
        '∇V = λ∇g denklemleri: yz = λ, xz = 2λ, xy = 3λ.',
        'İlk denklemi x, ikinciyi y, üçüncüyü z ile çarp: xyz = λx = 2λy = 3λz. İç bölgede xyz > 0 olduğundan λ ≠ 0 ve x = 2y = 3z elde edilir.',
        'Kısıt denkleminde 2y = x ve 3z = x koy: x + x + x = 18 ⇒ x = 6, buradan y = 3 ve z = 2. Maksimum hacim V = 6·3·2 = 36.'
      ],
      formulaLatex: R`\begin{aligned}yz=\lambda,\ xz=2\lambda,\ xy=3\lambda\ &\Longrightarrow\ x=2y=3z\\ x+x+x=18\ &\Longrightarrow\ (x,y,z)=(6,3,2),\quad V_{\max}=36\end{aligned}`,
      answer: '(x,y,z) = (6,3,2) noktasında maksimum hacim 36'
    });
    extrema.questions.push(
      {
        id: 'extrema-ext-1',
        question: 'Bir yüzeye en yakın noktayı bulurken karekök yerine mesafenin karesi D² = (x−x₀)²+(y−y₀)²+(z−z₀)² neden kullanılır?',
        options: [
          'Uzaklık negatif çıkabileceği için',
          'D ≥ 0 iken D ve D² aynı noktalarda ekstremum alır, ayrıca karekök türevi kalkar',
          'Lagrange çarpanını sıfıra eşitlemek için',
          'Sadece iki değişkende geçerli olduğu için'
        ],
        correctIndex: 1,
        explanation: 't ↦ t² fonksiyonu t ≥ 0 için kesin artandır; dolayısıyla D²’yi minimum yapan nokta D’yi de minimum yapar ve kısmi türevler çok daha kolay alınır.'
      },
      {
        id: 'extrema-ext-2',
        question: 'x,y,z > 0 ve x + y + z = 12 koşulu altında f(x,y,z) = xyz en çok kaç olur?',
        options: ['12', '36', '64', '144'],
        correctIndex: 2,
        explanation: 'yz = λ, xz = λ, xy = λ sisteminden x = y = z bulunur. 3x = 12 ise x = y = z = 4; maksimum değer 4·4·4 = 64.'
      }
    );
    extrema.checklist.push('Üç değişkenli kısıtlı optimizasyonda Lagrange sistemini kurup mesafe sorularında D² kullanıyorum.');
    if (mindMap?.extrema) mindMap.extrema.groups[2].sections.push(idx1);
  }

  // (Çok değişkenli & çok katlı hızlı başvuru kartları artık doğrudan notes.js içinde 10 kart + 6 örnek olarak tutulur.)

  // Doğrulanmış OpenStax Calculus Vol. 3 kaynakları (tekrarsız)
  const extraSources = [
    { title: 'OpenStax · Dikdörtgen bölgelerde iki katlı integraller', url: 'https://openstax.org/books/calculus-volume-3/pages/5-1-double-integrals-over-rectangular-regions', note: 'Fubini teoremi ve yinelenen integral girişi.' },
    { title: 'OpenStax · Genel bölgelerde iki katlı integraller', url: 'https://openstax.org/books/calculus-volume-3/pages/5-2-double-integrals-over-general-regions', note: 'Tip I / Tip II bölgeler ve integrasyon sırasını değiştirme.' },
    { title: 'OpenStax · Kutupsal koordinatlarda iki katlı integraller', url: 'https://openstax.org/books/calculus-volume-3/pages/5-3-double-integrals-in-polar-coordinates', note: 'dA = r dr dθ ve kutupsal bölgelerde hacim-alan hesabı.' },
    { title: 'OpenStax · Üç katlı integraller', url: 'https://openstax.org/books/calculus-volume-3/pages/5-4-triple-integrals', note: '3B izdüşüm, hacim, kütle ve ağırlık merkezi.' },
    { title: 'OpenStax · Silindirik ve küresel üç katlı integraller', url: 'https://openstax.org/books/calculus-volume-3/pages/5-5-triple-integrals-in-cylindrical-and-spherical-coordinates', note: 'Silindirik ve küresel hacim elemanları ile sınır kurma.' },
    { title: 'OpenStax · Çok katlı integrallerde değişken dönüşümü', url: 'https://openstax.org/books/calculus-volume-3/pages/5-7-change-of-variables-in-multiple-integrals', note: '2B ve 3B Jakobiyen determinantı ve dönüşüm teoremi.' },
    { title: 'OpenStax · Eğrisel integraller', url: 'https://openstax.org/books/calculus-volume-3/pages/6-2-line-integrals', note: 'Skaler yay uzunluğu ve vektör alanının eğrisel integrali.' },
    { title: 'OpenStax · Konservatif vektör alanları', url: 'https://openstax.org/books/calculus-volume-3/pages/6-3-conservative-vector-fields', note: 'Eğrisel integrallerin temel teoremi ve potansiyel fonksiyon.' },
    { title: 'OpenStax · Green teoremi', url: 'https://openstax.org/books/calculus-volume-3/pages/6-4-greens-theorem', note: 'Kapalı düzlemsel eğrilerde dolaşım ve alan hesabı.' }
  ];
  for (const src of extraSources) {
    if (!content.sources.some(s => s.url === src.url)) content.sources.push(src);
  }
})();
