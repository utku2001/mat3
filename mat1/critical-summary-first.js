(() => {
  const R = String.raw;
  window.MAT1_CRITICAL_FIRST = [
    {
      id: 'numbers',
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
    {
      id: 'functions',
      takeaway: 'Önce hangi girdilerin izinli olduğunu belirle. İşlem yaptığında başlangıçtaki kısıtları da taşı.',
      points: [
        {
          title: 'Tanım kümesini kısıtların kesişiminden bul',
          body: 'Paydaların sıfır olduğu değerleri çıkar. Çift dereceli kökün içini sıfır veya pozitif al. Kök paydadaysa içi pozitif olmalı. Görüntü kümesi için fonksiyonun gerçekten alabildiği çıktılara bak.',
          formula: R`D_{\sqrt{u}/v}=\{x\in D_u\cap D_v:\ u(x)\ge0,\ v(x)\ne0\}`,
          section: 0
        },
        {
          title: 'Bileşkede iç fonksiyondan başla',
          body: 'Önce g’nin izin verdiği x değerlerini bul. Ardından g(x) çıktısının f’nin tanım kümesine girdiğini kontrol et. Toplam ve çarpım için ortak tanım kümesini kullan. Bölümde ikinci fonksiyonun sıfırlarını da çıkar.',
          formula: R`(f\circ g)(x)=f(g(x)),\quad D_{f\circ g}=\{x\in D_g:\ g(x)\in D_f\}`,
          section: 1
        },
        {
          title: 'Simetri ve kaydırma',
          body: 'Tek veya çift oluşu incelemeden önce tanım kümesinin sıfıra göre simetrik olduğunu kontrol et. Çift fonksiyonda y ekseni, tek fonksiyonda orijin simetrisi vardır. f(x−h)+k grafiği h birim yatay ve k birim düşey öteler.',
          formula: R`f(-x)=f(x)\ \text{çift},\qquad f(-x)=-f(x)\ \text{tek}`,
          section: 2
        },
        {
          title: 'Parçalı ve trigonometrik grafiği oku',
          body: 'Her formülü yalnız kendi aralığında çiz. Eşitliği içeren uçta dolu nokta kullan. Trigonometrik grafikte katsayı büyüdükçe yatay periyot kısalır. Tanjantın periyodu sinüs ve kosinüsün yarısıdır.',
          formula: R`T_{\sin(bx)}=T_{\cos(bx)}=\frac{2\pi}{|b|},\quad T_{\tan(bx)}=\frac{\pi}{|b|}\quad(b\ne0)`,
          section: 3
        },
        {
          title: 'Ölçekleme, yansıma ve temel trigonometrik özdeşlikler',
          body: 'y = A f(b(x − c)) + d dönüşümünde |A| grafiği dikeyde ölçekler, |b| yatayda 1/|b| oranında sıkıştırır veya genişletir; −f(x) x eksenine, f(−x) y eksenine göre yansıma verir. Limit ve türev sadeleştirmelerinde Pisagor, çift açı ve yarım açı özdeşliklerini radyan ölçüyle kullan.',
          formula: R`\begin{gathered}y=A\,f\bigl(b(x-c)\bigr)+d:\quad \text{dikey }|A|,\ \text{yatay }\frac{1}{|b|}\\ \sin^2x+\cos^2x=1,\quad 1+\tan^2x=\sec^2x,\quad \cos(2x)=2\cos^2x-1=1-2\sin^2x\end{gathered}`,
          section: 4
        },
        {
          title: 'Bire bir, örten, bijektif fonksiyonlar ve yatay doğru testi',
          body: 'Bire bir fonksiyon her yatay doğruyu en fazla bir kez keser ve f(x₁) = f(x₂) ⇒ x₁ = x₂ koşulunu sağlar. Hem bire bir hem örten (bijektif) fonksiyonların tersi vardır; gerekirse tanım kümesi kısıtlanarak bire birlik kurulur.',
          formula: R`f(x_1)=f(x_2)\ \Longrightarrow\ x_1=x_2\quad(\text{bire bir / injektif})`,
          section: 5
        },
        {
          title: 'Polinom, rasyonel ve özel fonksiyonlar: ⌊x⌋ ve sgn(x)',
          body: 'Polinomların uç davranışını baş terim belirler; çift katlı kökler eksene teğettir. Tam değer fonksiyonu ⌊x⌋ her tam sayıda sıçrama yapar (⌊−2,3⌋ = −3), işaret fonksiyonu sgn(x) ise x = 0’da sıçrar.',
          formula: R`n\le x<n+1\iff \lfloor x\rfloor=n,\qquad \operatorname{sgn}(x)=\frac{x}{|x|}\ (x\ne 0)`,
          section: 6
        }
      ],
      trap: 'Sadeleşen bir çarpanın sıfır olduğu x değerini tanım kümesine geri ekleme. Örneğin (x²−1)/(x−1) için x=1 dışarıda kalır.'
    },
    {
      id: 'limits',
      takeaway: 'Limitte önce yaklaşım yönünü ve ifadenin biçimini belirle. Bunlar hangi yöntemin işe yarayacağını gösterir.',
      points: [
        {
          title: 'İki taraflı limitte iki yönü kontrol et',
          body: 'Parçalı ifadede her tarafta o aralığa ait formülü kullan. Mutlak değerin içinin işaretini sağda ve solda ayrı belirle. Sonlu iki taraflı limit için iki tek taraflı limit aynı değerde buluşur.',
          formula: R`\lim_{x\to a}f(x)=L\iff \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L`,
          section: 0
        },
        {
          title: '0/0 görünümünde yöntemi seç',
          body: 'Polinomları çarpanlarına ayır. Köklü farkta eşlenikle genişlet. Trigonometrik ifadede açıyı radyan alıp sin u/u biçimini ara. Salınan kısmı sıfıra giden iki sınır arasında tutabiliyorsan sıkıştırmayı kullan.',
          formula: R`\begin{gathered}\lim_{u\to0}\frac{\sin u}{u}=1\\ g(x)\le f(x)\le h(x),\quad g(x),h(x)\to L\ \Rightarrow\ f(x)\to L\end{gathered}`,
          section: 1
        },
        {
          title: 'Sonsuzda büyüklük ve işaret',
          body: 'Sonsuzda rasyonel ifadede payın derecesi küçükse limit 0, eşitse baş katsayıların oranıdır. Payın derecesi büyükse mutlak değer sınırsız büyür. İşareti baş terimlerden ve yaklaşım yönünden bul. Sonlu bir noktada payda sıfıra giderken pay sıfırdan uzak kalıyorsa sağ ve sol işaretleri ayrı izle.',
          formula: R`\sqrt{x^2}=|x|=\begin{cases}x&x\ge0\\-x&x<0\end{cases}`,
          section: 4
        },
        {
          title: 'ε–δ kanıtında sınırı kur',
          body: 'İstenen çıktı hatasını |f(x)−L| ile yaz. Girdi hatası |x−a| çarpanını ayır. Kalan çarpanı a’nın yakınında sabit bir üst sınırla tut ve δ’yı her iki koşulu sağlayacak kadar küçük seç.',
          formula: R`\begin{gathered}|f(x)-L|\le M|x-a|\quad(|x-a|<r,\ r,M>0)\\ \delta=\min\{r,\varepsilon/M\}\end{gathered}`,
          section: 3
        },
        {
          title: 'Limit kuralları ve (1 − cos u)/u kalıpları',
          body: 'f ve g sonlu L ve M limitlerine sahipse toplam, fark, sabit kat ve çarpım limitleri doğrudan hesaplanır; bölüm kuralında payda limiti M ≠ 0 olmalıdır. 1 − cos u içeren 0/0 limitlerinde 1 + cos u eşleniği veya 2sin²(u/2) özdeşliğiyle temel kalıplara ulaş.',
          formula: R`\begin{gathered}\lim(af\pm bg)=aL\pm bM,\quad \lim(fg)=LM,\quad \lim\frac{f}{g}=\frac{L}{M}\ (M\ne0)\\ \lim_{u\to0}\frac{1-\cos u}{u}=0,\qquad \lim_{u\to0}\frac{1-\cos u}{u^2}=\frac12\end{gathered}`,
          section: 9
        },
        {
          title: 'Bileşke limit ve temel üstel–logaritmik limitler',
          body: 'g(x) → b ve dış fonksiyon f, b noktasında sürekli ise lim f(g(x)) = f(b) olur. L’Hôpital öncesinde (1 + u)^(1/u) → e, (eᵘ − 1)/u → 1, (aᵘ − 1)/u → ln a ve ln(1 + u)/u → 1 temel kalıplarını değişken dönüşümüyle kullan.',
          formula: R`\lim_{u\to 0}(1+u)^{1/u}=e,\quad \lim_{u\to 0}\frac{e^u-1}{u}=1,\quad \lim_{u\to 0}\frac{\ln(1+u)}{u}=1`,
          section: 10
        },
        {
          title: 'Doğrusal olmayan ε–δ ile M–δ ve ε–N tanımları',
          body: 'x² veya 1/x gibi doğrusal olmayan ε–δ kanıtlarında önce |x − a| < r ön kısıtıyla kalan çarpanı sabitleyip δ = min(r, ε/K) seç. Sonsuz limit M–δ, sonsuzda limit ise ε–N nicel tanımlarıyla kanıtlanır.',
          formula: R`\lim_{x\to a}f(x)=+\infty\iff \forall M>0\ \exists\delta>0:\ 0<|x-a|<\delta\Rightarrow f(x)>M`,
          section: 11
        }
      ],
      trap: 'x→−∞ iken √(x²) yerine −x yaz. Payda 0’a giderken işaretini görmeden +∞ veya −∞ seçme.'
    },
    {
      id: 'continuity',
      takeaway: 'İç noktada önce fonksiyon değerini bul, sonra iki tek taraflı limiti karşılaştır.',
      points: [
        {
          title: 'Süreklilik denklemi',
          body: 'Nokta değeri tanımlı olmalı. İç noktada sağ ve sol limitler sonlu ve eşit olmalı, ardından ortak limit nokta değerine eşit olmalı. Kapalı aralığın uçlarında aralığın içinden yaklaş.',
          formula: R`\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)`,
          section: 0
        },
        {
          title: 'Süreksizliğin türünü seç',
          body: 'İki tarafta ortak sonlu limit varken nokta değeri eksik veya farklıysa süreksizlik giderilebilirdir. Sonlu tek taraflı limitler farklıysa sıçrama vardır. Taraflardan biri sınırsız büyüyorsa sonsuz süreksizlik görülür.',
          section: 1
        },
        {
          title: 'Parçalı fonksiyonda önce değer, sonra eğim',
          body: 'Parametreli bir birleşimde önce iki dalı aynı noktada buluştur. Soru türevlenebilirlik de istiyorsa bu kez iki tek taraflı fark oranını karşılaştır. Eğimlerin eşit ve sonlu olması gerekir.',
          formula: R`\begin{gathered}\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)\\ f'_-(a)=f'_+(a)\end{gathered}`,
          section: 4
        },
        {
          title: 'Ara Değer Teoremi ile kökü aralıkta tut',
          body: 'Fonksiyon kapalı aralıkta sürekli ve uç değerleri zıt işaretliyse açık aralıkta en az bir kök vardır. Kökün tekliği istenirse kesin monotonluk gibi ek bir gerekçe göster.',
          formula: R`\begin{gathered}f\text{, }[a,b]\text{ üzerinde sürekli},\quad f(a)f(b)<0\\ \Longrightarrow\quad \exists\,c\in(a,b)\ \text{ile}\ f(c)=0\end{gathered}`,
          section: 3
        },
        {
          title: 'Bileşke sürekliliği ve Weierstrass Aşırı Değer Teoremi',
          body: 'g, a’da ve f, g(a)’da sürekli ise f ∘ g de a’da süreklidir. Kapalı ve sınırlı [a, b] aralığında sürekli her fonksiyon sınırlıdır ve bu aralıkta mutlak maksimum ile mutlak minimum değerlerine mutlaka ulaşır.',
          formula: R`f\in C[a,b]\ \Longrightarrow\ \exists\,c,d\in[a,b]:\ f(c)\le f(x)\le f(d)\quad(\forall x\in[a,b])`,
          section: 5
        }
      ],
      trap: 'İşaret değişimi gördüğünde önce aralığın tamamında sürekliliği kontrol et. Arada tanımsız bir nokta varsa Ara Değer Teoremini doğrudan uygulama.'
    },
    {
      id: 'derivative-basics',
      takeaway: 'Türev, fark oranının limitidir. Bir noktadaki eğimi teğet, normal ve doğrusal yaklaşım için kullan.',
      points: [
        {
          title: 'Fark oranını kur',
          body: 'Başlangıç noktası a için f(a+h)−f(a) farkını aç. h sıfırdan farklıyken sadeleştir, sonra h’yi sıfıra yaklaştır. Elde edilen sonlu limit teğetin eğimidir.',
          formula: R`f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h`,
          section: 0
        },
        {
          title: 'Köşede tek taraflı türevleri karşılaştır',
          body: 'Bir iç noktada sağ ve sol fark oranları aynı sonlu değere yaklaşırsa türev vardır. Türevlenebilirlik sürekliliği de sağlar. |x| grafiğinde sıfırdaki iki farklı eğim bu ayrımı gösterir.',
          formula: R`(|x|)'_-(0)=-1,\qquad (|x|)'_+(0)=1`,
          section: 1
        },
        {
          title: 'Teğet ve normal denklemleri',
          body: 'İki doğru da (a,f(a)) noktasından geçer. Teğetin eğimi m=f′(a) ise normalin eğimi −1/m olur. m=0 durumunda teğet yatay, normal x=a doğrusu boyunca düşeydir.',
          formula: R`\begin{gathered}y-f(a)=m(x-a)\\ y-f(a)=-\frac{x-a}{m}\quad(m\ne0)\end{gathered}`,
          section: 2
        },
        {
          title: 'Yakın değeri lineerleştir',
          body: 'Hedefe yakın ve hesabı kolay bir a seç. Başlangıç değerine, türev ile girdi değişiminin çarpımını ekle. Diferansiyel dy çıktıdaki değişimin birinci mertebeden yaklaşımıdır.',
          formula: R`f(a+\Delta x)\approx f(a)+f'(a)\Delta x,\quad dy=f'(a)\,dx`,
          section: 3
        },
        {
          title: 'f ve f′ grafik ilişkisi sözlüğü',
          body: 'f′ grafiğinde yüksekliğe değil işarete bak: f′ > 0 iken f artar, f′ < 0 iken f azalır, f′’nin işaret değiştirerek sıfır olduğu yerde f yerel uç alır. f′’nin artan olduğu aralıkta f″ > 0 (yukarı konkav), f′’nin yerel uç noktalarında ise f’nin büküm noktası oluşur.',
          formula: R`\begin{gathered}f'>0\Rightarrow f\text{ artan},\qquad f'<0\Rightarrow f\text{ azalan}\\ f'\text{ artan}\iff f''>0\text{ (yukarı konkav)},\qquad f'\text{ uç noktası}\Rightarrow f\text{ büküm adayı}\end{gathered}`,
          section: 4
        },
        {
          title: 'Aralıkta türevlenebilirlik ve monotonluk testi',
          body: 'Kapalı [a,b] aralığında türevlenebilirlik için açık (a,b) içinde sonlu f′(x) ile uçlarda sonlu sağ türev f′₊(a) ve sol türev f′₋(b) gerekir. Bir aralıkta f′(x) > 0 ise f o aralıkta kesin artan, f′(x) < 0 ise kesin azalandır; tekil bir noktada f′ = 0 olması sürekli fonksiyonda artanlığı bozmaz.',
          formula: R`\begin{gathered}f\text{, }[a,b]\text{’de türevlenebilir}\iff f'(x)\in\mathbb R\ \forall x\in(a,b)\ \text{ve}\ f'_+(a),f'_-(b)\in\mathbb R\\ f'(x)>0\ \forall x\in I\ \Longrightarrow\ f\text{, }I\text{ üzerinde kesin artan}\end{gathered}`,
          section: 5
        },
        {
          title: 'Diferansiyelle mutlak, bağıl ve yüzde hata tahmini',
          body: 'Küçük ölçüm hatası dx için çıktıdaki mutlak hata |dy| = |f′(a)||dx|, bağıl hata dy/y ile kestirilir. y = C·xⁿ kuvvet yasalarında bağıl hata doğrudan n·(dx/x) olur.',
          formula: R`|\Delta y|\approx |dy|=|f'(a)||dx|,\qquad y=Cx^n\ \Longrightarrow\ \frac{dy}{y}=n\frac{dx}{x}`,
          section: 6
        }
      ],
      trap: 'Türev tanımında payı ve paydayı sadeleştirmeden h=0 yazma. Normalde −1/m kullanmadan önce m’nin sıfır olup olmadığına bak.'
    },
    {
      id: 'derivative-rules',
      takeaway: 'İfadenin dış yapısı kuralı seçtirir. İç fonksiyonların ve kapalı denklemde y’nin türevini ayrıca hesaba kat.',
      points: [
        {
          title: 'Kuvvet kuralı ve yüksek mertebe',
          body: 'Toplamı terimlerine ayır, sabit katsayıyı dışarı al ve sabit terimi sıfırla. İkinci ve daha yüksek mertebeler için elde ettiğin türevi yeniden türevle.',
          formula: R`(x^n)'=nx^{n-1}\quad(n=1,2,\ldots),\qquad f''=(f')'`,
          section: 0
        },
        {
          title: 'Çarpım ve bölümde her iki terimi taşı',
          body: 'Çarpımda her terimde yalnız bir çarpanı türevle ve iki katkıyı topla. Bölümde payın türeviyle başla, paydanın türeviyle gelen terimi çıkar. Son paydada ilk paydanın karesi bulunur.',
          formula: R`\begin{gathered}(uv)'=u'v+uv'\\ (u/v)'=\frac{u'v-uv'}{v^2}\quad(v\ne0)\end{gathered}`,
          section: 1
        },
        {
          title: 'Trigonometrik zinciri dıştan içe aç',
          body: 'Dış fonksiyonu türevlerken iç ifadeyi yerinde tut. Ardından iç ifadeyi türevleyip çarp. Birden çok katman varsa aynı adımı her katmana uygula.',
          formula: R`\begin{gathered}(\sin u)'=\cos u\,u',\quad(\cos u)'=-\sin u\,u'\\(\tan u)'=\sec^2u\,u'\end{gathered}`,
          section: 2
        },
        {
          title: 'Kapalı denklemde y’yi fonksiyon olarak ele al',
          body: 'Her iki tarafı x’e göre türevle. y içeren terimlerde zincir kuralıyla y′ gelir. y′ terimlerini topla ve katsayısı sıfır değilse böl. İkinci türev için sonucu yeniden türevlerken y bağımlılığını sürdür.',
          formula: R`x^2+y^2=c\ \Rightarrow\ 2x+2yy'=0\ \Rightarrow\ y'=-x/y\quad(y\ne0)`,
          section: 4
        },
        {
          title: 'n. mertebeden türev örüntüleri ve Leibniz çarpım kuralı',
          body: 'eᵃˣ, sin(ax), cos(ax) ve (ax+b)⁻¹ türevleri düzenli örüntü kurar. Polinom içeren çarpımlarda Leibniz kuralıyla (fg)⁽ⁿ⁾ toplamı yalnız birkaç terimde biter; parametrik ikinci türevde d(dy/dx)/dt ifadesini dx/dt’ye bölmeyi unutma.',
          formula: R`(fg)^{(n)}=\sum_{k=0}^{n}\binom{n}{k}f^{(k)}g^{(n-k)},\qquad \frac{d^2y}{dx^2}=\frac{\frac{d}{dt}(dy/dx)}{dx/dt}`,
          section: 6
        }
      ],
      trap: 'y²’yi x’e göre türevlerken 2yy′ yaz. Örneğin xy’nin türevi için de çarpım kuralından y+xy′ gelir.'
    }
  ];
})();
