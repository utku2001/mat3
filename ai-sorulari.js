(() => {
  'use strict';
  const math = String.raw;
  window.MAT3_AI_PROBLEMS = [
    {
      title: 'Kısmi türevleri tanımdan bulma',
      problems: [
        {
          number: 'AI 01', title: 'İki eksende de sonlu kısmi türev', module: 'partials', generated: true,
          sourceQuestion: 'Defter · Üstteki soru — Orijinde kısmi türevler',
          topic: {title: 'Parçalı fonksiyonda türev tanımı', explanation: [
            math`Bir noktada fonksiyon ayrı tanımlanmışsa o noktadaki türev için doğrudan limit tanımını kullanırız. Kısmi türevde yalnız bir koordinat değişir. \(x\)’e göre türev için \((h,0)\), \(y\)’ye göre türev için \((0,h)\) noktalarına bakılır.`,
            math`Burada temel araç \(\lim_{u\to0}(e^u-1)/u=1\) limitidir. Paydaki üslü ifadeyi bu biçime getirmek, belirsizliği çözer. Kısmi türevlerin var olması tek başına fonksiyonun tüm yönlerde türevlenebilir olduğunu kanıtlamaz.`
          ]},
          question: [math`\[f(x,y)=\begin{cases}\dfrac{e^{2x^3+3y^3}-1}{x^2+y^2},&(x,y)\ne(0,0),\\0,&(x,y)=(0,0)\end{cases}\] için \(f_x(0,0)\) ve \(f_y(0,0)\) değerlerini tanımdan bulun.`],
          steps: [
            math`**Başlangıç değerini kullan.** Orijinde verilen değer \(f(0,0)=0\). Bu yüzden \(f_x(0,0)=\lim_{h\to0}f(h,0)/h\), \(f_y(0,0)=\lim_{h\to0}f(0,h)/h\). Bölüm kuralını orijin dışındaki ifadeye uygulamak bu özel noktanın türevini vermez.`,
            math`**Önce x eksenine in.** \(y=0\) koyunca \(f(h,0)=(e^{2h^3}-1)/h^2\). Türev tanımındaki ek \(h\)’ye de böldüğümüzde \[\frac{f(h,0)}h=\frac{e^{2h^3}-1}{h^3}.\] Paydanın \(h^3\) olmasının nedeni iki ayrı bölme işlemidir.`,
            math`**Standart üstel limiti oluştur.** Pay ve paydayı aynı katsayıyla eşleştir. \[\frac{e^{2h^3}-1}{h^3}=2\frac{e^{2h^3}-1}{2h^3}\longrightarrow2\cdot1=2.\] \(u=2h^3\) hem sağdan hem soldan sıfıra yaklaşır ve temel limit iki tarafta da geçerlidir.`,
            math`**y ekseninde aynı işlemi yap.** \(x=0\) için \(f(0,h)=(e^{3h^3}-1)/h^2\). Dolayısıyla \[f_y(0,0)=\lim_{h\to0}\frac{e^{3h^3}-1}{h^3}=3\lim_{h\to0}\frac{e^{3h^3}-1}{3h^3}=3.\]`,
            math`**Sonucu küçük değişimlerle kontrol et.** \(e^u-1=u+O(u^2)\) olduğundan x ekseninde \(f(h,0)=2h+O(h^4)\), y ekseninde \(f(0,h)=3h+O(h^4)\). Fark oranları sırasıyla 2 ve 3’e gider. Bu kontrol yalnız eksenlerdeki türevleri doğrular.`
          ],
          answer: math`\[f_x(0,0)=2,\qquad f_y(0,0)=3.\]`
        },
        {
          number: 'AI 02', title: 'Bir kısmi türev var, diğeri yok', module: 'partials', generated: true,
          sourceQuestion: 'Defter · Üstteki soru — Orijinde kısmi türevler',
          topic: {title: 'Fark oranında iki taraflı limit', explanation: [
            math`Kısmi türevin var olması için fark oranının iki taraftan aynı sonlu sayıya yaklaşması gerekir. Bir tarafta \(+\infty\), diğer tarafta \(-\infty\) çıkması türev değeri değil, türevin yokluğu anlamına gelir.`,
            math`Üs içindeki kuvvet, eksene indikten sonra belirleyici olur. Kübik üs \(h^3\), türev tanımındaki payda ile dengelenebilir. Karesel üs ise sadeleştirmeden sonra \(1/h\) bırakabilir. Katsayıları ve kuvvetleri her eksen için yeniden yazmalıyız.`
          ]},
          question: [math`\[g(x,y)=\begin{cases}\dfrac{e^{4x^3+y^2}-1}{2x^2+y^2},&(x,y)\ne(0,0),\\0,&(x,y)=(0,0)\end{cases}\] için orijindeki iki kısmi türevi araştırın.`],
          steps: [
            math`**Tanımı ve fonksiyon değerini yaz.** \(g(0,0)=0\). Aranan limitler \(g_x(0,0)=\lim_{h\to0}g(h,0)/h\) ve \(g_y(0,0)=\lim_{h\to0}g(0,h)/h\). Orijin dışındaki payda pozitiftir, dolayısıyla eksenlerde \(h\ne0\) için ifadeler tanımlıdır.`,
            math`**x ekseninin fark oranını kur.** \(y=0\) olduğunda payda \(2h^2\), üs \(4h^3\). \[\frac{g(h,0)}h=\frac{e^{4h^3}-1}{2h^3}=2\frac{e^{4h^3}-1}{4h^3}.\] Katsayının 2 olmasına, paydadaki ilk 2 de katkıda bulunur.`,
            math`**x kısmi türevini hesapla.** \(u=4h^3\to0\) alırsak \((e^u-1)/u\to1\). Böylece \(g_x(0,0)=2\). Limit hem pozitif hem negatif \(h\) için aynı sonuca gider.`,
            math`**y ekseninin fark oranını kur.** \(x=0\) koyunca \[\frac{g(0,h)}h=\frac{e^{h^2}-1}{h^3}=\frac{e^{h^2}-1}{h^2}\frac1h.\] İlk çarpan 1’e yaklaşır. Ayrıca \(h\ne0\) için \(h^2>0\) olduğundan ilk çarpan pozitiftir.`,
            math`**İki yönü karşılaştır ve kontrol et.** Sağdan yaklaşırken \(1/h\to+\infty\), soldan yaklaşırken \(1/h\to-\infty\). Dolayısıyla y fark oranının iki taraflı sonlu limiti yoktur. Ek kontrol olarak \(g(0,h)\to1\), fakat \(g(0,0)=0\). y eksenindeki kesit orijinde sürekli bile olmadığı için burada türev bekleyemeyiz.`
          ],
          answer: math`\[g_x(0,0)=2,\qquad g_y(0,0)\text{ yoktur}.\]`
        }
      ]
    },
    {
      title: 'Kutupsal bölgeler ve kardiyoid alanı',
      problems: [
        {
          number: 'AI 03', title: 'İkinci bölgede halka ve ters yönlü yarıçap', module: 'polar', generated: true,
          sourceQuestion: 'Defter · 1 — Kutupsal koordinatlarda üç bölge',
          topic: {title: 'Açı aralığı ve yarıçap işaretini birlikte okuma', explanation: [
            math`Kutupsal dönüşüm \(x=r\cos\theta,\ y=r\sin\theta\) biçimindedir. Geometrik uzaklık \(|r|\)’dir. Negatif \(r\), verilen açıya \(\pi\) ekleyip pozitif uzaklıkla yürümek demektir.`,
            math`Sabit pozitif yarıçap çember, sabit açı ve değişen işaretli yarıçap doğru verir. Açının aralıkta değişmesi bir sektör oluşturur. Çizimde eşitlik bulunan sınırlar dahil, sıkı eşitsizlik bulunan sınırlar hariç gösterilmelidir.`
          ]},
          question: [math`Aşağıdaki nokta kümelerini ayrı ayrı çizin ve sınırlarını açıklayın. \[\begin{aligned}\text{a)}\;&2\le r<4,\quad \pi/2\le\theta\le\pi,\\\text{b)}\;&-2\le r\le4,\quad\theta=\pi/6,\\\text{c)}\;&\pi/6\le\theta\le\pi/3,\quad r\in\mathbb R.\end{aligned}\]`],
          steps: [
            math`**a şıkkında açıyı belirle.** \(\pi/2\) pozitif y ekseni, \(\pi\) negatif x eksenidir. Aradaki açılar ikinci bölgeyi tarar. Yarıçap pozitif olduğundan karşı tarafa geçiş yoktur.`,
            math`**a şıkkında iki yayı çiz.** Orijin merkezli yarıçapları 2 ve 4 olan çemberlerin ikinci bölgedeki yaylarını çiz. İç yayı sürekli, dış yayı kesikli göster ve aralarını tara. Kartezyen tanım \(x\le0,\ y\ge0,\ 4\le x^2+y^2<16\). Eksenler üzerindeki parçaların iç uçları dahil, dış uçları hariçtir.`,
            math`**b şıkkını parametreleştir.** \(\cos(\pi/6)=\sqrt3/2\), \(\sin(\pi/6)=1/2\). Böylece \((x,y)=(\sqrt3r/2,r/2)\) ve noktalar \(y=x/\sqrt3\) doğrusu üzerindedir. \(r=-2\) için \((-\sqrt3,-1)\), \(r=4\) için \((2\sqrt3,2)\) bulunur. İki ucu dolu noktayla birleştir.`,
            math`**c şıkkının pozitif yarısını çiz.** \(r>0\) için birinci bölgede \(30^\circ\) ile \(60^\circ\) arasındaki sınırsız sektörü tara. Sınır ışınları \(y=x/\sqrt3\) ve \(y=\sqrt3x\) doğrularının pozitif x taraflarıdır. Açı eşitlikleri nedeniyle ışınlar dahildir.`,
            math`**c şıkkının negatif yarısını ve kontrolünü ekle.** \(r<0\) için açı aralığına \(\pi\) eklenir, yani \(7\pi/6\le\theta_{\rm geometrik}\le4\pi/3\). Üçüncü bölgede karşı sektörü de tara. \(r=0\) orijini ekler. Örneğin \(r=-2,\theta=\pi/6\) noktası \((-\sqrt3,-1)\) olmalı; bu, karşı sektörün alt sınırındadır.`
          ],
          answer: math`a) İkinci bölgede iç yayı dahil, dış yayı hariç çeyrek halka. b) \((-\sqrt3,-1)\) ile \((2\sqrt3,2)\) arasında kapalı doğru parçası. c) \([\pi/6,\pi/3]\) ve \([7\pi/6,4\pi/3]\) yönlerinde, orijin ve sınırları dahil iki sektör.`
        },
        {
          number: 'AI 04', title: 'Açık iç sınır ve iki karşı sektör', module: 'polar', generated: true,
          sourceQuestion: 'Defter · 1 — Kutupsal koordinatlarda üç bölge',
          topic: {title: 'Açık sınır, kapalı sınır ve negatif açı', explanation: [
            math`Negatif açı, pozitif x ekseninden saat yönünde ölçülür. Örneğin \(-\pi/6\), \(330^\circ\) yönüyle aynıdır. Bir aralığı sıfırın iki yanında yazmak, x ekseni çevresindeki sektörü tek parça anlatır.`,
            math`Yarıçap aralığında 0 bulunuyorsa sabit açılı doğru parçası orijinden geçebilir. Ancak \(r>1\) gibi bir koşul orijin çevresindeki diski çıkarır. Açı aralığını çizmek tek başına yeterli değildir; yarıçap koşulunu da uygulamak gerekir.`
          ]},
          question: [math`Aşağıdaki nokta kümelerini ayrı ayrı çizin. \[\begin{aligned}\text{a)}\;&1<r\le3,\quad\pi\le\theta\le3\pi/2,\\\text{b)}\;&-4\le r\le1,\quad\theta=3\pi/4,\\\text{c)}\;&-\pi/6\le\theta\le\pi/6,\quad r\in\mathbb R.\end{aligned}\]`],
          steps: [
            math`**a şıkkının yerini bul.** \(\pi\) ile \(3\pi/2\) arasındaki pozitif yarıçaplar üçüncü bölgededir. Bu nedenle \(x\le0,y\le0\). Orijine uzaklık 1’den büyük ve 3’ten küçük ya da eşittir.`,
            math`**a şıkkının sınırlarını göster.** Kartezyen koşul \(1<x^2+y^2\le9\). İçteki yarıçapı 1 olan yayı kesikli, dıştaki yarıçapı 3 olan yayı sürekli çiz. Negatif eksenlerdeki parçaları da göster; iç uçlar boş, dış uçlar dolu nokta olmalıdır.`,
            math`**b şıkkının uçlarını hesapla.** \((x,y)=(-r/\sqrt2,r/\sqrt2)\). \(r=-4\) için \((2\sqrt2,-2\sqrt2)\), \(r=1\) için \((-1/\sqrt2,1/\sqrt2)\). İki uç arasında \(y=-x\) doğrusu üzerinde kapalı parça elde edilir. Negatif yarıçaplı uzun kısım dördüncü bölgededir.`,
            math`**c şıkkında sağ sektörü çiz.** \(r>0\), \(-30^\circ\) ile \(30^\circ\) arasında sağa açılan sektörü verir. Sınır ışınları pozitif x tarafında \(y=\pm x/\sqrt3\) üzerindedir. İç bölge \(x\ge0, |y|\le x/\sqrt3\) biçimindedir.`,
            math`**Karşı sektörü ve kontrolü tamamla.** Negatif yarıçaplar \(5\pi/6\) ile \(7\pi/6\) arasındaki sola açılan sektörü verir. İki sektörün birleşimini \(|y|\le|x|/\sqrt3\) ile yazabiliriz. Bu tanım orijini ve sınırları içerir. Kontrol için \((1,0)\) ve \((-1,0)\) içeride, \((0,1)\) dışarıdadır.`
          ],
          answer: math`a) Üçüncü bölgede \(1<x^2+y^2\le9\) çeyrek halkası. b) \((2\sqrt2,-2\sqrt2)\) ile \((-1/\sqrt2,1/\sqrt2)\) arasındaki kapalı parça. c) \(|y|\le|x|/\sqrt3\) ile verilen iki karşı sektör.`
        },
        {
          number: 'AI 05', title: 'Yukarı açılan kardiyoidin dışında alan', module: 'polar', generated: true,
          sourceQuestion: 'Defter · 2 — Çember içinde, kardiyoid dışında kalan alan',
          topic: {title: 'Kutupsal alanda dış yarıçaptan iç yarıçapı çıkarma', explanation: [
            math`Bir açıdaki ince sektörün alanı \(\tfrac12r^2\,d\theta\)’dır. İki eğri arasındaki alan bu yüzden \(\tfrac12\int(R^2-r^2)\,d\theta\) ile bulunur. Yarıçapların kendisini çıkarmak alanı vermez.`,
            math`Önce istenen bölgenin var olduğu açıları buluruz. Çember içinde ve kardiyoid dışında bir nokta için kardiyoid yarıçapı çember yarıçapını aşmamalıdır. Eşitlik kesişimi, eşitsizlik taranacak aralığı belirler.`
          ]},
          question: [math`\(r=2(1+\sin\theta)\) kardiyoidinin dışında ve \(r=2\) çemberinin içinde kalan bölgenin alanını bulun.`],
          steps: [
            math`**Eğrileri zihinde yerleştir.** Çember orijin merkezli ve yarıçapı 2. Kardiyoid yukarı açılır; \(\theta=\pi/2\)’de yarıçapı 4, \(\theta=3\pi/2\)’de yarıçapı 0 olur. Aranan boşluk çemberin alt tarafındadır.`,
            math`**Kesişimleri hesapla.** \(2(1+\sin\theta)=2\) eşitliği \(\sin\theta=0\) verir. Bir tam turda farklı kesişim açıları 0 ve \(\pi\), noktalar \((2,0)\) ve \((-2,0)\). \(2\pi\) açısı 0 ile aynı noktayı temsil eder.`,
            math`**Sınırları seç.** \(2(1+\sin\theta)\le r\le2\) aralığı ancak \(\sin\theta\le0\) iken mümkündür. Dolayısıyla \(\pi\le\theta\le2\pi\), iç sınır kardiyoid, dış sınır çemberdir.`,
            math`**Alan integralini kur ve aç.** \[A=\frac12\int_\pi^{2\pi}\left[4-4(1+\sin\theta)^2\right]d\theta=2\int_\pi^{2\pi}(-2\sin\theta-\sin^2\theta)\,d\theta.\] \(1/2\) katsayısını işlem boyunca koru.`,
            math`**İki integrali hesapla.** \(\int_\pi^{2\pi}\sin\theta\,d\theta=[-\cos\theta]_\pi^{2\pi}=-2\). Ayrıca \(\sin^2\theta=(1-\cos2\theta)/2\) ile \(\int_\pi^{2\pi}\sin^2\theta\,d\theta=\pi/2\). Böylece \(A=2[4-\pi/2]=8-\pi\).`,
            math`**Geometrik büyüklüğü kontrol et.** \(8-\pi\approx4{,}858\) pozitiftir ve bölgeyi içine alan alt yarım diskin alanı \(2\pi\approx6{,}283\)’ten küçüktür. \(\theta=3\pi/2\)’de iç yarıçap sıfır olduğundan o ışının tamamının taranması da bölge seçimiyle uyumludur.`
          ],
          answer: math`\[A=8-\pi\quad\text{birim}^2.\]`
        },
        {
          number: 'AI 06', title: 'Sola açılan kardiyoid ve çember', module: 'polar', generated: true,
          sourceQuestion: 'Defter · 2 — Çember içinde, kardiyoid dışında kalan alan',
          topic: {title: 'Kardiyoid yönü ve simetriyle alan hesabı', explanation: [
            math`\(1-\cos\theta\) biçiminde yarıçap \(\theta=0\)’da sıfır, \(\theta=\pi\)’de en büyüktür. Böyle bir kardiyoid sola açılır. Kosinüs çift fonksiyon olduğundan eğri x eksenine göre simetriktir.`,
            math`Alan hesabında simetri kullanılacaksa önce hangi yarının hesaplandığını belirtmek gerekir. Alt ve üst parçalar eşitse üst parçanın alanını ikiyle çarparız. Bu 2, kutupsal alan formülündeki \(1/2\) ile sadeleşebilir.`
          ]},
          question: [math`\(r=3(1-\cos\theta)\) kardiyoidinin dışında ve \(r=3\) çemberinin içinde kalan bölgenin alanını bulun.`],
          steps: [
            math`**Kesişim açılarını bul.** \(3(1-\cos\theta)=3\) eşitliği \(\cos\theta=0\) verir. Açılar \(\pi/2,3\pi/2\), kesişim noktaları \((0,3)\) ve \((0,-3)\).`,
            math`**Doğru tarafı seç.** İstenen radyal aralık \(3(1-\cos\theta)\le r\le3\). Bunun için \(\cos\theta\ge0\) gerekir. Açıyı \([-\pi/2,\pi/2]\) aralığında seçmek sağ yarı düzlemdeki bölgeyi tek parçada verir.`,
            math`**Üst yarıda integral kur.** x eksenine göre simetri kullanınca \[A=2\cdot\frac12\int_0^{\pi/2}\left[9-9(1-\cos\theta)^2\right]d\theta=9\int_0^{\pi/2}(2\cos\theta-\cos^2\theta)\,d\theta.\]`,
            math`**Kosinüs terimlerini integre et.** \(\int_0^{\pi/2}2\cos\theta\,d\theta=2\). \(\cos^2\theta=(1+\cos2\theta)/2\) kullanarak \[\int_0^{\pi/2}\cos^2\theta\,d\theta=\left[\frac\theta2+\frac{\sin2\theta}4\right]_0^{\pi/2}=\frac\pi4.\]`,
            math`**Sonucu birleştir ve kontrol et.** \(A=9(2-\pi/4)=18-9\pi/4\approx10{,}931\). Bu değer pozitif ve sağ yarım diskin alanı \(9\pi/2\approx14{,}137\)’ten küçüktür. Tüm uzunluklar 3 katına çıktığı için birim ölçekli benzer şekle göre alanın 9 kat olması da beklenir.`
          ],
          answer: math`\[A=18-\frac{9\pi}{4}\quad\text{birim}^2.\]`
        }
      ]
    },
    {
      title: 'Ters trigonometrik fonksiyonlarda tanım kümesi',
      problems: [
        {
          number: 'AI 07', title: 'Daha geniş bir parabol şeridi', module: 'limits', generated: true,
          sourceQuestion: 'Defter · 3 — Arccos fonksiyonunun tanım kümesi',
          topic: {title: 'Bileşke fonksiyonun girdi koşulunu çözme', explanation: [
            math`Gerçel \(\arccos u\) yalnız \(-1\le u\le1\) için tanımlıdır. İçeride iki değişkenli bir ifade varsa aynı eşitsizlik o ifadenin tamamına uygulanır.`,
            math`Eşitsizliği y için çözdüğümüzde her x değerinde izin verilen dikey aralığı buluruz. Alt ve üst eğriler arasında kalan noktalar tanım kümesini oluşturur. Arccos uç değerlerde tanımlı olduğu için iki sınır da dahildir.`
          ]},
          question: [math`\(f(x,y)=\arccos\bigl((y-2x^2)/3\bigr)\) fonksiyonunun tanım kümesini bulun ve çizin.`],
          steps: [
            math`**Arccos koşulunu yaz.** \[-1\le\frac{y-2x^2}{3}\le1.\] Payda sabit 3 olduğu için başka bir sıfıra bölme koşulu yoktur.`,
            math`**Pozitif sayıyla çarp.** Her tarafı 3 ile çarpınca eşitsizlik yönleri değişmez. \(-3\le y-2x^2\le3\). Ardından tüm taraflara \(2x^2\) ekleyerek \(2x^2-3\le y\le2x^2+3\) elde et.`,
            math`**Sınır eğrilerini yerleştir.** Alt parabol \(y=2x^2-3\) ve tepe noktası \((0,-3)\). Üst parabol \(y=2x^2+3\), tepe noktası \((0,3)\). İkisi de yukarı açılır ve y eksenine göre simetriktir. Her x için aralarındaki dikey uzaklık 6’dır.`,
            math`**Çizimi birkaç kesitle kur.** \(x=0\) doğrusu üzerinde \([-3,3]\), \(x=\pm1\) üzerinde \([-1,5]\), \(x=\pm2\) üzerinde \([5,11]\) y aralıklarını işaretle. Bu aralıkları paraboller arasında sürekli bir şerit olarak tara. Her iki parabolü de sürekli çiz.`,
            math`**İç, dış ve sınır noktalarını dene.** \((0,0)\) girdiyi 0 yapar ve içeridedir. \((0,4)\) girdiyi \(4/3\) yapar ve dışarıdadır. Alt parabolde girdi \(-1\) ve fonksiyon \(\pi\), üst parabolde girdi 1 ve fonksiyon 0 olur; sınırların dahil olması doğrulanır.`
          ],
          answer: math`\[D_f=\{(x,y)\in\mathbb R^2:2x^2-3\le y\le2x^2+3\}.\]`
        },
        {
          number: 'AI 08', title: 'Yatay parabol şeridinde arcsin', module: 'limits', generated: true,
          sourceQuestion: 'Defter · 3 — Arccos fonksiyonunun tanım kümesi',
          topic: {title: 'Aynı tanım koşulunu başka yönde yorumlama', explanation: [
            math`\(\arcsin u\) için de gerçel tanım koşulu \(-1\le u\le1\)’dir. Arcsin ile arccos farklı değerler verse de girdi aralıkları aynıdır. Bu yüzden tanım kümesini bulma mantığı değişmez.`,
            math`İfade \(y^2\) içerip x bakımından doğrusal olduğunda x’i yalnız bırakmak daha kolaydır. Böylece y sabitken izin verilen yatay aralık görünür. \(x=y^2+c\) eğrileri sağa açılan parabollerdir.`
          ]},
          question: [math`\(g(x,y)=\arcsin\bigl((x-y^2+1)/2\bigr)\) fonksiyonunun tanım kümesini bulun ve çizin.`],
          steps: [
            math`**Girdi aralığını kur.** \[-1\le\frac{x-y^2+1}{2}\le1.\] 2 pozitif olduğundan her tarafı 2 ile çarpmak eşitsizlik yönlerini korur ve \(-2\le x-y^2+1\le2\) verir.`,
            math`**x için çöz.** Her taraftan 1 çıkarınca \(-3\le x-y^2\le1\). Her tarafa \(y^2\) ekleyince \[y^2-3\le x\le y^2+1.\] Dolayısıyla soldaki sınır \(x=y^2-3\), sağdaki sınır \(x=y^2+1\).`,
            math`**Parabollerin yönünü belirle.** Her iki parabol sağa açılır. Tepe noktaları sırasıyla \((-3,0)\) ve \((1,0)\). x eksenine göre simetri vardır; çünkü y yerine \(-y\) yazmak \(y^2\)’yi değiştirmez.`,
            math`**Yatay aralıklarla bölgeyi tara.** \(y=0\) için \(-3\le x\le1\), \(y=\pm1\) için \(-2\le x\le2\), \(y=\pm2\) için \(1\le x\le5\). Bu aralıkları birleştirerek iki parabol arasını tara. Arcsin uç girdilerde tanımlı olduğu için iki sınırı da sürekli çiz.`,
            math`**Nokta kontrolü yap.** \((0,0)\)’da girdi \(1/2\) ve çıktı \(\pi/6\), yani nokta içeride. \((2,0)\)’da girdi \(3/2\), yani nokta dışarıda. Sol sınırda çıktı \(-\pi/2\), sağ sınırda \(\pi/2\) olur.`
          ],
          answer: math`\[D_g=\{(x,y)\in\mathbb R^2:y^2-3\le x\le y^2+1\}.\]`
        }
      ]
    },
    {
      title: 'Doğru, nokta ve diklik koşuluyla düzlem',
      problems: [
        {
          number: 'AI 09', title: 'Bir doğruyu içeren yeni düzlem', module: 'vectors', generated: true,
          sourceQuestion: 'Defter · 4 — Bir noktadan geçen ve bir doğruyu içeren düzlem',
          topic: {title: 'Düzlem içindeki iki vektörden normal üretme', explanation: [
            math`Bir düzlemdeki paralel olmayan iki vektörün vektörel çarpımı, o düzleme dik bir normal vektör verir. Doğrunun doğrultusu ilk vektördür. Doğru üzerindeki bir noktadan verilen noktaya giden vektör ikinci vektör olabilir.`,
            math`Normal \(\mathbf n=(a,b,c)\) ve düzlemdeki \(P=(x_0,y_0,z_0)\) biliniyorsa denklem \(a(x-x_0)+b(y-y_0)+c(z-z_0)=0\)’dır. Doğrunun tek bir noktasını doğrulamak yeterli değildir; parametrik denklemler her parametre için eşitliği sağlamalıdır.`
          ]},
          question: [math`\(P=(2,0,3)\) noktasından geçen ve \(x=1+2t,\ y=-1+t,\ z=2-t\) doğrusunu içeren düzlemin denklemini bulun.`],
          steps: [
            math`**Doğrudan bir nokta ve yön oku.** \(t=0\) için \(A=(1,-1,2)\). t katsayıları \(\mathbf d=(2,1,-1)\) doğrultusunu verir. Doğru \(A+t\mathbf d\) biçimindedir.`,
            math`**İkinci düzlem vektörünü oluştur.** \(\overrightarrow{AP}=P-A=(1,1,1)\). Bu vektör \(\mathbf d\)’nin katı değildir. Örneğin ikinci bileşen aynı katsayıyı 1 gerektirirken ilk bileşenler 1 ve 2’dir. Dolayısıyla iki bağımsız doğrultu elde ettik.`,
            math`**Vektörel çarpımı hesapla.** \[\mathbf n=\mathbf d\times\overrightarrow{AP}=\bigl(1\cdot1-(-1)\cdot1,\ (-1)\cdot1-2\cdot1,\ 2\cdot1-1\cdot1\bigr)=(2,-3,1).\] İkinci bileşendeki işarete dikkat et.`,
            math`**P noktasından denklemi kur.** \[2(x-2)-3(y-0)+(z-3)=0.\] Sabitleri toplayınca \(2x-3y+z-7=0\), yani \(2x-3y+z=7\).`,
            math`**Noktayı, yönü ve doğrunun tamamını kontrol et.** P için \(4+3=7\). Normal ile doğrultunun iç çarpımı \(4-3-1=0\). Parametrik koordinatları yazınca \(2(1+2t)-3(-1+t)+(2-t)=7+(4-3-1)t=7\). Böylece bütün doğru düzlemdedir.`
          ],
          answer: math`\[2x-3y+z=7.\]`
        },
        {
          number: 'AI 10', title: 'Normal vektörü sadeleştirerek düzlem bulma', module: 'vectors', generated: true,
          sourceQuestion: 'Defter · 4 — Bir noktadan geçen ve bir doğruyu içeren düzlem',
          topic: {title: 'Normal vektörün sıfırdan farklı katları', explanation: [
            math`Bir normal vektörü sıfırdan farklı herhangi bir sayıyla çarpmak düzlemin yönünü değiştirmez. Vektörel çarpımın bileşenlerinde ortak katsayı varsa daha küçük sayılara indirgemek işlemleri kolaylaştırır.`,
            math`Vektörel çarpımın sırası değiştiğinde yalnız işaret değişir. \(\mathbf u\times\mathbf v\) ile \(\mathbf v\times\mathbf u\) zıt normal verir; ikisi aynı düzlem denklemini üretir. Son denklemde tüm terimlerin birlikte ölçeklenmesi gerekir.`
          ]},
          question: [math`\(P=(-1,2,1)\) noktasından geçen ve \(x=2+t,\ y=-2t,\ z=-1+2t\) doğrusunu içeren düzlemin denklemini bulun.`],
          steps: [
            math`**Doğrunun verilerini ayır.** \(t=0\) için \(A=(2,0,-1)\) ve t katsayılarından \(\mathbf d=(1,-2,2)\). Verilen P noktasına giden vektör \(\overrightarrow{AP}=(-1-2,2-0,1-(-1))=(-3,2,2)\).`,
            math`**Tek bir düzlem bulunduğunu denetle.** \(\overrightarrow{AP}\), \(\mathbf d\)’ye paralel değildir. İlk bileşen katsayısı \(-3\) olsaydı ikinci bileşen 6 olmalıydı, oysa 2. Bu nedenle P doğru üzerinde değildir ve doğru ile P tek bir düzlem belirler.`,
            math`**Normal vektörü hesapla ve küçült.** \[\mathbf d\times\overrightarrow{AP}=((-2)2-2\cdot2,\ 2(-3)-1\cdot2,\ 1\cdot2-(-2)(-3))=(-8,-8,-4).\] \(-4\)’e bölerek \(\mathbf n=(2,2,1)\) seçebiliriz.`,
            math`**Nokta-normal formunu aç.** \[2(x+1)+2(y-2)+(z-1)=0.\] Sol taraftaki sabit \(2-4-1=-3\), dolayısıyla \(2x+2y+z=3\).`,
            math`**Sonucu yerine koyarak doğrula.** P için \(-2+4+1=3\). Doğru için \(2(2+t)+2(-2t)+(-1+2t)=3+(2-4+2)t=3\). Parametre yok olduğundan doğru bütünüyle düzlemdedir. Ayrıca \(\mathbf n\cdot\mathbf d=2-4+2=0\).`
          ],
          answer: math`\[2x+2y+z=3.\]`
        },
        {
          number: 'AI 11', title: 'İki noktayı içeren dik düzlem', module: 'vectors', generated: true,
          sourceQuestion: 'Defter · 5 — İki noktadan geçen ve başka bir düzleme dik olan düzlem',
          topic: {title: 'İki farklı diklik koşulundan normal bulma', explanation: [
            math`Aranan düzlem P ve Q’dan geçtiği için \(\overrightarrow{PQ}\) o düzlemin içindedir. Aranan normal bu vektöre diktir. İki düzlemin birbirine dik olması için normallerinin iç çarpımı da sıfır olmalıdır.`,
            math`Böylece aranan normal, hem \(\overrightarrow{PQ}\)’ya hem verilen düzlemin normaline dik seçilir. Bu iki vektör paralel değilse vektörel çarpımları sıfırdan farklıdır ve gerekli normal yönünü verir.`
          ]},
          question: [math`\(P=(1,-1,2)\) ve \(Q=(3,0,1)\) noktalarından geçen, \(x+2y+3z=5\) düzlemine dik düzlemin denklemini bulun.`],
          steps: [
            math`**Verilen düzlemin normalini oku.** x, y, z katsayıları \(\mathbf n_2=(1,2,3)\) verir. Sağdaki 5 sabiti düzlemin yerini belirler; diklik için yalnız normal yönü gerekir.`,
            math`**İki nokta arasındaki doğrultuyu bul.** \(\overrightarrow{PQ}=Q-P=(2,1,-1)\). Aranan normalin bu vektöre dik olması, P’den geçen düzlemin Q’yu da içermesini sağlar.`,
            math`**İki vektöre ortak dik yönü hesapla.** \[\mathbf n_2\times\overrightarrow{PQ}=(2(-1)-3\cdot1,\ 3\cdot2-1(-1),\ 1\cdot1-2\cdot2)=(-5,7,-3).\] İşareti değiştirip \(\mathbf n=(5,-7,3)\) alalım.`,
            math`**P ile düzlemi yaz.** \[5(x-1)-7(y+1)+3(z-2)=0.\] Sabit terim \(-5-7-6=-18\), dolayısıyla \(5x-7y+3z=18\).`,
            math`**Her koşulu ayrı doğrula.** P için \(5+7+6=18\), Q için \(15+0+3=18\). Normallerin iç çarpımı \((5,-7,3)\cdot(1,2,3)=5-14+9=0\). Böylece iki nokta üzerinde olma ve dik olma koşulları birlikte sağlanır.`
          ],
          answer: math`\[5x-7y+3z=18.\]`
        },
        {
          number: 'AI 12', title: 'Diklik koşulunu iç çarpımla doğrulama', module: 'vectors', generated: true,
          sourceQuestion: 'Defter · 5 — İki noktadan geçen ve başka bir düzleme dik olan düzlem',
          topic: {title: 'Nokta koşulu ile yön koşulunu ayırma', explanation: [
            math`Düzlem denklemindeki katsayılar yönü, sabit terim konumu belirler. Önce diklik koşullarından katsayıları bulup ardından bir noktayı kullanarak sabiti hesaplamak düzenli bir çözüm yoludur.`,
            math`Bir vektörel çarpım sonucunu kontrol etmenin hızlı yolu, sonucun başlangıçtaki iki vektörle iç çarpımını almaktır. İki sonuç da sıfır çıkmalı. Böyle bir kontrol işaret hatalarını denklemi kurmadan yakalayabilir.`
          ]},
          question: [math`\(P=(0,2,-1)\) ve \(Q=(1,0,2)\) noktalarından geçen, \(2x-y+z=4\) düzlemine dik düzlemi bulun.`],
          steps: [
            math`**İki temel vektörü yaz.** Verilen düzlemin normali \(\mathbf n_2=(2,-1,1)\). Noktaların farkı \(\overrightarrow{PQ}=(1,-2,3)\). Aranan normalin bu ikisine de dik olması gerekir.`,
            math`**Vektörel çarpımı al.** \[\mathbf n_2\times\overrightarrow{PQ}=((-1)3-1(-2),\ 1\cdot1-2\cdot3,\ 2(-2)-(-1)1)=(-1,-5,-3).\] Eşdeğer normal \(\mathbf n=(1,5,3)\) olarak seçilebilir.`,
            math`**Normalin iki dikliğini kontrol et.** \(\mathbf n\cdot\mathbf n_2=2-5+3=0\) ve \(\mathbf n\cdot\overrightarrow{PQ}=1-10+9=0\). Vektör sıfırdan farklı olduğundan geçerli bir düzlem normalidir.`,
            math`**Konumu P ile belirle.** \[1(x-0)+5(y-2)+3(z+1)=0.\] Açınca \(x+5y+3z-7=0\). Denklem \(x+5y+3z=7\).`,
            math`**İkinci noktayı da denetle.** P için \(0+10-3=7\), Q için \(1+0+6=7\). Önceden doğruladığımız normal dikliği de korunduğu için bütün koşullar sağlanmıştır. Verilen düzlemin 4 sabitini aranan düzleme taşımamız gerekmiyordu.`
          ],
          answer: math`\[x+5y+3z=7.\]`
        }
      ]
    },
    {
      title: 'Teğet düzlem ve normal doğru',
      problems: [
        {
          number: 'AI 13', title: 'Eliptik logaritmik yüzey', module: 'gradient', generated: true,
          sourceQuestion: 'Defter · 6 — Logaritmik yüzeye teğet düzlem ve normal doğru',
          topic: {title: 'Kısmi türevlerden teğet düzlem kurma', explanation: [
            math`\(z=f(x,y)\) yüzeyinin \((x_0,y_0)\) üzerindeki noktasının üçüncü koordinatı \(z_0=f(x_0,y_0)\)’dır. Teğet düzlem \(z-z_0=f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)\) denklemiyle bulunur.`,
            math`Normal doğrultusu \((f_x,f_y,-1)\) olarak seçilebilir. Bunun nedeni yüzeyi \(F(x,y,z)=f(x,y)-z=0\) şeklinde yazınca gradyanın \(\nabla F=(f_x,f_y,-1)\) olmasıdır. Normal doğru, yüzey noktası ile bu doğrultuyu kullanır.`
          ]},
          question: [math`\(z=\ln(x^2+2y^2)\) yüzeyinin \((x,y)=(2,-1)\) noktasına karşılık gelen teğet düzlemini ve normal doğrusunu bulun.`],
          steps: [
            math`**Yüzey noktasını ve tanımlılığı bul.** \(2^2+2(-1)^2=6>0\), yani logaritma burada ve yakınında tanımlıdır. Yükseklik \(z_0=\ln6\), nokta \(P=(2,-1,\ln6)\).`,
            math`**Zincir kuralını iki değişkene uygula.** İç fonksiyon \(u=x^2+2y^2\) için \(u_x=2x\), \(u_y=4y\). Dolayısıyla \[f_x=\frac{2x}{x^2+2y^2},\qquad f_y=\frac{4y}{x^2+2y^2}.\] y türevindeki 4, \(2y^2\)’nin türevidir.`,
            math`**Noktadaki eğimleri hesapla.** \(f_x(2,-1)=4/6=2/3\), \(f_y(2,-1)=-4/6=-2/3\). Teğet düzlem \[z-\ln6=\frac23(x-2)-\frac23(y+1).\] y farkı \(y-(-1)=y+1\) olduğundan işarete dikkat et.`,
            math`**Normal vektörü düzlemden çıkar.** Denklemi 3 ile çarpıp tek tarafa taşı. \[2(x-2)-2(y+1)-3(z-\ln6)=0.\] Katsayılar \(\mathbf n=(2,-2,-3)\) normalini verir. Bu, \((2/3,-2/3,-1)\) vektörünün 3 katıdır.`,
            math`**Normal doğruyu parametreleştir.** P’ye normalin t katını ekle. \[(x,y,z)=(2,-1,\ln6)+t(2,-2,-3),\quad t\in\mathbb R.\] Bileşenler \(x=2+2t,\ y=-1-2t,\ z=\ln6-3t\).`,
            math`**Nokta ve diklik kontrolü yap.** \(t=0\) P’yi verir ve P teğet düzlem denkleminde sıfır farklar oluşturur. Teğet yönler \((1,0,2/3)\) ve \((0,1,-2/3)\) seçilebilir. Normalle iç çarpımları \(2-2=0\) ve \(-2+2=0\). Böylece normal doğru iki bağımsız teğet yöne de diktir.`
          ],
          answer: math`Teğet düzlem \[z=\ln6+\frac23(x-2)-\frac23(y+1).\] Normal doğru \[(x,y,z)=(2,-1,\ln6)+t(2,-2,-3),\quad t\in\mathbb R.\]`
        },
        {
          number: 'AI 14', title: 'Sabit eklenmiş logaritmik yüzey', module: 'gradient', generated: true,
          sourceQuestion: 'Defter · 6 — Logaritmik yüzeye teğet düzlem ve normal doğru',
          topic: {title: 'Yüzeydeki yükseklik ve normalin üçüncü bileşeni', explanation: [
            math`Verilen \((x_0,y_0)\) yalnız taban düzlemindeki noktadır. Üç boyutlu teğet düzlem ve normal doğru için önce \(f(x_0,y_0)\) hesaplanır. Normalin üçüncü bileşeninin sıfır alınması, genel olarak yanlış bir doğrultu verir.`,
            math`Logaritmanın içindeki sabit, türev alınırken sıfır olur fakat paydada ve yüzey yüksekliğinde kalır. Bu soruda \(3x^2+y^2+1\ge1\), dolayısıyla yüzey bütün gerçel \((x,y)\) çiftlerinde düzgün tanımlıdır.`
          ]},
          question: [math`\(z=\ln(3x^2+y^2+1)\) yüzeyinin \((x,y)=(-1,2)\) noktasındaki teğet düzlemini ve normal doğrusunu bulun.`],
          steps: [
            math`**Üç boyutlu noktayı tamamla.** İç ifade \(3(-1)^2+2^2+1=3+4+1=8\). Böylece \(z_0=\ln8\) ve \(P=(-1,2,\ln8)\).`,
            math`**Kısmi türevleri zincir kuralıyla bul.** \[f_x(x,y)=\frac{6x}{3x^2+y^2+1},\qquad f_y(x,y)=\frac{2y}{3x^2+y^2+1}.\] Sabit 1’in türevi sıfırdır, ancak logaritmanın türevinden gelen paydada 1 durur.`,
            math`**Noktada yerine koy.** \(f_x(-1,2)=-6/8=-3/4\), \(f_y(-1,2)=4/8=1/2\). Dolayısıyla \[z-\ln8=-\frac34(x+1)+\frac12(y-2).\] x farkı \(x-(-1)=x+1\) olur.`,
            math`**Normal yönünü bul.** Denklemin iki tarafını 4 ile çarpıp düzenleyince \[-3(x+1)+2(y-2)-4(z-\ln8)=0.\] Buradan \(\mathbf n=(-3,2,-4)\) elde edilir. Pozitif katı veya negatif katı da aynı normal doğruyu verir.`,
            math`**Normal doğruyu yaz.** \[(x,y,z)=(-1,2,\ln8)+t(-3,2,-4),\quad t\in\mathbb R.\] Ayrı denklemler \(x=-1-3t,\ y=2+2t,\ z=\ln8-4t\).`,
            math`**Sonucu iki yolla kontrol et.** P teğet düzlemi sağlar ve \(t=0\) normal doğruda P’yi verir. Teğet yönler \((1,0,-3/4)\) ve \((0,1,1/2)\) ile normalin iç çarpımları sırasıyla \(-3+3=0\), \(2-2=0\). Ayrıca normal doğruyu düzlemin sol tarafına yazınca \(9t+4t+16t=29t\) çıkar; doğru düzlemi yalnız P’de keser.`
          ],
          answer: math`Teğet düzlem \[z=\ln8-\frac34(x+1)+\frac12(y-2).\] Normal doğru \[(x,y,z)=(-1,2,\ln8)+t(-3,2,-4),\quad t\in\mathbb R.\]`
        }
      ]
    }
  ];
})();
