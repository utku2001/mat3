/* YTÜ MAT1001 Modül 6–7 (derivative-basics, derivative-rules) ileri düzey konu yükseltmeleri ve yeni bölümler. */
(() => {
  'use strict';
  const content = window.MAT1_CONTENT;
  if (!content || !Array.isArray(content.modules)) return;
  const R = String.raw;

  const step = (text, latex) => ({ text, ...(latex ? { latex } : {}) });
  const gStep = (title, body, latex) => ({ title, body, ...(latex ? { latex } : {}) });
  const makeGuide = (goal, steps, check) => ({ goal, steps, check });
  const makeDeep = (why, when, reading, question, steps, mistake) => ({
    why,
    when,
    reading,
    worked: { question, steps },
    mistake
  });

  const upgradesByModule = {
    'derivative-basics': {
      'Fark oranından türeve': {
        body: 'Bir y = f(x) eğrisi üzerindeki P(a, f(a)) ve Q(a + h, f(a + h)) noktalarını birleştiren kesen doğrunun eğimi [f(a + h) − f(a)] / h fark oranıdır. h → 0 iken Q noktası eğri boyunca P noktasına yaklaşır; bu oran sonlu bir reel sayıya yakınsıyorsa kesen doğruların sınır konumu teğet doğrusunu, limit değeri de f′(a) türevini verir. Tanımın x → a biçimi [f(x) − f(a)] / (x − a), h = x − a dönüşümüyle tamamen eşdeğerdir. Fizikte konum s(t) için bu limit anlık hız v(t) = s′(t)’dir; sınavlarda sık çıkan [f(a + kh) − f(a − mh)] / h gibi türev kılığına girmiş limitler, f′(a) mevcut olduğunda (k + m)f′(a) sonucunu verir.',
        formulaLatex: [
          R`f'(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}`,
          R`f'(a)\in\mathbb{R}\ \Longrightarrow\ \lim_{h\to 0}\frac{f(a+kh)-f(a-mh)}{h}=(k+m)f'(a)`,
          R`v_{\text{ort}}=\frac{s(t+\Delta t)-s(t)}{\Delta t},\qquad v(t)=s'(t)=\lim_{\Delta t\to 0}\frac{s(t+\Delta t)-s(t)}{\Delta t}`
        ],
        tip: 'f(a + h) ifadesini asla f(a) + h veya f(a) + f(h) yazma; [f(a + kh) − f(a − mh)] / h kısayolunu kullanmadan önce f′(a)’nın gerçekten var olduğunu mutlaka kontrol et.',
        guide: makeGuide(
          'Kesen eğiminden teğet eğimine limit geçişini, iki eşdeğer türev tanımını ve türev kılığına girmiş sınav limitlerini eksiksiz kurmak.',
          [
            gStep(
              'Kesen eğimini ve anlık hız anlamını yaz',
              'Ortalama değişim hızı iki nokta arasındaki eğimdir; h → 0 limiti ise o andaki teğet eğimini ve fiziksel anlık değişim hızını (birimi y birimi / x birimi) verir.',
              R`m_{PQ}=\frac{f(a+h)-f(a)}{h}\xrightarrow{h\to 0}f'(a)`
            ),
            gStep(
              'İki eşdeğer tanım arasında uygun olanı seç',
              'h = x − a dönüşümüyle iki tanım aynı limiti verir. Köklü veya trigonometrik ifadelerde h → 0 biçimi, x³ − a³ gibi çarpanlara ayrılan polinomlarda x → a biçimi cebiri kısaltır.',
              R`h=x-a\ \Longleftrightarrow\ \lim_{h\to 0}\frac{f(a+h)-f(a)}{h}=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}`
            ),
            gStep(
              '0/0 belirsizliğini h ≠ 0 iken sadeleştir',
              'Limit sırasında h sıfıra yaklaşır ama sıfıra eşit değildir. Parantez açma, ortak payda veya eşlenik çarpımıyla paydaki h çarpanını görünür kılıp sadeleştirmeden h = 0 yazma.',
              R`\frac{f(a+h)-f(a)}{h}\ \xrightarrow{\text{cebir}}\ \frac{h\cdot Q(a,h)}{h}=Q(a,h)\xrightarrow{h\to 0}Q(a,0)`
            ),
            gStep(
              'Türev kılığına girmiş limitleri f(a) ekleyip çıkararak aç',
              'Payda f(a + kh) − f(a − mh) varsa araya −f(a) + f(a) yerleştirip iki standart fark oranına ayır; f′(a) mevcutsa limit (k + m)f′(a) olarak çıkar.',
              R`\frac{f(a+kh)-f(a-mh)}{h}=k\,\frac{f(a+kh)-f(a)}{kh}+m\,\frac{f(a-mh)-f(a)}{-mh}\xrightarrow{h\to 0}(k+m)f'(a)`
            )
          ],
          {
            question: 'f fonksiyonu x = 2 noktasında türevlenebilir ve f′(2) = 5 ise lim[h→0] [f(2 + 3h) − f(2 − 2h)] / h limitini hesapla.',
            answer: 'Payda −f(2) + f(2) ekleyip ayırınca 3f′(2) + 2f′(2) = (3 + 2)f′(2) = 5·5 = 25 bulunur.',
            latex: R`\lim_{h\to 0}\frac{f(2+3h)-f(2-2h)}{h}=(3+2)f'(2)=5\cdot 5=25`
          }
        ),
        deepDive: makeDeep(
          [
            'Türev, “bir noktadaki eğim nedir?” gibi ilk bakışta çelişkili görünen soruyu limitle çözer: tek bir noktadan sonsuz doğru geçer, bu yüzden önce eğri üzerindeki ikinci bir Q(a + h, f(a + h)) noktasıyla kesen doğru çizilir. Q noktası P(a, f(a))’ya yaklaşırken kesen doğruların eğimleri tek bir sonlu reel sayıya kilitleniyorsa, bu sayı f′(a) türevidir ve grafiğin P noktasındaki en iyi doğrusal doğrultusunu belirler.',
            'İki tanımın eşdeğerliği basit ama güçlüdür: x = a + h alındığında x → a olması tam olarak h → 0 olmasına denk gelir. Türev kılığına girmiş [f(a + kh) − f(a − mh)] / h limitinin kanıtı da yine bu tanımdan doğar: paya −f(a) + f(a) ekleyip kesri k·[f(a + kh) − f(a)]/(kh) + m·[f(a − mh) − f(a)]/(−mh) biçiminde ayırırız. f′(a) mevcut olduğu için u = kh → 0 ve w = −mh → 0 limitleri ayrı ayrı f′(a)’ya gider ve toplam (k + m)f′(a) olur.',
            'Sınavlarda gözden kaçan en ince nokta şudur: simetrik fark oranı lim[h→0] [f(a + h) − f(a − h)] / (2h) sonlu çıksa bile f′(a) mevcut olmayabilir! Örneğin f(x) = |x| için a = 0 noktasında (|h| − |−h|)/(2h) = 0 olduğundan simetrik limit 0 çıkar, fakat |x| sıfırda türevlenemez. Bu yüzden (k + m)f′(a) formülü yalnızca f′(a)’nın var olduğu biliniyorsa geçerlidir.'
          ],
          '“Türevi limit tanımından bulunuz”, “anlık hız/değişim oranı kaçtır?” veya türev kılığına sokulmuş 0/0 limit sorularında.',
          [
            '[f(a + h) − f(a)] / h: [a, a + h] aralığındaki ortalama değişim hızı (kesen eğimi).',
            'f′(a) = lim[h→0] [f(a + h) − f(a)] / h = lim[x→a] [f(x) − f(a)] / (x − a): anlık değişim hızı (teğet eğimi).',
            'Fiziksel yorum: s(t) konum ise v(t) = s′(t) anlık hızdır; işaret hareket yönünü, |v(t)| sürati verir.',
            'Genelleştirilmiş limit: f′(a) ∈ ℝ varsa lim[h→0] [f(a + kh) − f(a − mh)] / h = (k + m)f′(a).',
            'Uyarı: Simetrik fark oranının sonlu olması tek başına f′(a)’nın varlığını kanıtlamaz (ör. f(x) = |x|, a = 0).'
          ],
          'f(x) = 1 / √(2x + 1) fonksiyonunun a = 4 noktasındaki türevini limit tanımından bul; ardından lim[h→0] [f(4 + 5h) − f(4 − h)] / h değerini hesapla.',
          [
            step(
              'Önce f(4) = 1/√9 = 1/3 ve f(4 + h) = 1/√(9 + 2h) değerleriyle fark oranını kur ve payda ortak payda al.',
              R`f'(4)=\lim_{h\to 0}\frac{\dfrac{1}{\sqrt{9+2h}}-\dfrac{1}{3}}{h}=\lim_{h\to 0}\frac{3-\sqrt{9+2h}}{3h\sqrt{9+2h}}`
            ),
            step(
              '0/0 belirsizliğini açmak için pay ve paydayı 3 + √(9 + 2h) eşleniğiyle çarp.',
              R`\frac{3-\sqrt{9+2h}}{3h\sqrt{9+2h}}\cdot\frac{3+\sqrt{9+2h}}{3+\sqrt{9+2h}}=\frac{9-(9+2h)}{3h\sqrt{9+2h}\bigl(3+\sqrt{9+2h}\bigr)}=\frac{-2h}{3h\sqrt{9+2h}\bigl(3+\sqrt{9+2h}\bigr)}`
            ),
            step(
              'h ≠ 0 olduğundan pay ve paydadaki h çarpanını sadeleştir, ardından h → 0 limitini al.',
              R`f'(4)=\lim_{h\to 0}\frac{-2}{3\sqrt{9+2h}\bigl(3+\sqrt{9+2h}\bigr)}=\frac{-2}{3\cdot 3\cdot(3+3)}=-\frac{1}{27}`
            ),
            step(
              'f′(4) = −1/27 sonlu olarak mevcut olduğundan k = 5, m = 1 için genelleştirilmiş türev limitini uygula.',
              R`\lim_{h\to 0}\frac{f(4+5h)-f(4-h)}{h}=(5+1)f'(4)=6\left(-\frac{1}{27}\right)=-\frac{2}{9}`
            )
          ],
          'f(a + h) yerine f(a) + h yazmak ya da f′(a)’nın varlığını doğrulamadan |x| gibi türevsiz fonksiyonlarda simetrik fark oranından türev sonucu çıkarmak.'
        )
      },

      'Tek taraflı türev ve süreklilik ilişkisi': {
        body: 'Bir iç x = a noktasında f′(a)’nın var olması, sağ türev f′_+(a) ve sol türev f′_−(a) limitlerinin ayrı ayrı sonlu ve birbirine eşit olmasına denktir. Temel teorem gereği a noktasında türevlenebilen her fonksiyon a’da mutlaka süreklidir; çünkü x ≠ a için f(x) − f(a) = [(f(x) − f(a))/(x − a)]·(x − a) özdeşliğinde x → a limiti f′(a)·0 = 0 verir. Devrik karşıt olarak, a’da süreksiz bir fonksiyon asla türevlenemez. Ancak süreklilik türevlenebilirliği garanti etmez: sürekli olup türevsiz kalmanın dört temel patolojisi köşe (|x|), sivri uç (x^(2/3)), düşey teğet (x^(1/3)) ve aşırı salınımdır (x sin(1/x)).',
        formulaLatex: [
          R`f'_-(a)=f'_+(a)\in\mathbb{R}\ \Longleftrightarrow\ f'(a)\text{ mevcut}`,
          R`\lim_{x\to a}\bigl[f(x)-f(a)\bigr]=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}\cdot(x-a)=f'(a)\cdot 0=0\ \Longrightarrow\ \lim_{x\to a}f(x)=f(a)`,
          R`\text{Köşe: }|x|,\quad \text{Sivri uç: }x^{2/3},\quad \text{Düşey teğet: }x^{1/3},\quad \text{Salınım: }x\sin\!\left(\tfrac{1}{x}\right)`
        ],
        tip: 'Parçalı fonksiyonda sağ ve sol parçaların türev formüllerini eşitlemeden önce mutlaka sürekliliği (sol limit = sağ limit = f(a)) kontrol et; kopuk iki paralel doğrunun eğimi eşit olsa da türev yoktur.',
        guide: makeGuide(
          'Türevlenebilirlik ⇒ Süreklilik kanıtını cebirsel olarak kurmak ve sürekli ama türevsiz dört temel patolojiyi kusursuz sınıflandırmak.',
          [
            gStep(
              'Önce sürekliliği denetle (devrik karşıt filtresi)',
              'Bir fonksiyon a noktasında süreksizse (sıçrama, delik veya sonsuz süreksizlik) fark oranı hesabı yapmaya gerek kalmadan f′(a) doğrudan yoktur.',
              R`f\text{, }a\text{’da süreksiz}\ \Longrightarrow\ f\text{, }a\text{’da türevlenemez}`
            ),
            gStep(
              'Türevlenebilir ⇒ Sürekli kanıtını kur',
              'f′(a) ∈ ℝ mevcutsa x ≠ a için f(x) − f(a) ifadesini (x − a) ile bölüp çarparak limit çarpım kuralıyla f(x) − f(a) → f′(a)·0 = 0 elde edilir.',
              R`f(x)-f(a)=\frac{f(x)-f(a)}{x-a}\,(x-a)\xrightarrow{x\to a}f'(a)\cdot 0=0`
            ),
            gStep(
              'Sağ ve sol fark oranlarını tanımdan ayrı hesapla',
              'İç noktada f′(a)’nın varlığı için hem f′_+(a) hem f′_−(a) sonlu birer reel sayı olmalı ve eşit çıkmalıdır.',
              R`f'_+(a)=\lim_{h\to 0^+}\frac{f(a+h)-f(a)}{h},\qquad f'_-(a)=\lim_{h\to 0^-}\frac{f(a+h)-f(a)}{h}`
            ),
            gStep(
              'Dört sürekli-ama-türevsiz patolojiyi ayırt et',
              'Köşede sonlu fakat farklı yön türevleri; sivri uçta zıt işaretli (±∞); düşey teğette aynı işaretli (+∞ veya −∞); aşırı salınımda ise limitin hiç oluşmaması görülür.',
              R`\begin{cases}\text{Köşe: }f'_-(a)\ne f'_+(a)\in\mathbb{R}, & \text{Sivri uç: }f'_\pm(a)=\pm\infty\\ \text{Düşey teğet: }f'_\pm(a)=+\infty\text{ (veya }-\infty\text{)}, & \text{Salınım: limit yok}\end{cases}`
            )
          ],
          {
            question: 'f(x) = x^(2/3) fonksiyonu x = 0’da sürekli olmasına rağmen hangi tür türevsizlik gösterir? Sağ ve sol fark oranı limitlerini hesaplayarak göster.',
            answer: 'h → 0⁺ için h^(2/3)/h = 1/h^(1/3) → +∞, h → 0⁻ için 1/h^(1/3) → −∞ olur. Zıt işaretli sonsuz limitler nedeniyle x = 0’da sivri uç (cusp) vardır ve f′(0) mevcut değildir.',
            latex: R`\lim_{h\to 0^+}\frac{h^{2/3}}{h}=\lim_{h\to 0^+}\frac{1}{h^{1/3}}=+\infty,\qquad \lim_{h\to 0^-}\frac{h^{2/3}}{h}=\lim_{h\to 0^-}\frac{1}{h^{1/3}}=-\infty`
          }
        ),
        deepDive: makeDeep(
          [
            'Türevlenebilirlik süreklilikten kesinlikle daha sıkı bir geometrik düzlüktür: bir eğrinin x = a noktasında sonlu eğimli tek bir teğete sahip olabilmesi için önce grafiğin o noktada kopmadan birleşmesi gerekir. Cebirsel kanıt son derece berraktır: f′(a) ∈ ℝ mevcutsa x ≠ a iken f(x) − f(a) = [(f(x) − f(a))/(x − a)]·(x − a) yazılır; her iki çarpanın x → a limiti mevcut olduğundan çarpımın limiti f′(a)·0 = 0 olur, yani lim[x→a] f(x) = f(a) sağlanır.',
            'Sürekliliğin türevlenebilirliği neden garanti etmediğini dört klasik örnek sistematik olarak gösterir: (1) Köşe (|x|, x = 0): sağ türev +1, sol türev −1; her ikisi de sonlu ama eşit değil. (2) Sivri uç (x^(2/3), x = 0): fark oranı h^(−1/3) sağdan +∞, soldan −∞’a gider; grafik sivri bir gaga gibi bükülür. (3) Düşey teğet (x^(1/3), x = 0): fark oranı h^(−2/3) her iki yandan +∞’a gider; x = 0 düşey teğet doğrusudur ama sonlu türev yoktur.',
            '(4) Aşırı salınım (x ≠ 0 için x sin(1/x), f(0) = 0): Sıkıştırma Teoremiyle −|x| ≤ x sin(1/x) ≤ |x| olduğundan fonksiyon 0’da süreklidir, ancak fark oranı [h sin(1/h) − 0]/h = sin(1/h) sıfıra yaklaşırken −1 ile +1 arasında sonsuz kez salınır ve tek taraflı limit bile üretmez. Buna karşılık g(x) = x² sin(1/x) (g(0) = 0) için fark oranı h sin(1/h) → 0 olduğundan g′(0) = 0 mevcuttur; salınım genliğinin x² ile bastırılması türevi kurtarır.'
          ],
          'Parçalı fonksiyonların ek yerlerinde türev incelenirken, süreklilik–türev teoremi ispatlarında ve köşe/sivri uç/düşey teğet/salınım sınıflandırmasında.',
          [
            'Teorem: a’da türevlenebilir ⇒ a’da sürekli (devrik karşıt: a’da süreksiz ⇒ a’da türevsiz).',
            'Köşe (|x|): f′_−(0) = −1 ≠ +1 = f′_+(0) (sonlu ama farklı yön türevleri).',
            'Sivri uç (x^(2/3)): yön fark oranları zıt sonsuzlara (+∞ ve −∞) ıraksar.',
            'Düşey teğet (x^(1/3)): her iki yön fark oranı aynı sonsuza (+∞ veya −∞) ıraksar.',
            'Aşırı salınım (x sin(1/x), f(0) = 0): sürekli fakat [f(h)−f(0)]/h = sin(1/h) limiti yok.'
          ],
          'f(x) = { x² + 1 (x < 1); 2x (x ≥ 1) } fonksiyonunu x = 1’de, g(x) = { x sin(1/x) (x ≠ 0); 0 (x = 0) } fonksiyonunu ise x = 0’da süreklilik ve türevlenebilirlik yönünden incele.',
          [
            step(
              'f için önce x = 1’de sürekliliği denetle: sol limit, sağ limit ve fonksiyon değeri birbirine eşittir.',
              R`\lim_{x\to 1^-}(x^2+1)=2=f(1)=\lim_{x\to 1^+}(2x)\ \Longrightarrow\ f,\ x=1\text{’de sürekli}`
            ),
            step(
              'f için x = 1 noktasında sol ve sağ türevleri fark oranı tanımından hesaplayıp karşılaştır.',
              R`f'_-(1)=\lim_{h\to 0^-}\frac{[(1+h)^2+1]-2}{h}=\lim_{h\to 0^-}(2+h)=2,\qquad f'_+(1)=\lim_{h\to 0^+}\frac{2(1+h)-2}{h}=2`
            ),
            step(
              'f′_−(1) = f′_+(1) = 2 ∈ ℝ olduğundan f, x = 1’de türevlenebilirdir (f′(1) = 2). Şimdi g için x = 0’da sürekliliği Sıkıştırma Teoremiyle göster.',
              R`-|x|\le x\sin\!\left(\frac{1}{x}\right)\le |x|\ \Longrightarrow\ \lim_{x\to 0}g(x)=0=g(0)\quad (g,\ x=0\text{’da sürekli})`
            ),
            step(
              'g’nin x = 0’daki fark oranını yaz ve farklı değerlere giden iki dizi seçerek salınım nedeniyle g′(0)’ın olmadığını kanıtla.',
              R`\frac{g(h)-g(0)}{h}=\sin\!\left(\frac{1}{h}\right):\quad h_n=\frac{1}{2n\pi+\pi/2}\Rightarrow 1,\quad k_n=\frac{1}{2n\pi}\Rightarrow 0\ \Longrightarrow\ g'(0)\text{ yok}`
            )
          ],
          'Sürekli olan her fonksiyonu türevlenebilir sanmak veya parçalı fonksiyonlarda sürekliliği doğrulamadan yalnız parça türevlerinin x = a değerlerini eşitlemek.'
        )
      },

      'Teğet ve normal doğruları': {
        body: 'f fonksiyonu x = a noktasında sonlu f′(a) türevine sahipse eğrinin (a, f(a)) noktasındaki teğet doğrusu y − f(a) = f′(a)(x − a) biçimindedir. Bu teğete aynı noktada dik olan normal doğrunun eğimi f′(a) ≠ 0 için m_N = −1/f′(a) olur. Özel durumlar kritiktir: yatay teğette (f′(a) = 0, teğet y = f(a)) normal düşey x = a doğrusudur; düşey teğette (teğet x = a) normal yatay y = f(a) doğrusudur. YTÜ sınavlarının klasik tuzağı ise eğri üzerinde OLMAYAN bir dış P(x₀, y₀) noktasından çizilen teğetleri bulmaktır: burada f′(x₀) alınmaz, bilinmeyen değme noktası T(a, f(a)) tanımlanıp f′(a) = [f(a) − y₀]/(a − x₀) denklemiyle tüm a değerleri çözülür.',
        formulaLatex: [
          R`T:\ y-f(a)=f'(a)(x-a),\qquad N:\ y-f(a)=-\frac{1}{f'(a)}(x-a)\quad \bigl(f'(a)\ne 0\bigr)`,
          R`\text{Dış }P(x_0,y_0)\text{ noktasından teğet:}\quad f'(a)=\frac{f(a)-y_0}{a-x_0}\ \Longleftrightarrow\ y_0-f(a)=f'(a)(x_0-a)`,
          R`\text{Teğet eğriler: }f(a)=g(a),\ f'(a)=g'(a);\qquad \text{Dik kesişim: }f(a)=g(a),\ f'(a)g'(a)=-1`
        ],
        tip: 'Soruda verilen (x₀, y₀) noktasını önce y = f(x) denkleminde yerine koy! Sağlamıyorsa nokta eğrinin dışındadır; f′(x₀) hesaplamak kesinlikle yanlıştır, bilinmeyen değme noktası T(a, f(a)) kur.',
        guide: makeGuide(
          'Eğri üzerindeki ve dışındaki noktalardan teğet/normal denklemleri yazmak, yatay–düşey özel durumları ve eğri kesişim açılarını çözmek.',
          [
            gStep(
              'Verilen noktanın eğrinin üzerinde olup olmadığını test et',
              'y₀ = f(x₀) sağlanıyorsa nokta doğrudan değme noktasıdır; sağlanmıyorsa dış noktadan teğet problemi söz konusudur.',
              R`y_0=f(x_0)\ ?\quad\text{Evet}\Rightarrow a=x_0,\qquad\text{Hayır}\Rightarrow\text{bilinmeyen }T(a,f(a))`
            ),
            gStep(
              'Nokta–eğim denklemini ve yatay/düşey özel durumları kur',
              'f′(a) ≠ 0 için teğet eğimi m_T = f′(a), normal eğimi m_N = −1/f′(a)’dır. f′(a) = 0 iken teğet y = f(a), normal x = a olur; düşey teğette roller tersine döner.',
              R`f'(a)=0\ \Longrightarrow\ T:\ y=f(a),\quad N:\ x=a;\qquad \text{düşey teğet}\ \Longrightarrow\ T:\ x=a,\quad N:\ y=f(a)`
            ),
            gStep(
              'Dış P(x₀, y₀) noktasından çizilen teğetleri a parametresiyle çöz',
              'Değme noktası T(a, f(a))’daki teğet y − f(a) = f′(a)(x − a) doğrusu P(x₀, y₀)’dan geçmek zorundadır; x = x₀, y = y₀ koyup tüm reel a köklerini bul.',
              R`y_0-f(a)=f'(a)(x_0-a)\ \Longrightarrow\ a_1,a_2,\dots\ \text{köklerini bul ve her biri için teğet yaz}`
            ),
            gStep(
              'İki eğrinin teğet veya ortogonal kesişim koşulunu kur',
              'Kesişim noktası x = a’da önce yükseklik eşitliği f(a) = g(a) aranır; ardından teğetlik için f′(a) = g′(a), dik kesişim için f′(a)g′(a) = −1 (veya yatay–düşey teğet çifti) denetlenir.',
              R`\text{Kesişim: }f(a)=g(a),\qquad \text{Teğet: }f'(a)=g'(a),\qquad \text{Dik: }f'(a)g'(a)=-1`
            )
          ],
          {
            question: 'y = x² parabolüne dışındaki P(1, −3) noktasından çizilen teğet doğrularının değme noktalarını bul.',
            answer: 'P(1, −3) eğri üzerinde değildir (1² ≠ −3). T(a, a²) için −3 − a² = 2a(1 − a) ⇒ a² − 2a − 3 = 0 ⇒ (a − 3)(a + 1) = 0. Değme noktaları (3, 9) ve (−1, 1) olur.',
            latex: R`-3-a^2=2a(1-a)\ \Longleftrightarrow\ a^2-2a-3=0\ \Longrightarrow\ T_1(3,9),\ T_2(-1,1)`
          }
        ),
        deepDive: makeDeep(
          [
            'Teğet doğrusu, eğrinin x = a noktasındaki konumunu (a, f(a)) ve anlık doğrultusunu f′(a) birlikte taşıyan tek doğrudur. Normal doğru ise aynı noktadan geçip teğete dik olan doğrudur; optikte aynanın yüzey normali ve geometride eğriliğin yönü doğrudan normal doğru üzerinden okunur. Yatay teğet (m_T = 0) ile düşey normal (x = a) eşleşmesinde eğim formülü −1/0 tanımsızlaştığı için geometriye bakıp doğrudan x = a yazılır.',
            'Dış bir P(x₀, y₀) noktasından eğriye teğet çizildiğinde, eğrinin eğimi P’de değil henüz bilmediğimiz T(a, f(a)) değme noktasında ölçülür. T(a, f(a)) ile P(x₀, y₀)’ı birleştiren doğrunun eğimi [f(a) − y₀]/(a − x₀), T noktasındaki teğet eğimi f′(a)’ya eşit olmalıdır. Paydada bölme riskini bertaraf eden y₀ − f(a) = f′(a)(x₀ − a) denklemi çözüldüğünde tek, iki veya daha fazla değme noktası çıkabilir; her a kökü ayrı bir teğet doğrusu üretir.',
            'İki eğrinin kesişim açısı, kesişim noktasındaki teğet doğrularının arasındaki açı olarak tanımlanır. İki eğrinin teğet olması için ortak noktada f(a) = g(a) ile birlikte f′(a) = g′(a) sağlanmalıdır; yalnız türevlerin eşit olması eğrilerin paralel ama farklı yükseklikte geçmesine yol açar. Benzer şekilde ortogonal (dik) kesişimde f(a) = g(a) yanında f′(a)g′(a) = −1 (veya birinin yatay, diğerinin düşey teğet olması) gerekir.'
          ],
          'Noktada teğet/normal denklemi, belirli bir doğruya paralel/dik teğet, dış noktadan çizilen teğetler ve iki eğrinin teğet/dik kesişimi sorularında.',
          [
            'Teğet (eğri üzerinde): y − f(a) = f′(a)(x − a) — eğim sayısal f′(a) değeridir, f′(x) fonksiyonu değildir!',
            'Normal (f′(a) ≠ 0): y − f(a) = −(1/f′(a))(x − a); f′(a) = 0 ise normal düşey x = a doğrusudur.',
            'Dış P(x₀, y₀) noktasından teğet: y₀ − f(a) = f′(a)(x₀ − a) denkleminden değme apsisi a çözülür.',
            'Teğet eğriler: f(a) = g(a) ve f′(a) = g′(a); dik kesişen eğriler: f(a) = g(a) ve f′(a)g′(a) = −1.'
          ],
          'y = x² + 2x + 5 eğrisine dışındaki P(0, 1) noktasından çizilen tüm teğet doğrularını ve değme noktalarındaki normal eğimlerini bul.',
          [
            step(
              'Önce P(0, 1) noktasının eğri üzerinde olmadığını doğrula ve bilinmeyen değme noktası T(a, a² + 2a + 5) ile eğim f′(a) = 2a + 2’yi yaz.',
              R`f(0)=5\ne 1\ (\text{dış nokta}),\qquad T(a,\,a^2+2a+5),\qquad f'(a)=2a+2`
            ),
            step(
              'T noktasındaki teğet doğrusunun P(0, 1)’den geçme şartını kurup a için çöz.',
              R`1-(a^2+2a+5)=(2a+2)(0-a)\ \Longleftrightarrow\ -a^2-2a-4=-2a^2-2a\ \Longleftrightarrow\ a^2=4\ \Longrightarrow\ a=\pm 2`
            ),
            step(
              'a = 2 için değme noktası T₁(2, 13) ve eğim f′(2) = 6; teğet denklemini ve normal eğimini yaz.',
              R`T_1(2,13):\ y-13=6(x-2)\ \Longleftrightarrow\ y=6x+1,\qquad m_{N_1}=-\frac{1}{6}`
            ),
            step(
              'a = −2 için değme noktası T₂(−2, 5) ve eğim f′(−2) = −2; ikinci teğeti yazıp iki doğrunun da (0, 1)’den geçtiğini doğrula.',
              R`T_2(-2,5):\ y-5=-2(x+2)\ \Longleftrightarrow\ y=-2x+1,\qquad m_{N_2}=\frac{1}{2}`
            )
          ],
          'Dış P(x₀, y₀) noktasını doğrudan değme noktası sanıp f′(x₀) hesaplamak ya da teğet denklemine sayısal f′(a) yerine değişkenli f′(x) ifadesini yazmak.'
        )
      },

      'Lineerleştirme ve diferansiyel': {
        body: 'x = a noktasında türevlenebilir bir f fonksiyonu, a çevresindeki küçük komşulukta teğet doğrusu L(x) = f(a) + f′(a)(x − a) ile yakınsanır. Bu yerel doğrusallık kesin olarak Δy = f(a + Δx) − f(a) = f′(a)Δx + ε·Δx (Δx → 0 iken ε → 0) bağıntısıyla ifade edilir; burada dy = f′(a)dx diferansiyeli teğet üzerindeki doğrusal değişimi, Δy ise eğri üzerindeki gerçek değişimi ölçer. Yaklaşımın gerçek değerden küçük mü (alttan tahmin) yoksa büyük mü (üstten tahmin) olduğunu ikinci türev f″ belirler: f″ > 0 (yukarı konkav) ise teğet eğrinin altında kalır ve L(x) < f(x) alttan tahmin verir; f″ < 0 (aşağı konkav) ise teğet üstte kalır ve L(x) > f(x) üstten tahmin verir.',
        formulaLatex: [
          R`L(x)=f(a)+f'(a)(x-a),\qquad dy=f'(a)\,dx,\qquad \Delta y=f'(a)\,\Delta x+\varepsilon\,\Delta x\ \ (\varepsilon\to 0)`,
          R`f''>0\ \Longrightarrow\ L(x)<f(x)\ \text{(alttan tahmin)};\qquad f''<0\ \Longrightarrow\ L(x)>f(x)\ \text{(üstten tahmin)}`,
          R`x\approx 0\text{ için:}\quad \sin x\approx x,\quad e^x\approx 1+x,\quad \ln(1+x)\approx x,\quad (1+x)^k\approx 1+kx`
        ],
        tip: 'Doğrusal yaklaşımın alttan mı üstten mi olduğunu tahmin etme, kanıtla: f″ > 0 ise teğet eğrinin altındadır (alttan tahmin), f″ < 0 ise teğet üstündedir (üstten tahmin).',
        guide: makeGuide(
          'Teğet doğrusunu doğrusal yakınsama ve diferansiyel aracı olarak kurmak, Δy ile dy’yi ayırmak ve tahmin yönünü konkavlıkla kanıtlamak.',
          [
            gStep(
              'Hesabı tam bilinen en yakın dayanak noktası a’yı seç',
              'a noktasında f(a) ve f′(a) kesin olarak hesaplanabilmeli, |x − a| = |dx| farkı olabildiğince küçük kalmalıdır.',
              R`x=a+dx,\qquad f(a)\text{ ve }f'(a)\text{ kesin değerler}`
            ),
            gStep(
              'L(x) lineerleştirmesini ve dy diferansiyelini yaz',
              'Bağımsız değişken için dx = Δx alınır; doğrusal çıktı değişimi dy = f′(a)dx ve yaklaşık değer f(a + dx) ≈ f(a) + dy = L(a + dx) olur.',
              R`L(x)=f(a)+f'(a)(x-a),\qquad f(a+dx)\approx f(a)+f'(a)\,dx`
            ),
            gStep(
              'Gerçek değişim Δy ile dy arasındaki hata yapısını incele',
              'f′(a) mevcutsa ε = (Δy/Δx) − f′(a) → 0 olur; dolayısıyla Δy − dy = ε·Δx hatası Δx sıfıra giderken Δx’ten bile hızlı küçülür.',
              R`\Delta y-dy=\varepsilon\,\Delta x,\qquad \lim_{\Delta x\to 0}\frac{\Delta y-dy}{\Delta x}=0`
            ),
            gStep(
              'Tahminin alttan mı üstten mi olduğunu f″ işaretiyle kanıtla',
              'a ile x’i içeren aralıkta f″ > 0 ise grafik yukarı konkavdır ve teğet altta kalır (L(x) < f(x)); f″ < 0 ise grafik aşağı konkavdır ve teğet üstte kalır (L(x) > f(x)).',
              R`\forall t\in I,\ f''(t)>0\Rightarrow L(x)<f(x);\qquad f''(t)<0\Rightarrow L(x)>f(x)`
            )
          ],
          {
            question: 'f(x) = √x için a = 9 dayanak noktasıyla √9,18 değerini doğrusal yakınsa ve tahminin alttan mı üstten mi olduğunu f″ ile gerekçelendir.',
            answer: 'f(9) = 3, f′(9) = 1/(2√9) = 1/6 ve dx = 0,18 olduğundan √9,18 ≈ 3 + (1/6)·0,18 = 3,03 bulunur. x > 0 için f″(x) = −1/(4x^(3/2)) < 0 (aşağı konkav) olduğundan teğet eğrinin üstündedir; 3,03 üstten tahmindir.',
            latex: R`L(9{,}18)=3+\frac{1}{6}(0{,}18)=3{,}03,\qquad f''(x)=-\frac{1}{4x^{3/2}}<0\ \Longrightarrow\ 3{,}03>\sqrt{9{,}18}`
          }
        ),
        deepDive: makeDeep(
          [
            'Türevlenebilir bir eğriye (a, f(a)) noktasında mikroskopla yaklaşıldıkça eğri düzleşir ve kendi teğet doğrusu L(x) = f(a) + f′(a)(x − a) ile neredeyse çakışır. Bu nedenle lineerleştirme yalnızca bir hesap hilesi değil, türevin “en iyi doğrusal yaklaşım” anlamının doğrudan ifadesidir. Özellikle a = 0 çevresinde sin x ≈ x, eˣ ≈ 1 + x, ln(1 + x) ≈ x ve (1 + x)ᵏ ≈ 1 + kx yaklaşımları fizikte ve mühendislikte standart araçlardır.',
            'Diferansiyel dy = f′(a)dx ile gerçek değişim Δy = f(a + Δx) − f(a) arasındaki ilişki türev tanımından tek satırda çıkar: ε(Δx) = [f(a + Δx) − f(a)]/Δx − f′(a) tanımlanırsa f′(a)’nın varlığı tam olarak lim[Δx→0] ε(Δx) = 0 demektir. İki taraf Δx ile çarpıldığında kesin özdeşlik Δy = f′(a)Δx + ε·Δx elde edilir; böylece dy, Δy’nin ana doğrusal kısmıdır ve kalan ε·Δx terimi küçük |Δx| için ihmal edilebilir düzeyde küçülür.',
            'Yaklaşımın yönü (alttan mı üstten mi?) sınavların en çok puan getiren kavramsal ek sorusudur. f″(t) > 0 olan bir aralıkta eğim f′ artmaktadır; a’dan sağa giderken eğri teğetten daha dik yükselir, sola giderken teğetten daha yavaş iner ve her iki yönde de teğetin üstünde kalır (L(x) < f(x), alttan tahmin). Tersine f″(t) < 0 iken teğet eğrinin üstünde kalır (L(x) > f(x), üstten tahmin). Eğer a bir büküm noktasıysa teğet eğriyi kesip diğer tarafa geçer; bu durumda bir tarafta alttan, diğer tarafta üstten tahmin oluşur.'
          ],
          '“Lineerleştirme ile yaklaşık değer bulunuz”, “Δy ile dy’yi karşılaştırınız” ve “tahmin gerçek değerden büyük mü küçük mü?” sorularında.',
          [
            'L(x) = f(a) + f′(a)(x − a): x = a merkezli doğrusal yaklaşım (teğet doğrusu) fonksiyonu.',
            'dy = f′(a)dx: teğet üzerindeki doğrusal değişim; Δy = f(a + Δx) − f(a): eğri üzerindeki gerçek değişim.',
            'Kesin ayrışım: Δy = f′(a)Δx + ε·Δx ve Δx → 0 iken ε → 0 (türevlenebilirliğin eşdeğer biçimi).',
            'Konkavlık testi: f″ > 0 ⇒ alttan tahmin (L < f); f″ < 0 ⇒ üstten tahmin (L > f).',
            'Büküm uyarısı: a noktası büküm noktasıysa (ör. sin x için a = 0) yaklaşım yönü a’nın iki yanında işaret değiştirir.'
          ],
          'f(x) = 1/x için a = 2 noktasında L(x) lineerleştirmesini yaz, 1/(2,04) yaklaşık değerini bul, Δy ile dy’yi karşılaştır ve tahminin alttan mı üstten mi olduğunu f″ ile kanıtla.',
          [
            step(
              'a = 2 dayanak noktasında f(2) ve f′(2) değerlerini hesaplayıp L(x) doğrusunu kur.',
              R`f(2)=\frac{1}{2},\qquad f'(x)=-\frac{1}{x^2}\ \Longrightarrow\ f'(2)=-\frac{1}{4},\qquad L(x)=\frac{1}{2}-\frac{1}{4}(x-2)`
            ),
            step(
              'dx = Δx = 0,04 için diferansiyel dy’yi ve doğrusal tahmini hesapla.',
              R`dy=-\frac{1}{4}(0{,}04)=-0{,}01\ \Longrightarrow\ \frac{1}{2{,}04}\approx L(2{,}04)=0{,}5-0{,}01=0{,}49`
            ),
            step(
              'Gerçek değer 1/(2,04) = 25/51 üzerinden Δy ile dy farkını (ε·Δx terimini) karşılaştır.',
              R`\Delta y=\frac{25}{51}-\frac{1}{2}=-\frac{1}{102}\approx -0{,}009804,\qquad \Delta y-dy=\frac{1}{5100}\approx +0{,}000196`
            ),
            step(
              'İkinci türevin işaretini (0, ∞) üzerinde kontrol ederek 0,49’un alttan tahmin olduğunu kesin kanıtla.',
              R`f''(x)=\frac{2}{x^3}>0\quad (\forall x>0)\ \Longrightarrow\ L(2{,}04)=0{,}49<\frac{25}{51}=f(2{,}04)\ \text{(alttan tahmin)}`
            )
          ],
          'Yaklaşık sonuçta “≈” yerine kesin “=” yazmak, dy ile gerçek Δy’yi aynı sanmak veya f″ işaretine bakmadan tahmin yönünü rastgele söylemek.'
        )
      }
    },

    'derivative-rules': {
      'Temel kurallar ve yüksek mertebe': {
        body: 'Türev operatörü doğrusaldır: (af + bg)′ = af′ + bg′ ve her sabitin türevi sıfırdır. Kuvvet kuralı (x^α)′ = α x^(α−1) tüm tam, rasyonel ve reel üsler için geçerlidir; ancak tanım kümesi ve x = 0 sınırı dikkatle korunmalıdır: α ≤ 0 ise x = 0 zaten tanım dışıdır, 0 < α < 1 ise fonksiyon x = 0’da tanımlı olsa dahi türev formülünde x paydaya indiği için x = 0’da sonlu türev yoktur. Bir türevi yeniden türevleyerek yüksek mertebeli türevler f″, f‴, f⁽ⁿ⁾ (veya dⁿy/dxⁿ, Dⁿy) elde edilir; kinematikte konum s(t)’nin birinci türevi hız v(t), ikinci türevi ivme a(t), üçüncü türevi sarsım j(t)’dir.',
        formulaLatex: [
          R`(c)'=0,\qquad (af+bg)'=af'+bg',\qquad (x^{\alpha})'=\alpha x^{\alpha-1}\quad (\alpha<1\Rightarrow x=0\text{ dışlanır})`,
          R`f'(x)=\frac{dy}{dx},\qquad f''(x)=\frac{d^2y}{dx^2}=D^2y,\qquad f^{(n)}(x)=\frac{d^ny}{dx^n}=D^ny`,
          R`v(t)=\frac{ds}{dt},\qquad a(t)=\frac{dv}{dt}=\frac{d^2s}{dt^2},\qquad j(t)=\frac{da}{dt}=\frac{d^3s}{dt^3}`
        ],
        tip: 'f⁽ⁿ⁾(x) n. mertebeden türevdir, (f(x))ⁿ kuvveti değildir! Kesirli kuvvette α < 1 (ör. √x veya x^(1/3)) ise kuvvet kuralı x = 0’da sonlu türev üretmez.',
        guide: makeGuide(
          'Doğrusallık ve genel kuvvet kuralını tanım kümesi kısıtlarıyla uygulamak, yüksek mertebe gösterimlerini ve hız–ivme yorumunu birleştirmek.',
          [
            gStep(
              'Köklü ve kesirli terimleri c·x^α biçimine dönüştür',
              'Türev almadan önce 1/xᵏ = x⁻ᵏ ve ⁿ√(xᵐ) = x^(m/n) dönüşümlerini yapıp özgün fonksiyonun tanım kümesini kenara not et.',
              R`\frac{c}{x^k}=c\,x^{-k}\ (x\ne 0),\qquad \sqrt[n]{x^m}=x^{m/n}`
            ),
            gStep(
              'Doğrusallık ve kuvvet kuralında x = 0 sınırını denetle',
              'Her terimi ayrı türevle; α < 1 iken yeni üs α − 1 negatif olacağından x = 0 noktasında sonlu türev yoktur (irrasyonel α için x > 0 alınır).',
              R`\bigl(x^{1/2}\bigr)'=\frac{1}{2}x^{-1/2}\ (x>0),\qquad \bigl(x^{1/3}\bigr)'=\frac{1}{3}x^{-2/3}\ (x\ne 0)`
            ),
            gStep(
              'Ardışık türevlerde mertebe gösterimini koru',
              'f″ = (f′)′, f‴ = (f″)′ biçiminde ilerle; d²y/dx² gösterimi (dy/dx)² karesi değil, d/dx(dy/dx) işlemidir.',
              R`\frac{d^2y}{dx^2}=\frac{d}{dx}\!\left(\frac{dy}{dx}\right)\ne\left(\frac{dy}{dx}\right)^2`
            ),
            gStep(
              'Kinematikte hız ve ivmenin ortak işaretini oku',
              'Parçacık v(t) ve a(t) aynı işaretliyken (v·a > 0) hızlanır (sürat |v| artar); zıt işaretliyken (v·a < 0) yavaşlar.',
              R`v(t)\,a(t)>0\Rightarrow\text{hızlanıyor (}|v|\text{ artar)},\qquad v(t)\,a(t)<0\Rightarrow\text{yavaşlıyor}`
            )
          ],
          {
            question: 's(t) = t³ − 6t² + 9t (t ≥ 0) konum fonksiyonuyla hareket eden parçacığın t = 3/2 anındaki hızı ve ivmesi nedir; parçacık bu anda hızlanıyor mu yavaşlıyor mu?',
            answer: 'v(t) = 3t² − 12t + 9 ⇒ v(3/2) = −9/4 < 0; a(t) = 6t − 12 ⇒ a(3/2) = −3 < 0. Hız ve ivme aynı (negatif) işaretli olduğundan parçacık negatif yönde hızlanmaktadır.',
            latex: R`v\!\left(\frac{3}{2}\right)=-\frac{9}{4}<0,\qquad a\!\left(\frac{3}{2}\right)=-3<0\ \Longrightarrow\ v\cdot a>0\ \text{(hızlanıyor)}`
          }
        ),
        deepDive: makeDeep(
          [
            'Doğrusallık özelliği (af + bg)′ = af′ + bg′ doğrudan fark oranındaki limit yasalarından gelir; bu sayede çok terimli her ifade parçalara ayrılarak saniyeler içinde türevlenir. Kuvvet kuralı (xⁿ)′ = n x^(n−1) pozitif tam sayılarda binom açılımıyla, negatif tam sayılarda bölüm kuralıyla, rasyonel ve reel üslerde ise kapalı/logaritmik türevle kanıtlanır ve aynı cebirsel kalıbı korur.',
            'Kuvvet kuralının en kritik inceliği x = 0 noktasındaki davranışını üs α’nın büyüklüğüne göre ayırmaktır: α > 1 ise (ör. x^(3/2)) α − 1 > 0 olduğundan türev x = 0’da 0 olarak sonlu kalır (tek taraflı/iki taraflı tanım kümesine göre). Buna karşın 0 < α < 1 ise (ör. √x veya x^(1/3)) α − 1 < 0 olduğu için türev formülü 0’da paydaya düşer ve x = 0’da düşey teğet ya da sivri uç oluşur; α ≤ 0 ise 0 zaten baştan tanım dışıdır.',
            'Yüksek mertebeden türevler yalnızca sembolik tekrar değil, değişimin hızlanma biçimini ölçen fiziksel ve geometrik araçlardır. Konum s(t)’nin birinci türevi v(t) yönlü hızı, ikinci türevi a(t) ivmeyi verir. Bir öğrencinin sık düştüğü kavramsal yanılgı “a(t) < 0 ise cisim yavaşlıyor” demektir: oysa v(t) < 0 iken a(t) < 0 olması negatif yönde daha da hızlı gidildiğini, yani sürat |v(t)|’nin arttığını gösterir.'
          ],
          'Polinom, köklü, negatif üslü fonksiyonların birinci/yüksek mertebe türevlerinde ve konum–hız–ivme kinematik sorularında.',
          [
            'Doğrusallık: (af + bg)′ = af′ + bg′ ve (c)′ = 0 (sabit katsayı dışarı çıkar, sabit terim sıfırlanır).',
            'Kuvvet kuralı: (x^α)′ = α x^(α−1); α ≤ 0 veya 0 < α < 1 iken x = 0 türev kümesine alınmaz.',
            'Gösterimler: f⁽ⁿ⁾(x) = dⁿy/dxⁿ = Dⁿy (parantez içindeki (n) üs değil türev mertebesidir).',
            'Kinematik: v = s′, a = s″, j = s‴; sürat = |v|; v·a > 0 hızlanma, v·a < 0 yavaşlama.'
          ],
          'f(x) = (4x³ − 3√x + 2) / x (x > 0) fonksiyonunun f′(x), f″(x) ve f‴(x) türevlerini bölüm kuralına girmeden kuvvet biçimiyle hesapla.',
          [
            step(
              'Önce tanım kümesini belirle (√x için x ≥ 0, payda x ≠ 0 ⇒ x > 0) ve kesri terim terim bölerek kuvvet toplamına çevir.',
              R`f(x)=4x^2-3x^{-1/2}+2x^{-1}\qquad (x>0)`
            ),
            step(
              'Doğrusallık ve kuvvet kuralıyla birinci türevi al.',
              R`f'(x)=8x-3\!\left(-\frac{1}{2}\right)x^{-3/2}+2(-1)x^{-2}=8x+\frac{3}{2}x^{-3/2}-2x^{-2}`
            ),
            step(
              'Birinci türevi bir kez daha türevleyerek ikinci türevi bul (işaret değişimlerini adım adım izle).',
              R`f''(x)=8+\frac{3}{2}\!\left(-\frac{3}{2}\right)x^{-5/2}-2(-2)x^{-3}=8-\frac{9}{4}x^{-5/2}+4x^{-3}`
            ),
            step(
              'Üçüncü türevde sabit 8 sıfırlanır; kalan kuvvet terimlerini türevleyerek x > 0 üzerinde sonucu tamamla.',
              R`f'''(x)=-\frac{9}{4}\!\left(-\frac{5}{2}\right)x^{-7/2}+4(-3)x^{-4}=\frac{45}{8}x^{-7/2}-12x^{-4}\qquad (x>0)`
            )
          ],
          'd²y/dx² ikinci türevini (dy/dx)² karesi sanmak, f⁽³⁾(x) ile [f(x)]³’ü karıştırmak veya a(t) < 0 gördüğünde v(t)’nin işaretine bakmadan “yavaşlıyor” demek.'
        )
      },

      'Çarpım ve bölüm kuralı': {
        body: 'İki türevlenebilir fonksiyonun çarpımında türevlerin çarpımı alınmaz: fark oranına f(x)g(x + h) terimini ekleyip çıkararak yapılan limit kanıtı, g’nin türevlenebilirlikten gelen sürekliliği sayesinde (fg)′ = f′g + fg′ kuralını üretir. Üç çarpanda aynı kural iki kez uygulanarak (uvw)′ = u′vw + uv′w + uvw′ elde edilir. Bölüm kuralı (u/v)′ = (u′v − uv′)/v² yalnız v(x) ≠ 0 ve her iki fonksiyonun türevlenebilir olduğu noktalarda geçerlidir. Ancak her kesirde körü körüne bölüm kuralı uygulanmaz: payda tek terimliyse terim terim bölmek, pay sabit c ise c·v⁻¹ yazıp −c v′/v² almak, ortak çarpan varsa önce sadeleştirmek işlemi yarıya indirir.',
        formulaLatex: [
          R`(fg)'=f'g+fg',\qquad (uvw)'=u'vw+uv'w+uvw'`,
          R`\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}\quad \bigl(v(x)\ne 0\bigr),\qquad \left(\frac{c}{v}\right)'=-\frac{c\,v'}{v^2}`,
          R`\frac{f(x+h)g(x+h)-f(x)g(x)}{h}=\frac{f(x+h)-f(x)}{h}\,g(x+h)+f(x)\,\frac{g(x+h)-g(x)}{h}\xrightarrow{h\to 0}f'g+fg'`
        ],
        tip: 'Bölüm kuralına saldırmadan önce üç saniye dur: payda sabit mi, tek terimli mi, yoksa pay sabit c mi? Sadeleştirme sonrası başlangıçtaki yasak x değerlerini (payda köklerini) asla kaybetme.',
        guide: makeGuide(
          'Çarpım kuralının limit kanıtını, üçlü çarpım ve bölüm kuralını uygulamak; cebirsel sadeleştirmenin ne zaman bölüm kuralından üstün olduğunu seçmek.',
          [
            gStep(
              'Önce cebirsel sadeleştirme fırsatını kontrol et',
              '(x² + 1)/5 için (1/5)(x² + 1), c/v için c·v⁻¹, tek terimli payda için terim terim bölme kullan; ortak çarpan sadeleştirirken payda kökünü not et.',
              R`\left(\frac{u}{c}\right)'=\frac{u'}{c},\qquad \left(\frac{c}{v}\right)'=-\frac{c\,v'}{v^2}`
            ),
            gStep(
              'İkili ve üçlü çarpım kuralını sırayla uygula',
              'Her adımda çarpanlardan yalnızca birinin türevini alıp diğerlerini aynen koru ve tüm terimleri topla.',
              R`(uv)'=u'v+uv',\qquad (uvw)'=u'vw+uv'w+uvw'`
            ),
            gStep(
              'Bölüm kuralında v(x) ≠ 0 şartını ve pay sırasını koru',
              'Payda daima v² (türevsiz paydanın karesi!) olur; payda önce payın türevi u′v, sonra eksi işaretiyle uv′ gelir.',
              R`\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}\qquad \bigl(v(x)\ne 0\bigr)`
            ),
            gStep(
              'Soyut değer/tablo sorularında kuralları doğrudan sayılarla çalıştır',
              'f ve g’nin açık formülleri verilmese de x = a noktasındaki f(a), f′(a), g(a), g′(a) değerleri çarpım ve bölüm türevini belirler.',
              R`(fg)'(a)=f'(a)g(a)+f(a)g'(a),\qquad \left(\frac{f}{g}\right)'\!(a)=\frac{f'(a)g(a)-f(a)g'(a)}{[g(a)]^2}`
            )
          ],
          {
            question: 'f(2) = 3, f′(2) = −1, g(2) = 4 ve g′(2) = 2 verildiğine göre (fg)′(2) ile (f/g)′(2) değerlerini hesapla.',
            answer: '(fg)′(2) = (−1)(4) + (3)(2) = 2; g(2) = 4 ≠ 0 olduğundan (f/g)′(2) = [(−1)(4) − (3)(2)] / 4² = −10/16 = −5/8 bulunur.',
            latex: R`(fg)'(2)=(-1)(4)+3(2)=2,\qquad \left(\frac{f}{g}\right)'\!(2)=\frac{(-1)(4)-3(2)}{4^2}=-\frac{5}{8}`
          }
        ),
        deepDive: makeDeep(
          [
            'Çarpım kuralının geometrik bir resmi vardır: kenarları f(x) ve g(x) olan bir dikdörtgenin kenarları Δf ve Δg kadar büyüdüğünde alan artışı f·Δg + g·Δf + Δf·Δg olur; Δx’e bölüp Δx → 0 limitini aldığımızda köşedeki küçük Δf·Δg dikdörtgeni sıfıra kaybolur ve geriye f′g + fg′ kalır. Bu resim, (fg)′ = f′g′ yanılgısını bir daha dönmemek üzere ortadan kaldırır.',
            'Titiz limit kanıtında paya −f(x)g(x + h) + f(x)g(x + h) eklenip çıkarıldığında [f(x + h) − f(x)]/h · g(x + h) + f(x) · [g(x + h) − g(x)]/h elde edilir. Burada gözden kaçmaması gereken ince adım şudur: g(x + h) → g(x) diyebilmek için g’nin x’te sürekli olması gerekir ve bu süreklilik g’nin x’te türevlenebilir olmasından garantilenir. Bölüm kuralı ise u/v = u·v⁻¹ yazılıp çarpım ve (1/v)′ = −v′/v² kuralları birleştirilerek doğrudan türetilir.',
            'Sınavlarda zaman ve doğruluk kazandıran strateji şudur: (x² − 3x + 2)/(x² − 1) gibi bir kesirde pay ve paydada ortak (x − 1) çarpanı varsa sadeleştirme işlemi çok kısaltır; ancak başlangıçta x = 1 payda kökü olduğu için sadeleştirilmiş (x − 2)/(x + 1) ifadesinin türevi 3/(x + 1)² yine x ≠ 1 ve x ≠ −1 bölgesinde geçerlidir. Sadeleştirme yasak noktayı türevlenebilir yapmaz!'
          ],
          'İki veya üç çarpanlı ifadelerde, rasyonel fonksiyon türevlerinde ve fonksiyon değer tablosu verilen soyut sınav sorularında.',
          [
            'Çarpım kuralı: (fg)′ = f′g + fg′ (kanıtında g’nin türevlenebilirlikten gelen sürekliliği kullanılır).',
            'Üçlü çarpım kuralı: (uvw)′ = u′vw + uv′w + uvw′ (her terimde yalnızca bir çarpan türevlenir).',
            'Bölüm kuralı: (u/v)′ = (u′v − uv′)/v² (mutlaka v(x) ≠ 0; payda sıralamasını ters çevirme!).',
            'Hızlı alternatifler: (c/v)′ = −c v′/v², (u/c)′ = u′/c ve tek terimli paydada terim terim bölme.',
            'Tanım kümesi uyarısı: Ortak çarpan sadeleştirilse bile özgün paydanın sıfırları türev alanının dışında kalır.'
          ],
          '(a) y = x²(x − 1)(x³ + 2) fonksiyonunun x = 1’deki türevini üçlü çarpım kuralıyla bul. (b) h(x) = (x² − 3x + 2)/(x² − 1) fonksiyonunun türevini en kısa yolla hesaplayıp geçerli x kümesini belirt.',
          [
            step(
              '(a) için u = x², v = x − 1, w = x³ + 2 seçip üçlü çarpım kuralını kur.',
              R`y'=2x(x-1)(x^3+2)+x^2(1)(x^3+2)+x^2(x-1)(3x^2)`
            ),
            step(
              'x = 1 koyduğunda (x − 1) çarpanı birinci ve üçüncü terimi anında sıfırlar; böylece parantez açmadan y′(1) bulunur.',
              R`y'(1)=0+1^2\cdot 1\cdot(1^3+2)+0=3`
            ),
            step(
              '(b) için önce özgün tanım kümesini yaz (x ≠ ±1), sonra pay ve paydayı çarpanlarına ayırıp sadeleştir.',
              R`h(x)=\frac{(x-1)(x-2)}{(x-1)(x+1)}=\frac{x-2}{x+1}=1-\frac{3}{x+1}\qquad (x\ne \pm 1)`
            ),
            step(
              'Sabit pay kuralı (c/v)′ = −c v′/v² ile türevi tek adımda al ve özgün yasak nokta x = 1’i dışarıda tut.',
              R`h'(x)=-3\left(-\frac{1}{(x+1)^2}\right)=\frac{3}{(x+1)^2}\qquad \bigl(x\in\mathbb{R}\setminus\{-1,1\}\bigr)`
            )
          ],
          'Bölüm kuralında payda sırasını uv′ − u′v diye ters yazmak, paydaya (v′)² koymak veya ortak çarpan sadeleştirdikten sonra özgün payda kökü x = 1’i türevlenebilir sanmak.'
        )
      },

      'Zincir kuralı: katmanları açma': {
        body: 'Bileşke y = f(g(x)) fonksiyonunun türevi, g fonksiyonunun x’te ve f fonksiyonunun u = g(x) noktasında türevlenebilir olması koşuluyla [f(g(x))]′ = f′(g(x))·g′(x) biçimindedir. Leibniz gösterimiyle u = g(x) için dy/dx = (dy/du)·(du/dx) yazılır ve üç veya daha fazla iç içe katmanda her katman dıştan içe bir türev çarpanı ekler. YTÜ sınavlarında sık çıkan soyut tablo sorularında yalnız h′(a) değil, ikinci türev h″(a) da istenir: h′(x) = f′(g(x))g′(x) ifadesine çarpım ve zincir kuralları birlikte uygulanınca h″(x) = f″(g(x))[g′(x)]² + f′(g(x))g″(x) elde edilir.',
        formulaLatex: [
          R`\frac{d}{dx}\bigl[f(g(x))\bigr]=f'(g(x))\,g'(x),\qquad \frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}\quad \bigl(u=g(x)\bigr)`,
          R`\frac{d}{dx}\bigl[f(g(p(x)))\bigr]=f'\!\bigl(g(p(x))\bigr)\cdot g'\!\bigl(p(x)\bigr)\cdot p'(x)`,
          R`h(x)=f(g(x))\ \Longrightarrow\ h''(x)=f''(g(x))\bigl[g'(x)\bigr]^2+f'(g(x))\,g''(x)`
        ],
        tip: 'h(x) = f(g(x)) için ikinci türev asla f″(g(x))g″(x) değildir! Çarpım ve zincir kuralları birlikte h″(x) = f″(g(x))[g′(x)]² + f′(g(x))g″(x) üretir.',
        guide: makeGuide(
          'Çok katmanlı bileşke fonksiyonları dıştan içe eksiksiz türevlemek ve tablo sorularında h′(a) ile h″(a) değerlerini hatasız hesaplamak.',
          [
            gStep(
              'Katmanları dıştan içe ayır ve ara değişkenler ata',
              'En dıştaki işlemden en içteki x’e kadar u, w ara değişkenlerini listele; kaç katman varsa o kadar türev çarpanı ortaya çıkar.',
              R`y=f(w),\quad w=g(u),\quad u=p(x)\ \Longrightarrow\ \frac{dy}{dx}=\frac{dy}{dw}\cdot\frac{dw}{du}\cdot\frac{du}{dx}`
            ),
            gStep(
              'Dış türevi iç ifadeyi koruyarak uygula',
              'En sık hata f′(g(x)) yerine f′(x) yazmaktır; dış fonksiyon türevlenirken argümanı olan g(x) aynen yerinde kalır.',
              R`\frac{d}{dx}\bigl[(g(x))^n\bigr]=n\bigl(g(x)\bigr)^{n-1}g'(x),\qquad \frac{d}{dx}\bigl[\sqrt{g(x)}\bigr]=\frac{g'(x)}{2\sqrt{g(x)}}`
            ),
            gStep(
              'Bileşkenin türevlenebilirlik ve tanım kümesi zincirini doğrula',
              'g’nin x noktasında, f’nin ise u = g(x) noktasında türevlenebilir olması gerekir; örneğin √(g(x)) türevi için g(x) > 0 aranır.',
              R`g'(a)\in\mathbb{R}\ \text{ve}\ f'(g(a))\in\mathbb{R}\ \Longrightarrow\ (f\circ g)'(a)=f'(g(a))\,g'(a)`
            ),
            gStep(
              'Soyut tablo sorularında h′(a) ve h″(a) formüllerini uygula',
              'Önce u = g(a) değerini tablodan bul, f′ ve f″ değerlerini a’da değil u = g(a)’da oku; ikinci türevde [g′(a)]² karesini unutma.',
              R`h'(a)=f'(g(a))\,g'(a),\qquad h''(a)=f''(g(a))\bigl[g'(a)\bigr]^2+f'(g(a))\,g''(a)`
            )
          ],
          {
            question: 'g(1) = 3, g′(1) = −2, g″(1) = 4, f′(3) = 5 ve f″(3) = −1 olduğuna göre h(x) = f(g(x)) için h′(1) ve h″(1) değerlerini bul.',
            answer: 'h′(1) = f′(3)g′(1) = 5(−2) = −10. İkinci türev: h″(1) = f″(3)[g′(1)]² + f′(3)g″(1) = (−1)(−2)² + 5(4) = −4 + 20 = 16.',
            latex: R`h'(1)=5(-2)=-10,\qquad h''(1)=(-1)(-2)^2+5(4)=-4+20=16`
          }
        ),
        deepDive: makeDeep(
          [
            'Zincir kuralı oranların çarpılması fikrine dayanır: x bir birim değiştiğinde u = g(x) yaklaşık g′(x) birim değişir; u bir birim değiştiğinde y = f(u) yaklaşık f′(u) birim değişir. Dolayısıyla x’teki değişimin y’ye toplam aktarım katsayısı bu iki yerel büyütme faktörünün çarpımı f′(g(x))·g′(x) olur.',
            'Leibniz gösterimi dy/dx = (dy/du)(du/dx) akılda kalıcıdır, ancak Δy/Δx = (Δy/Δu)(Δu/Δx) bölmesiyle yapılan saf kanıtın gizli bir açığı vardır: x’e yakın noktalarda Δu = g(x + Δx) − g(x) sıfır olabilir! Tam matematiksel kanıt, lineerleştirme bölümündeki Δy = f′(u)Δu + ε·Δu (ε → 0, Δu = 0 iken ε = 0 tanımlanır) biçimini kullanır: her iki taraf Δx’e bölündüğünde Δy/Δx = [f′(u) + ε](Δu/Δx) sıfıra bölme riski olmadan doğrudan f′(g(x))g′(x) limitini verir.',
            'İkinci türevde h(x) = f(g(x)) ifadesinin h′(x) = f′(g(x))·g′(x) türevi bir çarpımdır. Tekrar x’e göre türevlendiğinde ilk çarpan f′(g(x)) yine bileşke olduğundan zincir kuralıyla f″(g(x))g′(x) üretir ve dışarıdaki g′(x) ile çarpılınca f″(g(x))[g′(x)]² doğar; ikinci terimden ise f′(g(x))g″(x) gelir. Bu iki terimli yapı, hem tablo sorularında hem de değişken değiştirmeli diferansiyel denklemlerde hayati rol oynar.'
          ],
          'İç içe geçmiş (köklü, kuvvetli, trigonometrik, üstel) çok katmanlı fonksiyon türevlerinde ve tablo verilen soyut f(g(x)) birinci/ikinci türev sorularında.',
          [
            'İki katman: [f(g(x))]′ = f′(g(x))·g′(x) (dış türev iç noktada değerlendirilir!).',
            'Leibniz biçimi: dy/dx = (dy/du)(du/dx) — kanıtta Δu = 0 riski ε-lineerleştirme formuyla aşılır.',
            'Çok katman: [f(g(p(x)))]′ = f′(g(p(x))) · g′(p(x)) · p′(x) (her katman bir çarpan).',
            'Bileşkenin ikinci türevi: [f(g(x))]″ = f″(g(x))[g′(x)]² + f′(g(x))g″(x).',
            'Koşul: g, a’da türevlenebilir ve f, g(a)’da türevlenebilir olmalıdır.'
          ],
          '(a) Üç katmanlı y = (1 + √(x² + 3))⁴ fonksiyonunun türevini al. (b) g(2) = 0, g′(2) = 3, g″(2) = −2, f′(0) = 4, f″(0) = 5 verilerine göre H(x) = f(g(x)) için H″(2) değerini bul.',
          [
            step(
              '(a) için katmanları belirle: u = x² + 3 ≥ 3 > 0 (tüm ℝ’de kök içi pozitif), w = 1 + √u ve y = w⁴.',
              R`\frac{dy}{dw}=4w^3,\qquad \frac{dw}{du}=\frac{1}{2\sqrt{u}},\qquad \frac{du}{dx}=2x`
            ),
            step(
              'Üç türev çarpanını zincir kuralıyla birleştir ve 4·(1/2)·2x = 4x sadeleştirmesini yap.',
              R`\frac{dy}{dx}=4\bigl(1+\sqrt{x^2+3}\bigr)^3\cdot\frac{1}{2\sqrt{x^2+3}}\cdot 2x=\frac{4x\bigl(1+\sqrt{x^2+3}\bigr)^3}{\sqrt{x^2+3}}`
            ),
            step(
              '(b) için H(x) = f(g(x)) fonksiyonunun birinci ve ikinci türev formüllerini çarpım + zincir kuralıyla yaz.',
              R`H'(x)=f'(g(x))\,g'(x)\ \Longrightarrow\ H''(x)=f''(g(x))\bigl[g'(x)\bigr]^2+f'(g(x))\,g''(x)`
            ),
            step(
              'x = 2 ve g(2) = 0 verilerini yerine koyarak H″(2) sayısını hesapla.',
              R`H''(2)=f''(0)\bigl[g'(2)\bigr]^2+f'(0)\,g''(2)=5\cdot 3^2+4\cdot(-2)=45-8=37`
            )
          ],
          'h(x) = f(g(x)) tablo sorularında f′(g(a)) yerine yanlışlıkla f′(a) okumak, ikinci türevde [g′(x)]² karesini unutmak ya da çok katmanlı bileşkede en içteki türevi atlamak.'
        )
      },

      'Trigonometrik türevler': {
        body: 'Sinüsün türevi limit tanımında sin(x + h) = sin x cos h + cos x sin h açı toplam formülüyle [sin x·(cos h − 1)/h + cos x·(sin h)/h] biçimine ayrılır; temel radyan limitleri (sin h)/h → 1 ve (1 − cos h)/h → 0 sayesinde (sin x)′ = cos x ve benzer biçimde (cos x)′ = −sin x elde edilir. Diğer dört fonksiyon bölüm kuralıyla ve kesin tanım kısıtlarıyla çıkar: tan ve sec için x ≠ π/2 + kπ, cot ve csc için x ≠ kπ (k ∈ ℤ). Radyan ölçüsü vazgeçilmezdir: derece ölçüsünde (sin x°)′ = (π/180) cos x° olur. Ayrıca sin ve cos’un ardışık türevleri dört adımda bir başa döner (n mod 4 döngüsü).',
        formulaLatex: [
          R`(\sin x)'=\lim_{h\to 0}\left[\sin x\,\frac{\cos h-1}{h}+\cos x\,\frac{\sin h}{h}\right]=\cos x,\qquad \frac{d}{dx}(\sin x^\circ)=\frac{\pi}{180}\cos x^\circ`,
          R`(\tan x)'=\sec^2 x,\quad (\sec x)'=\sec x\tan x\ \bigl(x\ne\tfrac{\pi}{2}+k\pi\bigr);\qquad (\cot x)'=-\csc^2 x,\quad (\csc x)'=-\csc x\cot x\ (x\ne k\pi)`,
          R`(\sin x)^{(4k)}=\sin x,\quad (\sin x)^{(4k+1)}=\cos x,\quad (\sin x)^{(4k+2)}=-\sin x,\quad (\sin x)^{(4k+3)}=-\cos x`
        ],
        tip: 'c harfiyle başlayan her üç trigonometrik fonksiyonun (cos, cot, csc) türevinde eksi işareti vardır; derece (°) görürsen türev almadan önce mutlaka π/180 ile radyana çevir!',
        guide: makeGuide(
          '(sin x)′ = cos x limit kanıtını, altı trigonometrik türevin tanım kısıtlarını, radyan zorunluluğunu ve 4’lük yüksek türev döngüsünü kavramak.',
          [
            gStep(
              '(sin x)′ türetimini temel radyan limitlerine bağla',
              'lim[h→0] (sin h)/h = 1 ve lim[h→0] (cos h − 1)/h = 0 yalnızca radyan ölçüsünde geçerlidir; bu yüzden derece açıda π/180 zincir çarpanı çıkar.',
              R`\sin(x^\circ)=\sin\!\left(\frac{\pi x}{180}\right)\ \Longrightarrow\ \frac{d}{dx}\bigl(\sin x^\circ\bigr)=\frac{\pi}{180}\cos x^\circ`
            ),
            gStep(
              'tan, cot, sec, csc türevlerini bölüm kuralıyla ve tanım kümeleriyle doğrula',
              'sin²x + cos²x = 1 özdeşliği dört türevi de tek satırda üretir; başlangıçta paydası sıfır olan açılar türev kümesine alınmaz.',
              R`(\tan x)'=\left(\frac{\sin x}{\cos x}\right)'=\frac{\cos^2x+\sin^2x}{\cos^2x}=\sec^2x\quad \left(x\ne\frac{\pi}{2}+k\pi\right)`
            ),
            gStep(
              'Kuvvet ve bileşke yapısını (sin²x ile sin(x²)) net ayır',
              'sin²(ax) = [sin(ax)]² iken sin(ax²) içinde kare yalnız açının üzerindedir; her iki yapıda dıştan içe zincir kuralı farklı çarpanlar üretir.',
              R`\bigl(\sin^2(ax)\bigr)'=2a\sin(ax)\cos(ax)=a\sin(2ax),\qquad \bigl(\sin(ax^2)\bigr)'=2ax\cos(ax^2)`
            ),
            gStep(
              'Yüksek mertebeli sin/cos türevlerinde 4’e bölme kalanını (n mod 4) kullan',
              'sin ve cos türevleri her 4 adımda kendisine döner; sin(ax) veya cos(ax) için her adımda ek bir a çarpanı geldiğinden n. türevde aⁿ faktörü oluşur.',
              R`\bigl(\cos(ax)\bigr)^{(n)}=a^n\cos\!\left(ax+\frac{n\pi}{2}\right),\qquad 4\text{’lük döngü: }\cos\to -\sin\to -\cos\to\sin`
            )
          ],
          {
            question: 'f(x) = cos(2x) fonksiyonunun 35. mertebeden türevi f⁽³⁵⁾(x) nedir?',
            answer: '35 = 4·8 + 3 (35 ≡ 3 mod 4). cos için 4’lük döngü (0: cos, 1: −sin, 2: −cos, 3: +sin) ve her adımda gelen 2 çarpanıyla f⁽³⁵⁾(x) = 2³⁵ sin(2x) bulunur.',
            latex: R`35\equiv 3\pmod{4}\ \Longrightarrow\ \bigl(\cos(2x)\bigr)^{(35)}=2^{35}\sin(2x)`
          }
        ),
        deepDive: makeDeep(
          [
            'Trigonometrik türevlerin tüm binası iki temel limitin üzerinde yükselir: lim[h→0] (sin h)/h = 1 ve lim[h→0] (1 − cos h)/h = 0. sin(x + h) = sin x cos h + cos x sin h açılımı fark oranına yerleştirildiğinde x’e bağlı sin x ve cos x terimleri h limitinin dışına çıkar ve (sin x)′ = sin x·0 + cos x·1 = cos x kesin olarak kanıtlanır. Aynı yöntem cos(x + h) = cos x cos h − sin x sin h açılımına uygulandığında (cos x)′ = −sin x elde edilir.',
            'Diğer dört trigonometrik türevi ezberlemek yerine bölüm kuralıyla 10 saniyede yeniden üretebilmek büyük güvence sağlar: tan x = sin x / cos x için (cos²x + sin²x)/cos²x = sec²x; sec x = 1/cos x için −(−sin x)/cos²x = sec x tan x. Her bir türevin tanım kümesi özgün fonksiyonun payda sıfırlarını (cos x = 0 veya sin x = 0) kesinlikle dışlar.',
            'Kalkülüste açıların neden daima radyan seçildiğini bu kanıt açığa çıkarır: birim çemberde yay uzunluğu s = rθ formülü yalnız θ radyan iken geçerli olduğu için lim[h→0] (sin h)/h = 1 olur. Eğer x derece cinsinden ölçülürse x° = (π/180)x radyan olduğundan (sin x°)′ = (π/180) cos x° gibi ek bir sabit çarpan her türevde katlanarak tüm formülleri bozar.'
          ],
          'Trigonometrik fonksiyon içeren türev, teğet eğimi, yüksek mertebe döngüsü ve derece–radyan tuzaklı sınav sorularında.',
          [
            'Temel ikili: (sin u)′ = cos u·u′ ve (cos u)′ = −sin u·u′ (açı mutlaka radyan!).',
            'cos x ≠ 0 (x ≠ π/2 + kπ) bölgesinde: (tan u)′ = sec²u·u′ ve (sec u)′ = sec u tan u·u′.',
            'sin x ≠ 0 (x ≠ kπ) bölgesinde: (cot u)′ = −csc²u·u′ ve (csc u)′ = −csc u cot u·u′.',
            'Derece tuzağı: d/dx [sin(kx°)] = (kπ/180) cos(kx°); derece işareti (°) mutlaka radyana çevrilir.',
            '4’lük döngü: (sin x)⁽ⁿ⁺⁴⁾ = (sin x)⁽ⁿ⁾ ve (cos x)⁽ⁿ⁺⁴⁾ = (cos x)⁽ⁿ⁾.'
          ],
          '(a) Bölüm kuralıyla (sec x)′ = sec x tan x formülünü ve geçerli tanım kümesini kanıtla. (b) y = x·csc(3x) + sin(2x°) fonksiyonunun türevini hesapla.',
          [
            step(
              '(a) için sec x = 1/cos x yaz (cos x ≠ 0 ⇔ x ≠ π/2 + kπ, k ∈ ℤ) ve bölüm kuralını uygula.',
              R`(\sec x)'=\left(\frac{1}{\cos x}\right)'=\frac{0\cdot\cos x-1\cdot(-\sin x)}{\cos^2x}=\frac{\sin x}{\cos^2x}`
            ),
            step(
              'Kesri (1/cos x)·(sin x/cos x) olarak ayırarak standart biçime ulaş.',
              R`(\sec x)'=\frac{1}{\cos x}\cdot\frac{\sin x}{\cos x}=\sec x\tan x\qquad \left(x\ne\frac{\pi}{2}+k\pi,\ k\in\mathbb{Z}\right)`
            ),
            step(
              '(b) için ilk terim x·csc(3x)’te (3x ≠ kπ ⇔ x ≠ kπ/3) çarpım ve zincir kurallarını uygula.',
              R`\frac{d}{dx}\bigl[x\csc(3x)\bigr]=1\cdot\csc(3x)+x\bigl(-\csc(3x)\cot(3x)\cdot 3\bigr)=\csc(3x)\bigl(1-3x\cot(3x)\bigr)`
            ),
            step(
              'İkinci terimdeki 2x° derece açısını radyana çevir: 2x° = (2π/180)x = (π/90)x; türevleyip iki parçayı topla.',
              R`y'=\csc(3x)\bigl(1-3x\cot(3x)\bigr)+\frac{\pi}{90}\cos(2x^\circ)\qquad \left(x\ne\frac{k\pi}{3}\right)`
            )
          ],
          'Derece cinsinden verilen sin(2x°) türevinde π/180 dönüşümünü unutmak, (sec x)′ türevini sec²x ile karıştırmak veya cot/csc türevlerindeki eksi işaretini atlamak.'
        )
      },

      'Kapalı fonksiyonlarda türev': {
        body: 'Bir eğri F(x, y) = c kapalı denklemiyle verildiğinde y’yi x cinsinden açıkça çözmek çoğu kez mümkün değildir; bunun yerine y = y(x) yerel türevlenebilir bir dal kabul edilip denklemin her iki tarafı x’e göre türevlenir. y içeren her terim zincir kuralıyla y′ çarpanı, xy gibi karışık terimler ise çarpım kuralı üretir; ardından y′ için doğrusal denklem çözülerek y′ = P(x, y)/Q(x, y) elde edilir. Eğrinin tüm yatay teğet noktaları {P = 0, Q ≠ 0, F(x, y) = c} sisteminden, tüm düşey teğet noktaları ise {Q = 0, P ≠ 0, F(x, y) = c} sisteminden bulunur; iki kapalı eğri ailesi kesişim noktalarında y₁′·y₂′ = −1 sağlıyorsa birbirine dik (ortogonal) kesişir.',
        formulaLatex: [
          R`\frac{d}{dx}\bigl[F(x,y(x))\bigr]=0\ \Longrightarrow\ y'=\frac{P(x,y)}{Q(x,y)}\quad \bigl(Q(x,y)\ne 0\bigr)`,
          R`\text{Yatay teğet: }\begin{cases}P(x,y)=0,\ Q(x,y)\ne 0\\ F(x,y)=c\end{cases}\qquad \text{Düşey teğet: }\begin{cases}Q(x,y)=0,\ P(x,y)\ne 0\\ F(x,y)=c\end{cases}`,
          R`\text{Ortogonal aileler: }\;x^2-y^2=a\ \text{ve}\ xy=b\ \Longrightarrow\ y'_1\cdot y'_2=\left(\frac{x}{y}\right)\!\left(-\frac{y}{x}\right)=-1`
        ],
        tip: 'Yatay veya düşey teğet noktalarını bulurken yalnız P = 0 ya da Q = 0 ilişkisini kurmak yetmez; o ilişkiyi mutlaka özgün eğri F(x, y) = c içine koyup diğer kısmın sıfır olmadığını (0/0 olmadığını) denetle!',
        guide: makeGuide(
          'Kapalı eğrilerde y′’yi çözmek, yatay ve düşey teğet noktalarının tamamını özgün eğriyle birlikte bulmak ve ortogonal eğri kesişimlerini kanıtlamak.',
          [
            gStep(
              'Denklemin iki tarafını x’e göre zincir ve çarpım kurallarıyla türevle',
              'y’yi sabit değil y(x) fonksiyonu olarak gör; sağ taraftaki sabitin türevi 0 olur ve xᵐyⁿ gibi çarpımlar iki terim üretir.',
              R`\frac{d}{dx}\bigl[g(y)\bigr]=g'(y)\,y',\qquad \frac{d}{dx}\bigl[x^my^n\bigr]=mx^{m-1}y^n+x^m\,ny^{n-1}y'`
            ),
            gStep(
              'y′ terimlerini tek tarafta toplayıp doğrusal denklemi çöz',
              'y′ içeren tüm terimleri sola, içermeyenleri sağa geçir; ortak y′ parantezine alıp katsayıya bölerek y′ = P(x, y)/Q(x, y) yaz.',
              R`Q(x,y)\,y'=P(x,y)\ \Longrightarrow\ y'=\frac{P(x,y)}{Q(x,y)}\quad \bigl(Q(x,y)\ne 0\bigr)`
            ),
            gStep(
              'Yatay ve düşey teğetleri özgün eğri denklemiyle kesiştir',
              'Yatay teğet için pay P = 0 ve payda Q ≠ 0; düşey teğet için payda Q = 0 ve pay P ≠ 0 şartını kurup bulduğun y–x ilişkisini F(x, y) = c içine yerleştir.',
              R`\text{Yatay: }P=0\cap\{F=c\}\cap\{Q\ne 0\},\qquad \text{Düşey: }Q=0\cap\{F=c\}\cap\{P\ne 0\}`
            ),
            gStep(
              'İki kapalı eğrinin dik (ortogonal) kesişimini göster',
              'Her iki eğrinin kapalı türevleri y₁′ ve y₂′ bulunur; ortak kesişim noktalarında y₁′·y₂′ = −1 çarpımı (veya yatay–düşey eşleşmesi) kanıtlanır.',
              R`y'_1(x,y)\cdot y'_2(x,y)=-1\ \Longrightarrow\ \text{eğriler }(x,y)\text{ noktasında dik kesişir}`
            )
          ],
          {
            question: 'x² − xy + y² = 3 eğrisinin yatay teğete sahip tüm noktalarını bul.',
            answer: 'Türev: 2x − y − xy′ + 2yy′ = 0 ⇒ y′ = (y − 2x)/(2y − x). Yatay teğet için y = 2x (2y − x ≠ 0) eğriye konur: x² − 2x² + 4x² = 3 ⇒ x = ±1. Noktalar (1, 2) ve (−1, −2)’dir (payda ±3 ≠ 0).',
            latex: R`y'=\frac{y-2x}{2y-x}=0\ \Longrightarrow\ y=2x\ \xrightarrow{x^2-xy+y^2=3}\ 3x^2=3\ \Longrightarrow\ (1,2),\ (-1,-2)`
          }
        ),
        deepDive: makeDeep(
          [
            'Kapalı türev alma yönteminin teorik dayanağı Kapalı Fonksiyon Teoremidir: F(x, y) = c eğrisi üzerindeki bir (x₀, y₀) noktasında y’ye göre türev sıfırdan farklıysa, eğri bu nokta yakınında tek bir pürüzsüz y = y(x) fonksiyonunun grafiği gibi davranır. Dolayısıyla y’yi açıkça çözemeden doğrudan F(x, y(x)) = c özdeşliğini zincir kuralıyla türevlemek tamamen meşrudur.',
            'Yatay ve düşey teğet analizinde 0/0 tekil noktaları ayırmak hayati önem taşır. Örneğin Descartes yaprağı x³ + y³ = 6xy eğrisinde y′ = (2y − x²)/(y² − 2x) çıkar. Orijin (0, 0) hem payı hem paydayı sıfırlar; orijinde eğri kendi kendini iki farklı teğetle (x ekseni ve y ekseni) kestiği için (0, 0) tekil noktadır ve sıradan bir yatay/düşey teğet adayı gibi tek başına yorumlanmaz. Bu yüzden her zaman “biri sıfır, diğeri sıfırdan farklı” kuralı aranır.',
            'Ortogonal (dik kesişen) eğri aileleri fizikte eşpotansiyel eğrileri ile elektrik/akış alan çizgilerini modeller. Kapalı türev sayesinde iki eğri ailesinin kesişim noktalarının sayısal koordinatlarını bulmaya bile gerek kalmadan, cebirsel y₁′·y₂′ = −1 çarpımıyla tüm kesişimlerin 90° olduğu tek satırda kanıtlanabilir.'
          ],
          'x ve y’nin ayrıştırılamadığı kapalı eğrilerde y′ hesabı, yatay/düşey teğet noktalarının tamamını bulma ve dik kesişen eğri aileleri sorularında.',
          [
            'Zincir kuralı: d/dx [g(y)] = g′(y)·y′; karışık terimde d/dx [xy] = y + xy′ (çarpım kuralı!).',
            'Yatay teğet koşulları: P(x, y) = 0, Q(x, y) ≠ 0 ve nokta F(x, y) = c eğrisini sağlamalı.',
            'Düşey teğet koşulları: Q(x, y) = 0, P(x, y) ≠ 0 ve nokta F(x, y) = c eğrisini sağlamalı.',
            'Tekil nokta uyarısı: P = 0 ve Q = 0 aynı anda sağlanıyorsa y′ ifadesi 0/0 verir, özel inceleme gerekir.',
            'Ortogonal eğriler: kesişim noktalarında y₁′·y₂′ = −1 (veya birinde yatay, diğerinde düşey teğet).'
          ],
          'x² + xy + y² = 27 eğrisinin (a) yatay ve (b) düşey teğetli tüm noktalarını bul; ayrıca (c) x² − y² = 5 ile xy = 6 eğrilerinin kesişim noktalarında dik kesiştiğini göster.',
          [
            step(
              'Önce x² + xy + y² = 27 denklemini x’e göre türevleyip y′ = P/Q kesrini elde et.',
              R`2x+y+xy'+2yy'=0\ \Longrightarrow\ y'=-\frac{2x+y}{x+2y}`
            ),
            step(
              '(a) Yatay teğetler için 2x + y = 0 ⇒ y = −2x ilişkisini özgün eğriye koy ve payda x + 2y ≠ 0 kontrolünü yap.',
              R`x^2+x(-2x)+(-2x)^2=27\ \Longrightarrow\ 3x^2=27\ \Longrightarrow\ x=\pm 3\ \Longrightarrow\ (3,-6),\ (-3,6)\quad (x+2y=\mp 9\ne 0)`
            ),
            step(
              '(b) Düşey teğetler için x + 2y = 0 ⇒ x = −2y ilişkisini özgün eğriye koy ve pay −(2x + y) ≠ 0 kontrolünü yap.',
              R`(-2y)^2+(-2y)y+y^2=27\ \Longrightarrow\ 3y^2=27\ \Longrightarrow\ y=\pm 3\ \Longrightarrow\ (-6,3),\ (6,-3)\quad (2x+y=\mp 9\ne 0)`
            ),
            step(
              '(c) İki eğrinin kapalı türevlerini al; xy = 6 üzerinde x ≠ 0 ve y ≠ 0 olduğundan her kesişim noktasında (ör. (3, 2) ve (−3, −2)) eğim çarpımı −1 olur.',
              R`2x-2yy'_1=0\Rightarrow y'_1=\frac{x}{y},\qquad y+xy'_2=0\Rightarrow y'_2=-\frac{y}{x}\ \Longrightarrow\ y'_1\,y'_2=-1`
            )
          ],
          'Yatay teğette y = −2x ilişkisini bulup özgün eğriye koymadan bırakmak, sağ taraftaki sabitin türevini 0 almayı unutmak veya xy türevinde y terimini atlamak.'
        )
      },

      'Kapalı türevde ikinci türev': {
        body: 'Kapalı F(x, y) = c eğrisinde ikinci türev y″ = d²y/dx² hesaplanırken ilk türevden elde edilen denklem x’e göre bir kez daha kapalı olarak türevlenir; bu adımda hem y hem y′ x’e bağlı olduğundan yy′ gibi çarpımlarda (yy′)′ = (y′)² + yy″ kuralı uygulanır ve (y′)² terimi asla atlanmaz. Ardından y″ ifadesinde kalan tüm y′ sembolleri, birinci adımda bulunan x ve y’li kesirle değiştirilir. Son ve en zarif adım, ortaya çıkan payda özgün eğri denklemini (örneğin x² + y² = R² veya x³ + y³ = c) yerine koyarak karmaşık ifadeyi −R²/y³ gibi tek terimli kapalı bir biçime çökertmektir.',
        formulaLatex: [
          R`(y\,y')'=(y')^2+y\,y'',\qquad (y^n y')'=n\,y^{n-1}(y')^2+y^n y''`,
          R`x^2+y^2=R^2\ \Longrightarrow\ y'=-\frac{x}{y},\qquad y''=-\frac{1+(y')^2}{y}=-\frac{y^2+x^2}{y^3}=-\frac{R^2}{y^3}\quad (y\ne 0)`,
          R`x^3+y^3=c\ \Longrightarrow\ y'=-\frac{x^2}{y^2},\qquad y''=-\frac{2x(x^3+y^3)}{y^5}=-\frac{2cx}{y^5}\quad (y\ne 0)`
        ],
        tip: 'Kapalı ikinci türevde üç altın kontrol: (1) (yy′)′ türevinde (y′)² terimini yaz, (2) son cevapta y′ bırakma, (3) payda özgün eğri denklemini yerine koyup sadeleştir!',
        guide: makeGuide(
          'Kapalı eğrilerde ikinci türev y″’yi eksiksiz türetmek, y′ ikamesini yapmak ve özgün eğri denklemiyle en sade kapalı biçime ulaşmak.',
          [
            gStep(
              'Birinci türev denklemini sadeleştir ve y′’yi çöz',
              'Örneğin 2x + 2yy′ = 0 denkleminde önce 2’leri sadeleştirip x + yy′ = 0 yazmak ikinci türev adımında katsayı kalabalığını önler.',
              R`3x^2+3y^2y'=0\ \Longleftrightarrow\ x^2+y^2y'=0\ \Longrightarrow\ y'=-\frac{x^2}{y^2}\quad (y\ne 0)`
            ),
            gStep(
              'Sade birinci türev denklemini x’e göre yeniden türevle',
              'y′ de x’e bağlı bir fonksiyondur; çarpım ve zincir kurallarıyla (yy′)′ = (y′)² + yy″ veya (y²y′)′ = 2y(y′)² + y²y″ terimlerini aç.',
              R`\frac{d}{dx}\bigl(x^2+y^2y'\bigr)=0\ \Longrightarrow\ 2x+2y(y')^2+y^2y''=0`
            ),
            gStep(
              'y′ ifadesini (veya nokta sorusunda sayısını) yerine koy',
              'Genel formül isteniyorsa y′ yerine ilk adımdaki x, y kesrini yerleştir; belirli bir (x₀, y₀) noktasında sayı isteniyorsa önce y′(x₀, y₀) sayısını hesaplayıp doğrudan koy.',
              R`y''=-\frac{2x+2y(y')^2}{y^2}=-\frac{2x+2y(-x^2/y^2)^2}{y^2}`
            ),
            gStep(
              'Ortak paydada toplayıp özgün eğri denklemini yerine yerleştir',
              'Paydaki kesri düzenlediğinde özgün F(x, y) ifadesi ortak çarpan olarak belirir; yerine c sabiti yazıldığında y″ şık kapalı biçime sadeleşir.',
              R`y''=-\frac{2x(y^3+x^3)}{y^5}\ \xrightarrow{x^3+y^3=c}\ y''=-\frac{2cx}{y^5}`
            )
          ],
          {
            question: 'x² − y² = 9 hiperbolü üzerinde y ≠ 0 için y″ ifadesini yalnız y cinsinden en sade kapalı biçimde bul.',
            answer: 'x − yy′ = 0 ⇒ y′ = x/y. Yeniden türevle: 1 − (y′)² − yy″ = 0 ⇒ yy″ = 1 − x²/y² = (y² − x²)/y² = −9/y² ⇒ y″ = −9/y³.',
            latex: R`1-(y')^2-yy''=0\ \Longrightarrow\ y''=\frac{1-x^2/y^2}{y}=\frac{-(x^2-y^2)}{y^3}=-\frac{9}{y^3}\quad (y\ne 0)`
          }
        ),
        deepDive: makeDeep(
          [
            'Kapalı ikinci türev hesaplamanın iki eşdeğer yolu vardır: ya birinci türevde elde edilen açık kesir y′ = P(x, y)/Q(x, y)’ye bölüm kuralı uygulanır, ya da kesre bölmeden önceki sade doğrusal denklem (örneğin x + yy′ = 0) doğrudan x’e göre bir kez daha türevlenir. İkinci yol hemen her zaman daha kısa ve daha az işaret hatasına açıktır; ancak tek şartı y·y′ gibi çarpımlarda hem y’nin hem y′’nin x’e bağlı olduğunu hatırlayıp (y′)² terimini yazmaktır.',
            'Sınavlarda öğrencilerin puan kaybettiği başlıca yer, y″ = −[1 + (y′)²]/y gibi içinde hâlâ y′ barındıran bir sonucu bitmiş sanmaktır. “d²y/dx²’yi x ve y cinsinden bulunuz” dendiğinde y′ mutlaka elenmelidir. Üstelik y′ yerine konup ortak payda alındığında neredeyse her klasik eğride (çember, elips, hiperbol, x³ + y³ = c, x^(2/3) + y^(2/3) = a^(2/3)) özgün eğri denklemi payda kendiliğinden belirir ve ifadeyi dramatik biçimde sadeleştirir.',
            'Eğer soru genel formülü değil de yalnızca belirli bir (x₀, y₀) noktasındaki y″ değerini (veya o noktadaki konkavlık yönünü) soruyorsa harika bir sınav kısayolu vardır: genel cebirsel y′ ikamesi yapmaya hiç gerek kalmadan, birinci türev denkleminde (x₀, y₀) koyup y′ sayısını bul, sonra bu üç sayıyı (x₀, y₀, y′) ikinci türev denklemine yerleştirip y″’yi tek lineer denklemden çöz!'
          ],
          'Kapalı F(x, y) = c eğrisinde d²y/dx² genel formülü, belirli bir noktadaki ikinci türev değeri veya eğrinin yerel konkavlık yönü sorulduğunda.',
          [
            'Çarpım kuralı uyarısı: (y·y′)′ = (y′)² + y·y″; (yⁿ y′)′ = n yⁿ⁻¹ (y′)² + yⁿ y″.',
            'Tam eleme kuralı: Genel y″ cevabında y′ kalmamalı, yalnızca x ve y bulunmalıdır.',
            'Özgün eğri hilesi: Pay ortak paydaya alındıktan sonra x² + y² = R², x³ + y³ = c gibi başlangıç denklemini yerine koy.',
            'Sayısal nokta kısayolu: (x₀, y₀) verildiyse önce sayısal y′(x₀, y₀) değerini bulup ikinci türev denklemine koy.',
            'Geçerlilik kontrolü: Paydada kalan y ≠ 0 (veya Q(x, y) ≠ 0) bölme şartını son satırda belirt.'
          ],
          'x³ + y³ = 16 eğrisi için (a) y″ ifadesini özgün eğri denklemini kullanarak en sade kapalı biçimde bul (y ≠ 0), (b) (2, 2) noktasındaki y″ değerini ve eğrinin bu noktadaki konkavlığını belirle.',
          [
            step(
              'Önce 2³ + 2³ = 16 ile (2, 2)’nin eğri üzerinde olduğunu doğrula; birinci türevi al, 3’leri sadeleştir ve y′’yi çöz.',
              R`3x^2+3y^2y'=0\ \Longleftrightarrow\ x^2+y^2y'=0\ \Longrightarrow\ y'=-\frac{x^2}{y^2}\quad (y\ne 0)`
            ),
            step(
              'x² + y²y′ = 0 denklemini x’e göre bir kez daha türevle (y²y′ için çarpım ve zincir kurallarını uygula).',
              R`2x+2y(y')^2+y^2y''=0\ \Longrightarrow\ y''=-\frac{2x+2y(y')^2}{y^2}`
            ),
            step(
              'y′ = −x²/y² ifadesini yerleştir, ortak payda al ve payda beliren x³ + y³ yerine 16 yaz.',
              R`y''=-\frac{2x+2y\bigl(x^4/y^4\bigr)}{y^2}=-\frac{2xy^3+2x^4}{y^5}=-\frac{2x(y^3+x^3)}{y^5}=-\frac{32x}{y^5}`
            ),
            step(
              '(2, 2) noktasını yerleştirip sayısal kısayolla (y′(2, 2) = −1 ⇒ 4 + 4(1) + 4y″ = 0) doğrula; y″ < 0 olduğundan eğri aşağı konkavdır.',
              R`y''\big|_{(2,2)}=-\frac{32\cdot 2}{2^5}=-\frac{64}{32}=-2<0\ \Longrightarrow\ \text{aşağı konkav}`
            )
          ],
          '(yy′)′ veya (y²y′)′ türevlerinde (y′)² terimini unutmak, son ifadede y′’yi elemeden bırakmak ya da özgün eğri denklemini yerine koymadığı için sadeleşmemiş karmaşık kesirle uğraşmak.'
        )
      }
    }
  };

  const additionsByModule = {
    'derivative-basics': [
      {
        title: 'Diferansiyellerle hata tahmini: mutlak, bağıl ve yüzde hata',
        body: 'Fiziksel ölçümlerde bir x büyüklüğü a değeri etrafında küçük bir dx hatasıyla ölçüldüğünde, bu büyüklüğe bağlı y = f(x) hesabına yansıyan yayılan mutlak hata diferansiyelle |Δy| ≈ |dy| = |f′(a)|·|dx| olarak tahmin edilir; burada |f′(a)| ölçüm hatasını büyüten veya küçülten duyarlılık katsayısıdır. Hatanın büyüklüğe oranını veren bağıl hata Δy/y ≈ dy/y = [f′(a)/f(a)]dx, bunun 100 katı ise yüzde hatadır. Özellikle mühendislikte çok sık görülen y = C·xⁿ kuvvet yasalarında dy/y = n·(dx/x) kısayolu geçerlidir: örneğin bir kürenin yarıçapındaki %1 hata yüzey alanında ≈ %2, hacminde ≈ %3 hataya yol açar. Ters tolerans problemlerinde ise hedef |dy| ≤ ε sınırından izinli maksimum |dx| ≤ ε/|f′(a)| bulunur.',
        formulaLatex: [
          R`\text{Mutlak: }|\Delta y|\approx |dy|=|f'(a)|\,|dx|,\qquad \text{Bağıl: }\frac{\Delta y}{y}\approx \frac{dy}{y}=\frac{f'(a)}{f(a)}\,dx`,
          R`\text{Yüzde hata: }\;100\cdot\left|\frac{dy}{y}\right|\,\%,\qquad y=Cx^n\ \Longrightarrow\ \frac{dy}{y}=n\,\frac{dx}{x}`,
          R`\text{Ters tolerans problemi: }\;|dy|\le \varepsilon\ \Longleftrightarrow\ |dx|\le \frac{\varepsilon}{|f'(a)|}\quad \bigl(f'(a)\ne 0\bigr)`
        ],
        tip: 'Kuvvet yasası y = C·xⁿ için sabit C bağıl ve yüzde hatayı hiç etkilemez: dy/y = n·(dx/x) kuralıyla yarıçaptaki %p hata alanda %2p, hacimde %3p hataya dönüşür!',
        guide: makeGuide(
          'Diferansiyellerle mutlak, bağıl ve yüzde hata yayılımını hesaplamak; kuvvet yasası kısayolunu ve ters tolerans problemlerini kurmak.',
          [
            gStep(
              'Ölçülen değişkeni ve hesaplanan büyüklüğü formülle bağla',
              'Nominal ölçüm a, maksimum ölçüm hatası |dx| (veya bağıl hata |dx/a|) ve hedef büyüklük y = f(x) açıkça yazılır.',
              R`x=a\pm |dx|,\qquad y=f(x),\qquad y_0=f(a)`
            ),
            gStep(
              'Yayılan mutlak hatayı |dy| = |f′(a)|·|dx| ile tahmin et',
              'Önce f′(a) türevini al; |f′(a)| büyüklüğü sistemin a noktasındaki duyarlılığını ölçer ve birim uyumu (ör. cm² veya cm³) kontrol edilir.',
              R`|\Delta y|\approx |dy|=|f'(a)|\,|dx|`
            ),
            gStep(
              'Bağıl ve yüzde hatayı dy/y veya kuvvet yasası kısayoluyla hesapla',
              'Genel fonksiyonda dy/y = [f′(a)/f(a)]dx kullanılır; y = C·xⁿ biçimindeyse sabit C sadeleşir ve doğrudan dy/y = n(dx/x) yazılır.',
              R`A=4\pi r^2\Rightarrow\frac{dA}{A}=2\frac{dr}{r},\qquad V=\frac{4}{3}\pi r^3\Rightarrow\frac{dV}{V}=3\frac{dr}{r}`
            ),
            gStep(
              'Ters tolerans probleminde izinli maksimum |dx| sınırını çöz',
              'Çıktıda izin verilen en büyük mutlak hata ε veya yüzde hata %p verildiğinde eşitsizliği |dx| için çözerek ölçüm aletinin gereken hassasiyetini bul.',
              R`|f'(a)|\,|dx|\le \varepsilon\ \Longrightarrow\ |dx|\le \frac{\varepsilon}{|f'(a)|},\qquad |n|\left|\frac{dx}{a}\right|\le \frac{p}{100}`
            )
          ],
          {
            question: 'Yarıçapı r = 10 cm ölçülen bir kürenin hacminde en fazla %1,5 bağıl hata isteniyorsa yarıçap ölçümündeki maksimum izinli yüzde hata ve mutlak hata |dr| kaç olmalıdır?',
            answer: 'V = (4/3)πr³ için |dV/V| = 3|dr/r| ≤ 0,015 ⇒ |dr/r| ≤ 0,005 = %0,5. r = 10 cm olduğundan maksimum mutlak hata |dr| ≤ 10·0,005 = 0,05 cm olmalıdır.',
            latex: R`3\left|\frac{dr}{r}\right|\le 0{,}015\ \Longrightarrow\ \left|\frac{dr}{r}\right|\le 0{,}005\ (\%0{,}5),\qquad |dr|\le 10(0{,}005)=0{,}05\text{ cm}`
          }
        ),
        deepDive: makeDeep(
          [
            'Gerçek mühendislik ölçümlerinde hiçbir cetvel, kumpas veya sensör sonsuz duyarlılıkta değildir; her a ölçümünde ±|dx| kadar bir belirsizlik bulunur. Bu küçük girdi hatasının alan, hacim, direnç veya periyot gibi hesaplanan bir y = f(x) büyüklüğüne ne kadar yayıldığını hızlıca kestirmek için |Δy| ≈ |dy| = |f′(a)|·|dx| diferansiyel tahmini kullanılır (Thomas 3.8 ve 3.11 çerçevesi).',
            'Kuvvet yasası y = C·xⁿ (C ≠ 0, x > 0) için bağıl hata kısayolu hem doğrudan türevden hem logaritmik diferansiyelden tek satırda çıkar: dy/y = (C n x^(n−1) dx)/(C xⁿ) = n·(dx/x). Yani logaritmik türev bakışıyla d(ln|y|) = dy/y = n·d(ln|x|) = n·(dx/x) olur! Bu çarpıcı sonuç, C = 4π/3 gibi geometrik katsayıların bağıl hatada tamamen sadeleştiğini ve yalnızca n üssünün hatayı büyütme çarpanı olarak kaldığını kanıtlar.',
            'Hata analizi sorularında iki yönü dikkatle ayırmak gerekir: (1) İleri problemde |dx| verilir ve mutlak/bağıl/yüzde |dy| sorulur. (2) Ters tolerans probleminde ise kalite kontrol sınırı olarak çıktı hatası (ör. |dV| ≤ 30 cm³ veya |dV/V| ≤ %1,5) verilir ve üretim/ölçüm toleransı |dx| sorulur. Unutulmamalıdır ki diferansiyel yaklaşımı yalnızca |dx/a| küçükken geçerlidir ve |f′(a)| büyüdükçe aynı |dx| çok daha büyük çıktı hatası doğurur.'
          ],
          'Geometrik cisimlerde (küre, küp, silindir, daire) veya fizik formüllerinde ölçüm hatasının mutlak/bağıl/yüzde etkisi ve ters tolerans sınırı sorulduğunda.',
          [
            'Mutlak hata tahmini: |Δy| ≈ |dy| = |f′(a)|·|dx| (y ile aynı fiziksel birime sahiptir).',
            'Bağıl hata: Δy/y ≈ dy/y = [f′(a)/f(a)]dx (birimsiz oran); yüzde hata = 100·|dy/y|%.',
            'Kuvvet yasası kısayolu: y = C·xⁿ ⇒ dy/y = n·(dx/x) (sabit C bağıl hatayı etkilemez!).',
            'Duyarlılık katsayısı: |f′(a)| büyükse çıktı girdi hatasına karşı çok hassastır.',
            'Ters tolerans: |dy| ≤ ε koşulu |dx| ≤ ε/|f′(a)| sınırını belirler.'
          ],
          'Bir küpün ayrıtı x = 20 cm olarak ölçülüyor ve ölçümde en fazla |dx| = 0,1 cm hata yapılıyor. (a) Hacim V = x³ ve yüzey alanı A = 6x² için maksimum mutlak, bağıl ve yüzde hata tahminlerini bul. (b) Hacimdeki mutlak hatanın 30 cm³ değerini aşmaması için ayrıt toleransı |dx| en fazla kaç cm olmalıdır?',
          [
            step(
              'Önce ayrıt ölçümündeki bağıl ve yüzde hatayı hesapla.',
              R`x=20\text{ cm},\quad |dx|=0{,}1\text{ cm}\ \Longrightarrow\ \left|\frac{dx}{x}\right|=\frac{0{,}1}{20}=0{,}005\quad (\%0{,}5)`
            ),
            step(
              'Hacim V = x³ için nominal değer V(20) = 8000 cm³, mutlak hata |dV| = 3x²|dx| ve bağıl/yüzde hatayı hesapla.',
              R`|dV|=3(20)^2(0{,}1)=120\text{ cm}^3,\qquad \left|\frac{dV}{V}\right|=\frac{120}{8000}=3\left|\frac{dx}{x}\right|=0{,}015\quad (\%1{,}5)`
            ),
            step(
              'Yüzey alanı A = 6x² için A(20) = 2400 cm², mutlak hata |dA| = 12x|dx| ve bağıl/yüzde hatayı bul.',
              R`|dA|=12(20)(0{,}1)=24\text{ cm}^2,\qquad \left|\frac{dA}{A}\right|=\frac{24}{2400}=2\left|\frac{dx}{x}\right|=0{,}01\quad (\%1{,}0)`
            ),
            step(
              '(b) Ters tolerans probleminde |dV| = 3x²|dx| ≤ 30 eşitsizliğini x = 20 için çöz.',
              R`3(20)^2|dx|\le 30\ \Longleftrightarrow\ 1200\,|dx|\le 30\ \Longrightarrow\ |dx|\le \frac{30}{1200}=0{,}025\text{ cm}`
            )
          ],
          'Mutlak hata |dy| ile bağıl hata |dy/y|’yi karıştırmak (ör. %1,5 yerine 1,5 cm³ yazmak) ya da y = C·xⁿ bağıl hatasında sabit C çarpanını hata oranına katmaya çalışmak.'
        )
      }
    ],

    'derivative-rules': [
      {
        title: 'n. mertebeden türev örüntüleri, Leibniz kuralı ve şube ekleri',
        body: 'Yüksek mertebeli türevlerde beş kanonik aile kapalı formüle sahiptir: (xᵐ)⁽ⁿ⁾ (n > m iken 0), (e^(ax))⁽ⁿ⁾ = aⁿ e^(ax), (sin(ax))⁽ⁿ⁾ = aⁿ sin(ax + nπ/2), (cos(ax))⁽ⁿ⁾ = aⁿ cos(ax + nπ/2), (ln(ax + b))⁽ⁿ⁾ = (−1)^(n−1)(n − 1)! aⁿ (ax + b)^(−n) (n ≥ 1) ve ((ax + b)⁻¹)⁽ⁿ⁾ = (−1)ⁿ n! aⁿ (ax + b)^(−(n+1)). İki fonksiyonun çarpımının n. türevi binom açılımına benzeyen Leibniz kuralı (fg)⁽ⁿ⁾ = Σ C(n, k) f⁽ᵏ⁾ g⁽ⁿ⁻ᵏ⁾ ile bulunur; polinom çarpanı f seçilirse toplam 2–3 terimde kesilir. Ayrıca Şube Ek Uygulamaları (Thomas 3.5 ve 3.7) kapsamında parametrik eğrilerde dy/dx = (dy/dt)/(dx/dt), d²y/dx² = [d(dy/dx)/dt]/(dx/dt) (asla y″(t)/x″(t) değil!) ve zamana bağlı değişim oranları (related rates) zincir kuralıyla kurulur.',
        formulaLatex: [
          R`(e^{ax})^{(n)}=a^n e^{ax},\quad (\sin(ax))^{(n)}=a^n\sin\!\left(ax+\frac{n\pi}{2}\right),\quad \bigl((ax+b)^{-1}\bigr)^{(n)}=(-1)^n n!\,a^n(ax+b)^{-(n+1)}`,
          R`\text{Leibniz: }\;(fg)^{(n)}=\sum_{k=0}^{n}\binom{n}{k}f^{(k)}g^{(n-k)},\qquad \bigl(\ln(ax+b)\bigr)^{(n)}=(-1)^{n-1}(n-1)!\,a^n(ax+b)^{-n}\ (n\ge 1)`,
          R`\text{Şube ekleri (Thomas 3.5 \& 3.7): }\;\frac{dy}{dx}=\frac{dy/dt}{dx/dt},\qquad \frac{d^2y}{dx^2}=\frac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{dx/dt}\quad \left(\ne\frac{y''(t)}{x''(t)}\right)`
        ],
        tip: 'Leibniz kuralında polinom çarpanı mutlaka f seç ki yüksek türevleri 0 olsun! Parametrik ikinci türevde d²y/dx² asla y″(t)/x″(t) değildir; d(dy/dx)/dt ifadesini dx/dt’ye tekrar böl!',
        guide: makeGuide(
          'Beş temel fonksiyon ailesinin n. türev formüllerini, Leibniz çarpım kuralını ve Şube Ek Uygulamalarını (parametrik türev ile bağlı değişim oranları) ustaca uygulamak.',
          [
            gStep(
              'Beş kanonik ailenin n. mertebe örüntüsünü ilk 3 türevle doğrula',
              'xᵐ için n = m’de m!, n > m’de 0; e^(ax), sin(ax), cos(ax), ln(ax + b) ve (ax + b)⁻¹ için işaret, faktöriyel ve aⁿ kuvvetini açık formülle eşleştir.',
              R`(x^m)^{(n)}=\begin{cases}\dfrac{m!}{(m-n)!}\,x^{m-n},& n\le m\\ 0,& n>m\end{cases},\qquad \bigl(\cos(ax)\bigr)^{(n)}=a^n\cos\!\left(ax+\frac{n\pi}{2}\right)`
            ),
            gStep(
              'Leibniz kuralında polinomu f, sonsuz türevleneni g seç',
              'Derecesi d olan polinomun d + 1. türevinden sonrası 0 olduğundan binom toplamı k = 0, 1, …, d terimlerinde biter ve devasa mertebeler (ör. 10. türev) 3 terimde çözülür.',
              R`(fg)^{(n)}=\binom{n}{0}f\,g^{(n)}+\binom{n}{1}f'g^{(n-1)}+\binom{n}{2}f''g^{(n-2)}+\cdots`
            ),
            gStep(
              'Şube Ek Uygulamaları (Thomas 3.5): Parametrik eğrilerde dy/dx ve d²y/dx²',
              'dx/dt ≠ 0 iken dy/dx = y′(t)/x′(t) bulunur. İkinci türev için y′(t)/x′(t) kesrinin t’ye göre türevi alınıp yeniden x′(t)’ye bölünür.',
              R`\frac{d^2y}{dx^2}=\frac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{dx/dt}=\frac{x'(t)y''(t)-y'(t)x''(t)}{\bigl[x'(t)\bigr]^3}\quad \bigl(x'(t)\ne 0\bigr)`
            ),
            gStep(
              'Şube Ek Uygulamaları (Thomas 3.7): Bağlı değişim oranlarında (Related Rates) t-zinciri',
              'Değişkenler arasındaki genel geometrik/fiziksel bağıntıyı (ör. x² + y² = L² veya V = (4/3)πr³) anlık sayıları koymadan ÖNCE t’ye göre türevle, ardından verilen anlık değerleri yerleştir.',
              R`V(t)=\frac{4}{3}\pi\bigl[r(t)\bigr]^3\ \xrightarrow{d/dt}\ \frac{dV}{dt}=4\pi r^2\frac{dr}{dt}`
            )
          ],
          {
            question: 'f(x) = x² e^(3x) fonksiyonunun 10. mertebeden türevi f⁽¹⁰⁾(x)’i Leibniz kuralıyla hesapla.',
            answer: 'u = x² (u′ = 2x, u″ = 2, u⁽ᵏ⁾ = 0, k ≥ 3) ve v = e^(3x) (v⁽ᵐ⁾ = 3ᵐ e^(3x)) al. Toplam 3 terimde biter: C(10,0)x²·3¹⁰e^(3x) + C(10,1)(2x)·3⁹e^(3x) + C(10,2)(2)·3⁸e^(3x) = 3⁸ e^(3x)(9x² + 60x + 90) = 3⁹ e^(3x)(3x² + 20x + 30).',
            latex: R`f^{(10)}(x)=3^8 e^{3x}\bigl(9x^2+60x+90\bigr)=3^9 e^{3x}\bigl(3x^2+20x+30\bigr)`
          }
        ),
        deepDive: makeDeep(
          [
            'Yüksek mertebeden türev örüntüleri, bir fonksiyonu 20. veya n. kez tek tek türevlemek yerine ilk üç türevdeki katsayı, işaret ve faz kayması kuralını tümevarımla genelleştirmeye dayanır. sin(ax) ve cos(ax) için her türev fazı π/2 ileri kaydırır (cos θ = sin(θ + π/2), −sin θ = cos(θ + π/2)); bu tek gözlem dört ayrı durum yazmak yerine tek bir nπ/2 kapalı formülü verir. Benzer şekilde ln(ax + b)’nin ilk türevi a(ax + b)⁻¹ olduğundan, logaritmanın n. türevi aslında (ax + b)⁻¹ ailesinin (n − 1). türevidir.',
            'Leibniz çarpım kuralı (fg)⁽ⁿ⁾ = Σ_{k=0}^n C(n, k) f⁽ᵏ⁾ g⁽ⁿ⁻ᵏ⁾ matematiksel tümevarımla ve Pascal özdeşliği C(n, k − 1) + C(n, k) = C(n + 1, k) ile tıpkı binom teoremi gibi kanıtlanır. Sınavlarda gerçek gücü, bir polinom ile e^(ax), sin(ax) veya ln(ax + b) çarpımında ortaya çıkar: polinomu f seçtiğimizde k > deg(f) için tüm f⁽ᵏ⁾ = 0 olur ve onuncu ya da yüzüncü türev yalnızca iki-üç terimde kapanır.',
            'Şube Ek Uygulamaları (Thomas 3.5 ve 3.7) bazı YTÜ şubelerinde 7. veya 10. haftada ek olarak işlenir. Parametrik türevde (Thomas 3.5) d²y/dx² = d/dx(dy/dx) = [d(dy/dx)/dt]·(dt/dx) = [d(dy/dx)/dt]/(dx/dt) zincirinden gelir; dx/dt’ye ikinci kez bölmeyi unutmak veya y″(t)/x″(t) yazmak en yaygın hatadır. Bağlı değişim oranlarında (Thomas 3.7) ise temel kural “önce zamana göre türev, sonra anlık sayılar”dır: anlık r = 5 değerini türevden önce yerine koyarsan sabitlerin türevi 0 çıkacağından tüm hareket bilgisi kaybolur.'
          ],
          'n. mertebeden türev örüntüsü, yüksek mertebeli çarpım türevi (Leibniz) ve şubenin ek kapsamına göre parametrik eğri türevleri (Thomas 3.5) veya bağlı değişim oranları (Thomas 3.7) sorularında.',
          [
            'Beş kanonik aile: (xᵐ)⁽ⁿ⁾, (e^(ax))⁽ⁿ⁾ = aⁿ e^(ax), (sin/cos(ax))⁽ⁿ⁾ (faz + nπ/2), (ln(ax+b))⁽ⁿ⁾ ve ((ax+b)⁻¹)⁽ⁿ⁾.',
            'Leibniz kuralı: (fg)⁽ⁿ⁾ = Σ C(n, k) f⁽ᵏ⁾ g⁽ⁿ⁻ᵏ⁾ — polinom çarpanı f seçerek toplamı kısalt.',
            'Şube eki (Thomas 3.5): dy/dx = y′(t)/x′(t) ve d²y/dx² = [d(dy/dx)/dt] / x′(t) (x′(t) ≠ 0; y″/x″ DEĞİL!).',
            'Şube eki (Thomas 3.7): Genel bağıntıyı t’ye göre kapalı/zincir kuralıyla türevle, anlık sayıları en son koy.',
            'Şube notu: Thomas 3.5 ve 3.7 başlıklarının sınav kapsamı için kendi şube duyurunu kontrol et.'
          ],
          '(a) y = x·cos(2x) fonksiyonunun 8. türevini Leibniz kuralıyla bul. (b) Şube Ek Uygulamaları (Thomas 3.5 ve 3.7): x(t) = t² + 1, y(t) = t³ − 3t parametrik eğrisinde t = 2 için dy/dx ve d²y/dx² değerlerini hesapla; ayrıca yarıçapı dr/dt = 2 cm/sn hızıyla büyüyen kürenin r = 5 cm anındaki dV/dt hacim artış hızını bul.',
          [
            step(
              '(a) u = x (u′ = 1, u⁽ᵏ⁾ = 0, k ≥ 2) ve v = cos(2x) al; v⁽⁸⁾ = 2⁸ cos(2x + 4π) = 256 cos(2x) ile v⁽⁷⁾ = 2⁷ cos(2x + 7π/2) = 128 sin(2x) hesapla.',
              R`y^{(8)}=\binom{8}{0}x\,v^{(8)}+\binom{8}{1}(1)\,v^{(7)}=256x\cos(2x)+8\cdot 128\sin(2x)=256x\cos(2x)+1024\sin(2x)`
            ),
            step(
              '(b1 — Thomas 3.5) Önce dx/dt = 2t ve dy/dt = 3t² − 3 ile birinci türev dy/dx’i t cinsinden kur ve t = 2’de değerlendir.',
              R`\frac{dy}{dx}=\frac{3t^2-3}{2t}=\frac{3}{2}t-\frac{3}{2}t^{-1}\quad (t\ne 0)\ \Longrightarrow\ \left.\frac{dy}{dx}\right|_{t=2}=\frac{12-3}{4}=\frac{9}{4}`
            ),
            step(
              '(b1 devam) İkinci türev için dy/dx ifadesinin t’ye göre türevini alıp yeniden dx/dt = 2t’ye böl (y″(2)/x″(2) = 6 tuzağına düşme!).',
              R`\frac{d^2y}{dx^2}=\frac{\frac{3}{2}+\frac{3}{2}t^{-2}}{2t}=\frac{3(t^2+1)}{4t^3}\ \Longrightarrow\ \left.\frac{d^2y}{dx^2}\right|_{t=2}=\frac{3(5)}{4\cdot 8}=\frac{15}{32}`
            ),
            step(
              '(b2 — Thomas 3.7) Küre hacmi V = (4/3)πr³ bağıntısını r = 5 koymadan ÖNCE t’ye göre türevle, ardından r = 5 ve dr/dt = 2 yerleştir.',
              R`\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}\ \Longrightarrow\ \left.\frac{dV}{dt}\right|_{r=5}=4\pi(5)^2(2)=200\pi\text{ cm}^3/\text{sn}`
            )
          ],
          'Parametrik eğride d²y/dx² yerine yanlışlıkla y″(t)/x″(t) bölmek, bağlı değişim oranlarında türev almadan önce anlık r = 5 sayısını yerine koymak veya (ln(ax + b))⁽ⁿ⁾ formülünde (−1)ⁿ ile (−1)^(n−1) işaretini karıştırmak.'
        )
      }
    ]
  };

  const extraChecklistByModule = {
    'derivative-basics': [
      'Türev kılığına girmiş [f(a + kh) − f(a − mh)]/h limitlerini ve dört sürekli–türevsiz patolojiyi ayırt ediyorum.',
      'Dış noktadan çizilen teğetlerde bilinmeyen değme noktası T(a, f(a)) kurup çözüyorum.',
      'Lineerleştirmenin alttan/üstten tahminini f″ işaretiyle, hata yayılımını |dy|, dy/y ve yüzde hatayla hesaplıyorum.'
    ],
    'derivative-rules': [
      'Tablo sorularında h(x) = f(g(x)) için h″(x) = f″(g(x))[g′(x)]² + f′(g(x))g″(x) formülünü eksiksiz kuruyorum.',
      'Kapalı eğrilerde yatay/düşey teğet noktalarını özgün eğriyle birlikte çözüyor, y″ içinde eğri denklemini sadeleştirmede kullanıyorum.',
      'n. mertebe türev örüntülerini, Leibniz çarpım kuralını ve (şube ekleri) parametrik d²y/dx² ile bağlı değişim oranlarını uyguluyorum.'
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
      const existingTitles = new Set(mod.sections.map((s) => s.title));
      for (const item of additions) {
        if (!existingTitles.has(item.title)) {
          mod.sections.push(item);
          existingTitles.add(item.title);
        }
      }
    }

    const extraChecklist = extraChecklistByModule[mod.id];
    if (Array.isArray(extraChecklist)) {
      if (!Array.isArray(mod.checklist)) mod.checklist = [];
      for (const line of extraChecklist) {
        if (!mod.checklist.includes(line)) mod.checklist.push(line);
      }
    }
  }
})();
