/* YTÜ MAT1001 · Modül 1–3 (Reel/Kompleks Sayılar, Diziler, Fonksiyonlar) derin müfredat güncellemesi ve ek bölümler. */
(() => {
  'use strict';
  const content = window.MAT1_CONTENT;
  if (!content || !Array.isArray(content.modules)) return;
  const R = String.raw;

  const gs = (title, body, latex) => ({ title, body, ...(latex ? { latex } : {}) });
  const guide = (goal, steps, check) => ({ goal, steps, check });
  const step = (text, latex) => ({ text, ...(latex ? { latex } : {}) });
  const deep = (why, when, reading, question, steps, mistake) => ({
    why,
    when,
    reading,
    worked: { question, steps },
    mistake
  });

  const upgradesByModule = {
    numbers: {
      'Sayı kümeleri ve aralık okuma': {
        body: 'Matematiksel analiz, sayı kümelerinin ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ iç içe yapısıyla başlar. Rasyonel sayılar ℚ = {p/q : p, q ∈ ℤ, q ≠ 0} biçiminde yazılırken, √2 veya π gibi irrasyonel sayılar iki tam sayının oranıyla ifade edilemez; yine de sayı doğrusundaki boşlukları doldurarak ℝ kümesini kurarlar. Reel sayılar sıralama aksiyomlarına uyar: sabit eklemek eşitsizliği korur, pozitif sayıyla çarpmak yönü korur, negatif sayıyla çarpmak yönü tersine çevirir ve yalnızca aynı işaretli iki sıfırdan farklı sayının çarpmaya göre tersi alındığında sıralama ters döner. Açık, kapalı, yarı açık ve sınırsız aralıklar ile birleşim (∪), kesişim (∩) ve fark (∖) işlemleri, eşitsizlik çözümlerinin kesin dilidir.',
        formulaLatex: [
          R`\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R},\qquad \mathbb{I}=\mathbb{R}\setminus\mathbb{Q}\quad(\sqrt{2}\notin\mathbb{Q})`,
          R`a<b\ \Longrightarrow\ \begin{cases}a+c<b+c & (\forall c\in\mathbb{R})\\ ac<bc & (c>0)\\ ac>bc & (c<0)\end{cases},\qquad ab>0\ \text{ve}\ a<b\ \Longrightarrow\ \frac{1}{a}>\frac{1}{b}`,
          R`[a,b)=\{x\in\mathbb{R}:a\le x<b\},\qquad (a,\infty)=\{x\in\mathbb{R}:x>a\},\qquad A\setminus B=\{x\in A:x\notin B\}`
        ],
        tip: '∞ ve −∞ yanına asla köşeli parantez koyma; eşitsizlikte ters çevirme kuralını (1/a > 1/b) ise yalnızca iki tarafın işareti aynıyken uygula!',
        guide: guide(
          'Sayı kümelerini, sıralama aksiyomlarını ve aralık işlemlerini sıfır işaret hatasıyla uygulamak.',
          [
            gs(
              'Kümeyi ve kısıt türünü belirle',
              'Önce değişkenin hangi sayı kümesinde (ℕ, ℤ, ℚ veya ℝ) arandığını ve payda sıfırı gibi dışlama koşullarını açıkça yaz.',
              R`x\in\mathbb{Q}\iff x=\frac{p}{q}\ (p,q\in\mathbb{Z},\ q\ne 0),\qquad \mathbb{R}=\mathbb{Q}\cup(\mathbb{R}\setminus\mathbb{Q})`
            ),
            gs(
              'Sıralama aksiyomlarını işaret denetimiyle uygula',
              'Her iki tarafa sabit eklemek yönü değiştirmez; negatif bir k < 0 sabitiyle çarpma veya bölme ise eşitsizliğin tüm yönlerini ters çevirir.',
              R`c<0:\quad m<kx+d\le M\ \Longleftrightarrow\ \frac{M-d}{k}\le x<\frac{m-d}{k}`
            ),
            gs(
              'Çarpmaya göre ters almadan önce işaret ayrımı yap',
              'a < 0 < b durumunda 1/a < 0 < 1/b olduğundan yön değişmez! Bu nedenle 0 içeren aralıkları negatif ve pozitif iki alt aralığa böl.',
              R`0<a<b\Rightarrow \frac{1}{b}<\frac{1}{a},\qquad a<b<0\Rightarrow \frac{1}{b}<\frac{1}{a},\qquad a<0<b\Rightarrow \frac{1}{a}<0<\frac{1}{b}`
            ),
            gs(
              'Kesişim, birleşim ve farkta uç noktaları tek tek test et',
              '“ve” koşulunda kesişim (∩), “veya” koşulunda birleşim (∪) kur; A ∖ B farkında B’de dışlanan bir sınır noktası A’da kalmaya devam eder.',
              R`x\in A\cap B\iff (x\in A\ \text{ve}\ x\in B),\qquad x\in A\setminus B\iff (x\in A\ \text{ve}\ x\notin B)`
            )
          ],
          {
            question: '−3 < x < 2 ve x ≠ 0 koşulunu sağlayan reel sayılar için 1/x ifadesinin alabileceği değerler kümesi nedir?',
            answer: 'Aralık sıfırı içerdiği için iki işaret bölgesine ayrılır: −3 < x < 0 için 1/x < −1/3, 0 < x < 2 için 1/x > 1/2 olur. Birleşim (−∞, −1/3) ∪ (1/2, ∞) bulunur.',
            latex: R`(-3,0)\cup(0,2)\ni x\ \Longrightarrow\ \frac{1}{x}\in\left(-\infty,-\frac{1}{3}\right)\cup\left(\frac{1}{2},\infty\right)`
          }
        ),
        deepDive: deep(
          [
            'Doğal sayılardan reel sayılara uzanan genişleme tesadüfi değildir: ℕ içinde çıkarma her zaman tanımlı olmadığından ℤ kurulur, ℤ içinde sıfırdan farklı sayılara bölme kapalı olmadığından ℚ elde edilir. Ancak birim karenin köşegeni olan √2 sayısı ℚ içinde yer almaz; sayı doğrusundaki bu sayısız “boşluğu” irrasyonel sayılar doldurarak analizin üzerinde çalıştığı sürekli ℝ eksenini tamamlar.',
            '√2’nin irrasyonel olduğunun klasik çelişki kanıtı tam sayıların temel aritmetiğine dayanır: √2 = p/q olacak biçimde aralarında asal p, q ∈ ℤ bulunsaydı p² = 2q² elde edilirdi. Buradan p² çift, dolayısıyla p = 2k çift olur; yerine yazılınca 4k² = 2q², yani q² = 2k² çıkıp q da çift bulunur. Bu sonuç p ile q’nun ortak böleninin 1 olmasıyla çelişir.',
            'Sıralama aksiyomlarında öğrencileri en çok yanıltan nokta, işaret değişimini unutmak ya da sıfır içeren eşitsizlikleri tek hamlede ters çevirmektir. Örneğin −3 < x < 2 eşitsizliğinde doğrudan −1/3 > 1/x > 1/2 yazmak −1/3 > 1/2 gibi imkânsız bir çelişki üretir. Aynı biçimde A ∖ B farkında çıkarılan kümenin uç noktası açık parantezse, o nokta B’de olmadığından A ∖ B içinde kapalı uç olarak kalır.'
          ],
          'Eşitsizlikleri aralık diline çevirirken, ters alma veya negatif sayıyla çarpma yaparken ve birden fazla tanım kümesi koşulunu kesiştirirken.',
          [
            'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ: her küme bir öncekinin cebirsel veya topolojik genişlemesidir.',
            'a < b ve c < 0 ⇒ ac > bc: negatif çarpan sıralamayı tersine çevirir.',
            'ab > 0 ve a < b ⇒ 1/a > 1/b: ters çevirmede aynı işaret şartı zorunludur.',
            '[a, b], (a, b), [a, b), (a, b]: köşeli ayraç dâhil (≤, ≥), yay ayraç hariç (<, >).',
            '∪ (“veya”), ∩ (“ve”), A ∖ B (A’da olup B’de olmayan elemanlar).'
          ],
          'A = {x ∈ ℝ : −2 < 1 − 3x ≤ 7} ve B = {x ∈ ℝ : 1/x ≥ 1/2} kümelerini aralık olarak bul; A ∩ B, A ∪ B ve A ∖ B kümelerini yaz.',
          [
            step(
              'A kümesindeki eşitsizlikte her taraftan 1 çıkar ve ardından negatif −3 sayısına bölerek her iki eşitsizlik yönünü ters çevir.',
              R`-2<1-3x\le 7\ \Longleftrightarrow\ -3<-3x\le 6\ \Longleftrightarrow\ -2\le x<1\ \Longrightarrow\ A=[-2,1)`
            ),
            step(
              'B kümesinde x ≠ 0 şartını koru: x < 0 iken 1/x < 0 < 1/2 olduğundan çözüm çıkmaz. Dolayısıyla x > 0 olmalıdır; şimdi her iki taraf pozitif olduğundan ters çevirme güvenlidir.',
              R`x>0\ \text{ve}\ \frac{1}{x}\ge\frac{1}{2}\ \Longleftrightarrow\ 0<x\le 2\ \Longrightarrow\ B=(0,2]`
            ),
            step(
              'A = [−2, 1) ile B = (0, 2] aralıklarını aynı sayı doğrusuna yerleştirerek kesişim ve birleşimi oku.',
              R`A\cap B=(0,1),\qquad A\cup B=[-2,2]`
            ),
            step(
              'A ∖ B farkında A’da bulunup B’de bulunmayan noktaları seç: 0 sayısı A’da vardır ancak B = (0, 2] kümesinde hariç olduğundan 0 fark kümesine dâhil kalır.',
              R`A\setminus B=[-2,1)\setminus(0,2]=[-2,0]`
            )
          ],
          '1/x ≥ 1/2 eşitsizliğinde x’in işaretini incelemeden doğrudan x ≤ 2 yazıp negatif x’leri çözüme katmak veya A ∖ B alırken 0 noktasını yanlışlıkla dışlamak.'
        )
      },

      'Mutlak değer bir uzaklıktır': {
        body: 'Bir x reel sayısının mutlak değeri, x ≥ 0 için x ve x < 0 için −x olmak üzere parçalı biçimde tanımlanır; geometrik olarak |x| sayısı x’in sıfıra uzaklığını, |x − a| ise sayı doğrusunda x ile a noktaları arasındaki mesafeyi ölçer. Bu yorum sayesinde r > 0 için |x − a| < r eşitsizliği a merkezli (a − r, a + r) açık aralığını, |x − a| > r ise bu aralığın dışını (−∞, a − r) ∪ (a + r, ∞) verir; r ≤ 0 sınır durumları ise ayrı denetlenmelidir. Karekökle kare birbirini götürürken negatif olmayan esas kök korunduğundan √(x²) = |x| özdeşliği vazgeçilmezdir. Birden fazla mutlak değer içeren denklem ve eşitsizlikler, iç ifadeleri sıfırlayan kritik noktalarla sayı doğrusunu bölgelere ayırıp her bölge sonucunu kendi aralığıyla kesiştirerek çözülür.',
        formulaLatex: [
          R`|x|=\begin{cases}x, & x\ge 0\\ -x, & x<0\end{cases},\qquad \sqrt{x^2}=|x|,\qquad |xy|=|x||y|,\quad \left|\frac{x}{y}\right|=\frac{|x|}{|y|}\ (y\ne 0)`,
          R`r>0:\quad |x-a|<r\iff a-r<x<a+r,\qquad |x-a|>r\iff x<a-r\ \text{veya}\ x>a+r`,
          R`\sum_{k=1}^{m}|x-a_k|\le C\ \Longrightarrow\ \text{kritik noktalar }a_1<\cdots<a_m\text{ ile aralık ayrımı ve kesişim}`
        ],
        tip: 'Her bölge çözümünü mutlaka o bölgenin tanım koşuluyla kesiştir ve √(u²) gördüğün her yerde işareti incelemeden önce |u| yaz!',
        guide: guide(
          'Tekli uzaklık eşitsizliklerini, √(u²) = |u| tuzaklarını ve çoklu mutlak değerli eşitsizlikleri eksiksiz çözmek.',
          [
            gs(
              'Sağ tarafın işaretini kontrol et ve tekli kalıbı uygula',
              'r > 0 ise |u| < r iki uçlu aralığa, |u| > r iki sonsuz kola açılır. Eğer r ≤ 0 ise standart kalıp yerine doğrudan |u| ≥ 0 özelliğinden karar ver.',
              R`|u|<-2\Rightarrow \varnothing,\qquad |u|\le 0\Rightarrow u=0,\qquad |u|>-2\Rightarrow \mathbb{R}`
            ),
            gs(
              'Karekök içindeki tam kareyi mutlak değerle çıkar',
              '√(x² − 2ax + a²) = √((x − a)²) = |x − a| yaz; ardından x’in hangi aralıkta verildiğine bakarak işaretini aç.',
              R`\sqrt{(x-a)^2}=|x-a|=\begin{cases}x-a, & x\ge a\\ a-x, & x<a\end{cases}`
            ),
            gs(
              'Çoklu mutlak değerde kritik noktaları sırala ve bölgeleri kur',
              'Her mutlak değerin içini sıfırlayan x değerlerini küçükten büyüğe diz; bu n kritik nokta sayı doğrusunu n + 1 bölgeye böler ve her bölgede tüm iç işaretler sabittir.',
              R`a_1<a_2:\quad (-\infty,a_1),\quad [a_1,a_2),\quad [a_2,\infty)`
            ),
            gs(
              'Alt çözümleri kendi bölgesiyle kesiştirip birleştir',
              'Her bölgede elde edilen çözüm kümesini S_k = (bölge_k) ∩ (bulunan eşitsizlik) olarak al; genel çözüm tüm S_k kümelerinin birleşimidir.',
              R`\text{ÇK}=\bigcup_{k=1}^{n+1}\bigl(I_k\cap C_k\bigr)`
            )
          ],
          {
            question: 'x < 2 için √(x² − 4x + 4) + |x − 5| ifadesini mutlak değer olmadan sadeleştir.',
            answer: '√((x − 2)²) = |x − 2| olur. x < 2 olduğundan x − 2 < 0 ve x − 5 < −3 < 0 elde edilir; dolayısıyla |x − 2| + |x − 5| = (2 − x) + (5 − x) = 7 − 2x bulunur.',
            latex: R`x<2\ \Longrightarrow\ \sqrt{(x-2)^2}+|x-5|=|x-2|+|x-5|=(2-x)+(5-x)=7-2x`
          }
        ),
        deepDive: deep(
          [
            'Mutlak değeri yalnızca “eksiyi artı yapar” diye ezberlemek değişken içeren ifadelerde hızla hata yaptırır; oysa |x − a| ifadesini sayı doğrusunda x ile a arasındaki uzaklık olarak okumak tüm kuralları tek bir geometrik resme bağlar. Örneğin |x − 1| + |x + 2| ≤ 5 eşitsizliği, x noktasının 1’e ve −2’ye olan uzaklıklarının toplamının 5’i aşmaması demektir.',
            'Geometrik doğrulama, cebirsel bölge ayrımının neden çalıştığını da açıklar: −2 ile 1 arasındaki uzaklık zaten 3’tür, bu yüzden [−2, 1] içindeki her x için uzaklıklar toplamı sabit 3 olur ve ≤ 5 koşulunu otomatik sağlar. Aralığın dışına d birim çıkıldığında her iki noktaya olan uzaklık da d kadar artacağından toplam 3 + 2d olur; 3 + 2d ≤ 5 koşulu d ≤ 1 vererek çözümü [−3, 2] olarak kilitler.',
            'En kritik iki kenar durum vardır: birincisi √(x²) = |x| özdeşliğidir; karekök sembolü tanım gereği ≥ 0 olan esas kökü ürettiğinden x < 0 iken √(x²) = −x > 0 çıkar (örneğin x = −4 için √((−4)²) = 4 = −(−4)). İkincisi ise çoklu mutlak değerde bir alt bölgede bulunan eşitsizliği kendi bölge aralığıyla kesiştirmeyi unutmaktır; örneğin x < −2 bölgesinde x ≥ −3 bulduğunda sonuç [−3, ∞) değil [−3, −2) olur.'
          ],
          'Uzaklık eşitsizliklerinde, tam kare içeren karekök sadeleştirmelerinde ve |x − a| ± |x − b| ≤ c türü parçalı denklem/eşitsizlik sorularında.',
          [
            '|x| ≥ 0 ve |x| = 0 ⇔ x = 0; uzaklık asla negatif olamaz.',
            '|x − a| < r ⇔ x ∈ (a − r, a + r) (r > 0): a merkezli r yarıçaplı açık komşuluk.',
            '|x − a| > r ⇔ x ∈ (−∞, a − r) ∪ (a + r, ∞) (r ≥ 0): dış bölge.',
            '√(u²) = |u|: özellikle x → −∞ limitlerinde ve parçalı sadeleştirmelerde işaret belirler.',
            'Çoklu mutlak değerde bölge ayrımı: her alt çözüm kendi tanım bölgesiyle kesiştirilir.'
          ],
          '|x − 1| + |x + 2| ≤ 5 eşitsizliğini kritik nokta ayrımıyla çöz ve çözüm kümesini tek aralık olarak yaz.',
          [
            step(
              'Mutlak değer içlerini sıfırlayan kritik noktaları bul: x = −2 ve x = 1 sayı doğrusunu (−∞, −2), [−2, 1) ve [1, ∞) bölgelerine ayırır.',
              R`x+2=0\Rightarrow x=-2,\qquad x-1=0\Rightarrow x=1`
            ),
            step(
              'I. Bölge (x < −2): her iki iç ifade negatiftir; eşitsizliği açıp x < −2 koşuluyla kesiştir.',
              R`-(x-1)-(x+2)\le 5\iff -2x-1\le 5\iff x\ge -3\ \Longrightarrow\ S_1=[-3,-2)`
            ),
            step(
              'II. Bölge (−2 ≤ x < 1): x + 2 ≥ 0 ve x − 1 < 0 olduğundan x terimleri sadeleşir ve doğru bir eşitsizlik kalır; tüm bölge çözümdür.',
              R`-(x-1)+(x+2)\le 5\iff 3\le 5\ (\text{daima doğru})\ \Longrightarrow\ S_2=[-2,1)`
            ),
            step(
              'III. Bölge (x ≥ 1): her iki iç ifade pozitiftir; sonucu x ≥ 1 ile kesiştir ve üç alt çözümü birleştir.',
              R`(x-1)+(x+2)\le 5\iff 2x+1\le 5\iff x\le 2\ \Longrightarrow\ S_3=[1,2],\quad \text{ÇK}=S_1\cup S_2\cup S_3=[-3,2]`
            )
          ],
          'Bölge II’de 3 ≤ 5 çıkınca çözümün tüm ℝ olduğunu sanmak (yalnızca [−2, 1) bölgesinde geçerlidir!) ya da |u| > r eşitsizliğini −r < u < r biçiminde yazmak.'
        )
      },

      'Kompleks sayılarda işlem ve eşlenik': {
        body: 'Reel sayılarda kökü olmayan x² + 1 = 0 denklemi, i² = −1 sanal biriminin eklenmesiyle ℂ = {a + bi : a, b ∈ ℝ} cismini doğurur; bu cisimde toplama ve çarpma tüm alan aksiyomlarını sağlar ancak i² = −1 < 0 nedeniyle ℂ üzerinde reel sayılarınki gibi bir sıralama (<) tanımlanamaz. iⁿ kuvvetleri tüm tam sayı n ∈ ℤ (negatif üsler dâhil) için 4’e bölüm kalanına göre {1, i, −1, −i} döngüsünde tekrar eder. z = a + bi sayısının eşleniği z̄ = a − bi toplama ve çarpmayı korur, Re(z) = (z + z̄)/2 ile Im(z) = (z − z̄)/(2i) özdeşliklerini ve z·z̄ = |z|² ≥ 0 eşitliğini verir. Modül çarpma ve bölmeye dağılır (|zw| = |z||w|, |z/w| = |z|/|w|), karmaşık üçgen eşitsizliği |z + w| ≤ |z| + |w| geçerlidir; bölme eşlenikle paydayı reel yaparak, z² = a + bi denklemi ise reel–sanal eşitlemesi ve |z|² = |z²| kısayoluyla cebirsel olarak çözülür.',
        formulaLatex: [
          R`\overline{z+w}=\bar z+\bar w,\qquad \overline{zw}=\bar z\,\bar w,\qquad \operatorname{Re}(z)=\frac{z+\bar z}{2},\qquad \operatorname{Im}(z)=\frac{z-\bar z}{2i}`,
          R`z\bar z=a^2+b^2=|z|^2,\qquad \frac{w}{z}=\frac{w\bar z}{|z|^2}\ (z\ne 0),\qquad i^{4k+r}=i^r\ (k\in\mathbb{Z},\ r\in\{0,1,2,3\})`,
          R`|zw|=|z||w|,\qquad \left|\frac{z}{w}\right|=\frac{|z|}{|w|}\ (w\ne 0),\qquad \bigl||z|-|w|\bigr|\le |z+w|\le |z|+|w|`
        ],
        tip: 'Im(a + bi) = b reel bir katsayıdır (i içermez!), ℂ içinde eşitsizlik (ör. 2i > i) yazılamaz ve z² = a + bi çözerken x² + y² = √(a² + b²) denklemi işlemi yarıya indirir.',
        guide: guide(
          'Eşlenik cebiri, modül özellikleri, tam sayı i kuvvetleri ve z² = a + bi denklemlerini sistemli biçimde çözmek.',
          [
            gs(
              'iⁿ kuvvetlerini negatif üsler dâhil mod 4’e indirge',
              'Her n ∈ ℤ tam sayısını n = 4k + r (r ∈ {0, 1, 2, 3}) biçiminde yaz; özellikle i⁻¹ = 1/i = −i olduğundan negatif üslerde 4’ün katını ekleyerek pozitif kalana geç.',
              R`i^0=1,\quad i^1=i,\quad i^2=-1,\quad i^3=-i,\qquad i^{-n}=\frac{1}{i^n}=(-i)^n`
            ),
            gs(
              'Bölme ve sadeleştirmede eşlenik ve modül kurallarını kullan',
              'Paydayı reel yapmak için kesri paydanın eşleniğiyle genişlet; yalnız |w/z| modülü soruluyorsa bölme yapmadan doğrudan |w|/|z| oranını hesapla.',
              R`\frac{c+di}{a+bi}=\frac{(c+di)(a-bi)}{a^2+b^2},\qquad \left|\frac{(1+i)^5}{(3-4i)^2}\right|=\frac{(\sqrt2)^5}{5^2}=\frac{4\sqrt2}{25}`
            ),
            gs(
              'Eşlenik özdeşlikleriyle reel/sanal yapıyı test et',
              'Bir karmaşık sayının reel olması z = z̄, saf sanal olması z = −z̄ koşuluna denktir; karmaşık üçgen eşitsizliği z·w̄ + z̄·w = 2 Re(z w̄) ≤ 2|z||w| üzerinden gelir.',
              R`z\in\mathbb{R}\iff z=\bar z,\qquad |z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\bar w)\le(|z|+|w|)^2`
            ),
            gs(
              'z² = a + bi denkleminde modül eşitliğini sisteme ekle',
              'z = x + yi (x, y ∈ ℝ) yazıp x² − y² = a ve 2xy = b denklemlerine x² + y² = √(a² + b²) eşitliğini ekle; x ve y’nin işaret eşleşmesini 2xy = b’nin işaretine göre belirle.',
              R`\begin{cases}x^2-y^2=a\\ x^2+y^2=\sqrt{a^2+b^2}\\ 2xy=b\end{cases}\ \Longrightarrow\ x^2=\frac{\sqrt{a^2+b^2}+a}{2},\quad y^2=\frac{\sqrt{a^2+b^2}-a}{2}`
            )
          ],
          {
            question: 'w = (1 + i) / i⁻¹⁵ sayısının reel kısmını, sanal kısmını ve modülünü bul.',
            answer: '−15 = 4(−4) + 1 olduğundan i⁻¹⁵ = i¹ = i olur. Pay ve paydayı −i ile çarpınca w = (1 + i)(−i)/1 = 1 − i bulunur; Re(w) = 1, Im(w) = −1 ve |w| = √2’dir.',
            latex: R`i^{-15}=i^{-16+1}=i,\qquad w=\frac{1+i}{i}=(1+i)(-i)=1-i\ \Longrightarrow\ \operatorname{Re}(w)=1,\ \operatorname{Im}(w)=-1,\ |w|=\sqrt{2}`
          }
        ),
        deepDive: deep(
          [
            'Kompleks sayılar yalnızca x² = −1 için yapay bir sembol değildir; ℝ² düzlemi üzerinde (a, b)·(c, d) = (ac − bd, ad + bc) kuralıyla tanımlanan eksiksiz bir cebirsel cisimdir. Sıfırdan farklı her z sayısının çarpımsal tersi z⁻¹ = z̄/|z|² olduğundan tüm dört işlem kapalıdır; ancak ℂ’de pozitiflik aksiyomu i² = −1 yüzünden çöktüğü için karmaşık sayılar arasında büyüklük sırası kurulamaz, yalnızca modülleri |z| ve |w| reel sayı olarak karşılaştırılabilir.',
            'Karmaşık üçgen eşitsizliği |z + w| ≤ |z| + |w| doğrudan eşlenik cebirinden kanıtlanır: |z + w|² = (z + w)(z̄ + w̄) = |z|² + |w|² + z w̄ + z̄ w = |z|² + |w|² + 2 Re(z w̄) yazılır. Her karmaşık u için Re(u) ≤ |u| olduğundan 2 Re(z w̄) ≤ 2|z w̄| = 2|z||w| bulunur ve karekök alınınca |z + w| ≤ |z| + |w| elde edilir. Bu aynı zamanda düzlemde vektör toplamının üçgen eşitsizliğidir.',
            'z² = a + bi denkleminde en sık yapılan ihmal, x² ve y² bulunduktan sonra elde edilen dört ( ±x, ±y ) ikilisinin hepsini kök diye yazmaktır. Oysa 2xy = b denklemi x ile y’nin çarpımının işaretini sabitler: b > 0 ise x ve y aynı işaretli, b < 0 ise zıt işaretli olmak zorundadır; böylece her sıfır olmayan karmaşık sayının tam olarak birbirinin eksilisi iki karekökü vardır.'
          ],
          'Kompleks kesir sadeleştirme, modül/eşlenik ispatları, negatif tam sayı i kuvvetleri ve ikinci derece karmaşık kök (z² = a + bi) sorularında.',
          [
            'z = a + bi: Re(z) = a ve Im(z) = b reel sayılardır (Im(z) asla i taşımaz).',
            'Eşlenik homomorfizması: (z ± w)̄ = z̄ ± w̄, (zw)̄ = z̄w̄, (z/w)̄ = z̄/w̄.',
            'z · z̄ = |z|² = a² + b²: paydayı reel yapmanın ve modül karelerinin anahtarı.',
            'Modül çarpımsallığı: |zw| = |z||w|, |zⁿ| = |z|ⁿ ve |z̄| = |z|.',
            'Karmaşık üçgen eşitsizliği: ||z| − |w|| ≤ |z + w| ≤ |z| + |w|.'
          ],
          'z² = 3 − 4i denkleminin tüm kompleks köklerini cebirsel yöntemle bul.',
          [
            step(
              'z = x + yi (x, y ∈ ℝ) yazıp kare al; reel ve sanal kısımları karşılıklı eşitle.',
              R`(x+yi)^2=(x^2-y^2)+2xy\,i=3-4i\ \Longrightarrow\ x^2-y^2=3,\qquad 2xy=-4`
            ),
            step(
              'Modül eşitliği |z|² = |z²| özelliğini kullanarak x² + y² toplamını doğrudan bul.',
              R`x^2+y^2=|z|^2=|z^2|=|3-4i|=\sqrt{3^2+(-4)^2}=5`
            ),
            step(
              'x² + y² = 5 ve x² − y² = 3 denklemlerini taraf tarafa toplayıp çıkararak x ve y adaylarını elde et.',
              R`2x^2=8\Rightarrow x=\pm 2,\qquad 2y^2=2\Rightarrow y=\pm 1`
            ),
            step(
              '2xy = −4 < 0 olduğundan x ve y zıt işaretli seçilir; elde edilen iki kökü karesini alarak doğrula.',
              R`z_1=2-i,\quad z_2=-2+i;\qquad (2-i)^2=4-4i+i^2=3-4i`
            )
          ],
          'x = ±2 ve y = ±1 bulunca 2xy = −4 işaret koşulunu unutup 2 + i ve −2 − i sayılarını da çözüm sanmak (oysa (2 + i)² = 3 + 4i çıkar).'
        )
      },

      'Modül, argüman ve kutupsal gösterim': {
        body: 'Her z = a + bi sayısı Argand (Gauss) düzleminde (a, b) noktasına karşılık gelir; modül r = |z| = √(a² + b²) orijine uzaklığı, argüman θ ise pozitif reel eksenden saat yönünün tersine ölçülen açıyı verir. Sıfır olmayan her z’nin argümanı 2π tam katları kadar değişebildiğinden, tek değerli esas argüman genellikle Arg(z) ∈ (−π, π] aralığında seçilir. Yalnız arctan(b/a) formülü (−π/2, π/2) değerlerini ürettiği için II. ve III. bölgelerde π ekleme/çıkarma yapılmadan doğru açıyı vermez; ayrıca a = 0 olan sanal eksen ile b = 0 olan reel eksen ayrı incelenir. Kutupsal biçim z = r(cos θ + i sin θ) çarpma ve bölmeyi geometrik dönme–ölçeklemeye dönüştürür ve De Moivre Teoremi tüm tam sayı üsler n ∈ ℤ (negatif n için z ≠ 0) boyunca yüksek kuvvetleri tek satıra indirir.',
        formulaLatex: [
          R`z=r(\cos\theta+i\sin\theta)=r\operatorname{cis}\theta,\qquad r=|z|=\sqrt{a^2+b^2},\quad a=r\cos\theta,\ b=r\sin\theta`,
          R`z_1z_2=r_1r_2\operatorname{cis}(\theta_1+\theta_2),\qquad \frac{z_1}{z_2}=\frac{r_1}{r_2}\operatorname{cis}(\theta_1-\theta_2)\quad (z_2\ne 0)`,
          R`z^n=r^n(\cos n\theta+i\sin n\theta)\quad (\forall n\in\mathbb{Z};\ n\le 0\text{ için }z\ne 0)`
        ],
        tip: 'arctan(b/a) yalnızca I. ve IV. bölgelerde Arg(z)’yi verir; II. bölgede +π, III. bölgede −π düzeltmesi yap ve z = 0 için argümanın tanımsız olduğunu unutma!',
        guide: guide(
          'Argand düzleminde esas argümanı tüm bölgelerde hatasız belirleyip kutupsal çarpma/bölme ve De Moivre uygulamak.',
          [
            gs(
              'Noktanın bölgesini veya eksen konumunu çizerek belirle',
              'a ve b işaretlerine bakarak (a, b) noktasını dört bölgeden ya da dört yarı eksenden birine yerleştir; r = √(a² + b²) modülünü hesapla.',
              R`a=0:\ \operatorname{Arg}(bi)=\begin{cases}\frac{\pi}{2}, & b>0\\ -\frac{\pi}{2}, & b<0\end{cases},\qquad b=0:\ \operatorname{Arg}(a)=\begin{cases}0, & a>0\\ \pi, & a<0\end{cases}`
            ),
            gs(
              'Esas argüman Arg(z) ∈ (−π, π] için bölge düzeltmesini uygula',
              'a > 0 (I. ve IV. bölge) ise Arg(z) = arctan(b/a); a < 0 ve b > 0 (II. bölge) ise arctan(b/a) + π; a < 0 ve b < 0 (III. bölge) ise arctan(b/a) − π olur.',
              R`\operatorname{Arg}(a+bi)=\begin{cases}\arctan(b/a), & a>0\\ \arctan(b/a)+\pi, & a<0,\ b>0\\ \arctan(b/a)-\pi, & a<0,\ b<0\end{cases}`
            ),
            gs(
              'Çarpma ve bölmeyi modül–açı kuralıyla yap',
              'İki karmaşık sayıyı çarpmak modülleri çarpıp açıları toplar (ölçekleme + döndürme); bölmek modülleri bölüp açıları çıkarır. Gerektiğinde açıya 2kπ ekleyerek (−π, π] içine çek.',
              R`|z_1z_2|=|z_1||z_2|,\qquad \arg(z_1z_2)=\arg(z_1)+\arg(z_2)+2k\pi`
            ),
            gs(
              'De Moivre Teoremini tüm n ∈ ℤ kuvvetleri için uygula',
              'n pozitif, sıfır ya da negatif tam sayı (z ≠ 0) olsun rⁿ cis(nθ) yaz; açıyı 2π modunda sadeleştirip sonucu a + bi standart biçimine çevir.',
              R`z^{-m}=r^{-m}\bigl(\cos(-m\theta)+i\sin(-m\theta)\bigr)=r^{-m}(\cos m\theta-i\sin m\theta)`
            )
          ],
          {
            question: 'z = −√3 − i sayısının modülünü, esas argümanı Arg(z) ∈ (−π, π] değerini ve z⁻³ kuvvetini bul.',
            answer: '(−√3, −1) III. bölgededir; r = √(3 + 1) = 2 ve referans açı π/6 olduğundan Arg(z) = π/6 − π = −5π/6 olur. De Moivre ile z⁻³ = 2⁻³ cis(5π/2) = (1/8) cis(π/2) = i/8 bulunur.',
            latex: R`z=2\operatorname{cis}\!\left(-\frac{5\pi}{6}\right)\ \Longrightarrow\ z^{-3}=2^{-3}\operatorname{cis}\!\left(\frac{5\pi}{2}\right)=\frac{1}{8}\operatorname{cis}\!\left(\frac{\pi}{2}\right)=\frac{i}{8}`
          }
        ),
        deepDive: deep(
          [
            'Kutupsal gösterim karmaşık çarpmanın gizli geometrisini açığa çıkarır: herhangi bir z sayısını w = r(cos φ + i sin φ) ile çarpmak, z vektörünü orijin etrafında φ açısı kadar saat yönünün tersine döndürmek ve uzunluğunu r katına ölçeklemek demektir. Özel olarak i = 1·cis(π/2) ile çarpmak tam 90° döndürmedir; i² = −1 ise iki kez 90° yani 180° döndürmenin −1 ile çarpmaya eşit olmasından başka bir şey değildir.',
            'Çarpma kuralı doğrudan toplam–fark trigonometrik özdeşliklerinden kanıtlanır: (cos θ₁ + i sin θ₁)(cos θ₂ + i sin θ₂) = (cos θ₁ cos θ₂ − sin θ₁ sin θ₂) + i(sin θ₁ cos θ₂ + cos θ₁ sin θ₂) = cos(θ₁ + θ₂) + i sin(θ₁ + θ₂). De Moivre Teoremi pozitif n için bu eşitlik üzerinden tümevarımla, n = 0 için z⁰ = 1 tanımıyla ve negatif n = −m için z⁻ᵐ = 1/zᵐ = r⁻ᵐ cis(−mθ) bölme kuralıyla tüm ℤ kümesine genişler.',
            'Argüman hesabında en kritik incelik, tan(θ + π) = tan θ periyodudur: (−1, −√3) ile (1, √3) noktaları aynı b/a = √3 oranını verir, ancak aralarında 180° açı farkı vardır! Bu yüzden tan θ = b/a yerine her zaman cos θ = a/r ve sin θ = b/r çiftini birlikte kontrol etmek veya noktayı kabaca düzlemde işaretlemek hatayı sıfırlar. Ayrıca Arg(z₁z₂) her zaman Arg(z₁) + Arg(z₂)’ye eşit olmaz; toplam (−π, π] dışına taşarsa 2π eklemek ya da çıkarmak gerekir.'
          ],
          'Karmaşık sayıların yüksek pozitif/negatif kuvvetlerini, çarpım–bölüm oranlarını veya Argand düzlemindeki döndürme etkisini hesaplarken.',
          [
            'Arg(z) ∈ (−π, π]: sıfırdan farklı z için tek değerli esas argüman; arg(z) = Arg(z) + 2kπ.',
            'Eksen açıları: +reel (0), +sanal (π/2), −reel (π), −sanal (−π/2); z = 0 için tanımsız.',
            'Geometrik çarpma: modüller çarpılır, açılar toplanır (döndürme + ölçekleme).',
            'De Moivre (n ∈ ℤ): [r(cos θ + i sin θ)]ⁿ = rⁿ(cos nθ + i sin nθ) (n ≤ 0 için z ≠ 0).',
            'Doğrulama kuralı: bulduğun θ için r cos θ = a ve r sin θ = b eşitliklerini son kez denetle.'
          ],
          'z = (−1 − √3 i)⁵ / (1 − i)⁴ sayısını kutupsal biçim ve De Moivre Teoremiyle a + bi biçiminde hesapla.',
          [
            step(
              'Payın tabanı z₁ = −1 − √3 i III. bölgededir: r₁ = 2 ve cos θ₁ = −1/2, sin θ₁ = −√3/2 olduğundan Arg(z₁) = −2π/3 seçilir.',
              R`z_1=-1-\sqrt{3}\,i=2\operatorname{cis}\!\left(-\frac{2\pi}{3}\right)`
            ),
            step(
              'Paydanın tabanı z₂ = 1 − i IV. bölgededir: r₂ = √2 ve Arg(z₂) = −π/4 olur.',
              R`z_2=1-i=\sqrt{2}\operatorname{cis}\!\left(-\frac{\pi}{4}\right)`
            ),
            step(
              'Her iki kuvvete De Moivre Teoremini uygula ve 2π katlarını çıkararak açıları sadeleştir.',
              R`z_1^5=2^5\operatorname{cis}\!\left(-\frac{10\pi}{3}\right)=32\operatorname{cis}\!\left(\frac{2\pi}{3}\right),\qquad z_2^4=(\sqrt{2})^4\operatorname{cis}(-\pi)=4\operatorname{cis}(-\pi)`
            ),
            step(
              'Kutupsal bölme kuralıyla modülleri böl, açıları çıkar ve standart a + bi biçimine geç.',
              R`z=\frac{32}{4}\operatorname{cis}\!\left(\frac{2\pi}{3}-(-\pi)\right)=8\operatorname{cis}\!\left(\frac{5\pi}{3}\right)=8\left(\frac{1}{2}-i\frac{\sqrt{3}}{2}\right)=4-4\sqrt{3}\,i`
            )
          ],
          '−1 − √3 i için arctan((−√3)/(−1)) = arctan(√3) = π/3 yazıp noktanın III. bölgede olduğunu unutmak ve tüm açıyı π kadar kaydırmak.'
        )
      }
    },

    sequences: {
      'Dizi: doğal sayı girdili fonksiyon': {
        body: 'Bir reel sayı dizisi, tanım kümesi ℕ = {1, 2, 3, …} (veya belirli bir n₀ başlangıç tam sayısından büyük eşit {n ∈ ℤ : n ≥ n₀} kümesi) olan ve her n indisine tek bir aₙ ∈ ℝ atayan fonksiyondur. Dizi ya kapalı genel terim formülüyle aₙ = f(n) biçiminde ya da bir veya birkaç başlangıç değeri eşliğinde özyinelemeli kural (ör. aₙ₊₁ = F(aₙ) veya Fibonacci gibi Fₙ₊₂ = Fₙ₊₁ + Fₙ) ile tanımlanır. Bir dizinin üstten sınırlı olması ∃U ∈ ℝ, ∀n aₙ ≤ U; alttan sınırlı olması ∃L ∈ ℝ, ∀n aₙ ≥ L; sınırlı olması ise hem alttan hem üstten sınırlı, yani ∃M > 0, ∀n |aₙ| ≤ M olması demektir. Dizi terimlerinin davranışını incelemek, terimleri sonsuza kadar toplayan seri (∑ aₙ) incelemekle aynı değildir; MAT1001’de yalnızca diziler işlenir, sonsuz seriler MAT1002 konusudur.',
        formulaLatex: [
          R`a:\{n\in\mathbb{Z}:n\ge n_0\}\to\mathbb{R},\qquad n\mapsto a_n,\qquad (a_n)_{n=n_0}^{\infty}=(a_{n_0},a_{n_0+1},\dots)`,
          R`a_n=f(n)\ (\text{kapalı formül}),\qquad a_1=c,\ a_{n+1}=F(a_n)\ (\text{özyinelemeli tanım})`,
          R`(a_n)\ \text{sınırlı}\ \Longleftrightarrow\ \exists m,U\in\mathbb{R}\ \forall n,\ m\le a_n\le U\ \Longleftrightarrow\ \exists M>0\ \forall n,\ |a_n|\le M`
        ],
        tip: 'Dizi (aₙ) ile seri ∑ aₙ birbirinden tamamen farklıdır; ayrıca sınırlılık kanıtında M sabiti n’den bağımsız tek bir reel sayı olmalıdır!',
        guide: guide(
          'Kapalı ve özyinelemeli dizileri doğru başlangıç indisiyle üretip sınırlılık eşitsizliklerini kurmak.',
          [
            gs(
              'Başlangıç indisi n₀ ile payda/kök kısıtlarını kontrol et',
              'Bazı genel terimler n = 1 veya n = 2’de tanımsız olabilir (ör. 1/(n − 2) için n ≥ 3). İlk terimi mutlaka verilen n₀ başlangıç indisiyle hesapla.',
              R`a_n=\frac{1}{n-2}\ (n\ge 3):\quad a_3=1,\ a_4=\frac{1}{2},\ a_5=\frac{1}{3}`
            ),
            gs(
              'Kapalı formül ile özyinelemeyi ayrı yöntemle değerlendir',
              'Kapalı formülde n doğrudan yerine konur; özyinelemede ise bir terim bir veya iki önceki terimden üretilir ve aₙ yerine asla n yazılmaz.',
              R`a_1=1,\ a_2=1,\ a_{n+2}=a_{n+1}+a_n\ \Longrightarrow\ (1,1,2,3,5,8,\dots)`
            ),
            gs(
              'Üstten ve alttan sınırlılığı n’den bağımsız sabitlerle kanıtla',
              'Sınırlılık göstermek için terimi polinom bölmesi veya −1 ≤ (−1)ⁿ ≤ 1, |sin n| ≤ 1 gibi evrensel eşitsizliklerle iki sabit sayı arasına sıkıştır.',
              R`m\le a_n\le U\ (\forall n\ge n_0)\ \Longrightarrow\ |a_n|\le M=\max\{|m|,|U|\}`
            ),
            gs(
              'Sınırsızlık için verilen her M’yi aşan bir n indisi göster',
              'Dizi sınırlı değilse (ör. aₙ = n veya (−2)ⁿ), hangi M > 0 seçilirse seçilsin |aₙ| > M sağlayan bir n bulunduğunu açıkça belirt.',
              R`\forall M>0,\ \exists n\in\mathbb{N}:\ |a_n|>M\ \Longrightarrow\ (a_n)\text{ sınırsız}`
            )
          ],
          {
            question: 'a₁ = 1, a₂ = 2 ve aₙ₊₂ = 2aₙ₊₁ − aₙ özyinelemeli dizisinin a₃, a₄, a₅ terimlerini ve kapalı genel terimini bul; dizi sınırlı mıdır?',
            answer: 'a₃ = 2(2) − 1 = 3, a₄ = 2(3) − 2 = 4, a₅ = 2(4) − 3 = 5 elde edilir; genel terim aₙ = n’dir. Alttan 1 ile sınırlıdır ancak üstten sınırlı olmadığından dizi sınırsızdır.',
            latex: R`a_3=3,\ a_4=4,\ a_5=5,\qquad a_n=n\ (\forall n\ge 1)\ \Longrightarrow\ \text{üstten sınırsız (sınırsız)}`
          }
        ),
        deepDive: deep(
          [
            'Bir diziyi sıradan bir reel fonksiyondan ayıran tek şey, girdilerinin yalnızca ayrık doğal sayılar olmasıdır: grafiği düzlemde (n, aₙ) noktalarından oluşan bir nokta bulutudur. Buna karşın bir özyinelemeli tanımda kural fonksiyonun kendisini bir sonraki adıma bağlar; başlangıç koşulları değiştiğinde aynı kural bambaşka diziler üretebilir (örneğin aₙ₊₁ = aₙ² kuralı a₁ = 1/2 için 0’a giderken a₁ = 2 için +∞’a patlar).',
            'Sınırlılığın iki eşdeğer biçimi olduğunu görmek ilerideki kanıtlarda büyük kolaylık sağlar: m ≤ aₙ ≤ U sağlanıyorsa M = max{|m|, |U|} > 0 seçildiğinde her n için |aₙ| ≤ M olur; tersine |aₙ| ≤ M ise −M ≤ aₙ ≤ M yazılır. Burada en önemli kural, M’nin tüm n indisleri için ortak ve sabit olmasıdır; |aₙ| ≤ n + 1 yazmak sınırlılık kanıtı değildir çünkü sağ taraf n’ye bağlı büyür.',
            'MAT1001’de öğrencilerin sıkça karıştırdığı bir diğer ayrım dizi–seri farkıdır: aₙ = 1/n dizisinin terimleri 0’a yakınsar, buna karşılık bu terimlerin toplamı olan harmonik seri ∑ 1/n (kısmi toplamlar dizisi Hₙ) sonsuza ıraksar. MAT1001 boyunca aksi açıkça belirtilmedikçe (aₙ) terimlerinin kendi dizisi incelenir; kısmi toplamlar ise gerektiğinde özel bir dizi örneği olarak ele alınır.'
          ],
          'Bir dizinin ilk terimlerini üretirken, özyineleme kuralını kapalı formüle çevirirken veya dizinin sınırlı/sınırsız olduğunu kanıtlarken.',
          [
            'a : ℕ → ℝ: her n ≥ n₀ indisine tek bir reel aₙ değeri atayan ayrık fonksiyon.',
            'Kapalı formül vs özyineleme: aₙ = f(n) doğrudan hesap verir; aₙ₊₁ = F(aₙ) başlangıç terimi ister.',
            'Üstten sınırlı (aₙ ≤ U), alttan sınırlı (aₙ ≥ L), sınırlı (|aₙ| ≤ M; M sabiti n’den bağımsız).',
            'Dizi ≠ seri: (aₙ) sıralı terimler listesidir; terimleri toplayan sonsuz seri MAT1002 kapsamındadır.'
          ],
          'aₙ = (3n + (−1)ⁿ) / (n + 1) (n ≥ 1) dizisinin ilk dört terimini hesapla ve ∃M > 0, ∀n ≥ 1, |aₙ| ≤ M olacak biçimde sınırlı olduğunu kanıtla.',
          [
            step(
              'n = 1, 2, 3, 4 değerlerini doğrudan yerine koyarak ilk dört terimi ve işaret değişimini gör.',
              R`a_1=\frac{3-1}{2}=1,\quad a_2=\frac{6+1}{3}=\frac{7}{3},\quad a_3=\frac{9-1}{4}=2,\quad a_4=\frac{12+1}{5}=\frac{13}{5}`
            ),
            step(
              'Her n ≥ 1 için −1 ≤ (−1)ⁿ ≤ 1 ve n + 1 > 0 olduğundan aₙ terimini iki rasyonel ifade arasına sıkıştır.',
              R`\frac{3n-1}{n+1}\le a_n\le \frac{3n+1}{n+1}\qquad (\forall n\ge 1)`
            ),
            step(
              'Alt ve üst kesirleri polinom bölmesiyle sabitten sapan biçime getirip n ≥ 1 için sabit sınırlar çıkar.',
              R`\frac{3n-1}{n+1}=3-\frac{4}{n+1}\ge 3-\frac{4}{2}=1,\qquad \frac{3n+1}{n+1}=3-\frac{2}{n+1}<3`
            ),
            step(
              'Tüm n ≥ 1 için 1 ≤ aₙ < 3 elde edildiğinden M = 3 > 0 seçimiyle |aₙ| ≤ 3 kanıtlanır; dizi sınırlıdır.',
              R`1\le a_n<3\ (\forall n\ge 1)\ \Longrightarrow\ |a_n|\le 3`
            )
          ],
          'Sınırlılık kanıtında |aₙ| ≤ n + 1 gibi n’ye bağlı bir üst sınır yazıp diziyi sınırlı ilan etmek veya (−1)ⁿ çarpanını görmezden gelip aₙ’yi monoton sanmak.'
        )
      },

      'Monotonluk: ardışık fark veya oran': {
        body: 'Bir (aₙ) dizisinde her n ≥ N₀ için aₙ₊₁ ≥ aₙ sağlanıyorsa dizi azalmayan (artandır), aₙ₊₁ > aₙ sağlanıyorsa kesin artandır; benzer biçimde aₙ₊₁ ≤ aₙ artmayan (azalan), aₙ₊₁ < aₙ ise kesin azalan diziyi tanımlar. İlk birkaç terimdeki davranış monotonluğu kanıtlamaz; tüm n ≥ N₀ için geçerli üç sistematik test vardır: (1) işaret kısıtı olmaksızın her zaman güvenilir olan ardışık fark testi aₙ₊₁ − aₙ, (2) yalnızca tüm terimler kesin pozitifken (aₙ > 0) geçerli olan ardışık oran testi aₙ₊₁/aₙ ile 1 karşılaştırması ve (3) f(n) = aₙ sağlayan türevlenebilir bir reel f fonksiyonu için x ≥ N₀ aralığında f′(x) ≥ 0 veya f′(x) ≤ 0 türev testi. Baştaki sonlu sayıda terim kuralı bozsa bile n ≥ N₀ sonrasında monotonluk (nihai monotonluk) yakınsaklık teorisi için tamamen yeterlidir.',
        formulaLatex: [
          R`a_{n+1}-a_n\ge 0\ (\forall n\ge N_0)\iff (a_n)\text{ azalmayan}\qquad (\text{işaret kısıtı yok})`,
          R`a_n>0\ (\forall n\ge N_0):\quad \frac{a_{n+1}}{a_n}\ge 1\iff a_{n+1}\ge a_n,\qquad \frac{a_{n+1}}{a_n}\le 1\iff a_{n+1}\le a_n`,
          R`f(n)=a_n\ \text{ve}\ f'(x)\le 0\ (\forall x\ge N_0)\ \Longrightarrow\ (a_n)_{n\ge N_0}\text{ artmayan}`
        ],
        tip: 'Oran testini (aₙ₊₁/aₙ ≥ 1 ⇒ artan) uygulamadan önce mutlaka aₙ > 0 olduğunu kanıtla; örneğin aₙ = −n dizisinde oran (n+1)/n > 1 olduğu hâlde dizi kesin azalandır!',
        guide: guide(
          'Dizinin yapısına göre fark, oran veya türev testini seçerek tüm n ≥ N₀ için kesin monotonluk kanıtlamak.',
          [
            gs(
              'Dizi biçimine göre en temiz monotonluk testini seç',
              'Rasyonel/köklü farklarda fark testi, faktöriyel ve üstel çarpımlarda oran testi (önce aₙ > 0 yazarak!), logaritmalı veya karmaşık kesirlerde türev testi en hızlı sonucu verir.',
              R`\text{kesir}\to a_{n+1}-a_n,\qquad \text{faktöriyel/üstel}\to \frac{a_{n+1}}{a_n}\ (a_n>0),\qquad \text{karmaşık }f(n)\to f'(x)`
            ),
            gs(
              'Oran testinde pozitiflik ön koşulunu açıkça yaz',
              'aₙ < 0 iken aₙ₊₁/aₙ > 1 eşitsizliğini aₙ ile çarptığında yön ters döner ve aₙ₊₁ < aₙ (azalan!) çıkar. Bu yüzden aₙ > 0 satırını asla atlama.',
              R`a_n=-n<0:\quad \frac{a_{n+1}}{a_n}=\frac{n+1}{n}>1\ \text{ama}\ a_{n+1}-a_n=-1<0`
            ),
            gs(
              'Türev testinde f′(x) işaretinin değiştiği kritik noktayı bul',
              'f(n) = aₙ olacak sürekli türevlenebilir f(x) kur; f′(x) = 0 kökü x₀’dan büyük ilk tam sayı N₀ = ⌈x₀⌉ nihai monotonluğun başlangıç indisini verir.',
              R`f'(x)<0\ (\forall x>x_0)\ \Longrightarrow\ a_{n+1}<a_n\ (\forall n\ge \lceil x_0\rceil)`
            ),
            gs(
              'Baştaki sonlu sayıda terimi kontrol edip nihai monotonluğu netleştir',
              'Dizi ilk birkaç adımda artıp sonra sürekli azalabilir (ör. n²/2ⁿ veya n/(n²+4)); tam hangi n ≥ N₀ değerinden itibaren tek yönlü kaldığını açıkça ifade et.',
              R`a_1<a_2,\ \text{fakat}\ a_2>a_3>a_4>\cdots\ \Longrightarrow\ n\ge 2\text{ için kesin azalan}`
            )
          ],
          {
            question: 'aₙ = 3ⁿ / n! (n ≥ 1) dizisi hangi indisten itibaren kesin azalandır?',
            answer: 'Tüm n ≥ 1 için aₙ > 0 olduğundan oran testi geçerlidir: aₙ₊₁/aₙ = 3/(n + 1). 3/(n + 1) < 1 ⇔ n > 2 olduğundan dizi n ≥ 2 için artmayan (a₂ = a₃ = 9/2), n ≥ 3 için kesin azalandır.',
            latex: R`a_n>0,\qquad \frac{a_{n+1}}{a_n}=\frac{3^{n+1}/(n+1)!}{3^n/n!}=\frac{3}{n+1}<1\iff n\ge 3`
          }
        ),
        deepDive: deep(
          [
            'Monotonluk, bir dizinin yön değiştirip salınmadığını, tek bir doğrultuda ilerlediğini söyler. Limit açısından bu olağanüstü güçlü bir bilgidir; çünkü baştaki 5 ya da 500 terimin ne yaptığı limiti etkilemez. Önemli olan bir N₀ eşiğinden sonra dizinin sürekli aynı yönde kalmasıdır (nihai monotonluk).',
            'Türev testinin arkasında Ortalama Değer Teoremi yatar: f fonksiyonu [n, n + 1] kapalı aralığında sürekli ve (n, n + 1) aralığında türevlenebilirse, aradaki bir c ∈ (n, n + 1) için aₙ₊₁ − aₙ = f(n + 1) − f(n) = f′(c)·(1) = f′(c) olur. Dolayısıyla x ≥ N₀ için f′(x) < 0 olması her n ≥ N₀ için f′(c) < 0, yani aₙ₊₁ < aₙ sonucunu kesin olarak garanti eder.',
            'Üç testin her birinin kendine özgü tuzağı vardır: (1) fark testinde ortak paydanın pozitifliğini kontrol etmemek, (2) oran testinde terimlerin işaretini incelemeden aₙ₊₁/aₙ ≥ 1’den artış çıkarmak (aₙ = −1/n veya aₙ = (−2)ⁿ için çöker), (3) türev testinde f(x) = sin(πx) gibi tam sayılarda sıfır olup arada dalgalanan fonksiyonlarla ters yönde yanlış akıl yürütmektir (f′ işaret değiştirse bile dizi sabit olabilir; türev testi yeterlidir ama zorunlu değildir).'
          ],
          '“Dizi monoton mu / hangi indisten itibaren azalan?” sorularında ve Monoton Yakınsaklık Teoreminin birinci basamağını kanıtlarken.',
          [
            'Fark testi: aₙ₊₁ − aₙ ≥ 0 (azalmayan) / ≤ 0 (artmayan); her işaret için daima geçerli.',
            'Oran testi: YALNIZ aₙ > 0 ise aₙ₊₁/aₙ ≥ 1 (azalmayan) / ≤ 1 (artmayan).',
            'Türev testi: f(n) = aₙ iken x ≥ N₀ için f′(x) ≥ 0 (≤ 0) ⇒ n ≥ N₀ için azalmayan (artmayan).',
            'Nihai monotonluk: n ≥ N₀ sonrasında tek yönlü olmak yakınsaklık kararında tam geçerlidir.'
          ],
          'aₙ = n / (n² + 4) (n ≥ 1) dizisinin hangi indisten itibaren kesin azalan olduğunu hem türev testiyle hem fark testiyle doğrula.',
          [
            step(
              'f(x) = x / (x² + 4) (x ≥ 1) ilişkili reel fonksiyonunu tanımla ve bölüm kuralıyla f′(x) türevini hesapla.',
              R`f(x)=\frac{x}{x^2+4}\ \Longrightarrow\ f'(x)=\frac{1\cdot(x^2+4)-x(2x)}{(x^2+4)^2}=\frac{4-x^2}{(x^2+4)^2}`
            ),
            step(
              'Payda (x² + 4)² > 0 olduğundan f′(x) işareti 4 − x²’ye bağlıdır: x > 2 için f′(x) < 0 çıkar, dolayısıyla f [2, ∞) üzerinde kesin azalandır.',
              R`x>2\ \Longrightarrow\ f'(x)<0\ \Longrightarrow\ a_{n+1}<a_n\quad (\forall n\ge 2)`
            ),
            step(
              'İlk birkaç terimi hesaplayarak n = 1’den n = 2’ye geçişte dizinin önce arttığını, ardından kesin azaldığını gözle.',
              R`a_1=\frac{1}{5}=0{,}20<a_2=\frac{1}{4}=0{,}25>a_3=\frac{3}{13}\approx 0{,}231>a_4=\frac{1}{5}`
            ),
            step(
              'Fark testiyle bağımsız doğrulama yap: pay 4 − n − n² ifadesi n = 1’de +2 > 0, tüm n ≥ 2 için ise ≤ −2 < 0 değerini alır.',
              R`a_{n+1}-a_n=\frac{n+1}{(n+1)^2+4}-\frac{n}{n^2+4}=\frac{4-n-n^2}{\bigl((n+1)^2+4\bigr)(n^2+4)}<0\quad (\forall n\ge 2)`
            )
          ],
          'a₁ = 1/5 < a₂ = 1/4 eşitsizliğine bakıp “dizi monoton değildir, öyleyse yakınsaklık testi uygulanamaz” demek; oysa n ≥ 2 için kesin azalandır.'
        )
      },

      'Limit ve yakınsaklığın anlamı': {
        body: 'Bir (aₙ) dizisinin L ∈ ℝ sayısına yakınsaması (lim aₙ = L), seçilen her ε > 0 hata payı için n ≥ N olan bütün indislerde |aₙ − L| < ε eşitsizliğini sağlayan bir N ∈ ℕ eşiğinin var olması demektir. Bu kesin tanım iki temel teoremi hemen doğurur: birincisi limitin tekliğidir (bir dizi iki farklı L₁ ≠ L₂ sayısına aynı anda yakınsayamaz); ikincisi ise “Yakınsak ⇒ Sınırlı” teoremidir. Bunun karşıt tersi olan “Sınırsız ⇒ Iraksak” çok kullanışlıdır, fakat tersi doğru değildir: (−1)ⁿ dizisi sınırlı olduğu hâlde ıraksaktır. İki yakınsak dizi aₙ → L ve bₙ → M için toplam, fark, sabit kat, çarpım, bölüm (M ≠ 0 ve bₙ ≠ 0) ve kuvvet limit kuralları geçerlidir; ancak bu cebirsel kurallar ancak iki limitin de sonlu olarak var olduğu durumlarda uygulanabilir.',
        formulaLatex: [
          R`\lim_{n\to\infty}a_n=L\ \Longleftrightarrow\ \forall\varepsilon>0\ \exists N\in\mathbb{N}:\ \bigl(n\ge N\Rightarrow |a_n-L|<\varepsilon\bigr)`,
          R`(a_n)\text{ yakınsak}\ \Longrightarrow\ (a_n)\text{ sınırlı}\qquad (\text{tersi yanlış: }(-1)^n\text{ sınırlı ama ıraksak})`,
          R`a_n\to L,\ b_n\to M\ \Longrightarrow\ a_n\pm b_n\to L\pm M,\quad a_nb_n\to LM,\quad \frac{a_n}{b_n}\to\frac{L}{M}\ (M\ne 0)`
        ],
        tip: 'ε–N kanıtında N eşiği ε’ya bağlı olabilir ama asla n’ye bağlı olamaz; “sınırlı” olmak ise tek başına yakınsaklığı asla garantilemez!',
        guide: guide(
          'ε–N kesin tanımıyla dizi limiti kanıtlamak, limitin tekliği ile sınırlılık bağını ve cebirsel limit kurallarını doğru kullanmak.',
          [
            gs(
              'Hata uzaklığını |aₙ − L| biçiminde sadeleştir',
              'Önce verilen keyfi ε > 0 için |aₙ − L| ifadesini ortak paydaya al veya köklü eşlenikle düzenleyip üstten basit bir n fonksiyonuyla sınırla.',
              R`|a_n-L|\le g(n)\quad (\text{ör. }g(n)=\frac{C}{n}\text{ veya }\frac{C}{\sqrt{n}})`
            ),
            gs(
              'g(n) < ε eşitsizliğini n için çözerek N eşiğini belirle',
              'Arşimet özelliği sayesinde g(n) < ε sağlayan bir N ∈ ℕ daima vardır; örneğin N = ⌊h(ε)⌋ + 1 seçimi tüm n ≥ N için |aₙ − L| < ε eşitsizliğini kilitler.',
              R`g(n)<\varepsilon\iff n>h(\varepsilon)\ \Longrightarrow\ N=\lfloor h(\varepsilon)\rfloor+1`
            ),
            gs(
              'Limit tekliği ve “Yakınsak ⇒ Sınırlı” mantığını ayır',
              'Yakınsak dizide ε = 1 alındığında n ≥ N terimleri |L| + 1 ile, ilk N − 1 terim ise sonlu bir maksimumla sınırlanır. Sınırsız dizi kesinlikle ıraksaktır.',
              R`M=\max\bigl\{|a_1|,\dots,|a_{N-1}|,|L|+1\bigr\}\ \Longrightarrow\ \forall n\ge 1,\ |a_n|\le M`
            ),
            gs(
              'Cebirsel limit kurallarını yalnızca sonlu limitlere uygula',
              '∞/∞ veya ∞ − ∞ biçimlerinde doğrudan limit dağıtılmaz; önce en yüksek n kuvvetine bölme ya da eşlenik çarpımıyla her parça sonlu limite indirilir.',
              R`\lim_{n\to\infty}\frac{3n^2+1}{2n^2-n}=\lim_{n\to\infty}\frac{3+1/n^2}{2-1/n}=\frac{3+0}{2-0}=\frac{3}{2}`
            )
          ],
          {
            question: 'aₙ = √(n + 1) − √n dizisinin limitinin 0 olduğunu ε–N tanımıyla göstermek için verilen ε > 0 değerine karşılık hangi N eşiği yeterlidir?',
            answer: 'Eşlenikle |aₙ − 0| = 1/(√(n + 1) + √n) < 1/(2√n) elde edilir. 1/(2√n) < ε için n > 1/(4ε²) gerekir; dolayısıyla N = ⌊1/(4ε²)⌋ + 1 seçimi tüm n ≥ N için |aₙ − 0| < ε sağlar.',
            latex: R`|\sqrt{n+1}-\sqrt{n}-0|=\frac{1}{\sqrt{n+1}+\sqrt{n}}<\frac{1}{2\sqrt{n}}<\varepsilon\iff n>\frac{1}{4\varepsilon^2}\ \Longrightarrow\ N=\left\lfloor\frac{1}{4\varepsilon^2}\right\rfloor+1`
          }
        ),
        deepDive: deep(
          [
            'ε–N tanımı bir “oyun” gibi okunur: karşındaki kişi ne kadar küçük bir ε > 0 hata payı önerirse önersin, sen yalnızca o ε’ya bağlı tek bir N eşik indisi göstererek N’den sonraki bütün terimleri (L − ε, L + ε) bandına hapsedebilmelisin. Baştaki sonlu sayıda terimin (ilk 100 veya ilk 10⁶ terimin) bu bandın dışında kalması sonucu hiç değiştirmez; limit yalnızca kuyruk davranışıdır.',
            'Limitin tekliği üçgen eşitsizliğinin en zarif uygulamasıdır: aₙ hem L₁ hem L₂ ≠ L₁ değerine yakınsasaydı ε = |L₁ − L₂|/2 > 0 seçilirdi. Her iki tanım için bulunan N₁, N₂ eşiklerinden büyüğü N = max{N₁, N₂} alındığında n ≥ N için |L₁ − L₂| ≤ |L₁ − aₙ| + |aₙ − L₂| < ε + ε = |L₁ − L₂| çelişkisi çıkardı. Aynı mantıkla “Yakınsak ⇒ Sınırlı” teoremi de ε = 1 seçimiyle üç satırda kanıtlanır.',
            'Cebirsel limit kurallarında en sık yapılan iki hata vardır: biri payda limiti M = 0 iken bölüm kuralını uygulamaya kalkmak, diğeri ise ıraksak iki dizide lim(aₙ + bₙ) = lim aₙ + lim bₙ yazmaktır. Örneğin aₙ = (−1)ⁿ ve bₙ = −(−1)ⁿ dizilerinin ikisi de ıraksaktır ama toplamları aₙ + bₙ = 0 yakınsaktır; yani cebirsel kurallar ancak iki bileşen de ayrı ayrı yakınsakken sağdan sola değil soldan sağa güvenle çalışır.'
          ],
          'ε–N tanımıyla limit kanıtlarken, limitin tekliğini veya sınırsızlıktan ıraksaklığı gösterirken ve rasyonel/köklü dizi limitlerini parçalarken.',
          [
            '∀ε > 0 ∃N ∈ ℕ (n ≥ N ⇒ |aₙ − L| < ε): kuyruktaki tüm terimlerin L’ye ε-yakınlığı.',
            'Limit tekliği: farklı iki L₁, L₂ adayı ε = |L₁ − L₂|/2 ile çelişki üretir.',
            'Yakınsak ⇒ Sınırlı (karşıt tersi: Sınırsız ⇒ Iraksak); ama Sınırlı ⇏ Yakınsak.',
            'Bölüm kuralı: lim(aₙ/bₙ) = (lim aₙ)/(lim bₙ) için hem limitlerin varlığı hem M ≠ 0 şarttır.',
            'Kuyruk değişmezliği: sonlu sayıda terimi değiştirmek yakınsaklığı ve limiti değiştirmez.'
          ],
          'aₙ = (3n + 1)/(2n − 1) (n ≥ 1) dizisinin limitinin 3/2 olduğunu ε–N kesin tanımıyla kanıtla.',
          [
            step(
              'Keyfi bir ε > 0 al ve |aₙ − 3/2| farkını ortak paydada tek kesir hâline getir (n ≥ 1 için 2n − 1 ≥ 1 > 0).',
              R`\left|a_n-\frac{3}{2}\right|=\left|\frac{3n+1}{2n-1}-\frac{3}{2}\right|=\left|\frac{6n+2-(6n-3)}{2(2n-1)}\right|=\frac{5}{2(2n-1)}`
            ),
            step(
              'Hata ifadesinin ε’dan kesin küçük olması için gereken n alt sınırını cebirsel olarak çöz.',
              R`\frac{5}{2(2n-1)}<\varepsilon\ \Longleftrightarrow\ 2n-1>\frac{5}{2\varepsilon}\ \Longleftrightarrow\ n>\frac{5}{4\varepsilon}+\frac{1}{2}`
            ),
            step(
              'Arşimet özelliğiyle bu sağ taraftan büyük bir N ∈ ℕ doğal sayısı seç (örneğin tam değerle açık formül ver).',
              R`N=\left\lfloor\frac{5}{4\varepsilon}+\frac{1}{2}\right\rfloor+1\in\mathbb{N}`
            ),
            step(
              'Kanıtı tersinden kapat: her n ≥ N için n > 5/(4ε) + 1/2 sağlandığından |aₙ − 3/2| = 5/[2(2n − 1)] < ε olur; dolayısıyla lim aₙ = 3/2’dir.',
              R`\forall n\ge N:\quad \left|\frac{3n+1}{2n-1}-\frac{3}{2}\right|=\frac{5}{2(2n-1)}<\frac{5}{2\cdot\frac{5}{2\varepsilon}}=\varepsilon`
            )
          ],
          'ε yerine 0,01 gibi tek bir sayı deneyip kanıtı bitirmek veya N = 5/(4ε) + 1/2 yazıp N’nin doğal sayı olması gerektiğini atlamak.'
        )
      },

      'Sınırlı monoton diziler ve limit hesabı': {
        body: 'Monoton Yakınsaklık Teoremi (MYT), reel sayıların Tamlık Aksiyomunun dizilerdeki doğrudan yansımasıdır: üstten sınırlı her azalmayan reel dizi sonlu bir limite yakınsar ve bu limit tam olarak L = sup{aₙ : n ≥ 1} değeridir; benzer biçimde alttan sınırlı her artmayan reel dizi L = inf{aₙ : n ≥ 1} değerine yakınsar. Özellikle aₙ₊₁ = F(aₙ) biçimindeki özyinelemeli dizilerde kanıt kesinlikle 3 aşamada kurulur: (1) tümevarımla değişmez sınır (m ≤ aₙ ≤ M) gösterilir, (2) monotonluk kanıtlanır, (3) MYT ile sonlu L limitinin varlığı kesinleştirildikten sonra sürekli F içinde L = F(L) denklemine geçilip sınıra uyan kök seçilir. Yakınsaklığı kanıtlamadan L = F(L) çözmek ağır bir mantık hatasıdır: örneğin a₁ = 2, aₙ₊₁ = 2aₙ − 1 dizisi için L = 2L − 1 denklemi L = 1 üretir, oysa aₙ = 1 + 2ⁿ⁻¹ → +∞ ıraksar!',
        formulaLatex: [
          R`(a_n)\text{ azalmayan ve }\forall n,\ a_n\le M\ \Longrightarrow\ \lim_{n\to\infty}a_n=\sup\{a_n:n\ge 1\}\le M`,
          R`(a_n)\text{ artmayan ve }\forall n,\ a_n\ge m\ \Longrightarrow\ \lim_{n\to\infty}a_n=\inf\{a_n:n\ge 1\}\ge m`,
          R`a_{n+1}=F(a_n)\ \text{ve}\ a_n\to L\ \text{ve}\ F\text{ sürekli}\ \Longrightarrow\ L=F(L)\quad (\text{önce MYT şart!})`
        ],
        tip: 'Özyinelemeli dizide L = F(L) çözmeden önce mutlaka (1) sınır + (2) monotonluk ile limitin varlığını kanıtla; yoksa a₁ = 2, aₙ₊₁ = 2aₙ − 1 örneğindeki gibi var olmayan bir hayalet limit bulursun!',
        guide: guide(
          'Monoton Yakınsaklık Teoremini Tamlık Aksiyomuna bağlayıp özyinelemeli dizilerde 3 aşamalı tümevarım kanıtını eksiksiz kurmak.',
          [
            gs(
              'Aşama 1: İlk terimlere bakarak sınırı tahmin et ve tümevarımla kanıtla',
              'Genellikle limit adayı L = F(L) kâğıt kenarında ön tahmin için kullanılır; sonra a₁ ∈ [m, M] taban adımı ve aₖ ∈ [m, M] ⇒ aₖ₊₁ = F(aₖ) ∈ [m, M] tümevarım adımıyla sınır kesinleştirilir.',
              R`m\le a_1\le M\quad \text{ve}\quad \bigl(m\le a_k\le M\Rightarrow m\le F(a_k)\le M\bigr)\ \Longrightarrow\ \forall n,\ m\le a_n\le M`
            ),
            gs(
              'Aşama 2: Monotonluğu doğrudan sınırla veya tümevarımla göster',
              'aₙ₊₁ − aₙ = F(aₙ) − aₙ ifadesini çarpanlarına ayırıp Aşama 1’deki sınır sayesinde işaretini belirle; alternatif olarak F artansa a₂ ≥ a₁’den başlayıp tümevarımla aₙ₊₁ ≥ aₙ göster.',
              R`a_{n+1}-a_n=F(a_n)-a_n\ge 0\ (\forall n)\quad \text{veya}\quad F\text{ artan ve }a_2\ge a_1\Rightarrow a_{n+1}\ge a_n`
            ),
            gs(
              'Aşama 3: MYT ile L’nin varlığını ilan edip L = F(L) çöz',
              'Artık aₙ → L ∈ [m, M] ve aₙ₊₁ → L garanti altındadır. F fonksiyonu L’de sürekliyse L = F(L) denkleminin kökleri arasından m ≤ L ≤ M aralığına düşen tek değeri seç.',
              R`\lim_{n\to\infty}a_{n+1}=\lim_{n\to\infty}F(a_n)\ \Longrightarrow\ L=F(L),\qquad m\le L\le M`
            ),
            gs(
              'Yakınsaklık kanıtlanmadan yapılan L = F(L) tuzağını tanı',
              'a₁ = 2 ve aₙ₊₁ = 2aₙ − 1 dizisinde terimler 2, 3, 5, 9, … şeklinde +∞’a gider; L = 2L − 1 ⇒ L = 1 yalnızca bir sabit noktadır, bu dizinin limiti değildir.',
              R`a_1=2,\ a_{n+1}=2a_n-1\ \Longrightarrow\ a_n=1+2^{n-1}\to+\infty\quad (\text{ancak }L=2L-1\Rightarrow L=1\text{ geçersiz!})`
            )
          ],
          {
            question: 'a₁ = 2 ve aₙ₊₁ = 2aₙ − 1 dizisi için L = 2L − 1 yazıp L = 1 demek neden yanlıştır; dizinin gerçek davranışı nedir?',
            answer: 'İlk terimler 2, 3, 5, 9 olup aₙ = 1 + 2ⁿ⁻¹ kesin artan ve üstten sınırsızdır; dizi +∞’a ıraksar. Sonlu bir L limiti var olmadan lim aₙ₊₁ = lim aₙ = L yazmak mantıksal olarak geçersizdir.',
            latex: R`a_n-1=2(a_{n-1}-1)\ \Longrightarrow\ a_n=1+2^{n-1}\xrightarrow[n\to\infty]{}+\infty\quad\text{(üstten sınırsız, ıraksak)}`
          }
        ),
        deepDive: deep(
          [
            'Monoton Yakınsaklık Teoreminin kanıtı doğrudan Tamlık Aksiyomundan akar: (aₙ) azalmayan ve üstten sınırlı ise S = {aₙ : n ≥ 1} kümesi boş olmayan ve üstten sınırlı bir ℝ alt kümesidir; dolayısıyla Tamlık Aksiyomu gereği L = sup(S) ∈ ℝ vardır. Keyfi ε > 0 için supremumun ε-karakterizasyonu L − ε < a_N ≤ L sağlayan bir N verir; dizi azalmayan olduğundan her n ≥ N için L − ε < a_N ≤ aₙ ≤ L < L + ε sağlanır ve aₙ → L kanıtlanmış olur.',
            'Bu teoremin ℚ rasyonel sayılarında çalışmaması, Tamlık Aksiyomunun ne kadar vazgeçilmez olduğunu gösterir: a₁ = 1, aₙ₊₁ = (aₙ + 2/aₙ)/2 (Babil karekök dizisi) tüm terimleri rasyonel, n ≥ 2 için azalan ve alttan √2 ile sınırlı bir dizidir; ancak limiti √2 ∉ ℚ olduğu için ℚ içinde yakınsamaz, yalnızca ℝ içinde yakınsar.',
            'Sınavlarda en çok puan kaybettiren iki adım vardır: ilki “L = F(L) çözdüm, L = 2 çıktı, demek ki yakınsak” diyerek Aşama 1 ve 2’yi tamamen atlamak; ikincisi ise L = F(L) denklemi birden fazla kök (ör. L = 2 ve L = −1) verdiğinde başlangıç terimi ve sınırlarla tutarsız kökü neden elediğini gerekçelendirmemektir. Ayrıca rasyonel genel terimli dizilerde (2n² + 1)/(n² + 3) gibi durumlarda MYT gerekmez; doğrudan en büyük n kuvvetine bölme yeterlidir.'
          ],
          'aₙ₊₁ = F(aₙ) biçimindeki özyinelemeli dizilerin yakınsaklığını ve limitini kanıtlarken veya kapalı formülü olmayan monoton dizilerde limitin varlığını gösterirken.',
          [
            'MYT (artan): aₙ₊₁ ≥ aₙ ve aₙ ≤ M ⇒ aₙ → L = sup{aₙ} ≤ M.',
            'MYT (azalan): aₙ₊₁ ≤ aₙ ve aₙ ≥ m ⇒ aₙ → L = inf{aₙ} ≥ m.',
            '3 aşamalı özyineleme kanıtı: (1) tümevarımla sınır → (2) monotonluk → (3) MYT + L = F(L).',
            'Kök eleme kuralı: tüm n için m ≤ aₙ ≤ M ise limit de zorunlu olarak m ≤ L ≤ M sağlar.',
            'Karşı örnek: a₁ = 2, aₙ₊₁ = 2aₙ − 1 üstten sınırsız olduğundan L = 1 sabit noktasına gitmez.'
          ],
          'a₁ = 1 ve aₙ₊₁ = √(2 + aₙ) (n ≥ 1) özyinelemeli dizisinin yakınsaklığını 3 aşamalı yöntemle kanıtla ve limitini bul.',
          [
            step(
              'Aşama 1 (Tümevarımla sınır 0 < aₙ < 2): a₁ = 1 ∈ (0, 2) tabanı doğrudur; 0 < aₖ < 2 varsayımıyla aₖ₊₁ için aynı aralığı göster.',
              R`0<a_k<2\ \Longrightarrow\ 2<2+a_k<4\ \Longrightarrow\ \sqrt{2}<\sqrt{2+a_k}<2\ \Longrightarrow\ 0<a_{k+1}<2`
            ),
            step(
              'Aşama 2 (Monotonluk): aₙ > 0 ve aₙ₊₁ > 0 olduğundan aₙ₊₁² − aₙ² farkının işaretini 0 < aₙ < 2 sınırı üzerinden incele.',
              R`a_{n+1}^2-a_n^2=(2+a_n)-a_n^2=(2-a_n)(1+a_n)>0\ \Longrightarrow\ a_{n+1}>a_n\quad (\forall n\ge 1)`
            ),
            step(
              'Aşama 3 (MYT ile limitin varlığı): dizi kesin artan ve üstten 2 ile sınırlı olduğundan sonlu L = lim aₙ vardır ve 1 = a₁ ≤ L ≤ 2 sağlar.',
              R`\exists L=\lim_{n\to\infty}a_n\in[1,2],\qquad \lim_{n\to\infty}a_{n+1}=L`
            ),
            step(
              '√(2 + x) fonksiyonu x = L ≥ 1’de sürekli olduğundan özyinelemede limite geç ve [1, 2] aralığına uyan kökü seç.',
              R`L=\sqrt{2+L}\ \Longrightarrow\ L^2-L-2=(L-2)(L+1)=0\ \Longrightarrow\ L=2\quad (L\ge 1\text{ olduğundan }L=-1\text{ elenir})`
            )
          ],
          'Yakınsaklık kanıtı yapmadan doğrudan L = √(2 + L) yazmak ya da L = −1 kökünü “karekök negatif olamaz” gerekçesini ve L ≥ 1 sınırını belirtmeden atlamak.'
        )
      }
    },

    functions: {
      'Tanım kümesi ve görüntü kümesi': {
        body: 'Bir f : D_f → B fonksiyonu, tanım kümesi D_f içindeki her girdiyi değer kümesi B’deki tek bir çıktıya eşler; bu girdilerle gerçekten üretilen tüm çıktılar kümesine görüntü kümesi R_f = f(D_f) ⊆ B denir. Doğal tanım kümesi bulunurken çift dereceli köklerin içi ≥ 0, paydalar ≠ 0, logaritma içleri > 0, trigonometrik paydalar (tan/sec için cos u ≠ 0, cot/csc için sin u ≠ 0) ve ters trigonometrik girdiler (−1 ≤ u ≤ 1) ayrı ayrı yazılıp tüm kısıtların kesişimi alınır. Bir fonksiyonun D üzerinde sınırlı olması, tüm x ∈ D için |f(x)| ≤ M sağlayan bir M > 0 sabitinin varlığıdır. Görüntü kümesi ise ikinci derecelerde kare tamamlama, rasyonel/monoton fonksiyonlarda x = g(y) çözümü ve kapalı aralıklarda uç–tepe noktası analiziyle sistematik olarak belirlenir.',
        formulaLatex: [
          R`D_f=\bigcap_k D_k:\quad \sqrt[2m]{u}\Rightarrow u\ge 0,\quad \frac{1}{v}\Rightarrow v\ne 0,\quad \ln w\Rightarrow w>0`,
          R`R_f=f(D_f)=\{y\in\mathbb{R}:\exists x\in D_f,\ f(x)=y\},\qquad f,\ D\text{ üzerinde sınırlı}\iff \exists M>0\ \forall x\in D,\ |f(x)|\le M`,
          R`ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2+\left(c-\frac{b^2}{4a}\right)`
        ],
        tip: 'Tek dereceli kök ∛(u(x)) için işaret kısıtı yoktur; ayrıca ln(u(x)) paydada yer aldığında hem u(x) > 0 hem de ln(u(x)) ≠ 0 yani u(x) ≠ 1 şartını birlikte yaz!',
        guide: guide(
          'Çoklu kısıt altında doğal tanım kümesini, fonksiyon sınırlılığını ve sistematik görüntü kümesi yöntemlerini hatasız uygulamak.',
          [
            gs(
              'Tüm doğal tanım kümesi kısıtlarını listele ve kesiştir',
              'Kök (yalnız çift derece!), payda, logaritma ve trigonometrik payda kısıtlarının her birini ayrı eşitsizlik olarak çöz; nihai D_f tüm çözümlerin kesişimidir.',
              R`f(x)=\frac{\sqrt{u(x)}}{\ln(w(x))}\ \Longrightarrow\ u(x)\ge 0\ \wedge\ w(x)>0\ \wedge\ w(x)\ne 1`
            ),
            gs(
              'İkinci derece fonksiyonlarda kare tamamlama ve aralık kontrolü yap',
              'a(x − h)² + k biçiminde tepe noktası h’nin verilen [p, q] aralığının içinde olup olmadığına bak; içindeyse tepe + iki uç değer, dışındaysa yalnızca iki uç değer aralığı belirler.',
              R`x\in[p,q],\ h\in[p,q]\ \Longrightarrow\ R_f=\bigl[\min\{f(p),f(q),f(h)\},\ \max\{f(p),f(q),f(h)\}\bigr]`
            ),
            gs(
              'Rasyonel ve bire bir fonksiyonlarda x’i y cinsinden çöz',
              'y = f(x) denkleminden x = g(y) çek; bu ifadenin tanımlı olduğu ve üretilen x değerinin D_f içinde kaldığı tüm y değerleri görüntü kümesi R_f’yi oluşturur.',
              R`y=\frac{ax+b}{cx+d}\ (c\ne 0,\ ad-bc\ne 0)\ \Longrightarrow\ x=\frac{b-dy}{cy-a}\ \Longrightarrow\ R_f=\mathbb{R}\setminus\left\{\frac{a}{c}\right\}`
            ),
            gs(
              'Sınırlılığı alt ve üst sabitlerle (|f(x)| ≤ M) test et',
              'Örneğin sin x ve 1/(x² + 1) tüm ℝ üzerinde sınırlıdır (|f(x)| ≤ 1); buna karşılık 1/x fonksiyonu (0, 1] üzerinde sınırsız, [1, ∞) üzerinde ise sınırlıdır (0 < 1/x ≤ 1).',
              R`\forall x\in\mathbb{R},\ 0<\frac{1}{x^2+1}\le 1\ \Longrightarrow\ \text{sınırlı};\qquad \lim_{x\to 0^+}\frac{1}{x}=+\infty\ \Longrightarrow\ (0,1]\text{ üzerinde sınırsız}`
            )
          ],
          {
            question: 'f(x) = −x² + 4x + 1 fonksiyonunun [0, 5] aralığındaki görüntü kümesini bul ve f bu aralıkta sınırlı mıdır belirle.',
            answer: 'Kare tamamlama ile f(x) = −(x − 2)² + 5 olur. Tepe x = 2 ∈ [0, 5] olduğundan maksimum f(2) = 5’tir; uçlarda f(0) = 1 ve f(5) = −4 olduğundan R_f = [−4, 5] bulunur. Tüm x ∈ [0, 5] için |f(x)| ≤ 5 olduğundan f bu aralıkta sınırlıdır.',
            latex: R`f(x)=-(x-2)^2+5,\quad f(2)=5,\ f(0)=1,\ f(5)=-4\ \Longrightarrow\ R_f=[-4,5],\quad |f(x)|\le 5`
          }
        ),
        deepDive: deep(
          [
            'Tanım kümesi (D_f), değer kümesi (B) ve görüntü kümesi (R_f) arasındaki ayrım fonksiyon teorisinin temelidir: D_f izinli x girdilerinin kümesi, B çıktıların düştüğü hedef küme, R_f ise gerçekten ulaşılan y değerlerinin oluşturduğu alt kümedir. Bir fonksiyonun kuralı aynı kalsa bile D_f değiştirildiğinde hem R_f hem de sınırlılık ve bire bir olma özellikleri tamamen değişebilir.',
            'Sınırlılık kavramı yalnızca dizilere özgü değildir (Salih Çelik §1.2): f fonksiyonu D üzerinde alttan ve üstten sınırlıysa — eşdeğer olarak ∃M > 0, ∀x ∈ D, |f(x)| ≤ M sağlanıyorsa — D’de sınırlıdır. Örneğin f(x) = x² fonksiyonu ℝ üzerinde alttan 0 ile sınırlıdır ama üstten sınırlı olmadığı için ℝ’de sınırsızdır; buna karşılık kapalı [−2, 3] aralığında 0 ≤ x² ≤ 9 olduğundan sınırlıdır. Bu ayrım ileride Süreklilik modülündeki Uç Değer Teoremine doğrudan köprü kurar.',
            'Tanım kümesi sorularında öğrencilerin en çok gözden kaçırdığı iki gizli kısıt vardır: (1) logaritma paydada ise ln(u) ≠ 0 ⇒ u ≠ 1 şartı eklenir; (2) kesir sadeleştirilse bile başlangıçtaki payda sıfırı tanım kümesine geri dönmez. Görüntü kümesinde ise [a, b] aralığında parabol sorulduğunda yalnızca f(a) ve f(b) uç değerlerine bakıp tepe noktası h ∈ (a, b)’yi unutmak en klasik sınav hatasıdır.'
          ],
          'Karmaşık ifadelerin en geniş reel tanım kümesini bulurken, kapalı aralıkta veya rasyonel kuralda görüntü kümesi çıkarırken ve sınırlılık incelerken.',
          [
            'Doğal tanım kümesi: çift kök (≥ 0), payda (≠ 0), logaritma (> 0), trig payda (≠ 0) kesişimi.',
            'Tek dereceli kök ³√u(x): negatif sayılarda da tanımlıdır, işaret kısıtı getirmez.',
            'Sınırlı fonksiyon: ∃M > 0, ∀x ∈ D, |f(x)| ≤ M (tanım kümesine bağlıdır!).',
            'Görüntü bulma 3 yolu: kare tamamlama, x = g(y) çözümü, uç + tepe/monotonluk analizi.',
            'Gizli tuzak: paydadaki ln(u(x)) ifadesi hem u(x) > 0 hem de u(x) ≠ 1 gerektirir.'
          ],
          'f(x) = √(9 − x²) / ln(x + 2) fonksiyonunun doğal tanım kümesini ve g(x) = (2x − 1)/(x + 3) fonksiyonunun görüntü kümesini bul.',
          [
            step(
              'f için üç kısıtı ayrı ayrı yaz: karekök içi 9 − x² ≥ 0, logaritma içi x + 2 > 0 ve payda ln(x + 2) ≠ 0.',
              R`9-x^2\ge 0\iff x\in[-3,3],\qquad x+2>0\iff x>-2,\qquad \ln(x+2)\ne 0\iff x+2\ne 1\iff x\ne -1`
            ),
            step(
              'Üç koşulun kesişimini alarak D_f tanım kümesini açık ve kapalı uçlara dikkat ederek yaz.',
              R`D_f=[-3,3]\cap(-2,\infty)\setminus\{-1\}=(-2,-1)\cup(-1,3]`
            ),
            step(
              'g(x) = (2x − 1)/(x + 3) (D_g = ℝ ∖ {−3}) için y = g(x) denkleminden x’i y cinsinden çek.',
              R`y(x+3)=2x-1\ \Longleftrightarrow\ x(y-2)=-3y-1\ \Longleftrightarrow\ x=\frac{-3y-1}{y-2}\quad (y\ne 2)`
            ),
            step(
              'Üretilen x değerinin D_g dışına (x = −3) düşüp düşmediğini denetle: (−3y − 1)/(y − 2) = −3 ⇒ −1 = 6 çelişki verir; dolayısıyla her y ≠ 2 ulaşılabilir.',
              R`R_g=\mathbb{R}\setminus\{2\}\qquad \Bigl(g(x)=2-\frac{7}{x+3}\text{ biçimi de bunu doğrular}\Bigr)`
            )
          ],
          'f(x) = √(9 − x²)/ln(x + 2) sorusunda yalnız x + 2 > 0 yazıp paydada ln(1) = 0 yapan x = −1 noktasını dışlamayı unutmak.'
        )
      },

      'İşlemler, bileşke ve ters fonksiyon': {
        body: 'İki fonksiyonun toplam, fark ve çarpımının tanım kümesi D_f ∩ D_g ortak tanım kümesidir; bölüm f/g için ayrıca g(x) ≠ 0 şartı eklenir. Bileşke fonksiyon (f ∘ g)(x) = f(g(x)) önce iç fonksiyonu uygular ve kesin tanım kümesi D_{f∘g} = {x ∈ D_g : g(x) ∈ D_f} biçimindedir; elde edilen bileşke formülünü cebirsel olarak sadeleştirmek, D_g tarafından baştan dışlanan x noktalarını asla geri getirmez! Bir f fonksiyonu tanım kümesi üzerinde bire bir ve görüntü kümesine örten ise ters fonksiyon f⁻¹ vardır; f(f⁻¹(y)) = y (∀y ∈ R_f) ile f⁻¹(f(x)) = x (∀x ∈ D_f) özdeşliklerini sağlar, tanım ve görüntü kümelerini yer değiştirir (D_{f⁻¹} = R_f, R_{f⁻¹} = D_f) ve grafiği y = x doğrusuna göre yansımadır. Gösterimdeki f⁻¹ kesinlikle bileşke tersidir, 1/f çarpımsal tersi değildir.',
        formulaLatex: [
          R`D_{f\pm g}=D_{fg}=D_f\cap D_g,\qquad D_{f/g}=\{x\in D_f\cap D_g:g(x)\ne 0\}`,
          R`(f\circ g)(x)=f\bigl(g(x)\bigr),\qquad D_{f\circ g}=\{x\in D_g:g(x)\in D_f\}`,
          R`f\bigl(f^{-1}(y)\bigr)=y\ (\forall y\in R_f),\qquad f^{-1}\bigl(f(x)\bigr)=x\ (\forall x\in D_f),\qquad D_{f^{-1}}=R_f,\ R_{f^{-1}}=D_f`
        ],
        tip: 'Bileşkenin tanım kümesini formülü sadeleştirmeden ÖNCE D_{f∘g} = {x ∈ D_g : g(x) ∈ D_f} kuralıyla kur; ayrıca f⁻¹(x) asla 1/f(x) demek değildir!',
        guide: guide(
          'Cebirsel fonksiyon işlemlerini, bileşke tanım kümesini ve ters fonksiyon özdeşliklerini gizli nokta kaybetmeden kurmak.',
          [
            gs(
              'f ± g, fg ve f/g tanım kümelerini kesin kesişimle yaz',
              'Önce D_f ve D_g kümelerini ayrı ayrı çıkar; f/g bölümünde paydadaki g(x) = 0 köklerini de mutlaka D_f ∩ D_g içinden çıkar.',
              R`D_{f/g}=(D_f\cap D_g)\setminus\{x\in D_g:g(x)=0\}`
            ),
            gs(
              'Bileşkede iki koşulu (x ∈ D_g ve g(x) ∈ D_f) birlikte çöz',
              'İç fonksiyon g(x) tanımlı olmadan f(g(x)) oluşturulamaz; sadeleşmiş formül o noktada sorunsuz görünse bile x ∈ D_g kısıtı kalıcıdır.',
              R`f(u)=u^2,\ g(x)=\sqrt{x}\ \Longrightarrow\ (f\circ g)(x)=x,\ \text{ama}\ D_{f\circ g}=[0,\infty)\ne\mathbb{R}`
            ),
            gs(
              'Ters fonksiyonu y = f(x) denkleminden çöz ve aralıkları takas et',
              'Önce f’nin seçilen D_f üzerinde bire bir olduğunu doğrula, x’i y cinsinden tek değerle çöz (karekök varsa D_f’ye göre + veya − işaretini seç!) ve D_{f⁻¹} = R_f, R_{f⁻¹} = D_f eşleşmesini yaz.',
              R`y=f(x)\ \Longleftrightarrow\ x=f^{-1}(y),\qquad (a,b)\in\operatorname{graf}(f)\iff (b,a)\in\operatorname{graf}(f^{-1})`
            ),
            gs(
              'Sonucu f(f⁻¹(x)) = x özdeşliğiyle ve y = x simetrisiyle doğrula',
              'Bulduğun f⁻¹ formülünü özgün f’nin içine koyduğunda x çıkmalı; f⁻¹(x) ile [f(x)]⁻¹ = 1/f(x) arasındaki farkı asla karıştırma.',
              R`f(x)=2x+3\ \Longrightarrow\ f^{-1}(x)=\frac{x-3}{2}\ne\frac{1}{2x+3}=[f(x)]^{-1}`
            )
          ],
          {
            question: 'f(u) = u² − 1 ve g(x) = √(x − 3) için (f ∘ g)(x) formülü ve gerçek tanım kümesi nedir?',
            answer: 'D_g = [3, ∞) ve D_f = ℝ olduğundan D_{f∘g} = [3, ∞) olur. Formül (f ∘ g)(x) = (√(x − 3))² − 1 = x − 4 olarak sadeleşse de yalnızca x ∈ [3, ∞) için tanımlıdır.',
            latex: R`D_{f\circ g}=\{x\ge 3:\sqrt{x-3}\in\mathbb{R}\}=[3,\infty),\qquad (f\circ g)(x)=x-4\quad (x\ge 3)`
          }
        ),
        deepDive: deep(
          [
            'Bileşke f ∘ g bir üretim hattı gibidir: ham girdi x önce g makinesine girer, çıktı olan u = g(x) değeri ardından f makinesine aktarılır. Bu nedenle bir x girdisinin hatta girebilmesi için hem ilk makinenin kabul listesinde olması (x ∈ D_g) hem de ilk makinenin ürettiği ara ürünün ikinci makinenin kabul listesine düşmesi (g(x) ∈ D_f) zorunludur. Hattı tersine çevirdiğinde (g ∘ f) makinelerin sırası değiştiğinden genel olarak f ∘ g ≠ g ∘ f olur.',
            'Ters fonksiyonun y = x doğrusuna göre simetri olması doğrudan tanımından gelir: (a, b) noktasının f grafiğinde olması b = f(a) demektir; bu da eşdeğer olarak a = f⁻¹(b), yani (b, a) noktasının f⁻¹ grafiğinde olmasıdır. Düzlemde (a, b) ile (b, a) noktaları tam olarak y = x köşegenine göre simetriktir. Bu yüzden f ve f⁻¹ grafiklerinin y = x üzerindeki kesişim noktaları f(x) = x sabit noktalarını verir.',
            'Sadeleştirmenin tanım kümesini gizlemesi sınavlarda en tehlikeli tuzaktır: f(u) = 1/(u − 2) ve g(x) = 1/x için (f ∘ g)(x) = 1/(1/x − 2) = x/(1 − 2x) elde edilir. Son formüle bakan bir öğrenci x = 0’ın tanımlı olduğunu sanıp D_{f∘g} = ℝ ∖ {1/2} yazar; oysa x = 0’da g(0) = 1/0 zaten hiç oluşmamıştır, dolayısıyla 0 kesinlikle tanım kümesinin dışındadır.'
          ],
          'Bileşke fonksiyon kurarken, gerçek tanım kümesini bulurken veya rasyonel/köklü bir fonksiyonun tersini ve tersin tanım–görüntü kümesini yazarken.',
          [
            'f ∘ g bileşkesi: önce iç g(x), sonra dış f; genel olarak f ∘ g ≠ g ∘ f.',
            'D_{f∘g} = {x ∈ D_g : g(x) ∈ D_f}: sadeleştirilmiş formüle değil, iki aşamalı kısıta bak.',
            'Ters özdeşlikleri: f(f⁻¹(y)) = y (y ∈ R_f) ve f⁻¹(f(x)) = x (x ∈ D_f).',
            'Küme takası ve geometri: D_{f⁻¹} = R_f, R_{f⁻¹} = D_f; grafik y = x yansımasıdır.',
            'Notasyon uyarısı: f⁻¹(x) ters fonksiyondur; çarpımsal ters 1/f(x) = [f(x)]⁻¹ olarak yazılır.'
          ],
          'f(u) = 1/(u − 2) ve g(x) = 1/x için f ∘ g bileşkesinin tam tanım kümesini ve sade formülünü bul; ardından h(x) = (3x + 1)/(x − 2) (x ≠ 2) fonksiyonunun tersini ve D_{h⁻¹}, R_{h⁻¹} kümelerini belirle.',
          [
            step(
              'Önce D_f = ℝ ∖ {2} ve D_g = ℝ ∖ {0} kümelerini yazarak D_{f∘g} = {x ∈ D_g : g(x) ∈ D_f} koşulunu kur.',
              R`x\in D_{f\circ g}\ \Longleftrightarrow\ x\ne 0\ \text{ve}\ \frac{1}{x}\ne 2\ \Longleftrightarrow\ x\in\mathbb{R}\setminus\left\{0,\frac{1}{2}\right\}`
            ),
            step(
              'Şimdi bileşke formülünü sadeleştir ve gizlenen x ≠ 0 kısıtını formülün yanına açıkça ekle.',
              R`(f\circ g)(x)=\frac{1}{\frac{1}{x}-2}=\frac{x}{1-2x}\qquad \left(x\ne 0,\ x\ne\frac{1}{2}\right)`
            ),
            step(
              'h(x) = (3x + 1)/(x − 2) için y = h(x) denkleminde x’i y cinsinden çöz ve değişken adlarını değiştir.',
              R`y(x-2)=3x+1\ \Longleftrightarrow\ x(y-3)=2y+1\ \Longrightarrow\ h^{-1}(x)=\frac{2x+1}{x-3}`
            ),
            step(
              'h(h⁻¹(x)) = x özdeşliğini doğrula ve D_h = ℝ ∖ {2}, R_h = ℝ ∖ {3} kümelerini takas ederek tersin kümelerini yaz.',
              R`h\bigl(h^{-1}(x)\bigr)=\frac{3\cdot\frac{2x+1}{x-3}+1}{\frac{2x+1}{x-3}-2}=\frac{7x}{7}=x,\qquad D_{h^{-1}}=\mathbb{R}\setminus\{3\},\quad R_{h^{-1}}=\mathbb{R}\setminus\{2\}`
            )
          ],
          '(f ∘ g)(x) = x/(1 − 2x) sadeleştirmesine bakıp x = 0’ı tanım kümesine dâhil etmek veya sin⁻¹(x) yerine 1/sin x = csc x yazmak.'
        )
      },

      'Simetri ve grafik dönüşümleri': {
        body: 'Bir fonksiyonun çift (f(−x) = f(x), y eksenine simetrik) veya tek (f(−x) = −f(x), orijine simetrik) olabilmesi için ön koşul, tanım kümesinin sıfıra göre simetrik olmasıdır (x ∈ D_f ⇒ −x ∈ D_f); ayrıca 0 ∈ D_f iken her tek fonksiyon f(0) = 0 sağlar. Çift ve tek fonksiyonlar çarpım ve bileşkede kesin cebir kurallarına uyar: çift × tek = tek, tek × tek = çift; iç fonksiyon çiftse bileşke f ∘ g her zaman çifttir. Üstelik sıfıra göre simetrik bir tanım kümesindeki her fonksiyon tek biçimde bir çift ve bir tek fonksiyonun toplamı olarak ayrıştırılır: f(x) = [f(x) + f(−x)]/2 + [f(x) − f(−x)]/2. Grafik dönüşümlerinde ise yatay öteleme ile yatay yansıma/ölçekleme değişmeli değildir: y = f(bx + c) ifadesini f(b(x + c/b)) diye çarpanına ayırmak doğru dönüşüm sırasını kesinleştirir.',
        formulaLatex: [
          R`D_f\text{ simetrik}:\quad f(-x)=f(x)\ (\text{çift}),\qquad f(-x)=-f(x)\ (\text{tek};\ 0\in D_f\Rightarrow f(0)=0)`,
          R`f(x)=f_{\text{ç}}(x)+f_{\text{t}}(x),\qquad f_{\text{ç}}(x)=\frac{f(x)+f(-x)}{2},\qquad f_{\text{t}}(x)=\frac{f(x)-f(-x)}{2}`,
          R`y=f(bx+c)=f\!\left(b\!\left(x+\frac{c}{b}\right)\right):\quad \text{önce }x\mapsto bx\text{ (ölçek/yansıma)},\ \text{sonra }x\mapsto x+\frac{c}{b}\text{ (öteleme)}`
        ],
        tip: 'Yatay dönüşümlerde f(−x + 2) grafiğini önce 2 sağa öteleyip sonra y eksenine yansıtma — bu f(−x − 2) verir! Önce −(x − 2) diye çarpanına ayırıp sırayı test noktasıyla doğrula.',
        guide: guide(
          'Çift/tek cebirini, tekil çift+tek ayrışımını ve yatay yansıma–öteleme sırasını sıfır hatayla uygulamak.',
          [
            gs(
              'Önce tanım kümesinin sıfıra göre simetrisini kontrol et',
              'x ∈ D_f iken −x ∈ D_f değilse (ör. [0, ∞) veya (−2, 3] aralığında) formül x² olsa dahi fonksiyon ne çifttir ne tektir.',
              R`\forall x\in D_f,\ -x\in D_f\quad (\text{aksi hâlde ne çift ne tek})`
            ),
            gs(
              'Çift–tek çarpım ve bileşke kurallarını kullan',
              'Çarpımda işaret kuralı gibi çalışır (çift = +, tek = −); bileşkede ise iç fonksiyon g çiftse g(−x) = g(x) olduğundan dış f ne olursa olsun f(g(−x)) = f(g(x)) çifttir.',
              R`\text{çift}\cdot\text{tek}=\text{tek},\quad \text{tek}\cdot\text{tek}=\text{çift},\qquad g\text{ çift}\Rightarrow f\circ g\text{ çift},\quad f,g\text{ tek}\Rightarrow f\circ g\text{ tek}`
            ),
            gs(
              'Herhangi bir fonksiyonu çift + tek parçalarına ayrıştır',
              'Simetrik D_f üzerinde f_ç(x) = [f(x) + f(−x)]/2 ve f_t(x) = [f(x) − f(−x)]/2 hesapla; ünlü örnek eˣ = cosh x + sinh x ayrışımıdır.',
              R`e^x=\underbrace{\frac{e^x+e^{-x}}{2}}_{\cosh x\ (\text{çift})}+\underbrace{\frac{e^x-e^{-x}}{2}}_{\sinh x\ (\text{tek})}`
            ),
            gs(
              'Yatay yansıma ve ötelemeyi f(b(x − h)) biçiminde sıraya diz',
              'y = f(bx + c) için b parantezine al: (1. yol) önce x ↦ bx ile ölçekle/yansıt, sonra x ↦ x + c/b ile ötele; (2. yol) önce x ↦ x + c ile −c kadar ötele, sonra x ↦ bx uygula. Kritik bir noktayla son kontrol yap.',
              R`f(-x+2)=f\bigl(-(x-2)\bigr):\quad f(x)\xrightarrow{x\mapsto -x}f(-x)\xrightarrow{x\mapsto x-2}f\bigl(-(x-2)\bigr)`
            )
          ],
          {
            question: 'ℝ üzerinde f tek ve g çift bir fonksiyon ise h(x) = f(x)·g(x) ve k(x) = f(g(x)) fonksiyonlarının tek/çift durumlarını belirle.',
            answer: 'h(−x) = f(−x)g(−x) = (−f(x))g(x) = −h(x) olduğundan h tektir. k(−x) = f(g(−x)) = f(g(x)) = k(x) olduğundan içteki çift g eksi işaretini yutar ve k çift olur.',
            latex: R`h(-x)=-f(x)g(x)=-h(x)\ (\text{tek}),\qquad k(-x)=f\bigl(g(-x)\bigr)=f\bigl(g(x)\bigr)=k(x)\ (\text{çift})`
          }
        ),
        deepDive: deep(
          [
            'Simetri yalnız grafik çizimini yarıya indiren estetik bir özellik değildir; integral ve türevde de derin sonuçlar doğurur (örneğin türevlenebilir bir çift fonksiyonun türevi tek, tek fonksiyonun türevi çifttir). Tanım kümesinin simetri şartı ise zorunludur: f(−x) ifadesi tanımlı değilse f(−x) = f(x) denklemini yazmanın hiçbir anlamı yoktur.',
            'Çift + tek ayrışımının tekliği kısa bir cebirsel kanıtla görülür: f(x) = E(x) + O(x) olacak biçimde E çift ve O tek fonksiyonları varsa, x yerine −x konulduğunda f(−x) = E(−x) + O(−x) = E(x) − O(x) elde edilir. Bu iki denklem taraf tarafa toplanınca E(x) = [f(x) + f(−x)]/2, çıkarılınca O(x) = [f(x) − f(−x)]/2 zorunlu ve tek biçimde çıkar. Böylece ℝ üzerindeki tüm fonksiyonlar uzayı çift ve tek fonksiyonların doğrudan toplamıdır.',
            'Yatay dönüşümlerde sıranın bozulması çok yaygındır çünkü tüm yatay işlemler doğrudan x harfinin yerine yazmayla çalışır. y = f(x) grafiğini önce 2 birim sağa öteleyip f(x − 2) yaparsan ve ardından y eksenine göre yansıtırsan (yani x gördüğün yere −x yazarsan) sonuç f(−x − 2) olur, f(−x + 2) DEĞİL! Oysa önce yansıtıp f(−x) elde edip sonra x yerine x − 2 (2 birim sağa öteleme) koyarsan f(−(x − 2)) = f(−x + 2) tam doğru biçimde çıkar.'
          ],
          'Fonksiyonların tek/çift yapısını test ederken, eˣ gibi fonksiyonları çift+tek ayırırken ve y = a f(bx + c) + k dönüşümlerinin grafiğini çizerken.',
          [
            'Simetrik tanım kümesi: x ∈ D_f ⇒ −x ∈ D_f ön koşulu olmadan tek/çift ilan edilmez.',
            'Tek fonksiyonlarda 0 ∈ D_f ⇒ f(0) = 0 (çünkü f(0) = −f(0)).',
            'Tekil ayrışım: f(x) = [f(x) + f(−x)]/2 (çift) + [f(x) − f(−x)]/2 (tek).',
            'Bileşke paritesi: g çiftse f ∘ g daima çift; f, g tekse f ∘ g tek; f çift, g tekse f ∘ g çift.',
            'Dönüşüm sırası: y = f(b(x − h)) için önce ölçek/yansıma (b), sonra yatay öteleme (h) uygula.'
          ],
          'f(x) = eˣ + x² − x fonksiyonunu ℝ üzerinde çift ve tek parçalarına ayrıştır; ardından y = √x grafiğinden y = √(4 − 2x) + 1 grafiğine giden doğru dönüşüm sırasını belirle.',
          [
            step(
              'D_f = ℝ sıfıra göre simetriktir; f(−x) ifadesini yazarak çift parça f_ç(x) = [f(x) + f(−x)]/2’yi bul.',
              R`f(-x)=e^{-x}+x^2+x\ \Longrightarrow\ f_{\text{ç}}(x)=\frac{(e^x+x^2-x)+(e^{-x}+x^2+x)}{2}=\frac{e^x+e^{-x}}{2}+x^2=\cosh x+x^2`
            ),
            step(
              'Tek parça f_t(x) = [f(x) − f(−x)]/2’yi hesapla ve toplamın f(x)’i verdiğini kontrol et.',
              R`f_{\text{t}}(x)=\frac{(e^x+x^2-x)-(e^{-x}+x^2+x)}{2}=\frac{e^x-e^{-x}}{2}-x=\sinh x-x`
            ),
            step(
              'y = √(4 − 2x) + 1 ifadesinin içini −2 parantezine alarak dönüşüm parametrelerini açık hâle getir.',
              R`y=\sqrt{4-2x}+1=\sqrt{-2(x-2)}+1`
            ),
            step(
              'Sırayla uygula: y = √x → (1) yatayda 1/2 sıkıştır ve y eksenine yansıt: √(−2x) → (2) 2 birim sağa ötele: √(−2(x − 2)) → (3) 1 birim yukarı ötele. Başlangıç (0, 0) noktası (2, 1)’e taşınır ve tanım kümesi (−∞, 2] olur.',
              R`\sqrt{x}\xrightarrow{x\mapsto -2x}\sqrt{-2x}\xrightarrow{x\mapsto x-2}\sqrt{4-2x}\xrightarrow{+1}\sqrt{4-2x}+1\quad (x\le 2)`
            )
          ],
          'y = √(4 − 2x) için 4 − 2x görünce grafiği 4 birim sağa ötelemek ya da f(x) = x² (x ≥ 0) fonksiyonunu simetrik olmayan tanım kümesine rağmen çift ilan etmek.'
        )
      },

      'Parçalı, rasyonel ve trigonometrik grafikler': {
        body: 'Parçalı bir fonksiyonda her x girdisi yalnızca ait olduğu aralığın kuralıyla değerlendirilir; sınır noktalarında < ve > koşulları açık daire, ≤ ve ≥ koşulları dolu nokta olarak işaretlenir ve aynı x hizasında birden fazla dolu nokta bulunamaz. Rasyonel f(x) = P(x)/Q(x) fonksiyonlarında payda sıfırları tanım kümesinden çıkarılır: çarpanlara ayırma sonrası paydadan tamamen sadeleşen (x − a) çarpanı grafikte delik (kaldırılabilir boşluk), paydada kalan (x − b) çarpanı ise düşey asimptot üretir. Altı trigonometrik fonksiyonun tümü — sin, cos, tan, cot, sec ve csc — radyan ölçüsüyle tanımlanır; sin ve cos tüm ℝ üzerinde [−1, 1] görüntüsüne ve 2π periyoduna sahipken, tan ve cot π periyotlu ve ℝ görüntülü, sec ve csc ise 2π periyotlu ve (−∞, −1] ∪ [1, ∞) görüntülü olup sıfır paydalarında sonsuz düşey asimptot taşır.',
        formulaLatex: [
          R`\tan x=\frac{\sin x}{\cos x},\ \sec x=\frac{1}{\cos x}\ \left(x\ne\frac{\pi}{2}+k\pi\right);\qquad \cot x=\frac{\cos x}{\sin x},\ \csc x=\frac{1}{\sin x}\ (x\ne k\pi)`,
          R`R_{\sin}=R_{\cos}=[-1,1],\qquad R_{\tan}=R_{\cot}=\mathbb{R},\qquad R_{\sec}=R_{\csc}=(-\infty,-1]\cup[1,\infty)`,
          R`\frac{(x-a)P_1(x)}{(x-a)Q_1(x)}\ (Q_1(a)\ne 0):\ \text{delik }\!\left(a,\frac{P_1(a)}{Q_1(a)}\right);\qquad Q_1(b)=0,\ P_1(b)\ne 0:\ \text{DA }x=b`
        ],
        tip: 'Rasyonel fonksiyonu sadeleştirmeden önce tüm payda köklerini D_f’den çıkar; ayrıca tan/cot periyodu π/|b| iken sin/cos/sec/csc periyodu 2π/|b| formülüyle bulunur!',
        guide: guide(
          'Parçalı uç noktalarını, 6 trigonometrik fonksiyonun tanım–görüntü–periyot tablosunu ve rasyonel delik/asimptot ayrımını birlikte okumak.',
          [
            gs(
              'Parçalı fonksiyonda sınır x₀ için sol, sağ ve nokta değerini ayır',
              'Eşitlik içeren dal dolu noktayı verir; eşitlik içermeyen dalların x₀’daki sınır değerleri açık daire olur. İki dal aynı noktada buluşuyorsa bile x₀’daki gerçek değer farklıysa orada izole bir dolu nokta görünür.',
              R`x<a:\text{ açık uç }\bigl(a,f_1(a)\bigr),\qquad x=a:\text{ dolu nokta }\bigl(a,f(a)\bigr),\qquad x>a:\text{ açık uç }\bigl(a,f_2(a)\bigr)`
            ),
            gs(
              'Rasyonel fonksiyonda çarpanlara ayırarak delik ile düşey asimptotu ayır',
              'Önce Q(x) = 0 köklerinin tamamını yasakla. Ortak (x − a) çarpanı paydadan bütünüyle yok oluyorsa x = a’da delik vardır; paydada en az bir kuvveti kalıyorsa x = b düşey asimptottur.',
              R`\frac{x^2-4}{x^2-x-2}=\frac{(x-2)(x+2)}{(x-2)(x+1)}=\frac{x+2}{x+1}\ (x\notin\{-1,2\})\ \Longrightarrow\ \text{delik }\!\left(2,\frac{4}{3}\right),\ \text{DA }x=-1`
            ),
            gs(
              '6 trigonometrik fonksiyonun payda sıfırlarını ve görüntü kümelerini eşleştir',
              'tan x ve sec x aynı paydaya (cos x = 0 ⇒ π/2 + kπ) sahiptir; cot x ve csc x ise sin x = 0 ⇒ kπ noktalarında düşey asimptot verir. |sin x| ≤ 1 ve |cos x| ≤ 1 olduğundan |sec x| ≥ 1 ve |csc x| ≥ 1 zorunludur.',
              R`|\cos x|\le 1\Rightarrow |\sec x|=\frac{1}{|\cos x|}\ge 1,\qquad |\sin x|\le 1\Rightarrow |\csc x|=\frac{1}{|\sin x|}\ge 1`
            ),
            gs(
              'Radyan ölçüsünü ve esas periyot formülünü eksiksiz uygula',
              'MAT1001’de tüm limit ve türev formülleri radyana dayanır (180° = π rad). İçeride bx katsayısı varsa sin/cos/sec/csc için T = 2π/|b|, tan/cot için T = π/|b| yaz.',
              R`T\bigl(\sin(bx),\cos(bx),\sec(bx),\csc(bx)\bigr)=\frac{2\pi}{|b|},\qquad T\bigl(\tan(bx),\cot(bx)\bigr)=\frac{\pi}{|b|}`
            )
          ],
          {
            question: 'f(x) = x + 2 (x < 1), f(1) = 5, f(x) = 4 − x² (x > 1) parçalı fonksiyonunda x = 1 hizasındaki açık ve kapalı noktalar nelerdir?',
            answer: 'Sol parça x = 1’de (1, 3) açık ucuna, sağ parça da 4 − 1² = 3 ile aynı (1, 3) açık ucuna yaklaşır; fonksiyonun gerçek değeri ise (1, 5) noktasında dolu bir dairedir.',
            latex: R`\text{sol ve sağ açık uç: }(1,3),\qquad \text{gerçek dolu nokta: }(1,5)`
          }
        ),
        deepDive: deep(
          [
            'Parçalı, rasyonel ve trigonometrik fonksiyonlar MAT1001 sınavlarının üç ana omurgasıdır: parçalı fonksiyonlar sağ–sol limit ve sürekliliği, rasyonel fonksiyonlar 0/0 belirsizliği ile sonsuz limitleri, 6 trigonometrik fonksiyon ise periyodik davranış ve temel türev–limit özdeşliklerini taşır. Bu üç ailenin grafik iskeletini daha 4. haftadan net kurmak, ilerideki tüm limit ve eğri çizimi konularını kolaylaştırır.',
            'Altı trigonometrik fonksiyonun davranışını ezberlemek yerine sin x ve cos x’in birim çemberdeki geometrisinden okumak yeterlidir: cos x’in sıfır olduğu π/2 + kπ açılarında paydası cos x olan tan x ve sec x patlayarak düşey asimptot oluşturur; sin x’in sıfır olduğu kπ açılarında ise paydası sin x olan cot x ve csc x düşey asimptot verir. Benzer biçimde |cos x| ∈ (0, 1] olduğundan 1/cos x hiçbir zaman (−1, 1) açık aralığına giremez; bu yüzden sec x ve csc x grafikleri y = 1 ile y = −1 yatay bandının tamamen dışındadır.',
            'Rasyonel fonksiyonlarda dikkat edilmesi gereken ince nokta yüksek katlı köklerdir: örneğin f(x) = (x − 2)/(x − 2)² kesrinde pay ve paydadan birer (x − 2) sadeleşse bile paydada hâlâ bir (x − 2) çarpanı kalır! Dolayısıyla x = 2 noktasında delik değil, düşey asimptot vardır. Kısacası delik oluşması için (x − a) çarpanının paydaki katlılığı paydadaki katlılığından büyük veya ona eşit olmalıdır.'
          ],
          'Parçalı grafik çizerken, rasyonel kesirde delik ile düşey asimptot ayrımı yaparken ve 6 trigonometrik fonksiyonun tanım–görüntü–periyodunu bulurken.',
          [
            'Düşey doğru kuralı (parçalı): aynı x₀ hizasında en fazla bir dolu nokta olabilir.',
            'Rasyonel delik vs DA: (x − a) paydadan tam sadeleşirse delik, paydada kalırsa düşey asimptot.',
            'tan/sec asimptotları: x = π/2 + kπ; cot/csc asimptotları: x = kπ (k ∈ ℤ).',
            'Görüntü kümeleri: sin, cos ∈ [−1, 1]; tan, cot ∈ ℝ; sec, csc ∈ (−∞, −1] ∪ [1, ∞).',
            'Radyan zorunluluğu: derece kullanıldığında sin x/x → 1 ve (sin x)′ = cos x bozulur.'
          ],
          'f(x) = (x² − 4)/(x² − x − 2) rasyonel fonksiyonunun delik ve düşey asimptot noktalarını belirle; ayrıca g(x) = sec(2x) fonksiyonunun tanım kümesini, görüntü kümesini ve esas periyodunu bul.',
          [
            step(
              'f’nin pay ve paydasını çarpanlarına ayır ve sadeleştirmeden önce D_f = ℝ ∖ {−1, 2} tanım kümesini kaydet.',
              R`f(x)=\frac{(x-2)(x+2)}{(x-2)(x+1)},\qquad D_f=\mathbb{R}\setminus\{-1,2\}`
            ),
            step(
              'x ≠ 2 için ortak (x − 2) çarpanını sadeleştir: x = 2’de kalan ifadenin değeri 4/3 olduğundan delik (2, 4/3), paydada kalan x = −1 ise düşey asimptottur.',
              R`f(x)=\frac{x+2}{x+1}\ (x\notin\{-1,2\})\ \Longrightarrow\ \text{delik }\!\left(2,\frac{4}{3}\right),\qquad \text{DA: }x=-1`
            ),
            step(
              'g(x) = sec(2x) = 1/cos(2x) için payda sıfırlarını dışlayarak tanım kümesini ve düşey asimptotları bul.',
              R`\cos(2x)=0\iff 2x=\frac{\pi}{2}+k\pi\iff x=\frac{\pi}{4}+\frac{k\pi}{2}\ (k\in\mathbb{Z})\ \Longrightarrow\ D_g=\mathbb{R}\setminus\left\{\frac{\pi}{4}+\frac{k\pi}{2}\right\}`
            ),
            step(
              'cos(2x) ∈ [−1, 1] ∖ {0} olduğundan görüntü kümesini ve sec fonksiyonunun 2π temel periyodunu b = 2’ye bölerek esas periyodu yaz.',
              R`R_g=(-\infty,-1]\cup[1,\infty),\qquad T=\frac{2\pi}{2}=\pi`
            )
          ],
          'sec(2x) için periyodu tan(2x) ile karıştırıp π/2 yazmak veya f(x) = (x² − 4)/(x² − x − 2) kesrinde x = 2’yi de düşey asimptot saymak.'
        )
      }
    }
  };

  const additionsByModule = {
    numbers: [
      {
        title: 'Üst–alt sınırlar, supremum–infimum, tamlık ve üçgen eşitsizliği',
        body: 'Boş olmayan bir A ⊂ ℝ kümesinde tüm x ∈ A için x ≤ M sağlayan M sayısına üst sınır, m ≤ x sağlayan m sayısına alt sınır denir; hem alttan hem üstten sınırlı kümeler sınırlıdır. Üst sınırların en küçüğüne supremum (sup A), alt sınırların en büyüğüne infimum (inf A) denir; sup A ∈ A ise bu değer max A’dır, ancak (0, 1) veya {1 − 1/n : n ≥ 1} örneklerinde olduğu gibi sup A kümenin elemanı olmayabilir. Reel sayıları rasyonellerden ayıran temel direk Tamlık Aksiyomudur: boş olmayan ve üstten sınırlı her reel kümenin ℝ içinde bir supremumu vardır (oysa {x ∈ ℚ : x² < 2} kümesinin supremumu √2 ∉ ℚ olduğundan ℚ tam değildir). Tamlık Aksiyomu Arşimet Özelliğini (∀x ∈ ℝ ∃n ∈ ℕ : n > x) doğurur; analizdeki tüm uzaklık kestirimleri ise Üçgen Eşitsizliği |a + b| ≤ |a| + |b| ve Ters Üçgen Eşitsizliği ||a| − |b|| ≤ |a − b| üzerine kurulur.',
        formulaLatex: [
          R`s=\sup A\ \Longleftrightarrow\ \bigl(\forall x\in A,\ x\le s\bigr)\ \wedge\ \bigl(\forall\varepsilon>0,\ \exists x\in A:\ s-\varepsilon<x\le s\bigr)`,
          R`t=\inf A\ \Longleftrightarrow\ \bigl(\forall x\in A,\ t\le x\bigr)\ \wedge\ \bigl(\forall\varepsilon>0,\ \exists x\in A:\ t\le x<t+\varepsilon\bigr)`,
          R`\forall a,b\in\mathbb{R}:\quad |a+b|\le |a|+|b|,\qquad \bigl||a|-|b|\bigr|\le |a-b|,\qquad \forall x\in\mathbb{R}\ \exists n\in\mathbb{N}:\ n>x`
        ],
        tip: 'sup A ile max A aynı şey değildir: max A ancak sup A ∈ A olduğunda vardır! Ayrıca üçgen eşitsizliğinde ||a| − |b|| ≤ |a − b| yönünü asla ters çevirme.',
        guide: guide(
          'Supremum/infimum ε-karakterizasyonunu, Tamlık Aksiyomu ile Arşimet Özelliğini ve üçgen eşitsizliklerini kanıtlarda kullanmak.',
          [
            gs(
              'Üst/alt sınır kurup sup–max ve inf–min farkını ayır',
              'Önce tüm x ∈ A için m ≤ x ≤ M eşitsizliğini göster. Eğer s = sup A (veya t = inf A) kümenin içindeyse max (veya min) vardır; kümede değilse max/min yoktur.',
              R`A=(0,1):\ \inf A=0,\ \sup A=1\ (\min,\max\text{ yok});\qquad B=\left\{1-\frac{1}{n}:n\ge 1\right\}:\ \min B=0,\ \sup B=1\notin B`
            ),
            gs(
              'ε-karakterizasyonu ve Arşimet Özelliğiyle sup/inf kanıtla',
              's’nin en küçük üst sınır olduğunu göstermek için keyfi ε > 0 al ve s − ε < x ≤ s sağlayan bir x ∈ A (dizisel kümelerde Arşimet’le uygun n ∈ ℕ) üret.',
              R`s-\varepsilon<s-\frac{C}{n}\iff n>\frac{C}{\varepsilon}\quad (\text{Arşimet özelliğiyle }\exists n\in\mathbb{N})`
            ),
            gs(
              'Tamlık Aksiyomunun neden ℚ’da çöktüğünü kavra',
              'S = {x ∈ ℚ : x² < 2} kümesi boş değildir (1 ∈ S) ve 2 ile üstten sınırlıdır; fakat en küçük üst sınırı √2 irrasyonel olduğundan S’nin ℚ içinde supremumu yoktur.',
              R`S=\{x\in\mathbb{Q}:x^2<2\}\ \Longrightarrow\ \sup_{\mathbb{R}}S=\sqrt{2}\notin\mathbb{Q}`
            ),
            gs(
              'Üçgen ve ters üçgen eşitsizliğini üst/alt sınır kurmada uygula',
              '−|a| ≤ a ≤ |a| ve −|b| ≤ b ≤ |b| toplamı |a + b| ≤ |a| + |b| verir. |a| = |(a − b) + b| ≤ |a − b| + |b| ve simetrisinden ||a| − |b|| ≤ |a − b| elde edilir.',
              R`|a|-|b|\le |a-b|\ \text{ve}\ |b|-|a|\le |b-a|=|a-b|\ \Longrightarrow\ \bigl||a|-|b|\bigr|\le |a-b|`
            )
          ],
          {
            question: '|x − 3| < 1 koşulu altında |x² − 9| ifadesi için üçgen eşitsizliğiyle kesin bir üst sınır bul.',
            answer: '|x² − 9| = |x − 3|·|x + 3| yazılır. Üçgen eşitsizliğiyle |x + 3| = |(x − 3) + 6| ≤ |x − 3| + 6 < 1 + 6 = 7 olduğundan |x² − 9| < 1 · 7 = 7 elde edilir.',
            latex: R`|x^2-9|=|x-3|\,|x+3|=|x-3|\,|(x-3)+6|\le |x-3|\bigl(|x-3|+6\bigr)<1\cdot 7=7`
          }
        ),
        deepDive: deep(
          [
            'Supremum kavramı, bir kümenin “tavanına yapışık ama kümenin içinde olmak zorunda olmayan en sıkı üst sınır” fikrini kesinleştirir. Örneğin (0, 1) açık aralığında en büyük eleman yoktur — hangi x < 1 seçersen seç, (x + 1)/2 sayısı daha büyüktür — ancak tüm üst sınırlar [1, ∞) kümesini oluşturur ve bunların en küçüğü olan 1, aralığın supremumudur. İşte Tamlık Aksiyomu, ℝ’de hiçbir “sınır boşluğu” kalmadığını garanti ederek Monoton Yakınsaklık, Ara Değer ve Uç Değer teoremlerinin temelini atar.',
            'Arşimet Özelliği doğrudan Tamlık Aksiyomundan kanıtlanır: eğer ℕ kümesi bir x ∈ ℝ ile üstten sınırlı olsaydı, Tamlık gereği s = sup ℕ ∈ ℝ var olurdu. ε = 1 seçildiğinde ε-karakterizasyonu s − 1 < n₀ sağlayan bir n₀ ∈ ℕ üretirdi; buradan s < n₀ + 1 ∈ ℕ çıkıp s’nin üst sınır olmasıyla çelişirdi! Dolayısıyla ℕ üstten sınırsızdır ve bunun hemen sonucu olarak her ε > 0 için 1/n < ε sağlayan bir n ∈ ℕ vardır.',
            'Üçgen Eşitsizliğinin cebirsel kanıtı kadar eşitlik koşulu da önemlidir: |a + b| = |a| + |b| ancak ab ≥ 0 (aynı işaretli veya biri sıfır) iken gerçekleşir. Ters üçgen eşitsizliği ||a| − |b|| ≤ |a − b| ise özellikle ε–δ limit kanıtlarında ve paydaları sıfırdan uzak tutmakta kullanılır: örneğin |x − 5| < 1 iken |x| ≥ 5 − |x − 5| > 4 alt sınırı hemen kurulabilir.'
          ],
          'Kümelerin sup/inf/max/min değerlerini ε-karakterizasyonuyla kanıtlarken, ℚ–ℝ tamlık farkını açıklarken ve limit kanıtlarında mutlak değer üst/alt sınırı kurarken.',
          [
            's = sup A ⇔ (∀x ∈ A, x ≤ s) ve (∀ε > 0 ∃x ∈ A : s − ε < x).',
            'max A = sup A ancak sup A ∈ A ise vardır; aksi hâlde max A yoktur (min/inf için benzer).',
            'Tamlık Aksiyomu: boş olmayan ve üstten sınırlı her A ⊂ ℝ için sup A ∈ ℝ vardır.',
            'Arşimet Özelliği: ∀x ∈ ℝ ∃n ∈ ℕ : n > x (eşdeğer: ∀ε > 0 ∃n ∈ ℕ : 1/n < ε).',
            'Üçgen ve ters üçgen: ||a| − |b|| ≤ |a ± b| ≤ |a| + |b|.'
          ],
          'A = {(2n − 1)/(n + 1) : n ∈ ℕ, n ≥ 1} kümesinin inf A, min A, sup A ve max A değerlerini ε-karakterizasyonuyla kanıtla.',
          [
            step(
              'Genel elemanı polinom bölmesiyle 2 − 3/(n + 1) biçimine getirerek n ≥ 1 için alt ve üst sınırları çıkar.',
              R`a_n=\frac{2n-1}{n+1}=2-\frac{3}{n+1},\qquad n\ge 1\Rightarrow 0<\frac{3}{n+1}\le\frac{3}{2}\Rightarrow \frac{1}{2}\le a_n<2`
            ),
            step(
              '1/2 bir alt sınırdır ve n = 1 için a₁ = (2 − 1)/(1 + 1) = 1/2 ∈ A olduğundan inf A ve min A doğrudan 1/2’dir.',
              R`\forall n\ge 1,\ a_n\ge\frac{1}{2}\quad \text{ve}\quad a_1=\frac{1}{2}\in A\ \Longrightarrow\ \inf A=\min A=\frac{1}{2}`
            ),
            step(
              'sup A = 2 olduğunu ε-karakterizasyonuyla kanıtla: her eleman < 2 olup, keyfi ε > 0 için 2 − ε < 2 − 3/(n + 1) eşitsizliğini sağlayan n’yi Arşimet Özelliğiyle bul.',
              R`2-\varepsilon<2-\frac{3}{n+1}\ \Longleftrightarrow\ \frac{3}{n+1}<\varepsilon\ \Longleftrightarrow\ n>\frac{3}{\varepsilon}-1\ \Longrightarrow\ \sup A=2`
            ),
            step(
              'max A var mı? 2 − 3/(n + 1) = 2 denklemi 3/(n + 1) = 0 gibi imkânsız bir sonuç verdiğinden 2 ∉ A’dır; dolayısıyla max A yoktur.',
              R`2\notin A\ \Longrightarrow\ \max A\text{ yoktur}`
            )
          ],
          'A = {(2n − 1)/(n + 1)} kümesinde “her eleman 2’den küçüktür, o hâlde sup A = 2” deyip 2’den daha küçük (ör. 1,99 gibi) bir üst sınır olamayacağını ε-karakterizasyonuyla göstermeyi atlamak.'
        )
      },

      {
        title: 'Euler biçimi, kompleks sayıların n. kökleri ve geometrik yerler',
        body: 'Euler formülü e^(iθ) = cos θ + i sin θ, birim çember üzerindeki noktaları üstel cebire bağlar ve her sıfırdan farklı karmaşık sayıyı z = r e^(iθ) üstel kutupsal biçimine getirir. Bu gösterimde zⁿ = w (w = r e^(iθ) ≠ 0, n ∈ ℕ, n ≥ 1) denkleminin tam olarak n farklı kökü vardır: wₖ = r^(1/n) e^(i(θ + 2kπ)/n) (k = 0, 1, …, n − 1). Bu n kök, karmaşık düzlemde merkezi orijin ve yarıçapı r^(1/n) olan çember üzerinde 2π/n eşit açı aralıklarıyla dizilmiş düzgün bir n-genin köşelerini oluşturur; özel olarak zⁿ = 1 birimin n. kökleri birim çember üzerindedir ve n ≥ 2 için tüm n kökün toplamı daima 0’dır. Karmaşık düzlemde geometrik yerler ise modül ve argümanla doğrudan okunur: |z − z₀| = r çemberi, |z − z₀| < r açık diski, |z − a| = |z − b| orta dikme doğrusunu, Re(z) = c düşey doğruyu ve arg(z − z₀) = α ise z₀’dan başlayan (z₀ hariç) ışını tanımlar.',
        formulaLatex: [
          R`e^{i\theta}=\cos\theta+i\sin\theta,\qquad z=re^{i\theta},\qquad e^{i\pi}+1=0,\qquad \overline{e^{i\theta}}=e^{-i\theta}`,
          R`z^n=re^{i\theta}\ (r>0)\ \Longrightarrow\ w_k=r^{1/n}e^{i\frac{\theta+2k\pi}{n}}\quad (k=0,1,\dots,n-1),\qquad \sum_{k=0}^{n-1}w_k=0\ (n\ge 2)`,
          R`|z-z_0|=r\ (\text{çember}),\quad |z-a|=|z-b|\ (\text{orta dikme}),\quad \operatorname{Re}(z)=c\ (\text{düşey doğru}),\quad \arg(z-z_0)=\alpha\ (\text{ışın})`
        ],
        tip: 'zⁿ = w çözerken yalnızca k = 0 kökünü bulup bırakma! k = 0, 1, …, n − 1 değerlerinin tamamı farklı kök verir; ayrıca arg(z − z₀) = α ışınında başlangıç noktası z₀ daima hariçtir!',
        guide: guide(
          'Euler üstel biçimini, zⁿ = w denkleminin tüm n kökünü (ve düzgün n-gen geometrisini) ve karmaşık düzlemdeki geometrik yerleri çözmek.',
          [
            gs(
              'w sayısını r e^(iθ) Euler biçimine geçir',
              'r = |w| > 0 modülünü ve bölgeye göre doğru θ açısını belirle; tüm eşdeğer açıları θ + 2kπ biçiminde hazırla.',
              R`w=r(\cos\theta+i\sin\theta)=re^{i(\theta+2k\pi)}\qquad (k\in\mathbb{Z})`
            ),
            gs(
              'k = 0, 1, …, n − 1 için tüm n kökü ve aralarındaki 2π/n dönmesini yaz',
              'Modül her kök için aynı r^(1/n) değeridir; k’yı 1 artırmak açıyı 2π/n kadar döndürür. k = n yazıldığında açı 2π artacağından k = 0 kökü tekrarlanır.',
              R`w_k=r^{1/n}\left(\cos\frac{\theta+2k\pi}{n}+i\sin\frac{\theta+2k\pi}{n}\right),\qquad k\in\{0,1,\dots,n-1\}`
            ),
            gs(
              'Birimin köklerini ve kökler toplamının 0 olduğunu kontrol et',
              'zⁿ = 1 için ω = e^(i·2π/n) alındığında kökler 1, ω, ω², …, ωⁿ⁻¹ olur. n ≥ 2 için 1 + ω + … + ωⁿ⁻¹ = (1 − ωⁿ)/(1 − ω) = 0 olduğundan her w ≠ 0 için ∑ wₖ = 0 sağlanır.',
              R`z^n=1\ \Longrightarrow\ \omega_k=e^{i\frac{2k\pi}{n}},\qquad \sum_{k=0}^{n-1}w_k=w_0\sum_{k=0}^{n-1}\omega^k=0\ (n\ge 2)`
            ),
            gs(
              'Geometrik yerleri hem uzaklık yorumuyla hem z = x + yi cebiriyle doğrula',
              '|z − z₀| = r ifadesi z₀ merkezli r yarıçaplı çemberdir; |z − a| = |z − b| ise a ile b’ye eşit uzaklıktaki noktaların orta dikmesidir. z = x + yi koyup kare almak kartezyen denklemi hemen verir.',
              R`|z-(x_0+iy_0)|=r\iff (x-x_0)^2+(y-y_0)^2=r^2,\qquad \operatorname{Re}(z)=c\iff x=c`
            )
          ],
          {
            question: 'z⁴ = −16 denkleminin kökleri hangi çember üzerindedir ve k = 0 esas kökü nedir?',
            answer: '−16 = 16 e^(iπ) olduğundan tüm 4 kök |z| = 16^(1/4) = 2 çemberi üzerinde bir kare oluşturur (açı aralığı π/2). k = 0 için w₀ = 2 e^(iπ/4) = √2 + √2 i bulunur.',
            latex: R`z^4=16e^{i\pi}\ \Longrightarrow\ |w_k|=2,\qquad w_0=2e^{i\pi/4}=2\left(\frac{\sqrt{2}}{2}+i\frac{\sqrt{2}}{2}\right)=\sqrt{2}+\sqrt{2}\,i`
          }
        ),
        deepDive: deep(
          [
            'Euler formülü e^(iθ) = cos θ + i sin θ, matematiğin en birleştirici köprüsüdür: üstel fonksiyonun e^(iθ₁)·e^(iθ₂) = e^(i(θ₁+θ₂)) çarpma kuralı ile birim çemberdeki döndürme geometrisini tek bir özdeşlikte birleştirir. Özel olarak θ = π alındığında e^(iπ) + 1 = 0 eşitliği 0, 1, e, π ve i sabitlerini bir araya getirir; ayrıca cos θ = (e^(iθ) + e^(−iθ))/2 ve sin θ = (e^(iθ) − e^(−iθ))/(2i) formülleri trigonometriyi üstel cebire indirger.',
            'zⁿ = w denkleminin neden tam n farklı kökü olduğunu anlamak basittir: z = ρ e^(iφ) yazılırsa ρⁿ e^(inφ) = r e^(iθ) elde edilir. Modül eşitliği pozitif reel kök olarak tek ρ = r^(1/n) değerini sabitler; açı eşitliği ise nφ = θ + 2kπ ⇒ φₖ = (θ + 2kπ)/n verir. İki tam sayı k₁, k₂ aynı noktayı ancak (2k₁π − 2k₂π)/n açısı 2π’nin tam katıysa, yani k₁ ≡ k₂ (mod n) ise üretir; dolayısıyla tam olarak n adet (k = 0, 1, …, n − 1) farklı kök vardır.',
            'Geometrik yer sorularında en sık yapılan iki hata vardır: ilki |z + 2 − 3i| = 4 çemberinin merkezini (2, −3) sanmaktır; oysa kalıp |z − z₀| olduğundan z₀ = −2 + 3i yani merkez (−2, 3)’tür. İkincisi ise arg(z − z₀) = α geometrik yerini tam bir doğru sanmaktır: argüman yönlü bir açıdır, dolayısıyla bu küme z₀ noktasından α yönüne uzanan tek taraflı bir ışındır ve z = z₀ noktasında arg(0) tanımsız olduğundan z₀ başlangıç noktası açık daireyle dışlanır.'
          ],
          'zⁿ = w kök bulma sorularında, birimin köklerinin düzgün çokgen geometrisinde ve karmaşık düzlemde çember/disk/orta dikme/ışın çizimlerinde.',
          [
            'Euler üstel biçimi: z = r e^(iθ) = r(cos θ + i sin θ); |e^(iθ)| = 1 her θ ∈ ℝ için.',
            'n. kök formülü: wₖ = r^(1/n) e^(i(θ + 2kπ)/n), k = 0, 1, …, n − 1 (toplam n kök).',
            'Çokgen geometrisi: kökler |z| = r^(1/n) çemberinde 2π/n aralıklı düzgün n-gen kurar, toplamları 0’dır.',
            '|z − z₀| = r (çember), |z − z₀| < r (açık disk), |z − a| = |z − b| (orta dikme).',
            'Re(z) = c (x = c), Im(z) = c (y = c), arg(z − z₀) = α (z₀ hariç α yönlü ışın).'
          ],
          'z³ = −8i denkleminin tüm kompleks köklerini Euler biçimiyle bul, düzlemdeki geometrisini yorumla ve |z − 1| = |z + i| geometrik yerinin kartezyen denklemini çıkar.',
          [
            step(
              'w = −8i sayısını Euler biçiminde yaz: modül r = 8 ve nokta negatif sanal eksende olduğundan θ = −π/2 seçilir.',
              R`w=-8i=8e^{-i\pi/2},\qquad r^{1/3}=8^{1/3}=2`
            ),
            step(
              'k = 0, 1, 2 için wₖ = 2 e^(i(−π/2 + 2kπ)/3) formülünü hesaplayıp a + bi biçimine çevir.',
              R`w_0=2e^{-i\pi/6}=\sqrt{3}-i,\qquad w_1=2e^{i\pi/2}=2i,\qquad w_2=2e^{i7\pi/6}=-\sqrt{3}-i`
            ),
            step(
              'Köklerin geometrisini ve toplamını doğrula: üç kök |z| = 2 çemberi üzerinde 2π/3 (120°) aralıklı eşkenar üçgen oluşturur ve toplamları 0’dır.',
              R`w_0+w_1+w_2=(\sqrt{3}-i)+2i+(-\sqrt{3}-i)=0`
            ),
            step(
              '|z − 1| = |z − (−i)| geometrik yerini hem (1, 0) ile (0, −1)’in orta dikmesi olarak yorumla hem z = x + yi yazıp karesini alarak denklemi çıkar.',
              R`(x-1)^2+y^2=x^2+(y+1)^2\ \Longleftrightarrow\ -2x=2y\ \Longleftrightarrow\ y=-x`
            )
          ],
          'z³ = −8i için sadece tek bir gerçek/sanal kök olan 2i’yi bulup bırakmak veya |z + i| ifadesinde referans noktayı (0, +1) sanmak (doğrusu −i yani (0, −1)’dir).'
        )
      }
    ],

    sequences: [
      {
        title: 'Dizilerde Sürekli Fonksiyon Teoremi, Oran Testi ve sürekli uzantı',
        body: 'Karmaşık dizilerin limitlerini doğrudan ε–N ile çözmek yerine üç güçlü köprü teoremi kullanılır. (1) Sürekli Fonksiyon Teoremi: aₙ → L ve f fonksiyonu x = L noktasında sürekliyse f(aₙ) → f(L) olur; yani limit sürekli bir fonksiyonun içine girebilir (ör. ln((2n+1)/n) → ln 2, cos(π/n) → 1). (2) Sürekli Uzantı Teoremi: f(n) = aₙ sağlayan f reel fonksiyonu için lim[x→∞] f(x) = L varsa lim[n→∞] aₙ = L olur; bu sonuç 11. haftadaki L’Hôpital kuralını dizilere güvenli biçimde bağlar, ancak tersi doğru değildir (f(x) = sin(πx) için f(n) = 0 → 0 iken lim[x→∞] sin(πx) yoktur!). (3) Dizilerde Oran Testi: aₙ > 0 ve aₙ₊₁/aₙ → L ise L < 1 durumunda aₙ → 0, L > 1 durumunda aₙ → +∞ olur; bu test nᵏ/aⁿ → 0 (a > 1) ve xⁿ/n! → 0 baskınlıklarını kesin kanıtlar. Son olarak (1 + 1/n)ⁿ dizisi binom açılımıyla artan ve 3 ile üstten sınırlı gösterilerek MYT gereği e sayısına yakınsar.',
        formulaLatex: [
          R`a_n\to L\ \text{ve}\ f,\ L\text{ noktasında sürekli}\ \Longrightarrow\ \lim_{n\to\infty}f(a_n)=f(L);\qquad f(n)=a_n,\ \lim_{x\to\infty}f(x)=L\ \Longrightarrow\ \lim_{n\to\infty}a_n=L`,
          R`a_n>0\ \text{ve}\ \lim_{n\to\infty}\frac{a_{n+1}}{a_n}=L\ \Longrightarrow\ \begin{cases}L<1\Rightarrow \lim a_n=0\\ L>1\Rightarrow \lim a_n=+\infty\\ L=1\Rightarrow \text{kararsız}\end{cases}`,
          R`\lim_{n\to\infty}\frac{n^k}{a^n}=0\ (a>1),\qquad \lim_{n\to\infty}\frac{x^n}{n!}=0\ (x\in\mathbb{R}),\qquad e=\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n\in(2,3]`
        ],
        tip: 'Dizilerde Oran Testi L = 1 çıktığında hiçbir karar vermez (1/n → 0 ve n → +∞ için de oran 1’dir)! Ayrıca L’Hôpital kuralını doğrudan ayrık n değişkenine değil, sürekli uzantı f(x)’e uygula.',
        guide: guide(
          'Sürekli Fonksiyon Teoremi, Sürekli Uzantı ve Dizilerde Oran Testini kesin hipotezleriyle uygulamak ve e limitini anlamlandırmak.',
          [
            gs(
              'Dış fonksiyonun sürekliliğini doğrulayıp limiti içeri taşı',
              'f(aₙ) biçimindeki dizide önce iç dizi uₙ → L limitini bul; f’nin x = L noktasında tanımlı ve sürekli olduğunu belirterek lim f(uₙ) = f(L) yaz.',
              R`\lim_{n\to\infty}\ln\!\left(\frac{2n+1}{n}\right)=\ln\!\left(\lim_{n\to\infty}\frac{2n+1}{n}\right)=\ln 2,\qquad \lim_{n\to\infty}\cos\!\left(\frac{\pi}{n}\right)=\cos 0=1`
            ),
            gs(
              'Sürekli uzantıyı L’Hôpital köprüsü olarak kur (tersinin yanlışlığını unutma!)',
              'f(x) = a_x için lim[x→∞] f(x) = L varsa lim aₙ = L garantidir. Ancak lim f(n) = L olması lim[x→∞] f(x) = L olduğunu kanıtlamaz: f(x) = sin(πx) karşı örnektir.',
              R`f(x)=\sin(\pi x):\quad f(n)=0\to 0,\ \text{ancak}\ \lim_{x\to\infty}\sin(\pi x)\text{ yoktur}`
            ),
            gs(
              'Üstel ve faktöriyelli dizilerde Oran Testiyle 0 veya +∞ kararı ver',
              'aₙ > 0 (veya mutlak değer |aₙ| > 0) şartını kontrol et, aₙ₊₁/aₙ oranını sadeleştirip L limitini al: L < 1 ise aₙ → 0 (işaretli durumda |aₙ| → 0 ⇒ aₙ → 0), L > 1 ise |aₙ| → +∞.',
              R`a_n=\frac{|x|^n}{n!}>0\ (x\ne 0):\quad \frac{a_{n+1}}{a_n}=\frac{|x|}{n+1}\xrightarrow[n\to\infty]{}0<1\ \Longrightarrow\ \frac{x^n}{n!}\to 0`
            ),
            gs(
              '(1 + 1/n)ⁿ → e yakınsaklığının MYT kanıt fikrini gör',
              'Binom açılımında (1 + 1/n)ⁿ = 2 + ∑[k=2..n] (1/k!)(1 − 1/n)⋯(1 − (k−1)/n) ifadesi n arttıkça hem yeni pozitif terim kazanır hem her çarpan büyür (artan); k! ≥ 2ᵏ⁻¹ eşitsizliğiyle toplam < 1 + 1 + 1/2 + … + 1/2ⁿ⁻¹ < 3 kalır (üstten sınırlı).',
              R`2\le \left(1+\frac{1}{n}\right)^n<2+\sum_{k=2}^{n}\frac{1}{2^{k-1}}=3-\frac{1}{2^{n-1}}<3\ \Longrightarrow\ \exists\,e=\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n`
            )
          ],
          {
            question: 'aₙ = 5ⁿ / n! dizisinin limitini Oran Testi ile bul; uₙ = 1/n ve vₙ = n dizilerinde oran limiti kaçtır?',
            answer: 'aₙ > 0 için aₙ₊₁/aₙ = 5/(n + 1) → 0 < 1 olduğundan lim (5ⁿ/n!) = 0 olur. Hem uₙ = 1/n (0’a yakınsar) hem vₙ = n (+∞’a ıraksar) için oran limiti 1’dir; bu da L = 1 durumunun kararsızlığını gösterir.',
            latex: R`\frac{a_{n+1}}{a_n}=\frac{5}{n+1}\to 0<1\Rightarrow a_n\to 0;\qquad \frac{1/(n+1)}{1/n}\to 1,\quad \frac{n+1}{n}\to 1`
          }
        ),
        deepDive: deep(
          [
            'Sürekli Fonksiyon Teoremi, fonksiyon sürekliliğinin dizisel yüzüdür: x = L çevresinde f(x) değerleri f(L)’ye keyfi yakınlaştığından, L’ye yaklaşan herhangi bir (aₙ) dizisinin görüntüleri de zorunlu olarak f(L)’ye yaklaşır. Bu sayede ln, exp, sin, cos, √ ve arctan gibi temel fonksiyonların içindeki dizilerin limitleri zahmetsizce dışarı çekilir.',
            'Dizilerde Oran Testinin L < 1 durumunda neden aₙ → 0 verdiğinin kanıtı Sıkıştırma Teoremine dayanır: L < 1 olduğundan L < r < 1 sağlayan bir r seçilir (ör. r = (L + 1)/2). aₙ₊₁/aₙ → L olduğu için bir N’den itibaren tüm n ≥ N için aₙ₊₁/aₙ < r, yani aₙ₊₁ < r·aₙ sağlanır. Ardışık uygulandığında 0 < aₙ < a_N · r^(n−N) = (a_N r⁻ᴺ)·rⁿ elde edilir; 0 < r < 1 olduğundan rⁿ → 0 olur ve Sıkıştırma Teoremi aₙ → 0 sonucunu kesinleştirir.',
            'Sürekli Uzantı Teoremi tek yönlüdür: sürekli x → ∞ limiti varsa ayrık n → ∞ limiti de aynı değerdir, çünkü doğal sayılar x → ∞ yönünde giden özel bir yoldur. Ancak tersi yanlıştır — f(x) = sin(πx) tüm tam sayılarda 0 olduğu hâlde tam sayıların arasında +1 ve −1 arasında salınır. Benzer biçimde Oran Testinde L = 1 çıktığında oran tek başına hiçbir şey söylemez; ayrıca aₙ > 0 şartı sağlanmıyorsa testi |aₙ| üzerine kurup |aₙ| → 0 ⇒ aₙ → 0 geçişini kullanmak gerekir.'
          ],
          'Trigonometrik/logaritmik bileşik dizilerde, faktöriyel ve üstel içeren nᵏ/aⁿ, xⁿ/n! limitlerinde ve L’Hôpital’e geçiş yaparken.',
          [
            'Sürekli Fonksiyon Teoremi: aₙ → L ve f, L’de sürekli ⇒ f(aₙ) → f(L).',
            'Sürekli Uzantı: f(n) = aₙ ve lim[x→∞] f(x) = L ⇒ lim aₙ = L (tersi yanlış: sin(πx)!).',
            'Oran Testi (aₙ > 0): aₙ₊₁/aₙ → L < 1 ⇒ aₙ → 0; L > 1 ⇒ aₙ → +∞; L = 1 ⇒ kararsız.',
            'Büyüme hiyerarşisi: ln n ≪ nᵏ ≪ aⁿ (a > 1) ≪ n! ≪ nⁿ.',
            'Euler sayısı e: (1 + 1/n)ⁿ binom + MYT ile artan ve < 3 üstten sınırlı olduğundan yakınsaktır.'
          ],
          'Oran Testi ile aₙ = n³ / 2ⁿ ve Sürekli Fonksiyon Teoremiyle bₙ = ln((4n² + 1)/(n² + 3)) + cos(π/n) dizilerinin limitlerini hesapla.',
          [
            step(
              'aₙ = n³/2ⁿ için tüm n ≥ 1’de aₙ > 0 olduğunu belirt ve ardışık terim oranı aₙ₊₁/aₙ’yi sadeleştir.',
              R`a_n>0,\qquad \frac{a_{n+1}}{a_n}=\frac{(n+1)^3/2^{n+1}}{n^3/2^n}=\frac{1}{2}\left(\frac{n+1}{n}\right)^3=\frac{1}{2}\left(1+\frac{1}{n}\right)^3`
            ),
            step(
              'Oranın limitini al: L = 1/2 < 1 çıktığı için Dizilerde Oran Testi gereği lim aₙ = 0 bulunur.',
              R`\lim_{n\to\infty}\frac{a_{n+1}}{a_n}=\frac{1}{2}\cdot 1^3=\frac{1}{2}<1\ \Longrightarrow\ \lim_{n\to\infty}\frac{n^3}{2^n}=0`
            ),
            step(
              'bₙ dizisinde iki iç dizinin limitlerini bul ve dış fonksiyonların bu limit noktalarındaki sürekliliğini kontrol et.',
              R`u_n=\frac{4n^2+1}{n^2+3}=\frac{4+1/n^2}{1+3/n^2}\to 4\quad (\ln x,\ x=4\text{’te sürekli}),\qquad v_n=\frac{\pi}{n}\to 0\quad (\cos x,\ x=0\text{’da sürekli})`
            ),
            step(
              'Sürekli Fonksiyon Teoremi ve toplam limit kuralıyla bₙ limitini birleştir.',
              R`\lim_{n\to\infty}b_n=\ln 4+\cos 0=2\ln 2+1`
            )
          ],
          'aₙ = n!/n! benzeri oranlarda L = 1 çıkınca “limit 1’dir” ya da “yakınsaktır” demek; L = 1 durumda Oran Testi tamamen kararsızdır ve başka yöntem gerekir.'
        )
      },

      {
        title: 'Bolzano–Weierstrass Teoremi ve Cauchy dizileri',
        body: 'Bir (aₙ) dizisinin alt dizisi, kesin artan doğal sayı indisleri n₁ < n₂ < n₃ < … seçilerek oluşturulan (a_{n_k}) dizisidir (tümevarımla daima n_k ≥ k sağlanır). Analizin en derin varlık teoremlerinden biri olan Bolzano–Weierstrass Teoremi, sınırlı her reel dizinin mutlaka yakınsak bir alt dizisi olduğunu söyler — örneğin (−1)ⁿ ve hatta hiç yakınsamayan sin(n) dizileri sınırlı oldukları için yakınsak alt dizilere sahiptir. Bir (aₙ) dizisine, her ε > 0 için m, n ≥ N olduğunda |aₘ − aₙ| < ε sağlayan bir N ∈ ℕ bulunuyorsa Cauchy dizisi denir; yani terimler olası bir L limitini önceden bilmeye gerek kalmadan birbirine keyfi biçimde yaklaşır. ℝ’nin tamlığı sayesinde Cauchy Yakınsaklık Ölçütü geçerlidir: bir reel dizi ancak ve ancak Cauchy dizisi ise ℝ içinde yakınsaktır. Bu ölçüt, harmonik kısmi toplam dizisi Hₙ = 1 + 1/2 + … + 1/n gibi dizilerin |H₂ₙ − Hₙ| ≥ 1/2 eşitsizliğiyle ıraksak olduğunu kanıtlamanın en şık yoludur.',
        formulaLatex: [
          R`n_1<n_2<n_3<\cdots\ (n_k\in\mathbb{N})\ \Longrightarrow\ (a_{n_k})\text{ alt dizi};\qquad (a_n)\text{ sınırlı}\ \Longrightarrow\ \exists(a_{n_k})\text{ yakınsak (Bolzano–Weierstrass)}`,
          R`(a_n)\text{ Cauchy}\ \Longleftrightarrow\ \forall\varepsilon>0\ \exists N\in\mathbb{N}:\ \bigl(m,n\ge N\Rightarrow |a_m-a_n|<\varepsilon\bigr)`,
          R`\mathbb{R}\text{’de }(a_n)\text{ yakınsak}\ \Longleftrightarrow\ (a_n)\text{ Cauchy};\qquad H_n=\sum_{k=1}^{n}\frac{1}{k}\ \Longrightarrow\ |H_{2n}-H_n|\ge\frac{1}{2}`
        ],
        tip: 'Ardışık farkların sıfıra gitmesi (|aₙ₊₁ − aₙ| → 0) bir diziyi Cauchy YAPMAZ! Cauchy koşulu m = 2n gibi uzak ikililer dâhil TÜM m, n ≥ N çiftleri için |aₘ − aₙ| < ε ister.',
        guide: guide(
          'Alt dizileri, Bolzano–Weierstrass Teoremini ve Cauchy ölçütünü yakınsaklık/ıraksaklık kanıtlarında ustalıkla kullanmak.',
          [
            gs(
              'Alt dizi tanımında kesin artan indis şartını koru',
              'n₁ < n₂ < n₃ < … kesin artan olmalıdır (terim sırası bozulamaz ve aynı terim sonsuz kez tekrarlanamaz). Ana dizi L’ye gidiyorsa her alt dizi de L’ye gider.',
              R`a_n\to L\ \Longrightarrow\ \forall(n_k)\ \text{kesin artan},\ a_{n_k}\to L`
            ),
            gs(
              'Sınırlı salınımlı dizilerde Bolzano–Weierstrass sonucunu oku',
              'Örneğin aₙ = sin(n) dizisi [−1, 1] içinde sınırlıdır; yakınsamasa bile Bolzano–Weierstrass gereği yakınsak bir alt dizisi kesinlikle vardır. Oysa sınırsız aₙ = n dizisinin hiçbir yakınsak alt dizisi yoktur.',
              R`\forall n,\ |\sin n|\le 1\ \Longrightarrow\ \exists(n_k):\ \lim_{k\to\infty}\sin(n_k)=L\in[-1,1]`
            ),
            gs(
              'Yakınsak ⇒ Cauchy geçişini ε/2 ve üçgen eşitsizliğiyle kur',
              'aₙ → L ise ε/2 için seçilen N sonrası tüm m, n ≥ N için |aₘ − aₙ| ≤ |aₘ − L| + |L − aₙ| < ε/2 + ε/2 = ε çıkar; böylece limit L’den bağımsız içsel bir ölçüt elde edilir.',
              R`|a_m-a_n|=|(a_m-L)+(L-a_n)|\le |a_m-L|+|a_n-L|<\frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon`
            ),
            gs(
              'Iraksaklık kanıtında Cauchy koşulunun olumsuzunu kullan',
              'Bir dizinin ıraksak olduğunu göstermek için sabit bir ε₀ > 0 ve her N’den büyük m, n ≥ N (sıkça m = 2n) çiftleri için |aₘ − aₙ| ≥ ε₀ olduğunu göstermek yeterlidir.',
              R`\exists\varepsilon_0>0\ \forall N\in\mathbb{N}\ \exists m,n\ge N:\ |a_m-a_n|\ge\varepsilon_0\ \Longrightarrow\ (a_n)\text{ Cauchy değil}\ \Longrightarrow\ \text{ıraksak}`
            )
          ],
          {
            question: 'aₙ = (−1)ⁿ / n dizisi için m, n ≥ N olduğunda |aₘ − aₙ| ifadesini üstten sınırla ve Cauchy koşulunu doğrudan doğrula.',
            answer: 'Üçgen eşitsizliğiyle |aₘ − aₙ| ≤ |aₘ| + |aₙ| = 1/m + 1/n ≤ 1/N + 1/N = 2/N olur. Keyfi ε > 0 için N = ⌊2/ε⌋ + 1 seçildiğinde tüm m, n ≥ N için |aₘ − aₙ| ≤ 2/N < ε sağlanır.',
            latex: R`m,n\ge N\ \Longrightarrow\ \left|\frac{(-1)^m}{m}-\frac{(-1)^n}{n}\right|\le\frac{1}{m}+\frac{1}{n}\le\frac{2}{N}<\varepsilon\quad \left(N>\frac{2}{\varepsilon}\right)`
          }
        ),
        deepDive: deep(
          [
            'Bolzano–Weierstrass Teoremi sezgisel olarak “güvercin yuvası ilkesinin sonsuz sürümü”dür: sonsuz sayıda terimi sonlu bir [a, b] kapalı aralığına sıkıştırırsan, aralığı tekrar tekrar ikiye böldüğünde daima sonsuz terim barındıran bir yarı aralık seçebilirsin. Bu iç içe yarı aralıkların uzunlukları (b − a)/2ᵏ → 0 olduğundan, her adımdan seçilen terimler ortak bir L noktasına yığılarak yakınsak bir alt dizi oluşturur.',
            'Cauchy Yakınsaklık Ölçütünün (Cauchy ⇒ Yakınsak) kanıtı tam olarak Bolzano–Weierstrass’ı kullanır: önce her Cauchy dizisinin sınırlı olduğu (ε = 1 ve m = N sabitlenerek) gösterilir. Sınırlı olduğu için Bolzano–Weierstrass yakınsak bir alt dizi a_{n_k} → L verir. Son olarak keyfi ε > 0 için hem |aₘ − aₙ| < ε/2 hem |a_{n_k} − L| < ε/2 sağlayan yeterince büyük indisler seçilip üçgen eşitsizliğiyle |aₙ − L| ≤ |aₙ − a_{n_k}| + |a_{n_k} − L| < ε elde edilir; yani tüm ana dizi L’ye yakınsar!',
            'Cauchy ölçütünün ℚ içinde çalışmaması reel sayıların tamlığını bir kez daha vurgular: 1, 1.4, 1.41, 1.414, 1.4142, … ondalık yaklaşım dizisi ℚ içinde bir Cauchy dizisidir (terimler birbirine 10⁻ⁿ hızıyla yaklaşır) ama limiti √2 ∉ ℚ olduğundan ℚ’da yakınsamaz. Sınavlarda ise en büyük yanılgı |aₙ₊₁ − aₙ| → 0 koşulunu Cauchy sanmaktır: hem aₙ = √n (çünkü √(n+1) − √n → 0) hem de harmonik kısmi toplam Hₙ (çünkü Hₙ₊₁ − Hₙ = 1/(n+1) → 0) ardışık farkları sıfıra gitmesine rağmen +∞’a ıraksar!'
          ],
          'Sınırlı ama yakınsamayan dizilerde alt dizi varlığı sorulduğunda, limiti önceden bilinmeyen dizilerin yakınsaklığında ve harmonik kısmi toplam gibi ıraksaklık kanıtlarında.',
          [
            'Alt dizi (a_{n_k}): n₁ < n₂ < … kesin artan indis seçimi; daima n_k ≥ k.',
            'Bolzano–Weierstrass: her sınırlı reel dizinin yakınsak bir alt dizisi vardır.',
            'Cauchy tanımı: ∀ε > 0 ∃N : m, n ≥ N ⇒ |aₘ − aₙ| < ε (limiti bilmeye gerek yok!).',
            'Cauchy Ölçütü (ℝ’nin tamlığı): (aₙ) ℝ’de yakınsak ⇔ (aₙ) Cauchy.',
            'Kritik tuzak: |aₙ₊₁ − aₙ| → 0 olması Cauchy olmak için yeterli DEĞİLDİR (karşı örnek: √n ve Hₙ).'
          ],
          'Harmonik kısmi toplam dizisi Hₙ = 1 + 1/2 + 1/3 + … + 1/n için ardışık fark Hₙ₊₁ − Hₙ → 0 olduğu hâlde (Hₙ) dizisinin Cauchy olmadığını ve dolayısıyla ıraksak olduğunu kanıtla.',
          [
            step(
              'Önce ardışık terim farkının sıfıra gittiğini gözle; bunun Cauchy olmak için yetmediğini test etmek üzere m = 2n uzak çiftini seç.',
              R`H_{n+1}-H_n=\frac{1}{n+1}\xrightarrow[n\to\infty]{}0,\qquad \text{fakat Cauchy için }m=2n\text{ çiftini dene}`
            ),
            step(
              '|H₂ₙ − Hₙ| farkını açıkça yaz: toplamda tam olarak 2n − n = n adet pozitif terim kalır.',
              R`|H_{2n}-H_n|=H_{2n}-H_n=\frac{1}{n+1}+\frac{1}{n+2}+\cdots+\frac{1}{2n}`
            ),
            step(
              'Bu n terimin her biri en küçük terim olan 1/(2n)’den büyük veya ona eşit olduğundan toplamı alttan sabit 1/2 ile sınırla.',
              R`|H_{2n}-H_n|\ge \underbrace{\frac{1}{2n}+\frac{1}{2n}+\cdots+\frac{1}{2n}}_{n\text{ terim}}=n\cdot\frac{1}{2n}=\frac{1}{2}\quad (\forall n\ge 1)`
            ),
            step(
              'ε₀ = 1/2 al: hangi N ∈ ℕ verilirse verilsin n = N ve m = 2N ≥ N için |H₂ₙ − Hₙ| ≥ 1/2 = ε₀ olduğundan (Hₙ) Cauchy değildir; Cauchy Ölçütüyle ıraksaktır (artan olduğundan Hₙ → +∞).',
              R`\forall N\in\mathbb{N},\ |H_{2N}-H_N|\ge\frac{1}{2}\ \Longrightarrow\ (H_n)\text{ Cauchy değil}\ \Longrightarrow\ \lim_{n\to\infty}H_n=+\infty`
            )
          ],
          'Hₙ₊₁ − Hₙ = 1/(n + 1) → 0 çıktığına bakıp “terimler birbirine yaklaşıyor, demek ki Cauchy ve yakınsaktır” demek.'
        )
      }
    ],

    functions: [
      {
        title: 'Bire bir, örten, bijektif fonksiyonlar ve yatay doğru testi',
        body: 'Bir f : A → B fonksiyonu, farklı girdileri daima farklı çıktılara gönderiyorsa (∀x₁, x₂ ∈ A için f(x₁) = f(x₂) ⇒ x₁ = x₂) bire bir (injektif) denir; değer kümesindeki her eleman en az bir girdinin görüntüsü ise (∀y ∈ B ∃x ∈ A : f(x) = y, yani f(A) = B) örten (sürjektif) denir. Hem bire bir hem örten olan fonksiyonlar bijektiftir ve ancak bijektif fonksiyonların iki yönlü f⁻¹ : B → A ters fonksiyonu vardır. Bire birliği kanıtlamak için f(x₁) = f(x₂) ⇒ x₁ = x₂ cebirsel çıkarımı veya kesin monotonluk kullanılır; bire bir olmadığını çürütmek içinse x₁ ≠ x₂ iken f(x₁) = f(x₂) veren tek bir somut karşı örnek yeterlidir. Yatay Doğru Testi tüm bu özellikleri görselleştirir: her y = c (c ∈ B) yatay doğrusu grafiği en fazla bir kez kesiyorsa bire bir, en az bir kez kesiyorsa örten, tam bir kez kesiyorsa bijektiftir. Bire bir veya örten olmayan f(x) = x² ve sin x gibi fonksiyonlar, tanım ve değer kümeleri daraltılarak (ör. [0, ∞) → [0, ∞) ve [−π/2, π/2] → [−1, 1]) bijektif hâle getirilir.',
        formulaLatex: [
          R`f\text{ bire bir (1-1)}\ \Longleftrightarrow\ \bigl(\forall x_1,x_2\in A,\ f(x_1)=f(x_2)\Rightarrow x_1=x_2\bigr)`,
          R`f:A\to B\text{ örten}\ \Longleftrightarrow\ \forall y\in B\ \exists x\in A:\ f(x)=y\ \Longleftrightarrow\ f(A)=B`,
          R`f\text{ kesin artan veya kesin azalan}\ \Longrightarrow\ f\text{ bire bir};\qquad f\text{ bijektif}\ \Longleftrightarrow\ \exists f^{-1}:B\to A`
        ],
        tip: 'Örtenlik, verilen değer kümesi B’ye bağlıdır! Örneğin f(x) = eˣ fonksiyonu ℝ → ℝ olarak örten değildir, ancak ℝ → (0, ∞) olarak tanımlandığında bijektiftir.',
        guide: guide(
          'Bire bir, örten ve bijektif olma şartlarını cebirsel kanıt, karşı örnek, yatay doğru testi ve küme kısıtlamasıyla doğrulamak.',
          [
            gs(
              'Bire birliği kanıtla ya da tek bir karşı örnekle çürüt',
              'Bire bir kanıtında f(x₁) = f(x₂) varsayıp cebirsel adımlarla x₁ = x₂ çıkar; çürütmek içinse f(1) = f(−1) = 1 gibi tek bir x₁ ≠ x₂ çifti göstermek kanıtı bitirir.',
              R`f(x)=x^2\ (\mathbb{R}\text{ üzerinde}):\quad -1\ne 1\ \text{ama}\ f(-1)=1=f(1)\ \Longrightarrow\ \text{bire bir değil}`
            ),
            gs(
              'Kesin monotonluğu hızlı bire bir kanıt aracı olarak kullan',
              'Bir aralıkta f kesin artansa x₁ < x₂ ⇒ f(x₁) < f(x₂) olduğundan x₁ ≠ x₂ ⇒ f(x₁) ≠ f(x₂) zorunludur. (Türev modülünde f′(x) > 0 veya f′(x) < 0 bunu anında verir.)',
              R`x_1<x_2\Rightarrow f(x_1)<f(x_2)\ \Longrightarrow\ f\text{ bire bir}`
            ),
            gs(
              'Örtenlik için y = f(x) denkleminden x ∈ A üret (B’yi kontrol et!)',
              'Keyfi y ∈ B seçip x = g(y) çöz; elde edilen x’in gerçekten A tanım kümesine düştüğünü ve f(g(y)) = y verdiğini göster. Değer kümesi B’de ulaşılamayan tek bir y₀ varsa örten değildir.',
              R`f:\mathbb{R}\to\mathbb{R},\ f(x)=x^2:\quad y=-1\in\mathbb{R}\text{ için }\nexists x\in\mathbb{R}\ (x^2=-1)\ \Longrightarrow\ \text{örten değil}`
            ),
            gs(
              'Yatay Doğru Testiyle esas dal kısıtlamalarını kur',
              'Grafiği kesen yatay doğruların kesişim sayısı bire birliği (≤ 1) ve örtenliği (≥ 1) söyler. Ters kurmak için grafiğin tek parça kesin monoton bir dalını seç ve değer kümesini o dalın görüntüsüne daralt.',
              R`x^2:[0,\infty)\to[0,\infty)\ (\text{ters }\sqrt{x});\qquad \sin x:\left[-\frac{\pi}{2},\frac{\pi}{2}\right]\to[-1,1]\ (\text{ters }\arcsin x)`
            )
          ],
          {
            question: 'f : ℝ → ℝ, f(x) = x³ − x fonksiyonu bire bir midir? Bir karşı örnekle gerekçelendir.',
            answer: 'Hayır, bire bir değildir. Örneğin x₁ = 0 ≠ 1 = x₂ olduğu hâlde f(0) = 0 ve f(1) = 1 − 1 = 0’dır (y = 0 yatay doğrusu grafiği −1, 0, 1 noktalarında üç kez keser).',
            latex: R`f(x)=x(x-1)(x+1)\ \Longrightarrow\ f(-1)=f(0)=f(1)=0\ \Longrightarrow\ \text{bire bir değil}`
          }
        ),
        deepDive: deep(
          [
            'Düşey Doğru Testi bir eğrinin fonksiyon olup olmadığını (her x için en fazla bir y), Yatay Doğru Testi ise bir fonksiyonun terslenebilirliğini (her y ∈ B için tam bir x) sınar. Eğer bir yatay doğru grafiği iki farklı (x₁, c) ve (x₂, c) noktasında kesiyorsa, ters eşleme c değerine hem x₁ hem x₂ atamak zorunda kalır ve fonksiyon olma şartını bozar; yatay doğru grafiği hiç kesmiyorsa o c değeri ters fonksiyonun tanım kümesinde boşta kalır.',
            'Kesin monotonluğun bire birliği gerektirmesi çok temizdir: x₁ ≠ x₂ ise reel sayıların üçleme aksiyomu gereği ya x₁ < x₂ ya x₂ < x₁ olur; kesin artan bir f ilk durumda f(x₁) < f(x₂), ikinci durumda f(x₂) < f(x₁) verir, dolayısıyla her hâlükârda f(x₁) ≠ f(x₂) çıkar. Ancak dikkat: bunun tersi süreksiz veya kopuk tanım kümelerinde doğru değildir! Örneğin f(x) = 1/x fonksiyonu ℝ ∖ {0} üzerinde bire birdir ama ℝ ∖ {0} üzerinde kesin azalan değildir (çünkü −1 < 1 iken f(−1) = −1 < 1 = f(1) olur).',
            'Ters trigonometrik fonksiyonların (arcsin, arccos, arctan) neden tam olarak [−π/2, π/2], [0, π] ve (−π/2, π/2) aralıklarına kısıtlandığı bu bölümle tam yerine oturur: bu aralıklar her bir trigonometrik fonksiyonun tüm görüntü kümesini tek bir kesin monoton dalda taradığı, orijine en yakın standart bijeksiyon bölgeleridir.'
          ],
          'Bir fonksiyonun tersinin var olup olmadığını kanıtlarken, cebirsel bire bir/örten ispatı yazarken veya parabol/trigonometrik fonksiyonlara ters tanımlamak için aralık kısıtlarken.',
          [
            'Bire bir (injektif): f(x₁) = f(x₂) ⇒ x₁ = x₂ (yatay doğru grafiği en fazla 1 kez keser).',
            'Örten (sürjektif): ∀y ∈ B ∃x ∈ A : f(x) = y, yani R_f = B (yatay doğru en az 1 kez keser).',
            'Bijektif = bire bir + örten ⇔ iki yönlü f⁻¹ : B → A ters fonksiyonu vardır.',
            'Kesin monoton ⇒ bire bir (fakat kopuk kümede bire bir ⇏ tüm kümede monoton).',
            'Kısıtlamayla bijeksiyon: x² için [0, ∞) → [0, ∞), sin x için [−π/2, π/2] → [−1, 1].'
          ],
          'f : ℝ ∖ {1} → ℝ ∖ {2}, f(x) = (2x + 3)/(x − 1) fonksiyonunun bijektif olduğunu cebirsel olarak kanıtla; ardından g(x) = x² − 4x + 5 fonksiyonunu bijektif yapan bir kısıtlama kurup tersini yaz.',
          [
            step(
              'f’nin bire birliği: x₁, x₂ ∈ ℝ ∖ {1} için f(x₁) = f(x₂) varsayıp içler-dışlar çarpımıyla x₁ = x₂ sonucunu elde et.',
              R`\frac{2x_1+3}{x_1-1}=\frac{2x_2+3}{x_2-1}\ \Longleftrightarrow\ 2x_1x_2-2x_1+3x_2-3=2x_1x_2-2x_2+3x_1-3\ \Longleftrightarrow\ 5x_2=5x_1\ \Longleftrightarrow\ x_1=x_2`
            ),
            step(
              'f’nin örtenliği: keyfi y ∈ ℝ ∖ {2} için f(x) = y denklemini çöz ve elde edilen x’in D_f = ℝ ∖ {1} içinde kaldığını doğrula.',
              R`x=\frac{y+3}{y-2}\quad (y\ne 2);\qquad \frac{y+3}{y-2}=1\Rightarrow 3=-2\ (\text{imkânsız})\ \Longrightarrow\ x\in\mathbb{R}\setminus\{1\}\ \text{ve}\ f(x)=y`
            ),
            step(
              'g(x) = x² − 4x + 5 = (x − 2)² + 1 parabolünün tepe noktası (2, 1)’dir; sağ dal [2, ∞) üzerinde kesin artan ve görüntüsü [1, ∞) olduğundan g : [2, ∞) → [1, ∞) bijektiftir.',
              R`g(x)=(x-2)^2+1:\quad [2,\infty)\to[1,\infty)\ \text{kesin artan ve örten (bijektif)}`
            ),
            step(
              'x ≥ 2 olduğundan karekök alırken pozitif dal seçilir; değişken adları değiştirilerek g⁻¹ yazılır.',
              R`y=(x-2)^2+1\ (x\ge 2)\ \Longleftrightarrow\ x=2+\sqrt{y-1}\ \Longrightarrow\ g^{-1}(x)=2+\sqrt{x-1}\quad (x\ge 1)`
            )
          ],
          'Örtenliği hiç sınamadan yalnız bire birliği gösterip fonksiyonu “bijektif” ilan etmek ya da f(x) = x² − 4x + 5 için x ≤ 2 kısıtlaması seçilmişken tersinde +√(x − 1) işareti almak.'
        )
      },

      {
        title: 'Polinom, rasyonel ve özel fonksiyonlar: tam değer ve işaret',
        body: 'n. dereceden bir polinom P(x) = aₙxⁿ + … + a₁x + a₀ (aₙ ≠ 0) tüm ℝ üzerinde tanımlı ve süreklidir; x → ±∞ uç davranışını baş terim aₙxⁿ (çift derecede aynı yön, tek derecede zıt yönler), x eksenini kesme biçimini ise kök katlılığı (x − r)ᵐ belirler (tek m ekseni keser, çift m eksene teğet dokunup döner). Rasyonel R(x) = P(x)/Q(x) fonksiyonlarında payda sıfırları dışlanır ve ortak çarpan sadeleşmesi delik ile düşey asimptotu (kutbu) ayırır. Limit ve süreklilik sınavlarının vazgeçilmez özel fonksiyonları ise tam değer ⌊x⌋ (n ≤ x < n + 1 ⇔ ⌊x⌋ = n, her tam sayıda 1 birimlik sıçrama yapar), tavan ⌈x⌉ (n − 1 < x ≤ n ⇔ ⌈x⌉ = n), kesirli kısım {x} = x − ⌊x⌋ ∈ [0, 1) ve işaret fonksiyonu sgn(x) = x/|x| (x ≠ 0), sgn(0) = 0’dır. Bu özel fonksiyonlar mutlaka parçalı biçime açılarak incelenir.',
        formulaLatex: [
          R`P(x)=a_nx^n+\cdots+a_0\ (a_n\ne 0):\quad (x-r)^m\ \text{tek }m\Rightarrow\text{keser},\ \text{çift }m\Rightarrow\text{teğet döner}`,
          R`\lfloor x\rfloor=n\ \Longleftrightarrow\ n\le x<n+1\ (n\in\mathbb{Z}),\qquad x-1<\lfloor x\rfloor\le x,\qquad \{x\}=x-\lfloor x\rfloor\in[0,1)`,
          R`\lceil x\rceil=n\ \Longleftrightarrow\ n-1<x\le n,\qquad \operatorname{sgn}(x)=\begin{cases}1, & x>0\\ 0, & x=0\\ -1, & x<0\end{cases}=\frac{x}{|x|}\ (x\ne 0)`
        ],
        tip: 'Negatif sayılarda tam değer sola (küçük tam sayıya) yuvarlanır: ⌊−2,3⌋ = −3’tür, −2 DEĞİL! Ayrıca {−2,3} = −2,3 − (−3) = 0,7 ≥ 0 olduğunu daima hatırla.',
        guide: guide(
          'Polinom uç–katlılık davranışını, rasyonel kutup/delik ayrımını ve ⌊x⌋, ⌈x⌉, {x}, sgn(x) özel fonksiyonlarını parçalı biçimde kurmak.',
          [
            gs(
              'Polinomun uç davranışını ve kök katlılığını oku',
              'x → ±∞ davranışında yalnızca baş terim aₙxⁿ belirleyicidir. Kök x = r için (x − r)ᵐ çarpanının üssü m tekse grafik ekseni geçer (işaret değişir), çiftse eksene dokunup aynı tarafa döner.',
              R`P(x)=-(x+1)^2(x-3):\quad x\to+\infty\Rightarrow -\infty,\ x\to-\infty\Rightarrow +\infty;\ x=-1\text{ teğet},\ x=3\text{ keser}`
            ),
            gs(
              'Rasyonel fonksiyonda ortak çarpanla delik/kutup ayrımı yap',
              'P(x)/Q(x) ifadesini çarpanlara ayır; paydadan tamamen sadeleşen (x − a) delik, paydada kalan (x − b) düşey asimptot (kutup) üretir.',
              R`R(x)=\frac{P(x)}{Q(x)}=\frac{(x-a)^k P_1(x)}{(x-a)^j Q_1(x)}:\quad k\ge j\Rightarrow\text{delik},\quad k<j\Rightarrow\text{kutup (DA)}`
            ),
            gs(
              '⌊u(x)⌋ ve ⌈u(x)⌉ ifadelerini tam sayı aralıklarına bölerek parçalı yaz',
              '⌊u(x)⌋ = n ⇔ n ≤ u(x) < n + 1 eşitsizliğini her tam sayı n için x’e göre çöz. Tam değer her n tam sayısında soldan n − 1’e, sağdan n’ye yaklaşarak sıçrama süreksizliği yapar.',
              R`\lfloor x+k\rfloor=\lfloor x\rfloor+k\ (k\in\mathbb{Z}),\qquad \lim_{x\to n^-}\lfloor x\rfloor=n-1\ne n=\lim_{x\to n^+}\lfloor x\rfloor`
            ),
            gs(
              'sgn(u(x)) fonksiyonunu u(x) işaretine göre 3 parçaya ayır',
              'u(x) > 0 iken +1, u(x) = 0 iken 0, u(x) < 0 iken −1 yaz; özellikle x = |x|·sgn(x) ve |x| = x·sgn(x) özdeşliklerini limit ve süreklilikte doğrudan kullan.',
              R`|u|=u\cdot\operatorname{sgn}(u),\qquad u=|u|\cdot\operatorname{sgn}(u)\quad (\forall u\in\mathbb{R})`
            )
          ],
          {
            question: '⌊x − 1/2⌋ = 2 denklemini sağlayan tüm reel x değerlerinin aralığı nedir?',
            answer: '⌊u⌋ = 2 ⇔ 2 ≤ u < 3 kuralıyla 2 ≤ x − 1/2 < 3 yazılır; her tarafa 1/2 eklenince 5/2 ≤ x < 7/2 yani [5/2, 7/2) aralığı bulunur.',
            latex: R`\left\lfloor x-\frac{1}{2}\right\rfloor=2\ \Longleftrightarrow\ 2\le x-\frac{1}{2}<3\ \Longleftrightarrow\ x\in\left[\frac{5}{2},\frac{7}{2}\right)`
          }
        ),
        deepDive: deep(
          [
            'Tam değer ⌊x⌋ (bazı Türkçe kaynaklarda ⟦x⟧ ile gösterilir) ve işaret sgn(x) fonksiyonları, YTÜ MAT1001’in 1. vizesinde öğrencilerin limit ve süreklilik kavrayışını ölçmek için en çok seçilen özel fonksiyonlardır. Nedeni basittir: ⌊x⌋ tüm tam sayılarda, sgn(x) ise x = 0’da tek taraflı limitleri farklı olan basamak (sıçrama) fonksiyonlarıdır; üstelik bu parçaları x veya (x − 2) gibi sıfırlanan bir çarpanla çarptığında sıçrama yok olup sürekli bir fonksiyon bile doğabilir!',
            'Tam değerin temel eşitsizliği x − 1 < ⌊x⌋ ≤ x, hem kesirli kısım {x} = x − ⌊x⌋ ∈ [0, 1) tanımını hem de sonsuzda limit sıkıştırmalarını (örneğin ⌊x⌋/x → 1) tek satırda verir: x > 0 için (x − 1)/x < ⌊x⌋/x ≤ 1 yazıldığında Sıkıştırma Teoremi anında 1 sonucunu üretir. Ayrıca ⌊x + k⌋ = ⌊x⌋ + k özelliği yalnız k ∈ ℤ tam sayıları için geçerlidir; ⌊2x⌋ ≠ 2⌊x⌋ (ör. x = 0,6 için ⌊1,2⌋ = 1 ≠ 2·0 = 0) ve ⌊−x⌋ = −⌊x⌋ yalnızca x ∈ ℤ iken doğrudur (x ∉ ℤ için ⌊−x⌋ = −⌊x⌋ − 1)!',
            'Polinom ve rasyonel fonksiyonlarda ise kök katlılığı ile işaret tablosu birbiriyle bire bir örtüşür: P(x) = aₙ∏(x − r_i)^{m_i} biçiminde çift m_i üslü köklerde P(x) işaret değiştirmediği için grafik x eksenine dokunur ama karşı tarafa geçmez; bu durum türev modülünde yerel ekstremumun da tam o r_i kökünde oluştuğunu haber verir.'
          ],
          'Polinom grafiği taslağı çizerken, ⌊u(x)⌋ veya sgn(u(x)) içeren denklemleri/fonksiyonları parçalı hâle getirirken ve tek taraflı limit hazırlığı yaparken.',
          [
            'Polinom katlılığı: (x − r)ᵐ tek m ⇒ ekseni keser; çift m ⇒ eksene teğet dokunup döner.',
            '⌊x⌋ (tam değer): x’ten küçük veya eşit en büyük tam sayı; n ≤ x < n + 1 ⇔ ⌊x⌋ = n.',
            '⌈x⌉ (tavan): x’ten büyük veya eşit en küçük tam sayı; n − 1 < x ≤ n ⇔ ⌈x⌉ = n.',
            '{x} = x − ⌊x⌋ (kesirli kısım): daima [0, 1) içinde, 1 periyotlu testere dişi grafiği.',
            'sgn(x): x > 0 için +1, x = 0 için 0, x < 0 için −1; x ≠ 0 iken x/|x| = |x|/x.'
          ],
          '⌊−3,2⌋, ⌈−3,2⌉, {−3,2} değerlerini hesapla; f(x) = x·sgn(x − 2) fonksiyonunu ve [0, 1] aralığında g(x) = ⌊2x − 1⌋ fonksiyonunu parçalı biçimde yaz.',
          [
            step(
              '−4 ≤ −3,2 < −3 eşitsizliğinden tam değer, tavan ve kesirli kısmı dikkatli biçimde oku ({x} ≥ 0 olmalı!).',
              R`\lfloor -3{,}2\rfloor=-4,\qquad \lceil -3{,}2\rceil=-3,\qquad \{-3{,}2\}=-3{,}2-(-4)=0{,}8\in[0,1)`
            ),
            step(
              'f(x) = x·sgn(x − 2) için x − 2’nin işaretine göre x < 2, x = 2 ve x > 2 olmak üzere üç dal yaz.',
              R`f(x)=x\operatorname{sgn}(x-2)=\begin{cases}-x, & x<2\\ 0, & x=2\\ x, & x>2\end{cases}`
            ),
            step(
              'g(x) = ⌊2x − 1⌋ için x ∈ [0, 1] iken iç ifade u = 2x − 1 ∈ [−1, 1] değerlerini alır; u’yu tam sayı aralıklarına böl.',
              R`-1\le 2x-1<0\iff 0\le x<\frac{1}{2},\qquad 0\le 2x-1<1\iff \frac{1}{2}\le x<1,\qquad 2x-1=1\iff x=1`
            ),
            step(
              'Her alt aralıkta g(x)’in sabit tam değerini yerleştir ve uç noktaları (x = 0, 1/2, 1) kontrol et.',
              R`g(x)=\lfloor 2x-1\rfloor=\begin{cases}-1, & 0\le x<\frac{1}{2}\\ 0, & \frac{1}{2}\le x<1\\ 1, & x=1\end{cases}`
            )
          ],
          '⌊−3,2⌋ = −3 yazıp tam değeri sıfıra doğru kesmek veya ⌊2x⌋ = 2⌊x⌋ gibi geçersiz bir doğrusallık kuralı uydurmak.'
        )
      }
    ]
  };

  const extraChecklistByModule = {
    numbers: [
      'Birden fazla mutlak değer içeren eşitsizlikleri kritik nokta ayrımıyla çözüyorum.',
      'Bir kümenin sup/inf değerlerini ε-karakterizasyonuyla kanıtlayıp max/min farkını ayırıyorum.',
      'Üçgen ve ters üçgen eşitsizliklerini cebirsel kanıt ve üst sınır kurmada kullanıyorum.',
      'Euler biçimiyle zⁿ = w denkleminin tüm n kökünü ve karmaşık düzlemdeki geometrik yerleri buluyorum.'
    ],
    sequences: [
      'Dizi limitini ε–N tanımıyla kanıtlıyor, yakınsaklık ⇒ sınırlılık ilişkisini karşı örnekleriyle ayırıyorum.',
      'Sürekli Fonksiyon Teoremi, sürekli uzantı ve Dizilerde Oran Testini doğru koşullarla uyguluyorum.',
      'Bolzano–Weierstrass Teoremini ve Cauchy ölçütünü yakınsaklık/ıraksaklık kanıtlarında kullanıyorum.'
    ],
    functions: [
      'Görüntü kümesini kare tamamlama veya x = g(y) çözümüyle sistematik olarak bulup fonksiyon sınırlılığını inceliyorum.',
      'Her fonksiyonu simetrik tanım kümesinde çift + tek parçalarına ayırıyor, grafik dönüşümlerini doğru sırayla uyguluyorum.',
      'Bire bir, örten ve bijektif kavramlarını cebirsel kanıt ve yatay doğru testiyle doğruluyorum.',
      'Polinom katlılığı, rasyonel delik/asimptot ayrımı, tam değer ⌊x⌋ ve işaret sgn(x) fonksiyonlarını parçalı biçime açıyorum.'
    ]
  };

  for (const mod of content.modules) {
    const upgrades = upgradesByModule[mod.id];
    if (upgrades && Array.isArray(mod.sections)) {
      for (const sec of mod.sections) {
        const patch = upgrades[sec.title];
        if (patch) Object.assign(sec, patch);
      }
    }
    const additions = additionsByModule[mod.id];
    if (Array.isArray(additions) && Array.isArray(mod.sections)) {
      for (const extra of additions) {
        if (!mod.sections.some((s) => s.title === extra.title)) {
          mod.sections.push(extra);
        }
      }
    }
    const extraChecklist = extraChecklistByModule[mod.id];
    if (Array.isArray(extraChecklist)) {
      if (!Array.isArray(mod.checklist)) mod.checklist = [];
      for (const item of extraChecklist) {
        if (!mod.checklist.includes(item)) mod.checklist.push(item);
      }
    }
  }
})();
