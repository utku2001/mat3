/* MAT3 "Soru ile Öğren" — Modül 3: Üç katlı integraller, silindirik ve küresel koordinatlar (12–13. hafta). */
(() => {
  'use strict';
  const R = String.raw;
  const reg = (window.MAT3_SORU_ILE_OGREN = window.MAT3_SORU_ILE_OGREN || {
    version: 1,
    modules: {},
    items: []
  });

  reg.modules['triple-integrals'] = {
    id: 'triple-integrals',
    order: 3,
    week: '12–13. hafta · 2. Vize / Final',
    title: 'Üç katlı integraller, silindirik ve küresel koordinatlar',
    shortTitle: 'Üç katlı',
    intro: R`Üç boyutlu cisimleri önce doğru eksen boyunca sıkıştırıp 2B gölgeye ($D$) indirmeyi, ardından silindirik ($dV = r\,dz\,dr\,d\theta$) ve Thomas konvansiyonlu küresel ($dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$) koordinatları bilinçli seçmeyi adım adım öğren.`
  };

  reg.items.push(
    {
      id: 'trp-01',
      moduleId: 'triple-integrals',
      order: 1,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 0,
        sectionTitle: 'Dik koordinatlarda üç katlı integral ve izdüşüm'
      },
      title: 'Dik Koordinatlarda 3B İzdüşüm ve Simetri',
      difficulty: 'kolay',
      estimatedMinutes: 6,
      prerequisiteConcept: R`İki katlı integralde Tip I/Tip II bölge kurma ve $[-a,a]$ simetrik aralığında tek/çift fonksiyon özelliği`,
      conceptSummary: R`Üç katlı integrali kurarken 3B cismi tek hamlede çizmek zorunda değilsin: önce $z$'yi alt ve üst yüzey arasında hapsedip iki yüzeyi eşitleyerek $xy$-düzlemindeki **2B gölgeyi ($D$)** çıkarırsın. Ayrıca cisim bir koordinat düzlemine göre simetrikse tek terimler ($x$ gibi) hesaba girmeden sıfırlanır.`,
      prompt: R`Altta $z = 0$ düzlemi, üstte $z = 1 - y$ eğik düzlemi ve yanda $y = x^2$ parabolik silindiriyle sınırlı $E$ katı cismi üzerinde aşağıdaki üç katlı integrali hesapla.`,
      promptLatex: R`\iiint_E (x + 2)\,dV`,
      strategyCheck: {
        prompt: R`Verilen $z = 0$, $z = 1 - y$ ve $y = x^2$ sınırlarından $xy$-düzlemindeki **2B izdüşüm bölgesi $D$** nasıl elde edilir?`,
        options: [
          R`Sadece $x \ge 0$ varsayılarak $0 \le x \le 1$ ve $x^2 \le y \le 1$ alınır.`,
          R`Alt ve üst yüzeyler $0 = 1 - y$ diye eşitlenip $y = 1$ sınırı bulunur; $y = x^2$ ile birleştirilince $-1 \le x \le 1$ ve $x^2 \le y \le 1$ olur.`,
          R`Dış integral $z \in [0, 1]$ seçilir, $y = x^2$ eğrisinin altında kalan $0 \le y \le x^2$ bölgesi taranır.`,
          R`$y = x^2$ dikkate alınmadan $[-1,1] \times [0,1]$ dikdörtgeni taban olarak alınır.`
        ],
        correctIndex: 1,
        explanation: R`**Doğru strateji:** $z = 0$ tabanı ile $z = 1 - y$ tavanı $1 - y = 0 \implies y = 1$ doğrusunda kesişir; $z \ge 0$ olabilmesi için $y \le 1$ gerekir. Parabolik duvar $y = x^2$ ise $y$'yi alttan sınırlar ve $y = 1$ ile $x = \pm 1$ noktalarında kesişir, yani $D = \{(x,y) : -1 \le x \le 1,\ x^2 \le y \le 1\}$. **En sık tuzak:** $0 \le x \le 1$ yazmak parabolün sol kolunu ($x < 0$) atıp cismin yalnızca yarısını entegre etmektir.`
      },
      steps: [
        {
          title: '1. Alt ve üst yüzeylerden z sınırını kur',
          math: R`0 \le z \le 1 - y`,
          why: R`Cisme $xy$-zemininden dikey bir ışın ($z$ yönünde) gönderdiğini düşün: ışın her zaman $z = 0$ zemininden girer ve eğik $z = 1 - y$ tavanından çıkar. Bu sıkıştırmanın pozitif yükseklik üretmesi için $1 - y \ge 0$, yani $y \le 1$ olmalıdır.`,
          rule: R`Üç katlı integralde en iç değişken, ışının cisme girdiği alt yüzey $u_1(x,y)$ ile çıktığı üst yüzey $u_2(x,y)$ arasında yazılır.`,
          pitfall: R`Dış integral sınırlarına $z$ veya $y$ değişkeni koymak (örneğin $\int_0^{1-y} \dots dz$'yi dışarı yazmak) kesin hatadır; en dıştaki sınırlar daima sabit reel sayılar olmalıdır.`
        },
        {
          title: '2. Kesişimden xy-düzlemindeki 2B gölgeyi (D) çıkar',
          math: R`z_{\text{alt}} = z_{\text{üst}} \implies 0 = 1 - y \implies y = 1, \qquad x^2 = 1 \implies x = \pm 1`,
          why: R`Cismin $xy$-düzlemine tepeden düşen gölgesi $D$, alttan $y = x^2$ parabolü ve üstten $y = 1$ yatay doğrusuyla çevrili simetrik bir parabolik çanaktır. Artık $D = \{(x,y) : -1 \le x \le 1,\ x^2 \le y \le 1\}$ üzerinde bildiğin Tip I iki katlı integral kurabilirsin.`,
          rule: R`Taban gölgesi $D$'nin açıkça verilmediği sorularda eksik sınırı her zaman $u_1(x,y) = u_2(x,y)$ kesişim denkleminden çıkar.`,
          pitfall: R`Soru "birinci sekizli" demediği hâlde alışkanlıkla $0 \le x \le 1$ almak parabolün sol yarısını çöpe atar; ayrıca $y = 1$ sınırını unutup $0 \le y \le x^2$ yazmak parabolün dışındaki sınırsız bölgeye taşar.`
        },
        {
          title: '3. Yinelenen integrali kur ve iç z integralini al',
          math: R`\iiint_E (x + 2)\,dV = \int_{-1}^{1} \int_{x^2}^{1} \int_{0}^{1-y} (x + 2)\,dz\,dy\,dx = \int_{-1}^{1} \int_{x^2}^{1} (x + 2)(1 - y)\,dy\,dx`,
          why: R`İç $z$ integralinde $x$ ve $y$ sabit davrandığından $(x + 2)$ dışarı çıkar ve $z$ integrali sadece tavan-taban yüksekliği olan $(1 - y)$ çarpanını üretir. Böylece 3B problem tam olarak 2B bir integrale indirgenmiş olur.`,
          rule: R`İntegrand $z$'den bağımsızsa $\int_{u_1}^{u_2} g(x,y)\,dz = g(x,y)\bigl(u_2(x,y) - u_1(x,y)\bigr)$ şeklinde doğrudan yükseklikle çarpılır.`
        },
        {
          title: '4. Ortadaki y integralini hesapla ve simetriyle x terimini sıfırla',
          math: R`\begin{aligned}
\int_{x^2}^{1} (1 - y)\,dy &= \left[y - \frac{y^2}{2}\right]_{x^2}^{1} = \frac{1}{2} - x^2 + \frac{x^4}{2} = \frac{1}{2}(1 - x^2)^2, \\
\iiint_E (x + 2)\,dV &= \underbrace{\int_{-1}^{1} \frac{x}{2}(1 - x^2)^2\,dx}_{=\,0\ (\text{tek fonksiyon})} + \int_{-1}^{1} (1 - x^2)^2\,dx
\end{aligned}`,
          why: R`Hem $E$ cismi ($x \to -x$ altında $y = x^2$, $z = 0$ ve $z = 1 - y$ değişmez) hem de $[-1,1]$ aralığı $yz$-düzlemine göre simetriktir. Bu yüzden $x(1 - x^2)^2$ tek fonksiyonunun integrali sıfır olur; geriye yalnızca çift kısım kalır.`,
          rule: R`Bölge $x \to -x$ yansıması altında değişmiyorsa $x$'e göre tek her terimin üç katlı integrali $0$'dır; çift terimler $[0, a]$ aralığında hesaplanıp $2$ ile çarpılır.`,
          pitfall: R`$x$ terimini sıfırlarken cismin simetrisini kontrol etmemek büyük risktir; eğer $x \ge 0$ kısıtı olsaydı $E$ simetrik olmazdı ve $\iiint_E x\,dV$ sıfır çıkmazdı.`
        },
        {
          title: '5. Çift polinom integralini bitir ve hacimle sağlama yap',
          math: R`\int_{-1}^{1} (1 - 2x^2 + x^4)\,dx = 2 \int_{0}^{1} (1 - 2x^2 + x^4)\,dx = 2\left[x - \frac{2x^3}{3} + \frac{x^5}{5}\right]_{0}^{1} = 2\left(1 - \frac{2}{3} + \frac{1}{5}\right) = \frac{16}{15}`,
          why: R`Burada $V(E) = \frac{1}{2}\int_{-1}^{1}(1-x^2)^2\,dx = \frac{8}{15}$ olup $(x+2)$'nin $E$ üzerindeki ortalama değeri simetriden $2$'dir; dolayısıyla $2 \cdot \frac{8}{15} = \frac{16}{15}$ sonucu hem cebirsel hem geometrik olarak tutarlıdır. Ayrıca çevreleyici $[-1,1]\times[0,1]\times[0,1]$ kutusunun hacmi $2$ olduğundan $V(E) = \frac{8}{15} \approx 0.53 < 2$ mantık kontrolünü geçer.`,
          rule: R`Polinom hesabından sonra cismin çevreleyici kutu hacmiyle kıyaslama yapmak işaret ve katsayı hatalarını saniyeler içinde yakalar.`
        }
      ],
      answerLatex: R`\iiint_E (x + 2)\,dV = \frac{16}{15}`,
      takeaway: R`Dik koordinatlarda üç katlı integral her zaman iki aşamalı bir makinedir: önce **alt/üst yüzeyi** bulup en iç integrali yaz, sonra iki yüzeyi eşitleyerek **2B gölgeyi ($D$)** çıkar. Bölge simetrikse tek terimleri hemen sıfırlayıp işlem yükünü yarıya indir.`,
      followUpCheck: {
        prompt: R`Aynı $E$ cisminin hacmi $V = \iiint_E 1\,dV$ integralini bu kez **$dz\,dx\,dy$** sırasında (yani $D$ tabanını Tip II olarak yatay tarayıp) yazmak istersen doğru sınırlar hangisi olur?`,
        options: [
          R`$\displaystyle\int_0^1 \int_0^{\sqrt{y}} \int_0^{1-y} dz\,dx\,dy$`,
          R`$\displaystyle\int_{-1}^1 \int_0^{x^2} \int_0^{1-y} dz\,dy\,dx$`,
          R`$\displaystyle\int_0^1 \int_{-\sqrt{y}}^{\sqrt{y}} \int_0^{1-y} dz\,dx\,dy$`,
          R`$\displaystyle\int_0^1 \int_{-\sqrt{y}}^{\sqrt{y}} \int_0^{1-x^2} dz\,dx\,dy$`
        ],
        correctIndex: 2,
        explanation: R`$D$ parabolik bölgesinde $y$ dikeyde $0$'dan $1$'e gider. Sabit bir $y \in [0,1]$ için $x^2 = y \implies x = \pm\sqrt{y}$ olduğundan yatay ok soldaki $x = -\sqrt{y}$ kolundan girip sağdaki $x = +\sqrt{y}$ kolundan çıkar; $z$ tavanı hâlâ $1 - y$'dir (yani $1 - x^2$ değil!). Sağlama: $\int_0^1 2\sqrt{y}(1-y)\,dy = 2\bigl(\frac{2}{3} - \frac{2}{5}\bigr) = \frac{8}{15} = V(E)$.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 12. hafta'
    },

    {
      id: 'trp-02',
      moduleId: 'triple-integrals',
      order: 2,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 2,
        sectionTitle: 'Silindirik koordinatlarda üç katlı integral'
      },
      title: 'Silindirik Koordinatlarla Peçete Halkası (Halka Tabanlı 3B)',
      difficulty: 'kolay',
      estimatedMinutes: 7,
      prerequisiteConcept: R`Kutupsal halka bölgesi ($a \le r \le b$) ve tek değişkenli $u$-dönüşümü`,
      conceptSummary: R`Bir kürenin ortasından dik bir silindir delinip çıkarıldığında kalan **"peçete halkası"** cisminde $r$ sıfırdan değil silindir yarıçapından başlar. Bu soruda silindir duvarı varken silindirik koordinatların neden küreseli yendiğini ve $dV = r\,dz\,dr\,d\theta$ içindeki $r$ çarpanının karekök integralini nasıl açtığını göreceksin.`,
      prompt: R`$x^2 + y^2 + z^2 \le 25$ küresinin **içinde** ve $x^2 + y^2 \ge 9$ dik silindirinin **dışında** kalan $E$ cisminin hacmini hesapla.`,
      promptLatex: R`V = \iiint_E 1\,dV, \qquad E = \bigl\{(x,y,z) : x^2 + y^2 + z^2 \le 25,\ x^2 + y^2 \ge 9\bigr\}`,
      strategyCheck: {
        prompt: R`Küre ile silindir duvarının birleştiği bu bölgede hangi koordinat sistemi ve hangi sınır aralığı en temiz kurulumu verir?`,
        options: [
          R`Silindirik koordinatlar: $3 \le r \le 5$, $0 \le \theta \le 2\pi$, $-\sqrt{25 - r^2} \le z \le \sqrt{25 - r^2}$.`,
          R`Silindirik koordinatlar: $0 \le r \le 3$, $0 \le \theta \le 2\pi$, $-\sqrt{25 - r^2} \le z \le \sqrt{25 - r^2}$.`,
          R`Küresel koordinatlar: $3 \le \rho \le 5$, $0 \le \phi \le \pi$, $0 \le \theta \le 2\pi$.`,
          R`Silindirik koordinatlar: $3 \le r \le 5$, $0 \le \theta \le 2\pi$, $0 \le z \le \sqrt{25 - r^2}$.`
        ],
        correctIndex: 0,
        explanation: R`**Doğru strateji:** Silindir duvarı $x^2 + y^2 = 9$ silindirikte sabit $r = 3$ sınırına dönüşür; küre ise $r^2 + z^2 = 25 \implies z = \pm\sqrt{25 - r^2}$ ve $r \le 5$ verir. **En sık tuzaklar:** $0 \le r \le 3$ yazmak delinen orta çekirdeği hesaplar (halkayı değil); $3 \le \rho \le 5$ yazmak ise silindir değil iki eş merkezli küre arasındaki küresel kabuğu verir!`
      },
      steps: [
        {
          title: '1. Küre ve silindiri silindirik eşitsizliklere çevir',
          math: R`x^2 + y^2 = r^2 \implies r^2 \ge 9 \iff r \ge 3, \qquad r^2 + z^2 \le 25 \iff -\sqrt{25 - r^2} \le z \le \sqrt{25 - r^2}`,
          why: R`Silindirik koordinatlarda $r = \sqrt{x^2+y^2}$, noktanın $z$-eksenine olan dik uzaklığıdır. Kürenin ekvatorunda ($z = 0$) $r$ en fazla $5$ olabildiğinden $xy$-düzlemindeki gölge, iç yarıçapı $3$ ve dış yarıçapı $5$ olan bir halkadır: $3 \le r \le 5$, $0 \le \theta \le 2\pi$.`,
          rule: R`Silindirik koordinatlarda $x^2 + y^2$ yerine doğrudan $r^2$ yaz; $r \ge 0$ silindirin $z$-eksenine uzaklığını, $z$ ise yüksekliği taşır.`,
          pitfall: R`"Silindirin dışında" ifadesini dikkatsizce $0 \le r \le 3$ diye yazmak tam tersi olan iç çekirdeği hesaplar; her zaman $r$ eşitsizliğinin yönünü ($\ge 3$ mü, $\le 3$ mü?) bir test noktasıyla doğrula.`
        },
        {
          title: '2. z-simetrisini kullan ve hacim elemanını yerleştir',
          math: R`V = \int_{0}^{2\pi} \int_{3}^{5} \int_{-\sqrt{25 - r^2}}^{\sqrt{25 - r^2}} r\,dz\,dr\,d\theta = 2 \int_{0}^{2\pi} \int_{3}^{5} \int_{0}^{\sqrt{25 - r^2}} r\,dz\,dr\,d\theta`,
          why: R`Cisim $xy$-düzlemine ($z = 0$) göre tamamen simetriktir: üst yarının ($z \ge 0$) hacmi alt yarının ($z \le 0$) hacmine eşittir. Üst yarıyı hesaplayıp $2$ ile çarpmak eksi işaret hatalarını önler.`,
          rule: R`Silindirik hacim elemanı daima $dV = r\,dz\,dr\,d\theta$'dır; simetrik alt/üst sınır $[-\sqrt{\cdot}, +\sqrt{\cdot}]$ çift integrandda $2\int_0^{\sqrt{\cdot}}$ şeklinde sadeleşir.`,
          pitfall: R`Küre denkleminden $z = \sqrt{25 - r^2}$ yazıp alt sınırı $0$ alarak $2$ çarpanını unutmak tam olarak yarı hacmi ($\frac{128\pi}{3}$) buldurur; ayrıca $dV$'deki $r$ çarpanını düşürmek integralin $u$-dönüşümünü bozar.`
        },
        {
          title: '3. İç z ve dış θ integrallerini al',
          math: R`V = 2 \left(\int_{0}^{2\pi} d\theta\right) \int_{3}^{5} r\sqrt{25 - r^2}\,dr = 4\pi \int_{3}^{5} r\sqrt{25 - r^2}\,dr`,
          why: R`Ne sınırlar ne de integrand $\theta$'ya bağlı olmadığından $\int_0^{2\pi} d\theta = 2\pi$ hemen öne gelir. İçeride kalan $r\sqrt{25 - r^2}$ çarpımında $dV$'den gelen $r$ faktörü, kök içinin türevine ($-2r$) tam oturur!`,
          rule: R`$\theta$'dan bağımsız silindirik integrallerde $\int_0^{2\pi} d\theta = 2\pi$ faktörünü baştan dışarı çekmek ifadeyi temiz tutar.`
        },
        {
          title: '4. u = 25 − r² dönüşümüyle tek katlı integrali bitir',
          math: R`\begin{aligned}
u &= 25 - r^2 \implies du = -2r\,dr \quad (r = 3 \Rightarrow u = 16,\ r = 5 \Rightarrow u = 0), \\
V &= 4\pi \int_{16}^{0} u^{1/2}\left(-\frac{du}{2}\right) = 2\pi \int_{0}^{16} u^{1/2}\,du = 2\pi \left[\frac{2}{3}u^{3/2}\right]_{0}^{16} = \frac{4\pi}{3} \cdot 64 = \frac{256\pi}{3}
\end{aligned}`,
          why: R`Sınırları $u$'ya çevirdiğimizde $16$'dan $0$'a gelen eksi işareti sınırları $[0, 16]$ diye çevirerek ortadan kaldırırız. Geometrik sağlama: tüm kürenin hacmi $\frac{4}{3}\pi \cdot 5^3 = \frac{500\pi}{3}$ olduğundan halka hacminin $\frac{256\pi}{3} < \frac{500\pi}{3}$ çıkması ve ünlü peçete halkası formülü $\frac{1}{6}\pi h^3 = \frac{1}{6}\pi \cdot 8^3 = \frac{256\pi}{3}$ ($h = 2\sqrt{25-9} = 8$) ile birebir tutması sonucu kesinleştirir.`,
          rule: R`Belirli integralde $u$-dönüşümü yaparken sınırları yeni değişkene çevirmek hem geri dönüş zahmetini hem işaret hatalarını azaltır.`,
          pitfall: R`$r = 3 \to u = 16$ ve $r = 5 \to u = 0$ sınırlarını ters çevirmeden eksi işaretini de bırakmak hacmi negatif ($-\frac{256\pi}{3}$) çıkarır; hacim hiçbir zaman negatif olamaz.`
        }
      ],
      answerLatex: R`V = \frac{256\pi}{3}`,
      takeaway: R`Küre + dik silindir kombinasyonunda **silindirik koordinatlar** daima küreseli yener; çünkü silindir duvarı $r = a$ sabit sınırı olur ve $dV = r\,dz\,dr\,d\theta$ içindeki $r$ çarpanı küre kapağındaki $\sqrt{R^2 - r^2}$ kökünü tek bir $u$-dönüşümüyle çözer.`,
      followUpCheck: {
        prompt: R`Aynı soruyu inatla küresel koordinatlarda (Thomas konvansiyonu: $r = \rho\sin\phi$) kurmaya çalışsaydık $x^2 + y^2 = 9$ silindir duvarının küresel denklemi ne olurdu?`,
        options: [
          R`$\rho = 3$`,
          R`$\rho = 3\cos\phi$`,
          R`$\rho = 3\sec\phi$`,
          R`$\rho = 3\csc\phi$`
        ],
        correctIndex: 3,
        explanation: R`Küresel koordinatlarda $x^2 + y^2 = \rho^2\sin^2\phi$ olduğundan $x^2 + y^2 = 9 \iff \rho\sin\phi = 3 \iff \rho = \frac{3}{\sin\phi} = 3\csc\phi$ çıkar ($\rho \ge 0,\ \sin\phi > 0$). Değişken $\rho = 3\csc\phi$ alt sınırıyla uğraşmak yerine silindirikte sabit $r = 3$ kullanmak tam da bu yüzden çok daha üstündür ($\rho = 3$ küre, $\rho = 3\cos\phi$ kaydırılmış küre, $\rho = 3\sec\phi$ ise $z = 3$ düzlemidir).`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 12–13. hafta'
    },

    {
      id: 'trp-03',
      moduleId: 'triple-integrals',
      order: 3,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 0,
        sectionTitle: 'Dik koordinatlarda üç katlı integral ve izdüşüm'
      },
      relatedSections: [2],
      title: 'z Dışında Eksenle Başlama (dy En İçte + xz-Kutupsal)',
      difficulty: 'orta',
      estimatedMinutes: 8,
      prerequisiteConcept: R`2B kutupsal koordinatların eksen değişimine uyarlanması ve 3B izdüşüm mantığı`,
      conceptSummary: R`Birçok öğrenci her üç katlı integrale otomatik olarak $dz$ ile başlamaya çalışır; oysa $y = x^2 + z^2$ gibi **$y$-ekseni boyunca açılan** bir paraboloidde $dz$ seçmek ağır kareköklere saplanmak demektir. Burada $y$'yi en içe alıp **$xz$-düzlemindeki dairesel gölgede** kutupsal dönüşüm yapmayı öğreneceksin.`,
      prompt: R`$y = x^2 + z^2$ paraboloidi ile $y = 4$ düzlemi arasında kalan $E$ katı cismi üzerinde aşağıdaki üç katlı integrali hesapla.`,
      promptLatex: R`\iiint_E \sqrt{x^2 + z^2}\,dV`,
      strategyCheck: {
        prompt: R`Hem bölgenin $y = x^2 + z^2$, $y = 4$ sınırlarına hem de $\sqrt{x^2 + z^2}$ integrandına bakıldığında ilk olarak hangi değişken en içte entegre edilmeli ve hangi düzleme izdüşüm alınmalıdır?`,
        options: [
          R`Her zamanki gibi $z$ en içte ($-\sqrt{y - x^2} \le z \le \sqrt{y - x^2}$) alınır ve $xy$-düzlemine izdüşüm yapılır.`,
          R`Standart $xy$-silindirik koordinatlara ($x = r\cos\theta,\ y = r\sin\theta$) geçilip $z$ en içte bırakılır.`,
          R`$y$ en içte ($x^2 + z^2 \le y \le 4$) entegre edilir ve $xz$-düzlemindeki $x^2 + z^2 \le 4$ diskine izdüşüm alınıp $xz$-kutupsala geçilir.`,
          R`$y$ en içte ($0 \le y \le x^2 + z^2$) entegre edilir ve $xz$-düzlemindeki $[-2,2]^2$ karesine izdüşüm alınır.`
        ],
        correctIndex: 2,
        explanation: R`**Doğru strateji:** $y$ değişkeni iki açık yüzey arasında ($x^2 + z^2 \le y \le 4$) temizce sıkışmıştır ve kesişim $x^2 + z^2 = 4$ doğrudan $xz$-düzleminde yarıçapı $2$ olan bir disk verir; üstelik integrand $\sqrt{x^2 + z^2}$ de $xz$-kutupsalında doğrudan $r$ olur! **En sık tuzaklar:** $dz$'de ısrar etmek $\pm\sqrt{y - x^2}$ kökleriyle boğuşmak demektir; $0 \le y \le x^2 + z^2$ ise paraboloidin içini değil dış kabuğunu alır.`
      },
      steps: [
        {
          title: '1. Eksen simetrisine göre en iç değişkeni (y) seç',
          math: R`x^2 + z^2 \le y \le 4`,
          why: R`Paraboloid $y = x^2 + z^2$, tepe noktası orijinde olup $+y$ yönünde açılan bir çanak gibidir; $y = 4$ düzlemi ise bu çanağı sağdan düz bir kapakla kapatır. $+y$ yönünde giden bir ok cisme her zaman $y = x^2 + z^2$ paraboloidinden girer ve $y = 4$ düzleminden çıkar.`,
          rule: R`Üç yüzeyden biri tek bir değişken cinsinden açıkça çözülüyorsa (ör. $y = g(x,z)$ veya $x = h(y,z)$), o değişkeni en içe al; $dz$ mecburi değildir!`,
          pitfall: R`Sınırları ters yazıp $4 \le y \le x^2 + z^2$ demek, içerde $x^2 + z^2 \le 4$ olduğu için sonucu negatif çıkarır; $E$ içinden $(0,1,0)$ noktasını test ederek $0^2 + 0^2 \le 1 \le 4$ sırasını doğrula.`
        },
        {
          title: '2. İki yüzeyi eşitleyip xz-düzlemindeki gölgeyi bul',
          math: R`x^2 + z^2 = 4 \implies D_{xz} = \bigl\{(x,z) : x^2 + z^2 \le 4\bigr\}`,
          why: R`Paraboloid ile $y = 4$ kapağı $x^2 + z^2 = 4$ çemberinde birleşir; dolayısıyla cismin $xz$-düzlemine düşen gölgesi orijin merkezli, yarıçapı $2$ olan tam bir disktir. Artık $\iiint_E$ integralini $D_{xz}$ üzerinde iki katlı integrale indirgeyebiliriz.`,
          rule: R`$y$ en içte entegre edildiğinde dışarıda kalan iki katlı integralin bölgesi daima $xz$-düzlemindeki $D_{xz}$ izdüşümüdür.`
        },
        {
          title: '3. İç y integralini al ve kalan 2B ifadeyi sadeleştir',
          math: R`\iiint_E \sqrt{x^2 + z^2}\,dV = \iint_{D_{xz}} \left[\int_{x^2+z^2}^{4} \sqrt{x^2 + z^2}\,dy\right] dA_{xz} = \iint_{D_{xz}} \sqrt{x^2 + z^2}\bigl(4 - x^2 - z^2\bigr)\,dA_{xz}`,
          why: R`İntegrand $\sqrt{x^2 + z^2}$ tamamen $y$'den bağımsız olduğu için iç $y$ integrali yalnızca üst sınır eksi alt sınır uzunluğunu $(4 - x^2 - z^2)$ çarpan olarak getirir. Şimdi hem $D_{xz}$ diski hem de integrand saf $x^2 + z^2$ fonksiyonudur.`,
          rule: R`En iç değişken integrandda görünmüyorsa iç integral tek satırda $(v_2 - v_1)$ uzunluk çarpanına dönüşür.`
        },
        {
          title: '4. xz-düzleminde kutupsal koordinatlara geç',
          math: R`x = r\cos\theta,\quad z = r\sin\theta,\qquad 0 \le r \le 2,\quad 0 \le \theta \le 2\pi,\qquad dA_{xz} = r\,dr\,d\theta`,
          why: R`Kutupsal koordinat yalnızca $xy$-düzlemine özgü değildir; $x$ ve $z$ eksenlerinin oluşturduğu düzlemde de aynı dönüşüm geçerlidir ($|J| = \bigl|\frac{\partial(x,y,z)}{\partial(r,\theta,y)}\bigr| = |-r| = r$). Bu sayede $\sqrt{x^2 + z^2} = r$ ve $4 - x^2 - z^2 = 4 - r^2$ olarak tüm karekökler kaybolur.`,
          rule: R`$xz$-düzlemindeki dairesel diskte $x = r\cos\theta$, $z = r\sin\theta$ alındığında alan elemanı yine $dA_{xz} = r\,dr\,d\theta$ olur ($|J| = r$).`,
          pitfall: R`$\sqrt{x^2 + z^2} = r$ yazdıktan sonra $dA_{xz} = r\,dr\,d\theta$ içindeki ikinci $r$ çarpanını unutmak ($r(4 - r^2)$ yerine $r^2(4 - r^2)$ yazılmalıdır!) sonucu tamamen bozar.`
        },
        {
          title: '5. Ayrılabilir kutupsal integrali hesapla',
          math: R`\int_{0}^{2\pi} \int_{0}^{2} r(4 - r^2)\cdot r\,dr\,d\theta = 2\pi \int_{0}^{2} (4r^2 - r^4)\,dr = 2\pi \left[\frac{4r^3}{3} - \frac{r^5}{5}\right]_{0}^{2} = 2\pi \left(\frac{32}{3} - \frac{32}{5}\right) = \frac{128\pi}{15}`,
          why: R`Sınırlar sabit ve integrand yalnız $r$'ye bağlı olduğundan $\theta$ integrali $2\pi$ verir, geriye basit bir polinom kalır. Hızlı kontrol: paraboloidin hacmi $V = 2\pi\int_0^2(4-r^2)r\,dr = 8\pi$, $r \in [0,2]$ olduğundan $\iiint_E r\,dV$ değeri $0$ ile $2 \cdot 8\pi = 16\pi$ arasında olmalıdır; $\frac{128\pi}{15} \approx 8.53\pi$ tam beklenen aralıktadır.`,
          rule: R`İntegrand $0 \le f \le M$ ise $0 \le \iiint_E f\,dV \le M \cdot V(E)$ üst/alt sınırı son kontrol için güçlü bir filtredir.`,
          pitfall: R`$x^2 + z^2 \le 4$ diskinde $r$ üst sınırını yarıçap $2$ yerine $4$ almak ($r^2 = 4 \implies r = 2$!) $r \in (2, 4]$ aralığında $4 - r^2 < 0$ olduğundan integralin değerini $-\frac{3584\pi}{15}$ şeklinde **negatife** çevirir; $\sqrt{x^2 + z^2} \ge 0$ iken negatif sonuç çıkması anında sınır hatası alarmıdır.`
        }
      ],
      answerLatex: R`\iiint_E \sqrt{x^2 + z^2}\,dV = \frac{128\pi}{15}`,
      takeaway: R`Üç katlı integralde **"en iç değişken mutlaka $z$ olmalı"** sabit fikrini kır: cisim hangi eksen etrafında paraboloid/silindir kuruyorsa ($y = x^2 + z^2$ veya $x = y^2 + z^2$) o ekseni en içe al, kalan dik düzlemde kutupsal koordinat uygula.`,
      followUpCheck: {
        prompt: R`Aynı yöntemi $x$-ekseni boyunca uzanan, $x = 9 - y^2 - z^2$ paraboloidi ile $x = 0$ düzlemi arasında kalan $E$ cismine uygularsan en iç sınır ve izdüşüm diski ne olur?`,
        options: [
          R`En içte $0 \le x \le 9 - y^2 - z^2$ ($dx$ ilk), $yz$-düzleminde izdüşüm $y^2 + z^2 \le 9$ (yarıçap $3$).`,
          R`En içte $9 - y^2 - z^2 \le x \le 0$ ($dx$ ilk), $yz$-düzleminde izdüşüm $y^2 + z^2 \le 9$.`,
          R`En içte $0 \le z \le \sqrt{9 - x - y^2}$ ($dz$ ilk), $xy$-düzleminde izdüşüm $x^2 + y^2 \le 9$.`,
          R`En içte $0 \le x \le 9 - y^2 - z^2$ ($dx$ ilk), $yz$-düzleminde izdüşüm $y^2 + z^2 \le 81$ (yarıçap $9$).`
        ],
        correctIndex: 0,
        explanation: R`Paraboloid $x = 9 - (y^2 + z^2)$ tepe noktası $(9,0,0)$ olup $-x$ yönünde açılır ve $x = 0$ düzlemiyle $y^2 + z^2 = 9$ (yarıçapı $r = 3$, $9$ değil!) çemberinde kesişir. Bu diskin içinde $9 - y^2 - z^2 \ge 0$ olduğundan $x$ solda $0$'dan sağda $9 - y^2 - z^2$'ye gider.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 12. hafta'
    },

    {
      id: 'trp-04',
      moduleId: 'triple-integrals',
      order: 4,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 1,
        sectionTitle: 'Üç katlı integral uygulamaları: hacim, kütle ve ağırlık merkezi'
      },
      relatedSections: [2],
      title: 'Değişken Yoğunluklu Koninin Kütlesi ve Ağırlık Merkezi',
      difficulty: 'orta',
      estimatedMinutes: 10,
      prerequisiteConcept: R`Silindirik koordinatlarda koni sınırları ve 3B statik moment tanımları`,
      conceptSummary: R`Kütle merkezi soruları dört ayrı üç katlı integral gibi görünür; oysa **hem cismin hem yoğunluğun** simetrisini kontrol ederek çoğu zaman ikisini sıfırlayabilirsin. Bu soruda silindirik koordinatlarla toplam kütleyi ($m$) ve $M_{xy}$ momentini hesaplayıp ağırlık merkezini homojen koniyle fiziksel olarak doğrulayacağız.`,
      prompt: R`Altta $z = \sqrt{x^2 + y^2}$ konisi ve üstte $z = 3$ düzlemiyle sınırlı $E$ katı konisinin yoğunluğu $\delta(x,y,z) = z$ olarak veriliyor. Bu cismin toplam kütlesini $m$ ve ağırlık merkezini $(\bar{x}, \bar{y}, \bar{z})$ bul.`,
      promptLatex: R`m = \iiint_E z\,dV, \qquad (\bar{x}, \bar{y}, \bar{z}) = \left(\frac{M_{yz}}{m},\ \frac{M_{xz}}{m},\ \frac{M_{xy}}{m}\right)`,
      strategyCheck: {
        prompt: R`Ağırlık merkezini bulmak için teoride $m, M_{yz}, M_{xz}, M_{xy}$ olmak üzere $4$ integral tanımlıdır. Bu soruda gerçekte hangilerini hesaplamak zorundayız?`,
        options: [
          R`Dördünü de ($m, M_{yz}, M_{xz}, M_{xy}$); çünkü yoğunluk $\delta = z$ sabit olmadığından simetri kullanılamaz.`,
          R`Yalnızca ikisini ($m$ ve $M_{xy}$); çünkü hem $E$ konisi hem $\delta(x,y,z) = z$ yoğunluğu $yz$- ve $xz$-düzlemlerine göre simetriktir, dolayısıyla $\bar{x} = \bar{y} = 0$ olur.`,
          R`Yalnızca $M_{xy}$ integralini; çünkü koninin hacmi $V = \frac{1}{3}\pi r^2 h = 9\pi$ bilindiğinden $\bar{z} = M_{xy}/V$ yazılabilir.`,
          R`Yalnızca ikisini ($m$ ve $M_{yz}$); çünkü $\bar{z}$ koordinatı $M_{yz}/m$ oranıyla bulunur.`
        ],
        correctIndex: 1,
        explanation: R`**Doğru strateji:** Simetrinin geçerli olması için yoğunluğun sabit olması gerekmez; $x \to -x$ ve $y \to -y$ altında **değişmemesi** yeterlidir! $\delta(x,y,z) = z$ hem $x$'e hem $y$'ye göre çifttir ve koni $z$-eksenine simetriktir, bu yüzden $M_{yz} = M_{xz} = 0 \implies \bar{x} = \bar{y} = 0$. **En sık tuzaklar:** Değişken yoğunlukta $m$ yerine hacim $V$'ye bölmek (yanlış!) ve $M_{xy}$ ile $M_{yz}$ indislerini karıştırmak.`
      },
      steps: [
        {
          title: '1. Bölge ve yoğunluk simetrisini birlikte kontrol et',
          math: R`E \text{ ve } \delta(x,y,z) = z,\quad (x \to -x,\ y \to -y)\text{ simetrik} \implies M_{yz} = M_{xz} = 0 \implies \bar{x} = 0,\ \bar{y} = 0`,
          why: R`Koninin her $(x,y,z)$ noktasına karşılık $(-x,y,z)$ noktası da koninin içindedir ve her iki noktada yoğunluk aynı $z$ değerini taşır. Dolayısıyla $x\delta = xz$ integrali karşıt yarımlarda birbirini tam sıfırlar; aynı gerekçe $y\delta = yz$ için de geçerlidir.`,
          rule: R`$\bar{x} = 0$ (veya $\bar{y} = 0$) diyebilmek için hem $E$ cisminin hem de $\delta(x,y,z)$ yoğunluğunun ilgili düzleme göre simetrik olması şarttır.`,
          pitfall: R`Sadece cismin şekline bakıp yoğunluğu kontrol etmeden $\bar{x} = 0$ yazmak, yoğunluk $x$'e bağlıysa (ör. $\delta = z + x + 3$) doğrudan yanlış sonuç verir.`
        },
        {
          title: '2. Koni sınırlarını silindirik koordinatlarda kur',
          math: R`z = \sqrt{x^2 + y^2} \iff z = r, \qquad r = 3 \text{ kesişimi} \implies 0 \le \theta \le 2\pi,\quad 0 \le r \le 3,\quad r \le z \le 3`,
          why: R`Dikey bir ışın koniye altta $z = r$ yan yüzeyinden girip üstte $z = 3$ düz kapağından çıkar. İki yüzeyin kesişimi $r = 3$ olduğundan $xy$-izdüşümü yarıçapı $3$ olan tam disktir; üst kapak düzlem ($z = 3$) olduğu için silindirik koordinatlar burada küreselden daha sadedir.`,
          rule: R`Düz kapaklı dik konilerde ($r \le z \le h$) silindirik koordinatlar polinom integralleri üretir ve $z = h$ için $\sec\phi$ gerekmez.`
        },
        {
          title: '3. Toplam kütle m integralini hesapla',
          math: R`\begin{aligned}
m &= \int_{0}^{2\pi} \int_{0}^{3} \int_{r}^{3} z \cdot r\,dz\,dr\,d\theta = 2\pi \int_{0}^{3} r \left[\frac{z^2}{2}\right]_{r}^{3} dr \\
&= \pi \int_{0}^{3} (9r - r^3)\,dr = \pi \left[\frac{9r^2}{2} - \frac{r^4}{4}\right]_{0}^{3} = \pi \left(\frac{81}{2} - \frac{81}{4}\right) = \frac{81\pi}{4}
\end{aligned}`,
          why: R`Yoğunluk $\delta = z$ ile hacim elemanı $dV = r\,dz\,dr\,d\theta$ çarpıldığında integrand $zr$ olur. Önce $z$'ye göre $[r, 3]$ aralığında integral alınca $(9 - r^2)/2$ gelir ve $2\pi$ ile sadeleşerek temiz bir polinom bırakır.`,
          rule: R`Toplam kütle $m = \iiint_E \delta\,dV$ formülünde $dV$ içindeki silindirik $r$ çarpanı yoğunluğun yanına mutlaka eklenir.`
        },
        {
          title: '4. xy-düzlemine göre statik momenti hesapla',
          math: R`\begin{aligned}
M_{xy} &= \iiint_E z\,\delta(x,y,z)\,dV = \int_{0}^{2\pi} \int_{0}^{3} \int_{r}^{3} z^2 \cdot r\,dz\,dr\,d\theta = 2\pi \int_{0}^{3} r \left[\frac{z^3}{3}\right]_{r}^{3} dr \\
&= \frac{2\pi}{3} \int_{0}^{3} (27r - r^4)\,dr = \frac{2\pi}{3} \left[\frac{27r^2}{2} - \frac{r^5}{5}\right]_{0}^{3} = \frac{2\pi}{3} \cdot 243\left(\frac{1}{2} - \frac{1}{5}\right) = \frac{243\pi}{5}
\end{aligned}`,
          why: R`$xy$-düzlemine olan dik uzaklık $z$ olduğu için moment integrandında ekstra bir $z$ çarpanı vardır: $z \cdot \delta = z \cdot z = z^2$. Bölge sınırları kütle hesabındakiyle birebir aynı kaldığından sadece $z$ yerine $z^2$ entegre ederiz.`,
          rule: R`Moment indisinde **eksik olan harf** çarpılan koordinattır: $M_{xy} \to z\delta$, $M_{xz} \to y\delta$, $M_{yz} \to x\delta$.`,
          pitfall: R`$\delta = z$ zaten $z$ içeriyor diye $M_{xy}$ içine ikinci $z$'yi koymayı unutmak ($z$ yerine $z^2$ olmalı!) aslında tekrar $m$'yi hesaplayıp $\bar{z} = 1$ gibi mantıksız bir sonuç üretir.`
        },
        {
          title: '5. Ağırlık merkezini oranla ve fiziksel mantık kontrolü yap',
          math: R`\bar{z} = \frac{M_{xy}}{m} = \frac{243\pi / 5}{81\pi / 4} = 3 \cdot \frac{4}{5} = \frac{12}{5} = 2.4 \implies (\bar{x}, \bar{y}, \bar{z}) = \left(0,\ 0,\ \frac{12}{5}\right)`,
          why: R`Homojen (sabit yoğunluklu) bir tepe-aşağı koninin sentroidi yüksekliğin $\frac{3}{4}$'ünde, yani $\frac{3}{4} \cdot 3 = 2.25$ seviyesindedir. Bizim konimizde $\delta = z$ yukarı çıkıldıkça ağırlaştığı için kütle merkezi $2.25$'in biraz üzerine ama $3$ tavanının altına kaymalıdır: $\bar{z} = 2.4 \in (2.25, 3)$ sonucu fiziksel olarak kusursuzdur!`,
          rule: R`Değişken yoğunluklu cisimlerde $\bar{z} = M_{xy}/m$ kütleye bölünür ve bulduğun nokta cismin içinde, yoğunluğun arttığı tarafa kaymış olmalıdır.`,
          pitfall: R`$M_{xy}$ değerini kütle $m$ yerine koni hacmi $V = 9\pi$'ye bölmek $\frac{243\pi/5}{9\pi} = 5.4$ verir; $5.4 > 3$ cismin tamamen dışına taştığı için anında alarm çalmalıdır.`
        }
      ],
      answerLatex: R`m = \frac{81\pi}{4}, \qquad (\bar{x}, \bar{y}, \bar{z}) = \left(0,\ 0,\ \frac{12}{5}\right)`,
      takeaway: R`Kütle merkezi sorularında üç adımlı disiplin uygula: (1) **hem $E$ hem $\delta$** simetrisini kontrol ederek sıfır momentleri ele, (2) eksik harf kuralıyla ($M_{xy} \leftrightarrow z\delta$) doğru momenti kur, (3) sonucu $V$'ye değil $m$'ye bölüp homojen sentroidle kıyasla.`,
      followUpCheck: {
        prompt: R`Aynı $z = \sqrt{x^2 + y^2}$, $z = 3$ konisi üzerinde yoğunluk $\delta(x,y,z) = z + x + 3$ (koni içinde $z \ge |x|$ olduğundan $\delta \ge 3 > 0$) olarak değiştirilirse $\bar{x}$ hâlâ $0$ olur mu?`,
        options: [
          R`Evet; çünkü koni geometrik olarak $z$-eksenine simetriktir, yoğunluk $\bar{x}$'i etkilemez.`,
          R`Evet; çünkü $x$ tek fonksiyon olduğu için $\iiint_E x\,dV = 0$ çıkar ve $\bar{x} = 0$ kalır.`,
          R`Hayır, $\bar{x} > 0$ olur; çünkü $\delta = z + x + 3$ yoğunluğu $+x$ tarafında daha ağırdır ve $M_{yz} = \iiint_E x(z + x + 3)\,dV = \iiint_E x^2\,dV > 0$ çıkar.`,
          R`Hayır, $\bar{x} < 0$ olur; çünkü $+3$ sabiti ağırlık merkezini negatif eksene çeker.`
        ],
        correctIndex: 2,
        explanation: R`Geometrik simetri tek başına yetmez! $M_{yz} = \iiint_E x(z + x + 3)\,dV = \iiint_E xz\,dV + \iiint_E x^2\,dV + \iiint_E 3x\,dV$ açılımında ilk ve son terim simetriden $0$ olur ama ortadaki $\iiint_E x^2\,dV > 0$ kalır (hesaplanırsa $\bar{x} = \frac{9}{35} > 0$). Öte yandan yoğunluk hâlâ $y$'ye göre çift olduğu için $\bar{y} = 0$ kalmaya devam eder.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 12. hafta'
    },

    {
      id: 'trp-05',
      moduleId: 'triple-integrals',
      order: 5,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 3,
        sectionTitle: 'Küresel koordinatlar ve dV = ρ² sin φ dρ dφ dθ'
      },
      title: 'İki Koni Arası Küresel Dilim ve φ Açısı',
      difficulty: 'orta',
      estimatedMinutes: 9,
      prerequisiteConcept: R`Thomas küresel koordinatları ($x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$) ve temel trigonometrik açılar`,
      conceptSummary: R`Küresel koordinatlarda en büyük tuzak $\phi$ açısını $xy$-düzleminden ölçmektir; oysa Thomas konvansiyonunda $\phi \in [0,\pi]$ **pozitif $z$-ekseninden aşağı doğru** ölçülür. Bu soruda iki koni arasındaki dilimi sabit $\phi$ aralığına çevirmeyi ve $dV$'deki $\rho^2\sin\phi$ çarpanının orijindeki $1/\rho$ tekilliğini nasıl temizlediğini öğreneceksin.`,
      prompt: R`$x^2 + y^2 + z^2 \le 4$ küresinin içinde ve $z = \sqrt{3(x^2 + y^2)}$ ile $z = \frac{1}{\sqrt{3}}\sqrt{x^2 + y^2}$ üst konileri arasında kalan $E$ bölgesinde aşağıdaki integrali hesapla.`,
      promptLatex: R`\iiint_E \frac{1}{\sqrt{x^2 + y^2 + z^2}}\,dV`,
      strategyCheck: {
        prompt: R`Thomas küresel konvansiyonunda ($\phi$, $+z$-ekseninden ölçülür) daha dik olan $z = \sqrt{3}\sqrt{x^2 + y^2}$ konisi hangi sabit açıya karşılık gelir?`,
        options: [
          R`$\phi = \frac{\pi}{6}$; çünkü $\rho\cos\phi = \sqrt{3}\,\rho\sin\phi \implies \tan\phi = \frac{1}{\sqrt{3}}$ ve daha dik koni $+z$-eksenine daha yakındır.`,
          R`$\phi = \frac{\pi}{3}$; çünkü $z$'nin katsayısı $\sqrt{3}$ olduğundan $\tan\phi = \frac{z}{r} = \sqrt{3}$ olur.`,
          R`$\phi = \frac{2\pi}{3}$; çünkü koni üst yarım uzaydadır ($z > 0$).`,
          R`$\theta = \frac{\pi}{6}$; çünkü koni yatay $xy$-düzlemindeki açıyı sabitler.`
        ],
        correctIndex: 0,
        explanation: R`**Doğru strateji:** $z = \rho\cos\phi$ ve $r = \sqrt{x^2 + y^2} = \rho\sin\phi$ olduğundan $\tan\phi = \frac{r}{z}$ oranıdır (dikkat: $\frac{z}{r}$ değil!). Dolayısıyla $z = \sqrt{3}\,r \implies \tan\phi = \frac{1}{\sqrt{3}} \implies \phi = \frac{\pi}{6}$ ($30^\circ$). **En sık tuzak:** $\tan\phi = \frac{z}{r}$ yazıp $\frac{\pi}{6}$ ile $\frac{\pi}{3}$ açılarını ters çevirmektir; oysa $+z$-eksenine yaklaştıkça $\phi$ küçülür!`
      },
      steps: [
        {
          title: '1. Her iki koniyi φ = sabit denklemine dönüştür',
          math: R`\begin{aligned}
z &= \sqrt{3}\sqrt{x^2 + y^2} \implies \rho\cos\phi = \sqrt{3}\,\rho\sin\phi \implies \tan\phi = \frac{1}{\sqrt{3}} \implies \phi = \frac{\pi}{6}, \\
z &= \frac{1}{\sqrt{3}}\sqrt{x^2 + y^2} \implies \rho\cos\phi = \frac{1}{\sqrt{3}}\,\rho\sin\phi \implies \tan\phi = \sqrt{3} \implies \phi = \frac{\pi}{3}
\end{aligned}`,
          why: R`Üst koniler ($z \ge 0$) için $\phi \in [0, \frac{\pi}{2})$ aralığındadır. Birinci koni daha dik olduğundan $+z$-eksenine daha yakındır ($\phi = 30^\circ = \frac{\pi}{6}$); ikinci koni daha yatık açıldığı için $+z$-ekseninden daha uzaktır ($\phi = 60^\circ = \frac{\pi}{3}$). İki koninin arası bu yüzden $\frac{\pi}{6} \le \phi \le \frac{\pi}{3}$ dilimidir.`,
          rule: R`Thomas konvansiyonunda $z = k\sqrt{x^2 + y^2}$ ($k > 0$) üst konisi daima $\tan\phi = \frac{1}{k}$ (yani $\cot\phi = k$) denklemiyle verilir; $k$ büyüdükçe $\phi$ küçülür.`,
          pitfall: R`$\phi$'yi yatay $xy$-düzleminden ölçülen enlem açısı sanıp $\tan\phi = \frac{z}{r}$ kullanmak iki koninin açısını tersine çevirir; tek koni sorusunda ise $[0, \frac{\pi}{6}]$ yerine $[0, \frac{\pi}{3}]$ gibi bambaşka bir hacim verir.`
        },
        {
          title: '2. Küresel kutu sınırlarını (ρ, φ, θ) tamamla',
          math: R`E = \left\{(\rho, \phi, \theta) : 0 \le \rho \le 2,\quad \frac{\pi}{6} \le \phi \le \frac{\pi}{3},\quad 0 \le \theta \le 2\pi\right\}`,
          why: R`Küre denklemi $x^2 + y^2 + z^2 \le 4$ doğrudan $\rho^2 \le 4 \iff 0 \le \rho \le 2$ olur. Koniler ve küre $z$-ekseni etrafında tam dönel simetriye sahip olduğu için yatay açı tüm turu tarar: $0 \le \theta \le 2\pi$. Böylece karmaşık 3B bölge küreselde sabit sınırlı bir "kutu" hâline gelir.`,
          rule: R`Orijin merkezli küre + orijinden çıkan koni birleşiminde $(\rho, \phi, \theta)$ sınırlarının üçü de sabittir.`
        },
        {
          title: '3. İntegrandı dönüştür ve dV = ρ² sin φ ile çarp',
          math: R`\frac{1}{\sqrt{x^2 + y^2 + z^2}}\,dV = \frac{1}{\rho} \cdot \rho^2\sin\phi\,d\rho\,d\phi\,d\theta = \rho\sin\phi\,d\rho\,d\phi\,d\theta`,
          why: R`Kartezyen koordinatlarda $(0,0,0)$ noktasında $1/\sqrt{x^2+y^2+z^2}$ ifadesi sonsuza gidiyor gibi korkutucu görünür; oysa 3B küresel hacim elemanı orijin civarında $\rho^2$ hızıyla küçüldüğü için $1/\rho$ tekilliğini tamamen yutar ve geriye tertemiz $\rho\sin\phi$ kalır!`,
          rule: R`Küresel koordinatlarda hacim elemanı $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$'dır; $\rho^2$ çarpanı $1/\rho$ ve $1/\rho^2$ türü orijin tekilliklerini düzenli integrale çevirir.`,
          pitfall: R`$dV$ içindeki $\sin\phi$ çarpanını unutmak (sadece $\rho^2$ yazmak) $\int_{\pi/6}^{\pi/3} 1\,d\phi = \frac{\pi}{6}$ gibi yanlış ve $\pi^2$'li bir sonuca götürür.`
        },
        {
          title: '4. Ayrılabilir üç tek katlı integrali çarp',
          math: R`\begin{aligned}
\iiint_E \frac{1}{\sqrt{x^2 + y^2 + z^2}}\,dV &= \left(\int_{0}^{2\pi} d\theta\right) \left(\int_{\pi/6}^{\pi/3} \sin\phi\,d\phi\right) \left(\int_{0}^{2} \rho\,d\rho\right) \\
&= (2\pi) \cdot \Bigl[-\cos\phi\Bigr]_{\pi/6}^{\pi/3} \cdot \left[\frac{\rho^2}{2}\right]_{0}^{2} \\
&= 2\pi \left(-\frac{1}{2} + \frac{\sqrt{3}}{2}\right) \cdot 2 = 2\pi(\sqrt{3} - 1)
\end{aligned}`,
          why: R`Sınırların üçü de sabit ve integrand $1 \cdot \sin\phi \cdot \rho$ biçiminde ayrılabilir olduğundan üç tek katlı integrali ayrı hesaplayıp çarparız. İşaret kontrolü: $\frac{\pi}{6} < \frac{\pi}{3}$ için $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2} > \cos\frac{\pi}{3} = \frac{1}{2}$ olduğundan $-\cos\frac{\pi}{3} + \cos\frac{\pi}{6} = \frac{\sqrt{3}-1}{2} > 0$ çıkar — pozitif integrand için pozitif sonuç!`,
          rule: R`$\int_{\phi_1}^{\phi_2} \sin\phi\,d\phi = \cos\phi_1 - \cos\phi_2$ formülü, $\phi_1 < \phi_2$ iken $[0,\pi]$ aralığında her zaman pozitiftir.`,
          pitfall: R`$\int \sin\phi\,d\phi$'yi $-\cos\phi$ yerine $+\cos\phi$ almak $\cos\frac{\pi}{3} - \cos\frac{\pi}{6} = \frac{1 - \sqrt{3}}{2} < 0$ çıkarır; pozitif bir fonksiyonun integrali negatif olamayacağı için eksi işaretini anında fark edebilirsin.`
        }
      ],
      answerLatex: R`\iiint_E \frac{1}{\sqrt{x^2 + y^2 + z^2}}\,dV = 2\pi(\sqrt{3} - 1)`,
      takeaway: R`Thomas konvansiyonunda koni açısını hiç şaşırmamak için tek denklem hatırla: **$\tan\phi = \frac{r}{z}$** (yani $\phi$ daima $+z$-ekseninden ölçülür). Dik koniler küçük $\phi$, yatık koniler büyük $\phi$ verir; ve $\rho^2\sin\phi$ içindeki $\sin\phi$'yi asla unutma.`,
      followUpCheck: {
        prompt: R`Aynı Thomas küresel konvansiyonunda ($\phi \in [0,\pi]$) **alt yarım koni** $z = -\sqrt{x^2 + y^2}$ yüzeyinin küresel denklemi nedir?`,
        options: [
          R`$\phi = -\frac{\pi}{4}$`,
          R`$\phi = \frac{3\pi}{4}$`,
          R`$\phi = \frac{\pi}{4}$`,
          R`$\phi = \frac{5\pi}{4}$`
        ],
        correctIndex: 1,
        explanation: R`$z = -\sqrt{x^2 + y^2} \implies \rho\cos\phi = -\rho\sin\phi \implies \tan\phi = -1$. Alt yarım uzayda ($z < 0$) $\cos\phi < 0$ olduğundan $\phi$ mutlaka $(\frac{\pi}{2}, \pi]$ aralığında olmalıdır; bu aralıkta $\tan\phi = -1$ sağlayan tek açı $\phi = \frac{3\pi}{4}$ ($135^\circ$)'tür. $-\frac{\pi}{4}$ ve $\frac{5\pi}{4}$ değerleri $\phi \in [0,\pi]$ tanım aralığının dışındadır!`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 13. hafta'
    },

    {
      id: 'trp-06',
      moduleId: 'triple-integrals',
      order: 6,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 3,
        sectionTitle: 'Küresel koordinatlar ve dV = ρ² sin φ dρ dφ dθ'
      },
      title: 'Kaydırılmış Küre (ρ = 2 cos φ) ve φ ∈ [0, π/2] Tuzağı',
      difficulty: 'zor',
      estimatedMinutes: 11,
      prerequisiteConcept: R`Küresel koordinatlarda değişken üst sınır $\rho(\phi)$ ve kutupsaldaki eksen dışı çember ($r = 2a\cos\theta$) mantığı`,
      conceptSummary: R`Merkezi orijinde değil de $(0,0,1)$ noktasında olan bir küre, küresel koordinatlarda sabit $\rho = 1$ değil **değişken $\rho = 2\cos\phi$** sınırını üretir. Bu sorunun can alıcı noktası, kürenin tamamının $z \ge 0$ bölgesinde kalması yüzünden $\phi$'nin $[0,\pi]$ yerine **$[0, \frac{\pi}{2}]$** ile sınırlandırılmasıdır; aksi hâlde gizli bir çift sayma tuzağına düşersin!`,
      prompt: R`Merkezi $(0,0,1)$ ve yarıçapı $1$ olan $x^2 + y^2 + (z - 1)^2 \le 1$ katı küresi $E$ üzerinde aşağıdaki üç katlı integrali hesapla.`,
      promptLatex: R`\iiint_E \sqrt{x^2 + y^2 + z^2}\,dV`,
      strategyCheck: {
        prompt: R`$x^2 + y^2 + (z - 1)^2 \le 1$ kaydırılmış küresinin küresel koordinatlardaki doğru $\rho$ ve $\phi$ sınırları hangisidir?`,
        options: [
          R`$0 \le \rho \le 1$ ve $0 \le \phi \le \pi$.`,
          R`$0 \le \rho \le 2\cos\phi$ ve $0 \le \phi \le \pi$.`,
          R`$0 \le \rho \le 2\sin\phi$ ve $0 \le \phi \le \pi$.`,
          R`$0 \le \rho \le 2\cos\phi$ ve $0 \le \phi \le \frac{\pi}{2}$.`
        ],
        correctIndex: 3,
        explanation: R`**Doğru strateji:** Karesini açınca $x^2 + y^2 + z^2 \le 2z \iff \rho^2 \le 2\rho\cos\phi \iff 0 \le \rho \le 2\cos\phi$ elde edilir. $\rho \ge 0$ koşulu $\cos\phi \ge 0$ gerektirir (geometrik olarak da tüm küre $z \ge 0$ üst yarım uzayında, orijinde $xy$-düzlemine teğettir!), bu yüzden $0 \le \phi \le \frac{\pi}{2}$ alınır. **En sık tuzak:** Alışkanlıkla $0 \le \phi \le \pi$ yazmak $(\frac{\pi}{2}, \pi]$ aralığında $\rho < 0$ üretir ve burada $\cos^4\phi$ çift kuvveti yüzünden cevabı gizlice **iki katına** ($\frac{16\pi}{5}$) çıkarır!`
      },
      steps: [
        {
          title: '1. Küre denklemini aç ve ρ(φ) sınırına dönüştür',
          math: R`x^2 + y^2 + (z - 1)^2 \le 1 \iff x^2 + y^2 + z^2 \le 2z \iff \rho^2 \le 2\rho\cos\phi \iff 0 \le \rho \le 2\cos\phi`,
          why: R`Merkezi $(0,0,1)$ ve yarıçapı $1$ olan bu kürenin en alt noktası $(0,0,0)$ orijini, en üst noktası $(0,0,2)$'dir. Orijinden $\phi$ açısıyla çıkan bir ışın kürenin içinden geçerken $\rho = 0$'da girer ve $\rho = 2\cos\phi$ yüzeyinden çıkar ($\phi = 0$'da çap $2$, $\phi \to \frac{\pi}{2}^-$ iken teğet uzunluk $0$'a iner).`,
          rule: R`Merkezi $(0,0,a)$ olup orijinde $xy$-düzlemine teğet olan $x^2 + y^2 + (z - a)^2 \le a^2$ küresi küreselde $0 \le \rho \le 2a\cos\phi$ ile tanımlanır.`,
          pitfall: R`Yarıçapı $1$ görünce doğrudan $0 \le \rho \le 1$ yazmak merkezi orijinde olan birim küreyi entegre etmektir; oysa bu küre orijinden $z = 2$'ye kadar uzanır.`
        },
        {
          title: '2. ρ ≥ 0 koşulundan φ aralığını [0, π/2] olarak kilitle',
          math: R`\rho = 2\cos\phi \ge 0 \ \text{ (ve } z \ge 0\text{)} \implies 0 \le \phi \le \frac{\pi}{2}, \qquad 0 \le \theta \le 2\pi`,
          why: R`Küresel koordinatta yarıçap $\rho$ negatif olamaz; ayrıca $x^2 + y^2 + (z - 1)^2 \le 1 \implies (z - 1)^2 \le 1 \implies 0 \le z \le 2$ olduğu için kürenin $z < 0$ alt yarım uzayında tek bir noktası bile yoktur! Bu nedenle $\phi$ ekvator düzlemi olan $\frac{\pi}{2}$'de durur.`,
          rule: R`Değişken $\rho \le g(\phi)$ sınırında $\phi$ aralığını asla ezbere $[0,\pi]$ alma; her zaman $g(\phi) \ge 0$ eşitsizliğini çözerek geçerli $\phi$ aralığını bul.`,
          pitfall: R`$\phi \in [0,\pi]$ yazmak bu soruda özellikle sinsi bir tuzaktır: $\rho$ integralinden gelen $\cos^4\phi$ pozitif kaldığı için sonuç $0$ çıkmaz, aksine tam iki katı ($\frac{16\pi}{5}$) çıkar ve hatayı gizler!`
        },
        {
          title: '3. İntegrali kur ve iç ρ integralini al',
          math: R`\begin{aligned}
\iiint_E \sqrt{x^2 + y^2 + z^2}\,dV &= \int_{0}^{2\pi} \int_{0}^{\pi/2} \int_{0}^{2\cos\phi} \rho \cdot \rho^2\sin\phi\,d\rho\,d\phi\,d\theta \\
&= \int_{0}^{2\pi} \int_{0}^{\pi/2} \sin\phi \left[\frac{\rho^4}{4}\right]_{0}^{2\cos\phi} d\phi\,d\theta = \int_{0}^{2\pi} \int_{0}^{\pi/2} 4\cos^4\phi\,\sin\phi\,d\phi\,d\theta
\end{aligned}`,
          why: R`$\sqrt{x^2 + y^2 + z^2} = \rho$ ifadesi $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ ile birleşip $\rho^3\sin\phi$ olur. $\rho$'nun üst sınırı $\phi$'ye bağlı olduğundan artık $\rho$ ve $\phi$ integralleri çarpım olarak ayrılamaz — mutlaka önce içteki $\rho$ integrali alınmalıdır.`,
          rule: R`Bir değişkenin sınırı başka bir değişkene bağlıysa (burada $\rho \le 2\cos\phi$) ayrılabilirlik kuralı uygulanmaz; içten dışa sırayla entegre edilir.`,
          pitfall: R`$(2\cos\phi)^4$ alırken $2^4 = 16$ kuvvetini unutup $2\cos^4\phi$ yazmak sonucu $8$ kat küçültür ($16/4 = 4$ kalmalıdır).`
        },
        {
          title: '4. u = cos φ dönüşümüyle sonucu tamamla ve ortalama ρ ile kontrol et',
          math: R`\begin{aligned}
u &= \cos\phi \implies du = -\sin\phi\,d\phi \quad \left(\phi = 0 \Rightarrow u = 1,\ \phi = \frac{\pi}{2} \Rightarrow u = 0\right), \\
I &= 2\pi \cdot 4 \int_{0}^{1} u^4\,du = 8\pi \left[\frac{u^5}{5}\right]_{0}^{1} = \frac{8\pi}{5}
\end{aligned}`,
          why: R`$dV$'den gelen $\sin\phi$ çarpanı $u = \cos\phi$ dönüşümünün tam türevidir! Fiziksel sağlama: birim kürenin hacmi $V = \frac{4\pi}{3}$'tür ve küre içinde orijine uzaklık $\rho \in [0, 2]$ aralığında değişir. Bulduğumuz değerin ortalama uzaklığı $\rho_{\text{ort}} = \frac{8\pi/5}{4\pi/3} = \frac{6}{5} = 1.2 \in (1, 2)$ çıkar; merkeze göre dışbükeylikten $\rho_{\text{ort}}$'nin $1$'in biraz üstünde olması tam geometrik beklentiyi doğrular!`,
          rule: R`$\cos^n\phi\,\sin\phi$ yapısında $u = \cos\phi$ dönüşümü $[0, \frac{\pi}{2}]$ aralığını doğrudan $[0, 1]$ aralığına taşır ve $\int_0^{\pi/2} \cos^n\phi\,\sin\phi\,d\phi = \frac{1}{n+1}$ verir.`
        }
      ],
      answerLatex: R`\iiint_E \sqrt{x^2 + y^2 + z^2}\,dV = \frac{8\pi}{5}`,
      takeaway: R`Orijinden geçen kaydırılmış küre $x^2 + y^2 + (z - a)^2 \le a^2$, küreselde **$0 \le \rho \le 2a\cos\phi$** ve **$0 \le \phi \le \frac{\pi}{2}$** demektir. Değişken $\rho(\phi)$ sınırıyla karşılaştığında ilk refleksin $\rho(\phi) \ge 0$ koşulundan $\phi$ aralığını kilitlemek olsun.`,
      followUpCheck: {
        prompt: R`Aynı $0 \le \rho \le 2\cos\phi$ küresinin **hacmini** ($f = 1$) hesaplarken bir öğrenci yanlışlıkla $\phi \in [0, \pi]$ alırsa hangi sonuçla karşılaşır ve bu neden anında bir alarmdır?`,
        options: [
          R`$\phi \in [0, \pi]$ alınca $\int_0^\pi \cos^3\phi\,\sin\phi\,d\phi = 0$ yüzünden $V = 0$ çıkar (anında alarm!); doğru aralık $\phi \in [0, \frac{\pi}{2}]$ ise $V = \frac{4\pi}{3}$ verir.`,
          R`$\phi \in [0, \pi]$ alınca hacim iki katı olan $\frac{8\pi}{3}$ çıkar; doğru aralık $\frac{4\pi}{3}$ verir.`,
          R`Hacim hesabında $\phi \in [0, \pi]$ ile $\phi \in [0, \frac{\pi}{2}]$ aynı $\frac{4\pi}{3}$ sonucunu verir, fark sadece $\sqrt{x^2+y^2+z^2}$ integrandındadır.`,
          R`$\phi \in [0, \pi]$ alınca $V = -\frac{4\pi}{3}$ çıkar; işaret ters döner.`
        ],
        correctIndex: 0,
        explanation: R`Hacim integralinde $\int_0^{2\cos\phi} \rho^2\,d\rho = \frac{8}{3}\cos^3\phi$ gelir; **tek kuvvet** $\cos^3\phi$ nedeniyle $(\frac{\pi}{2}, \pi]$ aralığında negatif katkı oluşur ve $[0, \frac{\pi}{2}]$ katkısını tamamen yok ederek $V = \frac{4\pi}{3}(1 - \cos^4\pi) = 0$ verir! Doğru aralık $[0, \frac{\pi}{2}]$ ise $V = \frac{4\pi}{3}(1 - 0) = \frac{4\pi}{3}$ birim küre hacmini eksiksiz verir.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 13. hafta'
    },

    {
      id: 'trp-07',
      moduleId: 'triple-integrals',
      order: 7,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 4,
        sectionTitle: 'Küre ve koni bölgelerinde doğru koordinat seçimi'
      },
      relatedSections: [0, 3],
      title: 'Gizli Kartezyen Sınırları Çözme ve Koordinat Seçimi',
      difficulty: 'zor',
      estimatedMinutes: 11,
      prerequisiteConcept: R`Kartezyen eşitsizliklerden 3B bölge okuma, silindirik ve küresel koordinat karşılaştırması`,
      conceptSummary: R`Final sınavlarında en çok zorlayan soru tipi, içi köklü sınırlarla dolu bir Kartezyen üç katlı integralin arkasına **gizlenmiş bir küre dilimini** tanımaktır. Burada sınırları dıştan içe okuyarak tam disk, yarım disk ve birinci sekizli ayrımını hatasız yapmayı ve hem bölgeye hem integranda göre doğru koordinat sistemini seçmeyi pekiştireceksin.`,
      prompt: R`Aşağıdaki yinelenen Kartezyen üç katlı integralin entegrasyon bölgesini çözümle ve en uygun koordinat sistemine geçerek integralin değerini hesapla.`,
      promptLatex: R`\int_{-2}^{2} \int_{0}^{\sqrt{4 - x^2}} \int_{0}^{\sqrt{4 - x^2 - y^2}} z\sqrt{x^2 + y^2 + z^2}\,dz\,dy\,dx`,
      strategyCheck: {
        prompt: R`Verilen sınırlar ve $z\sqrt{x^2 + y^2 + z^2}$ integrandı için en uygun koordinat sistemi ve tam bölge dilimi hangisidir?`,
        options: [
          R`Silindirik koordinatlar: $0 \le r \le 2$, $0 \le \theta \le 2\pi$, $0 \le z \le \sqrt{4 - r^2}$.`,
          R`Küresel koordinatlar: $0 \le \rho \le 2$, $0 \le \phi \le \frac{\pi}{2}$, $0 \le \theta \le \pi$ ($y \ge 0$ ve $z \ge 0$ olan çeyrek küre).`,
          R`Küresel koordinatlar: $0 \le \rho \le 2$, $0 \le \phi \le \frac{\pi}{2}$, $0 \le \theta \le 2\pi$ (üst yarım küre).`,
          R`Küresel koordinatlar: $0 \le \rho \le 2$, $0 \le \phi \le \frac{\pi}{2}$, $0 \le \theta \le \frac{\pi}{2}$ (birinci sekizli).`
        ],
        correctIndex: 1,
        explanation: R`**Doğru strateji:** Hem sınırlar orijin merkezli $2$ yarıçaplı kürenin bir dilimidir hem de integrand $\sqrt{x^2 + y^2 + z^2} = \rho$ içerdiğinden küresel koordinatlar tüm kökleri siler. Dış iki sınır $-2 \le x \le 2$ ve $0 \le y \le \sqrt{4 - x^2}$ bize $xy$-düzleminde **üst yarım diski** ($\theta \in [0, \pi]$), iç sınır $0 \le z \le \sqrt{4 - x^2 - y^2}$ ise üst yarım küreyi ($\phi \in [0, \frac{\pi}{2}]$) verir. **En sık tuzaklar:** $-2 \le x \le 2$ görüp $y \ge 0$ kısıtını atlayarak $\theta \in [0, 2\pi]$ yazmak veya $y, z \ge 0$ görüp $x < 0$ yarısını unutarak I. sekizli ($\theta \in [0, \frac{\pi}{2}]$) sanmak!`
      },
      steps: [
        {
          title: '1. Dış iki sınırdan xy-gölgesini ve θ aralığını oku',
          math: R`-2 \le x \le 2,\qquad 0 \le y \le \sqrt{4 - x^2} \iff x^2 + y^2 \le 4,\ y \ge 0 \implies 0 \le \theta \le \pi`,
          why: R`$y = \sqrt{4 - x^2}$ eğrisi $x^2 + y^2 = 4$ çemberinin yalnızca üst yayıdır ($y \ge 0$). $x$ değeri $-2$'den $+2$'ye kadar hem negatif hem pozitif tüm değerleri aldığı için $xy$-düzlemindeki gölge I. ve II. bölgeleri kapsayan **üst yarım disktir**; dolayısıyla azimut açısı $\theta$ tam $0$'dan $\pi$'ye gider.`,
          rule: R`Kartezyen sınırlarda $0 \le y \le \sqrt{R^2 - x^2}$ ile $-R \le x \le R$ üst yarım diski ($\theta \in [0,\pi]$), $0 \le x \le R$ ise yalnız I. bölge çeyrek diskini ($\theta \in [0,\frac{\pi}{2}]$) verir.`,
          pitfall: R`$-2 \le x \le 2$ simetrik aralığını görünce otomatik $\theta \in [0, 2\pi]$ yazmak $y < 0$ yarısını ekler ve cevabı iki katına çıkarır; tam tersi $y \ge 0, z \ge 0$ görüp I. sekizli ($\theta \in [0,\frac{\pi}{2}]$) sanmak cevabı yarıya düşürür!`
        },
        {
          title: '2. En iç z sınırından ρ ve φ aralıklarını belirle',
          math: R`0 \le z \le \sqrt{4 - x^2 - y^2} \iff x^2 + y^2 + z^2 \le 4,\ z \ge 0 \implies 0 \le \rho \le 2,\quad 0 \le \phi \le \frac{\pi}{2}`,
          why: R`$z = \sqrt{4 - x^2 - y^2}$ yüzeyi $x^2 + y^2 + z^2 = 4$ küresinin üst kubbesidir; alt sınır $z = 0$ olduğu için kürenin yalnızca üst yarısındayız ($0 \le \phi \le \frac{\pi}{2}$). Birinci adımdaki $\theta \in [0,\pi]$ ile birleşince $E$ tam olarak yarıçapı $2$ olan bir **çeyrek küre** olur.`,
          rule: R`$0 \le z \le \sqrt{R^2 - x^2 - y^2}$ sınırı küreselde her zaman $0 \le \rho \le R$ ve $0 \le \phi \le \frac{\pi}{2}$ demektir; $-\sqrt{\cdot} \le z \le +\sqrt{\cdot}$ ise $0 \le \phi \le \pi$ verir.`
        },
        {
          title: '3. İntegrandı küresele çevir ve dV ile çarp',
          math: R`z\sqrt{x^2 + y^2 + z^2}\,dV = (\rho\cos\phi)(\rho)\cdot\bigl(\rho^2\sin\phi\,d\rho\,d\phi\,d\theta\bigr) = \rho^4\sin\phi\cos\phi\,d\rho\,d\phi\,d\theta`,
          why: R`Silindirik koordinatta kalsaydık integrandda $z\sqrt{r^2 + z^2}$ kökü kalırdı; küreselde ise hem sınırlar tamamen sabit sayılara dönüştü hem de integrand $\rho^4$ ile $\sin\phi\cos\phi$ çarpımına ayrıldı! İşte koordinat seçiminin gücü hem bölgeye hem integranda aynı anda bakmaktan gelir.`,
          rule: R`Bölge orijin merkezli küre dilimi ve integrandda $\sqrt{x^2+y^2+z^2}$ varsa küresel dönüşüm tüm karekökleri silip integrali ayrılabilir hâle getirir.`,
          pitfall: R`$z = \rho\cos\phi$ ve $\sqrt{x^2+y^2+z^2} = \rho$ çarpımından gelen $\rho^2$'yi $dV = \rho^2\sin\phi$ ile çarpmayı eksik bırakıp $\rho^3$ yazmak ($\rho^4$ olmalı!) çok sık yapılan üs toplama hatasıdır.`
        },
        {
          title: '4. Ayrılabilir üç integrali hesaplayıp sonucu birleştir',
          math: R`\begin{aligned}
I &= \left(\int_{0}^{\pi} d\theta\right) \left(\int_{0}^{\pi/2} \sin\phi\cos\phi\,d\phi\right) \left(\int_{0}^{2} \rho^4\,d\rho\right) \\
&= \pi \cdot \left[\frac{\sin^2\phi}{2}\right]_{0}^{\pi/2} \cdot \left[\frac{\rho^5}{5}\right]_{0}^{2} = \pi \cdot \frac{1}{2} \cdot \frac{32}{5} = \frac{16\pi}{5}
\end{aligned}`,
          why: R`Üç sınır aralığı da sabit olduğundan çarpım ayrımı yasal ve anlıktır: $\theta$ integrali $\pi$, $\phi$ integrali $u = \sin\phi$ ile $\frac{1}{2}$ ve $\rho$ integrali $\frac{32}{5}$ verir. Hızlı kontrol: çeyrek kürenin hacmi $V = \frac{1}{4}\cdot\frac{4}{3}\pi(2^3) = \frac{8\pi}{3}$ ve integrand $0 \le z\rho \le 2\cdot 2 = 4$ olduğundan $0 < \frac{16\pi}{5} \approx 3.2\pi < 4\cdot\frac{8\pi}{3} \approx 10.67\pi$ aralığına rahatça oturur.`,
          rule: R`$\int_0^{\pi/2} \sin\phi\cos\phi\,d\phi = \frac{1}{2}$ değeri küresel integral sorularında sıkça çıkar; $u = \sin\phi$ veya $\frac{1}{2}\sin(2\phi)$ ile anında doğrulanabilir.`,
          pitfall: R`$\int_0^{\pi/2} \sin\phi\cos\phi\,d\phi$ hesabında $2$ paydasını unutup $1$ almak veya $\theta \in [0,\pi]$ yerine $2\pi$ kullanmak sonucu tam iki katı olan $\frac{32\pi}{5}$ çıkarır.`
        }
      ],
      answerLatex: R`\int_{-2}^{2} \int_{0}^{\sqrt{4 - x^2}} \int_{0}^{\sqrt{4 - x^2 - y^2}} z\sqrt{x^2 + y^2 + z^2}\,dz\,dy\,dx = \frac{16\pi}{5}`,
      takeaway: R`Köklü Kartezyen üç katlı integrali görünce önce üç soruyu sırayla sor: (1) **$x$ ve $y$'nin işaret kısıtları** hangi $\theta$ dilimini veriyor? (2) **$z$'nin alt/üst kökleri** paraboloid/silindir mi yoksa küre/koni mi? (3) İntegrandda $x^2+y^2$ (silindirik) mi yoksa $x^2+y^2+z^2$ (küresel) mi baskın?`,
      followUpCheck: {
        prompt: R`Aşağıdaki üç farklı üç katlı integral için **en uygun koordinat sistemi** eşleştirmesi hangisidir? **(I)** $z = x^2 + y^2$ paraboloidi ile $z = 5$ düzlemi arasında $\iiint_E z\,dV$; **(II)** $x^2 + y^2 + z^2 \le 1$ birim küresinde $\iiint_E e^{-(x^2 + y^2 + z^2)^{3/2}}\,dV$; **(III)** $x = 0$, $y = 0$, $z = 0$ ve $x + y + 2z = 4$ düzlemleriyle sınırlı dörtyüzlüde $\iiint_E (x + z)\,dV$.`,
        options: [
          R`(I) Küresel, (II) Silindirik, (III) Kartezyen`,
          R`(I) Silindirik, (II) Kartezyen, (III) Küresel`,
          R`(I) Silindirik, (II) Küresel, (III) Kartezyen`,
          R`(I) Kartezyen, (II) Küresel, (III) Silindirik`
        ],
        correctIndex: 2,
        explanation: R`**(I) Silindirik:** Paraboloid $z = r^2$ ve düz kapak $z = 5$ silindirikte polinom integralidir (küreselde $\rho = \cos\phi/\sin^2\phi$ karmaşası doğar). **(II) Küresel:** Orijin merkezli küre + $e^{-\rho^3}$ integrandı, $dV$'deki $\rho^2$ ile birleşip $u = \rho^3$ dönüşümünü anında açar (Kartezyen ve silindirikte kapalı ilkeli yoktur). **(III) Kartezyen:** Tüm sınırlar doğrusal düzlemlerdir, kutupsal/küresel dönüşüm düzlemleri gereksiz yere trigonometrik kesirlere boğar.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 13. hafta'
    },

    {
      id: 'trp-08',
      moduleId: 'triple-integrals',
      order: 8,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 0,
        sectionTitle: 'Dik koordinatlarda üç katlı integral ve izdüşüm'
      },
      title: R`Birinci Sekizlide Dörtyüzlü ($\frac{x}{2} + \frac{y}{3} + \frac{z}{6} = 1$) ve Sınır Okuma`,
      difficulty: 'kolay',
      estimatedMinutes: 7,
      prerequisiteConcept: R`Düzlemin eksen kesim noktaları ve Tip I üçgen bölgede iki katlı integral`,
      conceptSummary: R`Birinci sekizlide bir eğik düzlemin kestiği **dörtyüzlü** ($3x + 2y + z \le 6$), dik koordinatlarda üç katlı integral sınır kurmanın temel kalıbıdır. Bu soruda üç basamaklı izdüşüm zincirini ($z$ tavanını çöz $\to z = 0$ koyup 2B üçgen gölgeyi bul $\to y = 0$ koyup dış $x$ aralığını kilitle) refleks hâline getirecek ve sonucu hacim–sentroid formülüyle saniyeler içinde doğrulayacaksın.`,
      prompt: R`Birinci sekizlide ($x \ge 0,\ y \ge 0,\ z \ge 0$) $3x + 2y + z = 6$ düzlemi ile koordinat düzlemlerinin sınırladığı $E$ dörtyüzlüsü üzerinde aşağıdaki üç katlı integrali hesapla.`,
      promptLatex: R`\iiint_E x\,dV, \qquad E = \bigl\{(x,y,z) : x \ge 0,\ y \ge 0,\ z \ge 0,\ 3x + 2y + z \le 6\bigr\}`,
      strategyCheck: {
        prompt: R`$dz\,dy\,dx$ sırasında entegre ederken $3x + 2y + z \le 6$ dörtyüzlüsünün $xy$-düzlemindeki izdüşüm bölgesi $D_{xy}$ için **üst $y$ sınırı** nasıl bulunur?`,
        options: [
          R`Düzlemdeki $y$ eksen kesim noktası $y = 3$ olduğu için tüm $x \in [0,2]$ boyunca sabit $0 \le y \le 3$ alınır.`,
          R`$x = 0$ yazılıp $2y + z = 6$ elde edilir ve üst sınır $y = 3 - \frac{z}{2}$ olarak yazılır.`,
          R`Taban düzlemi $z = 0$ yerine konularak $3x + 2y \le 6$ üçgen gölgesi çıkarılır ve $0 \le y \le 3 - \frac{3}{2}x$ alınır.`,
          R`Üst yüzeydeki $z$ ifadesi bırakılıp $0 \le y \le 6 - 3x - z$ yazılır.`
        ],
        correctIndex: 2,
        explanation: R`**Doğru strateji:** Dörtyüzlünün $xy$-düzlemindeki en geniş gölgesi taban yüzü olan $z = 0$ kesitidir; $z = 0$ koyduğumuzda $3x + 2y \le 6 \iff y \le 3 - \frac{3}{2}x$ üçgenini elde ederiz. **En sık tuzaklar:** $[0,2]\times[0,3]$ dikdörtgenini almak üçgenin dışına taşar (orada $6 - 3x - 2y < 0$ olur!); $y$ sınırında $z$ bırakmak ise iç değişkeni dış sınıra sızdırdığı için geçersizdir.`
      },
      steps: [
        {
          title: R`1. Düzlemin eksen kesimlerini bul ve iç $z$ sınırını kur`,
          math: R`3x + 2y + z = 6 \iff \frac{x}{2} + \frac{y}{3} + \frac{z}{6} = 1, \qquad 0 \le z \le 6 - 3x - 2y`,
          why: R`Düzlem eksenleri $(2,0,0)$, $(0,3,0)$ ve $(0,0,6)$ noktalarında keser. Tabandan dikey ($+z$) çıkan her ışın $z = 0$ zemininden girer ve eğik tavan olan $z = 6 - 3x - 2y$ düzleminden çıkar.`,
          rule: R`Doğrusal düzlemle sınırlı birinci sekizli cisimlerinde en iç değişkeni düzlem denkleminden çekerek $0 \le z \le u(x,y)$ şeklinde yaz.`,
          pitfall: R`Eğik düzlemi dış integrale koymak (örneğin $z$ sınırını en dışa yazmak) integral sonucunun sayı değil fonksiyon çıkmasına yol açar; değişken içeren sınırlar mutlaka içte kalmalıdır.`
        },
        {
          title: R`2. Taban gölgesi $D_{xy}$ üçgenini $z = 0$ koyarak çıkar`,
          math: R`z = 0 \implies 3x + 2y \le 6 \implies 0 \le y \le 3 - \frac{3}{2}x, \qquad y = 0 \implies 0 \le x \le 2`,
          why: R`Dörtyüzlü $z$ arttıkça daraldığı için $xy$-düzlemindeki tam gölge, $z = 0$ zeminindeki dik üçgendir. Sabit bir $x \in [0, 2]$ için $y$, $x$-ekseninden ($y = 0$) eğik kenara ($y = 3 - \frac{3}{2}x$) kadar gider; $x$ ise $0$'dan $2$'ye uzanır.`,
          rule: R`Üç basamaklı projeksiyon kuralı: en içte $z$'yi çöz, orta sınır için $z = 0$ koyup $y$'yi çöz, en dış sabit sınır için $z = y = 0$ koyup $x$'i çöz.`,
          pitfall: R`Üçgen taban yerine $[0,2]\times[0,3]$ dikdörtgenini alırsan $3x + 2y > 6$ kalan yarım dikdörtgende $6 - 3x - 2y < 0$ çıkar ve integral $-6$ gibi **negatif** bir değer verir — $x \ge 0$ iken negatif sonuç anında sınır hatası alarmıdır!`
        },
        {
          title: R`3. Yinelenen integrali kur ve iç $z$ integralini al`,
          math: R`\iiint_E x\,dV = \int_{0}^{2} \int_{0}^{3 - \frac{3}{2}x} \int_{0}^{6 - 3x - 2y} x\,dz\,dy\,dx = \int_{0}^{2} \int_{0}^{3 - \frac{3}{2}x} x(6 - 3x - 2y)\,dy\,dx`,
          why: R`İntegrand olan $x$ iç $z$ integraline göre sabit olduğundan doğrudan dışarı çıkar ve $z$ integrali sadece tavan yüksekliği olan $(6 - 3x - 2y)$ çarpanını getirir.`,
          rule: R`İntegrand en iç değişkenden bağımsızsa $\int_0^{h(x,y)} g(x,y)\,dz = g(x,y)\,h(x,y)$ olarak tek hamlede 2B integrale inilir.`
        },
        {
          title: R`4. Orta $y$ integralinde ortak çarpanı görerek temiz kareye indirge`,
          math: R`\begin{aligned}
\int_{0}^{3 - \frac{3}{2}x} (6 - 3x - 2y)\,dy &= \Bigl[(6 - 3x)y - y^2\Bigr]_{0}^{3 - \frac{3}{2}x} \\
&= 2\left(3 - \frac{3}{2}x\right)^2 - \left(3 - \frac{3}{2}x\right)^2 = \left(3 - \frac{3}{2}x\right)^2 = \frac{9}{4}(2 - x)^2
\end{aligned}`,
          why: R`Buradaki $6 - 3x = 2\bigl(3 - \frac{3}{2}x\bigr)$ ilişkisi rastlantı değildir: $y$ üst sınırında integrand tam $0$ olduğu için doğrusal fonksiyonun üçgen alanı doğrudan tabanın karesiyle orantılı çıkar. Bu çarpanlara ayırma kesir karmaşasını tamamen önler.`,
          rule: R`Üst sınırda sıfırlanan $\int_0^L (2L - 2y)\,dy$ türü doğrusal integraller her zaman $L^2$'ye eşittir.`,
          pitfall: R`$\bigl(3 - \frac{3}{2}x\bigr)^2$ ifadesinden $3/2$ ortak çarpanını dışarı alırken karesini almayı unutmak ($\frac{9}{4}$ yerine $\frac{3}{2}$ yazmak) ya da dışarıda bekleyen $x$ çarpanını düşürmek (ki bu $V(E) = 6$ hacmini verir!) sonucu bozar.`
        },
        {
          title: R`5. Dış $x$ integralini bitir ve hacim–sentroid sağlaması yap`,
          math: R`\iiint_E x\,dV = \frac{9}{4} \int_{0}^{2} x(4 - 4x + x^2)\,dx = \frac{9}{4}\left[2x^2 - \frac{4}{3}x^3 + \frac{x^4}{4}\right]_{0}^{2} = \frac{9}{4}\left(8 - \frac{32}{3} + 4\right) = \frac{9}{4} \cdot \frac{4}{3} = 3`,
          why: R`Eksen kesimleri $a = 2,\ b = 3,\ c = 6$ olan birinci sekizli dörtyüzlüsünün hacmi $V = \frac{1}{6}abc = 6$ ve homojen ağırlık merkezi $\bigl(\frac{a}{4}, \frac{b}{4}, \frac{c}{4}\bigr) = \bigl(\frac{1}{2}, \frac{3}{4}, \frac{3}{2}\bigr)$'dir. Dolayısıyla $\iiint_E x\,dV = \bar{x}\cdot V = \frac{1}{2}\cdot 6 = 3$ bağımsız geometrik doğrulama verir!`,
          rule: R`Eksen kesimleri $(a,b,c)$ olan dörtyüzlüde $V = \frac{abc}{6}$ ve $\bar{x} = \frac{a}{4}$ ilişkisi, üç katlı polinom hesabını anında kontrol etmeni sağlar.`
        }
      ],
      answerLatex: R`\iiint_E x\,dV = 3`,
      takeaway: R`Dörtyüzlüde üç katlı integral kurarken üç kademeli sırayı şaşırma: en içte **düzlemden $z$'yi çek**, ortada **$z = 0$ koyup 2B üçgen gölgesinden $y$'yi çek**, en dışta **$z = y = 0$ koyup sabit $x$ aralığını** yaz; sonunda $\frac{abc}{6}$ hacmiyle mutlaka sağlama yap.`,
      followUpCheck: {
        prompt: R`Aynı $E = \{x,y,z \ge 0,\ 3x + 2y + z \le 6\}$ dörtyüzlüsü üzerindeki $\iiint_E x\,dV$ integralini bu kez **$dx\,dz\,dy$** sırasında (en dışta $y$, ortada $z$, en içte $x$) yazmak istersen doğru sınırlar hangisidir?`,
        options: [
          R`$\displaystyle\int_0^3 \int_0^{6 - 3x} \int_0^{2 - \frac{2}{3}y - \frac{1}{3}z} x\,dx\,dz\,dy$`,
          R`$\displaystyle\int_0^3 \int_0^{6 - 2y} \int_0^{2 - \frac{2}{3}y - \frac{1}{3}z} x\,dx\,dz\,dy$`,
          R`$\displaystyle\int_0^2 \int_0^{6 - 2y} \int_0^{6 - 3x - 2y} x\,dx\,dz\,dy$`,
          R`$\displaystyle\int_0^3 \int_0^6 \int_0^{2 - \frac{2}{3}y - \frac{1}{3}z} x\,dx\,dz\,dy$`
        ],
        correctIndex: 1,
        explanation: R`En içte $3x \le 6 - 2y - z \implies 0 \le x \le 2 - \frac{2}{3}y - \frac{1}{3}z$ gelir. $yz$-düzlemindeki izdüşüm için $x = 0$ koyarız: $2y + z \le 6 \implies 0 \le z \le 6 - 2y$. En dış $y$ için $x = z = 0 \implies 0 \le y \le 3$ bulunur (bu sırada hesaplandığında da sonuç tam olarak $3$ çıkar!). İlk seçenekte ortadaki $z$ sınırında iç değişken $x$ kaldığı için, son seçenekte ise $yz$-gölgesi üçgen yerine dikdörtgen alındığı için hatalıdır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 12. hafta'
    },

    {
      id: 'trp-09',
      moduleId: 'triple-integrals',
      order: 9,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 4,
        sectionTitle: 'Küre ve koni bölgelerinde doğru koordinat seçimi'
      },
      relatedSections: [3],
      title: R`Klasik Dondurma Külahı ($\rho \le 3,\ \phi \le \frac{\pi}{4}$) ve Orijin Tekilliğinin İptali`,
      difficulty: 'kolay',
      estimatedMinutes: 7,
      prerequisiteConcept: R`Thomas küresel koordinatları ($\phi \in [0,\pi]$ $+z$-ekseninden ölçülür) ve ayrılabilir üç katlı integraller`,
      conceptSummary: R`Orijin merkezli bir küre ile orijinden çıkan bir koninin kesişimi ("dondurma külahı"), küresel koordinatların en parlak zaferidir: hem bölge tamamen **sabit sınırlı bir kutuya** dönüşür hem de hacim elemanındaki $\rho^2$ çarpanı integranttaki $1/\rho^2$ orijin tekilliğini tamamen yok eder.`,
      prompt: R`$x^2 + y^2 + z^2 \le 9$ küresinin içinde ve $z \ge \sqrt{x^2 + y^2}$ üst konisinin yukarısında kalan $E$ "dondurma külahı" bölgesinde aşağıdaki üç katlı integrali hesapla.`,
      promptLatex: R`\iiint_E \frac{1}{x^2 + y^2 + z^2}\,dV, \qquad E = \bigl\{(x,y,z) : x^2 + y^2 + z^2 \le 9,\ z \ge \sqrt{x^2 + y^2}\bigr\}`,
      strategyCheck: {
        prompt: R`Bu soruda küresel koordinatlar silindirik koordinatlara kıyasla neden açık ara üstündür ve $(0,0,0)$ orijinindeki $\frac{1}{x^2 + y^2 + z^2}$ tekilliğine ne olur?`,
        options: [
          R`Küreselde bölge sabit $[0,3] \times [0,\frac{\pi}{4}] \times [0,2\pi]$ kutusuna dönüşür ve $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ içindeki $\rho^2$ çarpanı $\frac{1}{\rho^2}$ tekilliğini tamamen sadeleştirir.`,
          R`Silindirikte bölge $r \le 3$ diskidir ama küreselde $\rho = 9$ olduğu için küresel daha kolaydır.`,
          R`$(0,0,0)$ noktası $E$ içinde olduğundan integral her koordinat sisteminde ıraksar ($+\infty$).`,
          R`Küreselde $\frac{1}{\rho^2}$ sadeleşmez ama koni $z = r$ olarak doğrusal kalır.`
        ],
        correctIndex: 0,
        explanation: R`**Doğru strateji:** Küre $\rho \le 3$ ve koni $\phi \le \frac{\pi}{4}$ sınırlarının ikisi de küreselde sabittir; üstelik $\frac{1}{\rho^2}\cdot(\rho^2\sin\phi) = \sin\phi$ ile orijindeki $1/\rho^2$ tekilliği kusursuz biçimde iptal olur! Silindirikte ise $\frac{r}{r^2 + z^2}$ integrandı $\arctan(z/r)$ üretir ve kesişim yarıçapı $r = \frac{3}{\sqrt{2}}$ ile uğraştırır. **En sık tuzak:** $1/0$ görünce hemen ıraksak sanmak veya $\rho^2 \le 9$ yerine $\rho \le 9$ okumaktır.`
      },
      steps: [
        {
          title: R`1. Küre ve koniyi Thomas küresel kutusuna çevir`,
          math: R`\begin{aligned}
x^2 + y^2 + z^2 \le 9 &\iff \rho^2 \le 9 \iff 0 \le \rho \le 3, \\
z \ge \sqrt{x^2 + y^2} &\iff \rho\cos\phi \ge \rho\sin\phi\ (z \ge 0) \iff \tan\phi \le 1 \iff 0 \le \phi \le \frac{\pi}{4}
\end{aligned}`,
          why: R`Koni yüzeyi $z = \sqrt{x^2 + y^2}$, $+z$-ekseniyle tam $45^\circ$ ($\phi = \frac{\pi}{4}$) açı yapar. $z \ge \sqrt{x^2 + y^2}$ koşulu koninin **içini** (yani $+z$-eksenine daha yakın olan dondurma külahını) seçer; dolayısıyla $\phi$ değeri $0$'dan $\frac{\pi}{4}$'e, tam dönel simetriden $\theta$ ise $0$'dan $2\pi$'ye gider.`,
          rule: R`Thomas konvansiyonunda $+z$-eksenini saran koni içi ($z \ge k\sqrt{x^2 + y^2}$) her zaman $0 \le \phi \le \arctan(1/k)$ aralığıdır.`,
          pitfall: R`$x^2 + y^2 + z^2 \le 9$ eşitsizliğinde karekök almayı unutup $0 \le \rho \le 9$ yazmak sonucu tam $3$ katına ($9\pi(2 - \sqrt{2})$) şişirir; $\frac{\pi}{4} \le \phi \le \frac{\pi}{2}$ almak ise koninin içini değil dışındaki eteği ($3\pi\sqrt{2}$) hesaplar.`
        },
        {
          title: R`2. İntegrandı dönüştür ve $\rho^2$ ile tekilliği iptal et`,
          math: R`\frac{1}{x^2 + y^2 + z^2}\,dV = \frac{1}{\rho^2} \cdot \bigl(\rho^2\sin\phi\,d\rho\,d\phi\,d\theta\bigr) = \sin\phi\,d\rho\,d\phi\,d\theta`,
          why: R`3B uzayda orijin çevresindeki küresel kabuk hacmi $4\pi\rho^2\,d\rho$ hızıyla küçülür; bu $\rho^2$ ağırlığı $1/\rho^2$ büyümesini tam olarak dengeler. Sonuçta geriye ne $\rho$ ne de karekök kalır — yalnızca saf $\sin\phi$!`,
          rule: R`Küresel koordinatta $\frac{1}{\rho^2}\,dV = \sin\phi\,d\rho\,d\phi\,d\theta$ olduğundan $1/\rho^2$ türü orijin tekillikleri 3B'de tamamen integrallenebilirdir.`,
          pitfall: R`Hacim elemanındaki $\sin\phi$ çarpanını unutmak ($1\,d\rho\,d\phi\,d\theta$ yazmak) $\frac{3\pi^2}{2}$ gibi $\pi^2$'li yanlış bir sonuca götürür.`
        },
        {
          title: R`3. Sabit sınırlı integrali üç tek katlı çarpıma ayır`,
          math: R`\iiint_E \frac{1}{x^2 + y^2 + z^2}\,dV = \left(\int_{0}^{2\pi} d\theta\right)\left(\int_{0}^{\pi/4} \sin\phi\,d\phi\right)\left(\int_{0}^{3} 1\,d\rho\right)`,
          why: R`Hem üç sınır aralığı da sabit sayılardan oluşur hem de integrand $1 \cdot \sin\phi \cdot 1$ biçiminde değişkenlerine tamamen ayrılır. Bu yüzden iç içe hesap yapmak yerine üç basit 1B integrali çarpabiliriz.`,
          rule: R`Küresel kutu $[a,b] \times [\phi_1,\phi_2] \times [\theta_1,\theta_2]$ üzerinde çarpım biçimindeki her integrand üç ayrı 1B integralin çarpımı olarak hesaplanır.`
        },
        {
          title: R`4. Çarpımı hesapla ve tam küre oranıyla sağlama yap`,
          math: R`\iiint_E \frac{1}{x^2 + y^2 + z^2}\,dV = (2\pi)\cdot\Bigl[-\cos\phi\Bigr]_{0}^{\pi/4}\cdot 3 = 6\pi\left(-\frac{\sqrt{2}}{2} + 1\right) = 3\pi(2 - \sqrt{2})`,
          why: R`Alt sınırda $\cos 0 = 1$ olduğu için $-\cos\frac{\pi}{4} - (-\cos 0) = 1 - \frac{\sqrt{2}}{2} > 0$ çıkar. Sağlama: yarıçapı $3$ olan tam kürede $\iiint_{B_3} \frac{1}{\rho^2}\,dV = 4\pi \cdot 3 = 12\pi$'dir; külahın katı açı oranı $\frac{2\pi(1 - \sqrt{2}/2)}{4\pi} = \frac{2 - \sqrt{2}}{4}$ olduğundan $\frac{2 - \sqrt{2}}{4}\cdot 12\pi = 3\pi(2 - \sqrt{2})$ birebir tutar!`,
          rule: R`$\int_0^{\phi_0} \sin\phi\,d\phi = 1 - \cos\phi_0$ ifadesinde $\cos 0 = 1$ terimini asla sıfır sanma.`,
          pitfall: R`$\cos 0 = 0$ gibi anlık bir refleks hatası yaparsan integral $-3\pi\sqrt{2} < 0$ çıkar; kesin pozitif bir fonksiyonun integrali asla negatif olamaz.`
        }
      ],
      answerLatex: R`\iiint_E \frac{1}{x^2 + y^2 + z^2}\,dV = 3\pi(2 - \sqrt{2})`,
      takeaway: R`Orijin merkezli küre + orijinden çıkan koni gördüğün anda ilk tercihin **küresel koordinatlar** olsun: sınırlar sabit kutuya dönüşür ve $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ içindeki $\rho^2$ çarpanı $1/\rho^2$ tekilliğini bile tek satırda çözer.`,
      followUpCheck: {
        prompt: R`Aynı $E = \{x^2 + y^2 + z^2 \le 9,\ z \ge \sqrt{x^2 + y^2}\}$ dondurma külahının **hacmi** $V = \iiint_E 1\,dV$ kaçtır?`,
        options: [
          R`$3\pi(2 - \sqrt{2})$`,
          R`$18\pi(2 - \sqrt{2})$`,
          R`$9\pi\sqrt{2}$`,
          R`$9\pi(2 - \sqrt{2})$`
        ],
        correctIndex: 3,
        explanation: R`Hacim için integrand $1$ olduğundan $V = \left(\int_0^{2\pi} d\theta\right)\left(\int_0^{\pi/4}\sin\phi\,d\phi\right)\left(\int_0^3 \rho^2\,d\rho\right) = (2\pi)\left(1 - \frac{\sqrt{2}}{2}\right)\left[\frac{\rho^3}{3}\right]_0^3 = 18\pi\left(1 - \frac{\sqrt{2}}{2}\right) = 9\pi(2 - \sqrt{2})$ bulunur. (Silindirik kontrolde de $\int_0^{2\pi}\int_0^{3/\sqrt{2}}\int_r^{\sqrt{9-r^2}} r\,dz\,dr\,d\theta = 9\pi(2 - \sqrt{2})$ çıkar; tam küre hacmi $36\pi$'nin $\frac{2-\sqrt{2}}{4}$ katıdır!)`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 13. hafta'
    },

    {
      id: 'trp-10',
      moduleId: 'triple-integrals',
      order: 10,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 0,
        sectionTitle: 'Dik koordinatlarda üç katlı integral ve izdüşüm'
      },
      title: R`3B Kama Bölgesinde Sıra Değiştirme ($dz\,dy\,dx \to dz\,dx\,dy$)`,
      difficulty: 'orta',
      estimatedMinutes: 9,
      prerequisiteConcept: R`İki katlı integralde sıra değiştirme (Tip I $\leftrightarrow$ Tip II) ve $u$-dönüşümü`,
      conceptSummary: R`İki katlı integraldeki sıra değiştirme fikri 3B'de iki aşamalı bir kilide dönüşebilir: burada ilk $dz$ integralini alsan bile geride kalan $2y e^{y^3}$ ifadesi hâlâ **ilkel fonksiyonu olmayan** bir integraldir. $y^3$ türevinin ihtiyaç duyduğu ikinci $y$ çarpanını açığa çıkarmak için 3B kama bölgesinde dış $dy\,dx$ sırasını **$dx\,dy$** olarak çevireceksin.`,
      prompt: R`Aşağıdaki yinelenen üç katlı integralin entegrasyon bölgesini çözümleyip uygun integrasyon sırasına geçerek değerini hesapla.`,
      promptLatex: R`\int_{0}^{1} \int_{x}^{1} \int_{0}^{2y} e^{y^3}\,dz\,dy\,dx`,
      strategyCheck: {
        prompt: R`İçteki $dz$ integralini alıp $\int_0^1 \int_x^1 2y e^{y^3}\,dy\,dx$ elde ettikten sonra hesap neden hâlâ tıkanır ve hangi sıra değişikliği $u = y^3$ dönüşümünün kilidini açar?`,
        options: [
          R`$2y e^{y^3}$ ifadesi doğrudan $u = y^3$ ile entegre edilir; sıra değiştirmeye gerek yoktur.`,
          R`Sınırlar doğrudan yer değiştirilip $\int_0^1 \int_y^1 2y e^{y^3}\,dx\,dy$ yazılır.`,
          R`$z$ değişkeni en dışa alınarak $\int_0^2 \int_0^1 \int_x^1 e^{y^3}\,dy\,dx\,dz$ yazılır.`,
          R`$u = y^3$ için $du = 3y^2\,dy$ gerektiğinden $2y e^{y^3}$ ifadesinde bir $y$ çarpanı eksiktir; $0 \le x \le y \le 1$ üçgeninde $dx\,dy$ sırasına geçilince $\int_0^y dx = y$ ikinci $y$ çarpanını üretir.`
        ],
        correctIndex: 3,
        explanation: R`**Doğru strateji:** $\int 2y e^{y^3}\,dy$ temel fonksiyonlarla yazılamaz çünkü $e^{y^3}$'ün yanına $y^2$ gerekir! Bölge $E = \{0 \le x \le y \le 1,\ 0 \le z \le 2y\}$ olduğundan $z$ sınırları $x$'ten bağımsızdır; $xy$-üçgenini $0 \le y \le 1,\ 0 \le x \le y$ diye çevirdiğimizde $dx$ integrali $y$ getirip $2y^2 e^{y^3}$ oluşturur. **En sık tuzak:** Sınırları çizmeden $\int_0^1 \int_y^1 dx\,dy$ diye körlemesine çevirmektir (hem yanlış üçgeni alır hem $2y(1-y)e^{y^3}$ ile yine tıkanır!).`
      },
      steps: [
        {
          title: R`1. İç $z$ integralini al ve $dy$ tıkanmasını teşhis et`,
          math: R`\int_{0}^{1} \int_{x}^{1} \left[\int_{0}^{2y} e^{y^3}\,dz\right] dy\,dx = \int_{0}^{1} \int_{x}^{1} 2y\,e^{y^3}\,dy\,dx`,
          why: R`İç $z$ integralinde $e^{y^3}$ sabit davrandığı için tek satırda $2y e^{y^3}$ elde ederiz. Ancak hemen sonraki $dy$ adımında $u = y^3 \implies du = 3y^2\,dy$ gerekirken elimizde yalnız $2y$ vardır; dolayısıyla $\int 2y e^{y^3}\,dy$ tıkanır ve ikinci bir $y$ çarpanı üretecek sıra değişikliğine ihtiyacımız olur.`,
          rule: R`$e^{y^n}$ biçimli bir integrand $y^{n-1}$ çarpanını ister; eksik $y$ kuvveti çoğu zaman önce $x$ (veya $z$) yönünde entegre edilerek elde edilir.`,
          pitfall: R`$\int e^{y^3}\,dy = \frac{e^{y^3}}{3y^2}$ yazmak (değişken olan $3y^2$'yi sabit gibi paydaya indirmek) kalkülüsteki en tehlikeli temel hatadır; türevini alırsan bölüm kuralından bambaşka bir ifade çıkar.`
        },
        {
          title: R`2. 3B kama bölgesini ve $xy$-üçgenini yeniden oku`,
          math: R`E = \bigl\{(x,y,z) : 0 \le x \le 1,\ x \le y \le 1,\ 0 \le z \le 2y\bigr\} \iff 0 \le y \le 1,\quad 0 \le x \le y,\quad 0 \le z \le 2y`,
          why: R`Dış iki eşitsizlik $0 \le x \le y \le 1$, köşeleri $(0,0)$, $(0,1)$ ve $(1,1)$ olan üst üçgeni tanımlar. Sabit bir $y \in [0,1]$ için yatay ok $x = 0$ ekseninden girer ve $x = y$ köşegeninden çıkar; üstelik $0 \le z \le 2y$ tavanı $x$'e hiç bağlı olmadığı için $dx$ ile $dy$ yer değiştirirken $z$ sınırları hiç bozulmaz!`,
          rule: R`Üç katlı integralde $z$ sınırları $x$'e bağlı değilse $dz\,dy\,dx \to dz\,dx\,dy$ değişimi tamamen $xy$-gölgesindeki 2B sıra değiştirme işlemine indirgenir.`,
          pitfall: R`Eşitsizlik zincirini yazmadan $x$ ve $y$ sınırlarını aynen takas edip $\int_0^1 \int_y^1 \dots dx\,dy$ yazmak alt üçgene ($0 \le y \le x \le 1$) geçer ve tıkanmayı da çözmez.`
        },
        {
          title: R`3. $dz\,dx\,dy$ sırasına geç ve yeni iç $x$ integralini al`,
          math: R`\int_{0}^{1} \int_{0}^{y} \int_{0}^{2y} e^{y^3}\,dz\,dx\,dy = \int_{0}^{1} \int_{0}^{y} 2y\,e^{y^3}\,dx\,dy = \int_{0}^{1} 2y^2 e^{y^3}\,dy`,
          why: R`İç $x$ integralinde $2y e^{y^3}$ sabit olduğu için $\int_0^y 1\,dx = y$ çarpanını verir ve ifadeyi tam olarak $2y^2 e^{y^3}$ hâline getirir. Böylece $u = y^3$ dönüşümünün eksik parçası kendiliğinden yerine oturur!`,
          rule: R`Sıra değiştirdikten sonra $x$ integralinin ürettiği uzunluk ($y - 0 = y$), dış integraldeki $y$ kuvvetini bir artırarak zincir kuralını tamamlar.`
        },
        {
          title: R`4. $u = y^3$ dönüşümüyle dış $y$ integralini hesapla`,
          math: R`u = y^3 \implies du = 3y^2\,dy \quad (y = 0 \Rightarrow u = 0,\ y = 1 \Rightarrow u = 1), \qquad \int_{0}^{1} 2y^2 e^{y^3}\,dy = \frac{2}{3}\int_{0}^{1} e^u\,du = \frac{2}{3}\bigl[e^u\bigr]_{0}^{1} = \frac{2(e - 1)}{3}`,
          why: R`$y^2\,dy = \frac{du}{3}$ yerine konulunca integral en temel üstel formüle iner. $u = 0$ alt sınırında $e^0 = 1$ olduğunu korumak sonucu tam değerine oturtur.`,
          rule: R`$\int_0^1 e^u\,du = e - 1$'dir; alt sınırdaki $e^0 = 1$ terimi hiçbir zaman sıfırlanmaz.`,
          pitfall: R`$du = 3y^2\,dy$ içindeki $\frac{1}{3}$ katsayısını unutmak sonucu $2(e - 1) \approx 3.44$ yapar — oysa bir sonraki adımdaki hacim üst sınırına göre cevap $1.81$'i geçemez!`
        },
        {
          title: R`5. Kama hacmiyle alt/üst sınır kontrolü yap`,
          math: R`V(E) = \int_{0}^{1} \int_{0}^{y} 2y\,dx\,dy = \int_{0}^{1} 2y^2\,dy = \frac{2}{3}, \qquad 1 \le e^{y^3} \le e \implies \frac{2}{3} \le I \le \frac{2e}{3}`,
          why: R`Kamanın hacmi $V(E) = \frac{2}{3} \approx 0.67$ olup bölgede $1 \le e^{y^3} \le e \approx 2.72$ olduğundan integral değeri $\frac{2}{3} \approx 0.67$ ile $\frac{2e}{3} \approx 1.81$ arasında olmak zorundadır. Bulduğumuz $\frac{2(e - 1)}{3} \approx 1.15$ değeri bu pencerenin tam ortasındadır!`,
          rule: R`Üstel integrandlı her sıra değiştirme sorusunda $m\cdot V(E) \le I \le M\cdot V(E)$ sandviç kontrolü, unutulan katsayıları ($\frac{1}{3}$ gibi) anında yakalar.`
        }
      ],
      answerLatex: R`\int_{0}^{1} \int_{x}^{1} \int_{0}^{2y} e^{y^3}\,dz\,dy\,dx = \frac{2(e - 1)}{3}`,
      takeaway: R`Üç katlı integralde ilk $dz$ adımı yetmeyip $dy$ tıkandığında panikleme: tüm 3B eşitsizlik sistemini ($0 \le x \le y \le 1,\ 0 \le z \le 2y$) yaz, hangi değişkeni öne alınca eksik türev çarpanının ($y^2$) doğacağını gör ve sınırları o yeni sıraya göre kur.`,
      followUpCheck: {
        prompt: R`Aynı $E = \{0 \le x \le y \le 1,\ 0 \le z \le 2y\}$ 3B kama cisminin hacmini ($V = \iiint_E 1\,dV$) bu kez **$z$ en dışta** olacak şekilde **$dx\,dy\,dz$** sırasında yazarsan doğru integral ve değeri hangisi olur?`,
        options: [
          R`$\displaystyle\int_0^2 \int_{z/2}^{1} \int_0^{y} 1\,dx\,dy\,dz = \frac{2}{3}$`,
          R`$\displaystyle\int_0^2 \int_0^{z/2} \int_0^{y} 1\,dx\,dy\,dz = \frac{2}{3}$`,
          R`$\displaystyle\int_0^1 \int_{z/2}^{1} \int_0^{y} 1\,dx\,dy\,dz = \frac{1}{3}$`,
          R`$\displaystyle\int_0^2 \int_{z/2}^{1} \int_y^{1} 1\,dx\,dy\,dz = \frac{2}{3}$`
        ],
        correctIndex: 0,
        explanation: R`Eşitsizliklerden $0 \le z \le 2y$ ve $y \le 1$ olduğundan $z$ en dışta $0$'dan $2$'ye gider ($z_{\max} = 2\cdot 1 = 2$). Sabit bir $z \in [0, 2]$ için $2y \ge z \iff y \ge \frac{z}{2}$ olduğundan orta sınır $\frac{z}{2} \le y \le 1$ olur; en içte $0 \le x \le y$ korunur. Hesap kontrolü: $\int_0^2 \int_{z/2}^1 y\,dy\,dz = \int_0^2 \bigl(\frac{1}{2} - \frac{z^2}{8}\bigr)\,dz = \bigl[\frac{z}{2} - \frac{z^3}{24}\bigr]_0^2 = 1 - \frac{1}{3} = \frac{2}{3} = V(E)$!`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 12. hafta'
    },

    {
      id: 'trp-11',
      moduleId: 'triple-integrals',
      order: 11,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 2,
        sectionTitle: 'Silindirik koordinatlarda üç katlı integral'
      },
      title: R`Eksen Dışı Silindirik Bölge (Viviani Cismi) ve $\sqrt{\sin^2\theta} = |\sin\theta|$ Tuzağı`,
      difficulty: 'orta',
      estimatedMinutes: 10,
      prerequisiteConcept: R`Kutupsal eksen dışı çember ($r = 2a\cos\theta$), silindirik hacim ve $\int \sin^3\theta\,d\theta$ hesabı`,
      conceptSummary: R`Merkezi $(1,0)$ olan bir dik silindirin yarıçapı $2$ olan üst yarım küreden kestiği **Viviani cismi**, çok değişkenli kalkülüsün en meşhur cebirsel tuzağını barındırır: $\sqrt{4 - 4\cos^2\theta} = 2|\sin\theta|$ ifadesinde mutlak değeri unutmak negatif açı yarısında integralin gizlice sıfırlanmasına ve cevabın **fiziksel olarak imkânsız** büyüklüğe çıkmasına yol açar!`,
      prompt: R`$x^2 + y^2 \le 2x$ eksen dışı silindirinin içinde ve $0 \le z \le \sqrt{4 - x^2 - y^2}$ üst yarım küresinin altında kalan $E$ Viviani cisminin hacmini hesapla.`,
      promptLatex: R`V = \iiint_E 1\,dV, \qquad E = \bigl\{(x,y,z) : x^2 + y^2 \le 2x,\ 0 \le z \le \sqrt{4 - x^2 - y^2}\bigr\}`,
      strategyCheck: {
        prompt: R`$x^2 + y^2 \le 2x$ tabanının kutupsal sınırları nedir ve $\sqrt{4 - 4\cos^2\theta}$ adımından önce neden simetriyle $2\int_0^{\pi/2}$ yazmak hayati önem taşır?`,
        options: [
          R`$0 \le r \le 2$, $0 \le \theta \le 2\pi$ alınır; simetri kullanmaya gerek yoktur.`,
          R`$0 \le r \le 2\cos\theta$, $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ alınır; $y \to -y$ simetrisiyle $2\int_0^{\pi/2}$ yazmak $\sin\theta \ge 0$ olmasını garanti ederek $\sqrt{\sin^2\theta} = |\sin\theta|$ işaret hatasını önler.`,
          R`$0 \le r \le 2\cos\theta$, $0 \le \theta \le \pi$ alınır; bu aralıkta $\sin\theta \ge 0$ olduğundan mutlak değer gerekmez.`,
          R`$0 \le r \le 2\sin\theta$, $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ alınır; $\sin^3\theta$ tek olduğundan sıfırlanır.`
        ],
        correctIndex: 1,
        explanation: R`**Doğru strateji:** $x^2 + y^2 \le 2x \iff (x-1)^2 + y^2 \le 1$ çemberi sağ yarı düzlemdedir ($x \ge 0$); kutupsalda $r^2 \le 2r\cos\theta \implies 0 \le r \le 2\cos\theta$ ve $\cos\theta \ge 0 \implies -\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ olur. Hem cisim $xz$-düzlemine ($\theta \to -\theta$) simetriktir hem de $[0,\frac{\pi}{2}]$ aralığında $\sin\theta \ge 0$ olduğundan $\sqrt{4\sin^2\theta} = 2\sin\theta$ güvenle yazılır! **En sık tuzak:** $[-\frac{\pi}{2}, \frac{\pi}{2}]$ üzerinde $|\sin\theta|$'yi düşürmek tek $\sin^3\theta$ terimini $0$ yapar ve hacmi imkânsız biçimde $\frac{8\pi}{3}$'e fırlatır.`
      },
      steps: [
        {
          title: R`1. Eksen dışı silindiri ve yarım küreyi silindirik sınırlara çevir`,
          math: R`x^2 + y^2 \le 2x \iff (x - 1)^2 + y^2 \le 1 \iff 0 \le r \le 2\cos\theta,\quad -\frac{\pi}{2} \le \theta \le \frac{\pi}{2}, \qquad 0 \le z \le \sqrt{4 - r^2}`,
          why: R`Taban diski $(1,0)$ merkezli ve $1$ yarıçaplı olduğu için orijine teğettir ve tamamen $x \ge 0$ yarısında kalır; bu yüzden $\theta$ sadece $[-\frac{\pi}{2}, \frac{\pi}{2}]$ aralığını tarar. Diskin en uzak noktası $(2,0)$ olduğundan $r \le 2\cos\theta \le 2$ sağlanır ve tavan olan $\sqrt{4 - r^2}$ disk boyunca her yerde tanımlıdır.`,
          rule: R`$x^2 + y^2 \le 2ax$ ($a > 0$) silindiri silindirikte daima $0 \le r \le 2a\cos\theta$ ve $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ olarak yazılır.`,
          pitfall: R`Diskin yarıçapını $2$ sanıp $0 \le r \le 2,\ 0 \le \theta \le 2\pi$ yazmak tüm $2$ yarıçaplı üst yarım küreyi ($\frac{16\pi}{3}$) hesaplar; oysa taban yarıçapı $1$ olan kaydırılmış bir çemberdir.`
        },
        {
          title: R`2. $xz$-simetrisini kullanıp iç $z$ integralini al`,
          math: R`V = \int_{-\pi/2}^{\pi/2} \int_{0}^{2\cos\theta} \int_{0}^{\sqrt{4 - r^2}} r\,dz\,dr\,d\theta = 2 \int_{0}^{\pi/2} \int_{0}^{2\cos\theta} r\sqrt{4 - r^2}\,dr\,d\theta`,
          why: R`Hem $x^2 + y^2 \le 2x$ silindiri hem de $z = \sqrt{4 - x^2 - y^2}$ kubbesi $y \to -y$ (yani $\theta \to -\theta$) yansıması altında değişmez. İntegrali hemen $2\int_0^{\pi/2}$ biçimine çekmek bizi bir sonraki adımda $\theta < 0$ için negatif $\sin\theta$ tehlikesinden tamamen korur!`,
          rule: R`$\theta \in [-\alpha, \alpha]$ simetrik kutupsal/silindirik integrallerde karekökten önce $2\int_0^{\alpha}$ yazmak işaret hatalarını kökten engeller.`
        },
        {
          title: R`3. İç $r$ integralini $u = 4 - r^2$ ile al ve $|\sin\theta|$ kontrolünü gör`,
          math: R`\begin{aligned}
\int_{0}^{2\cos\theta} r\sqrt{4 - r^2}\,dr &= \left[-\frac{1}{3}(4 - r^2)^{3/2}\right]_{0}^{2\cos\theta} = \frac{1}{3}\Bigl(8 - (4 - 4\cos^2\theta)^{3/2}\Bigr) \\
&= \frac{1}{3}\Bigl(8 - (4\sin^2\theta)^{3/2}\Bigr) = \frac{8}{3}\bigl(1 - |\sin\theta|^3\bigr) = \frac{8}{3}(1 - \sin^3\theta) \quad \left(0 \le \theta \le \frac{\pi}{2}\right)
\end{aligned}`,
          why: R`Üst sınır $r = 2\cos\theta$ konulduğunda $4 - 4\cos^2\theta = 4\sin^2\theta$ çıkar ve bunun $\frac{3}{2}$ kuvveti her zaman $8|\sin\theta|^3$ verir. İkinci adımda $[0, \frac{\pi}{2}]$ aralığına geçtiğimiz için $\sin\theta \ge 0$ olup mutlak değer sorunsuzca kalkar!`,
          rule: R`$\sqrt{a^2\sin^2\theta} = a|\sin\theta|$ özdeşliğini asla mutlak değersiz sadeleştirme; işaretin pozitif olduğu yarım aralıkta çalış.`,
          pitfall: R`$[-\frac{\pi}{2}, \frac{\pi}{2}]$ aralığında kalıp $(4\sin^2\theta)^{3/2} = 8\sin^3\theta$ yazarsan tek fonksiyon olan $\sin^3\theta$ integrali $0$ olur ve $V_{\text{yanlış}} = \frac{8\pi}{3} \approx 8.38$ çıkar — oysa $1$ yarıçaplı, en fazla $2$ yüksekliğindeki çevreleyici silindirin hacmi bile yalnızca $\pi(1^2)\cdot 2 = 2\pi \approx 6.28$'dir! $8.38 > 6.28$ anında alarm çalmalıdır.`
        },
        {
          title: R`4. $\int_0^{\pi/2} \sin^3\theta\,d\theta$ tek kuvvet trigonometrik integralini hesapla`,
          math: R`\int_{0}^{\pi/2} \sin^3\theta\,d\theta = \int_{0}^{\pi/2} (1 - \cos^2\theta)\sin\theta\,d\theta = \left[-\cos\theta + \frac{\cos^3\theta}{3}\right]_{0}^{\pi/2} = 0 - \left(-1 + \frac{1}{3}\right) = \frac{2}{3}`,
          why: R`$\sin^3\theta$ tek kuvvetini $\sin^2\theta\cdot\sin\theta = (1 - \cos^2\theta)\sin\theta$ diye ayırmak $u = \cos\theta$ dönüşümünü anında açar ve $[0, \frac{\pi}{2}]$ aralığında klasik $\frac{2}{3}$ değerini verir.`,
          rule: R`$\int_0^{\pi/2} \sin^3\theta\,d\theta = \int_0^{\pi/2} \cos^3\theta\,d\theta = \frac{2}{3}$ özdeşliği silindirik ve küresel integrallerde çok sık tekrar eder.`
        },
        {
          title: R`5. Hacmi toparla ve çevreleyici silindirle mantık kontrolü yap`,
          math: R`V = 2 \cdot \frac{8}{3} \int_{0}^{\pi/2} (1 - \sin^3\theta)\,d\theta = \frac{16}{3}\left(\frac{\pi}{2} - \frac{2}{3}\right) = \frac{8\pi}{3} - \frac{32}{9}`,
          why: R`Sayısal olarak $V = \frac{8\pi}{3} - \frac{32}{9} \approx 8.38 - 3.56 = 4.82$'dir. Tabanı yarıçapı $1$ olan daire ($\text{Alan} = \pi$) ve yüksekliği $z \le 2$ olan dik silindirin hacmi $2\pi \approx 6.28$ olduğundan $0 < 4.82 < 6.28$ eşitsizliği geometrik olarak kusursuzdur (tam Viviani cisminin $z \in [-2,2]$ hacmi ise bunun iki katı olan $\frac{16\pi}{3} - \frac{64}{9}$'dur).`,
          rule: R`Küre–silindir kesişim hacimlerinde bulduğun sonucu daima $\text{Taban Alanı} \times z_{\max}$ çevreleyici silindir hacmiyle kıyasla.`,
          pitfall: R`Simetri ile $[0, \frac{\pi}{2}]$ aralığına indikten sonra baştaki $2$ çarpanını düşürmek hacmi tam yarıya ($\frac{4\pi}{3} - \frac{16}{9}$) indirir.`
        }
      ],
      answerLatex: R`V = \frac{8\pi}{3} - \frac{32}{9}`,
      takeaway: R`Eksen dışı silindir + küre (Viviani) sorularında iki refleksi birleştir: önce $y \to -y$ simetrisiyle **$2\int_0^{\pi/2}$** yazarak $\sqrt{\sin^2\theta} = |\sin\theta|$ tuzağını etkisizleştir, sonra cevabın çevreleyici silindir hacmi ($2\pi$) içinde kaldığını mutlaka doğrula.`,
      followUpCheck: {
        prompt: R`Aynı $x^2 + y^2 \le 2x$ eksen dışı silindirinin içinde, bu kez yarım küre yerine **$0 \le z \le \sqrt{x^2 + y^2}$** üst konisinin altında kalan cismin hacmi kaçtır?`,
        options: [
          R`$\dfrac{16}{9}$`,
          R`$\dfrac{8\pi}{3}$`,
          R`$\dfrac{32}{9}$`,
          R`$\dfrac{16\pi}{9}$`
        ],
        correctIndex: 2,
        explanation: R`Üst sınır $z = r$ olduğundan $V = \int_{-\pi/2}^{\pi/2}\int_0^{2\cos\theta} r \cdot r\,dr\,d\theta = \int_{-\pi/2}^{\pi/2}\left[\frac{r^3}{3}\right]_0^{2\cos\theta} d\theta = \frac{8}{3}\int_{-\pi/2}^{\pi/2} \cos^3\theta\,d\theta = \frac{16}{3}\int_0^{\pi/2} \cos^3\theta\,d\theta = \frac{16}{3}\cdot\frac{2}{3} = \frac{32}{9}$ çıkar! Burada karekök olmadığı ve $\cos\theta \ge 0$ kaldığı için $|\cdot|$ tuzağı doğmaz (ve dikkat: $\frac{32}{9}$, ana soruda $\frac{8\pi}{3}$'ten eksilen parçayla sayıca aynıdır).`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 12–13. hafta'
    },

    {
      id: 'trp-12',
      moduleId: 'triple-integrals',
      order: 12,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 1,
        sectionTitle: 'Üç katlı integral uygulamaları: hacim, kütle ve ağırlık merkezi'
      },
      relatedSections: [2],
      title: R`Eylemsizlik Momenti ($I_z$) ve İçi Boş Silindir Uygulaması`,
      difficulty: 'orta',
      estimatedMinutes: 9,
      prerequisiteConcept: R`Silindirik koordinatlarda kütle integrali ve bir eksene göre dik uzaklık kavramı`,
      conceptSummary: R`Bir katı cismin $z$-ekseni etrafındaki dönmeye karşı direncini ölçen **eylemsizlik momenti $I_z$**, kütle elemanlarının eksene olan dik uzaklığının karesiyle ($x^2 + y^2 = r^2$) çarpılıp toplanmasıyla bulunur. Bu soruda içi boş, yüksekliğe göre ağırlaşan bir silindirin kütlesini ve $I_z$ momentini silindirikte hesaplayıp fizikteki $\frac{1}{2}m(a^2 + b^2)$ yasasıyla doğrulayacaksın.`,
      prompt: R`İç yarıçapı $1$, dış yarıçapı $2$ ve yüksekliği $2$ olan $E = \{(x,y,z) : 1 \le x^2 + y^2 \le 4,\ 0 \le z \le 2\}$ içi boş silindirinin yoğunluğu $\delta(x,y,z) = 1 + z$ veriliyor. Cismin toplam kütlesini $m$ ve $z$-eksenine göre eylemsizlik momentini $I_z$ hesapla.`,
      promptLatex: R`m = \iiint_E (1 + z)\,dV, \qquad I_z = \iiint_E (x^2 + y^2)(1 + z)\,dV`,
      strategyCheck: {
        prompt: R`$z$-eksenine göre eylemsizlik momenti $I_z$ hesaplanırken her noktanın $z$-eksenine uzaklığının karesi nedir ve silindirik koordinatlarda integranda hangi $r$ kuvveti girer?`,
        options: [
          R`Uzaklığın karesi $z^2$'dir; $dV = r\,dz\,dr\,d\theta$ ile çarpılınca $r z^2(1 + z)$ olur.`,
          R`Uzaklığın karesi $x^2 + y^2 = r^2$'dir; silindirik integrand $r^2(1 + z)$ olur.`,
          R`Uzaklığın karesi $x^2 + y^2 = r^2$'dir; hacim elemanındaki $r$ ile birleşince silindirik integrand $r^3(1 + z)$ olur.`,
          R`Uzaklığın karesi $x^2 + y^2 + z^2 = r^2 + z^2$'dir; integrand $r(r^2 + z^2)(1 + z)$ olur.`
        ],
        correctIndex: 2,
        explanation: R`**Doğru strateji:** $(x,y,z)$ noktasının $z$-ekseni üzerindeki en yakın izi $(0,0,z)$ olduğundan $z$-eksenine dik uzaklığın karesi $x^2 + y^2 = r^2$'dir. Buna silindirik hacim elemanı $dV = r\,dz\,dr\,d\theta$ eklendiğinde integrand $r^2(1 + z)\cdot r = r^3(1 + z)$ olur! **En sık tuzaklar:** $I_z$ indisini görüp $z^2$ ile çarpmak (o $xy$-düzlemine uzaklıktır, $z$-eksenine değil!) veya $dV$'deki $r$ çarpanını unutup $r^2$ entegre etmektir.`
      },
      steps: [
        {
          title: R`1. İçi boş silindiri sabit sınırlı silindirik kutuya çevir`,
          math: R`1 \le x^2 + y^2 \le 4 \iff 1 \le r^2 \le 4 \iff 1 \le r \le 2, \qquad 0 \le \theta \le 2\pi, \qquad 0 \le z \le 2`,
          why: R`Bölge iki eş merkezli dik silindir ile $z = 0$ ve $z = 2$ yatay düzlemleri arasında kalan bir borudur. Silindirik koordinatlarda üç sınır aralığı da sabit sayılar olduğundan hem $m$ hem $I_z$ integralleri çarpım olarak tamamen ayrılır.`,
          rule: R`$a^2 \le x^2 + y^2 \le b^2$ halka borusu silindirikte $a \le r \le b$, $0 \le \theta \le 2\pi$ sabit kutusudur.`,
          pitfall: R`$1 \le x^2 + y^2 \le 4$ eşitsizliğinde karekök almayı unutup $1 \le r \le 4$ yazmak dış yarıçapı $2$ yerine $4$ alır ve tüm sonuçları katbekat şişirir.`
        },
        {
          title: R`2. Toplam kütle $m$ integralini ayrılabilir çarpımla hesapla`,
          math: R`\begin{aligned}
m &= \int_{0}^{2\pi} \int_{1}^{2} \int_{0}^{2} (1 + z)\,r\,dz\,dr\,d\theta = \left(\int_{0}^{2\pi} d\theta\right)\left(\int_{1}^{2} r\,dr\right)\left(\int_{0}^{2} (1 + z)\,dz\right) \\
&= (2\pi) \cdot \left[\frac{r^2}{2}\right]_{1}^{2} \cdot \left[z + \frac{z^2}{2}\right]_{0}^{2} = 2\pi \cdot \frac{3}{2} \cdot 4 = 12\pi
\end{aligned}`,
          why: R`Yoğunluk $\delta(x,y,z) = 1 + z$ yalnız $z$'ye, $dV$'deki Jakobiyen yalnız $r$'ye bağlı olduğu için üç integral birbirinden bağımsızdır. Hızlı kontrol: borunun hacmi $V = \pi(2^2 - 1^2)\cdot 2 = 6\pi$ ve $z \in [0,2]$ üzerinde ortalama yoğunluk $\delta_{\text{ort}} = 1 + 1 = 2$ olduğundan $m = 2 \cdot 6\pi = 12\pi$ birebir doğrulanır!`,
          rule: R`Sabit silindirik sınırlar üzerinde $f(r)g(z)$ biçimindeki integraller doğrudan $\theta$, $r$ ve $z$ integrallerinin çarpımına ayrılır.`
        },
        {
          title: R`3. $I_z$ integrandını eksene dik uzaklık karesiyle ($r^2$) kur`,
          math: R`I_z = \iiint_E (x^2 + y^2)\,\delta(x,y,z)\,dV = \int_{0}^{2\pi} \int_{1}^{2} \int_{0}^{2} r^2(1 + z)\cdot r\,dz\,dr\,d\theta = \int_{0}^{2\pi} \int_{1}^{2} \int_{0}^{2} r^3(1 + z)\,dz\,dr\,d\theta`,
          why: R`Eylemsizlik momentinde her noktanın dönme eksenine olan dik uzaklığı karesiyle ağırlıklandırılır: $z$-ekseni için bu $x^2 + y^2 = r^2$, $x$-ekseni için $y^2 + z^2$, $y$-ekseni için $x^2 + z^2$'dir. Silindirik hacim elemanındaki $r$ çarpanıyla birleşince $r$ kuvveti $r^3$ olur.`,
          rule: R`Eksen eylemsizlik momentinde **adında geçen harf atılır**: $I_z \to (x^2 + y^2)\delta$, $I_x \to (y^2 + z^2)\delta$, $I_y \to (x^2 + z^2)\delta$; ve silindirikte $dV$'den gelen $r$ her zaman eklenir.`,
          pitfall: R`$I_z$ içine yanlışlıkla $z^2$ yazmak $\iiint z^2(1 + z)\,dV = 20\pi$ değerini (yanlış fiziksel niceliği!), $dV$'deki $r$ çarpanını unutmak ise $\frac{56\pi}{3}$ sonucunu üretir.`
        },
        {
          title: R`4. Ayrılabilir $I_z$ integralini hesapla`,
          math: R`\begin{aligned}
I_z &= \left(\int_{0}^{2\pi} d\theta\right)\left(\int_{1}^{2} r^3\,dr\right)\left(\int_{0}^{2} (1 + z)\,dz\right) \\
&= (2\pi) \cdot \left[\frac{r^4}{4}\right]_{1}^{2} \cdot 4 = 2\pi \cdot \left(4 - \frac{1}{4}\right) \cdot 4 = 2\pi \cdot \frac{15}{4} \cdot 4 = 30\pi
\end{aligned}`,
          why: R`$\theta$ ve $z$ integralleri kütle hesabındaki değerlerini ($2\pi$ ve $4$) aynen korur; tek değişen kısım $\int_1^2 r\,dr = \frac{3}{2}$ yerine $\int_1^2 r^3\,dr = \frac{15}{4}$ gelmesidir.`,
          rule: R`Aynı silindirik bölgede $m$ ile $I_z$ arasındaki fark yoğunluk $r$'den bağımsızsa yalnızca $\int_a^b r\,dr$ yerine $\int_a^b r^3\,dr$ gelmesidir.`,
          pitfall: R`$\left[\frac{r^4}{4}\right]_1^2$ hesabında alt sınır $r = 1$ değerini ($1/4$) çıkarmayı unutmak sonucu $32\pi$ yapar — bu içi dolu silindirin ($0 \le r \le 2$) momentidir, içi boş borunun değil!`
        },
        {
          title: R`5. Fizikteki içi boş silindir yasasıyla ($I_z = \frac{1}{2}m(a^2 + b^2)$) doğrula`,
          math: R`\frac{1}{2}m(a^2 + b^2) = \frac{1}{2}(12\pi)(1^2 + 2^2) = 30\pi, \qquad 12\pi = a^2 m \le I_z \le b^2 m = 48\pi`,
          why: R`Yoğunluk $\delta(z) = 1 + z$ yalnız yüksekliğe bağlı olduğu için her yatay dilim $r$ boyunca homojen bir halkadır; bu nedenle toplam boru da klasik $\frac{1}{2}m(a^2 + b^2)$ yasasına tam uyar! Ayrıca tüm kütle $1 \le r \le 2$ kabuğunda bulunduğundan $1^2 m \le I_z \le 2^2 m$ fiziksel sınırı da sağlanır.`,
          rule: R`$r \in [a,b]$ bölgesinde $I_z$ daima $a^2 m \le I_z \le b^2 m$ aralığında kalır; $r$'den bağımsız yoğunluklarda ise tam olarak $\frac{1}{2}m(a^2 + b^2)$'ye eşittir.`
        }
      ],
      answerLatex: R`m = 12\pi, \qquad I_z = 30\pi`,
      takeaway: R`Eylemsizlik momenti $I_z$ için eksen adındaki harfi atarak **$x^2 + y^2 = r^2$** çarpanını koy ve silindirikte $dV$'deki ekstra **$r$** ile **$r^3$** üssünü unutma; sonunda $a^2 m \le I_z \le b^2 m$ fiziksel sınırı ile cevabını saniyeler içinde kontrol et.`,
      followUpCheck: {
        prompt: R`Aynı $I_z = \iiint_E (x^2 + y^2)\delta\,dV$ tanımını küresel koordinatlarda ($x^2 + y^2 = \rho^2\sin^2\phi$) kullanarak homojen ($\delta = 1$) birim kürenin $x^2 + y^2 + z^2 \le 1$ $z$-eksenine göre eylemsizlik momenti $I_z$'yi hesapla.`,
        options: [
          R`$\dfrac{4\pi}{15}$`,
          R`$\dfrac{4\pi}{5}$`,
          R`$\dfrac{16\pi}{15}$`,
          R`$\dfrac{8\pi}{15}$`
        ],
        correctIndex: 3,
        explanation: R`Küresel koordinatlarda $x^2 + y^2 = \rho^2\sin^2\phi$ ve $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ olduğundan $I_z = \left(\int_0^{2\pi} d\theta\right)\left(\int_0^\pi \sin^3\phi\,d\phi\right)\left(\int_0^1 \rho^4\,d\rho\right) = (2\pi)\cdot\frac{4}{3}\cdot\frac{1}{5} = \frac{8\pi}{15}$ bulunur! Fizik sağlaması: birim kürenin kütlesi $m = \frac{4\pi}{3}$, $R = 1$ ve katı küre eylemsizlik formülü $\frac{2}{5}mR^2 = \frac{2}{5}\cdot\frac{4\pi}{3}\cdot 1 = \frac{8\pi}{15}$ ile birebir örtüşür.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 12–13. hafta'
    },

    {
      id: 'trp-13',
      moduleId: 'triple-integrals',
      order: 13,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 3,
        sectionTitle: 'Küresel koordinatlar ve dV = ρ² sin φ dρ dφ dθ'
      },
      relatedSections: [1],
      title: R`Birinci Sekizli Küresel Kabuğunda $e^{-\rho^3}$ ve Ortalama Radyal Uzaklık`,
      difficulty: 'zor',
      estimatedMinutes: 10,
      prerequisiteConcept: R`Thomas küresel koordinatları, sekizli açı sınırları ve üstel $u$-dönüşümü`,
      conceptSummary: R`Kartezyende $e^{-(x^2+y^2+z^2)^{3/2}}$ fonksiyonunun hiçbir eksende temel ilkeli yoktur; ancak küresel koordinata geçtiğinde $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ içindeki **$\rho^2$ çarpanı**, $u = \rho^3$ dönüşümünün anahtarını doğrudan eline verir. Bu soruda birinci sekizli açılarını ($\phi, \theta \in [0,\frac{\pi}{2}]$) hatasız kilitlemeyi ve $\rho^2$ ağırlığının 3B ortalamaları nasıl dışa kaydırdığını göreceksin.`,
      prompt: R`Birinci sekizlide ($x \ge 0,\ y \ge 0,\ z \ge 0$) $1 \le x^2 + y^2 + z^2 \le 9$ küresel kabuğu $E$ üzerinde aşağıdaki üç katlı integrali hesapla.`,
      promptLatex: R`\iiint_E e^{-(x^2 + y^2 + z^2)^{3/2}}\,dV, \qquad E = \bigl\{(x,y,z) : 1 \le x^2 + y^2 + z^2 \le 9,\ x \ge 0,\ y \ge 0,\ z \ge 0\bigr\}`,
      strategyCheck: {
        prompt: R`Birinci sekizli küresel kabuğu $E$ için doğru $(\rho,\phi,\theta)$ sınırları nedir ve $e^{-\rho^3}$ integralinin kilidini hangi çarpan açar?`,
        options: [
          R`$1 \le \rho \le 3$, $0 \le \phi \le \frac{\pi}{2}$, $0 \le \theta \le \frac{\pi}{2}$; hacim elemanı $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ içindeki $\rho^2$ çarpanı $u = \rho^3$ dönüşümünü açar.`,
          R`$1 \le \rho \le 9$, $0 \le \phi \le \frac{\pi}{2}$, $0 \le \theta \le \frac{\pi}{2}$; $e^{-\rho^3}$ doğrudan kısmi integrasyonla çözülür.`,
          R`$1 \le \rho \le 3$, $0 \le \phi \le \pi$, $0 \le \theta \le \frac{\pi}{2}$; $dV$'deki $\rho^2$ çarpanı $u = \rho^3$ dönüşümünü açar.`,
          R`$1 \le \rho \le 3$, $0 \le \phi \le \frac{\pi}{2}$, $0 \le \theta \le 2\pi$; silindirik $r$ çarpanı $u = \rho^3$ dönüşümünü açar.`
        ],
        correctIndex: 0,
        explanation: R`**Doğru strateji:** $1 \le \rho^2 \le 9 \iff 1 \le \rho \le 3$ (karekök al!); $x, y \ge 0$ birinci bölgeyi ($0 \le \theta \le \frac{\pi}{2}$) ve $z \ge 0$ üst yarım uzayı ($0 \le \phi \le \frac{\pi}{2}$) seçer. İntegrand $e^{-\rho^3}$ yalnız başına entegre edilemez ama $dV$'deki $\rho^2$ ile birleşince $\rho^2 e^{-\rho^3}\,d\rho$ tam $u = \rho^3$ türevini verir! **En sık tuzaklar:** $\rho \le 9$ yazmak veya $z \ge 0$ kısıtını unutup $\phi \in [0,\pi]$ almak (iki sekizliyi birden tarar!).`
      },
      steps: [
        {
          title: R`1. Birinci sekizli küresel kabuğunun $(\rho, \phi, \theta)$ sınırlarını kilitle`,
          math: R`1 \le \rho^2 \le 9 \iff 1 \le \rho \le 3, \qquad x,y \ge 0 \implies 0 \le \theta \le \frac{\pi}{2}, \qquad z \ge 0 \implies 0 \le \phi \le \frac{\pi}{2}`,
          why: R`Uzay $8$ eş sekizliye ayrılır; birinci sekizlide $xy$-gölgesi I. çeyrekte ($0 \le \theta \le \frac{\pi}{2}$) ve noktalar üst yarım uzaydadır ($0 \le \phi \le \frac{\pi}{2}$). Yarıçap ise iç küre $\rho = 1$'den dış küre $\rho = 3$'e uzanır.`,
          rule: R`Birinci sekizli ($x,y,z \ge 0$) küreselde her zaman $0 \le \theta \le \frac{\pi}{2}$ ve $0 \le \phi \le \frac{\pi}{2}$ demektir; katı açısı tam kürenin ($4\pi$) tam $\frac{1}{8}$'i olan $\frac{\pi}{2}$'dir.`,
          pitfall: R`$1 \le \rho \le 9$ yazmak ($3$ yerine $9$!) sonucu $e^{-729}$ terimine bozar; tam küre açıları $[0,2\pi]\times[0,\pi]$ almak ise cevabı tam $8$ katına ($\frac{4\pi(e^{-1} - e^{-27})}{3}$) çıkarır.`
        },
        {
          title: R`2. İntegrandı dönüştür ve $dV$ içindeki $\rho^2$ kilidini gör`,
          math: R`e^{-(x^2 + y^2 + z^2)^{3/2}}\,dV = e^{-(\rho^2)^{3/2}} \cdot \rho^2\sin\phi\,d\rho\,d\phi\,d\theta = \rho^2 e^{-\rho^3}\sin\phi\,d\rho\,d\phi\,d\theta`,
          why: R`$\rho \ge 0$ olduğu için $(\rho^2)^{3/2} = \rho^3$ olur. İlk bakışta göz korkutan $e^{-\rho^3}$ üssü, küresel hacim elemanının doğası gereği getirdiği $\rho^2$ ile buluştuğunda temel bir zincir kuralına dönüşür.`,
          rule: R`$e^{-(x^2+y^2+z^2)^{3/2}}$ veya $\sin\bigl((x^2+y^2+z^2)^{3/2}\bigr)$ gördüğünde küresel $dV$'deki $\rho^2$ çarpanının $u = \rho^3$ dönüşümünü açacağını hemen tanı.`
        },
        {
          title: R`3. Açısal katı açı integralini radyal integralden ayır`,
          math: R`\iiint_E e^{-(x^2 + y^2 + z^2)^{3/2}}\,dV = \underbrace{\left(\int_{0}^{\pi/2} d\theta\right)\left(\int_{0}^{\pi/2} \sin\phi\,d\phi\right)}_{=\,\frac{\pi}{2}\cdot[-\cos\phi]_0^{\pi/2}\,=\,\frac{\pi}{2}} \left(\int_{1}^{3} \rho^2 e^{-\rho^3}\,d\rho\right)`,
          why: R`Sınırlar tamamen sabit ve integrand açısal–radyal çarpım şeklinde olduğundan açısal kısım tek başına $\frac{\pi}{2} \cdot (0 - (-1)) = \frac{\pi}{2}$ verir. Bu sayının $4\pi / 8 = \frac{\pi}{2}$ ile örtüşmesi açı sınırlarımızın doğruluğunu anında teyit eder.`,
          rule: R`Açısal küresel integral $\iint \sin\phi\,d\phi\,d\theta$ bölgenin **katı açısını ($\Omega$)** verir: tam küre $4\pi$, yarım küre $2\pi$, birinci sekizli $\frac{\pi}{2}$'dir.`,
          pitfall: R`$dV$'deki $\sin\phi$'yi unutursan açısal kısım $\frac{\pi}{2}\cdot\frac{\pi}{2} = \frac{\pi^2}{4}$ çıkar — oysa bir küre diliminin katı açısı daima $\pi$'nin rasyonel (veya trigonometrik) katıdır, $\pi^2$'li olamaz.`
        },
        {
          title: R`4. $u = \rho^3$ dönüşümüyle radyal integrali bitir ve işaret kontrolü yap`,
          math: R`\begin{aligned}
u &= \rho^3 \implies du = 3\rho^2\,d\rho \quad (\rho = 1 \Rightarrow u = 1,\ \rho = 3 \Rightarrow u = 27), \\
I &= \frac{\pi}{2} \cdot \frac{1}{3} \int_{1}^{27} e^{-u}\,du = \frac{\pi}{6} \Bigl[-e^{-u}\Bigr]_{1}^{27} = \frac{\pi\bigl(e^{-1} - e^{-27}\bigr)}{6}
\end{aligned}`,
          why: R`Üst sınır $3^3 = 27$ olduğundan $e^{-27} \ll e^{-1}$ ve $e^{-1} - e^{-27} > 0$ çıkar. Hızlı mantık kontrolü: birinci sekizli kabuğunun hacmi $V = \frac{1}{8}\cdot\frac{4\pi}{3}(3^3 - 1^3) = \frac{13\pi}{3} \approx 13.61$ ve bölgede $0 < e^{-\rho^3} \le e^{-1}$ olduğundan $0 < I \approx 0.193 < \frac{13\pi}{3}e^{-1} \approx 5.01$ aralığına temizce oturur.`,
          rule: R`$\int_a^b e^{-u}\,du = e^{-a} - e^{-b}$ ifadesi $b > a$ iken her zaman pozitiftir.`,
          pitfall: R`$\int e^{-u}\,du = -e^{-u}$ içindeki eksi işaretini atlamak $\frac{\pi(e^{-27} - e^{-1})}{6} < 0$ gibi negatif bir değer verir; kesin pozitif $e^{-\rho^3}$ için negatif sonuç anında işaret hatası alarmıdır.`
        }
      ],
      answerLatex: R`\iiint_E e^{-(x^2 + y^2 + z^2)^{3/2}}\,dV = \frac{\pi\bigl(e^{-1} - e^{-27}\bigr)}{6}`,
      takeaway: R`Birinci sekizli küresel kabuklarda sınırları ezberleme, üçlü kontrolle kilitle: **$a \le \rho \le b$** (karekökleri al!), **$0 \le \theta \le \frac{\pi}{2}$**, **$0 \le \phi \le \frac{\pi}{2}$** (katı açı $= \frac{\pi}{2}$); ve $dV$'deki **$\rho^2$** çarpanının $e^{-\rho^3}$ gibi integrallerin anahtarı olduğunu hatırla.`,
      followUpCheck: {
        prompt: R`Tam küresel kabuk $S = \{1 \le \rho \le 2\}$ üzerinde orijine olan **ortalama radyal uzaklık** $\rho_{\text{ort}} = \frac{1}{V(S)}\iiint_S \rho\,dV$ kaçtır ve neden basit orta nokta olan $1.5$'ten büyüktür?`,
        options: [
          R`$\rho_{\text{ort}} = \dfrac{3}{2} = 1.5$; çünkü $\rho$ doğrusal olarak $1$'den $2$'ye değişir ve ortalaması tam ortadadır.`,
          R`$\rho_{\text{ort}} = \dfrac{45}{28} \approx 1.61$; çünkü $dV$'deki $\rho^2$ çarpanı yüzünden dış katmanların hacmi iç katmanlardan çok daha büyüktür ve ortalamayı $2$'ye doğru çeker.`,
          R`$\rho_{\text{ort}} = \dfrac{15}{14} \approx 1.07$; çünkü iç katmanların yüzey eğriliği daha yüksektir.`,
          R`$\rho_{\text{ort}} = \dfrac{28}{15} \approx 1.87$; çünkü $V = 15\pi$ ve $\iiint_S \rho\,dV = 28\pi$'dir.`
        ],
        correctIndex: 1,
        explanation: R`Tam kabuğun hacmi $V = 4\pi \int_1^2 \rho^2\,d\rho = 4\pi\left[\frac{\rho^3}{3}\right]_1^2 = \frac{28\pi}{3}$, pay ise $\iiint_S \rho\,dV = 4\pi \int_1^2 \rho^3\,d\rho = 4\pi\left[\frac{\rho^4}{4}\right]_1^2 = 15\pi$ olur. Oranlayınca $\rho_{\text{ort}} = \frac{15\pi}{28\pi/3} = \frac{45}{28} \approx 1.607 > 1.5$ çıkar! Sebep tamamen geometriktir: $\rho$ yarıçaplı bir küre yüzeyinin alanı $4\pi\rho^2$ ile büyüdüğü için $\rho = 2$ yakınındaki dış kabuklar $\rho = 1$ yakınındakilerden $4$ kat daha fazla hacim taşır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 13. hafta'
    },

    {
      id: 'trp-14',
      moduleId: 'triple-integrals',
      order: 14,
      sectionRef: {
        moduleId: 'triple-integrals',
        sectionIndex: 4,
        sectionTitle: 'Küre ve koni bölgelerinde doğru koordinat seçimi'
      },
      relatedSections: [2, 3],
      title: R`Düzlemle Kesilen Küre Kapağı ($\rho = \sec\phi$ Alt Sınırı) ve Koordinat Seçimi`,
      difficulty: 'zor',
      estimatedMinutes: 11,
      prerequisiteConcept: R`Küresel ve silindirik koordinat karşılaştırması, yatay düzlemin $\rho = c\sec\phi$ denklemi`,
      conceptSummary: R`Yatay bir düzlemle kesilen küre kapağı ($z \ge 1,\ x^2 + y^2 + z^2 \le 4$) çoğu öğrenciye refleks olarak silindirik koordinatı çağrıştırır; oysa integrand $\frac{1}{(x^2+y^2+z^2)^2}$ iken silindirik yol $\arctan(z/r)$ karmaşasına sürükler. Bu son sentez dersinde **$z = 1 \iff \rho = \sec\phi$** değişken alt sınırını kurup $\phi_{\max}$ açısını kilitleyerek küresel koordinatın bu integrali nasıl tek hamlede çözdüğünü göreceksin.`,
      prompt: R`$x^2 + y^2 + z^2 \le 4$ küresinin içinde ve $z \ge 1$ yatay düzleminin yukarısında kalan $E$ küre kapağı üzerinde aşağıdaki üç katlı integrali hesapla.`,
      promptLatex: R`\iiint_E \frac{1}{(x^2 + y^2 + z^2)^2}\,dV, \qquad E = \bigl\{(x,y,z) : x^2 + y^2 + z^2 \le 4,\ z \ge 1\bigr\}`,
      strategyCheck: {
        prompt: R`Silindirikte $\frac{r}{(r^2 + z^2)^2}$ integrandı $\arctan(z/r)$ gerektirdiğinden küresel koordinata geçiyoruz. $z = 1$ düzlemi küreselde nasıl yazılır ve $E$ kapağının $(\rho, \phi)$ sınırları nedir?`,
        options: [
          R`$z = 1 \iff \rho = \cos\phi$; sınırlar $\cos\phi \le \rho \le 2$ ve $0 \le \phi \le \frac{\pi}{2}$.`,
          R`$z = 1 \iff \rho = \sec\phi$; sınırlar $0 \le \rho \le \sec\phi$ ve $0 \le \phi \le \frac{\pi}{3}$.`,
          R`$z = 1 \iff \rho = \sec\phi$; sınırlar $\sec\phi \le \rho \le 2$ ve $0 \le \phi \le \frac{\pi}{2}$.`,
          R`$z = 1 \iff \rho = \sec\phi$; sınırlar $\sec\phi \le \rho \le 2$ ve $0 \le \phi \le \frac{\pi}{3}$.`
        ],
        correctIndex: 3,
        explanation: R`**Doğru strateji:** $z = \rho\cos\phi = 1 \implies \rho = \frac{1}{\cos\phi} = \sec\phi$. Orijinden çıkan ışın $z = 1$ düzleminden ($\rho = \sec\phi$) kapağa **girer** ve $\rho = 2$ küresinden **çıkar**, yani $\sec\phi \le \rho \le 2$ olur! Kesişim $\sec\phi = 2 \iff \cos\phi = \frac{1}{2}$ ise üst açıyı $\phi = \frac{\pi}{3}$ ($60^\circ$) olarak kilitler. **En sık tuzaklar:** $\rho$'yu $0$'dan başlatmak (orijin $E$ içinde bile değil ve $\int_0^2 \rho^{-2}\,d\rho$ ıraksar!) ya da $\phi \in [0,\frac{\pi}{2}]$ almak (tüm integrali gizlice $0$'a iptal eder!).`
      },
      steps: [
        {
          title: R`1. Orijin dışlamasını doğrula ve $z = 1$ düzlemini $\rho = \sec\phi$ yap`,
          math: R`z \ge 1 \implies (0,0,0) \notin E, \qquad z = \rho\cos\phi = 1 \iff \rho = \frac{1}{\cos\phi} = \sec\phi \implies \sec\phi \le \rho \le 2`,
          why: R`Önce kritik bir güven kontrolü: $z \ge 1$ olduğu için $(0,0,0)$ orijini $E$ bölgesinin tamamen dışındadır; dolayısıyla $\frac{1}{\rho^4}$ integrandı $E$ boyunca sınırlı ve düzgündür ($\frac{1}{16} \le \frac{1}{\rho^4} \le 1$). Orijinden $\phi$ açısıyla çıkan bir ışın önce yatay $z = 1$ tabanını $\rho = \sec\phi$'de delip kapağa girer, ardından $\rho = 2$ küresinden çıkar.`,
          rule: R`Yatay düzlem $z = c$ ($c > 0$), Thomas küresel koordinatlarında daima $\rho = c\sec\phi$ denklemiyle verilir; bölge düzlemin **üzerindeyse** $\rho$ için **alt sınır** olur.`,
          pitfall: R`Küre görünce alışkanlıkla $\rho$ alt sınırını $0$ yazmak ($\int_0^2 \rho^{-2}\,d\rho = +\infty$) hem integrali ıraksatır hem de $E$'de hiç bulunmayan $z < 1$ bölgesini dahil eder.`
        },
        {
          title: R`2. Düzlem–küre kesişiminden $\phi$ aralığını $[0, \frac{\pi}{3}]$ olarak kilitle`,
          math: R`\sec\phi = 2 \iff \cos\phi = \frac{1}{2} \implies \phi = \frac{\pi}{3}, \qquad 0 \le \phi \le \frac{\pi}{3},\quad 0 \le \theta \le 2\pi`,
          why: R`Işının kapağı kesebilmesi için giriş noktası çıkış noktasını geçmemelidir: $\sec\phi \le 2 \iff \cos\phi \ge \frac{1}{2}$, bu da $[0,\frac{\pi}{2})$ içinde tam olarak $0 \le \phi \le \frac{\pi}{3}$ verir. Geometrik kontrol: $z = 1$ ve $\rho = 2$ üçgeninde komşu/hipotenüs $= \frac{1}{2} = \cos 60^\circ$!`,
          rule: R`Değişken $\rho_1(\phi) \le \rho \le \rho_2(\phi)$ sınırında $\phi$ aralığı daima $\rho_1(\phi) = \rho_2(\phi)$ kesişim denkleminden belirlenir.`,
          pitfall: R`$\phi \in [0, \frac{\pi}{2}]$ almak bu soruda son derece sinsi bir tuzaktır: $(\frac{\pi}{3}, \frac{\pi}{2}]$ aralığında $\sec\phi > 2$ olduğundan iç integral negatifleşir ve $[0, \frac{\pi}{3}]$ katkısını tam olarak yok ederek cevabı $0$ çıkarır!`
        },
        {
          title: R`3. İntegrandı küresele çevir ve iç $\rho$ integralini al`,
          math: R`\begin{aligned}
\frac{1}{(x^2 + y^2 + z^2)^2}\,dV &= \frac{1}{\rho^4} \cdot \rho^2\sin\phi\,d\rho\,d\phi\,d\theta = \frac{\sin\phi}{\rho^2}\,d\rho\,d\phi\,d\theta, \\
\int_{\sec\phi}^{2} \rho^{-2}\,d\rho &= \left[-\frac{1}{\rho}\right]_{\sec\phi}^{2} = -\frac{1}{2} + \frac{1}{\sec\phi} = \cos\phi - \frac{1}{2}
\end{aligned}`,
          why: R`Küresel koordinatın neden kazandığı tam burada görülür: $\frac{1}{\rho^4}\cdot\rho^2 = \rho^{-2}$ tek bir kuvvet kuralıyla $-\frac{1}{\rho}$ olur ve $\frac{1}{\sec\phi} = \cos\phi$ sadeleşmesi bütün sekantları yok eder! Üstelik $0 \le \phi \le \frac{\pi}{3}$ boyunca $\cos\phi \ge \frac{1}{2}$ olduğundan $\cos\phi - \frac{1}{2} \ge 0$ kalır.`,
          rule: R`$\rho = \sec\phi$ sınırıyla birlikte gelen $\rho^{-2}$ integrali $-\frac{1}{\rho}$ ilkelini verip $1/\sec\phi = \cos\phi$ sayesinde temiz bir kosinüs ifadesine dönüşür.`
        },
        {
          title: R`4. Dış $\phi$ ve $\theta$ integrallerini $u = \cos\phi$ ile bitir`,
          math: R`\begin{aligned}
I &= \left(\int_{0}^{2\pi} d\theta\right) \int_{0}^{\pi/3} \left(\cos\phi - \frac{1}{2}\right)\sin\phi\,d\phi = 2\pi \int_{1/2}^{1} \left(u - \frac{1}{2}\right) du \\
&= 2\pi \left[\frac{u^2}{2} - \frac{u}{2}\right]_{1/2}^{1} = 2\pi \left(0 - \left(\frac{1}{8} - \frac{1}{4}\right)\right) = 2\pi \cdot \frac{1}{8} = \frac{\pi}{4}
\end{aligned}`,
          why: R`$u = \cos\phi \implies du = -\sin\phi\,d\phi$ dönüşümüyle $\phi = 0 \Rightarrow u = 1$ ve $\phi = \frac{\pi}{3} \Rightarrow u = \frac{1}{2}$ sınırları eksi işaretiyle ters dönerek temiz $[1/2, 1]$ aralığını verir. (Alternatif olarak $\int_{1/2}^1 (u - \frac{1}{2})\,du = \frac{1}{2}\bigl[(u - \frac{1}{2})^2\bigr]_{1/2}^1 = \frac{1}{8}$ de tek satırda görülür!)`,
          rule: R`$\int_0^{\phi_0} P(\cos\phi)\sin\phi\,d\phi = \int_{\cos\phi_0}^1 P(u)\,du$ özdeşliği küresel $\phi$ integrallerinde işaret hatasını önler.`,
          pitfall: R`$du = -\sin\phi\,d\phi$ eksisini unutup sınırları $[1, \frac{1}{2}]$ bırakmak cevabı $-\frac{\pi}{4}$ yapar; kesin pozitif integrand için negatif sonuç hemen fark edilmelidir.`
        },
        {
          title: R`5. Küre kapağı hacmiyle alt/üst sınır kontrolü yap`,
          math: R`V(E) = \frac{\pi h^2}{3}(3R - h) = \frac{\pi(1^2)}{3}(6 - 1) = \frac{5\pi}{3}, \qquad \frac{1}{16} \le \frac{1}{\rho^4} \le 1 \implies \frac{5\pi}{48} \le I \le \frac{5\pi}{3}`,
          why: R`Yarıçapı $R = 2$ ve yüksekliği $h = 2 - 1 = 1$ olan küre kapağının hacmi $\frac{5\pi}{3} \approx 5.24$'tür. Bölgede $1 \le \rho \le 2$ olduğundan $I$ değeri $\frac{5\pi}{48} \approx 0.33$ ile $\frac{5\pi}{3} \approx 5.24$ arasında kalmalıdır; $\frac{\pi}{4} \approx 0.79$ bu aralığa kusursuz biçimde yerleşir!`,
          rule: R`Koordinat seçiminde yalnız bölgeye değil **bölge + integrand çiftine** birlikte bak: düzlem kesiti silindirik gibi görünse de $(x^2+y^2+z^2)^{-2}$ integrandı ibreyi küresele çevirir.`
        }
      ],
      answerLatex: R`\iiint_E \frac{1}{(x^2 + y^2 + z^2)^2}\,dV = \frac{\pi}{4}`,
      takeaway: R`Yatay düzlem $z = c$ küresel koordinatlara engel değildir — sadece **$\rho = c\sec\phi$** sınırı getirir! Bölge düzlemin üstündeyse $\sec\phi$ alt sınır, altındaysa üst sınır olur; $\phi$ üst sınırını ise her zaman iki yüzeyin kesişiminden kilitle.`,
      followUpCheck: {
        prompt: R`Bu kez $z = 1$ yatay düzlemini **üst sınır** yapalım: $z \ge \sqrt{x^2 + y^2}$ üst konisinin içinde ve $z \le 1$ düzleminin altında kalan katı koni için küresel sınırlar ve hacim $V$ hangisidir?`,
        options: [
          R`$0 \le \theta \le 2\pi$, $0 \le \phi \le \frac{\pi}{4}$, $0 \le \rho \le \sec\phi$; $V = \dfrac{\pi}{3}$.`,
          R`$0 \le \theta \le 2\pi$, $0 \le \phi \le \frac{\pi}{4}$, $\sec\phi \le \rho \le 1$; $V = \dfrac{\pi}{3}$.`,
          R`$0 \le \theta \le 2\pi$, $0 \le \phi \le \frac{\pi}{3}$, $0 \le \rho \le \sec\phi$; $V = \dfrac{2\pi}{3}$.`,
          R`$0 \le \theta \le 2\pi$, $0 \le \phi \le \frac{\pi}{4}$, $0 \le \rho \le \cos\phi$; $V = \dfrac{\pi}{6}$.`
        ],
        correctIndex: 0,
        explanation: R`Orijinden çıkan ışın koni içinde ($0 \le \phi \le \frac{\pi}{4}$) $\rho = 0$'da başlar ve üst kapak olan $z = 1 \iff \rho = \sec\phi$ düzleminden çıkar! Hacim: $V = 2\pi\int_0^{\pi/4}\left[\frac{\rho^3}{3}\right]_0^{\sec\phi}\sin\phi\,d\phi = \frac{2\pi}{3}\int_0^{\pi/4}\frac{\sin\phi}{\cos^3\phi}\,d\phi = \frac{2\pi}{3}\int_{1/\sqrt{2}}^1 u^{-3}\,du = \frac{2\pi}{3}\left[-\frac{1}{2u^2}\right]_{1/\sqrt{2}}^1 = \frac{2\pi}{3}\left(-\frac{1}{2} + 1\right) = \frac{\pi}{3}$ ($R = 1, h = 1$ dik konisinin $\frac{1}{3}\pi R^2 h = \frac{\pi}{3}$ hacmiyle birebir tutar!).`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 13. hafta'
    }
  );
})();
