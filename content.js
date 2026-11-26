window.MAT3_CONTENT = {
  scopeNote: "Bu çalışma alanı MAT2001'in başlangıç konularına göre hazırlanmıştır. 1. vizenin kesin kapsamı doğrulanmamıştır; hocanın ilanı esastır. Gradyan modülünü kapsamınıza dâhilse çalışın.",
  sources: [
    {title: "YTÜ · MAT2001 ders bilgi formu", url: "https://www.bologna.yildiz.edu.tr/index.php?aid=85&id=9049&pid=0&r=course%2Fview", note: "Resmî ders içeriği ve kaynak listesi. Birinci vizenin kesin sınırı değildir."},
    {title: "Seda Kızılbudak Çalışkan · Ders notları", url: "https://avesis.yildiz.edu.tr/skizilb/dokumanlar", note: "MAT2001 not kayıtları ve kutupsal koordinatlar arşivi. PDF içerikleri tek tek doğrulanamadı; ek okuma bağlantısıdır."},
    {title: "OpenStax · Kutupsal alan ve eğri uzunluğu", url: "https://openstax.org/books/calculus-volume-2/pages/7-4-area-and-arc-length-in-polar-coordinates", note: "Alan ve uzunluk formülleri için kavramsal kaynak."},
    {title: "OpenStax · Uzayda doğru ve düzlem", url: "https://openstax.org/books/calculus-volume-3/pages/2-5-equations-of-lines-and-planes-in-space", note: "Doğrultu ve normal vektör kavramları."},
    {title: "OpenStax · Çok değişkenli fonksiyonlar", url: "https://openstax.org/books/calculus-volume-3/pages/4-1-functions-of-several-variables", note: "Tanım kümesi ve seviye eğrileri."},
    {title: "OpenStax · Limit ve süreklilik", url: "https://openstax.org/books/calculus-volume-3/pages/4-2-limits-and-continuity", note: "Yol testi, limitin varlığı ve süreklilik."},
    {title: "OpenStax · Kısmi türev", url: "https://openstax.org/books/calculus-volume-3/pages/4-3-partial-derivatives", note: "Kısmi ve yüksek mertebeden türevler."},
    {title: "OpenStax · Zincir kuralı", url: "https://openstax.org/books/calculus-volume-3/pages/4-5-the-chain-rule", note: "Bileşik fonksiyonlar ve kapalı türev."},
    {title: "OpenStax · Gradyan ve yönlü türev", url: "https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient", note: "Birim yön, en hızlı artış ve gradyan."},
    {title: "OpenStax · Teğet düzlem", url: "https://openstax.org/books/calculus-volume-3/pages/4-4-tangent-planes-and-linear-approximations", note: "Lineer yaklaşım ve toplam diferansiyel."}
  ],
  modules: [
    {
      id: "polar", title: "Kutupsal koordinatlar", shortTitle: "Kutupsal", description: "Noktayı açıyla tarif et; eğrinin alanını ve uzunluğunu bul.", duration: "2 saat", icon: "orbit",
      sections: [
        {title: "Noktadan koordinata", body: "Bir noktayı orijine uzaklığı ve pozitif x ekseniyle yaptığı açıyla anlatırız. Açılar radyandır. r negatifse aynı açıdaki ışının ters yönüne gideriz. Aynı noktanın birden fazla kutupsal gösterimi vardır.", formula: "x = r cos θ  ·  y = r sin θ  ·  r² = x² + y²", tip: "θ bulurken yalnızca arctan(y/x) kullanma; noktanın bulunduğu bölgeyi kontrol et."},
        {title: "Grafiği önce anla", body: "r sabitse merkez orijindir. r = a cos θ biçiminde r ile çarparak x² + y² = ax elde edebilirsin. Grafiği çizmek için önce sıfırları ve simetriyi incele, sonra birkaç özel açı seç.", formula: "r = a cos θ  ⇒  (x − a/2)² + y² = (a/2)²"},
        {title: "Alanı kur", body: "Alanı ince daire dilimlerini toplayarak hesaplarız. İntegral aralığı istenen bölgeyi bir kez taramalı. İki eğri arasında aynı ışın üzerindeki dış ve iç yarıçapları belirle; sıra değişiyorsa aralığı böl.", formula: "A = ½ ∫[α,β] r² dθ  ·  A(iki eğri) = ½ ∫[α,β] (R² − r²) dθ", tip: "Kesişim açıları başlangıçtır; seçtiğin açılarda hangi eğrinin dışta olduğunu ayrıca kontrol et."},
        {title: "Eğri uzunluğu", body: "Alan formülünün yerine yarıçap ile yarıçapın değişimini birlikte kullanan uzunluk formülü gelir. Türevi θ'ya göre al ve karekökü sadeleştirirken mutlak değeri unutma.", formula: "L = ∫[α,β] √(r² + (dr/dθ)²) dθ", tip: "r = sabit için sonuç yarıçap × açı olmalı; hızlı bir kontrol olarak kullan."}
      ],
      examples: [
        {title: "Bir çemberin alanı", question: "r = 6 cos θ eğrisinin sınırladığı tüm alanı bul.", steps: ["r² = 6r cos θ yaz: x² + y² = 6x. Eğri, merkezi (3,0), yarıçapı 3 olan çemberdir.", "−π/2 ≤ θ ≤ π/2 aralığında r ≥ 0; çember bir kez taranır.", "A = ½ ∫[−π/2,π/2] 36 cos²θ dθ = 18 · (π/2).", "Geometrik kontrol: π · 3² de aynı sonucu verir."], answer: "A = 9π birim²"},
        {title: "Yarım çember yayı", question: "r = 4 için 0 ≤ θ ≤ π aralığındaki eğri uzunluğunu bul.", steps: ["Yarıçap sabittir: dr/dθ = 0.", "L = ∫[0,π] √(4² + 0²) dθ = ∫[0,π] 4 dθ.", "Bu aralık çemberin yarısını tarar; tam çevre 8π'nin yarısı beklenir."], answer: "L = 4π birim"}
      ],
      questions: [
        {id: "polar-1", question: "(r, θ) = (2, 2π/3) noktasının Kartezyen koordinatları nedir?", options: ["(1, √3)", "(−1, √3)", "(−√3, 1)", "(−1, −√3)"], correctIndex: 1, explanation: "cos(2π/3) = −1/2 ve sin(2π/3) = √3/2. İkisini de r = 2 ile çarpınca (−1, √3) bulunur."},
        {id: "polar-2", question: "r = 3 çemberinde 0 ≤ θ ≤ π/3 diliminin alanı kaçtır?", options: ["3π", "9π", "3π/2", "π/2"], correctIndex: 2, explanation: "A = ½ ∫[0,π/3] 9 dθ = 9π/6 = 3π/2. Alan için 1/2 katsayısını unutma."},
        {id: "polar-3", question: "r = 2 sin θ eğrisi hangi çemberdir?", options: ["Merkez (0,1), yarıçap 1", "Merkez (1,0), yarıçap 1", "Merkez (0,2), yarıçap 2", "Merkez (0,0), yarıçap 2"], correctIndex: 0, explanation: "r² = 2r sin θ ile x² + y² = 2y elde edilir. Tam kareye tamamla: x² + (y−1)² = 1."},
        {id: "polar-4", question: "r = 5 eğrisinin 0 ≤ θ ≤ 2π/5 aralığındaki uzunluğu kaçtır?", options: ["5π", "π", "10π", "2π"], correctIndex: 3, explanation: "dr/dθ = 0 olduğundan integrand 5'tir. L = 5 · (2π/5) = 2π. Açı radyan olmalıdır."}
      ],
      checklist: ["Kutupsal ve Kartezyen koordinatlar arasında geçiş yapabiliyorum.", "İntegral sınırlarını bölgeyi bir kez tarayacak şekilde seçiyorum.", "Alan ile eğri uzunluğu formüllerini ayırt ediyorum."]
    },
    {
      id: "vectors", title: "Vektörler ve uzay geometrisi", shortTitle: "Vektörler", description: "Doğrultu, normal, doğru ve düzlem arasındaki ilişkiyi kur.", duration: "2 saat", icon: "axis",
      sections: [
        {title: "İşlemin anlamını seç", body: "İç çarpım bir sayıdır; açı ve dikliği test eder. Vektörel çarpım ise iki vektöre dik bir vektör verir. Sıfır olmayan iki vektörün iç çarpımı sıfırsa diktirler. Birim vektörün uzunluğu 1'dir.", formula: "u · v = u₁v₁ + u₂v₂ + u₃v₃  ·  û = u / ‖u‖", tip: "Vektörel çarpımda sıralama önemlidir: v × u = −(u × v)."},
        {title: "Doğru: bir nokta ve bir doğrultu", body: "Doğru üzerinde bildiğin bir noktaya, doğrultu vektörünün katlarını ekle. İki nokta verildiyse ikinci noktadan birinciyi çıkararak doğrultuyu bul. Bir bileşeni sıfır olan doğrultuda ilgili koordinat sabit kalır.", formula: "(x,y,z) = (x₀,y₀,z₀) + t(a,b,c)", tip: "Doğrultu bileşeni sıfırsa simetrik denklemde sıfıra bölme; parametrik biçimi kullan."},
        {title: "Düzlem: bir nokta ve bir normal", body: "Normal vektör düzleme diktir. Düzlemdeki bir noktadan başka bir noktaya giden vektörün normalle iç çarpımı sıfır olur. Düzlemde iki bağımsız doğrultu verilirse normali vektörel çarpımla bulabilirsin.", formula: "a(x−x₀) + b(y−y₀) + c(z−z₀) = 0"},
        {title: "Vektör değerli fonksiyonlar", body: "r(t) uzaydaki bir hareketi anlatır. Limit, türev ve integral her bileşene ayrı uygulanır. r′(t) hız vektörü, ‖r′(t)‖ sürattir. Birim teğet ancak r′(t) sıfır değilse tanımlanır.", formula: "r′(t) = (x′(t), y′(t), z′(t))  ·  T(t) = r′(t)/‖r′(t)‖"}
      ],
      examples: [
        {title: "İki noktadan doğru", question: "A = (1,−2,0) ve B = (3,1,−1) noktalarından geçen doğruyu yaz.", steps: ["Doğrultu vektörünü hesapla: B−A = (2,3,−1).", "A noktasını başlangıç seç: (x,y,z) = (1,−2,0) + t(2,3,−1).", "Parametrik denklemler: x = 1+2t, y = −2+3t, z = −t.", "Kontrol: t = 0 için A, t = 1 için B elde edilir."], answer: "(x,y,z) = (1,−2,0) + t(2,3,−1), t ∈ ℝ"},
        {title: "Normalden düzleme", question: "P = (2,−1,3) noktasından geçen ve n = (1,2,−2) normaline sahip düzlemi bul.", steps: ["Nokta-normal formunu yaz: (x−2) + 2(y+1) − 2(z−3) = 0.", "Parantezleri aç: x−2+2y+2−2z+6 = 0.", "Sabitleri topla: x+2y−2z+6 = 0.", "P'yi yerine koy: 2−2−6+6 = 0. Nokta düzlem üzerindedir."], answer: "x + 2y − 2z + 6 = 0"}
      ],
      questions: [
        {id: "vectors-1", question: "u = (2,−1,3), v = (1,4,0) için u · v kaçtır?", options: ["6", "2", "−2", "−6"], correctIndex: 2, explanation: "İç çarpım bileşen çarpımlarının toplamıdır: 2·1 + (−1)·4 + 3·0 = −2."},
        {id: "vectors-2", question: "2x − y + 3z = 7 düzleminin bir normal vektörü hangisidir?", options: ["(2,−1,3)", "(2,1,3)", "(7,7,7)", "(1,2,0)"], correctIndex: 0, explanation: "Düzlem denkleminin x, y, z katsayıları normal vektörün bileşenleridir. Sıfır olmayan katları da normaldir."},
        {id: "vectors-3", question: "r(t) = (t², 3t, 1) için t = 1 anındaki sürat kaçtır?", options: ["5", "√10", "13", "√13"], correctIndex: 3, explanation: "r′(t) = (2t,3,0). t = 1 için hız (2,3,0), sürat ise bu vektörün normu √(4+9) = √13'tür."},
        {id: "vectors-4", question: "(x,y,z) = (1,0,2) + t(0,−1,3) doğrusu boyunca hangi koordinat sabittir?", options: ["y = 0", "x = 1", "z = 2", "Hiçbiri"], correctIndex: 1, explanation: "x = 1+0t = 1. Doğrultunun x bileşeninin sıfır olması x'in değişmediğini söyler; y ve z t'ye bağlıdır."}
      ],
      checklist: ["Doğrultu vektörü ile normal vektörü karıştırmıyorum.", "Bir nokta ve vektörle doğru/düzlem denklemi kuruyorum.", "Hız vektörü ve sürat arasındaki farkı açıklıyorum."]
    },
    {
      id: "limits", title: "Çok değişkenli limit", shortTitle: "Limit", description: "Tanım kümesini çiz; yol testiyle limitin davranışını incele.", duration: "2 saat", icon: "limit",
      sections: [
        {title: "Önce fonksiyonun tanımlı olduğu yer", body: "Karekök içi negatif olamaz; logaritmanın içi pozitif olmalı; payda sıfır olamaz. Aynı soruda birden fazla koşul varsa kesişimlerini al. Sınırın dâhil olup olmadığını eşitsizlik belirler.", formula: "√g ⇒ g ≥ 0  ·  ln g ⇒ g > 0  ·  1/g ⇒ g ≠ 0", tip: "1/√g için iki koşul birlikte g > 0 verir; g = 0 dâhil değildir."},
        {title: "Her yoldan aynı sonuç", body: "(x,y) bir noktaya farklı doğrular ve eğriler üzerinden yaklaşabilir. Limit varsa tanım kümesindeki bütün yaklaşımlar aynı sonuca ulaşmalıdır. İki yol farklı sonuç verirse limit yoktur. Birkaç yolun aynı sonuç vermesi ise varlığı kanıtlamaz.", formula: "lim[(x,y)→(a,b)] f(x,y) = L"},
        {title: "Varlığı nasıl gösterirsin?", body: "Sürekli fonksiyonlarda doğrudan yerine koy. Belirsizlik varsa sadeleştirme veya mutlak değerle üstten sınırlama dene. Orijin çevresinde ρ = √(x²+y²) kullanışlıdır; üst sınır yalnızca ρ'ya bağlı olup sıfıra gidiyorsa sıkıştırma uygulanabilir.", formula: "0 ≤ |f(x,y)| ≤ Cρ  ve  ρ → 0  ⇒  f(x,y) → 0", tip: "Kutupsal biçimde her sabit θ için sonuç bulmak tek başına yetmez; θ'dan bağımsız bir sınır ara."},
        {title: "Sürekliliğin üç şartı", body: "Noktada fonksiyon tanımlı olmalı, limit bulunmalı ve bu limit fonksiyonun değerine eşit olmalı. Parçalı tanımlı sorularda önce limit hesabını yap; sonra noktaya atanan sayıyla karşılaştır.", formula: "f(a,b) tanımlı  +  limit var  +  limit = f(a,b)"}
      ],
      examples: [
        {title: "İki yol, iki sonuç", question: "f(x,y) = xy/(x²+y²) için orijindeki limiti incele.", steps: ["y = 0 yolunda x ≠ 0 için f(x,0) = 0. Yol limiti 0'dır.", "y = x yolunda x ≠ 0 için f(x,x) = x²/(2x²) = 1/2.", "Her iki yol da orijine yaklaşır ve payda orijin dışında sıfır değildir.", "Yol limitleri farklı olduğundan iki değişkenli limit yoktur."], answer: "Limit yoktur."},
        {title: "Sıkıştırmayla varlık kanıtı", question: "f(x,y) = x²y/(x²+y²) için orijindeki limiti bul.", steps: ["Orijin dışında x²/(x²+y²) ≤ 1.", "Bu yüzden |x²y/(x²+y²)| ≤ |y|.", "(x,y) → (0,0) iken |y| → 0. Sıkıştırma teoremiyle limit 0 olur.", "f(0,0) = 0 tanımlanırsa fonksiyon orijinde sürekli hâle gelir."], answer: "Limit = 0"}
      ],
      questions: [
        {id: "limits-1", question: "ln(9−x²−y²) fonksiyonunun tanım kümesi hangisidir?", options: ["x²+y² ≤ 9", "x²+y² ≥ 9", "x²+y² > 9", "x²+y² < 9"], correctIndex: 3, explanation: "Logaritmanın içi kesinlikle pozitif olmalı: 9−x²−y² > 0. Yarıçapı 3 olan açık disk bulunur; çember dâhil değildir."},
        {id: "limits-2", question: "(x,y) → (1,−1) iken 2x² + xy − y limitinin değeri nedir?", options: ["0", "2", "3", "4"], correctIndex: 1, explanation: "Polinom her yerde süreklidir; doğrudan yerine koyabiliriz. 2·1² + 1·(−1) − (−1) = 2."},
        {id: "limits-3", question: "İki değişkenli limit için hangi ifade doğrudur?", options: ["İki yol farklı sonuç verirse limit yoktur.", "Eksenlerde sonuç aynıysa limit vardır.", "Fonksiyon orijinde tanımlıysa limit vardır.", "Her doğruyu denemek her zaman yeterlidir."], correctIndex: 0, explanation: "İki farklı yol limiti, limitin yokluğu için yeterlidir. Aynı sonuç veren yollar ise eğrisel yaklaşımları dışlamaz; varlık için genel bir gerekçe gerekir."},
        {id: "limits-4", question: "f = x²y/(x²+y²) orijin dışında tanımlı. Orijinde süreklilik için f(0,0) ne seçilmeli?", options: ["1", "1/2", "0", "Hiçbir değer işe yaramaz"], correctIndex: 2, explanation: "|f| ≤ |y| olduğundan limit 0'dır. Süreklilik için noktadaki değer de 0 olmalıdır."}
      ],
      checklist: ["Tanım kümesinin sınırlarını doğru gösteriyorum.", "Limitin yokluğu ile varlığı için gereken kanıtları ayırıyorum.", "Parçalı fonksiyonda limit ile nokta değerini karşılaştırıyorum."]
    },
    {
      id: "partials", title: "Kısmi türev ve zincir kuralı", shortTitle: "Kısmi türev", description: "Hangi değişkenin sabit kaldığını belirle; bağımlılıkları takip et.", duration: "2 saat", icon: "derivative",
      sections: [
        {title: "Bir değişken hareket eder", body: "fₓ alırken y sabit bir sayı gibi davranır; fᵧ alırken x sabittir. Tek değişkenli türev kurallarını aynen kullan. Kısmi türev, yüzeyin bir koordinat doğrultusundaki anlık değişimini ölçer.", formula: "fₓ(a,b) = lim[h→0] (f(a+h,b) − f(a,b))/h", tip: "Türevi önce sembolik hesapla, sonra noktayı yerine koy; değişkeni baştan sayıya çevirmek türev bilgisini yok edebilir."},
        {title: "İkinci ve karma türev", body: "fₓₓ, fₓ'in yeniden x'e göre türevidir. Burada fₓᵧ gösterimi, önce x'e sonra y'ye göre türev anlamındadır. Karma türevlerin noktanın bir komşuluğunda sürekli olması, eşit olmaları için yeterli bir koşuldur.", formula: "fₓᵧ = ∂/∂y (fₓ)  ·  fᵧₓ = ∂/∂x (fᵧ)"},
        {title: "Zincir kuralı: yolları topla", body: "z = f(x,y), x = x(t), y = y(t) olduğunda t, z'yi iki kanal üzerinden etkiler. Her kanaldaki türevleri çarp ve kanalları topla. f'nin ilgili noktada türevlenebilir olması bu kuralın temel varsayımıdır.", formula: "dz/dt = fₓ dx/dt + fᵧ dy/dt", tip: "Son ifadeyi t cinsinden isteniyorsa x(t) ve y(t)'yi de yerine koy."},
        {title: "Kapalı fonksiyonda türev", body: "F(x,y,z) = 0 içinde z, x ve y'nin fonksiyonuysa x'e göre türev alırken y sabit kalır fakat z değişir. F_z sıfır değilse zₓ bulunabilir; aynı yaklaşım zᵧ için geçerlidir.", formula: "zₓ = −Fₓ/F_z  ·  zᵧ = −Fᵧ/F_z  (F_z ≠ 0)"}
      ],
      examples: [
        {title: "Karma türevi adım adım", question: "f(x,y) = x³y² + 2xy için fₓ, fᵧ ve fₓᵧ değerlerini bul.", steps: ["x'e göre türevde y sabit: fₓ = 3x²y² + 2y.", "y'ye göre türevde x sabit: fᵧ = 2x³y + 2x.", "fₓ'in y'ye göre türevini al: fₓᵧ = 6x²y + 2.", "Kontrol için fᵧ'nin x'e göre türevini al; yine 6x²y + 2 elde edilir."], answer: "fₓ = 3x²y²+2y; fᵧ = 2x³y+2x; fₓᵧ = 6x²y+2"},
        {title: "İki kanal üzerinden değişim", question: "z = x²y, x = t+1, y = t² için t = 1 anında dz/dt kaçtır?", steps: ["fₓ = 2xy ve fᵧ = x². Ayrıca x′ = 1, y′ = 2t.", "Zincir kuralı: dz/dt = 2xy·1 + x²·2t.", "t = 1 için x = 2, y = 1. Sonuç 2·2·1 + 2²·2 = 12.", "Kontrol: z(t) = (t+1)²t² açılıp türevi alınırsa t = 1 için yine 12 bulunur."], answer: "dz/dt | t=1 = 12"}
      ],
      questions: [
        {id: "partials-1", question: "f(x,y) = x²y + sin y için fₓ nedir?", options: ["x² + cos y", "2x + cos y", "2xy", "2xy + cos y"], correctIndex: 2, explanation: "x'e göre türevde y sabittir. x²y'nin türevi 2xy, sin y'nin türevi ise 0'dır."},
        {id: "partials-2", question: "f(x,y) = x²y³ için fₓᵧ hangisidir?", options: ["6xy²", "2xy³", "3x²y²", "6x²y"], correctIndex: 0, explanation: "Önce x'e göre türev: fₓ = 2xy³. Sonra y'ye göre türev: fₓᵧ = 6xy²."},
        {id: "partials-3", question: "z = x+y², x = t², y = 3t için t = 1'de dz/dt kaçtır?", options: ["8", "10", "18", "20"], correctIndex: 3, explanation: "dz/dt = 1·2t + 2y·3 = 2t+18t = 20t. t = 1 için 20 bulunur. Doğrudan z = 10t² de aynı sonucu verir."},
        {id: "partials-4", question: "x²+y²+z² = 14 üzerinde (1,2,3) noktasında, y sabitken zₓ kaçtır?", options: ["1/3", "−1/3", "−2/3", "−3"], correctIndex: 1, explanation: "2x + 2z·zₓ = 0, dolayısıyla zₓ = −x/z. Noktada −1/3 bulunur; z = 3 sıfır olmadığı için formül kullanılabilir."}
      ],
      checklist: ["Kısmi türevde sabit kalan değişkeni belirliyorum.", "Zincir kuralında bütün bağımlılık yollarını topluyorum.", "Kapalı türevde F_z ≠ 0 koşulunu kontrol ediyorum."]
    },
    {
      id: "gradient", title: "Gradyan ve teğet düzlem", shortTitle: "Gradyan", description: "Kapsama dâhilse: en hızlı artış yönü, yönlü türev ve lineer yaklaşım.", duration: "+45 dakika", icon: "gradient",
      sections: [
        {title: "Kapsamını kontrol et", body: "Bu modül resmî ders içeriğinde yer alır; ancak 1. vizeye dâhil olduğu doğrulanmamıştır. Hocanın açıkladığı son konuya göre çalış. Kısmi türev ve vektör işlemlerini tamamladıktan sonra ilerle.", tip: "Kapsam dışındaysa bu süreyi limit ve zincir kuralındaki yanlışlarına ayır."},
        {title: "Gradyan bir vektördür", body: "Kısmi türevleri bir araya getiren gradyan, türevlenebilir bir fonksiyonda ve sıfır olmadığı noktada en hızlı artış yönünü gösterir. En büyük yönlü türev normuna eşittir. Seviye eğrisinin düzgün noktalarında gradyan eğriye diktir.", formula: "∇f = (fₓ,fᵧ)  ·  maksimum yönlü türev = ‖∇f‖"},
        {title: "Yönlü türev için birim yön", body: "Verilen vektör yalnızca yönü anlatıyorsa önce uzunluğuna böl. Türevlenebilirlik varsayımıyla, gradyanın bu birim vektörle iç çarpımı o yönde birim mesafedeki anlık değişimdir.", formula: "u = v/‖v‖  ·  Dᵤf = ∇f · u", tip: "(3,4) yönünü doğrudan kullanmak sonucu 5 kat büyütür; birim yön (3/5,4/5)'tir."},
        {title: "Yüzeye yerel bir düzlem", body: "z = f(x,y) türevlenebilirse teğet düzlem yakın noktalardaki değere lineer bir yaklaşım verir. Düzlemi kurarken yalnız türevler değil, yüzey üzerindeki başlangıç yüksekliği de gereklidir.", formula: "z = f(a,b) + fₓ(a,b)(x−a) + fᵧ(a,b)(y−b)"},
        {title: "Diferansiyel ve normal", body: "Küçük dx ve dy değişimleri için toplam diferansiyel, fonksiyon değişimini yaklaşıklar. F(x,y,z) = c seviye yüzeyinde ∇F sıfır değilse normal yönünü verir; normal doğru bu vektörü doğrultu olarak kullanır.", formula: "df = fₓ dx + fᵧ dy  ·  normal doğru: r(t) = P + t∇F(P)"}
      ],
      examples: [
        {title: "Birim yönü unutma", question: "f(x,y) = x²+2y² için P = (1,−1) noktasında v = (3,4) yönündeki türevi bul.", steps: ["∇f = (2x,4y), dolayısıyla ∇f(P) = (2,−4).", "‖v‖ = 5; birim yön u = (3/5,4/5).", "Dᵤf(P) = (2,−4) · (3/5,4/5) = 6/5−16/5.", "Negatif sonuç, seçilen yönde başlangıçta fonksiyonun azaldığını gösterir."], answer: "Dᵤf(1,−1) = −2"},
        {title: "Teğet düzlemle yaklaşım", question: "f(x,y) = x²+xy için (1,2) noktasındaki teğet düzlemi ve f(1.02,1.99) yaklaşımını bul.", steps: ["Başlangıç yüksekliği f(1,2) = 3. fₓ = 2x+y ve fᵧ = x.", "Noktada fₓ = 4 ve fᵧ = 1; düzlem z = 3+4(x−1)+(y−2).", "dx = 0.02, dy = −0.01. Yaklaşık değişim df = 4·0.02−0.01 = 0.07.", "Yaklaşık değer 3.07'dir. Gerçek değer 3.0702; küçük fark, yaklaşımın tam eşitlik olmadığını gösterir."], answer: "z = 4x+y−3; f(1.02,1.99) ≈ 3.07"}
      ],
      questions: [
        {id: "gradient-1", question: "f = x²+y² için (2,−1) noktasındaki gradyan nedir?", options: ["(2,−1)", "(4,−2)", "(4,2)", "√20"], correctIndex: 1, explanation: "∇f = (2x,2y). Noktada (4,−2) bulunur. √20 ise gradyanın normudur; vektörün kendisi değildir."},
        {id: "gradient-2", question: "f = 3x+4y fonksiyonunun birim yönler arasındaki en büyük yönlü türevi kaçtır?", options: ["7", "25", "1", "5"], correctIndex: 3, explanation: "∇f = (3,4). En büyük yönlü türev ‖∇f‖ = √(9+16) = 5'tir ve (3/5,4/5) yönünde elde edilir."},
        {id: "gradient-3", question: "z = x²+y² yüzeyinin (1,1,2) noktasındaki teğet düzlemi hangisidir?", options: ["z = 2x+2y−2", "z = x+y", "z = 2x+2y+2", "z = x+y−2"], correctIndex: 0, explanation: "f(1,1) = 2 ve fₓ = fᵧ = 2. z = 2+2(x−1)+2(y−1) = 2x+2y−2. Verilen nokta düzlemi sağlamalıdır."},
        {id: "gradient-4", question: "∇f(P) = (2,−1) ise v = (0,−2) yönündeki yönlü türev kaçtır?", options: ["2", "−1", "1", "−2"], correctIndex: 2, explanation: "v'nin normu 2 olduğu için u = (0,−1). İç çarpım (2,−1)·(0,−1) = 1. Birimleştirmeden hesaplamak 2 sonucunu verirdi."}
      ],
      checklist: ["Bu modülün vize kapsamıma girip girmediğini kontrol ettim.", "Yön vektörünü iç çarpımdan önce birimleştiriyorum.", "Teğet düzlemde başlangıç yüksekliğini doğru kullanıyorum."]
    }
  ],
  plan: [
    {day: 1, title: "Bu hafta · Kutupsal koordinatlar", moduleIds: ["polar"], tasks: ["30 dk: dönüşüm ve grafik anlatımını çalış.", "60 dk: çözümlü örnekleri kapatıp yeniden çöz; 4 alıştırmayı tamamla.", "30 dk: yanlışlarını düzelt ve dersten 2 ek soru seç."]},
    {day: 2, title: "Bu hafta · Vektörler ve uzay", moduleIds: ["vectors"], tasks: ["35 dk: iç çarpım, doğru ve düzlem kurallarını tekrar et.", "65 dk: iki örnek ve dört alıştırmayı bağımsız çöz.", "20 dk: normal ve doğrultu farkını kendi cümlenle yaz."]},
    {day: 3, title: "Gelecek hafta · Limit ve süreklilik", moduleIds: ["limits"], tasks: ["30 dk: tanım kümelerini çiz.", "60 dk: yol testi ve sıkıştırma örneklerini çöz; alıştırmaları tamamla.", "30 dk: varlık kanıtı ile yokluk kanıtını karşılaştır."]},
    {day: 4, title: "Gelecek hafta · Kısmi türev", moduleIds: ["partials", "gradient"], tasks: ["30 dk: kısmi türev ve zincir kuralını çalış.", "70 dk: örnekleri ve alıştırmaları çöz.", "20 dk: önceki yanlışlarından iki soru tekrarla.", "Kapsama dâhilse +45 dk: gradyan ve teğet düzlem modülünü çalış."]},
    {day: 5, title: "Sınavdan 2–3 gün önce · Deneme", moduleIds: ["polar", "vectors", "limits", "partials"], tasks: ["60 dk: karma denemeyi notsuz çöz. Bu deneme süreli çalışma önerisidir; resmî sınav formatı değildir.", "40 dk: yanlışlarını çözüm açıklamasıyla karşılaştır; sonra yeniden çöz.", "20 dk: tek sayfalık formül ve yöntem özeti çıkar.", "Aradaki günlerde 10 dakikan varsa yalnızca bir eski yanlışını yeniden çöz."]}
  ]
};
