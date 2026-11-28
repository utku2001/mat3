(() => {
  'use strict';
  const tex = String.raw;

  window.MAT1_CRITICAL_LATER = [
    {
      id: 'transcendentals',
      takeaway: 'Önce tanım kümesini ve ters fonksiyonun dalını belirle. Bileşkede iç türevi de hesaba kat.',
      points: [
        {
          title: 'Ters fonksiyonun türevinde karşılık gelen girdiyi bul',
          body: 'Tersin türevi b noktasında isteniyorsa önce f(a)=b denklemini çöz. Ters fonksiyonun var olduğu ve f′(a) sıfırdan farklı olduğu durumda asıl fonksiyonun a noktasındaki eğimini kullan.',
          formula: tex`(f^{-1})'(b)=\frac{1}{f'(a)}\quad (f(a)=b,\ f'(a)\ne 0)`,
          section: 0
        },
        {
          title: 'Üstel ve logaritmik bileşkede iç fonksiyonu ayır',
          body: 'Sabit tabanlı üstelin türevinde tabanın doğal logaritması çarpan gelir. Logaritmada önce iç ifadenin pozitif olduğu yerleri belirle. Genel taban için a>0 ve a≠1 al.',
          formula: tex`(a^u)'=a^u\ln(a)\,u',\qquad (\ln u)'=\frac{u'}{u},\qquad (\log_a u)'=\frac{u'}{u\ln a}`,
          section: 1
        },
        {
          title: 'Taban ve üs değişiyorsa logaritmik türev al',
          body: 'Pozitif tabanlı u(x) üzeri v(x) ifadesinde logaritma alarak üssü çarpana dönüştür. Çarpım kuralını uyguladıktan sonra elde ettiğin ifadeyi özgün fonksiyonla çarp.',
          formula: tex`(u^v)'=u^v\left(v'\ln u+v\frac{u'}{u}\right)\quad (u>0)`,
          section: 2
        },
        {
          title: 'Ters trigonometrik fonksiyonlarda dalı ve uçları kontrol et',
          body: 'arcsin çıktıları [−π/2, π/2], arccos çıktıları [0, π] aralığındadır. Her ikisinin girdisi [−1, 1] içinde olmalı ve temel türev formülleri açık aralıkta geçerlidir. arctan tüm reel sayılarda tanımlıdır.',
          formula: tex`(\arcsin x)'=\frac{1}{\sqrt{1-x^2}},\quad (\arccos x)'=-\frac{1}{\sqrt{1-x^2}},\quad (\arctan x)'=\frac{1}{1+x^2}`,
          section: 3
        },
        {
          title: 'Hiperbolik fonksiyonların ve terslerinin türevlerini ayır',
          body: 'sinh ve cosh birbirinin türevidir. Tersleri için arsinh tüm reelde, arcosh [1, ∞) üzerinde, artanh (−1, 1) üzerinde tanımlıdır. arcosh’un sonlu türev formülü x>1 ister.',
          formula: tex`\begin{aligned}(\sinh x)'&=\cosh x,\quad (\cosh x)'=\sinh x,\quad (\tanh x)'=\frac{1}{\cosh^2 x}\\ (\operatorname{arsinh}x)'&=\frac{1}{\sqrt{1+x^2}},\quad (\operatorname{arcosh}x)'=\frac{1}{\sqrt{x^2-1}},\quad (\operatorname{artanh}x)'=\frac{1}{1-x^2}\end{aligned}`,
          section: 5
        },
        {
          title: 'arccot, arcsec ve arccsc türevlerinde |u| mutlak değeri',
          body: 'Altı ters trigonometrik fonksiyon üç eşlenik çifte ayrılır: arccot türevi arctan türevinin, arccsc türevi arcsec türevinin tam eksisidir. arcsec u ve arccsc u türevlerinde |u| > 1 koşulu aranır ve paydadaki |u| mutlak değeri atlanırsa u < −1 bölgesinde işaret yanlış çıkar.',
          formula: tex`\begin{aligned}(\operatorname{arccot}u)'&=-\frac{u'}{1+u^2}\quad(u\in\mathbb R)\\ (\operatorname{arcsec}u)'&=\frac{u'}{|u|\sqrt{u^2-1}},\qquad (\operatorname{arccsc}u)'=-\frac{u'}{|u|\sqrt{u^2-1}}\quad(|u|>1)\end{aligned}`,
          section: 6
        },
        {
          title: 'Hiperbolik özdeşlikler ve tüm ters hiperbolik türevler',
          body: 'cosh²x − sinh²x = 1 özdeşliğinden 1 − tanh²x = sech²x ve coth²x − 1 = csch²x elde edilir; coth, sech ve csch türevlerinin üçü de eksi işaretlidir. artanh u (|u| < 1) ile arcoth u (|u| > 1) aynı u′/(1 − u²) kuralını ayrık tanım kümelerinde taşır; arsech u için 0 < u < 1, arcsch u için u ≠ 0 ve paydada |u| gerekir.',
          formula: tex`\begin{gathered}\cosh^2x-\sinh^2x=1,\quad 1-\tanh^2x=\operatorname{sech}^2x,\quad \coth^2x-1=\operatorname{csch}^2x\\ (\coth u)'=-\operatorname{csch}^2u\cdot u',\quad (\operatorname{sech}u)'=-\operatorname{sech}u\tanh u\cdot u',\quad (\operatorname{csch}u)'=-\operatorname{csch}u\coth u\cdot u'\\ (\operatorname{artanh}u)'=\frac{u'}{1-u^2}\ (|u|<1),\quad (\operatorname{arcoth}u)'=\frac{u'}{1-u^2}\ (|u|>1)\\ (\operatorname{arsech}u)'=-\frac{u'}{u\sqrt{1-u^2}}\ (0<u<1),\quad (\operatorname{arcsch}u)'=-\frac{u'}{|u|\sqrt{1+u^2}}\ (u\ne0)\end{gathered}`,
          section: 7
        },
        {
          title: 'Ters trigonometrik dik üçgen sadeleştirmesi ve (f⁻¹)″',
          body: 'sin(arccos x) veya tan(arcsin x) gibi bileşkelerde θ = arccos x (veya arcsin x) seçip esas daldaki işareti dik üçgenle belirle. Ters fonksiyonun ikinci türevi f(a) = b iken (f⁻¹)″(b) = −f″(a)/[f′(a)]³ formülüyle bulunur.',
          formula: tex`\tan(\arcsin x)=\frac{x}{\sqrt{1-x^2}}\ (|x|<1),\qquad (f^{-1})''(b)=-\frac{f''(a)}{[f'(a)]^3}`,
          section: 8
        }
      ],
      trap: 'Ters fonksiyon simgesi ile çarpmaya göre tersi ayır. Örneğin arcsin, sinüsün belirli bir aralıktaki tersidir. 1/sin x ifadesi kosekanttır.'
    },
    {
      id: 'lhopital-extrema',
      takeaway: 'Limitte belirsizlik türünü, ekstremumda adayların tanım kümesindeki yerini, teoremde varsayımları kontrol et.',
      points: [
        {
          title: 'L’Hôpital için önce bölümün biçimini belirle',
          body: '0/0 ya da ∞/∞ durumunda yaklaşma yönündeki türevlenebilirliği ve payda türevinin sıfır olmadığını kontrol et. Payı ve paydayı ayrı ayrı türevle. Yeni oranın sonlu veya sonsuz limiti varsa sonucu aktar. Her tekrardan önce koşulları yeniden incele.',
          formula: tex`\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}\quad\text{(L’Hôpital koşulları sağlandığında)}`,
          section: 0
        },
        {
          title: 'Çarpım, fark ve kuvvet belirsizliklerini dönüştür',
          body: '0·∞ biçiminde bir çarpanı ters çevirerek bölüm kur. ∞−∞ için ortak payda veya eşlenik dene. Pozitif tabanlı 1^∞, 0⁰ ve ∞⁰ biçimlerinde önce logaritmanın limitini bul, sonra üstel fonksiyonla geri dön.',
          formula: tex`u>0,\quad v\ln u\to \ell\quad\Longrightarrow\quad u^v\to e^{\ell}`,
          section: 1
        },
        {
          title: 'Mutlak ekstremum için uçları ve iç adayları karşılaştır',
          body: 'Sürekli fonksiyon kapalı ve sınırlı bir aralıkta minimum ve maksimum alır. İki uç noktayı ve tanımlı iç kritik noktaları listele. Türev sıfırken veya bulunmuyorken iç aday oluşur. Sonucu adaylarda f değerlerini karşılaştırarak bul.',
          formula: tex`\{a,b\}\cup\{c\in(a,b): f'(c)=0\ \text{veya } f'(c)\text{ yok}\}`,
          section: 2
        },
        {
          title: 'Rolle ve Ortalama Değer Teoreminin varsayımlarını yaz',
          body: 'Kapalı aralıkta süreklilik, açık aralıkta türevlenebilirlik gerekir. Ortalama Değer Teoremi bu aralıkta ortalama eğime eşit bir teğet eğimi garanti eder. Uç değerler eşitse Rolle teoremiyle eğim sıfır olur.',
          formula: tex`\exists c\in(a,b)\quad f'(c)=\frac{f(b)-f(a)}{b-a}`,
          section: 3
        },
        {
          title: 'Optimizasyonda önce değişkenin aralığını kur',
          body: 'Sözel kısıttan yararlanarak amaç fonksiyonunu tek değişkene indir. Değişkenin alabileceği değerleri baştan yaz. Kritik noktaları, varsa izinli uçları ve açık uçlardaki yaklaşma davranışını incele.',
          section: 4
        },
        {
          title: 'Cauchy ODT ve ODT ile eşitsizlik–sabitlik ispatları',
          body: 'Cauchy ODT iki fonksiyonun değişim oranını türev oranına bağlar ve 0/0 L’Hôpital kuralının teorik temelidir. Bir aralıkta f′ ≡ 0 ise f sabittir; ODT ayrıca |sin b − sin a| ≤ |b − a| ve x/(1+x) < ln(1+x) < x gibi klasik eşitsizlikleri doğrudan kanıtlar.',
          formula: tex`\frac{f'(c)}{g'(c)}=\frac{f(b)-f(a)}{g(b)-g(a)},\qquad |\sin b-\sin a|\le |b-a|`,
          section: 6
        }
      ],
      trap: 'Türevler oranı salınıyorsa L’Hôpital bu hesapta sonuç vermez. Asıl limiti belirlemek için sadeleştirme veya sıkıştırma gibi başka bir yöntem dene.'
    },
    {
      id: 'curve-analysis',
      takeaway: 'Önce tanım kümesini ve sınır davranışını belirle. Birinci türevle yönü, ikinci türevle konkavlığı çiz.',
      points: [
        {
          title: 'Birinci türevin işaretinden artış ve yerel ekstremumu oku',
          body: 'Tanım dışı noktalar ve kritik sayılar işaret tablosunun aralıklarını böler. Her aralıkta f′ işaretini belirle. Sürekli bir adayın iki yanında işaret değişirse artış ve azalışın yönü yerel ekstremumun türünü gösterir.',
          formula: tex`f':+\to-\Rightarrow\text{yerel maksimum},\qquad f':-\to+\Rightarrow\text{yerel minimum}`,
          section: 0
        },
        {
          title: 'Büküm noktası için konkavlığın değişimini göster',
          body: 'İkinci türevin sıfır olduğu veya bulunmadığı girdilerden aday çıkar. Adayın eğri üzerinde ve fonksiyonun orada sürekli olduğunu kontrol et. Ardından iki yandaki konkavlık yönlerini karşılaştır.',
          formula: tex`f''>0\Rightarrow\text{yukarı konkav},\qquad f''<0\Rightarrow\text{aşağı konkav}`,
          section: 1
        },
        {
          title: 'Durağan noktada ikinci türevle kısa test yap',
          body: 'İç noktada f′(c)=0 ve ikinci türev varsa, ikinci türev pozitifken yerel minimum, negatifken yerel maksimum oluşur. İkinci türev sıfırsa karar için birinci türevin işaretine veya doğrudan değer karşılaştırmasına dön.',
          formula: tex`f'(c)=0:\quad f''(c)>0\Rightarrow\text{yerel min},\quad f''(c)<0\Rightarrow\text{yerel max}`,
          section: 2
        },
        {
          title: 'Asimptotları uygun limitlerle doğrula',
          body: 'Düşey asimptot için en az bir tek taraflı limit sonsuz olmalı. Yatay ve eğik asimptotları sağ ve sol sonsuzda ayrı ara. Eğik doğru için sonlu ve sıfırdan farklı m ile sonlu b gerekir.',
          formula: tex`\begin{gathered}f(x)\to L\ \Rightarrow\ y=L\\ m=\lim\frac{f(x)}{x},\quad b=\lim(f(x)-mx)\end{gathered}`,
          section: 3
        },
        {
          title: 'Eğriyi çizerken koordinatları özgün fonksiyondan al',
          body: 'Tanım kümesini, simetriyi, eksen kesişimlerini ve asimptotları belirle. Artış ve konkavlık tablolarını her dalda birleştir. Kritik veya büküm adayının ordinatını f ile hesapla.',
          formula: tex`\text{Eğri üzerindeki nokta}\quad (c,f(c))`,
          section: 4
        },
        {
          title: 'Rasyonel dışı eğik asimptotlar ve özel eğri aileleri',
          body: '√(x²+2x+5) veya x e^(1/x) gibi rasyonel olmayan fonksiyonlarda m = lim f(x)/x ve b = lim(f(x) − mx) limitlerini +∞ ve −∞ uçlarında ayrı hesapla. Sivri uç (x^(2/3)) ve düşey teğet (x^(1/3)) noktalarını özel olarak işaretle.',
          formula: tex`m_\pm=\lim_{x\to\pm\infty}\frac{f(x)}{x},\qquad b_\pm=\lim_{x\to\pm\infty}\bigl(f(x)-m_\pm x\bigr)`,
          section: 6
        }
      ],
      trap: 'Paydanın sıfır olduğu yerde özgün tanım kümesini koru. Ortak çarpan sadeleşip limit sonlu çıkarsa orada düşey asimptot yerine giderilebilir bir delik vardır.'
    }
  ];
})();
