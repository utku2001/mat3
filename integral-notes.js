(() => {
  'use strict';
  const R = String.raw;
  // MAT3 · Detaylı integral notu (Bilmen gerekenler → #notes/integral).
  // Bölüm yapısı: intro (düz metin), formulas [{l, f, n}], examples [{title, q, steps:[{t, f}], a}], pitfalls [düz metin].
  // Metin alanları Unicode matematik, f alanları KaTeX içindir. Tüm sonuçlar türev alınarak kontrol edildi.
  window.MAT3_INTEGRAL_NOTES = {
    title: 'Detaylı integral notu',
    lead: 'Alma kurallarından trigonometrik ve üstel fonksiyonlara, yöntem seçiminden genelleştirilmiş integrallere kadar MAT3’te kullandığın bütün tek değişkenli integral bilgisi. Her bölümde önce formüller, sonra adım adım örnekler, en sonda tuzaklar var.',
    chooser: [
      { when: 'Doğrudan tabloda var mı? (kuvvet, eˣ, sin, 1/(1+x²) …)', then: 'Temel tablo', id: 'tablo' },
      { when: 'Bir iç fonksiyon ve onun türevi çarpım hâlinde', then: 'Değişken değiştirme', id: 'degisken' },
      { when: 'İki farklı türde fonksiyonun çarpımı (x·eˣ, x·sin x, ln x, arctan x)', then: 'Kısmi integrasyon (LAPTÜ)', id: 'kismi' },
      { when: 'sinᵐ·cosⁿ, tanᵐ·secⁿ, sin(mx)cos(nx)', then: 'Trigonometrik integraller', id: 'trig' },
      { when: '√(a² − x²), √(a² + x²), √(x² − a²)', then: 'Trigonometrik dönüşüm', id: 'trigdonusum' },
      { when: 'Polinom / polinom', then: 'Kısmi kesirler (önce dereceyi kontrol et)', id: 'kesir' },
      { when: 'Sınır sonsuz ya da integrand sınırda tanımsız', then: 'Genelleştirilmiş integral', id: 'has-olmayan' }
    ],
    chapters: [
      {
        id: 'temel',
        title: '1 · Temel kavramlar ve integral alma kuralları',
        intro: 'F′ = f ise F, f’nin bir ilkelidir. Belirsiz integral bütün ilkelleri, belirli integral ise bir sayıyı (işaretli alanı) verir. Analizin temel teoremi ikisini birbirine bağlar.',
        formulas: [
          { l: 'Belirsiz integral', f: R`\int f(x)\,dx=F(x)+C\iff F'(x)=f(x)`, n: 'C keyfi sabittir; sonucu türev alarak kontrol et.' },
          { l: 'Doğrusallık', f: R`\int\bigl(\alpha f+\beta g\bigr)\,dx=\alpha\int f\,dx+\beta\int g\,dx`, n: 'Çarpımın veya bölümün integrali, integrallerin çarpımı/bölümü DEĞİLDİR.' },
          { l: 'Türevin integrali', f: R`\int f'(x)\,dx=f(x)+C,\qquad \frac{d}{dx}\int f(x)\,dx=f(x)` },
          { l: 'Temel teorem (1. kısım)', f: R`\frac{d}{dx}\int_a^x f(t)\,dt=f(x)`, n: 'f sürekli olmalı.' },
          { l: 'Temel teorem (2. kısım)', f: R`\int_a^b f(x)\,dx=F(b)-F(a)=\Bigl[F(x)\Bigr]_a^b` },
          { l: 'Değişken sınırlı türev (Leibniz)', f: R`\frac{d}{dx}\int_{h(x)}^{g(x)}f(t)\,dt=f\bigl(g(x)\bigr)g'(x)-f\bigl(h(x)\bigr)h'(x)` },
          { l: 'Sınırların özellikleri', f: R`\int_a^a f=0,\qquad \int_b^a f=-\int_a^b f,\qquad \int_a^b f=\int_a^c f+\int_c^b f` },
          { l: 'Karşılaştırma ve mutlak değer', f: R`f\le g\Rightarrow\int_a^b f\le\int_a^b g,\qquad \left|\int_a^b f\right|\le\int_a^b|f|` },
          { l: 'Ortalama değer', f: R`f_{\text{ort}}=\frac{1}{b-a}\int_a^b f(x)\,dx`, n: 'Sürekli f için bu değer [a, b]’de en az bir c noktasında alınır.' },
          { l: 'İç fonksiyon doğrusal ise', f: R`\int f(ax+b)\,dx=\frac{1}{a}F(ax+b)+C\qquad(a\ne0)`, n: 'Örn. ∫cos(3x − 1) dx = sin(3x − 1)/3 + C.' }
        ],
        examples: [
          {
            title: 'Doğrusallıkla terim terim',
            q: '∫ (3x² − 4/x + 2eˣ − 5) dx',
            steps: [
              { t: 'Her terimi ayrı integre et; sabit çarpanları dışarı al.', f: R`3\int x^2dx-4\int\frac{dx}{x}+2\int e^xdx-5\int dx` },
              { t: 'Kuvvet kuralı, 1/x kuralı ve eˣ kuralını uygula.', f: R`x^3-4\ln|x|+2e^x-5x+C` }
            ],
            a: 'x³ − 4 ln|x| + 2eˣ − 5x + C'
          },
          {
            title: 'Değişken sınırlı integralin türevi',
            q: 'F(x) = ∫ₓ^(x²) eᵗ² dt ise F′(x) = ?',
            steps: [
              { t: 'Leibniz kuralında g(x) = x², h(x) = x.', f: R`F'(x)=e^{(x^2)^2}\cdot2x-e^{x^2}\cdot1` }
            ],
            a: 'F′(x) = 2x·e^(x⁴) − e^(x²)'
          }
        ],
        pitfalls: [
          'Belirsiz integralde + C yazmayı unutma; belirli integralde C gerekmez.',
          'F(b) − F(a) sırasını ters çevirme; alt sınır çıkarılır.',
          'Belirli integral işaretli alandır: eksen altındaki parça negatif sayılır. Geometrik alan için |f| al ve sıfır noktalarında böl.'
        ]
      },
      {
        id: 'tablo',
        title: '2 · Temel integral tablosu',
        intro: 'Her satır bir türev formülünün tersidir. Bu tablo, diğer bütün yöntemlerin vardığı son duraktır; hepsini görünce tanıyabilmelisin.',
        formulas: [
          { l: 'Kuvvet kuralı', f: R`\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\qquad(n\ne-1)`, n: '√x = x^(1/2), 1/x³ = x^(−3) yazarak uygula.' },
          { l: '1/x', f: R`\int\frac{dx}{x}=\ln|x|+C`, n: 'Mutlak değer şart: x < 0 için de geçerli olsun diye.' },
          { l: 'Üstel', f: R`\int e^x\,dx=e^x+C,\qquad \int a^x\,dx=\frac{a^x}{\ln a}+C\ \ (a>0,\ a\ne1)` },
          { l: 'Sinüs ve kosinüs', f: R`\int\sin x\,dx=-\cos x+C,\qquad \int\cos x\,dx=\sin x+C` },
          { l: 'sec² ve csc²', f: R`\int\sec^2x\,dx=\tan x+C,\qquad \int\csc^2x\,dx=-\cot x+C` },
          { l: 'sec·tan ve csc·cot', f: R`\int\sec x\tan x\,dx=\sec x+C,\qquad \int\csc x\cot x\,dx=-\csc x+C` },
          { l: 'tan ve cot', f: R`\int\tan x\,dx=-\ln|\cos x|+C=\ln|\sec x|+C,\qquad \int\cot x\,dx=\ln|\sin x|+C`, n: 'tan x = sin x / cos x, u = cos x.' },
          { l: 'sec ve csc', f: R`\int\sec x\,dx=\ln|\sec x+\tan x|+C,\qquad \int\csc x\,dx=-\ln|\csc x+\cot x|+C` },
          { l: 'arctan kalıbı', f: R`\int\frac{dx}{1+x^2}=\arctan x+C,\qquad \int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa+C` },
          { l: 'arcsin kalıbı', f: R`\int\frac{dx}{\sqrt{1-x^2}}=\arcsin x+C,\qquad \int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C\ \ (a>0)` },
          { l: 'arcsec kalıbı', f: R`\int\frac{dx}{x\sqrt{x^2-a^2}}=\frac1a\operatorname{arcsec}\frac{|x|}{a}+C\ \ (a>0)` },
          { l: 'Kareler farkı', f: R`\int\frac{dx}{x^2-a^2}=\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right|+C,\qquad \int\frac{dx}{a^2-x^2}=\frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right|+C` },
          { l: 'Kök içinde ±a²', f: R`\int\frac{dx}{\sqrt{x^2\pm a^2}}=\ln\left|x+\sqrt{x^2\pm a^2}\right|+C` },
          { l: 'Türevi payda olan kesir', f: R`\int\frac{f'(x)}{f(x)}\,dx=\ln|f(x)|+C`, n: 'Pay, paydanın türevinin sabit katıysa bu kalıba getir.' },
          { l: 'Kuvvet zinciri', f: R`\int f(x)^n f'(x)\,dx=\frac{f(x)^{n+1}}{n+1}+C\ \ (n\ne-1),\qquad \int\frac{f'(x)}{\sqrt{f(x)}}\,dx=2\sqrt{f(x)}+C` }
        ],
        examples: [
          {
            title: 'arctan kalıbına getirme',
            q: '∫ dx / (x² + 9)',
            steps: [ { t: 'a² = 9, a = 3.', f: R`\int\frac{dx}{3^2+x^2}=\frac13\arctan\frac x3+C` } ],
            a: '(1/3) arctan(x/3) + C'
          },
          {
            title: 'f′/f kalıbı',
            q: '∫ (6x + 3)/(x² + x + 1) dx',
            steps: [
              { t: 'Paydanın türevi 2x + 1; pay bunun 3 katı.', f: R`3\int\frac{2x+1}{x^2+x+1}\,dx` },
              { t: 'x² + x + 1 > 0 olduğundan mutlak değere gerek kalmaz.', f: R`3\ln\bigl(x^2+x+1\bigr)+C` }
            ],
            a: '3 ln(x² + x + 1) + C'
          }
        ],
        pitfalls: [
          '∫ dx/x = x⁰/0 değildir; n = −1 durumu ln|x| verir.',
          '∫ sin x dx = −cos x (eksi işaret!), ama (sin x)′ = cos x. Yön karıştırmamak için sonucu türev alarak kontrol et.',
          '∫ dx/(1 + x²) = arctan x, ama ∫ x dx/(1 + x²) = ½ ln(1 + x²). Payda x varsa f′/f kalıbıdır.'
        ]
      },
      {
        id: 'ustel',
        title: '3 · Üstel ve logaritmik fonksiyonlar',
        intro: 'eˣ türevi ve integrali kendisi olan tek fonksiyondur; ln x ise doğrudan integre edilemez, kısmi integrasyonla alınır. eˣ ile trigonometrik çarpımlar döngüsel kısmi integrasyon ister.',
        formulas: [
          { l: 'İç katsayılı üstel', f: R`\int e^{kx}\,dx=\frac{e^{kx}}{k}+C,\qquad \int a^{kx}\,dx=\frac{a^{kx}}{k\ln a}+C\qquad(k\ne0)` },
          { l: 'Üste fonksiyon', f: R`\int f'(x)\,e^{f(x)}\,dx=e^{f(x)}+C`, n: 'Örn. ∫ 2x e^(x²) dx = e^(x²) + C; ∫ x e^(−x²) dx = −½ e^(−x²) + C.' },
          { l: 'ln x', f: R`\int\ln x\,dx=x\ln x-x+C`, n: 'u = ln x, dv = dx ile kısmi integrasyon.' },
          { l: 'logₐ x', f: R`\int\log_a x\,dx=\frac{x\ln x-x}{\ln a}+C,\qquad \log_a x=\frac{\ln x}{\ln a}` },
          { l: 'ln x / x ve 1/(x ln x)', f: R`\int\frac{\ln x}{x}\,dx=\frac{(\ln x)^2}{2}+C,\qquad \int\frac{dx}{x\ln x}=\ln|\ln x|+C` },
          { l: 'xⁿ ln x', f: R`\int x^n\ln x\,dx=\frac{x^{n+1}}{n+1}\ln x-\frac{x^{n+1}}{(n+1)^2}+C\qquad(n\ne-1)` },
          { l: 'x·eᵃˣ ve tablo yöntemi', f: R`\int xe^{ax}\,dx=\frac{e^{ax}}{a^2}(ax-1)+C,\qquad \int x^2e^x\,dx=e^x\bigl(x^2-2x+2\bigr)+C` },
          { l: 'eᵃˣ sin bx ve eᵃˣ cos bx', f: R`\begin{gathered}\int e^{ax}\sin bx\,dx=\frac{e^{ax}\bigl(a\sin bx-b\cos bx\bigr)}{a^2+b^2}+C\\ \int e^{ax}\cos bx\,dx=\frac{e^{ax}\bigl(a\cos bx+b\sin bx\bigr)}{a^2+b^2}+C\end{gathered}`, n: 'İki kez kısmi integrasyon; aynı integral geri gelir, denklem gibi çöz.' },
          { l: 'Sık kullanılan belirli integraller', f: R`\int_0^\infty e^{-ax}\,dx=\frac1a\ (a>0),\qquad \int_0^\infty x^ne^{-x}\,dx=n!,\qquad \int_0^1 \ln x\,dx=-1` },
          { l: 'Gauss integrali', f: R`\int_{-\infty}^{\infty}e^{-x^2}\,dx=\sqrt\pi,\qquad \int_{-\infty}^{\infty}e^{-ax^2}\,dx=\sqrt{\frac\pi a}\ (a>0)`, n: 'İlkeli kapalı biçimde yazılamaz; MAT3’te kutupsal iki katlı integralle bulunur.' },
          { l: 'Logaritma kuralları (sadeleştirme için)', f: R`\ln(ab)=\ln a+\ln b,\quad \ln\frac ab=\ln a-\ln b,\quad \ln a^r=r\ln a,\quad e^{\ln x}=x` }
        ],
        examples: [
          {
            title: 'ln x’in belirli integrali',
            q: '∫₁^e ln x dx',
            steps: [
              { t: 'İlkel: x ln x − x.', f: R`\Bigl[x\ln x-x\Bigr]_1^e=(e\cdot1-e)-(1\cdot0-1)` }
            ],
            a: '1'
          },
          {
            title: 'Döngüsel kısmi integrasyon',
            q: '∫ eˣ sin x dx',
            steps: [
              { t: 'u = sin x, dv = eˣ dx.', f: R`I=e^x\sin x-\int e^x\cos x\,dx` },
              { t: 'Tekrar u = cos x, dv = eˣ dx.', f: R`I=e^x\sin x-\Bigl(e^x\cos x+\int e^x\sin x\,dx\Bigr)=e^x\sin x-e^x\cos x-I` },
              { t: 'I’yı sola topla: 2I = eˣ(sin x − cos x).', f: R`I=\frac{e^x(\sin x-\cos x)}{2}+C` }
            ],
            a: 'eˣ(sin x − cos x)/2 + C'
          },
          {
            title: 'Üste fonksiyon, belirli integral',
            q: '∫₀¹ x e^(x²) dx',
            steps: [
              { t: 'u = x², du = 2x dx; sınırlar 0 → 0, 1 → 1.', f: R`\frac12\int_0^1e^u\,du=\frac12(e-1)` }
            ],
            a: '(e − 1)/2'
          }
        ],
        pitfalls: [
          '∫ e^(x²) dx temel fonksiyonlarla yazılamaz. MAT3’te böyle bir iç integral görürsen sırayı değiştir veya kutupsala geç.',
          '∫ eᵏˣ dx = eᵏˣ/k; k ile bölmeyi unutma. ∫ e^(−x) dx = −e^(−x) + C.',
          'ln(a + b) ≠ ln a + ln b. Logaritma kurallarını yalnız çarpım, bölüm ve kuvvete uygula.'
        ]
      },
      {
        id: 'degisken',
        title: '4 · Değişken değiştirme (u-dönüşümü)',
        intro: 'Zincir kuralının tersidir. İntegralde bir iç fonksiyon ve (sabit çarpanı dışında) onun türevi varsa u = iç fonksiyon seç; integral tablodaki bir kalıba iner.',
        formulas: [
          { l: 'Kural', f: R`\int f\bigl(g(x)\bigr)g'(x)\,dx=\int f(u)\,du,\qquad u=g(x),\ du=g'(x)\,dx` },
          { l: 'Belirli integralde sınırlar', f: R`\int_a^b f\bigl(g(x)\bigr)g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du`, n: 'Sınırları u’ya çevir ve x’e geri dönme; ya da x’e dönüp eski sınırları kullan. İkisini karıştırma.' },
          { l: 'Köklü doğrusal ifade', f: R`\sqrt{ax+b}\ \text{görürsen}\ u=\sqrt{ax+b},\ x=\frac{u^2-b}{a},\ dx=\frac{2u}{a}\,du` },
          { l: 'Tipik u seçimleri', f: R`\begin{gathered}\int x(x^2+1)^5dx:\ u=x^2+1\qquad \int\frac{\cos x}{1+\sin x}dx:\ u=1+\sin x\\ \int\frac{e^x}{1+e^{2x}}dx:\ u=e^x\Rightarrow\arctan e^x\qquad \int\frac{(\ln x)^3}{x}dx:\ u=\ln x\end{gathered}` }
        ],
        examples: [
          {
            title: 'Kuvvet içinde iç fonksiyon',
            q: '∫ x(x² + 1)⁵ dx',
            steps: [
              { t: 'u = x² + 1, du = 2x dx ⇒ x dx = du/2.', f: R`\frac12\int u^5\,du=\frac{u^6}{12}+C` }
            ],
            a: '(x² + 1)⁶/12 + C'
          },
          {
            title: 'Kök içinde doğrusal ifade',
            q: '∫ x√(x + 1) dx',
            steps: [
              { t: 'u = x + 1, x = u − 1, dx = du.', f: R`\int(u-1)u^{1/2}\,du=\int\bigl(u^{3/2}-u^{1/2}\bigr)du` },
              { t: 'Kuvvet kuralı ve geri yerine koyma.', f: R`\frac25(x+1)^{5/2}-\frac23(x+1)^{3/2}+C` }
            ],
            a: '(2/5)(x + 1)^(5/2) − (2/3)(x + 1)^(3/2) + C'
          },
          {
            title: 'Belirli integralde sınır değiştirme',
            q: '∫₀^(π/2) sin x cos² x dx',
            steps: [
              { t: 'u = cos x, du = −sin x dx; x = 0 → u = 1, x = π/2 → u = 0.', f: R`-\int_1^0u^2\,du=\int_0^1u^2\,du=\frac13` }
            ],
            a: '1/3'
          }
        ],
        pitfalls: [
          'dx’i du cinsinden yazmadan dönüşüm yapma; integralde x kalırsa u seçimi yanlıştır ya da x’i u ile ifade etmen gerekir.',
          'Belirli integralde u’ya geçip eski x sınırlarını kullanmak en sık hatadır.',
          'Sabit çarpan farkı sorun değil (2x yerine x var → ½ çarpanı), ama değişken farkı sorundur (x yerine x² olamaz).'
        ]
      },
      {
        id: 'kismi',
        title: '5 · Kısmi integrasyon',
        intro: 'Çarpım kuralının tersidir. Türevi alındıkça basitleşen parçayı u, kolay integre edilen parçayı dv seç. Sıra için LAPTÜ: Logaritma, Arc (ters trigonometrik), Polinom, Trigonometrik, Üstel — listede önce gelen u olur.',
        formulas: [
          { l: 'Kural', f: R`\int u\,dv=uv-\int v\,du,\qquad \int_a^b u\,dv=\Bigl[uv\Bigr]_a^b-\int_a^b v\,du` },
          { l: 'LAPTÜ sırası', f: R`\underbrace{\ln x}_{L}\ \succ\ \underbrace{\arctan x,\ \arcsin x}_{A}\ \succ\ \underbrace{x^n}_{P}\ \succ\ \underbrace{\sin x,\ \cos x}_{T}\ \succ\ \underbrace{e^x}_{\text{Ü}}`, n: 'Önce gelen u, sonra gelen dv.' },
          { l: 'Ters trigonometrik fonksiyonlar', f: R`\begin{gathered}\int\arctan x\,dx=x\arctan x-\tfrac12\ln(1+x^2)+C\\ \int\arcsin x\,dx=x\arcsin x+\sqrt{1-x^2}+C\end{gathered}`, n: 'u = ters fonksiyon, dv = dx.' },
          { l: 'Polinom × trigonometrik', f: R`\int x\sin x\,dx=-x\cos x+\sin x+C,\qquad \int x\cos x\,dx=x\sin x+\cos x+C` },
          { l: 'Tablo yöntemi', f: R`\int x^2e^{x}dx:\quad \begin{array}{c|c}u\text{ türevleri}&dv\text{ integralleri}\\\hline x^2\ (+)&e^x\\ 2x\ (-)&e^x\\ 2\ (+)&e^x\\ 0&e^x\end{array}\ \Rightarrow\ e^x(x^2-2x+2)+C`, n: 'u’nun türevleri sıfıra inene kadar çapraz çarp, işaretleri +, −, +, … dönüşümlü al.' },
          { l: 'İndirgeme formülü', f: R`\int\sin^nx\,dx=-\frac{\sin^{n-1}x\cos x}{n}+\frac{n-1}{n}\int\sin^{n-2}x\,dx` }
        ],
        examples: [
          {
            title: 'Polinom × üstel',
            q: '∫ x eˣ dx',
            steps: [
              { t: 'LAPTÜ: u = x (P), dv = eˣ dx (Ü); du = dx, v = eˣ.', f: R`xe^x-\int e^x\,dx=xe^x-e^x+C` }
            ],
            a: 'eˣ(x − 1) + C'
          },
          {
            title: 'Logaritma × polinom',
            q: '∫ x ln x dx',
            steps: [
              { t: 'u = ln x, dv = x dx; du = dx/x, v = x²/2.', f: R`\frac{x^2}{2}\ln x-\int\frac{x^2}{2}\cdot\frac1x\,dx=\frac{x^2}{2}\ln x-\frac{x^2}{4}+C` }
            ],
            a: '(x²/2) ln x − x²/4 + C'
          },
          {
            title: 'Belirli integral',
            q: '∫₀^π x sin x dx',
            steps: [
              { t: 'u = x, dv = sin x dx; v = −cos x.', f: R`\Bigl[-x\cos x\Bigr]_0^\pi+\int_0^\pi\cos x\,dx=\pi+\Bigl[\sin x\Bigr]_0^\pi=\pi` }
            ],
            a: 'π'
          }
        ],
        pitfalls: [
          'u ve dv’yi ters seçersen integral zorlaşır (x eˣ’te u = eˣ seçmek x²/2 üretir). Zorlaşıyorsa geri dön ve yer değiştir.',
          'Belirli integralde [uv] terimini sınırlarda değerlendirmeyi unutma.',
          'Döngüsel durumda (eˣ sin x) aynı integral geri geldiğinde durma; denklemi çöz.'
        ]
      },
      {
        id: 'trig',
        title: '6 · Trigonometrik integraller',
        intro: 'Kuvvetlerin tek mi çift mi olduğuna bak: tek kuvvetten bir çarpanı ayır ve kalanını özdeşlikle diğer fonksiyona çevir; ikisi de çiftse yarım açı formülleriyle kuvveti düşür.',
        formulas: [
          { l: 'Kare indirgeme', f: R`\sin^2x=\frac{1-\cos2x}{2},\qquad \cos^2x=\frac{1+\cos2x}{2},\qquad \sin x\cos x=\frac{\sin2x}{2}` },
          { l: 'Hazır kare integralleri', f: R`\int\sin^2x\,dx=\frac x2-\frac{\sin2x}{4}+C,\qquad \int\cos^2x\,dx=\frac x2+\frac{\sin2x}{4}+C` },
          { l: 'tan² ve sec³', f: R`\int\tan^2x\,dx=\tan x-x+C,\qquad \int\sec^3x\,dx=\tfrac12\bigl(\sec x\tan x+\ln|\sec x+\tan x|\bigr)+C` },
          { l: 'sinᵐx cosⁿx kuralı', f: R`\begin{cases}m\text{ tek}:&\sin x\text{ ayır},\ \sin^2=1-\cos^2,\ u=\cos x\\ n\text{ tek}:&\cos x\text{ ayır},\ \cos^2=1-\sin^2,\ u=\sin x\\ m,n\text{ çift}:&\text{kare indirgeme (tekrar tekrar)}\end{cases}` },
          { l: 'tanᵐx secⁿx kuralı', f: R`\begin{cases}n\text{ çift}:&\sec^2x\text{ ayır},\ \sec^2=1+\tan^2,\ u=\tan x\\ m\text{ tek}:&\sec x\tan x\text{ ayır},\ \tan^2=\sec^2-1,\ u=\sec x\end{cases}` },
          { l: 'Çarpımdan toplama', f: R`\begin{gathered}\sin A\cos B=\tfrac12\bigl[\sin(A-B)+\sin(A+B)\bigr]\\ \sin A\sin B=\tfrac12\bigl[\cos(A-B)-\cos(A+B)\bigr]\\ \cos A\cos B=\tfrac12\bigl[\cos(A-B)+\cos(A+B)\bigr]\end{gathered}`, n: '∫ sin(mx) cos(nx) dx gibi farklı açılı çarpımlarda kullan.' },
          { l: 'Wallis (0 ile π/2 arası)', f: R`\int_0^{\pi/2}\sin^nx\,dx=\int_0^{\pi/2}\cos^nx\,dx=\begin{cases}\dfrac{(n-1)!!}{n!!}\cdot\dfrac\pi2,&n\text{ çift}\\[2mm] \dfrac{(n-1)!!}{n!!},&n\text{ tek}\end{cases}`, n: 'Örn. n = 2: π/4, n = 3: 2/3, n = 4: 3π/16. (5!! = 5·3·1)' },
          { l: 'Tam periyotta sonuçlar', f: R`\int_0^{2\pi}\sin^2x\,dx=\int_0^{2\pi}\cos^2x\,dx=\pi,\qquad \int_0^{2\pi}\sin x\cos x\,dx=0,\qquad \int_0^{\pi}\sin x\,dx=2` },
          { l: 'Diklik bağıntıları', f: R`\int_{-\pi}^{\pi}\sin mx\cos nx\,dx=0,\qquad \int_{-\pi}^{\pi}\sin mx\sin nx\,dx=\begin{cases}0,&m\ne n\\ \pi,&m=n\end{cases}`, n: 'm, n pozitif tam sayı; cos·cos için de aynı sonuç.' }
        ],
        examples: [
          {
            title: 'Tek kuvvet',
            q: '∫ sin³x dx',
            steps: [
              { t: 'Bir sin x ayır, sin²x = 1 − cos²x yaz, u = cos x.', f: R`\int(1-\cos^2x)\sin x\,dx=-\int(1-u^2)\,du` },
              { t: 'Geri yerine koy.', f: R`-\cos x+\frac{\cos^3x}{3}+C` }
            ],
            a: '−cos x + cos³x/3 + C'
          },
          {
            title: 'İki çift kuvvet',
            q: '∫ sin²x cos²x dx',
            steps: [
              { t: 'sin x cos x = sin 2x / 2.', f: R`\int\frac{\sin^22x}{4}\,dx=\frac18\int\bigl(1-\cos4x\bigr)\,dx` },
              { t: 'İntegre et.', f: R`\frac x8-\frac{\sin4x}{32}+C` }
            ],
            a: 'x/8 − sin 4x/32 + C'
          },
          {
            title: 'sec’in çift kuvveti',
            q: '∫ sec⁴x dx',
            steps: [
              { t: 'sec²x ayır, kalan sec²x = 1 + tan²x, u = tan x.', f: R`\int(1+\tan^2x)\sec^2x\,dx=\int(1+u^2)\,du` }
            ],
            a: 'tan x + tan³x/3 + C'
          }
        ],
        pitfalls: [
          '∫ sin²x dx ≠ sin³x/3. Kuvvet kuralı yalnız iç fonksiyonun türevi çarpan olarak varsa uygulanır.',
          'Kare indirgemede açı ikiye katlanır: cos²(2x) = (1 + cos 4x)/2.',
          'MAT3’te kutupsal alanda r² = a² cos²(nθ) gibi ifadeler bu bölümle çözülür; θ aralığına dikkat.'
        ]
      },
      {
        id: 'trigdonusum',
        title: '7 · Trigonometrik dönüşüm',
        intro: 'Kök içinde iki karenin toplamı veya farkı varsa x’i trigonometrik fonksiyonla değiştir; Pisagor özdeşliği kökü yok eder. Sonucu x’e geri çevirmek için dik üçgen çiz.',
        formulas: [
          { l: 'Üç temel dönüşüm', f: R`\begin{array}{lll}\sqrt{a^2-x^2}&x=a\sin\theta&\sqrt{\ \cdot\ }=a\cos\theta\\ \sqrt{a^2+x^2}&x=a\tan\theta&\sqrt{\ \cdot\ }=a\sec\theta\\ \sqrt{x^2-a^2}&x=a\sec\theta&\sqrt{\ \cdot\ }=a\tan\theta\end{array}`, n: 'dx: a cos θ dθ, a sec²θ dθ, a sec θ tan θ dθ.' },
          { l: 'Kareye tamamlama', f: R`x^2+bx+c=\left(x+\frac b2\right)^2+\left(c-\frac{b^2}{4}\right)`, n: 'Örn. ∫ dx/(x² + 2x + 5) = ∫ dx/((x + 1)² + 4) = ½ arctan((x + 1)/2) + C.' },
          { l: 'Hazır sonuçlar', f: R`\begin{gathered}\int\sqrt{a^2-x^2}\,dx=\frac x2\sqrt{a^2-x^2}+\frac{a^2}{2}\arcsin\frac xa+C\\ \int_0^a\sqrt{a^2-x^2}\,dx=\frac{\pi a^2}{4}\quad(\text{çeyrek daire})\end{gathered}` },
          { l: 'Yarım açı dönüşümü (Weierstrass)', f: R`t=\tan\frac x2:\quad \sin x=\frac{2t}{1+t^2},\quad \cos x=\frac{1-t^2}{1+t^2},\quad dx=\frac{2\,dt}{1+t^2}`, n: 'sin ve cos’un rasyonel ifadelerinde (ör. 1/(2 + cos x)) son çare.' }
        ],
        examples: [
          {
            title: 'a² + x² kökü',
            q: '∫ dx / (x²√(x² + 4))',
            steps: [
              { t: 'x = 2 tan θ, dx = 2 sec²θ dθ, √(x² + 4) = 2 sec θ.', f: R`\int\frac{2\sec^2\theta\,d\theta}{4\tan^2\theta\cdot2\sec\theta}=\frac14\int\frac{\cos\theta}{\sin^2\theta}\,d\theta` },
              { t: 'u = sin θ ile −1/(4 sin θ). Üçgenden sin θ = x/√(x² + 4).', f: R`-\frac{1}{4\sin\theta}+C=-\frac{\sqrt{x^2+4}}{4x}+C` }
            ],
            a: '−√(x² + 4)/(4x) + C'
          },
          {
            title: 'Çeyrek daire alanı',
            q: '∫₀² √(4 − x²) dx',
            steps: [
              { t: 'x = 2 sin θ, θ: 0 → π/2; √(4 − x²) = 2 cos θ, dx = 2 cos θ dθ.', f: R`\int_0^{\pi/2}4\cos^2\theta\,d\theta=4\cdot\frac\pi4` }
            ],
            a: 'π (yarıçapı 2 olan dairenin dörtte biri)'
          }
        ],
        pitfalls: [
          'Kök içi tek kare değilse (x² + 2x + 5) önce kareye tamamla.',
          'Belirli integralde θ sınırlarını bul; x’e geri dönmek gerekmez.',
          'MAT3’te √(a² − x²) içeren iki katlı integrallerde trigonometrik dönüşüm yerine çoğu zaman kutupsal koordinat daha kısadır.'
        ]
      },
      {
        id: 'kesir',
        title: '8 · Rasyonel fonksiyonlar ve kısmi kesirler',
        intro: 'P(x)/Q(x) integralinde önce dereceye bak: der P ≥ der Q ise polinom bölmesi yap. Sonra paydayı çarpanlara ayır ve her çarpan için uygun kesri yaz.',
        formulas: [
          { l: 'Ayrık doğrusal çarpanlar', f: R`\frac{P(x)}{(x-a)(x-b)}=\frac{A}{x-a}+\frac{B}{x-b}\ \Rightarrow\ A\ln|x-a|+B\ln|x-b|` },
          { l: 'Tekrarlı çarpan', f: R`\frac{P(x)}{(x-a)^2}=\frac{A}{x-a}+\frac{B}{(x-a)^2},\qquad \int\frac{dx}{(x-a)^2}=-\frac{1}{x-a}+C` },
          { l: 'İndirgenemez ikinci derece çarpan', f: R`\frac{Bx+C}{x^2+bx+c}\quad(b^2-4c<0)`, n: 'Payı paydanın türevi + sabit olarak ayır: ln kısmı + arctan kısmı.' },
          { l: 'Katsayı bulma', f: R`x=a\ \text{koy (kökler)},\qquad \text{ya da aynı dereceli katsayıları eşitle}` },
          { l: 'Sık çıkan kalıplar', f: R`\int\frac{dx}{x(x+1)}=\ln\left|\frac{x}{x+1}\right|+C,\qquad \int\frac{dx}{x^2-1}=\frac12\ln\left|\frac{x-1}{x+1}\right|+C` }
        ],
        examples: [
          {
            title: 'Ayrık kökler',
            q: '∫ (x + 5)/(x² + x − 2) dx',
            steps: [
              { t: 'x² + x − 2 = (x − 1)(x + 2). x + 5 = A(x + 2) + B(x − 1).', f: R`x=1:\ 6=3A\Rightarrow A=2,\qquad x=-2:\ 3=-3B\Rightarrow B=-1` },
              { t: 'Terim terim integre et.', f: R`\int\left(\frac{2}{x-1}-\frac{1}{x+2}\right)dx=2\ln|x-1|-\ln|x+2|+C` }
            ],
            a: '2 ln|x − 1| − ln|x + 2| + C'
          },
          {
            title: 'Tekrarlı kök',
            q: '∫ dx / (x(x + 1)²)',
            steps: [
              { t: '1 = A(x + 1)² + Bx(x + 1) + Cx. x = 0 → A = 1; x = −1 → C = −1; x² katsayısı 0 = A + B → B = −1.', f: R`\frac1x-\frac{1}{x+1}-\frac{1}{(x+1)^2}` },
              { t: 'İntegre et.', f: R`\ln|x|-\ln|x+1|+\frac{1}{x+1}+C` }
            ],
            a: 'ln|x/(x + 1)| + 1/(x + 1) + C'
          },
          {
            title: 'Önce bölme',
            q: '∫ x²/(x + 1) dx',
            steps: [
              { t: 'Pay derecesi büyük: x² = (x + 1)(x − 1) + 1.', f: R`\int\left(x-1+\frac{1}{x+1}\right)dx=\frac{x^2}{2}-x+\ln|x+1|+C` }
            ],
            a: 'x²/2 − x + ln|x + 1| + C'
          }
        ],
        pitfalls: [
          'Pay derecesi paydanınkinden küçük değilse doğrudan kısmi kesre ayırma; önce böl.',
          'Tekrarlı çarpanda (x − a)² için hem A/(x − a) hem B/(x − a)² yaz; birini atlamak çözümsüz sistem verir.',
          'İndirgenemez ikinci derece çarpanın payına sabit değil Bx + C yaz.'
        ]
      },
      {
        id: 'belirli',
        title: '9 · Belirli integral kısayolları',
        intro: 'Hesaba girmeden önce simetri, periyot ve aralık özelliklerine bak; çoğu zaman integral sıfır çıkar ya da yarıya iner. MAT3’teki alan, hacim ve kutupsal sorularında bu kısayollar sürekli kullanılır.',
        formulas: [
          { l: 'Tek ve çift fonksiyon', f: R`f\ \text{tek}:\ \int_{-a}^{a}f=0,\qquad f\ \text{çift}:\ \int_{-a}^{a}f=2\int_0^af`, n: 'Tek: f(−x) = −f(x) (x³, sin x, x cos x). Çift: f(−x) = f(x) (x², cos x, |x|).' },
          { l: 'Periyodik fonksiyon', f: R`f(x+T)=f(x)\ \Rightarrow\ \int_a^{a+T}f=\int_0^Tf` },
          { l: 'Yansıma (King) kuralı', f: R`\int_0^af(x)\,dx=\int_0^af(a-x)\,dx,\qquad \int_a^bf(x)\,dx=\int_a^bf(a+b-x)\,dx`, n: 'Örn. ∫₀^(π/2) sin x/(sin x + cos x) dx = π/4.' },
          { l: 'Mutlak değer', f: R`\int_a^b|f(x)|\,dx=\sum\Bigl|\int_{x_i}^{x_{i+1}}f(x)\,dx\Bigr|\quad(x_i:\ f\text{’nin sıfırları})` },
          { l: 'Sık sonuçlar', f: R`\int_0^1x^n\,dx=\frac{1}{n+1},\qquad \int_0^{\pi/2}\sin^2x\,dx=\frac\pi4,\qquad \int_0^1\frac{dx}{1+x^2}=\frac\pi4,\qquad \int_0^1\frac{dx}{\sqrt{1-x^2}}=\frac\pi2` },
          { l: 'Alan ve hacim (tek değişkenli hatırlatma)', f: R`\begin{gathered}A=\int_a^b\bigl(f_{\text{üst}}-f_{\text{alt}}\bigr)\,dx,\qquad V_{\text{disk}}=\pi\int_a^b f(x)^2\,dx\\ V_{\text{kabuk}}=2\pi\int_a^b x\,f(x)\,dx,\qquad L=\int_a^b\sqrt{1+f'(x)^2}\,dx\end{gathered}` }
        ],
        examples: [
          {
            title: 'Tek fonksiyon',
            q: '∫₋₁¹ x³ cos x dx',
            steps: [ { t: 'x³ tek, cos x çift; çarpım tek fonksiyon. Simetrik aralıkta integral sıfır.', f: R`\int_{-1}^{1}\underbrace{x^3\cos x}_{\text{tek}}\,dx=0` } ],
            a: '0'
          },
          {
            title: 'Yansıma kuralı',
            q: 'I = ∫₀^(π/2) sin x / (sin x + cos x) dx',
            steps: [
              { t: 'x yerine π/2 − x: sin ↔ cos yer değiştirir.', f: R`I=\int_0^{\pi/2}\frac{\cos x}{\cos x+\sin x}\,dx` },
              { t: 'İki ifadeyi topla.', f: R`2I=\int_0^{\pi/2}1\,dx=\frac\pi2` }
            ],
            a: 'π/4'
          },
          {
            title: 'İşaret değiştiren fonksiyonun alanı',
            q: 'y = sin x ile x ekseni arasında, 0 ≤ x ≤ 2π alan',
            steps: [ { t: 'π’de işaret değişir; iki parçayı mutlak değerle topla.', f: R`\int_0^{\pi}\sin x\,dx+\left|\int_\pi^{2\pi}\sin x\,dx\right|=2+2` } ],
            a: '4 (işaretli integral ise 0)'
          }
        ],
        pitfalls: [
          'Simetri kısayolu için hem aralık simetrik (−a, a) hem fonksiyon tek/çift olmalı.',
          'Alan istenirken işaretli integrali verme; sıfır noktalarında böl.',
          'Kutupsal alan ½∫r² dθ her zaman pozitiftir, ama aralık bölgeyi bir kez taramalı.'
        ]
      },
      {
        id: 'has-olmayan',
        title: '10 · Genelleştirilmiş (has olmayan) integraller',
        intro: 'Sınır sonsuzsa ya da integrand aralıkta sınırsızsa integral bir limit olarak tanımlanır. Limit sonluysa yakınsar, değilse ıraksar. MAT3’te Gauss integrali ve sonsuz bölgeler üzerindeki iki katlı integraller bu fikre dayanır.',
        formulas: [
          { l: 'Sonsuz sınır', f: R`\int_a^\infty f\,dx=\lim_{t\to\infty}\int_a^t f\,dx,\qquad \int_{-\infty}^{\infty}f=\int_{-\infty}^{c}f+\int_c^{\infty}f`, n: 'İki uçlu integralde iki parça ayrı ayrı yakınsamalı.' },
          { l: 'Sınırsız integrand', f: R`f\ b\text{’de sınırsız}:\ \int_a^b f\,dx=\lim_{t\to b^-}\int_a^t f\,dx`, n: 'Tanımsız nokta aralığın içindeyse oradan ikiye böl.' },
          { l: 'p-testi', f: R`\int_1^\infty\frac{dx}{x^p}\ \text{yakınsak}\iff p>1,\qquad \int_0^1\frac{dx}{x^p}\ \text{yakınsak}\iff p<1`, n: 'p = 1 her iki durumda da ıraksar (ln).' },
          { l: 'Karşılaştırma testi', f: R`0\le f\le g:\quad \int g\ \text{yakınsak}\Rightarrow\int f\ \text{yakınsak},\qquad \int f\ \text{ıraksak}\Rightarrow\int g\ \text{ıraksak}` },
          { l: 'Limit karşılaştırma', f: R`\lim_{x\to\infty}\frac{f(x)}{g(x)}=L,\ 0<L<\infty\ \Rightarrow\ \int f\text{ ile }\int g\text{ birlikte yakınsar/ıraksar}` },
          { l: 'Hazır değerler', f: R`\int_1^\infty\frac{dx}{x^2}=1,\quad \int_0^1\frac{dx}{\sqrt x}=2,\quad \int_0^\infty e^{-ax}dx=\frac1a,\quad \int_{-\infty}^{\infty}\frac{dx}{1+x^2}=\pi` }
        ],
        examples: [
          {
            title: 'Sonsuz sınır',
            q: '∫₀^∞ x e^(−x²) dx',
            steps: [ { t: 'İlkel −½ e^(−x²); t → ∞ iken e^(−t²) → 0.', f: R`\lim_{t\to\infty}\Bigl[-\tfrac12e^{-x^2}\Bigr]_0^t=\lim_{t\to\infty}\left(\tfrac12-\tfrac12e^{-t^2}\right)=\frac12` } ],
            a: '1/2 (yakınsak)'
          },
          {
            title: 'Aralık içinde tanımsız nokta',
            q: '∫₋₁¹ dx/x²',
            steps: [
              { t: 'x = 0’da sınırsız; ikiye böl. ∫₀¹ dx/x² için p = 2 ≥ 1 → ıraksak.', f: R`\int_0^1\frac{dx}{x^2}=\lim_{t\to0^+}\Bigl[-\frac1x\Bigr]_t^1=\lim_{t\to0^+}\left(\frac1t-1\right)=\infty` }
            ],
            a: 'Iraksak. (Doğrudan [−1/x]₋₁¹ = −2 yazmak yanlıştır.)'
          }
        ],
        pitfalls: [
          'Aralığın içindeki tanımsız noktayı fark etmeden temel teoremi uygulamak yanlış (çoğu zaman negatif) sonuç verir.',
          '∫₋∞^∞ x dx’i lim ∫₋ₜᵗ x dx = 0 diye hesaplama; iki parça ayrı ayrı ıraksar.',
          'f → 0 olması yakınsaklık için yetmez: ∫₁^∞ dx/x ıraksar.'
        ]
      },
      {
        id: 'hiperbolik',
        title: '11 · Hiperbolik fonksiyonlar (kısa hatırlatma)',
        intro: 'eˣ ve e^(−x)’in yarı toplamı ve yarı farkıdır. Bazı kitaplarda √(x² + a²) integralleri bunlarla yazılır; ln biçimine çevirmeyi bilmen yeterli.',
        formulas: [
          { l: 'Tanımlar ve özdeşlik', f: R`\sinh x=\frac{e^x-e^{-x}}{2},\qquad \cosh x=\frac{e^x+e^{-x}}{2},\qquad \cosh^2x-\sinh^2x=1` },
          { l: 'Türev ve integral', f: R`(\sinh x)'=\cosh x,\quad (\cosh x)'=\sinh x,\qquad \int\cosh x\,dx=\sinh x+C,\quad \int\sinh x\,dx=\cosh x+C` },
          { l: 'Ters fonksiyonlar', f: R`\operatorname{arsinh}x=\ln\bigl(x+\sqrt{x^2+1}\bigr),\qquad \operatorname{arcosh}x=\ln\bigl(x+\sqrt{x^2-1}\bigr)\ (x\ge1)` },
          { l: 'Bağlantı', f: R`\int\frac{dx}{\sqrt{x^2+1}}=\operatorname{arsinh}x+C=\ln\bigl(x+\sqrt{x^2+1}\bigr)+C` }
        ],
        examples: [],
        pitfalls: [ 'cosh²x − sinh²x = 1 (eksi!), trigonometrideki sin² + cos² = 1 ile karıştırma.' ]
      }
    ],
    checklist: [
      'Sonucu her zaman türev alarak kontrol et.',
      'Belirsiz integralde + C, belirli integralde sınır değerlendirmesi.',
      'u-dönüşümünde du’yu yaz, belirli integralde sınırları çevir.',
      '1/x → ln|x| (mutlak değer), 1/(1 + x²) → arctan x, 1/√(1 − x²) → arcsin x.',
      'Rasyonel fonksiyonda önce derece kontrolü, sonra kısmi kesir.',
      'Aralık içinde tanımsız nokta var mı? Varsa genelleştirilmiş integral olarak böl.',
      'Alan sorusunda işaret değişimini kontrol et.'
    ]
  };
})();
