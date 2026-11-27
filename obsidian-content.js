/* Kullanıcının ev sunucusundaki Obsidian notlarından türetilen site ekleri. */
(() => {
  const content = window.MAT3_CONTENT;
  const gradient = content.modules.find(module => module.id === 'gradient');
  if (!gradient) return;

  gradient.sections.push({
    title: 'Seviye eğrisi ve gradyanın dikliği',
    body: 'f(x,y)=c denklemi, fonksiyonun aynı değeri aldığı noktaları birleştirir; bu eğriye seviye eğrisi denir. Yüzey z=f(x,y) ile yatay z=c düzleminin kesişimini zemine izdüşürmüş gibi düşünebilirsin. Düzgün bir noktada gradyan, seviye eğrisine diktir; bu nedenle eğrinin teğet doğrultusundaki yönlü türev sıfır olur.',
    formulaLatex: '\\begin{aligned} f(x,y)&=c,\\\\ \\nabla f(a,b)\\cdot\\mathbf{T}&=0\\quad(\\nabla f(a,b)\\ne\\mathbf{0})\\end{aligned}',
    tip: 'Gradyan eğri boyunca ilerlemez; eğriye dik, fonksiyon değerinin en hızlı arttığı yöne işaret eder.',
    guide: {
      goal: 'Aynı fonksiyon değerini veren eğriyi bul ve o eğrinin teğetini gradyanla ilişkilendir.',
      steps: [
        {title:'Seviye değerini belirle', body:'Eğri (a,b) noktasından geçiyorsa c=f(a,b) olur. Bu c değerini f(x,y)=c denklemine yerleştir.'},
        {title:'Gradyanı hesapla', body:'Önce fₓ ve fᵧ bul; sonra istenen noktada değerlendir. Sıfır olmayan bu vektör, seviye eğrisine normaldir.'},
        {title:'Teğet eğimini yaz', body:'Bir teğet doğrultusu T=(a,b) ise ∇f·T=0. Doğru denklemini verilen noktadan ve bu eğimden kur.'}
      ],
      check: {
        question:'∇f(1,2)=(2,4) ise (1,2) noktasındaki seviye eğrisi teğetinin eğimi nedir?',
        answer:'Teğet yönü gradyana dik olduğundan (2,4)·(1,m)=0. Buradan 2+4m=0 ve m=−1/2 çıkar.'
      }
    },
    deepDive: {
      why:[
        'f(x,y)=c koşulu bir sayı değil, düzlemde bir eğri tanımlar: eğrinin üzerindeki her noktada fonksiyon değeri aynıdır. Örneğin f=x²+y² için c=1, 4 ve 9 seçmek, merkezleri orijin olan üç farklı çember verir.',
        'Seviye eğrisi üzerinde küçük bir adım atarsan f değişmeden kalır. Bu yüzden gradyanın teğet yönündeki bileşeni sıfırdır. Gradyanın teğete dik olmasının nedeni budur.'
      ],
      when:'Yüzeyin aynı yükseklikte kaldığı eğriyi çizmek, o eğrinin teğetini bulmak veya gradyanla diklik ilişkisini açıklamak gerektiğinde.',
      reading:[
        'c: seçilen sabit fonksiyon değeri; farklı c değerleri farklı seviye eğrileri verir.',
        '∇f(a,b): (a,b) noktasındaki gradyan. Gradyan sıfır değilse düzgün seviye eğrisine diktir.',
        'T: eğrinin o noktadaki teğet yönü. İç çarpımın sıfır olması, T ile gradyanın dik olduğunu söyler.'
      ],
      worked:{
        question:'f(x,y)=x²+y² yüzeyinin (1,2) noktasından geçen seviye eğrisi ve teğeti',
        steps:[
          {text:'Önce bu noktadaki fonksiyon değerini bul. Bu değer seviye eğrisinin c sabitidir.',latex:'c=f(1,2)=1^2+2^2=5,\\qquad x^2+y^2=5'},
          {text:'Kısmi türevlerden gradyanı kur ve noktada değerlendir.',latex:'\\nabla f=(2x,2y),\\qquad \\nabla f(1,2)=(2,4)'},
          {text:'Teğet yönünü T=(1,m) al. Gradyanla iç çarpım sıfır olmalıdır; bu, teğetin eğimini verir.',latex:'(2,4)\\cdot(1,m)=0\\ \\Longrightarrow\\ 2+4m=0\\ \\Longrightarrow\\ m=-\\frac12'},
          {text:'Nokta–eğim biçimini yaz. Teğet doğrusu seviye çemberine bu noktada dokunur.',latex:'y-2=-\\frac12(x-1)'},
          {text:'Diklik kontrolü: doğrunun yönü (2,−1), gradyan (2,4). İç çarpımları gerçekten sıfırdır.',latex:'(2,4)\\cdot(2,-1)=4-4=0'}
        ]
      },
      mistake:'f(x,y)=c eğrisini yüzeyin teğet düzlemiyle karıştırma. Seviye eğrisi xy düzleminde bir eğridir; gradyan o eğrinin teğetine normaldir.'
    }
  });
  gradient.checklist.push('Seviye eğrisini f(x,y)=c ile yazıp gradyanın teğete dik olduğunu açıklıyorum.');
  gradient.questions.push({
    id:'gradient-obsidian-1',
    question:'f(x,y) fonksiyonunda P₀=(1,2) noktasında i+j yönündeki yönlü türev 2√2, −2j yönündeki yönlü türev −3. Aynı noktada −i−2j yönündeki yönlü türev nedir?',
    options:['−7/√5','−1/√5','7/√5','−7√5'],
    correctIndex:0,
    explanation:'Her yönü önce birim vektöre çevir. i+j için u=(1/√2,1/√2); (fₓ+fᵧ)/√2=2√2 olduğundan fₓ+fᵧ=4. −2j yönünün birim vektörü (0,−1); −fᵧ=−3 olduğundan fᵧ=3 ve fₓ=1. Böylece ∇f(1,2)=(1,3). İstenen yönün birim vektörü (−1/√5,−2/√5); iç çarpım −1/√5−6/√5=−7/√5.',
    origin:'Obsidian notu · “Çıkmış Mat 3 Sorusu”',
    originNote:'Kişisel notta sınav yılı veya oturumu belirtilmiyor; burada Obsidian notundan alınmış soru olarak işaretlenmiştir.'
  });

  content.obsidianPlan = {
    title:'Kısa oturumlu 12 günlük tüm dönem tekrar rotası',
    note:'Günde 45–60 dakikalık kısa tekrar oturumları için düzenlendi. İlk 7 gün 1. Vize (1–7. haftalar), sonraki 5 gün ise 2. Vize ve Final (9–15. haftalar) konularını kapsar; ana çalışma planının yanında günlük hızlı tekrar rotası olarak kullanabilirsin.',
    days:[
      {title:'Gün 1 · Kutupsal bölgeler, tanım kümesi ve seviye eğrisi',task:'Kutupsal eşitsizliklerle bölge çizimini, f(x,y) tanım kümesini (ters trigonometrik koşullar dâhil) ve f(x,y) = c seviye eğrisi/yüzeyi fikrini çalış.',links:[['Kutupsal eşitsizlikler','module/polar/10'],['Tanım kümesi','module/limits/0'],['Ters trig & seviye yüzeyi','module/limits/5'],['Seviye eğrisi','module/gradient/4']]},
      {title:'Gün 2 · Vektörler, nokta–düzlem uzaklığı ve uzay eğrileri',task:'İç ve vektörel çarpımı, nokta–düzlem uzaklığı formülünü ve uzay eğrisinde teğet doğru ile yay uzunluğunu pekiştir.',links:[['Vektörler','module/vectors/0'],['Nokta–düzlem uzaklığı','module/vectors/5'],['Uzay eğrisi & yay uzunluğu','module/vectors/6']]},
      {title:'Gün 3 · Çok değişkenli limit, kutupsal test ve süreklilik',task:'Yol testi, sıkıştırma ve kutupsal koordinatlarla limit testini karşılaştır; sürekliliğin üç şartını doğrula.',links:[['Yol testi','module/limits/2'],['Kutupsal limit testi','module/limits/6'],['Süreklilik','module/limits/4']]},
      {title:'Gün 4 · Kısmi türev, diferansiyellenebilirlik ve zincir kuralı',task:'Tanımdan kısmi türev ve diferansiyellenebilirlik koşulunu ayırt et; iki parametreli zincir kuralını ağaç diyagramıyla kur.',links:[['Kısmi türev','module/partials/0'],['Tanımdan türev & diferansiyel','module/partials/4'],['İki parametreli zincir','module/partials/5']]},
      {title:'Gün 5 · Gradyan ve yönlü türev',task:'Gradyan bileşenlerini bul, yön vektörünü birimleştir ve iç çarpımla yönlü türev ile en hızlı artış yönünü hesapla.',links:[['Gradyan','module/gradient/0'],['Yönlü türev','module/gradient/1'],['Notundaki soru','questions/gradient']]},
      {title:'Gün 6 · Seviye eğrisi teğeti, teğet düzlem ve normal',task:'Seviye eğrisi teğetinin gradyana dik olduğunu doğrula; z = f(x,y) yüzeyinin teğet düzlemini ve normal doğrusunu kur.',links:[['Teğet düzlem','module/gradient/2'],['Seviye eğrisi','module/gradient/4']]},
      {title:'Gün 7 · Ekstremum, 3B Lagrange ve 1. vize tekrarı',task:'İkinci türev testini ve 2B/3B Lagrange çarpanlarıyla mesafe optimizasyonunu özetle; 1–7. hafta sorularıyla kendini yokla.',links:[['İkinci türev testi','module/extrema/1'],['3B Lagrange','module/extrema/4'],['Ekstremum soruları','questions/extrema'],['Kısmi türev soruları','questions/partials']]},
      {title:'Gün 8 · İki katlı integraller, Fubini ve sıra değişimi',task:'Tip I / Tip II bölge sınırlarını çizimden oku, Fubini teoremiyle integrasyon sırasını tersine çevir ve Jakobiyen kavramını tanı.',links:[['Tip I ve Tip II','module/double-integrals/1'],['Sıra değiştirme','module/double-integrals/2'],['Jakobiyen kavramı','module/double-integrals/4'],['İki katlı sorular','questions/double-integrals']]},
      {title:'Gün 9 · Kutupsal iki katlı integral ve Jakobiyen dönüşümü',task:'dA = r dr dθ ile halka ve eksen dışı çember bölgelerini kur; doğrusal ve eliptik (u,v) dönüşümlerinde |J| çarpanını uygula.',links:[['Kutupsal dA = r dr dθ','module/polar-jacobian/0'],['Eksen dışı çemberler','module/polar-jacobian/1'],['Genel değişken dönüşümü','module/polar-jacobian/3'],['Doğrusal & eliptik dönüşüm','module/polar-jacobian/4']]},
      {title:'Gün 10 · Üç katlı integral ve silindirik koordinatlar',task:'Dik koordinatta z sınırlarını ve xy izdüşümünü belirle; paraboloid ve silindir hacim/kütle sorularında dV = r dz dr dθ kullan.',links:[['Dik koordinat & izdüşüm','module/triple-integrals/0'],['Hacim, kütle, ağırlık merkezi','module/triple-integrals/1'],['Silindirik koordinatlar','module/triple-integrals/2']]},
      {title:'Gün 11 · Küresel koordinatlar ve doğru sistem seçimi',task:'Thomas düzeniyle (φ pozitif z ekseninden) dV = ρ² sin φ dρ dφ dθ kur; küre–koni kesimlerinde dik, silindirik ve küresel seçimi kıyasla.',links:[['Küresel koordinatlar','module/triple-integrals/3'],['Doğru koordinat seçimi','module/triple-integrals/4'],['Üç katlı sorular','questions/triple-integrals']]},
      {title:'Gün 12 · Eğrisel integraller, konservatif alan ve Green Teoremi',task:'Skaler (ds) ile vektörel (dr) integrali ayır, konservatiflik testiyle potansiyel bul ve kapalı eğride yönelim kontrolüyle Green teoremini uygula.',links:[['Vektör eğrisel integral','module/line-integrals/1'],['Konservatif test & potansiyel','module/line-integrals/3'],['Green teoremi','module/line-integrals/4'],['Eğrisel & Green soruları','questions/line-integrals']]}
    ]
  };
})();
