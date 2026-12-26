(() => {
  'use strict';
  const R = String.raw;
  window.MAT1_CRITICAL_FIRST = [
    {
      id: 'numbers',
      week: '1. Hafta',
      takeaway: 'Aralık uçlarını eşitlik koşuluyla, kompleks sayının açısını bulunduğu bölgeyle belirle.',
      points: [
        {
          title: 'Aralık ve işaret',
          body: 'Eşitsizlikte sınır değerini yerine koy. Koşulu sağlıyorsa kapalı uç kullan. İşareti bilinmeyen bir ifadeyle çarpmadan önce işaretini incele. Negatif sayıyla çarpmak eşitsizliğin yönünü ters çevirir.',
          formula: R`a\le x<b\iff x\in[a,b)`,
          section: 0
        },
        {
          title: 'Mutlak değeri uzaklık olarak oku',
          body: 'Pozitif r için küçük olma koşulu a’nın çevresinde bir aralık, büyük olma koşulu iki dış aralık verir. Eşitliğe izin veren eşitsizlikte sınır noktalarını da al.',
          formula: R`\begin{gathered}|x-a|<r\iff a-r<x<a+r\\ |x-a|>r\iff x<a-r\ \text{veya}\ x>a+r\end{gathered}`,
          section: 1
        },
        {
          title: 'Kompleks bölmede eşlenik kullan',
          body: 'Çarpımı açarken i² yerine −1 yaz. Bölmede payı ve paydayı paydanın eşleniğiyle çarp. Oluşan reel paydayı hem reel hem sanal terime böl.',
          formula: R`i^2=-1,\quad \overline{a+bi}=a-bi,\quad z\bar z=|z|^2`,
          section: 2
        },
        {
          title: 'Kutupsal biçimde bölgeyi kontrol et',
          body: 'Modülü orijine uzaklıktan bul. Açıyı seçerken reel ve sanal kısımların işaretlerini birlikte kullan. Sonucu kosinüs ve sinüs bileşenlerine dönerek doğrula.',
          formula: R`z=r(\cos\theta+i\sin\theta),\quad r=\sqrt{a^2+b^2}`,
          section: 3
        },
        {
          title: 'İşaret tablosu ve katlılık kuralı',
          body: 'İkinci derece veya kesirli eşitsizlikte işareti bilinmeyen çarpanla içler-dışlar çarpımı yapma; tüm terimleri tek kesirde toplayıp sıfırla karşılaştır. Pay ve payda köklerini sayı doğrusunda sırala; tek katlı kökte işaret değişir, çift katlı kökte işaret korunur. ≤ veya ≥ durumunda bile paydayı sıfır yapan kökleri daima açık parantezle dışla.',
          formula: R`\begin{gathered}\frac{P(x)}{Q(x)}\le 0\quad(Q(x)\ne0)\\ (x-r)^{2m+1}:\ \text{işaret değişir},\qquad (x-r)^{2m}:\ \text{işaret korunur}\end{gathered}`,
          section: 4
        },
        {
          title: 'Supremum–infimum, tamlık ve üçgen eşitsizliği',
          body: 'Boş olmayan ve üstten sınırlı her reel kümenin en küçük üst sınırı (sup) vardır; sup kümeye aitse aynı zamanda maksimumdur. Üçgen eşitsizliği |a+b| ≤ |a|+|b| ve ters üçgen eşitsizliği ||a|−|b|| ≤ |a−b| analiz ispatlarının temel aracıdır.',
          formula: R`\begin{gathered}||a|-|b||\le |a-b|\le |a|+|b|\\ s=\sup A \iff (\forall a\in A,\ a\le s)\ \text{ve}\ (\forall\varepsilon>0\ \exists a\in A:\ s-\varepsilon<a)\end{gathered}`,
          section: 5
        },
        {
          title: 'Euler biçimi, kompleks n. kökler ve geometrik yerler',
          body: 'z = r e^(iθ) gösteriminde zⁿ = w denkleminin n farklı kökü yarıçapı r^(1/n) olan çember üzerinde 2π/n açıyla düzgün n-gen oluşturur. |z−z₀| = r çember, |z−a| = |z−b| ise orta dikme doğrusudur.',
          formula: R`z_k=r^{1/n}\exp\!\left(i\frac{\theta+2k\pi}{n}\right)\quad (k=0,1,\ldots,n-1)`,
          section: 6
        }
      ],
      trap: 'Karekökten kareyi çıkarırken √(x²)=|x| yaz. Kompleks düzlemde z=0 için bir argüman seçme.'
    },
    {
      id: 'sequences',
      week: '2–3. Hafta',
      takeaway: 'Yakınsaklık için dizinin sonlu bir sayıya yaklaştığını göster. Özyinelemeli dizide limit denklemini yakınsaklığı kurduktan sonra yaz.',
      points: [
        {
          title: 'Yakınsaklığın ε–N ölçütü',
          body: 'Her pozitif hata payı ε için öyle bir N seç ki N’den sonraki bütün terimler L’ye ε’dan daha yakın olsun. Kanıtta |aₙ−L|<ε eşitsizliğini sağlayacak bir indis eşiği bul.',
          formula: R`\begin{gathered}a_n\to L\iff \forall\varepsilon>0\ \exists N\in\mathbb N\\ n>N\ \Rightarrow\ |a_n-L|<\varepsilon\end{gathered}`,
          section: 2
        },
        {
          title: 'Monotonluğu ve sınırı ayrı incele',
          body: 'Ardışık terimlerin farkına bak. Terimler pozitifse oranı 1 ile de kıyaslayabilirsin. Azalmayan dizide üst sınır, artmayan dizide alt sınır aramak yakınsaklık kanıtı için yeterlidir.',
          formula: R`a_{n+1}-a_n\ge0\ \Rightarrow\ (a_n)\text{ azalmayan}`,
          section: 1
        },
        {
          title: 'Limitte baskın terim ve sıkıştırma',
          body: 'Rasyonel dizide pay ve paydayı paydanın en büyük n kuvvetine böl. Sinüs gibi sınırlı bir çarpanı sıfıra giden bir terimle çarparken mutlak değere bir üst sınır bul.',
          formula: R`|b_n|\le M,\quad a_n\to0\ \Rightarrow\ |a_nb_n|\le M|a_n|\to0`,
          section: 3
        },
        {
          title: 'Özyinelemeli dizinin limitini seç',
          body: 'Önce monotonluk ve uygun sınırla yakınsaklığı kanıtla. Geçiş fonksiyonu limit noktasında sürekliyse bağıntıda limite geç. Birden çok aday çıkarsa dizinin sınırlarını kullan.',
          formula: R`a_{n+1}=F(a_n),\quad a_n\to L\quad\Longrightarrow\quad L=F(L)\quad(F\text{, }L\text{’de sürekli})`,
          section: 3
        },
        {
          title: 'Sıkıştırma Teoremi ve alt dizilerle ıraksaklık',
          body: 'Yeterince büyük n için bₙ ≤ aₙ ≤ cₙ kurulup bₙ ve cₙ aynı sonlu L sayısına yakınsıyorsa aₙ de L’ye yakınsar. Yakınsak bir dizinin tüm alt dizileri aynı L limitine gider; bu nedenle tek ve çift indisli gibi iki alt dizi farklı limitlere yaklaşıyorsa dizi ıraksaktır.',
          formula: R`\begin{gathered}b_n\le a_n\le c_n\ (n\ge N_0),\quad b_n,c_n\to L\ \Longrightarrow\ a_n\to L\\ a_{2k}\to L_1\ne L_2\leftarrow a_{2k-1}\ \Longrightarrow\ (a_n)\ \text{ıraksak}\end{gathered}`,
          section: 4
        },
        {
          title: 'Özel dizi limitleri ve köklü eşlenik',
          body: 'Geometrik terim rⁿ (|r| < 1) ile xⁿ/n! sıfıra, n^(1/n) ve c^(1/n) (c > 0) bire, (1 + a/n)ⁿ ise eᵃ sayısına yakınsar. √(n² + an) − n gibi ∞ − ∞ farklarında ifadeyi eşleniğiyle çarpıp bölerek pay ve paydayı n ile sadeleştir.',
          formula: R`\begin{gathered}\lim_{n\to\infty}\left(1+\frac{a}{n}\right)^n=e^a,\quad \lim_{n\to\infty}n^{1/n}=1,\quad \lim_{n\to\infty}\frac{x^n}{n!}=0\\ \lim_{n\to\infty}\left(\sqrt{n^2+an}-n\right)=\lim_{n\to\infty}\frac{an}{\sqrt{n^2+an}+n}=\frac{a}{2}\end{gathered}`,
          section: 5
        },
        {
          title: 'Sürekli fonksiyon teoremi, oran testi ve sürekli uzantı',
          body: 'aₙ → L ve f, L’de sürekli ise f(aₙ) → f(L) olur. Pozitif terimli dizilerde aₙ₊₁/aₙ → L < 1 ise aₙ → 0, L > 1 ise aₙ → +∞ elde edilir. f(n) = aₙ için lim[x→∞] f(x) = L varsa aₙ → L bulunur.',
          formula: R`a_n>0,\ \lim_{n\to\infty}\frac{a_{n+1}}{a_n}=L<1\ \Longrightarrow\ a_n\to 0;\qquad f(a_n)\to f(L)`,
          section: 6
        },
        {
          title: 'Bolzano–Weierstrass ve Cauchy dizileri',
          body: 'Her sınırlı reel dizinin yakınsak bir alt dizisi vardır. Reel sayılar tam olduğundan bir dizi ancak ve ancak Cauchy koşulunu (m,n ≥ N için |aₘ − aₙ| < ε) sağlıyorsa yakınsaktır.',
          formula: R`\forall\varepsilon>0\ \exists N:\ m,n\ge N\ \Longrightarrow\ |a_m-a_n|<\varepsilon`,
          section: 7
        }
      ],
      trap: '(−1)ⁿ sınırlıdır ama tek ve çift indislerde farklı değerlere gider. Sınırlılığın yanında yakınsaklık için bir gerekçe daha gerekir.'
    },

    // =========================================================================
    // 4. HAFTA SONRASI KAPSAMLI KONU ÖZETLERİ VE KRİTİK NOTLAR
    // =========================================================================
    {
      id: 'functions',
      week: '4. Hafta · Fonksiyonlar',
      takeaway: 'Sadeleştirme yapmadan önce tüm tanım kısıtlarının kesişimini al; görüntü kümesi ve ters fonksiyon hesabında tanım aralığının sınırlarını adım adım taşı.',
      overview: [
        'Fonksiyonlar modülü, limit ve türev sorularında hata yapmamanın temel sigortasıdır: bir ifadenin nerede tanımlı olduğunu bilmeden ne süreklilik ne kritik nokta ne de asimptot analizi yapılabilir. Birleşik bir ifadede payda sıfırları, çift dereceli kök içleri, ln argümanları ve ters trigonometrik sınırlar ayrı ayrı yazılıp kesiştirilir.',
        'Grafik okuma, simetri (tek/çift), ölçekleme–öteleme dönüşümleri ve temel trigonometrik özdeşlikler ise karmaşık görünen ifadeleri türev veya limit almadan önce tek satıra indiren cebirsel araçlardır.'
      ],
      points: [
        {
          title: 'Tanım kümesi (D_f) ve görüntü kümesi (f(D_f)) analizi',
          body: 'En geniş reel tanım kümesini bulurken sadeleştirme yapmadan özgün ifadeye bak: her payda ≠ 0, çift dereceli kök içi ≥ 0 (paydadaysa kesin > 0), logaritma içi > 0 ve arcsin/arccos içi [−1, 1] olmalıdır. Görüntü kümesi için ise bulunan D_f aralığında tam kareye tamamlama, kök sınırlarını (0 ≤ √u ≤ M) eşitsizlikle dönüştürme veya y = f(x) denklemini x için çözüp reel x şartını inceleme yöntemlerini kullan.',
          formula: R`\begin{gathered}D_f=\bigcap\bigl\{\text{payda}\ne 0,\ \sqrt[2k]{u}\Rightarrow u\ge0,\ \ln u\Rightarrow u>0,\ \arcsin u\Rightarrow |u|\le1\bigr\}\\ f(x)=c-\sqrt{R^2-x^2}\ (|x|\le R)\ \Longrightarrow\ 0\le\sqrt{R^2-x^2}\le R\ \Longrightarrow\ f(D_f)=[c-R,\,c]\end{gathered}`,
          section: 0
        },
        {
          title: 'Dört işlem, bileşke (f ∘ g) ve ters fonksiyon (f⁻¹)',
          body: 'f ± g ve f·g ortak D_f ∩ D_g kümesinde tanımlıdır; f/g için g(x) = 0 kökleri ayrıca çıkarılır. (f ∘ g)(x) = f(g(x)) bileşkesinin tanım kümesi yalnızca sonuç formülüne bakılarak bulunmaz; hem x ∈ D_g olmalı hem de ara çıktı g(x) ∈ D_f şartını sağlamalıdır. Ters fonksiyon bulurken y = f(x) eşitliğinden x’i yalnız bırak, x ↔ y değiştir ve D_(f⁻¹) = f(D_f) olduğunu mutlaka yaz.',
          formula: R`\begin{gathered}D_{f\circ g}=\bigl\{x\in D_g:\ g(x)\in D_f\bigr\},\qquad (f\circ g)^{-1}=g^{-1}\circ f^{-1}\\ f(x)=\frac{ax+b}{cx+d}\ (ad-bc\ne0)\ \Longrightarrow\ f^{-1}(x)=\frac{-dx+b}{cx-a},\quad D_f=\mathbb R\setminus\left\{-\tfrac{d}{c}\right\},\ f(D_f)=\mathbb R\setminus\left\{\tfrac{a}{c}\right\}\end{gathered}`,
          section: 1
        },
        {
          title: 'Tek–çift simetri ve öteleme dönüşümleri',
          body: 'Teklik veya çiftlik için ilk zorunlu koşul tanım kümesinin orijine göre simetrik olmasıdır (x ∈ D_f ⇒ −x ∈ D_f); örneğin [−2, 3] üzerindeki hiçbir fonksiyon ne tek ne çifttir. f(−x) = f(x) ise çift (y ekseni simetrisi), f(−x) = −f(x) ise tektir (orijin simetrisi, 0 ∈ D_f ise f(0) = 0). y = f(x − h) + k dönüşümü grafiği h birim yatay (h > 0 sağa), k birim düşey öteler.',
          formula: R`\begin{gathered}f(-x)=f(x)\ (\text{çift}),\qquad f(-x)=-f(x)\ (\text{tek})\\ \text{çift}\cdot\text{tek}=\text{tek},\quad \text{tek}\cdot\text{tek}=\text{çift},\quad f\bigl(g(x)\bigr):\ g\text{ çiftse bileşke daima çifttir}\end{gathered}`,
          section: 2
        },
        {
          title: 'Parçalı, rasyonel ve periyodik trigonometrik grafikler',
          body: 'Parçalı fonksiyonda her kural yalnızca kendi alt aralığında çizilir; eşitlik içeren uç içi dolu (•), içermeyen uç içi boş (◦) çemberle gösterilir. Trigonometrik fonksiyonlarda b ≠ 0 için sin(bx), cos(bx), sec(bx), csc(bx) esas periyodu 2π/|b| iken tan(bx) ve cot(bx) esas periyodu π/|b| olur; tanjant x = π/2 + kπ noktalarında düşey asimptot yapar.',
          formula: R`T_{\sin(bx)}=T_{\cos(bx)}=\frac{2\pi}{|b|},\qquad T_{\tan(bx)}=T_{\cot(bx)}=\frac{\pi}{|b|}\quad(b\ne 0)`,
          section: 3
        },
        {
          title: 'Ölçekleme, yansıma ve sınav trigonometri özdeşlikleri',
          body: 'y = A f(b(x − c)) + d genel dönüşümünde |A| dikey genliği çarpar, A < 0 x eksenine göre yansıtır; |b| ise yatay ekseni 1/|b| oranında daraltır/genişletir ve b < 0 y eksenine göre yansıtır. Limit, türev ve denklem sorularında Pisagor, toplam–fark, iki kat açı ve yarım açı (kare indirgeme) özdeşlikleri ifadeyi doğrudan sadeleştirir.',
          formula: R`\begin{gathered}\sin^2x+\cos^2x=1,\qquad 1+\tan^2x=\sec^2x,\qquad 1+\cot^2x=\csc^2x\\ \sin(2x)=2\sin x\cos x,\qquad \cos(2x)=\cos^2x-\sin^2x=2\cos^2x-1=1-2\sin^2x\\ \sin^2x=\frac{1-\cos(2x)}{2},\qquad \cos^2x=\frac{1+\cos(2x)}{2}\end{gathered}`,
          section: 4
        },
        {
          title: 'Bire bir (injektif), örten (sürjektif) ve bijektiflik',
          body: 'Her yatay doğrunun grafiği en fazla bir noktada kesmesi bire birlik (f(x₁) = f(x₂) ⇒ x₁ = x₂) demektir; kesin artan veya kesin azalan her fonksiyon otomatik olarak bire birdir. Değer kümesi görüntü kümesine eşitse fonksiyon örtendir; hem bire bir hem örten (bijektif) fonksiyonların tersi vardır ve y = f⁻¹(x) grafiği y = f(x)’in y = x doğrusuna göre simetriğidir.',
          formula: R`f:A\to B\ \text{bijektif}\iff \bigl(\forall x_1,x_2\in A,\ f(x_1)=f(x_2)\Rightarrow x_1=x_2\bigr)\ \text{ve}\ f(A)=B`,
          section: 5
        },
        {
          title: 'Polinom, rasyonel ve özel fonksiyonlar: ⌊x⌋ ve sgn(x)',
          body: 'Polinomlarda tek katlı kök ekseni keser, çift katlı kök eksene teğet kalır; uç davranışı en yüksek dereceli terim aₙxⁿ belirler. Tam değer fonksiyonu ⌊x⌋, x’ten küçük veya eşit en büyük tam sayıyı verir (negatiflerde sola yuvarlar: ⌊−2,3⌋ = −3) ve her tam sayıda sıçrama yapar. İşaret fonksiyonu sgn(x) = x/|x| (x ≠ 0) ve sgn(0) = 0 olup x = 0’da sıçrama süreksizliğine sahiptir.',
          formula: R`\lfloor x\rfloor=n\iff n\le x<n+1\ (n\in\mathbb Z),\qquad |x|=x\,\operatorname{sgn}(x),\qquad \operatorname{sgn}(x)=\begin{cases}1,&x>0\\0,&x=0\\-1,&x<0\end{cases}`,
          section: 6
        }
      ],
      formulaSheet: [
        {
          badge: 'LN & TANIM KÜMESİ',
          title: 'Sorularda çıkan ln simetrisi ve logaritma kuralları',
          body: 'ln fonksiyonu yalnızca kesin pozitif argümanda tanımlıdır. f(x) = ln((a+x)/(a−x)) tipi ifadelerde (−a, a) simetrik aralığında ln(A/B) = −ln(B/A) özelliği fonksiyonu tek fonksiyon yapar.',
          formulas: [
            R`\ln(AB)=\ln A+\ln B,\quad \ln\!\left(\frac{A}{B}\right)=\ln A-\ln B,\quad \ln(u^k)=k\ln u\quad(A,B,u>0)`,
            R`f(x)=\ln\!\left(\frac{1+x}{1-x}\right)\ (|x|<1)\ \Longrightarrow\ f(-x)=\ln\!\left(\frac{1-x}{1+x}\right)=-\ln\!\left(\frac{1+x}{1-x}\right)=-f(x)`
          ]
        },
        {
          badge: 'TRİGO & TERS TRİGO CEBİRİ',
          title: 'Dik üçgen yöntemi ve esas dal (arccos / arcsin) değerleri',
          body: 'sin(2 arctan x) veya tan(arcsin x) sorularında açıya θ deyip dik üçgen kur. arccos(cos α) ifadesinde sonuç doğrudan α olmayabilir; açıyı [0, π] esas aralığına katlayarak çıkar.',
          formulas: [
            R`\theta=\arctan x\ \Longrightarrow\ \sin(2\theta)=2\sin\theta\cos\theta=\frac{2x}{1+x^2},\qquad \tan(\arcsin x)=\frac{x}{\sqrt{1-x^2}}`,
            R`\arcsin(\sin\alpha)\in\left[-\frac{\pi}{2},\frac{\pi}{2}\right],\qquad \arccos(\cos\alpha)\in[0,\pi],\qquad \arctan(\tan\alpha)\in\left(-\frac{\pi}{2},\frac{\pi}{2}\right)`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'Bileşkede gizli tanım kümesi daralması',
          when: 'f(x) = 1/(x − 2) ve g(x) = 1/x gibi rasyonel/köklü fonksiyonlarda D_(f∘g) sorulduğunda:',
          steps: [
            'Önce iç fonksiyonun kısıtını yaz: g(x) = 1/x için x ≠ 0.',
            'Sonra ara çıktıyı dış fonksiyonun kısıtına sok: g(x) ≠ 2 ⇒ 1/x ≠ 2 ⇒ x ≠ 1/2.',
            'İki koşulu kesiştir; sadeleşmiş x/(1 − 2x) formülüne aldanıp x = 0 noktasını içeri alma.'
          ],
          formula: R`(f\circ g)(x)=\frac{1}{\frac{1}{x}-2}=\frac{x}{1-2x},\qquad D_{f\circ g}=\mathbb R\setminus\left\{0,\,\frac12\right\}`
        },
        {
          title: 'Esas dal tuzağı: arccos(cos(4π/3)) + arcsin(sin(5π/6))',
          when: 'Ters trigonometrik fonksiyonun içinde π’yi veya π/2’yi aşan özel açı verildiğinde:',
          steps: [
            'cos(4π/3) = −1/2 değerini bul; [0, π] aralığında kosinüsü −1/2 olan tek açı 2π/3’tür.',
            'sin(5π/6) = 1/2 değerini bul; [−π/2, π/2] aralığında sinüsü 1/2 olan tek açı π/6’dır.',
            'Elde edilen esas dal açılarını topla: 2π/3 + π/6 = 5π/6.'
          ],
          formula: R`\arccos\!\left(\cos\frac{4\pi}{3}\right)+\arcsin\!\left(\sin\frac{5\pi}{6}\right)=\arccos\!\left(-\frac12\right)+\arcsin\!\left(\frac12\right)=\frac{2\pi}{3}+\frac{\pi}{6}=\frac{5\pi}{6}`
        }
      ],
      trap: 'Sadeleşen bir çarpanın sıfır olduğu x değerini tanım kümesine geri ekleme. Örneğin (x²−1)/(x−1) için x=1 dışarıda kalır.',
      traps: [
        'Sadeleşen çarpanın sıfırını tanım kümesine geri ekleme: (x² − 1)/(x − 1) ile x + 1 aynı fonksiyon değildir; x = 1 tanımsızdır.',
        'ln(x²) fonksiyonunun tanım kümesi x ≠ 0 iken 2 ln x fonksiyonunun tanım kümesi yalnızca x > 0’dır; ln(x²) = 2 ln|x| yazmadan üssü başa indirme.',
        '⌊−2,3⌋ değerini −2 sanma: tam değer sayı doğrusunda daima sola yuvarlar, dolayısıyla ⌊−2,3⌋ = −3’tür.',
        'sin(x − π/6) = cos x gibi denklemlerde cos x = sin(π/2 − x) dönüşümü yaparken ikinci dal olan u = π − v + 2kπ çözüm ailesini unutma.'
      ]
    },

    {
      id: 'limits',
      week: '5. Hafta · Limit',
      takeaway: 'Önce yerine koyup belirsizlik türünü teşhis et: 0/0’da çarpan/eşlenik/trig–ln kalıbı, salınımda sıkıştırma, ±∞ uçlarında ise baskın terim ve √(x²) = |x| kuralını uygula.',
      overview: [
        'Limit, fonksiyonun a noktasındaki değerini değil a’nın delikli komşuluğundaki hedefini ölçer. 1. vize kapsamında L’Hôpital henüz kullanılmadığından (veya yasaklandığından) tüm 0/0 ve ∞/∞ belirsizliklerini çarpanlara ayırma, köklü eşlenik, trigonometrik kalıplar ve temel üstel–logaritmik limit özdeşlikleriyle çözebilmek şarttır.',
        'Parçalı fonksiyonlar, mutlak değer |u(x)|, tam değer ⌊x⌋ ve 1/x üssü içeren e^(1/x) ifadelerinde yaklaşım yönü sonucu kökten değiştirir; bu sorularda işe her zaman sol limit (x → a⁻) ve sağ limit (x → a⁺) ayrımıyla başla.'
      ],
      points: [
        {
          title: 'Tek taraflı limitler ve iki yönlü limit koşulu',
          body: 'x → a limiti f(a) değerinden tamamen bağımsızdır. Sonlu iki yönlü limitin var olması için sol limit lim[x→a⁻] f(x) ile sağ limit lim[x→a⁺] f(x) ayrı ayrı sonlu çıkmalı ve birbirine eşit olmalıdır. Mutlak değer |g(x)| içeren kesirlerde yaklaşım yönüne göre g(x)’in işaretini belirleyip mutlak değeri kaldır.',
          formula: R`\lim_{x\to a}f(x)=L\iff \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L\qquad\bigl(f(a)\ \text{tanımsız veya farklı olabilir}\bigr)`,
          section: 0
        },
        {
          title: '0/0 belirsizliğinde çarpanlara ayırma ve köklü eşlenik',
          body: 'Yerine koyma 0/0 verdiğinde hem payı hem paydayı sıfırlayan gizli (x − a) çarpanını ortaya çıkar. Polinomlarda çarpanlara ayır; √A − √B içeren kesirlerde pay ve paydayı √A + √B eşleniğiyle çarpıp A − B farkından gelen (x − a) terimini x ≠ a komşuluğunda sadeleştir.',
          formula: R`\frac{\sqrt{u(x)}-c}{x-a}=\frac{u(x)-c^2}{(x-a)\bigl(\sqrt{u(x)}+c\bigr)}\qquad(x\ne a,\ \sqrt{u(a)}=c>0)`,
          section: 1
        },
        {
          title: 'Sıkıştırma (Sandviç) Teoremi ve sin u / u temel limiti',
          body: 'sin(1/x) veya cos(1/x) gibi [−1, 1] arasında sonsuz kez salınan çarpanlarda çarpım limiti kuralı uygulanamaz; −1 ≤ sin(…) ≤ 1 eşitsizliğini sıfıra giden |g(x)| çarpanıyla çarparak Sıkıştırma Teoremini kur. Radyan açıda u → 0 iken (sin u)/u → 1 ve (tan u)/u → 1 tüm trigonometrik limitlerin omurgasıdır.',
          formula: R`\begin{gathered}\lim_{u\to 0}\frac{\sin u}{u}=1,\qquad \lim_{u\to 0}\frac{\tan u}{u}=1,\qquad \lim_{x\to 0}\frac{\sin(ax)}{\sin(bx)}=\frac{a}{b}\ (b\ne0)\\ -|g(x)|\le g(x)\sin\!\left(\frac{1}{x}\right)\le |g(x)|,\quad g(x)\to 0\ \Longrightarrow\ \lim_{x\to 0}g(x)\sin\!\left(\frac{1}{x}\right)=0\end{gathered}`,
          section: 2
        },
        {
          title: 'Doğrusal ε–δ kesin tanımı ve kanıt kurgusu',
          body: 'lim[x→a] f(x) = L ifadesini kanıtlamak, verilen her ε > 0 için 0 < |x − a| < δ olduğunda |f(x) − L| < ε eşitsizliğini garanti eden açık bir δ > 0 bulmaktır. Doğrusal f(x) = mx + n (m ≠ 0) fonksiyonlarında |f(x) − L| = |m||x − a| olduğundan δ = ε/|m| seçimi kanıtı tek adımda tamamlar.',
          formula: R`\forall\varepsilon>0\ \exists\delta>0:\quad 0<|x-a|<\delta\ \Longrightarrow\ |f(x)-L|<\varepsilon`,
          section: 3
        },
        {
          title: 'Sonsuz limitler (düşey asimptot) ve işaret analizi',
          body: 'x → a⁺ veya x → a⁻ iken pay sıfırdan farklı bir L ≠ 0 sayısına, payda ise sıfıra gidiyorsa kesir +∞ veya −∞’a ıraksar ve x = a düşey asimptot olur. İşareti belirlemek için payın L işaretini ve paydanın o yönden sıfıra yaklaşırken (0⁺ mı, 0⁻ mi) aldığı işareti böl.',
          formula: R`\frac{\text{pay}\to L<0}{\text{payda}\to 0^+}\ \Longrightarrow\ -\infty,\qquad \frac{\text{pay}\to L<0}{\text{payda}\to 0^-}\ \Longrightarrow\ +\infty`,
          section: 4
        },
        {
          title: 'Sonsuzda rasyonel limitler ve derece karşılaştırması',
          body: 'x → ±∞ iken P(x)/Q(x) rasyonel kesrinde pay ve paydayı paydanın en yüksek dereceli xᵐ terimine böl. Payın derecesi küçükse (n < m) limit 0’dır; dereceler eşitse (n = m) limit baş katsayılar oranı aₙ/bₘ olur; payın derecesi büyükse (n > m) baş terim xⁿ⁻ᵐ işaretine göre ±∞ çıkar.',
          formula: R`\lim_{x\to\pm\infty}\frac{a_nx^n+\cdots+a_0}{b_mx^m+\cdots+b_0}=\begin{cases}0,&n<m\\ a_n/b_m,&n=m\\ \pm\infty,&n>m\end{cases}`,
          section: 5
        },
        {
          title: 'x → −∞ iken kökten mutlak değer çıkarma: √(x²) = |x|',
          body: 'Sonsuzda köklü kesirlerde x² çarpanını karekök dışına çıkarırken doğrudan x yazmak x → −∞ ucunda işaret hatası üretir. Her zaman √(x²) = |x| yaz: x → +∞ bölgesinde |x| = x, x → −∞ bölgesinde ise |x| = −x alarak aynı fonksiyonun iki zıt yatay asimptotunu yakala.',
          formula: R`\sqrt{ax^2+bx+c}=|x|\sqrt{a+\frac{b}{x}+\frac{c}{x^2}}=\begin{cases}x\sqrt{a+b/x+c/x^2},&x>0\\ -x\sqrt{a+b/x+c/x^2},&x<0\end{cases}`,
          section: 6
        },
        {
          title: 'Sonsuzda köklü fark (∞ − ∞) ve eşlenik çarpımı',
          body: 'x → +∞ iken √(x² + ax + b) − x gibi ifadelerde iki terim de sonsuza gittiği için sonuç sıfır değildir! İfadeyi paydası 1 olan bir kesir gibi düşünüp √(x² + ax + b) + x eşleniğiyle çarpıp böl; paydaki x²’ler birbirini götürünce kalan ax + b terimini x ile sadeleştir.',
          formula: R`\lim_{x\to+\infty}\bigl(\sqrt{x^2+ax+b}-x\bigr)=\lim_{x\to+\infty}\frac{ax+b}{\sqrt{x^2+ax+b}+x}=\frac{a}{2}`,
          section: 7
        },
        {
          title: 'Sonsuzda sıkıştırma ve yatay asimptot hesabı',
          body: 'x → +∞ veya x → −∞ iken sin x, cos x, arctan x gibi sınırlı terimler xⁿ (n > 0) gibi büyüyen bir paydaya bölündüğünde Sıkıştırma Teoremiyle sıfıra gider. lim[x→+∞] f(x) = L₁ veya lim[x→−∞] f(x) = L₂ sonlu çıktığında y = L₁ ve y = L₂ doğruları yatay asimptottur.',
          formula: R`-\frac{1}{x^2-1}\le\frac{\cos x}{x^2-\sin x}\le\frac{1}{x^2-1}\ (x>1)\ \Longrightarrow\ \lim_{x\to+\infty}\frac{\cos x}{x^2-\sin x}=0`,
          section: 8
        },
        {
          title: 'Limit cebiri ve (1 − cos u)/u ile (1 − cos u)/u² kalıpları',
          body: 'Toplam, fark, çarpım ve bölüm limit kuralları yalnızca alt limitlerin her biri sonlu mevcut olduğunda (ve bölümde payda limiti ≠ 0 iken) geçerlidir. 1 − cos u içeren 0/0 limitlerinde pay ve paydayı 1 + cos u ile çarparak veya 1 − cos u = 2 sin²(u/2) yazarak doğrudan (sin u)/u kalıbına dön.',
          formula: R`\lim_{u\to 0}\frac{1-\cos u}{u}=0,\qquad \lim_{u\to 0}\frac{1-\cos u}{u^2}=\frac12,\qquad \lim_{x\to 0}\frac{1-\cos(kx)}{x^2}=\frac{k^2}{2}`,
          section: 9
        },
        {
          title: 'Bileşke limit ve L’Hôpital öncesi ln–üstel temel limitleri',
          body: 'g(x) → b ve dış fonksiyon f, b noktasında sürekli ise limit dış fonksiyonun içine taşınır: lim f(g(x)) = f(b). Ayrıca e sayısı tanımından türeyen (1 + u)^(1/u) → e, (eᵘ − 1)/u → 1, (aᵘ − 1)/u → ln a ve ln(1 + u)/u → 1 kalıpları 1. vize üstel–logaritmik limit sorularını türevsiz çözer.',
          formula: R`\lim_{u\to 0}(1+u)^{1/u}=e,\quad \lim_{u\to 0}\frac{e^u-1}{u}=1,\quad \lim_{u\to 0}\frac{a^u-1}{u}=\ln a,\quad \lim_{u\to 0}\frac{\ln(1+u)}{u}=1`,
          section: 10
        },
        {
          title: 'Doğrusal olmayan ε–δ kanıtları ve M–δ / ε–N tanımları',
          body: 'Polinom veya rasyonel ε–δ kanıtlarında |f(x) − L| = |x − a|·|g(x)| çarpanlarına ayrıldıktan sonra önce |x − a| < r (genellikle r = 1; payda kökü varsa r = |a − x_kök|/2) ön kısıtı koyarak |g(x)| ≤ K üst sınırını bul ve δ = min{r, ε/K} seç. Sonsuz limit M–δ, sonsuzda limit ise x > N tanımıyla yazılır.',
          formula: R`\begin{gathered}|x-a|<r\Rightarrow |g(x)|\le K\quad\Longrightarrow\quad \delta=\min\!\left\{r,\,\frac{\varepsilon}{K}\right\}\\ \lim_{x\to+\infty}f(x)=L\iff \forall\varepsilon>0\ \exists N:\ x>N\Rightarrow |f(x)-L|<\varepsilon\end{gathered}`,
          section: 11
        }
      ],
      formulaSheet: [
        {
          badge: 'TRİGO LİMİT KISAYOLLARI',
          title: 'Sorularda çıkan tüm trigonometrik 0/0 kalıpları',
          body: 'u(x) → 0 olduğu sürece sin u, tan u ve arcsin u birinci dereceden u gibi; 1 − cos u ise u²/2 gibi davranır. x → a ≠ 0 noktalarında t = x − a dönüşümüyle argümanı sıfıra taşı.',
          formulas: [
            R`\lim_{x\to 0}\frac{\sin(ax)}{bx}=\frac{a}{b},\qquad \lim_{x\to 0}\frac{\tan(ax)}{\sin(bx)}=\frac{a}{b},\qquad \lim_{x\to 0}\frac{1-\cos(ax)}{bx^2}=\frac{a^2}{2b}`,
            R`\lim_{x\to 1}\frac{\sin(\pi x)}{x-1}\stackrel{t=x-1}{=}\lim_{t\to 0}\frac{\sin(\pi+\pi t)}{t}=\lim_{t\to 0}\frac{-\sin(\pi t)}{t}=-\pi`
          ]
        },
        {
          badge: 'LN & ÜSTEL LİMİTLER',
          title: 'e^(1/x) yön ayrımı ve ln–üstel oran kalıpları',
          body: '1/x üssü sıfır noktasında sağdan +∞, soldan −∞ üretir; bu nedenle e^(1/x) ve arctan(1/x) içeren her soruda sağ ve sol limitler tamamen farklı çıkar.',
          formulas: [
            R`\lim_{x\to 0^+}e^{1/x}=+\infty,\quad \lim_{x\to 0^-}e^{1/x}=0\ \Longrightarrow\ \lim_{x\to 0^+}\frac{1}{1+e^{1/x}}=0,\ \ \lim_{x\to 0^-}\frac{1}{1+e^{1/x}}=1`,
            R`\lim_{x\to 0}\frac{e^{ax}-1}{\ln(1+bx)}=\lim_{x\to 0}\frac{\frac{e^{ax}-1}{ax}\cdot ax}{\frac{\ln(1+bx)}{bx}\cdot bx}=\frac{a}{b}`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'Köklü eşlenik ile trigonometrik limitin birleşimi',
          when: 'L’Hôpital kullanmadan (√(4 + x²) − √(4 − x²)) / (x sin x) tipi 0/0 limiti sorulduğunda:',
          steps: [
            'Pay ve paydayı √(4 + x²) + √(4 − x²) eşleniğiyle çarp: pay (4 + x²) − (4 − x²) = 2x² olur.',
            'Paydadaki x sin x ile 2x²’yi eşle: x²/(x sin x) = x / sin x → 1.',
            'Eşlenik toplamı x → 0’da √4 + √4 = 4 değerine gider; sonuç 2 / 4 = 1/2 bulunur.'
          ],
          formula: R`\lim_{x\to 0}\frac{\sqrt{4+x^2}-\sqrt{4-x^2}}{x\sin x}=\lim_{x\to 0}\frac{2x^2}{x\sin x\bigl(\sqrt{4+x^2}+\sqrt{4-x^2}\bigr)}=2\cdot 1\cdot\frac{1}{4}=\frac12`
        },
        {
          title: 'Artı ve eksi sonsuzda çift yatay asimptot hesabı',
          when: 'f(x) = (3x − 2) / √(4x² + 5) gibi köklü-rasyonel ifadede x → ±∞ limitleri sorulduğunda:',
          steps: [
            'Paydayı √(x²(4 + 5/x²)) = |x|√(4 + 5/x²) olarak dışarı çıkar.',
            'Payı x(3 − 2/x) parantezine al; x/x değil x/|x| sadeleşmesine dikkat et.',
            'x → +∞ için x/|x| = +1 ⇒ +3/2; x → −∞ için x/|x| = −1 ⇒ −3/2 elde edilir.'
          ],
          formula: R`\lim_{x\to\pm\infty}\frac{3x-2}{\sqrt{4x^2+5}}=\lim_{x\to\pm\infty}\frac{x}{|x|}\cdot\frac{3-2/x}{\sqrt{4+5/x^2}}=\pm\frac{3}{2}`
        }
      ],
      trap: 'x→−∞ iken √(x²) yerine −x yaz. Payda 0’a giderken işaretini görmeden +∞ veya −∞ seçme.',
      traps: [
        'x → −∞ iken √(x²) = x yazmak en yaygın sınav hatasıdır; x < 0 için x negatif olduğundan √(x²) = |x| = −x yazılmalıdır.',
        'lim[x→0] x·sin(1/x) ifadesinde lim x · lim sin(1/x) diye çarpımı ayırma; ikinci limit yoktur, mutlaka −|x| ≤ x sin(1/x) ≤ |x| sıkıştırması yaz.',
        'Derece cinsinden verilen sin(x°)/x limitinde sonuç 1 değil π/180’dir; temel sin u / u = 1 formülü yalnızca radyan açıda geçerlidir.',
        '(1 − cos x)/x limitini 1/2 ile karıştırma: paydada x varsa limit 0, paydada x² varsa limit 1/2’dir.'
      ]
    },

    {
      id: 'continuity',
      week: '6. Hafta · Süreklilik',
      takeaway: 'Bir noktada süreklilik üçlü eşitliktir: nokta tanımlı olacak, sağ–sol limitler eşit çıkacak ve bu ortak limit tam olarak f(a) değerine eşitlenecek.',
      overview: [
        'Süreklilik, grafikte kalemi kaldırmadan ilerleyebilmenin cebirsel tanımıdır ve türevlenebilirlikten Ara Değer (IVT) ile Weierstrass Aşırı Değer (EVT) teoremlerine kadar tüm analiz teoremlerinin ilk zorunlu hipotezidir.',
        'Sınavlarda süreklilik üç ana tipte gelir: (1) süreksizlik noktasını bulup türünü (giderilebilir / sıçrama / sonsuz) sınıflandırma, (2) parçalı fonksiyonda süreklilik ve türevlenebilirlik sağlayan a, b parametrelerini çözme, (3) IVT + monotonluk ile bir denklemin kök varlığını kanıtlama.'
      ],
      points: [
        {
          title: 'Bir noktada ve kapalı aralıkta süreklilik',
          body: 'İç nokta x = a’da süreklilik için (i) a ∈ D_f olmalı, (ii) iki yönlü sonlu lim[x→a] f(x) var olmalı, (iii) bu limit f(a)’ya eşit olmalıdır. Kapalı [a, b] aralığında süreklilik için açık (a, b)’de her noktada süreklilik, sol uçta sağdan süreklilik (lim[x→a⁺] f = f(a)) ve sağ uçta soldan süreklilik (lim[x→b⁻] f = f(b)) aranır.',
          formula: R`f\text{, }a\text{’da sürekli}\iff \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)`,
          section: 0
        },
        {
          title: 'Süreksizlik çeşitlerini sınıflandırma',
          body: 'Sağ ve sol limitler birbirine eşit ve sonlu (L ∈ ℝ) olduğu hâlde f(a) tanımsızsa veya f(a) ≠ L ise süreksizlik giderilebilirdir (grafikte tek noktalık boşluk). Sağ ve sol limitler sonlu ama farklıysa (L⁻ ≠ L⁺) sıçrama süreksizliği; tek taraflı limitlerden en az biri ±∞ ise sonsuz süreksizlik; sin(1/x) gibi limit hiç oluşmuyorsa salınımlı süreksizlik vardır.',
          formula: R`\begin{gathered}L^-=L^+\in\mathbb R,\ L^\pm\ne f(a)\Rightarrow\text{giderilebilir};\qquad L^-\ne L^+\ (\text{sonlu})\Rightarrow\text{sıçrama}\\ L^-\text{ veya }L^+=\pm\infty\Rightarrow\text{sonsuz süreksizlik}\end{gathered}`,
          section: 1
        },
        {
          title: 'Parçalı fonksiyonda süreklilik parametrelerini bulma',
          body: 'Kritik geçiş noktalarında (ör. x = 1 ve x = 3) fonksiyonun tüm ℝ’de sürekli olması isteniyorsa her bir geçiş noktasında sol dalın limiti ile sağ dalın limitini (ve varsa tekil nokta değerini) birbirine eşitle. İki geçiş noktası doğrudan a ve b bilinmeyenleri için 2×2 doğrusal denklem sistemi üretir.',
          formula: R`f(x)=\begin{cases}g(x),&x<a\\ c,&x=a\\ h(x),&x>a\end{cases}\ \text{sürekli}\iff \lim_{x\to a^-}g(x)=c=\lim_{x\to a^+}h(x)`,
          section: 2
        },
        {
          title: 'Ara Değer Teoremi (IVT) ve kök varlığı kanıtı',
          body: 'f fonksiyonu kapalı [a, b] aralığının tamamında sürekli ve f(a)·f(b) < 0 (uçlarda zıt işaretli) ise açık (a, b) aralığında f(c) = 0 yapan en az bir c kökü kesinlikle vardır. IVT tek başına yalnızca “en az bir kök” garanti eder; “tam olarak bir kök” isteniyorsa türevin sabit işaretli (f′ > 0 veya f′ < 0) olduğunu da ekle.',
          formula: R`f\in C[a,b],\quad f(a)\cdot f(b)<0\quad\Longrightarrow\quad \exists\,c\in(a,b):\ f(c)=0`,
          section: 3
        },
        {
          title: 'Parçalı birleşimde önce süreklilik, sonra türevlenebilirlik',
          body: 'x = a geçiş noktasında türevlenebilirlik sorulduğunda ASLA doğrudan kuralların türevini alıp eşitleme! Sıçrama yapan iki paralel doğru (ör. x + 1 ve x + 2) eşit eğime sahip olsa da x = 0’da türevlenemez. Önce lim⁻ f = lim⁺ f = f(a) süreklilik denklemini kur, ardından sol türev f′₋(a) = sağ türev f′₊(a) eşitliğini yaz.',
          formula: R`f\text{, }a\text{’da türevlenebilir}\iff \begin{cases}\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)&\text{(1. Süreklilik)}\\ f'_-(a)=f'_+(a)\in\mathbb R&\text{(2. Eğim uyumu)}\end{cases}`,
          section: 4
        },
        {
          title: 'Bileşke sürekliliği ve Weierstrass Aşırı Değer Teoremi',
          body: 'Polinom, rasyonel, köklü, trigonometrik, üstel ve logaritmik fonksiyonların toplam, çarpım, bölüm ve bileşkeleri kendi doğal tanım kümelerinin her noktasında süreklidir. Weierstrass Teoremi gereği kapalı ve sınırlı [a, b] aralığında sürekli her f fonksiyonu bu aralıkta mutlak maksimum ve mutlak minimum değerlerine mutlaka ulaşır.',
          formula: R`\begin{gathered}g\text{, }a\text{’da sürekli ve }f\text{, }g(a)\text{’da sürekli}\ \Longrightarrow\ f\circ g\text{, }a\text{’da sürekli}\\ f\in C[a,b]\ \Longrightarrow\ \exists\,x_{\min},x_{\max}\in[a,b]:\ f(x_{\min})\le f(x)\le f(x_{\max})\end{gathered}`,
          section: 5
        }
      ],
      formulaSheet: [
        {
          badge: 'LN & TRİGO SÜREKLİLİĞİ',
          title: 'Temel transandant fonksiyonların süreklilik kümeleri',
          body: 'Süreklilik aralığı sorulduğunda temel bileşenlerin tanım kümesi kesişimini bulmak yeterlidir; uç noktada kök sıfırlanıyorsa tek taraflı süreklilik korunur, ln veya payda sıfırlanıyorsa uç nokta dışlanır.',
          formulas: [
            R`\sqrt{9-x^2}\in C[-3,3],\qquad \ln(x^2-4)\in C\bigl((-\infty,-2)\cup(2,\infty)\bigr),\qquad \tan x\in C\!\left(\mathbb R\setminus\left\{\tfrac{\pi}{2}+k\pi\right\}\right)`,
            R`\lim_{x\to 0}\cos\!\left(\frac{\pi}{3}\cdot\frac{\sin(2x)}{x}\right)=\cos\!\left(\frac{\pi}{3}\cdot\lim_{x\to 0}\frac{\sin(2x)}{x}\right)=\cos\!\left(\frac{2\pi}{3}\right)=-\frac12`
          ]
        },
        {
          badge: 'IVT YARDIMCI FONKSİYON',
          title: 'Denklem ve sabit nokta sorularında h(x) kurma tekniği',
          body: 'g(x) = k(x) denkleminin kök varlığını kanıtlamak için tüm terimleri sola atıp h(x) = g(x) − k(x) yardımcı fonksiyonunu tanımla; sabit nokta f(c) = c sorularında h(x) = f(x) − x seç.',
          formulas: [
            R`f:[0,1]\to[0,1]\text{ sürekli}\ \Longrightarrow\ h(x)=f(x)-x:\quad h(0)=f(0)\ge 0,\ \ h(1)=f(1)-1\le 0\ \Longrightarrow\ \exists c\in[0,1]:\ f(c)=c`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'Parçalı fonksiyonda hem sürekli hem türevlenebilir yapan (a, b) sistemi',
          when: 'x ≤ 1 için ax² + bx + 1, x > 1 için 3x + 2 fonksiyonu x = 1’de türevlenebilir dendiğinde:',
          steps: [
            '1. Adım (Süreklilik): x = 1’de sol değer a + b + 1 ile sağ limit 3(1) + 2 = 5 eşitlenir ⇒ a + b = 4.',
            '2. Adım (Türev uyumu): Sol türev (2ax + b)|_(x=1) = 2a + b ile sağ türev 3 eşitlenir ⇒ 2a + b = 3.',
            'İki denklemi taraf tarafa çıkar: a = −1 ve b = 5 bulunur.'
          ],
          formula: R`\begin{cases}a(1)^2+b(1)+1=3(1)+2\\ 2a(1)+b=3\end{cases}\ \Longrightarrow\ \begin{cases}a+b=4\\ 2a+b=3\end{cases}\ \Longrightarrow\ a=-1,\ b=5`
        },
        {
          title: 'Trigonometrik–polinom denklemde IVT ile kök aralığı sıkıştırma',
          when: 'x³ + 3x + cos x = 0 veya x² + 2 tan x − 2 = 0 denkleminin kök varlığı sorulduğunda:',
          steps: [
            'Tanımsız nokta içermeyen dar bir kapalı aralık seç (tan x varsa (−π/2, π/2) içinden örn. [0, π/4] al!).',
            'Sürekliliği açıkça cümleyle yaz: polinom ve cos x (veya [0, π/4]’te tan x) kapalı aralıkta süreklidir.',
            'Uç değerlerin zıt işaretini hesapla (ör. f(−1) = −4 + cos(−1) < 0, f(0) = 1 > 0) ve IVT sonucunu bağla.'
          ],
          formula: R`f(x)=x^3+3x+\cos x:\quad f(-1)=-4+\cos 1<0,\ f(0)=1>0,\ f'(x)=3x^2+3-\sin x\ge 2>0\ \Rightarrow\ \text{tek reel kök}`
        }
      ],
      trap: 'İşaret değişimi gördüğünde önce aralığın tamamında sürekliliği kontrol et. Arada tanımsız bir nokta varsa Ara Değer Teoremini doğrudan uygulama.',
      traps: [
        'f(x) = 1/x için f(−1) = −1 < 0 ve f(1) = 1 > 0 olmasına rağmen (−1, 1)’de kök yoktur; çünkü x = 0’da süreklilik bozulur. IVT yazmadan önce aralıkta tanımsız nokta olmadığını kontrol et!',
        'tan x içeren IVT sorularında π/2 düşey asimptotunu kapsayan [0, π] gibi bir aralık seçersen çözüm geçersiz sayılır; [0, π/4] gibi sürekliliğin korunduğu alt aralık seç.',
        'Parçalı fonksiyonda türevlenebilirlik sorulunca sürekliliği atlayıp yalnızca türev formüllerini eşitlemek yanlış parametre verir.'
      ]
    },

    {
      id: 'derivative-basics',
      week: '6–7. Hafta · Türev Temeli',
      takeaway: 'Türevi hem fark oranının limiti hem teğet eğimi hem de yerel doğrusal değişim çarpanı olarak oku; f′ grafiğinde yüksekliğe değil işarete ve eğime odaklan.',
      overview: [
        'Türev f′(a), kiriş eğimlerinin h → 0 limitidir ve analitik geometride (a, f(a)) noktasındaki teğet doğrunun eğimini, fizikte anlık değişim hızını, sayısal yaklaşımda ise L(x) = f(a) + f′(a)(x − a) teğet doğrusunun eğimini verir.',
        'Sınavlarda türev tanımını doğrudan sormanın yanında gizli türev limitleri, köşe/sivri uç/düşey teğet ayrımları, ln ve köklü sayıların diferansiyelle yaklaşık hesabı ve y = f′(x) grafiğinden özgün f fonksiyonunun artış/konkavlık karakterini çıkarma soruları mutlaka yer alır.'
      ],
      points: [
        {
          title: 'Fark bölümüyle türev tanımı ve iki eşdeğer limit biçimi',
          body: 'f fonksiyonunun a noktasındaki türevi h → 0 için [f(a+h) − f(a)]/h veya x → a için [f(x) − f(a)]/(x − a) limitiyle tanımlanır. Tanımdan türev sorulduğunda türev kurallarını yalnızca sağlama için kullan; çözümü mutlaka payda h’sini çarpanlara ayırma veya köklü eşlenikle sadeleştirerek göster.',
          formula: R`f'(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}`,
          section: 0
        },
        {
          title: 'Tek taraflı türevler, süreklilik ve türevlenemeyen noktalar',
          body: 'x = a’da türevlenebilir her fonksiyon x = a’da kesinlikle süreklidir (tersi yanlış: süreklilik türevi garanti etmez!). Türevin varlığı için f′₋(a) ve f′₊(a) tek taraflı fark bölümü limitleri sonlu ve eşit olmalıdır. Köşe noktalarında (|x|) sağ ve sol eğimler farklıdır; sivri uçta (x^(2/3)) eğimler ∓∞, düşey teğette (x^(1/3)) eğimler aynı işaretli ±∞ olur.',
          formula: R`\begin{gathered}f\text{ türevlenebilir}\ \Longrightarrow\ f\text{ sürekli};\qquad \text{süreksiz}\ \Longrightarrow\ \text{türevlenemez}\\ f(x)=x|x|=\begin{cases}x^2,&x\ge0\\ -x^2,&x<0\end{cases}\ \Longrightarrow\ f'_-(0)=f'_+(0)=0\ (\text{0’da türevlenebilir!})\end{gathered}`,
          section: 1
        },
        {
          title: 'Teğet ve normal doğru denklemleri',
          body: 'Eğri üzerindeki P(a, f(a)) noktasında m = f′(a) teğet eğimidir. Normal doğru teğete değme noktasında dik olduğundan m ≠ 0 iken eğimi m_N = −1/m olur. m = 0 (yatay teğet) durumunda teğet y = f(a), normal ise düşey x = a doğrusudur; “verilen doğruya paralel teğet” sorularında f′(a) = m_doğru denklemini çöz.',
          formula: R`\text{Teğet: }y-f(a)=f'(a)(x-a),\qquad \text{Normal: }y-f(a)=-\frac{1}{f'(a)}(x-a)\quad\bigl(f'(a)\ne0\bigr)`,
          section: 2
        },
        {
          title: 'Lineerleştirme L(x) ve diferansiyel dy ile yaklaşık hesap',
          body: 'Hesabı zor bir f(a + Δx) değeri için hedefe çok yakın ve f(a), f′(a) değerleri tam bilinen bir a merkezi seç. Teğet doğrusu L(x) = f(a) + f′(a)(x − a) yerel doğrusal yaklaşımdır. Gerçek değişim Δy = f(a + dx) − f(a) iken diferansiyel dy = f′(a) dx bu değişimin birinci dereceden kestirimidir.',
          formula: R`L(x)=f(a)+f'(a)(x-a),\qquad \Delta y=f(a+dx)-f(a)\approx dy=f'(a)\,dx`,
          section: 3
        },
        {
          title: 'f, f′ ve f″ grafik geçiş sözlüğü',
          body: 'Verilen grafik y = f′(x) türev grafiğiyse y değerinin yüksekliğine değil İŞARETİNE bak: f′ x ekseninin üstündeyken (f′ > 0) f artar, altındayken (f′ < 0) f azalır. f′ grafiği ekseni +’dan −’ye keserse yerel maksimum, −’den +’ya keserse yerel minimum oluşur; eksene teğet kalıp işaret değiştirmezse ekstremum olmaz! f′’nin artan olduğu yerde f″ > 0 (yukarı konkav), f′’nin yerel tepe/çukur yaptığı noktada f’nin büküm noktası vardır.',
          formula: R`\begin{gathered}f'>0\Rightarrow f\uparrow,\qquad f'<0\Rightarrow f\downarrow,\qquad f'\text{ eksene teğet (çift katlı kök)}\Rightarrow\text{ekstremum yok}\\ f'\uparrow\iff f''>0\ (\cup),\qquad f'\downarrow\iff f''<0\ (\cap),\qquad f'\text{ yerel uç}\Rightarrow f\text{ büküm noktası}\end{gathered}`,
          section: 4
        },
        {
          title: 'Kapalı aralıkta türevlenebilirlik ve monotonluk testi',
          body: 'Kapalı [a, b] aralığında türevlenebilirlik; açık (a, b) noktalarında sonlu türev ile uçlarda sonlu sağ türev f′₊(a) ve sol türev f′₋(b) demektir. Bir I aralığında f′(x) > 0 ise f kesin artan, f′(x) < 0 ise kesin azalandır; f sürekli olmak şartıyla f′(x) ≥ 0 ve f′ yalnız ayrık sonlu noktada sıfır oluyorsa (ör. x³ için x = 0) kesin artanlık bozulmaz.',
          formula: R`f'(x)=\frac{x^2-4-2x^2}{(x^2-4)^2}=\frac{-(x^2+4)}{(x^2-4)^2}<0\ \Longrightarrow\ (-\infty,-2),\ (-2,2),\ (2,\infty)\text{ aralıklarında ayrı ayrı azalan}`,
          section: 5
        },
        {
          title: 'Diferansiyelle mutlak, bağıl ve yüzde hata yayılımı',
          body: 'Ölçülen x büyüklüğündeki maksimum hata |dx| biliniyorsa hesaplanan y = f(x) büyüklüğündeki yaklaşık mutlak hata |dy| = |f′(x)||dx|, bağıl hata |dy/y| ve yüzde hata 100·|dy/y| formülüyle bulunur. Küp hacmi V = x³ veya küre hacmi V = (4/3)πr³ gibi y = C xⁿ kuvvet bağıntılarında bağıl hata doğrudan |n|·|dx/x| katına çıkar.',
          formula: R`\text{Mutlak: }|dy|=|f'(x)|\,|dx|,\qquad \text{Bağıl: }\frac{dy}{y}=\frac{f'(x)}{f(x)}\,dx=(\ln|f(x)|)'\,dx,\qquad y=Cx^n\Rightarrow\frac{dy}{y}=n\frac{dx}{x}`,
          section: 6
        }
      ],
      formulaSheet: [
        {
          badge: 'GİZLİ TÜREV LİMİTLERİ',
          title: '0/0 limiti kılığında sorulan türev tanımı kalıpları',
          body: 'Paydada h veya (x − a) bulunan 0/0 limitlerinde ifade aslında tanıdık bir ln veya trigo fonksiyonunun a noktasındaki türevi olabilir; genel [f(a + ph) − f(a + qh)]/h kalıbı doğrudan (p − q)f′(a) verir.',
          formulas: [
            R`\lim_{h\to 0}\frac{f(a+ph)-f(a+qh)}{h}=(p-q)\,f'(a)\qquad\bigl(\text{ör. }\lim_{h\to0}\frac{f(a+3h)-f(a-h)}{h}=4f'(a)\bigr)`,
            R`\lim_{x\to\pi/4}\frac{\tan x-1}{x-\pi/4}=(\tan x)'\Big|_{x=\pi/4}=\sec^2\!\left(\frac{\pi}{4}\right)=2,\qquad \lim_{x\to e}\frac{\ln x-1}{x-e}=(\ln x)'\Big|_{x=e}=\frac{1}{e}`
          ]
        },
        {
          badge: 'LN & KÖK LİNEERLEŞTİRME',
          title: 'Sorularda en çok çıkan standart teğet yaklaşımları',
          body: 'u ≈ 0 komşuluğunda ln(1 + u), eᵘ, √(1 + u) ve sin u fonksiyonlarının birinci dereceden doğrusal yaklaşımları yaklaşık değer sorularında anında sonuç ve kontrol sağlar.',
          formulas: [
            R`u\approx 0:\quad \ln(1+u)\approx u,\quad e^u\approx 1+u,\quad (1+u)^k\approx 1+ku,\quad \sin u\approx u,\quad \tan u\approx u`,
            R`f(x)=\ln x\ (a=1):\ L(x)=x-1\ \Rightarrow\ \ln(1{,}04)\approx 0{,}04;\qquad f(x)=\sqrt{x}\ (a=9):\ L(x)=3+\frac{x-9}{6}`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'Limit tanımıyla köklü fonksiyon türevi: f(x) = 1/√x',
          when: '“Türev kurallarını kullanmadan limit tanımıyla f′(x) bulunuz” sorulduğunda:',
          steps: [
            'Fark bölümünü kur ve ortak payda al: [1/√(x+h) − 1/√x]/h = [√x − √(x+h)] / [h√x√(x+h)].',
            'Pay ve paydayı √x + √(x+h) eşleniğiyle çarp: pay x − (x + h) = −h olur.',
            'Paydadaki h ile sadeleştirip h → 0 limitini al: −1 / [x · (2√x)] = −1 / (2x^(3/2)).'
          ],
          formula: R`f'(x)=\lim_{h\to0}\frac{\sqrt{x}-\sqrt{x+h}}{h\sqrt{x}\sqrt{x+h}}=\lim_{h\to0}\frac{-1}{\sqrt{x}\sqrt{x+h}\bigl(\sqrt{x}+\sqrt{x+h}\bigr)}=-\frac{1}{2x^{3/2}}`
        },
        {
          title: 'Çarpanlı f′(x) ifadesinden veya f′ grafiğinden ekstremum okuma',
          when: 'f′(x) = (x + 2)²(x − 1)(x − 4) verildiğinde yerel maksimum/minimum noktaları sorulduğunda:',
          steps: [
            'Kritik sayıları ve katlılıklarını listele: x = −2 (çift katlı), x = 1 (tek), x = 4 (tek).',
            'x > 4 için f′ > 0 olduğundan sağdan sola işaret tablosu +, −, +, + biçiminde dizilir.',
            'x = −2’de işaret +’dan +’ya korunduğu için ekstremum YOKTUR; x = 1 (+ → −) yerel maksimum, x = 4 (− → +) yerel minimumdur.'
          ],
          formula: R`\begin{array}{c|ccccccc}x&&-2&&1&&4&\\\hline f'(x)&+&0&+&0&-&0&+\\\hline f&\nearrow&\text{eyer}&\nearrow&\text{yerel max}&\searrow&\text{yerel min}&\nearrow\end{array}`
        }
      ],
      trap: 'Türev tanımında payı ve paydayı sadeleştirmeden h=0 yazma. Normalde −1/m kullanmadan önce m’nin sıfır olup olmadığına bak.',
      traps: [
        'Azalan aralıkları yazarken tanımsız noktaları kapsayan tek aralık birleştirme: f(x) = −1/x veya x/(x²−4) tüm tanım kümesinde tek parça artan/azalan değildir; her bağlantılı açık aralık ayrı yazılır!',
        '“Eğri dışındaki bir noktadan çizilen teğet” ile “eğri üzerindeki noktadaki teğet”i karıştırma; nokta eğri üzerinde değilse değme noktasını (a, f(a)) seçip f′(a) = [f(a)−y₀]/[a−x₀] denklemini çöz.',
        'y = f′(x) grafiğinde f′(3) = 2 yerel minimum yapıyor dendiğinde f(3)’ü yerel minimum sanma: f′(3) = 2 > 0 olduğu için f orada artmaya devam eder, x = 3 özgün f’nin büküm noktasıdır!'
      ]
    },

    {
      id: 'derivative-rules',
      week: '7. Hafta · Türev Kuralları',
      takeaway: 'En dıştaki işlem hangi kuralla başlayacağını belirler: çarpım/bölüm mü yoksa zincir mi olduğuna karar ver, her katmanın iç türevini çarp ve kapalı denklemde her y türevine y′ ekle.',
      overview: [
        'Türev kuralları modülü, hem 1. vizenin son büyük ağırlığını hem de 9–15. haftalardaki transandant türev, L’Hôpital ve eğri çizimi konularının işlem motorunu oluşturur. Sınavda hata neredeyse hiçbir zaman temel formülü bilmemekten değil; üssün hangi katmana ait olduğunu karıştırmaktan (sin²(3x) ile sin(9x²)), bölüm kuralında pay sırasını ters yazmaktan veya kapalı türevde xy çarpımını eksik açmaktan kaynaklanır.',
        'Trigonometrik fonksiyonlarda türev almadan önce yarım açı/iki kat açı sadeleştirmesi yapmak ve rasyonel/köklü ifadeleri negatif veya kesirli üsse çevirmek işlem uzunluğunu yarıdan fazla azaltır.'
      ],
      points: [
        {
          title: 'Doğrusallık, kuvvet kuralı ve cebirsel ön hazırlık',
          body: 'Sabit çarpan türev dışına çıkar, toplam–fark terim terim türevlenir ve tek başına duran sabit sayının türevi sıfırdır. Her reel r üssü için (xʳ)′ = r xʳ⁻¹ geçerlidir; 1/xⁿ veya ⁿ√(xᵐ) gördüğünde bölüm kuralına girmeden ifadeyi x⁻ⁿ ve x^(m/n) biçiminde yazarak tek adımda türev al.',
          formula: R`\begin{gathered}(af+bg)'=af'+bg',\qquad (c)'=0,\qquad (x^r)'=rx^{r-1}\\ \left(\sqrt{x}\right)'=\frac{1}{2\sqrt{x}},\qquad \left(\frac{1}{x}\right)'=-\frac{1}{x^2},\qquad \left(\frac{1}{x^n}\right)'=-\frac{n}{x^{n+1}}\end{gathered}`,
          section: 0
        },
        {
          title: 'Çarpım, üçlü çarpım ve bölüm kuralları',
          body: 'Çarpımın türevi türevlerin çarpımı değildir: her terimde sırayla yalnız bir çarpan türevlenir ve hepsi toplanır. Bölüm kuralında pay her zaman “üstün türevi çarpı alt EKSİ üst çarpı altın türevi” sırasıyla kurulur ve paydanın karesine bölünür; pay sabit sayıysa bölüm kuralı yerine c·[v(x)]⁻¹ zincir kuralı çok daha hızlıdır.',
          formula: R`\begin{gathered}(uv)'=u'v+uv',\qquad (uvw)'=u'vw+uv'w+uvw'\\ \left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}\quad(v\ne0),\qquad \left(\frac{c}{v}\right)'=-\frac{c\,v'}{v^2}\end{gathered}`,
          section: 1
        },
        {
          title: 'Zincir kuralı: katmanları dıştan içe soyma',
          body: 'Bileşik f(g(x)) ifadesinde dış fonksiyon f’yi içteki g(x)’e hiç dokunmadan türevle, ardından iç fonksiyonun türevi g′(x) ile çarp. Üç veya dört katmanlı ifadelerde (ör. [tan(cos x / x)] veya √(1 + sin²(3x))) en dış kabuktan en iç değişkene kadar her katmanın türevi zincirleme çarpılır.',
          formula: R`\begin{gathered}\frac{d}{dx}f\bigl(g(h(x))\bigr)=f'\bigl(g(h(x))\bigr)\cdot g'\bigl(h(x)\bigr)\cdot h'(x)\\ \bigl([u(x)]^n\bigr)'=n[u(x)]^{n-1}u'(x),\qquad \bigl(\sqrt{u(x)}\bigr)'=\frac{u'(x)}{2\sqrt{u(x)}}\end{gathered}`,
          section: 2
        },
        {
          title: 'Altı trigonometrik fonksiyonun türevleri (tam tablo)',
          body: 'Radyan açıda altı trigonometrik türev üç çift oluşturur ve akılda tutma kuralı kesindir: “co-” ile başlayan üç fonksiyonun (cos, cot, csc) türevlerinin tamamı EKSİ işaretlidir! tan ve cot türevleri kareli (sec², −csc²), sec ve csc türevleri ise kendisi çarpı eşlenik tanjant/kotanjanttır; açı u(x) ise sonuna mutlaka u′(x) çarpanı gelir.',
          formula: R`\begin{aligned}(\sin u)'&=+\cos u\cdot u',& (\cos u)'&=-\sin u\cdot u'\\ (\tan u)'&=+\sec^2 u\cdot u',& (\cot u)'&=-\csc^2 u\cdot u'\\ (\sec u)'&=+\sec u\tan u\cdot u',& (\csc u)'&=-\csc u\cot u\cdot u'\end{aligned}`,
          section: 3
        },
        {
          title: 'Kapalı fonksiyonlarda birinci türev ve kısmi türev kısayolu',
          body: 'y’nin x cinsinden açık çözülemediği F(x, y) = c eğrilerinde y = y(x) kabul edilerek her iki taraf x’e göre türevlenir: yⁿ teriminden n yⁿ⁻¹ y′, xy çarpımından y + x y′, sin(y) teriminden (cos y) y′ gelir. Hızlı kontrol ve çoktan seçmeli sorular için kapalı türev kısayolu y′ = −F_x / F_y (F_y ≠ 0) anında sonuç verir.',
          formula: R`F(x,y)=0\ \Longrightarrow\ \frac{dy}{dx}=-\frac{F_x(x,y)}{F_y(x,y)}\quad(F_y\ne 0);\qquad (xy)'=y+xy',\quad (y^n)'=ny^{n-1}y'`,
          section: 4
        },
        {
          title: 'Kapalı türevde ikinci türev (d²y/dx²)',
          body: 'y″ = d²y/dx² istenirken birinci adımda bulduğun y′ = g(x, y) kesrini x’e göre yeniden türevle. Türev alırken y gördüğün her yerden tekrar y′ geleceğini unutma! En sonda bulduğun y′ ifadesini yerine yaz ve paydada sadeleşme yakalamak için sorunun başındaki F(x, y) = c özgün denklemini mutlaka kullan.',
          formula: R`x^2+y^2=R^2\ \Rightarrow\ y'=-\frac{x}{y}\ \Rightarrow\ y''=-\frac{1\cdot y-x\cdot y'}{y^2}=-\frac{y-x(-x/y)}{y^2}=-\frac{x^2+y^2}{y^3}=-\frac{R^2}{y^3}`,
          section: 5
        },
        {
          title: 'Yüksek mertebe örüntüleri, Leibniz kuralı ve parametrik türev',
          body: 'sin(ax) ve cos(ax) her türevde a çarpanı çıkarıp açıyı π/2 ileri taşır (4 türevde bir kendi işaret ve fonksiyonuna döner!); (ax + b)⁻¹ ise (−1)ⁿ n! aⁿ (ax + b)⁻⁽ⁿ⁺¹⁾ örüntüsünü izler. Çarpımın n. türevinde binom katsayılı Leibniz formülü kullanılır; x(t), y(t) parametrik eğrisinde ikinci türev d(dy/dx)/dt ifadesinin tekrar dx/dt’ye bölünmesiyle bulunur.',
          formula: R`\begin{gathered}\bigl(\sin(ax)\bigr)^{(n)}=a^n\sin\!\left(ax+\frac{n\pi}{2}\right),\qquad \bigl((ax+b)^{-1}\bigr)^{(n)}=\frac{(-1)^n n!\,a^n}{(ax+b)^{n+1}}\\ (fg)^{(n)}=\sum_{k=0}^n\binom{n}{k}f^{(k)}g^{(n-k)},\qquad \frac{dy}{dx}=\frac{\dot y}{\dot x},\quad \frac{d^2y}{dx^2}=\frac{\frac{d}{dt}(dy/dx)}{dx/dt}=\frac{\dot x\ddot y-\ddot x\dot y}{\dot x^3}\end{gathered}`,
          section: 6
        }
      ],
      formulaSheet: [
        {
          badge: 'TRİGO KATMAN FARKI',
          title: 'En çok karıştırılan trigonometrik üs ve bileşke türevleri',
          body: 'sinⁿ(u(x)) aslında [sin(u(x))]ⁿ demektir: en dış katman n. kuvvettir! Buna karşılık sin(u(x)ⁿ) ifadesinde en dış katman sinüstür. Türev almadan önce 2 sin u cos u = sin(2u) özdeşliği de kullanılabilir.',
          formulas: [
            R`\bigl[\sin^n(u(x))\bigr]'=n\,\sin^{n-1}(u(x))\cdot\cos(u(x))\cdot u'(x)`,
            R`\Bigl[\sin\bigl((u(x))^n\bigr)\Bigr]'=\cos\bigl((u(x))^n\bigr)\cdot n\,[u(x)]^{n-1}\cdot u'(x)`
          ]
        },
        {
          badge: 'TÜREV ÖNCESİ TRİGO SADELEŞTİRME',
          title: 'Türev almadan önce ifadeyi kısaltan trigonometrik dönüşümler',
          body: 'Sınavda sin x cos x, cos²x − sin²x veya (1 − cos 2x) içeren ifadeleri doğrudan çarpım/zincir kuralına sokmak yerine önce çift açıya çevirirsen yüksek mertebe türevler bile tek satıra iner.',
          formulas: [
            R`y=\sin x\cos x=\frac12\sin(2x)\ \Longrightarrow\ y'=\cos(2x),\quad y^{(4)}=8\sin(2x)`,
            R`y=\cos^4x-\sin^4x=(\cos^2x-\sin^2x)(\cos^2x+\sin^2x)=\cos(2x)\ \Longrightarrow\ y'=-2\sin(2x)`
          ]
        }
      ],
      examPatterns: [
        {
          title: 'Trigonometrik + bölüm zinciri: y = tan(cos x / x)',
          when: 'Dışta trigonometrik fonksiyon, içte kesir bulunan bileşke türev sorulduğunda:',
          steps: [
            'En dış katman tan(u): iç ifadeyi aynen koruyarak sec²(cos x / x) yaz.',
            'İç katman u = (cos x)/x için bölüm kuralını uygula: [(−sin x)·x − cos x · 1] / x².',
            'İki çarpanı birleştir; sec² argümanıyla iç türev paydasını asla sadeleştirmeye çalışma!'
          ],
          formula: R`\left[\tan\!\left(\frac{\cos x}{x}\right)\right]'=\sec^2\!\left(\frac{\cos x}{x}\right)\cdot\frac{-x\sin x-\cos x}{x^2}=-\frac{x\sin x+\cos x}{x^2}\sec^2\!\left(\frac{\cos x}{x}\right)`
        },
        {
          title: 'Kesirli üs içeren kapalı eğride teğet: x^(2/3) + y^(2/3) = 4',
          when: 'Astroid veya genel F(x, y) = c kapalı eğrisinin (x₀, y₀) noktasındaki teğeti sorulduğunda:',
          steps: [
            'Her iki tarafı x’e göre türevle: (2/3)x^(−1/3) + (2/3)y^(−1/3) y′ = 0 ⇒ y′ = −(y/x)^(1/3).',
            'Verilen noktayı (ör. (−√27, 1), yani x^(1/3) = −3, y^(1/3) = 1) yerine koy: m = −(1/(−3)) = 1/3.',
            'Teğet doğrusunu y − y₀ = m(x − x₀) formunda yaz.'
          ],
          formula: R`\frac23 x^{-1/3}+\frac23 y^{-1/3}y'=0\ \Longrightarrow\ y'=-\left(\frac{y}{x}\right)^{1/3}\Big|_{(-\sqrt{27},1)}=\frac13`
        }
      ],
      trap: 'y²’yi x’e göre türevlerken 2yy′ yaz. Örneğin xy’nin türevi için de çarpım kuralından y+xy′ gelir.',
      traps: [
        'Kapalı türevde eşitliğin sağ tarafındaki sabiti (ör. x² + y² = 25’teki 25’i) türevlemeyi unutup 25 olarak bırakma; sabitin türevi 0’dır!',
        'xy çarpımını kapalı türevlerken yalnızca xy′ yazma; çarpım kuralı gereği (xy)′ = 1·y + x·y′ iki terim üretir.',
        'Parametrik ikinci türevde d²y/dx² = (d²y/dt²)/(d²x/dt²) yazmak tamamen YANLIŞTIR; doğru kural [d(dy/dx)/dt] / (dx/dt) biçimindedir.',
        'tan u, cot u, sec u, csc u türevlerinde u(x) iç türevini unutma ve “co-” ile başlayanların (cos, cot, csc) eksi işaretini her adımda kontrol et.'
      ]
    }
  ];
})();
