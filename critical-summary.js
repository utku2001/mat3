(() => {
  'use strict';
  // MAT3 Kritik Özet. Maddeler Gemini 4 Neon (High) ile taslak olarak yazıldı; matematik ve biçim Claude tarafından denetlendi.
  // Örnek sorular ders-kasasi/Örnek Sınav Soruları notlarından uyarlandı; kaynak bağlantıları oradaki bağlantılarla aynıdır.
  window.MAT3_CRITICAL = [
  {
    "id": "polar",
    "takeaway": "Önce bölgenin tek tarama aralığını ve r'nin işaretini belirle; sonra alan, yay uzunluğu ve teğet formüllerini r = f(θ) üzerinden kur. Kesişimleri yalnız cebirsel çözme, grafiği çizip kutup geçişlerini ayrıca kontrol et.",
    "points": [
      {
        "title": "Açıyı bölgeyle belirle, negatif r'yi çevir",
        "body": "Kartezyenden kutupsala geçerken r = √(x² + y²) alıp θ'yı yalnız arctan(y/x) ile bırakma; noktanın bulunduğu bölgeye göre π ekleyip eklemeyeceğini kontrol et. Negatif r verilirse θ ışınının tam tersine |r| kadar git; çünkü (−r, θ) ile (r, θ + π) aynı noktayı verir. Kutup (0, θ) her açıda aynı nokta olduğundan kesişim ararken r = 0 durumunu ayrıca incele.",
        "formula": "\\begin{gathered} x = r\\cos\\theta,\\quad y = r\\sin\\theta,\\quad r^2 = x^2 + y^2 \\\\ (r,\\theta) = (r,\\theta + 2k\\pi) = (-r,\\theta + (2k+1)\\pi),\\quad k \\in \\mathbb{Z} \\end{gathered}",
        "section": 0,
        "examCritical": false
      },
      {
        "title": "Çember ve doğruları Kartezyene çevir",
        "body": "r = a orijin merkezli çember, θ = θ₀ ise r ∈ ℝ iken kutuptan geçen doğru ve r ≥ 0 iken ışındır. r = a cos θ veya r = a sin θ gördüğünde denklemi r ile çarpıp kareye tamamlayarak merkezi ve yarıçapı hemen çıkar; böylece x² + y² = r² dönüşümü çemberi açığa çıkarır. Denklemi r ile çarparken veya bölerken r = 0'ın (orijinin) eklenip eklenmediğini ayrıca kontrol et.",
        "formula": "\\begin{gathered} r = a\\cos\\theta \\;\\Rightarrow\\; \\left(x - \\frac{a}{2}\\right)^2 + y^2 = \\left(\\frac{a}{2}\\right)^2 \\\\ r = a\\sin\\theta \\;\\Rightarrow\\; x^2 + \\left(y - \\frac{a}{2}\\right)^2 = \\left(\\frac{a}{2}\\right)^2 \\end{gathered}",
        "section": 1,
        "examCritical": false
      },
      {
        "title": "Sıfırları ve tek tarama aralığını bul",
        "body": "Grafik çizerken önce periyodu belirle, ardından r = 0 açıları ile r'nin işaret değiştirdiği aralıkları tabloya yaz. Noktaları θ artış sırasıyla birleştir ve r < 0 olan parçaları karşı ışına aktar; çünkü kutupsal eğri (r(θ) cos θ, r(θ) sin θ) parametrik yolunu izler. İntegrale geçmeden eğrinin seçtiğin aralıkta kaç kez tarandığını doğrula.",
        "formula": "x(\\theta) = r(\\theta)\\cos\\theta,\\qquad y(\\theta) = r(\\theta)\\sin\\theta",
        "section": 2,
        "examCritical": false
      },
      {
        "title": "Simetriyi üç dönüşümle hızlıca test et",
        "body": "Çizimi ve integrali yarıya indirmek için θ yerine −θ, π − θ ve θ + π yazarak sırasıyla x ekseni, y ekseni ve orijin simetrisini test et. Bu testler yeterli koşul verir; çünkü noktaların kutupsal temsili tek değildir ve bir testin sağlanmaması simetrinin olmadığını göstermez. Negatif sonuç alırsan r yerine −r koyarak (−r, π − θ) veya (−r, −θ) ile gizli simetriyi ayrıca kontrol et.",
        "formula": "\\begin{gathered} f(-\\theta) = f(\\theta) \\;\\Rightarrow\\; x\\text{-ekseni},\\qquad f(\\pi - \\theta) = f(\\theta) \\;\\Rightarrow\\; y\\text{-ekseni} \\\\ f(\\theta + \\pi) = f(\\theta) \\;\\Rightarrow\\; \\text{orijin simetrisi} \\end{gathered}",
        "section": 3,
        "examCritical": false
      },
      {
        "title": "Kardiyoid yönünü işaret ve fonksiyondan oku",
        "body": "r = a(1 ± cos θ) ve r = a(1 ± sin θ) (a > 0) biçimindeki kardiyoidde dört ana açıda (0, π/2, π, 3π/2) r değerini hesaplayıp şekli kur. Kosinüs x eksenine, sinüs y eksenine göre simetri verir; aradaki + veya − işareti geniş kısmın hangi yöne açılacağını belirler. Sivri uç her zaman r = 0 olan kutuptadır ve tepe uzaklığı 2a'dır.",
        "formula": "r = a(1 \\pm \\cos\\theta)\\ \\text{(}x\\text{-simetrik)},\\qquad r = a(1 \\pm \\sin\\theta)\\ \\text{(}y\\text{-simetrik)},\\quad a > 0",
        "section": 4,
        "examCritical": false
      },
      {
        "title": "Gül yaprak sayısını ve periyodu ayır",
        "body": "r = a cos(nθ) veya r = a sin(nθ) (n ∈ ℤ⁺) eğrisinde n tekse n yaprak, n çiftse 2n yaprak oluşur; her yaprağın uç uzaklığı |a|'dır. n tek olduğunda eğri [0, π] aralığında bir kez tamamlanır, [0, 2π]'de ikinci kez üstünden geçer; çünkü r(θ + π) = −r(θ) aynı noktaları yeniden üretir. Bir yaprağın sınır açıları için r = 0'ın ardışık iki kökünü al ve integralde yaprak sayısıyla çarp.",
        "formula": "r = a\\cos(n\\theta)\\ \\text{veya}\\ a\\sin(n\\theta):\\quad \\begin{cases} n\\text{ tek} \\Rightarrow n\\text{ yaprak, } [0,\\pi] \\\\ n\\text{ çift} \\Rightarrow 2n\\text{ yaprak, } [0,2\\pi] \\end{cases}",
        "section": 5,
        "examCritical": false
      },
      {
        "title": "Limason tipini |a|/|b| oranıyla ayır",
        "body": "r = a + b cos θ (veya sin θ) eğrisinde |a| < |b| ise r bazı açılarda negatif olur ve karşı ışına katlanarak iç döngü oluşturur; |a| = |b| kardiyoid, |a| > |b| ise döngüsüz limason verir. İç döngünün alanını veya yay uzunluğunu kurarken önce r = 0 denklemini çözüp r ≤ 0 kalan [θ₁, θ₂] aralığını ayır. Dış döngü ile iç döngü arasındaki alanı bulurken dış döngünün çevrelediği alandan iç döngü alanını çıkar; ½ ∫ r² dθ integralini [0, 2π] üzerinde almak iç döngüyü de bir kez daha saydığından o sonuç ikisinin toplamıdır.",
        "formula": "r = a + b\\cos\\theta:\\quad |a| < |b| \\;\\Rightarrow\\; \\text{iç döngü},\\qquad r(\\theta) = 0 \\;\\Rightarrow\\; \\cos\\theta = -\\frac{a}{b}",
        "section": 6,
        "examCritical": false
      },
      {
        "title": "Teğet eğimini parametrik türevle kur",
        "body": "Teğet eğimini dr/dθ ile karıştırma; x(θ) = r cos θ ve y(θ) = r sin θ yazıp zincir kuralıyla (dy/dθ)/(dx/dθ) oranını hesapla. Yatay teğet için dy/dθ = 0 ve dx/dθ ≠ 0, düşey teğet için dx/dθ = 0 ve dy/dθ ≠ 0 koşulunu ara. İki türev aynı anda sıfırsa (örneğin kardiyoidin sivri ucunda) doğrudan kesri kullanma; θ → θ₀ iken (dy/dθ)/(dx/dθ) limitini ayrıca incele.",
        "formula": "\\frac{dy}{dx} = \\frac{dy/d\\theta}{dx/d\\theta} = \\frac{r'\\sin\\theta + r\\cos\\theta}{r'\\cos\\theta - r\\sin\\theta},\\qquad \\frac{dx}{d\\theta} \\ne 0",
        "section": 7,
        "examCritical": true
      },
      {
        "title": "Karelerin farkını tek taramada integre et",
        "body": "Kutupsal alan dairesel dilimlerin (½ r² dθ) toplamından geldiği için tek eğride ½ ∫ r² dθ, iki eğri arasında ise aynı ışında dış R ve iç r belirleyip ½ ∫ (R² − r²) dθ yaz. Kesişimleri çözerken yalnız r₁(θ) = r₂(θ) ile yetinme; grafiği çizip kutupta (r = 0) veya negatif r ile çakışan noktaları kontrol et. Sınır eğrilerinin dış–iç sırası değişiyorsa aralığı kesişim açısından böl ve bölgeyi tam bir kez taradığını doğrula.",
        "formula": "A = \\frac{1}{2}\\int_{\\alpha}^{\\beta} r(\\theta)^2\\,d\\theta,\\qquad A_{\\text{iki eğri}} = \\frac{1}{2}\\int_{\\alpha}^{\\beta} \\bigl(R(\\theta)^2 - r(\\theta)^2\\bigr)\\,d\\theta",
        "section": 8,
        "examCritical": true
      },
      {
        "title": "Yay uzunluğunda karekökü mutlak değerle çıkar",
        "body": "Yay uzunluğu ds = √((dx)² + (dy)²) ifadesinin kutupsal açılımından geldiği için integralin içine yalnız r² değil, √(r² + (dr/dθ)²) yaz. Kök içini tam kareye çevirirken (örneğin 1 − cos θ = 2 sin²(θ/2)) karekökü mutlak değerle çıkar ve işaret değişen yerde aralığı böl; aksi hâlde negatif parçalar uzunluğu eksik, hatta sıfır çıkarır. Hızlı kontrol olarak r = a sabitinde sonucun |a|(β − α) çıktığını doğrula.",
        "formula": "L = \\int_{\\alpha}^{\\beta} \\sqrt{r^2 + \\left(\\frac{dr}{d\\theta}\\right)^2}\\,d\\theta",
        "section": 9,
        "examCritical": true
      },
      {
        "title": "Eşitsizlikte sınırı ve karşı dilimi çiz",
        "body": "0 ≤ r₁ ≤ r ≤ r₂ ve α ≤ θ ≤ β sistemi iki yay ile iki ışın arasındaki halka dilimini verir; eşitlik varsa (≤, ≥) sınırı dolu, yoksa (<, >) kesik çizgiyle çiz. Eşitsizlik r < 0 değerlerine izin veriyorsa (−r, θ) = (r, θ + π) gereği [α + π, β + π] karşı dilimini de bölgeye ekle. Alan hesaplarken r < 0 parçasının karşı dilimdeki pozitif alanını r ≥ 0 parçasının alanına ekle; iki alanı asla birbirinden çıkarma.",
        "formula": "\\begin{gathered} D_+ = \\{(r,\\theta): 0 \\le r_1 \\le r \\le r_2,\\ \\alpha \\le \\theta \\le \\beta\\} \\\\ r < 0 \\text{ izinliyse: } (r,\\theta) = (|r|,\\theta+\\pi) \\;\\Rightarrow\\; \\alpha+\\pi \\le \\theta' \\le \\beta+\\pi \\end{gathered}",
        "section": 10,
        "examCritical": false
      }
    ],
    "trap": "İki eğri arasındaki alanda ½ ∫ (R − r)² dθ yazmak en sık yapılan hatadır; doğrusu dilimlerin alan farkı olan ½ ∫ (R² − r²) dθ'dir. Ayrıca teğet eğimini doğrudan dr/dθ sanma ve n tek olan gül eğrilerinde [0, 2π] alıp aynı yaprakları iki kez sayma.",
    "studentNote": {
      "answer": "Kesişim için 4 cos(2θ) = 2 çözüldüğünde cos(2θ) = 1/2 ve x ekseni üzerindeki tek yaprakta (−π/4 ≤ θ ≤ π/4) θ = ±π/6 bulunur. Bu aralıkta 4 cos(2θ) ≥ 2 olduğundan dış yarıçap R = 4 cos(2θ), iç yarıçap r = 2'dir. Simetriden yararlanarak A = ½ ∫[−π/6, π/6] (16 cos²(2θ) − 4) dθ = ∫[0, π/6] (8 + 8 cos(4θ) − 4) dθ yazılır. İntegral [4θ + 2 sin(4θ)] (0'dan π/6'ya) = 2π/3 + 2·(√3/2) = 2π/3 + √3 sonucunu verir.",
      "body": "İki kutupsal eğri arasındaki bölgede önce kesişim açılarını bul ve bu açıların istenen tek yaprağın [−π/4, π/4] aralığında kaldığını doğrula. Aynı ışın üzerinde hangi eğrinin dışta (R), hangisinin içte (r) kaldığını kontrol edip ½ ∫ (R² − r²) dθ kur; çift simetriyle integrali [0, π/6] aralığında iki kat olarak hesapla.",
      "context": "Yabancı üniversite · Örnek/pratik sınav · İngilizce kaynaktan çevrildi",
      "formula": "A = \\frac{1}{2}\\int_{-\\pi/6}^{\\pi/6}\\bigl(16\\cos^2(2\\theta)-4\\bigr)\\,d\\theta = \\int_{0}^{\\pi/6}\\bigl(4 + 8\\cos(4\\theta)\\bigr)\\,d\\theta = \\frac{2\\pi}{3} + \\sqrt{3}",
      "prompt": "r = 4 cos(2θ) eğrisinin bir yaprağının içinde ve r = 2 çemberinin dışında kalan bölgenin alanını bulun.",
      "source": "Lehigh University · Math 22, Kutupsal koordinatlar pratik sınavı soru 6",
      "title": "Tek yaprağı sınırla, dış–iç yarıçapı ayır",
      "url": "https://www.lehigh.edu/~mas906/pex/lu22pex1003-04polar.pdf#page=5"
    }
  },
  {
    "id": "vectors",
    "takeaway": "Doğruyu bir nokta ve doğrultu vektörüyle, düzlemi bir nokta ve normal vektörüyle kur; iki vektöre birden dik yön gerektiğinde vektörel çarpım al. Uzay eğrilerinde türev ve integrali bileşen bileşen uygula, teğet doğru kurarken hız vektörünü t₀ anında sabitle.",
    "points": [
      {
        "title": "Çarpım türünü istenen sonuca göre seç",
        "body": "Açı veya diklik sorulduğunda iç çarpım, iki vektöre birden dik yeni bir yön gerektiğinde vektörel çarpım al. Sıfır olmayan u ve v vektörleri için u · v = 0 koşulu, cos θ = 0 verdiğinden dikliği kesinler. Birim vektör kurarken ‖u‖ ≠ 0 koşulunu kontrol edip her bileşeni ‖u‖'ye böl; vektörel çarpımda v × u = −(u × v) olduğundan sırayı bozma.",
        "formula": "\\begin{gathered}\\mathbf{u}\\cdot\\mathbf{v}=u_1v_1+u_2v_2+u_3v_3=0\\iff \\mathbf{u}\\perp\\mathbf{v}\\quad(\\mathbf{u},\\mathbf{v}\\neq\\mathbf{0})\\\\\\hat{\\mathbf{u}}=\\frac{\\mathbf{u}}{\\lVert\\mathbf{u}\\rVert},\\qquad \\mathbf{v}\\times\\mathbf{u}=-(\\mathbf{u}\\times\\mathbf{v})\\end{gathered}",
        "section": 0,
        "examCritical": false
      },
      {
        "title": "Doğruyu nokta ve doğrultuyla parametrik yaz",
        "body": "Doğru denklemini P₀(x₀, y₀, z₀) noktasından başlayıp doğrultu vektörü v = (a, b, c)'nin t katlarını ekleyerek kur; iki nokta verildiyse doğrultuyu P₁ − P₀ farkıyla çıkar. Doğru üzerindeki her konum bu yer değiştirmelerin toplamı olduğundan parametrik biçim tüm durumlarda çalışır. Doğrultunun bir bileşeni sıfırsa simetrik denklemde sıfıra bölme; o koordinatı sabit yazıp parametrik biçimde kal.",
        "formula": "\\begin{gathered}(x,y,z)=(x_0,y_0,z_0)+t(a,b,c),\\qquad \\mathbf{v}=\\overrightarrow{P_0P_1}\\\\a=0\\ \\Rightarrow\\ x=x_0\\text{ (simetrik biçimde sıfıra bölme)}\\end{gathered}",
        "section": 1,
        "examCritical": false
      },
      {
        "title": "Düzlem normalini katsayılardan veya çarpımdan oku",
        "body": "Düzlem denklemini kurarken düzlem üzerindeki bir P₀ noktası ile düzleme dik n = (a, b, c) normalini bul ve n · (P − P₀) = 0 eşitliğini yaz. Düzlemdeki her yer değiştirme normale dik olduğundan bu iç çarpım sıfır kalır; doğrusal olmayan üç nokta veya iki bağımsız doğrultu verilirse normali bunların vektörel çarpımıyla elde et. Hazır bir ax + by + cz = d denkleminden normal okurken yalnız x, y, z katsayılarını al, sabit terim d'yi normal bileşeni sanma.",
        "formula": "\\begin{gathered}a(x-x_0)+b(y-y_0)+c(z-z_0)=0\\\\\\mathbf{n}=(a,b,c)=\\mathbf{u}\\times\\mathbf{v}\\quad(\\mathbf{u},\\mathbf{v}\\text{ düzlemde bağımsız})\\end{gathered}",
        "section": 2,
        "examCritical": true
      },
      {
        "title": "Türevi bileşenlere uygula, hızı süratten ayır",
        "body": "r(t) = (x(t), y(t), z(t)) için limit ve türevi her bileşene ayrı uygula; çünkü uzaydaki hareket üç koordinat ekseninde bağımsız ilerler. r′(t) yönlü hız vektörünü, ‖r′(t)‖ ise skaler sürati verir; ikisini birbiri yerine yazma. Birim teğet T(t) = r′(t)/‖r′(t)‖ kurulmadan önce r′(t) ≠ 0 olduğunu doğrula, hız sıfırsa bu formülden teğet okuma.",
        "formula": "\\mathbf{r}'(t)=(x'(t),y'(t),z'(t)),\\qquad \\mathbf{T}(t)=\\frac{\\mathbf{r}'(t)}{\\lVert\\mathbf{r}'(t)\\rVert}\\quad(\\mathbf{r}'(t)\\neq\\mathbf{0})",
        "section": 3,
        "examCritical": false
      },
      {
        "title": "İntegrali bileşenlere böl, sabit vektör ekle",
        "body": "Vektör fonksiyonunun integralini her bileşenin integralini ayrı ayrı alarak hesapla; belirli integralde aynı [a, b] sınırlarını üç bileşene birden uygula. Belirsiz integralde tek bir skaler C değil, C = (C₁, C₂, C₃) sabit vektörü ekle; çünkü her koordinatın kendi entegrasyon sabiti vardır. Başlangıç koşulu r(t₀) verildiyse her bileşeni ayrı eşitleyerek C₁, C₂, C₃ değerlerini bul ve sonucu türev alarak kontrol et.",
        "formula": "\\begin{gathered}\\int \\mathbf{r}(t)\\,dt=\\left(\\int x(t)\\,dt,\\int y(t)\\,dt,\\int z(t)\\,dt\\right)+\\mathbf{C},\\quad \\mathbf{C}=(C_1,C_2,C_3)\\\\\\int_a^b \\mathbf{r}(t)\\,dt=\\left(\\int_a^b x(t)\\,dt,\\int_a^b y(t)\\,dt,\\int_a^b z(t)\\,dt\\right)\\end{gathered}",
        "section": 4,
        "examCritical": false
      },
      {
        "title": "Vektörel çarpımla alan, izdüşümle uzaklık bul",
        "body": "Paralelkenar alanı için ‖u × v‖, üçgen alanı için (1/2)‖u × v‖ hesapla; kesişen iki düzlemin ortak doğrusunun doğrultusunu n₁ × n₂ ile bul. Sıfır olmayan iki vektör veya iki düzlem normali arasındaki açıda cos θ = (u · v)/(‖u‖‖v‖) kullan, dar açı istenirse paya mutlak değer al. Q(x₁, y₁, z₁) noktasının Ax + By + Cz = D düzlemine uzaklığı, P₀Q vektörünün birim normale izdüşümü olduğundan d = |Ax₁ + By₁ + Cz₁ − D|/√(A² + B² + C²) formülüyle bulunur. Düzlem Ax + By + Cz + D₀ = 0 biçiminde verildiyse pay kısmında (mutlak değerin içinde) −D yerine +D₀ yaz.",
        "formula": "\\begin{gathered}\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\lVert\\mathbf{u}\\rVert\\,\\lVert\\mathbf{v}\\rVert},\\qquad \\text{Alan}_{\\text{üçgen}}=\\frac{1}{2}\\lVert\\mathbf{u}\\times\\mathbf{v}\\rVert\\\\d(Q,\\Pi)=\\frac{|Ax_1+By_1+Cz_1-D|}{\\sqrt{A^2+B^2+C^2}}\\quad(\\Pi:\\ Ax+By+Cz=D)\\end{gathered}",
        "section": 5,
        "examCritical": true
      },
      {
        "title": "Teğet doğrultuyu sabitle, sürati integre et",
        "body": "t = t₀ anında r′(t₀) ≠ 0 ise teğet doğruyu L(s) = r(t₀) + s·r′(t₀) biçiminde yaz ve doğru parametresi olarak t yerine s seç. Doğrultu vektörü sabit olmalı; r′(t) içinde t bırakırsan doğru değil yeni bir eğri elde edersin. a ≤ t ≤ b aralığında yay uzunluğu, anlık süratin yolu biriktirmesi nedeniyle a'dan b'ye ∫ ‖r′(t)‖ dt integralidir; karekökü sadeleştirmek için tam kare ya da sin²t + cos²t = 1 özdeşliğini kontrol et.",
        "formula": "\\begin{gathered}\\mathbf{L}(s)=\\mathbf{r}(t_0)+s\\,\\mathbf{r}'(t_0)\\quad(\\mathbf{r}'(t_0)\\neq\\mathbf{0})\\\\L=\\int_a^b \\lVert\\mathbf{r}'(t)\\rVert\\,dt=\\int_a^b\\sqrt{(x'(t))^2+(y'(t))^2+(z'(t))^2}\\,dt\\end{gathered}",
        "section": 6,
        "examCritical": true
      }
    ],
    "trap": "Teğet doğru kurarken r′(t) içindeki t değişkenini bırakmak doğru yerine başka bir eğri üretir; önce t = t₀ koyup sabit sayısal vektör r′(t₀)'yi hesapla. Düzlem denkleminde normali doğru doğrultusuyla karıştırma ve Ax + By + Cz = D biçiminden nokta–düzlem uzaklığı yazarken pay kısmında +D değil −D kullan. Üçgen alanında paralelkenar alanı ‖u × v‖'yi 2'ye bölmeyi, belirsiz vektör integralinde de tek sayı yerine (C₁, C₂, C₃) sabit vektörü eklemeyi atlama.",
    "studentNote": {
      "answer": "Kenar vektörleri P₀P₁ = (−1, −1, 1) ve P₀P₂ = (0, −2, 1) olur; vektörel çarpımları n = P₀P₁ × P₀P₂ = (1, 1, 2) çıkar. (a) Üçgen alanı (1/2)‖n‖ = √6/2'dir. (b) Normal (1, 1, 2) ve P₀(2, 1, 0) ile düzlem 1(x − 2) + 1(y − 1) + 2z = 0, yani x + y + 2z = 3 bulunur (P₁ ve P₂ de denklemi sağlar). (c) Doğru (−1 + t, t, t) düzlemde yerine yazılınca (−1 + t) + t + 2t = 3'ten t = 1 ve kesişim noktası (0, 1, 1) elde edilir.",
      "body": "Üç nokta verildiğinde aynı köşeden çıkan iki kenar vektörü kurup bunların vektörel çarpımını al; bu tek vektör hem düzlemin normalini hem de büyüklüğünün yarısıyla üçgen alanını verir. Doğru ile düzlemin kesişimi için doğruyu parametrik yazıp koordinatları düzlem denklemine yerleştirerek t'yi çöz.",
      "context": "Yabancı üniversite · Pratik vize · İngilizce kaynaktan çevrildi",
      "formula": "\\begin{gathered}\\overrightarrow{P_0P_1}\\times\\overrightarrow{P_0P_2}=(1,1,2),\\qquad \\text{Alan}=\\frac{1}{2}\\lVert(1,1,2)\\rVert=\\frac{\\sqrt{6}}{2}\\\\x+y+2z=3,\\qquad (-1+t)+t+2t=3\\ \\Rightarrow\\ t=1\\end{gathered}",
      "prompt": "P₀(2, 1, 0), P₁(1, 0, 1) ve P₂(2, −1, 1) noktaları veriliyor. (a) Bu üçgenin alanını, (b) üç noktayı içeren düzlemin denklemini, (c) V = (1, 1, 1) doğrultusunda olup S(−1, 0, 0) noktasından geçen doğrunun bu düzlemle kesişim noktasını bul.",
      "source": "UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1A soru 1",
      "title": "Tek vektörel çarpımla alan, düzlem ve kesişim",
      "url": "https://people.math.harvard.edu/~auroux/53f17/prac1A.pdf#page=1"
    }
  },
  {
    "id": "limits",
    "takeaway": "Limitin yokluğu için farklı sonuç veren iki yol bul; varlığı içinse yoldan bağımsız üst sınır kur veya sadeleştir. Parçalı ve kısıtlı fonksiyonlarda önce tanım sınırlarını ve nokta değerini ayrı kontrol et.",
    "points": [
      {
        "title": "Kısıtları kesiştir, sınırları işaretle",
        "body": "Çift dereceli kök için g ≥ 0, logaritma için g > 0, payda için g ≠ 0 koşullarını ayrı yaz; birden çok kısıt varsa hepsinin kesişimini al çünkü fonksiyon yalnızca tüm koşulların birlikte sağlandığı (x,y) noktalarında değer üretir. 1/√g gibi bileşik ifadelerde payda sıfır olamayacağından eşitsizlik katı (g > 0) olur. Düzlem çiziminde dâhil sınırları düz, hariç sınırları kesikli çizgiyle göster.",
        "formula": "\\begin{gathered}\\sqrt{g}\\Rightarrow g\\ge 0,\\quad \\ln g\\Rightarrow g>0,\\quad \\frac{1}{g}\\Rightarrow g\\ne 0\\\\ \\frac{1}{\\sqrt{g}}\\Rightarrow g>0\\quad(\\text{sınır hariç})\\end{gathered}",
        "section": 0,
        "examCritical": false
      },
      {
        "title": "Görüntü sınırlarının erişildiğini doğrula",
        "body": "Tanım kümesi izin verilen (x,y) girdilerini, görüntü kümesi ise f(x,y) değerlerinin gerçekten aldığı reel sayıları verir; hedef kümedeki her sayıya ulaşılması gerekmediğinden ikisini karıştırma. Görüntü kümesi sorulduğunda ifadenin alabileceği en küçük ve en büyük değerleri bulup o uçların tanım kümesindeki bir (x,y) noktasında elde edilip edilmediğini kontrol et. Örneğin f(x,y) = x² + y² için 0 değeri (0,0)'da elde edildiğinden sol uç kapalıdır ve görüntü [0,∞) olur.",
        "formula": "f:\\mathbb{R}^2\\to\\mathbb{R},\\quad f(x,y)=x^2+y^2\\ \\Longrightarrow\\ f(\\mathbb{R}^2)=[0,\\infty)",
        "section": 1,
        "examCritical": false
      },
      {
        "title": "Yokluk için iki farklı yol seç",
        "body": "Bir (x,y) → (a,b) limitinin olmadığını göstermek için o noktadan geçen eksen, doğru (y − b = m(x − a)) veya paydadaki kuvvetleri eşitleyen eğri yolları dene; limit varsa tanım kümesindeki her yaklaşım aynı sayıya gitmek zorunda olduğundan farklı iki sonuç yokluğu kesinleştirir. Yalnızca y = mx doğrularında aynı değeri bulmak parabolik veya köklü eğrileri kapsamadığı için varlık kanıtı sayılmaz. Seçtiğin yolun (a,b) noktasından geçtiğini ve limit noktası dışında tanım kümesinde kaldığını doğrula.",
        "formula": "\\lim_{\\substack{(x,y)\\to(a,b)\\\\\\text{yol }1}}f(x,y)\\ne\\lim_{\\substack{(x,y)\\to(a,b)\\\\\\text{yol }2}}f(x,y)\\ \\Longrightarrow\\ \\text{limit yoktur}",
        "section": 2,
        "examCritical": true
      },
      {
        "title": "Sadeleştir veya tek değişkenle sıkıştır",
        "body": "Fonksiyon noktada sürekli ise doğrudan yerine koy; 0/0 belirsizliğinde önce çarpanlara ayırma ya da eşlenikle sadeleştirme dene çünkü ortak çarpan gidince süreklilik geri gelir. Sadeleşmeyen ifadelerde |f(x,y) − L| için yalnızca noktaya olan uzaklığa (orijinde ρ = √(x²+y²)) bağlı ve sıfıra giden bir üst sınır kurup sıkıştırma teoremini uygula. Üst sınırın yön açısına değil yalnızca ρ'ya bağlı olduğunu açıkça yaz.",
        "formula": "0\\le |f(x,y)-L|\\le C\\rho,\\quad \\rho=\\sqrt{x^2+y^2}\\to 0\\ \\Longrightarrow\\ \\lim_{(x,y)\\to(0,0)}f(x,y)=L",
        "section": 3,
        "examCritical": false
      },
      {
        "title": "Tanım, limit ve eşitliği ayrı denetle",
        "body": "Bir f(x,y) fonksiyonunun (a,b)'de sürekli olması için noktada tanımlı olması, limitin var olması ve bu limitin f(a,b)'ye eşit olması gerekir; üç şarttan biri bile bozulursa süreklilik düşer. Parçalı fonksiyonlarda kritik noktada önce limit hesabını (a,b) dışındaki formülle yap, ardından sonucu parçalı tanımdaki f(a,b) değeriyle karşılaştır. Limit var ama f(a,b)'den farklıysa süreksizlik giderilebilir; limit yoksa yalnızca f(a,b) değerini değiştirmek fonksiyonu sürekli yapmaz.",
        "formula": "\\lim_{(x,y)\\to(a,b)}f(x,y)=f(a,b)\\quad\\bigl(f(a,b)\\text{ tanımlı ve limit sonlu}\\bigr)",
        "section": 4,
        "examCritical": true
      },
      {
        "title": "Ters trigonometrik şeridi ve kuadriği tanı",
        "body": "arcsin g(x,y) ve arccos g(x,y) içeren tanım kümelerinde −1 ≤ g(x,y) ≤ 1 çift eşitsizliğini kur; sinüs ve kosinüs değerleri [−1, 1] aralığında kaldığından uç değerler olan −1 ve +1 tanım kümesine dâhildir (dolu sınır). Üç değişkenli F(x,y,z) = c denklemlerinde küre, silindir, eliptik paraboloid ve üst koniyi (z = √(x²+y²) için z ≥ 0) denklem yapısından hemen ayır. Birden çok kısıtlı bölgede her sınırın dolu mu kesikli mi olduğunu çizimde ayrı belirt.",
        "formula": "\\begin{gathered}\\arcsin g,\\ \\arccos g\\ \\Longrightarrow\\ -1\\le g(x,y)\\le 1\\\\ x^2+y^2+z^2=R^2,\\quad z=x^2+y^2,\\quad z=\\sqrt{x^2+y^2}\\ (z\\ge 0),\\quad x^2+y^2=R^2\\end{gathered}",
        "section": 5,
        "examCritical": false
      },
      {
        "title": "Kutupsalda θ'dan bağımsız sınır kur",
        "body": "(x,y) → (0,0) limitinde x = r cos θ, y = r sin θ dönüşümü orijine uzaklığı r → 0⁺ tek değişkenine indirger; r ≥ 0 olmak üzere |f(r cos θ, r sin θ) − L| ≤ g(r) → 0 biçiminde tüm θ ∈ [0, 2π] için geçerli, θ'dan bağımsız bir üst sınır bulursan sıkıştırma ile limit L olarak kesinleşir. r terimleri sadeleşip ifade sabit olmayan bir h(θ) fonksiyonuna dönüşüyorsa farklı ışınlarda farklı değer çıktığından limit yoktur. Yalnızca sabit θ değerleri için r → 0⁺ limitini 0 bulmak varlık kanıtı değildir; |sin θ| ≤ 1 ve |cos θ| ≤ 1 eşitsizlikleriyle θ'yı mutlaka yok et.",
        "formula": "\\begin{gathered}x=r\\cos\\theta,\\ y=r\\sin\\theta\\ (r\\ge 0):\\quad |f(r\\cos\\theta,r\\sin\\theta)-L|\\le g(r)\\to 0\\ \\Longrightarrow\\ \\lim_{(x,y)\\to(0,0)}f(x,y)=L\\\\ f(r\\cos\\theta,r\\sin\\theta)=h(\\theta)\\ \\text{(sabit değil)}\\ \\Longrightarrow\\ \\text{limit yoktur}\\end{gathered}",
        "section": 6,
        "examCritical": true
      }
    ],
    "trap": "En sık yapılan iki hata, bütün y = mx doğruları boyunca aynı limitin çıkmasını limitin varlığına kanıt saymak ve kutupsal dönüşümde sabit θ için r → 0⁺ limitini hesaplayıp θ'dan bağımsız üst sınır kurmadan durmaktır. Doğrular parabolik veya köklü eğrileri görmez; varlık için mutlaka tüm yönlerde geçerli |f(r cos θ, r sin θ) − L| ≤ g(r) → 0 sınırı kur ya da sadeleştir.",
    "studentNote": {
      "answer": "(a) m ≤ 0 iken x > 0 için y = mx ≤ 0 < √x olduğundan doğru boyunca f = 0 çıkar. m > 0 iken x > 0 için mx > √x koşulu x > 1/m² verir; dolayısıyla x ≤ 1/m² yakınında ve x = 0 düşey doğrusunda da f = 0 kalır, yani her doğru boyunca limit 0'dır. (b) Buna karşılık y = 2√x (x > 0) eğrisi üzerinde daima 2√x > √x olduğundan f(x, 2√x) = 1 → 1 çıkar. İki yol farklı limit verdiği (1 ≠ f(0,0) = 0) için f, (0,0) noktasında sürekli değildir.",
      "body": "Parçalı bir fonksiyonda sürekliliği incelerken önce fonksiyonun farklı değerler aldığı bölgeleri düzlemde çiz. Orijinden geçen her doğru tek bölgede kalsa bile, başka bir bölgenin içinden orijine giren bir eğri seçerek limitin olmadığını ve süreksizliği gösterebilirsin.",
      "context": "Yabancı üniversite · Çıkmış vize · İngilizce kaynaktan çevrildi",
      "formula": "\\lim_{x\\to 0}f(x,mx)=0\\quad\\text{ama}\\quad\\lim_{x\\to 0^+}f(x,2\\sqrt{x})=1\\ne f(0,0)=0",
      "prompt": "f(x,y), x > 0 ve y > √x iken 1, diğer tüm noktalarda 0 olsun. (a) Orijinden geçen her y = mx doğrusu boyunca (x,y) → (0,0) limitini bulun. (b) f fonksiyonu (0,0) noktasında sürekli midir?",
      "source": "Cornell University · MATH 2220, Bahar 2013 Prelim 1 soru 5",
      "title": "Doğrular yetmez, bölgeyi çizip eğri dene",
      "url": "https://pi.math.cornell.edu/~gomez/Math2220/Files/PE4.pdf#page=6"
    }
  },
  {
    "id": "partials",
    "takeaway": "Kısmi türevde diğer değişkenleri sabit tut, ayrım noktasında mutlaka limit tanımına git. Zincir ve kapalı türevde önce bağımlılık ağacını veya F(x,y,z) = 0 eşitliğini kur, sonra F_z ≠ 0 koşulunu kontrol et.",
    "points": [
      {
        "title": "Diğer değişkeni sabit tut, sembolik hesapla",
        "body": "f_x alırken y'yi sabit bir sayı gibi gör, f_y alırken x'i sabit tut; yüzeyin ilgili koordinat kesitindeki teğet eğimini verdiği için tek değişkenli türev kuralları aynen çalışır. Kural uygulanabilen bölgelerde önce türevi sembolik olarak hesapla, sonra (a,b) noktasını yerine koy. Türev alınan değişkeni baştan sayıya çevirmek fonksiyonu sabite indirger ve türevi yanlışlıkla sıfır çıkarır.",
        "formula": "f_x(a,b)=\\lim_{h\\to 0}\\frac{f(a+h,b)-f(a,b)}{h},\\qquad f_y(a,b)=\\lim_{k\\to 0}\\frac{f(a,b+k)-f(a,b)}{k}",
        "section": 0,
        "examCritical": false
      },
      {
        "title": "Karma türev eşitliğinde sürekliliği kontrol et",
        "body": "f_xy gösteriminde soldan sağa giderek önce x'e, sonra y'ye göre türev al; Leibniz yazımında ∂²f/(∂y∂x) sağdan sola okunur. Clairaut teoremi gereği f_xy = f_yx eşitliğini ancak karma türevler noktanın bir açık komşuluğunda sürekli olduğunda kullan, çünkü bu süreklilik türev sırasının değişmemesini güvenceye alır. Parçalı fonksiyonların ayrım noktasında bu eşitliği varsayma; f_xy ile f_yx'i ayrı ayrı hesapla.",
        "formula": "f_{xy}=\\frac{\\partial}{\\partial y}(f_x)=\\frac{\\partial^2 f}{\\partial y\\,\\partial x},\\qquad f_{xy},f_{yx}\\text{ açık diskte sürekli }\\Longrightarrow\\ f_{xy}=f_{yx}",
        "section": 1,
        "examCritical": false
      },
      {
        "title": "Tek parametrede tüm yolları çarpıp topla",
        "body": "z = f(x,y) fonksiyonunda x = x(t) ve y = y(t) tek bir parametreye bağlıysa, t'nin z'ye ulaştığı her yoldaki türevleri çarp ve tüm yolları topla. Bu kural f ilgili noktada diferansiyellenebilir ve ara fonksiyonlar türevlenebilir olduğunda çalışır, çünkü küçük değişimler doğrusal yaklaşım üzerinden toplanır. Sonuç yalnızca t cinsinden isteniyorsa en sonda x(t) ve y(t) ifadelerini yerine yazmayı atlama.",
        "formula": "\\frac{dz}{dt}=\\frac{\\partial f}{\\partial x}\\frac{dx}{dt}+\\frac{\\partial f}{\\partial y}\\frac{dy}{dt}",
        "section": 2,
        "examCritical": false
      },
      {
        "title": "Kapalı fonksiyonda −F_x/F_z kuralını uygula",
        "body": "z'yi açıkça çekemediğin denklemlerde tüm terimleri tek tarafa toplayıp F(x,y,z) = 0 yaz ve z_x = −F_x/F_z, z_y = −F_y/F_z formüllerini kullan. Bu formül dF = F_x dx + F_y dy + F_z dz = 0 toplam diferansiyelinde bir değişkeni sabit tutarak dz/dx çekildiği için çalışır ve bu yüzden başa eksi işareti gelir. İşlem öncesi F_z ≠ 0 koşulunu mutlaka kontrol et; aksi hâlde z o noktada x ve y'nin türevlenebilir fonksiyonu olarak tanımlanamaz.",
        "formula": "F(x,y,z)=0,\\quad F_z\\neq 0\\ \\Longrightarrow\\ \\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z},\\quad \\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}",
        "section": 3,
        "examCritical": true
      },
      {
        "title": "Ayrım noktasında mutlaka limit tanımına git",
        "body": "Parçalı fonksiyonun ayrım noktasında (genellikle orijinde) dış bölgedeki formüle bölüm kuralı uygulayıp noktayı yerine koyma; f_x(0,0) ve f_y(0,0) değerlerini doğrudan limit tanımıyla hesapla, çünkü dış formül yalnızca nokta dışında geçerlidir, f(0,0) ise ayrıca tanımlanmıştır; eksenler boyunca f(h,0) ve f(0,k) değerleri doğrudan hesaplanır. f_x ve f_y'nin var olması tek başına ne sürekliliği ne de diferansiyellenebilirliği verir; diferansiyellenebilirlik için teğet düzlem hatasının √(h²+k²)'den hızlı sıfıra gittiğini ya da C¹ yeter koşulunu (f_x, f_y'nin komşulukta sürekli olduğunu) göster. Fonksiyon o noktada süreksizse diferansiyellenebilir olamaz, kısmi türevler de o komşulukta sürekli kalamaz.",
        "formula": "\\begin{gathered} f_x(0,0)=\\lim_{h\\to 0}\\frac{f(h,0)-f(0,0)}{h},\\qquad f_y(0,0)=\\lim_{k\\to 0}\\frac{f(0,k)-f(0,0)}{k} \\\\ \\lim_{(h,k)\\to(0,0)}\\frac{f(a+h,b+k)-f(a,b)-f_x(a,b)h-f_y(a,b)k}{\\sqrt{h^2+k^2}}=0 \\\\ C^1\\ \\Longrightarrow\\ \\text{diferansiyellenebilir}\\ \\Longrightarrow\\ \\text{sürekli ve }f_x,f_y\\text{ var} \\end{gathered}",
        "section": 4,
        "examCritical": true
      },
      {
        "title": "Ağaç diyagramı kur, ikinci türevde tekrarla",
        "body": "z = f(x,y) fonksiyonunun ara değişkenleri (s,t) gibi iki parametreye bağlıysa önce bağımlılık ağacını çiz; ∂z/∂s için t'yi sabit tutup s'ye ulaşan tüm dalları çarpıp topla. Bu yöntem f diferansiyellenebilir olduğunda her ara kanalın katkısını eksiksiz topladığı için koordinat dönüşümlerinde (örneğin kutupsal) doğrudan çalışır. ∂²z/∂s² gibi ikinci mertebe türevlerde f_x ve f_y'yi sabit sanma; bunlar da (x,y) üzerinden (s,t)'ye bağlı olduğundan her birine aynı ağaç diyagramını yeniden uygula.",
        "formula": "\\begin{gathered} \\frac{\\partial z}{\\partial s}=f_x\\frac{\\partial x}{\\partial s}+f_y\\frac{\\partial y}{\\partial s},\\qquad \\frac{\\partial z}{\\partial t}=f_x\\frac{\\partial x}{\\partial t}+f_y\\frac{\\partial y}{\\partial t} \\\\ \\frac{\\partial}{\\partial s}\\bigl(f_x(x,y)\\bigr)=f_{xx}\\frac{\\partial x}{\\partial s}+f_{xy}\\frac{\\partial y}{\\partial s} \\end{gathered}",
        "section": 5,
        "examCritical": true
      }
    ],
    "trap": "Parçalı fonksiyonda orijindeki kısmi türevi dış bölgenin türev formülünde (0,0) yazarak bulmaya çalışma; ayrım noktasında daima f_x(0,0) = lim[h→0] (f(h,0)−f(0,0))/h tanımına git. İkinci mertebe zincir kuralında ∂(f_x)/∂s alırken f_x'i sabit sanıp yalnızca dış çarpanların türevini almak puan kaybettirir; f_x ve f_y de (x,y) üzerinden yeni parametrelere bağlıdır. Kapalı türevde z_x = −F_x/F_z formülündeki eksi işaretini ve F_z ≠ 0 koşulunu unutma.",
    "studentNote": {
      "answer": "(a) (0,0) dışında payda sıfır olmadığından f süreklidir; orijinde ise y = 0, x > 0 boyunca f = 1 ve x = 0 boyunca f = 0 çıktığı için limit yoktur, yani süreklilik kümesi ℝ² ∖ {(0,0)}'dır. (b) (x,y) ≠ (0,0) için bölüm kuralıyla f_x = y²/(x²+y²)^(3/2) ve f_y = −xy/(x²+y²)^(3/2) bulunur. Orijinde tanım uygulandığında f_x(0,0) = lim[h→0] (h/|h|)/h = lim[h→0] 1/|h| = ∞ olduğundan f_x(0,0) yoktur; f_y(0,0) = lim[k→0] (0−0)/k = 0'dır. (c) Hayır, f_x orijinde tanımlı bile değildir; zaten kısmi türevler her yerde sürekli olsaydı f diferansiyellenebilir ve orijinde sürekli olmak zorunda kalırdı.",
      "body": "Parçalı fonksiyonda süreklilik ve kısmi türev sorulunca dış bölgeyi standart kurallarla, ayrım noktasını ise ayrı bir adım olarak limit tanımıyla çöz. Dış bölgede bulduğun f_x, f_y formüllerine orijini asla doğrudan yazma; f(h,0) ve f(0,k) değerlerini eksenler üzerinde hesapla. Kısmi türevlerin her yerde sürekli olup olmadığını kontrol ederken önce tanım kümesine ve C¹ ⇒ sürekli ilişkisine bak.",
      "context": "Yabancı üniversite · Çıkmış vize · İngilizce kaynaktan çevrildi",
      "formula": "\\begin{gathered} f_x(x,y)=\\frac{y^2}{(x^2+y^2)^{3/2}},\\quad f_y(x,y)=-\\frac{xy}{(x^2+y^2)^{3/2}}\\quad ((x,y)\\neq(0,0)) \\\\ f_x(0,0)=\\lim_{h\\to 0}\\frac{1}{|h|}=\\infty\\ (\\text{yok}),\\qquad f_y(0,0)=\\lim_{k\\to 0}\\frac{0}{k}=0 \\end{gathered}",
      "prompt": "f(x,y) = x/√(x²+y²) ((x,y) ≠ (0,0) için) ve f(0,0) = 0 olarak tanımlanıyor. (a) f'nin sürekli olduğu noktaların kümesini bul. (b) Kısmi türevleri var oldukları her yerde hesapla. (c) Kısmi türevler ℝ²'nin her noktasında sürekli midir?",
      "source": "Cornell University · MATH 2220, Bahar 2013 Prelim 1 soru 1",
      "title": "Ayrım noktasını limit tanımıyla ayrı incele",
      "url": "https://pi.math.cornell.edu/~gomez/Math2220/Files/PE4.pdf#page=2"
    }
  },
  {
    "id": "gradient",
    "takeaway": "Yönlü türevde önce yön vektörünü birimleştir, sonra ∇f ile iç çarpım al. Teğet düzlem ve normal doğruyu kurarken kısmi türevleri noktada sayıya çevirip kullan.",
    "points": [
      {
        "title": "En hızlı artışı gradyanla bul",
        "body": "Türevlenebilir bir fonksiyonda en hızlı artış yönü sorulduğunda ∇f(a,b) = (f_x(a,b), f_y(a,b)) vektörünü hesapla; çünkü D_u f = ‖∇f‖ cos θ ifadesi θ = 0 iken en büyük değerini alır. En büyük artış hızı ‖∇f‖, en hızlı azalış yönü −∇f ve en küçük değişim hızı −‖∇f‖'dir. Yön istendiğinde vektör, hız istendiğinde skaler norm ver; ∇f(a,b) = 0 ise artış yönü tanımlı olmaz.",
        "formula": "\\begin{gathered} \\nabla f = (f_x, f_y), \\qquad \\max D_{\\mathbf{u}} f = \\lVert \\nabla f \\rVert \\\\ \\text{en hızlı azalış: } -\\nabla f, \\qquad \\min D_{\\mathbf{u}} f = -\\lVert \\nabla f \\rVert \\end{gathered}",
        "section": 0,
        "examCritical": true
      },
      {
        "title": "Yön vektörünü önce birimleştir",
        "body": "Verilen bir v vektörü doğrultusunda anlık değişim hızı sorulduğunda önce u = v/‖v‖ birim vektörünü bul, sonra D_u f = ∇f · u iç çarpımını hesapla. Türevlenebilirlik altında yönlü türev birim mesafedeki değişimi ölçtüğü için vektörü uzunluğuna bölmeden çarpmak sonucu ‖v‖ kat büyütür. Soru P'den Q'ya doğru yön diyorsa önce v = Q − P farkını al ve sonra birimleştir.",
        "formula": "\\mathbf{u} = \\frac{\\mathbf{v}}{\\lVert \\mathbf{v} \\rVert}, \\qquad D_{\\mathbf{u}} f(a,b) = \\nabla f(a,b) \\cdot \\mathbf{u}",
        "section": 1,
        "examCritical": true
      },
      {
        "title": "Teğet düzlemi noktadaki türevlerle kur",
        "body": "z = f(x,y) grafiğine (a,b,f(a,b)) noktasında teğet düzlem veya yakın bir noktada lineer yaklaşım istendiğinde L(x,y) = f(a,b) + f_x(a,b)(x−a) + f_y(a,b)(y−b) formülünü kullan. Türevlenebilir yüzey küçük komşulukta bu düzleme yapıştığı için yakın noktadaki f değeri bu lineer ifadeyle kestirilir. Kısmi türevleri (a,b) noktasında sayıya çevirmeden denklemde bırakma ve başlangıç yüksekliği f(a,b)'yi eklemeyi atlama.",
        "formula": "z = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)",
        "section": 2,
        "examCritical": true
      },
      {
        "title": "Değişimi df, normali ∇F ile kur",
        "body": "Küçük Δx, Δy değişimlerinin fonksiyona etkisini kestirmek için Δf ≈ df = f_x dx + f_y dy yaz; çünkü df teğet düzlem üzerindeki dikey değişimi verir. Yüzey F(x,y,z) = c kapalı biçimindeyse ve ∇F(P) ≠ 0 ise normal vektör ∇F(P) olur; teğet düzlemi ∇F(P)·(r−P) = 0, normal doğruyu r(t) = P + t∇F(P) ile yaz. Açık z = f(x,y) yüzeyini F(x,y,z) = f(x,y) − z = 0 olarak yazıp normalin (f_x, f_y, −1) olduğunu, son bileşendeki −1 işaretini koru.",
        "formula": "\\begin{gathered} df = f_x\\,dx + f_y\\,dy, \\qquad \\nabla F(P)\\cdot(\\mathbf{r}-P) = 0 \\\\ \\mathbf{r}(t) = P + t\\,\\nabla F(P) \\quad (\\nabla F(P)\\ne \\mathbf{0}) \\end{gathered}",
        "section": 3,
        "examCritical": false
      },
      {
        "title": "Seviye eğrisinde teğeti diklikle bul",
        "body": "f(x,y) = c seviye eğrisinin (a,b) noktasındaki teğet veya normal doğrusu sorulduğunda ∇f(a,b)'yi eğriye normal vektör olarak kullan. Eğri boyunca f sabit kaldığından zincir kuralıyla d/dt f(r(t)) = ∇f · r'(t) = 0 olur ve gradyan teğet vektör T'ye dik kalır. Teğet doğrunun denklemini f_x(a,b)(x−a) + f_y(a,b)(y−b) = 0 biçiminde yaz; gradyanın eğriye teğet değil dik olduğunu ayır ve ∇f(a,b) ≠ 0 koşulunu kontrol et.",
        "formula": "\\begin{gathered} f(x,y) = c \\ \\Rightarrow \\ \\nabla f(a,b)\\cdot\\mathbf{T} = 0 \\quad (\\nabla f(a,b)\\ne \\mathbf{0}) \\\\ \\text{teğet doğru: } f_x(a,b)(x-a) + f_y(a,b)(y-b) = 0 \\end{gathered}",
        "section": 4,
        "examCritical": false
      }
    ],
    "trap": "En sık iki hata: yönlü türevde verilen vektörü birimleştirmeden ∇f ile çarpmak ve teğet düzlemde f_x, f_y ifadelerini (a,b) noktasında sayıya çevirmeden x, y değişkenleriyle bırakmaktır. Düzlem denklemi her zaman x, y, z cinsinden lineer olmalı, yönlü türevde ise v mutlaka v/‖v‖ ile değiştirilmelidir. Ayrıca z = f(x,y) için normal vektörü (f_x, f_y, 1) değil (f_x, f_y, −1) al.",
    "studentNote": {
      "answer": "(a) f_x = 2xy² − 1 ve f_y = 2x²y olduğundan ∇f(2,1) = (3, 8) bulunur. (b) f(2,1) = 2 yüksekliğiyle teğet düzlem z = 2 + 3(x−2) + 8(y−1), yani z = 3x + 8y − 12 olur. (c) Δx = −0.1 ve Δy = 0.1 için f(1.9, 1.1) ≈ 2 + 3(−0.1) + 8(0.1) = 2.5 elde edilir. (d) v = (−1, 1) vektörünün normu √2 olduğundan birim yön u = (−1/√2, 1/√2) alınır ve D_u f(2,1) = (3, 8)·u = (−3 + 8)/√2 = 5/√2 bulunur.",
      "body": "Çok şıklı bu soru tipinde ilk adım her zaman noktadaki gradyanı sayısal olarak bulmaktır; diğer tüm şıklar bu tek vektörden türetilir. Teğet düzlemi başlangıç yüksekliğiyle kur, lineer yaklaşım için aynı düzlemde Δx ve Δy yerine koy, yönlü türevde ise iç çarpımdan önce yön vektörünü mutlaka birimleştir.",
      "context": "Yabancı üniversite · Pratik vize · İngilizce kaynaktan çevrildi",
      "formula": "\\begin{gathered} \\nabla f(2,1) = (3,8), \\qquad z = 3x + 8y - 12 \\\\ f(1.9,1.1) \\approx 2.5, \\qquad D_{\\mathbf{u}} f(2,1) = \\frac{-3+8}{\\sqrt{2}} = \\frac{5}{\\sqrt{2}} \\end{gathered}",
      "prompt": "f(x,y) = x²y² − x için (a) (2,1) noktasında ∇f'yi, (b) (2,1,2) noktasındaki teğet düzlemi, (c) lineer yaklaşımla f(1.9, 1.1) değerini ve (d) (2,1) noktasında −i + j yönündeki yönlü türevi bulun.",
      "source": "UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1B soru 6",
      "title": "Tek gradyanla düzlem, yaklaşım ve yönlü türev",
      "url": "https://people.math.harvard.edu/~auroux/53f17/prac1B.pdf#page=2"
    }
  },
  {
    "id": "extrema",
    "takeaway": "Kısıtsız uç değerlerde kritik noktaları bulup D testiyle sınıflandır; kapalı-sınırlı bölgede iç adaylarla birlikte sınır ve köşeleri karşılaştır. Kısıt varsa ∇f = λ∇g sistemini kısıt denklemiyle birlikte çöz.",
    "points": [
      {
        "title": "İç adayları sıfır gradyanla bul",
        "body": "İç bölgede yerel ekstremum ararken önce f_x = 0 ve f_y = 0 sistemini ortak çöz; türevlenebilir bir fonksiyonda yerel uç noktada teğet düzlem yatay olduğundan gradyan sıfırlanır. Çarpım biçimindeki denklemlerde değişkene bölüp kök kaybetme, her çarpanı ayrı sıfırla. Kısmi türevlerin tanımsız olduğu iç noktaları da aday listesine ekle; kritik nokta tek başına ekstremum kanıtlamaz.",
        "formula": "\\nabla f(a,b)=(0,0)\\iff f_x(a,b)=0,\\ f_y(a,b)=0",
        "section": 0,
        "examCritical": false
      },
      {
        "title": "Kritik noktayı D işaretiyle sınıflandır",
        "body": "İkinci türevler kritik noktanın bir komşuluğunda sürekli ise D = f_xx·f_yy − f_xy² diskriminantını hesapla; bu ifade yüzeyin tüm yönlerde aynı mı yoksa zıt mı büküldüğünü ölçer. D > 0 iken f_xx > 0 yerel minimum, f_xx < 0 yerel maksimum verir; D < 0 ise nokta eyer noktasıdır. D = 0 çıkarsa test karar vermez, \"ekstremum yok\" deme ve f(x, y) − f(a, b) işaretini doğrudan incele.",
        "formula": "\\begin{gathered} D=f_{xx}f_{yy}-(f_{xy})^2 \\\\ D>0,\\ f_{xx}>0\\Rightarrow\\text{yerel min};\\quad D>0,\\ f_{xx}<0\\Rightarrow\\text{yerel maks};\\quad D<0\\Rightarrow\\text{eyer} \\end{gathered}",
        "section": 1,
        "examCritical": true
      },
      {
        "title": "İç, sınır ve köşe değerlerini kıyasla",
        "body": "Kapalı ve sınırlı bir K bölgesinde sürekli f için mutlak uç değer ararken önce yalnızca K'nin içindeki kritik noktaları al; bu iki koşul mutlak ekstremumların bölgede mutlaka elde edilmesini garanti eder. Ardından sınırın her parçasını tek değişkene indirgeyip sınır adaylarını bul ve tüm köşe noktalarını listeye ekle. Bölge dışında kalan kritik noktaları ele; elindeki tüm adaylarda f değerini doğrudan karşılaştır.",
        "formula": "f\\in C(K),\\ K\\text{ kapalı ve sınırlı}\\implies \\text{adaylar}=\\text{iç kritik}\\cup\\text{sınır adayları}\\cup\\text{köşeler}",
        "section": 2,
        "examCritical": true
      },
      {
        "title": "Gradyanları eşitle, kısıtı sisteme ekle",
        "body": "g(x, y) = c eğrisi üzerinde f(x, y) için ekstremum ararken ∇f = λ∇g ve g(x, y) = c sistemini birlikte çöz; düzenli kısıt noktasında ekstremum ancak f'nin seviye eğrisi kısıta teğet olduğunda, yani gradyanlar paralelken oluşur. Sistemi çözerken λ'yı yok etmeden önce paydada sıfır olabilecek durumları ayrı incele. ∇g = (0, 0) yapan tekil kısıt noktalarını ayrıca kontrol et ve kısıt eğrisi kapalı ve sınırlı değilse (ör. hiperbol, doğru) uç değerin gerçekten var olup olmadığını ayrıca doğrula.",
        "formula": "\\begin{gathered} f_x=\\lambda g_x,\\qquad f_y=\\lambda g_y,\\qquad g(x,y)=c \\\\ \\text{Tekil adaylar: }\\nabla g(x,y)=(0,0)\\text{ ve }g(x,y)=c \\end{gathered}",
        "section": 3,
        "examCritical": true
      },
      {
        "title": "Üç değişkende kur, mesafede kareyi kullan",
        "body": "g(x, y, z) = c yüzeyinde f(x, y, z) optimize ederken ∇f = λ∇g ile dört bilinmeyenli (x, y, z, λ) sistemi kur; iki kısıt (g = c₁, h = c₂) varsa gradyan kesişim eğrisine dik olacağından ∇f = λ∇g + μ∇h yaz. Bir (x₀, y₀, z₀) noktasına en yakın veya en uzak noktayı ararken karekökten kurtulmak için uzaklık d yerine aynı uç noktaları veren d² = (x − x₀)² + (y − y₀)² + (z − z₀)² fonksiyonunu optimize et; d ≥ 0 olduğundan d ile d² aynı noktada en küçük olur. Sonunda sorunun nokta mı uzaklık mı istediğini kontrol et; uzaklık isteniyorsa en sonda karekök al.",
        "formula": "\\begin{gathered} \\nabla f=\\lambda\\nabla g,\\ g=c \\qquad (\\text{iki kısıt: }\\nabla f=\\lambda\\nabla g+\\mu\\nabla h) \\\\ d^2=(x-x_0)^2+(y-y_0)^2+(z-z_0)^2,\\quad d\\ge 0\\Rightarrow \\arg\\min d=\\arg\\min d^2 \\end{gathered}",
        "section": 4,
        "examCritical": false
      }
    ],
    "trap": "D = 0 çıktığında \"ekstremum yok\" demek, mutlak ekstremumda sınır ile köşeleri bırakıp yalnız iç kritik noktaya bakmak ve f_x = 0 sisteminde değişkene bölüp kök kaybetmek en sık puan kaybettirir. D = 0 ise f(x, y) − f(a, b) işaretini doğrudan incele; mutlak uç değerde iç, sınır ve köşeleri birlikte karşılaştır; uzaklık sorusunu d² ile çözdüysen sonuçta d = √(d²) değerini vermeyi unutma.",
    "studentNote": {
      "answer": "f_x = 2cxy = 0 ve f_y = 2y − c² + cx² = 0 sistemini kur; ikinci türevlerden f_xx = 2cy, f_xy = 2cx, f_yy = 2 ve D = 4cy − 4c²x² elde edilir. c ≠ 0 iken x = 0 dalı (0, c²/2) noktasını verir ve D = 2c³ olur: c > 0 için D > 0, f_yy = 2 > 0 olduğundan yerel minimum; c < 0 için D < 0 olduğundan eyer noktasıdır. c ≠ 0 ve y = 0 dalından x² = c çıkar; bu yalnızca c > 0 için (±√c, 0) noktalarını verir ve D = −4c³ < 0 olduğundan ikisi de eyer noktasıdır. c = 0 iken f(x, y) = y² olur ve x eksenindeki her (a, 0) noktası kritiktir; D = 0 karar vermez, fakat f(x, y) = y² ≥ 0 = f(a, 0) olduğundan tüm (a, 0) noktaları yerel (ve mutlak) minimumdur.",
      "body": "Parametreli kritik nokta sorularında bir ifadeye bölmeden önce onun sıfır olduğu durumu ayrı dal olarak aç. Her dalda çıkan adayların reel olup olmadığını (örneğin x² = c için c > 0 koşulunu) kontrol edip D testini uygula. D = 0 gelen durumlarda test sonuç vermediğinden fonksiyonun değerini kritik noktadaki değeriyle doğrudan kıyasla.",
      "context": "Türkiye · Çıkmış vize",
      "formula": "\\begin{gathered} f_x=2cxy=0,\\qquad f_y=2y-c^2+cx^2=0 \\\\ D=4cy-4c^2x^2 \\end{gathered}",
      "prompt": "c sabitinin her değeri için f(x, y) = y² − c²y + cx²y fonksiyonunun kritik noktalarını bul ve sınıflandır.",
      "source": "Bilkent Üniversitesi · MATH 102, Bahar 2026 Vize 2 soru 4",
      "title": "Kökleri dallara ayır, D = 0'da doğrudan incele",
      "url": "https://sertoz.bilkent.edu.tr/courses/math102/2026/Mid02-sol.pdf#page=4"
    }
  },
  {
    "id": "double-integrals",
    "takeaway": "Bölgeyi çizip tek taramayla (Tip I veya Tip II) kur, dış sınırların sabit sayı olduğunu her seferinde kontrol et. İç integralin ilkelini alamıyorsan sırayı çizimden çevir; değişken dönüşümünde alan elemanına mutlaka |J(u,v)| çarpanını ekle.",
    "points": [
      {
        "title": "Dikdörtgende Fubini ve ayrılabilirliği kullan",
        "body": "f(x,y) fonksiyonu [a,b] × [c,d] dikdörtgeninde sürekli ise Fubini Teoremi gereği dy dx veya dx dy sırasından kolay olanını seç; iç integralde diğer değişkeni sabit tut. İntegrand g(x)·h(y) biçiminde ayrılabiliyorsa iki katlı integrali iki tek katlı integralin çarpımına böl, çünkü dikdörtgende sınırlar birbirinden bağımsızdır. f işaret değiştiriyorsa integral net (işaretli) hacmi verir; geometrik hacim istendiğinde |f(x,y)| al.",
        "formula": "\\begin{gathered}\\iint_{[a,b]\\times[c,d]} f(x,y)\\,dA = \\int_a^b\\!\\int_c^d f(x,y)\\,dy\\,dx = \\int_c^d\\!\\int_a^b f(x,y)\\,dx\\,dy \\\\ \\iint_{[a,b]\\times[c,d]} g(x)h(y)\\,dA = \\left(\\int_a^b g(x)\\,dx\\right)\\left(\\int_c^d h(y)\\,dy\\right)\\end{gathered}",
        "section": 0,
        "examCritical": false
      },
      {
        "title": "Tek okla taranan tipi seç",
        "body": "Eğrilerle sınırlı bölgeyi önce çiz ve dikey (Tip I) ya da yatay (Tip II) okların tek bir giriş-çıkış eğrisi gördüğü yönü seç; böylece bölgeyi parçalamadan tek integralde çözersin. Tip I'de dışta sabit x sınırları, içte alttan üste y = g₁(x) ve y = g₂(x); Tip II'de dışta sabit y sınırları, içte soldan sağa x = h₁(y) ve x = h₂(y) yaz. Dış sınırları daima sabit sayı, iç sınırları ise yalnızca dış değişkenin fonksiyonu olarak yaz; aksi hâlde sonuç sabit bir sayı çıkmaz.",
        "formula": "\\begin{gathered}\\text{Tip I: }\\int_a^b\\!\\int_{g_1(x)}^{g_2(x)} f(x,y)\\,dy\\,dx \\\\ \\text{Tip II: }\\int_c^d\\!\\int_{h_1(y)}^{h_2(y)} f(x,y)\\,dx\\,dy\\end{gathered}",
        "section": 1,
        "examCritical": true
      },
      {
        "title": "İlkel yoksa bölgeyi çizip sırayı çevir",
        "body": "İç integralde e^(y²), sin(x²), (cos y)/y veya √(1+x³) gibi temel ilkel fonksiyonu olmayan bir ifade gördüğünde integrasyon sırasını değiştir. Verilen eşitsizliklerden bölgeyi çiz, sınır eğrilerini diğer değişken cinsinden çöz ve yeni sınırları doğrudan grafikten oku. Yeni iç integral, integrandın içinde geçmeyen değişkene göre alındığından dışarıya bir çarpan çıkarır; bu çarpan kalan tek katlı integrali standart u-dönüşümüne açar.",
        "formula": "\\begin{gathered}\\int_a^b\\!\\int_{g_1(x)}^{g_2(x)} f(x,y)\\,dy\\,dx = \\int_c^d\\!\\int_{h_1(y)}^{h_2(y)} f(x,y)\\,dx\\,dy \\\\ \\text{Örnek: }\\int_0^1\\!\\int_x^1 e^{y^2}\\,dy\\,dx = \\int_0^1\\!\\int_0^y e^{y^2}\\,dx\\,dy = \\frac{e-1}{2}\\end{gathered}",
        "section": 2,
        "examCritical": true
      },
      {
        "title": "Alan, hacim ve ortalama integrallerini kur",
        "body": "Düzlemsel R bölgesinin alanı için 1, iki yüzey arasındaki hacim için z_üst − z_alt, kütle için δ(x,y) yoğunluğunu integre et; ortalama değerde sonucu Alan(R)'ye böl. Taban bölgesi R verilmemişse üst ve alt yüzeyleri eşitleyerek (z_üst = z_alt) ya da birinci sekizlide z = 0 alarak R izdüşümünü xy-düzleminde önce bul. Hacim hesabında daima z_üst ≥ z_alt sırasını koru, çünkü ters çıkarma negatif hacim üretir.",
        "formula": "\\begin{gathered}\\text{Alan}(R)=\\iint_R 1\\,dA,\\qquad V=\\iint_R \\bigl(z_{\\text{üst}}-z_{\\text{alt}}\\bigr)\\,dA \\\\ f_{\\text{ort}}=\\frac{1}{\\text{Alan}(R)}\\iint_R f(x,y)\\,dA,\\qquad m=\\iint_R \\delta(x,y)\\,dA\\end{gathered}",
        "section": 3,
        "examCritical": false
      },
      {
        "title": "Dönüşümde |J(u,v)| ve ters Jakobiyeni kullan",
        "body": "C¹ sınıflı (x,y) = T(u,v) dönüşümüyle yeni koordinatlara geçerken alan elemanını dA = |J(u,v)| du dv olarak yaz, çünkü |J(u,v)| dönüşümün yerel alan ölçeğini verir. Soru u = u(x,y) ve v = v(x,y) biçiminde verildiyse x ile y'yi çözmeye uğraşma; önce ∂(u,v)/∂(x,y) determinantını hesapla ve sıfırdan farklıysa çarpımsal tersini al. Mutlak değer işaretini asla atlama; negatif determinant alana eksi işaret bulaştırır.",
        "formula": "\\begin{gathered}J(u,v)=\\frac{\\partial(x,y)}{\\partial(u,v)}=\\begin{vmatrix}x_u & x_v \\\\ y_u & y_v\\end{vmatrix}=x_u y_v - x_v y_u \\\\ \\frac{\\partial(x,y)}{\\partial(u,v)}=\\left(\\frac{\\partial(u,v)}{\\partial(x,y)}\\right)^{-1},\\qquad dA=\\lvert J(u,v)\\rvert\\,du\\,dv\\end{gathered}",
        "section": 4,
        "examCritical": true
      }
    ],
    "trap": "İntegrasyon sırasını değiştirirken sınırları doğrudan yer değiştirip dış integrale değişkenli sınır yazmak en yaygın hatadır; önce eşitsizliklerden bölgeyi çiz ve yeni sınırları grafikten oku. Ayrıca değişken dönüşümünde Jakobiyenin mutlak değerini |J(u,v)| almayı unutmak veya işaret değiştiren bir f(x,y) için hacim sorulduğunda |f(x,y)| yerine doğrudan f'yi integre etmek hacmi eksik, hatta sıfır ya da negatif çıkarır.",
    "studentNote": {
      "answer": "Verilen sınırlar 0 ≤ y ≤ 1 ve y^(1/3) ≤ x ≤ 1 olduğundan bölge y = x³ eğrisinin altında, 0 ≤ x ≤ 1 aralığındaki alandır (Tip I: 0 ≤ x ≤ 1, 0 ≤ y ≤ x³). Sırayı çevirdiğimizde integral ∫[0,1] ∫[0, x³] y²·e^(x¹⁰) dy dx olur. İç integral x sabit tutularak [y³/3] = x⁹/3 verir ve dış integral (1/3)·∫[0,1] x⁹·e^(x¹⁰) dx hâline gelir. u = x¹⁰ (du = 10x⁹ dx) dönüşümüyle sınırlar 0'dan 1'e kalır ve sonuç (1/30)·(e − 1) = (e − 1)/30 bulunur.",
      "body": "İç integralde e^(x¹⁰) gibi temel ilkel fonksiyonu olmayan bir ifade gördüğünde doğrudan hesaplama. Verilen eşitsizliklerden bölgeyi çizip sınır eğrisini diğer değişken cinsinden çözerek Tip II'den Tip I'e geç. Yeni iç integral dışarıya tam gereken x⁹ çarpanını çıkarıp soruyu basit bir u-dönüşümüne çevirir.",
      "context": "Türkiye · Quiz",
      "formula": "\\int_0^1\\!\\int_{y^{1/3}}^1 y^2 e^{x^{10}}\\,dx\\,dy = \\int_0^1\\!\\int_0^{x^3} y^2 e^{x^{10}}\\,dy\\,dx = \\frac{1}{3}\\int_0^1 x^9 e^{x^{10}}\\,dx = \\frac{e-1}{30}",
      "prompt": "∫[0,1] ∫[y^(1/3), 1] y²·e^(x¹⁰) dx dy integrali veriliyor. (a) İntegrasyon bölgesini çiz, (b) integrali ters sırada (dy dx) kur, (c) integralin değerini hesapla.",
      "source": "Bilkent Üniversitesi · MATH 102, Bahar 2026 Quiz 11 (Bölüm 10) soru 1",
      "title": "Önce bölgeyi çiz, sonra sırayı çevir",
      "url": "https://sertoz.bilkent.edu.tr/courses/math102/2026/Quiz11-Sec10-sol.pdf#page=1"
    }
  },
  {
    "id": "polar-jacobian",
    "takeaway": "Dairesel simetride kutupsal koordinata geçip alan elemanını r dr dθ yaz. Eğik veya eğri sınırlı bölgelerde bölgeyi basitleştiren dönüşümü seç ve Jakobiyenin mutlak değerini |J| her zaman çarp.",
    "points": [
      {
        "title": "Kutupsal geçişte r çarpanını ekle",
        "body": "Disk, halka, sektör veya integrandda x² + y² görünce x = r cos θ, y = r sin θ dönüşümüyle köklü sınırlardan kurtul. Dönüşümün Jakobiyeni r ≥ 0 iken r olduğundan alan elemanını dA = r dr dθ yaz; r çarpanını unutmak sonucu tamamen bozar. İntegrand yalnızca r'ye bağlıysa ve sınırlar sabitse θ integralini doğrudan (β − α) çarpanı olarak dışarı al.",
        "formula": "x=r\\cos\\theta,\\ y=r\\sin\\theta,\\quad r\\ge0\\ \\Longrightarrow\\ \\iint_R f(x,y)\\,dA=\\int_{\\alpha}^{\\beta}\\int_{r_1(\\theta)}^{r_2(\\theta)} f(r\\cos\\theta,r\\sin\\theta)\\,r\\,dr\\,d\\theta",
        "section": 0,
        "examCritical": true
      },
      {
        "title": "Eksen dışı çemberde açıyı doğru seç",
        "body": "Orijin merkezli olmayan çember veya kesişen eğrilerde iç-dış r₁(θ) ≤ r ≤ r₂(θ) sınırlarını yaz ve kesişim açılarını r₁(θ) = r₂(θ) ile bul. a > 0 için x² + y² ≤ 2ax diski r = 2a cos θ ile −π/2 ≤ θ ≤ π/2 aralığında, x² + y² ≤ 2ay diski r = 2a sin θ ile 0 ≤ θ ≤ π aralığında tam bir kez taranır. Bu aralıklarda r ≥ 0 kaldığından bölge tek kat taranır; [0, 2π] almak çemberi iki kez tarar ve r'yi negatif yapar.",
        "formula": "\\begin{gathered}x^2+y^2\\le 2ax\\ (a>0)\\ \\Longleftrightarrow\\ 0\\le r\\le 2a\\cos\\theta,\\ -\\frac{\\pi}{2}\\le\\theta\\le\\frac{\\pi}{2}\\\\ x^2+y^2\\le 2ay\\ (a>0)\\ \\Longleftrightarrow\\ 0\\le r\\le 2a\\sin\\theta,\\ 0\\le\\theta\\le\\pi\\end{gathered}",
        "section": 1,
        "examCritical": true
      },
      {
        "title": "Hacim ve Gauss integralinde kutupsala geç",
        "body": "Paraboloid, koni veya küre arasındaki hacimlerde yüzeylerin kesişiminden taban izdüşümü R'yi bulup V = ∬_R (z_üst − z_alt) r dr dθ yaz. Tek katlı Gauss integralinin kapalı ilkeli olmadığından I > 0 için I² değerini ℝ² üzerinde ∬ e^(−(x²+y²)) dx dy olarak kur; kutupsala geçince gelen r çarpanı integrali π çıkarır ve I = √π bulunur. Standart normal yoğunlukta u = x/√2 dönüşümüyle sonucu doğrudan √π'ye bağla; pozitif kökü seçerken I > 0 koşulunu belirt.",
        "formula": "\\begin{gathered}V=\\iint_R(z_{\\text{üst}}-z_{\\text{alt}})\\,r\\,dr\\,d\\theta\\\\ I=\\int_{-\\infty}^{\\infty}e^{-x^2}\\,dx>0\\ \\Longrightarrow\\ I^2=\\int_0^{2\\pi}\\int_0^{\\infty}e^{-r^2}\\,r\\,dr\\,d\\theta=\\pi\\ \\Longrightarrow\\ I=\\sqrt{\\pi}\\end{gathered}",
        "section": 2,
        "examCritical": false
      },
      {
        "title": "Değişken dönüşümünde mutlak Jakobiyen kullan",
        "body": "Bölge eğik kenarlı veya eğri sınırlıysa xy-düzleminde parçalamak yerine bire bir, C¹ sınıflı bir dönüşümle bölgeyi uv-düzleminde dikdörtgen gibi basit bir S bölgesine taşı. Dönüşüm alanı yerel olarak |J| = |∂(x,y)/∂(u,v)| oranında ölçeklediğinden determinant negatif çıksa bile mutlak değerini al; aksi hâlde pozitif integrandın integrali negatif çıkar. Dönüşüm u(x,y), v(x,y) biçiminde verilmişse x ve y'yi çözmeden ters Jakobiyen 1/|∂(u,v)/∂(x,y)| formülünü kullan.",
        "formula": "\\begin{gathered}\\iint_R f(x,y)\\,dx\\,dy=\\iint_S f\\bigl(x(u,v),y(u,v)\\bigr)\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|du\\,dv\\\\ \\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|=\\frac{1}{\\left|\\partial(u,v)/\\partial(x,y)\\right|}=\\frac{1}{|u_x v_y-u_y v_x|}\\quad(u_x v_y-u_y v_x\\neq0)\\end{gathered}",
        "section": 3,
        "examCritical": true
      },
      {
        "title": "Üç standart dönüşüm kalıbını hemen tanı",
        "body": "Paralelkenar ve yamukta doğrusal u = ax + by, v = cx + dy dönüşümü (ad − bc ≠ 0) sınırları sabite çevirir ve sabit |J| = 1/|ad − bc| verir. x²/a² + y²/b² ≤ 1 elipsinde (a, b > 0) x = ar cos θ, y = br sin θ seçip bölgeyi r ≤ 1 diskine indirge; burada dA = abr dr dθ olur. Birinci bölgede (x, y > 0) xy = c ve y/x = m sınırları arasında u = xy, v = y/x seç; ters Jakobiyen 2v çıktığından köklü türev almadan doğrudan |J| = 1/(2v) yaz.",
        "formula": "\\begin{gathered}\\text{Doğrusal: }u=ax+by,\\ v=cx+dy\\ \\Longrightarrow\\ |J|=\\frac{1}{|ad-bc|}\\\\ \\text{Eliptik: }x=ar\\cos\\theta,\\ y=br\\sin\\theta\\ \\Longrightarrow\\ dA=abr\\,dr\\,d\\theta\\\\ \\text{Hiperbolik }(x,y>0):\\ u=xy,\\ v=\\frac{y}{x}\\ \\Longrightarrow\\ dA=\\frac{1}{2v}\\,du\\,dv\\end{gathered}",
        "section": 4,
        "examCritical": false
      }
    ],
    "trap": "En sık yapılan iki hata, kutupsala geçerken dA yerine yalnızca dr dθ yazıp r çarpanını unutmak ve genel dönüşümde Jakobiyen determinantının mutlak değerini almadan ya da ∂(u,v)/∂(x,y) değerini ters çevirmeden integrale koymaktır. Ayrıca a > 0 için x² + y² ≤ 2ax gibi eksen dışı çemberlerde θ aralığını [0, 2π] almak bölgeyi iki kez tarar; daima r ≥ 0 koşulunu sağlayan −π/2 ≤ θ ≤ π/2 aralığını kullan.",
    "studentNote": {
      "answer": "Dönüşümü bire bir yapmak için u ≥ 0, v ≥ 0 seç; üçgenin x ≥ 0, y ≥ 0 ve x + y ≤ 1 koşulları u² + v² ≤ 1 çeyrek birim diskine dönüşür. Jakobiyen determinantı ∂(x,y)/∂(u,v) = (2u)(2v) − 0 = 4uv ≥ 0 olduğundan |J| = 4uv olur. Pozitif bölgede √(xy) = uv çıktığından yeni integrand (1/(uv)) · 4uv = 4'e sadeleşir. Sabit 4 fonksiyonunun yarıçapı 1 olan çeyrek disk üzerindeki integrali 4 · (π/4) = π verir.",
      "body": "Dönüşüm verildiğinde önce dönüşümü bire bir yapan işaret bölgesini seç ve R'nin her sınır eşitsizliğini u, v cinsinden yeniden yaz. Ardından |∂(x,y)/∂(u,v)| Jakobiyenini hesaplayıp integranda çarp; çoğu sınav sorusunda Jakobiyen paydadaki köklü veya tekil terimi sadeleştirir.",
      "context": "Yabancı üniversite · Çıkmış vize · İngilizce kaynaktan çevrildi",
      "formula": "\\begin{gathered}S=\\{u\\ge0,\\ v\\ge0,\\ u^2+v^2\\le1\\},\\qquad \\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|=\\begin{vmatrix}2u&0\\\\0&2v\\end{vmatrix}=4uv\\\\ \\iint_R\\frac{1}{\\sqrt{xy}}\\,dA=\\iint_S\\frac{1}{uv}\\cdot 4uv\\,du\\,dv=4\\cdot\\frac{\\pi}{4}=\\pi\\end{gathered}",
      "prompt": "R, xy-düzleminde köşeleri (0, 0), (1, 0) ve (0, 1) olan üçgen olsun. x = u², y = v² değişken dönüşümünü kullanarak ∬_R (1/√(xy)) dA integralini hesapla.",
      "source": "UC Berkeley · Math 53, Spring 2007 Midterm 2 soru 5",
      "title": "Bölgeyi dönüştür, |J| ile sadeleştir",
      "url": "https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf#page=1"
    }
  },
  {
    "id": "triple-integrals",
    "takeaway": "Bölgeye ve integrandın yapısına göre önce doğru koordinat sistemini seç, sonra dV içine Jakobiyen çarpanını (r veya ρ² sin φ) eksiksiz yaz. Sınırları yüzey kesişimlerinden kur ve küreselde φ açısını her zaman +z ekseninden [0, π] aralığında ölç.",
    "points": [
      {
        "title": "İç sınırı yüzeyden, izdüşümü kesişimden bul",
        "body": "Cismin alt u₁(x,y) ve üst u₂(x,y) yüzeyleri tek parça tanımlıysa en içe z integralini koy. 2B izdüşüm bölgesi D'yi bulmak için u₁(x,y) = u₂(x,y) kesişim denklemini çöz; iç integral alındığında geriye D üzerinde standart bir iki katlı integral kaldığı için problem 2B'ye iner. Cismin xz veya yz düzlemindeki izdüşümü daha sade çıkıyorsa sırayı y veya x içte olacak biçimde kur ve en dıştaki sınırların yalnızca sabit sayı olduğundan emin ol.",
        "formula": "\\begin{gathered}\\iiint_E f(x,y,z)\\,dV=\\iint_D\\left[\\int_{u_1(x,y)}^{u_2(x,y)}f(x,y,z)\\,dz\\right]dA \\\\ D\\text{ sınırı: }u_1(x,y)=u_2(x,y)\\end{gathered}",
        "section": 0,
        "examCritical": true
      },
      {
        "title": "Hacmi, kütleyi ve merkezi simetriyle kısalt",
        "body": "Hacim için integrandı 1, toplam kütle için yoğunluk δ(x,y,z) ≥ 0 al; ortalama değer için integrali hacim V(E)'ye böl. Ağırlık merkezinde x̄ = M_yz/m, ȳ = M_xz/m, z̄ = M_xy/m kur ve her momentte hangi koordinat düzlemine göre uzaklık (x, y veya z) çarptığını karıştırma. Hem bölge E hem yoğunluk δ örneğin yz düzlemine (x → −x) göre simetrikse x·δ tek fonksiyon olduğundan M_yz = 0 gelir ve doğrudan x̄ = 0 yazarsın; simetri yalnız bölgede varsa bu kısayolu kullanma.",
        "formula": "\\begin{gathered}V(E)=\\iiint_E dV,\\qquad m=\\iiint_E \\delta\\,dV,\\qquad f_{\\text{ort}}=\\frac{1}{V(E)}\\iiint_E f\\,dV \\\\ (\\bar{x},\\bar{y},\\bar{z})=\\left(\\frac{M_{yz}}{m},\\frac{M_{xz}}{m},\\frac{M_{xy}}{m}\\right),\\quad M_{yz}=\\iiint_E x\\delta\\,dV\\end{gathered}",
        "section": 1,
        "examCritical": false
      },
      {
        "title": "Silindirikte r Jakobiyenini eksiksiz yaz",
        "body": "Bölge dairesel silindir (r = a), paraboloid (z = r²) ya da koni (z = r) içerdiğinde veya integrandda x² + y² geçtiğinde x = r cos θ, y = r sin θ, z = z dönüşümünü kullan. Dönüşümün Jakobiyen determinantı r ≥ 0 olduğu için hacim elemanına mutlaka r çarpanını ekle: dV = r dz dr dθ. z sınırları genelde r'ye bağlı çıktığından en içe dz, sonra dr, en dışa dθ sırasını yaz ve θ aralığını (tam tur [0, 2π], birinci oktant [0, π/2]) bölgeye göre kontrol et.",
        "formula": "\\begin{gathered}x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad z=z,\\qquad r\\ge 0,\\quad dV=r\\,dz\\,dr\\,d\\theta \\\\ \\iiint_E f(x,y,z)\\,dV=\\int_\\alpha^\\beta\\int_{r_1(\\theta)}^{r_2(\\theta)}\\int_{u_1(r,\\theta)}^{u_2(r,\\theta)} f(r\\cos\\theta,r\\sin\\theta,z)\\,r\\,dz\\,dr\\,d\\theta\\end{gathered}",
        "section": 2,
        "examCritical": true
      },
      {
        "title": "Küreselde φ açısını +z ekseninden ölç",
        "body": "Orijin merkezli küre (ρ = a, ρ ≥ 0), küresel kabuk ya da koni (φ = c) içeren bölgelerde ve x² + y² + z² = ρ² ifadelerinde küresel koordinatlara geç. Jakobiyen determinantı ρ² sin φ olduğundan hacim elemanını dV = ρ² sin φ dρ dφ dθ yaz; 0 ≤ φ ≤ π aralığında sin φ ≥ 0 kaldığı için hacim elemanı işaret değiştirmez. φ açısını xy düzleminden değil +z ekseninden ölç (+z ekseni φ = 0, xy düzlemi φ = π/2, tam küre φ ∈ [0, π] ve θ ∈ [0, 2π]); φ'yi [0, 2π] yazma.",
        "formula": "\\begin{gathered}x=\\rho\\sin\\phi\\cos\\theta,\\quad y=\\rho\\sin\\phi\\sin\\theta,\\quad z=\\rho\\cos\\phi,\\qquad \\rho\\ge 0 \\\\ dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta\\quad(0\\le\\phi\\le\\pi,\\ 0\\le\\theta\\le 2\\pi)\\end{gathered}",
        "section": 3,
        "examCritical": true
      },
      {
        "title": "Yüzey ve integrand yapısıyla koordinat seç",
        "body": "İntegrali kurmadan önce hem sınır yüzeylerine hem integranddaki ifadeye birlikte bak; yanlış sistem seçimi köklü ve trigonometrik sınırları gereksiz ağırlaştırır. Düzlemlerle sınırlı kutu ve dörtyüzlülerde Kartezyen; silindir, paraboloid (z = x² + y²) ve düz z kapaklarında Silindirik; orijin merkezli küre, kabuk, koni ve (x² + y² + z²) integrantlarında Küresel seç. Paraboloid gördüğünde küresele geçme (ρ = cos φ / sin²φ işlemi uzatır); e^((x² + y² + z²)^(3/2)) gibi ρ fonksiyonlarında ise doğrudan küresel kur.",
        "formula": "\\begin{gathered}\\text{Düzlemler: }\\ dV=dz\\,dy\\,dx \\\\ x^2+y^2\\text{, silindir/paraboloid: }\\ dV=r\\,dz\\,dr\\,d\\theta \\\\ x^2+y^2+z^2\\text{, küre/koni: }\\ dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta\\end{gathered}",
        "section": 4,
        "examCritical": false
      }
    ],
    "trap": "En sık iki hata, silindirikte r veya küreselde ρ² sin φ Jakobiyen çarpanını unutmak ve küreselde φ açısını xy düzleminden ölçüp [0, 2π] aralığında almaktır. dV'yi yazarken dönüşüm çarpanını en başta ekle; φ'yi her zaman +z ekseninden [0, π] aralığında ölç ve z = x² + y² paraboloidinde küresel yerine silindirik koordinat seç.",
    "studentNote": {
      "answer": "Küre koşulu 0 ≤ ρ ≤ 1, z ≥ 0 koşulu 0 ≤ φ ≤ π/2 verir. Koni eşitsizliği z² ≤ x² + y² küreselde cos²φ ≤ sin²φ (tan φ ≥ 1) olduğundan π/4 ≤ φ ≤ π/2 elde edilir ve θ tam tur [0, 2π] döner. İntegrand ρ³ ve hacim elemanı ρ² sin φ dρ dφ dθ olduğundan çarpım ρ⁵ sin φ olur; tüm sınırlar sabit kaldığı için integral θ ∈ [0, 2π], φ ∈ [π/4, π/2] ve ρ ∈ [0, 1] üzerinde üç ayrı integralin çarpımına ayrılır. Bu üç integral sırasıyla 2π, [−cos φ] = √2/2 ve [ρ⁶/6] = 1/6 değerlerini verir; sonuç 2π · (√2/2) · (1/6) = √2·π/6 olur.",
      "body": "Hem bölgede küre ve koni hem de integrandda x² + y² + z² geçtiğinde doğrudan küresel koordinatlara geç. Eşitsizlikleri z = ρ cos φ ve x² + y² = ρ² sin²φ yerine yazarak φ aralığını +z eksenine göre çıkar; tüm sınırlar sabit çıktığında üç katlı integrali üç tek katlı integralin çarpımına ayır.",
      "context": "Yabancı üniversite · Çıkmış vize · İngilizce kaynaktan çevrildi",
      "formula": "\\int_0^{2\\pi}d\\theta\\int_{\\pi/4}^{\\pi/2}\\sin\\phi\\,d\\phi\\int_0^1\\rho^5\\,d\\rho=2\\pi\\cdot\\frac{\\sqrt{2}}{2}\\cdot\\frac{1}{6}=\\frac{\\sqrt{2}\\,\\pi}{6}",
      "prompt": "E bölgesi x² + y² + z² ≤ 1, z ≥ 0 ve z² ≤ x² + y² eşitsizlikleriyle veriliyor. ∭_E (x² + y² + z²)^(3/2) dV integralini hesaplayın.",
      "source": "UC Berkeley · Math 53, Spring 2007 Midterm 2 soru 4",
      "title": "Koni sınırını +z ekseninden φ açısına çevir",
      "url": "https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf#page=1"
    }
  },
  {
    "id": "line-integrals",
    "takeaway": "Eğrisel integralde önce skaler (ds = ‖r′(t)‖ dt) ile vektörel (dr = r′(t) dt) ayrımını yap. Vektör alanında parametreye girmeden önce korunumluluk testini ve kapalı eğrilerde Green teoremini kontrol et.",
    "points": [
      {
        "title": "Skaler integralde hız çarpanını ekle",
        "body": "Eğri boyunca skaler f fonksiyonunu toplarken C'yi r(t) (a ≤ t ≤ b) ile parametrele ve ds yerine ‖r′(t)‖ dt yaz. Her küçük yay parçası Δs pozitif olduğu için bu integral eğrinin yönünden bağımsızdır; yani −C üzerinde işaret değişmez. Sürat çarpanı √((x′)² + (y′)² + (z′)²) unutulursa sonuç yanlış çıkar; f = 1 alınca integral doğrudan yay uzunluğunu verir.",
        "formula": "\\int_C f\\,ds = \\int_a^b f(\\mathbf{r}(t))\\lVert \\mathbf{r}'(t)\\rVert\\,dt,\\qquad \\int_{-C} f\\,ds = \\int_C f\\,ds",
        "section": 0,
        "examCritical": false
      },
      {
        "title": "Vektör integralde normu at, yönü koru",
        "body": "F = (P, Q, R) vektör alanının yönlendirilmiş C eğrisinde yaptığı işi hesaplarken F(r(t)) · r′(t) dt integralini kur. Birim teğet T = r′/‖r′‖ ile ds = ‖r′‖ dt çarpıldığında normlar birbirini götürdüğü için burada ‖r′(t)‖ karekökü gelmez. Eğriyi ters yönde (−C) taramak teğet vektörünü ters çevirdiğinden integralin işaretini değiştirir; parametrenin a'dan b'ye doğru yönde ilerlediğini kontrol et.",
        "formula": "\\begin{gathered}\\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\int_a^b \\mathbf{F}(\\mathbf{r}(t))\\cdot\\mathbf{r}'(t)\\,dt = \\int_C P\\,dx+Q\\,dy+R\\,dz \\\\ \\int_{-C}\\mathbf{F}\\cdot d\\mathbf{r} = -\\int_C\\mathbf{F}\\cdot d\\mathbf{r}\\end{gathered}",
        "section": 1,
        "examCritical": false
      },
      {
        "title": "Korunumlu alanda yalnız uçları kullan",
        "body": "F = ∇f koşulunu sağlayan bir alanda parçalı düzgün C eğrisi karmaşık olsa bile eğriyi parametreleme; doğrudan f(B) − f(A) farkını hesapla. Zincir kuralı integrali d/dt[f(r(t))] biçimine indirdiği için sonuç yalnız başlangıç A = r(a) ve bitiş B = r(b) noktalarına bağlıdır. Açık bağlantılı bölgede F korunumluysa integral yoldan bağımsızdır ve her kapalı eğride 0 çıkar; ancak F = ∇f olduğunu doğrulamadan kapalı eğriye 0 yazma.",
        "formula": "\\mathbf{F}=\\nabla f\\ \\Longrightarrow\\ \\int_C \\mathbf{F}\\cdot d\\mathbf{r} = f(\\mathbf{r}(b))-f(\\mathbf{r}(a)),\\qquad \\oint_C \\mathbf{F}\\cdot d\\mathbf{r}=0",
        "section": 2,
        "examCritical": true
      },
      {
        "title": "Çapraz türevi ve tekillikleri kontrol et",
        "body": "Potansiyel aramadan önce 2B'de Q_x = P_y, 3B'de P_y = Q_x, P_z = R_x ve Q_z = R_y (∇ × F = 0) eşitliklerini kontrol et. Bu testin yeter koşul olması C¹ alanın basit bağlantılı (deliksiz) bir bölgede tanımlı olmasına bağlıdır; orijinde tekilliği olan (−y/(x²+y²), x/(x²+y²)) alanında Q_x = P_y tutsa da birim çemberde integral 2π ≠ 0 çıkar. Test geçince f_x = P'yi x'e göre integre edip sabit yerine g(y) (3B'de g(y, z)) ekle, ardından f_y = Q ve f_z = R ile kalan fonksiyonu bul.",
        "formula": "\\begin{gathered}\\text{2B: }\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y},\\qquad \\text{3B: }P_y=Q_x,\\ P_z=R_x,\\ Q_z=R_y\\ (\\nabla\\times\\mathbf{F}=\\mathbf{0}) \\\\ \\text{Koşul: }\\mathbf{F}\\in C^1\\text{ ve bölge basit bağlantılı}\\end{gathered}",
        "section": 3,
        "examCritical": true
      },
      {
        "title": "Kapalı eğriyi iki katlı integrale çevir",
        "body": "Düzlemde basit kapalı, parçalı düzgün C eğrisi üzerinden ∮_C (P dx + Q dy) hesaplarken P ve Q iç bölgede C¹ ise bunu ∬_R (Q_x − P_y) dA integraline dönüştür. Sınır boyunca dolaşım içteki R bölgesinin rotasyonelini topladığı için özellikle çok parçalı poligonlarda parametrizasyon yükünü kaldırır. Yön saat yönünde (CW) verilirse integralin önüne eksi koy, Q_x − P_y sırasını ters yazma ve R içinde tekillik olmadığını doğrula; Q_x − P_y = 1 seçimiyle Alan(R) = ½ ∮_C (x dy − y dx) bulunur.",
        "formula": "\\begin{gathered}\\oint_{C_{\\text{CCW}}}(P\\,dx+Q\\,dy)=\\iint_R\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dA,\\qquad \\oint_{C_{\\text{CW}}}\\mathbf{F}\\cdot d\\mathbf{r}=-\\oint_{C_{\\text{CCW}}}\\mathbf{F}\\cdot d\\mathbf{r} \\\\ \\text{Alan}(R)=\\oint_{C_{\\text{CCW}}}x\\,dy=-\\oint_{C_{\\text{CCW}}}y\\,dx=\\frac{1}{2}\\oint_{C_{\\text{CCW}}}(x\\,dy-y\\,dx)\\end{gathered}",
        "section": 4,
        "examCritical": true
      }
    ],
    "trap": "En sık iki hata, vektör integralinde skalerdeki gibi ‖r′(t)‖ karekökü eklemek ve Green teoreminde saat yönünde (CW) verilen kapalı eğrinin önüne eksi koymamaktır. Ayrıca Q_x = P_y eşitliği sağlanıyor diye delikli (tekillikli) bir bölgede kapalı eğri integraline doğrudan 0 yazma; önce bölgenin basit bağlantılı olduğunu veya potansiyelin her yerde tanımlı kaldığını doğrula. Green teoreminde türev sırasının P_y − Q_x değil, daima Q_x − P_y olduğunu kontrol et.",
    "studentNote": {
      "answer": "P(x, y) = 2xy ve Q(x, y) = x² − 7x polinomları her yerde C¹ olduğundan ve C kapalı olduğundan Green teoremi uygulanır. Türev farkı Q_x − P_y = (2x − 7) − 2x = −7 sabittir. Tabanı 6, yüksekliği 2 olan üçgenin alanı ½ · 6 · 2 = 6 olduğundan saat yönünün tersine (pozitif yön) dolaşımda integral −7 · 6 = −42 çıkar. Eğri saat yönünde dolaşıldığı için işareti ters çeviririz ve sonuç 42 bulunur.",
      "body": "Üçgen veya çokgen gibi parçalı kapalı eğrilerde her kenarı ayrı ayrı parametreleme; P ve Q bölgenin içinde tekilliksizse doğrudan Green teoremine geç. Q_x − P_y farkı sabit çıkarsa iki katlı integral sınırları yazmak yerine bu sabiti bölgenin alanıyla çarp. Son adımda yönelim kontrolünü yap: eğri saat yönünde dolaşılıyorsa bulduğun değerin işaretini değiştir.",
      "context": "Yabancı üniversite · Çıkmış vize · İngilizce kaynaktan çevrildi",
      "formula": "\\oint_C \\bigl(2xy\\,dx+(x^2-7x)\\,dy\\bigr) = -\\iint_R \\bigl((2x-7)-2x\\bigr)\\,dA = -(-7)\\cdot\\text{Alan}(R) = 7\\cdot 6 = 42",
      "prompt": "C, köşeleri (0, 0), (2, 2) ve (6, 0) olan ve saat yönünde dolaşılan üçgen olsun. Kullandığın teoremi belirterek ∮_C (2xy dx + (x² − 7x) dy) integralini hesapla.",
      "source": "University of Maryland · MATH 241, Spring 2023 Exam 4 soru 4(b)",
      "title": "Green kur, saat yönünde işareti çevir",
      "url": "https://www.math.umd.edu/~immortal/MATH241/exams/exam4spring2023.pdf#page=4"
    }
  }
];
})();
