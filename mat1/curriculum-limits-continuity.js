/* YTÜ MAT1001 Modül 4 (limits) ve Modül 5 (continuity) müfredat yükseltmeleri ve yeni alt konular.
 * content.js ve detailed-explanations.js dosyalarından sonra çalışarak window.MAT1_CONTENT üzerinde yama uygular. */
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
    limits: {
      'Limit ile nokta değeri farklıdır': {
        body: 'x → a limiti, x değişkeni a sayısına 0 < |x − a| < δ delikli komşuluğu içinde yaklaşırken f(x) değerlerinin tek bir sonlu L ∈ ℝ sayısına yönelip yönelmediğini sorar; x = a noktasının kendisi asla incelemeye girmez. Bu nedenle f(a) tanımsız olsa ya da L’den bambaşka bir değer alsa bile iki taraflı limit yine L olabilir. İki taraflı sonlu limitin varlığı, tam olarak sol limit lim[x→a⁻] f(x) ile sağ limit lim[x→a⁺] f(x) değerlerinin ikisinin de sonlu olup aynı L sayısına eşit olmasına denktir. Ayrıca sonlu bir L limitine sahip fonksiyon, a’nın yeterince küçük bir delikli komşuluğunda yerel olarak sınırlıdır ve L ≠ 0 iken işaretini korur (L > 0 ise yakın çevrede f(x) > 0, L < 0 ise f(x) < 0). Mutlak değer içeren |x − a|/(x − a) ile tam değer fonksiyonu ⌊x⌋, tek taraflı sıçrama yaratan iki temel sınav örneğidir.',
        formulaLatex: [
          R`\lim_{x\to a}f(x)=L\in\mathbb{R}\ \Longleftrightarrow\ \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L`,
          R`\lim_{x\to a^+}\frac{|x-a|}{x-a}=1,\qquad \lim_{x\to a^-}\frac{|x-a|}{x-a}=-1,\qquad \lim_{x\to n^-}\lfloor x\rfloor=n-1\ne n=\lim_{x\to n^+}\lfloor x\rfloor\ (n\in\mathbb{Z})`,
          R`\lim_{x\to a}f(x)=L>0\ \Longrightarrow\ \exists\,\delta>0:\ 0<|x-a|<\delta\Rightarrow f(x)>\frac{L}{2}>0`
        ],
        tip: 'Limitte x = a koymak tanım değildir; önce a’nın sol ve sağ delikli komşuluklarını ayrı değerlendir, nokta değeri f(a)’yı limite karıştırma.',
        guide: guide(
          'Delikli komşuluk yaklaşımını, sağ–sol limit eşitliğini, yerel işaret koruma özelliğini ve |x − a|/(x − a) ile ⌊x⌋ sıçramalarını hatasız analiz etmek.',
          [
            gs(
              'Nokta değerini komşuluktan ayır',
              'f(a) değerinin var olup olmaması veya kaç olduğu lim[x→a] f(x) sonucunu etkilemez; yalnızca 0 < |x − a| < δ delikli komşuluğundaki kuralı kullan.',
              R`0<|x-a|<\delta\ \text{bölgesinde }f(x)=g(x)\ \Longrightarrow\ \lim_{x\to a}f(x)=\lim_{x\to a}g(x)`
            ),
            gs(
              'Sol ve sağ limitleri ayrı yön kurallarıyla hesapla',
              'Mutlak değer, parçalı tanım veya ⌊x⌋ bulunduğunda x < a ve x > a bölgelerinde ifadenin aldığı kesin biçimi ayrı ayrı yaz.',
              R`x\in(a-\delta,a)\Rightarrow \frac{|x-a|}{x-a}=-1,\qquad x\in(a,a+\delta)\Rightarrow \frac{|x-a|}{x-a}=+1`
            ),
            gs(
              'Tam değer fonksiyonu ⌊x⌋ için tam sayı ve kesirli nokta ayrımı yap',
              'a = n ∈ ℤ tam sayısı ise (n − 1, n) aralığında ⌊x⌋ = n − 1, (n, n + 1) aralığında ⌊x⌋ = n olduğundan limit yoktur; a ∉ ℤ ise yakın çevrede ⌊x⌋ sabit kalır ve limit ⌊a⌋ olur.',
              R`n\in\mathbb{Z}:\ \lim_{x\to n^-}\lfloor x\rfloor=n-1,\quad \lim_{x\to n^+}\lfloor x\rfloor=n;\qquad a\notin\mathbb{Z}:\ \lim_{x\to a}\lfloor x\rfloor=\lfloor a\rfloor`
            ),
            gs(
              'Yerel sınırlılık ve işaret koruma sonuçlarını kullan',
              'Sonlu L ≠ 0 limiti varsa a’nın delikli bir komşuluğunda f(x) sıfırdan uzaklaşır ve L ile aynı işarette kalır; bu bilgi bölüm limitlerinde paydanın sıfır olmamasını garanti eder.',
              R`\lim_{x\to a}f(x)=L\in\mathbb{R}\ \Longrightarrow\ \exists\,\delta>0,\ M>0:\ 0<|x-a|<\delta\Rightarrow |f(x)|\le M`
            )
          ],
          {
            question: 'h(x) = 2⌊x⌋ − |x − 2|/(x − 2) fonksiyonunun x → 2 iki taraflı limiti var mıdır? Varsa kaçtır?',
            answer: 'Evet, limit 3’tür. x ∈ (1, 2) için ⌊x⌋ = 1 ve |x − 2|/(x − 2) = −1 olduğundan h(x) = 2(1) − (−1) = 3; x ∈ (2, 3) için ⌊x⌋ = 2 ve |x − 2|/(x − 2) = 1 olduğundan h(x) = 2(2) − 1 = 3. h(2) tanımsız olsa ve her iki terimin ayrı ayrı limiti olmasa da sağ ve sol limitler 3’te buluşur.',
            latex: R`\lim_{x\to 2^-}h(x)=2(1)-(-1)=3=\lim_{x\to 2^+}h(x)=2(2)-1\ \Longrightarrow\ \lim_{x\to 2}h(x)=3`
          }
        ),
        deepDive: deep(
          [
            'Limit kavramı, fonksiyonun tam x = a noktasında ne yaptığına değil, a’ya her iki yandan keyfi yakınlıktaki (ancak a’dan kesinlikle farklı) x değerlerinde nereye toplandığına bakar. Bu ayrım türevin fark oranı [f(a+h) − f(a)]/h gibi h = 0’da tanım gereği 0/0 veren ifadeleri anlamlandırabilmemizin temelidir.',
            'Yerel sınırlılık ve işaret koruma özellikleri doğrudan ε–δ tanımından gelir: L > 0 için ε = L/2 seçildiğinde 0 < |x − a| < δ koşulu |f(x) − L| < L/2, yani L/2 < f(x) < 3L/2 eşitsizliğini zorunlu kılar. Benzer biçimde herhangi bir L ∈ ℝ için ε = 1 seçimi, delikli komşulukta |f(x)| < |L| + 1 sınırlılığını verir.',
            'İnce bir sınav noktası şudur: iki fonksiyonun ayrı ayrı limiti olmasa bile toplam veya farklarının iki taraflı limiti var olabilir (örneğin 2⌊x⌋ ile −|x − 2|/(x − 2) sıçramaları x = 2’de birbirini tam dengeler). Buna karşılık f(a) değerini sonradan değiştirmek, sağ ve sol limitler farklıysa sıçramayı asla ortadan kaldırmaz.'
          ],
          'Parçalı, mutlak değerli, tam değerli (⌊x⌋) veya tek noktada delikli tanımlı fonksiyonlarda bir noktadaki yaklaşma davranışını incelerken.',
          [
            '0 < |x − a| < δ: a merkezli, a’nın kendisini dışlayan delikli komşuluk.',
            'lim[x→a] f(x) = L ⇔ lim[x→a⁻] f(x) = lim[x→a⁺] f(x) = L ∈ ℝ.',
            'Yerel işaret koruma: L > 0 (veya L < 0) ise a’nın delikli bir çevresinde f(x) > 0 (veya f(x) < 0).',
            '⌊x⌋ tam değer fonksiyonu her tam sayı n ∈ ℤ’de 1 birimlik sıçrama yapar, tam sayı dışındaki her noktada yerel sabittir.',
            'Tek bir noktadaki f(a) değerinin değişmesi veya tanımsız olması iki taraflı limiti değiştirmez.'
          ],
          'f(x) = ⌊x⌋ + |x − 2|/(x − 2) fonksiyonunun x → 2⁻, x → 2⁺ ve x → 2 limitlerini incele.',
          [
            p('Önce x = 2 noktasının durumunu ayır: payda x − 2 = 0 olduğundan f(2) tanımsızdır, ancak bu tek başına limitin yokluğunu kanıtlamaz.', R`2\notin D_f,\qquad \text{limit için }0<|x-2|<1\text{ bölgesi incelenir}`),
            p('Soldan yaklaşırken x ∈ (1, 2) aralığındadır: bu aralıkta ⌊x⌋ = 1 ve x − 2 < 0 olduğundan |x − 2| = −(x − 2) açılır.', R`\lim_{x\to 2^-}f(x)=\lim_{x\to 2^-}\left(1+\frac{-(x-2)}{x-2}\right)=\lim_{x\to 2^-}(1-1)=0`),
            p('Sağdan yaklaşırken x ∈ (2, 3) aralığındadır: bu aralıkta ⌊x⌋ = 2 ve x − 2 > 0 olduğundan |x − 2| = x − 2 açılır.', R`\lim_{x\to 2^+}f(x)=\lim_{x\to 2^+}\left(2+\frac{x-2}{x-2}\right)=\lim_{x\to 2^+}(2+1)=3`),
            p('Sol limit 0 ile sağ limit 3 farklı olduğundan x → 2 iki taraflı limiti yoktur (f(2)’ye herhangi bir sayı atamak da sonucu değiştirmez).', R`\lim_{x\to 2^-}f(x)=0\ne 3=\lim_{x\to 2^+}f(x)\ \Longrightarrow\ \lim_{x\to 2}f(x)\text{ yoktur}`)
          ],
          'f(a) tanımsız çıkınca doğrudan “limit yoktur” demek ya da ⌊x⌋ ifadesinde x → 2⁻ iken ⌊2⌋ = 2 yazarak sol limiti 1 birim büyük bulmak.'
        )
      },

      'Belirsizlikte cebirsel sadeleştirme': {
        body: 'Doğrudan yerine koyma 0/0 verdiğinde bu ne 0 ne 1 ne de “limit yoktur” anlamına gelir; sıfıra giden iki niceliğin oranı gerçekte 0 (x²/x), herhangi bir c sabiti (cx/x) veya ±∞ (x/x²) olabilir. Bu yüzden 0/0 bir belirsizliktir ve pay ile paydada gizlenen ortak sıfır çarpanı (x − a) cebirsel olarak açığa çıkarılmalıdır. Polinomlarda Çarpan Teoremi gereği P(a) = 0 ⇔ (x − a) | P(x) olduğundan kare farkı, küp farkı/toplamı (a³ ± b³) veya polinom bölmesi uygulanır; kareköklü farklarda kare eşleniği, küpköklü farklarda küp eşleniği (a − b = (a³ − b³)/(a² + ab + b²)), bileşik kesirlerde ortak payda kullanılır. YTÜ sınavlarının altın kuralı şudur: lim[x→a] f(x)/g(x) = L sonlu ve lim[x→a] g(x) = 0 ise, çarpım limit kuralıyla zorunlu olarak lim[x→a] f(x) = L · 0 = 0 elde edilir; bilinmeyen parametre soruları bu koşulla çözülür.',
        formulaLatex: [
          R`a^3-b^3=(a-b)(a^2+ab+b^2),\qquad a^3+b^3=(a+b)(a^2-ab+b^2)`,
          R`\sqrt{A}-\sqrt{B}=\frac{A-B}{\sqrt{A}+\sqrt{B}},\qquad \sqrt[3]{A}-\sqrt[3]{B}=\frac{A-B}{\sqrt[3]{A^2}+\sqrt[3]{AB}+\sqrt[3]{B^2}}`,
          R`\lim_{x\to a}\frac{f(x)}{g(x)}=L\in\mathbb{R}\ \text{ve}\ \lim_{x\to a}g(x)=0\ \Longrightarrow\ \lim_{x\to a}f(x)=\lim_{x\to a}\left(\frac{f(x)}{g(x)}\cdot g(x)\right)=L\cdot 0=0`
        ],
        tip: 'Sonlu bir bölüm limitinde payda sıfıra gidiyorsa pay da zorunlu olarak sıfıra gitmelidir; önce bu denklemden bir parametreyi ele, sonra ortak çarpanı sadeleştir.',
        guide: guide(
          'Polinom bölmesi, karekök/küpkök eşleniği, ortak payda ve “payda sıfırsa pay da sıfır” kuralıyla 0/0 belirsizliklerini L’Hôpital olmadan çözmek.',
          [
            gs(
              'Önce yerine koyup belirsizlik tipini doğrula',
              'Pay ve paydanın limitlerini ayrı kontrol et: yalnız ikisi de 0 ise 0/0 belirsizliği vardır. Pay ≠ 0, payda = 0 ise sadeleştirme değil ±∞ işaret incelemesi yapılır.',
              R`P(a)=0\ \Longleftrightarrow\ (x-a)\mid P(x)`
            ),
            gs(
              'İfadenin yapısına uygun cebirsel aracı seç',
              'Polinomlarda küp farkı/toplamı veya (x − a) ile bölme; √A − √B için √A + √B; ∛A − ∛B için ∛(A²) + ∛(AB) + ∛(B²); kesir farkında ortak payda kullan.',
              R`\frac{\frac{1}{x}-\frac{1}{a}}{x-a}=\frac{a-x}{ax(x-a)}=-\frac{1}{ax}\ \xrightarrow{x\to a}\ -\frac{1}{a^2}`
            ),
            gs(
              'Delikli komşulukta ortak (x − a) çarpanını sadeleştir',
              'Limit tanımında x ≠ a olduğundan (x − a)/(x − a) = 1 sadeleştirmesi geçerlidir. Payda limiti sıfırdan farklı olunca bölüm limit kuralını uygula.',
              R`\frac{x^3-a^3}{x-a}=x^2+ax+a^2\ (x\ne a)\ \Longrightarrow\ \lim_{x\to a}\frac{x^3-a^3}{x-a}=3a^2`
            ),
            gs(
              'Parametreli 0/0 sorularında iki adımlı strateji uygula',
              'Payda x = a’da sıfır ve limit sonlu L ise önce lim[x→a] pay = 0 yazıp bir bilinmeyeni diğerinin cinsinden çek; yerine koyunca (x − a) çarpanı kendiliğinden belirir ve limit L’ye eşitlenir.',
              R`\lim_{x\to a}\frac{f(x)}{g(x)}=L\in\mathbb{R},\ g(a)=0\ \Longrightarrow\ f(a)=0\ \text{ve sadeleşen limit}=L`
            )
          ],
          {
            question: 'lim[x→8] (∛x − 2)/(x − 8) limitini küpkök eşleniğiyle hesapla.',
            answer: 'Payda x − 8 = (∛x)³ − 2³ = (∛x − 2)(∛(x²) + 2∛x + 4) biçiminde açılır. x ≠ 8 için ∛x − 2 sadeleşince 1/(∛(x²) + 2∛x + 4) kalır; x → 8 iken limit 1/(4 + 4 + 4) = 1/12 olur.',
            latex: R`\lim_{x\to 8}\frac{\sqrt[3]{x}-2}{x-8}=\lim_{x\to 8}\frac{\sqrt[3]{x}-2}{(\sqrt[3]{x}-2)(\sqrt[3]{x^2}+2\sqrt[3]{x}+4)}=\frac{1}{4+4+4}=\frac{1}{12}`
          }
        ),
        deepDive: deep(
          [
            '0/0 biçimine “belirsiz” denmesinin nedeni, tek başına pay ve paydanın 0’a yaklaşmasının bölümün kaderini belirlememesidir. İki nicelik sıfıra farklı hızlarla yaklaşabilir: örneğin x → 0 iken x²/x = x → 0, 7x/x = 7 → 7 ve x/x² = 1/x → ±∞ olur. Cebirsel sadeleştirme, ortak sıfır hızını ayıklayıp gerçek oranı açığa çıkarır.',
            'Parametre bulma kuralının kanıtı tek satırdır: lim[x→a] f(x)/g(x) = L ∈ ℝ ve lim[x→a] g(x) = 0 biliniyorsa, x ≠ a çevresinde f(x) = [f(x)/g(x)] · g(x) özdeşliğine çarpım limit kuralı uygulanır ve lim[x→a] f(x) = L · 0 = 0 bulunur. Bu gereklilik koşulu olmadan pay ≠ 0, payda → 0 olacağından kesir sonlu L’ye asla yaklaşamazdı.',
            'Köklü belirsizliklerde tek eşlenik yetmeyebilir: payda karekök, paydada küpkök varsa hem payın hem paydanın kendi eşleniğiyle aynı anda genişletmek ya da t = ⁶√x değişken dönüşümü yapmak (her iki kökü de tam kuvvete çevirmek) işlemi çok hızlandırır ve işaret hatasını önler.'
          ],
          'L’Hôpital öncesi 0/0 polinom, köklü (karekök/küpkök), bileşik kesir ve bilinmeyen a, b parametreli limit sorularında.',
          [
            '0/0 belirsizliği: tek başına sonuç vermez; ortak sıfır çarpanı (x − a) ayıklanmalıdır.',
            'Küp özdeşlikleri: a³ ∓ b³ = (a ∓ b)(a² ± ab + b²) hem polinom hem küpkök eşleniği için kullanılır.',
            'Değişken dönüşümü: aynı kesirde √x ve ∛x birlikteyse t = ⁶√x dönüşümü tüm kökleri polinoma çevirir.',
            'Gerekli koşul: lim[x→a] f(x)/g(x) = L ∈ ℝ ve lim[x→a] g(x) = 0 ⇒ lim[x→a] f(x) = 0.'
          ],
          'lim[x→2] (ax² + bx − 6)/(x³ − 8) = 5/12 eşitliğini sağlayan a ve b reel sayılarını bul.',
          [
            p('Payda x → 2 iken 2³ − 8 = 0 olur. Limit 5/12 sonlu bir sayı olduğuna göre payın limiti de zorunlu olarak 0 olmalıdır.', R`\lim_{x\to 2}(ax^2+bx-6)=4a+2b-6=0\ \Longrightarrow\ b=3-2a`),
            p('Bulunan b = 3 − 2a ifadesini payda yerine yaz ve gruplayarak ortak (x − 2) çarpanını açığa çıkar.', R`ax^2+(3-2a)x-6=ax(x-2)+3(x-2)=(x-2)(ax+3)`),
            p('Paydayı küp farkıyla x³ − 8 = (x − 2)(x² + 2x + 4) biçiminde çarpanlarına ayır ve x ≠ 2 için (x − 2) çarpanını sadeleştir.', R`\lim_{x\to 2}\frac{(x-2)(ax+3)}{(x-2)(x^2+2x+4)}=\lim_{x\to 2}\frac{ax+3}{x^2+2x+4}=\frac{2a+3}{4+4+4}=\frac{2a+3}{12}`),
            p('Sadeleşmiş limiti 5/12’ye eşitleyip a’yı, ardından b = 3 − 2a bağıntısından b’yi bul.', R`\frac{2a+3}{12}=\frac{5}{12}\ \Longrightarrow\ 2a+3=5\ \Longrightarrow\ a=1,\qquad b=3-2(1)=1`)
          ],
          'Payda sıfır olduğunda yalnız 4a + 2b − 6 = 0 yazıp ikinci denklem bulamamak ya da toplam hâlindeki terimleri ortak çarpan almadan sadeleştirmeye çalışmak.'
        )
      },

      'Sıkıştırma ve temel trigonometrik limit': {
        body: 'Sıkıştırma (Sandviç) Teoremi şunu söyler: a’nın bir delikli komşuluğunda (0 < |x − a| < r) daima g(x) ≤ f(x) ≤ h(x) sağlanıyor ve lim[x→a] g(x) = lim[x→a] h(x) = L ∈ ℝ ise, arada kalan f’nin limiti de zorunlu olarak L’dir. Teorem özellikle x² sin(1/x) gibi hızlı salınımlı ifadelerde mutlak değer eşitsizliğiyle uygulanır. Kalkülüsün temel direği lim[u→0] (sin u)/u = 1 ise birim çemberdeki alan eşitsizliğinin Sıkıştırma Teoremiyle birleşiminden kanıtlanır: 0 < u < π/2 (radyan!) için iç üçgen alanı (sin u)/2 < daire dilimi alanı u/2 < dış dik üçgen alanı (tan u)/2 eşitsizliği cos u < (sin u)/u < 1 zincirini üretir. Hem cos u hem (sin u)/u çift fonksiyon olduğundan eşitsizlik 0 < |u| < π/2 için de geçerlidir; u → 0 iken cos u → 1 olduğundan (sin u)/u → 1 kanıtlanır.',
        formulaLatex: [
          R`g(x)\le f(x)\le h(x)\ (0<|x-a|<r)\ \text{ve}\ \lim_{x\to a}g(x)=\lim_{x\to a}h(x)=L\ \Longrightarrow\ \lim_{x\to a}f(x)=L`,
          R`0<u<\frac{\pi}{2}:\ \frac{\sin u}{2}<\frac{u}{2}<\frac{\tan u}{2}\ \Longrightarrow\ \cos u<\frac{\sin u}{u}<1\ \ (0<|u|<\tfrac{\pi}{2})\ \Longrightarrow\ \lim_{u\to 0}\frac{\sin u}{u}=1`,
          R`-x^2\le x^2\sin\!\left(\frac{1}{x}\right)\le x^2\ (x\ne 0)\ \Longrightarrow\ \lim_{x\to 0}x^2\sin\!\left(\frac{1}{x}\right)=0`
        ],
        tip: 'sin(u)/u → 1 kalıbı yalnızca u → 0 ve açı radyan cinsinden iken geçerlidir; u → ∞ durumunda sonuç 0, derece cinsinden ise π/180 çıkar.',
        guide: guide(
          'Sıkıştırma Teoreminin delikli komşuluk hipotezlerini, sin(u)/u → 1 birim çember alan kanıtını ve salınımlı limitleri eksiksiz kurmak.',
          [
            gs(
              'Salınımlı ifadeyi iki taraflı eşitsizlikle sınırla',
              '−1 ≤ sin(·) ≤ 1 veya −1 ≤ cos(·) ≤ 1 gerçeğini yaz; sıfıra giden çarpanı her iki tarafa negatif olma ihtimaline karşı mutlak değerle |g(x)| çarp.',
              R`|\sin(1/x)|\le 1\ \Longrightarrow\ -|g(x)|\le g(x)\sin(1/x)\le |g(x)|`
            ),
            gs(
              'Birim çember alan eşitsizliğiyle cos u < (sin u)/u < 1 zincirini kur',
              '0 < u < π/2 için (sin u)/2 < u/2 < (tan u)/2 yaz, 2/(sin u) > 0 ile çarpıp ters çevir; çift fonksiyon simetrisiyle −π/2 < u < 0 bölgesine genişlet.',
              R`1<\frac{u}{\sin u}<\frac{1}{\cos u}\ \Longleftrightarrow\ \cos u<\frac{\sin u}{u}<1\qquad \left(0<|u|<\frac{\pi}{2}\right)`
            ),
            gs(
              'İç açıyı pay ve paydada birebir eşleştir',
              'sin(kx), tan(mx) içeren 0/0 limitlerinde her trigonometrik ifadenin altına kendi iç argümanını yerleştir ve dış katsayıyla dengele; u = kx → 0 olduğunu belirt.',
              R`\frac{\sin(ax)}{bx}=\frac{a}{b}\cdot\frac{\sin(ax)}{ax},\qquad \frac{\tan(ax)}{x}=a\cdot\frac{\sin(ax)}{ax}\cdot\frac{1}{\cos(ax)}`
            ),
            gs(
              'Radyan zorunluluğunu her trigonometrik limitte denetle',
              'Daire dilimi alanı A = (1/2)r²u yalnızca radyan ölçüsünde geçerlidir; derece verilirse önce x° = (π/180)x dönüşümünü yap.',
              R`\lim_{x\to 0}\frac{\sin(x^\circ)}{x}=\lim_{x\to 0}\frac{\sin(\pi x/180)}{x}=\frac{\pi}{180}\ne 1`
            )
          ],
          {
            question: 'Derece cinsinden verilen lim[x→0] sin(x°)/x limiti neden 1 değildir ve gerçek değeri kaçtır?',
            answer: 'Daire dilimi alanı u/2 yalnız radyan cinsinden doğru olduğundan x° = (π/180)x radyan dönüşümü yapılır. İfade (π/180) · sin(πx/180)/(πx/180) biçimine gelir ve limit π/180 bulunur.',
            latex: R`\lim_{x\to 0}\frac{\sin(x^\circ)}{x}=\lim_{x\to 0}\frac{\pi}{180}\cdot\frac{\sin(\pi x/180)}{\pi x/180}=\frac{\pi}{180}\cdot 1=\frac{\pi}{180}`
          }
        ),
        deepDive: deep(
          [
            'Sıkıştırma Teoremi, doğrudan cebirsel sadeleştirme yapılamayan ve hatta sonlu bir formülle sadeleşemeyen salınımlı veya karmaşık fonksiyonların limitini bulmak için vazgeçilmezdir. Eşitsizliklerin tüm ℝ’de sağlanması gerekmez; a’nın ne kadar küçük olursa olsun tek bir 0 < |x − a| < r delikli komşuluğunda sağlanması yeterlidir.',
            'lim[u→0] (sin u)/u = 1 kanıtında çiftlik adımı sıkça unutulur ama kritik önemdedir: geometrik alan eşitsizliği yalnız 0 < u < π/2 için (sağ limit) kurulur. Ancak cos(−u) = cos u ve sin(−u)/(−u) = (sin u)/u olduğundan cos u < (sin u)/u < 1 eşitsizliği −π/2 < u < 0 bölgesinde de aynen geçerlidir; böylece iki taraflı limit tek hamlede kanıtlanır. Ayrıca sinüs türevinin (sin x)′ = cos x çıkması bu limite dayandığı için L’Hôpital ile sin(u)/u kanıtlamak döngüsel muhakemedir!',
            'Dikkat edilmesi gereken ince bir durum: g(x) · sin(1/x) ifadesinde x → 0 iken g(x) = x negatif değerler de alır. −1 ≤ sin(1/x) ≤ 1 eşitsizliğini doğrudan x ile çarpmak x < 0 için yön değiştirir; bu yüzden her zaman mutlak değerle −|x| ≤ x sin(1/x) ≤ |x| yazmak işaret hatasını sıfırlar.'
          ],
          'Salınımlı xⁿ sin(1/x) ifadelerinde, eşitsizlikle verilen teorik limit sorularında ve tüm temel trigonometrik 0/0 limitlerinde.',
          [
            'Hipotez: 0 < |x − a| < r için g(x) ≤ f(x) ≤ h(x) ve g(x) → L, h(x) → L ⇒ f(x) → L.',
            'Geometrik kanıt: (sin u)/2 < u/2 < (tan u)/2 ⇒ cos u < (sin u)/u < 1 (0 < |u| < π/2, radyan).',
            'L’Hôpital döngüselliği: (sin x)′ = cos x bu limitle kanıtlandığından sin(u)/u için L’Hôpital kullanılmaz.',
            'Mutlak değer sıkıştırması: |f(x)| ≤ h(x) ve h(x) → 0 ⇒ f(x) → 0 (x işaretinden bağımsız).'
          ],
          'lim[x→0] x² sin(1/x) ve lim[x→0] [sin(3x) · tan(4x)]/(5x²) limitlerini hesapla.',
          [
            p('İlk limit için x ≠ 0 bölgesinde sinüsün sınırlılığını yaz ve x² > 0 ile çarparak iki yanlı sıkıştırma eşitsizliğini kur.', R`-1\le\sin\!\left(\frac{1}{x}\right)\le 1\ \Longrightarrow\ -x^2\le x^2\sin\!\left(\frac{1}{x}\right)\le x^2\qquad(x\ne 0)`),
            p('Alt sınır −x² ve üst sınır x² terimlerinin ikisi de x → 0 iken 0’a gittiğinden Sıkıştırma Teoremi ilk limiti 0 verir.', R`\lim_{x\to 0}(-x^2)=0=\lim_{x\to 0}x^2\ \Longrightarrow\ \lim_{x\to 0}x^2\sin\!\left(\frac{1}{x}\right)=0`),
            p('İkinci limitte tan(4x) = sin(4x)/cos(4x) yaz ve her sinüsü kendi iç açısına göre eşleştirerek katsayıları öne al.', R`\frac{\sin(3x)\tan(4x)}{5x^2}=\frac{12}{5}\cdot\frac{\sin(3x)}{3x}\cdot\frac{\sin(4x)}{4x}\cdot\frac{1}{\cos(4x)}`),
            p('x → 0 iken 3x → 0, 4x → 0 olduğundan sinüs oranları 1’e, cos(4x) ise 1’e gider; çarpım limit kuralıyla sonuç 12/5 bulunur.', R`\lim_{x\to 0}\frac{\sin(3x)\tan(4x)}{5x^2}=\frac{12}{5}\cdot 1\cdot 1\cdot\frac{1}{1}=\frac{12}{5}`)
          ],
          '−1 ≤ sin(1/x) ≤ 1 eşitsizliğini x < 0 bölgesini düşünmeden doğrudan x ile çarpıp yön hatası yapmak veya lim[u→0] (sin u)/u = 1 kanıtında L’Hôpital kullanmak.'
        )
      },

      'Epsilon–delta ile kesin tanım': {
        body: 'Cauchy–Weierstrass ε–δ tanımı, “yeterince yakın” sezgisini eksiksiz bir mantık oyununa çevirir: lim[x→a] f(x) = L olması demek, ∀ε > 0 ∃δ > 0 ∀x ∈ D_f için 0 < |x − a| < δ ⇒ |f(x) − L| < ε koşulunun sağlanmasıdır. Niceleyicilerin sırası (önce ∀ε, sonra ∃δ) hayati önem taşır; seçilen δ pozitif sayısı verilen ε’ye ve incelenen a noktasına bağlı olabilir ama ASLA x değişkenine bağlı olamaz. Sağlam bir ε–δ ispatı iki sütunlu/aşamalı düşünceyle kurulur: önce taslak (geri çalışma) aşamasında |f(x) − L| < ε eşitsizliğinden aday δ bulunur; ardından resmî ispat aşamasında “keyfi ε > 0 verilsin, δ = … seçelim” diye başlanarak 0 < |x − a| < δ varsayımından |f(x) − L| < ε sonucuna ileri yönde ulaşılır. Tek taraflı limitlerde delikli komşuluk tek yana daraltılır: sağ limit için a < x < a + δ, sol limit için a − δ < x < a.',
        formulaLatex: [
          R`\lim_{x\to a}f(x)=L\ \Longleftrightarrow\ \forall\,\varepsilon>0\ \exists\,\delta>0\ \forall\,x:\ \bigl(0<|x-a|<\delta\ \Rightarrow\ |f(x)-L|<\varepsilon\bigr)`,
          R`\lim_{x\to a^+}f(x)=L\ \Longleftrightarrow\ \forall\,\varepsilon>0\ \exists\,\delta>0:\ \bigl(a<x<a+\delta\ \Rightarrow\ |f(x)-L|<\varepsilon\bigr)`,
          R`\lim_{x\to a^-}f(x)=L\ \Longleftrightarrow\ \forall\,\varepsilon>0\ \exists\,\delta>0:\ \bigl(a-\delta<x<a\ \Rightarrow\ |f(x)-L|<\varepsilon\bigr)`
        ],
        tip: 'Niceleyici sırası değişmez: önce rakibin seçtiği keyfi ε > 0 gelir, senin δ > 0 yanıtın yalnız ε ve a’ya bağlı olabilir, asla x içeremez.',
        guide: guide(
          'Niceleyici sırasını, taslak–resmî ispat ayrımını, doğrusal ε–δ kanıtlarını ve tek taraflı ε–δ tanımlarını hatasız yazmak.',
          [
            gs(
              'Taslak aşamasında |f(x) − L| ifadesini |x − a| cinsinden aç',
              'Çıktı hatasını sadeleştirip |x − a| çarpanını ayır. Doğrusal f(x) = mx + b (m ≠ 0) fonksiyonunda |f(x) − L| = |m|·|x − a| doğrudan elde edilir.',
              R`|(mx+b)-(ma+b)|=|m|\cdot|x-a|<\varepsilon\ \Longleftrightarrow\ |x-a|<\frac{\varepsilon}{|m|}`
            ),
            gs(
              'x’ten tamamen bağımsız ve pozitif bir δ > 0 seç',
              'm ≠ 0 doğrusal durumda δ = ε/|m|; sabit f(x) = c fonksiyonunda |c − c| = 0 < ε her x için sağlandığından herhangi bir δ > 0 (örneğin δ = 1) yeterlidir.',
              R`m\ne 0\Rightarrow \delta=\frac{\varepsilon}{|m|}>0;\qquad f(x)=c\Rightarrow \delta=1\text{ (her }\delta>0\text{ geçerli)}`
            ),
            gs(
              'Resmî ispatı ileri yönde yaz (taslağı tersine çevir)',
              '“Keyfi ε > 0 verilsin. δ = … > 0 seçelim. 0 < |x − a| < δ koşulunu sağlayan her x için …” şablonuyla zincir eşitsizliği |f(x) − L| < ε biçiminde kapat.',
              R`0<|x-a|<\delta=\frac{\varepsilon}{|m|}\ \Longrightarrow\ |f(x)-L|=|m|\cdot|x-a|<|m|\cdot\frac{\varepsilon}{|m|}=\varepsilon`
            ),
            gs(
              'Tek taraflı limitlerde mutlak değeri tek yönlü aralığa indirge',
              'x → a⁺ için 0 < x − a < δ (yani a < x < a + δ), x → a⁻ için 0 < a − x < δ (yani a − δ < x < a) kullanarak tanım kümesinin tek tarafındaki fonksiyonları (örneğin √(x − a)) kanıtla.',
              R`\lim_{x\to 0^+}\sqrt{x}=0:\quad \delta=\varepsilon^2\ \Longrightarrow\ 0<x<\varepsilon^2\Rightarrow |\sqrt{x}-0|=\sqrt{x}<\varepsilon`
            )
          ],
          {
            question: 'lim[x→2] (3x − 1) = 5 limitinde ε = 0,06 için geçerli en büyük δ kaçtır? δ = 0,01 seçimi de geçerli midir?',
            answer: '|(3x − 1) − 5| = 3|x − 2| < 0,06 ⇔ |x − 2| < 0,02 olduğundan en büyük δ = 0,02’dir. δ = 0,01 de geçerlidir çünkü bir δ₀ çalışıyorsa ondan küçük her pozitif δ (0 < δ ≤ δ₀) daha dar komşuluk verdiği için eşitsizliği hayli hayli sağlar.',
            latex: R`|(3x-1)-5|=3|x-2|<0{,}06\ \Longleftrightarrow\ |x-2|<0{,}02\ \Longrightarrow\ \delta_{\max}=0{,}02,\ \ 0<\delta\le 0{,}02\text{ geçerli}`
          }
        ),
        deepDive: deep(
          [
            'ε–δ tanımındaki niceleyici sırasını (∀ε > 0 ∃δ > 0) ters çevirip ∃δ > 0 ∀ε > 0 yazsaydık tamamen farklı bir ifade elde ederdik: tek bir δ komşuluğundaki her x için |f(x) − L| sayısının tüm pozitif ε’lerden küçük olması gerekirdi, bu da o aralıkta f(x) = L sabitliğini zorunlu kılardı. Gerçek tanımda ise ε küçüldükçe δ’yı da küçültme hakkımız vardır.',
            'Sınavlarda sık görülen yapısal hata, taslak (geri çalışma) hesabını ispat sanmaktır. Oysa taslakta “|f(x) − L| < ε olsun istiyoruz” diye hedefi varsayarak yola çıkılır; gerçek ispatta ise hedef varsayılmaz, seçilen δ üzerinden 0 < |x − a| < δ hipotezinden başlayıp mantıksal ⇒ oklarıyla |f(x) − L| < ε elde edilir. Ayrıca 0 < |x − a| koşulu x = a noktasını dışlayarak limitin nokta değerinden bağımsızlığını garanti altına alır.',
            'Tek taraflı ε–δ tanımları sadece parçalı fonksiyonlar için değil, √(x − a) gibi yalnızca a’nın bir tarafında tanımlı fonksiyonlar için de şarttır. Örneğin f(x) = √x fonksiyonu x < 0 için reel tanımlı olmadığından x → 0 iki taraflı limiti yerine x → 0⁺ sağ limiti tanımlanır ve δ = ε² seçimiyle eksiksiz kanıtlanır.'
          ],
          '“Limitin ε–δ kesin tanımıyla gösteriniz” veya “verilen ε için uygun bir δ bulunuz” biçimindeki teorik sınav sorularında.',
          [
            '∀ε > 0 ∃δ > 0: her hata payı ε için ona uyarlanmış pozitif bir δ bulunabilmeli.',
            '0 < |x − a| < δ: delikli komşuluk; x = a noktası test edilmez.',
            'Bağımlılık kuralı: δ = δ(ε, a) olabilir, fakat δ asla x değişkenini içeremez.',
            'Tek taraflı komşuluklar: x → a⁺ için a < x < a + δ; x → a⁻ için a − δ < x < a.',
            'Monotonluk: δ₀ geçerliyse 0 < δ ≤ δ₀ olan her daha küçük δ da geçerlidir.'
          ],
          'lim[x→−1] (5 − 4x) = 9 eşitliğini ε–δ kesin tanımıyla kanıtla ve lim[x→0⁺] √x = 0 sağ limitinin ε–δ seçimini göster.',
          [
            p('Taslak (ilk limit): |f(x) − L| = |(5 − 4x) − 9| ifadesini |x − (−1)| = |x + 1| cinsinden yaz.', R`|(5-4x)-9|=|-4x-4|=4|x+1|<\varepsilon\ \Longleftrightarrow\ |x-(-1)|<\frac{\varepsilon}{4}`),
            p('Resmî ispat (ilk limit): Keyfi ε > 0 verilsin; δ = ε/4 > 0 seçelim. 0 < |x + 1| < δ koşulundan hedef eşitsizliğe ileri yönde ulaş.', R`0<|x+1|<\frac{\varepsilon}{4}\ \Longrightarrow\ |(5-4x)-9|=4|x+1|<4\cdot\frac{\varepsilon}{4}=\varepsilon`),
            p('Sağ limit taslağı: x → 0⁺ için 0 < x < δ bölgesinde |√x − 0| = √x < ε olması için iki tarafın karesini al: x < ε².', R`x>0\ \text{ve}\ \sqrt{x}<\varepsilon\ \Longleftrightarrow\ 0<x<\varepsilon^2`),
            p('Resmî ispat (sağ limit): Keyfi ε > 0 için δ = ε² > 0 seçelim; 0 < x < δ = ε² iken √x < √(ε²) = ε sağlandığından lim[x→0⁺] √x = 0 kanıtlanır.', R`0<x<\varepsilon^2\ \Longrightarrow\ |\sqrt{x}-0|=\sqrt{x}<\varepsilon`)
          ],
          'İspatta “|f(x) − L| < ε olsun” diyerek kanıtlanacak eşitsizliği baştan doğru kabul etmek ya da δ seçimini x değişkenine bağlı yazmak.'
        )
      },

      'Sonsuz limit ve sonsuzda limit': {
        body: 'Matematikte “sonsuz limit” ile “sonsuzda limit” iki farklı kavramdır. x sonlu bir a sayısına yaklaşırken f(x) değerlerinin sınırsız büyümesi veya küçülmesi (lim[x→a±] f(x) = ±∞) sonsuz limittir ve geometrik olarak x = a düşey asimptotunu üretir; teknik olarak sonlu reel limit yoktur ancak ıraksamanın yönü kesindir. Buna karşılık girdinin sınırsız büyümesi (x → ±∞) sırasında f(x) → L ∈ ℝ gerçekleşiyorsa bu sonsuzda limittir ve y = L yatay asimptotunu belirler. Pay sıfırdan farklı bir c sayısına, payda ise sıfıra yaklaşırken tek taraflı sonuç daima ±∞ ailesindedir; kesin işareti bulmak için paydanın çarpanlarının katlılığına göre işaret tablosu kurulur. ∞ reel bir sayı olmadığından ∞ − ∞, ∞/∞, 0 · ∞, 0/0, 1^∞, 0⁰ ve ∞⁰ ifadeleri belirsizdir; sıradan sayı aritmetiğiyle hesaplanamaz.',
        formulaLatex: [
          R`\lim_{x\to a^{\pm}}f(x)=\pm\infty\ \Longrightarrow\ x=a\text{ düşey asimptot};\qquad \lim_{x\to\pm\infty}f(x)=L\in\mathbb{R}\ \Longrightarrow\ y=L\text{ yatay asimptot}`,
          R`f\to c\ne 0\ \text{ve}\ g\to 0^+\ \Longrightarrow\ \frac{f}{g}\to\operatorname{sgn}(c)\cdot(+\infty);\qquad f\to c\ne 0\ \text{ve}\ g\to 0^-\ \Longrightarrow\ \frac{f}{g}\to\operatorname{sgn}(c)\cdot(-\infty)`,
          R`\text{Belirsiz biçimler: }\frac{0}{0},\ \frac{\infty}{\infty},\ \infty-\infty,\ 0\cdot\infty,\ 1^{\infty},\ 0^0,\ \infty^0\quad (\text{belirli: }\infty+\infty=+\infty,\ \tfrac{c}{\infty}=0)`
        ],
        tip: 'Pay sıfırdan farklı, payda 0 ise cevap mutlaka ±∞’dur; ancak işareti tahmin etme—paydanın tek/çift katlı sıfırına ve payın işaretine göre sağdan–soldan işaret tablosu kur.',
        guide: guide(
          'Düşey patlama (sonsuz limit) ile yatay uç davranışını (sonsuzda limit) ayırmak, sayı/0± işaret tablosu kurmak ve belirli–belirsiz sonsuz biçimlerini seçmek.',
          [
            gs(
              'Sorunun x → a (nokta) mı, x → ±∞ (uç) mu olduğunu ilk saniyede ayır',
              'x → a’da payda sıfırı varsa düşey asimptot (veya sadeleşiyorsa delik), x → ±∞’da ise yatay asimptot ya da sonsuz uç davranışı aranır.',
              R`\text{Nokta: }\lim_{x\to a^{\pm}}f(x)\ (\text{DA adayı});\qquad \text{Uç: }\lim_{x\to\pm\infty}f(x)\ (\text{YA adayı})`
            ),
            gs(
              'c/(0±) durumunda payın sabit işaretini belirle',
              'x = a noktasında pay c ≠ 0 ise yerel işaret koruma gereği a’nın yakın çevresinde payın işareti her iki tarafta da sgn(c) ile aynı kalır.',
              R`f(x)\to c\ne 0\ \Longrightarrow\ \text{yakın çevrede }\operatorname{sgn}(f(x))=\operatorname{sgn}(c)`
            ),
            gs(
              'Paydanın 0⁺ mı 0⁻ mı olduğunu çarpan katlılığıyla bul',
              '(x − a)ᵏ çarpanında k tek ise x < a’da negatif (0⁻), x > a’da pozitif (0⁺) olur; k çift ise her iki taraftan da pozitif (0⁺) yaklaşır.',
              R`k\text{ tek: }(x-a)^k\xrightarrow{a^-}0^-,\ \xrightarrow{a^+}0^+;\qquad k\text{ çift: }(x-a)^k\xrightarrow{a^{\pm}}0^+`
            ),
            gs(
              'Belirli sonsuz aritmetiğini belirsiz biçimlerden ayır',
              '(+∞) + (+∞) = +∞, (+∞)·(+∞) = +∞ ve c/∞ = 0 kesin sonuç verir; buna karşılık ∞ − ∞, 0 · ∞ veya ∞/∞ gördüğünde mutlaka cebirsel dönüşüm yap.',
              R`c>0:\ \frac{c}{0^+}=+\infty,\ \frac{c}{0^-}=-\infty;\qquad \infty-\infty\text{ ve }0\cdot\infty\text{ doğrudan hesaplanamaz}`
            )
          ],
          {
            question: 'lim[x→2⁻] (1 − x)/(x − 2)² ve lim[x→2⁻] (1 − x)/(x − 2)³ limitlerinin işaretleri nelerdir?',
            answer: 'x → 2⁻ iken pay 1 − x → −1 < 0 negatiftir. İlk kesirde (x − 2)² çift kuvvet olduğundan 0⁺ gelir ve (−1)/(0⁺) = −∞ olur. İkinci kesirde x < 2 için (x − 2)³ < 0 yani 0⁻ gelir ve (−1)/(0⁻) = +∞ bulunur.',
            latex: R`\lim_{x\to 2^-}\frac{1-x}{(x-2)^2}=\frac{-1}{0^+}=-\infty,\qquad \lim_{x\to 2^-}\frac{1-x}{(x-2)^3}=\frac{-1}{0^-}=+\infty`
          }
        ),
        deepDive: deep(
          [
            '“lim[x→0⁺] (1/x) = +∞” yazımı, +∞ sayısına ulaşıldığını değil, x sıfıra sağdan yaklaştıkça 1/x değerlerinin seçilen her M > 0 sınırını aşarak sınırsızca büyüdüğünü kısaca anlatır. Dolayısıyla sonsuz limit teknik anlamda bir ıraksama biçimidir; ancak rastgele salınan sin(1/x)’ten farklı olarak belirli bir yöne doğru kontrollü patlama verir.',
            'Rasyonel bir kesirde payda x = a’da sıfır olurken pay sıfır olmuyorsa, payda ne kadar küçülürse kesrin mutlak değeri o kadar büyür: |f(x)/g(x)| ≥ (|c|/2)/|g(x)| → +∞. İşaretin tek belirleyicisi c’nin işareti ile g(x)’in a’nın sol ve sağ komşuluğundaki işaret çarpımıdır. Eğer sol ve sağ limitler farklı sonsuzlar çıkarsa (+∞ ve −∞) iki taraflı limit yoktur, ama yine de x = a düşey asimptottur.',
            'Sonsuzluk bir reel sayı olmadığı için “∞ − ∞ = 0” veya “0 · ∞ = 0” yazmak tamamen yanlıştır. Örneğin x → +∞ iken (x + 5) − x = 5, x² − x → +∞ ve x − x² → −∞ hepsi ∞ − ∞ biçimindedir ama bambaşka sonuçlar verir; aynı biçimde (1/x)·(kx) = k ifadesi 0 · ∞ formunda her k değerini üretebilir.'
          ],
          'Paydayı sıfır yapan noktalarda düşey asimptot yönü bulurken, tek/çift katlı payda sıfırlarında ve sonsuz belirsizlik türlerini sınıflandırırken.',
          [
            'Sonsuz limit (x → a± ⇒ ±∞): düşey asimptot x = a üretir; sonlu limit değildir.',
            'Sonsuzda limit (x → ±∞ ⇒ L ∈ ℝ): yatay asimptot y = L üretir.',
            'İşaret kuralı: (±c)/(0⁺) = ±∞, (±c)/(0⁻) = ∓∞ (c > 0).',
            'Katlılık: paydadaki (x − a)ᵏ çarpanı k çiftken iki taraftan aynı işaretli ±∞, k tekken zıt işaretli ±∞ üretir.',
            'Belirsizlik uyarısı: ∞ − ∞, 0 · ∞, ∞/∞, 0/0 doğrudan aritmetikle çözülemez.'
          ],
          'f(x) = (x + 2)/[(x − 1)(x − 3)²] fonksiyonunun x = 1 ve x = 3 noktalarındaki tek taraflı/iki taraflı limitleri ile düşey asimptotlarını bul.',
          [
            p('Önce x = 1 için payı ve sıfır olmayan çarpanları değerlendir: x + 2 → 3 > 0 ve (x − 3)² → (−2)² = 4 > 0.', R`\lim_{x\to 1}\frac{x+2}{(x-3)^2}=\frac{3}{4}>0`),
            p('x − 1 çarpanı tek katlı olduğundan 1⁻ tarafında 0⁻, 1⁺ tarafında 0⁺ olur; sol ve sağ limitler zıt sonsuzlar verir.', R`\lim_{x\to 1^-}f(x)=\frac{3}{(0^-)(4)}=-\infty,\qquad \lim_{x\to 1^+}f(x)=\frac{3}{(0^+)(4)}=+\infty\ \Longrightarrow\ \text{DA: }x=1`),
            p('Şimdi x = 3 için sıfır olmayan çarpanları kontrol et: x + 2 → 5 > 0 ve x − 1 → 2 > 0; çift katlı (x − 3)² ise her iki yönden 0⁺ olur.', R`\lim_{x\to 3^-}f(x)=\frac{5}{(2)(0^+)}=+\infty,\qquad \lim_{x\to 3^+}f(x)=\frac{5}{(2)(0^+)}=+\infty`),
            p('Her iki yan +∞ olduğundan iki taraflı sonsuz limit lim[x→3] f(x) = +∞ yazılır; x = 1 ve x = 3 fonksiyonun iki düşey asimptotudur.', R`\lim_{x\to 3}f(x)=+\infty\ \Longrightarrow\ \text{DA: }x=1\ \text{ve}\ x=3`)
          ],
          'Payda sıfır olunca payın işaretini ve (x − a) çarpanının sol/sağ yönünü incelemeden her sonsuz limite otomatik +∞ yazmak.'
        )
      },

      'Sonsuzda rasyonel fonksiyonlar ve derece karşılaştırması': {
        body: 'P(x) = aₙxⁿ + … + a₀ (aₙ ≠ 0) ve Q(x) = bₘxᵐ + … + b₀ (bₘ ≠ 0) polinomlarının bölümünde x → ±∞ iken yalnız en yüksek dereceli terimler baskındır: P(x)/Q(x) ~ (aₙ/bₘ)x^(n−m). Bu sezgisel kuralı ∞/∞ belirsizliği bırakmadan kesin kanıtlamak için pay ve payda paydanın en yüksek kuvveti olan xᵐ ile (veya max(n, m) ile) bölünür; k > 0 için c/xᵏ → 0 olduğundan alt dereceli tüm terimler yok olur. Böylece üç kesin durum ortaya çıkar: n < m ise limit her iki uçta 0 (yatay asimptot y = 0); n = m ise limit her iki uçta baş katsayılar oranı aₙ/bₘ (yatay asimptot y = aₙ/bₘ); n > m ise limit ±∞ olur. Üçüncü durumda x → −∞ ucunun işareti hem aₙ/bₘ işaretine hem de derece farkı d = n − m sayısının tek ya da çift olmasına bağlıdır.',
        formulaLatex: [
          R`\lim_{x\to\pm\infty}\frac{a_nx^n+\cdots+a_0}{b_mx^m+\cdots+b_0}=\begin{cases}0,& n<m\\[4pt]\dfrac{a_n}{b_m},& n=m\\[8pt]\lim\limits_{x\to\pm\infty}\dfrac{a_n}{b_m}x^{n-m}=\pm\infty,& n>m\end{cases}`,
          R`\frac{P(x)}{Q(x)}=\frac{x^n(a_n+a_{n-1}/x+\cdots+a_0/x^n)}{x^m(b_m+b_{m-1}/x+\cdots+b_0/x^m)}=\frac{a_n+\cdots+a_0/x^n}{b_m+\cdots+b_0/x^m}\cdot x^{n-m}`,
          R`n>m,\ x\to -\infty:\quad \operatorname{sgn}\!\left(\frac{a_n}{b_m}x^{n-m}\right)=\operatorname{sgn}\!\left(\frac{a_n}{b_m}\right)\cdot (-1)^{n-m}`
        ],
        tip: 'Terimler her zaman azalan sırada verilmez; baş katsayıları okurken önce en büyük üssü bul, n > m ve x → −∞ durumunda ise (n − m) tekliğini mutlaka kontrol et.',
        guide: guide(
          'Rasyonel fonksiyonların x → ±∞ limitlerinde paydanın en yüksek kuvvetine bölerek 3 derece durumunu ve negatif sonsuz işaret tablosunu kesin belirlemek.',
          [
            gs(
              'Pay ve paydanın gerçek derecelerini (n, m) ve baş katsayılarını (aₙ, bₘ) işaretle',
              'Polinomlar karışık sırada yazılabilir (örneğin 5 − 3x⁴); ilk yazılan terimi değil, en yüksek x kuvvetinin katsayısını baş katsayı olarak al.',
              R`P(x)=5-3x^4\ \Longrightarrow\ n=4,\quad a_n=-3\ \ (\text{5 değil!})`
            ),
            gs(
              'Pay ve paydayı paydanın en yüksek kuvveti xᵐ ile böl',
              'Bu bölme paydanın limitini bₘ ≠ 0 sabitine sabitler ve ∞/∞ belirsizliğini tek adımda tamamen ortadan kaldırır.',
              R`\frac{P(x)}{Q(x)}=\frac{P(x)/x^m}{Q(x)/x^m},\qquad \lim_{x\to\pm\infty}\frac{Q(x)}{x^m}=b_m\ne 0`
            ),
            gs(
              'Üç derece durumuna göre sonucu oku (n < m, n = m, n > m)',
              'n < m ise pay 0’a gider (sonuç 0); n = m ise pay aₙ’ye gider (sonuç aₙ/bₘ); n > m ise payda kalan baskın terim aₙx^(n−m) sınırsız büyür veya küçülür.',
              R`n<m\Rightarrow 0;\qquad n=m\Rightarrow \frac{a_n}{b_m};\qquad n>m\Rightarrow \pm\infty`
            ),
            gs(
              'n > m iken x → −∞ işaret tablosunu (n − m) tek/çiftliğine göre kur',
              'd = n − m çift ise xᵈ → +∞ olduğundan işaret her iki uçta sgn(aₙ/bₘ) olur; d tek ise x → −∞ yönünde xᵈ → −∞ olduğundan işaret tersine döner.',
              R`d=n-m\text{ çift}\Rightarrow x^d\xrightarrow{-\infty}+\infty;\qquad d\text{ tek}\Rightarrow x^d\xrightarrow{-\infty}-\infty`
            )
          ],
          {
            question: 'lim[x→−∞] (3x⁴ − 7x)/(−x² + 5) limiti +∞ mudur, −∞ mudur?',
            answer: '−∞’dur. Derece farkı n − m = 4 − 2 = 2 çifttir ve baş katsayılar oranı 3/(−1) = −3 negatiftir. Pay ve paydayı x² ile bölünce (3x² − 7/x)/(−1 + 5/x²) elde edilir; x → −∞ iken pay +∞, payda −1 olduğundan bölüm −∞’a gider.',
            latex: R`\lim_{x\to-\infty}\frac{3x^4-7x}{-x^2+5}=\lim_{x\to-\infty}\frac{3x^2-7/x}{-1+5/x^2}=\frac{+\infty}{-1}=-\infty`
          }
        ),
        deepDive: deep(
          [
            'Büyük |x| değerlerinde x⁴ terimi x² ve sabit terimleri kat kat ezer; örneğin x = 1000 için x⁴ = 10¹² iken 100x² yalnızca 10⁸’dir. Bu nedenle sonsuzda rasyonel bir fonksiyonun büyük ölçekli davranışı tamamen baş terimlerin oranına indirgenir. Ancak sınavlarda “baskın terim” sözünü tek başına yazmak yerine pay ve paydayı xᵐ ile bölerek c/xᵏ → 0 kuralını açıkça göstermek tam puanlı rigor sağlar.',
            'Rasyonel fonksiyonların önemli bir yapısal özelliği, n ≤ m durumunda sağ uç (+∞) ile sol uç (−∞) limitlerinin DAİMA aynı çıkmasıdır: çünkü xⁿ/xⁿ = 1 (x ≠ 0) işaretten bağımsızdır ve 1/xᵏ → 0 iki yönde de sıfırdır. Dolayısıyla bir rasyonel fonksiyonun iki farklı yatay asimptotu asla olamaz (ya tek yatay asimptotu vardır ya hiç yoktur).',
            'Payın derecesi paydadan büyük olduğunda (n > m) ise iki uç çok farklı davranabilir. Özellikle n = m + 1 olduğunda polinom bölmesi P(x)/Q(x) = mx + b + R(x)/Q(x) verir ve kalan 0’a gittiği için fonksiyonun eğik asimptotu doğar; x → −∞ yönünde de d = n − m tekliği işaretin ters dönüp dönmeyeceğini kesin belirler.'
          ],
          'Polinomların oranı biçimindeki P(x)/Q(x) kesirlerinin x → +∞ ve x → −∞ limitleri ile yatay asimptot incelemelerinde.',
          [
            'n < m: yatay asimptot y = 0 (iki uçta da limit 0).',
            'n = m: yatay asimptot y = aₙ/bₘ (iki uçta da aynı sonlu limit).',
            'n > m: yatay asimptot yok; limit ±∞ ve x → −∞ işareti sgn(aₙ/bₘ) · (−1)^(n−m).',
            'Kesin yöntem: pay ve paydayı paydanın en yüksek kuvveti xᵐ ile bölüp c/xᵏ → 0 kuralını uygula.',
            'Rasyonel fonksiyonun en fazla 1 yatay asimptotu olabilir (köklü ve üstel fonksiyonların aksine).'
          ],
          'x → −∞ için (a) (5 − 3x⁴)/(2x⁴ + x² − 7), (b) (4x² − 9)/(x⁵ + 3x) ve (c) (−2x⁵ + x²)/(3x² + 1) limitlerini paydanın en yüksek kuvvetine bölerek hesapla.',
          [
            p('(a) Payın en yüksek terimi −3x⁴, paydanınki 2x⁴ (n = m = 4). Pay ve paydayı x⁴ ile böl.', R`\lim_{x\to-\infty}\frac{5-3x^4}{2x^4+x^2-7}=\lim_{x\to-\infty}\frac{5/x^4-3}{2+1/x^2-7/x^4}=-\frac{3}{2}`),
            p('(b) Pay derecesi 2, payda derecesi 5 (n < m). Pay ve paydayı paydanın en yüksek kuvveti x⁵ ile böl.', R`\lim_{x\to-\infty}\frac{4x^2-9}{x^5+3x}=\lim_{x\to-\infty}\frac{4/x^3-9/x^5}{1+3/x^4}=\frac{0}{1}=0`),
            p('(c) Pay derecesi 5, payda derecesi 2 (n > m). Pay ve paydayı paydanın en yüksek kuvveti x² ile böl.', R`\lim_{x\to-\infty}\frac{-2x^5+x^2}{3x^2+1}=\lim_{x\to-\infty}\frac{-2x^3+1}{3+1/x^2}`),
            p('Derece farkı d = 5 − 2 = 3 tek! x → −∞ iken x³ → −∞ olduğundan −2x³ → +∞ olur; payda 3 > 0’a gittiği için sonuç +∞ bulunur.', R`x\to-\infty\ \Longrightarrow\ -2x^3\to+\infty,\quad 3+\frac{1}{x^2}\to 3\ \Longrightarrow\ \text{limit}=+\infty`)
          ],
          '5 − 3x⁴ gibi ters sıralı polinomda baş katsayıyı 5 sanmak veya n > m ve x → −∞ durumunda x^(n−m)’nin tek kuvvetindeki eksi işaretini unutmak.'
        )
      },

      'Negatif sonsuzda kökten mutlak değer çıkarma': {
        body: 'Reel sayılarda çift dereceli kök daima negatif olmayan esas değeri üretir; bu nedenle her k ∈ ℕ⁺ için ²ᵏ√(x²ᵏ) = |x| özdeşliği geçerlidir. Özellikle √(x²) = |x| olduğundan x > 0 iken x, x < 0 iken −x çıkar. Buna karşılık tek dereceli kökler işareti korur: ∛(x³) = x ve genel olarak ²ᵏ⁺¹√(x²ᵏ⁺¹) = x tüm x ∈ ℝ için mutlak değer olmadan geçerlidir! Benzer biçimde √(x⁴) = |x²| = x² her yerde pozitif kalırken, √(x⁶) = |x³| negatif x’lerde −x³ olur. Pay ve paydada polinomlarla köklerin birlikte bulunduğu ifadelerde √(ax² + bx + c) = |x|√(a + b/x + c/x²) (a > 0) biçiminde mutlaka |x| çıkarıp x → +∞ (|x| = x) ve x → −∞ (|x| = −x) uçlarını ayrı incelemek gerekir; bu işaret ayrımı genellikle iki farklı yatay asimptot üretir.',
        formulaLatex: [
          R`\sqrt[2k]{x^{2k}}=|x|=\begin{cases}x,&x\ge 0\\-x,&x<0\end{cases},\qquad \sqrt[2k+1]{x^{2k+1}}=x\quad(\forall\,x\in\mathbb{R})`,
          R`\sqrt{ax^2+bx+c}=|x|\sqrt{a+\frac{b}{x}+\frac{c}{x^2}}\ (a>0),\qquad \sqrt{x^4}=x^2,\qquad \sqrt{x^6}=|x^3|`,
          R`\lim_{x\to+\infty}\frac{\sqrt{ax^2+b}}{cx}=\frac{\sqrt{a}}{c},\qquad \lim_{x\to-\infty}\frac{\sqrt{ax^2+b}}{cx}=-\frac{\sqrt{a}}{c}\quad(a>0,\ c\ne 0)`
        ],
        tip: 'Karekökten x² çıktığında hemen x yazma: her zaman önce |x| yaz, sonra x → +∞ için +x ve x → −∞ için −x yerine koy; küpkök ∛(x³) ise her zaman x’tir.',
        guide: guide(
          'Çift ve tek dereceli kökleri ayırt ederek x → ±∞ limitlerinde |x| paranteziyle pay–payda sadeleştirmek ve iki ayrı yatay asimptotu bulmak.',
          [
            gs(
              'Kökün derecesinin çift mi tek mi olduğunu kontrol et',
              'Çift kök (√, ⁴√) dışına alınan tek kuvvetler mutlaka mutlak değer alır (√(x²) = |x|, √(x⁶) = |x³|); çift kuvvetler (√(x⁴) = x²) ve tek kökler (∛(x³) = x) işaret değiştirmez.',
              R`\sqrt{x^2}=|x|,\qquad \sqrt{x^4}=x^2,\qquad \sqrt{x^6}=|x^3|,\qquad \sqrt[3]{x^3}=x`
            ),
            gs(
              'Her kökün içinde en büyük kuvveti paranteze alıp dışarı çıkar',
              '√(ax² + bx + c) için x² parantezine alıp |x|√(a + b/x + c/x²), ∛(dx³ + e) için x³ parantezine alıp x∛(d + e/x³) yaz.',
              R`\sqrt{9x^2+2x}=|x|\sqrt{9+\frac{2}{x}},\qquad \sqrt[3]{8x^3-5}=x\sqrt[3]{8-\frac{5}{x^3}}`
            ),
            gs(
              'x → +∞ ve x → −∞ için |x| yerine kesin işaretini yerleştir',
              'Sağ uçta x > 0 olduğundan |x| = x, sol uçta x < 0 olduğundan |x| = −x yaz. Pay ve paydada hem köklü hem polinom terimler varsa hepsini tek x parantezine al.',
              R`x>0:\ |x|\sqrt{A}-x=x(\sqrt{A}-1);\qquad x<0:\ |x|\sqrt{A}-x=x(-\sqrt{A}-1)`
            ),
            gs(
              'Ortak x çarpanını sadeleştirip iki ucu ayrı yatay asimptot olarak raporla',
              '1/x ve 1/x³ terimleri sıfıra gider; iki uç farklı sonlu değerler veriyorsa fonksiyonun iki ayrı yatay asimptotu vardır.',
              R`\lim_{x\to+\infty}f(x)=L_+,\quad \lim_{x\to-\infty}f(x)=L_-\ \Longrightarrow\ \text{YA: }y=L_+\text{ ve }y=L_-`
            )
          ],
          {
            question: 'lim[x→−∞] √(x⁶ + 1)/(2x³ − 1) limiti kaçtır?',
            answer: '−1/2’dir. √(x⁶ + 1) = |x³|√(1 + 1/x⁶) yazılır. x → −∞ iken x < 0 ve dolayısıyla x³ < 0 olduğundan |x³| = −x³ çıkar; pay ve paydayı x³ ile bölünce −√(1 + 1/x⁶)/(2 − 1/x³) → −1/2 bulunur.',
            latex: R`\lim_{x\to-\infty}\frac{\sqrt{x^6+1}}{2x^3-1}=\lim_{x\to-\infty}\frac{|x^3|\sqrt{1+1/x^6}}{x^3(2-1/x^3)}=\lim_{x\to-\infty}\frac{-\sqrt{1+1/x^6}}{2-1/x^3}=-\frac{1}{2}`
          }
        ),
        deepDive: deep(
          [
            'Öğrencilerin x → −∞ sorularında en çok puan kaybettiği nokta, x = −1000 için √((-1000)²) = √(10⁶) = +1000 = −x gerçeğini unutup √(x²) = x yazmalarıdır. Kök işareti √, tanım gereği negatif olmayan kökü seçer; x negatif olduğunda +1000 sayısını x cinsinden ifade etmenin tek yolu önüne eksi koyup −x yazmaktır.',
            'Buna karşılık tek dereceli köklerde (örneğin küpkök) negatif sayının küpkökü yine negatiftir: ∛((-1000)³) = −1000 = x. Bu yüzden aynı soruda √(9x² + 2x) ile ∛(8x³ − 5) birlikte verildiğinde, x < 0 için ilk kökten −x çıkarken ikinci kökten +x çıkar! Kök derecesinin tek/çiftliğini kontrol etmeden ezbere eksi koymak da en az eksiyi unutmak kadar hatalıdır.',
            'Bir diğer incelik, √(ax² + bx + c) − cx gibi karma paydalarda x → −∞ iken katsayıların toplamının sıfır olup olmadığıdır: örneğin √(x² + 1) + x paydası x → −∞ için 0’a yaklaşır (çünkü |x| + x = −x + x = 0), bu durumda sadece x ile bölmek 0 payda üretir ve bir sonraki başlıkta göreceğimiz eşlenik dönüşümü zorunlu hâle gelir.'
          ],
          'x → −∞ limitlerinde çift dereceli kök (√, ⁴√) ile tek kuvvetli polinom veya tek dereceli kök (∛) birlikte bulunduğunda ve yatay asimptot ararken.',
          [
            'Çift kök: √(x²) = |x|, √(x⁴) = x², √(x⁶) = |x³| (negatif x için tek kuvvetli mutlak değer eksi alır).',
            'Tek kök: ∛(x³) = x (tüm x ∈ ℝ için mutlak değer yoktur).',
            'Karma ifade: pay ve paydadaki tüm terimleri aynı anda x’e bölerken |x|/x = −1 (x < 0) kullan.',
            'İki yatay asimptot: köklü/rasyonel karışımlarda sağ (+∞) ve sol (−∞) limitleri genellikle farklıdır.'
          ],
          'f(x) = [√(9x² + 2x) − x] / [2x + ∛(8x³ − 5)] fonksiyonunun x → +∞ ve x → −∞ limitleri ile yatay asimptotlarını bul.',
          [
            p('Paydaki karekökten |x| (çift kök), paydadaki küpkökten doğrudan x (tek kök) çıkar.', R`f(x)=\frac{|x|\sqrt{9+2/x}-x}{2x+x\sqrt[3]{8-5/x^3}}`),
            p('Sağ uç (x → +∞): x > 0 olduğundan |x| = x yaz, pay ve paydayı x ile sadeleştir.', R`\lim_{x\to+\infty}f(x)=\lim_{x\to+\infty}\frac{\sqrt{9+2/x}-1}{2+\sqrt[3]{8-5/x^3}}=\frac{3-1}{2+2}=\frac{1}{2}`),
            p('Sol uç (x → −∞): x < 0 olduğundan |x| = −x yaz (paydadaki küpkök işaret değiştirmez!), ardından x çarpanını sadeleştir.', R`\lim_{x\to-\infty}f(x)=\lim_{x\to-\infty}\frac{-\sqrt{9+2/x}-1}{2+\sqrt[3]{8-5/x^3}}=\frac{-3-1}{2+2}=-1`),
            p('İki uç farklı sonlu değerlere yaklaştığından fonksiyonun iki ayrı yatay asimptotu vardır: sağda y = 1/2, solda y = −1.', R`\text{YA: }y=\frac{1}{2}\ (x\to+\infty)\quad\text{ve}\quad y=-1\ (x\to-\infty)`)
          ],
          'x → −∞ iken karekökten |x| = −x çıkarmayı unutmak ya da tam tersi, tek dereceli küpkök ∛(8x³ − 5) içinden de yanlışlıkla −x çıkarmak.'
        )
      },

      'Sonsuzda köklü fark ve eşlenik': {
        body: 'x → ±∞ iken iki köklü veya köklü–polinom terimin toplamı/farkı gerçekten ∞ − ∞ belirsizliği üretiyorsa, kök içindeki baskın terimleri kaba biçimde dışarı alıp “x − x = 0” demek doğrusal bx teriminin ürettiği sonlu katkıyı yok eder. Doğru yöntem, ifadeyi eşleniğiyle çarpıp bölerek ∞ − ∞ belirsizliğini ∞/∞ kesrine çevirmek ve sonra |x| çıkarmaktır: √(ax² + bx + c) − √(ax² + dx + e) (a > 0) ifadesi x → +∞ iken (b − d)/(2√a), x → −∞ iken −(b − d)/(2√a) değerine gider. YTÜ sınavlarının en büyük tuzağı x → −∞ yönündedir: √(x² + ax) − x ifadesi x → −∞ iken (+∞) − (−∞) = +∞ olup belirsiz DEĞİLDİR; buna karşılık √(x² + ax) + x ifadesi (+∞) + (−∞) belirsizliğidir ve eşlenik + |x| = −x ile −a/2 değerine gider. Küpköklü ∛(x³ + ax²) − x belirsizliği ise küp eşleniğiyle her iki uçta a/3 verir.',
        formulaLatex: [
          R`\lim_{x\to+\infty}\bigl(\sqrt{ax^2+bx+c}-\sqrt{ax^2+dx+e}\bigr)=\frac{b-d}{2\sqrt{a}}\quad(a>0)`,
          R`x\to-\infty:\quad \sqrt{x^2+ax}-x\to(+\infty)-(-\infty)=+\infty,\qquad \lim_{x\to-\infty}\bigl(\sqrt{x^2+ax}+x\bigr)=-\frac{a}{2}`,
          R`\lim_{x\to\pm\infty}\bigl(\sqrt[3]{x^3+ax^2}-x\bigr)=\lim_{x\to\pm\infty}\frac{ax^2}{(x^3+ax^2)^{2/3}+x(x^3+ax^2)^{1/3}+x^2}=\frac{a}{3}`
        ],
        tip: 'Eşleniğe saldırmadan önce işaret kontrolü yap: x → −∞ iken √(x² + ax) − x belirsiz değildir (+∞’dur); asıl ∞ − ∞ belirsizliği √(x² + ax) + x biçimindedir.',
        guide: guide(
          'Sonsuzda köklü ifadelerde gerçekten ∞ − ∞ belirsizliği olup olmadığını test etmek, karekök/küpkök eşleniği uygulamak ve x → −∞ tuzağından kaçınmak.',
          [
            gs(
              'Önce iki terimin işaretini ve baş katsayısını kontrol et',
              'x → −∞ iken −x → +∞ olduğundan √(x² + ax) − x toplamı (+∞) + (+∞) = +∞ olur ve eşlenik gerekmez. Ayrıca √(4x² + 1) − x gibi baş katsayıları farklı (2 ≠ 1) ifadelerde doğrudan |x| parantezi ±∞ verir.',
              R`\sqrt{4x^2+1}-x=|x|\sqrt{4+1/x^2}-x\xrightarrow{x\to+\infty}+\infty\ \ (\text{eşlenik gerekmez})`
            ),
            gs(
              'Gerçek ∞ − ∞ belirsizliğinde uygun karekök eşleniğiyle genişlet',
              'x → +∞ için √(ax² + bx) − √a·x’i toplama eşleniğiyle; x → −∞ için √(ax² + bx) + √a·x’i fark eşleniği √(ax² + bx) − √a·x ile çarpıp böl.',
              R`\bigl(\sqrt{A}+B\bigr)\frac{\sqrt{A}-B}{\sqrt{A}-B}=\frac{A-B^2}{\sqrt{A}-B}\qquad(x<0\text{ ve }B<0\text{ iken }\sqrt{A}-B>0)`
            ),
            gs(
              'Oluşan kesirde kökten |x| çıkarıp x işaretine göre sadeleştir',
              'Paydaki kareler sadeleşince doğrusal terim kalır; paydadaki kökten mutlaka |x| çıkar ve x → −∞ ise |x| = −x koyarak paydadaki iki terimin birbirini yok etmediğini doğrula.',
              R`x<0:\ \frac{ax}{|x|\sqrt{1+a/x}-x}=\frac{ax}{-x\sqrt{1+a/x}-x}=\frac{a}{-\sqrt{1+a/x}-1}\to-\frac{a}{2}`
            ),
            gs(
              'Küpköklü ∞ − ∞ farkında küp farkı eşleniği kullan',
              'u − v = (u³ − v³)/(u² + uv + v²) kimliğini u = ∛(x³ + ax²) ve v = x ile uygula; tek kök olduğundan x³ dışarı işaret değiştirmeden x olarak çıkar ve x² sadeleşir.',
              R`\frac{(x^3+ax^2)-x^3}{x^2\bigl[(1+a/x)^{2/3}+(1+a/x)^{1/3}+1\bigr]}\xrightarrow{x\to\pm\infty}\frac{a}{1+1+1}=\frac{a}{3}`
            )
          ],
          {
            question: 'lim[x→−∞] (√(4x² − 8x) + 2x) limiti kaçtır?',
            answer: '+2’dir. x → −∞ iken (+∞) + (−∞) belirsizliği vardır. Eşlenik √(4x² − 8x) − 2x ile genişletince pay −8x olur; x < 0 için |x| = −x olduğundan payda −x(√(4 − 8/x) + 2) gelir ve limit −8/(−2 − 2) = +2 bulunur.',
            latex: R`\lim_{x\to-\infty}\frac{(4x^2-8x)-4x^2}{|x|\sqrt{4-8/x}-2x}=\lim_{x\to-\infty}\frac{-8x}{-x(\sqrt{4-8/x}+2)}=\frac{-8}{-(2+2)}=2`
          }
        ),
        deepDive: deep(
          [
            '√(x² + ax) ifadesini tam kareye tamamlayarak √((x + a/2)² − a²/4) biçiminde görmek, limitin neden ±a/2 çıktığını bir bakışta açıklar: çok büyük |x| değerlerinde −a²/4 sabiti ihmal edilebilir ve kök yaklaşık olarak |x + a/2| gibi davranır! Dolayısıyla x → +∞ iken |x + a/2| − x ≈ +a/2, x → −∞ iken |x + a/2| + x = −(x + a/2) + x = −a/2 elde edilir.',
            'x → −∞ yönündeki büyük tuzak, öğrencilerin alışkanlıkla “arada eksi varsa belirsizlik, artı varsa belirsizlik yok” sanmasından kaynaklanır. Oysa x negatif sonsuza giderken x’in kendisi negatiftir; bu yüzden −x pozitiftir ve √(x² + ax) − x iki pozitif sonsuzun toplamı (+∞) olur. Gerçek zıt işaretli çarpışma √(x² + ax) + x ifadesindedir.',
            'Küpköklü fark ∛(x³ + ax²) − x’te ise (x + a/3)³ = x³ + ax² + (a²/3)x + a³/27 açılımı bize limitin a/3 olacağını önceden fısıldar; dahası küpkök tek fonksiyon olduğundan hem +∞ hem −∞ ucunda payda (1 + 1 + 1) = 3 verir ve işaret değişmez.'
          ],
          'x → ±∞ yönünde √(ax²+bx+c) ± √(ax²+dx+e), √(ax²+bx) ± √a·x veya ∛(x³+ax²) − x biçimindeki köklü fark/toplam limitlerinde.',
          [
            'Ön test: x → −∞ iken √(x²+ax) − x = (+∞) + (+∞) = +∞ (belirsiz değil!).',
            'x → −∞ belirsizliği: √(x²+ax) + x → −a/2 (eşlenik √(x²+ax) − x ve |x| = −x ile).',
            'Baş katsayı testi: √(a₁x²+…) − √(a₂x²+…) için a₁ ≠ a₂ ise eşlenik gerekmez, sonuç ±∞.',
            'Küpkök kalıbı: ∛(x³ + ax²) − x → a/3 (x → +∞ ve x → −∞ için aynı sonuç).'
          ],
          'x → −∞ için (a) √(x² + 6x + 5) − x, (b) √(x² + 6x + 5) + x ve (c) ∛(x³ + 6x²) − x limitlerini karşılaştırarak hesapla.',
          [
            p('(a) x → −∞ iken √(x² + 6x + 5) → +∞ ve −x → +∞ olduğundan belirsizlik yoktur; iki pozitif sonsuzun toplamı +∞ olur.', R`\lim_{x\to-\infty}\bigl(\sqrt{x^2+6x+5}-x\bigr)=(+\infty)+(+\infty)=+\infty`),
            p('(b) Burada (+∞) + (−∞) belirsizliği vardır. Eşlenik √(x² + 6x + 5) − x ile çarpıp böl.', R`\bigl(\sqrt{x^2+6x+5}+x\bigr)\frac{\sqrt{x^2+6x+5}-x}{\sqrt{x^2+6x+5}-x}=\frac{6x+5}{|x|\sqrt{1+6/x+5/x^2}-x}`),
            p('(b) devam: x < 0 olduğundan |x| = −x yerine koy, pay ve paydayı x ile bölerek limiti −3 bul.', R`\lim_{x\to-\infty}\frac{6+5/x}{-\sqrt{1+6/x+5/x^2}-1}=\frac{6}{-1-1}=-3`),
            p('(c) Küp farkı eşleniği u − v = (u³ − v³)/(u² + uv + v²) uygula; tek kök olduğundan x³ dışarı x çıkar ve x² sadeleşir.', R`\lim_{x\to-\infty}\frac{6x^2}{x^2\bigl[(1+6/x)^{2/3}+(1+6/x)^{1/3}+1\bigr]}=\frac{6}{1+1+1}=2`)
          ],
          'x → −∞ durumunda √(x² + 6x + 5) − x ifadesine eşlenik uygulayıp bir de |x| = +x alarak yanlışlıkla +3 bulmak (gerçek sonuç +∞!).'
        )
      },

      'Sonsuzda sıkıştırma ve yatay asimptot': {
        body: 'x → ±∞ iken sin x, cos x veya arctan x gibi sınırlı fonksiyonlar kendi başlarına salınabilir ya da sınırlı bir bantta kalabilir; ancak sıfıra giden bir g(x) çarpanıyla birleştiklerinde |u(x)g(x)| ≤ M|g(x)| eşitsizliği sayesinde Sıkıştırma Teoremiyle sıfıra çökerler. Sonlu bir lim[x→+∞] f(x) = L₁ veya lim[x→−∞] f(x) = L₂ değeri mevcutsa y = L₁ (veya y = L₂) doğrusu o uçtaki yatay asimptottur; bir fonksiyonun en fazla iki yatay asimptotu olabilir. Yaygın bir yanılgının aksine bir eğri kendi yatay asimptotunu sonlu hatta sonsuz kez kesebilir: örneğin y = (sin x)/x fonksiyonu y = 0 yatay asimptotunu sıfır dışındaki her x = kπ (k ∈ ℤ, k ≠ 0) noktasında keser. İki farklı yatay asimptota sahip temel transandant örnekler arctan x (y = ±π/2) ve lojistik fonksiyon eˣ/(1 + eˣ) (y = 0 ve y = 1) eğrileridir.',
        formulaLatex: [
          R`|u(x)|\le M\ \text{ve}\ \lim_{x\to\pm\infty}g(x)=0\ \Longrightarrow\ \lim_{x\to\pm\infty}u(x)g(x)=0`,
          R`\lim_{x\to+\infty}\arctan x=\frac{\pi}{2},\quad \lim_{x\to-\infty}\arctan x=-\frac{\pi}{2};\qquad \lim_{x\to+\infty}\frac{e^x}{1+e^x}=1,\quad \lim_{x\to-\infty}\frac{e^x}{1+e^x}=0`,
          R`-\frac{1}{|x|}\le\frac{\sin x}{x}\le\frac{1}{|x|}\ (x\ne 0)\ \Longrightarrow\ \lim_{x\to\pm\infty}\frac{\sin x}{x}=0,\quad \frac{\sin(k\pi)}{k\pi}=0\ (k\in\mathbb{Z},\ k\ne 0)`
        ],
        tip: 'Yatay asimptot yalnız x → +∞ veya x → −∞ uç davranışını anlatır; eğri yatay asimptotunu kesebilir (örneğin (sin x)/x sonsuz kez keser) ve iki uçta farklı iki yatay asimptot bulunabilir.',
        guide: guide(
          'Sonsuzda sınırlı salınımları Sıkıştırma Teoremiyle sıfırlamak, iki farklı yatay asimptotu (eˣ ve arctan x) ayrı uçlarda hesaplamak ve asimptot kesişimi yanılgısını aşmak.',
          [
            gs(
              'Sınırlı terim için kesin üst sınır M belirle',
              '|sin(·)| ≤ 1, |cos(·)| ≤ 1 ve |arctan(·)| < π/2 eşitsizliklerini yaz; bu terimler sonsuzda büyüyen xⁿ veya eˣ paydasına bölünürse mutlak değerle sıkıştırılır.',
              R`|\sin x|\le 1,\quad |\cos x|\le 1,\quad |\arctan x|<\frac{\pi}{2}\quad(\forall\,x\in\mathbb{R})`
            ),
            gs(
              'x → +∞ ve x → −∞ uçlarını her zaman iki ayrı soru olarak çöz',
              'Üstel eˣ fonksiyonu x → +∞ iken +∞, x → −∞ iken 0 olduğundan iki uçta farklı cebirsel hamle gerekir: +∞’da eˣ’e böl, −∞’da doğrudan eˣ → 0 koy.',
              R`x\to+\infty:\ \frac{e^x}{1+e^x}=\frac{1}{e^{-x}+1}\to 1;\qquad x\to-\infty:\ \frac{e^x}{1+e^x}\to\frac{0}{1+0}=0`
            ),
            gs(
              'Yatay asimptot kesişimlerini f(x) = L denkleminden kontrol et',
              'Bir eğrinin y = L yatay asimptotunu kesip kesmediğini görmek için f(x) = L denklemini çöz; çözüm olması y = L’nin yatay asimptot olmasına engel değildir.',
              R`\frac{\sin x}{x}=0\ \Longleftrightarrow\ x=k\pi\ (k\in\mathbb{Z},\ k\ne 0)\ \text{sonsuz kesişim, yine de YA: }y=0`
            ),
            gs(
              'sin(x)/x için x → 0 ve x → ±∞ limitlerini kesin biçimde ayır',
              'x → 0’da 0/0 belirsizliğinden 1 çıkar; x → ±∞’da ise sınırlı/sonsuz sıkıştırmasından 0 çıkar. İkisini karıştırmak klasik sınav hatasıdır.',
              R`\lim_{x\to 0}\frac{\sin x}{x}=1\qquad\text{ama}\qquad \lim_{x\to\pm\infty}\frac{\sin x}{x}=0`
            )
          ],
          {
            question: 'f(x) = 3 arctan(x) + (cos x)/x fonksiyonunun yatay asimptotları nelerdir?',
            answer: 'Sağda y = 3π/2, solda y = −3π/2 olmak üzere iki yatay asimptotu vardır. Her iki uçta |(cos x)/x| ≤ 1/|x| → 0 olduğundan salınan terim sıfırlanır; arctan x ise +∞’da π/2, −∞’da −π/2 verir.',
            latex: R`\lim_{x\to+\infty}f(x)=3\left(\frac{\pi}{2}\right)+0=\frac{3\pi}{2},\qquad \lim_{x\to-\infty}f(x)=3\left(-\frac{\pi}{2}\right)+0=-\frac{3\pi}{2}`
          }
        ),
        deepDive: deep(
          [
            'Yatay asimptot y = L, eğrinin x → +∞ veya x → −∞ yönünde sonsuz uzaklaşırken y = L doğrusuna keyfi yakınlaşması demektir; doğrunun hiçbir zaman aşılamayan bir “duvar” olduğu anlamına gelmez. Düşey asimptotta fonksiyon o noktada tanımsız kalırken, yatay asimptotta f(x) − L farkı sıfıra yaklaşırken işaret değiştirerek (örneğin (sin x)/x veya e⁻ˣ cos x gibi sönümlü dalgalarda) asimptotu sonsuz kez kesebilir.',
            'Sıkıştırma Teoremi sonsuzda aynen çalışır: x > N₀ (veya x < −N₀) için g(x) ≤ f(x) ≤ h(x) ve lim g = lim h = L ise lim f = L olur. Özellikle eˣ içeren karışık kesirlerde x → +∞ yönünde pay ve paydayı baskın eˣ terimine bölmek, (sin x)/eˣ gibi terimleri −e⁻ˣ ile +e⁻ˣ arasına sıkıştırarak sıfırlar.',
            'İki farklı yatay asimptot kavramı, mühendislikte sinyallerin geçiş (step) davranışını modelleyen arctan x, tanh x ve eˣ/(1 + eˣ) fonksiyonlarının temel karakteridir. Bir fonksiyonun tanım gereği yalnız iki sonsuz ucu (+∞ ve −∞) bulunduğundan, ikiden fazla yatay asimptotu olamaz.'
          ],
          'Sonsuzda sin x, cos x, arctan x veya eˣ içeren limitlerde ve bir fonksiyonun tüm yatay asimptotları sorulduğunda.',
          [
            'Sıkıştırma: |u(x)| ≤ M ve g(x) → 0 (x → ±∞) ⇒ u(x)g(x) → 0.',
            'Yatay asimptot sayısı: bir fonksiyonun en fazla 2 yatay asimptotu vardır (+∞ ve −∞ uçları).',
            'İki asimptotlu klasikler: arctan x → ±π/2; eˣ/(1 + eˣ) → 1 (+∞) ve 0 (−∞); tanh x → ±1.',
            'Asimptot kesişimi: grafik kendi yatay asimptotunu sonlu veya sonsuz kez kesebilir.'
          ],
          'f(x) = [2eˣ − 3 + (sin x)/x]/(eˣ + 1) (x ≠ 0) fonksiyonunun yatay asimptotlarını bul ve g(x) = (sin x)/x eğrisinin y = 0 yatay asimptotunu kaç kez kestiğini göster.',
          [
            p('Sağ uç (x → +∞): pay ve paydayı baskın eˣ > 0 ile böl ve (sin x)/(x eˣ) terimini sıkıştır.', R`f(x)=\frac{2-3e^{-x}+\dfrac{\sin x}{x e^x}}{1+e^{-x}},\qquad \left|\frac{\sin x}{x e^x}\right|\le\frac{1}{x e^x}\xrightarrow{x\to+\infty}0`),
            p('Sağ uç limiti: e⁻ˣ → 0 ve sıkışan terim 0 olduğundan lim[x→+∞] f(x) = 2/1 = 2 (sağ yatay asimptot y = 2).', R`\lim_{x\to+\infty}f(x)=\frac{2-0+0}{1+0}=2`),
            p('Sol uç (x → −∞): eˣ → 0 olur ve −1/|x| ≤ (sin x)/x ≤ 1/|x| sıkıştırmasıyla (sin x)/x → 0 elde edilir; sol yatay asimptot y = −3 bulunur.', R`\lim_{x\to-\infty}f(x)=\frac{2(0)-3+0}{0+1}=-3`),
            p('g(x) = (sin x)/x için |g(x)| ≤ 1/|x| → 0 olduğundan y = 0 iki uçta da yatay asimptottur; buna rağmen g(x) = 0 ⇔ sin x = 0 (x ≠ 0) denklemi x = kπ (k ∈ ℤ, k ≠ 0) biçiminde sonsuz kez asimptot kesişimi verir.', R`g(k\pi)=\frac{\sin(k\pi)}{k\pi}=0\quad(k=\pm 1,\pm 2,\dots)\quad\text{ve}\quad\lim_{x\to\pm\infty}g(x)=0`)
          ],
          'eˣ içeren bir kesirde yalnız x → +∞ ucunu çözüp x → −∞’da da aynı yatay asimptotun çıkacağını varsaymak ya da eğrinin yatay asimptotunu kesemeyeceğini sanmak.'
        )
      }
    },

    continuity: {
      'Bir noktada ve aralıkta süreklilik': {
        body: 'Bir f fonksiyonunun iç bir a noktasında sürekli olması tam olarak üç koşulun aynı anda sağlanmasıdır: (1) a ∈ D_f yani f(a) ∈ ℝ tanımlı olmalı, (2) lim[x→a] f(x) = L ∈ ℝ sonlu iki taraflı limiti mevcut olmalı, (3) L = f(a) olmalıdır. ε–δ dilinde bu, 0 < şartını kaldırarak ∀ε > 0 ∃δ > 0 ∀x ∈ D_f (|x − a| < δ ⇒ |f(x) − f(a)| < ε) biçiminde tek satırda yazılır. Kapalı [a, b] aralığında süreklilik (f ∈ C[a, b]) ise (a, b) içindeki her noktada iki taraflı süreklilik yanında, sol uç a’da sağdan süreklilik (lim[x→a⁺] f(x) = f(a)) ve sağ uç b’de soldan süreklilik (lim[x→b⁻] f(x) = f(b)) ister. Sürekli fonksiyonların toplamı, farkı, sabit katı, çarpımı ve paydası sıfır olmayan bölümü yine süreklidir; polinomlar, rasyonel, köklü, trigonometrik, üstel, logaritmik ve ters trigonometrik fonksiyonlar kendi doğal tanım kümelerinin her noktasında süreklidir.',
        formulaLatex: [
          R`f\text{, }a\text{’da sürekli}\ \Longleftrightarrow\ \text{(1) }f(a)\in\mathbb{R},\ \ \text{(2) }\lim_{x\to a}f(x)\in\mathbb{R},\ \ \text{(3) }\lim_{x\to a}f(x)=f(a)`,
          R`f\in C[a,b]\ \Longleftrightarrow\ f\in C(a,b),\quad \lim_{x\to a^+}f(x)=f(a),\quad \lim_{x\to b^-}f(x)=f(b)`,
          R`f,g\in C(a)\ \Longrightarrow\ f\pm g,\ c f,\ fg\in C(a)\quad\text{ve}\quad g(a)\ne 0\Rightarrow \frac{f}{g}\in C(a)`
        ],
        tip: 'Kapalı [a, b] aralığının uç noktalarında aralığın dışından limit aranmaz: sol uç a’da yalnız sağdan, sağ uç b’de yalnız soldan süreklilik kontrol edilir.',
        guide: guide(
          'Üç nokta-süreklilik koşulunu, kapalı [a, b] uç noktalarındaki tek taraflı sürekliliği ve temel fonksiyon sınıflarının sürekli olduğu doğal kümeleri kesin belirlemek.',
          [
            gs(
              'Üç süreklilik koşulunu üç ayrı kontrol satırı hâlinde yaz',
              'Önce f(a) tanımlı mı bak; sonra sol ve sağ limitler eşit ve sonlu mu kontrol et; en son limit değeri f(a)’ya eşit mi doğrula. Tek bir madde bozulursa süreklilik yoktur.',
              R`f(a)\in\mathbb{R}\quad\wedge\quad \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)`
            ),
            gs(
              'Doğal tanım kümesinden temel sınıfların sürekliliğini çek',
              'Polinomlar, sin x, cos x, eˣ tüm ℝ’de; rasyoneller Q(x) ≠ 0’da; ²ᵏ√u fonksiyonu u ≥ 0’da; ln u fonksiyonu u > 0’da; tan x ise x ≠ π/2 + kπ noktalarında süreklidir.',
              R`D_{\ln u}=\{u>0\},\qquad D_{\sqrt{u}}=\{u\ge 0\},\qquad D_{P/Q}=\{Q\ne 0\}`
            ),
            gs(
              'Süreklilik cebiriyle karma ifadelerin sürekliliğini tek adımda gerekçele',
              'İki sürekli fonksiyonun toplamı, farkı, çarpımı ve paydası sıfır olmayan bölümü süreklidir; bu yüzden her noktada tek tek ε–δ kanıtı yapmaya gerek kalmaz.',
              R`f(x)=\frac{\sqrt{9-x^2}}{x-1}:\quad 9-x^2\ge 0\ \text{ve}\ x-1\ne 0\ \Longrightarrow\ [-3,1)\cup(1,3]`
            ),
            gs(
              'Kapalı aralık uçlarında tek taraflı sürekliliği açıkça doğrula',
              'f ∈ C[a, b] göstermek için a’da lim[x→a⁺] f(x) = f(a) ve b’de lim[x→b⁻] f(x) = f(b) eşitliklerini yaz; bu adım √(r² − x²) gibi yarım çember fonksiyonlarında zorunludur.',
              R`\lim_{x\to -3^+}\sqrt{9-x^2}=0=g(-3),\qquad \lim_{x\to 3^-}\sqrt{9-x^2}=0=g(3)`
            )
          ],
          {
            question: 'f(x) = ln(x − 2)/(x² − 9) fonksiyonunun sürekli olduğu en geniş küme nedir?',
            answer: '(2, 3) ∪ (3, ∞) kümesidir. Logaritma için x − 2 > 0 yani x > 2 gerekir; payda x² − 9 = (x − 3)(x + 3) ≠ 0 koşulu ise bu aralıktan x = 3 noktasını çıkarır (x = −3 zaten x > 2 dışındadır).',
            latex: R`x-2>0\ \text{ve}\ x^2-9\ne 0\ \Longrightarrow\ D_f=(2,3)\cup(3,\infty)`
          }
        ),
        deepDive: deep(
          [
            'Sürekliliğin özü, lim[x→a] f(x) = f(lim[x→a] x) yani limit işleminin fonksiyonla yer değiştirebilmesidir. Sürekli bir fonksiyonun girdisindeki küçük bir ölçüm hatası, çıktıda da kontrollü ve küçük bir sapma yaratır; bu yüzden fiziksel yasaları modelleyen eğrilerin neredeyse tamamı parça parça süreklidir.',
            'Süreklilik cebiri doğrudan limit kurallarının bir sonucudur: örneğin f ve g, a’da sürekli ve g(a) ≠ 0 ise lim[x→a] (f/g)(x) = [lim f(x)]/[lim g(x)] = f(a)/g(a) = (f/g)(a) elde edilir. Bölüm kuralında g(a) ≠ 0 koşulunun yerel işaret koruma sayesinde a’nın bir komşuluğunda da g(x) ≠ 0 sağladığına dikkat et.',
            'Önemli bir terminoloji inceliği: f(x) = 1/x fonksiyonu “kendi tanım kümesi ℝ − {0} üzerinde süreklidir”, ancak “ℝ üzerinde sürekli değildir” (x = 0’da süreksizdir). Aynı biçimde f(x) = √(9 − x²) fonksiyonu x = −3’te iki taraflı sürekli olmasa da (soldan tanımlı değil), kapalı [−3, 3] aralığında sürekli yani C[−3, 3] sınıfındadır.'
          ],
          'Bir fonksiyonun tek bir noktada, açık/kapalı bir aralıkta veya en geniş kümede sürekliliğini belirlerken.',
          [
            'İç nokta sürekliliği: f(a) tanımlı + lim[x→a] f(x) sonlu mevcut + lim[x→a] f(x) = f(a).',
            'Kapalı aralık C[a, b]: (a, b)’de süreklilik + a’da sağdan + b’de soldan süreklilik.',
            'ε–δ biçimi: ∀ε > 0 ∃δ > 0 ∀x ∈ D_f (|x − a| < δ ⇒ |f(x) − f(a)| < ε).',
            'Temel sınıflar: polinom, rasyonel, köklü, trigonometrik, üstel, logaritmik ve ters trig fonksiyonlar doğal tanım kümelerinde süreklidir.'
          ],
          'f(x) = √(9 − x²)/(x − 1) fonksiyonunun en geniş süreklilik kümesini bul ve g(x) = √(9 − x²) fonksiyonunun [−3, 3] kapalı aralığında sürekli olduğunu göster.',
          [
            p('Doğal tanım kümesini kur: karekök içi 9 − x² ≥ 0 ⇒ x ∈ [−3, 3] ve payda x − 1 ≠ 0 ⇒ x ≠ 1.', R`D_f=[-3,1)\cup(1,3]`),
            p('Açık (−3, 1) ve (1, 3) aralıklarında pay √(9 − x²) ve sıfırdan farklı payda x − 1 sürekli olduğundan bölüm f süreklidir.', R`x\in(-3,1)\cup(1,3)\ \Longrightarrow\ f\text{ sürekli}`),
            p('Uç noktaları tek taraflı kontrol et: x = −3’te sağdan, x = 3’te soldan limit nokta değerine eşittir.', R`\lim_{x\to -3^+}f(x)=\frac{0}{-4}=0=f(-3),\qquad \lim_{x\to 3^-}f(x)=\frac{0}{2}=0=f(3)`),
            p('Sonuç: f fonksiyonu [−3, 1) ∪ (1, 3] üzerinde süreklidir (x = 1’de süreksiz). Paydasız g(x) = √(9 − x²) ise (−3, 3)’te iki taraflı ve ±3 uçlarında tek taraflı sürekli olduğundan g ∈ C[−3, 3] sağlanır.', R`f\in C\bigl([-3,1)\cup(1,3]\bigr),\qquad g(x)=\sqrt{9-x^2}\in C[-3,3]`)
          ],
          'Uç nokta x = −3’te soldan tanımlı olmadığı için √(9 − x²) fonksiyonunu [−3, 3] aralığında süreksiz ilan etmek.'
        )
      },

      'Süreksizlik çeşitleri': {
        body: 'Bir fonksiyonun a noktasında süreksiz olması dört temel biçimde ortaya çıkar ve türün doğru adı mutlaka sağ–sol limitlere bakılarak konur. (1) Giderilebilir süreksizlikte sonlu iki taraflı limit lim[x→a] f(x) = L ∈ ℝ vardır, fakat f(a) tanımsızdır ya da f(a) ≠ L’dir; yalnızca f(a) := L atamasıyla süreklilik sağlanır. (2) Sıçrama süreksizliğinde sağ ve sol limitlerin ikisi de sonlu reel sayıdır fakat farklıdır (örneğin her tam sayıda ⌊x⌋, sıfırda |x|/x ve arctan(1/x)). (3) Sonsuz süreksizlikte tek taraflı limitlerden en az biri +∞ veya −∞’dur (örneğin 1/x, 1/x², ln|x| ve x = 0’da sol limiti 0 ama sağ limiti +∞ olan e^(1/x)). (4) Esas (salınımlı) süreksizlikte ise en az bir yanda sonlu da sonsuz da olmayan salınımlı davranış vardır (örneğin x = 0’da sin(1/x)); hiçbir tek-nokta ataması son üç türü onaramaz.',
        formulaLatex: [
          R`\text{Giderilebilir: }\lim_{x\to a}f(x)=L\in\mathbb{R},\ f(a)\ne L\text{ veya tanımsız};\qquad \text{Sıçrama: }\lim_{x\to a^-}f\ne\lim_{x\to a^+}f\ (\text{ikisi sonlu})`,
          R`\text{Sonsuz: }\lim_{x\to a^-}f=\pm\infty\ \text{veya}\ \lim_{x\to a^+}f=\pm\infty\quad\Bigl(\text{ör. }\lim_{x\to 0^-}e^{1/x}=0,\ \lim_{x\to 0^+}e^{1/x}=+\infty\Bigr)`,
          R`\text{Esas/Salınımlı: }\lim_{x\to 0}\sin\!\left(\frac{1}{x}\right)\text{ (ne sonlu ne }\pm\infty\text{)};\qquad \lim_{x\to 0^{\pm}}\arctan\!\left(\frac{1}{x}\right)=\pm\frac{\pi}{2}\ (\text{sıçrama})`
        ],
        tip: 'Paydayı sıfır yapan her nokta sonsuz süreksizlik değildir: ortak çarpan sadeleşiyorsa giderilebilir delik, e^(1/x) gibi tek yanı +∞ ise sonsuz, arctan(1/x) gibi iki yanı farklı sonlu ise sıçramadır.',
        guide: guide(
          'Giderilebilir, sıçrama, sonsuz ve esas (salınımlı) süreksizlik türlerini sağ–sol limit karar ağacıyla hatasız sınıflandırmak.',
          [
            gs(
              'Aday süreksizlik noktalarını belirle',
              'Paydayı sıfır yapan noktaları, parçalı tanımın birleşme noktalarını, logaritma/kök sınırlarını ve ⌊x⌋ tam sayı noktalarını listele.',
              R`Q(a)=0,\quad \text{parçalı sınır }x=a,\quad \text{veya }\lfloor x\rfloor\text{ için }a\in\mathbb{Z}`
            ),
            gs(
              'Her aday noktada sol ve sağ limitleri ayrı hesapla',
              'Sınıflandırmayı f(a)’ya bakarak değil, önce lim[x→a⁻] f(x) ve lim[x→a⁺] f(x) çiftine bakarak yap.',
              R`L_-=\lim_{x\to a^-}f(x),\qquad L_+=\lim_{x\to a^+}f(x)`
            ),
            gs(
              'Dörtlü sınıflandırma karar ağacını uygula',
              'L₋ = L₊ ∈ ℝ (ve f(a) ≠ L veya eksik) ⇒ giderilebilir; L₋, L₊ ∈ ℝ ama L₋ ≠ L₊ ⇒ sıçrama; en az biri ±∞ ⇒ sonsuz; en az biri salınıp limit vermiyorsa ⇒ esas (salınımlı).',
              R`L_-=L_+\in\mathbb{R}\Rightarrow\text{giderilebilir};\quad L_-\ne L_+\in\mathbb{R}\Rightarrow\text{sıçrama};\quad \pm\infty\Rightarrow\text{sonsuz}`
            ),
            gs(
              'Onarılabilirlik kontrolü yap',
              'Yalnız giderilebilir süreksizlikte f(a) := L yeni ataması sürekli uzantı verir; sıçrama, sonsuz ve salınımlı süreksizlikler tek bir nokta değeriyle giderilemez.',
              R`\tilde{f}(x)=\begin{cases}f(x),&x\ne a\\L,&x=a\end{cases}\ \text{yalnız giderilebilir türde süreklidir}`
            )
          ],
          {
            question: 'f(x) = arctan(1/x) fonksiyonunun x = 0 noktasındaki süreksizlik türü nedir?',
            answer: 'Sıçrama süreksizliğidir (sıçrama büyüklüğü π). x → 0⁻ iken 1/x → −∞ olduğundan arctan(1/x) → −π/2; x → 0⁺ iken 1/x → +∞ olduğundan arctan(1/x) → +π/2 bulunur. Her iki yön limiti sonlu ve farklıdır.',
            latex: R`\lim_{x\to 0^-}\arctan\!\left(\frac{1}{x}\right)=-\frac{\pi}{2}\ne +\frac{\pi}{2}=\lim_{x\to 0^+}\arctan\!\left(\frac{1}{x}\right)`
          }
        ),
        deepDive: deep(
          [
            'Süreksizlikleri dört sınıfa ayırmak, grafikteki geometrik davranışı ve onarılabilirliği tek kelimede özetler. Giderilebilir süreksizlikte eğri iki taraftan aynı (a, L) noktasına kusursuz yaklaşır, yalnız tam o noktada bir iğne ucu kadar boşluk veya kayık nokta vardır. Sıçramada ise eğri bir yükseklikten diğerine aniden atlar.',
            'Sık karıştırılan iki sınır örneği özellikle dikkat ister: e^(1/x) fonksiyonunda sol limit 0 sonlu çıkmasına karşın sağ limit +∞ olduğundan bu bir “sıçrama” değil, en az bir yanda sınırsız patlama içerdiği için “sonsuz süreksizlik”tir (ve x = 0 düşey asimptottur). Buna karşılık sin(1/x) fonksiyonu 0 çevresinde xₙ = 1/(π/2 + 2nπ) dizisi boyunca hep +1, yₙ = 1/(−π/2 + 2nπ) dizisi boyunca hep −1 değerini alır; bu yüzden ne sonlu ne de sonsuz tek taraflı limit vardır (esas/salınımlı süreksizlik).',
            'Rasyonel f(x) = P(x)/Q(x) fonksiyonlarında ise durum çok temizdir: P ve Q sadeleştirildikten sonra x = a çarpanı paydadan tamamen kalkıyorsa giderilebilir süreksizlik, paydada en az birinci dereceden kalıyorsa sonsuz süreksizlik (düşey asimptot) oluşur; rasyonel fonksiyonlarda sıçrama veya salınımlı süreksizlik ortaya çıkmaz.'
          ],
          '“Fonksiyonun süreksizlik noktalarını bulup türlerini sınıflandırınız” veya “hangi noktada sürekli genişletilebilir?” sorularında.',
          [
            'Giderilebilir: L₋ = L₊ = L ∈ ℝ mevcut, yalnız f(a) eksik ya da L’den farklı (onarılabilir).',
            'Sıçrama: L₋, L₊ ∈ ℝ sonlu ama L₋ ≠ L₊ (ör. ⌊x⌋, |x|/x, arctan(1/x)).',
            'Sonsuz: L₋ veya L₊ değerlerinden en az biri ±∞ (ör. 1/x, 1/x², e^(1/x)).',
            'Esas/Salınımlı: en az bir yanda ne sonlu ne ±∞ limit var (ör. sin(1/x), cos(1/x)).',
            'Onarılabilirlik: tek nokta ataması f(a) := L yalnızca giderilebilir türü düzeltir.'
          ],
          'f(x) = (x² − 1)/(x³ − x² − 2x) fonksiyonunun tüm süreksizlik noktalarını sınıflandır; ayrıca g(x) = e^(1/x) ve h(x) = sin(1/x) için x = 0 türünü belirle.',
          [
            p('f(x)’in pay ve paydasını çarpanlarına ayırarak tüm payda köklerini (x = −1, 0, 2) çıkar.', R`f(x)=\frac{(x-1)(x+1)}{x(x-2)(x+1)}=\frac{x-1}{x(x-2)}\qquad(x\ne -1,0,2)`),
            p('x = −1’de ortak (x + 1) çarpanı sadeleştiğinden sonlu iki taraflı limit mevcuttur: x = −1 giderilebilir süreksizliktir (f(−1) := −2/3 ile giderilir).', R`\lim_{x\to -1}f(x)=\frac{-1-1}{(-1)(-3)}=-\frac{2}{3}\in\mathbb{R}\ \Longrightarrow\ x=-1\text{ giderilebilir}`),
            p('x = 0 ve x = 2’de pay sıfırdan farklı (sırasıyla −1 ve +1), payda 0’a gittiğinden her iki noktada da sonsuz süreksizlik (düşey asimptot) vardır.', R`\lim_{x\to 0^{\pm}}f(x)=\pm\infty,\qquad \lim_{x\to 2^{\pm}}f(x)=\pm\infty\ \Longrightarrow\ x=0,\ 2\text{ sonsuz}`),
            p('g(x) = e^(1/x) için sol limit 0, sağ limit +∞ olduğundan x = 0 sonsuz süreksizliktir; h(x) = sin(1/x) ise −1 ile 1 arasında sonsuz kez salındığından esas (salınımlı) süreksizliktir.', R`\lim_{x\to 0^-}e^{1/x}=0,\ \lim_{x\to 0^+}e^{1/x}=+\infty\ (\text{sonsuz});\qquad \lim_{x\to 0}\sin(1/x)\text{ yok (esas/salınımlı)}`)
          ],
          'e^(1/x) fonksiyonunun sol limiti 0 olduğu için x = 0’ı sıçrama sanmak ya da (x + 1) sadeleşmesini görmeyip x = −1’i düşey asimptot ilan etmek.'
        )
      },

      'Parçalı fonksiyonda parametre seçimi': {
        body: 'Parçalı tanımlı bir fonksiyonun tüm ℝ’de (veya verilen aralıkta) sürekli olması için iki aşamalı kontrol gerekir: önce her bir açık dalın kendi iç bölgesinde doğal tanım kısıtını bozmadığı (payda sıfırı, negatif karekök, pozitif olmayan logaritma olmadığı) doğrulanır; ardından her birleşme noktasında sol limit, sağ limit ve nokta değeri birbirine eşitlenir. İki birleşme noktalı (c₁ < c₂) sorularda her birleşme bir doğrusal denklem üretir ve a, b parametreleri 2×2 denklem sisteminden birlikte çözülür. YTÜ sınavlarında sıkça parçalı dallardan biri sin(kx)/x, (1 − cos x)/x² veya köklü eşlenik içeren bir 0/0 belirsizliği taşır; bu yüzden yön limitini almak için önce 0/0 limiti hesaplanır, sonra süreklilik eşitliğine yerleştirilir. Bazı sorularda ise denklem sistemi çelişki üretir ve sürekli yapan hiçbir parametre değeri bulunmaz.',
        formulaLatex: [
          R`x=c_1:\ \lim_{x\to c_1^-}f(x)=f(c_1)=\lim_{x\to c_1^+}f(x),\qquad x=c_2:\ \lim_{x\to c_2^-}f(x)=f(c_2)=\lim_{x\to c_2^+}f(x)`,
          R`\text{0/0 dalı örneği: }\lim_{x\to 0^-}\left(\frac{\sin 3x}{x}+a\right)=3+a,\qquad \lim_{x\to 2^+}\left(\frac{4(\sqrt{x+2}-2)}{x-2}+5\right)=6`,
          R`\text{Tam kontrol: tüm açık dallarda iç süreklilik }\wedge\text{ tüm birleşme noktalarında üçlü eşitlik}`
        ],
        tip: 'Yalnız birleşme noktalarında a ve b’yi eşitleyip durma; her parçanın kendi açık aralığında paydasını sıfır yapan veya kökünü bozan bir iç nokta olup olmadığını mutlaka denetle.',
        guide: guide(
          'İki birleşmeli ve 0/0 limitli parçalı fonksiyonlarda a, b parametre sistemini kurup çözmek ve açık dalların iç sürekliliğini doğrulamak.',
          [
            gs(
              'Her açık dalın kendi bölgesindeki iç sürekliliğini kontrol et',
              'Örneğin x ≥ 1 dalında 1/(x − 2) varsa x = 2 iç noktası o dalda yer aldığından hiçbir parametre f’yi tüm ℝ’de sürekli yapamaz.',
              R`x\ge 1\text{ için }\frac{1}{x-2}:\ x=2\in[1,\infty)\ \Longrightarrow\ x=2\text{’de sonsuz süreksizlik}`
            ),
            gs(
              'Her birleşme noktasında yön kurallarını doğru eşleştir',
              'x < c dalından yalnız sol limit, x > c dalından yalnız sağ limit, eşitlik (=) içeren daldan nokta değeri f(c) alınır.',
              R`x<c\Rightarrow \lim_{x\to c^-},\qquad x=c\Rightarrow f(c),\qquad x>c\Rightarrow \lim_{x\to c^+}`
            ),
            gs(
              '0/0 belirsizliği taşıyan dallarda yön limitini ayrı sadeleştir',
              'Trigonometrik sin(kx)/x veya köklü eşlenik içeren dallarda doğrudan x = c koyulamaz; önce sadeleştirme ile sonlu yön limitini hesapla.',
              R`\lim_{x\to 2^+}\frac{\sqrt{x+2}-2}{x-2}=\lim_{x\to 2^+}\frac{1}{\sqrt{x+2}+2}=\frac{1}{4}`
            ),
            gs(
              'Kurulan doğrusal sistemi çöz ve geri kontrol yap',
              'c₁ ve c₂ noktalarından gelen iki denklemi birlikte çöz; bulduğun a, b değerlerini özgün parçalı fonksiyona yerleştirerek tüm birleşmelerde üçlü eşitliği doğrula.',
              R`\begin{cases}b-a=3\\2a+b=6\end{cases}\ \Longrightarrow\ 3a=3\ \Longrightarrow\ a=1,\ b=4`
            )
          ],
          {
            question: 'x < 1 için 2x + k ve x ≥ 1 için 1/(x − 2) olarak verilen fonksiyon k = −3 seçilince tüm ℝ’de sürekli olur mu?',
            answer: 'Hayır! k = −3 seçimi x = 1 birleşme noktasında sol limiti (2 − 3 = −1) sağ limit ve f(1) = −1 ile eşitleyerek x = 1’de süreklilik sağlar; ancak x = 2 noktası ikinci parçanın (x ≥ 1) içindedir ve orada payda sıfır olduğundan fonksiyon x = 2’de süreksiz kalır.',
            latex: R`k=-3:\ \lim_{x\to 1^-}f(x)=-1=f(1)=\lim_{x\to 1^+}f(x),\quad\text{fakat }2\in[1,\infty)\text{ ve }\lim_{x\to 2^{\pm}}\frac{1}{x-2}=\pm\infty`
          }
        ),
        deepDive: deep(
          [
            'Parçalı fonksiyon parametre soruları, limit hesaplama teknikleriyle süreklilik tanımını aynı potada eriten en yaygın 1. vize soru tipidir. Birleşme noktası tek olduğunda (örneğin yalnız x = c) iki parametrenin çözülebilmesi için ya x = c ayrı bir dal olarak verilmiş olmalı (üç ifade iki bağımsız eşitlik verir) ya da tek bir dalın içinde ayrıca bir 0/0 gerekliliği bulunmalıdır.',
            'İki birleşme noktası (c₁ ve c₂) verildiğinde her birleşme noktası birer denklem üreterek a ve b için 2×2 doğrusal sistem oluşturur. Sistemin determinantı sıfırsa ya sonsuz çözüm (örneğin sabit bir bağ) ya da çelişkili denklem nedeniyle “hiçbir a, b için sürekli değildir” sonucu çıkabilir; bu yüzden sistemi mekanik çözmeden önce tutarlılığını okumak önemlidir.',
            'Çoğu öğrencinin gözden kaçırdığı ikinci kritik kontrol, dalların iç noktalarıdır. Bir fonksiyonun x = c₁ ve x = c₂ birleşme noktalarında sürekli olması, arada kalan açık parçalarda otomatik sürekli olduğu anlamına gelmez: her açık parçanın paydasının sıfır olmadığı, çift köklerinin negatif olmadığı ve logaritma argümanlarının pozitif kaldığı tek satırla gerekçelendirilmelidir.'
          ],
          '“f(x) tüm ℝ üzerinde sürekli ise a ve b parametrelerini bulunuz” biçimindeki tek veya çok birleşmeli parçalı fonksiyon sorularında.',
          [
            'İç süreklilik: her açık dal kendi aralığında doğal tanım koşullarını sağlamalıdır.',
            'Birleşme koşulu: her sınır cᵢ’de lim[x→cᵢ⁻] f = f(cᵢ) = lim[x→cᵢ⁺] f.',
            '0/0 birleşik dalı: sınırda 0/0 çıkan dalda önce eşlenik/çarpan/trig sadeleştirmesiyle yön limiti bulunur.',
            'Sistem tutarlılığı: iki birleşme ⇒ 2×2 doğrusal sistem; çelişki çıkarsa çözüm kümesi boştur.'
          ],
          'x < 0 için sin(3x)/x + a, 0 ≤ x ≤ 2 için ax + b ve x > 2 için 4(√(x + 2) − 2)/(x − 2) + 5 olarak tanımlanan f(x) tüm ℝ’de sürekli ise a ve b kaçtır?',
          [
            p('Açık dallarda iç sürekliliği doğrula: (−∞, 0)’da x ≠ 0, (0, 2)’de polinom, (2, ∞)’da x + 2 > 4 > 0 ve x − 2 ≠ 0 olduğundan iç noktalarda sorun yoktur.', R`f\text{, }(-\infty,0)\cup(0,2)\cup(2,\infty)\text{ üzerinde süreklidir}`),
            p('x = 0 birleşmesi: sol limiti temel trigonometrik limitle hesapla ve f(0) = lim[x→0⁺] f(x) = b ile eşitle.', R`\lim_{x\to 0^-}\left(3\cdot\frac{\sin 3x}{3x}+a\right)=3+a,\qquad f(0)=b\ \Longrightarrow\ b-a=3`),
            p('x = 2 birleşmesi: sağ daldaki 0/0 belirsizliğini √(x + 2) + 2 eşleniğiyle aç ve f(2) = 2a + b ile eşitle.', R`\lim_{x\to 2^+}\left(\frac{4(x+2-4)}{(x-2)(\sqrt{x+2}+2)}+5\right)=\frac{4}{2+2}+5=6\ \Longrightarrow\ 2a+b=6`),
            p('İki denklemden oluşan sistemi çöz (b = a + 3’ü ikinci denklemde yerine koy): a = 1 ve b = 4 elde edilir.', R`2a+(a+3)=6\ \Longrightarrow\ 3a=3\ \Longrightarrow\ a=1,\qquad b=1+3=4`)
          ],
          'Sadece birleşme noktalarını kontrol edip dalların içindeki payda sıfırını atlamak ya da x < 0 dalındaki sin(3x)/x + a ifadesinde 0/0 yerine yanlışlıkla 1 + a yazmak.'
        )
      },

      'Ara Değer Teoremi ve kök varlığı': {
        body: 'Ara Değer Teoremi (IVT), kapalı [a, b] aralığında sürekli bir f fonksiyonunun f(a) ile f(b) arasındaki her k reel değerini en az bir c ∈ (a, b) noktasında almak zorunda olduğunu kanıtlar. Özel olarak k = 0 seçildiğinde Bolzano sonucu elde edilir: f ∈ C[a, b] ve f(a)·f(b) < 0 (uç değerler zıt işaretli) ise (a, b) açık aralığında en az bir f(c) = 0 kökü vardır. İki eğrinin f(x) = g(x) kesişimini göstermek için h(x) = f(x) − g(x) tanımlanır; sabit nokta teoreminde ise sürekli f : [0, 1] → [0, 1] için h(x) = f(x) − x kurularak f(c) = c sağlayan bir c ∈ [0, 1] bulunur. İkiye bölme (bisection) yöntemi, orta nokta m = (a + b)/2 işaretine bakarak kök aralığını her adımda yarıya daraltır. Ancak iki kritik uyarı asla unutulmamalıdır: teorem kökün VARLIĞINI verir ama TEKLİĞİNİ vermez, ve [a, b] içinde tek bir süreksizlik bile varsa teorem tamamen çöker.',
        formulaLatex: [
          R`f\in C[a,b],\ k\in\bigl(\min(f(a),f(b)),\,\max(f(a),f(b))\bigr)\ \Longrightarrow\ \exists\,c\in(a,b):\ f(c)=k`,
          R`\text{Bolzano: }f\in C[a,b]\ \text{ve}\ f(a)f(b)<0\ \Longrightarrow\ \exists\,c\in(a,b):\ f(c)=0`,
          R`\text{Sabit nokta: }f:[0,1]\to[0,1]\text{ sürekli}\ \Longrightarrow\ h(x)=f(x)-x\in C[0,1]\ \Longrightarrow\ \exists\,c\in[0,1]:\ f(c)=c`
        ],
        tip: 'Ara Değer Teoremini uygularken “f ∈ C[a, b] süreklidir” cümlesini mutlaka gerekçesiyle yaz; işaret değişimi tek başına kök kanıtlamaz ve teorem tekliği değil yalnız varlığı garantiler.',
        guide: guide(
          'Ara Değer Teoremiyle kök, eğri kesişimi ve sabit nokta varlığını kanıtlamak, ikiye bölme yöntemiyle aralığı daraltmak ve varsayım ihlallerini yakalamak.',
          [
            gs(
              'Denklemi tek tarafa toplayıp yardımcı h(x) fonksiyonu kur',
              'f(x) = g(x) kesişiminde h(x) = f(x) − g(x), sabit nokta f(x) = x probleminde h(x) = f(x) − x yaz; hedef artık h(c) = 0 kökü bulmaktır.',
              R`f(x)=g(x)\ \Longleftrightarrow\ h(x)=f(x)-g(x)=0`
            ),
            gs(
              'Kapalı [a, b] aralığında sürekliliği açıkça kanıtla',
              'Polinom, cos x, sin x, eˣ toplam/farkı tüm ℝ’de süreklidir; rasyonel, tan x veya ln x varsa [a, b] içinde payda sıfırı veya tanım dışı nokta bulunmadığını denetle.',
              R`h\in C[a,b]\quad\text{(aralık içinde tek bir süreksizlik bile varsa IVT geçersiz!)}`
            ),
            gs(
              'Uç işaretlerini hesaplayıp Bolzano koşulunu göster',
              'h(a) ve h(b) değerlerini (gerekirse e ≈ 2,718, π ≈ 3,14 tahminiyle veya tam kuvvet kıyasıyla) hesapla ve h(a)·h(b) < 0 olduğunu göster.',
              R`h(a)<0<h(b)\ \text{veya}\ h(a)>0>h(b)\ \Longrightarrow\ \exists\,c\in(a,b):\ h(c)=0`
            ),
            gs(
              'İkiye bölme yöntemiyle kök aralığını adım adım daralt',
              'Orta nokta m = (a + b)/2’de h(m) işaretine bak; zıt işareti koruyan yarı aralığı seç. n adımda aralık uzunluğu (b − a)/2ⁿ olur.',
              R`m=\frac{a+b}{2}:\quad h(a)h(m)<0\Rightarrow c\in(a,m),\qquad h(m)h(b)<0\Rightarrow c\in(m,b)`
            )
          ],
          {
            question: 'f(x) = x⁴ − 5x² + 4 için f(−3) = 40 > 0 ve f(3) = 40 > 0 olduğundan [−3, 3] aralığında kök olmadığı söylenebilir mi?',
            answer: 'Hayır! Ara Değer Teoremi zıt işaret olduğunda en az bir kökün varlığını garanti eder, ancak aynı işaret olduğunda kök olmadığını söylemez. Gerçekte f(x) = (x² − 1)(x² − 4) fonksiyonunun [−3, 3] içinde x = ±1 ve x = ±2 olmak üzere dört kökü vardır.',
            latex: R`f(-3)f(3)>0\ \not\Rightarrow\ \text{kök yok};\qquad x^4-5x^2+4=(x^2-1)(x^2-4)=0\Rightarrow x\in\{\pm 1,\pm 2\}\subset[-3,3]`
          }
        ),
        deepDive: deep(
          [
            'Ara Değer Teoreminin ardındaki derin gerçek, reel sayıların tamlık aksiyomudur: reel sayı doğrusunda rasyonellerdeki gibi “boşluk” yoktur. Örneğin f(x) = x² − 2 fonksiyonu [1, 2] üzerinde yalnız rasyonel sayılarda tanımlansaydı f(1) = −1 < 0 < 2 = f(2) olmasına karşın √2 ∉ ℚ olduğu için kök bulunamazdı; IVT doğrudan ℝ’nin kesintisiz yapısının bir teoremidir.',
            'Sabit nokta uygulamasında uç noktalar dikkate alınmalıdır: sürekli g : [0, 1] → [0, 1] için p(x) = g(x) − x tanımlandığında g(0) ∈ [0, 1] olduğundan p(0) = g(0) ≥ 0, g(1) ∈ [0, 1] olduğundan p(1) = g(1) − 1 ≤ 0 çıkar. Eğer p(0) = 0 veya p(1) = 0 ise sabit nokta zaten uç noktadadır; ikisi de sıfır değilse p(0) > 0 > p(1) elde edilir ve IVT açık (0, 1) içinde bir c sabit noktası üretir.',
            'Sınavda “en az bir kök vardır” ile “tam olarak bir (tek) kök vardır” soruları kesinlikle ayrılır. IVT yalnız varlığı verir; tekliği göstermek için ayrıca fonksiyonun kesin artan ya da kesin azalan olduğu (ileride f′(x) > 0 veya f′(x) < 0 ile ya da Rolle Teoremiyle) kanıtlanmalıdır.'
          ],
          'Cebirsel olarak çözülemeyen denklemlerde (eˣ = 3 − 2x, cos x = x, x⁵ + x = 1) kök/kesişim/sabit nokta varlığı kanıtlarken ve ikiye bölme yaparken.',
          [
            'Hipotez 1: f, kapalı [a, b] aralığının tamamında sürekli olmalıdır (f ∈ C[a, b]).',
            'Hipotez 2: hedef k değeri f(a) ile f(b) arasında yer almalıdır (kök için f(a)f(b) < 0).',
            'Sonuç sınırı: yalnız varlık (∃c) kanıtlar; teklik (∃!c) için kesin monotonluk ayrıca gerekir.',
            'Aynı işaret tuzağı: f(a)f(b) > 0 çıkması aralıkta kök olmadığını kanıtlamaz.',
            'Süreksizlik tuzağı: f(x) = 1/x için f(−1) = −1 < 0 < 1 = f(1) olsa da x = 0 ∈ [−1, 1] süreksizliği yüzünden kök yoktur.'
          ],
          'eˣ = 3 − 2x denkleminin (0, 1) aralığında kökü olduğunu göster, ikiye bölme yöntemiyle aralığı 1/4 uzunluğa indirge ve sürekli g : [0, 1] → [0, 1] için sabit nokta varlığını kanıtla.',
          [
            p('Yardımcı h(x) = eˣ + 2x − 3 fonksiyonunu kur; üstel ve polinom toplamı olduğundan h ∈ C[0, 1]. Uç değerler zıt işaretlidir: (0, 1)’de en az bir kök vardır.', R`h(0)=1-3=-2<0,\qquad h(1)=e+2-3=e-1>0\ \Longrightarrow\ \exists\,c\in(0,1):\ h(c)=0`),
            p('İlk ikiye bölme (m₁ = 1/2): h(1/2) = √e + 1 − 3 = √e − 2. e < 4 olduğundan √e < 2, yani h(1/2) < 0 bulunur; kök (1/2, 1) aralığındadır.', R`h\!\left(\frac{1}{2}\right)=\sqrt{e}-2<0<h(1)\ \Longrightarrow\ c\in\left(\frac{1}{2},1\right)`),
            p('İkinci ikiye bölme (m₂ = 3/4): h(3/4) = e^(3/4) − 3/2. Dördüncü kuvvetleri kıyasla: e³ > 2,7³ = 19,683 > (3/2)⁴ = 81/16 = 5,0625 olduğundan h(3/4) > 0; kök uzunluğu 1/4 olan (1/2, 3/4) aralığındadır.', R`e^3>\left(\frac{3}{2}\right)^4\ \Longrightarrow\ h\!\left(\frac{3}{4}\right)>0\ \Longrightarrow\ c\in\left(\frac{1}{2},\frac{3}{4}\right)`),
            p('Sabit nokta: sürekli g : [0, 1] → [0, 1] için p(x) = g(x) − x ∈ C[0, 1] tanımla. p(0) = g(0) ≥ 0 ve p(1) = g(1) − 1 ≤ 0 olduğundan uçta 0 değilse IVT ile bir c ∈ (0, 1) için g(c) = c bulunur.', R`p(0)=g(0)\ge 0,\quad p(1)=g(1)-1\le 0\ \Longrightarrow\ \exists\,c\in[0,1]:\ g(c)=c`)
          ],
          'f(x) = tan x üzerinde [0, π] gibi içinde x = π/2 düşey asimptotu barındıran bir aralığa zıt işaret üzerinden IVT uygulamak ya da IVT’den kökün tek olduğunu iddia etmek.'
        )
      },

      'Parçalı fonksiyonda önce süreklilik, sonra türev': {
        body: 'Bir fonksiyonun x = a noktasında türevlenebilir olması, o noktada sürekli olmasını mantıksal olarak ZORUNLU kılar (kanıt: f(x) − f(a) = [(f(x) − f(a))/(x − a)]·(x − a) → f′(a)·0 = 0). Dolayısıyla parçalı bir fonksiyonda türev aranırken İLK adım daima sürekliliği (lim[x→a⁻] f = f(a) = lim[x→a⁺] f) sağlamaktır; süreksiz bir noktada türev kesinlikle yoktur. Süreklilik sağlandıktan sonra sol türev f′_−(a) ve sağ türev f′_+(a) kesin olarak AYNI f(a) nokta değerini kullanan tek taraflı fark oranlarıyla hesaplanır. Sürekliliği denetlemeden iki dalın formül türevlerini x = a’da eşitlemek ölümcül bir hatadır: iki paralel ama kopuk doğru aynı eğime sahip olsa da türevlenebilir değildir. İnce bir teorik not: f, a’da sürekli VE lim[x→a±] f′(x) mevcutsa Ortalama Değer Teoremi bu limitin tek taraflı türeve eşit olduğunu garanti eder; fakat x² sin(1/x) örneğinde f′(0) = 0 mevcut olduğu hâlde lim[x→0] f′(x) yoktur—bu yüzden kesin ve evrensel tanım her zaman fark oranıdır.',
        formulaLatex: [
          R`f\text{, }a\text{’da türevlenebilir}\ \Longrightarrow\ f\text{, }a\text{’da sürekli}\quad\bigl(\text{karşıt tersi: süreksiz}\Rightarrow\text{türevsiz}\bigr)`,
          R`f'_-(a)=\lim_{h\to 0^-}\frac{f(a+h)-f(a)}{h},\qquad f'_+(a)=\lim_{h\to 0^+}\frac{f(a+h)-f(a)}{h}`,
          R`f'(a)\text{ mevcut}\ \Longleftrightarrow\ f\text{, }a\text{’da sürekli}\ \wedge\ f'_-(a)=f'_+(a)\in\mathbb{R}`
        ],
        tip: 'İki parçanın türev formüllerinde x = a koyup eşitlemek ancak önce süreklilik sağlandıysa ve türev limitleri mevcutsa kestirme olur; süreklilik şartını ve ortak f(a)’lı fark oranını asla atlama.',
        guide: guide(
          'Parçalı fonksiyonlarda önce süreklilik, sonra ortak f(a) ile tek taraflı fark oranı sırasını izleyerek iki parametreli türevlenebilirlik sistemlerini eksiksiz çözmek.',
          [
            gs(
              '1. Denklem: birleşme noktasında sürekliliği kur',
              'Türevlenebilirlik ⇒ süreklilik gereği önce lim[x→a⁻] f(x) = f(a) = lim[x→a⁺] f(x) eşitliğini yaz. Bu eşitlik sağlanmıyorsa f′(a) yoktur, işlem biter.',
              R`\lim_{x\to a^-}f(x)=f(a)=\lim_{x\to a^+}f(x)\qquad\text{(1. denklem)}`
            ),
            gs(
              '2. Adım: sol ve sağ fark oranlarında AYNI f(a) değerini kullan',
              'h < 0 iken f(a + h) sol daldan, h > 0 iken f(a + h) sağ daldan alınır; ancak her iki fark oranında da çıkarılan sayı aynı f(a) (yani sürekli ortak değer) olmalıdır.',
              R`f'_-(a)=\lim_{h\to 0^-}\frac{f_{\text{sol}}(a+h)-f(a)}{h},\qquad f'_+(a)=\lim_{h\to 0^+}\frac{f_{\text{sağ}}(a+h)-f(a)}{h}`
            ),
            gs(
              'Formül türevi kestirmesinin geçerlilik sınırını bil',
              'f sürekli ve dallar (a−r, a) ile (a, a+r)’de türevlenebilir olup lim[x→a±] f′(x) sonlu mevcutsa ODT gereği bu limitler f′_±(a) verir; ama türev limiti yoksa (x² sin(1/x) gibi) fark oranı tek güvenilir yoldur.',
              R`f\in C(a)\ \wedge\ \lim_{x\to a^{\pm}}f'(x)=L_{\pm}\ \Longrightarrow\ f'_{\pm}(a)=L_{\pm}\quad(\text{tersi her zaman doğru değil!})`
            ),
            gs(
              '2. Denklem: f′_−(a) = f′_+(a) eşitlemesiyle sistemi çöz',
              'Süreklilik denklemi ile tek taraflı türev eşitliğini birlikte çözerek a, b parametrelerini bul; bulduğun değerlerle hem yükseklik hem eğim uyumunu geri kontrol et.',
              R`\begin{cases}\lim_{x\to a^-}f=\lim_{x\to a^+}f=f(a)\\f'_-(a)=f'_+(a)\end{cases}\ \Longrightarrow\ \text{tek }(a,b)\text{ çözümü}`
            )
          ],
          {
            question: 'x ≠ 0 için x² sin(1/x) ve x = 0 için 0 olarak tanımlanan f fonksiyonunun f′(0) türevi var mıdır? Formül türevinin x → 0 limiti neden karar veremez?',
            answer: 'Evet, f′(0) = 0 vardır! Fark oranıyla lim[h→0] [h² sin(1/h) − 0]/h = lim[h→0] h sin(1/h) = 0 (Sıkıştırma Teoremi) bulunur. Buna karşın x ≠ 0 için f′(x) = 2x sin(1/x) − cos(1/x) ifadesinin x → 0 limiti yoktur; bu örnek fark oranı tanımının vazgeçilmez olduğunu gösterir.',
            latex: R`f'(0)=\lim_{h\to 0}\frac{h^2\sin(1/h)-0}{h}=\lim_{h\to 0}h\sin\!\left(\frac{1}{h}\right)=0,\qquad \lim_{x\to 0}\bigl(2x\sin(1/x)-\cos(1/x)\bigr)\text{ yoktur}`
          }
        ),
        deepDive: deep(
          [
            'Türevlenebilirliğin sürekliliği zorunlu kılmasının kanıtı kısacık ama çok öğreticidir: f′(a) sonlu bir sayı ise x ≠ a için f(x) − f(a) = [(f(x) − f(a))/(x − a)] · (x − a) yazılır ve x → a limiti alınır; ilk çarpan f′(a)’ya, ikinci çarpan 0’a gittiğinden f(x) − f(a) → 0 yani lim[x→a] f(x) = f(a) çıkar. Geometrik anlamı da açıktır: grafiğin bir noktada tek bir teğet doğrusuna sahip olması için önce o noktada kopmadan birleşmesi gerekir.',
            'Süreksiz bir parçalı fonksiyonda formül türevlerini eşitlemenin neden çöktüğünü somut bir örnekle görelim: x < 0 için x, x ≥ 0 için x + 1 tanımlıysa f(0) = 1’dir. Sol dalın formül türevi 1, sağ dalınki de 1’dir; ancak sol fark oranı lim[h→0⁻] (h − 1)/h = +∞ çıkar! Fark oranında ortak f(0) = 1 kullanıldığında kopma kendini hemen sonsuz eğimle ele verir.',
            'Türevlenebilirlik sonrası süreklilik kontrolünü yapan öğrenci, iki parametreli soruda her zaman düzenli bir 2×2 sistem elde eder: süreklilik yükseklikleri (konumları), türev eşitliği ise teğet eğimlerini birleştirir; böylece iki dal (a, f(a)) noktasında pürüzsüz (köşesiz) biçimde kaynaşır.'
          ],
          'Parçalı tanımlı bir fonksiyonun birleşme noktasında türevlenebilirliği sorulduğunda veya türevlenebilir yapan a, b parametreleri istendiğinde.',
          [
            'Sıra kuralı: (1) önce süreklilik denklemi, (2) sonra tek taraflı türev eşitliği f′_−(a) = f′_+(a).',
            'Ortak değer: hem sol hem sağ fark oranında çıkarılan terim aynı f(a) değeridir.',
            'Paralel kopuk doğru tuzağı: x < 0 için x, x ≥ 0 için x + 1 eşit eğimli ama süreksiz ⇒ türevsiz.',
            'ODT kestirmesi: f sürekli ve lim[x→a±] f′(x) sonlu mevcutsa f′_±(a)’ya eşittir; ancak x² sin(1/x)’te türev limiti olmadan da f′(0) = 0 vardır.'
          ],
          'x ≤ 1 için ax³ + b ve x > 1 için x² + 4x − 2 olarak tanımlanan f(x) fonksiyonu x = 1’de türevlenebilir ise a ve b kaçtır? Tek taraflı türevleri fark oranıyla doğrula.',
          [
            p('Önce x = 1’de süreklilik şartını kur: sol limit ve değer f(1) = a + b, sağ limit 1² + 4(1) − 2 = 3 olduğundan a + b = 3 olmalıdır.', R`\lim_{x\to 1^-}f(x)=a+b=f(1),\qquad \lim_{x\to 1^+}f(x)=3\ \Longrightarrow\ a+b=3`),
            p('Sağ fark oranını f(1) = 3 ile kur (h > 0 iken f(1 + h) = (1 + h)² + 4(1 + h) − 2 = 3 + 6h + h²).', R`f'_+(1)=\lim_{h\to 0^+}\frac{(3+6h+h^2)-3}{h}=\lim_{h\to 0^+}(6+h)=6`),
            p('Sol fark oranını aynı f(1) = a + b ile kur (h < 0 iken f(1 + h) − f(1) = a[(1 + h)³ − 1] = a(3h + 3h² + h³)).', R`f'_-(1)=\lim_{h\to 0^-}\frac{a(3h+3h^2+h^3)}{h}=\lim_{h\to 0^-}a(3+3h+h^2)=3a`),
            p('Türevlenebilirlik için f′_−(1) = f′_+(1) eşitliğinden 3a = 6 ⇒ a = 2, süreklilik denkleminden b = 3 − 2 = 1 bulunur (f′(1) = 6).', R`3a=6\ \Longrightarrow\ a=2,\qquad b=3-2=1\quad\bigl(f(1)=3,\ f'(1)=6\bigr)`)
          ],
          'Süreklilik denklemi a + b = 3’ü yazmadan yalnız türev formüllerinden 3a = 6 ⇒ a = 2 bulup b’yi keyfi bırakmak.'
        )
      }
    }
  };

  const additionsByModule = {
    limits: [
      {
        title: 'Bileşke fonksiyon limiti ve temel üstel–logaritmik limitler',
        body: 'Bileşke Fonksiyon Limit Teoremi şunu söyler: lim[x→a] g(x) = b sonlu limiti mevcut ve dış fonksiyon f, b noktasında SÜREKLİ ise, limit dış fonksiyonun içine geçebilir: lim[x→a] f(g(x)) = f(b) = f(lim[x→a] g(x)). Dış fonksiyon b’de süreksizse ve g(x) fonksiyonu a çevresinde sonsuz kez tam b değerini alıyorsa (örneğin g(x) = x sin(1/x)) bu geçiş bozulabilir! Bileşke limit teoremi, L’Hôpital kuralına hiç başvurmadan tüm temel üstel ve logaritmik 0/0 ile 1^∞ limitlerini kurmamızı sağlar: lim[u→0] (1 + u)^(1/u) = e (eşdeğeri lim[t→±∞] (1 + 1/t)^t = e) tanımı üzerinden ln fonksiyonunun e noktasındaki sürekliliğiyle lim[u→0] ln(1 + u)/u = 1, ardından t = eᵘ − 1 dönüşümüyle lim[u→0] (eᵘ − 1)/u = 1 ve genel tabanda lim[u→0] (aᵘ − 1)/u = ln a (a > 0) türetilir.',
        formulaLatex: [
          R`\lim_{x\to a}g(x)=b\ \text{ve}\ f\in C(b)\ \Longrightarrow\ \lim_{x\to a}f\bigl(g(x)\bigr)=f(b)=f\!\left(\lim_{x\to a}g(x)\right)`,
          R`\lim_{u\to 0}(1+u)^{1/u}=e,\qquad \lim_{t\to\pm\infty}\left(1+\frac{k}{t}\right)^t=e^k`,
          R`\lim_{u\to 0}\frac{e^u-1}{u}=1,\qquad \lim_{u\to 0}\frac{a^u-1}{u}=\ln a\ (a>0),\qquad \lim_{u\to 0}\frac{\ln(1+u)}{u}=1`
        ],
        tip: 'Bileşkede limiti dış fonksiyonun içine alabilmek için dış fonksiyonun iç limit değerinde sürekli olduğunu kontrol et; 1^∞ kalıplarında tabanı mutlaka 1 + u biçimine çevirip üssü 1/u ile eşleştir.',
        guide: guide(
          'Bileşke fonksiyon limit teoremini güvenli biçimde uygulamak ve 1^∞ ile üstel–logaritmik 0/0 limitlerini L’Hôpital olmadan değişken dönüşümüyle çözmek.',
          [
            gs(
              'Bileşke limitte dış fonksiyonun sürekliliğini denetle',
              'lim[x→a] g(x) = b bulunduktan sonra f’nin b noktasında sürekli olduğunu doğrula (örneğin ln için b > 0, √ için b ≥ 0); aksi hâlde limit içeri alınamaz.',
              R`\lim_{x\to 0}\ln\!\left(\frac{\sin x}{x}+e-1\right)=\ln(1+e-1)=\ln e=1`
            ),
            gs(
              '1^∞ belirsizliğinde tabanı 1 + u biçimine getir',
              'Taban 1’e giderken R(x) = 1 + u(x) (u(x) → 0) yaz; kuvveti [1/u(x)] · [u(x) · üs] olarak parçalayıp (1 + u)^(1/u) → e kalıbını çek.',
              R`\bigl(1+u(x)\bigr)^{v(x)}=\Bigl[\bigl(1+u(x)\bigr)^{1/u(x)}\Bigr]^{u(x)v(x)}\ \longrightarrow\ e^{\lim u(x)v(x)}`
            ),
            gs(
              'Üstel ve logaritmik 0/0 limitlerinde iç u → 0 değişkenini eşleştir',
              '(e^(kx) − 1)/x = k·(e^(kx) − 1)/(kx) → k ve ln(1 + mx)/x = m·ln(1 + mx)/(mx) → m biçiminde her terimi kendi sıfıra giden u argümanıyla dengele.',
              R`\frac{e^{kx}-1}{x}=k\cdot\frac{e^{kx}-1}{kx}\to k,\qquad \frac{\ln(1+mx)}{x}=m\cdot\frac{\ln(1+mx)}{mx}\to m`
            ),
            gs(
              'aˣ − bˣ farklarında “−1 + 1” ekle–çıkar tekniğini kullan',
              'İki farklı tabanlı üstel farkta aˣ − bˣ = (aˣ − 1) − (bˣ − 1) yazıp x ile bölmek her terimi doğrudan (aᵘ − 1)/u → ln a kalıbına indirger.',
              R`\lim_{x\to 0}\frac{a^x-b^x}{x}=\lim_{x\to 0}\left(\frac{a^x-1}{x}-\frac{b^x-1}{x}\right)=\ln a-\ln b=\ln\!\left(\frac{a}{b}\right)`
            )
          ],
          {
            question: 'lim[x→0] (e^(4x) − 1)/sin(2x) limitini L’Hôpital kullanmadan hesapla.',
            answer: '2’dir. Payı 4x ile, paydayı 2x ile eşleştirip 4x/(2x) = 2 katsayısıyla dengeleyince [(e^(4x) − 1)/(4x)] · [2x/sin(2x)] · 2 → 1 · 1 · 2 = 2 bulunur.',
            latex: R`\lim_{x\to 0}\frac{e^{4x}-1}{\sin(2x)}=\lim_{x\to 0}2\cdot\frac{e^{4x}-1}{4x}\cdot\frac{2x}{\sin(2x)}=2\cdot 1\cdot 1=2`
          }
        ),
        deepDive: deep(
          [
            'Bileşke fonksiyon limitinde dış fonksiyonun b = lim[x→a] g(x) noktasında sürekli olması kritik bir korumadır. Örneğin f(y) = 1 (y ≠ 0), f(0) = 0 (y = 0’da süreksiz) ve g(x) = x sin(1/x) seçilsin: lim[x→0] g(x) = 0 ve lim[y→0] f(y) = 1 olmasına karşın, x = 1/(nπ) noktalarında g(x) = 0 olduğu için f(g(x)) = 0, ara noktalarda ise 1 değerini alır; yani lim[x→0] f(g(x)) hiç yoktur! Eğer g(x) bir delikli komşulukta b’ye hiç eşit olmuyorsa f’nin b’de sürekli olması gerekmez (yalnız lim[y→b] f(y) yeterlidir), fakat f sürekli ise bu ek şarta hiç ihtiyaç kalmaz.',
            'Üstel ve logaritmik temel limitlerin tümü tek bir kökten — Euler sayısı e = lim[u→0] (1 + u)^(1/u) tanımından — çıkar: ln(1 + u)/u = ln((1 + u)^(1/u)) ifadesinde dış fonksiyon ln, e > 0 noktasında sürekli olduğundan bileşke limit teoremi doğrudan ln e = 1 verir. Sonra t = eᵘ − 1 dönüşümüyle u = ln(1 + t) ve u → 0 ⇔ t → 0 (üstelik u ≠ 0 ⇔ t ≠ 0!) sağlandığından (eᵘ − 1)/u = 1/[ln(1 + t)/t] → 1/1 = 1 kanıtlanır; genel tabanda aᵘ = e^(u ln a) yazılınca (aᵘ − 1)/u → ln a elde edilir.',
            'Bu zinciri bilmek yalnızca 1. vizede L’Hôpital yasakken soru çözmek için değil, (eˣ)′ = eˣ ve (ln x)′ = 1/x türev kurallarını döngüsel olmayan biçimde kanıtlamak için de zorunludur.'
          ],
          'L’Hôpital öncesi (1 + k/x)^(mx) türündeki 1^∞ limitlerinde, (e^(kx) − 1)/x, (aˣ − bˣ)/x, ln(1 + kx)/x kalıplarında ve bileşke fonksiyon limitlerinde.',
          [
            'Bileşke teoremi: lim[x→a] g(x) = b ve f, b’de sürekli ⇒ lim[x→a] f(g(x)) = f(b).',
            'Süreksiz dış fonksiyon uyarısı: g(x) = b sonsuz kez tekrarlanıyorsa dış fonksiyonun süreksizliği limiti yok edebilir.',
            'Euler kalıpları: (1 + u)^(1/u) → e (u → 0) ve (1 + k/t)^t → eᵏ (t → ±∞).',
            '0/0 üstel–logaritmik üçlü: (eᵘ − 1)/u → 1, (aᵘ − 1)/u → ln a (a > 0), ln(1 + u)/u → 1 (u → 0).'
          ],
          'L’Hôpital kullanmadan (a) lim[x→0] (5ˣ − 2ˣ)/ln(1 + 3x) ve (b) lim[x→+∞] ((x + 2)/(x − 1))^(3x) limitlerini hesapla.',
          [
            p('(a) Payda −1 + 1 ekle–çıkar yap ve pay ile paydayı x ≠ 0’a bölerek temel üstel ve logaritmik kalıplara ayır.', R`\frac{5^x-2^x}{\ln(1+3x)}=\frac{\dfrac{5^x-1}{x}-\dfrac{2^x-1}{x}}{3\cdot\dfrac{\ln(1+3x)}{3x}}`),
            p('(a) devam: x → 0 iken 3x → 0 olduğundan pay ln 5 − ln 2’ye, payda 3 · 1 = 3’e gider.', R`\lim_{x\to 0}\frac{5^x-2^x}{\ln(1+3x)}=\frac{\ln 5-\ln 2}{3}=\frac{1}{3}\ln\!\left(\frac{5}{2}\right)`),
            p('(b) Tabanı 1 + u biçimine çevir: (x + 2)/(x − 1) = 1 + 3/(x − 1). Üssü 3x = 9 · [(x − 1)/3] + 3 biçiminde parçala.', R`\left(\frac{x+2}{x-1}\right)^{3x}=\left[\left(1+\frac{3}{x-1}\right)^{\frac{x-1}{3}}\right]^9\cdot\left(1+\frac{3}{x-1}\right)^3`),
            p('(b) devam: u = 3/(x − 1) → 0⁺ iken köşeli parantez e’ye, ikinci çarpan 1³ = 1’e gider; t ↦ t⁹ sürekli olduğundan bileşke limit teoremiyle sonuç e⁹ bulunur.', R`\lim_{x\to+\infty}\left(\frac{x+2}{x-1}\right)^{3x}=e^9\cdot 1^3=e^9`)
          ],
          '1^∞ belirsizliğinde taban 1’e gittiği için doğrudan 1^∞ = 1 yazmak ya da (aˣ − 1)/x limitini ln a çarpanını unutup 1 sanmak.'
        )
      },

      {
        title: 'Doğrusal olmayan ε–δ ispatları ve sonsuz limitlerin kesin tanımları',
        body: 'Doğrusal olmayan fonksiyonlarda |f(x) − L| ifadesi |x − a| · |q(x)| biçiminde x’e bağlı bir çarpan üretir; δ sayısı x’e bağlı olamayacağından iki aşamalı sınırlama tekniği δ = min(r, ε/K) kullanılır. Önce bir ön komşuluk |x − a| < r seçilerek |q(x)| ≤ K sabit üst sınırı kurulur, sonra δ = min(r, ε/K) ile iki koşul aynı anda güvenceye alınır: x² → a² için r = 1 ve K = 1 + 2|a|; 1/x → 1/a (a ≠ 0) için x = 0’dan uzak durmak amacıyla r = |a|/2 ve K = 2/a²; √x → √a (a > 0) için eşlenik ve r = a ile |√x − √a| = |x − a|/(√x + √a) ≤ |x − a|/√a ⇒ δ = min(a, ε√a) seçilir. Öte yandan sonsuz limitlerin (x → a iken +∞) kesin tanımı M–δ oyunu (∀M > 0 ∃δ > 0, 0 < |x − a| < δ ⇒ f(x) > M), sonsuzda limitlerin (x → +∞ iken L) kesin tanımı ise ε–N oyunu (∀ε > 0 ∃N > 0, x > N ⇒ |f(x) − L| < ε) ile verilir.',
        formulaLatex: [
          R`x^2\to a^2:\ \delta=\min\!\left(1,\frac{\varepsilon}{1+2|a|}\right);\quad \frac{1}{x}\to\frac{1}{a}\ (a\ne 0):\ \delta=\min\!\left(\frac{|a|}{2},\frac{a^2\varepsilon}{2}\right);\quad \sqrt{x}\to\sqrt{a}\ (a>0):\ \delta=\min\bigl(a,\varepsilon\sqrt{a}\bigr)`,
          R`\lim_{x\to a}f(x)=+\infty\ \Longleftrightarrow\ \forall\,M>0\ \exists\,\delta>0:\ \bigl(0<|x-a|<\delta\ \Rightarrow\ f(x)>M\bigr)`,
          R`\lim_{x\to+\infty}f(x)=L\ \Longleftrightarrow\ \forall\,\varepsilon>0\ \exists\,N>0:\ \bigl(x>N\ \Rightarrow\ |f(x)-L|<\varepsilon\bigr)`
        ],
        tip: '1/x → 1/a ispatında r = 1 seçme! |a| ≤ 1 olduğunda (a − 1, a + 1) aralığı x = 0’ı içine alır ve payda sıfıra kaçar; daima r = |a|/2 ile sıfırdan güvenli mesafede kal.',
        guide: guide(
          'Kuadratik, rasyonel ve köklü fonksiyonlarda δ = min(r, ε/K) iki aşamalı sınırlamasını kurmak; ayrıca M–δ (sonsuz limit) ve ε–N (sonsuzda limit) kanıtlarını yazmak.',
          [
            gs(
              'Çıktı hatasını |x − a| · |q(x)| biçiminde çarpanına ayır',
              'x² − a² = (x − a)(x + a); 1/x − 1/a = −(x − a)/(ax); köklü √x − √a için eşlenik çarpımıyla (x − a)/(√x + √a) elde et.',
              R`|\sqrt{x}-\sqrt{a}|=\frac{|x-a|}{\sqrt{x}+\sqrt{a}}\le\frac{|x-a|}{\sqrt{a}}\qquad(x\ge 0,\ a>0)`
            ),
            gs(
              'Ön yarıçap r ile |q(x)| çarpanını x’ten bağımsız K sabitiyle sınırla',
              'Polinomlarda r = 1 yeterlidir; rasyonel 1/x’te sıfıra çarpmamak için r = |a|/2 (böylece |x| > |a|/2); köklü √x’te tanım kümesi x ≥ 0 içinde kalmak için r = a seç.',
              R`|x-a|<\frac{|a|}{2}\ \Longrightarrow\ |x|>\frac{|a|}{2}\ \Longrightarrow\ \frac{1}{|a|\,|x|}<\frac{2}{a^2}`
            ),
            gs(
              'δ = min(r, ε/K) seçerek iki eşitsizliği tek hamlede birleştir',
              '0 < |x − a| < δ olduğundan hem |x − a| < r (dolayısıyla |q(x)| ≤ K) hem |x − a| < ε/K aynı anda geçerlidir; çarpım K·(ε/K) = ε verir.',
              R`\delta=\min\!\left(r,\frac{\varepsilon}{K}\right)>0\ \Longrightarrow\ |f(x)-L|=|x-a|\cdot|q(x)|<\frac{\varepsilon}{K}\cdot K=\varepsilon`
            ),
            gs(
              'Sonsuz limit (M–δ) ve sonsuzda limit (ε–N) tanımlarını hedef eşitsizliğe göre kur',
              'f(x) → +∞ için verilen M > 0 karşısında f(x) > M sağlayan δ(M) bul (f → −∞ için f(x) < −M); x → +∞ iken L için verilen ε > 0 karşısında |f(x) − L| < ε sağlayan N(ε) bul.',
              R`\lim_{x\to a}f(x)=-\infty:\ f(x)<-M;\qquad \lim_{x\to-\infty}f(x)=L:\ x<-N\Rightarrow |f(x)-L|<\varepsilon`
            )
          ],
          {
            question: 'lim[x→4] √x = 2 ispatında eşlenik kullanarak geçerli bir δ = δ(ε) seçimi yaz ve doğrula.',
            answer: 'δ = min(4, 2ε) seçilebilir. 0 < |x − 4| < δ olduğunda önce |x − 4| < 4 ⇒ 0 < x < 8 (kök tanımlı ve √x > 0) sağlanır, dolayısıyla √x + 2 > 2 olur. Eşlenikle |√x − 2| = |x − 4|/(√x + 2) < |x − 4|/2 < (2ε)/2 = ε elde edilir.',
            latex: R`\delta=\min(4,2\varepsilon):\quad 0<|x-4|<\delta\ \Longrightarrow\ x>0\ \wedge\ |\sqrt{x}-2|=\frac{|x-4|}{\sqrt{x}+2}<\frac{|x-4|}{2}<\frac{2\varepsilon}{2}=\varepsilon`
          }
        ),
        deepDive: deep(
          [
            'Doğrusal fonksiyonlarda |f(x) − L| = |m|·|x − a| eşitliğinde |m| sabiti x’e bağlı değildir; oysa x², 1/x veya √x gibi eğrilerde teğet eğimi noktadan noktaya değişir, bu yüzden hata çarpanı |q(x)| x’e bağlı çıkar. δ = min(r, ε/K) hilesinin geometrik anlamı şudur: önce a’nın r yarıçaplı bir penceresine kapanarak fonksiyonun o pencerede en fazla K kadar dik olabileceğini garanti ederiz, sonra doğrusal durumda olduğu gibi ε/K genişliğinde ikinci bir pencere açar ve ikisinin kesişimini (min) alırız.',
            'Rasyonel 1/x → 1/a kanıtında r = |a|/2 seçiminin neden zorunlu olduğu çok öğreticidir: a = 1/2 noktasında r = 1 seçersen (a − 1, a + 1) = (−1/2, 3/2) aralığı x = 0 düşey asimptotunu kapsar ve |1/x| bu aralıkta üstten sınırlanamaz! Oysa r = |a|/2 seçimi ters üçgen eşitsizliğiyle |x| = |a − (a − x)| ≥ |a| − |x − a| > |a| − |a|/2 = |a|/2 verir; böylece x sıfırdan kesin bir bariyerle ayrılır.',
            'M–δ ve ε–N tanımları ise “sonsuzluk” kelimesini hiç kullanmadan sonsuz limitleri ve sonsuzda limitleri saf sonlu eşitsizliklere çevirir. Örneğin M–δ oyununda rakip istediği kadar büyük M > 0 çıtası koyar (M = 10⁹ gibi), biz de 0 < |x − a| < δ içinde f(x)’in o çıtayı mutlaka aşacağını gösteren δ(M) üretiriz. ε–N oyununda ise rakip küçük ε > 0 verir, biz x > N eşiğinden sonra grafiğin y = L ± ε yatay şeridinden bir daha hiç çıkmayacağını gösteren N(ε) üretiriz.'
          ],
          '“x², 1/x veya √x limitini ε–δ ile kanıtlayınız” ve “sonsuz limit / sonsuzda limitin M–δ veya ε–N kesin tanımıyla gösteriniz” ispat sorularında.',
          [
            'İki aşamalı hile: önce |x − a| < r ile |q(x)| ≤ K sınırla, sonra δ = min(r, ε/K) seç.',
            'Rasyonel güvenlik: 1/x → 1/a için r = |a|/2 ⇒ |x| > |a|/2 ⇒ 1/(|a||x|) < 2/a².',
            'Kök eşleniği: √x → √a (a > 0) için r = a ⇒ x > 0 ⇒ √x + √a > √a ⇒ δ = min(a, ε√a).',
            'M–δ (sonsuz limit): ∀M > 0 ∃δ > 0, 0 < |x − a| < δ ⇒ f(x) > M (veya −∞ için f(x) < −M).',
            'ε–N (sonsuzda limit): ∀ε > 0 ∃N > 0, x > N ⇒ |f(x) − L| < ε (x → −∞ için x < −N).'
          ],
          '(a) lim[x→1/2] (1/x) = 2 limitini ε–δ ile, (b) lim[x→3] 1/(x − 3)² = +∞ limitini M–δ ile, (c) lim[x→+∞] (2x + 1)/(x + 3) = 2 limitini ε–N kesin tanımıyla kanıtla.',
          [
            p('(a) Taslak: |1/x − 2| = 2|x − 1/2|/|x|. x = 0’dan uzak durmak için r = |a|/2 = 1/4 seç: |x − 1/2| < 1/4 ⇒ 1/4 < x < 3/4 ⇒ 1/|x| < 4.', R`\left|\frac{1}{x}-2\right|=\frac{2|x-1/2|}{|x|}<8\left|x-\frac{1}{2}\right|\qquad\left(\left|x-\frac{1}{2}\right|<\frac{1}{4}\right)`),
            p('(a) Resmî ispat: Keyfi ε > 0 için δ = min(1/4, ε/8) seçelim; 0 < |x − 1/2| < δ ⇒ |1/x − 2| < 8 · (ε/8) = ε.', R`\delta=\min\!\left(\frac{1}{4},\frac{\varepsilon}{8}\right)\ \Longrightarrow\ 0<\left|x-\frac{1}{2}\right|<\delta\ \Rightarrow\ \left|\frac{1}{x}-2\right|<\varepsilon`),
            p('(b) M–δ ispatı: Keyfi M > 0 verilsin. 1/(x − 3)² > M ⇔ (x − 3)² < 1/M ⇔ |x − 3| < 1/√M (x ≠ 3). Dolayısıyla δ = 1/√M > 0 seçimi kanıtı tamamlar.', R`\delta=\frac{1}{\sqrt{M}}:\quad 0<|x-3|<\frac{1}{\sqrt{M}}\ \Longrightarrow\ (x-3)^2<\frac{1}{M}\ \Longrightarrow\ \frac{1}{(x-3)^2}>M`),
            p('(c) ε–N ispatı: Keyfi ε > 0 verilsin. x > 0 için |(2x + 1)/(x + 3) − 2| = 5/(x + 3) < 5/x. N = 5/ε > 0 seçelim: x > N ⇒ x + 3 > 5/ε ⇒ 5/(x + 3) < ε.', R`N=\frac{5}{\varepsilon}:\quad x>\frac{5}{\varepsilon}\ \Longrightarrow\ \left|\frac{2x+1}{x+3}-2\right|=\frac{5}{x+3}<\frac{5}{x}<\varepsilon`)
          ],
          '1/x → 2 (a = 1/2) ispatında r = 1 seçerek x = 0’ı komşuluğun içine almak ya da ε–N ispatında x > N iken x’in pozitif olduğunu (N > 0 seçerek) garanti etmeden x + 3 > x > 0 yazmak.'
        )
      }
    ],

    continuity: [
      {
        title: 'Bileşke sürekliliği ve Weierstrass Aşırı Değer Teoremi',
        body: 'Bileşke Fonksiyonların Sürekliliği Teoremi, iç fonksiyon g, a noktasında sürekli ve dış fonksiyon f, g(a) noktasında sürekli ise bileşke (f ∘ g)(x) = f(g(x)) fonksiyonunun da a’da sürekli olduğunu kanıtlar; böylece |f(x)|, √(f(x)) (f ≥ 0), cos(x² + 1) ve ln(x² + 1) gibi karmaşık bileşkelerin sürekliliği tek adımda elde edilir. Kapalı ve sınırlı [a, b] aralığında sürekli fonksiyonların (f ∈ C[a, b]) iki derin global özelliği vardır: Sınırlılık Teoremi gereği f, [a, b] üzerinde mutlaka sınırlıdır (∃K > 0, |f(x)| ≤ K); Weierstrass Aşırı Değer Teoremi gereği ise f, [a, b] üzerinde hem mutlak maksimum M = f(c₂) hem mutlak minimum m = f(c₁) değerine mutlaka ulaşır (m ≤ f(x) ≤ M ve IVT ile birlikte f([a, b]) = [m, M]). İki varsayımdan herhangi biri bozulursa teorem çöker: açık (0, 1) aralığında 1/x sınırsızdır ve x uç değerlere ulaşamaz; [0, 1] üzerinde tek noktada süreksiz bir fonksiyon ise supremumuna ulaşamayabilir.',
        formulaLatex: [
          R`g\in C(a)\ \text{ve}\ f\in C\bigl(g(a)\bigr)\ \Longrightarrow\ f\circ g\in C(a)\quad\bigl(\text{ör. }|g|,\ \sqrt{g}\ (g\ge 0),\ \ln(x^2+1)\bigr)`,
          R`\text{Sınırlılık: }f\in C[a,b]\ \Longrightarrow\ \exists\,K>0:\ \forall\,x\in[a,b],\ |f(x)|\le K`,
          R`\text{Weierstrass: }f\in C[a,b]\ \Longrightarrow\ \exists\,c_1,c_2\in[a,b]:\ f(c_1)\le f(x)\le f(c_2)\ \ (\forall\,x\in[a,b]),\quad f([a,b])=[m,M]`
        ],
        tip: 'Weierstrass Aşırı Değer Teoremi için İKİ hipotez birlikte şarttır: (1) aralık hem kapalı hem sınırlı [a, b] olmalı, (2) f bu aralığın tamamında sürekli olmalıdır—biri eksilirse mutlak maks/min garantisi kalkar.',
        guide: guide(
          'Bileşke sürekliliğini kullanarak karmaşık fonksiyonların C[a, b] sınıfında olduğunu kanıtlamak, Weierstrass Teoremini uygulamak ve hipotez eksildiğinde karşı örnek kurmak.',
          [
            gs(
              'Bileşke fonksiyonu iç–dış zinciri hâlinde ayrıştır ve görüntü kısıtını kontrol et',
              'g’nin [a, b] üzerindeki görüntüsünün dış fonksiyon f’nin süreklilik kümesi içinde kaldığını doğrula (örneğin ln(p(x)) için p(x) > 0, √(p(x)) için p(x) ≥ 0).',
              R`p(x)=x^2+2x+5=(x+1)^2+4\ge 4>0\ \Longrightarrow\ \ln\bigl(p(x)\bigr)\in C(\mathbb{R})`
            ),
            gs(
              'Weierstrass Teoreminin iki hipotezini ayrı ayrı işaretle',
              'Hipotez 1: aralık kapalı ve sınırlı [a, b] mi? ((a, b), [a, b) veya [0, ∞) olmaz!). Hipotez 2: f, [a, b] aralığının tüm iç ve uç noktalarında sürekli mi?',
              R`[a,b]\text{ kapalı–sınırlı}\quad\wedge\quad f\in C[a,b]\ \Longrightarrow\ \exists\,c_1,c_2\in[a,b]:\ m=f(c_1),\ M=f(c_2)`
            ),
            gs(
              'Weierstrass + IVT birleşimiyle görüntü kümesini [m, M] olarak belirle',
              'f ∈ C[a, b] hem en küçük m hem en büyük M değerini alır hem de IVT gereği aradaki her değeri tarar; dolayısıyla görüntü kümesi tam olarak [m, M] kapalı aralığıdır.',
              R`f\in C[a,b]\ \Longrightarrow\ f\bigl([a,b]\bigr)=\bigl[\min_{[a,b]}f,\ \max_{[a,b]}f\bigr]=[m,M]`
            ),
            gs(
              'Hipotezler bozulduğunda standart karşı örnekleri hazır tut',
              'Açık aralık (0, 1) için 1/x (sınırsız) veya x (sınırlı ama maks/min yok); sınırsız [0, ∞) için arctan x (sup = π/2’ye ulaşmaz); süreksiz [0, 1] için h(x) = x (x < 1), h(1) = 0 (maks yok).',
              R`g(x)=x\text{, }(0,1)\text{’de maks/min yok};\qquad h(x)=\begin{cases}x,&0\le x<1\\0,&x=1\end{cases}\Rightarrow\text{mutlak maks yok}`
            )
          ],
          {
            question: 'f(x) = e^(−x²) fonksiyonu [0, ∞) üzerinde sürekli olmasına rağmen mutlak minimuma sahip midir? Bu durum Weierstrass Teoremi ile çelişir mi?',
            answer: 'Hayır, mutlak minimumu yoktur: her x ≥ 0 için e^(−x²) > 0 olduğu hâlde x → +∞ iken e^(−x²) → 0 olduğundan 0 alt sınırına hiçbir x’te ulaşılmaz (mutlak maksimum ise f(0) = 1’dir). Weierstrass Teoremi ile çelişmez çünkü [0, ∞) aralığı sınırlı değildir.',
            latex: R`\forall\,x\ge 0:\ 0<e^{-x^2}\le 1,\qquad \lim_{x\to+\infty}e^{-x^2}=0\ \Longrightarrow\ \inf_{[0,\infty)}f=0\text{ ama mutlak min yok}`
          }
        ),
        deepDive: deep(
          [
            'Bileşke sürekliliği, Bileşke Fonksiyon Limit Teoreminin anlık bir sonucudur: g, a’da sürekli olduğundan lim[x→a] g(x) = g(a), f ise g(a)’da sürekli olduğundan lim[x→a] f(g(x)) = f(lim[x→a] g(x)) = f(g(a)) elde edilir. Özellikle mutlak değer fonksiyonu u ↦ |u| tüm ℝ’de sürekli olduğu için f sürekli ⇒ |f| sürekli olur (ancak tersi doğru değildir: x < 0’da −1, x ≥ 0’da +1 olan sıçramalı fonksiyonun mutlak değeri sabit 1 olup süreklidir!).',
            'Weierstrass Aşırı Değer Teoremi, ileride optimizasyon ve türev uygulamalarında “kapalı [a, b] aralığında mutlak maksimum ve minimum mutlaka vardır, kritik noktalar ile uç noktalardan birinde yakalanır” yönteminin temel varlık güvencesidir. Tıpkı Ara Değer Teoremi gibi Weierstrass Teoremi de reel sayıların tamlık aksiyomuna (Bolzano–Weierstrass alt dizi teoremine) dayanır; rasyonel sayılarda [0, 2] ∩ ℚ üzerinde f(x) = 1/(x² − 2) sürekli gibi görünse de √2 çevresinde sınırsız patlar.',
            'Sınavlarda sık sorulan kavramsal tuzak, “teoremin hipotezi sağlanmıyorsa sonuç kesinlikle yanlış olur” sanmaktır. Hayır: açık aralıkta veya süreksiz bir fonksiyonda mutlak ekstremum yine bulunabilir (örneğin f(x) = −x² fonksiyonunun (−1, 1) açık aralığında mutlak maksimumu x = 0’da vardır); ancak Weierstrass Teoremi bu varlığı artık GARANTİ EDEMEZ.'
          ],
          'Karmaşık bileşkelerin sürekliliğini gerekçelerken, [a, b] üzerinde mutlak maksimum/minimum varlığı kanıtlarken ve doğru/yanlış karşı örnek sorularında.',
          [
            'Bileşke sürekliliği: g ∈ C(a) ve f ∈ C(g(a)) ⇒ f ∘ g ∈ C(a).',
            'Mutlak değer yönü: f sürekli ⇒ |f| sürekli (fakat |f| sürekli ⇏ f sürekli!).',
            'Sınırlılık & Weierstrass: f ∈ C[a, b] ⇒ f sınırlıdır ve [a, b] içinde hem m = min f hem M = max f değerlerine ulaşır.',
            'Görüntü teoremi: f ∈ C[a, b] ⇒ f([a, b]) = [m, M] (kapalı ve sınırlı aralık).',
            'Karşı örnek üçlüsü: (0, 1) açık (1/x veya x), [0, ∞) sınırsız (e^(−x²) veya arctan x), [0, 1] süreksiz (x < 1’de x, x = 1’de 0).'
          ],
          'f(x) = ln(x² + 2x + 5) + |cos(x³)| fonksiyonunun [−2, 1] üzerinde mutlak maksimum ve mutlak minimuma ulaştığını kanıtla; g(x) = 1/x ((0, 1)) ve h(x) = x (0 ≤ x < 1), h(1) = 0 örneklerinde bozulan hipotezleri göster.',
          [
            p('Önce logaritmanın içindeki polinomu tam kareye tamamlayarak kesin pozitif kaldığını kanıtla.', R`p(x)=x^2+2x+5=(x+1)^2+4\ge 4>0\qquad(\forall\,x\in\mathbb{R})`),
            p('Bileşke sürekliliği: p sürekli ve p(x) > 0, ln ise (0, ∞)’da sürekli olduğundan ln(p(x)) ∈ C(ℝ). Benzer biçimde x³, cos ve |·| tüm ℝ’de sürekli olduğundan |cos(x³)| ∈ C(ℝ) ve toplam f ∈ C[−2, 1] olur.', R`f(x)=\ln(x^2+2x+5)+|\cos(x^3)|\in C[-2,1]`),
            p('[−2, 1] kapalı–sınırlı ve f ∈ C[−2, 1] olduğundan Weierstrass Teoremi en az bir c₁, c₂ ∈ [−2, 1] için f(c₁) ≤ f(x) ≤ f(c₂) ve f([−2, 1]) = [f(c₁), f(c₂)] garantiler.', R`\exists\,c_1,c_2\in[-2,1]:\quad f(c_1)=\min_{[-2,1]}f\le f(x)\le\max_{[-2,1]}f=f(c_2)`),
            p('Karşı örnekler: g(x) = 1/x için (0, 1) kapalı değildir (x → 0⁺ iken sınırsızdır, inf = 1’e de ulaşmaz). h için [0, 1] kapalı–sınırlı ama x = 1’de sıçrama süreksizliği (lim[x→1⁻] h = 1 ≠ 0 = h(1)) vardır; bu yüzden sup = 1 değerine ulaşılmaz ve mutlak maksimum yoktur.', R`g(x)=\frac{1}{x}\text{, }(0,1)\text{’de (açık)};\qquad \lim_{x\to 1^-}h(x)=1\ne 0=h(1)\ (\text{süreksiz})`)
          ],
          '|f(x)| sürekli ise f(x)’in de sürekli olduğunu varsaymak ya da (0, 1) açık aralığındaki sürekli bir fonksiyonun mutlaka maksimum ve minimuma ulaşacağını sanmak.'
        )
      }
    ]
  };

  const extraChecklistByModule = {
    limits: [
      'x → −∞ köklü farklarda önce gerçekten ∞ − ∞ belirsizliği olup olmadığını kontrol ediyorum.',
      'Bileşke limitte dış fonksiyonun sürekliliğini ve temel üstel–logaritmik limit kalıplarını kullanıyorum.',
      'Doğrusal olmayan ε–δ ispatlarında δ = min(r, ε/K) sınırlamasını, sonsuz limitlerde M–δ ve ε–N tanımlarını kuruyorum.'
    ],
    continuity: [
      'Parçalı fonksiyonda açık dalların iç sürekliliğini ve önce süreklilik sonra ortak f(a)’lı fark oranı sırasını izliyorum.',
      'Weierstrass Aşırı Değer Teoremini uygularken hem kapalı–sınırlı [a, b] aralığını hem de aralık boyunca sürekliliği doğruluyorum.'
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
      const existing = new Set(mod.sections.map((s) => s.title));
      for (const sec of additions) {
        if (!existing.has(sec.title)) {
          mod.sections.push(sec);
          existing.add(sec.title);
        }
      }
    }
    const extras = extraChecklistByModule[mod.id];
    if (Array.isArray(extras)) {
      if (!Array.isArray(mod.checklist)) mod.checklist = [];
      for (const item of extras) {
        if (!mod.checklist.includes(item)) mod.checklist.push(item);
      }
    }
  }
})();
