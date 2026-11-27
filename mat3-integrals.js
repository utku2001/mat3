/* MAT2001 9–15. hafta modülleri (detaylı konu anlatımı ve formül pekiştirmesi): İki katlı, Kutupsal/Jakobiyen, Üç katlı (Silindirik/Küresel) ve Eğrisel İntegraller + Green Teoremi. */
(() => {
  'use strict';
  const content = window.MAT3_CONTENT;
  const mindMap = window.MAT3_MIND_MAP;
  if (!content || !Array.isArray(content.modules)) return;
  const R = String.raw;
  const p = (text, latex) => ({ text, ...(latex ? { latex } : {}) });
  const step = (title, body, latex) => ({ title, body, ...(latex ? { latex } : {}) });
  const guide = (goal, steps, question, answer, latex) => ({ goal, steps, check: { question, answer, ...(latex ? { latex } : {}) } });
  const sec = (title, body, formula, formulaLatex, tip, g, deepDive) => ({ title, body, formula, formulaLatex, tip, guide: g, deepDive });

  const doubleIntegrals = {
    id: 'double-integrals',
    title: 'İki katlı integraller ve Jakobiyen',
    shortTitle: 'İki katlı',
    description: 'Tip I/Tip II bölgeleri kur, integrasyon sırasını değiştir ve fonksiyonel determinantı tanı.',
    duration: '2.5 saat',
    icon: 'integral',
    learningIntro: {
      prerequisites: ['Tek değişkenli belirli integral ve temel ilkel fonksiyonlar', 'Düzlemde doğru, parabol ve çember grafiklerinin kesişimini bulma', 'Kısmi türev ve 2×2 determinant hesabı'],
      symbols: [
        { symbol: '∬_R f dA', meaning: 'R düzlemsel bölgesi üzerinde f(x,y) fonksiyonunun iki katlı integrali.' },
        { symbol: 'dy dx / dx dy', meaning: 'Önce iç değişkenin (sınırları fonksiyon olabilir), sonra dış sabit sınırların entegre edilme sırası.' },
        { symbol: 'J(u,v)', meaning: 'Fonksiyonel determinant (Jakobiyen); kısmi türev matrisinin 2×2 determinantı.' }
      ],
      advice: 'Sınırları asla ezbere çevirme. Her soruda önce R bölgesini koordinat düzlemine küçükçe çiz, kesişim noktalarını bul ve okları dikey (Tip I) ya da yatay (Tip II) geçirerek sınırları oku.'
    },
    sections: [
      sec(
        'İki katlı integralin anlamı ve dikdörtgen bölgeler',
        'R = [a,b] × [c,d] kapalı dikdörtgeni üzerinde tanımlı sürekli bir f(x,y) fonksiyonunun iki katlı integrali, bölgeyi n×m küçük alt dikdörtgene bölüp f(xᵢ*, yⱼ*) ΔAᵢⱼ Riemann toplamlarının limitiyle tanımlanır. f(x,y) ≥ 0 olduğunda bu değer tabanı R, tavanı z = f(x,y) yüzeyi olan cismin hacmini; f işaret değiştiriyorsa xy düzleminin üstündeki ve altındaki net (işaretli) hacmi verir. Fubini Teoremi, sürekli fonksiyonlarda dikdörtgen bölgedeki iki katlı integrali iki tek değişkenli yinelenen integrale indirger ve sıranın (dy dx veya dx dy) sonucu değiştirmediğini garanti eder.',
        '∬[R] f(x,y) dA = ∫[a,b] ∫[c,d] f(x,y) dy dx = ∫[c,d] ∫[a,b] f(x,y) dx dy',
        [
          R`\iint_R f(x,y)\,dA=\lim_{m,n\to\infty}\sum_{i=1}^m\sum_{j=1}^n f(x_i^*,y_j^*)\,\Delta A_{ij}`,
          R`\text{Fubini: }\iint_{[a,b]\times[c,d]}f(x,y)\,dA=\int_a^b\left[\int_c^d f(x,y)\,dy\right]dx=\int_c^d\left[\int_a^b f(x,y)\,dx\right]dy`,
          R`\text{Ayrılabilirlik: }\iint_{[a,b]\times[c,d]}g(x)h(y)\,dA=\left(\int_a^b g(x)\,dx\right)\left(\int_c^d h(y)\,dy\right)`
        ],
        'Dikdörtgen [a,b]×[c,d] bölgesinde hem iç hem dış sınırlar sabit sayılardır; iç değişkene göre ilkel alırken diğer değişkeni tıpkı 3 veya 5 gibi bir sabit sayı say.',
        guide(
          'Dikdörtgen bölgede Fubini teoremi ve ayrılabilirlik kısayoluyla yinelenen integrali adım adım çöz.',
          [
            step('Dikdörtgen aralıklarını değişkenlere eşle', 'R = [a,b] × [c,d] ifadesinde ilk aralık x’e (a ≤ x ≤ b), ikinci aralık y’ye (c ≤ y ≤ d) aittir.', R`R=[a,b]\times[c,d]\ \Longleftrightarrow\ a\le x\le b,\quad c\le y\le d`),
            step('Ayrılabilir çarpım olup olmadığını kontrol et', 'İntegrand g(x)·h(y) biçimindeyse ve bölge dikdörtgense iki tek katlı integrali ayrı hesaplayıp çarp; örneğin x² eʸ iki bağımsız parçaya ayrılır.', R`\iint_{[0,1]\times[0,\ln 2]} x^2 e^y\,dA=\left(\int_0^1 x^2\,dx\right)\left(\int_0^{\ln 2} e^y\,dy\right)=\frac13\cdot 1=\frac13`),
            step('Ayrılabilir değilse iç integrali diğer değişkeni sabit tutarak al', 'dy dx sırasında x sabit tutulur, y’ye göre ilkel bulunup y = c ve y = d sınırları yalnız y yerine yazılır.', R`\int_1^3(x+2y)\,dy=\Bigl[xy+y^2\Bigr]_{y=1}^{y=3}=(3x+9)-(x+1)=2x+8`),
            step('Kalan tek değişkenli dış integrali tamamla', 'İç integralden gelen ifade artık yalnızca dış değişkeni içerir; gerekirse iki sırayı da hesaplayıp sağlamasını yap.')
          ],
          'R = [0,1] × [0,2] üzerinde ∬_R x y² dA integralinin değeri nedir?',
          'İntegrand g(x) = x ve h(y) = y² olarak ayrılır: (∫[0,1] x dx)(∫[0,2] y² dy) = (1/2) · (8/3) = 4/3.',
          R`\iint_{[0,1]\times[0,2]} xy^2\,dA=\left[\frac{x^2}{2}\right]_0^1\left[\frac{y^3}{3}\right]_0^2=\frac12\cdot\frac83=\frac43`
        ),
        {
          why: [
            'Tek değişkenli kalkülüste ∫[a,b] f(x) dx toplamı tabanı Δx, yüksekliği f(xᵢ*) olan ince şeritlerin alanlarını toplar. İki değişkene geçtiğimizde tabanı Δx·Δy, yüksekliği f(xᵢ*, yⱼ*) olan ince dikdörtgen prizmaların hacimleri toplanır.',
            'Fubini Teoremi bu iki boyutlu hacmi dilimleyerek hesaplar: önce x’i sabit tutup y ekseni boyunca bir kesit alanı A(x) = ∫[c,d] f(x,y) dy bulur, sonra bu kesit alanlarını x boyunca a’dan b’ye toplar. Aynı cismi x’e dik değil y’ye dik dilimlemek sonucu değiştirmez.',
            'İstatistikte iki bağımsız sürekli rastgele değişkenin ortak yoğunluğu f_{X,Y}(x,y) = f_X(x) f_Y(y) olduğundan dikdörtgen olasılık hesabı P(a ≤ X ≤ b, c ≤ Y ≤ d) = P(a ≤ X ≤ b) P(c ≤ Y ≤ d) doğrudan yukarıdaki ayrılabilirlik formülünden gelir.'
          ],
          when: 'Taban bölgesi [a,b] × [c,d] dikdörtgeni şeklinde verildiğinde veya yinelenen sabit sınırlı integral hesaplanırken.',
          reading: [
            'dA = dx dy = dy dx: sonsuz küçük dikdörtgen alan elemanı.',
            'A(x) = ∫[c,d] f(x,y) dy: sabit x düzlemindeki dikey kesit alanı.',
            'Fubini şartı: f, R üzerinde sürekli (veya sonlu sayıda düzgün eğri dışında sürekli ve sınırlı) olmalıdır.',
            'Ayrılabilirlik tuzağı: g(x)h(y) kuralı YALNIZCA dikdörtgen sabit sınırlı bölgelerde geçerlidir; üçgen/disk bölgelerinde uygulanamaz!'
          ],
          worked: {
            question: 'R = [0, 2] × [1, 3] üzerinde ∬_R (x + 2y) dA integralini her iki sırayla hesaplayarak Fubini’yi doğrula.',
            steps: [
              p('Önce dy dx sırasını seç: x dışta [0,2], y içte [1,3]. İç integralde x sabit katsayı gibi davranır.', R`\int_1^3(x+2y)\,dy=\Bigl[xy+y^2\Bigr]_{y=1}^{y=3}=(3x+9)-(x+1)=2x+8`),
              p('Elde edilen x fonksiyonunu dış sınır [0,2] üzerinde entegre et.', R`\int_0^2(2x+8)\,dx=\Bigl[x^2+8x\Bigr]_0^2=4+16=20`),
              p('Şimdi ters sıra dx dy ile kontrol edelim: önce y sabitken x’e göre iç integral alınır.', R`\int_0^2(x+2y)\,dx=\Bigl[\frac{x^2}{2}+2xy\Bigr]_{x=0}^{x=2}=2+4y`),
              p('Dış integrali y ∈ [1,3] üzerinde tamamla; iki sıranın da 20 verdiği doğrulanır.', R`\int_1^3(2+4y)\,dy=\Bigl[2y+2y^2\Bigr]_1^3=(6+18)-(2+2)=20`)
            ]
          },
          mistake: 'Ayrılabilirlik kısayolunu üçgen veya parabol sınırlı genel bölgelerde kullanmak, ya da iç integralde sınırları yanlış değişkene yerleştirmek.'
        }
      ),
      sec(
        'Genel bölgeler: Tip I ve Tip II',
        'R bölgesi dikdörtgen değil de eğrilerle çevrili genel bir bölge olduğunda iç integralin sınırları dış değişkenin fonksiyonları hâline gelir. Tip I (x-basit) bölgede x sabit [a,b] aralığında değişirken her x için y alttaki g₁(x) eğrisinden üstteki g₂(x) eğrisine gider (dikey tarama okları). Tip II (y-basit) bölgede ise y sabit [c,d] aralığındayken x soldaki h₁(y) eğrisinden sağdaki h₂(y) eğrisine gider (yatay tarama okları). Bölgeyi çizip tek bir ok türüyle taranabilen tipi seçmek işlemi yarıya indirir.',
        'Tip I: ∫[a,b] ∫[g₁(x), g₂(x)] f dy dx  ·  Tip II: ∫[c,d] ∫[h₁(y), h₂(y)] f dx dy',
        [
          R`\text{Tip I (dikey): }D=\{(x,y):\ a\le x\le b,\ g_1(x)\le y\le g_2(x)\}\ \Longrightarrow\ \iint_D f\,dA=\int_a^b\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy\,dx`,
          R`\text{Tip II (yatay): }D=\{(x,y):\ c\le y\le d,\ h_1(y)\le x\le h_2(y)\}\ \Longrightarrow\ \iint_D f\,dA=\int_c^d\int_{h_1(y)}^{h_2(y)}f(x,y)\,dx\,dy`,
          R`\text{Bölge ayrışımı: }D=D_1\cup D_2\text{ (içleri ayrık)}\ \Longrightarrow\ \iint_D f\,dA=\iint_{D_1}f\,dA+\iint_{D_2}f\,dA`
        ],
        'Dış integralin sınırları her zaman sabit sayı olmalıdır; dış integralde x veya y değişkeni görüyorsan sınırlar kesinlikle hatalıdır.',
        guide(
          'Eğrilerle sınırlı R bölgesini çiz, Tip I ile Tip II’yi karşılaştır ve en az parçalı integrali kur.',
          [
            step('Sınır eğrilerinin kesişim noktalarını çöz ve bölgeyi çiz', 'Eğri denklemlerini eşitleyerek köşe noktalarını bul; bu noktaların x ve y koordinatları sabit dış sınır adaylarıdır.', R`y=x\text{ ve }y=x^2\ \Longrightarrow\ x^2=x\ \Longrightarrow\ (0,0),\ (1,1)`),
            step('Tip I için dikey, Tip II için yatay oklar geçir', 'Dikey ok hep aynı alt eğriden girip aynı üst eğriden çıkıyorsa Tip I tek integraldir; okun girdiği veya çıktığı eğri değişiyorsa yatay Tip II’yi dene.'),
            step('Gerekirse bölgeyi kesişim doğrusundan ikiye böl', 'Ne dikey ne yatay ok tek parça vermiyorsa D = D₁ ∪ D₂ şeklinde iki ayrı alt bölgede integralleri topla.', R`\iint_D f\,dA=\int_a^m\int_{g_1}^{g_2}f\,dy\,dx+\int_m^b\int_{g_1}^{g_3}f\,dy\,dx`),
            step('İç integrali dış değişken cinsinden bırakıp dış integrali çöz', 'Tip I’de y integralinin sonucu yalnız x’e bağlıdır; sonra a’dan b’ye x integralini al.', R`\int_0^1\int_{x^2}^x 2x\,dy\,dx=\int_0^1 2x(x-x^2)\,dx=\frac16`)
          ],
          'y = x − 1 doğrusu ile y² = 2x + 6 parabolünün sınırladığı bölgede Tip I mi yoksa Tip II mi tek integral verir?',
          'Tip II (dx dy). Yatay ok soldan hep x = (y²−6)/2 parabolüne girer, sağdan hep x = y + 1 doğrusundan çıkar (−2 ≤ y ≤ 4). Tip I seçilseydi x = −1 noktasında bölgeyi ikiye bölmek gerekirdi.',
          R`D=\left\{(x,y):\ -2\le y\le 4,\ \frac{y^2-6}{2}\le x\le y+1\right\}\ \Longrightarrow\ \int_{-2}^4\int_{(y^2-6)/2}^{y+1}f(x,y)\,dx\,dy`
        ),
        {
          why: [
            'Gerçek problemlerde entegrasyon bölgeleri üçgenler, parabol aralıkları ve eğri kesişimleridir. Sabit dikdörtgen sınırlarının dışına çıkmanın yolu, bir değişkeni sabit aralıkta tararken diğer değişkeni o sabit değerdeki alt/üst (veya sol/sağ) eğriler arasında kısıtlamaktır.',
            'Hangi tipin seçileceği iki kriterle belirlenir: (1) bölgeyi tek parçada bölmeksizin kapsayan yön hangisi? (2) f(x,y) fonksiyonunun önce y’ye göre mi yoksa x’e göre mi integrali daha kolay?',
            'Sınırların doğruluğunu test etmenin kesin yolu şudur: içteki sınır fonksiyonları yalnızca dış değişkene bağlı olmalı, dıştaki sınırlar ise mutlaka sabit reel sayılar olmalıdır.'
          ],
          when: '“y = g₁(x), y = g₂(x) veya x = h₁(y), x = h₂(y) eğrileriyle sınırlı bölge üzerinde ∬_R f dA hesaplayınız” sorularında.',
          reading: [
            'g₁(x) ≤ y ≤ g₂(x): aynı dikey x çizgisi üzerinde altta kalan g₁, üstte kalan g₂ eğrisi.',
            'h₁(y) ≤ x ≤ h₂(y): aynı yatay y çizgisi üzerinde solda kalan h₁, sağda kalan h₂ eğrisi.',
            'Kesişim noktası: alt ve üst sınırların çakışıp bölgenin kapandığı köşe koordinatları.',
            'İç-dış kuralı: dy dx sırasının sonucu x’siz bir sayıdır; ara adımda y kalmışsa sınırlar yanlış yazılmıştır.'
          ],
          worked: {
            question: 'y = x doğrusu ile y = x² parabolü arasında kalan bölge üzerinde ∬_R (x + 2y) dA integralini hesapla.',
            steps: [
              p('Kesişim noktalarını bul: x² = x ⇒ x(x − 1) = 0 ⇒ (0,0) ve (1,1). [0,1] aralığında x ≥ x² olduğundan y = x üstte, y = x² alttadır.'),
              p('Tip I sınırlarını kur ve y’ye göre iç integrali al (x sabit tutulur).', R`\int_0^1\int_{x^2}^x(x+2y)\,dy\,dx=\int_0^1\Bigl[xy+y^2\Bigr]_{y=x^2}^{y=x}dx`),
              p('Üst sınır y = x ve alt sınır y = x² değerlerini yerleştirip sadeleştir.', R`\int_0^1\Bigl[(x^2+x^2)-(x^3+x^4)\Bigr]\,dx=\int_0^1\bigl(2x^2-x^3-x^4\bigr)\,dx`),
              p('Polinomun dış integralini [0,1] aralığında bitir.', R`\left[\frac{2x^3}{3}-\frac{x^4}{4}-\frac{x^5}{5}\right]_0^1=\frac23-\frac14-\frac15=\frac{40-15-12}{60}=\frac{13}{60}`)
            ]
          },
          mistake: '[0,1] aralığında x²’yi x’ten büyük sanıp sınırları ters yazmak (sonuç eksi çıkar!) veya kesişim noktasını bulmadan rastgele [0,2] gibi sabit sınır almak.'
        }
      ),
      sec(
        'İntegrasyon sırasını değiştirme',
        'Bazı yinelenen integrallerde iç fonksiyon (örneğin e^(y²), sin(x²), cos(y²), sin(y)/y veya √(1+x³)) temel fonksiyonlarla kapalı bir ilkele sahip değildir ve verildiği sırada hesaplanamaz. Bu durumda verilen dış ve iç sınırlardan düzlemsel R bölgesini yeniden inşa eder, bölgeyi koordinat düzleminde çizer ve Tip I’den Tip II’ye (veya Tip II’den Tip I’e) geçerek integrasyon sırasını değiştiririz. Yeni sıradaki ilk integral dışarıya ek bir x veya y çarpanı üreterek imkânsız görünen integrali sıradan bir u-dönüşümüne çevirir.',
        '∫[a,b] ∫[g₁(x), g₂(x)] f dy dx  =  ∫[c,d] ∫[h₁(y), h₂(y)] f dx dy',
        [
          R`\int_0^1\int_x^1 e^{y^2}\,dy\,dx\ \xrightarrow{\text{Tip I}\to\text{Tip II}}\ \int_0^1\int_0^y e^{y^2}\,dx\,dy=\int_0^1 y\,e^{y^2}\,dy=\frac{e-1}{2}`,
          R`\int_0^1\int_y^1 \frac{\sin x}{x}\,dx\,dy\ \xrightarrow{\text{Tip II}\to\text{Tip I}}\ \int_0^1\int_0^x \frac{\sin x}{x}\,dy\,dx=\int_0^1 \sin x\,dx=1-\cos 1`,
          R`a\le x\le b,\ g_1(x)\le y\le g_2(x)\ \Longleftrightarrow\ \text{R’yi çiz}\ \Longleftrightarrow\ c\le y\le d,\ h_1(y)\le x\le h_2(y)`
        ],
        'Sıra değiştirirken sınırları asla doğrudan yer değiştirme! Önce eşitsizliklerden bölgeyi çiz, eğri denklemlerini diğer değişken cinsinden çöz (y = x² ⇔ x = √y) ve yeni sınırları çizimden oku.',
        guide(
          'Hesaplanamayan bir yinelenen integralde bölge çizimi yaparak integrasyon sırasını sistematik tersine çevir.',
          [
            step('Verilen sınırları eşitsizlik sistemine dök', 'Dış integral sabit aralığı, iç integral ise alt/üst veya sol/sağ sınır eğrilerini verir.', R`\int_0^4\int_{\sqrt y}^2 f(x,y)\,dx\,dy\ \Longrightarrow\ 0\le y\le 4,\quad \sqrt y\le x\le 2`),
            step('Sınır eğrilerini çiz ve kesişimleri işaretle', 'x = √y (yani y = x², x ≥ 0) eğrisi, x = 2 düşey doğrusu ve y = 0 ekseni arasında kalan bölgeyi tara.'),
            step('Yeni sıraya göre dikey/yatay okla sınırları yeniden oku', 'dy dx sırası için x soldan 0’dan sağda 2’ye gider; her x’te y altta 0’dan üstte y = x² parabolüne çıkar.', R`\int_0^2\int_0^{x^2} f(x,y)\,dy\,dx`),
            step('İç integralden doğan çarpanla u-dönüşümünü uygula', 'Yeni iç integral sabit olan dış fonksiyonu uzunlukla çarpar ve u-dönüşümünü doğrudan açar.', R`\int_0^2\int_0^{x^2}\frac{1}{\sqrt{1+x^3}}\,dy\,dx=\int_0^2\frac{x^2}{\sqrt{1+x^3}}\,dx=\left[\frac23\sqrt{1+x^3}\right]_0^2=\frac43`)
          ],
          '∫[0,4] ∫[√y, 2] f(x,y) dx dy integralinin sırası dy dx yapıldığında yeni sınırlar ne olur?',
          'x = √y ⇒ y = x² ve x ≥ 0. 0 ≤ x ≤ 2 aralığında y alttan 0’dan üstten x²’ye gider: ∫[0,2] ∫[0,x²] f(x,y) dy dx.',
          R`\int_0^4\int_{\sqrt y}^2 f(x,y)\,dx\,dy=\int_0^2\int_0^{x^2} f(x,y)\,dy\,dx`
        ),
        {
          why: [
            'e^(y²), sin(x²), cos(y²), e^(x)/x gibi fonksiyonlar ilkel fonksiyonu temel fonksiyonlarla ifade edilemeyen klasik örneklerdir. Bir sınav sorusunda iç integralin hemen bu kalıplardan biri olduğunu görüyorsan, soru açıkça “sıra değiştir” işaretini veriyor demektir.',
            'Sıra değiştirildiğinde içteki integralde bu zor fonksiyon sabit çarpan gibi dışarı çıkar ve iç integral sadece üst sınır eksi alt sınır farkını (örneğin y − 0 = y veya x² − 0 = x²) üretir. İşte bu gelen y veya x² çarpanı tam olarak u = y² veya u = 1 + x³ dönüşümünün diferansiyelidir.',
            'İki parçalı bir bölge (örneğin iki ayrı Tip I integralin toplamı) sıra değiştirildiğinde tek bir Tip II integrale de birleşebilir; bu yüzden köşe noktalarını mutlaka koordinat sisteminde işaretle.'
          ],
          when: 'İç integral kapalı ilkele sahip değilse veya soruda “integrasyon sırasını değiştirerek hesaplayınız” deniyorsa.',
          reading: [
            'x = √y (y ≥ 0): y = x² parabolünün yalnız sağ koludur (x ≥ 0).',
            'x = −√y: y = x² parabolünün sol koludur (x ≤ 0).',
            'İki integralin birleşimi: ortak kenarı paylaşan iki komşu bölge ters sırada tek integrale inebilir.',
            'Geometrik sağlama: eski ve yeni bölgenin alanını (f = 1 koyarak) karşılaştırmak sınır doğruluğunu hemen test eder.'
          ],
          worked: {
            question: '∫[0,2] ∫[x/2, 1] cos(y²) dy dx integralini integrasyon sırasını değiştirerek hesapla.',
            steps: [
              p('Verilen bölge eşitsizliklerini yaz: 0 ≤ x ≤ 2 ve x/2 ≤ y ≤ 1. Sınırlar x = 0, y = 1 ve y = x/2 doğrularıdır; üçgenin köşeleri (0,0), (0,1), (2,1) olur.'),
              p('y = x/2 doğrusunu x cinsinden çöz: x = 2y. Tip II (dx dy) için yatay ok solda x = 0’dan girer, sağda x = 2y’den çıkar; y ise 0’dan 1’e gider.', R`\int_0^2\int_{x/2}^1\cos(y^2)\,dy\,dx=\int_0^1\int_0^{2y}\cos(y^2)\,dx\,dy`),
              p('İç x integralini al: cos(y²) sabit olduğundan sonuç 2y cos(y²) olur.', R`\int_0^1 \Bigl[x\cos(y^2)\Bigr]_{x=0}^{x=2y}dy=\int_0^1 2y\cos(y^2)\,dy`),
              p('u = y² ⇒ du = 2y dy dönüşümüyle sınırlar u ∈ [0,1] kalır ve integral tamamlanır.', R`\int_0^1\cos u\,du=\Bigl[\sin u\Bigr]_0^1=\sin 1-\sin 0=\sin 1`)
            ]
          },
          mistake: '∫[0,2] ∫[x/2, 1] sınırlarını doğrudan ters çevirip ∫[x/2, 1] ∫[0,2] yazmak; dış sınır asla değişken içeremez!'
        }
      ),
      sec(
        'İki katlı integralle alan, hacim ve ortalama değer',
        'İki katlı integral yalnızca soyut bir hesap değil, düzlem ve uzay geometrisinin temel ölçüm aracıdır. İntegrand f(x,y) = 1 alındığında ∬_R 1 dA doğrudan R bölgesinin alanını verir. İki yüzey z_alt(x,y) ≤ z ≤ z_üst(x,y) arasında sıkışan katı cismin hacmi ∬_R (z_üst − z_alt) dA ile bulunur. Ayrıca f fonksiyonunun R üzerindeki ortalama değeri f_ort = (1/Alan(R)) ∬_R f dA, değişken yoğunluklu ince bir levhanın kütlesi ise m = ∬_R δ(x,y) dA formülüyle hesaplanır.',
        'Alan(R) = ∬[R] 1 dA  ·  V = ∬[R] (z_üst − z_alt) dA  ·  f_ort = (1/Alan(R)) ∬[R] f dA',
        [
          R`\mathrm{Alan}(R)=\iint_R 1\,dA,\qquad V=\iint_R \bigl(z_{\text{üst}}(x,y)-z_{\text{alt}}(x,y)\bigr)\,dA`,
          R`f_{\text{ort}}=\frac{1}{\mathrm{Alan}(R)}\iint_R f(x,y)\,dA,\qquad m=\iint_R \delta(x,y)\,dA`,
          R`\text{Kütle merkezi (2B levha): }\bar x=\frac{1}{m}\iint_R x\delta(x,y)\,dA,\qquad \bar y=\frac{1}{m}\iint_R y\delta(x,y)\,dA`
        ],
        'Hacim sorularında taban bölgesi R açıkça verilmemişse üst ve alt yüzeyleri eşitleyerek (z_üst = z_alt) veya birinci sekizlide z = 0 koyarak R gölgesini xy düzleminde önce kendin bul.',
        guide(
          'Alan, iki yüzey arası hacim, ortalama değer ve 2B levha kütlesi için doğru integrandı ve R tabanını kur.',
          [
            step('İstenen büyüklüğe göre integrandı seç', 'Alan için 1, hacim için z_üst − z_alt, kütle için δ(x,y), olasılık için ortak yoğunluk f(x,y) kullanılır.', R`\mathrm{Alan}\to 1,\qquad \mathrm{Hacim}\to z_{\text{üst}}-z_{\text{alt}},\qquad \mathrm{Kütle}\to\delta(x,y)`),
            step('Taban izdüşümü R’yi kesişim eğrisinden belirle', 'İki yüzey z = f₁(x,y) ve z = f₂(x,y) kesişiyorsa f₁(x,y) = f₂(x,y) denklemi R’nin sınır eğrisini verir.', R`z_{\text{üst}}=z_{\text{alt}}\ \Longrightarrow\ \partial R\text{ (xy düzlemindeki sınır)}`),
            step('Hangi yüzeyin üstte olduğunu iç noktada test et', 'R’nin içinden kolay bir (x₀, y₀) noktası seçip z_üst(x₀,y₀) ≥ z_alt(x₀,y₀) olduğunu doğrula; böylece hacmin eksi çıkmasını önlersin.'),
            step('Ortalama değerde sonucu Alan(R)’ye böl', 'f_ort hesabında payda olan ∬_R 1 dA değerini ayrıca hesapla veya geometriden (üçgen, dikdörtgen, daire) doğrudan yaz.', R`f_{\text{ort}}=\frac{\iint_R f\,dA}{\iint_R 1\,dA}`)
          ],
          'R = [0,2] × [0,3] dikdörtgeni üzerinde f(x,y) = x + y fonksiyonunun ortalama değeri nedir?',
          'Alan(R) = 2·3 = 6. ∬_R (x+y) dA = ∫[0,2] [xy + y²/2]₀³ dx = ∫[0,2] (3x + 9/2) dx = 6 + 9 = 15. Ortalama değer 15/6 = 5/2.',
          R`f_{\text{ort}}=\frac{1}{6}\int_0^2\int_0^3(x+y)\,dy\,dx=\frac{15}{6}=\frac52`
        ),
        {
          why: [
            'Tek değişkenli kalkülüste ∫[a,b] (f_üst − f_alt) dx iki eğri arasındaki alanı verir. İki değişkenli ortamda her (x,y) ∈ R taban noktası üzerinde yüksekliği z_üst(x,y) − z_alt(x,y) olan ince dikey sütunların hacmini toplamak aynı fikrin 3B karşılığıdır.',
            'Ortalama değer formülü, f(x,y) yüzeyinin altında kalan hacmi aynı R tabanına sahip düz bir prizmaya yaydığımızda yüksekliğin kaç olacağını söyler: Hacim = f_ort · Alan(R).',
            'YTÜ İstatistik öğrencileri için kritik bağ: iki sürekli rastgele değişkenin ortak yoğunluk fonksiyonu f(x,y) ≥ 0 için ∬_{ℝ²} f(x,y) dA = 1 şartı ve herhangi bir A olayı için P((X,Y) ∈ A) = ∬_A f(x,y) dA hesabı tamamen bu bölümün uygulamasıdır.'
          ],
          when: '“Birinci sekizlideki dörtyüzlü/katı hacmi”, “iki yüzey arası hacim”, “ortalama sıcaklık/değer” veya “2B olasılık/kütle” sorularında.',
          reading: [
            'Birinci sekizli: x ≥ 0, y ≥ 0, z ≥ 0 bölgesi (üç koordinat düzlemiyle sınırlı).',
            'z_üst − z_alt ≥ 0: R boyunca negatif olmayan sütun yüksekliği.',
            'δ(x,y): birim alan başına düşen yüzeysel kütle yoğunluğu.',
            'P((X,Y) ∈ R): f ortak yoğunluk fonksiyonu olduğunda ∬_R f(x,y) dA olasılık değeri.'
          ],
          worked: {
            question: 'z = 6 − 2x − 3y düzleminin birinci sekizlide (x ≥ 0, y ≥ 0, z ≥ 0) sınırladığı dörtyüzlünün hacmini hesapla.',
            steps: [
              p('z = 0 taban düzlemini koyarak R taban üçgenini bul: 2x + 3y = 6, x ≥ 0, y ≥ 0. Eksen kesimleri (3,0) ve (0,2) olur.', R`R=\left\{(x,y):\ 0\le x\le 3,\ 0\le y\le 2-\frac23 x\right\}`),
              p('Üst yüzey z = 6 − 2x − 3y, alt yüzey z = 0 olduğundan Tip I hacim integralini kur.', R`V=\int_0^3\int_0^{2-\frac23 x}(6-2x-3y)\,dy\,dx`),
              p('İç y integralini hesapla ve sadeleştir (u = 2 − 2x/3 yazmak cebiri çok temizler: 6 − 2x = 3u).', R`\int_0^u(3u-3y)\,dy=\left[3uy-\frac{3y^2}{2}\right]_0^u=\frac32 u^2=\frac32\left(2-\frac23 x\right)^2=\frac23(3-x)^2`),
              p('Dış x integralini [0,3] aralığında tamamla; geometrik piramit formülü (1/3)·Taban·Yükseklik = (1/3)·3·6 = 6 ile sağlama yap.', R`V=\frac23\int_0^3(3-x)^2\,dx=\frac23\left[-\frac{(3-x)^3}{3}\right]_0^3=\frac23\cdot 9=6`)
            ]
          },
          mistake: 'Birinci sekizli dörtyüzlüsünde taban üçgeni 2x + 3y ≤ 6 yerine [0,3] × [0,2] dikdörtgenini almak (üçgenin dışındaki bölgede z negatif çıkar ve yanlış hacim bulunur!).'
        }
      ),
      sec(
        'Fonksiyonel determinant (Jakobiyen) kavramı',
        'Düzlemde (x,y) = T(u,v) = (x(u,v), y(u,v)) biçiminde C¹ sınıflı bir koordinat dönüşümü verildiğinde, bu dönüşümün yerel olarak alanları kaç kat büyütüp küçülttüğünü fonksiyonel determinant (Jakobiyen) ölçer. İki değişkende Jakobiyen J(u,v) = ∂(x,y)/∂(u,v), x ve y’nin u, v’ye göre birinci kısmi türevlerinden oluşan 2×2 matrisin determinantıdır. Dönüşüm yerel olarak tersinirse ters dönüşümün Jakobiyeni çarpımsal terstir: ∂(x,y)/∂(u,v) = 1 / [∂(u,v)/∂(x,y)]. Üç boyutta aynı kavram 3×3 determinantla hacim ölçeğini verir.',
        'J(u,v) = ∂(x,y)/∂(u,v) = x_u y_v − x_v y_u  ·  ∂(x,y)/∂(u,v) · ∂(u,v)/∂(x,y) = 1',
        [
          R`J(u,v)=\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}\dfrac{\partial x}{\partial u}&\dfrac{\partial x}{\partial v}\\[6pt]\dfrac{\partial y}{\partial u}&\dfrac{\partial y}{\partial v}\end{vmatrix}=x_u y_v-x_v y_u`,
          R`\text{Ters Jakobiyen: }\frac{\partial(x,y)}{\partial(u,v)}=\left(\frac{\partial(u,v)}{\partial(x,y)}\right)^{-1}=\frac{1}{u_x v_y-u_y v_x}`,
          R`\text{3B Jakobiyen: }\frac{\partial(x,y,z)}{\partial(u,v,w)}=\begin{vmatrix}x_u&x_v&x_w\\y_u&y_v&y_w\\z_u&z_v&z_w\end{vmatrix},\qquad dA=|J(u,v)|\,du\,dv`
        ],
        'Eğer soru u = u(x,y), v = v(x,y) biçiminde verildiyse x ve y’yi zahmetle çözmeye çalışmadan önce ∂(u,v)/∂(x,y) determinantını hesaplayıp 1’e böl.',
        guide(
          'Verilen 2B veya 3B koordinat dönüşümünün Jakobiyen determinantını ve ters Jakobiyenini hatasız hesapla.',
          [
            step('Kısmi türev matrisini satır bazında düzenle', '1. satır x’in (u,v) kısmi türevleri, 2. satır y’nin (u,v) kısmi türevleridir (sütun transpozu determinantı değiştirmez ama tutarlı satır düzeni hatayı önler).', R`\begin{pmatrix}x_u&x_v\\y_u&y_v\end{pmatrix}`),
            step('2×2 determinantı ana köşegen eksi ters köşegen olarak al', 'x_u y_v − x_v y_u farkını sadeleştir; kutupsal dönüşümde cos²θ + sin²θ = 1 özdeşliği hemen r verir.', R`\frac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{vmatrix}=r(\cos^2\theta+\sin^2\theta)=r`),
            step('Ters dönüşüm verilmişse 1 / J_ters kuralını kullan', 'u, v ifadeleri x, y cinsinden hazırsa ∂(u,v)/∂(x,y) bulup çarpmaya göre tersini al.', R`\frac{\partial(x,y)}{\partial(u,v)}=\frac{1}{\partial(u,v)/\partial(x,y)}`),
            step('Alan/hacim ölçeği için mutlak değer al', 'Determinantın işareti yönelim korumasını (pozitif) veya ters çevirmesini (negatif) gösterir; integraldeki ölçek her zaman |J|’dir.', R`\Delta A\approx\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\Delta u\,\Delta v`)
          ],
          'x = 2u + v, y = u − 3v dönüşümünün Jakobiyen determinantı J(u,v) ve alan ölçeği |J| nedir?',
          'x_u = 2, x_v = 1, y_u = 1, y_v = −3 ⇒ J(u,v) = 2(−3) − 1·1 = −7. Alan ölçeği |J| = 7’dir.',
          R`J(u,v)=\begin{vmatrix}2&1\\1&-3\end{vmatrix}=-6-1=-7,\qquad |J(u,v)|=7`
        ),
        {
          why: [
            'uv-düzleminde kenarları Δu ve Δv olan küçücük bir dikdörtgen T(u,v) = (x(u,v), y(u,v)) altında xy-düzleminde kenar vektörleri yaklaşık r_u Δu = (x_u, y_u)Δu ve r_v Δv = (x_v, y_v)Δv olan küçük bir paralelkenara dönüşür. İki vektörün kurduğu paralelkenar alanı tam olarak |x_u y_v − x_v y_u| Δu Δv = |J(u,v)| Δu Δv olur.',
            'Tek değişkenli integralde x = g(u) ⇒ dx = g′(u) du dönüşümündeki g′(u) türev çarpanının iki ve üç boyuttaki doğrudan genellemesi Jakobiyen determinantıdır.',
            'YTÜ İstatistik MAT2001 Bologna planında 9. haftada fonksiyonel determinantın öğretilmesinin iki büyük amacı vardır: 10–11. haftalardaki kutupsal ve genel iki katlı integral dönüşümleri ile Olasılık teorisindeki ortak dağılım dönüşümleri f_{U,V}(u,v) = f_{X,Y}(x,y)|J|.'
          ],
          when: '“Fonksiyonel determinantı (Jakobiyeni) bulunuz” veya çok katlı integralde ve istatistiksel değişken dönüşümünde dA/dV ölçeği kurulurken.',
          reading: [
            '∂(x,y)/∂(u,v): eski koordinatların yeni koordinatlara göre türev determinantı.',
            'J ≠ 0: dönüşümün yerel olarak bire bir ve tersinir olmasının (Ters Fonksiyon Teoremi) temel koşulu.',
            'J < 0: dönüşümün düzlem yönelimini ters çevirdiğini söyler; alan katsayısı için |J| > 0 alınır.',
            '∂(x,y)/∂(u,v) · ∂(u,v)/∂(x,y) = 1: zincir kuralının matris determinantları üzerindeki karşılığı.'
          ],
          worked: {
            question: 'u = x + 2y, v = x − y dönüşümü için hem ∂(u,v)/∂(x,y) hem ∂(x,y)/∂(u,v) değerlerini hesapla ve doğrudan çözerek doğrula.',
            steps: [
              p('Verilen u(x,y) ve v(x,y) ifadelerinin kısmi türevlerinden ters Jakobiyeni kur: uₓ = 1, uᵧ = 2, vₓ = 1, vᵧ = −1.', R`\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}1&2\\1&-1\end{vmatrix}=1(-1)-2(1)=-3`),
              p('Ters Jakobiyen kuralıyla aranan ∂(x,y)/∂(u,v) değerini anında yaz.', R`\frac{\partial(x,y)}{\partial(u,v)}=\frac{1}{-3}=-\frac13,\qquad \left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac13`),
              p('Doğrulama için lineer sistemi x ve y cinsinden açıkça çöz: u − v = 3y ⇒ y = (u−v)/3 ve x = v + y = (u+2v)/3.', R`x=\frac13 u+\frac23 v,\qquad y=\frac13 u-\frac13 v`),
              p('Açık ifadenin determinantını hesaplayarak −1/3 sonucunun birebir tuttuğunu gör.', R`\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}\frac13&\frac23\\[4pt]\frac13&-\frac13\end{vmatrix}=-\frac19-\frac29=-\frac13`)
            ]
          },
          mistake: 'Ters dönüşüm determinantı ∂(u,v)/∂(x,y) = −3 değerini ters çevirmeden doğrudan dA = 3 du dv diye koymak! Doğru ölçek |∂(x,y)/∂(u,v)| = 1/3’tür.'
        }
      )
    ],
    examples: [
      {
        title: 'Genel bölgede iki katlı integral',
        question: 'y = 0, y = 2x ve x = 2 ile sınırlı üçgen üzerinde ∬_R (x + y) dA değerini hesapla.',
        steps: [
          'Üç doğrunun kesişimleriyle köşe noktalarını belirle: (0,0), (2,0) ve (2,4).',
          'Tip I (dikey) seç: 0 ≤ x ≤ 2 sabit aralığında her x için y alttan 0’dan üstten y = 2x doğrusuna gider.',
          'İç y integralini x sabitken hesapla: ∫[0,2x] (x+y) dy = [xy + y²/2]₀^(2x) = 2x² + 2x² = 4x².',
          'Dış x integralini [0,2] üzerinde bitir: ∫[0,2] 4x² dx = [4x³/3]₀² = 32/3.'
        ],
        formulaLatex: R`\iint_R(x+y)\,dA=\int_0^2\int_0^{2x}(x+y)\,dy\,dx=\int_0^2 4x^2\,dx=\left[\frac{4x^3}{3}\right]_0^2=\frac{32}{3}`,
        answer: '32/3'
      },
      {
        title: 'Sıra değiştirerek imkânsız integrali çöz',
        question: '∫[0,1] ∫[y,1] sin(x²) dx dy integralini integrasyon sırasını değiştirerek hesapla.',
        steps: [
          'Verilen bölge 0 ≤ y ≤ 1 ve y ≤ x ≤ 1 üçgenidir; köşe noktaları (0,0), (1,0) ve (1,1) olur.',
          'sin(x²) fonksiyonunun temel ilkel fonksiyonu olmadığından Tip II (dx dy) yerine Tip I (dy dx) sırasına geçilir.',
          'Bölge çiziminden yeni sınırlar okunur: 0 ≤ x ≤ 1 ve her x için 0 ≤ y ≤ x.',
          'İç y integralinden x çarpanı gelir: ∫[0,1] x sin(x²) dx; u = x², du = 2x dx dönüşümüyle (1 − cos 1)/2 elde edilir.'
        ],
        formulaLatex: R`\int_0^1\int_y^1\sin(x^2)\,dx\,dy=\int_0^1\int_0^x\sin(x^2)\,dy\,dx=\int_0^1 x\sin(x^2)\,dx=\left[-\frac12\cos(x^2)\right]_0^1=\frac{1-\cos 1}{2}`,
        answer: '(1 − cos 1)/2'
      },
      {
        title: 'Doğrusal dönüşümde Jakobiyen',
        question: 'x = 3u + v, y = u − 2v dönüşümünün fonksiyonel determinantı J(u,v) ve alan ölçeği |J| kaçtır?',
        steps: [
          'Kısmi türevleri sırayla yaz: x_u = 3, x_v = 1, y_u = 1, y_v = −2.',
          '2×2 Jakobiyen determinantını kur: J(u,v) = x_u y_v − x_v y_u = 3(−2) − 1·1 = −7.',
          'Negatif işaret dönüşümün düzlem yönelimini ters çevirdiğini gösterir.',
          'İki katlı integralde alan ölçekleme çarpanı mutlak değerle |J(u,v)| = 7 olarak kullanılır.'
        ],
        formulaLatex: R`J(u,v)=\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}3&1\\1&-2\end{vmatrix}=-7,\qquad dA=|J(u,v)|\,du\,dv=7\,du\,dv`,
        answer: 'J(u,v) = −7, alan ölçeği |J| = 7'
      }
    ],
    questions: [
      { id: 'double-integrals-1', question: 'R = [0,1] × [0,2] üzerinde ∬_R (3x² + y) dA kaçtır?', options: ['2', '4', '5', '6'], correctIndex: 1, explanation: '∫[0,1] [3x²y + y²/2]₀² dx = ∫[0,1] (6x² + 2) dx = [2x³ + 2x]₀¹ = 4.' },
      { id: 'double-integrals-2', question: '0 ≤ x ≤ 1 ve x² ≤ y ≤ x bölgesinde integral sırası dx dy yapılırsa yeni sınırlar ne olur?', options: ['0 ≤ y ≤ 1, y ≤ x ≤ √y', '0 ≤ y ≤ 1, √y ≤ x ≤ y', '0 ≤ y ≤ 1, 0 ≤ x ≤ y²', '0 ≤ y ≤ x, 0 ≤ x ≤ 1'], correctIndex: 0, explanation: 'y = x² ⇒ x = √y sağ sınır, y = x ⇒ x = y sol sınırdır; 0 < y < 1 için y < √y olduğundan y ≤ x ≤ √y yazılır.' },
      { id: 'double-integrals-3', question: '∫[0,1] ∫[x,1] e^(y²) dy dx integralinin değeri nedir?', options: ['e − 1', '(e − 1)/2', 'e/2', '2e − 1'], correctIndex: 1, explanation: 'Sıra değişince ∫[0,1] ∫[0,y] e^(y²) dx dy = ∫[0,1] y e^(y²) dy = [½e^(y²)]₀¹ = (e − 1)/2.' },
      { id: 'double-integrals-4', question: 'R bölgesinin alanı 5 ve ∬_R f(x,y) dA = 20 ise f’nin R üzerindeki ortalama değeri kaçtır?', options: ['100', '1/4', '4', '15'], correctIndex: 2, explanation: 'Ortalama değer f_ort = (∬_R f dA) / Alan(R) = 20 / 5 = 4.' },
      { id: 'double-integrals-5', question: 'u = 2x + y, v = x − y dönüşümü için ∂(x,y)/∂(u,v) fonksiyonel determinantı kaçtır?', options: ['−3', '3', '−1/3', '1/3'], correctIndex: 2, explanation: '∂(u,v)/∂(x,y) = 2·(−1) − 1·1 = −3 olduğundan ters Jakobiyen ∂(x,y)/∂(u,v) = −1/3 bulunur.' }
    ],
    checklist: [
      'Tip I (dikey) ve Tip II (yatay) sınırları çizimden doğru okuyorum.',
      'Dış integral sınırlarının daima sabit sayı olduğunu kontrol ediyorum.',
      'İntegrasyon sırasını değiştirirken bölgeyi mutlaka çiziyorum.',
      'Fonksiyonel determinantta ters Jakobiyen kuralını ve mutlak değeri doğru uyguluyorum.'
    ]
  };

  const polarJacobian = {
    id: 'polar-jacobian',
    title: 'Kutupsal iki katlı integral ve değişken dönüşümü',
    shortTitle: 'Kutupsal · Jakobiyen',
    description: 'dA = r dr dθ dönüşümünü, Gauss integralini ve genel 2B değişken değişimini kur.',
    duration: '2.5 saat',
    icon: 'integral',
    learningIntro: {
      prerequisites: ['Kutupsal koordinatlar ve çember denklemleri (Hafta 1)', 'İki katlı integralde Jakobiyen determinantı (Hafta 9)'],
      symbols: [
        { symbol: 'r dr dθ', meaning: 'Kutupsal alan elemanı dA; r çarpanı kutupsal Jakobiyendir.' },
        { symbol: '|∂(x,y)/∂(u,v)|', meaning: 'Genel değişken dönüşümünde pozitif alan ölçekleme katsayısı.' },
        { symbol: '∫ e^(−x²) dx', meaning: 'Normal (Gauss) dağılımıyla doğrudan ilişkili olasılık integrali.' }
      ],
      advice: 'İntegrandda x² + y² görüyorsan veya bölge çember/halka/dilim ise kutupsal dönüşümü düşün. Paralelkenar, elips veya hiperbol bölgelerinde ise uygun (u,v) dönüşümünü seçip |J| çarpanını unutma.'
    },
    sections: [
      sec(
        'Kutupsal koordinatlarda alan elemanı: dA = r dr dθ',
        'Kartezyen (x,y) koordinatlarından x = r cos θ, y = r sin θ kutupsal koordinatlarına geçildiğinde Jakobiyen determinantı J(r,θ) = r (r ≥ 0) çıkar; dolayısıyla iki katlı integraldeki alan elemanı dA = r dr dθ olur. Merkezi orijinde olan diskler (x²+y² ≤ R²), halkalar (a² ≤ x²+y² ≤ b²), sektörler ve içinde x²+y² bulunan integrandlar kutupsal koordinatlarda köklü sınırlardan tamamen kurtulur. Özellikle f(x,y) yalnızca r’ye bağlıysa θ integrali dışarı sabit çarpan (β − α) olarak çıkar.',
        '∬[R] f(x,y) dx dy = ∫[α,β] ∫[r₁(θ), r₂(θ)] f(r cos θ, r sin θ) r dr dθ',
        [
          R`x=r\cos\theta,\quad y=r\sin\theta,\quad x^2+y^2=r^2,\qquad \frac{\partial(x,y)}{\partial(r,\theta)}=r\ge 0`,
          R`\iint_R f(x,y)\,dx\,dy=\int_\alpha^\beta\int_{r_1(\theta)}^{r_2(\theta)}f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta`,
          R`\text{Halka }a\le r\le b,\ \alpha\le\theta\le\beta\text{ ve radyal }g(r):\quad \iint_R g(r)\,dA=(\beta-\alpha)\int_a^b g(r)\,r\,dr`
        ],
        'Alan elemanı dA yerine sadece dr dθ yazmak 2. vizenin en sık puan kaybettiren hatasıdır; r çarpanını integral sembolünün hemen yanına baştan yaz.',
        guide(
          'Disk, yarım disk veya halka bölgeli iki katlı integralleri kutupsal koordinata geçirerek çöz.',
          [
            step('Kartezyen sınırlardan R bölgesini çiz', 'Örneğin 0 ≤ x ≤ 2 ve 0 ≤ y ≤ √(4−x²) eşitsizliği, y = √(4−x²) ⇔ x²+y² = 4 (y ≥ 0) üst yarım çemberinin sağ çeyreğini verir.', R`0\le x\le 2,\ 0\le y\le\sqrt{4-x^2}\ \Longleftrightarrow\ 0\le r\le 2,\ 0\le\theta\le\frac\pi2`),
            step('r ve θ aralıklarını kutupsal dikdörtgen olarak oku', 'Orijin merkezli disk için 0 ≤ r ≤ R, halka için a ≤ r ≤ b; tam tur 0 ≤ θ ≤ 2π, üst yarım 0 ≤ θ ≤ π, I. bölge 0 ≤ θ ≤ π/2 olur.'),
            step('İntegranddaki x, y terimlerini dönüştür ve r dr dθ ekle', 'Örneğin √(x²+y²) = r ifadesi dA = r dr dθ ile çarpılınca r² dr dθ olur.', R`\iint_R\sqrt{x^2+y^2}\,dA=\int_0^{\pi/2}\int_0^2 r\cdot r\,dr\,d\theta=\frac\pi2\cdot\frac83=\frac{4\pi}{3}`),
            step('Sınırlar sabitse ayrılabilirlik kısayolunu kullan', 'Hem r hem θ sınırları sabit ve integrand g(r)h(θ) ise iki tek katlı integrali çarp.')
          ],
          'x² + y² ≤ 9 diski üzerinde ∬_R (x² + y²) dA değeri kaçtır?',
          '0 ≤ r ≤ 3, 0 ≤ θ ≤ 2π; integrand r² · r = r³. Sonuç 2π · [r⁴/4]₀³ = 2π · (81/4) = 81π/2.',
          R`\int_0^{2\pi}\int_0^3 r^2\cdot r\,dr\,d\theta=2\pi\left[\frac{r^4}{4}\right]_0^3=\frac{81\pi}{2}`
        ),
        {
          why: [
            'Geometrik olarak r ile r + Δr çemberleri ve θ ile θ + Δθ ışınları arasında kalan küçük kutupsal dikdörtgenin radyal kenarı Δr, yay kenarı ise yaklaşık r Δθ uzunluğundadır. Bu nedenle küçük bölgenin alanı ΔA ≈ r Δr Δθ olur; orijinden uzaklaştıkça aynı açı dilimi daha geniş alan tarar.',
            'Cebirsel olarak aynı r çarpanı, 9. haftada gördüğümüz fonksiyonel determinantın ∂(x,y)/∂(r,θ) = r(cos²θ + sin²θ) = r sonucudur.',
            'Kartezyen koordinatta ∫[0,2] ∫[0,√(4−x²)] e^(−x²−y²) dy dx gibi hem sınırı köklü hem integrali çözümsüz görünen ifadeler, kutupsaldaki ekstra r çarpanı sayesinde tek bir u = r² dönüşümüyle anında çözülür.'
          ],
          when: 'Bölge daire, yarım daire, çeyrek daire, halka veya integrandda x² + y², √(x²+y²), arctan(y/x) bulunduğunda.',
          reading: [
            'dA = r dr dθ: r ≥ 0 olmak üzere kutupsal alan elemanı.',
            'x² + y² = r²: köklü ve üstel ifadeleri radyal fonksiyona indirgeyen özdeşlik.',
            '−√(R²−x²) ≤ y ≤ √(R²−x²): tam disk (0 ≤ θ ≤ 2π); 0 ≤ y ≤ √(R²−x²): üst yarım disk (0 ≤ θ ≤ π).',
            'x = √(R²−y²): sağ yarım çember (−π/2 ≤ θ ≤ π/2).'
          ],
          worked: {
            question: '∫[0,2] ∫[0,√(4−x²)] (x² + y²) dy dx integralini kutupsal koordinatlara geçerek hesapla.',
            steps: [
              p('Verilen sınırlardan R bölgesini belirle: x ∈ [0,2] ve 0 ≤ y ≤ √(4−x²). Bu, x²+y² ≤ 4 diskinin I. bölgedeki çeyreğidir.', R`R=\left\{(r,\theta):\ 0\le r\le 2,\ 0\le\theta\le\frac\pi2\right\}`),
              p('İntegrand x²+y² = r² ve alan elemanı dA = r dr dθ olarak yerleştirilir.', R`\iint_R(x^2+y^2)\,dA=\int_0^{\pi/2}\int_0^2 r^2\cdot r\,dr\,d\theta=\int_0^{\pi/2}\int_0^2 r^3\,dr\,d\theta`),
              p('Sınırlar sabit ve integrand ayrılabilir olduğundan iki integrali çarp.', R`\left(\int_0^{\pi/2}d\theta\right)\left(\int_0^2 r^3\,dr\right)=\frac\pi2\cdot\left[\frac{r^4}{4}\right]_0^2`),
              p('Sayısal sonucu hesapla: (π/2) · (16/4) = 2π.', R`\frac\pi2\cdot 4=2\pi`)
            ]
          },
          mistake: 'İntegranda x² + y² = r² yazdıktan sonra dA içindeki ekstra r çarpanını unutup ∫ r² dr dθ hesaplamak (gerçek integrand r³ dr dθ olmalıdır).'
        }
      ),
      sec(
        'Genel kutupsal bölgeler ve eksen dışı çemberler',
        'Her kutupsal integral orijin merkezli sabit r sınırlarına sahip değildir. Merkezi (a,0) olan (x−a)²+y² ≤ a² ⇔ x²+y² ≤ 2ax diski kutupsalda r = 2a cos θ (−π/2 ≤ θ ≤ π/2), merkezi (0,a) olan x²+y² ≤ 2ay diski ise r = 2a sin θ (0 ≤ θ ≤ π) sınırını verir. Benzer şekilde kardiyoid, gül eğrisi veya bir çember ile doğrunun kesiştiği bölgelerde iç ve dış r sınırları θ’ya bağlı r₁(θ) ≤ r ≤ r₂(θ) fonksiyonları olarak yazılır ve kesişim açıları r₁(θ) = r₂(θ) denklemiyle bulunur.',
        'x² + y² = 2ax ⇔ r = 2a cos θ (−π/2 ≤ θ ≤ π/2)  ·  x² + y² = 2ay ⇔ r = 2a sin θ (0 ≤ θ ≤ π)',
        [
          R`x^2+y^2\le 2ax\ \Longleftrightarrow\ 0\le r\le 2a\cos\theta,\quad -\frac\pi2\le\theta\le\frac\pi2`,
          R`x^2+y^2\le 2ay\ \Longleftrightarrow\ 0\le r\le 2a\sin\theta,\quad 0\le\theta\le\pi`,
          R`r_1(\theta)=r_2(\theta)\text{ (kesişim açıları }\alpha,\beta\text{)}\ \Longrightarrow\ \iint_R f\,dA=\int_\alpha^\beta\int_{r_1(\theta)}^{r_2(\theta)}f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta`
        ],
        'Merkezi (a,0) olan r = 2a cos θ çemberi tümüyle sağ yarı düzlemdedir ve tam turu [−π/2, π/2] aralığında tamamlar; [0,2π] almak çemberi iki kez tarar ve r’yi negatif yapar!',
        guide(
          'Merkezi orijinde olmayan çemberler ve iki kutupsal eğri arasında kalan bölgelerde sınır kur.',
          [
            step('Kartezyen sınır denklemini kutupsal r(θ) biçimine çevir', 'x²+y² = r², x = r cos θ, y = r sin θ yaz; r > 0 için sadeleştir. Örneğin x = 1 doğrusu r = sec θ verir.', R`x^2+y^2=2x\ \Rightarrow\ r=2\cos\theta;\qquad x=1\ \Rightarrow\ r=\sec\theta`),
            step('r ≥ 0 koşulundan geçerli θ aralığını belirle', 'r = 2a cos θ için cos θ ≥ 0 ⇒ θ ∈ [−π/2, π/2]; r = 2a sin θ için sin θ ≥ 0 ⇒ θ ∈ [0, π] alınır.', R`r=2a\cos\theta\ge 0\ \Longleftrightarrow\ -\frac\pi2\le\theta\le\frac\pi2`),
            step('İki eğri varsa kesişim açılarını ve dış/iç sırasını çöz', 'Orijinden çıkan ışının önce girdiği eğri alt sınır r₁(θ), çıktığı eğri üst sınır r₂(θ) olur.', R`r=1+\cos\theta\text{ dışında, }r=3\cos\theta\text{ içinde: }\ 1+\cos\theta=3\cos\theta\Rightarrow\theta=\pm\frac\pi3`),
            step('İntegralde simetri ve tek/çift trigonometrik kuvvetleri kullan', 'x eksenine göre simetrik bölge ve çift θ integrandında [−α, α] yerine 2 · [0, α] kullanmak işaret hatalarını azaltır.')
          ],
          'r = 4 cos θ çemberinin içinde kalıp r = 2 çemberinin dışında kalan bölgenin iki katlı integral sınırları nedir?',
          'Kesişim 4 cos θ = 2 ⇒ cos θ = 1/2 ⇒ θ = ±π/3. Bu aralıkta 4 cos θ ≥ 2 olduğundan −π/3 ≤ θ ≤ π/3 ve 2 ≤ r ≤ 4 cos θ olur.',
          R`\int_{-\pi/3}^{\pi/3}\int_2^{4\cos\theta}f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta`
        ),
        {
          why: [
            '1. haftada öğrendiğimiz kutupsal eğriler, simetri ve kesişim açıları 10. haftada doğrudan iki katlı integral sınırlarına dönüşür. Hatta 1. haftadaki kutupsal alan formülü A = ½∫(r₂² − r₁²) dθ, f = 1 alınıp ∫[r₁,r₂] r dr = (r₂² − r₁²)/2 iç integralinin hesaplanmış hâlidir!',
            'Eksen dışı çemberlerde en kritik nokta r ≥ 0 şartıdır. r = 2 cos θ denkleminde θ ∈ (π/2, 3π/2) aralığında cos θ negatiftir; iki katlı integralde r daima orijinden dışa pozitif tanımlandığı için bu aralık kullanılmaz.',
            'Bölge x = 1 veya y = 2 gibi düz bir doğru parçasıyla kesiliyorsa r = sec θ ya da r = 2 csc θ sınırları da rahatlıkla üst veya alt sınır olarak kullanılabilir.'
          ],
          when: 'x²+y² ≤ 2ax, x²+y² ≤ 2ay eksen dışı disklerinde veya iki kutupsal eğrinin (çember–kardiyoid gibi) kesişim bölgelerinde.',
          reading: [
            'r = 2a cos θ: merkez (a,0), yarıçap a, açı [−π/2, π/2].',
            'r = 2a sin θ: merkez (0,a), yarıçap a, açı [0, π].',
            'x = c ⇒ r = c sec θ;  y = c ⇒ r = c csc θ (düz sınırların kutupsal karşılığı).',
            '∫[0,π/2] cos³θ dθ = 2/3, ∫[0,π/2] cos²θ dθ = π/4: sık çıkan trigonometrik integral sonuçları.'
          ],
          worked: {
            question: 'x² + y² ≤ 2x diski üzerinde ∬_R √(x² + y²) dA integralini hesapla.',
            steps: [
              p('x² + y² = 2x ⇒ (x−1)² + y² = 1 çemberi kutupsalda r = 2 cos θ olur; sağ yarı düzlemde r ≥ 0 olduğu için −π/2 ≤ θ ≤ π/2 alınır.', R`R=\left\{(r,\theta):\ -\frac\pi2\le\theta\le\frac\pi2,\ 0\le r\le 2\cos\theta\right\}`),
              p('İntegrand √(x²+y²) = r ve alan elemanı r dr dθ olduğundan iç integrand r² olur.', R`\iint_R\sqrt{x^2+y^2}\,dA=\int_{-\pi/2}^{\pi/2}\int_0^{2\cos\theta} r^2\,dr\,d\theta=\int_{-\pi/2}^{\pi/2}\frac{8\cos^3\theta}{3}\,d\theta`),
              p('cos³θ çift fonksiyon olduğundan [−π/2, π/2] yerine 2·[0, π/2] yaz ve cos³θ = (1 − sin²θ)cos θ ayır.', R`\frac{16}{3}\int_0^{\pi/2}(1-\sin^2\theta)\cos\theta\,d\theta`),
              p('u = sin θ, du = cos θ dθ (u ∈ [0,1]) dönüşümüyle sonucu tamamla.', R`\frac{16}{3}\left[u-\frac{u^3}{3}\right]_0^1=\frac{16}{3}\cdot\frac23=\frac{32}{9}`)
            ]
          },
          mistake: 'r = 2 cos θ çemberi için θ sınırını [0, 2π] alıp ∫[0,2π] cos³θ dθ = 0 bulmak (integrand pozitif olduğu hâlde sıfır çıkması sınırın hatalı olduğunun kesin alarmıdır!).'
        }
      ),
      sec(
        'Kutupsal dönüşümle hacim ve Gauss olasılık integrali',
        'Dairesel simetriye sahip yüzeyler (paraboloid z = c − x² − y², koni z = √(x²+y²), küre z = √(R² − x² − y²)) arasındaki hacimler kutupsal iki katlı integral ile birkaç satırda hesaplanır. Aynı teknik, olasılık ve istatistiğin en temel sonucu olan Gauss integralini I = ∫[−∞,∞] e^(−x²) dx = √π kanıtlamak için de kullanılır: tek katlı integralin kapalı ilkeli yoktur, ancak I² = ∬_{ℝ²} e^(−(x²+y²)) dx dy yazılıp kutupsala geçildiğinde r çarpanı integrali anında çözer.',
        'V = ∬[R] (z_üst − z_alt) r dr dθ  ·  ∫[−∞,∞] e^(−x²) dx = √π  ·  (1/√(2π)) ∫[−∞,∞] e^(−x²/2) dx = 1',
        [
          R`V=\iint_R\bigl(z_{\text{üst}}(r,\theta)-z_{\text{alt}}(r,\theta)\bigr)\,r\,dr\,d\theta`,
          R`I=\int_{-\infty}^{\infty}e^{-x^2}\,dx>0\ \Longrightarrow\ I^2=\iint_{\mathbb R^2}e^{-(x^2+y^2)}\,dx\,dy=\int_0^{2\pi}\int_0^{\infty}e^{-r^2}\,r\,dr\,d\theta=\pi\ \Longrightarrow\ I=\sqrt\pi`,
          R`\text{Standart Normal Dağılım: }\int_{-\infty}^{\infty}\frac{1}{\sqrt{2\pi}}e^{-x^2/2}\,dx=1,\qquad \int_0^{\infty}e^{-ax^2}\,dx=\frac12\sqrt{\frac{\pi}{a}}\quad(a>0)`
        ],
        'Standart normal yoğunluk fonksiyonu φ(x) = (1/√(2π)) e^(−x²/2) integralinin 1 ettiğini göstermek için u = x/√2 dönüşümüyle doğrudan Gauss integraline indirge.',
        guide(
          'Dairesel tabanlı hacim problemlerini ve Gauss olasılık integralini kutupsal iki katlı integralle türet.',
          [
            step('Hacim sorularında iki yüzeyin kesişim çemberini çöz', 'z_üst = z_alt denkleminde x²+y² = r² koyarak taban diski R’nin yarıçapını bul.', R`z=4-r^2\text{ ve }z=0\ \Longrightarrow\ r^2=4\ \Longrightarrow\ 0\le r\le 2`),
            step('Yükseklik farkını r dr dθ ile çarpıp entegre et', 'İntegranda yalnız z_üst değil daima (z_üst − z_alt) farkını koy.', R`V=\int_0^{2\pi}\int_0^2(z_{\text{üst}}-z_{\text{alt}})\,r\,dr\,d\theta`),
            step('Gauss integralinde I² çarpımını ℝ² düzlemine taşı', 'Kukla değişken x ve y ile I·I = (∫ e^(−x²) dx)(∫ e^(−y²) dy) = ∬_{ℝ²} e^(−(x²+y²)) dx dy yaz.', R`I^2=\lim_{R\to\infty}\int_0^{2\pi}\int_0^R e^{-r^2}\,r\,dr\,d\theta`),
            step('u = r² dönüşümüyle genelleştirilmiş integrali bitir ve karekök al', 'e^(−r²) > 0 olduğundan I > 0 pozitif karekök seçilir: I = √π.', R`\int_0^\infty e^{-r^2}r\,dr=\lim_{R\to\infty}\left[-\frac12 e^{-r^2}\right]_0^R=\frac12\ \Longrightarrow\ I^2=2\pi\cdot\frac12=\pi`)
          ],
          'a > 0 sabiti için ∫[−∞,∞] e^(−a x²) dx integralinin değeri nedir?',
          't = √a · x ⇒ dx = dt/√a koy: (1/√a) ∫[−∞,∞] e^(−t²) dt = √(π/a). Özellikle a = 1/2 için √(2π) elde edilir.',
          R`\int_{-\infty}^{\infty}e^{-ax^2}\,dx=\frac{1}{\sqrt a}\int_{-\infty}^{\infty}e^{-t^2}\,dt=\sqrt{\frac{\pi}{a}}`
        ),
        {
          why: [
            'İstatistik ve olasılık öğrencileri için normal (Gauss) çan eğrisi f(x) = (1/(σ√(2π))) e^(−(x−μ)²/(2σ²)) bölümün en temel dağılımıdır. Bu yoğunluğun toplam alanının tam olarak 1 etmesinin ve başında 1/√(2π) çarpanının bulunmasının sebebi 10. haftadaki kutupsal iki katlı integral ispatıdır.',
            'Hacim hesaplarında ise küre, paraboloid ve koni denklemlerinin tamamı x²+y² = r² yapısına sahiptir. Kutupsal dönüşüm hem taban diskini [0,R]×[0,2π] dikdörtgenine çevirir hem de z = √(R² − r²) gibi köklü yüksekliklerdeki r çarpanını doğrudan u = R² − r² diferansiyeline dönüştürür.',
            'Sınavlarda silindir ile küre kesişimi (ör. x²+y² ≤ a², x²+y²+z² ≤ R²) de aynı yöntemle 2·∫[0,2π]∫[0,a] √(R² − r²) r dr dθ olarak çok temiz çözülür.'
          ],
          when: '“Gauss/olasılık integralini kanıtlayınız”, “küre–silindir arası hacim” veya “paraboloid–düzlem arası hacim” sorularında.',
          reading: [
            'I² = ∬ e^(−(x²+y²)) dA: tek katlı integralin karesini 2B kutupsal düzleme çıkaran klasik Poisson–Gauss tekniği.',
            'R → ∞: genelleştirilmiş integralin R yarıçaplı diskler üzerinden limiti.',
            'z_üst − z_alt: üst ve alt yüzeyler arasında kalan dikey kalınlık.',
            'Simetri faktörü 2: z = ±√(R² − r²) gibi xy düzlemine simetrik cisimlerde üst yarıyı bulup 2 ile çarp.'
          ],
          worked: {
            question: 'z = x² + y² paraboloidi ile z = 4 düzlemi arasında kalan cismin hacmini kutupsal koordinatlarla bul.',
            steps: [
              p('Kesişim çemberini bul: x² + y² = 4 ⇒ r = 2. Taban izdüşümü R diski 0 ≤ r ≤ 2, 0 ≤ θ ≤ 2π olur.'),
              p('Disk içinde r² ≤ 4 olduğundan üst yüzey z = 4, alt yüzey z = r²’dir. Hacim integralini kur.', R`V=\iint_R(4-x^2-y^2)\,dA=\int_0^{2\pi}\int_0^2(4-r^2)\,r\,dr\,d\theta`),
              p('İç r integralini dağıtıp hesapla: (4 − r²)r = 4r − r³.', R`\int_0^2(4r-r^3)\,dr=\left[2r^2-\frac{r^4}{4}\right]_0^2=(8-4)-0=4`),
              p('θ ∈ [0, 2π] üzerinden dış integrali tamamla.', R`V=\int_0^{2\pi}4\,d\theta=8\pi`)
            ]
          },
          mistake: 'z = x²+y² ile z = 4 arasındaki hacimde integranda (4 − r²) yerine yalnızca r² yazmak (o zaman paraboloidin ALTINDAKİ, z = 0 ile paraboloid arasındaki hacmi hesaplamış olursun!).'
        }
      ),
      sec(
        'İki katlı integralde genel değişken dönüşümü',
        'R bölgesi eğik kenarlı bir paralelkenar, yamuk veya dört eğrinin sınırladığı karmaşık bir şekilse, xy-düzleminde bölgeyi birkaç parçaya bölmek yerine bire bir ve C¹ sınıflı bir T(u,v) = (x(u,v), y(u,v)) (veya tersi u = u(x,y), v = v(x,y)) dönüşümüyle R’yi uv-düzleminde basit bir S dikdörtgenine taşırız. Çok Katlı İntegrallerde Değişken Dönüşümü Teoremi’ne göre ∬_R f(x,y) dx dy = ∬_S f(x(u,v), y(u,v)) |∂(x,y)/∂(u,v)| du dv olur. Mutlak değer |J| yerel alan ölçeğini her noktada pozitif tutar.',
        '∬[R] f(x,y) dx dy = ∬[S] f(x(u,v), y(u,v)) |∂(x,y)/∂(u,v)| du dv',
        [
          R`\iint_R f(x,y)\,dx\,dy=\iint_S f\bigl(x(u,v),y(u,v)\bigr)\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv`,
          R`\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac{1}{\left|\dfrac{\partial(u,v)}{\partial(x,y)}\right|}=\frac{1}{|u_x v_y-u_y v_x|}`,
          R`\text{İstatistik (Ortak Yoğunluk Dönüşümü): }f_{U,V}(u,v)=f_{X,Y}\bigl(x(u,v),y(u,v)\bigr)\left|\frac{\partial(x,y)}{\partial(u,v)}\right|`
        ],
        'Jakobiyen determinantı negatif çıksa dahi integralin içine daima mutlak değeri |J| konur; aksi hâlde pozitif bir fonksiyonun integrali negatif çıkar!',
        guide(
          'Karmaşık R bölgesini uv-düzleminde dikdörtgene açarak iki katlı integrali 4 adımda çöz.',
          [
            step('Dönüşümü sınır denklemlerinden veya integranddan oku', 'Örneğin x + y = 1, x + y = 3 ve x − 2y = 0, x − 2y = 3 sınırları doğrudan u = x + y ve v = x − 2y seçimini işaret eder.', R`u=x+y\in[1,3],\qquad v=x-2y\in[0,3]`),
            step('Yeni S bölgesinin sınırlarını uv-düzleminde yaz', 'R’nin her sınır eğrisini u ve v cinsinden ifade et; çoğu zaman S basit bir [u₁,u₂] × [v₁,v₂] dikdörtgeni veya üçgeni olur.'),
            step('Ters Jakobiyen kuralıyla |∂(x,y)/∂(u,v)| çarpanını bul', 'Önce ∂(u,v)/∂(x,y) determinantını hesapla, sonra mutlak değerinin çarpmaya göre tersini al.', R`\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}1&1\\1&-2\end{vmatrix}=-3\ \Longrightarrow\ \left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac13`),
            step('İntegrandı (u,v) cinsine çevirip |J| ile çarp ve entegre et', 'f(x,y) içinde kalan tüm x ve y’leri u, v cinsinden yazdıktan sonra S üzerinde Fubini uygula.', R`\iint_R f(x,y)\,dx\,dy=\int_{u_1}^{u_2}\int_{v_1}^{v_2}\tilde f(u,v)\,|J|\,dv\,du`)
          ],
          'u = 3x + y, v = x − 2y dönüşümünde |∂(x,y)/∂(u,v)| alan ölçeği kaçtır?',
          '∂(u,v)/∂(x,y) = 3(−2) − 1·1 = −7. Çarpmaya göre tersinin mutlak değeri |∂(x,y)/∂(u,v)| = 1/7 bulunur.',
          R`\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}3&1\\1&-2\end{vmatrix}=-7\ \Longrightarrow\ \left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac17`
        ),
        {
          why: [
            'Tek değişkenli integralde u = g(x) dönüşümü sadece bir aralığı başka bir aralığa gerer veya sıkıştırır. İki boyutta ise u = u(x,y), v = v(x,y) dönüşümü eğik bir paralelkenarı dikdörtgene döndürür, döndürürken alanı sabit (veya noktaya bağlı) |J| oranında değiştirir.',
            'Değişken dönüşümünde sadece üç parça güncellenir: (1) sınır bölgesi R → S, (2) integrand f(x,y) → f(x(u,v), y(u,v)), (3) alan elemanı dx dy → |∂(x,y)/∂(u,v)| du dv. Bu üç parçadan birini unutmak en yaygın sınav hatasıdır.',
            'YTÜ İstatistik’te 2. ve 3. sınıfta göreceğin Olasılık ve Matematiksel İstatistik derslerindeki iki değişkenli dağılım dönüşümü (ör. X+Y ve X/(X+Y)’nin ortak yoğunluğu) bu teoremin birebir uygulamasıdır.'
          ],
          when: 'Bölge iki çift paralel doğru, yamuk ya da integralin içinde (x+y)/(x−y) gibi tekrarlayan kombinasyonlar bulunduğunda.',
          reading: [
            'S = T⁻¹(R): R bölgesinin uv-düzlemindeki görüntüsü.',
            'Bire bir koşul: dönüşüm S’nin iç bölgesinde bire bir olmalıdır (sınırda küçük dejenerelikler sonucu bozmaz).',
            '|∂(x,y)/∂(u,v)|: her zaman pozitif alan çarpanı.',
            'Köşe taşıma kontrolü: doğrusal dönüşümde R’nin köşelerini (u,v)’ye taşımak S’yi anında doğrular.'
          ],
          worked: {
            question: 'x + y = 1, x + y = 2, x − 2y = 0, x − 2y = 3 doğrularıyla sınırlı R paralelkenarında ∬_R (x + y) e^(x−2y) dA integralini hesapla.',
            steps: [
              p('Hem sınırlar hem integrand u = x + y ve v = x − 2y seçimini açıkça verir. Yeni bölge S dikdörtgenidir.', R`S=\{(u,v):\ 1\le u\le 2,\ 0\le v\le 3\}`),
              p('Ters Jakobiyen determinantını ve mutlak Jakobiyen çarpanını hesapla.', R`\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}1&1\\1&-2\end{vmatrix}=-3\ \Longrightarrow\ dA=\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv=\frac13\,du\,dv`),
              p('İntegrali S dikdörtgeni üzerinde kur: (x+y)e^(x−2y) = u eᵛ ayrılabilir çarpımdır.', R`\iint_R(x+y)e^{x-2y}\,dA=\frac13\int_1^2\int_0^3 u\,e^v\,dv\,du=\frac13\left(\int_1^2 u\,du\right)\left(\int_0^3 e^v\,dv\right)`),
              p('İki tek katlı integrali çarpıp sadeleştir.', R`\frac13\cdot\left[\frac{u^2}{2}\right]_1^2\cdot\Bigl[e^v\Bigr]_0^3=\frac13\cdot\frac32\cdot(e^3-1)=\frac{e^3-1}{2}`)
            ]
          },
          mistake: 'u ve v cinsinden yazdığın sınırlara |J| = 1/3 çarpanını koymadan direkt du dv yazmak ya da −3’ü mutlak değersiz bırakmak.'
        }
      ),
      sec(
        'Doğrusal, eliptik ve hiperbolik dönüşümler',
        'Sınavlarda en çok karşılaşılan üç standart 2B dönüşüm ailesi vardır: (1) Paralelkenar ve yamuklarda doğrusal dönüşüm u = ax+by, v = cx+dy (sabit |J| = 1/|ad−bc|); (2) Elips x²/a² + y²/b² ≤ 1 bölgesinde x = au, y = bv (|J| = ab) veya doğrudan eliptik kutupsal x = ar cos θ, y = br sin θ (|J| = abr); (3) Birinci bölgede xy = c₁, xy = c₂ hiperbolleri ile y = m₁x, y = m₂x doğruları arasında u = xy, v = y/x dönüşümü (|J| = 1/(2v)). Bu üç kalıbı tanımak dönüşüm seçimini refleks hâline getirir.',
        'Elips: x = ar cos θ, y = br sin θ (|J| = abr)  ·  Hiperbol: u = xy, v = y/x (|J| = 1/(2v))',
        [
          R`\text{Doğrusal: }u=ax+by,\ v=cx+dy\ \Longrightarrow\ \left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac{1}{|ad-bc|}`,
          R`\text{Eliptik: }x=ar\cos\theta,\ y=br\sin\theta\ \Longrightarrow\ \frac{x^2}{a^2}+\frac{y^2}{b^2}=r^2,\qquad dA=abr\,dr\,d\theta`,
          R`\text{Hiperbolik }(x,y>0):\ u=xy,\ v=\frac yx\ \Longrightarrow\ \frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}y&x\\-y/x^2&1/x\end{vmatrix}=\frac{2y}{x}=2v\ \Longrightarrow\ dA=\frac{1}{2v}\,du\,dv`
        ],
        'Hiperbolik u = xy, v = y/x dönüşümünde ∂(u,v)/∂(x,y) = 2y/x = 2v çıktığından x = √(u/v), y = √(uv) ifadelerinin köklü türevleriyle hiç uğraşmadan doğrudan |J| = 1/(2v) yazabilirsin.',
        guide(
          'Elips, paralelkenar veya hiperbol–doğru bölgelerinde en uygun standart dönüşümü seçip uygula.',
          [
            step('Elips bölgesini doğrudan eliptik kutupsala çevir', 'x²/a² + y²/b² ≤ 1 için x = ar cos θ, y = br sin θ yaz; sınır 0 ≤ r ≤ 1, 0 ≤ θ ≤ 2π ve dA = abr dr dθ olur.', R`\mathrm{Alan}\!\left(\frac{x^2}{a^2}+\frac{y^2}{b^2}\le 1\right)=\int_0^{2\pi}\int_0^1 abr\,dr\,d\theta=2\pi\cdot\frac{ab}{2}=\pi ab`),
            step('Hiperbolik eğri ailesinde u = xy ve v = y/x seç', 'xy = c₁, xy = c₂ ⇒ c₁ ≤ u ≤ c₂ ve y = m₁x, y = m₂x ⇒ m₁ ≤ v ≤ m₂ dikdörtgeni doğar.', R`xy\in[c_1,c_2],\ \frac yx\in[m_1,m_2]\ \Longrightarrow\ S=[c_1,c_2]\times[m_1,m_2]`),
            step('Ters Jakobiyeni doğrudan v cinsinden ifade et', 'uₓvᵧ − uᵧvₓ = y(1/x) − x(−y/x²) = 2y/x = 2v olduğundan |J| = 1/(2v) elde edilir.', R`dA=\frac{1}{2v}\,du\,dv\qquad(v>0)`),
            step('Yamuk/üçgenlerde u + v = sabit sınırını uv-üçgeni olarak kur', 'Örneğin x ≥ 0, y ≥ 0, 1 ≤ x+y ≤ 2 yamuğunda u = x+y, v = x−y seçildiğinde −u ≤ v ≤ u olur.')
          ],
          'x²/9 + y²/4 ≤ 1 elipsi üzerinde ∬_R (x²/9 + y²/4) dA integralinin değeri nedir?',
          'a = 3, b = 2, dA = 6r dr dθ ve integrand r². Sonuç ∫[0,2π] ∫[0,1] r² · 6r dr dθ = 2π · [6r⁴/4]₀¹ = 3π.',
          R`\int_0^{2\pi}\int_0^1 r^2\cdot (3\cdot 2\,r)\,dr\,d\theta=12\pi\int_0^1 r^3\,dr=3\pi`
        ),
        {
          why: [
            'Elips çemberin x yönünde a kat, y yönünde b kat gerilmiş hâlidir. Bu germe her küçük alanı ab katına çıkardığından birim diskin dA = r dr dθ elemanı elips üzerinde tam olarak abr dr dθ olur.',
            'Hiperbolik dönüşüm u = xy, v = y/x ise Kartezyen koordinatta en az 3 ayrı parçaya bölünmesi gereken xy = c ve y = mx bölgesini tek bir dikdörtgene açar. Paydadaki 1/(2v) çarpanı entegre edildiğinde doğal logaritma ln(m₂/m₁) üretir.',
            'Bu üç kalıbın tamamı YTÜ MAT2001 2. vize ve final arşivlerinde en sık dönen değişken dönüşümü soru tipleridir.'
          ],
          when: 'Bölge x²/a² + y²/b² ≤ 1 elipsi, köşeleri verilen bir paralelkenar/yamuk veya xy = c₁, xy = c₂, y = m₁x, y = m₂x hiperbolik dilimi olduğunda.',
          reading: [
            'x = ar cos θ, y = br sin θ: elips içini r ∈ [0,1], θ ∈ [0,2π] dikdörtgenine haritalar; |J| = abr.',
            'u = xy, v = y/x (x,y > 0): birinci bölgedeki hiperbolik dilimi [c₁,c₂]×[m₁,m₂] dikdörtgenine açar; |J| = 1/(2v).',
            'x = √(u/v), y = √(uv): integrandda yalnız x veya y kalırsa u, v’ye çevirmek için ters formüller.',
            'Sabit |J|: her doğrusal dönüşümde alan tüm bölgede aynı sabit katsayıyla ölçeklenir.'
          ],
          worked: {
            question: 'I. bölgede xy = 1, xy = 3, y = x ve y = 2x ile sınırlı R bölgesinde ∬_R xy dA integralini hesapla.',
            steps: [
              p('u = xy ve v = y/x seç. Sınır eğrileri u = 1, u = 3 ve v = 1, v = 2 doğrularına dönüşür: S = [1,3] × [1,2].'),
              p('Ters Jakobiyeni kısmi türevlerle hesapla (uₓ = y, uᵧ = x, vₓ = −y/x², vᵧ = 1/x).', R`\frac{\partial(u,v)}{\partial(x,y)}=\frac yx-\left(-\frac{xy}{x^2}\right)=\frac{2y}{x}=2v`),
              p('Mutlak Jakobiyen |∂(x,y)/∂(u,v)| = 1/(2v) ve integrand xy = u olduğundan integrali S üzerinde kur.', R`\iint_R xy\,dA=\int_1^2\int_1^3 u\cdot\frac{1}{2v}\,du\,dv=\frac12\left(\int_1^3 u\,du\right)\left(\int_1^2 \frac{1}{v}\,dv\right)`),
              p('İki tek katlı integrali hesaplayıp çarp.', R`\frac12\cdot\left[\frac{u^2}{2}\right]_1^3\cdot\Bigl[\ln v\Bigr]_1^2=\frac12\cdot 4\cdot\ln 2=2\ln 2`)
            ]
          },
          mistake: 'u = xy ve v = y/x dönüşümünde |J| = 1/(2v) yerine sabit 1/2 yazmak (v değişkenini unutmak) veya x = au, y = bv elips ölçeklemesinde ab çarpanını atlamak.'
        }
      )
    ],
    examples: [
      {
        title: 'Eksen dışı çemberde kutupsal iki katlı integral',
        question: 'x² + y² ≤ 4y diski üzerinde ∬_R y dA integralini hesapla.',
        steps: [
          'x² + y² = 4y ⇒ r² = 4r sin θ ⇒ r = 4 sin θ. Disk üst yarı düzlemde (y ≥ 0) olduğundan 0 ≤ θ ≤ π ve 0 ≤ r ≤ 4 sin θ alınır.',
          'y = r sin θ ve dA = r dr dθ ile integrand r² sin θ olur.',
          'İç r integrali: ∫[0, 4 sin θ] r² sin θ dr = [r³/3]₀^(4 sin θ) · sin θ = (64/3) sin⁴θ.',
          'sin⁴θ = [(1 − cos 2θ)/2]² açılarak ∫[0,π] sin⁴θ dθ = 3π/8 bulunur; çarpım (64/3)·(3π/8) = 8π verir.'
        ],
        formulaLatex: R`\int_0^\pi\int_0^{4\sin\theta}r^2\sin\theta\,dr\,d\theta=\frac{64}{3}\int_0^\pi\sin^4\theta\,d\theta=\frac{64}{3}\cdot\frac{3\pi}{8}=8\pi`,
        answer: '8π'
      },
      {
        title: 'Doğrusal değişken dönüşümü',
        question: 'Köşeleri (0,0), (1,1), (2,0), (1,−1) olan R karesi üzerinde ∬_R (x−y)² cos(x+y) dA integralini hesapla.',
        steps: [
          'Dört kenar doğrusu x − y = 0, x − y = 2 ve x + y = 0, x + y = 2 olduğundan u = x − y, v = x + y seçilir.',
          'Yeni bölge uv-düzleminde S = [0,2] × [0,2] karesidir.',
          'Ters Jakobiyen ∂(u,v)/∂(x,y) = det([1,−1],[1,1]) = 1 − (−1) = 2 ⇒ |∂(x,y)/∂(u,v)| = 1/2.',
          'Ayrılabilir dikdörtgen integrali: (1/2)(∫[0,2] u² du)(∫[0,2] cos v dv) = (1/2)·(8/3)·sin 2 = (4/3) sin 2.'
        ],
        formulaLatex: R`\iint_R(x-y)^2\cos(x+y)\,dA=\frac12\left(\int_0^2 u^2\,du\right)\left(\int_0^2\cos v\,dv\right)=\frac12\cdot\frac83\cdot\sin 2=\frac43\sin 2`,
        answer: '(4/3) sin 2'
      },
      {
        title: 'Gauss tipi radyal integral',
        question: 'x² + y² ≤ 1 birim diski üzerinde ∬_R e^(x²+y²) dA değerini bul.',
        steps: [
          'Birim disk kutupsalda 0 ≤ r ≤ 1 ve 0 ≤ θ ≤ 2π sabit sınırlarını verir.',
          'x² + y² = r² ve dA = r dr dθ yazınca integrand r e^(r²) olur.',
          'u = r², du = 2r dr dönüşümüyle iç integral ∫[0,1] r e^(r²) dr = [(1/2)e^(r²)]₀¹ = (e − 1)/2 bulunur.',
          'θ ∈ [0, 2π] çarpanı 2π ile çarpıldığında sonuç π(e − 1) çıkar.'
        ],
        formulaLatex: R`\int_0^{2\pi}\int_0^1 e^{r^2}\,r\,dr\,d\theta=2\pi\left[\frac12 e^{r^2}\right]_0^1=\pi(e-1)`,
        answer: 'π(e − 1)'
      }
    ],
    questions: [
      { id: 'polar-jacobian-1', question: 'x² + y² ≤ 4 diski üzerinde ∬_R e^(−(x²+y²)) dA kaçtır?', options: ['π(1 − e⁻⁴)', '2π(1 − e⁻⁴)', 'π(1 − e⁻²)', 'e⁻⁴'], correctIndex: 0, explanation: '∫[0,2π] ∫[0,2] e^(−r²) r dr dθ = 2π · [−½ e^(−r²)]₀² = π(1 − e⁻⁴).' },
      { id: 'polar-jacobian-2', question: 'x² + y² ≤ 2x diski kutupsal iki katlı integralde hangi θ aralığıyla taranır?', options: ['[0, 2π]', '[0, π]', '[−π/2, π/2]', '[0, π/2]'], correctIndex: 2, explanation: 'r = 2 cos θ sağ yarı düzlemdedir ve cos θ yalnız [−π/2, π/2] aralığında pozitif kalarak çemberi bir kez tarar.' },
      { id: 'polar-jacobian-3', question: 'Gauss integralinde ∫[−∞,∞] e^(−x²) dx değeri aşağıdakilerden hangisidir?', options: ['π', '√π', '2π', '√(2π)'], correctIndex: 1, explanation: 'I² = ∬ e^(−(x²+y²)) dA = ∫[0,2π] ∫[0,∞) e^(−r²) r dr dθ = π olduğundan I = √π.' },
      { id: 'polar-jacobian-4', question: 'u = x + y, v = x − y seçilirse ∬_R f(x,y) dx dy dönüşümünde du dv önündeki |J| çarpanı kaç olur?', options: ['2', '1', '1/2', '1/4'], correctIndex: 2, explanation: '∂(u,v)/∂(x,y) = 1·(−1) − 1·1 = −2; tersinin mutlak değeri 1/2’dir.' },
      { id: 'polar-jacobian-5', question: 'x = 2r cos θ, y = 3r sin θ eliptik kutupsal dönüşümünün |J(r,θ)| çarpanı nedir?', options: ['6', '6r', 'r', '5r'], correctIndex: 1, explanation: 'det([2cosθ, −2r sinθ], [3sinθ, 3r cosθ]) = 6r(cos²θ + sin²θ) = 6r.' }
    ],
    checklist: [
      'Kutupsal geçişte r dr dθ elemanını eksiksiz yazıyorum.',
      'Eksen dışı çemberlerde r = 0 açılarını bulup bölgeyi bir kez tarıyorum.',
      'Gauss integralinin I² ve kutupsal türetimini biliyorum.',
      'Doğrusal, eliptik ve hiperbolik dönüşümlerde |J| = |∂(x,y)/∂(u,v)| çarpanını doğru hesaplıyorum.'
    ]
  };

  const tripleIntegrals = {
    id: 'triple-integrals',
    title: 'Üç katlı integraller, silindirik ve küresel koordinatlar',
    shortTitle: 'Üç katlı',
    description: '3B izdüşümle sınır kur; kütle/hacim hesapla ve silindirik–küresel koordinatlara geç.',
    duration: '2.5 saat',
    icon: 'integral',
    learningIntro: {
      prerequisites: ['İki katlı integraller ve Tip I/II bölgeler', 'Düzlem, paraboloid, koni ve küre denklemlerini tanıma'],
      symbols: [
        { symbol: '∭_E f dV', meaning: '3 boyutlu E cismi üzerinde f(x,y,z) fonksiyonunun üç katlı integrali.' },
        { symbol: 'r dz dr dθ', meaning: 'Silindirik koordinatlarda hacim elemanı (dV).' },
        { symbol: 'ρ² sin φ dρ dφ dθ', meaning: 'Küresel koordinatlarda hacim elemanı; φ ∈ [0,π] (+z ekseninden açı).' }
      ],
      advice: '3B sorularda şekli zihninde dilimle: önce en içteki değişkenin (ör. z) hangi alt yüzeyden girip hangi üst yüzeyden çıktığını yaz, sonra bu iki yüzeyi eşitleyerek xy düzlemindeki 2B gölgeyi (D) oku.'
    },
    sections: [
      sec(
        'Dik koordinatlarda üç katlı integral ve izdüşüm',
        'Üç boyutlu E = {(x,y,z) : (x,y) ∈ D, u₁(x,y) ≤ z ≤ u₂(x,y)} bölgesi üzerinde sürekli bir f(x,y,z) fonksiyonunun üç katlı integrali, önce z boyunca alt yüzey u₁(x,y)’den üst yüzey u₂(x,y)’ye iç integral alınarak 2B izdüşüm bölgesi D üzerinde bir iki katlı integrale indirgenir. Benzer biçimde cismin xz düzlemine izdüşümü (y içte) veya yz düzlemine izdüşümü (x içte) kullanılarak toplam 3! = 6 farklı entegrasyon sırası kurulabilir. En doğru sıra, cismin sınırlarını tek parça hâlinde veren izdüşüm düzlemidir.',
        '∭[E] f dV = ∬[D] (∫[u₁(x,y), u₂(x,y)] f(x,y,z) dz) dA',
        [
          R`\iiint_E f(x,y,z)\,dV=\iint_D\left[\int_{u_1(x,y)}^{u_2(x,y)}f(x,y,z)\,dz\right]dA`,
          R`\text{Kutu }[a,b]\times[c,d]\times[p,q]:\quad \iiint_B f\,dV=\int_a^b\int_c^d\int_p^q f(x,y,z)\,dz\,dy\,dx`,
          R`\text{xz izdüşümü }(y\text{ içte}):\quad \iiint_E f\,dV=\iint_{D_{xz}}\left[\int_{v_1(x,z)}^{v_2(x,z)}f(x,y,z)\,dy\right]dx\,dz`
        ],
        'İçteki z sınırlarını yazdıktan sonra 2B gölge D’yi bulmak için mutlaka u₁(x,y) = u₂(x,y) kesişim denklemini çöz; dıştaki iki integral artık bildiğin 2B integral problemidir.',
        guide(
          'Üç boyutlu cismin alt/üst sınır yüzeylerini ve 2B düzlemdeki izdüşüm gölgesini (D) adım adım kur.',
          [
            step('En iç değişkeni ve iki sınır yüzeyini belirle', 'Eğer z, iki yüzey arasında sıkışmışsa u₁(x,y) ≤ z ≤ u₂(x,y) yaz; cisim y = x² + z² gibi bir paraboloidse en içte y almak çok daha kolaydır.', R`u_1(x,y)\le z\le u_2(x,y)`),
            step('İki yüzeyi eşitleyerek 2B izdüşüm gölgesi D’yi bul', 'u₁(x,y) = u₂(x,y) (veya z = 0 taban kesiti) denklemi xy düzleminde D’nin sınır eğrisini verir.', R`z=0\text{ ve }z=4-x-2y\ \Longrightarrow\ D:\ x+2y\le 4,\ x\ge 0,\ y\ge 0`),
            step('D gölgesi üzerinde Tip I, Tip II veya kutupsal sınır kur', 'Dış integralde daima sabit sayılar, ortadaki integralde yalnız dış değişkenin fonksiyonu, en içteki integralde ise dıştaki iki değişkenin fonksiyonu bulunmalıdır.', R`\int_0^2\int_0^{4-2y}\int_0^{4-x-2y}f(x,y,z)\,dz\,dx\,dy`),
            step('İçten dışa üç tek katlı integrali sırayla çöz', 'Her integral adımında bir değişken tamamen elenir ve son adımda tek bir reel sayı kalır.')
          ],
          'Birinci sekizlide x + y + z ≤ 2 dörtyüzlüsünün dz dy dx sırasındaki üç katlı integral sınırları nedir?',
          'En içte 0 ≤ z ≤ 2 − x − y; z = 0 gölgesi x + y ≤ 2 (x,y ≥ 0) üçgeni olduğundan ortada 0 ≤ y ≤ 2 − x, en dışta 0 ≤ x ≤ 2.',
          R`\int_0^2\int_0^{2-x}\int_0^{2-x-y}f(x,y,z)\,dz\,dy\,dx`
        ),
        {
          why: [
            'İki katlı integralde 2B bir bölgenin üzerine dikey sütunlar koyuyorduk; üç katlı integralde 3B bir cismin içini Δx Δy Δz birim küplerine bölüp her küpte f(x,y,z) yoğunluğunu topluyoruz.',
            'Üç boyutlu şekli doğrudan çizmek zor olsa da izdüşüm yöntemi problemi iki küçük adıma böler: önce z’yi alt ve üst yüzey arasında hapsedersin, sonra şeklin tepeden xy zeminine düşen 2B gölgesi D üzerinde eski iki katlı integral bilgini uygularsın.',
            'Bazı sorularda cisim x veya y eksenine simetrik olabilir (ör. y = 4 − x² − z² paraboloidi ile y = 0 düzlemi). Bu durumda ilk integralde y ∈ [0, 4 − x² − z²] alıp xz düzlemindeki x² + z² ≤ 4 gölgesini kullanmak köklü ifadelerden kurtarır.'
          ],
          when: 'Dörtyüzlü, kama, prizma veya düzlem–paraboloid kesişimli 3B cisimler üzerinde üç katlı integral kurulurken.',
          reading: [
            'u₁(x,y) ≤ z ≤ u₂(x,y): dikey z ışınının cisme girdiği alt yüzey ve çıktığı üst yüzey.',
            'D (izdüşüm): cismin xy düzlemine dik düşen gölgesi (tüm (x,y) çiftleri).',
            '6 farklı sıra: dz dy dx, dz dx dy, dy dz dx, dy dx dz, dx dz dy, dx dy dz.',
            'Sınır kontrolü: en dış sabit, orta 1 değişkenli, en iç en çok 2 değişkenli olabilir.'
          ],
          worked: {
            question: 'x = 0, y = 0, z = 0 ve x + 2y + z = 4 düzlemleriyle sınırlı E dörtyüzlüsünde ∭_E z dV integralini hesapla.',
            steps: [
              p('Alt yüzey z = 0, üst yüzey z = 4 − x − 2y. Taban izdüşümü D (z = 0): x ≥ 0, y ≥ 0, x + 2y ≤ 4 üçgenidir. Kesirsiz olması için 0 ≤ y ≤ 2, 0 ≤ x ≤ 4 − 2y seç.', R`\iiint_E z\,dV=\int_0^2\int_0^{4-2y}\int_0^{4-x-2y} z\,dz\,dx\,dy`),
              p('İç z integralini al.', R`\int_0^{4-x-2y} z\,dz=\left[\frac{z^2}{2}\right]_0^{4-x-2y}=\frac12(4-x-2y)^2`),
              p('Ortadaki x integralini u = 4 − x − 2y (du = −dx) ile hesapla.', R`\int_0^{4-2y}\frac12(4-x-2y)^2\,dx=\left[-\frac{(4-x-2y)^3}{6}\right]_{x=0}^{x=4-2y}=\frac16(4-2y)^3`),
              p('Dış y integralini [0,2] aralığında tamamla.', R`\frac16\int_0^2(4-2y)^3\,dy=\frac16\left[-\frac{(4-2y)^4}{8}\right]_0^2=\frac{4^4}{48}=\frac{256}{48}=\frac{16}{3}`)
            ]
          },
          mistake: 'Dış y veya x sınırlarını kesim noktalarına bakmadan yanlış almak veya z sınırını bulduktan sonra D gölgesi için z = 0 yerine z = sabit koymayı unutmak.'
        }
      ),
      sec(
        'Üç katlı integral uygulamaları: hacim, kütle ve ağırlık merkezi',
        'Üç katlı integralde f(x,y,z) = 1 alındığında ∭_E 1 dV doğrudan 3B cismin hacmini V(E) verir. Cismin her noktasındaki kütle yoğunluğu δ(x,y,z) olarak verilirse toplam kütle m = ∭_E δ dV ile, üç koordinat düzlemine göre statik momentler M_{yz} = ∭_E xδ dV, M_{xz} = ∭_E yδ dV, M_{xy} = ∭_E zδ dV ile hesaplanır. Kütle (ağırlık) merkezi koordinatları (x̄, ȳ, z̄) = (M_{yz}/m, M_{xz}/m, M_{xy}/m) ve herhangi bir f fonksiyonunun 3B ortalama değeri f_ort = (1/V(E)) ∭_E f dV biçimindedir.',
        'V = ∭[E] dV  ·  m = ∭[E] δ dV  ·  (x̄,ȳ,z̄) = (M_{yz}/m, M_{xz}/m, M_{xy}/m)  ·  f_ort = (1/V) ∭[E] f dV',
        [
          R`V(E)=\iiint_E 1\,dV,\qquad m=\iiint_E \delta(x,y,z)\,dV,\qquad f_{\text{ort}}=\frac{1}{V(E)}\iiint_E f(x,y,z)\,dV`,
          R`M_{yz}=\iiint_E x\delta\,dV,\qquad M_{xz}=\iiint_E y\delta\,dV,\qquad M_{xy}=\iiint_E z\delta\,dV`,
          R`\bar x=\frac{M_{yz}}{m},\qquad \bar y=\frac{M_{xz}}{m},\qquad \bar z=\frac{M_{xy}}{m}`
        ],
        'Bölge E ve yoğunluk δ(x,y,z) bir koordinat düzlemine (ör. yz düzlemi: x → −x) göre simetrikse ilgili moment tek fonksiyon nedeniyle 0 olur ve doğrudan x̄ = 0 yazabilirsin!',
        guide(
          'Üç katlı integralle 3B hacim, değişken yoğunluklu kütle, kütle merkezi ve ortalama değeri simetriden yararlanarak hesapla.',
          [
            step('Simetrik koordinatları en baştan belirle', 'Örneğin E bir silindir/küre/paraboloid olup x²+y²’ye ve z’ye bağlı bir yoğunluk δ(r,z) taşıyorsa x → −x ve y → −y simetrisinden x̄ = 0 ve ȳ = 0 anında sıfırdır.', R`E\text{ ve }\delta\text{, }x\to -x\text{ simetrik}\ \Longrightarrow\ \iiint_E x\delta\,dV=0\ \Longrightarrow\ \bar x=0`),
            step('Toplam kütle m (veya hacim V) integralini kur', 'Sabit yoğunluklu homojen cisimde (δ = c) ağırlık merkezi yoğunluktan bağımsızdır (sentroid) ve δ = 1 alınabilir.', R`m=\iiint_E \delta(x,y,z)\,dV`),
            step('Sadece sıfır olmayan momentleri aynı sınırlarla hesapla', 'Bölge sınırlarını yeniden kurmana gerek yoktur; aynı sınırlar içinde yalnızca z̄ için zδ çarpanını entegre edersin.', R`M_{xy}=\iiint_E z\delta(x,y,z)\,dV`),
            step('Momenti kütleye böl ve fiziksel mantık kontrolü yap', 'Bulduğun (x̄, ȳ, z̄) noktası konveks cismin içinde kalmalı ve yoğunluğun fazla olduğu tarafa kaymış olmalıdır.', R`\bar z=\frac{M_{xy}}{m}`)
          ],
          'E = [0,1] × [0,1] × [0,2] prizmasında yoğunluk δ(x,y,z) = z ise kütle merkezi (x̄, ȳ, z̄) nedir?',
          'x ve y’de simetriden x̄ = 1/2, ȳ = 1/2. Kütle m = ∫[0,2] z dz = 2, M_{xy} = ∫[0,2] z² dz = 8/3 olduğundan z̄ = (8/3)/2 = 4/3.',
          R`m=2,\quad M_{xy}=\frac83\ \Longrightarrow\ (\bar x,\bar y,\bar z)=\left(\frac12,\frac12,\frac43\right)`
        ),
        {
          why: [
            'Fiziksel bir cismin her noktasında madde yoğunluğu δ(x,y,z) farklı olabilir (örneğin tabanı ağır, tepesi hafif bir koni). Küçük ΔV hacmindeki kütle Δm ≈ δ ΔV olduğundan tüm cismin kütlesi bu parçaların üç katlı integralidir.',
            'Ağırlık merkezi (x̄, ȳ, z̄), her Δm kütlesinin konum koordinatıyla ağırlıklandırılmış ortalamasıdır. İstatistikte üç sürekli rastgele değişkenin (X,Y,Z) ortak yoğunluğu f(x,y,z) olduğunda beklenen değer vektörü (E[X], E[Y], E[Z]) = (∭ x f dV, ∭ y f dV, ∭ z f dV) birebir kütle merkezi formülüdür (m = 1).',
            'Homojen (δ sabit) cisimlerde kütle merkezi yalnız cismin geometrisine bağlıdır ve sentroid adını alır.'
          ],
          when: '“3B cismin hacmi”, “yoğunluğu δ(x,y,z) olan cismin kütlesi ve ağırlık merkezi” veya “3B ortalama sıcaklık/değer” sorularında.',
          reading: [
            'M_{yz} = ∭ xδ dV: yz düzlemine uzaklık x olduğundan x̄ koordinatını belirler.',
            'M_{xz} = ∭ yδ dV: xz düzlemine uzaklık y olduğundan ȳ koordinatını belirler.',
            'M_{xy} = ∭ zδ dV: xy düzlemine uzaklık z olduğundan z̄ koordinatını belirler.',
            'Homojen cisim (δ = sabit): δ pay ve paydada sadeleşir, z̄ = (1/V) ∭ z dV olur.'
          ],
          worked: {
            question: 'E = [0, 1] × [0, 2] × [0, 3] kutusunda yoğunluk δ(x,y,z) = 2x + z ise toplam kütleyi ve M_{xy} momentini bul.',
            steps: [
              p('Toplam kütle integralini kur: her üç sınır sabittir.', R`m=\int_0^1\int_0^2\int_0^3 (2x+z)\,dz\,dy\,dx`),
              p('İç z integralini al: [2xz + z²/2]₀³ = 6x + 9/2. y ∈ [0,2] integrali 2 ile çarpar: 12x + 9.', R`m=\int_0^1(12x+9)\,dx=\Bigl[6x^2+9x\Bigr]_0^1=15`),
              p('z̄ için M_{xy} = ∭ z(2x + z) dV = ∭ (2xz + z²) dV kur.', R`M_{xy}=\int_0^1\int_0^2\left[xz^2+\frac{z^3}{3}\right]_0^3 dy\,dx=\int_0^1\int_0^2(9x+9)\,dy\,dx`),
              p('y ∈ [0,2] ve x ∈ [0,1] integrallerini bitirip z̄ = M_{xy}/m oranını yaz.', R`M_{xy}=\int_0^1(18x+18)\,dx=9+18=27\ \Longrightarrow\ \bar z=\frac{27}{15}=\frac95=1.8`)
            ]
          },
          mistake: 'Moment indisleriyle koordinatı karıştırmak (örneğin M_{xy} yerine x·δ yazmak). Kural basittir: xy düzlemine olan uzaklık z’dir, bu yüzden M_{xy} içinde daima z·δ vardır.'
        }
      ),
      sec(
        'Silindirik koordinatlarda üç katlı integral',
        'Silindirik koordinatlar (r, θ, z), xy düzlemindeki kutupsal koordinatların (r, θ) yanına dikey z yüksekliğinin aynen eklenmesiyle oluşur: x = r cos θ, y = r sin θ, z = z (r ≥ 0, θ ∈ [0, 2π]). Bu 3B dönüşümün 3×3 Jakobiyen determinantı ∂(x,y,z)/∂(r,θ,z) = r olduğundan hacim elemanı dV = r dz dr dθ biçimini alır. Dairesel silindir (r = a), dairesel paraboloid (z = r²) ve z-eksenine simetrik dik koni (z = r) içeren tüm 3B bölgelerde Kartezyen köklü sınırları ortadan kaldırır.',
        'x = r cos θ, y = r sin θ, z = z  ·  x² + y² = r²  ·  dV = r dz dr dθ',
        [
          R`x=r\cos\theta,\quad y=r\sin\theta,\quad z=z,\qquad x^2+y^2=r^2,\qquad \frac{\partial(x,y,z)}{\partial(r,\theta,z)}=r`,
          R`\iiint_E f(x,y,z)\,dV=\int_\alpha^\beta\int_{r_1(\theta)}^{r_2(\theta)}\int_{u_1(r,\theta)}^{u_2(r,\theta)} f(r\cos\theta,r\sin\theta,z)\,r\,dz\,dr\,d\theta`,
          R`\text{Temel yüzeyler: }x^2+y^2=a^2\Leftrightarrow r=a,\quad z=x^2+y^2\Leftrightarrow z=r^2,\quad z=\sqrt{x^2+y^2}\Leftrightarrow z=r`
        ],
        'Silindirikte dV içine r Jakobiyen çarpanını yazmayı unutma; ayrıca z sınırları genellikle r’ye bağlı olduğu için en içte dz, sonra dr, en dışta dθ sırası en yaygın ve temiz sıradır.',
        guide(
          'z-eksenine simetrik silindir, paraboloid ve koni cisimlerinde silindirik üç katlı integrali kur ve çöz.',
          [
            step('Alt ve üst yüzeyleri r ve θ cinsinden yaz', 'x²+y² gördüğün her yere r² yerleştir: paraboloid z = r², üst küre z = √(R² − r²), koni z = k r olur.', R`z=x^2+y^2\Rightarrow z=r^2,\qquad x^2+y^2+z^2=R^2\Rightarrow z=\pm\sqrt{R^2-r^2}`),
            step('İki yüzeyi eşitleyerek xy taban izdüşümü D’yi bul', 'u₁(r,θ) = u₂(r,θ) denklemini r için çözerek taban çemberinin yarıçapını (veya r(θ) sınırını) belirle.', R`r^2=4\Rightarrow 0\le r\le 2,\qquad 0\le\theta\le 2\pi`),
            step('dV = r dz dr dθ ile üç katlı integrali yaz', 'İntegranddaki x, y terimlerini r cos θ, r sin θ yap ve mutlaka r çarpanını ekle.', R`\int_0^{2\pi}\int_0^2\int_{r^2}^4 f(r\cos\theta,r\sin\theta,z)\,r\,dz\,dr\,d\theta`),
            step('İç z integralinden sonra r integrali ve θ integralini bitir', 'Özellikle üst sınır √(R² − r²) olduğunda dV içindeki r çarpanı u = R² − r² dönüşümü için tam hazır bekler.')
          ],
          'z = √(x²+y²) konisi ile z = 4 düzlemi arasında kalan katı koninin hacmi silindirik koordinatla nedir?',
          'Sınırlar: 0 ≤ θ ≤ 2π, 0 ≤ r ≤ 4 ve r ≤ z ≤ 4. V = 2π ∫[0,4] (4 − r)r dr = 2π [2r² − r³/3]₀⁴ = 2π(32 − 64/3) = 64π/3.',
          R`V=\int_0^{2\pi}\int_0^4\int_r^4 r\,dz\,dr\,d\theta=2\pi\int_0^4(4r-r^2)\,dr=\frac{64\pi}{3}`
        ),
        {
          why: [
            'Silindirik koordinat sistemi tamamen 2B kutupsal koordinatların z ekseni boyunca yukarı-aşağı kopyalanmasıdır. Bu nedenle 2B kutupsal alan elemanı dA = r dr dθ yükseklik dz ile çarpıldığında 3B hacim elemanı dV = r dz dr dθ hemen görünür.',
            'Kartezyen koordinatlarda x² + y² = a² silindiri içinde çalışmak −a ≤ x ≤ a ve −√(a²−x²) ≤ y ≤ √(a²−x²) gibi ağır köklü sınırlar üretir. Silindirikte bu iki sınır 0 ≤ r ≤ a ve 0 ≤ θ ≤ 2π sabit kutusuna dönüşür.',
            'Hatta küre–silindir kesişimi (ör. küreden ortasından silindir delinerek çıkarılan “peçete halkası” hacmi) silindirik koordinatlarda birkaç satırda çözülür.'
          ],
          when: 'Cismin denklemlerinde x² + y² baskınsa (silindir, paraboloid, koni, z = sabit düzlemleri veya silindirik kabuklar).',
          reading: [
            'r = √(x²+y²) ≥ 0: noktanın z eksenine olan dik uzaklığı (orijine değil!).',
            'θ ∈ [0, 2π]: xy düzlemine izdüşümün pozitif x ekseniyle açısı.',
            'z ∈ ℝ: doğrudan Kartezyen yükseklik koordinatı.',
            'Jakobiyen |∂(x,y,z)/∂(r,θ,z)| = r: hacim elemanının vazgeçilmez r çarpanı.'
          ],
          worked: {
            question: 'z = √(x²+y²) konisinin üstünde ve x²+y²+z² = 8 küresinin içinde kalan bölgenin hacmini silindirik koordinatla bul.',
            steps: [
              p('Silindirikte koni z = r, kürenin üst yarısı z = √(8 − r²) olur. Kesişimi çöz: r = √(8 − r²) ⇒ 2r² = 8 ⇒ r = 2.', R`0\le\theta\le 2\pi,\qquad 0\le r\le 2,\qquad r\le z\le\sqrt{8-r^2}`),
              p('Hacim integralini dV = r dz dr dθ ile kur ve önce z integralini al.', R`V=\int_0^{2\pi}\int_0^2\int_r^{\sqrt{8-r^2}}r\,dz\,dr\,d\theta=2\pi\int_0^2\left(r\sqrt{8-r^2}-r^2\right)dr`),
              p('İlk parça için u = 8 − r², du = −2r dr (r = 0 ⇒ u = 8, r = 2 ⇒ u = 4) koy.', R`\int_0^2 r\sqrt{8-r^2}\,dr=\frac12\int_4^8 u^{1/2}\,du=\left[\frac{u^{3/2}}{3}\right]_4^8=\frac{16\sqrt2-8}{3}`),
              p('İkinci parça ∫[0,2] r² dr = 8/3 çıkarıldığında hacim tamamlanır.', R`V=2\pi\left(\frac{16\sqrt2-8}{3}-\frac{8}{3}\right)=\frac{32\pi}{3}(\sqrt2-1)`)
            ]
          },
          mistake: 'Silindirikte r’yi orijine uzaklık sanmak (orijine uzaklık küreseldeki ρ = √(r²+z²)’dir) veya dV = r dz dr dθ içindeki r çarpanını atlamak.'
        }
      ),
      sec(
        'Küresel koordinatlar ve dV = ρ² sin φ dρ dφ dθ',
        'YTÜ MAT2001 ders kitabı Thomas’ Calculus (ve matematik standardı) konvansiyonunda küresel koordinatlar (ρ, φ, θ) ile tanımlanır: ρ = √(x²+y²+z²) ≥ 0 noktanın orijine uzaklığı, φ ∈ [0, π] pozitif z ekseninden aşağı doğru ölçülen polar açı ve θ ∈ [0, 2π] xy düzlemindeki azimut açısıdır. Dik üçgen izdüşümünden r = ρ sin φ ve z = ρ cos φ gelir; böylece x = ρ sin φ cos θ, y = ρ sin φ sin θ, z = ρ cos φ olur. Bu dönüşümün 3×3 Jakobiyen determinantı ρ² sin φ olduğundan hacim elemanı dV = ρ² sin φ dρ dφ dθ biçimindedir.',
        'x = ρ sin φ cos θ, y = ρ sin φ sin θ, z = ρ cos φ  ·  dV = ρ² sin φ dρ dφ dθ  ·  φ ∈ [0, π]',
        [
          R`x=\rho\sin\phi\cos\theta,\quad y=\rho\sin\phi\sin\theta,\quad z=\rho\cos\phi,\qquad \rho^2=x^2+y^2+z^2`,
          R`\frac{\partial(x,y,z)}{\partial(\rho,\phi,\theta)}=\rho^2\sin\phi\ge 0\quad(0\le\phi\le\pi)\ \Longrightarrow\ dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta`,
          R`\text{Standart yüzeyler: }\underbrace{x^2+y^2+z^2=a^2}_{\rho=a},\quad \underbrace{z=\sqrt{x^2+y^2}}_{\phi=\pi/4},\quad \underbrace{x^2+y^2+z^2=2az}_{\rho=2a\cos\phi\ (0\le\phi\le\pi/2)}`
        ],
        'φ açısı xy düzleminden değil +z ekseninden ölçülür (+z ekseni φ = 0, xy düzlemi φ = π/2, −z ekseni φ = π). Tam küre için φ ∈ [0, π] ve θ ∈ [0, 2π] alınır — φ’yi [0, 2π] yaparsan hacim 0 veya yanlış çıkar!',
        guide(
          'Küre, yarım küre, küresel kabuk ve koni kesimlerinde küresel koordinat integralini Thomas konvansiyonuyla kur.',
          [
            step('Üç küresel bileşeni ve aralık sınırlarını yerleştir', 'ρ ≥ 0 daima orijinden dışa doğru artar; φ ∈ [0, π] kuzey kutbundan güney kutbuna iner; θ ∈ [0, 2π] yatay tam tur döner.', R`0\le\rho<\infty,\qquad 0\le\phi\le\pi,\qquad 0\le\theta\le 2\pi`),
            step('Küre ve koni yüzeylerini küresel denklemlere çevir', 'z = k√(x²+y²) konisi ρ cos φ = k ρ sin φ ⇒ cot φ = k ⇒ φ = arccot(k) sabit açısına; z = c düzlemi ρ = c sec φ yüzeyine dönüşür.', R`z=\sqrt{3(x^2+y^2)}\ \Longleftrightarrow\ \tan\phi=\frac{1}{\sqrt3}\ \Longleftrightarrow\ \phi=\frac\pi6`),
            step('İntegrandı ve ρ² sin φ hacim elemanını çarp', 'Örneğin integrand x²+y²+z² = ρ² ise dV ile birleşince ρ⁴ sin φ dρ dφ dθ olur.', R`\iiint_E(x^2+y^2+z^2)\,dV=\iiint\rho^2\cdot\rho^2\sin\phi\,d\rho\,d\phi\,d\theta`),
            step('Sabit küresel kutuda üç tek katlı integrali ayırıp çarp', 'Küre veya küre–koni kesiminde sınırlar sabitse θ, φ ve ρ integralleri ayrı ayrı hesaplanıp çarpılır.')
          ],
          'Yarıçapı R olan tam kürenin hacmini küresel koordinatlarla üç integralin çarpımı olarak göster.',
          '0 ≤ ρ ≤ R, 0 ≤ φ ≤ π, 0 ≤ θ ≤ 2π: V = (∫[0,2π] dθ)(∫[0,π] sin φ dφ)(∫[0,R] ρ² dρ) = 2π · 2 · (R³/3) = (4/3)πR³.',
          R`V=\left(\int_0^{2\pi}d\theta\right)\left(\int_0^\pi\sin\phi\,d\phi\right)\left(\int_0^R\rho^2\,d\rho\right)=2\pi\cdot 2\cdot\frac{R^3}{3}=\frac43\pi R^3`
        ),
        {
          why: [
            'Geometrik olarak küresel kutunun üç dik kenarı vardır: radyal yönde Δρ, meridyen yayı boyunca ρ Δφ, ve yarıçapı r = ρ sin φ olan yatay paralel çemberi boyunca (ρ sin φ) Δθ. Bu üç kenarın çarpımı hacim elemanını doğrudan verir: ΔV ≈ (Δρ)(ρ Δφ)(ρ sin φ Δθ) = ρ² sin φ Δρ Δφ Δθ.',
            'Dikkat edilmesi gereken evrensel bir ayrım vardır: bazı fizik kitapları θ ve φ harflerinin rollerini değiştirir. Ancak tüm kalkülüs ders kitaplarında (Thomas, Stewart, Adams) ve YTÜ MAT2001 sınavlarında φ polar açı (+z’den), θ ise xy düzlemindeki kutupsal açıdır.',
            'Az önce silindirikte köklü u-dönüşümüyle 4 adımda çözdüğümüz koni–küre “dondurma külahı” hacmi, küresel koordinatlarda sınırları sabit [0,a]×[0,π/4]×[0,2π] olan 2 satırlık bir çarpıma dönüşür.'
          ],
          when: 'Bölge küre, yarım küre, küresel kabuk (a ≤ ρ ≤ b), küre–koni kesimi veya ρ = 2a cos φ (z eksenine teğet küre) olduğunda.',
          reading: [
            'ρ ≥ 0: orijine 3B uzaklık (ρ² = x² + y² + z² = r² + z²).',
            'φ ∈ [0, π]: +z ekseninden ölçülen açı (üst yarım uzay [0, π/2], alt yarım uzay [π/2, π]).',
            'θ ∈ [0, 2π]: xy düzlemindeki standart kutupsal açı.',
            'r = ρ sin φ: silindirik yarıçap r ile küresel (ρ, φ) arasındaki köprü (ör. x²+y² = ρ² sin²φ).'
          ],
          worked: {
            question: 'z = √(x²+y²) konisi ile x²+y²+z² = 4 küresi arasında kalan üst “dondurma külahı” bölgesinin hacmini küresel koordinatla bul.',
            steps: [
              p('Küre x²+y²+z² = 4 ⇒ ρ = 2; üst koni z = √(x²+y²) ⇒ ρ cos φ = ρ sin φ ⇒ φ = π/4 olur.', R`E=\left\{(\rho,\phi,\theta):\ 0\le\rho\le 2,\ 0\le\phi\le\frac\pi4,\ 0\le\theta\le 2\pi\right\}`),
              p('Hacim integralini dV = ρ² sin φ dρ dφ dθ ile kur.', R`V=\int_0^{2\pi}\int_0^{\pi/4}\int_0^2 \rho^2\sin\phi\,d\rho\,d\phi\,d\theta`),
              p('Tüm sınırlar sabit olduğundan üç tek katlı integrali ayır ve hesapla.', R`V=\left(\int_0^{2\pi}d\theta\right)\left(\int_0^{\pi/4}\sin\phi\,d\phi\right)\left(\int_0^2\rho^2\,d\rho\right)`),
              p('Değerleri çarp: 2π · [−cos φ]₀^(π/4) · [ρ³/3]₀² = 2π · (1 − √2/2) · (8/3) = (8π/3)(2 − √2).', R`V=2\pi\left(1-\frac{\sqrt2}{2}\right)\frac83=\frac{8\pi}{3}(2-\sqrt2)`)
            ]
          },
          mistake: 'Küresel hacim elemanında sin φ’yi unutmak (yalnız ρ² yazmak), tam kürede φ için [0, 2π] yazmak veya z = √(x²+y²) konisinde φ’yi [π/4, π/2] almak (koninin ÜSTÜ/İÇİ +z eksenine yakın olan [0, π/4] aralığıdır!).'
        }
      ),
      sec(
        'Küre ve koni bölgelerinde doğru koordinat seçimi',
        'Bir üç katlı integral sorusunda ilk ve en önemli karar, hangi koordinat sisteminin (Kartezyen, Silindirik veya Küresel) hem bölge sınırlarını hem integrandı en sade hâle getireceğini seçmektir. Düzlemlerle sınırlı dörtyüzlü ve prizmalarda Kartezyen; silindir (x²+y² = a²), paraboloid (z = x²+y²) ve düz kapak kombinasyonlarında Silindirik; orijin merkezli küre (x²+y²+z² = a²), küresel kabuk ve koni kesimlerinde ise Küresel koordinatlar rakipsizdir. Karar verirken yalnız bölgenin şekline değil, integranddaki (x²+y²) ile (x²+y²+z²) yapılarına da birlikte bakılmalıdır.',
        'Düzlemler ⇒ dx dy dz  ·  Silindir/Paraboloid (x²+y²) ⇒ r dz dr dθ  ·  Küre/Koni (x²+y²+z²) ⇒ ρ² sin φ dρ dφ dθ',
        [
          R`\text{Kartezyen }(x,y,z):\quad dV=dz\,dy\,dx\quad\text{(düzlemler, kutular, dörtyüzlüler)}`,
          R`\text{Silindirik }(r,\theta,z):\quad dV=r\,dz\,dr\,d\theta\quad\text{(}x^2+y^2\text{, silindir, paraboloid, düz z sınırları)}`,
          R`\text{Küresel }(\rho,\phi,\theta):\quad dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta\quad\text{(}x^2+y^2+z^2\text{, küre, küresel kabuk, koni)}`
        ],
        'z = x²+y² paraboloidini küresele çevirmek (ρ = cos φ / sin²φ) işlemi gereksiz ağırlaştırır; paraboloid gördüğünde hemen Silindirik seç. Tam tersi e^((x²+y²+z²)^(3/2)) gördüğünde hemen Küresel seç!',
        guide(
          'Koordinat sistemi belirtilmeyen bir 3B integralde bölge + integrand çiftine göre en hızlı sistemi seç.',
          [
            step('Bölge sınırlarındaki baskın ifadeyi tanı', 'Lineer denklemler (Ax+By+Cz=D) → Kartezyen; x²+y² ve z → Silindirik; x²+y²+z² ve koniler → Küresel.', R`x^2+y^2=r^2\ (\text{silindirik}),\qquad x^2+y^2+z^2=\rho^2\ (\text{küresel})`),
            step('İntegranddaki kök veya üstel yapıyı kontrol et', '√(x²+y²+z²) = ρ veya (x²+y²+z²)^(3/2) = ρ³ ifadeleri küreseldeki ρ² çarpanıyla doğrudan u = ρ³ dönüşümü kurar.', R`e^{(x^2+y^2+z^2)^{3/2}}dV=e^{\rho^3}\rho^2\sin\phi\,d\rho\,d\phi\,d\theta`),
            step('Kaydırılmış küre ve koni sınırlarını hatırla', 'x²+y²+(z−a)² ≤ a² ⇔ x²+y²+z² ≤ 2az küresi küreselde 0 ≤ ρ ≤ 2a cos φ (0 ≤ φ ≤ π/2) verir.', R`x^2+y^2+z^2=2az\ \Longleftrightarrow\ \rho^2=2a\rho\cos\phi\ \Longleftrightarrow\ \rho=2a\cos\phi`),
            step('Seçtiğin sistemin Jakobiyenini ve açı aralıklarını baştan kontrol et', 'Silindirikte r ≥ 0; küreselde ρ ≥ 0, φ ∈ [0,π], θ ∈ [0,2π] aralıklarının dışına taşmadığını doğrula.')
          ],
          'z = x²+y² paraboloidi ile z = 9 düzlemi arasındaki bölgede ∭_E z dV için hangi koordinat sistemi seçilmelidir?',
          'Silindirik koordinatlar. Sınırlar 0 ≤ θ ≤ 2π, 0 ≤ r ≤ 3 ve r² ≤ z ≤ 9 olur; z integralinden (81 − r⁴)/2 gelir, 2π ile sadeleşip π ∫[0,3] (81r − r⁵) dr = π(729/2 − 729/6) = 243π bulunur.',
          R`\int_0^{2\pi}\int_0^3\int_{r^2}^9 z\,r\,dz\,dr\,d\theta=\pi\int_0^3(81r-r^5)\,dr=\pi\left[\frac{81r^2}{2}-\frac{r^6}{6}\right]_0^3=243\pi`
        ),
        {
          why: [
            'Aynı üç katlı integral yanlış koordinat sisteminde sayfalar süren trigonometrik dönüşümler gerektirirken, doğru koordinat sisteminde üç sabit sınırlı polinom veya üstel integrale dönüşür.',
            'Örneğin x²+y²+z² ≤ 1 birim küresinde ∭ e^((x²+y²+z²)^(3/2)) dV integrali Kartezyen ya da silindirik koordinatlarda kapalı formda çözülemez; oysa küresel koordinatlarda ρ² e^(ρ³) = (1/3)(e^(ρ³))′ ifadesiyle tek adımda biter.',
            'Final sınavlarında sıklıkla verilen Kartezyen sınırlar (ör. ∫[−1,1] ∫[−√(1−x²), √(1−x²)] ∫[√(x²+y²), √(2−x²−y²)] … dz dy dx) aslında gizlenmiş bir küresel veya silindirik bölgedir; sınırları okumak sorunun yarısını çözer.'
          ],
          when: '“Uygun koordinat sistemine geçerek üç katlı integrali hesaplayınız” veya Kartezyen köklü sınırlarla verilmiş 3B integral sorularında.',
          reading: [
            '∫[−a,a] ∫[−√(a²−x²), √(a²−x²)]: xy düzleminde yarıçapı a tam disk (0 ≤ θ ≤ 2π).',
            '∫[0,a] ∫[0, √(a²−x²)]: xy düzleminde yalnız I. bölge çeyrek disk (0 ≤ θ ≤ π/2).',
            '√(x²+y²) ≤ z ≤ √(R²−x²−y²): koni–küre kesimi (küreselde 0 ≤ φ ≤ π/4, 0 ≤ ρ ≤ R).',
            'x²+y² ≤ z ≤ a: paraboloid–düzlem arası (silindirikte r² ≤ z ≤ a, 0 ≤ r ≤ √a).'
          ],
          worked: {
            question: 'Birim küre E: x² + y² + z² ≤ 1 üzerinde ∭_E e^((x²+y²+z²)^(3/2)) dV integralini uygun koordinat sistemiyle hesapla.',
            steps: [
              p('Hem bölge (orijin merkezli küre) hem integrand ((x²+y²+z²)^(3/2) = ρ³) doğrudan küresel koordinatları işaret eder.', R`E:\ 0\le\rho\le 1,\qquad 0\le\phi\le\pi,\qquad 0\le\theta\le 2\pi`),
              p('dV = ρ² sin φ dρ dφ dθ hacim elemanıyla integrali kur ve üç ayrı değişkene ayır.', R`\iiint_E e^{(x^2+y^2+z^2)^{3/2}}\,dV=\left(\int_0^{2\pi}d\theta\right)\left(\int_0^\pi\sin\phi\,d\phi\right)\left(\int_0^1 \rho^2 e^{\rho^3}\,d\rho\right)`),
              p('İlk iki integral: ∫[0,2π] dθ = 2π ve ∫[0,π] sin φ dφ = [−cos φ]₀^π = 2. Üçüncü integralde u = ρ³, du = 3ρ² dρ dönüşümünü yap.', R`\int_0^1\rho^2 e^{\rho^3}\,d\rho=\frac13\int_0^1 e^u\,du=\frac{e-1}{3}`),
              p('Üç sonucu çarpıp nihai değeri yaz.', R`2\pi\cdot 2\cdot\frac{e-1}{3}=\frac{4\pi(e-1)}{3}`)
            ]
          },
          mistake: 'Birim küredeki Kartezyen sınırların I. sekizli (0 ≤ x, 0 ≤ y, 0 ≤ z) mi yoksa tam küre mi olduğuna bakmadan otomatik 0 ≤ φ ≤ π ve 0 ≤ θ ≤ 2π yazmak (I. sekizli için 0 ≤ φ ≤ π/2 ve 0 ≤ θ ≤ π/2 olur!).'
        }
      )
    ],
    examples: [
      {
        title: 'Silindirik koordinatlarla iki paraboloid arası hacim',
        question: 'Altta z = 2(x² + y²) ve üstte z = 8 − 2(x² + y²) paraboloidleri arasında kalan cismin hacmini silindirik koordinatla bul.',
        steps: [
          'Silindirikte alt yüzey z = 2r², üst yüzey z = 8 − 2r² olur. Kesişim: 2r² = 8 − 2r² ⇒ 4r² = 8 ⇒ r = √2.',
          'xy düzlemindeki taban izdüşümü 0 ≤ r ≤ √2, 0 ≤ θ ≤ 2π diskidir.',
          'Hacim V = ∫[0,2π] ∫[0,√2] ∫[2r², 8−2r²] r dz dr dθ = 2π ∫[0,√2] (8r − 4r³) dr.',
          'r integralini hesapla: 2π · [4r² − r⁴]₀^(√2) = 2π · (4·2 − 4) = 8π.'
        ],
        formulaLatex: R`V=\int_0^{2\pi}\int_0^{\sqrt2}\int_{2r^2}^{8-2r^2}r\,dz\,dr\,d\theta=2\pi\Bigl[4r^2-r^4\Bigr]_0^{\sqrt2}=8\pi`,
        answer: '8π'
      },
      {
        title: 'Küresel koordinatlarla küre–koni kesimi',
        question: 'x²+y²+z² ≤ 9 küresi içinde ve z ≥ √(3(x²+y²)) konisinin üstünde kalan bölgenin hacmini küresel koordinatla hesapla.',
        steps: [
          'Küre ρ = 3. Koni sınırı z = √3 r ⇒ ρ cos φ = √3 ρ sin φ ⇒ tan φ = 1/√3 ⇒ φ = π/6.',
          'Koninin üst kısmı (içi) +z eksenine yakın bölgedir: 0 ≤ φ ≤ π/6, 0 ≤ ρ ≤ 3, 0 ≤ θ ≤ 2π.',
          'Sabit sınırlar nedeniyle hacim V = (∫[0,2π] dθ)(∫[0,π/6] sin φ dφ)(∫[0,3] ρ² dρ) olarak ayrılır.',
          'Hesap: V = 2π · (1 − √3/2) · 9 = 9π(2 − √3).'
        ],
        formulaLatex: R`V=\int_0^{2\pi}d\theta\int_0^{\pi/6}\sin\phi\,d\phi\int_0^3\rho^2\,d\rho=2\pi\left(1-\frac{\sqrt3}{2}\right)\cdot 9=9\pi(2-\sqrt3)`,
        answer: '9π(2 − √3)'
      },
      {
        title: 'Değişken yoğunluklu silindirin kütlesi',
        question: 'x²+y² ≤ 4 ve 0 ≤ z ≤ 3 silindirinde yoğunluk δ(x,y,z) = z√(x²+y²) ise toplam kütleyi bul.',
        steps: [
          'Silindirik koordinatlarda bölge sabit sınırlarla 0 ≤ r ≤ 2, 0 ≤ θ ≤ 2π, 0 ≤ z ≤ 3 olur.',
          'Yoğunluk δ = z·r ve hacim elemanı dV = r dz dr dθ çarpılınca integrand z r² hâline gelir.',
          'Üç sınır sabit ve integrand ayrılabilir olduğundan m = (∫[0,2π] dθ)(∫[0,2] r² dr)(∫[0,3] z dz) yazılır.',
          'Değerler çarpılır: m = 2π · (8/3) · (9/2) = 24π.'
        ],
        formulaLatex: R`m=\left(\int_0^{2\pi}d\theta\right)\left(\int_0^2 r^2\,dr\right)\left(\int_0^3 z\,dz\right)=2\pi\cdot\frac83\cdot\frac92=24\pi`,
        answer: '24π'
      }
    ],
    questions: [
      { id: 'triple-integrals-1', question: 'x ≥ 0, y ≥ 0, z ≥ 0 ve x + y + z ≤ 1 dörtyüzlüsünün hacmi kaçtır?', options: ['1/2', '1/3', '1/6', '1'], correctIndex: 2, explanation: 'Taban üçgeninin alanı 1/2, yükseklik 1. Piramit hacmi V = ∫[0,1] ∫[0,1−x] (1−x−y) dy dx = 1/6.' },
      { id: 'triple-integrals-2', question: 'Silindirik koordinatlarda hacim elemanı dV aşağıdakilerden hangisidir?', options: ['dz dr dθ', 'r dz dr dθ', 'r² dz dr dθ', 'ρ² sin φ dρ dφ dθ'], correctIndex: 1, explanation: 'Silindirikte xy kutupsal elemanı r dr dθ yükseklik dz ile çarpılır: dV = r dz dr dθ.' },
      { id: 'triple-integrals-3', question: 'Thomas konvansiyonunda z = √(x²+y²) üst konisi küresel koordinatlarda hangi denkleme karşılık gelir?', options: ['φ = π/4', 'φ = π/2', 'θ = π/4', 'ρ = 1'], correctIndex: 0, explanation: 'ρ cos φ = ρ sin φ ⇒ tan φ = 1; +z ekseninden açı 0 ≤ φ < π/2 olduğu için φ = π/4 bulunur.' },
      { id: 'triple-integrals-4', question: 'Tam küre x²+y²+z² ≤ a² için küresel koordinatlarda φ ve θ aralıkları nedir?', options: ['0 ≤ φ ≤ 2π, 0 ≤ θ ≤ π', '0 ≤ φ ≤ π/2, 0 ≤ θ ≤ 2π', '0 ≤ φ ≤ π, 0 ≤ θ ≤ 2π', '0 ≤ φ ≤ π, 0 ≤ θ ≤ π'], correctIndex: 2, explanation: 'Kuzey kutbundan güney kutbuna φ ∈ [0, π], tam tur yatay dönüş için θ ∈ [0, 2π] alınır.' },
      { id: 'triple-integrals-5', question: 'x²+y²+z² ≤ 1, z ≥ 0 yarım küresi üzerinde ∭_E z dV kaçtır?', options: ['π/2', 'π/4', '2π/3', 'π/3'], correctIndex: 1, explanation: 'Küreselde z = ρ cos φ. ∫[0,2π] dθ · ∫[0,π/2] sin φ cos φ dφ · ∫[0,1] ρ³ dρ = 2π · (1/2) · (1/4) = π/4.' }
    ],
    checklist: [
      'Dik koordinatlarda z sınırlarını kurup D izdüşümünü kesim eğrisinden buluyorum.',
      'Hacim, kütle ve kütle merkezi integrallerini simetriyle sadeleştiriyorum.',
      'Silindirikte dV = r dz dr dθ ve küreselde dV = ρ² sin φ dρ dφ dθ yazıyorum.',
      'φ ∈ [0,π] (+z ekseninden) ve θ ∈ [0,2π] sınırlarını karıştırmıyorum.'
    ]
  };

  const lineIntegrals = {
    id: 'line-integrals',
    title: 'Eğrisel integraller ve Green teoremi',
    shortTitle: 'Eğrisel · Green',
    description: 'Skaler ve vektör eğrisel integralleri, konservatif alanları ve Green teoremini kur.',
    duration: '2.5 saat',
    icon: 'integral',
    learningIntro: {
      prerequisites: ['Vektör değerli fonksiyonlar r(t) ve hız vektörü r′(t)', 'Kısmi türevler, gradyan ve iki katlı integraller'],
      symbols: [
        { symbol: '∫_C f ds', meaning: 'Skaler fonksiyonun C eğrisi boyunca yay uzunluğuna göre eğrisel integrali.' },
        { symbol: '∫_C F·dr', meaning: 'Vektör alanının C eğrisi boyunca yaptığı iş (yönlü eğrisel integral).' },
        { symbol: '∮_C (P dx + Q dy)', meaning: 'Pozitif (saat yönünün tersi) yönlü kapalı eğri integrali.' }
      ],
      advice: 'İlk bakacağın soru şu olsun: “İntegral skaler mi (ds) yoksa vektörel mi (dr veya P dx + Q dy)?” Skalerde yönelim önemsizdir ve ‖r′(t)‖ gerekir; vektörelde yönelim işareti değiştirir ve dr = r′(t) dt alınır.'
    },
    sections: [
      sec(
        'Eğrilerin parametrizasyonu ve skaler eğrisel integral',
        'Bir skaler f(x,y,z) fonksiyonunu düzlem veya uzaydaki düzgün bir C eğrisi boyunca yay uzunluğuna göre entegre etmek için önce C eğrisini a ≤ t ≤ b aralığında r(t) = (x(t), y(t), z(t)) olarak parametreleriz. Yay uzunluğu diferansiyeli ds = ‖r′(t)‖ dt = √((x′)²+(y′)²+(z′)²) dt alınır ve ∫_C f ds = ∫[a,b] f(r(t)) ‖r′(t)‖ dt tek katlı integraline indirgenir. Parçalı düzgün bir eğri C = C₁ ∪ C₂ … ise integral parçalar üzerinden toplanır; her küçük Δs uzunluğu pozitif olduğu için skaler eğrisel integral eğrinin taranma yönünden tamamen bağımsızdır.',
        '∫[C] f(x,y,z) ds = ∫[a,b] f(r(t)) ‖r′(t)‖ dt  ·  ∫[−C] f ds = ∫[C] f ds',
        [
          R`\int_C f(x,y,z)\,ds=\int_a^b f\bigl(x(t),y(t),z(t)\bigr)\sqrt{\bigl(x'(t)\bigr)^2+\bigl(y'(t)\bigr)^2+\bigl(z'(t)\bigr)^2}\,dt`,
          R`\text{Doğru parçası }(A\to B):\ \mathbf r(t)=(1-t)A+tB\ (0\le t\le 1),\qquad \text{Çember}:\ \mathbf r(t)=(R\cos t,R\sin t)`,
          R`\int_{-C} f\,ds=\int_C f\,ds,\qquad \int_{C_1\cup C_2}f\,ds=\int_{C_1}f\,ds+\int_{C_2}f\,ds,\qquad L(C)=\int_C 1\,ds`
        ],
        'ds = ‖r′(t)‖ dt elemanındaki karekök sürat çarpanını asla unutma; f = 1 alınınca bu integral doğrudan C eğrisinin yay uzunluğunu verir.',
        guide(
          'Verilen eğriyi parametrele, ds = ‖r′(t)‖ dt elemanını kur ve skaler eğrisel integrali tek katlı integrale indirge.',
          [
            step('Eğri türüne göre en sade r(t) parametrizasyonunu seç', 'Doğru parçası için (1−t)A + tB (t ∈ [0,1]), grafik y = g(x) için (t, g(t)), çember/yay için (R cos t, R sin t) kullan.', R`y=g(x)\ (a\le x\le b)\ \Longrightarrow\ \mathbf r(t)=(t,g(t)),\quad ds=\sqrt{1+(g'(t))^2}\,dt`),
            step('Hız vektörü r′(t) ve skaler sürat ‖r′(t)‖’yi hesapla', 'Kök içini sadeleştir; çember ve heliste sürat sabit çıkar.', R`\mathbf r(t)=(R\cos t,R\sin t)\ \Longrightarrow\ \mathbf r'(t)=(-R\sin t,R\cos t)\ \Longrightarrow\ ds=R\,dt`),
            step('f(r(t)) ile ‖r′(t)‖ çarpımını [a,b] üzerinde entegre et', 'Eğrideki tüm x, y, z değişkenlerini r(t) bileşenleriyle değiştir ve tek değişkenli integrali çöz.', R`\int_C f\,ds=\int_a^b f(\mathbf r(t))\,\|\mathbf r'(t)\|\,dt`),
            step('Parçalı eğride her parçayı ayrı hesaplayıp topla', 'Örneğin bir doğru parçası + çember yayı birleşiminde C₁ ve C₂ için ayrı ds kur ve sonuçları topla.')
          ],
          'r(t) = (3 cos t, 3 sin t), 0 ≤ t ≤ π yarım çemberinde ∫_C (2 + y) ds değeri nedir?',
          '‖r′(t)‖ = 3 ve y = 3 sin t. ∫[0,π] (2 + 3 sin t)·3 dt = [6t − 9 cos t]₀^π = 6π + 18.',
          R`\int_0^\pi(2+3\sin t)\cdot 3\,dt=\Bigl[6t-9\cos t\Bigr]_0^\pi=(6\pi+9)-(-9)=6\pi+18`
        ),
        {
          why: [
            'Bir telin birim uzunluktaki yoğunluğu δ(x,y,z) her noktada değişiyorsa toplam kütlesi M = ∫_C δ ds ile bulunur. Aynı integral düzlemde f(x,y) ≥ 0 iken, tabanı C eğrisi ve tavanı z = f(x,y) olan eğrisel bir “perdenin” (çitin) yüzey alanını verir.',
            'Skaler eğrisel integral seçilen düzgün parametrizasyondan ve yönelimden bağımsızdır: aynı doğru parçasını t ∈ [0,1] ile de, 2t hızıyla t ∈ [0, 1/2] ile de, B’den A’ya ters yönde de tarasan Δs > 0 kaldığı için sonuç birebir aynı çıkar.',
            'Eğri x = t, y = 0, z = 0 (x ekseni) seçilirse ‖r′(t)‖ = 1 olur ve formül bildiğimiz tek değişkenli ∫[a,b] f(x) dx integraline indirgenir.'
          ],
          when: 'İntegralde “ds” bulunduğunda, ince telin kütlesi/ağırlık merkezi veya eğrisel perde alanı sorulduğunda.',
          reading: [
            'ds = ‖r′(t)‖ dt: sonsuz küçük yay uzunluğu elemanı.',
            'f(r(t)): skaler alanın eğri üzerindeki noktalar boyunca aldığı değer.',
            '∫_{−C} f ds = ∫_C f ds: yön değişimi skaler integralin işaretini DEĞİŞTİRMEZ.',
            'm = ∫_C δ ds ve x̄ = (1/m) ∫_C x δ ds: tel kütlesi ve ağırlık merkezi formülleri.'
          ],
          worked: {
            question: 'C, (0,0)’dan (1,2)’ye giden doğru parçası iken ∫_C (x² + 2y) ds integralini hesapla.',
            steps: [
              p('A = (0,0) → B = (1,2) doğru parçasını parametrele.', R`\mathbf r(t)=(1-t)(0,0)+t(1,2)=(t,2t),\qquad 0\le t\le 1`),
              p('Hız vektörünü ve yay uzunluğu elemanını bul.', R`\mathbf r'(t)=(1,2)\ \Longrightarrow\ ds=\|\mathbf r'(t)\|\,dt=\sqrt{1^2+2^2}\,dt=\sqrt5\,dt`),
              p('İntegrandda x = t ve y = 2t yerleştirip ds ile çarp.', R`\int_C(x^2+2y)\,ds=\int_0^1\bigl(t^2+4t\bigr)\sqrt5\,dt`),
              p('Tek katlı polinom integralini [0,1] üzerinde tamamla.', R`\sqrt5\left[\frac{t^3}{3}+2t^2\right]_0^1=\sqrt5\left(\frac13+2\right)=\frac{7\sqrt5}{3}`)
            ]
          },
          mistake: '∫_C f ds hesabında ‖r′(t)‖ çarpanını koymayı unutup doğrudan dt ile integre etmek veya yön ters çevrilince işareti eksi yapmak (f ≥ 0 ise skaler integral daima ≥ 0’dır!).'
        }
      ),
      sec(
        'Vektör alanları ve vektör eğrisel integrali',
        'F(x,y,z) = (P(x,y,z), Q(x,y,z), R(x,y,z)) bir vektör alanıysa, yönlendirilmiş C eğrisi boyunca F’nin teğet bileşeninin integrali vektör eğrisel integrali (fizikte yapılan iş veya dolaşım) olarak tanımlanır: W = ∫_C F · T ds = ∫_C F · dr. Diferansiyel biçimde ∫_C P dx + Q dy + R dz şeklinde yazılır ve r(t) parametrizasyonu altında dr = r′(t) dt = (x′(t), y′(t), z′(t)) dt konur. Skaler integralin aksine, eğrinin yönünü tersine çevirmek (C yerine −C) teğet vektörü −T yaptığı için integralin işaretini değiştirir.',
        '∫[C] F · dr = ∫[C] P dx + Q dy + R dz = ∫[a,b] F(r(t)) · r′(t) dt  ·  ∫[−C] F · dr = −∫[C] F · dr',
        [
          R`\int_C \mathbf F\cdot d\mathbf r=\int_C (\mathbf F\cdot\mathbf T)\,ds=\int_a^b \mathbf F\bigl(\mathbf r(t)\bigr)\cdot\mathbf r'(t)\,dt`,
          R`\int_C P\,dx+Q\,dy+R\,dz=\int_a^b\Bigl[P(\mathbf r(t))x'(t)+Q(\mathbf r(t))y'(t)+R(\mathbf r(t))z'(t)\Bigr]\,dt`,
          R`\text{Yönelim etkisi: }\int_{-C}\mathbf F\cdot d\mathbf r=-\int_C\mathbf F\cdot d\mathbf r`
        ],
        'Vektör eğrisel integralde ‖r′(t)‖ karekökü GELMEZ; çünkü T = r′/‖r′‖ ile ds = ‖r′‖ dt çarpıldığında ‖r′‖’ler tam olarak birbirini götürür ve geriye yalnız r′(t) dt kalır.',
        guide(
          'F · dr veya P dx + Q dy + R dz biçimindeki yönlü eğrisel integrali parametrizasyonla hatasız çöz.',
          [
            step('Verilen yöne tam uyan r(t) parametrizasyonunu kur', 't = a başlangıç noktasını, t = b bitiş noktasını vermelidir (örneğin saat yönünde çember için (R cos t, −R sin t) veya ters yön alıp önüne eksi koy!).', R`\text{CCW çember: }(R\cos t,R\sin t);\qquad \text{CW çember: }(R\cos t,-R\sin t)`),
            step('dx, dy, dz diferansiyellerini t cinsinden yaz', 'x′(t) dt, y′(t) dt, z′(t) dt ifadelerini tek tek çıkar.', R`x=t,\ y=t^2\ \Longrightarrow\ dx=dt,\quad dy=2t\,dt`),
            step('F(r(t)) · r′(t) iç çarpımını (veya P dx + Q dy + R dz’yi) kur', 'Tüm değişkenler t’ye döndüğünde tek katlı standart bir integral elde edilir.', R`\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt`),
            step('Parçalı eğride her yönlü kenarı ayrı hesaplayıp topla', 'Örneğin (0,0) → (1,0) → (1,1) kırık çizgisinde ilk kenarda y = 0, dy = 0; ikinci kenarda x = 1, dx = 0 olur.')
          ],
          'F(x,y) = (y, −x) alanı ve r(t) = (cos t, sin t) (0 ≤ t ≤ π/2) çeyrek çemberi boyunca ∫_C F · dr nedir?',
          'r′(t) = (−sin t, cos t) ve F(r(t)) = (sin t, −cos t). İç çarpım −sin²t − cos²t = −1 olduğundan ∫[0,π/2] (−1) dt = −π/2.',
          R`\int_0^{\pi/2}(\sin t,-\cos t)\cdot(-\sin t,\cos t)\,dt=\int_0^{\pi/2}(-1)\,dt=-\frac\pi2`
        ),
        {
          why: [
            'Bir kuvvet alanı F içinde C yolu boyunca ilerleyen bir parçacığın yaptığı iş, yalnızca kuvvetin yol boyunca olan teğetsel bileşeni (F · T) ile yay uzunluğu ds’nin çarpımından gelir. T = r′/‖r′‖ ve ds = ‖r′‖ dt yerine konduğunda ‖r′‖ sadeleşir ve ∫ F(r(t)) · r′(t) dt elde edilir.',
            'Eğriyi tersten gezdiğinde her noktadaki hareket yönü T yerine −T olur; rüzgâra karşı yürümekle rüzgârı arkana almak nasıl zıt işaretli iş üretiyorsa vektör eğrisel integral de yön ters dönünce tam olarak −1 ile çarpılır.',
            'Eğer C eğrisi iki yatay/düşey kenardan oluşuyorsa (ör. x = sabit iken dx = 0, y = sabit iken dy = 0) diferansiyel form P dx + Q dy terimlerin yarısını anında sıfırlayarak büyük hız kazandırır.'
          ],
          when: 'İntegralde F · dr veya P dx + Q dy + R dz gördüğünde ya da “kuvvet alanının C boyunca yaptığı iş” sorulduğunda.',
          reading: [
            'dr = (dx, dy, dz) = r′(t) dt: yönlü sonsuz küçük yer değiştirme vektörü.',
            'F(r(t)) · r′(t): vektör alanı ile hız vektörünün skaler iç çarpımı.',
            '∫_{−C} = −∫_C: yönelim tersine çevrilirse integralin işareti değişir.',
            'dx = 0 (x sabit dikey parça), dy = 0 (y sabit yatay parça): kırık çizgilerde en önemli sadeleştirme.'
          ],
          worked: {
            question: 'C, (0,0)’dan (1,1)’e y = x² parabolü boyunca giden eğri iken ∫_C (xy dx + (x² + y) dy) integralini hesapla.',
            steps: [
              p('Parabolü soldan sağa (0,0) → (1,1) yönünde parametrele ve diferansiyelleri yaz.', R`x=t,\quad y=t^2\quad(0\le t\le 1)\ \Longrightarrow\ dx=dt,\quad dy=2t\,dt`),
              p('P = xy ve Q = x² + y ifadelerinde x = t, y = t² yerine koy.', R`P\,dx=t\cdot t^2\,dt=t^3\,dt,\qquad Q\,dy=(t^2+t^2)(2t\,dt)=4t^3\,dt`),
              p('İki terimi toplayıp [0,1] aralığında tek katlı integral olarak kur.', R`\int_C\bigl(xy\,dx+(x^2+y)\,dy\bigr)=\int_0^1\bigl(t^3+4t^3\bigr)\,dt=\int_0^1 5t^3\,dt`),
              p('İntegrali tamamla; yön (1,1) → (0,0) olsaydı sonuç −5/4 olacaktı.', R`\left[\frac{5t^4}{4}\right]_0^1=\frac54`)
            ]
          },
          mistake: '∫_C F · dr integraline yanlışlıkla ‖r′(t)‖ çarpanı eklemek veya diferansiyelde dy yerine y′(t) dt yazmayı unutup sadece dt koymak.'
        }
      ),
      sec(
        'Eğrisel integrallerin temel teoremi ve yoldan bağımsızlık',
        'Eğer F vektör alanı bir skaler f potansiyel fonksiyonunun gradyanı ise (F = ∇f, yani F konservatif / korunumlu ise), f’nin sürekli kısmi türevli olduğu bölgedeki herhangi bir parçalı düzgün C eğrisi (başlangıç A = r(a), bitiş B = r(b)) boyunca ∫_C F · dr = f(r(b)) − f(r(a)) olur. Buna Eğrisel İntegrallerin Temel Teoremi denir. Bu teorem üç eşdeğer özelliği birbirine bağlar (açık bağlantılı bölgede): F konservatiftir ⇔ ∫_C F · dr yoldan bağımsızdır ⇔ her kapalı C eğrisi boyunca dolaşım ∮_C F · dr = 0’dır.',
        'F = ∇f ⇒ ∫[C] F · dr = f(B) − f(A)  ·  F konservatif ⇔ yoldan bağımsız ⇔ ∮[C] F · dr = 0',
        [
          R`\mathbf F=\nabla f\ \Longrightarrow\ \int_C \mathbf F\cdot d\mathbf r=\int_C \nabla f\cdot d\mathbf r=f\bigl(\mathbf r(b)\bigr)-f\bigl(\mathbf r(a)\bigr)`,
          R`\text{İspat (Zincir Kuralı): }\int_a^b \nabla f(\mathbf r(t))\cdot\mathbf r'(t)\,dt=\int_a^b\frac{d}{dt}\Bigl[f(\mathbf r(t))\Bigr]\,dt=f(\mathbf r(b))-f(\mathbf r(a))`,
          R`\mathbf F=\nabla f\ \Longleftrightarrow\ \int_C\mathbf F\cdot d\mathbf r\text{ yoldan bağımsız}\ \Longleftrightarrow\ \oint_C\mathbf F\cdot d\mathbf r=0\text{ (her kapalı }C\text{ için)}`
        ],
        'Temel Teorem YALNIZCA F = ∇f (konservatif) ise geçerlidir; önce konservatifliği test etmeden eğriyi değiştirme veya kapalı eğriye 0 yazma!',
        guide(
          'F = ∇f olduğunda karmaşık eğri parametrizasyonuna hiç girmeden Temel Teoremle sonucu iki noktadan bul.',
          [
            step('F’nin bir gradyan alanı (F = ∇f) olduğunu doğrula', 'Potansiyel f ya soruda hazırdır ya da konservatiflik testiyle (Qₓ = Pᵧ) f bulunur.', R`\mathbf F=(f_x,f_y,f_z)=\nabla f`),
            step('Sadece başlangıç A ve bitiş B noktalarını çıkar', 'Eğri r(t) (a ≤ t ≤ b) verilmişse t = a koyup A’yı, t = b koyup B’yi bul; aradaki kıvrımların önemi yoktur.', R`A=\mathbf r(a),\qquad B=\mathbf r(b)`),
            step('Kapalı eğri kontrolü yap: A = B ise cevap 0’dır', 'F bölgenin tamamında sürekli ve konservatifse herhangi bir kapalı döngüde f(A) − f(A) = 0 çıkar.'),
            step('f(B) − f(A) farkını sırayı bozmadan hesapla', 'Her zaman bitiş noktası eksi başlangıç noktası yazılır.', R`\int_C \nabla f\cdot d\mathbf r=f(B)-f(A)`)
          ],
          'f(x,y,z) = x²y + z³ potansiyeli ve A(1,2,0)’dan B(2,1,1)’e giden herhangi bir düzgün eğri boyunca ∫_C ∇f · dr kaçtır?',
          'f(B) = f(2,1,1) = 4·1 + 1 = 5 ve f(A) = f(1,2,0) = 1·2 + 0 = 2. Sonuç 5 − 2 = 3.',
          R`\int_C\nabla f\cdot d\mathbf r=f(2,1,1)-f(1,2,0)=(4+1)-(2+0)=3`
        ),
        {
          why: [
            'Tek değişkenli kalkülüsün Temel Teoremi ∫[a,b] f′(x) dx = f(b) − f(a) ifadesinin çok değişkenli genellemesidir. Zincir kuralına göre (d/dt)[f(r(t))] = ∇f(r(t)) · r′(t) olduğundan integral doğrudan uç değerlerin farkına çöker.',
            'Yoldan bağımsızlık ile kapalı eğride sıfır olma neden denktir? A’dan B’ye giden iki farklı yol C₁ ve C₂ varsa, C₁ ile gidip −C₂ ile geri dönmek kapalı bir döngü oluşturur: ∮ = ∫_{C₁} − ∫_{C₂} = 0 ⇔ ∫_{C₁} = ∫_{C₂}.',
            'Sınavlarda r(t) = (t + sin(πt²), e^(t³−t), cos(2πt)) gibi korkutucu bir eğri görürsen panikleme: bu neredeyse her zaman F’nin konservatif olduğuna ve Temel Teoremi kullanman gerektiğine işarettir!'
          ],
          when: 'Eğri parametrizasyonu aşırı karmaşıksa, soru “yoldan bağımsız olduğunu gösterip hesaplayınız” diyorsa veya F = ∇f verildiyse.',
          reading: [
            'Potansiyel fonksiyon f: ∇f = F sağlayan skaler fonksiyon (sabit +C farkıyla tektir).',
            'A = r(a), B = r(b): yönlü eğrinin başlangıç ve bitiş noktaları.',
            'Açık bağlantılı bölge: iki noktayı bölge içinde kalan bir eğriyle birleştirebilme şartı.',
            'Korunumlu (konservatif) alan: yerçekimi ve elektrostatik gibi işin yoldan bağımsız olduğu alanlar.'
          ],
          worked: {
            question: 'C, r(t) = (t + sin(πt/2), e^(t(t−1)), t²) (0 ≤ t ≤ 1) eğrisi ve f(x,y,z) = xy + z² ise ∫_C ∇f · dr değerini hesapla.',
            steps: [
              p('Eğri doğrudan parametrik integrale konursa temel ilkel çıkmaz; ancak alan F = ∇f tüm ℝ³’te konservatiftir, dolayısıyla Temel Teorem uygulanır.'),
              p('t = 0 başlangıç noktasını ve t = 1 bitiş noktasını r(t) içinden hesapla.', R`A=\mathbf r(0)=(0+0,\ e^0,\ 0)=(0,1,0),\qquad B=\mathbf r(1)=(1+1,\ e^0,\ 1)=(2,1,1)`),
              p('Potansiyel f(x,y,z) = xy + z² değerlerini iki uç noktada değerlendir.', R`f(B)=f(2,1,1)=2\cdot 1+1^2=3,\qquad f(A)=f(0,1,0)=0\cdot 1+0^2=0`),
              p('Bitiş eksi başlangıç farkını yaz.', R`\int_C\nabla f\cdot d\mathbf r=f(B)-f(A)=3-0=3`)
            ]
          },
          mistake: 'f(A) − f(B) yazarak işareti ters çıkarmak ya da F = ∇f olmayan rastgele bir alan için kapalı çemberde hemen 0 yazmak.'
        }
      ),
      sec(
        'Konservatif alan testi ve potansiyel fonksiyon bulma',
        'Basit bağlantılı (içinde delik bulunmayan) açık bir bölgede C¹ sınıflı F(x,y) = (P, Q) vektör alanının konservatif (F = ∇f) olmasının gerek ve yeter şartı ∂Q/∂x = ∂P/∂y eşitliğidir. Üç boyutta F = (P, Q, R) için üç çapraz türev eşitliği P_y = Q_x, P_z = R_x ve Q_z = R_y (yani rotasyonel ∇ × F = 0) sağlanmalıdır. Test geçtiğinde f_x = P denklemi x’e göre entegre edilir (sabit yerine y, z fonksiyonu eklenir), ardından f_y = Q ve f_z = R ile kalan fonksiyonlar belirlenerek f potansiyeli adım adım inşa edilir.',
        '2B: ∂Q/∂x = ∂P/∂y  ·  3B: P_y = Q_x, P_z = R_x, Q_z = R_y (basit bağlantılı bölgede)',
        [
          R`\text{2B Testi (basit bağlantılı): }\mathbf F=(P,Q)=\nabla f\ \Longleftrightarrow\ \frac{\partial Q}{\partial x}=\frac{\partial P}{\partial y}`,
          R`\text{3B Testi (}\nabla\times\mathbf F=\mathbf 0\text{): }\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x},\quad \frac{\partial P}{\partial z}=\frac{\partial R}{\partial x},\quad \frac{\partial Q}{\partial z}=\frac{\partial R}{\partial y}`,
          R`\text{Tekillik uyarısı: }\mathbf F=\left(\frac{-y}{x^2+y^2},\frac{x}{x^2+y^2}\right)\ \Rightarrow\ Q_x=P_y\text{ ama }\oint_{x^2+y^2=1}\mathbf F\cdot d\mathbf r=2\pi\ne 0`
        ],
        'Bölgede tekillik (delik) varsa basit bağlantılılık bozulur: F = (−y/(x²+y²), x/(x²+y²)) için (0,0) dışında her yerde Qₓ = Pᵧ tutar ama orijini saran kapalı çemberde integral 2π ≠ 0 çıkar!',
        guide(
          'Bir 2B veya 3B vektör alanının konservatifliğini test et ve uygunsa potansiyel fonksiyon f’yi sistematik kur.',
          [
            step('Tanım bölgesinin basit bağlantılılığını ve çapraz türevleri kontrol et', '2B’de Pᵧ ve Qₓ’i ayrı hesapla; eşit değillerse alan kesinlikle konservatif değildir, potansiyel arama.', R`P_y\stackrel{?}{=}Q_x\quad(\text{3B’de ayrıca }P_z=R_x,\ Q_z=R_y)`),
            step('P’yi x’e göre entegre et ve g(y) (3B’de g(y,z)) ekle', 'x’e göre kısmi türev y’ye bağlı terimleri sıfırladığı için sabit yerine +g(y) koymayı unutma.', R`f(x,y)=\int P(x,y)\,dx+g(y)`),
            step('f’yi y’ye göre türevleyip Q ile eşitle ve g′(y)’yi çöz', 'Bu adımda x içeren tüm terimler tam olarak sadeleşmelidir; sadeleşmiyorsa ya alan konservatif değildir ya da işlem hatası vardır.', R`\frac{\partial f}{\partial y}=Q(x,y)\ \Longrightarrow\ g'(y)=\text{yalnız }y\text{’ye bağlı ifade}`),
            step('g(y)’yi entegre et (3B’de z adımını da yap) ve ∇f = F sağlamasını kontrol et', 'Sonucun kısmi türevlerini kafandan hızlıca alarak P, Q (ve R)’yi geri verdiğini doğrula.')
          ],
          'F(x,y) = (2xy + 3, x² − 4y) alanı konservatif midir? Potansiyel fonksiyonu nedir?',
          'Pᵧ = 2x = Qₓ tüm ℝ²’de sağlanır (konservatif). f = x²y + 3x + g(y) ⇒ fᵧ = x² + g′(y) = x² − 4y ⇒ g(y) = −2y². Potansiyel f(x,y) = x²y + 3x − 2y² + C.',
          R`P_y=2x=Q_x\ \Longrightarrow\ f(x,y)=x^2y+3x-2y^2+C`
        ),
        {
          why: [
            'Bir f potansiyeli varsa P = fₓ ve Q = fᵧ olur. Clairaut Teoremi gereği fₓᵧ = fᵧₓ olduğundan Pᵧ = Qₓ zorunlu bir şarttır. Bölgede delik yoksa (basit bağlantılıysa) bu şart aynı zamanda yeterlidir.',
            'Üç boyutta ∇ × F = (Rᵧ − Q_z, P_z − Rₓ, Qₓ − Pᵧ) = (0,0,0) rotasyonelinin sıfır olması aynı Clairaut eşitliklerinin üç çift hâlidir.',
            'Bölgenin deliksiz olma şartı boş bir teknik ayrıntı değildir: vorteks alanı (−y/(x²+y²), x/(x²+y²)) orijinde tanımsızdır ve ℝ²∖{(0,0)} basit bağlantılı değildir; orijin etrafında dönen bir yolda integral 2π verirken orijini dışarıda bırakan herhangi bir basit bağlantılı bölgede yerel olarak θ = arctan(y/x) potansiyeli vardır.'
          ],
          when: '“F konservatif midir?”, “potansiyel fonksiyonunu bulunuz” veya “∫_C P dx + Q dy integralinin yoldan bağımsızlığını inceleyip hesaplayınız” sorularında.',
          reading: [
            'Basit bağlantılı bölge: içindeki her basit kapalı eğrinin içerisi de tamamen bölgeye ait olan (deliksiz) bölge.',
            'g(y) / g(y,z): x’e göre kısmi integral alındığında x’e bağlı olmayan “kısmi sabit” fonksiyon.',
            '∇ × F = 0: 3B vektör alanının dönmesiz (irrotasyonel) olması.',
            'Sağlama testi: bulunan f’nin (fₓ, fᵧ, f_z) gradyanı birebir verilen (P, Q, R)’yi üretmelidir.'
          ],
          worked: {
            question: 'F(x,y,z) = (yz + 2x, xz + cos y, xy + 3z²) alanının konservatif olduğunu göster, potansiyelini bul ve (0,0,0) → (1,π/2,2) işini hesapla.',
            steps: [
              p('Alan tüm ℝ³’te (basit bağlantılı) tanımlı ve C¹’dir. Üç çapraz türevi kontrol et.', R`P_y=z=Q_x,\qquad P_z=y=R_x,\qquad Q_z=x=R_y\ \Longrightarrow\ \text{konservatif}`),
              p('P = yz + 2x ifadesini x’e göre entegre et ve g(y,z) ekle.', R`f(x,y,z)=\int(yz+2x)\,dx=xyz+x^2+g(y,z)`),
              p('y’ye göre türevleyip Q = xz + cos y ile eşitle: xz + gᵧ = xz + cos y ⇒ gᵧ = cos y ⇒ g(y,z) = sin y + h(z).', R`f(x,y,z)=xyz+x^2+\sin y+h(z)`),
              p('z’ye göre türevleyip R = xy + 3z² ile eşitle: xy + h′(z) = xy + 3z² ⇒ h(z) = z³ + C. Son olarak f(1,π/2,2) − f(0,0,0) hesapla.', R`f(x,y,z)=xyz+x^2+\sin y+z^3\ \Longrightarrow\ W=(1\cdot\frac\pi2\cdot 2+1+1+8)-0=\pi+10`)
            ]
          },
          mistake: 'f(x,y) = ∫ P dx + ∫ Q dy yapıp ortak xyz veya x²y terimini iki kez toplamak! Ortak terim yalnız bir kez yazılır; her yeni integralde sadece önceki aşamada bulunmayan fark eklenir.'
        }
      ),
      sec(
        'Green teoremi ve kapalı eğriyle alan hesabı',
        'Green Teoremi, düzlemde pozitif yönlü (saat yönünün tersi — eğri boyunca yürürken R bölgesi daima solda kalacak biçimde) parçalı düzgün basit kapalı bir C eğrisi üzerindeki vektör eğrisel integralini, C’nin sınırladığı R bölgesi üzerindeki iki katlı integrale bağlar: ∮_C (P dx + Q dy) = ∬_R (∂Q/∂x − ∂P/∂y) dA. Bu eşitlikte Qₓ − Pᵧ = 1 verecek seçimler yapıldığında kapalı eğri üzerinden düzlemsel alan formülleri A(R) = ½ ∮_C (x dy − y dx) = ∮_C x dy = −∮_C y dx elde edilir. (Bologna kapsam notu: Yüzey integralleri, Stokes ve Diverjans teoremleri YTÜ MAT2001 ders planında yer almaz; yalnızca hoca ayrıca duyurursa çalışılır.)',
        '∮[C] (P dx + Q dy) = ∬[R] (∂Q/∂x − ∂P/∂y) dA  ·  A(R) = ½ ∮[C] (x dy − y dx)',
        [
          R`\oint_C (P\,dx+Q\,dy)=\iint_R\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA\qquad(C:\ \text{pozitif / saat yönü tersi})`,
          R`\text{Saat yönü (negatif yönelim): }\oint_{C_{\text{CW}}}(P\,dx+Q\,dy)=-\iint_R\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA`,
          R`\text{Green Alan Formülleri: }\mathrm{Alan}(R)=\oint_C x\,dy=-\oint_C y\,dx=\frac12\oint_C(x\,dy-y\,dx)`
        ],
        'Green teoremini uygulamadan önce üç koşulu kontrol et: (1) C kapalı mı? (2) P ve Q, R’nin içinde her yerde C¹ (tekilliksiz) mi? (3) Yön saat yönünün tersi (CCW) mi, yoksa saat yönünde (başına eksi koy!) mı?',
        guide(
          'Kapalı düzlemsel eğri integralini Green teoremiyle iki katlı integrale çevirip en kısa yoldan hesapla.',
          [
            step('Üç ön koşulu (kapalılık, süreklilik, yönelim) kontrol et', 'C açık bir eğriyse Green doğrudan uygulanmaz (bazen bir doğru parçası ekleyip kapatıp o doğru parçasını çıkararak uygulanabilir). Saat yönündeyse başa eksi koy.', R`\text{CCW}\Rightarrow +,\qquad \text{CW}\Rightarrow -`),
            step('∂Q/∂x − ∂P/∂y farkını sırayı karıştırmadan hesapla', 'dx yanındaki P’nin y türevini, dy yanındaki Q’nun x türevinden çıkar.', R`\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}`),
            step('Fark sabit çıkarsa ∬ kurmadan doğrudan Alan(R) ile çarp', 'Örneğin Qₓ − Pᵧ = 4 çıkarsa sonuç 4 · Alan(R) olarak birkaç saniyede biter.', R`Q_x-P_y=k\text{ (sabit)}\ \Longrightarrow\ \oint_C(P\,dx+Q\,dy)=k\cdot\mathrm{Alan}(R)`),
            step('Fark değişkenliyse R için uygun 2B koordinatı (Kartezyen veya Kutupsal) seç', 'Çember/halka sınırında Qₓ − Pᵧ ifadesini kutupsal dA = r dr dθ ile çöz; elips/parametrik eğri alanında ½∮(x dy − y dx) kullan.')
          ],
          'Pozitif yönlü (CCW) x² + y² = 4 çemberi üzerinde ∮_C [(sin(eˣ) − 2y) dx + (5x + √(1+y⁴)) dy] integralinin değeri nedir?',
          'P = sin(eˣ) − 2y ⇒ Pᵧ = −2; Q = 5x + √(1+y⁴) ⇒ Qₓ = 5. Korkutucu terimler yok olur! Qₓ − Pᵧ = 5 − (−2) = 7. Sonuç 7 · Alan(r=2 disk) = 7 · 4π = 28π.',
          R`\oint_C(P\,dx+Q\,dy)=\iint_{x^2+y^2\le 4}\bigl(5-(-2)\bigr)\,dA=7\cdot(\pi\cdot 2^2)=28\pi`
        ),
        {
          why: [
            'Çok parçalı kapalı bir eğride (örneğin bir dikdörtgenin 4 kenarı veya bir üçgenin 3 kenarı) doğrudan eğrisel integral almak 3–4 ayrı parametrizasyon gerektirir. Green Teoremi tüm sınır boyunca dolaşımı bölgenin içindeki yerel dönme yoğunluğu (Qₓ − Pᵧ)’nin iki katlı integraline eşitleyerek tek bir hesapta birleştirir.',
            'Üstelik P içindeki yalnız x’e bağlı karmaşık terimler (e^(x²), sin(x³)) y türevinde 0’a, Q içindeki yalnız y’ye bağlı terimler x türevinde 0’a düşerek tamamen silinir!',
            'Green Teoremi ayrıca 1. haftadaki kutupsal alanın ve elips alanının çok zarif bir ispatını verir: x = a cos t, y = b sin t elipsi için ½∫[0,2π] (ab cos²t + ab sin²t) dt = πab hemen çıkar.'
          ],
          when: 'Kapalı bir 2B eğri (üçgen, kare, çember, elips, iki eğri arası kapalı sınır) üzerinde ∮_C P dx + Q dy istendiğinde.',
          reading: [
            '∂Q/∂x − ∂P/∂y: 2B skaler rotasyonel (dolaşım yoğunluğu); Qₓ = Pᵧ ise 0 olur (konservatif!).',
            'Pozitif yön (CCW): sınırda yürürken R bölgesi daima sol kolunun tarafında kalır.',
            'Delikli (çok bağlantılı) bölge: dış sınır CCW, iç delik sınırı CW yönlendirilirse Green teoremi halka bölgelerinde de geçerlidir.',
            'Alan formülü A = ½∮(x dy − y dx): P = −y/2, Q = x/2 seçildiğinde Qₓ − Pᵧ = 1/2 − (−1/2) = 1 verir.'
          ],
          worked: {
            question: 'C, köşeleri (0,0), (2,0) ve (0,3) olan üçgenin saat yönünün tersi sınırı iken ∮_C [(e^(x²) − y²) dx + (x² + 2xy + cos y) dy] integralini hesapla.',
            steps: [
              p('P = e^(x²) − y² ve Q = x² + 2xy + cos y tüm ℝ²’de C¹ sınıflıdır; C pozitif yönlü kapalı üçgendir, Green Teoremi uygulanır.'),
              p('Kısmi türevleri al ve farkı sadeleştir (e^(x²) ve cos y terimleri sıfırlanır!).', R`\frac{\partial Q}{\partial x}=2x+2y,\qquad \frac{\partial P}{\partial y}=-2y\ \Longrightarrow\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=2x+4y`),
              p('Üçgenin hipotenüsü (2,0) ile (0,3) arasındadır: x/2 + y/3 = 1 ⇒ y = 3 − (3/2)x (0 ≤ x ≤ 2). Tip I integralini kur.', R`\oint_C(P\,dx+Q\,dy)=\int_0^2\int_0^{3-\frac32 x}(2x+4y)\,dy\,dx`),
              p('İç y integralini al: [2xy + 2y²]₀^(3−3x/2) = 2x(3−3x/2) + 2(9 − 9x + 9x²/4) = 18 − 12x + (3/2)x². Dış x integralini bitir.', R`\int_0^2\left(18-12x+\frac32 x^2\right)dx=\left[18x-6x^2+\frac{x^3}{2}\right]_0^2=36-24+4=16`)
            ]
          },
          mistake: 'Green farkını Pᵧ − Qₓ diye ters yazmak, eğrinin saat yönünde olduğunu görmezden gelmek veya R’nin içinde (0,0) gibi payda sıfırı varken Green teoremini doğrudan uygulamak.'
        }
      )
    ],
    examples: [
      {
        title: 'Skaler eğrisel integral (tel kütlesi)',
        question: 'r(t) = (cos t, sin t, t), 0 ≤ t ≤ π helis teli boyunca ∫_C (x² + y² + z) ds değerini hesapla.',
        steps: [
          'Hız vektörü r′(t) = (−sin t, cos t, 1) olduğundan sürat ‖r′(t)‖ = √(sin²t + cos²t + 1) = √2 sabittir.',
          'Eğri üzerinde x² + y² = cos²t + sin²t = 1 ve z = t olduğundan f(r(t)) = 1 + t bulunur.',
          'ds = √2 dt ile tek katlı integral kurulur: ∫[0,π] (1 + t)√2 dt.',
          'İntegral hesaplanır: √2 [t + t²/2]₀^π = √2 (π + π²/2).'
        ],
        formulaLatex: R`\int_C(x^2+y^2+z)\,ds=\int_0^\pi(1+t)\sqrt2\,dt=\sqrt2\left(\pi+\frac{\pi^2}{2}\right)`,
        answer: '√2 (π + π²/2)'
      },
      {
        title: 'Konservatiflik testi ve potansiyel ile iş',
        question: 'F(x,y) = (2x cos y, −x² sin y + 3) alanı altında (1,0)’dan (2,π/2)’ye giden herhangi bir eğri boyunca ∫_C F · dr değerini bul.',
        steps: [
          'Konservatiflik testi: Pᵧ = −2x sin y ve Qₓ = −2x sin y. Tüm ℝ² (basit bağlantılı) üzerinde eşit olduğundan F konservatiftir.',
          'P’yi x’e göre entegre et: f(x,y) = ∫ 2x cos y dx = x² cos y + g(y).',
          'y’ye göre türevle ve Q ile eşitle: −x² sin y + g′(y) = −x² sin y + 3 ⇒ g′(y) = 3 ⇒ g(y) = 3y.',
          'Potansiyel f(x,y) = x² cos y + 3y ile Temel Teorem: f(2,π/2) − f(1,0) = (4·0 + 3π/2) − (1·1 + 0) = 3π/2 − 1.'
        ],
        formulaLatex: R`f(x,y)=x^2\cos y+3y\ \Longrightarrow\ \int_{(1,0)}^{(2,\pi/2)}\mathbf F\cdot d\mathbf r=f\left(2,\frac\pi2\right)-f(1,0)=\frac{3\pi}{2}-1`,
        answer: '3π/2 − 1'
      },
      {
        title: 'Green teoremi ve saat yönü işareti',
        question: 'C, x² + y² = 9 çemberi saat yönünde (CW) dönülerek alındığında ∮_C (2y dx + 5x dy) değerini bul.',
        steps: [
          'C eğrisi saat yönünde (negatif yönlü) tanımlandığından Green Teoreminin önüne eksi (−) işareti konur.',
          'P = 2y ⇒ Pᵧ = 2 ve Q = 5x ⇒ Qₓ = 5; dolayısıyla Qₓ − Pᵧ = 5 − 2 = 3.',
          'Green Teoremi: ∮_C (2y dx + 5x dy) = −∬_R 3 dA = −3 · Alan(R).',
          'Yarıçapı 3 olan diskin alanı π·3² = 9π olduğundan sonuç −3 · 9π = −27π bulunur.'
        ],
        formulaLatex: R`\oint_{C_{\text{CW}}}(2y\,dx+5x\,dy)=-\iint_{x^2+y^2\le 9}(5-2)\,dA=-3\cdot(9\pi)=-27\pi`,
        answer: '−27π'
      }
    ],
    questions: [
      { id: 'line-integrals-1', question: 'r(t) = (2t, 1, 0), 0 ≤ t ≤ 3 doğru parçası boyunca ∫_C x ds kaçtır?', options: ['9', '18', '6', '12'], correctIndex: 1, explanation: 'r′(t) = (2,0,0) ⇒ ds = 2 dt. İntegral ∫[0,3] (2t)·2 dt = [2t²]₀³ = 18.' },
      { id: 'line-integrals-2', question: 'F(x,y) = (3x² + y, x + 2y) için hangi ifade doğrudur?', options: ['Konservatif değildir', 'Konservatiftir, potansiyeli x³ + xy + y² + C', 'Konservatiftir, potansiyeli x³ + 2xy + y²', 'Sadece orijin dışında tanımlıdır'], correctIndex: 1, explanation: 'Pᵧ = 1 = Qₓ tüm ℝ²’de sağlanır. x³ + xy + y² gradyanı (3x²+y, x+2y) verir.' },
      { id: 'line-integrals-3', question: '∫_C F · dr değerinin yoldan bağımsız olması ne anlama gelir?', options: ['F alanı her zaman sıfırdır', 'Her kapalı eğride integral 0’dır (F konservatiftir)', 'Skaler ds ile vektör dr eşittir', 'Eğri mutlaka doğru olmalıdır'], correctIndex: 1, explanation: 'Açık bağlantılı bölgede yoldan bağımsızlık, her kapalı eğride integralin 0 olması ve alanın konservatif olmasıyla denktir.' },
      { id: 'line-integrals-4', question: 'Pozitif yönlü (CCW) x² + y² = 4 çemberi üzerinde ∮_C (−y dx + 4x dy) kaçtır?', options: ['5π', '10π', '20π', '−20π'], correctIndex: 2, explanation: 'Qₓ − Pᵧ = 4 − (−1) = 5. Alan = 4π olduğundan Green teoremi 5 · 4π = 20π verir.' },
      { id: 'line-integrals-5', question: 'Kapalı C eğrisi saat yönünde (negatif yönlü) tanımlanmışsa Green teoremi nasıl uygulanır?', options: ['∬_R (Qₓ − Pᵧ) dA aynı kalır', 'İki katlı integralin önüne eksi (−) konur', 'Teorem uygulanamaz', 'P ve Q yer değiştirilir'], correctIndex: 1, explanation: '∮_{−C} = −∮_C olduğundan yön saat yönündeyse ∮_C = −∬_R (Qₓ − Pᵧ) dA yazılır.' }
    ],
    checklist: [
      'Skaler eğrisel integralde ds = ‖r′(t)‖ dt ile vektörel integralde dr = r′(t) dt farkını ayırıyorum.',
      'Konservatiflik testini (2B’de Qₓ = Pᵧ) ve basit bağlantılılık şartını kontrol ediyorum.',
      'Potansiyel fonksiyon f bulununca Temel Teoremi f(B) − f(A) ile uyguluyorum.',
      'Green teoreminde eğrinin yönünü (CCW vs CW) ve Qₓ − Pᵧ sırasını kontrol ediyorum.'
    ]
  };

  for (const modObj of [doubleIntegrals, polarJacobian, tripleIntegrals, lineIntegrals]) {
    if (!content.modules.some(m => m.id === modObj.id)) content.modules.push(modObj);
  }

  // Zihin haritası dallarını ekle
  if (mindMap) {
    mindMap['double-integrals'] = {
      label: 'İki katlı integraller',
      question: 'Düzlemsel bir bölge üzerinde toplam hacmi ve Jakobiyeni nasıl kurarım?',
      summary: 'Bölgeyi çiz → Tip I/II veya sıra değiştir → Jakobiyeni tanı.',
      needs: 'Tek değişkenli belirli integral, düzlemde eğri kesişimleri ve kısmi türev.',
      prerequisites: ['partials'],
      notes: true,
      connection: 'Kısmi türevlerden kurulan Jakobiyen determinantı, bir sonraki dalda kutupsal ve genel değişken dönüşümlerinin alan çarpanı olur.',
      groups: [
        { title: 'Dikdörtgen ve genel bölgeler', sections: [0, 1] },
        { title: 'Sıra değiştirme ve uygulama', sections: [2, 3] },
        { title: 'Fonksiyonel determinant', sections: [4] }
      ]
    };
    mindMap['polar-jacobian'] = {
      label: 'Kutupsal ve değişken dönüşümü',
      question: 'Çember, elips veya eğik bölgelerde iki katlı integrali nasıl sadeleştiririm?',
      summary: 'Kutupsala geç → r dr dθ ekle → genel |J| dönüşümü kur.',
      needs: 'Kutupsal koordinatlar (Hafta 1) ve Jakobiyen determinantı.',
      prerequisites: ['polar', 'double-integrals'],
      notes: true,
      connection: 'Silindirik koordinatlar bu daldaki kutupsal dA = r dr dθ yapısının üç boyuta doğrudan taşınmasıdır.',
      groups: [
        { title: 'Kutupsal iki katlı integral', sections: [0, 1] },
        { title: 'Hacim ve Gauss integrali', sections: [2] },
        { title: 'Genel değişken dönüşümü', sections: [3, 4] }
      ]
    };
    mindMap['triple-integrals'] = {
      label: 'Üç katlı ve uzay koordinatları',
      question: 'Üç boyutlu cisimde hacim, kütle ve koordinat dönüşümünü nasıl kurarım?',
      summary: 'İç z sınırını kes → 2B gölgeyi oku → silindirik/küresel seç.',
      needs: 'İki katlı integral, uzay geometrisi ve temel yüzeyler (paraboloid, koni, küre).',
      prerequisites: ['vectors', 'polar-jacobian'],
      notes: true,
      connection: 'Üç katlı koordinatlar, 3B uzaydaki hacim ve kütle problemlerini kutupsal düşünceyle birleştirir.',
      groups: [
        { title: 'Dik koordinatlar ve uygulamalar', sections: [0, 1] },
        { title: 'Silindirik koordinatlar', sections: [2] },
        { title: 'Küresel ve koordinat seçimi', sections: [3, 4] }
      ]
    };
    mindMap['line-integrals'] = {
      label: 'Eğrisel integraller ve Green',
      question: 'Bir eğri boyunca skaler toplamı veya vektör alanının işini nasıl hesaplarım?',
      summary: 'ds ile dr’yi ayır → konservatiflik test et → kapalı eğride Green kullan.',
      needs: 'Vektör değerli fonksiyonlar r(t), gradyan ve iki katlı integraller.',
      prerequisites: ['vectors', 'gradient', 'double-integrals'],
      notes: true,
      connection: 'Green teoremi, 1. dönemden kalan türev–vektör fikrini iki katlı integral ile birleştirerek dönemin kapanış köprüsünü kurar.',
      groups: [
        { title: 'Skaler ve vektörel eğrisel', sections: [0, 1] },
        { title: 'Konservatiflik ve potansiyel', sections: [2, 3] },
        { title: 'Green teoremi', sections: [4] }
      ]
    };
  }

  // Bologna kapsamını tam 16 hafta / 14 ders haftası ile güncelle
  content.bolognaScope = {
    verified: true,
    courseCode: 'MAT2001',
    courseName: 'Matematik Analiz 3',
    program: 'İstatistik Lisans Programı (%30 İngilizce)',
    sourceUrl: 'https://bologna.yildiz.edu.tr/index.php?aid=11&id=9049&pid=9&r=course%2Fview',
    checkedAt: '28 Ekim 2026',
    midtermWeek: 8,
    topics: [
      { week: 1, topic: 'Kutupsal koordinatlar; kutupsal grafik çizimi; kutupsal alan ve eğri uzunluğu', moduleId: 'polar', note: 'Bologna ön hazırlığı: ders kitabı 1, bölüm 11.' },
      { week: 2, topic: 'Vektör değerli fonksiyonlar; doğru ve düzlem denklemleri', moduleId: 'vectors', note: 'Thomas 12e karşılığı Bölüm 12–13; vektör işlemleri ve uzaklık tekrar edilir.' },
      { week: 3, topic: 'Çok değişkenli fonksiyonlar; tanım ve değer kümeleri; limit ve süreklilik', moduleId: 'limits' },
      { week: 4, topic: 'Kısmi türevler; yüksek mertebeden kısmi türevler; zincir kuralı; kapalı fonksiyonlar', moduleId: 'partials' },
      { week: 5, topic: 'Yönlü türev ve gradyan vektörü', moduleId: 'gradient' },
      { week: 6, topic: 'Teğet düzlem ve normal doğru; lineerleştirme; diferansiyeller ve toplam diferansiyel', moduleId: 'gradient' },
      { week: 7, topic: 'Çok değişkenli fonksiyonlarda maksimum ve minimum; Lagrange çarpanları', moduleId: 'extrema' }
    ],
    afterMidterm: [
      { week: 8, topic: 'Ara Sınav 1 (1. Vize · Hafta 1–7 konularına karşılık gelir)', note: 'Kesin sınav kapsamı güncel şube duyurusuna tabidir.' },
      { week: 9, topic: 'Fonksiyonel determinant (Jakobiyen); iki katlı integraller ve sıra değiştirme', moduleId: 'double-integrals' },
      { week: 10, topic: 'Kutupsal koordinatlarda iki katlı integraller', moduleId: 'polar-jacobian' },
      { week: 11, topic: 'İki katlı integralde genel değişken dönüşümü', moduleId: 'polar-jacobian' },
      { week: 12, topic: 'Ara Sınav 2; üç katlı integraller ve uygulamaları (hacim, kütle, ağırlık merkezi)', moduleId: 'triple-integrals', note: '12. hafta satırında 2. Ara Sınav ile birlikte yer alır; şube duyurusu esastır.' },
      { week: 13, topic: 'Silindirik ve küresel koordinatlarda üç katlı integraller', moduleId: 'triple-integrals' },
      { week: 14, topic: 'Eğrisel integraller I: parametrizasyon, skaler eğrisel integral ve vektör alanı işi', moduleId: 'line-integrals' },
      { week: 15, topic: 'Eğrisel integraller II: yoldan bağımsızlık, konservatif alanlar ve Green teoremi', moduleId: 'line-integrals', note: 'Yüzey integrali, Stokes ve Diverjans teoremleri Bologna tablosunda yer almaz.' },
      { week: 16, topic: 'Final Sınavı (Tüm dönem: 1–15. öğretim haftaları)', note: 'Çok katlı integraller ve eğrisel integraller ağırlıklı, tüm dönem bütünü.' }
    ],
    summary: 'Resmî MAT2001 Bologna planı 14 öğretim haftası ile 8. hafta (1. Ara Sınav), 12. hafta (2. Ara Sınav) ve 16. hafta (Final) değerlendirmelerini içerir. Bu çalışma alanı artık 1–7. hafta türev konularının yanında 9–15. hafta çok katlı ve eğrisel integral modüllerini de kapsar.',
    limitation: 'Bu sıralama resmî Bologna ders planını temel alır; güncel şubenin sınav tarihini veya ara sınavlara dahil konularını tek başına kesinleştirmez. Hocanın dönem içi duyurusu her zaman önceliklidir.'
  };

  content.scopeNote = 'MAT2001 çalışma alanı resmî Bologna planındaki tüm dönemi (1–7. hafta 1. Vize + 9–15. hafta 2. Vize & Final) kapsayacak biçimde genişletildi. Güncel şubede hocanın duyurduğu sınav sınırını esas al.';

  // 2. Vize & Final için ikinci faz çalışma rotası (1. vize 5 günlük planını koruyarak eklenir)
  content.secondPhasePlan = [
    { day: 1, title: 'Hafta 9 · İki katlı integraller ve Jakobiyen', moduleIds: ['double-integrals'], tasks: ['35 dk: Tip I/Tip II sınırlarını çizimden okumayı ve integrasyon sırası değiştirmeyi çalış.', '30 dk: Fonksiyonel determinant (Jakobiyen) ve ters Jakobiyen kuralını incele.', '35 dk: Sıra değiştirme örneklerini ve test sorularını bağımsız çöz.'] },
    { day: 2, title: 'Hafta 10 · Kutupsal iki katlı integraller', moduleIds: ['polar-jacobian'], tasks: ['30 dk: dA = r dr dθ dönüşümünü ve eksen dışı çemberlerde θ aralığını çalış.', '35 dk: Paraboloid–düzlem hacmi ve Gauss olasılık integralini adım adım türet.', '30 dk: Kutupsal iki katlı örnekleri kapatıp yeniden çöz.'] },
    { day: 3, title: 'Hafta 11 · İki katlı integralde değişken dönüşümü', moduleIds: ['polar-jacobian'], tasks: ['40 dk: Doğrusal paralelkenar, elips ve u = xy, v = y/x hiperbol dönüşümlerini incele.', '35 dk: Mutlak Jakobiyen |∂(x,y)/∂(u,v)| hesaplarını pekiştir.', '25 dk: 9–11. hafta sorularını karma çöz (2. vize hazırlık kontrolü).'] },
    { day: 4, title: 'Hafta 12–13 · Üç katlı, silindirik ve küresel', moduleIds: ['triple-integrals'], tasks: ['35 dk: Dik koordinatta z sınırları ve D izdüşüm bölgesini kur.', '40 dk: Silindirik (r dz dr dθ) ve küresel (ρ² sin φ dρ dφ dθ) koordinatları çalış.', '30 dk: Konili küre kesimi ve ağırlık merkezi örneklerini çöz.'] },
    { day: 5, title: 'Hafta 14–15 · Eğrisel integraller ve Green', moduleIds: ['line-integrals'], tasks: ['30 dk: Skaler (ds) ve vektörel (dr) eğrisel integraller arasındaki farkı netleştir.', '35 dk: Konservatiflik testi (Qₓ = Pᵧ), potansiyel bulma ve Temel Teoremi çalış.', '35 dk: Green teoremini (CCW vs CW yön kontrolüyle) ve alan formülünü çöz.'] },
    { day: 6, title: 'Final · Tüm dönem genel tekrar', moduleIds: ['extrema', 'double-integrals', 'polar-jacobian', 'triple-integrals', 'line-integrals'], tasks: ['40 dk: Hangi integral sorusunda hangi koordinat/yöntemin seçileceğini özetle.', '50 dk: Ekstremum/Lagrange, sıra değiştirme, küresel hacim ve Green’den birer soru çöz.', '20 dk: Bilmen gerekenler sayfasındaki çok değişkenli formül kartlarını gözden geçir.'] }
  ];
})();
