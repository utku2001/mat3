(() => {
  'use strict';
  const R = String.raw;
  const reg = (window.MAT3_SORU_ILE_OGREN = window.MAT3_SORU_ILE_OGREN || {
    version: 1,
    modules: {},
    items: []
  });

  reg.modules['line-integrals'] = {
    id: 'line-integrals',
    order: 4,
    week: '14–15. hafta · Final',
    title: 'Eğrisel integraller ve Green teoremi',
    shortTitle: 'Eğrisel · Green',
    intro: R`Bir eğri boyunca kütle ($ds$) veya iş ($\mathbf{F}\cdot d\mathbf{r}$) hesaplarken hangi aracı seçeceğini — doğrudan parametrizasyon, potansiyel fonksiyon ya da Green teoremi — 14 aşamalı öğretici soruyla adım adım kavra.`
  };

  reg.items.push(
    {
      id: 'lin-01',
      moduleId: 'line-integrals',
      order: 1,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 0,
        sectionTitle: 'Eğrilerin parametrizasyonu ve skaler eğrisel integral'
      },
      title: 'Skaler eğrisel integral, sürat çarpanı ve yönden bağımsızlık',
      difficulty: 'kolay',
      estimatedMinutes: 6,
      prerequisiteConcept: R`Çemberin parametrik denklemi $(a\cos t, a\sin t)$, vektör normu ve tek değişkenli $u$-dönüşümü.`,
      conceptSummary: R`Skaler eğrisel integral $\int_C f(x,y)\,ds$, eğri $C$ boyunca yükselen $f(x,y)$ yüksekliğindeki bir perdenin alanını (ya da telin kütlesini) ölçer. Bu soruda $ds$ yay uzunluğu elemanının neden $\lVert \mathbf{r}'(t)\rVert\,dt$ sürat çarpanını getirdiğini ve eğrinin yönünü tersine çevirmenin skaler integralde sonucu neden değiştirmediğini göreceksin.`,
      prompt: R`$C$, $x^2 + y^2 = 4$ çemberinin $x \ge 0$ bölgesindeki sağ yarım çemberi olmak üzere, $(0,-2)$ noktasından $(0,2)$ noktasına giden eğri boyunca aşağıdaki skaler eğrisel integrali hesaplayınız.`,
      promptLatex: R`\int_C x y^2 \, ds`,
      strategyCheck: {
        prompt: R`$\mathbf{r}(t) = (2\cos t, 2\sin t)$ parametrizasyonu kullanıldığında, bu skaler eğrisel integraldeki $ds$ elemanı ve sağ yarım çemberi $(0,-2)$'den $(0,2)$'ye tarayan $t$ aralığı hangisidir?`,
        options: [
          R`$ds = dt$ ve $t \in \left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$`,
          R`$ds = 2\,dt$ ve $t \in \left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$`,
          R`$ds = 2\,dt$ ve $t \in [0, \pi]$`,
          R`$ds = 4\,dt$ ve $t \in \left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$`
        ],
        correctIndex: 1,
        explanation: R`Sağ yarım çemberde $x = 2\cos t \ge 0$ olması için $t \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ seçilir; $t = -\frac{\pi}{2}$ noktası $(0,-2)$'yi, $t = \frac{\pi}{2}$ ise $(0,2)$'yi verir. Ayrıca $\mathbf{r}'(t) = (-2\sin t, 2\cos t)$ olduğundan $ds = \lVert \mathbf{r}'(t)\rVert\,dt = \sqrt{4\sin^2 t + 4\cos^2 t}\,dt = 2\,dt$ gelir. En sık tuzaklar $[0,\pi]$ aralığını (üst yarım çember!) seçmek ya da sürat çarpanı $2$'yi unutup $ds = dt$ yazmaktır.`
      },
      steps: [
        {
          title: '1. Eğriyi doğru açı aralığıyla parametrize et',
          math: R`\mathbf{r}(t) = (2\cos t,\, 2\sin t), \qquad -\frac{\pi}{2} \le t \le \frac{\pi}{2}`,
          why: R`Yarıçapı $2$ olan çemberde her nokta $(2\cos t, 2\sin t)$ biçiminde yazılır. $x \ge 0$ koşulu $\cos t \ge 0$ demektir; bu koşul $-\frac{\pi}{2} \le t \le \frac{\pi}{2}$ aralığında tek seferde ve $(0,-2) \to (2,0) \to (0,2)$ sırasıyla taranır.`,
          rule: R`Parametre aralığını seçerken mutlaka uç noktaları ($\mathbf{r}(a), \mathbf{r}(b)$) ve bir ara noktayı (burada $t=0 \Rightarrow (2,0)$) yerine koyarak doğru yarı çemberde olduğunu doğrula.`,
          pitfall: R`Alışkanlıkla $t \in [0,\pi]$ yazmak $y \ge 0$ olan **üst yarım çemberi** verir; üst yarım çemberde $x$ tek fonksiyon gibi davranıp integral sıfıra düşer ve sonucu tamamen bozar.`
        },
        {
          title: '2. Hız vektöründen yay uzunluğu elemanı ds\'yi çıkar',
          math: R`\begin{aligned}
\mathbf{r}'(t) &= (-2\sin t,\, 2\cos t), \\
ds &= \lVert \mathbf{r}'(t)\rVert\,dt = \sqrt{(-2\sin t)^2 + (2\cos t)^2}\,dt = \sqrt{4(\sin^2 t + \cos^2 t)}\,dt = 2\,dt
\end{aligned}`,
          why: R`Parametre $dt$ kadar ilerlediğinde eğri üzerindeki gerçek yol uzunluğu $dt$ değil, anlık süratle çarpılmış $\lVert \mathbf{r}'(t)\rVert\,dt$ kadardır. Yarıçap $2$ olduğu için birim açılık dönüş $2$ birim yay uzunluğu üretir.`,
          rule: R`Skaler eğrisel integralde yay elemanı daima $ds = \sqrt{(x'(t))^2 + (y'(t))^2}\,dt = \lVert \mathbf{r}'(t)\rVert\,dt$ olarak yazılır ve daima pozitiftir.`,
          pitfall: R`$ds$ yerine doğrudan $dt$ yazmak sonucu yarıya indirir ($\frac{16}{3}$); karekökü almayı unutup $ds = 4\,dt$ yazmak ise sonucu iki katına ($\frac{64}{3}$) çıkarır.`
        },
        {
          title: '3. Fonksiyonu eğri üzerine kısıtlayıp tek katlı integrale indirge',
          math: R`\int_C x y^2\,ds = \int_{-\pi/2}^{\pi/2} (2\cos t)(2\sin t)^2 \cdot 2\,dt = 16\int_{-\pi/2}^{\pi/2} \sin^2 t \cos t\,dt`,
          why: R`Eğri üzerindeki noktalar $x = 2\cos t$ ve $y = 2\sin t$ değerlerini aldığı için integrandı $t$ cinsine çevirip $ds = 2\,dt$ çarpanıyla birleştiriyoruz. Böylece 2B eğrisel problem standart bir 1B integrale dönüşür.`,
          rule: R`Skaler eğrisel integralin hesaplama şablonu $\int_C f(x,y)\,ds = \int_a^b f(x(t), y(t))\,\lVert \mathbf{r}'(t)\rVert\,dt$ biçimindedir.`
        },
        {
          title: '4. Değişken dönüşümüyle integrali hesapla',
          math: R`\begin{aligned}
u &= \sin t, \quad du = \cos t\,dt, \quad t = -\frac{\pi}{2} \Rightarrow u = -1, \quad t = \frac{\pi}{2} \Rightarrow u = 1 \\
\int_C x y^2\,ds &= 16\int_{-1}^{1} u^2\,du = 16\left[\frac{u^3}{3}\right]_{-1}^{1} = 16\left(\frac{1}{3} - \left(-\frac{1}{3}\right)\right) = \frac{32}{3}
\end{aligned}`,
          why: R`$\cos t\,dt$ ifadesi $\sin t$'nin tam türevi olduğu için $u = \sin t$ dönüşümü integrali bir adımda polinom integraline çevirir. $u^2$ çift fonksiyon olduğundan $[-1,1]$ üzerinde simetriyle $2\int_0^1 u^2\,du$ olarak da okunabilir.`,
          rule: R`Değişken dönüşümünde sınırları da $u$ cinsine güncelleyince geriye dönüp $t$ yazmaya gerek kalmaz; bu hem hız kazandırır hem işaret hatasını azaltır.`,
          pitfall: R`$u = \sin t$ dönüşümünü yapıp integrali $u$'ya göre alırken sınırları hâlâ $-\frac{\pi}{2}$ ve $\frac{\pi}{2}$ bırakmak ya da $\frac{1}{3} - (-\frac{1}{3})$ çıkarma işleminde iki eksiyi tek eksi sayıp $0$ bulmak klasik işlem hatalarıdır.`
        },
        {
          title: '5. İşaret, perde alanı ve yönden bağımsızlık kontrolü yap',
          math: R`x \ge 0,\ y^2 \ge 0 \implies x y^2 \ge 0 \implies \int_C x y^2\,ds = \int_{-C} x y^2\,ds = \frac{32}{3} > 0`,
          why: R`Sağ yarım çember boyunca $x \ge 0$ ve $y^2 \ge 0$ olduğundan integrand hiç negatif olmaz; bu yüzden pozitif bir değer ($\frac{32}{3} \approx 10{,}67$) bekleriz. Ayrıca $ds$ pozitif yay uzunluğunu ölçtüğü için telin kütlesi (veya perdenin alanı) ölçüm yönünden bağımsızdır.`,
          rule: R`Skaler eğrisel integral **yönden bağımsızdır**: $\int_{-C} f\,ds = \int_C f\,ds$. Negatif olmayan bir $f$ için sonuç $0$ veya negatif çıkıyorsa sınır ya da işaret hatası var demektir.`,
          pitfall: R`Eğri saat yönünde ($(0,2) \to (0,-2)$) gezildiğinde $\int_C f\,ds$ değerinin $-\frac{32}{3}$ olacağını sanmak, skaler $ds$ integralini yönlü vektör integraliyle ($dx, dy, d\mathbf{r}$) karıştırmaktan doğar.`
        }
      ],
      answerLatex: R`\int_C x y^2 \, ds = \frac{32}{3}`,
      takeaway: R`İntegralde $ds$ gördüğün anda aklına **yay uzunluğu sürat çarpanı** $\lVert \mathbf{r}'(t)\rVert\,dt$ ve **yönden bağımsızlık** gelmelidir. Parametre aralığını seçtikten sonra uç noktalar ve integrandın işaretiyle 5 saniyelik hızlı bir tutarlılık kontrolü yapmak neredeyse tüm sınır tuzaklarını yakalar.`,
      followUpCheck: {
        prompt: R`Yukarıdaki sağ yarım çemberde $\int_C xy^2\,ds = \frac{32}{3}$ bulduk; ayrıca birinci bölgedeki $C_1$ çeyrek çemberinde $(2,0)$'dan $(0,2)$'ye gidilirken $\int_{C_1} xy^2\,dx = -4$ olmaktadır. Her iki eğriyi de **ters yönde** (saat yönünde: $-C$ ve $-C_1$) tararsak iki integralin yeni değerleri ne olur?`,
        options: [
          R`$\int_{-C} xy^2\,ds = -\dfrac{32}{3}$ ve $\int_{-C_1} xy^2\,dx = +4$`,
          R`$\int_{-C} xy^2\,ds = \dfrac{32}{3}$ ve $\int_{-C_1} xy^2\,dx = -4$`,
          R`$\int_{-C} xy^2\,ds = \dfrac{32}{3}$ ve $\int_{-C_1} xy^2\,dx = +4$`,
          R`$\int_{-C} xy^2\,ds = -\dfrac{32}{3}$ ve $\int_{-C_1} xy^2\,dx = -4$`
        ],
        correctIndex: 2,
        explanation: R`$ds = \lVert \mathbf{r}'(t)\rVert\,dt > 0$ daima pozitif yay uzunluğunu topladığı için skaler eğrisel integral yönden bağımsızdır: $\int_{-C} xy^2\,ds = +\frac{32}{3}$. Buna karşılık $dx = x'(t)\,dt$ yönlü bir koordinat artışıdır; eğri ters yönde tarandığında $dx$'in işareti ters döner ve $\int_{-C_1} xy^2\,dx = -\int_{C_1} xy^2\,dx = -(-4) = +4$ olur.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14. hafta'
    },

    {
      id: 'lin-02',
      moduleId: 'line-integrals',
      order: 2,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 1,
        sectionTitle: 'Vektör alanları ve vektör eğrisel integrali'
      },
      title: 'Vektör eğrisel integrali ve yola bağımlılık',
      difficulty: 'kolay',
      estimatedMinutes: 7,
      prerequisiteConcept: R`İç çarpım, doğru parçasının parametrizasyonu $\mathbf{r}(t) = (1-t)A + tB$ ve polinom integrali.`,
      conceptSummary: R`Vektör eğrisel integrali $\int_C \mathbf{F}\cdot d\mathbf{r}$, bir kuvvet alanının $C$ yolu boyunca yaptığı işi hesaplar ve skaler integralin aksine $\lVert \mathbf{r}'(t)\rVert$ karekökü içermez. Aynı $(0,0)$ ve $(2,3)$ uç noktalarını birleştiren iki farklı yolda farklı sonuçlar bularak yola bağımlılığı bizzat deneyimleyeceksin.`,
      prompt: R`$\mathbf{F}(x,y) = (y^2, x)$ vektör alanı için $\int_C \mathbf{F}\cdot d\mathbf{r} = \int_C (y^2\,dx + x\,dy)$ integralini önce $(0,0) \to (2,0) \to (2,3)$ kırık çizgisi ($C = C_1 + C_2$) boyunca hesaplayınız; ardından aynı uç noktaları birleştiren doğrudan doğru parçası $C_3: (0,0) \to (2,3)$ üzerindeki değerle karşılaştırınız.`,
      promptLatex: R`\int_C \left(y^2\,dx + x\,dy\right)`,
      strategyCheck: {
        prompt: R`Düşey doğru parçası $C_2: (2,0) \to (2,3)$ boyunca hangi diferansiyel sıfırlanır ve $\int_{C_2} \mathbf{F}\cdot d\mathbf{r}$ hesabında neden $\lVert \mathbf{r}'(t)\rVert$ karekökü yer almaz?`,
        options: [
          R`$x = 2$ sabit olduğundan $dx = 0$ olur; $\mathbf{F}\cdot d\mathbf{r} = \mathbf{F}\cdot \frac{\mathbf{r}'(t)}{\lVert \mathbf{r}'(t)\rVert}\lVert \mathbf{r}'(t)\rVert\,dt = \mathbf{F}\cdot \mathbf{r}'(t)\,dt$ olduğu için $\lVert \mathbf{r}'(t)\rVert$ sadeleşir.`,
          R`$y$ değiştiği için $dy = 0$ olur ve hız faktörü olarak $\lVert \mathbf{r}'(t)\rVert = 3$ ayrıca çarpılır.`,
          R`$x = 2$ sabit olduğundan $dx = 0$ olur, ancak integralin başına birim teğet dönüşümü için $\lVert \mathbf{r}'(t)\rVert = 3$ eklenir.`,
          R`Başlangıç ve bitiş noktaları aynı olduğu için kırık çizgiyi parçalamaya gerek yoktur; doğrudan $C_3$ üzerindeki iş her vektör alanında aynı sonucu verir.`
        ],
        correctIndex: 0,
        explanation: R`Düşey $x = 2$ doğrusunda $x$ değişmediği için $dx = 0$ olur ve sadece $x\,dy = 2\,dy$ terimi kalır. Vektör eğrisel integrali $\int_C (\mathbf{F}\cdot\mathbf{T})\,ds$ tanımından geldiği için birim teğet $\mathbf{T} = \mathbf{r}'/\lVert\mathbf{r}'\rVert$ paydasındaki hız çarpanı $ds = \lVert\mathbf{r}'\rVert\,dt$ ile tam olarak sadeleşir. İki farklı yolun aynı işi vermesi ise yalnızca **konservatif** alanlara özgüdür; genel vektör alanlarında garanti değildir.`
      },
      steps: [
        {
          title: '1. Kırık yolu eksenlere paralel parçalara ayır',
          math: R`C = C_1 + C_2 \implies \int_C \mathbf{F}\cdot d\mathbf{r} = \int_{C_1} (y^2\,dx + x\,dy) + \int_{C_2} (y^2\,dx + x\,dy)`,
          why: R`Kırık çizginin köşesinde türev tanımsız olsa da eğri parçalı düzgündür; vektör integrali parçaların toplamı olarak hesaplanır. Eksenlere paralel parçalarda koordinatlardan biri sabit kalacağından diferansiyel formu yarı yarıya sadeleşir.`,
          rule: R`Parçalı düzgün bir eğri $C = C_1 + C_2 + \dots + C_k$ üzerinde eğrisel integral parçalar üzerindeki integrallerin toplamıdır.`
        },
        {
          title: '2. Yatay parça C1 üzerinde sıfırlanan diferansiyeli kullan',
          math: R`C_1: y = 0 \implies dy = 0, \quad 0 \le x \le 2 \implies \int_{C_1} (y^2\,dx + x\,dy) = \int_0^2 \left(0^2\,dx + x\cdot 0\right) = 0`,
          why: R`$(0,0) \to (2,0)$ yatay parçasında $y$ boyunca hiç hareket olmadığı için hem $y = 0$ hem de $dy = 0$ olur. Kuvvetin hareket yönündeki bileşeni $P = y^2 = 0$ olduğundan bu parça boyunca iş yapılmaz.`,
          rule: R`Yatay doğru parçasında $y = c$ sabitse $dy = 0$, düşey doğru parçasında $x = c$ sabitse $dx = 0$ yazarak doğrudan tek değişkenli integrale geçebilirsin.`,
          pitfall: R`Yatay parçada $y=0$ yerine $x=0$ yazmak ya da $P\,dx + Q\,dy$ formuna fazladan $\sqrt{(x')^2 + (y')^2}$ çarpanı eklemek en yaygın kurulum hatalarıdır.`
        },
        {
          title: '3. Düşey parça C2 üzerinde sabit x değerini yerleştir',
          math: R`C_2: x = 2 \implies dx = 0, \quad 0 \le y \le 3 \implies \int_{C_2} (y^2\,dx + x\,dy) = \int_0^3 2\,dy = \left[2y\right]_0^3 = 6`,
          why: R`$(2,0) \to (2,3)$ parçasında $x = 2$ sabit, $dx = 0$ ve $y$ değeri $0$'dan $3$'e artar. Böylece $y^2\,dx$ terimi silinir, kuvvetin düşey bileşeni $Q = x = 2$ boyunca $3$ birimlik yükselme $2 \cdot 3 = 6$ işini üretir. Toplam kırık yol işi $\int_{C_1+C_2} = 0 + 6 = 6$ olur.`,
          rule: R`Yönlü integralde sınırlar daima **başlangıç noktasından bitiş noktasına** doğru yazılır; küçük sayıdan büyüğe değil, hareket yönüne göre sıralanır.`,
          pitfall: R`Eğer parça $(2,3) \to (2,0)$ yönünde olsaydı sınırlar $\int_3^0 2\,dy = -6$ olacaktı; sınırları otomatik küçükten büyüğe yazmak yön bilgisini yok eder.`
        },
        {
          title: '4. Doğrudan doğru parçasını parametrize edip işi hesapla',
          math: R`\begin{aligned}
C_3:\ \mathbf{r}_3(t) &= (2t,\, 3t), \quad 0 \le t \le 1, \qquad \mathbf{r}_3'(t) = (2,\, 3) \\
\int_{C_3} \mathbf{F}\cdot d\mathbf{r} &= \int_0^1 \left((3t)^2 \cdot 2 + (2t)\cdot 3\right)dt = \int_0^1 (18t^2 + 6t)\,dt = \left[6t^3 + 3t^2\right]_0^1 = 9
\end{aligned}`,
          why: R`$A(0,0)$ ile $B(2,3)$ arasındaki doğru parçası $\mathbf{r}_3(t) = (2t, 3t)$ ile temsil edilir. Burada $dx = 2\,dt$ ve $dy = 3\,dt$ olur; $\mathbf{F}(\mathbf{r}_3(t)) \cdot \mathbf{r}_3'(t)$ iç çarpımı $18t^2 + 6t$ polinomunu verir ve $[0,1]$ integrali $9$ çıkar.`,
          rule: R`İki nokta arasındaki doğru parçası $\mathbf{r}(t) = (1-t)A + tB$ ($0 \le t \le 1$) ile yazılır ve vektör integrali $\int_a^b \mathbf{F}(\mathbf{r}(t))\cdot \mathbf{r}'(t)\,dt$ formülüyle hesaplanır.`,
          pitfall: R`$\mathbf{r}_3'(t) = (2,3)$ bulduktan sonra skaler integral alışkanlığıyla sonucu $\lVert \mathbf{r}_3'(t)\rVert = \sqrt{13}$ ile çarpmak büyük hatadır; $\mathbf{F}\cdot d\mathbf{r}$ zaten hız vektörünün kendisini içerir.`
        },
        {
          title: '5. İki yolun sonucunu karşılaştırıp yola bağımlılığı yorumla',
          math: R`\int_{C_1 + C_2} \mathbf{F}\cdot d\mathbf{r} = 6 \;\ne\; 9 = \int_{C_3} \mathbf{F}\cdot d\mathbf{r}, \qquad \frac{\partial P}{\partial y} = 2y \ne 1 = \frac{\partial Q}{\partial x}`,
          why: R`Her iki yol da $(0,0)$ noktasında başlayıp $(2,3)$ noktasında bitmesine rağmen yapılan işler farklı ($6 \ne 9$) çıktı. Bunun yapısal sebebi $P_y = 2y$ ile $Q_x = 1$ türevlerinin eşit olmaması, yani alanın **konservatif (korunumlu) olmamasıdır**.`,
          rule: R`Aynı uç noktaları birleştiren iki farklı yolda farklı değerler elde edilmesi, vektör alanının **yola bağımlı** (dolayısıyla konservatif değil) olduğunun kesin kanıtıdır.`,
          pitfall: R`"Başlangıç ve bitiş noktası aynıysa eğriyi daha kolay bir doğru parçasıyla değiştirebilirim" varsayımı ancak alan konservatif ($P_y = Q_x$ ve basit bağlantılı bölge) olduğunda geçerlidir.`
        }
      ],
      answerLatex: R`\int_{C_1 + C_2} \mathbf{F}\cdot d\mathbf{r} = 6, \qquad \int_{C_3} \mathbf{F}\cdot d\mathbf{r} = 9 \quad (6 \ne 9)`,
      takeaway: R`Vektör eğrisel integralinde $d\mathbf{r} = (dx, dy) = \mathbf{r}'(t)\,dt$ kullanılır — asla $\lVert \mathbf{r}'(t)\rVert$ karekökü eklenmez. Eksenlere paralel parçalarda sıfırlanan diferansiyellerle hız kazanırken, konservatifliği doğrulamadan asla bir yolu başka bir yolla değiştirme.`,
      followUpCheck: {
        prompt: R`Yukarıdaki $\int_{C_1+C_2} \mathbf{F}\cdot d\mathbf{r} = 6$ ve $\int_{C_3} \mathbf{F}\cdot d\mathbf{r} = 9$ sonuçlarını kullanarak, saat yönünün tersinde kapalı üçgen döngü $\Gamma = C_1 + C_2 + (-C_3)$ (yani $(0,0)\to(2,0)\to(2,3)\to(0,0)$) boyunca $\oint_\Gamma \mathbf{F}\cdot d\mathbf{r}$ değeri nedir ve bu neyi kanıtlar?`,
        options: [
          R`$6 + 9 = 15$; pozitif olduğu için alan konservatiftir.`,
          R`$9 - 6 = 3$; üçgenin alanına eşit olduğu için alan konservatiftir.`,
          R`$0$; kapalı her eğride vektör integrali daima sıfırdır.`,
          R`$6 - 9 = -3 \ne 0$; kapalı bir döngüde iş sıfır çıkmadığı için $\mathbf{F}$ konservatif değildir.`
        ],
        correctIndex: 3,
        explanation: R`Döngüyü kapatırken $C_3$ yolunu ters yönde ($-C_3$: $(2,3)\to(0,0)$) geçtiğimiz için vektör integrali işaret değiştirir: $\int_{-C_3} \mathbf{F}\cdot d\mathbf{r} = -9$. Dolayısıyla $\oint_\Gamma \mathbf{F}\cdot d\mathbf{r} = \int_{C_1+C_2} - \int_{C_3} = 6 - 9 = -3 \ne 0$ olur. Konservatif bir alanda her kapalı döngüdeki iş $0$ olmak zorunda olduğundan, $-3 \ne 0$ çıkması $\mathbf{F}$'nin konservatif olmadığını tek satırda kanıtlar.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14. hafta'
    },

    {
      id: 'lin-03',
      moduleId: 'line-integrals',
      order: 3,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 2,
        sectionTitle: 'Eğrisel integrallerin temel teoremi ve yoldan bağımsızlık'
      },
      relatedSections: [3],
      title: '2B konservatif alan, potansiyel inşası ve temel teorem',
      difficulty: 'orta',
      estimatedMinutes: 9,
      prerequisiteConcept: R`Kısmi türevler, tek değişkene göre kısmi integral alma ve temel trigonometrik/üstel değerler.`,
      conceptSummary: R`Sınavda karmaşık bir $\mathbf{r}(t)$ parametrizasyonu gördüğünde doğrudan yerine koymak yerine ilk refleksin **alan konservatif mi?** diye sormak olmalıdır. Bu soruda $P_y = Q_x$ testini $\mathbb{R}^2$ üzerinde doğrulayıp çift sayma hatası yapmadan potansiyel $f(x,y)$ inşa edecek ve korkutucu eğriyi $f(B) - f(A)$ çıkarma işlemine indireceksin.`,
      prompt: R`$\mathbf{r}(t) = \left(t^3 - t + 1,\; \pi\sin\dfrac{\pi t}{2}\right)$, $0 \le t \le 1$ eğrisi $C$ boyunca aşağıdaki vektör eğrisel integralini hesaplayınız.`,
      promptLatex: R`\int_C \left[\left(e^y + 2xy\right)dx + \left(x e^y + x^2 - \sin y\right)dy\right]`,
      strategyCheck: {
        prompt: R`$\mathbf{r}(t)$ ifadesini doğrudan integrale yazmaktan neden kaçınırız ve potansiyel fonksiyon $f$ ile $f(B) - f(A)$ yöntemini kullanmayı hangi iki koşul meşrulaştırır?`,
        options: [
          R`$\mathbf{r}(0)$ ve $\mathbf{r}(1)$ aynı $x = 1$ apsisine sahip olduğu için, alanın özelliklerine bakmaksızın $dx = 0$ yazıp doğrudan $y$'ye göre integre edebiliriz.`,
          R`Yalnızca $P_x = Q_y$ eşitliğini görmek yeterlidir; tanım bölgesinin delikli olup olmaması sonucu etkilemez.`,
          R`Doğrudan yerine koyma $e^{\pi\sin(\pi t/2)}$ gibi ilkeli olmayan bir ifade üretir; **basit bağlantılı** $\mathbb{R}^2$ üzerinde $P_y = Q_x$ sağlandığı için alan konservatiftir ve integral yalnızca $f(B) - f(A)$ uç noktalarına bağlıdır.`,
          R`Eğri kapalı olmadığı için Green teoremi doğrudan $f(B) - f(A)$ formülünü verir.`
        ],
        correctIndex: 2,
        explanation: R`$\mathbf{r}(t)$'yi doğrudan yerine koyduğunda $e^{\pi\sin(\pi t/2)}$ içeren ve temel fonksiyonlarla integrali alınamayan bir ifade ortaya çıkar. Buna karşılık hem $P, Q$ tüm **basit bağlantılı** $\mathbb{R}^2$ düzleminde $C^1$ hem de $P_y = Q_x$ ise $\mathbf{F} = \nabla f$ konservatiftir ve eğrinin ara kıvrımları önemsizleşir. $P_x = Q_y$ yanlış çapraz türevdir; uç noktaların aynı $x$'te olması ise konservatiflik olmadan yolu değiştirme hakkı vermez.`
      },
      steps: [
        {
          title: '1. Tanım bölgesini ve çapraz türev eşitliğini (Py = Qx) doğrula',
          math: R`\begin{aligned}
P(x,y) &= e^y + 2xy, & Q(x,y) &= x e^y + x^2 - \sin y \\
\frac{\partial P}{\partial y} &= e^y + 2x, & \frac{\partial Q}{\partial x} &= e^y + 2x \implies P_y = Q_x \text{ (tüm } \mathbb{R}^2\text{'de)}
\end{aligned}`,
          why: R`Eğer $\mathbf{F} = (f_x, f_y)$ bir gradyan alanıysa Clairaut teoremi gereği $f_{xy} = f_{yx}$, yani $P_y = Q_x$ olmak zorundadır. Tersine, $P$ ve $Q$ hiçbir deliği olmayan (basit bağlantılı) $\mathbb{R}^2$ üzerinde $C^1$ olduğundan $P_y = Q_x$ koşulu bir potansiyel $f$'nin varlığını garanti eder.`,
          rule: R`2B'de açık ve **basit bağlantılı** bir $D$ bölgesinde $P, Q \in C^1(D)$ ise $\mathbf{F} = (P, Q)$ konservatiftir $\iff \dfrac{\partial P}{\partial y} = \dfrac{\partial Q}{\partial x}$.`,
          pitfall: R`Çapraz türev yerine $P_x = Q_y$ kontrol etmek ya da bölgede $(0,0)$ gibi bir tekillik/delik varken yalnızca $P_y = Q_x$ bakarak konservatiflik ilan etmek çok sık yapılan kavramsal hatalardır.`
        },
        {
          title: '2. Birinci bileşeni x\'e göre integre ederek taslak potansiyeli kur',
          math: R`f(x,y) = \int P(x,y)\,dx = \int \left(e^y + 2xy\right)dx = x e^y + x^2 y + g(y)`,
          why: R`$f_x = P$ eşitliğini $x$'e göre geri sararken $y$ sabit muamelesi görür. Bu nedenle tek değişkenli integraldeki $+C$ sabiti burada $y$'ye bağlı herhangi bir $g(y)$ fonksiyonuna dönüşür.`,
          rule: R`$f_x = P$'yi $x$'e göre integre ettiğinde entegrasyon sabiti yerine mutlaka $+g(y)$ yaz; çünkü $g(y)$'nin $x$'e göre türevi sıfırdır.`,
          pitfall: R`Potansiyeli $\int P\,dx + \int Q\,dy$ şeklinde iki ayrı integralin toplamı olarak yazmak, hem $P$'de hem $Q$'da izi bulunan $x e^y + x^2 y$ terimlerini **iki kez sayar** ve yanlış potansiyel üretir!`
        },
        {
          title: '3. y\'ye göre türev alıp eksik g(y) fonksiyonunu yakala',
          math: R`\begin{aligned}
\frac{\partial f}{\partial y} &= x e^y + x^2 + g'(y) \stackrel{!}{=} Q(x,y) = x e^y + x^2 - \sin y \\
g'(y) &= -\sin y \implies g(y) = \cos y + C \implies f(x,y) = x e^y + x^2 y + \cos y
\end{aligned}`,
          why: R`Taslak potansiyelin $y$'ye göre türevini alıp $Q$ ile eşitlediğimizde $x$ içeren tüm terimler ($x e^y + x^2$) birebir sadeleşir ve geriye yalnızca $y$'ye bağlı $g'(y) = -\sin y$ kalır. ($x$'li bir terim kalsaydı ya alan konservatif değil ya da önceki adımda türev/integral hatası var demekti!)`,
          rule: R`$g'(y)$ denkleminde $x$ değişkeni **tamamen sadeleşmelidir**; potansiyeli bitirdiğinde mutlaka $\nabla f = (P, Q)$ türev kontrolünü yap.`,
          pitfall: R`$-\sin y$'nin ilkelini $-\cos y$ almak (doğrusu $+\cos y$, çünkü $(\cos y)' = -\sin y$) son farkı $e^{\pi} + \pi + 1$ yapar; yani sonuç tam $4$ birim kayar. $f_y = Q$ türev kontrolü bu hatayı anında yakalar.`
        },
        {
          title: '4. Eğrinin yalnızca başlangıç ve bitiş noktalarını çıkar',
          math: R`\begin{aligned}
A &= \mathbf{r}(0) = \left(0^3 - 0 + 1,\; \pi\sin 0\right) = (1,\, 0), \\
B &= \mathbf{r}(1) = \left(1^3 - 1 + 1,\; \pi\sin\frac{\pi}{2}\right) = (1,\, \pi)
\end{aligned}`,
          why: R`Alan konservatif olduğu için eğrinin $t \in (0,1)$ aralığında çizdiği karmaşık rota integralin değerini etkilemez. İhtiyacımız olan tek geometrik bilgi başlangıç noktası $A = \mathbf{r}(0)$ ve bitiş noktası $B = \mathbf{r}(1)$'dir.`,
          rule: R`Konservatif alanda karmaşık $\mathbf{r}(t)$ parametrizasyonu yalnızca $A = \mathbf{r}(a)$ ve $B = \mathbf{r}(b)$ uç noktalarını okumak için kullanılır.`
        },
        {
          title: '5. Eğrisel integrallerin temel teoremiyle f(B) - f(A) farkını hesapla',
          math: R`\begin{aligned}
\int_C \nabla f \cdot d\mathbf{r} &= f(B) - f(A) = f(1, \pi) - f(1, 0) \\
&= \left(1\cdot e^{\pi} + 1^2\cdot \pi + \cos\pi\right) - \left(1\cdot e^0 + 1^2\cdot 0 + \cos 0\right) \\
&= (e^{\pi} + \pi - 1) - (1 + 0 + 1) = e^{\pi} + \pi - 3
\end{aligned}`,
          why: R`Tek değişkenli analizdeki $\int_a^b f'(t)\,dt = f(b)-f(a)$ teoreminin çok değişkenli karşılığı $\int_C \nabla f \cdot d\mathbf{r} = f(B) - f(A)$'dır. Hatta $A(1,0)$ ile $B(1,\pi)$ aynı $x=1$ doğrusunda olduğundan sağlamasını $x=1, dx=0$ üzerinde $\int_0^\pi (e^y + 1 - \sin y)\,dy = e^\pi + \pi - 3$ diyerek anında doğrulayabilirsin.`,
          rule: R`Eğrisel integrallerin temel teoremi: $\mathbf{F} = \nabla f$ ise $\int_C \mathbf{F}\cdot d\mathbf{r} = f(\text{bitiş}) - f(\text{başlangıç})$.`,
          pitfall: R`$f(A) - f(B)$ sırasını ters almak sonucu eksiyle çarpar; ayrıca $e^0 = 1$ ve $\cos 0 = 1$ değerlerini sıfır sanmak $f(1,0) = 2$ terimini kaybetmeye neden olur.`
        }
      ],
      answerLatex: R`\int_C \left[\left(e^y + 2xy\right)dx + \left(x e^y + x^2 - \sin y\right)dy\right] = e^{\pi} + \pi - 3`,
      takeaway: R`Korkutucu bir $\mathbf{r}(t)$ parametrizasyonu neredeyse her zaman "önce konservatiflik testi ($P_y = Q_x$) yap!" sinyalidir. Potansiyeli $g(y)$ yöntemiyle kur, $\nabla f = \mathbf{F}$ ile doğrula ve daima $f(\text{bitiş}) - f(\text{başlangıç})$ farkını al.`,
      followUpCheck: {
        prompt: R`Bu sorudaki alan için iki senaryoyu karşılaştır: (i) Orijinal $\mathbf{F}$ alanı $\mathbb{R}^2$ içindeki herhangi bir kapalı $\Gamma$ döngüsü boyunca integre edilirse değer ne olur? (ii) $P(x,y)$ bileşenine $+y$ ekleyip $\tilde{\mathbf{F}} = (e^y + 2xy + y,\; xe^y + x^2 - \sin y)$ alanını kurarsak ne değişir?`,
        options: [
          R`(i) $\oint_\Gamma \mathbf{F}\cdot d\mathbf{r} = e^{\pi} + \pi - 3$ olur; (ii) $\tilde{\mathbf{F}}$ için yeni potansiyel $\tilde{f} = f + xy$ olur.`,
          R`(i) $\oint_\Gamma \mathbf{F}\cdot d\mathbf{r} = 0$ olur; (ii) $\tilde{P}_y = e^y + 2x + 1 \ne \tilde{Q}_x$ olduğundan $\tilde{\mathbf{F}}$ artık konservatif değildir ve potansiyel fonksiyonu yoktur.`,
          R`(i) $\oint_\Gamma \mathbf{F}\cdot d\mathbf{r} = 0$ olur; (ii) $y$ terimi yalnızca $P$'ye eklendiği için potansiyele $+y^2/2$ eklenerek korunumluluk sürer.`,
          R`(i) $\oint_\Gamma \mathbf{F}\cdot d\mathbf{r}$ değeri $\Gamma$'nın çevrelediği alana eşittir; (ii) $\mathbb{R}^2$ basit bağlantılı olduğundan $\tilde{\mathbf{F}}$ yine konservatif kalır.`
        ],
        correctIndex: 1,
        explanation: R`Kapalı bir döngüde başlangıç ve bitiş noktaları çakıştığı ($A = B$) için konservatif $\mathbf{F}$ alanının integrali $f(A) - f(A) = 0$ olur. $P$'ye yalnızca $+y$ eklediğimizde $\tilde{P}_y = e^y + 2x + 1$ olurken $\tilde{Q}_x = e^y + 2x$ olarak kalır; $\tilde{P}_y \ne \tilde{Q}_x$ olduğu için alanın konservatifliği bozulur ($+y\,dx$ tek başına bir potansiyel türevi değildir, $d(xy) = y\,dx + x\,dy$ için $Q$'ya da $+x$ gerekirdi).`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14. hafta'
    },

    {
      id: 'lin-04',
      moduleId: 'line-integrals',
      order: 4,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 4,
        sectionTitle: 'Green teoremi ve kapalı eğriyle alan hesabı'
      },
      title: 'Green teoremi: korkutucu terimlerin silinmesi ve parabol bölgesi',
      difficulty: 'orta',
      estimatedMinutes: 8,
      prerequisiteConcept: R`Tip I iki katlı integral sınırları kurma ve kısmi türev alma.`,
      conceptSummary: R`Green teoremi, kapalı bir sınır eğrisi üzerindeki dolaşım integralini iç bölgedeki skaler rotasyonel ($Q_x - P_y$) iki katlı integraline çevirir. Bu soruda, doğrudan integrali alınamayan $\arctan x$ ve $-e^{y^2}$ gibi tek değişkenli korkutucu terimlerin çapraz kısmi türevde nasıl anında yok olduğunu ve Green'in 3 ön koşulunun nasıl denetlendiğini öğreneceksin.`,
      prompt: R`$D$, $y = x^2$ parabolü ile $y = x$ doğrusu arasında kalan kapalı bölge ve $C$ bu bölgenin **saat yönünün tersi (pozitif)** yönde taranan sınırı olmak üzere aşağıdaki kapalı eğrisel integrali hesaplayınız.`,
      promptLatex: R`\oint_C \left[\left(y^2 + \arctan x\right)dx + \left(3xy - e^{y^2}\right)dy\right]`,
      strategyCheck: {
        prompt: R`Bu kapalı integralde ilkeli olmayan $-e^{y^2}\,dy$ ve zahmetli $\arctan x\,dx$ terimleri Green teoremi uygulandığında neden tamamen ortadan kalkar?`,
        options: [
          R`$\arctan x$ ve $-e^{y^2}$ tek fonksiyon olduklarından $[0,1]$ aralığındaki integralleri sıfırlanır.`,
          R`Eğri kapalı olduğu için yalnızca $3xy$ terimi korunur, geri kalan tüm terimler otomatik olarak sıfır olur.`,
          R`Green teoreminde $P_x - Q_y$ hesaplandığı için bu terimler sabit sayıya dönüşüp sadeleşir.`,
          R`Green teoremindeki $\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}$ ifadesinde, $P$'nin yalnız $x$'e bağlı terimi ($\arctan x$) $y$'ye göre türevde, $Q$'nun yalnız $y$'ye bağlı terimi ($-e^{y^2}$) ise $x$'e göre türevde sıfırlanır.`
        ],
        correctIndex: 3,
        explanation: R`$P(x,y) = y^2 + \arctan x$ ifadesinin $y$'ye göre kısmi türevinde $\arctan x$ sabit sayılır ve türevi $0$ olur; $Q(x,y) = 3xy - e^{y^2}$ ifadesinin $x$'e göre kısmi türevinde ise $-e^{y^2}$ sabit sayılır ve türevi $0$ olur. Fiziksel olarak tek değişkenli terimler ($\arctan x\,dx$ ve $-e^{y^2}\,dy$) kendi başlarına konservatiftir, dolayısıyla herhangi bir kapalı eğri boyunca net katkıları sıfırdır!`
      },
      steps: [
        {
          title: '1. Green teoreminin üç ön koşulunu denetle',
          math: R`C \text{ basit, kapalı, pozitif yönlü (CCW)}; \qquad P, Q \in C^1(\mathbb{R}^2) \implies \oint_C (P\,dx + Q\,dy) = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dA`,
          why: R`Green teoremi otomatik çalışan bir kısayol değildir; geçerli olması için (1) eğrinin basit ve kapalı olması, (2) bölgenin solda kalacağı pozitif (CCW) yönde gezilmesi ve (3) $P, Q$'nun $D$'yi kapsayan açık bir bölgede sürekli birinci kısmi türevlere ($C^1$) sahip olması gerekir. Burada üç koşul da eksiksiz sağlanır.`,
          rule: R`Green teoremine geçmeden önce 3 maddelik kontrol listesini işaretle: **kapalı mı?**, **pozitif yönlü (CCW) mü?**, **içeride tekillik yok mu ($C^1$)?**`,
          pitfall: R`Eğri açıkken, saat yönündeyken ya da içeride $(0,0)$ gibi bir payda sıfırlanması varken doğrudan $\iint_D (Q_x - P_y)\,dA$ yazmak işaret hatası veya tamamen yanlış değer üretir.`
        },
        {
          title: '2. Skaler rotasyonel (Qx - Py) hesabıyla tek değişkenli tuzakları ele',
          math: R`\begin{aligned}
\frac{\partial Q}{\partial x} &= \frac{\partial}{\partial x}\left(3xy - e^{y^2}\right) = 3y, \\
\frac{\partial P}{\partial y} &= \frac{\partial}{\partial y}\left(y^2 + \arctan x\right) = 2y, \\
\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} &= 3y - 2y = y
\end{aligned}`,
          why: R`Çapraz türevler, kapalı döngüye sıfır katkı yapan konservatif tek değişkenli parçaları ($\arctan x$ ve $-e^{y^2}$) anında temizler. Korkutucu görünen integrand tek bir $y$ harfine indirgenir.`,
          rule: R`Green integrandı daima $Q_x - P_y$ sırasındadır; $P$'deki saf $x$ terimleri ile $Q$'daki saf $y$ terimleri kapalı dolaşıma sıfır katkı yapar.`,
          pitfall: R`Farkı $P_y - Q_x = -y$ biçiminde ters sırayla almak, doğru büyüklüğün ters işaretlisini ($-\frac{1}{15}$) bulmaya neden olur.`
        },
        {
          title: '3. Kesişim noktalarından Tip I bölge sınırlarını kur',
          math: R`x^2 = x \implies x(x-1) = 0 \implies x \in \{0, 1\}, \qquad D = \{(x,y) : 0 \le x \le 1,\; x^2 \le y \le x\}`,
          why: R`$0 < x < 1$ aralığında bir sayının karesi kendisinden küçüktür (örneğin $x = \frac{1}{2}$ için $\frac{1}{4} < \frac{1}{2}$). Bu nedenle bölgenin alt sınırı $y = x^2$ parabolü, üst sınırı ise $y = x$ doğrusudur.`,
          rule: R`İki eğri arasındaki alt-üst sırasını ezberlemek yerine aralığın ortasından bir test noktası (burada $x = \frac{1}{2}$) deneyerek kontrol et.`,
          pitfall: R`$x \in [0,1]$ aralığında $x^2$'yi $x$'ten büyük sanıp sınırları $x \le y \le x^2$ yazmak integralin işaretini ters çevirir.`
        },
        {
          title: '4. İki katlı integrali y ve x sırasıyla değerlendir',
          math: R`\begin{aligned}
\iint_D y\,dA &= \int_0^1 \int_{x^2}^{x} y\,dy\,dx = \int_0^1 \left[\frac{y^2}{2}\right]_{x^2}^{x} dx \\
&= \frac{1}{2}\int_0^1 \left(x^2 - x^4\right)dx = \frac{1}{2}\left[\frac{x^3}{3} - \frac{x^5}{5}\right]_0^1 = \frac{1}{2}\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{1}{15}
\end{aligned}`,
          why: R`İç integral $y$'ye göre $\frac{y^2}{2}$ verir; üst sınırda $x^2$, alt sınırda $(x^2)^2 = x^4$ gelir. Dıştaki tek katlı polinom integrali $\frac{2}{15}$'in yarısı olarak $\frac{1}{15}$ değerini verir.`,
          rule: R`Üst sınırı ve alt sınırı yerine koyarken kuvvet kuralını dikkatle uygula: $(x^2)^2 = x^4$.`
        },
        {
          title: '5. İşaret ve ortalama yükseklik ile tutarlılık kontrolü yap',
          math: R`\text{Alan}(D) = \int_0^1 (x - x^2)\,dx = \frac{1}{6}, \qquad \bar{y} = \frac{\iint_D y\,dA}{\text{Alan}(D)} = \frac{1/15}{1/6} = \frac{2}{5} \in (0,1)`,
          why: R`Bölge tamamen birinci bölgede ($y \ge 0$) kaldığından $\iint_D y\,dA > 0$ olmalıdır. İntegrali bölgenin alanı olan $\frac{1}{6}$'ya böldüğümüzde ağırlık merkezinin yüksekliği $\bar{y} = 0{,}4$ çıkar; bu değer $[0,1]$ kutusunun alt yarısına tam olarak oturur.`,
          rule: R`Pozitif bir skaler rotasyonel ($Q_x - P_y > 0$) üzerinde pozitif yönlü Green integrali mutlaka pozitif çıkmalıdır; negatif sonuç anında yön veya $Q_x - P_y$ sıra alarmıdır.`
        }
      ],
      answerLatex: R`\oint_C \left[\left(y^2 + \arctan x\right)dx + \left(3xy - e^{y^2}\right)dy\right] = \frac{1}{15}`,
      takeaway: R`Kapalı bir eğri üzerinde $e^{y^2}$ ya da $\arctan x$ gibi ilkelsiz tek değişkenli terimler gördüğünde panikleme — bunlar Green teoreminin $Q_x - P_y$ farkında sıfırlanmak üzere yerleştirilmiş işaretçilerdir. Teoremi uygulamadan önce daima **kapalılık, pozitif yön ve $C^1$** kontrolünü yap.`,
      followUpCheck: {
        prompt: R`Aynı $D$ bölgesinin sınırı **saat yönünde (negatif yönde)** taranırsa — yani önce $y = x$ doğrusu boyunca $(0,0)$'dan $(1,1)$'e çıkılıp sonra $y = x^2$ parabolü boyunca $(1,1)$'den $(0,0)$'a dönülürse — integralin değeri ne olur?`,
        options: [
          R`$-\dfrac{1}{15}$`,
          R`$+\dfrac{1}{15}$`,
          R`$0$`,
          R`$-\dfrac{2}{15}$`
        ],
        correctIndex: 0,
        explanation: R`Eğrinin yönü saat yönünün tersinden saat yönüne ($-C$) çevrildiğinde vektör eğrisel integrali işaret değiştirir: $\oint_{-C} (P\,dx + Q\,dy) = -\iint_D (Q_x - P_y)\,dA = -\frac{1}{15}$. Saat yönünde yürürken bölge $D$ yürüyüşçünün sağında kalır, bu da negatif yönelim demektir.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 15. hafta'
    },

    {
      id: 'lin-05',
      moduleId: 'line-integrals',
      order: 5,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 3,
        sectionTitle: 'Konservatif alan testi ve potansiyel fonksiyon bulma'
      },
      relatedSections: [2],
      title: '3B konservatiflik parametresi ve aşamalı potansiyel inşası',
      difficulty: 'orta',
      estimatedMinutes: 10,
      prerequisiteConcept: R`Üç değişkenli kısmi türevler, çarpım kuralı ve 2B potansiyel bulma yöntemi.`,
      conceptSummary: R`Üç boyutta konservatiflik testi tek bir eşitlikten üç eşitliğe ($\operatorname{curl}\mathbf{F} = \mathbf{0}$) çıkar ve potansiyel kurarken entegrasyon sabitleri $g(y,z) \to h(z)$ biçiminde kademeli olarak daralır. Bu soruda eksik parametreyi 3B rotasyonel testiyle belirleyip 3B potansiyeli sistematik biçimde kuracak ve işi tek farkla hesaplayacaksın.`,
      prompt: R`$\mathbf{F}(x,y,z) = \left(y e^{xy} + a z,\; x e^{xy} + 2yz,\; 3x + y^2\right)$ vektör alanının tüm $\mathbb{R}^3$ uzayında konservatif olması için $a$ gerçel sabitini bulunuz; ardından bir potansiyel fonksiyonu $f(x,y,z)$ oluşturup $A(0,1,2)$ noktasından $B(1,0,1)$ noktasına giden herhangi bir düzgün $C$ eğrisi boyunca yapılan $W = \int_C \mathbf{F}\cdot d\mathbf{r}$ işini hesaplayınız.`,
      promptLatex: R`\mathbf{F}(x,y,z) = \left(y e^{xy} + a z,\; x e^{xy} + 2yz,\; 3x + y^2\right), \qquad A(0,1,2) \to B(1,0,1)`,
      strategyCheck: {
        prompt: R`$\mathbb{R}^3$ uzayında $\mathbf{F} = (P, Q, R)$ alanının konservatif olması için kaç tane çapraz kısmi türev eşitliği sağlanmalıdır ve $a$ sabitini hangisi belirler?`,
        options: [
          R`Yalnızca $P_y = Q_x$ tek eşitliği yeterlidir; üçüncü bileşen $R$ potansiyelden otomatik çıkar.`,
          R`$\operatorname{curl}\mathbf{F} = \mathbf{0}$ için **3 eşitlik** ($P_y = Q_x$, $P_z = R_x$, $Q_z = R_y$) kontrol edilmelidir; $a$ katsayısı $P$'de $z$'nin önünde olduğundan $a$'yı $P_z = R_x$ belirler.`,
          R`$\operatorname{div}\mathbf{F} = P_x + Q_y + R_z = 0$ tek skaler koşulu yeterlidir; $a$ bu denklemden çözülür.`,
          R`3 eşitlik ($P_x = Q_y$, $P_z = R_x$, $Q_y = R_z$) gerekir ve $a$'yı $P_x = Q_y$ belirler.`
        ],
        correctIndex: 1,
        explanation: R`3B'de $\mathbf{F} = \nabla f$ olmasının (basit bağlantılı $\mathbb{R}^3$'te) gerek ve yeter koşulu $\operatorname{curl}\mathbf{F} = (R_y - Q_z,\; P_z - R_x,\; Q_x - P_y) = \mathbf{0}$, yani $P_y = Q_x$, $P_z = R_x$ ve $Q_z = R_y$ üçlüsünün tamamının sağlanmasıdır. Burada $a$ terimi $P$'deki $az$ içinde olduğundan $P_z = a$ ile $R_x = 3$ eşitlenerek $a = 3$ bulunur. Diverjansın ($\operatorname{div}\mathbf{F} = 0$) konservatiflikle ilgisi yoktur.`
      },
      steps: [
        {
          title: '1. 3B rotasyonel sıfırlanma koşulundaki üç çapraz türevi yaz',
          math: R`\begin{aligned}
P_y &= \frac{\partial}{\partial y}\left(y e^{xy} + az\right) = e^{xy} + xy e^{xy} = Q_x = \frac{\partial}{\partial x}\left(x e^{xy} + 2yz\right) \quad \checkmark \\
Q_z &= \frac{\partial}{\partial z}\left(x e^{xy} + 2yz\right) = 2y = R_y = \frac{\partial}{\partial y}\left(3x + y^2\right) \quad \checkmark \\
P_z &= a \stackrel{!}{=} R_x = 3 \implies a = 3
\end{aligned}`,
          why: R`Potansiyel $f$'nin karışık ikinci türevleri ($f_{xy}=f_{yx}$, $f_{xz}=f_{zx}$, $f_{yz}=f_{zy}$) eşit olacağından üç bileşen çiftinin tümünü doğrulamalıyız. İlk iki eşitlik özdeş olarak tutar; üçüncü eşitlik $a = 3$ değerini tekil olarak sabitler. Alan $\mathbb{R}^3$'ün tamamında $C^1$ olduğu için bu değer konservatifliği garanti eder.`,
          rule: R`$\mathbb{R}^3$'te $C^1$ bir $\mathbf{F}=(P,Q,R)$ alanı konservatiftir $\iff P_y = Q_x$, $P_z = R_x$ ve $Q_z = R_y$ ($\operatorname{curl}\mathbf{F}=\mathbf{0}$).`,
          pitfall: R`$(y e^{xy})_y$ türevinde çarpım kuralını unutup yalnızca $e^{xy}$ ya da yalnızca $xy e^{xy}$ yazmak ilk eşitliğin tutmadığı yanılgısına düşürür; ayrıca sadece $P_y = Q_x$ bakıp diğer iki eşitliği atlamak 3B'de kritik bir eksiktir.`
        },
        {
          title: '2. x\'e göre integre et ve iki değişkenli g(y,z) fonksiyonu ekle',
          math: R`f(x,y,z) = \int \left(y e^{xy} + 3z\right)dx = e^{xy} + 3xz + g(y,z)`,
          why: R`$x$'e göre kısmi integral alırken hem $y$ hem $z$ sabit tutulur; $\frac{\partial}{\partial x}(e^{xy}) = y e^{xy}$ olduğundan ilk terimin ilkeli doğrudan $e^{xy}$'dir. $x$'e göre türevi sıfır olan en genel ifade tek değişkenli değil, **iki değişkenli** bir $g(y,z)$ fonksiyonudur.`,
          rule: R`3B potansiyel inşasında birinci integralin sabiti daima kalan **iki değişkenin** fonksiyonu ($+g(y,z)$) olmalıdır.`,
          pitfall: R`2B alışkanlığıyla $+g(y)$ yazıp $z$ değişkenini unutmak, bir sonraki adımda $2yz$ terimini $g_y(y)$ içine yerleştiremeyip tıkanmana yol açar.`
        },
        {
          title: '3. y\'ye göre türevle g(y,z)\'yi belirle ve h(z) bırak',
          math: R`\begin{aligned}
f_y &= x e^{xy} + g_y(y,z) \stackrel{!}{=} Q = x e^{xy} + 2yz \\
g_y(y,z) &= 2yz \implies g(y,z) = \int 2yz\,dy = y^2 z + h(z) \\
f(x,y,z) &= e^{xy} + 3xz + y^2 z + h(z)
\end{aligned}`,
          why: R`$f_y = Q$ eşitliğinde $x e^{xy}$ terimleri sadeleşir ve yalnızca $y, z$ içeren $g_y(y,z) = 2yz$ kalır. Bunu $y$'ye göre integre ederken $z$ sabit olduğu için artık yalnızca $z$'ye bağlı bir $+h(z)$ fonksiyonu ekleriz.`,
          rule: R`Her aşamada bir değişkeni elersin: $f(x,y,z) \to g(y,z) \to h(z) \to C$. Eşitlikte elenen değişken ($x$) hâlâ kalıyorsa işlem hatası vardır.`
        },
        {
          title: '4. z\'ye göre türevle h(z)\'yi sabitle ve gradyanı doğrula',
          math: R`\begin{aligned}
f_z &= 3x + y^2 + h'(z) \stackrel{!}{=} R = 3x + y^2 \implies h'(z) = 0 \implies h(z) = C \\
f(x,y,z) &= e^{xy} + 3xz + y^2 z \quad (C = 0 \text{ seçimiyle})
\end{aligned}`,
          why: R`Son bileşen $R$ ile eşleştirme, $h'(z) = 0$ sonucunu verir. İş hesabında sabit $C$ birbirini götüreceğinden $C = 0$ seçebiliriz. Hızlı gradyan testi: $\nabla f = (y e^{xy} + 3z,\; x e^{xy} + 2yz,\; 3x + y^2) = \mathbf{F}$ birebir tutar.`,
          rule: R`$h'(z) = 0$ çıksa bile son bileşen $R$ kontrolünü asla atlama; $R$'deki saf $z$ terimleri yalnızca bu aşamada yakalanır.`,
          pitfall: R`$g(y,z)$ bulunduktan sonra "tüm terimler geldi" diyerek $f_z = R$ adımını atlamak, $R$'de bulunabilecek $+4z$ veya $+\cos z$ gibi saf $z$ terimlerini tamamen kaçırır.`
        },
        {
          title: '5. Temel teoremle iş değerini uç noktalardan hesapla',
          math: R`\begin{aligned}
W = \int_C \mathbf{F}\cdot d\mathbf{r} &= f(1,0,1) - f(0,1,2) \\
&= \left(e^{1\cdot 0} + 3(1)(1) + 0^2(1)\right) - \left(e^{0\cdot 1} + 3(0)(2) + 1^2(2)\right) \\
&= (1 + 3 + 0) - (1 + 0 + 2) = 4 - 3 = 1
\end{aligned}`,
          why: R`3B'de de eğrisel integrallerin temel teoremi geçerlidir: konservatif alanda $A$'dan $B$'ye hangi düzgün eğri seçilirse seçilsin iş $f(B) - f(A)$'ya eşittir. $e^0 = 1$ iki noktada da ortaya çıkıp $4 - 3 = 1$ sonucunu verir.`,
          rule: R`Üç boyutta da $\mathbf{F} = \nabla f$ ise $W = \int_C \mathbf{F}\cdot d\mathbf{r} = f(B) - f(A)$ olup ara yolun biçiminden bağımsızdır.`,
          pitfall: R`$e^{0} = 1$ terimini noktalardan yalnızca birinde yazıp diğerinde unutmak sonucu $\pm 1$ kaydırır; $f(A) - f(B) = -1$ şeklinde uç noktaları ters çıkarmak ise işareti çevirir. İkisi de son adımda puan kaybettiren en sık hatalardır.`
        }
      ],
      answerLatex: R`a = 3, \qquad f(x,y,z) = e^{xy} + 3xz + y^2 z, \qquad W = 1`,
      takeaway: R`3B konservatiflikte **3 çapraz türev** ($P_y=Q_x,\ P_z=R_x,\ Q_z=R_y$) kontrol edilir ve potansiyel daima **kademeli huni** düzeniyle ($g(y,z) \to h(z) \to C$) kurulur. Bitirdiğinde $\nabla f = \mathbf{F}$ türev testiyle 10 saniyede %100 kesinlik kazanırsın.`,
      followUpCheck: {
        prompt: R`$a = 3$ sabit kalıp $P$ ve $Q$ bileşenleri değişmeden, üçüncü bileşene $+4z$ ekleyerek $R_{\text{yeni}}(x,y,z) = 3x + y^2 + 4z$ yaparsak alan konservatif kalır mı ve $f(x,y,z)$ potansiyeline hangi tek terim eklenir?`,
        options: [
          R`Konservatiflik bozulur çünkü $R$'ye yeni terim eklenmiştir.`,
          R`Konservatif kalır ve potansiyele $+4z$ eklenir.`,
          R`Konservatif kalır ve $h'(z) = 4z$ denkleminden potansiyele $+2z^2$ eklenir.`,
          R`Konservatif kalır ama $a$ parametresi $a = 7$ olarak değişmelidir.`
        ],
        correctIndex: 2,
        explanation: R`Eklenen $+4z$ terimi yalnızca $z$'ye bağlı olduğundan $R_x$ ve $R_y$ türevlerini değiştirmez; dolayısıyla $P_z = R_x$ ve $Q_z = R_y$ eşitlikleri bozulmaz ve alan konservatif kalır. Potansiyel inşasının 4. adımında $f_z = 3x + y^2 + h'(z) = 3x + y^2 + 4z \implies h'(z) = 4z$ gelir; bunun integrali $h(z) = 2z^2$ olduğundan yeni potansiyele $+2z^2$ terimi girer.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14–15. hafta'
    },

    {
      id: 'lin-06',
      moduleId: 'line-integrals',
      order: 6,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 4,
        sectionTitle: 'Green teoremi ve kapalı eğriyle alan hesabı'
      },
      title: 'Green teoreminin ters kullanımı: parametrik astroid alanı',
      difficulty: 'zor',
      estimatedMinutes: 11,
      prerequisiteConcept: R`Green teoremi, parametrik türevlerde zincir kuralı ve yarım açı trigonometrik özdeşlikleri.`,
      conceptSummary: R`Green teoremini yalnızca eğrisel integralden iki katlı integrale geçmek için değil, **tersten** — zor bir 2B bölge alanını tek katlı kapalı eğrisel integrale indirgemek için de kullanırız. Bu soruda astroid eğrisinin alanını $A = \frac{1}{2}\oint_C (x\,dy - y\,dx)$ simetrik formülüyle zahmetsizce hesaplayacak ve sonucun geometrik sınırlarla tutarlılığını sınayacaksın.`,
      prompt: R`Aşağıdaki parametrik denklemlerle tanımlanan kapalı astroid eğrisi $C$'nin çevrelediği bölgenin alanını Green teoreminin alan formülüyle hesaplayınız.`,
      promptLatex: R`\mathbf{r}(t) = \left(2\cos^3 t,\; 2\sin^3 t\right), \qquad 0 \le t \le 2\pi`,
      strategyCheck: {
        prompt: R`$\mathbf{r}(t) = (2\cos^3 t, 2\sin^3 t)$ eğrisinde $Q_x - P_y = 1$ elde etmek ve trigonometrik ifadeyi en temiz sadeleştirmek için hangi $(P, Q)$ seçimi en uygundur?`,
        options: [
          R`$P = -\dfrac{y}{2},\; Q = \dfrac{x}{2}$ seçimi ($A = \dfrac{1}{2}\oint_C (x\,dy - y\,dx)$); hem $Q_x - P_y = 1$ verir hem de simetrik yapı $\cos^2 t + \sin^2 t = 1$ özdeşliğini tetikler.`,
          R`$P = \dfrac{y}{2},\; Q = \dfrac{x}{2}$ seçimi ($A = \dfrac{1}{2}\oint_C (x\,dy + y\,dx)$); iki terim toplandığı için sadeleşir.`,
          R`$P = -y,\; Q = x$ seçimi ($A = \oint_C (x\,dy - y\,dx)$); başında $\frac{1}{2}$ olmadan doğrudan $Q_x - P_y = 1$ verir.`,
          R`Kartezyen $y = (2^{2/3} - x^{2/3})^{3/2}$ denkleminden doğrudan $\iint_D dy\,dx$ kurmak daha kısadır.`
        ],
        correctIndex: 0,
        explanation: R`$P = -\frac{y}{2}$ ve $Q = \frac{x}{2}$ seçildiğinde $Q_x - P_y = \frac{1}{2} - (-\frac{1}{2}) = 1$ elde edilir ve $x\,dy - y\,dx$ kombinasyonu $\cos^4 t\sin^2 t + \sin^4 t\cos^2 t$ toplamında $\cos^2 t + \sin^2 t = 1$ sadeleştirmesini tetikler. $P = \frac{y}{2}, Q = \frac{x}{2}$ seçimi $Q_x - P_y = 0$ (tam diferansiyel $d(xy/2)$) verdiği için sonucu daima $0$ yapar; $P = -y, Q = x$ ise $Q_x - P_y = 2$ vererek gerçek alanın **iki katını** hesaplar.`
      },
      steps: [
        {
          title: '1. Parametrizasyonun basit, kapalı ve pozitif yönlü olduğunu doğrula',
          math: R`\mathbf{r}(0) = (2,0) \;\to\; \mathbf{r}\!\left(\frac{\pi}{2}\right) = (0,2) \;\to\; \mathbf{r}(\pi) = (-2,0) \;\to\; \mathbf{r}\!\left(\frac{3\pi}{2}\right) = (0,-2) \;\to\; \mathbf{r}(2\pi) = (2,0)`,
          why: R`Green'in alan formülü eğrinin kapalı, kendisini kesmeyen ve **saat yönünün tersinde (pozitif yönde)** tek tur atmasını şart koşar. Beş köşe noktası sırayla $+x \to +y \to -x \to -y \to +x$ yönünde ilerlediğinden eğri pozitif yönlüdür; dört sivri köşede hız sıfırlansa da eğri parçalı düzgündür.`,
          rule: R`Alan formülünü uygulamadan önce $t = 0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}$ gibi birkaç değerle eğrinin **CCW (pozitif yönlü)** ve **tek tur** attığını doğrula.`,
          pitfall: R`Saat yönünde verilen bir parametrizasyonda yön kontrolünü atlamak integralden negatif alan çıkmasına yol açar; $[0, 4\pi]$ gibi çift tur veren bir aralık ise alanı iki katına çıkarır.`
        },
        {
          title: '2. Green teoremini tersten kur: simetrik alan formülü',
          math: R`P = -\frac{y}{2},\quad Q = \frac{x}{2} \implies Q_x - P_y = \frac{1}{2} - \left(-\frac{1}{2}\right) = 1 \implies A = \iint_D 1\,dA = \frac{1}{2}\oint_C (x\,dy - y\,dx)`,
          why: R`Alan $\iint_D 1\,dA$ demek olduğundan $Q_x - P_y = 1$ veren her $(P, Q)$ çifti işe yarar: $\oint_C x\,dy$, $\oint_C (-y\,dx)$ veya ikisinin ortalaması olan $\frac{1}{2}\oint_C (x\,dy - y\,dx)$. Trigonometrik eğrilerde simetrik formül neredeyse her zaman $\cos^2 t + \sin^2 t = 1$ mucizesini doğurur.`,
          rule: R`Green'in üç eşdeğer alan formülü vardır: $A = \oint_C x\,dy = -\oint_C y\,dx = \dfrac{1}{2}\oint_C (x\,dy - y\,dx)$ (CCW yönünde).`,
          pitfall: R`Başındaki $\frac{1}{2}$ çarpanını unutmak $Q_x - P_y = 2$ yüzünden alanın iki katını ($3\pi$) verir; aradaki eksiyi artı yapıp $x\,dy + y\,dx = d(xy)$ yazmak ise kapalı eğride her zaman $0$ çıkarır!`
        },
        {
          title: '3. dx ve dy diferansiyellerini bulup x dy - y dx ifadesini sadeleştir',
          math: R`\begin{aligned}
x &= 2\cos^3 t \implies dx = -6\cos^2 t \sin t\,dt, \\
y &= 2\sin^3 t \implies dy = 6\sin^2 t \cos t\,dt, \\
x\,dy - y\,dx &= (2\cos^3 t)(6\sin^2 t \cos t\,dt) - (2\sin^3 t)(-6\cos^2 t \sin t\,dt) \\
&= 12\sin^2 t \cos^2 t\left(\cos^2 t + \sin^2 t\right)dt = 12\sin^2 t \cos^2 t\,dt
\end{aligned}`,
          why: R`Eksi ile eksinin çarpımı iki terimi aynı işarette birleştirir ve ortak $12\sin^2 t\cos^2 t$ parantezi alınınca içerde $\cos^2 t + \sin^2 t = 1$ belirir. Eğer yalnızca $\oint_C x\,dy$ seçseydik altıncı dereceden $\cos^4 t \sin^2 t$ ile uğraşmak zorunda kalacaktık.`,
          rule: R`Parametrik eğrilerde $x\,dy - y\,dx$ kurulduktan sonra mutlaka $\cos^2 t + \sin^2 t = 1$ ortak parantezini ara.`,
          pitfall: R`$(\cos^3 t)' = -3\cos^2 t\sin t$ türevindeki eksi işaretini unutmak $x\,dy - y\,dx$ içinde toplama yerine çıkarma ($12\sin^2 t\cos^2 t\cos 2t$) üretir ve integrali yanlışlıkla $0$ çıkarır!`
        },
        {
          title: '4. Yarım açı indirgemesiyle periyodik integrali hesapla',
          math: R`\begin{aligned}
12\sin^2 t \cos^2 t &= 3\left(2\sin t\cos t\right)^2 = 3\sin^2(2t) = \frac{3}{2}\left(1 - \cos 4t\right) \\
A &= \frac{1}{2}\int_0^{2\pi} \frac{3}{2}\left(1 - \cos 4t\right)dt = \frac{3}{4}\left[t - \frac{\sin 4t}{4}\right]_0^{2\pi} = \frac{3}{4}\cdot 2\pi = \frac{3\pi}{2}
\end{aligned}`,
          why: R`$\sin(2t) = 2\sin t\cos t$ ve $\sin^2 u = \frac{1-\cos 2u}{2}$ özdeşlikleri kuvveti iki adımda lineerleştirir. Tam periyot $[0, 2\pi]$ üzerinde $\cos(4t)$'nin integrali sıfır olduğu için sonuç doğrudan sabit terimden gelir.`,
          rule: R`$\sin^2 t \cos^2 t = \dfrac{1}{4}\sin^2(2t) = \dfrac{1 - \cos 4t}{8}$ indirgemesi parametrik alan sorularında en hızlı dönüşümdür.`
        },
        {
          title: '5. Eşkenar dörtgen ve çevrel çemberle geometrik büyüklük testi yap',
          math: R`|x| + |y| = 2\left(|\cos t|^3 + |\sin t|^3\right) \le 2\left(\cos^2 t + \sin^2 t\right) = 2 \implies 0 < \frac{3\pi}{2} \approx 4{,}71 < 8 < 4\pi \approx 12{,}57`,
          why: R`Astroid eğrisi köşeleri $(\pm 2, 0)$ ve $(0, \pm 2)$ olan $8$ alanlı eşkenar dörtgenin (ve $4\pi$ alanlı $r = 2$ çemberinin) içine doğru bükülerek sığar. Bulduğumuz $\frac{3\pi}{2} \approx 4{,}71$ değeri bu üst sınırlardan kesin olarak küçüktür; genel $a$ yarıçaplı astroidin klasik alanı $\frac{3}{8}\pi a^2$ de $a=2$ için $\frac{3\pi}{2}$ verir.`,
          rule: R`Alan sorularının sonunda eğriyi saran basit bir çember veya çokgenin alanıyla kıyas yap; $\frac{1}{2}$ çarpanını unutma gibi 2 katlık hatalar anında yakalanır.`
        }
      ],
      answerLatex: R`A = \frac{3\pi}{2}`,
      takeaway: R`Kartezyen denklemi köklü ve parçalı olan kapalı parametrik eğrilerde alanı bulmanın en temiz yolu Green'i tersten kullanmaktır: $A = \frac{1}{2}\oint_C (x\,dy - y\,dx)$. Yönün pozitif (CCW) olduğunu ve $\frac{1}{2}$ çarpanını koyduğunu doğrulayıp basit bir çevrel şekille büyüklük testi yap.`,
      followUpCheck: {
        prompt: R`Aynı $A = \dfrac{1}{2}\oint_C (x\,dy - y\,dx)$ formülünü $\mathbf{r}(t) = (3\cos t,\; 5\sin t)$, $0 \le t \le 2\pi$ elipsine uyguladığımızda $x\,dy - y\,dx$ ifadesi ve elipsin alanı ne çıkar?`,
        options: [
          R`$x\,dy - y\,dx = 15\,dt$ ve $A = 30\pi$`,
          R`$x\,dy - y\,dx = 15\,dt$ ve $A = 15\pi$`,
          R`$x\,dy - y\,dx = 15\cos(2t)\,dt$ ve $A = 0$`,
          R`$x\,dy - y\,dx = 8\,dt$ ve $A = 8\pi$`
        ],
        correctIndex: 1,
        explanation: R`$x = 3\cos t \Rightarrow dx = -3\sin t\,dt$ ve $y = 5\sin t \Rightarrow dy = 5\cos t\,dt$ olduğundan $x\,dy - y\,dx = (3\cos t)(5\cos t\,dt) - (5\sin t)(-3\sin t\,dt) = 15(\cos^2 t + \sin^2 t)\,dt = 15\,dt$ olur. Baştaki $\frac{1}{2}$ çarpanıyla $A = \frac{1}{2}\int_0^{2\pi} 15\,dt = 15\pi$ elde edilir; bu da bildiğimiz $\pi ab = \pi\cdot 3 \cdot 5 = 15\pi$ elips alanıyla birebir örtüşür.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 15. hafta'
    },

    {
      id: 'lin-07',
      moduleId: 'line-integrals',
      order: 7,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 4,
        sectionTitle: 'Green teoremi ve kapalı eğriyle alan hesabı'
      },
      relatedSections: [1, 3],
      title: 'Açık eğriyi kapatarak Green uygulama ve tekillik sınırı',
      difficulty: 'zor',
      estimatedMinutes: 12,
      prerequisiteConcept: R`Green teoremi, parçalı eğrilerin yönlendirilmesi ve eksen üzerinde doğrudan vektör eğrisel integrali.`,
      conceptSummary: R`Final sınavlarının en güçlü sentezi: eğri **açık**, alan **konservatif değil** ve integrandda **ilkelsiz** bir $e^{y^2}\,dy$ terimi var! Bu soruda eğriyi eksen boyunca kolay bir doğru parçasıyla kapatıp Green teoremini yasal hale getirmeyi, ardından kapatıcı parçanın katkısını çıkarmayı (ve pekiştirme sorusunda tekillikli halka sınırını) öğreneceksin.`,
      prompt: R`$C$, $x^2 + y^2 = 4$ ($y \ge 0$) üst yarım çemberinin $(2,0)$ noktasından $(-2,0)$ noktasına giden **açık** yayı olmak üzere aşağıdaki eğrisel integrali hesaplayınız.`,
      promptLatex: R`\int_C \left[\left(3x^2 - 2y\right)dx + \left(3x + e^{y^2}\right)dy\right]`,
      strategyCheck: {
        prompt: R`$C$ eğrisi kapalı olmadığı, alan konservatif olmadığı ve $e^{y^2}\,dy$ doğrudan parametrizasyona direndiği halde Green teoremini nasıl kullanabiliriz?`,
        options: [
          R`$C$ bir yarım çember olduğu için Green teoremi doğrudan $C$'ye uygulanır ve sonuç $\iint_D (Q_x - P_y)\,dA = 10\pi$ olur.`,
          R`$(2,0)$'dan $(-2,0)$'a giden $C_2$ doğru parçasını ekleyip $\int_C = \oint_\Gamma + \int_{C_2}$ toplamını alırız.`,
          R`$(-2,0)$'dan $(2,0)$'a giden $C_2$ doğru parçasını ekleyerek pozitif yönlü kapalı $\Gamma = C + C_2$ eğrisini kurar, $\oint_\Gamma$'yı Green ile bulur ve $y = 0,\ dy = 0$ olan kolay $\int_{C_2}$ değerini **çıkarırız**.`,
          R`$e^{y^2}$ tek değişkenli olduğu için alan konservatiftir; yalnızca uç noktalar yeterlidir.`
        ],
        correctIndex: 2,
        explanation: R`Green teoremi yalnızca **kapalı** eğrilere uygulanabilir; $C$'ye doğrudan uygulamak kapatıcı $C_2$ parçasının katkısını ($16$) gözden kaçırır. $(-2,0) \to (2,0)$ yönündeki $C_2$ doğru parçası eklendiğinde $\Gamma = C + C_2$ üst yarım diskin pozitif yönlü (CCW) kapalı sınırını oluşturur. $C_2$ boyunca $y = 0, dy = 0$ olduğundan $e^{y^2}\,dy$ sıfırlanır ve $\int_C = \oint_{C+C_2} - \int_{C_2}$ bağıntısı soruyu temizce çözer.`
      },
      steps: [
        {
          title: '1. Doğrudan yöntemin ve yalın Green\'in neden tıkandığını teşhis et',
          math: R`\begin{aligned}
P(x,y) &= 3x^2 - 2y, \qquad Q(x,y) = 3x + e^{y^2} \\
\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} &= 3 - (-2) = 5 \ne 0 \implies \text{konservatif değil}
\end{aligned}`,
          why: R`Önce üç büyük aracımızı tarıyoruz: (1) $Q_x - P_y = 5 \ne 0$ olduğu için potansiyel fonksiyonu yoktur. (2) $C$ üzerinde $y = 2\sin t$ yazarsak $e^{4\sin^2 t}(2\cos t)\,dt$ ifadesi temel ilkele izin vermez. (3) $C$ **açık** bir yay olduğu için Green teoremi tek başına $C$'ye uygulanamaz. Bu üç teşhis bizi **eğriyi kapatma** stratejisine götürür.`,
          rule: R`Açık bir eğride $Q_x - P_y$ çok basit ama $P$ veya $Q$'daki tek değişkenli bir terim integrali tıkıyorsa, eğriyi $dx = 0$ ya da $dy = 0$ olacak bir doğru parçasıyla kapat.`,
          pitfall: R`Sorudaki "açık yay" ifadesini atlayıp doğrudan $\iint_D 5\,dA = 10\pi$ yazmak, final sınavlarında en çok yarım puan götüren klasik Green tuzağıdır.`
        },
        {
          title: '2. Pozitif yönlü kapalı çevre oluşturacak kapatıcı doğru parçasını ekle',
          math: R`C_2: (-2,0) \to (2,0) \quad (y = 0,\ -2 \le x \le 2), \qquad \Gamma = C + C_2 = \partial D \text{ (CCW)}`,
          why: R`$C$ yayı $(2,0)$'dan başlayıp üstten $(-2,0)$'a gidiyor. Kapalı bir döngü oluşturmak için kaldığımız $(-2,0)$ noktasından tekrar başlangıç noktası $(2,0)$'a $x$-ekseni boyunca dönmeliyiz. Bu seçimle üst yarım disk $D = \{x^2 + y^2 \le 4,\ y \ge 0\}$ yürüyüş yönünün solunda kalır, yani $\Gamma = C + C_2$ tam olarak pozitif yönlüdür.`,
          rule: R`Kapatıcı doğru parçası $C_2$ daima $C$'nin **bitiş noktasından başlangıç noktasına** doğru yönlendirilmelidir; böylece $C + C_2$ kesintisiz bir kapalı döngü oluşturur.`,
          pitfall: R`$C_2$'yi $(2,0) \to (-2,0)$ yönünde seçmek iki oku $(-2,0)$'da çarpıştırır ve kapalı bir döngü kurmaz; bu hata kapatıcı integralin işaretini ters çevirir.`
        },
        {
          title: '3. Kapalı C + C2 eğrisine Green teoremini uygula',
          math: R`\oint_{C + C_2} (P\,dx + Q\,dy) = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dA = \iint_D 5\,dA = 5\cdot \text{Alan}(D) = 5\cdot \frac{\pi \cdot 2^2}{2} = 10\pi`,
          why: R`$P$ ve $Q$ tüm $\mathbb{R}^2$'de $C^1$, $\Gamma = C + C_2$ basit, kapalı ve pozitif yönlü olduğu için artık Green teoreminin tüm hipotezleri geçerlidir. $Q_x - P_y = 5$ sabit çıktığından iki katlı integrali kurmaya bile gerek kalmadan $5 \times \text{Alan}(D)$ çarpımıyla $10\pi$ bulunur.`,
          rule: R`$Q_x - P_y = k$ sabit çıkarsa $\iint_D k\,dA = k \cdot \text{Alan}(D)$ formülüyle geometrik alandan doğrudan sonuca geç.`
        },
        {
          title: '4. Kapatıcı C2 parçası üzerindeki integrali ayrıca hesapla',
          math: R`\int_{C_2} \left[\left(3x^2 - 2y\right)dx + \left(3x + e^{y^2}\right)dy\right] = \int_{-2}^{2} 3x^2\,dx = \left[x^3\right]_{-2}^{2} = 8 - (-8) = 16`,
          why: R`$C_2$ parçası $x$-ekseni ($y = 0$) üzerinde yattığı için hem $y = 0$ hem de $dy = 0$ olur. İlkelsiz $e^{y^2}\,dy$ terimi bu doğru üzerinde anında yok olur ve geriye yalnızca kolay $\int_{-2}^2 3x^2\,dx = 16$ kalır.`,
          rule: R`Kapatıcı doğru parçasını mümkünse korkutucu terimin diferansiyelini sıfırlayan eksen ($dy = 0$ veya $dx = 0$) üzerine yerleştir.`
        },
        {
          title: '5. Kapatıcı katkıyı çıkararak açık C eğrisinin değerini bul',
          math: R`\oint_{C + C_2} = \int_C + \int_{C_2} \implies \int_C = \oint_{C + C_2} - \int_{C_2} = 10\pi - 16`,
          why: R`Toplamsallık gereği kapalı döngü üzerindeki integral, asıl istediğimiz açık $C$ integrali ile sonradan eklediğimiz $C_2$ integralinin toplamıdır. Dolayısıyla $\int_C$'yi yalnız bırakmak için $\int_{C_2} = 16$ değerini $10\pi$'den **çıkarırız**.`,
          rule: R`Açık eğri kapatma formülü: $\int_C = \oint_{C + C_2} - \int_{C_2}$ (Green sonucu eksi kapatıcı parça).`,
          pitfall: R`Kapatıcı parça $C_2$'nin değerini çıkarmak yerine eklemek ($10\pi + 16$) ya da $C_2$'nin sınırlarını $2$'den $-2$'ye ters yazmak işaret hatasına yol açar.`
        }
      ],
      answerLatex: R`\int_C \left[\left(3x^2 - 2y\right)dx + \left(3x + e^{y^2}\right)dy\right] = 10\pi - 16`,
      takeaway: R`Eğri açık olsa bile $Q_x - P_y$ basit ve bir terim ilkelsizse, eğriyi eksen üstünde bir $C_2$ parçasıyla kapatıp $\int_C = \oint_{C+C_2} - \int_{C_2}$ yazmak en güçlü final stratejisidir. Unutma: Green teoremi hem **kapalılık** hem de bölgenin içinde **tekillik olmaması ($C^1$)** şartlarına dayanır.`,
      followUpCheck: {
        prompt: R`Green teoreminin diğer kritik ön koşulunu (iç bölgede $C^1$ olma) test edelim: $\oint_{x^2+y^2=4} \dfrac{-y\,dx + x\,dy}{x^2+y^2}$ (CCW) integralinde $(0,0)$ dışındaki her noktada $Q_x - P_y = 0$ olmasına rağmen, neden doğrudan Green teoremiyle sonucun $0$ olduğunu **söyleyemeyiz** ve gerçek değer nedir?`,
        options: [
          R`Çember yarıçapı $2$ olduğu için Green teoremi yalnızca birim çemberde geçerlidir; gerçek değer $4\pi$'dir.`,
          R`Çember saat yönünün tersinde olduğu için sonuç eksi işaretli çıkar; gerçek değer $-2\pi$'dir.`,
          R`$Q_x - P_y = 0$ olduğundan alan $\mathbb{R}^2 \setminus \{(0,0)\}$ üzerinde konservatiftir ve kapalı integral kesinlikle $0$'dır.`,
          R`$(0,0)$ tekilliği $x^2+y^2 \le 4$ diskinin içinde kaldığı için $C^1$ hipotezi bozulur; delikli halka bölgesinde genişletilmiş Green teoremi integrali $(0,0)$ etrafındaki küçük bir çembere taşır ve değer $2\pi$ çıkar.`
        ],
        correctIndex: 3,
        explanation: R`Payda $x^2 + y^2$, diskin tam merkezindeki $(0,0)$ noktasında sıfırlanır; dolayısıyla $P$ ve $Q$ iç bölgede $C^1$ değildir ve standart Green teoremi diskin tamamına uygulanamaz. Bunun yerine $(0,0)$'ı küçük bir $x^2+y^2 = \varepsilon^2$ çemberiyle oyduğumuzda, geriye kalan halka bölgesinde $Q_x - P_y = 0$ geçerlidir; genişletilmiş Green teoremi büyük çemberdeki integrali küçük çemberdeki integrale eşitler ve $x = \varepsilon\cos t, y = \varepsilon\sin t$ ile $\int_0^{2\pi} 1\,dt = 2\pi \ne 0$ bulunur.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 15. hafta'
    },

    {
      id: 'lin-08',
      moduleId: 'line-integrals',
      order: 8,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 0,
        sectionTitle: 'Eğrilerin parametrizasyonu ve skaler eğrisel integral'
      },
      title: R`Parçalı telin kütlesi ve ağırlık merkezi ($ds$ yay elemanı)`,
      difficulty: 'kolay',
      estimatedMinutes: 8,
      prerequisiteConcept: R`Doğru parçasının parametrizasyonu, yay uzunluğu elemanı $ds = \lVert\mathbf{r}'(t)\rVert\,dt$ ve tek değişkenli polinom integrali.`,
      conceptSummary: R`Bükük veya parçalı bir telin toplam kütlesi ve ağırlık merkezi, her parça üzerinde ayrı ayrı hesaplanan skaler eğrisel integrallerin ($ds$) toplamıyla bulunur. Bu soruda eğik parçadaki $ds = 5\,dt$ sürat çarpanı ile yatay parçadaki $ds = dt$ farkını görecek, kütlelerin ağırlıklı ortalamasının neden telin **dışında** bir noktaya düşebileceğini kavrayacaksın.`,
      prompt: R`İnce bir tel, $(0,0)$ noktasından $(3,4)$ noktasına giden $C_1$ doğru parçası ile $(3,4)$ noktasından $(8,4)$ noktasına giden $C_2$ doğru parçasının birleşimi ($C = C_1 + C_2$) biçimindedir. Telin çizgisel yoğunluğu $\delta(x,y) = y$ olmak üzere, telin toplam kütlesi $m$ ile ağırlık merkezi $(\bar{x}, \bar{y})$'yi bulunuz.`,
      promptLatex: R`m = \int_C y\,ds, \qquad \bar{x} = \frac{1}{m}\int_C x\,y\,ds, \qquad \bar{y} = \frac{1}{m}\int_C y^2\,ds`,
      strategyCheck: {
        prompt: R`$C_1: \mathbf{r}_1(t) = (3t, 4t)$ ($0 \le t \le 1$) ve $C_2: \mathbf{r}_2(t) = (t, 4)$ ($3 \le t \le 8$) parametrizasyonlarında neden $C_1$ üzerinde $ds = 5\,dt$ iken $C_2$ üzerinde $ds = dt$ olur ve telin ağırlık merkezi için neden iki parçanın orta noktalarının basit ortalamasını alamayız?`,
        options: [
          R`$C_1$ parçasında $ds = dt$ yeterlidir; ağırlık merkezi iki parçanın uzunlukları eşit ($5 = 5$) olduğu için geometrik orta noktaların basit ortalamasına eşittir.`,
          R`$C_1$ eğik olduğundan $ds = (3+4)\,dt = 7\,dt$ alınır ve her parçanın kütle merkezi kendi kütlesine bölünmeden toplanır.`,
          R`Her iki parçada da $ds$ yerine $dx$ yazılabilir; ağırlık merkezi telin kıvrıldığı $(3,4)$ köşesi olmak zorundadır.`,
          R`$\lVert\mathbf{r}_1'(t)\rVert = \sqrt{3^2+4^2} = 5$ iken $\lVert\mathbf{r}_2'(t)\rVert = \sqrt{1^2+0^2} = 1$'dir; ayrıca $\delta(x,y)=y$ yoğunluğu $C_2$'de $C_1$'in iki katı kütle ($20$ karşılık $10$) ürettiği için basit ortalama yerine kütle ağırlıklı ortalama ($M_y/m, M_x/m$) gerekir.`
        ],
        correctIndex: 3,
        explanation: R`Eğik parça $C_1$'de parametre $[0,1]$ aralığında $1$ birim ilerlerken tel üzerinde $3$-$4$-$5$ üçgeninden $5$ birim yol alınır, yani $ds = 5\,dt$. Yatay parça $C_2$'de ise $t = x \in [3,8]$ doğrudan uzunluğu ölçer ve $ds = dt$ olur. İki parçanın uzunlukları eşit ($5$) olsa da yoğunluk $\delta = y$ olduğu için $C_2$ boyunca $y=4$ sabittir ($m_2=20$), $C_1$'de ise $y$ değeri $0$'dan $4$'e çıkar ($m_1=10$); dolayısıyla ağır olan $C_2$ kütle merkezini kendine daha çok çeker.`
      },
      steps: [
        {
          title: R`1. Parçalı telin her iki kolu için parametrizasyonu ve $ds$ elemanını yaz`,
          math: R`\begin{aligned}
C_1:\ \mathbf{r}_1(t) &= (3t,\, 4t),\quad 0 \le t \le 1, & \mathbf{r}_1'(t) &= (3,\,4) \implies ds = \sqrt{3^2+4^2}\,dt = 5\,dt \\
C_2:\ \mathbf{r}_2(t) &= (t,\, 4),\quad 3 \le t \le 8, & \mathbf{r}_2'(t) &= (1,\,0) \implies ds = \sqrt{1^2+0^2}\,dt = dt
\end{aligned}`,
          why: R`Skaler eğrisel integralde $ds$ gerçek fiziksel uzunluk elemanını temsil eder. $C_1$'i $[0,1]$ aralığına sıkıştırdığımız için sürat çarpanı $5$ gelir; $C_2$'yi $x$-koordinatının kendisiyle parametrize ettiğimiz için sürat $1$ olur ve $ds = dt$ çıkar.`,
          rule: R`Parçalı düzgün telde her doğru parçası ayrı parametrize edilir ve her parçanın kendi sürat çarpanı $ds = \lVert\mathbf{r}_k'(t)\rVert\,dt$ mutlaka ayrı hesaplanır.`,
          pitfall: R`$C_1$ üzerinde sürat çarpanı $5$'i unutup $ds = dt$ yazmak $m_1$ kütlesini $10$ yerine $2$'ye düşürür ve toplam kütleyi $30$ yerine $22$ çıkarır.`
        },
        {
          title: R`2. İki parçanın kütlelerini hesaplayıp toplam kütleyi ($m$) bul`,
          math: R`\begin{aligned}
m_1 &= \int_{C_1} y\,ds = \int_0^1 (4t)\cdot 5\,dt = \int_0^1 20t\,dt = \left[10t^2\right]_0^1 = 10 \\
m_2 &= \int_{C_2} y\,ds = \int_3^8 4\cdot 1\,dt = 4(8-3) = 20 \\
m &= m_1 + m_2 = 10 + 20 = 30
\end{aligned}`,
          why: R`Toplamsallık özelliğiyle telin toplam kütlesi parçaların kütlelerinin toplamıdır. $C_1$ ve $C_2$'nin ikisi de $5$ birim uzunluğunda olmasına karşın $C_1$'de ortalama yoğunluk $\frac{0+4}{2}=2$ ($m_1 = 2\cdot 5 = 10$), $C_2$'de ise sabit yoğunluk $4$ ($m_2 = 4\cdot 5 = 20$) olduğu anında kontrol edilebilir.`,
          rule: R`Parçalı telin toplam kütlesi $m = \int_{C_1} \delta\,ds + \int_{C_2} \delta\,ds$ olarak toplanır; doğrusal yoğunluklu bir doğru parçasında $m_k = \delta_{\text{ort}}\cdot L_k$ hızlı bir sağlamadır.`,
          pitfall: R`İki parçanın uzunlukları eşit ($L_1 = L_2 = 5$) diye kütlelerinin de eşit olacağını varsaymak yoğunluk fonksiyonu $\delta(x,y) = y$'yi göz ardı eder.`
        },
        {
          title: R`3. Koordinat eksenlerine göre birinci momentleri ($M_y$ ve $M_x$) hesapla`,
          math: R`\begin{aligned}
M_y &= \int_{C_1} xy\,ds + \int_{C_2} xy\,ds = \int_0^1 (3t)(4t)\cdot 5\,dt + \int_3^8 t\cdot 4\,dt = \left[20t^3\right]_0^1 + \left[2t^2\right]_3^8 = 20 + 110 = 130 \\
M_x &= \int_{C_1} y^2\,ds + \int_{C_2} y^2\,ds = \int_0^1 (4t)^2\cdot 5\,dt + \int_3^8 4^2\,dt = \left[\frac{80}{3}t^3\right]_0^1 + 16\cdot 5 = \frac{80}{3} + 80 = \frac{320}{3}
\end{aligned}`,
          why: R`$y$-eksenine olan dik uzaklık $x$ olduğu için $\bar{x}$ hesabını $M_y = \int_C x\delta\,ds$ momenti belirler; $x$-eksenine olan dik uzaklık $y$ olduğu için $\bar{y}$ hesabını $M_x = \int_C y\delta\,ds$ momenti belirler. $C_2$ üzerinde $[2t^2]_3^8 = 2(64-9) = 110$ elde edilir.`,
          rule: R`Moment–koordinat eşleşmesini asla karıştırma: $\bar{x} = \dfrac{M_y}{m} = \dfrac{1}{m}\int_C x\delta\,ds$ ve $\bar{y} = \dfrac{M_x}{m} = \dfrac{1}{m}\int_C y\delta\,ds$.`,
          pitfall: R`$M_x$ ile $M_y$'yi ters eşleştirip $\bar{y} = \frac{130}{30} = \frac{13}{3} \approx 4{,}33$ bulmak, telin en yüksek noktası olan $y = 4$'ü aştığı için anında fiziksel çelişki alarmı verir!`
        },
        {
          title: R`4. Ağırlık merkezini ($\bar{x}, \bar{y}$) momentlerin kütleye oranından bul`,
          math: R`\bar{x} = \frac{M_y}{m} = \frac{130}{30} = \frac{13}{3}, \qquad \bar{y} = \frac{M_x}{m} = \frac{320/3}{30} = \frac{32}{9} \implies (\bar{x}, \bar{y}) = \left(\frac{13}{3},\; \frac{32}{9}\right)`,
          why: R`Her bir moment toplam kütleye bölündüğünde iki parçanın kendi kütle merkezlerinin ($C_1$ için $(2, \frac{8}{3})$, $C_2$ için $(\frac{11}{2}, 4)$) kütle oranlarıyla ($10 : 20 = 1 : 2$) ağırlıklandırılmış ortalaması elde edilir: $\frac{1\cdot 2 + 2\cdot (11/2)}{3} = \frac{13}{3}$ ve $\frac{1\cdot (8/3) + 2\cdot 4}{3} = \frac{32}{9}$.`,
          rule: R`Birleşik cisimlerde ağırlık merkezi, parça kütle merkezlerinin **kütle ağırlıklı** ortalamasıdır: $\bar{x} = \dfrac{m_1 \bar{x}_1 + m_2 \bar{x}_2}{m_1 + m_2}$.`,
          pitfall: R`Parça ağırlık merkezlerinin ağırlıksız basit ortalamasını almak $\left(\frac{15}{4}, \frac{10}{3}\right)$ sonucunu verir; bu, kütlesi iki kat fazla olan $C_2$'yi $C_1$ ile eşit ağırlıkta sayma hatasıdır.`
        },
        {
          title: R`5. Ağırlık merkezinin telin dışında konumlanışını geometrik olarak doğrula`,
          math: R`0 < \bar{x} = \frac{13}{3} \approx 4{,}33 < 8, \qquad 0 < \bar{y} = \frac{32}{9} \approx 3{,}56 < 4`,
          why: R`Telin tamamı $0 \le x \le 8$ ve $0 \le y \le 4$ kutusunun içindedir; $(\bar{x}, \bar{y}) \approx (4{,}33;\, 3{,}56)$ bu kutunun içine tam oturur. Üstelik $x > 3$ bölgesinde tel $y = 4$ yüksekliğindeyken $\bar{y} = \frac{32}{9} < 4$ olduğundan ağırlık merkezi bükümün iç boşluğunda, **telin üzerinde olmayan** bir noktada asılı durur — bu, içbükey bükülü tüm tellerde beklenen doğal fiziksel durumdur.`,
          rule: R`Kütle merkezi daima telin en küçük dışbükey örtüsü içinde yer alır, ancak bükülmüş bir telin **üzerinde olmak zorunda değildir**.`
        }
      ],
      answerLatex: R`m = 30, \qquad (\bar{x}, \bar{y}) = \left(\frac{13}{3},\; \frac{32}{9}\right)`,
      takeaway: R`Parçalı telin kütle ve ağırlık merkezi hesabında her parçanın kendi $ds = \lVert\mathbf{r}'(t)\rVert\,dt$ çarpanını eksiksiz yaz ve momentleri toplam kütleye böl. Sonuçta $(\bar{x}, \bar{y})$ değerlerinin telin $x$ ve $y$ sınır kutusunun dışına taşmadığını 3 saniyede denetle.`,
      followUpCheck: {
        prompt: R`Homojen ($\delta(x,y) = 1$) bir tel, $x^2 + y^2 = 4$ ($y \ge 0$) üst yarım çemberi ile bunu kapatan $x$-ekseni üzerindeki $[-2, 2]$ çap parçasının birleşiminden oluşuyor. Bu kapalı D-biçimli telin toplam kütlesi $m$ ve ağırlık merkezi $(\bar{x}, \bar{y})$ nedir?`,
        options: [
          R`$m = 2\pi + 4$ ve $(\bar{x}, \bar{y}) = \left(0,\; \dfrac{4}{\pi + 2}\right)$`,
          R`$m = 2\pi + 4$ ve $(\bar{x}, \bar{y}) = \left(0,\; \dfrac{4}{\pi}\right)$`,
          R`$m = 2\pi$ ve $(\bar{x}, \bar{y}) = \left(0,\; \dfrac{4}{\pi}\right)$`,
          R`$m = 4\pi + 4$ ve $(\bar{x}, \bar{y}) = \left(0,\; \dfrac{2}{\pi + 1}\right)$`
        ],
        correctIndex: 0,
        explanation: R`Yarım çember yayında $\mathbf{r}(t) = (2\cos t, 2\sin t)$ ($0 \le t \le \pi$) için $ds = 2\,dt$ olduğundan yayın kütlesi $m_{\text{yay}} = \int_0^\pi 2\,dt = 2\pi$ ve momenti $M_{x,\text{yay}} = \int_0^\pi (2\sin t)\cdot 2\,dt = 8$'dir. $y=0$ üzerindeki $[-2,2]$ çap parçasının kütlesi $m_{\text{çap}} = 4$, ancak $y=0$ olduğundan momenti $M_{x,\text{çap}} = 0$'dır. Dolayısıyla toplam kütle $m = 2\pi + 4$, $y$-ekseni simetrisinden $\bar{x} = 0$ ve $\bar{y} = \frac{8 + 0}{2\pi + 4} = \frac{4}{\pi + 2}$ olur. ($\frac{4}{\pi}$ yalnızca çapsız yarım çemberin ağırlık merkezidir; tabandaki çap ekstra kütle ekleyip $\bar{y}$'yi aşağı çeker.)`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14. hafta'
    },

    {
      id: 'lin-09',
      moduleId: 'line-integrals',
      order: 9,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 1,
        sectionTitle: 'Vektör alanları ve vektör eğrisel integrali'
      },
      title: R`Teğet hizalanması, işaret sezgisi ve dik alanlarda iş ($\mathbf{F}\cdot\mathbf{T}\,ds$)`,
      difficulty: 'kolay',
      estimatedMinutes: 7,
      prerequisiteConcept: R`Birim teğet vektör $\mathbf{T}$, iki vektörün iç çarpımı ve çember çevresi $L = 2\pi a$.`,
      conceptSummary: R`Vektör eğrisel integrali $\int_C \mathbf{F}\cdot d\mathbf{r} = \int_C (\mathbf{F}\cdot\mathbf{T})\,ds$, kuvvet alanının hareket yönündeki **teğetsel bileşenini** yay boyunca toplar. Bu soruda tek bir integral bile açmadan önce geometrik hizalanmayla işin sıfır mı, pozitif mi yoksa negatif mi olacağını öngörmeyi ve sabit teğetsel bileşende doğrudan $(\mathbf{F}\cdot\mathbf{T})\cdot L$ kısayolunu kullanmayı öğreneceksin.`,
      prompt: R`$C$, $x^2 + y^2 = 9$ çemberinin **saat yönünün tersinde (pozitif yönde)** bir kez taranan kapalı eğrisi olmak üzere, radyal alan $\mathbf{F}_1(x,y) = (x, y)$ ve saat yönünde dönen girdap alanı $\mathbf{F}_2(x,y) = (y, -x)$ için aşağıdaki dolaşım integrallerini teğetsel biçim $\oint_C (\mathbf{F}\cdot\mathbf{T})\,ds$ yardımıyla hesaplayınız.`,
      promptLatex: R`\oint_C \mathbf{F}_1 \cdot d\mathbf{r} \quad \text{ve} \quad \oint_C \mathbf{F}_2 \cdot d\mathbf{r}, \qquad \mathbf{F}_1 = (x,y),\quad \mathbf{F}_2 = (y,-x)`,
      strategyCheck: {
        prompt: R`Hiç parametrizasyon hesabı yapmadan, saat yönünün tersinde taranan $x^2 + y^2 = 9$ çemberi boyunca radyal $\mathbf{F}_1(x,y) = (x,y)$ ve saat yönlü $\mathbf{F}_2(x,y) = (y,-x)$ alanlarının yaptığı işlerin işareti ne olmalıdır?`,
        options: [
          R`Her iki alanın da çember üzerinde büyüklüğü $\lVert\mathbf{F}\rVert = 3 > 0$ olduğundan her iki iş de pozitiftir.`,
          R`$\mathbf{F}_1$ çembere her noktada **dik** olduğundan $\mathbf{F}_1\cdot\mathbf{T} = 0$ (iş **sıfır**); $\mathbf{F}_2$ ise her noktada birim teğet $\mathbf{T}$'ye **tam zıt** yönde olduğundan $\mathbf{F}_2\cdot\mathbf{T} = -3 < 0$ (iş **negatif**) olur.`,
          R`$\mathbf{F}_1$ dışa baktığı için iş pozitiftir; $\mathbf{F}_2$ ise kapalı eğride her zaman sıfır iş yapar.`,
          R`$\mathbf{F}_1$ için iş sıfırdır; $\mathbf{F}_2(3,0) = (0,-3)$ yukarı baktığı için $\mathbf{F}_2$ pozitif iş yapar.`
        ],
        correctIndex: 1,
        explanation: R`Çember üzerindeki her $(x,y)$ noktasında konum vektörü $\mathbf{F}_1 = (x,y)$ yarıçap doğrultusundadır ve çember teğeti $\mathbf{T}$'ye diktir; dolayısıyla iç çarpım $\mathbf{F}_1\cdot\mathbf{T} = 0$ ve iş kesinlikle $0$'dır. Öte yandan $(3,0)$ noktasında CCW hareket yukarı ($(0,1)$) giderken $\mathbf{F}_2(3,0) = (0,-3)$ aşağı bakar; yani $\mathbf{F}_2$ her noktada harekete tam karşı koyar ($\mathbf{F}_2\cdot\mathbf{T} = -3$) ve iş kesinlikle negatiftir.`
      },
      steps: [
        {
          title: R`1. Çemberin yarıçapını, çevresini ve birim teğet vektörü $\mathbf{T}$'yi belirle`,
          math: R`x^2 + y^2 = 9 \implies a = 3, \quad L(C) = 2\pi a = 6\pi, \qquad \mathbf{T}(x,y) = \frac{1}{3}(-y,\, x)`,
          why: R`Orijin merkezli $a = 3$ yarıçaplı çemberde saat yönünün tersinde (CCW) ilerleyen hız yönü $(-y, x)$ vektörüyle verilir — örneğin $(3,0)$ noktasında $(0,3)$ yani yukarı, $(0,3)$ noktasında $(-3,0)$ yani sola bakar. Büyüklüğü $\sqrt{(-y)^2 + x^2} = 3$ olduğundan $3$'e böldüğümüzde birim teğet vektör $\mathbf{T} = \frac{1}{3}(-y, x)$ elde edilir.`,
          rule: R`Orijin merkezli $a$ yarıçaplı CCW çemberde birim teğet vektör $\mathbf{T}(x,y) = \dfrac{1}{a}(-y, x)$ ve çevre $L = 2\pi a$'dır.`,
          pitfall: R`$x^2 + y^2 = 9$ denkleminde $a^2 = 9$ yerine yanlışlıkla yarıçapı $a = 9$ almak çevreyi $18\pi$ yapar ve sonucu üç katına (hatta büyüklükle dokuz katına) şişirir.`
        },
        {
          title: R`2. Radyal alan $\mathbf{F}_1$ için diklik testiyle sıfır işi anında gör`,
          math: R`\mathbf{F}_1 \cdot \mathbf{T} = (x,\, y) \cdot \frac{1}{3}(-y,\, x) = \frac{-xy + xy}{3} = 0 \implies \oint_C \mathbf{F}_1 \cdot d\mathbf{r} = \oint_C 0\,ds = 0`,
          why: R`Radyal kuvvet alanı her noktada çember yüzeyinden dışarı doğru dik çıkar; hareket ise teğet doğrultusundadır. Fizikte hareket yönüne dik bir kuvvet (örneğin dairesel yörüngedeki merkezcil kuvvet) yol boyunca hiç iş yapmaz.`,
          rule: R`Eğrinin her noktasında $\mathbf{F} \perp \mathbf{T}$ ise parametrizasyon kurmaya bile gerek kalmadan $\int_C \mathbf{F}\cdot d\mathbf{r} = 0$ olur.`,
          pitfall: R`$\lVert\mathbf{F}_1\rVert = 3 \ne 0$ olduğu için işin de sıfırdan farklı ($3\cdot 6\pi = 18\pi$) olacağını sanmak, iç çarpımdaki $\cos\alpha$ açı faktörünü ($\cos 90^\circ = 0$) unutmaktan kaynaklanır.`
        },
        {
          title: R`3. Saat yönlü girdap $\mathbf{F}_2$ için sabit teğetsel bileşenden işi hesapla`,
          math: R`\mathbf{F}_2 \cdot \mathbf{T} = (y,\, -x) \cdot \frac{1}{3}(-y,\, x) = \frac{-(x^2 + y^2)}{3} = \frac{-9}{3} = -3 \implies \oint_C \mathbf{F}_2 \cdot d\mathbf{r} = \oint_C (-3)\,ds = (-3)\cdot L(C) = -18\pi`,
          why: R`Çember üzerinde $x^2 + y^2 = 9$ sabit olduğu için $\mathbf{F}_2 \cdot \mathbf{T} = -3$ tüm eğri boyunca sabit kalır. İntegrand sabit olduğunda $\oint_C c\,ds = c\cdot L(C)$ kısayolu integrali tek bir çarpma işlemine indirger.`,
          rule: R`Eğri boyunca $\mathbf{F}\cdot\mathbf{T} = c$ sabit çıkarsa $\int_C \mathbf{F}\cdot d\mathbf{r} = c \cdot \text{Uzunluk}(C)$ olur (pozitifse akımla aynı yön, negatifse akıma karşı yön).`,
          pitfall: R`$(y,-x)$ alanını saat yönünün tersinde dönen $(-y,x)$ ile karıştırıp $+18\pi$ bulmak en yaygın işaret hatasıdır; $(3,0)$ test noktasında $\mathbf{F}_2(3,0) = (0,-3)$ aşağı (saat yönünde) baktığından işaret mutlaka eksi olmalıdır.`
        },
        {
          title: R`4. Standart parametrizasyonla her iki sonucu cebirsel olarak doğrula`,
          math: R`\begin{aligned}
\mathbf{r}(t) &= (3\cos t,\, 3\sin t),\quad 0 \le t \le 2\pi, \qquad \mathbf{r}'(t) = (-3\sin t,\, 3\cos t) \\
\oint_C \mathbf{F}_1\cdot d\mathbf{r} &= \int_0^{2\pi} \left(-9\cos t\sin t + 9\sin t\cos t\right)dt = 0 \\
\oint_C \mathbf{F}_2\cdot d\mathbf{r} &= \int_0^{2\pi} \left(-9\sin^2 t - 9\cos^2 t\right)dt = \int_0^{2\pi} (-9)\,dt = -18\pi
\end{aligned}`,
          why: R`Cebirsel $\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt$ tanımı, geometrik $(\mathbf{F}\cdot\mathbf{T})\,ds$ yorumuyla birebir aynı sonuçları ($0$ ve $-18\pi$) verir. Bu sağlamayla iki gösterimin birbirinin özdeşi olduğunu netleştiriyoruz.`,
          rule: R`$\int_C (\mathbf{F}\cdot\mathbf{T})\,ds$ geometrik sezgi ve hızlı kısayol için, $\int_a^b \mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt$ ise genel eğrilerde sistematik hesap için kullanılır.`
        },
        {
          title: R`5. Konservatiflik ve rotasyonel ($Q_x - P_y$) perspektifiyle derinleştir`,
          math: R`\mathbf{F}_1 = \nabla\!\left(\frac{x^2+y^2}{2}\right) \implies (Q_1)_x - (P_1)_y = 0, \qquad (Q_2)_x - (P_2)_y = -1 - 1 = -2 \implies (-2)\cdot\pi(3^2) = -18\pi`,
          why: R`$\mathbf{F}_1$ bir potansiyelin gradyanı olduğu için yalnızca bu çemberde değil, herhangi bir kapalı eğride de sıfır iş yapar. Buna karşılık $\mathbf{F}_2$'nin skaler rotasyoneli her noktada $-2$ (saat yönünde dönme) olduğundan Green teoremi de $-2 \times 9\pi = -18\pi$ değerini teyit eder.`,
          rule: R`İşin işaretini hesaba girmeden önce mutlaka tek bir noktada $\mathbf{F}$ okunu hareket oku $\mathbf{T}$ ile kıyaslayarak tahmin et; hesap sonunda işaret uyuşmuyorsa yönelim veya türev hatası ara.`
        }
      ],
      answerLatex: R`\oint_C \mathbf{F}_1 \cdot d\mathbf{r} = 0, \qquad \oint_C \mathbf{F}_2 \cdot d\mathbf{r} = -18\pi`,
      takeaway: R`Vektör eğrisel integrali kuvvetin yalnızca **teğet bileşenini** ($\mathbf{F}\cdot\mathbf{T}$) toplar: kuvvet eğriye dikse iş anında $0$, sabit teğetsel bileşenliyse $(\mathbf{F}\cdot\mathbf{T})\cdot L(C)$'dir. Hesaba başlamadan önce tek bir test noktasında kuvvetin yönünü eğrinin yönüyle karşılaştırmak işaret hatalarının neredeyse tamamını önler.`,
      followUpCheck: {
        prompt: R`$z = 5$ düzleminde yatan $C: x^2 + y^2 = 16$ çemberi $+z$-ekseninden bakıldığında saat yönünün tersinde (CCW) taranıyor. Radyal birim alan $\mathbf{H}(x,y,z) = \left(\dfrac{x}{\sqrt{x^2+y^2}},\; \dfrac{y}{\sqrt{x^2+y^2}},\; 0\right)$ ve teğetsel alan $\mathbf{G}(x,y,z) = (-y,\, x,\, 0)$ için $\oint_C \mathbf{H}\cdot d\mathbf{r}$ ve $\oint_C \mathbf{G}\cdot d\mathbf{r}$ değerleri nedir?`,
        options: [
          R`$\oint_C \mathbf{H}\cdot d\mathbf{r} = 8\pi$ ve $\oint_C \mathbf{G}\cdot d\mathbf{r} = 32\pi$`,
          R`$\oint_C \mathbf{H}\cdot d\mathbf{r} = 0$ ve $\oint_C \mathbf{G}\cdot d\mathbf{r} = -32\pi$`,
          R`$\oint_C \mathbf{H}\cdot d\mathbf{r} = 0$ ve $\oint_C \mathbf{G}\cdot d\mathbf{r} = 32\pi$`,
          R`$\oint_C \mathbf{H}\cdot d\mathbf{r} = 0$ ve $\oint_C \mathbf{G}\cdot d\mathbf{r} = 160\pi$`
        ],
        correctIndex: 2,
        explanation: R`Çember $z = 5$ yatay düzleminde olduğundan $dz = 0$ ve birim teğet $\mathbf{T} = \frac{1}{4}(-y, x, 0)$'dır; yarıçap $a = 4$ ve çevre $L = 8\pi$'dir ($z = 5$ yüksekliği ne $\mathbf{T}$'yi ne de $z$-bileşeni sıfır olan alanları etkiler). $\mathbf{H}$ her noktada $\mathbf{T}$'ye dik olduğu için $\oint_C \mathbf{H}\cdot d\mathbf{r} = 0$ olur. $\mathbf{G} = (-y, x, 0) = +4\mathbf{T}$ ise CCW hareketle tam aynı yönde hizalanır, dolayısıyla $\mathbf{G}\cdot\mathbf{T} = +4$ ve $\oint_C \mathbf{G}\cdot d\mathbf{r} = (+4)(8\pi) = 32\pi$ bulunur.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14. hafta'
    },

    {
      id: 'lin-10',
      moduleId: 'line-integrals',
      order: 10,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 1,
        sectionTitle: 'Vektör alanları ve vektör eğrisel integrali'
      },
      title: R`3B uzay eğrisi ve helis boyunca vektör iş integrali`,
      difficulty: 'orta',
      estimatedMinutes: 9,
      prerequisiteConcept: R`3B rotasyonel testi ($\operatorname{curl}\mathbf{F}$), 3B iç çarpım ve temel trigonometrik özdeşlik $\sin^2 t + \cos^2 t = 1$.`,
      conceptSummary: R`Üç boyutlu bir uzay eğrisi (helis) boyunca iş hesaplarken önce $\operatorname{curl}\mathbf{F} = \mathbf{0}$ kontrolüyle alanın konservatif olup olmadığını sınarız; konservatif değilse doğrudan 3B parametrizasyonla $\int_a^b \mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt$ hesaplamak zorunludur. Bu soruda kısmen korunumlu görünen $z^2$ teriminin neden tüm alanı konservatif yapmaya yetmediğini ve $d\mathbf{r}$ içinde neden $\lVert\mathbf{r}'(t)\rVert = \sqrt{5}$ bulunmadığını kavrayacaksın.`,
      prompt: R`$\mathbf{F}(x,y,z) = (-y,\; x,\; z^2)$ vektör alanının, $\mathbf{r}(t) = (2\cos t,\; 2\sin t,\; t)$ ($0 \le t \le 2\pi$) dairesel helisi $C$ boyunca yaptığı $\int_C \mathbf{F}\cdot d\mathbf{r}$ işini hesaplayınız.`,
      promptLatex: R`\int_C \left(-y\,dx + x\,dy + z^2\,dz\right), \qquad \mathbf{r}(t) = (2\cos t,\; 2\sin t,\; t),\quad 0 \le t \le 2\pi`,
      strategyCheck: {
        prompt: R`Bu 3B eğrisel integralde neden $f(B) - f(A)$ temel teoremini kullanamayız ve parametrizasyonda helisin sürati olan $\lVert\mathbf{r}'(t)\rVert = \sqrt{5}$ neden integrale çarpım olarak **girmez**?`,
        options: [
          R`$\operatorname{curl}\mathbf{F} = (0, 0, 2) \ne \mathbf{0}$ olduğundan $\mathbf{F}$ konservatif değildir (potansiyel yoktur); ayrıca vektör integrali $\int_a^b \mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt$ tanımında $\lVert\mathbf{r}'(t)\rVert$ zaten birim teğet paydasıyla sadeleşmiştir.`,
          R`Helisin başlangıç noktası $(2,0,0)$ ile bitiş noktası $(2,0,2\pi)$ aynı $(x,y)$ koordinatlarında olduğu için $(-y, x)$ kısmı sıfırlanır ve yalnızca $f(z) = z^3/3$ ile $f(B)-f(A)$ yeterlidir.`,
          R`$\operatorname{curl}\mathbf{F} = (0,0,2) \ne \mathbf{0}$ olduğu için doğrudan parametrizasyon gerekir, ancak 3B uzay eğrisinde yay uzunluğu düzeltmesi için $\lVert\mathbf{r}'(t)\rVert = \sqrt{5}$ mutlaka çarpılmalıdır.`,
          R`Helis 3B bir eğri olduğu için Green teoremi $xy$-izdüşümüne doğrudan uygulanır ve $z^2\,dz$ ihmal edilir.`
        ],
        correctIndex: 0,
        explanation: R`$Q_x - P_y = 1 - (-1) = 2 \ne 0$ olduğundan $\operatorname{curl}\mathbf{F} = (0,0,2) \ne \mathbf{0}$ çıkar; yani alan konservatif değildir ve bir potansiyel fonksiyonu yoktur (uç noktaların aynı $(x,y)$'de olması, tam bir tur atan helisin yatay girdaptan $+8\pi$ iş toplamasını engellemez!). Ayrıca $\mathbf{F}\cdot d\mathbf{r} = (\mathbf{F}\cdot\mathbf{T})\,ds = \mathbf{F}\cdot\frac{\mathbf{r}'}{\lVert\mathbf{r}'\rVert}\lVert\mathbf{r}'\rVert\,dt = \mathbf{F}\cdot\mathbf{r}'(t)\,dt$ olduğundan $\lVert\mathbf{r}'(t)\rVert = \sqrt{5}$ sürat çarpanı asla eklenmez.`
      },
      steps: [
        {
          title: R`1. 3B rotasyonel testiyle alanın konservatif olmadığını doğrula`,
          math: R`\operatorname{curl}\mathbf{F} = \left(R_y - Q_z,\; P_z - R_x,\; Q_x - P_y\right) = \left(0 - 0,\; 0 - 0,\; 1 - (-1)\right) = (0,\, 0,\, 2) \ne \mathbf{0}`,
          why: R`Her 3B vektör eğrisel integralinden önce 5 saniyelik $\operatorname{curl}\mathbf{F}$ testi yapmak, gereksiz parametrizasyondan kaçınmamızı ya da (burada olduğu gibi) parametrizasyonun gerçekten zorunlu olduğunu kesinleştirmemizi sağlar. Üçüncü bileşen $2 \ne 0$ olduğundan potansiyel yoktur.`,
          rule: R`$\operatorname{curl}\mathbf{F} \ne \mathbf{0}$ ise alan yola bağımlıdır; integral yalnızca uç noktalardan bulunamaz, eğri üzerinde hesaplanmalıdır.`,
          pitfall: R`Üçüncü bileşen $z^2$'nin tek başına $\frac{z^3}{3}$ ilkeline sahip olmasına ve başlangıç $(2,0,0)$ ile bitiş $(2,0,2\pi)$ noktalarının aynı $(x,y)$'de olmasına kanarak $(-y,x)$ kısmını atlamak, sonucu $\frac{8\pi^3}{3}$ bulup $+8\pi$'lik dönme işini kaybetmeye yol açar.`
        },
        {
          title: R`2. Helisin hız vektörü $\mathbf{r}'(t)$'yi çıkar ve $d\mathbf{r}$ ile $ds$'yi ayırt et`,
          math: R`\mathbf{r}(t) = (2\cos t,\, 2\sin t,\, t), \quad 0 \le t \le 2\pi \implies \mathbf{r}'(t) = (-2\sin t,\, 2\cos t,\, 1), \quad d\mathbf{r} = \mathbf{r}'(t)\,dt`,
          why: R`Diferansiyel bileşenler $dx = -2\sin t\,dt$, $dy = 2\cos t\,dt$ ve $dz = dt$ doğrudan hız vektörünün bileşenleridir. Burada $\lVert\mathbf{r}'(t)\rVert = \sqrt{4\sin^2 t + 4\cos^2 t + 1} = \sqrt{5}$ yalnızca skaler kütle/yay integrallerinde ($ds$) kullanılır.`,
          rule: R`3B vektör eğrisel integralinde $d\mathbf{r} = (x'(t),\, y'(t),\, z'(t))\,dt$ kullanılır; kareköklü $\lVert\mathbf{r}'(t)\rVert$ çarpanı **kesinlikle** eklenmez.`,
          pitfall: R`Helisin sabit sürati $\lVert\mathbf{r}'(t)\rVert = \sqrt{5}$'i fazladan çarpmak sonucu $\sqrt{5}\left(8\pi + \frac{8\pi^3}{3}\right)$ yaparak tamamen bozar.`
        },
        {
          title: R`3. Kuvvet alanını helis üzerine kısıtlayıp 3B iç çarpımı sadeleştir`,
          math: R`\begin{aligned}
\mathbf{F}(\mathbf{r}(t)) &= (-2\sin t,\; 2\cos t,\; t^2) \\
\mathbf{F}(\mathbf{r}(t)) \cdot \mathbf{r}'(t) &= (-2\sin t)(-2\sin t) + (2\cos t)(2\cos t) + t^2(1) \\
&= 4\left(\sin^2 t + \cos^2 t\right) + t^2 = 4 + t^2
\end{aligned}`,
          why: R`Eğri boyunca $x = 2\cos t$, $y = 2\sin t$, $z = t$ değerlerini $\mathbf{F} = (-y, x, z^2)$ içine yazıp hız vektörüyle iç çarpım aldığımızda iki eksi işaret artıya döner ve $\sin^2 t + \cos^2 t = 1$ özdeşliği trigonometrik terimleri sabit $4$'e indirger.`,
          rule: R`$\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)$ iç çarpımında her bileşenin işaretini ayrı kontrol et; dairesel/helisel eğrilerde sıkça $\sin^2 t + \cos^2 t = 1$ sadeleşmesi ortaya çıkar.`,
          pitfall: R`$P = -y = -2\sin t$ ya da $x'(t) = -2\sin t$ eksilerinden birini unutmak $-4\sin^2 t + 4\cos^2 t = 4\cos(2t)$ üretir; bunun $[0,2\pi]$ integrali $0$ çıktığı için tüm yatay iş ($8\pi$) kaybolur!`
        },
        {
          title: R`4. Tek değişkenli polinom integralini $[0, 2\pi]$ aralığında hesapla`,
          math: R`\int_C \mathbf{F}\cdot d\mathbf{r} = \int_0^{2\pi} \left(4 + t^2\right)dt = \left[4t + \frac{t^3}{3}\right]_0^{2\pi} = 4(2\pi) + \frac{(2\pi)^3}{3} = 8\pi + \frac{8\pi^3}{3}`,
          why: R`İç çarpım temiz bir $4 + t^2$ polinomuna indiğinden $[0, 2\pi]$ üzerindeki belirli integral doğrudan iki terimin toplamını verir: $8\pi + \frac{8\pi^3}{3}$.`,
          rule: R`Üst sınır $2\pi$ gibi katsayılı bir ifade olduğunda kuvveti hem katsayıya hem $\pi$'ye dağıt: $(2\pi)^3 = 8\pi^3$.`,
          pitfall: R`$(2\pi)^3$ yerine $2\pi^3$ yazmak dikey iş katkısını dörtte birine ($\frac{2\pi^3}{3}$) düşüren klasik bir parantez dikkatsizliğidir.`
        },
        {
          title: R`5. Yatay dönme işi ile dikey potansiyel farkını ayırarak sağlama yap`,
          math: R`\int_C \mathbf{F}\cdot d\mathbf{r} = \underbrace{\int_C (-y\,dx + x\,dy)}_{= 2\cdot \pi(2^2) = 8\pi} + \underbrace{\int_C z^2\,dz}_{= \left[\frac{z^3}{3}\right]_0^{2\pi} = \frac{8\pi^3}{3}} = 8\pi + \frac{8\pi^3}{3} > 0`,
          why: R`Toplamsallıkla integrali iki fiziksel bileşene bölebiliriz: $xy$-düzlemindeki bir tam CCW turda $(-y, x)$ alanı $2\cdot\text{Alan}(\text{disk}) = 8\pi$ iş yapar; $z^2\,dz = d(z^3/3)$ tam diferansiyeli ise $z=0$'dan $z=2\pi$'ye $\frac{8\pi^3}{3}$ iş üretir. İkisinin de pozitif olması ve toplamın $8\pi + \frac{8\pi^3}{3}$ vermesi çözümü %100 doğrular.`,
          rule: R`Karma bir 3B vektör alanında konservatif bileşenler (örneğin $z^2\,dz$) uç noktalardan, dönen bileşenler ise eğrinin izdüşüm geometrisinden bağımsız olarak kontrol edilebilir.`
        }
      ],
      answerLatex: R`\int_C \mathbf{F}\cdot d\mathbf{r} = 8\pi + \frac{8\pi^3}{3}`,
      takeaway: R`3B eğrisel integralde önce $\operatorname{curl}\mathbf{F} = \mathbf{0}$ testini yap; sıfır değilse parametrizasyon şarttır ve formül $\int_a^b \mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt$ olup asla $\lVert\mathbf{r}'(t)\rVert$ içermez. Helis gibi bileşik hareketlerde yatay dönme katkısıyla dikey bileşeni ayrı ayrı yorumlamak en güvenilir sağlamadır.`,
      followUpCheck: {
        prompt: R`Aynı $\mathbf{F}(x,y,z) = (-y, x, z^2)$ alanını, helisle **birebir aynı başlangıç ve bitiş noktalarını** birleştiren düşey doğru parçası $L: (2,0,0) \to (2,0,2\pi)$ boyunca integre edersek $\int_L \mathbf{F}\cdot d\mathbf{r}$ değeri ne olur ve helis sonucuyla farkı neyi gösterir?`,
        options: [
          R`$8\pi + \dfrac{8\pi^3}{3}$; uç noktalar aynı olduğundan iş yoldan bağımsızdır.`,
          R`$\dfrac{8\pi^3}{3}$; helisten tam $8\pi$ eksik olması $(-y, x)$ girdabının yola bağımlı dönme işini doğrudan gösterir.`,
          R`$\dfrac{8\pi^3}{3} - 8\pi$; doğru parçası ters yönde döndüğü için $8\pi$ çıkarılır.`,
          R`$0$; $x=2$ ve $y=0$ sabit olduğundan tüm integral sıfırlanır.`
        ],
        correctIndex: 1,
        explanation: R`Düşey doğru parçası $L$ boyunca $x = 2$ (sabit $\Rightarrow dx = 0$), $y = 0$ (sabit $\Rightarrow dy = 0$) ve $z = t \in [0, 2\pi]$ ($dz = dt$) olur. Dolayısıyla $-y\,dx + x\,dy$ kısmı tamamen sıfırlanır ve $\int_L \mathbf{F}\cdot d\mathbf{r} = \int_0^{2\pi} t^2\,dt = \frac{8\pi^3}{3}$ bulunur. Helisteki değerden tam $8\pi$ küçük çıkması, $\operatorname{curl}\mathbf{F} = (0,0,2) \ne \mathbf{0}$ olan alanda yapılan işin yola bağlı olduğunu somut biçimde kanıtlar.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14. hafta'
    },

    {
      id: 'lin-11',
      moduleId: 'line-integrals',
      order: 11,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 4,
        sectionTitle: 'Green teoremi ve kapalı eğriyle alan hesabı'
      },
      relatedSections: [1],
      title: R`Green teoremi ve kutupsal koordinat köprüsü (yarım halka)`,
      difficulty: 'orta',
      estimatedMinutes: 9,
      prerequisiteConcept: R`Green teoremi ($Q_x - P_y$), kutupsal alan elemanı $dA = r\,dr\,d\theta$ ve ayrılabilir iki katlı integral.`,
      conceptSummary: R`Dört parçalı eğrisel bir sınırda üstelik $\sin(x^2)$ ve $e^{y^3}$ gibi ilkelsiz terimler varsa doğrudan parametrizasyon tamamen kilitlenir; Green teoremi tek hamlede bu terimleri temizler ve bizi dairesel bölge üzerinde temiz bir **kutupsal** iki katlı integrale taşır. Bu soruda üst yarım halkanın neden **basit bağlantılı** olduğunu ve Green sonrası kutupsal geçişte $r$ Jakobiyenini korumanın önemini kavrayacaksın.`,
      prompt: R`$D = \{(x,y) : 1 \le x^2 + y^2 \le 4,\; y \ge 0\}$ üst yarım halka bölgesinin **saat yönünün tersinde (pozitif yönde)** taranan kapalı sınırı $C$ olmak üzere aşağıdaki kapalı eğrisel integrali hesaplayınız.`,
      promptLatex: R`\oint_C \left[\left(\sin(x^2) - y^3\right)dx + \left(x^3 + e^{y^3}\right)dy\right]`,
      strategyCheck: {
        prompt: R`Bu integralde 4 parçalı doğrudan parametrizasyon yerine neden Green teoremi + kutupsal koordinat seçilir ve $D$ üst yarım halkasını doğru tarayan kutupsal sınırlar hangisidir?`,
        options: [
          R`Doğrudan parametrizasyon $\sin(x^2)$ ve $e^{y^3}$ terimlerinde tıkanır; Green bunları sıfırlayıp $Q_x - P_y = 3(x^2+y^2)$ verir ve $D$ sınırları $1 \le r \le 4,\; 0 \le \theta \le \pi$ olur.`,
          R`Üst yarım halkada iç yay bulunduğu için standart Green geçersizdir; dört parça ayrı parametrize edilmelidir.`,
          R`Green teoremi tek değişkenli ilkelsiz terimleri ($Q_x - P_y$ farkında) siler ve $3(x^2+y^2)$ üretir; $D$ basit bağlantılı bir üst yarım halka olduğundan kutupsal sınırlar $1 \le r \le 2,\; 0 \le \theta \le \pi$ olur.`,
          R`Green teoremi $Q_x - P_y = 3(x^2 - y^2)$ üretir ve tam halka için $1 \le r \le 2,\; 0 \le \theta \le 2\pi$ alınır.`
        ],
        correctIndex: 2,
        explanation: R`$\sin(x^2)\,dx$ ve $e^{y^3}\,dy$ tek değişkenli terimler olduğundan $Q_x - P_y$ farkında sıfırlanır ve geriye dairesel simetrik $3x^2 - (-3y^2) = 3(x^2+y^2) = 3r^2$ kalır. Ayrıca $1 \le r^2 \le 4 \implies 1 \le r \le 2$ ($4$ değil!) ve $y \ge 0 \implies 0 \le \theta \le \pi$ sınırları üst yarım halkayı tam olarak tanımlar. Bölge $y \ge 0$ ile kesilip açıldığı için içinde kapalı bir delik yoktur, yani **basit bağlantılıdır** ve standart Green doğrudan geçerlidir.`
      },
      steps: [
        {
          title: R`1. Üst yarım halkada Green teoreminin tüm ön koşullarını doğrula`,
          math: R`D = \{(x,y) : 1 \le x^2+y^2 \le 4,\ y \ge 0\} \text{ basit bağlantılı}; \qquad P, Q \in C^1(\mathbb{R}^2), \qquad C = \partial D \text{ (CCW)}`,
          why: R`Sınır $C$, dış yarım çember (CCW), sol $[-2,-1]$ parçası, iç yarım çember (CW — bölge $D$ solda kalacak biçimde!) ve sağ $[1,2]$ parçasından oluşan tek, basit, kapalı, parçalı düzgün ve pozitif yönlü bir eğridir. Bölgenin içinde delik ve tekillik bulunmadığından standart Green teoremi eksiksiz uygulanır.`,
          rule: R`Tam halkanın aksine $y \ge 0$ ile kesilmiş **yarım halka** tek parçalı basit kapalı bir sınıra sahip, basit bağlantılı bir bölgedir; standart Green doğrudan geçerlidir.`,
          pitfall: R`İç yarım çember yayını görünce bölgeyi delikli sanıp duraksamak ya da sınırın 4 parçasını tek tek parametrize etmeye kalkıp $\sin(x^2)$ ve $e^{y^3}$ içinde boğulmak gereksiz ve hatalı bir yaklaşımdır.`
        },
        {
          title: R`2. $Q_x - P_y$ hesabıyla ilkelsiz terimleri sil ve dairesel yapıyı yakala`,
          math: R`\begin{aligned}
P(x,y) &= \sin(x^2) - y^3 \implies \frac{\partial P}{\partial y} = -3y^2 \\
Q(x,y) &= x^3 + e^{y^3} \implies \frac{\partial Q}{\partial x} = 3x^2 \\
\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} &= 3x^2 - (-3y^2) = 3(x^2 + y^2)
\end{aligned}`,
          why: R`$\sin(x^2)$ yalnız $x$'e bağlı olduğu için $y$-türevi $0$, $e^{y^3}$ yalnız $y$'ye bağlı olduğu için $x$-türevi $0$ olur. İki eksi işaretin çarpımı $3(x^2 + y^2)$ toplamını doğurur — bu da kutupsal koordinatlara geçişin en güçlü işaretidir.`,
          rule: R`$P_y$ negatif çıktığında $Q_x - P_y$ farkında parantez kullanarak çift eksi işaretini koru: $3x^2 - (-3y^2) = 3(x^2+y^2)$.`,
          pitfall: R`Çift eksiyi tek eksi yazıp $Q_x - P_y = 3(x^2 - y^2) = 3r^2\cos(2\theta)$ elde etmek, $[0,\pi]$ üzerindeki integrali yanlışlıkla $0$'a düşürür!`
        },
        {
          title: R`3. İki katlı integrali kutupsal koordinatlara aktar ($dA = r\,dr\,d\theta$)`,
          math: R`D = \left\{(r,\theta) : 1 \le r \le 2,\; 0 \le \theta \le \pi\right\} \implies \iint_D 3(x^2+y^2)\,dA = \int_0^\pi \int_1^2 \left(3r^2\right) r\,dr\,d\theta = \int_0^\pi \int_1^2 3r^3\,dr\,d\theta`,
          why: R`Hem bölge sınırları ($r \in [1,2]$, $\theta \in [0,\pi]$) hem de integrand ($3r^2$) kutupsal koordinatlarda sabit sınırlar ve saf kuvvet fonksiyonu biçimine geçer. Alan elemanı $dA = r\,dr\,d\theta$ ekstra bir $r$ getirerek integrandı $3r^3$ yapar.`,
          rule: R`Green'den kutupsala geçerken iki dönüşümü birlikte uygula: $x^2+y^2 = r^2$ ve $dA = r\,dr\,d\theta$; ayrıca $r^2 \le 4 \implies r \le 2$ karekökünü al.`,
          pitfall: R`Jakobiyen $r$'yi unutmak ($3r^2\,dr \Rightarrow 7\pi$), üst yarıçapı $2$ yerine $4$ yazmak ($\frac{765\pi}{4}$) ya da $\theta \in [0,2\pi]$ almak ($\frac{45\pi}{2}$) bu köprüdeki en sık üç hatadır.`
        },
        {
          title: R`4. Ayrılabilir kutupsal integrali hesapla`,
          math: R`\int_0^\pi \int_1^2 3r^3\,dr\,d\theta = \left(\int_0^\pi d\theta\right)\left(\int_1^2 3r^3\,dr\right) = \pi \cdot \left[\frac{3r^4}{4}\right]_1^2 = \pi \cdot \frac{3(16 - 1)}{4} = \frac{45\pi}{4}`,
          why: R`Sınırlar sabit ve integrand $\theta$'dan bağımsız olduğundan iki katlı integral iki tek katlı integralin çarpımına ayrılır. $2^4 - 1^4 = 16 - 1 = 15$ ve $\frac{3\cdot 15}{4}\pi = \frac{45\pi}{4}$ gelir.`,
          rule: R`Kutupsal sınırlar sabit ve integrand yalnız $r$'ye bağlıysa $\int_{\alpha}^{\beta} d\theta = \beta - \alpha$ açısını doğrudan başa çarpan olarak çek.`
        },
        {
          title: R`5. Alan–alt/üst sınır eşitsizliğiyle sonucu kontrol et`,
          math: R`\text{Alan}(D) = \frac{\pi(2^2 - 1^2)}{2} = \frac{3\pi}{2}, \qquad 3 \le 3r^2 \le 12 \implies \frac{9\pi}{2} \le \frac{45\pi}{4} \le 18\pi`,
          why: R`Bölge boyunca $1 \le r^2 \le 4$ olduğundan integrand $3r^2$ daima $3$ ile $12$ arasında kalır. Alanı $\frac{3\pi}{2}$ olan bölgede integral $\frac{9\pi}{2} = 4{,}5\pi$ ile $18\pi$ arasına düşmelidir; $\frac{45\pi}{4} = 11{,}25\pi$ bu aralığın içine temiz biçimde oturur ($r^2$ dış çembere doğru daha ağır bastığı için ortalamanın biraz üzerindedir).`,
          rule: R`Pozitif bir integrandda $m\cdot\text{Alan}(D) \le \iint_D f\,dA \le M\cdot\text{Alan}(D)$ sınır kontrolü, yarıçap ($r \le 4$ vs $r \le 2$) ve Jakobiyen ($r$) hatalarını anında yakalar.`
        }
      ],
      answerLatex: R`\oint_C \left[\left(\sin(x^2) - y^3\right)dx + \left(x^3 + e^{y^3}\right)dy\right] = \frac{45\pi}{4}`,
      takeaway: R`Dairesel veya halkasal kapalı bir sınırda ilkelsiz tek değişkenli terimler gördüğünde **Green + Kutupsal** ikilisini devreye sok. $Q_x - P_y$ içindeki çift eksiye, $dA = r\,dr\,d\theta$ Jakobiyenine ve bölgenin doğru açı aralığına dikkat et.`,
      followUpCheck: {
        prompt: R`Aynı vektör alanını, birinci bölgedeki çeyrek halka $D_1 = \{1 \le x^2 + y^2 \le 4,\; x \ge 0,\; y \ge 0\}$ bölgesinin **saat yönünde (negatif yönde)** taranan kapalı sınırı $\Gamma$ boyunca integre edersek sonuç ne olur?`,
        options: [
          R`$\dfrac{45\pi}{8}$`,
          R`$-\dfrac{45\pi}{4}$`,
          R`$\dfrac{45\pi}{2}$`,
          R`$-\dfrac{45\pi}{8}$`
        ],
        correctIndex: 3,
        explanation: R`İntegrand $Q_x - P_y = 3r^2$ açıdan bağımsız olduğundan bölgeyi $[0, \pi]$ üst yarım halkasından $[0, \frac{\pi}{2}]$ birinci bölge çeyrek halkasına indirmek pozitif yönlü (CCW) integrali tam yarıya düşürür: $\frac{45\pi}{8}$. Ancak sınır $\Gamma$ **saat yönünde (CW)** tarandığı için Green teoreminde ön tarafa eksi işareti gelir ve değer $-\frac{45\pi}{8}$ olur.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 15. hafta'
    },

    {
      id: 'lin-12',
      moduleId: 'line-integrals',
      order: 12,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 3,
        sectionTitle: 'Konservatif alan testi ve potansiyel fonksiyon bulma'
      },
      relatedSections: [2],
      title: R`Delikli düzlemde girdap alanı: $P_y = Q_x$ ama konservatif değil!`,
      difficulty: 'orta',
      estimatedMinutes: 10,
      prerequisiteConcept: R`Bölümün türev kuralı, kapalı eğride konservatiflik koşulu ve kutupsal açı $\theta = \arctan(y/x)$.`,
      conceptSummary: R`Sınavların en ünlü kavramsal tuzağı "$P_y = Q_x$ ise alan kesinlikle konservatiftir" ezberidir. Bu soruda delikli düzlem $D = \mathbb{R}^2 \setminus \{(0,0)\}$ üzerindeki meşhur girdap alanında $P_y = Q_x$ olduğunu kanıtlayacak, buna rağmen orijini saran her çemberde integralin $2\pi \ne 0$ çıktığını göstererek **basit bağlantılılık** şartının neden vazgeçilmez olduğunu bizzat ispatlayacaksın.`,
      prompt: R`$D = \mathbb{R}^2 \setminus \{(0,0)\}$ delikli düzleminde tanımlı $\mathbf{F}(x,y) = \left(\dfrac{-y}{x^2+y^2},\; \dfrac{x}{x^2+y^2}\right)$ vektör alanı için: (a) $D$'nin her noktasında $\dfrac{\partial P}{\partial y} = \dfrac{\partial Q}{\partial x}$ olduğunu kanıtlayınız; (b) $a > 0$ yarıçaplı $C_a: x^2 + y^2 = a^2$ çemberi (CCW) boyunca $\oint_{C_a} \mathbf{F}\cdot d\mathbf{r}$ integralini hesaplayıp $\mathbf{F}$'nin neden $D$ üzerinde **konservatif olmadığını** açıklayınız.`,
      promptLatex: R`\mathbf{F}(x,y) = \left(\frac{-y}{x^2+y^2},\; \frac{x}{x^2+y^2}\right), \qquad D = \mathbb{R}^2 \setminus \{(0,0)\}, \qquad C_a:\ x^2 + y^2 = a^2 \text{ (CCW)}`,
      strategyCheck: {
        prompt: R`$D = \mathbb{R}^2 \setminus \{(0,0)\}$ kümesinin her noktasında $P_y = Q_x$ sağlandığı halde, neden hemen $\oint_{C_a} \mathbf{F}\cdot d\mathbf{r} = 0$ sonucuna **varamayız**?`,
        options: [
          R`Çünkü $P$ ve $Q$ kesirli fonksiyonlardır; konservatiflik testi yalnızca polinom alanlarda geçerlidir.`,
          R`Çünkü çemberin yarıçapı $a$ belirsizdir; yalnızca $a = 1$ olduğunda integral sıfırlanır.`,
          R`Çünkü $P_y = Q_x$ eşitliği yalnız tekil noktalarda bozulur; $(0,0)$ noktası çemberin üzerinde kaldığı için integral tanımsızdır.`,
          R`Çünkü "$P_y = Q_x \implies \mathbf{F}$ konservatif" teoremi bölgenin **basit bağlantılı** (deliksiz) olmasını şart koşar; $D = \mathbb{R}^2 \setminus \{(0,0)\}$ orijinde delikli olduğundan $C_a$ bu deliği sarar ve teorem uygulanamaz.`
        ],
        correctIndex: 3,
        explanation: R`$P_y = Q_x$ koşulu konservatiflik için her açık bölgede **gerek** koşuldur, ancak **yeter** koşul olması için tanım bölgesi $D$'nin **basit bağlantılı** (içindeki her kapalı eğrinin bölgeden çıkmadan bir noktaya büzülebilir) olması gerekir. $C_a$ çemberi $(0,0)$ deliğini etrafından sardığı için delikten geçmeden büzülemez; bu yüzden $P_y = Q_x$ olmasına karşın $\oint_{C_a} \mathbf{F}\cdot d\mathbf{r} = 0$ garantisi ortadan kalkar.`
      },
      steps: [
        {
          title: R`1. Bölüm türeviyle $D$'nin her noktasında $P_y = Q_x$ olduğunu kanıtla`,
          math: R`\begin{aligned}
\frac{\partial P}{\partial y} &= \frac{(-1)(x^2+y^2) - (-y)(2y)}{(x^2+y^2)^2} = \frac{-x^2 - y^2 + 2y^2}{(x^2+y^2)^2} = \frac{y^2 - x^2}{(x^2+y^2)^2} \\
\frac{\partial Q}{\partial x} &= \frac{(1)(x^2+y^2) - x(2x)}{(x^2+y^2)^2} = \frac{x^2 + y^2 - 2x^2}{(x^2+y^2)^2} = \frac{y^2 - x^2}{(x^2+y^2)^2}
\end{aligned}`,
          why: R`$(x,y) \ne (0,0)$ olduğu sürece payda $x^2 + y^2 > 0$'dır ve $P, Q \in C^1(D)$ sağlanır. Bölümün türev kuralı her iki çapraz kısmi türev için de özdeş olarak $\frac{y^2 - x^2}{(x^2+y^2)^2}$ ifadesini verir; yani $\mathbf{F}$ yerel olarak dönmesizdir ($Q_x - P_y \equiv 0$).`,
          rule: R`$P_y = Q_x$ eşitliği $D = \mathbb{R}^2 \setminus \{(0,0)\}$ üzerinde her noktada sağlanır — sorun türevlerde değil, bölgenin topolojisindedir.`,
          pitfall: R`$P = \frac{-y}{x^2+y^2}$ payındaki eksi işaretini bölüm türevinde unutmak $P_y = \frac{x^2 - y^2}{(x^2+y^2)^2} = -Q_x$ buldurur ve eşitliğin bozulduğu yanılgısına yol açar.`
        },
        {
          title: R`2. Keyfi $a > 0$ yarıçaplı CCW $C_a$ çemberini parametrize et`,
          math: R`C_a:\ \mathbf{r}(t) = (a\cos t,\, a\sin t), \quad 0 \le t \le 2\pi \implies \mathbf{r}'(t) = (-a\sin t,\, a\cos t), \quad x^2 + y^2 = a^2`,
          why: R`Konservatiflik iddiasını doğrudan test etmek için orijini saran $a > 0$ yarıçaplı herhangi bir CCW çemberi seçiyoruz. Çember üzerinde paydadaki $x^2 + y^2$ ifadesi sabit $a^2$'ye dönüşür.`,
          rule: R`Orijin etrafındaki tekillik davranışını incelemek için standart test eğrisi $\mathbf{r}(t) = (a\cos t, a\sin t)$, $0 \le t \le 2\pi$ çemberidir.`
        },
        {
          title: R`3. Dolaşım integralini hesaplayıp $a$ yarıçapının sadeleştiğini gör`,
          math: R`\begin{aligned}
\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t) &= \left(\frac{-a\sin t}{a^2}\right)(-a\sin t) + \left(\frac{a\cos t}{a^2}\right)(a\cos t) = \frac{a^2(\sin^2 t + \cos^2 t)}{a^2} = 1 \\
\oint_{C_a} \mathbf{F}\cdot d\mathbf{r} &= \int_0^{2\pi} 1\,dt = 2\pi \ne 0
\end{aligned}`,
          why: R`Paydaki $a^2$ ile paydadaki $a^2$ birbirini tamamen götürür ve integrand $1$ sabitine iner. Böylece $a = 0{,}001$ de olsa $a = 100$ de olsa orijin etrafındaki her CCW çemberde integral tam olarak $2\pi$ çıkar.`,
          rule: R`Girdap alanı $\left(\frac{-y}{x^2+y^2}, \frac{x}{x^2+y^2}\right)$ için orijini CCW saran her $C_a$ çemberinde $\oint_{C_a} \mathbf{F}\cdot d\mathbf{r} = 2\pi$ olup yarıçaptan bağımsızdır.`,
          pitfall: R`Yarıçap $a$'nın sonuçta kalacağını düşünüp $2\pi a$ veya $\frac{2\pi}{a}$ yazmak, $\mathbf{r}'(t)$'den gelen $a$ ile $\mathbf{F}(\mathbf{r}(t))$'den gelen $\frac{1}{a}$ çarpanlarının sadeleşmesini gözden kaçırmaktır.`
        },
        {
          title: R`4. Çelişkiyle $D$ üzerinde global potansiyel olmadığını kanıtla`,
          math: R`\mathbf{F} = \nabla f \text{ (tüm } D\text{'de)} \implies \oint_{C_a} \mathbf{F}\cdot d\mathbf{r} = f(A) - f(A) = 0 \quad \text{ama} \quad \oint_{C_a} \mathbf{F}\cdot d\mathbf{r} = 2\pi \ne 0`,
          why: R`Eğer $D = \mathbb{R}^2 \setminus \{(0,0)\}$ üzerinde sürekli ve tek değerli bir $f$ potansiyeli var olsaydı, temel teorem gereği $D$'deki **her** kapalı eğride integral sıfır olmak zorundaydı. $2\pi \ne 0$ sonucu bu varsayımla çelişir; dolayısıyla $\mathbf{F}$ tüm $D$ üzerinde **konservatif değildir**. Bozulmuş olan tek hipotez, $D$'nin basit bağlantılı olmamasıdır.`,
          rule: R`Bir bölgede tek bir kapalı eğride bile $\oint_C \mathbf{F}\cdot d\mathbf{r} \ne 0$ bulunması, alanın o bölgede konservatif **olmadığının** kesin kanıtıdır.`,
          pitfall: R`"O halde $P_y = Q_x$ testi yanlıştır" diye düşünmek hatadır; test doğrudur, yalnızca **basit bağlantılı bölge** ön koşulu olmadan tek başına yeterlilik vermez.`
        },
        {
          title: R`5. Yerel potansiyel $\theta = \arctan(y/x)$ ve $2\pi$ açı sıçramasını yorumla`,
          math: R`f(x,y) = \arctan\!\left(\frac{y}{x}\right) = \theta \quad (x > 0) \implies \nabla\theta = \left(\frac{-y}{x^2+y^2},\; \frac{x}{x^2+y^2}\right) = \mathbf{F}, \qquad \mathbf{F}\cdot d\mathbf{r} = d\theta`,
          why: R`Eğer $(0,0)$'ı saran döngüleri yasaklayıp $\{x > 0\}$ gibi **basit bağlantılı** bir alt bölgeye kısıtlanırsak $\theta = \arctan(y/x)$ kusursuz bir potansiyeldir! Dolayısıyla $\int_C \mathbf{F}\cdot d\mathbf{r} = \int_C d\theta$, eğrinin orijin etrafında taradığı net açı değişimini ölçer. Orijin etrafında bir tam tur atıldığında açı $0$'dan $2\pi$'ye sıçradığı için tek değerli global bir potansiyel kurulamaz.`,
          rule: R`Delikli bir bölgede $P_y = Q_x$ sağlayan bir alan **yerel olarak** (deliği sarmayan basit bağlantılı alt bölgelerde) konservatiftir, ancak delik etrafında dolaşım sıfırdan farklı olabilir.`
        }
      ],
      answerLatex: R`\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x} = \frac{y^2 - x^2}{(x^2+y^2)^2}, \qquad \oint_{C_a} \mathbf{F}\cdot d\mathbf{r} = 2\pi \ne 0 \implies D\text{'de konservatif değil}`,
      takeaway: R`$P_y = Q_x$ eşitliği ancak **basit bağlantılı** (deliksiz) bir bölgede konservatifliği garanti eder. Orijinde tekilliği olan girdap alanı $\left(\frac{-y}{x^2+y^2}, \frac{x}{x^2+y^2}\right) = \nabla\theta$, bu hipotezin neden zorunlu olduğunu gösteren temel karşıörnektir ve bir sonraki derste genişletilmiş Green teoreminin kalbini oluşturur.`,
      followUpCheck: {
        prompt: R`İki karşıt durumu kıyasla: (I) Aynı girdap alanı $\mathbf{F}$ için, sol yarı ekseni dışarıda bırakan basit bağlantılı $U = \mathbb{R}^2 \setminus \{(x,0) : x \le 0\}$ bölgesinde $(1,0)$'dan $(0,1)$'e giden herhangi bir eğride $\int_C \mathbf{F}\cdot d\mathbf{r}$ değeri nedir? (II) Radyal alan $\mathbf{G}(x,y) = \left(\dfrac{x}{x^2+y^2},\; \dfrac{y}{x^2+y^2}\right)$ delikli $D = \mathbb{R}^2 \setminus \{(0,0)\}$ üzerinde konservatif midir?`,
        options: [
          R`(I) $\dfrac{\pi}{2}$ (yerel potansiyel $\theta$ ile $\theta(0,1)-\theta(1,0) = \frac{\pi}{2}-0$); (II) **Evet**, $g(x,y) = \dfrac{1}{2}\ln(x^2+y^2)$ tüm $D$'de tek değerli potansiyel olduğundan $\mathbf{G}$ konservatiftir ve $\oint_{C_a}\mathbf{G}\cdot d\mathbf{r} = 0$'dır.`,
          R`(I) $2\pi$ (çünkü $\mathbf{F}$ hiçbir alt bölgede potansiyele sahip olamaz); (II) Hayır, $D$ delikli olduğundan $D$ üzerindeki hiçbir alan konservatif olamaz.`,
          R`(I) $\dfrac{\pi}{2}$; (II) Hayır, $\mathbf{G}$'nin de $(0,0)$'da tekilliği olduğu için $\oint_{C_a} \mathbf{G}\cdot d\mathbf{r} = 2\pi$ çıkar.`,
          R`(I) $0$; (II) Evet, $g(x,y) = \ln(x^2+y^2)$ potansiyeliyle $\nabla g = \mathbf{G}$ sağlanır.`
        ],
        correctIndex: 0,
        explanation: R`(I) $U$ kesik düzlemi orijini saran kapalı döngülere izin vermediği için **basit bağlantılıdır**; burada kutupsal açı $\theta \in (-\pi, \pi)$ (birinci bölgede $\arctan(y/x)$ ve $(0,1)$'de $\frac{\pi}{2}$) pürüzsüz bir potansiyeldir, dolayısıyla $\int_{(1,0)\to(0,1)} \mathbf{F}\cdot d\mathbf{r} = \frac{\pi}{2} - 0 = \frac{\pi}{2}$. (II) Bölgede delik olması konservatifliği **yasaklamaz**, yalnızca "$P_y = Q_x \Rightarrow$ konservatif" kısayolunu bozar! Gerçekten $g(x,y) = \frac{1}{2}\ln(x^2+y^2)$ tüm $D$'de tek değerli ve $C^1$'dir, $\nabla g = \left(\frac{x}{x^2+y^2}, \frac{y}{x^2+y^2}\right) = \mathbf{G}$ (katsayı $\frac{1}{2}$ kritik!) sağlandığından $\mathbf{G}$ tüm $D$'de konservatiftir ve her kapalı döngüde $0$ verir.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14–15. hafta'
    },

    {
      id: 'lin-13',
      moduleId: 'line-integrals',
      order: 13,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 4,
        sectionTitle: 'Green teoremi ve kapalı eğriyle alan hesabı'
      },
      relatedSections: [3],
      title: R`Çok bağlantılı (delikli) bölgede genişletilmiş Green ve eğri deformasyonu`,
      difficulty: 'zor',
      estimatedMinutes: 12,
      prerequisiteConcept: R`Green teoremi, elips alanı $\pi ab$ ve delikli düzlemdeki girdap integrali ($\oint_{C_a} = 2\pi$).`,
      conceptSummary: R`Kapalı bir elipsin **içinde** $(0,0)$ tekilliği varsa standart Green teoremini doğrudan tüm elips diskine uygulayamazsın; ancak tekilliği küçük bir $C_\varepsilon$ çemberiyle oyup geriye kalan halkasal bölgeye **genişletilmiş Green teoremini** uygulayabilirsin. Bu soruda iç sınırın neden **saat yönünde (CW)** yönlendirildiğini, $\varepsilon$ yarıçapının hesap sonunda nasıl özdeş biçimde sadeleştiğini ve tekilliğin dışarıda vs içeride kalmasının sonucu nasıl belirlediğini kavrayacaksın.`,
      prompt: R`$C$, $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$ elipsinin **saat yönünün tersinde (pozitif yönde)** taranan kapalı eğrisi olmak üzere aşağıdaki kapalı eğrisel integrali genişletilmiş Green teoremiyle hesaplayınız.`,
      promptLatex: R`\oint_C \left[\left(\frac{-y}{x^2+y^2} - 2y\right)dx + \left(\frac{x}{x^2+y^2} + 3x\right)dy\right]`,
      strategyCheck: {
        prompt: R`$(0,0)$ tekilliği $\dfrac{x^2}{9} + \dfrac{y^2}{4} \le 1$ elips diskinin tam içinde yer aldığı için genişletilmiş Green teoremini uygularken küçük $C_\varepsilon: x^2 + y^2 = \varepsilon^2$ ($0 < \varepsilon < 2$) çemberini nasıl seçip yönlendirmeliyiz?`,
        options: [
          R`$(0,0)$ tek bir nokta olduğu için iki katlı integralde alanı sıfırdır; doğrudan tüm elips üzerinde $\iint_E 5\,dA = 30\pi$ alınabilir.`,
          R`Elipsin içinden $x^2 + y^2 < \varepsilon^2$ diskini oyarak $R_\varepsilon$ halka bölgesini kurarız; $R_\varepsilon$'nin solda kalması için dış elips $C$ **CCW**, iç çember $C_\varepsilon$ ise **saat yönünde (CW)** yönlendirilir ve $\oint_C - \oint_{C_\varepsilon^+} = \iint_{R_\varepsilon} (Q_x - P_y)\,dA$ yazılır.`,
          R`İç çember $C_\varepsilon$ de dış elipsle aynı biçimde **CCW** yönlendirilir ve $\oint_C + \oint_{C_\varepsilon^+} = \iint_{R_\varepsilon} (Q_x - P_y)\,dA$ yazılır.`,
          R`Elipsin yarı eksenleri $3$ ve $2$ olduğu için iç çemberin yarıçapı mutlaka $\varepsilon = 3$ seçilmelidir.`
        ],
        correctIndex: 1,
        explanation: R`$(0,0)$ noktasında $P$ ve $Q$ tanımsız (dolayısıyla $C^1$ değil) olduğundan standart Green teoremi elips diskinin tamamına uygulanamaz — bunu yapıp $30\pi$ yazmak $+2\pi$'lik girdap katkısını tamamen kaçırır! Tekilliği elipsin içinde kalan ($0 < \varepsilon < 2$) küçük bir $C_\varepsilon$ çemberiyle oyduğumuzda, halkasal $R_\varepsilon$ bölgesi yürüyüşçünün **solunda** kalması için dış sınır $C$ saat yönünün tersinde (CCW), iç sınır ise **saat yönünde (CW)** gezilmelidir. $C_\varepsilon^+$ pozitif (CCW) çemberi göstermek üzere $\oint_C + \oint_{-C_\varepsilon^+} = \oint_C - \oint_{C_\varepsilon^+} = \iint_{R_\varepsilon}(Q_x - P_y)\,dA$ elde edilir.`
      },
      steps: [
        {
          title: R`1. Tekilliği küçük bir $C_\varepsilon$ çemberiyle oy ve genişletilmiş Green denklemini kur`,
          math: R`\begin{aligned}
R_\varepsilon &= \left\{(x,y) : \frac{x^2}{9} + \frac{y^2}{4} \le 1,\; x^2 + y^2 \ge \varepsilon^2\right\} \quad (0 < \varepsilon < 2) \\
\oint_C (P\,dx + Q\,dy) &- \oint_{C_\varepsilon^+} (P\,dx + Q\,dy) = \iint_{R_\varepsilon} \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dA
\end{aligned}`,
          why: R`Elipsin küçük yarı ekseni $b = 2$ olduğundan $0 < \varepsilon < 2$ seçilen her $C_\varepsilon$ çemberi elipsin kesinlikle içinde kalır. $R_\varepsilon$ bölgesinde $(0,0)$ artık yoktur; yani $P, Q \in C^1(R_\varepsilon)$ sağlanır. İki yatay kesikle $R_\varepsilon$'yi iki basit bağlantılı parçaya bölüp topladığımızda kesikler birbirini götürür ve dış CCW eksi iç CCW ($= \text{dış CCW} + \text{iç CW}$) bağıntısı ortaya çıkar.`,
          rule: R`Çok bağlantılı (delikli) bölgede genişletilmiş Green teoremi: $\oint_{C_{\text{dış}}^+} (P\,dx + Q\,dy) = \iint_{R_\varepsilon} (Q_x - P_y)\,dA + \oint_{C_{\text{iç}}^+} (P\,dx + Q\,dy)$ (her iki eğri de CCW yönlü yazıldığında).`,
          pitfall: R`İç sınır $C_\varepsilon$'yi dış sınır gibi CCW yönlü alıp $\oint_C + \oint_{C_\varepsilon^+} = \iint_{R_\varepsilon}$ yazmak işareti ters çevirir; bu hata aşağıda $\varepsilon^2$ terimlerinin sadeleşmesini bozarak $28\pi - 10\pi\varepsilon^2$ gibi $\varepsilon$'ye bağlı anlamsız bir ifade üretir.`
        },
        {
          title: R`2. Delikli $R_\varepsilon$ bölgesinde skaler rotasyoneli ($Q_x - P_y$) hesapla`,
          math: R`\begin{aligned}
\frac{\partial Q}{\partial x} &= \frac{y^2 - x^2}{(x^2+y^2)^2} + 3, \qquad \frac{\partial P}{\partial y} = \frac{y^2 - x^2}{(x^2+y^2)^2} - 2 \\
\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} &= \left(\frac{y^2 - x^2}{(x^2+y^2)^2} + 3\right) - \left(\frac{y^2 - x^2}{(x^2+y^2)^2} - 2\right) = 5
\end{aligned}`,
          why: R`Önceki derste kanıtladığımız gibi girdap kısmının çapraz türevleri $R_\varepsilon$'nin her noktasında birbirine eşittir ve farkta tamamen silinir. Geriye yalnızca düzgün doğrusal kısım $(-2y, 3x)$'ten gelen sabit $Q_x - P_y = 3 - (-2) = 5$ kalır.`,
          rule: R`Girdap terimi $\left(\frac{-y}{x^2+y^2}, \frac{x}{x^2+y^2}\right)$ delik dışındaki her noktada $Q_x - P_y = 0$ verir; tüm alan katkısı yalnızca düzgün ek terimlerden gelir.`
        },
        {
          title: R`3. $R_\varepsilon$ halkasal elips bölgesindeki iki katlı integrali alandan bul`,
          math: R`\begin{aligned}
\text{Alan}(E) &= \pi a b = \pi \cdot 3 \cdot 2 = 6\pi, \qquad \text{Alan}(D_\varepsilon) = \pi\varepsilon^2 \\
\iint_{R_\varepsilon} 5\,dA &= 5\cdot \text{Alan}(R_\varepsilon) = 5\left(6\pi - \pi\varepsilon^2\right) = 30\pi - 5\pi\varepsilon^2
\end{aligned}`,
          why: R`İntegrand sabit $5$ olduğundan iki katlı integral $5 \times \text{Alan}(R_\varepsilon)$ çarpımına eşittir. $\frac{x^2}{3^2} + \frac{y^2}{2^2} = 1$ elipsinin alanı $\pi(3)(2) = 6\pi$'dir; oyduğumuz diskin alanı $\pi\varepsilon^2$ çıkarılınca $30\pi - 5\pi\varepsilon^2$ elde edilir.`,
          rule: R`$\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ elipsinin alanı $\pi a b$'dir; paydalardaki sayıların ($9$ ve $4$) kareköklerini ($3$ ve $2$) almayı unutma.`,
          pitfall: R`Yarı eksenleri $a = 9, b = 4$ sanıp elips alanını $36\pi$ almak iki katlı integrali $180\pi - 5\pi\varepsilon^2$ ve toplam sonucu $182\pi$ yapar; ayrıca tekilliği yok sayıp direkt $30\pi$ yazmak $+2\pi$'yi kaybettirir.`
        },
        {
          title: R`4. İç çember $C_\varepsilon^+$ üzerindeki eğrisel integrali doğrudan hesapla`,
          math: R`\begin{aligned}
C_\varepsilon^+:\ x &= \varepsilon\cos t,\quad y = \varepsilon\sin t,\quad 0 \le t \le 2\pi \\
\oint_{C_\varepsilon^+} (P\,dx + Q\,dy) &= \int_0^{2\pi} \left[\frac{\varepsilon^2(\sin^2 t + \cos^2 t)}{\varepsilon^2} + \left(2\varepsilon^2\sin^2 t + 3\varepsilon^2\cos^2 t\right)\right]dt \\
&= 2\pi + \varepsilon^2\left(2\pi + 3\pi\right) = 2\pi + 5\pi\varepsilon^2
\end{aligned}`,
          why: R`Elipsin kendisini girdap terimiyle parametrize etmek $\frac{6}{9\cos^2 t + 4\sin^2 t}$ gibi zahmetli bir rasyonel trigonometrik integral doğururdu; oysa küçük çember $C_\varepsilon^+$ üzerinde payda sabit $\varepsilon^2$ olur ve integral bir satırda biter. $\int_0^{2\pi}\sin^2 t\,dt = \int_0^{2\pi}\cos^2 t\,dt = \pi$ olduğundan ikinci kısım tam olarak $5\pi\varepsilon^2$ verir.`,
          rule: R`Eğri deformasyonuyla zor elips/çokgen sınırındaki girdap integralini daima paydası sabit olan küçük bir $C_\varepsilon^+$ çemberine taşı.`,
          pitfall: R`$C_\varepsilon^+$ üzerinde yalnızca girdap kısmını ($2\pi$) hesaplayıp düzgün $(-2y, 3x)$ kısmını ($+5\pi\varepsilon^2$) ihmal edersen $\varepsilon^2$ terimi sadeleşmez; her iki parçayı da aynı integralde tut (veya $\varepsilon \to 0^+$ limitini al).`
        },
        {
          title: R`5. İki terimi birleştir, $\pm 5\pi\varepsilon^2$ iptalini gör ve doğrusal ayrıştırmayla doğrula`,
          math: R`\oint_C (P\,dx + Q\,dy) = \left(30\pi - 5\pi\varepsilon^2\right) + \left(2\pi + 5\pi\varepsilon^2\right) = 32\pi`,
          why: R`Keyfi seçtiğimiz yardımcı yarıçap $\varepsilon$ içeren $-5\pi\varepsilon^2$ ve $+5\pi\varepsilon^2$ terimleri özdeş biçimde birbirini yok eder — bu, hem iç sınır yönünün hem de tüm katsayıların kusursuz tuttuğunun en güçlü cebirsel kanıtıdır! Hızlı ikinci yol (doğrusal parçalama): girdap kısmı eğri deformasyonuyla $2\pi$, düzgün $(-2y, 3x)$ kısmı standart Green ile $5\cdot 6\pi = 30\pi$, toplam $2\pi + 30\pi = 32\pi$.`,
          rule: R`Genişletilmiş Green hesabında yardımcı $\varepsilon$ yarıçapı son sonuçta **mutlaka** yok olmalıdır; $\varepsilon$ kalıyorsa iç sınırın yönünde veya bir katsayıda kesin hata vardır.`
        }
      ],
      answerLatex: R`\oint_C \left[\left(\frac{-y}{x^2+y^2} - 2y\right)dx + \left(\frac{x}{x^2+y^2} + 3x\right)dy\right] = 32\pi`,
      takeaway: R`Kapalı bir eğrinin içinde izole bir tekillik bulunduğunda standart Green yerine **genişletilmiş Green** uygula: tekilliği saat yönünde küçük bir $C_\varepsilon$ çemberiyle oy, $\oint_C = \iint_{R_\varepsilon}(Q_x - P_y)\,dA + \oint_{C_\varepsilon^+}$ yaz ve $\varepsilon$'nin tam olarak sadeleştiğini gör.`,
      followUpCheck: {
        prompt: R`Tekilliği $(2, 1)$ noktasına kaydırılmış girdap alanı $\mathbf{H}(x,y) = \left(\dfrac{-(y-1)}{(x-2)^2 + (y-1)^2},\; \dfrac{x-2}{(x-2)^2 + (y-1)^2}\right)$ için iki ayrı CCW kapalı eğride değerleri bulun: (I) birim çember $C_1: x^2 + y^2 = 1$; (II) büyük kare $C_2 = \partial([-5, 5]^2)$.`,
        options: [
          R`(I) $2\pi$ ve (II) $2\pi$`,
          R`(I) $0$ ve (II) $0$`,
          R`(I) $0$ ve (II) $2\pi$`,
          R`(I) $2\pi$ ve (II) $0$`
        ],
        correctIndex: 2,
        explanation: R`$\mathbf{H}$ alanının tek tekilliği $(2, 1)$ noktasındadır ve bunun dışındaki her noktada $Q_x - P_y = 0$ sağlanır. (I) $2^2 + 1^2 = 5 > 1$ olduğundan $(2,1)$ tekilliği $C_1: x^2+y^2=1$ birim diskinin **dışında** kalır; dolayısıyla $\mathbf{H}$ disk üzerinde tamamen $C^1$'dir ve standart Green teoremi doğrudan $\oint_{C_1}\mathbf{H}\cdot d\mathbf{r} = \iint_{D_1} 0\,dA = 0$ verir. (II) $-5 < 2 < 5$ ve $-5 < 1 < 5$ olduğundan $(2,1)$ tekilliği $[-5,5]^2$ karesinin **içinde** kalır; genişletilmiş Green teoremi $C_2$ karesini $(2,1)$ merkezli küçük bir CCW çembere ($x = 2 + \varepsilon\cos t,\ y = 1 + \varepsilon\sin t$) deforme eder ve değer $\int_0^{2\pi} 1\,dt = 2\pi$ çıkar.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 15. hafta'
    },

    {
      id: 'lin-14',
      moduleId: 'line-integrals',
      order: 14,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 2,
        sectionTitle: 'Eğrisel integrallerin temel teoremi ve yoldan bağımsızlık'
      },
      relatedSections: [1, 3, 4],
      title: R`Büyük karar sentezi: alanı parçalama ($\mathbf{F} = \nabla f + \mathbf{G}$) ve 4 yöntem seçimi`,
      difficulty: 'zor',
      estimatedMinutes: 13,
      prerequisiteConcept: R`Potansiyel fonksiyon inşası, temel teorem, doğrudan parametrizasyon ve açık eğriyi kapatarak Green uygulama.`,
      conceptSummary: R`Final sınavının en yüksek seviyeli becerisi, karşına gelen bir eğrisel integralde 4 araçtan (**Doğrudan parametrizasyon / Temel teorem / Green / Parçalama veya kapatma**) hangisinin kilidi açacağını saniyeler içinde seçmektir. Bu final sentezinde **açık** bir çeyrek çember üzerinde konservatif olmayan ama $e^{x^2}$ yüzünden doğrudan çözülemeyen bir alanı $\mathbf{F} = \nabla f + \mathbf{G}$ biçiminde parçalayarak çözecek ve sonucu eksenlerle kapatma + Green yöntemiyle ikinci kez bağımsız olarak doğrulayacaksın.`,
      prompt: R`$C$, $\mathbf{r}(t) = (2\cos t,\; 2\sin t)$ ($0 \le t \le \dfrac{\pi}{2}$) ile verilen **açık** çeyrek çember yayı olmak üzere aşağıdaki vektör eğrisel integralini alanı uygun biçimde parçalayarak hesaplayınız.`,
      promptLatex: R`\int_C \left[\left(2xy e^{x^2} + \cos y - y\right)dx + \left(e^{x^2} - x\sin y + 2y + 2x\right)dy\right]`,
      strategyCheck: {
        prompt: R`Bu soruda $C$ eğrisi **açık**, alan konservatif değil ($Q_x - P_y = 3 \ne 0$) ve $2xye^{x^2}\,dx$ doğrudan parametrizasyonda ilkelsiz $e^{4\cos^2 t}$ üretiyor. İntegrali temizce açan en güçlü yapısal hamle hangisidir?`,
        options: [
          R`Çapraz türevde birbirini götüren karmaşık terimleri $\mathbf{F}_1 = \nabla(y e^{x^2} + x\cos y + y^2)$ konservatif parçasına ayırıp uç noktalardan ($f(B)-f(A)$) hesaplamak, geriye kalan basit doğrusal $\mathbf{G} = (-y, 2x)$ parçasını $C$ üzerinde doğrudan integre etmek.`,
          R`$Q_x - P_y = 3$ sabit çıktığı için çeyrek diskin alanı $\pi$ ile doğrudan çarpıp Green teoremiyle $3\pi$ yazmak.`,
          R`$x = 2\cos t,\ y = 2\sin t$ dönüşümünü tüm ifadeye doğrudan yerleştirip $e^{4\cos^2 t}$ terimini kısmi integralle açmak.`,
          R`$-y\,dx + 2x\,dy$ doğrusal terimlerini ihmal edip yalnızca $e^{x^2}$ ve $\cos y$ içeren kısmın potansiyel farkını almak.`
        ],
        correctIndex: 0,
        explanation: R`$Q_x - P_y$ hesaplandığında $2x e^{x^2} - \sin y$ terimlerinin birebir yok olup geriye yalnızca $2 - (-1) = 3$ kalması bize altın bir ipucu verir: tüm karmaşık terimler **konservatif** bir $\mathbf{F}_1 = \nabla f$ parçasını oluşturuyor, dönmeyi üreten tek parça ise minik doğrusal $\mathbf{G} = (-y, 2x)$ alanıdır! Böylece $\int_C \mathbf{F}\cdot d\mathbf{r} = \left(f(B)-f(A)\right) + \int_C \mathbf{G}\cdot d\mathbf{r}$ toplamıyla sorun tek hamlede çözülür. (Açık eğriye doğrudan Green uygulayıp $3\pi$ yazmak $+4$'lük potansiyel farkını tamamen kaybeder!)`
      },
      steps: [
        {
          title: R`1. Dörtlü yöntem teşhisi yap: $Q_x - P_y$ ile sadeleşen çekirdeği teşhis et`,
          math: R`\begin{aligned}
\frac{\partial P}{\partial y} &= 2x e^{x^2} - \sin y - 1, \qquad \frac{\partial Q}{\partial x} = 2x e^{x^2} - \sin y + 2 \\
\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} &= \left(2x e^{x^2} - \sin y + 2\right) - \left(2x e^{x^2} - \sin y - 1\right) = 3 \ne 0
\end{aligned}`,
          why: R`Önce üç standart yöntemi test ediyoruz: (1) Doğrudan parametrizasyon $e^{4\cos^2 t}$ yüzünden tıkanır. (2) $Q_x - P_y = 3 \ne 0$ olduğundan alanın tamamı konservatif değildir. (3) $C$ açık yay olduğu için doğrudan Green uygulanamaz. Fakat $2x e^{x^2} - \sin y$ ifadesinin $P_y$ ve $Q_x$'te özdeş çıkması, alanın $\mathbf{F} = \nabla f + \mathbf{G}$ biçiminde ikiye ayrılabileceğini ele verir.`,
          rule: R`$Q_x - P_y$ farkında korkutucu terimler sadeleşip geriye küçük bir kalıntı bırakıyorsa, alanı $\mathbf{F} = \mathbf{F}_{\text{konservatif}} + \mathbf{G}_{\text{basit}}$ şeklinde lineer olarak parçala.`,
          pitfall: R`Açık bir çeyrek çembere doğrudan Green uygulayıp $\iint_D 3\,dA = 3\pi$ yazmak, eğriyi kapatan eksen parçalarının katkısı olan $+4$'ü tamamen gözden kaçırır.`
        },
        {
          title: R`2. Alanı $\mathbf{F} = \mathbf{F}_1 + \mathbf{G}$ olarak ayır ve $\mathbf{F}_1$ için potansiyel $f$'yi kur`,
          math: R`\begin{aligned}
\mathbf{F}_1 &= \left(2xy e^{x^2} + \cos y,\; e^{x^2} - x\sin y + 2y\right), \qquad \mathbf{G} = (-y,\; 2x) \\
f(x,y) &= \int \left(2xy e^{x^2} + \cos y\right)dx = y e^{x^2} + x\cos y + g(y) \\
f_y &= e^{x^2} - x\sin y + g'(y) \stackrel{!}{=} e^{x^2} - x\sin y + 2y \implies g(y) = y^2 \\
f(x,y) &= y e^{x^2} + x\cos y + y^2
\end{aligned}`,
          why: R`$-y$ ve $+2x$ terimlerini $\mathbf{G}$'ye ayırdığımızda kalan $\mathbf{F}_1$ tüm $\mathbb{R}^2$'de $(P_1)_y = (Q_1)_x$ koşulunu sağlar. $x$'e göre integralde $(e^{x^2})_x = 2x e^{x^2}$ zincir kuralı $y e^{x^2}$'yi anında verir; $y$-türeviyle eşleştirme ise $+2y$ teriminden $g(y) = y^2$'yi yakalar.`,
          rule: R`Parçalama sonrası mutlaka $\nabla f = \mathbf{F}_1$ ve $\mathbf{F}_1 + \mathbf{G} = \mathbf{F}$ toplam kontrolünü yaparak hiçbir terimin (örneğin $+2y$) kaybolmadığını doğrula.`,
          pitfall: R`$Q_1$ içindeki $+2y$ terimini unutup $f(x,y) = y e^{x^2} + x\cos y$ yazmak, $f(0,2)$ değerini $4$ birim eksik çıkarır ve konservatif işin tamamını $0$'a düşürür!`
        },
        {
          title: R`3. Konservatif $\mathbf{F}_1$ parçasını uç noktalardan $f(B) - f(A)$ ile hesapla`,
          math: R`\begin{aligned}
A &= \mathbf{r}(0) = (2,\, 0), \qquad B = \mathbf{r}\!\left(\frac{\pi}{2}\right) = (0,\, 2) \\
\int_C \mathbf{F}_1 \cdot d\mathbf{r} &= f(0,2) - f(2,0) = \left(2 e^0 + 0\cdot\cos 2 + 2^2\right) - \left(0\cdot e^4 + 2\cos 0 + 0^2\right) \\
&= (2 + 0 + 4) - (0 + 2 + 0) = 6 - 2 = 4
\end{aligned}`,
          why: R`Başlangıç ve bitiş noktaları eksenler üzerinde olduğu için korkutucu $e^4$ ve $\cos 2$ ifadeleri sıfırla çarpılıp kaybolur; yalnızca $e^0 = 1$ ve $\cos 0 = 1$ kalır. Böylece karmaşık parçanın tüm eğri boyunca katkısı sade bir $4$ tam sayısıdır.`,
          rule: R`Konservatif parçada eğrinin şekli önemini yitirir: yalnızca $A = \mathbf{r}(a)$, $B = \mathbf{r}(b)$ uç noktalarını bul ve $f(B) - f(A)$ farkını al.`,
          pitfall: R`$y = 0$ diye $f(2,0) = 0$ sanmak ($2\cos 0 = 2$ terimini unutmak) sonucu $3\pi + 6$'ya şişirir; $f(A) - f(B)$ sırasını ters almak ise $3\pi - 4$ verir.`
        },
        {
          title: R`4. Basit doğrusal kalıntı $\mathbf{G} = (-y, 2x)$'i $C$ üzerinde doğrudan integre et`,
          math: R`\begin{aligned}
\mathbf{r}(t) &= (2\cos t,\, 2\sin t),\quad \mathbf{r}'(t) = (-2\sin t,\, 2\cos t),\quad 0 \le t \le \frac{\pi}{2} \\
\int_C \mathbf{G}\cdot d\mathbf{r} &= \int_0^{\pi/2} \left[(-2\sin t)(-2\sin t) + (4\cos t)(2\cos t)\right]dt \\
&= \int_0^{\pi/2} \left(4\sin^2 t + 8\cos^2 t\right)dt = \int_0^{\pi/2} \left(6 + 2\cos 2t\right)dt = \left[6t + \sin 2t\right]_0^{\pi/2} = 3\pi \\
\int_C \mathbf{F}\cdot d\mathbf{r} &= 4 + 3\pi = 3\pi + 4
\end{aligned}`,
          why: R`Geriye kalan $\mathbf{G} = (-y, 2x)$ yalnızca birinci dereceden bir alandır. $4\sin^2 t + 8\cos^2 t = 4 + 4\cos^2 t = 6 + 2\cos 2t$ özdeşliği (veya $\int_0^{\pi/2}\sin^2 t\,dt = \int_0^{\pi/2}\cos^2 t\,dt = \frac{\pi}{4}$) integrali tek satırda $3\pi$ olarak verir; iki parçanın toplamı $3\pi + 4$ olur.`,
          rule: R`Lineerlik gereği $\int_C (\mathbf{F}_1 + \mathbf{G})\cdot d\mathbf{r} = \int_C \mathbf{F}_1\cdot d\mathbf{r} + \int_C \mathbf{G}\cdot d\mathbf{r}$ olup her parçaya en uygun araç ayrı ayrı uygulanabilir.`
        },
        {
          title: R`5. Bağımsız ikinci yöntemle (eksenlerle kapatma + Green) çapraz doğrulama yap`,
          math: R`\begin{aligned}
C_2:\ (0,2)\to(0,0)\ (x=0,dx=0) &\implies \int_{C_2} \mathbf{F}\cdot d\mathbf{r} = \int_2^0 (1 + 2y)\,dy = \left[y + y^2\right]_2^0 = -6 \\
C_3:\ (0,0)\to(2,0)\ (y=0,dy=0) &\implies \int_{C_3} \mathbf{F}\cdot d\mathbf{r} = \int_0^2 \cos 0\,dx = 2 \\
\oint_{C+C_2+C_3} \mathbf{F}\cdot d\mathbf{r} = \iint_D 3\,dA = 3\pi &\implies \int_C \mathbf{F}\cdot d\mathbf{r} = 3\pi - (-6) - 2 = 3\pi + 4
\end{aligned}`,
          why: R`Aynı integrali bambaşka bir araçla — çeyrek çemberi $y$- ve $x$-eksenleri boyunca kapatıp Green teoremini uygulayarak — hesapladığımızda da birebir $3\pi + 4$ buluyoruz! Dikkat et: $-\int_{C_2} - \int_{C_3} = -(-6) - 2 = +4$ değeri tam olarak $\mathbf{F}_1$'in potansiyel farkıdır; çünkü $\mathbf{G} = (-y, 2x)$ eksenler boyunca sıfır iş yapar ($x=0$ veya $y=0$)!`,
          rule: R`Finalde iki farklı aracın (Parçalama $\mathbf{F} = \nabla f + \mathbf{G}$ ile Kapatma + Green) aynı sonucu vermesi, işlem ve işaret hatası riskini sıfıra indirir.`
        }
      ],
      answerLatex: R`\int_C \left[\left(2xy e^{x^2} + \cos y - y\right)dx + \left(e^{x^2} - x\sin y + 2y + 2x\right)dy\right] = 3\pi + 4`,
      takeaway: R`Eğrisel integral karar matrisini aklında tut: (1) Basit bağlantılı bölgede $P_y = Q_x$ ise **Temel Teorem**; (2) Kapalı CCW ve $C^1$ ise **Green**; (3) Kapalı ama içeride tekillik varsa **Genişletilmiş Green**; (4) Açık ve $Q_x - P_y$ basit ama integrand zor ise **$\mathbf{F} = \nabla f + \mathbf{G}$ parçalama** veya **eksenle kapatma + Green**; (5) Açık, basit ve konservatif değilse **doğrudan parametrizasyon**.`,
      followUpCheck: {
        prompt: R`4 yöntem karar matrisini tek seferde test et — aşağıdaki dört integralin en uygun yöntemle elde edilen doğru değerleri sırasıyla hangisidir? (I) $(0,0)$'dan $(1,2)$'ye karmaşık bir spiral boyunca $\int_C (2xy\,dx + x^2\,dy)$; (II) $C^1$ bir alanda $Q_x - P_y = 3$ iken $x^2+y^2=9$ (CCW) çemberi boyunca $\oint_C (P\,dx + Q\,dy)$; (III) $y = x^2$ açık parabolü boyunca $(0,0)\to(1,1)$ için $\int_C (y\,dx - x\,dy)$; (IV) $(0,0)$'ı çevreleyen $\frac{x^2}{4}+\frac{y^2}{9}=1$ (CCW) elipsi boyunca $\oint_C \frac{-y\,dx + x\,dy}{x^2+y^2}$.`,
        options: [
          R`(I) $2$ (Temel Teorem), (II) $9\pi$ (Green), (III) $-\dfrac{1}{3}$ (Doğrudan), (IV) $0$ (Green)`,
          R`(I) $2$ (Temel Teorem), (II) $27\pi$ (Green), (III) $-\dfrac{1}{3}$ (Doğrudan), (IV) $2\pi$ (Genişletilmiş Green)`,
          R`(I) $4$ (Temel Teorem), (II) $27\pi$ (Green), (III) $+\dfrac{1}{3}$ (Doğrudan), (IV) $2\pi$ (Genişletilmiş Green)`,
          R`(I) $2$ (Temel Teorem), (II) $27\pi$ (Green), (III) $-1$ (Doğrudan), (IV) $6\pi$ (Genişletilmiş Green)`
        ],
        correctIndex: 1,
        explanation: R`(I) $P_y = 2x = Q_x$ tüm $\mathbb{R}^2$'de sağlanır; potansiyel $f(x,y) = x^2 y$ ile spiral ne kadar karmaşık olursa olsun $f(1,2) - f(0,0) = 1^2\cdot 2 - 0 = 2$ (Temel Teorem). (II) Kapalı CCW ve içeride $C^1$ olduğundan Green teoremi $3\cdot \pi(3^2) = 27\pi$ verir ($r=3$, alan $9\pi$). (III) Açık, konservatif değil ($Q_x - P_y = -2$) ve basit polinom olduğundan doğrudan $x = t, y = t^2$ ($0 \le t \le 1$) yazılır: $\int_0^1 (t^2 - t\cdot 2t)\,dt = \int_0^1 (-t^2)\,dt = -\frac{1}{3}$. (IV) Kapalı CCW elips $(0,0)$ tekilliğini içine aldığı için standart Green ($0$) geçersizdir; genişletilmiş Green / eğri deformasyonu ile değer $2\pi$ bulunur.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14–15. hafta'
    },

    {
      id: 'lin-15',
      moduleId: 'line-integrals',
      order: 15,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 0,
        sectionTitle: 'Eğrilerin parametrizasyonu ve skaler eğrisel integral'
      },
      title: R`Doğru Parçası Üzerinde Skaler İntegral: $\mathbf{r}(t) = (1 - t)A + tB$ Kalıbı`,
      difficulty: 'kolay',
      estimatedMinutes: 5,
      prerequisiteConcept: R`Doğru parçasının parametrizasyonu, $ds = |\mathbf{r}'(t)|\,dt$ ve vektör uzunluğu.`,
      conceptSummary: R`Skaler eğrisel integralde eğriyi parametrize eder, integrandı $t$ cinsinden yazar ve $ds$ yerine **sürat** $|\mathbf{r}'(t)|\,dt$ koyarsın. Doğru parçasında sürat sabittir ve parçanın uzunluğuna eşittir ($t \in [0,1]$ ise).`,
      prompt: R`$C$, $(0,0)$ noktasından $(3,4)$ noktasına giden doğru parçası olmak üzere aşağıdaki skaler eğrisel integrali hesaplayınız.`,
      promptLatex: R`\int_C (x + y)\,ds, \qquad C:\ (0,0) \to (3,4) \text{ doğru parçası}`,
      strategyCheck: {
        prompt: R`Doğru parametrizasyon ve $ds$ hangisidir?`,
        options: [
          R`$\mathbf{r}(t) = (3t, 4t)$, $0 \le t \le 1$, $ds = dt$`,
          R`$\mathbf{r}(t) = (3t, 4t)$, $0 \le t \le 1$, $ds = 7\,dt$`,
          R`$\mathbf{r}(t) = (3t, 4t)$, $0 \le t \le 1$, $ds = 5\,dt$`,
          R`$\mathbf{r}(t) = (t, 4t)$, $0 \le t \le 3$, $ds = \sqrt{17}\,dt$`
        ],
        correctIndex: 2,
        explanation: R`$\mathbf{r}'(t) = (3,4)$, $|\mathbf{r}'(t)| = \sqrt{9 + 16} = 5$. İlk seçenek süratı unutur, ikincisi bileşenleri toplar, sonuncusu $(3,12)$ noktasına giden yanlış bir doğru çizer.`
      },
      steps: [
        {
          title: '1. Doğru parçasını parametrize et',
          math: R`\mathbf{r}(t) = (1 - t)(0,0) + t(3,4) = (3t,\ 4t),\qquad 0 \le t \le 1`,
          why: R`$t = 0$'da başlangıç, $t = 1$'de bitiş noktasına ulaşan doğrusal parametrizasyon en güvenli kalıptır.`,
          rule: R`$A$'dan $B$'ye doğru parçası: $\mathbf{r}(t) = A + t(B - A)$, $0 \le t \le 1$.`
        },
        {
          title: R`2. Sürati bul: $ds = |\mathbf{r}'(t)|\,dt$`,
          math: R`\mathbf{r}'(t) = (3,\ 4),\qquad |\mathbf{r}'(t)| = \sqrt{3^2 + 4^2} = 5 \implies ds = 5\,dt`,
          why: R`$ds$ yay uzunluğu elemanıdır; parametre $dt$ kadar ilerlediğinde eğri üzerinde $|\mathbf{r}'|\,dt$ kadar yol alınır.`,
          rule: R`Skaler eğrisel integralde $ds = \sqrt{x'(t)^2 + y'(t)^2}\,dt$.`,
          pitfall: R`$ds$ yerine $dt$ yazmak sonucu $5$ kat küçültür; parçanın uzunluğu $5$ olduğu için bu fark büyüktür.`
        },
        {
          title: '3. İntegrali hesapla',
          math: R`\int_C (x + y)\,ds = \int_0^1 (3t + 4t)\cdot 5\,dt = 35\int_0^1 t\,dt = \frac{35}{2}`,
          why: R`İntegrand $x + y = 7t$; süratle çarpıp $[0,1]$ üzerinde integre ederiz.`,
          rule: R`$\int_C f\,ds = \int_a^b f(\mathbf{r}(t))\,|\mathbf{r}'(t)|\,dt$.`,
          pitfall: R`Skaler integralde $ds$ yerine $dx$ ve $dy$ kullanıp $\int (x + y)(dx + dy)$ hesaplamak, vektör integraliyle karıştırmaktır.`
        },
        {
          title: '4. Ortalama değer ile sağla',
          math: R`f_{\text{ort}} = \frac{1}{L}\int_C f\,ds = \frac{35/2}{5} = \frac{7}{2} = f\left(\tfrac{3}{2}, 2\right)`,
          why: R`Doğrusal bir fonksiyonun doğru parçası üzerindeki ortalaması orta noktadaki değeridir: $\frac{3}{2} + 2 = \frac{7}{2}$.`,
          rule: R`$\int_C f\,ds = f_{\text{ort}}\cdot L$; doğrusal $f$ için $f_{\text{ort}}$ orta noktadaki değerdir.`
        }
      ],
      answerLatex: R`\int_C (x + y)\,ds = \frac{35}{2}`,
      takeaway: R`Skaler eğrisel integral = parametrize et + integrandı $t$ ile yaz + sürat ile çarp. Doğru parçasında sürat, parça uzunluğudur.`,
      followUpCheck: {
        prompt: R`$\mathbf{r}(t) = (\cos t,\ \sin t,\ t)$, $0 \le t \le 2\pi$ helisinin uzunluğu kaçtır?`,
        options: [
          R`$2\pi$`,
          R`$2\pi\sqrt{2}$`,
          R`$4\pi$`,
          R`$\sqrt{1 + 4\pi^2}$`
        ],
        correctIndex: 1,
        explanation: R`$|\mathbf{r}'(t)| = \sqrt{\sin^2 t + \cos^2 t + 1} = \sqrt{2}$, uzunluk $\int_0^{2\pi}\sqrt{2}\,dt = 2\pi\sqrt{2}$. $2\pi$ yalnızca çemberin çevresidir; $z$-bileşeni unutulmuştur.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14. hafta'
    },

    {
      id: 'lin-16',
      moduleId: 'line-integrals',
      order: 16,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 1,
        sectionTitle: 'Vektör alanları ve vektör eğrisel integrali'
      },
      title: R`Parabol Boyunca İş: $\int_C y\,dx + x^2\,dy$ ve Yön Değişince İşaret`,
      difficulty: 'kolay',
      estimatedMinutes: 5,
      prerequisiteConcept: R`Vektör eğrisel integrali $\int_C P\,dx + Q\,dy$, $dx = x'(t)\,dt$ ve $dy = y'(t)\,dt$.`,
      conceptSummary: R`Vektör eğrisel integralinde $ds$ yoktur; $dx$ ve $dy$ parametrizasyonun türevlerinden gelir. Bu integral eğrinin **yönüne** bağlıdır: yön ters çevrilirse işaret değişir.`,
      prompt: R`$C$, $y = x^2$ parabolü üzerinde $(0,0)$'dan $(1,1)$'e giden yay olmak üzere aşağıdaki integrali hesaplayınız.`,
      promptLatex: R`\int_C \left(y\,dx + x^2\,dy\right), \qquad C:\ y = x^2,\ (0,0) \to (1,1)`,
      strategyCheck: {
        prompt: R`$x = t$, $y = t^2$ parametrizasyonu ile integral neye dönüşür?`,
        options: [
          R`$\int_0^1 \left(t^2 + 2t^3\right)dt$`,
          R`$\int_0^1 \left(t^2 + t^2\right)dt$`,
          R`$\int_0^1 \left(t^2 + t^2\right)\sqrt{1 + 4t^2}\,dt$`,
          R`$\int_0^1 \left(t + 2t^3\right)dt$`
        ],
        correctIndex: 0,
        explanation: R`$dx = dt$, $dy = 2t\,dt$: $y\,dx = t^2\,dt$, $x^2\,dy = t^2\cdot 2t\,dt$. İkinci seçenek $dy$'yi $dt$ sanır, üçüncüsü skaler integralin $ds$ çarpanını karıştırır, dördüncüsü $y = t^2$ yerine $y = t$ yazar.`
      },
      steps: [
        {
          title: '1. Eğriyi yönüyle birlikte parametrize et',
          math: R`x = t,\quad y = t^2,\qquad 0 \le t \le 1 \quad (t: 0 \to 1)`,
          why: R`$y = f(x)$ biçimli eğrilerde $x = t$ seçmek en doğrudan yoldur. $t$ artarken eğri $(0,0)$'dan $(1,1)$'e gider; yön doğrudur.`,
          rule: R`Vektör eğrisel integralinde parametrenin artış yönü, eğrinin verilen yönüyle aynı olmalıdır.`
        },
        {
          title: R`2. $dx$ ve $dy$'yi yaz`,
          math: R`dx = dt,\qquad dy = 2t\,dt \implies y\,dx + x^2\,dy = t^2\,dt + t^2\cdot 2t\,dt`,
          why: R`$dx$ ve $dy$, $x(t)$ ve $y(t)$'nin diferansiyelleridir. İntegrandı tamamen $t$ cinsinden yazarız.`,
          rule: R`$\int_C P\,dx + Q\,dy = \int_a^b \bigl[P(\mathbf{r}(t))x'(t) + Q(\mathbf{r}(t))y'(t)\bigr]dt$.`,
          pitfall: R`$dy$'yi $dt$ olarak bırakmak ($y'(t) = 2t$ çarpanını unutmak) sonucu $\frac{2}{3}$ yapar.`
        },
        {
          title: '3. Hesapla',
          math: R`\int_0^1 \left(t^2 + 2t^3\right)dt = \frac{1}{3} + \frac{1}{2} = \frac{5}{6}`,
          why: R`Basit polinom integrali.`,
          rule: R`Vektör eğrisel integralinde $ds$ ya da sürat çarpanı **yoktur**.`,
          pitfall: R`Skaler integral alışkanlığıyla $\sqrt{1 + 4t^2}$ süratini eklemek, iş integralinde yanlıştır.`
        }
      ],
      answerLatex: R`\int_C \left(y\,dx + x^2\,dy\right) = \frac{5}{6}`,
      takeaway: R`Vektör integralinde $dx = x'\,dt$, $dy = y'\,dt$ yaz; sürat çarpanı ekleme ve yönün parametreyle uyumlu olduğunu kontrol et.`,
      followUpCheck: {
        prompt: R`Aynı parabol $(1,1)$'den $(0,0)$'a doğru ($-C$) dolaşılırsa integral kaç olur?`,
        options: [
          R`$\dfrac{5}{6}$`,
          R`$0$`,
          R`$-\dfrac{5}{6}$`,
          R`$\dfrac{6}{5}$`
        ],
        correctIndex: 2,
        explanation: R`Vektör eğrisel integralinde $\int_{-C} = -\int_C$ olduğundan sonuç $-\frac{5}{6}$'dır. Skaler integral ($ds$ ile) ise yönden bağımsızdır; bu fark sınavlarda sıkça sorulur.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14. hafta'
    },

    {
      id: 'lin-17',
      moduleId: 'line-integrals',
      order: 17,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 2,
        sectionTitle: 'Eğrisel integrallerin temel teoremi ve yoldan bağımsızlık'
      },
      relatedSections: [3],
      title: R`Karmaşık Uzay Eğrisini Atlamak: 3B Gradyan Alanında Uç Nokta Farkı`,
      difficulty: 'orta',
      estimatedMinutes: 7,
      prerequisiteConcept: R`Eğrisel integrallerin temel teoremi $\int_C \nabla f\cdot d\mathbf{r} = f(B) - f(A)$ ve 3B potansiyel bulma.`,
      conceptSummary: R`Alan bir gradyan alanıysa eğri ne kadar karmaşık olursa olsun integral yalnızca uç noktalara bağlıdır. Bu derste parametrizasyonla hesaplanması çok zahmetli bir eğriyi potansiyel fonksiyonla tek satırda geçeceksin.`,
      prompt: R`$C$, $\mathbf{r}(t) = \left(t^2,\ \sin\frac{\pi t}{2},\ t^3\right)$, $0 \le t \le 1$ eğrisi olmak üzere aşağıdaki integrali hesaplayınız.`,
      promptLatex: R`\int_C \mathbf{F}\cdot d\mathbf{r}, \qquad \mathbf{F}(x,y,z) = \left(y^2 + z e^x,\ 2xy,\ e^x\right), \qquad \mathbf{r}(t) = \left(t^2,\ \sin\tfrac{\pi t}{2},\ t^3\right)`,
      strategyCheck: {
        prompt: R`Bu integrale en verimli yaklaşım hangisidir?`,
        options: [
          R`Parametrizasyonu doğrudan yerine koyup $\int_0^1$ integralini hesaplamak.`,
          R`Green teoremini uygulamak.`,
          R`$\nabla\times\mathbf{F} = \mathbf{0}$ olduğunu gösterip potansiyel $f$ bulmak ve $f(B) - f(A)$ hesaplamak.`,
          R`Eğrinin uzunluğunu bulup ortalama kuvvetle çarpmak.`
        ],
        correctIndex: 2,
        explanation: R`Doğrudan yerine koyma $e^{t^2}t^3$ ve $\sin^2$ içeren zor integraller üretir. Green teoremi düzlemde kapalı eğriler içindir; burada eğri 3B ve açıktır. Alan konservatif olduğu için temel teorem en kısa yoldur.`
      },
      steps: [
        {
          title: '1. Konservatiflik testi',
          math: R`\nabla\times\mathbf{F} = \left(R_y - Q_z,\ P_z - R_x,\ Q_x - P_y\right) = \left(0 - 0,\ e^x - e^x,\ 2y - 2y\right) = \mathbf{0}`,
          why: R`$\mathbf{F}$ tüm $\mathbb{R}^3$'te tanımlı ve sürekli türevlidir; rotasyonel sıfır olduğu için alan konservatiftir.`,
          rule: R`$\mathbb{R}^3$ gibi basit bağlantılı bölgede $\nabla\times\mathbf{F} = \mathbf{0} \iff \mathbf{F} = \nabla f$.`,
          pitfall: R`Yalnızca $Q_x = P_y$ kontrolü yapıp diğer iki bileşeni atlamak 3B'de yetersizdir.`
        },
        {
          title: R`2. Potansiyel $f$'yi bul`,
          math: R`f = \int \left(y^2 + z e^x\right)dx = xy^2 + z e^x + g(y,z); \quad f_y = 2xy + g_y = 2xy \implies g_y = 0; \quad f_z = e^x + g_z = e^x \implies g = C`,
          why: R`Önce $P$'yi $x$'e göre integre eder, sonra $f_y = Q$ ve $f_z = R$ eşleştirmeleriyle eksik parçayı buluruz.`,
          rule: R`Potansiyel bulurken her adımda "integral sabiti" diğer değişkenlerin fonksiyonudur.`,
          pitfall: R`$z e^x$ terimini $x$'e göre integre ederken $z$'yi değişken sanıp $\frac{z^2}{2}e^x$ yazmak.`
        },
        {
          title: '3. Uç noktaları bul',
          math: R`A = \mathbf{r}(0) = (0,\ 0,\ 0),\qquad B = \mathbf{r}(1) = \left(1,\ \sin\tfrac{\pi}{2},\ 1\right) = (1,\ 1,\ 1)`,
          why: R`Temel teorem yalnızca başlangıç ve bitiş noktalarını ister; aradaki yolun şekli önemsizdir.`,
          rule: R`$A = \mathbf{r}(a)$, $B = \mathbf{r}(b)$.`
        },
        {
          title: '4. Sonucu yaz',
          math: R`\int_C \mathbf{F}\cdot d\mathbf{r} = f(1,1,1) - f(0,0,0) = \left(1 + e\right) - \left(0 + 0\right) = 1 + e`,
          why: R`$f(1,1,1) = 1\cdot 1^2 + 1\cdot e^1 = 1 + e$; $f(0,0,0) = 0 + 0\cdot e^0 = 0$.`,
          rule: R`$\int_C \nabla f\cdot d\mathbf{r} = f(B) - f(A)$.`,
          pitfall: R`$f(0,0,0)$ hesaplanırken $z e^x$ teriminde $e^0 = 1$ görüp $1$ yazmak; $z = 0$ olduğu için terim sıfırdır.`
        }
      ],
      answerLatex: R`\int_C \mathbf{F}\cdot d\mathbf{r} = 1 + e`,
      takeaway: R`Karmaşık bir eğri görünce önce konservatiflik testini yap: alan gradyan ise eğriyi unut, uç noktalardaki potansiyel farkını al.`,
      followUpCheck: {
        prompt: R`Aynı $\mathbf{F}$ alanında herhangi bir kapalı eğri boyunca $\oint_C \mathbf{F}\cdot d\mathbf{r}$ kaçtır?`,
        options: [
          R`$0$`,
          R`$1 + e$`,
          R`$2\pi$`,
          R`Eğriye bağlıdır; hesaplanmadan bilinemez.`
        ],
        correctIndex: 0,
        explanation: R`Kapalı eğride $A = B$ olduğundan $f(B) - f(A) = 0$. Bu, $\mathbb{R}^3$'te tanımlı konservatif alanların temel özelliğidir. $2\pi$ gibi değerler ancak tanım kümesinde delik (tekillik) olan alanlarda ortaya çıkar.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14. hafta'
    },

    {
      id: 'lin-18',
      moduleId: 'line-integrals',
      order: 18,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 3,
        sectionTitle: 'Konservatif alan testi ve potansiyel fonksiyon bulma'
      },
      relatedSections: [2],
      title: R`Trigonometrik–Polinom Karışık Alanda Potansiyel İnşası ve İş`,
      difficulty: 'orta',
      estimatedMinutes: 8,
      prerequisiteConcept: R`$P_y = Q_x$ testi, kısmi integral ile potansiyel bulma ve temel teorem.`,
      conceptSummary: R`2B'de $P_y = Q_x$ ise alan konservatiftir. Potansiyeli bulurken $P$'yi $x$'e göre integre eder, $y$'ye bağlı eksik parçayı $Q$ ile eşleştirerek tamamlarsın. Unutulan tek bir terim (burada $+3$) cevabı bozar.`,
      prompt: R`$\mathbf{F}(x,y) = \left(2x\cos y - y^2,\ -x^2\sin y - 2xy + 3\right)$ alanının konservatif olduğunu gösteriniz, potansiyel fonksiyonunu bulunuz ve $(0,0)$'dan $(2,\pi)$'ye herhangi bir eğri boyunca yapılan işi hesaplayınız.`,
      promptLatex: R`\mathbf{F}(x,y) = \left(2x\cos y - y^2,\ -x^2\sin y - 2xy + 3\right), \qquad W = \int_{(0,0)}^{(2,\pi)} \mathbf{F}\cdot d\mathbf{r}`,
      strategyCheck: {
        prompt: R`Potansiyel fonksiyon hangisidir?`,
        options: [
          R`$f(x,y) = x^2\cos y - xy^2$`,
          R`$f(x,y) = x^2\cos y - xy^2 + 3x$`,
          R`$f(x,y) = x^2\sin y - xy^2 + 3y$`,
          R`$f(x,y) = x^2\cos y - xy^2 + 3y$`
        ],
        correctIndex: 3,
        explanation: R`$f_x = 2x\cos y - y^2$ ve $f_y = -x^2\sin y - 2xy + 3$ olmalı. İlk seçenek $+3y$'yi unutur, ikincisi $3$'ü yanlış değişkenle integre eder, üçüncüsü $\cos y$ ile $\sin y$'yi karıştırır.`
      },
      steps: [
        {
          title: R`1. $P_y = Q_x$ testi`,
          math: R`P_y = -2x\sin y - 2y,\qquad Q_x = -2x\sin y - 2y \implies P_y = Q_x`,
          why: R`Alan tüm $\mathbb{R}^2$'de tanımlı ve türevleri sürekli; karışık türevler eşit olduğu için alan konservatiftir.`,
          rule: R`Basit bağlantılı bölgede $P_y = Q_x \iff \mathbf{F} = \nabla f$.`,
          pitfall: R`$P_x$ ile $Q_y$'yi karşılaştırmak yanlış testtir; doğru olan çapraz türevlerdir.`
        },
        {
          title: R`2. $P$'yi $x$'e göre integre et`,
          math: R`f(x,y) = \int \left(2x\cos y - y^2\right)dx = x^2\cos y - xy^2 + g(y)`,
          why: R`$y$ sabit tutularak integral alınır; integral sabiti $y$'nin bir fonksiyonu olabilir.`,
          rule: R`$f = \int P\,dx + g(y)$.`
        },
        {
          title: R`3. $g(y)$'yi $Q$ ile eşleştir`,
          math: R`f_y = -x^2\sin y - 2xy + g'(y) \stackrel{!}{=} -x^2\sin y - 2xy + 3 \implies g'(y) = 3 \implies g(y) = 3y`,
          why: R`$Q$'daki yalnızca $y$'ye bağlı (veya sabit) terimler $g'(y)$'den gelir.`,
          rule: R`Eşleştirme adımı atlanırsa potansiyel eksik kalır.`,
          pitfall: R`$g(y)$'yi sıfır kabul edip $+3y$'yi unutmak işi $3\pi$ eksik hesaplar.`
        },
        {
          title: '4. İşi hesapla',
          math: R`W = f(2,\pi) - f(0,0) = \left(4\cos\pi - 2\pi^2 + 3\pi\right) - 0 = 3\pi - 2\pi^2 - 4`,
          why: R`$\cos\pi = -1$ olduğundan $4\cos\pi = -4$. Sonuç yaklaşık $-14{,}31$'dir; negatif iş, alanın hareketin büyük kısmında yola karşı koyduğunu gösterir.`,
          rule: R`Konservatif alanda iş $= f(B) - f(A)$; yol seçimi gereksizdir.`,
          pitfall: R`$\cos\pi$'yi $+1$ almak sonucu $3\pi - 2\pi^2 + 4$ yapar.`
        }
      ],
      answerLatex: R`f(x,y) = x^2\cos y - xy^2 + 3y, \qquad W = 3\pi - 2\pi^2 - 4`,
      takeaway: R`Potansiyel bulurken üç adımı atlamadan yap: test et, $P$'yi integre et, $g(y)$'yi $Q$ ile eşleştir. Sonra yalnızca uç noktaları kullan.`,
      followUpCheck: {
        prompt: R`$\mathbf{F}(x,y) = \left(ay + 2x,\ 3x\right)$ alanı hangi $a$ değeri için konservatiftir?`,
        options: [
          R`$a = 2$`,
          R`$a = 0$`,
          R`$a = -3$`,
          R`$a = 3$`
        ],
        correctIndex: 3,
        explanation: R`$P_y = a$, $Q_x = 3$; eşit olmaları için $a = 3$. Bu durumda $f = 3xy + x^2$.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14. hafta'
    },

    {
      id: 'lin-19',
      moduleId: 'line-integrals',
      order: 19,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 4,
        sectionTitle: 'Green teoremi ve kapalı eğriyle alan hesabı'
      },
      relatedSections: [1],
      title: R`Üç Parçalı Üçgen Sınır Yerine Tek Green İntegrali`,
      difficulty: 'orta',
      estimatedMinutes: 7,
      prerequisiteConcept: R`Green teoremi $\oint_C P\,dx + Q\,dy = \iint_D (Q_x - P_y)\,dA$, pozitif yön ve Tip I bölge.`,
      conceptSummary: R`Kapalı eğri üç doğru parçasından oluşuyorsa doğrudan hesap üç ayrı parametrizasyon ister. Green teoremi bunu tek bir iki katlı integrale indirir; tek şart eğrinin pozitif (saat yönünün tersi) dolaşılmasıdır.`,
      prompt: R`$C$, köşeleri $(0,0)$, $(1,0)$, $(1,2)$ olan üçgenin sınırı olup saat yönünün tersine dolaşılmaktadır. Aşağıdaki integrali Green teoremiyle hesaplayınız.`,
      promptLatex: R`\oint_C \left(xy\,dx + x^2\,dy\right), \qquad C:\ (0,0) \to (1,0) \to (1,2) \to (0,0)`,
      strategyCheck: {
        prompt: R`Green teoremine göre integral hangi iki katlı integrale eşittir?`,
        options: [
          R`$\iint_D (2x + x)\,dA$`,
          R`$\iint_D x\,dA$`,
          R`$\iint_D (x - 2x)\,dA$`,
          R`$\iint_D (2x - y)\,dA$`
        ],
        correctIndex: 1,
        explanation: R`$Q_x - P_y = 2x - x = x$. İlk seçenek türevleri toplar, üçüncüsü sırayı ters çevirir ($P_y - Q_x$), sonuncusu $P_y$'yi yanlış hesaplar ($\frac{\partial}{\partial y}(xy) = x$, $y$ değil).`
      },
      steps: [
        {
          title: '1. Yönü ve koşulları kontrol et',
          math: R`(0,0) \to (1,0) \to (1,2) \to (0,0): \text{saat yönünün tersi (pozitif yön)}`,
          why: R`Üçgen bu sırayla dolaşılırken bölge her zaman solda kalır. $P = xy$ ve $Q = x^2$ polinomdur, her yerde sürekli türevlidir.`,
          rule: R`Green teoremi: kapalı, basit, parçalı düzgün eğri + pozitif yön + bölgede $C^1$ alan.`,
          pitfall: R`Yönü kontrol etmeden Green uygulamak; saat yönünde dolaşılsaydı sonucun işareti değişirdi.`
        },
        {
          title: R`2. $Q_x - P_y$ hesapla`,
          math: R`Q_x = \frac{\partial}{\partial x}\left(x^2\right) = 2x,\qquad P_y = \frac{\partial}{\partial y}(xy) = x \implies Q_x - P_y = x`,
          why: R`Green teoremi bu farkı bölge üzerinde integre eder.`,
          rule: R`Sıra her zaman $Q_x - P_y$'dir: "$Q$ $x$'e göre eksi $P$ $y$'ye göre".`,
          pitfall: R`$P_y - Q_x$ yazmak sonucu $-\frac{2}{3}$ yapar.`
        },
        {
          title: '3. Bölgeyi kur ve integre et',
          math: R`D:\ 0 \le x \le 1,\ 0 \le y \le 2x \implies \iint_D x\,dA = \int_0^1 x\cdot 2x\,dx = \frac{2}{3}`,
          why: R`Hipotenüs $(0,0)$ ile $(1,2)$ arasındaki $y = 2x$ doğrusudur; alt kenar $y = 0$, sağ kenar $x = 1$.`,
          rule: R`Green'den sonra kalan iş sıradan bir iki katlı integraldir; Tip I/Tip II kuralları aynen geçerlidir.`
        },
        {
          title: '4. Doğrudan hesapla sağla',
          math: R`C_1:\ y = 0 \Rightarrow 0;\quad C_2:\ x = 1,\ y: 0 \to 2 \Rightarrow \int_0^2 1\,dy = 2;\quad C_3:\ (t, 2t),\ t: 1 \to 0 \Rightarrow \int_1^0 \left(2t^2 + 2t^2\right)dt = -\frac{4}{3}`,
          why: R`Üç parçanın toplamı $0 + 2 - \frac{4}{3} = \frac{2}{3}$; Green sonucuyla birebir aynı. Green, üç parametrizasyonu tek bir integrale indirerek zaman kazandırır.`,
          rule: R`Dönüş parçasında parametre aralığını ters yaz ($t: 1 \to 0$) ya da $\int_{-C} = -\int_C$ kullan.`,
          pitfall: R`$C_3$'ü $t: 0 \to 1$ yönünde hesaplayıp işareti çevirmeyi unutmak toplamı $\frac{10}{3}$ yapar.`
        }
      ],
      answerLatex: R`\oint_C \left(xy\,dx + x^2\,dy\right) = \frac{2}{3}`,
      takeaway: R`Çok parçalı kapalı eğri gördüğünde Green teoremini düşün: $Q_x - P_y$'yi hesapla, yönü kontrol et, bölge üzerinde integre et.`,
      followUpCheck: {
        prompt: R`Green teoreminin alan formülü $A = \frac{1}{2}\oint_C (x\,dy - y\,dx)$ ile yarıçapı $3$ olan çemberin sınırladığı alan kaçtır?`,
        options: [
          R`$6\pi$`,
          R`$3\pi$`,
          R`$9\pi$`,
          R`$18\pi$`
        ],
        correctIndex: 2,
        explanation: R`$x = 3\cos t$, $y = 3\sin t$: $x\,dy - y\,dx = 9(\cos^2 t + \sin^2 t)\,dt = 9\,dt$; $\frac{1}{2}\int_0^{2\pi} 9\,dt = 9\pi$. $18\pi$ seçeneği $\frac{1}{2}$ çarpanını unutur, $6\pi$ ise çevreyi verir.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 15. hafta'
    },

    {
      id: 'lin-20',
      moduleId: 'line-integrals',
      order: 20,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 0,
        sectionTitle: 'Eğrilerin parametrizasyonu ve skaler eğrisel integral'
      },
      title: R`Değişken Yoğunluklu Helis Tel: Kütle ve Simetriyi Bozan Ağırlık Merkezi`,
      difficulty: 'zor',
      estimatedMinutes: 11,
      prerequisiteConcept: R`Skaler eğrisel integral, tel kütlesi $m = \int_C \delta\,ds$, moment integralleri ve $\int t\cos t\,dt$ kısmi integrali.`,
      conceptSummary: R`Bir telin ağırlık merkezi yoğunluğa bağlıdır. Helisin geometrisi simetrik görünse de yoğunluk $z$ ile arttığında $\bar{y}$ sıfırdan farklı çıkabilir. Bu derste kütleyi ve üç momenti tek tek hesaplayıp "simetriden sıfır" önyargısını test edeceksin.`,
      prompt: R`$C$: $\mathbf{r}(t) = (\cos t,\ \sin t,\ t)$, $0 \le t \le 2\pi$ helis biçimli tel ve yoğunluğu $\delta(x,y,z) = z$ olsun. Telin kütlesini ve ağırlık merkezini bulunuz.`,
      promptLatex: R`m = \int_C z\,ds, \qquad (\bar{x}, \bar{y}, \bar{z}) = \frac{1}{m}\left(\int_C xz\,ds,\ \int_C yz\,ds,\ \int_C z^2\,ds\right), \qquad \mathbf{r}(t) = (\cos t,\ \sin t,\ t)`,
      strategyCheck: {
        prompt: R`Hesaplamaya başlamadan önce $\bar{x}$ ve $\bar{y}$ hakkında ne söylenebilir?`,
        options: [
          R`Helis $z$-ekseni etrafında simetrik sarıldığı için $\bar{x} = \bar{y} = 0$'dır.`,
          R`Yalnızca $\bar{z}$ sıfırdan farklıdır, diğerleri hesaplanmadan sıfır alınabilir.`,
          R`$\bar{x} = \bar{y}$ olmalıdır çünkü $\cos t$ ve $\sin t$ aynı aralıkta değişir.`,
          R`Yoğunluk $t$ ile arttığından simetriye güvenilemez; $\int t\cos t\,dt$ ve $\int t\sin t\,dt$ ayrı ayrı hesaplanmalıdır.`
        ],
        correctIndex: 3,
        explanation: R`$\int_0^{2\pi}\cos t\,dt = \int_0^{2\pi}\sin t\,dt = 0$ olsa da ağırlık $t$ ile çarpılınca durum değişir: $\int_0^{2\pi} t\cos t\,dt = 0$ ama $\int_0^{2\pi} t\sin t\,dt = -2\pi$. Simetri argümanı ancak yoğunluk da simetrikse geçerlidir.`
      },
      steps: [
        {
          title: R`1. Sürat ve $ds$`,
          math: R`\mathbf{r}'(t) = (-\sin t,\ \cos t,\ 1),\qquad |\mathbf{r}'(t)| = \sqrt{\sin^2 t + \cos^2 t + 1} = \sqrt{2} \implies ds = \sqrt{2}\,dt`,
          why: R`Helisin sürati sabittir; bu, tüm integralleri sadeleştirir.`,
          rule: R`3B eğride $ds = \sqrt{x'^2 + y'^2 + z'^2}\,dt$.`,
          pitfall: R`$z'(t) = 1$ bileşenini unutup $ds = dt$ yazmak tüm sonuçları $\sqrt{2}$ kat küçültür (oranlar değişmese de kütle yanlış çıkar).`
        },
        {
          title: '2. Kütle',
          math: R`m = \int_0^{2\pi} t\cdot\sqrt{2}\,dt = \sqrt{2}\cdot\frac{(2\pi)^2}{2} = 2\sqrt{2}\,\pi^2`,
          why: R`Yoğunluk $\delta = z = t$; integral basit bir polinomdur.`,
          rule: R`Tel kütlesi: $m = \int_C \delta\,ds$.`
        },
        {
          title: R`3. $x$ ve $y$ momentleri (kısmi integral)`,
          math: R`\int_C xz\,ds = \sqrt{2}\int_0^{2\pi} t\cos t\,dt = \sqrt{2}\Bigl[t\sin t + \cos t\Bigr]_0^{2\pi} = 0; \qquad \int_C yz\,ds = \sqrt{2}\int_0^{2\pi} t\sin t\,dt = \sqrt{2}\Bigl[-t\cos t + \sin t\Bigr]_0^{2\pi} = -2\sqrt{2}\,\pi`,
          why: R`Kısmi integralle $\int t\cos t\,dt = t\sin t + \cos t$ ve $\int t\sin t\,dt = -t\cos t + \sin t$. $t = 2\pi$'de $\cos 2\pi = 1$ olduğundan ikinci integral $-2\pi$ verir.`,
          rule: R`$\int u\,dv = uv - \int v\,du$; $u = t$ seç.`,
          pitfall: R`"Helis simetrik" diye $\int_C yz\,ds$'yi hesaplamadan sıfır yazmak $\bar{y}$'yi kaçırır.`
        },
        {
          title: R`4. $z$ momenti ve ağırlık merkezi`,
          math: R`\int_C z^2\,ds = \sqrt{2}\cdot\frac{(2\pi)^3}{3} = \frac{8\sqrt{2}\,\pi^3}{3}; \qquad (\bar{x}, \bar{y}, \bar{z}) = \left(0,\ \frac{-2\sqrt{2}\,\pi}{2\sqrt{2}\,\pi^2},\ \frac{8\sqrt{2}\,\pi^3/3}{2\sqrt{2}\,\pi^2}\right) = \left(0,\ -\frac{1}{\pi},\ \frac{4\pi}{3}\right)`,
          why: R`$\bar{z} = \frac{4\pi}{3} > \pi$: yoğunluk yukarıda daha büyük olduğu için ağırlık merkezi yüksekliğin ortasının ($\pi$) üstündedir. $\bar{y} < 0$: tel yükselirken $y < 0$ tarafında daha ağır kısımları bulunur.`,
          rule: R`Ağırlık merkezi $= \frac{\text{moment}}{\text{kütle}}$; her bileşen ayrı moment integraliyle bulunur.`,
          pitfall: R`$\bar{z}$'yi yüksekliğin ortası $\pi$ sanmak, yalnızca sabit yoğunlukta doğrudur.`
        }
      ],
      answerLatex: R`m = 2\sqrt{2}\,\pi^2, \qquad (\bar{x}, \bar{y}, \bar{z}) = \left(0,\ -\frac{1}{\pi},\ \frac{4\pi}{3}\right)`,
      takeaway: R`Simetri argümanını kullanmadan önce hem geometri hem yoğunluk simetrik mi diye kontrol et; değilse momentleri tek tek hesapla.`,
      followUpCheck: {
        prompt: R`$C$: $x^2 + y^2 = 2x$ çemberi (bir tam tur) olmak üzere $\int_C (x^2 + y^2)\,ds$ kaçtır?`,
        options: [
          R`$2\pi$`,
          R`$4\pi$`,
          R`$8\pi$`,
          R`$0$`
        ],
        correctIndex: 1,
        explanation: R`Eğri üzerinde $x^2 + y^2 = 2x$ olduğundan integrand $2x$'e indirgenir. $x = 1 + \cos t$, $y = \sin t$, $ds = dt$: $\int_0^{2\pi} (2 + 2\cos t)\,dt = 4\pi$. Eğri denklemini integranda kullanmak hesabı kısaltır.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 14. hafta'
    },

    {
      id: 'lin-21',
      moduleId: 'line-integrals',
      order: 21,
      sectionRef: {
        moduleId: 'line-integrals',
        sectionIndex: 4,
        sectionTitle: 'Green teoremi ve kapalı eğriyle alan hesabı'
      },
      relatedSections: [1],
      title: R`Saat Yönünde Dolaşılan Elipste Green: Yön Tuzağı ve Eliptik Alan`,
      difficulty: 'zor',
      estimatedMinutes: 9,
      prerequisiteConcept: R`Green teoremi, negatif yön için işaret değişimi ve elips alanı $\pi ab$.`,
      conceptSummary: R`$\sin(x^2)$ ve $e^{y^2}$ gibi terimler doğrudan parametrizasyonu imkânsızlaştırır; Green teoremi bu terimleri $Q_x - P_y$ hesabında yok eder. Ancak eğri **saat yönünde** dolaşılıyorsa sonuç eksiyle çarpılmalıdır.`,
      prompt: R`$C$, $\frac{x^2}{4} + y^2 = 1$ elipsi olup **saat yönünde** bir kez dolaşılmaktadır. Aşağıdaki integrali hesaplayınız.`,
      promptLatex: R`\oint_C \left[\left(2y + \sin(x^2)\right)dx + \left(5x - e^{y^2}\right)dy\right], \qquad C:\ \frac{x^2}{4} + y^2 = 1 \text{ (saat yönünde)}`,
      strategyCheck: {
        prompt: R`Doğru sonuca götüren kurulum hangisidir?`,
        options: [
          R`$\iint_D (5 - 2)\,dA = 3\cdot 2\pi = 6\pi$`,
          R`$-\iint_D (5 - 2)\,dA = -3\cdot 2\pi = -6\pi$`,
          R`$-\iint_D (5 + 2)\,dA = -14\pi$`,
          R`$-\iint_D (5 - 2)\,dA = -3\cdot 4\pi = -12\pi$`
        ],
        correctIndex: 1,
        explanation: R`$Q_x - P_y = 5 - 2 = 3$ ($\sin(x^2)$ ve $e^{y^2}$ türevde yok olur). Elips alanı $\pi\cdot 2\cdot 1 = 2\pi$. Saat yönü negatif yön olduğundan işaret eksidir. İlk seçenek yönü, üçüncüsü $P_y$'nin işaretini, sonuncusu elips alanını ($\pi a^2$ ile) yanlış alır.`
      },
      steps: [
        {
          title: R`1. $Q_x - P_y$ ile zor terimleri ele`,
          math: R`Q_x = \frac{\partial}{\partial x}\left(5x - e^{y^2}\right) = 5,\qquad P_y = \frac{\partial}{\partial y}\left(2y + \sin(x^2)\right) = 2 \implies Q_x - P_y = 3`,
          why: R`$e^{y^2}$ yalnızca $y$'ye, $\sin(x^2)$ yalnızca $x$'e bağlıdır; çapraz türevde ikisi de sıfır olur.`,
          rule: R`$P$'deki yalnız-$x$ terimleri ve $Q$'daki yalnız-$y$ terimleri Green teoreminde katkı vermez.`,
          pitfall: R`$\sin(x^2)$ terimini parametrizasyonla hesaplamaya çalışmak elementer olmayan integrallere yol açar; Green bu terimi zaten yok eder.`
        },
        {
          title: '2. Yönü belirle',
          math: R`C \text{ saat yönünde} \implies \oint_C = -\oint_{C^+} = -\iint_D \left(Q_x - P_y\right)dA`,
          why: R`Green teoremi pozitif (saat yönünün tersi) yön için yazılmıştır. Ters yönde integral işaret değiştirir.`,
          rule: R`$\oint_{-C} \mathbf{F}\cdot d\mathbf{r} = -\oint_C \mathbf{F}\cdot d\mathbf{r}$.`,
          pitfall: R`Soru metnindeki "saat yönünde" ifadesini gözden kaçırıp $+6\pi$ yazmak; bu soru tipinin asıl tuzağıdır.`
        },
        {
          title: '3. Elips alanını bul',
          math: R`A(D) = \pi ab = \pi\cdot 2\cdot 1 = 2\pi \quad \left(x = 2r\cos\theta,\ y = r\sin\theta,\ |J| = 2r\right)`,
          why: R`Yarı eksenler $a = 2$, $b = 1$. Eliptik kutupsal dönüşüm de $\int_0^{2\pi}\int_0^1 2r\,dr\,d\theta = 2\pi$ verir.`,
          rule: R`$\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$ elipsinin alanı $\pi ab$.`,
          pitfall: R`$\frac{x^2}{4}$'ten $a = 4$ okumak; yarı eksen paydanın karekökü olan $2$'dir.`
        },
        {
          title: '4. Sonucu birleştir',
          math: R`\oint_C \left[\left(2y + \sin(x^2)\right)dx + \left(5x - e^{y^2}\right)dy\right] = -3\cdot 2\pi = -6\pi`,
          why: R`Sabit integrand $3$, alan $2\pi$, yön eksi. Saat yönündeki eğri için negatif sonuç beklenen şeydir.`,
          rule: R`Green ile çözülen sorularda son kontrol listesi: $Q_x - P_y$, bölge alanı/integrali, **yön**.`
        }
      ],
      answerLatex: R`\oint_C \left[\left(2y + \sin(x^2)\right)dx + \left(5x - e^{y^2}\right)dy\right] = -6\pi`,
      takeaway: R`Green teoreminde üç şeyi ayrı ayrı kontrol et: türev farkı, bölge, yön. "Saat yönünde" ifadesi sonucun işaretini değiştirir.`,
      followUpCheck: {
        prompt: R`$\mathbf{r}(t) = (a\cos t,\ b\sin t)$, $0 \le t \le 2\pi$ için $A = \frac{1}{2}\oint_C (x\,dy - y\,dx)$ hangi sonucu verir?`,
        options: [
          R`$\pi(a + b)$`,
          R`$\pi a^2 b^2$`,
          R`$\pi ab$`,
          R`$2\pi ab$`
        ],
        correctIndex: 2,
        explanation: R`$x\,dy - y\,dx = ab\cos^2 t\,dt + ab\sin^2 t\,dt = ab\,dt$; $\frac{1}{2}\int_0^{2\pi} ab\,dt = \pi ab$. $2\pi ab$ seçeneği $\frac{1}{2}$ çarpanını unutur.`
      },
      sourceTag: 'Özgün öğretici örnek · YTÜ MAT2001 15. hafta'
    }
  );
})();
