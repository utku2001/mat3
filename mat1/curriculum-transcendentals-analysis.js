/* YTÜ MAT1001 · Modül 8–10 (Transandantlar, L’Hôpital–Ekstremum–ODT, Eğri Analizi) kapsamlı müfredat yükseltmesi ve ek bölümleri. */
(() => {
  'use strict';
  const content = window.MAT1_CONTENT;
  if (!content || !Array.isArray(content.modules)) return;

  const R = String.raw;
  const p = (text, latex) => ({ text, ...(latex ? { latex } : {}) });
  const gs = (title, body, latex) => ({ title, body, ...(latex ? { latex } : {}) });
  const guide = (goal, steps, check) => ({ goal, steps, check });
  const deep = (why, when, reading, question, steps, mistake) => ({
    why,
    when,
    reading,
    worked: { question, steps },
    mistake
  });

  const upgradesByModule = {
    transcendentals: {
      'Ters fonksiyonun türevi': {
        body: 'Bir I aralığında sürekli ve kesin monoton (daima artan veya daima azalan) olan f fonksiyonu J = f(I) görüntü aralığı üzerine bire bir ve örtendir; dolayısıyla sürekli bir f⁻¹ ters fonksiyonuna sahiptir. Ters Fonksiyonun Türevlenebilirliği Teoremine göre, f fonksiyonu a ∈ I noktasında türevlenebilir, b = f(a) ve f′(a) ≠ 0 ise f⁻¹ fonksiyonu b noktasında türevlenebilirdir ve (f⁻¹)′(b) = 1 / f′(a) eşitliği sağlanır. Bu formül f(f⁻¹(x)) = x özdeşliğinin zincir kuralıyla türevlenmesinden doğar; aynı ilişki bir kez daha türevlendiğinde tersin ikinci türevi (f⁻¹)″(b) = −f″(a) / [f′(a)]³ elde edilir. Ters fonksiyonun açık kuralını cebirsel olarak bulamadığımız durumlarda, f(a) = b denkleminin tek kökünü gözlem + monotonlukla belirleyerek hem birinci hem ikinci türevi kesin hesaplarız.',
        formulaLatex: [
          R`(f^{-1})'(b)=\frac{1}{f'(a)}=\frac{1}{f'\!\bigl(f^{-1}(b)\bigr)}\qquad \bigl(f(a)=b,\ f'(a)\ne 0\bigr)`,
          R`(f^{-1})''(b)=-\frac{f''(a)}{\bigl[f'(a)\bigr]^3}\qquad \bigl(f(a)=b,\ f'(a)\ne 0,\ f''(a)\text{ mevcut}\bigr)`,
          R`f\!\bigl(f^{-1}(x)\bigr)=x\ \Longrightarrow\ f'\!\bigl(f^{-1}(x)\bigr)\cdot(f^{-1})'(x)=1`
        ],
        tip: 'Tersin b noktasındaki türevini bulurken önce f(a) = b sağlayan tek a değerini bul; formülde asla f′(b) veya f″(b) kullanma, daima a = f⁻¹(b) noktasında değerlendir.',
        guide: guide(
          'Ters fonksiyonun açık formülünü bulmadan birinci ve ikinci türevini, monotonluk ve zincir kuralıyla eksiksiz hesaplamak.',
          [
            gs(
              'Bire birliği ve tersin varlığını doğrula',
              'f fonksiyonunun verilen I aralığında sürekli olduğunu ve f′(x) > 0 (veya f′(x) < 0) eşitsizliğiyle kesin monoton davrandığını göster. Bu adım f(a) = b denkleminin en fazla tek çözümü olmasını garanti eder.',
              R`f'(x)>0\ (\forall x\in I)\ \Longrightarrow\ f\text{ kesin artan ve bire bir}`
            ),
            gs(
              'Karşılık gelen a = f⁻¹(b) ön görüntüsünü bul',
              'Ters fonksiyona verilen b girdisi aslında f’nin çıktısıdır. f(a) = b eşitliğini sağlayan a değerini küçük tam sayılar veya özel değerlerle bul; kesin monotonluk nedeniyle bulduğun kök tektir.',
              R`f(a)=b\ \Longleftrightarrow\ f^{-1}(b)=a`
            ),
            gs(
              'Birinci türev için f′(a) ≠ 0 şartını kontrol et',
              'f′(a) değerini hesapla. Eğer f′(a) = 0 çıkarsa f’nin (a, b)’deki yatay teğeti y = x doğrusuna göre yansıyınca f⁻¹ için (b, a)’da düşey teğet oluşturur ve sonlu türev yoktur.',
              R`f'(a)\ne 0\ \Longrightarrow\ (f^{-1})'(b)=\frac{1}{f'(a)}`
            ),
            gs(
              'Zincir kuralını ikinci kez uygulayarak (f⁻¹)″(b)’yi çıkar',
              'g(y) = f⁻¹(y) için g′(y) = [f′(g(y))]⁻¹ eşitliğini y’ye göre tekrar türevle; iç türev g′(y) = 1/f′(a) bir kez daha paydaya inerek küp kuvvetini oluşturur.',
              R`g''(y)=-\frac{f''(g(y))}{\bigl[f'(g(y))\bigr]^2}\,g'(y)=-\frac{f''(a)}{\bigl[f'(a)\bigr]^3}`
            )
          ],
          {
            question: 'f(x) = eˣ + 3x fonksiyonunun tüm ℝ üzerinde terslenebilir olduğunu göster ve (f⁻¹)′(1) ile (f⁻¹)″(1) değerlerini hesapla.',
            answer: 'f′(x) = eˣ + 3 > 0 olduğundan f kesin artan ve bire birdir. f(0) = e⁰ + 0 = 1 olduğundan tek ön görüntü a = 0’dır. f′(0) = 4 ve f″(0) = e⁰ = 1 bulunduğundan (f⁻¹)′(1) = 1/4 ve (f⁻¹)″(1) = −1/4³ = −1/64 olur.',
            latex: R`f(0)=1,\ f'(0)=4,\ f''(0)=1\ \Longrightarrow\ (f^{-1})'(1)=\frac14,\quad (f^{-1})''(1)=-\frac{1}{64}`
          }
        ),
        deepDive: deep(
          [
            'Ters fonksiyon grafiği, y = f(x) eğrisinin y = x doğrusuna göre yansımasıdır. Bu geometrik yansıma (a, b) noktasındaki Δy / Δx teğet eğimini (b, a) noktasında Δx / Δy değerine çevirir. Dolayısıyla f eğrisi (a, b)’de ne kadar dikse, f⁻¹ eğrisi (b, a)’da o kadar yatıktır; yatay teğet (f′(a) = 0) ise yansımayla düşey teğete (türevsiz noktaya) dönüşür.',
            'Teoremin titiz kanıtı fark oranıyla kurulur: y → b iken f⁻¹ sürekli olduğundan x = f⁻¹(y) → a = f⁻¹(b) olur ve bire birlik gereği y ≠ b iken x ≠ a’dır. Böylece [f⁻¹(y) − f⁻¹(b)] / (y − b) = 1 / ([f(x) − f(a)] / (x − a)) yazılır ve x → a limitiyle 1 / f′(a) elde edilir. İkinci türev için (f⁻¹)′(y) = 1 / f′(f⁻¹(y)) ifadesine zincir kuralı uygulanınca −f″(f⁻¹(y)) · (f⁻¹)′(y) / [f′(f⁻¹(y))]² = −f″(a) / [f′(a)]³ çıkar.',
            'İkinci türev formülü konkavlık yansımasını da açıklar: kesin artan bir fonksiyonda f′(a) > 0 olduğundan [f′(a)]³ > 0 olur ve (f⁻¹)″(b) ile f″(a) zıt işarete sahiptir (yukarı konkav artan eğrinin tersi aşağı konkavdır). Kesin azalan bir fonksiyonda ise f′(a) < 0 ⇒ [f′(a)]³ < 0 olduğundan −f″(a)/[f′(a)]³ ile f″(a) aynı işareti korur (örneğin (0, ∞) üzerinde f(x) = 1/x hem azalan hem yukarı konkavdır, tersi yine kendisi olup yukarı konkav kalır).'
          ],
          'Tersinin kapalı formülü yazılamayan polinom–üstel–trigonometrik toplamların (f⁻¹)′(b) veya (f⁻¹)″(b) türevleri istendiğinde.',
          [
            'f ∈ C(I) ve kesin monoton ⇒ f⁻¹ vardır ve J = f(I) üzerinde süreklidir.',
            'a = f⁻¹(b) ⇔ f(a) = b (monotonluk sayesinde kök tektir).',
            '(f⁻¹)′(b) = 1 / f′(a) (f′(a) ≠ 0 zorunlu; f′(a) = 0 ise düşey teğet vardır).',
            '(f⁻¹)″(b) = −f″(a) / [f′(a)]³ (paydada kare değil küp bulunur!).',
            'f⁻¹(x) ters fonksiyondur; [f(x)]⁻¹ = 1/f(x) çarpmaya göre ters ile asla karıştırılmamalıdır.'
          ],
          'f(x) = x³ + 2x − 1 fonksiyonu için (f⁻¹)′(2) ve (f⁻¹)″(2) değerlerini bul.',
          [
            p('Önce tersin varlığını ve tekliğini denetle: f tüm ℝ’de polinomdur ve türevi daima pozitiftir.', R`f'(x)=3x^2+2\ge 2>0\quad (\forall x\in\mathbb{R})\ \Longrightarrow\ f\text{ kesin artan ve bire bir}`),
            p('f(a) = 2 denklemini çözen a değerini bul. a = 1 denendiğinde 1³ + 2(1) − 1 = 2 sağlanır; monotonluk bu kökün tek olduğunu garantiler.', R`f(1)=1+2-1=2\ \Longrightarrow\ a=f^{-1}(2)=1`),
            p('a = 1 noktasında birinci ve ikinci türev değerlerini hesapla.', R`f'(1)=3(1)^2+2=5\ne 0,\qquad f''(x)=6x\ \Longrightarrow\ f''(1)=6`),
            p('Tersin birinci ve ikinci türev formüllerinde f′(1) = 5 ve f″(1) = 6 değerlerini yerine koy.', R`(f^{-1})'(2)=\frac{1}{f'(1)}=\frac{1}{5},\qquad (f^{-1})''(2)=-\frac{f''(1)}{\bigl[f'(1)\bigr]^3}=-\frac{6}{5^3}=-\frac{6}{125}`)
          ],
          '(f⁻¹)′(2) yerine 1/f′(2) hesaplamak veya (f⁻¹)″(b) formülünde −f″(a)/[f′(a)]² yazıp zincir kuralından gelen üçüncü f′(a) çarpanını unutmak.'
        )
      },

      'Üstel ve logaritmik özellikler': {
        body: 'Pozitif a ≠ 1 tabanı için f(x) = aˣ üstel fonksiyonu tüm ℝ’de tanımlı, daima pozitif (görüntü (0, ∞)) ve (0, 1) noktasından geçen kesin monoton bir fonksiyondur: a > 1 iken kesin artar ve x → −∞ yönünde y = 0 yatay asimptotuna yaklaşır; 0 < a < 1 iken kesin azalır ve x → +∞ yönünde y = 0’a yaklaşır. Tersi olan logₐx fonksiyonunun tanım kümesi (0, ∞), görüntüsü ℝ, x-kesişimi (1, 0) ve düşey asimptotu x = 0⁺’dır. Doğal taban e, (eˣ)′ = eˣ eşitliğini sağlayan tek tabandır; bu temel türevden (aˣ)′ = aˣ ln a, (ln x)′ = 1/x ve (logₐx)′ = 1/(x ln a) kuralları türetilir. Kritik genelleme olarak (ln|u(x)|)′ = u′(x)/u(x) formülü yalnız u > 0 değil, u < 0 dalı dâhil u(x) ≠ 0 olan her noktada geçerlidir.',
        formulaLatex: [
          R`(e^u)'=e^u\cdot u',\qquad (a^u)'=a^u(\ln a)\,u'\qquad (a>0,\ a\ne 1)`,
          R`(\ln|u|)'=\frac{u'}{u}\quad (u\ne 0),\qquad (\log_a|u|)'=\frac{u'}{u\ln a}\quad (u\ne 0)`,
          R`\log_a x=\frac{\ln x}{\ln a},\qquad a^x=e^{x\ln a},\qquad \ln(u^2)=2\ln|u|\ (u\ne 0)`
        ],
        tip: 'Mutlak değerli (ln|u|)′ türevi hem u > 0 hem u < 0 bölgesinde u′/u verir; bu sayede u(x) negatifken de türev formülü işaret değiştirmeden korunur.',
        guide: guide(
          'Üstel ve logaritmik fonksiyonların grafik–asimptot davranışlarını, taban değişimini ve mutlak değerli logaritma türevini eksiksiz kullanmak.',
          [
            gs(
              'Taban büyüklüğüne göre monotonluk ve asimptot yönünü oku',
              'a > 1 için aˣ artar (x → −∞’da 0⁺’a iner), logₐx artar (x → 0⁺’da −∞’a iner). 0 < a < 1 için her ikisi de azalır ve asimptot yönleri ters döner.',
              R`a>1:\ \lim_{x\to-\infty}a^x=0,\ \lim_{x\to 0^+}\log_a x=-\infty;\qquad 0<a<1:\ \lim_{x\to+\infty}a^x=0,\ \lim_{x\to 0^+}\log_a x=+\infty`
            ),
            gs(
              'Genel tabanları e tabanına çevirerek türev kurallarını türet',
              'aˣ = e^(x ln a) ve logₐx = ln x / ln a özdeşliklerini kullan. Zincir kuralı ln a çarpanını üstelde paya, logaritmada paydaya yerleştirir.',
              R`(a^x)'=\bigl(e^{x\ln a}\bigr)'=e^{x\ln a}\ln a=a^x\ln a,\qquad (\log_a x)'=\frac{1}{\ln a}\cdot\frac{1}{x}`
            ),
            gs(
              'Negatif dalı kaybetmeden (ln|u|)′ kuralını uygula',
              'x < 0 iken |x| = −x > 0 olduğundan (ln|x|)′ = (ln(−x))′ = (−1)/(−x) = 1/x çıkar. Dolayısıyla her iki dalda da (ln|u(x)|)′ = u′(x)/u(x) geçerlidir (u(x) ≠ 0).',
              R`u<0:\ (\ln(-u))'=\frac{-u'}{-u}=\frac{u'}{u}\ \Longrightarrow\ (\ln|u|)'=\frac{u'}{u}\quad (\forall u\ne 0)`
            ),
            gs(
              'Logaritma kurallarını türevden önce sadeleştirme aracı olarak kullan',
              'Çarpım, bölüm ve kuvvetleri logaritma yasalarıyla açmak türevi dramatik biçimde basitleştirir; çift kuvvetlerde ln(u²) = 2 ln|u| mutlak değerini koru.',
              R`\ln\left|\frac{A^p}{B^q}\right|=p\ln|A|-q\ln|B|\quad (A,B\ne 0)`
            )
          ],
          {
            question: 'g(x) = ln|2x − 5| fonksiyonunun tanım kümesini ve x = 1 noktasındaki türevini (negatif dalı kontrol ederek) bul.',
            answer: '2x − 5 ≠ 0 koşulundan tanım kümesi ℝ ∖ {5/2} olur. g′(x) = 2/(2x − 5) olduğundan g′(1) = 2/(−3) = −2/3 bulunur. Doğrudan kontrol: x < 5/2 dalında g(x) = ln(5 − 2x) olup türevi −2/(5 − 2x) = −2/3 verir.',
            latex: R`g'(x)=\frac{2}{2x-5}\quad \left(x\ne\frac52\right),\qquad g'(1)=\frac{2}{2(1)-5}=-\frac{2}{3}`
          }
        ),
        deepDive: deep(
          [
            'Doğal üstel fonksiyon eˣ, değişim hızı kendi değerine tam eşit olan tek standart üstel modeldir. e sayısı lim[h→0] (eʰ − 1)/h = 1 koşuluyla tanımlandığından fark oranında (eˣ)′ = eˣ · lim[h→0] (eʰ − 1)/h = eˣ sonucu anında elde edilir. Doğal logaritma ln x ise eˣ’in tersi olduğundan Ters Fonksiyon Türevi Teoremiyle (ln x)′ = 1 / e^(ln x) = 1/x (x > 0) çıkar.',
            'Öğrencilerin sık gözden kaçırdığı çok önemli bir gerçek şudur: ln x yalnız (0, ∞)’da tanımlı olsa da ln|x| fonksiyonu ℝ ∖ {0} kümesinin tamamında tanımlıdır ve her iki kolda da türevi 1/x’tir. Gerçekten x < 0 için |x| = −x > 0 olup zincir kuralıyla (ln(−x))′ = (−1)/(−x) = 1/x bulunur. Bu yüzden u(x) = 0 olmayan her türevlenebilir noktada (ln|u(x)|)′ = u′(x)/u(x) yazılabilir.',
            'Logaritma cebirinde tanım kümesi daraltma tuzağına dikkat et: ln(x²) ifadesi tüm x ≠ 0 için tanımlıdır; bunu 2 ln x diye yazmak negatif x değerlerini haksız yere eler. Doğru özdeşlik ln(x²) = 2 ln|x|’tir. Ayrıca ln(u + v) ≠ ln u + ln v ve (aˣ)′ ≠ x a^(x−1) (taban sabit, üs değişkendir!) ayrımları temel taşlardır.'
          ],
          'Üstel/logaritmik türevler, e tabanına çevirme, tanım kümesi bulma ve negatif argümanlı ln|u| ifadelerinde.',
          [
            'aˣ: D = ℝ, R = (0, ∞), YA y = 0; a > 1 artan, 0 < a < 1 azalan.',
            'logₐx: D = (0, ∞), R = ℝ, DA x = 0⁺; taban değişimi logₐx = ln x / ln a.',
            '(aᵘ)′ = aᵘ (ln a) u′ ve (logₐ|u|)′ = u′ / (u ln a).',
            '(ln|u(x)|)′ = u′(x)/u(x): hem u > 0 hem u < 0 dallarında geçerli!',
            'Toplamda logaritma dağılmaz: ln(u + v) ≠ ln u + ln v.'
          ],
          'f(x) = ln|x² − 4| + 2^(1−x) − log₃(x + 4) fonksiyonunun tanım kümesini, türevini ve x = −1 (negatif mutlak değer dalı) noktasındaki türev değerini hesapla.',
          [
            p('Her terimin tanım şartını kesiştir: ln|x² − 4| için x ≠ ±2, 2^(1−x) için tüm ℝ, log₃(x + 4) için x + 4 > 0 yani x > −4 gerekir.', R`D_f=(-4,\infty)\setminus\{-2,\,2\}`),
            p('Birinci terimde (ln|u|)′ = u′/u, ikinci terimde (2ᵛ)′ = 2ᵛ (ln 2) v′, üçüncü terimde (log₃w)′ = w′/(w ln 3) kurallarını uygula.', R`f'(x)=\frac{2x}{x^2-4}-2^{1-x}\ln 2-\frac{1}{(x+4)\ln 3}`),
            p('x = −1 noktasının tanım kümesinde olduğunu ve x² − 4 = −3 < 0 (negatif dal!) verdiğini gözlemle; buna rağmen 2x/(x² − 4) formülü tam olarak geçerlidir.', R`f'(-1)=\frac{2(-1)}{(-1)^2-4}-2^{1-(-1)}\ln 2-\frac{1}{(-1+4)\ln 3}`),
            p('Aritmetiği sadeleştirerek kesin sonuca ulaş.', R`f'(-1)=\frac{2}{3}-4\ln 2-\frac{1}{3\ln 3}`)
          ],
          'x = −1 noktasında x² − 4 < 0 olduğu için (ln|x² − 4|)′ türevini tanımsız sanmak veya (2^(1−x))′ türevinde hem ln 2 çarpanını hem de −1 iç türevini unutmak.'
        )
      },

      'Logaritmik türev alma': {
        body: 'Logaritmik türev alma tekniği analizde iki temel problem sınıfını doğrudan çözer: birincisi hem tabanın hem üssün x’e bağlı olduğu y = u(x)^v(x) (u(x) > 0) değişken kuvvet ifadeleri, ikincisi ise çok sayıda çarpım, bölüm ve köklü çarpan içeren y = [A(x)^p B(x)^q] / C(x)^r yapılarıdır. Değişken kuvvetlerde ln y = v(x) ln u(x) alınıp kapalı türevle y′/y = v′ ln u + v(u′/u) bulunur ya da eşdeğer olarak y = e^(v(x) ln u(x)) yazılıp doğrudan zincir kuralı uygulanır. Çok çarpanlı rasyonel/köklü ifadelerde ise y sıfır olmadığı her bölgede ln|y| alınarak karmaşık çarpım–bölüm zincirleri doğrusal bir toplama dönüştürülür ve en son adım olan y ile çarpma işlemiyle y′ tamamlanır.',
        formulaLatex: [
          R`y=u(x)^{v(x)}\ (u>0):\quad \ln y=v\ln u\ \Longrightarrow\ y'=u^v\!\left(v'\ln u+v\,\frac{u'}{u}\right)`,
          R`y=u(x)^{v(x)}=e^{v(x)\ln u(x)}\ \Longrightarrow\ y'=v\,u^{v-1}u'+u^v(\ln u)\,v'`,
          R`y=\frac{A(x)^p B(x)^q}{C(x)^r}\ (y\ne 0):\quad \frac{y'}{y}=p\,\frac{A'}{A}+q\,\frac{B'}{B}-r\,\frac{C'}{C}`
        ],
        tip: 'Logaritmik türevde bulduğun toplam y′ değil y′/y oranıdır; sonucu özgün y ifadesiyle çarpmayı unutma ve çok çarpanlı ifadelerde negatif dallar için ln|y| kullan.',
        guide: guide(
          'Hem değişken tabanlı–üslü ifadeleri hem de çok çarpanlı/köklü kesirleri logaritmik türevle hatasız ve hızlı biçimde türevlemek.',
          [
            gs(
              'Yöntemi ve geçerlilik bölgesini seç',
              'y = u(x)^v(x) için u(x) > 0 tanım bölgesini yaz (burada y > 0’dır). Çok çarpanlı ürün/bölümlerde ise y’nin işaret değiştirebileceğini görüp y ≠ 0 koşuluyla ln|y| al.',
              R`u(x)>0\Rightarrow \ln y=v(x)\ln u(x);\qquad y\ne 0\Rightarrow \ln|y|=\sum p_i\ln|A_i|-\sum r_j\ln|C_j|`
            ),
            gs(
              'Üsleri öne indir ve çarpımları toplama çevir',
              'Logaritma yasalarıyla kökleri rasyonel üs olarak öne indir, pay çarpanlarını (+), payda çarpanlarını (−) işaretiyle ayır. Kesinlikle türev almadan önce tüm logaritmik açılımı bitir.',
              R`\ln\left|\frac{\sqrt{x+1}\,(x^2+3)^4}{(2x-1)^5}\right|=\frac12\ln(x+1)+4\ln(x^2+3)-5\ln|2x-1|`
            ),
            gs(
              'İki tarafın x’e göre türevini al',
              'Sol taraf her iki durumda da (ln|y|)′ = y′/y verir. Sağ tarafta değişken kuvvet için çarpım kuralı, çok çarpanlı ifade için terim terim u′/u kuralı uygulanır.',
              R`\frac{y'}{y}=v'\ln u+v\,\frac{u'}{u}\qquad\text{veya}\qquad \frac{y'}{y}=\sum p_i\,\frac{A_i'}{A_i}-\sum r_j\,\frac{C_j'}{C_j}`
            ),
            gs(
              'İki tarafı özgün y ile çarparak y′’ü yalnız bırak',
              'Son adımda tüm sağ tarafı köşeli parantez içine alıp başlangıçtaki y ifadesiyle çarp. İstenen bir x₀ noktasındaki sayısal türev için y(x₀) ve parantez içini ayrı hesaplayıp çarpmak büyük hız kazandırır.',
              R`y'(x_0)=y(x_0)\cdot\left.\frac{y'}{y}\right|_{x=x_0}`
            )
          ],
          {
            question: '(0, π) aralığında y = (sin x)^(x²) fonksiyonunun türevini logaritmik türevle bul.',
            answer: '(0, π) aralığında sin x > 0 olduğundan y > 0’dır. ln y = x² ln(sin x) türevlenince y′/y = 2x ln(sin x) + x²(cos x / sin x) = 2x ln(sin x) + x² cot x olur; y ile çarpınca y′ = (sin x)^(x²)[2x ln(sin x) + x² cot x] bulunur.',
            latex: R`y'=(\sin x)^{x^2}\!\left(2x\ln(\sin x)+x^2\cot x\right)\qquad (0<x<\pi)`
          }
        ),
        deepDive: deep(
          [
            'Değişken tabanlı ve değişken üslü y = u(x)^v(x) ifadesine ne tek başına kuvvet kuralı (v u^(v−1) u′) ne de tek başına üstel kural (u^v ln(u) v′) yeterlidir; çünkü x değiştiğinde taban ve üs aynı anda hareket eder. Çarpıcı bir biçimde logaritmik türev sonucu y′ = v u^(v−1) u′ + u^v (ln u) v′ olarak açıldığında, gerçek türevin bu iki kısmi kuralın tam toplamı olduğu görülür.',
            'İki yaklaşım tamamen eşdeğerdir: ln y = v ln u üzerinden kapalı türev almakla y = e^(v ln u) yazıp zincir kuralı uygulamak aynı sonucu verir. İkinci yol (e^(v ln u)) özellikle türev içinde başka terimlerle toplanan ifadelerde (örneğin f(x) = xˣ + x²) ayrı bir değişken tanımlamadan tek satırda türev almayı kolaylaştırır; çünkü ln(A + B) açılamaz!',
            'Çok çarpanlı çarpım–bölüm–kök ifadelerinde klasik bölüm ve çarpım kuralları sayfa dolusu cebire yol açarken, ln|y| dönüşümü tüm çarpma ve bölmeleri basit u′/u toplamlarına çevirir. Burada mutlak değer kritik rol oynar: örneğin (2x − 1)⁵ çarpanı x < 1/2 iken negatif olsa da (ln|2x − 1|)′ = 2/(2x − 1) formülü kesintisiz biçimde geçerlidir; yalnız y(x) = 0 yapan pay köklerinde bu yöntemle elde edilen formülün sınırı (süreklilikle) ayrıca incelenir.'
          ],
          'Tabanı ve üssü x’e bağlı u(x)^v(x) türevlerinde ve 3 veya daha fazla çarpan/kök içeren kesirli fonksiyonların türevlerinde.',
          [
            'Değişken kuvvet (u > 0): y′ = u^v [v′ ln u + v u′/u] = (e^(v ln u))′.',
            'Toplamda logaritma alma: y = xˣ + eˣ ise iki tarafa ln alma; her terimi ayrı ayrı e^(v ln u) ile türevle.',
            'Çok çarpanlı kesir: ln|y| kullanarak işaret kısıtını y ≠ 0’a genişlet.',
            'Sayısal değer y′(x₀): payda eşitlemek yerine önce y(x₀) ve y′(x₀)/y(x₀) değerlerini hesapla.'
          ],
          'y = [√(x + 1) · (x² + 3)⁴] / (2x − 1)⁵ (x > −1, x ≠ 1/2) fonksiyonunun türevini logaritmik türevle bul ve y′(0) değerini hesapla.',
          [
            p('y’nin sıfır olmadığı x > −1, x ≠ 1/2 bölgesinde her iki tarafın mutlak değerli doğal logaritmasını al; 2x − 1 terimi x < 1/2 için negatif olabileceğinden mutlak değeri koru.', R`\ln|y|=\frac12\ln(x+1)+4\ln(x^2+3)-5\ln|2x-1|`),
            p('Her terimi (ln|u|)′ = u′/u kuralıyla ayrı ayrı türevle.', R`\frac{y'}{y}=\frac{1}{2(x+1)}+4\cdot\frac{2x}{x^2+3}-5\cdot\frac{2}{2x-1}=\frac{1}{2(x+1)}+\frac{8x}{x^2+3}-\frac{10}{2x-1}`),
            p('Her iki tarafı özgün y ifadesiyle çarparak genel y′(x) türevini yaz.', R`y'=\frac{\sqrt{x+1}\,(x^2+3)^4}{(2x-1)^5}\!\left(\frac{1}{2(x+1)}+\frac{8x}{x^2+3}-\frac{10}{2x-1}\right)`),
            p('x = 0 değerini doğrudan yerleştir: y(0) = (1 · 81)/(−1) = −81 ve parantez içi 1/2 + 0 − (−10) = 21/2 olur.', R`y'(0)=(-81)\!\left(\frac12+0+10\right)=-81\cdot\frac{21}{2}=-\frac{1701}{2}`)
          ],
          '(xˣ)′ için kuvvet kuralıyla x·x^(x−1) = xˣ yazmak, ln(xˣ + x²) ifadesini ln(xˣ) + ln(x²) diye parçalamak veya son adımda y ile çarpmayı unutmak.'
        )
      },

      'Ters trigonometrik fonksiyonlar': {
        body: 'Trigonometrik fonksiyonlar periyodik olduklarından tüm tanım kümelerinde bire bir değildir; terslerini tanımlamak için her birine kesin monoton birer esas dal seçilir: arcsin x ∈ [−π/2, π/2] (|x| ≤ 1), arccos x ∈ [0, π] (|x| ≤ 1) ve arctan x ∈ (−π/2, π/2) (x ∈ ℝ). Türev formülleri kapalı türev ve esas dalın işaret bilgisiyle elde edilir; örneğin y = arcsin x ⇒ cos y · y′ = 1 denkleminde y ∈ (−π/2, π/2) iken cos y > 0 olduğundan cos y = +√(1 − x²) seçilir. arcsin ve arccos uç noktaları x = ±1’de düşey teğetlere sahipken, arctan tüm ℝ’de pürüzsüz türevlenebilir ve y = ±π/2 olmak üzere iki ayrı yatay asimptot taşır. Ayrıca tümleyici açı ilişkileri kofunksiyon özdeşliklerini (arcsin x + arccos x = π/2, arctan x + arccot x = π/2, arcsec x + arccsc x = π/2) üretir.',
        formulaLatex: [
          R`(\arcsin u)'=\frac{u'}{\sqrt{1-u^2}},\qquad (\arccos u)'=-\frac{u'}{\sqrt{1-u^2}}\qquad (|u|<1)`,
          R`(\arctan u)'=\frac{u'}{1+u^2}\ (u\in\mathbb{R}),\qquad \lim_{x\to+\infty}\arctan x=\frac{\pi}{2},\quad \lim_{x\to-\infty}\arctan x=-\frac{\pi}{2}`,
          R`\arcsin x+\arccos x=\frac{\pi}{2}\ (|x|\le 1),\quad \arctan x+\operatorname{arccot}x=\frac{\pi}{2},\quad \operatorname{arcsec}x+\operatorname{arccsc}x=\frac{\pi}{2}\ (|x|\ge 1)`
        ],
        tip: 'arcsin ve arccos’ta kapalı türevden gelen karekökün (+) işaretini esas dal belirler; arctan x ise +∞ ve −∞ yönlerinde iki farklı yatay asimptota (y = ±π/2) sahiptir.',
        guide: guide(
          'Esas dal kısıtlarını, kapalı türevle türev türetimini, arctan yatay asimptotlarını ve kofunksiyon özdeşliklerini birlikte uygulamak.',
          [
            gs(
              'Esas dal aralığını ve tanım kümesini sabitle',
              'arcsin ve arccos girdisi [−1, 1] içinde olmalı; sonlu türev ise açık (−1, 1) aralığındadır. Çıktı dalları arcsin için [−π/2, π/2], arccos için [0, π], arctan için (−π/2, π/2) aralıklarıdır.',
              R`\arcsin:[-1,1]\to\left[-\frac\pi2,\frac\pi2\right],\quad \arccos:[-1,1]\to[0,\pi],\quad \arctan:\mathbb{R}\to\left(-\frac\pi2,\frac\pi2\right)`
            ),
            gs(
              'Kapalı türev + esas dal işaretiyle türev formülünü türet',
              'y = arccos x için cos y = x ⇒ −sin y · y′ = 1 yaz. y ∈ (0, π) bölgesinde sin y > 0 olduğundan sin y = +√(1 − cos²y) = √(1 − x²) seçilir ve y′ = −1/√(1 − x²) çıkar.',
              R`\cos y=x,\ y\in(0,\pi)\ \Longrightarrow\ \sin y=+\sqrt{1-x^2}\ \Longrightarrow\ y'=-\frac{1}{\sqrt{1-x^2}}`
            ),
            gs(
              'arctan uç limitlerini ve bileşkelerini tek taraflı izle',
              'u → +∞ iken arctan u → +π/2, u → −∞ iken arctan u → −π/2 olur. Özellikle x → 0⁺ ve x → 0⁻ için arctan(1/x) limiti iki farklı değere gider.',
              R`\lim_{x\to 0^+}\arctan\!\left(\frac1x\right)=\frac\pi2,\qquad \lim_{x\to 0^-}\arctan\!\left(\frac1x\right)=-\frac\pi2`
            ),
            gs(
              'Kofunksiyon özdeşliklerini türevle kanıtla ve sadeleştirmede kullan',
              'h(x) = arcsin x + arccos x için h′(x) = 1/√(1 − x²) − 1/√(1 − x²) = 0 olduğundan h sabittir; h(0) = π/2 değeri ve [−1, 1] sürekliliği özdeşliği kanıtlar.',
              R`(\arcsin x+\arccos x)'=0\ \text{ve}\ \arcsin 0+\arccos 0=\frac\pi2\ \Longrightarrow\ \arcsin x+\arccos x=\frac\pi2`
            )
          ],
          {
            question: 'lim[x→0⁺] arctan(1/x) ve lim[x→0⁻] arctan(1/x) limitlerini bul; ardından arcsin x + arccos x = π/2 özdeşliğini türev yardımıyla gerekçelendir.',
            answer: 'x → 0⁺ iken 1/x → +∞ olduğundan arctan(1/x) → +π/2; x → 0⁻ iken 1/x → −∞ olduğundan arctan(1/x) → −π/2 olur (0’da π büyüklüğünde sıçrama vardır). h(x) = arcsin x + arccos x fonksiyonunun (−1, 1)’de türevi 0, h(0) = π/2 ve [−1, 1]’de sürekli olduğundan tüm [−1, 1]’de h(x) = π/2’dir.',
            latex: R`\lim_{x\to 0^\pm}\arctan\!\left(\frac1x\right)=\pm\frac\pi2;\qquad h'(x)=\frac{1}{\sqrt{1-x^2}}-\frac{1}{\sqrt{1-x^2}}=0`
          }
        ),
        deepDive: deep(
          [
            'Ters trigonometrik fonksiyonların türevlerinin cebirsel (köklü veya rasyonel) çıkması başlangıçta şaşırtıcı görünür; fakat nedeni son derece doğaldır: y = arcsin x denklemi sin y = x, yani hipotenüsü 1, karşı dik kenarı x olan bir dik üçgeni tarif eder. Kapalı türev y′ = 1/cos y komşu dik kenarın tersidir ve Pisagor teoremiyle √(1 − x²) olarak cebirselleşir.',
            'Türevdeki işaretin tekliği tamamen esas dal seçimine dayanır. arcsin için [−π/2, π/2] aralığında cos y ≥ 0, arccos için [0, π] aralığında sin y ≥ 0 olduğundan karekök her zaman pozitif alınır. arctan x için ise y = arctan x ⇔ tan y = x ⇒ sec²y · y′ = 1 ⇒ y′ = 1/(1 + tan²y) = 1/(1 + x²) elde edilir ve payda hiçbir reel x için sıfır olmadığından türev tüm ℝ’de süreklidir.',
            'Bileşke fonksiyonların türevinde √(u²) = |u| tuzağı ters trigonometride sıkça karşımıza çıkar. Örneğin f(x) = arccos(1 − 2x²) fonksiyonunda paydadaki √(1 − (1 − 2x²)²) = √(4x²(1 − x²)) = 2|x|√(1 − x²) olur; mutlak değeri yazmayan öğrenci x < 0 tarafında türevin işaretini ters bulur ve x = 0’daki köşe (türevsizlik) noktasını kaçırır.'
          ],
          'Ters trigonometrik türevlerde, arctan asimptot limitlerinde ve kofunksiyon toplamlarıyla ifade sadeleştirirken.',
          [
            'arcsin: D = [−1, 1], R = [−π/2, π/2], artan; arccos: D = [−1, 1], R = [0, π], azalan.',
            'arctan: D = ℝ, R = (−π/2, π/2), artan; yatay asimptotlar y = +π/2 ve y = −π/2.',
            'Uç nokta uyarısı: arcsin ve arccos x = ±1’de tanımlı ve süreklidir fakat türevleri ±∞’dur (düşey teğet).',
            'Kofunksiyonlar: arcsin x + arccos x = π/2, arctan x + arccot x = π/2, arcsec x + arccsc x = π/2.',
            '√(u²) = |u| kuralı özellikle arccos(1 − 2x²) gibi bileşkelerde mutlak değer üretir.'
          ],
          'f(x) = arccos(1 − 2x²) fonksiyonunun tanım kümesini, türevlenebilir olduğu açık aralıkları ve türev formülünü (mutlak değere dikkat ederek) bul.',
          [
            p('Tanım kümesi için −1 ≤ 1 − 2x² ≤ 1 eşitsizliğini çöz: 0 ≤ 2x² ≤ 2 ⇔ |x| ≤ 1, yani D_f = [−1, 1]. Sonlu türev için iç şart |1 − 2x²| < 1 ⇔ 0 < |x| < 1 gerekir.', R`D_f=[-1,1],\qquad |1-2x^2|<1\ \Longleftrightarrow\ x\in(-1,0)\cup(0,1)`),
            p('u = 1 − 2x² ve u′ = −4x için arccos zincir kuralını yaz ve kök içini düzenle.', R`f'(x)=-\frac{-4x}{\sqrt{1-(1-2x^2)^2}}=\frac{4x}{\sqrt{4x^2-4x^4}}=\frac{4x}{\sqrt{4x^2(1-x^2)}}`),
            p('Karekökten çıkarken √(4x²) = 2|x| mutlak değerini mutlaka koru ve sadeleştir.', R`f'(x)=\frac{4x}{2|x|\sqrt{1-x^2}}=\frac{2x}{|x|\sqrt{1-x^2}}=\begin{cases}+\dfrac{2}{\sqrt{1-x^2}}, & 0<x<1,\\[8pt]-\dfrac{2}{\sqrt{1-x^2}}, & -1<x<0.\end{cases}`),
            p('x = 0 noktasını incele: f çift fonksiyon olduğundan sol türev f′_−(0) = −2, sağ türev f′_+(0) = +2 çıkar; x = 0’da kırılma (köşe) vardır ve f′(0) mevcut değildir (gerçekte f(x) = 2 arcsin|x|).', R`f'_-(0)=-2\ne +2=f'_+(0)\ \Longrightarrow\ f'(0)\text{ yok}`)
          ],
          '√(4x²) yerine 2x yazıp x < 0 bölgesinde yanlış işaret bulmak veya arcsin x = 1/sin x yanılgısına düşmek.'
        )
      },

      'Hiperbolik fonksiyonlar': {
        body: 'Altı hiperbolik fonksiyon doğal üstel fonksiyonun tek ve çift parçaları üzerinden tanımlanır: sinh x = (eˣ − e⁻ˣ)/2 tek, cosh x = (eˣ + e⁻ˣ)/2 çift fonksiyondur; tanh x = sinh x / cosh x, coth x = 1/tanh x (x ≠ 0), sech x = 1/cosh x ve csch x = 1/sinh x (x ≠ 0) bunlardan kurulur. cosh x = (eˣ + e⁻ˣ)/2 ≥ 1 (zincir eğrisi / katenari) daima pozitif ve (0, 1)’de minimumlu olup tanh x tüm ℝ’de kesin artar ve y = ±1 yatay asimptotlarına yaklaşır. Dairesel trigonometri birim çemberi x² + y² = 1’i parametrizelerken, hiperbolik fonksiyonlar birim hiperbolü cosh²x − sinh²x = 1’i sağlar. Toplam–fark ve iki kat açı özdeşlikleri Osborn işaret kuralıyla dairesel özdeşliklerden sistemli biçimde ayrılır.',
        formulaLatex: [
          R`\sinh x=\frac{e^x-e^{-x}}{2},\quad \cosh x=\frac{e^x+e^{-x}}{2},\quad \tanh x=\frac{e^x-e^{-x}}{e^x+e^{-x}}\ \longrightarrow\ \pm 1\ (x\to\pm\infty)`,
          R`\sinh(x\pm y)=\sinh x\cosh y\pm\cosh x\sinh y,\qquad \cosh(x\pm y)=\cosh x\cosh y\pm\sinh x\sinh y`,
          R`\sinh(2x)=2\sinh x\cosh x,\qquad \cosh(2x)=\cosh^2x+\sinh^2x=2\cosh^2x-1=1+2\sinh^2x`
        ],
        tip: 'Osborn kuralı: dairesel trigonometrik bir özdeşliği hiperboliğe çevirirken iki sinüsün çarpımını (sin²x, tan²x, sin x sin y) içeren her terimin işaretini tersine çevir.',
        guide: guide(
          'Altı hiperbolik fonksiyonun üstel tanımlarını, simetri–asimptot özelliklerini ve toplam/iki kat açı özdeşliklerini hatasız kullanmak.',
          [
            gs(
              'Üstel tanımdan tek/çift simetri ve asimptotları oku',
              'x yerine −x koyunca sinh(−x) = −sinh x (tek), cosh(−x) = cosh x (çift) olduğu görülür. Aritmetik–geometrik ortalama ile cosh x = (eˣ + e⁻ˣ)/2 ≥ √(eˣ e⁻ˣ) = 1 elde edilir.',
              R`\cosh x\ge 1,\qquad \lim_{x\to+\infty}\tanh x=1,\qquad \lim_{x\to-\infty}\tanh x=-1`
            ),
            gs(
              'Temel türevlerdeki işaret desenini üstel tanımdan doğrula',
              '(eˣ)′ = eˣ ve (e⁻ˣ)′ = −e⁻ˣ olduğundan (sinh x)′ = cosh x ve (cosh x)′ = +sinh x çıkar; dairesel kosinüsteki eksi işaret burada yoktur. Ayrıca (tanh x)′ = sech²x > 0’dır.',
              R`(\sinh x)'=\cosh x,\qquad (\cosh x)'=\sinh x,\qquad (\tanh x)'=\operatorname{sech}^2 x=\frac{1}{\cosh^2 x}`
            ),
            gs(
              'Toplam ve iki kat açı özdeşliklerini Osborn kuralıyla karşılaştır',
              'cos(x + y) = cos x cos y − sin x sin y özdeşliğindeki sin x sin y çarpımı hiperboliğe geçerken işaret değiştirir: cosh(x + y) = cosh x cosh y + sinh x sinh y olur. Benzer biçimde cosh(2x) = cosh²x + sinh²x’tir.',
              R`\cosh^2x-\sinh^2x=1,\qquad \cosh^2x=\frac{\cosh(2x)+1}{2},\qquad \sinh^2x=\frac{\cosh(2x)-1}{2}`
            ),
            gs(
              'Bir hiperbolik değerden diğerlerini tek işaretle hesapla',
              'sinh x verildiğinde cosh²x = 1 + sinh²x eşitliğinden cosh x = +√(1 + sinh²x) tek anlamlı olarak pozitif çıkar; çünkü cosh x her reel x için ≥ 1’dir.',
              R`\cosh x=+\sqrt{1+\sinh^2x}\qquad (\forall x\in\mathbb{R})`
            )
          ],
          {
            question: 'sinh(ln 3), cosh(ln 3) ve iki kat açı formülüyle cosh(2 ln 3) değerlerini hesapla.',
            answer: 'e^(ln 3) = 3 ve e^(−ln 3) = 1/3 olduğundan sinh(ln 3) = (3 − 1/3)/2 = 4/3 ve cosh(ln 3) = (3 + 1/3)/2 = 5/3 bulunur. cosh(2 ln 3) = cosh²(ln 3) + sinh²(ln 3) = 25/9 + 16/9 = 41/9’dur (doğrudan (9 + 1/9)/2 = 41/9 ile eşleşir).',
            latex: R`\sinh(\ln 3)=\frac43,\quad \cosh(\ln 3)=\frac53,\quad \cosh(2\ln 3)=\frac{25}{9}+\frac{16}{9}=\frac{41}{9}`
          }
        ),
        deepDive: deep(
          [
            'Her fonksiyon bir çift ve bir tek fonksiyonun toplamı olarak tek biçimde ayrıştırılabilir: f(x) = [f(x) + f(−x)]/2 + [f(x) − f(−x)]/2. Bu ayrıştırmayı f(x) = eˣ üstel fonksiyonuna uyguladığımızda çift parça tam olarak cosh x, tek parça ise sinh x olur; yani eˣ = cosh x + sinh x ve e⁻ˣ = cosh x − sinh x bağıntıları tüm hiperbolik cebirin çekirdeğidir.',
            'Toplam özdeşlikleri üstel çarpım yasası e^(x+y) = eˣ eʸ ile iki satırda kanıtlanır: e^(x+y) = (cosh x + sinh x)(cosh y + sinh y) = (cosh x cosh y + sinh x sinh y) + (sinh x cosh y + cosh x sinh y). Çift ve tek kısımları eşleştirince hem cosh(x + y) hem sinh(x + y) özdeşliği doğrudan ortaya çıkar; y = x alındığında ise sinh(2x) = 2 sinh x cosh x ve cosh(2x) = cosh²x + sinh²x elde edilir.',
            'Dairesel trigonometriyle karıştırılan iki temel nokta vardır: birincisi cosh x’in asla 1’den küçük (veya negatif) olamamasıdır — bu yüzden cosh x = 1/2 denkleminin reel çözümü yoktur; ikincisi tanh x’in (±1)’de iki yatay asimptota sahip olması, oysa dairesel tan x’in periyodik düşey asimptotlar taşımasıdır. Benzer şekilde coth x’in x = 0’da düşey asimptotu ve y = ±1’de yatay asimptotları vardır.'
          ],
          'Hiperbolik değer hesaplama, üstel–hiperbolik sadeleştirme, türev ve limit sorularında.',
          [
            'Temel ayrışım: eˣ = cosh x + sinh x ve e⁻ˣ = cosh x − sinh x.',
            'Simetri: cosh, sech ÇİFT; sinh, tanh, coth, csch TEK fonksiyondur.',
            'Sınırlar ve asimptotlar: cosh x ≥ 1, |tanh x| < 1 (y = ±1 YA), 0 < sech x ≤ 1 (y = 0 YA).',
            'Osborn kuralı: sin² → −sinh², sin x sin y → −sinh x sinh y, tan² → −tanh².',
            'cosh(2x) = cosh²x + sinh²x (dairesel cos(2x)’teki eksi burada artı olur!).'
          ],
          'sinh x = 3/4 olduğuna göre cosh x, tanh x, sinh(2x) ve cosh(2x) değerlerini bul; ayrıca lim[x→+∞] tanh x ve lim[x→−∞] tanh x limitlerini üstel tanımdan göster.',
          [
            p('cosh²x − sinh²x = 1 özdeşliğinden cosh x’i bul; cosh x ≥ 1 > 0 olduğundan pozitif karekök tek geçerli değerdir.', R`\cosh x=\sqrt{1+\left(\frac34\right)^2}=\sqrt{\frac{25}{16}}=\frac54,\qquad \tanh x=\frac{\sinh x}{\cosh x}=\frac{3/4}{5/4}=\frac35`),
            p('İki kat açı hiperbolik formüllerini uygula (cosh(2x) formülünde ortadaki işaretin + olduğuna dikkat et!).', R`\sinh(2x)=2\sinh x\cosh x=2\cdot\frac34\cdot\frac54=\frac{15}{8},\qquad \cosh(2x)=\cosh^2x+\sinh^2x=\frac{25}{16}+\frac{9}{16}=\frac{17}{8}`),
            p('Sonucu temel özdeşlikle sağla: (17/8)² − (15/8)² = (289 − 225)/64 = 64/64 = 1. Şimdi x → +∞ için tanh x pay ve paydasını eˣ’e böl.', R`\lim_{x\to+\infty}\tanh x=\lim_{x\to+\infty}\frac{e^x-e^{-x}}{e^x+e^{-x}}=\lim_{x\to+\infty}\frac{1-e^{-2x}}{1+e^{-2x}}=1`),
            p('x → −∞ için baskın terim e⁻ˣ olduğundan pay ve paydayı e⁻ˣ’e bölerek sol yatay asimptotu bul.', R`\lim_{x\to-\infty}\tanh x=\lim_{x\to-\infty}\frac{e^{2x}-1}{e^{2x}+1}=\frac{0-1}{0+1}=-1`)
          ],
          'cosh(2x) yerine cosh²x − sinh²x (= 1!) yazmak, (cosh x)′ için −sinh x almak veya cosh x ≥ 1 koşulunu unutup cosh x için ± iki kök bırakmak.'
        )
      },

      'Ters hiperbolik fonksiyonlar ve diğer dallar': {
        body: 'Hiperbolik fonksiyonlar üstel kombinasyonlar olduğu için terslerinin tamamı kesin kapalı logaritmik formüllerle ifade edilir. sinh (ℝ → ℝ), tanh (ℝ → (−1, 1)), coth (ℝ ∖ {0} → |y| > 1) ve csch (ℝ ∖ {0} → ℝ ∖ {0}) tüm tanım kümelerinde bire birdir; çift fonksiyon olan cosh ile sech ise terslenebilmek için [0, ∞) dalına kısıtlanır ve böylece arcosh: [1, ∞) → [0, ∞) ile arsech: (0, 1] → [0, ∞) elde edilir. y = arsinh x veya y = arcosh x denklemleri t = eʸ > 0 dönüşümüyle ikinci derece denkleme çevrilip uygun kök seçilerek logaritmik formüllere ulaşılır; artanh ve arcoth doğrudan e²ʸ çözümüyle, arsech ve arcsch ise sırasıyla arcosh(1/x) ve arsinh(1/x) üzerinden (arcsch’de mutlak değer |x| korunarak!) türetilir.',
        formulaLatex: [
          R`\operatorname{arsinh}x=\ln\!\bigl(x+\sqrt{x^2+1}\bigr)\ (x\in\mathbb{R}),\qquad \operatorname{arcosh}x=\ln\!\bigl(x+\sqrt{x^2-1}\bigr)\ (x\ge 1)`,
          R`\operatorname{artanh}x=\frac12\ln\!\frac{1+x}{1-x}\ (|x|<1),\qquad \operatorname{arcoth}x=\frac12\ln\!\frac{x+1}{x-1}\ (|x|>1)`,
          R`\operatorname{arsech}x=\ln\!\left(\frac{1+\sqrt{1-x^2}}{x}\right)\ (0<x\le 1),\qquad \operatorname{arcsch}x=\ln\!\left(\frac{1}{x}+\frac{\sqrt{1+x^2}}{|x|}\right)\ (x\ne 0)`
        ],
        tip: 'arcosh x’te y ≥ 0 dalı t = eʸ ≥ 1 gerektirdiğinden +√(x² − 1) kökü seçilir; arcsch x’te ise x < 0 için logaritma içinin pozitif kalması mutlak değer |x| sayesinde sağlanır.',
        guide: guide(
          'Altı ters hiperbolik fonksiyonun tanım–görüntü kümelerini ve t = eʸ dönüşümüyle kesin logaritmik kapalı formüllerini türetmek.',
          [
            gs(
              'Altı fonksiyonun tanım ve görüntü aralıklarını eşleştir',
              'Ters alınan fonksiyonun görüntüsü, ters fonksiyonun tanım kümesidir. Çift olan cosh ve sech için [0, ∞) esas dalı seçildiğinden arcosh ve arsech çıktıları daima ≥ 0’dır.',
              R`\operatorname{arcosh}:[1,\infty)\to[0,\infty),\quad \operatorname{artanh}:(-1,1)\to\mathbb{R},\quad \operatorname{arsech}:(0,1]\to[0,\infty)`
            ),
            gs(
              'arsinh ve arcosh için t = eʸ ikinci derece denklemini çöz',
              'sinh y = x ⇒ t² − 2xt − 1 = 0 ve cosh y = x ⇒ t² − 2xt + 1 = 0 denklemlerini kur. arsinh’de tek pozitif kök x + √(x² + 1) iken, arcosh’ta her iki kök pozitiftir ama y ≥ 0 ⇔ t ≥ 1 koşulu x + √(x² − 1) kökünü seçtirir.',
              R`t^2-2xt+1=0\ \Longrightarrow\ t=x\pm\sqrt{x^2-1},\quad t\ge 1\Rightarrow e^y=x+\sqrt{x^2-1}`
            ),
            gs(
              'artanh ve arcoth için e²ʸ değerini doğrudan yalnız bırak',
              'tanh y = (e²ʸ − 1)/(e²ʸ + 1) = x eşitliğinden e²ʸ = (1 + x)/(1 − x) (|x| < 1); coth y = (e²ʸ + 1)/(e²ʸ − 1) = x eşitliğinden e²ʸ = (x + 1)/(x − 1) (|x| > 1) elde edip her iki tarafın (1/2)ln’ini al.',
              R`e^{2y}=\frac{1+x}{1-x}\ (|x|<1),\qquad e^{2y}=\frac{x+1}{x-1}\ (|x|>1)`
            ),
            gs(
              'arsech ve arcsch’yi ters bağıntılarla ve |x| kontrolüyle yaz',
              'arsech x = arcosh(1/x) (0 < x ≤ 1 olduğundan √(1/x²) = 1/x) ve arcsch x = arsinh(1/x) (x ≠ 0 olduğundan √(1/x²) = 1/|x|!) eşitliklerini kullan; x < 0 için |x| unutulursa logaritma içi negatif çıkar.',
              R`\operatorname{arcsch}x=\operatorname{arsinh}\!\left(\frac1x\right)=\ln\!\left(\frac1x+\sqrt{\frac{1}{x^2}+1}\right)=\ln\!\left(\frac1x+\frac{\sqrt{1+x^2}}{|x|}\right)`
            )
          ],
          {
            question: 'arcsch(−4/3) değerini logaritmik formülle hesapla ve sonucun csch değerini alarak doğrula.',
            answer: 'x = −4/3 için |x| = 4/3 ve √(1 + x²) = 5/3 olur. arcsch(−4/3) = ln(−3/4 + (5/3)/(4/3)) = ln(−3/4 + 5/4) = ln(1/2) = −ln 2. Doğrulama: sinh(−ln 2) = (1/2 − 2)/2 = −3/4 ⇒ csch(−ln 2) = −4/3.',
            latex: R`\operatorname{arcsch}\!\left(-\frac43\right)=\ln\!\left(-\frac34+\frac{5/3}{4/3}\right)=\ln\!\left(\frac12\right)=-\ln 2`
          }
        ),
        deepDive: deep(
          [
            'Ters trigonometrik fonksiyonlar (arcsin, arctan) temel cebirsel ve logaritmik fonksiyonlarla reel sayılar içinde kapalı yazılamazken, ters hiperbolik fonksiyonların tamamı basit karekök ve doğal logaritma ifadeleridir. Bunun nedeni hiperbolik fonksiyonların eʸ cinsinden rasyonel ifadeler olmasıdır; dolayısıyla tersini bulmak her zaman eʸ için birinci veya ikinci derece bir cebirsel denklem çözmeye indirgenir.',
            'arcosh x türetimindeki kök seçimi özellikle öğreticidir: t² − 2xt + 1 = 0 denkleminin iki kökü t₁ = x + √(x² − 1) ve t₂ = x − √(x² − 1) için t₁ · t₂ = 1 olduğundan x > 1 iken her iki kök de pozitiftir! Fakat t₂ = 1/t₁ ≤ 1 olduğundan ln(t₂) = −ln(t₁) ≤ 0 verir. cosh fonksiyonunun [0, ∞) dalını terslediğimiz için y = arcosh x ≥ 0 ⇔ t ≥ 1 zorunludur ve bu yüzden yalnızca t₁ = x + √(x² − 1) seçilir.',
            'Türev alanları fonksiyon alanlarının uçlarını dışlar: arcosh x için x ≥ 1 iken (arcosh x)′ = 1/√(x² − 1) yalnız x > 1’de sonludur (x = 1’de düşey teğet); arsech x için 0 < x ≤ 1 iken (arsech x)′ = −1/(x√(1 − x²)) yalnız 0 < x < 1’de sonludur (x = 1’de düşey teğet). Ayrıca arcsch x formülünde x < 0 için √(1/x²) = 1/|x| = −1/x yerine 1/x yazılırsa logaritma argümanı negatif olup tamamen tanımsız kalır.'
          ],
          'Ters hiperbolik değerleri ln cinsinden kesin hesaplama, logaritmik formül ispatı ve tanım/türev aralığı sorularında.',
          [
            'arsinh: D = ℝ, R = ℝ; türev 1/√(1 + x²) (ℝ).',
            'arcosh: D = [1, ∞), R = [0, ∞); türev 1/√(x² − 1) (x > 1).',
            'artanh: D = (−1, 1), R = ℝ; arcoth: D = |x| > 1, R = ℝ ∖ {0}.',
            'arsech: D = (0, 1], R = [0, ∞); türev −1/(x√(1 − x²)) (0 < x < 1).',
            'arcsch: D = ℝ ∖ {0}, R = ℝ ∖ {0}; formülde ve türevde |x| zorunlu!'
          ],
          'arcosh x (x ≥ 1) fonksiyonunun logaritmik formülünü t = eʸ dönüşümüyle türet, eksi kökün neden elendiğini göster, arcosh(5/3) değerini ve g(x) = arcosh(2x) için g′(1) değerini bul.',
          [
            p('y = arcosh x ⇔ cosh y = x (x ≥ 1, y ≥ 0) yazıp t = eʸ ≥ 1 dönüşümüyle ikinci derece denklem kur.', R`\frac{t+t^{-1}}{2}=x\ \Longrightarrow\ t^2-2xt+1=0\ \Longrightarrow\ t=x\pm\sqrt{x^2-1}`),
            p('İki kökün çarpımı (x + √(x² − 1))(x − √(x² − 1)) = 1’dir. x ≥ 1 için x + √(x² − 1) ≥ 1 ve x − √(x² − 1) ≤ 1 olduğundan y ≥ 0 ⇔ t ≥ 1 dalı artı kökü seçtirir.', R`e^y=x+\sqrt{x^2-1}\ \Longrightarrow\ \operatorname{arcosh}x=\ln\!\bigl(x+\sqrt{x^2-1}\bigr)\qquad (x\ge 1)`),
            p('x = 5/3 değerini formüle yerleştir ve cosh(ln 3) ile doğrula.', R`\operatorname{arcosh}\!\left(\frac53\right)=\ln\!\left(\frac53+\sqrt{\frac{25}{9}-1}\right)=\ln\!\left(\frac53+\frac43\right)=\ln 3`),
            p('g(x) = arcosh(2x) için sonlu türev bölgesi 2x > 1 (x > 1/2)’dir; zincir kuralıyla g′(1) değerini hesapla.', R`g'(x)=\frac{2}{\sqrt{4x^2-1}}\quad \left(x>\frac12\right)\ \Longrightarrow\ g'(1)=\frac{2}{\sqrt{3}}`)
          ],
          'arcsch x formülünde √(1 + x²)/|x| yerine √(1 + x²)/x yazarak negatif x değerlerinde logaritma içini negatif yapmak veya arcosh(x) türevini x = 1 noktasında tanımlı sanmak.'
        )
      }
    },

    'lhopital-extrema': {
      'L’Hôpital: yalnız uygun bölüm biçiminde': {
        body: 'L’Hôpital Kuralı, x → a (veya a±, ±∞) için f(x)/g(x) bölümü 0/0 ya da ∞/∞ belirsizliği verdiğinde ve şu üç teknik koşul sağlandığında geçerlidir: (1) f ve g, a’nın bir delikli komşuluğunda türevlenebilirdir, (2) o delikli komşulukta g′(x) ≠ 0’dır ve (3) lim f′(x)/g′(x) = L (sonlu veya ±∞) mevcuttur. Bu koşullar altında lim f(x)/g(x) = L olur; teoremin kanıtı Cauchy Ortalama Değer Teoreminden doğar. Kural, ayrık aₙ = f(n)/g(n) dizilerine sürekli gerçek değişken uzantısı x → +∞ üzerinden uygulanabilir ve herhangi p, q, r > 0 için (ln x)^p ≪ x^q ≪ e^(rx) asimptotik büyüme hiyerarşisini kesinleştirir.',
        formulaLatex: [
          R`\lim_{x\to a}\frac{f(x)}{g(x)}\overset{0/0\ \text{veya}\ \infty/\infty}{=}\lim_{x\to a}\frac{f'(x)}{g'(x)}\qquad \bigl(g'(x)\ne 0,\ \lim\frac{f'}{g'}\text{ mevcut}\bigr)`,
          R`\lim_{x\to+\infty}\frac{f(x)}{g(x)}=L\ \Longrightarrow\ \lim_{n\to\infty}\frac{f(n)}{g(n)}=L\qquad (n\in\mathbb{N})`,
          R`\lim_{x\to+\infty}\frac{(\ln x)^p}{x^q}=0,\qquad \lim_{x\to+\infty}\frac{x^q}{e^{rx}}=0\qquad (p,q,r>0)`
        ],
        tip: 'Her L’Hôpital adımından önce belirsizliğin hâlâ 0/0 veya ∞/∞ olduğunu yeniden denetle; belirsizlik bittiği anda kuralı tekrar uygulamak kesin yanlış cevap verir.',
        guide: guide(
          'L’Hôpital Kuralının tüm hipotezlerini denetleyerek bölüm limitlerini, dizi uzantılarını ve büyüme hızı karşılaştırmalarını hatasız çözmek.',
          [
            gs(
              'Belirsizlik türünü ve delikli komşuluk koşullarını kontrol et',
              'Önce pay ve paydanın ayrı ayrı limitini al; yalnız 0/0 veya ±∞/±∞ çıkarsa devam et. Pay/payda delikli çevrede türevlenebilir ve g′(x) ≠ 0 olmalıdır.',
              R`\frac{f(x)}{g(x)}\to\frac00\ \text{veya}\ \frac{\pm\infty}{\pm\infty}\quad \text{ve}\quad g'(x)\ne 0\text{ (yakın çevrede)}`
            ),
            gs(
              'Bölüm kuralı değil ayrı ayrı türev oranı kur',
              'Payın türevini paya, paydanın türevini paydaya yaz. Yeni kesri mümkünse cebirsel veya trigonometrik özdeşliklerle (ör. sec²x − 1 = tan²x) sadeleştir; bu çoğu kez gereksiz adımları keser.',
              R`\frac{f'(x)}{g'(x)}\ne\left(\frac{f(x)}{g(x)}\right)'`
            ),
            gs(
              'Dizi limitlerinde sürekli gerçek değişken x’e geç',
              'n ∈ ℕ ayrık değişkenine göre türev alınamaz. Önce f(x)/g(x) sürekli uzantısının x → +∞ limitini L’Hôpital ile bul; sonra sonlu veya sonsuz limiti aₙ = f(n)/g(n) dizisine aktar.',
              R`a_n=\frac{(\ln n)^2}{\sqrt{n}}\ \leadsto\ \lim_{x\to+\infty}\frac{(\ln x)^2}{x^{1/2}}=0\ \Longrightarrow\ \lim_{n\to\infty}a_n=0`
            ),
            gs(
              'Tekrarlı adımlarda büyüme hiyerarşisini ve son koşulu doğrula',
              'Her adımda yeni oranın hâlâ belirsiz olup olmadığını kontrol et; logaritma ≪ kuvvet ≪ üstel hiyerarşisi sonucun yönünü önceden kontrol etmeni sağlar.',
              R`(\ln x)^p \ll x^q \ll e^{rx}\qquad (p,q,r>0,\ x\to+\infty)`
            )
          ],
          {
            question: 'lim[x→0] (sin x − x)/x³ limitini hesapla ve lim[x→0] (cos x)/(x + 1) ifadesine neden L’Hôpital uygulanamayacağını açıkla.',
            answer: '(sin x − x)/x³ kesri 0/0 verir: 1. L’Hôpital (cos x − 1)/(3x²) (0/0), 2. L’Hôpital (−sin x)/(6x) = −(1/6)(sin x / x) → −1/6. İkinci limitte x = 0 koyunca 1/1 = 1 çıkar (belirsizlik yok!); körü körüne L’Hôpital uygulamak (−sin 0)/1 = 0 gibi yanlış sonuç üretirdi.',
            latex: R`\lim_{x\to 0}\frac{\sin x-x}{x^3}\overset{0/0}{=}\lim_{x\to 0}\frac{\cos x-1}{3x^2}\overset{0/0}{=}\lim_{x\to 0}\frac{-\sin x}{6x}=-\frac{1}{6}`
          }
        ),
        deepDive: deep(
          [
            'L’Hôpital Kuralı yerel doğrusallaştırma fikrine dayanır: f(a) = g(a) = 0 olduğunda a’nın çok yakınında f(x) ≈ f′(a)(x − a) ve g(x) ≈ g′(a)(x − a) olduğundan, (x − a) çarpanları sadeleşir ve f(x)/g(x) oranı teğet eğimlerinin oranı olan f′(a)/g′(a)’ya yaklaşır. İki türev birden sıfır olursa bir üst mertebe eğrilikler yarışı belirler.',
            'Kesin kanıt Cauchy Ortalama Değer Teoremiyle verilir: f(a) = g(a) = 0 ise x ≠ a için [f(x) − f(a)]/[g(x) − g(a)] = f′(c)/g′(c) sağlayan ve a ile x arasında kalan bir c sayısı vardır. x → a iken c → a olduğundan f′(c)/g′(c) oranının limiti varsa f(x)/g(x) oranı da zorunlu olarak aynı limite gider. ∞/∞ durumu ise daha incelikli bir ε–δ ve Cauchy ODT argümanıyla kanıtlanır.',
            'Asimptotik büyüme hiyerarşisi (ln x)^p ≪ x^q ≪ e^(rx) (p, q, r > 0) analiz boyunca en güçlü sezgisel pusuladır: herhangi bir pozitif üslü x^q her logaritma kuvvetini, herhangi bir pozitif üslü e^(rx) ise her polinomu sonsuzda ezer. Dizilerde L’Hôpital kullanırken x ∈ ℝ sürekli uzantısına geçmek şarttır; ancak tersi (dizi yakınsarsa sürekli fonksiyon da yakınsar) doğru değildir — örneğin sin(πn) = 0 → 0 iken sin(πx) salınır!'
          ],
          '0/0 ve ∞/∞ bölüm limitlerinde, dizi limitlerinin sürekli uzantısında ve logaritma–polinom–üstel büyüme karşılaştırmalarında.',
          [
            'Hipotez 1: lim f/g biçimi kesinlikle 0/0 veya ∞/∞ olmalıdır.',
            'Hipotez 2: f ve g delikli komşulukta türevlenebilir ve g′(x) ≠ 0 olmalıdır.',
            'Hipotez 3: lim f′(x)/g′(x) sonlu veya ±∞ olarak mevcut olmalıdır.',
            'Dizi aktarımı: lim[x→∞] f(x)/g(x) = L ⇒ lim[n→∞] f(n)/g(n) = L (tersi daima doğru değil!).',
            'Büyüme sırası (x → +∞): (ln x)^p ≪ x^q ≪ e^(rx) (p, q, r > 0).'
          ],
          '(a) lim[x→0] (eˣ − 1 − x − x²/2)/x³ limitini ve (b) aₙ = (ln n)² / √n dizisinin n → ∞ limitini L’Hôpital Kuralıyla hesapla.',
          [
            p('(a) x = 0 yerleştirince (1 − 1 − 0 − 0)/0 = 0/0 oluşur; tüm koşullar sağlandığından 1. kez L’Hôpital uygula.', R`\lim_{x\to 0}\frac{e^x-1-x-x^2/2}{x^3}\overset{0/0}{=}\lim_{x\to 0}\frac{e^x-1-x}{3x^2}`),
            p('Yeni oran hâlâ 0/0 biçimindedir; iki kez daha (her adımda 0/0 kontrolüyle) uygula ve belirsizlik bitince dur.', R`\overset{0/0}{=}\lim_{x\to 0}\frac{e^x-1}{6x}\overset{0/0}{=}\lim_{x\to 0}\frac{e^x}{6}=\frac{1}{6}`),
            p('(b) Ayrık n yerine sürekli x > 0 değişkeniyle f(x) = (ln x)² / x^(1/2) fonksiyonunu kur; x → +∞ için ∞/∞ belirsizliği vardır. 1. kez L’Hôpital uygula ve sadeleştir.', R`\lim_{x\to+\infty}\frac{(\ln x)^2}{x^{1/2}}\overset{\infty/\infty}{=}\lim_{x\to+\infty}\frac{2(\ln x)/x}{\frac12 x^{-1/2}}=\lim_{x\to+\infty}\frac{4\ln x}{x^{1/2}}`),
            p('Oran hâlâ ∞/∞ olduğundan 2. kez L’Hôpital uygula; sürekli limit 0 çıktığından aₙ dizisinin limiti de 0’dır.', R`\overset{\infty/\infty}{=}\lim_{x\to+\infty}\frac{4/x}{\frac12 x^{-1/2}}=\lim_{x\to+\infty}\frac{8}{\sqrt{x}}=0\ \Longrightarrow\ \lim_{n\to\infty}\frac{(\ln n)^2}{\sqrt{n}}=0`)
          ],
          'Belirsizlik kalktıktan sonra (örneğin 1/2 veya 0/1 elde edilmişken) bir kez daha L’Hôpital uygulamak veya ayrık n dizisinde doğrudan d/dn türevi yazıp sürekli uzantıyı belirtmemek.'
        )
      },

      'Çarpım, fark ve kuvvet belirsizlikleri': {
        body: 'Analizde tam olarak yedi belirsiz biçim vardır: bölüm biçimleri 0/0 ve ∞/∞; çarpım biçimi 0·∞; fark biçimi ∞ − ∞; pozitif tabanlı kuvvet biçimleri 1^∞, 0⁰ ve ∞⁰. Bunların dışındaki 0^(+∞) = 0, (+∞)^(+∞) = +∞, 0^(−∞) = +∞ (u → 0⁺), (+∞) + (+∞) = +∞, 0/∞ = 0 ve (±∞)/0⁺ = ±∞ gibi ifadeler kesinlikle belirsiz DEĞİLDİR ve L’Hôpital’e sokulmadan doğrudan sonuçlandırılır. L’Hôpital yalnız 0/0 ve ∞/∞ için çalıştığından, 0·∞ çarpımları bir çarpanın 1/g olarak paydaya atılmasıyla, ∞ − ∞ farkları payda eşitleme/eşlenik/ortak çarpanla, kuvvet belirsizlikleri ise y = u(x)^v(x) > 0 üzerinde ln y = v(x) ln u(x) logaritmik dönüşümüyle (ve en son e^L geri dönüşüyle!) çözülür.',
        formulaLatex: [
          R`\text{7 Belirsiz Biçim:}\quad \frac00,\ \frac\infty\infty,\ 0\cdot\infty,\ \infty-\infty,\ 1^\infty,\ 0^0,\ \infty^0`,
          R`\text{Belirsiz OLMAYANLAR:}\quad 0^{+\infty}=0,\quad (+\infty)^{+\infty}=+\infty,\quad 0^{-\infty}=+\infty\ (u\to 0^+),\quad \frac{0}{\infty}=0`,
          R`y=u(x)^{v(x)}>0:\quad \ln y=v(x)\ln u(x)\to L\ \Longrightarrow\ \lim y=e^L\quad \bigl(L=-\infty\Rightarrow 0,\ L=+\infty\Rightarrow +\infty\bigr)`
        ],
        tip: '0^(+∞) belirsiz değildir, doğrudan 0’dır! Yalnız 1^∞, 0⁰ ve ∞⁰ kuvvetlerinde ln y = v ln u al ve bulduğun L limitini mutlaka e^L ile asıl ifadeye çevir.',
        guide: guide(
          'Yedi belirsiz biçimi belirsiz olmayan formlardan keskin biçimde ayırıp her birini doğru cebirsel veya logaritmik stratejiyle L’Hôpital’e uygun bölüme çevirmek.',
          [
            gs(
              'Önce biçimin gerçekten belirsiz olup olmadığını sınıflandır',
              'Taban 0⁺, üs +∞ ise 0^(+∞) = 0; taban +∞, üs +∞ ise +∞; toplamda (+∞) + (+∞) = +∞ olur. Sadece çekişme içeren 7 belirsiz biçim için dönüşüm başlat.',
              R`0^{+\infty}=0,\quad \infty+\infty=+\infty,\quad \frac{\text{sıfırdan farklı}}{0^\pm}=\pm\infty\quad (\text{L'Hôpital YOK!})`
            ),
            gs(
              '0·∞ çarpımında doğru çarpanı paydaya indir',
              'f·g = f/(1/g) = g/(1/f) iki seçenek sunar. ln x, arctan x gibi türevi cebirselleşen çarpanı payda bırak; x^k veya 1/x gibi kuvvet çarpanını paydaya indir.',
              R`\lim_{x\to 0^+}x\ln x=\lim_{x\to 0^+}\frac{\ln x}{1/x}\overset{-\infty/\infty}{=}\lim_{x\to 0^+}\frac{1/x}{-1/x^2}=\lim_{x\to 0^+}(-x)=0`
            ),
            gs(
              '∞ − ∞ farkını tek kesre veya eşleniğe dönüştür',
              'İki kesrin farkında payda eşitleyerek 0/0 elde et; kareköklü farklarda √A − √B = (A − B)/(√A + √B) eşleniğiyle belirsizliği gider; üstel/logaritmik farklarda ortak çarpan veya ln(A/B) kullan.',
              R`\lim_{x\to 0^+}\!\left(\frac1x-\frac{1}{\sin x}\right)=\lim_{x\to 0^+}\frac{\sin x-x}{x\sin x}\quad \left(\frac00\right)`
            ),
            gs(
              '1^∞, 0⁰ ve ∞⁰ kuvvetlerinde logaritma al ve e^L ile geri dön',
              'u(x) > 0 komşuluğunda y = u^v için ln y = v ln u (0·∞) yaz, bunu 0/0 veya ∞/∞ bölümüne çevirip L limitini bul. eᵗ sürekli olduğundan son cevap mutlaka e^L’dir.',
              R`\lim_{x\to 0^+}\ln(x^x)=\lim_{x\to 0^+}x\ln x=0\ \Longrightarrow\ \lim_{x\to 0^+}x^x=e^0=1`
            )
          ],
          {
            question: 'lim[x→0⁺] (1/x − 1/sin x) limitini hesapla ve lim[x→0⁺] x^(1/x) ifadesinin belirsiz olup olmadığını söyle.',
            answer: 'İlk limitte payda eşitleyince (sin x − x)/(x sin x) (0/0) elde edilir; iki kez L’Hôpital uygulanınca (cos x − 1)/(sin x + x cos x) → (−sin x)/(2 cos x − x sin x) = 0/2 = 0 çıkar. İkinci ifade 0^(+∞) biçimindedir, BELİRSİZ DEĞİLDİR ve doğrudan 0’a eşittir.',
            latex: R`\lim_{x\to 0^+}\frac{\sin x-x}{x\sin x}\overset{0/0}{=}\lim_{x\to 0^+}\frac{\cos x-1}{\sin x+x\cos x}\overset{0/0}{=}\lim_{x\to 0^+}\frac{-\sin x}{2\cos x-x\sin x}=0;\qquad \lim_{x\to 0^+}x^{1/x}=0`
          }
        ),
        deepDive: deep(
          [
            'Bir limit biçiminin “belirsiz” olması, iki karşıt eğilimin birbiriyle yarıştığı ve kazananın fonksiyonların kesin hızına bağlı olduğu anlamına gelir. Örneğin 1^∞ biçiminde taban 1’e yaklaşarak sonucu 1’de tutmaya çalışırken, üs ∞’a giderek 1’den en ufak sapmayı bile büyütmeye çalışır; bu yüzden (1 + a/x)^x limiti a’ya göre e^a değerini alır. Oysa 0^(+∞) biçiminde hem 0’a inen taban hem büyüyen pozitif üs sonucu 0’a iter; hiçbir çekişme yoktur!',
            'Logaritmik dönüşümün geçerliliği eᵗ üstel fonksiyonunun tüm ℝ’de sürekli olmasına dayanır: u(x) > 0 iken y(x) = u(x)^v(x) = e^(v(x) ln u(x)) yazılır. Eğer lim v(x) ln u(x) = L (sonlu) ise lim y(x) = e^L olur. L = −∞ çıkarsa e^t → 0 olduğundan lim y(x) = 0; L = +∞ çıkarsa lim y(x) = +∞ elde edilir. Tek dikkat edilmesi gereken nokta, taban u(x)’in yaklaşma bölgesinde kesin pozitif olmasıdır.',
            '0·∞ dönüşümünde hangi çarpanı paydaya indirdiğin sonucu belirler: x → 0⁺ için x ln x ifadesinde ln x’i paydaya indirip x / (1/ln x) yazarsan türevler (1) / (−1/(x ln²x)) = −x ln²x olur ve logaritma üssü büyüyerek durumu kötüleştirir! Buna karşılık 1/x’i paydaya indirmek tek adımda −x → 0 verir. Aynı şekilde ∞ − ∞ farklarında da L’Hôpital’den önce cebirsel ortak payda veya eşlenik zorunludur.'
          ],
          '0·∞, ∞ − ∞, 1^∞, 0⁰, ∞⁰ biçimindeki her karmaşık limit sorusunda ve belirsizlik sınıflandırma testlerinde.',
          [
            '7 belirsiz biçim: 0/0, ∞/∞, 0·∞, ∞ − ∞, 1^∞, 0⁰, ∞⁰.',
            'Belirsiz DEĞİL: 0^(+∞) = 0, (+∞)^(+∞) = +∞, 0^(−∞) = +∞ (0⁺ taban), 0/∞ = 0, ∞ + ∞ = +∞.',
            '0·∞ stratejisi: ln x veya arctan x’i payda tut, x^k kuvvetini 1/x^(−k) olarak paydaya indir.',
            'Kuvvet stratejisi: y = u^v > 0 ⇒ L = lim(v ln u) ⇒ asıl limit e^L.',
            'Yaklaşma yönü (0⁺, +∞, −∞) logaritma ve işaret kontrollerinde daima korunur.'
          ],
          'lim[x→0] (cos x)^(1/x²) (1^∞ biçimi) ve lim[x→0⁺] (sin x)^x (0⁰ biçimi) limitlerini logaritmik dönüşüm ve L’Hôpital ile hesapla.',
          [
            p('Birinci limitte x = 0 yakınında cos x > 0 ve biçim 1^∞’dur. y = (cos x)^(1/x²) için doğal logaritma alarak 0/0 bölümünü kur.', R`\ln y=\frac{\ln(\cos x)}{x^2}\qquad \left(x\to 0\text{ için }\frac00\right)`),
            p('L’Hôpital uygula, sin x / x → 1 temel limitini kullan ve e^L ile asıl limite dön.', R`\lim_{x\to 0}\ln y\overset{0/0}{=}\lim_{x\to 0}\frac{-\sin x/\cos x}{2x}=-\frac12\lim_{x\to 0}\frac{\sin x}{x}\cdot\frac{1}{\cos x}=-\frac12\ \Longrightarrow\ \lim_{x\to 0}(\cos x)^{1/x^2}=e^{-1/2}`),
            p('İkinci limitte x → 0⁺ için sin x → 0⁺ olduğundan biçim 0⁰’dır. z = (sin x)^x için ln z = x ln(sin x) ifadesini −∞/∞ bölümüne çevir.', R`\ln z=x\ln(\sin x)=\frac{\ln(\sin x)}{1/x}\qquad \left(x\to 0^+\text{ için }\frac{-\infty}{+\infty}\right)`),
            p('L’Hôpital uygula, x / sin x → 1 ile sadeleştir ve e⁰ = 1 geri dönüşünü tamamla.', R`\lim_{x\to 0^+}\ln z\overset{\infty/\infty}{=}\lim_{x\to 0^+}\frac{\cos x/\sin x}{-1/x^2}=\lim_{x\to 0^+}\!\left(-\frac{x}{\sin x}\cdot x\cos x\right)=0\ \Longrightarrow\ \lim_{x\to 0^+}(\sin x)^x=e^0=1`)
          ],
          'ln y limitini −1/2 bulup cevabı e^(−1/2) yerine −1/2 bırakmak veya 0^(+∞) biçimini belirsiz sanıp gereksiz ve hatalı logaritma adımları yürütmek.'
        )
      },

      'Kritik noktalar ve mutlak ekstremum': {
        body: 'Bir c ∈ D_f noktası, tüm D_f üzerinde f(c) ≥ f(x) (veya f(c) ≤ f(x)) sağlıyorsa mutlak maksimum (minimum); yalnız c’nin bir açık komşuluğunda sağlıyorsa yerel ekstremumdur. Weierstrass Aşırı Değer Teoremi (EVT), kapalı ve sınırlı [a, b] aralığında sürekli her fonksiyonun mutlak maksimum ve mutlak minimumunu mutlaka aldığını garanti eder. Fermat Teoremi ise bir iç noktada yerel ekstremum varsa ve f′(c) mevcutsa f′(c) = 0 olmak zorunda olduğunu tek taraflı fark oranlarıyla kanıtlar. Bu iki teorem birleşince Kapalı Aralık Yöntemi doğar: mutlak ekstremum adayları yalnızca uç noktalar {a, b} ile c ∈ D_f koşulunu sağlayan iç kritik sayılardır (durağan f′(c) = 0 veya tekil f′(c) yok).',
        formulaLatex: [
          R`f\in C[a,b]\ \Longrightarrow\ \exists\,x_{\min},x_{\max}\in[a,b]:\quad f(x_{\min})\le f(x)\le f(x_{\max})\quad (\forall x\in[a,b])`,
          R`\text{Fermat: }c\text{ iç yerel ekstremum ve }f'(c)\text{ mevcut}\ \Longrightarrow\ f'(c)=0`,
          R`\text{Kritik sayı }c:\quad c\in D_f\ \text{ve}\ \bigl(f'(c)=0\ \text{veya}\ f'(c)\text{ mevcut değil}\bigr)`
        ],
        tip: 'Bir noktanın kritik sayı olabilmesi için önce mutlaka c ∈ D_f olmalıdır; f′(c) yok diye düşey asimptotu aday listesine alma, ama tanımlı tekil (sivri uç/köşe) noktaları ve uç noktaları asla atlama!',
        guide: guide(
          'Aşırı Değer ve Fermat Teoremlerine dayanarak kapalı aralıkta mutlak ekstremumları tam ve eksiksiz bulmak, açık/sınırsız aralıklardaki karşıt örnekleri tanımak.',
          [
            gs(
              'Kapalı ve sınırlı aralıkta süreklilik şartını denetle',
              'EVT yalnız [a, b] kapalı-sınırlı aralığında ve tüm aralıkta sürekli f için garanti verir. Aralık açıksa (ör. f(x) = x, (0, 1)) veya sıçrama/asimptot varsa mutlak ekstremum hiç bulunmayabilir.',
              R`f\in C[a,b]\ \text{sağlanmalı};\qquad g(x)=x\text{ için }(0,1)\text{'de }\min,\max\text{ yok}`
            ),
            gs(
              'İç kritik sayıları iki kategoride topla: durağan ve tekil',
              'f′(x)’i tek kesir hâlinde yaz. Payı sıfırlayan x ∈ (a, b) kökleri durağan kritik sayılardır; paydayı sıfırlayıp f’nin tanım kümesinde kalan x ∈ (a, b) ∩ D_f noktaları ise tekil kritik sayılardır.',
              R`f'(x)=\frac{N(x)}{D(x)}:\quad \text{adaylar }\{c\in(a,b)\cap D_f:\ N(c)=0\text{ veya }D(c)=0\}`
            ),
            gs(
              'Fermat Teoreminin tek yönlü mantığını koru',
              'Yerel ekstremum + türevlenebilirlik ⇒ f′(c) = 0; ancak f′(c) = 0 olması tek başına ekstremum garantilemez (f(x) = x³ için f′(0) = 0 ama 0 ekstremum değildir).',
              R`\text{Ekstremum ve }f'(c)\text{ var}\ \Longrightarrow\ f'(c)=0\qquad (\text{tersi yanlış!})`
            ),
            gs(
              'Tüm adayları ve iki uç noktayı özgün f(x)’te karşılaştır',
              '{a, b} ∪ {iç kritik sayılar} kümesindeki her x için f(x) değerini hesapla; en büyük çıktı mutlak maksimum, en küçük çıktı mutlak minimumdur.',
              R`\max_{[a,b]}f=\max\bigl\{f(a),\,f(b),\,f(c_1),\dots,f(c_k)\bigr\}`
            )
          ],
          {
            question: 'f(x) = |x − 2| + x/2 fonksiyonunun [0, 4] aralığındaki mutlak ekstremumlarını bul ve g(x) = 1/(x − 1) için x = 1’in neden kritik sayı olmadığını açıkla.',
            answer: 'f, [0, 4]’de süreklidir; x < 2 için f′ = −1/2, x > 2 için f′ = 3/2 ve tekil iç kritik sayı x = 2’dir. f(0) = 2, f(2) = 1, f(4) = 4 olduğundan mutlak minimum 1 (x = 2’de), mutlak maksimum 4 (x = 4’te) olur. g(x) için 1 ∉ D_g olduğundan x = 1 kritik sayı değildir.',
            latex: R`f(0)=2,\ f(2)=1,\ f(4)=4\ \Longrightarrow\ \min_{[0,4]}f=1,\ \max_{[0,4]}f=4;\qquad 1\notin D_g`
          }
        ),
        deepDive: deep(
          [
            'Fermat Teoreminin kanıtı tek taraflı fark oranlarının zarif bir sıkışmasıdır: f(c) iç noktada yerel maksimum olsun ve f′(c) var olsun. Yeterince küçük h > 0 için f(c + h) − f(c) ≤ 0 olduğundan [f(c + h) − f(c)]/h ≤ 0 ve sağ türev f′_+(c) ≤ 0 çıkar. Yeterince küçük h < 0 için ise pay ≤ 0 ve payda h < 0 olduğundan [f(c + h) − f(c)]/h ≥ 0 ve sol türev f′_−(c) ≥ 0 olur. Türev mevcut olduğundan f′_−(c) = f′_+(c) = f′(c), dolayısıyla 0 ≤ f′(c) ≤ 0 ⇒ f′(c) = 0 zorunludur!',
            'Aşırı Değer Teoreminin (EVT) her üç hipotezi de vazgeçilmezdir: (1) kapalı olma şartı bozulursa f(x) = x on (0, 1) ne max ne min alır; (2) sınırlı olma şartı bozulursa f(x) = x on [0, ∞) max almaz; (3) süreklilik şartı bozulursa [0, 1] üzerinde x < 1 iken f(x) = x, f(1) = 0 fonksiyonu üstten 1 ile sınırlıdır ama 1 değerine asla ulaşmaz.',
            'Kapalı Aralık Yönteminde en çok puan kaybedilen yerlerden biri tekil kritik noktalardır: f(x) = 3x^(2/3) − 2x gibi rasyonel üslü fonksiyonlarda x^(2/3) = (∛x)² tüm ℝ’de tanımlı ve süreklidir; ancak türevde paydaya inen x^(1/3) nedeniyle x = 0’da türev yoktur. 0 ∈ D_f olduğu için x = 0 gerçek bir kritik sayıdır ve mutlaka aday listesine eklenmelidir.'
          ],
          '“[a, b] kapalı aralığında f’nin mutlak en büyük ve en küçük değerlerini bulunuz” sorularında ve Fermat/EVT kavramsal ispatlarında.',
          [
            'EVT şartları: kapalı [a, b] + sınırlı + [a, b] üzerinde sürekli ⇒ mutlak min ve maks kesin alınır.',
            'Fermat kanıtı: yerel maks için f′_−(c) ≥ 0 ve f′_+(c) ≤ 0 ⇒ f′(c) = 0.',
            'Kritik sayı ikiye ayrılır: durağan (f′(c) = 0) ve tekil (f′(c) yok, ama c ∈ D_f!).',
            'Karşıt örnekler: (0, 1)’de x (açık), [0, ∞)’da x (sınırsız), sıçramalı f (süreksiz).',
            'Kapalı aralıkta türev işaret tablosu zorunlu değildir; tüm adaylarda f(x) karşılaştırmak yeterlidir.'
          ],
          'f(x) = 3x^(2/3) − 2x fonksiyonunun [−1, 8] kapalı aralığındaki mutlak maksimum ve mutlak minimum değerlerini bul.',
          [
            p('Sürekliliği doğrula: x^(2/3) = (∛x)² tüm ℝ’de sürekli olduğundan f ∈ C[−1, 8] ve EVT gereği mutlak ekstremumlar kesin mevcuttur.', R`f(x)=3x^{2/3}-2x\in C[-1,8]`),
            p('Birinci türevi hesaplayıp tek kesir biçiminde çarpanlara ayır.', R`f'(x)=2x^{-1/3}-2=\frac{2\bigl(1-x^{1/3}\bigr)}{x^{1/3}}`),
            p('(−1, 8) içindeki tüm kritik sayıları bul: pay = 0 ⇒ x = 1 (durağan); payda = 0 ⇒ x = 0 ∈ D_f (tekil). Uç noktalar −1 ve 8’i listeye ekle.', R`\text{Adaylar:}\quad x\in\{-1,\ 0,\ 1,\ 8\}`),
            p('Her adayda özgün f(x) değerini hesapla ve karşılaştır: f(−1) = 5, f(0) = 0, f(1) = 1, f(8) = 12 − 16 = −4. Yerel ekstremumlar 0 ve 1’de olsa da mutlak uçlar aralığın iki ucunda alınır!', R`\max_{[-1,8]}f=f(-1)=5,\qquad \min_{[-1,8]}f=f(8)=-4`)
          ],
          'x = 0’da türev tanımsız diye x = 0’ı kritik sayı listesinden çıkarmak, uç noktaları kontrol etmemek veya yerel ekstremumların her zaman mutlak ekstremum olacağını varsaymak.'
        )
      },

      'Rolle ve Ortalama Değer Teoremi': {
        body: 'Rolle Teoremi, f ∈ C[a, b], (a, b)’de türevlenebilir ve f(a) = f(b) koşullarını sağlayan her fonksiyon için en az bir c ∈ (a, b) noktasında f′(c) = 0 (yatay teğet) bulunduğunu söyler; kanıtı EVT ile Fermat Teoreminin doğrudan bileşimidir. Lagrange Ortalama Değer Teoremi (ODT) ise f(a) = f(b) şartını kaldırarak ilk iki koşul altında f′(c) = [f(b) − f(a)]/(b − a) eşitliğini sağlayan bir c ∈ (a, b) garanti eder ve kiriş farkı fonksiyonu h(x) = f(x) − [f(a) + m(x − a)] üzerine Rolle uygulanarak kanıtlanır. YTÜ MAT1001 sınavlarının imza tekniği olan kesin kök sayısı ispatları, Ara Değer Teoremiyle (IVT: en az k kök) tekrarlı Rolle Teoreminin (en fazla k kök) birleştirilmesiyle kurulur. (Not: 12. hafta çizelgesinde listelenmesi güncel şube sınav kapsamını tek başına kesinleştirmez.)',
        formulaLatex: [
          R`\text{Rolle: }f\in C[a,b],\ f\text{ türevlenebilir }(a,b),\ f(a)=f(b)\ \Longrightarrow\ \exists c\in(a,b):\ f'(c)=0`,
          R`\text{Lagrange ODT: }h(x)=f(x)-\!\left[f(a)+\frac{f(b)-f(a)}{b-a}(x-a)\right]\ \Longrightarrow\ \exists c\in(a,b):\ f'(c)=\frac{f(b)-f(a)}{b-a}`,
          R`f^{(k)}(x)\ne 0\ (\forall x\in I)\ \Longrightarrow\ f(x)=0\text{ denkleminin }I\text{'da en fazla }k\text{ reel kökü vardır}`
        ],
        tip: 'Kesin kök sayısı ispatında iki ayrı kanıt şarttır: IVT ile “en az k kök” (işaret değişimi), Rolle + türev işaretiyle “en fazla k kök” (çelişki) gösterilmeden ispat tamamlanmaz.',
        guide: guide(
          'Rolle ve ODT hipotezlerini eksiksiz denetlemek, kiriş farkı kanıtını kavramak ve IVT + tekrarlı Rolle ile kesin kök sayısı kanıtı kurmak.',
          [
            gs(
              'Önce iki temel hipotezi (ve Rolle için uç eşitliğini) kontrol et',
              'Kapalı [a, b] aralığında süreklilik ve açık (a, b) aralığında türevlenebilirlik şartlarını açıkça yaz. Uç noktalarda türev aranmaz; ama içeride tek bir kırılma bile (ör. |x| için x = 0) teoremi bozar.',
              R`f\in C[a,b]\quad\text{ve}\quad f\text{ türevlenebilir }(a,b)\quad \bigl(\text{Rolle için ayrıca }f(a)=f(b)\bigr)`
            ),
            gs(
              'ODT’yi kiriş farkı h(x) fonksiyonuyla Rolle’ye indirge',
              'Uç noktaları birleştiren kirişin eğimi m = [f(b) − f(a)]/(b − a) olsun. h(x) = f(x) − f(a) − m(x − a) fonksiyonu h(a) = h(b) = 0 sağladığından Rolle bir c ∈ (a, b)’de h′(c) = f′(c) − m = 0 verir.',
              R`h(a)=0=h(b)\ \overset{\text{Rolle}}{\Longrightarrow}\ \exists c\in(a,b):\ h'(c)=f'(c)-\frac{f(b)-f(a)}{b-a}=0`
            ),
            gs(
              'Kök varlığı (en az k kök) için Ara Değer Teoremini kullan',
              'Sürekli f için işaret değiştiren k adet ayrık aralık [aᵢ, bᵢ] üzerinde f(aᵢ)·f(bᵢ) < 0 bularak her açık aralıkta en az bir kök elde et.',
              R`f(a_i)\cdot f(b_i)<0\ \overset{\text{IVT}}{\Longrightarrow}\ \exists r_i\in(a_i,b_i):\ f(r_i)=0`
            ),
            gs(
              'Kök üst sınırı (en fazla k kök) için Rolle ile çelişki kur',
              'f’nin k + 1 farklı kökü olduğunu varsay. Rolle art arda uygulandığında f′’nin en az k, f″’nin en az k − 1, ..., f^(k)’nın en az 1 kökü çıkar; f^(k)(x) ≠ 0 olmasıyla çelişki elde edilir.',
              R`f\text{’de }k+1\text{ kök}\ \overset{\text{Rolle}}{\Longrightarrow}\ f'\text{de }k\text{ kök}\ \cdots\ \Longrightarrow\ f^{(k)}\text{’de }1\text{ kök}\ (\text{çelişki!})`
            )
          ],
          {
            question: 'f(x) = ln x fonksiyonu için [1, e] aralığında ODT’yi sağlayan c sayısını bul; ayrıca x⁵ + 3x + 2 = 0 denkleminin neden tam olarak 1 reel kökü olduğunu kısaca göster.',
            answer: 'ln x ∈ C[1, e] ve (1, e)’de türevlenebilirdir; 1/c = (ln e − ln 1)/(e − 1) = 1/(e − 1) ⇒ c = e − 1 ∈ (1, e). İkinci kısımda g(x) = x⁵ + 3x + 2 için g(−1) = −2 < 0 < 2 = g(0) (IVT ⇒ ≥ 1 kök) ve g′(x) = 5x⁴ + 3 ≥ 3 > 0 (Rolle ⇒ ≤ 1 kök), dolayısıyla tam 1 reel kök vardır.',
            latex: R`\frac{1}{c}=\frac{1-0}{e-1}\ \Longrightarrow\ c=e-1\in(1,e);\qquad g'(x)=5x^4+3>0`
          }
        ),
        deepDive: deep(
          [
            'Rolle Teoremi fiziksel olarak şunu söyler: aynı yüksekliğe (f(a) = f(b)) dönen pürüzsüz bir yolculukta anlık dikey hız en az bir anda sıfır olmalıdır. ODT bunun eğik eksenli hâlidir: iki şehir arasındaki ortalama hız 90 km/sa ise, araç yolculuğun en az bir anında göstergede tam 90 km/sa değerini göstermek zorundadır.',
            'Rolle Teoreminin kanıtı daha önce gördüğümüz iki teoremin kusursuz bir sentezidir: EVT gereği f, [a, b] üzerinde M = max ve m = min değerlerine ulaşır. Eğer M = m ise f sabit olduğundan her c ∈ (a, b) için f′(c) = 0’dır. Eğer M > m ise f(a) = f(b) olduğundan M ile m’den en az biri bu ortak uç değerden farklıdır ve zorunlu olarak bir iç nokta c ∈ (a, b)’de alınır; Fermat Teoremi bu iç noktada f′(c) = 0 verir.',
            'Tümevarımlı Rolle tekniği yalnızca “tam 1 kök” sorularıyla sınırlı değildir: örneğin f″(x) > 0 her x ∈ ℝ için sağlanıyorsa f’nin en fazla 2 reel kökü olabilir (çünkü 3 farklı kök ⇒ f′’de 2 kök ⇒ f″’de 1 kök çelişkisi!). Ayrıca c’nin varlığı garanti edilse de c tek olmak zorunda değildir (örneğin [0, 2π] üzerinde sin x için f′(c) = 0 sağlayan iki nokta π/2 ve 3π/2 vardır).'
          ],
          'Rolle/ODT c noktası bulma, hipotez bozulması soruları ve “denklemin tam olarak 1 veya 2 reel kökü olduğunu kanıtlayınız” sınav sorularında.',
          [
            'Rolle 3 şartı: [a, b] sürekli, (a, b) türevlenebilir, f(a) = f(b) ⇒ ∃c ∈ (a, b): f′(c) = 0.',
            'ODT 2 şartı: [a, b] sürekli, (a, b) türevlenebilir ⇒ ∃c ∈ (a, b): f′(c) = [f(b) − f(a)]/(b − a).',
            'Kiriş farkı h(x) = f(x) − [f(a) + m(x − a)]: ODT’yi tek adımda Rolle’ye bağlar.',
            'IVT (≥ k kök) + tekrarlı Rolle (≤ k kök) ⇒ tam olarak k kök ispatı.',
            'Uç noktalarda türev gerekmez (ör. √(1 − x²) için [−1, 1]’de Rolle geçerlidir!).'
          ],
          'g(x) = x⁴ + 2x² − 4x − 1 = 0 denkleminin tüm ℝ üzerinde tam olarak 2 farklı reel kökü olduğunu IVT ve tekrarlı Rolle Teoremiyle kanıtla.',
          [
            p('Polinom her yerde sürekli ve türevlenebilirdir. İşaret değiştiren iki ayrık aralık bularak IVT ile en az 2 kök göster.', R`g(-1)=6>0,\quad g(0)=-1<0,\quad g(2)=15>0\ \overset{\text{IVT}}{\Longrightarrow}\ \exists r_1\in(-1,0),\ \exists r_2\in(0,2)`),
            p('En fazla 2 kök olduğunu göstermek için tersini varsay: g’nin x₁ < x₂ < x₃ biçiminde 3 farklı reel kökü olsun.', R`g(x_1)=g(x_2)=g(x_3)=0\quad (x_1<x_2<x_3)`),
            p('Rolle Teoremini önce [x₁, x₂] ve [x₂, x₃] üzerinde g’ye, ardından [c₁, c₂] üzerinde g′’ye uygula.', R`\exists c_1\in(x_1,x_2),\ c_2\in(x_2,x_3):\,g'(c_1)=g'(c_2)=0\ \overset{\text{Rolle}}{\Longrightarrow}\ \exists d\in(c_1,c_2):\,g''(d)=0`),
            p('Ancak g″(x) = 12x² + 4 ≥ 4 > 0 her x ∈ ℝ için kesin pozitif olduğundan g″(d) = 0 imkânsızdır. Bu çelişki en fazla 2 kök verir; IVT ile birleşince tam 2 reel kök kanıtlanır.', R`g'(x)=4x^3+4x-4,\qquad g''(x)=12x^2+4\ge 4>0\quad (\text{çelişki!})`)
          ],
          'Yalnız IVT ile bir kök bulup tekliği (Rolle çelişkisini) kanıtlamadan “tam 1 kök vardır” demek veya (a, b) içindeki tek bir türevsiz noktayı gözden kaçırıp Rolle/ODT uygulamak.'
        )
      },

      'Artış, azalış ve optimizasyon kurma': {
        body: 'Bir I aralığında sürekli ve iç bölgede türevlenebilir f fonksiyonu için f′(x) > 0 ise f kesin artar, f′(x) < 0 ise kesin azalır; bu temel teorem doğrudan Lagrange ODT ile f(x₂) − f(x₁) = f′(c)(x₂ − x₁) üzerinden kanıtlanır ve I’nın tek bir bağlantılı aralık olmasını gerektirir. Uygulamalı optimizasyon problemleri beş adımlı bir mühendislik akışıyla çözülür: (1) şekil–değişken tanımlama, (2) amaç fonksiyonunu yazma, (3) kısıtla tek değişkene indirme, (4) fiziksel tanım aralığını belirleme ve (5) mutlak ekstremumu doğrulama. Aralık kapalıysa [a, b] Kapalı Aralık Yöntemi; aralık açık veya sonsuzsa (ör. (0, ∞)) tek kritik noktada “Mutlak Ekstremum için Birinci Türev Testi” ile global min/maks kesin olarak kanıtlanır.',
        formulaLatex: [
          R`f'(x)>0\ (\forall x\in I)\ \overset{\text{ODT}}{\Longrightarrow}\ f(x_2)-f(x_1)=f'(c)(x_2-x_1)>0\quad (x_1<x_2)`,
          R`\text{Tek kritik }c\in I:\quad \begin{cases}f'>0\ (x<c)\text{ ve }f'<0\ (x>c)\Rightarrow f(c)\text{ mutlak maks},\\ f'<0\ (x<c)\text{ ve }f'>0\ (x>c)\Rightarrow f(c)\text{ mutlak min.}\end{cases}`,
          R`d(x)=\sqrt{D(x)}\ (D\ge 0)\text{ için }d(x)\text{’i en küçüklemek}\ \Longleftrightarrow\ D(x)=d(x)^2\text{’yi en küçüklemek}`
        ],
        tip: 'Açık veya (0, ∞) gibi sonsuz aralıkta tek bir kritik nokta bulmak yetmez; o noktanın solunda ve sağında f′ işaret değişimini göstererek mutlak (global) ekstremum olduğunu mutlaka kanıtla.',
        guide: guide(
          'ODT tabanlı monotonluk ölçütünü ve 5 adımlı optimizasyon modellemesini geometrik, uzaklık ve maliyet/hacim problemlerinde mutlak doğrulamayla uygulamak.',
          [
            gs(
              'Amaç büyüklüğünü ve kısıt denklemini şemayla kur',
              'En büyük veya en küçük yapılacak niceliği (alan A, hacim V, maliyet C, uzaklık d) yaz. Uzaklık problemlerinde karekökten kurtulmak için d(x) ≥ 0 yerine D(x) = d(x)² fonksiyonunu en küçükle.',
              R`D(x)=\bigl(x-x_0\bigr)^2+\bigl(f(x)-y_0\bigr)^2\quad \text{(aynı }x\text{ değerinde minimum!)}`
            ),
            gs(
              'Kısıt yardımıyla tek değişkene in ve fiziksel tanım aralığını yaz',
              'İkinci değişkeni (ör. h = V/x² veya y = f(x)) amaç fonksiyonunda yerine koy. Uzunlukların pozitifliği gibi fiziksel sınırlardan [a, b] veya (0, ∞) aralığını baştan belirle.',
              R`x^2h=V\ \Longrightarrow\ h=\frac{V}{x^2}\ \Longrightarrow\ S(x)=x^2+\frac{4V}{x}\qquad (x>0)`
            ),
            gs(
              'Kritik sayıları bul ve aralığın tipine göre global testi seç',
              'Kapalı [a, b] aralığında uçlar ve iç kritik sayılarda f değerlerini karşılaştır. Açık/sonsuz aralıkta ise tek kritik c’nin iki yanında f′ işaretini (veya tüm aralıkta f″ > 0 / f″ < 0 işaretini) göster.',
              R`S'(x)=2x-\frac{4V}{x^2}=0\ \Longrightarrow\ x=\sqrt[3]{2V};\quad S'<0\ (x<c),\ S'>0\ (x>c)`
            ),
            gs(
              'Sonucu problemin sorduğu nicelik ve birimlerle yanıtla',
              'Soru yalnızca x’i mi, yoksa (x, y) noktasını, yüksekliği h’yi ya da en kısa uzaklık √D(c)’yi mi istiyor? Kare alınan uzaklık probleminde en son karekök almayı unutma.',
              R`d_{\min}=\sqrt{D(x_{\min})}`
            )
          ],
          {
            question: 'Hacmi V = 32 cm³ olan üstü açık, kare tabanlı dik prizma kutunun toplam yüzey alanını en küçük yapan taban kenarı x ve yüksekliği h’yi (mutlak minimum doğrulamasıyla) bul.',
            answer: 'x²h = 32 ⇒ h = 32/x² olduğundan S(x) = x² + 4xh = x² + 128/x (x > 0). S′(x) = 2(x³ − 64)/x² = 0 ⇒ tek kritik sayı x = 4. (0, 4)’te S′ < 0 ve (4, ∞)’da S′ > 0 olduğundan Mutlak Ekstremum için 1. Türev Testiyle x = 4 cm mutlak minimumdur; h = 32/16 = 2 cm ve S_min = 48 cm² olur.',
            latex: R`S'(x)=2x-\frac{128}{x^2}=\frac{2(x^3-64)}{x^2}=0\ \Longrightarrow\ x=4\text{ cm},\ h=2\text{ cm},\ S_{\min}=48\text{ cm}^2`
          }
        ),
        deepDive: deep(
          [
            'Türev işaretinin artış/azalışı belirlemesi sezgisel görünse de kesin gerekçesi Lagrange ODT’dir: tek bir bağlantılı I aralığında x₁ < x₂ aldığımızda f(x₂) − f(x₁) = f′(c)(x₂ − x₁) eşitliği sağlanır; c ∈ (x₁, x₂) ⊂ I noktasında f′(c) > 0 olduğundan f(x₂) > f(x₁) çıkar. Aralığın bağlantılı olması hayati önemdedir: örneğin f(x) = −1/x fonksiyonu için f′(x) = 1/x² > 0 tüm ℝ ∖ {0} kümesinde geçerli olsa da f(−1) = 1 > −1 = f(1) olduğundan fonksiyon tanım kümesinin tamamında artan değildir!',
            'Uygulamalı optimizasyonda öğrenciler çoğunlukla yalnız yerel test (f″(c) > 0) yapıp bırakır; oysa açık veya sonsuz bir aralıkta bir yerel minimumun mutlaka global minimum olması için ek bir bilgi gerekir. Mutlak Ekstremum için Birinci Türev Testi bu boşluğu doldurur: eğer c, I aralığındaki tek kritik nokta olup c’nin tüm solunda f′ < 0 (azalan) ve tüm sağında f′ > 0 (artan) ise, fonksiyon c’ye kadar sürekli inip c’den sonra sürekli çıktığı için f(c) kesinlikle tüm I’daki mutlak minimumdur.',
            'Eğriye en yakın nokta problemlerinde karekök içindeki D(x) = d(x)² fonksiyonunu en küçüklemek büyük işlem kolaylığı sağlar; çünkü u ↦ u² fonksiyonu [0, ∞) üzerinde kesin artan olduğundan d(x) ve D(x) tam aynı x noktasında minimum alır. Geometrik bir sağlaması da vardır: eğriye en yakın noktadaki teğet doğru, o noktayı dış noktaya bağlayan doğru parçasına daima diktir!'
          ],
          'Artan/azalan aralık kanıtlarında ve alan–hacim–maliyet–en kısa uzaklık sözel optimizasyon problemlerinde.',
          [
            'ODT monotonluk şartı: I tek bir bağlantılı aralık olmalı (parçalı aralıklarda birleştirme yapma!).',
            '5 adım: değişken/şema → amaç → kısıt → fiziksel aralık → mutlak ekstremum doğrulaması.',
            'Kapalı [a, b]: Kapalı Aralık Yöntemi; açık/sonsuz I: tek kritik noktada 1. türev global testi.',
            'Uzaklık kısayolu: d(x) ≥ 0 yerine D(x) = d(x)²’yi en küçükle, sonda √D(c) al.',
            'f′(x) > 0, f(x) > 0 demek değildir; türev çıktının işaretini değil değişim yönünü verir.'
          ],
          'y = √x (x ≥ 0) eğrisi üzerinde P(4, 0) noktasına en yakın noktayı ve en kısa uzaklığı, mutlak minimum gerekçesiyle birlikte bul.',
          [
            p('Eğri üzerindeki genel nokta Q(x, √x) (x ≥ 0) olsun. P(4, 0)’a olan uzaklığın karesi D(x) = d(x)² fonksiyonunu kur.', R`D(x)=(x-4)^2+(\sqrt{x}-0)^2=x^2-7x+16\qquad (x\ge 0)`),
            p('D(x) tüm [0, ∞) üzerinde türevlenebilirdir; türevi sıfırlayarak tek kritik sayıyı bul.', R`D'(x)=2x-7=0\ \Longrightarrow\ x=\frac72\in(0,\infty)`),
            p('Mutlak Ekstremum için Birinci Türev Testini uygula: 0 ≤ x < 7/2 için D′(x) < 0 (azalan), x > 7/2 için D′(x) > 0 (artan) olduğundan x = 7/2 tüm [0, ∞) aralığında mutlak minimum verir.', R`D'(x)<0\ \left(x<\frac72\right),\qquad D'(x)>0\ \left(x>\frac72\right)\ \Longrightarrow\ x=\frac72\text{ mutlak min}`),
            p('En yakın noktanın koordinatlarını ve en kısa uzaklık d_min = √(D(7/2)) değerini hesapla.', R`Q=\!\left(\frac72,\,\frac{\sqrt{14}}{2}\right),\qquad D\!\left(\frac72\right)=\frac{1}{4}+\frac{7}{2}=\frac{15}{4}\ \Longrightarrow\ d_{\min}=\frac{\sqrt{15}}{2}`)
          ],
          'Açık veya (0, ∞) aralığında yalnız f′(c) = 0 çözüp bunun mutlak min/maks olduğunu göstermemek veya uzaklık probleminde D_min = 15/4 değerinin karekökünü almayı unutmak.'
        )
      },

      'L’Hôpital sonuç vermezse yöntem değiştir': {
        body: 'L’Hôpital Kuralı mantıksal olarak tek yönlü bir gerektirmedir: uygun koşullar altında lim f′(x)/g′(x) = L mevcutsa lim f(x)/g(x) = L olur; ancak lim f′(x)/g′(x) mevcut değilse (örneğin salınıyor veya sonsuz döngüye giriyorsa) özgün limitin “yoktur” olduğu ASLA çıkarılamaz — teorem yalnızca kararsız kalır ve özgün limit pekâlâ mevcut olabilir. Sınavlarda bu tek yönlü yapıyı test eden iki klasik tuzak vardır: (1) (x + sin x)/x gibi salınım tuzakları (türev oranı 1 + cos x salınır, ayrıca g′(x) = 0 ihlalleri doğabilir) ve (2) √(x² + 1)/x veya (eˣ + e⁻ˣ)/(eˣ − e⁻ˣ) gibi periyot-2 döngü tuzakları. Her iki durumda da türev almaktan vazgeçip baskın terime bölme, √(x²) = |x| açılımı veya Sıkıştırma Teoremi bir satırda kesin cevabı verir.',
        formulaLatex: [
          R`\lim\frac{f'(x)}{g'(x)}\text{ mevcut değil}\ \;\not\!\!\Longrightarrow\ \lim\frac{f(x)}{g(x)}\text{ mevcut değil}\qquad (\text{tek yönlü teorem!})`,
          R`\text{Salınım tuzağı:}\quad \frac{x+\sin x}{x}=1+\frac{\sin x}{x}\ \longrightarrow\ 1,\quad \text{oysa }\frac{(x+\sin x)'}{x'}=1+\cos x\text{ salınır}`,
          R`\text{Döngü tuzağı:}\quad \frac{\sqrt{x^2+1}}{x}\overset{\text{L'H}}{\longrightarrow}\frac{x}{\sqrt{x^2+1}}\overset{\text{L'H}}{\longrightarrow}\frac{\sqrt{x^2+1}}{x}\quad\text{vs.}\quad \frac{|x|\sqrt{1+1/x^2}}{x}=\pm\sqrt{1+1/x^2}`
        ],
        tip: 'L’Hôpital iki adımda başa dönüyorsa veya sin/cos nedeniyle salınıyorsa hemen dur: özgün limit yok demek değildir — baskın terime böl veya Sıkıştırma Teoremine geç!',
        guide: guide(
          'L’Hôpital Kuralının tek yönlü mantığını, salınım ve sonsuz döngü tuzaklarını tanıyıp alternatif cebirsel/sıkıştırma yöntemleriyle kesin limit bulmak.',
          [
            gs(
              'Kuralın tek yönlü mantığını test et: “türev limiti yok ⇏ asıl limit yok”',
              'Türevler oranı salınıyor, belirsizliğini koruyarak başa dönüyor veya g′(x) sıfıra vuruyorsa L’Hôpital hipotezi bozulmuştur; bu asıl limitin varlığını reddetmez, sadece yöntem değiştirmen gerektiğini söyler.',
              R`\left(\lim\frac{f'}{g'}=L\Rightarrow\lim\frac{f}{g}=L\right)\quad\text{DOĞRU};\qquad \left(\lim\frac{f'}{g'}\text{ yok}\Rightarrow\lim\frac{f}{g}\text{ yok}\right)\quad\text{YANLIŞ!}`
            ),
            gs(
              'Salınan sin/cos terimlerini baskın terime bölüp Sıkıştırma Teoremiyle yok et',
              'x → ±∞ iken (ax + b sin x)/(cx + d cos x) gibi kesirlerde L’Hôpital salınan oran üretir (hatta payda türevi sıfırlanabilir). Pay ve paydayı x’e böl; |sin x / x| ≤ 1/|x| → 0 sıkıştırması anında a/c verir.',
              R`-\frac{1}{|x|}\le\frac{\sin x}{x}\le\frac{1}{|x|}\ \Longrightarrow\ \lim_{x\to\pm\infty}\frac{\sin x}{x}=0`
            ),
            gs(
              'Köklü döngü tuzağını √(x²) = |x| çarpanıyla tek satırda çöz',
              '√(ax² + b)/x kesrinde L’Hôpital sürekli pay–payda takası yapar. Bunun yerine √(ax² + b) = |x|√(a + b/x²) yaz; x → +∞ için |x| = +x, x → −∞ için |x| = −x işaretini koru.',
              R`\lim_{x\to\pm\infty}\frac{\sqrt{x^2+1}}{x}=\lim_{x\to\pm\infty}\frac{|x|\sqrt{1+1/x^2}}{x}=\pm 1`
            ),
            gs(
              'Üstel döngü tuzağını baskın üstel terime bölerek çöz',
              '(eˣ + e⁻ˣ)/(eˣ − e⁻ˣ) ifadesinde L’Hôpital her adımda kesri ters çevirir. x → +∞ iken baskın eˣ’e, x → −∞ iken baskın e⁻ˣ’e bölerek döngüyü anında kır.',
              R`\lim_{x\to+\infty}\frac{e^x+e^{-x}}{e^x-e^{-x}}=\lim_{x\to+\infty}\frac{1+e^{-2x}}{1-e^{-2x}}=1`
            )
          ],
          {
            question: 'L’Hôpital Kuralının lim[x→+∞] (eˣ + e⁻ˣ)/(eˣ − e⁻ˣ) limitinde neden döngüye girdiğini göster ve hem x → +∞ hem x → −∞ limitlerini baskın terime bölerek bul.',
            answer: 'Birinci L’Hôpital (eˣ − e⁻ˣ)/(eˣ + e⁻ˣ), ikinci L’Hôpital tekrar başlangıç kesri olan (eˣ + e⁻ˣ)/(eˣ − e⁻ˣ)’yi verir (periyot-2 döngü). x → +∞ için eˣ’e böl: (1 + e⁻²ˣ)/(1 − e⁻²ˣ) → 1. x → −∞ için e⁻ˣ’e böl: (e²ˣ + 1)/(e²ˣ − 1) → −1.',
            latex: R`\lim_{x\to+\infty}\frac{1+e^{-2x}}{1-e^{-2x}}=1,\qquad \lim_{x\to-\infty}\frac{e^{2x}+1}{e^{2x}-1}=-1`
          }
        ),
        deepDive: deep(
          [
            'Matematiksel mantıkta “P ⇒ Q” önermesinin doğru olması, “P değil ⇒ Q değil” önermesini doğru kılmaz. L’Hôpital Teoremi “koşullar sağlanır VE lim f′/g′ mevcutsa, lim f/g vardır ve ona eşittir” der. Dolayısıyla lim f′/g′ salınıyor veya döngüye giriyorsa teoremin öncülü (P) sağlanmamıştır; sonuç (Q) hakkında teorem hiçbir şey söylemez!',
            'Salınım tuzağı yalnızca x → ∞’da değil x → 0’da da ortaya çıkabilir: örneğin lim[x→0] [x² sin(1/x)] / sin x kesri 0/0 biçimindedir ve doğrudan (x / sin x) · [x sin(1/x)] = 1 · 0 = 0 olarak sıkıştırmayla 0 verir. Oysa L’Hôpital uygulanırsa [2x sin(1/x) − cos(1/x)] / cos x çıkar ve −cos(1/x) terimi 0 yakınında [−1, 1] arasında sonsuz kez salındığından türev oranının limiti yoktur!',
            'Döngü tuzağı ise cebirsel olarak kendi kendini yeniden üreten türev çiftlerinden doğar: (√(x² + c))′ = x/√(x² + c) ve (sinh x)′ = cosh x, (cosh x)′ = sinh x! Bu tür yapılarda L’Hôpital her adımda ifadeyi tersine çevirerek hiçbir sadeleştirme üretmez. Üstelik x → −∞ yönünde √(x²) = |x| = −x işareti L’Hôpital ile asla kendiliğinden görünmezken, baskın terime bölme hem döngüyü kırar hem −∞ işaretini hatasız verir.'
          ],
          'L’Hôpital sonrası sin/cos salınımı çıktığında, köklü veya eˣ/e⁻ˣ ifadelerinde kesir başa döndüğünde ya da g′(x) = 0 noktaları yığıldığında.',
          [
            'L’Hôpital tek yönlüdür: lim f′/g′ yok ⇒ YÖNTEM DEĞİŞTİR (limit yok deme!).',
            'Salınım tuzağı: (ax + sin x)/(bx − cos x) → x’e böl + Sıkıştırma Teoremi (a/b).',
            'Köklü döngü: √(ax² + b)/x → |x|√(a + b/x²)/x ile +∞’da +√a, −∞’da −√a.',
            'Üstel döngü: (eˣ + e⁻ˣ)/(eˣ − e⁻ˣ) → +∞’da eˣ’e, −∞’da e⁻ˣ’e böl.',
            'x → 0 salınımı: [x² sin(1/x)]/sin x = (x/sin x)·x sin(1/x) → 0 (L’Hôpital başarısız!).'
          ],
          '(a) lim[x→+∞] (3x − cos x)/(x + sin x) ve (b) lim[x→−∞] √(4x² + 5)/(x − 1) limitlerinde L’Hôpital’in neden sonuç vermediğini göster ve her iki limiti kesin yöntemle hesapla.',
          [
            p('(a) L’Hôpital denenirse (3 + sin x)/(1 + cos x) elde edilir; bu ifade hem salınır hem de 1 + cos x = 0 olan x = (2k + 1)π noktalarında g′(x) ≠ 0 koşulunu sonsuz kez ihlal eder.', R`\frac{(3x-\cos x)'}{(x+\sin x)'}=\frac{3+\sin x}{1+\cos x}\quad (\text{salınır ve }g'=0\text{ ihlali!})`),
            p('Yöntem değiştir: x > 0 için pay ve paydayı baskın terim x’e böl ve Sıkıştırma Teoremiyle |cos x / x| ≤ 1/x → 0, |sin x / x| ≤ 1/x → 0 kullan.', R`\lim_{x\to+\infty}\frac{3-\dfrac{\cos x}{x}}{1+\dfrac{\sin x}{x}}=\frac{3-0}{1+0}=3`),
            p('(b) x → −∞ için √(4x² + 5)/(x − 1) kesrinde L’Hôpital 4x/√(4x² + 5) verir, bir sonraki adım tekrar başa döner. Yöntem değiştir: x < 0 olduğundan √(x²) = |x| = −x al.', R`\sqrt{4x^2+5}=|x|\sqrt{4+\frac{5}{x^2}}=-x\sqrt{4+\frac{5}{x^2}}\qquad (x<0)`),
            p('x < 0 çarpanını pay ve paydada sadeleştirip x → −∞ limitini al.', R`\lim_{x\to-\infty}\frac{-x\sqrt{4+5/x^2}}{x(1-1/x)}=\lim_{x\to-\infty}\frac{-\sqrt{4+5/x^2}}{1-1/x}=\frac{-2}{1}=-2`)
          ],
          'lim f′/g′ salındığı veya döngüye girdiği için “bu limit mevcut değildir” yazmak ya da x → −∞ iken √(4x²) yerine −2x değil +2x almak.'
        )
      }
    },

    'curve-analysis': {
      'Birinci türev testi ve işaret tablosu': {
        body: 'Birinci Türev Testi, c noktasında SÜREKLİ olan ve c’nin delikli bir komşuluğunda türevlenebilen bir f fonksiyonunun kritik c noktasındaki yerel ekstremumunu f′’nin işaret değişimine göre kesinleştirir: soldan sağa (+ → −) geçiş yerel maksimum, (− → +) geçiş yerel minimum verir; (+ → +) veya (− → −) durumunda ise yerel ekstremum yoktur. İşaret tablosunu kurarken yalnız f′(x) = 0 (durağan) kökleri değil, f′’nin tanımsız olduğu tüm tekil kritik noktalar (c ∈ D_f) VE fonksiyonun tanımsız olduğu kopukluk/asimptot noktaları (c ∉ D_f, çift çizgiyle) tabloya yerleştirilir. Bu testin en büyük gücü, ikinci türev testinin hiç çalışmadığı sürekli ama türevsiz köşe (|x|) ve sivri uç (x^(2/3)) noktalarında kusursuz çalışmasıdır; fakat süreksiz noktalarda kesinlikle ekstremum vermez!',
        formulaLatex: [
          R`f\text{ sürekli }c\text{'de}:\quad f':(+\to -)\Rightarrow\text{yerel maks},\quad f':(-\to +)\Rightarrow\text{yerel min},\quad (+\to +)/ (-\to -)\Rightarrow\text{ekstremum yok}`,
          R`\text{İşaret tablosu bölme noktaları}=\{x\in D_f: f'(x)=0\text{ veya }f'(x)\text{ yok}\}\ \cup\ \{x\notin D_f\text{ kopukluklar}\}`,
          R`f(x)=x^{2/3}:\ f'(x)=\frac{2}{3x^{1/3}}\text{ için }0\in D_f,\ f':(-\to +)\ \Longrightarrow\ (0,0)\text{ sivri uç yerel min}`
        ],
        tip: 'Birinci Türev Testi köşe (|x|) ve sivri uç (x^(2/3)) gibi sürekli türevsiz kritik noktalarda eksiksiz çalışır; fakat süreksiz veya tanım dışı bir noktada f′ işaret değiştirse bile asla ekstremum yoktur!',
        guide: guide(
          'Kritik sayıları ve tanım dışı noktaları aynı işaret tablosunda doğru ayırarak artış/azalış aralıklarını ve tüm yerel ekstremumları (sivri uçlar dâhil) eksiksiz belirlemek.',
          [
            gs(
              'Önce tanım kümesini ve türevi tek kesir olarak yaz',
              'D_f kümesini belirle ve f′(x)’i ortak paydada çarpanlarına ayır. Payı sıfırlayan kökler durağan aday, paydayı sıfırlayıp D_f içinde kalanlar tekil kritik nokta, D_f dışında kalanlar ise tablo ayırıcı kopukluktur.',
              R`f'(x)=\frac{N(x)}{D(x)}:\quad \text{tablo çizgileri }\{N=0\}\cup\{D=0\}\cup(\mathbb{R}\setminus D_f)`
            ),
            gs(
              'Katlılık ve test noktasıyla her aralıktaki f′ işaretini doldur',
              'Çift katlı çarpanlar (x − r)² işaret değiştirmez; tek katlı çarpanlar ve tek dereceli kökler (x^(1/3)) işaret değiştirir. Her aralıkta bir test sayısıyla işareti doğrula.',
              R`f'(x)=4x^2(x-3):\quad x=0\ (\text{çift},\ -\to -),\quad x=3\ (\text{tek},\ -\to +)`
            ),
            gs(
              'Süreklilik süzgeciyle yerel ekstremumları sınıflandır',
              'İşaret değişen her c için önce “f, c noktasında sürekli mi?” sorusunu sor. Sürekliyse (köşe veya sivri uç olsa bile!) yerel maks/min ilan et; tanımsız veya sıçramalıysa ekstremum atama.',
              R`f(x)=\frac{1}{x^2}:\ f'(x)=-\frac{2}{x^3}\ (+\to -)\ \text{fakat }0\notin D_f\ \Longrightarrow\ \text{ekstremum YOK!}`
            ),
            gs(
              'Artan/azalan aralıkları kopukluk üzerinden birleştirmeden yaz',
              'x = 1 düşey asimptotunun iki yanında f′ < 0 ise azalış aralıklarını (0, 1) ve (1, 2) olarak ayrı ayrı yaz; (0, 2) biçiminde birleştirmek matematiksel olarak yanlıştır.',
              R`\text{Doğru: }[0,1)\text{ ve }(1,2]\text{ ayrı ayrı azalan};\qquad \text{Yanlış: }[0,2]\text{ azalan}`
            )
          ],
          {
            question: 'f(x) = x²/(x − 1) fonksiyonunun artış/azalış aralıklarını ve yerel ekstremumlarını (x = 1 kopukluğunu ayırarak) Birinci Türev Testiyle bul.',
            answer: 'D_f = ℝ ∖ {1}. f′(x) = x(x − 2)/(x − 1)²; tablo noktaları 0, 1 (tanım dışı ||) ve 2’dir. İşaretler (−∞, 0)’da +, (0, 1)’de −, (1, 2)’de −, (2, ∞)’da + olur. Artan: (−∞, 0] ve [2, ∞); azalan: [0, 1) ve (1, 2] ayrı ayrı. Yerel maks (0, 0), yerel min (2, 4); x = 1 ekstremum değildir.',
            latex: R`f'(x)=\frac{x(x-2)}{(x-1)^2}\ \Longrightarrow\ \text{yerel maks }(0,0),\quad \text{yerel min }(2,4),\quad x=1\notin D_f`
          }
        ),
        deepDive: deep(
          [
            'Birinci Türev Testinin mantığı ODT’nin doğrudan sonucudur: f, c’de sürekli ve c’nin solunda f′ > 0 ise soldan c’ye doğru fonksiyon kesin artarak f(c)’ye ulaşır (x < c için f(x) < f(c)); c’nin sağında f′ < 0 ise c’den sağa doğru kesin azalır (x > c için f(x) < f(c)). Bu akıl yürütme c noktasında f′(c)’nin var olmasını HİÇ gerektirmez; yalnızca c’de süreklilik ve c’nin iki yanında türev işareti yeterlidir!',
            'İşte bu yüzden Birinci Türev Testi, İkinci Türev Testinden çok daha genel bir araçtır: f(x) = |x| (köşe) ve f(x) = x^(2/3) (sivri uç) fonksiyonlarında x = 0’da ne f′(0) ne de f″(0) vardır; yine de f, x = 0’da sürekli olup f′ işareti (− → +) değiştiğinden (0, 0) noktasının yerel (ve mutlak) minimum olduğu tek bakışta kanıtlanır.',
            'Süreklilik şartı ise asla gevşetilemez! Örneğin f(x) = 1/x² için f′(x) = −2/x³ ifadesi x = 0’da (+ → −) geçişi yapar, ama 0 tanım dışı olup düşey asimptottur. Daha incelikli olarak f(x) = x² (x ≠ 0) ve f(0) = 5 parçalı fonksiyonunda 0 ∈ D_f ve f′ = 2x (− → +) geçişi yapsa bile f(0) = 5 > x² olduğundan 0 yerel minimum değil yerel maksimumdur! Kısacası işaret tablosundan ekstremum okurken süreklilik kontrolü şarttır.'
          ],
          'Her türlü polinom, rasyonel, köklü, mutlak değerli ve transandant fonksiyonun artış/azalış ve yerel ekstremum analizinde.',
          [
            'FDT şartı: c noktasında f SÜREKLİ + iki yanda f′ işareti belirli.',
            'Sürekli türevsiz noktalar (köşe |x|, sivri uç x^(2/3)): FDT eksiksiz çalışır!',
            'Çift katlı kökler (ör. f(x) = x³, f′ = 3x²): işaret değişmez (+ → +), ekstremum yok.',
            'Tanım dışı noktalar (x ∉ D_f): tabloya çift çizgi (||) ile yazılır, aralıkları böler ama ekstremum olmaz.',
            'Yerel ekstremumun y-koordinatı daima özgün f(c) üzerinden hesaplanır.'
          ],
          'f(x) = x^(2/3)(x − 5) = x^(5/3) − 5x^(2/3) fonksiyonunun tüm kritik noktalarını (sivri uç dâhil), artış/azalış aralıklarını ve yerel ekstremumlarını Birinci Türev Testiyle bul.',
          [
            p('Tanım kümesi D_f = ℝ olup f her reel sayıda süreklidir. Birinci türevi alıp tek kesir olarak çarpanlarına ayır.', R`f'(x)=\frac53 x^{2/3}-\frac{10}{3}x^{-1/3}=\frac{5(x-2)}{3x^{1/3}}`),
            p('Tüm kritik sayıları belirle: pay = 0 ⇒ x = 2 (durağan); payda = 0 ⇒ x = 0 ∈ D_f (tekil, sivri uç!).', R`\text{Kritik sayılar:}\quad x=0\ (f'\text{ yok, }0\in D_f)\quad \text{ve}\quad x=2\ (f'(2)=0)`),
            p('Üç aralıkta f′(x) = 5(x − 2)/(3x^(1/3)) işaret tablosunu kur (x^(1/3) ifadesi x ile aynı işarettedir).', R`(-\infty,0):\ \frac{(-)}{(-)}=(+),\qquad (0,2):\ \frac{(-)}{(+)}=(-),\qquad (2,\infty):\ \frac{(+)}{(+)}=(+)`),
            p('f her iki noktada sürekli olduğundan FDT uygulanır: x = 0’da (+ → −) ile sivri uç yerel maksimum (0, 0), x = 2’de (− → +) ile yerel minimum (2, −3∛4) bulunur.', R`\text{Yerel maks: }(0,0)\ (\text{sivri uç}),\qquad \text{Yerel min: }\bigl(2,\,-3\sqrt[3]{4}\bigr)`)
          ],
          'f′(0) tanımsız diye x = 0 sivri ucunu tabloya koymamak ya da f′ işareti değişen düşey asimptotu yerel ekstremum ilan etmek.'
        )
      },

      'Konkavlık ve gerçek büküm noktası': {
        body: 'Bir f fonksiyonunun grafiği bir I aralığında tüm teğet doğrularının ÜSTÜNDE kalıyorsa (eşdeğer olarak her kiriş grafiğin üstündeyse ve f′ kesin artıyorsa) yukarı konkav (konveks, ∪); tüm teğet doğrularının ALTINDA kalıyorsa (kirişler altta, f′ kesin azalıyorsa) aşağı konkav (∩) denir. İkinci türev ölçütüne göre I’da f″(x) > 0 ise f yukarı konkav, f″(x) < 0 ise aşağı konkavdır. Eğri üzerindeki bir (c, f(c)) noktasının gerçek büküm (enfleksiyon) noktası olabilmesi için iki şart BİRLİKTE gereklidir: (1) f fonksiyonu c noktasında SÜREKLİ olmalı ve (2) konkavlık c’den geçerken kesinlikle yön değiştirmelidir. Büküm adayları yalnızca f″(c) = 0 kökleri değildir; f(x) = x^(1/3) eğrisinin (0, 0) noktasındaki düşey teğet örneğinde olduğu gibi, f″(c)’nin tanımsız olduğu sürekli noktalar da gerçek büküm noktası olabilir!',
        formulaLatex: [
          R`f''(x)>0\text{ on }I\ \Longrightarrow\ f\text{ yukarı konkav }(\cup);\qquad f''(x)<0\text{ on }I\ \Longrightarrow\ f\text{ aşağı konkav }(\cap)`,
          R`\text{Büküm }(c,f(c))\ \Longleftrightarrow\ f\text{ sürekli }c\text{'de}\ \text{VE}\ f''\text{ işareti }c\text{'de değişir}\ \bigl(f''(c)=0\text{ veya }f''(c)\text{ yok}\bigr)`,
          R`f(x)=x^{1/3}:\ f''(x)=-\frac{2}{9x^{5/3}}\ (+\to -)\text{ ve }f\in C(\mathbb{R})\ \Longrightarrow\ (0,0)\text{ düşey teğetli büküm!}`
        ],
        tip: 'Büküm noktası için “f″(c) = 0” ne yeterlidir (x⁴’te büküm yok!) ne de zorunludur (x^(1/3)’te f″(0) yok ama (0, 0) bükümdür!); gerçek kriter: süreklilik + konkavlık değişimi!',
        guide: guide(
          'Teğet/kiriş geometrisi ve ikinci türev işaret tablosuyla konkavlık aralıklarını ve hem f″ = 0 hem f″ tanımsız gerçek büküm noktalarını hatasız bulmak.',
          [
            gs(
              'f″(x)’i sadeleştirip tek kesir çarpanlarına ayır',
              'Birinci türevi sadeleştirmeden ikinci türeve geçme; sadeleştirilmiş f′ üzerinden f″(x) = P(x)/Q(x) kesrini kur. Pay kökleri (f″ = 0), payda köklerinden D_f içinde kalanlar (f″ tanımsız) ve kopukluklar (x ∉ D_f) tabloyu böler.',
              R`f''(x)=\frac{P(x)}{Q(x)}:\quad \text{adaylar }\{c\in D_f:\ P(c)=0\text{ veya }Q(c)=0\}`
            ),
            gs(
              'f″ işaret tablosundan yukarı (∪) ve aşağı (∩) konkav aralıkları oku',
              'f″ > 0 olan her aralıkta eğri teğetlerinin üstünde kıvrılır (f′ artar); f″ < 0 olan her aralıkta teğetlerinin altında kıvrılır (f′ azalır).',
              R`f''>0\ \Leftrightarrow\ f'\text{ artan}\ (\cup),\qquad f''<0\ \Leftrightarrow\ f'\text{ azalan}\ (\cap)`
            ),
            gs(
              'Süreklilik ve işaret değişimi çift kontrolüyle gerçek bükümleri ayır',
              'f″ işaret değiştirmeyen çift katlı kökleri (ör. f(x) = x⁴ için f″ = 12x²) ele. İşaret değişse bile c ∉ D_f olan düşey asimptotları (ör. 1/x için x = 0) kesinlikle ele.',
              R`g(x)=x^4:\ g''(0)=0\ (+\to +,\ \text{büküm YOK});\qquad h(x)=\frac1x:\ h''=\frac{2}{x^3}\ (-\to +,\ 0\notin D_h,\ \text{büküm YOK})`
            ),
            gs(
              'Düşey teğetli (f″ tanımsız) sürekli bükümleri koru ve y = f(c) hesapla',
              'x = c noktasında f sürekli, f″ tanımsız ve f″ işareti (+ ↔ −) değişiyorsa (c, f(c)) gerçek bir büküm noktasıdır. Tüm büküm koordinatlarını özgün f(x)’te hesapla.',
              R`\text{Büküm noktası koordinatı}=\bigl(c,\,f(c)\bigr)\qquad \bigl(\text{asla }f''(c)\text{ değil!}\bigr)`
            )
          ],
          {
            question: 'x = 0 noktasının (a) f(x) = x^(1/3), (b) g(x) = x⁴ ve (c) h(x) = 1/x fonksiyonları için gerçek büküm noktası olup olmadığını gerekçesiyle belirle.',
            answer: '(a) EVET: f tüm ℝ’de sürekli, f″(x) = −2/(9x^(5/3)) işareti (+ → −) değişir (düşey teğetli büküm). (b) HAYIR: g″(x) = 12x² ≥ 0 olduğundan 0’da işaret değişmez. (c) HAYIR: h″(x) = 2/x³ işaret değiştirse de 0 ∉ D_h olduğundan eğri üzerinde nokta yoktur.',
            latex: R`f''(x)=-\frac{2}{9x^{5/3}}\ (+\to -,\ \text{evet}),\quad g''(x)=12x^2\ge 0\ (\text{hayır}),\quad h''(x)=\frac{2}{x^3}\ (0\notin D_h,\ \text{hayır})`
          }
        ),
        deepDive: deep(
          [
            'Geometrik olarak konkavlık, teğet doğrusunun eğriye göre konumunu anlatır: x₀ yakınında f″(x) > 0 ise f′ artar; bu da eğrinin x₀’daki teğet doğrusu L(x) = f(x₀) + f′(x₀)(x − x₀)’in üzerinde bükülerek yükseldiğini gösterir (yeterince küçük adımda f(x) − L(x) > 0). Bir büküm noktasında ise teğet doğrusu eğriyi tam (c, f(c)) noktasında DELEREK bir tarafta altta, diğer tarafta üstte kalır!',
            'Büküm noktası kavramındaki iki yaygın yanılgıyı tam karşıt örneklerle kırabiliriz: (1) “f″(c) = 0 ⇒ büküm” yanlıştır, çünkü f(x) = x⁴ için f″(0) = 0 olsa da tüm ℝ’de f″ ≥ 0 olup konkavlık hiç değişmez; (2) “büküm ⇒ f″(c) = 0” da yanlıştır, çünkü f(x) = x^(1/3) fonksiyonu x = 0’da sürekli olup solunda yukarı konkav (f″ > 0), sağında aşağı konkavdır (f″ < 0), ama f′(0) ve f″(0) sonsuza giderek tanımsız olur (düşey teğetli büküm!).',
            'Benzer şekilde, parçalı veya rasyonel fonksiyonlarda kopukluk noktalarının iki yanında konkavlık zıt olabilir (örneğin f(x) = 1/x için (−∞, 0) aşağı konkav, (0, ∞) yukarı konkavdır). Ancak x = 0 fonksiyonun tanım kümesinde bulunmadığından grafikte “(0, f(0))” diye bir nokta mevcut değildir; bu nedenle düşey asimptotlar asla büküm noktası olarak yazılmaz.'
          ],
          'Konkavlık aralıkları, büküm (enfleksiyon) noktaları ve özellikle rasyonel üslü/köklü eğrilerin tam analizinde.',
          [
            'Geometrik tanım: ∪ (yukarı konkav) ⇒ eğri teğetlerin üstünde, kirişlerin altında; ∩ ⇒ tersi.',
            'İkinci türev testi: f″ > 0 ⇒ ∪ (f′ artan); f″ < 0 ⇒ ∩ (f′ azalan).',
            'Büküm için 2 zorunlu şart: c’de SÜREKLİLİK + c’de konkavlık (f″ işareti) DEĞİŞİMİ.',
            'İki aday kaynağı: f″(c) = 0 (pürüzsüz büküm) VE f″(c) yok, c ∈ D_f (ör. düşey teğetli x^(1/3)).',
            'Klasik eleme örnekleri: x⁴ (işaret değişmez) ve 1/x (0 tanım dışı).'
          ],
          'f(x) = x^(1/3)(x − 4) = x^(4/3) − 4x^(1/3) fonksiyonunun konkavlık aralıklarını ve (hem f″ = 0 hem f″ tanımsız) tüm gerçek büküm noktalarını bul.',
          [
            p('f tüm ℝ’de tanımlı ve süreklidir. Birinci ve ikinci türevleri hesaplayıp f″(x)’i tek kesir hâlinde yaz.', R`f'(x)=\frac43 x^{1/3}-\frac43 x^{-2/3},\qquad f''(x)=\frac49 x^{-2/3}+\frac89 x^{-5/3}=\frac{4(x+2)}{9x^{5/3}}`),
            p('İki büküm adayını belirle: pay = 0 ⇒ x = −2 (f″(−2) = 0) ve payda = 0 ⇒ x = 0 ∈ D_f (f″(0) tanımsız, düşey teğet!).', R`\text{Büküm adayları:}\quad x=-2\ (f''=0)\quad\text{ve}\quad x=0\ (f''\text{ yok, }0\in D_f)`),
            p('Üç aralıkta f″(x) = 4(x + 2)/(9x^(5/3)) işaretini incele (x^(5/3) tek kuvvetli olduğundan x ile aynı işarettedir).', R`(-\infty,-2):\ \frac{(-)}{(-)}=(+)\ (\cup),\qquad (-2,0):\ \frac{(+)}{(-)}=(-)\ (\cap),\qquad (0,\infty):\ \frac{(+)}{(+)}=(+)\ (\cup)`),
            p('Her iki noktada f sürekli ve konkavlık yön değiştirdiğinden iki gerçek büküm noktası vardır; y koordinatlarını özgün f(x)’te hesapla.', R`f(-2)=(-2)^{1/3}(-6)=6\sqrt[3]{2},\quad f(0)=0\ \Longrightarrow\ \text{Bükümler: }\bigl(-2,\,6\sqrt[3]{2}\bigr)\ \text{ve}\ (0,0)`)
          ],
          'f″(x) = 4(x + 2)/(9x^(5/3)) ifadesinde yalnız x = −2’yi büküm alıp x = 0’daki düşey teğetli bükümü kaçırmak veya f″(0) = 0 çıkan x⁴’ü büküm ilan etmek.'
        )
      },

      'Yerel ekstremum için ikinci türev testi': {
        body: 'İkinci Türev Testi, bir iç durağan noktada (f′(c) = 0) ikinci türev f″(c) mevcut ve sıfırdan farklıysa yerel ekstremumu işaret tablosu kurmadan tek adımda sınıflandırır: f″(c) > 0 ise eğri yukarı kıvrıldığı için (c, f(c)) yerel minimumdur; f″(c) < 0 ise aşağı kıvrıldığı için yerel maksimumdur. Bu sonucun kesin gerekçesi f″(c) = lim[x→c] f′(x)/(x − c) tanımıdır: f″(c) > 0 olması f′’nin c noktasında sıfırı (−)’den (+)’ya pozitif eğimle kestiğini garantiler. Ancak f″(c) = 0 (veya f″(c) yok) durumunda test tamamen KARARSIZDIR — bunu x⁴ (min), −x⁴ (maks) ve x³ (hiçbiri) üçlü karşıt örneği kesin kanıtlar; bu durumda Birinci Türev Testine ya da Yüksek Mertebeli Türev Testine başvurulur.',
        formulaLatex: [
          R`f'(c)=0:\quad \begin{cases}f''(c)>0\ \Longrightarrow\ \text{yerel minimum},\\ f''(c)<0\ \Longrightarrow\ \text{yerel maksimum},\\ f''(c)=0\ \Longrightarrow\ \text{TEST KARARSIZ (1. türev testine dön!)}\end{cases}`,
          R`f''(c)=\lim_{x\to c}\frac{f'(x)-0}{x-c}>0\ \Longrightarrow\ f'(x)<0\ (x<c)\ \text{ve}\ f'(x)>0\ (x>c)`,
          R`\text{Kararsızlık üçlüsü }(c=0,\ f'=f''=0):\quad x^4\ (\text{min}),\quad -x^4\ (\text{maks}),\quad x^3\ (\text{ekstremum yok})`
        ],
        tip: 'İkinci Türev Testi yalnız f′(c) = 0 sağlayan durağan iç noktalarda çalışır; f″(c) = 0 çıkması “ekstremum yok” değil, “test kararsız, 1. türev işaret tablosuna dön” demektir!',
        guide: guide(
          'İkinci Türev Testini hipotezlerine uygun biçimde hızlı sınıflandırma için kullanmak ve f″(c) = 0 kararsızlığını üçlü karşıt örnek ile 1. türev / yüksek mertebeli testle çözmek.',
          [
            gs(
              'Önce f′(c) = 0 durağanlık şartını doğrula',
              'f′(c) ≠ 0 olan bir noktada f″(c) > 0 çıkması hiçbir ekstremum vermez (ör. f(x) = eˣ her yerde f″ > 0 ama minimumu yoktur). Ayrıca f′(c) tanımsızsa (|x|, x^(2/3)) bu test kullanılamaz.',
              R`f'(c)=0\text{ ZORUNLU!}\qquad (e^x\text{ için }f''>0\text{ ama }f'=e^x\ne 0\Rightarrow\text{ekstremum yok})`
            ),
            gs(
              'f″(c) işaretini hızlıca değerlendir',
              'f′(c) = 0 sağlayan her durağan c için f″(c) sayısını hesapla. Pozitifse yerel minimum (çukur ∪), negatifse yerel maksimum (tepe ∩) sonucunu hemen yaz.',
              R`f'(c)=0\ \text{ve}\ f''(c)>0\Rightarrow\text{min};\qquad f'(c)=0\ \text{ve}\ f''(c)<0\Rightarrow\text{maks}`
            ),
            gs(
              'f″(c) = 0 çıktığında kararsızlığı 1. türev testiyle çöz',
              'f″(c) = 0 ise üç olasılık da (min, maks, hiçbiri) açıktır. Hemen c’nin solunda ve sağında f′(x) işaret değişimini kontrol ederek kesin kararı ver.',
              R`f''(c)=0\ \Longrightarrow\ \text{1. Türev Testi: }f'\text{ işaret değişimi }(+\to -,\ -\to +,\ \text{veya sabit})`
            ),
            gs(
              'Pürüzsüz polinomlarda Yüksek Mertebeli Türev Testiyle sağla',
              'c’de sıfır olmayan ilk türev f^(n)(c) ≠ 0 olsun: n ÇİFT ise f^(n)(c) > 0 yerel min, f^(n)(c) < 0 yerel maks verir; n TEK ise yerel ekstremum yoktur.',
              R`f'(c)=\dots=f^{(n-1)}(c)=0,\ f^{(n)}(c)\ne 0:\quad n\text{ çift}\Rightarrow\text{ekstremum},\quad n\text{ tek}\Rightarrow\text{yok}`
            )
          ],
          {
            question: 'f(x) = x − 2 sin x fonksiyonunun (0, 2π) aralığındaki kritik noktalarını İkinci Türev Testiyle sınıflandır.',
            answer: 'f′(x) = 1 − 2 cos x = 0 ⇒ cos x = 1/2 ⇒ x = π/3 ve x = 5π/3. f″(x) = 2 sin x olduğundan f″(π/3) = √3 > 0 ⇒ yerel minimum (π/3, π/3 − √3); f″(5π/3) = −√3 < 0 ⇒ yerel maksimum (5π/3, 5π/3 + √3).',
            latex: R`f''\!\left(\frac{\pi}{3}\right)=\sqrt{3}>0\ (\text{yerel min}),\qquad f''\!\left(\frac{5\pi}{3}\right)=-\sqrt{3}<0\ (\text{yerel maks})`
          }
        ),
        deepDive: deep(
          [
            'İkinci Türev Testi, birinci türevin sıfırdan hangi eğimle geçtiğini okur: f′(c) = 0 iken f″(c) = lim[x→c] [f′(x) − f′(c)]/(x − c) = lim[x→c] f′(x)/(x − c) olur. Eğer f″(c) > 0 ise yeterince küçük her x ≠ c için f′(x)/(x − c) > 0 olmalıdır; dolayısıyla x < c iken (x − c < 0) f′(x) < 0 ve x > c iken (x − c > 0) f′(x) > 0 çıkar. Yani f′ zorunlu olarak (− → +) geçişi yapar ve Birinci Türev Testi yerel minimumu kanıtlar!',
            'f″(c) = 0 durumunun neden gerçek anlamda kararsız olduğunu tek bir üçlü aile tam olarak ispatlar: f₁(x) = x⁴, f₂(x) = −x⁴ ve f₃(x) = x³ fonksiyonlarının üçü de x = 0’da f′(0) = 0 ve f″(0) = 0 değerlerini verir. Buna karşın x = 0 noktası f₁ için mutlak minimum, f₂ için mutlak maksimum, f₃ içinse büküm noktasıdır (ekstremum değildir). Dolayısıyla yalnız f′(c) = f″(c) = 0 bilgisi üç davranışı ayırt edemez.',
            'Sınav stratejisi olarak İkinci Türev Testi polinom ve trigonometrik fonksiyonlarda çok hızlıdır; ancak bölüm veya karmaşık köklü fonksiyonlarda f″(x)’i almak çok zahmetliyse (veya zaten tüm eğriyi çizmek için f′ işaret tablosu kuruluyorsa) Birinci Türev Testi hem daha az işlem ister hem de f′(c) tanımsız noktalar ile f″(c) = 0 durumlarını tek seferde çözer.'
          ],
          'Durağan noktaları (f′(c) = 0) hızlıca yerel min/maks diye sınıflandırırken ve f″(c) = 0 kararsızlık sorularında.',
          [
            'Hipotez: c iç nokta, f′(c) = 0 VE f″(c) mevcut ve ≠ 0.',
            'f″(c) > 0 ⇒ yerel min (f′ ekseni − → + keser); f″(c) < 0 ⇒ yerel maks (+ → −).',
            'f″(c) = 0 ⇒ KARARSIZ (üçlü karşıt örnek: x⁴ min, −x⁴ maks, x³ hiçbiri!).',
            'Yüksek Mertebeli Test: ilk sıfır olmayan f^(n)(c)’de n çift ⇒ ekstremum, n tek ⇒ yok.',
            'f′(c) ≠ 0 veya f′(c) yok ise İkinci Türev Testi hiç uygulanamaz!'
          ],
          'f(x) = x⁴ − 4x³ + 10 fonksiyonunun tüm kritik noktalarını İkinci Türev Testiyle incele; kararsız çıkan noktayı hem Birinci Türev Testi hem Yüksek Mertebeli Türev Testiyle kesinleştir.',
          [
            p('Birinci ve ikinci türevleri hesaplayıp durağan kritik noktaları bul.', R`f'(x)=4x^3-12x^2=4x^2(x-3)=0\ \Longrightarrow\ x=0,\ x=3;\qquad f''(x)=12x^2-24x=12x(x-2)`),
            p('x = 3 için İkinci Türev Testini uygula: f″(3) = 36 > 0 olduğundan (3, f(3)) = (3, −17) yerel minimumdur.', R`f''(3)=12(3)(1)=36>0\ \Longrightarrow\ \text{Yerel min: }(3,-17)\quad \bigl(f(3)=81-108+10=-17\bigr)`),
            p('x = 0 için f″(0) = 0 çıkar; dolayısıyla İkinci Türev Testi KARARSIZDIR ve hemen Birinci Türev Testine geçilir.', R`f''(0)=0\ (\text{kararsız!});\qquad (-\infty,0):\ f'<0,\quad (0,3):\ f'<0\ \Longrightarrow\ \text{ekstremum YOK}`),
            p('Yüksek Mertebeli Türev Testiyle doğrula: f‴(x) = 24x − 24 ⇒ f‴(0) = −24 ≠ 0. İlk sıfır olmayan türev n = 3 (tek) mertebeli olduğundan (0, 10) yerel ekstremum değildir (büküm noktasıdır).', R`f'(0)=f''(0)=0,\quad f'''(0)=-24\ne 0\ (n=3\text{ tek})\ \Longrightarrow\ (0,10)\text{ ekstremum değil}`)
          ],
          'f″(0) = 0 çıktığında “ikinci türev sıfır olduğu için ekstremum yoktur” sonucuna atlamak (ör. f(x) = x⁴’te bu yargı yanlıştır!) veya f′(c) = 0 kontrolü yapmadan f″(c) > 0’a bakmak.'
        )
      },

      'Düşey, yatay ve eğik asimptotlar': {
        body: 'Eğri analizinde üç temel asimptot türü kesin limitlerle tanımlanır: (1) Düşey asimptot (DA) x = a için sol veya sağ limitlerden EN AZ BİRİNİN ±∞ olması gerekir — rasyonel payda sıfırlarının yanı sıra ln(x − a) (x → a⁺ tek taraflı) ve tan x (x = π/2 + kπ) buna örnektir; ortak çarpanın sadeleştiği sonlu limitli noktalar DA değil giderilebilir deliktir. (2) Yatay asimptot (YA) y = L için x → +∞ veya x → −∞ yönünde lim f(x) = L (sonlu) olmalıdır; arctan x (y = ±π/2), 1/(1 + e⁻ˣ) (y = 0 ve y = 1) ve √(x² + 1)/x (y = ±1) gibi fonksiyonların sağ ve sol yatay asimptotları farklıdır. (3) Eğik asimptot (EA) y = mx + b (m ≠ 0) için lim[f(x) − (mx + b)] = 0 sağlanır; genel formül m = lim f(x)/x ≠ 0 ve b = lim[f(x) − mx] olup pay derecesi paydadan 1 fazla rasyonellerde polinom bölmesiyle anında bulunur. AYNI sonsuz yönünde YA ile EA birbirini dışlar.',
        formulaLatex: [
          R`\text{DA }x=a:\ \lim_{x\to a^-}f(x)=\pm\infty\ \text{veya}\ \lim_{x\to a^+}f(x)=\pm\infty;\qquad \text{YA }y=L:\ \lim_{x\to+\infty}f(x)=L\ \text{veya}\ \lim_{x\to-\infty}f(x)=L`,
          R`\text{EA }y=mx+b\ (m\ne 0):\quad m=\lim_{x\to\pm\infty}\frac{f(x)}{x}\ne 0,\qquad b=\lim_{x\to\pm\infty}\bigl(f(x)-mx\bigr)\quad (\text{sonlu})`,
          R`\lim_{x\to+\infty}f(x)=L\ \Longrightarrow\ \lim_{x\to+\infty}\frac{f(x)}{x}=0\ \Longrightarrow\ \text{aynı sonsuz ucunda YA ile EA birlikte olamaz!}`
        ],
        tip: 'x → +∞ ve x → −∞ uçlarını DAİMA ayrı hesapla: arctan x, eˣ ve √(x² + 1) içeren eğrilerde sağ ve sol asimptotlar farklı olabilir; ayrıca aynı uçta hem YA hem EA bulunamaz!',
        guide: guide(
          'Üç asimptot türünü kesin limit tanımlarıyla bulmak, giderilebilir delik ile düşey asimptotu ayırmak ve +∞ / −∞ yönlerini ayrı ayrı değerlendirmek.',
          [
            gs(
              'Düşey asimptot adaylarını deliklerden ayır',
              'Rasyonel kesirde önce pay ve paydayı çarpanlarına ayır: (x − a) tamamen sadeleşip sonlu limit veriyorsa giderilebilir deliktir; pay ≠ 0 iken payda → 0 oluyorsa x = a düşey asimptottur. Ayrıca ln(u) için u → 0⁺ ve tan u için cos u = 0 noktalarını unutma.',
              R`\frac{x^2-4}{x^2-3x+2}=\frac{(x-2)(x+2)}{(x-2)(x-1)}=\frac{x+2}{x-1}\ (x\ne 2)\ \Longrightarrow\ x=2\text{ delik},\ x=1\text{ DA}`
            ),
            gs(
              'Yatay asimptot için +∞ ve −∞ limitlerini ayrı ayrı hesapla',
              'Polinom rasyonellerinde sağ ve sol YA aynıdır; ama √(x²) = |x|, eˣ veya arctan x içeren fonksiyonlarda iki uç tamamen farklı yatay doğrulara gidebilir.',
              R`\lim_{x\to+\infty}\frac{1}{1+e^{-x}}=1,\qquad \lim_{x\to-\infty}\frac{1}{1+e^{-x}}=0\ \Longrightarrow\ \text{iki YA: }y=1\text{ ve }y=0`
            ),
            gs(
              'Yatay asimptot olmayan uçta eğik asimptotu ara',
              'Bir sonsuz yönünde sonlu YA varsa o yönde EA yoktur. Rasyonelde deg P = deg Q + 1 ise polinom bölmesi P/Q = mx + b + R/Q doğrudan EA verir; rasyonel dışı ifadelerde m = lim f(x)/x ≠ 0 ve b = lim(f(x) − mx) kullan.',
              R`f(x)=\frac{x^2+2x-3}{x-2}=x+4+\frac{5}{x-2}\ \Longrightarrow\ \text{EA: }y=x+4\quad (\text{DA: }x=2)`
            ),
            gs(
              'Düşey asimptotun iki yanındaki ±∞ işaretlerini tablo için kaydet',
              'x = a düşey asimptotunun hemen solunda (a⁻) ve sağında (a⁺) fonksiyonun +∞’a mı −∞’a mı gittiğini belirlemek doğru eğri çizimi için zorunludur.',
              R`\lim_{x\to 2^-}\frac{x^2+2x-3}{x-2}=\frac{5}{0^-}=-\infty,\qquad \lim_{x\to 2^+}\frac{x^2+2x-3}{x-2}=\frac{5}{0^+}=+\infty`
            )
          ],
          {
            question: 'f(x) = (2eˣ − 3)/(eˣ + 1) fonksiyonunun tüm düşey, yatay ve eğik asimptotlarını bul.',
            answer: 'Payda eˣ + 1 > 1 > 0 her reel x için sıfırdan farklı olduğundan düşey asimptot yoktur. x → +∞ için eˣ’e bölünce (2 − 3e⁻ˣ)/(1 + e⁻ˣ) → 2 (sağ YA: y = 2); x → −∞ için eˣ → 0 olduğundan −3/1 = −3 (sol YA: y = −3). İki uçta da YA olduğundan eğik asimptot yoktur.',
            latex: R`\lim_{x\to+\infty}\frac{2-3e^{-x}}{1+e^{-x}}=2\ (\text{sağ YA}),\qquad \lim_{x\to-\infty}\frac{2e^x-3}{e^x+1}=-3\ (\text{sol YA})`
          }
        ),
        deepDive: deep(
          [
            'Asimptotlar grafiğin sınırsız büyüyen veya sonsuza giden uçlarındaki doğrusal iskeletidir. Düşey asimptot yerel bir patlamadır (sonlu x = a yakınında |f(x)| → ∞); yatay ve eğik asimptotlar ise global uç davranışıdır (|x| → ∞ iken eğri ile doğru arasındaki düşey mesafe |f(x) − (mx + b)| → 0). Bu ayrım, bir grafiğin neden yatay veya eğik asimptotunu sonlu x noktalarında kesebileceğini de açıklar.',
            'Aynı sonsuz yönünde (örneğin yalnız x → +∞’da) yatay asimptot ile eğik asimptotun birlikte bulunamayacağını iki satırda kanıtlayabiliriz: lim[x→+∞] f(x) = L (sonlu) ise lim[x→+∞] f(x)/x = L/∞ = 0 çıkar; oysa eğik asimptot m ≠ 0 ister. Buna karşılık farklı iki sonsuz yönünde biri yatay, biri eğik olabilir! Örneğin f(x) = x/(1 + e⁻ˣ) fonksiyonu x → −∞’da y = 0 yatay asimptotuna, x → +∞’da ise y = x eğik asimptotuna yaklaşır.',
            'Rasyonel fonksiyonların dışında düşey asimptot yalnız payda sıfırından gelmez: f(x) = ln(x − 3) fonksiyonunda payda yoktur ama x → 3⁺ iken f(x) → −∞ olduğundan x = 3 tek taraflı düşey asimptottur. Benzer biçimde tan x fonksiyonunun x = π/2 + kπ (k ∈ ℤ) doğrularında sonsuz tane düşey asimptotu vardır.'
          ],
          'Rasyonel, köklü, üstel/logaritmik ve ters trigonometrik eğrilerin tüm asimptotlarını sınıflandırırken.',
          [
            'DA (x = a): sağ veya sol limit ±∞; sadeleşen (x − a) çarpanı DA değil giderilebilir deliktir.',
            'Tek taraflı DA örnekleri: ln(x − a) (x → a⁺) ve x e^(1/x) (x → 0⁺).',
            'Çift YA örnekleri: arctan x (±π/2), 1/(1 + e⁻ˣ) (0 ve 1), √(x² + 1)/x (±1).',
            'EA: m = lim f(x)/x ≠ 0 ve b = lim[f(x) − mx] sonlu; rasyonelde deg P = deg Q + 1.',
            'Aynı ∞ ucunda YA ve EA birbirini dışlar; fakat −∞’da YA, +∞’da EA olabilir.'
          ],
          '(a) f(x) = (x² − 4)/(x² − 3x + 2) ve (b) g(x) = (x² + 2x − 3)/(x − 2) fonksiyonlarının tüm deliklerini ve düşey, yatay, eğik asimptotlarını eksiksiz belirle.',
          [
            p('(a) Pay ve paydayı çarpanlarına ayırıp ortak (x − 2) çarpanını sadeleştirerek x = 2’nin delik, x = 1’in DA olduğunu göster.', R`f(x)=\frac{(x-2)(x+2)}{(x-2)(x-1)}=\frac{x+2}{x-1}\ (x\ne 2)\ \Longrightarrow\ \text{delik }(2,4),\quad \text{DA: }x=1`),
            p('f için x → ±∞ limitini al: pay ve payda dereceleri eşit olduğundan y = 1 yatay asimptottur (EA yok).', R`\lim_{x\to\pm\infty}\frac{x+2}{x-1}=1\ \Longrightarrow\ \text{YA: }y=1\quad (\text{EA yok})`),
            p('(b) g(x) için x = 2’de pay 4 + 4 − 3 = 5 ≠ 0 olduğundan x = 2 düşey asimptottur (soldan −∞, sağdan +∞).', R`\lim_{x\to 2^-}\frac{x^2+2x-3}{x-2}=-\infty,\qquad \lim_{x\to 2^+}\frac{x^2+2x-3}{x-2}=+\infty\ \Longrightarrow\ \text{DA: }x=2`),
            p('deg P = 2 = deg Q + 1 olduğundan polinom bölmesi yap: kalan 5/(x − 2) → 0 olduğu için y = x + 4 eğik asimptottur (YA yok).', R`g(x)=x+4+\frac{5}{x-2}\ \Longrightarrow\ \lim_{x\to\pm\infty}\bigl[g(x)-(x+4)\bigr]=0\ \Longrightarrow\ \text{EA: }y=x+4`)
          ],
          'Paydayı sıfır yapan her x = a’yı sadeleştirmeden düşey asimptot yazmak veya √(x² + 1)/x ve (2eˣ − 3)/(eˣ + 1) gibi fonksiyonlarda yalnız x → +∞ ucunu kontrol edip sol yatay asimptotu atlamak.'
        )
      },

      'Eğri çiziminin bütünlüklü sırası': {
        body: 'YTÜ MAT1001 final sınavlarının zirve problemi olan tam eğri çizimi, birbirini doğrulayan 8 adımlık bütünlüklü bir protokolle yürütülür: (1) Tanım kümesi D_f ve süreksizlikler, (2) Eksen kesişimleri (y-kesimi f(0) ve x-kesimleri f(x) = 0), (3) Çift/tek simetri ve periyot, (4) Düşey/yatay/eğik asimptotlar ile uç davranış limitleri, (5) f′ işaret tablosu, artış/azalış aralıkları, yerel ekstremumlar ve düşey teğet/sivri uçlar, (6) f″ işaret tablosu, konkavlık aralıkları ve gerçek büküm noktaları, (7) Tüm kritik ve büküm noktalarının kesin y = f(x) koordinatları, (8) f′ ve f″ işaretlerini birleşik tabloda 4 temel yay profiliyle (↗∪, ↗∩, ↘∪, ↘∩) sentezleyerek tutarlı grafik çizimi. Bu protokol polinom, rasyonel, köklü, üstel–logaritmik ve trigonometrik ailelerin tamamında aynı tutarlılıkla çalışır.',
        formulaLatex: [
          R`1.\,D_f\ \to\ 2.\,\text{Kesişimler}\ \to\ 3.\,\text{Simetri}\ \to\ 4.\,\text{Asimptotlar}\ \to\ 5.\,f'\ \to\ 6.\,f''\ \to\ 7.\,y=f(x)\ \to\ 8.\,\text{Sentez}`,
          R`(f',f'')\text{ 4 temel yay:}\quad (+,+)\Rightarrow\nearrow\!\cup,\quad (+,-)\Rightarrow\nearrow\!\cap,\quad (-,+)\Rightarrow\searrow\!\cup,\quad (-,-)\Rightarrow\searrow\!\cap`,
          R`\text{Simetri: }f(-x)=f(x)\ (\text{çift, }y\text{-ekseni}),\qquad f(-x)=-f(x)\ (\text{tek, orijin}),\qquad f(x+T)=f(x)\ (\text{periyodik})`
        ],
        tip: 'Çizime geçmeden önce f′ ve f″ tablolarını tek bir birleşik tabloda alt alta yaz: her aralıktaki 4 yay profili (↗∪, ↗∩, ↘∪, ↘∩) asimptot ve noktalarla çelişiyorsa mutlaka bir türev veya işaret hatası vardır!',
        guide: guide(
          '8 adımlık eğri çizimi protokolünü birleşik (f′, f″) işaret tablosuyla sentezleyip polinom, rasyonel, köklü ve üstel–log eğrilerini tutarlı biçimde çizmek.',
          [
            gs(
              '1–3. Adımlar: D_f, kesişimler ve simetri ile çerçeveyi daralt',
              'Tanım kümesini yaz, (0, f(0)) ve çözülebiliyorsa f(x) = 0 köklerini bul. Fonksiyon çift veya tekse yalnız x ≥ 0 bölgesini tam analiz edip simetriyle sol yarıyı doğrulamak işlem hatasını yarıya indirir.',
              R`f(x)=\frac{x}{x^2-1}:\quad D_f=\mathbb{R}\setminus\{-1,1\},\quad f(0)=0,\quad f(-x)=-f(x)\ (\text{tek})`
            ),
            gs(
              '4. Adım: Asimptot çerçevesini ve ±∞ yaklaşım yönlerini çiz',
              'Düşey asimptotları kesikli düşey doğrularla, yatay/eğik asimptotları kesikli yatay/eğik doğrularla koordinat düzlemine yerleştir; her düşey asimptotun iki yanındaki ±∞ işaretini oklarla belirt.',
              R`\lim_{x\to \pm 1^-}f(x)=-\infty,\qquad \lim_{x\to \pm 1^+}f(x)=+\infty,\qquad \lim_{x\to\pm\infty}f(x)=0`
            ),
            gs(
              '5–6. Adımlar: f′ ve f″ tablolarını alt alta birleşik tabloya dök',
              'D_f kopukluklarını, f′ kritik noktalarını ve f″ büküm adaylarını tek bir sayı doğrusunda küçükten büyüğe sırala. Alt alta f′ işareti, f″ işareti ve f’nin yay biçimi satırlarını doldur.',
              R`\text{Birleşik satırlar:}\quad x\ \longrightarrow\ \operatorname{sgn}(f')\ \longrightarrow\ \operatorname{sgn}(f'')\ \longrightarrow\ \text{yay }(\nearrow\cup,\ \nearrow\cap,\ \searrow\cup,\ \searrow\cap)`
            ),
            gs(
              '7–8. Adımlar: Kesin y = f(x) noktalarını işaretleyip tutarlılık denetimi yap',
              'Tüm kritik ve büküm noktalarının y koordinatlarını özgün f(x)’ten hesapla (asla f′ veya f″ içinde değil!). Çizdiğin her dalın asimptotlara, eğimlere (köşe/düşey teğet dâhil) ve konkavlığa aynı anda uyduğunu doğrula.',
              R`\text{Tutarlılık testi: artan + aşağı konkav }(\nearrow\cap)\text{ eğri, üstteki YA’ya pürüzsüz yaklaşır}`
            )
          ],
          {
            question: 'f(x) = x² e⁻ˣ fonksiyonu için 8 adımlık protokolün dört çekirdek çıktısını (tanım/kesim, asimptot/uç davranış, yerel ekstremumlar ve büküm noktalarının x değerleri) özetle.',
            answer: 'D_f = ℝ, tek kesişim (0, 0) ve f(x) ≥ 0. x → +∞ için x²/eˣ → 0 (sağ YA: y = 0), x → −∞ için +∞. f′(x) = x(2 − x)e⁻ˣ ⇒ yerel/mutlak min (0, 0) ve yerel maks (2, 4/e²). f″(x) = (x² − 4x + 2)e⁻ˣ = 0 ⇒ x = 2 ± √2 noktalarında işaret değiştiğinden iki büküm noktası vardır.',
            latex: R`f'(x)=x(2-x)e^{-x},\qquad f''(x)=(x^2-4x+2)e^{-x}=0\ \Longleftrightarrow\ x=2\pm\sqrt{2}`
          }
        ),
        deepDive: deep(
          [
            'Tam eğri çizimi, dönem boyunca öğrenilen tüm analiz araçlarının tek bir görsel doğruda birleştiği büyük sentezdir. Aslında 8 adım birbirinden bağımsız değil, karşılıklı hata yakalayıcıdır: örneğin bir aralıkta eğri y = 0 yatay asimptotunun üstünden (f > 0) sıfıra azalarak iniyorsa, o aralıkta zorunlu olarak f′ < 0 ve en sonunda yukarı konkav (f″ > 0, ↘∪) olmak zorundadır; hesabın bunun tersini söylüyorsa bir yerde cebir hatası yaptığını anında fark edersin!',
            'Her fonksiyon ailesinin kendine özgü bir “imza” kontrol noktası vardır: polinomlarda uç davranış baskın terime bağlıdır ve asimptot yoktur; rasyonellerde düşey asimptotlar grafiği ayrı dallara böler; köklü fonksiyonlarda sivri uç ve düşey teğetler (f′ → ±∞) doğar; üstel–logaritmik ailelerde (x e⁻ˣ, x ln x) sağ ve sol uçlar tamamen asimetriktir; trigonometrik ailelerde ise tek bir [0, T] periyodunu tam analiz etmek tüm ℝ grafiğini üretir.',
            'En tehlikeli çizim hatası, kritik noktalar ile büküm noktalarını birleşik tabloda birleştirmeden ezbere eğri birleştirmektir. Birleşik tablo her alt aralıkta eğrinin 4 yay biçiminden (↗∪, ↗∩, ↘∪, ↘∩) hangisini çizmesi gerektiğini kesin belirler; böylece ekstremumlar, bükümler ve asimptotlar tek bir pürüzsüz geometrik hikâyeye oturur.'
          ],
          'Final sınavlarında tam grafik analizi (“tanım kümesi, asimptotlar, ekstremum, konkavlık ve grafik çiziniz”) sorulduğunda.',
          [
            '1–4. Adımlar (İskelet): D_f, kesişimler, tek/çift/periyot simetri, DA/YA/EA ve uç limitler.',
            '5–6. Adımlar (Türev tabloları): f′ (artan/azalan, yerel uç) ve f″ (konkavlık, gerçek büküm) tek tabloda.',
            '7. Adım (Koordinatlar): her kritik ve büküm noktası için y = f(c) özgün fonksiyonda hesaplanır.',
            '8. Adım (4 yay profili): (+,+) ↗∪, (+,−) ↗∩, (−,+) ↘∪, (−,−) ↘∩ profilleriyle asimptotları bağla.',
            'Hata denetimi: asimptot yönü, tek/çift simetri ve işaret tabloları birbiriyle tam uyumlu olmalıdır.'
          ],
          'f(x) = x / (x² − 1) rasyonel fonksiyonunu 8 adımlık bütünlüklü protokolle (simetri, asimptotlar, f′, f″ ve birleşik sentez dâhil) tam olarak analiz et.',
          [
            p('1–3. Adımlar: D_f = ℝ ∖ {−1, 1}; tek eksen kesişimi (0, 0); f(−x) = −f(x) olduğundan grafik orijine göre tek simetriktir.', R`D_f=\mathbb{R}\setminus\{-1,1\},\qquad f(0)=0,\qquad f(-x)=-f(x)`),
            p('4. Adım (Asimptotlar): x = −1 ve x = 1 düşey asimptottur (her ikisinin solunda −∞, sağında +∞). x → ±∞ için y = 0 yatay asimptottur (grafik bunu (0, 0)’da keser).', R`\lim_{x\to -1^\pm}f(x)=\pm\infty,\quad \lim_{x\to 1^\pm}f(x)=\pm\infty,\quad \lim_{x\to\pm\infty}f(x)=0\ (\text{YA: }y=0)`),
            p('5. Adım (Birinci türev): f′(x) = −(x² + 1)/(x² − 1)² < 0 tüm D_f’de kesin negatiftir; fonksiyon üç dalın her birinde ayrı ayrı kesin azalır ve yerel ekstremumu yoktur.', R`f'(x)=\frac{(x^2-1)-2x^2}{(x^2-1)^2}=-\frac{x^2+1}{(x^2-1)^2}<0\quad (\forall x\in D_f)`),
            p('6–8. Adımlar (İkinci türev & sentez): f″(x) = 2x(x² + 3)/(x² − 1)³ işareti (−∞, −1)’de − (↘∩), (−1, 0)’da + (↘∪), (0, 1)’de − (↘∩), (1, ∞)’da + (↘∪) olur. Gerçek tek büküm noktası (0, 0)’dır (±1 tanım dışı olduğu için büküm değildir!).', R`f''(x)=\frac{2x(x^2+3)}{(x^2-1)^3}\ \Longrightarrow\ \text{tek büküm }(0,0)\ \bigl(f'(0)=-1\bigr)`)
          ],
          'Kritik ve büküm noktalarının y koordinatlarını f′ veya f″ içinde hesaplamak, düşey asimptotun iki yanındaki ±∞ işaretlerini kontrol etmeden rastgele çizmek veya x = ±1 kopukluklarını büküm noktası yazmak.'
        )
      },

      'Eğik asimptotla grafiğin konumunu bulma': {
        body: 'Bir f(x) fonksiyonu y = mx + b eğik asimptotuna sahipse, f(x) = (mx + b) + R(x) ayrışımındaki R(x) = f(x) − (mx + b) kalan fonksiyonu (lim[x→±∞] R(x) = 0) eğrinin eğik asimptota göre konumunu tüm tanım kümesinde kesin olarak belirler: R(x) > 0 olan bölgelerde grafik doğrunun ÜSTÜNDE, R(x) < 0 olan bölgelerde doğrunun ALTINDA yer alır; R(x) = 0 denkleminin her x₀ ∈ D_f çözümü ise eğrinin kendi eğik asimptotunu tam olarak KESTİĞİ (x₀, mx₀ + b) noktasını verir. “Bir eğri asimptotunu asla kesemez” yargısı yaygın bir efsanedir: yatay ve eğik asimptotlar yalnızca |x| → ∞ davranışını kısıtlar; sonlu x noktalarında grafik kendi eğik asimptotunu bir kez, sonlu kez, hatta x + (sin x)/x örneğindeki gibi sonsuz kez kesebilir!',
        formulaLatex: [
          R`R(x)=f(x)-(mx+b)\ \longrightarrow\ 0\ (x\to\pm\infty):\quad \begin{cases}R(x)>0\Rightarrow\text{eğri doğrunun ÜSTÜNDE},\\ R(x)<0\Rightarrow\text{eğri doğrunun ALTINDA},\\ R(x)=0\Rightarrow\text{kesişim noktası }(x_0,mx_0+b).\end{cases}`,
          R`\frac{x^3+2x^2+1}{x^2+1}=x+2-\frac{x+1}{x^2+1}\ \Longrightarrow\ R(x)=-\frac{x+1}{x^2+1}=0\ \Longleftrightarrow\ x=-1\ \bigl(\text{kesişim }(-1,1)\bigr)`,
          R`f(x)=x+\frac{\sin x}{x}\ \Longrightarrow\ \text{EA: }y=x\text{ doğrusu }x=k\pi\ (k\in\mathbb{Z}\setminus\{0\})\text{ noktalarında sonsuz kez kesilir!}`
        ],
        tip: '“Grafik asimptotu asla kesmez” yanılgısını tamamen sil: rasyonel bölmeden gelen R(x) kalanının payını sıfırlayan her x₀ ∈ D_f noktası eğrinin eğik asimptotu kestiği gerçek bir noktadır!',
        guide: guide(
          'Kalan fonksiyonu R(x) = f(x) − (mx + b) işaret tablosuyla grafiğin eğik asimptotun üstünde/altında olduğu aralıkları, yaklaşma yönlerini ve kesin kesişim noktalarını bulmak.',
          [
            gs(
              'f(x) = mx + b + R(x) ayrışımını ve kalan kesri çıkar',
              'Rasyonel fonksiyonda polinom bölmesiyle (veya genel fonksiyonda doğrudan f(x) − (mx + b) farkını ortak paydada toplayarak) R(x) kalanını açıkça yaz ve R(x) → 0 olduğunu doğrula.',
              R`f(x)=\frac{P(x)}{Q(x)}=(mx+b)+\frac{K(x)}{Q(x)}\qquad (\deg K<\deg Q,\ R(x)=\frac{K(x)}{Q(x)})`
            ),
            gs(
              'R(x) = 0 denklemini çözerek asimptot kesişim noktalarını bul',
              'K(x) = 0 ve Q(x) ≠ 0 sağlayan her x₀ kökünde f(x₀) = mx₀ + b olur; yani eğri bu (x₀, mx₀ + b) noktasında eğik asimptotunu keser. Eğer K(x) sıfır olmayan bir sabitse (ör. 2/(x − 1)) kesişim yoktur.',
              R`R(x_0)=0\ (x_0\in D_f)\ \Longleftrightarrow\ \text{kesişim noktası }\bigl(x_0,\,mx_0+b\bigr)`
            ),
            gs(
              'Hem R(x) köklerini hem düşey asimptotları içeren konum işaret tablosu kur',
              'R(x) = K(x)/Q(x) kesrinin işareti yalnızca kesişim noktalarında değil, düşey asimptotların (Q(x) = 0) iki yanında da değişebilir. Bu nedenle hem K = 0 hem Q = 0 köklerini tabloya koy.',
              R`R(x)>0\Rightarrow\text{ÜSTTE},\qquad R(x)<0\Rightarrow\text{ALTTA},\qquad Q(a)=0\Rightarrow\text{dal ayrımı (DA)}`
            ),
            gs(
              'x → +∞ ve x → −∞ yaklaşım yönlerini tablodan oku',
              'En sağ aralıkta R(x) > 0 ise eğri +∞’da asimptota üstten yaklaşır, R(x) < 0 ise alttan yaklaşır; en sol aralık ise −∞’daki yaklaşım tarafını kesin verir.',
              R`R(x)=-\frac{x+1}{x^2+1}:\quad x\to -\infty\ (R>0,\ \text{üstten}),\qquad x\to+\infty\ (R<0,\ \text{alttan})`
            )
          ],
          {
            question: 'f(x) = (x³ + 2x − 1)/(x² + 1) eğrisinin eğik asimptotunu, doğruyu kestiği noktayı ve doğrunun üstünde/altında kaldığı aralıkları bul.',
            answer: 'Polinom bölmesiyle f(x) = x + (x − 1)/(x² + 1) elde edilir; eğik asimptot y = x ve kalan R(x) = (x − 1)/(x² + 1)’dir. R(x) = 0 ⇔ x = 1 olduğundan eğri asimptotunu (1, 1) noktasında keser. x < 1 için R(x) < 0 (altta, −∞’da alttan yaklaşır), x > 1 için R(x) > 0 (üstte, +∞’da üstten yaklaşır).',
            latex: R`f(x)=x+\frac{x-1}{x^2+1}\ \Longrightarrow\ \text{EA: }y=x,\quad \text{kesişim }(1,1),\quad x<1\ (\text{alt}),\ x>1\ (\text{üst})`
          }
        ),
        deepDive: deep(
          [
            'Eğik asimptotun tanımı lim[x→±∞] [f(x) − (mx + b)] = 0 şeklindedir; dikkat edilirse bu tanım sonlu x değerlerinde f(x) − (mx + b) farkının sıfır olmasını kesinlikle yasaklamaz! “Asimptotu asla kesmez” yanılgısı, yalnız düşey asimptotların (tanımsızlık nedeniyle rasyonel bir dal tarafından kesilememesi) ve x + 1/x gibi en basit örneklerin tüm asimptotlara yanlış genellenmesinden kaynaklanır.',
            'Kalan fonksiyonu R(x) = f(x) − (mx + b), grafiğin eğik doğruya göre “yükseklik farkını” ölçer. Polinom bölmesi deg P = deg Q + 1 olduğunda f(x) = (mx + b) + K(x)/Q(x) ayrışımını üretir; burada deg K ≤ deg Q − 1 olduğundan Q(x)’in derecesi ≥ 2 ise K(x) sabit olmayan bir polinom (en az 1. derece) olabilir ve reel köklere sahip olabilir! İşte payda derecesi 2 veya daha büyük olan rasyonel eğrilerde eğik asimptot kesişimi son derece yaygındır.',
            'Düşey asimptotu da bulunan bir rasyonel fonksiyonda (ör. f(x) = x + 1 + (x − 3)/(x² − 4)) konum işaret tablosunu kurarken düşey asimptot kökleri x = ±2 ile kesişim kökü x = 3 birlikte işaret tablosuna alınır: böylece her dalın asimptotun neresinde başladığı, nerede doğruyu kestiği ve sonsuza hangi taraftan yaklaştığı tek bir tabloda kusursuz görünür.'
          ],
          'Eğri çiziminde grafiğin eğik (veya yatay) asimptotu kesip kesmediği ve sağ/sol dalların doğrunun üstünde mi altında mı kaldığı sorulduğunda.',
          [
            'Kalan tanımı: R(x) = f(x) − (mx + b) (asimptotun düşey uzaklık ve işaret ölçüsü).',
            'R(x) > 0 ⇒ grafik üstte; R(x) < 0 ⇒ grafik altta; R(x) = 0 (x ∈ D_f) ⇒ kesin kesişim!',
            'deg Q = 1 ise K(x) sabittir (kesişim olmaz); deg Q ≥ 2 ise K(x) kök üretebilir (kesişim olabilir!).',
            'Konum işaret tablosunda hem K(x) = 0 kesişimleri hem Q(x) = 0 düşey asimptotları yer alır.',
            'Sonsuz yaklaşım: +∞ ve −∞’da R(x)’in işareti eğrinin doğruya üstten mi alttan mı yapıştığını söyler.'
          ],
          'f(x) = (x³ + 2x² + 1)/(x² + 1) fonksiyonunun eğik asimptotunu, doğruyu kestiği kesin noktayı, üstte/altta olduğu aralıkları ve ±∞ yaklaşım yönlerini bul.',
          [
            p('Payda x² + 1 ≥ 1 > 0 olduğundan D_f = ℝ (düşey asimptot yok). Polinom bölmesiyle f(x) = mx + b + R(x) ayrışımını kur.', R`x^3+2x^2+1=(x+2)(x^2+1)-(x+1)\ \Longrightarrow\ f(x)=x+2-\frac{x+1}{x^2+1}`),
            p('Kalan R(x) = −(x + 1)/(x² + 1) ifadesinin x → ±∞ limiti 0 olduğundan her iki yönde eğik asimptot y = x + 2 doğrusudur.', R`\lim_{x\to\pm\infty}R(x)=\lim_{x\to\pm\infty}\left(-\frac{x+1}{x^2+1}\right)=0\ \Longrightarrow\ \text{EA: }y=x+2`),
            p('Kesişim noktasını bulmak için R(x) = 0 denklemini çöz: −(x + 1) = 0 ⇒ x = −1 ve y = −1 + 2 = 1.', R`R(x)=0\ \Longleftrightarrow\ x=-1\ \Longrightarrow\ \text{Kesişim noktası: }(-1,\,1)`),
            p('Payda x² + 1 > 0 daima pozitif olduğundan R(x)’in işaret tablosunu pay −(x + 1) belirler: x < −1 için R > 0 (üstte, −∞’da üstten yaklaşır); x > −1 için R < 0 (altta, +∞’da alttan yaklaşır).', R`x<-1:\ R(x)>0\ (\text{üstte}),\qquad x=-1:\ R(-1)=0\ (\text{keser}),\qquad x>-1:\ R(x)<0\ (\text{altta})`)
          ],
          'Eğik asimptotu bulduktan sonra “grafik asimptotu kesmez” diyerek R(x) = 0 denklemini hiç çözmemek veya R(x) = f(x) − (mx + b) yerine ters işaretli (mx + b) − f(x) kullanıp üst/alt konumlarını karıştırmak.'
        )
      }
    }
  };

  const additionsByModule = {
    transcendentals: [
      {
        title: 'Ters trigonometrik cebirsel sadeleştirmeler ve tersin ikinci türevi',
        body: 'Ters trigonometrik ifadelerin içine trigonometrik fonksiyon (veya tersi) yerleştirildiğinde sonuç her zaman doğrudan iç açıya eşit değildir; iki farklı beceri birlikte gerekir. Birincisi, sin(arccos x), tan(arcsin x), cos(2 arctan x) ve sin(2 arccos x) gibi “trig(ters trig)” bileşkelerinde θ = ters trig(x) açısını esas dal bölgesine yerleştirip dik üçgen + iki kat açı özdeşlikleriyle cebirsel sadeleştirme yapmak ve özellikle x < 0 için bölge işaretini doğrulamaktır. İkincisi, arcsin(sin(5π/6)) = π/6 ve arccos(cos(−π/3)) = π/3 gibi “ters trig(trig)” tuzaklarında çıktıyı zorunlu olarak esas dala indirmektir. Bu becerilere ek olarak, kapalı tersi bulunamayan transandant fonksiyonlarda tersin ikinci türevi (f⁻¹)″(b) = −f″(a)/[f′(a)]³ formülüyle tam kesinlikte hesaplanır.',
        formulaLatex: [
          R`\sin(\arccos x)=\cos(\arcsin x)=\sqrt{1-x^2}\ (|x|\le 1),\qquad \tan(\arcsin x)=\frac{x}{\sqrt{1-x^2}}\ (|x|<1)`,
          R`\cos(2\arctan x)=\frac{1-x^2}{1+x^2},\qquad \sin(2\arctan x)=\frac{2x}{1+x^2}\ (x\in\mathbb{R}),\qquad \sin(2\arccos x)=2x\sqrt{1-x^2}\ (|x|\le 1)`,
          R`(f^{-1})'(b)=\frac{1}{f'(a)},\qquad (f^{-1})''(b)=-\frac{f''(a)}{\bigl[f'(a)\bigr]^3}\qquad \bigl(f(a)=b,\ f'(a)\ne 0\bigr)`
        ],
        tip: 'arcsin(sin θ) = θ yalnız θ ∈ [−π/2, π/2] iken, arccos(cos θ) = θ yalnız θ ∈ [0, π] iken doğrudur; “trig(ters trig)” sadeleştirmelerinde ise negatif x için esas dal bölgesinin işaretini mutlaka doğrula!',
        guide: guide(
          'Dik üçgen ve iki kat açı özdeşlikleriyle ters trigonometrik bileşkeleri negatif x işaretleriyle birlikte cebirselleştirmek, esas dal tuzaklarını çözmek ve (f⁻¹)″(b) hesaplamak.',
          [
            gs(
              'θ = ters trig(x) dönüşümüyle esas dal bölgesini ve dik üçgeni kur',
              'Örneğin θ = arccos x ∈ [0, π] için cos θ = x’tir. x ≥ 0 iken θ ∈ [0, π/2] (I. bölge), x < 0 iken θ ∈ (π/2, π] (II. bölge); her iki bölgede de sin θ = +√(1 − x²) ≥ 0’dır.',
              R`\theta=\arccos x\in[0,\pi]\ \Longrightarrow\ \cos\theta=x,\quad \sin\theta=+\sqrt{1-x^2}\ge 0`
            ),
            gs(
              'İki kat açı özdeşlikleriyle cebirsel sadeleştirmeyi tamamla ve x < 0 test et',
              'sin(2θ) = 2 sin θ cos θ ve cos(2θ) = cos²θ − sin²θ özdeşliklerine üçgen oranlarını yerleştir. Bulduğun formülü x = −1/2 gibi negatif bir değerde deneyerek bölge işaretini sağla.',
              R`\theta=\arctan x\in\left(-\frac\pi2,\frac\pi2\right):\quad \cos\theta=\frac{1}{\sqrt{1+x^2}},\ \sin\theta=\frac{x}{\sqrt{1+x^2}}\ \Longrightarrow\ \cos(2\theta)=\frac{1-x^2}{1+x^2}`
            ),
            gs(
              '“Ters trig(trig)” bileşkelerinde açıyı esas dala indir',
              'Verilen açı esas dal dışındaysa asla doğrudan dışarı çıkarma! Önce iç trigonometrik değeri hesapla (veya eşdeğer bölge açısını bul), sonra esas daldaki tek karşılığını yaz.',
              R`\arcsin\!\left(\sin\frac{5\pi}{6}\right)=\arcsin\!\left(\frac12\right)=\frac\pi6;\qquad \arccos\!\left(\cos\!\left(-\frac\pi3\right)\right)=\arccos\!\left(\frac12\right)=\frac\pi3`
            ),
            gs(
              'Transandant tersin ikinci türevini a = f⁻¹(b) noktasında hesapla',
              'f′(x) işaretinin sabitliğini gösterip f(a) = b sağlayan tek a’yı bul; f′(a) ≠ 0 ve f″(a) değerlerini (f⁻¹)″(b) = −f″(a)/[f′(a)]³ formülünde yerine koy.',
              R`f(a)=b,\ f'(a)\ne 0\ \Longrightarrow\ (f^{-1})'(b)=\frac{1}{f'(a)},\quad (f^{-1})''(b)=-\frac{f''(a)}{[f'(a)]^3}`
            )
          ],
          {
            question: '|x| < 1 için tan(arcsin x) ifadesini cebirsel olarak sadeleştir, x = −3/5 değerinde doğrula ve arctan(tan(5π/4)) değerini bul.',
            answer: 'θ = arcsin x ∈ (−π/2, π/2) için sin θ = x ve cos θ = +√(1 − x²) > 0 olduğundan tan(arcsin x) = x/√(1 − x²) bulunur. x = −3/5’te (−3/5)/(4/5) = −3/4 (IV. bölge, negatif) doğru eşleşir. 5π/4 ∉ (−π/2, π/2) olup tan(5π/4) = 1 olduğundan arctan(tan(5π/4)) = π/4’tür.',
            latex: R`\tan(\arcsin x)=\frac{x}{\sqrt{1-x^2}}\ \xrightarrow{x=-3/5}\ -\frac34;\qquad \arctan\!\left(\tan\frac{5\pi}{4}\right)=\arctan(1)=\frac\pi4`
          }
        ),
        deepDive: deep(
          [
            'Dik üçgen kenarları geometride pozitif çizilse de analizde x negatif olabilir; bu yüzden “üçgen kurmak” mutlaka esas dalın bölge işaretiyle desteklenmelidir. θ = arcsin x ∈ [−π/2, π/2] ve θ = arctan x ∈ (−π/2, π/2) açıları I. veya IV. bölgededir — her ikisinde de cos θ > 0 olduğundan komşu/hipotenüs pozitif, sin θ ve tan θ ise x’in işaretini otomatik taşır. θ = arccos x ∈ [0, π] ise I. veya II. bölgededir — sin θ ≥ 0 pozitiftir, cos θ = x ise x < 0 iken negatiftir.',
            'Dikkat edilmesi gereken keskin bir örnek tan(arcsec x) ifadesidir! Standart esas dal θ = arcsec x ∈ [0, π/2) ∪ (π/2, π] seçildiğinde, x ≥ 1 iken θ ∈ [0, π/2) (I. bölge) olduğundan tan θ = +√(x² − 1); oysa x ≤ −1 iken θ ∈ (π/2, π] (II. bölge) olduğundan tan θ = −√(x² − 1) çıkar! Yani tan(arcsec x) = sgn(x)√(x² − 1) olup x < −1 için önüne eksi işareti gelir — bu da (arcsec x)′ türevindeki |x| mutlak değerinin doğrudan geometrik kaynağıdır.',
            'Tersin ikinci türevi formülü (f⁻¹)″(b) = −f″(a)/[f′(a)]³ özellikle f(x) = 2x + arctan x gibi cebirsel ve ters trigonometrik terimleri birleştiren fonksiyonlarda gücünü gösterir: f⁻¹(y)’yi kapalı yazmak imkânsızdır, ama f′(x) = 2 + 1/(1 + x²) > 0 ile bire birlik hemen görülür ve f(a) = b ön görüntüsü üzerinden tersin hem eğimi hem konkavlığı tek hamlede kesin hesaplanır.'
          ],
          'Salih Çelik §1.6 tarzı ters trigonometrik sadeleştirme, esas dal indirgeme ve transandant ters ikinci türev sınav sorularında.',
          [
            'sin(arccos x) = cos(arcsin x) = √(1 − x²) (daima ≥ 0, çünkü esas dallarda sin/cos pozitif).',
            'cos(2 arctan x) = (1 − x²)/(1 + x²) ve sin(2 arccos x) = 2x√(1 − x²) (negatif x’te işaret otomatik tutar!).',
            'tan(arcsec x) = sgn(x)√(x² − 1) (|x| ≥ 1, standart [0, π] ∖ {π/2} dalında x ≤ −1 için eksi!).',
            'Esas dal tuzakları: arcsin(sin(5π/6)) = π/6, arccos(cos(−π/3)) = π/3, arctan(tan(3π/4)) = −π/4.',
            'Tersin ikinci türevi: (f⁻¹)″(b) = −f″(a)/[f′(a)]³ (paydada küp, noktada a = f⁻¹(b)!).'
          ],
          '(a) cos(2 arctan x) ve sin(2 arccos x) ifadelerini sadeleştirip x = −1/2 için doğrula; (b) arcsin(sin(5π/6)) + arccos(cos(−π/3)) toplamını bul; (c) f(x) = 2x + arctan x için (f⁻¹)′(2 + π/4) ve (f⁻¹)″(2 + π/4) değerlerini hesapla.',
          [
            p('(a) α = arctan x ∈ (−π/2, π/2) için cos α = 1/√(1 + x²), sin α = x/√(1 + x²) ve β = arccos x ∈ [0, π] için cos β = x, sin β = +√(1 − x²) yazıp iki kat açı uygula; x = −1/2’de β = 2π/3 ⇒ sin(4π/3) = −√3/2 ve 2(−1/2)√(3/4) = −√3/2 tam eşleşir.', R`\cos(2\arctan x)=\cos^2\alpha-\sin^2\alpha=\frac{1-x^2}{1+x^2},\qquad \sin(2\arccos x)=2\sin\beta\cos\beta=2x\sqrt{1-x^2}`),
            p('(b) 5π/6 ∉ [−π/2, π/2] ve −π/3 ∉ [0, π] olduğundan her iki açıyı kendi esas dalına indirip topla.', R`\arcsin\!\left(\sin\frac{5\pi}{6}\right)+\arccos\!\left(\cos\!\left(-\frac\pi3\right)\right)=\frac\pi6+\frac\pi3=\frac\pi2`),
            p('(c) f(x) = 2x + arctan x için f′(x) = 2 + 1/(1 + x²) ≥ 2 > 0 (tüm ℝ’de kesin artan ve bire bir). f(1) = 2 + arctan(1) = 2 + π/4 olduğundan tek ön görüntü a = 1’dir; f′(1) ve f″(1) değerlerini bul.', R`f'(1)=2+\frac12=\frac52,\qquad f''(x)=-\frac{2x}{(1+x^2)^2}\ \Longrightarrow\ f''(1)=-\frac{2}{4}=-\frac12`),
            p('Tersin birinci ve ikinci türev formüllerini a = 1 noktasında uygula (f artan ve aşağı konkav olduğundan f⁻¹ artan ve yukarı konkav çıkar: (f⁻¹)″ > 0!).', R`(f^{-1})'\!\left(2+\frac\pi4\right)=\frac{1}{5/2}=\frac25,\qquad (f^{-1})''\!\left(2+\frac\pi4\right)=-\frac{-1/2}{(5/2)^3}=\frac{1/2}{125/8}=\frac{4}{125}`)
          ],
          'arcsin(sin(5π/6)) = 5π/6 veya arccos(cos(−π/3)) = −π/3 yazmak, negatif x için dik üçgen işaretini denetlememek ya da (f⁻¹)″(b) formülünde eksi işaretini veya küp kuvvetini unutmak.'
        )
      }
    ],

    'lhopital-extrema': [
      {
        title: 'Cauchy Ortalama Değer Teoremi ve ODT ile eşitsizlik–sabitlik ispatları',
        body: 'Cauchy (Genelleştirilmiş) Ortalama Değer Teoremi, [a, b]’de sürekli, (a, b)’de türevlenebilir ve (a, b)’de g′(x) ≠ 0 koşulunu sağlayan iki f, g fonksiyonu için f′(c)/g′(c) = [f(b) − f(a)]/[g(b) − g(a)] eşitliğini sağlayan bir c ∈ (a, b) bulunduğunu garanti eder (Lagrange ODT bunun g(x) = x özel hâlidir). Yardımcı H(x) = [f(b) − f(a)]g(x) − [g(b) − g(a)]f(x) fonksiyonuna Rolle uygulanarak kanıtlanan bu teorem, 0/0 biçimindeki L’Hôpital Kuralının doğrudan ispatını verir. Ayrıca Lagrange ODT’nin iki temel sonucu vardır: (1) tek bir bağlantılı I aralığında f′ ≡ 0 ise f sabittir ve f′ ≡ g′ ise f − g = C (kopuk ℝ ∖ {0} kümesinde iki farklı sabit olabilir!); (2) f(b) − f(a) = f′(c)(b − a) üzerinden f′(c)’yi sınırlayarak |sin b − sin a| ≤ |b − a|, x/(1 + x) < ln(1 + x) < x (x > 0), eˣ ≥ 1 + x ve arctan x < x (x > 0) gibi temel analiz eşitsizlikleri kanıtlanır.',
        formulaLatex: [
          R`\text{Cauchy ODT: }f,g\in C[a,b],\ g'(x)\ne 0\text{ on }(a,b)\ \Longrightarrow\ \exists c\in(a,b):\ \frac{f'(c)}{g'(c)}=\frac{f(b)-f(a)}{g(b)-g(a)}`,
          R`I\text{ aralık}:\quad f'(x)=0\ (\forall x\in I)\ \Longrightarrow\ f(x)=C;\qquad f'(x)=g'(x)\ (\forall x\in I)\ \Longrightarrow\ f(x)=g(x)+C`,
          R`\frac{x}{1+x}<\ln(1+x)<x\ (x>0),\qquad e^x\ge 1+x\ (x\in\mathbb{R}),\qquad \arctan x<x\ (x>0),\qquad |\sin b-\sin a|\le|b-a|`
        ],
        tip: 'f′(x) = 0 koşulu yalnız tek bir BAĞLANTILI aralıkta sabitlik verir; ℝ ∖ {0} gibi kopuk tanım kümelerinde fonksiyon her kolda farklı bir sabit değer alabilir (ör. arctan x + arctan(1/x) = ±π/2)!',
        guide: guide(
          'Cauchy ODT’yi kanıtlayıp 0/0 L’Hôpital ispatına bağlamak, ODT sabitlik sonuçlarındaki aralık şartını korumak ve ODT ile sistemli eşitsizlik kanıtları yazmak.',
          [
            gs(
              'Cauchy ODT hipotezlerini denetle ve H(x) ile Rolle’ye bağla',
              'g′(x) ≠ 0 (∀x ∈ (a, b)) şartı Rolle gereği g(b) ≠ g(a) olmasını otomatik sağlar. H(x) = [f(b) − f(a)]g(x) − [g(b) − g(a)]f(x) fonksiyonu H(a) = H(b) sağladığından H′(c) = 0 Cauchy ODT’yi verir.',
              R`H(a)=f(b)g(a)-g(b)f(a)=H(b)\ \overset{\text{Rolle}}{\Longrightarrow}\ \bigl[f(b)-f(a)\bigr]g'(c)=\bigl[g(b)-g(a)\bigr]f'(c)`
            ),
            gs(
              'Cauchy ODT ile 0/0 L’Hôpital Kuralını tek adımda gerekçelendir',
              'f(a) = g(a) = 0 olmak üzere [a, x] (veya [x, a]) aralığında Cauchy ODT uygula: f(x)/g(x) = [f(x) − f(a)]/[g(x) − g(a)] = f′(cₓ)/g′(cₓ). x → a iken cₓ → a olduğundan f′/g′ limiti doğrudan f/g’ye aktarılır.',
              R`\frac{f(x)}{g(x)}=\frac{f(x)-f(a)}{g(x)-g(a)}=\frac{f'(c_x)}{g'(c_x)}\ \xrightarrow{x\to a\ (c_x\to a)}\ \lim_{t\to a}\frac{f'(t)}{g'(t)}`
            ),
            gs(
              'Sabitlik ve özdeşlik ispatlarında tanım kümesinin tek aralık olduğunu kontrol et',
              'f(x) − g(x) = C kanıtlamak için (f − g)′ = 0 göster ve tek bir test noktasıyla C’yi bul. Tanım kümesi iki ayrı aralıksa (ör. (−∞, 0) ∪ (0, ∞)) her aralık için ayrı sabit C₁, C₂ belirle.',
              R`I=I_1\cup I_2\ (\text{kopuk}):\quad h'=0\ \Longrightarrow\ h(x)=C_1\ (I_1),\quad h(x)=C_2\ (I_2)`
            ),
            gs(
              'ODT ile eşitsizlik ispatı şablonunu uygula',
              'İstenen eşitsizliğe uygun f(t) ve [a, b] seç; f(b) − f(a) = f′(c)(b − a) yaz. c ∈ (a, b) aralığında f′(c) için kesin alt ve üst sınırları yerleştirerek eşitsizliği kapat.',
              R`t\in[0,x]\ (x>0),\ f(t)=\arctan t:\quad \frac{\arctan x-0}{x-0}=\frac{1}{1+c^2}<1\ \Longrightarrow\ \arctan x<x`
            )
          ],
          {
            question: 'h(x) = arctan x + arctan(1/x) fonksiyonunun ℝ ∖ {0} üzerinde h′(x) = 0 sağladığını göster; ancak tüm tanım kümesinde tek bir sabit olmadığını kanıtlayarak her iki koldaki sabit değerini bul.',
            answer: 'h′(x) = 1/(1 + x²) + [1/(1 + 1/x²)](−1/x²) = 1/(1 + x²) − 1/(x² + 1) = 0 (∀x ≠ 0). Ancak ℝ ∖ {0} = (−∞, 0) ∪ (0, ∞) iki kopuk aralık olduğundan h her aralıkta ayrı sabittir: x > 0 için h(1) = π/4 + π/4 = +π/2; x < 0 için h(−1) = −π/4 − π/4 = −π/2.',
            latex: R`h'(x)=\frac{1}{1+x^2}-\frac{1}{x^2+1}=0\ (x\ne 0);\qquad h(x)=\begin{cases}+\pi/2, & x>0,\\ -\pi/2, & x<0.\end{cases}`
          }
        ),
        deepDive: deep(
          [
            'Cauchy ODT’nin geometrik yorumu parametrik bir eğri üzerindedir: x = g(t), y = f(t) (t ∈ [a, b]) düzlem eğrisinin uç noktaları (g(a), f(a)) ile (g(b), f(b)) arasındaki kirişin eğimi [f(b) − f(a)]/[g(b) − g(a)]’dır. Eğrinin t = c anındaki teğet eğimi ise f′(c)/g′(c) olup Cauchy ODT bu teğetin kirişe paralel olduğu bir c ∈ (a, b) anı garanti eder. Dikkat: Lagrange ODT’yi f ve g’ye ayrı ayrı uygulayıp bölmek GEÇERSİZDİR, çünkü f’nin c₁ noktasıyla g’nin c₂ noktası genel olarak aynı çıkmaz!',
            'Sabitlik teoremi integral hesabının (ters türevlerin +C sabitiyle belirlenmesinin) ve ters trigonometrik özdeşliklerin (arcsin x + arccos x = π/2) temel taşıdır. Ancak hipotezdeki “bir I aralığında” sözcüğü süs değildir: kopuk bir kümede iki farklı noktayı bağlayan kapalı [x₁, x₂] aralığı kümenin dışına çıktığı için ODT uygulanamaz; bu yüzden x/|x| veya arctan x + arctan(1/x) gibi fonksiyonların türevi her noktada 0 olduğu hâlde iki farklı sabit değeri vardır.',
            'ODT eşitsizlik tekniği analizdeki en zarif ispat yöntemlerinden biridir. Örneğin eˣ ≥ 1 + x (∀x ∈ ℝ) eşitsizliği iki durumla anında kanıtlanır: x > 0 için [0, x]’te (eˣ − 1)/x = eᶜ > e⁰ = 1 ⇒ eˣ > 1 + x; x < 0 için [x, 0]’da (1 − eˣ)/(−x) = eᶜ < e⁰ = 1 ⇒ 1 − eˣ < −x ⇒ eˣ > 1 + x (burada −x > 0 ile çarpıldığına dikkat!); x = 0 için eşitlik sağlanır.'
          ],
          'Cauchy ODT soruları, L’Hôpital ispatı, f′ ≡ g′ özdeşlik ispatları ve “ODT kullanarak ... eşitsizliğini kanıtlayınız” sınav sorularında.',
          [
            'Cauchy ODT: f′(c)/g′(c) = [f(b) − f(a)]/[g(b) − g(a)] (AYNI c noktası; ayrı ODT bölmesi yanlış!).',
            'g′(x) ≠ 0 (∀x ∈ (a, b)) hipotezi Rolle gereği g(b) − g(a) ≠ 0 olmasını garantiler.',
            '0/0 L’Hôpital ispatı: Cauchy ODT ile f(x)/g(x) = f′(cₓ)/g′(cₓ) ve cₓ → a.',
            'Sabitlik kuralı yalnız BAĞLANTILI aralıkta geçerlidir (ℝ ∖ {0} iki ayrı sabit verebilir!).',
            'ODT eşitsizlik akışı: f ve [a, b] seç → f(b) − f(a) = f′(c)(b − a) → f′(c)’yi c ∈ (a, b) üzerinden sınırla.'
          ],
          '(a) Lagrange ODT kullanarak tüm x > 0 için x/(1 + x) < ln(1 + x) < x eşitsizliğini kanıtla; (b) f(x) = x³ ve g(x) = x² fonksiyonları için [1, 2] aralığında Cauchy ODT’yi sağlayan c sayısını bul.',
          [
            p('(a) Sabit bir x > 0 al ve f(t) = ln(1 + t) fonksiyonunu [0, x] aralığında incele: [0, x]’te sürekli, (0, x)’te türevlenebilir ve f′(t) = 1/(1 + t). ODT uygula.', R`\exists c\in(0,x):\quad \frac{\ln(1+x)-\ln 1}{x-0}=\frac{1}{1+c}\ \Longrightarrow\ \ln(1+x)=\frac{x}{1+c}`),
            p('0 < c < x eşitsizliğinden 1 < 1 + c < 1 + x ve ters çevirince 1/(1 + x) < 1/(1 + c) < 1 elde edilir; her tarafı pozitif x > 0 ile çarp.', R`\frac{1}{1+x}<\frac{1}{1+c}<1\ \overset{\cdot\,x>0}{\Longrightarrow}\ \frac{x}{1+x}<\ln(1+x)<x\qquad (\forall x>0)`),
            p('(b) f(x) = x³ ve g(x) = x² polinomları [1, 2]’de sürekli, (1, 2)’de türevlenebilir ve (1, 2)’de g′(x) = 2x ≠ 0 olduğundan Cauchy ODT koşulları sağlanır.', R`\frac{f'(c)}{g'(c)}=\frac{3c^2}{2c}=\frac{3c}{2},\qquad \frac{f(2)-f(1)}{g(2)-g(1)}=\frac{8-1}{4-1}=\frac{7}{3}`),
            p('İki oranı eşitleyip c’yi çöz ve c ∈ (1, 2) açık aralığında kaldığını doğrula.', R`\frac{3c}{2}=\frac{7}{3}\ \Longrightarrow\ c=\frac{14}{9}\in(1,2)\qquad \left(1<\frac{14}{9}<2\right)`)
          ],
          'Cauchy ODT’yi “f ve g’ye ayrı Lagrange ODT uygulayıp oranlamak” sanmak (c₁ ≠ c₂ olabilir!) veya x < 0 durumunda eşitsizliği negatif x ile çarparken yön değiştirmeyi unutmak.'
        )
      }
    ],

    'curve-analysis': [
      {
        title: 'Rasyonel dışı eğik asimptotlar ve özel eğri aileleri (köklü, sivri uç, üstel–log)',
        body: 'Polinom bölmesi yalnız rasyonel fonksiyonlarda işe yarar; köklü, üstel, logaritmik veya ters trigonometrik eğrilerde eğik asimptotları bulmanın evrensel yolu m = lim f(x)/x (sonlu, m ≠ 0) ve b = lim[f(x) − mx] (sonlu) limitlerini x → +∞ ile x → −∞ yönlerinde AYRI AYRI hesaplamaktır. Örneğin f(x) = √(x² + 2x + 5) köklü eğrisi √(x²) = |x| işareti nedeniyle sağda y = x + 1, solda y = −x − 1 olmak üzere İKİ farklı eğik asimptot taşır; f(x) = x + arctan x iki paralel eğik asimptota (y = x ± π/2), f(x) = x e^(1/x) ise t = 1/x dönüşümüyle her iki uçta y = x + 1 asimptotuna yaklaşır (x = 0’da sağdan +∞, soldan 0!). Özel eğri ailelerinin tam analizinde ayrıca sivri uç/düşey teğet (x^(2/3)(x − 5)) ile asimetrik üstel–log kuyrukları (x e⁻ˣ, x ln x) tutarlı biçimde birleştirilir.',
        formulaLatex: [
          R`m_\pm=\lim_{x\to\pm\infty}\frac{f(x)}{x}\ne 0,\qquad b_\pm=\lim_{x\to\pm\infty}\bigl(f(x)-m_\pm x\bigr)\ \Longrightarrow\ \text{EA}_\pm:\ y=m_\pm x+b_\pm`,
          R`f(x)=\sqrt{x^2+2x+5}:\quad y=x+1\ (x\to+\infty),\qquad y=-x-1\ (x\to-\infty)\qquad \bigl(\sqrt{x^2}=|x|\bigr)`,
          R`f(x)=x\,e^{1/x}:\quad y=x+1\ (x\to\pm\infty),\qquad f(x)=x+\arctan x:\quad y=x\pm\frac\pi2\ (x\to\pm\infty)`
        ],
        tip: 'Köklü ve transandant eğrilerde m ve b limitlerini +∞ ve −∞ için ASLA tek hamlede birleştirme; √(x²) = |x| ve arctan(±∞) = ±π/2 iki uçta iki ayrı eğik asimptot üretir!',
        guide: guide(
          'Polinom bölmesi olmadan genel limit formülleriyle köklü ve transandant eğik asimptotları (+∞ ve −∞ ayrı ayrı) bulmak ve özel eğri ailelerini eksiksiz analiz etmek.',
          [
            gs(
              'Köklü eğrilerde x → +∞ ve x → −∞ için √(x²) = |x| işaretini ayır',
              'f(x) = √(ax² + px + q) (a > 0) için x > 0 iken √(x²) = +x ⇒ m₊ = +√a; x < 0 iken √(x²) = −x ⇒ m₋ = −√a çıkar. b₊ ve b₋ limitlerini eşlenik çarpımıyla ayrı ayrı hesapla.',
              R`b_+=\lim_{x\to+\infty}\bigl(\sqrt{ax^2+px+q}-\sqrt{a}\,x\bigr)=\frac{p}{2\sqrt{a}},\qquad b_-=\lim_{x\to-\infty}\bigl(\sqrt{ax^2+px+q}+\sqrt{a}\,x\bigr)=-\frac{p}{2\sqrt{a}}`
            ),
            gs(
              'Transandant eğik asimptotlarda t = 1/x dönüşümü veya L’Hôpital kullan',
              'f(x) = x e^(1/x) gibi ifadelerde m = lim e^(1/x) = 1 çıktıktan sonra b = lim x(e^(1/x) − 1) belirsizliğini (∞·0) t = 1/x → 0 dönüşümüyle lim (eᵗ − 1)/t = 1 biçimine indirge.',
              R`b=\lim_{x\to\pm\infty}x\bigl(e^{1/x}-1\bigr)\overset{t=1/x}{=}\lim_{t\to 0}\frac{e^t-1}{t}=1\ \Longrightarrow\ y=x+1`
            ),
            gs(
              'Sivri uç ve düşey teğet farkını tek taraflı f′ limitleriyle ayırt et',
              'f sürekli ve f′(x) → ±∞ iken iki yanın işaretine bak: f′ solda +∞, sağda −∞ (veya tersi) ise keskin SİVRİ UÇ (ekstremum, ör. x^(2/3)(x − 5) için (0, 0)); her iki yanda da +∞ (veya −∞) ise DÜŞEY TEĞETLİ BÜKÜM (ör. x^(1/3)) oluşur.',
              R`\text{Sivri uç: }f'\to +\infty\ (c^-),\ -\infty\ (c^+);\qquad \text{Düşey teğet büküm: }f'\to +\infty\ (c^-\text{ ve }c^+)`
            ),
            gs(
              'Üstel–logaritmik kuyrukların asimetrik uç ve sınır davranışlarını incele',
              'x e⁻ˣ (+∞’da y = 0 YA, −∞’da −∞) ve x ln x (D = (0, ∞), x → 0⁺ iken 0’da delik, (1/e, −1/e)’de mutlak min, x → +∞’da f(x)/x = ln x → +∞ olduğundan EA yok!) örneklerinde her ucu ayrı değerlendir.',
              R`\lim_{x\to 0^+}x\ln x=0\ (\text{delik }(0,0)),\qquad (x\ln x)'=\ln x+1=0\ \Longrightarrow\ \text{mutlak min }\left(\frac1e,\,-\frac1e\right)`
            )
          ],
          {
            question: 'f(x) = x + arctan x fonksiyonunun +∞ ve −∞ yönlerindeki eğik asimptotlarını bul; ayrıca g(x) = x ln x fonksiyonunun x → +∞ yönünde neden eğik asimptotu olmadığını göster.',
            answer: 'f için m = lim[x→±∞] (1 + (arctan x)/x) = 1 (çünkü |arctan x| < π/2). b₊ = lim[x→+∞] arctan x = +π/2 ⇒ sağ EA y = x + π/2; b₋ = lim[x→−∞] arctan x = −π/2 ⇒ sol EA y = x − π/2 (iki paralel eğik asimptot). g(x) = x ln x için lim[x→+∞] g(x)/x = lim ln x = +∞ (sonlu m yok) ⇒ eğik asimptotu yoktur.',
            latex: R`y=x+\frac\pi2\ (x\to+\infty),\qquad y=x-\frac\pi2\ (x\to-\infty);\qquad \lim_{x\to+\infty}\frac{x\ln x}{x}=+\infty\ (\text{EA yok})`
          }
        ),
        deepDive: deep(
          [
            'Köklü bir eğrinin iki farklı eğik asimptota sahip olmasının arkasında temiz bir konik geometrisi yatar: y = √(x² + 2x + 5) = √((x + 1)² + 4) denkleminin karesini aldığımızda y² − (x + 1)² = 4 (y > 0) hiperbolünün üst kolu ortaya çıkar! Hiperbolün iki asimptotu (y − (x + 1))(y + (x + 1)) = 0 ⇒ y = x + 1 ve y = −x − 1 doğrularıdır; karekökün pozitif dalı tam olarak bu iki doğrunun üstünde yer alır (√((x + 1)² + 4) > |x + 1|).',
            'Transandant eğrilerde tek taraflı sürprizlere daima hazırlıklı ol: f(x) = x e^(1/x) fonksiyonu x → ±∞’da simetrik olarak y = x + 1 eğik asimptotuna yaklaşsa da, x = 0 kopukluğunun iki yanında bambaşka davranır! x → 0⁺ iken u = 1/x → +∞ dönüşümüyle eᵘ/u → +∞ (sağdan düşey asimptot!); oysa x → 0⁻ iken 1/x → −∞ olduğundan e^(1/x) → 0 ve x e^(1/x) → 0⁻ · 0 = 0 (soldan orijine sonlu yaklaşan açık uç!).',
            'Sivri uçlar (cusps), düşey teğetler ve logaritmik uç noktalar (x ln x için x → 0⁺) rasyonel fonksiyonlarda hiç görülmediği için sınavlarda öğrencileri en çok şaşırtan detaylardır. Örneğin x^(2/3)(x − 5) eğrisinde f′(x) = 5(x − 2)/(3x^(1/3)) ifadesi x → 0⁻ iken +∞’a, x → 0⁺ iken −∞’a gider: yani eğri (0, 0)’a soldan dik yükselip sağdan dik inerek yukarı bakan keskin bir sivri uç yerel maksimumu çizer; oysa x^(1/3) eğrisi her iki yanda +∞ eğimle düşey teğetten geçerek konkavlık değiştirir.'
          ],
          'Köklü, üstel, logaritmik veya ters trigonometrik eğrilerin eğik asimptotları ve sivri uçlu/asimetrik tam eğri çizimi sınav sorularında.',
          [
            'Evrensel EA formülü: m = lim f(x)/x ≠ 0 (sonlu) ve b = lim[f(x) − mx] (sonlu) — +∞ ve −∞ ayrı!',
            'Köklü hiperbol kolu √((x − h)² + k²): sağ EA y = x − h, sol EA y = −(x − h) (k² > 0 ⇒ daima üstte).',
            'Transandant EA: x e^(1/x) → y = x + 1 (t = 1/x); x + arctan x → y = x ± π/2.',
            'Sivri uç (f′: +∞ ↔ −∞, yerel uç) ile düşey teğetli büküm (f′: +∞ ↔ +∞) geometrik olarak ayrıdır.',
            'Logaritmik uç: x ln x (x > 0) için 0⁺ limiti 0’dır (DA değil!), x → +∞’da m = lim ln x = +∞ (EA yok).'
          ],
          '(a) f(x) = √(x² + 2x + 5) eğrisinin +∞ ve −∞ yönlerindeki eğik asimptotlarını bul; (b) g(x) = x e^(1/x) eğrisinin eğik asimptotunu ve x = 0 noktasındaki sağ/sol davranışını tam belirle.',
          [
            p('(a) x → +∞ (x > 0) için √(x²) = +x olduğundan m₊ = 1 çıkar; b₊ için eşlenikle çarpıp pay ve paydayı x’e böl.', R`m_+=\lim_{x\to+\infty}\sqrt{1+\frac2x+\frac{5}{x^2}}=1,\qquad b_+=\lim_{x\to+\infty}\frac{2x+5}{\sqrt{x^2+2x+5}+x}=\frac{2}{1+1}=1\ \Longrightarrow\ y=x+1`),
            p('x → −∞ (x < 0) için √(x²) = |x| = −x olduğundan m₋ = −1 çıkar; b₋ = lim[√(x² + 2x + 5) + x] limitinde eşlenik sonrası √(x² + 2x + 5) = −x√(1 + 2/x + 5/x²) işaretini koru.', R`m_-=-1,\qquad b_-=\lim_{x\to-\infty}\frac{2x+5}{\sqrt{x^2+2x+5}-x}=\lim_{x\to-\infty}\frac{2+5/x}{-\sqrt{1+2/x+5/x^2}-1}=\frac{2}{-2}=-1\ \Longrightarrow\ y=-x-1`),
            p('(b) g(x) = x e^(1/x) (x ≠ 0) için x → ±∞’da m = lim e^(1/x) = 1; b = lim x(e^(1/x) − 1) limitinde t = 1/x → 0 dönüşümüyle L’Hôpital (veya e tanımı) uygula.', R`m=\lim_{x\to\pm\infty}e^{1/x}=1,\qquad b=\lim_{t\to 0}\frac{e^t-1}{t}=1\ \Longrightarrow\ \text{EA: }y=x+1\ (x\to\pm\infty)`),
            p('g için x = 0’ı iki yönden ayrı incele: x → 0⁺’da u = 1/x → +∞ ile sağ düşey asimptot (+∞); x → 0⁻’da ise 0⁻ · e^(−∞) = 0 (sonlu açık uç!).', R`\lim_{x\to 0^+}x\,e^{1/x}=\lim_{u\to+\infty}\frac{e^u}{u}=+\infty\ (\text{sağ DA}),\qquad \lim_{x\to 0^-}x\,e^{1/x}=0^-\cdot 0=0`)
          ],
          'x → −∞ iken √(x² + 2x + 5) yerine −x√(1 + 2/x + 5/x²) değil +x√(...) yazıp sol eğik asimptotu kaybetmek ya da x e^(1/x) için x → 0⁻ limitini de +∞ sanmak.'
        )
      }
    ]
  };

  const extraChecklistByModule = {
    transcendentals: [
      'Ters fonksiyonun ikinci türevinde (f⁻¹)″(b) = −f″(a)/[f′(a)]³ formülünü a = f⁻¹(b) noktasında doğru uyguluyorum.',
      'ln|u(x)| türevinin u(x) < 0 dalında da u′(x)/u(x) verdiğini ve çok çarpanlı ifadelerde logaritmik türevi kullanabildiğimi biliyorum.',
      'cos(2 arctan x), sin(2 arccos x) gibi ters trigonometrik bileşkeleri dik üçgen ve bölge işaretiyle sadeleştiriyorum.',
      'Altı ters hiperbolik fonksiyonun logaritmik kapalı formüllerini ve tanım aralıklarını (arcsch’de |x| dâhil) ayırt ediyorum.'
    ],
    'lhopital-extrema': [
      '7 belirsiz biçim ile 0^(+∞) = 0, (+∞)^(+∞) = +∞ gibi belirsiz olmayan biçimleri birbirinden ayırıyorum.',
      'L’Hôpital salındığında veya döngüye girdiğinde baskın terime bölme ya da sıkıştırma yöntemine geçiyorum.',
      'Cauchy ODT’nin 0/0 L’Hôpital ispatındaki rolünü ve ODT ile eşitsizlik–sabitlik kanıtlarını kurabiliyorum.',
      'Açık veya sonsuz aralıklı optimizasyon sorularında tek kritik noktada 1. türev testiyle mutlak ekstremumu doğruluyorum.'
    ],
    'curve-analysis': [
      'Sivri uç ve köşe gibi sürekli ama türevsiz kritik noktalarda 1. türev testini, x^(1/3) gibi noktalarda düşey teğetli bükümü tanıyorum.',
      'f″(c) = 0 çıktığında ikinci türev testinin kararsız olduğunu bilip 1. türev tablosuna dönüyorum.',
      'R(x) = f(x) − (mx + b) kalanının işareti ve kökleriyle eğrinin eğik asimptotu kestiği noktaları belirliyorum.',
      'Köklü ve transandant eğrilerde m = lim f(x)/x ve b = lim(f(x) − mx) limitlerini +∞ ve −∞ için ayrı hesaplıyorum.'
    ]
  };

  for (const mod of content.modules) {
    const upgrades = upgradesByModule[mod.id];
    if (upgrades) {
      for (let i = 0; i < mod.sections.length; i++) {
        const existing = mod.sections[i];
        const patch = upgrades[existing.title];
        if (patch) {
          mod.sections[i] = { ...existing, ...patch, title: existing.title };
        }
      }
    }

    const additions = additionsByModule[mod.id];
    if (additions) {
      for (const sec of additions) {
        if (!mod.sections.some((s) => s.title === sec.title)) {
          mod.sections.push(sec);
        }
      }
    }

    const extraChecks = extraChecklistByModule[mod.id];
    if (extraChecks && Array.isArray(mod.checklist)) {
      for (const item of extraChecks) {
        if (!mod.checklist.includes(item)) {
          mod.checklist.push(item);
        }
      }
    }
  }
})();
