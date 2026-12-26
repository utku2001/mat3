(() => {
  'use strict';
  // MAT1 Kritik Özet · 2. Vize ve Final konuları (Modül 8–10: transcendentals, lhopital-extrema, curve-analysis).
  // Her modülde tüm bölümler (0..n-1) birebir kapsanır; hızlı örnekler ve "Sınavda kritik" etiketleri içerir.
  window.MAT1_CRITICAL_LATER = [
  {
    "id": "transcendentals",
    "week": "9–10. Hafta · Transandantlar",
    "takeaway": "Bu modülde her soru iki kontrolle başlar: önce tanım kümesini (ln içi > 0, ters fonksiyonun esas dalı) ve taban–üs yapısını belirle, sonra zincir kuralıyla iç türevi ekle. eˣ, aˣ, ln x, logₐx, logaritmik türev ve tüm ters trigonometrik/hiperbolik türevlerde işaret ve mutlak değer (özellikle arcsec ve arcsch’ta |u|) tam puanın anahtarıdır.",
    "overview": [
      "2. vizenin kalbi olan bu modülde üstel, logaritmik, altı ters trigonometrik, altı hiperbolik ve altı ters hiperbolik fonksiyonların hem cebirsel sadeleştirmeleri hem türevleri bir araya gelir.",
      "Sınav sorularının en büyük zaman tuzağı, ln içinde verilen köklü–kesirli ifadelerde veya ters trigonometrik/hiperbolik bileşkelerde doğrudan ham zincir kuralına dalmaktır. Türevden önce logaritma özelliklerini, dik üçgen dönüşümünü veya hiperbolik özdeşlikleri kullanmak 10 satırlık işlemi 2 satıra indirir."
    ],
    "points": [
      {
        "section": 0,
        "title": "Ters fonksiyonun türevi: f(a) = b noktasını bul ve ikinci türevi ayır",
        "examCritical": false,
        "body": "Bir f fonksiyonu aralıkta f′(x) > 0 veya f′(x) < 0 sağladığında kesin monotondur, yani bire birdir ve tersi f⁻¹ vardır. (f⁻¹)′(b) istendiğinde tersin açık formülünü aramaya çalışma; önce f(a) = b denklemini çözüp karşılık gelen a girdisini bul, sonra f′(a) ≠ 0 koşulunu kontrol edip 1/f′(a) yaz. Geometrik olarak y = x yansıması eğimi tersine çevirdiğinden f′(a)·(f⁻¹)′(b) = 1 olur ve f′(a) = 0 noktasında tersin teğeti düşeydir (türev yoktur). Sınavda sık sorulan tersin ikinci türevinde ise zincir kuralından ekstra bir 1/f′(a) çarpanı geldiği için payda küp olur: (f⁻¹)″(b) = −f″(a)/[f′(a)]³.",
        "formula": "\\begin{gathered}(f^{-1})'(b)=\\frac{1}{f'(a)}\\quad\\bigl(f(a)=b,\\ f'(a)\\ne0\\bigr),\\qquad f'(a)\\cdot(f^{-1})'(b)=1\\\\ (f^{-1})''(b)=-\\frac{f''(a)}{\\bigl[f'(a)\\bigr]^3}\\end{gathered}",
        "example": "f(x) = x + eˣ için f′(x) = 1 + eˣ > 0 olduğundan f bire birdir; (f⁻¹)′(1) ve (f⁻¹)″(1) değerlerini bulalım. f(0) = 0 + e⁰ = 1 olduğu için a = 0 alınır; f′(0) = 2 ve f″(0) = e⁰ = 1 değerleri formüle konur.",
        "exampleFormula": "f(0)=1\\Rightarrow (f^{-1})'(1)=\\frac{1}{f'(0)}=\\frac12,\\qquad (f^{-1})''(1)=-\\frac{f''(0)}{\\bigl[f'(0)\\bigr]^3}=-\\frac{1}{2^3}=-\\frac18"
      },
      {
        "section": 1,
        "title": "eˣ, aˣ, ln x ve logₐx: türevler, cebir kuralları ve uç limitler",
        "examCritical": true,
        "body": "Doğal taban e = lim (1 + 1/n)ⁿ ≈ 2,718, türevi kendisine eşit tek üstel aileyi üretir: (eˣ)′ = eˣ ve zincir kuralıyla (eᵘ)′ = eᵘ·u′, (e^(kx))′ = k·e^(kx), (e⁻ˣ)′ = −e⁻ˣ. Genel tabanda (a > 0, a ≠ 1) aˣ = e^(x ln a) olduğundan (aᵘ)′ = aᵘ ln a · u′; logaritmada ise (ln x)′ = 1/x (x > 0), (ln|u|)′ = u′/u ve (logₐ|u|)′ = u′/(u ln a) geçerlidir. Her x ∈ ℝ için eˣ > 0 iken ln u mutlaka u > 0 ister; karmaşık logaritmik ifadelerde türevden önce ln(uv) = ln u + ln v, ln(u/v) = ln u − ln v ve ln(uʳ) = r ln u ile parçalamak işlemi tek satıra indirir. Uç davranışlarda x → +∞ iken eˣ → +∞, ln x → +∞; x → −∞ iken eˣ → 0 ve x → 0⁺ iken ln x → −∞ limitleri özellikle L’Hôpital ve eğri çiziminde doğrudan kullanılır.",
        "formula": "\\begin{gathered}(e^x)'=e^x,\\quad (e^u)'=e^u u',\\quad (a^u)'=a^u\\ln a\\cdot u'\\ (a>0,\\,a\\ne1)\\\\ (\\ln|u|)'=\\frac{u'}{u},\\quad (\\log_a|u|)'=\\frac{u'}{u\\ln a}\\qquad(e^x>0,\\ \\ln u\\Rightarrow u>0)\\end{gathered}",
        "example": "y = e^(−2x) + 3^(x²) − ln(x² + 1) fonksiyonunun türevini alalım; her terimde zincir kuralı ve aᵘ için ln 3 çarpanı uygulanır (x² + 1 > 0 olduğundan tanım kümesi ℝ’dir).",
        "exampleFormula": "y'=-2e^{-2x}+2x\\,3^{x^2}\\ln 3-\\frac{2x}{x^2+1}\\qquad(x\\in\\mathbb R)"
      },
      {
        "section": 2,
        "title": "Logaritmik türev: u(x)^v(x) ve çok çarpanlı ifadeleri tek hamlede aç",
        "examCritical": true,
        "body": "Üslü bir ifadede önce dört tipi kesin olarak ayır: sabit^sabit (türev 0), değişken^sabit (kuvvet kuralı nxⁿ⁻¹), sabit^değişken (üstel kural aˣ ln a) ve değişken^değişken u(x)^v(x) (mutlaka logaritmik türev, u > 0). Yöntem üç adımdır: iki tarafın logaritmasını al (işaret değişebiliyorsa ln|y|), çarpım–bölüm–kuvvetleri logaritma kurallarıyla toplamlara ayır, ardından iki tarafı x’e göre türevleyip sol taraftan y′/y elde et. Çok çarpanlı, bölümlü ve köklü kesirlerde çarpım/bölüm kuralına girmek yerine ln|y| almak işlem hatasını sıfıra indirir. En kritik sınav adımı sondadır: bulduğun ifade y′ değil y′/y olduğu için mutlaka özgün y ile çarp (alternatif olarak u^v = e^(v ln u) yazıp zincir kuralıyla aynı sonuca ulaşabilirsin).",
        "formula": "\\begin{gathered}y=u^v=e^{v\\ln u}\\ (u>0)\\ \\Longrightarrow\\ y'=u^v\\!\\left(v'\\ln u+v\\frac{u'}{u}\\right)\\\\ (x^x)'=x^x(\\ln x+1),\\qquad \\ln|y|=\\ln|f(x)|\\Rightarrow y'=y\\cdot\\frac{d}{dx}\\ln|f(x)|\\end{gathered}",
        "example": "x > 0 için y = x^(sin x) fonksiyonunda hem taban hem üs değişkendir; ln y = sin x · ln x yazılıp türevlenir ve sonuç özgün y ile çarpılır.",
        "exampleFormula": "\\frac{y'}{y}=\\cos x\\ln x+\\frac{\\sin x}{x}\\ \\Longrightarrow\\ y'=x^{\\sin x}\\!\\left(\\cos x\\ln x+\\frac{\\sin x}{x}\\right)"
      },
      {
        "section": 3,
        "title": "arcsin, arccos, arctan: esas dallar, dik üçgen ve temel türevler",
        "examCritical": false,
        "body": "Trigonometrik fonksiyonlar periyodik olduğundan tersleri yalnız bire bir seçilen esas dallarda tanımlanır: arcsin: [−1, 1] → [−π/2, π/2], arccos: [−1, 1] → [0, π] ve arctan: ℝ → (−π/2, π/2) (x → ±∞ iken arctan x → ±π/2). Bu yüzden sin(arcsin x) = x her |x| ≤ 1 için doğruyken, arcsin(sin x) = x yalnız x ∈ [−π/2, π/2] aralığında doğrudur; dışarıdaki açılar esas dala çekilmelidir. Karma ifadelerde θ = arcsin x veya θ = arctan x deyip dik üçgen kur: esas dal işareti sayesinde cos(arcsin x) = √(1 − x²) ve sin(arctan x) = x/√(1 + x²) doğrudan gelir. Türevlerde arcsin ile arccos’un sonlu türevleri ±1 uçlarında değil açık aralık |u| < 1’de geçerlidir; arctan türevi ise tüm ℝ’de tanımlı ve köksüzdür.",
        "formula": "\\begin{gathered}\\arcsin:[-1,1]\\to\\left[-\\frac\\pi2,\\frac\\pi2\\right],\\quad \\arccos:[-1,1]\\to[0,\\pi],\\quad \\arctan:\\mathbb R\\to\\left(-\\frac\\pi2,\\frac\\pi2\\right)\\\\ (\\arcsin u)'=\\frac{u'}{\\sqrt{1-u^2}},\\quad (\\arccos u)'=-\\frac{u'}{\\sqrt{1-u^2}}\\ (|u|<1),\\quad (\\arctan u)'=\\frac{u'}{1+u^2}\\end{gathered}",
        "example": "y = arcsin(e⁻ˣ) için tanım kümesi e⁻ˣ ≤ 1 ⇔ x ≥ 0, türev bölgesi x > 0’dır; ayrıca arccos(cos(5π/3)) ifadesinde açı [0, π] esas dalına indirgenir.",
        "exampleFormula": "\\bigl(\\arcsin(e^{-x})\\bigr)'=\\frac{-e^{-x}}{\\sqrt{1-e^{-2x}}}=-\\frac{1}{\\sqrt{e^{2x}-1}}\\ (x>0),\\qquad \\arccos\\!\\left(\\cos\\frac{5\\pi}{3}\\right)=\\frac\\pi3"
      },
      {
        "section": 4,
        "title": "Hiperbolik fonksiyonlar: üstel tanım, davranış ve temel türevler",
        "examCritical": false,
        "body": "Hiperbolik fonksiyonlar eˣ’in tek ve çift parçalarından doğar: sinh x = (eˣ − e⁻ˣ)/2 (tek, her yerde artan, görüntü ℝ), cosh x = (eˣ + e⁻ˣ)/2 (çift, daima ≥ 1, cosh 0 = 1) ve tanh x = sinh x/cosh x (tek, artan, görüntü (−1, 1)). Nokta (cosh t, sinh t) birim çember yerine x² − y² = 1 hiperbolü üzerinde gezdiği için işaretler trigonometriden ayrılır; özellikle cosh’un türevinde eksi yoktur: (sinh x)′ = cosh x, (cosh x)′ = sinh x ve (tanh x)′ = sech²x = 1 − tanh²x. Uç davranışlarda x → ±∞ iken tanh x → ±1 (yatay asimptotlar y = ±1), cosh x → +∞ ve sech x → 0 olur. Değer hesabında ln içeren bir girdi geldiğinde doğrudan üstel tanıma dönüp e^(ln a) = a ve eˣ = cosh x + sinh x eşitliklerini kullanmak en hızlı yoldur.",
        "formula": "\\begin{gathered}\\sinh x=\\frac{e^x-e^{-x}}{2},\\quad \\cosh x=\\frac{e^x+e^{-x}}{2},\\quad \\tanh x=\\frac{e^x-e^{-x}}{e^x+e^{-x}},\\quad \\lim_{x\\to\\pm\\infty}\\tanh x=\\pm1\\\\ (\\sinh u)'=\\cosh u\\cdot u',\\qquad (\\cosh u)'=\\sinh u\\cdot u',\\qquad (\\tanh u)'=\\operatorname{sech}^2u\\cdot u'\\end{gathered}",
        "example": "cosh(ln 3) değerini üstel tanımdan bulalım ve y = ln(cosh x) fonksiyonunun türevini alalım (cosh x ≥ 1 > 0 olduğundan tüm ℝ’de tanımlıdır).",
        "exampleFormula": "\\cosh(\\ln 3)=\\frac{3+\\tfrac13}{2}=\\frac53,\\qquad \\bigl(\\ln(\\cosh x)\\bigr)'=\\frac{\\sinh x}{\\cosh x}=\\tanh x"
      },
      {
        "section": 5,
        "title": "Ters hiperbolik fonksiyonlar: logaritmik açık biçim ve temel türevler",
        "examCritical": false,
        "body": "Hiperbolik fonksiyonlar eˣ cinsinden cebirsel olduğundan tersleri de kapalı birer doğal logaritma formülüyle yazılabilir; sinh ve tanh bire birken, çift olan cosh yalnız [0, ∞) dalına kısıtlanarak x ≥ 1 üzerinde arcosh tanımlanır. Bu logaritmik ifadeler sinh y = x veya tanh y = x denklemini eʸ için çözüp eʸ > 0 şartıyla pozitif kökü seçerek elde edilir: arsinh tüm ℝ’de, arcosh [1, ∞)’da, artanh (−1, 1)’de, arcoth ise |x| > 1 bölgesinde tanımlıdır. Temel türevler ters trigonometrik türevlerle işaret kıyaslamasıyla kolayca hatırlanır: arsinh paydasında √(1 + u²), arcosh paydasında √(u² − 1) (sonlu türev için u > 1!) ve artanh paydasında 1 − u² (|u| < 1) bulunur. Hiperbolik–ters hiperbolik bileşkelerde cosh y > 0 olduğundan cosh(arsinh x) = √(1 + x²) ve tanh(arsinh x) = x/√(1 + x²) sadeleştirmeleri sınavda doğrudan işe yarar.",
        "formula": "\\begin{gathered}\\operatorname{arsinh}x=\\ln\\!\\left(x+\\sqrt{x^2+1}\\right),\\quad \\operatorname{arcosh}x=\\ln\\!\\left(x+\\sqrt{x^2-1}\\right)\\ (x\\ge1),\\quad \\operatorname{artanh}x=\\frac12\\ln\\frac{1+x}{1-x}\\ (|x|<1)\\\\ (\\operatorname{arsinh}u)'=\\frac{u'}{\\sqrt{1+u^2}},\\qquad (\\operatorname{arcosh}u)'=\\frac{u'}{\\sqrt{u^2-1}}\\ (u>1),\\qquad (\\operatorname{artanh}u)'=\\frac{u'}{1-u^2}\\ (|u|<1)\\end{gathered}",
        "example": "y = arcosh(2x) için tanım kümesi 2x ≥ 1 ⇒ x ≥ 1/2, türev bölgesi x > 1/2’dir; ayrıca artanh(1/2) logaritmik formülle hemen hesaplanır.",
        "exampleFormula": "\\bigl(\\operatorname{arcosh}(2x)\\bigr)'=\\frac{2}{\\sqrt{4x^2-1}}\\ \\left(x>\\frac12\\right),\\qquad \\operatorname{artanh}\\frac12=\\frac12\\ln\\frac{3/2}{1/2}=\\frac12\\ln 3"
      },
      {
        "section": 6,
        "title": "Altı ters trigonometrik türev: kofunksiyon çiftleri ve |u| mutlak değeri",
        "examCritical": true,
        "body": "Altı ters trigonometrik fonksiyon üç tamamlayıcı (kofunksiyon) çiftine ayrılır: arcsin x + arccos x = π/2 (|x| ≤ 1), arctan x + arccot x = π/2 (x ∈ ℝ) ve arcsec x + arccsc x = π/2 (|x| ≥ 1). Toplam sabit olduğu için her çiftte ikinci fonksiyonun türevi birincinin tam eksisidir; özellikle (0, π) dalındaki arccot u türevi tüm ℝ’de −u′/(1 + u²) olur. arcsec u ve arccsc u fonksiyonları |u| ≥ 1 üzerinde tanımlıdır ve sonlu türevleri |u| > 1 açık bölgesinde geçerlidir. Esas dalda (arcsec ∈ [0, π/2) ∪ (π/2, π]) x ve tan y aynı işareti taşıdığından sec y · tan y = |x|√(x² − 1) > 0 çıkar; bu yüzden paydadaki |u| mutlak değerini atlamak u < −1 tarafında eğimin işaretini ters çevirir.",
        "formula": "\\begin{gathered}(\\operatorname{arccot}u)'=-\\frac{u'}{1+u^2}\\ (u\\in\\mathbb R),\\qquad \\arctan x+\\operatorname{arccot}x=\\frac\\pi2\\\\ (\\operatorname{arcsec}u)'=\\frac{u'}{|u|\\sqrt{u^2-1}},\\qquad (\\operatorname{arccsc}u)'=-\\frac{u'}{|u|\\sqrt{u^2-1}}\\quad(|u|>1)\\end{gathered}",
        "example": "y = arcsec(3x) (|x| > 1/3) türevinde |3x| = 3|x| sadeleşerek |x| kalır; x = −2/3 noktasında mutlak değer sayesinde eğim pozitif çıkar.",
        "exampleFormula": "y'=\\frac{3}{|3x|\\sqrt{9x^2-1}}=\\frac{1}{|x|\\sqrt{9x^2-1}},\\qquad y'\\!\\left(-\\frac23\\right)=\\frac{1}{\\frac23\\sqrt3}=\\frac{\\sqrt3}{2}>0"
      },
      {
        "section": 7,
        "title": "Hiperbolik özdeşlikler, 6 hiperbolik ve 6 ters hiperbolik türev",
        "examCritical": false,
        "body": "Temel hiperbol özdeşliği cosh²x − sinh²x = 1 eşitliğini cosh²x’e böldüğünde 1 − tanh²x = sech²x, sinh²x’e böldüğünde coth²x − 1 = csch²x elde edilir; çift açıda ise sinh(2x) = 2 sinh x cosh x ve cosh(2x) = cosh²x + sinh²x geçerlidir. Altı hiperbolik türevde temiz bir işaret kuralı vardır: ilk üçünün (sinh, cosh, tanh) türevi artı (+), son üçünün (coth, sech, csch) türevi eksi (−) işaretlidir. Altı ters hiperbolik türevde tanım aralıklarını asla birbirine karıştırma: artanh u (|u| < 1, türev > 0) ile arcoth u (|u| > 1, türev < 0) cebirsel olarak aynı u′/(1 − u²) ifadesini ayrık bölgelerde taşır. Son iki ters türev olan arsech u (0 < u < 1) ve arcsch u (u ≠ 0) negatif işaretlidir ve arcsch paydasında yine |u| mutlak değeri zorunludur.",
        "formula": "\\begin{gathered}\\cosh^2x-\\sinh^2x=1,\\quad 1-\\tanh^2x=\\operatorname{sech}^2x,\\quad \\coth^2x-1=\\operatorname{csch}^2x\\\\ (\\coth u)'=-\\operatorname{csch}^2u\\cdot u',\\quad (\\operatorname{sech}u)'=-\\operatorname{sech}u\\tanh u\\cdot u',\\quad (\\operatorname{csch}u)'=-\\operatorname{csch}u\\coth u\\cdot u'\\\\ (\\operatorname{arcoth}u)'=\\frac{u'}{1-u^2}\\ (|u|>1),\\quad (\\operatorname{arsech}u)'=-\\frac{u'}{u\\sqrt{1-u^2}}\\ (0<u<1),\\quad (\\operatorname{arcsch}u)'=-\\frac{u'}{|u|\\sqrt{1+u^2}}\\ (u\\ne0)\\end{gathered}",
        "example": "y = artanh(sin x) (−π/2 < x < π/2) için |sin x| < 1 sağlanır; ayrıca z = arsech(x) için x = 3/5 ∈ (0, 1) noktasındaki türev hesaplanır.",
        "exampleFormula": "\\bigl(\\operatorname{artanh}(\\sin x)\\bigr)'=\\frac{\\cos x}{1-\\sin^2x}=\\sec x,\\qquad z'\\!\\left(\\frac35\\right)=-\\frac{1}{\\frac35\\sqrt{1-\\frac{9}{25}}}=-\\frac{25}{12}"
      },
      {
        "section": 8,
        "title": "Ters trigonometrik cebirsel sadeleştirmeler ve (f⁻¹)″",
        "body": "cos(arcsin x), tan(arccos x) gibi ifadelerde iç açıya θ deyip dik üçgen çiz ve sonucu köklü cebirsel ifadeye çevir; işareti esas dal belirler. Tümleyen toplamlar arcsin u + arccos u = π/2 (−1 ≤ u ≤ 1) ve arctan u + arccot u = π/2 sabit olduğundan türevleri doğrudan 0’dır. Ters fonksiyonun ikinci türevinde (f⁻¹)′(y) = 1/f′(f⁻¹(y)) eşitliği y’ye göre zincir kuralıyla bir kez daha türevlenir; f(a) = b ve f′(a) ≠ 0 için sonuç −f″(a)/[f′(a)]³ olur. Paydadaki küpü ve baştaki eksiyi unutma; f″ değeri b’de değil a’da hesaplanır.",
        "formula": "\\begin{gathered}\\cos(\\arcsin x)=\\sin(\\arccos x)=\\sqrt{1-x^2},\\qquad \\tan(\\arccos x)=\\frac{\\sqrt{1-x^2}}{x}\\ (x\\ne 0)\\\\ f(a)=b,\\ f'(a)\\ne 0\\ \\Longrightarrow\\ (f^{-1})''(b)=-\\frac{f''(a)}{[f'(a)]^3}\\end{gathered}",
        "example": "f(x) = x³ + x için f(1) = 2, f′(1) = 4 ve f″(1) = 6’dır; ters fonksiyonun 2’deki ikinci türevi bu üç değerden bulunur.",
        "exampleFormula": "(f^{-1})''(2)=-\\frac{f''(1)}{[f'(1)]^3}=-\\frac{6}{4^3}=-\\frac{3}{32}"
      }
    ],
    "formulaSheet": [
      {
        "badge": "LN TÜREV KISAYOLU",
        "title": "Sorularda çıkan ln ifadelerini türevden önce parçalama",
        "body": "ln içinde çarpım, bölüm veya kök gördüğünde sakın doğrudan u′/u içinde bölüm kuralı uygulama! Önce logaritmayı toplam–farka aç; ayrıca integral ve türev sorularında çok çıkan üç özel ln türevini tanı.",
        "formulas": [
          "\\frac{d}{dx}\\ln\\!\\left(\\frac{x^3\\sqrt{3x+1}}{(x+2)^4}\\right)=\\frac{d}{dx}\\left(3\\ln x+\\frac12\\ln(3x+1)-4\\ln(x+2)\\right)=\\frac{3}{x}+\\frac{3}{2(3x+1)}-\\frac{4}{x+2}",
          "\\bigl(\\ln|\\sec x+\\tan x|\\bigr)'=\\sec x,\\qquad \\bigl(\\ln|\\csc x-\\cot x|\\bigr)'=\\csc x,\\qquad \\bigl(x\\ln x-x\\bigr)'=\\ln x"
        ]
      },
      {
        "badge": "BİLEŞKE SADELEŞMELERİ",
        "title": "Sorularda kök ve mutlak değer çıkaran özel bileşke türevleri",
        "body": "x arcsin x + √(1 − x²), arcosh(eˣ) ve arsinh(cot x) gibi klasik sınav sorularında terimler birbirini sadeleştirir; kök dışına çıkarken aralığın işaretini (eˣ − e⁻ˣ = 2 sinh x, 0 < x < π’de sin x > 0) kontrol et.",
        "formulas": [
          "\\bigl(x\\arcsin x+\\sqrt{1-x^2}\\bigr)'=\\arcsin x+\\frac{x}{\\sqrt{1-x^2}}-\\frac{x}{\\sqrt{1-x^2}}=\\arcsin x\\quad(|x|<1)",
          "x>0:\\ \\bigl(\\operatorname{arcosh}(e^x)\\bigr)'=\\frac{e^x}{\\sqrt{e^{2x}-1}};\\qquad 0<x<\\pi:\\ \\bigl(\\operatorname{arsinh}(\\cot x)\\bigr)'=\\frac{-\\csc^2 x}{\\sqrt{1+\\cot^2 x}}=-\\csc x"
        ]
      }
    ],
    "examPatterns": [
      {
        "title": "Üs kulesi y = x^(x⁸) ile (xˣ)⁸ ayrımı ve logaritmik türev",
        "when": "Parantezsiz üs kulesi y = x^(x⁸) (x > 0) türevi istendiğinde:",
        "steps": [
          "Üs sağdan sola okunur: y = x^(u(x)) olup u(x) = x⁸’dir (sakın x^(8x) yazma!).",
          "Doğal logaritma al: ln y = x⁸ · ln x.",
          "Çarpım kuralıyla türevle: y′/y = 8x⁷ ln x + x⁸·(1/x) = x⁷(8 ln x + 1); y ile çarp."
        ],
        "formula": "\\ln y=x^8\\ln x\\ \\Longrightarrow\\ \\frac{y'}{y}=8x^7\\ln x+x^7\\ \\Longrightarrow\\ y'=x^{x^8+7}(8\\ln x+1)"
      },
      {
        "title": "Negatif noktada arcsec türevi ve ters hiperbolik tanım kesişimi",
        "when": "f(x) = arcsec(2x) için f′(−1) veya h(x) = arcosh(2x) − artanh(x/2) tanım aralığı sorulduğunda:",
        "steps": [
          "arcsec(2x) için u = 2x, u′ = 2: f′(x) = 2 / (|2x|√(4x² − 1)) = 1 / (|x|√(4x² − 1)); x = −1’de |−1| = +1 olduğundan f′(−1) = 1/√3.",
          "h(x) tanım kümesi için arcosh(2x) ⇒ 2x ≥ 1 ⇒ x ≥ 1/2 ve artanh(x/2) ⇒ |x/2| < 1 ⇒ −2 < x < 2 kesiştirilir: D_h = [1/2, 2).",
          "x = 1/2 ucunda arcosh türevi paydası sıfırlandığı için türevlenebilirlik aralığı açık (1/2, 2) olur."
        ],
        "formula": "D_h=\\left[\\frac12,\\,2\\right),\\qquad D_{h'}=\\left(\\frac12,\\,2\\right),\\qquad h'(x)=\\frac{2}{\\sqrt{4x^2-1}}-\\frac{2}{4-x^2}"
      }
    ],
    "trap": "En sık 5 sınav tuzağı: (1) Ters fonksiyon (f⁻¹)′(b) hesabında f′(b) değil f(a) = b sağlayan a noktasında 1/f′(a) alınır ve f⁻¹ simgesi 1/f demek değildir (arcsin x ≠ 1/sin x = csc x). (2) (aˣ)′ türevinde ln a çarpanını atlamak, ln(u + v)’yi ln u + ln v diye ayırmak ya da ln(x²) yerine 2 ln|x| yazmayıp negatif x’leri kaybetmek puan götürür. (3) xˣ gibi değişken taban–üs ifadelerine kuvvet kuralı (x·x^(x−1)) ya da tek başına üstel kural (xˣ ln x) uygulamak yanlıştır; logaritmik türev sonunda y′/y’yi özgün y ile çarpmayı unutma. (4) arcsec u ve arcsch u türevlerinde paydadaki |u| mutlak değerini atlamak u < 0 bölgesinde işareti ters çevirir; ayrıca arcsin(sin x) = x yalnız [−π/2, π/2] içinde doğrudur. (5) Hiperbolik tarafta (cosh x)′ = +sinh x ve cosh²x − sinh²x = 1 işaretlerini trigonometrik −sin x ve +1 ile karıştırma; artanh (|u| < 1) ile arcoth (|u| > 1) aralıklarını ayır.",
    "traps": [
      "(f⁻¹)′(b) hesabında b sayısını doğrudan f′(b) içine yazmak en sık yapılan hatadır; önce f(a) = b denklemini çözüp f′(a) hesaplanmalıdır!",
      "(x² + 1)^(sin x) ifadesine sin x · (x² + 1)^(sin x − 1) yazmak tamamen yanlıştır; hem taban hem üs değişkense logaritmik türev zorunludur.",
      "arcsec u ve arccsc u türevlerinde paydadaki |u| mutlak değerini unutmak negatif x değerlerinde işareti tersine çevirir.",
      "(cosh x)′ = −sinh x sanma: trigonometrik cos’un aksine hiperbolik cosh’un türevi +sinh x’tir; eksili olanlar coth, sech ve csch’dir."
    ]
  },
  {
    "id": "lhopital-extrema",
    "week": "11–12. Hafta · L’Hôpital, Ekstremum ve ODT",
    "takeaway": "Limitte önce belirsizlik biçimini doğrula: yalnız 0/0 ve ∞/∞ bölümlerinde pay ile paydayı ayrı türevle, kuvvet belirsizliklerinde ln y üzerinden ℓ’yi bulup e^ℓ ile geri dön, döngü veya salınımda yöntem değiştir. Mutlak ekstremumda Ekstremum Değer Teoremi’nin kapalı [a, b] koşulunu kontrol et; iç kritik noktalar (c ∈ D_f olup f′(c) = 0 veya tanımsız) ile uç değerleri, açık/sonsuz aralıkta ise uç limitlerini karşılaştır. Rolle, Lagrange ve Cauchy Ortalama Değer Teoremleri’nde süreklilik ve türevlenebilirlik şartlarını açıkça yazarak eşitsizlik, sabitlik ve ADT + Rolle tek kök kanıtlarını kur.",
    "overview": [
      "Bu modül belirsiz limitlerin genel çözümü olan L’Hôpital kuralı ile diferansiyel hesabın en derin teorik direği olan Rolle / Ortalama Değer Teoremini (ODT) ve kapalı aralık / uygulamalı optimizasyon problemlerini kapsar.",
      "Sorularda L’Hôpital genellikle ln, eˣ ve trigonometrik fonksiyonların fark/kuvvet kombinasyonlarıyla (1^∞, 0⁰, ∞⁰, 1/ln x − 1/(x−1)) gelir; ODT ise “denklemin tam 1 reel kökü olduğunu gösterin” ve “ln / sin eşitsizliğini kanıtlayın” klasik ispat sorularının anahtarıdır."
    ],
    "points": [
      {
        "section": 0,
        "title": "L’Hôpital Kuralı, temel türevler ve hazır limitler",
        "examCritical": true,
        "body": "L’Hôpital kuralı yalnızca 0/0 veya ±∞/±∞ bölüm biçimlerinde, a’nın delinmiş komşuluğunda f ile g türevlenebilir ve g′(x) ≠ 0 iken uygulanır; x → a, x → a± ve x → ±∞ yaklaşımlarının hepsinde geçerlidir. Bölümün türevi (f/g)′ değil, pay ve paydanın ayrı türevlerinin oranı f′(x)/g′(x) yazılır; kural her tekrarlandığında biçimin hâlâ 0/0 veya ∞/∞ olduğu yeniden doğrulanmalıdır. Biçim belirli olduğunda (örneğin 1/2 veya 5/0) kural durdurulur; sonlu bir limit verilip payda 0’a gidiyorsa parametre bulma sorularında önce payın da 0 olması şartı kurulur. Uygulamada en sık gereken türevler (eˣ)′ = eˣ, (eᵘ)′ = eᵘ·u′, (aᵘ)′ = aᵘ ln(a)·u′, (ln u)′ = u′/u ve (arctan u)′ = u′/(1 + u²)’dir; büyüme hiyerarşisi (ln x ≪ xᵖ ≪ aˣ ≪ xˣ) ve (eˣ − 1)/x → 1, ln(1 + x)/x → 1, (1 − cos x)/x² → 1/2 gibi hazır limitler işlemi hızlandırır.",
        "formula": "\\begin{gathered}\\lim\\frac{f(x)}{g(x)}\\overset{0/0\\ \\text{veya}\\ \\infty/\\infty}{=}\\lim\\frac{f'(x)}{g'(x)}\\quad(g'\\ne 0,\\ \\text{sağ taraf varsa})\\\\ \\lim_{x\\to 0}\\frac{e^x-1}{x}=1,\\quad \\lim_{x\\to 0}\\frac{\\ln(1+x)}{x}=1,\\quad \\lim_{x\\to 0}\\frac{1-\\cos x}{x^2}=\\frac12\\\\ x\\to\\infty:\\ \\ln x\\ll x^p\\ll a^x\\ll x^x\\quad(p>0,\\ a>1)\\end{gathered}",
        "example": "x → 0 için (eˣ − 1 − x)/x² limiti 0/0 biçimindedir; her adımda 0/0 doğrulanarak iki kez L’Hôpital uygulanır ve (eˣ)′ = eˣ kullanılır.",
        "exampleFormula": "\\lim_{x\\to 0}\\frac{e^x-1-x}{x^2}\\overset{\\text{L’H }(0/0)}{=}\\lim_{x\\to 0}\\frac{e^x-1}{2x}\\overset{\\text{L’H }(0/0)}{=}\\lim_{x\\to 0}\\frac{e^x}{2}=\\frac12"
      },
      {
        "section": 1,
        "title": "Yedi belirsizlik türünü bölüme çevir, e^ℓ dönüşünü unutma",
        "examCritical": true,
        "body": "Yedi belirsizlik biçimi 0/0, ∞/∞, 0·∞, ∞ − ∞, 1^∞, 0⁰ ve ∞⁰’dır; ilk ikisi dışındakiler L’Hôpital öncesi uygun bir bölüme dönüştürülür. 0·∞ çarpımında f·g = f/(1/g) seçilirken türevi sadeleşen terim pay kısmında bırakılır: ln x pay kısmında kalır, xᵖ paydaya x⁻ᵖ olarak indirilir, e⁻ˣ ise paydaya eˣ biçiminde alınır. ∞ − ∞ farkında kesirlerde ortak payda eşitlenir, köklü farklarda eşlenikle çarpılır ya da baskın terim parantezine alınır. Pozitif tabanlı 1^∞, 0⁰ ve ∞⁰ kuvvet belirsizliklerinde y = u^v için ln y = v·ln u limiti ℓ hesaplanır ve üstel fonksiyonun sürekliliğiyle son cevap y → e^ℓ olarak yazılır (ℓ = −∞ ise 0, ℓ = +∞ ise +∞). Buna karşılık 0^∞ = 0, ∞^∞ = ∞, 0^(−∞) = ∞, ∞ + ∞ = ∞ ve c/0 (c ≠ 0, işaret incelemesiyle ±∞) belirsiz değildir; bunlara L’Hôpital uygulanmaz.",
        "formula": "\\begin{gathered}0\\cdot\\infty:\\ fg=\\frac{f}{1/g};\\qquad \\infty-\\infty:\\ \\text{ortak payda / eşlenik}\\\\ y=u^v>0:\\ \\ln y=v\\ln u\\to\\ell\\ \\Longrightarrow\\ y\\to e^{\\ell}\\\\ \\lim_{x\\to\\infty}\\left(1+\\frac ax\\right)^{bx}=e^{ab},\\quad \\lim_{x\\to 0^+}x^x=1,\\quad \\lim_{x\\to\\infty}x^{1/x}=1\\end{gathered}",
        "example": "x → 0⁺ için xˣ limiti 0⁰ belirsizliğidir; y = xˣ yazılıp ln y = x ln x ifadesinde ln x pay kısmında bırakılır, 1/x paydaya indirilir ve en sonda e⁰ = 1 dönüşü yapılır.",
        "exampleFormula": "\\lim_{x\\to 0^+}\\ln y=\\lim_{x\\to 0^+}\\frac{\\ln x}{1/x}\\overset{\\text{L’H }(-\\infty/\\infty)}{=}\\lim_{x\\to 0^+}\\frac{1/x}{-1/x^2}=\\lim_{x\\to 0^+}(-x)=0\\ \\Longrightarrow\\ \\lim_{x\\to 0^+}x^x=e^0=1"
      },
      {
        "section": 2,
        "title": "Kritik noktalar (c ∈ D_f), Kapalı Aralık Yöntemi ve Ekstremum Değer Teoremi",
        "examCritical": false,
        "body": "Fermat Teoremi’ne göre f, iç bir c noktasında yerel ekstremuma sahipse ve orada türevlenebilirse f′(c) = 0 olmak zorundadır; ancak tersi doğru değildir (f(x) = x³ için f′(0) = 0 ama 0 ekstremum değildir). Kritik nokta, f’nin tanım kümesinde bulunup (c ∈ D_f) f′(c) = 0 yapan veya f′(c)’nin tanımsız olduğu noktadır: |x|’in köşesi ve x^(2/3)’ün sivri ucu kritik sayıdır, fakat 1/x için x = 0 gibi tanım dışı payda kökleri kritik nokta DEĞİLDİR. Kapalı ve sınırlı [a, b] aralığında sürekli bir fonksiyonun mutlak maksimum ve minimumu, (a, b) içindeki tüm kritik noktalar ile uç noktalar {a, b} birleştirilip f değerleri doğrudan karşılaştırılarak bulunur. Yerel ekstremum yalnız yakın çevreyle kıyaslanırken mutlak ekstremum tüm tanım aralığındaki en büyük ve en küçük değerdir; aralık dışındaki kritik noktalar listeye alınmaz. Ekstremum Değer Teoremi (EDT), kapalı ve sınırlı [a, b] aralığında sürekli her fonksiyonun mutlak maksimum ve minimumunu aldığını garanti eder; koşullardan biri bozulursa garanti kalkar (açık (0, 1) aralığında f(x) = x ekstremum almaz). Açık veya sonsuz aralıkta kritik değerleri uçlardaki limitlerle karşılaştır; yalnız limitle yaklaşılan, hiçbir noktada alınmayan değer mutlak ekstremum sayılmaz.",
        "formula": "\\begin{gathered}c\\in D_f\\ \\text{kritik}\\iff f'(c)=0\\ \\text{veya}\\ f'(c)\\ \\text{tanımsız}\\\\ A=\\{a,b\\}\\cup\\{c\\in(a,b):c\\text{ kritik}\\},\\qquad \\max_{[a,b]}f=\\max_{x\\in A}f(x),\\quad \\min_{[a,b]}f=\\min_{x\\in A}f(x)\\end{gathered}",
        "example": "f(x) = x^(2/3)(x − 5) = x^(5/3) − 5x^(2/3) için [−1, 4] aralığında f′(x) = 5(x − 2)/(3∛x) olur; hem f′ = 0 veren x = 2 hem de türevin tanımsız ama f’nin tanımlı olduğu x = 0 kritik sayıdır.",
        "exampleFormula": "f(-1)=-6,\\quad f(0)=0,\\quad f(2)=-3\\sqrt[3]{4},\\quad f(4)=-\\sqrt[3]{16}\\ \\Longrightarrow\\ \\max=f(0)=0,\\ \\min=f(-1)=-6"
      },
      {
        "section": 3,
        "title": "Rolle, Lagrange ODT ve Cauchy ODT: varsayım kontrolü şart",
        "examCritical": false,
        "body": "Rolle Teoremi, f ∈ C[a, b], (a, b)’de türevlenebilirlik ve f(a) = f(b) koşullarının üçü birden sağlandığında (a, b) içinde f′(c) = 0 olan en az bir c garanti eder; |x| fonksiyonunda 0’da türev olmadığından [−1, 1] üzerinde uygulanamaz. Lagrange Ortalama Değer Teoremi (ODT), yalnızca ilk iki koşulla (a, b) içinde teğet eğiminin kesen eğimine eşit olduğu bir c verir: f′(c) = [f(b) − f(a)]/(b − a); 1/x gibi [−1, 1]’de süreksiz fonksiyonlarda geçersizdir. Cauchy Genelleştirilmiş ODT, f, g ∈ C[a, b] için (a, b)’de türevlenebilirlik ve g′(x) ≠ 0 altında [f(b) − f(a)]/[g(b) − g(a)] = f′(c)/g′(c) eşitliğini kurar. Rolle’nin ardışık uygulanması kök sayısını üstten sınırlar: f′’nin en çok k farklı kökü varsa f’nin en çok k + 1 kökü olabilir. Denklem çözülüp c bulunduğunda gerçekten açık aralık (a, b) içinde kaldığı kontrol edilmelidir.",
        "formula": "\\begin{gathered}\\text{Rolle: }f\\in C[a,b],\\ (a,b)\\text{’de türevli},\\ f(a)=f(b)\\Rightarrow \\exists\\,c\\in(a,b):f'(c)=0\\\\ \\text{Lagrange: }f'(c)=\\frac{f(b)-f(a)}{b-a},\\qquad \\text{Cauchy: }\\frac{f'(c)}{g'(c)}=\\frac{f(b)-f(a)}{g(b)-g(a)}\\end{gathered}",
        "example": "f(x) = x³ − x polinomu [0, 2]’de sürekli ve (0, 2)’de türevlenebilir olduğundan ODT ortalama eğimi (6 − 0)/2 = 3’ü verir; bulunan iki kökten yalnız pozitif olanı (0, 2) içindedir.",
        "exampleFormula": "3c^2-1=\\frac{f(2)-f(0)}{2-0}=3\\ \\Longrightarrow\\ c=\\pm\\frac{2}{\\sqrt3}\\ \\Longrightarrow\\ c=\\frac{2}{\\sqrt3}\\in(0,2)"
      },
      {
        "section": 4,
        "title": "Artış–azalış, beş adımlı optimizasyon ve tek kritik nokta testi",
        "examCritical": false,
        "body": "ODT sonucu olarak bir I aralığında f′(x) > 0 ise f kesin artan, f′(x) < 0 ise kesin azalandır; ancak 1/x gibi bağlantısız aralıklar birleşim olarak değil ayrı ayrı yazılır. Optimizasyon problemleri beş adımda kurulur: (1) şekil çizip değişkenleri ve amaç fonksiyonunu adlandır, (2) kısıt denkleminden bir değişkeni çekip tek değişkene in, (3) izinli fiziksel aralığı I belirle, (4) kritik noktaları bul, (5) uç değerler veya türev işaretiyle ekstremumu kanıtla. Açık veya sonsuz bir I aralığında tek bir kritik nokta c bulunuyorsa Tek Kritik Nokta Global Ekstremum Testi kullanılır: f′ solda (+), sağda (−) ise f(c) doğrudan mutlak maksimumdur; tersi (− → +) ise mutlak minimumdur. Uzaklık problemlerinde kökten kurtulmak için d yerine d² fonksiyonunu en küçüklemek aynı kritik x noktasını verir; dikdörtgen, silindir, koni ve küre formülleri kısıt kurarken hazır tutulmalıdır.",
        "formula": "\\begin{gathered}I\\text{’de tek kritik }c:\\ Q'>0\\ (x<c),\\ Q'<0\\ (x>c)\\Rightarrow \\max_I Q=Q(c)\\\\ V_{\\text{silindir}}=\\pi r^2 h,\\quad A_{\\text{silindir}}=2\\pi r^2+2\\pi rh,\\quad V_{\\text{koni}}=\\frac13\\pi r^2 h,\\quad V_{\\text{küre}}=\\frac43\\pi r^3\\end{gathered}",
        "example": "Hacmi V = 8π olan üstü açık silindirik kutuda h = 8/r² kısıtıyla alan A(r) = πr² + 16π/r (r > 0) olur; tek kritik nokta r = 2’de A′ işareti − → + geçtiğinden mutlak minimum alan 12π’dir.",
        "exampleFormula": "A'(r)=2\\pi r-\\frac{16\\pi}{r^2}=\\frac{2\\pi(r^3-8)}{r^2}=0\\ \\Rightarrow\\ r=2,\\ h=2,\\quad A_{\\min}=A(2)=12\\pi"
      },
      {
        "section": 5,
        "title": "L’Hôpital sonuç vermezse yöntem değiştir: salınım ve döngü",
        "examCritical": false,
        "body": "L’Hôpital tek yönlü bir teoremdir: türevler oranının limiti varsa özgün limit ona eşittir, ama lim f′/g′ yoksa bu durum özgün limitin olmadığı anlamına GELMEZ (lim f′/g′ yok ⇏ lim f/g yok). Üç klasik başarısızlık türü görülür: (1) salınım — (x + sin x)/x limitinde türev oranı 1 + cos x salınır, (2) sonsuz döngü — √(x² + 1)/x ile (eˣ + e⁻ˣ)/(eˣ − e⁻ˣ) iki adımda kendisine geri döner, (3) karmaşıklaşma — her türev ifadeyi daha ağır hâle getirir. Bu durumda türev almada ısrar etmeyip yöntemi değiştir: köklü ve rasyonel ifadelerde baskın terime böl (x → −∞ iken √(x²) = |x| = −x işaretini koru), üstel oranlarda eˣ’e böl, sin/cos salınımında ifadeyi ayırıp Sıkıştırma Teoremi veya bilinen limit çarpanlarını kullan.",
        "formula": "\\begin{gathered}\\lim\\frac{f'}{g'}\\ \\text{yok}\\ \\not\\Rightarrow\\ \\lim\\frac fg\\ \\text{yok};\\qquad \\sqrt{x^2}=|x|=\\begin{cases}x,&x\\ge 0\\\\ -x,&x<0\\end{cases}\\\\ \\frac{x+\\sin x}{x}=1+\\frac{\\sin x}{x}\\xrightarrow{x\\to\\infty}1,\\qquad \\frac{e^x+e^{-x}}{e^x-e^{-x}}=\\frac{1+e^{-2x}}{1-e^{-2x}}\\xrightarrow{x\\to+\\infty}1\\end{gathered}",
        "example": "x → −∞ için √(x² + 1)/x limitinde L’Hôpital iki adımda başa dönüp döngüye girer; kökten √(x²) = |x| = −x çıkarılarak limit tek adımda −1 bulunur.",
        "exampleFormula": "\\lim_{x\\to -\\infty}\\frac{\\sqrt{x^2+1}}{x}=\\lim_{x\\to -\\infty}\\frac{|x|\\sqrt{1+1/x^2}}{x}=\\lim_{x\\to -\\infty}\\frac{-x\\sqrt{1+1/x^2}}{x}=-1"
      },
      {
        "section": 6,
        "title": "Cauchy ODT, ODT sonuçları, klasik eşitsizlikler ve ADT + Rolle tek kök şablonu",
        "examCritical": true,
        "body": "Cauchy ODT, g′ ≠ 0 iken iki fonksiyonun artış oranını [f(b) − f(a)]/[g(b) − g(a)] = f′(c)/g′(c) biçiminde tek bir c ile verir; g(x) = x alınırsa Lagrange ODT’ye döner. Bağlantılı bir I aralığında ODT dört temel sonuç verir: f′ ≡ 0 ise f sabittir (x ≠ 0 gibi bağlantısız kümede her parçada farklı sabit olabilir), f′ = g′ ise f = g + C (özdeşlik kanıtında C bir noktada bulunur), f′ > 0 ise f kesin artandır ve m ≤ f′ ≤ M ise m(b − a) ≤ f(b) − f(a) ≤ M(b − a) (Lipschitz sınırı) sağlanır. Eşitsizlik ispatlarında f(b) − f(a) = f′(c)(b − a) yazılıp c’yi hesaplamaya çalışmadan c ∈ (a, b) üzerinden f′(c) alttan ve üstten sınırlanır. Bu fikirle eˣ > 1 + x (x ≠ 0), x/(1 + x) < ln(1 + x) < x (x > 0), √(1 + x) < 1 + x/2 (x > 0), |sin b − sin a| ≤ |b − a| ve |arctan b − arctan a| ≤ |b − a| birkaç satırda kanıtlanır. “Tam olarak 1 reel kök vardır” sorularında önce Ara Değer Teoremi (ADT) ile işaret değişimi bulup varlığı, sonra iki kök varsayıp Rolle + f′ ≠ 0 çelişkisiyle tekliği kanıtla.",
        "formula": "\\begin{gathered}m\\le f'(x)\\le M\\ \\Longrightarrow\\ m(b-a)\\le f(b)-f(a)\\le M(b-a)\\\\ \\frac{x}{1+x}<\\ln(1+x)<x\\ (x>0),\\qquad e^x>1+x\\ (x\\ne 0),\\qquad |\\sin b-\\sin a|\\le|b-a|\\end{gathered}",
        "example": "x > 0 için f(t) = ln(1 + t) fonksiyonuna [0, x] üzerinde ODT uygulanınca 0 < c < x olmak üzere ln(1 + x) = x/(1 + c) elde edilir; 1 < 1 + c < 1 + x sınırı iki yönlü eşitsizliği verir.",
        "exampleFormula": "\\frac{\\ln(1+x)-\\ln 1}{x-0}=\\frac{1}{1+c}\\ (0<c<x)\\ \\Longrightarrow\\ \\frac{1}{1+x}<\\frac{\\ln(1+x)}{x}<1\\ \\Longrightarrow\\ \\frac{x}{1+x}<\\ln(1+x)<x"
      }
    ],
    "formulaSheet": [
      {
        "badge": "BÜYÜME HIZI & L’HÔPİTAL",
        "title": "Sorularda çıkan ln – polinom – üstel büyüme sırası ve hazır limitler",
        "body": "x → +∞ iken her üstel fonksiyon (a > 1) her polinomu, her pozitif dereceli polinom da ln x’in her kuvvetini ezer. x → 0 civarında ise Taylor/L’Hôpital fark dereceleri şık kontrolünde büyük hız sağlar.",
        "formulas": [
          "p,k>0,\\ a>1:\\quad \\lim_{x\\to+\\infty}\\frac{(\\ln x)^k}{x^p}=0,\\qquad \\lim_{x\\to+\\infty}\\frac{x^p}{a^x}=0,\\qquad \\lim_{x\\to 0^+}x^p\\ln x=0,\\qquad \\lim_{x\\to 0^+}x^x=1",
          "\\lim_{x\\to 0}\\frac{x-\\sin x}{x^3}=\\frac16,\\qquad \\lim_{x\\to 0}\\frac{\\tan x-x}{x^3}=\\frac13,\\qquad \\lim_{x\\to 0}\\frac{\\ln(1+x)-\\sin x}{x^2}=-\\frac12"
        ]
      },
      {
        "badge": "1^∞ KALIP FORMÜLÜ",
        "title": "1^∞ belirsizliklerinde hem tam çözüm hem 3 saniyelik kontrol",
        "body": "u(x) → 1 ve v(x) → ±∞ iken ln(u) = ln(1 + (u − 1)) ≈ u − 1 olduğundan v · ln u limiti doğrudan v · (u − 1) limitiyle aynı sonucu verir; klasik sınavda ln y adımlarını yazıp bu kuralla sağlamasını yap.",
        "formulas": [
          "u(x)\\to 1,\\ v(x)\\to\\pm\\infty:\\quad \\lim u(x)^{v(x)}=\\exp\\!\\Bigl(\\lim v(x)\\ln u(x)\\Bigr)=\\exp\\!\\Bigl(\\lim v(x)\\bigl(u(x)-1\\bigr)\\Bigr)",
          "\\lim_{x\\to 0^+}(\\cos x+2x)^{1/x}=\\exp\\!\\left(\\lim_{x\\to 0^+}\\frac{\\ln(\\cos x+2x)}{x}\\right)=\\exp\\!\\left(\\lim_{x\\to 0^+}\\frac{-\\sin x+2}{\\cos x+2x}\\right)=e^2"
        ]
      }
    ],
    "examPatterns": [
      {
        "title": "Logaritmalı ∞ − ∞ farkı: lim[x→1] [1/ln x − 1/(x − 1)]",
        "when": "İki kesrin farkı aynı noktada ∞ − ∞ üretiyorsa:",
        "steps": [
          "Ortak paydada birleştir: [x − 1 − ln x] / [(x − 1) ln x] kesri x → 1’de 0/0 olur.",
          "1. L’Hôpital: pay 1 − 1/x = (x − 1)/x, payda ln x + (x − 1)/x = (x ln x + x − 1)/x ⇒ (x − 1)/(x ln x + x − 1) yine 0/0!",
          "2. L’Hôpital: pay türevi 1, payda türevi ln x + 1 + 1 = ln x + 2 → 0 + 2 = 2; sonuç 1/2."
        ],
        "formula": "\\lim_{x\\to 1}\\frac{x-1-\\ln x}{(x-1)\\ln x}=\\lim_{x\\to 1}\\frac{x-1}{x\\ln x+x-1}\\stackrel{\\text{L’H}}{=}\\lim_{x\\to 1}\\frac{1}{\\ln x+2}=\\frac12"
      },
      {
        "title": "Türevsiz kritik nokta içeren mutlak ekstremum: f(x) = 3x^(2/3) − 2x, [−1, 2]",
        "when": "Kesirli üs veya mutlak değer içeren fonksiyonun kapalı aralıkta mutlak uçları sorulduğunda:",
        "steps": [
          "Türevi al: f′(x) = 2x^(−1/3) − 2 = 2(1 − x^(1/3)) / x^(1/3).",
          "İç kritik noktaların İKİ türünü de yaz: f′(x) = 0 ⇒ x = 1 VE f′ tanımsız ⇒ x = 0 (sivri uç, f(0) tanımlı!).",
          "Tüm adaylarda f değerini karşılaştır: f(−1) = 5 (mutlak max), f(0) = 0 (mutlak min), f(1) = 1, f(2) = 3∛4 − 4 ≈ 0,76."
        ],
        "formula": "A=\\{-1,\\,0,\\,1,\\,2\\}:\\quad f(-1)=5\\ (\\text{max}),\\quad f(0)=0\\ (\\text{min}),\\quad f(1)=1,\\quad f(2)=3\\sqrt[3]{4}-4"
      }
    ],
    "trap": "L’Hôpital’de pay ve paydayı ayrı türevlemek yerine bölüm türevi (f/g)′ almak, biçim belirli (1/2 veya c/0) olduktan sonra kurala devam etmek ya da türev oranı salınıp döngüye girince “limit yoktur” demek en sık puan kaybıdır. Kuvvet belirsizliklerinde 1^∞ = 1 sanma, 0^∞ = 0 gibi belirsiz olmayan biçimlere L’Hôpital uygulama ve ln y = v ln u limiti ℓ bulunduktan sonra en sonda e^ℓ ile geri dönmeyi asla unutma. Ekstremumda 1/x için x = 0 gibi tanım dışı noktaları kritik sayı yazma, kapalı [a, b]’de türevsiz iç noktalar ile uçları atlama, açık/sonsuz aralıkta ise yaklaşılan ama alınmayan uç limitini ekstremum sayma. Rolle/ODT sorularında [a, b] süreklilik ve (a, b) türevlenebilirlik şartlarını kontrol etmeden (|x| veya 1/x gibi) işlem yapma, f′ ≡ 0 ⇒ sabit sonucunu x ≠ 0 gibi bağlantısız kümelerde kullanma ve tek kök ispatında ADT’nin yanına Rolle teklik adımını mutlaka ekle.",
    "traps": [
      "0/0 veya ∞/∞ olmadığını kontrol etmeden L’Hôpital uygulamak (ör. x → 0’da cos x / x kesrine (−sin x)/1 = 0 yazmak) soruyu tamamen sıfırlar!",
      "ln y = v ln u dönüşümüyle ℓ limitini bulduktan sonra heyecanla cevabı ℓ bırakma; aranan limit ln y değil y = e^ℓ değeridir!",
      "f(x) = 1 − x^(2/3) için [−1, 1] aralığında f(−1) = f(1) = 0 olmasına rağmen Rolle uygulanamaz; çünkü x = 0 iç noktasında türev yoktur.",
      "0 · ∞ biçimindeki x ln x limitinde x’i bırakıp ln x’i 1/(1/ln x) diye paydaya indirmek ifadeyi daha da karmaşıklaştırır; her zaman cebirsel çarpanı paydaya indir."
    ]
  },
  {
    "id": "curve-analysis",
    "week": "13–15. Hafta · Eğri Çizimi ve Asimptotlar",
    "takeaway": "Eğri çizimi bir yapbozdur: önce tanım kümesini, simetriyi, eksen kesişimlerini ve asimptotları (düşey, yatay, eğik — sağ ve sol sonsuz ayrı) kurarak iskeleti sabitle. Ardından f′ işaret tablosuyla artış–azalış ve yerel ekstremumları, f″ işaret tablosuyla konkavlık (∪/∩) ve gerçek büküm noktalarını belirle; tüm nokta ordinatlarını türevden değil özgün f(x)’ten hesapla. Üstel, logaritmik ve köklü fonksiyonlarda eˣ > 0, (e⁻ˣ)′ = −e⁻ˣ, √(x²) = |x| kurallarını ve tanım dışı noktaların ne ekstremum ne de büküm olamayacağını her adımda koru.",
    "overview": [
      "Dönemin final sentez modülü olan Eğri Çizimi; tanım kümesi, limit/asimptotlar, birinci türev (monotonluk ve yerel ekstremumlar) ile ikinci türev (konkavlık ve büküm noktaları) bilgilerini tek bir kusursuz grafikte birleştirir.",
      "Final sınavında polinom ve rasyonel eğrilerin (özellikle eğik asimptotlu P(x)/Q(x) kesirlerinin) yanında ln x / x, ln x / √x, x e^(1/x), e^(−x²/2) ve kesirli üslü x − 3x^(1/3) eğrilerinin tam analizi klasik çok puanlı soru tipidir."
    ],
    "points": [
      {
        "section": 0,
        "title": "Birinci türev testi, işaret tablosu ve türevsiz kritik noktalar",
        "examCritical": true,
        "body": "İşaret tablosuna yalnız f′(c) = 0 yapan durağan noktaları değil, c ∈ D_f olup f′(c)’nin tanımsız olduğu kritik noktaları ve tanım dışı noktaları (çift çizgiyle) birlikte yerleştir. Tanım dışı bir noktada f′ işareti değişse bile fonksiyon orada tanımlı olmadığından yerel ekstremum oluşmaz (örneğin 1/x veya x³/(x + 1)²’de düşey asimptot). Çarpanlarına ayrılmış f′ ifadesinde eᵘ > 0, (x − a)² ≥ 0 veya x² + 1 > 0 gibi daima pozitif çarpanlar işareti değiştirmez; tek katlı köklerde işaret döner, çift katlı köklerde korunur ve ekstremum çıkmaz. f′(c) tanımsız ama f sürekli iken tek taraflı türevler sonlu ve farklıysa köşe/kırılma (|x|), zıt işaretli ±∞ ise sivri uç/cusp (x^(2/3)’te yerel min), aynı işaretli +∞ veya −∞ ise düşey teğet oluşur ve ekstremum yoktur (x^(1/3)). Üstel ve logaritmik fonksiyonlarda (eˣ)′ = eˣ, (e⁻ˣ)′ = −e⁻ˣ ve (ln x)′ = 1/x kurallarıyla f′’yi ortak eᵘ çarpanına almak işaret tablosunu tek adımda sadeleştirir.",
        "formula": "\\begin{gathered}f':+\\to-\\Rightarrow\\text{yerel maks},\\quad f':-\\to+\\Rightarrow\\text{yerel min}\\quad(f\\text{ sürekli},\\ c\\in D_f)\\\\ (x-r)^m:\\ m\\text{ tek}\\Rightarrow\\text{işaret değişir},\\quad m\\text{ çift veya }e^u>0\\Rightarrow\\text{korunur}\\\\ x^{2/3}:\\ f'\\to\\mp\\infty\\ (\\text{sivri uç, min}),\\qquad x^{1/3}:\\ f'\\to+\\infty\\ (\\text{düşey teğet, uç yok})\\end{gathered}",
        "example": "f(x) = x e⁻ˣ ve g(x) = x^(2/3) − x^(5/3) için yerel ekstremumları bul. İlkinde e⁻ˣ > 0 işareti etkilemez, (1 − x) yalnız x = 1’de (+) → (−) döndürür; ikincisinde x = 0’da g′ tanımsız (sivri uç, − → +) ve x = 2/5’te g′ = 0 (+ → −) olduğundan iki yerel ekstremum vardır.",
        "exampleFormula": "\\begin{gathered}(xe^{-x})'=e^{-x}(1-x):\\ \\text{yerel/mutlak maks }\\left(1,\\frac{1}{e}\\right)\\\\ (x^{2/3}-x^{5/3})'=\\frac{2-5x}{3x^{1/3}}:\\ \\text{yerel min }(0,0)\\text{ (sivri uç)},\\ \\text{yerel maks }x=\\frac{2}{5}\\end{gathered}"
      },
      {
        "section": 1,
        "title": "Konkavlık yönü ve gerçek büküm noktasının iki zorunlu şartı",
        "examCritical": true,
        "body": "Bir aralıkta f″ > 0 ise f′ artandır ve grafik yukarı konkav (∪, kâse) biçimindedir; teğetler eğrinin altında kalır. f″ < 0 ise f′ azalandır ve grafik aşağı konkav (∩, kubbe) biçimindedir; teğetler eğrinin üstünde kalır. Bu okların tersi tam doğru değildir: x⁴ her yerde yukarı konkavdır ama f″(0) = 0’dır. Bir (c, f(c)) noktasının gerçek büküm (enfleksiyon) noktası olması için iki şart birlikte sağlanmalıdır: (1) f, c noktasında tanımlı ve sürekli olmalı; (2) f″, c’nin iki yanında işaret değiştirmelidir. Bu yüzden f″(c) = 0 olmak tek başına büküm vermez (f(x) = x⁴ için f″(0) = 0 ama her iki yanda f″ = 12x² > 0 olduğundan büküm yoktur); tersine f″(c) tanımsız iken de büküm oluşabilir (f(x) = x^(1/3) için f″(0) yok ama işaret + → − değişir ve f sürekli olduğundan (0, 0) düşey teğetli bükümdür). Tanım dışı düşey asimptotlarda (örneğin 1/x’te x = 0) f″ işaret değiştirse bile nokta eğri üzerinde olmadığı için kesinlikle büküm noktası değildir.",
        "formula": "\\begin{gathered}f''>0\\Rightarrow f'\\uparrow\\ (\\cup,\\ \\text{teğet altta}),\\qquad f''<0\\Rightarrow f'\\downarrow\\ (\\cap,\\ \\text{teğet üstte})\\\\ (c,f(c))\\text{ büküm}\\iff f\\ c\\text{’de sürekli}\\ \\wedge\\ f''\\ c\\text{’de işaret değiştirir}\\\\ x^4:\\ f''(0)=0\\ (\\text{büküm yok}),\\quad x^{1/3}:\\ f''(0)\\text{ yok (büküm var)},\\quad \\frac{1}{x}:\\ 0\\notin D_f\\ (\\text{büküm yok})\\end{gathered}",
        "example": "f(x) = x e⁻ˣ fonksiyonunun konkavlığını ve büküm noktasını bul. f′(x) = (1 − x)e⁻ˣ’ten f″(x) = (x − 2)e⁻ˣ gelir; e⁻ˣ > 0 olduğundan işaret yalnız x = 2’de (−) → (+) değişir ve y değeri özgün f’den f(2) = 2/e² olarak okunur.",
        "exampleFormula": "f''(x)=(x-2)e^{-x}:\\quad (-\\infty,2)\\ \\cap,\\ \\ (2,\\infty)\\ \\cup\\ \\Longrightarrow\\ \\text{büküm }\\left(2,\\frac{2}{e^2}\\right)"
      },
      {
        "section": 2,
        "title": "İkinci türev testi, kararsızlık ve birinci testle seçim stratejisi",
        "examCritical": false,
        "body": "İkinci türev testi yalnızca durağan noktalarda (f′(c) = 0 ve c çevresinde f″ sürekli iken) uygulanır: f″(c) > 0 ise eğri yatay teğette yukarı bükülerek yerel minimum, f″(c) < 0 ise aşağı bükülerek yerel maksimum verir. f″(c) = 0 çıktığında test kararsızdır ve kesinlikle “ekstremum yok” anlamına gelmez: x⁴ yerel minimum, −x⁴ yerel maksimum, x³ ise ekstremumsuz büküm verdiği hâlde üçünde de f′(0) = f″(0) = 0’dır. f′(c) tanımsız olan köşe veya sivri uçlarda (|x|, x^(2/3)) ikinci türev testi hiç uygulanamaz; hem bu durumlarda hem de f″(c) = 0 kararsızlığında birinci türev testine dönülür. Sınavda test seçimi zaman kazandırır: f″’yi almanın uzadığı rasyonel ve köklü fonksiyonlarda birinci türev işaret tablosu daha hızlıdır; polinom, trigonometrik, üstel (x e⁻ˣ, eˣ − kx) ve parametreli optimizasyon sorularında ise ikinci türev testi tek sayısal kontrolle anında karar verir.",
        "formula": "\\begin{gathered}f'(c)=0:\\quad f''(c)>0\\Rightarrow\\text{yerel min},\\qquad f''(c)<0\\Rightarrow\\text{yerel maks},\\qquad f''(c)=0\\Rightarrow\\text{kararsız}\\\\ x^4\\ (\\text{min}),\\quad -x^4\\ (\\text{maks}),\\quad x^3\\ (\\text{uç yok}):\\quad f'(0)=f''(0)=0\\end{gathered}",
        "example": "f(x) = x⁴ − 4x³ için durağan noktalar f′(x) = 4x²(x − 3) = 0’dan x = 0 ve x = 3’tür. İkinci türev f″(x) = 12x² − 24x; x = 3’te anında yerel minimum verir, x = 0’da kararsız kalınca birinci türev iki yanda da negatif olduğundan ekstremum olmadığı görülür.",
        "exampleFormula": "f''(3)=36>0\\Rightarrow\\text{yerel min }(3,-27);\\qquad f''(0)=0\\ (\\text{kararsız})\\xrightarrow{x\\approx 0:\\ f'<0\\text{ (iki yanda)}}\\text{ekstremum yok}"
      },
      {
        "section": 3,
        "title": "Düşey, yatay ve eğik asimptotlar: delik ayrımı ve iki uç kontrolü",
        "examCritical": true,
        "body": "Düşey asimptot x = a, en az bir tek taraflı limitin ±∞ olmasıdır: rasyonel ifadelerde önce ortak çarpanları sadeleştir (sadeleşen kök deliktir, kalan payda kökü düşey asimptottur); ln(g(x))’te g(x) → 0⁺ sınırları ve tan x’te x = π/2 + kπ doğruları düşey asimptot üretir. Yatay asimptot y = L için x → +∞ ve x → −∞ limitlerini daima ayrı hesapla: eˣ yalnız x → −∞’da, x e⁻ˣ yalnız x → +∞’da y = 0’a yaklaşır; arctan x için y = ±π/2 ve √(ax² + b)/(cx + d) için √(x²) = |x| nedeniyle iki farklı yatay asimptot y = ±√a/c çıkar. Eğik asimptot y = mx + b her iki uçta ayrı aranır: m = lim f(x)/x (sonlu, m ≠ 0) ve b = lim [f(x) − mx] (sonlu) olmalıdır; örneğin √(x² + 1) sağda y = x, solda y = −x eğik asimptotlarına sahiptir. Rasyonel fonksiyonlarda pay derecesi payda derecesinden tam 1 fazlaysa (deg P = deg Q + 1) polinom bölmesinin bölümü doğrudan eğik asimptotu verir. Aynı sonsuz ucunda hem yatay hem eğik asimptot birlikte bulunamaz; biri varsa o uçta öteki elenir.",
        "formula": "\\begin{gathered}\\lim_{x\\to a^\\pm}f(x)=\\pm\\infty\\Rightarrow\\text{DA }x=a,\\qquad \\lim_{x\\to\\pm\\infty}f(x)=L\\Rightarrow\\text{YA }y=L\\\\ m=\\lim_{x\\to\\pm\\infty}\\frac{f(x)}{x}\\ (\\ne 0),\\qquad b=\\lim_{x\\to\\pm\\infty}\\bigl(f(x)-mx\\bigr)\\ \\Rightarrow\\ \\text{EA }y=mx+b\\\\ \\lim_{x\\to\\pm\\infty}\\frac{\\sqrt{ax^2+b}}{cx+d}=\\pm\\frac{\\sqrt a}{c}\\quad(a>0,\\ c\\ne 0,\\ \\sqrt{x^2}=|x|)\\end{gathered}",
        "example": "f(x) = x/√(x² + 4) ve g(x) = (x² − 1)/(x² − x − 2) fonksiyonlarının asimptotlarını bul. f’de √(x²) = |x| nedeniyle iki farklı yatay asimptot y = 1 ve y = −1 oluşur; g’de (x + 1) sadeleştiğinden x = −1 delik, yalnız x = 2 düşey asimptot ve y = 1 yatay asimptottur.",
        "exampleFormula": "\\begin{gathered}\\lim_{x\\to\\pm\\infty}\\frac{x}{|x|\\sqrt{1+4/x^2}}=\\pm 1\\ (\\text{YA: }y=1,\\ y=-1)\\\\ \\frac{(x-1)(x+1)}{(x-2)(x+1)}=\\frac{x-1}{x-2}\\ (x\\ne -1)\\ \\Rightarrow\\ \\text{delik }\\left(-1,\\frac{2}{3}\\right),\\ \\text{DA }x=2,\\ \\text{YA }y=1\\end{gathered}"
      },
      {
        "section": 4,
        "title": "8 adımlı tam eğri çizimi, f / f′ / f″ okuma sözlüğü ve klasik profiller",
        "examCritical": false,
        "body": "Tam eğri çizimini 8 sabit adımda yürüt: (1) tanım kümesi D_f, (2) simetri (f(−x) = f(x) çift, f(−x) = −f(x) tek) ve periyot, (3) eksen kesişimleri (f(0) ve f(x) = 0), (4) asimptotlar ve uç davranış, (5) f′ işaret tablosu, (6) f″ işaret tablosu, (7) tüm kritik ve büküm noktalarının y = f(c) ordinatlarını özgün f’den hesaplama, (8) her aralıkta 4 temel yay biçimini (↑∪, ↑∩, ↓∪, ↓∩) asimptot iskeletine oturtarak birleştirme. Sınavda f′ grafiği verilip f sorulduğunda f′’nin x eksenini kestiği yönler f’nin yerel uçlarını, f′’nin artan/azalan olduğu aralıklar f’nin yukarı/aşağı konkavlığını, f′’nin yerel tepe ve çukurları ise f’nin büküm noktalarını verir. Çizim bitince tutarlılık kontrolü yap: f’nin iki kez türevlenebildiği bir dalda ardışık yerel maksimum ile minimum arasında en az bir büküm bulunur; uçlardan biri köşe veya sivri uçsa bu kural çalışmaz (x^(2/3) − x^(5/3) için min x = 0 sivri uç, maks x = 2/5 ama arada büküm yoktur). Uçlardaki konkavlık asimptota yaklaşma yönüyle çelişmez. Finalde sık çıkan x e⁻ˣ, x ln x, e^(−x²) ve x + 1/x profillerini tanım kümesi, uç limiti, ekstremum ve büküm şablonlarıyla tanımak büyük hız kazandırır.",
        "formula": "\\begin{gathered}1.\\,D_f\\to 2.\\,\\text{simetri}\\to 3.\\,\\text{kesişim}\\to 4.\\,\\text{asimptot}\\to 5.\\,f'\\to 6.\\,f''\\to 7.\\,y=f(c)\\to 8.\\,\\text{yaylar}\\\\ \\text{4 temel yay:}\\quad (+,+):\\ \\uparrow\\cup,\\quad (+,-):\\ \\uparrow\\cap,\\quad (-,+):\\ \\downarrow\\cup,\\quad (-,-):\\ \\downarrow\\cap\\end{gathered}",
        "example": "f(x) = e^(−x²) (Gauss çan eğrisi) profilini 8 adımla kur: D_f = ℝ, çift fonksiyon, y-kesişimi (0, 1), her iki uçta y = 0 yatay asimptot; f′ = −2x e^(−x²) ile (0, 1) mutlak maksimum, f″ = (4x² − 2)e^(−x²) ile x = ±1/√2 büküm noktalarıdır.",
        "exampleFormula": "f(x)=e^{-x^2}:\\quad \\text{YA }y=0,\\ \\text{maks }(0,1),\\ \\text{büküm }\\left(\\pm\\frac{1}{\\sqrt 2},\\,e^{-1/2}\\right)"
      },
      {
        "section": 5,
        "title": "Eğik ve yatay asimptota göre konum: fark işareti ve kesişim",
        "examCritical": false,
        "body": "Payın derecesi paydanınkinden 1 fazla olan rasyonel bir fonksiyonda polinom bölmesi f(x) = (mx + b) + R(x)/Q(x) (deg R < deg Q) ayrıştırmasını verir; burada y = mx + b eğik asimptot, Δ(x) = f(x) − (mx + b) = R(x)/Q(x) ise sapma farkıdır. Farkın işareti grafiğin konumunu kesin belirler: Δ(x) > 0 olan bölgelerde eğri asimptotun üstünde, Δ(x) < 0 olan bölgelerde altında kalır; Δ(x) = 0 (yani R(x) = 0, Q(x) ≠ 0) köklerinde ise grafik eğik asimptotunu keser. Düşey asimptot tanım dışı olduğu için asla kesilemez, ancak yatay ve eğik asimptotlar sonlu noktalarda kesilebilir (yatay asimptot için aynı test Δ(x) = f(x) − L ile yapılır). Rasyonel olmayan köklü veya üstel fonksiyonlarda fark doğrudan ya da eşlenikle incelenir: örneğin x → +∞ için √(x² + 1) − x = 1/(√(x² + 1) + x) > 0 ve (x + e⁻ˣ) − x = e⁻ˣ > 0 olduğundan her iki grafik de y = x asimptotuna üstten yaklaşır.",
        "formula": "\\begin{gathered}f(x)=(mx+b)+\\frac{R(x)}{Q(x)}\\ (\\deg R<\\deg Q),\\qquad \\Delta(x)=f(x)-(mx+b)\\\\ \\Delta(x)>0\\Rightarrow\\text{üstte},\\qquad \\Delta(x)<0\\Rightarrow\\text{altta},\\qquad \\Delta(x)=0\\Rightarrow\\text{asimptotu keser}\\\\ \\sqrt{x^2+1}-x=\\frac{1}{\\sqrt{x^2+1}+x}>0\\ (\\text{üstte}),\\qquad (x+e^{-x})-x=e^{-x}>0\\ (\\text{üstte})\\end{gathered}",
        "example": "f(x) = x³/(x + 1)² eğrisinin eğik asimptotunu ve konumunu bul. Polinom bölmesiyle f(x) = (x − 2) + (3x + 2)/(x + 1)² çıkar; payda (x + 1)² > 0 olduğundan işaret yalnız 3x + 2’ye bağlıdır ve grafik y = x − 2 asimptotunu (−2/3, −8/3) noktasında keser.",
        "exampleFormula": "\\Delta(x)=\\frac{3x+2}{(x+1)^2}:\\quad x<-\\frac{2}{3}\\ (x\\ne -1)\\Rightarrow\\text{altta},\\quad x=-\\frac{2}{3}\\Rightarrow\\text{keser},\\quad x>-\\frac{2}{3}\\Rightarrow\\text{üstte}"
      },
      {
        "section": 6,
        "title": "Rasyonel dışı eğik asimptotlar ve özel eğriler (köklü, üstel, sivri uç)",
        "body": "√(ax² + bx + c) (a > 0) köklü eğrileri √(x²) = |x| nedeniyle +∞ ve −∞ uçlarında zıt eğimli iki farklı eğik asimptot üretir; iki uç ayrı ayrı hesaplanır. f(x) = x e^(1/x) gibi üstel çarpımlarda eğim lim f(x)/x = 1, sabit terim lim x(e^(1/x) − 1) = 1 olduğundan her iki uçta y = x + 1 bulunur; ayrıca x → 0⁺ iken f → ∞, x → 0⁻ iken f → 0’dır. Köklü örneklerde ∛x orijinde düşey teğetli büküm, ∛(x²) ise türevsiz sivri uç ve yerel minimum verir.",
        "formula": "\\begin{gathered}f(x)=x\\,e^{1/x}:\\ m=\\lim_{x\\to\\pm\\infty}e^{1/x}=1,\\quad b=\\lim_{x\\to\\pm\\infty}x\\bigl(e^{1/x}-1\\bigr)=1\\ \\Longrightarrow\\ y=x+1\\\\ \\sqrt{ax^2+bx+c}\\ (a>0):\\quad y=\\pm\\sqrt a\\left(x+\\frac{b}{2a}\\right)\\quad(x\\to\\pm\\infty)\\end{gathered}",
        "example": "f(x) = √(x² + 4x) için a = 1, b = 4’tür; x → +∞ ucunda + işaretli, x → −∞ ucunda − işaretli asimptot geçerlidir.",
        "exampleFormula": "x\\to+\\infty:\\ y=x+2,\\qquad x\\to-\\infty:\\ y=-x-2"
      }
    ],
    "formulaSheet": [
      {
        "badge": "LN & ÜSTEL EĞRİ KARTI",
        "title": "Sınavlarda en çok çıkan 3 klasik ln / üstel eğrinin hazır özeti",
        "body": "f(x) = (ln x)/x, g(x) = x ln x ve h(x) = e^(−x²/2) eğrileri hem test hem klasik sınavlarda doğrudan sorulur; türev yapılarını ve özel e noktalarını bilmek işlem kontrolünde büyük avantaj sağlar.",
        "formulas": [
          "f(x)=\\frac{\\ln x}{x}\\ (x>0):\\quad f'(x)=\\frac{1-\\ln x}{x^2}\\ \\bigl(\\text{max }x=e,\\ f(e)=\\tfrac1e\\bigr),\\qquad f''(x)=\\frac{2\\ln x-3}{x^3}\\ \\bigl(\\text{büküm }x=e^{3/2}\\bigr)",
          "g(x)=x\\ln x\\ (x>0):\\quad g'(x)=\\ln x+1\\ \\bigl(\\text{min }x=e^{-1},\\ g(e^{-1})=-e^{-1}\\bigr);\\qquad h(x)=e^{-x^2/2}:\\ \\text{max }x=0,\\ \\text{büküm }x=\\pm 1"
        ]
      },
      {
        "badge": "İKİNCİ TÜREV SADELEŞTİRME",
        "title": "Bölüm türevinde f″(x) alırken paydayı şişirmeme kuralı",
        "body": "f(x) = P(x)/[Q(x)]ᵏ tipi rasyonel fonksiyonlarda f′(x) aldıktan sonra ikinci türevde paydada [Q(x)]²ᵏ yazıp açma; payda türevinden gelen Q(x)ᵏ⁻¹ ortak çarpanını hemen sadeleştir!",
        "formulas": [
          "f(x)=\\frac{x^2-2}{(x-2)^2}\\ \\Longrightarrow\\ f'(x)=\\frac{-4x+4}{(x-2)^3},\\qquad f''(x)=\\frac{-4(x-2)^3-(-4x+4)\\cdot 3(x-2)^2}{(x-2)^6}=\\frac{8x-4}{(x-2)^4}"
        ]
      }
    ],
    "examPatterns": [
      {
        "title": "Logaritmik–köklü eğride konkavlık ve büküm: f(x) = (ln x) / √x",
        "when": "x > 0 üzerinde f(x) = x^(−1/2) ln x fonksiyonunun konkavlığı ve büküm koordinatları sorulduğunda:",
        "steps": [
          "Bölüm veya çarpımla 1. türevi tek kesirde yaz: f′(x) = (2 − ln x) / (2 x^(3/2)).",
          "2. türevi alıp sadeleştir: f″(x) = (3 ln x − 8) / (4 x^(5/2)); x > 0 için 4 x^(5/2) > 0 olduğundan işareti yalnızca 3 ln x − 8 belirler!",
          "3 ln x − 8 = 0 ⇒ ln x = 8/3 ⇒ x = e^(8/3): (0, e^(8/3)) aşağı konkav, (e^(8/3), ∞) yukarı konkav ve büküm noktası (e^(8/3), (8/3)e^(−4/3))."
        ],
        "formula": "f'(x)=\\frac{2-\\ln x}{2x^{3/2}},\\qquad f''(x)=\\frac{3\\ln x-8}{4x^{5/2}}=0\\iff x=e^{8/3},\\quad B\\!\\left(e^{8/3},\\,\\frac{8}{3}e^{-4/3}\\right)"
      },
      {
        "title": "Köklü kesirde iki zıt eğik asimptot: f(x) = √(4x² + 2x + 1)",
        "when": "Rasyonel olmayan köklü ifadede hem +∞ hem −∞ eğik asimptotları sorulduğunda:",
        "steps": [
          "m_+ = lim[x→+∞] f(x)/x = +2, m_− = lim[x→−∞] f(x)/x = −2 (√(x²)/x = |x|/x nedeniyle!).",
          "b_+ = lim[x→+∞] (√(4x² + 2x + 1) − 2x) farkına eşlenik uygula: (2x + 1)/(√(4x²+2x+1) + 2x) → 2/4 = 1/2 ⇒ y = 2x + 1/2.",
          "b_− = lim[x→−∞] (√(4x² + 2x + 1) + 2x) farkına eşlenik uygula: (2x + 1)/(√(4x²+2x+1) − 2x) → 2/(−4) = −1/2 ⇒ y = −2x − 1/2."
        ],
        "formula": "x\\to+\\infty:\\ y=2x+\\frac12;\\qquad x\\to-\\infty:\\ y=-2x-\\frac12"
      }
    ],
    "trap": "Tanım dışı noktada f′ veya f″ işaret değiştirse bile orada ne ekstremum ne de büküm noktası oluşur; ayrıca rasyonel ifadede sadeleşen çarpan düşey asimptot değil giderilebilir deliktir. f′(c) = 0 olmak tek başına ekstremum, f″(c) = 0 olmak tek başına büküm vermez; ikinci türev testinde f″(c) = 0 kararsızlık demektir (“ekstremum yok” değildir) ve f′(c) tanımsız noktalar (köşe, sivri uç, düşey teğet) mutlaka birinci türev testiyle ayrılmalıdır. Yatay ve eğik asimptotlarda yalnız x → +∞ yönüne bakma: eˣ, x e⁻ˣ, arctan x ve √(x²) = |x| içeren köklü fonksiyonlarda x → −∞ ucu bambaşka bir asimptot verebilir. Son olarak tüm ekstremum ve büküm noktalarının y değerlerini türevden değil özgün f(x)’ten hesapla, yatay veya eğik asimptotun sonlu noktalarda kesilebileceğini unutma ve düşey asimptotla bölünmüş monoton aralıkları tek parça gibi birleştirme.",
    "traps": [
      "Büküm veya ekstremum noktasının y koordinatını bulurken c sayısını yanlışlıkla f′(c) veya f″(c) içine koyup 0 yazma; ordinat her zaman özgün f(c) fonksiyonundan hesaplanır!",
      "Düşey asimptot x = a noktasında f′ veya f″ işaret değiştirse bile x = a tanım kümesinde olmadığı için ASLA yerel ekstremum veya büküm noktası olamaz!",
      "“Grafik asimptotu kesemez” yanılgısına düşme: düşey asimptot kesilemez ama yatay ve eğik asimptotlar sonlu bölgede kesilebilir (ör. x/(x²+1) eğrisi y = 0 yatay asimptotunu x = 0’da keser).",
      "f(x) = ln x / x gibi tanım kümesi (0, ∞) olan fonksiyonlarda tabloyu (−∞, ∞) üzerinden başlatma; 0’ın solunu tabloda kapat ve x → 0⁺ düşey asimptotunu kontrol et."
    ]
  }
];
})();
