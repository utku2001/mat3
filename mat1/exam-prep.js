// Soru özetleri ve özgün Türkçe çözümler. Her sorunun arşiv numarası kaynak alanında.
window.MAT1_EXAM_PREP = [
  {
    "id": "sayilar",
    "title": "1. hafta · Reel ve kompleks sayılar",
    "label": "Sayılar",
    "questions": [
      {
        "number": 1,
        "title": "Mutlak değerli rasyonel eşitsizliğin çözüm aralığı",
        "source": {
          "name": "TOBB ETÜ · MAT103, 2016 Güz ara sınavı",
          "url": "https://matservis.etu.edu.tr/mat103/calismasorular/eskisinavlar/1617guz/1617guz-arasinav.pdf",
          "number": "1(a)",
          "kind": "Türkiye · Çıkmış sınav"
        },
        "prompt": [
          "Reel sayılarda $|\\frac1x-2|<1$ eşitsizliğinin çözüm kümesini bul."
        ],
        "steps": [
          "$x=0$ için kesir tanımsızdır. Mutlak değerin $1$’den küçük olması, içindeki ifadenin $-1$ ile $1$ arasında kalması demektir.",
          "$$-1<\\frac1x-2<1 \\iff 1<\\frac1x<3$$",
          "Burada $\\frac1x>1>0$ olduğundan $x$ mutlaka pozitiftir. Bu bilgiyle eşitsizliğin her tarafını $x$ ile çarpabiliriz ve yönler korunur.",
          "$$x<1<3x \\iff \\frac13<x<1$$",
          "Uçlarda mutlak değer tam olarak $1$ olur. Başlangıçtaki eşitsizlik kesin olduğu için iki uç da dışarıda kalır."
        ],
        "answer": "$\\left(\\frac13,1\\right)$."
      },
      {
        "number": 2,
        "title": "İki ikinci derece eşitsizliğin ortak çözüm kümesi",
        "source": {
          "name": "Çankırı Karatekin · İŞL107 ders notu",
          "url": "https://websitem.karatekin.edu.tr/user_files/burakkeskin/files/20251012_f4fc49571bb3401b8f2832e04fc2c6f5.pdf",
          "number": "Örnek 66",
          "kind": "Türkiye · Ders örneği"
        },
        "prompt": [
          "$x^2+x-6\\ge 0$ ve $x^2-2x-15\\ge 0$ eşitsizliklerini aynı anda sağlayan reel sayıları bul."
        ],
        "steps": [
          "Önce her eşitsizliğin sol tarafını çarpanlarına ayır. İki çarpanın çarpımı, işaretleri aynı olduğunda pozitif, çarpanlardan biri sıfır olduğunda sıfırdır.",
          "$$x^2+x-6=(x+3)(x-2),\\qquad x^2-2x-15=(x+3)(x-5)$$",
          "İlk çarpım için iki uygun bölge $x\\le -3$ ve $x\\ge 2$’dir. İkinci çarpım için sınır noktaları $-3$ ve $5$ olduğundan uygun bölgeler $x\\le-3$ ve $x\\ge5$’tir.",
          "$$\\big((-\\infty,-3]\\cup[2,\\infty)\\big)\\cap\\big((-\\infty,-3]\\cup[5,\\infty)\\big)=(-\\infty,-3]\\cup[5,\\infty)$$",
          "Örneğin $x=3$ birinci eşitsizliği sağlasa da ikinciyi sağlamaz. Ortak çözümde bu yüzden yer almaz."
        ],
        "answer": "$(-\\infty,-3]\\cup[5,\\infty)$."
      },
      {
        "number": 3,
        "title": "i’nin pozitif ve negatif kuvvetleriyle karmaşık işlem",
        "source": {
          "name": "Başkent · Turgut Karacay, Calculus",
          "url": "https://mail.baskent.edu.tr/~tkaracay/etudio/ders/math/calculus/kitap/02/02numbers.pdf",
          "number": "§6.10, 2",
          "kind": "Türkiye · Alıştırma"
        },
        "prompt": [
          "$2i^6+\\frac1{(-i)^3}+6i^{-5}-2i$ ifadesini $a+bi$ biçiminde yaz."
        ],
        "steps": [
          "$i^4=1$ olduğundan bir $i$ kuvvetinin üssüne $4$ eklemek veya çıkarmak değeri değiştirmez. Böylece $i^6=i^2=-1$ ve $i^{-5}=i^3=-i$ olur.",
          "$(-i)^3$ için tabanın eksi işaretini koru. Tek kuvvet bu işareti koruduğundan $(-i)^3=-i^3=i$. Ayrıca $1/i=-i$, çünkü $i(-i)=1$.",
          "$$2(-1)+(-i)+6(-i)-2i=-2+(-1-6-2)i$$"
        ],
        "answer": "$-2-9i$."
      },
      {
        "number": 4,
        "title": "Bir karmaşık sayının modülünü hesaplama",
        "source": {
          "name": "Başkent · Turgut Karacay, Calculus",
          "url": "https://mail.baskent.edu.tr/~tkaracay/etudio/ders/math/calculus/kitap/02/02numbers.pdf",
          "number": "§6.22, 1",
          "kind": "Türkiye · Alıştırma"
        },
        "prompt": [
          "$z=\\left(\\frac{\\sqrt2}{2}-1\\right)^2(2-i)$ için $|z|$ değerini hesapla."
        ],
        "steps": [
          "Karmaşık çarpımın modülü, çarpanların modüllerinin çarpımıdır. İlk çarpan reel bir kare olduğu için değeri zaten sıfırdan büyüktür.",
          "$$|2-i|=\\sqrt{2^2+(-1)^2}=\\sqrt5$$",
          "İlk çarpanı açarken orta terimi de hesaba kat.",
          "$$\\left(\\frac{\\sqrt2}{2}-1\\right)^2=\\frac12-\\sqrt2+1=\\frac32-\\sqrt2$$",
          "Modülün pozitifliğini kontrol etmek için $\\sqrt2<\\frac32$ olduğunu, iki tarafın karesini alarak görebilirsin."
        ],
        "answer": "$|z|=\\left(\\frac32-\\sqrt2\\right)\\sqrt5$."
      },
      {
        "number": 5,
        "title": "Bir karmaşık sayı ile eşleniğinin farkı",
        "source": {
          "name": "Başkent · Turgut Karacay, Calculus",
          "url": "https://mail.baskent.edu.tr/~tkaracay/etudio/ders/math/calculus/kitap/02/02numbers.pdf",
          "number": "§6.10, 7",
          "kind": "Türkiye · Alıştırma"
        },
        "prompt": [
          "$x,y\\in\\mathbb R$ ve $z=x+yi$ iken $z-\\overline z$ ve $\\overline z-z$ ifadelerini bul."
        ],
        "steps": [
          "Eşlenik alırken reel katsayı aynı kalır, sanal terimin işareti değişir. Bu yüzden $\\overline z=x-yi$ olur.",
          "$$z-\\overline z=(x+yi)-(x-yi)=2yi$$",
          "Çıkarmanın sırasını tersine çevirirsen önceki sonucun işareti de tersine döner.",
          "$$\\overline z-z=(x-yi)-(x+yi)=-2yi$$",
          "İki ifadede de reel kısımlar birbirini götürür. $y=0$ olursa iki fark da sıfırdır."
        ],
        "answer": "$2yi$ ve $-2yi$."
      },
      {
        "number": 6,
        "title": "Karmaşık çarpım denkleminde reel ve sanal katsayıları bulma",
        "source": {
          "name": "RMIT · Complex Numbers: Introduction",
          "url": "https://learninglab.rmit.edu.au/sites/default/files/01_complex_numbers_introduction.pdf#page=5",
          "number": "Alıştırma 2, S3",
          "kind": "Yurt dışı · Alıştırma · EN",
          "answerURL": "https://learninglab.rmit.edu.au/sites/default/files/01_complex_numbers_introduction.pdf#page=6"
        },
        "prompt": [
          "$(x+yi)(2-3i)=-13i$ eşitliğini sağlayan reel $x$ ve $y$ değerlerini bul."
        ],
        "steps": [
          "Dağıtma işlemini yap ve $i^2=-1$ kullanarak reel ve sanal terimleri topla.",
          "$$(x+yi)(2-3i)=(2x+3y)+(2y-3x)i$$",
          "Sağ tarafta reel kısım $0$, sanal katsayı $-13$’tür. Eşit karmaşık sayıların bu iki bileşeni ayrı ayrı eşit olmalıdır.",
          "$$2x+3y=0,\\qquad 2y-3x=-13$$",
          "İlk denklemden $x=-3y/2$. Bunu ikinciye koyunca $2y+9y/2=-13$, yani $13y/2=-13$ elde edilir. Böylece $y=-2$ ve $x=3$. Kontrol için $(3-2i)(2-3i)$ açıldığında reel terimler birbirini götürür ve $-13i$ kalır."
        ],
        "answer": "$x=3,\\quad y=-2$."
      },
      {
        "number": 7,
        "title": "İki karmaşık sayının çarpımının eşleniği",
        "source": {
          "name": "RMIT · Complex Numbers: Introduction",
          "url": "https://learninglab.rmit.edu.au/sites/default/files/01_complex_numbers_introduction.pdf#page=6",
          "number": "Alıştırma 3, S2",
          "kind": "Yurt dışı · Alıştırma · EN",
          "answerURL": "https://learninglab.rmit.edu.au/sites/default/files/01_complex_numbers_introduction.pdf#page=6"
        },
        "prompt": [
          "$(2-i)(4+7i)$ çarpımının eşleniğini hesapla."
        ],
        "steps": [
          "Önce çarpımı aç. $(-i)(7i)=-7i^2=7$ olduğundan bu terim reel kısma eklenir.",
          "$$(2-i)(4+7i)=8+14i-4i+7=15+10i$$",
          "Eşlenik, sayıyı reel eksene göre yansıtır. Dolayısıyla $15$ aynı kalır, $10i$ terimi $-10i$ olur.",
          "Sonucu başka yoldan kontrol etmek için çarpanların eşleniklerini çarpabilirsin. $(2+i)(4-7i)=15-10i$ aynı sonucu verir."
        ],
        "answer": "$15-10i$."
      },
      {
        "number": 8,
        "title": "Karmaşık sayıların bölümünü a + bi biçimine getirme",
        "source": {
          "name": "RMIT · Complex Numbers: Introduction",
          "url": "https://learninglab.rmit.edu.au/sites/default/files/01_complex_numbers_introduction.pdf#page=6",
          "number": "Alıştırma 4, S1(c)",
          "kind": "Yurt dışı · Alıştırma · EN",
          "answerURL": "https://learninglab.rmit.edu.au/sites/default/files/01_complex_numbers_introduction.pdf#page=6"
        },
        "prompt": [
          "$\\frac{5+i}{2-7i}$ bölümünü $a+bi$ biçimine getir."
        ],
        "steps": [
          "Paydada sanal terimi kaldırmak için payı ve paydayı $2+7i$ ile çarp. Bu sayı paydanın eşleniğidir ve işlem kesrin değerini korur.",
          "$$(2-7i)(2+7i)=2^2+7^2=53$$",
          "Payı açarken son çarpımı $7i^2=-7$ olarak yaz.",
          "$$(5+i)(2+7i)=10+35i+2i+7i^2=3+37i$$",
          "Son adımda iki terimi de aynı reel paydaya böl."
        ],
        "answer": "$\\frac3{53}+\\frac{37}{53}i$."
      },
      {
        "number": 9,
        "title": "İkinci bölgedeki karmaşık sayıyı kutupsal biçime çevirme",
        "source": {
          "name": "RMIT · Complex Numbers: Polar Form",
          "url": "https://learninglab.rmit.edu.au/sites/default/files/02_complex_numbers_polar_form.pdf#page=4",
          "number": "Alıştırma 1, S1(b)",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "$z=-\\sqrt3+i$ sayısını radyan cinsinden kutupsal biçime dönüştür."
        ],
        "steps": [
          "Orijine uzaklığı bulmak için reel ve sanal katsayıların karelerini topla.",
          "$$r=\\sqrt{(-\\sqrt3)^2+1^2}=2$$",
          "Reel kısım negatif ve sanal kısım pozitif olduğu için açı ikinci bölgededir. Referans açı $\\pi/6$’dır, çünkü karşı kenarın komşu kenara mutlak oranı $1/\\sqrt3$’tür. Pozitif reel eksenden ölçülen açı $\\pi-\\pi/6=5\\pi/6$ olur.",
          "Kontrol etmek için $2\\cos(5\\pi/6)=-\\sqrt3$ ve $2\\sin(5\\pi/6)=1$ değerlerini kullan."
        ],
        "answer": "$2\\big(\\cos(5\\pi/6)+i\\sin(5\\pi/6)\\big)$."
      },
      {
        "number": 69,
        "title": "Çift katlı payda kökü içeren rasyonel eşitsizlik",
        "difficulty": "orta",
        "source": {
          "name": "Lamar · Algebra §2.13 (Rational Inequalities)",
          "url": "https://tutorial.math.lamar.edu/Classes/Alg/SolveRationalInequalities.aspx",
          "number": "Example 3",
          "kind": "Yurt dışı · Ders örneği · EN"
        },
        "prompt": [
          "Reel sayılarda $\\dfrac{x^2-16}{(x-1)^2}<0$ eşitsizliğinin çözüm kümesini bul."
        ],
        "steps": [
          "Önce tanım kümesini ayır: payda $x=1$’de sıfır olduğu için $x=1$ çözüme asla giremez. Payı iki kare farkıyla çarpanlarına ayır.",
          "$$\\frac{x^2-16}{(x-1)^2}=\\frac{(x+4)(x-4)}{(x-1)^2}<0$$",
          "İşaret tablosunun sınır noktaları $x=-4$, $x=1$ (çift katlı, payda kökü) ve $x=4$’tür. Her $x\\ne 1$ için $(x-1)^2>0$ olduğundan kesrin işareti $x=1$ etrafında değişmez; işareti yalnızca $(x+4)(x-4)$ belirler.",
          "Aralıklarda işaret kontrolü: $(-\\infty,-4)$ üzerinde $+$, $(-4,1)$ üzerinde $-$, $(1,4)$ üzerinde $-$ ve $(4,\\infty)$ üzerinde $+$ elde edilir.",
          "Eşitsizlik kesin ($<0$) olduğu için pay kökleri $-4$ ve $4$ dışarıda kalır; $x=1$ ise payda sıfırlandığından mutlaka çıkarılmalıdır."
        ],
        "answer": "$(-4,1)\\cup(1,4)$."
      }
    ]
  },
  {
    "id": "diziler",
    "title": "2–3. hafta · Reel diziler",
    "label": "Diziler",
    "questions": [
      {
        "number": 10,
        "title": "Köklü dizinin yakınsaklığını ε–N tanımıyla gösterme",
        "source": {
          "name": "Ankara Üniversitesi · Diziler",
          "url": "https://acikders.ankara.edu.tr/pluginfile.php/65718/mod_resource/content/0/7.%20Hafta.pdf#page=1",
          "number": "Örnek 3",
          "kind": "Türkiye · Ders örneği"
        },
        "prompt": [
          "$a_n=\\frac1{\\sqrt{n+1}}$ dizisinin $0$’a yakınsadığını $\\varepsilon$–$N$ tanımıyla kanıtla."
        ],
        "steps": [
          "Her $\\varepsilon>0$ için, $n>N$ olduğunda $|a_n-0|<\\varepsilon$ sağlayan bir $N$ seçmemiz gerekiyor. Uygun $N$’yi bulmak için eşitsizliği $n$ cinsinden çöz.",
          "$$\\frac1{\\sqrt{n+1}}<\\varepsilon\\iff \\sqrt{n+1}>\\frac1\\varepsilon\\iff n>\\frac1{\\varepsilon^2}-1$$",
          "Bütün nicelikler pozitif olduğundan kare alma eşitsizliğin yönünü korur. $N=\\lceil 1/\\varepsilon^2\\rceil$ seçersek $n>N$ her zaman gereken son eşitsizliği sağlar.",
          "Şimdi kanıtın yönünü kontrol et. Önce $\\varepsilon$ verilir, sonra ona bağlı bir $N$ seçilir. Bundan sonraki her $n$ için uzaklık $\\varepsilon$’dan küçüktür."
        ],
        "answer": "$\\displaystyle\\lim_{n\\to\\infty}a_n=0$."
      },
      {
        "number": 11,
        "title": "Rasyonel dizinin monotonluğu, sınırlılığı ve yakınsaklığı",
        "source": {
          "name": "Ankara Üniversitesi · Diziler",
          "url": "https://acikders.ankara.edu.tr/pluginfile.php/65718/mod_resource/content/0/7.%20Hafta.pdf#page=3",
          "number": "Örnek 10",
          "kind": "Türkiye · Ders örneği"
        },
        "prompt": [
          "$a_n=\\frac{3n-2}{n+1}$ dizisinin monotonluğunu ve sınırlılığını incele. Yakınsaklığını belirle."
        ],
        "steps": [
          "Payı, paydanın katı ve bir kalan şeklinde yazmak dizinin davranışını görünür kılar.",
          "$$a_n=3-\\frac5{n+1}$$",
          "$n$ artınca çıkarılan pozitif kesir küçülür. İşareti cebirle de doğrulayabiliriz.",
          "$$a_{n+1}-a_n=\\frac5{n+1}-\\frac5{n+2}=\\frac5{(n+1)(n+2)}>0$$",
          "En küçük terim $a_1=1/2$’dir. Tüm terimler $3$’ten küçüktür. Monoton ve sınırlı dizi yakınsaktır. Kalan kesir sıfıra gittiği için limit $3$’tür."
        ],
        "answer": "Dizi artandır, $\\frac12\\le a_n<3$ ve $a_n\\to3$."
      },
      {
        "number": 12,
        "title": "Özyinelemeli bir dizinin limitini kanıtlama",
        "source": {
          "name": "TÜBA Açık Ders · Ali Nesin, Analiz I",
          "url": "https://acikders.tuba.gov.tr/pluginfile.php/4193/mod_resource/content/2/hafta_6.pdf",
          "number": "7.21",
          "kind": "Türkiye · Alıştırma"
        },
        "prompt": [
          "$a_1=3$ ve $a_{n+1}=\\frac{3(1+a_n)}{3+a_n}$ için $a_n\\to\\sqrt3$ olduğunu göster."
        ],
        "steps": [
          "Limit denklemi yazabilmek için önce yakınsaklığı kur. $a_1=3>\\sqrt3$. $a_n>\\sqrt3$ varsayımında",
          "$$a_{n+1}-\\sqrt3=\\frac{(3-\\sqrt3)(a_n-\\sqrt3)}{3+a_n}>0$$",
          "olur. Böylece tüm terimler $\\sqrt3$’ün üzerinde kalır. Ayrıca",
          "$$a_{n+1}-a_n=\\frac{3-a_n^2}{3+a_n}<0$$",
          "olduğundan dizi azalır. Alttan sınırlı ve azalan bir reel dizi bir $L$ limitine yakınsar. $L\\ge\\sqrt3$ olduğundan limitte payda sıfır olmaz.",
          "$$L=\\frac{3(1+L)}{3+L}\\iff L^2=3$$",
          "Alt sınır negatif kökü eler."
        ],
        "answer": "$\\displaystyle\\lim_{n\\to\\infty}a_n=\\sqrt3$."
      },
      {
        "number": 13,
        "title": "Köklü payda içeren dizinin limiti",
        "source": {
          "name": "Rutgers · MATH152, Worksheet 13",
          "url": "https://sites.math.rutgers.edu/~mpc163/Courses/SM20/Math152/Worksheets_HTML/Math152_Sequences_Worksheet.html",
          "number": "Learning Problems 1",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "$\\frac{n^2-5n}{\\sqrt{3n^4+4n+2}}$ dizisinin limitini bul."
        ],
        "steps": [
          "Payda kök içinde $n^4$ mertebesinde görünür, fakat kök alındığında baskın büyüklük $n^2$’dir. Pay ve paydayı $n^2$’ye böl.",
          "$$\\frac{n^2-5n}{\\sqrt{3n^4+4n+2}}=\\frac{1-5/n}{\\sqrt{3+4/n^3+2/n^4}}$$",
          "Kökte $\\sqrt{n^4}=n^2$ kullandık. Negatif üs içeren terimler sıfıra gider. Kök içi $3$’e yaklaştığından paydanın limiti sıfırdan farklıdır ve bölümün limit kuralı uygulanabilir."
        ],
        "answer": "$\\frac1{\\sqrt3}$."
      },
      {
        "number": 14,
        "title": "Faktöriyel içeren dizinin ilk beş terimi",
        "source": {
          "name": "Rutgers · MATH152, Worksheet 13",
          "url": "https://sites.math.rutgers.edu/~mpc163/Courses/SM20/Math152/Worksheets_HTML/Math152_Sequences_Worksheet.html",
          "number": "Learning Problems 3",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "$a_n=\\frac{n^2}{n!}$ dizisinin $n=1$’den başlayan ilk beş terimini yaz."
        ],
        "steps": [
          "$n!=1\\cdot2\\cdots n$ olduğundan her adımda paya $n^2$, paydaya o indise ait faktöriyel yazılır.",
          "$$a_1=\\frac11=1,\\qquad a_2=\\frac42=2,\\qquad a_3=\\frac96=\\frac32$$",
          "Sonraki faktöriyeller $4!=4\\cdot6=24$ ve $5!=5\\cdot24=120$ olur.",
          "$$a_4=\\frac{16}{24}=\\frac23,\\qquad a_5=\\frac{25}{120}=\\frac5{24}$$",
          "Sorudaki başlangıç indisi $1$ olduğu için bu beş terim $a_1$ ile $a_5$ arasındadır."
        ],
        "answer": "$1,\\ 2,\\ \\frac32,\\ \\frac23,\\ \\frac5{24}$."
      },
      {
        "number": 15,
        "title": "Sinüslü dizinin limitini sıkıştırmayla bulma",
        "source": {
          "name": "Rutgers · MATH152, Worksheet 13",
          "url": "https://sites.math.rutgers.edu/~mpc163/Courses/SM20/Math152/Worksheets_HTML/Math152_Sequences_Worksheet.html",
          "number": "Learning Problems 4",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "$\\frac{3n^2+5n-\\sin n}{4n^2+1}$ dizisinin limitini sıkıştırma kullanarak hesapla."
        ],
        "steps": [
          "Sinüsün değeri salınsa da büyüklüğü $1$ ile sınırlıdır. Önce pay ve paydayı $n^2$’ye böl.",
          "$$\\frac{3+5/n-\\sin n/n^2}{4+1/n^2}$$",
          "Salınımlı terimi iki sıfıra yaklaşan dizi arasına al.",
          "$$-\\frac1{n^2}\\le\\frac{\\sin n}{n^2}\\le\\frac1{n^2}$$",
          "Sıkıştırma Teoremi ile $\\sin n/n^2\\to0$. Böylece pay $3$’e ve payda $4$’e yaklaşır. Sinüsün tek başına limitini bilmemiz gerekmez."
        ],
        "answer": "$\\frac34$."
      },
      {
        "number": 16,
        "title": "Özyinelemeli dizide monotonluk, sınırlılık ve limit",
        "source": {
          "name": "IIT Kanpur · MTH101, Practice Problems 2",
          "url": "https://home.iitk.ac.in/~psraj/mth101/practice-problems/pp2.pdf",
          "number": "7(a)",
          "kind": "Yurt dışı · Alıştırma · EN",
          "answerURL": "https://home.iitk.ac.in/~psraj/mth101/practice-problems/pp2.pdf#page=2"
        },
        "prompt": [
          "$x_1=2$ ve $x_{n+1}=2-\\frac1{x_n}$ dizisinin sınırlı ve monoton olduğunu gösterip limitini bul."
        ],
        "steps": [
          "Alt sınır olarak $1$’i dene. $x_1>1$ ve $x_n>1$ ise $1/x_n<1$, dolayısıyla $x_{n+1}>1$. Bu tümevarım aynı zamanda tüm paydaların tanımlı olduğunu gösterir.",
          "$$x_{n+1}-x_n=2-\\frac1{x_n}-x_n=-\\frac{(x_n-1)^2}{x_n}<0$$",
          "Bu yüzden dizi azalır ve $1<x_n\\le2$ olur. Yakınsaklık sağlandıktan sonra özyineleme bağıntısında limite geçebiliriz. $L\\ge1$ olduğundan $1/L$ tanımlıdır.",
          "$$L=2-\\frac1L\\iff (L-1)^2=0$$",
          "İstersen sonucu doğrudan da kontrol edebilirsin. Bağıntı $x_{n+1}-1=(x_n-1)/x_n$ verir, dolayısıyla $1/(x_{n+1}-1)=1+1/(x_n-1)$. Buradan $x_n=1+1/n$ çıkar."
        ],
        "answer": "Dizi azalan ve sınırlıdır, limiti $1$’dir."
      },
      {
        "number": 17,
        "title": "Rasyonel dizide monotonluk ve sınırlılık",
        "source": {
          "name": "Lamar · More on Sequences",
          "url": "https://tutorial.math.lamar.edu/problems/calcii/moresequences.aspx",
          "number": "5",
          "kind": "Yurt dışı · Alıştırma · EN",
          "answerURL": "https://tutorial.math.lamar.edu/Solutions/CalcII/MoreSequences/Prob5.aspx"
        },
        "prompt": [
          "$a_n=\\frac{4-n}{2n+3}$, $n\\ge1$ dizisinin monotonluğunu ve alt-üst sınırlarını incele."
        ],
        "steps": [
          "Payı paydaya göre ayırmak işaret ve limit incelemesini kolaylaştırır.",
          "$$a_n=-\\frac12+\\frac{11}{2(2n+3)}$$",
          "İkinci terim pozitiftir ve $n$ arttıkça paydası büyüdüğü için kesin olarak azalır. Dolayısıyla bütün terimler $-\\frac12$’nin üzerindedir ve en büyük terim ilk terimdir.",
          "$$a_1=\\frac35,\\qquad a_n\\longrightarrow-\\frac12$$",
          "Dizi $-\\frac12$ değerine istediğimiz kadar yaklaşabildiğinden daha büyük bir sayı bütün terimlere alt sınır olamaz. Alt sınırların en büyüğü $-\\frac12$’dir ve bu değer hiçbir terimde alınmaz."
        ],
        "answer": "Azalan dizi. $-\\frac12<a_n\\le\\frac35$."
      },
      {
        "number": 70,
        "title": "Üstel toplamın n’inci kökünde Sıkıştırma Teoremi",
        "difficulty": "orta",
        "source": {
          "name": "IIT Kanpur · MTH101, Practice Problems 2",
          "url": "https://home.iitk.ac.in/~psraj/mth101/practice-problems/pp2.pdf",
          "number": "1(b)",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "$0<a<b$ olmak üzere $x_n=(a^n+b^n)^{1/n}$ dizisinin limitini Sıkıştırma Teoremiyle hesapla."
        ],
        "steps": [
          "$0<a<b$ koşulu her $n\\ge 1$ için $0<a^n<b^n$ verir. Bu eşitsizliğe $b^n$ ekleyerek $a^n+b^n$ toplamını büyük taban $b^n$ cinsinden iki yandan sınırla.",
          "$$b^n<a^n+b^n<b^n+b^n=2b^n$$",
          "Pozitif reel sayılarda $n$’inci kök alma artan bir işlem olduğundan eşitsizliklerin yönü korunur.",
          "$$b<(a^n+b^n)^{1/n}<2^{1/n}\\,b$$",
          "Üst sınırdaki $2^{1/n}$ için $2^{1/n}=1+t_n$ ($t_n>0$) yazarsak Bernoulli eşitsizliğiyle $2=(1+t_n)^n\\ge 1+nt_n$, yani $0<t_n\\le\\frac{1}{n}$ elde edilir; buradan $2^{1/n}\\to 1$ ve $2^{1/n}b\\to b$ olur.",
          "Alt sınır sabit $b$, üst sınır ise $b$’ye yakınsadığından Sıkıştırma Teoremi $x_n\\to b$ sonucunu verir."
        ],
        "answer": "$\\displaystyle\\lim_{n\\to\\infty}(a^n+b^n)^{1/n}=b$."
      },
      {
        "number": 71,
        "title": "Euler biçimine dönüştürerek (1 − 2/n)ⁿ dizisinin limiti",
        "difficulty": "orta",
        "source": {
          "name": "OpenStax · Calculus Vol. 2, §5.1",
          "url": "https://openstax.org/books/calculus-volume-2/pages/5-1-sequences",
          "number": "Exercise 49",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "L’Hôpital kuralı kullanmadan $a_n=\\left(1-\\frac{2}{n}\\right)^n$ dizisinin limitini temel Euler dönüşümüyle hesapla."
        ],
        "steps": [
          "$n\\ge 3$ için taban $1-\\frac{2}{n}=\\frac{n-2}{n}$ pozitiftir. İşareti artıya çevirmek için kesri ters çevirip $\\left(1+\\frac{1}{u}\\right)^u$ kalıbına yaklaştır.",
          "$$a_n=\\left(\\frac{n-2}{n}\\right)^n=\\frac{1}{\\left(\\frac{n}{n-2}\\right)^n}=\\frac{1}{\\left(1+\\frac{2}{n-2}\\right)^n}$$",
          "Şimdi $u_n=\\frac{n-2}{2}$ tanımla; böylece $n=2u_n+2$ ve $n\\to\\infty$ iken $u_n\\to+\\infty$ olur. Paydadaki kuvveti $u_n$ cinsinden ayır.",
          "$$a_n=\\frac{1}{\\left(1+\\frac{1}{u_n}\\right)^{2u_n+2}}=\\frac{1}{\\left[\\left(1+\\frac{1}{u_n}\\right)^{u_n}\\right]^2\\left(1+\\frac{1}{u_n}\\right)^2}$$",
          "$k_n=\\lfloor u_n\\rfloor$ tam sayısıyla $\\left(1+\\frac{1}{k_n+1}\\right)^{k_n}\\le\\left(1+\\frac{1}{u_n}\\right)^{u_n}\\le\\left(1+\\frac{1}{k_n}\\right)^{k_n+1}$ sıkıştırmasından $\\left(1+\\frac{1}{u_n}\\right)^{u_n}\\to e$ ve $\\left(1+\\frac{1}{u_n}\\right)^2\\to 1$ bulunur.",
          "Bölümün limit kuralıyla $a_n\\to\\frac{1}{e^2\\cdot 1}=e^{-2}$ elde edilir."
        ],
        "answer": "$e^{-2}=\\dfrac{1}{e^2}$."
      }
    ]
  },
  {
    "id": "fonksiyonlar",
    "title": "4. hafta · Fonksiyonlar ve grafikler",
    "label": "Fonksiyonlar",
    "questions": [
      {
        "number": 18,
        "title": "Köklü rasyonel fonksiyonun tanım kümesi",
        "source": {
          "name": "TOBB ETÜ · MAT103, 2016 Güz ara sınavı",
          "url": "https://matservis.etu.edu.tr/mat103/calismasorular/eskisinavlar/1617guz/1617guz-arasinav.pdf",
          "number": "1(b)",
          "kind": "Türkiye · Çıkmış sınav"
        },
        "prompt": [
          "$f(x)=\\sqrt{\\frac{5-x}{x+2}}$ fonksiyonunun reel tanım kümesini bul."
        ],
        "steps": [
          "Karekökün içi sıfır veya pozitif olmalı. Ayrıca payda sıfır olamaz. İşaretin değişebileceği noktalar payın kökü $5$ ve paydanın kökü $-2$’dir.",
          "$$\\frac{5-x}{x+2}\\ge 0,\\qquad x\\ne-2$$",
          "$x<-2$ iken pay pozitif, payda negatiftir. $-2<x<5$ iken ikisi de pozitiftir. $x>5$ iken pay negatif, payda pozitiftir. Bu yüzden yalnız ortadaki açık aralık uygun işaret taşır.",
          "$x=5$ için kökün içi $0$ olduğu için bu uç alınır. $x=-2$ için kesir tanımsız olduğu için bu uç açık kalır."
        ],
        "answer": "$(-2,5]$."
      },
      {
        "number": 19,
        "title": "Parabol grafiğinde yatay ve düşey öteleme",
        "source": {
          "name": "TOBB ETÜ · MAT103, 2016 Güz ara sınavı",
          "url": "https://matservis.etu.edu.tr/mat103/calismasorular/eskisinavlar/1617guz/1617guz-arasinav.pdf",
          "number": "2(a)",
          "kind": "Türkiye · Çıkmış sınav"
        },
        "prompt": [
          "$y=x^2$ grafiğinden hareketle $y=(x+1)^2-2$ grafiğini çiz."
        ],
        "steps": [
          "Kareyi sıfır yapan değer $x=-1$’dir. Bu nedenle yatay öteleme bir birim sola doğrudur. Dışarıdaki $-2$ bütün çıktıların iki birim azalması, yani düşeyde aşağı öteleme demektir.",
          "$$(u,u^2)\\longmapsto(u-1,u^2-2)$$",
          "Tepe noktası $(0,0)$’dan $(-1,-2)$’ye gider. Başlangıç grafiğindeki $u=\\pm1$ noktaları $(-2,-1)$ ve $(0,-1)$ olur. $u=\\pm2$ noktaları $(-3,2)$ ve $(1,2)$ olur.",
          "Bu noktaları kullanarak yukarı açılan parabolü çiz. Simetri ekseni $x=-1$’dir. İstersen yatay eksen kesişimlerini $(x+1)^2=2$ denklemiyle $x=-1\\pm\\sqrt2$ olarak doğrula."
        ],
        "answer": "Bir birim sola, iki birim aşağı ötelenen parabol. Tepe noktası $(-1,-2)$."
      },
      {
        "number": 20,
        "title": "Bileşke fonksiyonun ifadesi ve bir noktadaki türevi",
        "source": {
          "name": "TOBB ETÜ · MAT101, 2013–14 Güz 1. vize",
          "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1.pdf#page=1",
          "number": "2",
          "kind": "Türkiye · Çıkmış vize"
        },
        "prompt": [
          "$f(x)=\\sqrt{2x+1}$ ve $g(x)=3x+1$ için $F=f\\circ g$ ifadesini ve $F'(1)$ değerini bul."
        ],
        "steps": [
          "$f\\circ g$ ifadesinde önce $g$ uygulanır. $f$’nin içindeki her $x$ yerine $3x+1$ yazılır.",
          "$$F(x)=f(g(x))=\\sqrt{2(3x+1)+1}=\\sqrt{6x+3}$$",
          "Kök içinin negatif olmaması için $x\\ge-1/2$ gerekir. Türev alırken dış katman karekök, iç katman $6x+3$’tür. Zincir kuralına göre iç katmanın türevi $6$ çarpan olarak gelir.",
          "$$F'(x)=\\frac{6}{2\\sqrt{6x+3}}=\\frac3{\\sqrt{6x+3}}\\quad(x>-\\tfrac12)$$",
          "$x=1$ için kök $\\sqrt9=3$ olur."
        ],
        "answer": "$F(x)=\\sqrt{6x+3}$ ve $F'(1)=1$."
      },
      {
        "number": 21,
        "title": "Polinom ve köklü fonksiyonun iki sıradaki bileşkesi",
        "source": {
          "name": "UC Davis · Precalculus, Functions",
          "url": "https://www.math.ucdavis.edu/~marx/func1Pr1/func1Pr1.html",
          "number": "Pr 5",
          "kind": "Yurt dışı · Alıştırma · EN",
          "answerURL": "https://www.math.ucdavis.edu/~marx/func1Sol1/func1Sol1.html"
        },
        "prompt": [
          "$f(x)=x^2+4$ ve $g(x)=\\sqrt{2x-3}$ için $(f\\circ g)(x)$ ile $(g\\circ f)(x)$ ifadelerini bul."
        ],
        "steps": [
          "$f\\circ g$’de iç fonksiyon kareköktür. Önce $g(x)$’in tanımlı olması gerekir, yani $x\\ge3/2$.",
          "$$(f\\circ g)(x)=\\left(\\sqrt{2x-3}\\right)^2+4=2x+1$$",
          "Sadeleşmiş formülün tek başına bütün reel sayılarda tanımlı olması, özgün bileşkenin tanım kümesini genişletmez. Diğer sırada $f$ her reel sayı için tanımlıdır.",
          "$$(g\\circ f)(x)=\\sqrt{2(x^2+4)-3}=\\sqrt{2x^2+5}$$",
          "$2x^2+5\\ge5$ olduğundan ikinci bileşke tüm reel sayılarda tanımlıdır. İşlem sırası hem formülü hem de tanım kümesini değiştirmiştir."
        ],
        "answer": "$f\\circ g=2x+1$ ($x\\ge3/2$) ve $g\\circ f=\\sqrt{2x^2+5}$ ($x\\in\\mathbb R$)."
      },
      {
        "number": 22,
        "title": "Fonksiyonun tek veya çift oluşunu simetriyle ilişkilendirme",
        "source": {
          "name": "Rice / OpenStax · College Algebra 2e",
          "url": "https://openstax.org/books/college-algebra-2e/pages/3-5-transformation-of-functions",
          "number": "§3.5, 49",
          "kind": "Yurt dışı · Alıştırma · EN",
          "answerURL": "https://openstax.org/books/college-algebra-2e/pages/chapter-3"
        },
        "prompt": [
          "$h(x)=\\frac1x+3x$ fonksiyonunun tek veya çift oluşunu belirle. Sonucu grafik simetrisiyle ilişkilendir."
        ],
        "steps": [
          "Tanım kümesi $\\mathbb R\\setminus\\{0\\}$ sıfıra göre simetriktir. Yani $x$ tanım kümesindeyse $-x$ de oradadır. Bu, iki değeri kıyaslayabilmemizi sağlar.",
          "$$h(-x)=\\frac1{-x}+3(-x)=-\\frac1x-3x=-h(x)$$",
          "Bu özdeşlik her $x\\ne0$ için sağlandığından fonksiyon tektir. Grafikte $(x,h(x))$ noktasının karşılığı $(-x,-h(x))$ olur. Bu dönüşüm orijin etrafında $180^\\circ$ dönmeye karşılık gelir.",
          "Çift olsaydı $h(-x)=h(x)$ gerekirdi. Örneğin $h(1)=4$ ve $h(-1)=-4$ olduğundan bu koşul sağlanmaz."
        ],
        "answer": "Tek fonksiyon. Grafik orijine göre simetriktir."
      },
      {
        "number": 23,
        "title": "Belirli aralıkta sinüs ve kosinüs içeren denklemi çözme",
        "source": {
          "name": "Waterloo · MATH137, 2012 Güz vizesi",
          "url": "https://www.math.uwaterloo.ca/~snew/MATH137/Tests/Test.pdf#page=2",
          "number": "1(c)",
          "kind": "Yurt dışı · Çıkmış vize · EN",
          "answerURL": "https://www.math.uwaterloo.ca/~snew/MATH137/Tests/TestSoln.pdf"
        },
        "prompt": [
          "$0\\le x\\le2\\pi$ aralığında $\\sin(x-\\pi/6)=\\cos x$ denklemini çöz."
        ],
        "steps": [
          "Farkın sinüsünü aç. $\\cos(\\pi/6)=\\sqrt3/2$ ve $\\sin(\\pi/6)=1/2$ olduğundan",
          "$$\\frac{\\sqrt3}{2}\\sin x-\\frac12\\cos x=\\cos x \\iff \\sqrt3\\sin x=3\\cos x$$",
          "$\\cos x=0$ olsaydı $\\sin x=\\pm1$ olurdu ve son eşitlik sağlanmazdı. Bu yüzden $\\cos x$ ile güvenle bölebiliriz.",
          "$$\\tan x=\\sqrt3\\iff x=\\frac\\pi3+k\\pi,\\quad k\\in\\mathbb Z$$",
          "Tanjantın periyodu $\\pi$’dir. Aralıkta yalnız $k=0$ ve $k=1$ kalır."
        ],
        "answer": "$x=\\frac\\pi3$ veya $x=\\frac{4\\pi}3$."
      },
      {
        "number": 72,
        "title": "İki kat açı özdeşliğiyle ters trigonometrik bileşke değeri",
        "difficulty": "kolay",
        "source": {
          "name": "Waterloo · MATH137, 2012 Güz vizesi",
          "url": "https://www.math.uwaterloo.ca/~snew/MATH137/Tests/Test.pdf#page=2",
          "number": "1(b)",
          "kind": "Yurt dışı · Çıkmış vize · EN",
          "answerURL": "https://www.math.uwaterloo.ca/~snew/MATH137/Tests/TestSoln.pdf"
        },
        "prompt": [
          "$\\sin\\!\\left(2\\arctan\\!\\left(\\frac{1}{3}\\right)\\right)$ ifadesinin tam değerini hesapla."
        ],
        "steps": [
          "$\\theta=\\arctan\\!\\left(\\frac{1}{3}\\right)$ diyelim. $\\arctan$ değer kümesi $\\left(-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right)$ ve $\\frac{1}{3}>0$ olduğundan $\\theta\\in\\left(0,\\frac{\\pi}{2}\\right)$ birinci bölgededir ve $\\tan\\theta=\\frac{1}{3}$ olur.",
          "Karşı dik kenarı $1$, komşu dik kenarı $3$ olan dik üçgende hipotenüs $\\sqrt{1^2+3^2}=\\sqrt{10}$ bulunur. Birinci bölgede sinüs ve kosinüs pozitiftir.",
          "$$\\sin\\theta=\\frac{1}{\\sqrt{10}},\\qquad \\cos\\theta=\\frac{3}{\\sqrt{10}}$$",
          "İki kat açı özdeşliği $\\sin(2\\theta)=2\\sin\\theta\\cos\\theta$ uygulayarak tam değeri hesapla.",
          "$$\\sin\\!\\left(2\\arctan\\!\\left(\\frac{1}{3}\\right)\\right)=2\\cdot\\frac{1}{\\sqrt{10}}\\cdot\\frac{3}{\\sqrt{10}}=\\frac{6}{10}=\\frac{3}{5}$$"
        ],
        "answer": "$\\dfrac{3}{5}$."
      }
    ]
  },
  {
    "id": "limit",
    "title": "5. hafta · Limit",
    "label": "Limit",
    "questions": [
      {
        "number": 24,
        "title": "Köklü ifadenin sonsuzdaki limiti",
        "source": {
          "name": "TOBB ETÜ · MAT101, 2013–14 Güz 1. vize",
          "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1.pdf#page=3",
          "number": "5(a)",
          "kind": "Türkiye · Çıkmış vize"
        },
        "prompt": [
          "L’Hôpital kullanmadan $\\displaystyle\\lim_{x\\to+\\infty}\\frac{6x+3}{\\sqrt{x^2+10x}+2x}$ limitini hesapla."
        ],
        "steps": [
          "Pay ve paydanın başat terimleri $x$ mertebesindedir. $x$ pozitif yönde sonsuza gittiği için yeterince büyük $x$ için $\\sqrt{x^2}=x$ kullanabiliriz.",
          "$$\\sqrt{x^2+10x}=x\\sqrt{1+10/x}$$",
          "Şimdi tüm pay ve paydayı $x$ ile böl. Kökün dışındaki $2x$ de $2$’ye dönüşür.",
          "$$\\frac{6x+3}{\\sqrt{x^2+10x}+2x}=\\frac{6+3/x}{\\sqrt{1+10/x}+2}$$",
          "$3/x$ ve $10/x$ sıfıra gider. Payda $1+2=3$’e yaklaştığı için limitte bölme yapılabilir. Negatif sonsuzda $\\sqrt{x^2}=|x|$ olduğu için aynı işaret adımını doğrudan uygulayamazdık."
        ],
        "answer": "$2$."
      },
      {
        "number": 25,
        "title": "Mutlak değerli ifadede sağ ve sol limit",
        "source": {
          "name": "TOBB ETÜ · MAT101, 2013–14 Güz 1. vize",
          "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1.pdf#page=3",
          "number": "5(b)",
          "kind": "Türkiye · Çıkmış vize"
        },
        "prompt": [
          "$\\displaystyle\\lim_{x\\to1}\\left(\\frac1{x-1}-\\frac1{|x-1|}\\right)$ için sağ ve sol limitleri karşılaştır."
        ],
        "steps": [
          "Sağdan yaklaşımda $x>1$ olduğundan $|x-1|=x-1$. İki kesir eşit ve fark her zaman sıfırdır.",
          "$$\\lim_{x\\to1^+}\\left(\\frac1{x-1}-\\frac1{|x-1|}\\right)=0$$",
          "Soldan yaklaşımda $|x-1|=-(x-1)$ olduğundan ikinci kesir $-1/(x-1)$ olur. Önündeki çıkarma işaretiyle iki aynı terim toplanır.",
          "$$\\lim_{x\\to1^-}\\frac2{x-1}=-\\infty$$",
          "Payda soldan sıfıra negatif değerlerle yaklaştığı için bölüm sınırsız şekilde azalır. Tek taraflı davranışlar farklıdır."
        ],
        "answer": "Sağ limit $0$, sol limit $-\\infty$. İki taraflı limit yoktur."
      },
      {
        "number": 26,
        "title": "Eşlenik ve trigonometrik limitin birlikte kullanımı",
        "source": {
          "name": "TOBB ETÜ · MAT101, 2013–14 Güz 1. vize",
          "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1.pdf#page=3",
          "number": "5(c)",
          "kind": "Türkiye · Çıkmış vize"
        },
        "prompt": [
          "L’Hôpital kullanmadan $\\displaystyle\\lim_{x\\to0}\\frac{\\sqrt{4+x^2}-\\sqrt{4-x^2}}{x\\sin x}$ limitini bul."
        ],
        "steps": [
          "Doğrudan yerine koyma $0/0$ verir. Paydaki iki kökün farkını yok etmek için kesri köklerin toplamıyla genişlet.",
          "$$\\big(\\sqrt{4+x^2}-\\sqrt{4-x^2}\\big)\\big(\\sqrt{4+x^2}+\\sqrt{4-x^2}\\big)=2x^2$$",
          "Sıfırın yakınında $x\\ne0$ iken bir $x$ sadeleşir. Kalan ifadeyi iki çarpana ayır.",
          "$$\\frac{2}{\\sqrt{4+x^2}+\\sqrt{4-x^2}}\\cdot\\frac{x}{\\sin x}$$",
          "İlk çarpan $2/(2+2)=1/2$’ye gider. Açı radyan cinsindeyken $\\sin x/x\\to1$ olduğundan ikinci çarpan $1$’e gider."
        ],
        "answer": "$\\frac12$."
      },
      {
        "number": 27,
        "title": "Doğrusal ifadenin limitini ε–δ ile kanıtlama",
        "source": {
          "name": "ODTÜ · MATH119, 2005–06 Güz 1. vize",
          "url": "https://users.metu.edu.tr/muhid/Calculus-First%20Term/Math%20119%202005-2006%20Fall%20MidTerm1.pdf",
          "number": "1(d)",
          "kind": "Türkiye · Çıkmış vize · EN"
        },
        "prompt": [
          "$f(x)=x/2$ ($x\\ne1$) ve $f(1)=1$ olsun. $\\lim_{x\\to0}f(x)=0$ eşitliğini $\\varepsilon$–$\\delta$ tanımıyla kanıtla."
        ],
        "steps": [
          "Verilen her $\\varepsilon>0$ için $0<|x|<\\delta$ koşulundan $|f(x)|<\\varepsilon$ sonucunu çıkarmalıyız. $x=1$’deki özel değeri dışarıda tutmak için $\\delta\\le1$ seç.",
          "$$|f(x)-0|=\\frac{|x|}{2}<\\frac{\\delta}{2}$$",
          "Sağ tarafın en fazla $\\varepsilon$ olması için $\\delta\\le 2\\varepsilon$ yeterlidir. İki ihtiyacı birleştirerek $\\delta=\\min(1,2\\varepsilon)$ seç.",
          "Artık $0<|x|<\\delta$ için $x\\ne1$ ve $|f(x)|<\\delta/2\\le\\varepsilon$ sağlanır. Bu, tanımdaki istenen koşuldur."
        ],
        "answer": "$\\delta=\\min(1,2\\varepsilon)$ seçimiyle limit $0$."
      },
      {
        "number": 28,
        "title": "Köklü ifadede eşlenikle limit hesaplama",
        "source": {
          "name": "Waterloo · MATH137, 2012 Güz vizesi",
          "url": "https://www.math.uwaterloo.ca/~snew/MATH137/Tests/Test.pdf#page=4",
          "number": "3(a)",
          "kind": "Yurt dışı · Çıkmış vize · EN",
          "answerURL": "https://www.math.uwaterloo.ca/~snew/MATH137/Tests/TestSoln.pdf"
        },
        "prompt": [
          "$\\displaystyle\\lim_{x\\to1}\\frac{\\sqrt{3x+1}-2}{x-1}$ limitini hesapla."
        ],
        "steps": [
          "$x=1$ yazınca pay ve payda birlikte sıfır olur. Kökün eşleniğiyle genişletirsek paydaki fark karelerin farkına dönüşür.",
          "$$\\frac{\\sqrt{3x+1}-2}{x-1}=\\frac{3x+1-4}{(x-1)(\\sqrt{3x+1}+2)}$$",
          "Pay $3(x-1)$’dir. Limitte $x$ hedefe yaklaşır ve $x\\ne1$ olduğu için $x-1$ çarpanı sadeleşebilir.",
          "$$\\frac{3}{\\sqrt{3x+1}+2}\\longrightarrow\\frac{3}{2+2}$$",
          "Sadeleşmiş ifadenin paydası hedefte sıfır olmadığı için son yerine koyma geçerlidir."
        ],
        "answer": "$\\frac34$."
      },
      {
        "number": 29,
        "title": "Mutlak değer içeren bir ifadede soldan limit",
        "source": {
          "name": "Waterloo · MATH137, 2012 Güz vizesi",
          "url": "https://www.math.uwaterloo.ca/~snew/MATH137/Tests/Test.pdf#page=4",
          "number": "3(b)",
          "kind": "Yurt dışı · Çıkmış vize · EN",
          "answerURL": "https://www.math.uwaterloo.ca/~snew/MATH137/Tests/TestSoln.pdf"
        },
        "prompt": [
          "$\\displaystyle\\lim_{x\\to2^-}\\frac{|x^2-3x+2|}{x-2}$ değerini bul."
        ],
        "steps": [
          "Mutlak değerin içini $(x-1)(x-2)$ olarak çarpanlarına ayır. $x$ soldan $2$’ye yaklaşırken $1<x<2$ alabiliriz. Bu aralıkta $x-1>0$ ve $x-2<0$ olduğu için çarpım negatiftir.",
          "$$|(x-1)(x-2)|=-(x-1)(x-2)$$",
          "$x\\ne2$ için bölme ve sadeleştirme yapılabilir.",
          "$$\\frac{-(x-1)(x-2)}{x-2}=-(x-1)\\longrightarrow-1$$",
          "Mutlak değer payı pozitif yapar. Payda solda negatif kaldığı için sonucun negatif çıkması tutarlıdır."
        ],
        "answer": "$-1$."
      },
      {
        "number": 30,
        "title": "Polinomun limitini ε–δ ile kanıtlama",
        "source": {
          "name": "Waterloo · MATH137, 2012 Güz vizesi",
          "url": "https://www.math.uwaterloo.ca/~snew/MATH137/Tests/Test.pdf#page=5",
          "number": "4(a)",
          "kind": "Yurt dışı · Çıkmış vize · EN",
          "answerURL": "https://www.math.uwaterloo.ca/~snew/MATH137/Tests/TestSoln.pdf"
        },
        "prompt": [
          "$\\displaystyle\\lim_{x\\to2}(x^2-x-3)=-1$ olduğunu $\\varepsilon$–$\\delta$ tanımıyla göster."
        ],
        "steps": [
          "Hedeften sapmayı çarpanlarına ayır. Bu adım $|x-2|$’yi açıkça ortaya çıkarır.",
          "$$|(x^2-x-3)-(-1)|=|x^2-x-2|=|x-2||x+1|$$",
          "$|x-2|<1$ seçersek $1<x<3$ ve $|x+1|<4$ olur. Böylece sapma $4|x-2|$ ile üstten sınırlanır.",
          "Her $\\varepsilon>0$ için $\\delta=\\min(1,\\varepsilon/4)$ al. $0<|x-2|<\\delta$ ise",
          "$$|x-2||x+1|<4|x-2|<4\\delta\\le\\varepsilon$$",
          "İlk kısıtlama değişken çarpanı kontrol eder, ikinci kısıtlama istenen hata payını sağlar."
        ],
        "answer": "$\\delta=\\min(1,\\varepsilon/4)$ ile limit $-1$."
      },
      {
        "number": 31,
        "title": "Rasyonel ifadede sağdan sonsuz limit",
        "source": {
          "name": "Washington · MATH124, 2012 Güz 1. vize A",
          "url": "https://sites.math.washington.edu/~conroy/m124-general/exams/aut2012/mt01a-math124-aut2012.pdf#page=2",
          "number": "1(b)",
          "kind": "Yurt dışı · Çıkmış vize · EN"
        },
        "prompt": [
          "$\\displaystyle\\lim_{x\\to3^+}\\frac{1-x}{x^2-9}$ değerini belirle."
        ],
        "steps": [
          "Payda $(x-3)(x+3)$ biçiminde ayrılır. $x>3$ iken iki çarpan da pozitiftir. $x-3$ sıfıra yaklaşır, $x+3$ ise yaklaşık $6$ kalır.",
          "$$\\frac{1-x}{x^2-9}=\\frac{1-x}{x+3}\\cdot\\frac1{x-3}$$",
          "İlk çarpan $-2/6=-1/3$’e gider. Dolayısıyla $3$’ün yeterince yakın sağında bu çarpan, örneğin $-1/6$’dan küçüktür. İkinci çarpan pozitif ve sınırsız büyür.",
          "Her $M>0$ için ek olarak $0<x-3<1/(6M)$ alırsak tüm ifade $-1/[6(x-3)]<-M$ olur. Bu, negatif sonsuz davranışını gerekçelendirir."
        ],
        "answer": "$-\\infty$."
      },
      {
        "number": 32,
        "title": "Sıkıştırma Teoremi ile sonsuzda limit",
        "source": {
          "name": "UC Davis · Sample Midterm Exam 2",
          "url": "https://math.ucdavis.edu/~calculus/exams/mt1/mt1.html",
          "number": "4(c)",
          "kind": "Yurt dışı · Örnek vize · EN",
          "answerURL": "https://math.ucdavis.edu/~calculus/exams/mt1sol/mt1sol.html"
        },
        "prompt": [
          "$\\displaystyle\\lim_{x\\to+\\infty}\\frac{\\cos x}{x^2-\\sin x}$ limitini bul."
        ],
        "steps": [
          "$x>1$ için $x^2-\\sin x\\ge x^2-1>0$. Payın mutlak değeri en fazla $1$ olduğundan",
          "$$0\\le\\left|\\frac{\\cos x}{x^2-\\sin x}\\right|\\le\\frac1{x^2-1}$$",
          "Sağdaki rasyonel ifade sıfıra gider. Sıkıştırma Teoremi mutlak değerin de sıfıra gittiğini verir. İfadenin mutlak değeri sıfıra yaklaştığında ifade de sıfıra yaklaşır.",
          "Paydaki kosinüsün salınması sorun yaratmaz, çünkü kesrin tamamı küçülen bir üst sınırın içinde kalır."
        ],
        "answer": "$0$."
      },
      {
        "number": 33,
        "title": "İki sinüsün oranında trigonometrik limit",
        "source": {
          "name": "Lamar · Differentiation of Trig Functions",
          "url": "https://tutorial.math.lamar.edu/problems/calci/difftrigfcns.aspx",
          "number": "2",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "$\\displaystyle\\lim_{\\alpha\\to0}\\frac{\\sin(12\\alpha)}{\\sin(5\\alpha)}$ limitini hesapla."
        ],
        "steps": [
          "Standart $\\sin u/u$ limitini uygulamak için her sinüsü kendi iç açısıyla eşleştir.",
          "$$\\frac{\\sin(12\\alpha)}{\\sin(5\\alpha)}=\\frac{\\sin(12\\alpha)}{12\\alpha}\\cdot\\frac{12}{5}\\cdot\\frac{5\\alpha}{\\sin(5\\alpha)}$$",
          "$\\alpha$ sıfıra giderken $12\\alpha$ ve $5\\alpha$ da sıfıra gider. Radyan cinsinden ölçümle ilk çarpan $1$’e gider. Son çarpan, limiti $1$ olan bir ifadenin tersidir ve onun da limiti $1$’dir.",
          "Ortadaki $12/5$ katsayısı, iç açılardaki ölçek farkından gelir."
        ],
        "answer": "$\\frac{12}{5}$."
      },
      {
        "number": 73,
        "title": "Eşlenik ve temel sinüs limiti ile kosinüslü 0/0 limiti",
        "difficulty": "kolay",
        "source": {
          "name": "Lamar · Calculus I §3.5",
          "url": "https://tutorial.math.lamar.edu/Problems/CalcI/DiffTrigFcns.aspx",
          "number": "3",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "L’Hôpital kuralı kullanmadan $\\displaystyle\\lim_{x\\to 0}\\frac{\\cos(4x)-1}{x}$ limitini hesapla."
        ],
        "steps": [
          "$x=0$ yerine konduğunda $\\frac{\\cos 0-1}{0}=\\frac{0}{0}$ belirsizliği çıkar. $0$ civarında $\\cos(4x)+1\\ne 0$ olduğundan kesri $\\cos(4x)+1$ eşleniğiyle genişlet.",
          "$$\\frac{\\cos(4x)-1}{x}=\\frac{\\cos^2(4x)-1}{x\\bigl(\\cos(4x)+1\\bigr)}=\\frac{-\\sin^2(4x)}{x\\bigl(\\cos(4x)+1\\bigr)}$$",
          "Temel $\\lim_{u\\to 0}\\frac{\\sin u}{u}=1$ limitini $u=4x$ için kullanabilecek biçimde pay ve paydayı $4$ ile dengeleyerek iki çarpana ayır.",
          "$$\\frac{-\\sin^2(4x)}{x\\bigl(\\cos(4x)+1\\bigr)}=-4\\cdot\\frac{\\sin(4x)}{4x}\\cdot\\frac{\\sin(4x)}{\\cos(4x)+1}$$",
          "$x\\to 0$ iken $4x\\to 0$ olduğundan $\\frac{\\sin(4x)}{4x}\\to 1$, $\\sin(4x)\\to 0$ ve $\\cos(4x)+1\\to 2$ olur.",
          "$$\\lim_{x\\to 0}\\frac{\\cos(4x)-1}{x}=-4\\cdot 1\\cdot\\frac{0}{2}=0$$"
        ],
        "answer": "$0$."
      },
      {
        "number": 74,
        "title": "Artı ve eksi sonsuzda köklü kesrin iki farklı limiti",
        "difficulty": "orta",
        "source": {
          "name": "OpenStax · Calculus Vol. 1, §4.6",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-6-limits-at-infinity-and-asymptotes",
          "number": "Example 4.26",
          "kind": "Yurt dışı · Ders örneği · EN"
        },
        "prompt": [
          "$\\displaystyle\\lim_{x\\to+\\infty}\\frac{3x-2}{\\sqrt{4x^2+5}}$ ve $\\displaystyle\\lim_{x\\to-\\infty}\\frac{3x-2}{\\sqrt{4x^2+5}}$ limitlerini hesapla."
        ],
        "steps": [
          "$x\\ne 0$ için paydadaki kökten $x^2$ çarpanını dışarı alırken mutlak değer kuralı $\\sqrt{x^2}=|x|$ mutlaka korunmalıdır.",
          "$$\\frac{3x-2}{\\sqrt{4x^2+5}}=\\frac{x(3-2/x)}{|x|\\sqrt{4+5/x^2}}=\\frac{x}{|x|}\\cdot\\frac{3-2/x}{\\sqrt{4+5/x^2}}$$",
          "$x\\to+\\infty$ iken $x>0$ olduğundan $|x|=x$ ve $\\frac{x}{|x|}=1$ olur. $2/x\\to 0$ ve $5/x^2\\to 0$ kullanılarak ilk limit bulunur.",
          "$$\\lim_{x\\to+\\infty}\\frac{3x-2}{\\sqrt{4x^2+5}}=1\\cdot\\frac{3-0}{\\sqrt{4+0}}=\\frac{3}{2}$$",
          "$x\\to-\\infty$ iken $x<0$ olduğundan $|x|=-x$ ve $\\frac{x}{|x|}=-1$ gelir. Bu işaret değişikliği negatif sonsuzdaki limiti ters çevirir.",
          "$$\\lim_{x\\to-\\infty}\\frac{3x-2}{\\sqrt{4x^2+5}}=(-1)\\cdot\\frac{3-0}{\\sqrt{4+0}}=-\\frac{3}{2}$$"
        ],
        "answer": "$x\\to+\\infty$ için $+\\dfrac{3}{2}$, $x\\to-\\infty$ için $-\\dfrac{3}{2}$."
      }
    ]
  },
  {
    "id": "sureklilik",
    "title": "6. hafta · Süreklilik ve türevlenebilirlik",
    "label": "Süreklilik",
    "questions": [
      {
        "number": 34,
        "title": "Parçalı fonksiyonun grafiğini çizip sürekliliği inceleme",
        "source": {
          "name": "TOBB ETÜ · MAT103, 2016 Güz ara sınavı",
          "url": "https://matservis.etu.edu.tr/mat103/calismasorular/eskisinavlar/1617guz/1617guz-arasinav.pdf",
          "number": "3(b)",
          "kind": "Türkiye · Çıkmış sınav"
        },
        "prompt": [
          "Aşağıdaki fonksiyonun grafiğini çiz ve $x=1$’deki sürekliliğini incele.",
          "$$f(x)=\\begin{cases}x-1,&x<1,\\\\x^2+1,&x\\ge1.\\end{cases}$$"
        ],
        "steps": [
          "Önce her formülü yalnız kendi aralığında çiz. $x<1$ tarafı, $(0,-1)$ noktasından geçen eğimi $1$ olan doğrudur. $(1,0)$ bu parçaya ait olmadığı için açık nokta koy.",
          "$x\\ge1$ tarafı, $y=x^2+1$ parabolünün sağdaki parçasıdır. $x=1$ bu parçaya dahil olduğundan $(1,2)$ dolu noktadır. Örneğin $(2,5)$ de bu parçanın üzerindedir.",
          "$$\\lim_{x\\to1^-}f(x)=0,\\qquad \\lim_{x\\to1^+}f(x)=2,\\qquad f(1)=2$$",
          "Sol ve sağ limit eşit olmadığından iki taraflı limit yoktur. Noktanın değeri sağ limite eşit olsa bile bu durum iki taraflı süreklilik için yeterli değildir."
        ],
        "answer": "$x=1$’de sıçrama süreksizliği vardır."
      },
      {
        "number": 35,
        "title": "Parçalı fonksiyonu sürekli yapan iki parametre ve grafik",
        "source": {
          "name": "TOBB ETÜ · MAT101, 2013–14 Güz 1. vize",
          "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1.pdf#page=4",
          "number": "6(a)",
          "kind": "Türkiye · Çıkmış vize"
        },
        "prompt": [
          "Aşağıdaki fonksiyonu sürekli yapan $a,b$ değerlerini bul ve o durumdaki grafiği çiz.",
          "$$f(x)=\\begin{cases}x+1,&x<1,\\\\\\frac1x+a,&1\\le x<3,\\\\\\sqrt{x-3}+b,&x\\ge3.\\end{cases}$$"
        ],
        "steps": [
          "Üç formül de kendi aralığının içinde süreklidir. Eşleşmeyi kontrol edeceğimiz noktalar $1$ ve $3$’tür. $x=1$’de sol parça $2$’ye yaklaşır. Orta parça hem sağ limiti hem de fonksiyon değerini $1+a$ olarak verir.",
          "$$2=1+a\\implies a=1$$",
          "$x=3$’te orta parçanın sol limiti $1/3+1=4/3$’tür. Son parçanın başlangıç değeri ve sağ limiti $b$’dir.",
          "$$\\frac13+1=b\\implies b=\\frac43$$",
          "Grafikte doğrusal parça $(1,2)$’ye kadar yükselir. Orta parça $(1,2)$’den $(3,4/3)$’e doğru azalır. Karekök parçası $(3,4/3)$’ten başlayarak yükselir. İki birleşim noktası grafikte doludur ve komşu parçaların uçları aynı yüksekliğe gelir."
        ],
        "answer": "$a=1,\\quad b=\\frac43$."
      },
      {
        "number": 36,
        "title": "Ara Değer Teoremi ve artanlıkla kökün varlığı ve tekliği",
        "source": {
          "name": "ODTÜ · MATH119, 2005–06 Güz 1. vize",
          "url": "https://users.metu.edu.tr/muhid/Calculus-First%20Term/Math%20119%202005-2006%20Fall%20MidTerm1.pdf",
          "number": "4(a–b)",
          "kind": "Türkiye · Çıkmış vize · EN"
        },
        "prompt": [
          "$x^5+15x+1=0$ denkleminin tek bir reel çözümü olduğunu kanıtla."
        ],
        "steps": [
          "$f(x)=x^5+15x+1$ bir polinom olduğundan $\\mathbb R$ üzerinde süreklidir. Bir kök yakalamak için zıt işaretli iki değer ara.",
          "$$f(-1)=-1-15+1=-15<0,\\qquad f(0)=1>0$$",
          "Ara Değer Teoremi, sürekli fonksiyonun $-15$ ile $1$ arasındaki $0$ değerini $(-1,0)$ içinde almasını sağlar. Bu adım en az bir kök olduğunu kanıtlar.",
          "$$f'(x)=5x^4+15\\ge15>0$$",
          "Türev her yerde pozitif olduğundan $f$ tüm reel eksende kesin artandır. İki farklı $x$ aynı $0$ değerini veremez. Böylece en fazla bir kök olduğunu da göstermiş oluruz."
        ],
        "answer": "Tek reel kök vardır ve $(-1,0)$ aralığındadır."
      },
      {
        "number": 37,
        "title": "Parçalı fonksiyonu her noktada türevlenebilir yapan parametreler",
        "source": {
          "name": "TOBB ETÜ · MAT101, 2013–14 Güz 1. vize telafisi",
          "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1_telafi.pdf#page=4",
          "number": "4",
          "kind": "Türkiye · Çıkmış vize"
        },
        "prompt": [
          "Aşağıdaki fonksiyonun her noktada türevlenebilmesi için $a,c$ değerlerini bul.",
          "$$f(x)=\\begin{cases}ax^3+x^2+c,&x<2,\\\\\\sqrt{x-1},&x\\ge2.\\end{cases}$$"
        ],
        "steps": [
          "Her formül kendi aralığının içinde türevlenebilir. Birleşim noktası $2$’de türevlenebilirlik önce süreklilik gerektirir. Sol limit $8a+4+c$, sağ parça ve nokta değeri $\\sqrt{2-1}=1$’dir.",
          "$$8a+4+c=1$$",
          "Süreklilik sağlandıktan sonra her iki formülün $2$’ye uzatılmış hâlinin türevini karşılaştırabiliriz. Sol formülün türevi $3ax^2+2x$, sağın türevi $1/(2\\sqrt{x-1})$’dir.",
          "$$12a+4=\\frac12\\implies a=-\\frac7{24}$$",
          "Bunu süreklilik koşulunda kullanınca $c=1-4-8a=-2/3$ olur. Bu değerlerle iki parça aynı yükseklikte birleşir ve sol-sağ fark bölümlerinin limiti $1/2$’dir. Böylece iki koşul birlikte yeterlidir."
        ],
        "answer": "$a=-\\frac7{24},\\quad c=-\\frac23$."
      },
      {
        "number": 38,
        "title": "Parçalı fonksiyonun ayrım noktasını süreklilikten belirleme",
        "source": {
          "name": "Washington · MATH124, 2012 Güz 1. vize A",
          "url": "https://sites.math.washington.edu/~conroy/m124-general/exams/aut2012/mt01a-math124-aut2012.pdf#page=5",
          "number": "4",
          "kind": "Yurt dışı · Çıkmış vize · EN"
        },
        "prompt": [
          "Hangi $k$ değeri için aşağıdaki fonksiyon bütün reel sayılarda süreklidir?",
          "$$g(x)=\\begin{cases}3x-2,&x\\le k,\\\\4-x,&x>k.\\end{cases}$$"
        ],
        "steps": [
          "Her iki parça doğrusaldır. Kendi aralıklarında süreklilikleri hazır olduğundan yalnız $x=k$ birleşimini incele.",
          "$$\\lim_{x\\to k^-}g(x)=g(k)=3k-2,\\qquad \\lim_{x\\to k^+}g(x)=4-k$$",
          "Sol parçanın eşitliği içermesi $g(k)$’nin hangi formülle hesaplanacağını belirler. Süreklilik için sağ limitin de bu değere eşit olması gerekir.",
          "$$3k-2=4-k\\iff 4k=6$$",
          "$k=3/2$ yazınca iki taraf da $5/2$ verir. Bu nedenle aralık boyunca başka bir koşul kalmaz."
        ],
        "answer": "$k=\\frac32$."
      },
      {
        "number": 39,
        "title": "Ara Değer Teoremi ile kök varlığını gösterme",
        "source": {
          "name": "UC Davis · Sample Midterm Exam 2",
          "url": "https://math.ucdavis.edu/~calculus/exams/mt1/mt1.html",
          "number": "5(b)",
          "kind": "Yurt dışı · Örnek vize · EN",
          "answerURL": "https://math.ucdavis.edu/~calculus/exams/mt1sol/mt1sol.html"
        },
        "prompt": [
          "$f(x)=x^2+2\\tan x-2$ fonksiyonunun en az bir kökü olduğunu göster."
        ],
        "steps": [
          "Ara Değer Teoremi için hem sürekliliğin hem işaret değişiminin olduğu bir aralık seç. $[0,\\pi/4]$ uygundur, çünkü bu aralıkta $\\cos x\\ne0$ ve dolayısıyla $\\tan x$ süreklidir.",
          "$$f(0)=-2,\\qquad f(\\pi/4)=\\left(\\frac\\pi4\\right)^2+2\\cdot1-2=\\frac{\\pi^2}{16}>0$$",
          "$0$, uçlardaki fonksiyon değerlerinin tam arasındadır. Bu yüzden teorem $(0,\\pi/4)$ içinde $f(c)=0$ olan bir $c$ bulunduğunu söyler.",
          "Yalnız işaret değişimini göstermek yeterli olmazdı. Arada tanımsız bir nokta olup olmadığını da kontrol etmek gerekir."
        ],
        "answer": "En az bir kök $\\left(0,\\frac\\pi4\\right)$ aralığındadır."
      },
      {
        "number": 40,
        "title": "Sürekli olup belirli bir noktada türevlenmeyen örnek verme",
        "source": {
          "name": "UC Davis · Sample Midterm Exam 2",
          "url": "https://math.ucdavis.edu/~calculus/exams/mt1/mt1.html",
          "number": "7",
          "kind": "Yurt dışı · Örnek vize · EN",
          "answerURL": "https://math.ucdavis.edu/~calculus/exams/mt1sol/mt1sol.html"
        },
        "prompt": [
          "$x=1$’de sürekli olan ve aynı noktada türevi bulunmayan bir fonksiyon örneği ver."
        ],
        "steps": [
          "Bir köşe oluşturmak için $f(x)=|x-1|$ seç. $x\\to1$ iken mutlak değer $0$’a yaklaşır ve $f(1)=0$. Dolayısıyla süreklilik koşulu sağlanır.",
          "Türev için $x=1+h$ yaz ve $h\\ne0$ iken fark bölümüne bak.",
          "$$\\frac{f(1+h)-f(1)}h=\\frac{|h|}h=\\begin{cases}1,&h>0,\\\\-1,&h<0.\\end{cases}$$",
          "Sağdan eğim $1$, soldan eğim $-1$’dir. İki tek taraflı türev farklı olduğu için birleşimde türev yoktur. Grafik bir V oluşturur ve iki kol $(1,0)$ noktasında birbirine değdiği için süreklidir."
        ],
        "answer": "$f(x)=|x-1|$ istenen örnektir."
      },
      {
        "number": 75,
        "title": "Parçalı fonksiyonu birleşim noktasında sürekli ve türevlenebilir yapma",
        "difficulty": "orta",
        "source": {
          "name": "OpenStax · Calculus Vol. 1, §3.2",
          "url": "https://openstax.org/books/calculus-volume-1/pages/3-2-the-derivative-as-a-function",
          "number": "Example 3.14",
          "kind": "Yurt dışı · Ders örneği · EN"
        },
        "prompt": [
          "Aşağıdaki parçalı fonksiyonun $x=-10$ noktasında hem sürekli hem de türevlenebilir olması için $b$ ve $c$ değerlerini bul.",
          "$$f(x)=\\begin{cases}\\dfrac{1}{10}x^2+bx+c,&x<-10,\\\\-\\dfrac{1}{4}x+\\dfrac{5}{2},&x\\ge -10.\\end{cases}$$"
        ],
        "steps": [
          "Bir noktada türevlenebilirlik için önce süreklilik sağlanmalıdır. $x=-10$ noktasındaki sağ limit ve fonksiyon değerini ikinci parçadan hesapla.",
          "$$f(-10)=\\lim_{x\\to -10^+}f(x)=-\\frac{1}{4}(-10)+\\frac{5}{2}=\\frac{5}{2}+\\frac{5}{2}=5$$",
          "Sol limiti ilk parçadan hesaplayıp sağ limite eşitle.",
          "$$\\lim_{x\\to -10^-}f(x)=\\frac{1}{10}(-10)^2+b(-10)+c=10-10b+c=5\\implies c=10b-5$$",
          "Süreklilik sağlandığında iki parçanın tek taraflı türevleri $x=-10$ noktasında eşit olmalıdır. $x<-10$ için $f'(x)=\\frac{1}{5}x+b$ ve $x>-10$ için $f'(x)=-\\frac{1}{4}$ olur.",
          "$$\\frac{1}{5}(-10)+b=-\\frac{1}{4}\\implies -2+b=-\\frac{1}{4}\\implies b=\\frac{7}{4}$$",
          "Bulunan $b=\\frac{7}{4}$ değerini süreklilik denkleminde yerine koyarak $c$’yi bul ve kontrol et.",
          "$$c=10\\cdot\\frac{7}{4}-5=\\frac{35}{2}-\\frac{10}{2}=\\frac{25}{2}$$"
        ],
        "answer": "$b=\\dfrac{7}{4}$ ve $c=\\dfrac{25}{2}$."
      }
    ]
  },
  {
    "id": "turev",
    "title": "6–7. hafta · Türev ve uygulamaları",
    "label": "Türev",
    "questions": [
      {
        "number": 41,
        "title": "Parabolün teğeti ve normali, eğimin tanımdan bulunması",
        "source": {
          "name": "Ondokuz Mayıs · 11. hafta ders notu",
          "url": "https://avys.omu.edu.tr/storage/app/public/yoner/132937/11.Hafta.pdf",
          "number": "Örnek 4.7",
          "kind": "Türkiye · Ders örneği"
        },
        "prompt": [
          "$y=x^2$ parabolünün $(1,1)$ noktasındaki teğetini ve normalini bul. Teğet eğimini limit tanımından hesapla."
        ],
        "steps": [
          "Teğet eğimi, sabit noktayla hareketli nokta arasındaki kiriş eğiminin limitidir. $h\\ne0$ için",
          "$$\\frac{f(1+h)-f(1)}h=\\frac{(1+h)^2-1}h=\\frac{2h+h^2}h=2+h$$",
          "$h\\to0$ iken bu eğim $2$ olur. Teğet $(1,1)$’den geçtiği için nokta-eğim biçimi $y-1=2(x-1)$’dir.",
          "Normal de aynı noktadan geçer ve teğete diktir. Sonlu, sıfırdan farklı iki dik doğrunun eğim çarpımı $-1$ olduğundan normal eğimi $-1/2$’dir.",
          "$$y-1=-\\tfrac12(x-1)$$"
        ],
        "answer": "Teğet $y=2x-1$. Normal $y=-\\frac12x+\\frac32$."
      },
      {
        "number": 42,
        "title": "Kapalı eğrinin verilen noktadaki teğeti",
        "source": {
          "name": "TOBB ETÜ · MAT101, 2013–14 Güz 1. vize",
          "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_1.pdf#page=2",
          "number": "4",
          "kind": "Türkiye · Çıkmış vize"
        },
        "prompt": [
          "$x^2+2xy-y^2+x=1$ eğrisinin $(2,-1)$ noktasındaki teğet denklemini bul."
        ],
        "steps": [
          "Önce noktayı doğrula. Sol taraf $4-4-1+2=1$ çıkar. Eğri $y$’yi açık biçimde vermediği için $y=y(x)$ kabul edip her iki tarafı $x$’e göre türevle.",
          "$$2x+2(y+xy')-2yy'+1=0$$",
          "$2xy$ için çarpım kuralı, $y^2$ için zincir kuralı kullanıldı. $y'$ terimlerini bir tarafa topla.",
          "$$(2x-2y)y'=-(2x+2y+1)$$",
          "$(2,-1)$ noktasında katsayı $6$, sağ taraf $-3$ olur. Teğetin eğimi $-1/2$’dir. Nokta-eğim denkleminde verilen noktayı kullan."
        ],
        "answer": "$y+1=-\\frac12(x-2)$, yani $y=-\\frac x2$."
      },
      {
        "number": 43,
        "title": "Trigonometrik bileşkede zincir ve bölüm kuralları",
        "source": {
          "name": "ODTÜ · MATH119, 2005–06 Güz 1. vize",
          "url": "https://users.metu.edu.tr/muhid/Calculus-First%20Term/Math%20119%202005-2006%20Fall%20MidTerm1.pdf",
          "number": "3(b)",
          "kind": "Türkiye · Çıkmış vize · EN"
        },
        "prompt": [
          "$\\tan\\left(\\frac{\\cos x}{x}\\right)$ ifadesinin türevini hesapla."
        ],
        "steps": [
          "Dış fonksiyon $\\tan u$, iç fonksiyon $u(x)=\\cos x/x$’tir. Zincir kuralıyla dış türev $\\sec^2(u)$, iç türevle çarpılır.",
          "İç fonksiyonda payın türevi $-\\sin x$, paydanın türevi $1$’dir. Bölüm kuralında ilk çarpım payın türeviyle başlar.",
          "$$u'(x)=\\frac{x(-\\sin x)-(\\cos x)\\cdot1}{x^2}$$",
          "İç türevi yerine koyunca",
          "$$\\frac{d}{dx}\\tan\\left(\\frac{\\cos x}{x}\\right)=-\\sec^2\\left(\\frac{\\cos x}{x}\\right)\\frac{x\\sin x+\\cos x}{x^2}$$",
          "Formül $x\\ne0$ ve $\\cos(\\cos x/x)\\ne0$ olan noktalarda geçerlidir. İkinci koşul dıştaki tanjantın tanımlı olmasını sağlar."
        ],
        "answer": "$-\\dfrac{x\\sin x+\\cos x}{x^2}\\sec^2\\!\\left(\\dfrac{\\cos x}{x}\\right)$."
      },
      {
        "number": 44,
        "title": "Karekökü lineerleştirme veya diferansiyelle yaklaşık hesaplama",
        "source": {
          "name": "TOBB ETÜ · MAT101, 2014–15 Güz ara sınavı",
          "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1415guz/vize_cozum.pdf#page=2",
          "number": "2(a)",
          "kind": "Türkiye · Çıkmış sınav"
        },
        "prompt": [
          "$\\sqrt{9{,}2}$ değerini lineerleştirme veya diferansiyel yardımıyla yaklaşık hesapla."
        ],
        "steps": [
          "$f(x)=\\sqrt x$ ve $a=9$ seç. $9$, hedefe yakın bir tam karedir. Hem $f(9)=3$ hem de $f'(9)=1/(2\\sqrt9)=1/6$ kolayca hesaplanır.",
          "$$L(x)=f(9)+f'(9)(x-9)=3+\\frac{x-9}{6}$$",
          "Girdideki değişim $9{,}2-9=0{,}2$’dir. Teğet yaklaşımı çıktının yaklaşık $0{,}2/6$ artacağını söyler.",
          "$$L(9{,}2)=3+\\frac{0{,}2}{6}=3+\\frac1{30}=\\frac{91}{30}$$",
          "Bu değerin biraz büyük olduğunu cebirle kontrol edebiliriz. $(91/30)^2=9{,}2+1/900$ olduğu için pozitif $91/30$, gerçek karekökten biraz büyüktür."
        ],
        "answer": "$\\sqrt{9{,}2}\\approx 3{,}0333$."
      },
      {
        "number": 45,
        "title": "Bölüm kuralıyla türev ve azalan aralıkları belirleme",
        "source": {
          "name": "TOBB ETÜ · MAT101, 2014–15 Güz ara sınavı",
          "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1415guz/vize_cozum.pdf#page=4",
          "number": "4(b)",
          "kind": "Türkiye · Çıkmış sınav"
        },
        "prompt": [
          "$f(x)=\\frac{x}{x^2-4}$ fonksiyonunun birinci türevini ve artan-azalan aralıklarını bul."
        ],
        "steps": [
          "Önce tanım kümesini ayır. Payda $x=\\pm2$’de sıfır olduğu için bu iki değer grafiği üç ayrı aralığa böler.",
          "$$f'(x)=\\frac{(x^2-4)\\cdot1-x(2x)}{(x^2-4)^2}=\\frac{-x^2-4}{(x^2-4)^2}$$",
          "Pay her zaman negatiftir. Payda, tanım kümesindeki her noktada pozitif bir karedir. Demek ki türev her üç aralıkta da negatiftir.",
          "Aralıkları ayrı ayrı yazmak önemlidir. Örneğin $f(-3)=-3/5$ ve $f(-1)=1/3$ olduğundan tanımsız noktanın iki yanına geçince azalanlık tüm birleşime taşınmaz."
        ],
        "answer": "$f'(x)=-\\dfrac{x^2+4}{(x^2-4)^2}$. Fonksiyon $(-\\infty,-2)$, $(-2,2)$ ve $(2,\\infty)$ aralıklarının her birinde azalır."
      },
      {
        "number": 46,
        "title": "Köklü fonksiyonun türevini limit tanımından bulma",
        "source": {
          "name": "Waterloo · MATH137, 2012 Güz vizesi",
          "url": "https://www.math.uwaterloo.ca/~snew/MATH137/Tests/Test.pdf#page=6",
          "number": "5(a)",
          "kind": "Yurt dışı · Çıkmış vize · EN",
          "answerURL": "https://www.math.uwaterloo.ca/~snew/MATH137/Tests/TestSoln.pdf"
        },
        "prompt": [
          "$x>0$ için $f(x)=1/\\sqrt{x}$ fonksiyonunun türevini limit tanımıyla bul."
        ],
        "steps": [
          "Sabit bir $x>0$ seç. Yeterince küçük $h$ için $x+h>0$ kalır. Fark bölümünü ortak paydada yaz.",
          "$$\\frac{f(x+h)-f(x)}h=\\frac{\\sqrt{x}-\\sqrt{x+h}}{h\\sqrt{x+h}\\sqrt{x}}$$",
          "Paydaki kök farkını eşlenikle çarpınca $x-(x+h)=-h$ olur. $h\\ne0$ olduğu için bu çarpan sadeleşir.",
          "$$-\\frac1{\\sqrt{x+h}\\sqrt{x}\\big(\\sqrt{x}+\\sqrt{x+h}\\big)}$$",
          "$h\\to0$ iken köklerin her biri $\\sqrt{x}$’e gider. Son payda $x\\cdot2\\sqrt{x}=2x^{3/2}$ olur. Sonucu kuvvet kuralıyla da kontrol edebilirsin."
        ],
        "answer": "$f'(x)=-\\frac1{2x^{3/2}}$."
      },
      {
        "number": 47,
        "title": "Kapalı verilen eğrinin bir noktadaki teğeti",
        "source": {
          "name": "MIT OCW · 18.01SC, 2010 Güz Exam 1",
          "url": "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/887263248c3f66128de1205f06993524_MIT18_01SCF10_exam1.pdf#page=2",
          "number": "2",
          "kind": "Yurt dışı · Yayımlanan sınav · EN",
          "answerURL": "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/0817fc547c8edd2c29172f670a4d1d66_MIT18_01SCF10_exam1sol.pdf"
        },
        "prompt": [
          "$x^{2/3}+y^{2/3}=4$ eğrisinin $(-\\sqrt{27},1)$ noktasındaki teğetini bul."
        ],
        "steps": [
          "Negatif $x$ için $x^{2/3}=(\\sqrt[3]{x})^2$ anlamındadır. $(-\\sqrt{27})^{2/3}=3$ ve $1^{2/3}=1$ olduğundan nokta eğri üzerindedir.",
          "$$\\frac23x^{-1/3}+\\frac23y^{-1/3}y'=0$$",
          "İkinci terimde $y$ bir $x$ fonksiyonu olduğundan zincir kuralıyla $y'$ gelir. İki koordinat da sıfırdan farklı olduğu için bu türev ifadeleri noktada tanımlıdır.",
          "$$y'=-\\frac{x^{-1/3}}{y^{-1/3}},\\qquad y'(-\\sqrt{27})=\\frac1{\\sqrt3}$$",
          "Çünkü $-\\sqrt{27}=-(\\sqrt3)^3$ ve küpkökü $-\\sqrt3$’tür. Son olarak noktayı ve eğimi doğru denklemine koy."
        ],
        "answer": "$y-1=\\frac1{\\sqrt3}(x+\\sqrt{27})$, yani $y=\\frac{x}{\\sqrt3}+4$."
      },
      {
        "number": 48,
        "title": "Trigonometrik bileşkenin dördüncü türevi",
        "source": {
          "name": "Lamar · Higher Order Derivatives",
          "url": "https://tutorial.math.lamar.edu/problems/calci/HigherOrderDerivatives.aspx",
          "number": "4",
          "kind": "Yurt dışı · Alıştırma · EN",
          "answerURL": "https://tutorial.math.lamar.edu/Solutions/CalcI/HigherOrderDerivatives/Prob4.aspx"
        },
        "prompt": [
          "$f(w)=7\\sin(w/3)+\\cos(1-2w)$ fonksiyonunun dördüncü türevini bul."
        ],
        "steps": [
          "Her türevde ilk terimin içinden $1/3$, ikinci terimin içinden $-2$ çarpanı gelir. İlk adımda kosinüsün kendi eksi işareti, iç türevin eksi işaretiyle birleşip artı verir.",
          "$$f'(w)=\\tfrac73\\cos(w/3)+2\\sin(1-2w)$$",
          "$$f''(w)=-\\tfrac79\\sin(w/3)-4\\cos(1-2w)$$",
          "$$f'''(w)=-\\tfrac7{27}\\cos(w/3)-8\\sin(1-2w)$$",
          "Son adımda ilk kosinüs türevinde iki eksi işaret birbirini götürür. İkinci terimdeki $-8$, iç türev $-2$ ile çarpılıp $16$ olur. Dört türev sonunda sinüs ve kosinüs türleri başlangıçtaki hâllerine döner."
        ],
        "answer": "$f^{(4)}(w)=\\frac7{81}\\sin(w/3)+16\\cos(1-2w)$."
      },
      {
        "number": 49,
        "title": "Polinom için diferansiyel dy ile gerçek değişim Δy’yi karşılaştırma",
        "source": {
          "name": "Lamar · Differentials",
          "url": "https://tutorial.math.lamar.edu/problems/calci/Differentials.aspx",
          "number": "5",
          "kind": "Yurt dışı · Alıştırma · EN",
          "answerURL": "https://tutorial.math.lamar.edu/Solutions/CalcI/Differentials/Prob5.aspx"
        },
        "prompt": [
          "$y=x^5-2x^3+7x$ için $x$ değeri $6$’dan $5{,}9$’a düşerken $dy$ ve $\\Delta y$ değerlerini hesapla."
        ],
        "steps": [
          "$\\Delta x=5{,}9-6=-0{,}1$. Gerçek değişim, yeni çıktıdan eski çıktıyı çıkararak bulunur.",
          "$$f(6)=7776-432+42=7386$$",
          "$$f(5{,}9)=7149{,}24299-410{,}758+41{,}3=6779{,}78499$$",
          "Dolayısıyla $\\Delta y=6779{,}78499-7386=-606{,}21501$. Diferansiyel için türevi başlangıç noktası $6$’da değerlendir ve $dx=\\Delta x$ al.",
          "$$f'(6)=5\\cdot6^4-6\\cdot6^2+7=6271,\\qquad dy=6271(-0{,}1)=-627{,}1$$",
          "Teğet yaklaşımı değişimin büyüklüğünü yaklaşık $20{,}885$ fazla tahmin eder. Bu fark, aralık boyunca eğimin değişmesinden gelir. $dy$ yalnız başlangıç eğimini kullanır."
        ],
        "answer": "$\\Delta y=-606{,}21501$ ve $dy=-627{,}1$."
      },
      {
        "number": 50,
        "title": "Türevin grafiğinden artan ve azalan aralıkları okuma",
        "source": {
          "name": "Lamar · The Shape of a Graph, Part I",
          "url": "https://tutorial.math.lamar.edu/problems/calci/ShapeofGraphPtI.aspx",
          "number": "3",
          "kind": "Yurt dışı · Alıştırma · EN",
          "answerURL": "https://tutorial.math.lamar.edu/Solutions/CalcI/ShapeofGraphPtI/Prob3.aspx"
        },
        "prompt": [
          "Verilen $f'$ grafiğinden $f$’nin artan ve azalan olduğu aralıkları belirle."
        ],
        "steps": [
          "Grafikteki yükseklikler $f$’nin eğimlerini verir. Bu yüzden eğrinin çizimde yukarı ya da aşağı gidişini değil, yatay eksenin hangi tarafında olduğunu oku.",
          "Grafik ekseni $-7$ ve $5$’te keser. $-2$’de eksene dokunur, fakat işaret değiştirmez. Böylece $f'>0$ aralıkları $(-7,-2)$ ve $(-2,5)$’tir. $f'<0$ aralıkları $(-\\infty,-7)$ ve $(5,\\infty)$’dir.",
          "$f$ iki pozitif türev aralığında da artar. Birleşim noktasındaki tek sıfır, artanlığı bozmaz. $f$ türevlenebilir olduğu için $-2$’de süreklidir. $-2$’nin solundaki değerler $f(-2)$’den küçük, sağındaki değerler büyüktür. Bu nedenle $f$ bütün $(-7,5)$ boyunca kesin artandır."
        ],
        "answer": "Artan bölge $(-7,5)$. Azalan bölgeler $(-\\infty,-7)$ ve $(5,\\infty)$."
      },
      {
        "number": 76,
        "title": "Düşey teğet ve türevsiz büküm noktası içeren f(x) = x − 3x¹/³ analizi",
        "difficulty": "zor",
        "source": {
          "name": "MIT OCW · 18.01SC, 2010 Güz Exam 2",
          "url": "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/exam-2/",
          "number": "Problem 3",
          "kind": "Yurt dışı · Yayımlanan sınav · EN",
          "answerURL": "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/resources/mit18_01scf10_exam2_sol/"
        },
        "prompt": [
          "$f(x)=x-3x^{1/3}$ fonksiyonunun artan–azalan aralıklarını, yerel ekstremumlarını, konkavlık yapısını, büküm noktasını ve $x=0$’daki teğet davranışını incele."
        ],
        "steps": [
          "Tek dereceli kök tüm reel sayılarda tanımlı olduğundan $D_f=\\mathbb R$’dir ve $f(-x)=-f(x)$ (tek fonksiyon). Birinci türevi $x\\ne 0$ için tek kesir biçiminde yaz.",
          "$$f'(x)=1-x^{-2/3}=\\frac{x^{2/3}-1}{x^{2/3}}$$",
          "Kritik noktalar: $f'(x)=0\\iff x^{2/3}=1\\iff x=\\pm 1$ ve $f'(x)$ tanımsız $\\iff x=0$ ($f(0)=0$ tanımlı!). $\\lim_{x\\to 0}f'(x)=-\\infty$ olduğundan $(0,0)$ noktasında düşey teğet vardır.",
          "Her $x\\ne 0$ için $x^{2/3}>0$ olduğundan işareti $x^{2/3}-1$ belirler: $(-\\infty,-1)$ ve $(1,\\infty)$ üzerinde $f'>0$ (artan); $(-1,0)$ ve $(0,1)$ üzerinde $f'<0$ (azalan). $f$ sıfırda sürekli olduğundan $(-1,1)$ boyunca kesin azalandır.",
          "Birinci türev testiyle $x=-1$’de ($+\\to -$) yerel maksimum $(-1,f(-1))=(-1,2)$, $x=1$’de ($-\\to +$) yerel minimum $(1,f(1))=(1,-2)$ bulunur. $x=0$’da işaret değişmediğinden ekstremum yoktur.",
          "İkinci türevi $x\\ne 0$ için hesapla: $f''(x)=\\frac{2}{3}x^{-5/3}=\\frac{2}{3x^{5/3}}$. $x<0$ iken $f''(x)<0$ (aşağı konkav), $x>0$ iken $f''(x)>0$ (yukarı konkav) olduğundan sürekli birleşim noktası $(0,0)$ düşey teğetli bir büküm noktasıdır."
        ],
        "answer": "Artan $(-\\infty,-1)\\cup(1,\\infty)$, azalan $(-1,1)$; yerel maksimum $(-1,2)$, yerel minimum $(1,-2)$; aşağı konkav $(-\\infty,0)$, yukarı konkav $(0,\\infty)$; $(0,0)$ noktasında düşey teğet ve büküm noktası vardır."
      }
    ]
  },
  {
    "id": "transandantlar",
    "title": "9–10. hafta · Transandant, ters trig ve hiperbolik türevler",
    "label": "Transandantlar",
    "questions": [
      {
        "number": 51,
        "title": "Ters fonksiyonun bir noktadaki türevini hesaplama",
        "difficulty": "kolay",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 51",
          "url": "https://openstax.org/books/calculus-volume-1/pages/3-7-derivatives-of-inverse-functions"
        },
        "prompt": [
          "$f(x)=x^3+2x+e^x$ fonksiyonunun $\\mathbb R$ üzerinde bire bir olduğunu göster ve $(f^{-1})'(1)$ değerini hesapla."
        ],
        "steps": [
          "Önce $f$’nin türevini alarak kesin monotonluğunu kontrol et. Her reel $x$ için $3x^2\\ge 0$ ve $e^x>0$ olduğundan türev daima pozitiftir.",
          "$$f'(x)=3x^2+2+e^x>2>0\\qquad(\\forall x\\in\\mathbb R)$$",
          "Türevi her yerde kesin pozitif olduğu için $f$ tüm $\\mathbb R$ üzerinde kesin artandır; dolayısıyla bire birdir ve türevlenebilir bir $f^{-1}$ ters fonksiyonuna sahiptir.",
          "$(f^{-1})'(1)$ için $f(a)=1$ denklemini sağlayan tek $a$ sayısını bul. $a=0$ denendiğinde $f(0)=0^3+2\\cdot 0+e^0=1$ eşitliği sağlanır; bire birlik nedeniyle bu tek çözümdür, yani $f^{-1}(1)=0$.",
          "Şimdi ters fonksiyonun türev kuralını $a=0$ ve $b=1$ için uygula. Paydada $f'(1)$ değil $f'(0)$ kullanıldığına dikkat et.",
          "$$f'(0)=3\\cdot 0^2+2+e^0=3\\ne 0\\implies (f^{-1})'(1)=\\frac{1}{f'(0)}=\\frac13$$"
        ],
        "answer": "$(f^{-1})'(1)=\\frac13$."
      },
      {
        "number": 52,
        "title": "Değişken taban–üs ifadesinde logaritmik türev alma",
        "difficulty": "orta",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 52",
          "url": "https://openstax.org/books/calculus-volume-1/pages/3-9-derivatives-of-exponential-and-logarithmic-functions"
        },
        "prompt": [
          "$y=(x^2+1)^{\\sin x}$ fonksiyonunun türevini ($y'$) bul ve $x=\\frac{\\pi}{2}$ noktasındaki değerini hesapla."
        ],
        "steps": [
          "Her reel $x$ için taban $x^2+1\\ge 1>0$ olduğundan $y>0$ her yerde tanımlıdır. Hem taban hem üs $x$’e bağlı olduğu için doğrudan kuvvet ya da üstel kuralı uygulanamaz; iki tarafın doğal logaritmasını al.",
          "$$\\ln y=\\sin x\\cdot\\ln(x^2+1)$$",
          "İki tarafın $x$’e göre kapalı türevini çarpım ve zincir kurallarıyla hesapla.",
          "$$\\frac{y'}{y}=\\cos x\\cdot\\ln(x^2+1)+\\sin x\\cdot\\frac{2x}{x^2+1}$$",
          "Her iki tarafı $y=(x^2+1)^{\\sin x}$ ile çarparak $y'$ ifadesini açık biçimde yaz.",
          "$$y'=(x^2+1)^{\\sin x}\\left(\\cos x\\cdot\\ln(x^2+1)+\\frac{2x\\sin x}{x^2+1}\\right)$$",
          "$x=\\frac{\\pi}{2}$ noktasında $\\sin\\frac{\\pi}{2}=1$ ve $\\cos\\frac{\\pi}{2}=0$ olduğundan ilk terim sıfırlanır, baştaki çarpan ise paydadaki $(x^2+1)$ ile sadeleşir.",
          "$$y'\\!\\left(\\frac{\\pi}{2}\\right)=\\left(\\frac{\\pi^2}{4}+1\\right)^1\\left(0+\\frac{\\pi}{\\frac{\\pi^2}{4}+1}\\right)=\\pi$$"
        ],
        "answer": "$y'=(x^2+1)^{\\sin x}\\left(\\cos x\\ln(x^2+1)+\\frac{2x\\sin x}{x^2+1}\\right)$ ve $y'\\!\\left(\\frac{\\pi}{2}\\right)=\\pi$."
      },
      {
        "number": 53,
        "title": "arcsec ve arccot bileşke türevinde mutlak değer kontrolü",
        "difficulty": "orta",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 53",
          "url": "https://openstax.org/books/calculus-volume-1/pages/3-7-derivatives-of-inverse-functions"
        },
        "prompt": [
          "$f(x)=\\operatorname{arcsec}(2x)+\\operatorname{arccot}(3x)$ fonksiyonunun tanım kümesini ve türevini bul; ardından $f'(-1)$ değerini hesapla."
        ],
        "steps": [
          "$\\operatorname{arccot}(3x)$ tüm reel sayılarda tanımlıdır; $\\operatorname{arcsec}(2x)$ için ise $|2x|\\ge 1\\iff |x|\\ge\\frac12$ gerekir. Dolayısıyla tanım kümesi $(-\\infty,-\\frac12]\\cup[\\frac12,\\infty)$ olur ve türev $|x|>\\frac12$ üzerinde tanımlıdır.",
          "$\\operatorname{arcsec}u$ türevinde paydada mutlak değer $|u|$ zorunludur. $u=2x$ ve $u'=2$ ile zincir kuralını uygula.",
          "$$\\frac{d}{dx}\\bigl[\\operatorname{arcsec}(2x)\\bigr]=\\frac{2}{|2x|\\sqrt{(2x)^2-1}}=\\frac{1}{|x|\\sqrt{4x^2-1}}$$",
          "$\\operatorname{arccot}v$ türevi $-v'/(1+v^2)$ kuralıyla hesaplanır. $v=3x$ ve $v'=3$ yazarak iki terimi birleştir.",
          "$$f'(x)=\\frac{1}{|x|\\sqrt{4x^2-1}}-\\frac{3}{1+9x^2}\\qquad\\left(|x|>\\frac12\\right)$$",
          "$x=-1$ noktasında $|-1|=1$ alınır; mutlak değer atlanıp $-1$ yazılsaydı ilk terimin işareti hatalı olarak negatif çıkardı.",
          "$$f'(-1)=\\frac{1}{|-1|\\sqrt{4(-1)^2-1}}-\\frac{3}{1+9(-1)^2}=\\frac{1}{\\sqrt3}-\\frac{3}{10}=\\frac{\\sqrt3}{3}-\\frac{3}{10}$$"
        ],
        "answer": "$D_f=(-\\infty,-\\frac12]\\cup[\\frac12,\\infty)$, $f'(x)=\\frac{1}{|x|\\sqrt{4x^2-1}}-\\frac{3}{1+9x^2}$ ve $f'(-1)=\\frac{\\sqrt3}{3}-\\frac{3}{10}$."
      },
      {
        "number": 54,
        "title": "Üstel ve logaritmik bileşke eğrisinin teğet doğrusu",
        "difficulty": "kolay",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 54",
          "url": "https://openstax.org/books/calculus-volume-1/pages/3-9-derivatives-of-exponential-and-logarithmic-functions"
        },
        "prompt": [
          "$f(x)=e^{x^2-1}+\\ln(2x-1)$ eğrisinin $x=1$ noktasındaki teğet doğrusunun denklemini bul."
        ],
        "steps": [
          "Logaritmanın içi pozitif olmalı: $2x-1>0\\iff x>\\frac12$. İstenen $x=1$ noktası tanım kümesindedir. Önce değme noktasının ordinatını hesapla.",
          "$$f(1)=e^{1^2-1}+\\ln(2\\cdot 1-1)=e^0+\\ln 1=1+0=1$$",
          "Her iki terime de zincir kuralı uygulayarak $f'(x)$ türevini bul: $(e^u)'=e^u u'$ ve $(\\ln v)'=v'/v$.",
          "$$f'(x)=2x\\,e^{x^2-1}+\\frac{2}{2x-1}$$",
          "$x=1$ noktasındaki teğet eğimini hesapla ve $(1,1)$ noktasından geçen doğru denklemini kur.",
          "$$f'(1)=2(1)e^0+\\frac{2}{2(1)-1}=2+2=4\\implies y-1=4(x-1)$$"
        ],
        "answer": "Teğet doğrusu $y=4x-3$."
      },
      {
        "number": 55,
        "title": "Hiperbolik özdeşliklerle değer bulma ve sech/coth türevleri",
        "difficulty": "orta",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 55",
          "url": "https://openstax.org/books/calculus-volume-1/pages/3-9-derivatives-of-exponential-and-logarithmic-functions"
        },
        "prompt": [
          "$\\sinh x=\\frac34$ olduğuna göre $\\cosh x$, $\\operatorname{sech}x$ ve $\\coth x$ değerlerini bul; ayrıca $g(x)=\\operatorname{sech}(2x)+\\coth x$ fonksiyonunun türevini ($g'(x)$) hesapla."
        ],
        "steps": [
          "Temel hiperbolik özdeşlik $\\cosh^2x-\\sinh^2x=1$ ile $\\cosh x$ değerini hesapla. Her reel $x$ için $\\cosh x\\ge 1>0$ olduğundan yalnız pozitif kök alınır.",
          "$$\\cosh^2x=1+\\left(\\frac34\\right)^2=\\frac{25}{16}\\implies \\cosh x=\\frac54$$",
          "Tanımları kullanarak $\\operatorname{sech}x$ ve $\\coth x$ değerlerini yaz.",
          "$$\\operatorname{sech}x=\\frac{1}{\\cosh x}=\\frac45,\\qquad \\coth x=\\frac{\\cosh x}{\\sinh x}=\\frac{5/4}{3/4}=\\frac53$$",
          "Sağlama: $\\coth^2x-1=\\frac{25}{9}-1=\\frac{16}{9}=\\operatorname{csch}^2x$ özdeşliği de doğrulanır. Şimdi $g(x)$ için $x\\ne 0$ koşuluyla $(\\operatorname{sech}u)'=-\\operatorname{sech}u\\tanh u\\cdot u'$ ve $(\\coth x)'=-\\operatorname{csch}^2x$ kurallarını uygula.",
          "$$g'(x)=-2\\operatorname{sech}(2x)\\tanh(2x)-\\operatorname{csch}^2x\\qquad(x\\ne 0)$$"
        ],
        "answer": "$\\cosh x=\\frac54$, $\\operatorname{sech}x=\\frac45$, $\\coth x=\\frac53$ ve $g'(x)=-2\\operatorname{sech}(2x)\\tanh(2x)-\\operatorname{csch}^2x$."
      },
      {
        "number": 56,
        "title": "Ters hiperbolik fonksiyonlarda tanım aralığı ve türev",
        "difficulty": "zor",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 56",
          "url": "https://openstax.org/books/calculus-volume-1/pages/3-7-derivatives-of-inverse-functions"
        },
        "prompt": [
          "$h(x)=\\operatorname{arcosh}(2x)-\\operatorname{artanh}\\!\\left(\\frac{x}{2}\\right)$ fonksiyonunun tanım kümesini, türevlenebilir olduğu aralığı ve $h'(x)$ türevini bul; ardından $h'(1)$ değerini hesapla."
        ],
        "steps": [
          "Her terimin tanım koşulunu ayrı belirle: $\\operatorname{arcosh}(2x)$ için $2x\\ge 1\\iff x\\ge\\frac12$; $\\operatorname{artanh}(x/2)$ için $\\left|\\frac{x}{2}\\right|<1\\iff -2<x<2$. İki kümenin kesişimi tanım kümesini verir.",
          "$$D_h=\\left[\\frac12,2\\right)$$",
          "$\\operatorname{arcosh}u$ fonksiyonu $u=1$ uç noktasında düşey teğet verir, bu nedenle $u>1$ açık bölgesinde türevlenebilirdir. Dolayısıyla $h$, $\\left(\\frac12,2\\right)$ açık aralığında türevlenebilirdir.",
          "Zincir kuralıyla $(\\operatorname{arcosh}u)'=\\frac{u'}{\\sqrt{u^2-1}}$ ve $(\\operatorname{artanh}v)'=\\frac{v'}{1-v^2}$ formüllerini uygula (not: $|v|>1$ bölgesinde aynı kesir $\\operatorname{arcoth}v$ türevini verir).",
          "$$h'(x)=\\frac{2}{\\sqrt{(2x)^2-1}}-\\frac{1/2}{1-(x/2)^2}=\\frac{2}{\\sqrt{4x^2-1}}-\\frac{2}{4-x^2}\\qquad\\left(\\frac12<x<2\\right)$$",
          "$x=1\\in\\left(\\frac12,2\\right)$ noktasını türevde yerine koy.",
          "$$h'(1)=\\frac{2}{\\sqrt{4-1}}-\\frac{2}{4-1}=\\frac{2}{\\sqrt3}-\\frac23=\\frac{2\\sqrt3-2}{3}$$"
        ],
        "answer": "$D_h=\\left[\\frac12,2\\right)$, türev aralığı $\\left(\\frac12,2\\right)$, $h'(x)=\\frac{2}{\\sqrt{4x^2-1}}-\\frac{2}{4-x^2}$ ve $h'(1)=\\frac{2\\sqrt3-2}{3}$."
      },
      {
        "number": 77,
        "title": "Kübik fonksiyonun tersinin sıfır noktasındaki türevi",
        "difficulty": "kolay",
        "source": {
          "name": "OpenStax · Calculus Vol. 1, §3.7",
          "url": "https://openstax.org/books/calculus-volume-1/pages/3-7-derivatives-of-inverse-functions",
          "number": "Exercise 269",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "$f(x)=x^3+2x+3$ fonksiyonu için $(f^{-1})'(0)$ değerini hesapla."
        ],
        "steps": [
          "Önce $f$’nin terslenebilir olduğunu doğrula: $f'(x)=3x^2+2\\ge 2>0$ her $x\\in\\mathbb R$ için pozitif olduğundan $f$ kesin artan ve bire birdir.",
          "$(f^{-1})'(0)$ için $f(a)=0$ denklemini sağlayan tek $a$ sayısını bul. $a=-1$ denendiğinde $f(-1)=(-1)^3+2(-1)+3=0$ sağlanır; dolayısıyla $f^{-1}(0)=-1$.",
          "Ters fonksiyonun türev kuralını $b=0$ ve $a=f^{-1}(0)=-1$ için uygula. Paydada $f'(0)$ değil $f'(-1)$ kullanıldığına dikkat et.",
          "$$f'(-1)=3(-1)^2+2=5\\ne 0\\implies (f^{-1})'(0)=\\frac{1}{f'(-1)}=\\frac{1}{5}$$"
        ],
        "answer": "$(f^{-1})'(0)=\\dfrac{1}{5}$."
      },
      {
        "number": 78,
        "title": "Üs kulesi y = x^(x⁸) için logaritmik türev alma",
        "difficulty": "orta",
        "source": {
          "name": "UBC · MATH 100A, Aralık 2024 Finali",
          "url": "https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100_A/December_2024/Question_08",
          "number": "Question 8",
          "kind": "Yurt dışı · Çıkmış final · EN"
        },
        "prompt": [
          "$x>0$ için $y=x^{x^8}$ fonksiyonunun türevini ($y'$) logaritmik türev alma yöntemiyle bul."
        ],
        "steps": [
          "Üs kulesinin sağdan parantezlendiğine dikkat et: $x^{x^8}=x^{(x^8)}$ olup $(x^x)^8=x^{8x}$ ile aynı değildir. $x>0$ olduğundan $y>0$ tanımlıdır; iki tarafın doğal logaritmasını al.",
          "$$\\ln y=x^8\\ln x$$",
          "İki tarafın $x$’e göre kapalı türevini sağ tarafta çarpım kuralı kullanarak hesapla.",
          "$$\\frac{y'}{y}=8x^7\\ln x+x^8\\cdot\\frac{1}{x}=8x^7\\ln x+x^7=x^7(8\\ln x+1)$$",
          "İki tarafı $y=x^{x^8}$ ile çarpıp tabanları aynı olan $x$ kuvvetlerini tek üste topla.",
          "$$y'=x^{x^8}\\cdot x^7(8\\ln x+1)=x^{x^8+7}(8\\ln x+1)$$"
        ],
        "answer": "$y'=x^{x^8+7}(8\\ln x+1)$."
      },
      {
        "number": 79,
        "title": "Ters sinüs ve köklü toplamın türevinde terimlerin sadeleşmesi",
        "difficulty": "orta",
        "source": {
          "name": "UBC · CLP-1, §2.12 Ters Trigonometrik",
          "url": "https://personal.math.ubc.ca/~CLP/CLP1/clp_1_dc/sec_inverse_trig.html",
          "number": "2.12.2.10",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "$f(x)=x\\arcsin x+\\sqrt{1-x^2}$ fonksiyonunun tanım kümesini belirle ve türevini hesapla."
        ],
        "steps": [
          "Hem $\\arcsin x$ hem de $\\sqrt{1-x^2}$ için $-1\\le x\\le 1$ gerektiğinden tanım kümesi $[-1,1]$’dir. Türev paydasında $\\sqrt{1-x^2}$ sıfır olamayacağı için türevi $(-1,1)$ açık aralığında hesapla.",
          "İlk terime çarpım kuralı, ikinci terime zincir kuralı uygula.",
          "$$\\frac{d}{dx}(x\\arcsin x)=1\\cdot\\arcsin x+x\\cdot\\frac{1}{\\sqrt{1-x^2}},\\qquad \\frac{d}{dx}\\bigl(\\sqrt{1-x^2}\\bigr)=\\frac{-2x}{2\\sqrt{1-x^2}}=-\\frac{x}{\\sqrt{1-x^2}}$$",
          "İki türevi topladığında köklü kesirler zıt işaretli olduğu için birbirini tam olarak götürür.",
          "$$f'(x)=\\arcsin x+\\frac{x}{\\sqrt{1-x^2}}-\\frac{x}{\\sqrt{1-x^2}}=\\arcsin x\\qquad(-1<x<1)$$"
        ],
        "answer": "$D_f=[-1,1]$ ve $(-1,1)$ üzerinde $f'(x)=\\arcsin x$."
      },
      {
        "number": 80,
        "title": "Üstel çarpım eğrisinin verilen noktadaki teğet doğrusu",
        "difficulty": "kolay",
        "source": {
          "name": "OpenStax · Calculus Vol. 1, §3.9",
          "url": "https://openstax.org/books/calculus-volume-1/pages/3-9-derivatives-of-exponential-and-logarithmic-functions",
          "number": "Exercise 354",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "$f(x)=4x\\,e^{x^2-1}$ eğrisinin $x=-1$ noktasındaki teğet doğrusunun denklemini bul."
        ],
        "steps": [
          "Önce değme noktasının ordinatını bul: $f(-1)=4(-1)e^{(-1)^2-1}=-4e^0=-4$. Değme noktası $(-1,-4)$’tür.",
          "Çarpım ve zincir kurallarıyla $f'(x)$ türevini hesapla.",
          "$$f'(x)=4e^{x^2-1}+4x\\cdot e^{x^2-1}\\cdot 2x=4e^{x^2-1}(1+2x^2)$$",
          "$x=-1$ noktasındaki teğet eğimini hesapla.",
          "$$f'(-1)=4e^0\\bigl(1+2(-1)^2\\bigr)=4\\cdot 3=12$$",
          "Nokta-eğim denklemiyle $(-1,-4)$ noktasından geçen eğimi $12$ olan doğruyu yaz: $y-(-4)=12\\bigl(x-(-1)\\bigr)\\iff y=12x+8$."
        ],
        "answer": "$y=12x+8$."
      },
      {
        "number": 81,
        "title": "Üstel ve ters hiperbolik sinüs bileşkesinin türevi",
        "difficulty": "orta",
        "source": {
          "name": "OpenStax · Calculus Vol. 1, §6.9",
          "url": "https://openstax.org/books/calculus-volume-1/pages/6-9-calculus-of-the-hyperbolic-functions",
          "number": "Exercise 410",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "$f(x)=e^{\\operatorname{arsinh}(x)}$ fonksiyonunun türevini bul ve sonucu logaritmik özdeşlikle cebirsel biçime dönüştür."
        ],
        "steps": [
          "$\\operatorname{arsinh}(x)$ tüm reel sayılarda türevlenebilir ve $(\\operatorname{arsinh}x)'=\\frac{1}{\\sqrt{1+x^2}}$’dir. Zincir kuralını uygula.",
          "$$f'(x)=e^{\\operatorname{arsinh}(x)}\\cdot\\frac{1}{\\sqrt{1+x^2}}=\\frac{e^{\\operatorname{arsinh}(x)}}{\\sqrt{1+x^2}}$$",
          "Ters hiperbolik sinüsün logaritmik tanımı $\\operatorname{arsinh}(x)=\\ln\\!\\left(x+\\sqrt{1+x^2}\\right)$ ($\\forall x\\in\\mathbb R$) olduğundan $e^{\\operatorname{arsinh}(x)}=x+\\sqrt{1+x^2}$ yazılır.",
          "Bu özdeşliği türevde yerine koyunca cebirsel biçim elde edilir (doğrudan $x+\\sqrt{1+x^2}$ türevlenerek de aynı sonuç doğrulanabilir).",
          "$$f'(x)=\\frac{x+\\sqrt{1+x^2}}{\\sqrt{1+x^2}}=1+\\frac{x}{\\sqrt{1+x^2}}$$"
        ],
        "answer": "$f'(x)=\\dfrac{e^{\\operatorname{arsinh}(x)}}{\\sqrt{1+x^2}}=1+\\dfrac{x}{\\sqrt{1+x^2}}$."
      }
    ]
  },
  {
    "id": "lhopital-ekstremum",
    "title": "11–12. hafta · L’Hôpital, Rolle, ODT ve optimizasyon",
    "label": "L’Hôpital · ODT",
    "questions": [
      {
        "number": 57,
        "title": "0/0 ve ∞/∞ belirsizliklerinde adım adım L’Hôpital kontrolü",
        "difficulty": "kolay",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 57",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-8-lhopitals-rule"
        },
        "prompt": [
          "L’Hôpital kuralının koşullarını her adımda doğrulayarak (a) $\\lim_{x\\to 0}\\frac{e^{2x}-1-2x}{x^2}$ ve (b) $\\lim_{x\\to\\infty}\\frac{\\ln(x^2+1)}{x}$ limitlerini hesapla."
        ],
        "steps": [
          "(a) $x\\to 0$ iken pay $e^0-1-0=0$ ve payda $0^2=0$ olduğundan $\\frac00$ belirsizliği vardır. Pay ve payda $0$ civarında türevlenebilir, payda türevi $2x\\ne 0$ ($x\\ne 0$) koşulunu sağlar. İlk kez L’Hôpital uygula.",
          "$$\\lim_{x\\to 0}\\frac{e^{2x}-1-2x}{x^2}\\stackrel{\\text{L’H}}{=}\\lim_{x\\to 0}\\frac{2e^{2x}-2}{2x}=\\lim_{x\\to 0}\\frac{e^{2x}-1}{x}$$",
          "İkinci adıma geçmeden önce biçimi yeniden kontrol et: $x\\to 0$ iken $e^{2x}-1\\to 0$ ve $x\\to 0$ olduğundan yine $\\frac00$ belirsizliği vardır. İkinci kez L’Hôpital uygula.",
          "$$\\lim_{x\\to 0}\\frac{e^{2x}-1}{x}\\stackrel{\\text{L’H}}{=}\\lim_{x\\to 0}\\frac{2e^{2x}}{1}=2e^0=2$$",
          "(b) $x\\to\\infty$ iken $\\ln(x^2+1)\\to\\infty$ ve $x\\to\\infty$ olduğundan $\\frac{\\infty}{\\infty}$ belirsizliği oluşur. $x>0$ için payda türevi $1\\ne 0$’dır; L’Hôpital uygula.",
          "$$\\lim_{x\\to\\infty}\\frac{\\ln(x^2+1)}{x}\\stackrel{\\text{L’H}}{=}\\lim_{x\\to\\infty}\\frac{\\frac{2x}{x^2+1}}{1}=\\lim_{x\\to\\infty}\\frac{2x}{x^2+1}=\\lim_{x\\to\\infty}\\frac{2}{x+1/x}=0$$"
        ],
        "answer": "(a) $2$, (b) $0$."
      },
      {
        "number": 58,
        "title": "1^∞ kuvvet belirsizliğini logaritmayla çözme",
        "difficulty": "orta",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 58",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-8-lhopitals-rule"
        },
        "prompt": [
          "$\\lim_{x\\to 0^+}(\\cos x+2x)^{1/x}$ limitini hesapla."
        ],
        "steps": [
          "$x\\to 0^+$ iken taban $\\cos x+2x\\to 1>0$, üs $\\frac1x\\to +\\infty$ olduğundan bu bir $1^\\infty$ belirsizliğidir; doğrudan $1$ yazılamaz. Küçük pozitif $x$ için $y=(\\cos x+2x)^{1/x}>0$ tanımlayıp iki tarafın doğal logaritmasını al.",
          "$$\\ln y=\\frac{\\ln(\\cos x+2x)}{x}$$",
          "$x\\to 0^+$ iken pay $\\ln(1)=0$ ve payda $0$ olduğundan $\\frac00$ biçimine ulaşıldı. L’Hôpital kuralını uygula.",
          "$$\\lim_{x\\to 0^+}\\ln y=\\lim_{x\\to 0^+}\\frac{\\frac{-\\sin x+2}{\\cos x+2x}}{1}=\\frac{-0+2}{1+0}=2$$",
          "$\\ln y\\to 2$ bulunduktan sonra üstel fonksiyonun sürekliliğini kullanarak $y=e^{\\ln y}$ ifadesine geri dön.",
          "$$\\lim_{x\\to 0^+}(\\cos x+2x)^{1/x}=e^2$$"
        ],
        "answer": "$e^2$."
      },
      {
        "number": 59,
        "title": "Türevsiz kritik nokta içeren kapalı aralıkta mutlak ekstremum",
        "difficulty": "orta",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 59",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-3-maxima-and-minima"
        },
        "prompt": [
          "$f(x)=3x^{2/3}-2x$ fonksiyonunun $[-1,2]$ kapalı aralığındaki mutlak maksimum ve mutlak minimum değerlerini bul."
        ],
        "steps": [
          "$f$ kapalı ve sınırlı $[-1,2]$ aralığında sürekli olduğundan Aşırı Değer Teoremine göre mutlak minimum ve mutlak maksimum alır. Önce türevi alıp tek kesir biçiminde yaz.",
          "$$f'(x)=2x^{-1/3}-2=\\frac{2\\bigl(1-x^{1/3}\\bigr)}{x^{1/3}}$$",
          "$(-1,2)$ içindeki kritik noktaları iki kaynaktan çıkar: $f'(x)=0\\iff x^{1/3}=1\\iff x=1$ ve $f'(x)$ tanımsız $\\iff x=0$ ($f(0)=0$ tanımlı olduğundan $x=0$ geçerli bir kritik noktadır!).",
          "Aday kümesi uç noktalarla birlikte $\\{-1,0,1,2\\}$ olur. Her adayda $f$ değerini hesapla.",
          "$$f(-1)=3(-1)^{2/3}-2(-1)=5,\\qquad f(0)=0,\\qquad f(1)=3-2=1,\\qquad f(2)=3\\sqrt[3]{4}-4$$",
          "$f(2)$ değerini hesap makinesi olmadan sırala: $(3\\sqrt[3]{4})^3=108>64=4^3$ olduğundan $f(2)>0$’dır; ayrıca $(1,2)$ üzerinde $x^{1/3}>1\\implies f'(x)<0$ olduğundan $f(2)<f(1)=1$.",
          "Dolayısıyla $0=f(0)<f(2)<f(1)=1<f(-1)=5$ sıralaması elde edilir. Türevsiz kritik nokta $x=0$ atlanırsa mutlak minimum kaçırılır."
        ],
        "answer": "Mutlak maksimum $f(-1)=5$; mutlak minimum $f(0)=0$."
      },
      {
        "number": 60,
        "title": "Ara Değer ve Rolle Teoremiyle tam olarak bir reel kök kanıtı",
        "difficulty": "orta",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 60",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-4-the-mean-value-theorem"
        },
        "prompt": [
          "$x^5+2x^3+4x-3=0$ denkleminin $(0,1)$ aralığında (ve tüm $\\mathbb R$ üzerinde) tam olarak bir reel kökü olduğunu Ara Değer Teoremi ve Rolle Teoremiyle kanıtla."
        ],
        "steps": [
          "Varlık (Ara Değer Teoremi): $f(x)=x^5+2x^3+4x-3$ bir polinom olduğundan $[0,1]$ kapalı aralığında süreklidir. Uç nokta değerlerini hesapla.",
          "$$f(0)=-3<0,\\qquad f(1)=1+2+4-3=4>0$$",
          "$f(0)<0<f(1)$ olduğu için Ara Değer Teoremine göre $f(c)=0$ sağlayan en az bir $c\\in(0,1)$ vardır.",
          "Teklik (Rolle Teoremiyle olmayana ergi): Denklemin $x_1<x_2$ gibi iki farklı reel kökü olduğunu varsay, yani $f(x_1)=f(x_2)=0$ olsun. Polinom $[x_1,x_2]$ üzerinde sürekli ve $(x_1,x_2)$ üzerinde türevlenebilir olduğundan Rolle Teoremi $f'(r)=0$ sağlayan bir $r\\in(x_1,x_2)$ verir.",
          "$$f'(x)=5x^4+6x^2+4\\ge 4>0\\qquad(\\forall x\\in\\mathbb R)$$",
          "Türev hiçbir reel noktada sıfır olamadığından $f'(r)=0$ çelişki doğurur. Dolayısıyla en fazla bir reel kök olabilir; varlıkla birleştiğinde $(0,1)$ içinde tam olarak bir reel kök bulunduğu kanıtlanır."
        ],
        "answer": "Ara Değer Teoremi $(0,1)$ içinde en az bir kök verir; $f'(x)=5x^4+6x^2+4>0$ olduğundan Rolle Teoremi ikinci bir kökü imkânsız kılar, dolayısıyla tam olarak bir reel kök vardır."
      },
      {
        "number": 61,
        "title": "Ortalama Değer Teoremi (ODT) ile iki temel eşitsizlik kanıtı",
        "difficulty": "zor",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 61",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-4-the-mean-value-theorem"
        },
        "prompt": [
          "Lagrange Ortalama Değer Teoremini (ODT) kullanarak (a) her $a,b\\in\\mathbb R$ için $|\\sin b-\\sin a|\\le |b-a|$, (b) her $x>0$ için $\\frac{x}{1+x}<\\ln(1+x)<x$ eşitsizliklerini kanıtla."
        ],
        "steps": [
          "(a) $a=b$ iken iki taraf da $0$ olup eşitsizlik açıktır. Genelliği bozmadan $a<b$ al ve $f(t)=\\sin t$ fonksiyonunu $[a,b]$ üzerinde incele. $f$ kapalı aralıkta sürekli ve açık aralıkta türevlenebilirdir ($f'(t)=\\cos t$).",
          "$$\\exists c\\in(a,b):\\quad \\frac{\\sin b-\\sin a}{b-a}=\\cos c\\implies \\left|\\frac{\\sin b-\\sin a}{b-a}\\right|=|\\cos c|\\le 1$$",
          "Her iki tarafı $|b-a|>0$ ile çarpınca $|\\sin b-\\sin a|\\le |b-a|$ elde edilir.",
          "(b) Her $x>0$ için $g(t)=\\ln(1+t)$ fonksiyonu $[0,x]$ üzerinde sürekli ve $(0,x)$ üzerinde türevlenebilirdir ($g'(t)=\\frac{1}{1+t}$). ODT’yi $[0,x]$ aralığına uygula.",
          "$$\\exists c\\in(0,x):\\quad \\frac{\\ln(1+x)-\\ln 1}{x-0}=\\frac{\\ln(1+x)}{x}=\\frac{1}{1+c}$$",
          "$0<c<x$ olduğundan $1<1+c<1+x$ yazılır; pozitif sayıların tersini almak eşitsizliği ters çevirir.",
          "$$\\frac{1}{1+x}<\\frac{1}{1+c}<1\\implies \\frac{1}{1+x}<\\frac{\\ln(1+x)}{x}<1\\implies \\frac{x}{1+x}<\\ln(1+x)<x$$"
        ],
        "answer": "Her iki eşitsizlik de ilgili kapalı aralıkta sürekli, açık aralıkta türevlenebilir fonksiyonlara ODT uygulanarak kanıtlanır."
      },
      {
        "number": 62,
        "title": "Sabit yüzey alanlı üstü açık kutunun hacmini en büyükleme",
        "difficulty": "orta",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 62",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-7-applied-optimization"
        },
        "prompt": [
          "Üstü açık, kare tabanlı dik prizma biçimindeki bir kutunun toplam yüzey alanı $108\\text{ cm}^2$ olarak veriliyor. Hacmi en büyük yapan taban kenarı $x$ ile yüksekliği $h$ bul ve sonucun maksimum olduğunu ikinci türevle doğrula."
        ],
        "steps": [
          "Taban kenarı $x>0$ ve yükseklik $h>0$ olsun. Kutu üstü açık olduğundan yüzey alanı bir taban ve dört yan yüzden oluşur; bu kısıttan $h$’yi $x$ cinsinden çek.",
          "$$A=x^2+4xh=108\\implies h=\\frac{108-x^2}{4x}$$",
          "Fiziksel tanım aralığını yaz: $x>0$ ve $h>0\\iff 108-x^2>0\\iff 0<x<6\\sqrt3$. Şimdi hacim fonksiyonunu tek değişkene indir.",
          "$$V(x)=x^2h=x^2\\cdot\\frac{108-x^2}{4x}=27x-\\frac{x^3}{4}\\qquad\\bigl(0<x<6\\sqrt3\\bigr)$$",
          "Birinci türevi sıfıra eşitleyerek izinli aralıktaki kritik noktayı bul.",
          "$$V'(x)=27-\\frac{3}{4}x^2=0\\iff x^2=36\\iff x=6\\in\\bigl(0,6\\sqrt3\\bigr)$$",
          "İkinci türevi incele: $V''(x)=-\\frac32x$. Yalnız $V''(6)=-9<0$ değil, tüm $(0,6\\sqrt3)$ aralığında $V''(x)<0$ (aşağı konkav) olduğundan $x=6$ tek ve mutlak maksimumdur.",
          "$$h=\\frac{108-6^2}{4\\cdot 6}=\\frac{72}{24}=3\\text{ cm},\\qquad V_{\\max}=V(6)=6^2\\cdot 3=108\\text{ cm}^3$$"
        ],
        "answer": "$x=6\\text{ cm}$, $h=3\\text{ cm}$ ve en büyük hacim $108\\text{ cm}^3$."
      },
      {
        "number": 82,
        "title": "İki kez L’Hôpital uygulamasıyla logaritma–sinüs farkı limiti",
        "difficulty": "orta",
        "source": {
          "name": "UBC · MATH 100, Aralık 2015 Finali",
          "url": "https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100/December_2015/Question_05_(d)",
          "number": "Question 5(d)",
          "kind": "Yurt dışı · Çıkmış final · EN"
        },
        "prompt": [
          "$\\displaystyle\\lim_{x\\to 0}\\frac{\\ln(1+x)-\\sin x}{x^2}$ limitini L’Hôpital kuralıyla hesapla."
        ],
        "steps": [
          "$x\\to 0$ iken pay $\\ln(1)-\\sin 0=0$ ve payda $0^2=0$ olduğundan $\\frac{0}{0}$ belirsizliği vardır. $x>-1$ için fonksiyonlar türevlenebilir ve $x\\ne 0$ için payda türevi $2x\\ne 0$’dır; ilk kez L’Hôpital uygula.",
          "$$\\lim_{x\\to 0}\\frac{\\ln(1+x)-\\sin x}{x^2}\\stackrel{\\text{L’H}}{=}\\lim_{x\\to 0}\\frac{\\frac{1}{1+x}-\\cos x}{2x}$$",
          "Yeni limitte biçimi yeniden kontrol et: $x\\to 0$ iken $\\frac{1}{1+0}-\\cos 0=1-1=0$ ve $2x\\to 0$ olduğundan yine $\\frac{0}{0}$ belirsizliği oluşur. İkinci kez L’Hôpital uygula.",
          "$$\\lim_{x\\to 0}\\frac{\\frac{1}{1+x}-\\cos x}{2x}\\stackrel{\\text{L’H}}{=}\\lim_{x\\to 0}\\frac{-\\frac{1}{(1+x)^2}+\\sin x}{2}=\\frac{-1+0}{2}=-\\frac{1}{2}$$"
        ],
        "answer": "$-\\dfrac{1}{2}$."
      },
      {
        "number": 83,
        "title": "1^∞ belirsizliğini logaritma ve L’Hôpital ile çözme",
        "difficulty": "kolay",
        "source": {
          "name": "UBC · MATH 100, Aralık 2012 Finali",
          "url": "https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100/December_2012/Question_04_(c)",
          "number": "Question 4(c)",
          "kind": "Yurt dışı · Çıkmış final · EN"
        },
        "prompt": [
          "$\\displaystyle\\lim_{x\\to\\infty}\\left(1+\\frac{5}{x}\\right)^x$ limitini logaritma ve L’Hôpital kuralıyla hesapla."
        ],
        "steps": [
          "$x\\to\\infty$ iken $1+\\frac{5}{x}\\to 1^+$ ve üs $x\\to\\infty$ olduğundan $1^\\infty$ belirsizliği vardır. $x>0$ için $y=\\left(1+\\frac{5}{x}\\right)^x>0$ yazıp iki tarafın doğal logaritmasını al.",
          "$$\\ln y=x\\ln\\!\\left(1+\\frac{5}{x}\\right)=\\frac{\\ln(1+5/x)}{1/x}$$",
          "$x\\to\\infty$ iken pay $\\ln 1=0$ ve payda $1/x\\to 0$ olduğundan $\\frac{0}{0}$ belirsizliği elde edilir. L’Hôpital kuralını uygula.",
          "$$\\lim_{x\\to\\infty}\\ln y\\stackrel{\\text{L’H}}{=}\\lim_{x\\to\\infty}\\frac{\\frac{1}{1+5/x}\\cdot\\left(-\\frac{5}{x^2}\\right)}{-\\frac{1}{x^2}}=\\lim_{x\\to\\infty}\\frac{5}{1+5/x}=5$$",
          "Üstel fonksiyon sürekli olduğundan $y=e^{\\ln y}$ dönüşüyle asıl limite geç: $\\lim_{x\\to\\infty}y=e^5$."
        ],
        "answer": "$e^5$."
      },
      {
        "number": 84,
        "title": "İki köşe noktalı mutlak değer toplamının mutlak ekstremumları",
        "difficulty": "orta",
        "source": {
          "name": "OpenStax · Calculus Vol. 1, §4.3",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-3-maxima-and-minima",
          "number": "Exercise 125",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "$y=|x+1|+|x-1|$ fonksiyonunun $[-3,2]$ kapalı aralığındaki mutlak maksimum ve mutlak minimum değerlerini bul."
        ],
        "steps": [
          "$y$ kapalı ve sınırlı $[-3,2]$ aralığında sürekli olduğundan Aşırı Değer Teoremine göre mutlak maksimum ve mutlak minimum alır. İç ifadelerin kökleri $x=-1$ ve $x=1$ etrafında fonksiyonu parçalı yaz.",
          "$$y=\\begin{cases}-2x,&-3\\le x<-1,\\\\2,&-1\\le x\\le 1,\\\\2x,&1<x\\le 2.\\end{cases}$$",
          "İç bölgelerdeki türevler: $(-3,-1)$ üzerinde $y'=-2$, $(-1,1)$ üzerinde $y'=0$ (aralıktaki her nokta kritik!) ve $(1,2)$ üzerinde $y'=2$ olur. Ayrıca $x=-1$ ve $x=1$ noktalarında sol–sağ türevler uyuşmadığından türev yoktur; bu iki köşe de kritik noktadır.",
          "Uç noktalar ile kritik noktalarda (ve sabit $[-1,1]$ parçasında) fonksiyon değerlerini karşılaştır.",
          "$$y(-3)=|-2|+|-4|=6,\\qquad y(x)=2\\ (\\forall x\\in[-1,1]),\\qquad y(2)=|3|+|1|=4$$",
          "Buna göre en büyük değer $6$ ($x=-3$ ucunda), en küçük değer ise $2$ (tüm $[-1,1]$ aralığında) elde edilir."
        ],
        "answer": "Mutlak maksimum $6$ ($x=-3$ noktasında); mutlak minimum $2$ ($[-1,1]$ aralığındaki her noktada)."
      },
      {
        "number": 85,
        "title": "Ara Değer ve Rolle Teoremiyle kübik denklemin tek kökünü kanıtlama ve bulma",
        "difficulty": "zor",
        "source": {
          "name": "OpenStax · Calculus Vol. 1, §4.4",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-4-the-mean-value-theorem",
          "number": "Exercise 182",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "$x^3+4x+16=0$ denkleminin tam olarak bir reel kökü olduğunu Ara Değer Teoremi ve Rolle Teoremiyle kanıtla; ardından bu kökü bul."
        ],
        "steps": [
          "$f(x)=x^3+4x+16$ polinomu tüm $\\mathbb R$ üzerinde sürekli ve türevlenebilirdir. Varlık için $[-3,0]$ aralığında işaret değişimini kontrol et.",
          "$$f(-3)=(-3)^3+4(-3)+16=-23<0,\\qquad f(0)=16>0$$",
          "Ara Değer Teoremi $(-3,0)$ açık aralığında $f(c)=0$ sağlayan en az bir reel kök bulunduğunu garanti eder.",
          "Teklik için olmayana ergi uygula: $x_1<x_2$ gibi iki farklı reel kök olsaydı $f(x_1)=f(x_2)=0$ koşuluyla Rolle Teoremi $[x_1,x_2]$ üzerinde $f'(r)=0$ sağlayan bir $r\\in(x_1,x_2)$ verirdi.",
          "$$f'(x)=3x^2+4\\ge 4>0\\qquad(\\forall x\\in\\mathbb R)$$",
          "Türev hiçbir reel noktada sıfır olamadığından çelişki doğar; yani en fazla bir reel kök vardır. Şimdi tam sayı adaylarını deneyerek kökü bul: $f(-2)=(-2)^3+4(-2)+16=-8-8+16=0$. Teklik nedeniyle $x=-2$ yegâne reel köktür."
        ],
        "answer": "Denklemin tam olarak bir reel kökü vardır ve bu kök $x=-2$’dir."
      },
      {
        "number": 86,
        "title": "45 m² malzeme ile üstü açık kare tabanlı kutuda hacim maksimizasyonu",
        "difficulty": "orta",
        "source": {
          "name": "Lamar · Calculus I §4.8 (Optimization)",
          "url": "https://tutorial.math.lamar.edu/Problems/CalcI/Optimization.aspx",
          "number": "Problem 5",
          "kind": "Yurt dışı · Alıştırma · EN"
        },
        "prompt": [
          "Toplam $45\\text{ m}^2$ malzeme kullanılarak üstü açık, kare tabanlı dik prizma biçiminde bir kutu yapılacaktır. Kutunun hacmini en büyük yapan taban kenarı $x$, yükseklik $h$ ve maksimum hacim $V_{\\max}$ değerlerini bul."
        ],
        "steps": [
          "Taban kenarı $x>0$ ve yükseklik $h>0$ olsun. Kutu üstü açık olduğundan alan kısıtı $x^2+4xh=45$ biçimindedir; buradan $h$’yi çek ve fiziksel tanım aralığını belirle.",
          "$$h=\\frac{45-x^2}{4x},\\qquad h>0\\iff 0<x<3\\sqrt{5}$$",
          "Hacim fonksiyonunu yalnızca $x$ cinsinden yaz ve türevini al.",
          "$$V(x)=x^2h=\\frac{45}{4}x-\\frac{1}{4}x^3,\\qquad V'(x)=\\frac{45}{4}-\\frac{3}{4}x^2=\\frac{3}{4}(15-x^2)$$",
          "İzinli aralıktaki kritik nokta $V'(x)=0\\iff x^2=15\\iff x=\\sqrt{15}\\in(0,3\\sqrt{5})$ olur.",
          "İkinci türev $V''(x)=-\\frac{3}{2}x$ her $x\\in(0,3\\sqrt{5})$ için kesin negatiftir (özellikle $V''(\\sqrt{15})=-\\frac{3\\sqrt{15}}{2}<0$). Dolayısıyla $x=\\sqrt{15}$ tek ve mutlak maksimumu verir.",
          "$$h=\\frac{45-15}{4\\sqrt{15}}=\\frac{15}{2\\sqrt{15}}=\\frac{\\sqrt{15}}{2}\\text{ m},\\qquad V_{\\max}=(\\sqrt{15})^2\\cdot\\frac{\\sqrt{15}}{2}=\\frac{15\\sqrt{15}}{2}\\text{ m}^3$$"
        ],
        "answer": "$x=\\sqrt{15}\\text{ m}$, $h=\\dfrac{\\sqrt{15}}{2}\\text{ m}$ ve $V_{\\max}=\\dfrac{15\\sqrt{15}}{2}\\text{ m}^3$."
      }
    ]
  },
  {
    "id": "egri-cizimi",
    "title": "13–15. hafta · Türev testleri, asimptotlar ve eğri çizimi",
    "label": "Eğri Çizimi",
    "questions": [
      {
        "number": 63,
        "title": "Birinci türev işaret tablosu ve çift katlı kökte işaret korunması",
        "difficulty": "kolay",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 63",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph"
        },
        "prompt": [
          "$f(x)=3x^4-8x^3+6x^2$ fonksiyonunun birinci türev işaret tablosunu kur, artan–azalan aralıklarını belirle ve yerel ekstremumlarını sınıflandır."
        ],
        "steps": [
          "Önce $f'(x)$ türevini alıp tamamen çarpanlarına ayır.",
          "$$f'(x)=12x^3-24x^2+12x=12x(x^2-2x+1)=12x(x-1)^2$$",
          "Kritik sayılar $x=0$ (tek katlı) ve $x=1$ (çift katlı) noktalarıdır. $(x-1)^2\\ge 0$ olduğundan $x=1$ çevresinde $f'$ işaret değiştirmez.",
          "İşaret tablosu: $x<0$ için $f'(x)<0$; $0<x<1$ için $f'(x)>0$; $x>1$ için $f'(x)>0$.",
          "$f$ polinom olup $x=1$’de sürekli olduğundan $(0,1)$ ve $(1,\\infty)$ artan aralıkları birleşerek $[0,\\infty)$ boyunca kesin artanlık verir. $(-\\infty,0]$ üzerinde kesin azalandır.",
          "Birinci türev testiyle $x=0$’da işaret $-$’den $+$’ya döndüğünden $(0,f(0))=(0,0)$ yerel (hatta mutlak) minimumdur. $x=1$’de işaret değişmediği için $(1,f(1))=(1,1)$ yerel ekstremum değildir."
        ],
        "answer": "Azalan: $(-\\infty,0]$; artan: $[0,\\infty)$; yerel minimum $(0,0)$; $(1,1)$ noktasında ekstremum yoktur."
      },
      {
        "number": 64,
        "title": "Konkavlık aralıkları ve gerçek büküm noktası koşulu",
        "difficulty": "kolay",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 64",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph"
        },
        "prompt": [
          "$f(x)=x^4-4x^3+10$ ve $g(x)=x^4$ fonksiyonlarının konkavlık aralıklarını ve büküm noktalarını bul; $g''(0)=0$ olduğu hâlde $(0,0)$ noktasının neden büküm noktası olmadığını açıkla."
        ],
        "steps": [
          "$f$ için birinci ve ikinci türevleri hesaplayıp çarpanlarına ayır.",
          "$$f'(x)=4x^3-12x^2,\\qquad f''(x)=12x^2-24x=12x(x-2)$$",
          "$f''(x)=0$ denkleminin kökleri $x=0$ ve $x=2$’dir (ikisi de tek katlı). İşaret tablosuna göre $(-\\infty,0)$ ve $(2,\\infty)$ aralıklarında $f''>0$ (yukarı konkav), $(0,2)$ aralığında $f''<0$ (aşağı konkav) olur.",
          "Her iki kökte de konkavlık yönü değiştiği için büküm noktaları $(0,f(0))=(0,10)$ ve $(2,f(2))=(2,16-32+10)=(2,-6)$ noktalarıdır.",
          "$g(x)=x^4$ için $g''(x)=12x^2$ bulunur. $g''(0)=0$ çift katlı köktür; hem $x<0$ hem $x>0$ tarafında $g''(x)>0$ (yukarı konkav) kalır.",
          "Büküm noktası için yalnızca $g''(c)=0$ yetmez, konkavlığın işaret değiştirmesi gerekir. Bu yüzden $(0,0)$, $g$ için büküm noktası değil yerel minimumdur."
        ],
        "answer": "$f$ yukarı konkav $(-\\infty,0)\\cup(2,\\infty)$, aşağı konkav $(0,2)$, büküm noktaları $(0,10)$ ve $(2,-6)$; $g$ her iki yanda yukarı konkav olup büküm noktası yoktur."
      },
      {
        "number": 65,
        "title": "İkinci türev testi ve f″(c) = 0 kararsızlığında birinci türeve dönüş",
        "difficulty": "orta",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 65",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph"
        },
        "prompt": [
          "$f(x)=x^5-5x^4$ fonksiyonunun tüm kritik noktalarını bul; her birini ikinci türev testiyle incele ve testin kararsız kaldığı noktada birinci türev testine dönerek sınıflandır."
        ],
        "steps": [
          "Birinci ve ikinci türevleri hesaplayıp çarpanlarına ayır.",
          "$$f'(x)=5x^4-20x^3=5x^3(x-4),\\qquad f''(x)=20x^3-60x^2=20x^2(x-3)$$",
          "$f'(x)=0$ kökleri $x=0$ ve $x=4$ kritik noktalarını verir. Şimdi her ikisinde ikinci türev testini dene.",
          "$$f''(4)=20\\cdot 4^2\\cdot(4-3)=320>0,\\qquad f''(0)=0$$",
          "$x=4$ noktasında $f'(4)=0$ ve $f''(4)>0$ olduğundan ikinci türev testi hemen $(4,f(4))=(4,-256)$ noktasının yerel minimum olduğunu söyler.",
          "$x=0$ noktasında $f''(0)=0$ olduğundan ikinci türev testi kararsızdır (ekstremum yok anlamına gelmez!). $f'(x)=5x^3(x-4)$ işaretini $0$’ın iki yanında incele: $x<0$ için $(-)(-)=+$, $0<x<4$ için $(+)(-)=-$ olur.",
          "Birinci türev $x=0$’da $+$’dan $-$’ye geçtiğinden $(0,f(0))=(0,0)$ bir yerel maksimumdur."
        ],
        "answer": "Yerel maksimum $(0,0)$ (1. türev testiyle); yerel minimum $(4,-256)$ (2. türev testiyle)."
      },
      {
        "number": 66,
        "title": "İki uçta farklı yatay asimptot ve düşey asimptot analizi",
        "difficulty": "orta",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 66",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-6-limits-at-infinity-and-asymptotes"
        },
        "prompt": [
          "$f(x)=\\frac{\\sqrt{4x^2+1}}{x-1}$ fonksiyonunun düşey ve yatay asimptotlarını sağ ve sol uçlarda ayrı inceleyerek bul."
        ],
        "steps": [
          "Kök içi $4x^2+1>0$ her reel $x$ için pozitiftir; yalnız payda $x=1$’de sıfır olur. $x\\to 1$ iken pay $\\sqrt5>0$ sayısına gider.",
          "$$\\lim_{x\\to 1^+}\\frac{\\sqrt{4x^2+1}}{x-1}=+\\infty,\\qquad \\lim_{x\\to 1^-}\\frac{\\sqrt{4x^2+1}}{x-1}=-\\infty$$",
          "Tek taraflı limitler sonsuz olduğundan $x=1$ doğrusu düşey asimptottur. Yatay asimptotlar için kök dışına $x^2$ çıkarırken $\\sqrt{x^2}=|x|$ kuralını uygula.",
          "$$f(x)=\\frac{|x|\\sqrt{4+1/x^2}}{x(1-1/x)}$$",
          "$x\\to +\\infty$ için $|x|=x$ olduğundan $\\frac{|x|}{x}=1$; $x\\to -\\infty$ için $|x|=-x$ olduğundan $\\frac{|x|}{x}=-1$ olur.",
          "$$\\lim_{x\\to +\\infty}f(x)=\\lim_{x\\to +\\infty}\\frac{\\sqrt{4+1/x^2}}{1-1/x}=2,\\qquad \\lim_{x\\to -\\infty}f(x)=\\lim_{x\\to -\\infty}\\frac{-\\sqrt{4+1/x^2}}{1-1/x}=-2$$"
        ],
        "answer": "Düşey asimptot $x=1$; yatay asimptotlar $x\\to +\\infty$ için $y=2$ ve $x\\to -\\infty$ için $y=-2$."
      },
      {
        "number": 67,
        "title": "Eğik asimptot, kesim noktası ve grafiğin asimptota göre konumu",
        "difficulty": "orta",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 67",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-6-limits-at-infinity-and-asymptotes"
        },
        "prompt": [
          "$f(x)=\\frac{x^3+2x^2+1}{x^2-1}$ fonksiyonunun düşey ve eğik asimptotlarını bul; eğrinin eğik asimptotu kestiği noktayı ve asimptotun üstünde/altında kaldığı aralıkları belirle."
        ],
        "steps": [
          "Tanım kümesi $x\\ne\\pm 1$’dir. $x=1$ için pay $4\\ne 0$ ve $x=-1$ için pay $2\\ne 0$ olduğundan $x=-1$ ile $x=1$ düşey asimptotlardır.",
          "Payın derecesi paydanın derecesinden $1$ büyük olduğundan polinom bölmesiyle eğik asimptotu çıkar (veya $m=\\lim f(x)/x=1$, $b=\\lim(f(x)-x)=2$ limitlerini hesapla).",
          "$$f(x)=\\frac{(x+2)(x^2-1)+(x+3)}{x^2-1}=x+2+\\frac{x+3}{x^2-1}$$",
          "$x\\to\\pm\\infty$ iken kalan terim $\\frac{x+3}{x^2-1}\\to 0$ olduğundan $y=x+2$ iki uçta da eğik asimptottur. Eğrinin asimptota göre konumunu fark fonksiyonu $d(x)=f(x)-(x+2)$ belirler.",
          "$$d(x)=\\frac{x+3}{(x+1)(x-1)}$$",
          "Kesim noktası: $d(x)=0\\iff x=-3$ (tanım kümesinde!). Ordinat $y=-3+2=-1$ olup eğri asimptotu $(-3,-1)$ noktasında keser.",
          "$-3<-1<1$ tek katlı kökleriyle $d(x)$ işaret tablosu kurulur: $(-3,-1)\\cup(1,\\infty)$ üzerinde $d(x)>0$ (eğri asimptotun üstünde); $(-\\infty,-3)\\cup(-1,1)$ üzerinde $d(x)<0$ (eğri asimptotun altında)."
        ],
        "answer": "Düşey asimptotlar $x=\\pm 1$, eğik asimptot $y=x+2$; kesim noktası $(-3,-1)$; üstte $(-3,-1)\\cup(1,\\infty)$, altta $(-\\infty,-3)\\cup(-1,1)$."
      },
      {
        "number": 68,
        "title": "Tam eğri çizimi: simetri, asimptot, ekstremum ve büküm koordinatları",
        "difficulty": "zor",
        "source": {
          "kind": "Özgün çalışma sorusu · 2. Vize / Final",
          "name": "Bologna 9–15. hafta · OpenStax Calculus Vol. 1",
          "number": "Çalışma 68",
          "url": "https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph"
        },
        "prompt": [
          "$f(x)=\\frac{x}{x^2+1}$ fonksiyonunun tam eğri analizini yap: tanım kümesi, simetri, eksen kesişimleri, asimptotlar, artan–azalan aralıklar, yerel ekstremumlar, konkavlık ve tüm büküm noktalarının koordinatlarını bul."
        ],
        "steps": [
          "Tanım kümesi, simetri ve kesişimler: Payda $x^2+1\\ge 1>0$ olduğundan $D_f=\\mathbb R$’dir. $f(-x)=-f(x)$ sağlandığı için $f$ tek fonksiyondur (orijine göre simetrik). Tek eksen kesişimi $(0,0)$ noktasıdır.",
          "Asimptotlar: Payda hiç sıfır olmadığından düşey asimptot yoktur. İki uçta yatay asimptot $y=0$ doğrusudur ($x\\to +\\infty$ iken $0^+$’dan, $x\\to -\\infty$ iken $0^-$’den yaklaşır).",
          "$$\\lim_{x\\to\\pm\\infty}\\frac{x}{x^2+1}=0$$",
          "Birinci türev: Bölüm kuralıyla $f'(x)$ hesaplanır. Payda $(x^2+1)^2>0$ olduğundan işareti yalnız $1-x^2$ belirler.",
          "$$f'(x)=\\frac{(x^2+1)-x(2x)}{(x^2+1)^2}=\\frac{1-x^2}{(x^2+1)^2}$$",
          "Kritik noktalar $x=-1$ ve $x=1$’dir. $(-\\infty,-1)$ ve $(1,\\infty)$ aralıklarında $f'<0$ (azalan), $(-1,1)$ aralığında $f'>0$ (artan). Yerel ve mutlak minimum $\\left(-1,-\\frac12\\right)$, yerel ve mutlak maksimum $\\left(1,\\frac12\\right)$ olur.",
          "İkinci türev: Bölüm kuralını sadeleştirerek $f''(x)$ ifadesini çarpanlarına ayır.",
          "$$f''(x)=\\frac{-2x(x^2+1)^2-(1-x^2)\\cdot 4x(x^2+1)}{(x^2+1)^4}=\\frac{2x(x^2-3)}{(x^2+1)^3}$$",
          "Kökler $x=-\\sqrt3$, $x=0$ ve $x=\\sqrt3$ (hepsi tek katlı) olup konkavlık her üçünde de yön değiştirir: $(-\\infty,-\\sqrt3)$ ve $(0,\\sqrt3)$ aralıklarında $f''<0$ (aşağı konkav); $(-\\sqrt3,0)$ ve $(\\sqrt3,\\infty)$ aralıklarında $f''>0$ (yukarı konkav).",
          "Büküm noktalarının ordinatlarını özgün $f$’de yerine koy: $f(\\pm\\sqrt3)=\\frac{\\pm\\sqrt3}{3+1}=\\pm\\frac{\\sqrt3}{4}$ ve $f(0)=0$. Böylece üç büküm noktası $\\left(-\\sqrt3,-\\frac{\\sqrt3}{4}\\right)$, $(0,0)$ ve $\\left(\\sqrt3,\\frac{\\sqrt3}{4}\\right)$ olur."
        ],
        "answer": "$D_f=\\mathbb R$, tek fonksiyon, yatay asimptot $y=0$; azalan $(-\\infty,-1]\\cup[1,\\infty)$, artan $[-1,1]$; min $\\left(-1,-\\frac12\\right)$, max $\\left(1,\\frac12\\right)$; büküm noktaları $\\left(-\\sqrt3,-\\frac{\\sqrt3}{4}\\right)$, $(0,0)$ ve $\\left(\\sqrt3,\\frac{\\sqrt3}{4}\\right)$."
      },
      {
        "number": 87,
        "title": "Köşe noktalı parçalı fonksiyonda süreklilik, kritik noktalar ve ekstremumlar",
        "difficulty": "zor",
        "source": {
          "name": "UBC · MATH 100, Aralık 2010 Finali",
          "url": "https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100/December_2010/Question_04_(c)",
          "number": "Question 4(c)",
          "kind": "Yurt dışı · Çıkmış final · EN"
        },
        "prompt": [
          "Aşağıdaki parçalı fonksiyonun $x=1$ noktasındaki sürekliliğini kontrol et; tüm kritik noktalarını, artan–azalan aralıklarını ve yerel ekstremumlarını bul.",
          "$$f(x)=\\begin{cases}\\dfrac{4}{\\pi}\\arctan x,&x\\ge 1,\\\\2-x^4,&x<1.\\end{cases}$$"
        ],
        "steps": [
          "Önce birleşim noktası $x=1$’deki sürekliliği kontrol et. Her iki parça kendi açık aralığında süreklidir; sınırda sol ve sağ değerleri karşılaştır.",
          "$$\\lim_{x\\to 1^-}f(x)=2-1^4=1,\\qquad f(1)=\\lim_{x\\to 1^+}f(x)=\\frac{4}{\\pi}\\arctan 1=\\frac{4}{\\pi}\\cdot\\frac{\\pi}{4}=1$$",
          "Sol limit, sağ limit ve $f(1)$ eşit olduğundan $f$ tüm $\\mathbb R$ üzerinde süreklidir. Şimdi her iki açık dalda türev al.",
          "$$f'(x)=\\begin{cases}\\dfrac{4}{\\pi(1+x^2)},&x>1,\\\\-4x^3,&x<1.\\end{cases}$$",
          "$x<1$ dalında $f'(x)=0\\iff x=0$ (kritik nokta). $x>1$ dalında $f'(x)>0$ hiç sıfırlanmaz. $x=1$’de sol türev $-4(1)^3=-4$ ile sağ türev $\\frac{4}{\\pi(1+1^2)}=\\frac{2}{\\pi}$ farklı olduğundan $f'(1)$ yoktur; $1\\in D_f$ olduğundan $x=1$ de köşe tipinde bir kritik noktadır.",
          "İşaret tablosu: $(-\\infty,0)$ üzerinde $f'>0$ (artan), $(0,1)$ üzerinde $f'<0$ (azalan), $(1,\\infty)$ üzerinde $f'>0$ (artan). Süreklilik nedeniyle birinci türev testi her iki kritik noktada da geçerlidir: $(0,f(0))=(0,2)$ yerel maksimum, $(1,f(1))=(1,1)$ ise köşe noktasında yerel minimumdur."
        ],
        "answer": "$x=1$’de sürekli; kritik noktalar $x=0$ ve $x=1$ (köşe); artan $(-\\infty,0)$ ve $(1,\\infty)$, azalan $(0,1)$; yerel maksimum $(0,2)$, yerel minimum $(1,1)$."
      },
      {
        "number": 88,
        "title": "f(x) = ln x / √x fonksiyonunda konkavlık aralıkları ve büküm noktası",
        "difficulty": "orta",
        "source": {
          "name": "UBC · MATH 100, Aralık 2014 Finali",
          "url": "https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100/December_2014/Question_08_(f)",
          "number": "Question 8(f)",
          "kind": "Yurt dışı · Çıkmış final · EN"
        },
        "prompt": [
          "$x>0$ için tanımlı $f(x)=\\dfrac{\\ln x}{\\sqrt{x}}$ fonksiyonunun ikinci türevini hesapla; konkavlık aralıklarını ve büküm noktasının koordinatlarını bul."
        ],
        "steps": [
          "$f(x)=x^{-1/2}\\ln x$ yazarak çarpım (veya bölüm) kuralıyla birinci türevi hesapla.",
          "$$f'(x)=-\\frac{1}{2}x^{-3/2}\\ln x+x^{-1/2}\\cdot\\frac{1}{x}=\\frac{2-\\ln x}{2x^{3/2}}$$",
          "Şimdi ikinci türevi alıp tek kesir hâlinde sadeleştir.",
          "$$f''(x)=\\frac{\\left(-\\frac{1}{x}\\right)(2x^{3/2})-(2-\\ln x)(3x^{1/2})}{4x^3}=\\frac{-2x^{1/2}-6x^{1/2}+3x^{1/2}\\ln x}{4x^3}=\\frac{3\\ln x-8}{4x^{5/2}}$$",
          "$x>0$ için payda $4x^{5/2}>0$ olduğundan $f''$ işaretini yalnız $3\\ln x-8$ belirler. Sıfırı $3\\ln x-8=0\\iff \\ln x=\\frac{8}{3}\\iff x=e^{8/3}$ noktasındadır.",
          "$(0,e^{8/3})$ aralığında $\\ln x<\\frac{8}{3}\\implies f''(x)<0$ (aşağı konkav); $(e^{8/3},\\infty)$ aralığında $\\ln x>\\frac{8}{3}\\implies f''(x)>0$ (yukarı konkav). Ordinatı $f(e^{8/3})=\\frac{8/3}{e^{4/3}}=\\frac{8}{3e^{4/3}}$ olup tek büküm noktası bulunur."
        ],
        "answer": "Aşağı konkav $(0,e^{8/3})$, yukarı konkav $(e^{8/3},\\infty)$; büküm noktası $\\left(e^{8/3},\\dfrac{8}{3e^{4/3}}\\right)$."
      },
      {
        "number": 89,
        "title": "Düşey asimptotlu rasyonel fonksiyonda monotonluk ve ikinci türev testi",
        "difficulty": "orta",
        "source": {
          "name": "UBC · MATH 104, Aralık 2016 Finali",
          "url": "https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH104/December_2016/Question_11_(b)",
          "number": "Question 11(b)",
          "kind": "Yurt dışı · Çıkmış final · EN"
        },
        "prompt": [
          "$f(x)=\\dfrac{x^2-2}{(x-2)^2}$ fonksiyonu için $f'(x)$ ve $f''(x)$ türevlerini hesapla; artan–azalan aralıkları ve varsa tüm yerel ekstremumları belirle."
        ],
        "steps": [
          "Tanım kümesi $D_f=\\mathbb R\\setminus\\{2\\}$’dir ($x=2$ noktasında pay $2\\ne 0$ olduğundan düşey asimptot vardır). Bölüm kuralıyla $f'(x)$’i bul ve $(x-2)$ çarpanını sadeleştir.",
          "$$f'(x)=\\frac{2x(x-2)^2-(x^2-2)\\cdot 2(x-2)}{(x-2)^4}=\\frac{2x(x-2)-2(x^2-2)}{(x-2)^3}=\\frac{4(1-x)}{(x-2)^3}$$",
          "Benzer biçimde $f''(x)$’i hesapla.",
          "$$f''(x)=\\frac{-4(x-2)^3-4(1-x)\\cdot 3(x-2)^2}{(x-2)^6}=\\frac{-4(x-2)-12(1-x)}{(x-2)^4}=\\frac{4(2x-1)}{(x-2)^4}$$",
          "$f'(x)$ işaret tablosunda hem kritik nokta $x=1$ ($f'(1)=0$) hem de tanımsızlık noktası $x=2$ yer alır: $(-\\infty,1)$ üzerinde $f'<0$ (azalan), $(1,2)$ üzerinde $f'>0$ (artan), $(2,\\infty)$ üzerinde $f'<0$ (azalan).",
          "$x=1$ noktasında $f(1)=\\frac{1-2}{(-1)^2}=-1$ ve $f''(1)=\\frac{4(2-1)}{(-1)^4}=4>0$ olduğundan $(1,-1)$ yerel minimumdur. $x=2$ tanım kümesinde olmadığından $f'$’nin $+\\to -$ değişimi yerel maksimum vermez; yerel maksimum yoktur."
        ],
        "answer": "$f'(x)=\\dfrac{4(1-x)}{(x-2)^3}$, $f''(x)=\\dfrac{4(2x-1)}{(x-2)^4}$; azalan $(-\\infty,1)$ ve $(2,\\infty)$, artan $(1,2)$; yerel minimum $(1,-1)$, yerel maksimum yoktur."
      },
      {
        "number": 90,
        "title": "Polinom bölmesiyle düşey ve eğik asimptotların belirlenmesi",
        "difficulty": "orta",
        "source": {
          "name": "UBC · MATH 104, Aralık 2012 Finali",
          "url": "https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH104/December_2012/Question_02_(d)",
          "number": "Question 2(d)",
          "kind": "Yurt dışı · Çıkmış final · EN"
        },
        "prompt": [
          "$f(x)=\\dfrac{2x^3}{3x^2-9}$ fonksiyonunun tüm düşey, yatay ve eğik asimptotlarını bul."
        ],
        "steps": [
          "Paydayı çarpanlarına ayır: $3x^2-9=3(x^2-3)=3(x-\\sqrt{3})(x+\\sqrt{3})$. Pay $x=\\pm\\sqrt{3}$ noktalarında $\\pm 6\\sqrt{3}\\ne 0$ olduğundan her iki nokta da sadeleşmez ve tek taraflı limitler $\\pm\\infty$ olur.",
          "Bu nedenle $x=-\\sqrt{3}$ ve $x=\\sqrt{3}$ doğruları düşey asimptotlardır. Payın derecesi ($3$) paydanın derecesinden ($2$) büyük olduğundan $\\lim_{x\\to\\pm\\infty}f(x)=\\pm\\infty$ çıkar; dolayısıyla yatay asimptot yoktur.",
          "Derece farkı tam $1$ olduğundan eğik asimptot vardır. Polinom bölmesiyle $2x^3=\\frac{2}{3}x(3x^2-9)+6x$ özdeşliğini yazıp her terimi $3x^2-9$ ile böl.",
          "$$f(x)=\\frac{2}{3}x+\\frac{6x}{3x^2-9}=\\frac{2}{3}x+\\frac{2x}{x^2-3}$$",
          "$x\\to\\pm\\infty$ iken kalan terim $\\frac{2x}{x^2-3}\\to 0$ olduğundan $y=\\frac{2}{3}x$ doğrusu her iki uçta da eğik asimptottur."
        ],
        "answer": "Düşey asimptotlar $x=-\\sqrt{3}$ ve $x=\\sqrt{3}$; yatay asimptot yoktur; eğik asimptot $y=\\dfrac{2}{3}x$."
      },
      {
        "number": 91,
        "title": "Dördüncü derece polinomda tam eğri çizimi ve yatay eyer büküm noktası",
        "difficulty": "zor",
        "source": {
          "name": "UBC · MATH 102, Aralık 2011 Finali",
          "url": "https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH102/December_2011/Question_04_(vi)",
          "number": "Question 4(i–vi)",
          "kind": "Yurt dışı · Çıkmış final · EN"
        },
        "prompt": [
          "$f(x)=\\dfrac{1}{4}x^4-2x^3+\\dfrac{9}{2}x^2$ fonksiyonunun tam eğri analizini yap: tanım kümesi, eksen kesişimleri, asimptotlar, artan–azalan aralıklar, ekstremumlar, konkavlık ve tüm büküm noktalarını bul."
        ],
        "steps": [
          "Tanım kümesi, asimptotlar ve kesişimler: $f$ bir polinom olduğundan $D_f=\\mathbb R$’dir, $\\lim_{x\\to\\pm\\infty}f(x)=+\\infty$ ve düşey, yatay veya eğik asimptot yoktur. Çarpanlara ayırınca $f(x)=\\frac{1}{4}x^2(x^2-8x+18)$ elde edilir; $x^2-8x+18=(x-4)^2+2>0$ olduğundan tek eksen kesişimi $(0,0)$’dır.",
          "Birinci türev ve monotonluk: $f'(x)$’i çarpanlarına ayırarak kritik noktaları bul.",
          "$$f'(x)=x^3-6x^2+9x=x(x-3)^2$$",
          "Kritik noktalar $x=0$ (tek katlı) ve $x=3$ (çift katlı) noktalarıdır. $(-\\infty,0)$ üzerinde $f'<0$ (azalan); $(0,3)$ ve $(3,\\infty)$ üzerinde $f'>0$ (artan) olur. Süreklilik nedeniyle $f$, $(-\\infty,0)$ üzerinde kesin azalan ve $(0,\\infty)$ üzerinde kesin artandır.",
          "Ekstremumlar: $x=0$’da türev $-\\to +$ döndüğünden $(0,0)$ yerel ve aynı zamanda mutlak minimumdur. $x=3$’te $(x-3)^2\\ge 0$ işaret değiştirmediğinden ekstremum oluşmaz; $(3,\\frac{27}{4})$ yatay teğetli eyer (büküm) noktasıdır.",
          "İkinci türev ve büküm noktaları: $f''(x)=3x^2-12x+9=3(x-1)(x-3)$ kökleri $x=1$ ve $x=3$ (ikisi de tek katlı) olup $(-\\infty,1)\\cup(3,\\infty)$ üzerinde $f''>0$ (yukarı konkav), $(1,3)$ üzerinde $f''<0$ (aşağı konkav) bulunur.",
          "$$f(1)=\\frac{1}{4}-2+\\frac{9}{2}=\\frac{11}{4},\\qquad f(3)=\\frac{81}{4}-54+\\frac{81}{2}=\\frac{27}{4}$$"
        ],
        "answer": "$D_f=\\mathbb R$, tek kesişim $(0,0)$, asimptot yok; azalan $(-\\infty,0)$, artan $(0,\\infty)$; yerel ve mutlak minimum $(0,0)$, $x=3$’te yatay teğetli büküm; yukarı konkav $(-\\infty,1)\\cup(3,\\infty)$, aşağı konkav $(1,3)$; büküm noktaları $\\left(1,\\dfrac{11}{4}\\right)$ ve $\\left(3,\\dfrac{27}{4}\\right)$."
      }
    ]
  }
];
