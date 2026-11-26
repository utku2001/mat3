(() => {
'use strict';
const R=String.raw;
const p=(text,latex)=>({text,...(latex?{latex}: {})});
const d=(why,when,reading,question,steps,mistake)=>({why,when,reading,worked:{question,steps},mistake});
const details={
'Kutupsal nokta ve negatif yarıçap':d(
 ['Kartezyen koordinatta “ne kadar sağa, ne kadar yukarı?” diye sorarız. Kutupsal koordinatta ise “hangi yöne bakıyorum ve o yönde ne kadar ilerliyorum?” diye sorarız. Aynı noktayı anlatan iki farklı tarif vardır.','Dönüşüm formülleri bir dik üçgenden gelir. Yatay kenar, yarıçapın kosinüsle; düşey kenar sinüsle çarpımıdır. Bu yüzden x için kosinüs, y için sinüs kullanırız.'],
 'Bir nokta (r, θ) biçiminde verildiğinde yerini bulmak veya iki gösterimin aynı noktayı anlatıp anlatmadığını kontrol etmek için.',
 ['r: yönlü yarıçap. Gerçek uzaklık |r|’dir.','θ: başlangıç ışınından ölçülen açı. 2π bir tam turdur.','x ve y: noktanın yatay ve düşey koordinatları.'],
 '(r, θ) = (−4, π/6) noktasını adım adım yerleştir.',
 [p('π/6, 30° demektir. Önce sağa ve yukarı bakan ışını düşün. r negatif olduğu için son nokta bu ışının tersinde, üçüncü bölgede olacak.'),p('Özel açı değerlerini dönüşümde kullan. Eksi işaretini her iki çarpımda da koru.',R`x=(-4)\frac{\sqrt3}{2}=-2\sqrt3,\qquad y=(-4)\frac12=-2`),p('Sonuç (−2√3,−2). İki koordinat da negatif; üçüncü bölge tahminimizle uyumlu. Pozitif yarıçaplı gösterim (4,7π/6)’dır.')],
 'r negatifken yalnız x’in işaretini değiştirme. r hem x hem y formülünde çarpandır; iki koordinatı da etkiler.'),
'Çemberleri ve doğruları tanı':d(
 ['Çember denklemini tanımak alan hesabını ve çizimi kolaylaştırır. Kutupsal denklemde şekil ilk bakışta görünmeyebilir; x ve y cinsinden yazınca merkez ve yarıçap okunur.','Tam kareye tamamlama, x²+bx ifadesini bir karenin içine toplamaktır. Eklediğin sayıyı denklemin öteki tarafında da dengelemelisin.'],
 '“Bu eğriyi çiz”, “merkezi ve yarıçapı bul” veya “Kartezyen denkleme dönüştür” sorularında.',
 ['(x−h)²+(y−k)²=R²: merkez (h,k), yarıçap R.','r² yerine x²+y², r cos θ yerine x, r sin θ yerine y yazılır.'],
 'r = 6 cos θ eğrisinin merkezini ve yarıçapını bul.',
 [p('Her iki tarafı r ile çarparak dönüşüme uygun iki parça oluştur.',R`r^2=6r\cos\theta\quad\Rightarrow\quad x^2+y^2=6x`),p('x içeren terimleri bir araya getir. −6’nın yarısı −3, karesi 9’dur. İki tarafa 9 ekle.',R`x^2-6x+y^2=0\quad\Rightarrow\quad(x-3)^2+y^2=9`),p('Merkez (3,0), yarıçap √9=3. Merkez koordinatında x−3 ifadesinden +3 okunduğuna dikkat et.')],
 '(x−3)² gördüğünde merkezin x koordinatını −3 alma. Standart biçim (x−h)² olduğu için h=3’tür.'),
'Grafiği beş adımda çiz':d(
 ['Bir kutupsal eğriyi çizerken her açı için bir yarıçap hesaplarız. Çizim, bu noktaların açı arttıkça izlediği yoldur. Yalnız en büyük ve en küçük r’yi bilmek her zaman şekli belirlemeye yetmez.','r’nin artması, x veya y’nin mutlaka artması demek değildir. Çünkü noktanın yönü de değişmektedir; hem yarıçapı hem açıyı birlikte kullanırız.'],
 'Grafiği ezberlemeden kurmak, bir parçanın kaç kez tarandığını görmek ve integral sınırlarını seçmek için.',
 ['Açı tablosu bir hesap yardımcısıdır; eksenler üzerindeki konumu x=r cos θ ve y=r sin θ belirler.','r=0, noktanın orijinde olduğunu söyler.'],
 'r = 2 sin θ eğrisinde üç temel noktayı bul.',
 [p('θ=0 için sin 0=0, dolayısıyla r=0 ve nokta orijindir.'),p('θ=π/2 için r=2. Yön yukarıdır; nokta (0,2). θ=π için r tekrar 0 olur.',R`\theta=0:\;(0,0),\qquad\theta=\frac\pi2:\;(0,2),\qquad\theta=\pi:\;(0,0)`),p('θ=π/4 ara noktasında r=√2 olur. x=1 ve y=1 bulunur. Bu noktalar, merkezi (0,1) olan yarıçapı 1 çemberin üstünden ve sağından geçen yolu gösterir. [0,π] aralığı tüm çemberi bir kez tarar.')],
 'Açı tablosundaki (θ,r) çiftlerini doğrudan (x,y) sanma. θ=π/2 ve r=2 noktası (π/2,2) değil, (0,2)’dir.'),
'Simetriyi dönüşümle kontrol et':d(
 ['Simetri, bir nokta eğri üzerindeyse onun belirli bir yansımasının da eğri üzerinde olmasıdır. Örneğin x eksenine göre yansıma y’nin işaretini değiştirir, x’i korur.','Kutupsal denklemde x ekseni yansımasını θ yerine −θ yazarak kontrol ederiz. Yeni ifade aynı kalırsa bu iki nokta birlikte bulunur. Simetri testi, trigonometrik eşitlik kullanma işidir.'],
 'Çizimde gereken açı aralığını azaltmak veya bir alanı simetri yardımıyla iki kat hesaplamak için.',
 ['x ekseninde θ → −θ dönüşümünü dene.','y ekseninde θ → π−θ dönüşümünü dene.','Bir simetri testinin başarısız olması tek başına simetrinin yokluğunu kanıtlamaz.'],
 'r = 2 + sin θ eğrisinin y ekseni simetrisini göster.',
 [p('θ yerine π−θ yaz. Henüz sonucu tahmin etmeden yeni ifadeyi açıkça göster.',R`f(\pi-\theta)=2+\sin(\pi-\theta)`),p('sin(π−θ)=sin θ özdeşliğini uygula.',R`f(\pi-\theta)=2+\sin\theta=f(\theta)`),p('Eşitlik sağlandığı için y eksenine göre yansıyan noktalar aynı eğri üzerindedir. Sağ yarının doğru çizimi sol yarıyı belirlemeye yardımcı olur.')],
 'cos(π−θ)=cos θ yazma; doğrusu −cos θ’dır. Sinüs ve kosinüsün yansıma kuralları farklıdır.'),
'Kardiyoid: şekli değerlerle kur':d(
 ['Kardiyoid, yarıçapın bazı açılarda sıfıra düştüğü ve kutupta sivri bir uç oluşturduğu eğridir. r=a+a cos θ örneğinde cos θ, −1 ile 1 arasında değişir; r ise 0 ile 2a arasındadır.','Şeklin yönünü anlamak için “yarıçap nerede en büyük?” sorusunu sor. En büyük r’nin ait olduğu açı, geniş kısmın yönünü verir.'],
 'Kardiyoid çizimi, iç alanı ve eğri uzunluğu sorularında şeklin yönünü ve tarama aralığını belirlemek için.',
 ['r=1+cos θ: en büyük yarıçap θ=0’da, yani sağda.','r=1−cos θ: en büyük yarıçap θ=π’de, yani solda.','Sivri uç, r=0 olan açının orijine gönderdiği noktadır.'],
 'r = 2 − 2 cos θ eğrisinin yönünü ve temel noktalarını bul.',
 [p('θ=0 için r=0. Eğri kutuptan geçer. θ=π için cos π=−1 olduğundan r=4; en uzak nokta solda (−4,0).'),p('Düşey yönleri hesapla: θ=π/2 ve 3π/2 için cos θ=0, r=2 olur.',R`(x,y)=\begin{cases}(0,2),&\theta=\pi/2\\(0,-2),&\theta=3\pi/2\end{cases}`),p('Kosinüs çift olduğu için eğri x eksenine göre simetriktir. Noktaları açı sırasıyla birleştirince sola açılan kardiyoid oluşur.')],
 'r=2−2cos θ ifadesindeki eksi işaretini negatif yarıçap var diye yorumlama. Bu örnekte r her zaman 0 ile 4 arasındadır.'),
'Gül eğrileri ve negatif r':d(
 ['Gül eğrisinde r düzenli aralıklarla sıfır olur. Nokta orijinden çıkar, uzaklaşır ve geri döner; böyle bir çıkış–dönüş bir yaprak oluşturur. Negatif yarıçaplar karşı taraftaki yaprakları çizebilir.','Yaprak sayısı kuralı yalnız r=a cos(nθ) veya r=a sin(nθ) biçiminde ve n pozitif tam sayı iken kullanılır. Her yaprağın alanında, o yaprağın bir kez tarandığı aralığı seçmek gerekir.'],
 'Yaprak sayısını, bir yaprağın sınırlarını veya tüm gülün alanını araştırırken.',
 ['a, yaprağın en uzak noktasının |a| mesafesini belirler.','n, açının kaç katla kullanıldığını ve yaprak sayısını belirler.'],
 'r = 2 cos(2θ) eğrisinin sağ yaprağının alanını bul.',
 [p('Sağ yaprak θ=0 etrafındadır. İki komşu kutup geçişi cos(2θ)=0 ile bulunur: −π/4 ve π/4.'),p('Yaprağın bir kez tarandığı bu aralıkla alanı kur.',R`A=\frac12\int_{-\pi/4}^{\pi/4}(2\cos2\theta)^2\,d\theta=2\int_{-\pi/4}^{\pi/4}\cos^2(2\theta)\,d\theta`),p('Kare indirgeme kullanınca integrand 1+cos(4θ) olur. Uçlarda sin(4θ)=0 olduğundan sonuç π/2’dir.',R`A=\left[\theta+\frac{\sin4\theta}{4}\right]_{-\pi/4}^{\pi/4}=\frac\pi2`)],
 'Tek yaprak için bulunan alanı çarparken gerçekten farklı yaprakları say. Aynı yaprağın tekrar tarandığı bir aralık fazladan alan verir.'),
'Limason ve iç döngü':d(
 ['İç döngü oluştuğunda açı ilerlerken r pozitiften negatife, sonra tekrar pozitife geçer. Negatif r parçaları, açının gösterdiği yönün tersine taşındığı için küçük bir kapalı yol oluşturur.','Bir döngünün alanında r’nin negatif olması alanı negatif yapmaz; alan formülünde r² vardır. Asıl iş, küçük döngüyü tam bir kez izleyen açı aralığını bulmaktır.'],
 'İç döngüyü çizmek veya yalnız iç döngünün alanını hesaplamak istendiğinde.',
 ['r=0 çözümleri döngünün orijindeki başlangıç ve bitiş açılarını verir.','İki sıfır arasından bir test açısı seçerek r’nin işaretini bul.'],
 'r = 1 + 2 cos θ iç döngüsünde hangi alan integrali kurulmalı?',
 [p('r=0 yazınca cos θ=−1/2. İki komşu çözüm θ=2π/3 ve θ=4π/3 olur.'),p('Arada θ=π dene: r=−1. Bu parça küçük iç döngüyü verir. Uçlarda tekrar orijine döner.'),p('Yalnız bu parçanın alanını almak için tüm 0–2π aralığını kullanma.',R`A_{\text{iç}}=\frac12\int_{2\pi/3}^{4\pi/3}(1+2\cos\theta)^2\,d\theta`)],
 'İç döngü ile bütün eğriyi aynı integral aralığında hesaplama. Sorudaki taralı bölgeyi önce çizim üzerinde belirle.'),
'Kutupsal eğride teğetin eğimi':d(
 ['Dik düzlemde eğim, y’deki küçük değişimin x’teki küçük değişime oranıdır. Kutupsal eğride hem x hem y açıya bağlı olduğu için önce bu iki değişimi θ üzerinden hesaplarız.','x=r cos θ çarpımında iki parça da θ ile değişebilir. Çarpım kuralındaki bir terim r’nin değişmesinden, diğeri cos θ’nın değişmesinden gelir; yalnız birini almak eksik sonuç verir.'],
 '“θ=… noktasındaki teğeti bul” veya “yatay/düşey teğet” sorularında.',
 ['r′ = dr/dθ, yarıçapın açıya göre türevidir.','dy/dx, Kartezyen düzlemdeki teğet eğimidir. Bu ikisi genellikle farklıdır.'],
 'r = 1 − cos θ için θ = π/2’de teğeti bul.',
 [p('r=1 ve r′=sin θ=1. Kartezyen nokta x=1·0=0, y=1·1=1; yani (0,1).'),p('İki türevi ayrı hesapla.',R`\frac{dx}{d\theta}=1\cdot0-1\cdot1=-1,\qquad\frac{dy}{d\theta}=1\cdot1+1\cdot0=1`),p('dx/dθ sıfır değil. Oranı alıp nokta–eğim denklemine yerleştir.',R`m=\frac{1}{-1}=-1,\qquad y-1=-1(x-0)\quad\Rightarrow\quad y=1-x`)],
 'Yalnız eğimi bulup soruyu bitirme. Teğet denklemi için eğrinin o açıdaki (x,y) noktası da gerekir.'),
'Alanı kur':d(
 ['Yarıçapı r olan tam dairenin alanı πr², açısı θ radyan olan dilimin alanı r²θ/2’dir. Eğride yarıçap sabit olmadığında tek bir büyük dilim yerine çok ince dilimler toplarız. İntegral bu toplamın limitidir.','İki eğri arasında alan hesaplanırken her açıdaki dış dilimden iç dilim çıkarılır. Dışarıda olmayı aynı ışın üzerindeki uzaklıklar belirler; yalnız denklemlerin katsayılarına bakarak karar veremeyiz.'],
 'Kutupsal eğrinin içindeki alan, bir açı dilimi veya iki eğri arasında kalan bölge istendiğinde.',
 ['α ve β: istenen bölgeyi bir kez tarayan başlangıç ve bitiş açıları.','R: dış yarıçap, r: iç yarıçap; kareler ayrı ayrı alınır.'],
 'r = 2 çemberinin içinde, r = 1 çemberinin dışında ve 0 ≤ θ ≤ π/2 arasındaki alanı bul.',
 [p('Bu bölge bir çeyrek halkadır. Aynı ışında 1 birimlik iç kısım dışarıda bırakılır; 2 birime kadar olan bölüm alınır.'),p('Dış ve iç yarıçapın karelerini ayrı çıkar.',R`A=\frac12\int_0^{\pi/2}(2^2-1^2)\,d\theta=\frac32\int_0^{\pi/2}1\,d\theta`),p('Sabit integrali hesapla. Kontrol olarak tam halkanın alanını dörtte bire bölebilirsin.',R`A=\frac32\cdot\frac\pi2=\frac{3\pi}{4}=\frac{\pi(2^2-1^2)}4`)],
 'R²−r² yerine (R−r)² yazma. Örnekte 4−1=3 iken (2−1)²=1 olur; bunlar farklı alanlardır.'),
'Eğri uzunluğu':d(
 ['Küçük bir hareketin uzunluğu Pisagor’dan √(dx²+dy²) ile bulunur. x ve y’yi θ cinsinden türevleyip karelerini topladığımızda kutupsal uzunluk formülündeki r²+(r′)² ortaya çıkar.','Bu yüzden hem açı değişiminin hem yarıçap değişiminin etkisi vardır. r′=0 olan çemberde formül yalnız yarıçap çarpı açıya döner; genel eğride bu sadeleşmeyi varsayamayız.'],
 'Bir eğrinin üzerinden gidilen mesafe, yay uzunluğu veya tam çevre sorulduğunda.',
 ['L uzunluktur; sonucunun birimi birimdir.','dr/dθ, alan formülünde bulunmaz ama uzunluk formülünde gereklidir.'],
 'r = 2 + 2 cos θ kardiyoidinin çevresini hesapla.',
 [p('Türev r′=−2sin θ. Önce kareleri topla; çapraz terimleri atlamadan aç.',R`r^2+(r')^2=4(1+\cos\theta)^2+4\sin^2\theta=8+8\cos\theta`),p('Yarım açı ile karekökü sadeleştir. Mutlak değeri koru.',R`\sqrt{8+8\cos\theta}=4\left|\cos\frac\theta2\right|`),p('Kosinüsün işareti θ=π’de değişir. İki parçanın her biri 8 birimdir; toplam 16.',R`L=4\int_0^\pi\cos\frac\theta2\,d\theta-4\int_\pi^{2\pi}\cos\frac\theta2\,d\theta=8+8=16`)],
 '√(cos²u)=cos u yazmak, cos u negatifken uzunlukları iptal eder. Doğrusu |cos u|’dur.')
};
Object.assign(details,{
'İşlemin anlamını seç':d(
 ['Vektör hem bir yön hem de bir büyüklük taşır. Bileşenler, bu hareketin koordinat eksenleri boyunca ne kadar ilerlediğini söyler. Uzunluk ise bileşenlerin oluşturduğu dik üçgenin hipotenüsüdür.','İç çarpım iki vektörün aynı yönde ne kadar etkili olduğunu ölçen bir sayıdır. Dik vektörlerde bu ortak yön etkisi sıfır olur. Vektörel çarpım ise uzayda iki vektöre dik yeni bir vektör üretir.'],
 'Açı, diklik, birim yön, normal vektör veya paralelkenar alanı sorularında önce hangi işlemin gerektiğini seçmek için.',
 ['‖v‖: vektörün uzunluğu, her zaman ≥0.','u·v: iç çarpım; sonuç sayı. u×v: vektörel çarpım; sonuç vektör.'],
 'u=(1,2,0) ve v=(2,−1,0) dik midir? Birim u nedir?',
 [p('Aynı sıradaki bileşenleri çarp ve topla.',R`\mathbf u\cdot\mathbf v=1\cdot2+2\cdot(-1)+0\cdot0=0`),p('İki vektör de sıfır olmadığı için iç çarpımın sıfır olması dik olduklarını gösterir. u’nun uzunluğu √5’tir.'),p('Birim vektör için her bileşeni aynı uzunluğa böl.',R`\hat{\mathbf u}=\frac{(1,2,0)}{\sqrt5}=\left(\frac1{\sqrt5},\frac2{\sqrt5},0\right)`)],
 'Birim vektörü bileşenlerin toplamına bölerek bulma. Bölünecek sayı normdur; bu örnekte 3 değil √5.'),
'Doğru: bir nokta ve bir doğrultu':d(
 ['Bir doğru üzerindeki her nokta, sabit bir başlangıç noktasından aynı doğrultuda ileri veya geri gidilerek elde edilir. t bu hareketin kaç katını yaptığımızı belirleyen bir parametredir.','Doğrultu vektörü tek olmak zorunda değildir. Sıfır olmayan bir katını seçmek, aynı doğrunun farklı hızla taranmasını sağlar. Ama başlangıç noktasını rastgele değiştiremezsin; doğru üzerinde olmalıdır.'],
 'İki noktadan geçen doğru, paralel doğru veya parametrik/simetrik denklem sorularında.',
 ['P: doğrunun üzerinde verilen nokta.','v: sıfır olmayan doğrultu vektörü.','t: bütün gerçek sayıları alırsa doğrunun tamamını tarar.'],
 'A=(0,1,2), B=(2,3,2) doğrusunu yaz; (1,2,2) üzerinde mi?',
 [p('B−A hesabıyla hareketi bul.',R`\mathbf v=(2-0,3-1,2-2)=(2,2,0)`),p('A’yı başlangıç seç. z bileşeni değişmediği için z=2 sabittir.',R`x=2t,\qquad y=1+2t,\qquad z=2`),p('(1,2,2) için x denkleminden t=1/2 çıkar. Aynı t, y=2 ve z=2 verir; nokta doğru üzerindedir.')],
 'Bir noktanın doğru üzerinde olup olmadığını test ederken her koordinat için ayrı t seçme. Aynı t hepsini sağlamalıdır.'),
'Düzlem: bir nokta ve bir normal':d(
 ['Düzlem içindeki hareketler birçok yönde olabilir. Buna rağmen hepsine dik bir normal yön vardır. Bu yönü ve düzlem üzerinde bir noktayı bildiğimizde düzlemin konumu belirlenir.','Genel nokta X ile bilinen P arasındaki X−P vektörü düzlem içindedir. Normal n ile dik olduğundan n·(X−P)=0 yazılır. Düzlem formülünün kaynağı bu diklik koşuludur.'],
 'Nokta ve normal verildiğinde; üç noktadan düzlem veya iki düzlem arasındaki açı istendiğinde.',
 ['Normalin bileşenleri, düzlem denkleminde x,y,z’nin katsayılarıdır.','Sabit terim düzlemin yerini etkiler; normal yönünü değiştirmez.'],
 'P=(1,0,−1) noktasından geçen ve n=(2,−1,3) normaline sahip düzlemi bul.',
 [p('P’den genel noktaya giden vektörü yaz: (x−1,y,z+1). z+1 olmasının nedeni z−(−1) olmasıdır.'),p('İç çarpımı sıfıra eşitle ve parantezleri aç.',R`2(x-1)-y+3(z+1)=0\quad\Rightarrow\quad2x-y+3z+1=0`),p('Kontrol: P yerine yazınca 2−3+1=0 bulunur. Katsayılar (2,−1,3), verilen normalle aynıdır.')],
 'Doğrultu vektörünü doğrudan normal yerine kullanma. Düzlem içinde verilen iki bağımsız doğrultunun vektörel çarpımı normal verir.'),
'Vektör değerli fonksiyonlar':d(
 ['Skaler bir fonksiyon her t için bir sayı üretirken vektör fonksiyonu bir noktanın koordinatlarını üretir. t’yi zaman gibi düşünürsek bu noktaların izlediği yol bir hareket eğrisidir.','Türev her koordinattaki anlık değişimi verir. Böylece hızın bileşenleri bulunur. Hız vektörünün uzunluğu sürattir; yön bilgisi artık tek bir pozitif sayıya dönüştürülmüştür.'],
 'Konumdan hız ve sürat bulurken, birim teğet veya hareketin hangi düzlemde olduğunu araştırırken.',
 ['r(t): konum vektörü.','r′(t): hız; r″(t): ivme.','T=r′/‖r′‖: hız sıfır değilken birim teğet.'],
 'r(t)=(t²,t,3) için t=2 anında konum, hız ve sürati bul.',
 [p('Konum için önce fonksiyonun kendisinde t=2 yaz.',R`\mathbf r(2)=(4,2,3)`),p('Hız için önce sembolik türev, sonra t=2.',R`\mathbf r'(t)=(2t,1,0),\qquad \mathbf r'(2)=(4,1,0)`),p('Sürat hızın normudur. Konum vektörünün normunu almıyoruz.',R`\text{Sürat}=\sqrt{4^2+1^2+0^2}=\sqrt{17}`)],
 'r(2) ile r′(2)’yi karıştırma. Birincisi nerede olduğunu, ikincisi o anda nasıl hareket ettiğini söyler.'),
'Vektör değerli fonksiyonun integrali':d(
 ['Türev konumdan değişim hızına götürür. İntegral ters yönde çalışarak hızdan konumu bulmaya yardım eder. Bu işlem her koordinat için ayrı yapılır; x hareketini y hareketiyle çarpmazsın.','Belirsiz integral bir fonksiyon ailesi verir. Başlangıç konumu bilinmeden bu ailenin hangi üyesi olduğunu seçemeyiz. Belirli hız integrali ise net yer değiştirmeyi verir; gidilen toplam yol her zaman bunun uzunluğu değildir.'],
 'Hız ve başlangıç konumu verildiğinde konumu bulmak veya bir zaman aralığındaki yer değiştirmeyi hesaplamak için.',
 ['C=(C₁,C₂,C₃): her bileşenin ayrı integral sabitini bir arada tutar.','Başlangıç koşulu bu üç sabiti belirler.'],
 'r′(t)=(2t,1,0), r(0)=(1,−2,3) ise r(t) nedir?',
 [p('Her bileşeni ayrı integre et.',R`\mathbf r(t)=(t^2+C_1,\;t+C_2,\;C_3)`),p('t=0 koyunca (C₁,C₂,C₃) elde edilir. Bu vektör başlangıç koşulu olan (1,−2,3)’e eşit olmalıdır.'),p('Sabitleri yerine yaz. Kontrol için hem türevini hem başlangıç değerini hesapla.',R`\mathbf r(t)=(t^2+1,\;t-2,\;3)`)],
 'İntegral sabitini yalnız ilk koordinata ekleme. Her bileşende sabit bulunabilir; başlangıç koşulu bunları ayrı ayrı belirler.'),
'Önce fonksiyonun tanımlı olduğu yer':d(
 ['Tanım kümesi hesaplamaya izin verilen girişlerdir. Bir ifadeye rastgele x,y yazdığında gerçek sayılarda tanımlı olmayan bir işlem çıkabilir. Önce bu engelleri buluruz.','Birden çok koşul varsa hepsi aynı anda sağlanmalıdır. Bu, kümelerin birleşimi değil kesişimi demektir. Sınırların dâhil olup olmadığını her işlem için ayrı kontrol et.'],
 'Çok değişkenli bir fonksiyonla ilk karşılaştığında; limit veya türevden önce kullanılabilir noktaları belirlemek için.',
 ['Karekök içi ≥0 olabilir. Logaritma içi kesinlikle >0 olmalı.','Bir payda 0 olamaz; o nokta diğer işlemler uygun olsa bile dışarıdadır.'],
 'f(x,y)=√(y−x)/(x+y) için tanım kümesini bul.',
 [p('Karekök için y−x≥0 yaz; bu, y≥x yarı düzlemidir. y=x sınırı kök açısından serbesttir.'),p('Payda için x+y≠0 yaz. y=−x doğrusu üzerindeki noktaları çıkarmalısın.'),p('İki koşulu bir arada ifade et. (0,0) kökte sorun yaratmasa da paydadan dolayı dışarıdadır.',R`D=\{(x,y)\in\mathbb R^2:\;y\ge x,\;x+y\ne0\}`)],
 'Koşullardan yalnız birini sağlamak yeterli değildir. Örneğin (1,2) iki koşulu da sağlar; (−1,1) kökü sağlar ama paydası sıfırdır.'),
'Tanım kümesi ile görüntü kümesini ayır':d(
 ['Tanım kümesinde giriş noktalarını, görüntü kümesinde çıkış sayılarını toplarız. İki değişkenli fonksiyonda giriş bir (x,y) çiftiyken çıkış tek bir gerçek sayı olabilir. Bu yüzden iki kümenin türleri de farklıdır.','Görüntü kümesini bulurken yalnız bir alt veya üst sınır yazmak yetmez. Aradaki her değerin gerçekten alınabildiğini ve uçların elde edilip edilmediğini incelemelisin. Tanım kümesini daraltmak görüntüyü de değiştirebilir.'],
 '“Fonksiyon hangi değerleri alır?” sorusunda veya fonksiyonun minimum–maksimum değerlerini yorumlarken.',
 ['D: izin verilen girişler.','f(D): bu girişlerden elde edilen gerçek çıkışların tamamı.'],
 'f(x,y)=x²+y², D={(x,y):x²+y²<4} için görüntü kümesi nedir?',
 [p('Kareler toplamı negatif olamaz. Orijin D içinde olduğundan 0 elde edilir.'),p('D koşulu toplamın 4’ten küçük olmasını zorunlu kılar. Sınır çemberi dışarıda olduğundan 4 elde edilmez.'),p('0≤a<4 için (√a,0) seçmek f=a üretir ve bu nokta D içindedir. Böylece aradaki bütün değerler alınır.',R`f(D)=[0,4)`)],
 'Bölge açıkken üst sınırı otomatik olarak dâhil etme. [0,4] ile [0,4) arasındaki fark, 4 değerinin gerçekten alınıp alınmadığıdır.'),
'Her yoldan aynı sonuç':d(
 ['Tek değişkenli limitte bir noktaya temelde sağdan ve soldan yaklaşırız. İki değişkende ise sonsuz sayıda doğru ve eğri yolu vardır. Limitin varlığı, tanım kümesi içindeki bütün yaklaşımların aynı sayıya yönelmesini ister.','İki yolun farklı sonuç vermesi bu ortaklığı bozar ve yokluğu kanıtlar. Buna karşılık yüz yolun aynı çıkması, denenmemiş bir yolun farklı olmasını engellemez.'],
 'Belirsiz çok değişkenli limitlerde önce yokluğu araştırırken veya yol testinin neden tek başına varlık kanıtı olmadığını anlamak için.',
 ['Bir yolu seçmek, x ve y arasında bir bağıntı koyup fonksiyonu tek değişkenli hâle getirir.','Yol boyunca orijin dışındaki noktalar fonksiyonun tanım kümesinde olmalıdır.'],
 'f(x,y)=x²y/(x⁴+y²) için eksenleri denemek neden yeterli değil?',
 [p('y=0 yolunda f=0. x=0 yolunda da f=0. Eksenler aynı sonucu verdi.'),p('Bu kez y=x² parabolünü dene. Orijin dışında sadeleştirme yapılabilir.',R`f(x,x^2)=\frac{x^4}{x^4+x^4}=\frac12`),p('Eksenlerde 0, parabolde 1/2 elde edildi. Dolayısıyla limit yoktur. Bu örnek yalnız doğruları veya eksenleri denemenin sınırını gösterir.')],
 '“İki eksende de 0 çıktı, limit 0’dır” sonucu çıkarma. Genel bir kanıt kurmadıkça varlık gösterilmiş olmaz.'),
'Varlığı nasıl gösterirsin?':d(
 ['Bir limitin varlığını göstermek için tüm yolları tek tek saymak mümkün değildir. Bunun yerine her yaklaşmada geçerli bir eşitsizlik kurarız. Bu eşitsizliğin üst sınırı sıfıra gidiyorsa fonksiyon da sıfıra gitmek zorunda kalır.','Kutupsal dönüşümde ρ=√(x²+y²), orijine uzaklıktır. Amaç, ifadenin büyüklüğünü açıdan bağımsız olarak yalnız ρ ile sınırlamaktır. Böylece hangi yoldan geldiğinin önemi kalmaz.'],
 'Hedef limit 0 olduğunda ve payın toplam derecesi paydaya göre daha hızlı küçüldüğünde kullanışlıdır.',
 ['Mutlak değer, fonksiyonun pozitif veya negatif olmasından bağımsız büyüklüğünü ölçer.','ρ→0, noktaların orijine yaklaşmasıdır.'],
 'f(x,y)=x³/(x²+y²) için orijindeki limiti kanıtla.',
 [p('x²≤x²+y² olduğu için kesrin bir parçasını 1 ile sınırla.',R`\left|\frac{x^3}{x^2+y^2}\right|=|x|\frac{x^2}{x^2+y^2}\le |x|`),p('Ayrıca |x|≤√(x²+y²)=ρ. Bu eşitsizlik her orijin dışı nokta için geçerlidir.'),p('ρ→0 iken sağ taraf 0 olur. Mutlak değer 0 ile ρ arasında sıkışır; limit 0’dır.',R`0\le|f(x,y)|\le\rho\longrightarrow0`)],
 'Kutupsal dönüşümden sonra θ’ya bağlı bir ifade kaldığında, yalnız her sabit θ için limiti hesaplayıp işlemi bitirme. Tüm açılarda geçerli sınır ara.'),
'Sürekliliğin üç şartı':d(
 ['Süreklilik, yaklaşırken beklediğin değer ile fonksiyonun noktada gerçekten aldığı değerin uyuşmasıdır. Önce çevredeki davranıştan limiti buluruz; sonra noktaya verilen sayı ile karşılaştırırız.','Tek bir noktadaki değeri değiştirmek çevreden gelen limiti değiştirmez. Bu nedenle bir fonksiyonun limiti bulunabilir ama kendisi o noktada süreksiz olabilir.'],
 'Parçalı fonksiyonda bir sabiti süreklilik sağlayacak şekilde seçmek veya bir noktanın sürekliliğini araştırmak için.',
 ['Limit: noktaya yaklaşırken beklenen değer.','f(a,b): tam noktadaki gerçek değer. Süreklilik için ikisi aynı olmalıdır.'],
 'Orijin dışında f=x²y/(x²+y²), orijinde f=c olsun. Hangi c süreklilik sağlar?',
 [p('Orijin dışındaki ifadeyi incele. Daha önce |f|≤|y| eşitsizliğiyle limitin 0 olduğunu gösterdik.'),p('Noktadaki değer c’dir. Süreklilik için limit ile bu değer eşitlenir.',R`c=f(0,0)=\lim_{(x,y)\to(0,0)}f(x,y)=0`),p('c=0 seçilirse fonksiyon orijinde süreklidir. c=5 seçilirse limit yine 0’dır, fakat nokta değeri 5 olduğundan süreklilik bozulur.')],
 'Noktaya bir sayı atandığını görmek limitin var olduğunu göstermez. Önce çevredeki limitin varlığını ayrıca kanıtla.')
});
Object.assign(details,{
'Bir değişken hareket eder':d(
 ['Bir yüzeyde yalnız x yönünde yürümek ile yalnız y yönünde yürümek farklı eğimler verebilir. Kısmi türev, diğer koordinatı sabit tutup seçtiğin yöndeki eğimi ölçer.','“y sabit” demek y’yi mutlaka 0 yapmak değildir. y’nin sayısal değeri değişmezmiş gibi işlem yaparız; örneğin y·x² ifadesindeki y bir katsayı olarak kalır.'],
 'Birden fazla değişken içeren fonksiyonun belirli bir koordinata göre değişimi sorulduğunda.',
 ['fₓ: x’e göre türev; y sabit.','fᵧ: y’ye göre türev; x sabit.','fₓ(a,b): önce türevi hesaplayıp sonra (a,b) noktasında değerlendirmek.'],
 'f(x,y)=x²y+sin y için fₓ(2,π/2) ve fᵧ(2,π/2) bul.',
 [p('x’e göre türevde y katsayı, sin y sabittir.',R`f_x(x,y)=2xy`),p('y’ye göre türevde x² katsayıdır; y’nin türevi 1, sin y’nin türevi cos y.',R`f_y(x,y)=x^2+\cos y`),p('Noktayı şimdi yerleştir. İki türev aynı noktada farklı yönlerdeki eğimleri verir.',R`f_x\left(2,\frac\pi2\right)=2\pi,\qquad f_y\left(2,\frac\pi2\right)=4`)],
 'Noktayı türevden önce tamamen yerine yazarsan fonksiyonu bir sabit sayıya dönüştürüp eğim bilgisini kaybedersin.'),
'İkinci ve karma türev':d(
 ['İlk türev bize bir değişim hızını verir. İkinci türev, bu değişim hızının nasıl değiştiğini ölçer. Örneğin fₓₓ, x yönündeki eğimin yine x yönünde değişimidir.','Karma türevde ilk türevden sonra değişken değiştiririz. Bu notta fₓᵧ önce x sonra y demektir. Her seferinde bir önceki satırdaki ifadeyi türevlemek işlem sırasını görünür kılar.'],
 'Yüksek mertebeden türev, ikinci türev testi ve yüzeyin eğriliği sorularında.',
 ['fₓₓ ve fᵧᵧ: aynı değişkende iki kez türev.','fₓᵧ ve fᵧₓ: farklı değişkenlerde sırayla türev. Uygun süreklilik koşullarında eşittirler.'],
 'f=x²y³ için fₓₓ, fᵧᵧ ve fₓᵧ hesapla.',
 [p('İlk türevleri iki ayrı satıra yaz.',R`f_x=2xy^3,\qquad f_y=3x^2y^2`),p('Saf ikinci türevlerde aynı değişkeni kullan.',R`f_{xx}=2y^3,\qquad f_{yy}=6x^2y`),p('Karma türev için fₓ’i y’ye göre türevle. Kontrol olarak fᵧ’yi x’e göre türevlediğinde aynı sonuç gelir.',R`f_{xy}=6xy^2=f_{yx}`)],
 'fₓᵧ’yi bulurken orijinal fonksiyondan yeniden tek türev alma. İkinci adımın girdisi fₓ olmalıdır.'),
'Zincir kuralı: yolları topla':d(
 ['Bir değişken sonucu dolaylı olarak birden fazla kanal üzerinden etkileyebilir. Örneğin t hem x’i hem y’yi değiştirir; z bu iki değişkene bağlıdır. Toplam değişim iki etkinin birlikte hesabıdır.','Her kanalın katkısında iki çarpan vardır: z’nin ara değişkene duyarlılığı ve ara değişkenin t’ye göre değişim hızı. Kanal katkıları toplanır.'],
 'x ve y başka bir değişkenin fonksiyonu olarak verildiğinde; toplam türev, koordinat dönüşümü ve zamana bağlı değişim sorularında.',
 ['fₓ ve fᵧ: dış fonksiyonun kısmi türevleri.','dx/dt ve dy/dt: iç fonksiyonların türevleri.','x=x(s,t), y=y(s,t) ise zₛ=fₓxₛ+fᵧyₛ; t türevi de aynı mantıkla ayrı alınır.'],
 'z=x²+y², x=t², y=2t için t=1 anında dz/dt bul.',
 [p('Dış ve iç türevleri ayır: fₓ=2x, fᵧ=2y; x′=2t, y′=2.'),p('İki yolu topla; henüz t=1 koymadan ifadeyi kur.',R`\frac{dz}{dt}=2x\cdot2t+2y\cdot2=4xt+4y`),p('t=1 için x=1, y=2. Sonuç 4+8=12. Doğrudan z=t⁴+4t² yazıp türevleyerek de kontrol edebilirsin.',R`\left.\frac{dz}{dt}\right|_{t=1}=12`)],
 'Zincir kuralında yalnız x yolunu kullanma. y de t’ye bağlıysa onun katkısını da eklemek gerekir.'),
'Kapalı fonksiyonda türev':d(
 ['Bazı bağıntılarda z yalnız bırakılmamıştır. Buna rağmen z’nin x ve y’ye bağlı olduğunu kabul ederek türev alabiliriz. Önemli nokta, z² gibi terimlerin türevinde zincir kuralının devreye girmesidir.','F(x,y,z)=0 biçiminde Fₓ hesaplanırken üç değişken bağımsız tutulur. Daha sonra z=z(x,y) bağımlılığı zincir kuralıyla eklenir. Bu ayrım −Fₓ/F_z formülünün nedenini açıklar.'],
 'Bir yüzey denklemi verilip zₓ veya zᵧ istendiğinde; z’yi açıkça çözmeden türev bulmak için.',
 ['F_z: F’nin üçüncü değişkene göre kısmi türevi.','zₓ: yüzey bağıntısı altında z’nin x’e göre değişimi.','Formül için ilgili noktada F_z≠0 olmalı; yerel çözülebilirlikte F’nin C¹ olması yeterli bir koşuldur.'],
 'x²+y²+z²=9 üzerinde (1,2,2) noktasında zₓ ve zᵧ bul.',
 [p('x’e göre türevde y sabit, z ise x’e bağlıdır.',R`2x+2z\,z_x=0\quad\Rightarrow\quad z_x=-\frac{x}{z}`),p('y’ye göre ayrı türev al.',R`2y+2z\,z_y=0\quad\Rightarrow\quad z_y=-\frac{y}{z}`),p('Noktada z=2 sıfır değildir. x=1,y=2,z=2 yaz.',R`z_x(1,2)=-\frac12,\qquad z_y(1,2)=-1`)],
 'z² teriminin x türevini 2z olarak bırakma. z de x’e bağlı olduğundan 2z·zₓ gerekir.'),
'Gradyan bir vektördür':d(
 ['Gradyan, koordinat yönlerindeki değişimleri bir araya getirir. Böylece yalnız x veya y yönündeki değil, herhangi bir birim yöndeki değişimi iç çarpımla hesaplayabiliriz.','Fonksiyon türevlenebilir ve gradyan sıfır değilse en hızlı artış yönü gradyandır. Bunun nedeni birim u için ∇f·u=‖∇f‖cos φ olmasıdır; cos φ en çok 1 olur.'],
 'En hızlı artış veya azalış yönünü bulmak, seviye eğrisinin normalini belirlemek ve yönlü türeve hazırlanmak için.',
 ['∇f: bir vektör.','‖∇f‖: en büyük birim yönlü değişim hızı; bir sayı.','En hızlı azalış yönü −∇f’dir. Gradyan sıfırsa bu yön ayrımı birinci türevden çıkmaz.'],
 'f=x²+3y² için (1,1) noktasında en hızlı artış yönünü ve hızını bul.',
 [p('Kısmi türevleri hesapla ve noktada değerlendir.',R`\nabla f=(2x,6y),\qquad\nabla f(1,1)=(2,6)`),p('Artışın birim yönü için normu bulup vektörü böl.',R`\lVert\nabla f\rVert=\sqrt{40}=2\sqrt{10},\qquad\mathbf u=\left(\frac1{\sqrt{10}},\frac3{\sqrt{10}}\right)`),p('Yön birim vektördür; en büyük değişim hızı ise 2√10 sayısıdır. Bunlar aynı sorunun farklı cevaplarıdır.')],
 '“Yön” sorusuna yalnız normu yazma. Norm büyüklüktür; yön için vektör, birim yön isteniyorsa normalize edilmiş vektör ver.'),
'Yönlü türev için birim yön':d(
 ['Yönlü türev, belirli bir yöne bir birim mesafe ilerlediğinde fonksiyonun ilk anda ne kadar değiştiğini ölçer. Bu nedenle yön vektörünün uzunluğunu 1’e getirmek gerekir.','Gradyanla iç çarpım pozitifse o yönde başlangıçta artış, negatifse azalış, sıfırsa birinci dereceden değişim sıfırdır. Sıfır olması fonksiyonun bütün yol boyunca sabit olduğunu garanti etmez.'],
 'Bir vektör yönünde veya P’den Q’ya doğru anlık değişim istendiğinde.',
 ['P’den Q’ya yön, Q−P vektörüdür; Q’nun koordinatları tek başına yön değildir.','Dᵤf(P): gradyanın P’deki değeri ile birim u’nun iç çarpımı.'],
 'f=x²+y², P=(1,2), Q=(4,6). P’den Q’ya doğru türevi bul.',
 [p('Önce yer değiştirmeyi yaz: Q−P=(3,4). Uzunluğu 5, birim yönü (3/5,4/5).'),p('Gradyanı başlangıç noktası P’de hesapla; Q’da değil.',R`\nabla f(P)=(2,4)`),p('İç çarpımı al.',R`D_{\mathbf u}f(P)=(2,4)\cdot\left(\frac35,\frac45\right)=\frac65+\frac{16}5=\frac{22}5`)],
 'P’den Q’ya doğru sorusunda başlangıç noktasını unutup gradyanı Q’da hesaplama. Ölçülen anlık değişim P’dedir.'),
'Yüzeye yerel bir düzlem':d(
 ['Bir eğrinin teğet doğrusu tek değişkenli fonksiyonu yakından taklit eder. İki değişkende bunun karşılığı teğet düzlemdir: başlangıç yüksekliğine x ve y yönündeki doğrusal değişimler eklenir.','Aynı ifade L(x,y) adıyla yazıldığında lineerleştirme fonksiyonudur; z=L(x,y) teğet düzlemin denklemidir. Yaklaşımın gerekçesi fonksiyonun o noktada türevlenebilir olmasıdır.'],
 'Teğet düzlem denklemi, lineerleştirme veya yakın bir fonksiyon değerinin yaklaşık hesabı istendiğinde.',
 ['f(a,b): başlangıç yüksekliği.','x−a ve y−b: başlangıçtan uzaklaşmalar.','fₓ(a,b), fᵧ(a,b): bu uzaklaşmaların katsayıları olan yerel eğimler.'],
 'f=x²+xy için (1,2)’de lineerleştirmeyi bul ve f(1.01,2.02)’yi yaklaşık hesapla.',
 [p('Başlangıç değeri f(1,2)=3. Türevler fₓ=2x+y, fᵧ=x; noktada 4 ve 1.'),p('Düzlemi nokta merkezli yaz; bu biçim değişimleri doğrudan gösterir.',R`L(x,y)=3+4(x-1)+(y-2)`),p('dx=0.01,dy=0.02 koy. Tahmin 3.06; gerçek değer 3.0603’tür.',R`L(1.01,2.02)=3+4(0.01)+0.02=3.06`)],
 'Yaklaşık değeri hesaplarken yeni x,y’yi doğrudan eğimlerle çarpma. Başlangıçtan farklar olan x−a ve y−b kullanılmalı.'),
'Diferansiyel ve normal':d(
 ['Diferansiyel, küçük giriş değişimlerinin fonksiyon üzerindeki doğrusal etkisidir. df bir değişim miktarıdır; yeni değeri bulmak için başlangıçtaki f’ye eklenir. Gerçek değişim Δf ile df genellikle tam olarak eşit değildir.','Normal doğru ise yüzeye dik bir doğrudur. F=c seviye yüzeyinde gradyan yüzeye diktir. z=f(x,y) grafiği için F(x,y,z)=f(x,y)−z seçmek, normal vektörü (fₓ,fᵧ,−1) olarak verir.'],
 'Küçük değişim veya yaklaşık hata hesaplarında; yüzeye normal doğrunun denklemini bulurken.',
 ['Δf=f(a+dx,b+dy)−f(a,b): gerçek değişim.','df=fₓdx+fᵧdy: doğrusal yaklaşık değişim.','Normal doğru: yüzey üzerindeki nokta + t·normal vektör.'],
 'z=x²+y² yüzeyine P=(1,1,2) noktasında normal doğruyu bul.',
 [p('Yüzeyi üç değişkenli seviye denklemi olarak yaz: F=x²+y²−z=0.'),p('Üç kısmi türevden normal vektörü oluştur. P’de sıfır olmadığı için normal yönünü verir.',R`\nabla F=(2x,2y,-1),\qquad\nabla F(P)=(2,2,-1)`),p('Doğruyu P’den bu yönde geçen noktalar olarak yaz.',R`(x,y,z)=(1,1,2)+t(2,2,-1)`)],
 'z=f(x,y) yüzeyinin normalinde yalnız iki bileşenli (fₓ,fᵧ) kullanma. Uzaydaki yüzey için üç bileşenli normal gerekir.'),
'Kritik nokta neyi söyler?':d(
 ['Bir değişkende düzgün bir iç maksimum veya minimumda türev sıfır olur. İki değişkende, aynı noktada hem x hem y doğrultusundaki eğim sıfır olmalıdır. Bu koşul iki denklemi birlikte çözmemizi gerektirir.','Buna rağmen eğimlerin sıfır olduğu bir nokta tepeden veya çukurdan farklı olabilir. Eyer noktasında bir yönde yükselirken başka yönde alçalırız. Bu nedenle aday bulma ile sınıflandırma ayrı işlerdir.'],
 'Kısıtsız bir fonksiyonun iç bölgedeki ekstremumlarını araştırmanın ilk adımında.',
 ['Durgun nokta: gradyanın sıfır olduğu nokta.','Kritik nokta kavramı, türevin tanımsız olduğu uygun tanım kümesi noktalarını da içerebilir.','Sınır noktaları fₓ=fᵧ=0 koşuluna uymak zorunda değildir.'],
 'f=x²−y² için orijin neden minimum değildir?',
 [p('Türevler 2x ve −2y; ikisini sıfır yapan tek nokta (0,0). Orijin bir durgun noktadır.'),p('x ekseninde y=0 koy: f=x²≥0. Bu yönde orijinden uzaklaşınca yükseliriz.'),p('y ekseninde x=0 koy: f=−y²≤0. Bu yönde ise alçalırız.',R`f(t,0)=t^2>0,\qquad f(0,t)=-t^2<0\quad(t\ne0)`),p('Orijinin keyfî küçük çevresinde hem daha büyük hem daha küçük değerler var. Dolayısıyla maksimum veya minimum değil, eyer noktasıdır.')],
 'fₓ=fᵧ=0 bulunca “minimum” diye yazma. Bu koşul yalnız inceleyeceğin adayları verir.'),
'İkinci türev testi':d(
 ['İkinci türevler, kritik noktanın yakınında yüzeyin nasıl kıvrıldığını anlatır. D ayırt edicisi, iki değişkenin eğriliklerinin birlikte davranışını ölçer. Önce kritik nokta, sonra o noktadaki ikinci türevler hesaplanır.','D>0 olduğunda eğrilik iki ana yönde aynı türdedir; fₓₓ işareti çukur mu tepe mi olduğunu ayırır. D<0 olduğunda yönler karşıt davranır ve eyer oluşur. Bu test ikinci türevlerin çevrede sürekli olduğu koşullarda uygulanır.'],
 'Bulduğun düzgün iç kritik noktayı yerel minimum, maksimum veya eyer olarak sınıflandırırken.',
 ['D=fₓₓfᵧᵧ−(fₓᵧ)², kritik noktada hesaplanır.','D>0 ve fₓₓ>0: minimum; D>0 ve fₓₓ<0: maksimum.','D<0: eyer; D=0: test karar vermez.'],
 'f=x²+xy+y² için orijini sınıflandır.',
 [p('İlk türevler 2x+y ve x+2y. Sistemden y=−2x, ardından −3x=0; aday (0,0).'),p('İkinci türevler sabit: fₓₓ=2, fᵧᵧ=2, fₓᵧ=1.',R`D=2\cdot2-1^2=3`),p('D>0 ve fₓₓ>0 olduğundan orijin yerel minimumdur. Minimum noktadaki değer f(0,0)=0 olur.')],
 'D formülünde karma türevin karesini unutma. fₓᵧ negatif olsa da karesi pozitiftir.'),
'Mutlak en büyük ve en küçük değer':d(
 ['Yerel ekstremum yalnız yakın çevreyi karşılaştırır. Mutlak ekstremum, soruda izin verilen bütün noktalar arasında en büyük veya en küçük değerdir. Bir iç minimumun bulunması, maksimumun da içeride olduğunu göstermez.','Sürekli bir fonksiyon kapalı ve sınırlı bölgede uç değerlerine ulaşır. Bu durumda iç kritik noktaları, sınırın parçalarını ve varsa köşeleri araştırıp bütün aday değerleri karşılaştırırız.'],
 'Bir disk, dikdörtgen veya başka bir sınırlı bölge üzerinde mutlak maksimum–minimum istendiğinde.',
 ['“Kapalı” sınırın dâhil olduğunu; “sınırlı” bölgenin sonsuza uzanmadığını söyler.','Nokta ve fonksiyon değeri ayrı bilgiler: adayın koordinatını bulduktan sonra f’de yerine koy.'],
 'f=x²+y² için −1≤x≤1, −2≤y≤2 dikdörtgeninde mutlak uç değerleri bul.',
 [p('İç türevler 2x=0 ve 2y=0; orijinde f=0. Kareler toplamı negatif olamayacağı için bu bir mutlak minimumdur.'),p('Sınırdaki x=±1 kenarlarında f=1+y²≤5; y=±2 kenarlarında f=x²+4≤5.'),p('Üst sınır 5, dört köşede de elde edilir.',R`f(\pm1,\pm2)=1+4=5`),p('Sonuç: mutlak minimum 0, noktası (0,0); mutlak maksimum 5, noktaları dört köşedir.')],
 'Kapalı ve sınırlı olmayan bir kümede uç değerin mutlaka alındığını varsayma. Bir alt sınır olabilir ama o değeri veren nokta bulunmayabilir.'),
'Kısıt altında Lagrange çarpanı':d(
 ['Kısıtsız problemde her yönde hareket edebiliriz. g=c kısıtında ise yalnız bu eğri üzerinde kalabiliriz. Kısıt üzerindeki bir ekstremumda eğriye teğet yönde birinci dereceden değişim sıfır olmalıdır.','Düzenli noktada ∇g kısıta diktir. f’nin teğet yöndeki değişimi de sıfırsa ∇f aynı normal doğrultuda olur. Bu paralellik ∇f=λ∇g denklemini doğurur. λ yardımcı bir sayıdır; asıl aradığımız x,y ve f değerleridir.'],
 '“Şu koşul altında en büyük/en küçük” biçimindeki sorularda, kısıt gradyanı aday noktada sıfır değilken.',
 ['f: optimize edilen fonksiyon.','g=c: izin verilen noktaları belirleyen koşul.','Denklemler fₓ=λgₓ, fᵧ=λgᵧ ve g=c birlikte çözülür.'],
 'f=xy için x²+y²=1 çemberinde mutlak maksimum ve minimumu bul.',
 [p('Gradyanlar ∇f=(y,x), ∇g=(2x,2y). Çember üzerinde ∇g sıfır değildir.',R`y=2\lambda x,\qquad x=2\lambda y,\qquad x^2+y^2=1`),p('x=0 olsaydı ilk denklem y=0 verirdi; kısıt bozulurdu. Dolayısıyla x ve y sıfır değildir. İki denklemi birlikte kullanınca 4λ²=1 çıkar.'),p('λ=1/2 için y=x; λ=−1/2 için y=−x. Kısıttan x²=1/2 bulunur.'),p('Aynı işaretli adaylarda xy=1/2, zıt işaretli adaylarda xy=−1/2. Çember kompakt ve f sürekli; bütün adaylar karşılaştırıldı.',R`f_{\max}=\frac12,\qquad f_{\min}=-\frac12`)],
 'Denklem çözerken x veya y’ye kontrol etmeden bölme. Sıfır olasılığını önce incelemek geçerli adayları kaybetmeni önler.')
});
for(const module of window.MAT3_CONTENT.modules){
 for(const section of module.sections){
  if(!details[section.title])throw new Error('Ayrıntı eksik: '+section.title);
  section.deepDive=details[section.title];
 }
}
})();
