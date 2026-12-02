/* MAT1001: Tüm 10 modül için öğrenme girişi; 69 alt konunun tamamı için 4 adımlı formüllü çalışma rehberi, ayrıntılı kavram açıklaması ve ara işlemli örnek. */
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

  /* Her MAT1001 alt konusu için formüllü, konuya özgü adım adım çalışma rehberleri */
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
    ),
    'Sayı kümeleri ve aralık okuma': g(
      'Bir eşitsizlik ya da koşul listesini sayı doğrusuna çizip doğru aralık gösterimine çevirmek.',
      [
        gs('Her koşulu ayrı ayrı sayı doğrusuna yerleştir', 'Her eşitsizliğin uç noktasını işaretle; ≤ ve ≥ için dolu nokta (köşeli ayraç), < ve > için boş nokta (parantez) kullan.', R`-2\le x<3\ \Longleftrightarrow\ x\in[-2,3)`),
        gs('Bağlacı küme işlemine çevir', '“ve” ortak bölgeyi, “veya” iki bölgenin hepsini ister. Önce her parçayı yaz, sonra işlemi uygula.', R`\text{ve}\ \to\ A\cap B,\qquad \text{veya}\ \to\ A\cup B`),
        gs('Dışlanan noktaları çıkar', 'Payda sıfır olması ya da x ≠ c gibi koşullar aralığı iki parçaya böler; çıkan nokta her iki tarafta da parantez alır.', R`[0,5]\setminus\{2\}=[0,2)\cup(2,5]`),
        gs('Sonucu uç noktalarla test et', 'Her uç noktayı ve her bölgeden bir iç noktayı orijinal koşullara koyarak dâhil/hariç kararını doğrula.', R`x=c\ \text{koşulu sağlıyorsa}\ [\ \text{veya}\ ]\ ,\ \text{sağlamıyorsa}\ (\ \text{veya}\ )`)
      ],
      {
        question: 'x² < 4 veya x ≥ 3 koşulunu aralık gösterimiyle yaz.',
        answer: 'x² < 4 ⇔ −2 < x < 2 olduğundan iki parça (−2,2) ve [3,∞) olur; “veya” birleşim istediği için çözüm (−2,2) ∪ [3,∞).',
        latex: R`\{x:x^2<4\}\cup\{x:x\ge 3\}=(-2,2)\cup[3,\infty)`
      }
    ),
    'Mutlak değer bir uzaklıktır': g(
      'Tek ve çok mutlak değerli denklem/eşitsizlikleri uzaklık yorumu ve bölge bölge açma yöntemiyle çözmek.',
      [
        gs('İfadeyi |x − a| biçimine getir', 'Katsayıyı mutlak değer dışına çıkar: |kx − m| = |k|·|x − m/k|. Böylece merkez ve yarıçap görünür.', R`|2x+6|=2\,|x-(-3)|`),
        gs('Küçük mü büyük mü, karar ver', '“< r” içeriyi (tek aralık), “> r” dışarıyı (iki ayrı parça) verir. r < 0 ise |u| < r çözümsüz, |u| > r her x için doğrudur.', R`|u|<r\iff -r<u<r,\qquad |u|>r\iff u<-r\ \text{veya}\ u>r`),
        gs('Birden çok mutlak değerde kritik noktaları bul', 'Her mutlak değerin içini sıfır yapan x değerleri sayı doğrusunu bölgelere ayırır; her bölgede içlerin işareti sabittir.', R`|x-1|+|x+2|:\quad x=-2,\ x=1\ \text{kritik}`),
        gs('Bölge bölge aç ve kesiştir', 'Her bölgede mutlak değerleri işaretine göre aç, çıkan çözümü o bölgeyle kesiştir, sonra tüm parçaları birleştir.', R`\text{ÇK}=\bigcup_{\text{bölgeler}}\big(\text{bölge}\cap\text{bölgedeki çözüm}\big)`)
      ],
      {
        question: '|2x − 3| ≥ 5 eşitsizliğini çöz.',
        answer: '2x − 3 ≥ 5 ⇒ x ≥ 4 veya 2x − 3 ≤ −5 ⇒ x ≤ −1. Çözüm (−∞,−1] ∪ [4,∞).',
        latex: R`|2x-3|\ge 5\iff x\le -1\ \text{veya}\ x\ge 4`
      }
    ),
    'Kompleks sayılarda işlem ve eşlenik': g(
      'Kompleks sayılarla dört işlemi yapıp sonucu a + bi standart biçiminde yazmak ve basit kompleks denklemleri çözmek.',
      [
        gs('i’nin kuvvetlerini 4’e göre indir', 'Üssü 4’e böl; yalnız kalan önemlidir.', R`i^{27}=i^{4\cdot 6+3}=i^3=-i`),
        gs('Çarpımı dağıt, i² yerine −1 koy', 'Her terimi çarp, i²’leri −1 yap, reel ve sanal terimleri ayrı topla.', R`(a+bi)(c+di)=(ac-bd)+(ad+bc)i`),
        gs('Bölmede paydanın eşleniğini kullan', 'Pay ve paydayı w̄ ile çarp; payda |w|² reel sayısı olur.', R`\frac{3+2i}{1-i}=\frac{(3+2i)(1+i)}{(1-i)(1+i)}=\frac{1+5i}{2}`),
        gs('Denklemde z = x + iy yaz ve kısımları eşitle', 'z̄ veya |z| içeren denklemlerde bilinmeyeni iki reel sayıya ayır; reel kısımlar ve sanal kısımlar ayrı ayrı eşit olmalıdır.', R`a+bi=c+di\iff a=c\ \text{ve}\ b=d`)
      ],
      {
        question: 'z + 2z̄ = 6 − i denklemini sağlayan z’yi bul.',
        answer: 'z = x + iy için x + iy + 2x − 2iy = 3x − iy = 6 − i; 3x = 6 ve −y = −1 olduğundan z = 2 + i.',
        latex: R`3x-iy=6-i\ \Rightarrow\ x=2,\ y=1\ \Rightarrow\ z=2+i`
      }
    ),
    'Modül, argüman ve kutupsal gösterim': g(
      'Bir kompleks sayıyı kutupsal biçime çevirip çarpım, bölüm ve kuvvetleri modül–argüman kurallarıyla hesaplamak.',
      [
        gs('Modülü hesapla', 'r = √(a² + b²) her zaman pozitif bir uzaklıktır.', R`z=-\sqrt3-i:\quad r=\sqrt{3+1}=2`),
        gs('Bölgeyi belirle, sonra açıyı düzelt', 'Önce |b|/|a| ile referans açıyı bul, sonra noktanın bölgesine göre θ’yı yerleştir.', R`\text{III. bölge},\ \alpha=\tfrac{\pi}{6}\ \Rightarrow\ \theta=-\pi+\tfrac{\pi}{6}=-\tfrac{5\pi}{6}`),
        gs('Çarpım ve bölümde açıları topla/çıkar', 'Kutupsal biçimde çarpma döndürme ve büyütmedir.', R`\frac{z_1}{z_2}=\frac{r_1}{r_2}\big[\cos(\theta_1-\theta_2)+i\sin(\theta_1-\theta_2)\big]`),
        gs('Kuvvette De Moivre uygula ve açıyı sadeleştir', 'nθ açısından 2π katlarını at, sonra cos ve sin değerlerini yerine yazıp a + bi biçimine dön.', R`(r\,\mathrm{cis}\,\theta)^n=r^n\,\mathrm{cis}(n\theta),\qquad \mathrm{cis}\,\theta=\cos\theta+i\sin\theta`)
      ],
      {
        question: '(1 + i√3)⁶ ifadesini hesapla.',
        answer: 'r = 2, θ = π/3. De Moivre ile 2⁶[cos 2π + i sin 2π] = 64.',
        latex: R`(1+i\sqrt3)^6=2^6\left(\cos 2\pi+i\sin 2\pi\right)=64`
      }
    ),
    'Kompleks sayının n. kökleri ve Euler gösterimi': g(
      'wⁿ = z biçimindeki denklemlerin bütün köklerini Euler gösterimiyle bulup düzlemde yerleştirmek.',
      [
        gs('z’yi r·e^(iθ) biçimine çevir', 'Modül ve argümanı bölge kontrolüyle bul.', R`-8=8\,e^{i\pi},\qquad i=1\cdot e^{i\pi/2}`),
        gs('Modülün reel n. kökünü al', 'Tüm köklerin modülü aynıdır; kökler bu yarıçaplı çember üzerindedir.', R`|w_k|=\sqrt[n]{r}`),
        gs('Açıları 2kπ ekleyerek n’e böl', 'k = 0’dan n − 1’e kadar say; ardışık kökler arasında 2π/n açı vardır.', R`\varphi_k=\frac{\theta+2k\pi}{n},\qquad \varphi_{k+1}-\varphi_k=\frac{2\pi}{n}`),
        gs('Kökleri a + bi biçimine çevir ve kontrol et', 'cos ve sin değerlerini yaz; köklerin toplamının sıfır olması (n ≥ 2) hızlı bir kontroldür.', R`\sum_{k=0}^{n-1}w_k=0\quad(n\ge 2)`)
      ],
      {
        question: 'w² = i denkleminin köklerini bul.',
        answer: 'i = e^(iπ/2). Kökler e^(iπ/4) = (√2/2)(1 + i) ve e^(i5π/4) = −(√2/2)(1 + i).',
        latex: R`w=\pm\frac{\sqrt2}{2}(1+i)`
      }
    ),
    'Tamlık aksiyomu, supremum ve infimum': g(
      'Verilen bir kümenin supremum ve infimumunu bulup ε-ölçütüyle gerekçelendirmek, maksimum/minimum ile ayırmak.',
      [
        gs('Kümenin ilk birkaç elemanını yaz ve davranışını gör', 'Elemanlar artıyor mu, azalıyor mu, salınıyor mu? Hangi değere yaklaşıyorlar?', R`A=\left\{1-\tfrac1n\right\}=\left\{0,\tfrac12,\tfrac23,\tfrac34,\dots\right\}`),
        gs('Aday üst ve alt sınırı belirle', 'Tüm elemanların altında/üstünde kalan en sıkı sayıları seç.', R`0\le 1-\tfrac1n<1\quad\forall n\ge1`),
        gs('Supremum için ε-ölçütünü doğrula', 'Adayın biraz altındaki her sayıyı geçen bir eleman bulunmalıdır; Arşimet özelliği n’i seçmeyi sağlar.', R`\varepsilon>0\ \Rightarrow\ n>\tfrac1\varepsilon\ \text{seç}\ \Rightarrow\ 1-\tfrac1n>1-\varepsilon`),
        gs('Maksimum/minimum var mı, karar ver', 'Supremum kümedeyse maksimumdur; değilse maksimum yoktur. Aynısı infimum ve minimum için geçerlidir.', R`\sup A\in A\iff \max A=\sup A`)
      ],
      {
        question: 'A = {(−1)ⁿ + 1/n : n ∈ ℕ⁺} kümesinin sup ve inf değerlerini bul.',
        answer: 'Çift n için 1 + 1/n en büyük n = 2’de 3/2 olur: sup = max = 3/2. Tek n için −1 + 1/n değerleri −1’e yaklaşır ama ulaşmaz: inf = −1, minimum yoktur.',
        latex: R`\sup A=\max A=\tfrac32,\qquad \inf A=-1\notin A`
      }
    ),
    'Dizi: doğal sayı girdili fonksiyon': g(
      'Açık ya da özyinelemeli verilen bir dizinin terimlerini doğru üretmek, örüntüden genel terim tahmin edip doğrulamak.',
      [
        gs('İndis aralığını ve başlangıcı oku', 'n = 0’dan mı, n = 1’den mi başlıyor? Paydanın veya kökün tanımsız olduğu indis var mı?', R`a_n=\frac{1}{n-2}\ \Rightarrow\ n\ge 3\ \text{olmalı}`),
        gs('İlk terimleri sırayla üret', 'Özyinelemede her adımda yalnız bir önceki terimi kullan; aₙ yerine n yazma.', R`a_1=1,\ a_{n+1}=\frac{a_n+2}{2}:\quad a_2=\tfrac32,\ a_3=\tfrac74,\ a_4=\tfrac{15}{8}`),
        gs('Örüntüden genel terim tahmin et', 'Ardışık farklara ve oranlara bak; payda veya pay hangi kuvvetle büyüyor?', R`a_n=2-\frac{1}{2^{\,n-1}}\quad(\text{tahmin})`),
        gs('Tahmini tümevarımla doğrula', 'Tahmin n = 1 için doğru mu? aₙ için doğruysa aₙ₊₁ için de doğru mu?', R`\frac{a_n+2}{2}=\frac{4-2^{1-n}}{2}=2-\frac{1}{2^{\,n}}=a_{n+1}\ \checkmark`)
      ],
      {
        question: 'aₙ = (−1)ⁿ·n/(n + 1) dizisinin ilk üç terimini yaz.',
        answer: 'n = 1: −1/2, n = 2: 2/3, n = 3: −3/4. İşaret tek indislerde eksi, çift indislerde artıdır.',
        latex: R`a_1=-\tfrac12,\quad a_2=\tfrac23,\quad a_3=-\tfrac34`
      }
    ),
    'Monotonluk: ardışık fark veya oran': g(
      'Dizinin yapısına göre fark, oran veya türev testini seçip monotonluğu tüm n için kanıtlamak.',
      [
        gs('Terim yapısına bak ve testi seç', 'Kesirli polinom → fark veya türev; faktöriyel, üstel, çarpım → oran (terimler pozitifse).', R`\frac{n}{n+1}\to\text{fark},\qquad \frac{2^n}{n!}\to\text{oran},\qquad \frac{\ln n}{n}\to\text{türev}`),
        gs('Fark testinde ortak paydada sadeleştir', 'Paydanın işareti belliyse yalnız payın işaretine bakmak yeter.', R`\frac{n+1}{n+2}-\frac{n}{n+1}=\frac{(n+1)^2-n(n+2)}{(n+1)(n+2)}=\frac{1}{(n+1)(n+2)}>0`),
        gs('Oran testinde 1 ile karşılaştır', 'Önce bütün terimlerin pozitif olduğunu yaz, sonra oranı sadeleştir.', R`a_n=\frac{2^n}{n!}>0,\qquad \frac{a_{n+1}}{a_n}=\frac{2}{n+1}\le 1\ (n\ge1)`),
        gs('Türev testinde x ≥ 1 için işaret incele', 'f′ bir noktadan sonra işaret değiştirmiyorsa dizi o indisten sonra monotondur.', R`f(x)=\frac{x}{x^2+1},\quad f'(x)=\frac{1-x^2}{(x^2+1)^2}\le 0\ (x\ge1)`)
      ],
      {
        question: 'aₙ = n/(n² + 4) dizisi baştan monoton mudur?',
        answer: 'f′(x) = (4 − x²)/(x² + 4)² işareti x = 2’de değişir. a₁ = 1/5 < a₂ = 1/4 > a₃ = 3/13: dizi önce artar, n ≥ 2’den sonra azalır. Baştan monoton değildir ama sonunda monotondur.',
        latex: R`f'(x)=\frac{4-x^2}{(x^2+4)^2}<0\quad(x>2)`
      }
    ),
    'Limit ve yakınsaklığın anlamı': g(
      'Bir dizinin limitini ε–N tanımıyla kanıtlamak ve ıraksak dizileri alt diziler yardımıyla tanımak.',
      [
        gs('Aday limiti bul', 'En büyük kuvvete bölerek veya bilinen limitlerle L’yi tahmin et.', R`\frac{3n+1}{n+2}=\frac{3+1/n}{1+2/n}\to 3`),
        gs('Hatayı |aₙ − L| olarak sadeleştir', 'Ortak paydada topla; sonuç genellikle sabit/(n + c) biçimine iner.', R`\left|\frac{3n+1}{n+2}-3\right|=\frac{5}{n+2}`),
        gs('Hata < ε eşitsizliğini n için çöz', 'Bulunan sınırdan büyük ilk tam sayı N olur; daha büyük bir N seçmek de doğrudur.', R`\frac{5}{n+2}<\varepsilon\iff n>\frac5\varepsilon-2`),
        gs('Iraksaklık şüphesinde iki alt dizi seç', 'Çift ve tek indisler farklı limitlere gidiyorsa dizi ıraksaktır.', R`a_{2k}\to L_1,\ a_{2k+1}\to L_2,\ L_1\ne L_2\ \Rightarrow\ (a_n)\ \text{ıraksak}`)
      ],
      {
        question: 'aₙ = (−1)ⁿ(1 + 1/n) dizisi yakınsak mıdır?',
        answer: 'Çift indisli alt dizi 1 + 1/(2k) → 1, tek indisli alt dizi −(1 + 1/(2k + 1)) → −1. İki farklı alt dizi limiti olduğundan dizi ıraksaktır (ama sınırlıdır).',
        latex: R`a_{2k}\to 1,\qquad a_{2k+1}\to -1`
      }
    ),
    'Sınırlı monoton diziler ve limit hesabı': g(
      'Özyinelemeli bir dizinin yakınsadığını sınırlılık + monotonlukla kanıtlayıp limitini bulmak; açık formüllerde derece karşılaştırması yapmak.',
      [
        gs('Sınırı tümevarımla kanıtla', 'Bir üst sınır tahmin et (genellikle limit adayı) ve aₙ < M ⇒ aₙ₊₁ < M adımını göster.', R`a_n<2\ \Rightarrow\ a_{n+1}=\sqrt{2+a_n}<\sqrt{4}=2`),
        gs('Monotonluğu kanıtla', 'aₙ₊₁ − aₙ’nin (ya da aₙ₊₁² − aₙ²’nin) işaretini sınır bilgisiyle belirle.', R`a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(1+a_n)>0`),
        gs('Limit denklemini kur ve uygun kökü seç', 'Limit var olduğu için aₙ → L ve aₙ₊₁ → L. Sınırlarla uyumsuz kökleri ele.', R`L=\sqrt{2+L}\ \Rightarrow\ L^2-L-2=0\ \Rightarrow\ L\in\{2,-1\}`),
        gs('Açık formülde derece kuralını uygula', 'Paydadaki en büyük kuvvete bölerek baş katsayıları karşılaştır.', R`\frac{3n^2-n}{5n^2+2}=\frac{3-1/n}{5+2/n^2}\to\frac35`)
      ],
      {
        question: 'lim (2n³ + 1)/(n² + n) ve lim (n + 1)/(n² + 3) nedir?',
        answer: 'İlkinde payın derecesi (3) paydanınkinden (2) büyük ve baş katsayılar pozitif: limit +∞. İkincisinde payın derecesi küçük: limit 0.',
        latex: R`\frac{2n^3+1}{n^2+n}\to+\infty,\qquad \frac{n+1}{n^2+3}\to 0`
      }
    ),
    'Tanım kümesi ve görüntü kümesi': g(
      'Bir fonksiyonun tanım kümesini kısıtların kesişimiyle, görüntü kümesini y için çözme veya ekstremum bilgisiyle bulmak.',
      [
        gs('Kısıt üreten her parçayı listele', 'Payda, çift kök, logaritma, tan gibi tanımsızlık noktası olan her ifadeyi ayrı ayrı yaz.', R`f(x)=\frac{\sqrt{x-1}}{x-3}:\quad x-1\ge0,\ \ x-3\ne0`),
        gs('Koşulları çöz ve kesiştir', 'Her koşulu aralığa çevir; hepsi aynı anda sağlanmalıdır.', R`[1,\infty)\cap(\mathbb{R}\setminus\{3\})=[1,3)\cup(3,\infty)`),
        gs('Görüntü için y = f(x)’i x için çöz', 'Hangi y değerleri için tanım kümesinde bir x bulunduğuna bak.', R`y=\frac{2x+1}{x-1}\Rightarrow x=\frac{y+1}{y-2}\ \Rightarrow\ R_f=\mathbb{R}\setminus\{2\}`),
        gs('Kısıtlı aralıkta uç ve tepe değerlerini karşılaştır', 'Tam kareye tamamla veya monotonluğa bak; en küçük ve en büyük değeri bul.', R`x^2-4x+5=(x-2)^2+1`)
      ],
      {
        question: 'f(x) = x² − 4x + 5 fonksiyonunun [0, 3] aralığındaki görüntü kümesi nedir?',
        answer: 'f(x) = (x − 2)² + 1. En küçük değer x = 2’de 1’dir. Uçlarda f(0) = 5, f(3) = 2; en büyüğü 5. Görüntü kümesi [1, 5].',
        latex: R`f([0,3])=[\,f(2),\,f(0)\,]=[1,5]`
      }
    ),
    'İşlemler, bileşke ve ters fonksiyon': g(
      'Bileşkenin formülünü ve tanım kümesini doğru kurmak; bire bir fonksiyonun tersini bulup doğrulamak.',
      [
        gs('Bileşkede içten dışa yaz', 'Önce g(x)’i hesapla, sonra bu ifadeyi f’nin değişkeninin yerine koy.', R`f(x)=\sqrt x,\ g(x)=\frac{1}{x-1}:\quad (f\circ g)(x)=\sqrt{\frac{1}{x-1}}`),
        gs('Bileşkenin tanım kümesini iki koşulla bul', 'x ∈ D_g ve g(x) ∈ D_f. Sadeleşmiş formüle bakarak karar verme.', R`x\ne1\ \text{ve}\ \frac{1}{x-1}\ge0\ \Rightarrow\ D_{f\circ g}=(1,\infty)`),
        gs('Ters için önce bire birliği kontrol et', 'f(a) = f(b) ⇒ a = b mi? Ya da yatay doğru testi. Değilse tanım kümesini kısıtla.', R`f(x)=x^2\ \text{ℝ’de bire bir değil};\ \ [0,\infty)\ \text{üzerinde bire bir}`),
        gs('x’i yalnız bırak, değişken adını değiştir, doğrula', 'Sonucu f(f⁻¹(x)) = x ile kontrol et; f⁻¹’in tanım kümesi f’nin görüntü kümesidir.', R`y=2x+3\Rightarrow x=\frac{y-3}{2}\Rightarrow f^{-1}(x)=\frac{x-3}{2}`)
      ],
      {
        question: 'f(x) = √x ve g(x) = 1/(x − 1) için g∘f’nin formülü ve tanım kümesi nedir?',
        answer: '(g∘f)(x) = 1/(√x − 1). x ≥ 0 (√x için) ve √x ≠ 1, yani x ≠ 1. Tanım kümesi [0, 1) ∪ (1, ∞). f∘g’nin tanım kümesi (1, ∞) idi; ikisi farklıdır.',
        latex: R`(g\circ f)(x)=\frac{1}{\sqrt x-1},\qquad D=[0,1)\cup(1,\infty)`
      }
    ),
    'Simetri ve grafik dönüşümleri': g(
      'Bir fonksiyonun tek/çift olduğunu test etmek ve temel grafikten öteleme–yansıma ile yeni grafiği kurmak.',
      [
        gs('Tanım kümesinin simetrik olduğunu kontrol et', 'D_f simetrik değilse fonksiyon ne tek ne çifttir; teste gerek kalmaz.', R`x\in D_f\Rightarrow -x\in D_f\ \ \text{olmalı}`),
        gs('f(−x)’i hesapla ve f(x), −f(x) ile karşılaştır', 'Her x yerine −x yaz ve sadeleştir.', R`f(x)=x\sin x:\ f(-x)=(-x)\sin(-x)=x\sin x=f(x)\ \Rightarrow\ \text{çift}`),
        gs('Temel grafiği ve dönüşüm sırasını belirle', 'Önce yatay öteleme, sonra yansıma, en son düşey öteleme sırasıyla ilerle.', R`y=-|x-2|+3:\ |x|\ \xrightarrow{\text{sağa }2}\ |x-2|\ \xrightarrow{\text{yansıma}}\ -|x-2|\ \xrightarrow{\text{yukarı }3}`),
        gs('Özel noktaları izleyerek kontrol et', 'Tepe/köşe ve eksen kesişimlerini hesapla; grafik bunlardan geçmelidir.', R`\text{köşe } (0,0)\mapsto(2,0)\mapsto(2,0)\mapsto(2,3)`)
      ],
      {
        question: 'g(x) = x² + x fonksiyonu tek mi, çift mi?',
        answer: 'g(−x) = x² − x. Bu ne g(x)’e ne −g(x) = −x² − x’e eşittir; fonksiyon ne tek ne çifttir.',
        latex: R`g(-x)=x^2-x\ne g(x),\qquad g(-x)\ne -g(x)`
      }
    ),
    'Parçalı, rasyonel ve trigonometrik grafikler': g(
      'Parçalı fonksiyonları doğru parçadan hesaplamak ve sinüs/kosinüs grafiklerinin genlik, periyot ve kaymasını okumak.',
      [
        gs('Parçalı fonksiyonda önce koşulu seç', 'x’in hangi aralıkta olduğunu belirle, sınır noktasında eşitliği içeren koşulu kullan.', R`f(x)=\begin{cases}x^2,&x<1\\ 2x-1,&x\ge1\end{cases}:\ f(0)=0,\ f(1)=1,\ f(3)=5`),
        gs('Mutlak değeri parçalı yaz', 'İçin sıfır olduğu noktada fonksiyonu ikiye böl.', R`|x^2-4|=\begin{cases}x^2-4,&|x|\ge2\\ 4-x^2,&|x|<2\end{cases}`),
        gs('Trigonometrik ifadeyi standart biçime getir', 'B’yi parantez dışına alarak faz kaymasını görünür yap.', R`3\sin\!\left(2x-\tfrac{\pi}{2}\right)+1=3\sin\!\Big(2\big(x-\tfrac{\pi}{4}\big)\Big)+1`),
        gs('Genlik, periyot, kayma ve görüntüyü oku', 'Görüntü kümesi orta doğrunun genlik kadar altı ve üstüdür.', R`|A|=3,\quad T=\pi,\quad \text{sağa }\tfrac{\pi}{4},\quad R=[1-3,\,1+3]=[-2,4]`)
      ],
      {
        question: 'y = 2 cos(x/2) − 1 için genlik, periyot ve görüntü kümesi nedir?',
        answer: 'Genlik 2, periyot 2π/(1/2) = 4π, orta doğru y = −1; görüntü kümesi [−3, 1].',
        latex: R`T=\frac{2\pi}{1/2}=4\pi,\qquad R=[-1-2,\,-1+2]=[-3,1]`
      }
    ),
    'Polinom ve rasyonel fonksiyonlar': g(
      'Polinomun uç davranışını ve köklerdeki davranışını, rasyonel fonksiyonun delik–asimptot–kesişim noktalarını okuyup kaba grafiği kurmak.',
      [
        gs('Polinomda baş terimden uç davranışı oku', 'Derece ve baş katsayı işareti iki ucun yönünü verir.', R`p(x)=-x(x-2)^2(x+1)^3:\ \ \text{derece }6,\ a_6=-1\ \Rightarrow\ x\to\pm\infty:\ p\to-\infty`),
        gs('Her kökün katlılığını yaz', 'Tek katlı kökte işaret değişir (keser), çift katlıda değişmez (değer ve döner).', R`x=0\ (1,\ \text{keser}),\quad x=2\ (2,\ \text{değer}),\quad x=-1\ (3,\ \text{düzleşerek keser})`),
        gs('Rasyonel fonksiyonu çarpanlarına ayırıp sadeleştir', 'Önce tanım kümesini yaz, sonra ortak çarpanı sadeleştir.', R`\frac{x^2-1}{x^2-x-2}=\frac{(x-1)(x+1)}{(x-2)(x+1)}=\frac{x-1}{x-2}\quad(x\ne-1)`),
        gs('Delik, asimptot ve kesişimleri listele', 'Delik: sadeleşen kök (y değerini sadeleşmiş formülden bul). Asimptot: kalan payda kökü ve dereceler.', R`\text{delik }\big(-1,\tfrac23\big),\quad x=2\ \text{düşey},\quad y=1\ \text{yatay}`)
      ],
      {
        question: 'p(x) = (x − 1)²(x + 3) polinomunun uç davranışı ve köklerdeki davranışı nedir?',
        answer: 'Derece 3, baş katsayı 1: x → −∞ iken p → −∞, x → +∞ iken p → +∞. x = −3 tek katlı (ekseni keser), x = 1 çift katlı (eksene değip geri döner).',
        latex: R`p(x)\sim x^3,\qquad x=-3:\ \text{keser},\qquad x=1:\ \text{teğet}`
      }
    ),
    'Limit ile nokta değeri farklıdır': g(
      'Bir noktadaki limiti tek taraflı limitlerle incelemek ve f(a) değerinden ayırmak.',
      [
        gs('Önce yerine koymanın güvenli olup olmadığına bak', 'Fonksiyon a’da sürekli bir ifadeyle (polinom, paydası sıfır olmayan rasyonel) veriliyorsa limit f(a)’dır.', R`\lim_{x\to2}(x^2+3x)=4+6=10`),
        gs('Parçalı ya da mutlak değerli ise yönleri ayır', 'x → a⁻ için a’nın solundaki formülü, x → a⁺ için sağındaki formülü kullan.', R`\lim_{x\to1^-}f(x)=\lim_{x\to1^-}(x^2+1)=2`),
        gs('İki tek taraflı limiti karşılaştır', 'Eşitse ortak değer limittir; farklıysa ya da biri yoksa iki taraflı limit yoktur.', R`L^-=L^+=L\ \Rightarrow\ \lim_{x\to a}f(x)=L`),
        gs('f(a)’yı ayrıca hesapla ve limitle karıştırma', 'f(a) yalnız süreklilik sorusunda limitle karşılaştırılır.', R`\lim_{x\to a}f(x)=L\ \ \text{ve}\ \ f(a)\ne L\ \ \text{olabilir}`)
      ],
      {
        question: 'f(x) = (x² − 1)/|x − 1| için x → 1 limiti var mı?',
        answer: 'Pay (x − 1)(x + 1). x → 1⁺ iken |x − 1| = x − 1 ve ifade x + 1 → 2; x → 1⁻ iken |x − 1| = −(x − 1) ve ifade −(x + 1) → −2. Tek taraflı limitler farklı olduğundan limit yoktur.',
        latex: R`\lim_{x\to1^+}=2\ne-2=\lim_{x\to1^-}`
      }
    ),
    'Belirsizlikte cebirsel sadeleştirme': g(
      '0/0 belirsizliğini ifadenin türüne uygun cebirsel araçla gidermek.',
      [
        gs('Yerine koy ve türü belirle', '0/0 ise sadeleştir; c/0 (c ≠ 0) ise tek taraflı işaret incele; sayı çıkıyorsa cevap odur.', R`\frac{x^2-5x+6}{x-2}\Big|_{x=2}=\frac{0}{0}`),
        gs('Polinomlarda ortak çarpanı çıkar', 'a kökü olduğu için pay ve paydada (x − a) çarpanı mutlaka vardır.', R`\frac{(x-2)(x-3)}{x-2}=x-3\ \to\ -1`),
        gs('Köklü ifadede eşlenikle çarp', 'Kökün bulunduğu tarafı eşleniğiyle genişlet; kare farkı (x − a) çarpanını ortaya çıkarır.', R`\frac{\sqrt{x}-2}{x-4}\cdot\frac{\sqrt x+2}{\sqrt x+2}=\frac{1}{\sqrt x+2}\ \to\ \frac14`),
        gs('İç içe kesirde payda eşitle', 'Kesirleri tek kesre topla; çoğu zaman pay x − a’nın katı olur.', R`\frac{\frac{1}{x+2}-\frac12}{x}=\frac{-x}{2x(x+2)}=\frac{-1}{2(x+2)}`)
      ],
      {
        question: 'lim[x→0] [1/(x + 2) − 1/2]/x nedir?',
        answer: 'Payda eşitleyince pay (2 − (x + 2))/(2(x + 2)) = −x/(2(x + 2)) olur. x ile sadeleşir: −1/(2(x + 2)) → −1/4.',
        latex: R`\lim_{x\to0}\frac{-1}{2(x+2)}=-\frac14`
      }
    ),
    'Sıkıştırma ve temel trigonometrik limit': g(
      'Salınımlı ifadeleri sıkıştırma teoremiyle, trigonometrik 0/0 ifadelerini sin u/u kalıbıyla çözmek.',
      [
        gs('Sınırlı çarpanı ayır', 'sin, cos gibi −1 ile 1 arasında kalan çarpanı bul; diğer çarpan sıfıra gidiyor mu?', R`\left|x\sin\tfrac1x\right|\le|x|`),
        gs('Alt ve üst sınırı yazıp limitlerini al', 'İki sınır aynı L’ye gidiyorsa sonuç L’dir.', R`-|x|\le x\sin\tfrac1x\le|x|,\quad \pm|x|\to0\ \Rightarrow\ x\sin\tfrac1x\to0`),
        gs('Trigonometrik ifadede iç değişkeni eşleştir', 'Her sin(ax) için paydada ax oluşturacak şekilde çarp ve böl.', R`\frac{\sin 7x}{3x}=\frac73\cdot\frac{\sin7x}{7x}\ \to\ \frac73`),
        gs('tan ve cos’u sin cinsinden yaz', 'tan u = sin u/cos u; cos 0 = 1 olduğundan cos çarpanı limitte 1 olur.', R`\frac{\tan u}{u}=\frac{\sin u}{u}\cdot\frac{1}{\cos u}\ \to\ 1`)
      ],
      {
        question: 'lim[x→0] sin(3x)/tan(5x) nedir?',
        answer: 'sin(3x)/tan(5x) = [sin 3x/(3x)]·[5x/tan 5x]·(3/5). İlk iki çarpan 1’e gider; limit 3/5.',
        latex: R`\lim_{x\to0}\frac{\sin3x}{\tan5x}=\frac35`
      }
    ),
    'Epsilon–delta ile kesin tanım': g(
      'Doğrusal ve ikinci dereceden fonksiyonlar için verilen limiti ε–δ tanımıyla kanıtlamak.',
      [
        gs('Hatayı |x − a| cinsinden yaz', '|f(x) − L| ifadesini çarpanlarına ayır; içinden mutlaka |x − a| çıkmalıdır.', R`|x^2-9|=|x-3|\cdot|x+3|`),
        gs('Kalan çarpanı δ ≤ 1 ile sınırla', '|x − a| < 1 ise x bir aralıkta kalır; kalan çarpanın en büyük değerini bul.', R`|x-3|<1\Rightarrow 2<x<4\Rightarrow |x+3|<7`),
        gs('δ’yı iki koşulun küçüğü olarak seç', 'Hem δ ≤ 1 (sınır geçerli olsun) hem Kδ ≤ ε olmalı.', R`\delta=\min\!\Big(1,\ \frac{\varepsilon}{7}\Big)`),
        gs('Eşitsizlik zincirini yazarak kanıtı bitir', '0 < |x − a| < δ varsayımından başlayıp |f(x) − L| < ε’a ulaş.', R`|x^2-9|=|x-3||x+3|<\delta\cdot7\le\frac{\varepsilon}{7}\cdot7=\varepsilon`)
      ],
      {
        question: 'lim[x→1] (5 − 2x) = 3 için verilen ε’a karşılık δ ne olmalıdır?',
        answer: '|(5 − 2x) − 3| = |2 − 2x| = 2|x − 1|. Bunun ε’dan küçük olması için |x − 1| < ε/2 yeterlidir; δ = ε/2.',
        latex: R`|f(x)-3|=2|x-1|<2\delta=\varepsilon\ \ \text{için}\ \ \delta=\frac{\varepsilon}{2}`
      }
    ),
    'Sonsuz limit ve sonsuzda limit': g(
      'Sayı/0 durumunda tek taraflı işaret analizi yapmak ve sonsuzda limitleri baskın terimle hesaplamak.',
      [
        gs('Yerine koyunca sayı/0 çıkıyor mu bak', 'Pay sıfırdan farklı, payda sıfırsa sonuç sonsuzdur; yalnız işaret belirlenecektir.', R`\frac{x-3}{x^2-4}\Big|_{x=2}=\frac{-1}{0}`),
        gs('Paydanın sıfıra hangi yönden gittiğini bul', 'Paydayı çarpanlarına ayır; x = a’nın hemen sağında ve solunda her çarpanın işaretini yaz.', R`x\to2^+:\ (x-2)(x+2)\to0^+,\qquad x\to2^-:\ \to0^-`),
        gs('İşaretleri birleştir', 'Pay işareti ile payda işaretinin bölümü sonucu verir.', R`\frac{-1}{0^+}=-\infty,\qquad \frac{-1}{0^-}=+\infty`),
        gs('Sonsuzda en büyük kuvvete böl', 'Baskın terimi dışarı al; 1/xⁿ terimleri sıfıra gider.', R`\lim_{x\to\infty}\frac{5x^2-x}{2x^2+7}=\lim_{x\to\infty}\frac{5-1/x}{2+7/x^2}=\frac52`)
      ],
      {
        question: 'lim[x→1] 2x/(x − 1)² nedir?',
        answer: 'Pay 2’ye gider (pozitif). Payda (x − 1)² iki yönden de 0⁺’dır. Sonuç her iki yönden +∞; limit +∞ diye yazılır ve x = 1 düşey asimptottur.',
        latex: R`\lim_{x\to1}\frac{2x}{(x-1)^2}=\frac{2}{0^+}=+\infty`
      }
    ),
    'Sonsuzda rasyonel fonksiyonlar ve derece karşılaştırması': g(
      'Rasyonel fonksiyonların ±∞ limitlerini derece karşılaştırmasıyla bulmak ve işareti yaklaşma yönüne göre belirlemek.',
      [
        gs('Pay ve paydanın baş terimlerini yaz', 'Polinomları düzenle; terim sırası karışık verilmiş olabilir.', R`\frac{6x^2-x+1}{3-2x^2}:\quad \text{baş terimler } 6x^2\ \text{ve}\ -2x^2`),
        gs('Dereceleri karşılaştır', 'n < m, n = m veya n > m durumundan hangisi olduğuna karar ver.', R`n=m=2\ \Rightarrow\ \lim=\frac{6}{-2}=-3`),
        gs('n > m ise baskın oranı ve yönü incele', 'Oranı (aₙ/bₘ)xⁿ⁻ᵐ olarak yaz; x’in işaretini ve kuvvetin tek/çift olduğunu kullan.', R`\frac{1-4x^3}{x^2+x}\sim\frac{-4x^3}{x^2}=-4x\ \xrightarrow{x\to-\infty}\ +\infty`),
        gs('Sonucu asimptot diliyle yaz', 'Sonlu limit yatay asimptot verir; sonsuz limitte yatay asimptot yoktur.', R`\lim_{x\to\pm\infty}f(x)=L\ \Rightarrow\ y=L`)
      ],
      {
        question: 'lim[x→±∞] (6x² − x + 1)/(3 − 2x²) nedir?',
        answer: 'Dereceler eşit (2); baş katsayılar 6 ve −2. Limit iki yönde de −3’tür ve y = −3 yatay asimptottur.',
        latex: R`\lim_{x\to\pm\infty}\frac{6x^2-x+1}{3-2x^2}=\frac{6}{-2}=-3`
      }
    ),
    'Negatif sonsuzda kökten mutlak değer çıkarma': g(
      'Kök içeren ifadelerin x → −∞ limitlerini |x| = −x dönüşümüyle işaret hatası yapmadan hesaplamak.',
      [
        gs('Kök içinden en büyük çift kuvveti çıkar', 'x² ortak çarpanı dışarıya |x| olarak çıkar.', R`\sqrt{9x^2+1}=|x|\sqrt{9+\tfrac1{x^2}}`),
        gs('Yönü yaz ve |x|’i aç', 'x → −∞ iken x < 0 olduğundan |x| = −x.', R`x\to-\infty:\ \ |x|=-x\ \Rightarrow\ \sqrt{9x^2+1}=-x\sqrt{9+\tfrac1{x^2}}`),
        gs('Pay ve paydayı x ile böl', 'Artık her terimde x açıkça göründüğü için ortak x’i sadeleştir.', R`\frac{-x\sqrt{9+1/x^2}-x}{x(2+5/x)}=\frac{-\sqrt{9+1/x^2}-1}{2+5/x}`),
        gs('Küçük terimleri sıfıra götür', 'Kalan ifadede 1/x ve 1/x² terimleri sıfıra gider.', R`\to\frac{-3-1}{2}=-2`)
      ],
      {
        question: 'f(x) = √(x² + 1)/(x + 1) için x → +∞ ve x → −∞ limitleri nedir?',
        answer: 'Kökten |x| çık; ifade (|x|/x)·√(1 + 1/x²)/(1 + 1/x) olur. Sağda |x|/x = 1 ⇒ limit 1; solda |x|/x = −1 ⇒ limit −1. İki farklı yatay asimptot: y = 1 ve y = −1.',
        latex: R`\lim_{x\to+\infty}f(x)=1,\qquad \lim_{x\to-\infty}f(x)=-1`
      }
    ),
    'Sonsuzda köklü fark ve eşlenik': g(
      '∞ − ∞ biçimindeki köklü farkları eşlenikle bölüme çevirip limitini bulmak.',
      [
        gs('Baş terimlerin birbirini götürüp götürmediğine bak', 'Kök içindeki x² katsayısının karekökü diğer terimin katsayısına eşit değilse fark doğrudan ±∞’dur.', R`\sqrt{4x^2+x}-x\approx 2|x|-x\ \to\ \infty\ \ (x\to\infty)`),
        gs('Eşlenikle çarp ve böl', 'Fark √A − √B ise √A + √B ile genişlet; pay A − B olur.', R`\sqrt{x^2+3x}-\sqrt{x^2-x}=\frac{(x^2+3x)-(x^2-x)}{\sqrt{x^2+3x}+\sqrt{x^2-x}}=\frac{4x}{\sqrt{x^2+3x}+\sqrt{x^2-x}}`),
        gs('Payda köklerinden |x| çıkar', 'Yöne göre |x| = x veya |x| = −x yaz.', R`\sqrt{x^2+3x}+\sqrt{x^2-x}=x\Big(\sqrt{1+\tfrac3x}+\sqrt{1-\tfrac1x}\Big)\ \ (x>0)`),
        gs('Sadeleştir ve limiti al', 'x’ler sadeleşir; küçük terimler sıfıra gider.', R`\frac{4}{\sqrt{1+3/x}+\sqrt{1-1/x}}\ \to\ \frac42=2`)
      ],
      {
        question: 'lim[x→+∞] (√(x² + 3x) − √(x² − x)) nedir?',
        answer: 'Eşlenikle pay 4x olur. Payda x(√(1 + 3/x) + √(1 − 1/x)) ≈ 2x. Limit 4/2 = 2.',
        latex: R`\lim_{x\to\infty}\Big(\sqrt{x^2+3x}-\sqrt{x^2-x}\Big)=2`
      }
    ),
    'Sonsuzda sıkıştırma ve yatay asimptot': g(
      'Salınımlı terim içeren limitleri sonsuzda sıkıştırmayla bulmak ve yatay asimptotu yazmak.',
      [
        gs('Salınımlı terimi ve sınırını belirle', 'sin, cos, (−1)ⁿ gibi terimler −1 ile 1 arasındadır.', R`-1\le\cos x\le1\ \Rightarrow\ -e^{-x}\le e^{-x}\cos x\le e^{-x}`),
        gs('Sınırların limitini al', 'İki sınır aynı değere gidiyorsa aradaki ifade de gider.', R`\pm e^{-x}\to0\ \Rightarrow\ e^{-x}\cos x\to0`),
        gs('Kesirde önce baskın terime böl', 'Salınımlı terimler 1/x gibi çarpanlarla birlikte kalacak şekilde düzenle.', R`\frac{3x+2\sin x}{x+\cos x}=\frac{3+2\frac{\sin x}{x}}{1+\frac{\cos x}{x}}`),
        gs('Kalıntıları sıkıştırıp sonucu ve asimptotu yaz', 'sin x/x ve cos x/x sıfıra gider; sonlu limit yatay asimptottur.', R`\to\frac{3+0}{1+0}=3\ \Rightarrow\ y=3`)
      ],
      {
        question: 'lim[x→∞] ⌊x⌋/x nedir? (⌊x⌋: x’ten büyük olmayan en büyük tam sayı)',
        answer: 'x − 1 < ⌊x⌋ ≤ x olduğundan x > 0 için 1 − 1/x < ⌊x⌋/x ≤ 1. Alt sınır 1’e, üst sınır 1’e gider; limit 1.',
        latex: R`1-\frac1x<\frac{\lfloor x\rfloor}{x}\le1\ \Rightarrow\ \lim_{x\to\infty}\frac{\lfloor x\rfloor}{x}=1`
      }
    ),
    'Bir noktada ve aralıkta süreklilik': g(
      'Bir fonksiyonun hangi noktalarda ve aralıklarda sürekli olduğunu üç koşul ve sürekli fonksiyon kataloğuyla belirlemek.',
      [
        gs('Tanım kümesini bul', 'Süreklilik yalnız tanım kümesindeki noktalarda sorulabilir.', R`f(x)=\frac{\ln x}{x-2}:\quad D_f=(0,2)\cup(2,\infty)`),
        gs('Yapı taşlarının sürekli olduğunu söyle', 'Polinom, kök, ln, eˣ, sin, cos kendi tanım kümelerinde süreklidir; işlemler ve bileşke sürekliliği korur.', R`\ln x\ \text{ve}\ x-2\ \text{sürekli},\ x\ne2\ \Rightarrow\ f\ D_f\text{’de sürekli}`),
        gs('Şüpheli noktalarda üç koşulu tek tek denetle', 'Parçalı birleşme, sadeleşen payda kökü gibi noktalarda f(a), limit ve eşitliği ayrı yaz.', R`f(a)\overset{?}{=}\lim_{x\to a^-}f(x)\overset{?}{=}\lim_{x\to a^+}f(x)`),
        gs('Aralık uçlarında tek taraflı sürekliliğe bak', 'Kapalı aralık ucunda yalnız aralığın içinden gelen limit gerekir.', R`\sqrt{x}:\ \lim_{x\to0^+}\sqrt x=0=\sqrt0\ \Rightarrow\ [0,\infty)\text{’da sürekli}`)
      ],
      {
        question: 'f(x) = ln x/(x − 2) hangi aralıklarda süreklidir?',
        answer: 'ln x yalnız x > 0’da tanımlı, payda x = 2’de sıfır. Yapı taşları sürekli olduğundan f, (0, 2) ∪ (2, ∞) üzerinde süreklidir.',
        latex: R`f\in C\big((0,2)\cup(2,\infty)\big)`
      }
    ),
    'Süreksizlik çeşitleri': g(
      'Süreksizlik noktalarını bulup tek taraflı limitlerle türünü belirlemek ve giderilebilir olanı onarmak.',
      [
        gs('Aday noktaları listele', 'Payda sıfırları, parçalı birleşme noktaları, mutlak değer ve tamdeğer kırılma noktaları.', R`\frac{x^2-x}{x^2-1}:\quad x=1,\ x=-1\ \text{aday}`),
        gs('Her adayda tek taraflı limitleri hesapla', 'Önce sadeleştir; sonra sağ ve sol limitleri ayrı yaz.', R`\frac{x(x-1)}{(x-1)(x+1)}=\frac{x}{x+1}\quad(x\ne1)`),
        gs('Limitlere göre türü adlandır', 'Sonlu ve eşit → giderilebilir; sonlu ama farklı → sıçrama; sonsuz → sonsuz; yerleşmiyor → salınımlı.', R`x=1:\ \lim=\tfrac12\ \Rightarrow\ \text{giderilebilir};\qquad x=-1:\ \pm\infty\ \Rightarrow\ \text{sonsuz}`),
        gs('Giderilebilir ise onar', 'f(a) değerini limit olarak yeniden tanımla.', R`\tilde f(1)=\tfrac12\ \Rightarrow\ \tilde f\ \text{1’de sürekli}`)
      ],
      {
        question: 'f(x) = ⌊x⌋ (tamdeğer) x = 2’de nasıl bir süreksizliğe sahiptir?',
        answer: 'Soldan (1,9 gibi değerler) limit 1, sağdan (2,1 gibi) limit 2’dir. Sonlu ama farklı: sıçrama süreksizliği, sıçrama büyüklüğü 1. f(2) = 2 sağdan sürekli olduğunu gösterir.',
        latex: R`\lim_{x\to2^-}\lfloor x\rfloor=1\ne2=\lim_{x\to2^+}\lfloor x\rfloor`
      }
    ),
    'Parçalı fonksiyonda parametre seçimi': g(
      'Parçalı fonksiyonu her yerde sürekli yapan parametre değerlerini birleşme noktalarındaki denklemlerle bulmak.',
      [
        gs('Birleşme noktalarını ve kullanılacak formülleri belirle', 'Her birleşme noktası için sol, sağ ve eşitlik içeren parçayı yaz.', R`a=1:\ \text{sol } ax+1,\ \ \text{sağ ve değer } x^2+b`),
        gs('Her birleşmede limitleri hesapla ve eşitle', 'Her nokta bir denklem verir.', R`\lim_{x\to1^-}(ax+1)=a+1,\qquad f(1)=1+b\ \Rightarrow\ a+1=1+b`),
        gs('Belirsiz parçada önce limiti hesapla', '0/0 içeren parçada önce limit bul, sonra parametreyi ona eşitle.', R`\lim_{x\to0}\frac{\sin3x}{x}=3\ \Rightarrow\ k=3`),
        gs('Denklem sistemini çöz ve geri kontrol et', 'Parametreleri yerine koyup her birleşmede üç değerin eşitliğini doğrula.', R`\begin{cases}a=b\\ a+b=2\end{cases}\Rightarrow a=b=1`)
      ],
      {
        question: 'f(x) = sin(3x)/x (x ≠ 0), f(0) = k fonksiyonu hangi k için süreklidir?',
        answer: 'x ≠ 0 parçasının limiti 3·sin(3x)/(3x) → 3’tür. Süreklilik için f(0) = k = 3 olmalıdır.',
        latex: R`k=\lim_{x\to0}\frac{\sin3x}{x}=3`
      }
    ),
    'Ara Değer Teoremi ve kök varlığı': g(
      'Bir denklemin verilen aralıkta köke sahip olduğunu ADT ile kanıtlamak ve ikiye bölme ile kökün yerini daraltmak.',
      [
        gs('Denklemi g(x) = 0 biçimine getir', 'f(x) = h(x) denklemini g = f − h farkıyla yaz.', R`\cos x=x\ \Longleftrightarrow\ g(x)=\cos x-x=0`),
        gs('Sürekliliği gerekçelendir', 'g’nin kapalı aralığın tamamında sürekli olduğunu yapı taşlarından söyle.', R`\cos x\ \text{ve}\ x\ \text{sürekli}\ \Rightarrow\ g\in C\big[0,\tfrac{\pi}{2}\big]`),
        gs('Uç değerlerin işaretini hesapla', 'Zıt işaret varsa ADT en az bir kök verir.', R`g(0)=1>0,\qquad g\big(\tfrac{\pi}{2}\big)=-\tfrac{\pi}{2}<0`),
        gs('İkiye bölerek aralığı daralt', 'Orta noktada işarete bak; işaret değişimi olan yarıyı seç.', R`g\big(\tfrac{\pi}{4}\big)=\tfrac{\sqrt2}{2}-\tfrac{\pi}{4}\approx-0{,}08<0\ \Rightarrow\ c\in\big(0,\tfrac{\pi}{4}\big)`)
      ],
      {
        question: 'x³ + x − 1 = 0 denkleminin kökü (0, 1) içinde. İkiye bölmenin bir adımıyla kökü hangi yarıya daraltırsın?',
        answer: 'f(1/2) = 1/8 + 1/2 − 1 = −3/8 < 0 ve f(1) = 1 > 0. İşaret değişimi (1/2, 1) yarısında olduğundan kök orada.',
        latex: R`f\big(\tfrac12\big)=-\tfrac38<0<f(1)\ \Rightarrow\ c\in\big(\tfrac12,1\big)`
      }
    ),
    'Parçalı fonksiyonda önce süreklilik, sonra türev': g(
      'Parçalı fonksiyonun birleşme noktasında türevlenebilirliğini süreklilik ve tek taraflı türevlerle incelemek; parametreleri bulmak.',
      [
        gs('Süreklilik denklemini yaz', 'Sol limit = f(a) = sağ limit. Sağlanmıyorsa türev yoktur.', R`x^3\big|_{x=1}=1,\qquad (3x-2)\big|_{x=1}=1\ \Rightarrow\ \text{sürekli}`),
        gs('Parçaların türevlerini ayrı ayrı al', 'Her parçanın türevini kendi formülünden hesapla.', R`(x^3)'=3x^2,\qquad (3x-2)'=3`),
        gs('Türevlerin a’daki tek taraflı limitlerini karşılaştır', 'Süreklilik varsa bu limitler sol ve sağ türevlere eşittir.', R`f'_-(1)=\lim_{x\to1^-}3x^2=3,\qquad f'_+(1)=3`),
        gs('Şüphede fark oranıyla doğrula', 'Özellikle süreklilikten emin değilsen tanımı kullan; aynı f(a) değerini iki tarafta da yaz.', R`\frac{f(1+h)-f(1)}{h}=\frac{3(1+h)-2-1}{h}=3\quad(h>0)`)
      ],
      {
        question: 'f(x) = x³ (x < 1), 3x − 2 (x ≥ 1) fonksiyonu x = 1’de türevlenebilir mi?',
        answer: 'Süreklilik: iki parça da 1’de 1 verir. Sol türev 3·1² = 3, sağ türev 3. Eşit olduklarından f′(1) = 3 vardır.',
        latex: R`f'_-(1)=f'_+(1)=3\ \Rightarrow\ f'(1)=3`
      }
    ),
    'Fark oranından türeve': g(
      'Ortalama değişim hızını hesaplamak ve türevi tanımdan (fark oranının limitiyle) bulmak.',
      [
        gs('Ortalama değişim hızını kesen eğimi olarak hesapla', 'Aralığın uçlarındaki değerlerin farkını aralık uzunluğuna böl.', R`f(x)=x^2,\ [1,3]:\quad \frac{f(3)-f(1)}{3-1}=\frac{9-1}{2}=4`),
        gs('f(a + h)’yi tam olarak yaz', 'x geçen her yere (a + h) koy; parantezleri dikkatle aç.', R`f(x)=\frac{1}{x+1}:\quad f(x+h)=\frac{1}{x+h+1}`),
        gs('Payı sadeleştir ve h’yi çarpan olarak çıkar', 'Payda eşitle, eşlenikle çarp ya da aç; pay h’nin katı olmalı.', R`\frac{1}{x+h+1}-\frac{1}{x+1}=\frac{-h}{(x+h+1)(x+1)}`),
        gs('h’yi sadeleştir, sonra h → 0 limitini al', 'Sadeleşmeden h = 0 koymak 0/0 verir.', R`\lim_{h\to0}\frac{-1}{(x+h+1)(x+1)}=-\frac{1}{(x+1)^2}`)
      ],
      {
        question: 'f(x) = √x için f′(4)’ü x → a biçimindeki tanımla bul.',
        answer: '[√x − 2]/(x − 4) ifadesini √x + 2 ile genişlet: (x − 4)/[(x − 4)(√x + 2)] = 1/(√x + 2) → 1/4.',
        latex: R`f'(4)=\lim_{x\to4}\frac{\sqrt x-2}{x-4}=\lim_{x\to4}\frac{1}{\sqrt x+2}=\frac14`
      }
    ),
    'Tek taraflı türev ve süreklilik ilişkisi': g(
      'Bir noktada türevin olup olmadığını tek taraflı fark oranlarıyla incelemek ve türevsizliğin türünü (köşe, sivri uç, düşey teğet) belirlemek.',
      [
        gs('Sürekliliği kontrol et', 'Süreksizse türev yoktur; inceleme biter.', R`\lim_{x\to a}f(x)\ne f(a)\ \Rightarrow\ f'(a)\ \text{yok}`),
        gs('Mutlak değeri a’nın iki yanında aç', 'İçin işaretine göre f(a + h)’yi h > 0 ve h < 0 için ayrı yaz.', R`f(x)=x|x|:\ \ \frac{f(h)-f(0)}{h}=\frac{h|h|}{h}=|h|`),
        gs('Tek taraflı limitleri hesapla', 'İki limit de sonlu ve eşitse türev vardır.', R`\lim_{h\to0^\pm}|h|=0\ \Rightarrow\ f'(0)=0`),
        gs('Eşit değilse türü adlandır', 'Sonlu farklı → köşe; ±∞ zıt → sivri uç; aynı işaretli ∞ → düşey teğet.', R`\frac{h^{2/3}}{h}=h^{-1/3}:\ \ +\infty\ (h\to0^+),\ \ -\infty\ (h\to0^-)\ \Rightarrow\ \text{sivri uç}`)
      ],
      {
        question: 'f(x) = x^(2/3) fonksiyonunun x = 0’daki davranışını sınıflandır.',
        answer: 'Fark oranı h^(2/3)/h = h^(−1/3). Sağdan +∞, soldan −∞. Süreklidir ama türevi yoktur; grafikte sivri uç vardır.',
        latex: R`f'_+(0)=+\infty,\qquad f'_-(0)=-\infty\ \Rightarrow\ \text{sivri uç}`
      }
    ),
    'Teğet ve normal doğruları': g(
      'Verilen noktada, verilen eğimle ya da dış bir noktadan geçen teğet ve normal doğrularının denklemlerini yazmak.',
      [
        gs('Değme noktasını ve eğimi ayrı hesapla', 'Nokta (a, f(a)), eğim f′(a).', R`f(x)=\sqrt x,\ a=4:\quad f(4)=2,\ \ f'(4)=\frac{1}{2\sqrt4}=\frac14`),
        gs('Teğet ve normal denklemlerini yaz', 'Nokta–eğim formuna yerleştir; normalde eğim −1/f′(a).', R`T:\ y-2=\tfrac14(x-4),\qquad N:\ y-2=-4(x-4)`),
        gs('Eğim verilmişse f′(x) = m denklemini çöz', 'Paralel doğru aynı eğimi verir; her çözüm bir değme noktasıdır.', R`y=x^3-3x,\ \ 3x^2-3=9\ \Rightarrow\ x=\pm2`),
        gs('Dış noktadan teğette değme noktasını bilinmeyen al', 'Teğeti a cinsinden yaz, dış noktayı yerine koy ve a’yı çöz.', R`y-a^2=2a(x-a)\ \ni(1,-3)\ \Rightarrow\ a^2-2a-3=0`)
      ],
      {
        question: 'y = x³ − 3x eğrisinin y = 9x doğrusuna paralel teğetlerini bul.',
        answer: '3x² − 3 = 9 ⇒ x = ±2. x = 2’de y = 2: y = 9x − 16. x = −2’de y = −2: y = 9x + 16.',
        latex: R`y=9x-16\qquad\text{ve}\qquad y=9x+16`
      }
    ),
    'Lineerleştirme ve diferansiyel': g(
      'Lineerleştirme ile yaklaşık değer hesaplamak ve diferansiyelle ölçüm hatasının sonuca etkisini tahmin etmek.',
      [
        gs('Fonksiyonu ve dayanak noktasını seç', 'Değeri bilinen, istenen sayıya yakın bir a seç.', R`\sqrt[3]{8{,}24}:\quad f(x)=\sqrt[3]{x},\ \ a=8,\ \ dx=0{,}24`),
        gs('f(a) ve f′(a)’yı hesapla', 'Kuvvet kuralı ile türevi al ve a’da değerlendir.', R`f(8)=2,\qquad f'(x)=\frac{1}{3x^{2/3}}\ \Rightarrow\ f'(8)=\frac{1}{12}`),
        gs('L(x) ile yaklaşık değeri yaz', 'f(a + dx) ≈ f(a) + f′(a)dx.', R`\sqrt[3]{8{,}24}\approx2+\frac{0{,}24}{12}=2{,}02`),
        gs('Hata analizinde dy ve dy/y kullan', 'Ölçüm hatası dr ise sonuçtaki yaklaşık hata dV = V′(r)dr.', R`V=\tfrac43\pi r^3:\ dV=4\pi r^2dr,\qquad \frac{dV}{V}=3\,\frac{dr}{r}`)
      ],
      {
        question: 'Bir kürenin yarıçapı 10 cm, ölçüm hatası ±0,1 cm. Hacimdeki yaklaşık hata ve göreli hata nedir?',
        answer: 'dV = 4πr²dr = 4π·100·0,1 = 40π ≈ 125,7 cm³. Göreli hata dV/V = 3·(0,1/10) = 0,03, yani %3.',
        latex: R`dV=4\pi(10)^2(0{,}1)=40\pi,\qquad \frac{dV}{V}=3\cdot\frac{0{,}1}{10}=3\%`
      }
    ),
    'Temel kurallar ve yüksek mertebe': g(
      'Kökleri ve kesirleri üslü biçime çevirip kuvvet kuralıyla türev almak; ikinci ve daha yüksek mertebe türevleri hesaplamak.',
      [
        gs('Her terimi c·xⁿ biçimine çevir', 'Kök → kesirli üs, paydadaki kuvvet → negatif üs.', R`\frac{4}{\sqrt x}+\frac{1}{x^3}=4x^{-1/2}+x^{-3}`),
        gs('Kuvvet kuralını terim terim uygula', 'Üssü öne al, üssü bir azalt; sabit terimler kaybolur.', R`\big(4x^{-1/2}+x^{-3}\big)'=-2x^{-3/2}-3x^{-4}`),
        gs('Sonucu kök ve kesirle geri yaz, tanım kümesini belirt', 'Negatif ve kesirli üsleri orijinal gösterime çevir.', R`-\frac{2}{x\sqrt x}-\frac{3}{x^4}\qquad(x>0)`),
        gs('Yüksek mertebe için aynı kuralı tekrarla', 'Her adımda bir öncekinin türevini al; mertebe numarasını yaz.', R`f=x^5:\ f'=5x^4,\ f''=20x^3,\ f'''=60x^2,\ f^{(5)}=120,\ f^{(6)}=0`)
      ],
      {
        question: 's(t) = t³ − 6t² + 9t (metre, saniye) konum fonksiyonu için t = 1’de hız ve ivme nedir?',
        answer: 'v(t) = s′(t) = 3t² − 12t + 9 ⇒ v(1) = 0 m/s. a(t) = s″(t) = 6t − 12 ⇒ a(1) = −6 m/s².',
        latex: R`v(1)=3-12+9=0,\qquad a(1)=6-12=-6`
      }
    ),
    'Çarpım ve bölüm kuralı': g(
      'Çarpım ve bölüm biçimindeki fonksiyonların türevini doğru sırayla alıp işaret analizine hazır biçimde sadeleştirmek.',
      [
        gs('u, v, u′, v′ dörtlüsünü ayrı satırda yaz', 'Kuralı uygulamadan önce parçaları hazırlamak sıra hatasını önler.', R`u=x^2+1,\ u'=2x;\qquad v=x-1,\ v'=1`),
        gs('Kuralı uygula', 'Bölümde “payın türevi × payda − pay × paydanın türevi”, bölü payda kare.', R`y'=\frac{2x(x-1)-(x^2+1)\cdot1}{(x-1)^2}`),
        gs('Payı aç ve sadeleştir', 'Paydayı açma; çarpan hâlinde bırakmak işaret analizini kolaylaştırır.', R`y'=\frac{x^2-2x-1}{(x-1)^2}`),
        gs('Sabit paylı kesirde kısayolu kullan', 'Bölüm kuralı yerine c·v⁻¹ yazıp zincirle türev al.', R`\Big(\frac{3}{x^2+1}\Big)'=-\frac{3\cdot2x}{(x^2+1)^2}=-\frac{6x}{(x^2+1)^2}`)
      ],
      {
        question: 'y = x²·eˣ·sin x’in türevini üçlü çarpım kuralıyla yaz.',
        answer: 'Her çarpanı sırayla türevle: y′ = 2x·eˣ·sin x + x²·eˣ·sin x + x²·eˣ·cos x = x·eˣ[(2 + x) sin x + x cos x].',
        latex: R`y'=x\,e^x\big[(2+x)\sin x+x\cos x\big]`
      }
    ),
    'Zincir kuralı: katmanları açma': g(
      'Bileşik fonksiyonların katmanlarını dıştan içe sıralayıp her katmanın türevini çarpan olarak ekleyerek türev almak.',
      [
        gs('Katmanları dıştan içe listele', 'İfadeyi hesaplarken en son yapacağın işlem en dış katmandır.', R`y=\sin^3(2x+1):\quad (\cdot)^3\ \to\ \sin(\cdot)\ \to\ 2x+1`),
        gs('En dış katmanı içine dokunmadan türevle', 'İç ifade olduğu gibi kalır.', R`\big(\sin^3 u\big)'\ \text{ilk çarpan: } 3\sin^2(2x+1)`),
        gs('Bir katman içeri gir ve türevi çarp', 'Her katman yeni bir çarpan ekler.', R`\cdot\ \cos(2x+1)\ \cdot\ 2`),
        gs('Çarpanları topla ve sadeleştir', 'Sayısal katsayıları öne al.', R`y'=6\sin^2(2x+1)\cos(2x+1)`)
      ],
      {
        question: 'y = √(1 + cos²x) türevi nedir?',
        answer: 'Katmanlar: karekök → 1 + (·)² → cos x. y′ = [1/(2√(1 + cos²x))]·2cos x·(−sin x) = −sin x cos x/√(1 + cos²x).',
        latex: R`y'=\frac{-\sin x\cos x}{\sqrt{1+\cos^2x}}`
      }
    ),
    'Trigonometrik türevler': g(
      'Altı trigonometrik fonksiyonun türevini zincir, çarpım ve bölüm kurallarıyla birleştirmek; yüksek mertebe türevlerde döngüyü kullanmak.',
      [
        gs('Fonksiyonu ve iç ifadeyi tanı', 'sin²x = (sin x)² mi, sin(x²) mi? Dış katmanı doğru seç.', R`\sin^2x=(\sin x)^2\ \ne\ \sin(x^2)`),
        gs('Temel formülü yaz ve iç türevle çarp', '“co” ile başlayanlarda eksi işaretini kontrol et.', R`\big(\sec(5x)\big)'=5\sec(5x)\tan(5x),\qquad \big(\cot\sqrt x\big)'=-\frac{\csc^2\sqrt x}{2\sqrt x}`),
        gs('Gerekirse özdeşlikle sadeleştir', 'sec² = 1 + tan², 2sin x cos x = sin 2x gibi.', R`(\sin^2x)'=2\sin x\cos x=\sin2x`),
        gs('Yüksek mertebede 4’lük döngüyü kullan', 'sin x’in n. türevi n’nin 4’e göre kalanına bağlıdır.', R`(\sin x)^{(n)}=\sin\!\Big(x+\frac{n\pi}{2}\Big),\qquad (\sin x)^{(27)}=-\cos x`)
      ],
      {
        question: 'y = x·tan x türevi nedir?',
        answer: 'Çarpım kuralı: y′ = 1·tan x + x·sec²x = tan x + x sec²x (cos x ≠ 0).',
        latex: R`(x\tan x)'=\tan x+x\sec^2x`
      }
    ),
    'Kapalı fonksiyonlarda türev': g(
      'Kapalı denklemle verilen eğride y′’yi bulmak, bir noktadaki teğeti yazmak ve yatay/düşey teğet noktalarını belirlemek.',
      [
        gs('İki tarafı x’e göre türevle', 'y’li her terim zincirle y′ çarpanı alır; x·y çarpımında çarpım kuralı.', R`x^3+y^3=6xy\ \Rightarrow\ 3x^2+3y^2y'=6y+6xy'`),
        gs('y′’li terimleri bir tarafa topla', 'Diğer terimleri karşı tarafa at.', R`3y^2y'-6xy'=6y-3x^2\ \Rightarrow\ y'(y^2-2x)=2y-x^2`),
        gs('y′’yi çöz', 'Paydanın sıfır olmadığı noktalarda geçerlidir.', R`y'=\frac{2y-x^2}{y^2-2x}`),
        gs('Noktayı yerine koy, teğeti yaz', 'Önce noktanın eğri üzerinde olduğunu kontrol et.', R`(3,3):\ 27+27=54=6\cdot9\ \checkmark,\quad y'=\frac{6-9}{9-6}=-1`)
      ],
      {
        question: 'x³ + y³ = 6xy eğrisinin (3, 3) noktasındaki teğet doğrusu nedir?',
        answer: 'y′ = (2y − x²)/(y² − 2x); (3, 3)’te (6 − 9)/(9 − 6) = −1. Teğet: y − 3 = −(x − 3), yani y = −x + 6.',
        latex: R`y-3=-(x-3)\ \Rightarrow\ y=6-x`
      }
    ),
    'Kapalı türevde ikinci türev': g(
      'Kapalı denklemde y″’yi bulmak, y′ ifadesini yerine koyup eğri denklemiyle sadeleştirmek.',
      [
        gs('İlk türev denklemini yaz', 'Bölmeden önceki hâli ikinci türev için daha kullanışlıdır.', R`x^2-y^2=1\ \Rightarrow\ 2x-2yy'=0\ \Rightarrow\ x-yy'=0`),
        gs('Bu denklemi bir kez daha türevle', 'y·y′ çarpımından (y′)² + y·y″ çıkar.', R`1-\big[(y')^2+yy''\big]=0`),
        gs('y″’yi çöz ve y′ = x/y yerine koy', 'Ortak paydada topla.', R`y''=\frac{1-(y')^2}{y}=\frac{1-\frac{x^2}{y^2}}{y}=\frac{y^2-x^2}{y^3}`),
        gs('Eğri denklemiyle sadeleştir', 'x² − y² = 1 olduğundan y² − x² = −1.', R`y''=-\frac{1}{y^3}`)
      ],
      {
        question: 'x² − y² = 1 hiperbolünde (√2, 1) noktasında y″ nedir?',
        answer: 'y″ = −1/y³ olduğundan y = 1 için y″ = −1. Eğri bu noktada konkav aşağıdır.',
        latex: R`y''=-\frac{1}{y^3}\Big|_{y=1}=-1`
      }
    ),
    'Yüksek mertebe türevler ve Leibniz kuralı': g(
      'n. türev için örüntü bulmak, kesirlere ayırarak kalıpları kullanmak ve çarpımların yüksek türevini Leibniz kuralıyla hesaplamak.',
      [
        gs('İlk üç–dört türevi hesapla', 'Katsayıları sadeleştirmeden bırak ki örüntü görünsün.', R`\ln x:\ \ \frac1x,\ -\frac{1}{x^2},\ \frac{2}{x^3},\ -\frac{6}{x^4}`),
        gs('İşaret, katsayı ve üs örüntüsünü yaz', 'İşaret (−1)ⁿ⁻¹, katsayı (n − 1)!, payda xⁿ.', R`(\ln x)^{(n)}=\frac{(-1)^{n-1}(n-1)!}{x^n}`),
        gs('Rasyonel fonksiyonu basit kesirlere ayır', 'Her kesir için 1/(x + a) kalıbını kullan.', R`\frac{1}{x^2-1}=\frac12\Big(\frac{1}{x-1}-\frac{1}{x+1}\Big)`),
        gs('Çarpımda Leibniz kuralını uygula', 'Polinom çarpanının sıfırlanmayan türevlerine karşılık gelen terimleri yaz.', R`(x^2e^x)^{(n)}=x^2e^x+n\cdot2x\,e^x+\binom n2\cdot2\,e^x`)
      ],
      {
        question: 'f(x) = 1/(x² − 1) için f⁽ⁿ⁾(x) nedir?',
        answer: 'Basit kesirlerle f = (1/2)[1/(x − 1) − 1/(x + 1)]. Kalıptan f⁽ⁿ⁾ = (1/2)(−1)ⁿ n! [1/(x − 1)ⁿ⁺¹ − 1/(x + 1)ⁿ⁺¹].',
        latex: R`f^{(n)}(x)=\frac{(-1)^n\,n!}{2}\left[\frac{1}{(x-1)^{n+1}}-\frac{1}{(x+1)^{n+1}}\right]`
      }
    ),
    'Ters fonksiyonun türevi': g(
      'Tersin formülü bilinmeden bir noktadaki türevini bulmak ve ters fonksiyonların türev formüllerini türetmek.',
      [
        gs('f’nin tersinir olduğunu göster', 'f′ aralıkta hep pozitif (veya hep negatif) ise f kesin monotondur ve bire birdir.', R`f(x)=x+e^x:\ f'(x)=1+e^x>0\ \Rightarrow\ f^{-1}\ \text{var}`),
        gs('f(a) = b denklemini çöz', 'Tersin girdisi b’dir; ona karşılık gelen asıl girdi a’yı bul.', R`f(a)=1\ \Rightarrow\ a+e^a=1\ \Rightarrow\ a=0`),
        gs('f′(a)’yı hesapla ve tersini al', 'f′ değerini a’da, b’de değil, hesapla.', R`f'(0)=1+e^0=2\ \Rightarrow\ (f^{-1})'(1)=\frac12`),
        gs('Formül türetmede y = f⁻¹(x) yaz ve kapalı türev al', 'x = f(y) denkleminin iki tarafını türevle.', R`y=\ln x\iff e^y=x\ \Rightarrow\ e^yy'=1\ \Rightarrow\ y'=\frac1{e^y}=\frac1x`)
      ],
      {
        question: 'f(x) = x + eˣ için (f⁻¹)′(1) kaçtır?',
        answer: 'f(0) = 0 + 1 = 1, yani a = 0. f′(0) = 1 + 1 = 2. (f⁻¹)′(1) = 1/2.',
        latex: R`(f^{-1})'(1)=\frac{1}{f'(0)}=\frac12`
      }
    ),
    'Üstel ve logaritmik özellikler': g(
      'Üstel ve logaritmik fonksiyonların türevini alırken önce kurallarla sadeleştirmek, sonra zincir kuralını uygulamak.',
      [
        gs('Tanım kümesini yaz', 'Logaritmanın içi pozitif olmalıdır.', R`y=\ln\frac{x^2+1}{\sqrt{x-1}}:\quad x-1>0\ \Rightarrow\ x>1`),
        gs('Logaritma kurallarıyla toplamlara ayır', 'Çarpım → toplam, bölüm → fark, kuvvet → katsayı.', R`y=\ln(x^2+1)-\tfrac12\ln(x-1)`),
        gs('Her terimi zincir kuralıyla türevle', '(ln u)′ = u′/u; (eᵘ)′ = u′eᵘ; (aᵘ)′ = u′aᵘ ln a.', R`y'=\frac{2x}{x^2+1}-\frac{1}{2(x-1)}`),
        gs('Farklı tabanları e’ye çevir', 'aᵘ ve logₐ için ln a çarpanını unutma.', R`\big(3^{x^2}\big)'=2x\,3^{x^2}\ln3,\qquad \big(\log_2(5x)\big)'=\frac{1}{x\ln2}`)
      ],
      {
        question: 'y = 2^(3x) fonksiyonunun türevi nedir?',
        answer: 'aᵘ kuralı: (2^(3x))′ = 2^(3x)·ln 2·3 = 3 ln 2 · 2^(3x).',
        latex: R`\big(2^{3x}\big)'=3\ln2\cdot2^{3x}`
      }
    ),
    'Logaritmik türev alma': g(
      'Uzun çarpım/bölümlerin ve değişken üslü ifadelerin türevini logaritmik türevle almak.',
      [
        gs('Logaritma al', 'İşaret değişebiliyorsa ln|y| kullan; mutlak değer türev formülünü değiştirmez.', R`y=\frac{(x+1)^2(x-2)^3}{x^2+1}\ \Rightarrow\ \ln|y|=2\ln|x+1|+3\ln|x-2|-\ln(x^2+1)`),
        gs('İki tarafı türevle', 'Sol taraf y′/y olur.', R`\frac{y'}{y}=\frac{2}{x+1}+\frac{3}{x-2}-\frac{2x}{x^2+1}`),
        gs('y ile çarp', 'Orijinal ifadeyi geri yerine koy.', R`y'=\frac{(x+1)^2(x-2)^3}{x^2+1}\left[\frac{2}{x+1}+\frac{3}{x-2}-\frac{2x}{x^2+1}\right]`),
        gs('Değişken üste e^(v ln u) yöntemini kontrol olarak kullan', 'İki yol aynı sonucu vermelidir.', R`x^x=e^{x\ln x}\ \Rightarrow\ (x^x)'=e^{x\ln x}(\ln x+1)=x^x(\ln x+1)`)
      ],
      {
        question: 'y = x^(1/x) (x > 0) türevi nedir?',
        answer: 'ln y = (ln x)/x. Türev: y′/y = (1 − ln x)/x². y′ = x^(1/x)·(1 − ln x)/x².',
        latex: R`y'=x^{1/x}\cdot\frac{1-\ln x}{x^2}`
      }
    ),
    'Ters trigonometrik fonksiyonlar': g(
      'Ters trigonometrik ifadeleri temel dala göre değerlendirmek ve türevlerini kapalı türev ile zincir kuralıyla bulmak.',
      [
        gs('Değerlendirmede çıktının temel dalda olduğunu kontrol et', 'arccos’un çıktısı [0, π] içinde olmalıdır.', R`\arccos\!\Big(\cos\frac{5\pi}{3}\Big)=\arccos\frac12=\frac{\pi}{3}`),
        gs('Karma ifadede dik üçgen kur', 'θ = arccos(3/5) ise cos θ = 3/5; θ ∈ [0, π] ve sin θ ≥ 0.', R`\sin\theta=\frac45\ \Rightarrow\ \tan\!\Big(\arccos\frac35\Big)=\frac43`),
        gs('Türev formülünü kapalı türevle türet', 'y = arcsin x ⇔ sin y = x; dalda cos y ≥ 0.', R`\cos y\cdot y'=1\ \Rightarrow\ y'=\frac{1}{\cos y}=\frac{1}{\sqrt{1-x^2}}`),
        gs('İç fonksiyon varsa zincir kuralını uygula', 'Formüldeki x yerine u, payda u′.', R`\big(\arctan(x^2)\big)'=\frac{2x}{1+x^4}`)
      ],
      {
        question: 'arccos(cos(5π/3)) ifadesinin değeri nedir?',
        answer: 'cos(5π/3) = 1/2. arccos’un çıktısı [0, π] aralığında olmalı; kosinüsü 1/2 olan bu aralıktaki açı π/3’tür (5π/3 değil).',
        latex: R`\arccos\!\Big(\cos\frac{5\pi}{3}\Big)=\frac{\pi}{3}`
      }
    ),
    'Hiperbolik fonksiyonlar': g(
      'Hiperbolik fonksiyonları üstel tanımdan hesaplamak, özdeşlikle birinden diğerlerini bulmak ve türevlerini almak.',
      [
        gs('Değeri üstel tanımdan hesapla', 'ln ile verilen girdilerde e^(ln a) = a kullan.', R`\cosh(\ln3)=\frac{3+\frac13}{2}=\frac53`),
        gs('Özdeşlikle eksik değeri bul', 'cosh² − sinh² = 1; cosh her zaman pozitif.', R`\sinh x=\tfrac34\ \Rightarrow\ \cosh x=\sqrt{1+\tfrac{9}{16}}=\tfrac54`),
        gs('Türevi işaret hatası yapmadan yaz', 'sinh ↔ cosh türevlerinde eksi yok; zincir kuralını ekle.', R`\big(\cosh(x^2)\big)'=2x\sinh(x^2)`),
        gs('İlginç sonuçları üstel tanımla doğrula', 'Şüphede kaldığında her şeyi eˣ cinsinden yaz.', R`\big(\ln\cosh x\big)'=\frac{\sinh x}{\cosh x}=\tanh x`)
      ],
      {
        question: 'y = ln(cosh x) türevi nedir?',
        answer: '(ln u)′ = u′/u kuralıyla y′ = sinh x/cosh x = tanh x. cosh x > 0 olduğu için logaritma her x’te tanımlıdır.',
        latex: R`\frac{d}{dx}\ln(\cosh x)=\tanh x`
      }
    ),
    'Ters hiperbolik fonksiyonlar ve diğer dallar': g(
      'Ters hiperbolik fonksiyonların logaritmik biçimini türetmek, tanım kümesini belirlemek ve türevini almak.',
      [
        gs('Tersin tanım kümesini asıl fonksiyonun görüntüsünden oku', 'cosh dalı [0, ∞) → görüntü [1, ∞); tanh görüntüsü (−1, 1).', R`D_{\operatorname{arcosh}}=[1,\infty),\qquad D_{\operatorname{artanh}}=(-1,1)`),
        gs('Logaritmik biçimi kullanarak değer hesapla', 'Formülde yerine koy ve sadeleştir.', R`\operatorname{artanh}\tfrac12=\tfrac12\ln\frac{3/2}{1/2}=\tfrac12\ln3`),
        gs('Türevi zincir kuralıyla al', 'Temel formüldeki x yerine u, çarpan u′.', R`\big(\operatorname{arcosh}(2x)\big)'=\frac{2}{\sqrt{4x^2-1}}\quad\big(x>\tfrac12\big)`),
        gs('Sonucu logaritmik biçimle kontrol et', 'ln(x + √(x² + 1)) türevi aynı formülü vermelidir.', R`\frac{1+\frac{x}{\sqrt{x^2+1}}}{x+\sqrt{x^2+1}}=\frac{1}{\sqrt{x^2+1}}`)
      ],
      {
        question: 'artanh(1/2) değeri nedir?',
        answer: 'artanh x = (1/2) ln[(1 + x)/(1 − x)] formülünde x = 1/2: (1/2) ln(3/2 ÷ 1/2) = (1/2) ln 3.',
        latex: R`\operatorname{artanh}\tfrac12=\tfrac12\ln3\approx0{,}549`
      }
    ),
    'L’Hôpital: yalnız uygun bölüm biçiminde': g(
      'L’Hôpital kuralını yalnız uygun biçimde ve her adımda biçimi kontrol ederek uygulamak.',
      [
        gs('Yerine koy ve biçimi yaz', 'Yalnız 0/0 veya ∞/∞ ise devam et.', R`\frac{x-\sin x}{x^3}\Big|_{x=0}=\frac00`),
        gs('Pay ve paydayı ayrı türevle', 'Bölüm kuralı kullanma; iki ayrı türev al.', R`\frac{(x-\sin x)'}{(x^3)'}=\frac{1-\cos x}{3x^2}\quad\Big(\frac00\Big)`),
        gs('Gerekirse tekrar et, her seferinde biçimi kontrol et', 'Biçim belirli olduğunda dur.', R`\frac{\sin x}{6x}\quad\Big(\frac00\Big)\ \to\ \frac{\cos x}{6}\ \to\ \frac16`),
        gs('Kısayolu fark et', 'Bilinen limit varsa (sin u/u, (1 − cos u)/u²) bir adım erken bitir.', R`\frac{1-\cos x}{3x^2}=\frac13\cdot\frac{1-\cos x}{x^2}\to\frac13\cdot\frac12=\frac16`)
      ],
      {
        question: 'lim[x→∞] x²/eˣ nedir?',
        answer: '∞/∞ biçimi. Bir kez: 2x/eˣ (∞/∞). İkinci kez: 2/eˣ → 0. Üstel fonksiyon her polinomdan hızlı büyür.',
        latex: R`\lim_{x\to\infty}\frac{x^2}{e^x}=\lim_{x\to\infty}\frac{2x}{e^x}=\lim_{x\to\infty}\frac{2}{e^x}=0`
      }
    ),
    'Çarpım, fark ve kuvvet belirsizlikleri': g(
      '0·∞, ∞ − ∞ ve kuvvet belirsizliklerini bölüme çevirip L’Hôpital ile çözmek.',
      [
        gs('0·∞’u bölüme çevir', 'Türevi kolay olan çarpanı payda bırak.', R`x\big(e^{1/x}-1\big)=\frac{e^{1/x}-1}{1/x}\quad\Big(\frac00\Big)`),
        gs('∞ − ∞’da ortak payda eşitle', 'Kesirleri birleştirince 0/0 ortaya çıkar.', R`\frac1x-\frac{1}{\sin x}=\frac{\sin x-x}{x\sin x}\quad\Big(\frac00\Big)`),
        gs('Kuvvette ln al', 'ln y = v ln u; çoğunlukla 0·∞ çıkar, onu da bölüme çevir.', R`y=\Big(1+\frac3x\Big)^{2x}\Rightarrow \ln y=\frac{\ln(1+3/x)}{1/(2x)}`),
        gs('ℓ’yi bul ve e^ℓ ile geri dön', 'Son cevap y’nin limitidir, ln y’nin değil.', R`\ln y\to6\ \Rightarrow\ y\to e^6`)
      ],
      {
        question: 'lim[x→∞] x(e^(1/x) − 1) nedir?',
        answer: '0·∞. t = 1/x → 0⁺ yazınca (eᵗ − 1)/t → 1 (L’Hôpital: eᵗ/1). Limit 1.',
        latex: R`\lim_{x\to\infty}x\big(e^{1/x}-1\big)=\lim_{t\to0^+}\frac{e^t-1}{t}=1`
      }
    ),
    'Kritik noktalar ve mutlak ekstremum': g(
      'Kritik sayıları (türev sıfır ve türev yok) eksiksiz bulup kapalı aralık yöntemiyle mutlak ekstremumları belirlemek.',
      [
        gs('Türevi al ve sadeleştir', 'Kesirli üslerde ortak çarpan parantezine al; payda sıfırları da adaydır.', R`f=x^{5/3}-5x^{2/3}\Rightarrow f'=\tfrac53x^{2/3}-\tfrac{10}{3}x^{-1/3}=\frac{5(x-2)}{3x^{1/3}}`),
        gs('Kritik sayıları ayıkla', 'f′ = 0 olanlar ve f′’nin tanımsız ama f’nin tanımlı olduğu noktalar.', R`f'(2)=0,\qquad f'(0)\ \text{yok, } f(0)=0\ \text{tanımlı}`),
        gs('Aralık içindekileri ve uçları listele', 'Aralık dışındaki kritik sayıları at.', R`[-1,4]:\quad x\in\{-1,\ 0,\ 2,\ 4\}`),
        gs('Değerleri hesapla ve karşılaştır', 'En büyük ve en küçük değer cevaptır.', R`f(-1)=-6,\ f(0)=0,\ f(2)=-3\sqrt[3]4\approx-4{,}76,\ f(4)=-\sqrt[3]{16}\approx-2{,}52`)
      ],
      {
        question: 'f(x) = x³ − 3x fonksiyonunun [0, 2] aralığındaki mutlak ekstremumları nedir?',
        answer: 'f′ = 3x² − 3 = 0 ⇒ x = ±1; aralıkta yalnız 1. f(0) = 0, f(1) = −2, f(2) = 2. Mutlak maksimum 2 (x = 2), mutlak minimum −2 (x = 1).',
        latex: R`\max_{[0,2]}f=f(2)=2,\qquad \min_{[0,2]}f=f(1)=-2`
      }
    ),
    'Rolle ve Ortalama Değer Teoremi': g(
      'Rolle ve ODT’nin koşullarını doğrulamak, teoremin garanti ettiği c değerlerini bulmak.',
      [
        gs('Sürekliliği ve türevlenebilirliği yaz', 'Polinom, sin, cos, eˣ her yerde; köklü ve kesirli ifadelerde aralığı kontrol et.', R`f(x)=x^3-x:\ \text{polinom}\Rightarrow f\in C[0,2],\ \text{(0,2)’de türevli}`),
        gs('Ortalama eğimi hesapla', 'Rolle için f(a) = f(b) kontrol et; eşitse eğim 0’dır.', R`\frac{f(2)-f(0)}{2-0}=\frac{6-0}{2}=3`),
        gs('f′(c) = eğim denklemini çöz', 'Tüm kökleri bul.', R`3c^2-1=3\ \Rightarrow\ c=\pm\frac{2}{\sqrt3}`),
        gs('Aralıktaki kökü seç', 'Yalnız (a, b) içindeki kökler teoremin c’sidir.', R`c=\frac{2}{\sqrt3}\approx1{,}155\in(0,2),\qquad -\frac{2}{\sqrt3}\notin(0,2)`)
      ],
      {
        question: 'f(x) = √x için [0, 4] üzerinde ODT’nin c değeri nedir?',
        answer: 'f, [0, 4]’te sürekli, (0, 4)’te türevli. Eğim (2 − 0)/4 = 1/2. f′(c) = 1/(2√c) = 1/2 ⇒ √c = 1 ⇒ c = 1 ∈ (0, 4).',
        latex: R`\frac{1}{2\sqrt c}=\frac12\ \Rightarrow\ c=1`
      }
    ),
    'Artış, azalış ve optimizasyon kurma': g(
      'Türevin işaretinden artan–azalan aralıklarını bulmak ve sözel optimizasyon problemini tek değişkenli bir fonksiyona çevirip çözmek.',
      [
        gs('Türevi çarpanlarına ayır ve işaret tablosu kur', 'Sıfırları ve tanımsız noktaları sırala.', R`f=x^3-3x^2-9x:\ f'=3(x-3)(x+1)`),
        gs('Artan/azalan aralıklarını yaz', 'f′ > 0 → artan, f′ < 0 → azalan.', R`(-\infty,-1)\uparrow,\quad(-1,3)\downarrow,\quad(3,\infty)\uparrow`),
        gs('Optimizasyonda amaç ve kısıtı kur', 'Şekil çiz, değişkeni adlandır, aralığı belirle.', R`V(x)=x(12-2x)^2,\qquad 0<x<6`),
        gs('Kritik noktayı bul ve maksimum olduğunu gerekçelendir', 'Türevin işaret değişimi veya uç değerlerle karşılaştırma.', R`V'(x)=(12-2x)(12-6x)=0\Rightarrow x=2,\quad V'\!:\ +\to-`)
      ],
      {
        question: 'f(x) = x³ − 3x² − 9x hangi aralıklarda artan, hangilerinde azalandır?',
        answer: 'f′ = 3x² − 6x − 9 = 3(x − 3)(x + 1). (−∞, −1) ve (3, ∞)’da f′ > 0: artan. (−1, 3)’te f′ < 0: azalan.',
        latex: R`f\uparrow\ (-\infty,-1)\cup(3,\infty),\qquad f\downarrow\ (-1,3)`
      }
    ),
    'L’Hôpital sonuç vermezse yöntem değiştir': g(
      'L’Hôpital’in salınım, döngü veya karmaşıklaşma nedeniyle başarısız olduğu limitleri tanıyıp uygun alternatif yöntemi seçmek.',
      [
        gs('Döngüyü tanı', 'İki uygulamadan sonra başa dönüyorsan dur.', R`\frac{\sqrt{x^2+1}}{x}\ \to\ \frac{x}{\sqrt{x^2+1}}\ \to\ \frac{\sqrt{x^2+1}}{x}`),
        gs('Baskın terime böl', 'Kökten |x| çıkar ya da üstelleri eˣ’e böl.', R`\frac{\sqrt{x^2+1}}{x}=\sqrt{1+\tfrac1{x^2}}\ \to\ 1\quad(x\to+\infty)`),
        gs('Salınımlı türev oranında ifadeyi parçala', 'Sınırlı × sıfıra giden yapıyı ara.', R`\frac{x+\sin x}{x}=1+\frac{\sin x}{x},\quad \Big|\frac{\sin x}{x}\Big|\le\frac1x`),
        gs('Bilinen limitlerle çarpanlara ayır', 'sin u/u, (eᵘ − 1)/u gibi oranları ayrı çarpan yap.', R`\frac{x^2\sin(1/x)}{\sin x}=\frac{x}{\sin x}\cdot x\sin\frac1x`)
      ],
      {
        question: 'lim[x→∞] (eˣ + e⁻ˣ)/(eˣ − e⁻ˣ) nedir?',
        answer: 'L’Hôpital pay ile paydayı yer değiştirir ve döngüye girer. Pay ve paydayı eˣ’e böl: (1 + e⁻²ˣ)/(1 − e⁻²ˣ) → 1.',
        latex: R`\frac{1+e^{-2x}}{1-e^{-2x}}\ \to\ \frac{1+0}{1-0}=1`
      }
    ),
    'Ekstremum Değer Teoremi ve mutlak ekstremumun varlığı': g(
      'EDT’nin koşullarını kontrol etmek; açık veya sonsuz aralıklarda mutlak ekstremumu uç limitleriyle karşılaştırarak bulmak.',
      [
        gs('Aralığın türünü ve sürekliliği yaz', 'Kapalı ve sınırlı + sürekli ise EDT var olmayı garanti eder.', R`f\in C[a,b]\ \Rightarrow\ \max,\min\ \text{alınır}`),
        gs('Kritik noktaları ve değerlerini bul', 'Türevi sıfırla; tanımsız noktaları da ekle.', R`f(x)=xe^{-x}:\ f'(x)=(1-x)e^{-x}=0\Rightarrow x=1,\ f(1)=\tfrac1e`),
        gs('Açık/sonsuz uçlarda limiti hesapla', 'Uç dâhilse değeri, değilse limiti yaz.', R`f(0)=0,\qquad \lim_{x\to\infty}xe^{-x}=0`),
        gs('Karşılaştır ve alınıp alınmadığına karar ver', 'Uçta yalnız limitle yaklaşılan değer alınmış sayılmaz.', R`\max_{[0,\infty)}f=\tfrac1e\ (x=1),\qquad \min=0\ (x=0\ \text{alınır})`)
      ],
      {
        question: 'f(x) = x² fonksiyonu (−1, 2) açık aralığında mutlak maksimum ve minimum alır mı?',
        answer: 'Minimum: x = 0’da 0 alınır. Maksimum: x → 2⁻ iken değerler 4’e yaklaşır ama 2 aralıkta değildir; 4 alınmaz ve başka bir değer de en büyük olamaz. Mutlak maksimum yoktur.',
        latex: R`\min_{(-1,2)}x^2=0,\qquad \sup_{(-1,2)}x^2=4\ \text{(alınmaz)}`
      }
    ),
    'Ortalama Değer Teoremi’nin sonuçları ve eşitsizlikler': g(
      'ODT sonuçlarıyla özdeşlik, eşitsizlik ve kök sayısı kanıtlamak.',
      [
        gs('Özdeşlikte türevin sıfır olduğunu göster', 'Sonra bir noktada değeri hesaplayarak sabiti bul.', R`\big(\arcsin x+\arccos x\big)'=\frac{1}{\sqrt{1-x^2}}-\frac{1}{\sqrt{1-x^2}}=0`),
        gs('Sabiti bir kolay noktada hesapla', 'Türevi sıfır olduğu için ifade sabittir.', R`x=0:\ \ 0+\frac{\pi}{2}=\frac{\pi}{2}\ \Rightarrow\ \arcsin x+\arccos x=\frac{\pi}{2}`),
        gs('Eşitsizlikte ODT’yi uygula ve c’yi sınırla', 'c bilinmez ama aralığı bilinir; f′(c)’yi bu aralıkla sınırla.', R`\ln(1+x)-\ln1=\frac{1}{1+c}\,x,\quad 0<c<x`),
        gs('Kök sayısında ADT + Rolle birleştir', 'İşaret değişimi varlığı, f′ ≠ 0 tekliği verir.', R`f(-1)=-3<0<1=f(0),\qquad f'(x)=3x^2+3>0`)
      ],
      {
        question: 'x³ + 3x + 1 = 0 denkleminin tam bir reel kökü olduğunu göster.',
        answer: 'Varlık: f(−1) = −3 < 0, f(0) = 1 > 0; ADT ile (−1, 0)’da bir kök. Teklik: iki kök olsaydı Rolle aralarında f′(c) = 0 verirdi; oysa f′(x) = 3x² + 3 > 0. Tam bir kök vardır.',
        latex: R`f'(x)=3x^2+3>0\ \Rightarrow\ \text{en fazla bir kök};\ \ \text{ADT}\Rightarrow\ \text{tam bir kök}`
      }
    ),
    'Birinci türev testi ve işaret tablosu': g(
      'Türevi çarpanlarına ayırıp işaret tablosu kurarak yerel ekstremumları ve monotonluk aralıklarını bulmak.',
      [
        gs('Türevi tam çarpanlarına ayır', 'Pozitif olduğu bilinen çarpanları (eˣ, x² + 1) ayrıca not et.', R`f(x)=x^4-4x^3:\quad f'(x)=4x^3-12x^2=4x^2(x-3)`),
        gs('Kritik ve tanım dışı noktaları sırala', 'f′ = 0, f′ yok ve f tanımsız olan noktaları sayı doğrusuna diz.', R`x=0\ (\text{çift kat}),\qquad x=3\ (\text{tek kat})`),
        gs('Her aralıkta işareti belirle', 'Çift katlı kökte işaret değişmez.', R`(-\infty,0):\ -,\qquad (0,3):\ -,\qquad (3,\infty):\ +`),
        gs('Ekstremumları adlandır ve f’den y’yi hesapla', 'İşaret değişmeyen kritik noktada ekstremum yoktur.', R`x=0:\ \text{ekstremum yok};\qquad x=3:\ \text{yerel min},\ f(3)=81-108=-27`)
      ],
      {
        question: 'f(x) = x + 4/x fonksiyonunun yerel ekstremumlarını bul.',
        answer: 'f′ = 1 − 4/x² = (x² − 4)/x². Kritik: ±2; x = 0 tanım dışı. İşaretler: (−∞, −2) +, (−2, 0) −, (0, 2) −, (2, ∞) +. x = −2’de yerel maksimum f(−2) = −4; x = 2’de yerel minimum f(2) = 4.',
        latex: R`f'(x)=\frac{(x-2)(x+2)}{x^2}:\quad \max f(-2)=-4,\qquad \min f(2)=4`
      }
    ),
    'Konkavlık ve gerçek büküm noktası': g(
      'İkinci türevin işaret tablosuyla konkavlık aralıklarını ve gerçek büküm noktalarını bulmak.',
      [
        gs('f″’yi hesapla ve sadeleştir', 'Bölüm kuralında ortak çarpanları çıkar; payı çarpanlarına ayır.', R`f(x)=\ln(1+x^2):\ f'=\frac{2x}{1+x^2},\ f''=\frac{2(1-x^2)}{(1+x^2)^2}`),
        gs('Büküm adaylarını listele', 'f″ = 0 olanlar ve f″ tanımsız ama f tanımlı olanlar.', R`f''=0\ \Rightarrow\ x=\pm1`),
        gs('f″ işaret tablosunu kur', 'Payda pozitifse yalnız payın işaretine bak.', R`(-\infty,-1):\ -,\quad (-1,1):\ +,\quad (1,\infty):\ -`),
        gs('Gerçek bükümleri yaz', 'İşaret değişen ve f’nin tanımlı olduğu adaylar; y değerini f’den hesapla.', R`(\pm1,\ \ln2)\ \text{büküm noktaları}`)
      ],
      {
        question: 'f(x) = x^(1/3) fonksiyonunun büküm noktası var mı?',
        answer: 'f″(x) = −(2/9)x^(−5/3): x < 0’da pozitif, x > 0’da negatif; f″(0) tanımsız. f 0’da tanımlı ve sürekli, konkavlık değişiyor: (0, 0) büküm noktasıdır (teğeti düşey).',
        latex: R`f''(x)=-\frac{2}{9x^{5/3}}:\ \ +\ (x<0),\ \ -\ (x>0)\ \Rightarrow\ (0,0)\ \text{büküm}`
      }
    ),
    'Yerel ekstremum için ikinci türev testi': g(
      'Durağan noktaları ikinci türev testiyle sınıflandırmak; test kararsız kaldığında birinci türev testine geçmek.',
      [
        gs('Durağan noktaları bul', 'f′(c) = 0 denklemini çöz.', R`f=\sin x+\cos x,\ (0,2\pi):\ \ f'=\cos x-\sin x=0\ \Rightarrow\ x=\tfrac{\pi}{4},\ \tfrac{5\pi}{4}`),
        gs('f″’yi hesapla', 'Basit bir ifade olması testi hızlı kılar.', R`f''(x)=-\sin x-\cos x`),
        gs('Her durağan noktada f″’nin işaretine bak', 'Pozitif → min, negatif → max.', R`f''\big(\tfrac{\pi}{4}\big)=-\sqrt2<0\ (\max),\qquad f''\big(\tfrac{5\pi}{4}\big)=\sqrt2>0\ (\min)`),
        gs('f″(c) = 0 ise birinci türev testine geç', 'Kararsız durumda f′’nin c çevresindeki işaretini incele.', R`f=x^4-4x^3:\ f''(0)=0,\ \ f'=4x^2(x-3)<0\ \text{iki yanda}\ \Rightarrow\ \text{ekstremum yok}`)
      ],
      {
        question: 'f(x) = x⁴ − 4x³ için x = 0 ve x = 3 kritik noktalarını ikinci türev testiyle sınıflandır.',
        answer: 'f″ = 12x² − 24x. f″(3) = 108 − 72 = 36 > 0: yerel minimum. f″(0) = 0: test kararsız; birinci türev 4x²(x − 3) 0’ın iki yanında negatif, ekstremum yok.',
        latex: R`f''(3)=36>0\ (\min),\qquad f''(0)=0\ (\text{kararsız}\to\text{ekstremum yok})`
      }
    ),
    'Düşey, yatay ve eğik asimptotlar': g(
      'Bir fonksiyonun tüm asimptotlarını iki yönü ayrı inceleyerek eksiksiz bulmak.',
      [
        gs('Düşey asimptot için sadeleştir ve tek taraflı limit al', 'Sadeleşmeden sonra paydada kalan ve payı sıfırlamayan kökler asimptottur.', R`\frac{2x^2+3x-1}{x+1}:\ x=-1\ \text{’de pay}=-2\ne0\ \Rightarrow\ x=-1`),
        gs('Yatay asimptot için iki yönde limit al', 'Üstel ifadelerde x → +∞ ve x → −∞ çok farklı davranır.', R`\frac{3e^x}{e^x+2}:\ \ x\to\infty:\ 3,\qquad x\to-\infty:\ 0`),
        gs('Eğik asimptot için polinom bölmesi yap', 'Bölüm asimptot, kalan/payda sıfıra giden kısımdır.', R`\frac{2x^2+3x-1}{x+1}=2x+1-\frac{2}{x+1}\ \Rightarrow\ y=2x+1`),
        gs('Rasyonel olmayanlarda m ve b limitlerini kullan', 'Köklü ifadelerde |x|’e dikkat.', R`\sqrt{x^2+4x}:\ m=\pm1,\ \ y=x+2\ (x\to\infty),\ \ y=-x-2\ (x\to-\infty)`)
      ],
      {
        question: 'f(x) = √(x² + 4x) fonksiyonunun eğik asimptotlarını bul.',
        answer: 'x → ∞: √(x² + 4x) = x√(1 + 4/x) ≈ x + 2 ⇒ y = x + 2. x → −∞: |x| = −x olduğundan ≈ −x − 2 ⇒ y = −x − 2.',
        latex: R`y=x+2\ \ (x\to+\infty),\qquad y=-x-2\ \ (x\to-\infty)`
      }
    ),
    'Eğri çiziminin bütünlüklü sırası': g(
      'Yedi adımlık eğri çizimi sırasını uygulayıp tüm bilgileri tek bir özet tabloda birleştirmek.',
      [
        gs('Tanım, simetri, kesişim', 'İlk üç adım hesap gerektirmeden iskeleti verir.', R`f(x)=\frac{x}{x^2+1}:\ D=\mathbb R,\ \text{tek},\ (0,0)`),
        gs('Asimptotlar ve uç davranış', 'Payda hiç sıfır olmuyor; derece karşılaştırması.', R`\lim_{x\to\pm\infty}\frac{x}{x^2+1}=0\ \Rightarrow\ y=0`),
        gs('f′ tablosu', 'Artan–azalan ve ekstremumlar.', R`f'=\frac{1-x^2}{(x^2+1)^2}:\ \ \max\big(1,\tfrac12\big),\ \ \min\big(-1,-\tfrac12\big)`),
        gs('f″ tablosu ve özet', 'Konkavlık ve bükümler; sonra tabloyu çiz.', R`f''=\frac{2x(x^2-3)}{(x^2+1)^3}:\ \ \text{büküm } x=0,\ \pm\sqrt3`)
      ],
      {
        question: 'f(x) = x/(x² + 1) grafiğinde x > √3 bölgesinde eğri nasıl davranır?',
        answer: 'f′ < 0 (|x| > 1) olduğundan azalır; f″ > 0 (x > √3) olduğundan yukarı konkavdır; pozitif değerlerle y = 0 asimptotuna yukarıdan yaklaşır.',
        latex: R`x>\sqrt3:\quad f'<0,\ \ f''>0,\ \ f(x)\to0^+`
      }
    ),
    'Eğik asimptotla grafiğin konumunu bulma': g(
      'Polinom bölmesiyle eğik asimptotu bulup kalan kesrin işaret tablosundan grafiğin asimptota göre konumunu belirlemek.',
      [
        gs('Polinom bölmesi yap', 'Bölüm asimptot, kalan/payda fark.', R`\frac{x^2+1}{x-1}=x+1+\frac{2}{x-1}`),
        gs('Farkın sıfırlarını ve tanımsız noktalarını bul', 'R(x) = 0 kesişim, Q(x) = 0 düşey asimptot.', R`R(x)=2\ne0\ \Rightarrow\ \text{kesişim yok};\qquad Q=0\Rightarrow x=1`),
        gs('Farkın işaret tablosunu kur', 'Her bölgede işaret: üstte mi altta mı?', R`x<1:\ \frac{2}{x-1}<0\ (\text{altta}),\qquad x>1:\ >0\ (\text{üstte})`),
        gs('Uçlardaki yaklaşma yönünü yaz', 'x → ±∞’da farkın işareti grafiğin asimptota hangi taraftan yaklaştığını söyler.', R`x\to+\infty:\ \text{yukarıdan},\qquad x\to-\infty:\ \text{aşağıdan}`)
      ],
      {
        question: 'f(x) = x³/(x² − 1) grafiği eğik asimptotunu nerede keser?',
        answer: 'x³ = x(x² − 1) + x olduğundan f(x) = x + x/(x² − 1). Asimptot y = x. Fark x/(x² − 1) yalnız x = 0’da sıfırdır; grafik asimptotu (0, 0)’da keser.',
        latex: R`f(x)-x=\frac{x}{x^2-1}=0\iff x=0`
      }
    ),
  };

  const details = {
    'Sayı kümeleri ve aralık okuma': d(
      [
        'Matematikte her işlem ancak tanımlı olduğu sayı kümesinde anlamlıdır. ℕ’de 3 − 5 yapılamaz, bu yüzden ℤ kurulur; ℤ’de 1 ÷ 2 yapılamaz, bu yüzden ℚ kurulur. Ancak ℚ bile yetmez: kenarı 1 olan karenin köşegeni √2’dir ve √2 hiçbir p/q kesrine eşit değildir. Sayı doğrusundaki bu “delikleri” dolduran küme ℝ’dir.',
        'Rasyonel ile irrasyoneli ayırmanın pratik yolu ondalık açılımdır. Rasyonel sayılar ya sonlu (0,25 = 1/4) ya da devirli (0,1212… = 12/99 = 4/33) açılıma sahiptir. Açılımı hiç devretmeyen sayılar irrasyoneldir. Rasyonel + rasyonel rasyoneldir; ama rasyonel + irrasyonel her zaman irrasyoneldir.',
        'Aralık gösterimi sonsuz sayıda reel sayıyı tek satırda paketler ve analizde her yerde kullanılır: tanım kümeleri, eşitsizlik çözümleri, artan–azalan bölgeler ve süreklilik aralıkları hep aralıkla yazılır. Bu yüzden uç noktada dâhil/hariç kararı küçük bir ayrıntı değil, sonucun kendisidir.'
      ],
      'Bir denklemin, eşitsizliğin veya fonksiyonun geçerli x kümesini yazarken ve iki koşulu “ve/veya” ile birleştirirken.',
      [
        '[a,b]: a ≤ x ≤ b kapalı aralığı; iki uç da dâhildir.',
        '(a,b): a < x < b açık aralığı; iki uç da hariçtir. [a,b) ve (a,b] yarı açık aralıklardır.',
        'A ∩ B: iki kümede de olanlar (“ve”); A ∪ B: en az birinde olanlar (“veya”).',
        'A∖B: A’da olup B’de olmayanlar; Aᶜ = ℝ∖A ise A’nın tümleyenidir.'
      ],
      'A = [−2, 5) ve B = (1, ∞) için A ∩ B, A ∪ B, A∖B ve Aᶜ kümelerini bul.',
      [
        p('Kesişim: iki aralığın ortak kısmı 1’den büyük ve 5’ten küçük sayılardır. 1, B’de olmadığı için hariç; 5, A’da olmadığı için hariçtir.', R`A\cap B=(1,5)`),
        p('Birleşim: A sol uçtan −2’yi dâhil ederek başlar, B sonsuza kadar gider; aralarında boşluk kalmaz.', R`A\cup B=[-2,\infty)`),
        p('Fark: A’dan B’deki sayıları at. Geriye −2 ile 1 arası kalır; 1, B’de olmadığı için A∖B’de kalır ve köşeli ayraç alır.', R`A\setminus B=[-2,1]`),
        p('Tümleyen: A’nın dışındaki sayılar −2’den küçükler ile 5 ve 5’ten büyüklerdir; A’da hariç olan 5, tümleyende dâhil olur.', R`A^{c}=(-\infty,-2)\cup[5,\infty)`)
      ],
      '∞ veya −∞ yanına köşeli ayraç koymak ya da tümleyen alırken uç noktanın dâhil/hariç durumunu çevirmeyi unutmak.'
    ),
    'Mutlak değer bir uzaklıktır': d(
      [
        'Mutlak değer |x|, x’in sıfıra olan uzaklığını ölçer; |x − a| ise sayı doğrusunda x ile a noktaları arasındaki mesafedir. Uzaklık negatif olamayacağı için |x| ≥ 0’dır ve |x| = 0 yalnız x = 0 iken olur.',
        '|x − a| < r eşitsizliği “a merkezine uzaklığı r’den küçük noktalar” yani (a − r, a + r) açık aralığıdır; |x − a| > r ise bu aralığın dışını, yani iki ayrı sonsuz parçayı verir. Limitin ε–δ tanımındaki 0 < |x − a| < δ yazımı da tam olarak bu dildir: “x, a’ya δ’dan yakın ama a’ya eşit değil.”',
        'Birden fazla mutlak değer olduğunda tek formül yetmez. Her mutlak değerin içini sıfır yapan noktalar sayı doğrusunu bölgelere ayırır; her bölgede içlerin işareti bilindiğinden mutlak değerler artı ya da eksi olarak açılır. Bulunan çözüm mutlaka o bölgeyle kesiştirilmelidir, yoksa bölge dışındaki sahte çözümler eklenir.'
      ],
      'Uzaklık eşitsizliklerini, iki mutlak değerli toplamları çözerken veya √(x²) içeren ifadeleri sadeleştirirken.',
      [
        '|x − a| < r ⇔ a − r < x < a + r: a merkezli r yarıçaplı açık aralık.',
        '|x − a| > r ⇔ x < a − r veya x > a + r: aralığın dışı.',
        '√(x²) = |x|: x negatifse sonuç −x’tir, x değildir.',
        'Üçgen eşitsizliği: |a + b| ≤ |a| + |b| ve ters biçimi ||a| − |b|| ≤ |a − b|.'
      ],
      '|x − 1| + |x + 2| ≤ 5 eşitsizliğini çöz.',
      [
        p('Kritik noktalar x = −2 ve x = 1’dir. Üç bölge oluşur: x < −2, −2 ≤ x < 1, x ≥ 1.', R`(-\infty,-2),\qquad [-2,1),\qquad [1,\infty)`),
        p('x < −2 bölgesinde iki iç de negatiftir; ikisini de eksiyle aç ve çözümü bölgeyle kesiştir.', R`-(x-1)-(x+2)=-2x-1\le 5\Rightarrow x\ge -3\ \Rightarrow\ [-3,-2)`),
        p('−2 ≤ x < 1 bölgesinde x − 1 negatif, x + 2 pozitiftir; toplam sabit 3 çıkar ve 3 ≤ 5 her zaman doğrudur. x ≥ 1’de ikisi de pozitiftir.', R`(1-x)+(x+2)=3\le 5\ \Rightarrow\ [-2,1),\qquad 2x+1\le 5\Rightarrow [1,2]`),
        p('Parçaları birleştir. Uzaklık yorumu da aynı sonucu verir: 1 ile −2’ye uzaklıklar toplamı 5’i geçmeyen noktalar, iki noktanın birer birim dışına kadar uzanır.', R`\text{ÇK}=[-3,-2)\cup[-2,1)\cup[1,2]=[-3,2]`)
      ],
      '√(x²) yerine doğrudan x yazmak, |u| > r eşitsizliğini −r < u < r diye araya sıkıştırmak ya da bölge bölge açarken bulunan çözümü bölgeyle kesiştirmeyi unutmak.'
    ),
    'Kompleks sayılarda işlem ve eşlenik': d(
      [
        'x² + 1 = 0 denkleminin reel sayılarda kökü yoktur; i² = −1 tanımı reel ekseni dik bir sanal eksenle tamamlayarak her polinom denkleminin kökü olan ℂ kümesini kurar. Bu genişleme “keyfi” değildir: ℂ’de toplama, çarpma ve dağılma kuralları reel sayılardaki gibi çalışmaya devam eder.',
        'Eşitlik kuralı (a + bi = c + di ⇔ a = c ve b = d) kompleks denklemlerin en güçlü aracıdır: tek bir kompleks denklem iki reel denkleme dönüşür. z̄ veya |z| içeren her denklemde z = x + iy yazıp bu kuralı uygulamak, bilinmeyeni doğrudan yalnız bırakmaya çalışmaktan çok daha güvenlidir.',
        'Bir komplekse bölmek için paydayı eşleniğiyle çarparız çünkü z·z̄ = a² + b² her zaman reel ve (z ≠ 0 için) pozitiftir. Eşleniğin işlem kuralları da işi hızlandırır: toplamın ve çarpımın eşleniği eşleniklerin toplamı ve çarpımıdır; z + z̄ = 2 Re z ve z − z̄ = 2i Im z.'
      ],
      'Kompleks sayılarla dört işlem, i’nin büyük kuvvetleri, bölme ve z̄ içeren denklemler sorulduğunda.',
      [
        'Re z = a, Im z = b: z = a + bi’nin reel ve sanal kısımları (ikisi de reel sayı).',
        'z̄ = a − bi: eşlenik; düzlemde reel eksene göre yansıma.',
        'z·z̄ = |z|² = a² + b²; 1/z = z̄/|z|² (z ≠ 0).',
        'Eşleniğin kuralları: z̄ + w̄ = (z + w)‾, z̄·w̄ = (zw)‾, z + z̄ = 2 Re z, z − z̄ = 2i Im z.'
      ],
      '2z + i·z̄ = 3 + 3i denklemini sağlayan z kompleks sayısını bul.',
      [
        p('z = x + iy yaz; eşleniği z̄ = x − iy olur. i·z̄ çarpımını aç ve i² = −1 kullan.', R`i\,\bar z=i(x-iy)=ix-i^2y=y+ix`),
        p('Sol tarafı reel ve sanal kısımlara ayır.', R`2(x+iy)+(y+ix)=(2x+y)+i(2y+x)`),
        p('Reel kısımları ve sanal kısımları ayrı ayrı eşitle; iki bilinmeyenli doğrusal sistemi çöz.', R`\begin{cases}2x+y=3\\ x+2y=3\end{cases}\ \Rightarrow\ x=1,\ y=1`),
        p('Sonuç z = 1 + i. Kontrol: 2(1 + i) + i(1 − i) = 2 + 2i + i + 1 = 3 + 3i.', R`z=1+i`)
      ],
      'Sanal kısmı bi olarak yazmak (Im z = b’dir), i² = 1 almak ya da z̄ içeren denklemde z ve z̄’yi aynı bilinmeyen gibi toplamak.'
    ),
    'Modül, argüman ve kutupsal gösterim': d(
      [
        'Kompleks düzlemde z = a + bi, (a, b) noktasıdır. Bu noktayı orijine uzaklığı r ve pozitif reel eksenle yaptığı açı θ ile tarif etmek, dik üçgen trigonometrisinin doğrudan uygulamasıdır: a = r cos θ ve b = r sin θ.',
        'Kutupsal biçimin asıl değeri çarpmada ortaya çıkar. Toplam formülleri cos(α + β) ve sin(α + β) sayesinde iki sayının çarpımı “modülleri çarp, açıları topla” kuralına iner. Yani bir sayıyla çarpmak düzlemi o sayının açısı kadar döndürmek ve modülü kadar büyütmektir. Aynı kuralı n kez uygulamak De Moivre formülünü verir.',
        'Argüman tek değil, 2π katları kadar belirsizdir; bu yüzden “esas argüman” için bir aralık seçilir. arctan(b/a) yalnız (−π/2, π/2) aralığında değer verdiğinden II. ve III. bölgelerdeki noktalarda tek başına yanlış sonuç üretir. Bölge kontrolü bu bölümün en sık puan kaybettiren adımıdır.'
      ],
      'Büyük kuvvetler, çarpım/bölüm ya da açı ve uzaklık geometrisi soran kompleks sayı sorularında.',
      [
        '|z| = r = √(a² + b²): orijine uzaklık; |z₁z₂| = |z₁||z₂|.',
        'arg z = θ: pozitif reel eksenden ölçülen açı; esas değer −π < θ ≤ π.',
        'cis θ = cos θ + i sin θ kısaltması; z = r cis θ.',
        'De Moivre: (r cis θ)ⁿ = rⁿ cis(nθ); n tam sayı (negatifse z ≠ 0).'
      ],
      '(1 − i)¹⁰ sayısını a + bi biçiminde yaz.',
      [
        p('Modül ve argümanı bul: nokta (1, −1) IV. bölgededir ve referans açı π/4’tür.', R`r=\sqrt{1+1}=\sqrt2,\qquad \theta=-\frac{\pi}{4}`),
        p('De Moivre formülünü uygula: modülün 10. kuvveti, açının 10 katı.', R`(1-i)^{10}=(\sqrt2)^{10}\Big[\cos\!\Big(-\tfrac{10\pi}{4}\Big)+i\sin\!\Big(-\tfrac{10\pi}{4}\Big)\Big]=32\Big[\cos\!\Big(-\tfrac{5\pi}{2}\Big)+i\sin\!\Big(-\tfrac{5\pi}{2}\Big)\Big]`),
        p('−5π/2 açısına 2π ekle; −π/2 elde edilir. cos(−π/2) = 0, sin(−π/2) = −1.', R`32\big[0+i(-1)\big]=-32i`),
        p('Cebirsel kontrol: (1 − i)² = 1 − 2i + i² = −2i olduğundan (1 − i)¹⁰ = (−2i)⁵ = −32 i⁵ = −32i.', R`(1-i)^{10}=\big((1-i)^2\big)^5=(-2i)^5=-32i`)
      ],
      'Argümanı yalnız arctan(b/a) ile bulmak; örneğin −1 − i için arctan(1) = π/4 yazıp III. bölgeyi gözden kaçırmak (doğrusu −3π/4).'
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
      [
        'Dizi, fonksiyon kavramının yalnız 1, 2, 3, … girdilerine kısıtlanmış hâlidir. Bu kısıtlama sayesinde “sonra gelen terim” anlamlıdır ve özyinelemeli tanımlar mümkün olur. Faiz hesabı, nüfus modelleri ve sayısal yöntemlerdeki iterasyonlar hep birer dizidir.',
        'Açık formül her terime doğrudan erişim sağlar; özyinelemeli tanım ise bir sonraki terimi üretme kuralını verir ama 100. terimi bulmak için 99 adım gerektirir. Bu yüzden özyinelemeli dizilerde ilk terimlerden bir örüntü tahmin edip tümevarımla doğrulamak çok kullanılan bir yöntemdir.',
        'Dizinin grafiği (n, aₙ) noktalarıdır, aralarında çizgi yoktur. Yine de aₙ = f(n) biçimindeki dizilerde f’nin x → ∞ davranışı dizinin davranışı hakkında bilgi verir. Bu bağlantı, monotonluk ve limit bölümlerinde türev ve L’Hôpital gibi araçları dizilere taşımamızı sağlar.'
      ],
      'Bir dizinin ilk terimleri, genel terimi, aritmetik/geometrik olup olmadığı ya da özyinelemeli tanımın açık formülü sorulduğunda.',
      [
        '(aₙ)ₙ≥₁: n = 1’den başlayan dizi; aₙ genel terimdir.',
        'aₙ₊₁ = g(aₙ): özyinelemeli kural; a₁ başlangıç değeriyle birlikte verilmelidir.',
        'Aritmetik dizi: aₙ₊₁ − aₙ = d sabit; geometrik dizi: aₙ₊₁/aₙ = r sabit.',
        '(−1)ⁿ çarpanı: işaret salınımı; tek n için −, çift n için +.'
      ],
      'a₁ = 3, aₙ₊₁ = 2aₙ − 1 dizisinin genel terimini bul ve doğrula.',
      [
        p('İlk terimleri üret: her terim bir öncekinin iki katının bir eksiğidir.', R`a_1=3,\quad a_2=5,\quad a_3=9,\quad a_4=17,\quad a_5=33`),
        p('Örüntü: terimlerden 1 çıkarınca 2, 4, 8, 16, 32 yani 2’nin kuvvetleri kalır.', R`a_n-1=2^{\,n}\ \Rightarrow\ a_n=2^{\,n}+1\quad(\text{tahmin})`),
        p('Başlangıç adımı: n = 1 için 2¹ + 1 = 3 = a₁ doğrudur.'),
        p('Tümevarım adımı: aₙ = 2ⁿ + 1 kabul edilirse kural aₙ₊₁ için de aynı formülü verir.', R`a_{n+1}=2a_n-1=2(2^{\,n}+1)-1=2^{\,n+1}+1\ \checkmark`)
      ],
      'Özyinelemeli kuralda aₙ yerine n yazmak (aₙ₊₁ = 2n − 1 gibi) ya da yalnız birkaç terime bakıp formülü doğrulamadan kesin sonuç gibi sunmak.'
    ),
    'Monotonluk: ardışık fark veya oran': d(
      [
        'Monotonluk, dizinin “tek yönde hareket ettiğini” söyler. Bu bilgi tek başına limit vermez ama sınırlılıkla birleştiğinde yakınsaklığı garanti eder (Monoton Yakınsaklık Teoremi). Bu yüzden özyinelemeli dizilerde limit hesaplamadan önce hemen her zaman monotonluk kanıtlanır.',
        'Üç testin her birinin güçlü olduğu yer farklıdır. Fark testi her dizide çalışır ama faktöriyelli ifadelerde karmaşıklaşır. Oran testi faktöriyel ve üstel terimleri kendiliğinden sadeleştirir; ancak negatif terimlerde oranın 1’den büyük olması artış anlamına gelmez (aₙ = −n örneğinde olduğu gibi). Türev testi ise aₙ’yi sürekli bir f(x)’in özel değerleri olarak görüp türevin işaret bilgisini kullanır.',
        'Sonunda monotonluk (eventually monotone) çoğu zaman yeterlidir: dizinin ilk 10 terimi nasıl davranırsa davransın limit, kuyruğun davranışıyla belirlenir. Ancak soru “dizi monoton mudur?” diye soruyorsa ilk terimler de dâhil edilir; bu ikisini ayırmak gerekir.'
      ],
      'Dizinin artan/azalan olduğunu kanıtlamak, Monoton Yakınsaklık Teoremi’ni uygulamak ya da en büyük/en küçük terimi bulmak gerektiğinde.',
      [
        'aₙ₊₁ ≥ aₙ: azalmayan (monoton artan); aₙ₊₁ > aₙ: kesin artan.',
        'aₙ₊₁ − aₙ: fark testi; işaret pozitifse artan, negatifse azalan.',
        'aₙ₊₁/aₙ: oran testi; yalnız aₙ > 0 iken 1 ile karşılaştırılır.',
        'f′(x): aₙ = f(n) için türev testi; işaret aralığı x ≥ 1 üzerinde incelenir.'
      ],
      'aₙ = 2ⁿ/n! dizisinin monotonluğunu incele.',
      [
        p('Tüm terimler pozitiftir; faktöriyel içerdiği için oran testi seçilir.', R`a_n=\frac{2^n}{n!}>0`),
        p('Oranı kur ve sadeleştir: 2ⁿ⁺¹/2ⁿ = 2 ve n!/(n + 1)! = 1/(n + 1).', R`\frac{a_{n+1}}{a_n}=\frac{2^{n+1}}{(n+1)!}\cdot\frac{n!}{2^n}=\frac{2}{n+1}`),
        p('n = 1 için oran 1’dir (a₁ = a₂ = 2); n ≥ 2 için oran 1’den küçüktür.', R`\frac{2}{n+1}\le 1\ (n\ge1),\qquad \frac{2}{n+1}<1\ (n\ge2)`),
        p('Sonuç: dizi artmayandır ve n ≥ 2’den itibaren kesin azalandır. Terimler 2, 2, 4/3, 2/3, … diye ilerler.', R`a_1=2=a_2>a_3=\tfrac43>a_4=\tfrac23>\cdots`)
      ],
      'Negatif terimli bir dizide oran testini kullanmak ya da üç terim hesaplayıp “artıyor” deyip genel kanıtı atlamak.'
    ),
    'Limit ve yakınsaklığın anlamı': d(
      [
        '“aₙ, L’ye yaklaşır” sezgisi belirsizdir: ne kadar yaklaşır, ne zaman yaklaşır? ε–N tanımı bunu bir oyun gibi kesinleştirir. Karşı taraf istediği kadar küçük bir ε hata payı seçer; biz de “şu indisten sonra bütün terimler L’ye ε’dan yakın” diyebilecek bir N bulmak zorundayız. Her ε için böyle bir N bulunabiliyorsa limit L’dir.',
        'Tanımdaki “bütün terimler” ifadesi kritiktir. Terimlerin bazılarının L’ye yaklaşması yetmez; (−1)ⁿ dizisinde terimlerin yarısı her zaman 1’dedir ama diğer yarısı −1’de kaldığı için hiçbir L için kuyruğun tamamı L’nin yakınına girmez. Alt dizi testi bu fikrin pratik sürümüdür.',
        'Yakınsak dizinin sınırlı olması da tanımdan çıkar: N’den sonraki terimler (L − 1, L + 1) içindedir, N’den önceki sonlu sayıda terimin de bir en büyüğü vardır. Tersi yanlıştır; sınırlılık yakınsaklık için gerekli ama yeterli değildir. Yeterli olması için ek koşul gerekir: monotonluk.'
      ],
      'Limiti tanımla kanıtlama, verilen ε için N bulma veya yakınsaklık/ıraksaklık kararı gerektiren sorularda.',
      [
        '|aₙ − L| < ε: n. terimin L’ye uzaklığı ε’dan küçük.',
        '∀ε > 0 ∃N: her hata payı için bir eşik indis bulunur; N, ε’a bağlıdır.',
        'aₙ → ∞: her M > 0 için bir indisten sonra bütün terimler M’den büyüktür (sonlu limit değildir).',
        'Alt dizi (a_{n_k}): indislerin artan bir seçimi; ana dizi L’ye gidiyorsa her alt dizi de L’ye gider.'
      ],
      'aₙ = (3n + 1)/(n + 2) dizisinin limitinin 3 olduğunu ε–N tanımıyla kanıtla; ε = 0,01 için N’yi bul.',
      [
        p('Hatayı hesapla: ortak paydada 3(n + 2) çıkar.', R`|a_n-3|=\left|\frac{3n+1-3n-6}{n+2}\right|=\frac{5}{n+2}`),
        p('Hatayı ε’dan küçük yapacak n koşulunu çöz.', R`\frac{5}{n+2}<\varepsilon\iff n+2>\frac5\varepsilon\iff n>\frac5\varepsilon-2`),
        p('Her ε > 0 için N’yi 5/ε − 2’den büyük bir tam sayı seçmek yeterlidir; bu tanımı sağlar.', R`N>\frac5\varepsilon-2\ \Rightarrow\ \big(n\ge N\Rightarrow |a_n-3|<\varepsilon\big)`),
        p('ε = 0,01 için 5/0,01 − 2 = 498 olur; N = 499 seçilir. Kontrol: n = 499’da hata 5/501 ≈ 0,00998 < 0,01.', R`\varepsilon=0{,}01\ \Rightarrow\ N=499`)
      ],
      'N’yi ε’dan bağımsız sabit bir sayı sanmak ya da sınırlı bir dizinin otomatik olarak yakınsak olduğunu varsaymak.'
    ),
    'Sınırlı monoton diziler ve limit hesabı': d(
      [
        'Monoton Yakınsaklık Teoremi, limitin değerini bilmeden var olduğunu gösterebilmemizi sağlar. Artan ve üstten sınırlı bir dizinin terimleri bir tavana çarpmadan sürekli yükselir; tamlık aksiyomu bu terimlerin bir en küçük üst sınırı (supremumu) olduğunu garanti eder ve dizi tam olarak bu değere yaklaşır.',
        'Özyinelemeli dizilerde aₙ₊₁ = g(aₙ) kuralında aₙ ve aₙ₊₁ yerine L yazmak cazip bir kısayoldur ama yalnız limit varsa geçerlidir. Örneğin aₙ₊₁ = −aₙ, a₁ = 1 dizisi için L = −L denklemi L = 0 verir; oysa dizi 1, −1, 1, … diye salınır ve hiç yakınsamaz. Bu yüzden önce varlık kanıtlanır, sonra denklem çözülür.',
        'Limit denklemi çoğu zaman birden fazla kök verir. Doğru kök, kanıtladığımız sınırlar ve monotonluk yönüyle belirlenir: artan bir dizinin limiti ilk terimden küçük olamaz, pozitif terimli bir dizinin limiti negatif olamaz.'
      ],
      'aₙ₊₁ = g(aₙ) biçimindeki dizilerin limiti, rasyonel genel terimlerin limiti ya da “yakınsak olduğunu gösteriniz” türü sorularda.',
      [
        'aₙ ↗ ve aₙ ≤ M ⇒ aₙ → L ≤ M: artan ve üstten sınırlı dizi yakınsar.',
        'L = g(L): limit denklemi; yalnız limit var olduğu kanıtlandıktan sonra kullanılır.',
        'Derece kuralı: eşit derece → baş katsayılar oranı; pay küçük → 0; pay büyük → ±∞.',
        'aₙ = f(n), f(x) → L (x → ∞) ⇒ aₙ → L: fonksiyon limitinden dizi limitine geçiş.'
      ],
      'a₁ = √2, aₙ₊₁ = √(2 + aₙ) dizisinin yakınsak olduğunu göster ve limitini bul.',
      [
        p('Sınırlılık (tümevarım): a₁ = √2 < 2. aₙ < 2 ise aₙ₊₁ = √(2 + aₙ) < √4 = 2 olur. Ayrıca bütün terimler pozitiftir.', R`0<a_n<2\quad\forall n`),
        p('Monotonluk: terimler pozitif olduğundan kareleri karşılaştırmak yeterlidir; çarpanlar 0 < aₙ < 2 için pozitiftir.', R`a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(1+a_n)>0\ \Rightarrow\ a_{n+1}>a_n`),
        p('Dizi artan ve üstten 2 ile sınırlıdır; Monoton Yakınsaklık Teoremi limitin var olduğunu söyler. Şimdi limit denklemini kur.', R`L=\sqrt{2+L}\ \Rightarrow\ L^2-L-2=(L-2)(L+1)=0`),
        p('Adaylar 2 ve −1. Terimler √2’den büyük ve artan olduğundan limit negatif olamaz; L = 2.', R`\lim_{n\to\infty}a_n=2`)
      ],
      'Varlığını kanıtlamadan L = g(L) denklemini çözmek ya da limit denkleminin bütün köklerini cevap olarak yazmak.'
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
      [
        'Bir fonksiyon yalnız formülden ibaret değildir; formül + tanım kümesi birlikte fonksiyonu belirler. x² fonksiyonu ℝ üzerinde bire bir değilken [0, ∞) üzerinde bire birdir. Aynı formül farklı tanım kümeleriyle farklı fonksiyonlar verir. Bu yüzden limit, süreklilik ve türev sorularının hepsi önce tanım kümesini bilmeyi gerektirir.',
        'Kısıtlar reel sayıların kendi kurallarından gelir: sıfıra bölme tanımsızdır, negatif bir sayının reel karekökü yoktur, logaritma yalnız pozitif sayılarda tanımlıdır. Her kısıt ayrı bir küme verir ve fonksiyonun çalışabilmesi için hepsinin birlikte sağlanması gerektiğinden kesişim alınır.',
        'Görüntü kümesi “fonksiyon hangi değerleri alabilir?” sorusudur. y = f(x) denklemini x için çözmek, her y için bir girdi aramak demektir; çözüm yoksa o y görüntüde değildir. Kapalı bir aralıkta sürekli bir fonksiyonun görüntüsü ise en küçük ve en büyük değeri arasındaki aralıktır; bu fikir ileride Ekstremum Değer Teoremi’yle kesinleşecektir.'
      ],
      'Bir fonksiyonla çalışmaya başlamadan önce, bileşke ve ters fonksiyon kurarken ya da “hangi değerleri alır?” sorulduğunda.',
      [
        'D_f: tanım kümesi (izinli x’ler); R_f veya f(D_f): görüntü kümesi (elde edilen y’ler).',
        '√u: u ≥ 0; ln u: u > 0; 1/v: v ≠ 0; tan x: x ≠ π/2 + kπ.',
        'Kesişim: kısıtların hepsi aynı anda; birleşim değil.',
        'f([a, b]): [a, b] girdileriyle elde edilen çıktıların kümesi.'
      ],
      'f(x) = ln(4 − x²)/√(x + 1) fonksiyonunun tanım kümesini bul.',
      [
        p('Kısıtları yaz: logaritmanın içi pozitif, kök paydada olduğu için içi sıfır olamaz ve negatif olamaz, yani kesin pozitif.', R`4-x^2>0\qquad\text{ve}\qquad x+1>0`),
        p('İlk koşul: x² < 4, yani −2 < x < 2.', R`4-x^2>0\iff x\in(-2,2)`),
        p('İkinci koşul: x > −1.', R`x+1>0\iff x\in(-1,\infty)`),
        p('Kesişimi al. Kontrol: x = 0 için ln 4/1 tanımlı; x = −1 paydayı sıfır yapar; x = 2’de logaritmanın içi 0 olur.', R`D_f=(-2,2)\cap(-1,\infty)=(-1,2)`)
      ],
      'Paydadaki kökün içine yalnız ≥ 0 koşulunu yazıp paydanın sıfır olabileceğini unutmak ya da tanım kümesi aralığını görüntü kümesi sanmak.'
    ),
    'İşlemler, bileşke ve ters fonksiyon': d(
      [
        'Bileşke, fonksiyonları zincirleme bir makine gibi bağlar: g’nin çıktısı f’nin girdisi olur. Bu yüzden g(x) değeri f’nin kabul ettiği bir sayı değilse makine durur; bileşkenin tanım kümesindeki ikinci koşul budur. Türevdeki zincir kuralı da tam olarak bu katmanlı yapıyı açmanın kuralıdır.',
        'Ters fonksiyon, f’nin yaptığını geri alır: f, x’i y’ye götürüyorsa f⁻¹, y’yi x’e geri götürür. Bunun mümkün olması için her y’nin tek bir x’ten gelmesi gerekir; bire birlik şartı buradan gelir. x² ℝ’de bire bir değildir çünkü 4 hem 2’den hem −2’den gelir; tanım kümesi [0, ∞) ile kısıtlanınca ters √x olur.',
        'f ile f⁻¹’in grafikleri y = x doğrusuna göre simetriktir, çünkü (a, b) noktası f’nin grafiğindeyse (b, a) noktası f⁻¹’in grafiğindedir. Bu simetri ters trigonometrik, logaritmik ve ters hiperbolik fonksiyonların grafiklerini çizmenin ve türevlerini bulmanın temelidir.'
      ],
      'Bileşke formülü ve tanım kümesi, ters fonksiyonun varlığı, formülü ya da tanım/görüntü kümesi sorulduğunda.',
      [
        '(f∘g)(x) = f(g(x)): önce g, sonra f; “f bileşke g” diye okunur.',
        'D_{f∘g} = {x ∈ D_g : g(x) ∈ D_f}: bileşkenin tanım kümesi.',
        'f bire bir: f(a) = f(b) ⇒ a = b; yatay doğru testi.',
        'f⁻¹: ters fonksiyon, D_{f⁻¹} = R_f ve R_{f⁻¹} = D_f; 1/f ile karıştırılmaz.'
      ],
      'f(x) = (2x − 1)/(x + 3) fonksiyonunun tersini bul, tanım kümesini yaz ve doğrula.',
      [
        p('y = f(x) yaz ve paydayla çarp; x içeren terimleri bir tarafa topla.', R`y(x+3)=2x-1\ \Rightarrow\ yx-2x=-1-3y\ \Rightarrow\ x(y-2)=-(3y+1)`),
        p('x’i yalnız bırak. y = 2 için çözüm olmadığından f’nin görüntü kümesi ℝ∖{2}’dir; bu f⁻¹’in tanım kümesidir.', R`x=\frac{3y+1}{2-y}\ \Rightarrow\ f^{-1}(x)=\frac{3x+1}{2-x},\quad x\ne2`),
        p('Doğrula: f(f⁻¹(x)) hesabında pay ve paydayı (2 − x) ile genişlet.', R`f\!\left(\frac{3x+1}{2-x}\right)=\frac{\frac{2(3x+1)}{2-x}-1}{\frac{3x+1}{2-x}+3}=\frac{6x+2-2+x}{3x+1+6-3x}=\frac{7x}{7}=x`),
        p('Özet: f: ℝ∖{−3} → ℝ∖{2} ve f⁻¹: ℝ∖{2} → ℝ∖{−3}. Tanım ve görüntü kümeleri yer değiştirmiştir.', R`D_{f^{-1}}=R_f=\mathbb{R}\setminus\{2\},\qquad R_{f^{-1}}=D_f=\mathbb{R}\setminus\{-3\}`)
      ],
      'f⁻¹(x)’i 1/f(x) sanmak, bileşkenin tanım kümesini yalnız sadeleşmiş formülden okumak ya da bire bir olmayan fonksiyonun tersini tanım kümesini kısıtlamadan yazmak.'
    ),
    'Simetri ve grafik dönüşümleri': d(
      [
        'Simetri iş yükünü yarıya indirir. Çift bir fonksiyonun grafiğini x ≥ 0 için çizip y eksenine göre yansıtmak, tek bir fonksiyonun grafiğini x ≥ 0 için çizip orijine göre döndürmek yeterlidir. İntegral ve limit hesaplarında da bu bilgi çok kullanılır.',
        'Yatay ötelemenin “ters yönde” görünmesinin nedeni basittir: y = f(x − 2) grafiğinde f’nin eski x = 0’daki değerini görmek için yeni x’in 2 olması gerekir. Yani her şey 2 birim sağda olur. Düşey öteleme ise çıktıya doğrudan eklendiği için sezgiyle aynı yöndedir.',
        'Birden fazla dönüşümde sıranın önemi şuradan gelir: −f(x) + 3 ile −(f(x) + 3) farklı grafiklerdir. Formülü içten dışa okumak doğru sırayı verir; şüphede kalındığında birkaç noktanın görüntüsünü hesaplamak her zaman en güvenli kontroldür.'
      ],
      'Grafik çizimi, tek/çift fonksiyon sorusu ya da verilen grafikten formül çıkarma gerektiğinde.',
      [
        'f(−x) = f(x): çift; grafik y eksenine göre aynadır.',
        'f(−x) = −f(x): tek; grafik orijin etrafında 180° dönmeye karşı değişmez. Tek fonksiyon 0’da tanımlıysa f(0) = 0.',
        'f(x − a): a > 0 ise sağa, a < 0 ise sola öteleme; f(x) + b: yukarı/aşağı.',
        '−f(x): x eksenine göre yansıma; f(−x): y eksenine göre yansıma.'
      ],
      'g(x) = −|x − 2| + 3 grafiğini |x| grafiğinden elde et; köşesini ve x eksenini kestiği noktaları bul.',
      [
        p('Temel grafik y = |x| köşesi (0, 0) olan V biçimidir. x − 2 içte olduğu için grafik 2 birim sağa kayar; köşe (2, 0) olur.', R`y=|x-2|`),
        p('Önündeki eksi işareti grafiği x eksenine göre yansıtır: V ters döner, köşe (2, 0)’da kalır.', R`y=-|x-2|`),
        p('+3 grafiği 3 birim yukarı taşır. Köşe (2, 3) olur ve bu fonksiyonun en büyük değeridir.', R`g(x)=-|x-2|+3\le 3,\qquad \max g=g(2)=3`),
        p('x eksenini kestiği noktalar için g(x) = 0 çöz.', R`|x-2|=3\ \Rightarrow\ x-2=\pm3\ \Rightarrow\ x=-1\ \text{veya}\ x=5`)
      ],
      'y = f(x − 2) grafiğini sola kaydırmak ya da dönüşüm sırasını karıştırıp yansımayı ötelemeden sonra yanlış yere uygulamak.'
    ),
    'Parçalı, rasyonel ve trigonometrik grafikler': d(
      [
        'Parçalı fonksiyonlar analizde süreklilik ve türevin en çok sınandığı yerdir: iki parçanın birleştiği noktada grafik kopuyor mu, köşe yapıyor mu? Bu soruları sormadan önce fonksiyonun her noktada hangi formülle hesaplandığını kesin bilmek gerekir; bir x değerine iki farklı çıktı atanamaz.',
        'Sinüs ve kosinüs birim çember üzerinde dönen bir noktanın koordinatlarıdır; bu yüzden 2π periyotludur ve −1 ile 1 arasında salınır. y = A sin(Bx + C) + D dönüşümünde A dikey esnetme (genlik), B yatay sıkıştırma (periyot 2π/|B|), C/B yatay öteleme, D dikey ötelemedir. Bu dört parametreyi okuyabilmek, grafiği tek tek nokta hesaplamadan çizmeyi sağlar.',
        'Analizde açıların radyan olmasının nedeni, sin x’in x → 0 iken x gibi davranmasıdır: sin x/x → 1 limiti yalnız radyanda geçerlidir. Derece kullanılırsa türev formüllerine π/180 çarpanı eklenir. Bu yüzden grafik okumada da kritik noktalar π cinsinden yazılır.'
      ],
      'Parçalı fonksiyon değeri, mutlak değerin açılımı ya da trigonometrik grafiğin genlik/periyot/kayma bilgisi sorulduğunda.',
      [
        'f(x) = {…, x < c; …, x ≥ c}: c noktasının değeri ≥ içeren parçadan gelir.',
        '|A|: genlik; orta doğrudan en uzak sapma.',
        'T = 2π/|B|: sin ve cos için periyot; tan için T = π/|B|.',
        '−C/B: faz kayması; pozitifse sağa, negatifse sola.'
      ],
      'y = 3 sin(2x − π/2) + 1 grafiğinin genliğini, periyodunu, faz kaymasını, görüntü kümesini ve ilk maksimum noktasını bul.',
      [
        p('B = 2’yi parantez dışına al: iç ifade 2(x − π/4) olur. Grafik y = 3 sin 2x + 1’in π/4 sağa kaymışıdır.', R`3\sin\!\left(2x-\tfrac{\pi}{2}\right)+1=3\sin\!\Big(2\big(x-\tfrac{\pi}{4}\big)\Big)+1`),
        p('Genlik ve periyodu oku.', R`|A|=3,\qquad T=\frac{2\pi}{2}=\pi`),
        p('Orta doğru y = 1 olduğundan görüntü kümesi 1 − 3 ile 1 + 3 arasıdır.', R`R=[-2,\,4]`),
        p('Sinüs, iç ifade π/2 olduğunda en büyük değerini alır: 2x − π/2 = π/2 ⇒ x = π/2. Kontrol: y(π/2) = 3 sin(π/2) + 1 = 4.', R`2x-\tfrac{\pi}{2}=\tfrac{\pi}{2}\ \Rightarrow\ x=\tfrac{\pi}{2},\qquad y_{\max}=4`)
      ],
      'Faz kaymasını −C/B yerine −C olarak okumak (burada π/2 sağa kaydırmak) ya da periyodu 2π·|B| diye hesaplamak.'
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
      [
        'Limit “fonksiyon a’ya giderken neyi hedefliyor?” sorusudur, “a’da ne değer alıyor?” sorusu değil. Türevin tanımındaki fark oranı [f(a + h) − f(a)]/h tam olarak h = 0’da tanımsızdır; buna rağmen h → 0 limiti vardır. Limitin noktanın kendisini dışarıda bırakması bu yüzden zorunludur.',
        'Tek taraflı limitler, grafiğin a noktasına soldan ve sağdan hangi yüksekliğe yaklaştığını ölçer. İki taraflı limitin olması için iki yönün aynı yüksekliğe gelmesi gerekir. Parçalı fonksiyonlarda, mutlak değerde, tamdeğer fonksiyonunda ve köklü ifadelerin tanım sınırında bu iki yön ayrı ayrı hesaplanmak zorundadır.',
        'Limitin olmadığı durumları tanımak da en az hesaplamak kadar önemlidir. Sıçramada iki yön farklı yerlere gider; düşey asimptotta değerler sınırsız büyür (bu durumda limit ±∞ diye yazılsa da sonlu bir limit yoktur); sin(1/x) gibi ifadelerde ise x → 0 iken fonksiyon −1 ile 1 arasında sonsuz kez gidip gelir ve hiçbir değere yerleşmez.'
      ],
      'Parçalı, mutlak değerli veya bir noktada tanımsız fonksiyonların limiti sorulduğunda; süreklilik sorularının ilk adımında.',
      [
        'x → a⁻: a’ya soldan (x < a) yaklaşma; x → a⁺: sağdan (x > a) yaklaşma.',
        'lim f(x) = L ⇔ sol limit = sağ limit = L.',
        'f(a): fonksiyonun a’daki değeri; limitin varlığı veya değeri için gerekmez.',
        'Doğrudan yerine koyma: yalnız f, a’da sürekliyse geçerlidir.'
      ],
      'f(x) = x² + 1 (x < 1), f(1) = 3, f(x) = 2x (x > 1) fonksiyonu için x → 1 limitini ve f(1) ile ilişkisini incele.',
      [
        p('Sol limit: x < 1 için formül x² + 1’dir ve bu polinom 1’de süreklidir.', R`\lim_{x\to1^-}f(x)=\lim_{x\to1^-}(x^2+1)=2`),
        p('Sağ limit: x > 1 için formül 2x’tir.', R`\lim_{x\to1^+}f(x)=\lim_{x\to1^+}2x=2`),
        p('İki tek taraflı limit eşit olduğundan iki taraflı limit vardır ve 2’dir.', R`\lim_{x\to1}f(x)=2`),
        p('Ancak f(1) = 3’tür. Limit (2) ile nokta değeri (3) farklıdır; grafikte (1, 2) boş, (1, 3) dolu noktadır.', R`\lim_{x\to1}f(x)=2\ne3=f(1)`)
      ],
      'Limiti hesaplarken f(a) değerini kullanmak ya da parçalı fonksiyonda yalnız bir yönü hesaplayıp iki taraflı limit ilan etmek.'
    ),
    'Belirsizlikte cebirsel sadeleştirme': d(
      [
        '0/0 neden belirsizdir? Çünkü hem pay hem payda sıfıra gidiyor ve sonuç hangisinin “daha hızlı” gittiğine bağlı. x/x → 1, x²/x → 0, x/x² → ∞ örneklerinin üçü de 0/0 biçimindedir ama limitleri farklıdır. Bu yüzden 0/0 gördüğümüzde hesap biter değil, asıl hesap başlar.',
        'Sadeleştirmenin limiti değiştirmemesinin nedeni, limitin yalnız x ≠ a değerlerine bakmasıdır. (x² − 4)/(x − 2) ile x + 2 ifadeleri x = 2 dışında her yerde eşittir; bu yüzden x → 2 limitleri de eşittir. Bu “x ≠ a için eşitlik” fikri, delikli grafikleri ve giderilebilir süreksizlikleri de açıklar.',
        'Araç seçimi ifadenin yapısından okunur. Polinomlarda a kökü olduğu için (x − a) çarpanı vardır (çarpan teoremi). Kökler varsa eşlenik, kare farkını kullanarak kökü paydan kaldırır. Kesirli ifadelerde payda eşitlemek gizli (x − a) çarpanını görünür kılar. Hepsinde amaç aynıdır: sıfır yapan ortak çarpanı bulup sadeleştirmek.'
      ],
      'Doğrudan yerine koyunca 0/0 çıkan polinom, köklü veya kesirli limitlerde (L’Hôpital öncesi ya da yerine).',
      [
        '0/0: belirsiz; ifade dönüştürülmeden karar verilemez.',
        'c/0 (c ≠ 0): belirsiz değil; sonuç tek taraflı ±∞ ya da limit yok.',
        'Çarpan teoremi: p(a) = 0 ⇒ p(x) = (x − a)q(x).',
        'Eşlenik: √u − √v ile √u + √v çarpımı u − v verir.'
      ],
      'lim[x→1] (x³ − 1)/(√x − 1) limitini hesapla.',
      [
        p('Yerine koy: pay 1 − 1 = 0, payda 1 − 1 = 0. 0/0 belirsizliği var; hem polinom hem kök içeriyor.', R`\frac{x^3-1}{\sqrt x-1}\Big|_{x=1}=\frac00`),
        p('Paydadaki kökü kaldırmak için pay ve paydayı √x + 1 ile çarp. Payda x − 1 olur.', R`\frac{(x^3-1)(\sqrt x+1)}{(\sqrt x-1)(\sqrt x+1)}=\frac{(x^3-1)(\sqrt x+1)}{x-1}`),
        p('Paydaki küp farkını çarpanlarına ayır ve ortak (x − 1) çarpanını sadeleştir (x ≠ 1).', R`\frac{(x-1)(x^2+x+1)(\sqrt x+1)}{x-1}=(x^2+x+1)(\sqrt x+1)`),
        p('Kalan ifade x = 1’de süreklidir; yerine koy.', R`\lim_{x\to1}(x^2+x+1)(\sqrt x+1)=3\cdot2=6`)
      ],
      '(x² + x − 2)/(x − 1) ifadesinde x’leri “sadeleştirip” (x + x − 2)/(−1) gibi terimler arasında sadeleştirme yapmak ya da 0/0’ı 0 veya 1 diye yazmak.'
    ),
    'Sıkıştırma ve temel trigonometrik limit': d(
      [
        'Bazı fonksiyonların limiti doğrudan hesaplanamaz ama iki iyi bilinen fonksiyon arasına sıkıştırılabilir. Alttaki ve üstteki fonksiyon aynı noktaya gidiyorsa, aradaki fonksiyonun gidecek başka yeri yoktur. Bu fikir x sin(1/x) gibi sonsuz salınan ifadeleri de kontrol altına alır: salınım sürer ama genliği sıfıra iner.',
        'sin x/x → 1 limitinin kanıtı da sıkıştırmadır. Birim çemberde 0 < x < π/2 açısı için iç üçgenin alanı (sin x)/2, daire diliminin alanı x/2, dış üçgenin alanı (tan x)/2’dir ve bunlar sıralıdır. Düzenleyince cos x ≤ sin x/x ≤ 1 çıkar; iki sınır da 1’e gider. Dilim alanı x/2 formülü radyana dayandığı için limit yalnız radyanda 1’dir.',
        'Bu limit sin’in türevinin cos olduğunun da kanıtıdır; bu yüzden trigonometrik türevlerin hepsinin temeli burasıdır. Pratikte sin(ax), tan(bx) gibi ifadelerde her trigonometrik fonksiyon için “kendi iç ifadesini” paydada oluşturmak ve kalan katsayıları dışarı toplamak yeterlidir.'
      ],
      'Salınımlı çarpan içeren limitlerde, sin/tan içeren 0/0 belirsizliklerinde ve sin x/x tipi kalıplarda.',
      [
        'g ≤ f ≤ h ve g, h → L ⇒ f → L (sıkıştırma teoremi).',
        '|sin θ| ≤ 1, |cos θ| ≤ 1: sınırlı çarpanlar; sıfıra giden bir çarpanla çarpılınca sonuç sıfıra gider.',
        'sin u/u → 1, tan u/u → 1 (u → 0, radyan).',
        'sin(ax)/sin(bx) → a/b: her sin kendi iç ifadesiyle eşleştirilir.'
      ],
      'lim[x→0] sin²(2x)/(x·tan(3x)) limitini hesapla.',
      [
        p('Yerine koyma 0/0 verir. sin²(2x) için iki tane (2x) paydası oluştur; bunun için 4x² ile çarp ve böl.', R`\frac{\sin^2 2x}{x\tan3x}=\left(\frac{\sin2x}{2x}\right)^{2}\cdot\frac{4x^2}{x\tan3x}`),
        p('Kalan kesri sadeleştir: 4x²/(x tan 3x) = 4x/tan(3x).', R`\frac{4x^2}{x\tan3x}=\frac{4x}{\tan3x}=\frac43\cdot\frac{3x}{\tan3x}`),
        p('Her temel oran 1’e gider: sin(2x)/(2x) → 1 ve 3x/tan(3x) → 1.', R`\left(\frac{\sin2x}{2x}\right)^{2}\to1,\qquad \frac{3x}{\tan3x}\to1`),
        p('Çarpım kuralıyla sonuç.', R`\lim_{x\to0}\frac{\sin^22x}{x\tan3x}=1\cdot\frac43\cdot1=\frac43`)
      ],
      'sin(5x)/x limitini 1 sanmak (iç ifade 5x ile payda x eşleşmiyor) ya da x → ∞ iken de sin x/x → 1 kuralını kullanmak (orada limit 0’dır).'
    ),
    'Epsilon–delta ile kesin tanım': d(
      [
        '“x, a’ya yaklaştıkça f(x), L’ye yaklaşır” cümlesi sezgiseldir ama bir kanıtta kullanılamaz: ne kadar yaklaşmak yeter? ε–δ tanımı bunu bir meydan okumaya çevirir. Karşı taraf istediği kadar küçük bir ε hata payı verir; biz de girdiyi a’ya δ kadar yakın tutmanın çıktıyı L’ye ε kadar yakın tutacağını göstermek zorundayız.',
        'δ’nın x’e bağlı olamamasının nedeni, δ’nın bir pencere genişliği olmasıdır: pencere seçildikten sonra içindeki bütün x’ler aynı anda kontrol edilmelidir. δ = ε/x gibi bir seçim her x için farklı bir pencere demektir, yani hiç pencere seçilmemiştir.',
        'Doğrusal olmayan fonksiyonlarda |x² − 9| = |x − 3|·|x + 3| gibi bir ayrıştırmada |x + 3| değişkendir. Hile, δ’yı önce 1 ile sınırlamaktır: bu, x’i a’nın 1 birim yakınında tutar ve değişken çarpanı bir sabite bağlar. Sonra iki koşul min ile birleştirilir. Bu iki aşamalı seçim, sınavlarda en sık sorulan ε–δ kalıbıdır.'
      ],
      'Bir limitin tanımla kanıtlanması istendiğinde ya da verilen ε için uygun δ’nın bulunması sorulduğunda.',
      [
        'ε: çıktıdaki izin verilen hata payı (y ekseninde şerit genişliği).',
        'δ: girdideki yakınlık (x ekseninde pencere genişliği); ε’a bağlı, x’e bağlı değil.',
        '0 < |x − a|: x = a noktası dışarıda bırakılır.',
        'min(1, ε/K): iki koşulu birden sağlayan δ seçimi.'
      ],
      'lim[x→3] x² = 9 olduğunu ε–δ tanımıyla kanıtla.',
      [
        p('Hatayı çarpanlarına ayır; |x − 3| çarpanı ortaya çıkar.', R`|x^2-9|=|x-3|\cdot|x+3|`),
        p('δ ≤ 1 seçersek |x − 3| < 1, yani 2 < x < 4 olur ve |x + 3| < 7 elde edilir.', R`|x-3|<1\ \Rightarrow\ 5<x+3<7\ \Rightarrow\ |x+3|<7`),
        p('İki koşulu birleştiren δ’yı seç.', R`\delta=\min\!\Big(1,\ \frac{\varepsilon}{7}\Big)`),
        p('Kanıt: 0 < |x − 3| < δ ise hem |x + 3| < 7 hem |x − 3| < ε/7 doğrudur; çarpımları ε’dan küçüktür.', R`|x^2-9|=|x-3||x+3|<\frac{\varepsilon}{7}\cdot7=\varepsilon\qquad\blacksquare`)
      ],
      'δ = ε/|x + 3| gibi x’e bağlı bir δ yazmak ya da δ ≤ 1 kısıtını koymadan |x + 3| için sabit bir sınır varsaymak.'
    ),
    'Sonsuz limit ve sonsuzda limit': d(
      [
        '“lim = ∞” yazmak bir limitin var olduğu anlamına gelmez; aksine, sonlu bir limit olmadığını ve bunun belirli bir biçimde (sınırsız büyüyerek) gerçekleştiğini söyler. Bu yazım, grafiğin düşey asimptota nasıl yaklaştığını anlatan bilgi taşıdığı için kullanılır.',
        'Sayı/0 durumunda payda küçüldükçe bölüm büyür; tek soru işarettir. Paydanın 0⁺ mı 0⁻ mı olduğu, x’in a’nın sağında mı solunda mı olduğuna ve paydadaki çarpanların katlılığına bağlıdır. Çift kuvvetli (x − a)² çarpanı iki yönden de pozitif kalır; bu durumda iki yön aynı sonsuza gider.',
        'Sonsuzda limitin mantığı “büyük x’te küçük terimler önemsizleşir”dir. 1/x, 1/x² gibi terimler sıfıra gider; pay ve paydayı baskın terime bölmek bu terimleri görünür kılar. Bu yaklaşım rasyonel fonksiyonların yatay asimptotlarını, üstel ve logaritmik fonksiyonların uç davranışlarını belirler ve eğri çiziminin temel adımıdır.'
      ],
      'Düşey asimptot ve yönlü işaret soruları ile x → ±∞ iken limit ve yatay asimptot sorularında.',
      [
        'x → a⁺: f(x) → +∞: x = a’nın sağında grafik yukarı doğru sınırsız çıkar.',
        'c/0⁺ = +∞ (c > 0), c/0⁻ = −∞ (c > 0); c < 0 ise işaretler ters döner.',
        'x → ∞: 1/xⁿ → 0, e⁻ˣ → 0, arctan x → π/2.',
        '∞ − ∞, ∞/∞, 0·∞: belirsiz; dönüştürmeden sonuç yazılmaz.'
      ],
      'f(x) = (x − 3)/(x² − 4) fonksiyonunun x = 2 çevresindeki davranışını incele.',
      [
        p('Yerine koy: pay 2 − 3 = −1, payda 0. Sayı/0 biçiminde; sonuç sonsuz olacaktır.', R`\frac{x-3}{(x-2)(x+2)},\qquad \text{pay}\to-1,\ \ \text{payda}\to0`),
        p('Sağdan: x biraz 2’den büyükse x − 2 > 0 ve x + 2 ≈ 4 > 0; payda 0⁺.', R`\lim_{x\to2^+}\frac{x-3}{x^2-4}=\frac{-1}{0^+}=-\infty`),
        p('Soldan: x biraz 2’den küçükse x − 2 < 0; payda 0⁻.', R`\lim_{x\to2^-}\frac{x-3}{x^2-4}=\frac{-1}{0^-}=+\infty`),
        p('İki yön farklı sonsuzlara gittiği için iki taraflı limit yoktur (+∞ ya da −∞ diye de yazılamaz). x = 2 düşey asimptottur.', R`x=2:\ \text{düşey asimptot},\qquad \lim_{x\to2}f(x)\ \text{yok}`)
      ],
      'Sayı/0 gördüğünde işaret incelemeden “+∞” yazmak ya da ∞ − ∞ = 0, ∞/∞ = 1 gibi sayı aritmetiği yapmak.'
    ),
    'Sonsuzda rasyonel fonksiyonlar ve derece karşılaştırması': d(
      [
        'x = 1000 için 3x² + 5x + 7 = 3.005.007 olur; bunun 3.000.000’u yalnız 3x² teriminden gelir. x büyüdükçe bu oran %100’e yaklaşır. Rasyonel ifadelerde pay ve paydanın baş terimleri dışındaki her şeyin önemsizleşmesi bu gözleme dayanır.',
        'Paydanın en büyük kuvvetine bölmek bu sezgiyi kesin hâle getirir: her küçük terim c/xᵏ biçimine dönüşür ve sıfıra gider. Geriye yalnız baş katsayılar ve (n > m ise) bir xⁿ⁻ᵐ kuvveti kalır.',
        'Payın derecesi büyük olduğunda işaret iki şeye bağlıdır: aₙ/bₘ oranının işareti ve xⁿ⁻ᵐ’nin x → −∞ iken işareti. xⁿ⁻ᵐ çift kuvvetse iki uçta da pozitif, tek kuvvetse x → −∞ iken negatiftir. Bu ayrıntı atlandığında sınavlarda en sık yapılan hata olan “iki yönde de +∞” cevabı ortaya çıkar.'
      ],
      'x → ±∞ iken rasyonel fonksiyon limiti, yatay asimptot ya da grafiğin uç davranışı sorulduğunda.',
      [
        'n = deg P, m = deg Q: pay ve paydanın dereceleri.',
        'aₙ, bₘ: baş katsayılar (en yüksek kuvvetin katsayısı).',
        '∼: “büyük |x| için aynı davranır” anlamında asimptotik eşdeğerlik.',
        'y = L: x → ±∞ limiti sonlu L ise yatay asimptot.'
      ],
      'lim[x→−∞] (1 − 4x³)/(x² + x) limitini bul.',
      [
        p('Baş terimleri belirle: pay −4x³ (derece 3), payda x² (derece 2). Payın derecesi büyük; limit sonsuz olacak.', R`n=3>m=2`),
        p('Pay ve paydayı x² ile böl.', R`\frac{1-4x^3}{x^2+x}=\frac{\frac{1}{x^2}-4x}{1+\frac1x}`),
        p('Payda 1’e gider. Pay −4x + (küçük terim) gibi davranır; x → −∞ iken −4x → +∞.', R`\frac{1}{x^2}\to0,\quad \frac1x\to0,\quad -4x\ \xrightarrow{x\to-\infty}\ +\infty`),
        p('Sonuç: limit +∞’dur; bu yönde yatay asimptot yoktur. (x → +∞ iken ise −∞ olur.)', R`\lim_{x\to-\infty}\frac{1-4x^3}{x^2+x}=+\infty,\qquad \lim_{x\to+\infty}=-\infty`)
      ],
      'Payın derecesi büyükken baş katsayıların oranını sonuç olarak yazmak ya da x → −∞ yönünde tek kuvvetin işaret değiştirdiğini unutmak.'
    ),
    'Negatif sonsuzda kökten mutlak değer çıkarma': d(
      [
        '√(x²) = x eşitliği yalnız x ≥ 0 için doğrudur. x = −3 alırsak √9 = 3 = |−3| olur, −3 değil. Negatif sonsuzda limit hesaplarken x’in her zaman negatif olduğunu unutmak, bu küçük ayrıntıyı tüm sonucu ters çeviren bir hataya dönüştürür.',
        'Kökten çıkan |x| ile paydadaki x bölündüğünde geriye |x|/x kalır. Bu oran pozitif x’lerde 1, negatif x’lerde −1’dir. Bu yüzden √(x² + 1)/x gibi bir fonksiyonun grafiği sağda y = 1’e, solda y = −1’e yaklaşır: aynı fonksiyonun iki farklı yatay asimptotu vardır.',
        'Bu durum köklü ifadeler dışında da görülür: arctan x’in iki ucu ±π/2, eˣ’in sol ucu 0 iken sağ ucu ∞’dur. Ders kapsamında “yatay asimptotları bulun” sorusu bu yüzden her zaman iki ayrı limit hesabı ister.'
      ],
      'Kök içeren bir ifadenin x → −∞ limiti ya da iki uçta farklı olabilecek yatay asimptotlar sorulduğunda.',
      [
        '√(x²) = |x|: kök negatif olamaz; x negatifse −x’tir.',
        '|x|/x = −1 (x < 0): sol uçta işaret çeviren çarpan.',
        '√(x⁴) = x²: çift kuvvetin kökü zaten pozitiftir; işaret sorunu çıkmaz.',
        '√(x⁶) = |x³|: tek kuvvet dışarı çıktığında mutlak değer gerekir.'
      ],
      'lim[x→−∞] (√(9x² + 1) − x)/(2x + 5) limitini hesapla.',
      [
        p('Kökten x² çıkar; x → −∞ olduğundan |x| = −x yaz.', R`\sqrt{9x^2+1}=|x|\sqrt{9+\tfrac{1}{x^2}}=-x\sqrt{9+\tfrac{1}{x^2}}`),
        p('Payı ortak −x parantezine al, paydayı x parantezine al.', R`\frac{-x\sqrt{9+\frac1{x^2}}-x}{2x+5}=\frac{-x\left(\sqrt{9+\frac1{x^2}}+1\right)}{x\left(2+\frac5x\right)}`),
        p('x’ler sadeleşir; kalan ifadede küçük terimler sıfıra gider.', R`\frac{-\left(\sqrt{9+\frac{1}{x^2}}+1\right)}{2+\frac5x}\ \to\ \frac{-(3+1)}{2}`),
        p('Sonuç −2’dir. (Aynı ifadenin x → +∞ limiti ise (3 − 1)/2 = 1 olur.)', R`\lim_{x\to-\infty}\frac{\sqrt{9x^2+1}-x}{2x+5}=-2`)
      ],
      'x → −∞ iken √(x²)’yi x olarak sadeleştirip limitin işaretini ters bulmak; özellikle iki yatay asimptotlu soruda tek asimptot yazmak.'
    ),
    'Sonsuzda köklü fark ve eşlenik': d(
      [
        '√(x² + 4x)’i x ile yaklaşık olarak değiştirmek baş terim için doğrudur ama farkta baş terimler birbirini götürdüğü için bir sonraki terimin etkisi belirleyici olur. Gerçekte √(x² + 4x) = x√(1 + 4/x) ≈ x(1 + 2/x) = x + 2 olduğundan fark 2’ye gider. Eşlenik bu ikinci dereceden etkiyi cebirsel olarak görünür kılar.',
        'Eşlenik çarpımı ∞ − ∞ belirsizliğini ∞/∞ belirsizliğine çevirir; ikincisi derece karşılaştırmasıyla kolayca çözülür. Böylece zor bir problem önceki bölümlerde öğrenilen bir probleme indirgenmiş olur.',
        'Genel bir kalıp akılda tutulabilir: x → ∞ iken √(x² + bx + c) − x → b/2. Bu kalıp aynı zamanda eğik asimptot hesabında da çıkar: √(x² + bx) fonksiyonunun sağdaki eğik asimptotu y = x + b/2’dir. Kalıp bir kontrol aracıdır, sınavda yine de eşlenik adımları gösterilmelidir.'
      ],
      'İki köklü terimin ya da bir kök ile bir polinomun farkının x → ±∞ limitinde (∞ − ∞ belirsizliği).',
      [
        '∞ − ∞: belirsiz; sonuç 0, sayı veya ±∞ olabilir.',
        '√A − √B = (A − B)/(√A + √B): eşlenik dönüşümü.',
        'A − B: baş terimler sadeleştikten sonra kalan düşük dereceli ifade.',
        '√(x² + bx + c) − x → b/2 (x → ∞): hızlı kontrol kalıbı.'
      ],
      'lim[x→−∞] (x + √(x² + 2x)) limitini hesapla.',
      [
        p('x → −∞ iken x → −∞ ve kök → +∞; ∞ − ∞ belirsizliği vardır. Eşlenik x − √(x² + 2x) ile genişlet.', R`x+\sqrt{x^2+2x}=\frac{x^2-(x^2+2x)}{x-\sqrt{x^2+2x}}=\frac{-2x}{x-\sqrt{x^2+2x}}`),
        p('Paydadaki kökten |x| çıkar; x < 0 olduğundan |x| = −x.', R`\sqrt{x^2+2x}=-x\sqrt{1+\tfrac2x}\ \Rightarrow\ x-\sqrt{x^2+2x}=x\Big(1+\sqrt{1+\tfrac2x}\Big)`),
        p('Pay ve paydadaki x’i sadeleştir.', R`\frac{-2x}{x\left(1+\sqrt{1+\frac2x}\right)}=\frac{-2}{1+\sqrt{1+\frac2x}}`),
        p('2/x → 0 olduğundan limit −2/2 = −1’dir.', R`\lim_{x\to-\infty}\Big(x+\sqrt{x^2+2x}\Big)=-1`)
      ],
      '∞ − ∞ = 0 kabul etmek ya da eşlenikten sonra x → −∞ yönünde kökten çıkan |x|’i +x yazıp sonucu +1 bulmak.'
    ),
    'Sonsuzda sıkıştırma ve yatay asimptot': d(
      [
        'sin x’in x → ∞ limiti yoktur çünkü −1 ile 1 arasında sonsuz kez gidip gelir. Ama sin x/x’in limiti vardır: salınım sürer, fakat genliği 1/x ile küçülür. Grafikte bu, giderek daralan bir huni içinde salınan bir eğridir ve huninin iki kenarı (±1/x) sıfıra yaklaşır.',
        'Kural genel bir ilkeye dayanır: sınırlı × sıfıra giden = sıfıra giden. Bu ilke sinüs, kosinüs, (−1)ⁿ ve tamdeğer gibi kontrolü zor ifadeleri tek bir eşitsizlikle halleder. Bölüm biçimindeki ifadelerde önce baskın terime bölmek, salınımlı terimleri bu ilkenin uygulanabileceği sin x/x, cos x/x biçimlerine getirir.',
        'Yatay asimptot bir “son davranış” bilgisidir. Düşey asimptotta grafik çizgiye hiç ulaşamaz, oysa yatay asimptot sonlu bölgede kesilebilir; f(x) = sin x/x grafiği y = 0 doğrusunu her kπ noktasında keser ama yine de y = 0 yatay asimptottur.'
      ],
      'sin, cos veya tamdeğer içeren ifadelerin x → ±∞ limitinde ve yatay asimptot sorularında.',
      [
        '|sin x| ≤ 1, |cos x| ≤ 1: salınımlı terimlerin sınırı.',
        'Sınırlı × (→ 0) = (→ 0): sıkıştırmanın en sık kullanılan biçimi.',
        '⌊x⌋: tamdeğer; x − 1 < ⌊x⌋ ≤ x.',
        'y = L yatay asimptot: grafik bu doğruyu kesebilir; yalnız uç davranışı belirtir.'
      ],
      'lim[x→∞] (3x + 2 sin x)/(x + cos x) limitini bul ve yatay asimptotu yaz.',
      [
        p('Pay ve payda x gibi büyür; ikisini de x ile böl.', R`\frac{3x+2\sin x}{x+\cos x}=\frac{3+2\cdot\frac{\sin x}{x}}{1+\frac{\cos x}{x}}`),
        p('Salınımlı kalıntıları sıkıştır: x > 0 için |sin x/x| ≤ 1/x ve |cos x/x| ≤ 1/x.', R`-\frac1x\le\frac{\sin x}{x}\le\frac1x,\qquad -\frac1x\le\frac{\cos x}{x}\le\frac1x`),
        p('Sınırlar sıfıra gittiği için iki kalıntı da sıfıra gider.', R`\frac{\sin x}{x}\to0,\qquad \frac{\cos x}{x}\to0`),
        p('Bölüm kuralı: payda 1’e gider (sıfır değil). Limit 3’tür ve y = 3 sağdaki yatay asimptottur.', R`\lim_{x\to\infty}\frac{3x+2\sin x}{x+\cos x}=\frac{3+0}{1+0}=3`)
      ],
      'sin x’in x → ∞ limitini “1” veya “0” sanmak ya da L’Hôpital uygulamaya çalışmak (türev oranı 3 + 2cos x/(1 − sin x) salınır ve sonuç vermez).'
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
      [
        'Süreklilik, “limit = değer” eşitliğidir: fonksiyonun bir noktaya yaklaşırken hedeflediği yer ile o noktada gerçekten bulunduğu yer aynıdır. Grafikte bu kalemi kaldırmadan çizebilmek olarak hissedilir; ama kanıtta sezgi değil, üç koşulun açıkça doğrulanması gerekir.',
        'Sürekli fonksiyonların kataloğu ve işlem kuralları, her noktada limit hesabı yapmaktan kurtarır. sin(x² + 1)·e^x gibi bir ifade, sürekli fonksiyonların çarpımı ve bileşkesi olduğu için her yerde süreklidir. Bu yüzden asıl iş, kataloğun dışında kalan şüpheli noktaları (payda sıfırları, parçalı birleşmeler, tanım sınırları) bulmaktır.',
        'Bileşke kuralı limit ile sürekli fonksiyonun yer değiştirebileceğini söyler: lim √(g(x)) = √(lim g(x)). Bu özellik, ileride ln ve üstel fonksiyonlarla kurulan 1^∞ gibi belirsizliklerin çözümünde (önce ln al, limiti hesapla, sonra e üzerine geri dön) temel adımdır.'
      ],
      'Bir fonksiyonun süreklilik kümesi, bir noktada sürekli olup olmadığı ya da limitin yerine koyarak bulunabilirliği sorulduğunda.',
      [
        'f ∈ C[a, b]: f, [a, b] kapalı aralığında süreklidir.',
        'lim[x→a⁺] f(x) = f(a): sağdan süreklilik; soldan süreklilik benzer.',
        'Sürekli ± sürekli, sürekli · sürekli, sürekli/sürekli (payda ≠ 0) ve sürekli ∘ sürekli yine süreklidir.',
        'lim f(g(x)) = f(lim g(x)): f limit noktasında sürekliyse geçerli.'
      ],
      'f(x) = √(x − 1)/(x² − 9) fonksiyonunun sürekli olduğu kümeyi bul ve x = 1’deki davranışını açıkla.',
      [
        p('Tanım kümesi: kökün içi x − 1 ≥ 0, payda x² − 9 ≠ 0. x = −3 zaten x ≥ 1 dışında; geriye x ≠ 3 kalır.', R`D_f=[1,3)\cup(3,\infty)`),
        p('Pay (kök) ve payda (polinom) tanım kümelerinde süreklidir; bölüm, payda sıfır olmayan her yerde süreklidir.', R`f\ \text{sürekli: }(1,3)\cup(3,\infty)`),
        p('x = 1 sol uçtur; soldan değer yoktur. Sağdan limit f(1)’e eşit olduğundan f, 1’de sağdan süreklidir.', R`\lim_{x\to1^+}\frac{\sqrt{x-1}}{x^2-9}=\frac{0}{-8}=0=f(1)`),
        p('x = 3’te f tanımsızdır ve pay √2 ≠ 0 olduğundan sonsuz süreksizlik vardır. Sonuç: f, [1, 3) ∪ (3, ∞) üzerinde süreklidir.', R`\lim_{x\to3^\pm}f(x)=\pm\infty,\qquad f\in C\big([1,3)\cup(3,\infty)\big)`)
      ],
      'Tanım kümesinin dışındaki bir noktayı “süreksizlik noktası” diye listelemek ya da kapalı aralığın ucunda iki taraflı limit aramak.'
    ),
    'Süreksizlik çeşitleri': d(
      [
        'Süreksizlikleri sınıflandırmak, “neyin bozulduğunu” anlamaktır. Giderilebilir süreksizlikte bozulan yalnız tek bir değerdir; fonksiyonun gidişatı kusursuzdur. Sıçramada fonksiyonun iki yanı farklı yüksekliklere bağlanır. Sonsuz süreksizlikte fonksiyon patlar, salınımlıda ise hiçbir yere yerleşemez.',
        'Bu ayrım pratik bir soruya cevap verir: “f(a) için uygun bir değer seçerek fonksiyonu sürekli yapabilir miyiz?” Yalnız giderilebilir türde cevap evettir, çünkü yalnız orada hedeflenen sonlu ve tek bir değer vardır. Sınav sorularında “k ne olmalı ki f sürekli olsun?” sorusu bu türün onarımıdır.',
        'Tek taraflı limitler sınıflandırmanın anahtarıdır. Yalnız iki taraflı limite bakıp “limit yok” demek, sıçrama ile sonsuz süreksizliği ve salınımı birbirinden ayırmaz. Her aday noktada sağ ve sol limitleri ayrı ayrı yazmak hem türü hem de grafiğin o noktadaki görünümünü belirler.'
      ],
      'Bir fonksiyonun süreksizlik noktalarının türünün sorulduğu, onarılabilir süreksizliklerin giderilmesinin istendiği sorularda.',
      [
        'Giderilebilir: delik; limit sonlu ve tek, f(a) yanlış veya tanımsız.',
        'Sıçrama: sol ve sağ limit sonlu ama farklı (⌊x⌋, işaret fonksiyonu).',
        'Sonsuz: en az bir yanda ±∞; düşey asimptot.',
        'Salınımlı: limit sonsuz salınım nedeniyle yok (sin(1/x)).'
      ],
      'f(x) = (x² − x)/(x² − 1) fonksiyonunun süreksizlik noktalarını sınıflandır.',
      [
        p('Payda x² − 1 = 0 ⇒ x = ±1 adaylardır. Pay ve paydayı çarpanlarına ayır.', R`f(x)=\frac{x(x-1)}{(x-1)(x+1)}`),
        p('x ≠ 1 için ortak çarpan sadeleşir; limit hesapları için bu sade biçim kullanılır.', R`f(x)=\frac{x}{x+1}\qquad(x\ne\pm1)`),
        p('x = 1: limit sonlu ve tektir ama f(1) tanımsız. Giderilebilir süreksizlik; f(1) = 1/2 tanımlanırsa sürekli olur.', R`\lim_{x\to1}\frac{x}{x+1}=\frac12`),
        p('x = −1: pay −1’e, payda 0’a gider. Pay negatif olduğu için sağda (payda 0⁺) −∞, solda (payda 0⁻) +∞ çıkar. Sonsuz süreksizlik; x = −1 düşey asimptottur.', R`\lim_{x\to-1^+}\frac{x}{x+1}=\frac{-1}{0^+}=-\infty,\qquad \lim_{x\to-1^-}\frac{x}{x+1}=\frac{-1}{0^-}=+\infty`)
      ],
      'Her payda sıfırını düşey asimptot sanıp sadeleşen çarpanın verdiği deliği gözden kaçırmak ya da sıçrama süreksizliğini f(a) değiştirerek “gidermeye” çalışmak.'
    ),
    'Parçalı fonksiyonda parametre seçimi': d(
      [
        'Parçalı fonksiyonda her parça kendi aralığında genellikle zaten süreklidir (polinom, trigonometrik ifade vb.). Sorun yalnız birleşme noktalarındadır: iki farklı formül aynı noktada buluşmak zorundadır. Parametreler bu buluşmayı sağlamak için ayarlanan serbest sayılardır.',
        'Bir birleşme noktası tek bir denklem üretir (sol limit = sağ limit = değer; değer genellikle parçalardan birine ait olduğundan pratikte tek eşitlik kalır). Bu yüzden bir bilinmeyen için bir birleşme yeterlidir; iki bilinmeyen için iki birleşme ya da ek bir koşul (örneğin türevlenebilirlik) gerekir. Denklem sayısı bilinmeyen sayısından azsa sonsuz çözüm, fazlaysa çelişki çıkabilir.',
        '0/0 içeren parça ile tek bir noktadaki k değeri kalıbı, giderilebilir süreksizliğin onarılmasıdır: k, fonksiyonun o noktada “olması gereken” değerdir, yani limittir. Bu kalıpta limit hesabı sin u/u, eşlenik veya çarpanlara ayırma gerektirebilir.'
      ],
      'Parçalı fonksiyonun sürekli olması için parametre bulunması, “f her yerde sürekli olacak şekilde a, b’yi bulunuz” türü sorularda.',
      [
        'f_sol, f_sağ: birleşme noktasının solunda ve sağında geçerli formüller.',
        'Birleşme denklemi: f_sol(a) = f_sağ(a) (sürekli parçalar için limitler doğrudan değerdir).',
        'k = lim f(x): tek noktada tanımlı değer, giderilebilir süreksizliği onarır.',
        'Geri kontrol: bulunan değerleri yerine koyarak eşitliği doğrulama.'
      ],
      'f(x) = ax + 1 (x < 1), x² + b (1 ≤ x ≤ 2), 3x − a (x > 2) fonksiyonu her yerde sürekli olacak şekilde a ve b’yi bul.',
      [
        p('x = 1 birleşmesi: sol limit ax + 1’den, değer ve sağ limit x² + b’den gelir.', R`a\cdot1+1=1^2+b\ \Rightarrow\ a=b`),
        p('x = 2 birleşmesi: değer ve sol limit x² + b’den, sağ limit 3x − a’dan gelir.', R`2^2+b=3\cdot2-a\ \Rightarrow\ a+b=2`),
        p('Sistemi çöz.', R`a=b,\ \ a+b=2\ \Rightarrow\ a=b=1`),
        p('Geri kontrol: x = 1’de sol 1 + 1 = 2, değer 1 + 1 = 2; x = 2’de değer 4 + 1 = 5, sağ 6 − 1 = 5. Her parça kendi aralığında polinom olduğundan f her yerde süreklidir.', R`f(1^-)=f(1)=2,\qquad f(2)=f(2^+)=5`)
      ],
      'Sol limiti hesaplarken eşitliği içeren (sağdaki) formülü kullanmak ya da iki parametre için tek denklem yazıp keyfî bir değer seçmek.'
    ),
    'Ara Değer Teoremi ve kök varlığı': d(
      [
        'Birçok denklemin kökünü kapalı formülle bulamayız: cos x = x ya da x⁵ + x − 1 = 0 gibi. ADT, kökü hesaplamadan var olduğunu göstermeyi sağlar. Bu bir varlık teoremidir; “nerede” sorusuna değil, “var mı” sorusuna cevap verir.',
        'Teoremin kalbi sürekliliktir ve bu da reel sayıların tamlığına dayanır. Rasyonel sayılarda çalışan bir “süreklilik” bile x² − 2 fonksiyonunun [1, 2] üzerinde sıfırı geçmesini sağlayamaz çünkü √2 rasyonel değildir. Reel sayılarda boşluk olmadığı için eğri sıfır çizgisini mutlaka bir noktada keser.',
        'İkiye bölme yöntemi ADT’nin algoritmik hâlidir: her adımda yeni bir kapalı aralığa ADT uygulanır. n adım sonra kök, uzunluğu (b − a)/2ⁿ olan bir aralığa hapsolur. Teklik için ADT yetmez; türev konusunda göreceğimiz monotonluk (f′ > 0 veya f′ < 0) ya da Rolle Teoremi ek gerekçe olarak kullanılır.'
      ],
      '“Denklemin (a, b) aralığında en az bir kökü olduğunu gösteriniz” türü sorularda ve kökün yaklaşık yerinin istendiği durumlarda.',
      [
        'f ∈ C[a, b]: f, [a, b] kapalı aralığında süreklidir (ADT’nin şartı).',
        'f(a)·f(b) < 0: uç değerler zıt işaretli.',
        '∃c ∈ (a, b): en az bir c vardır (tek olduğu söylenmez).',
        'İkiye bölme: m = (a + b)/2; f(a)·f(m) < 0 ise [a, m], değilse [m, b] seçilir.'
      ],
      'cos x = x denkleminin (0, π/2) aralığında tam olarak bir çözümü olduğunu göster ve kökü bir adımda daralt.',
      [
        p('g(x) = cos x − x tanımla. g, sürekli fonksiyonların farkı olduğundan [0, π/2] üzerinde süreklidir.', R`g(x)=\cos x-x\in C\big[0,\tfrac{\pi}{2}\big]`),
        p('Uçlarda işaret: g(0) = 1 > 0 ve g(π/2) = 0 − π/2 < 0. ADT en az bir kök verir.', R`g(0)\,g\big(\tfrac{\pi}{2}\big)=1\cdot\big(-\tfrac{\pi}{2}\big)<0\ \Rightarrow\ \exists c:\ g(c)=0`),
        p('Teklik: g′(x) = −sin x − 1 < 0 (aralıkta sin x > −1). g kesin azalan olduğu için sıfırı en fazla bir kez geçer.', R`g'(x)=-\sin x-1<0\ \ \big(0<x<\tfrac{\pi}{2}\big)\ \Rightarrow\ \text{tek kök}`),
        p('İkiye bölme: g(π/4) = √2/2 − π/4 ≈ 0,707 − 0,785 < 0. İşaret değişimi [0, π/4] yarısında; kök (0, π/4) içindedir (gerçekte c ≈ 0,739).', R`g\big(\tfrac{\pi}{4}\big)<0<g(0)\ \Rightarrow\ c\in\big(0,\tfrac{\pi}{4}\big)`)
      ],
      'Süreksiz bir fonksiyona (örneğin aralıkta paydası sıfırlanan 1/x’e) ADT uygulamak ya da ADT’den kökün tek olduğu sonucunu çıkarmak.'
    ),
    'Parçalı fonksiyonda önce süreklilik, sonra türev': d(
      [
        'Türev bir eğimdir ve eğim tanımı [f(a + h) − f(a)]/h oranını kullanır. f, a’da sıçrıyorsa h → 0 iken pay sıfıra gitmez ama payda gider; oran sonsuza kaçar. Bu yüzden süreksiz bir noktada türev olamaz. “Türevlenebilir ⇒ sürekli” teoremi bu basit gözlemin kesin hâlidir.',
        'Parçalı fonksiyonlarda öğrencilerin en sık yaptığı hata, yalnız parçaların türevlerini karşılaştırıp “eşit, o hâlde türevli” demektir. Örneğin x < 0 için x + 5, x ≥ 0 için x alınırsa parçaların türevleri ikisi de 1’dir; ama fonksiyon 0’da 5 birim sıçradığı için türevli değildir. Bu yüzden sıra hep süreklilik, sonra eğimdir.',
        'Sol ve sağ türevin geometrik anlamı, grafiğe noktanın solundan ve sağından gelen teğet eğimleridir. Eşitlerse tek bir teğet vardır ve grafik o noktada pürüzsüzdür. Farklıysa iki eğim bir köşe oluşturur; |x| fonksiyonunun 0’daki V biçimi bunun klasik örneğidir.'
      ],
      'Parçalı ya da mutlak değerli bir fonksiyonun birleşme noktasında türevlenebilirliği, ya da “türevlenebilir olacak şekilde a, b’yi bulunuz” sorulduğunda.',
      [
        'f′₋(a), f′₊(a): soldan ve sağdan türev (tek taraflı fark oranı limitleri).',
        'Türevli ⇒ sürekli; sürekli ⇏ türevli (|x|).',
        'Köşe: f′₋(a) ≠ f′₊(a), ikisi de sonlu.',
        'Kısayol: f sürekliyse f′₋(a) = lim[x→a⁻] f′(x), f′₊(a) = lim[x→a⁺] f′(x) (limitler varsa).'
      ],
      'f(x) = x² (x ≤ 1), ax + b (x > 1) fonksiyonu x = 1’de türevlenebilir olacak şekilde a ve b’yi bul.',
      [
        p('Süreklilik: soldan değer ve f(1) = 1, sağdan limit a + b.', R`1^2=a\cdot1+b\ \Rightarrow\ a+b=1`),
        p('Eğimler: sol parçanın türevi 2x → 2, sağ parçanın türevi a.', R`f'_-(1)=\lim_{x\to1^-}2x=2,\qquad f'_+(1)=a`),
        p('Türevlenebilirlik için eğimler eşit olmalı: a = 2. Süreklilikten b = 1 − 2 = −1.', R`a=2,\qquad b=-1`),
        p('Fark oranıyla doğrula: sağdan f(1 + h) = 2(1 + h) − 1 = 1 + 2h, f(1) = 1.', R`\lim_{h\to0^+}\frac{(1+2h)-1}{h}=2=f'_-(1)\ \Rightarrow\ f'(1)=2`)
      ],
      'Süreklilik denklemini atlayıp yalnız parçaların türevlerini eşitlemek ya da sağ fark oranında f(a) yerine sağ parçanın a’daki değerini yazmak.'
    ),
    'Fark oranından türeve': d(
      [
        'Ortalama hız iki ölçüm arasındaki toplam değişimi zamana böler; arabanın 2 saatte 160 km gitmesi saatte 80 km ortalama demektir. Ama hız göstergesi o anki hızı gösterir. Anlık hız, ölçüm aralığını giderek küçültüp ortalama hızın neye yerleştiğine bakarak bulunur. Türev bu fikrin matematiksel adıdır.',
        'Geometride aynı fikir kesen–teğet geçişidir. Grafikte iki noktadan geçen doğru kesendir; ikinci nokta birinciye yaklaştıkça kesenin eğimi bir sınıra yaklaşır ve o sınırda doğru eğriye yalnız dokunur. Türevin “teğetin eğimi” olarak yorumlanması buradan gelir.',
        'Tanımla türev almak sonraki tüm türev kurallarının kaynağıdır: (xⁿ)′ = nxⁿ⁻¹, çarpım ve zincir kuralları hep bu limitten kanıtlanır. Sınavlarda “tanımı kullanarak türevini bulunuz” sorusunda kurallar kullanılmaz; fark oranı kurulup sadeleştirme adımları gösterilir.'
      ],
      'Türevin tanımla istendiği sorularda, ortalama ve anlık değişim hızı ayrımında, kuralların geçerli olmadığı (parçalı, mutlak değerli) noktalarda.',
      [
        '[f(a + h) − f(a)]/h: fark oranı; [a, a + h] üzerindeki ortalama değişim.',
        'f′(a): h → 0 limitiyle elde edilen anlık değişim hızı, teğet eğimi.',
        'dy/dx: Leibniz gösterimi; “y’nin x’e göre türevi”.',
        'Konum s(t) ⇒ hız v(t) = s′(t) ⇒ ivme a(t) = v′(t).'
      ],
      'f(x) = 1/(x + 1) fonksiyonunun türevini tanımdan bul ve f′(1) değerini hesapla.',
      [
        p('Fark oranını kur.', R`\frac{f(x+h)-f(x)}{h}=\frac{\frac{1}{x+h+1}-\frac{1}{x+1}}{h}`),
        p('Paydaki kesirleri ortak paydada topla: pay (x + 1) − (x + h + 1) = −h olur.', R`\frac{1}{x+h+1}-\frac{1}{x+1}=\frac{(x+1)-(x+h+1)}{(x+h+1)(x+1)}=\frac{-h}{(x+h+1)(x+1)}`),
        p('h ≠ 0 iken h’yi sadeleştir, sonra limit al.', R`f'(x)=\lim_{h\to0}\frac{-1}{(x+h+1)(x+1)}=-\frac{1}{(x+1)^2}`),
        p('x = 1 için f′(1) = −1/4. Fonksiyon azaldığı için türev negatiftir.', R`f'(1)=-\frac{1}{(1+1)^2}=-\frac14`)
      ],
      'h’yi sadeleştirmeden h = 0 koyup 0/0’ı “0” diye yazmak ya da f(x + h)’yi f(x) + h veya f(x) + f(h) olarak açmak.'
    ),
    'Tek taraflı türev ve süreklilik ilişkisi': d(
      [
        'Türevlenebilir ⇒ sürekli teoreminin kanıtı tek satırdır: f(a + h) − f(a) = h · [f(a + h) − f(a)]/h yazılırsa h → 0 iken sağdaki çarpım 0 · f′(a) = 0 olur. Yani türev varsa fark sıfıra gider; bu tam olarak sürekliliktir. Tersinin yanlış olduğu |x| örneğiyle görülür.',
        'Türevin yokluğunu “nedenine” göre sınıflandırmak grafiği okumayı kolaylaştırır. Köşede grafiğin iki yanında iki farklı teğet vardır. Sivri uçta iki yan aynı dikey çizgiye zıt yönlerden yaklaşır. Düşey teğette ise grafik o noktada dikleşir ama yönünü değiştirmez. Bu üç durum eğri çiziminde kritik nokta listesine de girer.',
        'Mutlak değer her zaman türevsizlik demek değildir. |x − a| çarpanı sıfıra giden başka bir çarpanla (x − a gibi) çarpılmışsa köşe yumuşar: x|x| fonksiyonunun 0’da türevi 0’dır. Bu yüzden karar her zaman tek taraflı fark oranlarıyla verilir.'
      ],
      'Mutlak değerli, kesirli üslü ya da parçalı fonksiyonların bir noktada türevlenebilirliği sorulduğunda; grafik üzerinde türevin olmadığı noktalar istendiğinde.',
      [
        'f′₋(a), f′₊(a): soldan ve sağdan türev.',
        'Köşe: f′₋(a) ≠ f′₊(a), ikisi sonlu (|x|).',
        'Sivri uç: tek taraflı türevler ±∞ ve zıt işaretli (x^(2/3)).',
        'Düşey teğet: fark oranı aynı işaretli ±∞’a gider (x^(1/3)).'
      ],
      'f(x) = |x² − 4| fonksiyonunun x = 2’de türevlenebilir olup olmadığını incele.',
      [
        p('f(2) = 0 ve f süreklidir (sürekli fonksiyonun mutlak değeri). f(2 + h)’yi yaz: (2 + h)² − 4 = 4h + h².', R`f(2+h)=|4h+h^2|=|h|\,|4+h|`),
        p('Sağdan (h > 0, küçük): |h| = h ve 4 + h > 0.', R`f'_+(2)=\lim_{h\to0^+}\frac{h(4+h)}{h}=4`),
        p('Soldan (h < 0, küçük): |h| = −h ve 4 + h > 0.', R`f'_-(2)=\lim_{h\to0^-}\frac{-h(4+h)}{h}=-4`),
        p('Tek taraflı türevler sonlu ama farklı: x = 2’de köşe vardır, f′(2) yoktur. (Aynı durum x = −2’de de oluşur.)', R`f'_-(2)=-4\ne4=f'_+(2)\ \Rightarrow\ f'(2)\ \text{yok}`)
      ],
      'Fonksiyon sürekli diye türevli olduğunu söylemek ya da mutlak değerli ifadenin türevini |·| işaretini kaldırıp tek formülle almak.'
    ),
    'Teğet ve normal doğruları': d(
      [
        'Teğet doğrusu, eğrinin bir noktadaki “en iyi doğrusal taklidi”dir: o noktadan geçer ve orada eğriyle aynı eğime sahiptir. Bu yüzden teğet denklemini yazmak için iki bilgi yeterlidir: bir nokta ve bir eğim. Bu iki bilgiyi ayrı ayrı hesaplamak, sınavdaki işlem hatalarının çoğunu önler.',
        'Normal doğru fizikte ve geometride önemlidir: bir yüzeye çarpan ışının yansıması, eğriye en kısa uzaklık ya da çemberin merkezinden geçen yarıçap hep normal doğrultusundadır. Eğimi teğet eğiminin negatif tersidir çünkü dik iki doğrunun eğimleri çarpımı −1’dir.',
        'Dış noktadan teğet sorusunda zorluk, değme noktasının bilinmemesidir. Çözüm, değme noktasını parametre a olarak almak ve teğet denklemini a cinsinden kurmaktır. Dış nokta bu doğru üzerinde olmalı koşulu a için bir denklem verir; denklemin her kökü ayrı bir teğet doğrusudur. Bir parabolün dışındaki bir noktadan genellikle iki teğet çizilebilir.'
      ],
      'Bir eğrinin belirli bir noktadaki ya da belirli eğimdeki teğet/normal doğrusu, ya da dış bir noktadan çizilen teğetler sorulduğunda.',
      [
        '(a, f(a)): değme noktası; teğet ve normal bu noktadan geçer.',
        'm_T = f′(a): teğet eğimi; m_N = −1/f′(a): normal eğimi.',
        'Paralel doğrular: eşit eğim; dik doğrular: eğimler çarpımı −1.',
        'f′(a) = 0: yatay teğet, düşey normal x = a.'
      ],
      'y = x² parabolüne (1, −3) noktasından çizilebilen teğet doğrularını bul.',
      [
        p('(1, −3) parabol üzerinde değil (1² = 1 ≠ −3). Değme noktasını (a, a²) al; eğim 2a’dır.', R`T_a:\ y-a^2=2a(x-a)`),
        p('Dış nokta teğet üzerinde olmalı: x = 1, y = −3 koy.', R`-3-a^2=2a(1-a)=2a-2a^2\ \Rightarrow\ a^2-2a-3=0`),
        p('Denklemi çöz: iki değme noktası çıkar.', R`(a-3)(a+1)=0\ \Rightarrow\ a=3\ \text{veya}\ a=-1`),
        p('Teğetleri yaz ve (1, −3)’ü sağladıklarını kontrol et: 6 − 9 = −3 ve −2 − 1 = −3.', R`a=3:\ y=6x-9,\qquad a=-1:\ y=-2x-1`)
      ],
      'Dış noktadan teğet sorusunda dış noktayı değme noktası sanıp eğimi f′(1) olarak almak ya da normal eğimini 1/f′(a) yazıp eksi işaretini unutmak.'
    ),
    'Lineerleştirme ve diferansiyel': d(
      [
        'Bir eğriye mikroskopla yaklaştığını düşün: yeterince büyütünce eğri düz bir doğru gibi görünür ve bu doğru teğettir. Lineerleştirme bu gözlemi hesaba çevirir; hesaplanması zor bir f(x) değerini, a noktasındaki teğet doğrusunun değeriyle değiştirir.',
        'Yaklaşımın kalitesi iki şeye bağlıdır: x’in a’ya ne kadar yakın olduğu ve fonksiyonun ne kadar eğri olduğu. Hata yaklaşık (f″(a)/2)(x − a)² ile orantılıdır; bu yüzden dx yarıya inerse hata yaklaşık dörtte birine iner. İkinci türevin işareti tahminin fazla mı eksik mi olduğunu da söyler.',
        'Diferansiyel dy = f′(x)dx, değişimlerin dili olarak fizikte ve istatistikte sürekli kullanılır. Ölçüm hatası yayılımı (bir büyüklükteki küçük belirsizliğin sonuca nasıl yansıdığı) tam olarak bu formülle tahmin edilir; istatistikteki delta yöntemi de aynı fikre dayanır.'
      ],
      'Hesap makinesiz yaklaşık değer bulma, küçük değişimlerin etkisini tahmin etme ve ölçüm hatası soruları geldiğinde.',
      [
        'L(x) = f(a) + f′(a)(x − a): a’daki teğet doğrusunun denklemi (lineerleştirme).',
        'dx: girdideki küçük değişim; dy = f′(x)dx: tahmini çıktı değişimi.',
        'Δy = f(x + dx) − f(x): gerçek değişim; Δy ≈ dy.',
        'dy/y: göreli hata; 100·dy/y yüzde hata.'
      ],
      'sin 31° değerini lineerleştirme ile yaklaşık hesapla.',
      [
        p('Dayanak 30° = π/6 olsun. Fark 1° = π/180 radyandır; türev formülü radyanla çalıştığı için bu çeviri zorunludur.', R`a=\frac{\pi}{6},\qquad dx=\frac{\pi}{180}\approx0{,}017453`),
        p('f(x) = sin x için f(a) ve f′(a) = cos a’yı hesapla.', R`\sin\frac{\pi}{6}=\frac12,\qquad \cos\frac{\pi}{6}=\frac{\sqrt3}{2}\approx0{,}8660`),
        p('Lineerleştirmeyi uygula.', R`\sin31^\circ\approx\frac12+\frac{\sqrt3}{2}\cdot\frac{\pi}{180}\approx0{,}5+0{,}01512=0{,}51512`),
        p('Gerçek değer sin 31° ≈ 0,51504’tür; hata yaklaşık 0,00008. sin bu bölgede konkav aşağı olduğundan teğet biraz fazla tahmin etmiştir.', R`L\approx0{,}51512>0{,}51504\approx\sin31^\circ`)
      ],
      'Trigonometrik yaklaşımda dx’i derece olarak (1) almak ya da yaklaşık sonucu “=” ile yazıp kesin değer gibi sunmak.'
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
      [
        'Kuvvet kuralı tanımdan doğrudan çıkar: (x + h)ⁿ açıldığında xⁿ terimi sadeleşir, h’nin bir kuvvetli terimi n·xⁿ⁻¹·h’dir ve diğer bütün terimler h² ve daha yüksek kuvvetler içerir. h’ye bölünüp h → 0 alınınca yalnız n·xⁿ⁻¹ kalır. Kural reel üsler için de geçerlidir ve bu genelleme logaritmik türevle kanıtlanır.',
        'Doğrusallık (sabit çarpan ve toplam kuralları), türevi polinomlar ve kuvvet toplamları için mekanik bir işleme çevirir. Asıl dikkat edilmesi gereken yer gösterim dönüşümüdür: kökleri ve kesirleri doğru üslü biçime çevirmek. 1/(2x) ifadesindeki 2’nin paydada kalıp (1/2)x⁻¹ olacağı, 1/(2x)² ifadesinin ise (1/4)x⁻² olacağı gibi ayrıntılar en sık hata kaynağıdır.',
        'Yüksek mertebe türevler değişimin değişimini ölçer. Fizikte konumun birinci türevi hız, ikinci türevi ivmedir. Grafikte ikinci türev eğimin artıp azaldığını, yani eğrinin yukarı mı aşağı mı büküldüğünü gösterir. Eğri çiziminde ve ikinci türev testinde bu bilgi doğrudan kullanılır.'
      ],
      'Polinom, kök ve kesirli kuvvet toplamlarının türevinde; hız–ivme sorularında ve yüksek mertebe türev istendiğinde.',
      [
        '(xⁿ)′ = nxⁿ⁻¹: kuvvet kuralı, n her reel sayı olabilir (tanım kümesine dikkat).',
        '(af + bg)′ = af′ + bg′: türev doğrusal bir işlemdir.',
        'f″, f‴, f⁽ⁿ⁾: ikinci, üçüncü, n. türev; d²y/dx² Leibniz gösterimi.',
        's′ = v (hız), s″ = v′ = a (ivme).'
      ],
      'f(x) = 2√x − 3/x² + x⁴ fonksiyonunun f′ ve f″ türevlerini bul.',
      [
        p('Üslü biçime çevir.', R`f(x)=2x^{1/2}-3x^{-2}+x^4`),
        p('Kuvvet kuralını terim terim uygula.', R`f'(x)=2\cdot\tfrac12x^{-1/2}-3\cdot(-2)x^{-3}+4x^3=x^{-1/2}+6x^{-3}+4x^3`),
        p('Bir kez daha türev al.', R`f''(x)=-\tfrac12x^{-3/2}-18x^{-4}+12x^2`),
        p('Kök ve kesirle yaz; kök nedeniyle x > 0 bölgesinde geçerlidir.', R`f'(x)=\frac{1}{\sqrt x}+\frac{6}{x^3}+4x^3,\qquad f''(x)=-\frac{1}{2x\sqrt x}-\frac{18}{x^4}+12x^2`)
      ],
      'Paydadaki kuvveti negatif üsse çevirmeden türev almak (1/x² için −1/(2x) yazmak gibi) ya da f″’yi (f′)² ile karıştırmak.'
    ),
    'Çarpım ve bölüm kuralı': d(
      [
        '(uv)′ = u′v′ yanlışını bir örnek hemen çürütür: x·x = x² ve türevi 2x’tir; oysa türevlerin çarpımı 1·1 = 1 verir. Çarpımda iki çarpan birden değiştiği için toplam değişim iki katkının toplamıdır: u değişirken v’nin taşıdığı katkı ve v değişirken u’nun taşıdığı katkı.',
        'Bölüm kuralı, u/v = u·v⁻¹ yazıp çarpım ve zincir kurallarını birlikte uygulayarak elde edilir: u′v⁻¹ − uv⁻²v′ = (u′v − uv′)/v². Bu türetmeyi bilmek, paydaki işaret sırasını unuttuğunda kuralı yeniden kurmayı sağlar.',
        'Türev çoğu zaman işaret analizi için alınır (artan–azalan, ekstremum). Bu yüzden sonucu tek kesir hâline getirip payı çarpanlarına ayırmak, paydayı ise kare hâlinde bırakmak iyi bir alışkanlıktır: (x − 1)² paydası her zaman pozitiftir ve işareti yalnız pay belirler.'
      ],
      'İki veya daha fazla fonksiyonun çarpımı ya da bölümü biçimindeki ifadelerin türevinde.',
      [
        '(uv)′ = u′v + uv′: çarpım kuralı.',
        '(u/v)′ = (u′v − uv′)/v²: bölüm kuralı; payda v² her zaman negatif değildir.',
        '(c/v)′ = −cv′/v²: sabit paylı kesir kısayolu.',
        'Sadeleştirilmiş türev: pay çarpanlarına ayrılmış, payda kare hâlinde.'
      ],
      'f(x) = (x² − 3)/(x − 2) fonksiyonunun türevini bul ve f′(x) = 0 olan noktaları belirle.',
      [
        p('Parçaları hazırla.', R`u=x^2-3,\ u'=2x;\qquad v=x-2,\ v'=1`),
        p('Bölüm kuralını uygula.', R`f'(x)=\frac{2x(x-2)-(x^2-3)}{(x-2)^2}`),
        p('Payı aç ve çarpanlarına ayır.', R`2x^2-4x-x^2+3=x^2-4x+3=(x-1)(x-3)\ \Rightarrow\ f'(x)=\frac{(x-1)(x-3)}{(x-2)^2}`),
        p('Türev, pay sıfır olduğunda sıfırdır; x = 2 tanım kümesinde değildir. f′ = 0 noktaları x = 1 ve x = 3’tür.', R`f'(x)=0\iff x=1\ \text{veya}\ x=3\qquad(x\ne2)`)
      ],
      'Bölüm kuralında paydaki terimlerin sırasını değiştirip türevin işaretini ters bulmak ya da paydayı (v′)² yazmak.'
    ),
    'Zincir kuralı: katmanları açma': d(
      [
        'Zincir kuralı değişim oranlarının çarpılmasıdır. Bir dişli düzeneğinde ilk dişli ikinciyi 3 kat, ikinci de üçüncüyü 2 kat hızlı döndürüyorsa ilk dişli üçüncüyü 6 kat hızlı döndürür. Bileşkede de x’teki küçük bir değişim u’yu g′(x) katı, u’daki değişim de y’yi f′(u) katı kadar değiştirir; toplam etki çarpımdır.',
        'Dış türevin “iç fonksiyonda değerlendirilmesi” kritik bir ayrıntıdır. (x² + 1)⁵ için dış fonksiyon u⁵ ve türevi 5u⁴’tür; bu türev u = x² + 1 noktasında değerlendirilir: 5(x² + 1)⁴. İç ifadeyi x ile değiştirip 5x⁴ yazmak tamamen farklı bir fonksiyonun türevini almak olur.',
        'Neredeyse bütün türev problemlerinde zincir kuralı gizlidir: e^(x²), ln(sin x), arctan(3x), kapalı türevde y² gibi ifadeler hep zincir gerektirir. Bu yüzden katmanları adlandırma alışkanlığı, sonraki bütün konularda (logaritmik türev, ters fonksiyonlar, kapalı türev) doğrudan kullanılır.'
      ],
      'Bir fonksiyonun içinde başka bir fonksiyon bulunduğunda: kuvvet içinde ifade, trigonometrik/üstel/logaritmik fonksiyon içinde x’ten farklı bir argüman.',
      [
        'f′(g(x)): dış fonksiyonun türevi, iç fonksiyonun değerinde.',
        'g′(x): iç fonksiyonun türevi; çarpan olarak eklenir.',
        'dy/dx = (dy/du)(du/dx): Leibniz biçimi; u ara değişken.',
        '(uⁿ)′ = nuⁿ⁻¹u′: genel kuvvet kuralı.'
      ],
      'y = (x² + 1)³·√(2x − 1) fonksiyonunun türevini bul.',
      [
        p('Dış yapı çarpımdır; her çarpanın türevi için zincir kuralı gerekir.', R`u=(x^2+1)^3,\qquad v=(2x-1)^{1/2}`),
        p('Çarpanların türevleri (zincir kuralıyla).', R`u'=3(x^2+1)^2\cdot2x=6x(x^2+1)^2,\qquad v'=\tfrac12(2x-1)^{-1/2}\cdot2=\frac{1}{\sqrt{2x-1}}`),
        p('Çarpım kuralını uygula.', R`y'=6x(x^2+1)^2\sqrt{2x-1}+\frac{(x^2+1)^3}{\sqrt{2x-1}}`),
        p('Ortak payda √(2x − 1) ile ve ortak (x² + 1)² çarpanıyla sadeleştir.', R`y'=\frac{(x^2+1)^2\big[6x(2x-1)+(x^2+1)\big]}{\sqrt{2x-1}}=\frac{(x^2+1)^2(13x^2-6x+1)}{\sqrt{2x-1}}`)
      ],
      'İç türevi unutmak (örneğin √(2x − 1)’in türevini 1/(2√(2x − 1)) yazıp 2 çarpanını atlamak) ya da dış türevi iç ifade yerine x’te değerlendirmek.'
    ),
    'Trigonometrik türevler': d(
      [
        'sin x’in türevinin cos x olması birim çemberden de görülür: çember üzerinde dönen bir noktanın yüksekliği sin θ’dır ve bu yüksekliğin değişim hızı, noktanın yatay konumu olan cos θ ile orantılıdır. Nokta tepedeyken (θ = π/2) yükseklik bir an için değişmez: cos(π/2) = 0.',
        'Diğer dört türev ezberlenmek zorunda değildir; hepsi sin ve cos türevleriyle bölüm kuralından çıkar. Örneğin (tan x)′ = (cos x·cos x − sin x·(−sin x))/cos²x = 1/cos²x = sec²x. Bu türetmeyi bir kez yapmak işaret hatalarını önler.',
        'Radyan şartı keyfî değildir. Açı derece ile ölçülseydi sin x° = sin(πx/180) olurdu ve zincir kuralı gereği türeve π/180 çarpanı eklenirdi. Formüllerin temiz olması radyanın doğal ölçü olmasından kaynaklanır; bu yüzden analizde açılar daima radyandır.'
      ],
      'Trigonometrik fonksiyon içeren her türev sorusunda; özellikle zincir ve çarpım kurallarıyla birlikte.',
      [
        '(sin x)′ = cos x, (cos x)′ = −sin x: temel çift.',
        '(tan x)′ = sec²x = 1 + tan²x; (cot x)′ = −csc²x.',
        '(sec x)′ = sec x tan x; (csc x)′ = −csc x cot x.',
        '“co” kuralı: cos, cot, csc türevlerinde eksi işareti vardır.'
      ],
      'y = sin(3x)·cos²x fonksiyonunun türevini bul ve x = 0’daki değerini hesapla.',
      [
        p('Çarpım kuralı için parçaları hazırla; ikisinde de zincir kuralı gerekir.', R`u=\sin3x,\ u'=3\cos3x;\qquad v=\cos^2x,\ v'=2\cos x\cdot(-\sin x)`),
        p('Çarpım kuralını uygula.', R`y'=3\cos3x\cos^2x-2\sin3x\cos x\sin x`),
        p('Özdeşlik 2 sin x cos x = sin 2x ile ikinci terimi kısalt.', R`y'=3\cos3x\cos^2x-\sin3x\,\sin2x`),
        p('x = 0’da cos 0 = 1, sin 0 = 0.', R`y'(0)=3\cdot1\cdot1-0\cdot0=3`)
      ],
      'cos x türevinin işaretini unutmak, sin²x ile sin(x²)’yi karıştırmak ya da derece cinsinden açılarla bu formülleri kullanmak.'
    ),
    'Kapalı fonksiyonlarda türev': d(
      [
        'Çember x² + y² = 25 tek bir fonksiyon değildir; üst yarısı y = √(25 − x²), alt yarısı y = −√(25 − x²) olan iki fonksiyondan oluşur. Kapalı türev, hangi yarıda olduğumuzu seçmeden ikisini birden türevler: y′ = −x/y formülü, y yerine o noktadaki değer konulunca doğru dalın eğimini verir.',
        'y’li terimlerin y′ çarpanı alması zincir kuralının doğrudan sonucudur: y² aslında [y(x)]²’dir ve türevi 2y(x)·y′(x)’tir. Bunu unutmak, y’yi sabit gibi türevlemek demektir; kapalı türevin en temel hatası budur.',
        'Sonucun hem x hem y içermesi normaldir, çünkü eğri üzerindeki bir nokta iki koordinatla belirlenir. Aynı x değerine birden çok y karşılık gelebilir (çemberde (3, 4) ve (3, −4)); bu noktalardaki eğimler farklıdır (−3/4 ve 3/4). Bu yüzden eğim hesabında daima iki koordinat birden yerine konur.'
      ],
      'Denklem y = f(x) biçiminde verilmediğinde: çember, elips, x³ + y³ = 6xy gibi eğrilerde teğet/normal ya da y′ sorulduğunda.',
      [
        'y = y(x): y, x’in (yerel olarak) bir fonksiyonu kabul edilir.',
        '(yⁿ)′ = n·yⁿ⁻¹·y′; (sin y)′ = cos y·y′; (e^y)′ = e^y·y′.',
        '(xy)′ = y + xy′: x ve y çarpımında çarpım kuralı.',
        'y′ paydası = 0 (pay ≠ 0): düşey teğet; pay = 0 (payda ≠ 0): yatay teğet.'
      ],
      'x² + xy + y² = 7 eğrisinin (1, 2) noktasındaki teğetini yaz ve yatay teğet noktalarının sağlaması gereken koşulu bul.',
      [
        p('Nokta eğri üzerinde mi? 1 + 2 + 4 = 7. İki tarafı x’e göre türevle; xy için çarpım kuralı.', R`2x+(y+xy')+2yy'=0`),
        p('y′’yi çöz.', R`y'(x+2y)=-(2x+y)\ \Rightarrow\ y'=-\frac{2x+y}{x+2y}`),
        p('(1, 2)’de eğim −(2 + 2)/(1 + 4) = −4/5. Teğeti yaz.', R`y'(1,2)=-\frac45,\qquad y-2=-\frac45(x-1)`),
        p('Yatay teğet: pay sıfır, yani y = −2x. Eğri denklemine koyunca x² − 2x² + 4x² = 3x² = 7.', R`y=-2x,\ 3x^2=7\ \Rightarrow\ x=\pm\sqrt{7/3}`)
      ],
      'y’li terimleri türevlerken y′ çarpanını unutmak ya da xy teriminin türevini yalnız y yazmak.'
    ),
    'Kapalı türevde ikinci türev': d(
      [
        'İkinci türev ilk türevin türevidir; kapalı durumda ilk türev x ve y’ye bağlı bir ifade olduğu için, ikinci türev alınırken y yine x’in fonksiyonu gibi davranır. Bu yüzden y″ hesabında y′ tekrar ortaya çıkar ve yerine ilk türev ifadesi konmadan sonuç tamamlanmış sayılmaz.',
        'İlk türev denklemini bölmeden önce türevlemek pratik bir kısayoldur: x + yy′ = 0’ın türevi 1 + (y′)² + yy″ = 0 olur ve bölüm kuralının uzun işlemlerinden kaçınılır. Hangi yol seçilirse seçilsin sonuç aynıdır; farklı görünen iki sonuç, eğri denklemi kullanıldığında birbirine eşit çıkar.',
        'y″ geometrik olarak eğrinin bükülme yönünü verir. Çemberin üst yarısında (y > 0) y″ = −r²/y³ < 0 olduğundan eğri konkav aşağı, alt yarısında konkav yukarıdır. Bu, çemberin şekliyle tam olarak uyumludur ve sonucun doğruluğu için iyi bir kontroldür.'
      ],
      'Kapalı denklemle verilen eğrilerde ikinci türev, konkavlık ya da bir noktadaki y″ değeri sorulduğunda.',
      [
        'y″ = (y′)′: ikinci türev; y′ ve y, x’in fonksiyonlarıdır.',
        '(y·y′)′ = (y′)² + y·y″: çarpım kuralı.',
        '(y′)² terimi: y′’nin türevlenmeyen kopyası ile çarpımından gelir.',
        'Eğri denklemiyle sadeleştirme: x² + y² gibi grupları sabitle değiştirme.'
      ],
      'x² + 4y² = 8 elipsinde (2, 1) noktasındaki y′ ve y″ değerlerini bul.',
      [
        p('Nokta eğride: 4 + 4 = 8. İlk türev denklemi (2’ye bölünmüş hâli).', R`2x+8yy'=0\ \Rightarrow\ x+4yy'=0\ \Rightarrow\ y'=-\frac{x}{4y}`),
        p('(2, 1)’de ilk türev.', R`y'(2,1)=-\frac{2}{4}=-\frac12`),
        p('x + 4yy′ = 0 denklemini bir kez daha türevle.', R`1+4\big[(y')^2+yy''\big]=0\ \Rightarrow\ y''=-\frac{1+4(y')^2}{4y}`),
        p('y = 1 ve y′ = −1/2 koy: 1 + 4·(1/4) = 2. Eğri bu noktada konkav aşağıdır.', R`y''(2,1)=-\frac{1+1}{4}=-\frac12`)
      ],
      'yy′’nin türevini yalnız y·y″ yazıp (y′)² terimini unutmak ya da y″’de y′’yi yerine koymadan bırakmak.'
    ),
    'Ters fonksiyonun türevi': d(
      [
        'Ters fonksiyon, f’nin yaptığını geri alır; bu yüzden değişim hızları da tersine döner. f, a’nın yakınında girdideki 1 birimlik değişimi çıktıda 4 birime çeviriyorsa, f⁻¹ çıktıdaki 4 birimlik değişimi girdide 1 birime geri çevirir: hız 1/4’tür.',
        'Grafik yorumu aynı sonucu verir. y = x doğrusuna göre yansıma x ve y eksenlerini yer değiştirir; eğim “düşey değişim/yatay değişim” olduğundan yansıyınca “yatay/düşey” olur, yani tersine döner. Bu yorum, f′(a) = 0 olan noktada tersin türevinin neden olmadığını da açıklar: yatay teğet yansıyınca düşey olur.',
        'Kuralın en büyük kullanımı yeni türev formülleri üretmektir. eˣ’in türevini bildiğimiz için ln x’in, sin x’in türevini bildiğimiz için arcsin x’in, sinh x’in türevini bildiğimiz için arsinh x’in türevi bu yolla bulunur. Sınavlarda ise genellikle tersin formülü verilmeden belirli bir noktadaki türevi sorulur.'
      ],
      'f⁻¹ formülü bilinmeden (f⁻¹)′(b) istendiğinde, ters fonksiyonun teğet doğrusu sorulduğunda ya da ters fonksiyon türev formülleri türetilirken.',
      [
        'f(a) = b ⇔ f⁻¹(b) = a: noktalar yer değiştirir.',
        '(f⁻¹)′(b) = 1/f′(a): tersin b’deki eğimi, f’nin a’daki eğiminin tersi.',
        'f′(a) ≠ 0: tersin a’ya karşılık gelen noktada türevli olma şartı.',
        'f′ > 0 (veya < 0) aralıkta: f bire bir, tersi var.'
      ],
      'f(x) = x³ + 2x − 1 için (f⁻¹)′(2) değerini ve f⁻¹’in (2, 1) noktasındaki teğetini bul.',
      [
        p('Tersinirlik: f′(x) = 3x² + 2 > 0 olduğundan f kesin artandır.', R`f'(x)=3x^2+2>0\ \ \forall x`),
        p('f(a) = 2 denklemini çöz: a = 1 denenirse 1 + 2 − 1 = 2.', R`a^3+2a-1=2\ \Rightarrow\ a=1,\qquad f^{-1}(2)=1`),
        p('f′(1) = 3 + 2 = 5; tersin türevi bunun tersidir.', R`(f^{-1})'(2)=\frac{1}{f'(1)}=\frac15`),
        p('f⁻¹’in grafiği (2, 1) noktasından geçer ve oradaki eğimi 1/5’tir.', R`y-1=\frac15(x-2)`)
      ],
      '(f⁻¹)′(2) için f′(2) = 14 hesaplayıp 1/14 yazmak; doğru nokta f(a) = 2 olan a = 1’dir.'
    ),
    'Üstel ve logaritmik özellikler': d(
      [
        'Her üstel fonksiyonun türevi kendisiyle orantılıdır: (aˣ)′ = (ln a)·aˣ. Orantı katsayısının tam 1 olduğu taban e’dir; bu yüzden e, analizin doğal tabanıdır. Nüfus artışı, radyoaktif bozunma ve sürekli faiz gibi “büyüme hızı büyüklükle orantılı” olan her süreç eᵏᵗ ile modellenir.',
        'Logaritma üstelin tersidir; bu yüzden türevi ters fonksiyon kuralından gelir: (ln x)′ = 1/x. Logaritma kuralları çarpımları toplamlara, bölümleri farklara, kuvvetleri katsayılara çevirir. Türev alırken bu dönüşüm, uzun çarpım ve bölüm kuralı hesaplarını birkaç basit terime indirir.',
        'Taban değiştirme her tabanı e’ye bağlar: aˣ = e^(x ln a). Bu yüzden aˣ ve logₐx türevlerinde ortaya çıkan ln a çarpanı yeni bir kural değil, zincir kuralının sonucudur. ln|x| fonksiyonunun türevinin de 1/x olması, logaritmayı negatif sayılara mutlak değer üzerinden taşımayı sağlar.'
      ],
      'Üstel, logaritmik veya farklı tabanlı fonksiyonların türevi ve logaritma kurallarıyla sadeleştirme gereken her soruda.',
      [
        'e = lim (1 + 1/n)ⁿ ≈ 2,718: doğal taban.',
        'ln x = logₑx; y = ln x ⇔ eʸ = x.',
        '(eᵘ)′ = u′eᵘ, (ln u)′ = u′/u: zincirli biçimler.',
        'aˣ = e^(x ln a): her tabanı e’ye indirme.'
      ],
      'y = ln[(x² + 1)³/((x − 1)√(x + 2))] fonksiyonunun türevini bul.',
      [
        p('Tanım kümesi: x − 1 ve x + 2 paydada ve logaritma içinde; kesir pozitif olmalı. x > 1’de kesir pozitiftir.', R`x>1\ \ (\text{bu dalda})`),
        p('Logaritma kurallarıyla aç.', R`y=3\ln(x^2+1)-\ln(x-1)-\tfrac12\ln(x+2)`),
        p('Terim terim türevle.', R`y'=\frac{6x}{x^2+1}-\frac{1}{x-1}-\frac{1}{2(x+2)}`),
        p('Karşılaştırma: aynı türev bölüm ve zincir kuralıyla alınsaydı üç katmanlı bir kesir türevi gerekirdi; ayrıştırma işlemi üç basit terime indirdi.', R`\frac{d}{dx}\ln u=\frac{u'}{u}\ \ \text{yerine terim terim}\ \ \frac{d}{dx}\ln(\cdot)`)
      ],
      'ln(u + v) ifadesini ln u + ln v diye ayırmak ya da (aˣ)′ için aˣ yazıp ln a çarpanını unutmak.'
    ),
    'Logaritmik türev alma': d(
      [
        'Logaritma, çarpmayı toplamaya çeviren bir araçtır; türev ise toplamlarda en kolay çalışır. Logaritmik türev bu ikisini birleştirir: on çarpanlı bir ifadenin türevi için çarpım kuralını dokuz kez uygulamak yerine, logaritması alınmış ifadenin on basit terimi ayrı ayrı türevlenir.',
        'xˣ gibi ifadelerin özel bir yöntem gerektirmesinin nedeni, ezberlenen iki kuralın da varsayımlarının bozulmasıdır. Kuvvet kuralı üssün sabit olmasını, üstel kural tabanın sabit olmasını ister. Logaritma üssü aşağı indirerek ifadeyi x·ln x çarpımına çevirir ve çarpım kuralı her iki değişimi birden hesaba katar: sonuçtaki ln x terimi tabanın sabitmiş gibi, 1 terimi üssün sabitmiş gibi davranışından gelir.',
        'y′/y oranının kendisi de anlamlıdır: göreli (yüzde) değişim hızıdır. Ekonomide büyüme oranları ve esneklik, istatistikte log-olabilirlik türevleri bu oranla çalışır. Bu yüzden logaritmik türev, istatistik bölümünün ileriki derslerinde (en çok olabilirlik kestirimi) sıkça kullanılacak bir alışkanlıktır.'
      ],
      'Çok sayıda çarpan/bölüm/kök içeren ifadelerde ve hem tabanı hem üssü x’e bağlı u(x)^v(x) biçimindeki fonksiyonlarda.',
      [
        'ln|y|: işaret değişebilen ifadede güvenli logaritma; (ln|y|)′ = y′/y.',
        'y′/y: göreli değişim hızı (logaritmik türev).',
        'u^v = e^(v ln u): değişken üslü ifadeyi üstel biçime çevirme (u > 0).',
        'Son adım y′ = y·(…): orijinal ifadeyle çarpma.'
      ],
      'y = x^(sin x) (x > 0) fonksiyonunun türevini bul.',
      [
        p('Taban da üs de değişken; x > 0 olduğu için iki tarafın ln’ini al.', R`\ln y=\sin x\cdot\ln x`),
        p('İki tarafı x’e göre türevle; sağda çarpım kuralı.', R`\frac{y'}{y}=\cos x\,\ln x+\sin x\cdot\frac1x`),
        p('y ile çarp ve orijinal ifadeyi yerine koy.', R`y'=x^{\sin x}\Big(\cos x\ln x+\frac{\sin x}{x}\Big)`),
        p('Kontrol: e^(sin x · ln x) biçiminde zincir kuralı aynı çarpanı verir.', R`\big(e^{\sin x\ln x}\big)'=e^{\sin x\ln x}\Big(\cos x\ln x+\frac{\sin x}{x}\Big)`)
      ],
      'xˣ’in türevini kuvvet kuralıyla x·xˣ⁻¹ ya da üstel kuralla xˣ ln x diye yazmak; doğru sonuç ikisinin toplamıdır.'
    ),
    'Ters trigonometrik fonksiyonlar': d(
      [
        'sin x = 1/2 denkleminin sonsuz çözümü vardır: π/6, 5π/6, 13π/6, … Bir fonksiyon tek çıktı vermek zorunda olduğundan arcsin(1/2) bunlardan yalnız birini, temel dal [−π/2, π/2] içindeki π/6’yı seçer. Temel dallar, fonksiyonun bütün değerlerini tam bir kez aldığı en doğal aralıklar olarak seçilmiştir.',
        'Türev formüllerinin kökleri içermesi dik üçgenden gelir. y = arcsin x ise sin y = x; kapalı türevle y′ = 1/cos y bulunur. cos y’yi x cinsinden yazmak için sin²y + cos²y = 1 kullanılır ve temel dalda kosinüs negatif olmadığı için pozitif kök seçilir. arctan’da ise 1 + tan²y = sec²y özdeşliği kökü ortadan kaldırır.',
        'arctan’ın türevi 1/(1 + x²) her reel x’te tanımlıdır ve hiç sıfır olmaz; bu yüzden arctan her yerde artan, sınırlı (−π/2 ile π/2 arasında) bir fonksiyondur. Bu özellik onu istatistikte (Cauchy dağılımının birikimli dağılım fonksiyonu) ve integral hesabında çok önemli kılar.'
      ],
      'arcsin, arccos, arctan içeren değer hesabı, bileşke sadeleştirmesi veya türev sorularında.',
      [
        'arcsin x: sinüsü x olan ve [−π/2, π/2] aralığındaki açı.',
        'arccos x: kosinüsü x olan ve [0, π] aralığındaki açı.',
        'arctan x: tanjantı x olan ve (−π/2, π/2) aralığındaki açı.',
        'arcsin x + arccos x = π/2 (|x| ≤ 1).'
      ],
      'y = arctan((1 + x)/(1 − x)) fonksiyonunun türevini bul (x ≠ 1) ve sonucu yorumla.',
      [
        p('u = (1 + x)/(1 − x) iç fonksiyonunun türevini bölüm kuralıyla bul.', R`u'=\frac{(1-x)+(1+x)}{(1-x)^2}=\frac{2}{(1-x)^2}`),
        p('1 + u² ifadesini ortak paydada hesapla.', R`1+u^2=\frac{(1-x)^2+(1+x)^2}{(1-x)^2}=\frac{2(1+x^2)}{(1-x)^2}`),
        p('Zincir kuralıyla (arctan u)′ = u′/(1 + u²); (1 − x)² çarpanları sadeleşir.', R`y'=\frac{2}{(1-x)^2}\cdot\frac{(1-x)^2}{2(1+x^2)}=\frac{1}{1+x^2}`),
        p('Türev arctan x’inkiyle aynı olduğundan her aralıkta y = arctan x + C’dir. x = 0 için y = arctan 1 = π/4 olduğundan x < 1 aralığında C = π/4.', R`y=\arctan x+\frac{\pi}{4}\qquad(x<1)`)
      ],
      'arcsin(sin x) = x eşitliğini her x için doğru saymak ya da (arccos x)′ formülündeki eksi işaretini unutmak.'
    ),
    'Hiperbolik fonksiyonlar': d(
      [
        'Her fonksiyon bir çift ve bir tek parçanın toplamı olarak yazılabilir: f(x) = [f(x) + f(−x)]/2 + [f(x) − f(−x)]/2. eˣ için bu iki parça tam olarak cosh x ve sinh x’tir: eˣ = cosh x + sinh x. Hiperbolik fonksiyonlar bu yüzden eˣ’in “simetrik ve antisimetrik” bileşenleridir.',
        'Trigonometrik fonksiyonlarla benzerlik özdeşliklerin biçiminde görülür ama işaretler farklıdır. Çemberde cos² + sin² = 1 iken hiperbolde cosh² − sinh² = 1; cos’un türevi −sin iken cosh’un türevi +sinh. Bu farklar ezberlenmek yerine her seferinde üstel tanımdan iki satırda yeniden üretilebilir.',
        'cosh x ≥ 1 ve sinh’in her yerde artan olması, bu fonksiyonların ters fonksiyonlarını tanımlarken hangi dalların seçileceğini belirler. Asılı kablolar, kemerler (zincir eğrisi), görelilik kuramındaki hız toplama ve yapay sinir ağlarındaki tanh aktivasyon fonksiyonu bu ailenin uygulamalarıdır.'
      ],
      'sinh, cosh, tanh içeren değer hesabı, özdeşlik ya da türev sorularında.',
      [
        'sinh x = (eˣ − e⁻ˣ)/2: tek, artan, görüntüsü ℝ.',
        'cosh x = (eˣ + e⁻ˣ)/2: çift, en küçük değeri 1.',
        'tanh x = sinh x/cosh x: tek, artan, değerleri (−1, 1).',
        'cosh²x − sinh²x = 1; eˣ = cosh x + sinh x.'
      ],
      'sinh x = 3/4 ise cosh x, tanh x ve x değerlerini bul.',
      [
        p('Özdeşlikten cosh x’i bul; cosh her zaman pozitif olduğundan pozitif kök alınır.', R`\cosh^2x=1+\sinh^2x=1+\frac{9}{16}=\frac{25}{16}\ \Rightarrow\ \cosh x=\frac54`),
        p('tanh x oranı.', R`\tanh x=\frac{\sinh x}{\cosh x}=\frac{3/4}{5/4}=\frac35`),
        p('eˣ = cosh x + sinh x eşitliğinden x’i bul.', R`e^x=\frac54+\frac34=2\ \Rightarrow\ x=\ln2`),
        p('Kontrol: sinh(ln 2) = (2 − 1/2)/2 = 3/4.', R`\sinh(\ln2)=\frac{2-\frac12}{2}=\frac34\ \checkmark`)
      ],
      'cosh² + sinh² = 1 yazmak (doğrusu eksi) ya da (cosh x)′ = −sinh x diyerek trigonometrik formülü taşımak.'
    ),
    'Ters hiperbolik fonksiyonlar ve diğer dallar': d(
      [
        'Ters trigonometrik fonksiyonların cebirsel bir formülü yoktur; ama ters hiperbolik fonksiyonlar logaritmayla açıkça yazılabilir. Bunun nedeni hiperbolik fonksiyonların eˣ’in cebirsel birleşimleri olmasıdır: sinh y = x denklemi eʸ için ikinci dereceden bir denkleme dönüşür ve bu denklem çözülebilir.',
        'Dal seçimi yine bire birlikten gelir. sinh ve tanh zaten bire birdir; cosh ise çift fonksiyon olduğu için cosh(−2) = cosh 2 olur ve tersini tanımlamak için yalnız x ≥ 0 kısmı kullanılır. Bu seçim arcosh’un çıktısının negatif olmamasını ve logaritmik formülde “+√” işaretinin seçilmesini sağlar.',
        'Türev formülleri bir karşılaştırma tablosu olarak ezberlenebilir: arcsin ↔ 1/√(1 − x²), arsinh ↔ 1/√(1 + x²); arctan ↔ 1/(1 + x²), artanh ↔ 1/(1 − x²). Hiperbolik tarafta işaretlerin değişmesi, cosh² − sinh² = 1 özdeşliğindeki eksi işaretinin yansımasıdır.'
      ],
      'arsinh, arcosh, artanh içeren değer, tanım kümesi ve türev sorularında; logaritmik biçimin türetilmesi istendiğinde.',
      [
        'arsinh x = ln(x + √(x² + 1)): her x için tanımlı.',
        'arcosh x = ln(x + √(x² − 1)), x ≥ 1: cosh’un [0, ∞) dalının tersi.',
        'artanh x = (1/2) ln[(1 + x)/(1 − x)], |x| < 1.',
        'Türevler: 1/√(x² + 1), 1/√(x² − 1), 1/(1 − x²).'
      ],
      'arsinh x = ln(x + √(x² + 1)) olduğunu göster ve bu formülden türevini bul.',
      [
        p('y = arsinh x ise x = sinh y. Tanımı yaz ve eʸ ile çarp.', R`x=\frac{e^y-e^{-y}}{2}\ \Rightarrow\ e^{2y}-2x\,e^y-1=0`),
        p('eʸ = t için ikinci dereceden denklemi çöz; t > 0 olduğu için yalnız artı işaretli kök kalır (x − √(x² + 1) < 0).', R`t=\frac{2x\pm\sqrt{4x^2+4}}{2}=x\pm\sqrt{x^2+1}\ \Rightarrow\ e^y=x+\sqrt{x^2+1}`),
        p('Logaritma al.', R`\operatorname{arsinh}x=y=\ln\!\big(x+\sqrt{x^2+1}\big)`),
        p('Türev: (ln u)′ = u′/u; pay ortak paydada √(x² + 1) + x olur ve sadeleşir.', R`\frac{1+\frac{x}{\sqrt{x^2+1}}}{x+\sqrt{x^2+1}}=\frac{\frac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}}{x+\sqrt{x^2+1}}=\frac{1}{\sqrt{x^2+1}}`)
      ],
      'artanh’ı |x| ≥ 1 için hesaplamaya çalışmak ya da logaritmik formülde eʸ için negatif kökü de çözüm saymak.'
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
      [
        'L’Hôpital kuralının sezgisi lineerleştirmedir. f(a) = g(a) = 0 ise a’nın yakınında f(x) ≈ f′(a)(x − a) ve g(x) ≈ g′(a)(x − a) olur; (x − a) çarpanları sadeleşince oran f′(a)/g′(a)’ya yaklaşır. Yani iki fonksiyon birlikte sıfıra giderken, hangisinin “daha hızlı” gittiğini türevleri belirler.',
        'Kuralın şartları süs değildir. Biçim belirsiz değilse kural yanlış sonuç verir: x → 0 için (1 + x)/(2 + x) = 1/2 iken türevler oranı 1/1 = 1’dir. Bu yüzden her uygulamadan önce biçimi yazmak, hem doğru sonuca hem de tam puana götürür.',
        'Büyüme sıralaması (ln x ≪ xᵖ ≪ eᵃˣ) L’Hôpital ile kolayca kanıtlanır ve limit sorularında çok zaman kazandırır. Örneğin x¹⁰⁰/eˣ için kural 100 kez uygulanır ama sonuç baştan bellidir: 0. İstatistikte olasılık yoğunluklarının kuyruklarında e^(−x²) gibi terimlerin her polinomu yenmesi bu sıralamanın sonucudur.'
      ],
      'Doğrudan yerine koyunca 0/0 veya ∞/∞ çıkan, cebirsel sadeleştirmenin zor olduğu limitlerde; özellikle üstel, logaritmik ve trigonometrik ifadeler karışık olduğunda.',
      [
        '0/0, ∞/∞: L’Hôpital’in doğrudan uygulanabildiği iki biçim.',
        'f′/g′: pay ve paydanın ayrı ayrı türevlerinin oranı (bölümün türevi değil).',
        'g′(x) ≠ 0: a’nın çevresinde paydanın türevi sıfır olmamalı.',
        'ln x ≪ xᵖ ≪ eᵃˣ: x → ∞ iken büyüme sıralaması.'
      ],
      'lim[x→0] (x − sin x)/x³ limitini hesapla.',
      [
        p('Yerine koy: 0 − 0 bölü 0. Biçim 0/0; L’Hôpital uygulanabilir.', R`\lim_{x\to0}\frac{x-\sin x}{x^3}\quad\Big(\frac00\Big)`),
        p('Birinci uygulama: biçim yine 0/0 (1 − cos 0 = 0).', R`\lim_{x\to0}\frac{1-\cos x}{3x^2}\quad\Big(\frac00\Big)`),
        p('İkinci uygulama: biçim yine 0/0.', R`\lim_{x\to0}\frac{\sin x}{6x}\quad\Big(\frac00\Big)`),
        p('Üçüncü uygulama (veya sin x/x → 1 bilgisi) belirli bir sonuç verir.', R`\lim_{x\to0}\frac{\cos x}{6}=\frac16`)
      ],
      'Pay ve paydayı ayrı türevlemek yerine bölüm kuralıyla bölümün türevini almak ya da biçim belirli olduktan sonra kuralı uygulamaya devam etmek.'
    ),
    'Çarpım, fark ve kuvvet belirsizlikleri': d(
      [
        'Yedi belirsizlik biçiminin (0/0, ∞/∞, 0·∞, ∞ − ∞, 1^∞, 0⁰, ∞⁰) hepsi bir yarışmayı anlatır: iki etki birbirine zıt yönde çeker ve sonuç hangisinin güçlü olduğuna bağlıdır. L’Hôpital bu yarışmayı yalnız bölüm biçiminde yönetebilir; bu yüzden ilk iş her biçimi bölüme çevirmektir.',
        'Kuvvet belirsizliklerinde logaritma, üssü aşağı indirip çarpıma çevirir. Sonra üstel fonksiyon sürekli olduğu için limit ile eˣ yer değiştirebilir: lim e^(ln y) = e^(lim ln y). Bu adım, süreklilik konusundaki bileşke kuralının doğrudan uygulamasıdır.',
        '1^∞ belirsizliği sürekli faiz probleminin ta kendisidir: yıllık %100 faiz yılda n kez işletilirse para (1 + 1/n)ⁿ katına çıkar ve n → ∞ iken bu değer e’ye yaklaşır. Taban 1’e yaklaşsa da üssün büyümesi sonucu 1’den uzaklaştırır.'
      ],
      '0·∞, ∞ − ∞ ya da tabanı ve üssü birlikte değişen 1^∞, 0⁰, ∞⁰ biçimli limitlerde.',
      [
        '0·∞ → 0/0 veya ∞/∞: f·g = f/(1/g).',
        '∞ − ∞ → ortak payda, eşlenik veya baskın terimi ayırma.',
        '1^∞, 0⁰, ∞⁰ → ln y = v ln u → 0·∞.',
        'y → e^ℓ: logaritmanın limiti ℓ ise asıl limit.'
      ],
      'lim[x→∞] (1 + 3/x)^(2x) limitini bul.',
      [
        p('Biçim 1^∞. y deyip logaritma al; 0·∞ çıkar ve bölüme çevrilir.', R`\ln y=2x\ln\Big(1+\frac3x\Big)=\frac{\ln(1+3/x)}{1/(2x)}\quad\Big(\frac00\Big)`),
        p('Pay ve paydayı türevle: payın türevi (−3/x²)/(1 + 3/x), paydanın türevi −1/(2x²).', R`\frac{\frac{-3/x^2}{1+3/x}}{-\frac{1}{2x^2}}=\frac{6}{1+3/x}`),
        p('Limiti al.', R`\lim_{x\to\infty}\frac{6}{1+3/x}=6\ \Rightarrow\ \ln y\to6`),
        p('Üstel fonksiyonla geri dön; kalıpla da uyumlu (a = 3, b = 2, ab = 6).', R`\lim_{x\to\infty}\Big(1+\frac3x\Big)^{2x}=e^6`)
      ],
      '1^∞ = 1 kabul etmek ya da ln y’nin limitini (6) son cevap olarak yazıp e^6’ya dönmeyi unutmak.'
    ),
    'Kritik noktalar ve mutlak ekstremum': d(
      [
        'Bir tepenin zirvesinde yürürken ne yukarı ne aşağı gidersin: eğim sıfırdır. Fermat Teoremi bu sezgiyi kesinleştirir. Ama eğimin sıfır olması zirve olmayı garanti etmez (x³’teki düzlük gibi) ve zirvede eğim tanımsız da olabilir (sivri bir dağ tepesi, |x|’in köşesi). Bu yüzden kritik sayı tanımı iki parçalıdır.',
        'Kapalı aralık yönteminin gücü, ekstremumun ancak üç tür noktada olabileceğini bilmesidir: türevin sıfır olduğu yerler, türevin olmadığı yerler ve uç noktalar. Sürekli bir fonksiyonun kapalı aralıkta mutlak ekstremumları kesin var olduğu için (Ekstremum Değer Teoremi), bu sonlu aday listesindeki en büyük ve en küçük değer cevaptır.',
        'Kesirli üslü fonksiyonlarda türevin tanımsız olduğu noktaları atlamak sık yapılan bir hatadır. f′(x) = 5(x − 2)/(3x^(1/3)) gibi bir türevde paydayı sıfır yapan x = 0, fonksiyonun tanımlı olduğu bir noktadır ve çoğu zaman cevabın kendisidir.'
      ],
      'Kapalı aralıkta en büyük/en küçük değer, kritik sayıların listesi ya da “yerel ekstremum olabilecek noktalar” sorulduğunda.',
      [
        'Kritik sayı: c ∈ D_f ve (f′(c) = 0 veya f′(c) yok).',
        'Fermat: iç noktada yerel ekstremum + türev var ⇒ f′(c) = 0.',
        'Mutlak ekstremum: tüm aralıktaki en büyük/en küçük değer.',
        'Kapalı aralık yöntemi: kritik noktalar + uç noktalar, sonra karşılaştırma.'
      ],
      'f(x) = x^(2/3)(x − 5) fonksiyonunun [−1, 4] aralığındaki mutlak ekstremumlarını bul.',
      [
        p('Fonksiyonu aç ve türevle; ortak x^(−1/3) çarpanını al.', R`f(x)=x^{5/3}-5x^{2/3},\qquad f'(x)=\frac53x^{-1/3}(x-2)=\frac{5(x-2)}{3\sqrt[3]{x}}`),
        p('Kritik sayılar: x = 2 (türev sıfır) ve x = 0 (türev yok, f tanımlı). İkisi de aralıkta.', R`c\in\{0,\ 2\}`),
        p('Adayların değerleri.', R`f(-1)=1\cdot(-6)=-6,\quad f(0)=0,\quad f(2)=-3\sqrt[3]{4}\approx-4{,}76,\quad f(4)=-\sqrt[3]{16}\approx-2{,}52`),
        p('Karşılaştır: en büyük değer 0 (x = 0’da, türevin olmadığı nokta), en küçük değer −6 (x = −1, uç nokta).', R`\max f=f(0)=0,\qquad \min f=f(-1)=-6`)
      ],
      'Yalnız f′ = 0 köklerine bakıp türevin tanımsız olduğu noktaları ve uç noktaları aday listesinden atlamak.'
    ),
    'Rolle ve Ortalama Değer Teoremi': d(
      [
        'Rolle Teoremi, Ekstremum Değer Teoremi ile Fermat Teoremi’nin birleşimidir. f kapalı aralıkta sürekli olduğu için bir maksimum ve bir minimum alır. İkisi de uçlarda olsaydı f sabit olurdu (uçlar eşit), o zaman her noktada f′ = 0’dır. Değilse en az biri içeridedir ve orada türev var olduğu için f′ = 0 olmak zorundadır.',
        'ODT, Rolle’ye bir “eğim düzeltmesi” yapılarak kanıtlanır: f’den kesen doğrusu çıkarılınca elde edilen g(x) = f(x) − [kesen] fonksiyonunun uç değerleri eşit olur; Rolle g′(c) = 0 verir, bu da f′(c) = kesen eğimi demektir. Bu yüzden ODT, Rolle’nin döndürülmüş hâlidir.',
        'ODT’nin önemi c’yi bulmaktan çok, sonuçlarındadır: türevi sıfır olan fonksiyonun sabit olması, türevi pozitif olanın artan olması ve birçok eşitsizlik ODT ile kanıtlanır. Teorem, bir fonksiyon hakkındaki “yerel” türev bilgisini “aralık boyunca” değişim bilgisine bağlayan köprüdür.'
      ],
      'Teoremin koşullarının kontrolü, garanti edilen c’nin bulunması ya da bir denklemin kök sayısının sınırlanması istendiğinde.',
      [
        'f ∈ C[a, b]: kapalı aralıkta süreklilik (uçlar dâhil).',
        '(a, b)’de türevli: yalnız iç noktalarda türev gerekir.',
        '[f(b) − f(a)]/(b − a): kesen eğimi (ortalama değişim).',
        'c ∈ (a, b): en az bir tane; tek olmak zorunda değil.'
      ],
      'f(x) = x³ − x için [0, 2] üzerinde ODT’yi, [−1, 1] üzerinde Rolle’yi doğrula.',
      [
        p('Koşullar: f polinom olduğu için her aralıkta sürekli ve türevlidir. f′(x) = 3x² − 1.', R`f'(x)=3x^2-1`),
        p('ODT, [0, 2]: kesen eğimi (6 − 0)/2 = 3. f′(c) = 3 denklemini çöz.', R`3c^2-1=3\ \Rightarrow\ c^2=\frac43\ \Rightarrow\ c=\frac{2}{\sqrt3}\approx1{,}155\in(0,2)`),
        p('Rolle, [−1, 1]: f(−1) = 0 = f(1) olduğundan eğim 0’dır.', R`3c^2-1=0\ \Rightarrow\ c=\pm\frac{1}{\sqrt3}\approx\pm0{,}577`),
        p('İki değer de (−1, 1) içindedir; Rolle en az bir c garanti eder, burada iki tane çıkmıştır (yerel maksimum ve minimum).', R`c_{1,2}=\pm\frac{1}{\sqrt3}\in(-1,1)`)
      ],
      'Koşulları kontrol etmeden teoremi uygulamak (örneğin 1/x’e [−1, 1] üzerinde ODT) ya da f′(c) denkleminin aralık dışındaki kökünü cevap olarak vermek.'
    ),
    'Artış, azalış ve optimizasyon kurma': d(
      [
        'f′ > 0 ⇒ f artan sonucu sezgisel görünse de kanıtı ODT’ye dayanır: x₁ < x₂ için f(x₂) − f(x₁) = f′(c)(x₂ − x₁) olur ve sağdaki iki çarpan da pozitiftir. Aralığın kopuk olmaması bu yüzden önemlidir: 1/x’in türevi her yerde negatiftir ama f(−1) = −1 < 1 = f(1); fonksiyon her parçada azalan olsa da tanım kümesinin tamamında azalan değildir.',
        'Optimizasyonun asıl zorluğu kalkülüs değil, modellemedir. Sözel problemi bir fonksiyona çevirmek, kısıtı kullanarak tek değişkene indirmek ve değişkenin fiziksel aralığını yazmak çözümün yarısından fazlasıdır. Türev alma ve kritik nokta bulma bundan sonra mekaniktir.',
        'Kritik noktanın gerçekten istenen tür (maksimum/minimum) olduğu gerekçelendirilmelidir. Kapalı aralıkta değerleri karşılaştırmak, açık aralıkta ise birinci türevin işaret değişimi ya da ikinci türev testi kullanılır. İstatistikte en çok olabilirlik ve en küçük kareler kestirimleri tam olarak bu tür optimizasyon problemleridir.'
      ],
      'Monotonluk aralıkları, en büyük/en küçük alan–hacim–maliyet problemleri ya da “f′ işaretinden f’nin davranışını yorumlayınız” soruları geldiğinde.',
      [
        'f′ > 0 aralıkta ⇒ f kesin artan (ODT ile kanıt).',
        'Amaç fonksiyonu Q(x): en büyük/küçük yapılacak büyüklük.',
        'Kısıt: değişkenleri birbirine bağlayan denklem; tek değişkene indirmek için kullanılır.',
        'Fiziksel aralık: uzunluk > 0 gibi koşullardan gelen tanım kümesi.'
      ],
      '12 cm × 12 cm kare kartonun köşelerinden x kenarlı kareler kesilip kenarlar katlanarak üstü açık kutu yapılıyor. Hacmi en büyük yapan x nedir?',
      [
        p('Model: taban kenarı 12 − 2x, yükseklik x. Uzunluklar pozitif olmalı: 0 < x < 6.', R`V(x)=x(12-2x)^2,\qquad 0<x<6`),
        p('Türevi çarpım kuralıyla al ve ortak (12 − 2x) çarpanını çıkar.', R`V'(x)=(12-2x)^2+x\cdot2(12-2x)(-2)=(12-2x)(12-6x)`),
        p('Aralıktaki kritik nokta x = 2 (x = 6 uçtur ve hacim sıfırdır). İşaret: x < 2’de V′ > 0, 2 < x < 6’da V′ < 0.', R`x=2:\quad V'\ \ +\ \to\ -\ \Rightarrow\ \text{yerel (ve tek) maksimum}`),
        p('Uçlara yaklaşırken hacim 0’a gider; maksimum hacim x = 2’de.', R`V(2)=2\cdot8^2=128\ \text{cm}^3`)
      ],
      'Kısıtı kullanmadan iki değişkenli fonksiyonun türevini almaya çalışmak ya da kritik noktayı bulup maksimum olduğunu gerekçelendirmemek.'
    ),
    'L’Hôpital sonuç vermezse yöntem değiştir': d(
      [
        'L’Hôpital teoremi “türevler oranının limiti L ise, özgün limit de L’dir” der; tersini söylemez. Türevler oranının limiti yoksa teoremin öncülü sağlanmamıştır ve teorem sessiz kalır. Bu, “eğer yağmur yağarsa yol ıslaktır” cümlesinden “yağmur yağmadıysa yol kurudur” sonucunu çıkaramamaya benzer.',
        'Salınım genellikle sin, cos gibi sınırlı ama limitsiz terimlerden gelir. Bu terimler türevlendiğinde de sınırlı ve limitsiz kalır, bu yüzden L’Hôpital onları ortadan kaldıramaz. Oysa özgün ifadede bu terim çoğunlukla sıfıra giden bir çarpanla birliktedir ve sıkıştırma teoremi sonucu hemen verir.',
        'Döngü ise kökler ve üsteller gibi türevi kendisine benzeyen fonksiyonlarda görülür. Bu durumda en iyi araç baskın terime bölmektir: kökten |x| çıkarmak ya da eˣ’e bölmek, ifadeyi tek adımda belirli bir biçime getirir. Sınavda L’Hôpital’i iki kez uygulayıp başa döndüğünü fark etmek ve yöntem değiştirmek, değerli bir problem çözme becerisidir.'
      ],
      'L’Hôpital uygulandığında türevler oranının salındığı, başa döndüğü ya da giderek karmaşıklaştığı limitlerde.',
      [
        'lim f′/g′ yok ⇏ lim f/g yok: teorem bu durumda bilgi vermez.',
        'Salınım: türev oranında cos x, sin x gibi limitsiz terimler.',
        'Döngü: iki uygulamadan sonra aynı ifadeye dönme (kök, eˣ ± e⁻ˣ).',
        'Alternatifler: cebirsel ayrıştırma, baskın terime bölme, sıkıştırma, bilinen limitler.'
      ],
      'lim[x→0] x²·sin(1/x)/sin x limitini hesapla.',
      [
        p('Biçim 0/0’dır (x² sin(1/x) → 0 sıkıştırmayla, sin x → 0). L’Hôpital denendiğinde türevler oranı şöyle olur:', R`\frac{2x\sin\frac1x-\cos\frac1x}{\cos x}`),
        p('cos(1/x) terimi x → 0 iken −1 ile 1 arasında salınır; türevler oranının limiti yoktur. L’Hôpital bu limit hakkında bilgi vermez.', R`\lim_{x\to0}\cos\tfrac1x\ \ \text{yok}\ \Rightarrow\ \text{L’H sonuç vermez}`),
        p('Yöntem değiştir: ifadeyi bilinen limitlerle iki çarpana ayır.', R`\frac{x^2\sin\frac1x}{\sin x}=\frac{x}{\sin x}\cdot\Big(x\sin\frac1x\Big)`),
        p('x/sin x → 1 ve sıkıştırmayla |x sin(1/x)| ≤ |x| → 0. Çarpım 0’dır.', R`\lim_{x\to0}\frac{x^2\sin(1/x)}{\sin x}=1\cdot0=0`)
      ],
      'Türevler oranının limiti olmadığı için “limit yoktur” sonucuna varmak ya da döngüye giren bir ifadeye L’Hôpital’i defalarca uygulamaya devam etmek.'
    ),
    'Birinci türev testi ve işaret tablosu': d(
      [
        'Yerel maksimum, fonksiyonun yükselişten inişe geçtiği yerdir. Yükseliş f′ > 0, iniş f′ < 0 demek olduğundan maksimumu tanımanın en doğrudan yolu türevin işaretinin + → − değişmesini görmektir. Birinci türev testi bu basit gözlemin kendisidir ve f′(c) = 0 olup olmamasından bağımsız çalışır.',
        'İşaret tablosu, f′’yi her aralıkta tek tek hesaplamadan işaretini bulmanın düzenli bir yoludur. Türev çarpanlarına ayrıldığında her çarpanın işareti kökünün solunda ve sağında bellidir; çarpanların işaretleri çarpılarak her aralığın sonucu bulunur. Çift kuvvetli çarpanlar işareti değiştirmediği için x⁴ − 4x³ örneğinde x = 0 kritik olduğu hâlde ekstremum değildir.',
        'Bir yerel maksimumun yerel minimumdan küçük olabileceğini unutma: x + 4/x fonksiyonunda yerel maksimum −4, yerel minimum 4’tür. “Yerel” sözcüğü yalnız yakın çevreyle karşılaştırmayı anlatır; mutlak ekstremum ayrı bir sorudur.'
      ],
      'Yerel ekstremum, artan–azalan aralıkları ya da kritik noktaların sınıflandırılması istendiğinde; özellikle f″’nin hesaplanmasının zor olduğu veya f′(c)’nin olmadığı durumlarda.',
      [
        'f′: + → −: yerel maksimum; − → +: yerel minimum.',
        'İşaret değişmiyor: kritik nokta ama ekstremum değil (eyer/düzlük).',
        'Çift katlı çarpan: (x − r)² işaret değiştirmez.',
        'Ekstremum değeri f(c): orijinal fonksiyondan hesaplanır.'
      ],
      'f(x) = (x² − 3)eˣ fonksiyonunun yerel ekstremumlarını ve monotonluk aralıklarını bul.',
      [
        p('Çarpım kuralıyla türevi al ve eˣ’i ortak çarpan olarak çıkar.', R`f'(x)=2xe^x+(x^2-3)e^x=(x^2+2x-3)e^x=(x+3)(x-1)e^x`),
        p('eˣ > 0 olduğundan işareti (x + 3)(x − 1) belirler. Kritik noktalar −3 ve 1.', R`(-\infty,-3):\ +,\qquad (-3,1):\ -,\qquad (1,\infty):\ +`),
        p('x = −3’te + → −: yerel maksimum. x = 1’de − → +: yerel minimum. Değerleri f’den hesapla.', R`f(-3)=6e^{-3}\approx0{,}30,\qquad f(1)=-2e\approx-5{,}44`),
        p('Monotonluk: (−∞, −3) ve (1, ∞) üzerinde artan, (−3, 1) üzerinde azalan.', R`f\uparrow\ (-\infty,-3)\cup(1,\infty),\qquad f\downarrow\ (-3,1)`)
      ],
      'Ekstremum değerini f′(c)’de hesaplamak (sonuç hep 0 çıkar) ya da tanım dışı bir noktayı (x + 4/x’te 0) ekstremum diye listelemek.'
    ),
    'Konkavlık ve gerçek büküm noktası': d(
      [
        'Birinci türev grafiğin yönünü, ikinci türev ise bükülme yönünü söyler. Artan bir fonksiyon iki farklı biçimde artabilir: giderek hızlanarak (eˣ gibi, yukarı konkav) ya da giderek yavaşlayarak (√x gibi, aşağı konkav). Bu ayrım f″’nin işaretinde görülür.',
        'Büküm noktası, eğrinin “kâse”den “kubbe”ye (ya da tersine) geçtiği yerdir. Bu geçişte eğim bir ekstremum değerine ulaşır: örneğin bir salgın eğrisinde büküm noktası, vaka artış hızının en yüksek olduğu ve yavaşlamanın başladığı andır. Bu yüzden büküm noktaları uygulamada da yorum taşır.',
        'f″(c) = 0 koşulunun yetersizliği, f′(c) = 0 koşulunun ekstremum için yetersizliğiyle aynı mantıktadır: sıfır olmak, işaret değiştirmek demek değildir. Çift katlı kökte (x⁴’ün f″ = 12x²’sinde olduğu gibi) işaret korunur. Bu yüzden büküm her zaman bir işaret tablosuyla doğrulanır.'
      ],
      'Konkavlık aralıkları, büküm noktaları ya da eğri çiziminin ikinci türev aşaması sorulduğunda.',
      [
        'f″ > 0: yukarı konkav (∪); eğri teğetlerin üstünde.',
        'f″ < 0: aşağı konkav (∩); eğri teğetlerin altında.',
        'Büküm noktası: f sürekli ve f″ işaret değiştirir.',
        'Büküm adayı: f″(c) = 0 veya f″(c) yok (f(c) tanımlı).'
      ],
      'f(x) = ln(1 + x²) fonksiyonunun konkavlık aralıklarını ve büküm noktalarını bul.',
      [
        p('Birinci türev zincir kuralıyla.', R`f'(x)=\frac{2x}{1+x^2}`),
        p('İkinci türev bölüm kuralıyla; payı sadeleştir.', R`f''(x)=\frac{2(1+x^2)-2x\cdot2x}{(1+x^2)^2}=\frac{2(1-x^2)}{(1+x^2)^2}`),
        p('Payda her zaman pozitif. Pay (1 − x)(1 + x): −1 < x < 1’de pozitif, dışarıda negatif.', R`f''>0\ \text{(}-1,1\text{)}\ \Rightarrow\ \cup,\qquad f''<0\ \text{(}|x|>1\text{)}\ \Rightarrow\ \cap`),
        p('x = ±1’de işaret değişir ve f tanımlıdır; y değeri f(±1) = ln 2.', R`\text{büküm noktaları: }(-1,\ln2)\ \text{ve}\ (1,\ln2)`)
      ],
      'f″ = 0 olan her noktayı büküm saymak ya da büküm noktasının y değerini f″’den hesaplamak.'
    ),
    'Yerel ekstremum için ikinci türev testi': d(
      [
        'İkinci türev testi, konkavlık ile yatay teğetin birleşimidir. f′(c) = 0 olan bir noktada grafik yataydır; f″(c) > 0 ise bu yatay noktanın çevresinde eğri yukarı bükülür ve nokta bir çukurun dibidir. f″(c) < 0 ise aşağı bükülür ve tepe olur.',
        'Testin kararsız kaldığı durum (f″(c) = 0), eğrinin c’de “düzleşmiş” olduğunu gösterir; bu düzlük minimum, maksimum ya da büküm olabilir. Taylor açılımı açısından bakıldığında, f″(c) = 0 iken davranışı daha yüksek mertebe türevler belirler: ilk sıfır olmayan türevin mertebesi çiftse ekstremum, tekse büküm vardır.',
        'Testin üstünlüğü hızıdır: işaret tablosu kurmadan tek bir değer hesaplanır. Zayıflığı ise yalnız durağan noktalara uygulanabilmesi ve kararsız kalabilmesidir. Bu yüzden iyi bir çözüm iki testi de bilir ve duruma göre seçer.'
      ],
      'Durağan noktaların min/max türü sorulduğunda, özellikle f″’nin kolay hesaplandığı ve f′’nin işaret tablosunun zor olduğu durumlarda.',
      [
        'Durağan nokta: f′(c) = 0 (test yalnız bunlara uygulanır).',
        'f″(c) > 0 ⇒ yerel min; f″(c) < 0 ⇒ yerel max.',
        'f″(c) = 0 ⇒ test kararsız; birinci türev testine geç.',
        'Türevsiz kritik nokta (köşe): ikinci türev testi kullanılamaz.'
      ],
      'f(x) = x³ − 3x² − 9x + 5 fonksiyonunun yerel ekstremumlarını ikinci türev testiyle bul.',
      [
        p('Birinci türevi çarpanlarına ayır; durağan noktalar −1 ve 3.', R`f'(x)=3x^2-6x-9=3(x-3)(x+1)`),
        p('İkinci türev.', R`f''(x)=6x-6`),
        p('x = −1’de f″ = −12 < 0: yerel maksimum. Değeri f’den hesapla.', R`f(-1)=-1-3+9+5=10\ \Rightarrow\ \text{yerel max }(-1,10)`),
        p('x = 3’te f″ = 12 > 0: yerel minimum.', R`f(3)=27-27-27+5=-22\ \Rightarrow\ \text{yerel min }(3,-22)`)
      ],
      'f″(c) = 0 durumunda “ekstremum yoktur” sonucuna varmak ya da f′(c) ≠ 0 olan bir noktada f″’ye bakıp ekstremum ilan etmek.'
    ),
    'Düşey, yatay ve eğik asimptotlar': d(
      [
        'Asimptotlar grafiğin “sonsuzdaki iskeleti”dir. Grafiği çizmeye başlamadan önce asimptotları belirlemek, eğrinin uçlarda nereye gideceğini ve düşey asimptotların iki yanında hangi yöne kaçacağını gösterir; geri kalan çizim bu iskeletin içine yerleştirilir.',
        'Düşey asimptot limit konusundaki “sayı/0” durumunun grafik karşılığıdır; delik ise “0/0” durumunun. Bu yüzden paydanın her sıfırını otomatik asimptot saymak hatadır; önce sadeleştirmek ve payın o noktadaki değerine bakmak gerekir.',
        'Eğik asimptot formülleri sezgiseldir: grafik büyük x’te y = mx + b doğrusu gibi davranıyorsa f(x)/x oranı eğim m’ye, f(x) − mx farkı da kesişim b’ye yaklaşır. Rasyonel fonksiyonlarda polinom bölmesi aynı sonucu daha hızlı verir ve ayrıca kalan kesrin işaretiyle grafiğin asimptotun üstünde mi altında mı olduğunu gösterir.'
      ],
      'Eğri çiziminin asimptot adımında ve “fonksiyonun tüm asimptotlarını bulunuz” sorularında.',
      [
        'x = a düşey: lim[x→a±] f = ±∞ (en az bir yönde).',
        'y = L yatay: lim[x→±∞] f = L (her yön ayrı).',
        'y = mx + b eğik: m = lim f(x)/x, b = lim (f(x) − mx).',
        'Delik: sadeleşen çarpan; asimptot değildir.'
      ],
      'f(x) = (2x² + 3x − 1)/(x + 1) fonksiyonunun bütün asimptotlarını bul.',
      [
        p('Düşey: payda x = −1’de sıfır; pay 2 − 3 − 1 = −2 ≠ 0. Sayı/0 olduğundan x = −1 düşey asimptot.', R`\lim_{x\to-1^+}f=\frac{-2}{0^+}=-\infty,\qquad \lim_{x\to-1^-}f=\frac{-2}{0^-}=+\infty`),
        p('Polinom bölmesi: 2x² + 3x − 1 = (x + 1)(2x + 1) − 2.', R`f(x)=2x+1-\frac{2}{x+1}`),
        p('Kalan −2/(x + 1) iki yönde de sıfıra gider: eğik asimptot y = 2x + 1. m ve b formülleriyle kontrol.', R`m=\lim\frac{f(x)}{x}=2,\qquad b=\lim\big(f(x)-2x\big)=\lim\frac{x-1}{x+1}=1`),
        p('Payın derecesi büyük olduğundan limit ±∞; yatay asimptot yoktur.', R`x=-1\ \text{düşey},\qquad y=2x+1\ \text{eğik},\qquad \text{yatay yok}`)
      ],
      'Paydanın her sıfırını sadeleştirmeden düşey asimptot saymak ya da yalnız x → +∞ yönüne bakıp x → −∞’daki farklı asimptotu atlamak.'
    ),
    'Eğri çiziminin bütünlüklü sırası': d(
      [
        'Eğri çizimi bir yapbozdur: her adım bir parça bilgi verir ve son resim bütün parçalarla uyumlu olmalıdır. Sıranın mantığı “büyükten küçüğe”dir: önce tanım kümesi ve asimptotlar grafiğin genel çerçevesini, sonra f′ yönleri, en son f″ bükülmeleri belirler.',
        'Özet tablo, bilgileri bir arada görmeyi sağlar. Sayı doğrusundaki her aralık için f′’nin işareti (↑/↓) ve f″’nin işareti (∪/∩) yan yana yazılınca, eğrinin o aralıktaki dört olası biçiminden (artan–kâse, artan–kubbe, azalan–kâse, azalan–kubbe) hangisi olduğu doğrudan okunur.',
        'Tutarlılık kontrolü en değerli adımdır. Bir maksimum ile minimum arasında en az bir büküm olmalıdır; artan bir aralık bir asimptota aşağıdan yaklaşıyorsa değerler o asimptotun altında kalmalıdır. Bu tür çelişkiler bir işaret hatasını hemen ele verir.'
      ],
      'Bir fonksiyonun grafiğinin “bütün ayrıntılarıyla” çizilmesi istendiğinde; sınavlarda genellikle tek soruda birçok konuyu birleştiren uzun soru olarak.',
      [
        'D_f, simetri, kesişimler: iskelet.',
        'Asimptotlar: uç davranış ve sonsuzdaki çerçeve.',
        'f′ tablosu: ↑/↓ ve yerel ekstremumlar.',
        'f″ tablosu: ∪/∩ ve büküm noktaları; y değerleri f’den.'
      ],
      'f(x) = x/(x² + 1) fonksiyonunun grafiğini çizmek için gereken bütün bilgileri bul.',
      [
        p('Tanım ℝ; f(−x) = −f(x) tek fonksiyon (orijine simetrik); tek kesişim (0, 0); payın derecesi küçük olduğundan y = 0 yatay asimptot, düşey asimptot yok.', R`D_f=\mathbb R,\quad f(-x)=-f(x),\quad y=0\ \text{yatay asimptot}`),
        p('f′ = (1 − x²)/(x² + 1)²: (−1, 1)’de pozitif (artan), dışarıda negatif (azalan).', R`\text{yerel max }\Big(1,\tfrac12\Big),\qquad \text{yerel min }\Big(-1,-\tfrac12\Big)`),
        p('f″ = 2x(x² − 3)/(x² + 1)³: işaret sırası (−∞, −√3): −, (−√3, 0): +, (0, √3): −, (√3, ∞): +.', R`\text{büküm: }\Big(-\sqrt3,-\tfrac{\sqrt3}{4}\Big),\ (0,0),\ \Big(\sqrt3,\tfrac{\sqrt3}{4}\Big)`),
        p('Çizim: soldan y = 0’ın altından gelir, −1’de minimuma iner, 1’e kadar yükselir, 1’de maksimum yapar ve y = 0’a yukarıdan yaklaşır. Değerler daima [−1/2, 1/2] aralığındadır.', R`R_f=\Big[-\tfrac12,\ \tfrac12\Big]`)
      ],
      'Kritik ve büküm noktalarının y değerlerini türevlerden hesaplamak ya da tablolarla çelişen (örneğin artan aralıkta inen) bir eğri çizmek.'
    ),
    'Eğik asimptotla grafiğin konumunu bulma': d(
      [
        'Polinom bölmesi, rasyonel fonksiyonu “doğru + küçük düzeltme” olarak yazar. Doğru, büyük |x| değerlerindeki davranışı; düzeltme ise grafiğin bu doğrudan ne kadar ve hangi yönde saptığını gösterir. Bu ayrıştırma eğri çiziminde hem asimptotu hem de yaklaşma yönünü tek hesapla verir.',
        'Grafiğin eğik veya yatay asimptotunu kesmesi sık karşılaşılan bir yanılgıyı düzeltir: asimptot “asla dokunulamayan çizgi” değildir. Düşey asimptot gerçekten kesilemez, çünkü orada fonksiyon tanımsızdır; ama yatay ve eğik asimptotlar yalnız sonsuzdaki davranışı anlatır ve sonlu bölgede kesilebilir.',
        'Farkın işaret tablosu, düşey asimptotlar ve farkın sıfırları tarafından bölünen bölgelerde kurulur. Her dal ayrı değerlendirilir: düşey asimptotun iki yanında grafik asimptot doğrusunun farklı taraflarında olabilir.'
      ],
      'Eğri çiziminde grafiğin eğik/yatay asimptota göre konumu, asimptotu kesip kesmediği ya da hangi yönden yaklaştığı sorulduğunda.',
      [
        'f = (mx + b) + R/Q: bölüm asimptot, kalan/payda fark.',
        'R/Q > 0: grafik asimptotun üstünde; R/Q < 0: altında.',
        'R(x) = 0: grafik asimptotu keser.',
        'Q(x) = 0: düşey asimptot; işaret tablosunu böler.'
      ],
      'f(x) = x³/(x² − 1) fonksiyonunun eğik asimptotunu ve grafiğin bu asimptota göre konumunu bul.',
      [
        p('Polinom bölmesi: x³ = x(x² − 1) + x.', R`f(x)=x+\frac{x}{x^2-1}\ \Rightarrow\ y=x\ \text{eğik asimptot}`),
        p('Fark x/(x² − 1) = x/((x − 1)(x + 1)). Sıfırı x = 0 (kesişim), tanımsız noktaları x = ±1 (düşey asimptotlar).', R`d(x)=\frac{x}{(x-1)(x+1)}`),
        p('İşaret tablosu: dört bölge.', R`(-\infty,-1):\ -,\quad (-1,0):\ +,\quad (0,1):\ -,\quad (1,\infty):\ +`),
        p('Yorum: x < −1’de grafik y = x’in altında (aşağıdan yaklaşır), −1 < x < 0’da üstünde, (0, 0)’da asimptotu keser, 0 < x < 1’de altında, x > 1’de üstünde (yukarıdan yaklaşır).', R`f(0)=0=0\ \Rightarrow\ (0,0)\ \text{kesişim noktası}`)
      ],
      'Grafiğin eğik asimptotunu asla kesmeyeceğini varsaymak ya da farkın işaretini düşey asimptotlarla bölünen her bölgede ayrı incelememek.'
    ),
    'Kompleks sayının n. kökleri ve Euler gösterimi': d(
      [
        'e^(iθ) = cos θ + i sin θ eşitliği ilk bakışta tuhaf görünse de bir tanım kısaltması gibi kullanılabilir: birim çember üzerindeki θ açılı noktayı tek sembolle yazar. Asıl kazanç üs kurallarının korunmasıdır; e^(iα)·e^(iβ) = e^(i(α+β)) eşitliği trigonometrideki toplam formüllerini tek satırda özetler.',
        'n. kökün neden n tane olduğu açının belirsizliğinden gelir. z’nin argümanı θ, θ + 2π, θ + 4π, … diye yazılabilir. Kuvvet alırken bu farklar kaybolur ama kök alırken n’e bölündükleri için 2π/n aralıklarla farklı açılar üretir. Ancak n adımdan sonra açı tam 2π artar ve başa dönülür.',
        'Köklerin düzgün n-gen oluşturması geometrik bir kontrol sağlar: kübün kökleri eşkenar üçgen, dördüncü kökler kare oluşturur. Bir kök bulunduğunda diğerleri o kökü 2π/n açısıyla döndürerek, yani e^(i2π/n) ile çarparak elde edilir. Bu kökler toplamı sıfır olan simetrik bir küme oluşturur.'
      ],
      'wⁿ = z, zⁿ = a gibi kök bulma sorularında, e^(iθ) gösterimi istenen işlemlerde ve köklerin düzlemdeki yerleşimi sorulduğunda.',
      [
        'e^(iθ) = cos θ + i sin θ: birim çember üzerindeki θ açılı nokta (|e^(iθ)| = 1).',
        'z = r·e^(iθ): modülü r, argümanı θ olan kompleks sayı.',
        'w_k = ⁿ√r · e^(i(θ+2kπ)/n), k = 0, …, n − 1: z’nin n farklı n. kökü.',
        'e^(i2π/n): birimin ilkel n. kökü; bir kökü bununla çarpmak sonraki kökü verir.'
      ],
      'z³ = −8 denkleminin tüm köklerini bul.',
      [
        p('−8’i Euler biçiminde yaz: negatif reel eksende olduğu için modülü 8, argümanı π’dir.', R`-8=8\,e^{i\pi}`),
        p('Kökler modülü ∛8 = 2 olan çember üzerindedir; açıları (π + 2kπ)/3 formülüyle bulunur.', R`w_k=2\,e^{\,i\frac{\pi+2k\pi}{3}},\qquad k=0,1,2`),
        p('Her k için açıyı yerine koy: π/3, π ve 5π/3.', R`w_0=2\Big(\tfrac12+i\tfrac{\sqrt3}{2}\Big)=1+i\sqrt3,\quad w_1=2e^{i\pi}=-2,\quad w_2=1-i\sqrt3`),
        p('Kontrol: toplamları (1 + i√3) + (−2) + (1 − i√3) = 0; ayrıca (−2)³ = −8. Kökler eşkenar bir üçgenin köşeleridir.', R`w_0+w_1+w_2=0`)
      ],
      'Yalnız reel kökü (−2) yazıp diğer iki kompleks kökü atlamak ya da açıyı 2kπ eklemeden n’e bölüp tek kökte kalmak.'
    ),
    'Tamlık aksiyomu, supremum ve infimum': d(
      [
        'Sayı doğrusunun “deliksiz” olması sezgiseldir ama ispatlarda kullanılabilmesi için kesin bir ifadeye ihtiyaç vardır. Tamlık aksiyomu bu ifadedir: üstten sınırlı her boş olmayan reel küme bir en küçük üst sınıra sahiptir. Aynı cümle ℚ için yanlıştır; {x ∈ ℚ : x² < 2} kümesinin ℚ’da en küçük üst sınırı yoktur, çünkü aday √2 rasyonel değildir.',
        'Supremum “kümenin tavanı”dır ama tavan kümenin içinde olmak zorunda değildir. (0, 1) açık aralığında 1’den büyük her sayı bir üst sınırdır; en küçüğü 1’dir ve 1 kümede yoktur. Bu yüzden maksimum her kümede bulunmayabilir; supremum ise tamlık sayesinde her üstten sınırlı kümede bulunur.',
        'ε-ölçütü supremumu işlemsel hâle getirir: s bir üst sınırdır ve s’nin altındaki hiçbir sayı (s − ε) üst sınır değildir. Bu iki adımlı düşünme, dizilerde “sınırlı monoton dizi yakınsaktır” teoreminin ispatında aynen kullanılır: artan ve üstten sınırlı bir dizinin limiti, terimlerinin supremumudur.'
      ],
      'Bir kümenin en büyük/en küçük değeri, sınırları, sup–inf ayrımı ya da monoton dizi yakınsaklığının gerekçesi sorulduğunda.',
      [
        'M üst sınır: ∀a ∈ A için a ≤ M. Alt sınır benzer biçimde a ≥ m.',
        'sup A: en küçük üst sınır; inf A: en büyük alt sınır.',
        'max A: kümenin en büyük elemanı; varsa sup A’ya eşittir.',
        'Arşimet özelliği: her ε > 0 için 1/n < ε olacak bir n ∈ ℕ vardır.'
      ],
      'A = {1 − 1/n : n ∈ ℕ⁺} kümesinin sup, inf, max ve min değerlerini gerekçesiyle bul.',
      [
        p('Elemanları yaz: n arttıkça 1/n küçüldüğü için elemanlar artar ve 1’e yaklaşır.', R`A=\left\{0,\ \tfrac12,\ \tfrac23,\ \tfrac34,\ \dots\right\}`),
        p('Alt taraf: en küçük eleman n = 1’de elde edilen 0’dır; bu yüzden inf A = min A = 0.', R`1-\tfrac1n\ge 0\ \ \forall n,\qquad 0\in A\ \Rightarrow\ \inf A=\min A=0`),
        p('Üst taraf: her eleman 1’den küçüktür, yani 1 bir üst sınırdır. Daha küçük bir üst sınır olmadığını ε-ölçütüyle göster.', R`\varepsilon>0,\ n>\tfrac1\varepsilon\ \Rightarrow\ 1-\tfrac1n>1-\varepsilon\ \Rightarrow\ \sup A=1`),
        p('1 − 1/n = 1 olacak bir n yoktur; supremum kümede olmadığı için maksimum yoktur.', R`1\notin A\ \Rightarrow\ \max A\ \text{yok}`)
      ],
      'Supremumun kümede olduğunu varsayıp “max A = 1” yazmak ya da yalnız üst sınır olduğunu gösterip ε-adımını (en küçük olduğunu) atlamak.'
    ),
    'Polinom ve rasyonel fonksiyonlar': d(
      [
        'Polinomlar analizin en iyi davranan fonksiyonlarıdır: her yerde tanımlı, sürekli ve türevlenebilirdir. Büyük |x| değerlerinde en yüksek dereceli terim diğerlerini ezdiği için grafiğin iki ucu yalnız aₙxⁿ ile belirlenir. Bu, limitte derece karşılaştırmasının da temelidir.',
        'Katlılık kuralı işaret tablosundan gelir. (x − r)ᵐ çarpanı r’yi geçerken m tekse işaret değiştirir, m çiftse aynı işarette kalır. İşaret değişiyorsa grafik ekseni keser, değişmiyorsa ekseni yalnız teğet olarak ziyaret eder. Bu bilgi kökleri bilinen bir polinomun grafiğini hesap yapmadan kabaca çizmeyi sağlar.',
        'Rasyonel fonksiyonda paydanın kökü iki farklı şey olabilir. Pay da aynı noktada sıfırsa (0/0 durumu) çarpan sadeleşir ve grafikte yalnız tek bir nokta eksik kalır: delik. Pay sıfır değilse fonksiyon o noktanın yakınında sınırsız büyür: düşey asimptot. Bu ayrım limit konusundaki 0/0 ve sayı/0 ayrımının ta kendisidir.'
      ],
      'Polinom ve rasyonel fonksiyonların grafik iskeleti, kökleri, delikleri ve asimptotları sorulduğunda; limit ve eğri çizimine hazırlıkta.',
      [
        'deg p = n: polinomun derecesi; en fazla n reel kök.',
        '(x − r)ᵐ: r kökü m katlıdır; m tek → keser, m çift → değer.',
        'P(x)/Q(x): rasyonel fonksiyon; Q(x) = 0 olan x’ler tanım kümesinde değildir.',
        'Delik: sadeleşen çarpanın kökü; düşey asimptot: sadeleşmeden sonra paydada kalan kök.'
      ],
      'f(x) = (x² − 1)/(x² − x − 2) fonksiyonunun tanım kümesini, deliğini, asimptotlarını ve eksen kesişimlerini bul.',
      [
        p('Pay ve paydayı çarpanlarına ayır; tanım kümesi paydanın kökleri dışındaki her yerdir.', R`f(x)=\frac{(x-1)(x+1)}{(x-2)(x+1)},\qquad D_f=\mathbb{R}\setminus\{-1,2\}`),
        p('Ortak çarpan (x + 1) sadeleşir: x = −1’de delik vardır. Deliğin y değerini sadeleşmiş formülden bul.', R`f(x)=\frac{x-1}{x-2}\ (x\ne-1),\qquad \text{delik: }\Big(-1,\ \frac{-2}{-3}\Big)=\Big(-1,\ \frac23\Big)`),
        p('Paydada kalan kök x = 2 düşey asimptottur. Pay ve payda dereceleri eşit olduğundan yatay asimptot baş katsayılar oranıdır.', R`x=2\ \ \text{düşey asimptot},\qquad y=\frac11=1\ \ \text{yatay asimptot}`),
        p('Kesişimler: pay kökü x = 1 (sadeleşmemiş) x eksenini keser; y eksenini f(0) noktasında keser.', R`f(1)=0,\qquad f(0)=\frac{-1}{-2}=\frac12`)
      ],
      'Sadeleşen çarpanın kökünü de düşey asimptot saymak ya da deliğin y değerini sadeleşmemiş formülde hesaplamaya çalışıp 0/0 bulmak.'
    ),
    'Yüksek mertebe türevler ve Leibniz kuralı': d(
      [
        'n. türev sorusu, sonsuz sayıda türevi tek bir formülde toplamayı ister. Bu yüzden hesaplamadan çok örüntü tanımaya dayanır: her türevde üs bir azalıyor ve öne iniyorsa katsayılar faktöriyel gibi birikir; negatif üslerde her adımda işaret değişir. Örüntü bulunduktan sonra tümevarımla doğrulanabilir.',
        'Leibniz kuralı, çarpım kuralının n kez uygulanmasının toplu sonucudur ve binom açılımıyla aynı yapıya sahiptir: (a + b)ⁿ açılımındaki her aᵏbⁿ⁻ᵏ terimi yerine u⁽ᵏ⁾v⁽ⁿ⁻ᵏ⁾ gelir. n = 1 için u′v + uv′ çarpım kuralını, n = 2 için u″v + 2u′v′ + uv″ sonucunu verir.',
        'Kuralın gücü, çarpanlardan biri düşük dereceli bir polinom olduğunda ortaya çıkar. x²·eˣ çarpımının 100. türevinde x²’nin yalnız ilk iki türevi sıfırdan farklı olduğundan toplamda yalnız üç terim kalır. Bu yapı Taylor serileri ve diferansiyel denklemlerde sürekli karşımıza çıkar.'
      ],
      'f⁽ⁿ⁾ için genel formül, belirli bir yüksek türevin (f⁽¹⁰⁾ gibi) değeri ya da polinom × üstel/trigonometrik çarpımların yüksek türevi sorulduğunda.',
      [
        'f⁽ⁿ⁾: n. türev; f⁽⁰⁾ = f.',
        'n! = 1·2·…·n: üslerin ardışık öne inmesinden doğan katsayı.',
        'C(n, k) = n!/(k!(n − k)!): binom katsayısı.',
        '(uv)⁽ⁿ⁾ = Σ C(n, k) u⁽ᵏ⁾ v⁽ⁿ⁻ᵏ⁾: Leibniz kuralı.'
      ],
      'f(x) = x²·e³ˣ fonksiyonunun n. türevini bul ve f⁽ⁿ⁾(0) değerini hesapla.',
      [
        p('u = x² ve v = e³ˣ seç. u’nun türevleri: u′ = 2x, u″ = 2, sonrakiler 0. v’nin türevleri: v⁽ᵐ⁾ = 3ᵐe³ˣ.', R`u=x^2,\ u'=2x,\ u''=2,\ u'''=0;\qquad v^{(m)}=3^me^{3x}`),
        p('Leibniz kuralında yalnız k = 0, 1, 2 terimleri sıfırdan farklıdır (u’yu k kez türevliyoruz).', R`f^{(n)}=\binom n0x^2\,3^ne^{3x}+\binom n1 2x\,3^{n-1}e^{3x}+\binom n2 2\,3^{n-2}e^{3x}`),
        p('Katsayıları düzenle: C(n, 2)·2 = n(n − 1).', R`f^{(n)}(x)=3^{n-2}e^{3x}\big[9x^2+6nx+n(n-1)\big]`),
        p('x = 0 koy; kontrol olarak n = 2 için f″(0) = 2 çıkmalı (x²e³ˣ’in ikinci türevi 0’da 2’dir).', R`f^{(n)}(0)=3^{n-2}\,n(n-1),\qquad f''(0)=3^0\cdot2\cdot1=2\ \checkmark`)
      ],
      'Leibniz toplamında binom katsayılarını unutmak ya da polinomun türevleri sıfırlandıktan sonra da terim yazmaya devam etmek.'
    ),
    'Ekstremum Değer Teoremi ve mutlak ekstremumun varlığı': d(
      [
        'EDT bir varlık teoremidir: “en yüksek nokta vardır” der ama nerede olduğunu söylemez. Yeri bulmak Fermat Teoremi ve kapalı aralık yönteminin işidir. İki teorem birlikte çalışır: EDT var olduğunu, Fermat da yalnız kritik noktalar ve uçlarda olabileceğini söyler.',
        'Teoremin kanıtı reel sayıların tamlığına dayanır. Sürekli bir fonksiyonun kapalı aralıktaki değerleri sınırlıdır ve tamlık bu değerlerin bir supremumu olduğunu garanti eder; süreklilik ve aralığın kapalı olması da bu supremumun bir noktada gerçekten alındığını sağlar. Bu, sayı kümeleri konusundaki supremum fikrinin analizdeki en önemli uygulamalarından biridir.',
        'Açık ve sonsuz aralıklar gerçek problemlerde sıkça çıkar (pozitif uzunluklar, tüm zamanlar). Bu durumda ekstremumun varlığı ayrıca gösterilmelidir; uç limitleri kritik değerlerden kötü (maksimum için küçük) ise mutlak ekstremum kritik noktada alınmıştır. İstatistikte olabilirlik fonksiyonunun maksimumunun varlığı tam olarak bu tür bir argümanla gösterilir.'
      ],
      'Mutlak ekstremumun var olup olmadığı, açık/sonsuz aralıklarda en büyük–en küçük değer ya da teoremin koşullarının neden gerekli olduğu sorulduğunda.',
      [
        'f ∈ C[a, b]: kapalı ve sınırlı aralıkta süreklilik (EDT’nin koşulu).',
        'Mutlak maksimum alınır: f(d) ≥ f(x) olacak bir d ∈ [a, b] vardır.',
        'sup ≠ max: değerlere yaklaşılması alınması demek değildir.',
        'Uç limiti: açık/sonsuz uçlarda değerin yerine geçen karşılaştırma ölçütü.'
      ],
      'f(x) = x·e⁻ˣ fonksiyonunun [0, ∞) üzerindeki mutlak ekstremumlarını bul.',
      [
        p('Aralık sonsuz olduğu için EDT doğrudan uygulanmaz; varlığı kendimiz göstereceğiz. Türevi al.', R`f'(x)=e^{-x}-xe^{-x}=(1-x)e^{-x}`),
        p('Kritik nokta x = 1. Sol uçta değer, sağda limit (L’Hôpital: x/eˣ → 1/eˣ → 0).', R`f(1)=\frac1e\approx0{,}368,\qquad f(0)=0,\qquad \lim_{x\to\infty}\frac{x}{e^x}=0`),
        p('İşaret: x < 1’de f′ > 0, x > 1’de f′ < 0. f önce artıp sonra azalır; x = 1 tek tepe noktasıdır.', R`f'\!:\ +\ (0<x<1),\quad -\ (x>1)`),
        p('Karşılaştırma: 1/e her uç değerden ve uç limitinden büyük ⇒ mutlak maksimum. Değerler 0’dan küçük olmaz ve 0, x = 0’da alınır ⇒ mutlak minimum.', R`\max_{[0,\infty)}f=f(1)=\frac1e,\qquad \min_{[0,\infty)}f=f(0)=0`)
      ],
      'Açık veya sonsuz aralıkta EDT’yi koşulsuz uygulayıp yalnız kritik noktalara bakmak ya da uçta yaklaşılan ama alınmayan değeri ekstremum saymak.'
    ),
    'Ortalama Değer Teoremi’nin sonuçları ve eşitsizlikler': d(
      [
        '“Türevi sıfır olan fonksiyon sabittir” cümlesi bariz görünür ama ODT olmadan kanıtlanamaz. Türev her noktada yalnız “yerel” bir bilgidir; iki uzak nokta arasındaki farkı türevle ilişkilendiren köprü ODT’dir: f(x₂) − f(x₁) = f′(c)(x₂ − x₁).',
        'Eşitsizlik kanıtlarında ODT’nin c’si bilinmez ama aralığı bilinir. Bu yeterlidir: f′(c)’yi c’nin aralığı üzerinden alttan ve üstten sınırlamak, f(b) − f(a) farkını sınırlar. ln(1 + x) < x, eˣ ≥ 1 + x ve |sin a − sin b| ≤ |a − b| gibi analizin temel eşitsizlikleri bu tek fikirle kanıtlanır.',
        'Kök sayısı sorularında iki teorem birbirini tamamlar. ADT “en az bir kök” der; Rolle ise f’nin iki kökü arasında f′’nin bir kökü olması gerektiğini söyleyerek kök sayısını sınırlar. f′ hiç sıfır olmuyorsa f’nin iki kökü olamaz. Daha genel olarak, f′’nin k kökü varsa f’nin en fazla k + 1 kökü vardır.'
      ],
      'Bir özdeşliğin türevle kanıtı, ODT ile eşitsizlik kanıtı ya da “denklemin tam olarak bir kökü olduğunu gösteriniz” türü sorularda.',
      [
        'f′ ≡ 0 (I aralığında) ⇒ f sabit: aralık bağlantılı olmalı.',
        'f′ = g′ ⇒ f = g + C: aynı türevli fonksiyonlar sabit farklıdır.',
        'f(b) − f(a) = f′(c)(b − a): ODT; c ∈ (a, b) bilinmez ama sınırlıdır.',
        'Rolle ⇒ f’nin iki kökü arasında f′’nin bir kökü: f′ ≠ 0 ise en fazla bir kök.'
      ],
      'x > 0 için x/(1 + x) < ln(1 + x) < x eşitsizliğini kanıtla.',
      [
        p('f(t) = ln(1 + t) fonksiyonu [0, x] üzerinde sürekli, (0, x)’te türevlidir. ODT uygula.', R`\ln(1+x)-\ln(1+0)=f'(c)\,(x-0)=\frac{x}{1+c},\qquad 0<c<x`),
        p('c’nin aralığından 1 + c’yi sınırla: 1 < 1 + c < 1 + x.', R`1<1+c<1+x\ \Rightarrow\ \frac{1}{1+x}<\frac{1}{1+c}<1`),
        p('x > 0 ile çarp; eşitsizlik yönü korunur.', R`\frac{x}{1+x}<\frac{x}{1+c}<x`),
        p('Orta terim ln(1 + x) olduğundan sonuç elde edilir.', R`\frac{x}{1+x}<\ln(1+x)<x\qquad(x>0)\qquad\blacksquare`)
      ],
      'ODT’deki c’yi belirli bir sayı sanıp hesaplamaya çalışmak ya da kök sayısı sorusunda yalnız ADT ile “tek kök” demek.'
    ),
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
