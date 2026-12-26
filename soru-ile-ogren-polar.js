/* MAT3 "Soru ile Öğren" — Modül 2: Kutupsal iki katlı integral ve değişken dönüşümü (10–11. hafta · 2. Vize) */
(() => {
  'use strict';
  const R = String.raw;
  const reg = (window.MAT3_SORU_ILE_OGREN = window.MAT3_SORU_ILE_OGREN || {
    version: 1,
    modules: {},
    items: []
  });

  reg.modules['polar-jacobian'] = {
    id: 'polar-jacobian',
    order: 2,
    week: '10–11. hafta · 2. Vize',
    title: 'Kutupsal iki katlı integral ve değişken dönüşümü',
    shortTitle: 'Kutupsal · Jakobiyen',
    intro: R`Dairesel, halka ve eğik bölgelerde köklü Kartezyen sınırlarla boğuşmak yerine $dA = r\,dr\,d\theta$ ve genel $|J| = |\partial(x,y)/\partial(u,v)|$ alan ölçeğini ustalıkla kullan. Kutupsal dönüşüm, Gauss olasılık integrali, paralelkenar, eliptik ve doğrusal olmayan dönüşümleri her adımın geometrik gerekçesiyle öğren.`
  };

  reg.items.push(
    {
      id: 'plr-01',
      moduleId: 'polar-jacobian',
      order: 1,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 0,
        sectionTitle: 'Kutupsal koordinatlarda alan elemanı: dA = r dr dθ'
      },
      title: 'Sol Yarım Halkada Kutupsal Geçiş (dA = r dr dθ)',
      difficulty: 'kolay',
      estimatedMinutes: 5,
      prerequisiteConcept: R`Kutupsal koordinat dönüşümü ($x = r\cos\theta$, $y = r\sin\theta$), birim çember bölgeleri ve dikdörtgen bölgede Fubini ayrılabilirliği.`,
      conceptSummary: R`Bu derste birinci bölge dışındaki bir halka dilimini kutupsal sınırlara çevirmeyi ve **$dA = r\,dr\,d\theta$** alan elemanındaki $r$ çarpanının nereden geldiğini öğreneceksin. Kartezyen koordinatlarda bu halka dilimi üç ayrı köklü parçaya bölünürken, kutupsal geçiş hem sınırları sabitler hem de paydadaki $r^2$ ile sadeleşerek integrali tek satıra indirir.`,
      prompt: R`$R = \{(x,y) : 1 \le x^2 + y^2 \le 4,\ x \le 0\}$ sol yarım halka bölgesi üzerinde aşağıdaki iki katlı integrali kutupsal koordinatlara geçerek hesaplayınız.`,
      promptLatex: R`\iint_R \frac{x}{x^2 + y^2}\,dA, \qquad R = \left\{(x,y) : 1 \le x^2 + y^2 \le 4,\ x \le 0\right\}`,
      strategyCheck: {
        prompt: R`İntegrale başlamadan önce: $R = \{(x,y) : 1 \le x^2 + y^2 \le 4,\ x \le 0\}$ bölgesi için hangi koordinat sistemi ve hangi $(r, \theta)$ aralığı doğrudur?`,
        options: [
          R`Kutupsal koordinatlar: $1 \le r \le 2$ ve $0 \le \theta \le \pi$`,
          R`Kutupsal koordinatlar: $1 \le r \le 2$ ve $\frac{\pi}{2} \le \theta \le \frac{3\pi}{2}$`,
          R`Kutupsal koordinatlar: $1 \le r \le 4$ ve $\frac{\pi}{2} \le \theta \le \frac{3\pi}{2}$`,
          R`Kartezyen Tip I: $-2 \le x \le 0$ ve $-\sqrt{4-x^2} \le y \le \sqrt{4-x^2}$`
        ],
        correctIndex: 1,
        explanation: R`Hem bölge eşmerkezli çemberlerden oluşan bir halka parçası hem de integrand $x^2 + y^2$ içerdiği için kutupsal koordinatlar açık ara en temiz yoldur. $1 \le r^2 \le 4$ koşulu ($r \ge 0$ olduğundan) $1 \le r \le 2$ verir; **$x \le 0$ sol yarı düzlem** (II. ve III. bölgeler) olduğundan $\theta \in [\frac{\pi}{2}, \frac{3\pi}{2}]$ olur. $[0,\pi]$ aralığı $y \ge 0$ üst yarı düzlemine aittir; $r \le 4$ ise $r^2 = 4$ denkleminde karekök almayı unutma hatasıdır. Kartezyen Tip I seçeneği ise içteki $x^2+y^2 < 1$ boşluğunu hiç çıkarmadan tam yarım diski tarar.`
      },
      steps: [
        {
          title: '1. Bölgeyi kutupsal sınırlarla oku (r ve θ aralığı)',
          math: R`1 \le r^2 \le 4 \implies 1 \le r \le 2, \qquad x = r\cos\theta \le 0 \implies \frac{\pi}{2} \le \theta \le \frac{3\pi}{2}`,
          why: R`Orijin merkezli iki çember ($r = 1$ ve $r = 2$) arasında kalan halka, $r$ boyunca sabit $[1,2]$ aralığına dönüşür. $x \le 0$ koşulu düzlemin sol yarısını (II. ve III. bölgeleri) seçtiği için açı $+y$ ekseninden ($\theta = \frac{\pi}{2}$) başlayıp $-x$ ekseninden geçerek $-y$ eksenine ($\theta = \frac{3\pi}{2}$) kadar uzanır.`,
          rule: R`Orijin merkezli halka dilimleri kutupsalda $[a,b] \times [\alpha,\beta]$ biçiminde **sabit sınırlı bir kutupsal dikdörtgendir**; çeyrek/yarı düzlem açısını daima $x = r\cos\theta$ ve $y = r\sin\theta$ işaretlerinden oku.`,
          pitfall: R`$x \le 0$ yerine refleksle $0 \le \theta \le \pi$ (üst yarı düzlem, $y \ge 0$) yazmak veya $r^2 \le 4$ sınırını $r \le 4$ almak çok sıktır. Dikkat: $[0,\pi]$ yazılsaydı $\int_0^\pi \cos\theta\,d\theta = 0$ çıkarak negatif integranda imkânsız bir sıfır sonucu verirdi!`
        },
        {
          title: '2. İntegrandı ve dA = r dr dθ alan elemanını dönüştür',
          math: R`\frac{x}{x^2 + y^2}\,dA = \frac{r\cos\theta}{r^2} \cdot (r\,dr\,d\theta) = \frac{r^2\cos\theta}{r^2}\,dr\,d\theta = \cos\theta\,dr\,d\theta`,
          why: R`Kutupsal bir dilimde radyal kalınlık $\Delta r$, yay uzunluğu ise $r\,\Delta\theta$ olduğu için küçük alan elemanı $\Delta A \approx r\,\Delta r\,\Delta\theta$ olur; yani orijinden uzaklaştıkça aynı açı dilimi daha geniş alan tarar. İşte bu Jakobiyen çarpanı $r$, integranddaki $\frac{r}{r^2} = \frac{1}{r}$ ile birebir sadeleşerek $r$ değişkenini tamamen temizler.`,
          rule: R`Kutupsal koordinata geçerken $x = r\cos\theta$, $y = r\sin\theta$, $x^2+y^2 = r^2$ yazılır ve alan elemanı her zaman **$dA = r\,dr\,d\theta$** ($r \ge 0$) ile değiştirilir.`,
          pitfall: R`Alan elemanındaki $r$ çarpanını unutup yalnızca $dr\,d\theta$ yazmak 2. vizenin en yaygın puan kaybıdır: $r$ atlanırsa içeride $\frac{\cos\theta}{r}$ kalır ve $\int_1^2 \frac{1}{r}\,dr = \ln 2$ gelerek yanlışlıkla $-2\ln 2$ bulunur.`
        },
        {
          title: '3. Sabit sınırlar sayesinde integrali iki çarpana ayır',
          math: R`\iint_R \frac{x}{x^2 + y^2}\,dA = \int_{\pi/2}^{3\pi/2} \int_1^2 \cos\theta\,dr\,d\theta = \left(\int_{\pi/2}^{3\pi/2} \cos\theta\,d\theta\right)\left(\int_1^2 1\,dr\right)`,
          why: R`Hem $r \in [1,2]$ hem de $\theta \in [\frac{\pi}{2}, \frac{3\pi}{2}]$ sınırları sabit sayılar olduğundan ve integrand $g(r)h(\theta) = 1 \cdot \cos\theta$ biçiminde ayrıldığı için Fubini ayrılabilirlik kısayolu doğrudan uygulanır. Böylece iki bağımsız tek değişkenli integral elde edilir.`,
          rule: R`Sınırlar sabit bir $[a,b] \times [\alpha,\beta]$ dikdörtgeniyse ve integrand $g(r)h(\theta)$ çarpımıysa $\int_\alpha^\beta\int_a^b g(r)h(\theta)\,dr\,d\theta = \left(\int_\alpha^\beta h(\theta)\,d\theta\right)\left(\int_a^b g(r)\,dr\right)$ yazılabilir.`
        },
        {
          title: '4. İki tek katlı integrali hesapla ve işaret sağlaması yap',
          math: R`\Bigl[\sin\theta\Bigr]_{\pi/2}^{3\pi/2} \cdot \Bigl[r\Bigr]_1^2 = \bigl(\sin\tfrac{3\pi}{2} - \sin\tfrac{\pi}{2}\bigr)(2 - 1) = (-1 - 1)\cdot 1 = -2`,
          why: R`Sonucun negatif çıkması bir hata değil, beklenen geometrik gerçektir: $R$ bölgesinin tamamında $x \le 0$ (iç bölgede kesin negatif) ve payda $x^2 + y^2 \ge 1 > 0$ olduğundan integrand bölge boyunca negatiftir. Negatif bir fonksiyonun iki katlı integrali mutlaka negatif olmalıdır.`,
          rule: R`Hesabı bitirince **işaret sağlaması** yap: bölge boyunca $f(x,y) \le 0$ ise integral $\le 0$, $f(x,y) \ge 0$ ise integral $\ge 0$ çıkmalıdır.`,
          pitfall: R`Sonuç $-2$ çıktığında “alan/integral eksi olamaz” sanarak işareti artıya çevirmek veya mutlak değer almak yanlıştır; iki katlı integral alan değil, **işaretli hacim/toplam** hesaplar (yalnızca $f = 1$ alındığında alan verir).`
        }
      ],
      answerLatex: R`\iint_R \frac{x}{x^2 + y^2}\,dA = -2`,
      takeaway: R`Eşmerkezli çember ve eksen sınırları gördüğünde önce bölgenin hangi çeyreklerde kaldığını çizip $\theta$ aralığını sabitle, ardından **$dA = r\,dr\,d\theta$** çarpanını integralin başına yaz. Hesap bittiğinde integrandın bölge üzerindeki işaretiyle sonucun işaretini karşılaştırmak, yanlış çeyrek veya eksik sınır hatalarını saniyeler içinde yakalar.`,
      followUpCheck: {
        prompt: R`Aşağıdaki Kartezyen iki katlı integral kutupsal koordinatlara doğru biçimde çevrildiğinde hangisi elde edilir?`,
        math: R`\int_{-3}^0 \int_{-\sqrt{9-x^2}}^0 f(x,y)\,dy\,dx`,
        options: [
          R`$\int_{\pi/2}^{\pi} \int_0^3 f(r\cos\theta, r\sin\theta)\,r\,dr\,d\theta$`,
          R`$\int_{\pi}^{3\pi/2} \int_0^3 f(r\cos\theta, r\sin\theta)\,dr\,d\theta$`,
          R`$\int_{\pi}^{3\pi/2} \int_0^3 f(r\cos\theta, r\sin\theta)\,r\,dr\,d\theta$`,
          R`$\int_{\pi}^{3\pi/2} \int_0^9 f(r\cos\theta, r\sin\theta)\,r\,dr\,d\theta$`
        ],
        correctIndex: 2,
        explanation: R`Verilen eşitsizlikler $-3 \le x \le 0$ ve $-\sqrt{9-x^2} \le y \le 0$ olduğundan $x \le 0$ ve $y \le 0$, yani bölge **III. bölgedeki** ($x^2+y^2 \le 9$) çeyrek disktir. Yarıçap $0 \le r \le 3$, açı $\pi \le \theta \le \frac{3\pi}{2}$ olur ve alan elemanı $r\,dr\,d\theta$ unutulmaz. İlk seçenek II. bölgeyi, ikinci seçenek eksik $r$ çarpanını, son seçenek ise $r^2=9$ yerine $r=9$ tuzağını içerir.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    },

    {
      id: 'plr-02',
      moduleId: 'polar-jacobian',
      order: 2,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 2,
        sectionTitle: 'Kutupsal dönüşümle hacim ve Gauss olasılık integrali'
      },
      relatedSections: [0],
      title: 'Koni ile Paraboloid Arasında Kutupsal Hacim',
      difficulty: 'kolay',
      estimatedMinutes: 6,
      prerequisiteConcept: R`İki yüzey arası hacim ($V = \iint_R (z_{\text{üst}} - z_{\text{alt}})\,dA$), ikinci derece denklem çözümü ve $dA = r\,dr\,d\theta$.`,
      conceptSummary: R`Bu soruda taban bölgesi açıkça verilmeyen dairesel bir 3B cismin hacmini bulacaksın. İki radyal yüzeyin kesişiminden $xy$-düzlemindeki taban yarıçapını çıkaracak, $r \ge 0$ koşuluyla geçersiz kökü eleyecek ve $(z_{\text{üst}} - z_{\text{alt}})\,r\,dr\,d\theta$ integralini geometrik sağlamayla doğrulayacaksın.`,
      prompt: R`Alttan $z = \sqrt{x^2 + y^2}$ konisi, üstten ise $z = 6 - x^2 - y^2$ paraboloidi ile sınırlanan katı cismin hacmini kutupsal iki katlı integral kullanarak hesaplayınız.`,
      promptLatex: R`V = \iint_R \bigl(z_{\text{üst}} - z_{\text{alt}}\bigr)\,dA, \qquad \sqrt{x^2 + y^2} \le z \le 6 - x^2 - y^2`,
      strategyCheck: {
        prompt: R`Taban bölgesi $R$ soruda ayrıca verilmediğine göre yarıçap sınırı nasıl bulunur ve hacim integrali nasıl kurulur?`,
        options: [
          R`$r = 6 - r^2 \implies r^2 + r - 6 = 0$ denkleminden $r \ge 0$ şartıyla $r = 2$ bulunur; $V = \int_0^{2\pi}\int_0^2 (6 - r^2 - r)\,r\,dr\,d\theta$ kurulur.`,
          R`Paraboloidin $z = 0$ ile kesişiminden $r = \sqrt{6}$ bulunur; $V = \int_0^{2\pi}\int_0^{\sqrt{6}} (6 - r^2)\,r\,dr\,d\theta$ kurulur.`,
          R`$r^2 + r - 6 = 0$ kökleri $-3$ ve $2$ olduğundan $V = \int_0^{2\pi}\int_{-3}^2 (6 - r^2 - r)\,r\,dr\,d\theta$ kurulur.`,
          R`$r = 2$ bulunur ve $V = \int_0^{2\pi}\int_0^2 (6 - r^2 - r)\,dr\,d\theta$ kurulur.`
        ],
        correctIndex: 0,
        explanation: R`Cismin en geniş yatay gölgesi iki yüzeyin kesiştiği çemberdir: $z_{\text{alt}} = z_{\text{üst}} \implies r = 6 - r^2 \implies (r+3)(r-2) = 0$. Kutupsal yarıçap daima $r \ge 0$ olduğundan $r = -3$ elenir ve $0 \le r \le 2$ alınır. İkinci seçenek koniyi tamamen yok sayar, üçüncü seçenek negatif yarıçapı sınır yapar, son seçenek ise kutupsal alan elemanındaki $r$ çarpanını düşürür.`
      },
      steps: [
        {
          title: '1. İki yüzeyi kutupsala çevirip kesişim çemberini bul',
          math: R`z_{\text{alt}} = r, \quad z_{\text{üst}} = 6 - r^2 \implies r = 6 - r^2 \implies r^2 + r - 6 = 0 \implies (r + 3)(r - 2) = 0 \implies r = 2`,
          why: R`Her iki yüzey de yalnızca $x^2 + y^2 = r^2$ ifadesine bağlı olduğundan $z$ ekseni etrafında dönel simetriktir. Bu iki yüzeyin uzayda birbirini kestiği eğrinin $xy$-düzlemindeki izdüşümü $z_{\text{alt}} = z_{\text{üst}}$ denkleminden gelen $r = 2$ çemberidir (kesişim yüksekliği $z = 2$).`,
          rule: R`Taban bölgesi verilmeyen iki yüzey arası hacim problemlerinde $xy$-gölgesinin sınırı daima **$z_{\text{üst}} = z_{\text{alt}}$** kesişim denkleminden bulunur ve $r \ge 0$ olmayan kökler elenir.`,
          pitfall: R`$(r + 3)(r - 2) = 0$ denkleminden gelen $r = -3$ kökünü alt sınır yapıp $[-3, 2]$ yazmak ya da paraboloidi yanlışlıkla $z = 0$ tabanıyla kesiştirip $r = \sqrt{6}$ almak cismi tamamen bozar.`
        },
        {
          title: '2. Üst–alt yüzey sırasını doğrulayıp 2B gölgeyi (R) tanımla',
          math: R`R = \bigl\{(r,\theta) : 0 \le r \le 2,\ 0 \le \theta \le 2\pi\bigr\}, \qquad r = 0 \text{ için } z_{\text{üst}}(0) = 6 > 0 = z_{\text{alt}}(0)`,
          why: R`Hacim pozitif bir büyüklüktür; bu yüzden integranda daima yüksek olan yüzeyden alçak olan yüzeyi çıkarmalıyız. Bölgenin içindeki $r = 0$ noktasında paraboloid $z = 6$, koni ise $z = 0$ değerini alır; ayrıca $6 - r^2 - r = (2-r)(r+3) \ge 0$ eşitsizliği tüm $[0,2]$ boyunca geçerlidir. Hiçbir açı kısıtı olmadığından $\theta \in [0, 2\pi]$ tam tur döner.`,
          rule: R`İki yüzey arasındaki dikey sütun yüksekliği daima **$h(r,\theta) = z_{\text{üst}} - z_{\text{alt}} \ge 0$** olarak yazılır; şüphede kalırsan $R$ içinden tek bir test noktası koyup kontrol et.`,
          pitfall: R`Sadece tavan yüzeyini ($6 - r^2$) entegre etmek koninin altında kalan boşluğu da hacme ekler; $z_{\text{alt}} - z_{\text{üst}}$ diye ters çıkarmak ise negatif hacim alarmı verir.`
        },
        {
          title: '3. Hacim integraline r dr dθ çarpanını dağıtarak yerleştir',
          math: R`V = \int_0^{2\pi}\int_0^2 \bigl(6 - r^2 - r\bigr)\,r\,dr\,d\theta = \int_0^{2\pi}\int_0^2 \bigl(6r - r^3 - r^2\bigr)\,dr\,d\theta`,
          why: R`Her küçük kutupsal taban parçasının alanı $r\,dr\,d\theta$, yüksekliği ise $6 - r^2 - r$ olduğundan elemanter hacim $(6 - r^2 - r)r\,dr\,d\theta$ olur. $r$ çarpanını parantez içine baştan dağıtmak, terim terim polinom entegrasyonunu hatasız hâle getirir.`,
          rule: R`$(z_{\text{üst}} - z_{\text{alt}})$ farkını tek bir paranteze al ve $dA = r\,dr\,d\theta$ içindeki **$r$ çarpanını parantezin her terimine dağıt**.`,
          pitfall: R`$r$ çarpanını unutmak ($V = \frac{44\pi}{3}$) ya da parantez koymayıp $6 - r^2 - r\cdot r$ şeklinde sadece son terimi $r$ ile çarpmak en sık yapılan cebirsel kaymalardır.`
        },
        {
          title: '4. Radyal ve açısal integralleri tamamla (geometrik sağlama)',
          math: R`\begin{aligned}
V &= \left(\int_0^{2\pi} d\theta\right)\left[\,3r^2 - \frac{r^4}{4} - \frac{r^3}{3}\,\right]_0^2 \\
  &= 2\pi\left(12 - 4 - \frac{8}{3}\right) = 2\pi \cdot \frac{16}{3} = \frac{32\pi}{3}
\end{aligned}`,
          why: R`İntegrand $\theta$’dan bağımsız olduğu için dış integral doğrudan $2\pi$ verir. Geometrik olarak bu cisim “dondurma külahı” gibidir: $z = 2$ düzleminin altında yarıçapı $2$, yüksekliği $2$ olan koninin hacmi $\frac{1}{3}\pi(2^2)(2) = \frac{8\pi}{3}$; üstünde ise taban yarıçapı $2$, yüksekliği $4$ olan paraboloid başlığının hacmi $\frac{1}{2}\pi(2^2)(4) = 8\pi = \frac{24\pi}{3}$ eder. Toplam $\frac{8\pi}{3} + \frac{24\pi}{3} = \frac{32\pi}{3}$ sonucuyla birebir örtüşür!`,
          rule: R`Dönel simetrik cisimlerde sonucu koni ($\frac{1}{3}\pi R^2 h$) ve paraboloid ($\frac{1}{2}\pi R^2 h$) gibi temel hacim formülleriyle çapraz kontrol et.`
        }
      ],
      answerLatex: R`V = \frac{32\pi}{3}`,
      takeaway: R`Radyal yüzeyler ($x^2 + y^2$ içeren koni, paraboloid, küre) arasındaki hacim sorularında yol haritası hep aynıdır: **$z_{\text{üst}} = z_{\text{alt}}$ ile kesişim yarıçapını bul** ($r \ge 0$), $(z_{\text{üst}} - z_{\text{alt}})$ farkını paranteze alıp **$r\,dr\,d\theta$** ile çarp. Bilinen basit geometrilerle hacim büyüklüğünü kontrol etmek hesap hatasını anında ele verir.`,
      followUpCheck: {
        prompt: R`Aynı koni ($z = \sqrt{x^2+y^2}$) ile paraboloid ($z = 6 - x^2 - y^2$) arasındaki cisim yalnızca **birinci sekizli** ($x \ge 0,\ y \ge 0,\ z \ge 0$) ile sınırlandırılsaydı yeni $\theta$ aralığı ve hacim ne olurdu?`,
        options: [
          R`$0 \le \theta \le \pi$ ve $V = \frac{16\pi}{3}$`,
          R`$0 \le \theta \le \frac{\pi}{2}$ ve $V = \frac{8\pi}{3}$`,
          R`$0 \le \theta \le \frac{\pi}{2}$ ve $V = \frac{4\pi}{3}$`,
          R`$0 \le \theta \le \frac{\pi}{4}$ ve $V = \frac{4\pi}{3}$`
        ],
        correctIndex: 1,
        explanation: R`$0 \le r \le 2$ bölgesinde hem $z = r \ge 0$ hem de $z = 6 - r^2 \ge 2 > 0$ olduğundan $z \ge 0$ şartı zaten tüm cisimde sağlanır. $x \ge 0, y \ge 0$ kısıtı yalnızca $xy$-tabanını I. bölgeye ($0 \le \theta \le \frac{\pi}{2}$) daraltır. İntegrand $\theta$’dan bağımsız olduğu için hacim tam cismin $\frac{\pi/2}{2\pi} = \frac{1}{4}$’ü olur: $\frac{1}{4} \cdot \frac{32\pi}{3} = \frac{8\pi}{3}$.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    },

    {
      id: 'plr-03',
      moduleId: 'polar-jacobian',
      order: 3,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 1,
        sectionTitle: 'Genel kutupsal bölgeler ve eksen dışı çemberler'
      },
      title: 'Doğru–Çember Kesişiminde Değişken r(θ) Sınırı',
      difficulty: 'orta',
      estimatedMinutes: 8,
      prerequisiteConcept: R`Düz doğruların kutupsal denklemleri ($x = c \iff r = c\sec\theta$), orijinden ışın taraması ve çift fonksiyon simetrisi.`,
      conceptSummary: R`Her kutupsal bölge orijinden başlamak zorunda değildir! Bu derste $x = 1$ düşey doğrusu ile $x^2 + y^2 = 4$ çemberi arasında kalan dairesel kesmede **$r_1(\theta) \le r \le r_2(\theta)$** değişken alt sınırını kurmayı öğreneceksin. Ayrıca $(x^2+y^2)^{-3/2}$ ifadesinin orijindeki tekilliğinin bölge dışında kalmasının $r_1(\theta) = \sec\theta > 0$ sınırı için neden hayati olduğunu göreceksin.`,
      prompt: R`$x^2 + y^2 = 4$ çemberinin içinde ve $x = 1$ doğrusunun sağında kalan $R = \{(x,y) : x^2 + y^2 \le 4,\ x \ge 1\}$ bölgesi üzerinde aşağıdaki integrali hesaplayınız.`,
      promptLatex: R`\iint_R \bigl(x^2 + y^2\bigr)^{-3/2}\,dA, \qquad R = \left\{(x,y) : x^2 + y^2 \le 4,\ x \ge 1\right\}`,
      strategyCheck: {
        prompt: R`Kutupsal koordinatlarda $x = 1$ düşey sınırı nasıl ifade edilir ve $R$ bölgesini tarayan $(r, \theta)$ sınırları hangisidir?`,
        options: [
          R`$x = 1 \iff r = 1$ olduğundan $1 \le r \le 2$ ve $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$`,
          R`$x = 1 \iff r = \cos\theta$ olduğundan $0 \le r \le 2$ ve $-\frac{\pi}{3} \le \theta \le \frac{\pi}{3}$`,
          R`$x = 1 \iff r = \sec\theta$ olduğundan $\sec\theta \le r \le 2$ ve $-\frac{\pi}{3} \le \theta \le \frac{\pi}{3}$`,
          R`$x = 1 \iff r = \sec\theta$ olduğundan $\sec\theta \le r \le 2$ ve $0 \le \theta \le 2\pi$`
        ],
        correctIndex: 2,
        explanation: R`$x = r\cos\theta = 1$ denkleminden ($\cos\theta > 0$ için) $r = \frac{1}{\cos\theta} = \sec\theta$ elde edilir. Orijinden çizilen ışın bölgeye önce $r = \sec\theta$ doğrusundan girip $r = 2$ çemberinden çıkar; kesişim $\sec\theta = 2 \iff \cos\theta = \frac{1}{2} \implies \theta = \pm\frac{\pi}{3}$ olur. İlk seçenek $x = 1$ doğrusunu $x^2+y^2 = 1$ çemberiyle karıştırır; ikinci seçenek $r\cos\theta = 1$’i ters çevirip $r=0$’dan başlatır; son seçenek ise $\cos\theta \le 0$ olan açı aralığını da katarak $R$’nin dışına taşar.`
      },
      steps: [
        {
          title: '1. Doğru ve çember sınırlarını kutupsal denkleme çevir',
          math: R`x^2 + y^2 = 4 \iff r = 2, \qquad x = 1 \iff r\cos\theta = 1 \iff r = \frac{1}{\cos\theta} = \sec\theta`,
          why: R`Bölgenin dış sınırı orijin merkezli $r = 2$ çemberi, sol sınırı ise $x = 1$ düşey doğrusudur. İntegrand $(x^2+y^2)^{-3/2} = r^{-3}$ kutupsalda son derece basit olduğu için düz doğru sınırını da $r = \sec\theta$ biçiminde kutupsala çevirmek Kartezyen köklü integrallerden çok daha kısa sürer.`,
          rule: R`Düşey doğru $x = c$ kutupsalda **$r = c\sec\theta$**, yatay doğru $y = c$ ise **$r = c\csc\theta$** denklemine karşılık gelir.`,
          pitfall: R`$x = 1$ doğrusunu $r = 1$ diye yazmak çok sık yapılan geometrik bir karıştırmadır: $r = 1$ bir doğru değil, orijin merkezli birim çemberdir!`
        },
        {
          title: '2. Orijinden ışın taramasıyla r₁(θ), r₂(θ) ve kesişim açılarını bul',
          math: R`\sec\theta = 2 \iff \cos\theta = \frac{1}{2} \implies \theta = -\frac{\pi}{3},\ \frac{\pi}{3} \qquad \Longrightarrow \qquad -\frac{\pi}{3} \le \theta \le \frac{\pi}{3},\quad \sec\theta \le r \le 2`,
          why: R`Orijin $(0,0)$ noktası $x \ge 1$ bölgesinin dışında kaldığı için orijinden çıkan bir $\theta$ ışını bölgeye $r = 0$’da değil, $x = 1$ doğrusu üzerindeki $r_1(\theta) = \sec\theta$ noktasında girer ve $r_2(\theta) = 2$ çemberinde çıkar. İki sınırın kesiştiği $(1, \pm\sqrt{3})$ noktaları ışınların en alt ve en üst açılarını ($\pm\frac{\pi}{3}$) belirler.`,
          rule: R`Genel kutupsal bölgede ışın bölgeye hangi eğriden **giriyorsa o $r_1(\theta)$ alt sınırı**, hangisinden **çıkıyorsa o $r_2(\theta)$ üst sınırı** olur; açı sınırları $r_1(\theta) = r_2(\theta)$ kesişiminden bulunur.`,
          pitfall: R`Kutupsal sınırın her zaman $r = 0$’dan başladığını varsaymak burada ölümcül bir alarm üretir: $0 \le r \le 2$ yazılırsa $\int_0^2 r^{-2}\,dr$ integrali $r = 0$’da $\infty$’a ıraksar!`
        },
        {
          title: '3. İntegrandı dA = r dr dθ ile sadeleştirip iç r integralini al',
          math: R`\begin{aligned}
\iint_R (x^2+y^2)^{-3/2}\,dA &= \int_{-\pi/3}^{\pi/3}\int_{\sec\theta}^2 (r^2)^{-3/2}\cdot r\,dr\,d\theta = \int_{-\pi/3}^{\pi/3}\int_{\sec\theta}^2 r^{-2}\,dr\,d\theta \\
&= \int_{-\pi/3}^{\pi/3} \left[-\frac{1}{r}\right]_{\sec\theta}^2 d\theta = \int_{-\pi/3}^{\pi/3}\left(-\frac{1}{2} + \frac{1}{\sec\theta}\right)d\theta = \int_{-\pi/3}^{\pi/3}\left(\cos\theta - \frac{1}{2}\right)d\theta
\end{aligned}`,
          why: R`$(r^2)^{-3/2} = r^{-3}$ ($r > 0$) ifadesi $dA = r\,dr\,d\theta$ ile çarpılınca $r^{-2}$ olur ve ilkel fonksiyonu $-\frac{1}{r}$ olarak çıkar. Alt sınır $r = \sec\theta$ yerleştirildiğinde $\frac{1}{\sec\theta} = \cos\theta$ sadeleşmesi sekanttan tamamen kurtulmamızı sağlar.`,
          rule: R`İç $r$ integralinin sonucu $\theta$’ya bağlı bir fonksiyon bırakır; trigonometrik ters özdeşlikleri ($\frac{1}{\sec\theta} = \cos\theta$) hemen sadeleştirerek dış integrali hazırla.`,
          pitfall: R`$dA$ içindeki $r$’yi unutmak integrandı $r^{-3}$ bırakır ve $\cos^2\theta$ üretir; ayrıca $\left[-\frac{1}{r}\right]_{\sec\theta}^2$ farkında iki eksinin artı yapmasını kaçırmak işareti tersine çevirir.`
        },
        {
          title: '4. Çift simetriyle dış θ integralini tamamla ve pozitiflik sağlaması yap',
          math: R`2\int_0^{\pi/3}\left(\cos\theta - \frac{1}{2}\right)d\theta = 2\left[\sin\theta - \frac{\theta}{2}\right]_0^{\pi/3} = 2\left(\frac{\sqrt{3}}{2} - \frac{\pi}{6}\right) = \sqrt{3} - \frac{\pi}{3}`,
          why: R`Hem $[-\frac{\pi}{3}, \frac{\pi}{3}]$ aralığı simetrik hem de $\cos\theta - \frac{1}{2}$ fonksiyonu çift olduğundan integrali $2\int_0^{\pi/3}$ biçiminde yazmak alt sınırı sıfırlayarak işaret hatası riskini düşürür. Sağlama: $(x^2+y^2)^{-3/2} > 0$ olduğu için sonuç pozitif çıkmalıdır; gerçekten $\sqrt{3} \approx 1{,}732 > \frac{\pi}{3} \approx 1{,}047$ olduğundan $\sqrt{3} - \frac{\pi}{3} \approx 0{,}685 > 0$ bulunur.`,
          rule: R`$[-\alpha, \alpha]$ simetrik aralığında çift fonksiyonlar için $\int_{-\alpha}^{\alpha} g(\theta)\,d\theta = 2\int_0^\alpha g(\theta)\,d\theta$ kullan ve sonucun pozitiflik/büyüklük kontrolünü yap.`
        }
      ],
      answerLatex: R`\iint_R \bigl(x^2 + y^2\bigr)^{-3/2}\,dA = \sqrt{3} - \frac{\pi}{3}`,
      takeaway: R`Orijin bölgenin içinde değilse $r$ sınırı $0$’dan değil, ışının bölgeye girdiği **$r_1(\theta)$ eğrisinden** başlar. Özellikle $x = c \iff r = c\sec\theta$ ve $y = c \iff r = c\csc\theta$ dönüşümleri doğru–çember kesişimlerini birkaç satırda çözmeni sağlar; açı aralığını ise mutlaka kesişim denklemi ve $r \ge 0$ koşulundan çıkar.`,
      followUpCheck: {
        prompt: R`Merkezi orijinde olmayan $x^2 + y^2 \le 6x$ (yani $r \le 6\cos\theta$) diski üzerinde bir iki katlı integral kurarken neden $0 \le \theta \le 2\pi$ aralığı hatalıdır ve diski tam bir kez tarayan geçerli $\theta$ aralığı hangisidir?`,
        options: [
          R`$\theta \in (\frac{\pi}{2}, \frac{3\pi}{2})$ aralığında $6\cos\theta < 0$ olup çember negatif $r$ ile ikinci kez taranır; geçerli tek tur aralığı $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$’dir.`,
          R`$r = 6\cos\theta$ yalnızca üst yarı düzlemdedir; bu yüzden geçerli tek tur aralığı $0 \le \theta \le \pi$’dir.`,
          R`$0 \le \theta \le 2\pi$ aslında doğrudur, sadece sonucu $2$’ye bölmek her zaman aynı sonucu verir.`,
          R`Merkez $(3,0)$ olduğu için yarıçap $r \le 3$ sabittir ve $0 \le \theta \le 2\pi$ alınır.`
        ],
        correctIndex: 0,
        explanation: R`$x^2 + y^2 \le 6x \iff (x-3)^2 + y^2 \le 9$ diski tümüyle sağ yarı düzlemdedir ($x \ge 0$). İki katlı kutupsal integralde **$r \ge 0$** şartı zorunludur; $6\cos\theta \ge 0$ koşulu tam olarak $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ aralığında sağlanır. $[0, 2\pi]$ alınırsa $(\frac{\pi}{2}, \frac{3\pi}{2})$ kısmında $r$ negatife düşerek çemberi ikinci kez tarar ve örneğin $\int_0^{2\pi}\cos^3\theta\,d\theta = 0$ gibi yanlış sadeleşmelere yol açar (2’ye bölmek de bunu kurtaramaz!).`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    },

    {
      id: 'plr-04',
      moduleId: 'polar-jacobian',
      order: 4,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 2,
        sectionTitle: 'Kutupsal dönüşümle hacim ve Gauss olasılık integrali'
      },
      relatedSections: [0],
      title: 'Gauss İntegrali ve Standart Normal Yoğunluğu (İstatistik)',
      difficulty: 'orta',
      estimatedMinutes: 8,
      prerequisiteConcept: R`Genelleştirilmiş (sonsuz sınırlı) integraller, tek değişkenli $u$-dönüşümü ve kutupsal $dA = r\,dr\,d\theta$.`,
      conceptSummary: R`İstatistik ve olasılıkta Standart Normal dağılımın yoğunluk fonksiyonunun başında neden tam olarak $\frac{1}{\sqrt{2\pi}}$ bulunduğunu hiç merak ettin mi? $e^{-x^2/2}$ fonksiyonunun temel bir ilkel fonksiyonu yoktur; ancak **tek katlı integrali karesini alarak 2B kutupsal düzleme çıkardığımızda** $dA = r\,dr\,d\theta$ içindeki $r$ çarpanı kilidi açar ve $\int_{-\infty}^\infty e^{-x^2/2}\,dx = \sqrt{2\pi}$ sonucunu ispatlar.`,
      prompt: R`$f(x) = c\,e^{-x^2/2}$ fonksiyonunun $(-\infty, \infty)$ üzerinde geçerli bir olasılık yoğunluk fonksiyonu olması için $\int_{-\infty}^{\infty} c\,e^{-x^2/2}\,dx = 1$ koşulunu sağlayan $c > 0$ normalizasyon sabitini, $I = \int_{-\infty}^{\infty} e^{-x^2/2}\,dx$ integralini kutupsal iki katlı integralle hesaplayarak bulunuz.`,
      promptLatex: R`I = \int_{-\infty}^{\infty} e^{-x^2/2}\,dx, \qquad \int_{-\infty}^{\infty} c\,e^{-x^2/2}\,dx = 1 \implies c = \;?`,
      strategyCheck: {
        prompt: R`$e^{-x^2/2}$’nin temel fonksiyonlarla kapalı bir ilkeli yoktur. $I = \int_{-\infty}^{\infty} e^{-x^2/2}\,dx$ integralini çözülebilir bir kutupsal integrale dönüştüren temel hamle hangisidir?`,
        options: [
          R`Tek boyutta $u = x^2/2$ dönüşümü uygulayıp doğrudan $\int e^{-u}\,du$ almak`,
          R`Bağımsız bir kukla değişkenle $I^2 = \left(\int_{-\infty}^{\infty} e^{-x^2/2}\,dx\right)\left(\int_{-\infty}^{\infty} e^{-y^2/2}\,dy\right) = \iint_{\mathbb{R}^2} e^{-(x^2+y^2)/2}\,dA$ yazıp kutupsala geçmek`,
          R`$I^2 = \int_{-\infty}^{\infty} \bigl(e^{-x^2/2}\bigr)^2\,dx = \int_{-\infty}^{\infty} e^{-x^2}\,dx$ eşitliğini kullanmak`,
          R`$u = e^{-x^2/2}$, $dv = dx$ seçerek kısmi integrasyon uygulamak`
        ],
        correctIndex: 1,
        explanation: R`Tek boyutta $u = x^2/2$ yaparsak $du = x\,dx$ gerekir ama integralin içinde $x$ çarpanı yoktur. İntegrali bağımsız bir $y$ değişkeniyle kendisiyle çarparak $I^2 = \iint_{\mathbb{R}^2} e^{-(x^2+y^2)/2}\,dA$ yazdığımızda kutupsal dönüşümün getirdiği **$dA = r\,dr\,d\theta$** tam da eksik olan $r$ çarpanını üretir! Üçüncü seçenekteki $(\int g)^2 = \int g^2$ ifadesi ise matematiksel olarak tamamen yanlıştır.`
      },
      steps: [
        {
          title: '1. İntegralin karesini bağımsız y değişkeniyle 2B düzleme taşı',
          math: R`I^2 = \left(\int_{-\infty}^{\infty} e^{-x^2/2}\,dx\right)\left(\int_{-\infty}^{\infty} e^{-y^2/2}\,dy\right) = \iint_{\mathbb{R}^2} e^{-x^2/2}\,e^{-y^2/2}\,dA = \iint_{\mathbb{R}^2} e^{-(x^2+y^2)/2}\,dA`,
          why: R`Belirli integralde entegrasyon değişkeni kukla (dummy) değişkendir: $\int_{-\infty}^\infty e^{-x^2/2}\,dx$ ile $\int_{-\infty}^\infty e^{-y^2/2}\,dy$ aynı $I$ sayısını verir. İki pozitif integralin çarpımı Fubini/Tonelli teoremiyle tüm $\mathbb{R}^2$ düzlemi üzerinde tek bir iki katlı integrale birleşir ve üs $x^2 + y^2$ dairesel simetrisini kazanır.`,
          rule: R`$\int_{-\infty}^{\infty} e^{-ax^2}\,dx$ biçimindeki Gauss integrallerinde $I \cdot I$ çarpımını iki farklı kukla değişkenle ($x$ ve $y$) yazıp $\mathbb{R}^2$ üzerinde iki katlı integrale yükselt.`,
          pitfall: R`İki integralde de aynı $x$ harfini kullanıp $I^2 = \int_{-\infty}^{\infty} e^{-x^2}\,dx$ yazmak büyük bir kavram hatasıdır: iki integralin çarpımı integrantların karesinin integrali değildir!`
        },
        {
          title: '2. ℝ² düzlemini R → ∞ disk limiti olarak kutupsala çevir',
          math: R`I^2 = \lim_{R\to\infty} \iint_{x^2+y^2 \le R^2} e^{-(x^2+y^2)/2}\,dA = \lim_{R\to\infty} \int_0^{2\pi}\int_0^R e^{-r^2/2}\,r\,dr\,d\theta`,
          why: R`Tüm $\mathbb{R}^2$ düzlemi, yarıçapı $R \to \infty$ olan orijin merkezli $D_R$ disklerinin artan birleşimi olarak taranır ($0 \le r \le R$, $0 \le \theta \le 2\pi$). Kutupsala geçişte $x^2+y^2 = r^2$ olur ve **alan elemanı $r\,dr\,d\theta$**, tek boyutta eksik kalan $r$ çarpanını integralin içine hediye eder.`,
          rule: R`$\mathbb{R}^2$ üzerindeki genelleştirilmiş radyal integraller $D_R: 0 \le r \le R,\ 0 \le \theta \le 2\pi$ diskleri üzerinden $R \to \infty$ limiti alınarak hesaplanır.`,
          pitfall: R`Kutupsal dönüşümde $r$ çarpanını unutursan $\int_0^R e^{-r^2/2}\,dr$ ile başa dönersin ve integral yine çözülemez — bu ispatın bütün sırrı $r\,dr\,d\theta$ içindeki $r$ çarpanıdır!`
        },
        {
          title: '3. u = r²/2 dönüşümüyle genelleştirilmiş radyal integrali çöz',
          math: R`\begin{aligned}
u = \frac{r^2}{2} \implies du = r\,dr: \qquad \int_0^R e^{-r^2/2}\,r\,dr &= \int_0^{R^2/2} e^{-u}\,du = \Bigl[-e^{-u}\Bigr]_0^{R^2/2} = 1 - e^{-R^2/2} \\
\Longrightarrow \quad I^2 &= \lim_{R\to\infty} \left(2\pi \bigl(1 - e^{-R^2/2}\bigr)\right) = 2\pi(1 - 0) = 2\pi
\end{aligned}`,
          why: R`$u = \frac{r^2}{2}$ seçildiğinde $du = r\,dr$ tam olarak elimizdeki $r\,dr$ ile eşleşir ve karmaşık üstel ifade sıradan $\int e^{-u}\,du$ integraline döner. $R \to \infty$ iken $R^2/2 \to +\infty$ olduğundan $e^{-R^2/2} \to 0$ olur ve dış $\theta$ integralinden gelen $2\pi$ ile $I^2 = 2\pi$ elde edilir.`,
          rule: R`$e^{-r^2/2}\,r\,dr$ kalıbında $u = r^2/2 \implies du = r\,dr$ dönüşümü ilkel fonksiyonu doğrudan $-e^{-r^2/2}$ olarak verir.`
        },
        {
          title: '4. Pozitif karekökü alarak I’yı ve normalizasyon sabiti c’yi bul',
          math: R`e^{-x^2/2} > 0 \implies I > 0 \implies I = \sqrt{2\pi} \qquad \Longrightarrow \qquad c\cdot I = 1 \implies c = \frac{1}{\sqrt{2\pi}}`,
          why: R`Bulduğumuz $2\pi$ değeri $I$’nın kendisi değil, **$I^2$** değeridir! Her $x \in \mathbb{R}$ için $e^{-x^2/2} > 0$ olduğundan $I > 0$ kesinleşir ve pozitif karekök alınarak $I = \sqrt{2\pi}$ bulunur. Son olarak $\int_{-\infty}^\infty c\,e^{-x^2/2}\,dx = c\sqrt{2\pi} = 1$ koşulundan Standart Normal dağılım $Z \sim N(0,1)$ yoğunluğunun ünlü sabiti $c = \frac{1}{\sqrt{2\pi}}$ ortaya çıkar.`,
          rule: R`$I^2$ yönteminde son adımda mutlaka **pozitif karekök** ($I = \sqrt{I^2}$) al; genel ölçekli formül her $a > 0$ için $\int_{-\infty}^\infty e^{-ax^2}\,dx = \sqrt{\frac{\pi}{a}}$ şeklindedir.`,
          pitfall: R`Uzun işlemin sonunda $2\pi$’nin aslında $I^2$ olduğunu unutup $I = 2\pi$ ve $c = \frac{1}{2\pi}$ yazmak Gauss sorularındaki en klasik son adım tuzağıdır!`
        }
      ],
      answerLatex: R`I = \int_{-\infty}^{\infty} e^{-x^2/2}\,dx = \sqrt{2\pi}, \qquad c = \frac{1}{\sqrt{2\pi}}`,
      takeaway: R`Tek boyutta kapalı ilkeli olmayan $e^{-ax^2}$ Gauss integralleri, **$I^2$ ile 2B kutupsal düzleme taşınarak** çözülür; kutupsal Jakobiyen $r$ çarpanı $u$-dönüşümünü mümkün kılar. Sınavda son satırda $I^2$’den **$I$’ya geçerken karekök almayı** ve yarı doğru $[0,\infty)$ verildiyse çift simetriden **$\frac{1}{2}$ çarpanını** kontrol etmeyi alışkanlık hâline getir.`,
      followUpCheck: {
        prompt: R`Gauss integralinin simetri ve ölçekleme özelliklerini kullanarak aşağıdaki yarı eksen integralinin değerini bulunuz.`,
        math: R`\int_0^{\infty} e^{-3x^2}\,dx`,
        options: [
          R`$\sqrt{\dfrac{\pi}{3}}$`,
          R`$\dfrac{\pi}{12}$`,
          R`$\dfrac{1}{2}\sqrt{3\pi}$`,
          R`$\dfrac{1}{2}\sqrt{\dfrac{\pi}{3}}$`
        ],
        correctIndex: 3,
        explanation: R`İki yolla da hızla görülür: (1) $J = \int_0^\infty e^{-3x^2}\,dx$ için $J^2 = \int_0^{\pi/2}\int_0^\infty e^{-3r^2}r\,dr\,d\theta = \frac{\pi}{2}\cdot\frac{1}{6} = \frac{\pi}{12} \implies J = \sqrt{\frac{\pi}{12}} = \frac{1}{2}\sqrt{\frac{\pi}{3}}$. (2) Çift fonksiyon olduğundan $\frac{1}{2}\int_{-\infty}^\infty e^{-3x^2}\,dx$ yazıp $t = \sqrt{6}\,x$ (veya genel $\sqrt{\pi/a}$ kuralında $a=3$) uygulamak aynı sonucu verir. İlk seçenek yarı eksen $\frac{1}{2}$ çarpanını, ikinci seçenek karekökü unutur; üçüncü seçenek ise $\sqrt{3}$’e bölmek yerine çarpar.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    },

    {
      id: 'plr-05',
      moduleId: 'polar-jacobian',
      order: 5,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 3,
        sectionTitle: 'İki katlı integralde genel değişken dönüşümü'
      },
      title: 'Dönüşümü Kendin Keşfet: Paralelkenar ve |J|',
      difficulty: 'orta',
      estimatedMinutes: 9,
      prerequisiteConcept: R`İki paralel doğru ailesini tanıma, $2\times 2$ determinant, ters Jakobiyen kuralı ve ayrılabilir dikdörtgen integrali.`,
      conceptSummary: R`Sınavlarda çoğu zaman $(u,v)$ dönüşümü hazır verilmez; **bölgenin sınır doğrularından dönüşümü senin keşfetmen** istenir. Bu derste eğik bir paralelkenarı tek bir $uv$-dikdörtgenine açmayı, $x$ ve $y$’yi hiç çözmeden ters Jakobiyen kuralıyla $|J| = \left|\frac{\partial(x,y)}{\partial(u,v)}\right|$ pozitif alan ölçeğini bulmayı öğreneceksin.`,
      prompt: R`$y = 2x$, $y = 2x - 4$, $y = -x + 1$ ve $y = -x + 4$ doğrularıyla sınırlanan $R$ paralelkenarı üzerinde aşağıdaki iki katlı integrali uygun bir değişken dönüşümü seçerek hesaplayınız.`,
      promptLatex: R`\iint_R (x + y)(2x - y)^2\,dA`,
      strategyCheck: {
        prompt: R`Bu soruda doğru $(u,v)$ dönüşümünü keşfetmek için verilen dört sınır doğrusunu nasıl düzenlemelisin?`,
        options: [
          R`Doğruları olduğu gibi bırakıp $R$’yi $xy$-düzleminde tek bir $\int_{1/3}^{8/3}\int_{2x-4}^{2x} (\dots)\,dy\,dx$ integraliyle hesaplamak`,
          R`Kutupsal koordinatlara geçip $x = r\cos\theta$, $y = r\sin\theta$ koymak`,
          R`$u = y - 2x$ ve $v = y + 4$ seçerek iki doğruyu sabitlemek`,
          R`Değişkenleri sol tarafa toplayıp $x + y = 1, 4$ ve $2x - y = 0, 4$ biçimine getirerek $u = x + y$, $v = 2x - y$ seçmek`
        ],
        correctIndex: 3,
        explanation: R`Eğimleri eşit olan paralel doğrular ($y = 2x$ ile $y = 2x - 4$; $y = -x + 1$ ile $y = -x + 4$) değişkenler sol tarafa alındığında aynı doğrusal kombinasyonun iki farklı sabite eşit olduğunu gösterir: $2x - y \in [0, 4]$ ve $x + y \in [1, 4]$. Üstelik integranddaki $(x+y)(2x-y)^2$ tam olarak $uv^2$ olur! İlk seçenekteki tek Tip I integrali paralelkenarın üst/alt kırılma köşelerini kaçırdığı için yanlış bölgeyi tarar (Kartezyende 3 parçaya bölmek gerekir).`
      },
      steps: [
        {
          title: '1. Sınır doğrularından doğal (u,v) dönüşümünü keşfet',
          math: R`\begin{aligned}
y = -x + 1,\; y = -x + 4 &\iff x + y = 1,\; x + y = 4 \implies u = x + y \in [1, 4] \\
y = 2x,\; y = 2x - 4 &\iff 2x - y = 0,\; 2x - y = 4 \implies v = 2x - y \in [0, 4]
\end{aligned}`,
          why: R`Paralel doğrular $y = mx + b$ açık biçiminde yazıldığında ortak yapı gizli kalır; ancak $x$ ve $y$ terimlerini aynı tarafa topladığımızda paralel kenarların $x + y = \text{sabit}$ ve $2x - y = \text{sabit}$ olduğu hemen görünür. Böylece eğik $R$ paralelkenarı $uv$-düzleminde $S = [1, 4] \times [0, 4]$ dikdörtgenine dönüşür.`,
          rule: R`İki çift paralel doğruyla sınırlı paralelkenarda denklemleri $ax + by = c_1, c_2$ ve $px + qy = d_1, d_2$ biçimine getirip **$u = ax + by$, $v = px + qy$** seç.`,
          pitfall: R`Doğruları $y = mx + b$ hâlinde bırakmak paralel kombinasyonları gizler; ayrıca $2x - y = 4$ ile $y - 2x = -4$ işaretini karıştırıp aralığı $[0, -4]$ ters yazmamaya dikkat et.`
        },
        {
          title: '2. Ters Jakobiyen kuralıyla pozitif alan ölçeği |J|’yi bul',
          math: R`\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} u_x & u_y \\ v_x & v_y \end{vmatrix} = \begin{vmatrix} 1 & 1 \\ 2 & -1 \end{vmatrix} = (1)(-1) - (1)(2) = -3 \implies \left|\frac{\partial(x,y)}{\partial(u,v)}\right| = \frac{1}{|-3|} = \frac{1}{3}`,
          why: R`Doğrusal dönüşümde $x$ ve $y$’yi $u,v$ cinsinden çözmekle vakit kaybetmeden, hazır olan $u(x,y), v(x,y)$ kısmi türevlerinden $\frac{\partial(u,v)}{\partial(x,y)} = -3$ bulunur. Alan dönüşümü $dx\,dy = \left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$ olduğu için hem **çarpmaya göre ters** hem de **mutlak değer** alınır: $S$ dikdörtgeninin alanı $12$, orijinal $R$ paralelkenarının alanı ise $12 \cdot \frac{1}{3} = 4$’tür.`,
          rule: R`$u(x,y), v(x,y)$ verildiğinde $dA = \left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv = \dfrac{1}{\left|\partial(u,v)/\partial(x,y)\right|}\,du\,dv$ (önce tersini al, sonra mutlaka mutlak değer koy).`,
          pitfall: R`$\frac{\partial(u,v)}{\partial(x,y)} = -3$ değerini ters çevirmeden doğrudan $-3$ veya $3$ ile çarpmak en yaygın Jakobiyen hatasıdır! $-3$ ile çarparsan pozitif $(x+y)(2x-y)^2$ integrandından negatif integral çıkarak anında alarm verir.`
        },
        {
          title: '3. İntegrandı ve sınırları S dikdörtgenine aktar',
          math: R`\iint_R (x + y)(2x - y)^2\,dA = \iint_S u\,v^2 \cdot \frac{1}{3}\,du\,dv = \frac{1}{3}\int_1^4 \int_0^4 u\,v^2\,dv\,du`,
          why: R`Değişken dönüşümünde üç bileşen birlikte güncellenir: bölge $R \to S = [1,4]\times[0,4]$, integrand $(x+y)(2x-y)^2 \to uv^2$ ve alan elemanı $dA \to \frac{1}{3}\,du\,dv$. Yeni bölgenin sabit dikdörtgen ve integrandın $u \cdot v^2$ çarpımı olması sayesinde integral tamamen ayrılabilir.`,
          rule: R`Genel dönüşümde **üç kontrol noktası**: (1) yeni bölge $S$, (2) integranttaki tüm $(x,y) \to (u,v)$ dönüşümü, (3) $|J|\,du\,dv$ alan elemanı.`,
          pitfall: R`Sınırları $[1,4]\times[0,4]$ ve integrandı $uv^2$ yaptıktan sonra $|J| = \frac{1}{3}$ çarpanını koymayı unutup doğrudan $du\,dv$ yazmak sonucu $3$ kat büyük ($160$) çıkarır.`
        },
        {
          title: '4. Ayrılabilir tek katlı integralleri çarpıp sadeleştir',
          math: R`\frac{1}{3}\left(\int_1^4 u\,du\right)\left(\int_0^4 v^2\,dv\right) = \frac{1}{3}\left[\frac{u^2}{2}\right]_1^4 \left[\frac{v^3}{3}\right]_0^4 = \frac{1}{3}\cdot\frac{15}{2}\cdot\frac{64}{3} = \frac{5}{2}\cdot\frac{64}{3} = \frac{160}{3}`,
          why: R`Önce $\frac{15}{3} = 5$ ve $\frac{64}{2} = 32$ sadeleştirmelerini yapmak büyük payda-pay çarpımlarından kaynaklanan aritmetik hataları önler. $S$ üzerinde $u \in [1,4]$ ve $v \in [0,4]$ pozitif olduğundan sonucun pozitif çıkması da tutarlıdır.`,
          rule: R`Sabit dikdörtgen $S$ üzerinde ayrılabilir polinom integrallerinde kesirleri çarpmadan önce sadeleştir ve pozitiflik sağlaması yap.`
        }
      ],
      answerLatex: R`\iint_R (x + y)(2x - y)^2\,dA = \frac{160}{3}`,
      takeaway: R`Eğik bir paralelkenarla karşılaştığında ilk refleksin doğruları $ax + by = \text{sabit}$ biçimine çekip **$u, v$ dönüşümünü sınırların kendisinden okumak** olsun. Doğrusal dönüşümde $|J| = \frac{1}{|ad - bc|}$ sabiti tüm paralelkenarın alanını sabit oranda ölçekler; tersini ve mutlak değerini almayı asla unutma.`,
      followUpCheck: {
        prompt: R`Aynı Jakobiyen mantığını hızlı alan hesabına aktaralım: $1 \le 3x - y \le 5$ ve $0 \le x + 2y \le 2$ eşitsizliklerinin tanımladığı $R$ paralelkenarının alanı $\mathrm{Alan}(R) = \iint_R 1\,dA$ kaçtır?`,
        options: [
          R`$56$`,
          R`$\dfrac{8}{7}$`,
          R`$\dfrac{8}{5}$`,
          R`$8$`
        ],
        correctIndex: 1,
        explanation: R`$u = 3x - y \in [1,5]$ ve $v = x + 2y \in [0,2]$ seçildiğinde $S$ dikdörtgeninin alanı $(5-1)(2-0) = 8$ olur. Ters Jakobiyen $\frac{\partial(u,v)}{\partial(x,y)} = \det\begin{pmatrix}3 & -1 \\ 1 & 2\end{pmatrix} = 3(2) - (-1)(1) = 7$ olduğundan $|J| = \frac{1}{7}$ ve $\mathrm{Alan}(R) = \frac{1}{7}\cdot 8 = \frac{8}{7}$ bulunur. $56$ değeri $7$’ye bölmek yerine çarpma, $\frac{8}{5}$ determinantta işaret hatası ($6-1$), $8$ ise $|J|$’yi unutma tuzağıdır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 11. hafta'
    },

    {
      id: 'plr-06',
      moduleId: 'polar-jacobian',
      order: 6,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 4,
        sectionTitle: 'Doğrusal, eliptik ve hiperbolik dönüşümler'
      },
      relatedSections: [0, 3],
      title: 'Eliptik Kutupsal Dönüşüm ve Yarım Elipsoid Hacmi',
      difficulty: 'zor',
      estimatedMinutes: 10,
      prerequisiteConcept: R`Kutupsal alan elemanı ($r\,dr\,d\theta$), $2\times 2$ Jakobiyen determinantı, zincir kuralı ve $u$-dönüşümü.`,
      conceptSummary: R`Bölge bir çember değil de **elips** ($\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$) olduğunda standart kutupsal dönüşüm $\theta$’yı yok edemez. Bu derste $x = ar\cos\theta$, $y = br\sin\theta$ **eliptik kutupsal dönüşümünü**, $|J| = abr$ çarpanının iki aşamalı geometrik anlamını (germe $\times$ kutupsal) ve sonucu yarım elipsoid hacim formülüyle doğrulamayı kavrayacaksın.`,
      prompt: R`$R = \left\{(x,y) : \dfrac{x^2}{9} + \dfrac{y^2}{16} \le 1\right\}$ elips bölgesi üzerinde aşağıdaki iki katlı integrali (üst yarım elipsoidin hacmini) eliptik kutupsal dönüşümle hesaplayınız.`,
      promptLatex: R`\iint_R \sqrt{1 - \frac{x^2}{9} - \frac{y^2}{16}}\,dA, \qquad R = \left\{(x,y) : \frac{x^2}{9} + \frac{y^2}{16} \le 1\right\}`,
      strategyCheck: {
        prompt: R`$\frac{x^2}{9} + \frac{y^2}{16} \le 1$ bölgesinde standart kutupsal dönüşüm neden yetersiz kalır ve bölgeyi $0 \le r \le 1$ birim diskine taşıyan doğru dönüşüm hangisidir?`,
        options: [
          R`Standart kutupsalda $\frac{\cos^2\theta}{9} + \frac{\sin^2\theta}{16}$ sadeleşmez; **$x = 3r\cos\theta$, $y = 4r\sin\theta$** seçimi $\frac{x^2}{9} + \frac{y^2}{16} = r^2$ vererek bölgeyi $0 \le r \le 1$, $0 \le \theta \le 2\pi$ yapar.`,
          R`$x = 9r\cos\theta$, $y = 16r\sin\theta$ seçimi paydaları doğrudan götürür ve bölgeyi $0 \le r \le 1$ yapar.`,
          R`Standart kutupsal $x = r\cos\theta$, $y = r\sin\theta$ ile büyük yarı eksen alınarak $0 \le r \le 4$, $0 \le \theta \le 2\pi$ üzerinden entegre edilir.`,
          R`Kartezyen Tip I ile $-3 \le x \le 3$ ve $-4\sqrt{1-x^2/9} \le y \le 4\sqrt{1-x^2/9}$ üzerinden doğrudan ilkel alınır.`
        ],
        correctIndex: 0,
        explanation: R`Standart kutupsalda $x^2/9 + y^2/16 = r^2(\frac{\cos^2\theta}{9} + \frac{\sin^2\theta}{16})$ kalır ve $\theta$ hem sınırdan hem kökten kaybolmaz. Paydalardaki $9 = 3^2$ ve $16 = 4^2$ karekökü alınarak $a = 3, b = 4$ ile **$x = 3r\cos\theta$, $y = 4r\sin\theta$** seçildiğinde elips tam olarak $0 \le r \le 1$ birim diskine dönüşür. İkinci seçenek $a^2, b^2$’yi $a,b$ sanma hatasıdır; üçüncü seçenek ise elips yerine yarıçapı $4$ olan çemberi tarar.`
      },
      steps: [
        {
          title: '1. Elipsi birim diske açan eliptik kutupsal dönüşümü kur',
          math: R`x = 3r\cos\theta, \quad y = 4r\sin\theta \implies \frac{x^2}{9} + \frac{y^2}{16} = r^2\cos^2\theta + r^2\sin^2\theta = r^2 \le 1 \implies 0 \le r \le 1,\; 0 \le \theta \le 2\pi`,
          why: R`Elips, birim çemberin $x$ ekseni boyunca $a = 3$, $y$ ekseni boyunca $b = 4$ kat gerilmiş hâlidir. $x = 3r\cos\theta$, $y = 4r\sin\theta$ dönüşümü bu germeyi matematiksel olarak geri sarar; böylece hem bölge sınırları sabit $[0,1] \times [0, 2\pi]$ olur hem de karekök içi $\sqrt{1 - r^2}$ biçimine sadeleşir.`,
          rule: R`$\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$ elipsinde yarı eksenleri $a, b$ (paydaların karekökü!) alıp **$x = ar\cos\theta$, $y = br\sin\theta$** seçersen bölge daima $0 \le r \le 1,\ 0 \le \theta \le 2\pi$ olur.`,
          pitfall: R`Paydadaki $9$ ve $16$ sayılarını karekök almadan $a = 9, b = 16$ diye kullanmak ($\frac{81r^2\cos^2\theta}{9} = 9r^2\cos^2\theta$) sadeleşmeyi bozar ve Jakobiyeni $12r$ yerine $144r$ çıkarır.`
        },
        {
          title: '2. Eliptik Jakobiyeni (|J| = abr = 12r) iki aşamalı anlamıyla hesapla',
          math: R`J(r,\theta) = \frac{\partial(x,y)}{\partial(r,\theta)} = \begin{vmatrix} 3\cos\theta & -3r\sin\theta \\ 4\sin\theta & 4r\cos\theta \end{vmatrix} = 12r\cos^2\theta + 12r\sin^2\theta = 12r \ge 0 \implies dA = 12r\,dr\,d\theta`,
          why: R`Determinant doğrudan $12r$ verir, ama bunu **iki aşamalı dönüşümün çarpımı** olarak görmek kalıcı sezgi kazandırır: önce $(x,y) = (3u, 4v)$ elipsi birim diske ölçekler ($|J_1| = 3\cdot 4 = 12$), ardından $(u,v) = (r\cos\theta, r\sin\theta)$ birim diski kutupsala çevirir ($|J_2| = r$). Zincir kuralı gereği toplam alan ölçeği $|J| = |J_1|\cdot |J_2| = 12r$ olur.`,
          rule: R`Eliptik kutupsal dönüşüm $x = ar\cos\theta$, $y = br\sin\theta$ için alan elemanı daima **$dA = abr\,dr\,d\theta$** ($a,b > 0,\ r \ge 0$) şeklindedir.`,
          pitfall: R`Öğrencilerin en sık düştüğü ikili tuzak: ya $ab = 12$ ölçeğini yazıp $r$’yi unutmak ($dA = 12\,dr\,d\theta$), ya da $r$’yi yazıp $ab = 12$ çarpanını unutmak ($dA = r\,dr\,d\theta$, bu durumda birim yarım kürenin hacmi $\frac{2\pi}{3}$ bulunur!).`
        },
        {
          title: '3. Dönüştürülmüş integrali w = 1 − r² ile çöz',
          math: R`\begin{aligned}
\iint_R \sqrt{1 - \frac{x^2}{9} - \frac{y^2}{16}}\,dA &= \int_0^{2\pi}\int_0^1 \sqrt{1 - r^2}\cdot 12r\,dr\,d\theta = 24\pi \int_0^1 r\sqrt{1 - r^2}\,dr \\
w = 1 - r^2,\; r\,dr = -\frac{1}{2}\,dw &\implies 24\pi \cdot \frac{1}{2}\int_0^1 w^{1/2}\,dw = 12\pi \left[\frac{2}{3}w^{3/2}\right]_0^1 = 8\pi
\end{aligned}`,
          why: R`İntegrand $\theta$’dan bağımsız olduğu için $\int_0^{2\pi} d\theta = 2\pi$ dışarı çıkar ve $12 \cdot 2\pi = 24\pi$ olur. Kökün dışındaki $r$ çarpanı (yine Jakobiyen sayesinde!) $w = 1 - r^2$ dönüşümünün tam diferansiyelini sağlar; sınırlar $r = 0 \to w = 1$ ve $r = 1 \to w = 0$ yön değiştirdiğinden $-\frac{1}{2}$ işareti sınırları $[0,1]$’e çevirirken artıya döner.`,
          rule: R`$r\sqrt{1 - r^2}\,dr$ kalıbında $w = 1 - r^2$ dönüşümü $r\,dr = -\frac{1}{2}\,dw$ verir ve sınırları ters çevirerek $\frac{1}{2}\int_0^1 \sqrt{w}\,dw = \frac{1}{3}$ sonucunu üretir.`,
          pitfall: R`$dw = -2r\,dr$ dönüşümünde eksi işaretini veya $\frac{1}{2}$ katsayısını düşürmek ya da sınırları $r \in [0,1]$’den $w \in [1,0]$’a güncellemeyi unutmak sonucu $-8\pi$ veya $16\pi$ çıkarır.`
        },
        {
          title: '4. Yarım elipsoid hacim formülüyle geometrik sağlama yap',
          math: R`z = \sqrt{1 - \frac{x^2}{9} - \frac{y^2}{16}} \iff \frac{x^2}{3^2} + \frac{y^2}{4^2} + \frac{z^2}{1^2} = 1\;(z \ge 0) \implies V_{\text{yarım}} = \frac{1}{2}\cdot\frac{4}{3}\pi abc = \frac{2}{3}\pi(3)(4)(1) = 8\pi`,
          why: R`İntegrand $z = \sqrt{1 - x^2/9 - y^2/16}$, yarı eksenleri $a = 3$, $b = 4$, $c = 1$ olan elipsoidin $z \ge 0$ üst yarısıdır. Birim küre ($\frac{4}{3}\pi$) her eksende $a, b, c$ kat gerildiğinde hacmi $\frac{4}{3}\pi abc$ olur; üst yarısı tam olarak $\frac{2}{3}\pi(3)(4)(1) = 8\pi$ vererek integral hesabımızı bağımsız biçimde doğrular.`,
          rule: R`Elips tabanlı $\sqrt{1 - x^2/a^2 - y^2/b^2}$ integrali üst yarım elipsoidin hacmidir ve sonucu her zaman $\frac{2}{3}\pi ab$ olmalıdır (kök dışında $c$ çarpanı varsa $\frac{2}{3}\pi abc$).`
        }
      ],
      answerLatex: R`\iint_R \sqrt{1 - \frac{x^2}{9} - \frac{y^2}{16}}\,dA = 8\pi`,
      takeaway: R`Elips bölgesini görür görmez standart kutupsalı bırakıp **$x = ar\cos\theta$, $y = br\sin\theta$** ve **$dA = abr\,dr\,d\theta$** kalıbına geç. $|J| = abr$ çarpanını “elipsi diske germe ($ab$) $\times$ kutupsal yay genişliği ($r$)” şeklinde iki parça olarak hatırlarsan ne $ab$’yi ne de $r$’yi bir daha unutursun.`,
      followUpCheck: {
        prompt: R`Merkezi orijinden kaydırılmış $\dfrac{(x - 1)^2}{4} + \dfrac{(y + 2)^2}{25} \le 1$ elipsini $0 \le r \le 1$, $0 \le \theta \le 2\pi$ diskine taşımak için $x = 1 + 2r\cos\theta$, $y = -2 + 5r\sin\theta$ seçilirse $|J(r,\theta)|$ alan ölçeği ne olur?`,
        options: [
          R`$|J| = 100r$`,
          R`$|J| = 10$`,
          R`$|J| = 10r$`,
          R`$|J| = 10r - 2$`
        ],
        correctIndex: 2,
        explanation: R`Sabit öteleme terimleri ($+1$ ve $-2$) kısmi türev alındığında sıfırlanır: $x_r = 2\cos\theta$, $x_\theta = -2r\sin\theta$, $y_r = 5\sin\theta$, $y_\theta = 5r\cos\theta$. Determinant $2\cdot 5\cdot r(\cos^2\theta + \sin^2\theta) = 10r$ çıkar. Geometrik olarak da bir şekli düzlemde ötelemek alanını hiç değiştirmez! $100r$ yarı eksenlerin karesini ($4\cdot 25$) alma, $10$ ise $r$’yi unutma tuzağıdır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 11. hafta'
    },

    {
      id: 'plr-07',
      moduleId: 'polar-jacobian',
      order: 7,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 4,
        sectionTitle: 'Doğrusal, eliptik ve hiperbolik dönüşümler'
      },
      relatedSections: [3],
      title: 'Doğrusal Olmayan Dönüşümde Ters Jakobiyenle Sadeleştirme',
      difficulty: 'zor',
      estimatedMinutes: 11,
      prerequisiteConcept: R`Ters Jakobiyen teoremi ($\frac{\partial(x,y)}{\partial(u,v)} = (\frac{\partial(u,v)}{\partial(x,y)})^{-1}$), $2\times 2$ determinant ve birinci bölge hiperbol eğrileri.`,
      conceptSummary: R`Doğrusal olmayan bir dönüşümde $x$ ve $y$’yi $(u,v)$ cinsinden açıkça çözmek çoğu zaman dördüncü derece köklü denklemler doğurur ve tamamen gereksizdir! Bu derste **$u = x^2 - y^2$, $v = xy$** dönüşümünde ters Jakobiyen $\frac{\partial(u,v)}{\partial(x,y)} = 2(x^2 + y^2)$ ifadesini doğrudan $(x,y)$ cinsinden hesaplayıp, $|J|$ paydasının integranttaki $(x^2+y^2)$ çarpanını nasıl bir anda sadeleştirdiğini göreceksin.`,
      prompt: R`Birinci bölgede ($x > 0,\ y > 0$) $x^2 - y^2 = 1$, $x^2 - y^2 = 4$ ve $xy = 1$, $xy = 2$ hiperbolleriyle sınırlanan $R$ bölgesi üzerinde aşağıdaki iki katlı integrali hesaplayınız.`,
      promptLatex: R`\iint_R (x^2 + y^2)\,dA, \qquad R = \left\{(x,y) : x > 0,\ y > 0,\ 1 \le x^2 - y^2 \le 4,\ 1 \le xy \le 2\right\}`,
      strategyCheck: {
        prompt: R`Sınırlara bakarak $u = x^2 - y^2$ ve $v = xy$ seçtikten sonra en doğru ve hızlı hamle hangisidir?`,
        options: [
          R`Önce $x^2 - v^2/x^2 = u$ dördüncü derece denklemini çözüp $x(u,v), y(u,v)$ formüllerini çıkarmak (ters Jakobiyen kuralı doğrusal olmayan dönüşümlerde çalışmaz).`,
          R`İntegrand $x^2 + y^2$ olduğu için hiperbol sınırlarını kutupsal koordinatlara ($r^2\cos 2\theta$, $r^2\sin 2\theta$) çevirmek.`,
          R`$x, y$’yi hiç çözmeden doğrudan $\frac{\partial(u,v)}{\partial(x,y)}$ determinantını hesaplamak; paydaya geçen $|J| = \frac{1}{2(x^2+y^2)}$ integranttaki $x^2+y^2$ çarpanını anında yok eder.`,
          R`$\frac{\partial(u,v)}{\partial(x,y)}$ determinantını hesaplayıp doğrudan $(x^2+y^2)$ integrandıyla çarpmak.`
        ],
        correctIndex: 2,
        explanation: R`Ters Jakobiyen kuralı $\frac{\partial(x,y)}{\partial(u,v)} = \bigl(\frac{\partial(u,v)}{\partial(x,y)}\bigr)^{-1}$ yalnızca doğrusal dönüşümlerde değil, yerel olarak tersinir ($J \ne 0$) **tüm $C^1$ dönüşümlerde** geçerlidir. Burada $\frac{\partial(u,v)}{\partial(x,y)} = 2(x^2 + y^2)$ çıktığından $x,y$’yi köklü denklemlerden çekmeye hiç gerek kalmaz: $|J|$ paydasındaki $(x^2+y^2)$ integranttaki $(x^2+y^2)$ ile birebir sadeleşir! Son seçenek ise tersini almadan çarpma tuzağıdır.`
      },
      steps: [
        {
          title: '1. Hiperbol sınırlarından (u,v) dönüşümünü ve S dikdörtgenini kur',
          math: R`u = x^2 - y^2, \quad v = xy \qquad \Longrightarrow \qquad S = \bigl\{(u,v) : 1 \le u \le 4,\ 1 \le v \le 2\bigr\}`,
          why: R`Dört sınır eğrisi iki dik kesişen hiperbol ailesinden oluştuğu için $u = x^2 - y^2$ ve $v = xy$ seçimi eğri dörtgen $R$’yi $S = [1, 4] \times [1, 2]$ dikdörtgenine açar. Birinci bölgede ($x > 0, y > 0$) her $(u,v) \in S$ çiftine tek bir $(x,y)$ noktası karşılık gelir ($x^2 = \frac{u + \sqrt{u^2+4v^2}}{2} > 0$, $y^2 = \frac{-u + \sqrt{u^2+4v^2}}{2} > 0$), yani dönüşüm $R$ üzerinde bire birdir.`,
          rule: R`Bölge $g(x,y) = c_1, c_2$ ve $h(x,y) = d_1, d_2$ eğrileriyle çevriliyse **$u = g(x,y)$, $v = h(x,y)$** seç; $x,y$’yi çözmeye kalkmadan önce ters Jakobiyene bak.`,
          pitfall: R`$x^2 - y^2 = u$ ve $xy = v$ sisteminden $x = \sqrt{\frac{u + \sqrt{u^2+4v^2}}{2}}$ çıkarmaya çalışmak sınavda dakikalar kaybettirir ve köklü türev hatasına davetiye çıkarır.`
        },
        {
          title: '2. Ters Jakobiyeni (x,y) cinsinden doğrudan hesapla',
          math: R`\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} u_x & u_y \\ v_x & v_y \end{vmatrix} = \begin{vmatrix} 2x & -2y \\ y & x \end{vmatrix} = (2x)(x) - (-2y)(y) = 2x^2 + 2y^2 = 2(x^2 + y^2)`,
          why: R`Kısmi türevler basit polinomlar olduğu için $\frac{\partial(u,v)}{\partial(x,y)}$ determinantı tek satırda bulunur. Birinci bölgede $x^2 + y^2 > 0$ olduğundan determinant kesin pozitiftir ve dönüşüm her noktada yerel olarak tersinirdir.`,
          rule: R`Doğrusal olmayan dönüşümlerde $\frac{\partial(u,v)}{\partial(x,y)}$ çoğu kez integranttaki bir çarpanın katı olarak çıkar; bu yüzden $(x,y)$ cinsinden sadeleştirmeden bırak.`,
          pitfall: R`$2\times 2$ determinantta ters köşegendeki çift eksiyi kaçırıp $(2x)(x) - (2y)(y) = 2(x^2 - y^2) = 2u$ yazmak çok tehlikeli bir işaret kaymasıdır — o zaman integranttaki $x^2+y^2$ hiç sadeleşmez!`
        },
        {
          title: '3. |J| çarpanıyla integranttaki (x² + y²) terimini sadeleştir',
          math: R`dA = \left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv = \frac{1}{2(x^2 + y^2)}\,du\,dv \implies (x^2 + y^2)\,dA = (x^2 + y^2)\cdot\frac{1}{2(x^2 + y^2)}\,du\,dv = \frac{1}{2}\,du\,dv`,
          why: R`İntegralin içindeki $x^2 + y^2$ ile ters Jakobiyenin paydasındaki $2(x^2 + y^2)$ tam olarak birbirini götürür ve geriye yalnızca sabit $\frac{1}{2}$ kalır. Yani $x$ ve $y$’nin $(u,v)$ cinsinden karmaşık ifadelerine en başından beri hiç ihtiyacımız yoktu!`,
          rule: R`$f(x,y)\left|\frac{\partial(x,y)}{\partial(u,v)}\right| = \dfrac{f(x,y)}{\left|\partial(u,v)/\partial(x,y)\right|}$ oranını önce $(x,y)$ cinsinden sadeleştir; kalan terimleri ancak o zaman $(u,v)$’ye çevir.`,
          pitfall: R`$\frac{\partial(u,v)}{\partial(x,y)} = 2(x^2+y^2)$ ifadesini ters çevirmeden integrantla çarpıp $2(x^2+y^2)^2$ elde etmek soruyu çözümsüz bir karmaşaya sokar. Kuralı hep kontrol et: $dx\,dy$ yerine $\frac{du\,dv}{|\partial(u,v)/\partial(x,y)|}$ gelir.`
        },
        {
          title: '4. Sabit integrandı S = [1,4] × [1,2] dikdörtgeni üzerinde bitir',
          math: R`\iint_R (x^2 + y^2)\,dA = \int_1^2 \int_1^4 \frac{1}{2}\,du\,dv = \frac{1}{2}\cdot(4 - 1)(2 - 1) = \frac{1}{2}\cdot 3\cdot 1 = \frac{3}{2}`,
          why: R`Sadeleştirme sonrasında integral sabit bir fonksiyonun $[1,4] \times [1,2]$ dikdörtgeni üzerindeki alanıyla çarpımına indirgenir. Sağlama: $R$’nin köşeleri $(1{,}27,\, 0{,}79)$ ile $(2{,}20,\, 0{,}91)$ arasında kalan küçük bir kavisli dörtgendir (alanı $\approx 0{,}39$, ortalama $x^2+y^2 \approx 3{,}85$, çarpım $\approx 1{,}50$); $\frac{3}{2}$ sonucu hem işaret hem büyüklük bakımından kusursuzdur.`,
          rule: R`Sabit $k$ integrandının $[u_1, u_2] \times [v_1, v_2]$ dikdörtgeni üzerindeki iki katlı integrali doğrudan $k(u_2 - u_1)(v_2 - v_1)$’dir.`
        }
      ],
      answerLatex: R`\iint_R (x^2 + y^2)\,dA = \frac{3}{2}`,
      takeaway: R`Doğrusal olmayan bir değişken dönüşümünde $x(u,v), y(u,v)$’yi açıkça çözmeye çalışmak neredeyse her zaman tuzaktır. Bunun yerine **önce $\frac{\partial(u,v)}{\partial(x,y)}$ determinantını $(x,y)$ cinsinden hesapla** ve $\dfrac{f(x,y)}{|\partial(u,v)/\partial(x,y)|}$ kesrinde sadeleşmeyi ara; sınav sorularının çoğu tam bu iptal üzerine tasarlanır.`,
      followUpCheck: {
        prompt: R`Aynı sadeleştirme stratejisini birinci bölgede ($x,y > 0$) standart hiperbolik dönüşüm olan $u = xy$, $v = \dfrac{y}{x}$ için test edelim: $\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right| = \dfrac{1}{2v}$ olduğuna göre aşağıdaki $f(x,y)$ integrandlarından hangisi $|J|$ ile çarpıldığında **sabit bir sayıya** indirgenir?`,
        options: [
          R`$f(x,y) = xy$`,
          R`$f(x,y) = \dfrac{x}{y}$`,
          R`$f(x,y) = x^2 + y^2$`,
          R`$f(x,y) = \dfrac{y}{x}$`
        ],
        correctIndex: 3,
        explanation: R`$\frac{\partial(u,v)}{\partial(x,y)} = \det\begin{pmatrix}y & x \\ -y/x^2 & 1/x\end{pmatrix} = \frac{2y}{x} = 2v$ olduğundan $|J| = \frac{1}{2v} = \frac{x}{2y}$ çıkar. Çarpım $f(x,y)\cdot |J|$’nin sabit olması için $f(x,y)$’nin $v = \frac{y}{x}$ ile orantılı olması gerekir: gerçekten $\frac{y}{x}\cdot\frac{1}{2(y/x)} = \frac{1}{2}$ sabittir! $xy$ seçimi $\frac{u}{2v}$, $\frac{x}{y}$ seçimi $\frac{1}{2v^2}$ üretir (sadeleşmez, aksine karelenir!).`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 11. hafta'
    },

    {
      id: 'plr-08',
      moduleId: 'polar-jacobian',
      order: 8,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 0,
        sectionTitle: 'Kutupsal koordinatlarda alan elemanı: dA = r dr dθ'
      },
      title: R`Kartezyenden Kutupsala Çözümleme: $y = x$ Işını ve $dx\,dy$ Dilimi`,
      difficulty: 'kolay',
      estimatedMinutes: 6,
      prerequisiteConcept: R`Tip II ($dx\,dy$) sınırlarını $xy$-düzleminde çizme, kutupsal ışınlar ($\theta = \text{sabit}$) ve $u$-dönüşümü.`,
      conceptSummary: R`Sınavda integral çoğu zaman doğrudan kutupsal değil, köklü bir **Kartezyen $dx\,dy$ integrali** olarak verilir ve bölgenin dairesel bir dilim olduğunu senin çözmen gerekir. Bu derste $y \le x \le \sqrt{4 - y^2}$ eşitsizliklerinden doğru $\theta$ aralığını ($0 \le \theta \le \frac{\pi}{4}$) ve gerçek yarıçapı ($r_{\max} = 2$, $\sqrt{2}$ değil!) okumayı, ardından $dA = r\,dr\,d\theta$ ile $\frac{1}{1+r^2}$ kilidini $\ln(1+r^2)$ olarak açmayı öğreneceksin.`,
      prompt: R`Aşağıdaki Kartezyen iki katlı integrali kutupsal koordinatlara dönüştürerek hesaplayınız.`,
      promptLatex: R`\int_0^{\sqrt{2}} \int_y^{\sqrt{4 - y^2}} \frac{1}{1 + x^2 + y^2}\,dx\,dy`,
      strategyCheck: {
        prompt: R`$0 \le y \le \sqrt{2}$ ve $y \le x \le \sqrt{4 - y^2}$ sınırları kutupsal koordinatlarda hangi dilimi tanımlar ve neden üst yarıçap $\sqrt{2}$ değil $2$’dir?`,
        options: [
          R`$0 \le r \le \sqrt{2}$ ve $0 \le \theta \le \frac{\pi}{4}$; çünkü dış integralin üst sınırı $y = \sqrt{2}$ yarıçapı belirler.`,
          R`$0 \le r \le 2$ ve $\frac{\pi}{4} \le \theta \le \frac{\pi}{2}$; çünkü bölge $y = x$ doğrusunun üstünde kalan dilimdir.`,
          R`$0 \le r \le 4$ ve $0 \le \theta \le \frac{\pi}{4}$; çünkü $x = \sqrt{4 - y^2}$ denklemi $x^2 + y^2 = 4$ verir.`,
          R`$0 \le r \le 2$ ve $0 \le \theta \le \frac{\pi}{4}$; çünkü $x = \sqrt{4 - y^2}$ yarıçapı $r = 2$ olan çemberdir, $y = \sqrt{2}$ ise yalnızca $x = y$ ışınının bu çemberle kesiştiği $(\sqrt{2}, \sqrt{2})$ köşesinin yüksekliğidir.`
        ],
        correctIndex: 3,
        explanation: R`Sağ sınır $x = \sqrt{4 - y^2}$ karesi alınınca $x^2 + y^2 = 4$ (yarıçap **$r = 2$**) çemberini verir; dış sınırdaki $y = \sqrt{2}$ ise $x = y$ ile $x^2 + y^2 = 4$ kesişiminden ($2y^2 = 4$) gelen köşe yüksekliğidir. Ayrıca $y \le x$ ($y \ge 0$) koşulu noktaların $y = x$ ışınının **altında** kaldığını gösterir, yani $\theta \in [0, \frac{\pi}{4}]$ olur. İlk seçenek köşe yüksekliğini yarıçap sanır, ikinci seçenek $y = x$ doğrusunun yanlış tarafını seçer, üçüncü seçenek $r^2 = 4$’ün karekökünü almayı unutur.`
      },
      steps: [
        {
          title: R`1. $dx\,dy$ sınırlarını $xy$-düzleminde çiz ve kesişim köşesini bul`,
          math: R`0 \le y \le \sqrt{2}, \quad y \le x \le \sqrt{4 - y^2} \implies \begin{cases} x = y \text{ (sol sınır)} \\ x^2 + y^2 = 4,\; x \ge 0 \text{ (sağ sınır)} \end{cases}, \quad x = y \cap (x^2+y^2=4) \implies (\sqrt{2}, \sqrt{2})`,
          why: R`Tip II ($dx\,dy$) integralinde yatay bir şerit soldan $x = y$ doğrusuna girer ve sağdan $x = \sqrt{4 - y^2}$ çember yayından çıkar. $y = 0$’da şerit $[0, 2]$ boyunca uzanır; $y$ yükseldikçe şerit daralır ve $y = \sqrt{2}$ noktasında $x = y$ doğrusu ile $x^2 + y^2 = 4$ çemberi $(\sqrt{2}, \sqrt{2})$ köşesinde buluşur.`,
          rule: R`Kartezyen sınırları kutupsala çevirmeden önce mutlaka sol/sağ veya alt/üst eğrileri **açık denklemlere çevirip köşe kesişimlerini** kontrol et; dış sınır sabiti her zaman yarıçap değildir.`,
          pitfall: R`Dış sınırdaki $y = \sqrt{2}$ sayısını refleksle $0 \le r \le \sqrt{2}$ diye yazmak çok yaygındır! Oysa $(\sqrt{2}, \sqrt{2})$ noktasının orijine uzaklığı $\sqrt{(\sqrt{2})^2 + (\sqrt{2})^2} = 2$’dir; $r \le \sqrt{2}$ alınırsa sonuç yanlışlıkla $\frac{\pi}{8}\ln 3$ çıkar.`
        },
        {
          title: R`2. Dilimin $(r, \theta)$ sınırlarını $y \le x$ eşitsizliğinden oku`,
          math: R`y \le x \quad (x, y \ge 0) \iff r\sin\theta \le r\cos\theta \iff 0 \le \theta \le \frac{\pi}{4}, \qquad 0 \le r \le 2`,
          why: R`Orijinden çıkan her ışın $r = 0$’dan başlayıp $x^2 + y^2 = 4$ çemberinde ($r = 2$) sonlanır. Işınların en alçak açısı $y = 0$ ($+x$ ekseni, $\theta = 0$), en yüksek açısı ise $y = x$ ışını ($\tan\theta = 1 \implies \theta = \frac{\pi}{4}$) olduğundan bölge $[0,2] \times [0, \frac{\pi}{4}]$ kutupsal dikdörtgenidir.`,
          rule: R`Birinci bölgede $y = mx$ ($m > 0$) doğrusu $\theta = \arctan m$ ışınıdır; $y \le mx$ ışının **altındaki** ($[0, \arctan m]$), $y \ge mx$ ise **üstündeki** ($[\arctan m, \frac{\pi}{2}]$) dilimi seçer.`,
          pitfall: R`$\frac{\pi}{4} \le \theta \le \frac{\pi}{2}$ seçmek bu soruda radyal integrand yüzünden tesadüfen aynı sayıyı verse de **yanlış bölgeyi** tarar (integrand $x$ veya $y$ içerseydi cevap tamamen şaşardı). Tam çeyrek disk ($0 \le \theta \le \frac{\pi}{2}$) almak ise sonucu ikiye katlayıp $\frac{\pi}{4}\ln 5$ çıkarır.`
        },
        {
          title: R`3. İntegrandı ve $dA = r\,dr\,d\theta$ çarpanını ayrılabilir hâle getir`,
          math: R`\int_0^{\sqrt{2}} \int_y^{\sqrt{4 - y^2}} \frac{1}{1 + x^2 + y^2}\,dx\,dy = \int_0^{\pi/4}\int_0^2 \frac{1}{1 + r^2}\,r\,dr\,d\theta = \left(\int_0^{\pi/4} d\theta\right)\left(\int_0^2 \frac{r}{1 + r^2}\,dr\right)`,
          why: R`Kartezyende $\int \frac{dx}{1+x^2+y^2}$ arktanjant üretip üst sınır $\sqrt{4-y^2}$ ile çok çirkinleşirken, kutupsalda payda $1 + r^2$ olur ve **$dA = r\,dr\,d\theta$** alan elemanındaki $r$ çarpanı doğrudan paydanın türevi $2r$’nin yarısını üretir. Üstelik sınırlar sabit ve integrand $\theta$’dan bağımsız olduğu için integral iki çarpana ayrılır.`,
          rule: R`Paydada $a + x^2 + y^2$ gördüğünde kutupsal geçişteki $r\,dr$ çarpanı $\int \frac{r}{a + r^2}\,dr = \frac{1}{2}\ln(a + r^2)$ kilidini anında açar.`,
          pitfall: R`Alan elemanındaki $r$ çarpanını unutursan $\int_0^2 \frac{1}{1+r^2}\,dr = \arctan 2$ gelir ve yanlışlıkla $\frac{\pi}{4}\arctan 2$ bulunur.`
        },
        {
          title: R`4. $u = 1 + r^2$ dönüşümüyle hesabı tamamla ve büyüklük sağlaması yap`,
          math: R`\begin{aligned}
u = 1 + r^2,\quad r\,dr = \frac{1}{2}\,du &\implies \int_0^2 \frac{r}{1 + r^2}\,dr = \frac{1}{2}\int_1^5 \frac{1}{u}\,du = \frac{1}{2}\Bigl[\ln u\Bigr]_1^5 = \frac{1}{2}\ln 5 \\
\Longrightarrow \quad I &= \frac{\pi}{4}\cdot\frac{1}{2}\ln 5 = \frac{\pi}{8}\ln 5
\end{aligned}`,
          why: R`$r = 0 \to u = 1$ ve $r = 2 \to u = 5$ sınır güncellemesi $\ln 1 = 0$ olduğundan temizce $\frac{1}{2}\ln 5$ verir. Sağlama: Dilimin alanı $\frac{1}{2}(2^2)(\frac{\pi}{4}) = \frac{\pi}{2}$’dir ve $R$ üzerinde $\frac{1}{5} \le \frac{1}{1+r^2} \le 1$ olduğundan integral $\frac{\pi}{10} \approx 0{,}314$ ile $\frac{\pi}{2} \approx 1{,}571$ arasında kalmalıdır; $\frac{\pi}{8}\ln 5 \approx 0{,}632$ tam bu aralıktadır.`,
          rule: R`Pozitif integranda $\min(f)\cdot\mathrm{Alan}(R) \le \iint_R f\,dA \le \max(f)\cdot\mathrm{Alan}(R)$ eşitsizliğiyle sonucun mertebesini saniyeler içinde kontrol et.`,
          pitfall: R`$du = 2r\,dr$ dönüşümündeki $\frac{1}{2}$ katsayısını unutmak sonucu iki katına ($\frac{\pi}{4}\ln 5$) çıkarır.`
        }
      ],
      answerLatex: R`\int_0^{\sqrt{2}} \int_y^{\sqrt{4 - y^2}} \frac{1}{1 + x^2 + y^2}\,dx\,dy = \frac{\pi}{8}\ln 5`,
      takeaway: R`Köklü çember sınırı $\sqrt{a^2 - y^2}$ ile orijinden geçen $x = ky$ doğrusunu aynı Kartezyen integralde gördüğünde şekil mutlaka bir **dairesel dilimdir**. Dış integralin üst sınırını yarıçap sanma; yarıçapı daima $x^2 + y^2 = a^2$ çemberinden, açıyı ise doğrunun eğiminden ($\tan\theta = y/x$) oku.`,
      followUpCheck: {
        prompt: R`Aynı integralde alt $x$-sınırı $x = \sqrt{3}\,y$ doğrusuna değiştirildiğinde kesişim $y = 1$ noktasında gerçekleşir. Aşağıdaki yeni integralin açı aralığı ve tam değeri hangisidir?`,
        math: R`\int_0^1 \int_{\sqrt{3}\,y}^{\sqrt{4 - y^2}} \frac{1}{1 + x^2 + y^2}\,dx\,dy`,
        options: [
          R`$\theta \in \left[0, \dfrac{\pi}{6}\right]$, değer: $\dfrac{\pi}{12}\ln 5$`,
          R`$\theta \in \left[0, \dfrac{\pi}{3}\right]$, değer: $\dfrac{\pi}{6}\ln 5$`,
          R`$\theta \in \left[\dfrac{\pi}{6}, \dfrac{\pi}{2}\right]$, değer: $\dfrac{\pi}{6}\ln 5$`,
          R`$\theta \in \left[0, \dfrac{\pi}{6}\right]$, değer: $\dfrac{\pi}{12}\ln 2$`
        ],
        correctIndex: 0,
        explanation: R`Alt sınır $x = \sqrt{3}\,y \iff \frac{y}{x} = \tan\theta = \frac{1}{\sqrt{3}} \implies \theta = \frac{\pi}{6}$ ışınıdır; $x \ge \sqrt{3}\,y$ bölgesi ışının altında kaldığından $0 \le \theta \le \frac{\pi}{6}$ olur. Çember hâlâ $x^2 + y^2 = 4$ ($0 \le r \le 2$) olduğu için değer $\frac{\pi}{6} \cdot \frac{1}{2}\ln 5 = \frac{\pi}{12}\ln 5$ çıkar. İkinci seçenek $\tan\theta$’yı $\sqrt{3}$ sanır ($x$ ile $y$’yi karıştırır), üçüncü seçenek ışının üst tarafını alır, son seçenek ise $y_{\max} = 1$’i yarıçap sanarak $\ln(1+1^2) = \ln 2$ bulur.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    },

    {
      id: 'plr-09',
      moduleId: 'polar-jacobian',
      order: 9,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 1,
        sectionTitle: 'Genel kutupsal bölgeler ve eksen dışı çemberler'
      },
      title: R`Eksen Dışı Çemberde ($r \le 2\sin\theta$) Kutupsal İki Katlı İntegral`,
      difficulty: 'kolay',
      estimatedMinutes: 7,
      prerequisiteConcept: R`Kare tamamlama ile çember merkezi bulma, kutupsal çember denklemleri ($r = 2a\sin\theta$) ve çift trigonometrik kuvvet integralleri.`,
      conceptSummary: R`Merkezi orijinde değil de $y$-ekseni üzerinde bulunan $x^2 + y^2 \le 2y$ diski kutupsalda **$0 \le r \le 2\sin\theta$** değişken üst sınırıyla yazılır. Bu derste eksen dışı çemberlerde neden $\theta \in [0, 2\pi]$ yerine **$0 \le \theta \le \pi$** tek tur aralığının zorunlu olduğunu ve çift kuvvetli $\sin^4\theta$ gibi ifadelerde $[0, 2\pi]$ hatasının hiçbir negatif işaret alarmı vermeden sonucu nasıl sessizce ikiye katladığını göreceksin.`,
      prompt: R`$D = \{(x,y) : x^2 + y^2 \le 2y\}$ diski üzerinde aşağıdaki iki katlı integrali kutupsal koordinatlarla hesaplayınız.`,
      promptLatex: R`\iint_D (x^2 + y^2)\,dA, \qquad D = \left\{(x,y) : x^2 + y^2 \le 2y\right\}`,
      strategyCheck: {
        prompt: R`$D = \{x^2 + y^2 \le 2y\}$ diski için tek turluk geçerli $(r, \theta)$ sınırları hangisidir ve $[0, 2\pi]$ aralığı bu soruda neden özellikle tehlikeli bir tuzaktır?`,
        options: [
          R`$0 \le r \le 1$ ve $0 \le \theta \le 2\pi$; çünkü diskin yarıçapı $1$’dir.`,
          R`$0 \le r \le 2\sin\theta$ ve $0 \le \theta \le \pi$; çünkü $(\pi, 2\pi)$ aralığında $2\sin\theta < 0$ olur ve iç integralden gelen $4\sin^4\theta \ge 0$ pozitif kaldığı için $[0, 2\pi]$ sonucu sessizce ikiye katlar ($3\pi$).`,
          R`$0 \le r \le 2\sin\theta$ ve $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$; çünkü çember $y$-eksenine göre simetriktir.`,
          R`$0 \le r \le 2\sin\theta$ ve $0 \le \theta \le 2\pi$; çünkü kapalı bir çemberi taramak için açı her zaman $2\pi$ dönmelidir.`
        ],
        correctIndex: 1,
        explanation: R`$x^2 + (y - 1)^2 \le 1$ diski tamamen üst yarı düzlemde ($y \ge 0$) yer alır ve $r^2 \le 2r\sin\theta \implies 0 \le r \le 2\sin\theta$ verir. Kutupsalda $r \ge 0$ şartı $\sin\theta \ge 0 \iff 0 \le \theta \le \pi$ aralığını zorunlu kılar. Eğer $[0, 2\pi]$ alınırsa $(\pi, 2\pi)$ kısmında $r$ negatif olduğu hâlde çift kuvvet $(2\sin\theta)^4/4 = 4\sin^4\theta \ge 0$ pozitif çıkar ve integral eksi/sıfır uyarısı vermeden $2$ kat büyük ($3\pi$) bulunur! İlk seçenek merkezi $(0,1)$ yerine $(0,0)$’a taşır; üçüncü seçenek ise $(-\frac{\pi}{2}, 0)$’da $\sin\theta < 0$ bölgesine girer.`
      },
      steps: [
        {
          title: R`1. Kareyi tamamlayıp eksen dışı çemberi ve $r \le 2\sin\theta$ sınırını bul`,
          math: R`x^2 + y^2 \le 2y \iff x^2 + (y - 1)^2 \le 1, \qquad r^2 \le 2r\sin\theta \implies 0 \le r \le 2\sin\theta`,
          why: R`Kare tamamlama $D$’nin merkezi $(0, 1)$, yarıçapı $1$ olan ve orijinde $x$-eksenine teğet bir disk olduğunu ortaya çıkarır. Orijin diskin sınırında bulunduğu için orijinden çıkan ışınlar $r = 0$’dan girer ve $r = 2\sin\theta$ çember yayından çıkar.`,
          rule: R`$x^2 + y^2 \le 2ay$ diski kutupsalda **$0 \le r \le 2a\sin\theta$**, $x^2 + y^2 \le 2ax$ diski ise **$0 \le r \le 2a\cos\theta$** olarak yazılır.`,
          pitfall: R`Yarıçapı $1$ görüp $0 \le r \le 1$ yazmak diski orijin merkezli birim diskle ($x^2+y^2 \le 1$) karıştırmaktır; bu durumda integrand $x^2+y^2$ orijine olan uzaklık olduğundan $\frac{\pi}{2}$ gibi $3$ kat küçük bir değer bulunur!`
        },
        {
          title: R`2. $r \ge 0$ koşuluyla tek turluk açı aralığını ($0 \le \theta \le \pi$) kilitle`,
          math: R`r = 2\sin\theta \ge 0 \iff \sin\theta \ge 0 \iff 0 \le \theta \le \pi`,
          why: R`Çember tamamen $y \ge 0$ üst yarı düzleminde kaldığı için $\theta = 0$’da ($+x$ teğeti) $r = 0$ ile başlar, $\theta = \frac{\pi}{2}$’de en uzak tepe noktası $(0, 2)$’ye ($r = 2$) ulaşır ve $\theta = \pi$’de ($-x$ teğeti) yeniden $r = 0$’a döner; yani tek bir tam tur $\pi$ radyan sürer.`,
          rule: R`Orijinden geçen eksen dışı çemberlerde tek tur $\pi$ radyan sürer: **$r = 2a\sin\theta \implies \theta \in [0, \pi]$**, **$r = 2a\cos\theta \implies \theta \in [-\frac{\pi}{2}, \frac{\pi}{2}]$**.`,
          pitfall: R`$0 \le \theta \le 2\pi$ yazıldığında $(\pi, 2\pi)$ boyunca $2\sin\theta < 0$ olur ama iç integraldeki $(2\sin\theta)^4$ çift kuvveti eksi işareti yutar — böylece hiçbir alarm çalmadan sonuç sessizce $3\pi$’ye (iki katına) şişer!`
        },
        {
          title: R`3. $dA = r\,dr\,d\theta$ ile iç $r$ integralini alıp $4\sin^4\theta$ ifadesine in`,
          math: R`\iint_D (x^2 + y^2)\,dA = \int_0^\pi \int_0^{2\sin\theta} r^2 \cdot r\,dr\,d\theta = \int_0^\pi \left[\frac{r^4}{4}\right]_0^{2\sin\theta} d\theta = \int_0^\pi 4\sin^4\theta\,d\theta`,
          why: R`İntegranddaki $x^2 + y^2 = r^2$ ile alan elemanındaki $r$ çarpılınca $r^3$ elde edilir. Üst sınır $2\sin\theta$ yerleştirildiğinde $\frac{16\sin^4\theta}{4} = 4\sin^4\theta$ olarak temiz bir tek değişkenli trigonometrik integrale düşer.`,
          rule: R`İç $r$ integralinde $r^k$ integrandı $dA = r\,dr\,d\theta$ ile birleşerek $r^{k+1}$ olur; sınır $r_2(\theta)$ yerleştirildikten sonra katsayıları hemen sadeleştir.`,
          pitfall: R`$dA$ içindeki $r$ çarpanını düşürmek integrandı $r^2$ bırakır; o zaman $\int_0^\pi \frac{8}{3}\sin^3\theta\,d\theta = \frac{32}{9}$ çıkar ve dairesel bölgenin integralinde $\pi$ bile kaybolur!`
        },
        {
          title: R`4. Kuvvet indirgeme ile $\theta$ integralini bitir ve paralel eksen sağlaması yap`,
          math: R`\begin{aligned}
\sin^4\theta &= \left(\frac{1 - \cos 2\theta}{2}\right)^2 = \frac{1 - 2\cos 2\theta + \cos^2 2\theta}{4} = \frac{3}{8} - \frac{1}{2}\cos 2\theta + \frac{1}{8}\cos 4\theta \\
\Longrightarrow \quad \int_0^\pi 4\sin^4\theta\,d\theta &= 4\left[\frac{3}{8}\theta - \frac{\sin 2\theta}{4} + \frac{\sin 4\theta}{32}\right]_0^\pi = 4\cdot\frac{3\pi}{8} = \frac{3\pi}{2}
\end{aligned}`,
          why: R`$\cos 2\theta$ ve $\cos 4\theta$ terimleri $[0, \pi]$ tam periyotlarında sıfırlandığı için yalnızca sabit terim $\frac{3}{8}$ kalır (Wallis formülüyle de $4\cdot 2\int_0^{\pi/2}\sin^4\theta\,d\theta = 8\cdot\frac{3\pi}{16} = \frac{3\pi}{2}$ bulunur). Fiziksel sağlama: bu integral, $(0, 1)$ merkezli birim diskin orijine göre kutupsal eylemsizlik momentidir; paralel eksen teoremi $I_O = I_{\text{CM}} + A d^2 = \frac{\pi}{2} + \pi(1^2) = \frac{3\pi}{2}$ ile birebir doğrulanır!`,
          rule: R`Çift kuvvetli trigonometrik integrallerde yarım açı indirgeme ya da Wallis formülü ($\int_0^{\pi/2}\sin^4\theta\,d\theta = \frac{3\pi}{16}$) kullan ve $[0, \pi]$ üzerinde $\cos(2k\theta)$ terimlerinin sıfırlandığını hatırla.`
        }
      ],
      answerLatex: R`\iint_D (x^2 + y^2)\,dA = \frac{3\pi}{2}`,
      takeaway: R`Eksen dışı çemberlerde ($r = 2a\sin\theta$ veya $2a\cos\theta$) en kritik refleks, **$r(\theta) \ge 0$ şartından tek turluk $\pi$-uzunluğundaki $\theta$ aralığını belirlemektir**. Özellikle integrant çift kuvvetli ($\sin^2\theta, \sin^4\theta, \cos^4\theta$) çıktığında $[0, 2\pi]$ hatası sessizce cevabı ikiye katlar; bu yüzden $\theta$ sınırını integral kurarken ilk satırda kilitle.`,
      followUpCheck: {
        prompt: R`Aynı $D = \{x^2 + y^2 \le 2y\}$ diskinin yalnızca **sağ yarısı** ($x \ge 0$) alınsaydı geçerli $\theta$ aralığı ve $\iint_{D_+} (x^2 + y^2)\,dA$ değeri ne olurdu?`,
        options: [
          R`$0 \le \theta \le \pi$ ve $\dfrac{3\pi}{2}$`,
          R`$-\dfrac{\pi}{2} \le \theta \le \dfrac{\pi}{2}$ ve $\dfrac{3\pi}{2}$`,
          R`$0 \le \theta \le \dfrac{\pi}{4}$ ve $\dfrac{3\pi}{8}$`,
          R`$0 \le \theta \le \dfrac{\pi}{2}$ ve $\dfrac{3\pi}{4}$`
        ],
        correctIndex: 3,
        explanation: R`$x^2 + y^2 \le 2y$ diski $y$-eksenine göre simetriktir; $x \ge 0$ koşulu $\cos\theta \ge 0$ getirdiğinden $0 \le \theta \le \pi$ aralığını **I. bölgeye** ($0 \le \theta \le \frac{\pi}{2}$) daraltır. İntegrand $x^2 + y^2$ de $y$-eksenine göre simetrik olduğundan integral tam diskin yarısı olur: $\int_0^{\pi/2} 4\sin^4\theta\,d\theta = \frac{3\pi}{4}$. (Karşılaştırma: $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ aralığı $x^2 + y^2 \le 2y$’ye değil, $x^2 + y^2 \le 2x$ sağ eksen çemberine aittir!)`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    },

    {
      id: 'plr-10',
      moduleId: 'polar-jacobian',
      order: 10,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 1,
        sectionTitle: 'Genel kutupsal bölgeler ve eksen dışı çemberler'
      },
      title: R`Kardiyoid İçi–Çember Dışı Bölgede Kutupsal İntegral (ve Gül Yaprağı)`,
      difficulty: 'orta',
      estimatedMinutes: 8,
      prerequisiteConcept: R`İki kutupsal eğri arasında $r_1(\theta) \le r \le r_2(\theta)$ ışın taraması, kardiyoid ($r = 1 + \cos\theta$) ve çift fonksiyon simetrisi.`,
      conceptSummary: R`İki kutupsal eğri arasında kalan hilal veya yaprak benzeri bölgelerde hem **$r_1(\theta) \le r \le r_2(\theta)$** giriş–çıkış eğrilerini hem de $r_2(\theta) \ge r_1(\theta)$ koşulunun geçerli olduğu açı penceresini doğru belirlemek şarttır. Bu derste $r = 1 + \cos\theta$ kardiyoidinin içinde ve $r = 1$ çemberinin dışında kalan hilal bölgesi üzerinde $\frac{1}{\sqrt{x^2+y^2}}$ integralini kuracak, $[0, 2\pi]$ hatasının neden imkânsız bir sıfır alarmı verdiğini göreceksin.`,
      prompt: R`$r = 1 + \cos\theta$ kardiyoidinin içinde ve $r = 1$ çemberinin dışında kalan $R$ bölgesi üzerinde aşağıdaki iki katlı integrali hesaplayınız.`,
      promptLatex: R`\iint_R \frac{1}{\sqrt{x^2 + y^2}}\,dA, \qquad R = \bigl\{(r,\theta) : 1 \le r \le 1 + \cos\theta\bigr\}`,
      strategyCheck: {
        prompt: R`$r = 1 + \cos\theta$ kardiyoidi ile $r = 1$ çemberi hangi açılarda kesişir ve kardiyoidin çemberin **dışında** kaldığı ($1 + \cos\theta \ge 1$) geçerli $\theta$ aralığı hangisidir?`,
        options: [
          R`$\theta = 0$ ve $\theta = \pi$ açılarında kesişirler; geçerli aralık $0 \le \theta \le \pi$ ve $1 \le r \le 1 + \cos\theta$’dir.`,
          R`$\theta = \pm\frac{\pi}{2}$ açılarında kesişirler; ancak tüm kardiyoidi kapsamak için $0 \le \theta \le 2\pi$ ve $1 \le r \le 1 + \cos\theta$ alınmalıdır.`,
          R`$\theta = \pm\frac{\pi}{2}$ açılarında kesişirler; $1 + \cos\theta \ge 1 \iff \cos\theta \ge 0$ olduğundan geçerli aralık $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ ve $1 \le r \le 1 + \cos\theta$’dir.`,
          R`$\theta = \pm\frac{\pi}{2}$ açılarında kesişirler; geçerli aralık $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ ve $0 \le r \le 1 + \cos\theta$’dir.`
        ],
        correctIndex: 2,
        explanation: R`İki eğri $1 + \cos\theta = 1 \iff \cos\theta = 0$ denkleminden $\theta = -\frac{\pi}{2}$ ve $\theta = \frac{\pi}{2}$ açılarında kesişir. Kardiyoidin çemberin dışında kalması için $1 + \cos\theta \ge 1 \iff \cos\theta \ge 0$ gerekir; bu da sağ yarı düzlemde $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ aralığına karşılık gelir. İkinci seçenekteki $[0, 2\pi]$ aralığı $\cos\theta < 0$ olan sol yarıda $r_2(\theta) < r_1(\theta)$ durumuna düşer; son seçenek ise $r = 1$ iç çemberini çıkarmadan $r = 0$’dan başlar.`
      },
      steps: [
        {
          title: R`1. Kardiyoid ve çember kesişimlerinden $r_2(\theta) \ge r_1(\theta)$ aralığını bul`,
          math: R`1 + \cos\theta = 1 \iff \cos\theta = 0 \implies \theta = -\frac{\pi}{2},\ \frac{\pi}{2}; \qquad 1 + \cos\theta \ge 1 \iff \cos\theta \ge 0 \iff -\frac{\pi}{2} \le \theta \le \frac{\pi}{2}`,
          why: R`Kardiyoid $\theta = 0$’da $r = 2$ ile birim çemberin en dışına taşar, $\theta = \pm\frac{\pi}{2}$’de birim çemberle $(0, \pm 1)$ noktalarında kesişir ve sol yarı düzlemde ($\frac{\pi}{2} < \theta < \frac{3\pi}{2}$) birim çemberin **içine** girer. Dolayısıyla “kardiyoid içi, çember dışı” koşulu yalnızca $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ penceresinde gerçekleşir.`,
          rule: R`İki kutupsal eğri $r_1(\theta)$ ile $r_2(\theta)$ arasındaki bölgede önce $r_1(\theta) = r_2(\theta)$ kesişimlerini çöz, sonra daima **$r_2(\theta) \ge r_1(\theta)$ eşitsizliğinin tuttuğu** açı aralığını seç.`,
          pitfall: R`Kardiyoidin tam turu $[0, 2\pi]$ diye dış sınıra $0 \le \theta \le 2\pi$ yazarsan, sol yarıda $(1 + \cos\theta) - 1 = \cos\theta < 0$ gelip sağ yarıyı iptal eder ve pozitif integranda $\int_0^{2\pi}\cos\theta\,d\theta = 0$ çıkarak acil hata alarmı verir!`
        },
        {
          title: R`2. Orijinden ışın taramasıyla $r_1(\theta) \le r \le r_2(\theta)$ sınırlarını kur`,
          math: R`R = \left\{(r, \theta) : -\frac{\pi}{2} \le \theta \le \frac{\pi}{2},\quad 1 \le r \le 1 + \cos\theta\right\}`,
          why: R`Seçtiğimiz açı aralığındaki her $\theta$ ışını orijinden çıkıp önce $r = 1$ çemberinden bölgeye girer, sonra $r = 1 + \cos\theta$ kardiyoid yayından çıkar. Orijin $R$’nin dışında kaldığından alt sınır $0$ değil $r_1(\theta) = 1$’dir; böylece integranttaki $\frac{1}{r}$ tekilliği de bölgenin tamamen dışında kalır.`,
          rule: R`İki kutupsal eğri arasında ışının ilk kestiği iç eğri alt sınır $r_1(\theta)$, ikinci kestiği dış eğri üst sınır $r_2(\theta)$ olarak yazılır.`,
          pitfall: R`Alt sınırı refleksle $r = 0$ almak birim çemberin içindeki yarım diski de bölgeye katar ve sonucu $2$ yerine $\int_{-\pi/2}^{\pi/2}(1+\cos\theta)\,d\theta = \pi + 2$ çıkarır.`
        },
        {
          title: R`3. $dA = r\,dr\,d\theta$ ile $1/r$ çarpanını sadeleştirip iç integrali al`,
          math: R`\iint_R \frac{1}{\sqrt{x^2 + y^2}}\,dA = \int_{-\pi/2}^{\pi/2}\int_1^{1+\cos\theta} \frac{1}{r}\cdot r\,dr\,d\theta = \int_{-\pi/2}^{\pi/2}\int_1^{1+\cos\theta} 1\,dr\,d\theta = \int_{-\pi/2}^{\pi/2}\bigl((1 + \cos\theta) - 1\bigr)\,d\theta = \int_{-\pi/2}^{\pi/2} \cos\theta\,d\theta`,
          why: R`$\frac{1}{\sqrt{x^2+y^2}} = \frac{1}{r}$ ifadesi alan elemanındaki $r$ çarpanıyla tam olarak sadeleşir ve iç integrand $1$’e iner. Alt sınır $1$ ile üst sınır $1 + \cos\theta$ arasındaki fark yalnızca $\cos\theta$ bıraktığı için dış integral son derece sadeleşir.`,
          rule: R`$\frac{1}{\sqrt{x^2+y^2}}\,dA = \frac{1}{r}\cdot r\,dr\,d\theta = dr\,d\theta$ sadeleşmesi iç integrali doğrudan $r_2(\theta) - r_1(\theta)$ radyal kalınlığına indirger.`,
          pitfall: R`$dA$ içindeki $r$ çarpanını unutursan içeride $\frac{1}{r}$ kalır ve dış integral $\int_{-\pi/2}^{\pi/2}\ln(1+\cos\theta)\,d\theta$ gibi temel ilkeli olmayan zor bir integrale saplanır.`
        },
        {
          title: R`4. Çift simetriyle $\theta$ integralini tamamla ve alan eşitsizliğiyle doğrula`,
          math: R`\int_{-\pi/2}^{\pi/2} \cos\theta\,d\theta = 2\int_0^{\pi/2} \cos\theta\,d\theta = 2\Bigl[\sin\theta\Bigr]_0^{\pi/2} = 2(1 - 0) = 2`,
          why: R`Simetrik $[-\frac{\pi}{2}, \frac{\pi}{2}]$ aralığında çift fonksiyon $\cos\theta$’nın integrali doğrudan $2$ verir. Büyüklük sağlaması: bölgenin alanı $\mathrm{Alan}(R) = \frac{1}{2}\int_{-\pi/2}^{\pi/2}((1+\cos\theta)^2 - 1)\,d\theta = 2 + \frac{\pi}{4} \approx 2{,}785$’tir. $R$ boyunca $1 \le r \le 2$ olduğundan $\frac{1}{2} \le \frac{1}{r} \le 1$ sağlanır ve integralin $\frac{1}{2}\mathrm{Alan}(R) \approx 1{,}393$ ile $\mathrm{Alan}(R) \approx 2{,}785$ arasında olması gerekir; bulduğumuz $2$ tam ortadadır.`,
          rule: R`Kutupsal eğri integrallerinde simetrik $[-\alpha, \alpha]$ aralığında çift simetriyi kullan ve sonucu bölgenin alanıyla karşılaştırarak hızlıca doğrula.`
        }
      ],
      answerLatex: R`\iint_R \frac{1}{\sqrt{x^2 + y^2}}\,dA = 2`,
      takeaway: R`Kardiyoid, çember veya gül eğrisi gibi kutupsal bölgelerde tüm başarı **doğru $\theta$ penceresini ($r_2(\theta) \ge r_1(\theta) \ge 0$)** yakalamaya dayanır. Kesişim veya sıfır noktalarını ($r = 0$) çözmeden refleksle $[0, 2\pi]$ yazmak ya işareti sıfırlar ya da alanı sessizce ikiye katlar.`,
      followUpCheck: {
        prompt: R`Aynı açı-sınırı disiplinini dört yapraklı gül eğrisine aktaralım: $r = 2\cos(2\theta)$ eğrisinin **yalnızca bir yaprağının** ($r \ge 0$ olan tek döngünün) geçerli $\theta$ aralığı ve alanı $\iint_{\text{yaprak}} 1\,dA = \int_{\alpha}^{\beta}\int_0^{2\cos 2\theta} r\,dr\,d\theta$ kaçtır?`,
        options: [
          R`$-\dfrac{\pi}{2} \le \theta \le \dfrac{\pi}{2}$ ve alan $= \pi$`,
          R`$-\dfrac{\pi}{4} \le \theta \le \dfrac{\pi}{4}$ ve alan $= \dfrac{\pi}{2}$`,
          R`$0 \le \theta \le \dfrac{\pi}{2}$ ve alan $= \pi$`,
          R`$-\dfrac{\pi}{4} \le \theta \le \dfrac{\pi}{4}$ ve alan $= 2$`
        ],
        correctIndex: 1,
        explanation: R`Bir yaprak $r = 2\cos(2\theta) = 0$ ardışık sıfırları arasında oluşur: $2\theta = \pm\frac{\pi}{2} \implies \theta \in [-\frac{\pi}{4}, \frac{\pi}{4}]$ (bu aralıkta $\cos 2\theta \ge 0$). Alan $\int_{-\pi/4}^{\pi/4}\int_0^{2\cos 2\theta} r\,dr\,d\theta = \int_{-\pi/4}^{\pi/4} 2\cos^2(2\theta)\,d\theta = \int_{-\pi/4}^{\pi/4}(1 + \cos 4\theta)\,d\theta = \left[\theta + \frac{\sin 4\theta}{4}\right]_{-\pi/4}^{\pi/4} = \frac{\pi}{2}$ bulunur. İlk seçenek $2\theta$ çarpanını unutup $[-\frac{\pi}{2}, \frac{\pi}{2}]$ aldığı için alanı ikiye katlar ($\pi$); son seçenek ise $dA = r\,dr\,d\theta$ içindeki $r$ çarpanını unutur ($\int_{-\pi/4}^{\pi/4}2\cos 2\theta\,d\theta = 2$).`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    },

    {
      id: 'plr-11',
      moduleId: 'polar-jacobian',
      order: 11,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 2,
        sectionTitle: 'Kutupsal dönüşümle hacim ve Gauss olasılık integrali'
      },
      relatedSections: [1],
      title: R`Kaydırılmış Disk Üzerinde Paraboloid Altı Hacim`,
      difficulty: 'orta',
      estimatedMinutes: 9,
      prerequisiteConcept: R`Eksen dışı çember sınırları ($r \le 4\cos\theta$), iki katlı integralle hacim ($V = \iint_D z\,dA$) ve Wallis kosinüs kuvvet formülleri.`,
      conceptSummary: R`Bazen tavan yüzeyi orijine göre simetrik ($z = 16 - x^2 - y^2$), ancak taban silindiri orijinden kaydırılmış ($x^2 + y^2 \le 4x$) olabilir! Bu derste taban diskini orijine kaydırıp $0 \le r \le 2$ yazmanın neden hacmi kökten değiştirdiğini görecek, **$0 \le r \le 4\cos\theta$, $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$** sınırlarıyla Wallis formüllerini birleştirip sonucu paralel eksen ayrıştırmasıyla doğrulayacaksın.`,
      prompt: R`$z = 16 - x^2 - y^2$ paraboloidinin altında, $z = 0$ düzleminin üstünde ve $x^2 + y^2 \le 4x$ dairesel silindirinin içinde kalan katı cismin hacmini hesaplayınız.`,
      promptLatex: R`V = \iint_D \bigl(16 - x^2 - y^2\bigr)\,dA, \qquad D = \left\{(x,y) : x^2 + y^2 \le 4x\right\}`,
      strategyCheck: {
        prompt: R`Taban diski $D = \{x^2 + y^2 \le 4x\}$ yarıçapı $2$ olan bir çemberdir. Buna rağmen neden $0 \le r \le 2,\ 0 \le \theta \le 2\pi$ değil de $0 \le r \le 4\cos\theta,\ -\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ sınırlarını kullanmalıyız?`,
        options: [
          R`Çünkü paraboloidin tepesi $(0,0)$’da, $D$ diskinin merkezi ise $(2,0)$’dadır; diski orijine kaydırmak paraboloidin altındaki yüksekliği değiştirir ($56\pi \ne 40\pi$), bu yüzden orijini sabit tutup $0 \le r \le 4\cos\theta,\ -\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ yazarız.`,
          R`Çünkü $x^2 + y^2 \le 4x$ diskinin yarıçapı $4$’tür; $0 \le r \le 2$ diskin yalnızca iç kısmını tarar.`,
          R`Aslında $0 \le r \le 2,\ 0 \le \theta \le 2\pi$ ile aynı $40\pi$ hacmi çıkar; çünkü bir diski düzlemde kaydırmak $4\pi$ alanını değiştirmez.`,
          R`$0 \le r \le 4\cos\theta$ yazılmalı, ancak kapalı silindirin tamamını almak için açı $0 \le \theta \le 2\pi$ seçilmelidir.`
        ],
        correctIndex: 0,
        explanation: R`$x^2 + y^2 \le 4x \iff (x - 2)^2 + y^2 \le 4$ diskinin yarıçapı gerçekten $2$’dir ve alanı $4\pi$’dir; ancak $z = 16 - x^2 - y^2$ yüksekliği $(0,0)$ noktasında $16$ iken $(4,0)$ kenarında $0$’a düşer! Diski orijine çekersen yüksekliğin en büyük olduğu merkez bölgenin hacmini ($56\pi$) hesaplarsın, istenen kaydırılmış silindirin hacmini ($40\pi$) değil. Orijini sabit bırakınca $r \le 4\cos\theta$ ve $r \ge 0$ için $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ gerekir.`
      },
      steps: [
        {
          title: R`1. Taban diskini ($x^2 + y^2 \le 4x$) kutupsal sınırlarla ve tek tur açısıyla yaz`,
          math: R`(x - 2)^2 + y^2 \le 4 \iff r^2 \le 4r\cos\theta \implies 0 \le r \le 4\cos\theta, \qquad \cos\theta \ge 0 \iff -\frac{\pi}{2} \le \theta \le \frac{\pi}{2}`,
          why: R`$D$, merkezi $(2,0)$ ve yarıçapı $2$ olan, $y$-eksenine orijinde teğet sağ yarı düzlem diskidir. Orijinden çıkan bir $\theta$ ışını diske $r = 0$’dan girer ve $r = 4\cos\theta$ çemberinden çıkar; $r \ge 0$ koşulu tek bir tam tur için $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ aralığını belirler.`,
          rule: R`Tavan fonksiyonu $x^2 + y^2$’ye bağlıysa orijini kaydırmadan **$x^2 + y^2 \le 2ax \iff 0 \le r \le 2a\cos\theta,\ -\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$** parametrizasyonunu kullan.`,
          pitfall: R`Diskin yarıçapı $2$ diye $0 \le r \le 2,\ 0 \le \theta \le 2\pi$ yazmak diski paraboloidin tam tepesinin altına taşır ve $40\pi$ yerine $56\pi$ çıkarır.`
        },
        {
          title: R`2. Paraboloidin tüm $D$ tabanı boyunca $z \ge 0$ kaldığını doğrula`,
          math: R`(x,y) \in D \implies x \le 4 \implies x^2 + y^2 \le 4x \le 16 \implies z = 16 - (x^2 + y^2) \ge 0`,
          why: R`Hacim sorusu “paraboloidin altında ve $z = 0$ düzleminin üstünde” dediği için paraboloidin $D$ içinde $z < 0$ bölgesine inip inmediğini kontrol etmeliyiz. $D$ diski, paraboloidin $z = 0$ izi olan $x^2 + y^2 = 16$ çemberinin tamamen içinde kalır (yalnızca $(4,0)$ noktasında teğettir); bu yüzden $D$’yi kesmeye gerek yoktur.`,
          rule: R`“$z = 0$ üstünde” hacim sorularında tavan yüzeyinin verilen $D$ tabanı üzerinde **negatifleşmediğini** ($z(x,y) \ge 0$) mutlaka kontrol et.`
        },
        {
          title: R`3. Hacim integralini $dA = r\,dr\,d\theta$ ile kurup iç $r$ integralini çöz`,
          math: R`\begin{aligned}
V &= \int_{-\pi/2}^{\pi/2}\int_0^{4\cos\theta} (16 - r^2)\,r\,dr\,d\theta = 2\int_0^{\pi/2}\left[8r^2 - \frac{r^4}{4}\right]_0^{4\cos\theta} d\theta \\
  &= 2\int_0^{\pi/2}\bigl(128\cos^2\theta - 64\cos^4\theta\bigr)\,d\theta
\end{aligned}`,
          why: R`Alan elemanı $r\,dr\,d\theta$ içeri dağıtıldığında $(16r - r^3)\,dr$ polinomu çıkar. Üst sınır $4\cos\theta$ konunca $8(16\cos^2\theta) = 128\cos^2\theta$ ve $\frac{256\cos^4\theta}{4} = 64\cos^4\theta$ bulunur; her iki terim de çift fonksiyon olduğundan $[-\frac{\pi}{2}, \frac{\pi}{2}]$ aralığı $2\int_0^{\pi/2}$ şeklinde kısaltılır.`,
          rule: R`Simetrik $[-\frac{\pi}{2}, \frac{\pi}{2}]$ aralığında çift $\cos^{2k}\theta$ integrallerini $2\int_0^{\pi/2}$ biçimine çekmek hem Wallis formüllerini hazırlar hem de alt sınır hatalarını sıfırlar.`,
          pitfall: R`$dA$’daki $r$ çarpanını unutmak $\frac{896}{9}$ gibi $\pi$’siz bir sayı verir; $\theta \in [0, 2\pi]$ yazmak ise çift kuvvetler yüzünden sonucu sessizce $80\pi$’ye ikiye katlar!`
        },
        {
          title: R`4. Wallis formülleriyle $\cos^2\theta$ ve $\cos^4\theta$ integrallerini tamamla`,
          math: R`\int_0^{\pi/2}\cos^2\theta\,d\theta = \frac{\pi}{4}, \quad \int_0^{\pi/2}\cos^4\theta\,d\theta = \frac{3\pi}{16} \implies V = 2\left(128\cdot\frac{\pi}{4} - 64\cdot\frac{3\pi}{16}\right) = 2\bigl(32\pi - 12\pi\bigr) = 40\pi`,
          why: R`$[0, \frac{\pi}{2}]$ aralığında Wallis çarpım kuralı $\int_0^{\pi/2}\cos^{2n}\theta\,d\theta = \frac{(2n-1)(2n-3)\cdots 1}{(2n)(2n-2)\cdots 2}\cdot\frac{\pi}{2}$ tek satırda $\frac{1}{2}\cdot\frac{\pi}{2} = \frac{\pi}{4}$ ve $\frac{3\cdot 1}{4\cdot 2}\cdot\frac{\pi}{2} = \frac{3\pi}{16}$ değerlerini verir. Katsayılar $4$ ve $16$ ile tam bölünerek $32\pi - 12\pi = 20\pi$, çift simetriden gelen $2$ ile $40\pi$ sonucunu üretir.`,
          rule: R`2. Vize hız anahtarı: $\int_0^{\pi/2}\cos^2\theta\,d\theta = \frac{\pi}{4}$, $\int_0^{\pi/2}\cos^4\theta\,d\theta = \frac{3\pi}{16}$ (aynı değerler $\sin^{2n}\theta$ için de geçerlidir).`,
          pitfall: R`$\int_0^{\pi/2}\cos^4\theta\,d\theta$ için $\frac{3\pi}{16}$ yerine $\frac{3\pi}{8}$ yazmak (yarım $\frac{\pi}{2}$ yerine $\pi$ koymak) veya $2\int_0^{\pi/2}$ başındaki $2$’yi unutmak sonucu $16\pi$ veya $20\pi$’ye düşürür.`
        },
        {
          title: R`5. Paralel eksen ayrıştırmasıyla geometrik sağlama yap`,
          math: R`V = 16\cdot\mathrm{Alan}(D) - \iint_D (x^2 + y^2)\,dA = 16(4\pi) - \left(\frac{1}{2}\pi\cdot 2^4 + 4\pi\cdot 2^2\right) = 64\pi - (8\pi + 16\pi) = 40\pi`,
          why: R`Taban alanı $A = \pi(2^2) = 4\pi$ olduğundan $16$ sabitinin hacmi $64\pi$’dir. Eksen dışı diskin kutupsal momenti ise merkezî moment $\frac{1}{2}\pi R^4 = 8\pi$ ile kaydırma katkısı $A d^2 = 4\pi\cdot 2^2 = 16\pi$ toplamından $24\pi$ gelir. Fark $64\pi - 24\pi = 40\pi$ sonucumuzu bağımsız biçimde onaylar ve neden $56\pi$’den tam $A d^2 = 16\pi$ kadar küçük olduğunu açıklar!`,
          rule: R`Kaydırılmış diskte $\iint_D (x^2+y^2)\,dA = \frac{1}{2}\pi R^4 + (\pi R^2)d^2$ paralel eksen formülü harika bir sınav sağlamasıdır.`
        }
      ],
      answerLatex: R`V = 40\pi`,
      takeaway: R`Orijin merkezli bir yüzeyin ($z = c - x^2 - y^2$) altında, eksenden kaydırılmış bir silindir ($x^2 + y^2 \le 2ax$) içindeki hacmi bulurken **orijini sabit bırakıp** $0 \le r \le 2a\cos\theta$, $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ kur. Çift simetriyle $2\int_0^{\pi/2}$’ye geçip Wallis formüllerini uygulamak uzun yarım açı cebrini birkaç saniyeye indirir.`,
      followUpCheck: {
        prompt: R`Aynı $D = \{x^2 + y^2 \le 4x\}$ diski üzerinde, eğik $z = x$ düzleminin altında ve $z = 0$ düzleminin üstünde kalan katı cismin hacmi $V = \iint_D x\,dA$ kaçtır?`,
        options: [
          R`$0$`,
          R`$16\pi$`,
          R`$8\pi$`,
          R`$4\pi$`
        ],
        correctIndex: 2,
        explanation: R`Kutupsal hesapla $V = \int_{-\pi/2}^{\pi/2}\int_0^{4\cos\theta} (r\cos\theta)\,r\,dr\,d\theta = 2\int_0^{\pi/2}\frac{64}{3}\cos^4\theta\,d\theta = \frac{128}{3}\cdot\frac{3\pi}{16} = 8\pi$ bulunur. Anında geometrik sağlama: $D$ diskinin merkezi (ağırlık merkezi) $(\bar{x}, \bar{y}) = (2, 0)$ ve alanı $4\pi$ olduğundan $\iint_D x\,dA = \bar{x}\cdot\mathrm{Alan}(D) = 2\cdot 4\pi = 8\pi$! İlk seçenek $x$’i tek sanıp disk kaymasını unutur, $16\pi$ ise $[0, 2\pi]$ çift tur tuzağıdır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    },

    {
      id: 'plr-12',
      moduleId: 'polar-jacobian',
      order: 12,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 3,
        sectionTitle: 'İki katlı integralde genel değişken dönüşümü'
      },
      title: R`Eğik Üçgende Köşe Eşlemesiyle Doğrusal Dönüşüm`,
      difficulty: 'orta',
      estimatedMinutes: 8,
      prerequisiteConcept: R`Doğrusal dönüşümlerde köşe eşlemesi, doğrudan Jakobiyen $\frac{\partial(x,y)}{\partial(u,v)}$ ve standart birim üçgende ardışık integral.`,
      conceptSummary: R`Paralelkenarların aksine üçgen bölgelerde $xy$-düzlemindeki eğik kenarlar integrali iki parçaya böler; ancak uygun bir **doğrusal dönüşüm $x(u,v), y(u,v)$** üçgeni tek bir standart birim üçgene ($u \ge 0,\ v \ge 0,\ u+v \le 1$) indirger. Bu derste dönüşüm doğrudan $x(u,v), y(u,v)$ biçiminde verildiğinde **Jakobiyenin neden ters çevrilmediğini** ve köşe eşlemesiyle $S$ bölgesinin nasıl hatasız bulunduğunu kavrayacaksın.`,
      prompt: R`Köşeleri $(0,0)$, $(2,1)$ ve $(1,2)$ olan $T$ üçgeni üzerinde, $x = 2u + v$ ve $y = u + 2v$ doğrusal dönüşümünü kullanarak aşağıdaki iki katlı integrali hesaplayınız.`,
      promptLatex: R`\iint_T (x + y)\,dA, \qquad x = 2u + v, \quad y = u + 2v`,
      strategyCheck: {
        prompt: R`Bu soruda $x = 2u + v$ ve $y = u + 2v$ dönüşümü **doğrudan $(u,v)$ cinsinden** verildiğine göre $|J|$ nasıl kullanılır ve $uv$-düzlemindeki $S$ bölgesi nedir?`,
        options: [
          R`Determinant $3$ bulunur, ters çevrilerek $|J| = \frac{1}{3}$ alınır ve $S = \{u \ge 0,\ v \ge 0,\ u + v \le 1\}$ üçgeni üzerinde entegre edilir.`,
          R`Ters çevirmeden doğrudan $|J| = 3$ alınır ve $S = [0,1] \times [0,1]$ birim karesi üzerinde entegre edilir.`,
          R`$|J| = \frac{1}{3}$ alınır ve $S = [0,1] \times [0,1]$ birim karesi üzerinde entegre edilir.`,
          R`$(x,y)$ zaten $(u,v)$ cinsinden verildiği için ters çevrilmez: $|J| = \left|\frac{\partial(x,y)}{\partial(u,v)}\right| = 3$ alınır ve köşe eşlemesinden $S = \{u \ge 0,\ v \ge 0,\ u + v \le 1\}$ birim üçgeni bulunur.`
        ],
        correctIndex: 3,
        explanation: R`Değişken dönüşümü formülü $dx\,dy = \left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$’dir. Önceki paralelkenar sorusunda ($u(x,y), v(x,y)$ verildiği için) $\frac{\partial(u,v)}{\partial(x,y)}$’yi ters çevirmiştik; burada ise elimizde **doğrudan $x(u,v), y(u,v)$** var, yani $\det = 3$ zaten doğrudan $\frac{\partial(x,y)}{\partial(u,v)}$’dir — ters çevirmek büyük hatadır! Ayrıca üç köşe $(0,0), (1,0), (0,1)$ yalnızca birim üçgeni ($u+v \le 1$) belirler, $[0,1]^2$ karesini değil.`
      },
      steps: [
        {
          title: R`1. Köşe eşlemesiyle $T$ üçgeninin $uv$-düzlemindeki $S$ karşılığını bul`,
          math: R`\begin{aligned}
(u,v) = (0,0) &\mapsto (0,0), \qquad (u,v) = (1,0) \mapsto (2,1), \qquad (u,v) = (0,1) \mapsto (1,2) \\
\Longrightarrow \quad S &= \bigl\{(u,v) : 0 \le u \le 1,\; 0 \le v \le 1 - u\bigr\}
\end{aligned}`,
          why: R`Doğrusal dönüşümler doğru parçalarını doğru parçalarına, üçgenleri de üçgenlere taşır; bu yüzden $T$’nin üç köşesini $(u,v)$’ye geri eşlemek tüm $S$ bölgesini eksiksiz belirler. Kenar sağlaması: $v = 0$ kenarı $y = \frac{1}{2}x$’e, $u = 0$ kenarı $y = 2x$’e, $u + v = 1$ hipotenüsü ise $x + y = 3(u+v) = 3$ kenarına birebir eşlenir.`,
          rule: R`Tersinir bir doğrusal dönüşümde çokgen bölgenin $uv$-karşılığını bulmak için **köşeleri eşle** ve kenarların düzlüğünü tek satırda doğrula.`,
          pitfall: R`$0 \le u \le 1$ ve $0 \le v \le 1$ köşe koordinatlarına bakıp $S$’yi $[0,1] \times [0,1]$ karesi sanmak $T$’ye $(3,3)$ köşesini ekler (paralelkenar yapar) ve integral sonucunu $3$ yerine $9$ çıkarır!`
        },
        {
          title: R`2. Doğrudan Jakobiyen $|J| = |\partial(x,y)/\partial(u,v)|$ ölçeğini hesapla`,
          math: R`J = \frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} x_u & x_v \\ y_u & y_v \end{vmatrix} = \begin{vmatrix} 2 & 1 \\ 1 & 2 \end{vmatrix} = (2)(2) - (1)(1) = 3 \implies dA = |J|\,dv\,du = 3\,dv\,du`,
          why: R`Sütunlar $T(1,0) = (2,1)$ ve $T(0,1) = (1,2)$ kenar vektörleridir; determinantları olan $3$, dönüşümün $uv$-alanlarını $xy$-düzlemine geçerken tam $3$ kat büyüttüğünü söyler. $(x,y)$ zaten $(u,v)$ cinsinden açıkça verildiğinden burada ters Jakobiyen kuralı uygulanmaz.`,
          rule: R`Dönüşüm yönünü her soruda ilk satırda sor: **$x(u,v), y(u,v)$ verildiyse $|J|$ doğrudan kullanılır; $u(x,y), v(x,y)$ verildiyse $1/|\partial(u,v)/\partial(x,y)|$ alınır.**`,
          pitfall: R`Paralelkenar alışkanlığıyla refleks olarak $J = 3$’ü ters çevirip $\frac{1}{3}$ yazmak en sık düşülen yön hatasıdır ve sonucu $9$ kat küçülterek $\frac{1}{3}$ çıkarır!`
        },
        {
          title: R`3. İntegrandı ve $|J| = 3$ çarpanını $S$ birim üçgenine aktar`,
          math: R`x + y = (2u + v) + (u + 2v) = 3(u + v) \implies \iint_T (x + y)\,dA = \int_0^1 \int_0^{1-u} 3(u + v)\cdot 3\,dv\,du = 9\int_0^1 \int_0^{1-u} (u + v)\,dv\,du`,
          why: R`Hem integranddaki $x + y$ ifadesinden bir $3$ katsayısı hem de alan elemanı $|J| = 3$’ten ikinci bir $3$ katsayısı gelir; toplamda $9$ dışarı alınır. Üçgen sınırları $0 \le u \le 1,\ 0 \le v \le 1 - u$ olduğundan Kartezyendeki gibi iki parçaya bölme zahmeti tamamen ortadan kalkar.`,
          rule: R`Değişken dönüşümünde hem integranttaki $(x,y)$ ifadelerini hem de $dA = |J|\,dv\,du$ ölçeğini eksiksiz değiştir; yeni integralde hiç $x$ veya $y$ kalmamalıdır.`,
          pitfall: R`$x + y = 3(u+v)$ katsayısını $|J| = 3$ ile karıştırıp yalnızca tek bir $3$ koymak (yani $|J|$’yi unutmak) sonucu $3$ yerine $1$ çıkarır.`
        },
        {
          title: R`4. Ardışık integrali tamamla ve üçgen ağırlık merkeziyle sağlama yap`,
          math: R`\begin{aligned}
\int_0^{1-u} (u + v)\,dv &= \left[uv + \frac{v^2}{2}\right]_0^{1-u} = u(1 - u) + \frac{(1 - u)^2}{2} = \frac{1 - u^2}{2} \\
\Longrightarrow \quad \iint_T (x + y)\,dA &= 9\int_0^1 \frac{1 - u^2}{2}\,du = \frac{9}{2}\left[u - \frac{u^3}{3}\right]_0^1 = \frac{9}{2}\cdot\frac{2}{3} = 3
\end{aligned}`,
          why: R`$u(1-u) + \frac{1}{2}(1-u)^2$ toplamında $2u$ terimleri birbirini götürerek temizce $\frac{1-u^2}{2}$ bırakır. Geometrik sağlama: $T$ üçgeninin alanı $|J|\cdot\mathrm{Alan}(S) = 3\cdot\frac{1}{2} = \frac{3}{2}$, köşelerin ortalaması olan ağırlık merkezi ise $(\bar{x}, \bar{y}) = \left(\frac{0+2+1}{3}, \frac{0+1+2}{3}\right) = (1, 1)$’dir. Doğrusal $x + y$ fonksiyonunun integrali $(\bar{x} + \bar{y})\cdot\mathrm{Alan}(T) = (1 + 1)\cdot\frac{3}{2} = 3$ ile birebir tutar!`,
          rule: R`Üçgen üzerinde doğrusal bir $ax + by + c$ integrandının integrali daima ağırlık merkezindeki değer ile alanın çarpımına eşittir — mükemmel bir sınav sağlamasıdır.`
        }
      ],
      answerLatex: R`\iint_T (x + y)\,dA = 3`,
      takeaway: R`Eğik bir üçgeni standart birim üçgene taşıyan $x(u,v), y(u,v)$ dönüşümü verildiğinde iki şeye dikkat et: **köşeleri eşleyerek $u + v \le 1$ sınırını koru** (kareye genişletme!) ve dönüşüm doğrudan $(x,y)$ biçiminde olduğundan **$|J| = |\partial(x,y)/\partial(u,v)|$ değerini asla ters çevirme**.`,
      followUpCheck: {
        prompt: R`Aynı $T$ üçgeninin alanı $\mathrm{Alan}(T) = |J|\cdot\mathrm{Alan}(S)$ kaçtır ve dönüşüm yansıtılarak $x = u + 2v,\ y = 2u + v$ alınsaydı ($J = -3$) bu alan değişir miydi?`,
        options: [
          R`$\mathrm{Alan}(T) = \dfrac{3}{2}$; yansıma dönüşümünde $J = -3$ çıksa da alan ölçeği mutlak değer $|J| = 3$ olduğundan alan yine $\dfrac{3}{2}$ kalır.`,
          R`$\mathrm{Alan}(T) = \dfrac{3}{2}$; ancak yansıma dönüşümünde $J = -3 < 0$ olduğundan alan $-\dfrac{3}{2}$ olur.`,
          R`$\mathrm{Alan}(T) = 3$; çünkü $\mathrm{Alan}(S) = 1$’dir ve yansıma dönüşümünde de alan $3$ kalır.`,
          R`$\mathrm{Alan}(T) = \dfrac{1}{6}$; çünkü $J = 3$ ters çevrilerek $\dfrac{1}{3}\cdot\dfrac{1}{2}$ hesaplanır.`
        ],
        correctIndex: 0,
        explanation: R`Standart birim üçgenin alanı $\mathrm{Alan}(S) = \frac{1}{2}\cdot 1\cdot 1 = \frac{1}{2}$ olduğundan $\mathrm{Alan}(T) = |J|\cdot\mathrm{Alan}(S) = 3\cdot\frac{1}{2} = \frac{3}{2}$’dir. $x = u + 2v,\ y = 2u + v$ yansıma dönüşümü $(1,0) \mapsto (1,2)$ ve $(0,1) \mapsto (2,1)$ ile **aynı $T$ üçgenini** ters yönelimle üretir; determinant $J = 1 - 4 = -3$ yalnızca yönelimin ters döndüğünü gösterir, alan ölçeği her zaman mutlak değer $|J| = |-3| = 3$ olduğu için alan değişmeden $\frac{3}{2}$ kalır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 11. hafta'
    },

    {
      id: 'plr-13',
      moduleId: 'polar-jacobian',
      order: 13,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 4,
        sectionTitle: 'Doğrusal, eliptik ve hiperbolik dönüşümler'
      },
      relatedSections: [3],
      title: R`Hiperbolik–Rasyonel Dönüşüm ($u = xy,\ v = y/x$) ve Logaritmik Sonuç`,
      difficulty: 'zor',
      estimatedMinutes: 10,
      prerequisiteConcept: R`Ters Jakobiyen kuralı, rasyonel kısmi türevler ($\frac{\partial}{\partial x}(y/x) = -y/x^2$) ve ayrılabilir üstel–logaritmik integraller.`,
      conceptSummary: R`Hiperboller ($xy = c$) ile orijinden geçen doğrular ($y = kx$) arasında kalan kavisli dörtgenler 2. vizenin klasik “zor” dönüşüm kalıbıdır. Önceki doğrusal olmayan dönüşüm dersinde ters Jakobiyen integrantla sadeleşip yok olmuştu; bu derste ise **$e^{xy} = e^u$ integrandı $|J|$ ile sadeleşmez** — onun yerine $\frac{\partial(u,v)}{\partial(x,y)} = \frac{2y}{x}$ ifadesini **$2v$ olarak tamamen $(u,v)$ cinsinden yazıp** $|J| = \frac{1}{2v}$ üzerinden logaritmik sonuca ulaşacaksın.`,
      prompt: R`Birinci bölgede ($x > 0,\ y > 0$) $xy = 1$, $xy = 2$ hiperbolleri ile $y = x$, $y = 4x$ doğruları arasında kalan $R$ bölgesi üzerinde aşağıdaki iki katlı integrali hesaplayınız.`,
      promptLatex: R`\iint_R e^{xy}\,dA, \qquad R = \left\{(x,y) : x > 0,\ y > 0,\ 1 \le xy \le 2,\ x \le y \le 4x\right\}`,
      strategyCheck: {
        prompt: R`$u = xy$ ve $v = \frac{y}{x}$ dönüşümü $R$ bölgesini hangi $S$ dikdörtgenine çevirir ve $|J| = \left|\frac{\partial(x,y)}{\partial(u,v)}\right|$ yalnızca $(u,v)$ cinsinden nasıl ifade edilir?`,
        options: [
          R`$S = [1,2] \times [1,4]$ ve $|J| = 2v$; çünkü $\frac{\partial(u,v)}{\partial(x,y)} = \frac{2y}{x} = 2v$’dir.`,
          R`$x > 0$ ile bölerek $1 \le \frac{y}{x} \le 4$ elde edilir, böylece $S = [1,2] \times [1,4]$ olur; $\frac{\partial(u,v)}{\partial(x,y)} = \frac{2y}{x} = 2v$ olduğundan ters Jakobiyen $|J| = \frac{1}{2v}$ çıkar.`,
          R`$u = xy \in [1,2]$ ve $v = y - x \in [0, 3x]$ seçilerek sabit dikdörtgen elde edilir ve $|J| = \frac{1}{x+y}$ olur.`,
          R`$S = [1,2] \times [1,4]$ olur ama $\frac{\partial(u,v)}{\partial(x,y)} = \frac{y}{x} - \frac{y}{x} = 0$ çıktığından bu dönüşüm kullanılamaz.`
        ],
        correctIndex: 1,
        explanation: R`Birinci bölgede $x > 0$ olduğundan $x \le y \le 4x$ eşitsizliğini $x$’e bölerek $1 \le \frac{y}{x} \le 4$ elde ederiz; böylece $u = xy \in [1,2]$ ve $v = \frac{y}{x} \in [1,4]$ ile $S = [1,2]\times[1,4]$ sabit dikdörtgeni oluşur. Determinant $\det\begin{pmatrix}y & x \\ -y/x^2 & 1/x\end{pmatrix} = \frac{y}{x} - (-\frac{y}{x}) = \frac{2y}{x} = 2v$ verir; tersi alınarak $|J| = \frac{1}{2v}$ bulunur. İlk seçenek ters çevirmeyi unutur, üçüncü seçenekte $y - x$ ışınları sabitleyemez, son seçenek ise $v_x = -\frac{y}{x^2}$ eksi işaretini düşürür.`
      },
      steps: [
        {
          title: R`1. Hiperbol ve ışın sınırlarından $u = xy,\ v = y/x$ dikdörtgenini kur`,
          math: R`u = xy \in [1, 2], \qquad x \le y \le 4x \;\xrightarrow{\;x > 0\;}\; 1 \le \frac{y}{x} \le 4 \implies v = \frac{y}{x} \in [1, 4], \qquad S = [1, 2] \times [1, 4]`,
          why: R`İki sınır eğrisi $xy$ çarpımını, diğer iki sınır ise orijinden geçen doğrular olarak $\frac{y}{x}$ eğim oranını sabit tutar. Birinci bölgede ($x,y > 0$) her $(u,v) \in S$ için $x = \sqrt{u/v} > 0$ ve $y = \sqrt{uv} > 0$ tek çözüm olduğundan dönüşüm $R$ ile $S$ arasında bire birdir.`,
          rule: R`Bölge hiperbol ($xy = c$) ve orijinden geçen doğrularla ($y = kx$) sınırlıysa en doğal dönüşüm daima **$u = xy$, $v = y/x$** (veya $x/y$) seçimidir.`,
          pitfall: R`$y = x$ ile $y = 4x$ sınırlarını görüp $v = y - x$ yazmak tuzağına düşme: $y = 4x$ doğrusu üzerinde $y - x = 3x$ sabit değildir ve $uv$-bölgesi dikdörtgen olmaz!`
        },
        {
          title: R`2. Ters Jakobiyeni hesaplayıp $|J|$ ifadesini tamamen $(u,v)$ cinsinden yaz`,
          math: R`\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} u_x & u_y \\ v_x & v_y \end{vmatrix} = \begin{vmatrix} y & x \\ -\dfrac{y}{x^2} & \dfrac{1}{x} \end{vmatrix} = \frac{y}{x} - \left(-\frac{y}{x}\right) = \frac{2y}{x} = 2v \implies |J| = \left|\frac{\partial(x,y)}{\partial(u,v)}\right| = \frac{1}{2v}`,
          why: R`Bu kez integrand $e^u$ olduğu için $|J|$’nin $(x,y)$’si integrantla sadeleşmez; dolayısıyla integralin $du\,dv$’ye geçebilmesi için $\frac{2y}{x}$ ifadesini hemen kendi tanımımız olan $2v$ ile değiştirmeliyiz. $v \in [1, 4] > 0$ olduğundan mutlak değer kalkar ve $|J| = \frac{1}{2v}$ gelir (köklü $x = \sqrt{u/v}, y = \sqrt{uv}$ türevlerine hiç girmeden!).`,
          rule: R`Ters Jakobiyen $(x,y)$ içerdiğinde ve integrantla sadeleşmediğinde, $x(u,v), y(u,v)$’yi çözmeden önce $\frac{\partial(u,v)}{\partial(x,y)}$ ifadesini **doğrudan $u$ ve $v$ kombinasyonu** olarak okumaya çalış.`,
          pitfall: R`İki ölümcül hata: (1) $v_x = -\frac{y}{x^2}$ türevindeki eksiyi kaçırıp $\frac{y}{x} - \frac{y}{x} = 0$ bulmak; (2) $2v$’yi ters çevirmeden integrantla çarpıp $15(e^2 - e)$ gibi yaklaşık $22$ kat büyük bir sonuç üretmek!`
        },
        {
          title: R`3. $e^u$ integrandını $|J| = 1/(2v)$ ile birleştirip ayrılabilir integrale ayır`,
          math: R`\iint_R e^{xy}\,dA = \int_1^4 \int_1^2 e^u \cdot \frac{1}{2v}\,du\,dv = \frac{1}{2}\left(\int_1^2 e^u\,du\right)\left(\int_1^4 \frac{1}{v}\,dv\right)`,
          why: R`Hem yeni bölge $S = [1,2] \times [1,4]$ sabit bir dikdörtgen hem de dönüştürülmüş integrand $e^u \cdot \frac{1}{2v}$ tamamen $u$ ve $v$ çarpanlarına ayrıldığı için iki katlı integral iki basit tek değişkenli integralin çarpımına dönüşür.`,
          rule: R`Ayrılabilir $f(u)g(v)$ yapısını görür görmez integrali iki çarpana ayır; bu hamle sabit katsayıların ($1/2$) kaybolmasını engeller.`,
          pitfall: R`$|J| = \frac{1}{2v}$ içindeki $\frac{1}{2}$ katsayısını düşürmek sonucu iki katına ($2(e^2 - e)\ln 2$) çıkarır; ayrıca $v$ yerine $y/x$’i integralin içinde bırakmak geçersiz karışık değişken hatasıdır.`
        },
        {
          title: R`4. Üstel ve logaritmik çarpanları sadeleştirip büyüklük sağlaması yap`,
          math: R`\frac{1}{2}\Bigl[e^u\Bigr]_1^2 \Bigl[\ln v\Bigr]_1^4 = \frac{1}{2}(e^2 - e)(\ln 4 - \ln 1) = \frac{1}{2}(e^2 - e)(2\ln 2) = (e^2 - e)\ln 2`,
          why: R`$\ln 4 = \ln(2^2) = 2\ln 2$ özdeşliği baştaki $\frac{1}{2}$ ile sadeleşerek son derece temiz bir cevap bırakır. Sağlama: $R$’nin alanı $\int_1^4\int_1^2\frac{1}{2v}\,du\,dv = \frac{1}{2}(1)\ln 4 = \ln 2 \approx 0{,}693$’tür; $R$ boyunca $e \le e^{xy} \le e^2$ olduğundan integral $e\ln 2 \approx 1{,}884$ ile $e^2\ln 2 \approx 5{,}122$ arasında kalmalıdır. Gerçekten $(e^2 - e)\ln 2 \approx 3{,}238$ tam bu aralıktadır!`,
          rule: R`Logaritmalı sonuçlarda $\ln(a^k) = k\ln a$ sadeleştirmesini yap ve $\mathrm{Alan}(R)\cdot\min f \le I \le \mathrm{Alan}(R)\cdot\max f$ kıskacıyla sonucu doğrula.`
        }
      ],
      answerLatex: R`\iint_R e^{xy}\,dA = (e^2 - e)\ln 2`,
      takeaway: R`Hiperboller ($xy = c$) ve ışınlarla ($y = kx$) çevrili birinci bölge integralinde **$u = xy$, $v = y/x$** sabit dikdörtgen ve **$|J| = \frac{1}{2v}$** üretir. Bu Jakobiyeni $\frac{2y}{x} = 2v$ şeklinde hemen $v$ cinsinden okuyup tersini almak, köklü ters dönüşümlerden tamamen kurtarır ve $\int \frac{dv}{v} = \ln v$ yapısını ortaya çıkarır.`,
      followUpCheck: {
        prompt: R`Aynı $u = xy,\ v = \dfrac{y}{x}$ dönüşümünü kullanarak, birinci bölgede $1 \le xy \le 3$ ve $x \le y \le e^2 x$ (yani $1 \le \dfrac{y}{x} \le e^2$) ile sınırlanan kavisli dörtgenin **alanı** $\iint_R 1\,dA$ kaçtır?`,
        options: [
          R`$4$`,
          R`$2(e^2 - 1)$`,
          R`$2(e^4 - 1)$`,
          R`$2$`
        ],
        correctIndex: 3,
        explanation: R`Yeni dikdörtgen $S = [1, 3] \times [1, e^2]$ ve alan elemanı $|J|\,du\,dv = \frac{1}{2v}\,du\,dv$ olduğundan $\mathrm{Alan}(R) = \int_1^{e^2}\int_1^3 \frac{1}{2v}\,du\,dv = \frac{1}{2}(3 - 1)\bigl[\ln v\bigr]_1^{e^2} = \frac{1}{2}\cdot 2\cdot 2 = 2$ bulunur! $4$ değeri $\frac{1}{2}$’yi unutma, $2(e^2 - 1)$ Jakobiyeni tamamen unutma, $2(e^4 - 1)$ ise $\frac{1}{2v}$ yerine $2v$ ile çarpma tuzağıdır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 11. hafta'
    },

    {
      id: 'plr-14',
      moduleId: 'polar-jacobian',
      order: 14,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 3,
        sectionTitle: 'İki katlı integralde genel değişken dönüşümü'
      },
      relatedSections: [2, 4],
      title: R`İstatistikte İki Değişkenli Dönüşüm: Üstel Toplam ve Oran ($U = X + Y,\ V = Y/X$)`,
      difficulty: 'zor',
      estimatedMinutes: 11,
      prerequisiteConcept: R`Ortak olasılık yoğunluk fonksiyonu ($\iint f = 1$), ters Jakobiyen, kısmi integrasyon ve Gamma–oran bağımsızlığı.`,
      conceptSummary: R`YTÜ İstatistik’te çok değişkenli integralin en önemli uygulama alanı **rastgele değişken dönüşümleridir**: iki bağımsız standart üstel değişkenin toplamı $U = X + Y$ ile oranı $V = Y/X$ yeni bir ortak yoğunluk $f_{U,V}(u,v) = f_{X,Y}(x(u,v), y(u,v))\,|J|$ üretir. Bu bitirme dersinde $|J| = \frac{u}{(1+v)^2}$ çarpanının neden olasılık normalizasyonu için vazgeçilmez olduğunu, $U$ ile $V$’nin şaşırtıcı bağımsızlığını ve üçgen olay $\{X + Y \le 2,\ Y \le X\}$’in tek bir dikdörtgende nasıl çözüldüğünü göreceksin.`,
      prompt: R`$x > 0,\ y > 0$ üzerinde ortak olasılık yoğunluğu $f_{X,Y}(x,y) = e^{-(x+y)}$ (diğer yerlerde $0$) olan $(X,Y)$ ikilisi için $u = x + y,\ v = \dfrac{y}{x}$ dönüşümüyle: (1) $|J| = \left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|$ Jakobiyenini ve $f_{U,V}(u,v)$ ortak yoğunluğunu bulunuz; (2) $P(X + Y \le 2,\ Y \le X)$ olasılığını hesaplayınız.`,
      promptLatex: R`f_{X,Y}(x,y) = e^{-(x+y)}\quad (x,y > 0), \qquad u = x + y,\quad v = \frac{y}{x} \implies |J|,\; f_{U,V}(u,v),\; P(X + Y \le 2,\ Y \le X) = \;?`,
      strategyCheck: {
        prompt: R`$u = x + y,\ v = \frac{y}{x}$ dönüşümü altında $\{X + Y \le 2,\ Y \le X\}$ olayı hangi $(u,v)$ dikdörtgenine karşılık gelir ve $f_{U,V}(u,v)$ yazılırken $|J|$ çarpanı neden zorunludur?`,
        options: [
          R`$(u,v) \in (0, 2] \times (0, 1]$ olur; olasılık boyutsuz olduğundan $f_{U,V}(u,v) = f_{X,Y}(x,y) = e^{-u}$ için Jakobiyen gerekmez.`,
          R`$(u,v) \in (0, 2] \times (0, 2]$ olur ve $\frac{\partial(u,v)}{\partial(x,y)} = \frac{(1+v)^2}{u}$ ifadesi ters çevrilmeden $e^{-u}$ ile çarpılır.`,
          R`$(u,v) \in (0, 2] \times (0, 1]$ olur; yoğunluk “birim alana düşen olasılık” olduğundan $f_{X,Y}\,dx\,dy = f_{X,Y}|J|\,du\,dv$ gereği $f_{U,V} = f_{X,Y}\cdot |J|$ zorunludur ($|J|$ atlanırsa $\iint e^{-u}\,du\,dv = \infty \ne 1$!).`,
          R`$(u,v) \in (0, 1] \times (0, 2]$ olur ve $|J| = \frac{u}{(1+v)^2}$ ifadesi $e^{-u}$’ya bölünerek $f_{U,V}$ bulunur.`
        ],
        correctIndex: 2,
        explanation: R`$x, y > 0$ iken $x + y \le 2 \iff 0 < u \le 2$ ve $y \le x \iff 0 < \frac{y}{x} \le 1 \iff 0 < v \le 1$ olduğundan üçgensel olay $(0,2] \times (0,1]$ dikdörtgenine açılır. Olasılık integrali $P(A) = \iint_A f_{X,Y}\,dx\,dy = \iint_B f_{X,Y}(x(u,v), y(u,v))\,|J|\,du\,dv$ olduğu için yeni yoğunluk daima $|J|$ çarpanını içerir; $|J|$ unutulursa $\int_0^\infty\int_0^\infty e^{-u}\,du\,dv = \infty$ çıkarak yoğunluk olma koşulu tamamen çöker!`
      },
      steps: [
        {
          title: R`1. Ters dönüşümü ($x(u,v),\ y(u,v)$) ve yeni destek bölgesini çıkar`,
          math: R`v = \frac{y}{x} \implies y = vx \implies u = x + vx = x(1 + v) \implies x = \frac{u}{1 + v},\quad y = \frac{uv}{1 + v}, \qquad (x,y > 0 \iff u > 0,\ v > 0)`,
          why: R`Yoğunluk formülü $f_{U,V}(u,v)$’nin yalnızca $(u,v)$ değişkenleriyle yazılması gerektiğinden önce $x$ ve $y$’yi $(u,v)$ cinsinden çözeriz. $x > 0$ ve $y > 0$ iken toplam $u > 0$ ve oran $v > 0$’dır; tersine her $u > 0, v > 0$ pozitif $(x,y)$ ürettiğinden destek birinci çeyrek $(0,\infty) \times (0,\infty)$ olarak korunur.`,
          rule: R`İki değişkenli rastgele değişken dönüşümünde **önce ters haritayı $(x(u,v), y(u,v))$ ve yeni destek kümesini** kesinleştir.`,
          pitfall: R`$v = y/x$ yerine $x/y$ sanmak $x$ ile $y$’yi yer değiştirir ve $y \le x$ olayını yanlışlıkla $v \ge 1$’e çevirir; ayrıca $u > 0,\ v > 0$ desteğini belirtmemek yoğunluk tanımını eksik bırakır.`
        },
        {
          title: R`2. Alan ölçeği $|J| = u / (1+v)^2$ değerini ters Jakobiyenle hızlıca bul`,
          math: R`\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} 1 & 1 \\ -\dfrac{y}{x^2} & \dfrac{1}{x} \end{vmatrix} = \frac{1}{x} + \frac{y}{x^2} = \frac{x + y}{x^2} = \frac{u}{\bigl(u/(1+v)\bigr)^2} = \frac{(1 + v)^2}{u} \implies |J| = \left|\frac{\partial(x,y)}{\partial(u,v)}\right| = \frac{u}{(1 + v)^2}`,
          why: R`Doğrudan $x(u,v), y(u,v)$ bölüm türevleriyle $2\times 2$ determinant almak yerine ters Jakobiyeni $(x,y)$ cinsinden tek satırda bulup $x = \frac{u}{1+v}$ yerleştirmek çok daha hızlı ve hatasızdır ($u > 0$ olduğundan $|J| > 0$). Doğrudan kontrol: $\det\begin{pmatrix}\frac{1}{1+v} & \frac{-u}{(1+v)^2} \\ \frac{v}{1+v} & \frac{u}{(1+v)^2}\end{pmatrix} = \frac{u(1+v)}{(1+v)^3} = \frac{u}{(1+v)^2}$.`,
          rule: R`İstatistik dönüşümlerinde $f_{U,V}(u,v) = f_{X,Y}\bigl(x(u,v), y(u,v)\bigr)\cdot\left|\frac{\partial(x,y)}{\partial(u,v)}\right|$ kuralında ters Jakobiyen $\frac{1}{|\partial(u,v)/\partial(x,y)|}$ sıkça bölüm türevi yükünü yarıya indirir.`,
          pitfall: R`$\frac{\partial(u,v)}{\partial(x,y)} = \frac{(1+v)^2}{u}$ ifadesini ters çevirmeden kullanmak $\frac{e^{-u}(1+v)^2}{u}$ üretir; bu ifade $u \to 0^+$ ve $v \to \infty$ uçlarında ıraksayarak anında alarm verir.`
        },
        {
          title: R`3. Ortak yoğunluk $f_{U,V}(u,v)$ formülünü kur ve bağımsızlık–normalizasyon sağlaması yap`,
          math: R`f_{U,V}(u,v) = e^{-u}\cdot\frac{u}{(1 + v)^2} = \underbrace{\bigl(u\,e^{-u}\bigr)}_{f_U(u)}\cdot\underbrace{\frac{1}{(1 + v)^2}}_{f_V(v)} \quad (u > 0,\ v > 0), \qquad \left(\int_0^\infty u e^{-u}\,du\right)\left(\int_0^\infty \frac{dv}{(1+v)^2}\right) = 1 \cdot 1 = 1`,
          why: R`$f_{U,V}(u,v)$ çarpımı hem $u$ ve $v$ fonksiyonlarının çarpımı olarak tamamen ayrılır hem de destek $(0,\infty)\times(0,\infty)$ bir kartezyen çarpım dikdörtgenidir. Bu, şaşırtıcı bir olasılık sonucunu ispatlar: **$U = X + Y \sim \mathrm{Gamma}(2, 1)$ toplamı ile $V = Y/X$ oranı birbirinden bağımsızdır!** Üstelik toplam integralin $1\cdot 1 = 1$ çıkması $|J|$ hesabımızı kesin olarak doğrular.`,
          rule: R`Yeni bir ortak yoğunluk $f_{U,V}$ bulduğunda $\iint f_{U,V}\,du\,dv = 1$ normalizasyon kontrolünü mutlaka yap; destek dikdörtgen ve $f_{U,V} = g(u)h(v)$ ise $U$ ile $V$ bağımsızdır.`,
          pitfall: R`$|J|$ çarpanını atlayıp $f_{U,V} = e^{-u}$ yazmak yalnızca normalizasyonu ($\infty \ne 1$) bozmakla kalmaz, $P(U \le 2, V \le 1)$ için $1 - e^{-2} \approx 0{,}865 > \frac{1}{2}$ gibi mantıksız bir sonuç verir (oysa $P(Y \le X) = \frac{1}{2}$’dir!).`
        },
        {
          title: R`4. $\{X + Y \le 2,\ Y \le X\}$ üçgen olayını $(0, 2] \times (0, 1]$ dikdörtgenine taşı`,
          math: R`\bigl\{(x,y) : x > 0,\ y > 0,\ x + y \le 2,\ y \le x\bigr\} \;\Longleftrightarrow\; \bigl\{(u,v) : 0 < u \le 2,\quad 0 < v \le 1\bigr\}`,
          why: R`$xy$-düzleminde bu olay köşeleri $(0,0), (2,0), (1,1)$ olan ve iki parçaya bölünmesi gereken bir üçgendir. $uv$-düzleminde ise $x + y \le 2$ doğrudan $u \le 2$, $y \le x$ ($x > 0$) ise doğrudan $v = \frac{y}{x} \le 1$ vererek tek bir dikdörtgene indirgenir.`,
          rule: R`Olay eşitsizliklerini doğrudan yeni değişkenlerin $(u, v)$ cinsinden oku; üçgensel olayın dikdörtgene dönüşmesi hem parça bölmeyi önler hem de ayrılabilirlik kazandırır.`
        },
        {
          title: R`5. Ayrılabilir integrallerle olasılığı hesapla ve simetri sağlaması yap`,
          math: R`\begin{aligned}
