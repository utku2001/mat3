(() => {
'use strict';
const content = window.MAT3_CONTENT;
const R = String.raw;
const extrema = {
 id:'extrema',title:'Maksimum, minimum ve Lagrange',shortTitle:'Ekstremum',description:'Kritik noktaları bul, ikinci türevle sınıflandır ve kısıtlı en büyük–en küçük değerleri araştır.',duration:'2 saat',icon:'gradient',
 sections:[
  {title:'Kritik nokta neyi söyler?',body:'Yerel maksimum, yakın çevresine göre yüksek; yerel minimum, yakın çevresine göre düşük bir değerdir. Türevlenebilir bir fonksiyonun iç bölgede yerel ekstremumu varsa iki kısmi türevi de sıfırdır. Bu nedenle önce fₓ = 0 ve fᵧ = 0 denklemlerini birlikte çözeriz. Bu koşul aday bulur; tek başına maksimum veya minimum kanıtlamaz.',formula:'fₓ(a,b) = 0 ve fᵧ(a,b) = 0',formulaLatex:R`f_x(a,b)=0,\qquad f_y(a,b)=0`,tip:'Türevlerin tanımsız olduğu noktalar da kritik nokta olabilir. Sınır noktaları ayrıca araştırılır.'},
  {title:'İkinci türev testi',body:'Kritik noktayı bulduktan sonra, çevredeki eğriliği ikinci türevlerle inceleriz. İkinci türevlerin noktanın bir komşuluğunda sürekli olduğu varsayılır. D pozitifse fₓₓ’in işareti minimum veya maksimumu ayırır. D negatifse nokta eyer noktasıdır; bazı yönlerde artış, bazılarında azalış vardır.',formula:'D = fₓₓ fᵧᵧ − (fₓᵧ)²',formulaLatex:R`D=f_{xx}(a,b)f_{yy}(a,b)-\bigl(f_{xy}(a,b)\bigr)^2`,tip:'D = 0 çıkarsa test karar vermez. “Ekstremum yok” sonucu çıkarma; fonksiyonu başka bir yöntemle incele.'},
  {title:'Mutlak en büyük ve en küçük değer',body:'Yerel ekstremum yalnız yakın çevreyi karşılaştırır. Mutlak ekstremum, verilen bölgenin tamamındaki değerleri karşılaştırır. Fonksiyon kapalı ve sınırlı bir bölgede sürekli ise mutlak maksimum ve minimumuna ulaşır. İç kritik noktalar, sınır üzerindeki adaylar ve köşeler birlikte incelenmelidir.',formula:'İç bölge adayları + sınır adayları + köşeler → değerleri karşılaştır',tip:'Yalnızca iç kritik noktaları kontrol etmek, bölgenin sınırında bulunan en büyük değeri kaçırabilir.'},
  {title:'Kısıt altında Lagrange çarpanı',body:'g(x,y) = c koşulu yalnız bu eğri üzerindeki noktalara izin verir. Düzenli bir kısıt noktasında (∇g ≠ 0), kısıt üzerindeki ekstremumda ∇f ve ∇g paraleldir. Bunu ∇f = λ∇g ile ifade ederiz. Denklem sistemine kısıtın kendisini de ekler, çıkan adaylarda f değerlerini karşılaştırırız.',formula:'∇f = λ∇g ve g = c',formulaLatex:R`\nabla f=\lambda\nabla g,\qquad g(x,y)=c`,tip:'∇g = 0 olan noktaları bu denklemle elemiş olabilirsin; ayrıca kontrol et. Açık kısıtlarda uç değerlerin varlığı da ayrıca araştırılır.'}
 ],
 examples:[
  {title:'Kritik noktadan minimuma',question:'f(x,y) = x² + 2y² − 4x + 8y fonksiyonunun kritik noktasını ve türünü bul.',steps:['Önce kısmi türevleri al: fₓ = 2x−4, fᵧ = 4y+8.','İkisini de sıfıra eşitle: x = 2 ve y = −2.','İkinci türevler fₓₓ = 2, fᵧᵧ = 4, fₓᵧ = 0; D = 8.','D > 0 ve fₓₓ > 0 olduğundan nokta yerel minimumdur.','f(2,−2) = −12. Tam kare biçimi f = (x−2)²+2(y+2)²−12 olduğu için aynı zamanda mutlak minimumdur.'],answer:'(2,−2) noktasında mutlak minimum; minimum değer −12'},
  {title:'Çember üzerinde en büyük ve en küçük',question:'f(x,y) = x+y fonksiyonunun x²+y² = 2 kısıtı üzerindeki mutlak ekstremumlarını bul.',steps:['Kısıt kapalı ve sınırlı çemberdir; f sürekli olduğundan iki uç değere de ulaşır.','∇f = (1,1), ∇g = (2x,2y). Çemberde ∇g sıfır değildir.','1 = 2λx ve 1 = 2λy; λ sıfır olamayacağı için x = y.','Kısıtta yerine koy: 2x² = 2; adaylar (1,1) ve (−1,−1).','f(1,1) = 2, f(−1,−1) = −2. Bütün düzenli adaylar karşılaştırıldı.'],answer:'Mutlak maksimum 2: (1,1); mutlak minimum −2: (−1,−1)'}
 ],
 questions:[
  {id:'extrema-1',question:'f(x,y) = x²+y²−2x+4y fonksiyonunun kritik noktası hangisidir?',options:['(−1,2)','(1,−2)','(2,−4)','(0,0)'],correctIndex:1,explanation:'fₓ = 2x−2 = 0 ile x = 1; fᵧ = 2y+4 = 0 ile y = −2. İki koşul aynı anda sağlanmalıdır.'},
  {id:'extrema-2',question:'Bir kritik noktada D < 0 ise ikinci türev testi ne söyler?',options:['Yerel minimum','Yerel maksimum','Eyer noktası','Mutlak minimum'],correctIndex:2,explanation:'D negatif olduğunda yüzey farklı yönlerde farklı biçimde değişir; nokta eyerdir. D = 0 durumunda ise test sonuç vermez.'},
  {id:'extrema-3',question:'f(x,y) = x²+y² için x²+y² ≤ 4 kapalı diski üzerindeki mutlak maksimum değer kaçtır?',options:['0','2','4','8'],correctIndex:2,explanation:'İç kritik nokta orijinde değer 0’dır. Sınır çemberinde x²+y² = 4 olduğundan f = 4. Bütün disk için 0 ≤ f ≤ 4.'},
  {id:'extrema-4',question:'f = x+y ve x²+y² = 2 için Lagrange sistemine hangi denklem mutlaka eklenmelidir?',options:['x+y = 0','x²+y² = 2','λ = 0','x = 0'],correctIndex:1,explanation:'∇f = λ∇g yalnız paralellik koşuludur. Adayların izin verilen eğri üzerinde kalması için kısıt denklemi x²+y² = 2 de çözülmelidir.'}
 ],checklist:['Kritik noktayı bulmak ile sınıflandırmayı ayırıyorum.','D = 0 olduğunda testin sonuç vermediğini biliyorum.','Mutlak ekstremumda iç bölgeyi, sınırı ve köşeleri kontrol ediyorum.','Lagrange sistemine kısıt denklemini de ekliyorum.']
};
if (!content.modules.some(m => m.id==='extrema')) content.modules.push(extrema);
const step = (title,body,latex) => ({title,body,...(latex?{latex}: {})});
const guide = (goal,steps,question,answer,latex) => ({goal,steps,check:{question,answer,...(latex?{latex}: {})}});
const guides = {
 'Kutupsal nokta ve negatif yarıçap':guide('Bir (r, θ) çiftini gördüğünde noktanın nerede olduğunu zihninde kur.',[
  step('Önce yönü seç','θ = π/3, pozitif x ekseninden saat yönünün tersine 60° dönmek demektir. Henüz uzaklığı kullanmadan bu ışını düşün.'),
  step('Sonra uzaklığı yerleştir','r = 2 ise seçtiğin ışında 2 birim ilerlersin. r = −2 ise aynı ışının ters yönünde 2 birim ilerlersin. Eksi işareti uzaklığı negatif yapmaz; yönü tersine çevirir.'),
  step('İki gösterimi karşılaştır','Açıya π eklemek ışını ters döndürür. r’nin işaretini de değiştirirsen aynı noktada kalırsın.',R`(-2,\pi/3)=(2,4\pi/3)`)
 ],'(−3, 0) noktası x ekseninin hangi tarafındadır?','Sol tarafındadır. θ = 0 sağ yönü seçer; r negatif olduğundan tersine 3 birim gideriz. Kartezyen nokta (−3,0)’dır.'),
 'Çemberleri ve doğruları tanı':guide('Kutupsal denklemi bildiğin bir Kartezyen şekle dönüştür.',[
  step('Tanıdık parçaları ara','r cos θ yerine x, r sin θ yerine y, r² yerine x²+y² yazabiliriz. Dönüşümün amacı denklemi bu parçalara benzetmektir.'),
  step('Gerekirse r ile çarp','r = 4 cos θ denkleminde her iki tarafı r ile çarp. Böylece solda r², sağda 4r cos θ oluşur.',R`r^2=4r\cos\theta\;\Rightarrow\;x^2+y^2=4x`),
  step('Tam kareye tamamla','x²−4x ifadesini (x−2)²−4 olarak yaz. Çember denklemi merkezini ve yarıçapını açıkça gösterir.',R`(x-2)^2+y^2=4`)
 ],'r = 6 sin θ çemberinin merkezi ve yarıçapı nedir?','x²+y² = 6y ve x²+(y−3)² = 9. Merkez (0,3), yarıçap 3’tür.'),
 'Grafiği beş adımda çiz':guide('Çizimi tahmin etmek yerine hesapladığın noktalarla oluştur.',[
  step('Birkaç kolay açı seç','İlk denemede 0, π/2, π, 3π/2 ve 2π kullan. r = 1+cos θ için bu açılardaki yarıçaplar sırasıyla 2, 1, 0, 1, 2 olur.'),
  step('Her noktayı gerçekten yerleştir','θ = π/2 ve r = 1 noktası (0,1)’dir. θ = π ve r = 0 ise orijindesin; sola birim uzaklıkta değilsin.'),
  step('Açı sırasını takip et','Noktaları açı arttıkça izleyerek birleştir. Gerektiğinde ara açılar ekle. Negatif r çıkan bir aralığı atlama; o parça karşı tarafta çizilir.')
 ],'r = 1+cos θ için θ = π’de neden sivri uç orijindedir?','cos π = −1 olduğundan r = 0 çıkar. Uzaklık sıfır olduğu için açı ne olursa olsun nokta orijindir.'),
 'Simetriyi dönüşümle kontrol et':guide('Grafiğin bir parçasını çizip geri kalanını ne zaman yansıtabileceğini anla.',[
  step('Bir noktanın aynasını düşün','(r, θ) noktasını x ekseninden yansıtınca açı −θ olur. Denklemin bu yeni noktayı da kabul etmesi gerekir.'),
  step('Fonksiyonda yerine koy','r = 1−cos θ için θ yerine −θ yaz. Kosinüs çift olduğundan ifade değişmez; x ekseni simetrisi gösterilmiş olur.',R`1-\cos(-\theta)=1-\cos\theta`),
  step('Simetriyi iş azaltmak için kullan','Üst yarıyı doğru çizdiysen alt yarıyı yansıtabilirsin. Ancak bir testin sağlanmaması tek başına simetri yok demek değildir; kutupsal noktanın farklı gösterimleri vardır.')
 ],'r = 1+sin θ için f(π−θ) = f(θ) hangi ekseni gösterir?','y eksenini. Çünkü sin(π−θ) = sin θ; y eksenine göre yansıtılan noktalar da aynı eğridedir.'),
 'Kardiyoid: şekli değerlerle kur':guide('Kardiyoidin hangi yöne açıldığını ezbersiz bul.',[
  step('En büyük yarıçapı bul','r = 1−cos θ için kosinüs en küçük −1 olduğunda r en büyük 2 olur. Bu, θ = π yönüdür; en uzak nokta soldadır.'),
  step('Kutup geçişini bul','r = 0 çöz: cos θ = 1, yani θ = 0 ve 2π. Sivri uç orijindedir. θ = π/2 ve 3π/2 noktaları sırasıyla (0,1) ve (0,−1)’dir.'),
  step('Noktaları simetriyle birleştir','Üst yarıda orijinden başla, (0,1) çevresinden (−2,0)’a git. Alt yarıyı x eksenine göre yansıt. Böylece geniş kısmın neden solda olduğu görünür.')
 ],'r = 1+cos θ için en uzak nokta hangi yöndedir?','θ = 0 yönünde, yani sağdadır. r = 2 olduğunda Kartezyen nokta (2,0) olur.'),
 'Gül eğrileri ve negatif r':guide('Bir yaprağın nasıl oluştuğunu gör; sonra yaprak sayısını kontrol et.',[
  step('Sıfırdan başla','r = 2 cos(2θ) için r = 0 olduğunda cos(2θ) = 0. İlk iki sıfır θ = −π/4 ve π/4’tür.'),
  step('Aradaki yaprağı izle','Bu iki açı arasında r pozitiftir; θ = 0’da r = 2 olur. Nokta orijinden çıkar, sağda en uzağa gider ve orijine döner. Bu bir yapraktır.'),
  step('Negatif yarıçapları da say','Sonraki aralıklarda r negatif olabilir; karşı ışına yerleşen noktalar diğer yaprakları oluşturur. n çiftse 2n, n tekse n yaprak vardır; n pozitif tam sayıdır.')
 ],'r = 2 cos(2θ) eğrisinde θ = π/2 için nokta nerededir?','r = −2’dir. Açı yukarı yönü seçer; negatif yarıçap tersine götürür. Nokta (0,−2)’dir.'),
 'Limason ve iç döngü':guide('Negatif yarıçapın küçük bir döngü çizmesini açı aralığıyla ilişkilendir.',[
  step('Döngünün uçlarını bul','Bir döngü kutuptan çıkıp tekrar kutba döner. Bu yüzden önce r = 0 çözülür. r = 1+2 cos θ için çözümler 2π/3 ve 4π/3’tür.'),
  step('Arada bir açı dene','θ = π seçilirse r = −1 olur. (−1, π) noktası sağda (1,0)’a yerleşir; iç döngünün sağda oluşması negatif r yüzündendir.'),
  step('Aralığı ayrı ele al','İki sıfır arasındaki parça küçük döngüdür. İç döngü alanı sorulursa yalnız bu aralığı bir kez tarayan integral kurulur; tüm eğri için seçilen aralıkla karıştırılmaz.')
 ],'İç döngünün sınır açılarını bulmak için neden r = 0 çözüyoruz?','Döngü orijinde başlayıp orijinde biter. Orijinin kutupsal uzaklığı sıfır olduğu için iki kutup geçişini arıyoruz.'),
 'Kutupsal eğride teğetin eğimi':guide('Doğrudan dr/dθ yerine neden iki Kartezyen türevin oranını aldığını anla.',[
  step('İstenen eğimi ayırt et','dr/dθ, açıyı değiştirirken yarıçapın değişimini söyler. Doğrunun eğimi ise y’nin x’e göre değişimidir; aynı nicelik değildir.'),
  step('x ve y’yi ayrı türevle','x = r cos θ ve y = r sin θ çarpım biçimindedir; r de θ’ya bağlıdır. Bu yüzden her ikisinde çarpım kuralı kullanılır.'),
  step('Noktayı ve eğimi birleştir','Önce verilen açıda r ve r′ bul. Türevlerin oranı eğimi verir; r cos θ ve r sin θ de teğetin geçtiği noktayı verir. Son olarak nokta–eğim denklemini yaz.',R`y-y_0=m(x-x_0)`)
 ],'dx/dθ = 0 ve dy/dθ = 3 ise teğet yatay mı düşey mi?','Düşeydir. x o anda değişmezken y değişir. Eğimi sonlu bir sayı gibi hesaplamak yerine x = x₀ yazılır.'),
 'Alanı kur':guide('Formüldeki yarım katsayısını, kareyi ve sınırları ayrı ayrı anlamlandır.',[
  step('İnce bir daire dilimi düşün','Yarıçapı r, küçük açısı dθ olan dilimin alanı yaklaşık r²dθ/2’dir. İntegral bu küçük alanları toplar; 1/2 ve r² buradan gelir.'),
  step('Taranan bölgeyi seç','r = 3 çemberinde θ’yı 0’dan π/2’ye kadar değiştirirsen yalnız sağ üst çeyreği tararsın. Tüm çember için 0’dan 2π’ye gitmen gerekir.'),
  step('Sınırları ve integrali kontrol et','İki eğri varsa aynı ışın üzerindeki dış yarıçapın karesinden iç yarıçapın karesini çıkar. İntegrali hesaplamadan önce çizimin istenen bölgeyi yalnız bir kez kapsadığından emin ol.')
 ],'r = 2 için 0 ≤ θ ≤ π/2 bölgesinin alanı nedir?','Çeyrek çemberdir. A = (1/2)·4·(π/2) = π. Geometrik olarak tam alan 4π’nin dörtte biridir.'),
 'Eğri uzunluğu':guide('Alan ile yol uzunluğunu birbirinden ayır.',[
  step('Neyi ölçtüğünü seç','Alan eğrinin içini, uzunluk ise eğrinin üzerinden gidilen yolu ölçer. Alanın birimi birim², uzunluğun birimi birimdir.'),
  step('Yarıçapın değişimini hesapla','Uzunluk formülünde hem r hem r′ bulunur. r sabitse r′ = 0 olur ve karekök yalnız |r| kalır; bu, çember yayının bildiğin uzunluğuna döner.'),
  step('Karekökü dikkatle sadeleştir','r²+(r′)² ifadesini önce tamamen topla. Karekökte bir kare oluşursa √(u²) = |u| kullan. Mutlak değeri kaldırmadan önce aralıktaki işareti incele.')
 ],'r = 3, 0 ≤ θ ≤ π için uzunluk neden 9π değildir?','Uzunlukta r² değil √(r²) = 3 kalır. L = 3π; 9π ise farklı bir alan hesabında ortaya çıkabilir.'),
 'İşlemin anlamını seç':guide('Vektör işlemine başlamadan sonucunun sayı mı vektör mü olacağını bil.',[
  step('Vektörü bileşenlerle oku','u = (3,4) demek yatayda 3, düşeyde 4 birimlik hareket demektir. Uzunluk Pisagor ile 5 bulunur; bileşenlerin toplamı 7 değildir.'),
  step('İç çarpımda eşleşenleri çarp','u = (1,2), v = (3,−1) için 1·3 + 2·(−1) = 1 elde edilir. Sonuç bir sayıdır. İç çarpım sıfırsa sıfır olmayan vektörler diktir.'),
  step('Birim vektörde yönü koru','(3,4)’ü uzunluğu 5’e bölünce (3/5,4/5) olur. İki bileşeni aynı pozitif sayıya bölmek yönü korur ve uzunluğu 1 yapar.')
 ],'(6,8) vektörünün birim yönü nedir?','Uzunluğu 10’dur. Her bileşeni 10’a böl: (3/5,4/5).'),
 'Doğru: bir nokta ve bir doğrultu':guide('Doğru denklemini “başladığım nokta + hareket” olarak kur.',[
  step('Bir başlangıç noktası seç','A = (1,0,2) biliniyorsa bu, t = 0 anında doğru üzerinde bulunacağın yerdir. Denklemdeki sabit kısım A olur.'),
  step('Bir adımın yönünü belirle','v = (2,−1,0) boyunca t = 1 için iki birim sağa, bir birim y yönünde eksiye gidersin; z değişmez. t farklı gerçek sayılar aldığında bütün doğru taranır.'),
  step('İkinci noktayı kontrol et','İki nokta verilmişse doğrultu B−A’dır. Kurduğun denklem t = 0’da A’yı, t = 1’de B’yi üretmeli. Bu kontrol çıkarma hatasını hemen gösterir.')
 ],'v = (2,−1,0) doğrultusunda hangi koordinat sabit kalır?','z koordinatı. Çünkü z’ye eklenen hareket 0·t’dir.'),
 'Düzlem: bir nokta ve bir normal':guide('Düzlemi yönüyle değil, ona dik bir vektörle tarif et.',[
  step('Normalin anlamını düşün','Masaya dik duran bir kalem gibi, normal vektör düzleme diktir. Normal ile düzlem içindeki her hareketin iç çarpımı sıfırdır.'),
  step('Noktadan genel noktaya hareket yaz','Bilinen P = (x₀,y₀,z₀) noktasından bilinmeyen (x,y,z)’ye hareket (x−x₀,y−y₀,z−z₀)’dır. Bunun normalle iç çarpımını sıfıra eşitle.'),
  step('Yerine koyarak kontrol et','Elde ettiğin düzlem denkleminde P’yi yerine yazınca 0 çıkmalı. Ayrıca x,y,z katsayıları normal vektörün bileşenleriyle orantılı olmalı.')
 ],'x+2y−3z = 5 düzleminin normal vektörü nedir?','(1,2,−3). Sabit 5, normalin bir bileşeni değildir; düzlemin konumunu belirler.'),
 'Vektör değerli fonksiyonlar':guide('Bir hareketin her koordinatını ayrı bir fonksiyon gibi işle.',[
  step('Her bileşeni ayrı oku','r(t) = (t²,3t,1) için t değişirken x = t² ve y = 3t değişir; z daima 1’dir. Hareket z = 1 düzleminde kalır.'),
  step('Türevi bileşen bileşen al','x’in türevi 2t, y’nin türevi 3, sabit z’nin türevi 0’dır. Hız vektörü r′(t) = (2t,3,0) olur.'),
  step('Hız ile sürati ayır','Hız yön ve büyüklük içerir. Sürat, bu vektörün uzunluğudur: t = 1 için √(2²+3²) = √13. Sürat negatif olamaz.')
 ],'r(t) = (t,2,0) için hız vektörü nedir?','(1,0,0). Sabit bileşenlerin türevi sıfırdır; sürat de 1’dir.'),
 'Önce fonksiyonun tanımlı olduğu yer':guide('Hesap yapmadan hangi (x,y) çiftlerinin kullanılabildiğini bul.',[
  step('İşlemlerin koşullarını yaz','Karekökün içi ≥ 0; logaritmanın içi > 0; payda ≠ 0 olmalı. Her koşulu ayrı bir satırda yazmak karışıklığı azaltır.'),
  step('Koşulları birlikte uygula','1/√(4−x²−y²) için karekök içi negatif olamaz; ayrıca kök paydada olduğundan sıfır da olamaz. İki koşul birleşince 4−x²−y² > 0 olur.'),
  step('Bölgeyi çiz','x²+y² < 4, merkezi orijin ve yarıçapı 2 olan diskin içidir. Eşitsizlik kesin olduğu için çember çizgisinin kendisi tanım kümesine girmez.')
 ],'√(4−x²−y²) ifadesinde sınır çemberi dâhil midir?','Evet. Burada kök paydada değildir; kökün içinin 0 olması serbesttir. Bu yüzden x²+y² ≤ 4.'),
 'Her yoldan aynı sonuç':guide('İki değişkenli limitte neden tek bir yaklaşma yolu yetmediğini gör.',[
  step('Noktaya yaklaşmayı düşün','(0,0)’a x ekseninden, y = x doğrusundan veya bir parabolden gelebilirsin. Limit, bu yaklaşımların hepsinde aynı değeri istemektedir.'),
  step('İki kolay yol dene','xy/(x²+y²) için y = 0 yazınca sonuç 0’dır. y = x yazınca x ≠ 0 için x²/(2x²) = 1/2 bulunur.'),
  step('Mantıksal sonucu ayır','Farklı iki sonuç, bütün yolların aynı olması şartını bozar; limit yoktur. Aynı çıkan iki sonuç ise yalnız bu iki yolu doğrular, diğer yolları kanıtlamaz.')
 ],'x ve y eksenlerinde aynı sonucu bulduysan limitin varlığını kanıtlamış olur musun?','Hayır. Başka doğru veya eğrisel yollarda farklı sonuç çıkabilir. Varlık için tüm yaklaşımları kapsayan bir gerekçe gerekir.'),
 'Varlığı nasıl gösterirsin?':guide('Birkaç yolu denemek yerine bütün yolları kontrol eden bir sınır kur.',[
  step('Mutlak değere bak','Hedef limit 0 ise |f|’nin küçülmesini göstermek yeterlidir. Böylece pozitif ve negatif değerleri aynı hesapta ele alırız.'),
  step('Daha basit bir üst sınır bul','x²/(x²+y²) ≤ 1 olduğu için |x²y/(x²+y²)| ≤ |y|. Karmaşık kesri, daha kolay bir ifade ile yukarıdan sınırladık.'),
  step('Sınırın sıfıra gittiğini söyle','(x,y) → (0,0) iken |y| → 0. Fonksiyonun mutlak değeri 0 ile |y| arasında kaldığı için onun da limiti 0’dır; bu bütün yollar için geçerlidir.')
 ],'|f(x,y)| ≤ 3√(x²+y²) ise orijinde f’nin limiti nedir?','0. Sağ taraf orijine yaklaşırken 0 olur ve |f| negatif olamaz; sıkıştırma uygulanır.'),
 'Sürekliliğin üç şartı':guide('Limit hesabını noktaya verilen değerle birleştir.',[
  step('Noktadaki değeri bul','Parçalı tanımda (0,0) için ayrıca bir sayı atanmış olabilir. Bu sayı fonksiyonun o noktadaki değeridir; çevredeki değerlerin limitiyle aynı olmak zorunda değildir.'),
  step('Çevreden gelen limiti hesapla','Önce (0,0) dışındaki formülden limit bulunur. Noktaya hangi sayının atandığı, çevreden yaklaşma limitini değiştirmez.'),
  step('Karşılaştır','Limit 0 ise süreklilik için f(0,0) da 0 olmalıdır. Nokta değeri 2 seçilmişse limit yine 0’dır ama fonksiyon orijinde sürekli değildir.')
 ],'Limit 5, noktadaki değer 3 ise fonksiyon o noktada sürekli midir?','Hayır. Süreklilik için nokta değeri ile limitin aynı olması gerekir.'),
 'Bir değişken hareket eder':guide('Kısmi türevde neyin değişip neyin sabit kaldığını açıkça seç.',[
  step('Türev değişkenini işaretle','fₓ isteniyorsa yalnız x’i değiştiriyoruz. y bir sayı gibi sabit kalır. fᵧ isteniyorsa bunun tersi yapılır.'),
  step('Bir sayıyla düşün','f = x²y için y = 3 sabitlenirse 3x² elde edilir; x’e göre türevi 6x olur. Genel durumda bu sonuç 2xy’dir.'),
  step('Sabit terimi unutma','f = x²y + sin y için x’e göre türevde sin y sabittir ve türevi 0’dır. Önce türevi al, sonra soruda istenen noktayı yerine yaz.')
 ],'f = x²y + y³ için fₓ nedir?','2xy. y³, x’e göre sabit olduğu için türevi sıfırdır.'),
 'İkinci ve karma türev':guide('Alt indisleri, peş peşe yapılacak türev talimatları gibi oku.',[
  step('İlk türevi ayrı satıra yaz','f = x²y³ için fₓ = 2xy³. İkinci türeve geçmeden bu ara sonucu yazmak, hangi ifadeyi türevlediğini netleştirir.'),
  step('İkinci değişkeni uygula','Burada fₓᵧ, önce x sonra y türevidir. 2xy³’ün y’ye göre türevi 6xy² olur. fₓₓ istensetse yine x’e göre türev alınır ve 2y³ bulunurdu.'),
  step('Karma türevleri koşulla karşılaştır','Yeterli süreklilik koşullarında fₓᵧ ile fᵧₓ aynıdır. Kontrol için ters sırayla hesaplayabilirsin; bu eşitliği her fonksiyonda koşulsuz varsayma.')
 ],'f = x³y için önce x, sonra y türevi nedir?','Önce fₓ = 3x²y, sonra fₓᵧ = 3x².'),
 'Zincir kuralı: yolları topla':guide('t’nin sonucu hangi değişkenler üzerinden etkilediğini takip et.',[
  step('Bağımlılıkları çiz','z = f(x,y), x = x(t), y = y(t) ise t’den z’ye iki yol vardır: t → x → z ve t → y → z. İki etkiyi de hesaba katmalıyız.'),
  step('Her yol boyunca türevleri çarp','x yolu için fₓ ile x′(t), y yolu için fᵧ ile y′(t) çarpılır. Sonra bu iki katkı toplanır.',R`\frac{dz}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}`),
  step('Noktayı en son yerleştir','t = 1 isteniyorsa önce o andaki x ve y’yi bul. fₓ ve fᵧ değerlerini de bu x,y noktasında hesapla; yalnız x′ ve y′ içinde t’yi değiştirmek yetmez.')
 ],'z = x+y, x = t², y = 3t ise dz/dt nedir?','2t+3. İstersen doğrudan z = t²+3t yazıp türev alarak kontrol edebilirsin.'),
 'Kapalı fonksiyonda türev':guide('z açıkça yalnız bırakılmamış olsa da türev alabil.',[
  step('Bağımlı değişkeni seç','x²+y²+z² = 14 içinde z = z(x,y) düşünülür. x’e göre türev alırken y sabit, z ise değişkendir.'),
  step('Zincir kuralını uygula','x²’nin türevi 2x, y²’nin türevi 0, z²’nin türevi 2z·zₓ olur. Sağ taraf sabit olduğundan türevi 0’dır.',R`2x+2z\,z_x=0`),
  step('Aranan türevi yalnız bırak','2z·zₓ = −2x, dolayısıyla zₓ = −x/z. Bu bölme z ≠ 0 iken geçerlidir. Genel F_z ≠ 0 koşulu da aynı nedenle önemlidir.')
 ],'(1,2,3) noktasında zₓ neden −1/3 olur?','Formülde x = 1, z = 3 yazılır. y sabit tutulmuştur; bu türevde y’nin değeri ayrıca bir terim oluşturmaz.'),
 'Gradyan bir vektördür':guide('Kısmi türevleri yön bilgisi taşıyan tek bir vektörde topla.',[
  step('Her koordinat yönündeki değişimi bul','f = x²+y² için fₓ = 2x ve fᵧ = 2y. Bunlar x ve y yönündeki değişim hızlarıdır.'),
  step('Bileşenleri sırayla yaz','Gradyan (fₓ,fᵧ) biçimindedir. (1,2) noktasında ∇f = (2,4). Bu bir vektördür; tek bir sayıyla karıştırma.'),
  step('Yön ile büyüklüğü ayır','Fonksiyon türevlenebilir ve gradyan sıfır değilse en hızlı artış gradyan yönündedir. En büyük birim yönlü türev ise gradyanın uzunluğudur; örnekte √20.')
 ],'∇f = (3,4) ise en büyük yönlü türev kaçtır?','5. Yön vektörü (3,4), en büyük değişim hızı ise onun normu √(9+16) = 5’tir.'),
 'Yönlü türev için birim yön':guide('Verilen yönü önce standart uzunluğa getir.',[
  step('Yön vektörünün boyunu bul','v = (3,4) vektörünün uzunluğu 5’tir. Bu vektör 5 birimlik bir adımı anlatır; yönlü türevde birim mesafedeki değişimi istiyoruz.'),
  step('Birim vektöre dönüştür','Her bileşeni 5’e böl: u = (3/5,4/5). Yön aynı kalır, uzunluk 1 olur.'),
  step('Gradyanla iç çarpım yap','∇f = (2,−4) ise Dᵤf = 2·(3/5)−4·(4/5) = −2. Eksi sonuç seçtiğin yönde fonksiyonun azaldığını gösterir.')
 ],'v = (0,−2) için kullanılacak birim yön nedir?','(0,−1). Uzunluk 2’ye bölünür; (0,−2) ile doğrudan hesap yapmak sonucu iki kat büyütür.'),
 'Yüzeye yerel bir düzlem':guide('Teğet düzlemi başlangıç yüksekliği ve iki eğimle kur.',[
  step('Yüzey üzerindeki noktayı tamamla','(a,b) verilince yüksekliği f(a,b) hesapla. Düzlem (a,b,f(a,b)) noktasından geçmelidir; z koordinatını atlama.'),
  step('İki eğimi hesapla','fₓ(a,b), x değişiminin; fᵧ(a,b), y değişiminin katkısını verir. Noktadan küçük uzaklaşmaları x−a ve y−b olarak yaz.'),
  step('Katkıları yüksekliğe ekle','Başlangıç değerine iki doğrusal değişimi ekle. Uzak noktalar için bu yaklaşımın iyi olacağı garanti değildir; yerel, yani yakın çevre içindir.',R`z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)`)
 ],'f = x²+y² için (1,1)’de başlangıç yüksekliği kaçtır?','2. Düzlem z = 2+2(x−1)+2(y−1) biçiminde başlar.'),
 'Diferansiyel ve normal':guide('Yaklaşık değişim ile yüzeye dik doğruyu ayırt et.',[
  step('Küçük değişimleri tanımla','dx, x’in; dy, y’nin küçük değişimidir. Örneğin 1’den 1.02’ye gitmek dx = 0.02 demektir. Diferansiyel bu küçük değişimlerin doğrusal etkisini toplar.'),
  step('Yaklaşık değer elde et','df = fₓdx + fᵧdy yaklaşık yükseklik değişimidir. Yeni fonksiyon değerini bulmak için bunu eski f(a,b) değerine eklemelisin.'),
  step('Normal için gradyan kullan','F(x,y,z) = c seviye yüzeyinde ∇F sıfır değilse yüzeye diktir. Normal doğru, yüzeydeki P noktasından bu gradyan doğrultusunda ilerler.')
 ],'f(a,b) = 10 ve df = 0.3 ise yeni değer yaklaşık kaçtır?','10.3. df fonksiyonun kendisi değil, yaklaşık değişimidir.'),
 'Kritik nokta neyi söyler?':guide('Ekstremum ararken ilk adımın neden iki denklem olduğunu gör.',[
  step('Yataylaşmayı iki yönde düşün','İç bölgede türevlenebilir bir yerel maksimum veya minimumda hem x yönündeki hem y yönündeki anlık değişim sıfır olmalıdır.'),
  step('Denklemleri birlikte çöz','f = x²+y²−2x için fₓ = 2x−2, fᵧ = 2y. Birincisi x = 1, ikincisi y = 0 verir. Aday nokta (1,0)’dır.'),
  step('Aday ile sonucu ayır','Her iki türevin sıfır olması yalnız durgunluk gösterir. f = x²−y² için orijin de kritiktir ama maksimum veya minimum değil, eyer noktasıdır.')
 ],'fₓ = 0 denklemini çözmek tek başına yeterli midir?','Hayır. İç bölgede türevlenebilir ekstremum adayı için fᵧ = 0 da aynı noktada sağlanmalıdır.'),
 'İkinci türev testi':guide('Kritik noktanın çevresindeki biçimi sistemli biçimde sınıflandır.',[
  step('İkinci türevleri hesapla','Önce fₓₓ, fᵧᵧ ve fₓᵧ bul. Ardından bu ifadeleri kritik noktada değerlendir; D noktanın sayısal değerleriyle hesaplanır.'),
  step('Önce D’nin işaretine bak','D < 0 ise eyer; D > 0 ise fₓₓ > 0 durumunda minimum, fₓₓ < 0 durumunda maksimum vardır. Bu sonuçlar gerekli süreklilik varsayımları altında yereldir.'),
  step('Sıfır sonucunu zorlamadan bırak','D = 0 ise bu test kararsızdır. Örneğin x⁴+y⁴ orijinde minimumdur ama testte D = 0 çıkar; başka gerekçe gerekir.')
 ],'D = 5 ve fₓₓ = −2 ise kritik nokta hangi türdür?','Yerel maksimum. D pozitif olduğu için ikinci aşamada fₓₓ’in negatif işaretini kullanırız.'),
 'Mutlak en büyük ve en küçük değer':guide('Bölgenin tamamında karşılaştırma yapmayı unutma.',[
  step('Bölgenin koşulunu oku','Kapalı disk gibi kapalı ve sınırlı bir bölgede sürekli fonksiyon uç değerlerine ulaşır. Böylece adayları aradıktan sonra değer karşılaştırması yapabiliriz.'),
  step('Sınırı ayrı bir problem olarak çöz','f = x²+y², x²+y² ≤ 4 diskinde içeride kritik nokta (0,0) verir. Ama sınırda f = 4’tür; iç hesap tek başına maksimumu bulamaz.'),
  step('Bütün aday değerlerini karşılaştır','İç adaylar, sınır adayları ve varsa köşelerde f’yi hesapla. En küçük sayıyı veren nokta mutlak minimum, en büyük sayıyı veren mutlak maksimumdur.')
 ],'Kare bölgesinde yalnız dört köşeyi kontrol etmek her zaman yeterli midir?','Hayır. İç kritik noktalar ve kenarların içindeki adaylar da daha küçük veya daha büyük değer verebilir.'),
 'Kısıt altında Lagrange çarpanı':guide('İzin verilen noktaları kısıt denklemiyle birlikte takip et.',[
  step('İki fonksiyonun görevini ayır','f en büyük veya en küçük yapmak istediğin değerdir. g = c ise üzerinde hareket edebildiğin eğridir; f ile g’yi birbirine karıştırma.'),
  step('Paralellik denklemlerini kur','Düzenli kısıt noktasında ∇f = λ∇g yaz. İki değişkende bu, fₓ = λgₓ ve fᵧ = λgᵧ olmak üzere iki denklemdir.'),
  step('Kısıtı ekle ve adayları karşılaştır','Üçüncü denklem g = c’dir. Çözümlerden çıkan noktalarda f değerlerini hesapla. ∇g = 0 noktalarını ve kısıtın uçlarını ayrıca araştır; yöntem bunları kendiliğinden kapsamaz.')
 ],'Lagrange yönteminde neden g = c denklemini de yazıyoruz?','Gradyanların paralel olması adayın izin verilen eğri üzerinde olduğunu garanti etmez. Kısıt denklemi bu üyeliği sağlar.')
};
const intros = {
 polar:{prerequisites:['Özel açılarda sinüs ve kosinüs','Tek değişkenli türev ve belirli integral'],symbols:[{symbol:'r',meaning:'Yönlü yarıçap; noktanın uzaklığı |r|.'},{symbol:'θ',meaning:'Radyan cinsinden açı.'},{symbol:'r′',meaning:'Yarıçapın θ’ya göre türevi.'}],advice:'Önce bir noktayı yerleştirmeyi çalış. Sonra grafik, teğet, alan ve uzunluğa sırayla geç. Her bölümün küçük kontrolünü çözmeden sonraki formüle geçmek zorunda değilsin.'},
 vectors:{prerequisites:['Koordinat sistemi','Pisagor ve temel türev'],symbols:[{symbol:'v',meaning:'Yön ve uzunluk taşıyan vektör.'},{symbol:'‖v‖',meaning:'Vektörün uzunluğu; bir sayıdır.'},{symbol:'n',meaning:'Düzleme dik normal vektör.'}],advice:'Her soruda önce verilen vektörün görevini söyle: hareket yönü mü, düzleme dik normal mi? Denklem kurmadan bu ayrımı yapmak sonraki işlemleri kolaylaştırır.'},
 limits:{prerequisites:['Tek değişkenli limit','Eşitsizlikler ve mutlak değer'],symbols:[{symbol:'(x,y) → (a,b)',meaning:'İki koordinat birlikte hedef noktaya yaklaşır.'},{symbol:'L',meaning:'Yaklaşılması beklenen tek limit değeri.'},{symbol:'|f|',meaning:'Fonksiyon değerinin mutlak değeri.'}],advice:'Önce tanım kümesini kontrol et. Sonra “limit yok mu, varsa nasıl kanıtlarım?” ayrımını yap. Birkaç yol denemek ile bütün yollar için bir sınır kurmak farklı işlerdir.'},
 partials:{prerequisites:['Kuvvet, çarpım ve zincir türev kuralları'],symbols:[{symbol:'fₓ',meaning:'y sabitken x’e göre kısmi türev.'},{symbol:'fᵧ',meaning:'x sabitken y’ye göre kısmi türev.'},{symbol:'fₓᵧ',meaning:'Bu notta önce x, sonra y’ye göre türev.'}],advice:'Her türev satırından önce “hangi değişken sabit?” diye sor. Önce sembolik türevi bul, sayısal noktayı en son yerine koy.'},
 gradient:{prerequisites:['Kısmi türev','Vektör normu ve iç çarpım'],symbols:[{symbol:'∇f',meaning:'Kısmi türevlerden oluşan gradyan vektörü.'},{symbol:'u',meaning:'Yönlü türevde kullanılan birim yön.'},{symbol:'df',meaning:'Fonksiyon değerindeki doğrusal yaklaşık değişim.'}],advice:'Gradyan bir vektör, yönlü türev bir sayıdır. İşlem sonunda elindeki sonucun hangisi olması gerektiğini söyleyebilmen iyi bir kontrol sağlar.'},
 extrema:{prerequisites:['Kısmi ve ikinci türevler','Denklem sistemi çözme','Gradyan'],symbols:[{symbol:'D',meaning:'İkinci türev testindeki ayırt edici sayı.'},{symbol:'λ',meaning:'Lagrange yönteminde paralelliği ifade eden yardımcı sayı.'},{symbol:'g = c',meaning:'İzin verilen noktaları belirleyen kısıt.'}],advice:'Her soruda önce kısıt olup olmadığını belirle. Sonra aday bulma, sınıflandırma ve fonksiyon değerlerini karşılaştırma adımlarını ayrı satırlarda yap.'}
};
for(const m of content.modules){m.learningIntro=intros[m.id];for(const s of m.sections){if(guides[s.title])s.guide=guides[s.title];}}
// Bologna'nın 2, 3 ve 6. haftalarındaki başlıkları açık örneklerle tamamla.
const limitsModule=content.modules.find(m=>m.id==='limits');
limitsModule.sections.splice(1,0,{
 title:'Tanım kümesi ile görüntü kümesini ayır',
 body:'Tanım kümesi fonksiyona girebilen (x,y) noktalarıdır. Görüntü kümesi bu noktalardan gerçekten üretilen sonuçlardır. Hedef küme ise fonksiyonun tanımında belirtilen daha geniş bir küme olabilir; hedef kümedeki her sayının mutlaka elde edilmesi gerekmez.',
 formula:'f(x,y) = x²+y²: tanım kümesi ℝ², görüntü kümesi [0,∞)',
 formulaLatex:R`f:\mathbb R^2\to\mathbb R,\quad f(x,y)=x^2+y^2,\qquad f(\mathbb R^2)=[0,\infty)`,
 tip:'Görüntü kümesinde bir sınır yazarken o değerin gerçekten elde edilip edilmediğini kontrol et; 0 bu örnekte (0,0) noktasında elde edilir.',
 guide:guide('Girişteki iki sayı ile çıkıştaki tek sayının kümelerini ayırt et.',[
  step('Girişleri belirle','x²+y² ifadesinde karekök, logaritma veya sıfır olabilecek payda yoktur. Her gerçek x ve y kullanılabilir; tanım kümesi bütün düzlemdir.'),
  step('Çıkışları sınırla','İki kare de negatif olamaz; toplam da negatife düşmez. En küçük değer 0’dır ve orijinde gerçekten elde edilir.'),
  step('Aradaki değerlerin alındığını göster','Her a ≥ 0 için x = √a, y = 0 seçilirse f = a elde edilir. Böylece yalnız alt sınır değil, bütün görüntü kümesinin [0,∞) olduğu gösterilir.')
 ],'Hedef küme ℝ seçildiyse f(x,y) = x²+y² için −1 mutlaka elde edilir mi?','Hayır. Hedef küme izin verilen sonuçların yer aldığı kümedir; gerçek görüntü kümesi [0,∞) olduğundan −1 elde edilmez.')
});
const vectorsModule=content.modules.find(m=>m.id==='vectors');
vectorsModule.sections.push({
 title:'Vektör değerli fonksiyonun integrali',
 body:'Bir vektör fonksiyonunu integre ederken bileşenlerin her birinin integralini ayrı alırız. Belirsiz integralde her bileşenin kendi sabiti vardır; bunları tek bir sabit vektörde toplayabiliriz. Belirli integralde ise her bileşene aynı alt ve üst sınır uygulanır.',
 formula:'∫(2t, cos t, 1) dt = (t², sin t, t) + C',
 formulaLatex:R`\int (2t,\cos t,1)\,dt=(t^2,\sin t,t)+\mathbf C`,
 tip:'C burada tek bir sayı değil, (C₁,C₂,C₃) biçiminde sabit vektördür. Sonucun türevini bileşen bileşen alarak kontrol et.',
 guide:guide('Skaler integral kurallarını üç ayrı bileşene uygula.',[
  step('İfadeyi üç işe böl','∫2t dt, ∫cos t dt ve ∫1 dt hesaplarını ayrı ayrı düşün. Bir vektör integrali, koordinatları birbirine çarpmak değildir.'),
  step('İlkelleri bul','İlk bileşen t², ikinci sin t, üçüncü t olur. Her bileşen için bir integral sabiti gerekir; bunlar C vektörüne toplanır.'),
  step('Belirli integralde sınırları uygula','0’dan 1’e integral için üst değerden alt değeri her bileşende çıkar: sonuç (1,sin 1,1). Trigonometrik açı radyandır.',R`\int_0^1(2t,\cos t,1)\,dt=(1,\sin1,1)`)
 ],'∫[0,2] (1,t,0) dt sonucu nedir?','(2,2,0). Bileşenler sırasıyla ∫1 = 2, ∫t = 2 ve ∫0 = 0 verir.')
});
vectorsModule.examples.push({title:'Bileşen bileşen belirli integral',question:'∫[0,1] (2t, cos t, 1) dt vektör integralini hesapla.',steps:['Vektördeki üç bileşeni ayrı integre edeceğiz; hepsine aynı 0 ve 1 sınırları uygulanacak.','İlk bileşenin ilkel fonksiyonu t². Sınırları koy: 1²−0² = 1.','İkinci bileşenin ilkeli sin t. Sınırları koy: sin 1−sin 0 = sin 1. Burada 1 radyandır.','Üçüncü bileşenin ilkeli t. Sınırları koy: 1−0 = 1.','Üç sonucu aynı sırayla birleştir: (1,sin 1,1). Belirli integral olduğu için sonuca +C ekleme.'],answer:'(1, sin 1, 1)'});
const normalSection=content.modules.find(m=>m.id==='gradient').sections.find(s=>s.title==='Diferansiyel ve normal');
normalSection.guide.steps.push(step('Küre üzerinde somut bir normal kur','x²+y²+z² = 9 küresinde P = (1,2,2) noktası yüzeydedir. F = x²+y²+z² için ∇F(P) = (2,4,4). Normal doğru P’den bu yönde ilerler.',R`\mathbf r(t)=(1,2,2)+t(2,4,4)`));
content.modules.find(m=>m.id==='gradient').examples.push({title:'Küreye normal doğru',question:'x²+y²+z² = 9 küresine P = (1,2,2) noktasında normal doğruyu bul.',steps:['Önce P’nin yüzeyde olduğunu kontrol et: 1²+2²+2² = 9.','Yüzeyi F(x,y,z) = 9 biçiminde düşün; F = x²+y²+z².','Üç kısmi türevi al: Fₓ = 2x, Fᵧ = 2y, F_z = 2z. Gradyan (2x,2y,2z).','P’de gradyan (2,4,4) olur ve sıfır değildir; bu vektör küreye diktir.','Doğru için bir nokta ve bir doğrultu gerekiyor. Nokta P, doğrultu gradyandır: (x,y,z) = (1,2,2)+t(2,4,4).','Kontrol: t = 0 için P bulunur. Doğrultu P ile aynı radyal yöndedir; kürede normalin merkezden geçen doğruda olmasıyla uyumludur.'],answer:'(x,y,z) = (1,2,2) + t(2,4,4), t ∈ ℝ'});
const areaSection=content.modules.find(m=>m.id==='polar').sections.find(s=>s.title==='Alanı kur');
areaSection.guide.steps.push(step('İki eğri arasını küçük bir örnekte uygula','0 ≤ θ ≤ π/2 aralığında dış çember R = 2, iç çember r = 1 ise her ışında dış dilimden iç dilimi çıkarırız. Alan (1/2)·(4−1)·(π/2) = 3π/4 olur.',R`A=\frac12\int_0^{\pi/2}(2^2-1^2)\,d\theta=\frac{3\pi}{4}`));
const expandedExamples={
 'Bir çemberin alanı':['İstenen şey eğrinin içindeki alan; bu nedenle uzunluk formülü değil kutupsal alan formülü kullanılacak.','Önce şekli tanı: r = 6 cos θ denklemini r ile çarpınca r² = 6r cos θ olur. x²+y² = 6x, yani (x−3)²+y² = 9.','Merkez (3,0), yarıçap 3’tür. Bu bilgi birazdan integral sonucunu kontrol etmemizi sağlar.','Çemberi bir kez taramak için −π/2 ≤ θ ≤ π/2 seç. Bu aralıkta cos θ ve r negatife düşmez; çemberin orijindeki noktasından başlayıp aynı noktaya bir tam turla dönülür.','Alanı kur: A = ½ ∫[−π/2,π/2] (6 cos θ)² dθ = 18 ∫[−π/2,π/2] cos²θ dθ. 6’nın da karesini aldığımıza dikkat et.','cos²θ = (1+cos 2θ)/2 yaz. Bu aralıktaki integral π/2 olduğundan A = 18·π/2 = 9π.','Kontrol: yarıçapı 3 olan çemberin alanı π·3² = 9π. İki yöntem aynı sonucu verdi.'],
 'Yarım çember yayı':['Soruda “eğri uzunluğu” isteniyor; hedef birim uzunluktur. Alan formülünü kullanmayacağız.','r = 4 sabit olduğundan θ’ya göre türevi r′ = 0’dır. Yarıçap değişmeden açı değişir.','Uzunluk integrandına yerleştir: √(r²+(r′)²) = √(16+0) = 4.','Böylece L = ∫[0,π] 4 dθ olur. Sabitin integrali 4θ’dır.','Üst sınır eksi alt sınır: 4π−0 = 4π.','Kontrol: 0’dan π’ye açı yarım turdur; yarıçapı 4 olan çemberin 8π çevresinin yarısı 4π olmalıdır.'],
 'Negatif r ile noktayı yerleştir':['Önce açıyı düşün: 2π/3 ikinci bölgede, yani yukarı-sola bakan ışındır. Ancak r = −2 olduğu için nokta bunun ters tarafına yerleşecek.','Kosinüs ve sinüs değerlerini yaz: cos(2π/3) = −1/2, sin(2π/3) = √3/2.','x = r cos θ = (−2)·(−1/2) = 1. İki negatif çarpıldığı için x pozitiftir.','y = r sin θ = (−2)·(√3/2) = −√3. Nokta dördüncü bölgededir; yön yorumumuzla uyumlu.','Pozitif yarıçap için r’yi 2 yaparken açıya π ekle: 2π/3+π = 5π/3.','Kontrol: (2,5π/3) ile x = 1 ve y = −√3 elde edilir; iki çift gerçekten aynı noktadır.'],
 'Bir kardiyoidin teğeti':['Hedef, verilen açının belirlediği Kartezyen noktadaki doğrunun denklemidir. Bu yüzden hem noktayı hem eğimi bulacağız.','r(0) = 2+2 sin 0 = 2. Nokta (r cos 0,r sin 0) = (2,0).','r′(θ) = 2 cos θ; verilen açıda r′(0) = 2.','x = r cos θ için çarpım kuralıyla dx/dθ = r′ cos θ−r sin θ. θ = 0’da sonuç 2’dir.','y = r sin θ için dy/dθ = r′ sin θ+r cos θ. θ = 0’da bu da 2’dir.','dx/dθ sıfır olmadığı için eğim dy/dx = 2/2 = 1. Nokta–eğim formu y−0 = 1(x−2) verir.','Sonuç y = x−2. Kontrol için (2,0)’ı yerine koy: 0 = 2−2 sağlanır.'],
 'İç döngüyü tespit et':['İç döngü orijinden çıkıp orijine döndüğü için önce kutup geçişlerini, yani r = 0 açılarını arıyoruz.','1+2 cos θ = 0 denklemi cos θ = −1/2 verir.','[0,2π] aralığında kosinüsün −1/2 olduğu açılar 2π/3 ve 4π/3’tür.','Bu iki açı arasından θ = π seç: r = 1+2(−1) = −1. Aradaki bölümde yarıçap negatiftir.','Negatif r nedeniyle çizilen noktalar karşı ışına geçer; örneğin (−1,π), Kartezyen düzlemde (1,0)’dır. Bu parça küçük iç döngüdür.','Dolayısıyla iç döngü 2π/3 ≤ θ ≤ 4π/3 aralığında bir kez taranır. Uçlarda r = 0 olduğu için iki uç da orijine gelir.'],
 'İki noktadan doğru':['A ve B aynı doğru üzerinde. Önce A’dan B’ye hangi hareketle gidildiğini bulacağız.','B−A hesabını bileşen bileşen yap: 3−1 = 2, 1−(−2) = 3, −1−0 = −1. Doğrultu (2,3,−1).','Başlangıç olarak A’yı seç. Genel nokta, A’ya bu doğrultunun t katını ekleyerek elde edilir.','Bu yüzden (x,y,z) = (1,−2,0)+t(2,3,−1). t bütün gerçek sayıları alır.','Bileşen denklemleri x = 1+2t, y = −2+3t, z = −t biçimindedir.','Kontrol: t = 0 için A; t = 1 için B elde edilir. Negatif t, A’nın öbür tarafındaki noktaları verir.'],
 'Normalden düzleme':['Verilen (1,2,−2) vektörü düzlem boyunca ilerleyen yön değildir; düzleme dik normaldir.','Düzlemdeki genel nokta (x,y,z) ile bilinen P arasındaki hareket (x−2,y+1,z−3). y+1 yazmamızın nedeni y−(−1) olmasıdır.','Bu hareket normalle dik olduğundan iç çarpımları sıfır: (x−2)+2(y+1)−2(z−3) = 0.','Parantezleri aç: x−2+2y+2−2z+6 = 0. Son terimin +6 olduğuna dikkat et.','Sabitleri topla; −2+2+6 = 6. Böylece x+2y−2z+6 = 0.','Kontrol: P = (2,−1,3) yazınca 2−2−6+6 = 0; ayrıca değişken katsayıları verilen normalle aynıdır.'],
 'İki yol, iki sonuç':['Orijine farklı yollarla yaklaşacağız. Amaç aynı fonksiyonun bu yollarda farklı limitlere gidip gitmediğini görmek.','İlk yol y = 0 olsun. Orijin dışında pay xy = 0, payda x² ≠ 0 olur; bu yol boyunca fonksiyon 0’dır.','İkinci yol y = x olsun. Pay x², payda x²+x² = 2x² olur.','x ≠ 0 iken sadeleştir: x²/(2x²) = 1/2. İkinci yolun limiti 1/2’dir.','Her iki yol da orijine gelir; fakat 0 ile 1/2 aynı sayı değildir. Bütün yolların aynı değere gelmesi şartı bozuldu.','Bu nedenle iki değişkenli limit yoktur. Fonksiyonun orijinde tanımlı olmaması tek başına gerekçe değildi; belirleyici olan iki farklı yol sonucudur.'],
 'Sıkıştırmayla varlık kanıtı':['Bu kez limitin varlığını göstereceğiz; yalnız birkaç yolun aynı çıkması yeterli olmaz. Bütün noktalar için geçerli bir eşitsizlik arıyoruz.','Orijin dışında x²+y² ≥ x² olduğundan 0 ≤ x²/(x²+y²) ≤ 1.','Kesri |y| ile çarpınca |x²y/(x²+y²)| ≤ |y| elde edilir. Karmaşık ifadenin büyüklüğünü basit bir ifadeyle sınırladık.','(x,y) orijine yaklaşırken y de 0’a gider; dolayısıyla |y| → 0.','Fonksiyonun mutlak değeri 0’dan küçük olamaz ve sıfıra giden |y|’den büyük olamaz. Sıkıştırma ile limit 0’dır.','Noktaya f(0,0) = 0 atanırsa çevreden gelen limit nokta değerine eşit olur; fonksiyon o noktada sürekli olur.'],
 'Karma türevi adım adım':['Üç farklı türev isteniyor. Önce fₓ ve fᵧ’yi ayrı hesaplayıp sonra karma türeve geçeceğiz.','fₓ için y sabit: x³y²’nin x türevi 3x²y²; 2xy’nin x türevi 2y. Toplam fₓ = 3x²y²+2y.','fᵧ için x sabit: x³y²’nin y türevi 2x³y; 2xy’nin y türevi 2x. Toplam fᵧ = 2x³y+2x.','Bu nottaki fₓᵧ gösterimi önce x sonra y türevidir. Bu nedenle fₓ satırını alıp y’ye göre türevle.','3x²y²’nin y türevi 6x²y; 2y’nin türevi 2. Sonuç fₓᵧ = 6x²y+2.','Kontrol için fᵧ’nin x türevini al: 6x²y+2 çıkar. Bu polinomda karma türevlerin eşit olması beklenir.'],
 'İki kanal üzerinden değişim':['z, hem x hem y’ye; x ve y ise t’ye bağlı. t değiştiğinde iki kanaldan da etki gelir.','Önce z = x²y’nin kısmi türevleri: fₓ = 2xy, fᵧ = x².','Sonra x = t+1 ve y = t²’nin t türevleri: x′ = 1, y′ = 2t.','Her kanalı çarpıp topla: dz/dt = (2xy)·1+(x²)·2t.','t = 1 anında önce x = 2, y = 1 bul. Yalnız t yerine 1 yazıp x,y’yi bırakmak işlemi tamamlamaz.','Yerleştir: 2·2·1 + 2²·2·1 = 4+8 = 12.','Kontrol: z(t) = (t+1)²t² doğrudan türevlenirse yine t = 1 için 12 çıkar.'],
 'Birim yönü unutma':['Önce verilen v = (3,4)’ün birim vektör olup olmadığını kontrol et. Uzunluğu √(9+16) = 5; birim değildir.','Yönü değiştirmeden 5’e böl: u = (3/5,4/5). Artık birim mesafedeki değişimi ölçebiliriz.','f = x²+2y² için fₓ = 2x ve fᵧ = 4y; gradyan (2x,4y).','P = (1,−1) noktasında gradyan (2,−4) olur.','İç çarpım yap: (2,−4)·(3/5,4/5) = 6/5−16/5 = −10/5 = −2.','Negatif sonuç bu yönde fonksiyonun başlangıçta azaldığını söyler. Birimleştirmeden hesaplasaydık −10 çıkardı ve birim yönlü türev olmazdı.'],
 'Teğet düzlemle yaklaşım':['Önce başlangıç yüksekliği: f(1,2) = 1²+1·2 = 3. Teğet düzlem (1,2,3)’ten geçecek.','Kısmi türevler fₓ = 2x+y, fᵧ = x. Başlangıç noktasında bunlar 4 ve 1.','Düzlemi yaz: z = 3+4(x−1)+1(y−2). Sabitleri toplarsan z = 4x+y−3.','Yeni nokta (1.02,1.99), başlangıca yakın. Değişimler dx = 0.02 ve dy = −0.01.','Yaklaşık değişim df = 4·0.02+1·(−0.01) = 0.08−0.01 = 0.07.','Bu değişimi eski değere ekle: f(1.02,1.99) ≈ 3+0.07 = 3.07.','Kontrol için doğrudan hesaplanan gerçek değer 3.0702’dir; 3.07 yakın bir tahmindir, tam eşitlik değildir.']
};
for(const m of content.modules)for(const e of m.examples||[])if(expandedExamples[e.title])e.steps=expandedExamples[e.title];
})();
