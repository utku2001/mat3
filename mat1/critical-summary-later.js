(() => {
  'use strict';
  const tex = String.raw;

  window.MAT1_CRITICAL_LATER = [
    {
      id: 'transcendentals',
      week: '9–10. Hafta · Transandantlar',
      takeaway: 'ln ifadelerinde türev almadan önce çarpım–bölüm–kökleri logaritma kurallarıyla parçala; ters fonksiyonlarda (f⁻¹, arcsec, arcosh, artanh) tanım dalını ve mutlak değeri en başta sabitle.',
      overview: [
        '2. vizenin kalbi olan bu modülde üstel, logaritmik, altı ters trigonometrik, altı hiperbolik ve altı ters hiperbolik fonksiyonların hem cebirsel sadeleştirmeleri hem türevleri bir araya gelir.',
        'Sınav sorularının en büyük zaman tuzağı, ln içinde verilen köklü–kesirli ifadelerde veya ters trigonometrik/hiperbolik bileşkelerde doğrudan ham zincir kuralına dalmaktır. Türevden önce logaritma özelliklerini, dik üçgen dönüşümünü veya hiperbolik özdeşlikleri kullanmak 10 satırlık işlemi 2 satıra indirir.'
      ],
      points: [
        {
          title: 'Ters fonksiyonun türevi: (f⁻¹)′(b) = 1 / f′(a)',
          body: 'Bire bir ve türevlenebilir f fonksiyonunda (f⁻¹)′(b) sorulduğunda ASLA f⁻¹(x) kuralını açıkça bulmaya çalışma (x³ + 2x + eˣ gibi denklemlerde zaten cebirsel olarak çözülemez!). Önce f(a) = b denklemini sağlayan a girdisini (genellikle 0, ±1, 2 gibi tam sayıları deneyip kesin monotonlukla tekliğini belirterek) bul, sonra f′(a) ≠ 0 değerinin çarpmaya göre tersini al.',
          formula: tex`f(a)=b,\quad f'(a)\ne 0\quad\Longrightarrow\quad (f^{-1})'(b)=\frac{1}{f'(a)}=\frac{1}{f'\bigl(f^{-1}(b)\bigr)}`,
          section: 0
        },
        {
          title: 'Üstel ve logaritmik fonksiyonların özellikleri ile türevleri',
          body: 'Doğal üstel eᵘ kendi türevini korurken genel tabanlı aᵘ (a > 0, a ≠ 1) ek olarak ln a çarpanı üretir. u(x) ≠ 0 olan bölgelerde (ln|u|)′ = u′/u formülü mutlak değeri ortadan kaldırır; genel tabanlı log_a|u| türevinde ise paydaya ln a gelir. Sabit eklenmiş ln(kx) ifadesinin türevi ln k + ln x açılımından ötürü k’dan bağımsız olarak 1/x olur!',
          formula: tex`\begin{gathered}(e^u)'=e^u\cdot u',\qquad (a^u)'=a^u(\ln a)\cdot u'\\ (\ln|u|)'=\frac{u'}{u},\qquad (\log_a|u|)'=\frac{u'}{u\ln a},\qquad \bigl(\ln(kx)\bigr)'=\frac{1}{x}\ (kx>0)\end{gathered}`,
          section: 1
        },
        {
          title: 'Logaritmik türev alma: u(x)^v(x) ve çok çarpanlı kesirler',
          body: 'Hem tabanda hem üste x değişkeni varsa (ör. xˣ, (x²+1)^(sin x), x^(x⁸)) ne xⁿ kuvvet kuralı ne de aˣ üstel kuralı tek başına geçerlidir! Her iki tarafın doğal logaritmasını al: ln y = v(x) ln u(x), ardından çarpım kuralıyla y′/y = v′ ln u + v(u′/u) bulup y ile çarp. Çok çarpanlı köklü kesirlerde de y′/y oranını toplam–fark olarak anında verir.',
          formula: tex`\begin{gathered}y=u(x)^{v(x)}\ (u>0)\ \Longrightarrow\ \ln y=v\ln u\ \Longrightarrow\ y'=u^v\left(v'\ln u+v\frac{u'}{u}\right)\\ y=\frac{A(x)^p\,B(x)^q}{C(x)^r}\ \Longrightarrow\ \frac{y'}{y}=p\frac{A'}{A}+q\frac{B'}{B}-r\frac{C'}{C}\end{gathered}`,
          section: 2
        },
        {
          title: 'Temel ters trigonometrik fonksiyonlar: arcsin, arccos, arctan',
          body: 'Trigonometrik fonksiyonlar periyodik olduğundan terslerinin var olması için esas dallara kısıtlanır: arcsin : [−1, 1] → [−π/2, π/2], arccos : [−1, 1] → [0, π], arctan : ℝ → (−π/2, π/2). arcsin ve arccos uç noktalar x = ±1’de tanımlı ve süreklidir; ancak teğetleri düşey olduğu için türev formülleri yalnızca açık (−1, 1) aralığında geçerlidir.',
          formula: tex`(\arcsin u)'=\frac{u'}{\sqrt{1-u^2}}\ (|u|<1),\qquad (\arccos u)'=-\frac{u'}{\sqrt{1-u^2}}\ (|u|<1),\qquad (\arctan u)'=\frac{u'}{1+u^2}\ (u\in\mathbb R)`,
          section: 3
        },
        {
          title: 'Hiperbolik fonksiyonların üstel tanımları ve temel türevleri',
          body: 'sinh x tek, cosh x ise daima ≥ 1 olan çift fonksiyondur (cosh 0 = 1, sinh 0 = 0). Trigonometriden farklı olarak sinh ve cosh birbirinin artılı türevidir: (sinh u)′ = +cosh u · u′ ve (cosh u)′ = +sinh u · u′! Logaritmik girdilerde (ör. sinh(ln 3)) doğrudan üstel tanımı yerine koymak e^(ln 3) = 3 ve e^(−ln 3) = 1/3 ile anında rasyonel sonuç verir.',
          formula: tex`\begin{gathered}\sinh x=\frac{e^x-e^{-x}}{2},\qquad \cosh x=\frac{e^x+e^{-x}}{2},\qquad \tanh x=\frac{\sinh x}{\cosh x}=\frac{e^{2x}-1}{e^{2x}+1}\\ (\sinh u)'=\cosh u\cdot u',\qquad (\cosh u)'=\sinh u\cdot u',\qquad (\tanh u)'=\operatorname{sech}^2 u\cdot u'=\bigl(1-\tanh^2 u\bigr)u'\end{gathered}`,
          section: 4
        },
        {
          title: 'Ters hiperbolik fonksiyonlar ve logaritmik eşdeğerleri',
          body: 'Hiperbolik fonksiyonlar eˣ cinsinden tanımlandığı için tersleri doğrudan doğal logaritmayla ifade edilir! arsinh tüm ℝ üzerinde, arcosh [1, ∞) üzerinde (türevi x > 1’de), artanh ise açık (−1, 1) aralığında tanımlıdır. Sınavda e^(arsinh x) gibi bir bileşke gördüğünde logaritmik eşdeğeri yerine yazarak ifadeyi x + √(x² + 1) cebirsel formuna çevirebilirsin.',
          formula: tex`\begin{gathered}\operatorname{arsinh}x=\ln\!\left(x+\sqrt{x^2+1}\right)\ (x\in\mathbb R),\qquad \operatorname{arcosh}x=\ln\!\left(x+\sqrt{x^2-1}\right)\ (x\ge 1)\\ \operatorname{artanh}x=\frac12\ln\!\left(\frac{1+x}{1-x}\right)\ (|x|<1)\\ (\operatorname{arsinh}u)'=\frac{u'}{\sqrt{1+u^2}},\quad (\operatorname{arcosh}u)'=\frac{u'}{\sqrt{u^2-1}}\ (u>1),\quad (\operatorname{artanh}u)'=\frac{u'}{1-u^2}\ (|u|<1)\end{gathered}`,
          section: 5
        },
        {
          title: 'arccot, arcsec ve arccsc türevlerinde |u| mutlak değer zorunluluğu',
          body: 'arccot : ℝ → (0, π) türevi arctan türevinin eksisidir. arcsec ve arccsc fonksiyonları |u| ≥ 1 bölgesinde tanımlı, |u| > 1 açık bölgesinde türevlenebilirdir. Standart esas dal seçiminde arcsec artan bir fonksiyon olduğundan negatif u < −1 girdilerinde de eğimin pozitif kalması için paydada |u| mutlak değeri ZORUNLUDUR; |u| unutulursa x = −1 gibi noktalarda işaret ters çıkar!',
          formula: tex`(\operatorname{arccot}u)'=-\frac{u'}{1+u^2},\qquad (\operatorname{arcsec}u)'=\frac{u'}{|u|\sqrt{u^2-1}}\ (|u|>1),\qquad (\operatorname{arccsc}u)'=-\frac{u'}{|u|\sqrt{u^2-1}}\ (|u|>1)`,
          section: 6
        },
        {
          title: 'Hiperbolik özdeşlikler ve diğer ters hiperbolik türevler',
          body: 'Temel özdeşlik cosh²x − sinh²x = 1’dir; iki taraf cosh²x’e bölünürse 1 − tanh²x = sech²x, sinh²x’e bölünürse coth²x − 1 = csch²x bulunur. coth, sech ve csch türevlerinin üçü de EKSİ işaretlidir. artanh u (|u| < 1) ve arcoth u (|u| > 1) aynı u′/(1 − u²) türev kuralını tamamen ayrık tanım aralıklarında taşır; bu yüzden farkları tüm ℝ’de tek bir sabit değildir!',
          formula: tex`\begin{gathered}\cosh^2x-\sinh^2x=1,\qquad 1-\tanh^2x=\operatorname{sech}^2x,\qquad \coth^2x-1=\operatorname{csch}^2x\\ (\coth u)'=-\operatorname{csch}^2u\cdot u',\quad (\operatorname{sech}u)'=-\operatorname{sech}u\tanh u\cdot u',\quad (\operatorname{csch}u)'=-\operatorname{csch}u\coth u\cdot u'\\ (\operatorname{arcoth}u)'=\frac{u'}{1-u^2}\ (|u|>1),\quad (\operatorname{arsech}u)'=-\frac{u'}{u\sqrt{1-u^2}}\ (0<u<1),\quad (\operatorname{arcsch}u)'=-\frac{u'}{|u|\sqrt{1+u^2}}\ (u\ne0)\end{gathered}`,
          section: 7
        },
        {
          title: 'Ters trigonometrik cebirsel sadeleştirmeler ve (f⁻¹)″ ikinci türev',
          body: 'cos(arcsin x), tan(arccos x) gibi ifadelerde dik üçgen çizerek cebirsel köke geç; ayrıca tümleyici toplamlar arcsin u + arccos u = π/2 ve arctan u + arccot u = π/2 olduğundan bu toplamların türevi doğrudan 0’dır! Ters fonksiyonun ikinci türevi sorulduğunda (f⁻¹)′(y) = 1/f′(f⁻¹(y)) eşitliğini y’ye göre zincir kuralıyla bir kez daha türevleyerek −f″(a)/[f′(a)]³ formülünü kullan.',
          formula: tex`\begin{gathered}\arcsin u+\arccos u=\frac{\pi}{2},\qquad \arctan u+\operatorname{arccot}u=\frac{\pi}{2},\qquad \cos(\arcsin x)=\sqrt{1-x^2}\\ f(a)=b,\ f'(a)\ne 0\ \Longrightarrow\ (f^{-1})''(b)=-\frac{f''(a)}{[f'(a)]^3}\end{gathered}`,
          section: 8
        }
      ],
      formulaSheet: [
        {
          badge: 'LN TÜREV KISAYOLU',
          title: 'Sorularda çıkan ln ifadelerini türevden önce parçalama',
          body: 'ln içinde çarpım, bölüm veya kök gördüğünde sakın doğrudan u′/u içinde bölüm kuralı uygulama! Önce logaritmayı toplam–farka aç; ayrıca integral ve türev sorularında çok çıkan üç özel ln türevini tanı.',
          formulas: [
            tex`\frac{d}{dx}\ln\!\left(\frac{x^3\sqrt{3x+1}}{(x+2)^4}\right)=\frac{d}{dx}\left(3\ln x+\frac12\ln(3x+1)-4\ln(x+2)\right)=\frac{3}{x}+\frac{3}{2(3x+1)}-\frac{4}{x+2}`,
            tex`\bigl(\ln|\sec x+\tan x|\bigr)'=\sec x,\qquad \bigl(\ln|\csc x-\cot x|\bigr)'=\csc x,\qquad \bigl(x\ln x-x\bigr)'=\ln x`
          ]
        },
        {
          badge: 'BİLEŞKE SADELEŞMELERİ',
          title: 'Sorularda kök ve mutlak değer çıkaran özel bileşke türevleri',
          body: 'x arcsin x + √(1 − x²), arcosh(eˣ) ve arsinh(cot x) gibi klasik sınav sorularında terimler birbirini sadeleştirir; kök dışına çıkarken aralığın işaretini (eˣ − e⁻ˣ = 2 sinh x, 0 < x < π’de sin x > 0) kontrol et.',
          formulas: [
            tex`\bigl(x\arcsin x+\sqrt{1-x^2}\bigr)'=\arcsin x+\frac{x}{\sqrt{1-x^2}}-\frac{x}{\sqrt{1-x^2}}=\arcsin x\quad(|x|<1)`,
            tex`x>0:\ \bigl(\operatorname{arcosh}(e^x)\bigr)'=\frac{e^x}{\sqrt{e^{2x}-1}};\qquad 0<x<\pi:\ \bigl(\operatorname{arsinh}(\cot x)\bigr)'=\frac{-\csc^2 x}{\sqrt{1+\cot^2 x}}=-\csc x`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'Üs kulesi y = x^(x⁸) ile (xˣ)⁸ ayrımı ve logaritmik türev',
          when: 'Parantezsiz üs kulesi y = x^(x⁸) (x > 0) türevi istendiğinde:',
          steps: [
            'Üs sağdan sola okunur: y = x^(u(x)) olup u(x) = x⁸’dir (sakın x^(8x) yazma!).',
            'Doğal logaritma al: ln y = x⁸ · ln x.',
            'Çarpım kuralıyla türevle: y′/y = 8x⁷ ln x + x⁸·(1/x) = x⁷(8 ln x + 1); y ile çarp.'
          ],
          formula: tex`\ln y=x^8\ln x\ \Longrightarrow\ \frac{y'}{y}=8x^7\ln x+x^7\ \Longrightarrow\ y'=x^{x^8+7}(8\ln x+1)`
        },
        {
          title: 'Negatif noktada arcsec türevi ve ters hiperbolik tanım kesişimi',
          when: 'f(x) = arcsec(2x) için f′(−1) veya h(x) = arcosh(2x) − artanh(x/2) tanım aralığı sorulduğunda:',
          steps: [
            'arcsec(2x) için u = 2x, u′ = 2: f′(x) = 2 / (|2x|√(4x² − 1)) = 1 / (|x|√(4x² − 1)); x = −1’de |−1| = +1 olduğundan f′(−1) = 1/√3.',
            'h(x) tanım kümesi için arcosh(2x) ⇒ 2x ≥ 1 ⇒ x ≥ 1/2 ve artanh(x/2) ⇒ |x/2| < 1 ⇒ −2 < x < 2 kesiştirilir: D_h = [1/2, 2).',
            'x = 1/2 ucunda arcosh türevi paydası sıfırlandığı için türevlenebilirlik aralığı açık (1/2, 2) olur.'
          ],
          formula: tex`D_h=\left[\frac12,\,2\right),\qquad D_{h'}=\left(\frac12,\,2\right),\qquad h'(x)=\frac{2}{\sqrt{4x^2-1}}-\frac{2}{4-x^2}`
        }
      ],
      trap: 'Ters fonksiyon simgesi ile çarpmaya göre tersi ayır. Örneğin arcsin, sinüsün belirli bir aralıktaki tersidir. 1/sin x ifadesi kosekanttır.',
      traps: [
        '(f⁻¹)′(b) hesabında b sayısını doğrudan f′(b) içine yazmak en sık yapılan hatadır; önce f(a) = b denklemini çözüp f′(a) hesaplanmalıdır!',
        '(x² + 1)^(sin x) ifadesine sin x · (x² + 1)^(sin x − 1) yazmak tamamen yanlıştır; hem taban hem üs değişkense logaritmik türev zorunludur.',
        'arcsec u ve arccsc u türevlerinde paydadaki |u| mutlak değerini unutmak negatif x değerlerinde işareti tersine çevirir.',
        '(cosh x)′ = −sinh x sanma: trigonometrik cos’un aksine hiperbolik cosh’un türevi +sinh x’tir; eksili olanlar coth, sech ve csch’dir.'
      ]
    },

    {
      id: 'lhopital-extrema',
      week: '11–12. Hafta · L’Hôpital, Ekstremum ve ODT',
      takeaway: 'L’Hôpital öncesi 0/0 veya ∞/∞ bölüm biçimini kanıtla; kuvvet belirsizliklerinde ln al, kapalı aralıkta uç + türevsiz noktaları unutma ve kök tekliğini IVT + Rolle ikilisiyle kur.',
      overview: [
        'Bu modül belirsiz limitlerin genel çözümü olan L’Hôpital kuralı ile diferansiyel hesabın en derin teorik direği olan Rolle / Ortalama Değer Teoremini (ODT) ve kapalı aralık / uygulamalı optimizasyon problemlerini kapsar.',
        'Sorularda L’Hôpital genellikle ln, eˣ ve trigonometrik fonksiyonların fark/kuvvet kombinasyonlarıyla (1^∞, 0⁰, ∞⁰, 1/ln x − 1/(x−1)) gelir; ODT ise “denklemin tam 1 reel kökü olduğunu gösterin” ve “ln / sin eşitsizliğini kanıtlayın” klasik ispat sorularının anahtarıdır.'
      ],
      points: [
        {
          title: 'L’Hôpital Kuralı: yalnızca 0/0 ve ∞/∞ bölümlerinde',
          body: 'x → a (veya ±∞) iken f(x)/g(x) kesri 0/0 ya da ±∞/±∞ belirsizliği üretiyorsa, noktanın delikli komşuluğunda f ve g türevlenebilir ve g′(x) ≠ 0 olmak şartıyla lim f′(x)/g′(x) sonlu veya ±∞ olarak mevcutsa özgün limit de aynı değere eşittir. DİKKAT: Bölüm kuralı uygulanmaz; payın türevi ayrı, paydanın türevi ayrı alınır ve her ek turdan önce 0/0 veya ∞/∞ koşulu yeniden doğrulanır!',
          formula: tex`\lim_{x\to a}\frac{f(x)}{g(x)}\stackrel{\frac{0}{0}\text{ veya }\frac{\infty}{\infty}}{=}\lim_{x\to a}\frac{f'(x)}{g'(x)}\qquad\bigl(\text{bölüm türevi DEĞİL: }\tfrac{f'}{g'}\bigr)`,
          section: 0
        },
        {
          title: '0·∞, ∞−∞ ve 1^∞ / 0⁰ / ∞⁰ belirsizliklerini dönüştürme',
          body: '0·∞ çarpımında çarpanlardan birini 1/(…) olarak paydaya indir (ln x varsa DAİMA ln x payda üstünde kalsın, polinom çarpan 1/xᵏ olarak paydaya insin!). ∞ − ∞ farkında ortak payda veya eşlenik kur. u(x)^v(x) biçimindeki 1^∞, 0⁰, ∞⁰ kuvvet belirsizliklerinde ise y = uᵛ > 0 diyerek ln y = v ln u çarpımının ℓ limitini bul, ardından süreklilikle e^ℓ cevabına dön.',
          formula: tex`\begin{gathered}0\cdot\infty:\ f\cdot g=\frac{f}{1/g}\quad\Bigl(\text{ör. }\lim_{x\to 0^+}x\ln x=\lim_{x\to 0^+}\frac{\ln x}{1/x}=\lim_{x\to 0^+}\frac{1/x}{-1/x^2}=0\Bigr)\\ 1^\infty,\ 0^0,\ \infty^0:\quad \ell=\lim\bigl(v(x)\ln u(x)\bigr)\ \Longrightarrow\ \lim u(x)^{v(x)}=e^\ell\end{gathered}`,
          section: 1
        },
        {
          title: 'Kritik noktalar ve kapalı [a, b] aralığında mutlak ekstremum',
          body: 'Tanım kümesinin bir c iç noktasında f′(c) = 0 OLUYORSA VEYA f′(c) YOKSA (köşe |x − c|, sivri uç (x − c)^(2/3)) c bir kritik noktadır (Fermat Teoremi: iç yerel uç varsa c mutlaka kritiktir). Sürekli f fonksiyonunun kapalı [a, b] aralığındaki mutlak maksimum ve minimumu için işaret tablosu bile gerekmez: (1) iç kritik noktaları, (2) a ve b uç noktalarını listele, f değerlerini hesapla; en büyüğü mutlak max, en küçüğü mutlak mindir.',
          formula: tex`\text{Aday kümesi }A=\{a,b\}\cup\bigl\{c\in(a,b):\ f'(c)=0\ \text{veya}\ f'(c)\ \text{yok}\bigr\},\qquad \max_{[a,b]}f=\max_{x\in A}f(x)`,
          section: 2
        },
        {
          title: 'Rolle Teoremi ve Lagrange Ortalama Değer Teoremi (ODT)',
          body: 'Her iki teorem de iki zorunlu hipotez ister: (i) f kapalı [a, b]’de sürekli, (ii) f açık (a, b)’de türevlenebilir olmalıdır (arada tek bir köşe veya düşey teğet varsa teorem çöker!). Ek olarak f(a) = f(b) ise Rolle Teoremi f′(c) = 0 olan en az bir c ∈ (a, b) garanti eder; genel durumda ODT, kirişin ortalama eğimine eşit teğet eğimli f′(c) = [f(b) − f(a)]/(b − a) noktasını garanti eder.',
          formula: tex`\begin{gathered}\text{Rolle: }f\in C[a,b],\ f\text{ }(a,b)\text{’de türevli},\ f(a)=f(b)\ \Longrightarrow\ \exists c\in(a,b):\ f'(c)=0\\ \text{ODT: }f\in C[a,b],\ f\text{ }(a,b)\text{’de türevli}\ \Longrightarrow\ \exists c\in(a,b):\ f'(c)=\frac{f(b)-f(a)}{b-a}\end{gathered}`,
          section: 3
        },
        {
          title: 'Uygulamalı optimizasyon problemlerini modelleme',
          body: 'Geometrik veya ekonomik sözel problemlerde önce büyütülecek/küçültülecek amaç büyüklüğünü (hacim V, alan A, maliyet C) yaz. Verilen sabit kısıt denklemini kullanarak yardımcı değişkeni çekip amacı TEK değişkenli f(x) fonksiyonuna indir ve x’in fiziksel tanım aralığını (ör. x > 0 veya [a, b]) en başta belirle. Kritik noktayı bulduktan sonra gerçekten maksimum/minimum olduğunu birinci veya ikinci türev testiyle doğrula.',
          formula: tex`\text{Kısıt }g(x,h)=K\ \Rightarrow\ h=\phi(x)\ \Rightarrow\ V(x)=F\bigl(x,\phi(x)\bigr),\quad V'(x_0)=0,\ \ V''(x_0)<0\Rightarrow\text{maksimum}`,
          section: 4
        },
        {
          title: 'L’Hôpital’in sonuç vermediği veya döngüye girdiği durumlar',
          body: '(x + sin x)/x (x → ∞) gibi ifadelerde türev oranı (1 + cos x)/1 salındığı için limit yoktur; oysa L’Hôpital’in tersi geçerli değildir, özgün limit 1 + (sin x)/x → 1 olarak mevcuttur! Benzer şekilde √(x² + 1)/x veya eˣ/(eˣ + e⁻ˣ) kesirlerinde L’Hôpital iki turda başa sarar; bu durumlarda baskın çarpanla bölme veya sıkıştırma yöntemine geç.',
          formula: tex`\lim_{x\to+\infty}\frac{x+\sin x}{x}=\lim_{x\to+\infty}\left(1+\frac{\sin x}{x}\right)=1+0=1\qquad\Bigl(\text{oysa }\lim_{x\to+\infty}\frac{1+\cos x}{1}\ \text{yoktur!}\Bigr)`,
          section: 5
        },
        {
          title: 'Cauchy ODT, kök tekliği ve klasik eşitsizlik ispatları',
          body: 'Cauchy ODT f′(c)/g′(c) = [f(b)−f(a)]/[g(b)−g(a)] oranını kurar. ODT’nin üç altın sonucu: (1) Aralıkta f′ ≡ 0 ise f sabittir, f′ = g′ ise f − g = C’dir; (2) m ≤ f′(x) ≤ M ise m(b−a) ≤ f(b)−f(a) ≤ M(b−a) aralık tahmini elde edilir; (3) IVT ile en az bir kök, Rolle ile “iki kök olsaydı arada f′(c) = 0 olurdu” çelişkisi kurularak tam olarak bir reel kök kanıtlanır.',
          formula: tex`\begin{gathered}m\le f'(x)\le M\ \forall x\in[a,b]\ \Longrightarrow\ f(a)+m(b-a)\le f(b)\le f(a)+M(b-a)\\ x>0\text{ için }\bigl[0,x\bigr]\text{ üzerinde }\ln(1+t)\text{’ye ODT: }\ \frac{x}{1+x}<\ln(1+x)<x\end{gathered}`,
          section: 6
        }
      ],
      formulaSheet: [
        {
          badge: 'BÜYÜME HIZI & L’HÔPİTAL',
          title: 'Sorularda çıkan ln – polinom – üstel büyüme sırası ve hazır limitler',
          body: 'x → +∞ iken her üstel fonksiyon (a > 1) her polinomu, her pozitif dereceli polinom da ln x’in her kuvvetini ezer. x → 0 civarında ise Taylor/L’Hôpital fark dereceleri şık kontrolünde büyük hız sağlar.',
          formulas: [
            tex`p,k>0,\ a>1:\quad \lim_{x\to+\infty}\frac{(\ln x)^k}{x^p}=0,\qquad \lim_{x\to+\infty}\frac{x^p}{a^x}=0,\qquad \lim_{x\to 0^+}x^p\ln x=0,\qquad \lim_{x\to 0^+}x^x=1`,
            tex`\lim_{x\to 0}\frac{x-\sin x}{x^3}=\frac16,\qquad \lim_{x\to 0}\frac{\tan x-x}{x^3}=\frac13,\qquad \lim_{x\to 0}\frac{\ln(1+x)-\sin x}{x^2}=-\frac12`
          ]
        },
        {
          badge: '1^∞ KALIP FORMÜLÜ',
          title: '1^∞ belirsizliklerinde hem tam çözüm hem 3 saniyelik kontrol',
          body: 'u(x) → 1 ve v(x) → ±∞ iken ln(u) = ln(1 + (u − 1)) ≈ u − 1 olduğundan v · ln u limiti doğrudan v · (u − 1) limitiyle aynı sonucu verir; klasik sınavda ln y adımlarını yazıp bu kuralla sağlamasını yap.',
          formulas: [
            tex`u(x)\to 1,\ v(x)\to\pm\infty:\quad \lim u(x)^{v(x)}=\exp\!\Bigl(\lim v(x)\ln u(x)\Bigr)=\exp\!\Bigl(\lim v(x)\bigl(u(x)-1\bigr)\Bigr)`,
            tex`\lim_{x\to 0^+}(\cos x+2x)^{1/x}=\exp\!\left(\lim_{x\to 0^+}\frac{\ln(\cos x+2x)}{x}\right)=\exp\!\left(\lim_{x\to 0^+}\frac{-\sin x+2}{\cos x+2x}\right)=e^2`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'Logaritmalı ∞ − ∞ farkı: lim[x→1] [1/ln x − 1/(x − 1)]',
          when: 'İki kesrin farkı aynı noktada ∞ − ∞ üretiyorsa:',
          steps: [
            'Ortak paydada birleştir: [x − 1 − ln x] / [(x − 1) ln x] kesri x → 1’de 0/0 olur.',
            '1. L’Hôpital: pay 1 − 1/x = (x − 1)/x, payda ln x + (x − 1)/x = (x ln x + x − 1)/x ⇒ (x − 1)/(x ln x + x − 1) yine 0/0!',
            '2. L’Hôpital: pay türevi 1, payda türevi ln x + 1 + 1 = ln x + 2 → 0 + 2 = 2; sonuç 1/2.'
          ],
          formula: tex`\lim_{x\to 1}\frac{x-1-\ln x}{(x-1)\ln x}=\lim_{x\to 1}\frac{x-1}{x\ln x+x-1}\stackrel{\text{L’H}}{=}\lim_{x\to 1}\frac{1}{\ln x+2}=\frac12`
        },
        {
          title: 'Türevsiz kritik nokta içeren mutlak ekstremum: f(x) = 3x^(2/3) − 2x, [−1, 2]',
          when: 'Kesirli üs veya mutlak değer içeren fonksiyonun kapalı aralıkta mutlak uçları sorulduğunda:',
          steps: [
            'Türevi al: f′(x) = 2x^(−1/3) − 2 = 2(1 − x^(1/3)) / x^(1/3).',
            'İç kritik noktaların İKİ türünü de yaz: f′(x) = 0 ⇒ x = 1 VE f′ tanımsız ⇒ x = 0 (sivri uç, f(0) tanımlı!).',
            'Tüm adaylarda f değerini karşılaştır: f(−1) = 5 (mutlak max), f(0) = 0 (mutlak min), f(1) = 1, f(2) = 3∛4 − 4 ≈ 0,76.'
          ],
          formula: tex`A=\{-1,\,0,\,1,\,2\}:\quad f(-1)=5\ (\text{max}),\quad f(0)=0\ (\text{min}),\quad f(1)=1,\quad f(2)=3\sqrt[3]{4}-4`
        }
      ],
      trap: 'Türevler oranı salınıyorsa L’Hôpital bu hesapta sonuç vermez. Asıl limiti belirlemek için sadeleştirme veya sıkıştırma gibi başka bir yöntem dene.',
      traps: [
        '0/0 veya ∞/∞ olmadığını kontrol etmeden L’Hôpital uygulamak (ör. x → 0’da cos x / x kesrine (−sin x)/1 = 0 yazmak) soruyu tamamen sıfırlar!',
        'ln y = v ln u dönüşümüyle ℓ limitini bulduktan sonra heyecanla cevabı ℓ bırakma; aranan limit ln y değil y = e^ℓ değeridir!',
        'f(x) = 1 − x^(2/3) için [−1, 1] aralığında f(−1) = f(1) = 0 olmasına rağmen Rolle uygulanamaz; çünkü x = 0 iç noktasında türev yoktur.',
        '0 · ∞ biçimindeki x ln x limitinde x’i bırakıp ln x’i 1/(1/ln x) diye paydaya indirmek ifadeyi daha da karmaşıklaştırır; her zaman cebirsel çarpanı paydaya indir.'
      ]
    },

    {
      id: 'curve-analysis',
      week: '13–15. Hafta · Eğri Çizimi ve Asimptotlar',
      takeaway: 'Önce tanım kümesini ve üç asimptot türünü sabitle; f′ işaret tablosundan yönü, f″ işaret tablosundan bükümü oku, bütün nokta ordinatlarını özgün f(x) kuralından hesapla.',
      overview: [
        'Dönemin final sentez modülü olan Eğri Çizimi; tanım kümesi, limit/asimptotlar, birinci türev (monotonluk ve yerel ekstremumlar) ile ikinci türev (konkavlık ve büküm noktaları) bilgilerini tek bir kusursuz grafikte birleştirir.',
        'Final sınavında polinom ve rasyonel eğrilerin (özellikle eğik asimptotlu P(x)/Q(x) kesirlerinin) yanında ln x / x, ln x / √x, x e^(1/x), e^(−x²/2) ve kesirli üslü x − 3x^(1/3) eğrilerinin tam analizi klasik çok puanlı soru tipidir.'
      ],
      points: [
        {
          title: 'Birinci türev testi ve katlı köklü işaret tablosu',
          body: 'Tanım dışı noktaları (payda sıfırlarını) ve kritik noktaları (f′ = 0 veya f′ yok) tek bir sayı doğrusunda küçükten büyüğe sırala. Her alt aralıkta f′ işaretini belirle: f′ > 0 ise f artan (↗), f′ < 0 ise f azalandır (↘). c noktasında f SÜREKLİ olmak şartıyla f′ soldan sağa + → − değiştirirse yerel maksimum, − → + değiştirirse yerel minimum oluşur; çift katlı kökte işaret değişmezse ekstremum yoktur.',
          formula: tex`c\in D_f\ (\text{sürekli}):\quad f':+\to-\ \Longrightarrow\ \text{yerel max},\qquad f':-\to+\ \Longrightarrow\ \text{yerel min},\qquad f':+\to+\ \Longrightarrow\ \text{uç yok}`,
          section: 0
        },
        {
          title: 'Konkavlık yönü ve gerçek büküm (enfleksiyon) noktası koşulu',
          body: 'Açık bir aralıkta f″(x) > 0 ise grafik yukarı konkavdır (∪, teğetlerinin üstünde kalır, f′ artandır); f″(x) < 0 ise aşağı konkavdır (∩, teğetlerinin altında kalır, f′ azalandır). (c, f(c)) noktasının BÜKÜM NOKTASI olması için yalnızca f″(c) = 0 olması YETMEZ (ör. x⁴ için f″(0) = 0 ama büküm değildir!); f, c’de sürekli olmalı (grafikte teğet bulunmalı) VE f″ işareti c’nin iki yanında gerçekten yön değiştirmelidir.',
          formula: tex`f''(x)>0\Rightarrow\text{yukarı konkav }(\cup),\qquad f''(x)<0\Rightarrow\text{aşağı konkav }(\cap),\qquad \text{Büküm}\iff c\in D_f\ \text{ve}\ f''\text{ işaret değiştirir}`,
          section: 1
        },
        {
          title: 'Yerel ekstremum için ikinci türev testi ve f″(c) = 0 kararsızlığı',
          body: 'f′(c) = 0 olan durağan bir iç noktada ikinci türev hesabı kolaysa işaret tablosuna gerek kalmadan karar verilir: f″(c) > 0 (yukarı konkav çukur) ise c yerel minimumdur; f″(c) < 0 (aşağı konkav tepe) ise c yerel maksimumdur. Ancak f″(c) = 0 çıkarsa ikinci türev testi HİÇBİR BİLGİ VERMEZ (kararsızdır: x⁴ min, −x⁴ max, x³ eyer yapar); derhal birinci türev işaret tablosuna dön!',
          formula: tex`f'(c)=0:\quad \begin{cases}f''(c)>0&\Longrightarrow\ \text{yerel minimum}\\ f''(c)<0&\Longrightarrow\ \text{yerel maksimum}\\ f''(c)=0&\Longrightarrow\ \text{TEST KARARSIZ (1. türeve dön!)}\end{cases}`,
          section: 2
        },
        {
          title: 'Düşey, yatay ve eğik asimptotların eksiksiz tespiti',
          body: 'x → a⁺ veya x → a⁻ limitlerinden en az biri ±∞ ise x = a düşey asimptottur (sadeleşip sonlu limit veren noktalar düşey asimptot değil deliktir!). x → +∞ ve x → −∞ uçlarında ayrı ayrı bakılır: f(x) → L sonluysa y = L yatay asimptottur (o uçta ayrıca eğik asimptot olamaz). Yatay asimptot yoksa m = lim f(x)/x ∈ ℝ∖{0} ve b = lim[f(x) − mx] ∈ ℝ sonlu çıktığında y = mx + b eğik asimptottur.',
          formula: tex`\begin{gathered}\lim_{x\to a^\pm}f(x)=\pm\infty\Rightarrow x=a\text{ (düşey)};\qquad \lim_{x\to\pm\infty}f(x)=L\Rightarrow y=L\text{ (yatay)}\\ m=\lim_{x\to\pm\infty}\frac{f(x)}{x}\ne 0,\quad b=\lim_{x\to\pm\infty}\bigl(f(x)-mx\bigr)\in\mathbb R\ \Longrightarrow\ y=mx+b\text{ (eğik)}\end{gathered}`,
          section: 3
        },
        {
          title: 'Tam eğri çiziminin 7 adımlı bütünlüklü sırası',
          body: 'Tam puanlık eğri analizinde sırayı bozma: (1) Tanım kümesi D_f, (2) Tek/çift/periyot simetrisi, (3) x ve y eksen kesişimleri, (4) Düşey (sağ/sol ±∞ yönleriyle), yatay ve eğik asimptotlar, (5) f′(x) ve monotonluk–yerel ekstremum tablosu, (6) f″(x) ve konkavlık–büküm tablosu, (7) Özel noktaların (c, f(c)) koordinatlarını işaretleyip her dalı asimptotlara uyumlu çizme.',
          formula: tex`\text{Birleşik tablo satırları: }\ x\ \longrightarrow\ f'(x)\ \longrightarrow\ f''(x)\ \longrightarrow\ f(x)\text{ yön ve büküm okları }\bigl(\nearrow\cup,\ \nearrow\cap,\ \searrow\cup,\ \searrow\cap\bigr)`,
          section: 4
        },
        {
          title: 'Polinom bölmesiyle eğik asimptot ve grafiğin üst/alt konumu',
          body: 'Rasyonel f(x) = P(x)/Q(x) fonksiyonunda deg(P) = deg(Q) + 1 ise polinom bölmesi doğrudan f(x) = mx + b + R(x)/Q(x) (deg R < deg Q) ayrışımını verir; buradan limit almaya bile gerek kalmadan y = mx + b eğik asimptottur! Eğri yatay veya eğik asimptotu sonlu noktalarda KESEBİLİR: f(x) − (mx + b) = R(x)/Q(x) = 0 denklemi kesim noktasını, R(x)/Q(x) > 0 olması eğrinin asimptotun ÜSTÜNDE, < 0 olması ALTINDA kaldığını gösterir.',
          formula: tex`\frac{P(x)}{Q(x)}=mx+b+\frac{R(x)}{Q(x)}\quad(\deg R<\deg Q)\ \Longrightarrow\ \begin{cases}R(x)/Q(x)=0:&\text{asimptotu keser}\\ R(x)/Q(x)>0:&\text{asimptotun üstünde}\\ R(x)/Q(x)<0:&\text{asimptotun altında}\end{cases}`,
          section: 5
        },
        {
          title: 'Rasyonel dışı eğik asimptotlar ile ln–üstel–köklü özel eğriler',
          body: '√(ax² + bx + c) köklü eğrileri +∞ ve −∞ uçlarında zıt eğimli İKİ FARKLI eğik asimptot üretir (√(x²) = |x| nedeniyle!). f(x) = x e^(1/x) gibi üstel çarpımlarda x → ±∞ iken m = 1 ve b = lim x(e^(1/x) − 1) = 1 hesabıyla y = x + 1 eğik asimptotu bulunur. Kesirli üslü x^(1/3) düşey teğetli büküm, x^(2/3) ise türevsiz sivri uç (kasp) yerel minimum üretir.',
          formula: tex`f(x)=x\,e^{1/x}:\quad m=\lim_{x\to\pm\infty}e^{1/x}=1,\quad b=\lim_{x\to\pm\infty}x\bigl(e^{1/x}-1\bigr)=1\ \Longrightarrow\ y=x+1`,
          section: 6
        }
      ],
      formulaSheet: [
        {
          badge: 'LN & ÜSTEL EĞRİ KARTI',
          title: 'Sınavlarda en çok çıkan 3 klasik ln / üstel eğrinin hazır özeti',
          body: 'f(x) = (ln x)/x, g(x) = x ln x ve h(x) = e^(−x²/2) eğrileri hem test hem klasik sınavlarda doğrudan sorulur; türev yapılarını ve özel e noktalarını bilmek işlem kontrolünde büyük avantaj sağlar.',
          formulas: [
            tex`f(x)=\frac{\ln x}{x}\ (x>0):\quad f'(x)=\frac{1-\ln x}{x^2}\ \bigl(\text{max }x=e,\ f(e)=\tfrac1e\bigr),\qquad f''(x)=\frac{2\ln x-3}{x^3}\ \bigl(\text{büküm }x=e^{3/2}\bigr)`,
            tex`g(x)=x\ln x\ (x>0):\quad g'(x)=\ln x+1\ \bigl(\text{min }x=e^{-1},\ g(e^{-1})=-e^{-1}\bigr);\qquad h(x)=e^{-x^2/2}:\ \text{max }x=0,\ \text{büküm }x=\pm 1`
          ]
        },
        {
          badge: 'İKİNCİ TÜREV SADELEŞTİRME',
          title: 'Bölüm türevinde f″(x) alırken paydayı şişirmeme kuralı',
          body: 'f(x) = P(x)/[Q(x)]ᵏ tipi rasyonel fonksiyonlarda f′(x) aldıktan sonra ikinci türevde paydada [Q(x)]²ᵏ yazıp açma; payda türevinden gelen Q(x)ᵏ⁻¹ ortak çarpanını hemen sadeleştir!',
          formulas: [
            tex`f(x)=\frac{x^2-2}{(x-2)^2}\ \Longrightarrow\ f'(x)=\frac{-4x+4}{(x-2)^3},\qquad f''(x)=\frac{-4(x-2)^3-(-4x+4)\cdot 3(x-2)^2}{(x-2)^6}=\frac{8x-4}{(x-2)^4}`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'Logaritmik–köklü eğride konkavlık ve büküm: f(x) = (ln x) / √x',
          when: 'x > 0 üzerinde f(x) = x^(−1/2) ln x fonksiyonunun konkavlığı ve büküm koordinatları sorulduğunda:',
          steps: [
            'Bölüm veya çarpımla 1. türevi tek kesirde yaz: f′(x) = (2 − ln x) / (2 x^(3/2)).',
            '2. türevi alıp sadeleştir: f″(x) = (3 ln x − 8) / (4 x^(5/2)); x > 0 için 4 x^(5/2) > 0 olduğundan işareti yalnızca 3 ln x − 8 belirler!',
            '3 ln x − 8 = 0 ⇒ ln x = 8/3 ⇒ x = e^(8/3): (0, e^(8/3)) aşağı konkav, (e^(8/3), ∞) yukarı konkav ve büküm noktası (e^(8/3), (8/3)e^(−4/3)).'
          ],
          formula: tex`f'(x)=\frac{2-\ln x}{2x^{3/2}},\qquad f''(x)=\frac{3\ln x-8}{4x^{5/2}}=0\iff x=e^{8/3},\quad B\!\left(e^{8/3},\,\frac{8}{3}e^{-4/3}\right)`
        },
        {
          title: 'Köklü kesirde iki zıt eğik asimptot: f(x) = √(4x² + 2x + 1)',
          when: 'Rasyonel olmayan köklü ifadede hem +∞ hem −∞ eğik asimptotları sorulduğunda:',
          steps: [
            'm_+ = lim[x→+∞] f(x)/x = +2, m_− = lim[x→−∞] f(x)/x = −2 (√(x²)/x = |x|/x nedeniyle!).',
            'b_+ = lim[x→+∞] (√(4x² + 2x + 1) − 2x) farkına eşlenik uygula: (2x + 1)/(√(4x²+2x+1) + 2x) → 2/4 = 1/2 ⇒ y = 2x + 1/2.',
            'b_− = lim[x→−∞] (√(4x² + 2x + 1) + 2x) farkına eşlenik uygula: (2x + 1)/(√(4x²+2x+1) − 2x) → 2/(−4) = −1/2 ⇒ y = −2x − 1/2.'
          ],
          formula: tex`x\to+\infty:\ y=2x+\frac12;\qquad x\to-\infty:\ y=-2x-\frac12`
        }
      ],
      trap: 'Paydanın sıfır olduğu yerde özgün tanım kümesini koru. Ortak çarpan sadeleşip limit sonlu çıkarsa orada düşey asimptot yerine giderilebilir bir delik vardır.',
      traps: [
        'Büküm veya ekstremum noktasının y koordinatını bulurken c sayısını yanlışlıkla f′(c) veya f″(c) içine koyup 0 yazma; ordinat her zaman özgün f(c) fonksiyonundan hesaplanır!',
        'Düşey asimptot x = a noktasında f′ veya f″ işaret değiştirse bile x = a tanım kümesinde olmadığı için ASLA yerel ekstremum veya büküm noktası olamaz!',
        '“Grafik asimptotu kesemez” yanılgısına düşme: düşey asimptot kesilemez ama yatay ve eğik asimptotlar sonlu bölgede kesilebilir (ör. x/(x²+1) eğrisi y = 0 yatay asimptotunu x = 0’da keser).',
        'f(x) = ln x / x gibi tanım kümesi (0, ∞) olan fonksiyonlarda tabloyu (−∞, ∞) üzerinden başlatma; 0’ın solunu tabloda kapat ve x → 0⁺ düşey asimptotunu kontrol et.'
      ]
    }
  ];
})();
