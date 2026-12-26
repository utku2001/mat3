/* MAT3 "Soru ile Öğren" — Modül 1: İki katlı integraller ve Jakobiyen (9. hafta · 2. Vize) */
(() => {
  'use strict';
  const R = String.raw;
  const reg = (window.MAT3_SORU_ILE_OGREN = window.MAT3_SORU_ILE_OGREN || {
    version: 1,
    modules: {},
    items: []
  });

  reg.modules['double-integrals'] = {
    id: 'double-integrals',
    order: 1,
    week: '9. hafta · 2. Vize',
    title: 'İki katlı integraller ve Jakobiyen',
    shortTitle: 'İki katlı',
    intro: R`Dikdörtgen bölgelerde akıllı Fubini sıra seçiminden Tip I/Tip II bölge çizimine, ilkelsiz integralleri açan sıra değiştirmeden alan–hacim–ortalama değer ve Jakobiyen determinantına ($dA = |J|\,du\,dv$ ve $J \equiv 0$) kadar 9. haftanın tüm omurgasını 14 kademeli dersle inşa et.`
  };

  reg.items.push(
    /* ======================================================================
       dbl-01 — Fubini Sıra Seçimi ve Ayrılabilirlik Sınırı (kolay · sec 0)
       ====================================================================== */
    {
      id: 'dbl-01',
      moduleId: 'double-integrals',
      order: 1,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 0,
        sectionTitle: 'İki katlı integralin anlamı ve dikdörtgen bölgeler'
      },
      title: 'Fubini Sıra Seçimi ve Ayrılabilirlik Sınırı',
      difficulty: 'kolay',
      estimatedMinutes: 5,
      prerequisiteConcept: R`Tek değişkenli belirli integral, temel trigonometrik ilkeller ($\int \sin(kx)\,dx$, $\int \cos(ky)\,dy$) ve kısmi sabit tutma mantığı`,
      conceptSummary: R`Dikdörtgen bir bölgede Fubini Teoremi $dy\,dx$ ile $dx\,dy$ sıralarının **aynı sonucu** verdiğini garanti eder, ancak iki sıranın işlem yükü gece ile gündüz kadar farklı olabilir. Bu soruda çarpım hâline ayrılamayan bir integrandda doğru sırayı seçerek kısmi integrasyondan tamamen kurtulmayı ve ayrılabilirlik kısayolunun sınırlarını netleştirmeyi öğreneceksin.`,
      prompt: R`$R = [1, 2] \times \left[0, \frac{\pi}{2}\right]$ dikdörtgeni üzerinde tanımlı aşağıdaki iki katlı integrali, en kısa yolu verecek Fubini sırasını seçerek hesaplayınız.`,
      promptLatex: R`\iint_R y\sin(xy)\,dA, \qquad R = [1, 2] \times \left[0, \frac{\pi}{2}\right]`,
      strategyCheck: {
        prompt: R`İntegrale başlamadan önce, $R = [1,2]\times\left[0,\frac{\pi}{2}\right]$ üzerinde $\iint_R y\sin(xy)\,dA$ hesabını kısmi integrasyona girmeden açan **en doğru başlangıç stratejisi** hangisidir?`,
        options: [
          R`**$dx\,dy$ sırasını seçmek:** İç integralde $y$ sabit kalır, böylece $y\sin(xy)\,dx$ doğrudan $-\cos(xy)$ türevi olarak kısmi integrasyonsuz açılır.`,
          R`**$dy\,dx$ sırasını seçmek:** İç integralde $x$ sabit kalır ve $y\sin(xy)$ ifadesinin $y$'ye göre ilkelini almak için kısmi integrasyona gerek kalmaz.`,
          R`**Ayrılabilirlik kuralını uygulamak:** Bölge dikdörtgen olduğu için integrali $\left(\int_1^2 \sin x\,dx\right)\left(\int_0^{\pi/2} y\sin y\,dy\right)$ çarpımına bölmek.`,
          R`**Kutupsal koordinatlara geçmek:** $xy$ çarpımı içerdiği için $x = r\cos\theta$, $y = r\sin\theta$ dönüşümü yapmak.`
        ],
        correctIndex: 0,
        explanation: R`**Doğru strateji $dx\,dy$ sırasıdır.** İç integral $x$'e göre alındığında $y$ sıradan bir sabit sayı gibi davranır; bu yüzden dışarıdaki $y$ çarpanı, $\sin(xy)$ içindeki $xy$'nin $x$'e göre türevi olarak hazır bekler ve $\frac{\partial}{\partial x}(-\cos(xy)) = y\sin(xy)$ hemen görülür. Buna karşılık **$dy\,dx$ tuzağında** $y$ hem dışarıda hem $\sin(xy)$ içinde yer aldığı için kısmi integrasyon gerekir; **ayrılabilirlik tuzağı** ise $\sin(xy) \ne \sin x \sin y$ olduğu için matematiksel olarak geçersizdir.`
      },
      steps: [
        {
          title: '1. Dikdörtgen sınırlarını eşle ve ayrılabilirliği sına',
          math: R`R = [1, 2] \times \left[0, \frac{\pi}{2}\right] \iff 1 \le x \le 2, \quad 0 \le y \le \frac{\pi}{2}`,
          why: R`Kartezyen çarpım $[a,b]\times[c,d]$ gösteriminde ilk aralık her zaman $x$'e, ikinci aralık $y$'ye aittir. Ayrılabilirlik kısayolu $\iint_{[a,b]\times[c,d]} g(x)h(y)\,dA = \left(\int_a^b g(x)\,dx\right)\left(\int_c^d h(y)\,dy\right)$ yalnızca integrand tek değişkenli iki fonksiyonun çarpımı ise çalışır; burada $\sin(xy)$ fonksiyonu $x$ ile $y$'yi birbirine kenetlediği için çarpıma ayrılamaz.`,
          rule: R`Ayrılabilirlik kuralı için **iki koşul birlikte** sağlanmalıdır: bölge sabit sınırlı bir dikdörtgen $[a,b]\times[c,d]$ olmalı **ve** integrand $g(x)\cdot h(y)$ biçiminde çarpanlara ayrılabilmelidir.`,
          pitfall: R`Bölge dikdörtgen diye $\sin(xy)$ ifadesini $\sin x \cdot \sin y$ şeklinde parçalama! Küçük bir test noktası olan $x = 1, y = \frac{\pi}{2}$ değerinde $\sin\frac{\pi}{2} = 1$ iken $\sin 1 \cdot \sin\frac{\pi}{2} = \sin 1 \approx 0.84 \ne 1$ farkı bu hatayı anında ele verir.`
        },
        {
          title: '2. Fubini ile kısmi integrasyonsuz sırayı (dx dy) kur',
          math: R`\iint_R y\sin(xy)\,dA = \int_0^{\pi/2} \left[\int_1^2 y\sin(xy)\,dx\right] dy`,
          why: R`İki katlı integrali $x$'e paralel şeritler hâlinde dilimlediğimizde her yatay $y$ kesitinde $y$ sabit tutulur. $y\sin(xy)$ ifadesinde $x$ yalnızca $\sin$'in içinde bir kez göründüğünden, önce $x$'e göre integrasyon almak fonksiyonu tek hamlede açar; oysa önce $y$'ye gitseydik $y$ iki yerde geçtiği için kısmi integrasyona girmek zorunda kalacaktık.`,
          rule: R`Sürekli bir fonksiyonda dikdörtgen bölgede Fubini Teoremi iki sırayı da eşit kılar; integrasyon değişkeni olarak ifadede **daha az yerde geçen** veya **iç fonksiyonun türevi dışarıda hazır bekleyen** değişkeni içe al.`,
          pitfall: R`Sırayı $dx\,dy$ yapıp sınırları ters eşleştirme (örneğin dışa $[1,2]$, içe $[0,\frac{\pi}{2}]$ yazma)! Her zaman en içteki diferansiyel ($dx$) en içteki integral sınırına ($x \in [1,2]$), en dıştaki diferansiyel ($dy$) en dıştaki sınıra ($y \in [0,\frac{\pi}{2}]$) aittir.`
        },
        {
          title: '3. İç integrali y sabitken x cinsinden hesapla',
          math: R`\begin{aligned}
\int_1^2 y\sin(xy)\,dx &= \Bigl[-\cos(xy)\Bigr]_{x=1}^{x=2} \\
&= -\cos(2y) - \bigl(-\cos(y)\bigr) = \cos y - \cos(2y)
\end{aligned}`,
          why: R`$y$ sabit bir katsayı gibi düşünüldüğünde $u = xy$ için $du = y\,dx$ olur; yani integrandin başındaki $y$ çarpanı tam olarak zincir kuralından gelen katsayıyı karşılar. Üst sınır $x = 2$ ve alt sınır $x = 1$ yalnızca $x$'in yerine konur, böylece geriye yalnızca dış değişken $y$'ye bağlı temiz bir ifade kalır.`,
          rule: R`İç integralde diğer değişken sabit bir sayıdır: $\frac{\partial}{\partial x}\bigl(-\cos(xy)\bigr) = y\sin(xy)$ türev kontrolünü zihninden yaparsan katsayı veya işaret hatası şansı sıfıra iner.`,
          pitfall: R`İç $dx$ integralini alırken $y$'yi de değişken sanıp $\frac{y^2}{2}$ yazma ya da $\sin(xy)$ ilkelinde $-\frac{\cos(xy)}{y}$ yazıp dıştaki $y$'yi unutma! Ayrıca $-\cos(2y) - (-\cos y)$ işlemindeki çift eksiyi kaçırıp $-\cos(2y) - \cos y$ yazmak sonucu bozar.`
        },
        {
          title: '4. Kalan tek değişkenli dış integrali tamamla ve sağla',
          math: R`\begin{aligned}
\int_0^{\pi/2} \bigl(\cos y - \cos(2y)\bigr)\,dy &= \left[\sin y - \frac{\sin(2y)}{2}\right]_0^{\pi/2} \\
&= \left(\sin\frac{\pi}{2} - \frac{\sin\pi}{2}\right) - \left(\sin 0 - \frac{\sin 0}{2}\right) \\
&= (1 - 0) - 0 = 1
\end{aligned}`,
          why: R`Şimdi elimizde standart bir tek değişkenli belirli integral var. $\cos(2y)$ teriminin ilkelinde $\frac{1}{2}$ katsayısı gelir; uç noktalar $y = \frac{\pi}{2}$ ve $y = 0$ yerine konduğunda $\sin\pi = 0$ ve $\sin 0 = 0$ sadeleşerek tam sayı olan $1$ sonucunu verir.`,
          rule: R`Sonucu hızlıca fiziksel/işaretsel olarak denetle: $R = [1,2]\times[0,\frac{\pi}{2}]$ üzerinde $xy \in [0,\pi]$ olduğundan $\sin(xy) \ge 0$ ve $y \ge 0$ olur; dolayısıyla integral kesinlikle **pozitif** çıkmak zorundadır.`
        }
      ],
      answerLatex: R`\iint_R y\sin(xy)\,dA = 1`,
      takeaway: R`Dikdörtgen bölgede Fubini sana **iki yoldan birini seçme özgürlüğü** verir: dışarıdaki çarpan hangi değişkenin türeviyle eşleşiyorsa o değişkeni içe al. Ayrılabilirlik kısayolunu ise ancak hem bölge dikdörtgen hem de integrand $g(x)h(y)$ biçimindeyse uygula.`,
      followUpCheck: {
        prompt: R`Aşağıdaki iki durumu birlikte değerlendiriniz: **(I)** $R = [0,1]\times[1,2]$ dikdörtgeninde $\iint_R x e^{xy}\,dA$ integralini kısmi integrasyonsuz çözmek için hangi sıra seçilmelidir? **(II)** $T = \{(x,y) : 0 \le x \le 1,\ 0 \le y \le x\}$ üçgeninde $\iint_T x e^y\,dA$ integrali $\left(\int_0^1 x\,dx\right)\left(\int_0^1 e^y\,dy\right)$ şeklinde ayrılabilir mi?`,
        options: [
          R`**(I)** $dx\,dy$ seçilmelidir; **(II)** ayrılabilir çünkü $x e^y = g(x)h(y)$ biçimindedir.`,
          R`**(I)** $dx\,dy$ seçilmelidir; **(II)** ayrılamaz çünkü üçgende $y$ sınırları sabit değildir.`,
          R`**(I)** $dy\,dx$ seçilmelidir; **(II)** ayrılamaz çünkü ayrılabilirlik yalnızca sabit sınırlı dikdörtgen bölgelerde geçerlidir.`,
          R`**(I)** $dy\,dx$ seçilmelidir; **(II)** ayrılabilir çünkü $x$ ve $y$ fonksiyonları ayrı çarpanlar hâlindedir.`
        ],
        correctIndex: 2,
        explanation: R`**(I)** $x e^{xy}$ ifadesinde $x$ çarpanı $xy$'nin $y$'ye göre türevidir; bu yüzden önce $y$ alınmalı ($dy\,dx$): $\int_1^2 x e^{xy}\,dy = [e^{xy}]_{y=1}^{y=2} = e^{2x} - e^x$, dış integral de $\frac{(e-1)^2}{2}$ olarak kısmi integrasyonsuz biter. **(II)** $x e^y$ ayrılabilir bir çarpım olsa da $T$ bir **üçgendir** ($0 \le y \le x$); $y$'nin üst sınırı $x$'e bağlı olduğu için iki bağımsız tek katlı integral çarpımına ayrılamaz (gerçek değer $\frac{1}{2}$ iken yanlış çarpım $\frac{e-1}{2} \approx 0.86$ verir).`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    /* ======================================================================
       dbl-02 — Tip I mi Tip II mi? Bölgeyi Parçalamadan Kurma (kolay · sec 1)
       ====================================================================== */
    {
      id: 'dbl-02',
      moduleId: 'double-integrals',
      order: 2,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 1,
        sectionTitle: 'Genel bölgeler: Tip I ve Tip II'
      },
      title: 'Tip I mi Tip II mi? Bölgeyi Parçalamadan Kurma',
      difficulty: 'kolay',
      estimatedMinutes: 6,
      prerequisiteConcept: R`İkinci dereceden denklem kökleri, parabol–doğru kesişimi ve tek değişkenli polinom integrali`,
      conceptSummary: R`Eğrilerle çevrili genel bir $D$ bölgesinde integrali **tek parçada** mı yoksa **ikiye bölerek** mi çözeceğini belirleyen karar, bölgeyi dikey oklarla (Tip I) mı yoksa yatay oklarla (Tip II) mı taradığındır. Bu soruda sağa açılan bir parabol ile doğru arasındaki bölgede Tip II seçiminin karekökleri ve bölge parçalamasını nasıl tek hamlede ortadan kaldırdığını göreceksin.`,
      prompt: R`$x = y^2$ parabolü ile $y = x - 2$ doğrusunun sınırladığı $D$ bölgesi üzerinde aşağıdaki iki katlı integrali hesaplayınız.`,
      promptLatex: R`\iint_D y\,dA, \qquad D:\ x = y^2 \text{ ve } y = x - 2 \text{ ile sınırlı bölge}`,
      strategyCheck: {
        prompt: R`$x = y^2$ ve $y = x - 2$ eğrilerinin sınırladığı $D$ bölgesini çizdiğinde, bölgeyi parçalamadan ve karekök kullanmadan **tek bir polinom integrali** veren yaklaşım hangisidir?`,
        options: [
          R`**Tip I ($dy\,dx$):** $0 \le x \le 4$ boyunca dikey oklar hep $y = x - 2$ doğrusundan girer ve $y = \sqrt{x}$ eğrisinden çıkar.`,
          R`**Tip II ($dx\,dy$):** $-1 \le y \le 2$ boyunca yatay oklar soldan hep $x = y^2$ parabolünden girer ve sağdan hep $x = y + 2$ doğrusundan çıkar.`,
          R`**Tip I ($dy\,dx$):** $1 \le x \le 4$ aralığı tüm bölgeyi kapsar, çünkü kesişim noktalarının $x$-koordinatları $1$ ve $4$'tür.`,
          R`**Tip II ($dx\,dy$):** Yatay oklar soldan $x = y + 2$ doğrusundan girer, sağdan $x = y^2$ parabolünden çıkar.`
        ],
        correctIndex: 1,
        explanation: R`**Tip II ($dx\,dy$) kesin kazanandır.** $x = y^2$ sağa açılan bir parabol olduğundan, $-1 \le y \le 2$ aralığında çizilen her yatay ok sol sınır olarak $x = y^2$ eğrisini, sağ sınır olarak $x = y + 2$ doğrusunu keser — tek parça ve sıfır karekök! **En tehlikeli tuzak ilk seçenektir:** $0 \le x \le 1$ bölgesinde parabolün **alt kolu** $y = -\sqrt{x}$ alt sınırı oluşturur; $y = x - 2$ doğrusu orada bölgenin dışındadır. Tip I seçilseydi $x = 1$ noktasından iki ayrı integral kurmak gerekirdi.`
      },
      steps: [
        {
          title: '1. Sınır denklemlerini x cinsinden yaz ve kesişimleri bul',
          math: R`\begin{aligned}
x = y^2 \quad \text{ve} \quad x = y + 2 &\implies y^2 = y + 2 \\
&\implies y^2 - y - 2 = (y - 2)(y + 1) = 0 \\
&\implies y = -1 \ (x = 1) \quad \text{ve} \quad y = 2 \ (x = 4)
\end{aligned}`,
          why: R`Her iki eğriyi de $x = h(y)$ biçimine getirmek hem kesişim noktalarını tek bir ikinci dereceden denklemle bulmamızı hem de $D$'nin dikey uzanımının $-1 \le y \le 2$ olduğunu görmemizi sağlar. Kesişim köşeleri $(1, -1)$ ve $(4, 2)$ olup parabolün tepe noktası $(0, 0)$ bölgenin en sol ucudur.`,
          rule: R`Genel bölgelerde sınır yazmaya başlamadan önce **kesişim noktalarının hem $x$ hem $y$ koordinatlarını** çıkar ve eğrilerin kabaca krokisini çiz.`,
          pitfall: R`Kesişimlerin $x$-koordinatları $1$ ve $4$ çıktı diye $D$'nin tüm $x$-aralığını $[1, 4]$ sanma! Parabolün tepe noktası $(0, 0)$ olduğu için $D$ bölgesi $0 \le x \le 1$ şeridine de taşar.`
        },
        {
          title: '2. Yatay tarama ile sol ve sağ sınırları test ederek belirle',
          math: R`y = 0 \text{ için: } x_{\text{parabol}} = 0 < 2 = x_{\text{doğru}} \implies D = \{(x,y) : -1 \le y \le 2,\ y^2 \le x \le y + 2\}`,
          why: R`Tip II ($dx\,dy$) düzeninde yatay bir ok soldan sağa doğru ilerler; okun ilk değdiği eğri alt sınır $h_1(y)$, çıktığı eğri üst sınır $h_2(y)$ olur. Aralıktan tek bir iç değer ($y = 0$) seçip iki $x$-değerini karşılaştırmak, hangi eğrinin solda kaldığını sıfır tereddütle kanıtlar.`,
          rule: R`Tip II ($dx\,dy$) sınırlarında **küçük olan (soldaki) eğri alt sınır**, **büyük olan (sağdaki) eğri üst sınır** olarak yazılır: $h_{\text{sol}}(y) \le x \le h_{\text{sağ}}(y)$.`,
          pitfall: R`Sol ve sağ sınırları yer değiştirip $\int_{y+2}^{y^2} y\,dx$ yazarsan, iç integralin işareti ters döner ve doğru cevabın eksilisi ($-\frac{9}{4}$) çıkar! Hızlı $y = 0$ testi bu hatayı her zaman önler.`
        },
        {
          title: '3. Tip II yinelenen integralini kur ve iç x integralini al',
          math: R`\begin{aligned}
\iint_D y\,dA &= \int_{-1}^{2} \int_{y^2}^{y+2} y\,dx\,dy \\
&= \int_{-1}^{2} y\Bigl[x\Bigr]_{x=y^2}^{x=y+2}\,dy \\
&= \int_{-1}^{2} y(y + 2 - y^2)\,dy = \int_{-1}^{2} (2y + y^2 - y^3)\,dy
\end{aligned}`,
          why: R`İç integral $x$'e göre alındığında $y$ sabit çarpan olarak dışarı çıkar; $\int_{y^2}^{y+2} 1\,dx = (y + 2) - y^2$ ifadesi tam olarak $y$ yüksekliğindeki yatay dilimin uzunluğunu verir. Bu uzunluğu $y$ ile çarptığımızda geriye yalnızca $y$'ye bağlı temiz bir kübik polinom kalır.`,
          rule: R`İntegrand iç değişkene bağlı değilse $\int_{h_1(y)}^{h_2(y)} f(y)\,dx = f(y)\bigl(h_2(y) - h_1(y)\bigr)$ şeklinde doğrudan **dilim genişliği × fonksiyon değeri** olarak yazılır.`,
          pitfall: R`Tip I ($dy\,dx$) kullanıp $\int_0^4 \int_{x-2}^{\sqrt{x}} y\,dy\,dx$ yazan öğrenci $0 \le x \le 1$ aralığında parabolün alt kolu $-\sqrt{x}$ yerine doğruyu kullandığı için $\frac{4}{3}$ gibi yanlış bir sayı bulur. Eğer Tip I kullanmak zorunlu olsaydı $\int_0^1\int_{-\sqrt{x}}^{\sqrt{x}} + \int_1^4\int_{x-2}^{\sqrt{x}}$ şeklinde **iki parça** yazmak şarttı.`
        },
        {
          title: '4. Dış y integralini hesapla ve işaretli toplamı yorumla',
          math: R`\begin{aligned}
\int_{-1}^{2} (2y + y^2 - y^3)\,dy &= \left[y^2 + \frac{y^3}{3} - \frac{y^4}{4}\right]_{-1}^{2} \\
&= \left(4 + \frac{8}{3} - 4\right) - \left(1 - \frac{1}{3} - \frac{1}{4}\right) \\
&= \frac{8}{3} - \frac{5}{12} = \frac{32 - 5}{12} = \frac{27}{12} = \frac{9}{4}
\end{aligned}`,
          why: R`Alt sınır $y = -1$ koyulurken tek kuvvetlerin $(-1)^3 = -1$ ve çift kuvvetlerin $(-1)^2 = (-1)^4 = +1$ işaretlerine dikkat etmek gerekir. Geometrik olarak $D$ bölgesinin bir bölümü $x$-ekseninin altında ($-1 \le y < 0$) yer aldığından orada $y < 0$ eksi katkı yapar; ancak $0 < y \le 2$ kısmındaki pozitif bölge çok daha geniş olduğu için net (işaretli) toplam $\frac{9}{4} > 0$ çıkar.`,
          rule: R`İki katlı integralde integrand $f(x,y)$ bölgenin bir kısmında negatifse sonuç **işaretli toplam**dır; bölgenin alanı $\mathrm{Alan}(D) = \frac{9}{2}$ olduğundan ortalama $y$ koordinatı $\bar{y} = \frac{9/4}{9/2} = \frac{1}{2} \in (-1, 2)$ sağlaması sonucun makul olduğunu doğrular.`,
          pitfall: R`Alt sınırda eksi işaretini parantez içine dağıtmadan $1 - \frac{1}{3} - \frac{1}{4}$ terimlerini tek tek çıkarmaya çalışmak sıkça pay/işaret hatası doğurur; üst ve alt sınır değerlerini ayrı parantezlerde sadeleştirip en sonda çıkar.`
        }
      ],
      answerLatex: R`\iint_D y\,dA = \frac{9}{4}`,
      takeaway: R`Eğriler $x = h(y)$ şeklinde kolay yazılıyorsa veya dikey oklar bölge içinde kural değiştiriyorsa **Tip II ($dx\,dy$)** integrali tek parçaya indirir. Kuralı asla ezberleme: her soruda dikey ve yatay ok geçirip tek parçada tarayan yönü seç.`,
      followUpCheck: {
        prompt: R`Şimdi yön tersine dönüyor: $y = x^2$ parabolü ile $y = 2x + 3$ doğrusunun sınırladığı $E$ bölgesi üzerinde $\iint_E f(x,y)\,dA$ integralini **tek parçada ve kareköksüz** kurmak için doğru sınırlar hangisidir?`,
        options: [
          R`Tip I ($dy\,dx$): $\displaystyle\int_{-1}^{3}\int_{x^2}^{2x+3} f(x,y)\,dy\,dx$`,
          R`Tip II ($dx\,dy$): $\displaystyle\int_{1}^{9}\int_{(y-3)/2}^{\sqrt{y}} f(x,y)\,dx\,dy$`,
          R`Tip I ($dy\,dx$): $\displaystyle\int_{-1}^{3}\int_{2x+3}^{x^2} f(x,y)\,dy\,dx$`,
          R`Tip I ($dy\,dx$): $\displaystyle\int_{0}^{3}\int_{x^2}^{2x+3} f(x,y)\,dy\,dx$`
        ],
        correctIndex: 0,
        explanation: R`Burada parabol **yukarı açıldığı** ($y = x^2$) için dikey oklar (Tip I) kazanır! Kesişim: $x^2 = 2x + 3 \implies (x - 3)(x + 1) = 0 \implies x \in [-1, 3]$. $x = 0$ testinde $0 < 3$ olduğundan altta $y = x^2$, üstte $y = 2x + 3$ vardır ve tek integral $\int_{-1}^3\int_{x^2}^{2x+3} f\,dy\,dx$ elde edilir. Tip II denenseydi $0 \le y \le 1$ parabol tabanı kaçırılır veya iki parçaya bölünmek zorunda kalınırdı; bu yüzden "her zaman Tip II" değil, **her zaman çizime göre tek parçalı yön** seçilir.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    /* ======================================================================
       dbl-03 — Sıra Değiştirerek İlkelsiz İntegrali Açma (orta · sec 2)
       ====================================================================== */
    {
      id: 'dbl-03',
      moduleId: 'double-integrals',
      order: 3,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 2,
        sectionTitle: 'İntegrasyon sırasını değiştirme'
      },
      title: 'Sıra Değiştirerek İlkelsiz İntegrali Açma',
      difficulty: 'orta',
      estimatedMinutes: 7,
      prerequisiteConcept: R`Tip I–Tip II bölge dönüşümü, $y = x^2 \iff x = \sqrt{y}$ ($x \ge 0$) eğri tersleme ve tek değişkenli $u$-dönüşümü`,
      conceptSummary: R`$e^{x^3}$, $e^{y^2}$ veya $\sin(x^2)$ gibi fonksiyonların temel fonksiyonlarla kapalı ilkeli yoktur; ancak iki katlı integralde integrasyon sırasını değiştirdiğinde yeni iç integral tam da $u$-dönüşümünün eksikliğini çektiği çarpanı (burada $x^2$'yi) kendiliğinden üretir. Bu soruda eşitsizlik $\to$ çizim $\to$ ters sınır okuma zincirini hatasız kurmayı öğreneceksin.`,
      prompt: R`Aşağıdaki yinelenen integrali, integrasyon sırasını değiştirerek hesaplayınız.`,
      promptLatex: R`\int_0^4 \int_{\sqrt{y}}^{2} e^{x^3}\,dx\,dy`,
      strategyCheck: {
        prompt: R`$\int_0^4 \int_{\sqrt{y}}^{2} e^{x^3}\,dx\,dy$ integrali verildiği hâliyle neden çözülemez ve ilk doğru hamle nedir?`,
        options: [
          R`İntegral işaretlerini doğrudan yer değiştirip $\int_{\sqrt{y}}^{2} \int_0^4 e^{x^3}\,dy\,dx$ yazarak önce $y$'ye göre integral almak.`,
          R`İç integralde $u = x^3$ dönüşümü yapıp $dx = \frac{du}{3x^2}$ yazarak integrali doğrudan $x$'e göre çözmek.`,
          R`$e^{x^3}$ fonksiyonunun $x$'e göre temel ilkeli yoktur; önce $0 \le y \le 4,\ \sqrt{y} \le x \le 2$ bölgesini $xy$-düzleminde çizip sırayı $dy\,dx$ olarak yeniden okumak.`,
          R`$x = r\cos\theta,\ y = r\sin\theta$ kutupsal dönüşümüyle integrandi radyal biçime çevirmek.`
        ],
        correctIndex: 2,
        explanation: R`**$e^{x^3}$ ifadesinin $x$'e göre temel ilkeli olmadığı için doğrudan $dx$ integrali tıkanır** ($u = x^3$ yazılırsa $x^2$ çarpanı olmadığından $\frac{1}{3}u^{-2/3}e^u$ gibi yine ilkelsiz bir ifadeye saplanırız). Sınırları körlemesine takas etmek ise dış sınıra $\sqrt{y}$ değişkenini yerleştirir ki bu tamamen yasaktır! Tek çıkış yolu verilen eşitsizliklerden $D$ bölgesini çizip sırayı geometrik olarak $dy\,dx$'e çevirmektir.`
      },
      steps: [
        {
          title: '1. Verilen sınırlardan bölge eşitsizliklerini ve eğrileri çıkar',
          math: R`0 \le y \le 4, \qquad \sqrt{y} \le x \le 2 \quad \Longleftrightarrow \quad y = x^2 \ (x \ge 0),\ x = 2,\ y = 0`,
          why: R`Dış integral $y$'nin sabit aralığını ($0 \le y \le 4$), iç integral ise her yatay dilimde $x$'in solda $x = \sqrt{y}$ eğrisinden sağda $x = 2$ düşey doğrusuna uzandığını söyler. $x = \sqrt{y}$ denkleminin karesini alırken $x \ge 0$ işaret bilgisini saklarız: bu, $y = x^2$ parabolünün yalnızca **sağ koludur** ve köşeleri $(0,0)$, $(2,0)$, $(2,4)$ olan eğrisel bir üçgen tanımlar.`,
          rule: R`Sıra değiştirmede ilk adım her zaman cebirden geometriye geçmektir: sınırları dört eşitliğe ($y=0$, $y=4$, $x=\sqrt{y}$, $x=2$) ayırıp köşe noktalarını işaretle.`,
          pitfall: R`Sınırları hiç çizmeden doğrudan ters çevirip $\int_{\sqrt{y}}^2\int_0^4 e^{x^3}\,dy\,dx$ yazma! **Altın alarm:** Dış integral sınırlarında herhangi bir değişken ($x$ veya $y$) görünüyorsa kurulum kesinlikle yanlıştır.`
        },
        {
          title: '2. Bölgeyi Tip I (dy dx) olarak yeniden oku ve test noktasıyla doğrula',
          math: R`D = \{(x,y) : 0 \le x \le 2,\ 0 \le y \le x^2\} \implies \int_0^4\int_{\sqrt{y}}^{2} e^{x^3}\,dx\,dy = \int_0^2\int_0^{x^2} e^{x^3}\,dy\,dx`,
          why: R`Bölgede $x$ solda $0$'dan sağda $2$'ye uzanır. Her sabit $x \in [0, 2]$ için dikey bir ok çizdiğimizde, ok altta $y = 0$ ekseninden girer ve üstte $y = x^2$ parabolüne çarparak çıkar. Emin olmak için iç bölgeden $(1, \tfrac{1}{2})$ noktasını kontrol edelim: $0 \le \tfrac{1}{2} \le 4$ ve $\sqrt{0.5} \approx 0.71 \le 1 \le 2$ sağlandığına göre bölge parabolün **altında** ($0 \le y \le x^2$) kalmaktadır.`,
          rule: R`Sıra değiştirdikten sonra **alan sağlaması** yap ($f = 1$ koy): eski integral $\int_0^4 (2 - \sqrt{y})\,dy = 8 - \frac{16}{3} = \frac{8}{3}$ ile yeni integral $\int_0^2 x^2\,dx = \frac{8}{3}$ eşitse sınırların kesinlikle doğrudur.`,
          pitfall: R`$y = x^2$ eğrisinin üstündeki bölgeyi sanıp $x^2 \le y \le 4$ yazmak bu sorudaki en yaygın çizim hatasıdır! $(1, 2)$ gibi üst taraftan bir nokta $\sqrt{2} \le 1$ eşitsizliğini bozar ($1.41 \not\le 1$) ve hatayı saniyeler içinde yakalar.`
        },
        {
          title: '3. Yeni iç y integralini alarak eksik x² çarpanını üret',
          math: R`\int_0^2 \int_0^{x^2} e^{x^3}\,dy\,dx = \int_0^2 e^{x^3}\Bigl[y\Bigr]_{y=0}^{y=x^2}\,dx = \int_0^2 x^2 e^{x^3}\,dx`,
          why: R`Yeni sırada $e^{x^3}$ fonksiyonu $y$'ye hiç bağlı olmadığından iç integralde tam bir sabit çarpan gibi bekler. İçteki $\int_0^{x^2} 1\,dy = x^2$ sonucu, dışarıya tam da $x^3$'ün türevinde ($3x^2$) ihtiyacımız olan $x^2$ çarpanını teslim eder — sıra değiştirmenin tüm büyüsü budur!`,
          rule: R`Sıra değiştirdiğinde yeni iç integral integrandin içinde olmayan **eksik diferansiyel çarpanını** üretmiyorsa sınırlarını veya seçtiğin sırayı tekrar kontrol et.`
        },
        {
          title: '4. u = x³ dönüşümüyle tek katlı integrali bitir',
          math: R`\begin{aligned}
u = x^3 &\implies du = 3x^2\,dx \implies x^2\,dx = \frac{1}{3}\,du \\
x = 0 \to u = 0, &\quad x = 2 \to u = 8 \\
\int_0^2 x^2 e^{x^3}\,dx &= \frac{1}{3}\int_0^8 e^u\,du = \frac{1}{3}\Bigl[e^u\Bigr]_0^8 = \frac{e^8 - 1}{3}
\end{aligned}`,
          why: R`Belirli integralde $u$-dönüşümü yaparken sınırları da doğrudan $u$'ya taşımak ($0 \to 0$ ve $2 \to 2^3 = 8$) geri dönüşüm hatasını ortadan kaldırır. Son adımda $e^0 = 1$ değerini çıkarmayı unutmuyoruz.`,
          rule: R`Üstel integrallerde alt sınır $0$ olduğunda $e^0 = 1$ olduğunu her zaman açıkça yaz; $e^0$'ı $0$ gibi atlamak cevabı $1/3$ kadar kaydırır.`,
          pitfall: R`Sınırları $u$'ya çevirmeyi unutup $[e^u]_0^2 = e^2 - 1$ yazmak veya $e^0 = 0$ sanıp $\frac{e^8}{3}$ bırakmak en sık puan götüren son-adım hatalarıdır.`
        }
      ],
      answerLatex: R`\int_0^4 \int_{\sqrt{y}}^{2} e^{x^3}\,dx\,dy = \frac{e^8 - 1}{3}`,
      takeaway: R`İç integralde $e^{x^3}, e^{y^2}, \sin(x^2), \frac{\sin x}{x}$ gibi ilkelsiz bir kalıp gördüğün an refleksin **eşitsizlik $\to$ çizim $\to$ sıra değiştirme** olmalıdır. Sınırların doğruluğunu tek bir iç test noktası ve alan sağlamasıyla her zaman garantiye al.`,
      followUpCheck: {
        prompt: R`Sürekli bir $f(x,y)$ fonksiyonu için $\displaystyle\int_0^4 \int_{y/2}^{2} f(x,y)\,dx\,dy$ integralinin integrasyon sırası $dy\,dx$ yapıldığında elde edilen **doğru eşdeğer integral** hangisidir?`,
        options: [
          R`$\displaystyle\int_0^2 \int_{2x}^{4} f(x,y)\,dy\,dx$`,
          R`$\displaystyle\int_0^2 \int_{0}^{2x} f(x,y)\,dy\,dx$`,
          R`$\displaystyle\int_{y/2}^{2} \int_{0}^{4} f(x,y)\,dy\,dx$`,
          R`$\displaystyle\int_0^4 \int_{0}^{x/2} f(x,y)\,dy\,dx$`
        ],
        correctIndex: 1,
        explanation: R`Verilen eşitsizlikler $0 \le y \le 4$ ve $\frac{y}{2} \le x \le 2$ şeklindedir. $x = \frac{y}{2} \iff y = 2x$ doğrusunun **sağında** ($x \ge \frac{y}{2}$, yani $y \le 2x$) ve $x = 2$ doğrusunun solunda kalan üçgenin köşeleri $(0,0)$, $(2,0)$, $(2,4)$'tür. Dikey oklar $0 \le x \le 2$ aralığında altta $y = 0$'dan girip üstte $y = 2x$'ten çıktığından doğru sonuç $\int_0^2\int_0^{2x} f(x,y)\,dy\,dx$ olur (alan sağlaması: eski $\int_0^4 (2 - \frac{y}{2})\,dy = 4$, yeni $\int_0^2 2x\,dx = 4$). İlk şık doğrunun **üst** üçgenini verir.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    /* ======================================================================
       dbl-04 — İki Yüzey Arası Hacim, Simetri ve Ortalama Değer (orta · sec 3)
       ====================================================================== */
    {
      id: 'dbl-04',
      moduleId: 'double-integrals',
      order: 4,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 3,
        sectionTitle: 'İki katlı integralle alan, hacim ve ortalama değer'
      },
      relatedSections: [1],
      title: 'İki Yüzey Arası Hacim, Simetri ve Ortalama Değer',
      difficulty: 'orta',
      estimatedMinutes: 8,
      prerequisiteConcept: R`Tip II integral kurulumu, simetrik $[-a, a]$ aralığında tek–çift fonksiyon integrali ve yamuk alanı`,
      conceptSummary: R`Hacim sorularında taban bölgesi $R$'nin tüm sınırları her zaman açıkça verilmez; iki yüzeyin kesişimi ($z_{\text{üst}} = z_{\text{alt}}$) gizli sınırı belirler. Bu soruda iki parabolik silindir arasındaki hacmi $(z_{\text{üst}} - z_{\text{alt}})$ ile kurmayı, simetrik aralıkta tek terimleri anında sıfırlamayı ve $\mathrm{Alan}(R)$'ye bölerek ortalama yüksekliği bulmayı öğreneceksin.`,
      prompt: R`$z = y^2$ ve $z = 2 - y^2$ yüzeyleri arasında kalan ve $xy$-düzlemindeki izdüşümü $0 \le x \le 2 - y$ koşulunu sağlayan katı cismin hacmini ($V$) ve $R$ tabanı üzerindeki ortalama dikey yüksekliğini ($z_{\text{ort}} = \frac{1}{\mathrm{Alan}(R)}\iint_R (z_{\text{üst}} - z_{\text{alt}})\,dA$) bulunuz.`,
      promptLatex: R`z_{\text{alt}} = y^2, \qquad z_{\text{üst}} = 2 - y^2, \qquad 0 \le x \le 2 - y`,
      strategyCheck: {
        prompt: R`Soruda $y$ için açık bir sayısal aralık verilmemiştir. Taban bölgesi $R$'nin $y$-sınırlarını ve hacim integrandını bulmanın doğru yolu nedir?`,
        options: [
          R`İki yüzeyin kesişimini ($2 - y^2 = y^2 \implies y \in [-1, 1]$) bularak $y$-aralığını belirlemek ve $R$ üzerinde $(z_{\text{üst}} - z_{\text{alt}}) = 2 - 2y^2$ integrandını almak.`,
          R`Üst yüzeyde $z = 0$ koyarak $2 - y^2 = 0 \implies y \in [-\sqrt{2}, \sqrt{2}]$ aralığını almak ve yalnız $2 - y^2$ fonksiyonunu entegre etmek.`,
          R`$2 - y = 0$ eşitliğinden $y \in [0, 2]$ almak ve $y^2 - (2 - y^2) = 2y^2 - 2$ integrandını entegre etmek.`,
          R`Tabanı $[0, 2] \times [-1, 1]$ dikdörtgeni alıp $2 - 2y^2$ integrandını bu dikdörtgen üzerinde hesaplamak.`
        ],
        correctIndex: 0,
        explanation: R`**İki yüzey arasında sıkışan bir cismin $xy$-düzlemindeki gölgesi, yüzeylerin çakışıp cismin kapandığı $z_{\text{üst}} = z_{\text{alt}}$ eğrisiyle sınırlanır.** $2 - y^2 = y^2 \implies y^2 = 1 \implies -1 \le y \le 1$ elde edilir; bu aralıkta $2 - y^2 \ge y^2$ olduğundan dikey sütun yüksekliği $z_{\text{üst}} - z_{\text{alt}} = 2 - 2y^2 \ge 0$ olur. Yalnız $z_{\text{üst}}$ entegre etmek altındaki boşluğu da hacme katar; $z_{\text{alt}} - z_{\text{üst}}$ almak ise negatif hacim çıkarır.`
      },
      steps: [
        {
          title: '1. Yüzey kesişiminden gizli y-sınırlarını ve R tabanını bul',
          math: R`\begin{aligned}
z_{\text{üst}} = z_{\text{alt}} &\implies 2 - y^2 = y^2 \implies 2y^2 = 2 \implies y = \pm 1 \\
R &= \{(x,y) : -1 \le y \le 1,\ 0 \le x \le 2 - y\}
\end{aligned}`,
          why: R`$|y| > 1$ için $y^2 > 2 - y^2$ olur; yani iki yüzey $y = -1$ ve $y = 1$ doğrularında kesişerek cismi kapatır. $y = 0$ noktasında $2 - 0^2 = 2 > 0 = 0^2$ olduğu için tavan $z_{\text{üst}} = 2 - y^2$, taban $z_{\text{alt}} = y^2$'dir. Ayrıca $-1 \le y \le 1$ aralığında $2 - y \in [1, 3] > 0$ olduğundan $R$ tabanı köşeleri $(0,-1),(3,-1),(1,1),(0,1)$ olan bir dik yamuktur.`,
          rule: R`Taban bölgesi tam verilmediyse önce $z_{\text{üst}} = z_{\text{alt}}$ kesişimini çöz, sonra bölgenin içinden bir test noktasıyla $z_{\text{üst}} \ge z_{\text{alt}}$ sıralamasını doğrula.`,
          pitfall: R`Hacim sorusunda yalnızca üst yüzeyi ($z = 2 - y^2$) entegre edip alt yüzeyi ($z = y^2$) çıkarmayı unutmak ya da $y^2 - (2 - y^2)$ şeklinde ters çıkarıp negatif hacim bulmak en yaygın iki hatadır.`
        },
        {
          title: '2. Hacim integralini kur ve iç x integralini hesapla',
          math: R`\begin{aligned}
V &= \iint_R \bigl(z_{\text{üst}} - z_{\text{alt}}\bigr)\,dA = \int_{-1}^{1}\int_{0}^{2-y} \bigl((2 - y^2) - y^2\bigr)\,dx\,dy \\
&= \int_{-1}^{1} (2 - 2y^2)\Bigl[x\Bigr]_{x=0}^{x=2-y}\,dy = \int_{-1}^{1} (2 - 2y^2)(2 - y)\,dy
\end{aligned}`,
          why: R`$x$ sınırları $y$'nin fonksiyonu ($0 \le x \le 2 - y$) ve $y$ sabit $[-1, 1]$ aralığında olduğu için bölge doğrudan Tip II ($dx\,dy$) biçimindedir. Üstelik yükseklik $2 - 2y^2$ ifadesi $x$'ten bağımsız olduğu için iç integral hemen yamuğun yatay genişliği olan $(2 - y)$ ile çarpıma dönüşür.`,
          rule: R`İki yüzey arası hacim her $(x,y) \in R$ üzerindeki dikey sütun yüksekliklerinin toplamıdır: $V = \iint_R (z_{\text{üst}} - z_{\text{alt}})\,dA \ge 0$.`
        },
        {
          title: '3. Simetrik [-1, 1] aralığında tek terimleri sıfırlayarak V değerini bul',
          math: R`\begin{aligned}
(2 - 2y^2)(2 - y) &= \underbrace{(4 - 4y^2)}_{\text{çift}} + \underbrace{(-2y + 2y^3)}_{\text{tek}} \\
V &= \int_{-1}^{1}(4 - 4y^2)\,dy + \underbrace{\int_{-1}^{1}(-2y + 2y^3)\,dy}_{=\,0} \\
&= 2\int_{0}^{1}(4 - 4y^2)\,dy = 2\left[4y - \frac{4y^3}{3}\right]_0^1 = 2\left(4 - \frac{4}{3}\right) = \frac{16}{3}
\end{aligned}`,
          why: R`İntegral aralığı $[-1, 1]$ orijine göre simetriktir. Tek fonksiyonların ($-2y$ ve $2y^3$) $[-1, 0]$ ve $[0, 1]$ üzerindeki alanları birbirini tam sıfırlar; çift fonksiyonun ($4 - 4y^2$) integrali ise $[0, 1]$ aralığının iki katına eşittir. Bu hem aritmetiği yarıya indirir hem de alt sınır $-1$ kaynaklı işaret hatalarını önler.`,
          rule: R`Simetrik $[-a, a]$ aralığında $\int_{-a}^a (\text{tek})\,dy = 0$ ve $\int_{-a}^a (\text{çift})\,dy = 2\int_0^a (\text{çift})\,dy$ kuralı geçerlidir.`,
          pitfall: R`Çift terimi $[0, 1]$ aralığına indirgerken başındaki **$2$ çarpanını** unutmak hacmi yarıya ($\frac{8}{3}$) düşürür! Ayrıca aralık $[-a, a]$ gibi simetrik değilse (örneğin $[-1, 2]$) tek terimler sıfırlanmaz.`
        },
        {
          title: R`4. Taban alanını hesapla ve ortalama yüksekliği ($z_{\text{ort}}$) çıkar`,
          math: R`\begin{aligned}
\mathrm{Alan}(R) &= \int_{-1}^{1}\int_{0}^{2-y} 1\,dx\,dy = \int_{-1}^{1}(2 - y)\,dy = 2\int_0^1 2\,dy = 4 \\
z_{\text{ort}} &= \frac{V}{\mathrm{Alan}(R)} = \frac{16/3}{4} = \frac{4}{3}
\end{aligned}`,
          why: R`Ortalama değer, cismin hacmini aynı $R$ tabanı üzerine düz bir prizma gibi yaydığımızda elde edilecek yüksekliği verir. $\mathrm{Alan}(R)$ değerini yamuk formülüyle de anında doğrulayabiliriz: paralel kenarlar $3$ ($y = -1$'de) ve $1$ ($y = 1$'de), yükseklik $2$ olduğundan $\frac{3+1}{2}\cdot 2 = 4$. Bulduğumuz $z_{\text{ort}} = \frac{4}{3} \approx 1.33$ değeri, yüksekliğin en küçük değeri $0$ ile en büyük değeri $2$ arasında tam mantıklı bir yerde durur.`,
          rule: R`Ortalama değer formülünde payda her zaman **bölgenin alanıdır**: $f_{\text{ort}} = \frac{1}{\mathrm{Alan}(R)}\iint_R f\,dA$, ve sonuç mutlaka $\min_R f \le f_{\text{ort}} \le \max_R f$ aralığında olmalıdır.`,
          pitfall: R`Ortalama değeri bulurken sonucu $\mathrm{Alan}(R)$ yerine yalnızca dış aralık uzunluğuna ($1 - (-1) = 2$) bölmek çok sık yapılan bir hatadır ($16/6 = 8/3 > 2$ çıkardı ki maksimum yükseklik $2$'yi aşması hatayı anında ele verir!).`
        }
      ],
      answerLatex: R`V = \frac{16}{3}, \qquad z_{\text{ort}} = \frac{4}{3}`,
      takeaway: R`İki yüzey arası hacimde refleksin önce $z_{\text{üst}} = z_{\text{alt}}$ ile $R$ gölgesini çıkarmak, sonra $\iint_R (z_{\text{üst}} - z_{\text{alt}})\,dA$ kurmaktır. Ortalama değerde sonucu mutlaka $\mathrm{Alan}(R)$'ye böl ve cevabın $\min f$ ile $\max f$ arasında kaldığını denetle.`,
      followUpCheck: {
        prompt: R`**İstatistik bağlantısı:** $(X,Y)$ sürekli rastgele vektörünün $R = [0,1]^2$ karesi üzerindeki ortak olasılık yoğunluk fonksiyonu $f_{X,Y}(x,y) = c(x+y)$ (dışarıda $0$) olarak veriliyor. Toplam olasılık $\iint_R f_{X,Y}\,dA = 1$ koşulundan $c$ sabiti ve $P(Y \le X)$ olasılığı hangisidir?`,
        options: [
          R`$c = 2$ ve $P(Y \le X) = \displaystyle\int_0^1\int_0^x 2(x+y)\,dy\,dx = 1$`,
          R`$c = 1$ ve $P(Y \le X) = \displaystyle\int_0^1\int_x^1 (x+y)\,dy\,dx = \frac{1}{4}$`,
          R`$c = \frac{1}{2}$ ve $P(Y \le X) = \displaystyle\int_0^1\int_0^1 \frac{1}{2}(x+y)\,dy\,dx = \frac{1}{2}$`,
          R`$c = 1$ ve $P(Y \le X) = \displaystyle\int_0^1\int_0^x (x+y)\,dy\,dx = \frac{1}{2}$`
        ],
        correctIndex: 3,
        explanation: R`Önce normalizasyon integralini hesaplayalım: $\iint_{[0,1]^2} c(x+y)\,dA = c\int_0^1 \bigl[xy + \frac{y^2}{2}\bigr]_0^1\,dx = c\int_0^1 (x + \frac{1}{2})\,dx = c(1) = 1 \implies c = 1$. Ardından $\{Y \le X\}$ olayı $[0,1]^2$ içinde $0 \le x \le 1,\ 0 \le y \le x$ üçgenine karşılık gelir: $P(Y \le X) = \int_0^1\int_0^x (x+y)\,dy\,dx = \int_0^1 \frac{3}{2}x^2\,dx = \frac{1}{2}$. (Ayrıca $f(x,y) = x+y$ ve $[0,1]^2$ simetrik olduğundan $P(Y \le X) = P(X \le Y) = \frac{1}{2}$ sezgisel olarak da hemen görülür!)`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    /* ======================================================================
       dbl-05 — Doğrusal Olmayan Jakobiyen ve Ters Jakobiyen Kuralı (orta · sec 4)
       ====================================================================== */
    {
      id: 'dbl-05',
      moduleId: 'double-integrals',
      order: 5,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 4,
        sectionTitle: 'Fonksiyonel determinant (Jakobiyen) kavramı'
      },
      title: 'Doğrusal Olmayan Jakobiyen ve Ters Jakobiyen Kuralı',
      difficulty: 'orta',
      estimatedMinutes: 8,
      prerequisiteConcept: R`Kısmi türev (bölüm kuralı) ve $2 \times 2$ determinant hesabı`,
      conceptSummary: R`Koordinat dönüşümleri çoğu zaman $x(u,v), y(u,v)$ biçiminde değil, doğrudan $u(x,y), v(x,y)$ biçiminde verilir. Bu soruda olasılık teorisinin ünlü Beta–Gamma dönüşümü üzerinde **Ters Jakobiyen Kuralını** kullanarak alan ölçeği $|J|$'yi zahmetsizce bulmayı ve sonucu mutlaka yeni $(u,v)$ değişkenleri cinsinden ifade etmeyi öğreneceksin.`,
      prompt: R`Birinci bölgede ($x > 0,\ y > 0$) tanımlı aşağıdaki doğrusal olmayan dönüşüm için $\dfrac{\partial(x,y)}{\partial(u,v)}$ Jakobiyen determinantını $(u,v)$ cinsinden hesaplayınız ve $dA$ alan elemanını $(u,v)$ koordinatlarında yazınız.`,
      promptLatex: R`u = x + y, \qquad v = \frac{y}{x + y} \qquad (x > 0,\ y > 0)`,
      strategyCheck: {
        prompt: R`Dönüşüm $u = u(x,y)$ ve $v = v(x,y)$ olarak verildiğinde, integralde kullanacağımız $\dfrac{\partial(x,y)}{\partial(u,v)}$ Jakobiyenini ve $dA$ elemanını bulmanın en verimli ve hatasız yolu nedir?`,
        options: [
          R`Doğrudan $\frac{\partial(u,v)}{\partial(x,y)}$ determinantını hesaplayıp tersini almadan $dA = \left|\frac{\partial(u,v)}{\partial(x,y)}\right|\,du\,dv$ yazmak.`,
          R`Yalnızca ana köşegen türevlerini ($u_x \cdot v_y$) çarpıp yan türevleri ($u_y, v_x$) ihmal etmek.`,
          R`Determinantı hesapladıktan sonra sonucu $x, y$ değişkenleriyle bırakıp $du\,dv$ integralinin içine doğrudan koymak.`,
          R`Önce hazır formüllerden $\frac{\partial(u,v)}{\partial(x,y)}$ determinantını hesaplamak, ardından $\frac{\partial(x,y)}{\partial(u,v)} = \left(\frac{\partial(u,v)}{\partial(x,y)}\right)^{-1}$ kuralıyla çarpmaya göre tersini alıp $(u,v)$ cinsinden yazmak.`
        ],
        correctIndex: 3,
        explanation: R`**Ters Jakobiyen Kuralı** ($\frac{\partial(x,y)}{\partial(u,v)} = 1 / \frac{\partial(u,v)}{\partial(x,y)}$), $x$ ve $y$'yi çözmeye uğraşmadan önce hazır olan $u(x,y), v(x,y)$ kısmi türevlerinden gitmeyi sağlar. **En ölümcül iki tuzak:** (1) $\frac{\partial(u,v)}{\partial(x,y)}$'yi ters çevirmeden doğrudan $dA$'ya koymak (burada $u$ yerine $\frac{1}{u}$ verir!) ve (2) sonucu $x + y$ hâlinde bırakıp yeni değişkenler $(u,v)$ ile karıştırmaktır.`
      },
      steps: [
        {
          title: '1. u ve v fonksiyonlarının (x, y) kısmi türevlerini hesapla',
          math: R`\begin{aligned}
u = x + y &\implies u_x = 1, \qquad u_y = 1 \\
v = \frac{y}{x + y} &\implies v_x = -\frac{y}{(x+y)^2}, \qquad v_y = \frac{1\cdot(x+y) - y\cdot 1}{(x+y)^2} = \frac{x}{(x+y)^2}
\end{aligned}`,
          why: R`$v = y(x+y)^{-1}$ ifadesinde $x$'e göre kısmi türev alırken $y$ sabit katsayı gibi durur; bu yüzden $v_x = -y(x+y)^{-2}$ gelir. $y$'ye göre türevde ise $y$ hem payda hem paydada yer aldığı için bölüm kuralı uygulanır ve paydaki $y$'ler sadeleşerek sade bir $x$ bırakır.`,
          rule: R`Ters Jakobiyen matrisinin 1. satırı $u$'nun gradyanı $(u_x, u_y)$, 2. satırı $v$'nin gradyanı $(v_x, v_y)$ olarak düzenlenir.`,
          pitfall: R`$v_y$ alırken paydadaki $y$'yi unutup $\frac{1}{x+y}$ yazmak çok sık yapılan bir kısmi türev dikkatsizliğidir; $y$ hem payda hem paydada olduğu için bölüm kuralı zorunludur.`
        },
        {
          title: '2. Ters Jakobiyen determinantını ∂(u,v)/∂(x,y) olarak hesapla',
          math: R`\begin{aligned}
\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} u_x & u_y \\ v_x & v_y \end{vmatrix}
&= \begin{vmatrix} 1 & 1 \\ -\dfrac{y}{(x+y)^2} & \dfrac{x}{(x+y)^2} \end{vmatrix} \\
&= \frac{x}{(x+y)^2} - \left(-\frac{y}{(x+y)^2}\right) = \frac{x + y}{(x+y)^2} = \frac{1}{x + y}
\end{aligned}`,
          why: R`Ana köşegen çarpımı $\frac{x}{(x+y)^2}$ ile ters köşegen çarpımı $-\frac{y}{(x+y)^2}$ çıkarıldığında çift eksi artıya döner; pay $x + y$ olur ve paydadaki $(x+y)^2$'nin bir kuvvetini götürerek son derece temiz $\frac{1}{x+y}$ sonucunu bırakır.`,
          rule: R`$2 \times 2$ determinant her zaman **ana köşegen eksi ters köşegen** ($u_x v_y - u_y v_x$) biçiminde hesaplanır; eksi işaretli girdilerde parantez kullanmak işaret hatasını önler.`,
          pitfall: R`$\frac{x}{(x+y)^2} - \frac{y}{(x+y)^2} = \frac{x-y}{(x+y)^2}$ yazıp çift eksiyi unutmak! Bu hatayı yaparsan sadeleşme gerçekleşmez ve $x - y$ ifadesi $u, v$ cinsinden çirkinleşir — beklenmedik çirkinleşme daima bir işaret alarmıdır.`
        },
        {
          title: '3. Ters Jakobiyen kuralını uygula ve (u, v) cinsine çevir',
          math: R`\frac{\partial(x,y)}{\partial(u,v)} = \left(\frac{\partial(u,v)}{\partial(x,y)}\right)^{-1} = \frac{1}{\frac{1}{x+y}} = x + y = u`,
          why: R`Geometrik olarak $\frac{\partial(u,v)}{\partial(x,y)}$ bize $xy$-alanının $uv$-düzlemine geçerken kaç kat ölçeklendiğini söyler ($\Delta u\,\Delta v \approx \frac{1}{x+y}\Delta x\,\Delta y$). Bizim integralde aradığımız ise tersi olan $dA = dx\,dy$ alanının $du\,dv$ cinsinden ölçeğidir; bu yüzden çarpmaya göre tersini alırız ve $u = x + y$ tanımını yerine koyarak tüm ifadeyi yalnızca yeni $(u,v)$ değişkenlerine geçiririz.`,
          rule: R`Tersinir $C^1$ dönüşümlerde $\dfrac{\partial(x,y)}{\partial(u,v)} \cdot \dfrac{\partial(u,v)}{\partial(x,y)} = 1$ özdeşliği geçerlidir ve nihai Jakobiyen daima **yeni değişkenler $(u,v)$** cinsinden yazılmalıdır.`,
          pitfall: R`$\frac{1}{u}$ değerini ters çevirmeden doğrudan $dA$'ya yazmak veya sonucu $x + y$ şeklinde eski değişkenlerle bırakmak iki katlı integral dönüşümünü tamamen geçersiz kılar.`
        },
        {
          title: '4. Mutlak değerle dA elemanını yaz ve doğrudan terslemeyle sağla',
          math: R`\begin{aligned}
x > 0,\ y > 0 &\implies u = x + y > 0 \implies |J| = |u| = u \\
dA &= \left|\frac{\partial(x,y)}{\partial(u,v)}\right|\,du\,dv = u\,du\,dv
\end{aligned}`,
          why: R`Alan pozitif bir büyüklük olduğu için $dA$ daima $|J|\,du\,dv$ mutlak değerini taşır; burada birinci bölgede $u = x + y > 0$ olduğundan $|u| = u$ olur. Sağlama olarak doğrudan ters dönüşümü de görebiliriz: $y = uv$ ve $x = u(1-v)$ alınırsa $\begin{vmatrix} 1-v & -u \\ v & u \end{vmatrix} = u(1-v) + uv = u$ çıkar ve aynı sonucu doğrular.`,
          rule: R`Alan dönüşümünde $dA = \left|\frac{\partial(x,y)}{\partial(u,v)}\right|\,du\,dv$ mutlak değerini asla atlama; işaret yalnızca yönelimi, mutlak değer ise gerçek alan büyüme oranını verir.`
        }
      ],
      answerLatex: R`\frac{\partial(x,y)}{\partial(u,v)} = u, \qquad dA = u\,du\,dv \quad (u > 0)`,
      takeaway: R`$u(x,y), v(x,y)$ hazır verildiğinde önce $\frac{\partial(u,v)}{\partial(x,y)}$ determinantını al, sonra **ters çevir**, **mutlak değer al** ve **$(u,v)$ cinsinden yaz**. Bu Beta–Gamma dönüşümü YTÜ İstatistik'te bağımsız Gamma dağılımlarının toplam ve oran yoğunluğunu ($f_{U,V}(u,v) = f_{X,Y}(x,y)\cdot u$) türetirken de birebir karşına çıkacaktır.`,
      followUpCheck: {
        prompt: R`Bir $(u,v) = T^{-1}(x,y)$ dönüşümü için $\dfrac{\partial(u,v)}{\partial(x,y)} = -4x^2$ bulunmuştur. Buna göre $x = 2$ noktasındaki $dA = \left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|\,du\,dv$ alan ölçek katsayısı kaçtır?`,
        options: [
          R`$-\dfrac{1}{16}$`,
          R`$\dfrac{1}{16}$`,
          R`$16$`,
          R`$-16$`
        ],
        correctIndex: 1,
        explanation: R`$x = 2$ noktasında $\frac{\partial(u,v)}{\partial(x,y)} = -4(2^2) = -16$ olur. Önce **Ters Jakobiyen Kuralı** ile çarpmaya göre tersini alırız: $\frac{\partial(x,y)}{\partial(u,v)} = -\frac{1}{16}$. Ardından $dA$ alan ölçeği pozitif olmak zorunda olduğundan **mutlak değer** alırız: $\left|-\frac{1}{16}\right| = \frac{1}{16}$. Diğer üç seçenek sırasıyla mutlak değeri, ters çevirmeyi veya her ikisini birden unutan tuzaklardır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta (İstatistik bağlantılı)'
    },

    /* ======================================================================
       dbl-06 — İki Parçalı İntegrali Tek İntegrale Birleştirme (zor · sec 2, rel:[1])
       ====================================================================== */
    {
      id: 'dbl-06',
      moduleId: 'double-integrals',
      order: 6,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 2,
        sectionTitle: 'İntegrasyon sırasını değiştirme'
      },
      relatedSections: [1],
      title: 'İki Parçalı İntegrali Tek İntegrale Birleştirme',
      difficulty: 'zor',
      estimatedMinutes: 10,
      prerequisiteConcept: R`İki katlı integralde bölge toplamsallığı ($\iint_{D_1 \cup D_2} = \iint_{D_1} + \iint_{D_2}$), Tip I $\to$ Tip II sıra değiştirme ve $u$-dönüşümü`,
      conceptSummary: R`Sınavların en seçici sorularından biri, aynı ilkelsiz integranda sahip **iki komşu integral toplamını** tek bir geometrik bölge altında birleştirip ters sırada çözmektir. Bu soruda $D_1$ ve $D_2$ dik üçgenlerinin $x = 1$ boyunca birleşerek oluşturduğu tek üçgende $dx\,dy$ sırasına geçince, yatay dilim genişliği $(2 - 2y)$'nin $u = 2y - y^2$ için gereken türevi nasıl kusursuzca ürettiğini göreceksin.`,
      prompt: R`Aşağıdaki iki yinelenen integralin toplamını, bölgeleri tek bir bölge altında birleştirip integrasyon sırasını değiştirerek hesaplayınız.`,
      promptLatex: R`I = \int_0^1 \int_0^x e^{2y - y^2}\,dy\,dx + \int_1^2 \int_0^{2-x} e^{2y - y^2}\,dy\,dx`,
      strategyCheck: {
        prompt: R`Verilen toplamda her iki integral de $dy\,dx$ sırasında neden tıkanır ve bunları tek bir çözülebilir integrale dönüştüren geometrik hamle nedir?`,
        options: [
          R`Üst sınırları cebirsel olarak toplayıp $\int_0^2 \int_0^{x + (2-x)} e^{2y-y^2}\,dy\,dx = \int_0^2\int_0^2 e^{2y-y^2}\,dy\,dx$ yazmak.`,
          R`$e^{2y-y^2}$ fonksiyonunun $y$'ye göre temel ilkeli yoktur; $D_1$ ve $D_2$ üçgenleri $x = 1$ kenarında bitişerek köşeleri $(0,0),(2,0),(1,1)$ olan tek üçgeni oluşturur ve bu üçgen $dx\,dy$ sırasında tek integral verir.`,
          R`İç integralde $u = 2y - y^2$ dönüşümü uygulayarak her iki integrali ayrı ayrı $dy\,dx$ sırasında doğrudan hesaplamak.`,
          R`İki parçayı birleştirmeden her birinin sırasını $dx\,dy$ yapıp ayrı ayrı çözmek, çünkü her parça tek başına $du = (2-2y)\,dy$ çarpanını verir.`
        ],
        correctIndex: 1,
        explanation: R`**$e^{2y-y^2} = e^{1-(y-1)^2}$ kaydırılmış bir Gauss fonksiyonudur ve $y$'ye göre temel ilkeli yoktur.** İki bölge aynı integranda sahip olup $x = 1$ boyunca bitiştiğinden, birleşimleri $D = D_1 \cup D_2$ tek bir ikizkenar üçgendir. $dx\,dy$ sırasına geçildiğinde yatay genişlik $(2 - y) - y = 2 - 2y$ olarak gelir ve tek adımda üssün tam türevi $(2y - y^2)' = 2 - 2y$ oluşur. (Ayrı ayrı ters çevrildiğinde her parça D şıkkının iddia ettiği $2 - 2y$ yerine yalnızca yarısı olan $1 - y$ çarpanını verir; her biri tek başına $\frac{e-1}{2}$ olarak çözülebilse de iki ayrı sınır kurulumu gereksiz iş üretir. Üst sınırları cebirsel toplamak ise bölgeyi dikdörtgene şişirerek tamamen yanlış bir integral verir.)`
      },
      steps: [
        {
          title: '1. D₁ ve D₂ alt bölgelerini eşitsizliklerden çiz ve köşeleri çıkar',
          math: R`\begin{aligned}
D_1 &= \{(x,y) : 0 \le x \le 1,\ 0 \le y \le x\} &&\longrightarrow \text{köşeler } (0,0),\ (1,0),\ (1,1) \\
D_2 &= \{(x,y) : 1 \le x \le 2,\ 0 \le y \le 2 - x\} &&\longrightarrow \text{köşeler } (1,0),\ (2,0),\ (1,1)
\end{aligned}`,
          why: R`İlk integral $y = 0$ ekseni ile $y = x$ doğrusu arasında $0 \le x \le 1$ şeridini, ikinci integral ise $y = 0$ ekseni ile $y = 2 - x$ doğrusu arasında $1 \le x \le 2$ şeridini tarar. $x = 1$ doğrusunda iki üst sınır da $y = 1$ değerinde buluşur; yani $D_1$ ve $D_2$ ortak kenarı $x = 1$ ($0 \le y \le 1$) olan bitişik iki dik üçgendir.`,
          rule: R`Aynı integranda sahip iki integral toplamıyla karşılaştığında önce alt bölgelerin ortak kenar paylaşıp paylaşmadığını kontrol et: içleri ayrık $D_1, D_2$ için $\iint_{D_1} f + \iint_{D_2} f = \iint_{D_1 \cup D_2} f$.`,
          pitfall: R`İki integralin üst sınırlarını $x + (2 - x) = 2$ şeklinde cebirsel toplama! İntegral sınırları toplanmaz; bölgeler düzlemde geometrik olarak birleştirilir.`
        },
        {
          title: '2. Birleşik D üçgenini Tip II (dx dy) için tek parçada oku',
          math: R`\begin{aligned}
\text{Sol kenar: } y = x &\iff x = y \\
\text{Sağ kenar: } y = 2 - x &\iff x = 2 - y \\
D = D_1 \cup D_2 &= \{(x,y) : 0 \le y \le 1,\ y \le x \le 2 - y\}
\end{aligned}`,
          why: R`Birleşik $D$ üçgeninin tabanı $y = 0$ boyunca $[0, 2]$, tepe noktası ise $(1, 1)$'dir. Dolayısıyla $y$ değerleri $0$'dan $1$'e giderken her yatay ok solda $x = y$ kenarından girer ve sağda $x = 2 - y$ kenarından çıkar — dikey oklarla iki parçada yazılan üçgen, yatay oklarla tek integrale düşer!`,
          rule: R`Tip I'den Tip II'ye geçerken her eğri denklemini $x$ cinsinden çöz ($y = 2 - x \implies x = 2 - y$) ve **alan sağlaması** yap: $\mathrm{Alan}(D_1)+\mathrm{Alan}(D_2) = \frac{1}{2}+\frac{1}{2} = 1$ ile $\int_0^1 \bigl((2-y)-y\bigr)\,dy = \int_0^1 (2-2y)\,dy = 1$ birebir örtüşür.`,
          pitfall: R`$y = 2 - x$ sınırını $x$ cinsinden çözmeyi unutup sağ sınıra hâlâ $2 - x$ yazmak (iç $dx$ sınırında $x$ bulunamaz!) veya dış $y$ sınırını taban uzunluğu olan $[0, 2]$ sanmak en sık yapılan hatalardır.`
        },
        {
          title: '3. Birleşik integrali kur ve iç x integralini hesapla',
          math: R`\begin{aligned}
I &= \int_0^1 \int_y^{2-y} e^{2y - y^2}\,dx\,dy \\
&= \int_0^1 e^{2y - y^2}\Bigl[x\Bigr]_{x=y}^{x=2-y}\,dy \\
&= \int_0^1 (2 - 2y)\,e^{2y - y^2}\,dy
\end{aligned}`,
          why: R`$e^{2y - y^2}$ ifadesi $x$'e bağlı olmadığı için iç integralde sabit kalır; üst sınır $(2 - y)$ ile alt sınır $y$ arasındaki fark tam olarak $(2 - 2y)$ yatay genişliğini verir. İşte $(2 - 2y)$ çarpanı, üssün $(2y - y^2)' = 2 - 2y$ türeviyle birebir aynıdır!`,
          rule: R`İki parçalı bir integral birleştirilip ters çevrildiğinde iç integralden çıkan genişlik farkı $h_2(y) - h_1(y)$, dışarıdaki ilkelsiz fonksiyonu açan kilit çarpanı verir.`
        },
        {
          title: '4. u = 2y − y² dönüşümüyle son integrali çöz ve sınır kontrolü yap',
          math: R`\begin{aligned}
u = 2y - y^2 &\implies du = (2 - 2y)\,dy \\
y = 0 \to u = 0, &\quad y = 1 \to u = 2(1) - 1^2 = 1 \\
I &= \int_0^1 e^u\,du = \Bigl[e^u\Bigr]_0^1 = e - 1
\end{aligned}`,
          why: R`$y = 0$'da $u = 0$ ve $y = 1$'de $u = 1$ olduğu için dönüşüm integral sınırlarını $[0, 1]$ olarak korur ve sonuç $e^1 - e^0 = e - 1$ çıkar. Hızlı büyüklük sağlaması: $D$ üzerinde $0 \le 2y - y^2 \le 1$ olduğundan $1 \le e^{2y-y^2} \le e \approx 2.72$ ve $\mathrm{Alan}(D) = 1$ iken integral mutlaka $[1, e]$ aralığında olmalıdır; $e - 1 \approx 1.72$ bu testi mükemmel geçer.`,
          rule: R`Karmaşık bir integralin sonunda $\min_D f \cdot \mathrm{Alan}(D) \le I \le \max_D f \cdot \mathrm{Alan}(D)$ eşitsizliğiyle 5 saniyelik büyüklük sağlaması yap.`,
          pitfall: R`Sınırları $u$'ya dönüştürürken $y = 1$ için $u = 2 - 1 = 1$ yerine yanlışlıkla $2$ yazmak veya $e^0 = 1$ terimini düşürüp yalnızca $e$ bırakmak cevabı bozar.`
        }
      ],
      answerLatex: R`I = e - 1`,
      takeaway: R`Aynı ilkelsiz integranda sahip **iki parçalı toplam** gördüğünde parçaları ayrı çözmeye çalışmak yerine önce düzlemde birleştir: ortak kenar kaybolur, iki integral tek integrale düşer ve yeni iç genişlik $u$-dönüşümünün kapısını açar.`,
      followUpCheck: {
        prompt: R`Aşağıdaki iki parçalı Tip II integral toplamını tek bir Tip I ($dy\,dx$) integraline birleştirdiğinizde elde edilen doğru ifade hangisidir?`,
        math: R`\int_0^1 \int_0^y f(x,y)\,dx\,dy + \int_1^3 \int_0^{(3-y)/2} f(x,y)\,dx\,dy`,
        options: [
          R`$\displaystyle\int_0^1 \int_0^{3-2x} f(x,y)\,dy\,dx$`,
          R`$\displaystyle\int_0^3 \int_x^{(3-x)/2} f(x,y)\,dy\,dx$`,
          R`$\displaystyle\int_0^1 \int_x^{3-2x} f(x,y)\,dy\,dx$`,
          R`$\displaystyle\int_0^1 \int_{3-2x}^{x} f(x,y)\,dy\,dx$`
        ],
        correctIndex: 2,
        explanation: R`İlk parça $0 \le y \le 1,\ 0 \le x \le y$ (köşeler $(0,0),(0,1),(1,1)$), ikinci parça $1 \le y \le 3,\ 0 \le x \le \frac{3-y}{2}$ (köşeler $(0,1),(1,1),(0,3)$) üçgenidir. Ortak $y = 1$ kenarında birleştiklerinde köşeleri $(0,0),(0,3),(1,1)$ olan tek üçgen oluşur. Dikey taramada $0 \le x \le 1$, alt kenar $y = x$, üst kenar ise $x = \frac{3-y}{2} \iff y = 3 - 2x$ olduğundan doğru tek integral $\int_0^1\int_x^{3-2x} f(x,y)\,dy\,dx$ olur (alan sağlaması: $\frac{1}{2} + 1 = \frac{3}{2}$ ve $\int_0^1 (3-3x)\,dx = \frac{3}{2}$).`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    /* ======================================================================
       dbl-07 — Jakobiyen = 0: Fonksiyonel Bağımlılık ve Bağıntı Kurma (zor · sec 4)
       ====================================================================== */
    {
      id: 'dbl-07',
      moduleId: 'double-integrals',
      order: 7,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 4,
        sectionTitle: 'Fonksiyonel determinant (Jakobiyen) kavramı'
      },
      title: 'Jakobiyen = 0: Fonksiyonel Bağımlılık ve Bağıntı Kurma',
      difficulty: 'zor',
      estimatedMinutes: 10,
      prerequisiteConcept: R`Kısmi türev ($\arctan$ ve bölüm türevi), $2 \times 2$ determinant, gradyan paralelliği ve $\tan(\alpha + \beta)$ toplam formülü`,
      conceptSummary: R`Jakobiyen yalnızca integralde alan ölçeği değildir; bir açık bölgede **özdeş olarak sıfır** çıkması ($J \equiv 0$) dönüşümün iki boyutlu alanı sıfıra çökerterek düzlemi bir eğriye indirgediğini, yani $u$ ile $v$'nin **fonksiyonel olarak bağımlı** olduğunu gösterir. YTÜ MAT2001 sınavlarının klasik başlığı olan bu konuda $J \equiv 0$ kanıtını yapıp ardından $u$ ile $v$ arasındaki açık bağıntıyı iki farklı yoldan yakalamayı öğreneceksin.`,
      prompt: R`$D = \{(x,y) \in \mathbb{R}^2 : xy < 1\}$ açık bölgesi üzerinde tanımlı aşağıdaki $u(x,y)$ ve $v(x,y)$ fonksiyonlarının fonksiyonel olarak bağımlı olduğunu Jakobiyen determinantı ile gösteriniz ve $u$ ile $v$ arasındaki açık bağıntıyı bulunuz.`,
      promptLatex: R`u(x,y) = \frac{x + y}{1 - xy}, \qquad v(x,y) = \arctan x + \arctan y \qquad (xy < 1)`,
      strategyCheck: {
        prompt: R`$C^1$ sınıflı iki $u(x,y)$ ve $v(x,y)$ fonksiyonunun bir $D$ açık bölgesi üzerinde **fonksiyonel olarak bağımlı** olup olmadığını belirleyen doğru determinant testi hangisidir?`,
        options: [
          R`$\frac{\partial(u,v)}{\partial(x,y)}$ determinantının $(0,0)$ gibi tek bir noktada veya bir doğru üzerinde $0$ çıkmasını göstermek yeterlidir.`,
          R`$u_x = v_x$ ve $u_y = v_y$ eşitliklerinin sağlanıp sağlanmadığını kontrol etmek.`,
          R`$\frac{\partial(u,v)}{\partial(x,y)} \equiv 0$ eşitliğinin $D$ bölgesinin **her noktasında özdeş olarak** sağlandığını göstermek, ardından $F(u,v) = 0$ açık bağıntısını kurmak.`,
          R`$\frac{\partial(u,v)}{\partial(x,y)} \equiv 1$ olduğunu göstermek; çünkü birim determinant bağımlılığı garanti eder.`
        ],
        correctIndex: 2,
        explanation: R`**Fonksiyonel bağımlılık testi, Jakobiyenin bölgenin tümünde özdeş olarak sıfır ($J \equiv 0$) olmasını gerektirir.** Geometrik olarak $J(x,y) = u_x v_y - u_y v_x = 0$ koşulu her noktada $\nabla u \parallel \nabla v$ demektir; yani $u$ ile $v$'nin seviye eğrileri çakışır ve $2$B bölge $uv$-düzleminde sıfır alanlı $1$B bir eğriye çöker. Determinantın yalnızca tek bir noktada veya tek bir doğruda sıfır olması bağımlılık kanıtı değildir; ayrıca soruda istenen açık bağıntıyı bulmadan sadece $J \equiv 0$ yazıp durmak çözümü yarım bırakır.`
      },
      steps: [
        {
          title: '1. u ve v fonksiyonlarının kısmi türevlerini sade biçimde çıkar',
          math: R`\begin{aligned}
u_x &= \frac{1\cdot(1 - xy) - (x + y)(-y)}{(1 - xy)^2} = \frac{1 + y^2}{(1 - xy)^2}, &
u_y &= \frac{1\cdot(1 - xy) - (x + y)(-x)}{(1 - xy)^2} = \frac{1 + x^2}{(1 - xy)^2} \\
v_x &= \frac{1}{1 + x^2}, &
v_y &= \frac{1}{1 + y^2}
\end{aligned}`,
          why: R`$u(x,y)$ fonksiyonu $x$ ve $y$'ye göre simetrik olduğundan $u_x$'i bölüm kuralıyla hesapladıktan sonra $x \leftrightarrow y$ değişimiyle $u_y$'yi anında yazabilir ve kontrol edebiliriz. $1 - xy > 0$ ($xy < 1$) koşulu paydanın $D$ üzerinde asla sıfır olmadığını güvence altına alır.`,
          rule: R`Simetrik ifadelerde $u_y(x,y) = u_x(y,x)$ özelliğini kullanmak hem hız kazandırır hem de bölüm kuralındaki işaret hatalarını yakalar.`,
          pitfall: R`Bölüm kuralında paydanın türevi olan $(-y)$ işaretini unutup $u_x = \frac{1 - 2xy - y^2}{(1-xy)^2}$ yazmak sık yapılan bir hatadır! Payda $(1-xy)$'nin $x$'e göre türevi $-y$'dir ve eksi ile çarpılınca $-xy + xy = 0$ sadeleşmesini yapar.`
        },
        {
          title: '2. Jakobiyen determinantını kur ve tüm D üzerinde J ≡ 0 olduğunu kanıtla',
          math: R`\begin{aligned}
\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} u_x & u_y \\ v_x & v_y \end{vmatrix}
&= \begin{vmatrix} \dfrac{1+y^2}{(1-xy)^2} & \dfrac{1+x^2}{(1-xy)^2} \\ \dfrac{1}{1+x^2} & \dfrac{1}{1+y^2} \end{vmatrix} \\
&= \frac{1 + y^2}{(1 - xy)^2}\cdot\frac{1}{1 + y^2} - \frac{1 + x^2}{(1 - xy)^2}\cdot\frac{1}{1 + x^2} \\
&= \frac{1}{(1 - xy)^2} - \frac{1}{(1 - xy)^2} \equiv 0
\end{aligned}`,
          why: R`Ana köşegende $(1 + y^2)$ çarpanları, ters köşegende ise $(1 + x^2)$ çarpanları birbirini tamamen sadeleştirir ve $D$ bölgesindeki **her** $(x,y)$ noktası için sonuç tam olarak $0$ çıkar. Bu, her noktada $\nabla u = \frac{(1+x^2)(1+y^2)}{(1-xy)^2}\nabla v = (1+u^2)\nabla v$ paralelliğinin ve $2$B bölgenin $1$B bir eğriye çöküşünün cebirsel kanıtıdır.`,
          rule: R`Bir bağlantılı açık $D$ bölgesinde $\frac{\partial(u,v)}{\partial(x,y)} \equiv 0$ (özdeş olarak sıfır) ise $u$ ve $v$ yerel olarak fonksiyonel bağımlıdır: $F(u,v) = 0$ biçiminde sabit olmayan bir bağıntı vardır.`,
          pitfall: R`Determinantın sıfır olduğunu görünce "bağımlıdır" yazıp soruyu orada bırakma! Sınav sorularının ikinci yarısı neredeyse her zaman $u$ ile $v$ arasındaki **açık bağıntıyı** ister.`
        },
        {
          title: '3. Açık bağıntıyı hem kesit hilesiyle hem trigonometriyle kur',
          math: R`\begin{aligned}
\text{Kesit hilesi } (y = 0): &\quad u = x,\ v = \arctan x \implies x = \tan v \implies u = \tan v \\
\text{Genel kanıt } (xy < 1): &\quad \tan v = \tan(\arctan x + \arctan y) = \frac{\tan(\arctan x) + \tan(\arctan y)}{1 - \tan(\arctan x)\tan(\arctan y)} = \frac{x + y}{1 - xy} = u
\end{aligned}`,
          why: R`Bağıntıyı bulmanın iki şık yolu vardır: Birincisi, $u = \Phi(v)$ bağıntısı tüm $D$'de geçerli olduğundan tek bir değişkeni kolay bir değere (burada $y = 0$) sabitlemek $\Phi$'yi anında ele verir: $u = \tan v$. İkincisi, tanjant toplam formülüyle bu bağıntının yalnızca $y = 0$'da değil tüm $D$ üzerinde özdeş olarak sağlandığını kesinleştiririz.`,
          rule: R`$J \equiv 0$ kanıtlandıktan sonra $u = \Phi(v)$ ilişkisini hızlıca tahmin etmek için **$y = 0$ (veya $x = 0$) kesiti** al, ardından elde ettiğin bağıntıyı genel $(x,y)$ için cebirsel olarak doğrula.`,
          pitfall: R`Yalnızca $y = 0$ kesitine bakıp genel $(x,y)$ doğrulaması yapmamak veya $xy < 1$ koşulunun neden verildiğini gözden kaçırmak kavramsal boşluk bırakır.`
        },
        {
          title: '4. xy < 1 bölge şartının tan v üzerindeki rolünü doğrula',
          math: R`\alpha = \arctan x,\ \beta = \arctan y \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \implies \cos(\alpha + \beta) = \cos\alpha\cos\beta(1 - xy) > 0 \implies v \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)`,
          why: R`$\cos\alpha > 0$ ve $\cos\beta > 0$ iken $xy < 1 \iff 1 - xy > 0$ koşulu $\cos(\alpha + \beta) > 0$ olmasını, yani $v = \arctan x + \arctan y$ açısının tam olarak $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ aralığında kalmasını sağlar. Böylece $\tan v$ fonksiyonu $D$ üzerinde hiçbir noktada tanımsız olmaz ve hem $u = \tan v$ hem de $v = \arctan u$ tek bir dalda küresel olarak geçerlidir.`,
          rule: R`Fonksiyonel bağımlılıkta tanım bölgesini kontrol et: $D$ bağlantılı olduğu için bulduğun $u = \tan v$ (veya $v = \arctan u$) bağıntısı dal sıçraması ($\pm \pi$) yaşamadan tüm $D$'de tek bir formülle çalışır.`
        }
      ],
      answerLatex: R`\frac{\partial(u,v)}{\partial(x,y)} \equiv 0, \qquad u = \tan v \quad (xy < 1)`,
      takeaway: R`Fonksiyonel bağımlılık için Jakobiyenin **tek bir noktada veya doğruda değil, tüm bölgede özdeş olarak sıfır ($J \equiv 0$)** olması gerekir. Kanıttan sonra $y = 0$ kesitiyle aday bağıntıyı yakalayıp genel $(x,y)$ için doğrulamak en hızlı ve güvenilir sınav yöntemidir.`,
      followUpCheck: {
        prompt: R`$\mathbb{R}^2$ üzerinde $u(x,y) = x + y$ ve $v(x,y) = x^2 + y^2$ fonksiyonlarını inceleyiniz. Jakobiyenleri $J = \dfrac{\partial(u,v)}{\partial(x,y)} = 2(y - x)$ olduğuna göre $u$ ve $v$ tüm $\mathbb{R}^2$ üzerinde fonksiyonel olarak bağımlı mıdır?`,
        options: [
          R`**Hayır, bağımsızdırlar:** $J = 2(y - x)$ yalnızca $y = x$ doğrusu üzerinde sıfırdır, tüm $\mathbb{R}^2$ üzerinde özdeş olarak sıfır değildir.`,
          R`**Evet, bağımlıdırlar:** $J$ sıfır değerini alabildiği için tüm $\mathbb{R}^2$ üzerinde $v = u^2$ bağıntısı vardır.`,
          R`**Evet, bağımlıdırlar:** $y = x$ üzerinde $J = 0$ olduğundan $v = \frac{1}{2}u^2$ tüm düzlemde geçerlidir.`,
          R`**Karar verilemez:** $v = x^2 + y^2$ doğrusal olmadığı için Jakobiyen testi bu fonksiyonlarda uygulanamaz.`
        ],
        correctIndex: 0,
        explanation: R`$\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} 1 & 1 \\ 2x & 2y \end{vmatrix} = 2(y - x)$ ifadesi $y \ne x$ olan hiçbir noktada sıfır değildir (örneğin $(0,1)$ noktasında $J = 2 \ne 0$). Dolayısıyla $J \not\equiv 0$ ve fonksiyonlar **bağımsızdır**! Somut karşı örnek: $(1,0)$ ve $(\frac{1}{2}, \frac{1}{2})$ noktalarının ikisi de $u = 1$ verirken $v(1,0) = 1 \ne \frac{1}{2} = v(\frac{1}{2},\frac{1}{2})$ çıkar; yani $v$, yalnızca $u$'nun bir fonksiyonu olamaz.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    /* ======================================================================
       dbl-08 — Ayrılabilirlik Kısayolu ve Simetrik Dikdörtgende Tek/Çift Elemesi (kolay · sec 0)
       ====================================================================== */
    {
      id: 'dbl-08',
      moduleId: 'double-integrals',
      order: 8,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 0,
        sectionTitle: 'İki katlı integralin anlamı ve dikdörtgen bölgeler'
      },
      title: 'Ayrılabilirlik Kısayolu ve Simetrik Dikdörtgende Tek/Çift Elemesi',
      difficulty: 'kolay',
      estimatedMinutes: 5,
      prerequisiteConcept: R`İki katlı integralde doğrusallık, dikdörtgende ayrılabilirlik ($\iint g(x)h(y)\,dA$) ve $[-a,a]$ üzerinde tek–çift fonksiyon simetrisi`,
      conceptSummary: R`İntegrand iki terimin toplamı olduğunda tüm ifadeyi tek bir çarpım gibi parçalayamazsın; ancak önce **doğrusallıkla** terimleri ayırırsan her parça dikdörtgen üzerinde ayrı ayrı ayrılabilir hâle gelir. Bu soruda simetrik $[-1,1]$ aralığındaki tek fonksiyon ($x^3$) sayesinde $\sin(\ln 2)$ gibi çirkin bir terimi hiç hesaplamadan sıfırlamayı öğreneceksin.`,
      prompt: R`$R = [-1, 1] \times [0, \ln 2]$ dikdörtgeni üzerinde tanımlı aşağıdaki iki katlı integrali, doğrusallık, ayrılabilirlik ve simetri özelliklerini kullanarak hesaplayınız.`,
      promptLatex: R`\iint_R \bigl(x^3\cos y + 3x^2 e^y\bigr)\,dA, \qquad R = [-1, 1] \times [0, \ln 2]`,
      strategyCheck: {
        prompt: R`$R = [-1, 1] \times [0, \ln 2]$ üzerinde $\iint_R (x^3\cos y + 3x^2 e^y)\,dA$ integralini en temiz ve hatasız biçimde açan ilk strateji hangisidir?`,
        options: [
          R`İntegranddaki tüm $x$'leri ve tüm $y$'leri birer parantezde toplayıp $\left(\int_{-1}^{1}(x^3+3x^2)\,dx\right)\left(\int_{0}^{\ln 2}(\cos y + e^y)\,dy\right)$ tek çarpımına ayırmak.`,
          R`Önce doğrusallıkla integrali $\iint_R x^3\cos y\,dA + \iint_R 3x^2 e^y\,dA$ biçiminde ikiye ayırmak, ardından her terime ayrılabilirlik uygulayıp $[-1,1]$ üzerinde tek olan $x^3$ terimini anında sıfırlamak.`,
          R`$x \in [-1,1]$ aralığı orijine simetrik olduğu için her iki terimin de sıfırlandığını söyleyip sonucu doğrudan $0$ yazmak.`,
          R`İntegrand toplam biçiminde olduğu için ayrılabilirliğin hiçbir aşamada kullanılamayacağını kabul edip tüm integrali doğrudan $dy\,dx$ ile iç içe açmak.`
        ],
        correctIndex: 1,
        explanation: R`**Doğru strateji önce doğrusallık, sonra terim bazında ayrılabilirlik ve simetridir.** Toplamın kendisi $g(x)h(y)$ şeklinde tek bir çarpım değildir; birinci şıktaki gibi parçalarsan $(x^3+3x^2)(\cos y+e^y)$ çarpımı fazladan $3x^2\cos y$ ve $x^3 e^y$ çapraz terimlerini üretir ve sonucu $2 + 2\sin(\ln 2) \approx 3.28$ gibi yanlış bir sayıya şişirir. Üçüncü şık ise çift olan $3x^2$ terimini tek sanma tuzağıdır.`
      },
      steps: [
        {
          title: '1. Toplamı doğrusallıkla iki ayrı ayrılabilir integrale böl',
          math: R`\iint_R \bigl(x^3\cos y + 3x^2 e^y\bigr)\,dA = \iint_R x^3\cos y\,dA + \iint_R 3x^2 e^y\,dA`,
          why: R`İntegrand $x^3\cos y + 3x^2 e^y$ tek parça hâlinde $g(x)h(y)$ biçiminde yazılamaz; ancak iki katlı integralin doğrusallığı bu toplamı iki ayrı integrale böler. Bölündükten sonra her iki parça da sabit sınırlı $R = [-1,1]\times[0,\ln 2]$ dikdörtgeni üzerinde $g(x)h(y)$ kalıbına tam oturur.`,
          rule: R`Ayrılabilirlik kuralı bir **toplama doğrudan uygulanmaz**; önce doğrusallıkla $\iint_R (g_1 h_1 + g_2 h_2)\,dA = \iint_R g_1 h_1\,dA + \iint_R g_2 h_2\,dA$ parçalaması yapılmalıdır.`,
          pitfall: R`Toplamı tek çarpıma zorlayıp $\left(\int_{-1}^1 (x^3+3x^2)\,dx\right)\left(\int_0^{\ln 2}(\cos y+e^y)\,dy\right)$ yazmak en yaygın cebir tuzağıdır: bu çarpım fazladan $3x^2\cos y$ terimini ekler ve $2$ yerine $2 + 2\sin(\ln 2) \approx 3.28$ verir!`
        },
        {
          title: R`2. Birinci terimi ayır ve $[-1, 1]$ tek simetrisiyle sıfırla`,
          math: R`\iint_R x^3\cos y\,dA = \underbrace{\left(\int_{-1}^{1} x^3\,dx\right)}_{=\,0}\left(\int_{0}^{\ln 2} \cos y\,dy\right) = 0 \cdot \sin(\ln 2) = 0`,
          why: R`$g_1(x) = x^3$ fonksiyonu tek ($g_1(-x) = -g_1(x)$) ve $x$ aralığı $[-1, 1]$ orijine göre simetriktir; dolayısıyla $[-1, 0]$ ve $[0, 1]$ üzerindeki katkılar birbirini tam sıfırlar. $\cos y$ fonksiyonu $[0, \ln 2]$ üzerinde sonlu ve sürekli olduğundan, ikinci çarpan olan $\sin(\ln 2)$ değerini hiç hesaplamadan çarpım sıfır olur.`,
          rule: R`Dikdörtgen bölgede $\iint_{[-a,a]\times[c,d]} g(x)h(y)\,dA$ integralinde $g$ tek (veya $h$, $[c,d]=[-b,b]$ simetrik aralığında tek) ise **tüm integral sıfırdır** — diğer çarpanın sonlu olması yeterlidir.`,
          pitfall: R`$\cos y$ için $y$-aralığı $[0, \ln 2]$ simetrik değildir; simetrinin **hangi değişkende** ($[-a,a]$ biçiminde) sağlandığını kontrol etmeden genel simetri ilan etme!`
        },
        {
          title: R`3. İkinci terimi ayır, $x$ ve $y$ çarpanlarını ayrı hesapla`,
          math: R`\begin{aligned}
\iint_R 3x^2 e^y\,dA &= \left(\int_{-1}^{1} 3x^2\,dx\right)\left(\int_{0}^{\ln 2} e^y\,dy\right) \\
\int_{-1}^{1} 3x^2\,dx &= 2\int_{0}^{1} 3x^2\,dx = 2\Bigl[x^3\Bigr]_{0}^{1} = 2 \\
\int_{0}^{\ln 2} e^y\,dy &= \Bigl[e^y\Bigr]_{0}^{\ln 2} = e^{\ln 2} - e^{0} = 2 - 1 = 1
\end{aligned}`,
          why: R`$3x^2$ fonksiyonu çift olduğundan $[-1, 1]$ üzerindeki integral $[0, 1]$ aralığının iki katına eşittir ve tek adımda $2$ verir. Üstel $y$ integralinde ise $e^{\ln 2} = 2$ ve $e^0 = 1$ farkı temiz bir $1$ çarpanı üretir.`,
          rule: R`Simetrik $[-a,a]$ aralığında çift fonksiyonlar sıfırlanmaz, aksine $\int_{-a}^a (\text{çift})\,dx = 2\int_0^a (\text{çift})\,dx$ olarak ikiye katlanır; üstel integrallerde alt sınır $0$ iken $e^0 = 1$ terimini her zaman açıkça çıkar.`,
          pitfall: R`$e^0 = 1$ yerine $0$ yazıp $\int_0^{\ln 2} e^y\,dy = 2$ bulmak cevabı iki katına ($4$'e) fırlatır! Aynı şekilde çift fonksiyon indirgemesinde başındaki $2$ katsayısını unutmak sonucu yarıya ($1$'e) düşürür.`
        },
        {
          title: '4. İki parçayı birleştir ve işaret–büyüklük sağlaması yap',
          math: R`\iint_R \bigl(x^3\cos y + 3x^2 e^y\bigr)\,dA = 0 + 2 \cdot 1 = 2`,
          why: R`İlk parça tam sıfırlandığı için toplam değer yalnızca ikinci parçadan gelir. Sağlama olarak $3x^2 e^y \ge 0$ ve dikdörtgen alanı $2\ln 2 \approx 1.39$ iken $x^2$'nin $[-1,1]$ ortalaması $\frac{1}{3}$, $3x^2$'nin ortalaması $1$ ve $e^y$'nin $[0,\ln 2]$ üzerindeki değeri $[1,2]$ arasında olduğundan sonucun $[1.39, 2.77]$ bandında kalması gerekir; $2$ bu testi kusursuz geçer.`,
          rule: R`Sonuç çıktıktan sonra kalan pozitif terimin ortalama büyüklüğünü $\mathrm{Alan}(R)$ ile çarpıp hızlı bir aralık sağlaması yap.`
        }
      ],
      answerLatex: R`\iint_R \bigl(x^3\cos y + 3x^2 e^y\bigr)\,dA = 2`,
      takeaway: R`Dikdörtgen üzerinde toplam biçiminde bir integrand gördüğünde refleksin **doğrusallık $\to$ terim bazında ayrılabilirlik $\to$ simetrik aralıkta tek terimleri eleme** olmalıdır. Tek bir çarpanın sıfır çıkması, yanındaki karmaşık (hatta ilkelsiz) çarpanı hesaplama zahmetini tamamen ortadan kaldırır.`,
      followUpCheck: {
        prompt: R`Aynı tek/çift eleme refleksini daha korkutucu görünen şu dikdörtgen integralinde uygula: $S = [-2, 2] \times [-1, 1]$ üzerinde $\displaystyle\iint_S \bigl(x^5 e^{y^2} + 4y^3\cos x + 3\bigr)\,dA$ integralinin değeri kaçtır?`,
        options: [
          R`$e^{y^2}$ fonksiyonunun temel ilkeli olmadığı için bu integral kapalı biçimde hesaplanamaz.`,
          R`$6$`,
          R`$12$`,
          R`$24$`
        ],
        correctIndex: 3,
        explanation: R`Doğrusallıkla üç parçaya ayırdığımızda: **(1)** $x^5 e^{y^2}$ ayrılabilirdir; $x^5$ simetrik $[-2,2]$ aralığında tek olduğu için $\int_{-2}^2 x^5\,dx = 0$ olur ve sürekli $e^{y^2}$ teriminin ilkelsiz olmasına rağmen ilk integral tam **$0$** çıkar! **(2)** $4y^3\cos x$ ayrılabilirdir; $4y^3$ simetrik $[-1,1]$ aralığında tek olduğundan $\int_{-1}^1 4y^3\,dy = 0$ ve ikinci integral de **$0$** çıkar. **(3)** Geriye yalnızca sabit terim kalır: $\iint_S 3\,dA = 3 \cdot \mathrm{Alan}(S) = 3 \cdot (4 \cdot 2) = 24$. ($6$ ve $12$ tuzakları dikdörtgen kenar uzunluklarını $[-2,2] \to 4$ ve $[-1,1] \to 2$ yerine yarı uzunluklarla hesaplar.)`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    /* ======================================================================
       dbl-09 — Mutlak Değerli İntegrandda Bölgeyi Köşegenle Parçalama (kolay · sec 1)
       ====================================================================== */
    {
      id: 'dbl-09',
      moduleId: 'double-integrals',
      order: 9,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 1,
        sectionTitle: 'Genel bölgeler: Tip I ve Tip II'
      },
      title: 'Mutlak Değerli İntegrandda Bölgeyi Köşegenle Parçalama',
      difficulty: 'kolay',
      estimatedMinutes: 6,
      prerequisiteConcept: R`Mutlak değerin parçalı tanımı, Tip I üçgen sınırları ve integralde bölge toplamsallığı ($\iint_{D_1 \cup D_2} = \iint_{D_1} + \iint_{D_2}$)`,
      conceptSummary: R`Mutlak değer içeren bir iki katlı integralde doğrudan ilkel alamazsın; önce integrandın **işaret değiştirdiği eğriyi** bulup bölgeyi bu eğri boyunca parçalaman gerekir. Bu soruda $R = [0,2]^2$ karesini $y = x$ köşegeni boyunca iki üçgene ayırarak mutlak değeri kaldırmayı ve köşegen simetrisiyle hesabı yarıya indirmeyi öğreneceksin.`,
      prompt: R`$R = [0, 2] \times [0, 2]$ karesi üzerinde tanımlı aşağıdaki mutlak değerli iki katlı integrali hesaplayınız.`,
      promptLatex: R`\iint_R |y - x|\,dA, \qquad R = [0, 2] \times [0, 2]`,
      strategyCheck: {
        prompt: R`$\iint_R |y - x|\,dA$ integralinde mutlak değer işaretini doğrudan kaldırmak neden yanlış sonuç verir ve $R$ karesini iki sabit-işaretli alt bölgeye ayıran doğru eğri hangisidir?`,
        options: [
          R`$R$ birinci bölgede ($x \ge 0,\ y \ge 0$) olduğu için $|y - x| = y - x$ yazılabilir ve integral $0$ çıkar.`,
          R`Kareyi $x = 1$ ve $y = 1$ doğrularıyla dört küçük kareye bölüp her birinde sabit işaretli integral almak gerekir.`,
          R`$y - x$ ifadesi $y = x$ köşegeni boyunca işaret değiştirdiğinden mutlak değeri silmek zıt işaretleri birbirine götürüp $0$ üretir; $R$'yi $y = x$ doğrusuyla $D_1\ (y \ge x)$ ve $D_2\ (y \le x)$ üçgenlerine ayırmak gerekir.`,
          R`Birinci bölgede $|y - x| = |y| - |x| = y - x$ özdeşliği geçerli olduğundan bölgeyi parçalamaya gerek yoktur.`
        ],
        correctIndex: 2,
        explanation: R`**Mutlak değerin kırılma eğrisi içinin sıfır olduğu $y - x = 0 \iff y = x$ köşegenidir.** Köşegenin üstünde ($y > x$) $y - x > 0$, altında ($y < x$) ise $y - x < 0$ olur. Mutlak değeri kaldırırsan bu iki üçgendeki $+\frac{4}{3}$ ve $-\frac{4}{3}$ katkıları birbirini sıfırlar ve $0$ bulursun — oysa $|y - x| \ge 0$ (ve neredeyse her yerde $> 0$) olduğundan integral kesinlikle **pozitif** çıkmak zorundadır! Ayrıca $|y - x| \ne |y| - |x|$ (örneğin $(2,1)$ noktasında $|1-2| = 1 \ne -1$).`
      },
      steps: [
        {
          title: R`1. İşaret değişim eğrisini ($y = x$) bul ve $R$'yi iki üçgene ayır`,
          math: R`\begin{aligned}
|y - x| &= \begin{cases} y - x, & y \ge x \quad (D_1) \\ x - y, & y \le x \quad (D_2) \end{cases} \\
D_1 &= \{(x,y) : 0 \le x \le 2,\ x \le y \le 2\} \\
D_2 &= \{(x,y) : 0 \le x \le 2,\ 0 \le y \le x\}
\end{aligned}`,
          why: R`Mutlak değer yalnızca içinin işaret değiştirdiği $y - x = 0 \iff y = x$ doğrusu boyunca kırılır. Bu köşegen $R = [0,2]^2$ karesini iki dik üçgene böler: üst üçgen $D_1$'de her zaman $y \ge x$, alt üçgen $D_2$'de ise her zaman $y \le x$ olduğundan her alt bölgede integrand sıradan bir doğrusal polinoma dönüşür.`,
          rule: R`$\iint_R |g(x,y)|\,dA$ integralinde önce $g(x,y) = 0$ eğrisini çiz, ardından $R$'yi $g \ge 0$ ve $g \le 0$ alt bölgelerine ayırarak mutlak değeri işaretine göre aç.`,
          pitfall: R`Mutlak değer çubuklarını silip $\iint_R (y - x)\,dA = 0$ bulmak en tehlikeli dikkatsizliktir! **Anında alarm:** İntegrand her yerde $\ge 0$ ve içeride pozitif iken sonuç $0$ veya negatif çıkıyorsa işaret kırılmasını kaçırmışsın demektir.`
        },
        {
          title: R`2. Köşegen simetrisiyle ($x \leftrightarrow y$) integrali tek üçgene indir`,
          math: R`\iint_{D_1} (y - x)\,dA = \iint_{D_2} (x - y)\,dA \implies \iint_R |y - x|\,dA = 2\iint_{D_2} (x - y)\,dA`,
          why: R`$x$ ile $y$ değişkenlerini yer değiştirdiğimizde $R = [0,2]^2$ karesi kendisiyle çakışır, $D_1$ üçgeni tam olarak $D_2$'ye taşınır ve $|y - x| = |x - y|$ değişmez kalır. Bu yansıma simetrisi sayesinde iki üçgeni ayrı ayrı hesaplamak yerine yalnızca daha sade alt sınırlı ($y = 0$'dan başlayan) $D_2$'yi hesaplayıp $2$ ile çarpmamız yeterlidir.`,
          rule: R`Hem bölge $R$ hem de integrand $f(x,y)$ $y = x$ köşegenine göre simetrikse ($f(y,x) = f(x,y)$), $D_1$ ve $D_2$ integralleri eşittir ve toplam $2\iint_{D_2} f\,dA$ olarak kısalır.`,
          pitfall: R`Simetri yalnızca $R$ karesi $[a,b]\times[a,b]$ ve eğri $y = x$ gibi $x \leftrightarrow y$ altında simetrikse çalışır! Asimetrik bir dikdörtgende (örneğin $[0,2]\times[0,1]$) veya eğri $y = x^2$ olduğunda iki parça **eşit değildir** — tek parçayı $2$ ile çarpma!`
        },
        {
          title: R`3. Alt üçgen $D_2$ üzerinde Tip I ($dy\,dx$) iç integralini al`,
          math: R`\begin{aligned}
\iint_{D_2} (x - y)\,dA &= \int_{0}^{2} \int_{0}^{x} (x - y)\,dy\,dx \\
&= \int_{0}^{2} \left[xy - \frac{y^2}{2}\right]_{y=0}^{y=x}\,dx \\
&= \int_{0}^{2} \left(x^2 - \frac{x^2}{2}\right)\,dx = \int_{0}^{2} \frac{x^2}{2}\,dx
\end{aligned}`,
          why: R`Alt üçgende dikey oklar $y = 0$'dan başlayıp $y = x$'te biter; alt sınır $0$ olduğu için üst sınırı yerine koymak cebiri minimumda tutar. $x$ iç integralde sabit katsayı gibi davranır ve $y = x$ konulduğunda $x^2 - \frac{x^2}{2} = \frac{x^2}{2}$ kalır.`,
          rule: R`İki simetrik parçadan birini seçme şansın varsa alt sınırı $0$ olan parçayı ($0 \le y \le x$) seç; böylece parantez açma ve işaret hatası riskini azaltırsın.`,
          pitfall: R`$D_2$ alt üçgeninde $y \le x$ olmasına rağmen yanlışlıkla $(y - x)$ integrandi yazarsan $-\frac{x^2}{2}$ ve negatif sonuç ($-\frac{4}{3}$) çıkar; iç integralin sonucunun daima $\ge 0$ olduğunu hemen kontrol et!`
        },
        {
          title: '4. Dış integrali tamamla, ikiyle çarp ve sınırlarla sağla',
          math: R`\begin{aligned}
\iint_{D_2} (x - y)\,dA &= \left[\frac{x^3}{6}\right]_{0}^{2} = \frac{8}{6} = \frac{4}{3} \\
\iint_R |y - x|\,dA &= 2 \cdot \frac{4}{3} = \frac{8}{3}
\end{aligned}`,
          why: R`Her bir üçgenin katkısı $\frac{4}{3}$ olup iki üçgenin toplamı $\frac{8}{3}$ verir (kontrol olarak $D_1$ üzerinde de $\int_0^2\int_x^2(y-x)\,dy\,dx = \int_0^2 \frac{(2-x)^2}{2}\,dx = \frac{4}{3}$ çıkar). Büyüklük sağlaması: $R$ üzerinde $0 \le |y - x| \le 2$ ve $\mathrm{Alan}(R) = 4$ olduğundan sonuç $(0, 8)$ aralığında olmalıdır; $\frac{8}{3} \approx 2.67$ (ortalama fark $\frac{2}{3}$) tamamen makuldür.`,
          rule: R`Simetriyle $2$ katına indirdiğin integrallerde son satırda $2$ çarpanını uygulamayı unutma ve sonucu $\min_R f \cdot \mathrm{Alan}(R) \le I \le \max_R f \cdot \mathrm{Alan}(R)$ bandıyla denetle.`
        }
      ],
      answerLatex: R`\iint_R |y - x|\,dA = \frac{8}{3}`,
      takeaway: R`Mutlak değerli iki katlı integralde ilk adım her zaman $g(x,y) = 0$ işaret kırılma eğrisini çizip bölgeyi sabit işaretli alt bölgelere ayırmaktır. Bölge ve integrand simetrikse hesabı yarıya indirebilirsin; ama simetri yoksa her iki parçayı ayrı ayrı topla.`,
      followUpCheck: {
        prompt: R`**Asimetrik kırılma transferi:** $Q = [0, 1] \times [0, 1]$ birim karesi üzerinde $\displaystyle\iint_Q |y - x^2|\,dA$ integralinin değeri kaçtır? (Dikkat: $y = x^2$ parabolü kareyi eşit iki parçaya bölmez!)`,
        options: [
          R`$\dfrac{11}{30}$ (parabol üstü $\dfrac{4}{15}$ + parabol altı $\dfrac{1}{10}$)`,
          R`$\dfrac{1}{6}$ (mutlak değer kaldırılıp $\iint_Q (y - x^2)\,dA$ hesaplanarak)`,
          R`$\dfrac{1}{5}$ (yalnızca parabol altı üçgensel bölge hesaplanıp $2$ ile çarpılarak)`,
          R`$\dfrac{8}{15}$ (yalnızca parabol üstü bölge hesaplanıp $2$ ile çarpılarak)`
        ],
        correctIndex: 0,
        explanation: R`Burada kırılma eğrisi $y = x^2$ simetrik olmadığından **iki parçayı ayrı ayrı hesaplamak zorunludur**. **Parabol üstü ($y \ge x^2$):** $\int_0^1\int_{x^2}^1 (y - x^2)\,dy\,dx = \frac{1}{2}\int_0^1 (1 - x^2)^2\,dx = \frac{1}{2}\left(1 - \frac{2}{3} + \frac{1}{5}\right) = \frac{4}{15}$. **Parabol altı ($y \le x^2$):** $\int_0^1\int_0^{x^2}(x^2 - y)\,dy\,dx = \int_0^1 \frac{x^4}{2}\,dx = \frac{1}{10}$. Toplam: $\frac{4}{15} + \frac{1}{10} = \frac{8 + 3}{30} = \frac{11}{30}$. ($\frac{1}{6} = \frac{4}{15} - \frac{1}{10}$ mutlak değeri unutmanın, $\frac{1}{5}$ ve $\frac{8}{15}$ ise asimetrik bölgede körlemesine $2$ ile çarpmanın tuzaklarıdır!)`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    /* ======================================================================
       dbl-10 — Trigonometrik Sıra Değiştirme: (sin x)/x Kilidini Açma (orta · sec 2)
       ====================================================================== */
    {
      id: 'dbl-10',
      moduleId: 'double-integrals',
      order: 10,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 2,
        sectionTitle: 'İntegrasyon sırasını değiştirme'
      },
      title: R`Trigonometrik Sıra Değiştirme: $\frac{\sin x}{x}$ Kilidini Açma`,
      difficulty: 'orta',
      estimatedMinutes: 7,
      prerequisiteConcept: R`Tip II $\to$ Tip I sıra değiştirme, üçgen bölge çizimi ve $\lim_{x \to 0}\frac{\sin x}{x} = 1$ temel limiti`,
      conceptSummary: R`$\frac{\sin x}{x}$ fonksiyonu matematikte ünlü "sinüs integrali" ($\mathrm{Si}$) sınıfındandır ve temel fonksiyonlarla kapalı ilkeli yoktur; ancak iki katlı integralde integrasyon sırasını $dy\,dx$'e çevirdiğinde yeni iç integral tam da paydadaki $x$'i yok eden bir $x$ çarpanı üretir. Bu soruda üçgen bölgeyi hatasız ters çevirmeyi ve $x = 0$'daki kaldırılabilir tekilliği neden güvenle aşabildiğimizi göreceksin.`,
      prompt: R`Aşağıdaki $\frac{\sin x}{x}$ trigonometrik integrandlı yinelenen integrali, bölgeyi çizip integrasyon sırasını değiştirerek hesaplayınız.`,
      promptLatex: R`\int_{0}^{\pi} \int_{y}^{\pi} \frac{\sin x}{x}\,dx\,dy`,
      strategyCheck: {
        prompt: R`Verilen $\int_{0}^{\pi} \int_{y}^{\pi} \frac{\sin x}{x}\,dx\,dy$ integralinde $dx$ sırası neden tıkanır ve sırayı $dy\,dx$ yapmanın ürettiği kilit sadeleşme nedir?`,
        options: [
          R`$\frac{\sin x}{x}$ fonksiyonunun temel ilkeli yoktur; bölgeyi çizip sırayı $dy\,dx$ ($0 \le x \le \pi,\ 0 \le y \le x$) yaptığımızda iç $y$ integrali $x$ çarpanı üretir ve paydadaki $x$'i götürerek $\int_0^\pi \sin x\,dx$ integralini açar.`,
          R`Sınırları hiç çizmeden takas edip $\int_y^\pi \int_0^\pi \frac{\sin x}{x}\,dy\,dx$ yazarak önce $y$'ye göre integral almak gerekir.`,
          R`$x = 0$ noktasında payda sıfır olduğu için integrand sınırsızdır ve iki katlı integral ıraksaktır.`,
          R`İç integralde $u = \sin x$ dönüşümü yaparak doğrudan $dx$ sırasında kapalı ilkel bulunabilir.`
        ],
        correctIndex: 0,
        explanation: R`**Doğru strateji bölgeyi çizip sırayı $dy\,dx$'e çevirmektir.** $\frac{\sin x}{x}$'in temel ilkeli olmadığından doğrudan $dx$ integrali tıkanır; ancak $0 \le x \le \pi,\ 0 \le y \le x$ üçgeninde önce $y$'ye geçince $\int_0^x 1\,dy = x$ çarpanı paydadaki $x$'i sadeleştirir ve geriye yalnızca $\int_0^\pi \sin x\,dx$ kalır. Ayrıca $\lim_{x\to 0}\frac{\sin x}{x} = 1$ olduğundan $x = 0$ noktası bir **kaldırılabilir tekilliktir**, yani fonksiyon kapalı üçgen üzerinde sürekliye tamamlanır ve ıraksaklık yoktur.`
      },
      steps: [
        {
          title: '1. Verilen sınırlardan üçgen bölgeyi çiz ve sürekliliği doğrula',
          math: R`D = \{(x,y) : 0 \le y \le \pi,\ y \le x \le \pi\} \quad \longrightarrow \quad \text{köşeler } (0,0),\ (\pi,0),\ (\pi,\pi)`,
          why: R`Dış sınır $0 \le y \le \pi$ aralığında her yatay şerit solda $x = y$ köşegeninden başlar ve sağda $x = \pi$ düşey doğrusunda biter; yani $D$, $y = x$ doğrusunun **altındaki** dik üçgendir. $x = 0$ köşesinde $\lim_{x \to 0}\frac{\sin x}{x} = 1$ sonlu olduğundan integrand $D$ üzerinde sürekliye tamamlanır ve Fubini Teoremi güvenle uygulanır.`,
          rule: R`Sıra değiştirmeden önce verilen eşitsizliklerden tüm sınır doğrularını ($y = 0$, $y = x$, $x = \pi$) çıkar ve bölgenin köşe koordinatlarını netleştir.`,
          pitfall: R`Sınırları çizmeden körlemesine takas edip $\int_y^\pi\int_0^\pi \frac{\sin x}{x}\,dy\,dx$ yazma! Dış integral sınırında değişken ($y$) görünmesi kurulumun kesinlikle yanlış olduğunun anlık işaretidir.`
        },
        {
          title: R`2. Bölgeyi Tip I ($dy\,dx$) olarak oku ve alan sağlaması yap`,
          math: R`\begin{aligned}
D &= \{(x,y) : 0 \le x \le \pi,\ 0 \le y \le x\} \\
\int_{0}^{\pi} \int_{y}^{\pi} \frac{\sin x}{x}\,dx\,dy &= \int_{0}^{\pi} \int_{0}^{x} \frac{\sin x}{x}\,dy\,dx
\end{aligned}`,
          why: R`Üçgende $x$ solda $0$'dan sağda $\pi$'ye uzanır. Her sabit $x \in [0, \pi]$ için çizilen dikey ok altta $y = 0$ ekseninden girer ve üstte $y = x$ doğrusundan çıkar. İç bölgeden $(\frac{\pi}{2}, \frac{\pi}{4})$ test noktası hem $y \le x \le \pi$ hem de $0 \le y \le x$ eşitsizliklerini sağlar; alan sağlaması da eski $\int_0^\pi (\pi - y)\,dy = \frac{\pi^2}{2}$ ile yeni $\int_0^\pi x\,dx = \frac{\pi^2}{2}$ olarak birebir örtüşür.`,
          rule: R`Sıra değiştirme sonrasında mutlaka tek bir iç test noktası ve $f \equiv 1$ alan sağlamasıyla yeni sınırları onayla.`,
          pitfall: R`$y = x$'in **üst** üçgenini sanıp $x \le y \le \pi$ yazmak bu sorudaki en yaygın çizim hatasıdır! O yanlış sınırla iç integral $(\pi - x)$ üretir, $\frac{\pi\sin x}{x}$ terimi sadeleşmez ve integral yine çözümsüz kalır ($3.82$ civarında farklı bir değer verir).`
        },
        {
          title: R`3. İç $y$ integralini alıp paydadaki $x$ çarpanını sadeleştir`,
          math: R`\int_{0}^{\pi} \int_{0}^{x} \frac{\sin x}{x}\,dy\,dx = \int_{0}^{\pi} \frac{\sin x}{x}\Bigl[y\Bigr]_{y=0}^{y=x}\,dx = \int_{0}^{\pi} \frac{\sin x}{x}\cdot x\,dx = \int_{0}^{\pi} \sin x\,dx`,
          why: R`$\frac{\sin x}{x}$ yalnızca $x$'e bağlı olduğundan iç $dy$ integralinde sabit çarpan gibi dışarı çıkar; $[y]_0^x = x$ faktörü paydadaki $x$ ile tam olarak sadeleşir ($x = 0$ noktasında da $1 \cdot 0 = 0 = \sin 0$ eşitliği sürekliliği korur). Böylece ilkelsiz integrand bir anda en temel trigonometrik integrale dönüşür.`,
          rule: R`Paydada $x$ (veya $x^k$) taşıyan ilkelsiz bir ifadede sıra değiştirdiğinde yeni iç integralin paydadaki çarpanı iptal etmesi, doğru yolda olduğunun güçlü doğrulamasıdır.`
        },
        {
          title: R`4. Kalan $\sin x$ integralini bitir ve işaret sağlaması yap`,
          math: R`\int_{0}^{\pi} \sin x\,dx = \Bigl[-\cos x\Bigr]_{0}^{\pi} = -\cos\pi - (-\cos 0) = -(-1) - (-1) = 1 + 1 = 2`,
          why: R`$\cos\pi = -1$ ve $\cos 0 = 1$ değerleri çift eksiyle $1 + 1 = 2$ sonucunu verir. Sağlama: $x \in [0, \pi]$ üzerinde $0 \le \frac{\sin x}{x} \le 1$ ve $\mathrm{Alan}(D) = \frac{\pi^2}{2} \approx 4.93$ olduğundan integral kesinlikle $(0, 4.93)$ aralığında pozitif bir değer olmalıdır; $2$ bu bandın tam ortasında yer alır.`,
          rule: R`$\int \sin x\,dx = -\cos x$ ilkelinde üst ve alt sınırları parantez içine alarak hesapla; pozitif bir integrandin integrali asla $0$ veya negatif çıkamaz.`,
          pitfall: R`$\int \sin x\,dx$ ilkelindeki eksiyi unutmak ($-2$ verir) veya $-\cos\pi - (-\cos 0)$ işleminde çift eksiyi kaçırıp $1 - 1 = 0$ bulmak en sık puan kaybettiren son-adım işaret hatalarıdır.`
        }
      ],
      answerLatex: R`\int_{0}^{\pi} \int_{y}^{\pi} \frac{\sin x}{x}\,dx\,dy = 2`,
      takeaway: R`$\frac{\sin x}{x}$ gibi paydalı ilkelsiz bir integralle karşılaştığında **çizim $\to$ sıra değiştirme** hamlesi iç integralden gelen genişlikle paydayı sadeleştirir. Ayrıca $x = 0$'da $\lim_{x\to 0}\frac{\sin x}{x} = 1$ sonlu olduğu için paydanın $0$ olmasından korkup integrali ıraksak sanma.`,
      followUpCheck: {
        prompt: R`**Parabolik sadeleşme transferi:** $\displaystyle\int_{0}^{1} \int_{\sqrt{y}}^{1} \frac{\sin(\pi x^2)}{x}\,dx\,dy$ integralinin integrasyon sırasını $dy\,dx$ yaparak hesapladığınızda elde edilen kesin değer kaçtır?`,
        options: [
          R`$\dfrac{2}{\pi}$`,
          R`$\dfrac{1}{2\pi}$`,
          R`$\dfrac{1}{\pi}$`,
          R`$0$`
        ],
        correctIndex: 2,
        explanation: R`Verilen bölge $0 \le y \le 1,\ \sqrt{y} \le x \le 1$ olup $y = x^2$ parabolünün **altında** kalır: Tip I sınırları $0 \le x \le 1,\ 0 \le y \le x^2$'dir (alan sağlaması: $\int_0^1(1-\sqrt{y})\,dy = \frac{1}{3} = \int_0^1 x^2\,dx$). İç $y$ integrali $x^2$ üretir ve paydadaki $x$ ile sadeleşerek tam da $u = \pi x^2$ dönüşümü için gereken $x$ çarpanını bırakır: $\int_0^1 \frac{\sin(\pi x^2)}{x}\cdot x^2\,dx = \int_0^1 x\sin(\pi x^2)\,dx$. $u = \pi x^2 \implies x\,dx = \frac{du}{2\pi}$ ile $\frac{1}{2\pi}\int_0^\pi \sin u\,du = \frac{1}{2\pi}[-\cos u]_0^\pi = \frac{2}{2\pi} = \frac{1}{\pi}$. ($\frac{2}{\pi}$ şıkkı $2\pi$'deki $2$'yi, $\frac{1}{2\pi}$ şıkkı ise $[-\cos u]_0^\pi = 2$'yi unutma tuzağıdır.)`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    /* ======================================================================
       dbl-11 — İki Değişkenli Ortak Olasılık Yoğunluğu: Sabit c ve P(X <= 1) (orta · sec 3, rel:[1])
       ====================================================================== */
    {
      id: 'dbl-11',
      moduleId: 'double-integrals',
      order: 11,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 3,
        sectionTitle: 'İki katlı integralle alan, hacim ve ortalama değer'
      },
      relatedSections: [1],
      title: R`İki Değişkenli Ortak Olasılık Yoğunluğu: Sabit $c$ ve $P(X \le 1)$`,
      difficulty: 'orta',
      estimatedMinutes: 8,
      prerequisiteConcept: R`Tip I üçgen/yamuk sınırları, polinom integrali ve olasılık yoğunluğunda normalizasyon ($\iint f_{X,Y}\,dA = 1$)`,
      conceptSummary: R`YTÜ İstatistik programında iki katlı integrallerin en doğrudan uygulaması, iki sürekli rastgele değişkenin **ortak olasılık yoğunluk fonksiyonu** ($f_{X,Y}$) üzerinden toplam olasılığı $1$'e eşitlemek ve olay olasılıkları hesaplamaktır. Bu soruda üçgen destek bölgesi $T$ içinde $\{X \le 1\}$ olayının bir kare değil **dik yamuk** oluşturduğunu görmeyi ve bağımsızlık için destek bölgesinin neden kritik olduğunu öğreneceksin.`,
      prompt: R`$(X, Y)$ sürekli rastgele vektörünün $T = \{(x,y) : x \ge 0,\ y \ge 0,\ x + y \le 2\}$ üçgeni üzerindeki ortak olasılık yoğunluk fonksiyonu $f_{X,Y}(x,y) = c\,xy$ (dışarıda $0$) olarak verilmektedir. Normalizasyon sabiti $c$'yi ve $P(X \le 1)$ olasılığını hesaplayınız.`,
      promptLatex: R`f_{X,Y}(x,y) = \begin{cases} c\,xy, & x \ge 0,\ y \ge 0,\ x + y \le 2 \\ 0, & \text{diğer durumlarda} \end{cases} \qquad \text{Bul: } c \text{ ve } P(X \le 1)`,
      strategyCheck: {
        prompt: R`Destek bölgesi $T = \{x \ge 0,\ y \ge 0,\ x + y \le 2\}$ içinde $\{X \le 1\}$ olayının olasılığını hesaplarken $x$ ve $y$ için **doğru integral sınırları** hangisidir?`,
        options: [
          R`$0 \le x \le 1$ ve $0 \le y \le 1$ (birim kare $[0,1]^2$).`,
          R`$0 \le x \le 1$ ve $0 \le y \le 1 - x$ (küçük dik üçgen $x + y \le 1$).`,
          R`$0 \le x \le 1$ ve $0 \le y \le 2$ (dikdörtgen $[0,1]\times[0,2]$).`,
          R`$0 \le x \le 1$ ve $0 \le y \le 2 - x$ (köşeleri $(0,0),(1,0),(1,1),(0,2)$ olan dik yamuk).`
        ],
        correctIndex: 3,
        explanation: R`**Bir olay olasılığı her zaman $A \cap T$ kesişim bölgesi üzerinden entegre edilir.** $x \ge 0,\ y \ge 0,\ x + y \le 2$ koşullarına yalnızca $x \le 1$ şartı eklendiğinde $y$ üzerindeki üst sınır hâlâ $y \le 2 - x$ olarak kalır! $[0,1]^2$ karesini almak $(0,1)-(1,1)-(0,2)$ üst üçgenini kesip atar ($P$'yi $\frac{3}{8}$'e düşürür); $x+y \le 1$ almak ise $P(X+Y \le 1) = \frac{1}{16}$ gibi bambaşka bir olayı hesaplar; $[0,1]\times[0,2]$ dikdörtgeni ise $f_{X,Y} = 0$ olan dış bölgeye taşar.`
      },
      steps: [
        {
          title: R`1. Destek üçgeni $T$'yi Tip I olarak yaz ve normalizasyon denklemini kur`,
          math: R`\begin{aligned}
T &= \{(x,y) : 0 \le x \le 2,\ 0 \le y \le 2 - x\} \\
1 &= \iint_T c\,xy\,dA = c\int_{0}^{2}\int_{0}^{2-x} xy\,dy\,dx
\end{aligned}`,
          why: R`Geçerli bir ortak olasılık yoğunluğu iki şartı sağlamalıdır: $f_{X,Y} \ge 0$ ve tüm düzlem üzerindeki toplam olasılık $\iint_{\mathbb{R}^2} f_{X,Y}\,dA = 1$. Yoğunluk $T$ dışında sıfır olduğundan integral yalnızca köşeleri $(0,0),(2,0),(0,2)$ olan $T$ üçgeni üzerinden kurulur.`,
          rule: R`Ortak olasılık yoğunluğunda normalizasyon sabiti $c$ daima $c \cdot \iint_T g(x,y)\,dA = 1$ koşulundan bulunur ve $f_{X,Y} \ge 0$ olması için $c > 0$ doğrulanır.`,
          pitfall: R`$T$ üçgeni yerine $[0,2]^2$ karesi üzerinden normalize edersen $\iint_{[0,2]^2} xy\,dA = 4$ bulup $c = \frac{1}{4}$ gibi yanlış bir sabit çıkarırsın; $x + y \le 2$ sınırı mutlaka iç integralin üst sınırı olmalıdır.`
        },
        {
          title: R`2. Üçgen integralini çözerek $c$ sabitini bul`,
          math: R`\begin{aligned}
\int_{0}^{2}\int_{0}^{2-x} xy\,dy\,dx &= \int_{0}^{2} x\left[\frac{y^2}{2}\right]_{y=0}^{y=2-x}\,dx = \frac{1}{2}\int_{0}^{2} x(2 - x)^2\,dx \\
&= \frac{1}{2}\int_{0}^{2} (4x - 4x^2 + x^3)\,dx = \frac{1}{2}\left[2x^2 - \frac{4x^3}{3} + \frac{x^4}{4}\right]_{0}^{2} \\
&= \frac{1}{2}\left(8 - \frac{32}{3} + 4\right) = \frac{1}{2}\cdot\frac{4}{3} = \frac{2}{3} \implies c = \frac{3}{2}
\end{aligned}`,
          why: R`İç $y$ integralinde $x$ sabit çarpan olduğu için $\int_0^{2-x} y\,dy = \frac{(2-x)^2}{2}$ doğrudan gelir. Polinomu $(4x - 4x^2 + x^3)$ olarak açıp $[0,2]$ üzerinde aldığımızda $\frac{2}{3}$ çıkar; dolayısıyla $c \cdot \frac{2}{3} = 1 \implies c = \frac{3}{2}$ bulunur ve $f_{X,Y}(x,y) = \frac{3}{2}xy \ge 0$ geçerli bir yoğunluktur.`,
          rule: R`Aynı $x(2 - x)^2$ ilkelini az sonra $P(X \le 1)$ hesabında da yeniden kullanacağız — ilkel polinomunu temiz ve sade yazmak ikinci adımı saniyelere indirir.`,
          pitfall: R`$c = \frac{2}{3}$ yazıp ters çevirmeyi unutma! $c \cdot \frac{2}{3} = 1$ eşitliğinden $c = \frac{3}{2}$ gelir; üstelik $c$'yi unutursan sonraki olasılıkların toplamı $1$'i vermez.`
        },
        {
          title: R`3. $\{X \le 1\} \cap T$ yamuğunu çiz ve $P(X \le 1)$ integralini kur`,
          math: R`\begin{aligned}
A &= T \cap \{X \le 1\} = \{(x,y) : 0 \le x \le 1,\ 0 \le y \le 2 - x\} \\
P(X \le 1) &= \iint_A \frac{3}{2}xy\,dA = \frac{3}{2}\int_{0}^{1}\int_{0}^{2-x} xy\,dy\,dx = \frac{3}{4}\int_{0}^{1} (4x - 4x^2 + x^3)\,dx
\end{aligned}`,
          why: R`Üçgeni $x = 1$ dikey doğrusuyla kestiğimizde solda kalan parça köşeleri $(0,0),(1,0),(1,1),(0,2)$ olan bir **dik yamuk**tur; bu yüzden $x \in [0,1]$ iken $y$'nin üst sınırı hâlâ $2 - x$'tir. İç $y$ integrali 2. adımdakiyle birebir aynı olduğu için hazır $\frac{1}{2}(4x - 4x^2 + x^3)$ ifadesini hemen kullanabiliriz.`,
          rule: R`Bir $E$ olayının olasılığı daima $P(E) = \iint_{E \cap T} f_{X,Y}(x,y)\,dA$ olarak hesaplanır: olay şartını destek bölgesi $T$ ile **geometrik olarak kesiştir**.`,
          pitfall: R`$P(X \le 1)$ için yamuk yerine $[0,1]^2$ karesini alırsan $\frac{3}{8}$, $x + y \le 1$ üçgenini alırsan $\frac{1}{16}$ gibi eksik olasılıklar çıkar; $c = \frac{3}{2}$ sabitini koymayı unutursan da ham değer olan $\frac{11}{24}$ kalır.`
        },
        {
          title: R`4. Olasılığı tamamla ve tümleyen $P(X > 1)$ ile doğrula`,
          math: R`\begin{aligned}
P(X \le 1) &= \frac{3}{4}\left[2x^2 - \frac{4x^3}{3} + \frac{x^4}{4}\right]_{0}^{1} = \frac{3}{4}\left(2 - \frac{4}{3} + \frac{1}{4}\right) = \frac{3}{4}\cdot\frac{11}{12} = \frac{11}{16} \\
P(X > 1) &= \frac{3}{4}\left[\left(\frac{4}{3}\right) - \left(\frac{11}{12}\right)\right] = \frac{3}{4}\cdot\frac{5}{12} = \frac{5}{16} \implies \frac{11}{16} + \frac{5}{16} = 1
\end{aligned}`,
          why: R`Hesaplanan $P(X \le 1) = \frac{11}{16} = 0.6875$ değeri $[0, 1]$ aralığındadır. Ayrıca $x = 1$ kesitinin solundaki yamuk $T$'nin alanının $\frac{3}{4}$'ünü kapsar; yoğunluk $x$ arttıkça büyüdüğü için olasılık $\frac{3}{4} = \frac{12}{16}$'dan bir miktar küçük ($\frac{11}{16}$) çıkar ve tümleyen $P(X > 1) = \frac{5}{16}$ ile tam $1$'e tamamlanır.`,
          rule: R`Olasılık sonuçları mutlaka $0 \le P \le 1$ aralığında olmalı ve tümleyen bölgeyle toplamı $1$ vermelidir.`
        }
      ],
      answerLatex: R`c = \frac{3}{2}, \qquad P(X \le 1) = \frac{11}{16}`,
      takeaway: R`Ortak olasılık yoğunluklarında iki refleksi asla ayırma: önce $c \iint_T g\,dA = 1$ ile $c$'yi sabitle, sonra her olay için $E \cap T$ kesişimini düzlemde çiz. Dikkat: $f_{X,Y}(x,y) = g(x)h(y)$ biçiminde yazılsa bile **destek bölgesi dikdörtgen değilse $X$ ve $Y$ bağımsız değildir!**`,
      followUpCheck: {
        prompt: R`Aynı ortak yoğunluk ($f_{X,Y}(x,y) = \frac{3}{2}xy$, $T = \{x \ge 0,\ y \ge 0,\ x + y \le 2\}$) için $P(X + Y \le 1)$ olasılığı kaçtır ve $X$ ile $Y$ rastgele değişkenleri **bağımsız** mıdır?`,
        options: [
          R`$P(X + Y \le 1) = \dfrac{1}{16}$; $X$ ve $Y$ **bağımsızdır**, çünkü $\frac{3}{2}xy$ ifadesi $x$ ve $y$ fonksiyonlarının çarpımı hâlindedir.`,
          R`$P(X + Y \le 1) = \dfrac{1}{16}$; $X$ ve $Y$ **bağımlıdır**, çünkü destek bölgesi $T$ bir dikdörtgen değil üçgendir ($x + y \le 2$ kısıtı $X$ ile $Y$'yi birbirine bağlar).`,
          R`$P(X + Y \le 1) = \dfrac{1}{4}$; $X$ ve $Y$ **bağımlıdır**, çünkü küçük üçgenin alanı $T$'nin alanının dörtte biridir.`,
          R`$P(X + Y \le 1) = \dfrac{1}{8}$; $X$ ve $Y$ **bağımsızdır**, çünkü yoğunluk fonksiyonu $x \leftrightarrow y$ simetriktir.`
        ],
        correctIndex: 1,
        explanation: R`Önce olasılık: $P(X + Y \le 1) = \int_0^1\int_0^{1-x}\frac{3}{2}xy\,dy\,dx = \frac{3}{4}\int_0^1 x(1-x)^2\,dx = \frac{3}{4}\left[\frac{x^2}{2} - \frac{2x^3}{3} + \frac{x^4}{4}\right]_0^1 = \frac{3}{4}\cdot\frac{1}{12} = \frac{1}{16}$ (ölçekleme sezgisi: kenarı yarıya indirince $xy \cdot dA$ çarpımı $(1/2)^2 \cdot (1/2)^2 = 1/16$ katına iner!). Bağımsızlık: **İstatistikteki en büyük tuzak** yalnızca formüle ($xy$) bakıp bağımsız demektir! $T$ üçgen olduğundan örneğin $X = 1.8$ bilindiğinde $Y \le 0.2$ olmak zorundadır; destek bölgesi Kartezyen dikdörtgen olmadığı için $X$ ve $Y$ kesinlikle **bağımlıdır** (marjinaller $f_X(x) = \frac{3}{4}x(2-x)^2$ olup $f_X(x)f_Y(y) \ne f_{X,Y}(x,y)$).`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta (İstatistik bağlantılı)'
    },

    /* ======================================================================
       dbl-12 — Değişken Yoğunluklu 2B Levhanın Kütlesi ve Kütle Merkezi (orta · sec 3, rel:[1])
       ====================================================================== */
    {
      id: 'dbl-12',
      moduleId: 'double-integrals',
      order: 12,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 3,
        sectionTitle: 'İki katlı integralle alan, hacim ve ortalama değer'
      },
      relatedSections: [1],
      title: 'Değişken Yoğunluklu 2B Levhanın Kütlesi ve Kütle Merkezi',
      difficulty: 'orta',
      estimatedMinutes: 8,
      prerequisiteConcept: R`Tip I integral kurulumu, simetrik $[-a,a]$ aralığında tek–çift polinom integrali ve ağırlıklı ortalama mantığı`,
      conceptSummary: R`Homojen olmayan bir 2B levhada kütle merkezi, bölgenin yalnızca şekline değil **yoğunluk dağılımına** ($\rho(x,y)$) göre ağır tarafa doğru kayar. Bu soruda $y$-ekseni simetrisiyle $\bar{x} = 0$ sonucunu tek bakışta görmeyi, $M_x$ ile $M_y$ momentlerini karıştırmadan $\bar{y} = M_x/m$ hesabını kurmayı ve sonucun homojen sentroidden neden yukarı kaydığını yorumlamayı öğreneceksin.`,
      prompt: R`$D = \{(x,y) : -2 \le x \le 2,\ 0 \le y \le 4 - x^2\}$ parabolik bölgesini kaplayan ve yüzey yoğunluğu $\rho(x,y) = y$ olan 2B levhanın toplam kütlesini ($m$) ve kütle merkezini ($(\bar{x}, \bar{y})$) bulunuz.`,
      promptLatex: R`D = \{(x,y) : -2 \le x \le 2,\ 0 \le y \le 4 - x^2\}, \qquad \rho(x,y) = y`,
      strategyCheck: {
        prompt: R`Bu parabolik levhada $\bar{x} = 0$ olduğu neden hesap yapmadan görülebilir ve $\bar{y}$ koordinatını veren **doğru moment formülü** hangisidir?`,
        options: [
          R`$\bar{x}$ için mutlaka $\iint_D xy\,dA$ açılmalıdır; $\bar{y}$ ise $M_x = \iint_D y^2\,dA$ momentinin $\mathrm{Alan}(D)$'ye bölünmesiyle bulunur.`,
          R`Hem $D$ bölgesi hem de $\rho(x,y) = y$ yoğunluğu $y$-eksenine göre simetrik olduğundan $M_y = \iint_D x\rho\,dA = 0 \implies \bar{x} = 0$ hemen görülür; $\bar{y}$ ise $x$-eksenine uzaklık olan $y$ ile kurulan $M_x = \iint_D y\rho\,dA = \iint_D y^2\,dA$ momentinin toplam kütle $m$'ye bölünmesiyle bulunur.`,
          R`$\bar{y} = \frac{M_y}{m}$ formülü kullanılır ve $M_y = \iint_D x\rho\,dA$ hesaplanır, çünkü indis ile koordinat aynı harf olmalıdır.`,
          R`Yoğunluk $\rho = y$ yalnızca $y$'ye bağlı olduğu için kütle merkezi doğrudan parabol yüksekliğinin tam yarısında ($\bar{y} = 2$) yer alır.`
        ],
        correctIndex: 1,
        explanation: R`**Momentlerin indisi hangi eksene göre tork alındığını gösterir:** $x$-eksenine olan dik uzaklık $y$ olduğundan $M_x = \iint_D y\rho\,dA$ olur ve $\bar{y} = M_x / m$ verir! Aynı şekilde $y$-eksenine uzaklık $x$ olduğundan $M_y = \iint_D x\rho\,dA$ olur; $D$ ve $\rho(x,y) = y$ $y$-eksenine göre simetrik ($x \mapsto -x$ altında değişmez) olduğundan $x\rho$ tektir ve $M_y = 0 \implies \bar{x} = 0$ anında çıkar. İlk şık paydada $m$ yerine alan kullanma tuzağıdır.`
      },
      steps: [
        {
          title: R`1. $y$-ekseni simetrisiyle $\bar{x} = 0$ sonucunu gerekçelendir`,
          math: R`\begin{aligned}
D \text{ ve } \rho(-x, y) = y = \rho(x, y) &\implies y\text{-eksenine göre tam simetrik} \\
M_y = \iint_D x\,\rho(x,y)\,dA &= \int_{-2}^{2} \underbrace{\frac{1}{2}x(4 - x^2)^2}_{\text{tek fonksiyon}}\,dx = 0 \implies \bar{x} = \frac{M_y}{m} = 0
\end{aligned}`,
          why: R`Bir levhada simetri gerekçesi **iki koşulu birlikte** ister: hem bölge $D$ $y$-eksenine göre simetrik olmalı ($-2 \le x \le 2$ ve $4 - (-x)^2 = 4 - x^2$) hem de yoğunluk $\rho(-x,y) = \rho(x,y)$ çift olmalıdır. İkisi de sağlandığından $x\rho$ çarpımı $x$'te tek olur, $M_y = 0$ çıkar ve $\bar{x} = 0$ kesinleşir.`,
          rule: R`Kütle merkezinde simetriyi kullanmak için hem bölgenin hem de yoğunluk fonksiyonu $\rho(x,y)$'nin o eksene göre simetrik olduğunu açıkça doğrula.`,
          pitfall: R`Yalnızca bölge simetrik diye hemen $\bar{x} = 0$ deme! Örneğin yoğunluk $\rho(x,y) = x + 3$ olsaydı sağ taraf daha ağır olacağından $\bar{x} > 0$ çıkardı.`
        },
        {
          title: R`2. Toplam kütleyi ($m = \iint_D \rho\,dA$) çift simetriyle hesapla`,
          math: R`\begin{aligned}
m &= \iint_D y\,dA = \int_{-2}^{2}\int_{0}^{4-x^2} y\,dy\,dx = \int_{-2}^{2} \frac{(4 - x^2)^2}{2}\,dx \\
&= 2 \cdot \frac{1}{2}\int_{0}^{2} (16 - 8x^2 + x^4)\,dx = \left[16x - \frac{8x^3}{3} + \frac{x^5}{5}\right]_{0}^{2} \\
&= 32 - \frac{64}{3} + \frac{32}{5} = \frac{480 - 320 + 96}{15} = \frac{256}{15}
\end{aligned}`,
          why: R`İç integral $\int_0^{4-x^2} y\,dy = \frac{(4-x^2)^2}{2}$ çift bir fonksiyon üretir; $[-2, 2]$ simetrik aralığında integrali $[0, 2]$'nin iki katına çevirince baştaki $2$ ile paydadaki $2$ birbirini tertemiz götürür ve geriye sade bir polinom kalır.`,
          rule: R`Değişken yoğunluklu levhada toplam kütle $m = \iint_D \rho(x,y)\,dA$ olarak hesaplanır ve $[-a,a]$ üzerinde çift polinomları $2\int_0^a$ ile sadeleştirmek işaret hatalarını önler.`,
          pitfall: R`$[-2, 2]$ aralığını $[0, 2]$'ye indirirken baştaki $2$ çarpanını unutmak kütleyi yarıya ($\frac{128}{15}$) düşürür! Bu hata yalnızca $m$'de yapılırsa $\bar{y} = \frac{32}{7} \approx 4.57 > 4$ çıkar ki noktanın levha dışına taşması hatayı hemen yakalar.`
        },
        {
          title: R`3. $x$-eksenine göre $M_x = \iint_D y\rho\,dA$ momentini hesapla`,
          math: R`\begin{aligned}
M_x &= \iint_D y\cdot y\,dA = \int_{-2}^{2}\int_{0}^{4-x^2} y^2\,dy\,dx = \int_{-2}^{2} \frac{(4 - x^2)^3}{3}\,dx \\
&= \frac{2}{3}\int_{0}^{2} \bigl(64 - 48x^2 + 12x^4 - x^6\bigr)\,dx \\
&= \frac{2}{3}\left[64x - 16x^3 + \frac{12x^5}{5} - \frac{x^7}{7}\right]_{0}^{2} \\
&= \frac{2}{3}\left(128 - 128 + \frac{384}{5} - \frac{128}{7}\right) = \frac{256}{3}\left(\frac{3}{5} - \frac{1}{7}\right) = \frac{256}{3}\cdot\frac{16}{35} = \frac{4096}{105}
\end{aligned}`,
          why: R`$x$-eksenine olan dik uzaklık $y$ olduğundan tork integrandı $y \cdot \rho(x,y) = y^2$ olur. $(4 - x^2)^3$ açılımında $x = 2$ konulduğunda $64(2) - 16(8) = 128 - 128 = 0$ sadeleşmesi ve ortak $128$ çarpanı aritmetiği büyük ölçüde rahatlatır.`,
          rule: R`Eksen momentlerinde çapraz eşleşmeyi unutma: $M_x = \iint_D y\rho\,dA$ ($\bar{y}$ için), $M_y = \iint_D x\rho\,dA$ ($\bar{x}$ için).`,
          pitfall: R`$M_x$ yerine $\iint_D x\rho\,dA$ yazmak ($0$ çıkar!) ya da $(4-x^2)^3 = 64 - x^6$ gibi ara binom terimlerini ($-48x^2 + 12x^4$) atlamak en yaygın iki işlemsel tuzaktır.`
        },
        {
          title: R`4. $\bar{y} = M_x / m$ oranını çıkar ve fiziksel konumunu denetle`,
          math: R`\bar{y} = \frac{M_x}{m} = \frac{4096 / 105}{256 / 15} = \frac{4096}{256} \cdot \frac{15}{105} = 16 \cdot \frac{1}{7} = \frac{16}{7} \implies (\bar{x}, \bar{y}) = \left(0,\ \frac{16}{7}\right)`,
          why: R`Paydaki $4096 = 16 \cdot 256$ ve paydadaki $105 = 7 \cdot 15$ sadeleşerek $\bar{y} = \frac{16}{7} \approx 2.29$ verir. Fiziksel denetim: levha $0 \le y \le 4$ bandında uzanır; $y$ arttıkça yoğunluk $\rho = y$ büyüdüğü için kütle merkezi levhanın geometrik ortasının ($y = 1.6$) yukarısına, $2.29$ seviyesine doğru çekilmiştir ve parabolün içindedir ($0 < \frac{16}{7} < 4$).`,
          rule: R`Kütle merkezi formülünde payda daima **toplam kütle $m$**'dir ($\bar{y} = M_x/m$, asla $M_x/\mathrm{Alan}$ değil) ve dışbükey bir levhada $(\bar{x}, \bar{y})$ mutlaka levhanın içinde kalmalıdır.`,
          pitfall: R`$M_x = \frac{4096}{105}$ değerini kütle $m = \frac{256}{15}$ yerine levha alanı $\mathrm{Alan}(D) = \frac{32}{3}$'e bölersen $\frac{128}{35} \approx 3.66$ gibi tepenin hemen altına yapışmış yanlış bir koordinat bulursun!`
        }
      ],
      answerLatex: R`m = \frac{256}{15}, \qquad (\bar{x}, \bar{y}) = \left(0,\ \frac{16}{7}\right)`,
      takeaway: R`2B levha sorularında sıra şaşmaz: **(1)** bölge + yoğunluk simetrisini kontrol et, **(2)** $m = \iint_D \rho\,dA$ kütlesini bul, **(3)** $M_x = \iint_D y\rho\,dA$ ve $M_y = \iint_D x\rho\,dA$ momentlerini $m$'ye böl. Sonucun ağır tarafa kaydığını ve levha sınırları içinde kaldığını mutlaka denetle.`,
      followUpCheck: {
        prompt: R`**Fiziksel karşılaştırma:** Aynı $D = \{-2 \le x \le 2,\ 0 \le y \le 4 - x^2\}$ levhası **homojen** ($\rho_0 = 1$) olsaydı geometrik ağırlık merkezinin $y$-koordinatı $\bar{y}_{\text{hom}}$ kaç olurdu ve az önce bulduğumuz $\bar{y} = \frac{16}{7}$ ile nasıl karşılaştırılır?`,
        options: [
          R`$\bar{y}_{\text{hom}} = \dfrac{16}{7}$ — yoğunluk tüm bölgede pozitif olduğu için ağırlık merkezi değişmez.`,
          R`$\bar{y}_{\text{hom}} = 2$ — parabolün yüksekliği $4$ olduğundan homojen levhanın ağırlık merkezi tam yarı yüksekliktedir.`,
          R`$\bar{y}_{\text{hom}} = \dfrac{8}{5} < \dfrac{16}{7}$ — homojen durumda $M_{x,\text{hom}} = \frac{256}{15}$ değeri $\mathrm{Alan}(D) = \frac{32}{3}$'e bölünür; $\rho(x,y) = y$ yoğunluğu üst kısma daha fazla kütle yığdığı için merkezi yukarı çekmiştir.`,
          R`$\bar{y}_{\text{hom}} = \dfrac{12}{5} > \dfrac{16}{7}$ — homojen levha tabanda daha geniş olduğu için ağırlık merkezi yukarı kayar.`
        ],
        correctIndex: 2,
        explanation: R`Homojen durumda ($\rho_0 = 1$) toplam kütle alana eşittir: $\mathrm{Alan}(D) = \int_{-2}^2(4 - x^2)\,dx = 2\left[4x - \frac{x^3}{3}\right]_0^2 = \frac{32}{3}$. Homojen $x$-momenti $M_{x,\text{hom}} = \iint_D y\cdot 1\,dA$ ise az önce $m$ için hesapladığımız $\frac{256}{15}$ değerinin ta kendisidir! Dolayısıyla $\bar{y}_{\text{hom}} = \frac{256/15}{32/3} = \frac{8}{5} = 1.6$. Parabol tabanda geniş, tepede sivri olduğundan homojen ağırlık merkezi yarı yükseklik $2$'nin altında ($1.6$) kalır; $\rho = y$ yoğunluğu üst kısma daha fazla ağırlık vererek merkezi $1.6$'dan $\frac{16}{7} \approx 2.29$'a yukarı taşımıştır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    /* ======================================================================
       dbl-13 — Basit Olmayan Bölgede Optimal İki Parçalı Kurulum (zor · sec 1, rel:[2])
       ====================================================================== */
    {
      id: 'dbl-13',
      moduleId: 'double-integrals',
      order: 13,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 1,
        sectionTitle: 'Genel bölgeler: Tip I ve Tip II'
      },
      relatedSections: [2],
      title: 'Basit Olmayan Bölgede Optimal İki Parçalı Kurulum',
      difficulty: 'zor',
      estimatedMinutes: 9,
      prerequisiteConcept: R`Tip I ve Tip II bölge analizi, eğri kesişimi ve integralde bölge toplamsallığı`,
      conceptSummary: R`Her düzlemsel bölge tek bir Tip I ya da tek bir Tip II integraliyle yazılamaz; bazı bölgeler **her iki sırada da iki parça** gerektirir. Bu soruda $y = x$ ve $y = \frac{1}{x}$ eğrilerinin üstten çatı oluşturduğu basit olmayan $D$ bölgesinde hangi sıranın kırılma noktasını ve integrandi en temiz hâle getirdiğini analiz ederek logaritmasız kısa yolu kurmayı öğreneceksin.`,
      prompt: R`$y = 0$, $y = x$, $y = \dfrac{1}{x}$ ve $x = 2$ eğrilerinin sınırladığı $D = \left\{(x,y) : 0 \le x \le 2,\ 0 \le y \le \min\!\left(x,\, \dfrac{1}{x}\right)\right\}$ bölgesi üzerinde aşağıdaki iki katlı integrali hesaplayınız.`,
      promptLatex: R`\iint_D x\,dA, \qquad D = \left\{(x,y) : 0 \le x \le 2,\ 0 \le y \le \min\!\left(x,\, \frac{1}{x}\right)\right\}`,
      strategyCheck: {
        prompt: R`Bu $D$ bölgesi neden ne Tip I'de ne de Tip II'de tek bir integralle yazılamaz ve hangi sırada nereden bölmek $\iint_D x\,dA$ için en temiz yolu verir?`,
        options: [
          R`Dikey taramada üst sınır $(1,1)$ köşesinde $y = x$'ten $y = \frac{1}{x}$'e, yatay taramada sağ sınır $(2,\frac{1}{2})$ köşesinde $x = 2$'den $x = \frac{1}{y}$'ye geçer; **Tip I ($dy\,dx$) seçip $x = 1$'den bölmek** ikinci parçada $x \cdot \frac{1}{x} = 1$ sadeleşmesini sağlayarak logaritmasız ve en kısa çözümü verir.`,
          R`Tip I'de iki parça gerekir ama **Tip II ($dx\,dy$)** seçilirse $0 \le y \le 1,\ y \le x \le \frac{1}{y}$ şeklinde tek bir integralle çözülebilir.`,
          R`$x \cdot \frac{1}{x} = 1$ sadeleştiği için bölgeyi bölmeden doğrudan tek integral $\int_0^2\int_0^{1/x} x\,dy\,dx$ yazmak yeterlidir.`,
          R`$y = \min(x, \frac{1}{x})$ üst sınırının $(1,1)$'de sivri köşesi olduğu için iki katlı integral tanımlı değildir.`
        ],
        correctIndex: 0,
        explanation: R`**$D$ her iki sırada da iki parçalı olan klasik bir "basit olmayan bölge"dir.** Tip I'de üst sınır $x = 1$'de kırılır; Tip II'de ise $x \le 2$ dikey duvarı yüzünden sağ sınır $y = \frac{1}{2}$'de $x = 2$'den $x = \frac{1}{y}$'ye geçer (ikinci şık bu $x = 2$ duvarını gözden kaçırır!). Üçüncü şık ise $0 < x < 1$ aralığında $y = x$'in üstündeki sonsuz alanlı baca parçasını da bölgeye katarak $\frac{4}{3}$ yerine $2$ gibi yanlış bir sonuç üretir. Tip I'de $x = 1$'den bölmek hem sınırları çok basit tutar hem de $x \cdot \frac{1}{x} = 1$ iptalini hemen getirir.`
      },
      steps: [
        {
          title: R`1. Sınır kesişim köşelerini çıkar ve $\min(x, \frac{1}{x})$ kırılmasını bul`,
          math: R`\begin{aligned}
x = \frac{1}{x} \ (x > 0) &\implies x^2 = 1 \implies x = 1,\ y = 1 \\
y = \frac{1}{x} \text{ ve } x = 2 &\implies y = \frac{1}{2} \\
\min\!\left(x,\, \frac{1}{x}\right) &= \begin{cases} x, & 0 \le x \le 1 \\ \dfrac{1}{x}, & 1 \le x \le 2 \end{cases}
\end{aligned}`,
          why: R`$0 < x < 1$ aralığında $x < 1 < \frac{1}{x}$ olduğundan küçük olan (yani üst tavan) $y = x$ doğrusudur; $1 < x \le 2$ aralığında ise $\frac{1}{x} < 1 < x$ olduğundan üst tavan $y = \frac{1}{x}$ hiperbolüne geçer. Bölgenin köşeleri $(0,0)$, $(1,1)$, $(2, \frac{1}{2})$ ve $(2,0)$'dır ($x = 0$'da $y = 0$ kapalı sınırı tamamlar).`,
          rule: R`Parçalı veya $\min/\max$ içeren üst/alt sınırlarda önce iki eğriyi eşitleyerek **kırılma köşesini** bul, ardından her alt aralıkta hangi eğrinin altta/üstte kaldığını bir iç test noktasıyla ($x = \frac{1}{2}$ ve $x = \frac{3}{2}$) doğrula.`,
          pitfall: R`Kırılma noktasını göz ardı edip $0 \le x \le 2$ boyunca tek integral $\int_0^2\int_0^{1/x} x\,dy\,dx = 2$ yazma! Bu integral $x \cdot \frac{1}{x} = 1$ iptali yüzünden sonlu görünse de $(0,1)$ aralığında $y = \frac{1}{x}$ eğrisinin altındaki **sonsuz alanlı** ($\int_0^1 \frac{1}{x}\,dx = \infty$) yasak bölgeyi de toplama katar ve $D$ ile ilgisi yoktur.`
        },
        {
          title: R`2. Bölgeyi $x = 1$'den $D_1 \cup D_2$ olarak böl ve Tip I kurulumunu yaz`,
          math: R`\begin{aligned}
D_1 &= \{(x,y) : 0 \le x \le 1,\ 0 \le y \le x\} \\
D_2 &= \left\{(x,y) : 1 \le x \le 2,\ 0 \le y \le \frac{1}{x}\right\} \\
\iint_D x\,dA &= \int_{0}^{1}\int_{0}^{x} x\,dy\,dx + \int_{1}^{2}\int_{0}^{1/x} x\,dy\,dx
\end{aligned}`,
          why: R`Tip I seçiminin bu integrand için özel bir avantajı vardır: her iki parçada da integrand $x$ iç değişkenden ($y$) bağımsızdır ve ikinci parçada iç integralden çıkan $\frac{1}{x}$ yüksekliği dıştaki $x$ ile doğrudan çarpılarak $1$'e sadeleşir. (Karşılaştır: Tip II seçilseydi $\frac{1}{2}(4-y^2)$ ve $\frac{1}{2}(\frac{1}{y^2}-y^2)$ kesirleriyle çok daha fazla aritmetik gerekirdi.)`,
          rule: R`Bölge iki sırada da parçalanıyorsa **integrandla en iyi sadeleşen** ve en az kesirli ara adım çıkaran sırayı seç.`,
          pitfall: R`İki parçanın da üst sınırını $y = x$ alıp $\int_0^2\int_0^x x\,dy\,dx = \frac{8}{3}$ yazmak, $1 \le x \le 2$ aralığındaki $y = \frac{1}{x}$ tavanını tamamen ihlal eder!`
        },
        {
          title: R`3. $D_1$ ve $D_2$ integrallerini ayrı ayrı hesapla`,
          math: R`\begin{aligned}
\iint_{D_1} x\,dA &= \int_{0}^{1} x\Bigl[y\Bigr]_{y=0}^{y=x}\,dx = \int_{0}^{1} x^2\,dx = \left[\frac{x^3}{3}\right]_{0}^{1} = \frac{1}{3} \\
\iint_{D_2} x\,dA &= \int_{1}^{2} x\Bigl[y\Bigr]_{y=0}^{y=1/x}\,dx = \int_{1}^{2} x \cdot \frac{1}{x}\,dx = \int_{1}^{2} 1\,dx = 2 - 1 = 1
\end{aligned}`,
          why: R`İlk parça basit bir üçgen üzerinde $\frac{1}{3}$ verir. İkinci parçada $x \ge 1 > 0$ olduğundan $x \cdot \frac{1}{x} = 1$ sadeleşmesi tamamen geçerlidir ve herhangi bir $\ln x$ terimi doğmadan doğrudan $1$ sonucunu verir.`,
          rule: R`Bölge toplamsallığında her alt parçanın integralini açıkça etiketle ($I_1, I_2$) ve her birinin işaretini ayrı ayrı kontrol et; burada $x \ge 0$ olduğundan hem $I_1 > 0$ hem $I_2 > 0$ olmalıdır.`
        },
        {
          title: '4. Parçaları topla ve alan–ortalama sağlamasıyla doğrula',
          math: R`\begin{aligned}
\iint_D x\,dA &= \frac{1}{3} + 1 = \frac{4}{3} \\
\mathrm{Alan}(D) &= \int_{0}^{1} x\,dx + \int_{1}^{2} \frac{1}{x}\,dx = \frac{1}{2} + \ln 2 \approx 1.193 \implies \bar{x} = \frac{4/3}{0.5 + \ln 2} \approx 1.12 \in (0, 2)
\end{aligned}`,
          why: R`Toplam integral $\frac{4}{3}$ çıkar. Bölgenin alanı $\frac{1}{2} + \ln 2 \approx 1.193$ olduğu için ortalama $x$ değeri $\bar{x} \approx 1.12$ olur; $D$'nin $D_2$ kısmı ($1 \le x \le 2$, alan $\ln 2 \approx 0.693$) $D_1$'den ($0 \le x \le 1$, alan $0.5$) daha geniş olduğundan ağırlık merkezinin $x = 1$'in biraz sağında çıkması geometrik olarak kusursuz bir sağlamadır.`,
          rule: R`Parçalı integrallerde $\mathrm{Alan}(D)$ üzerinden ortalama değer $\bar{f} = I/\mathrm{Alan}(D)$ hesabı, bir parçayı unutma veya üst sınırı yanlış alma hatalarını anında yakalar.`,
          pitfall: R`İki parçanın sonucu olan $\frac{1}{3}$ ve $1$'i toplamak yerine çıkarmak ya da ikinci parçanın alt sınırını $0$ sanıp $\int_0^2 1\,dx = 2$ yazmak sonucu bozar ($I_2$'nin aralığı $[1, 2]$ uzunluğu $1$'dir!).`
        }
      ],
      answerLatex: R`\iint_D x\,dA = \frac{4}{3}`,
      takeaway: R`Bir bölge tek Tip I ya da tek Tip II değilse zorla tek integrale sığdırmaya çalışma: kesişim köşesinden böl ve her iki sıranın parçalanma yükünü kıyasla. İntegrandla en temiz sadeleşmeyi veren sıra ($x \cdot \frac{1}{x} = 1$) seni hem logaritmadan hem de işlem hatasından kurtarır.`,
      followUpCheck: {
        prompt: R`**Ters sıra (Tip II) transferi:** Aynı $D = \left\{(x,y) : 0 \le x \le 2,\ 0 \le y \le \min\!\left(x,\, \frac{1}{x}\right)\right\}$ bölgesi üzerinde genel bir $\iint_D f(x,y)\,dA$ integralinin **Tip II ($dx\,dy$)** biçiminde doğru iki parçalı yazımı ve alan sağlaması hangisidir?`,
        options: [
          R`$\displaystyle\int_{0}^{1}\int_{y}^{1/y} f(x,y)\,dx\,dy$ (tek parça; alan: $\frac{1}{2} + \ln 2$)`,
          R`$\displaystyle\int_{0}^{1/2}\int_{0}^{2} f(x,y)\,dx\,dy + \int_{1/2}^{1}\int_{0}^{1/y} f(x,y)\,dx\,dy$ (alan: $1 + \ln 2$)`,
          R`$\displaystyle\int_{0}^{1}\int_{y}^{2} f(x,y)\,dx\,dy + \int_{1}^{2}\int_{y}^{1/y} f(x,y)\,dx\,dy$ (kırılma noktası $y = 1$)`,
          R`$\displaystyle\int_{0}^{1/2}\int_{y}^{2} f(x,y)\,dx\,dy + \int_{1/2}^{1}\int_{y}^{1/y} f(x,y)\,dx\,dy$ (kırılma noktası $y = \frac{1}{2}$; alan: $\frac{1}{2} + \ln 2$)`
        ],
        correctIndex: 3,
        explanation: R`Yatay oklarla tararken $y$ değerleri $0$'dan tepe noktası $y = 1$'e kadar gider. Sol sınır tüm boy boyunca $x = y$ doğrusudur. Sağ sınır ise $y = \frac{1}{2}$ yüksekliğine kadar $x = 2$ düşey duvarı, $\frac{1}{2} \le y \le 1$ aralığında ise $x = \frac{1}{y}$ hiperbolüdür! **Alan sağlaması:** $\int_0^{1/2}(2 - y)\,dy + \int_{1/2}^{1}\left(\frac{1}{y} - y\right)\,dy = \frac{7}{8} + \left(\ln 2 - \frac{3}{8}\right) = \frac{1}{2} + \ln 2$, Tip I alanıyla birebir aynıdır! (İlk şık $x \le 2$ duvarını unuttuğu için $\int_0^1(\frac{1}{y}-y)\,dy = \infty$ verir; ikinci şık sol sınırı $x = 0$ alarak sol üçgeni de katar.)`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    /* ======================================================================
       dbl-14 — 3x3 Jakobiyen Determinantı: Küresel Hacim Elemanının İspatı (zor · sec 4)
       ====================================================================== */
    {
      id: 'dbl-14',
      moduleId: 'double-integrals',
      order: 14,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 4,
        sectionTitle: 'Fonksiyonel determinant (Jakobiyen) kavramı'
      },
      title: R`$3 \times 3$ Jakobiyen Determinantı: Küresel Hacim Elemanının İspatı`,
      difficulty: 'zor',
      estimatedMinutes: 10,
      prerequisiteConcept: R`Kısmi türev, $3 \times 3$ kofaktör determinant açılımı ve $\cos^2\alpha + \sin^2\alpha = 1$ özdeşliği`,
      conceptSummary: R`Üç katlı küresel integrallerde ezbere kullandığımız $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ formülü gökten inmez; doğrudan $2 \times 2$ Jakobiyenin $3 \times 3$ genellemesi olan $\frac{\partial(x,y,z)}{\partial(\rho,\phi,\theta)}$ determinantından çıkar. Bu soruda sıfır girdili satır boyunca kofaktör açılımıyla bu ikonik formülü baştan sona ispatlamayı ve satır ölçeklemesiyle elipsoit hacmine anında aktarmayı öğreneceksin.`,
      prompt: R`Thomas' Calculus küresel koordinat dönüşümü ($\rho \ge 0,\ \phi \in [0,\pi],\ \theta \in [0, 2\pi]$) için $3 \times 3$ Jakobiyen determinantı $J = \dfrac{\partial(x,y,z)}{\partial(\rho,\phi,\theta)}$'yi hesaplayınız ve $dV = |J|\,d\rho\,d\phi\,d\theta$ hacim elemanını ispatlayınız.`,
      promptLatex: R`x = \rho\sin\phi\cos\theta, \qquad y = \rho\sin\phi\sin\theta, \qquad z = \rho\cos\phi \qquad (\rho \ge 0,\ 0 \le \phi \le \pi)`,
      strategyCheck: {
        prompt: R`Küresel dönüşümün $3 \times 3$ Jakobiyen matrisini açarken işlemi en hızlı ve en az işaret hatasıyla bitiren determinant stratejisi hangisidir?`,
        options: [
          R`1. satır boyunca kofaktör açılımı yapmak, çünkü $x$'in üç kısmi türevi de $\cos\theta$ veya $\sin\theta$ içerir.`,
          R`Yalnızca ana köşegen türevlerini ($x_\rho \cdot y_\phi \cdot z_\theta$) çarpmak, çünkü dik koordinat dönüşümlerinde köşegen dışı terimler sıfırlanır.`,
          R`Sarrus kuralıyla 6 üçlü çarpımı tek tek yazmak, çünkü matriste sıfır eleman bulunmamaktadır.`,
          R`$z = \rho\cos\phi$ ifadesi $\theta$'dan bağımsız olduğundan $z_\theta = 0$'dır; **3. satır** (veya **3. sütun**) boyunca kofaktör açılımı yapmak hesabı yalnızca **iki adet $2 \times 2$ minöre** indirir ve her minörde $\cos^2\theta + \sin^2\theta = 1$ hemen sadeleşir.`
        ],
        correctIndex: 3,
        explanation: R`**Sıfır içeren satır veya sütundan açmak $3 \times 3$ Jakobiyenlerin altın kısayoludur.** $z = \rho\cos\phi$ ifadesinde $\theta$ geçmediği için $z_\theta = 0$ olur; böylece 3. satır boyunca açılımda 3 yerine yalnızca 2 minör hesaplanır ve her iki minör de $\cos^2\theta + \sin^2\theta = 1$ ile anında çöker. İkinci şık ana köşegende $z_\theta = 0$ olduğundan $J = 0$ gibi felaket bir sonuç üretir!`
      },
      steps: [
        {
          title: R`1. Tüm kısmi türevleri alıp $3 \times 3$ Jakobiyen matrisini kur`,
          math: R`J = \frac{\partial(x,y,z)}{\partial(\rho,\phi,\theta)} =
\begin{vmatrix}
x_\rho & x_\phi & x_\theta \\
y_\rho & y_\phi & y_\theta \\
z_\rho & z_\phi & z_\theta
\end{vmatrix}
= \begin{vmatrix}
\sin\phi\cos\theta & \rho\cos\phi\cos\theta & -\rho\sin\phi\sin\theta \\
\sin\phi\sin\theta & \rho\cos\phi\sin\theta & \rho\sin\phi\cos\theta \\
\cos\phi & -\rho\sin\phi & 0
\end{vmatrix}`,
          why: R`1. sütun $\rho$'ya, 2. sütun $\phi$'ye ve 3. sütun $\theta$'ya göre kısmi türevlerden oluşur. $\rho$'ya göre türevlerde $\rho$ düşer; $\phi$ ve $\theta$ türevlerinde ise $\rho$ sabit katsayı olarak mutlaka kalır. $z = \rho\cos\phi$ yalnızca $\rho$ ve $\phi$'ye bağlı olduğundan $(3,3)$ girdisi tam olarak $0$'dır.`,
          rule: R`$3 \times 3$ Jakobiyende her satır bir eski koordinatın ($x, y, z$) gradyanıdır: $(f_\rho,\ f_\phi,\ f_\theta)$; sütun sırasını tutarlı tut.`,
          pitfall: R`$\phi$ veya $\theta$'ya göre kısmi türev alırken başındaki $\rho$ çarpanını düşürmek ($x_\phi = \cos\phi\cos\theta$ yazmak) hacim elemanındaki $\rho^2$'yi $\rho$'ya veya $1$'e bozar! Boyut kontrolü: $\rho$ uzunluk, $\phi$ ve $\theta$ boyutsuz açı olduğundan 1. sütun boyutsuz, 2. ve 3. sütunlar uzunluk boyutundadır; dolayısıyla $J$ mutlaka $\rho^2$ (alan boyutu) taşımalıdır.`
        },
        {
          title: R`2. 3. satır boyunca kofaktör açılımını işaret matrisiyle yaz`,
          math: R`\begin{aligned}
J &= (+1)\cos\phi
\begin{vmatrix}
\rho\cos\phi\cos\theta & -\rho\sin\phi\sin\theta \\
\rho\cos\phi\sin\theta & \rho\sin\phi\cos\theta
\end{vmatrix} \\
&\quad - (-\rho\sin\phi)
\begin{vmatrix}
\sin\phi\cos\theta & -\rho\sin\phi\sin\theta \\
\sin\phi\sin\theta & \rho\sin\phi\cos\theta
\end{vmatrix} + 0
\end{aligned}`,
          why: R`3. satırın dama tahtası kofaktör işaretleri $(+, -, +)$'dır. $(3,2)$ girdisi olan $z_\phi = -\rho\sin\phi$ zaten eksi işaretli olduğundan kofaktörün eksisiyle birleşerek **$-(-\rho\sin\phi) = +\rho\sin\phi$** verir. $(3,3)$ girdisi sıfır olduğundan üçüncü minöre hiç bakmayız.`,
          rule: R`3. satır kofaktör işaretleri $(-1)^{3+1}=+1$, $(-1)^{3+2}=-1$, $(-1)^{3+3}=+1$ şeklindedir; girdi eksi işaretliyse parantez koyup çift eksiyi açıkça yaz.`,
          pitfall: R`$(3,2)$ konumundaki $(-1)^{3+2} = -1$ kofaktör işaretini unutmak ikinci terimin işaretini eksiye çevirir! Bu hatayı yaparsan sonraki adımda $\cos^2\phi + \sin^2\phi = 1$ yerine $\cos^2\phi - \sin^2\phi = \cos(2\phi)$ çıkar ve ifade sadeleşmez — beklenmedik çirkinleşme anında işaret hatasını ele verir.`
        },
        {
          title: R`3. İki $2 \times 2$ minörü aç ve $\cos^2 + \sin^2 = 1$ özdeşliğini iki kez uygula`,
          math: R`\begin{aligned}
M_{31} &= \rho^2\sin\phi\cos\phi\cos^2\theta - \bigl(-\rho^2\sin\phi\cos\phi\sin^2\theta\bigr) = \rho^2\sin\phi\cos\phi(\cos^2\theta + \sin^2\theta) = \rho^2\sin\phi\cos\phi \\
M_{32} &= \rho\sin^2\phi\cos^2\theta - \bigl(-\rho\sin^2\phi\sin^2\theta\bigr) = \rho\sin^2\phi(\cos^2\theta + \sin^2\theta) = \rho\sin^2\phi \\
J &= \cos\phi\cdot(\rho^2\sin\phi\cos\phi) + \rho\sin\phi\cdot(\rho\sin^2\phi) = \rho^2\sin\phi(\cos^2\phi + \sin^2\phi) = \rho^2\sin\phi
\end{aligned}`,
          why: R`Her iki minörde de ters köşegendeki eksi işaret, determinantın çıkarma eksisiyle birleşip artıya döner; önce $\cos^2\theta + \sin^2\theta = 1$ özdeşliği $\theta$'yı tamamen yok eder, ardından iki terim toplandığında $\cos^2\phi + \sin^2\phi = 1$ özdeşliği sonucu tek bir çarpım olan $\rho^2\sin\phi$'ye indirir.`,
          rule: R`Dönme simetrisine sahip küresel koordinatlarda hacim ölçeği azimut açısı $\theta$'dan bağımsız olmalıdır — $M_{31}$ ve $M_{32}$ içinde $\theta$ sadeleşmiyorsa bir türev veya işaret hatan var demektir.`,
          pitfall: R`Minörlerde $ad - bc$ çıkarırken $b$ girdisindeki ($x_\theta = -\rho\sin\phi\sin\theta$) eksiyi unutup $\cos^2\theta - \sin^2\theta = \cos(2\theta)$ bulmak, hacim elemanının $\theta$'ya bağlı çıkmasına yol açar ki bu dönme simetrisine fiziksel olarak aykırıdır!`
        },
        {
          title: R`4. İşaret–mutlak değer analizini yap ve $dV$ hacim elemanını yaz`,
          math: R`\begin{aligned}
\rho \ge 0,\quad \phi \in [0, \pi] &\implies \rho^2 \ge 0,\quad \sin\phi \ge 0 \implies |J| = |\rho^2\sin\phi| = \rho^2\sin\phi \\
dV &= \left|\frac{\partial(x,y,z)}{\partial(\rho,\phi,\theta)}\right|\,d\rho\,d\phi\,d\theta = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta
\end{aligned}`,
          why: R`Thomas' Calculus küresel tanımında $\phi \in [0, \pi]$ olduğundan $\sin\phi \ge 0$ daima korunur; dolayısıyla $J = \rho^2\sin\phi \ge 0$ ve mutlak değer işareti kendiliğinden kalkar. (Not: Değişken sırası $(\rho, \theta, \phi)$ seçilseydi iki sütunun yer değişmesi yüzünden $J = -\rho^2\sin\phi$ çıkardı, ancak $|J| = \rho^2\sin\phi$ ve $dV$ yine birebir aynı kalırdı!)`,
          rule: R`Üç boyutlu değişken dönüşümünde hacim elemanı daima $dV = \left|\frac{\partial(x,y,z)}{\partial(u,v,w)}\right|\,du\,dv\,dw$ biçimindedir; sütun sırası $J$'nin işaretini çevirebilir ama $|J|$ değişmez.`
        }
      ],
      answerLatex: R`J = \frac{\partial(x,y,z)}{\partial(\rho,\phi,\theta)} = \rho^2\sin\phi, \qquad |J| = \rho^2\sin\phi \implies dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta`,
      takeaway: R`$3 \times 3$ Jakobiyenlerde sıfırlı satır/sütundan kofaktör açılımı yap, boyut ve dönme-simetrisi ($\theta$ iptali) sağlamalarını her adımda kullan ve en sonda mutlak değer $|J|$ al. $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ artık ezber değil, doğrudan kanıtlayabildiğin bir teoremdir.`,
      followUpCheck: {
        prompt: R`**Elipsoidal ölçekleme transferi:** $\dfrac{x^2}{4} + \dfrac{y^2}{9} + \dfrac{z^2}{25} \le 1$ elipsoidi için $x = 2\rho\sin\phi\cos\theta$, $y = 3\rho\sin\phi\sin\theta$, $z = 5\rho\cos\phi$ ($0 \le \rho \le 1,\ 0 \le \phi \le \pi,\ 0 \le \theta \le 2\pi$) dönüşümü uygulanıyor. Determinantın satır ölçekleme özelliğine göre yeni $|J|$ ve elipsoidin hacmi $V$ nedir?`,
        options: [
          R`$|J| = 30\rho^2\sin\phi$ ve elipsoit hacmi $V = 40\pi$`,
          R`$|J| = 10\rho^2\sin\phi$ ve elipsoit hacmi $V = \dfrac{40\pi}{3}$`,
          R`$|J| = 30\rho\sin\phi$ ve elipsoit hacmi $V = 60\pi$`,
          R`$|J| = 900\rho^2\sin\phi$ ve elipsoit hacmi $V = 1200\pi$`
        ],
        correctIndex: 0,
        explanation: R`Jakobiyen matrisinin 1. satırı $2$, 2. satırı $3$ ve 3. satırı $5$ ile çarpılmıştır. Determinant her satırda doğrusal olduğu için bu katsayılar dışarı **çarpım** olarak çıkar: $|J| = 2 \cdot 3 \cdot 5 \cdot \rho^2\sin\phi = 30\rho^2\sin\phi$. Birim kürenin ($0 \le \rho \le 1$) hacmi $\frac{4}{3}\pi$ olduğundan elipsoit hacmi $V = \int_0^{2\pi}\int_0^\pi\int_0^1 30\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = 30 \cdot \frac{4}{3}\pi = 40\pi$ bulunur (klasik $V = \frac{4}{3}\pi abc$ formülüyle birebir aynı!). ($10$ şıkkı eksenleri çarpmak yerine toplamanın, $900$ şıkkı yarı eksenler $2,3,5$ yerine $a^2,b^2,c^2 = 4,9,25$ almanın, $30\rho\sin\phi$ şıkkı ise $\rho^2$'yi unutmanın tuzaklarıdır.)`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    {
      id: 'dbl-15',
      moduleId: 'double-integrals',
      order: 15,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 0,
        sectionTitle: 'İki katlı integralin anlamı ve dikdörtgen bölgeler'
      },
      title: R`Dikdörtgende Doğru Sırayı Seçmek: $\frac{x}{1 + xy}$ ile Logaritmik Sonuç`,
      difficulty: 'kolay',
      estimatedMinutes: 5,
      prerequisiteConcept: R`Fubini teoremi, $\int \frac{a}{1 + at}\,dt = \ln(1 + at)$ türü temel integral ve $\int \ln(1+x)\,dx$ kısmi integrali.`,
      conceptSummary: R`Dikdörtgen bölgede iki sıra da teorik olarak aynı sonucu verir ama biri tek satırda biter, diğeri sayfalarca kısmi kesir ister. Bu derste integrandın **iç değişkene göre hazır bir türev kalıbı** taşıyıp taşımadığına bakarak sırayı seçmeyi öğreneceksin.`,
      prompt: R`$R = [0,1] \times [0,1]$ karesi üzerinde aşağıdaki iki katlı integrali en kolay integrasyon sırasını seçerek hesaplayınız.`,
      promptLatex: R`\iint_R \frac{x}{1 + xy}\,dA, \qquad R = [0, 1] \times [0, 1]`,
      strategyCheck: {
        prompt: R`$\iint_R \frac{x}{1+xy}\,dA$ için hangi ilk hamle integrali en hızlı açar?`,
        options: [
          R`Önce $x$'e göre integre etmek: $\int_0^1 \frac{x}{1+xy}\,dx$ hesaplanır, sonra $y$ integrali alınır.`,
          R`Önce $y$'ye göre integre etmek: $x$ sabitken $\frac{x}{1+xy}$ ifadesi $\ln(1+xy)$'nin $y$-türevidir.`,
          R`Kutupsal koordinata geçmek: $x = r\cos\theta$, $y = r\sin\theta$.`,
          R`İntegrandı $g(x)h(y)$ çarpımına ayırıp iki tek katlı integralin çarpımını almak.`
        ],
        correctIndex: 1,
        explanation: R`$x$ sabitken $\frac{\partial}{\partial y}\ln(1+xy) = \frac{x}{1+xy}$ olduğundan iç integral tek adımda biter. Önce $x$'e göre gitmek $\frac{x}{1+xy} = \frac{1}{y} - \frac{1}{y(1+xy)}$ gibi kesir ayrışımı ve ardından zor bir $y$ integrali ister. Bölge kare olduğu için kutupsal geçiş sınırları bozar; integrand da $g(x)h(y)$ biçiminde ayrılmaz.`
      },
      steps: [
        {
          title: R`1. İç integrali $y$'ye göre yaz ($x$ sabit)`,
          math: R`\iint_R \frac{x}{1+xy}\,dA = \int_0^1 \left(\int_0^1 \frac{x}{1+xy}\,dy\right) dx`,
          why: R`Dikdörtgen bölgede Fubini teoremi iki sırayı da serbest bırakır. Paydadaki $1 + xy$'nin $y$-türevi tam olarak paydaki $x$ olduğu için içte $y$ seçilir.`,
          rule: R`İntegrand $\frac{g'(t)}{g(t)}$ kalıbını hangi değişkene göre veriyorsa **o değişkeni içe** koy.`,
          pitfall: R`Önce $x$'e göre integre etmeye kalkmak $\frac{x}{1+xy}$ için $\frac{1}{y} - \frac{\ln(1+xy)}{y^2}$ türü ifadeler üretir ve ikinci integral ilkelsiz hâle gelir.`
        },
        {
          title: '2. İç integrali logaritma ile kapat',
          math: R`\int_0^1 \frac{x}{1+xy}\,dy = \Bigl[\ln(1+xy)\Bigr]_{y=0}^{y=1} = \ln(1+x) - \ln 1 = \ln(1+x)`,
          why: R`$u = 1 + xy$ dersen $du = x\,dy$ olur; integral $\int \frac{du}{u} = \ln u$'ya dönüşür. $x \in [0,1]$ için $1 + xy > 0$ olduğundan mutlak değer gerekmez.`,
          rule: R`$\int \frac{du}{u} = \ln|u| + C$; sınırlar yerine konurken $\ln 1 = 0$ olduğunu unutma.`,
          pitfall: R`İç integrali alırken $x$'i değişken sanıp $\frac{x^2}{2}$ gibi bir ifade üretmek, Fubini'de iç integralde diğer değişkenin **sabit** olduğunu unutmaktır.`
        },
        {
          title: R`3. Dış integral: $\int_0^1 \ln(1+x)\,dx$`,
          math: R`\int_0^1 \ln(1+x)\,dx = \Bigl[(1+x)\ln(1+x) - (1+x)\Bigr]_0^1 = (2\ln 2 - 2) - (0 - 1) = 2\ln 2 - 1`,
          why: R`$\int \ln u\,du = u\ln u - u$ kalıbı $u = 1 + x$ ile doğrudan uygulanır (kısmi integral: $\ln u$ türev, $du$ integral tarafı).`,
          rule: R`$\int \ln u\,du = u\ln u - u + C$ temel formülünü ezbere bil; sınırlarda her iki terimi de yerine koy.`,
          pitfall: R`Alt sınırda $-(1+x)$ teriminin $x=0$'da $-1$ verdiğini unutup sonucu $2\ln 2 - 2$ yazmak sık görülen bir işaret/sabit hatasıdır.`
        },
        {
          title: '4. Mantık kontrolü',
          math: R`0 \le \frac{x}{1+xy} \le x \implies 0 \le \iint_R \frac{x}{1+xy}\,dA \le \int_0^1 x\,dx = \frac{1}{2}, \qquad 2\ln 2 - 1 \approx 0{,}386`,
          why: R`İntegrand bölgede pozitiftir ve $x$'ten büyük olamaz; bulduğumuz $0{,}386$ değeri $[0, \frac{1}{2}]$ aralığına düşer, yani mantıklıdır.`,
          rule: R`Sonucu basit bir üst/alt sınırla karşılaştırmak hesap hatalarını hızlıca yakalar.`
        }
      ],
      answerLatex: R`\iint_R \frac{x}{1 + xy}\,dA = 2\ln 2 - 1`,
      takeaway: R`Dikdörtgen bölgede sıra serbesttir ama **kolay sıra** integrandın türev kalıbından okunur: paydaki çarpan paydanın hangi değişkene göre türeviyse o değişken içe gelir.`,
      followUpCheck: {
        prompt: R`Aynı fikirle aşağıdaki integralin değeri nedir?`,
        math: R`\int_0^{\pi/2} \int_0^1 y\cos(xy)\,dx\,dy`,
        options: [
          R`$0$`,
          R`$\dfrac{\pi}{2}$`,
          R`$1$`,
          R`$2$`
        ],
        correctIndex: 2,
        explanation: R`İç integral $x$'e göre: $\int_0^1 y\cos(xy)\,dx = \bigl[\sin(xy)\bigr]_0^1 = \sin y$. Dış integral $\int_0^{\pi/2}\sin y\,dy = 1$. Burada sıra zaten doğru verilmiştir: $y$ çarpanı $\sin(xy)$'nin $x$-türevinden gelir.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    {
      id: 'dbl-16',
      moduleId: 'double-integrals',
      order: 16,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 1,
        sectionTitle: 'Genel bölgeler: Tip I ve Tip II'
      },
      relatedSections: [3],
      title: R`Parabol ile Doğru Arasında Tip I Kurulum ve Tip II ile Sağlama`,
      difficulty: 'kolay',
      estimatedMinutes: 6,
      prerequisiteConcept: R`Eğrilerin kesişim noktalarını bulma, üst/alt eğriyi belirleme ve Tip I / Tip II bölge tanımları.`,
      conceptSummary: R`Bir bölgeyi iki eğri sınırladığında önce kesişimleri bulur, sonra hangi eğrinin üstte kaldığını bir test noktasıyla belirlersin. Bu derste aynı bölgeyi hem Tip I hem Tip II olarak kurup iki sonucun eşit çıktığını göreceksin.`,
      prompt: R`$D$, $y = x^2$ parabolü ile $y = 2x$ doğrusu arasında kalan sınırlı bölge olmak üzere aşağıdaki integrali hesaplayınız.`,
      promptLatex: R`\iint_D xy\,dA, \qquad D:\ y = x^2 \text{ ile } y = 2x \text{ arasındaki bölge}`,
      strategyCheck: {
        prompt: R`$D$ bölgesinin Tip I kurulumu hangisidir?`,
        options: [
          R`$0 \le x \le 2,\quad 2x \le y \le x^2$`,
          R`$0 \le x \le 4,\quad x^2 \le y \le 2x$`,
          R`$0 \le y \le 2,\quad x^2 \le y \le 2x$`,
          R`$0 \le x \le 2,\quad x^2 \le y \le 2x$`
        ],
        correctIndex: 3,
        explanation: R`$x^2 = 2x \implies x(x-2) = 0$ olduğundan kesişimler $x = 0$ ve $x = 2$'dir. Test noktası $x = 1$'de $2x = 2 > 1 = x^2$, yani doğru üstte, parabol alttadır. İlk seçenek sırayı ters çevirir (negatif sonuç verir), ikinci seçenek $y$-değeri olan $4$'ü $x$-sınırı yapar, üçüncü seçenek ise dış sınırı yanlış değişkene yazar.`
      },
      steps: [
        {
          title: '1. Kesişimleri bul ve üst eğriyi belirle',
          math: R`x^2 = 2x \implies x(x - 2) = 0 \implies x = 0,\ x = 2; \qquad x = 1:\ 2x = 2 > 1 = x^2`,
          why: R`Bölgenin $x$-genişliği kesişim noktalarıyla belirlenir. Hangi eğrinin üstte olduğunu aralığın içinden tek bir test noktası söyler.`,
          rule: R`Tip I: $a \le x \le b$, $g_{\text{alt}}(x) \le y \le g_{\text{üst}}(x)$; üst eğri her zaman bir test noktasıyla kontrol edilir.`,
          pitfall: R`Grafiğe bakmadan $y = x^2$'yi üst eğri sanmak $[0,2]$ aralığında yanlıştır; parabol ancak $x > 2$'de doğrunun üstüne çıkar.`
        },
        {
          title: '2. Tip I integralini kur ve iç integrali al',
          math: R`\iint_D xy\,dA = \int_0^2 \int_{x^2}^{2x} xy\,dy\,dx = \int_0^2 x\left[\frac{y^2}{2}\right]_{x^2}^{2x} dx = \int_0^2 \frac{4x^3 - x^5}{2}\,dx`,
          why: R`İç integralde $x$ sabittir; $\int y\,dy = \frac{y^2}{2}$ alınır ve üst sınırdan alt sınır çıkarılır: $\frac{(2x)^2 - (x^2)^2}{2} = \frac{4x^2 - x^4}{2}$, ardından dıştaki $x$ ile çarpılır.`,
          rule: R`İç integralin sınırları dış değişkene bağlı olabilir; dış integralin sınırları **her zaman sabit sayı** olmalıdır.`,
          pitfall: R`$(x^2)^2 = x^4$ yerine $x^3$ yazmak veya dıştaki $x$ çarpanını iç integralden sonra unutmak sonucu bozar.`
        },
        {
          title: '3. Dış integrali hesapla',
          math: R`\frac{1}{2}\int_0^2 \left(4x^3 - x^5\right)dx = \frac{1}{2}\left[x^4 - \frac{x^6}{6}\right]_0^2 = \frac{1}{2}\left(16 - \frac{64}{6}\right) = \frac{1}{2}\cdot\frac{16}{3} = \frac{8}{3}`,
          why: R`Tek değişkenli polinom integrali; $2^6 = 64$ ve $\frac{64}{6} = \frac{32}{3}$ olduğundan $16 - \frac{32}{3} = \frac{16}{3}$ bulunur.`,
          rule: R`Kesirleri ortak paydada toplayıp sadeleştirmeyi son adıma bırak.`
        },
        {
          title: '4. Tip II ile sağlama',
          math: R`0 \le y \le 4,\quad \frac{y}{2} \le x \le \sqrt{y}: \quad \int_0^4 y\left[\frac{x^2}{2}\right]_{y/2}^{\sqrt{y}} dy = \int_0^4 \left(\frac{y^2}{2} - \frac{y^3}{8}\right)dy = \frac{32}{3} - 8 = \frac{8}{3}`,
          why: R`Aynı bölgeyi yatay şeritlerle tararsak sol sınır doğru ($x = \frac{y}{2}$), sağ sınır parabol ($x = \sqrt{y}$) olur. Sonuç birebir aynı çıkar.`,
          rule: R`Tip II'de eğrileri $x = h(y)$ biçimine çevir; **sol** sınır alt, **sağ** sınır üst sınırdır.`,
          pitfall: R`Tip II'ye geçerken $y$'nin üst sınırını $2$ yazmak (kesişimin $x$-değeri) tipik bir karışıklıktır; doğru değer $y = 2 \cdot 2 = 4$'tür.`
        }
      ],
      answerLatex: R`\iint_D xy\,dA = \frac{8}{3}`,
      takeaway: R`Kesişim → test noktası → Tip I kurulum sırasını alışkanlık hâline getir. Vaktin varsa Tip II ile ikinci kez kurmak, sınır hatalarını yakalamanın en güvenli yoludur.`,
      followUpCheck: {
        prompt: R`Aynı $D$ bölgesinin alanı kaçtır?`,
        options: [
          R`$\dfrac{4}{3}$`,
          R`$\dfrac{8}{3}$`,
          R`$\dfrac{2}{3}$`,
          R`$4$`
        ],
        correctIndex: 0,
        explanation: R`Alan $= \iint_D 1\,dA = \int_0^2 (2x - x^2)\,dx = 4 - \frac{8}{3} = \frac{4}{3}$. $\frac{8}{3}$ az önce bulduğumuz $xy$ integralidir; $4$ ise yalnızca doğrunun altındaki üçgenin alanıdır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    {
      id: 'dbl-17',
      moduleId: 'double-integrals',
      order: 17,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 2,
        sectionTitle: 'İntegrasyon sırasını değiştirme'
      },
      relatedSections: [1],
      title: R`Kök İçinde Küp: $\sqrt{y^3 + 1}$ İntegralini Sıra Değiştirerek Açma`,
      difficulty: 'orta',
      estimatedMinutes: 7,
      prerequisiteConcept: R`Sınırlardan bölgeyi çizme, Tip I ↔ Tip II dönüşümü ve $u$-yerine koyma.`,
      conceptSummary: R`$\int \sqrt{y^3+1}\,dy$ elementer bir ilkele sahip değildir. Sırayı değiştirince iç integralden gelen $y^2$ çarpanı tam olarak $u = y^3 + 1$ yerine koymasının ihtiyaç duyduğu türev olur.`,
      prompt: R`İç integrali $\sqrt{y^3 + 1}$ yüzünden elementer olarak alınamayan aşağıdaki integrali, integrasyon sırasını değiştirerek hesaplayınız.`,
      promptLatex: R`\int_0^1 \int_{\sqrt{x}}^{1} \sqrt{y^3 + 1}\,dy\,dx`,
      strategyCheck: {
        prompt: R`Sıra değiştirildiğinde doğru kurulum hangisidir?`,
        options: [
          R`$\int_0^1 \int_0^{y^2} \sqrt{y^3+1}\,dx\,dy$`,
          R`$\int_0^1 \int_{y^2}^{1} \sqrt{y^3+1}\,dx\,dy$`,
          R`$\int_0^1 \int_0^{\sqrt{y}} \sqrt{y^3+1}\,dx\,dy$`,
          R`$\int_0^1 \int_{\sqrt{y}}^{1} \sqrt{y^3+1}\,dx\,dy$`
        ],
        correctIndex: 0,
        explanation: R`Bölge: $0 \le x \le 1$, $\sqrt{x} \le y \le 1$. $y \ge \sqrt{x} \iff x \le y^2$ (çünkü $x, y \ge 0$). Yatay şeritte $x$, $0$'dan $y^2$'ye gider. İkinci seçenek bölgenin tümleyenini alır, üçüncü ve dördüncü seçenekler ise $y = \sqrt{x}$ eğrisini ters çevirmeyi yanlış yapar.`
      },
      steps: [
        {
          title: '1. Sınırlardan bölgeyi oku ve çiz',
          math: R`D = \left\{(x,y) : 0 \le x \le 1,\ \sqrt{x} \le y \le 1\right\}`,
          why: R`Bölge $y = \sqrt{x}$ eğrisinin üstünde, $y = 1$ doğrusunun altında ve $x \ge 0$ tarafında kalır. Köşeleri $(0,0)$, $(0,1)$ ve $(1,1)$'dir.`,
          rule: R`Sıra değiştirmeden önce bölgeyi mutlaka çiz; sınırları kâğıt üzerinde görmeden çevirmeye çalışma.`,
          pitfall: R`Bölgeyi $y = \sqrt{x}$ eğrisinin **altı** sanmak, sonuçta $\int_0^1\int_{y^2}^1$ gibi tümleyen bölgeyi kurmaya yol açar.`
        },
        {
          title: '2. Tip II olarak yeniden yaz',
          math: R`y \ge \sqrt{x} \iff x \le y^2 \implies D = \left\{(x,y) : 0 \le y \le 1,\ 0 \le x \le y^2\right\}`,
          why: R`Yatay bir şerit sol kenarda $y$-ekseninden ($x = 0$) başlar, sağda parabol $x = y^2$'de biter. $y$ ise $0$'dan $1$'e taranır.`,
          rule: R`Eğri $y = f(x)$ biçimindeyse ters çevirip $x = f^{-1}(y)$ yaz ve sol/sağ sınırları belirle.`
        },
        {
          title: R`3. İç integral $y^2$ çarpanını üretir`,
          math: R`\int_0^1 \int_0^{y^2} \sqrt{y^3+1}\,dx\,dy = \int_0^1 y^2\sqrt{y^3+1}\,dy`,
          why: R`İntegrand $x$'e bağlı değildir; bu yüzden iç integral sadece şeridin uzunluğu olan $y^2$ ile çarpar. Bu çarpan, $u = y^3 + 1$ için gereken $du = 3y^2\,dy$ türevinin ta kendisidir.`,
          rule: R`Sıra değiştirmenin amacı çoğu zaman tam olarak bu **eksik türev çarpanını** iç integralden kazanmaktır.`,
          pitfall: R`İç integrali $\int_0^{y^2} dx = y$ gibi yanlış hesaplamak $u$-yerine koymayı bozar.`
        },
        {
          title: R`4. $u = y^3 + 1$ ile bitir`,
          math: R`\int_0^1 y^2\sqrt{y^3+1}\,dy = \frac{1}{3}\int_1^2 \sqrt{u}\,du = \frac{1}{3}\cdot\frac{2}{3}\Bigl[u^{3/2}\Bigr]_1^2 = \frac{2}{9}\left(2\sqrt{2} - 1\right)`,
          why: R`$du = 3y^2\,dy$ olduğundan $y^2\,dy = \frac{du}{3}$; sınırlar $y=0 \to u=1$, $y=1 \to u=2$ olur. $2^{3/2} = 2\sqrt{2}$.`,
          rule: R`Yerine koymada sınırları da yeni değişkene çevir; eski sınırlara geri dönmek zorunda kalmazsın.`,
          pitfall: R`Sınırları değiştirmeyi unutup $u$ için hâlâ $0$ ve $1$ kullanmak $\frac{2}{9}$ gibi yanlış bir sonuç verir.`
        }
      ],
      answerLatex: R`\int_0^1 \int_{\sqrt{x}}^{1} \sqrt{y^3 + 1}\,dy\,dx = \frac{2\left(2\sqrt{2} - 1\right)}{9}`,
      takeaway: R`İç integralde ilkeli olmayan bir fonksiyon gördüğünde sırayı değiştir: diğer değişkene göre integral, eksik türev çarpanını hediye eder.`,
      followUpCheck: {
        prompt: R`Aynı teknikle aşağıdaki integralin değeri nedir?`,
        math: R`\int_0^4 \int_{\sqrt{x}}^{2} \frac{1}{y^3 + 1}\,dy\,dx`,
        options: [
          R`$\ln 3$`,
          R`$\dfrac{1}{3}\ln 3$`,
          R`$\dfrac{1}{3}\ln 2$`,
          R`$\dfrac{2}{3}\ln 3$`
        ],
        correctIndex: 3,
        explanation: R`Bölge: $0 \le y \le 2$, $0 \le x \le y^2$. İntegral $\int_0^2 \frac{y^2}{y^3+1}\,dy = \frac{1}{3}\bigl[\ln(y^3+1)\bigr]_0^2 = \frac{1}{3}\ln 9 = \frac{2}{3}\ln 3$. $\frac{1}{3}\ln 3$ seçeneği $\ln 9 = 2\ln 3$ adımını kaçırır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    {
      id: 'dbl-18',
      moduleId: 'double-integrals',
      order: 18,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 3,
        sectionTitle: 'İki katlı integralle alan, hacim ve ortalama değer'
      },
      relatedSections: [1],
      title: R`Parabolik Silindir Altında Üçgen Tabanlı Hacim ve Ortalama Yükseklik`,
      difficulty: 'orta',
      estimatedMinutes: 7,
      prerequisiteConcept: R`$V = \iint_D f(x,y)\,dA$ hacim yorumu, Tip I bölge ve $f_{\text{ort}} = \frac{1}{A(D)}\iint_D f\,dA$.`,
      conceptSummary: R`Bir 3B cismin hacmini bulmak için önce onun $xy$-düzlemine düşen **gölgesini** (taban bölgesi $D$) bulursun. Bu derste düzlemlerle kesilen bir parabolik silindirin tabanını çıkaracak, hacmi ve ortalama yüksekliği hesaplayacaksın.`,
      prompt: R`Birinci sekizde ($x, y, z \ge 0$), üstten $z = 4 - x^2$ parabolik silindiri, yanlardan $y = 0$ ve $y = x$ düzlemleri, alttan $z = 0$ ile sınırlanan cismin hacmini ve tabanı üzerindeki ortalama yüksekliğini bulunuz.`,
      promptLatex: R`V = \iint_D \left(4 - x^2\right)dA, \qquad 0 \le y \le x, \quad z = 4 - x^2 \ge 0`,
      strategyCheck: {
        prompt: R`Taban bölgesi $D$ hangisidir?`,
        options: [
          R`$0 \le x \le 4,\quad 0 \le y \le x$`,
          R`$-2 \le x \le 2,\quad 0 \le y \le x$`,
          R`$0 \le x \le 2,\quad 0 \le y \le x$`,
          R`$0 \le x \le 2,\quad x \le y \le 2$`
        ],
        correctIndex: 2,
        explanation: R`Tavan $z = 4 - x^2$ ancak $x \le 2$ iken $z \ge 0$'dır; birinci sekiz koşulu $x \ge 0$ verir. $y$, $0$ ile $x$ arasındadır. $x \le 4$ seçeneği $z = 0$ kesişimini yanlış çözer, $[-2,2]$ birinci sekiz koşulunu unutur, son seçenek ise $y = x$ düzleminin diğer tarafını alır.`
      },
      steps: [
        {
          title: R`1. Tavanın tabana değdiği yeri bul: $z = 0$`,
          math: R`4 - x^2 = 0 \implies x = 2 \quad (x \ge 0), \qquad D = \{(x,y) : 0 \le x \le 2,\ 0 \le y \le x\}`,
          why: R`Cisim tavanın $z = 0$'ın üstünde kaldığı yerde vardır. Yan düzlemler $y = 0$ ve $y = x$ ise üçgen biçimli bir taban oluşturur.`,
          rule: R`Taban bölgesi: yan yüzeylerin $xy$-izleri + tavanın $z = 0$ ile kesişimi.`,
          pitfall: R`Birinci sekiz koşulunu atlayıp $-2 \le x \le 0$ tarafını da eklemek ($y$, $x$ ile $0$ arasında) hacmi iki katına çıkarır.`
        },
        {
          title: '2. Hacim integralini kur',
          math: R`V = \int_0^2 \int_0^x \left(4 - x^2\right)dy\,dx = \int_0^2 x\left(4 - x^2\right)dx`,
          why: R`Yükseklik $4 - x^2$ yalnızca $x$'e bağlı olduğundan iç integral sadece şerit uzunluğu $x$ ile çarpar.`,
          rule: R`$V = \iint_D (z_{\text{üst}} - z_{\text{alt}})\,dA$; burada $z_{\text{alt}} = 0$.`
        },
        {
          title: '3. Hacmi hesapla',
          math: R`V = \int_0^2 \left(4x - x^3\right)dx = \left[2x^2 - \frac{x^4}{4}\right]_0^2 = 8 - 4 = 4`,
          why: R`Basit polinom integrali. Sonuç pozitif çıkıyor; hacim için beklenen budur.`,
          rule: R`Hacim negatif çıkarsa üst/alt yüzeyleri ya da sınırları ters yazmışsındır.`,
          pitfall: R`$\int_0^2\int_0^x (4-x^2)\,dy\,dx$ yerine iç integrali $\int_0^2$ diye sabit sınırla almak, üçgen yerine kareyi tarar ve $V = \frac{32}{3}$ verir.`
        },
        {
          title: '4. Ortalama yükseklik',
          math: R`A(D) = \int_0^2 x\,dx = 2, \qquad z_{\text{ort}} = \frac{1}{A(D)}\iint_D \left(4 - x^2\right)dA = \frac{4}{2} = 2`,
          why: R`Ortalama değer, hacmi taban alanına bölmektir: aynı tabana sahip ve aynı hacimli düz bir prizmanın yüksekliği.`,
          rule: R`$f_{\text{ort}} = \frac{1}{A(D)}\iint_D f\,dA$; payda bölgenin **alanıdır**, hacmi değil.`,
          pitfall: R`Ortalama değeri bulurken $\frac{1}{4}$ (en büyük yükseklik) ya da $\frac{1}{2}$ gibi rastgele bir sayıya bölmek; payda her zaman $A(D)$ olmalıdır.`
        }
      ],
      answerLatex: R`V = 4, \qquad z_{\text{ort}} = 2`,
      takeaway: R`Hacim sorusunda üç soru sor: Tavan ne? Taban ne? Gölge ($D$) nerede biter? Ortalama değer için sonucu $D$'nin alanına bölmeyi unutma.`,
      followUpCheck: {
        prompt: R`$f(x,y) = xy$ fonksiyonunun $R = [0,2] \times [0,2]$ karesi üzerindeki ortalama değeri kaçtır?`,
        options: [
          R`$4$`,
          R`$1$`,
          R`$2$`,
          R`$\dfrac{1}{2}$`
        ],
        correctIndex: 1,
        explanation: R`$\iint_R xy\,dA = \left(\int_0^2 x\,dx\right)\left(\int_0^2 y\,dy\right) = 2\cdot 2 = 4$, alan $= 4$, ortalama $= \frac{4}{4} = 1$. $4$ seçeneği alana bölmeyi unutur.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    {
      id: 'dbl-19',
      moduleId: 'double-integrals',
      order: 19,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 4,
        sectionTitle: 'Fonksiyonel determinant (Jakobiyen) kavramı'
      },
      title: R`Ters Jakobiyen Kuralıyla Paralelkenarda Hızlı Hesap`,
      difficulty: 'orta',
      estimatedMinutes: 7,
      prerequisiteConcept: R`$2 \times 2$ determinant, $\frac{\partial(x,y)}{\partial(u,v)} = 1 \big/ \frac{\partial(u,v)}{\partial(x,y)}$ kuralı ve $dA = |J|\,du\,dv$.`,
      conceptSummary: R`Bölge dört doğru ile verildiğinde $u$ ve $v$'yi doğrudan doğru denklemlerinden seçersin. $x$ ve $y$'yi çözmek zorunda değilsin: Jakobiyeni $(u,v)$'nin $(x,y)$'ye göre türevlerinden bulup tersini alman yeter.`,
      prompt: R`$R$, $x - y = 0$, $x - y = 2$, $x + 2y = 0$ ve $x + 2y = 3$ doğrularıyla sınırlanan paralelkenar olmak üzere aşağıdaki integrali uygun bir değişken dönüşümüyle hesaplayınız.`,
      promptLatex: R`\iint_R \left(x + 2y\right)^2\,dA, \qquad 0 \le x - y \le 2, \quad 0 \le x + 2y \le 3`,
      strategyCheck: {
        prompt: R`$u = x - y$, $v = x + 2y$ seçilirse alan elemanı $dA$ neye dönüşür?`,
        options: [
          R`$dA = 3\,du\,dv$`,
          R`$dA = \frac{1}{3}\,du\,dv$`,
          R`$dA = -\frac{1}{3}\,du\,dv$`,
          R`$dA = du\,dv$`
        ],
        correctIndex: 1,
        explanation: R`$\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} 1 & -1 \\ 1 & 2 \end{vmatrix} = 2 + 1 = 3$. Bu yüzden $\frac{\partial(x,y)}{\partial(u,v)} = \frac{1}{3}$ ve $dA = \frac{1}{3}\,du\,dv$. $3$ seçeneği tersini almayı unutur; alan elemanında daima **mutlak değer** kullanıldığı için negatif seçenek de yanlıştır.`
      },
      steps: [
        {
          title: R`1. $u$ ve $v$'yi doğru denklemlerinden seç`,
          math: R`u = x - y,\quad v = x + 2y \implies R' = \{(u,v) : 0 \le u \le 2,\ 0 \le v \le 3\}`,
          why: R`Paralelkenarın karşılıklı kenarları paralel doğru çiftleridir. Her çifti bir yeni değişkene atarsak bölge $uv$-düzleminde dikdörtgene dönüşür.`,
          rule: R`Bölge $a \le \alpha x + \beta y \le b$ türü kuşaklarla veriliyorsa bu ifadeleri doğrudan $u$ ve $v$ yap.`,
          pitfall: R`$u = x - y$ ve $v = x + 2y$ yerine $x$ ve $y$'yi $u, v$ cinsinden çözmeye çalışmak gereksiz cebir yükü getirir ve hata riskini artırır.`
        },
        {
          title: '2. Ters yönde Jakobiyeni hesapla ve tersini al',
          math: R`\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} 1 & -1 \\ 1 & 2 \end{vmatrix} = 3 \implies \left|\frac{\partial(x,y)}{\partial(u,v)}\right| = \frac{1}{3}`,
          why: R`İki dönüşüm birbirinin tersi olduğundan Jakobiyen matrisleri de birbirinin tersidir; determinantları çarpılınca $1$ eder.`,
          rule: R`$\frac{\partial(x,y)}{\partial(u,v)} \cdot \frac{\partial(u,v)}{\partial(x,y)} = 1$; integralde daima $\left|\frac{\partial(x,y)}{\partial(u,v)}\right|$ kullanılır.`,
          pitfall: R`Hesaplanan $3$'ü doğrudan $dA = 3\,du\,dv$ olarak yazmak en sık yapılan Jakobiyen hatasıdır; sonuç $9$ kat büyük çıkar.`
        },
        {
          title: R`3. İntegrali $uv$-dikdörtgeninde yaz ve hesapla`,
          math: R`\iint_R (x+2y)^2\,dA = \int_0^3 \int_0^2 v^2 \cdot \frac{1}{3}\,du\,dv = \frac{1}{3}\cdot 2 \cdot \left[\frac{v^3}{3}\right]_0^3 = \frac{1}{3}\cdot 2 \cdot 9 = 6`,
          why: R`İntegrand yalnızca $v$'ye bağlı, bölge dikdörtgen; $u$ integrali sadece genişlik $2$ ile çarpar.`,
          rule: R`Dönüşümden sonra integrand, sınırlar ve $|J|$ üçlüsünün hepsini yeni değişkenlere çevirmiş olmalısın.`
        },
        {
          title: '4. Alan sağlaması',
          math: R`A(R) = \iint_{R'} \frac{1}{3}\,du\,dv = \frac{1}{3}\cdot 2 \cdot 3 = 2`,
          why: R`Köşeleri bulalım: $(u,v) = (0,0) \to (0,0)$, $(2,0) \to (\frac{4}{3}, -\frac{2}{3})$ ve $(0,3) \to (1,1)$. Bu vektörlerle paralelkenar alanı $\left|\frac{4}{3}\cdot 1 - (-\frac{2}{3})\cdot 1\right| = 2$ çıkar; Jakobiyenle bulunan alanla aynıdır.`,
          rule: R`Doğrusal dönüşümde $|J|$, alanların ölçek oranıdır: $A(R) = |J| \cdot A(R')$.`,
          pitfall: R`$|J| = 3$ alınsaydı alan $18$ çıkardı; köşe noktalarından yapılan basit kontrol bu hatayı hemen ortaya çıkarır.`
        }
      ],
      answerLatex: R`\iint_R \left(x + 2y\right)^2\,dA = 6`,
      takeaway: R`Paralelkenar bölgede $u, v$'yi kenar denklemlerinden seç, $\frac{\partial(u,v)}{\partial(x,y)}$'yi hesapla ve **tersini** al. $x, y$'yi çözmek gerekmez.`,
      followUpCheck: {
        prompt: R`$u = 2x + y$, $v = x - 3y$ dönüşümünde $dA = dx\,dy$ neye eşittir?`,
        options: [
          R`$7\,du\,dv$`,
          R`$-\frac{1}{7}\,du\,dv$`,
          R`$\frac{1}{5}\,du\,dv$`,
          R`$\frac{1}{7}\,du\,dv$`
        ],
        correctIndex: 3,
        explanation: R`$\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} 2 & 1 \\ 1 & -3 \end{vmatrix} = -6 - 1 = -7$. Tersi $-\frac{1}{7}$, mutlak değeri $\frac{1}{7}$; yani $dA = \frac{1}{7}\,du\,dv$. Negatif işaretli seçenek mutlak değeri unutur, $\frac{1}{5}$ ise determinantı $-6 + 1$ diye yanlış hesaplar.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    },

    {
      id: 'dbl-20',
      moduleId: 'double-integrals',
      order: 20,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 2,
        sectionTitle: 'İntegrasyon sırasını değiştirme'
      },
      relatedSections: [1],
      title: R`$\sin(y^3)$ Kilidi: Sıra Değiştirip $x^3$ ile $u$-Yerine Koyma`,
      difficulty: 'zor',
      estimatedMinutes: 9,
      prerequisiteConcept: R`Sıra değiştirme, $\int x^3\,dx = \frac{x^4}{4}$ ve $u = y^3$ yerine koyması.`,
      conceptSummary: R`Bu soruda hem iç integral ($\sin(y^3)$) ilkelsizdir hem de dıştaki $x^3$ çarpanı ilk bakışta işe yaramaz görünür. Sıra değiştirince $x^3$'ün integrali $\frac{y^2}{4}$ üretir ve bu çarpan $u = y^3$ yerine koymasını mümkün kılar.`,
      prompt: R`İç integrali $\sin(y^3)$ içerdiği için doğrudan alınamayan aşağıdaki integrali, bölgeyi çizip integrasyon sırasını değiştirerek hesaplayınız.`,
      promptLatex: R`\int_0^1 \int_{x^2}^{1} x^3 \sin\left(y^3\right)dy\,dx`,
      strategyCheck: {
        prompt: R`Sıra değiştirildiğinde ortaya çıkan $y$-integrali hangisidir?`,
        options: [
          R`$\int_0^1 \frac{y^4}{4}\sin(y^3)\,dy$`,
          R`$\int_0^1 \frac{y}{4}\sin(y^3)\,dy$`,
          R`$\int_0^1 \frac{y^2}{4}\sin(y^3)\,dy$`,
          R`$\int_0^1 \frac{1 - y^2}{4}\sin(y^3)\,dy$`
        ],
        correctIndex: 2,
        explanation: R`Bölge: $0 \le y \le 1$, $0 \le x \le \sqrt{y}$. İç integral $\int_0^{\sqrt{y}} x^3\,dx = \frac{(\sqrt{y})^4}{4} = \frac{y^2}{4}$. $\frac{y^4}{4}$ seçeneği üst sınırı $y$ alır, $\frac{y}{4}$ ise $(\sqrt{y})^4 = y^2$ üssünü yanlış hesaplar. Son seçenek bölgenin tümleyenini tarar.`
      },
      steps: [
        {
          title: '1. Bölgeyi çiz ve Tip II olarak yaz',
          math: R`D = \{0 \le x \le 1,\ x^2 \le y \le 1\} = \{0 \le y \le 1,\ 0 \le x \le \sqrt{y}\}`,
          why: R`Bölge $y = x^2$ parabolünün üstünde, $y = 1$'in altında ve $x \ge 0$ tarafındadır. Yatay bir şerit $x = 0$'dan başlayıp $x = \sqrt{y}$'de biter.`,
          rule: R`$y \ge x^2$ ve $x \ge 0$ ise $x \le \sqrt{y}$; negatif kök birinci bölgede atılır.`,
          pitfall: R`$x$'in alt sınırını $-\sqrt{y}$ almak birinci bölge koşulunu ihlal eder ve tek fonksiyon $x^3$ yüzünden sonucu sıfıra düşürür.`
        },
        {
          title: R`2. İç integral: $\int_0^{\sqrt{y}} x^3\,dx$`,
          math: R`\int_0^1 \sin(y^3)\left(\int_0^{\sqrt{y}} x^3\,dx\right)dy = \int_0^1 \sin(y^3)\cdot\frac{y^2}{4}\,dy`,
          why: R`$\sin(y^3)$ iç integralde sabit olduğundan dışarı çıkar. $\frac{x^4}{4}$ ifadesine $x = \sqrt{y}$ koyunca $\frac{y^2}{4}$ gelir.`,
          rule: R`İç değişkene bağlı olmayan çarpanları iç integralin dışına al.`,
          pitfall: R`$(\sqrt{y})^4$ ifadesini $y^4$ veya $y$ sanmak; doğrusu $(y^{1/2})^4 = y^2$'dir.`
        },
        {
          title: R`3. $u = y^3$ yerine koyması`,
          math: R`u = y^3,\ du = 3y^2\,dy: \quad \frac{1}{4}\int_0^1 y^2\sin(y^3)\,dy = \frac{1}{12}\int_0^1 \sin u\,du = \frac{1}{12}\Bigl[-\cos u\Bigr]_0^1 = \frac{1 - \cos 1}{12}`,
          why: R`$y^2\,dy = \frac{du}{3}$ olduğundan katsayı $\frac{1}{4}\cdot\frac{1}{3} = \frac{1}{12}$ olur. Sınırlar $0 \to 0$, $1 \to 1$ değişmez.`,
          rule: R`$\int_0^1 \sin u\,du = 1 - \cos 1$ (radyan cinsinden).`
        },
        {
          title: '4. Mantık kontrolü',
          math: R`\frac{1 - \cos 1}{12} \approx \frac{1 - 0{,}5403}{12} \approx 0{,}0383 > 0`,
          why: R`Bölgede $x^3 \ge 0$ ve $y^3 \in [0,1]$ olduğundan $\sin(y^3) \ge 0$; sonuç pozitif ve küçük olmalıdır (bölge alanı $\frac{2}{3}$, integrand $\le 1$).`,
          rule: R`Trigonometrik sonuçlarda hesap makinesini radyan modunda kullan.`,
          pitfall: R`$\cos 1$'i derece cinsinden ($\approx 0{,}9998$) almak sonucu neredeyse sıfıra indirir.`
        }
      ],
      answerLatex: R`\int_0^1 \int_{x^2}^{1} x^3 \sin\left(y^3\right)dy\,dx = \frac{1 - \cos 1}{12}`,
      takeaway: R`İç integral ilkelsizse sırayı değiştir ve dış değişkenin polinom çarpanının integralinin, yerine koyma için gereken türevi verip vermediğine bak.`,
      followUpCheck: {
        prompt: R`Aynı fikirle aşağıdaki integralin değeri nedir?`,
        math: R`\int_0^1 \int_{\sqrt[3]{y}}^{1} e^{x^4}\,dx\,dy`,
        options: [
          R`$\dfrac{e - 1}{4}$`,
          R`$e - 1$`,
          R`$\dfrac{e - 1}{3}$`,
          R`$\dfrac{e}{4}$`
        ],
        correctIndex: 0,
        explanation: R`Bölge: $0 \le x \le 1$, $0 \le y \le x^3$. İntegral $\int_0^1 x^3 e^{x^4}\,dx = \frac{1}{4}\bigl[e^{x^4}\bigr]_0^1 = \frac{e - 1}{4}$. $\frac{e}{4}$ seçeneği alt sınırdaki $e^0 = 1$ terimini unutur.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 9. hafta'
    },

    {
      id: 'dbl-21',
      moduleId: 'double-integrals',
      order: 21,
      sectionRef: {
        moduleId: 'double-integrals',
        sectionIndex: 4,
        sectionTitle: 'Fonksiyonel determinant (Jakobiyen) kavramı'
      },
      title: R`Bileşke Dönüşümde Jakobiyen Zincir Kuralı ve İşaretin Anlamı`,
      difficulty: 'zor',
      estimatedMinutes: 10,
      prerequisiteConcept: R`Kısmi türev, $2 \times 2$ determinant ve bileşke fonksiyonlar için zincir kuralı.`,
      conceptSummary: R`Jakobiyenler zincir kuralına uyar: $\frac{\partial(u,v)}{\partial(x,y)} = \frac{\partial(u,v)}{\partial(s,t)} \cdot \frac{\partial(s,t)}{\partial(x,y)}$. Bu derste bir bileşke dönüşümün Jakobiyenini iki yoldan bulacak ve **negatif** işaretin yönelimin ters döndüğü anlamına geldiğini göreceksin.`,
      prompt: R`$u = s^2 - t^2$, $v = st$ ve $s = x + y$, $t = x - y$ olsun. $\frac{\partial(u,v)}{\partial(x,y)}$ Jakobiyenini zincir kuralıyla bulunuz, doğrudan hesapla doğrulayınız ve $(x,y) = (2,1)$ noktasındaki değerini veriniz.`,
      promptLatex: R`u = s^2 - t^2,\quad v = st, \qquad s = x + y,\quad t = x - y \qquad \implies \frac{\partial(u,v)}{\partial(x,y)}\Bigg|_{(2,1)} = \;?`,
      strategyCheck: {
        prompt: R`Zincir kuralı için hangi iki Jakobiyeni çarparsın?`,
        options: [
          R`$\frac{\partial(u,v)}{\partial(s,t)} = 2s^2 + 2t^2$ ve $\frac{\partial(s,t)}{\partial(x,y)} = -2$`,
          R`$\frac{\partial(u,v)}{\partial(s,t)} = 2s^2 - 2t^2$ ve $\frac{\partial(s,t)}{\partial(x,y)} = 2$`,
          R`$\frac{\partial(u,v)}{\partial(s,t)} = 2s^2 + 2t^2$ ve $\frac{\partial(s,t)}{\partial(x,y)} = -\frac{1}{2}$`,
          R`$\frac{\partial(u,v)}{\partial(s,t)} = 4st$ ve $\frac{\partial(s,t)}{\partial(x,y)} = -2$`
        ],
        correctIndex: 0,
        explanation: R`$\begin{vmatrix} 2s & -2t \\ t & s \end{vmatrix} = 2s^2 + 2t^2$ ve $\begin{vmatrix} 1 & 1 \\ 1 & -1 \end{vmatrix} = -1 - 1 = -2$. İkinci seçenek determinantta çapraz terimin işaretini yanlış alır, üçüncüsü gereksiz yere ters Jakobiyen kullanır, dördüncüsü determinant yerine köşegen dışı çarpımı yazar.`
      },
      steps: [
        {
          title: R`1. Dış dönüşümün Jakobiyeni: $(s,t) \to (u,v)$`,
          math: R`\frac{\partial(u,v)}{\partial(s,t)} = \begin{vmatrix} u_s & u_t \\ v_s & v_t \end{vmatrix} = \begin{vmatrix} 2s & -2t \\ t & s \end{vmatrix} = 2s^2 - (-2t)(t) = 2s^2 + 2t^2`,
          why: R`Satırlar fonksiyonlar ($u$, $v$), sütunlar değişkenler ($s$, $t$) olacak biçimde matrisi kur ve $ad - bc$ ile hesapla.`,
          rule: R`$\frac{\partial(u,v)}{\partial(s,t)} = u_s v_t - u_t v_s$.`,
          pitfall: R`$-(-2t)(t)$ teriminde iki eksinin artı verdiğini kaçırıp $2s^2 - 2t^2$ yazmak sık bir işaret hatasıdır.`
        },
        {
          title: R`2. İç dönüşümün Jakobiyeni ve zincir kuralı`,
          math: R`\frac{\partial(s,t)}{\partial(x,y)} = \begin{vmatrix} 1 & 1 \\ 1 & -1 \end{vmatrix} = -2 \implies \frac{\partial(u,v)}{\partial(x,y)} = (2s^2 + 2t^2)(-2) = -4\left(s^2 + t^2\right)`,
          why: R`Jakobiyen matrisleri çarpılır, determinantlar da çarpılır. $s^2 + t^2 = (x+y)^2 + (x-y)^2 = 2(x^2 + y^2)$ olduğundan sonuç $-8(x^2 + y^2)$'dir.`,
          rule: R`Bileşke için $\frac{\partial(u,v)}{\partial(x,y)} = \frac{\partial(u,v)}{\partial(s,t)} \cdot \frac{\partial(s,t)}{\partial(x,y)}$ (determinantların çarpımı).`,
          pitfall: R`Jakobiyenleri toplamak ya da birini ters çevirmek zincir kuralına uymaz; doğru işlem **çarpmadır**.`
        },
        {
          title: '3. Doğrudan hesapla doğrula',
          math: R`u = (x+y)^2 - (x-y)^2 = 4xy,\quad v = x^2 - y^2: \quad \begin{vmatrix} 4y & 4x \\ 2x & -2y \end{vmatrix} = -8y^2 - 8x^2 = -8\left(x^2 + y^2\right)`,
          why: R`$u$ ve $v$'yi önce $x, y$ cinsinden sadeleştirirsek tek bir $2 \times 2$ determinantla aynı sonuca ulaşırız. İki yolun uyuşması zincir kuralını doğrular.`,
          rule: R`Zincir kuralının sonucu, bileşkeyi açıp doğrudan hesaplanan Jakobiyenle **birebir** aynı olmalıdır.`
        },
        {
          title: R`4. $(2,1)$ noktasında değer ve işaretin anlamı`,
          math: R`\frac{\partial(u,v)}{\partial(x,y)}\Bigg|_{(2,1)} = -8\left(4 + 1\right) = -40, \qquad \left|\frac{\partial(u,v)}{\partial(x,y)}\right| = 40`,
          why: R`Negatif işaret, dönüşümün o noktanın yakınında yönelimi tersine çevirdiğini (saat yönü ↔ saat yönünün tersi) gösterir. Alan ölçeği ise mutlak değer olan $40$'tır.`,
          rule: R`Jakobiyenin işareti yönelim, mutlak değeri yerel alan büyütme oranı bilgisini taşır; integralde yalnızca $|J|$ kullanılır.`,
          pitfall: R`Sonuç negatif çıktı diye hesapta hata olduğunu düşünüp işareti atmak; soru Jakobiyenin kendisini sorduğu için $-40$ doğru cevaptır.`
        }
      ],
      answerLatex: R`\frac{\partial(u,v)}{\partial(x,y)} = -8\left(x^2 + y^2\right), \qquad \frac{\partial(u,v)}{\partial(x,y)}\Bigg|_{(2,1)} = -40`,
      takeaway: R`Bileşke dönüşümde Jakobiyenleri çarp; şüphede kalırsan bileşkeyi açıp doğrudan hesapla. İşaret yönelimi, mutlak değer alan ölçeğini söyler.`,
      followUpCheck: {
        prompt: R`Bir noktada $\frac{\partial(u,v)}{\partial(x,y)} = -40$ ise aynı noktada $\frac{\partial(x,y)}{\partial(u,v)}$ kaçtır?`,
        options: [
          R`$\dfrac{1}{40}$`,
          R`$-40$`,
          R`$-\dfrac{1}{40}$`,
          R`$40$`
        ],
        correctIndex: 2,
        explanation: R`Ters dönüşümün Jakobiyeni, ileri Jakobiyenin çarpımsal tersidir ve işareti korur: $\frac{1}{-40} = -\frac{1}{40}$. Mutlak değer ancak integral içinde alan elemanı yazılırken alınır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 10. hafta'
    }
  );
})();