P(X + Y \le 2,\ Y \le X) &= \left(\int_0^2 u\,e^{-u}\,du\right)\left(\int_0^1 \frac{1}{(1 + v)^2}\,dv\right) \\
&= \Bigl[-(u + 1)e^{-u}\Bigr]_0^2 \cdot \left[-\frac{1}{1 + v}\right]_0^1 = \bigl(1 - 3e^{-2}\bigr)\cdot\left(-\frac{1}{2} + 1\right) = \frac{1 - 3e^{-2}}{2}
\end{aligned}`,
          why: R`İlk integral kısmi integrasyonla ($w = u,\ dz = e^{-u}\,du \implies \int u e^{-u}\,du = -(u+1)e^{-u}$) hesaplanıp $[0,2]$’de $1 - 3e^{-2} \approx 0{,}594$ verir; ikinci integral $P(V \le 1) = \frac{1}{2}$ verir. Simetri sağlaması: $X$ ve $Y$ aynı dağılımlı ve simetrik olduğundan $P(Y \le X) = \frac{1}{2}$’dir ve $U \perp V$ olduğundan aranan olasılık $\frac{1}{2}P(U \le 2) = \frac{1 - 3e^{-2}}{2} \approx 0{,}297 \in (0, \frac{1}{2})$ olarak kusursuz biçimde doğrulanır.`,
          rule: R`$\int u e^{-u}\,du = -(u + 1)e^{-u} + C$ kalıbını Gamma olasılıklarında hatırla ve olasılık sonucunun her zaman $[0, 1]$ (burada $[0, \frac{1}{2}]$) aralığında kaldığını denetle.`,
          pitfall: R`$\bigl[-(u+1)e^{-u}\bigr]_0^2$ değerlendirmesinde $u = 0$ alt sınırından gelen $-(-1) = +1$ terimini sıfır sanıp düşürmek sonucu negatif ($-\frac{3}{2}e^{-2}$) çıkarır!`
        }
      ],
      answerLatex: R`|J| = \frac{u}{(1 + v)^2}, \qquad f_{U,V}(u,v) = \frac{u\,e^{-u}}{(1 + v)^2}\;(u,v > 0), \qquad P(X + Y \le 2,\ Y \le X) = \frac{1 - 3e^{-2}}{2}`,
      takeaway: R`İki rastgele değişkeni $U = g(X,Y),\ V = h(X,Y)$ ile dönüştürdüğünde **Jakobiyen $|J|$ olasılık kütlesini koruyan zorunlu yoğunluk ölçeğidir**; $f_{U,V}$’yi bulur bulmaz $\iint f_{U,V}\,du\,dv = 1$ sağlamasını yap. Toplam ve oran ($U = X+Y,\ V = Y/X$) dönüşümü hem $U$ ile $V$’nin bağımsızlığını açığa çıkarır hem de eğik olayları ayrılabilir dikdörtgenlere dönüştürür.`,
      followUpCheck: {
        prompt: R`Aynı ortak yoğunluk $f_{U,V}(u,v) = \dfrac{u\,e^{-u}}{(1+v)^2}$ ($u > 0,\ v > 0$) kullanılarak $P(Y > 3X)$ olasılığı kaç bulunur?`,
        options: [
          R`$\dfrac{1}{3}$`,
          R`$\dfrac{1}{4}$`,
          R`$\dfrac{3}{4}$`,
          R`$e^{-3}$`
        ],
        correctIndex: 1,
        explanation: R`$x > 0$ iken $Y > 3X \iff V = \frac{Y}{X} > 3$ olayı yalnızca $V$’ye bağlıdır ($U \in (0,\infty)$ serbesttir). $U$ ve $V$ bağımsız ve $\int_0^\infty u e^{-u}\,du = 1$ olduğundan $P(V > 3) = \int_3^\infty \frac{dv}{(1+v)^2} = \left[-\frac{1}{1+v}\right]_3^\infty = 0 - \left(-\frac{1}{4}\right) = \frac{1}{4}$ bulunur! İlk seçenek paydadaki $+1$’i unutur ($\int_3^\infty v^{-2}\,dv = \frac{1}{3}$), üçüncü seçenek tümleyen $P(Y \le 3X) = \frac{3}{4}$’ü verir, son seçenek ise $V$’yi yanlışlıkla üstel dağılımlı sanır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 11. hafta'
    },

    {
      id: 'plr-15',
      moduleId: 'polar-jacobian',
      order: 15,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 0,
        sectionTitle: 'Kutupsal koordinatlarda alan elemanı: dA = r dr dθ'
      },
      title: R`Çeyrek Diskte $e^{-(x^2+y^2)}$: $r$ Çarpanının Yerine Koymayı Açması`,
      difficulty: 'kolay',
      estimatedMinutes: 5,
      prerequisiteConcept: R`$x^2 + y^2 = r^2$, $dA = r\,dr\,d\theta$ ve $u = r^2$ yerine koyması.`,
      conceptSummary: R`Kartezyende $\int e^{-x^2}\,dx$ elementer ilkele sahip değildir. Kutupsala geçince alan elemanındaki $r$ çarpanı, $e^{-r^2}$'nin türev kalıbını tamamlar ve integral tek satırda biter.`,
      prompt: R`$D = \{(x,y) : x^2 + y^2 \le 4,\ x \ge 0,\ y \ge 0\}$ çeyrek diski üzerinde aşağıdaki integrali hesaplayınız.`,
      promptLatex: R`\iint_D e^{-(x^2 + y^2)}\,dA, \qquad D = \left\{(x,y) : x^2 + y^2 \le 4,\ x \ge 0,\ y \ge 0\right\}`,
      strategyCheck: {
        prompt: R`Doğru kutupsal kurulum hangisidir?`,
        options: [
          R`$\int_0^{\pi}\int_0^2 e^{-r^2}\,r\,dr\,d\theta$`,
          R`$\int_0^{\pi/2}\int_0^2 e^{-r^2}\,dr\,d\theta$`,
          R`$\int_0^{\pi/2}\int_0^2 e^{-r^2}\,r\,dr\,d\theta$`,
          R`$\int_0^{\pi/2}\int_0^4 e^{-r^2}\,r\,dr\,d\theta$`
        ],
        correctIndex: 2,
        explanation: R`$x, y \ge 0$ birinci bölge, yani $0 \le \theta \le \frac{\pi}{2}$; $r^2 \le 4$ ise $0 \le r \le 2$. Alan elemanı $r\,dr\,d\theta$'dır. İlk seçenek üst yarı düzlemi alır, ikincisi $r$ çarpanını unutur, sonuncusu $r^2 = 4$ yerine $r = 4$ yazar.`
      },
      steps: [
        {
          title: '1. Bölgeyi kutupsal sınırlarla yaz',
          math: R`0 \le r \le 2, \qquad 0 \le \theta \le \frac{\pi}{2}`,
          why: R`Orijin merkezli $2$ yarıçaplı diskin birinci bölgedeki parçası kutupsalda sabit sınırlı bir dikdörtgendir.`,
          rule: R`Orijin merkezli disk parçalarında $r$ ve $\theta$ sınırları sabit sayılardır.`,
          pitfall: R`$x^2 + y^2 \le 4$ koşulundan $r \le 4$ yazmak (karekök almayı unutmak) çok yaygın bir hatadır.`
        },
        {
          title: R`2. İntegrandı ve $dA$'yı dönüştür`,
          math: R`\iint_D e^{-(x^2+y^2)}\,dA = \int_0^{\pi/2}\int_0^2 e^{-r^2}\,r\,dr\,d\theta`,
          why: R`$x^2 + y^2 = r^2$ ve $dA = r\,dr\,d\theta$. Ek $r$ çarpanı, $\frac{d}{dr}e^{-r^2} = -2r\,e^{-r^2}$ türevinin tam ihtiyaç duyduğu çarpandır.`,
          rule: R`Kutupsala geçişte $dA = r\,dr\,d\theta$ yazmak zorunludur; $r$ hem geometriden gelir hem de çoğu zaman yerine koymayı mümkün kılar.`,
          pitfall: R`$r$ çarpanı unutulursa $\int_0^2 e^{-r^2}\,dr$ kalır ve bu integralin elementer ilkeli yoktur; bu bir uyarı işaretidir.`
        },
        {
          title: R`3. $r$-integralini $u = r^2$ ile al`,
          math: R`\int_0^2 e^{-r^2}\,r\,dr = \left[-\frac{1}{2}e^{-r^2}\right]_0^2 = \frac{1}{2}\left(1 - e^{-4}\right)`,
          why: R`$u = r^2$, $du = 2r\,dr$ dersek integral $\frac{1}{2}\int_0^4 e^{-u}\,du$ olur.`,
          rule: R`$\int e^{-r^2}\,r\,dr = -\frac{1}{2}e^{-r^2} + C$.`
        },
        {
          title: R`4. $\theta$-integrali ile çarp`,
          math: R`\iint_D e^{-(x^2+y^2)}\,dA = \frac{\pi}{2}\cdot\frac{1}{2}\left(1 - e^{-4}\right) = \frac{\pi\left(1 - e^{-4}\right)}{4}`,
          why: R`Sınırlar sabit ve integrand $\theta$'ya bağlı olmadığından $\theta$-integrali sadece açı genişliği $\frac{\pi}{2}$ ile çarpar.`,
          rule: R`Sabit sınırlı ve ayrılabilir kutupsal integralde $\theta$-katkısı açı aralığının uzunluğudur.`,
          pitfall: R`Tam disk için geçerli $2\pi$ çarpanını kullanmak sonucu $4$ kat büyütür.`
        }
      ],
      answerLatex: R`\iint_D e^{-(x^2 + y^2)}\,dA = \frac{\pi\left(1 - e^{-4}\right)}{4}`,
      takeaway: R`İntegrandda $x^2 + y^2$ ve bölgede çember gördüğünde kutupsala geç; $dA = r\,dr\,d\theta$'daki $r$, $e^{-r^2}$ gibi ifadelerin kilidini açar.`,
      followUpCheck: {
        prompt: R`Birim disk ($x^2 + y^2 \le 1$) üzerinde $\iint (x^2 + y^2)\,dA$ kaçtır?`,
        options: [
          R`$\dfrac{\pi}{4}$`,
          R`$\dfrac{\pi}{2}$`,
          R`$\pi$`,
          R`$2\pi$`
        ],
        correctIndex: 1,
        explanation: R`$\int_0^{2\pi}\int_0^1 r^2\cdot r\,dr\,d\theta = 2\pi\cdot\frac{1}{4} = \frac{\pi}{2}$. $\frac{2\pi}{3}$ gibi sonuçlar $r$ çarpanı unutulunca çıkar; $\pi$ ise integrandı $1$ alıp alanı hesaplamaktır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    },

    {
      id: 'plr-16',
      moduleId: 'polar-jacobian',
      order: 16,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 1,
        sectionTitle: 'Genel kutupsal bölgeler ve eksen dışı çemberler'
      },
      relatedSections: [0],
      title: R`Kaydırılmış Çemberde ($r \le 2\cos\theta$) $x$'in İntegrali ve Ağırlık Merkezi Sağlaması`,
      difficulty: 'kolay',
      estimatedMinutes: 6,
      prerequisiteConcept: R`Tam kareye tamamlama, $r = 2a\cos\theta$ çemberleri ve $\int \cos^4\theta\,d\theta$.`,
      conceptSummary: R`Merkezi orijinde olmayan bir çember kutupsalda $r = 2\cos\theta$ biçiminde değişken bir üst sınır verir. Bu derste $\theta$ aralığını doğru seçecek ve sonucu bölgenin ağırlık merkezi bilgisiyle saniyeler içinde doğrulayacaksın.`,
      prompt: R`$D = \{(x,y) : x^2 + y^2 \le 2x\}$ diski üzerinde aşağıdaki integrali kutupsal koordinatlarla hesaplayınız.`,
      promptLatex: R`\iint_D x\,dA, \qquad D = \left\{(x,y) : x^2 + y^2 \le 2x\right\}`,
      strategyCheck: {
        prompt: R`$D$ bölgesinin kutupsal sınırları hangisidir?`,
        options: [
          R`$-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$, $0 \le r \le 2\cos\theta$`,
          R`$0 \le \theta \le 2\pi$, $0 \le r \le 2\cos\theta$`,
          R`$0 \le \theta \le \pi$, $0 \le r \le 2\cos\theta$`,
          R`$-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$, $0 \le r \le 2$`
        ],
        correctIndex: 0,
        explanation: R`$r^2 \le 2r\cos\theta \implies r \le 2\cos\theta$; $r \ge 0$ olabilmesi için $\cos\theta \ge 0$, yani $\theta \in [-\frac{\pi}{2}, \frac{\pi}{2}]$. $[0, 2\pi]$ aralığı çemberi iki kez tarar ve negatif $r$ verir; $[0,\pi]$ yarım çemberi atlar; sabit $r \le 2$ ise orijin merkezli büyük diski tarar.`
      },
      steps: [
        {
          title: '1. Çemberi tanı ve kutupsala çevir',
          math: R`x^2 + y^2 \le 2x \iff (x - 1)^2 + y^2 \le 1; \qquad r^2 \le 2r\cos\theta \implies 0 \le r \le 2\cos\theta`,
          why: R`Tam kareye tamamlayınca merkezi $(1,0)$, yarıçapı $1$ olan diski görürüz. Orijinden geçtiği için kutupsalda $r = 2\cos\theta$ olur.`,
          rule: R`$x^2 + y^2 = 2ax \iff r = 2a\cos\theta$ ve $x^2 + y^2 = 2ay \iff r = 2a\sin\theta$.`,
          pitfall: R`$r^2 \le 2r\cos\theta$ eşitsizliğinden $r \le 2\cos\theta$'ya geçerken $r = 0$ durumunu kaybetmekten korkup bölgeyi bölmek gerekmez; $r \ge 0$ için bölme güvenlidir.`
        },
        {
          title: R`2. $\theta$ aralığını seç`,
          math: R`2\cos\theta \ge 0 \iff -\frac{\pi}{2} \le \theta \le \frac{\pi}{2}`,
          why: R`Çember tamamen $x \ge 0$ yarı düzlemindedir; orijinden çıkan ışınlar ancak bu açılarda çembere ulaşır.`,
          rule: R`Değişken sınır $r = g(\theta)$ olduğunda $\theta$ aralığı $g(\theta) \ge 0$ koşulundan bulunur.`,
          pitfall: R`$0 \le \theta \le 2\pi$ almak $\cos\theta < 0$ olan açılarda negatif yarıçap üretir; integral bu durumda yanlış sonuç verir.`
        },
        {
          title: '3. İntegrali kur ve hesapla',
          math: R`\int_{-\pi/2}^{\pi/2}\int_0^{2\cos\theta} r\cos\theta\cdot r\,dr\,d\theta = \int_{-\pi/2}^{\pi/2} \cos\theta\cdot\frac{8\cos^3\theta}{3}\,d\theta = \frac{8}{3}\int_{-\pi/2}^{\pi/2}\cos^4\theta\,d\theta = \frac{8}{3}\cdot\frac{3\pi}{8} = \pi`,
          why: R`$x = r\cos\theta$ ve $dA = r\,dr\,d\theta$ ile içte $r^2\cos\theta$ kalır. $\int_{-\pi/2}^{\pi/2}\cos^4\theta\,d\theta = \frac{3\pi}{8}$ (yarım açı formülüyle).`,
          rule: R`$\cos^4\theta = \frac{3}{8} + \frac{1}{2}\cos 2\theta + \frac{1}{8}\cos 4\theta$.`
        },
        {
          title: '4. Ağırlık merkezi ile sağla',
          math: R`\iint_D x\,dA = \bar{x}\cdot A(D) = 1\cdot\pi = \pi`,
          why: R`Simetrik diskin ağırlık merkezi kendi merkezi $(1,0)$'dır; alanı $\pi\cdot 1^2 = \pi$'dir. $\iint x\,dA = \bar{x}\,A$ tanımından sonuç hemen doğrulanır.`,
          rule: R`$\bar{x} = \frac{1}{A}\iint_D x\,dA$; simetrik bölgelerde bu, sonucu kontrol etmenin en hızlı yoludur.`,
          pitfall: R`Merkez orijinde değilken $\iint x\,dA = 0$ beklemek; simetri ancak bölge $y$-eksenine göre simetrikse sıfır verir.`
        }
      ],
      answerLatex: R`\iint_D x\,dA = \pi`,
      takeaway: R`Kaydırılmış çemberlerde önce tam kareye tamamla, sonra $r = 2a\cos\theta$ veya $r = 2a\sin\theta$ yaz ve $\theta$ aralığını $r \ge 0$ koşulundan seç.`,
      followUpCheck: {
        prompt: R`$x^2 + y^2 \le 2y$ diskinin kutupsal sınırları hangisidir?`,
        options: [
          R`$-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$, $0 \le r \le 2\sin\theta$`,
          R`$0 \le \theta \le 2\pi$, $0 \le r \le 2\sin\theta$`,
          R`$0 \le \theta \le \pi$, $0 \le r \le 2$`,
          R`$0 \le \theta \le \pi$, $0 \le r \le 2\sin\theta$`
        ],
        correctIndex: 3,
        explanation: R`$r \le 2\sin\theta$ ve $\sin\theta \ge 0 \iff 0 \le \theta \le \pi$. Disk üst yarı düzlemde, merkezi $(0,1)$'dir. İlk seçenek $\cos$ ile $\sin$ durumunu karıştırır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    },

    {
      id: 'plr-17',
      moduleId: 'polar-jacobian',
      order: 17,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 2,
        sectionTitle: 'Kutupsal dönüşümle hacim ve Gauss olasılık integrali'
      },
      title: R`Küreden Silindirle Delinen Çekirdek: Simetrik Hacim`,
      difficulty: 'orta',
      estimatedMinutes: 7,
      prerequisiteConcept: R`İki yüzey arası hacim, $z = \pm\sqrt{4 - r^2}$ küre yarıları ve $u = 4 - r^2$ yerine koyması.`,
      conceptSummary: R`Bir küre, eksenine oturan bir silindirle delindiğinde silindirin içinde kalan "çekirdek" parçasının hacmi, üst ve alt küre yarıları arasındaki yükseklikle hesaplanır. Simetri sayesinde üst yarıyı bulup ikiyle çarpmak yeterlidir.`,
      prompt: R`$x^2 + y^2 + z^2 = 4$ küresinin içinde ve $x^2 + y^2 = 1$ silindirinin içinde kalan cismin hacmini kutupsal iki katlı integral ile hesaplayınız.`,
      promptLatex: R`V = \iint_{x^2 + y^2 \le 1} \Bigl(\sqrt{4 - x^2 - y^2} - \bigl(-\sqrt{4 - x^2 - y^2}\bigr)\Bigr)\,dA`,
      strategyCheck: {
        prompt: R`Hacim integralinin doğru kutupsal kurulumu hangisidir?`,
        options: [
          R`$\int_0^{2\pi}\int_0^2 2\sqrt{4 - r^2}\,r\,dr\,d\theta$`,
          R`$\int_0^{2\pi}\int_0^1 \sqrt{4 - r^2}\,r\,dr\,d\theta$`,
          R`$\int_0^{2\pi}\int_1^2 2\sqrt{4 - r^2}\,r\,dr\,d\theta$`,
          R`$\int_0^{2\pi}\int_0^1 2\sqrt{4 - r^2}\,r\,dr\,d\theta$`
        ],
        correctIndex: 3,
        explanation: R`Gölge silindirin tabanı ($r \le 1$), yükseklik üst küre yarısı eksi alt küre yarısı $= 2\sqrt{4 - r^2}$. İlk seçenek tüm küreyi, üçüncüsü silindirin **dışında** kalan kısmı (peçete halkası), ikincisi yalnızca üst yarıyı hesaplar.`
      },
      steps: [
        {
          title: '1. Gölgeyi ve yüksekliği belirle',
          math: R`D:\ 0 \le r \le 1,\ 0 \le \theta \le 2\pi; \qquad h(r) = \sqrt{4 - r^2} - \left(-\sqrt{4 - r^2}\right) = 2\sqrt{4 - r^2}`,
          why: R`Silindirin içindeki her dikey sütun küreyi altta ve üstte keser. Silindir yarıçapı $1 < 2$ olduğundan sütunlar kürenin her iki yarısına da ulaşır.`,
          rule: R`$V = \iint_D (z_{\text{üst}} - z_{\text{alt}})\,dA$; gölge burada silindirin tabanıdır.`,
          pitfall: R`Yalnızca üst yarıyı ($\sqrt{4 - r^2}$) alıp ikiyle çarpmayı unutmak hacmi yarıya düşürür.`
        },
        {
          title: '2. Kutupsal integrali kur',
          math: R`V = \int_0^{2\pi}\int_0^1 2\sqrt{4 - r^2}\,r\,dr\,d\theta = 4\pi\int_0^1 \sqrt{4 - r^2}\,r\,dr`,
          why: R`İntegrand $\theta$'ya bağlı olmadığından $\theta$-integrali $2\pi$ verir; $2\cdot 2\pi = 4\pi$.`,
          rule: R`$dA = r\,dr\,d\theta$ unutulmaz; buradaki $r$, $u = 4 - r^2$ yerine koyması için gereklidir.`
        },
        {
          title: R`3. $u = 4 - r^2$ ile hesapla`,
          math: R`\int_0^1 \sqrt{4 - r^2}\,r\,dr = \left[-\frac{1}{3}\left(4 - r^2\right)^{3/2}\right]_0^1 = \frac{1}{3}\left(8 - 3\sqrt{3}\right)`,
          why: R`$du = -2r\,dr$; $r = 0 \to u = 4$, $r = 1 \to u = 3$. $4^{3/2} = 8$ ve $3^{3/2} = 3\sqrt{3}$.`,
          rule: R`$\int \sqrt{a^2 - r^2}\,r\,dr = -\frac{1}{3}(a^2 - r^2)^{3/2} + C$.`,
          pitfall: R`$3^{3/2}$ değerini $\sqrt{3}$ veya $9$ sanmak; doğrusu $3\sqrt{3} \approx 5{,}196$'dır.`
        },
        {
          title: '4. Sonucu topla ve kontrol et',
          math: R`V = 4\pi\cdot\frac{8 - 3\sqrt{3}}{3} = \frac{4\pi}{3}\left(8 - 3\sqrt{3}\right) \approx 11{,}74 < \frac{32\pi}{3} \approx 33{,}51`,
          why: R`Çekirdek kürenin bir parçasıdır; hacmi kürenin hacminden küçük, yarıçapı $1$ ve yüksekliği $4$ olan silindirin hacminden ($4\pi \approx 12{,}57$) de küçük olmalıdır.`,
          rule: R`Parça hacmi, onu içeren basit cisimlerin hacimleriyle sınırlanarak kontrol edilir.`,
          pitfall: R`Sonuç silindir hacmi $4\pi$'den büyük çıkarsa yükseklikte ya da sınırda hata vardır.`
        }
      ],
      answerLatex: R`V = \frac{4\pi}{3}\left(8 - 3\sqrt{3}\right)`,
      takeaway: R`Küre–silindir sorularında önce "hangi parça?" sorusunu cevapla: silindirin içi mi (çekirdek) dışı mı (peçete halkası)? Gölgeyi buna göre seç, yüksekliği üst–alt farkı olarak yaz.`,
      followUpCheck: {
        prompt: R`Kutupsal fikirle hesaplanan $\int_0^\infty e^{-x^2}\,dx$ integralinin değeri nedir?`,
        options: [
          R`$\sqrt{\pi}$`,
          R`$\dfrac{\pi}{2}$`,
          R`$\dfrac{\sqrt{\pi}}{2}$`,
          R`$\sqrt{2\pi}$`
        ],
        correctIndex: 2,
        explanation: R`$\left(\int_{-\infty}^{\infty} e^{-x^2}\,dx\right)^2 = \int_0^{2\pi}\int_0^\infty e^{-r^2}r\,dr\,d\theta = \pi$ olduğundan tüm doğru üzerindeki integral $\sqrt{\pi}$'dir. Fonksiyon çift olduğu için yarısı $\frac{\sqrt{\pi}}{2}$'dir. $\sqrt{2\pi}$ ise $e^{-x^2/2}$ için geçerlidir.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    },

    {
      id: 'plr-18',
      moduleId: 'polar-jacobian',
      order: 18,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 3,
        sectionTitle: 'İki katlı integralde genel değişken dönüşümü'
      },
      relatedSections: [4],
      title: R`Üçgende $e^{(x - y)/(x + y)}$: Toplam–Fark Dönüşümü ve Değişken Sınır`,
      difficulty: 'orta',
      estimatedMinutes: 9,
      prerequisiteConcept: R`Doğrusal dönüşüm, Jakobiyen ve bölgenin köşe/kenar eşlemesi.`,
      conceptSummary: R`İntegrandın üssü $\frac{x - y}{x + y}$ olduğunda $u = x - y$, $v = x + y$ seçimi integrandı $e^{u/v}$'ye indirger. Üçgenin kenarlarını eşleyince $uv$-düzleminde $-v \le u \le v$ biçiminde **değişken** sınırlı bir üçgen elde edilir.`,
      prompt: R`$T$, $x = 0$, $y = 0$ ve $x + y = 1$ doğrularıyla sınırlanan üçgen olmak üzere aşağıdaki integrali $u = x - y$, $v = x + y$ dönüşümüyle hesaplayınız.`,
      promptLatex: R`\iint_T e^{\frac{x - y}{x + y}}\,dA, \qquad T:\ x \ge 0,\ y \ge 0,\ x + y \le 1`,
      strategyCheck: {
        prompt: R`$u = x - y$, $v = x + y$ dönüşümünde $T$ bölgesinin görüntüsü hangisidir?`,
        options: [
          R`$0 \le v \le 1,\quad 0 \le u \le v$`,
          R`$-1 \le u \le 1,\quad 0 \le v \le 1$`,
          R`$0 \le u \le 1,\quad -u \le v \le u$`,
          R`$0 \le v \le 1,\quad -v \le u \le v$`
        ],
        correctIndex: 3,
        explanation: R`$x = \frac{u + v}{2} \ge 0 \iff u \ge -v$; $y = \frac{v - u}{2} \ge 0 \iff u \le v$; $x + y = v \le 1$. Böylece $0 \le v \le 1$, $-v \le u \le v$. İkinci seçenek kare çizer (üçgenin dışına taşar), ilki $y = 0$ kenarını unutur, üçüncüsü $u$ ile $v$'nin rolünü karıştırır.`
      },
      steps: [
        {
          title: R`1. Ters dönüşümü ve Jakobiyeni bul`,
          math: R`x = \frac{u + v}{2},\quad y = \frac{v - u}{2}, \qquad \frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} \frac{1}{2} & \frac{1}{2} \\ -\frac{1}{2} & \frac{1}{2} \end{vmatrix} = \frac{1}{2}`,
          why: R`Kenar koşullarını ($x \ge 0$, $y \ge 0$) $u, v$ cinsinden yazmak için ters dönüşüm gerekir; Jakobiyen de aynı hesaptan gelir.`,
          rule: R`$dA = \left|\frac{\partial(x,y)}{\partial(u,v)}\right| du\,dv = \frac{1}{2}\,du\,dv$.`,
          pitfall: R`$\frac{\partial(u,v)}{\partial(x,y)} = 2$'yi doğrudan $|J|$ olarak kullanmak sonucu $4$ kat büyütür.`
        },
        {
          title: '2. Üçgenin kenarlarını eşle',
          math: R`x = 0 \to u = -v,\qquad y = 0 \to u = v,\qquad x + y = 1 \to v = 1 \implies T' = \{0 \le v \le 1,\ -v \le u \le v\}`,
          why: R`Üç kenar $uv$-düzleminde üç doğruya gider; köşeler $(0,0)\to(0,0)$, $(1,0)\to(1,1)$, $(0,1)\to(-1,1)$ olur.`,
          rule: R`Doğrusal dönüşüm doğruları doğrulara, üçgeni üçgene götürür; kenarları tek tek eşle.`,
          pitfall: R`$u$ için sabit sınır $[-1, 1]$ yazmak $T'$ üçgenini kareye büyütür ve integrali yanlış yapar.`
        },
        {
          title: R`3. Önce $u$'ya göre integre et`,
          math: R`\iint_T e^{\frac{x-y}{x+y}}\,dA = \frac{1}{2}\int_0^1\int_{-v}^{v} e^{u/v}\,du\,dv = \frac{1}{2}\int_0^1 \Bigl[v\,e^{u/v}\Bigr]_{u=-v}^{u=v} dv = \frac{1}{2}\int_0^1 v\left(e - e^{-1}\right)dv`,
          why: R`$v$ sabitken $\int e^{u/v}\,du = v\,e^{u/v}$. Sınırlar $u = \pm v$ olduğundan üs $\pm 1$ olur ve $v$'den bağımsız sabitler kalır.`,
          rule: R`Sıra seçimi önemlidir: $e^{u/v}$'yi önce $v$'ye göre integre etmek elementer değildir, önce $u$'ya göre almak kolaydır.`
        },
        {
          title: '4. Son integral',
          math: R`\frac{e - e^{-1}}{2}\int_0^1 v\,dv = \frac{e - e^{-1}}{4} \approx 0{,}588`,
          why: R`$\int_0^1 v\,dv = \frac{1}{2}$. Sonuç pozitif ve üçgen alanı $\frac{1}{2}$ ile integrandın $[e^{-1}, e]$ aralığındaki değerleri arasında makul bir değerdir.`,
          rule: R`$e - e^{-1} = 2\sinh 1$; yani sonuç $\frac{\sinh 1}{2}$ olarak da yazılabilir.`,
          pitfall: R`Orijinde integrand tanımsız görünse de $|u/v| \le 1$ olduğundan sınırlıdır; bu yüzden integral yakınsaktır, ayrıca bir limit gerekmez.`
        }
      ],
      answerLatex: R`\iint_T e^{\frac{x - y}{x + y}}\,dA = \frac{e - e^{-1}}{4}`,
      takeaway: R`İntegrandda tekrar eden kombinasyonları ($x - y$, $x + y$) yeni değişken yap; bölgeyi kenar kenar eşle ve integrandı en kolay hâle getiren sırayı seç.`,
      followUpCheck: {
        prompt: R`$u = x + y$, $v = x - y$ dönüşümü için $\left|\frac{\partial(x,y)}{\partial(u,v)}\right|$ kaçtır?`,
        options: [
          R`$2$`,
          R`$-\dfrac{1}{2}$`,
          R`$\dfrac{1}{2}$`,
          R`$1$`
        ],
        correctIndex: 2,
        explanation: R`$\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} 1 & 1 \\ 1 & -1 \end{vmatrix} = -2$, tersi $-\frac{1}{2}$, mutlak değeri $\frac{1}{2}$. $2$ seçeneği tersini almayı, $-\frac{1}{2}$ mutlak değeri unutur.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 11. hafta'
    },

    {
      id: 'plr-19',
      moduleId: 'polar-jacobian',
      order: 19,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 4,
        sectionTitle: 'Doğrusal, eliptik ve hiperbolik dönüşümler'
      },
      title: R`Elips Üzerinde $x^2$ İntegrali: Eliptik Kutupsal Dönüşüm ($|J| = abr$)`,
      difficulty: 'orta',
      estimatedMinutes: 7,
      prerequisiteConcept: R`$x = ar\cos\theta$, $y = br\sin\theta$ dönüşümü, Jakobiyen ve $\int_0^{2\pi}\cos^2\theta\,d\theta = \pi$.`,
      conceptSummary: R`Elips sınırlarını kutupsalda yazmak karmaşıktır. Eliptik kutupsal dönüşüm elipsi birim diske ($0 \le r \le 1$) çevirir; bedeli ise Jakobiyenin $abr$ olmasıdır.`,
      prompt: R`$E = \left\{(x,y) : \frac{x^2}{4} + \frac{y^2}{9} \le 1\right\}$ elipsi üzerinde aşağıdaki integrali hesaplayınız.`,
      promptLatex: R`\iint_E x^2\,dA, \qquad E = \left\{(x,y) : \frac{x^2}{4} + \frac{y^2}{9} \le 1\right\}`,
      strategyCheck: {
        prompt: R`$x = 2r\cos\theta$, $y = 3r\sin\theta$ dönüşümünde $E$ ve $dA$ neye dönüşür?`,
        options: [
          R`$0 \le r \le 1$, $0 \le \theta \le 2\pi$, $dA = r\,dr\,d\theta$`,
          R`$0 \le r \le 1$, $0 \le \theta \le 2\pi$, $dA = 6r\,dr\,d\theta$`,
          R`$0 \le r \le 6$, $0 \le \theta \le 2\pi$, $dA = r\,dr\,d\theta$`,
          R`$0 \le r \le 1$, $0 \le \theta \le 2\pi$, $dA = 6\,dr\,d\theta$`
        ],
        correctIndex: 1,
        explanation: R`$\frac{x^2}{4} + \frac{y^2}{9} = r^2 \le 1$ olduğundan $0 \le r \le 1$. Jakobiyen $\begin{vmatrix} 2\cos\theta & -2r\sin\theta \\ 3\sin\theta & 3r\cos\theta \end{vmatrix} = 6r$. İlk seçenek $ab = 6$ çarpanını, son seçenek $r$ çarpanını unutur; üçüncüsü elipsi birim diske indirgeyemez.`
      },
      steps: [
        {
          title: '1. Dönüşümü seç ve bölgeyi birim diske indir',
          math: R`x = 2r\cos\theta,\quad y = 3r\sin\theta \implies \frac{x^2}{4} + \frac{y^2}{9} = r^2 \le 1`,
          why: R`Yarı eksenler $a = 2$, $b = 3$. Bu ölçekleme elipsi birim çembere götürür; sınırlar $0 \le r \le 1$, $0 \le \theta \le 2\pi$ olur.`,
          rule: R`$\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$ için $x = ar\cos\theta$, $y = br\sin\theta$ kullan.`,
          pitfall: R`$a$ ve $b$'yi karıştırıp $x = 3r\cos\theta$ yazmak bölgeyi yanlış elipse götürür.`
        },
        {
          title: '2. Jakobiyeni hesapla',
          math: R`\frac{\partial(x,y)}{\partial(r,\theta)} = \begin{vmatrix} 2\cos\theta & -2r\sin\theta \\ 3\sin\theta & 3r\cos\theta \end{vmatrix} = 6r\cos^2\theta + 6r\sin^2\theta = 6r`,
          why: R`Sıradan kutupsal Jakobiyen $r$'dir; eksenleri $a$ ve $b$ ile ölçeklemek alanı $ab$ kat büyütür.`,
          rule: R`Eliptik kutupsal dönüşümde $|J| = abr$.`,
          pitfall: R`Alışkanlıkla $dA = r\,dr\,d\theta$ yazmak sonucu $6$ kat küçük çıkarır.`
        },
        {
          title: '3. İntegrali kur ve ayır',
          math: R`\iint_E x^2\,dA = \int_0^{2\pi}\int_0^1 4r^2\cos^2\theta\cdot 6r\,dr\,d\theta = 24\left(\int_0^1 r^3\,dr\right)\left(\int_0^{2\pi}\cos^2\theta\,d\theta\right)`,
          why: R`$x^2 = 4r^2\cos^2\theta$; sınırlar sabit ve integrand $r$ ile $\theta$ çarpanlarına ayrıldığı için iki ayrı integral olarak yazılabilir.`,
          rule: R`Sabit sınırlı, $g(r)h(\theta)$ biçimli integrallerde iki tek katlı integralin çarpımını al.`
        },
        {
          title: '4. Hesapla',
          math: R`24\cdot\frac{1}{4}\cdot\pi = 6\pi`,
          why: R`$\int_0^1 r^3\,dr = \frac{1}{4}$ ve $\int_0^{2\pi}\cos^2\theta\,d\theta = \pi$.`,
          rule: R`$\int_0^{2\pi}\cos^2\theta\,d\theta = \int_0^{2\pi}\sin^2\theta\,d\theta = \pi$.`,
          pitfall: R`$\int_0^{2\pi}\cos^2\theta\,d\theta$'yı $2\pi$ ya da $0$ almak; ortalama değer $\frac{1}{2}$ olduğundan sonuç $\pi$'dir.`
        }
      ],
      answerLatex: R`\iint_E x^2\,dA = 6\pi`,
      takeaway: R`Elips gördüğünde $x = ar\cos\theta$, $y = br\sin\theta$ yaz; bölge birim disk olur ve $dA = ab\,r\,dr\,d\theta$.`,
      followUpCheck: {
        prompt: R`$\frac{x^2}{25} + \frac{y^2}{4} \le 1$ elipsinin alanı kaçtır?`,
        options: [
          R`$10\pi$`,
          R`$100\pi$`,
          R`$7\pi$`,
          R`$\dfrac{29\pi}{2}$`
        ],
        correctIndex: 0,
        explanation: R`$a = 5$, $b = 2$: $A = \int_0^{2\pi}\int_0^1 10r\,dr\,d\theta = 10\cdot\frac{1}{2}\cdot 2\pi = 10\pi = \pi ab$. $100\pi$ seçeneği $a^2 b^2$, $7\pi$ ise $a + b$ kullanır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 11. hafta'
    },

    {
      id: 'plr-20',
      moduleId: 'polar-jacobian',
      order: 20,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 1,
        sectionTitle: 'Genel kutupsal bölgeler ve eksen dışı çemberler'
      },
      relatedSections: [0],
      title: R`İki Çember Arasında Ay Biçimli Alan: $r = 2\sin\theta$ İçi, $r = 1$ Dışı`,
      difficulty: 'zor',
      estimatedMinutes: 10,
      prerequisiteConcept: R`Kutupsal eğrilerin kesişimi, $A = \iint_D r\,dr\,d\theta$ ve $\sin^2\theta = \frac{1 - \cos 2\theta}{2}$.`,
      conceptSummary: R`İki kutupsal eğri arasındaki alanda $\theta$ aralığı kesişim açılarından gelir; $r$ ise iç eğriden dış eğriye gider. Bu derste ay biçimli bölgeyi doğru açılarla kuracak ve yarım açı formülüyle hesaplayacaksın.`,
      prompt: R`$r = 2\sin\theta$ çemberinin içinde ve $r = 1$ çemberinin dışında kalan bölgenin alanını iki katlı integral ile bulunuz.`,
      promptLatex: R`A = \iint_D dA, \qquad D = \left\{(r,\theta) : 1 \le r \le 2\sin\theta\right\}`,
      strategyCheck: {
        prompt: R`Alan integralinin doğru kurulumu hangisidir?`,
        options: [
          R`$\int_0^{\pi}\int_1^{2\sin\theta} r\,dr\,d\theta$`,
          R`$\int_{\pi/6}^{5\pi/6}\int_0^{2\sin\theta} r\,dr\,d\theta$`,
          R`$\int_{\pi/6}^{5\pi/6}\int_1^{2\sin\theta} r\,dr\,d\theta$`,
          R`$\int_{\pi/3}^{2\pi/3}\int_1^{2\sin\theta} r\,dr\,d\theta$`
        ],
        correctIndex: 2,
        explanation: R`Kesişim: $2\sin\theta = 1 \implies \theta = \frac{\pi}{6}, \frac{5\pi}{6}$. Bu açılar arasında $2\sin\theta \ge 1$, yani dış eğri $r = 2\sin\theta$. $[0,\pi]$ alınırsa $2\sin\theta < 1$ olan yerlerde negatif katkı gelir; alt sınırı $0$ almak $r = 1$ diskini çıkarmaz; $\frac{\pi}{3}$ ise $\cos\theta = \frac{1}{2}$ ile karıştırmaktır.`
      },
      steps: [
        {
          title: '1. Kesişim açılarını bul',
          math: R`2\sin\theta = 1 \implies \sin\theta = \frac{1}{2} \implies \theta = \frac{\pi}{6},\ \frac{5\pi}{6}`,
          why: R`Bölgenin açısal sınırları iki çemberin kesiştiği ışınlardır. Bu açılar arasında $2\sin\theta \ge 1$ olduğundan $r = 2\sin\theta$ dışarıdadır.`,
          rule: R`İki kutupsal eğri arasındaki bölgede $\theta$ sınırları $r_1(\theta) = r_2(\theta)$ denkleminden gelir.`,
          pitfall: R`$\sin\theta = \frac{1}{2}$'nin yalnızca $\frac{\pi}{6}$ çözümünü alıp ikinci çözüm $\frac{5\pi}{6}$'yı kaçırmak.`
        },
        {
          title: R`2. $r$-integrali`,
          math: R`A = \int_{\pi/6}^{5\pi/6}\int_1^{2\sin\theta} r\,dr\,d\theta = \int_{\pi/6}^{5\pi/6} \frac{4\sin^2\theta - 1}{2}\,d\theta`,
          why: R`Her ışın boyunca $r$, iç çember $r = 1$'den dış çember $r = 2\sin\theta$'ya gider; $\int r\,dr = \frac{r^2}{2}$.`,
          rule: R`Kutupsal alan: $A = \frac{1}{2}\int_\alpha^\beta \left(r_{\text{dış}}^2 - r_{\text{iç}}^2\right)d\theta$.`,
          pitfall: R`$\frac{1}{2}(r_{\text{dış}} - r_{\text{iç}})^2$ yazmak; doğrusu karelerin farkıdır, farkın karesi değil.`
        },
        {
          title: '3. Yarım açı formülüyle sadeleştir',
          math: R`\frac{4\sin^2\theta - 1}{2} = \frac{2(1 - \cos 2\theta) - 1}{2} = \frac{1}{2} - \cos 2\theta`,
          why: R`$\sin^2\theta = \frac{1 - \cos 2\theta}{2}$ ile integrand sabit ve kosinüs terimine ayrılır.`,
          rule: R`$\sin^2\theta = \frac{1 - \cos 2\theta}{2}$, $\cos^2\theta = \frac{1 + \cos 2\theta}{2}$.`
        },
        {
          title: '4. Hesapla',
          math: R`A = \left[\frac{\theta}{2} - \frac{\sin 2\theta}{2}\right]_{\pi/6}^{5\pi/6} = \frac{1}{2}\cdot\frac{2\pi}{3} - \frac{1}{2}\left(\sin\frac{5\pi}{3} - \sin\frac{\pi}{3}\right) = \frac{\pi}{3} + \frac{\sqrt{3}}{2}`,
          why: R`$\sin\frac{5\pi}{3} = -\frac{\sqrt{3}}{2}$, $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$; farkları $-\sqrt{3}$, eksiyle çarpılınca $+\frac{\sqrt{3}}{2}$ gelir. Sonuç $\approx 1{,}913$, büyük çemberin alanı $\pi$'den küçüktür.`,
          rule: R`Alan sonucu pozitif olmalı ve bölgeyi içeren en küçük bilinen şeklin alanını aşmamalıdır.`,
          pitfall: R`$\sin\frac{5\pi}{3}$'ü pozitif almak sonucu $\frac{\pi}{3} - \frac{\sqrt{3}}{2} \approx 0{,}18$ gibi çok küçük bir değere düşürür.`
        }
      ],
      answerLatex: R`A = \frac{\pi}{3} + \frac{\sqrt{3}}{2}`,
      takeaway: R`İki kutupsal eğri arasındaki alanda: kesişim açılarını bul, hangi eğrinin dışarıda olduğunu test et, $\frac{1}{2}\int (r_{\text{dış}}^2 - r_{\text{iç}}^2)\,d\theta$ yaz.`,
      followUpCheck: {
        prompt: R`$r = 1$ ve $r = 2\cos\theta$ çemberleri hangi açılarda kesişir?`,
        options: [
          R`$\theta = \pm\dfrac{\pi}{6}$`,
          R`$\theta = \dfrac{\pi}{3}$ ve $\dfrac{2\pi}{3}$`,
          R`$\theta = 0$ ve $\pi$`,
          R`$\theta = \pm\dfrac{\pi}{3}$`
        ],
        correctIndex: 3,
        explanation: R`$2\cos\theta = 1 \implies \cos\theta = \frac{1}{2} \implies \theta = \pm\frac{\pi}{3}$. $\pm\frac{\pi}{6}$ sinüs ile kosinüsü karıştırır; $\frac{2\pi}{3}$'te $\cos\theta < 0$ olduğundan $r = 2\cos\theta$ negatif olur.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    },

    {
      id: 'plr-21',
      moduleId: 'polar-jacobian',
      order: 21,
      sectionRef: {
        moduleId: 'polar-jacobian',
        sectionIndex: 2,
        sectionTitle: 'Kutupsal dönüşümle hacim ve Gauss olasılık integrali'
      },
      relatedSections: [0],
      title: R`İki Bağımsız Standart Normalde Disk Olasılığı ve Medyan Yarıçap`,
      difficulty: 'zor',
      estimatedMinutes: 10,
      prerequisiteConcept: R`Standart normal yoğunluk $\frac{1}{\sqrt{2\pi}}e^{-x^2/2}$, bağımsızlıkta ortak yoğunluk çarpımı ve kutupsal integral.`,
      conceptSummary: R`İki bağımsız standart normal değişkenin ortak yoğunluğu yalnızca $x^2 + y^2$'ye bağlıdır; bu yüzden orijin merkezli diskler için olasılık kutupsal koordinatlarda kapalı formda hesaplanır. Bu derste $P(X^2 + Y^2 \le R^2)$ formülünü çıkarıp bir eşik değeri bulacaksın.`,
      prompt: R`$X$ ve $Y$ bağımsız standart normal değişkenler olsun. (a) $P(X^2 + Y^2 \le 1)$ olasılığını, (b) $P(X^2 + Y^2 \le R^2) = \frac{1}{2}$ olacak şekildeki $R$ yarıçapını bulunuz.`,
      promptLatex: R`f_{X,Y}(x,y) = \frac{1}{2\pi}e^{-(x^2 + y^2)/2}, \qquad P\left(X^2 + Y^2 \le 1\right) = \;?, \qquad P\left(X^2 + Y^2 \le R^2\right) = \frac{1}{2} \implies R = \;?`,
      strategyCheck: {
        prompt: R`$P(X^2 + Y^2 \le R^2)$ için doğru kutupsal integral hangisidir?`,
        options: [
          R`$\int_0^{2\pi}\int_0^R \frac{1}{\sqrt{2\pi}}e^{-r^2/2}\,r\,dr\,d\theta$`,
          R`$\int_0^{2\pi}\int_0^R \frac{1}{2\pi}e^{-r^2/2}\,dr\,d\theta$`,
          R`$\int_0^{2\pi}\int_0^{R^2} \frac{1}{2\pi}e^{-r^2/2}\,r\,dr\,d\theta$`,
          R`$\int_0^{2\pi}\int_0^R \frac{1}{2\pi}e^{-r^2/2}\,r\,dr\,d\theta$`
        ],
        correctIndex: 3,
        explanation: R`Bağımsızlıktan $f_{X,Y} = \frac{1}{\sqrt{2\pi}}e^{-x^2/2}\cdot\frac{1}{\sqrt{2\pi}}e^{-y^2/2} = \frac{1}{2\pi}e^{-r^2/2}$; alan elemanı $r\,dr\,d\theta$, yarıçap $0$'dan $R$'ye. İlk seçenek katsayıyı tek değişkenli yoğunluktan alır, ikincisi $r$ çarpanını, üçüncüsü $r \le R$ yerine $r \le R^2$ yazar.`
      },
      steps: [
        {
          title: '1. Ortak yoğunluğu kutupsala çevir',
          math: R`f_{X,Y}(x,y) = \frac{1}{\sqrt{2\pi}}e^{-x^2/2}\cdot\frac{1}{\sqrt{2\pi}}e^{-y^2/2} = \frac{1}{2\pi}e^{-r^2/2}`,
          why: R`Bağımsız değişkenlerin ortak yoğunluğu marjinal yoğunlukların çarpımıdır; üsler toplanınca $-\frac{x^2 + y^2}{2} = -\frac{r^2}{2}$ olur.`,
          rule: R`Bağımsızlık: $f_{X,Y}(x,y) = f_X(x)f_Y(y)$.`,
          pitfall: R`Katsayıyı $\frac{1}{\sqrt{2\pi}}$ bırakmak (iki çarpanı birleştirmemek) toplam olasılığı $1$ yerine $\sqrt{2\pi}$ yapar.`
        },
        {
          title: R`2. Genel formül: $P(X^2 + Y^2 \le R^2)$`,
          math: R`\int_0^{2\pi}\int_0^R \frac{1}{2\pi}e^{-r^2/2}\,r\,dr\,d\theta = \Bigl[-e^{-r^2/2}\Bigr]_0^R = 1 - e^{-R^2/2}`,
          why: R`$\theta$-integrali $2\pi$ verir ve katsayıdaki $\frac{1}{2\pi}$ ile sadeleşir. $r$-integralinde $u = \frac{r^2}{2}$, $du = r\,dr$.`,
          rule: R`$R \to \infty$ için sonuç $1$'e gider; bu, yoğunluğun doğru normalize edildiğinin kontrolüdür.`,
          pitfall: R`$dA$'daki $r$ unutulursa $\int_0^R e^{-r^2/2}\,dr$ elementer değildir; bu, $r$'nin unutulduğunun işaretidir.`
        },
        {
          title: R`3. (a) $R = 1$ için olasılık`,
          math: R`P\left(X^2 + Y^2 \le 1\right) = 1 - e^{-1/2} \approx 1 - 0{,}6065 = 0{,}3935`,
          why: R`Genel formülde $R = 1$ koymak yeterlidir. Noktaların yaklaşık $\%39$'u birim diskin içine düşer.`,
          rule: R`Olasılık sonucu her zaman $[0, 1]$ aralığında olmalıdır.`
        },
        {
          title: R`4. (b) Medyan yarıçap: olasılığı $\frac{1}{2}$ yapan $R$`,
          math: R`1 - e^{-R^2/2} = \frac{1}{2} \implies e^{-R^2/2} = \frac{1}{2} \implies \frac{R^2}{2} = \ln 2 \implies R = \sqrt{2\ln 2} \approx 1{,}177`,
          why: R`Her iki tarafın doğal logaritmasını alıp $R > 0$ kökünü seçeriz. Bu, rastgele noktaların yarısını içeren diskin yarıçapıdır.`,
          rule: R`$e^{-a} = b \iff a = -\ln b$; $-\ln\frac{1}{2} = \ln 2$.`,
          pitfall: R`$R^2 = 2\ln 2$ sonucunda karekök almayı unutup $R = 2\ln 2 \approx 1{,}386$ yazmak.`
        }
      ],
      answerLatex: R`P\left(X^2 + Y^2 \le 1\right) = 1 - e^{-1/2}, \qquad R = \sqrt{2\ln 2}`,
      takeaway: R`Dairesel simetrik yoğunluklarda ($x^2 + y^2$'ye bağlı) disk olasılıkları kutupsal koordinatlarda kapalı formda çıkar: standart normal için $P(X^2 + Y^2 \le R^2) = 1 - e^{-R^2/2}$.`,
      followUpCheck: {
        prompt: R`Aynı $X, Y$ için $P(X > 0,\ Y > 0,\ X^2 + Y^2 \le 1)$ kaçtır?`,
        options: [
          R`$1 - e^{-1/2}$`,
          R`$\dfrac{1 - e^{-1/2}}{2}$`,
          R`$\dfrac{1}{4}$`,
          R`$\dfrac{1 - e^{-1/2}}{4}$`
        ],
        correctIndex: 3,
        explanation: R`Yoğunluk dairesel simetrik olduğundan olasılık dört bölgeye eşit dağılır: $\theta \in [0, \frac{\pi}{2}]$ alınınca açı çarpanı $\frac{1}{4}$ olur. $\frac{1}{4}$ seçeneği disk koşulunu unutup yalnızca $P(X > 0, Y > 0)$'ı verir.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    }
  );
})();
