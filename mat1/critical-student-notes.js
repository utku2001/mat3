(() => {
  'use strict';
  const R=String.raw;

  const ytu='https://ogrencisendikasi.com/assets/uploads/notes/';
  const calculus='https://kobe-marshall-stevens.github.io/Calculus_I_notes.pdf';
  const nestor='https://web.njit.edu/~kn328/files/calculus1notes.pdf';

  window.MAT1_CRITICAL_STUDENT_NOTES = {
    numbers: {
      title: 'Çift kökün iki yanında işareti kontrol et',
      body: 'İkinci derece eşitsizlikte kökün kendisini ve iki yanındaki işareti ayrı değerlendir. Çift kökte parabol eksene dokunur. Kesin eşitsizlik kökü dışarıda bırakır.',
      prompt: '−2(x−3)² ≤ 0 ve −2(x−3)² < 0 eşitsizliklerinin çözüm kümeleri nasıl farklılaşır?',
      answer: 'İlk eşitsizlik tüm reel sayılarda sağlanır. İkincisinde x=3 çıkarılır. Kare yalnız x=3’te sıfırdır ve diğer tüm x’lerde negatif katsayı sonucu negatif yapar.',
      source: 'Kristian Nestor · Calculus I Notes, §1.2',
      url: nestor+'#page=4',
      context: 'NJIT doktora öğrencisinin notu · İngilizce'
    },
    sequences: {
      title: 'Salınımı tek ve çift indislerle test et',
      body: 'Yakınsak bir dizinin her alt dizisi aynı limite gider. Farklı iki alt dizi limiti bulursan dizinin ıraksadığını göstermiş olursun. Aynı limiti veren iki rastgele alt dizi tek başına yeterli değildir.',
      prompt: 'aₙ = 2 + (−1)ⁿ + 1/n dizisi yakınsar mı?',
      answer: 'Çift indislerde limit 3, tek indislerde 1. İki alt dizi farklı sonuç verdiğinden dizi ıraksar.',
      formula: R`\lim_{k\to\infty}a_{2k}=3,\qquad \lim_{k\to\infty}a_{2k-1}=1`,
      source: 'Andrew Kay · IA Analysis I, §1.2, Önerme 1.2.4',
      url: 'https://andrewkay.name/maths/IA_Analysis_I.pdf',
      context: 'Cambridge dersinden kişisel öğrenci notu · İngilizce'
    },
    functions: {
      title: 'Tanım ve görüntü kümesini ayrı hesapla',
      body: 'Önce geçerli x aralığını bul. Sonra bu aralıkta kök içinin en küçük ve en büyük değerini belirle. Negatif katsayı veya dışarıdan eklenen sabit varsa çıktı aralığını ona göre dönüştür.',
      prompt: 'f(x)=2−√(9−x²) fonksiyonunun tanım ve görüntü kümeleri nedir?',
      answer: '9−x²≥0 koşulu −3≤x≤3 verir. Bu aralıkta karekökün çıktıları 0 ile 3 arasındaki bütün değerlerdir. 2’den çıkarınca görüntü [−1,2] olur. −1 değeri x=0’da, 2 değeri x=±3’te alınır.',
      formula: R`D_f=[-3,3],\qquad f(D_f)=[-1,2]`,
      source: 'Öğrenci Sendikası · YTÜ el yazısı notu, s. 2',
      url: ytu+'not_1780514154_d7f6c259.pdf#page=2',
      context: 'YTÜ MAT1821 · Fonksiyonlar ve grafikler · Türkçe'
    },
    limits: {
      title: 'Eşlenikten sonra paydayı da çarpanlarına ayır',
      body: 'Kök içinin hedefte hangi değeri aldığını kontrol et. Eşlenikle genişletince çıkan çarpanı özgün paydada ara. Sadeleştirmeyi hedef noktanın çevresinde yap ve kalan paydanın hedefte sıfır olmadığını doğrula.',
      prompt: 'x→4 iken (√(x+5)−3)/(x²−16) limiti nedir?',
      answer: 'Eşlenik payı x−4 yapar. x²−16 ifadesini (x−4)(x+4) olarak ayırınca x−4 sadeleşir. Kalan payda hedefte 8·6=48 olur.',
      formula: R`\lim_{x\to4}\frac{1}{(x+4)(\sqrt{x+5}+3)}=\frac1{48}`,
      source: 'Kristian Nestor · Calculus I Notes, §2.2',
      url: nestor+'#page=9',
      context: 'NJIT doktora öğrencisinin notu · İngilizce'
    },
    continuity: {
      title: 'Giderilebilir boşluğu tek nokta değeriyle doldur',
      body: 'Sağ ve sol limitler aynı sonlu değere yaklaşıyorsa birleşim noktasının değeri bu limite eşit seçilerek süreklilik sağlanır. Sağ ve sol limitler farklıysa tek bir nokta değerini değiştirmek yeterli olmaz.',
      prompt: 'x≠−2 için f(x)=(x²−4)/(x+2) ve f(−2)=k. Hangi k fonksiyonu sürekli yapar?',
      answer: 'x≠−2 iken ifade x−2’ye sadeleşir. Her iki taraftan limit −4’tür. Nokta değeri k=−4 seçilince limit ile fonksiyon değeri eşleşir.',
      formula: R`\lim_{x\to-2}(x-2)=-4=f(-2)`,
      source: 'Calculus I · Öğrenci tarafından dizilen not, §7',
      url: calculus+'#page=13',
      context: 'Kobe Marshall-Stevens’ın 2024 dersi · İngilizce'
    },
    'derivative-basics': {
      title: 'Kiriş eğimini iki yönden karşılaştır',
      body: 'Sabit noktayı değiştirmeden ikinci noktayı hem sağdan hem soldan yaklaştır. Birkaç sayısal eğim tahmin verir. Sonucu fark bölümünün limitiyle doğrula.',
      prompt: 'f(x)=x³ için x=1’de kiriş eğimi h=0,1 ve h=−0,1 iken kaçtır? Teğet eğimi kaçtır?',
      answer: 'Fark bölümü 3+3h+h² olur. Sağdaki örnekte 3,31, soldakinde 2,71 elde edilir. h sıfıra yaklaşırken iki taraf da 3’e gider. Teğet y−1=3(x−1) olur.',
      formula: R`\frac{(1+h)^3-1}{h}=3+3h+h^2\xrightarrow[h\to0]{}3`,
      source: 'Calculus I · Öğrenci tarafından dizilen not, §3, s. 7',
      url: calculus+'#page=7',
      context: 'Kobe Marshall-Stevens’ın 2024 dersi · İngilizce'
    },
    'derivative-rules': {
      title: 'Üssün hangi katmana ait olduğunu işaretle',
      body: 'Kare sinüsün dışında kalıyorsa önce kareyi türevle. Kare açının içindeyse önce sinüsü türevle, sonra açının türevini ekle. Parantezleri baştan açık yazmak hangi zinciri kuracağını gösterir.',
      prompt: '(sin(3x))² ve sin((3x)²) ifadelerinin türevleri nedir?',
      answer: 'İlkinde dış katman kare, sonra sinüs ve 3x gelir. İkincisinde dış katman sinüs, iç ifade 9x²’dir.',
      formula: R`\begin{aligned}[(\sin(3x))^2]'&=6\sin(3x)\cos(3x)\\ \left[\sin(9x^2)\right]'&=18x\cos(9x^2)\end{aligned}`,
      source: 'Calculus I · Öğrenci tarafından dizilen not, §12',
      url: calculus+'#page=20',
      context: 'Kobe Marshall-Stevens’ın 2024 dersi · İngilizce'
    },
    transcendentals: {
      title: 'Hiperbolik özdeşliği işaret kontrolünde kullan',
      body: 'Kosinüs ve sinüsteki toplam özdeşliğinin hiperbolik karşılığında fark vardır. Özdeşliği cosh²x’e bölerek tanh’ın türevi için ikinci bir yazım elde edebilirsin.',
      prompt: 'tanh(2x) ifadesinin türevini tanh cinsinden yaz.',
      answer: 'tanh u’nun u’ya göre türevi 1/cosh²u = 1−tanh²u. u=2x olduğu için iç türevden 2 çarpanı gelir.',
      formula: R`\cosh^2x-\sinh^2x=1,\qquad [\tanh(2x)]'=2(1-\tanh^2(2x))`,
      source: 'Öğrenci Sendikası · İTÜ Hyperbolic Functions, s. 1',
      url: ytu+'not_1780521742_0c8eb363.pdf#page=1',
      context: 'İTÜ MAT1 · Öğrenci arşivinde paylaşılan formül sayfası'
    },
    'lhopital-extrema': {
      title: 'Sonsuz farkı tek kesre çevir ve her turda biçimi denetle',
      body: '∞−∞ gördüğünde ortak payda kur. L’Hôpital’e geçmeden önce yeni pay ile paydanın limitlerini ayrı yaz. Bir turdan sonra yine uygun belirsizlik varsa koşulları yeniden kontrol et.',
      prompt: 'x→0⁺ iken 1/(eˣ−1) − 1/x farkının limiti nedir?',
      answer: 'İki terim de +∞’a gider. Ortak payda kurunca (x−eˣ+1)/(x(eˣ−1)) kesri 0/0 biçimindedir. İlk türev oranı (1−eˣ)/(eˣ−1+xeˣ) yine 0/0 biçimindedir. Her iki turda paydanın türevi x>0 için pozitiftir. İkinci türev oranında pay −1’e, payda 2’ye gider.',
      formula: R`\lim_{x\to0^+}\frac{-e^x}{(2+x)e^x}=-\frac12`,
      source: 'Öğrenci Sendikası · YTÜ el yazısı notu, s. 1 ve 4',
      url: ytu+'not_1780514109_ccaea239.pdf#page=4',
      context: 'YTÜ MAT1821 · Belirsiz biçimler · Türkçe'
    },
    'curve-analysis': {
      title: 'Aynı durağan noktada iki farklı grafik davranışını ayır',
      body: 'İki fonksiyonun da birinci ve ikinci türevi aynı noktada sıfır olabilir. Ekstremum için birinci türevin, büküm için konkavlığın o noktanın iki yanında nasıl değiştiğine bak.',
      prompt: 'x⁵ ve x⁶ grafiklerinde x=0 yerel ekstremum mu, büküm noktası mı?',
      answer: 'x⁵ için birinci türev 5x⁴ iki yanda pozitiftir ve ikinci türev 20x³ işaret değiştirir. Dolayısıyla 0 bir büküm noktasıdır. x⁶ için birinci türev 6x⁵ negatiften pozitife döner, ikinci türev 30x⁴ iki yanda pozitiftir. Dolayısıyla 0 yerel minimumdur.',
      formula: R`(x^5)'=5x^4\ge0,\ (x^5)''=20x^3\ (\text{büküm});\qquad (x^6)'=6x^5\ (-\to+,\ \text{yerel min})`,
      source: 'Calculus I · Öğrenci tarafından dizilen not, §19–22',
      url: calculus+'#page=27',
      context: 'Kobe Marshall-Stevens’ın 2024 dersi · İngilizce'
    }
  };
})();
