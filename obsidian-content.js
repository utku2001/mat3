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
    title:'Obsidian notlarındaki 7 günlük alternatif rota',
    note:'Notundaki rota günde 45–60 dakikalık kısa oturumlar için. Üç haftaya yayılan 5 ana oturumluk planın aynen duruyor; bu rota istersen her gün kısa tekrar yapmak için.',
    days:[
      {title:'Gün 1 · Fonksiyon ve seviye eğrisi',task:'f(x,y), tanım kümesi ve f(x,y)=c fikrini çalış. f=x²+y² için c=1,4,9 çemberlerini çiz.',links:[['Tanım kümesi','module/limits/0'],['Seviye eğrisi','module/gradient/4']]},
      {title:'Gün 2 · Kısmi türev',task:'Türev alırken diğer değişkeni sabit tut; iki kısmi türevi ayrı hesapla.',links:[['Kısmi türev','module/partials/0']]},
      {title:'Gün 3 · Vektörler ve iç çarpım',task:'Vektör normu, birim vektör ve iç çarpımla diklik kontrolünü hatırla.',links:[['Vektörler','module/vectors/0']]},
      {title:'Gün 4 · Gradyan',task:'Gradyan bileşenlerini bul; sıfır olmayan gradyanın en hızlı artış yönünü gösterdiğini açıkla.',links:[['Gradyan','module/gradient/0']]},
      {title:'Gün 5 · Yönlü türev',task:'Yön vektörünü birimleştir ve gradyanla iç çarpımını al.',links:[['Yönlü türev','module/gradient/1'],['Notundaki soru','questions/gradient']]},
      {title:'Gün 6 · Seviye eğrisinin teğeti',task:'Seviye denklemini yaz, gradyanı hesapla ve teğetin gradyana dik olduğunu doğrula.',links:[['Seviye eğrisi','module/gradient/4']]},
      {title:'Gün 7 · Tekrar ve kendini yokla',task:'Kısmi türev ile yönlü türevi ayırt et; teğet yönünde değişimin neden sıfır olduğunu kendi cümlelerinle anlat.',links:[['Gradyan soruları','questions/gradient'],['Kısmi türev soruları','questions/partials']]}
    ]
  };
})();
