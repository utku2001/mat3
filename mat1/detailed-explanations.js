/* MAT1001: Tüm 10 modül için öğrenme girişi, 9 yeni bölüm için formüllü çalışma rehberi ve 63 alt konu için ayrıntılı kavram açıklamaları ile ara işlemli örnekler. */
(() => {
  'use strict';
  const content = window.MAT1_CONTENT;
  if (!content || !Array.isArray(content.modules)) return;
  const R = String.raw;
  const p = (text, latex) => ({ text, ...(latex ? { latex } : {}) });
  const gs = (title, body, latex) => ({ title, body, ...(latex ? { latex } : {}) });
  const g = (goal, steps, check) => ({ goal, steps, check });
  const d = (why, when, reading, question, steps, mistake) => ({ why, when, reading, worked: { question, steps }, mistake });

  const intros = {
    numbers: {
      prerequisites: ['Temel kesir ve üs işlemleri', 'İkinci derece ifadeleri çarpanlarına ayırma'],
      symbols: [
        { symbol: '∈, ⊂', meaning: 'Bir elemanın kümeye ait olması (∈) veya bir kümenin alt kümesi olması (⊂).' },
        { symbol: '|x − a|', meaning: 'x sayısı ile a sayısı arasındaki uzaklık; daima ≥ 0.' },
        { symbol: 'z̄, |z|', meaning: 'Kompleks z = a + bi sayısının eşleniği (a − bi) ve modülü √(a² + b²).' }
      ],
      advice: 'İşlem yapmadan önce her sayının hangi kümede tanımlı olduğunu söyle. Eşitsizlikte işareti bilinmeyen bir çarpanla çarpma; tüm terimleri tek tarafa toplayıp işaret tablosu kur.'
    },
    sequences: {
      prerequisites: ['Eşitsizlikler ve mutlak değer', 'Basit tümevarım mantığı'],
      symbols: [
        { symbol: 'aₙ', meaning: 'Doğal sayı n girdisine karşılık gelen dizinin n. terimi.' },
        { symbol: 'aₙ → L', meaning: 'n sonsuza büyürken terimlerin L sayısına yaklaşması.' },
        { symbol: 'ε, N', meaning: 'Hata payı ε > 0 için yeterince büyük eşik indisi N.' }
      ],
      advice: 'Özyinelemeli dizide L = F(L) çözmeden önce mutlaka dizinin monoton ve sınırlı olduğunu kanıtla; aksi hâlde var olmayan bir limit adayına ulaşırsın.'
    },
    functions: {
      prerequisites: ['Aralık gösterimi ve eşitsizlik çözme', 'Birim çember ve radyan açılar'],
      symbols: [
        { symbol: 'D_f', meaning: 'Fonksiyonun izin verilen tüm x girdilerinden oluşan tanım kümesi.' },
        { symbol: 'f ∘ g', meaning: 'Bileşke fonksiyon: önce g(x) hesaplanır, sonra sonucu f içine konur.' },
        { symbol: 'f⁻¹', meaning: 'Ters fonksiyon (1/f değildir); girdiyi ve çıktıyı tersine çevirir.' }
      ],
      advice: 'Bileşke ve sadeleştirme yaparken tanım kümesini asla unutma; x = 1 başlangıçta payda sıfırıysa sadeleştirmeden sonra da yasak kalır.'
    },
    limits: {
      prerequisites: ['Çarpanlara ayırma ve eşlenik çarpımı', 'Mutlak değer √(x²) = |x| özelliği'],
      symbols: [
        { symbol: 'x → a⁻ / a⁺', meaning: 'x’in a sayısına soldan (küçüklerden) veya sağdan (büyüklerden) yaklaşması.' },
        { symbol: 'ε, δ', meaning: 'Çıktı hatası ε’a karşılık girdide seçilen δ yakınlık sınırı.' },
        { symbol: '|x|/x', meaning: 'x > 0 için +1, x < 0 için −1 değerini alan işaret çarpanı.' }
      ],
      advice: 'Önce yerine koyarak durumu sınıflandır: sayı mı, 0/0 mı, sayı/0 mı yoksa sonsuz mu? Her durumun kendi yöntemi vardır.'
    },
    continuity: {
      prerequisites: ['Sağ/sol limit hesaplama', 'Parçalı fonksiyon okuma'],
      symbols: [
        { symbol: 'f ∈ C[a,b]', meaning: 'f fonksiyonunun [a,b] kapalı aralığının her noktasında sürekli olması.' },
        { symbol: 'f′_−(a), f′_+(a)', meaning: 'a noktasındaki sol ve sağ tek taraflı türev limitleri.' }
      ],
      advice: 'Parçalı fonksiyon sorularında önce sürekliliği (sol limit = sağ limit = f(a)), ancak ondan sonra türevlerin eşitliğini kontrol et.'
    },
    'derivative-basics': {
      prerequisites: ['Limit ve 0/0 belirsizliği', 'Doğru denklemi (nokta–eğim)'],
      symbols: [
        { symbol: 'f′(a)', meaning: 'x = a noktasındaki teğet doğrunun eğimi ve anlık değişim hızı.' },
        { symbol: 'L(x)', meaning: 'a noktası çevresindeki teğet doğru (lineerleştirme) fonksiyonu.' },
        { symbol: 'dy = f′(a) dx', meaning: 'Küçük dx değişimine karşılık gelen doğrusal çıktı tahmini.' }
      ],
      advice: 'Grafik sorularında eksenlere çizilen eğrinin f mi yoksa f′ mü olduğunu ilk saniyede işaretle; f′’nin işareti f’nin artış/azalışını gösterir.'
    },
    'derivative-rules': {
      prerequisites: ['Fark oranından türev fikri', 'Temel trigonometrik özdeşlikler'],
      symbols: [
        { symbol: '(uv)′', meaning: 'Çarpım kuralı: u′v + uv′.' },
        { symbol: 'f′(g(x))g′(x)', meaning: 'Zincir kuralı: dış türevi içte koru, iç türevle çarp.' },
        { symbol: 'y′, y″', meaning: 'Kapalı denklemde y’nin x’e göre birinci ve ikinci türevi.' }
      ],
      advice: 'Kapalı türevde y gördüğün her adımı x’in bir fonksiyonu olarak düşün ve zincir kuralıyla y′ çarpanını mutlaka yaz.'
    },
    transcendentals: {
      prerequisites: ['Bire bir ve ters fonksiyon', 'Zincir kuralı ve mutlak değer'],
      symbols: [
        { symbol: 'ln x, eˣ', meaning: 'Doğal logaritma (x > 0) ve doğal üstel fonksiyon.' },
        { symbol: 'arcsin, arcsec', meaning: 'Esas dallara kısıtlanmış ters trigonometrik fonksiyonlar.' },
        { symbol: 'sinh, cosh', meaning: 'Üstel (eˣ ∓ e⁻ˣ)/2 kombinasyonlu hiperbolik fonksiyonlar.' }
      ],
      advice: 'Değişken tabanlı ve üslü u(x)^v(x) ifadelerinde mutlaka logaritmik türev kullan. arcsec türevinde |u| mutlak değerini ve (cosh u)′ = +sinh u · u′ işaretini unutma.'
    },
    'lhopital-extrema': {
      prerequisites: ['Tüm temel türev kuralları', 'Logaritmik dönüşümler ve Ara Değer Teoremi'],
      symbols: [
        { symbol: '0/0, ∞/∞', meaning: 'L’Hôpital kuralının doğrudan uygulanabildiği iki bölüm belirsizliği.' },
        { symbol: 'c ∈ D_f', meaning: 'f′(c) = 0 veya tanımsız olan aday kritik sayı.' },
        { symbol: 'ODT', meaning: 'Lagrange Ortalama Değer Teoremi: f′(c) = [f(b)−f(a)]/(b−a).' }
      ],
      advice: 'Her L’Hôpital adımından önce pay ve paydanın gerçekten 0/0 veya ∞/∞ verdiğini kontrol et. Rolle ve ODT sorularında ise [a,b] süreklilik ve (a,b) türevlenebilirlik şartlarını açıkça yaz.'
    },
    'curve-analysis': {
      prerequisites: ['Sonsuzda limitler ve L’Hôpital', 'Birinci ve ikinci türev işaret tabloları'],
      symbols: [
        { symbol: 'f′ > 0 / f′ < 0', meaning: 'Fonksiyonun artan / azalan olduğu aralıklar.' },
        { symbol: 'f″ > 0 / f″ < 0', meaning: 'Yukarı konkav (konveks) / aşağı konkav aralıklar.' },
        { symbol: 'y = mx + b', meaning: 'Sonsuzda f(x) − (mx + b) → 0 sağlayan eğik asimptot doğrusu.' }
      ],
      advice: 'Tanım dışı noktaları hem f′ hem f″ işaret tablosuna kesik çizgi olarak yerleştir; kritik ve büküm noktalarının y değerlerini türevde değil özgün f(x) içinde hesapla.'
    }
  };

  /* 9 yeni eklenen MAT1001 alt konusu için formüllü, konuya özgü adım adım çalışma rehberleri */
  const guides = {
    'İkinci derece ve rasyonel eşitsizliklerde işaret tablosu': g(
      'Rasyonel ve polinom eşitsizliklerini içler-dışlar çarpımı yapmadan tek kesir ve katlılık kuralıyla eksiksiz çözmek.',
      [
        gs('Tüm terimleri tek tarafa topla', 'Paydadaki bilinmeyen çarpanın işareti değişebileceğinden iki tarafı payda ile çarpma; sağ tarafı sıfır yapıp ortak paydada topla.', R`\frac{A(x)}{B(x)}\le C\ \Longleftrightarrow\ \frac{A(x)-C\,B(x)}{B(x)}=\frac{P(x)}{Q(x)}\le 0`),
        gs('Pay ve paydayı doğrusal çarpanlara ayır', 'Her kökün katlılığını (tek/çift üs) ve diskriminantı Δ < 0 olup daima aynı işarette kalan çarpanları belirle.', R`\frac{P(x)}{Q(x)}=\frac{a\prod (x-r_i)^{m_i}}{b\prod (x-s_j)^{k_j}},\qquad \Delta=B^2-4AC<0\Rightarrow\text{sabit işaret}`),
        gs('İşaret tablosunda sağdan sola geçiş yap', 'En sağ bölgenin işareti baş katsayıların oranı a/b ile aynıdır. Tek katlı kökte işaret değişir, çift katlı kökte işaret korunur.', R`\text{tek kat } (m\text{ tek}):\ \pm\leftrightarrow\mp,\qquad \text{çift kat } (m\text{ çift}):\ \pm\leftrightarrow\pm`),
        gs('Sınır noktalarını dâhil / hariç olarak ayır', 'Payda kökleri Q(x)=0 olduğundan her eşitsizlikte kesinlikle hariçtir; pay kökleri ise yalnız ≤ veya ≥ durumunda (paydayı sıfır yapmıyorsa) dâhil edilir.', R`Q(s_j)=0\Rightarrow s_j\notin \text{ÇK},\qquad P(r_i)=0\ \text{ve}\ Q(r_i)\ne0\Rightarrow r_i\in\text{ÇK}\ (\le,\ge\text{ için})`)
      ],
      {
        question: '(x² − 9) / (x − 2) ≥ 0 eşitsizliğinin çözüm kümesini işaret tablosuyla yaz.',
        answer: 'Pay kökleri −3 ve 3 (dâhil), payda kökü 2 (hariç). Sağdan sola işaretler (+, −, +, −) olduğundan çözüm [−3, 2) ∪ [3, ∞) olur.',
        latex: R`\frac{(x-3)(x+3)}{x-2}\ge 0\ \Longrightarrow\ x\in[-3,2)\cup[3,\infty)`
      }
    ),
    'Dizilerde Sıkıştırma Teoremi ve alt diziler': g(
      'Salınan dizileri Sıkıştırma Teoremiyle sıfıra kapatmayı ve farklı limitli iki alt diziyle ıraksaklığı kesin olarak kanıtlamayı öğrenmek.',
      [
        gs('Salınan çarpanı sabit sınırlar arasına al', 'Dizide (−1)ⁿ, sin(n) veya cos(n) gibi sabit aralıkta kalan parçayı izole edip iki taraflı eşitsizlik kur.', R`-1\le \sin n,\cos n,(-1)^n\le 1\ \Longrightarrow\ -\frac{1}{n}\le \frac{(-1)^n\cos n}{n}\le \frac{1}{n}`),
        gs('Alt ve üst dizinin aynı L limitine gittiğini göster', 'bₙ ≤ aₙ ≤ cₙ eşitsizliğinde hem bₙ → L hem cₙ → L ise Sıkıştırma Teoremi gereği aₙ → L olur.', R`b_n\le a_n\le c_n\ \text{ve}\ \lim_{n\to\infty}b_n=\lim_{n\to\infty}c_n=L\ \Longrightarrow\ \lim_{n\to\infty}a_n=L`),
        gs('Iraksaklık şüphesinde iki farklı alt dizi seç', 'Yakınsak bir dizinin tüm alt dizileri aynı L limitine gitmelidir. Çift (a₂ₖ) ve tek (a₂ₖ₋₁) indisler farklı limit veriyorsa dizi ıraksaktır.', R`\lim_{k\to\infty}a_{2k}=L_1\ne L_2=\lim_{k\to\infty}a_{2k-1}\ \Longrightarrow\ (a_n)\text{ ıraksaktır}`),
        gs('Sıfır limiti için mutlak değer eşdeğerliğini kullan', 'Yalnız L = 0 durumunda |aₙ| → 0 olması aₙ → 0 ile birebir eşdeğerdir; bunu −|aₙ| ≤ aₙ ≤ |aₙ| eşitsizliği garanti eder.', R`\lim_{n\to\infty}|a_n|=0\ \Longleftrightarrow\ \lim_{n\to\infty}a_n=0`)
      ],
      {
        question: 'aₙ = (3n + (−1)ⁿ n) / (2n + 1) dizisi yakınsak mıdır? Alt dizilerle göster.',
        answer: 'Hayır, ıraksaktır. Çift indislerde a₂ₖ = 8k/(4k+1) → 2, tek indislerde a₂ₖ₋₁ = 2(2k−1)/(4k−1) → 1 olduğundan iki alt dizi farklı limitlere gider.',
        latex: R`\lim_{k\to\infty}a_{2k}=\lim_{k\to\infty}\frac{4(2k)}{4k+1}=2\ne 1=\lim_{k\to\infty}\frac{2(2k-1)}{4k-1}=\lim_{k\to\infty}a_{2k-1}`
      }
    ),
    'Temel özel dizi limitleri ve köklü eşlenik': g(
      'Büyüme hızı hiyerarşisini, Euler (1 + a/n)ⁿ → eᵃ kalıbını ve köklü ∞ − ∞ farklarında eşlenik dönüşümünü hatasız uygulamak.',
      [
        gs('Standart büyüme hızı sırasını tanı', 'n → ∞ iken logaritma < polinom < üstel < faktöriyel < nⁿ sırası geçerlidir; hızlı büyüyen terim paydaysa oran sıfıra çöker.', R`\lim_{n\to\infty}\frac{\ln n}{n^p}=0,\quad \lim_{n\to\infty}\frac{n^p}{a^n}=0\ (a>1),\quad \lim_{n\to\infty}\frac{x^n}{n!}=0`),
        gs('1^∞ kalıbını (1 + a/n)ⁿ tabanına çevir', 'Payı ve paydayı düzenleyip (1 + a/n) biçimine getir, üssü n cinsinden parçalayarak eᵃ limitini çek.', R`\lim_{n\to\infty}\left(1+\frac{a}{n}\right)^{bn}=\left[\lim_{n\to\infty}\left(1+\frac{a}{n}\right)^n\right]^b=e^{ab}`),
        gs('Köklü ∞ − ∞ farkını eşlenikle kesre dönüştür', '√A − √B ifadesinde doğrudan n − n = 0 yazma; pay ve paydayı √A + √B ile çarpıp iki kare farkıyla kökü paydan kaldır.', R`\sqrt{A_n}-\sqrt{B_n}=\frac{A_n-B_n}{\sqrt{A_n}+\sqrt{B_n}}`),
        gs('n > 0 için en yüksek kuvvetle böl', 'Dizilerde n ∈ ℕ pozitif olduğundan √(n²) = n olur; pay ve paydayı baskın n kuvvetine bölerek sonlu limiti oku.', R`\lim_{n\to\infty}\frac{cn+d}{\sqrt{n^2+pn}+\sqrt{n^2+qn}}=\frac{c}{1+1}=\frac{c}{2}`)
      ],
      {
        question: 'lim[n→∞] (1 − 3/n)^(2n) limitini Euler kalıbıyla hesapla.',
        answer: 'İçeride a = −3 ve dış üs 2n olduğundan [(1 + (−3)/n)ⁿ]² → (e⁻³)² = e⁻⁶ bulunur.',
        latex: R`\lim_{n\to\infty}\left(1-\frac{3}{n}\right)^{2n}=\left[\lim_{n\to\infty}\left(1+\frac{-3}{n}\right)^n\right]^2=(e^{-3})^2=e^{-6}`
      }
    ),
    'Ölçekleme, yansıma ve temel trigonometrik özdeşlikler': g(
      'y = A f(b(x − c)) + d dönüşümlerini doğru sırayla okumak ve Pisagor, çift açı, yarım açı özdeşliklerini refleks hâline getirmek.',
      [
        gs('Yatay ölçeklemeyi çarpan parantezine al', 'f(bx + k) ifadesinde gerçek yatay kaymayı görmek için mutlaka b parantezine al: b(x + k/b). Yatay faktör ters etki (1/|b|) yapar.', R`y=A\,f\bigl(b(x-c)\bigr)+d\quad\Longrightarrow\quad \text{yatay ölçek}=\frac{1}{|b|},\ \text{kayma}=c`),
        gs('Yansıma ve periyodu işaretlerinden ayırt et', '−f(x) grafiği x eksenine göre, f(−x) ise y eksenine göre yansıtır. Sinüs ve kosinüsün periyodu 2π/|b|, tanjantın periyodu π/|b|’dir.', R`T_{\sin,\cos}=\frac{2\pi}{|b|},\qquad T_{\tan,\cot}=\frac{\pi}{|b|},\qquad \text{genlik}=|A|`),
        gs('Pisagor ailesini üç biçimde hazır tut', 'sin²x + cos²x = 1 özdeşliğini cos²x ve sin²x ile bölerek türev ve integralde sık çıkan sec² ve csc² ilişkilerini elde et.', R`\sin^2x+\cos^2x=1,\qquad 1+\tan^2x=\sec^2x,\qquad 1+\cot^2x=\csc^2x`),
        gs('Çift açı ve yarım açı dönüşümlerini kullan', 'Kuvvet düşürme (sin²x, cos²x) ve 1 − cos(2x) sadeleştirmeleri hem limit hem de türev denklemlerini çözer.', R`\sin(2x)=2\sin x\cos x,\qquad \sin^2x=\frac{1-\cos 2x}{2},\qquad \cos^2x=\frac{1+\cos 2x}{2}`)
      ],
      {
        question: 'x ∈ (3π/2, 2π) ve cos x = 3/5 ise sin(2x) ve cos(2x) değerlerini bul.',
        answer: 'IV. bölgede sin x = −4/5 olur. Buradan sin(2x) = 2(−4/5)(3/5) = −24/25 ve cos(2x) = 2(9/25) − 1 = −7/25 elde edilir.',
        latex: R`\sin x=-\frac45\ \Longrightarrow\ \sin(2x)=-\frac{24}{25},\quad \cos(2x)=2\left(\frac35\right)^2-1=-\frac{7}{25}`
      }
    ),
    'Limit kuralları ve (1 − cos u)/u limiti': g(
      'Cebirsel limit yasalarının geçerlilik şartlarını denetlemek ve 1 − cos u içeren 0/0 belirsizliklerini L’Hôpital olmadan çözmek.',
      [
        gs('Önce alt limitlerin sonlu varlığını kontrol et', 'Toplam, çarpım ve bölüm kuralları ancak lim f(x) = L ve lim g(x) = M sonlu reel sayılar iken (ve bölümde M ≠ 0 iken) doğrudan uygulanır.', R`\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{\lim_{x\to a}f(x)}{\lim_{x\to a}g(x)}=\frac{L}{M}\qquad (M\ne 0)`),
        gs('1 − cos u ifadesini eşlenik veya yarım açıyla aç', '0/0 belirsizliğinde 1 − cos u gördüğünde ya (1 + cos u) eşleniğiyle sin²u üret ya da 1 − cos u = 2 sin²(u/2) yaz.', R`1-\cos u=\frac{1-\cos^2u}{1+\cos u}=\frac{\sin^2u}{1+\cos u}=2\sin^2\!\left(\frac{u}{2}\right)`),
        gs('İki standart kosinüs limitini türet ve kullan', 'Paydada u varsa limit 0’a, paydada u² varsa limit 1/2’ye gider; u = kx olduğunda katsayı k² olarak dışarı çıkar.', R`\lim_{u\to 0}\frac{1-\cos u}{u}=0,\qquad \lim_{u\to 0}\frac{1-\cos u}{u^2}=\frac12`),
        gs('Katsayı eşleştirme ile sonucu kontrol et', 'tan(ax)/x → a, sin(ax)/(bx) → a/b ve (1 − cos(ax))/x² → a²/2 oranlarını iç ifade u = ax eşleşmesiyle doğrula.', R`\lim_{x\to 0}\frac{1-\cos(ax)}{x^2}=a^2\lim_{u\to 0}\frac{1-\cos u}{u^2}=\frac{a^2}{2}`)
      ],
      {
        question: 'lim[x→0] (1 − cos(6x)) / x² limitini yarım açı veya eşlenik kullanarak hesapla.',
        answer: '1 − cos(6x) = 2 sin²(3x) yazılır; (2 sin²(3x))/x² = 18 · [sin(3x)/(3x)]² → 18 bulunur.',
        latex: R`\lim_{x\to 0}\frac{1-\cos(6x)}{x^2}=\lim_{x\to 0}\frac{2\sin^2(3x)}{x^2}=18\left(\lim_{x\to 0}\frac{\sin 3x}{3x}\right)^2=18`
      }
    ),
    'Bir fonksiyon olarak türev: f ve f′ grafik ilişkisi': g(
      'Verilen bir f′(x) grafiğinden veya formülünden özgün f(x) fonksiyonunun artış/azalışını, yerel ekstremumlarını ve konkavlığını hatasız okumak.',
      [
        gs('f′ grafiğinin yüksekliğini f’nin eğimi olarak oku', 'f′ grafiğinin kendisi yükseliyor mu alçalıyor mu diye bakmadan önce x ekseninin üstünde (+) mi altında (−) mı olduğuna bak.', R`f'(x)>0\ \Rightarrow\ f\text{ artan},\qquad f'(x)<0\ \Rightarrow\ f\text{ azalan},\qquad f'(c)=0\ \Rightarrow\ \text{yatay teğet}`),
        gs('f′’nin x eksenini geçiş yönünden ekstremum ayır', 'f′ sıfır noktasında işareti (+) → (−) çeviriyorsa f’de yerel maksimum, (−) → (+) çeviriyorsa yerel minimum oluşur; eksene teğet kalıp dönüyorsa ekstremum yoktur.', R`f':(+\to -)\ \Rightarrow\ \text{yerel maks},\qquad f':(-\to +)\ \Rightarrow\ \text{yerel min}`),
        gs('f′ grafiğinin kendi eğimini f″ olarak yorumla', 'f′ artıyorsa f″ > 0 (f yukarı konkav), f′ azalıyorsa f″ < 0 (f aşağı konkav) olur; f′’nin yerel tepe/çukurları f’nin büküm noktalarıdır.', R`f'\text{ artan}\ \Longleftrightarrow\ f''>0\ (\text{yukarı konkav}),\qquad f'\text{ yerel uç}\ \Longrightarrow\ f\text{ büküm noktası}`),
        gs('Sivri uç ve düşey teğeti f′ grafiğinde tanı', 'f’nin köşe noktasında f′ sıçrama süreksizliği yapar; f’nin düşey teğetinde ise f′ grafiği ±∞’a giden düşey asimptot üretir.', R`f'_{-}(a)\ne f'_{+}(a)\ \Rightarrow\ f'\text{ sıçrama},\qquad \lim_{x\to a}|f'(x)|=\infty\ \Rightarrow\ \text{düşey teğet}`)
      ],
      {
        question: 'f′(x) = (x + 1)(x − 3)² olan sürekli f fonksiyonunun yerel ekstremum noktaları hangi x değerlerindedir?',
        answer: '(x − 3)² ≥ 0 olduğundan x = 3’te işaret değişmez (+ → +), dolayısıyla ekstremum yoktur. x = −1’de (− → +) geçişiyle yalnız x = −1 yerel minimumdur.',
        latex: R`f'(x)=(x+1)(x-3)^2:\quad (-\infty,-1)\to -,\ (-1,3)\to +,\ (3,\infty)\to +\ \Longrightarrow\ x=-1\text{ yerel min}`
      }
    ),
    'Bir aralık üzerinde türev ve artan–azalan fonksiyonlara giriş': g(
      'Kapalı/açık aralıkta türevlenebilirlik tanımını kurmak ve f′ işareti ile monotonluk aralıklarını tanım kümesi boşluklarına dikkat ederek belirlemek.',
      [
        gs('Aralıkta türevlenebilirlik şartını uçlarla birlikte yaz', 'f’nin [a,b] üzerinde türevlenebilir olması, (a,b) açık aralığındaki her noktada f′(x) varlığına ek olarak a’da sağ, b’de sol türevin sonlu olmasını gerektirir.', R`f\text{ türevlenebilir }[a,b]\ \Longleftrightarrow\ \forall x\in(a,b)\ \exists f'(x)\ \text{ve}\ f'_{+}(a),\,f'_{-}(b)\in\mathbb{R}`),
        gs('Önce tanım dışı noktaları ve f′ kritik adaylarını ayır', 'f′(x) = 0 yapan kökler ile f’nin ya da f′’nin tanımsız olduğu noktaları sayı doğrusuna işaretle; tanım dışı noktayı asla tek parça aralığa katma.', R`\text{Kritik / sınır noktaları:}\quad f'(x)=0\ \ \text{veya}\ \ f'(x)\text{ tanımsız}\ \ \text{veya}\ \ x\notin D_f`),
        gs('Her alt aralıkta f′(x) işaretini belirle', 'ODT sonucu gereği (a,b) üzerinde f′(x) > 0 ise f kesin artan, f′(x) < 0 ise f kesin azalandır; sınırda sürekli ise uç nokta monotonluk aralığına katılabilir.', R`f'(x)>0\ \forall x\in I\ \Longrightarrow\ x_1<x_2\Rightarrow f(x_1)<f(x_2)`),
        gs('Ayrı aralıkları birleşimle değil “ve” ile raporla', 'f(x) = 1/x gibi fonksiyonlar (−∞,0) ve (0,∞) üzerinde ayrı ayrı azalandır ama (−∞,0) ∪ (0,∞) üzerinde tek parça azalan değildir (−1 < 1 iken −1 < +1!).', R`f(x)=\frac{1}{x}:\quad f'(x)=-\frac{1}{x^2}<0\ \text{ama}\ f(-1)=-1<1=f(1)`)
      ],
      {
        question: 'f(x) = x³ − 3x² − 9x + 1 fonksiyonunun artan ve azalan olduğu aralıkları bul.',
        answer: 'f′(x) = 3x² − 6x − 9 = 3(x − 3)(x + 1). (−∞, −1] ve [3, ∞) aralıklarında artan; [−1, 3] aralığında azalandır.',
        latex: R`f'(x)=3(x+1)(x-3):\quad f'>0\text{ on }(-\infty,-1)\cup(3,\infty),\quad f'<0\text{ on }(-1,3)`
      }
    ),
    'Ters trigonometrik türevlerin tamamı: arccot, arcsec ve arccsc': g(
      'Altı ters trigonometrik fonksiyonun esas dallarını, arccot/arcsec/arccsc türevlerinin kapalı türevle türetilişini ve |u| mutlak değerinin rolünü kavramak.',
      [
        gs('Esas değer aralıklarını eşleştir', 'Ters fonksiyonların tanımlı olduğu aralıklar türevdeki karekökün ve tanjantın işaretini doğrudan belirler.', R`\operatorname{arccot}x\in(0,\pi),\qquad \operatorname{arcsec}x\in\left[0,\frac{\pi}{2}\right)\cup\left(\frac{\pi}{2},\pi\right],\qquad |x|\ge 1`),
        gs('Kapalı türev ve dik üçgenle türevi türet', 'y = arcsec x ⇔ sec y = x denkleminde x’e göre türev alınır: sec y tan y · y′ = 1 ⇒ y′ = 1/(sec y tan y).', R`\sec y=x,\ \tan y=\pm\sqrt{x^2-1}\ \Longrightarrow\ \sec y\tan y=|x|\sqrt{x^2-1}`),
        gs('Zincir kuralıyla üç formülü birlikte uygula', 'arccot tüm ℝ’de tanımlı ve eksilidir; arcsec artı, arccsc eksidir ve ikisinde de |u| mutlak değeri zorunludur.', R`(\operatorname{arccot}u)'=-\frac{u'}{1+u^2},\quad (\operatorname{arcsec}u)'=\frac{u'}{|u|\sqrt{u^2-1}},\quad (\operatorname{arccsc}u)'=-\frac{u'}{|u|\sqrt{u^2-1}}`),
        gs('Kofunksiyon toplam özdeşlikleriyle cevabı kontrol et', 'arctan x + arccot x = π/2 ve arcsec x + arccsc x = π/2 sabit olduğundan kofunksiyon türevleri her zaman zıt işaretlidir.', R`\operatorname{arcsec}x+\operatorname{arccsc}x=\frac{\pi}{2}\ \Longrightarrow\ (\operatorname{arccsc}x)'=-(\operatorname{arcsec}x)'`)
      ],
      {
        question: 'y = arcsec(3x) (|x| > 1/3) fonksiyonunun türevini |x| işaretine dikkat ederek hesapla.',
        answer: 'u = 3x, u′ = 3 alınır; y′ = 3 / (|3x|√(9x² − 1)) = 1 / (|x|√(9x² − 1)). Negatif x değerlerinde de payda pozitif kalır.',
        latex: R`y'=\frac{3}{|3x|\sqrt{(3x)^2-1}}=\frac{1}{|x|\sqrt{9x^2-1}}\qquad \left(|x|>\frac13\right)`
      }
    ),
    'Hiperbolik özdeşlikler ve tüm ters hiperbolik türevler': g(
      'Hiperbolik işaret farklarını (Osborn kuralı), altı hiperbolik ve altı ters hiperbolik türevi tanım kümeleriyle eksiksiz kullanmak.',
      [
        gs('Temel özdeşlikten diğer iki özdeşliği üret', 'cosh²x − sinh²x = 1 eşitliğini sırasıyla cosh²x ve sinh²x ile böl; dairesel trigonometrideki + işareti burada − olur.', R`\cosh^2x-\sinh^2x=1\ \Longrightarrow\ 1-\tanh^2x=\operatorname{sech}^2x,\quad \coth^2x-1=\operatorname{csch}^2x`),
        gs('Altı hiperbolik türevde işaret desenini gör', 'sinh, cosh, tanh türevleri pozitif; coth, sech, csch türevlerinin üçü de negatif işaretlidir.', R`(\coth u)'=-\operatorname{csch}^2u\cdot u',\quad (\operatorname{sech}u)'=-\operatorname{sech}u\tanh u\cdot u',\quad (\operatorname{csch}u)'=-\operatorname{csch}u\coth u\cdot u'`),
        gs('artanh ve arcoth formüllerini tanım kümesiyle ayır', 'İkisinin de türev kuralı u′/(1 − u²) biçimindedir; ancak artanh yalnız |u| < 1 üzerinde (türev > 0), arcoth yalnız |u| > 1 üzerinde (türev < 0) tanımlıdır.', R`(\operatorname{artanh}u)'=\frac{u'}{1-u^2}\ (|u|<1),\qquad (\operatorname{arcoth}u)'=\frac{u'}{1-u^2}\ (|u|>1)`),
        gs('arsech ve arcsch türevlerinde mutlak değer ve aralığı denetle', 'arsech yalnız (0,1) açık aralığında, arcsch ise u ≠ 0 için tanımlıdır ve arcsch paydasında |u| mutlak değeri zorunludur.', R`(\operatorname{arsech}u)'=-\frac{u'}{u\sqrt{1-u^2}}\ (0<u<1),\qquad (\operatorname{arcsch}u)'=-\frac{u'}{|u|\sqrt{1+u^2}}\ (u\ne 0)`)
      ],
      {
        question: 'y = artanh(sin x) (−π/2 < x < π/2) fonksiyonunun türevini en sade biçimde bul.',
        answer: '|sin x| < 1 sağlandığından y′ = cos x / (1 − sin²x) = cos x / cos²x = 1/cos x = sec x elde edilir.',
        latex: R`y'=\frac{\cos x}{1-\sin^2x}=\frac{\cos x}{\cos^2x}=\sec x\qquad \left(-\frac{\pi}{2}<x<\frac{\pi}{2}\right)`
      }
    )
  };

  const details = {
    'Sayı kümeleri ve aralık okuma': d(
      ['Matematikte her işlem ancak tanımlı olduğu sayı kümesinde anlamlıdır. Doğal sayılardan reel sayılara genişlerken her adımda daha zengin bir yapı kurarız: örneğin √2 rasyonel olmasa da sayı doğrusunda yer alan bir reel sayıdır.', 'Aralık gösterimi sonsuz sayıda reel sayıyı kısaca paketler. Köşeli ayraç uç noktanın kümeye dâhil olduğunu, açık parantez ise sınırın hemen yanına kadar gidilip uç noktanın dışlandığını gösterir.'],
      'Bir denklemin, eşitsizliğin veya fonksiyonun geçerli x kümesini yazarken.',
      ['[a,b]: a ≤ x ≤ b kapalı aralığı; iki uç da dâhildir.', '(a,b): a < x < b açık aralığı; iki uç da hariçtir.', '∪ / ∩: kümelerin birleşimi (“veya”) ve kesişimi (“ve”); A∖{c} ise tek bir c noktasının çıkarılmasıdır.'],
      '−3 < x ≤ 4 ve x ≠ 1 koşullarını aralık birleşimi olarak yaz.',
      [
        p('Önce eşitsizliğin uç noktalarını ayır: −3 kesin küçük olduğundan açık parantez, 4 küçük-eşit olduğundan köşeli parantez alır.', R`\{x\in\mathbb{R}: -3<x\le 4\}=(-3,4]`),
        p('Şimdi x ≠ 1 dışlama koşulunu aralığın içine uygula; 1 noktası (−3, 4] aralığının iç noktası olduğu için aralığı iki parçaya böler.', R`(-3,4]\setminus\{1\}=(-3,1)\cup(1,4]`),
        p('Kontrol: x = 1 her iki açık uçta da dışlanmıştır, x = −3 hariçtir ve x = 4 sağ uçta dâhildir.')
      ],
      '∞ veya −∞ yanına köşeli parantez [ koymak. Sonsuz bir reel sayı olmadığı için daima açık parantez ( ) kullanılır.'
    ),
    'Mutlak değer bir uzaklıktır': d(
      ['Mutlak değer |x|, x’in sıfıra olan uzaklığını ölçer; |x − a| ise sayı doğrusunda x ile a noktaları arasındaki mesafedir. Bu geometrik bakış bütün mutlak değerli eşitsizlikleri ezberden kurtarır.', '|x − a| < r eşitsizliği “a merkezine uzaklığı r’den küçük noktalar” yani (a−r, a+r) açık aralığıdır; |x − a| > r ise bu aralığın dışını, yani iki ayrı sonsuz ucu verir.'],
      'Uzaklık eşitsizliklerini çözerken veya √(x²) içeren ifadeleri sadeleştirirken.',
      ['|x − a| < r ⇔ a − r < x < a + r: a merkezli r yarıçaplı açık aralık.', '√(x²) = |x|: x negatifse −x, pozitifse +x çıkar.', 'Üçgen eşitsizliği: |a + b| ≤ |a| + |b| ve ters biçimi ||a| − |b|| ≤ |a − b|.'],
      '|2x + 4| > 6 eşitsizliğini uzaklık yorumuyla çöz.',
      [
        p('İfadeden pozitif 2 ortak çarpanını mutlak değer dışına al ve iki tarafı 2’ye böl.', R`|2(x+2)|=2|x+2|>6\ \Longleftrightarrow\ |x-(-2)|>3`),
        p('Merkez a = −2 ve yarıçap r = 3’tür. −2’ye uzaklığı 3’ten büyük noktalar sol tarafta −2 − 3 = −5’ten küçük, sağ tarafta −2 + 3 = 1’den büyüktür.', R`x<-5\quad\text{veya}\quad x>1\ \Longleftrightarrow\ x\in(-\infty,-5)\cup(1,\infty)`),
        p('Deneme kontrolü: x = 0 için |4| = 4 > 6 yanlış (dışarıda), x = 2 için |8| = 8 > 6 doğru (çözümde).')
      ],
      '√(x²) yerine doğrudan x yazmak ve |u| > r eşitsizliğini −r < u < r diye araya sıkıştırmak.'
    ),
    'Kompleks sayılarda işlem ve eşlenik': d(
      ['x² + 1 = 0 denkleminin reel sayılarda kökü yoktur; i² = −1 tanımı reel ekseni dik bir sanal eksenle tamamlayarak cebirsel açıdan kapalı ℂ düzlemini kurar.', 'Bir komplekse bölmek için paydayı eşleniği a − bi ile çarparız çünkü z · z̄ = a² + b² her zaman negatif olmayan bir reel sayıdır; böylece kesir yeniden standart a + bi biçimine döner.'],
      'Kompleks sayılarda toplama, çarpma, bölme veya i’nin yüksek kuvvetleri hesaplanırken.',
      ['z = a + bi: a = Re(z) reel kısım, b = Im(z) sanal katsayı (i içermez).', 'z̄ = a − bi: eşlenik; z · z̄ = a² + b² = |z|² daima reeldir.', 'i⁴ = 1: kuvvetler 4’e bölüm kalanına göre {1, i, −1, −i} döngüsünde tekrar eder.'],
      '(4 − 2i) / (1 + i) sayısını a + bi biçiminde yaz.',
      [
        p('Pay ve paydayı paydanın eşleniği 1 − i ile çarp ve dağıt.', R`\frac{(4-2i)(1-i)}{(1+i)(1-i)}=\frac{4-4i-2i+2i^2}{1-i^2}`),
        p('i² = −1 yerine koy: pay 4 − 6i − 2 = 2 − 6i, payda 1 − (−1) = 2 olur.', R`\frac{2-6i}{2}=1-3i`),
        p('Ters çarpım kontrolü: (1 − 3i)(1 + i) = 1 + i − 3i − 3i² = 4 − 2i; sonuç tam tutar.')
      ],
      'i² yerine +1 yazmak veya z = 3 − 5i için sanal kısmı −5i olarak belirtmek (sanal kısım Im(z) = −5 reel katsayısıdır).'
    ),
    'Modül, argüman ve kutupsal gösterim': d(
      ['Her z = a + bi sayısı karmaşık düzlemde (a,b) noktasına karşılık gelir; modül |z| = √(a² + b²) orijine olan Öklid uzaklığı, argüman θ ise pozitif reel eksenle yapılan açıdır.', 'Kutupsal biçim r(cos θ + i sin θ) çarpma ve üs almayı olağanüstü sadeleştirir: modüller çarpılır/kuvveti alınır, açılar toplanır/çarpılır (De Moivre).'],
      'Karmaşık sayının mutlak değerini, açısını veya yüksek kuvvetlerini (z⁶, z¹⁰ gibi) hesaplarken.',
      ['r = |z| = √(a²+b²) ≥ 0.', 'arg(z): θ açısı (a,b) noktasının bulunduğu bölgeye göre (a = r cos θ, b = r sin θ) seçilir.', 'De Moivre: zⁿ = rⁿ(cos nθ + i sin nθ) (n ∈ ℤ).'],
      '(−1 + √3 i)⁶ sayısını kutupsal biçim ve De Moivre ile hesapla.',
      [
        p('Önce modülü hesapla ve noktayı düzlemde yerleştir: (−1, √3) ikinci bölgededir.', R`r=\sqrt{(-1)^2+(\sqrt3)^2}=2,\qquad \cos\theta=-\frac12,\ \sin\theta=\frac{\sqrt3}{2}\ \Rightarrow\ \theta=\frac{2\pi}{3}`),
        p('Sayıyı kutupsal biçimde yaz ve De Moivre teoremini n = 6 için uygula.', R`z^6=\left[2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right)\right]^6=2^6\left(\cos 4\pi+i\sin 4\pi\right)`),
        p('cos 4π = 1 ve sin 4π = 0 olduğundan sonuç saf reel bir sayıya sadeleşir.', R`z^6=64(1+0i)=64`)
      ],
      'θ bulurken sadece arctan(b/a) hesaplayıp II. veya III. bölgedeki noktaya π eklemeyi unutmak.'
    ),
    'İkinci derece ve rasyonel eşitsizliklerde işaret tablosu': d(
      [
        'Rasyonel veya ikinci derece eşitsizlikleri çözerken bilinmeyen x’in pozitif mi negatif mi olduğunu bilmediğimiz için iki tarafı (x − 1) gibi bir çarpanla çarpmak eşitsizlik yönünü gizlice ters çevirir ve çözüm kümesinin yarısını yok eder. Bu yüzden temel kural, tüm terimleri sol tarafa geçirip tek bir P(x)/Q(x) kesrine indirmektir.',
        'Sürekli bir polinom veya rasyonel kesir, yalnızca payının sıfır olduğu köklerde ve paydasının sıfır olduğu düşey asimptot noktalarında işaret değiştirebilir. Bu kritik noktalar sayı doğrusunu alt aralıklara böler ve her alt aralıkta kesrin işareti sabittir.',
        'Köklerin katlılığı (üssün tek ya da çift olması) tablonun kalbidir: tek katlı (x − r)¹ çarpanı r’yi geçerken işaret değiştirir, çift katlı (x − r)² çarpanı ise r’nin iki yanında da pozitiftir. Ancak x = r noktasının kendisi paydaysa asla dâhil edilmez; paydaysa ve eşitsizlik ≤ veya ≥ ise tek nokta olarak çözüme katılabilir.'
      ],
      'P(x)/Q(x) ≤ 0, ≥ 0, < 0, > 0 biçimindeki polinom, ikinci derece veya kesirli eşitsizlikleri çözerken.',
      [
        'Tek taraf kuralı: A(x)/B(x) ≤ C ⇔ [A(x) − C·B(x)] / B(x) ≤ 0; asla içler-dışlar yapma.',
        'Pay kökü: P(r) = 0 (ve Q(r) ≠ 0) ise ≤ / ≥ eşitsizliklerinde çözüme dâhildir (dolu daire).',
        'Payda kökü: Q(s) = 0 kesri tanımsız yaptığı için her zaman hariçtir (çift çizgi / boş daire).',
        'Katlılık: tek katlı kökte işaret değişir (+ ↔ −); çift katlı kökte işaret korunur (+ → + veya − → −).'
      ],
      '(x + 2) / (x − 1) ≤ 2 eşitsizliğinin çözüm kümesini işaret tablosuyla bul.',
      [
        p('İçler-dışlar çarpımı YAPMA; 2 sayısını sol tarafa alıp tek kesir hâlinde payda eşitle.', R`\frac{x+2}{x-1}-2\le 0\ \Longleftrightarrow\ \frac{(x+2)-2(x-1)}{x-1}\le 0`),
        p('Payı düzenleyerek standart P(x)/Q(x) biçimini ve kökleri çıkar.', R`\frac{4-x}{x-1}\le 0\quad\Longrightarrow\quad \text{pay kökü }x=4\ (\text{dâhil}),\ \text{payda kökü }x=1\ (\text{hariç})`),
        p('Baş katsayı oranı (−1)/(+1) = −1 olduğundan en sağda (x > 4) işaret eksidir; her iki kök tek katlı olduğundan işaret sırayla değişir.', R`(-\infty,1):\ (-),\qquad (1,4):\ (+),\qquad (4,\infty):\ (-)`),
        p('≤ 0 istendiği için negatif bölgeler ve dâhil olan pay kökü x = 4 birleştirilir (x = 1 hariç kalır).', R`\text{ÇK}=(-\infty,1)\cup[4,\infty)`)
      ],
      '(x+2)/(x−1) ≤ 2 sorusunda her iki tarafı x−1 ile çarpıp x−1’in negatif olduğu x < 1 bölgesini tamamen kaybetmek.'
    ),
    'Dizi: doğal sayı girdili fonksiyon': d(
      ['Bir reel dizi, tanım kümesi tam sayı/doğal sayı indisleri {1, 2, 3, …} olan özel bir fonksiyondur; grafiği kesintisiz bir eğri değil, ayrık noktalardan oluşur.', 'Özyinelemeli dizilerde her terim bir öncekinden hesaplanır; bu yüzden aₙ ile n’yi karıştırmadan a₁ → a₂ → a₃ sırasını adım adım takip etmek gerekir.'],
      'Genel terimden ilk terimleri üretirken veya özyinelemeli dizi bağıntısını çözerken.',
      ['(aₙ): n ∈ ℕ indisine karşılık gelen sıralı reel sayılar listesi.', 'aₙ₊₁ = F(aₙ): özyineleme kuralı; başlangıç terimi a₁ olmadan dizi belirlenmez.', 'Kapalı formül: n’yi doğrudan yerine koyarak herhangi bir aₙ terimini verir.'],
      'a₁ = 4 ve aₙ₊₁ = 3 − 2/aₙ dizisinin ilk dört terimini hesapla.',
      [
        p('Başlangıç terimi a₁ = 4’ü özyineleme kuralına koyarak a₂ terimini üret.', R`a_2=3-\frac{2}{a_1}=3-\frac{2}{4}=\frac{5}{2}`),
        p('Şimdi a₂ = 5/2 değerini kurala yerleştirip a₃ terimini bul.', R`a_3=3-\frac{2}{5/2}=3-\frac{4}{5}=\frac{11}{5}`),
        p('Aynı adımla a₄ terimini hesapla ve terimlerin 2’ye doğru azaldığını gözlemle.', R`a_4=3-\frac{2}{11/5}=3-\frac{10}{11}=\frac{23}{11}`)
      ],
      'Özyineleme kuralında aₙ gördüğün yere yanlışlıkla n sayısını koymak.'
    ),
    'Monotonluk: ardışık fark veya oran': d(
      ['Bir dizinin arttığını ya da azaldığını yalnızca ilk birkaç terime bakarak söylemek yanıltıcıdır; tüm n ≥ 1 indisleri için genel bir cebirsel kanıt gerekir.', 'aₙ₊₁ − aₙ farkı tüm n’lerde işaret kısıtından bağımsız çalışır; aₙ₊₁/aₙ oranı ise ancak bütün terimler kesin pozitifken (aₙ > 0) güvenlidir.'],
      '“Bu dizi artan mı azalan mı?” sorularında veya Monoton Yakınsaklık Teoreminin ilk şartını kanıtlarken.',
      ['aₙ₊₁ − aₙ ≥ 0 (azalmayan / artan), > 0 (kesin artan).', 'aₙ₊₁ / aₙ ≤ 1 (yalnız aₙ > 0 ise artmayan / azalan).', 'Nihai monotonluk: n ≥ N₀ sonrasında monotonluk da yakınsaklık için yeterlidir.'],
      'aₙ = n / 2ⁿ dizisinin n ≥ 1 için azalan (artmayan) olduğunu göster.',
      [
        p('Tüm n ≥ 1 için aₙ = n/2ⁿ > 0 olduğundan ardışık terim oranını güvenle kurabiliriz.', R`\frac{a_{n+1}}{a_n}=\frac{(n+1)/2^{n+1}}{n/2^n}=\frac{n+1}{2n}`),
        p('Oranı 1 ile karşılaştır: pay ve payda farkı 2n − (n + 1) = n − 1 ≥ 0 (n ≥ 1 için).', R`\frac{n+1}{2n}=1-\frac{n-1}{2n}\le 1\quad (\forall n\ge 1)`),
        p('Dolayısıyla a₁ = a₂ = 1/2 eşitliğiyle n ≥ 1 için artmayan, n ≥ 2 için kesin azalan (aₙ₊₁ < aₙ) olduğu kanıtlanır.')
      ],
      'Terimleri negatif olabilen bir dizide aₙ₊₁/aₙ > 1 bulup diziyi artan ilan etmek.'
    ),
    'Limit ve yakınsaklığın anlamı': d(
      ['aₙ → L ifadesi, seçilen her ε > 0 hata bandı (L − ε, L + ε) içine dizinin baştan sonlu sayıdaki terimi hariç tüm terimlerinin girmesi demektir.', 'Yakınsak her dizi mutlaka sınırlıdır; ancak tersi doğru değildir: (−1)ⁿ sınırlı olduğu hâlde +1 ve −1 değerlerine giden iki farklı alt dizisi yüzünden yakınsamaz.'],
      'ε–N kesin tanımıyla dizi limiti kanıtlarken veya sınırlılık–yakınsaklık karşı örnekleri incelerken.',
      ['ε > 0: L’ye izin verilen en büyük uzaklık toleransı.', 'N ∈ ℕ: n ≥ N olduktan sonraki tüm terimlerin hata bandında kaldığı eşik indis.', 'Yakınsak ⇒ Sınırlı; Sınırsız ⇒ Iraksak (fakat sınırlı ⇏ yakınsak).'],
      'aₙ = (2n + 1)/n dizisinin limitinin 2 olduğunu ε–N tanımıyla göster.',
      [
        p('Verilen keyfi ε > 0 için |aₙ − 2| hata uzaklığını sadeleştir.', R`|a_n-2|=\left|\frac{2n+1}{n}-2\right|=\left|\frac{1}{n}\right|=\frac{1}{n}`),
        p('Hatanın ε’dan küçük kalması için gereken n eşitsizliğini çöz.', R`\frac{1}{n}<\varepsilon\ \Longleftrightarrow\ n>\frac{1}{\varepsilon}`),
        p('N > 1/ε olacak biçimde bir doğal sayı (ör. N = ⌊1/ε⌋ + 1) seçilirse tüm n ≥ N için |aₙ − 2| = 1/n ≤ 1/N < ε sağlanır; dolayısıyla lim aₙ = 2’dir.')
      ],
      'Sınırlı olduğu bilinen her diziyi doğrudan yakınsak varsaymak veya ε yerine sabit sayı koyarak ispatı bitirmek.'
    ),
    'Sınırlı monoton diziler ve limit hesabı': d(
      ['Reel sayıların tamlık aksiyomundan doğan Monoton Yakınsaklık Teoremi şunu söyler: yukarı doğru ilerleyen (azalmayan) bir dizi üstten bir duvarla (M) sınırlanmışsa mutlaka sonlu bir limite dayanmak zorundadır.', 'Özyinelemeli bir dizide L = F(L) denklemi sadece “eğer limit varsa ne olabilir?” sorusunu yanıtlar; önce sınır ve monotonluk tümevarımla gösterilmelidir.'],
      'Özyinelemeli dizilerin yakınsaklık kanıtında ve rasyonel dizi limitlerinde.',
      ['aₙ azalmayan ve aₙ ≤ M ⇒ ∃ L ≤ M: aₙ → L.', 'aₙ artmayan ve aₙ ≥ m ⇒ ∃ L ≥ m: aₙ → L.', 'Süreklilik geçişi: aₙ → L ve F sürekli ise aₙ₊₁ = F(aₙ) ⇒ L = F(L).'],
      'a₁ = √2 ve aₙ₊₁ = √(2 + aₙ) dizisinin yakınsaklığını ve limitini bul.',
      [
        p('Tümevarımla üst sınır 0 < aₙ < 2 göster: a₁ = √2 < 2. aₙ < 2 varsayımıyla aₙ₊₁ = √(2 + aₙ) < √4 = 2 olur.', R`0<a_n<2\ \Longrightarrow\ 0<a_{n+1}=\sqrt{2+a_n}<\sqrt{4}=2`),
        p('Monotonluğu pozitif terimlerin kare farkıyla kanıtla; 0 < aₙ < 2 iken fark kesin pozitiftir.', R`a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(1+a_n)>0\ \Longrightarrow\ a_{n+1}>a_n`),
        p('Artan ve üstten 2 ile sınırlı olduğundan L ∈ [√2, 2] limiti vardır. L = √(2 + L) çözülür ve pozitif kök seçilir.', R`L^2-L-2=(L-2)(L+1)=0,\quad L>0\ \Longrightarrow\ L=2`)
      ],
      'L² − L − 2 = 0 denkleminden çıkan L = −1 kökünü işaret incelemesi yapmadan ikinci bir limit gibi sunmak.'
    ),
    'Dizilerde Sıkıştırma Teoremi ve alt diziler': d(
      [
        'Terimleri (−1)ⁿ, sin(n) veya cos(n) gibi salınım yapan dizilerde standart cebirsel limit yasaları tek başına yetersiz kalır; çünkü salınan parçanın kendi limiti yoktur. Sıkıştırma (Sandviç) Teoremi, bu karmaşık terimi aşağıdan ve yukarıdan aynı L limitine giden iki basit dizi arasına kapatarak kesin sonucu verir.',
        'Sıkıştırmanın en güçlü özel durumu “sınırlı × sıfıra giden = sıfır” ilkesidir: |sₙ| ≤ M ve bₙ → 0 ise −M|bₙ| ≤ sₙbₙ ≤ M|bₙ| eşitsizliği iki ucu da sıfıra çeker. Ayrıca −|aₙ| ≤ aₙ ≤ |aₙ| sayesinde |aₙ| → 0 olması aₙ → 0 ile tam eşdeğerdir.',
        'Alt dizi ölçütü ise bunun karşı kutbundaki ıraksaklık dedektörüdür: (aₙ) → L yakınsak ise seçilen her (a_{n_k}) alt dizisi de aynı L’ye gitmek zorundadır. Bu nedenle çift ve tek indisli alt diziler farklı limitlere gidiyorsa ana dizinin yakınsaması imkânsızdır.'
      ],
      'İçinde (−1)ⁿ, sin(n), cos(n), n! bulunan dizi limitlerinde veya salınan bir dizinin ıraksaklığını kanıtlarken.',
      [
        'bₙ ≤ aₙ ≤ cₙ ve lim bₙ = lim cₙ = L ⇒ lim aₙ = L (Sıkıştırma Teoremi).',
        '−M ≤ sₙ ≤ M ve bₙ → 0 ⇒ sₙ bₙ → 0 (sınırlı çarpı sıfıra giden).',
        '|aₙ| → 0 ⇔ aₙ → 0 (yalnız sıfır limiti için çift yönlü eşdeğerlik).',
        'a₂ₖ → L₁ ≠ L₂ ← a₂ₖ₋₁ ⇒ (aₙ) ıraksaktır (alt dizi ıraksaklık ölçütü).'
      ],
      'aₙ = (2n + (−1)ⁿ cos n) / (3n + 1) dizisinin limitini Sıkıştırma Teoremiyle adım adım bul.',
      [
        p('Önce pay ve paydayı baskın terim n > 0 ile bölerek salınan parçayı izole et.', R`a_n=\frac{2+\dfrac{(-1)^n\cos n}{n}}{3+\dfrac{1}{n}}`),
        p('Salınan terimin mutlak değerini |cos n| ≤ 1 ve |(−1)ⁿ| = 1 özellikleriyle üstten sınırla.', R`-\frac{1}{n}\le \frac{(-1)^n\cos n}{n}\le \frac{1}{n}\qquad (\forall n\ge 1)`),
        p('Sol sınır −1/n → 0 ve sağ sınır 1/n → 0 olduğundan Sıkıştırma Teoremi ortadaki terimi 0’a kilitler.', R`\lim_{n\to\infty}\frac{(-1)^n\cos n}{n}=0`),
        p('Artık pay ve paydanın limitleri ayrı ayrı sonlu ve payda limiti 3 ≠ 0 olduğundan bölüm kuralıyla sonucu yaz.', R`\lim_{n\to\infty}a_n=\frac{2+0}{3+0}=\frac{2}{3}`)
      ],
      'lim cos(n) mevcut olmadığı için cos(n)/n limitine “yoktur” demek. Sınırlı bir dizi 1/n gibi sıfıra giden bir terimle çarpılınca sıkışarak 0’a gider.'
    ),
    'Temel özel dizi limitleri ve köklü eşlenik': d(
      [
        'Karmaşık görünen birçok dizi limiti aslında az sayıda temel yapı taşının bileşimidir: geometrik rⁿ (|r| < 1 için 0), n. kökler n^(1/n) → 1 ve c^(1/n) → 1, faktöriyel baskınlığı xⁿ/n! → 0 ve bileşik büyümenin temeli Euler limiti (1 + a/n)ⁿ → eᵃ.',
        'Büyüme hızı hiyerarşisi ln n ≪ nᵖ ≪ aⁿ ≪ n! ≪ nⁿ (p > 0, a > 1) sınavda limitin sonucunu anında öngörmeni sağlar; elbette kanıt yazarken uygun oran testi, sıkıştırma veya n ile bölme adımı açıkça gösterilmelidir.',
        '√(n² + pn + q) − √(n² + rn + s) biçimindeki ∞ − ∞ farkları ise en sık hata yapılan belirsizliktir. Köklerin içindeki doğrusal pn ve rn terimleri sonsuzda ihmal edilemez; pay ve paydayı eşlenik kök toplamıyla çarpmak iki kare farkıyla √ işaretini kaldırıp kesin katsayı farkını ortaya çıkarır.'
      ],
      'Üstel, faktöriyelli, n. köklü, 1^∞ Euler kalıplı veya köklü ∞ − ∞ farkı içeren dizi limitlerini hesaplarken.',
      [
        '(1 + a/n)ⁿ → eᵃ (tüm a ∈ ℝ için; genel üste (1 + a/n)^(bn) → e^(ab)).',
        'n^(1/n) → 1 ve c^(1/n) → 1 (c > 0); |r| < 1 için rⁿ → 0.',
        'xⁿ/n! → 0 (tüm x ∈ ℝ için; faktöriyel her üstelden hızlı büyür).',
        '√A − √B = (A − B) / (√A + √B): ∞ − ∞ köklü farkını kesre çevirir.'
      ],
      'aₙ = √(n² + 5n + 1) − √(n² − n) dizisinin limitini eşlenik yöntemiyle hesapla.',
      [
        p('n → ∞ iken ifade ∞ − ∞ belirsizliğidir. Pay ve paydayı eşlenik kök toplamıyla çarp.', R`a_n=\bigl(\sqrt{n^2+5n+1}-\sqrt{n^2-n}\bigr)\cdot\frac{\sqrt{n^2+5n+1}+\sqrt{n^2-n}}{\sqrt{n^2+5n+1}+\sqrt{n^2-n}}`),
        p('Payda iki kare farkı (√A)² − (√B)² = A − B uygulayarak n² terimlerini sadeleştir.', R`a_n=\frac{(n^2+5n+1)-(n^2-n)}{\sqrt{n^2+5n+1}+\sqrt{n^2-n}}=\frac{6n+1}{\sqrt{n^2+5n+1}+\sqrt{n^2-n}}`),
        p('n ∈ ℕ pozitif olduğundan n = √(n²) yazıp pay ve paydayı n ile böl.', R`a_n=\frac{6+\dfrac{1}{n}}{\sqrt{1+\dfrac{5}{n}+\dfrac{1}{n^2}}+\sqrt{1-\dfrac{1}{n}}}`),
        p('1/n ve 1/n² terimleri 0’a gittiğinden sonlu limiti doğrudan oku.', R`\lim_{n\to\infty}a_n=\frac{6+0}{\sqrt{1}+\sqrt{1}}=\frac{6}{2}=3`)
      ],
      '√(n² + 5n) − n ifadesinde n → ∞ diyerek kökü √(n²) = n alıp sonucu n − n = 0 sanmak!'
    ),
    'Tanım kümesi ve görüntü kümesi': d(
      ['Fonksiyon makinesine hangi x değerlerinin girebileceğini tanım kümesi (D_f), makineden hangi y çıktılarının çıkabileceğini görüntü kümesi belirler.', 'En yaygın üç doğal kısıt şunlardır: çift dereceli kökün içi negatif olamaz, logaritmanın içi kesin pozitif olmalıdır ve hiçbir kesrin paydası sıfır olamaz.'],
      'Bir fonksiyonun en geniş reel tanım kümesini veya verilen bir aralıktaki görüntü kümesini bulurken.',
      ['√u ⇒ u ≥ 0; ancak paydadaki 1/√u ⇒ u > 0.', 'ln u ⇒ u > 0 (sıfır ve negatif değerler yasaktır).', 'f(D): D tanım kümesi üzerindeki tüm f(x) çıktılarının kümesi (görüntü kümesi).'],
      'f(x) = ln(x + 2) / √(5 − x) fonksiyonunun en geniş reel tanım kümesini bul.',
      [
        p('Paydaki doğal logaritmanın tanımlı olması için iç ifade kesin pozitif olmalıdır.', R`x+2>0\ \Longleftrightarrow\ x>-2`),
        p('Paydadaki karekök hem reel olmalı hem sıfırdan farklı kalmalıdır; dolayısıyla iç ifade kesin pozitiftir.', R`5-x>0\ \Longleftrightarrow\ x<5`),
        p('İki koşulun kesişimi hem −2 hem 5 uçlarının hariç olduğu açık aralığı verir.', R`D_f=(-2,\infty)\cap(-\infty,5)=(-2,5)`)
      ],
      'Paydadaki √(5−x) için 5−x ≥ 0 yazıp x = 5 noktasını tanım kümesine dâhil etmek.'
    ),
    'İşlemler, bileşke ve ters fonksiyon': d(
      ['f ∘ g bileşkesi ardışık iki işlemdir: önce x girdisi g’den geçer (x ∈ D_g), ardından elde edilen g(x) çıktısı f’nin izinli girdileri içinde kalmalıdır (g(x) ∈ D_f).', 'Bir fonksiyonun tersinin yine fonksiyon olabilmesi için her çıktının yalnız tek bir girdiden gelmesi (bire bir olması) gerekir; bu yüzden x² gibi fonksiyonların tersi ancak [0,∞) gibi kısıtlı bir tanım kümesinde alınır.'],
      'Bileşke fonksiyon kurarken, bileşke tanım kümesi bulurken veya ters fonksiyon f⁻¹ hesaplarken.',
      ['D_{f∘g} = {x ∈ D_g : g(x) ∈ D_f}: sadece sadeleştirilmiş son formüle bakma!', 'y = f(x) ⇔ x = f⁻¹(y) (bire bir fonksiyonlar için).', 'D_{f⁻¹} = R_f ve R_{f⁻¹} = D_f (tanım ve görüntü kümeleri yer değiştirir).'],
      'f(x) = (2x + 1)/(x − 3) (x ≠ 3) fonksiyonunun tersini ve tersinin tanım kümesini bul.',
      [
        p('y = (2x + 1)/(x − 3) eşitliğinde içler-dışlar çarpımı yap ve x içeren terimleri bir tarafa topla.', R`y(x-3)=2x+1\ \Longleftrightarrow\ xy-2x=3y+1`),
        p('x parantezine alıp böl (y = 2 olamaz); ardından x ile y harflerini değiştir.', R`x=\frac{3y+1}{y-2}\ \Longrightarrow\ f^{-1}(x)=\frac{3x+1}{x-2}`),
        p('Tersin tanım kümesi D_{f⁻¹} = ℝ∖{2} olup aynı zamanda özgün f fonksiyonunun görüntü kümesidir.')
      ],
      'f⁻¹(x) ile 1/f(x) çarpmaya göre tersini birbirine karıştırmak.'
    ),
    'Simetri ve grafik dönüşümleri': d(
      ['Çift fonksiyonlar y eksenine göre ayna simetrisine (f(−x) = f(x)), tek fonksiyonlar orijine göre dönme simetrisine (f(−x) = −f(x)) sahiptir; ancak simetri testi yapılmadan önce tanım kümesinin de sıfıra göre simetrik olduğu kontrol edilmelidir.', 'Grafik ötelemede y = f(x−a) + b ifadesinde x’in yanındaki −a yatayda +a yönüne (sağa), dışarıdaki +b ise dikeyde +b yönüne (yukarı) kaydırır.'],
      'Fonksiyonun tek/çift durumunu test ederken veya temel grafiklerden öteleme yaparken.',
      ['f(−x) = f(x) (çift, y-eksenine simetrik) / f(−x) = −f(x) (tek, orijine simetrik).', 'y = f(x − a) + b: a birim sağa, b birim yukarı öteleme.', 'Simetri ön şartı: x ∈ D_f ⇔ −x ∈ D_f olmalıdır.'],
      'f(x) = x / (x² + 1) fonksiyonunun tek/çiftliğini belirle.',
      [
        p('Önce tanım kümesini kontrol et: tüm reel x’ler için x² + 1 ≥ 1 > 0 olduğundan D_f = ℝ sıfıra göre simetriktir.', R`D_f=\mathbb{R}\quad (\forall x\in D_f\Rightarrow -x\in D_f)`),
        p('Fonksiyonda x yerine −x yazıp işaret değişimini incele.', R`f(-x)=\frac{-x}{(-x)^2+1}=-\frac{x}{x^2+1}=-f(x)`),
        p('f(−x) = −f(x) sağlandığından f tek fonksiyondur ve grafiği orijine göre simetriktir.')
      ],
      'y = (x + 2)² grafiğini x + 2’deki artı yüzünden 2 birim sağa kaydırmak (sıfır yapan nokta x = −2 olduğu için 2 birim sola kayar).'
    ),
    'Parçalı, rasyonel ve trigonometrik grafikler': d(
      ['Parçalı fonksiyonlar farklı x aralıklarında farklı kurallar kullanır; bir sınır noktasında eşitliği içeren dalın değeri dolu noktayla, diğer dalın limiti ise açık daireyle gösterilir.', 'Rasyonel fonksiyonlarda pay ve paydada ortak çarpan sadeleşiyorsa grafikte o x değerinde “delik”, sadeleşmeyen payda sıfırında ise “düşey asimptot” vardır.'],
      'Parçalı tanım çizerken, delik/asimptot ayırırken ve sin/cos/tan grafiklerinin periyodunu okurken.',
      ['Rasyonel sadeleşme: (x−a) tamamen giderse delik; paydada kalırsa düşey asimptot.', 'cos x = 0 ⇒ x = π/2 + kπ noktalarında tan x ve sec x düşey asimptot yapar.', 'İki fonksiyonun eşit olması için kurallarıyla birlikte tanım kümeleri de aynı olmalıdır.'],
      'f(x) = (x² − 1)/(x − 1) ile g(x) = x + 1 grafikleri arasındaki fark nedir?',
      [
        p('Önce her iki fonksiyonun tanım kümesini ayır: f için payda x − 1 ≠ 0 olmalıdır.', R`D_f=\mathbb{R}\setminus\{1\},\qquad D_g=\mathbb{R}`),
        p('x ≠ 1 koşulu altında f(x)’in payını iki kare farkıyla çarpanlarına ayırıp sadeleştir.', R`f(x)=\frac{(x-1)(x+1)}{x-1}=x+1\qquad (x\ne 1)`),
        p('Sonuç: g grafiği tüm ℝ’de kesintisiz bir doğruyken, f grafiği aynı doğrunun (1, 2) noktasında boş delik bırakılmış hâlidir.')
      ],
      'Sadeleştirmeden sonra (x²−1)/(x−1) fonksiyonunun x = 1’de tanımlı hâle geldiğini sanmak.'
    ),
    'Ölçekleme, yansıma ve temel trigonometrik özdeşlikler': d(
      [
        'Fonksiyon grafiğine uygulanan dönüşümlerin dışarıda mı (y ekseninde) yoksa içeride mi (x ekseninde) olduğu her şeyi değiştirir. Dışarıdaki A çarpanı grafiği dikeyde |A| katına çıkarır ve A < 0 ise x eksenine göre ters çevirir; içerideki b çarpanı ise tam tersi etkiyle grafiği yatayda 1/|b| oranında sıkıştırır veya genişletir.',
        'A·sin(bx − k) gibi dalga ifadelerinde faz kaymasını doğru bulmanın altın kuralı b katsayısını paranteze almaktır: sin(b(x − k/b)). Böylece gerçek yatay ötelemenin k değil k/b olduğu ve tam bir salınım periyodunun T = 2π/|b| olduğu bir bakışta görünür.',
        'Trigonometrik özdeşlikler (Pisagor üçlüsü, toplam-fark, çift açı ve yarım açı formülleri) yalnız grafik okumak için değil, ilerideki 0/0 trigonometrik limitlerini çözmek, türev sonuçlarını sadeleştirmek ve kritik nokta denklemlerini çözmek için temel cebirsel araç kutusudur.'
      ],
      'Grafik ölçekleme/yansıma çizerken, dalga genliği–periyodu–fazı okurken veya trigonometrik ifadeleri sadeleştirirken.',
      [
        'y = A f(b(x − c)) + d: dikey ölçek |A|, yatay ölçek 1/|b|, yatay kayma c, dikey kayma d.',
        'Yansımalar: −f(x) x-eksenine göre, f(−x) y-eksenine göre yansıtır.',
        'Periyotlar: sin(bx), cos(bx) için T = 2π/|b|; tan(bx), cot(bx) için T = π/|b|.',
        'Yarım/çift açı: sin(2x) = 2sin x cos x; cos(2x) = 2cos²x − 1 = 1 − 2sin²x.'
      ],
      'y = −3 sin(2x − π) fonksiyonunun genliğini, periyodunu, faz kaymasını belirle ve özdeşlikle sadeleştir.',
      [
        p('İçerideki 2x − π ifadesini x’in katsayısı olan 2 parantezine alarak gerçek yatay kaymayı açığa çıkar.', R`y=-3\sin(2x-\pi)=-3\sin\!\left(2\left(x-\frac{\pi}{2}\right)\right)`),
        p('Genlik ve periyodu doğrudan katsayılardan oku: dikey genlik |A| = 3, yatay ölçek 1/2 olduğundan periyot yarıya iner.', R`\text{Genlik}=|-3|=3,\qquad T=\frac{2\pi}{2}=\pi,\qquad \text{yatay kayma}=\frac{\pi}{2}\text{ sağa}`),
        p('Baştaki eksi işareti grafiği x eksenine göre ters çevirir. Aynı sonucu sin(u − π) = −sin u özdeşliğiyle kontrol edelim.', R`-3\sin(2x-\pi)=-3\bigl(-\sin(2x)\bigr)=3\sin(2x)`),
        p('Yarım periyot (π/2) sağa kaydırmak ile x eksenine göre yansıtmak sinüs dalgasında aynı etkiyi ürettiğinden iki eksi birbirini nötrler ve grafik 3 sin(2x) ile çakışır.')
      ],
      'sin(2x − π) içinde faz kaymasını π almak; katsayı 2 parantezine alınınca gerçek yatay kayma π/2 olur.'
    ),
    'Limit ile nokta değeri farklıdır': d(
      ['Limit, x’in a noktasına tam varmadan onun hemen solundaki ve sağındaki komşuluktaki değerlerin nereye yöneldiğini sorar. Fonksiyon a noktasında tanımsız olabilir veya tamamen başka bir değer alabilir; limit bunlara bakmaz.', 'İki taraflı limitin varlığı yalnız tek bir şartı ister: soldan yaklaşan değer ile sağdan yaklaşan değerin aynı sonlu L sayısına eşit olması.'],
      'Parçalı veya mutlak değerli ifadelerde bir noktadaki limit incelenirken.',
      ['x → a⁻: x < a tarafından (soldan) yaklaşma.', 'x → a⁺: x > a tarafından (sağdan) yaklaşma.', 'lim[x→a] f(x) = L ⇔ lim[x→a⁻] f(x) = lim[x→a⁺] f(x) = L (f(a) bağımsızdır).'],
      'f(x) = (x² − 4)/|x − 2| için x = 2 noktasındaki sağ, sol ve iki taraflı limitleri bul.',
      [
        p('Sağdan yaklaşırken x > 2 olduğundan |x − 2| = x − 2 olarak açılır ve ortak çarpan sadeleşir.', R`\lim_{x\to 2^+}\frac{(x-2)(x+2)}{x-2}=\lim_{x\to 2^+}(x+2)=4`),
        p('Soldan yaklaşırken x < 2 olduğundan |x − 2| = −(x − 2) olarak çıkar.', R`\lim_{x\to 2^-}\frac{(x-2)(x+2)}{-(x-2)}=\lim_{x\to 2^-}-(x+2)=-4`),
        p('Sağ limit 4 ile sol limit −4 birbirinden farklı olduğu için x → 2 iki taraflı limiti yoktur.')
      ],
      'Mutlak değer |x−2|’yi her iki tarafta da x − 2 diye açıp limiti 4 bulmak.'
    ),
    'Belirsizlikte cebirsel sadeleştirme': d(
      ['Doğrudan yerine koyma 0/0 verdiğinde hem pay hem payda aynı (x − a) veya (√x − √a) sıfır çarpanını taşıyor demektir. Bu ifade “sonuç 0” ya da “sonuç 1” değil, gizlenen faktör sadeleştirilmeden karar verilemeyeceğidir.', 'Polinomlarda çarpanlara ayırma, köklü ifadelerde eşlenikle çarpma, rasyonel toplamda ortak payda alma bu ortak çarpanı açığa çıkarır.'],
      '1. vize limit sorularında (L’Hôpital olmadan) 0/0 belirsizliğiyle karşılaşıldığında.',
      ['A − B = (√A − √B)(√A + √B): köklü 0/0 belirsizliğini açar.', 'x³ − a³ = (x − a)(x² + ax + a²): küp farkını çarpanlara ayırır.', 'Sadeleştirme x ≠ a delikli komşuluğunda geçerlidir ve limiti korur.'],
      'x → 9 için (√x − 3)/(x − 9) limitini hesapla.',
      [
        p('x = 9 koyunca 0/0 belirsizliği gelir. Payı ve paydayı √x + 3 eşleniğiyle çarp.', R`\frac{\sqrt x-3}{x-9}\cdot\frac{\sqrt x+3}{\sqrt x+3}=\frac{x-9}{(x-9)(\sqrt x+3)}`),
        p('Limit tanımında x ≠ 9 olduğundan (x − 9) ortak çarpanını güvenle sadeleştir.', R`\lim_{x\to 9}\frac{1}{\sqrt x+3}`),
        p('Artık payda sıfır olmadığından x = 9 yerine konur ve kesin limit 1/(3 + 3) = 1/6 bulunur.')
      ],
      'Paydaki (x − 9) sadeleştikten sonra kalan sonucu 6 yazıp payda 1’ini unutmak.'
    ),
    'Sıkıştırma ve temel trigonometrik limit': d(
      ['x → 0 iken sin(1/x) gibi sonsuz hızda salınan bir fonksiyon x² veya x ile çarpılınca genliği sıfıra bastırılır; Sıkıştırma (Sandviç) Teoremi bu davranışı kesin kanıta bağlar.', 'Temel limit lim[u→0] sin(u)/u = 1 ise neredeyse tüm trigonometrik 0/0 limitlerinin anahtarıdır; burada u içeriğinin pay ve paydada birebir eşleşmesi ve açının radyan olması şarttır.'],
      'sin(kx), tan(kx) veya x·sin(1/x) içeren 0/0 limitlerinde.',
      ['−1 ≤ sin(·) ≤ 1 ve −1 ≤ cos(·) ≤ 1 (sıkıştırma sınırları).', 'lim[u→0] sin(u)/u = 1 ve lim[u→0] tan(u)/u = 1 (radyan cinsinden).', 'Açı eşleşmesi: sin(ax)/x = a · [sin(ax)/(ax)] → a.'],
      'x → 0 için sin(5x) / sin(2x) limitini bul.',
      [
        p('Doğrudan koyma 0/0 verir. Her iki sinüs terimini kendi iç açısına bölüp çarparak eşleştir.', R`\frac{\sin(5x)}{\sin(2x)}=\frac{5x}{2x}\cdot\frac{\sin(5x)}{5x}\cdot\frac{2x}{\sin(2x)}`),
        p('x ≠ 0 için x’leri sadeleştir ve çarpım limit kuralını uygula.', R`\lim_{x\to 0}\frac{\sin(5x)}{\sin(2x)}=\frac{5}{2}\cdot\left(\lim_{x\to 0}\frac{\sin 5x}{5x}\right)\cdot\left(\lim_{x\to 0}\frac{\sin 2x}{2x}\right)^{-1}`),
        p('x → 0 iken 5x → 0 ve 2x → 0 olduğundan iki oran da 1’e gider; sonuç (5/2)·1·1 = 5/2’dir.')
      ],
      'sin(u)/u = 1 kuralını u → ∞ durumunda da 1 sanmak (u → ∞ için sin(u)/u → 0’dır).'
    ),
    'Epsilon–delta ile kesin tanım': d(
      ['“x a’ya yeterince yaklaşırsa f(x) de L’ye yaklaşır” sözünü matematiksel kesinliğe çevirmek için oyun tersinden kurulur: önce biri çıktı hatası ε > 0 verir, biz de |f(x) − L| < ε eşitsizliğini garanti edecek δ > 0 giriş komşuluğunu üretiriz.', 'Doğrusal olmayan fonksiyonlarda |f(x) − L| içinde x’e bağlı kalan ikinci çarpanı sınırlamak için önce |x − a| < 1 gibi bir ön varsayım koyup δ = min(1, …) seçeriz.'],
      '“Limitin ε–δ kesin tanımıyla gösteriniz” ispat sorularında.',
      ['0 < |x − a| < δ: x = a noktasının kendisi kontrol dışındadır (delikli komşuluk).', 'δ = δ(ε): δ yalnızca ε ve a’ya bağlı sabit olmalıdır, x’e bağlı olamaz.', 'İki aşama: (1) taslak hesapta δ bul, (2) 0 < |x−a| < δ varsayımıyla |f(x)−L| < ε zincirini kanıtla.'],
      'lim[x→3] (2x − 1) = 5 eşitliğini ε–δ tanımıyla kanıtla.',
      [
        p('Verilen keyfi ε > 0 için çıktı hatasını |x − 3| cinsinden çarpanına ayır.', R`|(2x-1)-5|=|2x-6|=2|x-3|`),
        p('2|x − 3| < ε koşulundan uygun δ seçimini belirle.', R`2|x-3|<\varepsilon\ \Longleftrightarrow\ |x-3|<\frac{\varepsilon}{2}\ \Longrightarrow\ \delta=\frac{\varepsilon}{2}\text{ seç}`),
        p('İspatın kapanışı: 0 < |x − 3| < δ = ε/2 ise |(2x − 1) − 5| = 2|x − 3| < 2(ε/2) = ε sağlanır.')
      ],
      'Doğrusal olmayan x² örneğinde x + 2 terimini sabit bir sayıyla üstten sınırlamadan δ = ε/|x + 2| gibi x’e bağlı bir δ seçmek.'
    ),
    'Sonsuz limit ve sonsuzda limit': d(
      ['Sonsuz limit (x → a iken değerin ±∞’a büyümesi) düşey asimptotları; sonsuzda limit (x → ±∞ iken fonksiyonun yatışması) ise yatay asimptotları üretir.', 'x = a noktasında pay sıfırdan farklı bir sayıya, payda 0’a gidiyorsa cevap ±∞ ailesindedir; kesin işareti belirlemek için sağdan (a⁺) ve soldan (a⁻) işaret incelemesi zorunludur.'],
      'Paydayı sıfır yapan noktalarda veya x → ±∞ uç davranışını incelerken.',
      ['sayı(≠0) / 0⁺ = aynı işaret · ∞; sayı(≠0) / 0⁻ = zıt işaret · ∞.', '1/xⁿ → 0 (n > 0, x → ±∞).', 'x = a düşey asimptot ⇔ tek veya çift taraflı limitlerden en az biri ±∞.'],
      'f(x) = (x − 5) / (x − 2) için x → 2⁻ ve x → 2⁺ limitlerini bul.',
      [
        p('x = 2 komşuluğunda payın sabit işaretini kontrol et: x − 5 → 2 − 5 = −3 < 0 negatiftir.', R`\lim_{x\to 2}(x-5)=-3<0,\qquad \lim_{x\to 2}(x-2)=0`),
        p('Soldan (x < 2) yaklaşırken payda x − 2 → 0⁻ (negatif) olduğundan iki eksi artı sonsuz verir.', R`\lim_{x\to 2^-}\frac{x-5}{x-2}=\frac{-3}{0^-}=+\infty`),
        p('Sağdan (x > 2) yaklaşırken payda x − 2 → 0⁺ (pozitif) olduğundan eksi bölü artı eksi sonsuz verir; x = 2 düşey asimptottur.', R`\lim_{x\to 2^+}\frac{x-5}{x-2}=\frac{-3}{0^+}=-\infty`)
      ],
      'Pay sıfırdan farklıyken payda 0 olunca hemen “limit +∞” yazıp payın −3 işaretini görmezden gelmek.'
    ),
    'Sonsuzda rasyonel fonksiyonlar ve derece karşılaştırması': d(
      ['x → ±∞ iken bir polinomda yalnız en yüksek dereceli terim belirleyicidir; geri kalan düşük kuvvetler en büyük kuvvete bölününce sıfıra çöker.', 'Böylece rasyonel fonksiyonlarda üç kesin sonuç çıkar: payda derecesi büyükse 0, dereceler eşitse baş katsayılar oranı, pay derecesi büyükse baskın terimin ±∞ limiti.'],
      'P(x)/Q(x) biçimindeki kesirlerin x → +∞ veya x → −∞ limitlerinde.',
      ['deg(P) < deg(Q) ⇒ limit 0 (yatay asimptot y = 0).', 'deg(P) = deg(Q) ⇒ baş katsayılar oranı aₙ / bₘ.', 'deg(P) > deg(Q) ⇒ (aₙ/bₘ)x^(n−m) baskın teriminin ±∞’daki işareti.'],
      'x → −∞ için (4x³ − 5x)/(2x³ + x² − 1) ve (x² − 3x)/(x − 4) limitlerini bul.',
      [
        p('İlk kesirde pay ve paydanın derecesi 3’tür; pay ve paydayı x³ ile böl.', R`\lim_{x\to-\infty}\frac{4x^3-5x}{2x^3+x^2-1}=\lim_{x\to-\infty}\frac{4-5/x^2}{2+1/x-1/x^3}=\frac{4}{2}=2`),
        p('İkinci kesirde pay derecesi paydadan büyüktür (2 > 1); pay ve paydayı paydanın derecesi x ile böl.', R`\lim_{x\to-\infty}\frac{x^2-3x}{x-4}=\lim_{x\to-\infty}\frac{x-3}{1-4/x}`),
        p('x → −∞ iken pay x − 3 → −∞ ve payda 1 − 4/x → 1 olduğundan ikinci limit −∞ çıkar.')
      ],
      'Payın derecesi büyükken +∞ ve −∞ uçlarını ayırt etmeden ikisine de +∞ yazmak.'
    ),
    'Negatif sonsuzda kökten mutlak değer çıkarma': d(
      ['YTÜ MAT1001 1. vizesinin en klasik tuzağı şudur: √(x²) = x eşitliği yalnızca x ≥ 0 için doğrudur; genel kimlik her zaman √(x²) = |x| olur.', 'Bu yüzden x → −∞ iken kök dışına x²’yi |x| = −x olarak çıkarmazsan limitin işareti tamamen ters çıkar.'],
      'x → −∞ limitinde kök içinde x² (ör. √(ax² + bx + c)) veya x⁴ bulunduğunda.',
      ['√(x²) = |x| = x (x > 0), −x (x < 0).', '√(x⁴) = |x²| = x² (her zaman pozitiftir, işaret değiştirmez).', 'Tek dereceli kök ∛(x³) = x mutlak değer üretmez, işareti aynen taşır.'],
      'x → −∞ için √(4x² − 3x) / (x + 5) limitini hesapla.',
      [
        p('Kök içinde x² parantezine alıp kökten mutlaka |x| mutlak değeriyle çıkar.', R`\frac{\sqrt{x^2(4-3/x)}}{x(1+5/x)}=\frac{|x|\sqrt{4-3/x}}{x(1+5/x)}`),
        p('x → −∞ durumunda x < 0 olduğundan |x| = −x yerine koy ve x’leri sadeleştir.', R`\frac{-x\sqrt{4-3/x}}{x(1+5/x)}=\frac{-\sqrt{4-3/x}}{1+5/x}`),
        p('3/x → 0 ve 5/x → 0 olduğundan kesin limit −√4 / 1 = −2 bulunur.', R`\lim_{x\to-\infty}\frac{\sqrt{4x^2-3x}}{x+5}=-2`)
      ],
      'x → −∞ iken |x|/x oranını +1 almak ya da çift dereceli x⁴ kökünden de −x² çıkarmak.'
    ),
    'Sonsuzda köklü fark ve eşlenik': d(
      ['√(x² + ax) − x ifadesinde x → +∞ iken ilk terim de ikinci terim de sonsuza büyür; farkın ne olacağını kabaca x − x = 0 diye tahmin etmek √ içindeki ax teriminin etkisini yok eder.', 'Eşlenik √(x² + ax) + x ile çarpınca kök kare farkıyla açılır ve payda ax kalır; artık kök dışına |x| çıkarıp bölmek kesin sonucu verir.'],
      'x → ±∞ iken √A − √B veya √A − x biçimindeki ∞ − ∞ belirsizliklerinde.',
      ['√A − B = (A − B²) / (√A + B) (iki kare farkıyla kökü kaldırır).', 'Önce belirsizlik kontrolü yap: x → −∞ iken √(x² + ax) − x ifadesi (+∞) − (−∞) = +∞ olup belirsiz değildir!', 'x → −∞ iken √(x² + ax) + x belirsizdir (+∞ − ∞) ve eşlenik + |x| = −x gerektirir.'],
      'x → +∞ için √(9x² + 6x) − 3x limitini bul.',
      [
        p('x → +∞ iken ifade ∞ − ∞ belirsizliğidir. Eşlenik √(9x² + 6x) + 3x ile çarpıp böl.', R`\bigl(\sqrt{9x^2+6x}-3x\bigr)\frac{\sqrt{9x^2+6x}+3x}{\sqrt{9x^2+6x}+3x}=\frac{(9x^2+6x)-9x^2}{\sqrt{9x^2+6x}+3x}`),
        p('Payda 9x² terimleri sadeleşir ve 6x kalır. x > 0 olduğundan √(x²) = x ile böl.', R`\frac{6x}{x\sqrt{9+6/x}+3x}=\frac{6}{\sqrt{9+6/x}+3}`),
        p('x → +∞ iken 6/x → 0 olduğundan limit 6 / (3 + 3) = 1 bulunur.', R`\lim_{x\to+\infty}\bigl(\sqrt{9x^2+6x}-3x\bigr)=1`)
      ],
      'x → −∞ durumunda √(x² + 4x) + x yerine fark sanıp eşlenik uygulamadan −∞ yazmak (ya da işareti kontrol etmeden +x kullanmak).'
    ),
    'Sonsuzda sıkıştırma ve yatay asimptot': d(
      ['Trigonometrik sin x ve cos x fonksiyonları x → ±∞ iken belirli bir sayıya yerleşmez, −1 ile 1 arasında sürekli salınır. Ama bir x kuvvetine bölündüklerinde genlikleri sıfıra küçülür.', 'Eğer lim[x→+∞] f(x) = L (veya x → −∞) sonlu çıkıyorsa y = L doğrusu o uçtaki yatay asimptottur; bir eğri yatay asimptotunu sonlu hatta sonsuz kez kesebilir (ör. sin(x)/x).'],
      'Sonsuzda sin/cos içeren limitleri ve yatay asimptotları incelerken.',
      ['−1/|x| ≤ cos(x)/x ≤ 1/|x| (x ≠ 0) ⇒ x → ±∞ iken cos(x)/x → 0.', 'y = L: yatay asimptot (x → +∞ ve x → −∞ uçlarında farklı iki L değeri olabilir).', 'Bir fonksiyonun en fazla iki yatay asimptotu vardır (biri +∞, biri −∞ için).'],
      'f(x) = (3x + cos x)/(x + 2) fonksiyonunun yatay asimptotunu bul.',
      [
        p('x ≠ 0 için pay ve paydayı en büyük kuvvet x ile böl.', R`f(x)=\frac{3+\dfrac{\cos x}{x}}{1+\dfrac{2}{x}}`),
        p('Sıkıştırma Teoremi ile salınan cos(x)/x teriminin x → ±∞ için 0’a gittiğini göster.', R`-\frac{1}{|x|}\le\frac{\cos x}{x}\le\frac{1}{|x|}\ \Longrightarrow\ \lim_{x\to\pm\infty}\frac{\cos x}{x}=0`),
        p('Bölüm kuralıyla her iki uçta limit 3/1 = 3 çıkar; fonksiyonun tek yatay asimptotu y = 3 doğrusudur.', R`\lim_{x\to\pm\infty}f(x)=\frac{3+0}{1+0}=3`)
      ],
      '“Eğri yatay asimptotunu asla kesemez” sanmak. Yatay asimptot yalnız uzak uç davranışını tarif eder.'
    ),
    'Limit kuralları ve (1 − cos u)/u limiti': d(
      [
        'Cebirsel limit yasaları (toplam, fark, sabit çarpımı, çarpım, bölüm ve kuvvet), her bir parçanın sonlu limiti ayrı ayrı mevcutsa büyük bir limiti küçük parçalara ayırarak çözmemizi garanti eder. Bölüm kuralında ek olarak paydanın limitinin sıfırdan farklı olması şarttır; payda limiti sıfırsa kural doğrudan uygulanamaz.',
        'Trigonometrik 0/0 belirsizliklerinde sin(u)/u → 1 yanında ikinci büyük yapı taşı 1 − cos u terimidir. Bu terimi (1 + cos u) eşleniğiyle çarptığımızda 1 − cos²u = sin²u elde ederiz; böylece 1 − cos u’nun aslında u² mertebesinde sıfıra gittiği açığa çıkar.',
        'Bu mertebe farkı sınavda çok değerlidir: (1 − cos u)/u paydada tek bir u taşıdığından 0’a giderken, (1 − cos u)/u² her iki sin(u/2) çarpanını tam dengeleyerek 1/2 sonucunu verir. Yarım açı özdeşliği 1 − cos u = 2 sin²(u/2) aynı sonucu tek satırda üretir.'
      ],
      'Limit kuralları sorularında ve (1 − cos kx)/x, (1 − cos kx)/x², tan(kx)/x gibi 0/0 limitlerinde (L’Hôpital olmadan).',
      [
        'Bölüm kuralı: lim f = L, lim g = M ≠ 0 ⇒ lim(f/g) = L/M (M = 0 ise kural geçersiz).',
        '(1 − cos u)/u = [sin u / u] · [sin u / (1 + cos u)] → 1 · 0 = 0 (u → 0).',
        '(1 − cos u)/u² = (1/2) · [sin(u/2) / (u/2)]² → 1/2 (u → 0).',
        'Katsayı kuralı: (1 − cos(ax))/x² → a²/2 ve tan(ax)/(bx) → a/b.'
      ],
      'lim[x→0] (1 − cos(4x))/(x sin(2x)) limitini L’Hôpital olmadan hesapla.',
      [
        p('x = 0 koyunca 0/0 belirsizliği elde edilir; bölüm kuralı doğrudan uygulanamaz. Payda 1 − cos(4x) = 2 sin²(2x) yarım açı özdeşliğini yaz.', R`\frac{1-\cos(4x)}{x\sin(2x)}=\frac{2\sin^2(2x)}{x\sin(2x)}`),
        p('x = 0 yakınında sin(2x) ≠ 0 olduğundan pay ve paydadaki birer sin(2x) çarpanını sadeleştir.', R`\frac{2\sin^2(2x)}{x\sin(2x)}=\frac{2\sin(2x)}{x}`),
        p('Temel sin(u)/u = 1 kalıbını kurmak için paydayı 2 ile çarpıp 2 ile dengele (u = 2x).', R`\frac{2\sin(2x)}{x}=4\cdot\frac{\sin(2x)}{2x}`),
        p('x → 0 iken u = 2x → 0 ve sin(2x)/(2x) → 1 olduğundan sabit kat kuralıyla kesin limit 4 bulunur.', R`\lim_{x\to 0}\frac{1-\cos(4x)}{x\sin(2x)}=4\cdot 1=4`)
      ],
      'Payda limiti 0 iken bölüm limit kuralını uygulamak veya sin(2x)/x limitini katsayı 2’yi unutarak 1 sanmak.'
    ),
    'Bir noktada ve aralıkta süreklilik': d(
      ['Süreklilik sezgisel olarak kalemi kaldırmadan çizmek, teknik olarak ise üç maddenin aynı anda sağlanmasıdır: f(a) tanımlı, lim[x→a] f(x) var ve ikisi eşit.', 'Kapalı [a,b] aralığında süreklilikte uç noktalardan sadece aralığın içine bakan tek taraflı limit istenir; aksi hâlde √x gibi bir fonksiyon [0,∞) üzerinde sürekli olamazdı.'],
      'Bir fonksiyonun verilen noktada veya aralıkta sürekli olup olmadığını kontrol ederken.',
      ['(1) f(a) ∈ ℝ;  (2) lim[x→a] f(x) = L ∈ ℝ;  (3) L = f(a).', 'Kapalı [a,b] sürekliliği: (a,b)’de iki taraflı, a’da sağdan, b’de soldan süreklilik.', 'Sürekli fonksiyonların toplamı, çarpımı, bölümü (payda ≠ 0) ve bileşkesi süreklidir.'],
      'f(x) = √(4 − x²) fonksiyonunun [−2, 2] üzerinde sürekli olduğunu açıkla.',
      [
        p('İçteki g(x) = 4 − x² polinomu her yerde süreklidir ve (−2, 2) açık aralığında kesin pozitiftir.', R`x\in(-2,2)\ \Longrightarrow\ 4-x^2>0\ \Longrightarrow\ f(x)=\sqrt{4-x^2}\text{ sürekli}`),
        p('Sol uç x = −2’de yalnız aralık içinden (sağdan) limiti hesapla ve f(−2) ile karşılaştır.', R`\lim_{x\to -2^+}\sqrt{4-x^2}=\sqrt{0}=0=f(-2)`),
        p('Sağ uç x = 2’de soldan limit de f(2) = 0 değerine eşit olduğundan f kapalı [−2, 2] üzerinde süreklidir.', R`\lim_{x\to 2^-}\sqrt{4-x^2}=0=f(2)\ \Longrightarrow\ f\in C[-2,2]`)
      ],
      'Uç nokta x = −2’de soldan limit olmadığı için fonksiyonu [−2,2]’de süreksiz ilan etmek.'
    ),
    'Süreksizlik çeşitleri': d(
      ['Her süreksizlik aynı değildir. Eğer iki taraflı limit L sonlu olarak mevcutsa sorun sadece tek bir noktadaki değer atamasındadır; bu yüzden “giderilebilir” denir.', 'Sağ ve sol limit sonlu ama farklıysa grafikte kopma vardır (“sıçrama”); en az bir yanda limit ±∞ ise “sonsuz süreksizlik”tir.'],
      'Süreksizlik noktalarını sınıflandırırken veya bir delik fonksiyonunu sürekli tamamlarken.',
      ['Giderilebilir: lim[x→a] f(x) = L ∈ ℝ mevcut ama f(a) ≠ L veya f(a) tanımsız.', 'Sıçrama: lim⁻ ≠ lim⁺ (ikisi de sonlu reel sayı).', 'Sonsuz: tek veya çift taraflı limit ±∞ (düşey asimptot).'],
      'f(x) = (x² − x − 2)/(x − 2) fonksiyonunun süreksizliğini sınıflandır ve gider.',
      [
        p('Payda x = 2’de sıfır olduğundan f(2) tanımsızdır; x = 2 süreksizlik adayıdır.', R`f(x)=\frac{(x-2)(x+1)}{x-2}\qquad (x\ne 2)`),
        p('x → 2 iki taraflı limitini ortak çarpanı sadeleştirerek hesapla.', R`\lim_{x\to 2}f(x)=\lim_{x\to 2}(x+1)=3\in\mathbb{R}`),
        p('Sonlu iki taraflı limit mevcut olduğundan x = 2’deki süreksizlik giderilebilirdir; f(2) = 3 atanırsa sürekli tamamlanır.')
      ],
      'Paydayı sıfır yapan her noktayı düşey asimptot (sonsuz süreksizlik) sanmak.'
    ),
    'Parçalı fonksiyonda parametre seçimi': d(
      ['Parçalı tanımlı bir fonksiyonda birleşme noktası x = a’da süreklilik isteniyorsa, a’nın solundaki daldan sol limiti, sağındaki daldan sağ limiti ve x = a eşitliğini içeren daldan da nokta değerini çekip birbirine eşitleriz.', 'İki bilinmeyen parametre (a ve b) varsa genellikle biri solda, diğeri sağda ya da birleşme noktasında iki ayrı sınırda yer alır; sistem kurarak ikisini birlikte çözeriz.'],
      '“f her yerde sürekli ise a, b parametreleri nedir?” sorularında.',
      ['x < c dalı: sol limit lim[x→c⁻] f(x) değerini üretir.', 'x > c dalı: sağ limit lim[x→c⁺] f(x) değerini üretir.', 'x = c dalı: f(c) nokta değerini verir; sürekli olmak için üçü birbirine eşit olmalıdır.'],
      'x < 1 için ax + 2, x = 1 için 5, x > 1 için x² + b olarak verilen f sürekli ise a ve b nedir?',
      [
        p('Her üç parçada da x = 1 çevresindeki sol limit, sağ limit ve nokta değerini ayrı ayrı yaz.', R`\lim_{x\to 1^-}f(x)=a(1)+2=a+2,\qquad f(1)=5,\qquad \lim_{x\to 1^+}f(x)=1^2+b=1+b`),
        p('Süreklilik tanımı gereği üç değeri birbirine eşitleyip iki denklemi çöz.', R`a+2=5\ \Rightarrow\ a=3,\qquad 1+b=5\ \Rightarrow\ b=4`),
        p('Kontrol: x ≠ 1 bölgelerinde dallar polinom olduğundan süreklidir; a = 3, b = 4 ile f tüm ℝ’de süreklidir.')
      ],
      'x = 1 değeri ayrıca verilmişken sadece sol ve sağ dalı eşitleyip f(1) = 5 şartını unutmak.'
    ),
    'Ara Değer Teoremi ve kök varlığı': d(
      ['Ara Değer Teoremi (IVT), sürekli bir eğrinin f(a) yüksekliğinden f(b) yüksekliğine arada zıplamadan geçerken aradaki her yatay çizgiyi (özel olarak y = 0 eksenini) en az bir kez kesmek zorunda olduğunu söyler.', 'Denklemin çözümsüz göründüğü cos x = x veya x⁵ + x − 1 = 0 gibi sorularda tüm terimleri tek tarafa toplayıp f(a)f(b) < 0 göstermek kök varlığı kanıtının anahtarıdır.'],
      '“Denkleminin [a,b] aralığında en az bir kökü olduğunu gösteriniz” sorularında.',
      ['Hipotez 1: f, kapalı [a,b] aralığının tamamında sürekli olmalıdır.', 'Hipotez 2: hedef K sayısı (kök için 0) f(a) ile f(b) arasında yer almalıdır (f(a)f(b) < 0).', 'Sonuç: yalnızca en az bir c ∈ (a,b) varlığını verir; kökün tekliği için türev/monotonluk gerekir.'],
      'cos x = x denkleminin (0, π/2) aralığında bir kökü olduğunu göster.',
      [
        p('Tüm terimleri tek tarafa alıp yardımcı f(x) = cos x − x fonksiyonunu tanımla; kosinüs ve polinom farkı olduğundan f ∈ C[0, π/2].', R`f(x)=\cos x-x\in C\!\left[0,\frac{\pi}{2}\right]`),
        p('Uç noktalardaki işaretleri hesapla ve zıt işaretli olduklarını açıkça göster.', R`f(0)=\cos 0-0=1>0,\qquad f\!\left(\frac{\pi}{2}\right)=0-\frac{\pi}{2}=-\frac{\pi}{2}<0`),
        p('f(0) · f(π/2) < 0 olduğundan Ara Değer Teoremi en az bir c ∈ (0, π/2) için f(c) = 0, yani cos c = c garantiler.')
      ],
      'f(x) = tan x gibi aralık içinde x = π/2 noktasında sonsuza patlayan bir fonksiyona zıt işaret üzerinden IVT uygulamak.'
    ),
    'Parçalı fonksiyonda önce süreklilik, sonra türev': d(
      ['Türevlenebilirlik süreklilikten daha güçlü bir şarttır. Bir parçalı fonksiyonun ayrım noktasında türevlenebilmesi için önce kolların birbirine değmesi (süreklilik), sonra da teğet eğimlerinin aynı olması (sol türev = sağ türev) gerekir.', 'Kısa yol olarak iki parçanın türev formüllerinde x = a koyup eşitlemek tehlikelidir çünkü fonksiyon başta süreksizse (ör. iki paralel doğru gibi kopmuşsa) türev yine yoktur!'],
      'Parçalı fonksiyonu her yerde türevlenebilir yapan a, b katsayıları sorulduğunda.',
      ['Adım 1 (Süreklilik): lim[x→a⁻] f = f(a) = lim[x→a⁺] f birinci denklemi kurar.', 'Adım 2 (Türev eşitliği): f′_−(a) = f′_+(a) ikinci denklemi kurar.', 'Dikkat: Süreklilik sağlanmadan yapılan türev eşitlemesi sahte çözüm üretir!'],
      'x ≤ 1 için x², x > 1 için ax + b olan f fonksiyonu x = 1’de türevlenebiliyorsa a ve b nedir?',
      [
        p('Önce x = 1’de süreklilik şartını kur: sol değer f(1) = 1² = 1 sağ limite eşit olmalıdır.', R`\lim_{x\to 1^-}x^2=1=f(1)=\lim_{x\to 1^+}(ax+b)=a+b\ \Longrightarrow\ a+b=1`),
        p('Süreklilik sağlandığı için artık tek taraflı türevleri x = 1’de eşitleyebiliriz.', R`f'_-(1)=\left.(x^2)'\right|_{x=1}=2,\qquad f'_+(1)=\left.(ax+b)'\right|_{x=1}=a\ \Longrightarrow\ a=2`),
        p('a = 2 değerini ilk denklemde yerine koyarak b’yi bul ve kontrol et.', R`2+b=1\ \Longrightarrow\ b=-1\quad (\text{sağ dal }2x-1\text{, }(1,1)\text{ noktasında teğet})`)
      ],
      'Önce süreklilik denklemi a + b = 1’i kurmadan sadece türevlerden a = 2 bulup b’yi keyfi bırakmak.'
    ),
    'Fark oranından türeve': d(
      ['İki nokta arasındaki (f(a+h) − f(a)) / h kesri eğri üzerindeki iki noktayı bağlayan kesen doğrunun eğimidir. h sıfıra yaklaşırken kesen doğrular noktadaki teğet doğrusuna dönüşür.', 'Türevi limitten hesaplarken payda h’yi sıfır yapan çarpan paydan cebirsel olarak sadeleştirilmeden h = 0 konulamaz; aksi hâlde 0/0 belirsizliği kalır.'],
      '“Türevi limit tanımından hesaplayınız” sorularında.',
      ['[f(a+h) − f(a)]/h: [a, a+h] aralığındaki ortalama değişim hızı (kesen eğimi).', 'f′(a) = lim[h→0] [f(a+h) − f(a)]/h: anlık değişim hızı (teğet eğimi).', 'Alternatif biçim: f′(a) = lim[x→a] [f(x) − f(a)] / (x − a).'],
      'f(x) = √(x + 1) fonksiyonunun x = 3 noktasındaki türevini limit tanımından bul.',
      [
        p('f(3) = √4 = 2 ve f(3 + h) = √(4 + h) değerleriyle fark oranını kur.', R`f'(3)=\lim_{h\to 0}\frac{\sqrt{4+h}-2}{h}`),
        p('0/0 belirsizliğini açmak için pay ve paydayı eşlenik √(4 + h) + 2 ile çarp.', R`\frac{\sqrt{4+h}-2}{h}\cdot\frac{\sqrt{4+h}+2}{\sqrt{4+h}+2}=\frac{(4+h)-4}{h(\sqrt{4+h}+2)}=\frac{1}{\sqrt{4+h}+2}`),
        p('h ≠ 0 iken h sadeleştiğinden artık h = 0 koy: f′(3) = 1/(2 + 2) = 1/4.', R`f'(3)=\lim_{h\to 0}\frac{1}{\sqrt{4+h}+2}=\frac{1}{4}`)
      ],
      'f(a + h) yerine f(a) + h yazmak veya h sadeleşmeden h = 0 koymak.'
    ),
    'Tek taraflı türev ve süreklilik ilişkisi': d(
      ['Türevlenebilir olan her fonksiyon mutlaka süreklidir; çünkü payda h → 0 iken kesrin sonlu kalabilmesi için pay f(a+h) − f(a) sıfıra gitmelidir.', 'Tersi ise doğru değildir: keskin köşeler (|x|), kırılmalar ve düşey teğetler (x^(1/3)) fonksiyonu sürekli bırakır ama sağ/sol türevleri eşitlemediği veya sonlu tutmadığı için türevsizdir.'],
      'Köşe, sivri uç, düşey teğet veya süreklilik–türev ilişkisi sorulduğunda.',
      ['f′_−(a) = f′_+(a) ∈ ℝ ⇔ f′(a) mevcut.', 'Türevlenebilir ⇒ Sürekli; Süreksiz ⇒ Türevsiz (karşıtı yanlış olabilir!).', 'Türevsizlik nedenleri: süreksizlik, köşe (sağ ≠ sol türev), düşey teğet (±∞) ve hızlı salınım.'],
      'f(x) = |x − 3| fonksiyonunun x = 3’te sürekli ama türevsiz olduğunu göster.',
      [
        p('Önce sürekliliği kontrol et: x → 3 limiti f(3) değerine eşittir.', R`\lim_{x\to 3}|x-3|=0=f(3)\ \Longrightarrow\ f,\ x=3\text{’te sürekli}`),
        p('Şimdi sağ ve sol fark oranlarını ayrı ayrı hesapla.', R`f'_+(3)=\lim_{h\to 0^+}\frac{|h|}{h}=\lim_{h\to 0^+}\frac{h}{h}=1,\qquad f'_-(3)=\lim_{h\to 0^-}\frac{|h|}{h}=\lim_{h\to 0^-}\frac{-h}{h}=-1`),
        p('f′_+(3) = 1 ≠ −1 = f′_−(3) olduğundan x = 3’te keskin köşe vardır ve f′(3) mevcut değildir.')
      ],
      'Sürekli olan her fonksiyonu türevlenebilir sanmak.'
    ),
    'Teğet ve normal doğruları': d(
      ['Eğriye x = a noktasında teğet olan doğrunun eğimi f′(a)’dır ve geçtiği nokta mutlaka (a, f(a)) olmalıdır. Teğet doğrusunun yüksekliği f′(a) değil f(a)’dır.', 'Normal doğru ise teğete dik olan doğrudur; f′(a) ≠ 0 ise normal eğimi −1/f′(a), f′(a) = 0 (yatay teğet) ise normal düşey x = a doğrusudur.'],
      '“Verilen noktada teğet ve normal denklemini bulunuz” veya “teğeti şu doğruya paralel” sorularında.',
      ['Teğet doğrusu: y − f(a) = f′(a)(x − a).', 'Normal doğrusu: y − f(a) = −(1/f′(a))(x − a) (f′(a) ≠ 0 için).', 'Özel durum: f′(a) = 0 ise teğet y = f(a) yatay, normal x = a düşey doğrusudur.'],
      'y = x³ − 2x eğrisine x = 2 noktasındaki teğet ve normal doğrularını yaz.',
      [
        p('Önce eğri üzerindeki değme noktasının ordinatını ve türev fonksiyonunu bul.', R`y(2)=2^3-2(2)=4\ \Rightarrow\ P(2,4),\qquad y'(x)=3x^2-2`),
        p('x = 2’deki teğet eğimini hesaplayıp teğet denklemini kur.', R`m_T=y'(2)=3(4)-2=10\ \Longrightarrow\ y-4=10(x-2)\ \Longleftrightarrow\ y=10x-16`),
        p('Normal eğimi m_N = −1/m_T = −1/10 olduğundan normal doğrusunu yaz.', R`y-4=-\frac{1}{10}(x-2)\ \Longleftrightarrow\ y=-\frac{1}{10}x+\frac{21}{5}`)
      ],
      'Teğet denklemine f′(x) fonksiyonunu sayıya çevirmeden bırakmak; o zaman doğru değil eğri çıkar!'
    ),
    'Lineerleştirme ve diferansiyel': d(
      ['Bir eğriye çok yakından bakıldığında eğri teğet doğrusundan ayırt edilemez hâle gelir. Bu yerel doğrusallık, karmaşık √4,04 veya sin(0,1) değerlerini bilinen bir a noktası üzerinden zihinden yaklaşık hesaplamamızı sağlar.', 'dx girdideki küçük değişimi, dy = f′(a) dx ise teğet doğrusu üzerindeki çıktı değişimini gösterir; gerçek Δy = f(a+dx) − f(a) ile dy arasındaki fark dx² mertebesinde küçüktür.'],
      '“Lineerleştirme ile yaklaşık değer bulunuz” veya “diferansiyel dy hesaplayınız” sorularında.',
      ['L(x) = f(a) + f′(a)(x − a): a merkezli teğet doğrusunun fonksiyon biçimi.', 'dy = f′(a) dx ≈ Δy = f(a + dx) − f(a) (küçük |dx| için).', 'Bağıl hata tahmini: dy/y ≈ f′(a) dx / f(a).'],
      'f(x) = x^(1/3) fonksiyonunu x = 8 civarında lineerleştirip (8,12)^(1/3) yaklaşık değerini bul.',
      [
        p('Küp kökü tam bilinen en yakın dayanak noktası a = 8’i seç, f(8) ve f′(8)’i hesapla.', R`f(8)=8^{1/3}=2,\qquad f'(x)=\frac{1}{3}x^{-2/3}\ \Longrightarrow\ f'(8)=\frac{1}{3\cdot 4}=\frac{1}{12}`),
        p('a = 8 noktasındaki lineerleştirme doğrusunu yaz.', R`L(x)=2+\frac{1}{12}(x-8)`),
        p('x = 8,12 (dx = 0,12) yerine koyarak yaklaşık değeri bul.', R`(8{,}12)^{1/3}\approx L(8{,}12)=2+\frac{0{,}12}{12}=2+0{,}01=2{,}01`)
      ],
      'Yaklaşım sonucuna kesin “=” işareti koymak veya dayanak noktasından çok uzak sayılarda L(x)’e güvenmek.'
    ),
    'Bir fonksiyon olarak türev: f ve f′ grafik ilişkisi': d(
      [
        'Türev yalnız tek bir a noktasındaki sayı değil, x değiştikçe her noktadaki eğimi çıktısı olarak veren yepyeni bir f′(x) fonksiyonudur. Bu nedenle f′ grafiği okunurken ilk soru “eğri yukarı mı aşağı mı gidiyor?” değil, “f′ grafiği x ekseninin üstünde (+) mi, altında (−) mı, yoksa sıfırda mı?” olmalıdır.',
        'Öğrencilerin en çok şaşırdığı ikinci katman şudur: f′ grafiği azalıyor olsa bile x ekseninin üstünde (f′ > 0) kaldığı sürece asıl f fonksiyonu artmaya devam eder; sadece artış hızı yavaşlar ve f grafiği aşağı konkav bükülür. Çünkü f′ grafiğinin kendi eğimi aslında ikinci türev f″(x)’tir.',
        'Bu eşleştirme tam bir grafik sözlüğü kurar: f′’nin x eksenini (+)→(−) kestiği yerler f’nin yerel maksimumları, (−)→(+) kestiği yerler f’nin yerel minimumları, f′’nin kendi yerel tepe ve çukurları ise f’nin büküm noktalarıdır.'
      ],
      'f′ grafiği veya açık formülü verilip özgün f’nin artış/azalışı, yerel ekstremumu ve konkavlığı sorulduğunda.',
      [
        'f′(x) > 0 ⇒ f artan;  f′(x) < 0 ⇒ f azalan (f′’nin işareti f’nin yönünü verir).',
        'f′ ekseni (+)→(−) keserse f’de yerel maks; (−)→(+) keserse yerel min; teğet dönerse ekstremum yok.',
        'f′ artıyorsa f″ > 0 (f yukarı konkav); f′ azalıyorsa f″ < 0 (f aşağı konkav).',
        'f′’nin yerel ekstremumları (f″ işaret değiştiriyorsa) özgün f’nin büküm noktalarıdır.'
      ],
      'Sürekli bir f fonksiyonunun türevi f′(x) = x(x − 2)² olarak veriliyor. f’nin yerel ekstremumlarını ve büküm noktalarının apsislerini bul.',
      [
        p('f′(x) = 0 köklerini ve katlılıklarını belirle: x = 0 tek katlı, x = 2 çift katlı köktür.', R`f'(x)=x(x-2)^2=0\ \Longleftrightarrow\ x=0\ \text{veya}\ x=2`),
        p('(x − 2)² ≥ 0 daima pozitif/sıfır olduğundan f′ işaret tablosunu çıkar ve ekstremumları ayırt et.', R`(-\infty,0):\ f'<0,\qquad (0,2):\ f'>0,\qquad (2,\infty):\ f'>0\ \Longrightarrow\ \text{yalnız }x=0\text{ yerel min}`),
        p('f’nin büküm noktalarını (f′ grafiğinin tepe/çukurlarını) bulmak için f″(x) türevini al.', R`f''(x)=(x^3-4x^2+4x)'=3x^2-8x+4=(3x-2)(x-2)`),
        p('f″ hem x = 2/3 (+ → −) hem x = 2 (− → +) noktalarında işaret değiştirdiğinden f’nin iki büküm noktası x = 2/3 ve x = 2’dedir (x = 2’de yatay teğetli büküm oluşur).', R`f''>0\text{ on }\!\left(-\infty,\frac23\right)\cup(2,\infty),\qquad f''<0\text{ on }\!\left(\frac23,2\right)`)
      ],
      'f′ grafiğinin kendi yerel tepe ve çukurlarını f’nin yerel ekstremumları sanmak (f′’nin tepe/çukurları f’nin büküm noktalarıdır!).'
    ),
    'Bir aralık üzerinde türev ve artan–azalan fonksiyonlara giriş': d(
      [
        'Bir fonksiyonun tek bir noktada türevlenebilmesi gibi, kapalı [a,b] aralığının tamamında türevlenebilmesi de net bir tanıma bağlanır: (a,b) içindeki her noktada iki taraflı sonlu türev mevcut olmalı, sol uç a’da sağ türev ve sağ uç b’de sol türev sonlu olmalıdır.',
        'Bologna 7. haftasında türevin ilk büyük geometrik yorumu artan–azalan fonksiyonlarla kurulur: bir I aralığının iç noktalarında f′(x) > 0 ise teğetlerin tümü sağa yukarı bakar ve f kesin artandır; f′(x) < 0 ise teğetlerin tümü sağa aşağı bakar ve f kesin azalandır.',
        'Buradaki en kritik incelik aralık bütünlüğüdür: tanım kümesinde delik veya düşey asimptot varsa (örneğin x = 0), iki ayrı parçada da f′ < 0 olsa bile fonksiyon bu iki aralığın birleşiminde tek parça azalan olmaz; aralıklar ayrı ayrı raporlanmalıdır.'
      ],
      'Bir aralıkta türevlenebilirlik incelenirken veya f′ işaretiyle fonksiyonun artan/azalan olduğu aralıklar belirlenirken.',
      [
        'Kapalı [a,b] türevlenebilirliği: (a,b)’de f′(x) var ve uçlarda f′_+(a), f′_−(b) sonlu.',
        'f′(x) > 0 (aralık içinde) ⇒ f o aralıkta kesin artan (x₁ < x₂ ⇒ f(x₁) < f(x₂)).',
        'f′(x) < 0 (aralık içinde) ⇒ f o aralıkta kesin azalan (x₁ < x₂ ⇒ f(x₁) > f(x₂)).',
        'Tanım boşluğu uyarısı: asimptot noktasının iki yanındaki aralıklar ∪ ile tek monoton aralık yapılmaz.'
      ],
      'f(x) = x + 4/x fonksiyonunun tüm ℝ∖{0} tanım kümesinde artan ve azalan olduğu aralıkları belirle.',
      [
        p('Önce tanım kümesini not et: x = 0 tanım dışıdır (düşey asimptot). x ≠ 0 için türevi al ve tek kesir yap.', R`f'(x)=1-\frac{4}{x^2}=\frac{x^2-4}{x^2}=\frac{(x-2)(x+2)}{x^2}`),
        p('Kritik noktalar f′ = 0 veren x = −2, x = 2 ve tanım dışı x = 0 noktalarıdır; tabloya üçünü de yerleştir.', R`\text{Tablo sınırları:}\quad x=-2,\quad x=0\ (\text{tanımsız}),\quad x=2`),
        p('Payda x² > 0 (x ≠ 0) olduğundan işaret yalnız (x − 2)(x + 2) çarpımından gelir.', R`(-\infty,-2):\ (+),\quad (-2,0):\ (-),\quad (0,2):\ (-),\quad (2,\infty):\ (+)`),
        p('Aralıkları x = 0’ı asla atlamadan ayrı ayrı yaz: (−∞, −2] ve [2, ∞)’da artan; [−2, 0) ve (0, 2]’de ayrı ayrı azalandır.', R`\text{Artan: }(-\infty,-2],\ [2,\infty);\qquad \text{Azalan: }[-2,0),\ (0,2]`)
      ],
      'x = 0 gibi tanım dışı bir noktayı atlayarak [−2, 2] veya (−2, 0) ∪ (0, 2) üzerinde fonksiyonu tek parça azalan ilan etmek.'
    ),
    'Temel kurallar ve yüksek mertebe': d(
      ['Her soruda limit tanımına gitmek yerine doğrusallık ve kuvvet kuralı (xⁿ)′ = n x^(n−1) polinomsal ve köklü/kesirli ifadelerin türevini saniyeler içinde verir.', 'Yüksek mertebeden türev f″, f‴, …, f⁽ⁿ⁾, çıkan sonucu tekrar türevleyerek elde edilir ve ivme ya da eğrilik incelemesinde kullanılır.'],
      'Polinom, x^(p/q) veya yüksek mertebe f″, f⁽ⁿ⁾ türevleri istenirken.',
      ['(xⁿ)′ = n x^(n−1) (tüm reel n’ler için, uygun tanım kümesinde).', 'Doğrusallık: (a f + b g)′ = a f′ + b g′ ve sabitin türevi 0’dır.', 'f⁽ⁿ⁾: n. kez ardışık türev (f′ⁿ kuvveti ile karıştırma!).'],
      'f(x) = 2/x³ − 6√x fonksiyonu için f′(x) ve f″(x) değerlerini bul.',
      [
        p('Önce kesirli ve köklü terimleri kuvvet kuralına hazır hâle getir (x > 0).', R`f(x)=2x^{-3}-6x^{1/2}`),
        p('Kuvvet kuralını her terime uygulayarak birinci türevi bul.', R`f'(x)=2(-3)x^{-4}-6\left(\frac12\right)x^{-1/2}=-6x^{-4}-3x^{-1/2}=-\frac{6}{x^4}-\frac{3}{\sqrt x}`),
        p('Birinci türevi bir kez daha türevleyerek ikinci türevi elde et.', R`f''(x)=-6(-4)x^{-5}-3\left(-\frac12\right)x^{-3/2}=\frac{24}{x^5}+\frac{3}{2x^{3/2}}`)
      ],
      '√x ifadesinin türevini √(1/2) ya da 2√x diye yazmak; doğrusu (1/2)x^(−1/2) = 1/(2√x)’tir.'
    ),
    'Çarpım ve bölüm kuralı': d(
      ['İki fonksiyonun çarpımının türevi, türevlerin çarpımı değildir: her bir çarpanın kendi değişiminin diğer çarpanla ağırlıklandırılmış toplamıdır (u′v + uv′).', 'Bölüm kuralında ise paydanın karesi v² aşağıda kalır; payda önce payın türevi çarpı payda, ardından eksi işaretiyle pay çarpı paydanın türevi gelir.'],
      'İki farklı değişkenli ifadenin çarpımı veya bölümü türevlenirken.',
      ['(uv)′ = u′v + uv′ (çarpım kuralı).', '(u/v)′ = (u′v − uv′)/v² (sırayı değiştirme!).', 'Kısa yol: pay sabit c ise (c/v)′ = −c v′/v² yazmak daha hızlıdır.'],
      'y = (x² + 1) / (x² − 1) fonksiyonunun x ≠ ±1 için türevini bul.',
      [
        p('Pay u = x² + 1 (u′ = 2x) ve payda v = x² − 1 (v′ = 2x) olarak seçip bölüm kuralını kur.', R`y'=\frac{u'v-uv'}{v^2}=\frac{2x(x^2-1)-(x^2+1)(2x)}{(x^2-1)^2}`),
        p('Paydaki parantezleri aç ve benzer terimleri sadeleştir.', R`y'=\frac{2x^3-2x-2x^3-2x}{(x^2-1)^2}=\frac{-4x}{(x^2-1)^2}`),
        p('Alternatif kontrol: y = 1 + 2/(x² − 1) yazılırsa y′ = −2(2x)/(x² − 1)² = −4x/(x² − 1)² ile birebir aynı çıkar.')
      ],
      'Bölüm kuralında paydaki iki terimin yerini ters çevirip uv′ − u′v yazmak (işaret ters çıkar).'
    ),
    'Zincir kuralı: katmanları açma': d(
      ['İç içe geçmiş f(g(h(x))) gibi bir bileşke fonksiyonda dış işlem içerideki ifadeyi değiştirmez, sadece dış türevi uygular ve sırasıyla her iç katmanın türeviyle çarparız.', 'Soğan kabuğu gibi düşünebilirsin: en dış kabuğu soyup türevle, içi aynen koru, sonra bir iç katmana geç.'],
      'Parantez kuvveti, köklü bileşke, sin(g(x)) veya e^(g(x)) türevleri alınırken.',
      ['d/dx [f(g(x))] = f′(g(x)) · g′(x) (iki katman).', 'Leibniz biçimi: dy/dx = (dy/du) · (du/dx).', 'Üç katman: [f(g(h(x)))]′ = f′(g(h(x))) · g′(h(x)) · h′(x).'],
      'y = √(1 + sin²(3x)) fonksiyonunun türevini adım adım al.',
      [
        p('Dört katmanı dıştan içe ayır: √(·) → 1 + (·)² → sin(·) → 3x.', R`y'=\frac{1}{2\sqrt{1+\sin^2(3x)}}\cdot \frac{d}{dx}\bigl(1+\sin^2(3x)\bigr)`),
        p('İçteki (sin(3x))² ifadesine kuvvet ve sinüs zincir kurallarını uygula.', R`y'=\frac{1}{2\sqrt{1+\sin^2(3x)}}\cdot 2\sin(3x)\cdot\cos(3x)\cdot 3`),
        p('2 sin(3x) cos(3x) = sin(6x) çift açı özdeşliğiyle sadeleştir.', R`y'=\frac{3\sin(6x)}{2\sqrt{1+\sin^2(3x)}}`)
      ],
      'İç türev çarpanlarından birini (örneğin 3x’in türevi olan 3’ü) unutmak.'
    ),
    'Trigonometrik türevler': d(
      ['Radyan cinsinden (sin x)′ = cos x ve (cos x)′ = −sin x temel türevleri, bölüm kuralıyla diğer dört trigonometrik fonksiyonu (tan, cot, sec, csc) üretir.', 'Dikkat çekici işaret kuralı: c harfiyle başlayan her üç trigonometrik fonksiyonun (cos, cot, csc) türevinde mutlaka eksi (−) işareti bulunur.'],
      'sin, cos, tan, cot, sec, csc içeren türev ve teğet sorularında.',
      ['(sin u)′ = cos u · u′,  (cos u)′ = −sin u · u′ (açı mutlaka radyan!).', '(tan u)′ = sec²u · u′,  (sec u)′ = sec u tan u · u′.', '(cot u)′ = −csc²u · u′,  (csc u)′ = −csc u cot u · u′.'],
      'y = sec(2x) + tan²(x) fonksiyonunun türevini hesapla.',
      [
        p('Birinci terim sec(2x) için sec türevi ile iç türev 2’yi çarp.', R`\frac{d}{dx}\bigl(\sec(2x)\bigr)=\sec(2x)\tan(2x)\cdot 2=2\sec(2x)\tan(2x)`),
        p('İkinci terim (tan x)² için kuvvet kuralı ve (tan x)′ = sec²x kuralını zincirle.', R`\frac{d}{dx}\bigl(\tan^2x\bigr)=2\tan x\cdot(\tan x)'=2\tan x\sec^2x`),
        p('İki parçayı toplayarak son türevi yaz.', R`y'=2\sec(2x)\tan(2x)+2\tan x\sec^2x`)
      ],
      'Derece cinsinden verilen açılarda dönüşüm yapmadan (sin x°)′ = cos x° yazmak ve sec türevini sec² ile karıştırmak.'
    ),
    'Kapalı fonksiyonlarda türev': d(
      ['x³ + y³ = 6xy gibi bir denklemde y’yi tek başına x cinsinden çözmek çok zor veya imkânsız olabilir; oysa y = y(x) kabul edip her iki tarafı doğrudan x’e göre türevlemek y′’yi hemen verir.', 'Denklem türevlendikten sonra y′ içeren tüm terimler bir tarafa toplanır, y′ parantezine alınarak bölünür (bölünenin sıfır olmaması kontrol edilir).'],
      'x ve y’nin karışık yer aldığı F(x,y) = c eğrisinde y′ veya teğet eğimi sorulduğunda.',
      ['d/dx [f(y)] = f′(y) · y′ (zincir kuralı).', 'd/dx [x·y] = y + x·y′ (çarpım kuralı!).', 'Nokta kontrolü: eğim bulmadan önce verilen (x₀, y₀) noktasının eğriyi sağladığını doğrula.'],
      'x³ + y³ = 6xy eğrisinin (3, 3) noktasındaki teğet eğimini bul.',
      [
        p('Noktayı kontrol et: 3³ + 3³ = 54 = 6·3·3, nokta eğridedir. İki tarafı x’e göre türevle (6xy için çarpım kuralı).', R`3x^2+3y^2y'=6y+6xy'`),
        p('İki tarafı 3 ile sadeleştir, y′ terimlerini sola toplayıp y′’yi yalnız bırak.', R`(y^2-2x)y'=2y-x^2\ \Longrightarrow\ y'=\frac{2y-x^2}{y^2-2x}`),
        p('(x, y) = (3, 3) değerini yerleştirerek teğet eğimini hesapla.', R`y'\big|_{(3,3)}=\frac{6-9}{9-6}=\frac{-3}{3}=-1`)
      ],
      'Sağ taraftaki sabitin türevini 0 almayı unutmak veya 6xy türevinde 6y terimini atlamak.'
    ),
    'Kapalı türevde ikinci türev': d(
      ['Kapalı eğride y″ bulmanın en temiz yolu iki aşamalıdır: önce birinci türev denkleminden y′ ifadesini bul, ardından o denklemi bir kez daha x’e göre türevleyip ortaya çıkan y′ yerine ilk bulduğun ifadeyi yaz.', 'Özellikle belirli bir sayısal noktada y″ sorulmuşsa ilk adımda o noktadaki y′ değerini sayıya çevirip ikinci türeve sayı olarak koymak işlemi yarıya indirir.'],
      'F(x,y) = c eğrisinde d²y/dx² (y″) istendiğinde.',
      ['(y·y′)′ = (y′)² + y·y″ (çarpım kuralı).', '(y²y′)′ = 2y(y′)² + y²y″.', 'Sayısal nokta sorusunda önce y′(x₀, y₀) sayısını hesaplamak cebiri büyük ölçüde sadeleştirir.'],
      'x² + 4y² = 8 eğrisi üzerinde (2, 1) noktasında y″ değerini bul.',
      [
        p('İlk türevi al ve (2, 1) noktasındaki y′ değerini hesapla.', R`2x+8yy'=0\ \Longleftrightarrow\ x+4yy'=0\ \Longrightarrow\ y'\big|_{(2,1)}=-\frac{2}{4}=-\frac12`),
        p('Sadeleşmiş x + 4yy′ = 0 denklemini bir kez daha x’e göre türevle (yy′ için çarpım kuralı).', R`1+4\bigl((y')^2+y\,y''\bigr)=0`),
        p('(x, y) = (2, 1) ve y′ = −1/2 koyarak y″ değerini çöz.', R`1+4\!\left(\frac14\right)+4(1)y''=0\ \Longrightarrow\ 2+4y''=0\ \Longrightarrow\ y''=-\frac12`)
      ],
      '(y·y′) türevini y·y″ sanıp çarpım kuralından gelen (y′)² terimini unutmak.'
    ),
    'Ters fonksiyonun türevi': d(
      ['y = f(x) grafiği y = x doğrusuna göre yansıtıldığında f⁻¹ grafiği elde edilir; bu yansıma eğimleri m ile 1/m olarak çarpmaya göre ters çevirir.', 'Bu yüzden (f⁻¹)′(b) istendiğinde türev f′(b)’de değil, f(a) = b koşulunu sağlayan karşıt nokta a’da değerlendirilir: 1 / f′(a).'],
      'Ters fonksiyonun formülü açıkça bulunamıyorken (ör. f(x) = x⁵ + x + 1) bir b noktasında (f⁻¹)′(b) sorulduğunda.',
      ['f(a) = b ⇔ f⁻¹(b) = a (önce a sayısını bul!).', '(f⁻¹)′(b) = 1 / f′(f⁻¹(b)) = 1 / f′(a) (f′(a) ≠ 0).', 'Bire bir garantisi: tüm aralıkta f′(x) > 0 veya f′(x) < 0 ise f tersinirdir.'],
      'f(x) = x³ + 2x − 1 bire bir fonksiyonu için (f⁻¹)′(2) değerini bul.',
      [
        p('Önce bire birliği doğrula ve f(a) = 2 denklemini sağlayan a değerini bul.', R`f'(x)=3x^2+2>0\ (\text{bire bir}),\qquad a^3+2a-1=2\ \Rightarrow\ a=1`),
        p('Ters fonksiyon türev formülünü a = f⁻¹(2) = 1 noktasında uygula.', R`(f^{-1})'(2)=\frac{1}{f'(1)}=\frac{1}{3(1)^2+2}=\frac{1}{5}`),
        p('Geometrik kontrol: (1, 2) noktası f üzerinde eğim 5 ile geçerken, yansıması (2, 1) noktası f⁻¹ üzerinde eğim 1/5 ile geçer.')
      ],
      'f(1) = 2 iken (f⁻¹)′(2) yerine 1/f′(2) hesaplamak.'
    ),
    'Üstel ve logaritmik özellikler': d(
      ['Doğal üstel eˣ türevi kendisine eşit olan tek temel fonksiyondur (sabit katları hariç). Genel tabanlı aˣ (a > 0) türevinde ise taban değişim katsayısı ln a çarpan olarak gelir.', 'Logaritma kuralları çarpımı toplama, bölümü farka, üssü başa indirir; türev almadan önce ln içinde bu parçalama yapılırsa bölüm kuralına hiç gerek kalmaz.'],
      'e^u, a^u, ln|u|, log_a u ifadelerinin türevlerinde veya denklemlerinde.',
      ['(e^u)′ = e^u · u′ ve (a^u)′ = a^u ln a · u′ (a > 0).', 'ln(AB) = ln A + ln B,  ln(A/B) = ln A − ln B,  ln(Aᵏ) = k ln A (A,B > 0).', '(ln|u|)′ = u′/u (u ≠ 0) ve (log_a |u|)′ = u′ / (u ln a).'],
      'y = ln( (x²+1)³ / √(x−2) ) (x > 2) fonksiyonunun türevini al.',
      [
        p('Türev almadan önce logaritma özellikleriyle kesri ve kuvvetleri sade terimlere ayır.', R`y=3\ln(x^2+1)-\frac{1}{2}\ln(x-2)`),
        p('Her terime (ln u)′ = u′/u kuralını ayrı ayrı uygula.', R`y'=3\cdot\frac{2x}{x^2+1}-\frac{1}{2}\cdot\frac{1}{x-2}`),
        p('Sonucu tek düzenli toplam olarak yaz.', R`y'=\frac{6x}{x^2+1}-\frac{1}{2(x-2)}\qquad (x>2)`)
      ],
      'ln(u + v) ifadesini ln u + ln v diye ayırmaya çalışmak ya da (2ˣ)′ türevini x·2^(x−1) yazmak.'
    ),
    'Logaritmik türev alma': d(
      ['Tabanı da üssü de x’e bağlı olan u(x)^v(x) fonksiyonları ne sadece kuvvet kuralına (xⁿ) ne de sadece üstel kurala (aˣ) uyar. Her iki tarafın doğal logaritmasını almak üssü aşağı indirir ve çarpım kuralına dönüştürür.', 'Ayrıca üç-dört katlı çarpım/bölüm ifadelerinde de logaritmik türev kâğıt işlemini yarıya indirir.'],
      'Değişken taban^değişken üs ifadelerinde veya çok çarpanlı/köklü kesirlerin türevinde.',
      ['y = u^v (u > 0) ⇒ ln y = v ln u (üssü aşağı indir).', 'Kapalı türev: y′/y = v′ ln u + v · (u′/u).', 'Son adım: y′ = u^v [v′ ln u + v u′/u] (y ile çarpmayı unutma!).'],
      'y = (ln x)^x (x > 1) fonksiyonunun türevini bul.',
      [
        p('x > 1 iken ln x > 0 olduğundan y > 0’dır; iki tarafın doğal logaritmasını al.', R`\ln y=\ln\bigl((\ln x)^x\bigr)=x\ln(\ln x)`),
        p('Sol tarafı y′/y, sağ tarafı çarpım ve zincir kuralıyla x’e göre türevle.', R`\frac{y'}{y}=1\cdot\ln(\ln x)+x\cdot\frac{1/x}{\ln x}=\ln(\ln x)+\frac{1}{\ln x}`),
        p('İki tarafı özgün y = (ln x)^x ile çarparak y′’yi yalnız bırak.', R`y'=(\ln x)^x\left(\ln(\ln x)+\frac{1}{\ln x}\right)`)
      ],
      'y′/y ifadesini bulduktan sonra sağ tarafı y ile çarpmadan sonucu bırakmak.'
    ),
    'Ters trigonometrik fonksiyonlar': d(
      ['arcsin, arccos, arctan fonksiyonları kendi esas değer aralıklarında tanımlıdır ve türevleri cebirsel (köklü veya rasyonel) ifadeler çıkar! Bu şaşırtıcı bağlantı integrallerde de hayati rol oynar.', 'arcsin ile arccos türevleri yalnızca işaret bakımından zıttır; arctan ise tüm reel sayılarda pürüzsüz türevlenebilir.'],
      'arcsin u, arccos u, arctan u türevlerinde veya bu fonksiyonların değer/tanım kümesi sorularında.',
      ['arcsin x ∈ [−π/2, π/2],  arccos x ∈ [0, π],  arctan x ∈ (−π/2, π/2).', '(arcsin u)′ = u′/√(1−u²),  (arccos u)′ = −u′/√(1−u²) (|u| < 1).', '(arctan u)′ = u′ / (1 + u²) (tüm reel u için).'],
      'y = x arcsin x + √(1 − x²) (−1 < x < 1) fonksiyonunun türevini sadeleştir.',
      [
        p('İlk terimde çarpım kuralını, ikinci terimde zincir kuralını uygula.', R`y'=1\cdot\arcsin x+x\cdot\frac{1}{\sqrt{1-x^2}}+\frac{-2x}{2\sqrt{1-x^2}}`),
        p('İkinci ve üçüncü kesirlerin birbirini tam sıfırladığını gör.', R`y'=\arcsin x+\frac{x}{\sqrt{1-x^2}}-\frac{x}{\sqrt{1-x^2}}=\arcsin x`),
        p('Bu sade sonuç aynı zamanda ∫ arcsin x dx belirsiz integralinin ters türevini doğrulamış olur.')
      ],
      'arcsin(sin(5π/6)) ifadesini doğrudan 5π/6 yazmak! 5π/6 esas dal [−π/2, π/2] dışında olduğundan doğru değer π/6’dır.'
    ),
    'Hiperbolik fonksiyonlar': d(
      ['Hiperbolik fonksiyonlar birim çember x² + y² = 1 yerine birim hiperbol x² − y² = 1 üzerinden tanımlanır: (cosh t, sinh t) noktası sağ hiperbol kolunun üzerindedir.', 'Üstel tanımları sinh x = (eˣ − e⁻ˣ)/2 ve cosh x = (eˣ + e⁻ˣ)/2 olduğundan, tüm hiperbolik türevler ve özdeşlikler kolayca üstel cebirle doğrulanır; özellikle (cosh x)′ = +sinh x artı işaretlidir.'],
      'sinh, cosh, tanh fonksiyonlarının değer, özdeşlik ve türev hesaplarında.',
      ['sinh x = (eˣ − e⁻ˣ)/2 (tek),  cosh x = (eˣ + e⁻ˣ)/2 ≥ 1 (çift).', 'cosh²x − sinh²x = 1 ve sinh(2x) = 2 sinh x cosh x.', '(sinh u)′ = cosh u · u′,  (cosh u)′ = +sinh u · u′,  (tanh u)′ = sech²u · u′.'],
      'y = cosh(3x) − tanh(x²) fonksiyonunun türevini hesapla.',
      [
        p('Birinci terim cosh(3x) türevinde eksi işareti yoktur; zincirle 3 gelir.', R`\frac{d}{dx}\bigl(\cosh(3x)\bigr)=+\sinh(3x)\cdot 3=3\sinh(3x)`),
        p('İkinci terim tanh(x²) için (tanh u)′ = sech²u · u′ kuralını uygula.', R`\frac{d}{dx}\bigl(\tanh(x^2)\bigr)=\operatorname{sech}^2(x^2)\cdot 2x=2x\operatorname{sech}^2(x^2)`),
        p('İki parçayı birleştir: y′ = 3 sinh(3x) − 2x sech²(x²).', R`y'=3\sinh(3x)-2x\operatorname{sech}^2(x^2)`)
      ],
      '(cosh x)′ = −sinh x yazmak (trigonometrik kosinüsle karıştırmak).'
    ),
    'Ters hiperbolik fonksiyonlar ve diğer dallar': d(
      ['Hiperbolik fonksiyonlar eˣ cinsinden yazıldığı için tersleri arsinh, arcosh, artanh doğal logaritma cinsinden açık formüllere sahiptir.', 'Tanım kümelerini her zaman asıl fonksiyonun görüntüsü belirler: sinh tüm ℝ’yi örter (arsinh ∈ ℝ), cosh [1,∞)’u örter (arcosh için x ≥ 1, türevde x > 1), tanh (−1,1)’i örter (artanh için |x| < 1).'],
      'arsinh, arcosh, artanh türevlerinde, logaritmik eşdeğerlerinde ve tanım aralıklarında.',
      ['arsinh x = ln(x + √(x²+1));  (arsinh u)′ = u′/√(1+u²) (tüm ℝ).', 'arcosh x = ln(x + √(x²−1)) (x ≥ 1);  (arcosh u)′ = u′/√(u²−1) (u > 1).', 'artanh x = (1/2) ln[(1+x)/(1−x)] (|x| < 1);  (artanh u)′ = u′/(1−u²).'],
      'y = arcosh(x²) (x > 1) fonksiyonunun türevini bul.',
      [
        p('x > 1 olduğundan iç ifade u = x² > 1 koşulunu sağlar; zincir kuralı için u′ = 2x hesapla.', R`u=x^2>1,\qquad u'=2x`),
        p('(arcosh u)′ = u′ / √(u² − 1) formülüne yerleştir.', R`y'=\frac{2x}{\sqrt{(x^2)^2-1}}=\frac{2x}{\sqrt{x^4-1}}`),
        p('İşaret kontrolü: x > 1 iken hem pay 2x > 0 hem payda pozitif olduğundan arcosh(x²) kesin artandır.')
      ],
      'arcosh ve artanh formüllerini tanım dışı x değerlerinde (ör. arcosh(0)) kullanmaya çalışmak.'
    ),
    'Ters trigonometrik türevlerin tamamı: arccot, arcsec ve arccsc': d(
      [
        'Standart kalkülüs (Thomas’ Calculus) çerçevesinde arccot x fonksiyonu (0, π) aralığında tanımlı ve kesin azalandır; bu yüzden türevi −1/(1 + x²) tüm reel sayılarda pürüzsüz çalışır ve arctan x türevinin tam zıt işaretlisidir.',
        'arcsec x ve arccsc x türevleri ise sec y = x denkleminden kapalı türevle sec y tan y · y′ = 1 olarak üretilir. Burada √(x² − 1) ifadesini tan y yerine koyarken işaret kritik önem taşır: y ∈ [0, π/2) için x > 1 ve tan y > 0 iken, y ∈ (π/2, π] esas dalında x < −1 ve tan y < 0 olur.',
        'İki bölgede de sec y · tan y çarpımının x ve tan y’nin aynı işareti taşıması sayesinde kesin pozitif kaldığını görürüz: sec y · tan y = |x|√(x² − 1). Böylece mutlak değer |u| paydaya zorunlu olarak girer ve kofunksiyon özdeşliği arcsec u + arccsc u = π/2 gereği arccsc türevi bunun tam eksilisi olur.'
      ],
      'arccot u, arcsec u, arccsc u türevlerini alırken veya kofunksiyon sabit özdeşliklerini kullanırken.',
      [
        '(arccot u)′ = −u′ / (1 + u²) (tüm reel u ∈ ℝ için).',
        '(arcsec u)′ = u′ / (|u|√(u² − 1)) (|u| > 1; |u| mutlak değeri zorunlu!).',
        '(arccsc u)′ = −u′ / (|u|√(u² − 1)) (|u| > 1).',
        'Kofunksiyonlar: arctan u + arccot u = π/2 ve arcsec u + arccsc u = π/2 (|u| ≥ 1).'
      ],
      'f(x) = arcsec(eˣ) (x > 0) ve g(x) = arccot(x²) fonksiyonlarının türevlerini hesapla ve negatif argümanda |u| etkisini kontrol et.',
      [
        p('f(x) için u = eˣ al. x > 0 iken u = eˣ > 1 olduğundan |u| > 1 şartı sağlanır ve u′ = eˣ olur.', R`f'(x)=\frac{(e^x)'}{|e^x|\sqrt{(e^x)^2-1}}=\frac{e^x}{e^x\sqrt{e^{2x}-1}}`),
        p('eˣ > 0 olduğundan |eˣ| = eˣ sadeleşir ve yalın bir köklü ifade kalır.', R`f'(x)=\frac{1}{\sqrt{e^{2x}-1}}\qquad (x>0)`),
        p('g(x) = arccot(x²) için u = x² ve u′ = 2x al; arccot türevindeki eksi işaretini koru.', R`g'(x)=-\frac{2x}{1+(x^2)^2}=-\frac{2x}{1+x^4}`),
        p('Negatif argüman kontrolü: h(x) = arcsec(x) için x = −2 noktasında h′(−2) = 1/(|−2|√3) = +1/(2√3) > 0 çıkar; |x| unutulsaydı yanlış negatif eğim bulunurdu.', R`h'(-2)=\frac{1}{|-2|\sqrt{(-2)^2-1}}=\frac{1}{2\sqrt3}>0`)
      ],
      'arcsec u türevinde |u| mutlak değerini atlayıp negatif x değerlerinde yanlış işaret bulmak.'
    ),
    'Hiperbolik özdeşlikler ve tüm ters hiperbolik türevler': d(
      [
        'Hiperbolik fonksiyonlar cosh²x − sinh²x = 1 temel özdeşliğine dayanır. Bu eşitliği cosh²x’e böldüğümüzde 1 − tanh²x = sech²x, sinh²x’e böldüğümüzde ise coth²x − 1 = csch²x elde edilir. Dairesel trigonometriden farkı “Osborn kuralı” özetler: sin² içeren terim çarpıldığında işaret değişir.',
        'Altı hiperbolik fonksiyonun türevlerinde çok düzenli bir işaret deseni vardır: sinh, cosh ve tanh türevleri pozitif (+); bunların çarpmaya göre tersleri olan coth, sech ve csch türevleri ise negatif (−) işaretlidir.',
        'Altı ters hiperbolik türevde tanım kümesi ayrımı hayati önem taşır: artanh u ve arcoth u cebirsel olarak aynı u′/(1 − u²) ifadesini verse de artanh yalnızca |u| < 1 (payda pozitif), arcoth ise yalnızca |u| > 1 (payda negatif) bölgelerinde yaşar. arsech (0 < u < 1) ve arcsch (u ≠ 0, paydada |u|) türevleri ise negatif işaretlidir.'
      ],
      'sech, csch, coth özdeşlikleri ile artanh, arcoth, arsech, arcsch türevlerini hesaplarken.',
      [
        'Özdeşlikler: cosh²x − sinh²x = 1,  1 − tanh²x = sech²x,  coth²x − 1 = csch²x.',
        'Hiperbolik türevler: (coth u)′ = −csch²u·u′, (sech u)′ = −sech u tanh u·u′, (csch u)′ = −csch u coth u·u′.',
        'artanh / arcoth: u′/(1 − u²) — fakat artanh için |u| < 1, arcoth için |u| > 1!',
        '(arsech u)′ = −u′/(u√(1 − u²)) (0 < u < 1),  (arcsch u)′ = −u′/(|u|√(1 + u²)) (u ≠ 0).'
      ],
      '1 − tanh²x = sech²x özdeşliğini doğrula; ardından y = coth(2x) (x ≠ 0) ve z = arsech(x) (x = 3/5) türevlerini hesapla.',
      [
        p('Temel özdeşlik cosh²x − sinh²x = 1’i her x ∈ ℝ için pozitif olan cosh²x ile böl.', R`\frac{\cosh^2x}{\cosh^2x}-\frac{\sinh^2x}{\cosh^2x}=\frac{1}{\cosh^2x}\ \Longrightarrow\ 1-\tanh^2x=\operatorname{sech}^2x`),
        p('y = coth(2x) için (coth u)′ = −csch²u · u′ kuralını u = 2x, u′ = 2 ile uygula.', R`y'=-\operatorname{csch}^2(2x)\cdot 2=-2\operatorname{csch}^2(2x)\qquad (x\ne 0)`),
        p('z = arsech(x) için tanım aralığını kontrol et: 0 < 3/5 < 1 geçerlidir; türev formülünü yaz.', R`z'(x)=-\frac{1}{x\sqrt{1-x^2}}\qquad (0<x<1)`),
        p('x = 3/5 değerini yerleştir ve kesri sadeleştir.', R`z'\!\left(\frac35\right)=-\frac{1}{\frac35\sqrt{1-\frac{9}{25}}}=-\frac{1}{\frac35\cdot\frac45}=-\frac{25}{12}`)
      ],
      'cosh²x − sinh²x = 1 özdeşliğini + ile yazıp cosh²x + sinh²x = 1 sanmak veya artanh ile arcoth’un tanım aralıklarını karıştırmak.'
    ),
    'L’Hôpital: yalnız uygun bölüm biçiminde': d(
      ['L’Hôpital kuralı 0/0 veya ±∞/±∞ belirsizliğindeki bir bölümün limitini, pay ve paydanın ayrı ayrı türevlerinin oranı olan f′(x)/g′(x) limitine bağlar.', 'En önemli şart şudur: kuralı uygulamadan önce mutlaka belirsizlik türünü kontrol et. Belirsiz olmayan 1/2 veya 0/∞ kesirine türev uygulamak kesinlikle yanlış cevap üretir.'],
      '2. vize ve final konularında 0/0 veya ∞/∞ belirsizliklerini çözerken.',
      ['(f/g)′ BÖLÜM KURALI DEĞİL, ayrı türev oranı f′/g′ alınır.', 'Her adımda yeniden 0/0 veya ∞/∞ kontrolü yapılmalıdır.', 'Koşul: delikli komşulukta g′(x) ≠ 0 ve lim f′/g′ mevcut (veya ±∞).'],
      'lim[x→0] (tan x − x) / x³ limitini L’Hôpital ile hesapla.',
      [
        p('x = 0 koy: (0 − 0)/0 = 0/0 belirsizliği vardır. Pay ve paydanın ayrı ayrı türevini al.', R`\lim_{x\to 0}\frac{\tan x-x}{x^3}\stackrel{\text{L'H}}{=}\lim_{x\to 0}\frac{\sec^2x-1}{3x^2}`),
        p('sec²x − 1 = tan²x özdeşliğiyle sadeleştir (hâlâ 0/0; ister trig limitle ister iki L’Hôpital daha yaparak çöz).', R`\lim_{x\to 0}\frac{\tan^2x}{3x^2}=\frac{1}{3}\left(\lim_{x\to 0}\frac{\tan x}{x}\right)^2`),
        p('lim[x→0] tan(x)/x = 1 olduğundan kesin sonuç 1/3 bulunur.', R`\lim_{x\to 0}\frac{\tan x-x}{x^3}=\frac{1}{3}\cdot 1^2=\frac{1}{3}`)
      ],
      'Belirsizlik bittiği hâlde tekrar L’Hôpital uygulamak veya bölüm kuralı kullanmak.'
    ),
    'Çarpım, fark ve kuvvet belirsizlikleri': d(
      ['0·∞ ve ∞−∞ ifadeleri doğrudan bölüm değildir; biri paydaya 1/g biçiminde atılarak (0·∞ → 0/(1/∞) veya ∞/(1/0)) veya payda eşitlenerek 0/0 ya da ∞/∞ hâline getirilir.', '1^∞, 0⁰, ∞⁰ kuvvet belirsizliklerinde ise y = u(x)^v(x) (> 0) yazılıp ln y = v ln u limiti bulunur; sonra unutulmadan e^ℓ ile asıl ifadeye geri dönülür.'],
      '0·∞, ∞−∞, 1^∞, 0⁰, ∞⁰ belirsizlik limitlerinde.',
      ['0·∞: u·v = u/(1/v) = v/(1/u) (türevi kolay olanı yukarıda bırak).', '1^∞, 0⁰, ∞⁰: y = u^v > 0 ⇒ ln y = v ln u → ℓ ⇒ y → e^ℓ.', 'Belirsiz OLMAYAN formlar: 0^∞ = 0, ∞^∞ = ∞, (+∞)+(+∞) = +∞.'],
      'lim[x→∞] (1 + 3/x)^(2x) limitini L’Hôpital ile hesapla.',
      [
        p('x → ∞ iken 1^∞ belirsizliğidir. y = (1 + 3/x)^(2x) > 0 için logaritma alıp 0/0 bölümüne çevir.', R`\ln y=2x\ln\!\left(1+\frac{3}{x}\right)=\frac{\ln(1+3/x)}{1/(2x)}\quad\left(\frac{0}{0}\right)`),
        p('Pay ve paydaya ayrı ayrı L’Hôpital uygula ve −1/x² çarpanlarını sadeleştir.', R`\lim_{x\to\infty}\ln y=\lim_{x\to\infty}\frac{\dfrac{-3/x^2}{1+3/x}}{-1/(2x^2)}=\lim_{x\to\infty}\frac{6}{1+3/x}=6`),
        p('ln y → 6 olduğundan üstel ters dönüşümle özgün limiti bul: y = e^(ln y) → e⁶.', R`\lim_{x\to\infty}\left(1+\frac{3}{x}\right)^{2x}=e^6`)
      ],
      'ln y limitini 6 bulup son cevabı e⁶ yerine 6 bırakmak; veya 0^∞ ile 1^∞’u karıştırmak (0^∞ belirsiz değildir, 0’dır!).'
    ),
    'Kritik noktalar ve mutlak ekstremum': d(
      ['Aşırı Değer Teoremi (EVT): kapalı ve sınırlı [a,b] aralığında sürekli her fonksiyon mutlaka mutlak maksimum ve mutlak minimumuna ulaşır.', 'Fermat Teoremi gereği bu uç değerler ancak iki yerde saklanabilir: aralık uçları {a, b} ya da f′(c) = 0 veya tanımsız olduğu iç kritik sayılar. Tanım kümesi dışındaki noktalar kritik sayı değildir.'],
      '“[a,b] aralığında f’nin mutlak en büyük ve en küçük değerini bulunuz” sorularında.',
      ['Kritik sayı: c ∈ D_f ve (f′(c) = 0 veya f′(c) yok).', 'Kapalı aralık yöntemi adayları = {a, b} ∪ {c ∈ (a,b) : kritik sayı}.', 'Karşılaştırma her zaman f′ içinde değil özgün f(x) değerleriyle yapılır.'],
      'f(x) = x^(2/3)(5 − 2x) fonksiyonunun [−1, 2] üzerindeki mutlak ekstremumlarını bul.',
      [
        p('f(x) = 5x^(2/3) − 2x^(5/3) tüm [−1, 2]’de süreklidir. Türevi alıp ortak çarpan parantezine al.', R`f'(x)=\frac{10}{3}x^{-1/3}-\frac{10}{3}x^{2/3}=\frac{10(1-x)}{3x^{1/3}}`),
        p('İç kritik sayıları belirle: f′ = 0 veren x = 1 ve f′ tanımsız ama x ∈ D_f olan x = 0.', R`\text{Aday noktalar:}\quad x\in\{-1,\ 0,\ 1,\ 2\}`),
        p('Tüm adayları özgün f(x)’te değerlendir: f(−1) = 7, f(0) = 0, f(1) = 3, f(2) = 2^(2/3) ≈ 1,59. Mutlak maks 7 (x=−1), mutlak min 0 (x=0).', R`\max_{[-1,2]}f=f(-1)=7,\qquad \min_{[-1,2]}f=f(0)=0`)
      ],
      'x = 0’da türev tanımsız diye x = 0’ı kritik aday listesinden silmek ya da uç noktaları f(−1), f(2) kontrol etmemek.'
    ),
    'Rolle ve Ortalama Değer Teoremi': d(
      ['Rolle Teoremi ve Lagrange Ortalama Değer Teoremi (ODT), fonksiyonun grafiği pürüzsüz ([a,b]’de sürekli, (a,b)’de türevlenebilir) ise içeride mutlaka ortalama eğime paralel bir teğet noktası c bulunduğunu garanti eder.', 'Özellikle YTÜ sınavlarında IVT + Rolle ikilisi bir denklemin “tam olarak 1 kökü olduğunu” kanıtlamak için standart şablon olarak sorulur.'],
      'Rolle/ODT c değeri bulma, eşitsizlik ispatları ve kök tekliği kanıtlarında.',
      ['Rolle: f ∈ C[a,b], türevlenebilir (a,b), f(a) = f(b) ⇒ ∃c ∈ (a,b): f′(c) = 0.', 'ODT: f ∈ C[a,b], türevlenebilir (a,b) ⇒ ∃c ∈ (a,b): f′(c) = [f(b) − f(a)] / (b − a).', 'Kök tekliği: en az 1 kök (IVT) + iki kök olsaydı f′(c) = 0 çelişkisi (Rolle).'],
      'f(x) = |x − 1| fonksiyonu [0, 2] üzerinde f(0) = f(2) = 1 sağladığı hâlde neden f′(c) = 0 yoktur?',
      [
        p('Rolle Teoreminin üç hipotezini tek tek denetle: [0, 2]’de süreklilik ve uç eşitliği sağlanır.', R`f\in C[0,2],\qquad f(0)=|-1|=1=|1|=f(2)`),
        p('İkinci hipotezi kontrol et: iç nokta x = 1 ∈ (0, 2) etrafında sağ ve sol türevleri karşılaştır.', R`f'_-(1)=-1\ne +1=f'_+(1)\ \Longrightarrow\ f'(1)\text{ mevcut değil}`),
        p('(0, 2) açık aralığında türevlenebilirlik şartı x = 1’de bozulduğu için Rolle Teoremi uygulanamaz ve x ≠ 1 için f′(x) = ±1 ≠ 0’dır.')
      ],
      'Hipotezleri (kapalı süreklilik, açık türevlenebilirlik) kontrol etmeden doğrudan f′(c) = [f(b)−f(a)]/(b−a) denklemini çözmek.'
    ),
    'Artış, azalış ve optimizasyon kurma': d(
      ['ODT’nin doğrudan sonucu şudur: bir aralıkta türev pozitifse fonksiyon kesin artar, negatifse kesin azalır. Bu, günlük hayatta veya geometride bir büyüklüğü en büyük/en küçük yapmanın sistematik yolunu açar.', 'Optimizasyon kurarken iki değişkeni (ör. en x, boy y) kısıt denklemiyle (çevre, alan, hacim) tek değişkene indirip fiziksel tanım aralığını baştan yazmalısın.'],
      '“Alanı/hacmi en büyük, maliyeti/uzaklığı en küçük yapınız” sözel optimizasyon sorularında.',
      ['Amaç fonksiyonu: en büyük veya en küçük yapılmak istenen büyüklük (P, A, V, uzaklık).', 'Kısıt denklemi + fiziksel aralık: fazla değişkeni eleyip x ∈ (0, ∞) veya [a, b] sınırını belirler.', 'Doğrulama: bulunan kritik noktanın min mi maks mı olduğu 1. veya 2. türev testiyle kanıtlanır.'],
      'Alanı 100 m² olan dikdörtgen bir bahçenin çevresini en küçük yapan kenarları bul.',
      [
        p('Kenarlar x, y > 0 olsun. Kısıt xy = 100 ⇒ y = 100/x yardımıyla çevreyi tek değişkene indir.', R`P(x)=2x+2y=2x+\frac{200}{x}\qquad (x>0)`),
        p('Birinci türevi sıfırlayarak (0, ∞) içindeki kritik sayıyı bul.', R`P'(x)=2-\frac{200}{x^2}=0\ \Longrightarrow\ x^2=100\ \Longrightarrow\ x=10`),
        p('İkinci türev P″(x) = 400/x³ > 0 (tüm x > 0 için) olduğundan x = 10 mutlak minimumdur; y = 100/10 = 10 m ve en küçük çevre P(10) = 40 m olur.', R`P''(10)=\frac{400}{1000}>0\ \Longrightarrow\ x=y=10\text{ m},\ P_{\min}=40\text{ m}`)
      ],
      'Bulduğun kritik x değerinin minimum mu maksimum mu olduğunu 1. veya 2. türevle doğrulamamak.'
    ),
    'L’Hôpital sonuç vermezse yöntem değiştir': d(
      ['L’Hôpital teoremi tek yönlü bir araçtır: türevler oranı lim f′/g′ varsa özgün limite eşittir. Fakat türevler oranı salınıyor veya döngüye giriyorsa özgün limit yine var olabilir!', 'Örneğin x → ∞ iken (x − cos x)/(x + sin x) türev oranı (1 + sin x)/(1 + cos x) tanımsız salınım yapar; oysa pay ve paydayı x’e bölmek limiti anında 1 bulur.'],
      'L’Hôpital uyguladıktan sonra döngüye giren (eˣ+e⁻ˣ)/(eˣ−e⁻ˣ) veya salınan kesir limitlerinde.',
      ['Türev oranı limiti yok ⇏ Asıl limit yok! (Teorem yalnız tek yönlüdür.)', 'Döngü tuzağı: √(x²+1)/x kesrinde L’Hôpital iki kez ters dönüp başa döner.', 'Alternatifler: en büyük kuvvete bölme, sıkıştırma, eşlenik veya üstel baskınlık.'],
      'lim[x→∞] (2x + sin x) / (x − cos x) limitini bul.',
      [
        p('L’Hôpital denendiğinde türev oranı salınır ve limiti mevcut değildir; fakat bu asıl limitin olmadığı anlamına gelmez.', R`\frac{(2x+\sin x)'}{(x-\cos x)'}=\frac{2+\cos x}{1+\sin x}\quad (\text{salınır, limit yok})`),
        p('Yöntem değiştir: pay ve paydayı baskın terim x > 0 ile böl.', R`\frac{2x+\sin x}{x-\cos x}=\frac{2+\dfrac{\sin x}{x}}{1-\dfrac{\cos x}{x}}`),
        p('Sıkıştırma Teoremiyle sin(x)/x → 0 ve cos(x)/x → 0 olduğundan kesin limit 2 bulunur.', R`\lim_{x\to\infty}\frac{2x+\sin x}{x-\cos x}=\frac{2+0}{1-0}=2`)
      ],
      'lim f′/g′ çıkmadığı için özgün limitin “yoktur” olduğuna karar vermek.'
    ),
    'Birinci türev testi ve işaret tablosu': d(
      ['Birinci türev testi yerel ekstremumları f′’nin işaret değişimine göre ayırır: soldan sağa (+ → −) geçişi tepe (yerel maksimum), (− → +) geçişi çukur (yerel minimum) verir.', 'İşaret tablosuna yalnız f′(c) = 0 köklerini değil, f′’nin veya f’nin tanımsız olduğu noktaları da kesik çizgi olarak yerleştirmelisin; aksi hâlde kritik geçiş atlanır.'],
      'Fonksiyonun artış/azalış aralıklarını ve yerel ekstremumlarını belirlerken.',
      ['f′: + → − (sürekli c’de) ⇒ yerel maksimum;  − → + ⇒ yerel minimum.', 'İşaret değişmiyorsa (+ → + veya − → −) yerel ekstremum yoktur.', 'Tanım dışı noktada işaret değişse bile f(c) olmadığı için yerel ekstremum oluşmaz.'],
      'f(x) = x⁴ − 4x³ fonksiyonu için yerel ekstremumları 1. türev testiyle bul.',
      [
        p('Türevi çarpanlarına ayırıp tüm kritik sayıları ve katlılıklarını belirle.', R`f'(x)=4x^3-12x^2=4x^2(x-3)=0\ \Longleftrightarrow\ x=0\ (\text{çift}),\ x=3\ (\text{tek})`),
        p('Her aralıkta f′(x) işaretini tablo üzerinde oku (4x² ≥ 0 işaret değiştirmez).', R`(-\infty,0):\ f'<0,\qquad (0,3):\ f'<0,\qquad (3,\infty):\ f'>0`),
        p('x = 0’da (− → −) işaret değişmediğinden ekstremum yoktur; x = 3’te (− → +) geçişiyle f(3) = −27 yerel (ve mutlak) minimumdur.', R`\text{Yerel min: }(3,-27),\qquad f(3)=81-108=-27`)
      ],
      'f′(0) = 0 çıkan her noktayı işaret tablosuna bakmadan yerel ekstremum ilan etmek.'
    ),
    'Konkavlık ve gerçek büküm noktası': d(
      ['Birinci türev eğri eğiminin yönünü, ikinci türev f″ ise eğimin nasıl büküldüğünü söyler: f″ > 0 ise teğetler grafiğin altında kalır (yukarı konkav / çukur), f″ < 0 ise teğetler grafiğin üstündedir (aşağı konkav / kubbe).', 'Büküm (enfleksiyon) noktası olması için iki şart birlikte gerekir: fonksiyon o noktada sürekli olmalı ve f″ işareti noktadan geçerken değişmelidir.'],
      'Konkavlık aralıklarını ve büküm (enfleksiyon) noktalarını bulurken.',
      ['f″ > 0 ⇒ yukarı konkav (konveks, ∪);  f″ < 0 ⇒ aşağı konkav (∩).', 'Büküm noktası şartları: c ∈ D_f (sürekli) VE f″ işareti c’de değişir.', 'f″(c) = 0 olması tek başına büküm için yeterli değildir (ör. f(x) = x⁴).'],
      'f(x) = 3x⁵ − 5x⁴ fonksiyonunun konkavlık aralıklarını ve büküm noktalarını bul.',
      [
        p('Birinci ve ikinci türevleri alıp f″(x)’i çarpanlarına ayır.', R`f'(x)=15x^4-20x^3,\qquad f''(x)=60x^3-60x^2=60x^2(x-1)`),
        p('f″ = 0 adayları x = 0 ve x = 1 için işaret tablosunu incele (60x² ≥ 0).', R`(-\infty,0):\ f''<0,\qquad (0,1):\ f''<0,\qquad (1,\infty):\ f''>0`),
        p('x = 0’da işaret değişmediğinden büküm değildir; x = 1’de (− → +) geçişi olduğundan tek büküm noktası (1, f(1)) = (1, −2)’dir.', R`\text{Büküm noktası: }(1,-2)`)
      ],
      'f″(c) = 0 denkleminin her kökünü büküm noktası diye yazmak veya tanım dışı x = a’yı büküm saymak.'
    ),
    'Yerel ekstremum için ikinci türev testi': d(
      ['Kritik bir c noktasında f′(c) = 0 olduğunda teğet yataydır. Eğer orada eğri yukarı bükülüyorsa (f″(c) > 0) nokta çukur dibindedir (yerel min); aşağı bükülüyorsa (f″(c) < 0) tepe üstündedir (yerel maks).', 'Ancak f″(c) = 0 çıktığında bu test tamamen sessiz kalır; karar vermek için mutlaka birinci türev işaret testine geri dönülmelidir.'],
      'Polinom veya trigonometrik türevlerde hızlıca yerel min/maks sınıflandırması yaparken.',
      ['f′(c) = 0 ve f″(c) > 0 ⇒ yerel minimum.', 'f′(c) = 0 ve f″(c) < 0 ⇒ yerel maksimum.', 'f″(c) = 0 ⇒ TEST KARARSIZ (1. türev işaret tablosuna dön!).'],
      'f(x) = x³ − 12x + 5 kritik noktalarını ikinci türev testiyle sınıflandır.',
      [
        p('Birinci türevi sıfırlayarak durağan kritik noktaları bul ve ikinci türevi al.', R`f'(x)=3x^2-12=3(x-2)(x+2)=0\ \Rightarrow\ x=\pm 2,\qquad f''(x)=6x`),
        p('Her iki kritik noktada f″ işaretini değerlendir.', R`f''(-2)=-12<0\ (\text{yerel maks}),\qquad f''(2)=12>0\ (\text{yerel min})`),
        p('Koordinatları özgün f(x) içinde hesapla: (−2, 21) yerel maksimum, (2, −11) yerel minimumdur.', R`f(-2)=-8+24+5=21,\qquad f(2)=8-24+5=-11`)
      ],
      'f″(c) = 0 çıkınca “ekstremum yoktur” demek (ör. −x⁴’ün x = 0’da maksimumu vardır!).'
    ),
    'Düşey, yatay ve eğik asimptotlar': d(
      ['Asimptot, grafiğin sonsuza doğru yaklaşarak teğetleştiği yardımcı doğrudur. Düşey asimptot x = a paydanın sadeleşmeyen sıfırlarında veya ln x’in 0⁺ ucunda ortaya çıkar.', 'Yatay asimptot (m = 0) ile eğik asimptot (m ≠ 0) aynı sonsuz ucunda aynı anda bulunamaz; çünkü x → +∞ için f(x) bir sabit y = L’ye gidiyorsa f(x)/x → 0 olur.'],
      'Rasyonel, köklü veya üstel/logaritmik bir eğrinin tüm asimptotlarını bulurken.',
      ['Düşey: x = a (sağ veya sol limit ±∞; sadeleşmeyen payda kökü).', 'Yatay: y = L (x → +∞ veya x → −∞ için f(x) → L).', 'Eğik: y = mx + b (m = lim f(x)/x ≠ 0 ve b = lim [f(x) − mx] sonlu).'],
      'f(x) = (2x² + 3x + 5)/(x + 1) fonksiyonunun tüm asimptotlarını bul.',
      [
        p('Payda kökü x = −1’de pay 2 − 3 + 5 = 4 ≠ 0 olduğundan x = −1 düşey asimptottur.', R`\lim_{x\to -1^{\pm}}\frac{2x^2+3x+5}{x+1}=\pm\infty\ \Longrightarrow\ \text{DA: }x=-1`),
        p('Pay derecesi paydadan 1 fazla olduğundan polinom bölmesiyle eğik asimptotu çıkar.', R`f(x)=\frac{2x^2+3x+5}{x+1}=2x+1+\frac{4}{x+1}`),
        p('x → ±∞ iken kalan 4/(x + 1) → 0 olduğu için y = 2x + 1 eğik asimptottur (yatay asimptot yoktur).', R`\lim_{x\to\pm\infty}\bigl[f(x)-(2x+1)\bigr]=\lim_{x\to\pm\infty}\frac{4}{x+1}=0`)
      ],
      'Sağ (+∞) ve sol (−∞) uçlarını aynı sanıp √(x²+1) veya eˣ içeren fonksiyonlarda yalnız tek uçtaki asimptotu kontrol etmek.'
    ),
    'Eğri çiziminin bütünlüklü sırası': d(
      ['Tam eğri çizimi 8 düzenli adımdan oluşan bir mühendislik taslağı gibidir: önce oyun alanı (tanım kümesi) ve simetri belirlenir, sonra eksen kesişimleri ve asimptot çerçevesi çizilir.', 'Ardından f′ ve f″ işaret tabloları birleşik tabloda alt alta konur, kritik/büküm noktalarının gerçek y değerleri f(x)’ten hesaplanarak tüm parçalar pürüzsüz birleştirilir.'],
      'Final sınavlarının klasik “verilen fonksiyonun grafiğini tam analiz ederek çiziniz” sorularında.',
      ['1. İskelet: D_f, eksen kesimleri, tek/çift simetri ve tüm asimptotlar (DA/YA/EA).', '2. Eğim & ekstremum: f′ işaret tablosu ile artan/azalan aralıklar ve yerel uçlar.', '3. Bükülme & koordinatlar: f″ tablosu ile konkavlık, büküm ve özgün f(x) değerleri.'],
      'f(x) = ln(x² + 1) fonksiyonunun tam grafik analiz adımlarını özetle.',
      [
        p('İskelet: x² + 1 ≥ 1 > 0 olduğundan D_f = ℝ; f(−x) = f(x) çift; kesim (0, 0); asimptot yok; x → ±∞ iken f(x) → +∞.', R`D_f=\mathbb{R},\quad f(-x)=f(x),\quad \lim_{x\to\pm\infty}\ln(x^2+1)=+\infty`),
        p('Birinci türev f′(x) = 2x/(x² + 1): x < 0 için f′ < 0, x > 0 için f′ > 0 olduğundan (0, 0) mutlak minimumdur.', R`f'(x)=\frac{2x}{x^2+1}=0\ \Longleftrightarrow\ x=0\ \Longrightarrow\ \text{mutlak min }(0,0)`),
        p('İkinci türev f″(x) = 2(1 − x²)/(x² + 1)²: (−1, 1)’de yukarı konkav, |x| > 1’de aşağı konkavdır; (±1, ln 2) iki büküm noktasıdır.', R`f''(x)=\frac{2(1-x^2)}{(x^2+1)^2}=0\ \Longleftrightarrow\ x=\pm 1\ \Longrightarrow\ \text{büküm }(\pm 1,\ln 2)`)
      ],
      'Kritik ve büküm noktalarını tablodan alıp y koordinatlarını f(x) yerine yanlışlıkla f′ veya f″ içinde hesaplamak.'
    ),
    'Eğik asimptotla grafiğin konumunu bulma': d(
      ['Polinom bölmesiyle elde edilen f(x) = mx + b + R(x) ayrışımında R(x) → 0 kalan kesri grafiğin eğik asimptota göre ne tarafta olduğunu açıkça söyler: R(x) > 0 ise grafik doğrunun üstünde, R(x) < 0 ise altındadır.', 'Ayrıca R(x) = 0 denkleminin çözümü varsa grafik o noktada kendi eğik (veya yatay) asimptotunu keser ve diğer tarafa geçer.'],
      'Eğik asimptotla birlikte grafiğin doğruyu kesip kesmediği veya üstte/altta olma durumu sorulduğunda.',
      ['f(x) − (mx + b) = R(x) > 0 ⇒ grafik eğik asimptotun üstündedir.', 'f(x) − (mx + b) = R(x) < 0 ⇒ grafik eğik asimptotun altındadır.', 'R(x) = 0 kökü varsa grafik asimptotunu o x noktasında keser.'],
      'f(x) = (x³ + 1)/x² eğrisinin eğik asimptotunu ve grafiğin doğruya göre konumunu incele.',
      [
        p('Kesri terim terim bölerek f(x) = mx + b + R(x) biçimine getir (x ≠ 0, x = 0 düşey asimptot).', R`f(x)=\frac{x^3+1}{x^2}=x+\frac{1}{x^2}`),
        p('Kalan R(x) = 1/x² terimi x → ±∞ için 0’a gittiğinden y = x eğik asimptottur.', R`\lim_{x\to\pm\infty}\bigl(f(x)-x\bigr)=\lim_{x\to\pm\infty}\frac{1}{x^2}=0\ \Longrightarrow\ \text{EA: }y=x`),
        p('Konum testi: tüm x ≠ 0 için f(x) − x = 1/x² > 0 (asla 0 olmaz) olduğundan grafiğin hem sağ hem sol dalı y = x doğrusunun daima üstündedir ve doğruyu kesmez.', R`f(x)-x=\frac{1}{x^2}>0\quad (\forall x\ne 0)`)
      ],
      '“Grafik asimptotu asla kesmez” yanılgısına kapılıp R(x) = 0 köklerini kontrol etmemek.'
    )
  };

  for (const m of content.modules) {
    if (intros[m.id]) m.learningIntro = intros[m.id];
    for (const s of m.sections) {
      if (!details[s.title]) throw new Error('MAT1 ayrıntı eksik: ' + s.title);
      if (guides[s.title]) s.guide = guides[s.title];
      s.deepDive = details[s.title];
    }
  }
})();
