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
        section('Sayı kümeleri ve aralık okuma', 'Doğal sayılar tam sayıların, tam sayılar rasyonel sayıların, rasyonel sayılar reel sayıların içindedir. Rasyonel sayılar iki tam sayının, paydası sıfır olmayan oranı olarak yazılır; √2 gibi irrasyoneller böyle yazılamaz. Aralık gösterimi bir eşitsizliği sayı doğrusuna çevirir. Köşeli ayraç sınırın içerildiğini, parantez dışlandığını anlatır; sonsuzluk bir reel uç nokta değildir.', R`\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R},\qquad [a,b)=\{x:a\le x<b\}`, 'Kümeleri ve uç noktaları birbirinden ayır.', '−2 ≤ x < 3 ifadesinde −2 izinlidir, 3 değildir. Sol sınırı kapalı, sağ sınırı açık işaretle.', 'Aynı anda sağlanacak iki koşul için kesişim, alternatif koşullar için birleşim kullan. x > 0 ve x ≤ 2 koşulları (0,2] verir.', 'x ≤ −1 veya x > 2 hangi aralıktır?', '(−∞,−1] ∪ (2,∞). −1 dâhil, 2 hariçtir.', '∞ ve −∞ yanında daima parantez kullan; sonsuzluk kümeye eklenen bir sayı değildir.'),
        section('Mutlak değer bir uzaklıktır', 'Mutlak değer bir sayının sıfıra uzaklığını ölçer; |x−a| ise x ile a arasındaki uzaklıktır. Bu nedenle küçük uzaklık bir aralığın içini, büyük uzaklık dışını tarif eder. Karekökle kare birbirini kaldırırken işaret bilgisi korunmalıdır: √(x²)=|x|. Eşitsizliği negatif bir sayıyla çarpmak sıralamayı tersine çevirir.', R`|x-a|<r\iff a-r<x<a+r\quad(r>0),\qquad\sqrt{x^2}=|x|`, 'Mutlak değerli koşulu iki uçlu eşitsizliğe dönüştür.', '|2x−4| ≤ 6 için önce 2|x−2| ≤ 6 yaz. Pozitif 2 ile bölmek eşitsizlik yönünü değiştirmez.', '|x−2| ≤ 3 demek −3 ≤ x−2 ≤ 3 demektir. Her tarafa 2 ekleyince −1 ≤ x ≤ 5 bulunur.', '|x+1| > 2 için çözüm nedir?', 'x < −3 veya x > 1; çözüm (−∞,−3) ∪ (1,∞).', '|u| > r koşulunu −r < u < r biçiminde yazma; bu küçük uzaklığın koşuludur.'),
        section('Kompleks sayılarda işlem ve eşlenik', 'Reel sayılarda çözümü olmayan x²=−1 denklemi için i²=−1 birimi tanımlanır. z=a+bi biçiminde a reel, b sanal kısım katsayısıdır. Toplama bileşen bileşen, çarpma dağıtma özelliğiyle yapılır. Bölmede payda eşleniğiyle çarpılır; z ile eşleniğinin çarpımı a²+b² olduğundan sıfır olmayan payda reel hâle gelir.', R`i^2=-1,\quad\overline{a+bi}=a-bi,\quad z\bar z=a^2+b^2,\quad\frac{1}{z}=\frac{\bar z}{|z|^2}\ (z\ne0)`, 'i² ve eşlenik yardımıyla sonucu a+bi biçiminde yaz.', '(2+i)(1−3i) ifadesini 2−6i+i−3i² olarak aç. i² yerine −1 koy.', 'Reel terimleri 2+3=5, sanal katsayıları −6+1=−5 olarak topla. Sonuç 5−5i olur.', '1/(1+i) nedir?', '(1−i)/2. Pay ve paydayı 1−i ile çarpınca payda 1−i²=2 olur.', 'Sanal kısım katsayısı b ile bi terimini ayır; i²=1 yazmak tüm işaretleri bozar.'),
        section('Modül, argüman ve kutupsal gösterim', 'a+bi sayısı düzlemde (a,b) noktasıdır; modülü orijine uzaklığıdır. Sıfır olmayan sayının argümanı pozitif reel eksenden ölçülen açıdır ve 2π katları kadar değişebilir. Kutupsal gösterimde çarpım modülleri çarpar, açıları toplar. Argüman bulurken yalnız arctan(b/a) yeterli değildir; noktanın bölgesi ve a=0 durumu ayrıca incelenir.', R`|z|=\sqrt{a^2+b^2},\quad z=r(\cos\theta+i\sin\theta),\quad z^n=r^n(\cos n\theta+i\sin n\theta)`, 'Düzlem geometrisiyle kuvvet hesabını ilişkilendir.', 'z=−1+i için r=√2. Nokta ikinci bölgede olduğu için bir argüman 3π/4 olur.', 'z² için modül 2, açı 3π/2 olur. cos(3π/2)=0 ve sin(3π/2)=−1 olduğundan z²=−2i.', '|−3+4i| kaçtır?', '5; uzaklık √(9+16)=5 olur.', 'Sıfırın modülü 0, argümanı tanımsızdır. De Moivre formülünde burada n tam sayı olarak kullanılır; negatif n için z ≠ 0 gerekir.'),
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
        section('Dizi: doğal sayı girdili fonksiyon', 'Bir dizi, n doğal sayısına bir reel sayı aₙ atar. Genel terim verilirse her terim doğrudan hesaplanabilir; özyinelemeli tanımda başlangıç terimiyle birlikte önceki terim kullanılır. İndisin nereden başladığı önemlidir: n=1 ile n=0 farklı ilk terimler verebilir. Dizi terimlerini incelemek, terimleri toplayan sonsuz seri incelemek değildir; burada seri konusu yoktur.', R`a_n=\frac{n}{n+1}\ (n\ge1),\qquad a_1=\frac12,\ a_2=\frac23,\ a_3=\frac34`, 'Tanımdan doğru ilk terimleri üret.', 'a₁=1 ve aₙ₊₁=(aₙ+2)/2 verildiğinde başlangıç değeri hazırdır. Önce n=1 ile a₂=3/2 bulunur.', 'Sonra a₃=(3/2+2)/2=7/4 hesaplanır. Özyinelemede aₙ yerine yanlışlıkla n yazılmaz.', 'aₙ=(−1)ⁿ/n, n≥1 için ilk iki terim nedir?', 'a₁=−1 ve a₂=1/2. Üstteki işaret indisin tek veya çift olmasına bağlıdır.', 'Dizi tanımında paydanın tüm izinli indislerde sıfırdan farklı olduğunu kontrol et.'),
        section('Monotonluk: ardışık fark veya oran', 'aₙ₊₁−aₙ ≥ 0 tüm indislerde sağlanırsa dizi azalmayandır; sıkı pozitifse kesin artandır. Fark testi terimlerin işaretinden bağımsızdır. Oran testiyle aₙ₊₁/aₙ ≥ 1 sonucundan artış çıkarmak için aₙ>0 olmalıdır. Negatif veya sıfır terimlerde oran yönü değişebilir ya da oran tanımsız olabilir.', R`a_{n+1}-a_n\ge0\Rightarrow a_n\text{ azalmayan};\quad a_n>0:\ \frac{a_{n+1}}{a_n}\ge1\iff a_{n+1}\ge a_n`, 'Birkaç terimden tahmin etmek yerine tüm n için işaret kanıtla.', 'aₙ=n/(n+1) için aₙ₊₁−aₙ=(n+1)/(n+2)−n/(n+1) yaz.', 'Ortak paydada pay (n+1)²−n(n+2)=1, payda pozitiftir. Fark pozitif olduğundan dizi kesin artar.', 'aₙ=−n dizisinde oran (n+1)/n>1 iken dizi artar mı?', 'Hayır. aₙ negatiftir; fark aₙ₊₁−aₙ=−1 olduğundan dizi azalır.', 'İlk üç terimin artması tek başına tüm dizinin monoton olduğunu kanıtlamaz.'),
        section('Limit ve yakınsaklığın anlamı', 'aₙ→L demek, istediğin kadar küçük pozitif hata payı seçildiğinde yeterince ileride bütün terimlerin L’ye o hatadan daha yakın olmasıdır. İlk birkaç terim veya sonlu sayıda değişiklik limitin değerini belirlemez. Yakınsak diziler sınırlıdır; fakat sınırlı olmak tek başına yakınsamayı sağlamaz. Örneğin (−1)ⁿ iki farklı değerde salındığı için yakınsamaz.', R`\forall\varepsilon>0\ \exists N:\ n\ge N\Rightarrow |a_n-L|<\varepsilon`, 'Limit hesabını hata küçültme fikrine bağla.', 'aₙ=1/n ve L=0 için hata |aₙ−0|=1/n olur.', '1/n<ε için n>1/ε yeterlidir. ε=0,01 seçilirse n≥101 koşulu tüm sonraki terimleri istenen aralığa sokar.', '(−1)ⁿ dizisinin çift ve tek indisli alt dizileri neye yaklaşır?', 'Çift indisler 1’e, tek indisler −1’e eşittir. Farklı alt dizi limitleri nedeniyle ana dizinin limiti yoktur.', '“Sınırlı” ile “yakınsak” eş anlamlı değildir; yakınsaklık tek bir değere yaklaşmayı gerektirir.'),
        section('Sınırlı monoton diziler ve limit hesabı', 'Üstten sınırlı azalmayan bir reel dizi sonlu bir limite yakınsar; alttan sınırlı artmayan dizi için de benzer sonuç vardır. Özyinelemede önce bu koşullar gösterilir, sonra limit denklemine geçilir. Denklem birden fazla aday verebilir; başlangıç ve sınırlar uygun adayı seçer. Rasyonel genel terimlerde en büyük n kuvvetine bölmek ise limit hesabını doğrudan sadeleştirir.', R`a_n\nearrow,\ a_n\le M\Rightarrow a_n\to L\le M;\qquad \frac{2n+1}{n+3}=\frac{2+1/n}{1+3/n}\to2`, 'Yakınsaklık kanıtı ile limit adayını ayır.', 'a₁=1, aₙ₊₁=(aₙ+2)/2 için 1≤aₙ<2 özelliği tümevarımla korunur.', 'Fark (2−aₙ)/2>0 olduğundan dizi artar ve üstten sınırlıdır. Artık L=(L+2)/2 yazılabilir; L=2 bulunur.', 'aₙ=n dizisi artandır; neden sonlu limite yakınsamaz?', 'Üstten sınırlı değildir. Monotonluk tek başına sonlu yakınsaklık sağlamaz; terimler +∞ yönünde büyür.', 'Limitin varlığını göstermeden aₙ ve aₙ₊₁ yerine L yazmak yalnızca aday üretir.'),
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
        section('Tanım kümesi ve görüntü kümesi', 'Fonksiyon her izinli girdiye tek bir çıktı atar. Tanım kümesi hangi x değerlerinin kullanılabileceğini, görüntü kümesi bu girdilerle gerçekten elde edilen y değerlerini söyler. Reel karekökte iç en az sıfır, logaritmada iç kesin pozitif, paydada ifade sıfırdan farklı olmalıdır. Birden fazla kısıt aynı anda varsa koşulların kesişimi alınır.', R`\sqrt{u(x)}:\ u(x)\ge0,\quad \ln u(x):\ u(x)>0,\quad \frac{1}{v(x)}:\ v(x)\ne0`, 'İşlem yapmadan izinli girdileri bul.', 'f(x)=√(x−1)/(x−3) için x≥1 ve x≠3 şartlarını ayrı yaz.', 'Kesişim [1,3)∪(3,∞) olur. Görüntüyü bulmak ayrı bir problemdir; bu aralık y değerleri değildir.', 'f(x)=x², x∈[−2,1] için görüntü kümesi nedir?', '[0,4]. Minimum 0, x=0’da; maksimum 4, x=−2’de alınır.', 'İfadeyi sadeleştirmek başlangıçta yasaklanan girdileri kendiliğinden geri kazandırmaz.'),
        section('İşlemler, bileşke ve ters fonksiyon', 'Toplam ve çarpım için iki fonksiyonun ortak tanım kümesi kullanılır; bölümde ikinci fonksiyonun değeri de sıfır olmamalıdır. Bileşkede önce iç fonksiyon hesaplanır ve bu sonucun dış fonksiyonun tanım kümesine girmesi gerekir. Ters fonksiyon ancak seçilen tanım kümesinde bire bir olan fonksiyon için kurulabilir. Ters fonksiyon gösterimi f⁻¹, 1/f anlamına gelmez.', R`(f\circ g)(x)=f(g(x)),\quad D_{f\circ g}=\{x\in D_g:g(x)\in D_f\}`, 'İşlem sırasını ve bileşkenin ek kısıtını belirle.', 'f(u)=√u ve g(x)=x−2 için f(g(x))=√(x−2). g her reelde tanımlı olsa da dış kök x≥2 ister.', 'Ters bulurken y=f(x) denkleminde x’i çöz; sonra değişkenlerin adını değiştir. f(x)=2x+3 için f⁻¹(y)=(y−3)/2 olur.', 'f(x)=x², x≥0 için ters fonksiyon nedir?', 'f⁻¹(x)=√x, x≥0. Tanım kümesi tüm reel olsaydı x² bire bir olmazdı.', 'Bileşkede f∘g ve g∘f genellikle farklıdır; yalnız formül değil tanım kümesi de değişir.'),
        section('Simetri ve grafik dönüşümleri', 'Tanım kümesi sıfıra göre simetrikse f(−x)=f(x) çiftliği, f(−x)=−f(x) tekliği test eder. Çift fonksiyon y eksenine, tek fonksiyon orijine göre simetriktir. f(x−a)+b grafiği a birim sağa ve b birim yukarı öteleyerek elde edilir. İç değişken dönüşümü yatay eksende ters yönde görünür; noktalarla kontrol bu karışıklığı önler.', R`f(-x)=f(x)\Rightarrow\text{çift},\quad f(-x)=-f(x)\Rightarrow\text{tek},\quad y=f(x-a)+b`, 'Formülden simetriyi ve temel grafikten hareketi oku.', 'f(x)=x³−x için f(−x)=−x³+x=−f(x). Tanım kümesi ℝ simetriktir; fonksiyon tektir.', 'y=(x−2)²+1 için x=2 yazınca en küçük değer 1 olur. Parabolün tepe noktası (2,1)’dir.', 'y=|x+3| grafiğinin köşesi nerededir?', '(−3,0). İç ifade x=−3’te sıfır olur; grafik 3 birim sola kayar.', 'Sadece formüle bakıp çiftlik ilan etme; örneğin x²’nin [0,∞) ile kısıtlı tanım kümesi simetrik değildir.'),
        section('Parçalı, rasyonel ve trigonometrik grafikler', 'Parçalı fonksiyonda önce x’in hangi aralıkta olduğunu seçer, sonra o parçanın formülünü kullanırsın. Açık ve kapalı uçlar aynı x’te fonksiyon değerini belirler; iki farklı çıktı atanamaz. Rasyonel grafikte paydanın sıfırları tanım kümesinden çıkarılır ve sadeleşme sonrası delik ile düşey asimptot ayrılır. Trigonometrik grafikte periyot, genlik ve tanımsız açılar temel iskeleti verir; türev ve standart limitlerde açılar radyandır.', R`\sin(x+2\pi)=\sin x,\quad\cos(x+2\pi)=\cos x,\quad\tan x=\frac{\sin x}{\cos x}\ (\cos x\ne0)`, 'Grafiği formül ailesi ve aralık kısıtlarıyla kur.', 'f(x)=x+1 (x<0), f(x)=x² (x≥0) ise solda doğruyu, sağda parabolü çiz. (0,1) açık, (0,0) kapalı noktadır.', 'y=2sin(3x) için genlik 2, periyot 2π/3’tür. Periyot iç katsayıya bölünür; genlik ile karıştırılmaz.', 'tan x hangi x değerlerinde tanımsızdır?', 'x=π/2+kπ, k tam sayı. Bu noktalarda cos x=0 olur.', 'Parçalı grafikte sınır değerini rastgele bir parçadan alma; eşitliği içeren koşulu kullan.'),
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
        section('Limit ile nokta değeri farklıdır', 'x→a limiti, x’in a’ya yakın fakat a’dan farklı değerlerinde fonksiyonun davranışını inceler. f(a) tanımsız olsa bile limit var olabilir. İki taraflı sonlu limitin varlığı için sağ ve sol limitler aynı reel değere eşit olmalıdır. Parçalı fonksiyonlarda yaklaşma yönü hangi formülün kullanılacağını belirler.', R`\lim_{x\to a}f(x)=L\iff \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L`, 'Noktanın değerini ve çevresindeki davranışı ayrı hesapla.', 'f(x)=|x|/x için x>0 iken değer 1, x<0 iken −1’dir.', 'Sağ limit 1, sol limit −1 olduğundan x→0 iki taraflı limit yoktur. f(0)’a bir değer atamak bu farkı gidermez.', '(x²−1)/(x−1) için x→1 limiti var mı?', 'Evet, 2’dir. x≠1 çevresinde ifade x+1’e eşittir; başlangıç ifadesi x=1’de tanımsızdır.', 'Limitte x=a yazmak her zaman tanım değildir; yalnız süreklilik varsa doğrudan yerine koymak yeterlidir.'),
        section('Belirsizlikte cebirsel sadeleştirme', 'Yerine koyma 0/0 veriyorsa bu bir sonuç değil, mevcut biçimin limit hakkında karar vermediğini gösterir. Çarpanlara ayırma ortak sıfır çarpanını kaldırır; köklü ifadede eşlenik çarpımı kare farkını açığa çıkarır. Bu eşitlikler genellikle x=a dışında geçerlidir ve limit için yeterlidir. Payda limiti sıfırdan farklı hâle geldiğinde bölüm kuralı kullanılabilir.', R`\frac{x^2-a^2}{x-a}=x+a\ (x\ne a),\qquad (\sqrt u-\sqrt v)(\sqrt u+\sqrt v)=u-v`, 'Belirsizliği tanı ve uygun cebirsel aracı seç.', 'x→4 için (√x−2)/(x−4) ifadesi 0/0 verir. Eşlenik √x+2 ile genişlet.', 'Pay x−4 olur; x≠4 için sadeleşince 1/(√x+2) kalır. Sürekli yeni ifadenin limiti 1/4’tür.', 'x→2 iken (x²−4)/(x−2) limiti nedir?', '4. x²−4=(x−2)(x+2); x≠2 için ifade x+2 olur.', 'Toplamın içindeki terimleri ayrı ayrı “sadeleştiremezsin”; sadeleştirme ortak çarpanlar arasında yapılır.'),
        section('Sıkıştırma ve temel trigonometrik limit', 'Bir fonksiyon iki fonksiyon arasında kalıyor ve iki sınır aynı L değerine yaklaşıyorsa aradaki fonksiyon da L’ye yaklaşır. Özellikle mutlak değeri sıfıra giden bir ifadeyle sınırlamak salınımlı ifadeleri çözer. sin x/x→1 temel limiti radyan ölçüsüne dayanır. İçeride bir katsayı varsa oranı aynı iç ifadeye göre düzenlemek gerekir.', R`g(x)\le f(x)\le h(x),\ g,h\to L\Rightarrow f\to L;\qquad\lim_{u\to0}\frac{\sin u}{u}=1`, 'Salınımı kontrol et; temel limitin iç değişkenini eşleştir.', '|x²sin(1/x)|≤x² olduğundan −x²≤x²sin(1/x)≤x² yaz. İki sınır da x→0 için sıfıra gider.', 'sin(5x)/x=5·sin(5x)/(5x) yaz; u=5x→0 olduğundan kalan oran 1’e gider.', 'x→0 için sin(3x)/(2x) limiti nedir?', '3/2. İfade (3/2)·sin(3x)/(3x) biçimindedir.', 'sin(1/x) kendi başına limitli değildir; küçük bir çarpanla sıkıştırılabilmesi farklı bir durumdur.'),
        section('Epsilon–delta ile kesin tanım', 'Kesin tanımda önce çıktı için ε>0 hata toleransı verilir; sonra girdiler için uygun δ>0 yakınlık seçilir. 0<|x−a|<δ olduğunda |f(x)−L|<ε sağlanmalıdır. δ, ε’ye ve incelenen noktaya bağlı olabilir ama x’e bağlı seçilemez. Bu sıra, birkaç sayısal örnekten farklı olarak a’ya yeterince yakın bütün girdileri kapsar.', R`\forall\varepsilon>0\ \exists\delta>0:\quad 0<|x-a|<\delta\Rightarrow |f(x)-L|<\varepsilon`, 'Çıktı hatasını girdi uzaklığıyla üstten sınırla.', 'f(x)=3x+1, a=2, L=7 için |f(x)−7|=3|x−2| elde edilir.', 'δ=ε/3 seç. 0<|x−2|<δ ise hata 3|x−2|<3δ=ε olur; tüm ε>0 için kanıt tamamdır.', 'f(x)=2x ve a=1 için hangi δ seçimi yeterlidir?', 'δ=ε/2 yeterlidir; |2x−2|=2|x−1|<2δ=ε.', 'δ=ε/x gibi x’e bağlı bir seçim, yakın çevredeki tüm x’leri tek bir δ ile denetleme şartını sağlamaz.'),
        section('Sonsuz limit ve sonsuzda limit', 'x→a iken değerlerin sınırsız büyümesi sonsuz limittir; x→∞ ise girdinin sınırsız büyümesidir. Bunlar farklı sorulardır. Rasyonel ifadelerde sonsuzda en yüksek kuvvete bölmek baskın terimleri görünür kılar. Bir paydanın sıfıra yaklaşması tek başına +∞ sonucunu vermez; payın ve paydanın yaklaşma yönündeki işaretleri incelenir.', R`\lim_{x\to0^+}\frac1x=+\infty,\quad\lim_{x\to0^-}\frac1x=-\infty,\quad\lim_{x\to\infty}\frac{2x+1}{x-3}=2`, 'Girdi mi çıktı mı büyüyor belirle; yönlere göre işaret kontrolü yap.', 'x→−∞ için √(x²+1)/x ifadesinde kökten |x| çıkar: (|x|/x)√(1+1/x²).', 'Negatif x için |x|/x=−1 olduğundan limit −1’dir. Pozitif sonsuzda aynı ifade +1’e yaklaşır.', 'x→0 için 1/x² hangi yönde büyür?', 'Her iki yandan +∞. Payda pozitif ve sıfıra yaklaşır.', '∞ bir reel sayı değildir; ∞−∞ ve ∞/∞ için sıradan sayı aritmetiği yapılamaz.'),
        section(
          'Sonsuzda rasyonel fonksiyonlar ve derece karşılaştırması',
          'Payda derecesi daha büyükse bölüm sıfıra yaklaşır. Dereceler eşitse baş katsayıların oranı kalır. Payın derecesi büyükse baskın oran bir x kuvveti içerir. Sonucun işareti hem katsayıya hem yaklaşma yönüne bağlıdır. Örneğin x ve x², negatif sonsuzda farklı işaretlidir.',
          R`\frac{a_nx^n+\cdots}{b_mx^m+\cdots}\ \sim\ \frac{a_n}{b_m}x^{n-m}\qquad(x\to\pm\infty)`,
          'Pay ve paydanın en büyük kuvvetlerini belirle.',
          '(3x+1)/(x²+4) için payı ve paydayı x² ile böl. Paydaki her terim sıfıra gider.',
          '(3x³+1)/(x²+4) için aynı bölme payda 1’e, pay 3x’e yakın davranır. x→−∞ yönünde sonuç −∞ olur.',
          'x→−∞ için (2x⁴+1)/(x²+2) neye gider?',
          '+∞. Baskın oran 2x² ve x² iki uçta da pozitiftir.',
          'Eşit derece kuralını payın derecesi daha büyük olan kesirlere uygulama.'
        ),
        section(
          'Negatif sonsuzda kökten mutlak değer çıkarma',
          'Karekökün değeri sıfır veya pozitiftir. Bu yüzden √(x²)=|x| olur. Kök içinde x² ortak çarpansa dışarı |x| çıkar. Sağ uçta |x|=x, sol uçta |x|=−x. Payda x gibi tek kuvvetli bir terim içeriyorsa bu fark limitin işaretini değiştirebilir.',
          R`\sqrt{ax^2+b}=|x|\sqrt{a+b/x^2},\qquad \frac{|x|}{x}=\begin{cases}1 & x>0\\-1 & x<0\end{cases}`,
          'Kökü sadeleştirdikten sonra iki ucu ayrı değerlendir.',
          '√(4x²+1)/x ifadesini (|x|/x)√(4+1/x²) olarak yaz.',
          'Köklü kısım iki yönde de 2’ye gider. |x|/x sağda 1, solda −1 olduğu için limitler sırasıyla 2 ve −2 olur.',
          'x→−∞ için √(x⁴+1)/x² limiti nedir?',
          '1. √(x⁴)=|x²|=x² olduğu için oran √(1+1/x⁴) biçimine gelir.',
          'Kökü x ile sadeleştirmeden önce x’in işaretini yaz.'
        ),
        section(
          'Sonsuzda köklü fark ve eşlenik',
          'Ayrı ayrı büyüyen iki terimin farkı bir sayıya yaklaşabilir. Kökleri doğrudan en büyük kuvvetleriyle değiştirirsen kalan sabiti kaybedebilirsin. Eşlenik çarpımı köklü farkı bir bölüme çevirir ve kalan terimleri görünür kılar.',
          R`\sqrt{A}-\sqrt{B}=\frac{A-B}{\sqrt A+\sqrt B}\qquad(\sqrt A+\sqrt B\ne0)`,
          'Köklerin farkını önce cebirsel olarak dönüştür.',
          'x→+∞ yönünde √(x²+4x)−x için eşlenikle genişlet. Pay 4x olur.',
          'Pozitif x için paydayı x ile ölçekle. Kalan ifade 4/[√(1+4/x)+1] ve limit 2’dir.',
          'x→+∞ için √(x²+4)−x limitini aynı yöntemle bulabilir misin?',
          '0. Eşlenikten sonra pay 4 kalır ve payda sınırsız büyür.',
          '√(x²+4x) ile x aynı hızda büyüse bile aralarındaki farkın sıfıra gittiğini varsayma.'
        ),
        section(
          'Sonsuzda sıkıştırma ve yatay asimptot',
          'Bir salınımın genliği sıfıra küçülüyorsa sıkıştırma teoremi sonlu limit verebilir. Örneğin sin x sürekli salınır. sin(x)/x ise x pozitif yönde büyüdükçe genişliği küçülen bir aralıkta kalır. Sonlu sağ veya sol uç limiti, o yönde yatay asimptotu belirler.',
          R`-\frac1x\le\frac{\sin x}{x}\le\frac1x\quad(x>0),\qquad \lim_{x\to+\infty}\frac{\sin x}{x}=0`,
          'Salınımı sınırlayan ve sıfıra giden bir üst sınır bul.',
          'Önce |sin x|≤1 yaz. x>0 için |sin(x)/x|≤1/x elde edilir.',
          '1/x sıfıra yaklaştığı için sin(x)/x de sıfıra yaklaşır. Bu yönde yatay asimptot y=0’dır.',
          'x→+∞ için 2+cos(x)/x hangi değere yaklaşır?',
          '2. |cos(x)/x|≤1/x olduğundan salınan terim sıfıra gider.',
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
        section('Bir noktada ve aralıkta süreklilik', 'İç noktada süreklilik için fonksiyonun değeri tanımlı, iki taraflı limiti var ve limit bu değere eşit olmalıdır. Bu üç koşuldan biri bozulursa süreklilik yoktur. Kapalı bir aralığın uçlarında yalnız aralığın içinden gelen tek taraflı limit kullanılır. Polinomlar her reelde, rasyonel fonksiyonlar paydanın sıfır olmadığı yerde süreklidir.', R`f\text{, }a\text{’da sürekli}\iff\lim_{x\to a}f(x)=f(a)`, 'Değer, limit ve eşitliği üç ayrı satırda denetle.', 'f(x)=(x²−1)/(x−1), x≠1 ve f(1)=2 için nokta değeri 2’dir.', 'Limit x+1 üzerinden 2 bulunur. Değerle limit eşleştiği için tamamlanmış fonksiyon x=1’de süreklidir.', 'Aynı ifadede f(1)=5 seçilse sürekli olur mu?', 'Hayır. Limit 2 kalır; f(1)=5 ile eşit olmadığı için süreklilik bozulur.', 'Tanımlı olmak süreklilik için gereklidir ama tek başına yeterli değildir.'),
        section('Süreksizlik çeşitleri', 'Giderilebilir süreksizlikte sonlu iki taraflı limit vardır, fakat nokta değeri yoktur veya yanlış atanmıştır. Sıçrama süreksizliğinde sağ ve sol limitler sonludur ama farklıdır. Sonsuz davranışta en az bir yanda değerler sınırsızlaşır; salınımlı davranışta ise bir yana yaklaşırken bile tek limite yerleşilmeyebilir. Sadece bir nokta değerini değiştirmek yalnız giderilebilir türü onarabilir.', R`\text{Giderilebilir: }\lim_{x\to a}f(x)=L\in\mathbb R,\quad f(a)\text{ eksik veya }f(a)\ne L`, 'Önce yön limitlerini bul, sonra türü adlandır.', 'f(x)=0 (x<0), f(x)=1 (x≥0) için sol limit 0, sağ limit 1’dir; sıçrama vardır.', 'g(x)=sin(1/x) için x→0 yaklaşımında değerler salınır. Bu, yalnız bir atama yapılarak giderilemez.', '1/x fonksiyonunun 0 çevresindeki süreksizliği bir değer atamasıyla giderilebilir mi?', 'Hayır. Sol ve sağ tarafta sınırsız davranış vardır; sonlu ortak limit yoktur.', 'Her tanımsız noktaya “delik” deme; düşey asimptot ve salınım farklı davranışlardır.'),
        section('Parçalı fonksiyonda parametre seçimi', 'Parçalı tanımın birleşme noktasında her parçanın kendi yönünden limiti alınır. Süreklilik için sol limit, sağ limit ve eşitliği içeren parçanın değeri aynı olmalıdır. Bir parametre bazen bu eşitliği sağlar, bazen koşullar çeliştiği için çözüm yoktur. Birleşme dışındaki noktalar da ilgili parçanın doğal tanım kümesine göre değerlendirilir.', R`\lim_{x\to a^-}f(x)=f(a)=\lim_{x\to a^+}f(x)`, 'Parametreyi süreklilik eşitliğinden bul.', 'f(x)=2x+k (x<1), f(x)=x² (x≥1) için sol limit 2+k; sağ limit ve değer 1’dir.', '2+k=1 denklemi k=−1 verir. Seçilen k için üç değerin de 1 olduğunu geri kontrol et.', 'f(x)=ax+1 (x<2), f(x)=5 (x≥2) için a nedir?', 'a=2. Sol limit 2a+1, sağ limit ve f(2) 5 olduğundan 2a+1=5.', 'Birleşme noktasını içermeyen parçaya doğrudan f(a) diye etiket koyma; oradan yalnız yön limiti gelir.'),
        section('Ara Değer Teoremi ve kök varlığı', 'Kapalı [a,b] aralığında sürekli fonksiyon, uç değerleri arasındaki her değeri en az bir kez alır. Özellikle uç değerlerin işaretleri zıtsa arada en az bir kök vardır. Teorem kökün tam yerini veya tekliğini tek başına söylemez. Süreklilik şartı kritik olduğundan, aralık içindeki payda sıfırı veya sıçrama varsa bu gerekçe kullanılamaz.', R`f\in C[a,b],\ f(a)f(b)<0\Rightarrow\exists c\in(a,b):f(c)=0`, 'Kök çözmeden varlığını güvenceye al.', 'f(x)=x³+x−1 polinom olduğundan [0,1] üzerinde süreklidir. f(0)=−1 ve f(1)=1 hesaplanır.', 'İşaret değişimi ve süreklilik birlikte (0,1)’de en az bir kök verir. Teklik için ayrıca örneğin kesin artış kanıtı gerekir.', '1/x için f(−1)<0<f(1) olmasına rağmen neden [−1,1]’de bu teorem uygulanamaz?', 'x=0 aralık içindedir ve fonksiyon orada tanımsızdır; kapalı aralıkta süreklilik şartı sağlanmaz.', 'İşaret değişimi tek başına kök kanıtı değildir; aralık boyunca süreklilik kontrolünü atlama.'),
        section(
          'Parçalı fonksiyonda önce süreklilik, sonra türev',
          'Bir birleşme noktasında türev aranıyorsa önce iki limitin nokta değeriyle uyuştuğunu kontrol et. Süreklilik sağlanınca sol ve sağ fark oranlarını karşılaştır. Parçaların türevleri eşit olsa bile nokta değeri yanlış seçilmişse fark oranı sonlu bir değere yaklaşmayabilir.',
          R`f'_-(a)=\lim_{h\to0^-}\frac{f(a+h)-f(a)}h,\quad f'_+(a)=\lim_{h\to0^+}\frac{f(a+h)-f(a)}h`,
          'Değer koşulunu ve eğim koşulunu ayrı denklemler olarak yaz.',
          'x<0 için ax+b, x≥0 için x²+1 olsun. Süreklilik b=1 koşulunu verir.',
          'b=1 iken sol fark oranı a, sağ fark oranı h olur. Sağdan limit 0 olduğundan türev için a=0 gerekir.',
          'b=1 ve a=2 seçilirse fonksiyon x=0’da nasıl davranır?',
          'Süreklidir. Sol türev 2, sağ türev 0 olduğu için türevlenebilir değildir.',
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
        section('Fark oranından türeve', 'İki nokta arasındaki ortalama değişim, çıktı farkının girdi farkına oranıdır. İkinci nokta birinciye yaklaştırıldığında bu oran sonlu bir limite gidiyorsa türev elde edilir. Türev, grafiğin o noktadaki teğet eğimi ve anlık değişim hızıdır. Türevi tanımdan hesaplarken h sıfıra yaklaşır fakat sadeleştirme sırasında sıfır değildir.', R`f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}`, 'Fark oranında önce parantezleri aç, sonra h’yi sadeleştir.', 'f(x)=x² için f(a+h)−f(a)=(a+h)²−a²=2ah+h² yaz.', 'h≠0 için oran 2a+h olur. h→0 limiti f′(a)=2a verir; en başta h=0 koymak 0/0 üretirdi.', 'f(x)=3x+1 için fark oranı ve türev nedir?', '[3(a+h)+1−(3a+1)]/h=3; türev her noktada 3’tür.', 'f(a+h) ifadesi f(a)+f(h) değildir; fonksiyonun bütün girdisini a+h ile değiştir.'),
        section('Tek taraflı türev ve süreklilik ilişkisi', 'Bir iç noktada türev için sağ ve sol fark oranları aynı sonlu değere yaklaşmalıdır. Köşe noktasında yön eğimleri farklı olabilir; dik teğette oran sonlu bir sayıya yaklaşmayabilir. Türevlenebilirlik sürekliliği gerektirir, fakat süreklilik türevlenebilirliği garanti etmez. Parçalı fonksiyonda önce süreklilik sağlanmalı, sonra yön türevleri eşleştirilmelidir.', R`f'_-(a)=f'_+(a)\in\mathbb R\Rightarrow f'(a)\text{ var};\qquad f\text{ türevlenebilir}\Rightarrow f\text{ sürekli}`, 'Değer uyumunu kontrol et, ardından eğimleri karşılaştır.', 'f(x)=|x| sıfırda süreklidir. h>0 için |h|/h=1; h<0 için |h|/h=−1.', 'İki yön türevi eşit olmadığı için f′(0) yoktur. Süreklilik köşeyi ortadan kaldırmaz.', 'f(x)=x^(1/3) sıfırda sürekli olmasına rağmen sonlu türevi var mı?', 'Hayır. Fark oranı h^(1/3)/h=1/|h|^(2/3) sınırsız büyür; sonlu türev yoktur.', 'Yalnız sağ ve sol parçaların türev formüllerini eşitlemek yetmez; başlangıç fonksiyonu birleşmede sürekli olmalı.'),
        section('Teğet ve normal doğruları', 'Teğet doğrusunun eğimi, sonlu türev varsa f′(a)’dır ve doğru mutlaka (a,f(a)) noktasından geçer. Normal doğru bu teğete diktir; sıfırdan farklı sonlu eğim için normal eğimi −1/f′(a) olur. Yatay teğetin normali düşeydir ve eğim biçiminde yazılamaz. Noktayı ve eğimi ayrı hesaplayıp nokta-eğim denklemine yerleştirmek işlem hatasını azaltır.', R`y-f(a)=f'(a)(x-a),\qquad m_N=-\frac1{f'(a)}\quad(f'(a)\ne0)`, 'Doğrunun noktasını ve eğimini ayrı belirle.', 'f(x)=x², a=1 için nokta (1,1), teğet eğimi 2’dir; y−1=2(x−1).', 'Normal eğimi −1/2 olur; y−1=−(x−1)/2. İki eğimin çarpımı −1 ile dikliği kontrol et.', 'f′(a)=0 olduğunda normal doğru nedir?', 'x=a. Teğet yatay olduğundan ona dik normal düşeydir.', 'Teğet denklemine f(a) yerine f′(a) yazma; biri yükseklik, diğeri eğimdir.'),
        section('Lineerleştirme ve diferansiyel', 'Türevlenebilir bir fonksiyon, dayanak noktaya yakınken teğet doğrusu ile yaklaşık hesaplanabilir. Girdi değişimi dx için doğrusal çıktı tahmini dy=f′(a)dx olur. Gerçek değişim Δy=f(a+dx)−f(a) ile dy genellikle aynı değildir; fark küçük girdi değişimlerinde göreli olarak küçülür. Yaklaşımın güvenilirliği dayanak noktasına yakınlığa ve fonksiyonun eğriliğine bağlıdır.', R`L(x)=f(a)+f'(a)(x-a),\quad dy=f'(a)\,dx,\quad f(a+h)=f(a)+f'(a)h+o(h)`, 'Hesabı kolay bir dayanak noktası seç ve küçük farkı kullan.', '√4,04 için f(x)=√x ve a=4 seç. f(4)=2, f′(4)=1/4, dx=0,04.', 'dy=(1/4)·0,04=0,01; dolayısıyla √4,04≈2,01. Bu bir yaklaşım olduğundan eşittir yerine yaklaşık işareti kullan.', '√9,06 için a=9 dayanağıyla doğrusal yaklaşım nedir?', '3+(1/6)·0,06=3,01. Türev f′(9)=1/6’dır.', 'dy ile gerçek Δy’yi özdeş sanma; doğrusal tahminin büyük aralıklarda iyi olacağı garanti değildir.'),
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
        section('Temel kurallar ve yüksek mertebe', 'Sabitin türevi sıfırdır; sabit katsayı dışarı alınabilir ve toplam terim terim türevlenir. Kuvvet kuralı, fonksiyonun reel olarak tanımlı ve türevlenebilir olduğu noktalar için uygulanır; negatif kuvvette sıfır zaten dışlanır. İkinci türev, ilk türevin tekrar türevidir ve eğimin nasıl değiştiğini anlatır. Her adımda türev mertebesini açık yazmak f ile f′ değerlerini karıştırmayı önler.', R`(c)'=0,\quad(x^n)'=nx^{n-1},\quad(af+bg)'=af'+bg',\quad f''=(f')'`, 'Terimlerin katsayılarını ve kuvvetlerini ayır.', 'f(x)=3x⁴−2x+5 için f′(x)=12x³−2. Sabit 5 kaybolur; −2x’in türevi −2’dir.', 'Bir kez daha türev al: f″(x)=36x². İkinci türev hesaplamak f′’nin karesini almak değildir.', 'f(x)=x⁻² için türev ve geçerli bölge nedir?', 'f′(x)=−2x⁻³=−2/x³, x≠0.', 'Kesirli kuvvetlerde tanım kümesini kontrol et; √x’in türev formülü 1/(2√x) yalnız x>0 için sonludur.'),
        section('Çarpım ve bölüm kuralı', 'İki değişken ifadenin çarpımında yalnız türevlerin çarpımını almak doğru değildir; her çarpanın değişimi ayrı bir terim oluşturur. Bölüm kuralı payda sıfır olmayan ve iki fonksiyon türevlenebilir olan yerlerde uygulanır. Paydaki eksi işaretinin sırası önemlidir: payın türevi çarpı payda eksi pay çarpı paydanın türevi. Önce yapıyı belirleyip sonra sadeleştirmek güvenlidir.', R`(uv)'=u'v+uv',\qquad\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}\quad(v\ne0)`, 'u, v ve türevlerini ayrı yaz.', 'y=(x²+1)/(x−1) için u′=2x, v′=1. Pay 2x(x−1)−(x²+1) olur.', 'Payı x²−2x−1 olarak düzenle; payda (x−1)² kalır. Başlangıç koşulu x≠1 korunur.', '(x·sin x)′ nedir?', 'sin x+x cos x. İlk çarpanın türevi 1, ikincinin türevi cos x’tir.', 'Bölüm kuralında paydanın türevinin karesini değil, paydanın kendisinin karesini kullan.'),
        section('Zincir kuralı: katmanları açma', 'Bileşik fonksiyonda dış fonksiyonun değişimi iç fonksiyonun değişimiyle çarpılır. Önce en dış işlemi belirle, onu iç ifade yerinde dururken türevle, sonra iç ifadenin türevini çarp. Birden fazla katman varsa aynı işlem içe doğru sürer. Sonuçta her katman bir çarpan üretir; eksik iç türev en sık hatadır.', R`\frac{d}{dx}f(g(x))=f'(g(x))g'(x),\qquad (u^n)'=nu^{n-1}u'`, 'Dış ve iç fonksiyonları isimlendir.', 'y=(3x²+1)⁵ için dış işlem beşinci kuvvet, iç ifade u=3x²+1’dir.', 'Önce 5u⁴, sonra u′=6x çarp: y′=30x(3x²+1)⁴. İç ifadeyi açmaya gerek yoktur.', 'y=√(1+x²) türevi nedir?', 'y′=(1/2)(1+x²)^(−1/2)·2x=x/√(1+x²).', 'f′(g(x)) ifadesini f′(x) ile değiştirme; türevlenen dış fonksiyon hâlâ iç girdide değerlendirilir.'),
        section('Trigonometrik türevler', 'Sinüs ve kosinüsün türevleri radyan ölçüsünde standart biçimdedir. Tanjant ve kotanjant türevleri bölüm kuralından çıkarılabilir; fonksiyonun tanımsız olduğu açılar türev alanına da alınamaz. İçeride u(x) varsa her formüle u′ çarpanı eklenir. İşaretleri ezberlerken kosinüs, kotanjant ve kosekant türevlerinde eksi bulunduğunu özellikle kontrol et.', R`(\sin x)'=\cos x,\ (\cos x)'=-\sin x,\ (\tan x)'=\sec^2x,\ (\cot x)'=-\csc^2x,\ (\sec x)'=\sec x\tan x,\ (\csc x)'=-\csc x\cot x`, 'Temel trigonometrik türevi zincirle birleştir.', 'y=cos(2x²) için dış türev −sin(2x²), iç türev 4x’tir.', 'Sonuç y′=−4x sin(2x²). tan(3x) için benzer şekilde 3sec²(3x) elde edilir; cos(3x)≠0 olmalı.', 'sin²x ifadesinin türevi nedir?', '2sin x cos x. İfade (sin x)² olduğundan önce kare, sonra sinüs türevlenir.', 'sin²x ile sin(x²) farklı bileşkelerdir; türevleri de farklıdır.'),
        section('Kapalı fonksiyonlarda türev', 'Bazı eğriler y=f(x) açık biçimi yerine x ve y’yi birlikte içeren denklemle verilir. Yerel olarak y’nin x’e bağlı olduğu bir dal üzerinde her iki taraf x’e göre türevlenir. y içeren ifadeler zincir kuralıyla y′ çarpanı üretir. y′’yi yalnız bırakırken bölünen ifadenin sıfır olmaması gerekir; sıfırsa o noktadaki geometri ayrıca incelenir.', R`x^2+y^2=R^2\Rightarrow2x+2yy'=0\Rightarrow y'=-\frac xy\quad(y\ne0)`, 'y’nin sabit değil x’e bağlı olduğunu görünür kıl.', 'x²+y²=25 çemberinde y²’nin türevi 2yy′ olur. Denklem 2x+2yy′=0’dır.', '(3,4) noktasında y′=−3/4. y=0 noktalarında bu bölme yapılamaz; çemberin teğeti o noktalarda düşeydir.', 'xy+y²=3 denkleminde türev denklemi nedir?', 'y+xy′+2yy′=0; dolayısıyla x+2y≠0 ise y′=−y/(x+2y).', 'xy çarpımının türevi yalnız xy′ değildir; x’in türevi de y terimini üretir.'),
        section(
          'Kapalı türevde ikinci türev',
          'İlk türevden sonra y ve y′ ifadelerinin ikisi de x’e bağlıdır. yy′ gibi bir çarpımı türevlerken bir terim (y′)², diğer terim yy″ olur. Sonunda önceki y′ ifadesini yerine koyabilirsin. y=0 noktaları için bölme adımını ayrıca kontrol et.',
          R`x^2+y^2=25\ \Rightarrow\ x+yy'=0\ \Rightarrow\ 1+(y')^2+yy''=0`,
          'İlk türev denkleminden bir kez daha türev al.',
          'x+yy′=0 denklemini x’e göre türevle. 1+(y′)²+yy″=0 elde edilir.',
          'y≠0 için y″=−[1+(y′)²]/y. (0,5) noktasında y′=0 olduğu için y″=−1/5.',
          '(0,−5) noktasında y″ kaçtır?',
          '1/5. y′=0 ve y=−5 olduğu için y″=−1/(−5).',
          'yy′ türevinde (y′)² terimini unutma.'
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
        section('Ters fonksiyonun türevi', 'Bire bir fonksiyonun tersi g=f⁻¹ ise f(g(x))=x bağıntısı zincir kuralıyla türevlenebilir. Tersin türevi, karşılık gelen noktadaki asıl eğimin çarpmaya göre tersidir. Bu formül uygun yerel ters ve türevlenebilirlik koşullarında, f′(g(x))≠0 olduğunda sonlu değer verir. Noktanın x ile y koordinatlarının ters fonksiyonda yer değiştirdiğini hatırla.', R`(f^{-1})'(b)=\frac1{f'(a)}\quad\text{eğer }f(a)=b,\ f'(a)\ne0`, 'Tersin girdisine karşılık gelen asıl girdiyi bul.', 'f(x)=x³+x için f(1)=2 ve f′(1)=4. Fonksiyon tüm reelde kesin artandır, tersi vardır.', 'Tersin x=2’deki türevi 1/f′(1)=1/4’tür. f′(2) kullanmak yanlış noktayı seçmek olur.', 'f(3)=7 ve f′(3)=5 ise uygun ters için (f⁻¹)′(7) kaçtır?', '1/5. Türev asıl fonksiyonda 3, ters fonksiyonda 7 girdisinde alınır.', 'f⁻¹ türevi ile 1/f türevi farklıdır; ters fonksiyon karşılık gelen girdileri değiştirir.'),
        section('Üstel ve logaritmik özellikler', 'a>0 ve a≠1 için aˣ her reelde pozitiftir; ters fonksiyonu logₐx yalnız x>0 için tanımlıdır. Doğal logaritma ln x, e tabanlı üstelin tersidir. Çarpımın logaritması toplam, pozitif sayıların bölümünün logaritması fark olur. Toplam için benzer bir ayrıştırma yoktur; ln(u+v) genellikle ln u+ln v değildir.', R`(e^x)'=e^x,\quad(a^x)'=a^x\ln a,\quad(\ln x)'=\frac1x\ (x>0),\quad(\log_a x)'=\frac1{x\ln a}`, 'Tabanı sabit tut ve iç fonksiyon varsa zincir ekle.', 'y=e^(x²) için üstel kendisi kalır ve iç türev 2x ile çarpılır: y′=2xe^(x²).', 'y=ln(3x−1) için önce x>1/3 şartını yaz. Türev 3/(3x−1) olur.', 'ln(x²+1) türevi ve tanım kümesi nedir?', '2x/(x²+1); x²+1>0 olduğundan tanım kümesi ℝ’dir.', 'ln(x²)=2ln|x|, x≠0 biçimindedir; 2ln x yazmak negatif x değerlerini kaybettirir.'),
        section('Logaritmik türev alma', 'Çarpım, bölüm veya değişken kuvvet içeren ifadelerde logaritma işlemleri toplamlaştırabilir. y>0 ise ln y, sıfır olmayan bir dalda ise ln|y| kullanılır ve türevi y′/y olur. Değişken tabanlı u(x)^v(x) ifadesini reel olarak bu yöntemle ele alırken u(x)>0 koşulu güvenli temel varsayımdır. İşlem sonunda y′/y bulunduğundan sonuç mutlaka y ile çarpılarak tamamlanır.', R`y=u(x)^{v(x)},\ u>0:\quad \frac{y'}y=v'\ln u+v\frac{u'}u`, 'Logaritma almadan işaret ve tanım kümesini belirle.', 'y=xˣ için x>0 al; ln y=x ln x yaz. Sağ tarafı çarpım kuralıyla türevle: y′/y=ln x+1.', 'y=xˣ yerine geri koy: y′=xˣ(ln x+1). Negatif x’lere bu reel logaritmik türetimi taşımak geçerli değildir.', 'y=(x²+1)ˣ türevi nedir?', 'y′=(x²+1)ˣ[ln(x²+1)+2x²/(x²+1)]. Taban her reelde pozitiftir.', 'Logaritmik türevde ulaştığın y′/y’yi doğrudan y′ sanma; son adımda özgün y ile çarp.'),
        section('Ters trigonometrik fonksiyonlar', 'Sinüs, kosinüs ve tanjant tüm doğal alanlarında bire bir değildir; ters oluşturmak için temel dallar seçilir. arcsin çıktıları [−π/2,π/2], arccos çıktıları [0,π], arctan çıktıları (−π/2,π/2) aralığındadır. arcsin ve arccos girdileri [−1,1] içinde olmalı; sonlu türev formülleri iç bölgede geçerlidir. arctan tüm reel girdilerde türevlenebilir.', R`(\arcsin x)'=\frac1{\sqrt{1-x^2}},\quad(\arccos x)'=-\frac1{\sqrt{1-x^2}}\ (|x|<1),\quad(\arctan x)'=\frac1{1+x^2}`, 'Ters fonksiyonun dalını ve iç ifadenin izinli değerlerini seç.', 'y=arcsin(2x) için fonksiyon alanı −1/2≤x≤1/2. Türev yalnız −1/2<x<1/2 için 2/√(1−4x²).', 'arcsin(sin(3π/4)) ifadesinde çıktı temel dalda olmalı; sin(3π/4)=√2/2 olduğu için sonuç π/4’tür.', 'arctan(x²) türevi nedir?', '2x/(1+x⁴), tüm reel x için. Payda 1+(x²)² şeklindedir.', 'arcsin x gösterimi 1/sin x değildir; ters fonksiyon ile çarpmaya göre tersi ayır.'),
        section('Hiperbolik fonksiyonlar', 'Hiperbolik sinüs ve kosinüs eˣ ve e⁻ˣ üzerinden tanımlanır. Bu yüzden türevleri üstel kurallardan elde edilir; sinh türevi cosh, cosh türevi sinh olur ve ikincisinde eksi işareti yoktur. cosh x≥1 olduğundan tanh=sinh/cosh tüm reelde tanımlıdır. Temel özdeşlik cosh²x−sinh²x=1 olup dairesel trigonometriden işaret bakımından farklıdır.', R`\sinh x=\frac{e^x-e^{-x}}2,\quad\cosh x=\frac{e^x+e^{-x}}2,\quad(\sinh x)'=\cosh x,\quad(\cosh x)'=\sinh x,\quad(\tanh x)'=\frac1{\cosh^2x}`, 'Üstel tanımdan işaretleri yeniden üret.', 'cosh x türevinde e⁻ˣ’in türevi −e⁻ˣ olduğundan (eˣ−e⁻ˣ)/2=sinh x bulunur.', 'y=tanh(2x) için temel türevi iç türev 2 ile çarp: y′=2/cosh²(2x).', 'sinh 0 ve cosh 0 değerleri nedir?', 'sinh 0=0 ve cosh 0=1. e⁰=1 tanımlara yerleştirilir.', 'cosh türevine −sinh yazma; trigonometrik kosinüsün eksi işareti burada bulunmaz.'),
        section('Ters hiperbolik fonksiyonlar ve diğer dallar', 'sinh tüm reelde kesin artar ve tersi arsinh tüm reelde tanımlıdır. cosh için [0,∞) dalı seçildiğinde ters arcosh’un tanım kümesi [1,∞) olur; türev formülü x>1 ister. tanh’ın görüntüsü (−1,1) olduğundan artanh yalnız bu aralıkta reel tanımlıdır. arcsec ve arccsc gibi ters trigonometrik dallar kullanıldığında türevdeki |x| ve dal seçimi ayrıca korunmalıdır.', R`(\operatorname{arsinh}x)'=\frac1{\sqrt{1+x^2}},\quad(\operatorname{arcosh}x)'=\frac1{\sqrt{x^2-1}}\ (x>1),\quad(\operatorname{artanh}x)'=\frac1{1-x^2}\ (|x|<1)`, 'Ters alınan fonksiyonun görüntüsünü yeni tanım kümesi yap.', 'arsinh x=ln(x+√(x²+1)) tüm reelde tanımlıdır; logaritma içi her zaman pozitiftir.', 'artanh x=(1/2)ln((1+x)/(1−x)), |x|<1. İki logaritmanın türevinden 1/(1−x²) elde edilir.', 'arcosh(2x) fonksiyonunun alanı ve sonlu türev alanı nedir?', 'Fonksiyon için x≥1/2; türev için x>1/2. Türev 2/√(4x²−1).', 'Standart temel dallarda arcsec türevi 1/(|x|√(x²−1)), arccsc türevi bunun negatifidir (|x|>1). arccot için (0,π) dalında türev −1/(1+x²); dersin dal sözleşmesini kontrol et.'),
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
        section('L’Hôpital: yalnız uygun bölüm biçiminde', '0/0 veya ∞/∞ türü bir bölüm limiti için, çevrede iki fonksiyonun türevlenebilirliği ve paydanın türevinin sıfır olmaması gibi koşullar altında L’Hôpital kullanılabilir. Türevler oranının sonlu veya sonsuz limiti varsa bu sonuç özgün bölüm limitine aktarılır. Uygulanan işlem bölümün türevini almak değil, pay ve paydayı ayrı türevleyip yeni oran kurmaktır. Her tekrarda belirsizlik ve koşullar yeniden kontrol edilmelidir.', R`\lim\frac{f(x)}{g(x)}\overset{0/0\ \mathrm{veya}\ \infty/\infty}{=}\lim\frac{f'(x)}{g'(x)}\quad\text{(teoremin koşulları altında)}`, 'Önce türü belirle, sonra türevler oranının limitini hesapla.', 'x→0 için (eˣ−1)/x oranı 0/0’dır. Yakın çevrede iki fonksiyon türevlenebilir, paydanın türevi 1’dir.', 'Türevler oranı eˣ/1 olur ve limiti 1’dir. Bu nedenle özgün limit de 1’dir; bölüm kuralına ihtiyaç yoktur.', 'x→0 için (1+x)/(2+x) ifadesine L’Hôpital uygulanır mı?', 'Hayır; biçim 1/2’dir, belirsizlik yoktur. Süreklilikle limit 1/2; yanlış türev oranı 1 verirdi.', 'Teorem yeterli koşul sağlar: türevler oranının limiti yoksa özgün limit hakkında doğrudan “yoktur” denemez.'),
        section('Çarpım, fark ve kuvvet belirsizlikleri', '0·∞ veya ∞−∞ görünümüne L’Hôpital doğrudan uygulanmaz; ifade önce uygun bölüme dönüştürülür veya cebirsel olarak düzenlenir. 1^∞, 0⁰ ve ∞⁰ gibi pozitif tabanlı kuvvetlerde logaritma alarak üs ile logaritmanın çarpımı incelenir. Logaritmanın limiti ℓ bulunursa asıl pozitif ifadenin limiti e^ℓ olur. Dönüşüm sırasında tanım kümesi ve yaklaşma yönü korunur.', R`y=u(x)^{v(x)}>0\Rightarrow\ln y=v(x)\ln u(x);\quad\ln y\to\ell\Rightarrow y\to e^\ell`, 'Belirsizliği bölüme çevirecek eşdeğer ifadeyi seç.', 'x→0⁺ için x ln x, 0·(−∞) biçimindedir. ln x/(1/x) yazınca sonsuz büyüklüklerin oranı elde edilir.', 'Türev oranı (1/x)/(−1/x²)=−x→0 olur. Dolayısıyla x ln x→0; buradan xˣ=e^(x ln x)→1.', 'x→0 için (1+x)^(1/x) limitinde önce hangi limit incelenir?', 'ln(1+x)/x limiti. 0/0 biçiminde türevler oranı 1/(1+x)→1; asıl limit e olur.', 'Kuvvet limitinde logaritmanın sonucunu son cevap sanma; en son üstel fonksiyonla geri dön.'),
        section('Kritik noktalar ve mutlak ekstremum', 'İç bölgede kritik sayı c, fonksiyonun tanım kümesinde olup f′(c)=0 olan veya türevin bulunmadığı bir girdidir. Tanım dışı noktalar kritik sayı değildir. Sürekli fonksiyon kapalı ve sınırlı bir aralıkta mutlak minimum ve maksimum alır; adaylar iç kritik sayılar ve iki uç noktadır. Adaylarda fonksiyon değerlerini karşılaştırmak gerekir; yalnız türevin köklerini bulmak işi bitirmez.', R`c\in D_f,\quad f'(c)=0\ \text{veya}\ f'(c)\text{ yok};\qquad f\in C[a,b]\Rightarrow\min,\max\text{ alınır}`, 'Türev adaylarını uç noktalarla aynı listede topla.', 'f(x)=x²−2x, [0,3] için f′=2x−2=0 denklemi x=1 verir.', 'f(0)=0, f(1)=−1, f(3)=3 karşılaştırılır. En küçük −1, en büyük 3’tür.', 'f(x)=1/x için x=0 kritik sayı mıdır?', 'Hayır. 0 tanım kümesinde değildir; türevin orada yazılamaması onu kritik sayı yapmaz.', 'Açık aralıkta supremum veya infimum bulunabilir ama değer alınmayabilir; kapalı aralık sonucunu koşulsuz kullanma.'),
        section('Rolle ve Ortalama Değer Teoremi', 'Rolle, [a,b] üzerinde süreklilik, (a,b) üzerinde türevlenebilirlik ve f(a)=f(b) koşullarıyla içeride yatay teğet garanti eder. Ortalama Değer Teoremi ilk iki koşulla, bir iç noktadaki anlık eğimin uç noktalar arasındaki ortalama eğime eşit olduğunu söyler. Teoremler bir c’nin varlığını garanti eder; bütün noktaların bu eğimi taşıdığını söylemez. Resmî çizelgede 12. haftada ikinci ara sınavla birlikte yazılmaları, bu sınavın kapsamına girdiklerini kesinleştirmez.', R`\exists c\in(a,b):\quad f'(c)=\frac{f(b)-f(a)}{b-a};\qquad f(a)=f(b)\Rightarrow f'(c)=0`, 'Kapalı aralıkta süreklilik ve açık aralıkta türevlenebilirliği sırayla kontrol et.', 'f(x)=x², [1,3] için polinom koşulları sağlar. Ortalama eğim (9−1)/(3−1)=4.', 'f′(c)=2c=4 denklemi c=2 verir; c gerçekten (1,3) içindedir. Uç değerler farklı olduğundan bu örnekte Rolle değil ODT kullanılır.', '|x| fonksiyonuna [−1,1] üzerinde Rolle uygulanabilir mi?', 'Hayır. Uç değerler eşit ve fonksiyon sürekli olsa da 0’da türev yoktur; açık aralıkta türevlenebilirlik şartı bozulur.', '12. hafta Rolle/ODT çalışmasını ikinci sınavın kesin içeriği diye etiketleme; güncel öğretim elemanı duyurusu esastır.'),
        section('Artış, azalış ve optimizasyon kurma', 'Bir aralıkta f′>0 ise fonksiyon kesin artar, f′<0 ise kesin azalır; türev işareti çıktının işaretini değil değişim yönünü anlatır. Bu sonuç ODT ile gerekçelendirilir ve aralığın arada kopuk olmaması önemlidir. Optimizasyon probleminde önce amaç fonksiyonu, değişken kısıtları ve fiziksel alan kurulur. Sonra kritik ve uç adaylar karşılaştırılır; sonuç birim ve problem koşullarıyla yorumlanır.', R`f'(x)>0\text{ bir aralıkta}\Rightarrow f\text{ artan};\qquad A(x)=x(p/2-x)\quad(0\le x\le p/2)`, 'Sözel kısıtı tek değişkene indir, sonra türev kullan.', 'Çevresi 20 olan dikdörtgende kenarlar x ve 10−x, alan A=x(10−x), 0<x<10 olur.', 'A′=10−2x sıfırı x=5’tir; türev önce pozitif sonra negatiftir. Alan 25 ile en büyüktür; uçlara yaklaşırken alan 0’a gider.', 'f′(x)>0 olması f(x)>0 olduğunu gösterir mi?', 'Hayır. f(x)=x−100 tüm reelde artandır fakat x<100 için negatiftir.', 'Birden çok bağlantısız aralıkta türev işaretini tek global sıralama sonucu gibi kullanma; aralıkları ayrı değerlendir.'),
        section(
          'L’Hôpital sonuç vermezse yöntem değiştir',
          'Türevler oranının limitinin bulunmaması, başlangıçtaki bölümün limitini tek başına belirlemez. Örneğin (x+sin x)/x için türev oranı 1+cos x salınır. Başlangıçtaki ifade 1+sin(x)/x olarak ayrıldığında sıkıştırma ile sonlu bir limit bulunur.',
          R`\frac{x+\sin x}{x}=1+\frac{\sin x}{x}\ \longrightarrow\ 1\qquad(x\to+\infty)`,
          'Türevden önce cebirsel ayrıştırmayı kontrol et.',
          'Sabit kısım 1’i ayır. Salınan kısmın mutlak değeri 1/x ile sınırlıdır.',
          '1/x sıfıra gittiği için tüm ifade 1’e yaklaşır. Türevler oranının salınması bu çözümü etkilemez.',
          'Türevler oranının limiti yoksa orijinal limit hakkında ne kesinleşir?',
          'Bu uygulama sonuç vermez. Orijinal limit için sadeleştirme, sıkıştırma veya başka bir uygun yöntem denenebilir.',
          'Kuralı tekrar uygulamadan önce yeni oranın hâlâ 0/0 veya sonsuz/sonsuz biçiminde olduğunu denetle.'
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
        section('Birinci türev testi ve işaret tablosu', 'Kritik adayın iki yanındaki türev işaretleri fonksiyonun yön değiştirmesini gösterir. Pozitiften negatife geçiş yerel maksimum, negatiften pozitife geçiş yerel minimum verir. İşaret değişmiyorsa kritik olmak ekstremum için yeterli değildir. Tabloyu kurarken tanım dışı noktalar da aralıkları böler, fakat bu noktalara fonksiyon değeri veya ekstremum atanmaz.', R`f':+\to-\Rightarrow\text{yerel maksimum},\quad f':-\to+\Rightarrow\text{yerel minimum}`, 'Türevi çarpanlarına ayır ve her aralıktan bir test girdisi seç.', 'f′(x)=3(x−1)(x+1) için aralıklar (−∞,−1), (−1,1), (1,∞). İşaretler sırasıyla +,−,+ olur.', 'Fonksiyon −1’de artıştan azalışa, 1’de azalıştan artışa geçer; uygun sürekli fonksiyon için yerel maksimum ve minimum belirlenir.', 'f(x)=x³ için f′(0)=0 olmasına rağmen 0 ekstremum mudur?', 'Hayır. f′(x)=3x² iki yanda da pozitiftir; fonksiyon artmayı sürdürür.', 'Tek bir noktada türevin sıfır olması yeterli değil; komşu aralıkların işaretlerini incele.'),
        section('Konkavlık ve gerçek büküm noktası', 'İkinci türev pozitifse birinci türev artar ve grafik yukarı konkavdır; negatifse birinci türev azalır ve aşağı konkavdır. Büküm noktası için eğri üzerindeki sürekli bir noktadan geçerken konkavlığın değişmesi aranır. f″(c)=0 veya f″’nin bulunmaması yalnız aday üretir. Tanım dışı bir sayının iki yanında konkavlık farklı olsa bile orada eğri üzerinde büküm noktası bulunmaz.', R`f''>0\Rightarrow\text{yukarı konkav},\quad f''<0\Rightarrow\text{aşağı konkav};\qquad\text{büküm için konkavlık değişmeli}`, 'İkinci türevin sıfırlarını bul, sonra işaret değişimini doğrula.', 'f(x)=x³ için f″=6x; solda negatif, sağda pozitif ve f sıfırda süreklidir. (0,0) büküm noktasıdır.', 'g(x)=x⁴ için g″=12x² iki yanda pozitiftir. g″(0)=0 olmasına rağmen konkavlık değişmez.', '1/x için 0’ın iki yanında f″=2/x³ işaret değiştirir; 0 büküm müdür?', 'Hayır. Fonksiyon 0’da tanımsızdır ve eğri üzerinde (0,f(0)) noktası yoktur.', '“İkinci türev sıfırsa büküm vardır” kısa yolu yanlıştır; işaret değişimini ve noktadaki sürekliliği kontrol et.'),
        section('Yerel ekstremum için ikinci türev testi', 'f′(c)=0 ve c çevresinde uygun ikinci türev koşulları altında f″(c)>0 yerel minimum, f″(c)<0 yerel maksimum verir. Bu test, kritik noktanın yakınındaki kıvrımı kullanarak yön değişimini kısaca belirler. f″(c)=0 olduğunda test kararsızdır; ekstremum yok anlamına gelmez. Böyle durumda birinci türev işaret testi veya doğrudan karşılaştırma yapılır.', R`f'(c)=0:\quad f''(c)>0\Rightarrow\text{yerel min},\quad f''(c)<0\Rightarrow\text{yerel max},\quad f''(c)=0\Rightarrow\text{test kararsız}`, 'Önce durağanlık koşulunu, sonra ikinci türevi denetle.', 'f(x)=x²+1 için f′(0)=0 ve f″(0)=2>0; (0,1) yerel minimumdur.', 'g(x)=x⁴ için g″(0)=0, test karar vermez. Ama g(x)≥g(0)=0 olduğundan 0 yine minimumdur.', 'f(x)=−x² için 0 noktasında test ne söyler?', 'f′(0)=0 ve f″(0)=−2<0; yerel maksimum vardır.', 'f′(c)=0 koşulu olmadan f″(c)>0 diye minimum ilan etme; örneğin eˣ hep yukarı konkav ama hiç minimum almaz.'),
        section('Düşey, yatay ve eğik asimptotlar', 'Düşey asimptot x=a için en az bir tek taraflı limitin sonsuz olması yeterlidir. Paydanın sıfır olması yalnız adaydır; ortak çarpan tamamen sadeleşirse sonlu limitli bir delik oluşabilir. Yatay asimptot sonsuzdaki sonlu limitten, eğik asimptot f(x)−(mx+b)→0 koşulundan bulunur. Sağ ve sol sonsuzdaki asimptotlar farklı olabilir; grafik yatay veya eğik asimptotu kesebilir.', R`f(x)\to L\ (x\to\pm\infty)\Rightarrow y=L;\quad m=\lim\frac{f(x)}x,\ b=\lim(f(x)-mx)\Rightarrow y=mx+b\ (m\ne0)`, 'Sadeleştirme sonrası tek taraflı ve sonsuzdaki limitleri ayrı kur.', 'f(x)=(x²+1)/x=x+1/x için x=0 düşey asimptottur; sağda +∞, solda −∞ davranışı vardır.', 'f(x)−x=1/x→0 olduğundan y=x eğik asimptottur. Bir doğruya yaklaşmak, fonksiyonun o doğruyla aynı olması değildir.', '(x²−1)/(x−1) için x=1 düşey asimptot mudur?', 'Hayır. x≠1 için x+1’e eşit ve limit 2’dir; x=1’de giderilebilir delik vardır.', 'Sonsuzda √(x²) kullanırken |x| nedeniyle sağ ve sol taraf için farklı sonuç çıkabileceğini hatırla.'),
        section('Eğri çiziminin bütünlüklü sırası', 'Tutarlı grafik önce tanım kümesi, simetri, eksen kesişimleri ve limitlerle sınırlandırılır. Birinci türev aralıkları artış ve azalışı, ikinci türev aralıkları konkavlığı ekler. Kritik ve büküm noktalarında y koordinatını özgün fonksiyondan hesapla. Son çizimde değerler, yönler, konkavlık ve asimptot davranışı aynı anda sağlanmalıdır; yalnız birkaç noktayı birleştirmek yeterli değildir.', R`D_f\ \longrightarrow\ \text{kesişim ve limit}\ \longrightarrow\ f'\text{ tablosu}\ \longrightarrow\ f''\text{ tablosu}\ \longrightarrow\ \text{grafik}`, 'Önce iskeleti sabitle, sonra aralık davranışlarını ekle.', 'f(x)=x³−3x için tanım kümesi ℝ, tek simetri ve kökler −√3,0,√3’tür. Kritik noktalar (−1,2) ve (1,−2).', 'f″=6x solda aşağı, sağda yukarı konkavlık verir ve (0,0) bükümdür. Solda −∞’den gelir, sağda +∞’ye gider; tüm bilgileri aynı çizimde kontrol et.', 'Grafikte minimum noktasının koordinatını türevde mi, özgün fonksiyonda mı hesaplarsın?', 'x adayı türevden bulunur, y=f(x) özgün fonksiyonda hesaplanır. Türevde yerine koymak yalnız eğimi verir.', 'Bir işaret tablosu aralığı tanım dışı nokta üzerinden kesintisiz geçemez; grafiğin dallarını ayır.'),
        section(
          'Eğik asimptotla grafiğin konumunu bulma',
          'Polinom bölmesi, eğik asimptotun doğrusunu ve grafiğin o doğrudan farkını aynı anda verir. Kalan kesir pozitifse grafik doğrunun üstünde, negatifse altındadır. Düşey asimptot iki dalı ayırıyorsa işaret tablosunu her dalda ayrı değerlendir.',
          R`\frac{x^2+1}{x-1}=x+1+\frac{2}{x-1},\qquad f(x)-(x+1)=\frac{2}{x-1}`,
          'Bölme yap ve kalan kesrin işaretini oku.',
          '2/(x−1) iki sonsuz yönde sıfıra gider. Eğik asimptot y=x+1 olur.',
          'Kalan kesir x<1 iken negatif, x>1 iken pozitiftir. Sol dal doğrunun altında, sağ dal üstündedir.',
          'Bu grafik y=x+1 doğrusunu keser mi?',
          'Hayır. Kesişim için 2/(x−1)=0 gerekir, bu denklemin çözümü yoktur.',
          'Bir grafik genel olarak eğik asimptotunu kesebilir. Kararı bu örnekte kalan kesrin sıfır olup olmaması verir.'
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
