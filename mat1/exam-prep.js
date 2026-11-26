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
      }
    ]
  }
];
