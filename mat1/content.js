/* Özgün MAT1001 çalışma içeriği. Süreler kişisel çalışma önerisidir. */
(function () {
  'use strict';
  const R = String.raw;
  function section(title, body, formulaLatex, goal, first, second, question, answer, tip) {
    return {title, body, formulaLatex, tip,
      guide: {goal, steps: [{title: 'Koşulları ve yapıyı belirle', body: first}, {title: 'İşlemi gerekçelendir', body: second}], check: {question, answer}}};
  }
  function example(title, question, steps, answer, formulaLatex) { return {title, question, steps, answer, ...(formulaLatex ? {formulaLatex} : {})}; }
  function quiz(id, question, options, correctIndex, explanation) { return {id, question, options, correctIndex, explanation}; }
  const modules = [
    {
      id: 'numbers', title: 'Reel ve kompleks sayılar', shortTitle: 'Sayılar',
      description: 'Eşitsizliğin dilini, mutlak değeri ve kompleks sayı işlemlerini sağlamlaştır.', duration: 'Öneri: 90–120 dk',
      sections: [
        section(
          'Sayı kümeleri ve aralık okuma',
          'Sayı kümeleri iç içe genişler: doğal sayılar ℕ tam sayıların ℤ, tam sayılar rasyonel sayıların ℚ, rasyonel sayılar da reel sayıların ℝ içindedir. Rasyonel sayı, p ve q tam sayı ve q ≠ 0 olmak üzere p/q biçiminde yazılabilen sayıdır; ondalık açılımı ya biter ya da devirlidir (0,333… = 1/3). √2, π, e gibi irrasyonel sayıların açılımı hiç bitmez ve devretmez. Reel sayılar sayı doğrusunu boşluksuz doldurur. Aralık gösterimi bir eşitsizliği bu doğru üzerinde paketler: köşeli ayraç uç noktanın dâhil olduğunu, normal parantez dışlandığını söyler. “Ve” ile bağlanan koşullar kesişim (∩), “veya” ile bağlananlar birleşim (∪) verir; tek bir noktayı çıkarmak için A∖{c} yazılır. ∞ bir reel sayı olmadığından yanında daima parantez kullanılır.',
          [
            R`\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R},\qquad \mathbb{Q}=\left\{\tfrac{p}{q}:\ p,q\in\mathbb{Z},\ q\ne 0\right\}`,
            R`[a,b]=\{x:a\le x\le b\},\quad (a,b)=\{x:a<x<b\},\quad [a,\infty)=\{x:x\ge a\}`
          ],
          'Kümeleri ve uç noktaları birbirinden ayır.',
          '−2 ≤ x < 3 ifadesinde −2 izinlidir, 3 değildir.',
          'Aynı anda sağlanacak koşullar için kesişim, alternatif koşullar için birleşim kullan.',
          'x ≤ −1 veya x > 2 hangi aralıktır?',
          '(−∞,−1] ∪ (2,∞).',
          '∞ ve −∞ yanında daima parantez kullan; sonsuzluk kümeye eklenen bir sayı değildir.'
        ),
        section(
          'Mutlak değer bir uzaklıktır',
          'Mutlak değer parçalı tanımlıdır: x ≥ 0 ise |x| = x, x < 0 ise |x| = −x. Bu yüzden |x| hiçbir zaman negatif olmaz. Geometrik anlamı uzaklıktır: |x| sayının sıfıra, |x − a| ise x ile a arasındaki uzaklığa eşittir. Bu bakış eşitsizlikleri ezberden kurtarır: |x − a| < r, a merkezli r yarıçaplı açık aralığı; |x − a| > r ise bu aralığın dışını anlatır. Temel özellikler |ab| = |a||b|, √(x²) = |x| ve üçgen eşitsizliği |a + b| ≤ |a| + |b| bağıntılarıdır. Birden fazla mutlak değer içeren ifadelerde her mutlak değerin içini sıfır yapan kritik noktalarla sayı doğrusu bölgelere ayrılır ve her bölgede işaretler bilindiği için mutlak değerler açılır.',
          [
            R`|x|=\begin{cases}x,& x\ge 0\\ -x,& x<0\end{cases},\qquad |x-a|<r\iff a-r<x<a+r\quad(r>0)`,
            R`|x-a|>r\iff x<a-r\ \text{veya}\ x>a+r,\qquad |a+b|\le|a|+|b|`
          ],
          'Mutlak değerli koşulu iki uçlu eşitsizliğe dönüştür.',
          '|2x−4| ≤ 6 için önce 2|x−2| ≤ 6 yaz.',
          '|x−2| ≤ 3 demek −3 ≤ x−2 ≤ 3 demektir.',
          '|x+1| > 2 için çözüm nedir?',
          '(−∞,−3) ∪ (1,∞).',
          '|u| > r koşulunu −r < u < r biçiminde yazma; bu küçük uzaklığın koşuludur.'
        ),
        section(
          'Kompleks sayılarda işlem ve eşlenik',
          'Reel sayılarda çözümü olmayan x² = −1 denklemi için i² = −1 olan sanal birim tanımlanır. Her kompleks sayı z = a + bi biçimindedir; a = Re z reel kısım, b = Im z sanal kısımdır (b’nin kendisi reeldir, bi değil). İki kompleks sayı ancak reel ve sanal kısımları ayrı ayrı eşitse eşittir; bu kural kompleks denklemleri iki reel denkleme böler. Toplama bileşen bileşen, çarpma dağılma özelliği ve i² = −1 ile yapılır. i’nin kuvvetleri 4’lük döngüdedir: i, −1, −i, 1. Eşlenik z̄ = a − bi’dir ve z·z̄ = a² + b² daima negatif olmayan bir reel sayıdır. Bu yüzden bölmede pay ve payda, paydanın eşleniğiyle çarpılır ve sonuç yeniden a + bi biçimine döner.',
          [
            R`i^2=-1,\quad i^{4k}=1,\ i^{4k+1}=i,\ i^{4k+2}=-1,\ i^{4k+3}=-i`,
            R`\overline{a+bi}=a-bi,\quad z\bar z=a^2+b^2,\quad \frac{z}{w}=\frac{z\,\bar w}{|w|^2}\ (w\ne0)`
          ],
          'i² ve eşlenik yardımıyla sonucu a+bi biçiminde yaz.',
          '(2+i)(1−3i) ifadesini açıp i² yerine −1 koy.',
          'Reel ve sanal kısımları ayrı topla.',
          '1/(1+i) nedir?',
          '(1−i)/2.',
          'Sanal kısım katsayısı b ile bi terimini ayır; i²=1 yazmak tüm işaretleri bozar.'
        ),
        section(
          'Modül, argüman ve kutupsal gösterim',
          'z = a + bi sayısı düzlemde (a, b) noktasıdır. Modülü |z| = r = √(a² + b²) orijine uzaklık, argümanı θ ise pozitif reel eksenden saat yönünün tersine ölçülen açıdır; a = r cos θ, b = r sin θ olduğundan z = r(cos θ + i sin θ) yazılır. Argüman 2π katları kadar belirsizdir; esas argüman genellikle (−π, π] aralığında seçilir. arctan(b/a) yalnız referans açıyı verir; noktanın hangi bölgede olduğuna bakılarak açı düzeltilir, a = 0 durumunda ise θ = ±π/2 doğrudan okunur. Kutupsal biçimin gücü çarpmadadır: çarpımda modüller çarpılır, argümanlar toplanır; bölümde modüller bölünür, argümanlar çıkarılır. Aynı kural tekrar edilince De Moivre formülü elde edilir ve büyük kuvvetler tek adımda hesaplanır.',
          [
            R`|z|=\sqrt{a^2+b^2},\qquad z=r(\cos\theta+i\sin\theta),\qquad \tan\theta=\frac{b}{a}\ (a\ne0)`,
            R`z_1z_2=r_1r_2\big[\cos(\theta_1+\theta_2)+i\sin(\theta_1+\theta_2)\big],\qquad z^n=r^n(\cos n\theta+i\sin n\theta)`
          ],
          'Düzlem geometrisiyle kuvvet hesabını ilişkilendir.',
          'z=−1+i için r=√2, argüman 3π/4.',
          'z² için modül 2, açı 3π/2 olur.',
          '|−3+4i| kaçtır?',
          '5.',
          'Sıfırın modülü 0, argümanı tanımsızdır. De Moivre formülünde burada n tam sayı olarak kullanılır; negatif n için z ≠ 0 gerekir.'
        ),
        section(
          'İkinci derece ve rasyonel eşitsizliklerde işaret tablosu',
          'İkinci derece veya kesirli bir eşitsizlikte işareti bilinmeyen değişkenli bir çarpanla içler-dışlar çarpımı yapmak eşitsizlik yönünü bozabileceği için kesinlikle yapılmaz. Bunun yerine tüm terimler bir tarafa toplanarak tek bir P(x)/Q(x) kesri kurulur ve sıfırla karşılaştırılır. Pay ile payda çarpanlarına ayrılarak kritik kökler küçükten büyüğe sayı doğrusuna dizilir; tek katlı köklerde işaret değişir, çift katlı köklerde işaret aynı kalır ve paydayı sıfır yapan kökler eşitsizlikte ≥ veya ≤ olsa dahi çözüme asla alınmaz.',
          [
            R`\frac{P(x)}{Q(x)}\le 0\ \Longleftrightarrow\ \text{tek kesir yap, }Q(x)\ne 0\text{ koşulunu koru}`,
            R`a(x-r_1)(x-r_2)\cdots(x-r_k)^{2m}:\ \text{tek kuvvette işaret değişir, çift kuvvette sabit kalır}`
          ],
          'Kesri sıfıra karşı düzenle ve işaret tablosu kur.',
          '(x²−4)/(x−1) ≤ 0 için payı (x−2)(x+2) olarak çarpanlarına ayır; kökler −2, 1, 2 olur.',
          'Tabloda (−∞,−2) negatif, (−2,1) pozitif, (1,2) negatif, (2,∞) pozitiftir. x = 1 payda kökü olduğu için hariç bırakılır.',
          '(x−1)/(x+2) ≥ 0 eşitsizliğinin çözüm kümesi nedir?',
          '(−∞,−2) ∪ [1,∞). Payda kökü −2 daima hariç, pay kökü 1 ise ≥ nedeniyle dâhildir.',
          '≥ veya ≤ gördüğünde tüm kökleri köşeli paranteze alma; paydayı sıfır yapan sayılar daima açık parantezle dışlanır.'
        ),
        section(
          'Kompleks sayının n. kökleri ve Euler gösterimi',
          'Euler formülü e^(iθ) = cos θ + i sin θ, kutupsal gösterimi kısaltır: z = r cis θ yerine z = r·e^(iθ) yazılır. Bu yazımda çarpım kuralı üs kuralına dönüşür; e^(iα)·e^(iβ) = e^(i(α+β)) olduğu için açılar kendiliğinden toplanır. θ = π için ünlü e^(iπ) + 1 = 0 eşitliği çıkar. n. kök bulmak De Moivre’nin tersidir: wⁿ = z denkleminin z ≠ 0 için tam n farklı çözümü vardır. Hepsinin modülü r’nin reel n. köküdür; açıları (θ + 2kπ)/n, k = 0, 1, …, n − 1 olarak sıralanır. Bu yüzden kökler orijin merkezli bir çemberin üzerinde, aralarında 2π/n açı bulunan düzgün bir n-gen oluşturur ve n ≥ 2 için toplamları sıfırdır. k = n alınırsa açı 2π artar ve k = 0 köküne geri dönülür; yeni kök çıkmaz.',
          [
            R`e^{i\theta}=\cos\theta+i\sin\theta,\qquad z=r\,e^{i\theta},\qquad e^{i\pi}+1=0`,
            R`w_k=\sqrt[n]{r}\;e^{\,i\frac{\theta+2k\pi}{n}},\qquad k=0,1,\dots,n-1`
          ],
          'z’yi kutupsal yaz, modülün kökünü al, açıyı 2kπ ekleyerek n’e böl.',
          'z = −8 için r = 8, θ = π.',
          'Küp kökler 2e^(i(π+2kπ)/3), k = 0, 1, 2.',
          'z⁴ = 16 denkleminin kökleri nelerdir?',
          '2, 2i, −2, −2i.',
          'n. kök sorusunda tam n tane cevap beklenir; yalnız reel kökü yazıp bırakmak eksik cevaptır.'
        ),
        section(
          'Tamlık aksiyomu, supremum ve infimum',
          'Bir A ⊂ ℝ kümesindeki her a için a ≤ M oluyorsa M, A’nın bir üst sınırıdır. Üst sınırların en küçüğüne supremum (en küçük üst sınır, sup A), alt sınırların en büyüğüne infimum (en büyük alt sınır, inf A) denir. Supremum kümenin elemanı olmak zorunda değildir: (0, 1) aralığında sup = 1 ama 1 kümede yoktur; supremum kümedeyse aynı zamanda maksimumdur. Reel sayıları rasyonel sayılardan ayıran özellik tamlık aksiyomudur: üstten sınırlı ve boş olmayan her reel sayı kümesinin ℝ içinde bir supremumu vardır. ℚ bu özelliği taşımaz; x² < 2 koşulunu sağlayan rasyonellerin en küçük üst sınırı √2 olur ve bu sayı ℚ’da değildir. Bir s sayısının supremum olduğunu göstermek için iki şey gerekir: s bir üst sınırdır ve her ε > 0 için kümede s − ε’dan büyük bir eleman bulunur. Tamlık, monoton ve sınırlı dizilerin yakınsamasının da temelidir.',
          [
            R`s=\sup A\iff \text{(i)}\ a\le s\ \ \forall a\in A,\qquad \text{(ii)}\ \forall\varepsilon>0\ \exists a\in A:\ a>s-\varepsilon`,
            R`A\ne\varnothing\ \text{ve üstten sınırlı}\ \Longrightarrow\ \sup A\in\mathbb{R}\qquad(\text{tamlık aksiyomu})`
          ],
          'Üst sınırları bul, en küçüğünü seç ve kümede olup olmadığına bak.',
          'A = (0, 1] için üst sınırlar [1, ∞) aralığıdır.',
          'En küçük üst sınır 1’dir ve 1 ∈ A olduğundan max A = 1.',
          'A = {1/n : n ∈ ℕ⁺} kümesinin infimumu nedir?',
          '0; ama 0 kümede olmadığı için minimum yoktur.',
          'Supremum ile maksimumu karıştırma: maksimum kümenin elemanı olmak zorundadır, supremum zorunda değildir.'
        )
      ],
      examples: [
        example('İki koşulun kesişimi', '|x−2| ≤ 3 ve 1/(x−1) tanımlı olacak şekilde x değerlerini bul.', ['Uzaklık eşitsizliğini −3 ≤ x−2 ≤ 3 biçiminde aç.', 'Her tarafa 2 ekleyerek −1 ≤ x ≤ 5 elde et.', 'Payda x−1 sıfır olamaz; x=1 değerini aralıktan çıkar.', '−1 ve 5 eşitliğe izin verildiği için çözüme dâhildir.'], '[-1,1) ∪ (1,5]'),
        example('Kompleks bölme', '(3+2i)/(1−i) sayısını a+bi biçiminde yaz.', ['Paydanın eşleniği 1+i ile payı ve paydayı çarp.', 'Pay (3+2i)(1+i)=3+5i+2i²=1+5i olur.', 'Payda (1−i)(1+i)=1−i²=2 olur.', 'Reel ve sanal terimleri 2 ile ayrı ayrı böl.'], '1/2 + (5/2)i'),
        example('Rasyonel eşitsizlikte işaret tablosu', 'x(x−3)/(x+1) ≥ 0 eşitsizliğini çöz.', ['Pay kökleri x = 0 ve x = 3, payda kökü x = −1 olmak üzere kritik sayılar −1 < 0 < 3 sırasıyla tabloya yazılır.', 'x > 3 aralığında her üç çarpan pozitif olduğundan en sağ aralık (+) ile başlar; tüm kökler tek katlı olduğu için soldan sağa işaretler −, +, −, + biçiminde değişir.', '≥ 0 koşulu (+) aralıklar olan (−1,0] ve [3,∞) kümelerini seçer.', 'Paydayı sıfır yapan x = −1 daima açık parantez, pay kökleri 0 ve 3 ise ≥ nedeniyle köşeli parantez alır.'], '(−1,0] ∪ [3,∞)', R`\frac{x(x-3)}{x+1}\ge 0\quad(x\ne -1)\ \Longrightarrow\ x\in(-1,0]\cup[3,\infty)`)
      ],
      questions: [
        quiz('numbers-1', 'x=−3 için √(x²) kaçtır?', ['−3','3','9','Tanımsız'], 1, '√(x²)=|x| olduğundan sonuç 3’tür. Karekökün esas değeri negatif değildir.'),
        quiz('numbers-2', 'i²⁷ kaçtır?', ['1','i','−1','−i'], 3, 'i kuvvetleri dört adımda tekrar eder. 27’nin 4 ile bölümünden kalan 3 olduğundan i²⁷=i³=−i.'),
        quiz('numbers-3', '|x−1| < 2 eşitsizliğinin çözümü nedir?', ['(−1,3)','[−1,3]','(−∞,−1) ∪ (3,∞)','(−2,2)'], 0, '−2 < x−1 < 2 eşitsizliğinin her tarafına 1 eklenir. Eşitsizlik sıkı olduğundan uçlar dışlanır.'),
        quiz('numbers-4', '(x−2)/(x+3) ≤ 0 eşitsizliğinin çözümü nedir?', ['[−3,2]','(−3,2]','(−∞,−3) ∪ [2,∞)','(−3,2)'], 1, 'Kritik noktalar −3 (payda kökü, hariç) ve 2 (pay kökü, dâhil). İki kök arasında ifade ≤ 0 olur: (−3,2].'),
        quiz('numbers-5', '(x−1)²/(x−4) > 0 eşitsizliğinin çözümü hangisidir?', ['(4,∞)','(1,4) ∪ (4,∞)','(−∞,1) ∪ (4,∞)','[4,∞)'], 0, 'Pay (x−1)² ≥ 0 olup x = 1’de sıfırdır, işaret değiştirmez. Kesrin kesin pozitif olması için payda x − 4 > 0 yani x > 4 olmalıdır.')
      ], checklist: ['Eşitsizlikleri aralık olarak yazabiliyorum.', 'Rasyonel eşitsizliklerde işaret tablosu kurup payda kökünü dışlıyorum.', '√(x²) için mutlak değer kullanıyorum.', 'Kompleks bölmede eşlenikle paydayı reel yapıyorum.', 'Argüman seçerken bölgeyi kontrol ediyorum.']
    },
    {
      id: 'sequences', title: 'Reel sayı dizileri', shortTitle: 'Diziler', description: 'Genel terimden yakınsaklığa; monotonluk ve sınırlılığı birlikte kullan.', duration: 'Öneri: 120–150 dk',
      sections: [
        section(
          'Dizi: doğal sayı girdili fonksiyon',
          'Bir dizi, tanım kümesi doğal sayılar olan bir fonksiyondur: her n indisine bir aₙ reel sayısı atanır ve (aₙ) ya da (aₙ)ₙ≥₁ biçiminde yazılır. Dizi iki yolla verilir. Genel terim (açık formül) verilirse istenen terim doğrudan hesaplanır, örneğin aₙ = n/(n + 1). Özyinelemeli (rekürsif) tanımda ise başlangıç terimi ve bir sonraki terimi öncekilerden üreten kural verilir, örneğin a₁ = 1, aₙ₊₁ = (aₙ + 2)/2. İki temel aile ezbere bilinmelidir: aritmetik dizide ardışık fark sabittir (aₙ = a₁ + (n − 1)d), geometrik dizide ardışık oran sabittir (aₙ = a₁·rⁿ⁻¹). Dizinin grafiği sürekli bir eğri değil, (n, aₙ) noktalarından oluşan ayrık bir nokta kümesidir. İndisin nereden başladığı ilk terimi değiştirir; burada terimlerin toplamı olan seriler değil, yalnız terimlerin kendisi incelenir.',
          [
            R`a:\mathbb{N}^{+}\to\mathbb{R},\quad n\mapsto a_n,\qquad a_n=\frac{n}{n+1}:\ \tfrac12,\ \tfrac23,\ \tfrac34,\dots`,
            R`\text{aritmetik: } a_n=a_1+(n-1)d,\qquad \text{geometrik: } a_n=a_1\,r^{\,n-1}`
          ],
          'Tanımdan doğru ilk terimleri üret.',
          'a₁=1 ve aₙ₊₁=(aₙ+2)/2 için a₂=3/2.',
          'Sonra a₃=7/4.',
          'aₙ=(−1)ⁿ/n için ilk iki terim nedir?',
          'a₁=−1 ve a₂=1/2.',
          'Dizi tanımında paydanın tüm izinli indislerde sıfırdan farklı olduğunu kontrol et.'
        ),
        section(
          'Monotonluk: ardışık fark veya oran',
          'Bir dizi tüm n için aₙ₊₁ ≥ aₙ ise azalmayan (artan), aₙ₊₁ > aₙ ise kesin artandır; ters eşitsizliklerle artmayan ve kesin azalan diziler tanımlanır. Bunlardan biri olan diziye monoton denir. Monotonluğu kanıtlamanın üç yolu vardır. Fark testi aₙ₊₁ − aₙ ifadesinin işaretine bakar ve terimlerin işaretinden bağımsız çalışır. Oran testi aₙ₊₁/aₙ ile 1’i karşılaştırır ama yalnız bütün terimler pozitifse geçerlidir; faktöriyel ve üstel terimlerde en hızlı yoldur. Türev testi aₙ = f(n) biçiminde bir f fonksiyonu bulur; [1, ∞) aralığında f′(x) > 0 ise dizi artar, f′(x) < 0 ise azalır. Bazı diziler baştan değil, belli bir indisten sonra monotondur; bu da limit için yeterlidir çünkü sonlu sayıda terim limiti etkilemez. İlk birkaç terimin artması tek başına kanıt değildir.',
          [
            R`a_{n+1}-a_n>0\ \forall n\Rightarrow (a_n)\ \text{kesin artan};\qquad a_n>0:\ \frac{a_{n+1}}{a_n}<1\iff a_{n+1}<a_n`,
            R`a_n=f(n),\ f'(x)>0\ \ (x\ge1)\ \Longrightarrow\ (a_n)\ \text{kesin artan}`
          ],
          'Birkaç terimden tahmin etmek yerine tüm n için işaret kanıtla.',
          'aₙ=n/(n+1) için aₙ₊₁−aₙ yaz.',
          'Fark 1/((n+1)(n+2)) pozitif olduğundan dizi kesin artar.',
          'aₙ=−n dizisinde oran (n+1)/n>1 iken dizi artar mı?',
          'Hayır. aₙ negatiftir; fark −1 olduğundan dizi azalır.',
          'İlk üç terimin artması tek başına tüm dizinin monoton olduğunu kanıtlamaz.'
        ),
        section(
          'Limit ve yakınsaklığın anlamı',
          'aₙ → L, “seçilen her ε > 0 hata payı için öyle bir N indisi vardır ki n ≥ N olan bütün terimler L’ye ε’dan daha yakındır” demektir. Yani dizi sonunda L’nin ε-komşuluğuna girer ve bir daha çıkmaz. Limit varsa tektir ve diziye yakınsak denir; aksi hâlde dizi ıraksaktır. Iraksamanın iki tipik biçimi vardır: terimler sınırsız büyür (aₙ → ∞) ya da (−1)ⁿ gibi birden fazla değer arasında salınır. Sonlu sayıda terimi değiştirmek limiti etkilemez; limit yalnız dizinin kuyruğuyla ilgilidir. Her yakınsak dizi sınırlıdır, ama sınırlı her dizi yakınsak değildir. Limit kuralları (toplam, çarpım, bölüm, sabitle çarpım) limitler varsa geçerlidir. Bir dizinin iki alt dizisi farklı limitlere gidiyorsa dizi ıraksaktır.',
          [
            R`a_n\to L\iff \forall\varepsilon>0\ \exists N\in\mathbb{N}:\ n\ge N\Rightarrow |a_n-L|<\varepsilon`,
            R`a_n\to\infty\iff \forall M>0\ \exists N:\ n\ge N\Rightarrow a_n>M;\qquad \text{yakınsak}\Rightarrow\text{sınırlı}`
          ],
          'Limit hesabını hata küçültme fikrine bağla.',
          'aₙ=1/n ve L=0 için hata 1/n.',
          '1/n<ε için n>1/ε yeterlidir.',
          '(−1)ⁿ dizisinin alt dizileri neye yaklaşır?',
          'Çift indisler 1’e, tek indisler −1’e; limit yoktur.',
          '“Sınırlı” ile “yakınsak” eş anlamlı değildir; yakınsaklık tek bir değere yaklaşmayı gerektirir.'
        ),
        section(
          'Sınırlı monoton diziler ve limit hesabı',
          'Monoton Yakınsaklık Teoremi der ki: üstten sınırlı ve artan (azalmayan) bir reel dizi yakınsaktır ve limiti terimlerinin supremumudur; alttan sınırlı ve azalan dizi de yakınsaktır ve limiti infimumdur. Teorem limitin varlığını verir, değerini vermez. Özyinelemeli dizilerde yöntem üç adımdır: tümevarımla sınırı kanıtla, fark veya oranla monotonluğu kanıtla, sonra limit var olduğu için aₙ ve aₙ₊₁ yerine L yazıp limit denklemini çöz. Denklem birden fazla aday verirse sınırlar ve başlangıç değeri doğru olanı seçer. Açık formüllü dizilerde ise limit kuralları kullanılır: rasyonel ifadelerde paydadaki en büyük n kuvvetine bölünür; pay ve payda derecesi eşitse limit baş katsayılar oranıdır, payın derecesi küçükse 0, büyükse ±∞ olur. aₙ = f(n) ve lim f(x) = L ise aₙ → L olur; bu sayede L’Hôpital gibi fonksiyon araçları dizilere uygulanabilir.',
          [
            R`a_n\nearrow,\ a_n\le M\ \Rightarrow\ a_n\to L=\sup_n a_n\le M;\qquad a_n\searrow,\ a_n\ge m\ \Rightarrow\ a_n\to\inf_n a_n`,
            R`\lim_{n\to\infty}\frac{a_kn^k+\cdots}{b_mn^m+\cdots}=\begin{cases}0,&k<m\\ a_k/b_m,&k=m\\ \pm\infty,&k>m\end{cases}`
          ],
          'Yakınsaklık kanıtı ile limit adayını ayır.',
          'a₁=1, aₙ₊₁=(aₙ+2)/2 için 1≤aₙ<2 tümevarımla korunur.',
          'Dizi artar ve sınırlıdır; L=(L+2)/2 ile L=2.',
          'aₙ=n dizisi neden sonlu limite yakınsamaz?',
          'Üstten sınırlı değildir.',
          'Limitin varlığını göstermeden aₙ ve aₙ₊₁ yerine L yazmak yalnızca aday üretir.'
        ),
        section(
          'Dizilerde Sıkıştırma Teoremi ve alt diziler',
          'Yeterince büyük her n ≥ N₀ indisi için bₙ ≤ aₙ ≤ cₙ eşitsizliği sağlanıyor ve alt sınır bₙ ile üst sınır cₙ aynı sonlu L limitine yakınsıyorsa, aralarında sıkışan aₙ dizisi de zorunlu olarak L’ye yakınsar. Özellikle (−1)ⁿ, sin(n), cos(n) gibi sınırlı fakat salınımlı ifadeler sıfıra giden bir diziyle çarpıldığında mutlak değer eşitsizliğiyle sıkıştırılır. Öte yandan yakınsak bir dizinin tüm alt dizileri (çift indisler a₂ₖ, tek indisler a₂ₖ₋₁ vb.) aynı limite gitmek zorundadır; farklı limitlere giden iki alt dizi yakalanırsa ana dizi kesinlikle ıraksaktır.',
          [
            R`b_n\le a_n\le c_n\ (n\ge N_0)\ \text{ve}\ \lim_{n\to\infty}b_n=\lim_{n\to\infty}c_n=L\ \Longrightarrow\ \lim_{n\to\infty}a_n=L`,
            R`|s_n|\le M\text{ ve }t_n\to 0\ \Longrightarrow\ s_n t_n\to 0`,
            R`a_n\to L\ \Longrightarrow\ \forall(n_k),\ a_{n_k}\to L;\qquad a_{2k}\to L_1\ne L_2\leftarrow a_{2k-1}\ \Longrightarrow\ (a_n)\text{ ıraksak}`
          ],
          'Salınımlı veya faktöriyelli ifadeyi iki basit dizi arasına sıkıştır.',
          'aₙ = sin(n)/n için −1 ≤ sin(n) ≤ 1 olduğundan −1/n ≤ sin(n)/n ≤ 1/n yazılır.',
          'İki uçtaki ±1/n dizisi 0’a gittiği için Sıkıştırma Teoremi ile sin(n)/n → 0 bulunur.',
          'aₙ = cos(nπ) dizisinin limiti var mıdır?',
          'Hayır. Çift indislerde a₂ₖ = 1, tek indislerde a₂ₖ₋₁ = −1 olduğundan iki alt dizi farklı değerlere gider; dizi ıraksar.',
          'Sıkıştırma Teoremini kurarken alt ve üst sınırların gerçek n eşitsizliğini sağladığından ve aynı limite gittiğinden emin ol.'
        ),
        section(
          'Temel özel dizi limitleri ve köklü eşlenik',
          'Dizilerde en sık başvurulan temel kalıplar geometrik dizi rⁿ → 0 (|r| < 1), n. kök limitleri n^(1/n) → 1 ve c^(1/n) → 1 (c > 0), Euler sayısını tanımlayan (1 + a/n)ⁿ → eᵃ ve faktöriyel baskınlığı xⁿ/n! → 0 sonuçlarıdır. Ayrıca √(n² + an) − n biçimindeki ∞ − ∞ köklü farklarında ifadeyi eşlenik √(n² + an) + n ile çarpıp bölmek kökleri paydaya indirir ve en büyük n kuvvetiyle sadeleşerek kesin sonlu limiti verir.',
          [
            R`\lim_{n\to\infty}r^n=0\ (|r|<1),\qquad \lim_{n\to\infty}n^{1/n}=1,\qquad \lim_{n\to\infty}c^{1/n}=1\ (c>0)`,
            R`\lim_{n\to\infty}\left(1+\frac an\right)^n=e^a,\qquad \lim_{n\to\infty}\frac{x^n}{n!}=0\ (x\in\mathbb R),\qquad \lim_{n\to\infty}\frac{\ln n}{n}=0`,
            R`\sqrt{n^2+an}-n=\frac{an}{\sqrt{n^2+an}+n}=\frac{a}{\sqrt{1+a/n}+1}\xrightarrow[n\to\infty]{}\frac a2`
          ],
          'Standart dizi kalıplarını tanı ve köklü farkları eşlenikle aç.',
          'aₙ = √(n²+3n) − n ifadesini eşlenik √(n²+3n)+n ile çarpıp böl; pay 3n olur.',
          'Pay ve paydayı n ile bölünce 3 / [√(1+3/n) + 1] kalır ve limit 3/2 bulunur.',
          'lim (1 − 2/n)ⁿ nedir?',
          'e⁻². Standart (1 + a/n)ⁿ → eᵃ kalıbında a = −2 alınır.',
          '1^∞ görünümündeki (1 + a/n)ⁿ dizisi 1’e eşitlenmez; taban 1’e yaklaşsa bile üs sonsuza büyüdüğü için limit eᵃ olur.'
        )
      ],
      examples: [
        example('Rasyonel dizinin limiti', 'aₙ=(3n²−n)/(2n²+5) dizisinin limitini bul.', ['Pay ve paydayı n² ile böl: aₙ=(3−1/n)/(2+5/n²).', 'n→∞ iken 1/n ve 5/n² sıfıra yaklaşır.', 'Payda limiti 2 sıfır olmadığı için bölümün limit kuralı uygulanabilir.'], 'aₙ → 3/2'),
        example('Özyineleme için kanıt sırası', 'a₁=0, aₙ₊₁=(aₙ+4)/2 dizisinin yakınsaklığını ve limitini göster.', ['0≤a₁<4. 0≤aₙ<4 ise 2≤(aₙ+4)/2<4; dolayısıyla 0≤aₙ<4 tüm n için korunur.', 'aₙ₊₁−aₙ=(4−aₙ)/2>0; dizi artandır.', 'Artan ve üstten 4 ile sınırlı olduğundan sonlu limiti L vardır.', 'Sürekli doğrusal ifadede limite geç: L=(L+4)/2; 2L=L+4.'], 'L=4'),
        example('Dizide sıkıştırma ve köklü eşlenik', 'aₙ = √(n²+6n) − n ve bₙ = (−1)ⁿ / n² dizilerinin limitlerini bul.', ['aₙ için ∞ − ∞ belirsizliğini eşlenik √(n²+6n)+n ile çarpıp bölerek 6n / (√(n²+6n)+n) kesrine çevir.', 'n > 0 olduğundan pay ve paydayı n ile böl: 6 / (√(1+6/n) + 1) → 6/(1+1) = 3.', 'bₙ için −1 ≤ (−1)ⁿ ≤ 1 olduğundan her n ≥ 1 için −1/n² ≤ (−1)ⁿ/n² ≤ 1/n² eşitsizliğini kur.', 'Alt ve üst sınır ±1/n² → 0 olduğundan Sıkıştırma Teoremi ile bₙ → 0 bulunur.'], 'aₙ → 3, bₙ → 0', R`a_n=\frac{6}{\sqrt{1+6/n}+1}\to 3,\qquad -\frac{1}{n^2}\le\frac{(-1)^n}{n^2}\le\frac{1}{n^2}\ \Longrightarrow\ b_n\to 0`),
        example('Euler sayısı e ve n^(1/n) limitleri', 'aₙ = ((n+3)/n)ⁿ ve bₙ = (5n²)^(1/n) dizilerinin limitlerini hesapla.', ['aₙ = (1 + 3/n)ⁿ biçiminde yazılır; bu doğrudan (1 + a/n)ⁿ → eᵃ temel Euler kalıbında a = 3 durumudur.', 'Dolayısıyla n → ∞ iken aₙ → e³ elde edilir.', 'bₙ = 5^(1/n) · (n^(1/n))² biçiminde çarpıma ayrılır.', 'c = 5 > 0 için 5^(1/n) → 1 ve n^(1/n) → 1 olduğundan limit kurallarıyla bₙ → 1 · 1² = 1 bulunur.'], 'aₙ → e³, bₙ → 1', R`\lim_{n\to\infty}\left(1+\frac3n\right)^n=e^3,\qquad \lim_{n\to\infty}(5n^2)^{1/n}=\lim_{n\to\infty}5^{1/n}\cdot\bigl(n^{1/n}\bigr)^2=1\cdot 1^2=1`)
      ],
      questions: [
        quiz('sequences-1', 'aₙ=(−1)ⁿ için doğru ifade hangisidir?', ['Artan ve yakınsak','Sınırsız','Sınırlı fakat yakınsak değil','Limiti 0'], 2, 'Terimler −1 ve 1 arasındadır fakat çift ve tek alt diziler farklı değerlere yaklaşır.'),
        quiz('sequences-2', '(5n+2)/(2n−1) dizisinin limiti nedir?', ['0','5/2','2/5','+∞'], 1, 'Pay ve paydayı n ile böl: (5+2/n)/(2−1/n)→5/2.'),
        quiz('sequences-3', 'Hangi koşullar sonlu yakınsaklığı garanti eder?', ['Artan olması','Pozitif olması','Sınırlı olması','Azalmayan ve üstten sınırlı olması'], 3, 'Monoton yakınsaklık teoremi iki koşulu birlikte ister. Sınırlı ama salınan veya artan ama sınırsız diziler karşı örnektir.'),
        quiz('sequences-4', 'aₙ = sin(n²) / √n dizisinin n → ∞ limiti kaçtır?', ['Yoktur', '1', '0', '+∞'], 2, '|sin(n²)/√n| ≤ 1/√n ve 1/√n → 0 olduğundan Sıkıştırma Teoremiyle limit 0 olur.'),
        quiz('sequences-5', 'lim[n→∞] (1 − 3/n)ⁿ aşağıdakilerden hangisidir?', ['1', '0', 'e³', 'e⁻³'], 3, '(1 + a/n)ⁿ → eᵃ temel dizi limitinde a = −3 alınır; sonuç e⁻³ olur.')
      ], checklist: ['Genel terim ile özyinelemeyi ayırıyorum.', 'Monotonluk için bütün indisleri kapsayan işaret kanıtı kuruyorum.', 'Sıkıştırma Teoremi ve alt dizi ölçütüyle yakınsaklık kararını veriyorum.', 'Özel dizi limitlerini (rⁿ, n^(1/n), eᵃ) ve köklü eşleniği kullanıyorum.', 'Limit denklemi yazmadan yakınsaklığı gerekçelendiriyorum.']
    },
    {
      id: 'functions', title: 'Fonksiyonlar ve grafikler', shortTitle: 'Fonksiyonlar', description: 'Tanım kümesini kur; bileşke, simetri ve parçalı grafiği aynı dilde oku.', duration: 'Öneri: 120–150 dk',
      sections: [
        section(
          'Tanım kümesi ve görüntü kümesi',
          'Fonksiyon, tanım kümesindeki her girdiye tek bir çıktı atayan kuraldır; aynı x’e iki farklı y atanamaz (düşey doğru testi). Tanım kümesi, formülün reel sayılarda anlamlı olduğu x değerleridir. Üç temel kısıt vardır: payda sıfır olamaz, çift dereceli kökün içi negatif olamaz, logaritmanın içi kesin pozitif olmalıdır. Birden fazla kısıt aynı anda varsa hepsi birlikte sağlanmalıdır, yani koşulların kesişimi alınır. Görüntü kümesi ise tanım kümesindeki girdilerle gerçekten elde edilen y değerleridir ve ayrı bir problemdir. Görüntü bulmanın iki yolu vardır: y = f(x) denklemini x için çözüp hangi y değerleri için reel bir x bulunduğuna bakmak ya da tam kareye tamamlama, monotonluk gibi bilgilerle en küçük ve en büyük değeri belirlemek. İfadeyi sadeleştirmek başlangıçta yasaklanan bir girdiyi tanım kümesine geri sokmaz.',
          [
            R`\sqrt{u(x)}:\ u(x)\ge0,\qquad \ln u(x):\ u(x)>0,\qquad \frac{1}{v(x)}:\ v(x)\ne0`,
            R`D_f=\bigcap_{\text{kısıtlar}}\{x:\ \text{kısıt sağlanır}\},\qquad R_f=\{\,f(x):x\in D_f\,\}`
          ],
          'İşlem yapmadan izinli girdileri bul.',
          'f(x)=√(x−1)/(x−3) için x≥1 ve x≠3 şartlarını ayrı yaz.',
          'Kesişim [1,3)∪(3,∞) olur.',
          'f(x)=x², x∈[−2,1] için görüntü kümesi nedir?',
          '[0,4].',
          'İfadeyi sadeleştirmek başlangıçta yasaklanan girdileri kendiliğinden geri kazandırmaz.'
        ),
        section(
          'İşlemler, bileşke ve ters fonksiyon',
          'f + g, f − g ve f·g fonksiyonları iki tanım kümesinin kesişiminde tanımlıdır; f/g için ayrıca g(x) ≠ 0 gerekir. Bileşke (f∘g)(x) = f(g(x)) önce iç fonksiyonu, sonra dış fonksiyonu uygular. Bileşkenin tanım kümesi iki koşul ister: x, g’nin tanım kümesinde olmalı ve g(x) değeri f’nin tanım kümesine düşmelidir. Bileşke genellikle değişmeli değildir: f∘g ile g∘f farklı fonksiyonlardır. Ters fonksiyon yalnız bire bir fonksiyonlar için tanımlıdır; bire birlik, her yatay doğrunun grafiği en fazla bir kez kesmesidir. Ters bulmak için y = f(x) yazılır, x yalnız bırakılır ve değişkenlerin adı değiştirilir. f⁻¹’in tanım kümesi f’nin görüntü kümesi, görüntü kümesi ise f’nin tanım kümesidir. f⁻¹(f(x)) = x ve f(f⁻¹(x)) = x eşitlikleri sonucu doğrular. f⁻¹ gösterimi 1/f anlamına gelmez; grafikte f ile f⁻¹, y = x doğrusuna göre simetriktir.',
          [
            R`(f\circ g)(x)=f(g(x)),\qquad D_{f\circ g}=\{x\in D_g:\ g(x)\in D_f\}`,
            R`f^{-1}(f(x))=x\ (x\in D_f),\qquad f(f^{-1}(y))=y\ (y\in R_f),\qquad D_{f^{-1}}=R_f`
          ],
          'İşlem sırasını ve bileşkenin ek kısıtını belirle.',
          'f(u)=√u ve g(x)=x−2 için f(g(x))=√(x−2).',
          'f(x)=2x+3 için f⁻¹(y)=(y−3)/2.',
          'f(x)=x², x≥0 için ters fonksiyon nedir?',
          'f⁻¹(x)=√x, x≥0.',
          'Bileşkede f∘g ve g∘f genellikle farklıdır; yalnız formül değil tanım kümesi de değişir.'
        ),
        section(
          'Simetri ve grafik dönüşümleri',
          'Tanım kümesi sıfıra göre simetrikse (x tanımlıyken −x de tanımlıysa) simetri testi yapılabilir. f(−x) = f(x) ise fonksiyon çifttir ve grafiği y eksenine göre simetriktir (x², cos x, |x|). f(−x) = −f(x) ise fonksiyon tektir ve grafiği orijine göre simetriktir (x³, sin x, tan x). Çoğu fonksiyon ne tek ne çifttir. Çarpımda işaret kuralı gibi davranırlar: çift·çift ve tek·tek çift, tek·çift tektir. Öteleme ve yansımalar temel grafiği hareket ettirir: f(x − a) grafiği a birim sağa, f(x) + b grafiği b birim yukarı kayar; −f(x) x eksenine göre, f(−x) y eksenine göre yansımadır. Parantez içindeki (yatay) dönüşümler sezgiye ters yönde görünür: x − 2 sağa kaydırır. Birden fazla dönüşüm varken sıra önemlidir; en güvenli yol birkaç özel noktanın (tepe, köşe, kesişim) nereye gittiğini tek tek izlemektir.',
          [
            R`f(-x)=f(x)\Rightarrow\text{çift (y eksenine simetrik)},\qquad f(-x)=-f(x)\Rightarrow\text{tek (orijine simetrik)}`,
            R`y=f(x-a)+b:\ (x_0,y_0)\mapsto(x_0+a,\ y_0+b),\qquad y=-f(x):\ (x_0,y_0)\mapsto(x_0,-y_0)`
          ],
          'Formülden simetriyi ve temel grafikten hareketi oku.',
          'f(x)=x³−x için f(−x)=−f(x); fonksiyon tektir.',
          'y=(x−2)²+1 için tepe noktası (2,1).',
          'y=|x+3| grafiğinin köşesi nerededir?',
          '(−3,0).',
          'Sadece formüle bakıp çiftlik ilan etme; örneğin x²’nin [0,∞) ile kısıtlı tanım kümesi simetrik değildir.'
        ),
        section(
          'Parçalı, rasyonel ve trigonometrik grafikler',
          'Parçalı fonksiyon, tanım kümesinin farklı parçalarında farklı formüller kullanır. Bir değeri hesaplarken önce x’in hangi koşulu sağladığına bakılır, sonra yalnız o parçanın formülü kullanılır; sınır noktasının değeri eşitliği (≤ veya ≥) içeren parçadan gelir. Mutlak değer de parçalı bir fonksiyondur: |x − 1|, x ≥ 1’de x − 1, x < 1’de 1 − x olur. Grafikte sınır noktasında dolu nokta fonksiyon değerini, boş nokta ise yaklaşılan ama alınmayan değeri gösterir. Rasyonel grafikte paydanın sıfırları tanım kümesinden çıkarılır; sadeleşen çarpan delik, sadeleşmeyen çarpan düşey asimptot verir. Trigonometrik grafiklerde iskeleti dört sayı kurar: y = A sin(Bx + C) + D için genlik |A|, periyot 2π/|B|, faz kayması −C/B ve orta doğru y = D. tan x’in periyodu π’dir ve cos x = 0 olan noktalarda düşey asimptotları vardır. Analizde açılar daima radyan cinsindendir.',
          [
            R`y=A\sin(Bx+C)+D:\quad \text{genlik }|A|,\ \ T=\frac{2\pi}{|B|},\ \ \text{faz kayması }-\frac{C}{B},\ \ \text{orta doğru }y=D`,
            R`\tan x=\frac{\sin x}{\cos x}\ \ (x\ne\tfrac{\pi}{2}+k\pi),\qquad \tan(x+\pi)=\tan x`
          ],
          'Grafiği formül ailesi ve aralık kısıtlarıyla kur.',
          'f(x)=x+1 (x<0), f(x)=x² (x≥0) için (0,1) açık, (0,0) kapalı.',
          'y=2sin(3x) için genlik 2, periyot 2π/3.',
          'tan x hangi x değerlerinde tanımsızdır?',
          'x=π/2+kπ.',
          'Parçalı grafikte sınır değerini rastgele bir parçadan alma; eşitliği içeren koşulu kullan.'
        ),
        section(
          'Ölçekleme, yansıma ve temel trigonometrik özdeşlikler',
          'Genel grafik dönüşümü y = a f(b(x − h)) + k biçiminde okunur: dış katsayı |a| grafiği dikeyde ölçeklerken iç katsayı |b| grafiği yatayda 1/|b| oranında sıkıştırır veya genişletir; dışarıdaki eksi (−f(x)) x eksenine göre, içerideki eksi (f(−x)) y eksenine göre yansıtır. Trigonometrik fonksiyonlarda ise Pisagor özdeşlikleri (sin²x + cos²x = 1, 1 + tan²x = sec²x), çift açı formülleri ve kare indirgeme eşitlikleri hem trigonometrik denklem çözümlerinde hem limit ve türev sadeleştirmelerinde temel araçtır.',
          [
            R`y=a\,f\bigl(b(x-h)\bigr)+k:\quad \text{dikey }|a|,\ \text{yatay }\frac{1}{|b|},\quad -f(x)\text{ (x yansıma)},\quad f(-x)\text{ (y yansıma)}`,
            R`\sin^2x+\cos^2x=1,\qquad 1+\tan^2x=\sec^2x,\qquad 1+\cot^2x=\csc^2x`,
            R`\sin(2x)=2\sin x\cos x,\qquad \cos(2x)=\cos^2x-\sin^2x=2\cos^2x-1=1-2\sin^2x`
          ],
          'Önce eksen yansıması ve ölçeklemeyi, ardından temel özdeşlikleri oku.',
          'y = −2 cos(3x) grafiğinde genlik 2, yansıma x eksenine göre ve periyot 2π/3’tür.',
          'cos(2x) − cos x = 0 denkleminde cos(2x) = 2cos²x − 1 yazılarak ikinci derece denklem çözülür.',
          'y = tan(2x) fonksiyonunun esas periyodu nedir?',
          'π/2. Tanjantın temel periyodu π olduğundan 2 katsayısına bölünür.',
          'sin(bx) ve cos(bx) periyodu 2π/|b|, tan(bx) periyodu ise π/|b| formülüyle bulunur; ikisini karıştırma.'
        ),
        section(
          'Polinom ve rasyonel fonksiyonlar',
          'Polinom, aₙxⁿ + … + a₁x + a₀ biçiminde tam sayı kuvvetli terimlerin toplamıdır; aₙ ≠ 0 ise derecesi n’dir ve her reel x’te tanımlıdır. Uç davranışı yalnız baş terim aₙxⁿ belirler: n çiftse iki uç aynı yöne, n tekse zıt yönlere gider; aₙ’nin işareti yönü seçer. n. dereceden bir polinomun en fazla n reel kökü vardır. Kökün katlılığı grafiğin o noktadaki davranışını söyler: tek katlı kökte grafik x eksenini keser, çift katlı kökte eksene teğet olup geri döner, üç ve daha yüksek tek katlı kökte keserken düzleşir. Rasyonel fonksiyon iki polinomun oranıdır, f(x) = P(x)/Q(x), ve Q(x) = 0 olan noktalarda tanımsızdır. Pay ve payda çarpanlarına ayrılıp ortak çarpan sadeleştirilir: sadeleşen çarpanın kökü grafikte bir delik (boş nokta), sadeleşmeyen payda kökü düşey asimptot, sadeleşmeyen pay kökü x eksenini kestiği noktadır. Pay ve payda dereceleri yatay ya da eğik asimptotu belirler.',
          [
            R`p(x)=a_n x^n+\cdots+a_0:\quad x\to\pm\infty\ \text{iken}\ p(x)\sim a_nx^n;\qquad (x-r)^m:\ m\ \text{tek}\to\text{keser},\ m\ \text{çift}\to\text{değer}`,
            R`f(x)=\frac{P(x)}{Q(x)}:\quad \text{sadeleşen }(x-c)\to\text{delik},\quad \text{kalan payda kökü}\to\text{düşey asimptot}`
          ],
          'Çarpanlara ayır, katlılığı ve sadeleşmeyi oku.',
          'p(x)=(x−1)²(x+3) için x=1 çift katlı, x=−3 tek katlı.',
          'Derece 3 ve baş katsayı pozitif: solda −∞, sağda +∞.',
          'f(x)=(x−2)/(x²−4) grafiğinde delik nerededir?',
          'x=2’de; sadeleşmiş hâl 1/(x+2) olduğundan delik (2, 1/4).',
          'Delik ile düşey asimptotu karıştırma: önce sadeleştir, sonra paydada kalan kökleri asimptot say.'
        )
      ],
      examples: [
        example('Bileşkenin tanım kümesi', 'f(u)=ln u ve g(x)=4−x² için f∘g ve tanım kümesini bul.', ['Önce iç fonksiyonu yerleştir: (f∘g)(x)=ln(4−x²).', 'Logaritmanın girdisi kesin pozitif olmalı: 4−x²>0.', 'x²<4 koşulu −2<x<2 verir; uçlarda ln 0 tanımsızdır.'], 'ln(4−x²), tanım kümesi (−2,2)'),
        example('Aralıkla ters fonksiyon', 'f(x)=(x−1)², x≥1 fonksiyonunun tersini bul.', ['y=(x−1)² yaz. Tanım kümesi nedeniyle x−1≥0.', 'Karekök alınca √y=x−1; negatif kök seçilmez.', 'x=1+√y bul ve değişken adlarını değiştir.', 'Başlangıç görüntüsü [0,∞) tersin tanım kümesi olur.'], 'f⁻¹(x)=1+√x, x≥0'),
        example('Trigonometrik özdeşlik ve periyot', '[0, 2π) aralığında cos(2x) + cos x = 0 denklemini çöz ve f(x) = 3 sin(2x) fonksiyonunun periyodunu bul.', ['cos(2x) = 2cos²x − 1 çift açı özdeşliğini yerleştir: 2cos²x + cos x − 1 = 0.', 'İkinci derece ifadeyi çarpanlarına ayır: (2cos x − 1)(cos x + 1) = 0 ⇒ cos x = 1/2 veya cos x = −1.', '[0, 2π) aralığında cos x = 1/2 çözümleri π/3, 5π/3 ve cos x = −1 çözümü π’dir.', 'f(x) = 3 sin(2x) için genlik |3| = 3 ve esas periyot T = 2π/2 = π bulunur.'], 'Kökler {π/3, π, 5π/3}; T = π', R`2\cos^2x+\cos x-1=(2\cos x-1)(\cos x+1)=0\ \Longrightarrow\ x\in\left\{\frac\pi3,\pi,\frac{5\pi}{3}\right\},\quad T=\frac{2\pi}{2}=\pi`)
      ],
      questions: [
        quiz('functions-1', '1/√(x−2) ifadesinin reel tanım kümesi nedir?', ['[2,∞)','ℝ','(−∞,2)','(2,∞)'], 3, 'Kök içi negatif olamaz ve payda sıfır olamaz; ikisi birlikte x−2>0 verir.'),
        quiz('functions-2', 'f(x)=x³+x fonksiyonu ℝ üzerinde hangisidir?', ['Çift','Tek','Sabit','Ne tek ne çift'], 1, 'f(−x)=−x³−x=−f(x). Tanım kümesi de sıfıra göre simetriktir.'),
        quiz('functions-3', 'f(x)=2x, g(x)=x²+1 ise (g∘f)(x) nedir?', ['4x²+1','2x²+2','2x²+1','4x²+4'], 0, 'Dış fonksiyon g’dir. g(2x)=(2x)²+1=4x²+1; 2g(x) farklı bir işlemdir.'),
        quiz('functions-4', 'f(x) = 5 sin(4x) − 1 fonksiyonunun esas periyodu kaçtır?', ['2π', 'π', 'π/2', 'π/4'], 2, 'Sinüsün temel periyodu 2π olduğundan T = 2π / 4 = π/2 bulunur; dış −1 ötelemesi periyodu değiştirmez.'),
        quiz('functions-5', 'y = f(2x) grafiği y = f(x) grafiğinden nasıl elde edilir?', ['Yatayda 2 kat genişleterek', 'Yatayda 1/2 oranında sıkıştırarak', 'Dikeyde 2 kat büyüterek', 'x eksenine göre yansıtarak'], 1, 'İçerideki 2 çarpanı aynı f çıktısını x’in yarısında ürettiği için grafik yatayda 1/2 oranında sıkışır.')
      ], checklist: ['Tanım kümesini işlemden önce yazıyorum.', 'Bileşkede dış fonksiyonun kısıtını uyguluyorum.', 'Ters için bire birliği ve aralık kısıtını kontrol ediyorum.', 'Parçalı grafikte açık ve kapalı noktaları, ölçekleme ve trigonometrik özdeşlikleri ayırıyorum.']
    },
    {
      id: 'limits', title: 'Limit: yaklaşma ve yöntem seçimi', shortTitle: 'Limit', description: 'Tek taraflı davranışı, cebirsel belirsizliği ve kesin tanımı ilişkilendir.', duration: 'Öneri: 150–180 dk',
      sections: [
        section(
          'Limit ile nokta değeri farklıdır',
          'lim[x→a] f(x) = L, x’i a’ya yeterince yakın (ama a’ya eşit olmayan) değerlerde seçtiğimizde f(x)’in L’ye istediğimiz kadar yakın olması demektir. Tanımda x = a noktası bilerek dışarıda bırakılır: f(a) tanımsız olabilir, limitten farklı bir değer alabilir ya da limite eşit olabilir; bunların hiçbiri limitin değerini değiştirmez. Yaklaşma iki yönden yapılır: x → a⁻ soldan (a’dan küçük değerlerle), x → a⁺ sağdan (a’dan büyük değerlerle). İki taraflı limit ancak iki tek taraflı limit var ve aynı reel sayıya eşitse vardır. Limitin olmadığı üç tipik durum vardır: sıçrama (sağ ve sol limitler farklı), sınırsız büyüme (düşey asimptot) ve sin(1/x) gibi sonsuz salınım. Polinomlarda ve paydası sıfır olmayan rasyonel ifadelerde limit doğrudan yerine koyarak bulunur, çünkü bu fonksiyonlar süreklidir; parçalı fonksiyonlarda ise her yön kendi formülüyle hesaplanır.',
          [
            R`\lim_{x\to a}f(x)=L\iff \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L`,
            R`\lim_{x\to a}f(x)\ \text{yalnız }0<|x-a|\ \text{küçükken}\ f(x)\text{’e bakar};\ \ f(a)\ \text{hesaba girmez}`
          ],
          'Noktanın değerini ve çevresindeki davranışı ayrı hesapla.',
          'f(x)=|x|/x için x>0 iken 1, x<0 iken −1.',
          'Sağ limit 1, sol limit −1; iki taraflı limit yok.',
          '(x²−1)/(x−1) için x→1 limiti var mı?',
          'Evet, 2.',
          'Limitte x=a yazmak her zaman tanım değildir; yalnız süreklilik varsa doğrudan yerine koymak yeterlidir.'
        ),
        section(
          'Belirsizlikte cebirsel sadeleştirme',
          'Yerine koyma 0/0 veriyorsa bu bir cevap değil, “bu biçim karar vermiyor” uyarısıdır; 0/0 belirsizliğinde limit herhangi bir sayı olabilir ya da hiç olmayabilir. Belirsizliği gidermek için ifade, x ≠ a olan noktalarda eşit kalan daha basit bir ifadeye dönüştürülür. Limit x = a’daki değere bakmadığı için bu dönüşüm limiti değiştirmez. Dört temel araç vardır: çarpanlara ayırma (pay ve paydada ortak (x − a) çarpanını bulmak; gerekirse polinom bölmesi), eşlenikle çarpma (köklü farkı kare farkına çevirmek), payda eşitleme (iç içe kesirleri tek kesre indirmek) ve özdeşlikler (a³ − b³ gibi). Sadeleştirme yalnız çarpanlar arasında yapılır, toplamın terimleri arasında yapılmaz. Payda limiti sıfırdan farklı hâle geldiğinde bölüm kuralı kullanılabilir. Pay sıfır olmayan bir sayıya, payda sıfıra gidiyorsa (sayı/0) belirsizlik yoktur; sonuç ±∞’dur ya da limit yoktur.',
          [
            R`\frac{x^2-a^2}{x-a}=x+a\ \ (x\ne a),\qquad x^3-a^3=(x-a)(x^2+ax+a^2)`,
            R`(\sqrt u-\sqrt v)(\sqrt u+\sqrt v)=u-v,\qquad \frac{0}{0}\ \text{belirsiz},\quad \frac{c\ne0}{0}\ \to\ \pm\infty\ \text{veya yok}`
          ],
          'Belirsizliği tanı ve uygun cebirsel aracı seç.',
          'x→4 için (√x−2)/(x−4) ifadesini √x+2 ile genişlet.',
          'Sonuç 1/(√x+2) → 1/4.',
          'x→2 iken (x²−4)/(x−2) limiti nedir?',
          '4.',
          'Toplamın içindeki terimleri ayrı ayrı “sadeleştiremezsin”; sadeleştirme ortak çarpanlar arasında yapılır.'
        ),
        section(
          'Sıkıştırma ve temel trigonometrik limit',
          'Sıkıştırma (sandviç) teoremi: a’nın çevresinde (a hariç olabilir) g(x) ≤ f(x) ≤ h(x) ve g ile h aynı L limitine gidiyorsa, aradaki f de L’ye gider. Teorem özellikle doğrudan hesaplanamayan salınımlı ifadelerde kullanılır. En yaygın kalıp: sınırlı bir çarpan (|sin(1/x)| ≤ 1 gibi) ile sıfıra giden bir çarpanın çarpımı sıfıra gider. Temel trigonometrik limit sin u/u → 1 (u → 0) de birim çemberdeki alan karşılaştırmasından elde edilen cos x ≤ sin x/x ≤ 1 eşitsizliğine sıkıştırma uygulanarak kanıtlanır; açı radyan olmalıdır. Bu limit yalnız iç değişken ile payda aynı olduğunda doğrudan kullanılır: sin(5x)/x için ifadeyi 5·sin(5x)/(5x) biçimine getirmek gerekir. Aynı fikirle tan u/u → 1 ve sin(ax)/sin(bx) → a/b bulunur. Kural: limit içindeki u, sin’in içindeki ifadeyle aynı olmalı ve sıfıra gitmelidir.',
          [
            R`g(x)\le f(x)\le h(x),\ \ \lim g=\lim h=L\ \Rightarrow\ \lim f=L`,
            R`\lim_{u\to0}\frac{\sin u}{u}=1,\qquad \lim_{x\to0}\frac{\sin(ax)}{bx}=\frac ab,\qquad \lim_{x\to0}\frac{\sin(ax)}{\sin(bx)}=\frac ab\ \ (b\ne0)`
          ],
          'Salınımı kontrol et; temel limitin iç değişkenini eşleştir.',
          '−x² ≤ x²sin(1/x) ≤ x² yaz.',
          'sin(5x)/x = 5·sin(5x)/(5x) → 5.',
          'x→0 için sin(3x)/(2x) limiti nedir?',
          '3/2.',
          'sin(1/x) kendi başına limitli değildir; küçük bir çarpanla sıkıştırılabilmesi farklı bir durumdur.'
        ),
        section(
          'Epsilon–delta ile kesin tanım',
          'lim[x→a] f(x) = L ifadesinin kesin anlamı şudur: her ε > 0 için öyle bir δ > 0 vardır ki 0 < |x − a| < δ olan her x için |f(x) − L| < ε olur. Sıra önemlidir: önce çıktı tarafında hata payı ε verilir, sonra girdi tarafında bu hatayı garanti eden δ yakınlığı bulunur. Grafikte bu, y = L etrafındaki ε genişlikli yatay şerit için x = a etrafında, içindeki bütün noktaların grafiği o şeride sokan δ genişlikli bir pencere bulmaktır. δ, ε’a (ve a’ya) bağlı olabilir ama x’e bağlı olamaz. Doğrusal fonksiyonlarda |f(x) − L| = |m|·|x − a| olduğundan δ = ε/|m| yeterlidir. Doğrusal olmayan fonksiyonlarda |f(x) − L| = |x − a|·|başka bir çarpan| biçimine getirilir; önce δ ≤ 1 alınarak o çarpan bir K sabitiyle sınırlanır, sonra δ = min(1, ε/K) seçilir. Kanıtın sonunda seçilen δ ile eşitsizlik zinciri yazılır.',
          [
            R`\forall\varepsilon>0\ \exists\delta>0:\quad 0<|x-a|<\delta\ \Rightarrow\ |f(x)-L|<\varepsilon`,
            R`f(x)=mx+b:\ \delta=\frac{\varepsilon}{|m|};\qquad |f(x)-L|\le K|x-a|\ (\delta\le1)\ \Rightarrow\ \delta=\min\!\Big(1,\frac{\varepsilon}{K}\Big)`
          ],
          'Çıktı hatasını girdi uzaklığıyla üstten sınırla.',
          'f(x)=3x+1, a=2, L=7 için |f(x)−7|=3|x−2|.',
          'δ=ε/3 seç.',
          'f(x)=2x ve a=1 için hangi δ seçimi yeterlidir?',
          'δ=ε/2.',
          'δ=ε/x gibi x’e bağlı bir seçim, yakın çevredeki tüm x’leri tek bir δ ile denetleme şartını sağlamaz.'
        ),
        section(
          'Sonsuz limit ve sonsuzda limit',
          'Bu iki kavram farklı sorulardır. Sonsuz limit (x → a iken f(x) → ±∞), girdi sonlu bir noktaya yaklaşırken çıktının sınırsız büyümesidir; grafikte x = a düşey asimptotudur. Sonsuzda limit (x → ±∞ iken f(x) → L) ise girdi sınırsız büyürken çıktının bir değere yerleşmesidir; grafikte y = L yatay asimptotudur. Sonsuz limitte belirleyici durum “sıfırdan farklı sayı/0”dır: payın işareti ve paydanın sıfıra hangi yönden (0⁺ veya 0⁻) gittiği tek taraflı limitin işaretini verir. İki yön farklı işaretli sonsuzlara gidiyorsa iki taraflı limit yoktur. Sonsuzda limitte temel bilgi 1/xⁿ → 0 (n > 0) sonucudur; ifadeler baskın terime bölünerek bu biçime getirilir. Bazı standart sonuçlar: x → ∞ iken eˣ → ∞ ve e⁻ˣ → 0, ln x → ∞, arctan x → π/2; x → −∞ iken arctan x → −π/2. ∞ bir sayı olmadığından ∞ − ∞, ∞/∞, 0·∞ belirsizdir.',
          [
            R`\lim_{x\to a^\pm}\frac{c}{g(x)}=\pm\infty\ \ (c\ne0,\ g\to0^\pm)\ \Rightarrow\ x=a\ \text{düşey asimptot}`,
            R`\lim_{x\to\pm\infty}\frac{1}{x^n}=0\ (n>0),\qquad \lim_{x\to\pm\infty}f(x)=L\ \Rightarrow\ y=L\ \text{yatay asimptot}`
          ],
          'Girdi mi çıktı mı büyüyor belirle; yönlere göre işaret kontrolü yap.',
          'x→−∞ için √(x²+1)/x ifadesinde kökten |x| çıkar.',
          'Negatif x için limit −1’dir.',
          'x→0 için 1/x² hangi yönde büyür?',
          'Her iki yandan +∞.',
          '∞ bir reel sayı değildir; ∞−∞ ve ∞/∞ için sıradan sayı aritmetiği yapılamaz.'
        ),
        section(
          'Sonsuzda rasyonel fonksiyonlar ve derece karşılaştırması',
          'x → ±∞ iken bir polinomun değerini en yüksek dereceli terimi belirler; diğer terimler onun yanında önemsizleşir. Bu yüzden rasyonel bir fonksiyonun sonsuzdaki davranışı, pay ve paydanın baş terimlerinin oranına indirgenir: P(x)/Q(x) ≈ (aₙxⁿ)/(bₘxᵐ) = (aₙ/bₘ)·xⁿ⁻ᵐ. Üç durum vardır. Payın derecesi küçükse (n < m) oran sıfıra gider ve y = 0 yatay asimptottur. Dereceler eşitse (n = m) limit baş katsayıların oranı aₙ/bₘ’dir ve y = aₙ/bₘ yatay asimptottur. Payın derecesi büyükse (n > m) limit ±∞’dur ve yatay asimptot yoktur; n = m + 1 ise eğik asimptot vardır. Son durumda işaret hem aₙ/bₘ katsayısının işaretine hem de yaklaşma yönüne bağlıdır: xⁿ⁻ᵐ tek kuvvetse x → −∞ iken işaret döner. Hesapta pay ve payda, paydanın en büyük kuvvetine bölünür ve 1/xᵏ terimleri sıfıra gider.',
          [
            R`\frac{a_nx^n+\cdots}{b_mx^m+\cdots}\ \sim\ \frac{a_n}{b_m}x^{n-m}\qquad(x\to\pm\infty)`,
            R`n<m:\ \to0,\qquad n=m:\ \to\frac{a_n}{b_m},\qquad n>m:\ \to\pm\infty\ \ (\text{işaret: }a_n/b_m\ \text{ve}\ x^{n-m})`
          ],
          'Pay ve paydanın en büyük kuvvetlerini belirle.',
          '(3x+1)/(x²+4) için payı ve paydayı x² ile böl.',
          '(3x³+1)/(x²+4) için x→−∞ yönünde sonuç −∞.',
          'x→−∞ için (2x⁴+1)/(x²+2) neye gider?',
          '+∞.',
          'Eşit derece kuralını payın derecesi daha büyük olan kesirlere uygulama.'
        ),
        section(
          'Negatif sonsuzda kökten mutlak değer çıkarma',
          'Karekök her zaman sıfır veya pozitif bir değer verir; bu yüzden √(x²) = |x|’tir, x değildir. Kök içindeki ifadeden x² ortak çarpan olarak çıkarıldığında dışarıya |x| gelir: √(ax² + bx + c) = |x|·√(a + b/x + c/x²). x → +∞ iken |x| = x olduğu için fark görünmez; ama x → −∞ iken |x| = −x olur ve bu eksi işareti limitin işaretini değiştirir. Payda x, 2x − 1 gibi tek kuvvetli bir ifade içeriyorsa kökten gelen |x| ile paydadaki x bölündüğünde |x|/x oranı kalır: sağ uçta +1, sol uçta −1. Sonuç olarak aynı fonksiyon iki uçta farklı yatay asimptotlara sahip olabilir. Aynı kural yüksek kuvvetlerde de geçerlidir: √(x⁴) = x² (zaten pozitif) ama √(x⁶) = |x³| ve x → −∞ iken −x³ olur. Güvenli yöntem: kökü sadeleştirmeden önce x’in işaretini açıkça yazmak.',
          [
            R`\sqrt{ax^2+bx+c}=|x|\sqrt{a+\tfrac bx+\tfrac{c}{x^2}},\qquad |x|=-x\ \ (x<0)`,
            R`\frac{|x|}{x}=\begin{cases}1 & x>0\\-1 & x<0\end{cases},\qquad \sqrt{x^{2k}}=|x^k|`
          ],
          'Kökü sadeleştirdikten sonra iki ucu ayrı değerlendir.',
          '√(4x²+1)/x ifadesini (|x|/x)√(4+1/x²) olarak yaz.',
          'Limitler sağda 2, solda −2.',
          'x→−∞ için √(x⁴+1)/x² limiti nedir?',
          '1.',
          'Kökü x ile sadeleştirmeden önce x’in işaretini yaz.'
        ),
        section(
          'Sonsuzda köklü fark ve eşlenik',
          'İki terim de sonsuza gidiyorsa farkları ∞ − ∞ belirsizliğidir: sonuç 0, sonlu bir sayı ya da ±∞ olabilir. √(x² + 4x) ile x aynı hızda büyür ama aralarındaki fark 2’ye yaklaşır; kökü doğrudan x ile değiştirmek bu sabiti kaybettirir. Eşlenikle çarpmak farkı bir bölüme çevirir: √A − √B = (A − B)/(√A + √B). Payda artık iki terimin toplamıdır ve sonsuza gider; pay ise A − B’de baş terimler birbirini götürdüğü için daha düşük dereceli kalır. Sonra pay ve payda baskın kuvvete bölünür. Önceden bir kontrol yapılabilir: kök içindeki x²’nin katsayısı diğer terimin karesinin katsayısından farklıysa (√(4x² + x) − x gibi) baş terimler birbirini götürmez ve fark doğrudan ±∞’a gider; eşleniğe gerek yoktur. x → −∞ yönünde √(x² + …) + x biçimli farklarda da aynı yöntem kullanılır, ancak kökten çıkan |x| = −x yazılmalıdır.',
          [
            R`\sqrt{A}-\sqrt{B}=\frac{A-B}{\sqrt A+\sqrt B},\qquad \sqrt{A}-C=\frac{A-C^2}{\sqrt A+C}`,
            R`\lim_{x\to\infty}\Big(\sqrt{x^2+bx+c}-x\Big)=\frac b2,\qquad \lim_{x\to\infty}\Big(\sqrt{ax^2+\cdots}-x\Big)=\infty\ \ (a>1)`
          ],
          'Köklerin farkını önce cebirsel olarak dönüştür.',
          '√(x²+4x)−x için eşlenikle genişlet; pay 4x.',
          'Limit 4/2 = 2.',
          'x→+∞ için √(x²+4)−x limiti nedir?',
          '0.',
          '√(x²+4x) ile x aynı hızda büyüse bile aralarındaki farkın sıfıra gittiğini varsayma.'
        ),
        section(
          'Sonsuzda sıkıştırma ve yatay asimptot',
          'Sıkıştırma teoremi sonsuzda da geçerlidir: yeterince büyük x’ler için g(x) ≤ f(x) ≤ h(x) ve g, h aynı L’ye gidiyorsa f de L’ye gider. Asıl kullanım alanı salınımlı ifadelerdir. sin x ve cos x, x → ∞ iken hiçbir değere yerleşmez; ama −1 ile 1 arasında kaldıkları için sıfıra giden bir çarpanla çarpıldıklarında çarpım sıfıra gider: |sin x/x| ≤ 1/x → 0. Aynı fikirle e⁻ˣ cos x → 0 ve ⌊x⌋/x → 1 gibi sonuçlar bulunur. Pay ve paydada salınımlı terimler varsa önce baskın terime bölünür, sonra salınımlı kalıntılar sıkıştırmayla sıfıra götürülür. x → +∞ veya x → −∞ limiti sonlu bir L ise y = L o yöndeki yatay asimptottur. Düşey asimptottan farklı olarak grafik yatay asimptotunu kesebilir, hatta sin x/x gibi sonsuz kez kesebilir; asimptot yalnız uç davranışı anlatır. sin x/x için x → 0 limiti 1, x → ∞ limiti 0’dır; bunlar ayrı sorulardır.',
          [
            R`|f(x)|\le\frac{M}{x^k}\ (x\ \text{büyük},\ k>0)\ \Rightarrow\ \lim_{x\to\infty}f(x)=0,\qquad -\frac1x\le\frac{\sin x}{x}\le\frac1x`,
            R`\lim_{x\to+\infty}f(x)=L\ \text{veya}\ \lim_{x\to-\infty}f(x)=L\ \Longrightarrow\ y=L\ \text{yatay asimptot}`
          ],
          'Salınımı sınırlayan ve sıfıra giden bir üst sınır bul.',
          'x>0 için |sin(x)/x|≤1/x.',
          '1/x→0 olduğundan sin(x)/x→0; yatay asimptot y=0.',
          'x→+∞ için 2+cos(x)/x hangi değere yaklaşır?',
          '2.',
          'sin(x)/x için x→0 ve x→+∞ ayrı sorulardır. İlk limit 1, ikincisi 0 olur.'
        ),
        section(
          'Limit kuralları ve (1 − cos u)/u limiti',
          'lim[x→a] f(x) = L ve lim[x→a] g(x) = M sonlu limitleri mevcut olduğunda toplam, fark, sabit kat, çarpım, kuvvet ve (M ≠ 0 iken) bölüm limitleri doğrudan L ve M üzerinden hesaplanır. Temel trigonometrik limit sin(u)/u → 1 (u → 0, radyan) yanında 1 − cos(u) içeren 0/0 belirsizlikleri, eşlenik 1 + cos(u) veya yarım açı 1 − cos(u) = 2sin²(u/2) özdeşliği kullanılarak L’Hôpital’e gerek kalmadan cebirsel biçimde (1 − cos u)/u → 0 ve (1 − cos u)/u² → 1/2 sonuçlarına dönüştürülür.',
          [
            R`\lim(af\pm bg)=aL\pm bM,\qquad \lim(fg)=LM,\qquad \lim\frac{f}{g}=\frac{L}{M}\ (M\ne 0)`,
            R`\lim_{u\to0}\frac{\sin u}{u}=1,\qquad \lim_{u\to0}\frac{\tan u}{u}=1`,
            R`\lim_{u\to0}\frac{1-\cos u}{u}=0,\qquad \lim_{u\to0}\frac{1-\cos u}{u^2}=\frac12`
          ],
          'Trigonometrik belirsizliği sin u/u çarpımına dönüştür.',
          '(1 − cos u)/u ifadesini 1 + cos u ile genişlet; pay sin²u olur.',
          'İfadeyi [sin u / u] · [sin u / (1 + cos u)] olarak ayır: 1 · (0/2) = 0 bulunur. Paydada u² varsa ikinci çarpandan 1/2 kalır.',
          'x → 0 için tan(5x) / x limiti nedir?',
          '5. [sin(5x)/(5x)] · (5 / cos(5x)) = 1 · 5 = 5 olur.',
          'Payda limiti sıfırken bölüm limit kuralını uygulama; önce ortak çarpan veya trigonometrik özdeşlikle sadeleştir.'
        )
      ],
      examples: [
        example('Köklü belirsizlik', 'x→0 için (√(1+2x)−1)/x limitini bul.', ['Yerine koyunca 0/0 oluşur; x=0 yakınında kök tanımlıdır.', 'Pay ve paydayı √(1+2x)+1 ile çarp: 2x/[x(√(1+2x)+1)].', 'x≠0 için ortak x çarpanını sadeleştir.', 'Yeni ifadenin limiti 2/(1+1) olur.'], '1'),
        example('Sonsuzda eşit dereceler', 'x→−∞ için (3x²+x)/(x²−2) limitini hesapla.', ['Pay ve paydayı x² ile böl. Yeni ifade (3+1/x)/(1−2/x²) olur.', 'Negatif sonsuzda da 1/x→0 ve 1/x²→0 olur.', 'Payda limiti 1 olduğu için bölümün limiti 3/1 olur.'], '3'),
        example('Payın derecesi büyükse yönü denetle', 'f(x)=(2x³−1)/(x²+4) için iki sonsuz yönündeki limitleri bul.', [
          'Payı ve paydayı x² ile böl. f(x)=(2x−1/x²)/(1+4/x²).',
          'Payda iki yönde de 1’e yaklaşır ve pozitiftir. Paydaki −1/x² sıfıra gider.',
          'Baskın terim 2x olduğu için sağ uçta değerler +∞ yönünde büyür, sol uçta −∞ yönünde azalır.'
        ], 'x→+∞ için +∞, x→−∞ için −∞'),
        example('Kökteki mutlak değer iki ayrı sonuç verir', 'f(x)=√(9x²+4)/(2x−1) için yatay asimptotları bul.', [
          'Kökü |x|√(9+4/x²) biçiminde yaz.',
          'Payı ve paydayı x ile böl. İfade (|x|/x)√(9+4/x²)/(2−1/x) olur.',
          'Sağ uçta |x|/x=1, sol uçta |x|/x=−1. Kalan oran iki yönde de 3/2’ye gider.'
        ], 'Sağda y=3/2, solda y=−3/2'),
        example('Köklü farkı eşlenikle aç', 'x→+∞ için √(x²+6x)−x limitini bul.', [
          'İki terim de +∞ yönünde büyür. Kalan farkı görmek için √(x²+6x)+x ile genişlet.',
          'Payda iki terimin toplamı, pay ise (x²+6x)−x²=6x olur.',
          'x pozitifken payı ve paydayı x ile böl. İfade 6/[√(1+6/x)+1] biçimini alır.'
        ], '3'),
        example('Bir noktadaki sonsuz limitin işareti', 'f(x)=(x+1)/(x−2) için x=2 çevresindeki iki yönlü davranışı bul.', [
          'Pay iki yönde de 3’e yaklaşır ve yakın çevrede pozitiftir.',
          'x<2 iken payda sıfıra negatif taraftan yaklaşır. Bölüm −∞ yönünde azalır.',
          'x>2 iken payda sıfıra pozitif taraftan yaklaşır. Bölüm +∞ yönünde büyür.'
        ], 'Sol limit −∞, sağ limit +∞. Düşey asimptot x=2.'),
        example('Doğrusal olmayan epsilon–delta kanıtı', 'x→2 iken x²→4 sonucunu kesin tanımla göster.', [
          '|x²−4|=|x−2|·|x+2| biçiminde çarpanlara ayır.',
          'Önce |x−2|<1 koşulunu koy. Böylece 1<x<3 ve |x+2|<5 olur.',
          'δ=min(1, ε/5) seç. 0<|x−2|<δ olduğunda |x²−4|<5δ≤ε.'
        ], 'δ=min(1, ε/5) her ε>0 için yeterlidir.'),
        example('Kosinüslü trigonometrik belirsizlik', 'x→0 için (1 − cos(3x))/x² limitini L’Hôpital kullanmadan bul.', [
          'x = 0 konulduğunda 0/0 belirsizliği doğar; L’Hôpital yerine eşlenik 1 + cos(3x) ile çarpıp böl.',
          'Pay 1 − cos²(3x) = sin²(3x) olur ve kesir sin²(3x) / [x²(1 + cos(3x))] biçimine gelir.',
          'İfadeyi temel limit kalıbına göre 9 · [sin(3x)/(3x)]² · [1/(1 + cos(3x))] olarak düzenle.',
          'x → 0 iken sin(3x)/(3x) → 1 ve cos(3x) → 1 olduğundan limit 9 · 1² · (1/2) = 9/2 bulunur.'
        ], '9/2', R`\lim_{x\to0}\frac{1-\cos(3x)}{x^2}=\lim_{x\to0}9\left(\frac{\sin 3x}{3x}\right)^2\frac{1}{1+\cos 3x}=9\cdot 1^2\cdot\frac12=\frac92`)
      ],
      questions: [
        quiz('limits-1', 'x→0 için |x|/x limiti nedir?', ['0','1','−1','Yoktur'], 3, 'Sol limit −1 ve sağ limit 1’dir. İki taraflı limit için bu değerlerin eşit olması gerekirdi.'),
        quiz('limits-2', 'x→0 için sin(4x)/x limiti nedir? Açılar radyandır.', ['1','0','4','1/4'], 2, '4·sin(4x)/(4x) olarak düzenle. İç oran 1’e, çarpım 4’e gider.'),
        quiz('limits-3', 'x→−∞ için √(x²)/x limiti nedir?', ['−1','1','0','+∞'], 0, '√(x²)=|x| ve negatif x için |x|=−x. Oran bu bölgede tam olarak −1’dir.'),
        quiz('limits-4', 'x→−∞ için (x³+2)/(2x²+1) neye gider?', ['+∞','−∞','1/2','0'], 1, 'Baskın oran x³/(2x²)=x/2. x negatif yönde büyüdüğü için bölüm −∞ yönünde gider.'),
        quiz('limits-5', 'x→+∞ için √(x²+4x)−x limiti nedir?', ['0','4','2','+∞'], 2, 'Eşlenikle genişletip x ile bölünce 4/[√(1+4/x)+1] kalır. Payda 2’ye gider.'),
        quiz('limits-6', 'x→+∞ için sin(x)/x limiti nedir?', ['−1','1','Yoktur','0'], 3, 'x>0 için ifade −1/x ile 1/x arasındadır. İki sınır da 0’a yaklaşır.'),
        quiz('limits-7', 'x→−∞ için (4x²−1)/(x³+2) limiti nedir?', ['0','4','−∞','+∞'], 0, 'Pay ve paydayı x³ ile böl. Pay 0’a, payda 1’e gider.'),
        quiz('limits-8', 'x→0 için (1 − cos(2x))/x² limiti kaçtır?', ['0', '1', '2', '4'], 2, '1 − cos(2x) = 2sin²x olduğundan ifade 2 · (sin x/x)² → 2 · 1 = 2 olur.'),
        quiz('limits-9', 'x→0 için tan(6x)/sin(2x) limiti kaçtır?', ['1/3', '3', '6', '2'], 1, '[sin(6x)/(6x)] · [2x/sin(2x)] · [3/cos(6x)] = 1 · 1 · 3 = 3 bulunur.')
      ], checklist: ['Limit ve nokta değerini ayrı inceliyorum.', '0/0 görünce uygun sadeleştirmeyi ve temel trig limitlerini seçiyorum.', 'Tek taraflı işaretleri kontrol ediyorum.', 'Epsilon–delta seçiminde δ’yı x’ten bağımsız tutuyorum.', 'Sonsuzda kökten x yerine |x| çıkarıyorum.']
    },
    {
      id: 'continuity', title: 'Süreklilik ve ara değer', shortTitle: 'Süreklilik', description: 'Üç süreklilik koşulunu ayrı denetle ve teoremlerin varsayımlarını koru.', duration: 'Öneri: 90–120 dk',
      sections: [
        section(
          'Bir noktada ve aralıkta süreklilik',
          'f fonksiyonu a noktasında süreklidir ancak ve ancak üç koşul birlikte sağlanırsa: (1) f(a) tanımlıdır, (2) lim[x→a] f(x) vardır, (3) bu limit f(a)’ya eşittir. Koşullardan biri bozulursa a’da süreksizlik vardır. Yalnız soldan limit f(a)’ya eşitse soldan sürekli, yalnız sağdan limit eşitse sağdan süreklidir. f açık bir aralığın her noktasında sürekliyse o aralıkta süreklidir; kapalı [a, b] aralığında süreklilik için iç noktalarda süreklilik, a’da sağdan ve b’de soldan süreklilik yeterlidir. Bilinen sürekli fonksiyonlar: polinomlar her yerde; rasyonel fonksiyonlar paydanın sıfır olmadığı her yerde; kök, üstel, logaritma ve trigonometrik fonksiyonlar tanım kümelerinin her noktasında. Sürekli fonksiyonların toplamı, farkı, çarpımı, bölümü (payda sıfır değilken) ve bileşkesi de süreklidir. Bileşke kuralı limitte de kullanılır: f, L’de sürekliyse lim f(g(x)) = f(lim g(x)) olur. Bu yüzden sürekli fonksiyonlarda limit, yerine koyarak bulunur.',
          [
            R`f,\ a\text{’da sürekli}\iff f(a)\ \text{tanımlı},\ \ \lim_{x\to a}f(x)\ \text{var},\ \ \lim_{x\to a}f(x)=f(a)`,
            R`g(x)\to L,\ f\ L\text{’de sürekli}\ \Rightarrow\ \lim_{x\to a}f(g(x))=f\Big(\lim_{x\to a}g(x)\Big)=f(L)`
          ],
          'Değer, limit ve eşitliği üç ayrı satırda denetle.',
          'f(x)=(x²−1)/(x−1), x≠1 ve f(1)=2 için nokta değeri 2.',
          'Limit 2 olduğundan fonksiyon x=1’de süreklidir.',
          'Aynı ifadede f(1)=5 seçilirse ne olur?',
          'Limit 2 ≠ 5 olduğundan süreksizdir.',
          'Sürekliliği kontrol ederken üç koşulu ayrı ayrı yaz; “grafik kopmuyor” demek tek başına gerekçe değildir.'
        ),
        section(
          'Süreksizlik çeşitleri',
          'Süreklilik bozulduğunda bozulmanın biçimi önemlidir çünkü onarılıp onarılamayacağını belirler. Giderilebilir süreksizlikte iki taraflı sonlu limit L vardır ama f(a) ya tanımsızdır ya da L’den farklıdır; f(a) = L olarak yeniden tanımlanırsa fonksiyon sürekli olur. Grafikte tek bir delik görülür; tipik kaynağı sadeleşen ortak çarpandır. Sıçrama süreksizliğinde sağ ve sol limitler sonludur ama farklıdır; ⌊x⌋ tamdeğer fonksiyonu her tam sayıda, |x|/x ise 0’da sıçrar. Hiçbir f(a) seçimi bu tür süreksizliği gideremez. Sonsuz süreksizlikte en az bir tek taraflı limit ±∞’dur; grafikte düşey asimptot vardır (1/x, tan x). Salınımlı süreksizlikte fonksiyon a’ya yaklaşırken iki değer arasında sonsuz kez gidip gelir ve hiçbir yöne yerleşmez (sin(1/x), x → 0). Sınıflandırma sırası: önce tek taraflı limitleri hesapla, sonra bunların sonlu, eşit ve f(a)’ya eşit olup olmadığına bak.',
          [
            R`\text{Giderilebilir: }\lim_{x\to a}f(x)=L\in\mathbb{R},\ f(a)\ne L\ \text{veya tanımsız};\qquad \text{Sıçrama: }\lim_{x\to a^-}f\ne\lim_{x\to a^+}f\ (\text{ikisi sonlu})`,
            R`\text{Sonsuz: }\lim_{x\to a^\pm}f(x)=\pm\infty;\qquad \text{Sıçrama büyüklüğü}=\Big|\lim_{x\to a^+}f-\lim_{x\to a^-}f\Big|`
          ],
          'Önce yön limitlerini bul, sonra türü adlandır.',
          'f(x)=0 (x<0), f(x)=1 (x≥0) için sıçrama vardır.',
          'sin(1/x) için x→0’da salınım vardır.',
          '(x²−1)/(x−1) x=1’de hangi tür süreksizliğe sahiptir?',
          'Giderilebilir; limit 2.',
          'Sadece bir nokta değerini değiştirmek yalnız giderilebilir türü onarabilir.'
        ),
        section(
          'Parçalı fonksiyonda parametre seçimi',
          'Parçalı tanımlı bir fonksiyonun birleşme noktası a’da sürekli olması için sol parçanın a’ya soldan yaklaşırken verdiği limit, sağ parçanın sağdan verdiği limit ve f(a) değeri aynı olmalıdır. Her parça kendi formülüyle hesaplanır: sol limit için a’nın solundaki formül, sağ limit için sağındaki formül, f(a) için eşitliği (≤ veya ≥) içeren formül kullanılır. Bilinmeyen parametreler bu eşitliklerden çıkan denklemlerle bulunur. Bir birleşme noktası bir denklem verir; iki parametre varsa genellikle iki birleşme noktası (ya da süreklilik + türevlenebilirlik) gerekir. Parçalardan biri 0/0 belirsizliği içeriyorsa (örneğin x ≠ a için sin(3x)/x, x = a için k) önce limit hesaplanır, sonra k bu limite eşitlenir. Denklemler çelişirse hiçbir parametre değeri fonksiyonu sürekli yapmaz. Son adım daima geri kontroldür: bulunan değerler yerine konulup üç değerin gerçekten eşit olduğu gösterilir. Birleşme dışındaki noktalarda her parça kendi tanım kümesinde sürekli olmalıdır.',
          [
            R`\lim_{x\to a^-}f_{\text{sol}}(x)=f(a)=\lim_{x\to a^+}f_{\text{sağ}}(x)`,
            R`f(x)=\begin{cases}\dfrac{\sin 3x}{x},&x\ne0\\ k,&x=0\end{cases}\ \text{sürekli}\iff k=\lim_{x\to0}\frac{\sin3x}{x}=3`
          ],
          'Parametreyi süreklilik eşitliğinden bul.',
          'f(x)=2x+k (x<1), f(x)=x² (x≥1) için sol limit 2+k; sağ limit 1.',
          '2+k=1 ⇒ k=−1.',
          'f(x)=ax+1 (x<2), f(x)=5 (x≥2) için a ne olmalı?',
          'a=2.',
          'Parametreyi bulduktan sonra üç değerin (sol limit, sağ limit, f(a)) gerçekten eşit olduğunu geri koyarak kontrol et.'
        ),
        section(
          'Ara Değer Teoremi ve kök varlığı',
          'Ara Değer Teoremi (ADT): f, kapalı [a, b] aralığında sürekliyse ve N sayısı f(a) ile f(b) arasında bir değerse, (a, b) aralığında f(c) = N olan en az bir c vardır. Sezgisi basittir: kalem kaldırılmadan çizilen bir eğri, bir yükseklikten diğerine giderken aradaki her yükseklikten geçmek zorundadır. En sık kullanılan sonucu kök varlığıdır: f(a) ve f(b) zıt işaretliyse (f(a)·f(b) < 0) arada en az bir kök vardır. Teorem kökün yerini ve sayısını söylemez; yalnız varlığını garanti eder. Teklik için ek bilgi gerekir, örneğin f’nin aralıkta kesin artan veya kesin azalan olması. Süreklilik şartı vazgeçilmezdir: 1/x için f(−1) = −1 ve f(1) = 1 zıt işaretli olduğu hâlde kök yoktur, çünkü x = 0’da süreksizlik vardır. Kökü yaklaşık bulmak için ikiye bölme yöntemi kullanılır: aralığın orta noktasında işarete bakılır ve işaret değişimi olan yarı seçilir; her adımda aralık yarıya iner. g(x) = f(x) − h(x) yazılarak f(x) = h(x) denklemlerine de uygulanır.',
          [
            R`f\in C[a,b],\ \ N\ \text{f(a) ile f(b) arasında}\ \Rightarrow\ \exists c\in(a,b):\ f(c)=N`,
            R`f\in C[a,b],\ f(a)\,f(b)<0\ \Rightarrow\ \exists c\in(a,b):\ f(c)=0;\qquad m=\tfrac{a+b}{2}\ \text{ile ikiye bölme}`
          ],
          'Kök çözmeden varlığını güvenceye al.',
          'f(x)=x³+x−1 için f(0)=−1, f(1)=1.',
          'İşaret değişimi ve süreklilik (0,1)’de kök verir.',
          'Ara Değer Teoremi kökün tek olduğunu söyler mi?',
          'Hayır; teklik için monotonluk gibi ek bilgi gerekir.',
          'Teoremi kullanmadan önce aralığın tamamında sürekliliği yaz; payda sıfırı veya sıçrama varsa gerekçe çöker.'
        ),
        section(
          'Parçalı fonksiyonda önce süreklilik, sonra türev',
          'Türevlenebilir bir fonksiyon süreklidir; tersi doğru değildir (|x| sürekli ama 0’da türevlenemez). Bu yüzden parçalı bir fonksiyonun birleşme noktasında türev araştırılırken sıra şudur: önce süreklilik, sonra eğimler. Süreklilik sağlanmıyorsa türev zaten yoktur ve eğim hesabına gerek kalmaz. Süreklilik varsa sol ve sağ türevler fark oranıyla tanımlanır: f′₋(a) soldan, f′₊(a) sağdan fark oranının limitidir. İkisi eşitse f′(a) vardır. Pratik kısayol: f, a’da sürekliyse ve parçaların türevlerinin a’daki tek taraflı limitleri varsa, sol ve sağ türevler bu limitlere eşittir. Ancak bu kısayol süreklilik sağlanmadan kullanılamaz; nokta değeri yanlışsa parçaların türevleri eşit görünse bile fark oranı sonsuza gider. İki parametreli sorularda süreklilik bir denklem, eğimlerin eşitliği ikinci denklemi verir. Sol ve sağ türevler sonlu ama farklıysa grafikte köşe noktası, sonsuz ise düşey teğet oluşur.',
          [
            R`f'_-(a)=\lim_{h\to0^-}\frac{f(a+h)-f(a)}h,\qquad f'_+(a)=\lim_{h\to0^+}\frac{f(a+h)-f(a)}h`,
            R`f\ a\text{’da türevli}\ \Rightarrow\ f\ a\text{’da sürekli};\qquad f'(a)\ \text{var}\iff f'_-(a)=f'_+(a)\in\mathbb{R}`
          ],
          'Değer koşulunu ve eğim koşulunu ayrı denklemler olarak yaz.',
          'x<0 için ax+b, x≥0 için x²+1 olsun. Süreklilik b=1 verir.',
          'Sol türev a, sağ türev 0; türev için a=0.',
          'b=1 ve a=2 seçilirse fonksiyon x=0’da nasıl davranır?',
          'Süreklidir ama türevlenemez (köşe).',
          'Birleşme noktasındaki türevi hesaplarken her iki tarafta da aynı f(a) değerini kullan.'
        )
      ],
      examples: [
        example('Bir deliği kapat', 'f(x)=(x²−9)/(x−3), x≠3 ve f(3)=k olsun. Süreklilik için k nedir?', ['x²−9=(x−3)(x+3) olarak çarpanlara ayrılır.', 'x≠3 için f(x)=x+3 olduğundan iki taraflı limit 6’dır.', 'Süreklilik limitin nokta değerine eşitliğini ister: k=6.', 'Yeni atama özgün bölümün tanımını genişleten parçalı fonksiyona aittir.'], 'k=6'),
        example('Kök aralığı', 'x³−2x−2=0 denkleminin (1,2)’de bir kökü olduğunu göster.', ['f(x)=x³−2x−2 polinomdur; [1,2] üzerinde süreklidir.', 'f(1)=1−2−2=−3, f(2)=8−4−2=2.', '0, −3 ile 2 arasında kalır. Ara Değer Teoremi bir c∈(1,2) için f(c)=0 verir.'], '(1,2) aralığında en az bir kök vardır.'),
        example('İki parametreli birleşme', 'x<0 için x²+ax+b, x≥0 için 3x+2 olan fonksiyon hangi a ve b ile 0’da türevlenebilir?', [
          'f(0)=2 ve sol limit b olduğundan süreklilik b=2 ister.',
          'Bu seçimle sol fark oranı h+a, sağ fark oranı 3 olur.',
          'h→0 iken oranları eşitle. a=3 elde edilir.'
        ], 'a=3, b=2 ve f′(0)=3')
      ],
      questions: [
        quiz('continuity-1', 'Sonlu limit 4 ve f(a)=7 ise hangisi doğrudur?', ['Süreklidir','Giderilebilir süreksizlik vardır','Sıçrama vardır','Limit yoktur'], 1, 'Limit var fakat değerle uyuşmuyor. f(a)=4 olarak değiştirilirse süreklilik sağlanır.'),
        quiz('continuity-2', 'Ara Değer Teoremi için temel varsayım hangisidir?', ['Fonksiyonun türevi pozitif olmalı','Uç değerler eşit olmalı','Kapalı aralıkta süreklilik','Fonksiyon çift olmalı'], 2, 'Teorem [a,b] boyunca süreklilik ister. Türevlenebilirlik, artış veya simetri şart değildir.'),
        quiz('continuity-3', 'Sürekli f için f(0)=−1, f(2)=3 ise ne kesin söylenir?', ['(0,2)’de en az bir kök vardır','Tek kök x=1’dir','Fonksiyon artandır','f′(1)=0'], 0, 'Ara Değer Teoremi yalnız en az bir kökün varlığını garanti eder; yer, teklik veya türev bilgisi vermez.'),
        quiz('continuity-4', 'x<0 için x+1, x≥0 için x+2 olan fonksiyon x=0’da türevlenebilir mi?', ['Evet, türev 1','Evet, türev 0','Hayır, süreksiz','Hayır, süreklidir ama köşesi var'], 2, 'İki parçanın eğimi 1 olsa da sol limit 1 ve f(0)=2 olduğundan süreklilik sağlanmaz.')
      ], checklist: ['Sürekliliğin üç koşulunu ayrı yazıyorum.', 'Sıçrama ile giderilebilir süreksizliği ayırıyorum.', 'Parçalı tanımda yönleri doğru seçiyorum.', 'Kök varlığını teklik iddiasından ayırıyorum.']
    },
    {
      id: 'derivative-basics', title: 'Türevin anlamı ve doğrusal yaklaşım', shortTitle: 'Türev temeli', description: 'Limitten anlık değişime, teğetten diferansiyele geç.', duration: 'Öneri: 120–150 dk',
      sections: [
        section(
          'Fark oranından türeve',
          'f’nin [a, a + h] aralığındaki ortalama değişim hızı [f(a + h) − f(a)]/h fark oranıdır; geometrik olarak grafiğin (a, f(a)) ve (a + h, f(a + h)) noktalarından geçen kesen doğrusunun eğimidir. h sıfıra yaklaştırıldıkça ikinci nokta birinciye kayar ve kesen doğru teğet doğruya dönüşür. Bu limit sonlu bir sayıysa f, a’da türevlenebilirdir ve bu sayı f′(a) türevidir: teğetin eğimi ve anlık değişim hızı. Aynı tanım x = a + h yazılarak f′(a) = lim[x→a] [f(x) − f(a)]/(x − a) biçiminde de kullanılır. Türev her noktada hesaplanınca yeni bir fonksiyon elde edilir: f′(x), dy/dx veya df/dx ile gösterilir. Konum fonksiyonunun türevi hız, hızın türevi ivmedir. Tanımla türev alırken h → 0 iken 0/0 belirsizliği oluşur; bu yüzden önce f(a + h) açılır, pay sadeleştirilir, h ortak çarpan olarak çıkarılıp sadeleştirilir ve ancak ondan sonra limit alınır. Köklü fonksiyonlarda eşlenik, kesirli fonksiyonlarda payda eşitleme kullanılır.',
          [
            R`f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}`,
            R`\underbrace{\frac{f(b)-f(a)}{b-a}}_{\text{ortalama hız (kesen eğimi)}}\ \xrightarrow{\ b\to a\ }\ \underbrace{f'(a)}_{\text{anlık hız (teğet eğimi)}}`
          ],
          'Fark oranında önce parantezleri aç, sonra h’yi sadeleştir.',
          'f(x)=x² için f(a+h)−f(a)=2ah+h².',
          'Oran 2a+h, limit 2a.',
          'f(x)=3x+1 için türev nedir?',
          '3.',
          'f(a+h) ifadesi f(a)+f(h) değildir; fonksiyonun bütün girdisini a+h ile değiştir.'
        ),
        section(
          'Tek taraflı türev ve süreklilik ilişkisi',
          'Türev bir iki taraflı limittir; bu yüzden soldan türev f′₋(a) ve sağdan türev f′₊(a) ayrı ayrı tanımlanır ve f′(a) ancak ikisi aynı sonlu değere eşitse vardır. Türevin olmadığı üç tipik geometrik durum vardır. Köşe noktası: iki tek taraflı türev sonlu ama farklıdır (|x|, x = 0’da −1 ve 1). Sivri uç: tek taraflı türevler zıt işaretli sonsuzlardır (x^(2/3), x = 0). Düşey teğet: fark oranı aynı işaretli sonsuza gider (x^(1/3), x = 0); grafik pürüzsüz görünse de teğet dikey olduğundan eğimi sonlu bir sayı değildir. Dördüncü durum süreksizliktir: türevlenebilir her fonksiyon süreklidir, bu yüzden sıçrama veya delik olan yerde türev yoktur. Tersi doğru değildir: süreklilik türevi garanti etmez. Mutlak değerli fonksiyonlarda kritik noktalar içerinin sıfır olduğu noktalardır; bu noktalarda tanım fark oranıyla sağdan ve soldan ayrı hesaplanır. x|x| gibi bazı ifadeler ise mutlak değer içermesine rağmen türevlenebilirdir.',
          [
            R`f'_-(a)=\lim_{h\to0^-}\frac{f(a+h)-f(a)}h,\quad f'_+(a)=\lim_{h\to0^+}\frac{f(a+h)-f(a)}h,\quad f'(a)\ \text{var}\iff f'_-(a)=f'_+(a)\in\mathbb R`,
            R`\text{türevli}\Rightarrow\text{sürekli};\qquad \text{köşe: }|x|,\quad \text{sivri uç: }x^{2/3},\quad \text{düşey teğet: }x^{1/3}`
          ],
          'Değer uyumunu kontrol et, ardından eğimleri karşılaştır.',
          'f(x)=|x| için sağda |h|/h=1, solda −1.',
          'İki yön türevi farklı; f′(0) yok.',
          'f(x)=x^(1/3) sıfırda sonlu türeve sahip mi?',
          'Hayır; fark oranı sınırsız büyür (düşey teğet).',
          'Grafiği pürüzsüz görünen her nokta türevli değildir; düşey teğette eğim sonlu değildir.'
        ),
        section(
          'Teğet ve normal doğruları',
          'f, a’da türevlenebilirse grafiğin (a, f(a)) noktasındaki teğet doğrusu bu noktadan geçen ve eğimi f′(a) olan doğrudur: y − f(a) = f′(a)(x − a). Normal doğru aynı noktada teğete dik olan doğrudur; dik doğruların eğimleri çarpımı −1 olduğundan f′(a) ≠ 0 ise normalin eğimi −1/f′(a)’dır. Özel durumlar: f′(a) = 0 ise teğet yataydır (y = f(a)) ve normal düşeydir (x = a); fark oranı sonsuza gidiyorsa teğet düşeydir (x = a) ve normal yataydır. Sorular üç tipte gelir. Nokta verilir: f(a) ve f′(a) hesaplanıp nokta–eğim denkleme yazılır. Eğim verilir (“y = 9x doğrusuna paralel teğet” gibi): f′(x) = 9 denklemi çözülerek değme noktaları bulunur; paralellik eşit eğim, diklik eğimler çarpımının −1 olması demektir. Eğrinin dışında bir nokta verilir: değme noktası bilinmeyen a olarak alınır, teğet denklemi a cinsinden yazılır ve dış noktanın bu doğruyu sağlaması koşulundan a bulunur.',
          [
            R`\text{teğet: }y-f(a)=f'(a)(x-a),\qquad \text{normal: }y-f(a)=-\frac{1}{f'(a)}(x-a)\quad(f'(a)\ne0)`,
            R`\text{paralel: }m_1=m_2,\qquad \text{dik: }m_1\,m_2=-1,\qquad f'(a)=0\Rightarrow\text{normal }x=a`
          ],
          'Doğrunun noktasını ve eğimini ayrı belirle.',
          'f(x)=x², a=1 için teğet y−1=2(x−1).',
          'Normal y−1=−(x−1)/2.',
          'f′(a)=0 olduğunda normal doğru nedir?',
          'x=a.',
          'Teğet denklemine f(a) yerine f′(a) yazma; biri yükseklik, diğeri eğimdir.'
        ),
        section(
          'Lineerleştirme ve diferansiyel',
          'Türevlenebilir bir fonksiyonun grafiği, a noktasına yeterince yakından bakıldığında teğet doğrusundan ayırt edilemez. Bu yüzden a yakınında f(x) ≈ L(x) = f(a) + f′(a)(x − a) yaklaşımı yapılır; L’ye f’nin a’daki lineerleştirmesi denir. Kullanım amacı, hesaplanması zor bir değeri (√4,04, sin 31°, ∛8,24) hesaplanması kolay bir dayanak noktası yardımıyla yaklaşık bulmaktır. Diferansiyel dilinde girdi değişimi dx olduğunda doğrusal tahmini çıktı değişimi dy = f′(x) dx’tir. Gerçek değişim Δy = f(a + dx) − f(a) ile dy genellikle eşit değildir; fark, dx küçüldükçe dx’ten bile daha hızlı küçülür. Hata, fonksiyonun eğriliğine bağlıdır: konkav yukarı (f″ > 0) fonksiyonlarda teğet grafiğin altında kaldığından L, gerçek değeri biraz eksik tahmin eder; konkav aşağıda fazla tahmin eder. Diferansiyel ölçüm hatası analizinde de kullanılır: ölçülen büyüklükteki dx hatası sonuca yaklaşık dy kadar yansır; dy/y oranı göreli hatadır. Trigonometrik yaklaşımlarda dx mutlaka radyana çevrilir.',
          [
            R`L(x)=f(a)+f'(a)(x-a),\qquad f(x)\approx L(x)\ \ (x\approx a)`,
            R`dy=f'(x)\,dx,\qquad \Delta y=f(x+dx)-f(x)\approx dy,\qquad \text{göreli hata}\approx\frac{dy}{y}`
          ],
          'Hesabı kolay bir dayanak noktası seç ve küçük farkı kullan.',
          '√4,04 için a=4, f′(4)=1/4, dx=0,04.',
          'dy=0,01; √4,04≈2,01.',
          '√9,06 için a=9 dayanağıyla doğrusal yaklaşım nedir?',
          '3,01.',
          'dy ile gerçek Δy’yi özdeş sanma; doğrusal tahminin büyük aralıklarda bozulabileceğini unutma.'
        ),
        section(
          'Bir fonksiyon olarak türev: f ve f′ grafik ilişkisi',
          'Türev yalnızca tek bir x = a noktasındaki sayısal eğim değildir; tanım kümesinin türevlenebilir her x noktasına teğet eğimini f′(x) olarak atayan yeni bir fonksiyondur. f′ grafiğini okurken f′’nin yüksekliği değil işareti f’nin yönünü belirler: f′(x) > 0 iken f artar, f′(x) < 0 iken f azalır, f′(x) = 0 iken f’nin teğeti yataydır. f grafiğindeki köşe, sivri uç, düşey teğet ve süreksizlik noktaları f′’nin tanım kümesinin dışında kalır; f′’nin kendi artış/azalışı ise f″ işaretini yani f’nin konkavlığını gösterir.',
          [
            R`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h},\qquad D_{f'}\subseteq D_f`,
            R`f'(x)>0\Rightarrow f\text{ artan},\qquad f'(x)<0\Rightarrow f\text{ azalan},\qquad f'(x)\text{ artan}\Rightarrow f''(x)>0\text{ (yukarı konkav)}`
          ],
          'Eğim değerini yükseklikle karıştırmadan f ile f′ grafiklerini eşle.',
          'f′ grafiği x ekseninin üstündeyse (f′ > 0) f’nin kendisi negatif olsa bile f artmaktadır.',
          'f′ grafiği c noktasında ekseni (+)’dan (−)’ya keserse f bu c’de yerel maksimum yapar.',
          'f′ grafiği bir aralıkta azalıyorsa f kesinlikle azalıyor mudur?',
          'Hayır. f′ > 0 kalırken azalıyorsa (ör. 5’ten 2’ye düşüyorsa) f hâlâ artmaktadır, yalnız daha yavaş artar (aşağı konkavdır).',
          'Sınavda verilen grafiğin f mi yoksa f′ mü olduğunu en başta yuvarlak içine al; f′ grafiğinin tepe noktası f’nin bükümüne denk gelir.'
        ),
        section(
          'Bir aralık üzerinde türev ve artan–azalan fonksiyonlara giriş',
          'Bir fonksiyon açık (a,b) aralığının her iç noktasında sonlu türeve sahipse (a,b) üzerinde türevlenebilirdir; kapalı [a,b] aralığında türevlenebilirlik için ayrıca sol uçta sağ türev f′_+(a) ve sağ uçta sol türev f′_−(b) sonlu olmalıdır. YTÜ MAT1001 Bologna 7. haftasında kurulduğu üzere, bir aralık boyunca f′(x) > 0 olması fonksiyonun o aralıkta kesin arttığını, f′(x) < 0 olması kesin azaldığını gösterir; f′ işaretinin değiştiği sürekli noktalar artanlık ile azalanlık arasındaki geçiş sınırlarıdır.',
          [
            R`f\text{, }[a,b]\text{ üzerinde türevlenebilir}\ \Longleftrightarrow\ f'(x)\in\mathbb R\ \forall x\in(a,b)\ \text{ve}\ f'_+(a),f'_-(b)\in\mathbb R`,
            R`\forall x\in I,\ f'(x)>0\ \Longrightarrow\ f\text{ üzerinde }I\text{ kesin artan};\qquad f'(x)<0\ \Longrightarrow\ f\text{ kesin azalan}`
          ],
          'Aralık boyunca türevlenebilirliği ve f′ işaret bölgelerini kur.',
          'f(x) = x² − 4x için f′(x) = 2x − 4. x < 2 için f′ < 0 (azalan), x > 2 için f′ > 0 (artan).',
          'f′ işaretinin değiştiği yerleri belirlerken payda sıfırı veya köşeler gibi türevsiz noktaları da aralık sınırına yaz.',
          'f(x) = √(x) fonksiyonu [0,4] kapalı aralığında türevlenebilir midir?',
          'Hayır. (0,4)’te türev vardır fakat x = 0’da sağ türev lim[h→0⁺] √h/h = +∞ sonlu olmadığı için 0’da türevlenemez.',
          'Kapalı aralık [a,b] üzerinde türevlenebilirlik uç noktalarda da sonlu tek taraflı türev gerektirir.'
        )
      ],
      examples: [
        example('Tanımdan türev', 'f(x)=1/x için a≠0 noktasında türevi tanımdan bul.', ['Fark oranını [1/(a+h)−1/a]/h olarak yaz; a+h≠0 olacak kadar küçük h seç.', 'Payı ortak paydada birleştir: [−h/(a(a+h))]/h.', 'h≠0 için sadeleştir: −1/[a(a+h)].', 'h→0 limitinde payda a²≠0 olur.'], 'f′(a)=−1/a²'),
        example('Teğet ve küçük değişim', 'f(x)=x² için a=3 teğetini ve 3,02² için doğrusal tahmini bul.', ['f(3)=9 ve f′(x)=2x olduğundan f′(3)=6.', 'Teğet y−9=6(x−3), yani y=6x−9.', 'dx=0,02 için dy=6·0,02=0,12; tahmin 9,12.', 'Gerçek değer 9,1204’tür; atlanan ikinci dereceden terim (0,02)²=0,0004.'], 'Teğet y=6x−9; 3,02²≈9,12'),
        example('f′ işaretinden f yönünü okuma', 'Sürekli f için f′(x) = (x+2)(x−3) ise f nerede artar ve nerede azalır?', ['f′(x) = 0 denklemini çözerek kritik kökleri x = −2 ve x = 3 olarak belirle.', 'x < −2 için (−)(−) = + olduğundan f artan; −2 < x < 3 için (+)(−) = − olduğundan f azalandır.', 'x > 3 için (+)(+) = + olduğundan f yeniden artar.', 'Süreklilik nedeniyle uç noktalar kapalı eklenir: (−∞, −2] ve [3, ∞) artan, [−2, 3] azalandır.'], 'Artan: (−∞,−2], [3,∞); Azalan: [−2,3]', R`f'(x)=(x+2)(x-3)\ \Longrightarrow\ f'>0\text{ on }(-\infty,-2)\cup(3,\infty),\quad f'<0\text{ on }(-2,3)`),
        example('Bir aralıkta türev ve yatay teğet', 'f(x) = x³ − 6x² + 9x + 1 eğrisinin yatay teğetli noktalarını ve artış aralıklarını bul.', ['Polinom tüm ℝ’de türevlenebilirdir; türevi al ve çarpanlarına ayır: f′(x) = 3(x−1)(x−3).', 'Yatay teğetler f′(x) = 0 kökleri olan x = 1 ve x = 3 noktalarındadır.', 'Özgün fonksiyonda yükseklikleri hesapla: f(1) = 5 ve f(3) = 1; noktalar (1,5) ve (3,1) olur.', 'f′ işaret tablosu (+, −, +) verdiğinden f, (−∞,1] ve [3,∞) aralıklarında artan, [1,3] aralığında azalandır.'], 'Yatay teğetler (1,5) ve (3,1); artan (−∞,1] ve [3,∞)', R`f'(x)=3(x-1)(x-3)=0\ \Longrightarrow\ (1,5)\text{ ve }(3,1)\text{ yatay teğet}`)
      ],
      questions: [
        quiz('derivative-basics-1', 'Bir iç noktada türevlenebilirlik neyi kesin gerektirir?', ['Türevin pozitif olmasını','Sürekliliği','Yerel maksimumu','İkinci türevin varlığını'], 1, 'Türevlenebilirlik sürekliliği gerektirir. Türevin işareti veya ikinci türevin varlığı ayrıca belirlenir.'),
        quiz('derivative-basics-2', 'y=x² eğrisinin x=2 noktasındaki teğeti nedir?', ['y=4x−4','y=2x','y=4x+4','y=−x/4'], 0, 'Nokta (2,4), eğim 4’tür. y−4=4(x−2) denklemi y=4x−4 verir.'),
        quiz('derivative-basics-3', '|x| fonksiyonunun 0’daki türevi için hangisi doğrudur?', ['0','1','−1','Sağ ve sol eğimler farklı olduğundan yoktur'], 3, 'Sağ fark oranı 1, sol fark oranı −1’dir. Süreklilik var olsa da sonlu ortak türev yoktur.'),
        quiz('derivative-basics-4', 'Bir aralık boyunca f′(x) > 0 iken f′ grafiği azalıyorsa f hakkında ne doğrudur?', ['f azalmaktadır', 'f artmaktadır ama artış hızı yavaşlar', 'f’nin maksimumu vardır', 'f sabittir'], 1, 'f’nin artış veya azalışını f′’nin işareti belirler. f′ > 0 olduğu için f artmaya devam eder; f′’nin azalması sadece eğimin küçüldüğünü (aşağı konkavlık) gösterir.'),
        quiz('derivative-basics-5', 'f(x) = x³ − 3x fonksiyonu hangi aralıkta kesin azalandır?', ['(−∞, −1)', '(1, ∞)', '(−1, 1)', 'Hiçbir yerde'], 2, 'f′(x) = 3(x²−1). −1 < x < 1 aralığında f′ < 0 olduğu için f bu aralıkta azalır.')
      ], checklist: ['Türevi fark oranı limitiyle açıklıyorum.', 'f ve f′ grafiklerinin anlamlarını ayırıyorum.', 'Süreklilik ile türevlenebilirliği ayırıyorum.', 'Teğet ve normalin özel yatay/düşey durumlarını biliyorum.', 'Doğrusal tahmini gerçek değişimden ayırıyorum.']
    },
    {
      id: 'derivative-rules', title: 'Türev kuralları ve kapalı türev', shortTitle: 'Türev kuralları', description: 'Toplam, çarpım, bölüm ve zinciri doğru sırayla uygula.', duration: 'Öneri: 150–180 dk',
      sections: [
        section(
          'Temel kurallar ve yüksek mertebe',
          'Türevi her seferinde tanımdan almak yerine tanımdan kanıtlanmış kurallar kullanılır. Sabitin türevi sıfırdır, çünkü sabit fonksiyonun grafiği yataydır. Sabit çarpan dışarı alınır: (c·f)′ = c·f′. Toplam ve fark terim terim türevlenir: (f ± g)′ = f′ ± g′. Kuvvet kuralı (xⁿ)′ = n·xⁿ⁻¹ yalnız pozitif tam sayılar için değil, her reel n için geçerlidir; bunun için önce kökler ve kesirler üslü biçime çevrilir: √x = x^(1/2), 1/x³ = x⁻³, 1/∛x = x^(−1/3). Tanım kümesine dikkat edilmelidir: √x’in türevi 1/(2√x) yalnız x > 0’da geçerlidir, x = 0’da teğet düşeydir. Türevin türevi ikinci türevdir: f″ = (f′)′. Aynı işlem sürdürülerek f‴, f⁽⁴⁾, …, f⁽ⁿ⁾ elde edilir; Leibniz gösteriminde d²y/dx², dⁿy/dxⁿ yazılır. İkinci türev eğimin değişim hızıdır: konumun ikinci türevi ivme, grafiğin ikinci türevi ise konkavlıktır. n. dereceden bir polinomun (n + 1). türevi sıfırdır.',
          [
            R`(c)'=0,\quad (x^n)'=nx^{n-1}\ (n\in\mathbb R),\quad (af+bg)'=af'+bg'`,
            R`f''=(f')',\quad f^{(n)}=\big(f^{(n-1)}\big)',\qquad \frac{d^2y}{dx^2}=\frac{d}{dx}\Big(\frac{dy}{dx}\Big)`
          ],
          'Terimlerin katsayılarını ve kuvvetlerini ayır.',
          'f(x)=3x⁴−2x+5 için f′(x)=12x³−2.',
          'f″(x)=36x².',
          'f(x)=x⁻² için türev ve geçerli bölge nedir?',
          'f′(x)=−2/x³, x≠0.',
          'Kesirli kuvvetlerde tanım kümesini kontrol et; √x’in türev formülü 1/(2√x) yalnız x>0 için geçerlidir.'
        ),
        section(
          'Çarpım ve bölüm kuralı',
          'İki fonksiyonun çarpımının türevi, türevlerin çarpımı değildir. Çarpım kuralı (uv)′ = u′v + uv′ der: her çarpan sırayla türevlenir, diğeri olduğu gibi bırakılır ve iki terim toplanır. Geometrik sezgi bir dikdörtgenin alanıdır: kenarlar u ve v biraz değişince alan iki şeritle (v·du ve u·dv) büyür; köşedeki küçük du·dv parçası limitte kaybolur. Üç çarpan için kural genişler: (uvw)′ = u′vw + uv′w + uvw′. Bölüm kuralı (u/v)′ = (u′v − uv′)/v² der; v ≠ 0 olan yerlerde geçerlidir. Burada sıra önemlidir: payda önce payın türevi çarpı payda gelir, eksi işaretinden sonra pay çarpı paydanın türevi gelir. Payda paydanın kendisinin karesidir, türevinin karesi değildir. Pay sabitse bölüm kuralı yerine negatif üs ve zincir kuralı daha hızlıdır: (c/v)′ = −c·v′/v². Bölüm kuralıyla tan x ve sec x türevleri kanıtlanır. Sonucu sadeleştirmek, özellikle türevin işaretinin inceleneceği sorularda zorunludur.',
          [
            R`(uv)'=u'v+uv',\qquad (uvw)'=u'vw+uv'w+uvw'`,
            R`\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}\quad(v\ne0),\qquad \left(\frac cv\right)'=-\frac{c\,v'}{v^2}`
          ],
          'u, v ve türevlerini ayrı yaz.',
          'y=(x²+1)/(x−1) için u′=2x, v′=1.',
          'y′=(x²−2x−1)/(x−1)².',
          '(x·sin x)′ nedir?',
          'sin x+x cos x.',
          'Bölüm kuralında paydanın türevinin karesini değil, paydanın kendisinin karesini kullan.'
        ),
        section(
          'Zincir kuralı: katmanları açma',
          'Bileşik fonksiyon y = f(g(x)) bir iç fonksiyon u = g(x) ve bir dış fonksiyon y = f(u)’dan oluşur. Zincir kuralı der ki: bileşkenin türevi, dış fonksiyonun türevinin iç fonksiyonda değerlendirilmesi ile iç fonksiyonun türevinin çarpımıdır: (f∘g)′(x) = f′(g(x))·g′(x). Leibniz gösteriminde bu dy/dx = (dy/du)·(du/dx) biçimini alır ve “oranların çarpımı” olarak sezilir: x biraz değişince u, g′ katı kadar; u değişince y, f′ katı kadar değişir. Uygulama sırası dıştan içe doğrudur: en dıştaki işlemi bul, içindekine dokunmadan onun türevini yaz, sonra bir katman içeri gir ve iç türevi çarpan olarak ekle; katman kalmayana kadar sürdür. Her katman sonuca bir çarpan ekler. Genel kuvvet kuralı (uⁿ)′ = n·uⁿ⁻¹·u′, zincir kuralının en sık görülen biçimidir. sin(x²) ile sin²x farklı katman düzenleridir: ilkinde dış katman sin, ikincisinde kare alma işlemidir. En sık hata, en içteki türevi unutmaktır.',
          [
            R`\frac{d}{dx}f(g(x))=f'(g(x))\,g'(x),\qquad \frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}`,
            R`(u^n)'=n\,u^{n-1}u',\qquad \frac{d}{dx}f\big(g(h(x))\big)=f'\big(g(h(x))\big)\cdot g'(h(x))\cdot h'(x)`
          ],
          'Dış ve iç fonksiyonları isimlendir.',
          'y=(3x²+1)⁵ için dış işlem beşinci kuvvet, iç ifade u=3x²+1.',
          'y′=30x(3x²+1)⁴.',
          'y=√(1+x²) türevi nedir?',
          'x/√(1+x²).',
          'f′(g(x)) ifadesini f′(x) ile değiştirme; türevlenen dış fonksiyon hâlâ iç girdide değerlendirilir.'
        ),
        section(
          'Trigonometrik türevler',
          'sin x’in türevi cos x’tir; bu sonuç fark oranında sin(x + h) toplam formülüyle açılıp sin h/h → 1 ve (cos h − 1)/h → 0 limitleri kullanılarak elde edilir. Bu limitler yalnız radyanda geçerli olduğu için trigonometrik türev formülleri de yalnız radyanda doğrudur. cos x’in türevi −sin x’tir. Diğer dört fonksiyonun türevi bölüm kuralıyla bulunur: tan x = sin x/cos x’ten (tan x)′ = sec²x = 1 + tan²x; (cot x)′ = −csc²x; (sec x)′ = sec x·tan x; (csc x)′ = −csc x·cot x. Hatırlama kuralı: “co” ile başlayan fonksiyonların (cos, cot, csc) türevlerinde eksi işareti vardır. Formüller fonksiyonların tanımlı olduğu yerlerde geçerlidir; tan ve sec için cos x ≠ 0, cot ve csc için sin x ≠ 0 olmalıdır. İçeride x yerine bir u(x) varsa zincir kuralı gereği her formüle u′ çarpanı eklenir. Türevler periyodiktir: sin x’in türevleri sin → cos → −sin → −cos → sin döngüsüyle 4 adımda başa döner; bu yüzden yüksek mertebe türevlerde n’nin 4’e göre kalanı yeterlidir.',
          [
            R`(\sin x)'=\cos x,\quad (\cos x)'=-\sin x,\quad (\tan x)'=\sec^2x,\quad (\cot x)'=-\csc^2x`,
            R`(\sec x)'=\sec x\tan x,\quad (\csc x)'=-\csc x\cot x,\qquad (\sin u)'=u'\cos u`
          ],
          'Temel trigonometrik türevi zincirle birleştir.',
          'y=cos(2x²) için y′=−4x sin(2x²).',
          'tan(3x) için 3sec²(3x).',
          'sin²x ifadesinin türevi nedir?',
          '2sin x cos x.',
          'sin²x ile sin(x²) farklı bileşkelerdir; türevleri de farklıdır.'
        ),
        section(
          'Kapalı fonksiyonlarda türev',
          'x² + y² = 25 veya x³ + y³ = 6xy gibi bazı eğriler y = f(x) biçiminde açıkça yazılamaz ya da yazmak zordur. Yine de eğrinin her küçük parçasında y, x’in bir fonksiyonu gibi davranır. Kapalı türevde y = y(x) kabul edilir ve denklemin iki tarafı x’e göre türevlenir. x içeren terimler her zamanki gibi türevlenir; y içeren terimler zincir kuralı gereği y′ çarpanı alır: (y²)′ = 2y·y′, (sin y)′ = cos y·y′. x ve y’nin çarpımında çarpım kuralı uygulanır: (xy)′ = y + x·y′. Türevden sonra denklem y′ içeren terimler bir tarafta toplanarak y′ için çözülür. Sonuç genellikle hem x’e hem y’ye bağlıdır; bir noktadaki eğim için o noktanın iki koordinatı birden yerine konur ve noktanın eğri üzerinde olduğu kontrol edilir. y′’nin paydası sıfır olan noktalarda (pay sıfır değilse) teğet düşeydir; pay sıfır, payda sıfır değilse teğet yataydır. Kapalı türev ters fonksiyonların türevlerini bulmanın da yoludur.',
          [
            R`\frac{d}{dx}\big[g(y)\big]=g'(y)\,y',\qquad \frac{d}{dx}(xy)=y+xy'`,
            R`F(x,y)=0\ \Rightarrow\ y'=\frac{\text{(y′ içermeyen terimler)}}{\text{(y′ katsayısı)}},\qquad \text{payda}=0\Rightarrow\text{düşey teğet}`
          ],
          'y’nin sabit değil x’e bağlı olduğunu görünür kıl.',
          'x²+y²=25 için 2x+2yy′=0.',
          '(3,4) noktasında y′=−3/4.',
          'xy+y²=3 denkleminde y′ nedir?',
          'y′=−y/(x+2y).',
          'xy çarpımının türevi yalnız xy′ değildir; x’in türevi de y terimini üretir.'
        ),
        section(
          'Kapalı türevde ikinci türev',
          'Kapalı denklemden y′ bulunduktan sonra y″ istenebilir. y′ ifadesi hem x hem y içerdiği için bir kez daha x’e göre türevlenirken y yine x’in fonksiyonu sayılır ve y′ çarpanı üretir. İki yol vardır. Birinci yol: y′ = (…)/(…) ifadesini bölüm kuralıyla türevlemek; ortaya y′ içeren terimler çıkar ve bunların yerine ilk türev ifadesi konur. İkinci yol: ilk türev denklemini (örneğin x + y·y′ = 0) bölmeden önceki hâliyle bir kez daha türevlemek; bu genellikle daha kısadır. yy′ gibi bir çarpımın türevi (y′)² + y·y″ olur: y′’nin kendisi de bir fonksiyondur. Son adımda orijinal eğri denklemi kullanılarak sonuç sadeleştirilebilir; örneğin çemberde x² + y² yerine r² yazılır ve y″ = −r²/y³ gibi kısa bir biçim çıkar. Bir noktadaki y″ değeri isteniyorsa önce o noktadaki y′ sayısal olarak bulunur, sonra y″ denkleminde yerine konur. y″’nin işareti eğrinin o noktadaki konkavlığını gösterir. y = 0 gibi y′’nin tanımsız olduğu noktalar ayrıca incelenir.',
          [
            R`x^2+y^2=r^2\ \Rightarrow\ x+yy'=0\ \Rightarrow\ 1+(y')^2+yy''=0`,
            R`y''=-\frac{1+(y')^2}{y}=-\frac{y^2+x^2}{y^3}=-\frac{r^2}{y^3}\qquad(y\ne0)`
          ],
          'İlk türev denkleminden bir kez daha türev al.',
          'x+yy′=0 ⇒ 1+(y′)²+yy″=0.',
          '(0,5)’te y″=−1/5.',
          '(0,−5) noktasında y″ kaçtır?',
          '1/5.',
          'yy′ türevinde (y′)² terimini unutma.'
        ),
        section(
          'Yüksek mertebe türevler ve Leibniz kuralı',
          'Bazı fonksiyonların n. türevi için genel bir formül bulunabilir. Yöntem, ilk birkaç türevi hesaplayıp katsayılarda, üslerde ve işaretlerde örüntü aramak ve sonra bu örüntüyü genel n için yazmaktır. Temel kalıplar ezberlenmelidir: (eᵃˣ)⁽ⁿ⁾ = aⁿeᵃˣ; (sin ax)⁽ⁿ⁾ = aⁿ·sin(ax + nπ/2); (1/(x + a))⁽ⁿ⁾ = (−1)ⁿ·n!/(x + a)ⁿ⁺¹; (ln x)⁽ⁿ⁾ = (−1)ⁿ⁻¹(n − 1)!/xⁿ. Faktöriyel genellikle üslerin art arda öne inmesinden, (−1)ⁿ ise işaretin her adımda değişmesinden doğar. Rasyonel fonksiyonlarda önce basit kesirlere ayırmak bu kalıpları kullanmayı sağlar. İki fonksiyonun çarpımının n. türevi için Leibniz kuralı kullanılır: (uv)⁽ⁿ⁾, binom açılımındaki katsayılarla Σ C(n, k)·u⁽ᵏ⁾·v⁽ⁿ⁻ᵏ⁾ toplamıdır. Çarpanlardan biri polinomsa onun yüksek türevleri sıfır olur ve toplam birkaç terime iner; bu durumda Leibniz kuralı çarpım kuralını n kez uygulamaktan çok daha hızlıdır.',
          [
            R`(e^{ax})^{(n)}=a^ne^{ax},\quad (\sin ax)^{(n)}=a^n\sin\!\Big(ax+\frac{n\pi}{2}\Big),\quad \Big(\frac{1}{x+a}\Big)^{(n)}=\frac{(-1)^n\,n!}{(x+a)^{n+1}}`,
            R`(uv)^{(n)}=\sum_{k=0}^{n}\binom{n}{k}u^{(k)}v^{(n-k)}=u^{(n)}v+n\,u^{(n-1)}v'+\binom n2u^{(n-2)}v''+\cdots+uv^{(n)}`
          ],
          'İlk türevlerden örüntüyü çıkar ve genel formülü doğrula.',
          'f(x)=1/x için f′=−1/x², f″=2/x³, f‴=−6/x⁴.',
          'f⁽ⁿ⁾(x)=(−1)ⁿn!/xⁿ⁺¹.',
          '(x²eˣ)⁽¹⁰⁾ kaç terimlidir?',
          'Üç; x²’nin üçüncü ve sonraki türevleri sıfırdır.',
          'Leibniz kuralında polinom çarpanının türevlerinin kaç adımda sıfırlandığına bak; gereksiz terim yazma.'
        )
      ],
      examples: [
        example('Çarpım içinde zincir', 'y=x²sin(3x) fonksiyonunun türevini bul.', ['u=x², v=sin(3x) seç; u′=2x.', 'Zincir kuralıyla v′=3cos(3x).', 'Çarpım kuralı u′v+uv′ uygula.', 'İki terimin farklı kaynaklardan geldiğini kontrol et; birini atlama.'], 'y′=2x sin(3x)+3x² cos(3x)'),
        example('Kapalı eğrinin teğeti', 'x²+xy+y²=7 eğrisinin (1,2) noktasındaki teğetini bul.', ['Noktayı doğrula: 1+2+4=7.', 'Türev al: 2x+y+xy′+2yy′=0.', 'y′(x+2y)=−(2x+y); (1,2)’de y′=−4/5.', 'Nokta-eğim denklemine yerleştir: y−2=−(4/5)(x−1).'], 'y−2=−(4/5)(x−1)'),
        example('Zincir ve çarpım aynı ifadede', 'f(x)=(1+x²)³ cos(2x) fonksiyonunun türevini bul.', [
          'İlk çarpanın dış türevi 3(1+x²)². İç türev 2x ile çarpınca 6x(1+x²)² olur.',
          'cos(2x) türevi −2 sin(2x) olur. İç türevden 2 gelir.',
          'Çarpım kuralında ilk türevi cos(2x) ile, ikinci türevi (1+x²)³ ile çarp ve topla.'
        ], 'f′(x)=6x(1+x²)² cos(2x)−2(1+x²)³ sin(2x)')
      ],
      questions: [
        quiz('derivative-rules-1', '((x²+1)³)′ hangisidir?', ['3(x²+1)²','6x(x²+1)²','6x(x²+1)³','(2x)³'], 1, 'Dış kuvvetten 3(x²+1)², iç türevden 2x gelir; çarpımları 6x(x²+1)².'),
        quiz('derivative-rules-2', 'x≠1 için (x/(x−1))′ nedir?', ['1','1/(x−1)²','−1/(x−1)²','x/(x−1)²'], 2, 'Pay (x−1)·1−x·1=−1, payda (x−1)² olur.'),
        quiz('derivative-rules-3', 'x²+y²=25 eğrisinin (3,4) noktasında y′ kaçtır?', ['−3/4','3/4','−4/3','0'], 0, '2x+2yy′=0 denkleminden y′=−x/y. y=4 sıfır olmadığından bölme geçerlidir.'),
        quiz('derivative-rules-4', 'y, x’e bağlıysa (yy′)′ hangisidir?', ['yy″','(y′)²+yy″','2yy′','y′y″'], 1, 'Çarpım kuralı ilk çarpanı türevleyince (y′)², ikinci çarpanı türevleyince yy″ verir.')
      ], checklist: ['Çarpım ve bölümü ayrı kurallarla türevliyorum.', 'Zincirde her iç türevi çarpıyorum.', 'Trigonometrik türevde radyan ve tanım kümesini koruyorum.', 'Kapalı türevde y′ çarpanlarını unutmuyorum.', 'İkinci türevi ilk türevin türevi olarak hesaplıyorum.']
    },
    {
      id: 'transcendentals', title: 'Üstel, logaritmik ve ters fonksiyonlar', shortTitle: 'Transandant', description: 'Yeni fonksiyon ailelerini tanım kümeleri ve türevleriyle öğren.', duration: 'Öneri: 180–210 dk',
      sections: [
        section(
          'Ters fonksiyonun türevi',
          'f bir aralıkta bire bir ve türevlenebilirse tersi g = f⁻¹ vardır. f(g(x)) = x özdeşliğinin iki tarafı zincir kuralıyla türevlenirse f′(g(x))·g′(x) = 1 çıkar; buradan g′(x) = 1/f′(g(x)). Nokta diliyle: f(a) = b ve f′(a) ≠ 0 ise (f⁻¹)′(b) = 1/f′(a). Kritik ayrıntı noktaların yer değiştirmesidir: tersin b’deki türevi istendiğinde f′ b’de değil, f(a) = b olan a’da hesaplanır. Bu yüzden ilk iş, f(a) = b denklemini çözüp a’yı bulmaktır; bu denklem genellikle deneme ile (a = 0, 1, −1 gibi) çözülecek biçimde verilir. Geometrik anlamı: f ve f⁻¹ grafikleri y = x doğrusuna göre simetriktir; (a, b) noktasındaki teğet yansıtılınca (b, a) noktasındaki teğet olur ve eğim m’den 1/m’ye döner. f′(a) = 0 ise f’nin teğeti yataydır, yansıması düşeydir ve f⁻¹ o noktada türevlenemez. Bu kural ln x, √x ve ters trigonometrik fonksiyonların türevlerini kanıtlamanın ortak yoludur.',
          [
            R`(f^{-1})'(b)=\frac{1}{f'(a)}\qquad\text{burada }f(a)=b,\ f'(a)\ne0`,
            R`f(g(x))=x\ \Rightarrow\ f'(g(x))\,g'(x)=1\ \Rightarrow\ g'(x)=\frac{1}{f'(g(x))}`
          ],
          'Tersin girdisine karşılık gelen asıl girdiyi bul.',
          'f(x)=x³+x için f(1)=2, f′(1)=4.',
          '(f⁻¹)′(2)=1/4.',
          'f(3)=7 ve f′(3)=5 ise (f⁻¹)′(7) kaçtır?',
          '1/5.',
          'f⁻¹ türevi ile 1/f türevi farklıdır; ters fonksiyon karşılık gelen girdileri değiştirir.'
        ),
        section(
          'Üstel ve logaritmik özellikler',
          'a > 0, a ≠ 1 için üstel fonksiyon aˣ her reel x’te tanımlı ve daima pozitiftir; a > 1 ise artan, 0 < a < 1 ise azalandır. Tersi logaritma logₐx’tir ve yalnız x > 0 için tanımlıdır: y = logₐx ⇔ aʸ = x. Özel taban e = lim (1 + 1/n)ⁿ ≈ 2,718’dir; eˣ’in tersi doğal logaritma ln x’tir. e’nin özel olmasının nedeni, eˣ’in türevinin kendisine eşit olduğu tek üstel fonksiyon olmasıdır. Üs kuralları aˣ·aʸ = aˣ⁺ʸ, (aˣ)ʸ = aˣʸ; logaritma kuralları ln(uv) = ln u + ln v, ln(u/v) = ln u − ln v, ln(uʳ) = r ln u (u, v > 0) biçimindedir. Toplamın logaritması için kural yoktur. Taban değiştirme logₐx = ln x/ln a ve aˣ = e^(x ln a) eşitlikleri her tabanı e’ye indirir; türev formülleri buradan çıkar: (aˣ)′ = aˣ ln a, (logₐx)′ = 1/(x ln a). İç fonksiyon varsa zincir kuralı uygulanır. Karmaşık logaritmik ifadelerde türevden önce logaritma kurallarıyla ifadeyi toplamlara ayırmak işi kısaltır.',
          [
            R`(e^x)'=e^x,\quad (a^x)'=a^x\ln a,\quad (\ln x)'=\frac1x\ (x>0),\quad (\ln|x|)'=\frac1x\ (x\ne0),\quad (\log_a x)'=\frac{1}{x\ln a}`,
            R`\ln(uv)=\ln u+\ln v,\quad \ln\frac uv=\ln u-\ln v,\quad \ln u^r=r\ln u,\quad \log_ax=\frac{\ln x}{\ln a},\quad a^x=e^{x\ln a}`
          ],
          'Tabanı sabit tut ve iç fonksiyon varsa zincir ekle.',
          'y=e^(x²) için y′=2xe^(x²).',
          'y=ln(3x−1) için x>1/3 ve y′=3/(3x−1).',
          'ln(x²+1) türevi ve tanım kümesi nedir?',
          '2x/(x²+1); tanım kümesi ℝ.',
          'ln(x²)=2ln|x|, x≠0 biçimindedir; 2ln x yazmak negatif x değerlerini kaybettirir.'
        ),
        section(
          'Logaritmik türev alma',
          'Logaritmik türev, çok sayıda çarpan, bölüm ve kuvvet içeren ifadelerde ya da hem tabanı hem üssü değişken olan u(x)^v(x) biçimindeki ifadelerde kullanılır. Yöntem üç adımdır: (1) y = f(x) eşitliğinin iki tarafının logaritmasını al (y > 0 ise ln y; işaret değişebiliyorsa ln|y|); (2) logaritma kurallarıyla sağ tarafı toplamlara ayır; (3) iki tarafı x’e göre türevle. Sol taraf zincir kuralıyla y′/y olur. Son adımda y′ = y·(…) yazılarak orijinal y yerine konur; bu adım unutulursa bulunan şey y′ değil y′/y olur. Değişken üslü ifadelerde ne kuvvet kuralı (xⁿ)′ = nxⁿ⁻¹ (üs sabit olmalı) ne de üstel kural (aˣ)′ = aˣ ln a (taban sabit olmalı) tek başına geçerlidir; xˣ’in türevi ikisinin toplamıdır: xˣ(ln x + 1). Alternatif olarak u^v = e^(v ln u) yazılıp zincir kuralı uygulanabilir; sonuç aynıdır. Reel analizde u(x) > 0 koşulu korunur. Aynı fikir 1^∞, 0⁰, ∞⁰ belirsizliklerinin limitinde de kullanılır.',
          [
            R`\ln|y|=\ln|f(x)|\ \Rightarrow\ \frac{y'}{y}=\frac{d}{dx}\ln|f(x)|\ \Rightarrow\ y'=y\cdot\frac{d}{dx}\ln|f(x)|`,
            R`y=u^{v}=e^{v\ln u}\ (u>0):\qquad y'=u^{v}\Big(v'\ln u+\frac{v\,u'}{u}\Big)`
          ],
          'Logaritma almadan işaret ve tanım kümesini belirle.',
          'y=xˣ için ln y=x ln x.',
          'y′=xˣ(ln x+1).',
          'y=(x²+1)ˣ türevi nedir?',
          '(x²+1)ˣ[ln(x²+1)+2x²/(x²+1)].',
          'Logaritmik türevde ulaştığın y′/y’yi doğrudan y′ sanma; son adımda özgün y ile çarp.'
        ),
        section(
          'Ters trigonometrik fonksiyonlar',
          'sin, cos ve tan periyodik oldukları için bütün tanım kümelerinde bire bir değildir; tersleri ancak bire bir oldukları bir “temel dal” seçilerek tanımlanır. arcsin: [−1, 1] → [−π/2, π/2]; arccos: [−1, 1] → [0, π]; arctan: ℝ → (−π/2, π/2). arcsin x, “sinüsü x olan ve temel dalda bulunan açı” demektir. Bu yüzden arcsin(sin x) = x yalnız x ∈ [−π/2, π/2] için doğrudur; aralık dışındaki x için cevap temel daldaki eşdeğer açıdır. Buna karşılık sin(arcsin x) = x, her x ∈ [−1, 1] için geçerlidir. Karma ifadelerde dik üçgen yöntemi kullanılır: θ = arcsin x ise sin θ = x ve cos θ = √(1 − x²) (temel dalda cos θ ≥ 0). Türevler ters fonksiyon kuralından ve kapalı türevden gelir: (arcsin x)′ = 1/√(1 − x²), (arccos x)′ = −1/√(1 − x²) (|x| < 1), (arctan x)′ = 1/(1 + x²). arcsin ve arccos türevleri birbirinin negatifidir, çünkü arcsin x + arccos x = π/2. arcsin x gösterimi 1/sin x anlamına gelmez.',
          [
            R`\arcsin:[-1,1]\to\big[-\tfrac{\pi}{2},\tfrac{\pi}{2}\big],\quad \arccos:[-1,1]\to[0,\pi],\quad \arctan:\mathbb R\to\big(-\tfrac{\pi}{2},\tfrac{\pi}{2}\big)`,
            R`(\arcsin u)'=\frac{u'}{\sqrt{1-u^2}},\quad (\arccos u)'=-\frac{u'}{\sqrt{1-u^2}},\quad (\arctan u)'=\frac{u'}{1+u^2}`
          ],
          'Ters fonksiyonun dalını ve iç ifadenin izinli değerlerini seç.',
          'y=arcsin(2x) için alan −1/2≤x≤1/2.',
          'Türev 2/√(1−4x²), |x|<1/2.',
          'arctan(x²) türevi nedir?',
          '2x/(1+x⁴).',
          'arcsin x gösterimi 1/sin x değildir; ters fonksiyon ile çarpmaya göre tersi ayır.'
        ),
        section(
          'Hiperbolik fonksiyonlar',
          'Hiperbolik fonksiyonlar eˣ ve e⁻ˣ’in özel birleşimleridir: sinh x = (eˣ − e⁻ˣ)/2, cosh x = (eˣ + e⁻ˣ)/2, tanh x = sinh x/cosh x; ayrıca coth, sech ve csch karşılıklarıdır. sinh tek fonksiyondur, tüm reellerde artandır ve görüntüsü ℝ’dir. cosh çift fonksiyondur, en küçük değeri cosh 0 = 1’dir ve grafiği iki ucundan asılan bir ipin şekli olan zincir eğrisidir. tanh tek ve artandır; değerleri −1 ile 1 arasındadır ve y = ±1 yatay asimptotlarıdır. Adlarının trigonometrik olmasının nedeni, (cos t, sin t) noktası birim çember üzerindeyken (cosh t, sinh t) noktasının x² − y² = 1 hiperbolü üzerinde olmasıdır. Temel özdeşlik bu yüzden cosh²x − sinh²x = 1’dir; trigonometrideki artı burada eksi olur. Türevler doğrudan üstel tanımdan gelir: (sinh x)′ = cosh x, (cosh x)′ = sinh x (trigonometrinin aksine eksi işareti yoktur), (tanh x)′ = sech²x = 1 − tanh²x. Bir hiperbolik değer verildiğinde diğerleri özdeşlikle bulunur; cosh daima pozitiftir.',
          [
            R`\sinh x=\frac{e^x-e^{-x}}{2},\qquad \cosh x=\frac{e^x+e^{-x}}{2},\qquad \cosh^2x-\sinh^2x=1`,
            R`(\sinh x)'=\cosh x,\quad (\cosh x)'=\sinh x,\quad (\tanh x)'=\operatorname{sech}^2x=1-\tanh^2x`
          ],
          'Üstel tanımdan işaretleri yeniden üret.',
          'cosh x türevinde (eˣ−e⁻ˣ)/2=sinh x.',
          'y=tanh(2x) için y′=2sech²(2x).',
          'sinh 0 ve cosh 0 değerleri nedir?',
          '0 ve 1.',
          'cosh türevine −sinh yazma; trigonometrik kosinüsün eksi işareti burada bulunmaz.'
        ),
        section(
          'Ters hiperbolik fonksiyonlar ve diğer dallar',
          'Hiperbolik fonksiyonlar üstel ifadeler olduğu için tersleri logaritmayla açıkça yazılabilir. sinh tüm reellerde artan olduğundan tersi arsinh her x’te tanımlıdır: arsinh x = ln(x + √(x² + 1)). cosh bire bir değildir; [0, ∞) dalı seçilir ve tersi arcosh x = ln(x + √(x² − 1)), x ≥ 1 olur. tanh’ın görüntüsü (−1, 1) olduğundan artanh x = (1/2) ln[(1 + x)/(1 − x)] yalnız |x| < 1 için tanımlıdır. Bu formüller y = sinh⁻¹x yazıp x = (eʸ − e⁻ʸ)/2 denklemini eʸ için ikinci dereceden denklem olarak çözerek elde edilir; eʸ > 0 olduğundan negatif kök atılır. Türevler ya logaritmik formdan ya da ters fonksiyon kuralından gelir: (arsinh x)′ = 1/√(x² + 1), (arcosh x)′ = 1/√(x² − 1) (x > 1), (artanh x)′ = 1/(1 − x²) (|x| < 1). Ters trigonometrik türevlerle karşılaştırınca kök içindeki işaretlerin değiştiği görülür. Genel ilke: tersin tanım kümesi, asıl fonksiyonun seçilen daldaki görüntü kümesidir; türev formülü uç noktalarda geçerli değildir.',
          [
            R`\operatorname{arsinh}x=\ln\!\big(x+\sqrt{x^2+1}\big),\quad \operatorname{arcosh}x=\ln\!\big(x+\sqrt{x^2-1}\big)\ (x\ge1),\quad \operatorname{artanh}x=\tfrac12\ln\frac{1+x}{1-x}\ (|x|<1)`,
            R`(\operatorname{arsinh}x)'=\frac1{\sqrt{1+x^2}},\quad(\operatorname{arcosh}x)'=\frac1{\sqrt{x^2-1}}\ (x>1),\quad(\operatorname{artanh}x)'=\frac1{1-x^2}\ (|x|<1)`
          ],
          'Ters alınan fonksiyonun görüntüsünü yeni tanım kümesi yap.',
          'arsinh x=ln(x+√(x²+1)) tüm reelde tanımlıdır.',
          'artanh x=(1/2)ln((1+x)/(1−x)), |x|<1.',
          'arcosh(2x) fonksiyonunun alanı ve sonlu türev alanı nedir?',
          'x≥1/2; türev için x>1/2, türev 2/√(4x²−1).',
          'Ters hiperbolik türevlerde kök içi işaretlerini ters trigonometrik formüllerle karıştırma: arsinh’te x²+1, arcsin’de 1−x² vardır.'
        ),
        section(
          'Ters trigonometrik türevlerin tamamı: arccot, arcsec ve arccsc',
          'Altı temel ters trigonometrik fonksiyonun tamamı kendi esas değer dallarında bire bir olacak şekilde tanımlanır ve cebirsel türevlere sahiptir. arccot x için (0, π) dalında türev −1/(1+x²) olup arctan x türevinin tam eksisidir. arcsec x ve arccsc x fonksiyonları |x| ≥ 1 tanım kümesine sahiptir; sec y = x türevlendiğinde tan y’nin işareti x’in işaretiyle eşleştiği için paydada mutlaka mutlak değer |x| ortaya çıkar ve sonlu türevler |u| > 1 açık bölgesinde zincir kuralıyla u′ ile çarpılarak yazılır.',
          [
            R`(\arcsin u)'=\frac{u'}{\sqrt{1-u^2}},\qquad (\arccos u)'=-\frac{u'}{\sqrt{1-u^2}}\qquad(|u|<1)`,
            R`(\arctan u)'=\frac{u'}{1+u^2},\qquad (\operatorname{arccot}u)'=-\frac{u'}{1+u^2}\qquad(u\in\mathbb R)`,
            R`(\operatorname{arcsec}u)'=\frac{u'}{|u|\sqrt{u^2-1}},\qquad (\operatorname{arccsc}u)'=-\frac{u'}{|u|\sqrt{u^2-1}}\qquad(|u|>1)`
          ],
          'arcsec ve arccsc formüllerinde mutlak değer |u| ile |u| > 1 alanını koru.',
          'y = arcsec(2x) için u = 2x, u′ = 2 olur; |2x| > 1 yani |x| > 1/2 bölgesinde y′ = 2 / (|2x|√(4x²−1)) = 1 / (|x|√(4x²−1)).',
          'arccot(eˣ) için arccot türevi −1/(1+u²) kullanılıp u′ = eˣ çarpılır.',
          'x = −2 noktasında (arcsec x)′ işareti pozitif midir negatif midir?',
          'Pozitiftir: 1 / (|−2|√(4−1)) = 1 / (2√3) > 0. Mutlak değer konmazsa yanlışlıkla negatif çıkardı.',
          'arcsec türevinde |u| yerine u yazmak, x < −1 tarafında türevin işaretini bozar!'
        ),
        section(
          'Hiperbolik özdeşlikler ve tüm ters hiperbolik türevler',
          'Hiperbolik fonksiyonlar cosh²x − sinh²x = 1 temel hiperbol özdeşliğini sağlar; bu denklem cosh²x’e bölündüğünde 1 − tanh²x = sech²x, sinh²x’e bölündüğünde ise coth²x − 1 = csch²x özdeşlikleri doğar. Üstel kombinasyonlardan tanımlandıkları için sech, csch ve coth türevleri bölüm kuralıyla hemen çıkar ve her üçü de eksi işareti taşır. Ters hiperbolik fonksiyonların tamamı logaritmik kapalı formüllere sahiptir ve artanh (|u| < 1), arcoth (|u| > 1), arsech (0 < u < 1) türevleri kendi tanım aralıklarına sıkıca bağlıdır.',
          [
            R`\cosh^2x-\sinh^2x=1,\qquad 1-\tanh^2x=\operatorname{sech}^2x,\qquad \coth^2x-1=\operatorname{csch}^2x`,
            R`(\coth u)'=-\operatorname{csch}^2u\cdot u',\qquad (\operatorname{sech}u)'=-\operatorname{sech}u\tanh u\cdot u',\qquad (\operatorname{csch}u)'=-\operatorname{csch}u\coth u\cdot u'`,
            R`\operatorname{arsinh}x=\ln\!\left(x+\sqrt{x^2+1}\right),\qquad \operatorname{arcosh}x=\ln\!\left(x+\sqrt{x^2-1}\right)\ (x\ge1),\qquad \operatorname{artanh}x=\frac12\ln\frac{1+x}{1-x}\ (|x|<1)`
          ],
          'Hiperbolik özdeşlikten türev ve logaritmik karşılık kur.',
          'cosh²x − sinh²x = 1 eşitliğini cosh²x ile böl: 1 − tanh²x = sech²x elde edilir.',
          'y = arsinh x için x = sinh y = (eʸ−e⁻ʸ)/2 çözülünce eʸ = x + √(x²+1) ve y = ln(x + √(x²+1)) çıkar.',
          '(sech x)′ türevi nedir?',
          '−sech x tanh x. Çünkü sech x = 1/cosh x ve (1/u)′ = −u′/u² olup (cosh x)′ = +sinh x’tir.',
          'Ters hiperbolik fonksiyonlarda tanım aralıklarını kontrol et: arcosh için x ≥ 1, artanh için |x| < 1, arcoth için |x| > 1 gerekir.'
        )
      ],
      examples: [
        example('Değişken kuvveti aç', 'y=x^(sin x), x>0 için türevi bul.', ['Taban pozitif olduğundan y>0 ve ln y=sin x·ln x yazılabilir.', 'Çarpım kuralıyla y′/y=cos x·ln x+sin x/x.', 'Her iki tarafı y=x^(sin x) ile çarp.', 'İçeride iki bağımsız değişim vardır: üs değişimi ve taban değişimi.'], 'y′=x^(sin x)[cos x ln x+sin x/x]'),
        example('Ters trigonometrik bileşke', 'y=arctan(2x)+ln(1+x²) için y′ ve y′(0) değerini bul.', ['arctan(2x) için iç türev 2, payda 1+(2x)²; türev 2/(1+4x²).', 'ln(1+x²) için türev 2x/(1+x²); logaritma içi her zaman pozitiftir.', 'Topla: y′=2/(1+4x²)+2x/(1+x²).', 'x=0 koy: ilk terim 2, ikinci terim 0.'], 'y′=2/(1+4x²)+2x/(1+x²), y′(0)=2'),
        example('arcsec ve mutlak değer bileşkesi', 'y = arcsec(3x) fonksiyonunun türevini ve x = −2/3 değerindeki eğimini bul.', ['Tanım alanı |3x| ≥ 1; sonlu türev için |3x| > 1 yani |x| > 1/3 gerekir.', 'Zincir kuralıyla u = 3x, u′ = 3: y′ = 3 / (|3x|√(9x²−1)) = 1 / (|x|√(9x²−1)).', 'x = −2/3 noktasında |−2/3| = 2/3 ve √(9·(4/9) − 1) = √3 hesaplanır.', 'Değerler yerine konur: y′(−2/3) = 1 / ((2/3)√3) = 3 / (2√3) = √3 / 2 > 0.'], 'y′ = 1/(|x|√(9x²−1)); y′(−2/3) = √3/2', R`y'=\frac{3}{|3x|\sqrt{9x^2-1}}=\frac{1}{|x|\sqrt{9x^2-1}},\qquad y'\!\left(-\frac23\right)=\frac{1}{\frac23\sqrt3}=\frac{\sqrt3}{2}`),
        example('Ters hiperbolik ve logaritmik karşılık', 'y = artanh(sin x) (−π/2 < x < π/2) için y′ değerini bul ve sadeleştir.', ['−π/2 < x < π/2 aralığında |sin x| < 1 olduğundan artanh(sin x) her noktada reel ve türevlenebilirdir.', 'Zincir kuralıyla u = sin x, u′ = cos x alınır: y′ = cos x / (1 − sin²x).', '1 − sin²x = cos²x özdeşliği uygulanır: y′ = cos x / cos²x = 1 / cos x.', 'Aralıkta cos x > 0 olduğundan sadeleştirme doğrudan sec x verir.'], 'y′ = sec x (−π/2 < x < π/2)', R`y'=\frac{\cos x}{1-\sin^2x}=\frac{\cos x}{\cos^2x}=\sec x\qquad\left(-\frac\pi2<x<\frac\pi2\right)`)
      ],
      questions: [
        quiz('transcendentals-1', 'x>0 için (xˣ)′ nedir?', ['x·x^(x−1)','xˣln x','xˣ(ln x+1)','xˣ'], 2, 'Üs de taban da değişir. ln y=x ln x türevlenince y′/y=ln x+1 olur.'),
        quiz('transcendentals-2', 'arcsin x fonksiyonunun tanım kümesi hangisidir?', ['ℝ','[−1,1]','(−1,1)','[0,π]'], 1, 'Fonksiyon ±1’de de tanımlıdır; sonlu türev formülü ise yalnız (−1,1)’de geçerlidir. [0,π] arccos’un görüntüsüdür.'),
        quiz('transcendentals-3', '(cosh x)′ nedir?', ['−sinh x','1/cosh²x','cosh x','sinh x'], 3, 'Üstel tanımın türevi (eˣ−e⁻ˣ)/2=sinh x verir; cos türevindeki eksi işaret burada yoktur.'),
        quiz('transcendentals-4', '|x| > 1 için (arcsec x)′ hangisidir?', ['1/(x√(x²−1))', '1/(|x|√(x²−1))', '−1/(|x|√(x²−1))', '1/√(1−x²)'], 1, 'Temel dal seçimi gereği arcsec x her iki bölgede de artandır; bu yüzden paydada mutlak değer |x| bulunmalıdır.'),
        quiz('transcendentals-5', 'arsinh x fonksiyonunun logaritmik eşdeğeri hangisidir?', ['ln(x + √(x²+1))', 'ln(x + √(x²−1))', '½ ln((1+x)/(1−x))', 'ln(x²+1)'], 0, '(eʸ−e⁻ʸ)/2 = x denkleminden e²ʸ − 2x eʸ − 1 = 0 ve pozitif kök eʸ = x + √(x²+1) çıkar.')
      ], checklist: ['Ters türevinde karşılık gelen noktayı kullanıyorum.', 'Logaritmanın pozitif girdi koşulunu yazıyorum.', 'Logaritmik türev sonunda y ile çarpıyorum.', 'Ters trigonometrik (arcsec’te |u|) ve hiperbolik fonksiyonların alanlarını ayırıyorum.', 'Dairesel ve hiperbolik işaretleri karıştırmıyorum.']
    },
    {
      id: 'lhopital-extrema', title: 'Belirsizlikler, ekstremum ve teoremler', shortTitle: 'L’Hôpital · Ekstremum', description: 'Koşulları sağlanan bir yöntemi seç; kritik adayları ve teorem sonuçlarını ayır.', duration: 'Öneri: 150–180 dk',
      sections: [
        section(
          'L’Hôpital: yalnız uygun bölüm biçiminde',
          'L’Hôpital kuralı: f ve g, a’nın çevresinde (a hariç olabilir) türevlenebilir, orada g′(x) ≠ 0 ve lim f(x)/g(x) ifadesi 0/0 ya da ±∞/±∞ biçimindeyse, lim f′(x)/g′(x) limiti varsa (sonlu ya da ±∞) özgün limit de ona eşittir. Kural x → a, x → a±, x → ±∞ yaklaşımlarının hepsinde geçerlidir. Uygulanan işlem bölümün türevi değildir: pay ve payda ayrı ayrı türevlenir ve yeni bir oran kurulur. Yeni oran hâlâ 0/0 veya ∞/∞ ise kural tekrar uygulanabilir; ama her adımdan önce biçim yeniden kontrol edilmelidir. Biçim belirsiz değilse (örneğin 1/2 ya da 5/0) kural uygulanmaz; uygulanırsa yanlış sonuç verir. Kural büyüme hızlarını karşılaştırmanın da en hızlı yoludur: x → ∞ iken ln x, her xᵖ (p > 0) kuvvetinden; xᵖ de her eᵃˣ (a > 0) üstelinden yavaş büyür. Bu yüzden ln x/x → 0 ve xⁿ/eˣ → 0’dır. Bazen önce sadeleştirmek ya da bilinen limitleri (sin u/u gibi) kullanmak, kuralı birkaç kez uygulamaktan daha kısadır.',
          [
            R`\lim\frac{f(x)}{g(x)}\overset{0/0\ \mathrm{veya}\ \infty/\infty}{=}\lim\frac{f'(x)}{g'(x)}\quad\text{(sağ taraf varsa ve }g'\ne0)`,
            R`x\to\infty:\quad \ln x\ \ll\ x^{p}\ \ll\ e^{ax}\quad(p,a>0),\qquad \lim_{x\to\infty}\frac{x^n}{e^x}=0`
          ],
          'Önce türü belirle, sonra türevler oranının limitini hesapla.',
          'x→0 için (eˣ−1)/x oranı 0/0’dır.',
          'Türevler oranı eˣ/1 → 1.',
          'x→0 için (1+x)/(2+x) ifadesine L’Hôpital uygulanır mı?',
          'Hayır; biçim 1/2’dir.',
          'Her L’Hôpital adımından önce biçimin hâlâ 0/0 veya ∞/∞ olduğunu yaz; aksi hâlde kural yanlış sonuç verir.'
        ),
        section(
          'Çarpım, fark ve kuvvet belirsizlikleri',
          'L’Hôpital yalnız bölümlere uygulanır; diğer belirsizlikler önce bölüme çevrilir. 0·∞ biçiminde çarpanlardan biri paydaya alınır: f·g = f/(1/g) veya g/(1/f). Hangisinin paydaya alınacağı, türevi kolay kalacak şekilde seçilir; ln x genellikle payda kalmalıdır. ∞ − ∞ biçiminde ortak payda eşitlenir, ortak çarpan parantezine alınır ya da eşlenik kullanılır; sonuç 0/0 veya ∞/∞ olur. Kuvvet belirsizlikleri 1^∞, 0⁰ ve ∞⁰ biçimindedir ve y = u^v ifadesinin logaritması alınarak çözülür: ln y = v·ln u bir 0·∞ belirsizliğidir. Bu limit ℓ bulunursa üstel fonksiyonun sürekliliği nedeniyle y → e^ℓ olur; ℓ = −∞ ise y → 0, ℓ = +∞ ise y → ∞. En önemli 1^∞ örneği lim (1 + a/x)^(bx) = e^(ab) ve lim (1 + x)^(1/x) = e’dir. 1^∞’un “1” olmadığını unutma: taban 1’e giderken üs sonsuza gittiği için sonuç herhangi bir pozitif sayı olabilir.',
          [
            R`0\cdot\infty:\ fg=\frac{f}{1/g};\qquad \infty-\infty:\ \text{ortak payda / eşlenik};\qquad y=u^v\ \Rightarrow\ \ln y=v\ln u`,
            R`\ln y\to\ell\ \Rightarrow\ y\to e^{\ell},\qquad \lim_{x\to\infty}\Big(1+\frac ax\Big)^{bx}=e^{ab},\qquad \lim_{x\to0}(1+x)^{1/x}=e`
          ],
          'Belirsizliği bölüme çevirecek eşdeğer ifadeyi seç.',
          'x→0⁺ için x ln x = ln x/(1/x).',
          'Türev oranı −x→0; xˣ→1.',
          'x→0 için (1+x)^(1/x) limitinde önce hangi limit incelenir?',
          'ln(1+x)/x; sonuç e.',
          'Kuvvet limitinde logaritmanın sonucunu son cevap sanma; en son üstel fonksiyonla geri dön.'
        ),
        section(
          'Kritik noktalar ve mutlak ekstremum',
          'f’nin tanım kümesindeki bir c sayısı, f′(c) = 0 ise ya da f′(c) mevcut değilse kritik sayıdır. Kritik sayılar ekstremum adaylarıdır: Fermat Teoremi’ne göre f, bir iç c noktasında yerel ekstremuma sahipse ve orada türevliyse f′(c) = 0 olmak zorundadır. Tersi doğru değildir: x³ fonksiyonunda f′(0) = 0 ama 0’da ekstremum yoktur. Türevin olmadığı noktalar (|x|’in köşesi, x^(2/3)’ün sivri ucu) da aday listesine girer; ama tanım kümesinde olmayan noktalar (1/x için 0) kritik sayı değildir. Mutlak (global) ekstremum, tüm tanım kümesindeki en büyük veya en küçük değerdir. Kapalı aralık yöntemi: f, [a, b] üzerinde sürekliyse (1) (a, b) içindeki kritik sayıları bul, (2) f’yi bu sayılarda ve uç noktalar a, b’de hesapla, (3) en büyük değer mutlak maksimum, en küçük değer mutlak minimumdur. Bu yöntemde türevin işaretine bakmaya gerek yoktur; değerleri karşılaştırmak yeterlidir. Yalnız türevin köklerini bulup uç noktaları atlamak en sık hatadır.',
          [
            R`c\in D_f\ \text{kritik}\iff f'(c)=0\ \text{veya}\ f'(c)\ \text{yok};\qquad \text{yerel ekstremum (iç, türevli)}\Rightarrow f'(c)=0`,
            R`\max_{[a,b]}f=\max\{f(a),\,f(b),\,f(c_1),\dots,f(c_k)\},\qquad \min\ \text{benzer}`
          ],
          'Türev adaylarını uç noktalarla aynı listede topla.',
          'f(x)=x²−2x, [0,3] için x=1 kritik.',
          'f(0)=0, f(1)=−1, f(3)=3; min −1, max 3.',
          'f(x)=1/x için x=0 kritik sayı mıdır?',
          'Hayır; tanım kümesinde değil.',
          'Açık aralıkta supremum veya infimum bulunabilir ama değer alınmayabilir; kapalı aralık sonucunu koşulsuz kullanma.'
        ),
        section(
          'Rolle ve Ortalama Değer Teoremi',
          'Rolle Teoremi: f, [a, b] üzerinde sürekli, (a, b) üzerinde türevlenebilir ve f(a) = f(b) ise, (a, b) içinde f′(c) = 0 olan en az bir c vardır. Geometrik anlamı: aynı yükseklikte başlayıp biten pürüzsüz bir eğrinin arada en az bir yatay teğeti vardır. Ortalama Değer Teoremi (ODT) Rolle’nin eğik hâlidir: ilk iki koşul sağlanıyorsa, (a, b) içinde f′(c) = [f(b) − f(a)]/(b − a) olan en az bir c vardır. Yani bir iç noktada teğet, uç noktaları birleştiren kesene paraleldir. Fiziksel yorumu: 2 saatte 160 km giden bir araç, yolculuğun bir anında tam 80 km/sa hızla gitmiştir. Her iki teorem de c’nin varlığını söyler, yerini söylemez; c’yi bulmak için f′(c) = (eğim) denklemi çözülür ve kökün aralıkta olup olmadığı kontrol edilir. Koşullar vazgeçilmezdir: |x| fonksiyonu [−1, 1] üzerinde uçlarda eşit değer alır ama 0’da türevli olmadığı için yatay teğeti yoktur. Not: resmî çizelgede 12. haftada ikinci ara sınavla birlikte yazılmaları, bu sınavın kapsamına girdiklerini kesinleştirmez.',
          [
            R`\text{Rolle: } f\in C[a,b],\ f\ \text{(a,b)’de türevli},\ f(a)=f(b)\ \Rightarrow\ \exists c\in(a,b):\ f'(c)=0`,
            R`\text{ODT: } f\in C[a,b],\ f\ \text{(a,b)’de türevli}\ \Rightarrow\ \exists c\in(a,b):\ f'(c)=\frac{f(b)-f(a)}{b-a}`
          ],
          'Kapalı aralıkta süreklilik ve açık aralıkta türevlenebilirliği sırayla kontrol et.',
          'f(x)=x², [1,3] için ortalama eğim 4.',
          '2c=4 ⇒ c=2 ∈ (1,3).',
          '|x| fonksiyonuna [−1,1] üzerinde Rolle uygulanabilir mi?',
          'Hayır; 0’da türevlenemez.',
          'c’yi bulduktan sonra gerçekten açık aralık (a, b) içinde olduğunu kontrol et; dışarıda kalan kökler teoremin c’si değildir.'
        ),
        section(
          'Artış, azalış ve optimizasyon kurma',
          'ODT’nin doğrudan sonucu monotonluk testidir: bir aralıkta f′(x) > 0 ise f orada kesin artan, f′(x) < 0 ise kesin azalandır. Türevin işareti fonksiyonun değerinin işaretini değil, değişim yönünü söyler. Artan–azalan aralıklarını bulmak için f′’nin sıfırları ve tanımsız olduğu noktalar sayı doğrusuna dizilir, her bölgede f′’nin işareti test edilir. Optimizasyon problemleri bu bilginin uygulamasıdır ve beş adımda kurulur: (1) en büyük/küçük yapılacak büyüklüğü (amaç fonksiyonu) ve değişkenleri adlandır, mümkünse şekil çiz; (2) verilen kısıtla değişken sayısını bire indir; (3) değişkenin fiziksel olarak alabileceği aralığı yaz; (4) kritik noktaları bul; (5) kritik noktaların ve uçların değerlerini karşılaştır ya da türevin işaret değişimiyle (veya ikinci türevle) maksimum/minimum olduğunu gerekçelendir. Açık veya sonsuz aralıkta tek bir kritik nokta varsa ve orada yerel maksimum oluşuyorsa, bu nokta mutlak maksimumdur. Son cevap problemin sorduğu büyüklükle ve birimiyle yazılır.',
          [
            R`f'(x)>0\ \text{(I üzerinde)}\Rightarrow f\ \text{kesin artan};\qquad f'(x)<0\Rightarrow f\ \text{kesin azalan}`,
            R`\text{amaç } Q(x),\ \text{kısıt}\Rightarrow \text{tek değişken},\ x\in I;\qquad Q'(c)=0,\ Q'\ \text{işareti}+\to-\ \Rightarrow\ \text{maksimum}`
          ],
          'Sözel kısıtı tek değişkene indir, sonra türev kullan.',
          'Çevresi 20 olan dikdörtgende A=x(10−x).',
          'A′=10−2x=0 ⇒ x=5; alan 25.',
          'f′(x)>0 olması f(x)>0 olduğunu gösterir mi?',
          'Hayır; x−100 artandır ama x<100 için negatiftir.',
          'Birden çok bağlantısız aralıkta türev işaretini tek global sıralama gibi okuma; her aralığı ayrı değerlendir.'
        ),
        section(
          'L’Hôpital sonuç vermezse yöntem değiştir',
          'L’Hôpital kuralının hipotezlerinden biri, türevler oranının limitinin var olmasıdır. Bu limit yoksa kural hiçbir şey söylemez: özgün limit var da olabilir, yok da olabilir. Üç tipik başarısızlık vardır. Salınım: (x + sin x)/x için türev oranı 1 + cos x salınır, ama ifade 1 + sin x/x olarak ayrıldığında limit sıkıştırmayla 1 bulunur. Döngü: √(x² + 1)/x için kural bir kez uygulanınca x/√(x² + 1), bir kez daha uygulanınca yeniden √(x² + 1)/x çıkar; çözüm kökten |x| çıkarmaktır. (eˣ + e⁻ˣ)/(eˣ − e⁻ˣ) için de türevler sırayla yer değiştirir; pay ve paydayı eˣ’e bölmek sonucu hemen verir. Karmaşıklaşma: türevler her adımda daha uzun ifadeler üretiyorsa sadeleştirme, bilinen limitler ya da değişken değiştirme daha iyi bir yoldur. Genel strateji: L’Hôpital’i otomatik refleks olarak değil, birkaç araçtan biri olarak gör; önce sadeleştir, bilinen limitleri ve baskın terimleri ara, gerekiyorsa kuralı uygula.',
          [
            R`\frac{x+\sin x}{x}=1+\frac{\sin x}{x}\ \longrightarrow\ 1\qquad(x\to+\infty)`,
            R`\lim\frac{f'}{g'}\ \text{yok}\ \not\Rightarrow\ \lim\frac fg\ \text{yok};\qquad \frac{\sqrt{x^2+1}}{x}\ \xrightarrow{\ \text{L’H}\ }\ \frac{x}{\sqrt{x^2+1}}\ \xrightarrow{\ \text{L’H}\ }\ \frac{\sqrt{x^2+1}}{x}`
          ],
          'Türevden önce cebirsel ayrıştırmayı kontrol et.',
          'Sabit kısım 1’i ayır; salınan kısım 1/x ile sınırlı.',
          'Limit 1.',
          'Türevler oranının limiti yoksa orijinal limit hakkında ne kesinleşir?',
          'Hiçbir şey; başka yöntem denenir.',
          'Kuralı tekrar uygulamadan önce yeni oranın hâlâ 0/0 veya sonsuz/sonsuz biçiminde olduğunu denetle.'
        ),
        section(
          'Ekstremum Değer Teoremi ve mutlak ekstremumun varlığı',
          'Ekstremum Değer Teoremi (EDT): f, kapalı ve sınırlı bir [a, b] aralığında sürekliyse, bu aralıkta mutlak maksimumunu ve mutlak minimumunu en az birer noktada alır; yani f(c) ≤ f(x) ≤ f(d) olacak c, d ∈ [a, b] vardır. Teorem kapalı aralık yönteminin dayanağıdır: ekstremumların var olduğu bilindiği için sonlu aday listesindeki en büyük ve en küçük değer cevaptır. Koşulların her biri gereklidir. Aralık açıksa ekstremum alınmayabilir: x fonksiyonu (0, 1) üzerinde 1’e yaklaşır ama ulaşmaz. Aralık sınırsızsa alınmayabilir: x, [0, ∞) üzerinde maksimumsuzdur. Fonksiyon süreksizse alınmayabilir: x ≠ 0 için 1/x² ve f(0) = 0 ile tanımlı fonksiyon [−1, 1] üzerinde sınırsızdır. Koşullar sağlanmadığında yine de ekstremum olabilir ama garanti yoktur; bu durumda uçlardaki limitler incelenir. Pratik kural: açık veya sonsuz aralıkta kritik noktalardaki değerler uç limitleriyle karşılaştırılır; bir değer bütün uç limitlerinden büyükse (küçükse) mutlak maksimum (minimum) odur, aksi hâlde ekstremum alınmayabilir.',
          [
            R`f\in C[a,b]\ \Rightarrow\ \exists\,c,d\in[a,b]:\ f(c)\le f(x)\le f(d)\quad\forall x\in[a,b]`,
            R`(a,b)\ \text{veya}\ [a,\infty):\ \ f(c_i)\ \text{değerlerini}\ \lim_{x\to a^+}f,\ \lim_{x\to\infty}f\ \text{ile karşılaştır}`
          ],
          'Koşulları kontrol et; sağlanmıyorsa uç limitlerine bak.',
          'f(x)=x, (0,1) üzerinde ekstremum almaz.',
          'Kapalı aralıkta sürekli fonksiyon iki ekstremumu da alır.',
          'f(x)=1/x fonksiyonu [1, 2] üzerinde mutlak maksimuma sahip mi?',
          'Evet; sürekli ve aralık kapalı. Maksimum f(1)=1.',
          'EDT varlık teoremidir: yeri kritik noktalar ve uçlar arasından karşılaştırmayla bulunur.'
        ),
        section(
          'Ortalama Değer Teoremi’nin sonuçları ve eşitsizlikler',
          'ODT’nin asıl gücü sonuçlarındadır. (1) Bir aralıkta f′(x) = 0 ise f o aralıkta sabittir: herhangi iki nokta için f(x₂) − f(x₁) = f′(c)(x₂ − x₁) = 0. (2) Bir aralıkta f′ = g′ ise f − g sabittir, yani f = g + C; aynı türeve sahip fonksiyonlar yalnız bir sabitle ayrılır. Bu sonuç özdeşlik kanıtlamanın güçlü bir yoludur: arcsin x + arccos x’in türevi 0 olduğu için ifade sabittir ve x = 0’da π/2 değerini alır. (3) f′ > 0 ise f artan (monotonluk testinin kanıtı). (4) Eşitsizlikler: f′ türevi bir aralıkta m ile M arasında kalıyorsa m(b − a) ≤ f(b) − f(a) ≤ M(b − a) olur. Örneğin |cos x| ≤ 1 olduğundan |sin a − sin b| ≤ |a − b|; x > 0 için x/(1 + x) < ln(1 + x) < x. (5) Kök sayısı: Rolle’ye göre f’nin iki kökü arasında f′’nin bir kökü vardır; bu yüzden f′ hiç sıfır olmuyorsa f’nin en fazla bir kökü vardır. ADT ile varlık, Rolle ile teklik birleşince “tam bir kök” kanıtlanır. Aralığın bağlantılı olması şarttır.',
          [
            R`f'\equiv0\ \text{(I’da)}\Rightarrow f\equiv C;\qquad f'=g'\Rightarrow f=g+C`,
            R`m\le f'(x)\le M\ \text{(a,b)’de}\ \Rightarrow\ m(b-a)\le f(b)-f(a)\le M(b-a)`
          ],
          'Fark f(b) − f(a)’yı f′(c)(b − a) olarak yaz ve f′’yi sınırla.',
          '|sin a − sin b| = |cos c|·|a − b|.',
          '|cos c| ≤ 1 olduğundan |sin a − sin b| ≤ |a − b|.',
          'x³ + 3x + 1 = 0 denkleminin kaç reel kökü vardır?',
          'Tam bir; f′=3x²+3>0.',
          'f′ = 0 ⇒ sabit sonucunu bağlantısız kümelerde kullanma: her aralıkta sabit farklı olabilir.'
        )
      ],
      examples: [
        example('L’Hôpital’i iki kez kontrol et', 'x→0 için (eˣ−1−x)/x² limitini bul.', ['Yerine koyunca 0/0; fonksiyonlar türevlenebilir, 2x delik çevrede sıfır değildir.', 'Bir uygulama sonrası oran (eˣ−1)/(2x) olur; hâlâ 0/0.', 'İkinci uygulamada oran eˣ/2 olur; yeni payda türevi 2 sıfır değildir.', 'Bu oran 1/2’ye gider; koşullar sağlandığı için özgün limit aynıdır.'], '1/2'),
        example('Kapalı aralıkta en büyük ve en küçük', 'f(x)=x³−3x fonksiyonunun [−2,2] üzerindeki mutlak ekstremumlarını bul.', ['Polinom kapalı aralıkta süreklidir; ekstremumlar alınır.', 'f′=3x²−3=3(x−1)(x+1); iç kritik sayılar −1 ve 1.', 'Uç ve kritik değerler: f(−2)=−2, f(−1)=2, f(1)=−2, f(2)=2.', 'Aynı ekstremum değerinin birden fazla noktada alınabileceğini koru.'], 'Mutlak maksimum 2: x=−1,2. Mutlak minimum −2: x=−2,1.'),
        example('Kuvvet belirsizliğinde logaritma', 'x→+∞ için (1+2/x)ˣ limitini bul.', [
          'İfade pozitif. Logaritması x ln(1+2/x) olur.',
          'u=1/x al. Logaritmanın limiti u→0⁺ için ln(1+2u)/u olur.',
          'Oran 0/0 biçimindedir. Türevlerin oranı 2/(1+2u) ve limiti 2’dir.',
          'Logaritmadan asıl ifadeye üstel fonksiyonla dön.'
        ], 'e²'),
        example('IVT ve Rolle ile tek kök ispatı', 'x⁵ + 2x + 1 = 0 denkleminin tüm reel sayılarda tam olarak bir reel kökü olduğunu kanıtla.', [
          'f(x) = x⁵ + 2x + 1 polinomdur, her yerde sürekli ve türevlenebilirdir.',
          'Varlık (IVT): f(−1) = −1 − 2 + 1 = −2 < 0 ve f(0) = 1 > 0 olduğundan Ara Değer Teoremi (−1,0) aralığında en az 1 kök verir.',
          'Teklik (Rolle): İki farklı a < b kökü olsaydı f(a) = f(b) = 0 koşuluyla Rolle Teoremi bir c ∈ (a,b) için f′(c) = 0 verirdi.',
          'Ancak f′(x) = 5x⁴ + 2 ≥ 2 > 0 olduğundan f′ hiçbir noktada sıfır olamaz; bu çelişki ikinci bir kökü imkânsız kılar.'
        ], 'Denklemin tam olarak 1 reel kökü vardır.', R`f(-1)=-2<0<1=f(0)\ \text{(IVT)},\qquad f'(x)=5x^4+2\ge 2>0\ \text{(Rolle çelişkisi)}`),
        example('ODT ile c noktası ve eşitsizlik', 'f(x) = x³ − x için [0,2] aralığında ODT’yi sağlayan c’yi bul ve |sin b − sin a| ≤ |b − a| eşitsizliğini göster.', [
          'Polinom [0,2]’de sürekli, (0,2)’de türevlenebilirdir. Ortalama eğim (f(2)−f(0))/(2−0) = (6−0)/2 = 3.',
          'f′(c) = 3c² − 1 = 3 ⇒ c² = 4/3 ⇒ c ∈ (0,2) olduğundan c = 2/√3 bulunur.',
          'Eşitsizlik için g(x) = sin x her yerde türevlenebilirdir; a < b için ODT ile sin b − sin a = (cos c)(b − a) olur.',
          '|cos c| ≤ 1 olduğundan |sin b − sin a| ≤ |b − a| her a, b ∈ ℝ için sağlanır.'
        ], 'c = 2/√3 ve |sin b − sin a| ≤ |b − a|', R`3c^2-1=\frac{6-0}{2-0}=3\Rightarrow c=\frac{2}{\sqrt3};\qquad |\sin b-\sin a|=|\cos c|\,|b-a|\le|b-a|`)
      ],
      questions: [
        quiz('lhopital-extrema-1', 'L’Hôpital’in doğrudan uygulanabildiği belirsizlik çiftleri hangileridir?', ['0·∞ ve 1^∞','∞−∞ ve 0⁰','0/0 ve ∞/∞','1/0 ve 0/1'], 2, 'Teorem uygun koşullarda bölüm biçimindeki 0/0 veya sonsuz büyüklükler oranına uygulanır; diğer biçimler önce dönüştürülür.'),
        quiz('lhopital-extrema-2', 'f(x)=|x| için x=0 hangi tür adaydır?', ['Tanım dışı nokta','Türev yokken tanımlı bir kritik sayı','Türevi sıfır olan nokta','Düşey asimptot'], 1, 'f(0)=0 tanımlıdır fakat türev yoktur. Bu nedenle kritik sayıdır ve ayrıca minimum noktasıdır.'),
        quiz('lhopital-extrema-3', 'ODT’nin süreklilik ve türevlenebilirlik varsayımlarına ek olarak Rolle hangi koşulu ister?', ['f(a)=f(b)','f′(a)=f′(b)','f(a)=0','Fonksiyonun çift olması'], 0, 'Uç değerlerin eşitliği ortalama eğimi sıfır yapar. Bu durumda ODT sonucu yatay teğet veren Rolle sonucudur.'),
        quiz('lhopital-extrema-4', '(x+sin x)/x için x→+∞ limiti nedir?', ['Yoktur','0','1','+∞'], 2, '1+sin(x)/x biçiminde ayır. |sin(x)/x|≤1/x olduğu için salınan terim sıfıra gider.'),
        quiz('lhopital-extrema-5', 'Bir denklemin en fazla 1 kökü olduğunu Rolle Teoremi ile nasıl gösterirsin?', ['f(a)f(b) < 0 bularak', 'İki kök varsayıp arada f′(c) = 0 çıkararak f′ > 0 ile çelişki kurarak', 'L’Hôpital uygulayarak', 'f″ > 0 bularak'], 1, 'IVT en az 1 kök verir; iki kök varsayımı Rolle gereği f′(c) = 0 üretir, f′’nin hiç sıfır olmaması teklik kanıtıdır.'),
        quiz('lhopital-extrema-6', 'x→0⁺ için xˣ limiti kaçtır?', ['0', 'e', '1', 'Yoktur'], 2, 'ln y = x ln x = ln x / (1/x) → −∞/∞; L’Hôpital ile (1/x)/(−1/x²) = −x → 0 bulunur. Sonuç e⁰ = 1.')
      ], checklist: ['L’Hôpital öncesi belirsizlik türünü ve koşulları yazıyorum.', 'Logaritmik limitten asıl ifadeye üstel dönüşle dönüyorum.', 'Tanım dışı sayıları kritik sayı listesine almıyorum.', 'Kapalı aralıkta uç noktaları unutmuyorum.', 'Rolle/ODT için varsayımları denetliyor, kök tekliği ispatını kurabiliyorum.']
    },
    {
      id: 'curve-analysis', title: 'Türev testleri ve eğri çizimi', shortTitle: 'Grafik analizi', description: 'İşaret tablolarını, konkavlığı ve asimptotları tek tutarlı grafikte birleştir.', duration: 'Öneri: 180–210 dk',
      sections: [
        section(
          'Birinci türev testi ve işaret tablosu',
          'Birinci türev testi, bir kritik noktada yerel ekstremum olup olmadığını türevin o noktanın iki yanındaki işaretine bakarak belirler. f, c’de sürekli olsun. f′ işareti c’de pozitiften negatife geçiyorsa fonksiyon önce artıp sonra azalır ve c’de yerel maksimum vardır; negatiften pozitife geçiyorsa yerel minimum vardır; işaret değişmiyorsa ekstremum yoktur (x³’te 0 noktası gibi). Test, türevin c’de var olmasını gerektirmez; |x| ya da x^(2/3) gibi türevsiz kritik noktalarda da çalışır. Uygulama bir işaret tablosuyla yapılır: f′ çarpanlarına ayrılır; f′’nin sıfırları, f′’nin tanımsız olduğu noktalar ve tanım kümesinin dışında kalan noktalar sayı doğrusuna dizilir; her aralıktan bir test değeri seçilir ya da her çarpanın işareti satır satır yazılır. Çift katlı çarpanlar işaret değiştirmez. Tanım dışı noktalar aralıkları böler ama orada ekstremum aranmaz. Ekstremumun y koordinatı f′’den değil, orijinal f’den hesaplanır. Tablo aynı zamanda artan ve azalan aralıklarını da verir.',
          [
            R`f':\ +\to-\ \Rightarrow\ \text{yerel maksimum},\qquad f':\ -\to+\ \Rightarrow\ \text{yerel minimum},\qquad \text{işaret aynı}\Rightarrow\text{ekstremum yok}`,
            R`f'(x)=a\prod(x-r_i)^{m_i}\cdot(\text{pozitif çarpan}):\quad m_i\ \text{tek}\Rightarrow\text{işaret değişir},\ \ m_i\ \text{çift}\Rightarrow\text{değişmez}`
          ],
          'Türevi çarpanlarına ayır ve her aralıktan bir test girdisi seç.',
          'f′(x)=3(x−1)(x+1) için işaretler +,−,+.',
          '−1’de yerel maksimum, 1’de yerel minimum.',
          'f(x)=x³ için 0 ekstremum mudur?',
          'Hayır; f′ iki yanda pozitif.',
          'Tek bir noktada türevin sıfır olması yeterli değil; komşu aralıklarda işaret değişimini göster.'
        ),
        section(
          'Konkavlık ve gerçek büküm noktası',
          'Bir aralıkta f′ artıyorsa grafik yukarı konkavdır (dışbükey, “kâse” biçimi): eğri teğetlerinin üstünde kalır. f′ azalıyorsa grafik aşağı konkavdır (“kubbe” biçimi): eğri teğetlerinin altında kalır. f′’nin artıp azaldığını f″ söylediği için test şudur: f″ > 0 ise yukarı konkav, f″ < 0 ise aşağı konkav. Büküm noktası, f’nin sürekli olduğu ve konkavlığın yön değiştirdiği bir (c, f(c)) noktasıdır. Büküm adayları f″(c) = 0 olan ve f″(c)’nin tanımsız olduğu noktalardır; ama aday olmak yetmez, f″’nin işaretinin c’de gerçekten değiştiği gösterilmelidir. x⁴ fonksiyonunda f″(0) = 0 ama f″ iki yanda pozitif olduğundan büküm yoktur. x^(1/3) fonksiyonunda ise f″(0) tanımsızdır ama konkavlık değiştiği ve fonksiyon 0’da tanımlı olduğu için (0, 0) bir büküm noktasıdır (düşey teğetli). Tanım dışı bir noktada (1/x’te 0) konkavlık değişse bile büküm noktası yoktur. Büküm noktasında eğri teğetini keser; f′ orada yerel ekstremum alır, yani eğim en dik değerine ulaşır.',
          [
            R`f''>0\ \Rightarrow\ \text{yukarı konkav}\ (\cup),\qquad f''<0\ \Rightarrow\ \text{aşağı konkav}\ (\cap)`,
            R`(c,f(c))\ \text{büküm}\iff f\ c\text{’de sürekli ve } f''\ \text{c’de işaret değiştirir};\qquad f''(c)=0\ \text{yalnız aday}`
          ],
          'İkinci türevin sıfırlarını bul, sonra işaret değişimini doğrula.',
          'f(x)=x³ için f″=6x; (0,0) büküm.',
          'x⁴ için f″(0)=0 ama büküm yok.',
          '1/x için 0 büküm müdür?',
          'Hayır; fonksiyon 0’da tanımsız.',
          '“İkinci türev sıfırsa büküm vardır” deme; işaret değişimini ve fonksiyonun o noktada tanımlı olduğunu kontrol et.'
        ),
        section(
          'Yerel ekstremum için ikinci türev testi',
          'İkinci türev testi, durağan bir noktanın (f′(c) = 0) türünü tek bir sayıyla belirler: f″(c) > 0 ise grafik c çevresinde yukarı konkavdır ve yatay teğetli bir kâse dibi oluşur: yerel minimum. f″(c) < 0 ise kubbe tepesi oluşur: yerel maksimum. f″(c) = 0 ise test kararsızdır; bu “ekstremum yok” demek değildir: x⁴ (minimum), −x⁴ (maksimum) ve x³ (ekstremum yok) fonksiyonlarının üçünde de f′(0) = f″(0) = 0’dır. Kararsız durumda birinci türev testine dönülür. Test yalnız f′(c) = 0 olan noktalara uygulanır; türevin olmadığı kritik noktalarda (|x|’in köşesi) kullanılamaz. İkinci türev testi, f″’yi hesaplamak kolaysa ve kritik nokta sayısı azsa hızlıdır; f′’nin işaret tablosunu kurmak zorsa (trigonometrik ve üstel ifadelerde) özellikle kullanışlıdır. Optimizasyon problemlerinde tek kritik noktanın maksimum olduğunu göstermek için de sıkça kullanılır.',
          [
            R`f'(c)=0:\qquad f''(c)>0\Rightarrow\text{yerel min},\qquad f''(c)<0\Rightarrow\text{yerel max},\qquad f''(c)=0\Rightarrow\text{test kararsız}`,
            R`x^4,\ -x^4,\ x^3:\quad f'(0)=f''(0)=0\ \ \text{ama sırasıyla min, max, ekstremum yok}`
          ],
          'Önce durağanlık koşulunu, sonra ikinci türevi denetle.',
          'f(x)=x²+1 için f′(0)=0, f″(0)=2>0: minimum.',
          'x⁴ için test kararsız ama 0 minimum.',
          'f(x)=−x² için 0 noktasında test ne söyler?',
          'f″(0)=−2<0; yerel maksimum.',
          'f′(c)=0 koşulu olmadan f″(c)>0 diye minimum ilan etme; örneğin eˣ hep yukarı konkav ama hiç minimum almaz.'
        ),
        section(
          'Düşey, yatay ve eğik asimptotlar',
          'Asimptot, grafiğin sonsuza giderken sınırsız yaklaştığı doğrudur ve üç türü vardır. Düşey asimptot x = a: en az bir tek taraflı limit ±∞ ise vardır. Adaylar paydanın sıfırları ve ln’in içinin sıfır olduğu noktalardır; ama önce sadeleştirilmelidir, çünkü sadeleşen çarpan delik verir, asimptot vermez. Grafik düşey asimptotu kesemez. Yatay asimptot y = L: x → +∞ veya x → −∞ limiti sonlu bir L ise vardır; iki yön ayrı hesaplanır çünkü farklı olabilir (arctan x, √(x² + 1)/x, eˣ’li ifadeler). Eğik asimptot y = mx + b: f(x) − (mx + b) → 0 ise vardır; m = lim f(x)/x ve b = lim [f(x) − mx] formülleriyle bulunur (m ≠ 0, sonlu). Rasyonel fonksiyonlarda payın derecesi paydanınkinden tam bir fazlaysa eğik asimptot vardır ve polinom bölmesinin bölümü doğrudan asimptotu verir. Bir yönde yatay asimptot varsa aynı yönde eğik asimptot olamaz. Yatay ve eğik asimptotlar sonlu bölgede kesilebilir; asimptot yalnız uç davranışı anlatır.',
          [
            R`\lim_{x\to a^\pm}f(x)=\pm\infty\Rightarrow x=a;\qquad \lim_{x\to\pm\infty}f(x)=L\Rightarrow y=L`,
            R`m=\lim_{x\to\pm\infty}\frac{f(x)}{x},\quad b=\lim_{x\to\pm\infty}\big(f(x)-mx\big)\ \Rightarrow\ y=mx+b\ \ (m\ne0)`
          ],
          'Sadeleştirme sonrası tek taraflı ve sonsuzdaki limitleri ayrı kur.',
          'f(x)=x+1/x için x=0 düşey asimptot.',
          'y=x eğik asimptot.',
          '(x²−1)/(x−1) için x=1 düşey asimptot mudur?',
          'Hayır; delik vardır.',
          'Sonsuzda √(x²) kullanırken |x| nedeniyle sağ ve sol asimptotları ayrı hesapla.'
        ),
        section(
          'Eğri çiziminin bütünlüklü sırası',
          'Eğri çizimi önceki bütün araçların birleştiği yerdir ve sabit bir sırayla yapılır. (1) Tanım kümesi ve süreksizlik noktaları. (2) Simetri: çift, tek ya da periyodik mi? Simetri işi yarıya indirir. (3) Eksen kesişimleri: y-kesişimi f(0), x-kesişimleri f(x) = 0 (çözülebiliyorsa). (4) Asimptotlar: düşey, yatay veya eğik; uç davranışı. (5) f′ ve işaret tablosu: artan–azalan aralıkları, yerel ekstremumlar. (6) f″ ve işaret tablosu: konkavlık aralıkları, büküm noktaları. (7) Özet tablo ve çizim: kritik noktaların, büküm noktalarının ve kesişimlerin y değerleri orijinal f’den hesaplanır, tabloya yazılır ve noktalar asimptot iskeletine yerleştirilerek aralıkların yön ve bükülme bilgisine uygun biçimde birleştirilir. Çizim her bilgiyle tutarlı olmalıdır: artan bir aralıkta eğri yükselmeli, yukarı konkav aralıkta kâse biçimini almalı, asimptotlara doğru yaklaşmalıdır. Birkaç noktayı düz çizgilerle birleştirmek eğri çizimi değildir. Tutarsızlık bir hesap hatasına işaret eder.',
          [
            R`D_f\ \to\ \text{simetri}\ \to\ \text{kesişimler}\ \to\ \text{asimptotlar}\ \to\ f'\ \text{tablosu}\ \to\ f''\ \text{tablosu}\ \to\ \text{grafik}`,
            R`f'\!:\ \uparrow/\downarrow,\ \text{ekstremum};\qquad f''\!:\ \cup/\cap,\ \text{büküm};\qquad y\ \text{değerleri her zaman }f\text{’den}`
          ],
          'Önce iskeleti sabitle, sonra aralık davranışlarını ekle.',
          'f(x)=x³−3x için kökler −√3,0,√3; kritik noktalar (−1,2) ve (1,−2).',
          'f″=6x; (0,0) büküm.',
          'Grafikte minimum noktasının koordinatını türevde mi, özgün fonksiyonda mı hesaplarsın?',
          'Özgün fonksiyonda.',
          'Çizimi bitirdikten sonra her aralıkta yön ve bükülmenin tablolarla tutarlı olduğunu kontrol et.'
        ),
        section(
          'Eğik asimptotla grafiğin konumunu bulma',
          'Payın derecesi paydanınkinden tam bir fazla olan rasyonel bir fonksiyonda polinom bölmesi f(x) = (mx + b) + R(x)/Q(x) yazımını verir. Burada mx + b eğik asimptot, R(x)/Q(x) ise grafiğin asimptottan farkıdır. Kalanın derecesi paydanınkinden küçük olduğu için bu fark x → ±∞ iken sıfıra gider. Farkın işareti grafiğin konumunu söyler: R/Q > 0 olan aralıklarda grafik asimptotun üstünde, R/Q < 0 olanlarda altındadır. Farkın sıfır olduğu noktalarda (R(x) = 0) grafik eğik asimptotunu keser; bu bir hata değil, mümkün bir durumdur. Sıfırlar ve paydanın kökleri (düşey asimptotlar) sayı doğrusunu bölgelere ayırır ve her bölgede işaret ayrı belirlenir. Bu bilgi eğri çiziminde grafiğin asimptota hangi taraftan yaklaştığını gösterir: örneğin x → +∞ iken fark pozitifse grafik asimptota yukarıdan yaklaşır. Aynı yöntem yatay asimptotlarda da kullanılır: f(x) − L farkının işareti grafiğin y = L doğrusunun üstünde mi altında mı kaldığını belirler.',
          [
            R`f(x)=\frac{P(x)}{Q(x)}=(mx+b)+\frac{R(x)}{Q(x)},\qquad \deg R<\deg Q\ \Rightarrow\ f(x)-(mx+b)\to0`,
            R`\frac{R}{Q}>0\Rightarrow\text{grafik üstte},\quad \frac RQ<0\Rightarrow\text{altta},\quad R(x)=0\Rightarrow\text{asimptotu keser}`
          ],
          'Bölme yap ve kalan kesrin işaretini oku.',
          '(x²+1)/(x−1)=x+1+2/(x−1); eğik asimptot y=x+1.',
          'x<1 iken altta, x>1 iken üstte.',
          'Bu grafik y=x+1 doğrusunu keser mi?',
          'Hayır; 2/(x−1)=0 çözümsüz.',
          'Bir grafik genel olarak eğik asimptotunu kesebilir. Kararı kalan kesrin sıfır olup olmaması verir.'
        )
      ],
      examples: [
        example('Kübik eğrinin tam analizi', 'f(x)=x³−3x fonksiyonunun artışını, ekstremumlarını ve bükümünü bul.', ['Tanım kümesi ℝ. f′=3(x−1)(x+1), kritik sayılar −1 ve 1.', 'Türev işaretleri +,−,+; artan aralıklar (−∞,−1) ve (1,∞), azalan aralık (−1,1).', 'f(−1)=2 yerel maksimum, f(1)=−2 yerel minimumdur.', 'f″=6x; solda negatif, sağda pozitif. Sürekli (0,0) noktası bükümdür.', 'Sonsuzda kübik terim baskındır; tüm ℝ üzerinde mutlak maksimum veya minimum yoktur.'], 'Yerel maksimum (−1,2), yerel minimum (1,−2), büküm (0,0).'),
        example('Rasyonel eğri ve asimptot', 'f(x)=x+1/x fonksiyonunu temel grafik özellikleriyle incele.', ['Tanım kümesi ℝ∖{0}; f tek fonksiyondur. x²+1=0 reel çözüm vermediğinden eksen kesişimi yoktur.', 'x=0 düşey, y=x eğik asimptottur; f(x)−x=1/x→0.', 'f′=1−1/x²=(x²−1)/x². Türev (−∞,−1) ve (1,∞)’de pozitif, (−1,0) ve (0,1)’de negatiftir.', 'x=−1’de f=−2 yerel maksimum; x=1’de f=2 yerel minimum.', 'f″=2/x³ solda negatif, sağda pozitif. 0 tanımsız olduğundan büküm noktası yoktur.'], 'İki ayrı dal; yerel maksimum (−1,−2), yerel minimum (1,2); asimptotlar x=0 ve y=x.'),
        example('Bir rasyonel grafiği baştan sona kur', 'f(x)=(x²+1)/(x−1) için kesişimleri, asimptotları, ekstremumları ve konkavlığı bul.', [
          'x=1 tanım dışıdır. Payın reel kökü yoktur ve f(0)=−1 olduğundan y eksenini (0,−1) noktasında keser.',
          'Bölüm x+1+2/(x−1) olur. Düşey asimptot x=1, eğik asimptot y=x+1. x→1⁻ iken değer −∞, x→1⁺ iken +∞ olur.',
          'f′(x)=1−2/(x−1)². Adaylar 1−√2 ve 1+√2. Türev bu iki adayın dışında pozitif, aralarında ve x≠1 iken negatiftir.',
          'Sol adayda yerel maksimum değeri 2−2√2, sağ adayda yerel minimum değeri 2+2√2.',
          'f″(x)=4/(x−1)³. Sol dal aşağı, sağ dal yukarı konkavdır. x=1 grafiğin üzerinde olmadığı için büküm noktası yoktur.'
        ], 'Sol dalda yerel maksimum, sağ dalda yerel minimum ve x=1’de düşey asimptot vardır.'),
        example('Üstel fonksiyonun tam eğri analizi', 'f(x) = x e⁻ˣ fonksiyonunun asimptotlarını, ekstremumunu ve büküm noktasını bul.', [
          'Tanım kümesi ℝ; eksen kesişimi yalnızca (0,0). Düşey asimptot yoktur.',
          'Uç davranış: x → +∞ için x/eˣ (L’Hôpital) → 0 olduğundan y = 0 sağ yatay asimptottur; x → −∞ için −∞ olur.',
          'f′(x) = (1 − x)e⁻ˣ ⇒ kritik nokta x = 1. x < 1 için f′ > 0, x > 1 için f′ < 0; (1, 1/e) mutlak ve yerel maksimumdur.',
          'f″(x) = (x − 2)e⁻ˣ ⇒ x < 2 için aşağı konkav, x > 2 için yukarı konkav; büküm noktası (2, 2/e²).'
        ], 'Sağ yatay asimptot y = 0; maksimum (1, 1/e); büküm (2, 2/e²)', R`\lim_{x\to+\infty}\frac{x}{e^x}=0,\qquad f'(x)=(1-x)e^{-x},\qquad f''(x)=(x-2)e^{-x}`),
        example('Köklü ve çift yatay asimptotlu eğri analizi', 'f(x) = x / √(x² + 1) fonksiyonunu tam olarak incele.', [
          'Payda ≥ 1 olduğu için tanım kümesi ℝ, düşey asimptot yok; tek fonksiyon olup orijinden geçer.',
          'Uç davranış: √(x²) = |x| olduğundan x → +∞ iken 1, x → −∞ iken −1 yatay asimptotları çıkar.',
          'f′(x) = 1 / (x² + 1)^(3/2) > 0 her x için pozitiftir; fonksiyon tüm ℝ’de kesin artandır ve yerel ekstremumu yoktur.',
          'f″(x) = −3x / (x² + 1)^(5/2) ⇒ x < 0 için yukarı konkav, x > 0 için aşağı konkav; (0,0) büküm noktasıdır.'
        ], 'Yatay asimptotlar y = 1 (sağ) ve y = −1 (sol); daima artan; büküm (0,0)', R`\lim_{x\to\pm\infty}\frac{x}{|x|\sqrt{1+1/x^2}}=\pm 1,\qquad f'(x)=\frac{1}{(x^2+1)^{3/2}}>0,\qquad f''(x)=\frac{-3x}{(x^2+1)^{5/2}}`)
      ],
      questions: [
        quiz('curve-analysis-1', 'Fonksiyon kritik noktada sürekli, f′ bu noktanın solunda negatif ve sağında pozitifse ne olur?', ['Yerel maksimum','Düşey asimptot','Yerel minimum','Mutlaka büküm'], 2, 'Fonksiyon azalıştan artışa geçer. Uygun süreklilik koşuluyla birinci türev testi yerel minimum verir.'),
        quiz('curve-analysis-2', 'f″(c)=0 tek başına neyi gösterir?', ['Kesin büküm','Kesin maksimum','Kesin minimum','İleri inceleme gereken aday'], 3, 'Konkavlık işaret değişimi ayrıca kontrol edilir. x⁴’te ikinci türev sıfır olduğu hâlde büküm yoktur.'),
        quiz('curve-analysis-3', '(x²+1)/x fonksiyonunun eğik asimptotu nedir?', ['y=x','y=0','x=0','y=x+1'], 0, 'İfade x+1/x’tir. f(x)−x=1/x sonsuzda sıfıra gider; y=x eğik, x=0 düşey asimptottur.'),
        quiz('curve-analysis-4', 'f(x)=(x²+1)/(x−1) grafiği x>1 için y=x+1’e göre nerededir?', ['Üstünde','Altında','Asimptotla çakışır','Sürekli taraf değiştirir'], 0, 'Fonksiyon ile doğrunun farkı 2/(x−1)>0 olduğundan sağ dal doğrunun üstündedir.'),
        quiz('curve-analysis-5', 'f(x) = x e⁻ˣ fonksiyonu hangi noktada büküm (enfleksiyon) noktasına sahiptir?', ['x = 0', 'x = 1', 'x = 2', 'Büküm noktası yoktur'], 2, 'f″(x) = (x−2)e⁻ˣ ifadesi x = 2’de (−)’den (+)’ya işaret değiştirir ve f süreklidir; büküm (2, 2/e²).'),
        quiz('curve-analysis-6', 'f(x) = x / √(x² + 4) fonksiyonunun yatay asimptotları nelerdir?', ['Yalnız y = 1', 'y = 1 ve y = −1', 'y = 2 ve y = −2', 'Yatay asimptotu yoktur'], 1, 'Kökten |x| çıkar; x → +∞ için 1, x → −∞ için −1 olur.')
      ], checklist: ['Kritik sayıdan sonra türev işaret değişimini kontrol ediyorum.', 'Büküm için konkavlık değişimi ve tanımlı sürekli nokta arıyorum.', 'İkinci türev testinin kararsız durumunu tanıyorum.', 'Delik ile düşey asimptotu ayırıyorum.', 'Grafikte tüm y koordinatlarını özgün fonksiyondan hesaplıyorum.']
    }
  ];
  window.MAT1_CONTENT = {
    scopeNote: 'Bu özgün çalışma içeriği YTÜ İstatistik MAT1001 ders bilgi formundaki tek değişkenli konulara göre hazırlanmıştır; integral, sonsuz seri ve çok değişkenli analiz içermez. Resmî çizelgede 8 ve 12. haftalar ara sınav, 16. hafta finaldir. Kesin sınav günleri ve şube kapsamları doğrulanmamıştır; 12. haftadaki Rolle/ODT başlıklarının ikinci sınava dâhil olduğu çıkarılamaz. Süreler kişisel çalışma önerisidir. Örnekler ve sorular bu çalışma için yazılmıştır; çıkmış YTÜ sorusu değildir. Bağlantılar destekleyici kaynaktır, videoların izlendiği iddia edilmez.',
    sources: [
      {title: 'YTÜ · MAT1001 İstatistik ders bilgi formu', url: 'https://bologna.yildiz.edu.tr/index.php?aid=11&id=1047&pid=9&r=course%2Fview', note: 'Resmî haftalık konu çerçevesi. Güncel şube sınav kapsamının yerine geçmez.'},
      {title: 'OpenStax · Kompleks sayılar', url: 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/2-4-complex-numbers', note: 'Kompleks işlem ve eşlenik için destekleyici okuma.'},
      {title: 'OpenStax · Reel sayı dizileri', url: 'https://openstax.org/books/calculus-volume-2/pages/5-1-sequences', note: 'Yalnız dizi bölümü; sonsuz seriler bu çalışma alanı dışında.'},
      {title: 'BUders · Tanım ve görüntü kümesi', url: 'https://www.buders.com/altsayfa/tanim_ve_goruntu_kumesi_bulma.html', note: 'Türkçe konu ve soru videosu bağlantıları; videoların içeriği izlenerek doğrulanmadı.'},
      {title: 'BUders · Limit', url: 'https://www.buders.com/altsayfa/limit.html', note: 'Limit tanımı ve yöntemler için destekleyici bağlantı listesi.'},
      {title: 'BUders · Rolle ve Ortalama Değer Teoremi', url: 'https://www.buders.com/altsayfa/rolle_ve_ortalama_deger_teoremi.html', note: 'Varsayımlar ve örnek bağlantıları. İkinci sınava dâhil olduğu kesinleştirilmedi.'},
      {title: 'BUders · Hiperbolik fonksiyonlar', url: 'https://www.buders.com/altsayfa/hiperbolik_fonksiyonlar.html', note: 'Tanımlar ve türevler destekleyicidir; sayfadaki integral başlıkları kapsam dışıdır.'},
      {title: 'OpenStax · Sonsuzda limit ve asimptotlar', url: 'https://openstax.org/books/calculus-volume-1/pages/4-6-limits-at-infinity-and-asymptotes', note: 'Derece karşılaştırması, grafiklerin uç davranışı ve asimptotlar için ek okuma.'},
      {title: 'OpenStax · Türev ve grafik şekli', url: 'https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph', note: 'Kritik noktalar, türev testleri, konkavlık ve büküm için destekleyici okuma.'},
      {title: 'MIT OCW · Single Variable Calculus', url: 'https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/', note: 'Yalnız türev ve uygulamaları bölümleri. Buradaki örnekler MIT veya YTÜ çıkmış soruları olarak sunulmaz.'}
    ],
    modules
  };
})();
