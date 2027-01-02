// Bu dosya tools/build-ornek-sinav.js ile ders-kasasi/Örnek Sınav Soruları notlarından üretildi; elle düzenleme.
window.MAT1_ORNEK_SINAV = {
 "course": "MAT1",
 "exams": [
  "1. Vize",
  "2. Vize",
  "Final"
 ],
 "modules": [
  {
   "id": "01",
   "title": "Reel ve kompleks sayılar"
  },
  {
   "id": "02",
   "title": "Reel sayı dizileri"
  },
  {
   "id": "03",
   "title": "Fonksiyonlar ve grafikler"
  },
  {
   "id": "04",
   "title": "Limit – yaklaşma ve yöntem seçimi"
  },
  {
   "id": "05",
   "title": "Süreklilik ve ara değer"
  },
  {
   "id": "06",
   "title": "Türevin anlamı ve doğrusal yaklaşım"
  },
  {
   "id": "07",
   "title": "Türev kuralları ve kapalı türev"
  },
  {
   "id": "08",
   "title": "Üstel, logaritmik ve ters fonksiyonlar"
  },
  {
   "id": "09",
   "title": "Belirsizlikler, ekstremum ve teoremler"
  },
  {
   "id": "10",
   "title": "Türev testleri ve eğri çizimi"
  }
 ],
 "questions": [
  {
   "id": "MAT1-V1-S1",
   "exam": "1. Vize",
   "moduleId": "01",
   "module": "Reel ve kompleks sayılar",
   "number": 1,
   "title": "Mutlak değerli eşitsizlik",
   "topic": "Mutlak değerli eşitsizlik",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 32, Bahar 2019 Midterm 1 soru 4",
    "url": "https://math.berkeley.edu/~jhicks/classes/spring19math32/coursefiles/midterm1b.pdf#page=5"
   },
   "prompt": "$|3x-3| < x$ eşitsizliğini sağlayan reel sayılar kümesini aralık gösterimiyle yazınız.",
   "steps": [
    "Sol taraf $\\ge 0$ olduğundan bir çözüm için $x>0$ olmalıdır.",
    "$x>0$ iken $|3x-3|<x \\iff -x < 3x-3 < x$.",
    "Sağ eşitsizlik: $3x-3<x \\Rightarrow x<\\tfrac32$. Sol eşitsizlik: $-x<3x-3 \\Rightarrow x>\\tfrac34$.",
    "İkisi birlikte (ve $x>0$ zaten sağlanıyor):\n$$\\tfrac34 < x < \\tfrac32$$"
   ],
   "answer": "$\\left(\\tfrac34,\\ \\tfrac32\\right)$"
  },
  {
   "id": "MAT1-V1-S2",
   "exam": "1. Vize",
   "moduleId": "01",
   "module": "Reel ve kompleks sayılar",
   "number": 2,
   "title": "Rasyonel eşitsizlik (işaret tablosu)",
   "topic": "Rasyonel eşitsizlik",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 32 (Precalculus), Güz 2016 Pratik 1. ara sınav soru 1",
    "url": "https://math.berkeley.edu/~appelton/math32/practice_midterm1.pdf#page=2"
   },
   "prompt": "$\\dfrac{x-1}{x+1} > 0$ eşitsizliğini çözünüz; cevabı aralık(lar) olarak yazınız.",
   "steps": [
    "Kritik noktalar: pay için $x=1$, payda için $x=-1$ (tanımsız).",
    "İşaret tablosu: $x<-1$ iken $\\frac{-}{-}=+$; $-1<x<1$ iken $\\frac{-}{+}=-$; $x>1$ iken $\\frac{+}{+}=+$.",
    "Kesin eşitsizlik olduğundan $x=1$ dahil değil; $x=-1$ zaten tanımsız."
   ],
   "answer": "$(-\\infty,-1)\\cup(1,\\infty)$"
  },
  {
   "id": "MAT1-V1-S3",
   "exam": "1. Vize",
   "moduleId": "01",
   "module": "Reel ve kompleks sayılar",
   "number": 3,
   "title": "Apollonius çemberi: $|z-p| = 2|z-q|$",
   "topic": "Kompleks sayılarda modül ve geometri",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "Purdue Üniv. · MA 425/525, 1. ara sınav hazırlık soruları soru 4",
    "url": "https://www.math.purdue.edu/~kdatchev/425%7C525/mid1prac.pdf#page=1"
   },
   "prompt": "Kompleks düzlemde $1+5i$ noktasına uzaklığı, $1-i$ noktasına uzaklığının iki katı olan noktaların oluşturduğu eğri bir $C$ çemberidir. $C$'nin merkezini ve yarıçapını bulunuz. Sonucu, çemberin $\\operatorname{Re} z = 1$ doğrusu üzerindeki çap uç noktalarını hesaplayarak doğrulayınız.",
   "steps": [
    "$z=x+iy$ ve $u=x-1$ diyelim. Koşul: $|z-(1+5i)|^2 = 4\\,|z-(1-i)|^2$.\n$$u^2+(y-5)^2 = 4\\big[u^2+(y+1)^2\\big]$$",
    "Açalım: $u^2+y^2-10y+25 = 4u^2+4y^2+8y+4 \\Rightarrow 3u^2+3y^2+18y-21=0$.",
    "$3$'e bölüp tam kare: $u^2+(y+3)^2 = 16$, yani $(x-1)^2+(y+3)^2=16$.",
    "Kontrol: $x=1$ doğrusunda $y=1$ ve $y=-7$ noktaları. $z=1+i$: $|1+i-(1+5i)|=4$, $|1+i-(1-i)|=2$ ✓. $z=1-7i$: uzaklıklar $12$ ve $6$ ✓. Çap uçları $1+i$ ve $1-7i$, orta nokta $1-3i$, çap $8$."
   ],
   "answer": "Merkez $1-3i$, yarıçap $4$."
  },
  {
   "id": "MAT1-V1-S4",
   "exam": "1. Vize",
   "moduleId": "01",
   "module": "Reel ve kompleks sayılar",
   "number": 4,
   "title": "De Moivre ile $\\cos 5\\theta$ ve $\\sin 5\\theta$",
   "topic": "De Moivre formülü",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC San Diego · Math 120A, Kış 2020 1. ara sınav pratik soruları soru 2",
    "url": "https://mathweb.ucsd.edu/~jmckerna/Teaching/19-20/Winter/120A/practice1.pdf#page=1"
   },
   "prompt": "$\\cos 5\\theta$ ve $\\sin 5\\theta$ için yalnızca $\\cos\\theta$ ve $\\sin\\theta$ içeren formüller bulunuz.",
   "steps": [
    "$c=\\cos\\theta$, $s=\\sin\\theta$. De Moivre: $(c+is)^5 = \\cos 5\\theta + i\\sin 5\\theta$.",
    "Binom açılımı: $(c+is)^5 = c^5 + 5c^4(is) + 10c^3(is)^2 + 10c^2(is)^3 + 5c(is)^4 + (is)^5$.",
    "$i^2=-1$, $i^3=-i$, $i^4=1$, $i^5=i$ kullanılarak:\n$$(c+is)^5 = \\big(c^5 - 10c^3s^2 + 5cs^4\\big) + i\\big(5c^4s - 10c^2s^3 + s^5\\big)$$",
    "Reel ve sanal kısımlar eşitlenir."
   ],
   "answer": "$\\cos 5\\theta = \\cos^5\\theta - 10\\cos^3\\theta\\sin^2\\theta + 5\\cos\\theta\\sin^4\\theta$, $\\quad \\sin 5\\theta = 5\\cos^4\\theta\\sin\\theta - 10\\cos^2\\theta\\sin^3\\theta + \\sin^5\\theta$"
  },
  {
   "id": "MAT1-V1-S5",
   "exam": "1. Vize",
   "moduleId": "01",
   "module": "Reel ve kompleks sayılar",
   "number": 5,
   "title": "$z^2=4j$ ve $z^3=-8j$ denklemlerinin kökleri",
   "topic": "Kompleks n. kökler",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "Univ. of Liverpool · MATH 191, Ocak 2007 sınavı soru 15",
    "url": "https://liverpool.ac.uk/~maryrees/homepagemath191/math191_jan07.pdf#page=4"
   },
   "prompt": "($j$ sanal birimdir, $j^2=-1$.) $a,b$ reel olmak üzere $a+bj$ biçimindeki tüm $z$'leri bulunuz:\na) $z^2 = 4j$; b) $z^3 = -8j$. (İpucu: De Moivre teoremi işe yarayabilir.)",
   "steps": [
    "a) $4j = 4e^{j\\pi/2}$. Kökler: $z_k = 2\\,e^{j(\\pi/4 + k\\pi)}$, $k=0,1$.\n$$z_0 = 2\\left(\\tfrac{\\sqrt2}{2}+j\\tfrac{\\sqrt2}{2}\\right)=\\sqrt2+\\sqrt2\\,j,\\qquad z_1=-\\sqrt2-\\sqrt2\\,j$$",
    "b) $-8j = 8e^{j3\\pi/2}$ (veya $8e^{-j\\pi/2}$). Modül: $\\sqrt[3]{8}=2$; argümanlar $\\frac{\\pi}{2}+\\frac{2k\\pi}{3}$, $k=0,1,2$ ($\\frac{3\\pi/2}{3}=\\frac{\\pi}{2}$).",
    "$k=0$: $2e^{j\\pi/2}=2j$. $k=1$: $2e^{j7\\pi/6}=-\\sqrt3-j$. $k=2$: $2e^{j11\\pi/6}=\\sqrt3-j$.",
    "Kontrol: $(2j)^3 = 8j^3=-8j$ ✓."
   ],
   "answer": "a) $\\pm(\\sqrt2+\\sqrt2\\,j)$; b) $2j,\\ -\\sqrt3-j,\\ \\sqrt3-j$"
  },
  {
   "id": "MAT1-V1-S6",
   "exam": "1. Vize",
   "moduleId": "01",
   "module": "Reel ve kompleks sayılar",
   "number": 6,
   "title": "Kümelerin supremum ve infimumu",
   "topic": "Supremum-infimum",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Univ. of Utah · Math 3210, Güz 2023 Midterm 1 soru 1",
    "url": "https://www.math.utah.edu/~bragg/3210_F23_MT1_solutions.pdf#page=2"
   },
   "prompt": "Aşağıdaki $\\mathbb{R}$ alt kümelerinin supremum ve infimumunu bulunuz (gerekçe istenmiyor):\n(a) $(-4,3]\\cup(5,7]$ (b) $\\{x\\in\\mathbb{R} \\mid x^2<1\\}$ (c) $\\left\\{\\dfrac{15n-1}{3n+1} \\;\\middle|\\; n\\in\\mathbb{N}\\right\\}$",
   "steps": [
    "(a) En büyük eleman $7$ (kümeye ait), alt sınırların en büyüğü $-4$ (kümeye ait değil): $\\sup=7$, $\\inf=-4$.",
    "(b) Küme $(-1,1)$: $\\sup=1$, $\\inf=-1$ (ikisi de kümede değil).",
    "(c) Bölme yapalım:\n$$\\frac{15n-1}{3n+1} = 5 - \\frac{6}{3n+1}$$\n$\\frac{6}{3n+1}$, $n$ arttıkça azalır ve $0$'a gider; dolayısıyla dizi artandır. En küçük değer $n=1$'de: $5-\\frac64=\\frac72$. Terimler $5$'i hiç geçmez ama $5$'e keyfi yaklaşır.",
    "Kaynaktaki resmî çözümle aynı."
   ],
   "answer": "(a) $\\sup=7,\\ \\inf=-4$; (b) $\\sup=1,\\ \\inf=-1$; (c) $\\sup=5$ (maksimum yok), $\\inf=\\min=\\frac72$"
  },
  {
   "id": "MAT1-V1-S7",
   "exam": "1. Vize",
   "moduleId": "01",
   "module": "Reel ve kompleks sayılar",
   "number": 7,
   "title": "$\\sup(kS) = k\\sup S$",
   "topic": "Supremum ve tamlık aksiyomu",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Texas A&M · MATH 409, Güz 2021 Midterm 1 soru 4",
    "url": "https://sites.brown.edu/drpeyam/files/2023/01/Midterm-1-1.pdf#page=5"
   },
   "prompt": "$S$, $\\mathbb{R}$'nin boş olmayan sınırlı bir alt kümesi olsun.\n(a) $\\sup S = M$ tanımını veriniz.\n(b) $k>0$ için $kS=\\{ks \\mid s\\in S\\}$ olsun. $\\sup(kS) = k\\,\\sup(S)$ olduğunu gösteriniz. (İpucu: $M=\\sup S$ deyip $\\sup(kS)=kM$ olduğunu gösterin.)\n(c) (b) şıkkı $k<0$ için de doğru mudur? Neden?",
   "steps": [
    "(a) $M=\\sup S$: (i) her $s\\in S$ için $s\\le M$ (üst sınır); (ii) $S$'nin her üst sınırı $b$ için $M\\le b$ (en küçük üst sınır). Eşdeğeri: her $\\varepsilon>0$ için $s>M-\\varepsilon$ olan bir $s\\in S$ vardır.",
    "(b) Üst sınır: $s\\le M$ ve $k>0$ ⇒ $ks\\le kM$; yani $kM$, $kS$'nin üst sınırıdır.",
    "En küçük olma: $\\varepsilon>0$ verilsin. $\\frac{\\varepsilon}{k}>0$ için $s>M-\\frac{\\varepsilon}{k}$ olan $s\\in S$ vardır. O zaman $ks > kM-\\varepsilon$ ve $ks\\in kS$. Demek ki $kM-\\varepsilon$ üst sınır değildir.\n$$\\Rightarrow \\sup(kS) = kM = k\\sup S$$",
    "(c) Hayır. $k<0$ ile çarpmak eşitsizliği ters çevirir: $s\\ge m=\\inf S$ ⇒ $ks\\le km$. Aynı argümanla $\\sup(kS)=k\\inf S$ olur. Örnek: $S=[0,1]$, $k=-1$: $kS=[-1,0]$, $\\sup(kS)=0$ ama $k\\sup S=-1$."
   ],
   "answer": "(b) $\\sup(kS)=k\\sup S$ ($k>0$); (c) Yanlış; $k<0$ için $\\sup(kS)=k\\inf S$."
  },
  {
   "id": "MAT1-V1-S8",
   "exam": "1. Vize",
   "moduleId": "02",
   "module": "Reel sayı dizileri",
   "number": 8,
   "title": "Tanımla limit ispatı",
   "topic": "Dizi limiti (ε–N tanımı)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Texas A&M · MATH 409, Güz 2021 Midterm 1 soru 2",
    "url": "https://sites.brown.edu/drpeyam/files/2023/01/Midterm-1-1.pdf#page=3"
   },
   "prompt": "(a) \"$(s_n)$ dizisi $s$'ye yakınsar\" ifadesini tanımlayınız.\n(b) Limit tanımını kullanarak\n$$\\lim_{n\\to\\infty}\\frac{2n+3}{5n+7}=\\frac25$$\nolduğunu gösteriniz.",
   "steps": [
    "(a) Her $\\varepsilon>0$ için öyle bir $N$ vardır ki $n>N$ olduğunda $|s_n-s|<\\varepsilon$ olur.",
    "(b) Farkı sadeleştirelim:\n$$\\left|\\frac{2n+3}{5n+7}-\\frac25\\right| = \\left|\\frac{5(2n+3)-2(5n+7)}{5(5n+7)}\\right| = \\frac{1}{5(5n+7)} < \\frac{1}{25n}$$",
    "$\\varepsilon>0$ verilsin; $N=\\frac{1}{25\\varepsilon}$ seçelim. $n>N$ ise $\\frac{1}{25n}<\\varepsilon$, dolayısıyla fark $<\\varepsilon$."
   ],
   "answer": "$N=\\dfrac{1}{25\\varepsilon}$ seçimi yeterlidir; limit $\\frac25$'tir."
  },
  {
   "id": "MAT1-V1-S9",
   "exam": "1. Vize",
   "moduleId": "02",
   "module": "Reel sayı dizileri",
   "number": 9,
   "title": "Rekürsif dizi: $s_{n+1}=\\frac{s_n}{2}+\\frac{1}{s_n}$",
   "topic": "Sınırlı monoton dizi teoremi, rekürsif dizi",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Texas A&M · MATH 409, Güz 2021 Midterm 1 soru 3",
    "url": "https://sites.brown.edu/drpeyam/files/2023/01/Midterm-1-1.pdf#page=4"
   },
   "prompt": "(a) Monoton dizi teoremini ifade ediniz.\n(b) $s_1=2$ ve $s_{n+1}=\\dfrac{s_n}{2}+\\dfrac{1}{s_n}$ ile tanımlı $(s_n)$ dizisinin yakınsak olduğunu gösterip limitini bulunuz. (İpucu: Önce tümevarımla $s_n\\ge\\sqrt2$ olduğunu gösterin.)",
   "steps": [
    "(a) Monoton ve sınırlı her reel dizi yakınsaktır (artan + üstten sınırlı ⇒ $\\sup$'a; azalan + alttan sınırlı ⇒ $\\inf$'e yakınsar).",
    "Alt sınır: $s_1=2\\ge\\sqrt2$. $s_n>0$ ise aritmetik–geometrik ortalama eşitsizliğiyle\n$$s_{n+1}=\\frac12\\left(s_n+\\frac{2}{s_n}\\right)\\ge\\sqrt{s_n\\cdot\\frac{2}{s_n}}=\\sqrt2$$",
    "Monotonluk: $s_{n+1}-s_n = \\frac{1}{s_n}-\\frac{s_n}{2} = \\frac{2-s_n^2}{2s_n}\\le 0$ (çünkü $s_n^2\\ge2$). Dizi azalandır.",
    "Azalan ve alttan sınırlı ⇒ yakınsak, limit $L\\ge\\sqrt2$. Rekürsiyonda limit alınırsa $L=\\frac L2+\\frac1L \\Rightarrow L^2=2 \\Rightarrow L=\\sqrt2$."
   ],
   "answer": "Dizi azalan ve $\\sqrt2$ ile alttan sınırlıdır; $\\lim s_n=\\sqrt2$."
  },
  {
   "id": "MAT1-V1-S10",
   "exam": "1. Vize",
   "moduleId": "02",
   "module": "Reel sayı dizileri",
   "number": 10,
   "title": "Rekürsif dizi: $a_{n+1}=\\frac{5a_n}{3+a_n}$",
   "topic": "Rekürsif dizi limiti",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Rutgers Üniv. · Math 311H, Midterm 1 soru 3",
    "url": "https://sites.math.rutgers.edu/~kh754/Math311H/Math311H_Midterm1.pdf#page=4"
   },
   "prompt": "$a_1=1$ ve $a_{n+1}=\\dfrac{5a_n}{3+a_n}$ ile tanımlı diziyi düşünün.\n(a) Her $n$ için $1\\le a_n\\le 2$ olduğunu ve $(a_n)$'nin artan olduğunu ispatlayınız.\n(b) $(a_n)$'nin yakınsadığını ispatlayıp limitini adımlarını gerekçelendirerek hesaplayınız.",
   "steps": [
    "$f(x)=\\frac{5x}{3+x}=5-\\frac{15}{3+x}$, $x>-3$ için artandır.",
    "Tümevarım: $a_1=1\\in[1,2]$. $1\\le a_n\\le2$ ise $f(1)\\le a_{n+1}\\le f(2)$, yani $\\frac54\\le a_{n+1}\\le 2$; dolayısıyla $a_{n+1}\\in[1,2]$.",
    "Artanlık:\n$$a_{n+1}-a_n = \\frac{5a_n-3a_n-a_n^2}{3+a_n}=\\frac{a_n(2-a_n)}{3+a_n}\\ge 0$$",
    "(b) Artan ve üstten $2$ ile sınırlı ⇒ yakınsak; $L=\\lim a_n$ ve $1\\le L\\le2$. Limit alınırsa $L=\\frac{5L}{3+L}\\Rightarrow L^2-2L=0\\Rightarrow L\\in\\{0,2\\}$. $L\\ge1$ olduğundan $L=2$."
   ],
   "answer": "$\\lim a_n = 2$"
  },
  {
   "id": "MAT1-V1-S11",
   "exam": "1. Vize",
   "moduleId": "02",
   "module": "Reel sayı dizileri",
   "number": 11,
   "title": "Yakınsak mı, ıraksak mı? (beş dizi)",
   "topic": "Dizi limiti, alt diziler, $a^n$",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "Univ. of Oregon · Math 253, Kış 2019 Pratik Midterm 1 soru 1",
    "url": "https://pages.uoregon.edu/belias/Classes/253-winter-2019/practice-midterm-1-solutions.pdf#page=1"
   },
   "prompt": "Her dizinin yakınsak mı ıraksak mı olduğunu NEDENİYLE belirtiniz; yakınsaksa limitini bulunuz.\n(a) $a_n=\\sqrt{\\dfrac{4n^2-2n+3}{2n^2+17}}$ (b) $b_n=\\dfrac{n^n}{n!}$ (c) $c_n=\\left(\\tfrac12,-\\tfrac12,\\tfrac13,-\\tfrac23,\\tfrac14,-\\tfrac34,\\tfrac15,-\\tfrac45,\\dots\\right)$ (d) $d_n=8000\\left(\\tfrac{99}{100}\\right)^n$ (e) $e_n=\\dfrac{\\ln n}{\\ln(\\ln n)}$",
   "steps": [
    "(a) Kök içi: pay ve paydayı $n^2$'ye bölünce $\\to\\frac42=2$. $\\sqrt{\\ }$ sürekli olduğundan $a_n\\to\\sqrt2$.",
    "(b) $b_n=\\frac{n}{1}\\cdot\\frac{n}{2}\\cdots\\frac{n}{n}\\ge n$ (her çarpan $\\ge1$, ilki $n$). $b_n\\ge n\\to\\infty$: ıraksak.",
    "(c) Tek indisli alt dizi $\\frac1k\\to0$, çift indisli alt dizi $-\\frac{k-1}{k}\\to-1$. İki alt dizi farklı limitlere gittiğinden dizi ıraksak.",
    "(d) $|r|=\\frac{99}{100}<1$ ⇒ $r^n\\to0$; $d_n\\to0$.",
    "(e) $t=\\ln n\\to\\infty$ dersek $e_n=\\frac{t}{\\ln t}\\to\\infty$ ($\\ln t$, $t$'den çok yavaş büyür). Iraksak."
   ],
   "answer": "(a) $\\sqrt2$; (b) $\\infty$ (ıraksak); (c) ıraksak; (d) $0$; (e) $\\infty$ (ıraksak)"
  },
  {
   "id": "MAT1-V1-S12",
   "exam": "1. Vize",
   "moduleId": "02",
   "module": "Reel sayı dizileri",
   "number": 12,
   "title": "Köklü eşlenik ile dizi limiti",
   "topic": "Köklü eşlenik, dizi limiti",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "Charles Üniv. (Prag) · Mathematics 1, 2024/25 Örnek ara sınav soru 1",
    "url": "https://www.karlin.mff.cuni.cz/~minakov/data/docs/teaching/mathematics1_2024_2025/midtermsample.pdf#page=1"
   },
   "prompt": "Limiti bulunuz:\n$$\\lim_{n\\to\\infty}\\frac{\\sqrt{2n-3}-\\sqrt{2n+3}}{\\sqrt[6]{n}\\left(\\sqrt[3]{n+4}-\\sqrt[3]{n-2}\\right)}$$",
   "steps": [
    "Pay (kare kök eşleniği):\n$$\\sqrt{2n-3}-\\sqrt{2n+3}=\\frac{-6}{\\sqrt{2n-3}+\\sqrt{2n+3}}$$",
    "Küp kök farkı ($A^3-B^3=(A-B)(A^2+AB+B^2)$):\n$$\\sqrt[3]{n+4}-\\sqrt[3]{n-2}=\\frac{6}{A^2+AB+B^2},\\quad A=\\sqrt[3]{n+4},\\ B=\\sqrt[3]{n-2}$$",
    "Bölüm:\n$$\\frac{-6\\,(A^2+AB+B^2)}{6\\,\\sqrt[6]{n}\\,\\big(\\sqrt{2n-3}+\\sqrt{2n+3}\\big)}$$",
    "Pay ve paydayı $n^{2/3}$ ile bölelim: $\\frac{A^2+AB+B^2}{n^{2/3}}\\to3$, $\\frac{\\sqrt[6]{n}\\,(\\sqrt{2n-3}+\\sqrt{2n+3})}{n^{2/3}}=\\sqrt{2-\\frac3n}+\\sqrt{2+\\frac3n}\\to2\\sqrt2$.",
    "Limit $= -\\dfrac{3}{2\\sqrt2}$."
   ],
   "answer": "$-\\dfrac{3\\sqrt2}{4}$"
  },
  {
   "id": "MAT1-V1-S13",
   "exam": "1. Vize",
   "moduleId": "02",
   "module": "Reel sayı dizileri",
   "number": 13,
   "title": "Faktöriyel, üstel ve polinom: büyüme ölçeği",
   "topic": "Özel limitler, sıkıştırma",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "Charles Üniv. (Prag) · Mathematics 1, 2024/25 Örnek ara sınav soru 2",
    "url": "https://www.karlin.mff.cuni.cz/~minakov/data/docs/teaching/mathematics1_2024_2025/midtermsample.pdf#page=1"
   },
   "prompt": "Limiti bulunuz:\n$$\\lim_{n\\to\\infty}\\frac{n!+2^n-3\\cos(n^2)+3n^4}{2n^4+\\ln n-2(n!)-e^n}$$",
   "steps": [
    "En hızlı büyüyen terim $n!$; pay ve paydayı $n!$'e bölelim.",
    "Bilinen limitler: $\\frac{2^n}{n!}\\to0$, $\\frac{e^n}{n!}\\to0$, $\\frac{n^4}{n!}\\to0$, $\\frac{\\ln n}{n!}\\to0$. Ayrıca $\\left|\\frac{3\\cos(n^2)}{n!}\\right|\\le\\frac{3}{n!}\\to0$ (sıkıştırma).",
    "Böylece\n$$\\frac{1+\\frac{2^n}{n!}-\\frac{3\\cos(n^2)}{n!}+\\frac{3n^4}{n!}}{\\frac{2n^4}{n!}+\\frac{\\ln n}{n!}-2-\\frac{e^n}{n!}}\\to\\frac{1}{-2}$$"
   ],
   "answer": "$-\\dfrac12$"
  },
  {
   "id": "MAT1-V1-S14",
   "exam": "1. Vize",
   "moduleId": "02",
   "module": "Reel sayı dizileri",
   "number": 14,
   "title": "Sınırlılık ve monotonluk",
   "topic": "Monotonluk ve sınırlılık",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Dartmouth College · Math 1, Güz 2015 Midterm 1 soru 5",
    "url": "https://math.dartmouth.edu/~m1f15/Math1_Exam1.pdf#page=8"
   },
   "prompt": "(a) $\\{2n+5\\}_{n=0}^{\\infty}$ dizisini düşünün. I) İlk 5 terimini yazınız. II) Dizinin sınırlı olup olmadığını açıklayınız.\n(b) $\\{-3,\\,6,\\,-9,\\,12,\\,-15,\\dots\\}$ dizisini düşünün. I) Genel terimini kapalı formda yazınız. II) Dizi artan mı, azalan mı, hiçbiri mi?",
   "steps": [
    "(a) I) $n=0,\\dots,4$: $5,7,9,11,13$.",
    "II) $2n+5\\ge5$ olduğundan alttan sınırlı; ama her $M$ için $n>\\frac{M-5}{2}$ alınca $2n+5>M$: üstten sınırsız. Dolayısıyla dizi sınırlı değildir.",
    "(b) I) $n\\ge1$ için $a_n=(-1)^n\\,3n$ ($a_1=-3$, $a_2=6$, …).",
    "II) Terimlerin işareti sürekli değişiyor: $a_1<a_2$ ama $a_2>a_3$. Ne artan ne azalan."
   ],
   "answer": "(a) $5,7,9,11,13$; alttan sınırlı, üstten sınırsız ⇒ sınırlı değil. (b) $a_n=(-1)^n3n$; hiçbiri (monoton değil)."
  },
  {
   "id": "MAT1-V1-S15",
   "exam": "1. Vize",
   "moduleId": "03",
   "module": "Fonksiyonlar ve grafikler",
   "number": 15,
   "title": "Bileşke fonksiyon",
   "topic": "Bileşke fonksiyon",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Dartmouth College · Math 1, Güz 2015 Midterm 1 soru 3a",
    "url": "https://math.dartmouth.edu/~m1f15/Math1_Exam1.pdf#page=6"
   },
   "prompt": "$f(x)=\\dfrac{2}{x-1}$ ve $g(x)=\\dfrac{2+x}{x}$ olsun. $(f\\circ g)(x)$'i bulup sadeleştiriniz.",
   "steps": [
    "$g(x)=1+\\frac2x$, tanımı için $x\\ne0$.",
    "$f(g(x))=\\dfrac{2}{g(x)-1}=\\dfrac{2}{2/x}=x$.",
    "Tanım kümesi: $x\\ne0$ ve $g(x)\\ne1$; $g(x)=1+\\frac2x$ hiçbir zaman $1$ olmadığından ek kısıt yok."
   ],
   "answer": "$(f\\circ g)(x)=x$, $x\\ne0$."
  },
  {
   "id": "MAT1-V1-S16",
   "exam": "1. Vize",
   "moduleId": "03",
   "module": "Fonksiyonlar ve grafikler",
   "number": 16,
   "title": "Ters fonksiyon ve birebirlik",
   "topic": "Ters fonksiyon",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Dartmouth College · Math 1, Güz 2015 Midterm 1 soru 6",
    "url": "https://math.dartmouth.edu/~m1f15/Math1_Exam1.pdf#page=9"
   },
   "prompt": "(a) $f(x)=\\dfrac{4}{2x+1}$ fonksiyonunun tersini bulunuz.\n(b) $f^{-1}$'in tanım ve görüntü kümelerini bulunuz.\n(c) $h(x)=\\cos x$ birebir midir? Değilse $h(a)=h(b)$ olan $a\\ne b$ bulunuz.\n(d) $j(x)=3x^3-4$ birebir midir? Açıklayınız.",
   "steps": [
    "(a) $y=\\frac{4}{2x+1}\\Rightarrow 2x+1=\\frac4y\\Rightarrow x=\\frac{4-y}{2y}$.\n$$f^{-1}(x)=\\frac{4-x}{2x}=\\frac2x-\\frac12$$",
    "(b) $f$'nin tanım kümesi $x\\ne-\\frac12$, görüntü kümesi $y\\ne0$ (pay sabit $4$). Ters fonksiyonda yer değiştirir: $f^{-1}$'in tanım kümesi $\\mathbb{R}\\setminus\\{0\\}$, görüntü kümesi $\\mathbb{R}\\setminus\\{-\\frac12\\}$.",
    "(c) Hayır: $\\cos0=\\cos2\\pi=1$ (ya da $\\cos(-x)=\\cos x$).",
    "(d) Evet: $x^3$ kesin artan, dolayısıyla $3x^3-4$ kesin artan; $a<b\\Rightarrow j(a)<j(b)$. (Ya da $3a^3-4=3b^3-4\\Rightarrow a^3=b^3\\Rightarrow a=b$.)"
   ],
   "answer": "$f^{-1}(x)=\\frac{4-x}{2x}$; $D=\\mathbb{R}\\setminus\\{0\\}$, $R=\\mathbb{R}\\setminus\\{-\\frac12\\}$; $\\cos$ birebir değil; $3x^3-4$ birebir."
  },
  {
   "id": "MAT1-V1-S17",
   "exam": "1. Vize",
   "moduleId": "03",
   "module": "Fonksiyonlar ve grafikler",
   "number": 17,
   "title": "$\\cos(\\arctan x)$",
   "topic": "Ters trigonometrik ifade, trig özdeşlikler",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Dartmouth College · Math 1, Güz 2015 Midterm 1 soru 8a",
    "url": "https://math.dartmouth.edu/~m1f15/Math1_Exam1.pdf#page=11"
   },
   "prompt": "$\\cos(\\arctan x)$ için cebirsel bir ifade yazınız.",
   "steps": [
    "$\\theta=\\arctan x$ olsun; $\\theta\\in\\left(-\\frac\\pi2,\\frac\\pi2\\right)$ ve $\\tan\\theta=x$.",
    "$1+\\tan^2\\theta=\\sec^2\\theta\\Rightarrow \\cos^2\\theta=\\frac{1}{1+x^2}$.",
    "Bu aralıkta $\\cos\\theta>0$ olduğundan pozitif kök alınır."
   ],
   "answer": "$\\cos(\\arctan x)=\\dfrac{1}{\\sqrt{1+x^2}}$"
  },
  {
   "id": "MAT1-V1-S18",
   "exam": "1. Vize",
   "moduleId": "03",
   "module": "Fonksiyonlar ve grafikler",
   "number": 18,
   "title": "Üstel rasyonel fonksiyonun tersi ve görüntü kümesi",
   "topic": "Tanım/görüntü kümesi, ters fonksiyon",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "McGill Üniv. · MATH 140 (Calculus I), Deneme ara sınavı soru 2",
    "url": "https://math.mcgill.ca/~shahabi/mock140.pdf#page=1"
   },
   "prompt": "$f(x)=\\dfrac{e^x+10}{2e^x-12}$ olsun.\n(i) Tanım kümesini bulunuz. (ii) $f$'nin birebir olduğunu gösteriniz. (iii) $f^{-1}(x)$ formülünü bulunuz. (iv) $f$'nin görüntü kümesini bulunuz.",
   "steps": [
    "(i) $2e^x-12\\ne0\\iff e^x\\ne6\\iff x\\ne\\ln6$. Tanım kümesi $\\mathbb{R}\\setminus\\{\\ln6\\}$.",
    "(ii) $t=e^x$ dersek $f=\\frac{t+10}{2(t-6)}=\\frac12+\\frac{8}{t-6}$. $t\\mapsto e^x$ birebir, $t\\mapsto\\frac12+\\frac{8}{t-6}$ de birebir ($\\frac{8}{t_1-6}=\\frac{8}{t_2-6}\\Rightarrow t_1=t_2$); bileşke birebirdir.",
    "(iii) $y=\\frac{t+10}{2t-12}\\Rightarrow 2ty-12y=t+10\\Rightarrow t(2y-1)=12y+10$:\n$$f^{-1}(x)=\\ln\\!\\left(\\frac{12x+10}{2x-1}\\right)$$",
    "(iv) $t\\in(0,6)$: $t-6\\in(-6,0)$, $\\frac{8}{t-6}\\in(-\\infty,-\\frac43)$, $f\\in(-\\infty,-\\frac56)$. $t>6$: $\\frac{8}{t-6}\\in(0,\\infty)$, $f\\in(\\frac12,\\infty)$. (Kontrol: $\\frac{12x+10}{2x-1}>0\\iff x<-\\frac56$ veya $x>\\frac12$.)"
   ],
   "answer": "$D=\\mathbb{R}\\setminus\\{\\ln6\\}$; $f^{-1}(x)=\\ln\\frac{12x+10}{2x-1}$; görüntü $(-\\infty,-\\frac56)\\cup(\\frac12,\\infty)$."
  },
  {
   "id": "MAT1-V1-S19",
   "exam": "1. Vize",
   "moduleId": "03",
   "module": "Fonksiyonlar ve grafikler",
   "number": 19,
   "title": "Tek mi, çift mi?",
   "topic": "Tek/çift fonksiyon",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "McGill Üniv. · MATH 140 (Calculus I), Deneme ara sınavı soru 3",
    "url": "https://math.mcgill.ca/~shahabi/mock140.pdf#page=1"
   },
   "prompt": "Fonksiyonların tek, çift ya da hiçbiri olduğunu belirleyiniz:\n$$f(x)=e^{-x^2}\\cos x,\\qquad g(x)=x^4\\sin x-x,\\qquad h(x)=\\sin x+\\cos x$$",
   "steps": [
    "$f(-x)=e^{-x^2}\\cos(-x)=e^{-x^2}\\cos x=f(x)$: çift.",
    "$g(-x)=x^4\\sin(-x)-(-x)=-x^4\\sin x+x=-g(x)$: tek.",
    "$h(-x)=-\\sin x+\\cos x$. $h(\\frac\\pi4)=\\sqrt2$, $h(-\\frac\\pi4)=0$; bu değer ne $h(\\frac\\pi4)$ ne de $-h(\\frac\\pi4)$. Hiçbiri."
   ],
   "answer": "$f$ çift, $g$ tek, $h$ ne tek ne çift."
  },
  {
   "id": "MAT1-V1-S20",
   "exam": "1. Vize",
   "moduleId": "03",
   "module": "Fonksiyonlar ve grafikler",
   "number": 20,
   "title": "$-3/(x+4)^2$: simetri, tanım/görüntü, grafik",
   "topic": "Rasyonel fonksiyon grafiği, grafik dönüşümleri",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Univ. of Colorado Boulder · APPM 1350, Yaz 2025 Exam 1 soru 1",
    "url": "https://www.colorado.edu/amath/media/6095#page=1"
   },
   "prompt": "$g(x)=\\dfrac{-3}{(x+4)^2}$ olsun.\n(a) $g$ tek mi, çift mi, hiçbiri mi? Matematiksel olarak gerekçelendiriniz.\n(b) Tanım ve görüntü kümelerini aralık gösterimiyle yazınız.\n(c) $y=g(x)$ grafiğini çiziniz; tüm asimptotları ve eksen kesim noktalarını belirtiniz.",
   "steps": [
    "(a) $g(-x)=\\frac{-3}{(4-x)^2}$. Örneğin $g(1)=-\\frac{3}{25}$, $g(-1)=-\\frac{3}{9}=-\\frac13$: $g(-1)\\ne g(1)$ ve $g(-1)\\ne-g(1)$. Hiçbiri.",
    "(b) Tanım: $(-\\infty,-4)\\cup(-4,\\infty)$. $(x+4)^2$ tüm pozitif değerleri alır ⇒ $\\frac{-3}{(x+4)^2}$ tüm negatif değerleri alır: görüntü $(-\\infty,0)$.",
    "(c) $y=\\frac1{x^2}$'den: 4 birim sola kaydır, dikeyde 3 kat uzat, $x$-eksenine göre yansıt. Düşey asimptot $x=-4$, yatay asimptot $y=0$; $y$-kesişimi $g(0)=-\\frac{3}{16}$; $x$-kesişimi yok. Grafik $x=-4$ doğrusuna göre simetrik, her iki yanda $-\\infty$'a iner.",
    "Kaynaktaki resmî çözümle aynı."
   ],
   "answer": "Hiçbiri; $D=(-\\infty,-4)\\cup(-4,\\infty)$, $R=(-\\infty,0)$; asimptotlar $x=-4$, $y=0$; $y$-kesişimi $(0,-\\frac3{16})$."
  },
  {
   "id": "MAT1-V1-S21",
   "exam": "1. Vize",
   "moduleId": "03",
   "module": "Fonksiyonlar ve grafikler",
   "number": 21,
   "title": "$|x+1|-|x-1|$: parçalı yazım, teklik ve dönüşüm",
   "topic": "Parçalı fonksiyon, tek/çift, grafik dönüşümleri",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 32 (Precalculus), Güz 2016 Pratik 1. ara sınav soru 4",
    "url": "https://math.berkeley.edu/~appelton/math32/practice_midterm1.pdf#page=5"
   },
   "prompt": "$f(x)=|x+1|-|x-1|$ olsun.\n(a) $f$'nin grafiğini çiziniz. (b) $f$ birebir midir? Gerekçelendiriniz. (c) $f$ tek mi, çift mi? Gerekçelendiriniz. (d) Basit dönüşümlerle $\\frac12 f(x+2)+2$'nin grafiğini çiziniz.",
   "steps": [
    "(a) Kritik noktalar $x=\\pm1$:\n$$f(x)=\\begin{cases}-2, & x\\le-1\\\\ 2x, & -1\\le x\\le 1\\\\ 2, & x\\ge1\\end{cases}$$\nGrafik: solda $y=-2$ yatay, $[-1,1]$'de $(-1,-2)$'den $(1,2)$'ye doğru parçası, sağda $y=2$ yatay.",
    "(b) Birebir değil: $f(2)=f(3)=2$ (yatay doğru testi başarısız).",
    "(c) $f(-x)=|-x+1|-|-x-1|=|x-1|-|x+1|=-f(x)$: tek fonksiyon (orijine göre simetrik).",
    "(d) 2 birim sola kaydır, dikeyde $\\frac12$ ile sıkıştır, 2 birim yukarı taşı:\n$$\\tfrac12f(x+2)+2=\\begin{cases}1, & x\\le-3\\\\ x+4, & -3\\le x\\le-1\\\\ 3, & x\\ge-1\\end{cases}$$"
   ],
   "answer": "$f$ parçalı ($-2$, $2x$, $2$); birebir değil; tek. Dönüşmüş grafik: $y=1$ ($x\\le-3$), $y=x+4$ ($-3\\le x\\le-1$), $y=3$ ($x\\ge-1$)."
  },
  {
   "id": "MAT1-V1-S22",
   "exam": "1. Vize",
   "moduleId": "04",
   "module": "Limit – yaklaşma ve yöntem seçimi",
   "number": 22,
   "title": "Sinüslü limit ve köklü fark",
   "topic": "sin x/x limiti, sonsuzda köklü fark",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "ODTÜ Kuzey Kıbrıs Kampüsü · Math 119, 2007–2008 Güz 1. Ara Sınav, Soru 1(a),(d)",
    "url": "https://users.metu.edu.tr/mat119/exams/119ncc07fallm1.pdf#page=1"
   },
   "prompt": "Aşağıdaki limitleri, varsa, hesaplayınız; yoksa neden olmadığını gösteriniz. (L'Hôpital kuralı kullanmayınız.)\n\n(a) $\\displaystyle\\lim_{x\\to 6}\\frac{\\sin(x-6)}{x^2-36}$  (b) $\\displaystyle\\lim_{x\\to+\\infty}\\left(\\sqrt{x^6+5x^3}-x^3\\right)$",
   "steps": [
    "(a) Paydayı çarpanlarına ayır: $x^2-36=(x-6)(x+6)$.\n$$\\frac{\\sin(x-6)}{x^2-36}=\\frac{\\sin(x-6)}{x-6}\\cdot\\frac{1}{x+6}$$",
    "$u=x-6\\to0$ olduğundan $\\dfrac{\\sin u}{u}\\to1$, ikinci çarpan da $\\dfrac1{12}$'ye gider.",
    "(b) $\\infty-\\infty$ belirsizliği var, eşlenikle çarp:\n$$\\sqrt{x^6+5x^3}-x^3=\\frac{(x^6+5x^3)-x^6}{\\sqrt{x^6+5x^3}+x^3}=\\frac{5x^3}{\\sqrt{x^6+5x^3}+x^3}$$",
    "$x>0$ için $\\sqrt{x^6}=x^3$. Pay ve paydayı $x^3$'e böl:\n$$=\\frac{5}{\\sqrt{1+5/x^3}+1}\\ \\longrightarrow\\ \\frac{5}{1+1}=\\frac52$$"
   ],
   "answer": "(a) $\\dfrac{1}{12}$  (b) $\\dfrac{5}{2}$"
  },
  {
   "id": "MAT1-V1-S23",
   "exam": "1. Vize",
   "moduleId": "04",
   "module": "Limit – yaklaşma ve yöntem seçimi",
   "number": 23,
   "title": "Sonsuz tek taraflı limitin formal ispatı",
   "topic": "Sonsuz limitin kesin tanımı",
   "difficulty": "Zor",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "ODTÜ · Math 153, 2016 Bahar Midterm 1, Soru 2 (3. ve 4. madde)",
    "url": "https://users.metu.edu.tr/home305/komer/wwwhome/153/spring2016/pdf/m153_mt1_s16.pdf#page=2"
   },
   "prompt": "(a) $\\displaystyle\\lim_{x\\to a^+}f(x)=\\infty$ ifadesinin formal (kesin) tanımını yazınız.\n(b) Bu tanımı kullanarak $\\displaystyle\\lim_{x\\to 1^+}\\frac{3}{x-1}=\\infty$ olduğunu gösteriniz.",
   "steps": [
    "(a) Tanım: her $M>0$ için öyle bir $\\delta>0$ vardır ki $a<x<a+\\delta$ olduğunda $f(x)>M$ olur.",
    "(b) $M>0$ verilsin. $\\dfrac{3}{x-1}>M$ eşitsizliği, $x>1$ iken $x-1<\\dfrac{3}{M}$ eşitsizliğine denktir.",
    "Bu yüzden $\\delta=\\dfrac{3}{M}$ seç. $1<x<1+\\delta$ ise $0<x-1<\\dfrac3M$ olur, buradan\n$$\\frac{3}{x-1}>\\frac{3}{3/M}=M$$",
    "$M$ keyfî olduğu için tanım sağlanır."
   ],
   "answer": "$\\delta=3/M$ seçimi tanımı sağlar, yani $\\displaystyle\\lim_{x\\to1^+}\\frac{3}{x-1}=\\infty$."
  },
  {
   "id": "MAT1-V1-S24",
   "exam": "1. Vize",
   "moduleId": "04",
   "module": "Limit – yaklaşma ve yöntem seçimi",
   "number": 24,
   "title": "Verilen ε için δ bulma",
   "topic": "Epsilon–delta tanımı",
   "difficulty": "Kolay",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Okan Üniversitesi · Mat 113, 2016 Güz 1. Arasınav, Soru 3(a)",
    "url": "https://users.okan.edu.tr/sezgin.sezer/Fall2016/Mat113/exams/113t1f16.pdf#page=2"
   },
   "prompt": "$f(x)=\\sqrt{x+1}$, $x_0=0$, $L=1$ ve $\\varepsilon=\\dfrac{1}{10}$ olsun. $0<|x-x_0|<\\delta$ koşulunu sağlayan her $x$ için $|f(x)-L|<\\varepsilon$ olacak şekilde bir $\\delta>0$ bulunuz.",
   "steps": [
    "$|\\sqrt{x+1}-1|<0{,}1$ eşitsizliğini çöz:\n$$0{,}9<\\sqrt{x+1}<1{,}1\\iff 0{,}81<x+1<1{,}21\\iff -0{,}19<x<0{,}21$$",
    "Bu aralık $x_0=0$ etrafında simetrik değil. Sol uzaklık $0{,}19$, sağ uzaklık $0{,}21$.",
    "$(-\\delta,\\delta)$ aralığının tamamının yukarıdaki aralıkta kalması için küçük olanı seç: $\\delta=\\min\\{0{,}19;\\,0{,}21\\}=0{,}19$. Daha küçük her pozitif $\\delta$ da işe yarar."
   ],
   "answer": "$\\delta=0{,}19$ (veya daha küçük pozitif bir sayı). Kaynaktaki resmî cevapla aynı."
  },
  {
   "id": "MAT1-V1-S25",
   "exam": "1. Vize",
   "moduleId": "04",
   "module": "Limit – yaklaşma ve yöntem seçimi",
   "number": 25,
   "title": "Sıkıştırma teoremi",
   "topic": "Sıkıştırma (sandviç) teoremi",
   "difficulty": "Kolay",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Okan Üniversitesi · Mat 113, 2016 Güz 1. Arasınav, Soru 3(b)",
    "url": "https://users.okan.edu.tr/sezgin.sezer/Fall2016/Mat113/exams/113t1f16.pdf#page=2"
   },
   "prompt": "Her $x$ için $2-x^2\\le g(x)\\le 2\\cos x$ ise $\\displaystyle\\lim_{x\\to0}g(x)$ limitini bulunuz. Cevabınızı açıklayınız.",
   "steps": [
    "Alt sınırın limiti: $\\displaystyle\\lim_{x\\to0}(2-x^2)=2$.",
    "Üst sınırın limiti: $\\cos$ sürekli olduğundan $\\displaystyle\\lim_{x\\to0}2\\cos x=2\\cos0=2$.",
    "İki sınırın limiti var ve ikisi de 2, $g$ da aralarında kalıyor. Sıkıştırma teoremine göre $g$'nin limiti de 2'dir."
   ],
   "answer": "$\\displaystyle\\lim_{x\\to0}g(x)=2$"
  },
  {
   "id": "MAT1-V1-S26",
   "exam": "1. Vize",
   "moduleId": "04",
   "module": "Limit – yaklaşma ve yöntem seçimi",
   "number": 26,
   "title": "İki köklü farkla 0/0 belirsizliği",
   "topic": "Eşlenik ile sadeleştirme",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UCLA · Math 31A, Midterm 1, Soru 4(b)",
    "url": "https://www.math.ucla.edu/~mjandr/Math31A/midterm1.pdf#page=5"
   },
   "prompt": "$\\displaystyle\\lim_{x\\to4}\\frac{x-4}{\\sqrt{x}-\\sqrt{8-x}}$ limitini hesaplayınız.",
   "steps": [
    "$x=4$ yazınca $\\dfrac00$ çıkıyor. Paydanın eşleniği $\\sqrt x+\\sqrt{8-x}$ ile çarp:\n$$\\frac{(x-4)(\\sqrt x+\\sqrt{8-x})}{x-(8-x)}=\\frac{(x-4)(\\sqrt x+\\sqrt{8-x})}{2(x-4)}$$",
    "$x\\ne4$ için $x-4$ sadeleşir: $\\dfrac{\\sqrt x+\\sqrt{8-x}}{2}$.",
    "Bu ifade $x=4$'te sürekli, doğrudan yerine koy: $\\dfrac{2+2}{2}=2$."
   ],
   "answer": "$2$ (kaynaktaki resmî çözümle aynı)"
  },
  {
   "id": "MAT1-V1-S27",
   "exam": "1. Vize",
   "moduleId": "04",
   "module": "Limit – yaklaşma ve yöntem seçimi",
   "number": 27,
   "title": "Sonsuzda köklü fark ve tanjantlı limit",
   "topic": "Köklü fark, sin x/x limiti",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Toronto Üniversitesi · MAT135H1, 2015 Yaz Term Test, Soru 1(d),(e)",
    "url": "https://danieltsoukup.github.io/academic/termtest_sols.pdf#page=3"
   },
   "prompt": "(a) $\\displaystyle\\lim_{x\\to\\infty}\\left(\\sqrt{x^4+1}-(x^2+1)\\right)$  (b) $\\displaystyle\\lim_{\\alpha\\to0}\\frac{\\sin\\alpha}{3\\alpha+\\tan\\alpha}$",
   "steps": [
    "(a) Eşlenikle çarp:\n$$\\frac{(x^4+1)-(x^2+1)^2}{\\sqrt{x^4+1}+x^2+1}=\\frac{-2x^2}{\\sqrt{x^4+1}+x^2+1}$$",
    "Pay ve paydayı $x^2$'ye böl:\n$$=\\frac{-2}{\\sqrt{1+x^{-4}}+1+x^{-2}}\\longrightarrow\\frac{-2}{2}=-1$$",
    "(b) Pay ve paydayı $\\alpha$'ya böl:\n$$\\frac{\\sin\\alpha/\\alpha}{3+\\tan\\alpha/\\alpha}$$",
    "$\\dfrac{\\sin\\alpha}{\\alpha}\\to1$ ve $\\dfrac{\\tan\\alpha}{\\alpha}=\\dfrac{\\sin\\alpha}{\\alpha}\\cdot\\dfrac1{\\cos\\alpha}\\to1$ olduğundan limit $\\dfrac{1}{3+1}$ olur."
   ],
   "answer": "(a) $-1$  (b) $\\dfrac14$ (resmî çözümle aynı)"
  },
  {
   "id": "MAT1-V1-S28",
   "exam": "1. Vize",
   "moduleId": "04",
   "module": "Limit – yaklaşma ve yöntem seçimi",
   "number": 28,
   "title": "Negatif sonsuzda kök: eğik asimptotlar",
   "topic": "Negatif sonsuzda kök, köklü fark, asimptot",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Toronto Üniversitesi · MAT186H1, 2019 Güz Term Test 1, Soru 8(b)",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186oct19.pdf#page=9"
   },
   "prompt": "$f(x)=\\sqrt{x^2+6x+5}$ olsun. $\\displaystyle\\lim_{x\\to\\infty}[f(x)-(mx+b)]=0$ veya $\\displaystyle\\lim_{x\\to-\\infty}[f(x)-(mx+b)]=0$ ise $y=mx+b$ doğrusuna $f$'nin eğik asimptotu denir. $f$'nin eğik asimptotlarının $y=x+3$ ve $y=-x-3$ olduğunu gösteriniz.",
   "steps": [
    "$x\\to+\\infty$ için eşlenikle çarp:\n$$\\sqrt{x^2+6x+5}-(x+3)=\\frac{(x^2+6x+5)-(x+3)^2}{\\sqrt{x^2+6x+5}+x+3}=\\frac{-4}{\\sqrt{x^2+6x+5}+x+3}\\to0$$\nPayda $+\\infty$'a gittiği için limit 0, yani $y=x+3$ sağda asimptot.",
    "$x\\to-\\infty$ için dikkat: $x<0$ iken $\\sqrt{x^2}=|x|=-x$. Bu yüzden $f(x)\\approx -x$ gibi davranır ve aday doğru $y=-x-3$ olur.",
    "Eşlenikle çarp:\n$$\\sqrt{x^2+6x+5}-(-x-3)=\\frac{(x^2+6x+5)-(x+3)^2}{\\sqrt{x^2+6x+5}-x-3}=\\frac{-4}{\\sqrt{x^2+6x+5}-x-3}$$",
    "$x\\to-\\infty$ iken $\\sqrt{x^2+6x+5}\\to+\\infty$ ve $-x-3\\to+\\infty$. Payda $+\\infty$'a gider, limit 0 olur."
   ],
   "answer": "$x\\to+\\infty$'da $y=x+3$, $x\\to-\\infty$'da $y=-x-3$ eğik asimptottur."
  },
  {
   "id": "MAT1-V1-S29",
   "exam": "1. Vize",
   "moduleId": "04",
   "module": "Limit – yaklaşma ve yöntem seçimi",
   "number": 29,
   "title": "Rasyonel fonksiyonda asimptot, kök ve kaldırılabilir nokta",
   "topic": "Rasyonel fonksiyonda derece, yatay/düşey asimptot",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Michigan Üniversitesi · Math 115, 2022 Güz Exam 1, Soru 4",
    "url": "https://dhsp.math.lsa.umich.edu/exams/115/f22e1.pdf#page=4"
   },
   "prompt": "$\\displaystyle r(x)=\\frac{x(x-1)(x+4)^2}{(x^2-1)(x+4)}$ olsun.\n(a) (i) $r$'nin yatay asimptotlarını bulunuz (yoksa \"yok\" yazınız). (ii) $r$'nin tüm köklerini bulunuz. (iii) $\\displaystyle\\lim_{x\\to c}r(x)$ limiti var olduğu hâlde $r(c)$'nin tanımsız olduğu tüm $c$ değerlerini bulunuz.\n(b) $r(x)\\cdot h(x)$ fonksiyonunun hiç düşey asimptotu olmayacak şekilde doğrusal bir $h(x)$ fonksiyonu bulunuz.",
   "steps": [
    "Tanım kümesi: $x^2-1\\neq0$ ve $x+4\\ne0$, yani $x\\ne\\pm1,\\,-4$.",
    "Sadeleştir: $x\\ne1,-4$ için\n$$r(x)=\\frac{x(x-1)(x+4)^2}{(x-1)(x+1)(x+4)}=\\frac{x(x+4)}{x+1}$$",
    "(i) Sadeleşmiş hâlde payın derecesi 2, paydanınki 1. $|x|\\to\\infty$ iken $r(x)\\to\\pm\\infty$ olduğu için yatay asimptot **yoktur**.",
    "(ii) $x(x+4)=0$ denklemi $x=0$ ve $x=-4$ verir. $x=-4$ tanım kümesinde olmadığı için tek kök $x=0$.",
    "(iii) $x=1$'de limit $\\dfrac{1\\cdot5}{2}=\\dfrac52$, $x=-4$'te limit $\\dfrac{-4\\cdot 0}{-3}=0$. İkisinde de limit var ama $r$ tanımsız. $x=-1$'de ise limit sonsuz (düşey asimptot).",
    "(b) Tek düşey asimptot $x=-1$. $h(x)=x+1$ alınırsa $r(x)h(x)=x(x+4)$ olur (yalnızca deliklerle), yani düşey asimptot kalmaz."
   ],
   "answer": "(i) yok (ii) $x=0$ (iii) $c=1$ ve $c=-4$ (b) $h(x)=x+1$ (veya sıfırdan farklı bir sabitle çarpılmışı)"
  },
  {
   "id": "MAT1-V1-S30",
   "exam": "1. Vize",
   "moduleId": "05",
   "module": "Süreklilik ve ara değer",
   "number": 30,
   "title": "Parçalı fonksiyonda parametre",
   "topic": "Parçalı fonksiyonda süreklilik için parametre",
   "difficulty": "Kolay",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Okan Üniversitesi · Mat 113, 2016 Güz 1. Arasınav, Soru 4(a)",
    "url": "https://users.okan.edu.tr/sezgin.sezer/Fall2016/Mat113/exams/113t1f16.pdf#page=3"
   },
   "prompt": "$a$'nın hangi değerleri için\n$$f(x)=\\begin{cases}a^2x-2a, & x\\ge2\\\\ 12, & x<2\\end{cases}$$\nfonksiyonu her noktada süreklidir?",
   "steps": [
    "$x\\ne2$ noktalarında iki parça da polinom (sabit veya doğrusal), yani sürekli. Kontrol edilecek tek nokta $x=2$.",
    "Sağ limit ve fonksiyon değeri: $\\displaystyle\\lim_{x\\to2^+}f(x)=f(2)=2a^2-2a$.",
    "Sol limit: $\\displaystyle\\lim_{x\\to2^-}f(x)=12$.",
    "Eşitle: $2a^2-2a=12\\iff a^2-a-6=0\\iff(a-3)(a+2)=0$."
   ],
   "answer": "$a=3$ veya $a=-2$ (resmî çözümle aynı)"
  },
  {
   "id": "MAT1-V1-S31",
   "exam": "1. Vize",
   "moduleId": "05",
   "module": "Süreklilik ve ara değer",
   "number": 31,
   "title": "Süreklilik parametresi ve yatay asimptotlar",
   "topic": "Parçalı fonksiyonda parametre, sonsuzda limit",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Toronto Üniversitesi · MAT135H1, 2015 Yaz Term Test, Soru 3",
    "url": "https://danieltsoukup.github.io/academic/termtest_sols.pdf#page=6"
   },
   "prompt": "$$f(x)=\\begin{cases}\\dfrac{4-x^2}{x^3-8}, & x>2\\\\[2mm] \\dfrac{c-x}{x+1}, & x\\le2\\end{cases}$$\n(a) $f$'yi sürekli yapan $c$ değerini bulunuz. (b) Aynı fonksiyonun yatay asimptotlarını bulunuz.",
   "steps": [
    "(a) $x\\ne2$ için iki parça da tanım kümelerinde sürekli. $x\\le2$ parçasında payda yalnızca $x=-1$'de sıfır olur, orası zaten tanım kümesinin dışında. Kontrol edilecek nokta $x=2$.",
    "Sağ limit (0/0, çarpanlara ayır):\n$$\\lim_{x\\to2^+}\\frac{-(x-2)(x+2)}{(x-2)(x^2+2x+4)}=\\frac{-4}{12}=-\\frac13$$",
    "$f(2)=\\dfrac{c-2}{3}$ değerini $-\\dfrac13$'e eşitle: $c-2=-1$, yani $c=1$.",
    "(b) $x\\to+\\infty$: $\\dfrac{4-x^2}{x^3-8}$'de payın derecesi paydanınkinden küçük, limit $0$.",
    "$x\\to-\\infty$: $\\dfrac{1-x}{x+1}$'de dereceler eşit, baş katsayıların oranı $\\dfrac{-1}{1}=-1$."
   ],
   "answer": "(a) $c=1$  (b) $y=0$ (sağda) ve $y=-1$ (solda)"
  },
  {
   "id": "MAT1-V1-S32",
   "exam": "1. Vize",
   "moduleId": "05",
   "module": "Süreklilik ve ara değer",
   "number": 32,
   "title": "Süreksizlik türünü parametre belirler",
   "topic": "Süreksizlik türleri (kaldırılabilir, sıçrama, sonsuz)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Toronto Üniversitesi · MAT186H1, 2019 Güz Term Test 1, Soru 3",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186oct19.pdf#page=4"
   },
   "prompt": "$\\displaystyle f(x)=\\frac{|x+2|(x-7)}{x-c}$ fonksiyonu veriliyor.\n(a) $f$ hangi $x$ değerlerinde süreklidir?\n(b) $c$'nin hangi değer(ler)i için $f$'nin kaldırılabilir süreksizliği vardır?\n(c) $c$'nin hangi değer(ler)i için sıçrama süreksizliği vardır?\n(d) $c$'nin hangi değer(ler)i için sonsuz süreksizliği vardır?",
   "steps": [
    "(a) Pay her yerde sürekli, payda yalnızca $x=c$'de sıfır. $f$, $x\\ne c$ olan her noktada süreklidir.",
    "(b) $c=7$ olsun. $x\\ne7$ için $f(x)=|x+2|$ ve $\\displaystyle\\lim_{x\\to7}f(x)=9$. Limit var ama $f(7)$ tanımsız, yani süreksizlik kaldırılabilir.",
    "(c) $c=-2$ olsun. $x>-2$ için $|x+2|=x+2$ ve $f(x)=x-7\\to-9$. $x<-2$ için $|x+2|=-(x+2)$ ve $f(x)=-(x-7)\\to9$. Tek taraflı limitler var ama farklı, yani sıçrama süreksizliği.",
    "(d) $c\\neq-2,7$ ise $x\\to c$ iken pay $|c+2|(c-7)\\neq0$'a, payda ise $0$'a gider. Tek taraflı limitler $\\pm\\infty$ olur. Örneğin $c>7$ için $x\\to c^+$ iken $f\\to+\\infty$."
   ],
   "answer": "(a) $x\\neq c$ (b) $c=7$ (c) $c=-2$ (d) $c\\ne-2,\\,7$ olan her $c$"
  },
  {
   "id": "MAT1-V1-S33",
   "exam": "1. Vize",
   "moduleId": "05",
   "module": "Süreklilik ve ara değer",
   "number": 33,
   "title": "Ara Değer Teoremi ile iki kök",
   "topic": "Ara Değer Teoremi ile kök varlığı",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Toronto Üniversitesi · MAT135H1, 2015 Yaz Term Test, Soru 4(b)",
    "url": "https://danieltsoukup.github.io/academic/termtest_sols.pdf#page=7"
   },
   "prompt": "Ara Değer Teoremini kullanarak $x\\cdot2^{x}=2+x$ denkleminin en az iki çözümü olduğunu gösteriniz. (İpucu: çözümlerden biri pozitif, diğeri negatif.)",
   "steps": [
    "$f(x)=x\\,2^x-(2+x)$ tanımla. $f$, sürekli fonksiyonların çarpımı ve farkı olduğu için her yerde süreklidir.",
    "Pozitif kök: $f(1)=2-3=-1<0$ ve $f(2)=8-4=4>0$. ADT'ye göre $(1,2)$ aralığında bir kök var.",
    "Negatif kök: $f(-1)=-\\tfrac12-1=-\\tfrac32<0$ ve $f(-4)=-\\tfrac{4}{16}+2=\\tfrac74>0$. ADT'ye göre $(-4,-1)$ aralığında bir kök var.",
    "İki aralık ayrık olduğu için en az iki farklı çözüm vardır."
   ],
   "answer": "$(-4,-1)$ ve $(1,2)$ aralıklarında birer kök var. Not: kaynağın resmî çözümünde $f(2)$ ve $f(-1)$ değerleri yanlış yazılmış ($f(2)=2$, $f(-1)=+\\tfrac32$), ama vardığı aralıklar aynı."
  },
  {
   "id": "MAT1-V1-S34",
   "exam": "1. Vize",
   "moduleId": "05",
   "module": "Süreklilik ve ara değer",
   "number": 34,
   "title": "Koşucu problemi: ADT ile zaman aralığı",
   "topic": "Ara Değer Teoremi",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Toronto Üniversitesi · MAT186H1, 2019 Güz Term Test 1, Soru 5(a)",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186oct19.pdf#page=6"
   },
   "prompt": "50 metre koşan bir atletin konumu $s(t)=\\dfrac{t^3}{6}+4t$ ile veriliyor ($s(t)$: $t$ saniye sonra başlangıç çizgisine uzaklık, metre). Atletin yarışı 5 ile 6 saniye arasında bitireceğini açıklayınız. Kullandığınız teoremin adını veriniz.",
   "steps": [
    "$s$ bir polinom, yani $[5,6]$ aralığında sürekli.",
    "$s(5)=\\dfrac{125}{6}+20=\\dfrac{245}{6}\\approx40{,}8<50$ ve $s(6)=36+24=60>50$.",
    "Ara Değer Teoremine göre $s(c)=50$ olacak bir $c\\in(5,6)$ vardır.",
    "Ek not: $s'(t)=\\tfrac{t^2}{2}+4>0$ olduğu için $s$ artandır. Bu yüzden 50 metreye ilk ve tek kez bu aralıkta varılır."
   ],
   "answer": "Ara Değer Teoremi gereği bitiş anı $(5,6)$ aralığındadır."
  },
  {
   "id": "MAT1-V1-S35",
   "exam": "1. Vize",
   "moduleId": "05",
   "module": "Süreklilik ve ara değer",
   "number": 35,
   "title": "Süreklilik için ε–δ ispatı",
   "topic": "Noktada süreklilik (ε–δ)",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 1A, 2019 Güz Midterm 1 (Paulin), Soru 4",
    "url": "https://math.berkeley.edu/~apaulin/1AMidterm1%28001%29Fall2019sol.pdf#page=6"
   },
   "prompt": "$$f(x)=\\begin{cases}1, & x\\le1\\\\ 3-2x, & x>1\\end{cases}$$\n$f$'nin $x=1$'de sürekli olduğunu $\\varepsilon$–$\\delta$ yöntemiyle kanıtlayınız.",
   "steps": [
    "Göstermemiz gereken: her $\\varepsilon>0$ için bir $\\delta>0$ vardır ki $|x-1|<\\delta$ olduğunda $|f(x)-f(1)|<\\varepsilon$ olur. Burada $f(1)=1$.",
    "$x\\le1$ ise $|f(x)-1|=0<\\varepsilon$, bu taraf her zaman sağlanır.",
    "$x>1$ ise $|f(x)-1|=|3-2x-1|=|2-2x|=2|x-1|$.",
    "$\\delta=\\dfrac{\\varepsilon}{2}$ seç. $|x-1|<\\delta$ ve $x>1$ ise $|f(x)-1|=2|x-1|<2\\cdot\\dfrac\\varepsilon2=\\varepsilon$.",
    "İki durumda da eşitsizlik sağlandığı için $f$, $x=1$'de süreklidir."
   ],
   "answer": "$\\delta=\\varepsilon/2$ seçimi işe yarar."
  },
  {
   "id": "MAT1-V1-S36",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Türevin anlamı ve doğrusal yaklaşım",
   "number": 36,
   "title": "Türev tanımıyla eğim ve teğet",
   "topic": "Limit tanımıyla türev, teğet doğru",
   "difficulty": "Kolay",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Okan Üniversitesi · Mat 113, 2016 Güz 1. Arasınav, Soru 1",
    "url": "https://users.okan.edu.tr/sezgin.sezer/Fall2016/Mat113/exams/113t1f16.pdf#page=1"
   },
   "prompt": "$f(x)=\\dfrac{8}{x^2}$ eğrisi ve $x_0=2$ noktası veriliyor.\n(a) Türev tanımını kullanarak eğrinin $x_0$'daki eğimini bulunuz.\n(b) Grafiğin bu noktadaki teğetinin denklemini bulunuz.",
   "steps": [
    "(a) $f(2)=2$.\n$$f'(2)=\\lim_{h\\to0}\\frac{\\frac{8}{(2+h)^2}-2}{h}=\\lim_{h\\to0}\\frac{8-2(2+h)^2}{h(2+h)^2}=\\lim_{h\\to0}\\frac{-8h-2h^2}{h(2+h)^2}$$",
    "$h$ sadeleşir:\n$$=\\lim_{h\\to0}\\frac{-8-2h}{(2+h)^2}=\\frac{-8}{4}=-2$$",
    "(b) Teğet $(2,2)$ noktasından geçer ve eğimi $-2$: $y-2=-2(x-2)$."
   ],
   "answer": "(a) $m=-2$  (b) $y=-2x+6$ (resmî çözümle aynı)"
  },
  {
   "id": "MAT1-V1-S37",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Türevin anlamı ve doğrusal yaklaşım",
   "number": 37,
   "title": "Köklü fonksiyonda türev tanımı",
   "topic": "Limit tanımıyla türev",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Toronto Üniversitesi · MAT186H1, 2019 Güz Term Test 1, Soru 6(b)",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186oct19.pdf#page=7"
   },
   "prompt": "$f(x)=\\dfrac{1}{\\sqrt{x+4}}$ olsun. Türevin limit tanımını kullanarak $f'(5)$'i bulunuz.",
   "steps": [
    "$f(5)=\\dfrac13$.\n$$f'(5)=\\lim_{h\\to0}\\frac{\\frac{1}{\\sqrt{9+h}}-\\frac13}{h}=\\lim_{h\\to0}\\frac{3-\\sqrt{9+h}}{3h\\sqrt{9+h}}$$",
    "Payı eşleniği $3+\\sqrt{9+h}$ ile çarp:\n$$=\\lim_{h\\to0}\\frac{9-(9+h)}{3h\\sqrt{9+h}\\,(3+\\sqrt{9+h})}=\\lim_{h\\to0}\\frac{-1}{3\\sqrt{9+h}\\,(3+\\sqrt{9+h})}$$",
    "$h=0$ koy: $\\dfrac{-1}{3\\cdot3\\cdot6}=-\\dfrac1{54}$.",
    "Kontrol: $f'(x)=-\\tfrac12(x+4)^{-3/2}$, buradan $f'(5)=-\\tfrac12\\cdot\\tfrac1{27}=-\\tfrac1{54}$."
   ],
   "answer": "$f'(5)=-\\dfrac{1}{54}$ (resmî çözümle aynı)"
  },
  {
   "id": "MAT1-V1-S38",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Türevin anlamı ve doğrusal yaklaşım",
   "number": 38,
   "title": "Dışarıdaki bir noktadan teğet var mı?",
   "topic": "Teğet doğru, limit tanımıyla türev",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 1A, 2019 Güz Midterm 1 (Paulin), Soru 5",
    "url": "https://math.berkeley.edu/~apaulin/1AMidterm1%28001%29Fall2019sol.pdf#page=7"
   },
   "prompt": "$y=\\dfrac{x+2}{x+1}$ eğrisine, $(-1,1)$ noktasından geçen bir teğet doğru var mıdır? Cevabınızı dikkatle gerekçelendiriniz. Türev hesaplarsanız limit tanımıyla hesaplayınız ($\\varepsilon$–$\\delta$ gerekmez).",
   "steps": [
    "Fonksiyonu sadeleştir: $f(x)=\\dfrac{x+2}{x+1}=1+\\dfrac1{x+1}$ ($x\\ne-1$).",
    "Türev tanımı, $a\\ne-1$ için:\n$$f'(a)=\\lim_{h\\to0}\\frac{\\frac1{a+h+1}-\\frac1{a+1}}{h}=\\lim_{h\\to0}\\frac{-h}{h(a+h+1)(a+1)}=-\\frac{1}{(a+1)^2}$$",
    "$x=a$'daki teğet:\n$$y=1+\\frac1{a+1}-\\frac{x-a}{(a+1)^2}$$",
    "Doğrunun $(-1,1)$'den geçip geçmediğine bak. $x=-1$ koyunca $x-a=-(a+1)$ olur:\n$$y=1+\\frac1{a+1}+\\frac{a+1}{(a+1)^2}=1+\\frac{2}{a+1}$$",
    "$1+\\dfrac{2}{a+1}=1$ denklemi $\\dfrac2{a+1}=0$ demek ve bunun çözümü yok.",
    "Geometrik yorum: $(-1,1)$ noktası, düşey asimptot $x=-1$ ile yatay asimptot $y=1$'in kesişimi, yani hiperbolün merkezi. Hiçbir teğet merkezden geçmez."
   ],
   "answer": "Hayır. $(-1,1)$ noktasından geçen teğet doğru yoktur."
  },
  {
   "id": "MAT1-V1-S39",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Türevin anlamı ve doğrusal yaklaşım",
   "number": 39,
   "title": "Salınan fonksiyonun sıfırdaki türevi",
   "topic": "Türev tanımı, sıkıştırma, türevlenebilirlik",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UCLA · Math 31A, Midterm 1, Soru 5 (bonus)",
    "url": "https://www.math.ucla.edu/~mjandr/Math31A/midterm1.pdf#page=6"
   },
   "prompt": "$$f(x)=\\begin{cases}x^2\\sin\\left(\\dfrac1x\\right), & x\\ne0\\\\ 0, & x=0\\end{cases}$$\nTürevin tanımını ($f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$) kullanarak $f'(0)$'ı bulunuz.",
   "steps": [
    "Tanım:\n$$f'(0)=\\lim_{h\\to0}\\frac{h^2\\sin(1/h)-0}{h}=\\lim_{h\\to0}h\\sin\\left(\\frac1h\\right)$$",
    "$-1\\le\\sin(1/h)\\le1$ olduğundan $-|h|\\le h\\sin(1/h)\\le|h|$.",
    "İki sınırın limiti de 0. Sıkıştırma teoremine göre limit 0.",
    "Not: $x\\ne0$ için $f'(x)=2x\\sin(1/x)-\\cos(1/x)$ ve bunun $x\\to0$'da limiti yok. Yani $f$, 0'da türevlenebilir ama $f'$ orada sürekli değil. Türevi kurallarla alıp limitine bakmak burada yanlış sonuç verir."
   ],
   "answer": "$f'(0)=0$"
  },
  {
   "id": "MAT1-V1-S40",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Türevin anlamı ve doğrusal yaklaşım",
   "number": 40,
   "title": "Lineerleştirme ile beşinci dereceden kök",
   "topic": "Lineerleştirme / diferansiyel",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "ODTÜ Kuzey Kıbrıs Kampüsü · Math 119, 2007–2008 Güz 1. Ara Sınav, Soru 5(a)",
    "url": "https://users.metu.edu.tr/mat119/exams/119ncc07fallm1.pdf#page=5"
   },
   "prompt": "$\\sqrt[5]{99999}$ sayısını yaklaşık olarak hesaplayınız.",
   "steps": [
    "$f(x)=x^{1/5}$ al ve kolay hesaplanan $a=100000=10^5$ noktasını seç: $f(a)=10$.",
    "$f'(x)=\\tfrac15x^{-4/5}$, buradan $f'(10^5)=\\tfrac15\\cdot10^{-4}=\\dfrac1{50000}$.",
    "Lineerleştirme: $L(x)=f(a)+f'(a)(x-a)$. $x=99999$ için $\\Delta x=-1$:\n$$\\sqrt[5]{99999}\\approx10+\\frac{1}{50000}\\cdot(-1)=10-0{,}00002$$"
   ],
   "answer": "$\\sqrt[5]{99999}\\approx9{,}99998$"
  },
  {
   "id": "MAT1-V1-S41",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Türevin anlamı ve doğrusal yaklaşım",
   "number": 41,
   "title": "Parçalı fonksiyonda süreklilik ve tek taraflı türevler",
   "topic": "Tek taraflı türev, türevlenebilirlik–süreklilik",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "Cornell Üniversitesi · Math 1110, 2012 Yaz Midterm (2015'te pratik sınav olarak paylaşılmış), Soru 2",
    "url": "https://pi.math.cornell.edu/~kpueschel/1110Summer2015/tests/Practice2.pdf#page=2"
   },
   "prompt": "$$f(x)=\\begin{cases}\\sin x, & x<0\\\\ ax+b, & 0\\le x<1\\\\ \\tfrac12x^2+\\tfrac12, & 1\\le x\\end{cases}$$\nBurada $a,b$ reel sayılardır.\n(a) $f$'nin tanım kümesindeki her noktada sürekli olması için $a$ ve $b$ ne olmalıdır?\n(b) (a)'da bulunan değerlerle $f$ hangi $x$ değerlerinde türevlenebilirdir?\n(c) (a)'daki değerlerle, (b)'de bulduğunuz küme üzerinde $f'(x)$ için bir ifade yazınız.",
   "steps": [
    "(a) $x=0$'da: $\\displaystyle\\lim_{x\\to0^-}\\sin x=0$ ve $f(0)=b$, yani $b=0$.",
    "$x=1$'de: $\\displaystyle\\lim_{x\\to1^-}(ax+b)=a+b$ ve $f(1)=\\tfrac12+\\tfrac12=1$, yani $a+b=1$, buradan $a=1$.",
    "(b) Parçaların iç noktalarında $f$ türevlenebilir. Ek noktalarda tek taraflı türevlere bak:\n$$x=0:\\quad f'_-(0)=\\lim_{h\\to0^-}\\frac{\\sin h-0}{h}=1,\\qquad f'_+(0)=\\lim_{h\\to0^+}\\frac{h-0}{h}=1$$\n$$x=1:\\quad f'_-(1)=\\lim_{h\\to0^-}\\frac{(1+h)-1}{h}=1,\\qquad f'_+(1)=\\lim_{h\\to0^+}\\frac{\\frac{(1+h)^2+1}{2}-1}{h}=\\lim_{h\\to0^+}\\frac{2h+h^2}{2h}=1$$",
    "Her iki noktada sağ ve sol türevler eşit, yani $f$ her yerde türevlenebilir."
   ],
   "answer": "(a) $a=1,\\ b=0$  (b) tüm $\\mathbb R$  (c) $f'(x)=\\begin{cases}\\cos x,&x<0\\\\1,&0\\le x\\le1\\\\x,&x>1\\end{cases}$ ($x=1$'de iki ifade de 1 verir)"
  },
  {
   "id": "MAT1-V1-S42",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Türevin anlamı ve doğrusal yaklaşım",
   "number": 42,
   "title": "Üstel sınırlı fonksiyonda türev: $|f|\\le |x|^\\alpha$ ve $|f|\\ge |x|^\\beta$",
   "topic": "Limit tanımıyla türev, sıkıştırma ile türevlenebilirlik",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Stony Brook Üniversitesi · MAT141, 2016 Güz Midterm 2 Çözümleri, Soru 1(b)",
    "url": "https://www.math.stonybrook.edu/~rdhough/mat141-fall16/exams/midterm2_solutions.pdf#page=2"
   },
   "prompt": "(a) $\\alpha>1$ olsun ve her $x$ için $|f(x)|\\le |x|^{\\alpha}$ sağlansın. $f$'nin $x=0$'da türevlenebilir olduğunu ve $f'(0)$ değerini kanıtlayınız.\n\n(b) $0<\\beta<1$ olsun; $f(0)=0$ ve her $x\\neq 0$ için $|f(x)|\\ge |x|^{\\beta}$ olsun. $f$'nin $x=0$'da türevlenebilir **olmadığını** kanıtlayınız.",
   "steps": [
    "**(a)** $f$ hakkında yalnızca bir eşitsizlik biliyoruz, formül yok; bu yüzden türevi doğrudan limit tanımıyla, sıkıştırmayla hesaplarız.",
    "$x=0$ için $|f(0)|\\le 0^{\\alpha}=0$ olduğundan $f(0)=0$. (Tanımdaki $f(0)$ bu eşitsizlikten gelir.)",
    "$x\\ne 0$ için fark oranını mutlak değerle sınırlarız:\n$$\\left|\\frac{f(x)-f(0)}{x-0}\\right|=\\frac{|f(x)|}{|x|}\\le \\frac{|x|^{\\alpha}}{|x|}=|x|^{\\alpha-1}.$$",
    "$\\alpha-1>0$ olduğundan $|x|^{\\alpha-1}\\to 0$ ($x\\to 0$). Sıkıştırma teoremiyle $\\dfrac{f(x)}{x}\\to 0$, yani $f'(0)=0$ ve $f$, $0$'da türevlenebilirdir.\n\n**(b)**",
    "Aynı fark oranında bu kez alttan sınır kullanırız: $\\left|\\dfrac{f(x)-f(0)}{x}\\right|=\\dfrac{|f(x)|}{|x|}\\ge |x|^{\\beta-1}$.",
    "$\\beta-1<0$ olduğundan $|x|^{\\beta-1}\\to\\infty$ ($x\\to0$). Fark oranının mutlak değeri sonsuza gittiği için limit (sonlu bir sayı olarak) **yoktur**; $f$, $0$'da türevlenebilir değildir.\n\n**Tuzak:** (a)'da \"$f(0)=0$\"ı yazmadan fark oranına geçmek puan kaybettirir; $f(0)=0$ eşitsizlikten çıkarılmalıdır. Ayrıca $|f(x)|\\le|x|^\\alpha$ bilgisi **$f'(x)$'in** ($x\\ne0$) sürekli olduğunu söylemez ($x^2\\sin(1/x)$ örneği: $\\alpha=2$ için bile $f'$ sürekli değildir). (b)'de $\\beta<1$ koşulu kritiktir: $\\beta=1$ olsaydı fark oranı sınırlı kalırdı ve sonuç değişirdi (ör. $f(x)=x$ türevlenebilir)."
   ],
   "answer": "(a) $f$, $0$'da türevlenebilir ve $f'(0)=0$. (b) $\\left|\\frac{f(x)}{x}\\right|\\ge|x|^{\\beta-1}\\to\\infty$ olduğundan $f'(0)$ yoktur."
  },
  {
   "id": "MAT1-V1-S43",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Türevin anlamı ve doğrusal yaklaşım",
   "number": 43,
   "title": "$f(x)|x|$ fonksiyonunun türevlenebilirliği",
   "topic": "Limit tanımıyla türev, çarpım kuralının sınırı",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Toronto Üniversitesi (Mississauga) · MAT137Y, 2019–2020 Term Test II, Soru 2",
    "url": "https://www.utm.utoronto.ca/rgasc/student-resource-hub/math-resources/mat137y-term-test-ii-fall-winter-2019-2020"
   },
   "prompt": "$f$, tüm $x\\in\\mathbb R$ için türevlenebilir bir fonksiyon olsun ve $f(0)=0$ olsun. $g(x)=f(x)\\,|x|$ tanımlansın.\n\n(a) $g$'nin $x=0$'da türevlenebilir olduğunu kanıtlayınız.\n\n(b) $g$'nin her yerde türevlenebilir olduğunu kanıtlayınız.",
   "steps": [
    "**(a)** $|x|$ fonksiyonu $0$'da türevlenebilir değildir; bu yüzden çarpım kuralı kullanılamaz. Tanıma dönmek zorundayız.",
    "$g(0)=f(0)\\cdot|0|=0$.",
    "$h\\ne0$ için\n$$\\frac{g(h)-g(0)}{h}=\\frac{f(h)\\,|h|}{h}=f(h)\\cdot\\operatorname{sgn}(h),$$\nçünkü $|h|/h=\\pm1$.",
    "$f$ türevlenebilir olduğundan $0$'da süreklidir: $f(h)\\to f(0)=0$. $|\\operatorname{sgn}(h)|=1$ sınırlı olduğundan $|f(h)\\operatorname{sgn}(h)|=|f(h)|\\to0$.",
    "Dolayısıyla $g'(0)=\\displaystyle\\lim_{h\\to0}f(h)\\operatorname{sgn}(h)=0$ vardır.\n\n**(b)** $x\\ne0$ için $|x|$ türevlenebilirdir ($x>0$: $x$; $x<0$: $-x$), $f$ de öyle; çarpım kuralı geçerlidir. $x=0$ için (a) uygulanır. Böylece $g$ her yerde türevlenebilirdir.\n\n**Tuzak:** $f(0)=0$ koşulu gereklidir. $f\\equiv1$ için $g=|x|$ ve $g'(0)$ yoktur. Çözümde \"$|x|$ türevlenebilir olmadığı için $g$ de olmaz\" demek yanlıştır: $f(0)=0$ olduğundan terim $f(h)\\operatorname{sgn}(h)$ ile sıfıra sıkışır. Sürekliliği (limit $f(0)$) kullanmayı unutmayın."
   ],
   "answer": "$g'(0)=0$; $g$ tüm $\\mathbb R$'de türevlenebilirdir ($x\\neq0$ için $g'(x)=f'(x)|x|+f(x)\\operatorname{sgn}x$)."
  },
  {
   "id": "MAT1-V1-S44",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Türevin anlamı ve doğrusal yaklaşım",
   "number": 44,
   "title": "Doğru/yanlış: türevlenebilirlik, süreklilik ve ekstremum üzerine beş önerme",
   "topic": "Türevlenebilirlik kavramı, karşıt örnek ve ispat",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Toronto Üniversitesi (Mississauga) · MAT137Y, 2019–2020 Term Test II, Soru 5",
    "url": "https://www.utm.utoronto.ca/rgasc/student-resource-hub/math-resources/mat137y-term-test-ii-fall-winter-2019-2020"
   },
   "prompt": "Aşağıdaki önermelerin doğru mu yanlış mı olduğunu belirleyiniz. Doğruysa tanım/özellik/teorem kullanarak açıklayınız (örnek yetmez); yanlışsa nedenini ya da karşıt örneği veriniz.\n\n(a) $f$, $[a,b]$ üzerinde sınırlıysa, $f$'nin $[a,b]$ üzerinde bir genel maksimumu vardır.\n\n(b) $h(x)=e^{x}g(x)$ tüm $x\\in\\mathbb R$ için türevlenebilirse, $g$ tüm $x\\in\\mathbb R$ için türevlenebilirdir.\n\n(c) $f^{3}$ tüm $x\\in\\mathbb R$ için sürekliyse, $f$ tüm $x\\in\\mathbb R$ için süreklidir.\n\n(d) $f,g$ tüm $\\mathbb R$'de türevlenebilirse, $M(x)=\\max\\{f(x),g(x)\\}$ tüm $\\mathbb R$'de türevlenebilirdir.\n\n(e) $f$ ve $g$ ikisi de $x=c$'de yerel maksimuma sahipse, $fg$ de $x=c$'de yerel maksimuma sahiptir.",
   "steps": [
    "**(a) Yanlış.** Ekstremum değer teoremi **sürekliliği** ister, sınırlılık yetmez. $f(x)=x$ ($0\\le x<1$), $f(1)=0$ fonksiyonu $[0,1]$'de sınırlıdır; üstten sınırı $1$ olan supremum hiç alınmaz, genel maksimum yoktur.",
    "**(b) Doğru.** $e^{-x}$ türevlenebilir olduğundan $g(x)=e^{-x}h(x)$ iki türevlenebilir fonksiyonun çarpımıdır; çarpım kuralıyla türevlenebilirdir. ($e^x\\neq0$ olması burada kritik: bölebiliriz.)",
    "**(c) Doğru.** $f(x)=\\sqrt[3]{f(x)^3}$ ve $t\\mapsto\\sqrt[3]{t}$ tüm $\\mathbb R$'de süreklidir (negatifler dahil). Sürekli fonksiyonların bileşkesi süreklidir. (Karekök için bu geçerli olmazdı; küp kök tek fonksiyondur.)",
    "**(d) Yanlış.** $f(x)=x$, $g(x)=-x$: $M(x)=|x|$, $0$'da türevlenebilir değildir. (Formül $M=\\frac{f+g+|f-g|}{2}$; $f=g$ olan noktada $|f-g|$ köşe yapar.)",
    "**(e) Yanlış.** $f(x)=g(x)=-x^{2}$ ikisi de $c=0$'da yerel maksimuma sahiptir; fakat $fg=x^{4}$, $0$'da yerel **minimumdur**. Negatif değerlerde çarpım sırayı tersine çevirir. (Eğer $f,g\\ge0$ olsaydı önerme doğru olurdu.)\n\n**Tuzak:** (a)'da \"kapalı aralık, sınırlı $\\Rightarrow$ maksimum var\" sanmak en sık hata; süreklilik gerekir. (c)'de \"$f=\\sqrt[3]{f^3}$\" yerine $f^3$ sürekli olduğu için $f$'nin de sürekli olduğunu \"açıkça\" yazmak yeterli sayılmaz; hangi sürekli fonksiyonla bileşke yaptığınızı belirtin. Bu sınavda \"yalnızca doğru/yanlış yazmak\" puan getirmez."
   ],
   "answer": "(a) Y, (b) D, (c) D, (d) Y, (e) Y."
  },
  {
   "id": "MAT1-V1-S45",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Türevin anlamı ve doğrusal yaklaşım",
   "number": 45,
   "title": "$x+x^{2}\\sin(1/x)$: türevli ama yerelde artan değil",
   "topic": "$x^n\\sin(1/x)$ tipi parçalı fonksiyonlarda türevlenebilirlik, $f'(0)>0$ ile monotonluğun ilişkisi",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Alberta Üniversitesi · Math 117, 2014 Güz Midterm 3 çözümleri, Soru 2 ve ek Soru 5 (s. 6)",
    "url": "https://www.math.ualberta.ca/~xinweiyu/117-118.14-15/20141121Midterm3_sol.pdf#page=3"
   },
   "prompt": "(a) $f(x)=\\begin{cases}x+x^{2}\\sin\\frac1x,& x\\neq0\\\\[2pt] 0,& x=0\\end{cases}$ fonksiyonunun $\\mathbb R$'nin her noktasında türevlenebilir olduğunu gösteriniz ve $f'(x)$'i bulunuz. $f'$ sürekli midir?\n\n(b) Her yerde türevlenebilen, $f'(0)>0$ olan, fakat hiçbir $\\delta>0$ için $(-\\delta,\\delta)$ üzerinde artan **olmayan** bir fonksiyon bulunuz (gerekçeleyiniz).",
   "steps": [
    "**(a)**",
    "$x\\ne0$: bileşke ve çarpım kuralı (neden: $1/x$ ve $\\sin$ türevlenebilir):\n$$f'(x)=1+2x\\sin\\frac1x+x^{2}\\cos\\frac1x\\cdot\\left(-\\frac1{x^{2}}\\right)=1+2x\\sin\\frac1x-\\cos\\frac1x.$$",
    "$x=0$: formül yok, tanıma dönülür:\n$$\\frac{f(h)-f(0)}{h}=\\frac{h+h^{2}\\sin(1/h)}{h}=1+h\\sin\\frac1h\\xrightarrow[h\\to0]{}1,$$\nçünkü $|h\\sin(1/h)|\\le|h|\\to0$ (sıkıştırma). Yani $f'(0)=1$.",
    "$x\\to0$ iken $2x\\sin(1/x)\\to0$ ama $\\cos(1/x)$ limiti yoktur; dolayısıyla $\\lim_{x\\to0}f'(x)$ yoktur, $f'$, $0$'da **sürekli değildir**.\n\n**(b)** İlk düşünce \"$f'(0)>0$ ise $0$ civarında artandır\" doğru değildir; bunun için $f'$'nin $0$'da sürekli olması gerekir.",
    "$g(x)=\\dfrac x2+x^{2}\\sin\\dfrac1x$, $g(0)=0$ alalım. (a)'daki hesabın aynısıyla $g'(0)=\\tfrac12>0$ ve $x\\ne0$ için $g'(x)=\\tfrac12+2x\\sin\\frac1x-\\cos\\frac1x$.",
    "$x_n=\\dfrac1{2n\\pi}$ için $\\sin(1/x_n)=0$, $\\cos(1/x_n)=1$: $g'(x_n)=\\tfrac12-1=-\\tfrac12<0$.",
    "$g'$, $x_n\\ne0$ civarında süreklidir; bu yüzden $x_n$'in küçük bir komşuluğunda $g'<0$ ve $g$ orada azalandır.",
    "$x_n\\to0$ olduğundan, hiçbir $(-\\delta,\\delta)$ aralığı bütünüyle artan değildir.\n\n**Tuzak:** $f'(0)>0$ bilgisinden \"yakında artan\" sonucunu çıkarmak. Türev tek noktada pozitifse bu **yerel** bir bilgidir, aralık üzerinde monotonluk vermez (süreklilik gerekir). Ayrıca $x\\ne0$ türevinde $\\cos(1/x)$ teriminin işaretini ($-$) unutmayın."
   ],
   "answer": "(a) $f'(x)=1+2x\\sin\\frac1x-\\cos\\frac1x$ ($x\\ne0$), $f'(0)=1$; $f'$, $0$'da süreksizdir. (b) Örnek: $g(x)=\\frac x2+x^2\\sin\\frac1x$, $g(0)=0$."
  },
  {
   "id": "MAT1-V1-S46",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Türevin anlamı ve doğrusal yaklaşım",
   "number": 46,
   "title": "Doğru/yanlış: $|f|$, ara değer ve Rolle ile ilgili beş önerme",
   "topic": "Türevlenebilirlik, $|f|$ türevi, ODT/Rolle ile ispat",
   "difficulty": "Zor",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "ODTÜ · Math 153, 2016 Bahar Midterm 2, Soru 5",
    "url": "https://users.metu.edu.tr/home305/komer/wwwhome/153/spring2016/pdf/m153_mt2_s16.pdf#page=3"
   },
   "prompt": "Aşağıdaki önermelerin her biri için doğru mu yanlış mı olduğunu belirtiniz. Doğruysa ispatlayınız, yanlışsa karşıt örnek veriniz.\n\n(i) $f$, $[0,2]$'de sürekli ve $f(0)=f(2)$ ise, $f(c)=f(c+1)$ olacak şekilde bir $c\\in[0,1]$ vardır.\n\n(ii) $f$, tüm $\\mathbb R$'de türevlenebilir, $f(0)=0$ ve $f(1)=1$ ise, $f'(c)=2c$ olacak şekilde bir $c\\in(0,1)$ vardır.\n\n(iii) $f'(x)=|x|$ olacak şekilde bir $f$ fonksiyonu vardır.\n\n(iv) $f$, $x_0$'da türevlenebilirse, $|f|$ da $x_0$'da türevlenebilirdir.\n\n(v) $|f|$, $x_0$'da türevlenebilirse, $f$ de $x_0$'da türevlenebilirdir.",
   "steps": [
    "**(i) Doğru.** Yardımcı fonksiyon: $h(x)=f(x+1)-f(x)$, $x\\in[0,1]$ ($f$ $[0,2]$'de sürekli olduğundan $h$ sürekli). $h(0)=f(1)-f(0)$ ve $h(1)=f(2)-f(1)=f(0)-f(1)=-h(0)$. Zıt işaretli (ya da ikisi de $0$) iki değer aldığı için ara değer teoremiyle $h(c)=0$, yani $f(c)=f(c+1)$.",
    "**(ii) Doğru.** $g(x)=f(x)-x^{2}$: $g(0)=0$, $g(1)=1-1=0$. $g$ türevlenebilir; Rolle teoremi $g'(c)=0$ yani $f'(c)=2c$ olan $c\\in(0,1)$ verir.",
    "**(iii) Doğru.** $f(x)=\\dfrac{x|x|}{2}$: $x>0$ için $f=\\frac{x^2}2$, $f'=x$; $x<0$ için $f=-\\frac{x^2}2$, $f'=-x=|x|$; $0$'da $\\frac{f(h)}{h}=\\frac{|h|}{2}\\to0=|0|$. Böylece her $x$ için $f'(x)=|x|$.",
    "**(iv) Yanlış.** $f(x)=x$, $x_0=0$: $|f|=|x|$, $0$'da türevsiz. (Sıfır olduğu noktada mutlak değer köşe yapar. $f(x_0)\\neq0$ olsaydı doğru olurdu.)",
    "**(v) Yanlış.** $f(x)=\\begin{cases}1,&x\\ge0\\\\-1,&x<0\\end{cases}$, $x_0=0$: $|f|\\equiv1$ her yerde türevlenebilir, fakat $f$, $0$'da süreksiz, dolayısıyla türevsizdir.\n\n**Tuzak:** (i)'de $h(0)h(1)\\le0$ için \"$h(0)=0$ olabilir\" durumunu atlamak; (iii)'de $f$ için \"$|x|$'in türevi yok\" diye düşünüp yanlış demek: sorulan $f'=|x|$'tir, yani $|x|$'in **anti-türevi**. (iv)/(v)'de önermeleri ters sırayla karıştırmak çok yaygın."
   ],
   "answer": "(i) D, (ii) D, (iii) D, (iv) Y, (v) Y."
  },
  {
   "id": "MAT1-V1-S47",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Türevin anlamı ve doğrusal yaklaşım",
   "number": 47,
   "title": "Ortak teğet: parabol ve çember",
   "topic": "Ortak teğet doğrusu, teğet-dik uzaklık ilişkisi",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Washington Üniversitesi · Math 124, 2025 Güz Midterm I, Soru 3",
    "url": "https://sites.math.washington.edu/~m124/source/Exams/Midterm1/bekyel_mid1_au25.pdf#page=4"
   },
   "prompt": "Parabol $y=\\dfrac18x^{2}-3x+\\dfrac{231}{8}$ denklemiyle verilmiştir. Çemberin merkezi $(0,7)$'dir. Bir doğru, parabole $R$ noktasında ve çembere $P$ noktasında teğettir. $R$ noktasının apsisi $x=15$'tir.\n\n(a) Ortak teğet doğrusunun denklemini $y=mx+b$ biçiminde bulunuz.\n\n(b) $P$ noktasının koordinatlarını bulunuz.\n\n(c) Çemberin yarıçapını bulunuz.",
   "steps": [
    "**(a)** Teğetin parabol üzerindeki noktasını ve eğimini türevden alırız.",
    "$y(15)=\\frac{225}{8}-45+\\frac{231}{8}=\\frac{456}{8}-45=57-45=12$, yani $R=(15,12)$.",
    "$y'=\\frac x4-3$; $y'(15)=\\frac{15}{4}-3=\\frac34$. Eğim $m=\\frac34$.",
    "Teğet: $y=12+\\frac34(x-15)=\\frac34x+\\frac34$. ($12-\\frac{45}{4}=\\frac34$.)\n\n**(b)** Çembere teğet olan doğru, merkezden çizilen yarıçapa diktir; yani $P$, merkezin doğruya izdüşümüdür.",
    "Doğru: $3x-4y+3=0$; normal vektörü $(3,-4)$. Merkez $(0,7)$ için $3\\cdot0-4\\cdot7+3=-25$.",
    "$P=(0,7)-\\dfrac{-25}{3^2+(-4)^2}(3,-4)=(0,7)+(3,-4)=(3,3)$.",
    "Kontrol: $\\frac34\\cdot3+\\frac34=3$ ✓. (Ayrıca $P$ yarıçap doğrusunun eğimi $\\frac{3-7}{3-0}=-\\frac43$, teğetin eğimi $\\frac34$ ile çarpımı $-1$ ✓.)\n\n**(c)** Yarıçap, merkez ile $P$ arasındaki uzaklıktır: $\\sqrt{3^2+(7-3)^2}=5$. (Merkezden doğruya uzaklık $\\frac{|{-25}|}{5}=5$ ile aynı.)\n\n**Tuzak:** Çembere teğeti \"çember denklemini türeterek\" bulmaya çalışmak zaman kaybıdır; yarıçapın teğete dik olduğunu kullanın. Eğim çarpımı $-1$ koşulunu kontrol olarak yazmak puan kurtarır. $y(15)$ hesabında kesirli toplamda hata yapmak yaygındır ($\\frac{225+231}{8}=57$)."
   ],
   "answer": "(a) $y=\\frac34x+\\frac34$; (b) $P=(3,3)$; (c) $r=5$."
  },
  {
   "id": "MAT1-V1-S48",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Türevin anlamı ve doğrusal yaklaşım",
   "number": 48,
   "title": "Parametre bulma: hem sürekli hem türevlenebilir (kırılma noktası da parametre)",
   "topic": "Parçalı fonksiyonda süreklilik ve türevlenebilirlik, parametre bulma",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "ODTÜ · Math 153, 2016 Bahar Midterm 2, Soru 7",
    "url": "https://users.metu.edu.tr/home305/komer/wwwhome/153/spring2016/pdf/m153_mt2_s16.pdf#page=4"
   },
   "prompt": "$$g(x)=\\begin{cases}ax+a,& x<a\\\\ 2a+2,& x=a\\\\ bx-1,& x>a\\end{cases}$$\n\n(a) $g$'nin $x=a$'da sürekli olması için $a$ ve $b$'nin alabileceği tüm değerleri bulunuz.\n\n(b) $g$'nin $x=a$'da türevlenebilir olması için $a$ ve $b$'nin alabileceği tüm değerleri bulunuz.",
   "steps": [
    "**(a)** Süreklilik için sol limit = sağ limit = fonksiyon değeri olmalı. Kırılma noktası $x=a$ **parametre** olduğundan, limitlerde $x$ yerine $a$ yazılır.",
    "$\\lim_{x\\to a^-}(ax+a)=a^2+a$, $\\lim_{x\\to a^+}(bx-1)=ab-1$, $g(a)=2a+2$.",
    "$a^2+a=2a+2\\Rightarrow a^2-a-2=0\\Rightarrow a=2$ veya $a=-1$.",
    "$a=2$: $ab-1=6\\Rightarrow b=\\frac72$. $a=-1$: $ab-1=0\\Rightarrow -b-1=0\\Rightarrow b=-1$.\n\n**(b)** Türevlenebilirlik için önce süreklilik şart; sonra soldan ve sağdan türevler eşit olmalı.",
    "Sol parça $ax+a$'nın türevi $a$; sağ parça $bx-1$'in türevi $b$. Koşul: $a=b$.",
    "$(a,b)=(2,\\frac72)$ için $2\\ne\\frac72$, olmaz. $(a,b)=(-1,-1)$ için $-1=-1$ ✓.\n\n**Tuzak:** $x=a$ noktasının kendisinin de $a$'ya bağlı olduğunu görmeden \"$x=a$ için $a\\cdot a$\" yerine $a\\cdot x$ bırakmak ya da yalnızca bir kökle ($a=2$) yetinmek. Türevlenebilirlik için yalnız türevleri eşitleyip sürekliliği unutmak da hata."
   ],
   "answer": "(a) $(a,b)=(2,\\tfrac72)$ veya $(-1,-1)$. (b) Yalnızca $(a,b)=(-1,-1)$."
  },
  {
   "id": "MAT1-V1-S49",
   "exam": "1. Vize",
   "moduleId": "07",
   "module": "Türev kuralları ve kapalı türev",
   "number": 49,
   "title": "Teğet doğrulardan zincir kuralı",
   "topic": "Zincir kuralı, teğet doğru",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UCLA · Math 31A, Midterm 1, Soru 2",
    "url": "https://www.math.ucla.edu/~mjandr/Math31A/midterm1.pdf#page=3"
   },
   "prompt": "$f$ ve $g$ fonksiyonları hakkında şunlar biliniyor:\n- $y=g(x)$'in $x=1$'deki teğeti $y=2x+1$,\n- $y=f(x)$'in $x=1$'deki teğeti $y=4x+6$,\n- $y=f(x)$'in $x=3$'teki teğeti $y=5x-3$.\n\n(a) İlk madde size hangi bilgiyi verir?\n(b) $h(x)=4x^2+f(g(x))$ fonksiyonunun $x=1$'deki teğetini bulunuz.",
   "steps": [
    "(a) Teğet, değme noktasında fonksiyonla aynı değeri ve aynı eğimi taşır: $g(1)=2\\cdot1+1=3$ ve $g'(1)=2$.",
    "(b) $g(1)=3$ olduğu için $f$'nin $x=3$'teki bilgisi lazım (ikinci madde bir tuzak): $f(3)=5\\cdot3-3=12$ ve $f'(3)=5$.",
    "$h(1)=4+f(g(1))=4+f(3)=16$.",
    "Zincir kuralı: $h'(x)=8x+f'(g(x))\\,g'(x)$, buradan $h'(1)=8+f'(3)\\cdot g'(1)=8+5\\cdot2=18$."
   ],
   "answer": "(a) $g(1)=3,\\ g'(1)=2$  (b) $y-16=18(x-1)$, yani $y=18x-2$ (resmî çözümle aynı)"
  },
  {
   "id": "MAT1-V1-S50",
   "exam": "1. Vize",
   "moduleId": "07",
   "module": "Türev kuralları ve kapalı türev",
   "number": 50,
   "title": "Lemniskatta yatay teğetler",
   "topic": "Kapalı türev",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UCLA · Math 31A, Midterm 1, Soru 3",
    "url": "https://www.math.ucla.edu/~mjandr/Math31A/midterm1.pdf#page=4"
   },
   "prompt": "$(x^2+y^2)^2=4(x^2-y^2)$ eğrisi veriliyor.\n(a) Kapalı türev alarak $y'$'yi $x$ ve $y$ cinsinden bulunuz. (İpucu: türev aldıktan sonra geçici olarak $r^2=x^2+y^2$ yazmak cebiri kolaylaştırır.)\n(b) Teğetin yatay olduğu dört noktayı bulunuz. (Bu noktaların hiçbirinde $x=0$ değildir. Eğrinin $x=0$ olan tek noktası $(0,0)$ ve orada $y'$ formülü tanımsızdır.)",
   "steps": [
    "(a) İki tarafın $x$'e göre türevini al:\n$$2(x^2+y^2)(2x+2yy')=4(2x-2yy')$$",
    "4'e böl: $(x^2+y^2)(x+yy')=2x-2yy'$.",
    "$y'$'li terimleri bir tarafa topla: $y'\\,y\\,\\big[(x^2+y^2)+2\\big]=x\\big[2-(x^2+y^2)\\big]$, buradan\n$$y'=\\frac{x\\,\\big(2-(x^2+y^2)\\big)}{y\\,\\big(2+(x^2+y^2)\\big)}$$",
    "(b) $x\\neq0$ iken $y'=0$ olması için $x^2+y^2=2$ gerekir. Bunu eğri denklemine koy: $4=4(x^2-y^2)$, yani $x^2-y^2=1$.",
    "$x^2+y^2=2$ ve $x^2-y^2=1$ sistemini çöz: $x^2=\\tfrac32$, $y^2=\\tfrac12$."
   ],
   "answer": "(a) yukarıdaki $y'$ formülü  (b) $\\left(\\pm\\sqrt{\\tfrac32},\\ \\pm\\tfrac{1}{\\sqrt2}\\right)$ (dört işaret kombinasyonu)"
  },
  {
   "id": "MAT1-V1-S51",
   "exam": "1. Vize",
   "moduleId": "07",
   "module": "Türev kuralları ve kapalı türev",
   "number": 51,
   "title": "Kesirli üslü eğride teğet",
   "topic": "Kapalı türev, teğet doğru",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "ODTÜ Kuzey Kıbrıs Kampüsü · Math 119, 2007–2008 Güz 1. Ara Sınav, Soru 4(b)",
    "url": "https://users.metu.edu.tr/mat119/exams/119ncc07fallm1.pdf#page=4"
   },
   "prompt": "$x^{3/4}+y^{3/4}+xy=25$ eğrisinin $(1,16)$ noktasındaki teğet doğrusunun denklemini bulunuz.",
   "steps": [
    "Kontrol: $1+16^{3/4}+16=1+8+16=25$, nokta eğrinin üzerinde.",
    "Kapalı türev:\n$$\\tfrac34x^{-1/4}+\\tfrac34y^{-1/4}\\,y'+y+x\\,y'=0$$",
    "$(1,16)$'yı koy. $16^{-1/4}=\\tfrac12$ olduğundan:\n$$\\tfrac34+\\tfrac38y'+16+y'=0\\ \\Longrightarrow\\ \\tfrac{11}{8}y'=-\\tfrac{67}{4}\\ \\Longrightarrow\\ y'=-\\frac{134}{11}$$",
    "Teğet: $y-16=-\\dfrac{134}{11}(x-1)$."
   ],
   "answer": "$y=16-\\dfrac{134}{11}(x-1)$"
  },
  {
   "id": "MAT1-V1-S52",
   "exam": "1. Vize",
   "moduleId": "07",
   "module": "Türev kuralları ve kapalı türev",
   "number": 52,
   "title": "İlk beş türev",
   "topic": "Yüksek mertebe türev, trig türevler",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "Cornell Üniversitesi · Math 1110, 2012 Yaz Midterm (2015'te pratik sınav olarak paylaşılmış), Soru 1(c)",
    "url": "https://pi.math.cornell.edu/~kpueschel/1110Summer2015/tests/Practice2.pdf#page=1"
   },
   "prompt": "$f(x)=2\\sin(2x)+e^{-x}+x$ olsun. $n=1,2,3,4,5$ için $f^{(n)}(x)$'i bulunuz.",
   "steps": [
    "Her türevde $\\sin(2x)$ terimi 2 katına çıkıp sin/cos arasında döner, $e^{-x}$'in işareti değişir, $x$ ise ilk türevden sonra kaybolur.\n$$f'(x)=4\\cos(2x)-e^{-x}+1$$\n$$f''(x)=-8\\sin(2x)+e^{-x}$$\n$$f'''(x)=-16\\cos(2x)-e^{-x}$$\n$$f^{(4)}(x)=32\\sin(2x)+e^{-x}$$\n$$f^{(5)}(x)=64\\cos(2x)-e^{-x}$$",
    "Kontrol: $f^{(4)}$, $f$'nin trig kısmının $2^4=16$ katı ($2\\cdot16=32$), üstel kısım da aynı."
   ],
   "answer": "yukarıdaki beş ifade"
  },
  {
   "id": "MAT1-V1-S53",
   "exam": "1. Vize",
   "moduleId": "07",
   "module": "Türev kuralları ve kapalı türev",
   "number": 53,
   "title": "Fener ışığının zemindeki hızı",
   "topic": "İlişkili oranlar, trig türev",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "Cornell Üniversitesi · Math 1110, 2012 Yaz Midterm (2015'te pratik sınav olarak paylaşılmış), Soru 7",
    "url": "https://pi.math.cornell.edu/~kpueschel/1110Summer2015/tests/Practice2.pdf#page=5"
   },
   "prompt": "Bir ağaçta oturuyor ve elinizdeki feneri saat yönünün tersine sallıyorsunuz. Fenerin ucu (sallarken yer değiştirmiyor) yerden 1 metre yükseklikte. Feneri saniyede $2\\pi$ radyanlık açısal hızla döndürüyorsunuz. $\\theta$, aşağı doğru düşey yön ile fenerin gösterdiği yön arasındaki açı olsun. $\\theta=\\pi/4$ iken ışık huzmesi zeminde ne kadar hızlı ilerler? (Kaynakta şekil var. Burada huzmenin zemine çarptığı nokta, fenerin tam altındaki noktadan yatay olarak ölçülüyor.)",
   "steps": [
    "Huzmenin zemine çarptığı noktanın, fenerin altındaki noktaya yatay uzaklığı $x$ olsun. Dik üçgende düşey kenar 1 m, açı düşeyle $\\theta$: $\\tan\\theta=\\dfrac{x}{1}$, yani $x=\\tan\\theta$.",
    "Zamana göre türev al (zincir kuralı):\n$$\\frac{dx}{dt}=\\sec^2\\theta\\,\\frac{d\\theta}{dt}$$",
    "$\\theta=\\pi/4$ iken $\\sec^2\\theta=2$, ayrıca $\\dfrac{d\\theta}{dt}=2\\pi$ rad/s:\n$$\\frac{dx}{dt}=2\\cdot2\\pi=4\\pi\\ \\text{m/s}$$"
   ],
   "answer": "$4\\pi\\approx12{,}6$ m/s"
  },
  {
   "id": "MAT1-V1-S54",
   "exam": "1. Vize",
   "moduleId": "07",
   "module": "Türev kuralları ve kapalı türev",
   "number": 54,
   "title": "Leibniz formülünün ispatı",
   "topic": "Leibniz kuralı (çarpımın n. türevi)",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Stony Brook Üniversitesi · MAT141, 2016 Güz Midterm 2, Soru 2",
    "url": "https://www.math.stonybrook.edu/~rdhough/mat141-fall16/exams/midterm2.pdf#page=3"
   },
   "prompt": "$f^{(n)}(a)$ ve $g^{(n)}(a)$'nın var olduğunu varsayın. Leibniz formülünü kanıtlayınız:\n$$(f\\cdot g)^{(n)}(a)=\\sum_{k=0}^{n}\\binom{n}{k}f^{(k)}(a)\\,g^{(n-k)}(a).$$",
   "steps": [
    "$n$ üzerinden tümevarım. $n=1$ durumu çarpım kuralıdır: $(fg)'=f'g+fg'$.",
    "Formülün $n-1$ için, $a$'nın bir komşuluğundaki her $x$'te doğru olduğunu varsay. ($f^{(n)}(a)$ var ise $f^{(n-1)}$, $a$'nın bir komşuluğunda tanımlıdır; $g$ için de aynısı geçerli.)\n$$(fg)^{(n-1)}(x)=\\sum_{k=0}^{n-1}\\binom{n-1}{k}f^{(k)}(x)\\,g^{(n-1-k)}(x)$$",
    "Her terim iki fonksiyonun çarpımı. $a$'da çarpım kuralıyla türev al:\n$$(fg)^{(n)}(a)=\\sum_{k=0}^{n-1}\\binom{n-1}{k}\\Big[f^{(k+1)}(a)g^{(n-1-k)}(a)+f^{(k)}(a)g^{(n-k)}(a)\\Big]$$",
    "İlk toplamda $j=k+1$ yaz. $f^{(j)}g^{(n-j)}$ teriminin katsayısı $\\binom{n-1}{j-1}+\\binom{n-1}{j}$ olur. Uçlarda ($j=0$ ve $j=n$) yalnızca birer terim kalır ve katsayı 1'dir.",
    "Pascal özdeşliği: $\\binom{n-1}{j-1}+\\binom{n-1}{j}=\\binom{n}{j}$. Böylece\n$$(fg)^{(n)}(a)=\\sum_{j=0}^{n}\\binom{n}{j}f^{(j)}(a)\\,g^{(n-j)}(a)$$"
   ],
   "answer": "Tümevarım ve Pascal özdeşliğiyle formül her $n\\ge1$ için doğrudur. Uygulama örneği: $(x^2\\sin x)^{(10)}=x^2\\sin^{(10)}x+20x\\sin^{(9)}x+90\\sin^{(8)}x$."
  },
  {
   "id": "MAT1-V1-S55",
   "exam": "1. Vize",
   "moduleId": "07",
   "module": "Türev kuralları ve kapalı türev",
   "number": 55,
   "title": "Lamba direği ve gölge: iki boyutlu ilişkili oranlar",
   "topic": "İlişkili oranlar, benzer üçgenler",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Toronto Üniversitesi (Mississauga) · MAT137Y, 2019–2020 Term Test II, Soru 4",
    "url": "https://www.utm.utoronto.ca/rgasc/student-resource-hub/math-resources/mat137y-term-test-ii-fall-winter-2019-2020"
   },
   "prompt": "Emery $6$ ft boyundadır ve düz zeminde, doğrusal bir yol boyunca sabit $3$ ft/s hızla yürümektedir. $18$ ft yüksekliğindeki bir lamba direğinin tepesinde ışık vardır; direk yoldan $4$ ft yan tarafta durmaktadır. Emery, yolda direğin tam karşısındaki noktayı $3$ ft geçtiğinde, gölgesinin uzunluğu ne kadar hızla artmaktadır? (İpucu: Hem yukarıdan hem yandan bir şekil çizin.)",
   "steps": [
    "**Yukarıdan bakış:** Direğin tabanı $O$, yol $O$'dan $4$ ft uzakta bir doğru. Emery'nin ayakları, $O$'nun karşısındaki noktadan $s$ kadar ilerlemiş: $O$'ya uzaklığı $d=\\sqrt{16+s^{2}}$. Gölge, $O$'dan Emery'ye giden doğrunun devamında uzanır.",
    "**Yandan bakış (ışık, Emery'nin başı, gölgenin ucu aynı düzlemde):** Işık $18$ ft yükseklikte, baş $6$ ft yükseklikte. Gölge uzunluğu $\\ell$ ise benzer üçgenlerden\n$$\\frac{18}{d+\\ell}=\\frac{6}{\\ell}\\ \\Longrightarrow\\ 18\\ell=6d+6\\ell\\ \\Longrightarrow\\ \\ell=\\frac d2.$$",
    "Zamana göre türev (neden: $s$ zamanla değişiyor, $d$ ve $\\ell$ ona bağlı):\n$$\\frac{d\\ell}{dt}=\\frac12\\frac{dd}{dt}=\\frac12\\cdot\\frac{s}{\\sqrt{16+s^{2}}}\\cdot\\frac{ds}{dt}.$$",
    "$s=3$: $d=5$; $\\dfrac{ds}{dt}=3$:\n$$\\frac{d\\ell}{dt}=\\frac12\\cdot\\frac35\\cdot3=\\frac{9}{10}\\ \\text{ft/s}.$$\n\n**Tuzak:** Gölgeyi \"yolun doğrultusunda\" sanıp tek boyutlu benzer üçgen kurmak. Gölge, direğin tabanından Emery'ye çizilen doğru üzerindedir; yol boyunca değildir. Ayrıca sorulan **gölgenin uzunluğunun** (ayaktan uca) değişimidir, gölge ucunun hızı ($\\frac{dD}{dt}$, $D=d+\\ell=\\frac32d$) değildir. Sonuç $\\frac{9}{10}$ değil $\\frac{27}{10}$ çıkardı."
   ],
   "answer": "$\\dfrac{9}{10}$ ft/s."
  },
  {
   "id": "MAT1-V1-S56",
   "exam": "1. Vize",
   "moduleId": "07",
   "module": "Türev kuralları ve kapalı türev",
   "number": 56,
   "title": "Makara ve iki araba: ilişkili oranlar",
   "topic": "İlişkili oranlar, sabit uzunluklu ip",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 1A, 2008 Bahar Sample Midterm 2 (ikinci örnek), Soru 5",
    "url": "https://math.berkeley.edu/~wilken/1A.S08/mid2sample1.pdf#page=2"
   },
   "prompt": "Zeminden $12$ ft yükseklikteki bir makaradan geçen $35$ ft uzunluğunda bir ip iki arabayı birbirine bağlamaktadır. A arabası sola doğru $2$ ft/s hızla çekilmektedir. A arabası makaranın hemen altındaki zemin noktasından $9$ ft uzaktayken B arabası ne kadar hızla hareket etmektedir? (Şekle göre iplerin parçaları ve A, B'nin yatay uzaklıkları: A tarafı $15$ ft ip, B tarafı $20$ ft ip; B makara altından $16$ ft uzaktadır.)",
   "steps": [
    "A'nın makara tabanından yatay uzaklığı $x$, B'ninki $z$ olsun. İpin makaradan arabaya olan parçaları $\\sqrt{144+x^{2}}$ ve $\\sqrt{144+z^{2}}$; toplamları ipin uzunluğuna eşit ve **sabittir** (neden: ip uzamaz):\n$$\\sqrt{144+x^{2}}+\\sqrt{144+z^{2}}=35.$$",
    "$t$'ye göre türev:\n$$\\frac{x}{\\sqrt{144+x^{2}}}\\,x'+\\frac{z}{\\sqrt{144+z^{2}}}\\,z'=0.$$",
    "Anda: $x=9$, $\\sqrt{144+81}=15$; ipin kalan parçası $35-15=20$, dolayısıyla $z=\\sqrt{400-144}=16$.",
    "A sola, makaradan **uzaklaşıyor** (şekilde A solda): $x'=+2$. Yerine koyarsak:\n$$\\frac{9}{15}\\cdot2+\\frac{16}{20}\\,z'=0\\ \\Longrightarrow\\ \\frac65+\\frac45z'=0\\ \\Longrightarrow\\ z'=-\\frac32.$$",
    "$z'<0$: B, makaraya yaklaşmaktadır (şekilde sola doğru), hızı $\\frac32$ ft/s.\n\n**Tuzak:** $x'$'in işaretini (A makaradan uzaklaşıyor $\\Rightarrow$ $x'>0$) yanlış almak ve yönü karıştırmak. Ayrıca $z$'yi ($16$) ipin kalan parçasından ($20$) yatay uzaklığa çevirmeyi unutup $z=20$ almak. Sonucun birimi ft/s ve işaret yön bilgisi verir."
   ],
   "answer": "B arabası makaraya doğru $\\dfrac32$ ft/s hızla hareket eder ($z'=-\\frac32$ ft/s)."
  },
  {
   "id": "MAT1-V1-S57",
   "exam": "1. Vize",
   "moduleId": "07",
   "module": "Türev kuralları ve kapalı türev",
   "number": 57,
   "title": "Soyut fonksiyonlar: ters fonksiyon ve bileşke ile oran",
   "topic": "Ters fonksiyonun türevi, zincir kuralı (soyut veri), türevin yorumu",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Michigan Üniversitesi · Math 115, 2022 Bahar Midterm 2 (22 Mart 2022), Soru 8",
    "url": "https://dhsp.math.lsa.umich.edu/exams/115/w22s2.pdf#page=9"
   },
   "prompt": "Bir tünel kazılmaktadır. $L(w)$: $w$ pound toprak çıkarıldığında tünelin uzunluğu (ft), $C(w)$: $w$ pound toprak çıkarıldığında harcanan toplam kalori. $L$ ve $C$ ters çevrilebilir ve türevlenebilir fonksiyonlardır.\n\n(a) $(L^{-1})'(10)=24$ eşitliğinin pratik yorumunu \"Tünelin uzunluğunu $10$ ft'ten $10.25$ ft'e çıkarmak için, ...\" cümlesini tamamlayarak yazınız.\n\n(b) i) Toplam $x$ kalori harcandığında tünelin uzunluğunu veren ifade $C(L^{-1}(x))$, $C^{-1}(L(x))$, $L(C^{-1}(x))$, $L^{-1}(C(x))$ ifadelerinden hangisidir?\nii) Bu ifadeyi kullanarak, toplam $2000$ kalori harcandığı andaki uzunluğun değişim hızını (ft/kalori) $(L^{-1})'$ ve $(C^{-1})'$ içermeyecek biçimde $L, L', C, C', C^{-1}$ cinsinden yazınız.",
   "steps": [
    "**(a)** $(L^{-1})'(10)$, uzunluk $10$ ft iken uzunluktaki $1$ ft'lik artış için gereken toprak miktarıdır (pound/ft). Türev doğrusal yaklaşımdır: $\\Delta w\\approx (L^{-1})'(10)\\,\\Delta L=24\\cdot0.25=6$. Cümle: \"... yaklaşık $6$ pound toprak çıkarılmalıdır.\"\n\n**(b) i)** Kalori $x$ biliniyor; toprak miktarını bulmak için $C$'nin tersi gerekir: $w=C^{-1}(x)$. Sonra uzunluk $L(w)$. Doğru ifade $L\\big(C^{-1}(x)\\big)$.\n\n**ii)** Zincir kuralı ve ters türev formülü ($(C^{-1})'(x)=\\dfrac1{C'(C^{-1}(x))}$):\n$$\\frac{d}{dx}L\\big(C^{-1}(x)\\big)=L'\\big(C^{-1}(x)\\big)\\cdot\\big(C^{-1}\\big)'(x)=\\frac{L'\\big(C^{-1}(x)\\big)}{C'\\big(C^{-1}(x)\\big)}.$$\n$x=2000$ için:\n$$\\frac{L'\\big(C^{-1}(2000)\\big)}{C'\\big(C^{-1}(2000)\\big)}\\ \\text{ft/kalori}.$$\n\n**Tuzak:** Bileşke sırasını karıştırmak (yanlış seçenekler: $L^{-1}(C(x))$ vb.). Birim analizi yardımcı olur: $x$ (kalori) $\\to C^{-1}\\to$ toprak (pound) $\\to L\\to$ uzunluk (ft). Ters fonksiyonun türevi, tersin **argümanında** değil, fonksiyonun $C^{-1}(x)$ noktasında hesaplanır; $C'(2000)$ yazmak yanlıştır."
   ],
   "answer": "(a) Yaklaşık $6$ pound toprak. (b) i) $L(C^{-1}(x))$; ii) $\\dfrac{L'(C^{-1}(2000))}{C'(C^{-1}(2000))}$."
  },
  {
   "id": "MAT1-V1-S58",
   "exam": "1. Vize",
   "moduleId": "07",
   "module": "Türev kuralları ve kapalı türev",
   "number": 58,
   "title": "$x^{x}$ ile bileşke ve logaritmik türev",
   "topic": "Logaritmik türev, bileşke fonksiyonun türevi",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 1A, 2008 Bahar Sample Midterm 2 (ikinci örnek), Soru 3",
    "url": "https://math.berkeley.edu/~wilken/1A.S08/mid2sample1.pdf#page=2"
   },
   "prompt": "$f(x)=x^{x}$ ($x>0$) olsun. $f'(2)$, $f'(4)$ ve $(f\\circ f)'(2)$ değerlerini bulunuz. ($4^{4}=256$ olduğunu kullanabilirsiniz.)",
   "steps": [
    "Üs de tabanda olduğundan kuvvet kuralı/üstel kural tek başına çalışmaz; logaritmik türev: $\\ln f=x\\ln x\\Rightarrow\\dfrac{f'}{f}=\\ln x+1$, yani\n$$f'(x)=x^{x}(\\ln x+1).$$",
    "$f(2)=4$; $f'(2)=4(\\ln2+1)$.",
    "$f'(4)=256(\\ln4+1)=256(2\\ln2+1)$.",
    "Zincir kuralı: $(f\\circ f)'(2)=f'(f(2))\\,f'(2)=f'(4)\\,f'(2)$ (neden: iç fonksiyon $f(2)=4$ noktasında dıştaki türev alınır):\n$$(f\\circ f)'(2)=256(1+2\\ln2)\\cdot4(1+\\ln2)=1024(1+\\ln2)(1+2\\ln2).$$\n\n**Tuzak:** $f'(x)=x\\cdot x^{x-1}$ gibi kuvvet kuralını uygulamak. Bileşkede $f'(f(2))$ yerine $f'(2)^2$ yazmak ya da $f(2)$'yi hesaplamadan ilerlemek."
   ],
   "answer": "$f'(2)=4(1+\\ln2)$, $f'(4)=256(1+2\\ln2)$, $(f\\circ f)'(2)=1024(1+\\ln2)(1+2\\ln2)$."
  },
  {
   "id": "MAT1-V1-S59",
   "exam": "1. Vize",
   "moduleId": "07",
   "module": "Türev kuralları ve kapalı türev",
   "number": 59,
   "title": "Tablodan kapalı türev ve teğet doğrusu",
   "topic": "Kapalı türev, zincir kuralı (tablolu soyut $q$), teğet doğrusu",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Michigan Üniversitesi · Math 115, 2022 Bahar Midterm 2 (22 Mart 2022), Soru 2",
    "url": "https://dhsp.math.lsa.umich.edu/exams/115/w22s2.pdf#page=3"
   },
   "prompt": "$q$ türevlenebilir ve tersi alınabilir bir fonksiyondur; değerleri aşağıdaki tabloda verilmiştir.\n\n| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |\n|---|---|---|---|---|---|---|---|\n| $q(x)$ | $14$ | $10$ | $3$ | $2$ | $-5$ | $-6$ | $-15$ |\n| $q'(x)$ | $-10$ | $-12$ | $-4$ | $0$ | $-2$ | $-5$ | $-6$ |\n\n$C$ eğrisi $xy^{2}+\\sin\\big(2\\pi q(x)\\big)=6e^{\\,y-4}+10$ denklemiyle kapalı olarak tanımlıdır.\n\n(a) $(-2,1),\\ (1,4),\\ (0,4),\\ (0,10)$ noktalarından tam olarak biri $C$ üzerindedir. Hangisi?\n\n(b) Bu noktada $C$'ye teğet doğrunun denklemini bulunuz.",
   "steps": [
    "**(a)** Noktaları denkleme yerleştirelim; $\\sin(2\\pi\\cdot\\text{tam sayı})=0$ olduğundan tablo değerleri hesabı kolaylaştırır.",
    "$(1,4)$: $q(1)=-5$, $\\sin(-10\\pi)=0$. Sol: $1\\cdot16+0=16$. Sağ: $6e^{0}+10=16$ ✓.",
    "Diğerleri: $(-2,1)$: sol $=-2+\\sin(20\\pi)=-2$, sağ $=6e^{-3}+10>10$ ✗. $(0,4)$: sol $=0$, sağ $=16$ ✗. $(0,10)$: sol $=\\sin(4\\pi)=0$, sağ $=6e^{6}+10$ ✗. Doğru nokta $(1,4)$.\n\n**(b)** İki tarafı $x$'e göre türetelim ($y=y(x)$):\n$$y^{2}+2xy\\,y'+2\\pi\\cos\\big(2\\pi q(x)\\big)\\,q'(x)=6e^{y-4}y'.$$",
    "$y'$'yi çekelim:\n$$y'=\\frac{-y^{2}-2\\pi\\cos(2\\pi q(x))\\,q'(x)}{2xy-6e^{y-4}}.$$",
    "$(1,4)$'te: $\\cos(2\\pi q(1))=\\cos(-10\\pi)=1$, $q'(1)=-2$:\n$$y'=\\frac{-16-2\\pi\\cdot1\\cdot(-2)}{8-6}=\\frac{-16+4\\pi}{2}=2\\pi-8.$$",
    "Teğet: $y=4+(2\\pi-8)(x-1)$.\n\n**Tuzak:** $\\frac{d}{dx}\\sin(2\\pi q(x))$'te iç türev $q'(x)$'i ($2\\pi$ ile birlikte) unutmak; $\\cos(-10\\pi)=1$ olduğunu fark etmeyip hesapta kalmak. Nokta seçimi yanlışsa tüm çözüm gider; önce noktayı denkleme yerleştirin."
   ],
   "answer": "(a) $(1,4)$. (b) $y=4+(2\\pi-8)(x-1)$."
  },
  {
   "id": "MAT1-V2-S1",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 1,
   "title": "$e^x-e^{-x}$ fonksiyonunun tersi ve türevi",
   "topic": "Ters fonksiyonun türevi, hiperbolik fonksiyon",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UBC · MATH 100 (Sec. 105), 2010 Güz Midterm, Soru 4",
    "url": "https://personal.math.ubc.ca/~lior/teaching/1011/100_F10/100_MT2.soln.pdf#page=6"
   },
   "prompt": "$f(x)=e^x-e^{-x}$ olsun.\n\na) $(f'(x))^2=4+(f(x))^2$ olduğunu doğrulayın.\nb) $f$'nin ters fonksiyonu olduğunu gösterin.\nc) $x=g(y)$ ters fonksiyon olsun. $g'(y)$ için $x$ ve $y$ cinsinden bir formül bulun.\nd) $g'(y)$ için yalnızca $y$ içeren bir formül bulun.",
   "steps": [
    "$f'(x)=e^x+e^{-x}$. $e^x e^{-x}=1$ olduğundan\n$$ (f')^2=e^{2x}+2+e^{-2x},\\qquad f^2=e^{2x}-2+e^{-2x}\\ \\Rightarrow\\ (f')^2-f^2=4. $$",
    "Her $x$ için $e^{\\pm x}>0$, dolayısıyla $f'(x)=e^x+e^{-x}>0$. $f$ kesin artandır, yani bire birdir ve tersi vardır.",
    "Ters fonksiyonun türevi kuralından ($y=f(x)$):\n$$ g'(y)=\\frac{1}{f'(x)}=\\frac{1}{e^x+e^{-x}}. $$",
    "(a)'dan $f'(x)=+\\sqrt{4+f(x)^2}=\\sqrt{4+y^2}$ ($f'>0$ olduğu için pozitif kök alınır). Buradan:\n$$ g'(y)=\\frac{1}{\\sqrt{4+y^2}}. $$",
    "Kontrol: $f(x)=2\\sinh x$ olduğundan $g(y)=\\operatorname{arsinh}(y/2)=\\ln\\!\\big(\\tfrac y2+\\sqrt{\\tfrac{y^2}{4}+1}\\big)$ olur. Bunun türevi de $\\dfrac{1}{\\sqrt{4+y^2}}$ çıkar."
   ],
   "answer": "$g'(y)=\\dfrac{1}{e^x+e^{-x}}=\\dfrac{1}{\\sqrt{4+y^2}}$ (kaynaktaki resmi çözümle aynı)."
  },
  {
   "id": "MAT1-V2-S2",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 2,
   "title": "$\\ln(x+1)-\\ln x$: limit ve ters fonksiyon",
   "topic": "Logaritma, ters fonksiyon bulma",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Northwestern University · MATH 220, 2018 Güz Midterm 2, Soru 4",
    "url": "https://sites.math.northwestern.edu/scg479/courses/exams/220-midterm2-fa18.pdf#page=5"
   },
   "prompt": "$f(x)=\\ln(x+1)-\\ln x$ olsun.\n\na) $\\displaystyle\\lim_{x\\to\\infty} f(x)$ limitini hesaplayın.\nb) Ters fonksiyon $f^{-1}$'i bulun.",
   "steps": [
    "Tanım kümesi $x>0$. Logaritma kuralıyla $f(x)=\\ln\\dfrac{x+1}{x}=\\ln\\!\\left(1+\\dfrac1x\\right)$.",
    "$x\\to\\infty$ iken $1+\\frac1x\\to1$ olur. $\\ln$ sürekli olduğundan\n$$ \\lim_{x\\to\\infty}f(x)=\\ln 1=0. $$",
    "$y=\\ln(1+1/x)$ eşitliğini $x$ için çözelim: $e^y=1+\\dfrac1x\\Rightarrow x=\\dfrac{1}{e^y-1}$.",
    "$x>0$ iken $1+1/x\\in(1,\\infty)$ olduğundan $f$'nin görüntü kümesi $(0,\\infty)$'dur. Bu, $f^{-1}$'in tanım kümesidir."
   ],
   "answer": "a) $0$. b) $f^{-1}(x)=\\dfrac{1}{e^x-1}$, $x>0$."
  },
  {
   "id": "MAT1-V2-S3",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 3,
   "title": "$\\arcsin(e^{-x})$ fonksiyonunun türevi",
   "topic": "Ters trigonometrik fonksiyonların türevi",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Northwestern University · MATH 220, 2018 Güz Midterm 2, Soru 6(a)",
    "url": "https://sites.math.northwestern.edu/scg479/courses/exams/220-midterm2-fa18.pdf#page=7"
   },
   "prompt": "$f(x)=\\arcsin(e^{-x})$ fonksiyonunun türevini hesaplayın.",
   "steps": [
    "$\\arcsin u$ yalnızca $|u|\\le1$ için tanımlı. $e^{-x}\\le1\\iff x\\ge0$, yani tanım kümesi $[0,\\infty)$. Türev $x>0$ için vardır.",
    "$(\\arcsin u)'=\\dfrac{u'}{\\sqrt{1-u^2}}$ ve $u=e^{-x}$, $u'=-e^{-x}$:\n$$ f'(x)=\\frac{-e^{-x}}{\\sqrt{1-e^{-2x}}}. $$",
    "İstenirse pay ve paydayı $e^{x}$ ile çarparak sadeleştirilebilir: $f'(x)=-\\dfrac{1}{\\sqrt{e^{2x}-1}}$."
   ],
   "answer": "$f'(x)=-\\dfrac{e^{-x}}{\\sqrt{1-e^{-2x}}}=-\\dfrac{1}{\\sqrt{e^{2x}-1}}$, $x>0$."
  },
  {
   "id": "MAT1-V2-S4",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 4,
   "title": "Tablodan bileşke, $\\cos^{-1}$ ve $f^{-1}$ türevleri",
   "topic": "Ters fonksiyonun türevi, $\\arccos$ türevi",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Cornell University · MATH 1110, 2013 Güz Prelim 2, Soru 4",
    "url": "https://pi.math.cornell.edu/~apatotski/math%201110/Prelim2_Fall2013.pdf#page=6"
   },
   "prompt": "$f$ ve $g$ türevlenebilir fonksiyonlar ve $f$ bire bir. Tablo:\n\n| $x$ | $f(x)$ | $g(x)$ | $f'(x)$ | $g'(x)$ |\n|---|---|---|---|---|\n| $-2$ | $-6$ | $1/2$ | $10$ | $-7$ |\n| $-1$ | $-2$ | $0$ | $3$ | $1$ |\n| $0$ | $2$ | $-1$ | $1/3$ | $4$ |\n| $1$ | $5/2$ | $-4$ | $8$ | $2$ |\n| $2$ | $11$ | $3$ | $2$ | $5$ |\n\nAşağıdaki fonksiyonların verilen noktadaki türevlerini bulun:\n\na) $h(x)=g(f(x))$, $x=-1$'de\nb) $j(x)=\\dfrac{\\cos^{-1}(x)}{g(x)}$, $x=0$'da\nc) $p(x)=\\sqrt{f^{-1}(x)+1}$, $x=2$'de",
   "steps": [
    "(a) Zincir kuralı: $h'(-1)=g'(f(-1))\\,f'(-1)=g'(-2)\\cdot 3=(-7)(3)=-21$.",
    "(b) $(\\cos^{-1}x)'=-\\dfrac{1}{\\sqrt{1-x^2}}$. Bölüm kuralı:\n$$ j'(x)=\\frac{-\\frac{1}{\\sqrt{1-x^2}}\\,g(x)-\\cos^{-1}(x)\\,g'(x)}{g(x)^2}. $$\n$x=0$'da $g(0)=-1$, $g'(0)=4$, $\\cos^{-1}0=\\pi/2$:\n$$ j'(0)=\\frac{(-1)(-1)-\\frac{\\pi}{2}\\cdot4}{(-1)^2}=1-2\\pi. $$",
    "(c) $f(0)=2$ olduğundan $f^{-1}(2)=0$. Ters fonksiyonun türevi: $(f^{-1})'(2)=\\dfrac{1}{f'(0)}=\\dfrac{1}{1/3}=3$.",
    "$p'(x)=\\dfrac{(f^{-1})'(x)}{2\\sqrt{f^{-1}(x)+1}}\\Rightarrow p'(2)=\\dfrac{3}{2\\sqrt{0+1}}=\\dfrac32$."
   ],
   "answer": "a) $-21$ b) $1-2\\pi$ c) $3/2$",
   "notes": [
    "Not: Kaynak PDF'in metninden kök işaretinin kapsamı tam okunamadı. Burada türevi tanımlı olan yorum $\\sqrt{f^{-1}(x)+1}$ alındı."
   ]
  },
  {
   "id": "MAT1-V2-S5",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 5,
   "title": "$y=x^{(2^x)}$ fonksiyonunun türevi",
   "topic": "Logaritmik türev, $a^x$ türevi",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Cornell University · MATH 1110, 2013 Güz Prelim 2, Soru 1(d)",
    "url": "https://pi.math.cornell.edu/~apatotski/math%201110/Prelim2_Fall2013.pdf#page=3"
   },
   "prompt": "$x>0$ için $y=x^{(2^x)}$ olsun (üs, $2$'nin $x$'inci kuvveti). $\\dfrac{dy}{dx}$'i bulun.",
   "steps": [
    "Hem taban hem üs değişken olduğundan logaritmik türev kullanılır: $\\ln y=2^x\\ln x$.",
    "Her iki tarafın türevi alınır. $(2^x)'=2^x\\ln2$ olduğunu kullanalım:\n$$ \\frac{y'}{y}=2^x\\ln 2\\,\\ln x+\\frac{2^x}{x}. $$",
    "$y$ ile çarpılır:\n$$ y'=x^{(2^x)}\\,2^x\\left(\\ln2\\,\\ln x+\\frac1x\\right). $$"
   ],
   "answer": "$\\dfrac{dy}{dx}=x^{(2^x)}\\,2^x\\left(\\ln 2\\ln x+\\dfrac1x\\right)$"
  },
  {
   "id": "MAT1-V2-S6",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 6,
   "title": "$(1+\\sin^2x)^{\\cos x}$ fonksiyonunun $\\pi/2$'deki türevi",
   "topic": "Logaritmik türev",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Toronto · MAT186H1F, 2017 Güz Term Test 2, Soru 2(b)",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov17.pdf#page=3"
   },
   "prompt": "$G(x)=(1+\\sin^2x)^{\\cos x}$ ise $G'(\\pi/2)$'yi bulun.",
   "steps": [
    "$\\ln G=\\cos x\\,\\ln(1+\\sin^2x)$.",
    "Türev alınır:\n$$ \\frac{G'}{G}=-\\sin x\\,\\ln(1+\\sin^2x)+\\cos x\\cdot\\frac{2\\sin x\\cos x}{1+\\sin^2x}. $$",
    "$x=\\pi/2$'de $\\sin=1$, $\\cos=0$, $G(\\pi/2)=(1+1)^0=1$.",
    "$G'(\\pi/2)=1\\cdot\\big(-1\\cdot\\ln2+0\\big)=-\\ln2$."
   ],
   "answer": "$G'(\\pi/2)=-\\ln 2$ (kaynaktaki çözümle aynı)."
  },
  {
   "id": "MAT1-V2-S7",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 7,
   "title": "$y=(1/x)^{\\ln x}$ fonksiyonunun türevi",
   "topic": "Logaritmik türev",
   "difficulty": "Kolay",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Marmara Üniversitesi · MATH 101/1001 Calculus I, 2016 Güz Midterm-2, Problem 5",
    "url": "https://taylansengul.github.io/home/files/calc1%2016%20exam2.pdf#page=3"
   },
   "prompt": "$y=\\left(\\dfrac1x\\right)^{\\ln x}$ ise $\\dfrac{dy}{dx}$'i bulun.",
   "steps": [
    "$x>0$. Logaritma alınır: $\\ln y=\\ln x\\cdot\\ln(1/x)=\\ln x\\cdot(-\\ln x)=-(\\ln x)^2$.",
    "Türev alınır: $\\dfrac{y'}{y}=-2\\ln x\\cdot\\dfrac1x$.",
    "Sonuç:\n$$ y'=-\\frac{2\\ln x}{x}\\left(\\frac1x\\right)^{\\ln x}=-2\\ln x\\;x^{-\\ln x-1}. $$"
   ],
   "answer": "$\\dfrac{dy}{dx}=-\\dfrac{2\\ln x}{x}\\left(\\dfrac1x\\right)^{\\ln x}$"
  },
  {
   "id": "MAT1-V2-S8",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 8,
   "title": "Telefon teli üzerinde kedi ve sincap: ters hiperbolik sinüs ile ilişkili oran",
   "topic": "Ters hiperbolik fonksiyonlar, ilişkili oranlar",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "UC Berkeley · Math 1A, 2008 Bahar Final (Wilkening, Version A), Soru 10",
    "url": "https://math.berkeley.edu/~wilken/1B.F08/final1A.pdf#page=2"
   },
   "prompt": "Bir kedi, sincabı yakalamak için telefon direğine tırmanır; sincap ise zincir eğrisi (catenary) biçimindeki telefon teli boyunca koşarak kaçar. Konumları (metre cinsinden) şöyledir:\n\n$$x_{kedi}(t)=-4,\\qquad y_{kedi}(t)=2+t,$$\n$$x_{s}(t)=10\\sinh^{-1}\\!\\Big(\\frac{t}{10}\\Big),\\qquad y_{s}(t)=10\\cosh\\!\\Big(\\frac{x_{s}(t)}{10}\\Big)-5=-5+10\\sqrt{1+\\Big(\\frac{t}{10}\\Big)^{2}}.$$\n\nKedi ile sincap arasındaki uzaklık $s$ olsun. $t=0$ anında $s$'nin değişim hızını bulunuz. (İpucu: $s^2=x^2+y^2$, $x=x_s-x_{kedi}$, $y=y_s-y_{kedi}$.)",
   "steps": [
    "$t=0$ anındaki konumlar: $x_s(0)=10\\sinh^{-1}0=0$, $y_s(0)=10\\cdot1-5=5$; kedi $(-4,\\,2)$ noktasında. Buna göre $x=0-(-4)=4$, $y=5-2=3$ ve $s=\\sqrt{4^2+3^2}=5$.",
    "$s^2=x^2+y^2$ ifadesini $t$'ye göre türetiriz (neden: $s$ doğrudan değil, karesi üzerinden ilişkili): $\\;s\\,s'=x\\,x'+y\\,y'.$",
    "$\\dfrac{d}{du}\\sinh^{-1}u=\\dfrac1{\\sqrt{1+u^2}}$ olduğundan\n$$x_s'(t)=10\\cdot\\frac{1}{10}\\cdot\\frac{1}{\\sqrt{1+(t/10)^2}}=\\frac{1}{\\sqrt{1+(t/10)^2}}\\;\\Rightarrow\\;x_s'(0)=1.$$\nKedinin $x$ konumu sabit olduğundan $x'=x_s'-0=1$.",
    "$y_s'(t)=10\\cdot\\dfrac{1}{2\\sqrt{1+(t/10)^2}}\\cdot\\dfrac{2t}{100}=\\dfrac{t/10}{\\sqrt{1+(t/10)^2}}\\Rightarrow y_s'(0)=0$ ve $y_{kedi}'=1$ olduğundan $y'=0-1=-1$.",
    "Yerine koyarsak: $5\\,s'=4\\cdot1+3\\cdot(-1)=1\\Rightarrow s'(0)=\\dfrac15.$\n\n**Tuzak:** $y_s$ için $\\cosh(\\sinh^{-1}u)=\\sqrt{1+u^2}$ sadeleştirmesini soru zaten veriyor; yine de $y_{kedi}'=+1$ olduğundan $y'=y_s'-y_{kedi}'$ işaretini ($-1$) yanlış yazmak çok yaygın. Ayrıca $s'$ için $5$'e bölmeyi (yani $s\\,s'=\\dots$ denkleminden $s'$'yi çekmeyi) unutmayın."
   ],
   "answer": "$\\dfrac{ds}{dt}\\Big|_{t=0}=\\dfrac15=0{,}2$ m/s (uzaklık artıyor)."
  },
  {
   "id": "MAT1-V2-S9",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 9,
   "title": "$x\\to\\infty$ için $\\tanh$ ve $\\arctan$ oranının limiti",
   "topic": "Hiperbolik ve ters trigonometrik fonksiyonlar, L'Hôpital",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 1A, 2008 Bahar Sample Midterm 2 (Wilkening), Soru 6",
    "url": "https://math.berkeley.edu/~wilken/1A.S08/mid2sample1.pdf#page=1"
   },
   "prompt": "Aşağıdaki limiti hesaplayınız:\n$$\\lim_{x\\to\\infty}\\frac{\\tanh x-1}{\\tan^{-1}x-\\pi/2}.$$",
   "steps": [
    "Pay: $\\tanh x-1=\\dfrac{e^{x}-e^{-x}}{e^{x}+e^{-x}}-1=\\dfrac{-2e^{-x}}{e^{x}+e^{-x}}\\to0$. Payda: $\\tan^{-1}x\\to\\pi/2$ olduğundan $\\tan^{-1}x-\\pi/2\\to0$. Yani $\\dfrac00$ belirsizliği; L'Hôpital uygulanabilir (neden: iki fonksiyon da türevlenebilir ve paydanın türevi $\\neq0$).",
    "Türevler: $(\\tanh x)'=\\operatorname{sech}^2x=\\dfrac1{\\cosh^2x}$, $(\\tan^{-1}x)'=\\dfrac{1}{1+x^2}$. Böylece\n$$L=\\lim_{x\\to\\infty}\\frac{1/\\cosh^2x}{1/(1+x^2)}=\\lim_{x\\to\\infty}\\frac{1+x^2}{\\cosh^2x}.$$",
    "Bu kez $\\dfrac\\infty\\infty$. Bir daha L'Hôpital: $\\dfrac{2x}{2\\cosh x\\sinh x}=\\dfrac{2x}{\\sinh 2x}$, tekrar $\\dfrac\\infty\\infty$ ve bir kez daha: $\\dfrac{2}{2\\cosh 2x}\\to0$.",
    "Doğrulama (L'Hôpital'siz): $\\cosh^2x\\ge e^{2x}/4$ olduğundan $0<\\dfrac{1+x^2}{\\cosh^2x}\\le\\dfrac{4(1+x^2)}{e^{2x}}\\to0$ (üstel, polinomdan hızlı büyür). Ayrıca $\\tanh x-1\\sim-2e^{-2x}$, $\\tan^{-1}x-\\pi/2=-\\tan^{-1}(1/x)\\sim-1/x$ olduğundan oran $\\sim 2xe^{-2x}\\to0$.\n\n**Tuzak:** \"$\\tanh x\\to1$ ve $\\tan^{-1}x\\to\\pi/2$, yani oran $1$ civarıdır\" demek; payda ve pay ayrı ayrı $0$'a gidiyor. Ayrıca $\\operatorname{sech}^2x$ türevini ($-\\operatorname{sech}x\\tanh x$ ile karıştırarak) yanlış yazmak."
   ],
   "answer": "$0$"
  },
  {
   "id": "MAT1-V2-S10",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 10,
   "title": "$y=x^{1/x}$ eğrisi: logaritmik türev ve limitler",
   "topic": "Logaritmik türev, $\\ln x/x$ analizi, eğri çizimi",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 1A, 2009 Midterm 2 (Borcherds; çözüm dosyası), Soru 10",
    "url": "https://math.berkeley.edu/~ianagol/1A.F11/1Amid22009solutions.pdf#page=3"
   },
   "prompt": "$x>0$ için $y=x^{1/x}$ eğrisini çiziniz. Bunun için artan/azalan olduğu aralıkları, yerel ekstremumları ve $x\\to0^+$, $x\\to\\infty$ limitlerini bulunuz.",
   "steps": [
    "Hem taban hem üs $x$'e bağlı olduğundan $y=e^{(\\ln x)/x}$ yazarız (ya da iki tarafın $\\ln$'ini alırız): $\\ln y=\\dfrac{\\ln x}{x}$.",
    "Türev: $\\dfrac{y'}{y}=\\dfrac{\\frac1x\\cdot x-\\ln x}{x^2}=\\dfrac{1-\\ln x}{x^2}\\;\\Rightarrow\\; y'=x^{1/x}\\,\\dfrac{1-\\ln x}{x^2}.$",
    "$x^{1/x}>0$ ve $x^2>0$ olduğundan $y'$'nin işareti $1-\\ln x$'in işaretidir: $0<x<e$ için $y'>0$ (artan), $x>e$ için $y'<0$ (azalan). Dolayısıyla $x=e$'de yerel (ve genel) maksimum var: $y(e)=e^{1/e}\\approx1{,}445$.",
    "$x\\to\\infty$: $\\ln y=\\dfrac{\\ln x}{x}\\to0$ (L'Hôpital: $\\dfrac{1/x}{1}\\to0$), yani $y\\to e^0=1$; $y=1$ yatay asimptot.",
    "$x\\to0^+$: $\\ln x\\to-\\infty$ ve $1/x\\to+\\infty$ olduğundan $\\dfrac{\\ln x}{x}\\to-\\infty$ (belirsizlik yok), dolayısıyla $y\\to e^{-\\infty}=0$.",
    "Ek bilgi: $y(1)=1$; $x<1$ için $\\ln x<0\\Rightarrow y<1$, $x>1$ için $y>1$. Grafik $(0,0)$'dan başlar, $x=1$'de $1$'i kesip $x=e$'de $e^{1/e}$'ye çıkar ve sonra $1$'e doğru yavaşça düşer.\n\n**Tuzak:** $x\\to0^+$ için \"$0^\\infty$\" biçimini $1$ ya da belirsiz sanmak; burada $\\frac{\\ln x}{x}\\to-\\infty$ doğrudan görüldüğü için limit $0$'dır. Ayrıca $y'$'yi $y'=\\frac1x x^{1/x-1}$ gibi kuvvet kuralıyla yazmak yanlıştır (üs sabit değil)."
   ],
   "answer": "$(0,e)$'de artan, $(e,\\infty)$'da azalan; maksimum $(e,e^{1/e})$; $\\lim_{x\\to0^+}y=0$, $\\lim_{x\\to\\infty}y=1$."
  },
  {
   "id": "MAT1-V2-S11",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 11,
   "title": "Tersin ikinci türevi ve $\\tanh$ fonksiyonunun tersi",
   "topic": "Ters fonksiyonun türevi (soyut veriler), ters hiperbolik fonksiyon",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Oklahoma Üniversitesi · Honors Calculus II (2423-001), 2002 Güz Midterm II (çözümlü kopya), Soru 3",
    "url": "https://math.ou.edu/~nbrady/teaching/f02-2423/aM2.pdf#page=3"
   },
   "prompt": "(a) $y=\\tanh x=\\dfrac{e^{x}-e^{-x}}{e^{x}+e^{-x}}$ fonksiyonunun tersini bulunuz (tanım kümesini de belirtiniz).\n\n(b) $f$ türevlenebilir ve bir $g$ tersine sahip olsun; $f(2)=3$, $f'(2)=4$, $f''(2)=7$ olduğuna göre $g'(3)$ ve $g''(3)$ değerlerini bulunuz.",
   "steps": [
    "**(a)** 1. $x$ ile $y$'nin yerini değiştiririz: $x=\\dfrac{e^{y}-e^{-y}}{e^{y}+e^{-y}}$. Paydayı kaldırıp $e^{y}$ ile çarparız: $x(e^{2y}+1)=e^{2y}-1$.",
    "$e^{2y}$'yi yalnız bırakırız: $1+x=e^{2y}(1-x)\\Rightarrow e^{2y}=\\dfrac{1+x}{1-x}$. Bu ancak $\\dfrac{1+x}{1-x}>0$, yani $-1<x<1$ için çözülebilir (neden: $\\tanh$ değer kümesi $(-1,1)$'dir).",
    "$\\ln$ alınır: $\\tanh^{-1}x=\\dfrac12\\ln\\dfrac{1+x}{1-x},\\;-1<x<1.$\n\n**(b)** 1. $f(g(x))=x$ ifadesini türetiriz: $f'(g(x))\\,g'(x)=1\\Rightarrow g'(x)=\\dfrac{1}{f'(g(x))}$.",
    "$f(2)=3$ olduğundan $g(3)=2$; böylece $g'(3)=\\dfrac{1}{f'(2)}=\\dfrac14$.",
    "$g'(x)=\\big(f'(g(x))\\big)^{-1}$ ifadesini bir kez daha türetiriz (zincir kuralı):\n$$g''(x)=-\\frac{f''(g(x))\\,g'(x)}{\\big(f'(g(x))\\big)^2}=-\\frac{f''(g(x))}{\\big(f'(g(x))\\big)^3}.$$",
    "$x=3$: $g''(3)=-\\dfrac{f''(2)}{(f'(2))^3}=-\\dfrac{7}{64}.$\n\n**Tuzak:** $g''$'yi bulurken $g'$'nin içindeki $g(x)$'in de türetilmesi gerektiğini ($g'(x)$ çarpanı) unutmak. Paydanın $(f')^2$ değil $(f')^3$ çıktığına dikkat: bir $f'$ çarpanı $g'(x)=1/f'(g(x))$'ten gelir."
   ],
   "answer": "(a) $\\tanh^{-1}x=\\tfrac12\\ln\\frac{1+x}{1-x}$, $(-1,1)$. (b) $g'(3)=\\tfrac14$, $g''(3)=-\\tfrac7{64}$."
  },
  {
   "id": "MAT1-V2-S12",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 12,
   "title": "$e^{\\pi}$ mi, $\\pi^{e}$ mi büyük? ($\\ln x/x$ ile)",
   "topic": "Logaritmik fonksiyon, monotonluk ile karşılaştırma",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Oklahoma Üniversitesi · Honors Calculus II (2423-001), 2002 Güz Midterm II (çözümlü kopya), Soru 4",
    "url": "https://math.ou.edu/~nbrady/teaching/f02-2423/aM2.pdf#page=4"
   },
   "prompt": "$x>0$ için $h(x)=\\dfrac{\\ln x}{x}$ olsun.\n\n(a) $0<x<e$ için $h'(x)>0$ olduğunu gösteriniz.\n(b) $x>e$ için $h'(x)<0$ olduğunu gösteriniz.\n(c) $(e,h(e))$ noktası $h$ için yerel maksimum mudur, yerel minimum mudur?\n(d) $e^{\\pi}$ ve $\\pi^{e}$ sayılarından hangisi daha büyüktür? (İpucu: önceki şıklarla ilgili.)",
   "steps": [
    "$h'(x)=\\dfrac{\\frac1x\\cdot x-\\ln x}{x^2}=\\dfrac{1-\\ln x}{x^2}$. Payda her zaman pozitif olduğundan işareti $1-\\ln x$ belirler.",
    "(a) $1-\\ln x>0\\iff x<e$ ($\\ln$ artan olduğundan). (b) $1-\\ln x<0\\iff x>e$.",
    "(c) $h'$ işaret değiştirmeden önce $+$, sonra $-$: $x=e$'de **yerel maksimum** (hatta $h(e)=1/e$ genel maksimum).",
    "(d) $h$, $[e,\\infty)$ üzerinde kesin azalan; $e<\\pi$ olduğundan $h(e)>h(\\pi)$:\n$$\\frac{\\ln e}{e}>\\frac{\\ln\\pi}{\\pi}.$$\nİki yanı pozitif $e\\pi$ ile çarparsak (eşitsizlik yönü değişmez): $\\pi\\ln e>e\\ln\\pi\\iff\\ln(e^{\\pi})>\\ln(\\pi^{e}).$",
    "$\\exp$ artan olduğundan her iki yana uygulanır: $e^{\\pi}>\\pi^{e}$ (sayısal kontrol: $e^\\pi\\approx23{,}14$, $\\pi^e\\approx22{,}46$).\n\n**Tuzak:** $e$ ve $\\pi$'nin $h$'nin **azalan** olduğu bölgede ($x\\ge e$) olduğunu belirtmeden karşılaştırmak; ayrıca $\\ln$'ı ya da $\\exp$'i uygularken işlemin artan olduğunu (yönün değişmediğini) söylemeyi atlamak."
   ],
   "answer": "(c) yerel maksimum; (d) $e^{\\pi}>\\pi^{e}$."
  },
  {
   "id": "MAT1-V2-S13",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 13,
   "title": "$\\left(\\dfrac{\\sin x}{x}\\right)^{1/x^{2}}$ limiti ($1^\\infty$ belirsizliği)",
   "topic": "Logaritmik limit, L'Hôpital",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Oklahoma Üniversitesi · Honors Calculus II (2423-001), 2002 Güz Midterm II (çözümlü kopya), Bonus soru",
    "url": "https://math.ou.edu/~nbrady/teaching/f02-2423/aM2.pdf#page=6"
   },
   "prompt": "Aşağıdaki limiti hesaplayınız:\n$$\\lim_{x\\to0}\\Big(\\frac{\\sin x}{x}\\Big)^{1/x^{2}}.$$",
   "steps": [
    "$x\\to0$ için taban $1$'e, üs $+\\infty$'a gider: $1^\\infty$ belirsizliği. $y=\\Big(\\dfrac{\\sin x}{x}\\Big)^{1/x^2}$ alıp $\\ln y=\\dfrac{\\ln(\\sin x/x)}{x^2}$ limitini inceleriz ($\\dfrac00$ biçimi).",
    "L'Hôpital: pay türevi $\\dfrac{\\cos x}{\\sin x}-\\dfrac1x=\\dfrac{x\\cos x-\\sin x}{x\\sin x}$, payda türevi $2x$:\n$$\\lim\\frac{x\\cos x-\\sin x}{2x^{2}\\sin x}\\quad(\\tfrac00).$$",
    "Tekrar L'Hôpital: pay türevi $\\cos x-x\\sin x-\\cos x=-x\\sin x$; payda türevi $4x\\sin x+2x^2\\cos x$:\n$$\\lim_{x\\to0}\\frac{-x\\sin x}{4x\\sin x+2x^{2}\\cos x}=\\lim_{x\\to0}\\frac{-\\sin x}{4\\sin x+2x\\cos x}.$$",
    "$x$'e bölersek: $\\dfrac{-\\frac{\\sin x}{x}}{4\\frac{\\sin x}{x}+2\\cos x}\\to\\dfrac{-1}{4+2}=-\\dfrac16.$",
    "Yani $\\ln y\\to-\\tfrac16$ ve $y=e^{\\ln y}\\to e^{-1/6}$. (Seri ile kontrol: $\\ln\\frac{\\sin x}{x}=-\\frac{x^2}{6}+O(x^4)$.)\n\n**Tuzak:** \"$1^\\infty=1$\" demek. Ayrıca limit $\\ln y$ için bulunduğundan en sonda $e^{(\\cdot)}$ almayı unutmak (cevabı $-1/6$ yazmak)."
   ],
   "answer": "$e^{-1/6}$"
  },
  {
   "id": "MAT1-V2-S14",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 14,
   "title": "$\\arctan$ toplam özdeşliği doğru mu? (aralık kontrolü)",
   "topic": "Ters trigonometrik fonksiyon özdeşlikleri",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Toronto Üniversitesi (Mississauga) · MAT135H, Term Test No.1 (yıl belirtilmemiş; UTM Math Aid Centre arşivi), Soru 2",
    "url": "https://utm.utoronto.ca/rgasc/media/2741/download#page=2"
   },
   "prompt": "Şu özdeşlik verilmiştir:\n$$\\arctan x+\\arctan y=\\arctan\\!\\Big(\\frac{x+y}{1-xy}\\Big),\\qquad -\\frac\\pi2\\le\\arctan x+\\arctan y\\le\\frac\\pi2 .$$\nAşağıdaki eşitliklerin her birinin doğru olup olmadığını gerekçelendirerek belirleyiniz:\n\n(a) $2\\arctan\\dfrac13+\\arctan\\dfrac17=\\dfrac\\pi4$\n\n(b) $\\arctan\\dfrac15+2\\arctan\\dfrac13=\\dfrac\\pi4$",
   "steps": [
    "Özdeşliği önce $x=y=\\tfrac13$ için kullanalım. Koşul: $0<2\\arctan\\tfrac13<\\tfrac\\pi2$ sağlanır (çünkü $\\arctan\\tfrac13<\\arctan1=\\tfrac\\pi4$). Böylece\n$$2\\arctan\\tfrac13=\\arctan\\frac{2/3}{1-1/9}=\\arctan\\frac{2/3}{8/9}=\\arctan\\frac34.$$",
    "**(a)** $\\arctan\\tfrac34+\\arctan\\tfrac17$: toplam $\\le\\tfrac\\pi4+\\arctan\\tfrac17<\\tfrac\\pi2$, koşul sağlanır:\n$$\\arctan\\frac{\\frac34+\\frac17}{1-\\frac34\\cdot\\frac17}=\\arctan\\frac{25/28}{25/28}=\\arctan1=\\frac\\pi4.$$\nEşitlik **doğru**.",
    "**(b)** $\\arctan\\tfrac15+\\arctan\\tfrac34$ için de koşul sağlanır:\n$$\\arctan\\frac{\\frac15+\\frac34}{1-\\frac15\\cdot\\frac34}=\\arctan\\frac{19/20}{17/20}=\\arctan\\frac{19}{17}\\ne\\arctan1,$$\nçünkü $\\arctan$ birebirdir ve $\\tfrac{19}{17}\\ne1$. Eşitlik **yanlış** (sayısal: $0{,}1974+0{,}6435\\approx0{,}841\\ne0{,}785$).\n\n**Tuzak:** Özdeşliği aralık koşulunu denetlemeden kullanmak: $\\arctan x+\\arctan y$ toplamı $\\pm\\pi/2$ dışına çıkarsa ($xy>1$ olduğunda) sonuç $\\pm\\pi$ kadar kayar. Burada her adımda toplam $\\pi/2$'den küçük olduğu için sorun çıkmaz; ayrıca (b)'de \"$\\tfrac{19}{17}$'nin $1$ olmadığını\" fark etmek gerekir."
   ],
   "answer": "(a) doğru, (b) yanlış."
  },
  {
   "id": "MAT1-V2-S15",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 15,
   "title": "Hiperbolik–ters hiperbolik özdeşliği ve tersin türevi",
   "topic": "Hiperbolik fonksiyonlar, tersin türevi",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 1A, 2008 Bahar \"Another Sample Midterm 2\" (Wilkening), Soru 7",
    "url": "https://math.berkeley.edu/~wilken/1A.S08/mid2sample2.pdf#page=1"
   },
   "prompt": "(a) Her $x\\in\\mathbb R$ için $\\tanh(\\sinh^{-1}x)=\\dfrac{x}{\\sqrt{1+x^{2}}}$ olduğunu gösteriniz.\n\n(b) $g(x)=1+x+e^{x}$ olsun. $g^{-1}(2)$ ve $(g^{-1})'(2)$ değerlerini bulunuz. (Orijinal soruda iki şıktan biri istenmişti; burada ikisi de var.)",
   "steps": [
    "**(a)** 1. $y=\\sinh^{-1}x$ olsun; yani $\\sinh y=x$ ($\\sinh$ tüm $\\mathbb R$'de artan ve örten olduğundan $y$ her $x$ için vardır).",
    "$\\cosh^2y-\\sinh^2y=1$ ve $\\cosh y>0$ olduğundan $\\cosh y=\\sqrt{1+x^2}$.",
    "$\\tanh y=\\dfrac{\\sinh y}{\\cosh y}=\\dfrac{x}{\\sqrt{1+x^2}}$.\n\n**(b)** 1. $g'(x)=1+e^x>0$ olduğundan $g$ kesin artan, yani birebir; ters fonksiyon vardır.",
    "$g(0)=1+0+1=2\\Rightarrow g^{-1}(2)=0$.",
    "$(g^{-1})'(2)=\\dfrac{1}{g'(g^{-1}(2))}=\\dfrac1{g'(0)}=\\dfrac1{1+e^{0}}=\\dfrac12.$\n\n**Tuzak:** (a)'da $\\cosh y=\\pm\\sqrt{1+x^2}$ yazmak ($\\cosh$ her zaman pozitif). (b)'de $g'(2)$ ile hesaplamak: formül $g'$'yi $g^{-1}(2)=0$ noktasında, yani $g'(0)$'da hesaplar."
   ],
   "answer": "(b) $g^{-1}(2)=0$, $(g^{-1})'(2)=\\tfrac12$."
  },
  {
   "id": "MAT1-V2-S16",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 16,
   "title": "Newton soğuma tipi diferansiyel denklem: $u'=-3(u-5)$",
   "topic": "Üstel azalma/yaklaşma uygulaması",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 1A, 2008 Bahar Sample Midterm 2 (Wilkening), Soru 4",
    "url": "https://math.berkeley.edu/~wilken/1A.S08/mid2sample1.pdf#page=1"
   },
   "prompt": "$\\dfrac{du}{dt}=-3(u-5),\\; u(0)=1$ koşulunu sağlayan $u(t)$ fonksiyonunu bulunuz ve $u(\\ln2)$ değerini hesaplayınız.",
   "steps": [
    "$v=u-5$ dersek $v'=u'=-3v$ ve $v(0)=1-5=-4$. Bu, üstel azalma denklemi $v'=kv$ ($k=-3$) olduğundan $v(t)=v(0)e^{-3t}=-4e^{-3t}$ (neden: $v'=kv$'nin tek çözümü $v(0)e^{kt}$'dir).",
    "$u(t)=5-4e^{-3t}$ (denge değeri $5$; $u$ buna $e^{-3t}$ hızıyla yaklaşır).",
    "$u(\\ln2)=5-4e^{-3\\ln2}=5-4\\cdot(e^{\\ln2})^{-3}=5-4\\cdot2^{-3}=5-\\dfrac12=\\dfrac92.$\n\n**Tuzak:** $u(0)=1$ koşulunu $u$ yerine $v=u-5$ için uygulayıp $v(0)=1$ almak; doğru başlangıç $v(0)=-4$. Ayrıca $e^{-3\\ln2}$ yerine $e^{-3}\\ln2$ yazmak."
   ],
   "answer": "$u(t)=5-4e^{-3t}$, $u(\\ln2)=\\dfrac92$."
  },
  {
   "id": "MAT1-V2-S50",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 50,
   "title": "$(1+x+\\sin 2x)^{x^2+1}$ ve $\\arcsin(3x-1)$: noktada türev",
   "topic": "Logaritmik türev, arcsin türevi",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "TOBB ETÜ · MAT 101 Matematik I, 2013 Güz 2. Ara Sınav (20 Kasım 2013), Soru 1(a,b)",
    "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_2.pdf#page=1"
   },
   "prompt": "a) $y=(1+x+\\sin(2x))^{x^2+1}$ olmak üzere $\\left.\\dfrac{dy}{dx}\\right|_{x=0}$ değerini bulun.\nb) $y=\\arcsin(3x-1)$ olmak üzere $\\left.\\dfrac{dy}{dx}\\right|_{x=1/2}$ değerini bulun.",
   "steps": [
    "**(a) Yöntem seçimi:** Hem taban hem üs $x$'e bağlı. Kuvvet kuralı ($nx^{n-1}$) üs sabitken, üstel kural ($a^x\\ln a$) taban sabitken geçerlidir; ikisi de tek başına çalışmaz. Bu yüzden logaritma alınır.",
    "$u=1+x+\\sin 2x$ diyelim. $x=0$'da $u=1>0$ ve $u$ sürekli olduğundan $0$'ın yakınında $\\ln u$ tanımlıdır:\n$$\\ln y=(x^2+1)\\ln u\\ \\Longrightarrow\\ \\frac{y'}{y}=2x\\ln u+(x^2+1)\\frac{u'}{u},\\qquad u'=1+2\\cos 2x.$$",
    "$x=0$ koy: $u(0)=1$, $\\ln u(0)=0$, $u'(0)=1+2=3$, $y(0)=1^1=1$. Genel türevi sadeleştirmeye gerek yok, değerleri doğrudan yerleştirmek daha hızlıdır:\n$$y'(0)=1\\cdot\\left(0+1\\cdot\\frac31\\right)=3.$$",
    "**(b)** Zincir kuralı, iç fonksiyon $u=3x-1$:\n$$y'=\\frac{3}{\\sqrt{1-(3x-1)^2}}.$$",
    "$x=\\frac12$ için $u=\\frac12$ (yani $|u|<1$, türev var):\n$$y'\\!\\left(\\tfrac12\\right)=\\frac{3}{\\sqrt{1-\\frac14}}=\\frac{3}{\\sqrt3/2}=2\\sqrt3.$$\n\n**Tuzak:** (a)'da $\\frac{y'}{y}$ bulunca $y(0)$ ile çarpmayı unutmak. Burada $y(0)=1$ olduğu için hata gizlenir, başka noktada sonucu bozar. (b)'de ise içteki $3$ çarpanı sık atlanır."
   ],
   "answer": "(a) $3$; (b) $2\\sqrt3$."
  },
  {
   "id": "MAT1-V2-S51",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 51,
   "title": "$x^x+(\\ln x)^{\\cosh x}$ fonksiyonunun türevi",
   "topic": "Değişken taban–değişken üs, hiperbolik fonksiyon",
   "difficulty": "Zor",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Bilkent Üniversitesi · Math 113, 2005 Güz Second Midterm (2 Aralık 2005), Soru 1(a)",
    "url": "https://sertoz.bilkent.edu.tr/courses/math113/2005/midterm2-sol.pdf#page=1"
   },
   "prompt": "$f(x)=x^x+(\\ln x)^{\\cosh x}$ fonksiyonunun türevini bulun. (Sonucu sadeleştirmeniz gerekmez.)",
   "steps": [
    "**Tanım kümesi:** $(\\ln x)^{\\cosh x}$ için taban pozitif olmalı: $\\ln x>0\\Rightarrow x>1$. Bu aralıkta $x^x$ de tanımlıdır.",
    "**Toplam tuzağı:** $\\ln\\big(x^x+(\\ln x)^{\\cosh x}\\big)$ ayrılamaz. Bu yüzden iki terimin türevi **ayrı ayrı** alınır. Her terimi $e^{v\\ln u}$ biçiminde yazmak en güvenli yoldur:\n$$x^x=e^{x\\ln x},\\qquad (\\ln x)^{\\cosh x}=e^{\\cosh x\\,\\ln(\\ln x)}.$$",
    "**Birinci terim:** $(x\\ln x)'=\\ln x+1$ olduğundan $(x^x)'=x^x(\\ln x+1)$.",
    "**İkinci terim:** Üssün türevinde çarpım kuralı, $\\ln(\\ln x)$ için zincir kuralı gerekir:\n$$\\big(\\cosh x\\,\\ln(\\ln x)\\big)'=\\sinh x\\,\\ln(\\ln x)+\\cosh x\\cdot\\frac{1}{\\ln x}\\cdot\\frac1x.$$",
    "İki parçayı topla:\n$$f'(x)=x^x(\\ln x+1)+(\\ln x)^{\\cosh x}\\left(\\sinh x\\,\\ln(\\ln x)+\\frac{\\cosh x}{x\\ln x}\\right),\\qquad x>1.$$\n\n**Tuzak:** $(\\cosh x)'=+\\sinh x$ olur; $\\cos x$'e benzetip eksi yazma. Ayrıca toplamın logaritmasını toplamların logaritması gibi açma."
   ],
   "answer": "$f'(x)=x^x(\\ln x+1)+(\\ln x)^{\\cosh x}\\left(\\sinh x\\,\\ln\\ln x+\\dfrac{\\cosh x}{x\\ln x}\\right)$, $x>1$."
  },
  {
   "id": "MAT1-V2-S52",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 52,
   "title": "$g(x)=x^3-3x^2+5$ fonksiyonunun tersinin $(3,1)$ noktasındaki eğimi",
   "topic": "Ters fonksiyonun türevi, doğru dalı seçme",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Bilkent Üniversitesi · Math 113, 2005 Güz Second Midterm (2 Aralık 2005), Soru 1(d)",
    "url": "https://sertoz.bilkent.edu.tr/courses/math113/2005/midterm2-sol.pdf#page=1"
   },
   "prompt": "$g(x)=x^3-3x^2+5$ olmak üzere $1\\le x\\le 5$ için $f(x)=g^{-1}(x)$ olsun. $y=f(x)$ eğrisine $(3,1)$ noktasında çizilen teğetin eğimini bulun.",
   "steps": [
    "**Ters hangi dalda?** $g'(x)=3x^2-6x=3x(x-2)$. $g$ tüm $\\mathbb R$'de bire bir değildir, ama $(0,2)$'de $g'<0$ olduğundan $[0,2]$ üzerinde kesin azalandır. $g(0)=5$ ve $g(2)=1$, yani $g:[0,2]\\to[1,5]$ bire bir ve örtendir. Soruda $f$'nin tanım kümesinin $[1,5]$ verilmesinin sebebi budur.",
    "**Noktayı kontrol et:** $g(1)=1-3+5=3$ ve $1\\in[0,2]$. Demek ki $f(3)=1$; $(3,1)$ gerçekten grafiğin üstündedir.",
    "$g(f(x))=x$ eşitliğinin türevi $g'(f(x))\\,f'(x)=1$ verir. Buradan:\n$$f'(3)=\\frac{1}{g'(f(3))}=\\frac{1}{g'(1)}=\\frac{1}{3-6}=-\\frac13.$$",
    "**Kontrol:** Azalan bir fonksiyonun tersi de azalandır; eğimin negatif çıkması tutarlıdır.\n\n**Tuzak:** $\\dfrac{1}{g'(3)}=\\dfrac19$ yazmak. $g'$ fonksiyonu $3$'te değil, $f(3)=1$'de hesaplanır."
   ],
   "answer": "Eğim $-\\dfrac13$."
  },
  {
   "id": "MAT1-V2-S53",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 53,
   "title": "$\\ln(x^2y)=y^2+x$ eğrisinde kapalı türev",
   "topic": "Logaritmalı kapalı türev",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış final",
   "source": {
    "label": "TOBB ETÜ · MAT 103 Genel Matematik I, 2016 Güz Dönem Sonu Sınavı (29 Aralık 2016), Soru 1(a)",
    "url": "https://matservis.etu.edu.tr/mat103/calismasorular/eskisinavlar/1617guz/1617guz-final.pdf#page=1"
   },
   "prompt": "$\\ln(x^2y)=y^2+x$ denklemiyle kapalı olarak verilen $y=f(x)$ fonksiyonunun türevini bulun.",
   "steps": [
    "**Tanım:** $x^2y>0$ olmalı, yani $x\\ne0$ ve $y>0$.",
    "**Önce logaritmayı aç, sonra türev al.** $y>0$ olduğundan\n$$\\ln(x^2)+\\ln y=2\\ln|x|+\\ln y=y^2+x.$$\nBu adım, $\\frac{(x^2y)'}{x^2y}$ kesriyle uğraşmaktan kurtarır.",
    "Her iki yanın $x$'e göre türevi ($y$'li her terim $y'$ üretir):\n$$\\frac2x+\\frac{y'}{y}=2y\\,y'+1.$$",
    "$y'$ içeren terimleri bir yanda topla:\n$$y'\\left(\\frac1y-2y\\right)=1-\\frac2x\\ \\Longrightarrow\\ y'\\cdot\\frac{1-2y^2}{y}=\\frac{x-2}{x}.$$",
    "Sonuç:\n$$y'=\\frac{y(x-2)}{x(1-2y^2)},\\qquad y\\ne\\frac1{\\sqrt2}.$$\n\n**Tuzak:** $\\ln(x^2)=2\\ln x$ yazmak negatif $x$'leri kaybettirir; doğrusu $2\\ln|x|$'tir (türevi yine $2/x$). Sağdaki $y^2$'nin türevinde $y'$ çarpanını unutma."
   ],
   "answer": "$y'=\\dfrac{y(x-2)}{x(1-2y^2)}$."
  },
  {
   "id": "MAT1-V2-S54",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 54,
   "title": "$\\frac54+\\arctan x=\\cosh(\\ln 2)$ denklemi",
   "topic": "Hiperbolik fonksiyonun üstel tanımı, arctan",
   "difficulty": "Kolay",
   "origin": "Türkiye",
   "kind": "Çıkmış bütünleme",
   "source": {
    "label": "Ondokuz Mayıs Üniversitesi · Analiz I, Bütünleme Sınavı (3 Şubat 2024), Soru 4",
    "url": "https://mat-fen.omu.edu.tr/en/degisken/odevler-quizler-calisma-sorulari-cevap-anahtarlari-2/analizI05022024.pdf#page=1"
   },
   "prompt": "$\\dfrac54+\\arctan x=\\operatorname{ch}(\\ln 2)$ eşitliğini sağlayan $x$ değerlerini varsa bulun. ($\\operatorname{ch}$, $\\cosh$ fonksiyonunun diğer yazılışıdır.)",
   "steps": [
    "$\\cosh$ değerini üstel tanımdan hesapla:\n$$\\cosh(\\ln2)=\\frac{e^{\\ln2}+e^{-\\ln2}}{2}=\\frac{2+\\frac12}{2}=\\frac54.$$\nBurada $e^{-\\ln 2}=(e^{\\ln2})^{-1}=\\frac12$ kullanıldı.",
    "Denklem $\\arctan x=0$ hâline gelir.",
    "$\\arctan$ kesin artandır (türevi $\\frac1{1+x^2}>0$), yani bire birdir. $\\arctan 0=0$ olduğundan **tek** çözüm $x=0$'dır.\n\n**Tuzak:** $e^{-\\ln2}=-2$ yazmak. Eksi işareti üstte olduğundan sonuç $\\frac12$'dir. Ayrıca $\\tan$ periyodik diye $x=k\\pi$ gibi çözümler ekleme; $\\arctan$ periyodik değildir."
   ],
   "answer": "Yalnız $x=0$."
  },
  {
   "id": "MAT1-V2-S55",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 55,
   "title": "$y=(4\\arctan x)^x$ fonksiyonunun $(1,\\pi)$ noktasındaki türevi",
   "topic": "Logaritmik türev, arctan",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Toronto · MAT186H1F Calculus I, 2014 Güz Term Test 2, Soru 3(b)",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov14.pdf#page=4"
   },
   "prompt": "$y=(4\\arctan x)^x$ eğrisi için $(x,y)=(1,\\pi)$ noktasında $\\dfrac{dy}{dx}$ değerini bulun ve sadeleştirin.",
   "steps": [
    "**Nokta kontrolü:** $\\arctan1=\\frac\\pi4$, dolayısıyla $y(1)=(4\\cdot\\frac\\pi4)^1=\\pi$. ✓",
    "Taban ve üs birlikte değiştiği için logaritma al ($x>0$ iken $4\\arctan x>0$):\n$$\\ln y=x\\ln(4\\arctan x).$$",
    "Çarpım ve zincir kuralıyla türev al:\n$$\\frac{y'}{y}=\\ln(4\\arctan x)+x\\cdot\\frac{1}{4\\arctan x}\\cdot\\frac{4}{1+x^2}.$$",
    "$x=1$ koy: $4\\arctan1=\\pi$ ve $\\dfrac{4}{1+1}=2$:\n$$\\frac{y'}{\\pi}=\\ln\\pi+\\frac{2}{\\pi}.$$",
    "$y=\\pi$ ile çarp: $y'=\\pi\\ln\\pi+2$.\n\n**Tuzak:** $\\pi$ ile yalnız ilk terimi çarpmak. Parantezin tamamı çarpılır: $\\pi\\cdot\\frac2\\pi=2$."
   ],
   "answer": "$\\left.\\dfrac{dy}{dx}\\right|_{(1,\\pi)}=\\pi\\ln\\pi+2$."
  },
  {
   "id": "MAT1-V2-S56",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 56,
   "title": "$e^{2y}+x=y$: kapalı fonksiyonda $y'$ ve $y''$",
   "topic": "Üstel kapalı türev, ikinci türev",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Toronto · MAT186H1F Calculus I, 2016 Güz Term Test 2, Soru 4",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov16.pdf#page=5"
   },
   "prompt": "$e^{2y}+x=y$ olsun. $(x,y)=(-1,0)$ noktasında\n\na) $\\dfrac{dy}{dx}$ değerini,\nb) $\\dfrac{d^2y}{dx^2}$ değerini bulun.",
   "steps": [
    "Nokta kontrolü: $e^0+(-1)=0$ ✓.",
    "**(a)** Kapalı türev ($y=y(x)$):\n$$2e^{2y}y'+1=y'.\\qquad(*)$$",
    "$y=0$ koy: $2y'+1=y'\\Rightarrow y'=-1$.",
    "**(b)** $(*)$ eşitliğini **sayı koymadan önce** bir kez daha türevle. $2e^{2y}y'$ terimi, ikisi de $x$'e bağlı iki çarpandan oluşur:\n$$\\underbrace{4e^{2y}(y')^2}_{(2e^{2y})'\\,\\cdot\\,y'}+2e^{2y}y''=y''.$$",
    "$y=0$, $y'=-1$ koy: $4+2y''=y''\\Rightarrow y''=-4$.",
    "**Kontrol (açık formül):** $(*)$'dan $y'=\\dfrac{1}{1-2e^{2y}}$. Bunun türevi $y''=\\dfrac{4e^{2y}y'}{(1-2e^{2y})^2}$ olur ve noktada $\\dfrac{4\\cdot(-1)}{1}=-4$ verir. ✓\n\n**Tuzak:** $y'=-1$ sayısını bulup onun türevini almak ($0$ çıkar). İkinci türev için $(*)$ denklemi, değişkenler dururken türevlenmelidir. $(y')^2$ terimini unutmak da sık görülür."
   ],
   "answer": "(a) $-1$; (b) $-4$."
  },
  {
   "id": "MAT1-V2-S57",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 57,
   "title": "$f(x)=xe^x$ için $(f^{-1})'(e)$",
   "topic": "Ters fonksiyonun türevi",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Toronto · MAT186H1F Calculus I, 2019 Güz Term Test 2, Soru 1(c)",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov19.pdf#page=2"
   },
   "prompt": "$x\\ge0$ için $f(x)=xe^x$ olsun. $(f^{-1})'(e)$ değerini bulun.",
   "steps": [
    "**Ters var mı?** $f'(x)=e^x+xe^x=(1+x)e^x>0$ ($x\\ge0$). $f$ kesin artandır, dolayısıyla tersi vardır.",
    "**$f^{-1}(e)$'yi bul:** $xe^x=e$ denklemini $x=1$ sağlar; $f$ bire bir olduğu için başka çözüm yoktur. $f^{-1}(e)=1$. Ters fonksiyonun formülünü bulmaya gerek yoktur (temel fonksiyonlarla yazılamaz zaten).",
    "Formül:\n$$(f^{-1})'(e)=\\frac{1}{f'(f^{-1}(e))}=\\frac{1}{f'(1)}=\\frac{1}{2e}.$$\n\n**Tuzak:** $\\dfrac1{f'(e)}$ hesaplamak. $e$, $f$'nin **çıktısıdır**; $f'$ ise girdi olan $1$'de alınır."
   ],
   "answer": "$\\dfrac{1}{2e}$."
  },
  {
   "id": "MAT1-V2-S58",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Üstel, logaritmik ve ters fonksiyonlar",
   "number": 58,
   "title": "Soğuyan cisim: sıcaklık ne zaman $50^\\circ$C idi?",
   "topic": "Üstel azalma, Newton soğuma yasası",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 1A (Prof. Paulin), 2019 Güz Midterm 2 (002), Soru 2",
    "url": "https://math.berkeley.edu/~apaulin/1AMidterm2%28002%29Fall2019sol.pdf#page=4"
   },
   "prompt": "Sıcak bir cisim $10^\\circ$C'lik serin bir odaya konuyor. Saat 14.00'te cismin sıcaklığı $30^\\circ$C, 15.00'te $15^\\circ$C'dir. Cismin sıcaklığı saat kaçta $50^\\circ$C idi?",
   "steps": [
    "**Model:** Newton soğuma yasası, soğuma hızının oda ile sıcaklık **farkıyla** orantılı olduğunu söyler: $T'=k(T-10)$. $u=T-10$ dersek $u'=ku$, yani $u=u_0e^{kt}$.",
    "$t$ saat, $t=0$ saat 14.00 olsun. $u(0)=30-10=20$:\n$$T(t)=10+20e^{kt}.$$",
    "$T(1)=15$'ten $20e^{k}=5\\Rightarrow e^k=\\frac14$. $k$'yi ondalığa çevirmeye gerek yok: $e^{kt}=\\left(\\frac14\\right)^t$.\n$$T(t)=10+20\\cdot4^{-t}.$$",
    "$T(t)=50$: $20\\cdot4^{-t}=40\\Rightarrow4^{-t}=2\\Rightarrow2^{-2t}=2^1\\Rightarrow t=-\\frac12$.",
    "**Yorum:** $t=-\\frac12$, 14.00'ten yarım saat **öncesi**, yani 13.30'dur.",
    "**Kontrol:** Fark her yarım saatte yarıya iner: $40\\to20\\to10\\to5$. Bunlar 13.30, 14.00, 14.30 ve 15.00'e karşılık gelir ve $50,30,20,15$ derece verir. ✓\n\n**Tuzak:** $T=30e^{kt}$ yazmak. Üstel azalan şey sıcaklığın kendisi değil, oda ile **farkıdır**. Negatif $t$ çıkması da hata değildir; geçmiş bir anı gösterir."
   ],
   "answer": "Saat 13.30'da."
  },
  {
   "id": "MAT1-V2-S17",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 17,
   "title": "$\\dfrac{x-\\ln(x+1)}{1-\\cos x}$ limiti",
   "topic": "L'Hôpital ($0/0$)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "UC Berkeley · Math 1A, 2017 Bahar Final, Soru 4",
    "url": "https://math.berkeley.edu/~mhaiman/math1A-fall21/prior-exams/17-spring/final.pdf#page=3"
   },
   "prompt": "Limiti hesaplayın. Limit sonsuz olabilir; yoksa nedenini açıklayın:\n$$ \\lim_{x\\to0}\\frac{x-\\ln(x+1)}{1-\\cos x}. $$",
   "steps": [
    "$x=0$'da pay $0-\\ln1=0$, payda $1-1=0$: $0/0$ belirsizliği.",
    "L'Hôpital:\n$$ \\lim_{x\\to0}\\frac{1-\\frac{1}{x+1}}{\\sin x}=\\lim_{x\\to0}\\frac{\\frac{x}{x+1}}{\\sin x}=\\lim_{x\\to0}\\frac{x}{\\sin x}\\cdot\\frac{1}{x+1}. $$",
    "$\\dfrac{x}{\\sin x}\\to1$ ve $\\dfrac1{x+1}\\to1$ olduğundan limit $1$ olur. (İkinci kez L'Hôpital uygulamak da aynı sonucu verir: $\\frac{1/(x+1)^2}{\\cos x}\\to1$.)",
    "Kontrol: $x-\\ln(1+x)\\approx \\frac{x^2}{2}$ ve $1-\\cos x\\approx\\frac{x^2}{2}$."
   ],
   "answer": "$1$"
  },
  {
   "id": "MAT1-V2-S18",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 18,
   "title": "$y=x^3$ için Ortalama Değer Teoremi noktası",
   "topic": "Ortalama Değer Teoremi",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "UC Berkeley · Math 1A, 2017 Bahar Final, Soru 11",
    "url": "https://math.berkeley.edu/~mhaiman/math1A-fall21/prior-exams/17-spring/final.pdf#page=5"
   },
   "prompt": "a) Hiç hesap yapmadan, $y=x^3$ grafiği üzerinde $0<a<1$ olan ve teğeti $(0,0)$ ile $(1,1)$ noktalarından geçen kesene paralel olan bir $(a,b)$ noktası bulunması gerektiğini gerekçelendirin.\nb) Bu $(a,b)$ noktasının koordinatlarını hesaplayın.",
   "steps": [
    "(a) $f(x)=x^3$ bir polinom olduğundan $[0,1]$'de sürekli, $(0,1)$'de türevlenebilir. Ortalama Değer Teoremi'ne göre bir $a\\in(0,1)$ için\n$$ f'(a)=\\frac{f(1)-f(0)}{1-0}=1 $$\nolur. Yani teğetin eğimi kesenin eğimine eşittir.",
    "(b) $3a^2=1\\Rightarrow a=\\dfrac{1}{\\sqrt3}$ (aralıkta olan pozitif kök).",
    "$b=a^3=\\dfrac{1}{3\\sqrt3}=\\dfrac{\\sqrt3}{9}$."
   ],
   "answer": "$(a,b)=\\left(\\dfrac{1}{\\sqrt3},\\dfrac{1}{3\\sqrt3}\\right)$"
  },
  {
   "id": "MAT1-V2-S19",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 19,
   "title": "$\\dfrac{x-\\sin x}{x-\\tan x}$ limiti",
   "topic": "L'Hôpital (art arda $0/0$)",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Marmara Üniversitesi · Calculus I, 2019 Güz Midterm Exam 2, Soru 2",
    "url": "https://taylansengul.github.io/home/files/calc1%2019%20exam2.pdf#page=1"
   },
   "prompt": "$$ \\lim_{x\\to0}\\frac{x-\\sin x}{x-\\tan x}=\\ ? $$",
   "steps": [
    "$0/0$. Birinci L'Hôpital: $\\dfrac{1-\\cos x}{1-\\sec^2x}=\\dfrac{1-\\cos x}{-\\tan^2x}$. Hâlâ $0/0$.",
    "L'Hôpital yerine cebirle ilerlemek daha temiz. $\\tan^2x=\\dfrac{\\sin^2x}{\\cos^2x}=\\dfrac{(1-\\cos x)(1+\\cos x)}{\\cos^2x}$ olduğundan:\n$$ \\frac{1-\\cos x}{-\\tan^2x}=-\\frac{\\cos^2x}{1+\\cos x}\\ \\xrightarrow{x\\to0}\\ -\\frac{1}{2}. $$",
    "Kontrol: $x-\\sin x\\approx\\frac{x^3}{6}$ ve $x-\\tan x\\approx-\\frac{x^3}{3}$, oranları $-\\frac12$."
   ],
   "answer": "$-\\dfrac12$ (kaynaktaki çözümle aynı)."
  },
  {
   "id": "MAT1-V2-S20",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 20,
   "title": "$3(\\tan x)^{\\tan 2x}$ limiti ($1^\\infty$)",
   "topic": "L'Hôpital ($1^\\infty$ belirsizliği)",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Toronto · MAT186H1F, 2017 Güz Term Test 2, Soru 1(c)",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov17.pdf#page=2"
   },
   "prompt": "$$ \\lim_{x\\to\\pi/4}3\\,(\\tan x)^{\\tan(2x)} $$\nlimitini bulun.",
   "steps": [
    "$x\\to\\pi/4$ iken $\\tan x\\to1$ ve $|\\tan2x|\\to\\infty$: $3$ çarpanı dışında $1^\\infty$ belirsizliği var.",
    "$L=\\lim 3(\\tan x)^{\\tan 2x}$ olsun. $\\ln(L/3)=\\lim \\tan2x\\,\\ln(\\tan x)=\\lim\\dfrac{\\ln(\\tan x)}{\\cot2x}$. Bu limit $0/0$ biçimindedir.",
    "L'Hôpital:\n$$ \\lim_{x\\to\\pi/4}\\frac{\\frac{\\sec^2x}{\\tan x}}{-2\\csc^2(2x)}=\\frac{2/1}{-2\\cdot1}=-1. $$",
    "Sonuç: $L/3=e^{-1}$, yani $L=3/e$. Payda iki yönden de aynı limiti verdiği için soldan ve sağdan limit eşittir."
   ],
   "answer": "$\\dfrac{3}{e}$ (kaynaktaki çözümle aynı)."
  },
  {
   "id": "MAT1-V2-S21",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 21,
   "title": "$(1+x)^{1/x}$, $x\\to\\infty$ ($\\infty^0$)",
   "topic": "L'Hôpital ($\\infty^0$ belirsizliği)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Northwestern University · MATH 220, 2018 Güz Midterm 2, Soru 7(b)",
    "url": "https://sites.math.northwestern.edu/scg479/courses/exams/220-midterm2-fa18.pdf#page=8"
   },
   "prompt": "$$ \\lim_{x\\to\\infty}(1+x)^{1/x} $$\nlimitini hesaplayın.",
   "steps": [
    "Taban $\\to\\infty$, üs $\\to0$: $\\infty^0$ belirsizliği. Bunu $x\\to0$'daki $(1+x)^{1/x}\\to e$ limitiyle karıştırmayın.",
    "$y=(1+x)^{1/x}$ olsun. $\\ln y=\\dfrac{\\ln(1+x)}{x}$; bu $\\infty/\\infty$ biçimindedir.",
    "L'Hôpital: $\\displaystyle\\lim_{x\\to\\infty}\\frac{1/(1+x)}{1}=0$.",
    "$\\ln y\\to0$ olduğundan $y\\to e^0=1$."
   ],
   "answer": "$1$"
  },
  {
   "id": "MAT1-V2-S22",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 22,
   "title": "Dört kökü olan fonksiyon ve Rolle teoremi",
   "topic": "Rolle teoremi, kök sayısı",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Columbia University · Calculus I (V1101, Sec. 3), 2008 Bahar Second Midterm, Soru 5",
    "url": "https://math.columbia.edu/~dejong/courses/V1101_003/second_midterm.pdf#page=5"
   },
   "prompt": "a) Rolle teoremini ifade edin.\nb) $f$, $(-1,4)$ aralığında türevlenebilir bir fonksiyon ve $f(0)=f(1)=f(2)=f(3)=0$ olsun. $f'$'nin 3'ten az sıfırı olması mümkün müdür?\nc) (b)'deki koşulları sağlayan ve türevinin tam olarak 3 sıfırı olan bir $f$ örneği verin.",
   "steps": [
    "(a) $f$, $[a,b]$'de sürekli, $(a,b)$'de türevlenebilir ve $f(a)=f(b)$ ise, en az bir $c\\in(a,b)$ için $f'(c)=0$ olur.",
    "(b) $f$, $(-1,4)$'te türevlenebilir olduğundan oradaki her kapalı alt aralıkta süreklidir. Rolle teoremini $[0,1]$, $[1,2]$ ve $[2,3]$ aralıklarına ayrı ayrı uygulayalım. Sırasıyla $c_1\\in(0,1)$, $c_2\\in(1,2)$, $c_3\\in(2,3)$ için $f'(c_i)=0$ olur.",
    "Açık aralıklar ayrık olduğundan $c_1<c_2<c_3$ birbirinden farklıdır. Yani $f'$'nin en az 3 sıfırı vardır ve 3'ten azı mümkün değildir.",
    "(c) $f(x)=x(x-1)(x-2)(x-3)$. $f'$ üçüncü dereceden bir polinomdur, dolayısıyla en fazla 3 kökü vardır. (b)'den en az 3 kökü olduğu bilindiği için tam 3 kökü vardır."
   ],
   "answer": "b) Mümkün değildir, $f'$'nin en az 3 sıfırı vardır. c) Örnek: $f(x)=x(x-1)(x-2)(x-3)$."
  },
  {
   "id": "MAT1-V2-S23",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 23,
   "title": "$2|x-1|-2x^2+3x$ fonksiyonunun $[-1,2]$'deki ekstremumları",
   "topic": "Kritik nokta (türevin olmadığı nokta), yerel ve mutlak ekstremum",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Columbia University · Calculus I (V1101, Sec. 3), 2008 Bahar Second Midterm, Soru 4",
    "url": "https://math.columbia.edu/~dejong/courses/V1101_003/second_midterm.pdf#page=4"
   },
   "prompt": "$[-1,2]$ aralığında $f(x)=2|x-1|-2x^2+3x$ olsun.\n\na) $f$'nin kritik noktalarını bulun.\nb) Yerel minimum ve maksimumları bulun.\nc) Mutlak minimum ve maksimumu bulun.\nd) Bu bilgilerle $f$'nin grafiğini çizin.",
   "steps": [
    "Mutlak değeri parçalayalım:\n$$ f(x)=\\begin{cases}2+x-2x^2, & x<1\\\\ -2x^2+5x-2, & x\\ge1\\end{cases} $$",
    "$x<1$ için $f'=1-4x=0\\Rightarrow x=\\tfrac14$. $x>1$ için $f'=-4x+5=0\\Rightarrow x=\\tfrac54$.",
    "$x=1$'de soldan türev $1-4=-3$, sağdan türev $-4+5=1$. Bunlar farklı olduğundan türev yoktur ve $x=1$ de kritik noktadır.",
    "Kritik noktalar: $x=\\tfrac14,\\ 1,\\ \\tfrac54$.",
    "İşaret: $f'$, $(-1,\\tfrac14)$'te $+$, $(\\tfrac14,1)$'de $-$, $(1,\\tfrac54)$'te $+$, $(\\tfrac54,2)$'de $-$. Buna göre $x=\\tfrac14$ yerel maksimum, $x=1$ yerel minimum, $x=\\tfrac54$ yerel maksimumdur.",
    "Değerler:\n$$ f(-1)=-1,\\quad f(\\tfrac14)=\\tfrac{17}{8},\\quad f(1)=1,\\quad f(\\tfrac54)=\\tfrac98,\\quad f(2)=0. $$",
    "Grafik: $-1$'den $17/8$'e çıkar, $(1,1)$'deki köşeye iner, $9/8$'e çıkar, $(2,0)$'a iner. İki parça da aşağı bükülü paraboldür."
   ],
   "answer": "Kritik noktalar $\\tfrac14,1,\\tfrac54$. Yerel maksimumlar $(\\tfrac14,\\tfrac{17}8)$ ve $(\\tfrac54,\\tfrac98)$, yerel minimum $(1,1)$. Mutlak maksimum $\\tfrac{17}{8}$ ($x=\\tfrac14$), mutlak minimum $-1$ ($x=-1$)."
  },
  {
   "id": "MAT1-V2-S24",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 24,
   "title": "$\\sqrt t+\\sqrt{1+t}-4$ fonksiyonunun tek sıfırı",
   "topic": "Kök sayısı (Ara Değer Teoremi + monotonluk)",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Okan Üniversitesi · MAT 113, 2019 Güz İkinci Arasınav, Soru 1(b)",
    "url": "https://users.okan.edu.tr/sezgin.sezer/Fall2019/Mat113f19/pastexams/113t2f19.pdf#page=1"
   },
   "prompt": "$g(t)=\\sqrt t+\\sqrt{1+t}-4$ fonksiyonunun $(0,\\infty)$ aralığında yalnızca bir sıfırı olduğunu gösterin.",
   "steps": [
    "**Varlık:** $g$, $[0,\\infty)$'da süreklidir. $g(0)=0+1-4=-3<0$ ve $g(9)=3+\\sqrt{10}-4>0$. Ara Değer Teoremi'ne göre $(0,9)$'da bir $c$ için $g(c)=0$ olur.",
    "**Teklik:** $t>0$ için\n$$ g'(t)=\\frac{1}{2\\sqrt t}+\\frac{1}{2\\sqrt{1+t}}>0. $$\nYani $g$ kesin artandır. İki farklı kökü olsaydı, Rolle teoremi aralarında $g'=0$ olan bir nokta verirdi. Bu çelişki olduğundan en fazla bir kök vardır.",
    "(Ek kontrol) Kök açıkça da bulunabilir: $\\sqrt{1+t}=4-\\sqrt t\\Rightarrow 1+t=16-8\\sqrt t+t\\Rightarrow\\sqrt t=\\tfrac{15}{8}$, yani $t=\\tfrac{225}{64}$."
   ],
   "answer": "$(0,\\infty)$'da tam bir sıfır vardır: $t=\\dfrac{225}{64}$."
  },
  {
   "id": "MAT1-V2-S25",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 25,
   "title": "$x\\sqrt{1-\\tfrac34x^2}$ fonksiyonunun $[0,1]$'deki maksimumu",
   "topic": "Kapalı aralıkta mutlak ekstremum",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UBC · MATH 100 (Sec. 105), 2010 Güz Midterm, Soru 2",
    "url": "https://personal.math.ubc.ca/~lior/teaching/1011/100_F10/100_MT2.soln.pdf#page=4"
   },
   "prompt": "$f(x)=x\\sqrt{1-\\tfrac34x^2}$ fonksiyonunun $[0,1]$ aralığındaki maksimum değerini bulun.",
   "steps": [
    "$[0,1]$'de $\\tfrac34x^2\\le\\tfrac34<1$ olduğundan kök içi pozitiftir. $f$ kapalı aralıkta sürekli, açık aralıkta türevlenebilir. Maksimum uç noktada ya da kritik noktada olur.",
    "Türev:\n$$ f'(x)=\\sqrt{1-\\tfrac34x^2}+x\\cdot\\frac{-\\tfrac32x}{2\\sqrt{1-\\tfrac34x^2}}=\\frac{1-\\tfrac32x^2}{\\sqrt{1-\\tfrac34x^2}}. $$",
    "$f'=0\\Rightarrow x^2=\\tfrac23\\Rightarrow x_0=\\sqrt{2/3}\\in(0,1)$.",
    "Değerler: $f(0)=0$, $f(1)=\\sqrt{1/4}=\\tfrac12$, $f(x_0)=\\sqrt{\\tfrac23}\\sqrt{1-\\tfrac12}=\\dfrac{1}{\\sqrt3}\\approx0{,}577$.",
    "$\\tfrac1{\\sqrt3}>\\tfrac12$ olduğundan maksimum kritik noktadadır."
   ],
   "answer": "Maksimum değer $\\dfrac{1}{\\sqrt3}$, $x=\\sqrt{2/3}$'te (kaynaktaki çözümle aynı)."
  },
  {
   "id": "MAT1-V2-S26",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 26,
   "title": "Ortalama Değer Teoremi ile |sin a − sin b| ≤ |a − b|",
   "topic": "Ortalama Değer Teoremi ile eşitsizlik ispatı",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "Waterloo tarzı MATH 137 (M. Girard ders sayfası), 2018 Güz Final, Soru 7",
    "url": "https://markwgirard.github.io/academic/teaching/math137_2020/137%20Final%20Exam%20F18.pdf#page=8"
   },
   "prompt": "Ortalama Değer Teoremi'ni kullanarak tüm $a,b\\in\\mathbb{R}$ için\n$$|\\sin(a)-\\sin(b)|\\le |a-b|$$\nolduğunu kanıtlayın.",
   "steps": [
    "$a=b$ ise iki taraf da $0$; eşitlik sağlanır. Genelliği bozmadan $a<b$ alalım (roller değişince mutlak değer aynı kalır).",
    "$f(x)=\\sin x$ her yerde sürekli ve türevlenebilir; dolayısıyla $[a,b]$ üzerinde ODT'nin şartları sağlanır. (Şart kontrolünü yazmayı unutma, puan buradan kırılır.)",
    "ODT: $\\exists\\, c\\in(a,b)$ için\n$$\\frac{\\sin b-\\sin a}{b-a}=\\cos c .$$",
    "Her $c$ için $|\\cos c|\\le 1$ olduğundan\n$$|\\sin b-\\sin a|=|\\cos c|\\,|b-a|\\le |b-a| .$$\n\n**Tuzak:** \"$\\sin$ fonksiyonunun türevi $\\cos$ ve $|\\cos|\\le1$\" demek tek başına yetmez; türev sınırı ile fonksiyon farkı arasındaki köprü ODT'dir. $c$'nin değerini bulmaya çalışmak da gereksizdir. Ayrıca $a=b$ durumunda bölme tanımsızdır, ayrı yazılmalıdır."
   ],
   "answer": "ODT'den $|\\sin b-\\sin a|=|\\cos c|\\,|b-a|\\le|b-a|$."
  },
  {
   "id": "MAT1-V2-S27",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 27,
   "title": "Limit değeri verilip $a,b$ bulma (0/0 ve L'Hôpital)",
   "topic": "L'Hôpital · parametre bulma",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "Waterloo tarzı MATH 137 (M. Girard ders sayfası), 2018 Güz Final, Soru 9",
    "url": "https://markwgirard.github.io/academic/teaching/math137_2020/137%20Final%20Exam%20F18.pdf#page=10"
   },
   "prompt": "Aşağıdaki eşitliği sağlayan tüm $a,b\\in\\mathbb{R}$ değerlerini bulun:\n$$\\lim_{x\\to 3}\\frac{ax^2+bx}{\\ln(x-2)}=3 .$$",
   "steps": [
    "$x\\to3$ için payda $\\ln(x-2)\\to\\ln 1=0$. Limit sonlu (3) olduğundan pay da $0$'a gitmek zorunda; aksi halde limit $\\pm\\infty$ olurdu:\n$$9a+3b=0\\ \\Rightarrow\\ b=-3a .$$",
    "Artık $0/0$ belirsizliği var, L'Hôpital uygulanır:\n$$\\lim_{x\\to3}\\frac{2ax+b}{\\frac{1}{x-2}}=\\lim_{x\\to3}(2ax+b)(x-2)=(6a+b)\\cdot 1 .$$",
    "Bu değer $3$ olmalı: $6a+b=3$. $b=-3a$ ile birleştirince $3a=3\\Rightarrow a=1,\\ b=-3$.",
    "Kontrol: $\\dfrac{x^2-3x}{\\ln(x-2)}$, $x\\to3$ için $0/0$; L'Hôpital: $(2x-3)(x-2)\\to 3$. ✓\n\n**Tuzak:** Doğrudan L'Hôpital uygulayıp $6a+b=3$ tek denklemiyle bırakmak; \"pay sıfıra gitmeli\" koşulunu (1. adım) atlamak eksik cevaptır. Çünkü $0/0$ olmadığında L'Hôpital kullanılamaz."
   ],
   "answer": "$a=1,\\ b=-3$.",
   "notes": [
    "Not: PDF'in metin çıkarımında kesir çizgisi okunamadı; ifade kesir olarak yorumlandı (parametre bulma sorusunun anlamlı tek okuması budur)."
   ]
  },
  {
   "id": "MAT1-V2-S28",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 28,
   "title": "İkinci simetrik fark limiti ($f''(a)$)",
   "topic": "L'Hôpital'in tekrarlı ve akıllı kullanımı",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "Waterloo tarzı MATH 137 (M. Girard ders sayfası), 2018 Güz Final, Soru 10",
    "url": "https://markwgirard.github.io/academic/teaching/math137_2020/137%20Final%20Exam%20F18.pdf#page=10"
   },
   "prompt": "$f$, $\\mathbb{R}$ üzerinde her mertebeden türeve sahip bir fonksiyon olsun. $a\\in\\mathbb{R}$ için aşağıdaki limiti bulun:\n$$\\lim_{h\\to0}\\frac{f(a+h)-2f(a)+f(a-h)}{h^2}.$$",
   "steps": [
    "$h\\to0$ için pay $f(a)-2f(a)+f(a)=0$, payda $0$: $0/0$. Değişken $h$; $a$ sabit. L'Hôpital ($h$'ye göre türev, zincir kuralı $f(a-h)$ için $-f'(a-h)$ verir):\n$$\\lim_{h\\to0}\\frac{f'(a+h)-f'(a-h)}{2h}.$$",
    "Yine $f'(a)-f'(a)=0$ ve $2h\\to0$: $0/0$. Bir kez daha L'Hôpital:\n$$\\lim_{h\\to0}\\frac{f''(a+h)+f''(a-h)}{2}=\\frac{f''(a)+f''(a)}{2}=f''(a).$$",
    "Son adımda $f''$'nin $a$'da sürekli olması gerekir; her mertebeden türev varsa $f''$ türevlenebilir, dolayısıyla sürekli olduğundan geçerlidir.\n\n**Tuzak:** $f(a-h)$'nin $h$'ye göre türevinin $-f'(a-h)$ olduğunu unutup işareti yanlış yazmak; payda $2h$'nin ikinci kez türevinde $2$ gelir ve paydadaki $2$ ile toplamda $\\tfrac12$ çarpanı kalır. Ayrıca ikinci L'Hôpital'in sonucunun $f''(a)$ olması $f''$'nin sürekliliğine dayanır."
   ],
   "answer": "$f''(a)$."
  },
  {
   "id": "MAT1-V2-S29",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 29,
   "title": "Türevi hiç sıfır olmayan fonksiyon en fazla bir köke sahiptir",
   "topic": "Rolle ile kök sayısı",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "Waterloo tarzı MATH 137 (M. Girard ders sayfası), 2019 Güz Practice Final, Soru 8",
    "url": "https://markwgirard.github.io/academic/teaching/math137_2020/F19%20Practice%20Final.pdf#page=4"
   },
   "prompt": "$f$ türevlenebilir ve kritik noktası olmayan bir fonksiyon ise (yani hiçbir $x$ için $f'(x)=0$ değil) $f$'nin en fazla bir reel kökü olabileceğini kanıtlayın.",
   "steps": [
    "Çelişki ile: $f$'nin iki farklı kökü olsun, $f(x_1)=f(x_2)=0$ ve $x_1<x_2$.",
    "$f$ türevlenebilir olduğundan $\\mathbb{R}$'de sürekli; yani $[x_1,x_2]$'de sürekli ve $(x_1,x_2)$'de türevlenebilir. $f(x_1)=f(x_2)$ olduğundan Rolle şartları tamam.",
    "Rolle: $\\exists\\, c\\in(x_1,x_2)$ için $f'(c)=0$. Bu, \"kritik nokta yok\" varsayımıyla çelişir.",
    "Dolayısıyla iki farklı kök olamaz; en fazla bir kök vardır.\n\n**Tuzak:** \"Kök sayısı bir\" demiyoruz, \"en fazla bir\" diyoruz (kök hiç olmayabilir, örn. $e^x$). Varlık için ayrıca Ara Değer Teoremi gerekir. Ayrıca Rolle'ü kullanmadan önce sürekliliği/türevlenebilirliği açıkça yazın."
   ],
   "answer": "İki kök varsa Rolle bir kritik nokta verir; çelişki. Kök sayısı $\\le 1$."
  },
  {
   "id": "MAT1-V2-S30",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 30,
   "title": "Türev sınırı verilince fonksiyon değeri tahmini (kesin eşitsizlik)",
   "topic": "Ortalama Değer Teoremi ile eşitsizlik ispatı",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Toronto (UofT) · MAT157Y, 2018 Aralık Term Test 2, Soru 3",
    "url": "https://www.math.utoronto.ca/karshon/courses/mat157/test2.2018-19.pdf#page=1"
   },
   "prompt": "$f:\\mathbb{R}\\to\\mathbb{R}$ türevlenebilir bir fonksiyon olsun. $f(0)=0$ ve her $x$ için $|f'(x)|<\\tfrac12$ olsun. $f(10)<5$ olduğunu kanıtlayın.",
   "steps": [
    "$f$ her yerde türevlenebilir, dolayısıyla $[0,10]$'da sürekli ve $(0,10)$'da türevlenebilir. ODT uygulanabilir.",
    "ODT: $\\exists\\, c\\in(0,10)$ için\n$$f(10)-f(0)=f'(c)\\,(10-0)\\ \\Rightarrow\\ f(10)=10\\,f'(c).$$",
    "$|f'(c)|<\\tfrac12$ olduğundan $f'(c)<\\tfrac12$ ve\n$$f(10)=10f'(c)<10\\cdot\\tfrac12=5 .$$\n\n**Tuzak:** Eşitsizlik KESİN ($<$) olduğu için sonuç da kesindir; \"$\\le 5$\" yazmak soruyu yarım bırakır. Kesinliğin kaynağı, ODT'nin tek bir $c$ noktasında kullanılması ve orada $|f'(c)|<\\tfrac12$ olmasıdır. Ayrıca bu noktada $f'$'nin sürekliliği gerekmez."
   ],
   "answer": "$f(10)=10f'(c)<5$."
  },
  {
   "id": "MAT1-V2-S31",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 31,
   "title": "Türev sürekli iken Lipschitz (sabiti $M$ kurarak) kanıtı",
   "topic": "Ortalama Değer Teoremi ile eşitsizlik ispatı",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Toronto (UofT) · MAT137Y, Test 2 Part B (dönem belirtilmemiş), Soru 2",
    "url": "https://www.math.utoronto.ca/alfonso/137/tests/Test2-PartB-Sol.pdf#page=1"
   },
   "prompt": "$f:\\mathbb{R}\\to\\mathbb{R}$ türevlenebilir ve $f'$ sürekli olsun. $a<b$ verilsin. Şunu kanıtlayın: öyle bir $M\\in\\mathbb{R}$ vardır ki\n$$\\forall\\, x,y\\in[a,b]:\\quad |f(x)-f(y)|\\le M\\,|x-y| .$$\n(İpucu: önce kaba çalışma yapın; ODT ve Ekstremum Değer Teoremi'ni kullanın.)",
   "steps": [
    "**$M$'yi kur:** $f'$ sürekli ise $|f'|$ de süreklidir (iki sürekli fonksiyonun bileşkesi). Ekstremum Değer Teoremi'ne göre $|f'|$, $[a,b]$ üzerinde bir maksimuma ulaşır; bu değere $M$ diyelim. Demek ki her $t\\in[a,b]$ için $|f'(t)|\\le M$. ($M$ yalnızca $f,a,b$'ye bağlıdır.)",
    "**$M$ işe yarar:** $x,y\\in[a,b]$ keyfi olsun. $x=y$ ise iki taraf $0$. $x\\neq y$ ise genelliği bozmadan $x<y$ alalım.",
    "$f$ türevlenebilir $\\Rightarrow$ $[x,y]$'de sürekli ve $(x,y)$'de türevlenebilir: ODT şartları tamam. ODT: $\\exists\\, c\\in(x,y)\\subset[a,b]$ için $f(y)-f(x)=f'(c)(y-x)$.",
    "$c\\in[a,b]$ olduğundan $|f'(c)|\\le M$ ve\n$$|f(y)-f(x)|=|f'(c)|\\,|y-x|\\le M|x-y| .$$\n\n**Tuzak:** İspata $M$'yi kurarak başlamalısınız ve $M$ yalnızca $f,a,b$'ye bağlı olmalıdır. $c$ veya $x,y$'ye bağlı bir $M$ seçmek ispatı anlamsızlaştırır (ODT'deki $c$, $x,y$'ye bağlıdır). Ayrıca $M=\\max f'$ yazmak yanlıştır; $f'$ negatif olabilir, $|f'|$'nin maksimumu alınmalıdır."
   ],
   "answer": "$M=\\max_{[a,b]}|f'|$ alınır; ODT ile $|f(x)-f(y)|\\le M|x-y|$."
  },
  {
   "id": "MAT1-V2-S32",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 32,
   "title": "ODT ile $\\ln(1+t)$ için iki yönlü sınır ve çıkarım",
   "topic": "Ortalama Değer Teoremi ile eşitsizlik ispatı (ln(1+x) < x)",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Sınav arşivi (sınıf içi test, çözüm anahtarlı)",
   "source": {
    "label": "Imperial College London · M1M1 (2014 sonbahar), Soru 1",
    "url": "https://www.ma.ic.ac.uk/~ajm8/M1M1/20148A.pdf"
   },
   "prompt": "(a) $[0,t]$ aralığında $\\ln(1+x)$ fonksiyonuna Ortalama Değer Teoremi uygulayarak $t>0$ için\n$$t>\\ln(1+t)>\\frac{t}{1+t}$$\nolduğunu gösterin.\n(b) $[-t,0]$ aralığında benzer bir sonuç elde edin ($0<t<1$) ve ikisini birleştirerek\n$$\\frac{2t-t^2}{1-t}>\\ln\\!\\left(\\frac{1+t}{1-t}\\right)>\\frac{2t+t^2}{1+t}$$\nolduğunu gösterin.",
   "steps": [
    "**(a)** $f(x)=\\ln(1+x)$, $[0,t]$'de sürekli, $(0,t)$'de türevlenebilir. ODT: $\\exists\\,\\xi\\in(0,t)$,\n$$\\frac{\\ln(1+t)-\\ln1}{t-0}=\\frac{1}{1+\\xi}.$$",
    "$0<\\xi<t$ iken $1+\\xi\\in(1,1+t)$, yani $\\dfrac1{1+t}<\\dfrac1{1+\\xi}<1$. Dolayısıyla $\\dfrac1{1+t}<\\dfrac{\\ln(1+t)}{t}<1$. $t>0$ ile çarpınca (yön değişmez):\n$$\\frac{t}{1+t}<\\ln(1+t)<t.$$",
    "**(b)** $[-t,0]$ üzerinde ODT: $\\exists\\,\\eta\\in(-t,0)$,\n$$\\frac{\\ln1-\\ln(1-t)}{0-(-t)}=\\frac{-\\ln(1-t)}{t}=\\frac1{1+\\eta}.$$\n$-t<\\eta<0$ iken $1+\\eta\\in(1-t,1)$, yani $1<\\dfrac1{1+\\eta}<\\dfrac1{1-t}$ (bunun için $t<1$ gerekir; $1+\\eta>0$ olsun diye). Böylece\n$$t<-\\ln(1-t)<\\frac{t}{1-t}.$$",
    "**Toplama:** $\\ln\\dfrac{1+t}{1-t}=\\ln(1+t)-\\ln(1-t)$. Alt sınırları ve üst sınırları ayrı ayrı toplayın:\n$$\\frac{t}{1+t}+t=\\frac{2t+t^2}{1+t}<\\ln\\frac{1+t}{1-t}<t+\\frac{t}{1-t}=\\frac{t(1-t)+t}{1-t}=\\frac{2t-t^2}{1-t}.$$\nBu, sorudaki eşitsizliğin tam kendisidir.\n\n**Tuzak:** İki ODT'de $\\xi$ ve $\\eta$ farklı noktalardır; aynı harfi kullanmak puan kaybettirir. Ayrıca (b)'de $\\ln(1-t)$ negatiftir; işaret yönüne dikkat edin ($-\\ln(1-t)$ üzerinden çalışın). Son toplamada aynı yönlü eşitsizlikler toplanır."
   ],
   "answer": "$\\dfrac{2t+t^2}{1+t}<\\ln\\dfrac{1+t}{1-t}<\\dfrac{2t-t^2}{1-t}$ ($0<t<1$).",
   "notes": [
    "Not: Kaynağın metin çıkarımında kesir çizgileri kaybolmuştu; eşitsizlik, kaynağın cevap anahtarındaki ara adımlarla ($t+\\frac{t}{1-t}$ ve $t+\\frac{t}{1+t}$) tutarlı biçimde kesir olarak yazıldı."
   ]
  },
  {
   "id": "MAT1-V2-S33",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 33,
   "title": "ODT ve türev uç değerleriyle $\\dfrac{20}{9}\\le\\sqrt5\\le\\dfrac94$",
   "topic": "Ortalama Değer Teoremi ile eşitsizlik ispatı",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 1A (Prof. Paulin), Midterm 2 Practice 3, Soru 4",
    "url": "https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice3%29sol.pdf#page=5"
   },
   "prompt": "$f(x)=\\sqrt{x}$ olsun. $f'(x)$ türevinin $[4,5]$ aralığındaki mutlak ekstremum değerleri nelerdir? Bu bilgiyi Ortalama Değer Teoremi ile birlikte kullanarak\n$$\\frac{20}{9}\\le\\sqrt5\\le\\frac94$$\nolduğunu kanıtlayın.",
   "steps": [
    "$f'(x)=\\dfrac1{2\\sqrt x}$. $f'$ azalan olduğundan $[4,5]$'te mutlak maksimum $f'(4)=\\dfrac14$, mutlak minimum $f'(5)=\\dfrac1{2\\sqrt5}$.",
    "$f$, $[4,5]$'te sürekli, $(4,5)$'te türevlenebilir. ODT: $\\exists\\,c\\in(4,5)$,\n$$\\sqrt5-\\sqrt4=f'(c)\\cdot(5-4)\\ \\Rightarrow\\ \\sqrt5-2=\\frac1{2\\sqrt c}.$$",
    "$f'$ azalan: $\\dfrac1{2\\sqrt5}<f'(c)<\\dfrac14$, yani\n$$\\frac1{2\\sqrt5}<\\sqrt5-2<\\frac14 .$$",
    "**Üst sınır:** Sağ eşitsizlikten $\\sqrt5<2+\\tfrac14=\\tfrac94$.",
    "**Alt sınır:** Sol tarafta hâlâ $\\sqrt5$ var. Üst sınırı kullan: $\\sqrt5<\\tfrac94\\Rightarrow 2\\sqrt5<\\tfrac92\\Rightarrow \\dfrac1{2\\sqrt5}>\\dfrac29$. O halde\n$$\\sqrt5-2>\\frac1{2\\sqrt5}>\\frac29\\ \\Rightarrow\\ \\sqrt5>2+\\frac29=\\frac{20}9 .$$\n\n**Tuzak:** Alt sınırda $\\dfrac1{2\\sqrt5}$ içinde yine $\\sqrt5$ vardır; hesap makinesi yok, bu yüzden önce üst sınır $\\tfrac94$ kanıtlanmalı. Sonra $\\sqrt5<\\tfrac94$ ile payda $2\\sqrt5<\\tfrac92$ olur ve payda küçüldüğü için $\\dfrac1{2\\sqrt5}>\\dfrac29$ çıkar (yön değişimi burada). Sırayı ters kurarsanız döngüsel (çemberel) akıl yürütmüş olursunuz."
   ],
   "answer": "$\\max f'=\\tfrac14,\\ \\min f'=\\tfrac1{2\\sqrt5}$ ve $\\tfrac{20}{9}<\\sqrt5<\\tfrac94$."
  },
  {
   "id": "MAT1-V2-S34",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 34,
   "title": "$f'(x)-1=0$ denkleminin kökü: iki ODT + Ara Değer Teoremi",
   "topic": "ODT sonuçları, f(a), f(b) değerleriyle türev için varlık ispatı",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "McGill · MATH 201-NYA-05 (Calculus I), 20 Mayıs 2015 Final, Soru 15",
    "url": "https://www.math.mcgill.ca/rags/jacarc/exam15/201-NYA-05-may2015.pdf#page=4"
   },
   "prompt": "$f'$ tüm $\\mathbb{R}$ üzerinde sürekli olsun ve $f(-1)=7$, $f(3)=1$, $f(9)=9$ olsun. $f'(x)-1=0$ denkleminin en az bir reel çözümü olduğunu gösterin.",
   "steps": [
    "$f'$ sürekli ise $f$ türevlenebilirdir; ODT her kapalı aralıkta uygulanır.",
    "$[-1,3]$ üzerinde: $\\exists\\,c_1\\in(-1,3)$,\n$$f'(c_1)=\\frac{f(3)-f(-1)}{3-(-1)}=\\frac{1-7}{4}=-\\frac32 .$$",
    "$[3,9]$ üzerinde: $\\exists\\,c_2\\in(3,9)$,\n$$f'(c_2)=\\frac{f(9)-f(3)}{9-3}=\\frac{9-1}{6}=\\frac43 .$$",
    "$c_1<3<c_2$ ve $f'$ sürekli. $f'(c_1)=-\\tfrac32<1<\\tfrac43=f'(c_2)$ olduğundan, Ara Değer Teoremi'ni $f'$'ye $[c_1,c_2]$'de uygulayınca $\\exists\\,c\\in(c_1,c_2)$ için $f'(c)=1$ olur.\n\n**Tuzak:** ODT'yi tek aralıkta uygulamaya çalışmak ($[-1,9]$'da ortalama eğim $\\tfrac{9-7}{10}=\\tfrac15\\neq1$) işe yaramaz; aralığı $x=3$'ten ikiye bölmek hilesidir. ADT'yi $f$'ye değil, türev $f'$'ye uyguluyorsunuz; bu yüzden $f'$'nin sürekliliği (soruda verilmiş) kritik."
   ],
   "answer": "$f'(c_1)=-\\tfrac32,\\ f'(c_2)=\\tfrac43$; ADT ile $f'(c)=1$ olan $c\\in(c_1,c_2)$ vardır."
  },
  {
   "id": "MAT1-V2-S35",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 35,
   "title": "$\\dfrac1{x-1}-\\dfrac1{\\ln x}$, $x\\to1^+$ ($\\infty-\\infty$)",
   "topic": "L'Hôpital · ∞−∞ belirsizliği",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "Waterloo tarzı MATH 137 (M. Girard ders sayfası), 2018 Güz Final, Soru 8(b)",
    "url": "https://markwgirard.github.io/academic/teaching/math137_2020/137%20Final%20Exam%20F18.pdf#page=9"
   },
   "prompt": "Limiti hesaplayın:\n$$\\lim_{x\\to1^+}\\left(\\frac1{x-1}-\\frac1{\\ln x}\\right).$$",
   "steps": [
    "$x\\to1^+$ için $\\dfrac1{x-1}\\to+\\infty$, $\\dfrac1{\\ln x}\\to+\\infty$: $\\infty-\\infty$. Ortak payda ile $0/0$'a çeviririz:\n$$\\frac{\\ln x-(x-1)}{(x-1)\\ln x}.$$",
    "L'Hôpital: pay türevi $\\dfrac1x-1=\\dfrac{1-x}{x}$; payda türevi $\\ln x+\\dfrac{x-1}{x}$. Oran:\n$$\\frac{1-x}{x\\ln x+x-1}.$$",
    "Yine $0/0$. Bir daha L'Hôpital: pay türevi $-1$; payda türevi $\\ln x+1+1=\\ln x+2$. Limit\n$$\\frac{-1}{0+2}=-\\frac12 .$$\n\n**Tuzak:** $\\infty-\\infty$ doğrudan \"0\" veya \"belirsiz\" diye bırakılamaz; önce tek kesre çevirmek gerekir. İkinci L'Hôpital öncesi $0/0$ olduğunu kontrol edin."
   ],
   "answer": "$-\\dfrac12$."
  },
  {
   "id": "MAT1-V2-S36",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 36,
   "title": "$f'=g'\\Rightarrow f=g+k$ ve uygulaması",
   "topic": "ODT sonuçları (f′=g′ ⇒ fark sabit)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "Waterloo tarzı MATH 137 (M. Girard ders sayfası), 2019 Güz Practice Final, Soru 11",
    "url": "https://markwgirard.github.io/academic/teaching/math137_2020/F19%20Practice%20Final.pdf#page=5"
   },
   "prompt": "(a) $I$ açık bir aralıkta $f'(x)=g'(x)$ ise $I$ üzerinde $f(x)=g(x)+k$ olacak şekilde bir $k\\in\\mathbb{R}$ bulunduğunu kanıtlayın.\n(b) (a)'yı kullanarak, $I$ üzerinde $f'(x)-g'(x)=2x$ ise $f(x)=g(x)+x^2+k$ ($k\\in\\mathbb{R}$) olduğunu kanıtlayın.",
   "steps": [
    "**(a)** $h=f-g$ diyelim ($f,g$ türevlenebilir varsayılır). $h'(x)=0$ her $x\\in I$. $I$'dan bir $x_0$ sabitleyelim ve keyfi $x\\in I$ alalım ($x\\ne x_0$).",
    "$h$, $x_0$ ile $x$ arasındaki kapalı aralıkta sürekli, açığında türevlenebilir. ODT: $\\exists\\,c$ bu iki nokta arasında,\n$$h(x)-h(x_0)=h'(c)(x-x_0)=0 .$$",
    "Demek ki $h(x)=h(x_0)=:k$ her $x\\in I$ için; yani $f(x)=g(x)+k$.",
    "**(b)** $u(x)=g(x)+x^2$ tanımlayalım. $u'(x)=g'(x)+2x=f'(x)$ (koşuldan). Yani $f'=u'$ ve (a) gereği $f=u+k=g+x^2+k$.\n\n**Tuzak:** \"Aralık\" şartı önemlidir: $I$ bağlantılı değilse (örn. $\\mathbb{R}\\setminus\\{0\\}$) fark parçalarda farklı sabitler alabilir ($\\mathrm{sgn}$-türü örnekler). ODT'yi iki nokta arasında uyguladığınız için aralığın bütünüyle $I$ içinde kalması gerekir."
   ],
   "answer": "(a) $f-g$ sabit (ODT ile). (b) $(f-g-x^2)'=0\\Rightarrow f=g+x^2+k$."
  },
  {
   "id": "MAT1-V2-S37",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 37,
   "title": "$p$ ikinci derece: iki limit koşulundan katsayıları bulma",
   "topic": "L'Hôpital · parametre bulma",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "McGill · MATH 201-NYA-05 (Calculus I), 2014 Aralık Final, Soru 18",
    "url": "https://www.math.mcgill.ca/rags/jacarc/exam14/201-NYA-05-dec2014.pdf#page=2"
   },
   "prompt": "$p(x)=ax^2+bx+c$ ikinci derece polinomu hem\n$$\\lim_{x\\to\\infty}\\frac{p(x)}{x^2-x-6}=2\\qquad\\text{hem de}\\qquad\\lim_{x\\to3}\\frac{p(x)}{x^2-x-6}=1$$\nkoşullarını sağlıyor. $p(x)$'i bulun.",
   "steps": [
    "$x\\to\\infty$: aynı derece olduğundan limit baş katsayıların oranıdır: $\\dfrac a1=2\\Rightarrow a=2$.",
    "$x\\to3$: payda $x^2-x-6=(x-3)(x+2)\\to0$. Limit sonlu olduğundan pay da $0$ olmalı: $p(3)=0\\Rightarrow 18+3b+c=0$.",
    "$0/0$ oldu; L'Hôpital: $\\dfrac{p'(x)}{2x-1}\\to\\dfrac{p'(3)}{5}=1\\Rightarrow p'(3)=5$. $p'(x)=4x+b$ olduğundan $12+b=5\\Rightarrow b=-7$.",
    "$18-21+c=0\\Rightarrow c=3$. Böylece $p(x)=2x^2-7x+3$.",
    "Kontrol: $p(x)=(2x-1)(x-3)$ ve $\\dfrac{(2x-1)(x-3)}{(x-3)(x+2)}=\\dfrac{2x-1}{x+2}\\to\\dfrac55=1$ ✓.\n\n**Tuzak:** $x\\to3$ koşulunda yalnızca L'Hôpital'e koşmak; önce \"pay sıfır olmalı\" ($p(3)=0$) şartını yazmazsanız denklem sayısı eksik kalır."
   ],
   "answer": "$p(x)=2x^2-7x+3$."
  },
  {
   "id": "MAT1-V2-S38",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 38,
   "title": "Doğrunun grafiği kestiği noktadan $f''$'nün sıfırlandığını Rolle ile göstermek",
   "topic": "Rolle teoremi, $f''$'nün kökü (ispat)",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final/vize (honors)",
   "source": {
    "label": "University of Toronto · Math 157 (Analysis I), 2001 Güz Exam 2, Soru 4",
    "url": "https://www.math.utoronto.ca/drorbn/classes/0203/157AnalysisI/TermExam2/LastYear.pdf#page=5"
   },
   "prompt": "$f$, $a\\le x\\le b$ aralığında sürekli olsun ve $a<x<b$ aralığının her noktasında ikinci türevi var olsun. $(a,f(a))$ ve $(b,f(b))$ noktalarını birleştiren doğru, $f$'nin grafiğini $a<c<b$ olacak şekilde en az bir $(c,f(c))$ noktasında kessin. $a<t<b$ olacak şekilde en az bir $t$ için $f''(t)=0$ olduğunu kanıtlayın.",
   "steps": [
    "Kirişin denklemi $L(x)=f(a)+\\dfrac{f(b)-f(a)}{b-a}(x-a)$ olsun. $h(x)=f(x)-L(x)$ tanımla. Neden? $L$ doğrusal olduğu için $h''=f''$ olur ve \"doğru grafiği kesiyor\" bilgisi $h(c)=0$ demektir.",
    "$h(a)=h(b)=0$ (kiriş uç noktalardan geçer) ve $h(c)=0$ ($c\\in(a,b)$ kesişme noktası). Demek ki $h$, $a<c<b$ noktalarında üç kez sıfır.",
    "$h$, $[a,b]$'de sürekli; $(a,b)$'de $h''$ var olduğundan $h'$ de var ve $h'$ türevlenebilir (dolayısıyla sürekli). Rolle'yi $[a,c]$ üzerinde uygula: $\\exists\\,t_1\\in(a,c)$, $h'(t_1)=0$. Rolle'yi $[c,b]$ üzerinde uygula: $\\exists\\,t_2\\in(c,b)$, $h'(t_2)=0$.",
    "$t_1<c<t_2$ ve $h'(t_1)=h'(t_2)=0$. Rolle'yi bu kez $h'$ fonksiyonuna $[t_1,t_2]$ üzerinde uygula ($h'$ burada sürekli ve $(t_1,t_2)$'de türevlenebilir): $\\exists\\,t\\in(t_1,t_2)\\subset(a,b)$ için $(h')'(t)=h''(t)=0$.",
    "$h''=f''$ olduğundan $f''(t)=0$. $\\blacksquare$\n\n**Tuzak:** $c$'nin $a$ ya da $b$ olmasına izin verilmez; kesişme noktası kesinlikle iç noktadır, yoksa üç ayrı sıfır elde edemezsiniz. Ayrıca Rolle'yi $h'$ için kullanmadan önce $h'$'nün sürekli olduğunu söylemeyi unutmayın (varlığı $h''$'nün olmasından gelir)."
   ],
   "answer": "Rolle iki kez (önce $h$, sonra $h'$) uygulanır; $t\\in(a,b)$ vardır ve $f''(t)=0$."
  },
  {
   "id": "MAT1-V2-S39",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 39,
   "title": "Polinom Oranında İki Adımlı L'Hôpital Belirsizliği",
   "topic": "L'Hôpital belirsizlikleri (0/0)",
   "difficulty": "Kolay",
   "origin": "Türkiye",
   "kind": "Çıkmış bütünleme",
   "source": {
    "label": "İstanbul Okan Üniv. · MAT 113, 2018 Bütünleme, Soru 1(b)",
    "url": "https://users.okan.edu.tr/sezgin.sezer/Fall2018/Mat113/pastexams/113buts18.pdf#page=1"
   },
   "prompt": "Mevcutsa, L'Hôpital kuralı kullanarak $\\lim_{x\\to 1} \\frac{7x^3 - 17x^2 + 13x - 3}{3x^3 - 7x^2 + 5x - 1}$ limitini bulunuz.",
   "steps": [
    "$x = 1$ yerine konulduğunda pay $7(1)^3 - 17(1)^2 + 13(1) - 3 = 0$ ve payda $3(1)^3 - 7(1)^2 + 5(1) - 1 = 0$ olduğundan $\\frac{0}{0}$ belirsizliği vardır; pay ve payda polinom olduğu için her yerde türevlenebilirdir.",
    "İlk kez L'Hôpital kuralı uygulanırsa:\n$$\\lim_{x\\to 1} \\frac{21x^2 - 34x + 13}{9x^2 - 14x + 5}$$\nelde edilir. $x = 1$ için pay $21 - 34 + 13 = 0$ ve payda $9 - 14 + 5 = 0$ olduğundan yeniden $\\frac{0}{0}$ belirsizliği oluşur.",
    "İkinci kez L'Hôpital kuralı uygulanırsa:\n$$\\lim_{x\\to 1} \\frac{42x - 34}{18x - 14} = \\frac{42(1) - 34}{18(1) - 14} = \\frac{8}{4} = 2$$\nbulunur. Kaynaktaki cevapla aynı."
   ],
   "answer": "$2$"
  },
  {
   "id": "MAT1-V2-S40",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 40,
   "title": "Trigonometrik Paylı $0/0$ Belirsizliği",
   "topic": "L'Hôpital belirsizlikleri (0/0)",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "University of Georgia · MATH 2250, 2019 Bahar Final, Soru 1(c)",
    "url": "https://math.uga.edu/sites/default/files/inline-files/final_S19_solutions.pdf#page=2"
   },
   "prompt": "Aşağıdaki limiti hesaplayınız; her adımda düşüncenizi kısaca açıklayınız. L'Hôpital kuralı uygularsanız nerede ve neden uygulayabildiğinizi belirtiniz:\n$$\\lim_{x\\to \\pi/2} \\frac{\\cos(x)}{x - \\frac{\\pi}{2}}$$",
   "steps": [
    "$x \\to \\pi/2$ iken $\\cos(\\pi/2) = 0$ ve $\\frac{\\pi}{2} - \\frac{\\pi}{2} = 0$ olduğundan $\\frac{0}{0}$ belirsizliği vardır.",
    "Pay ve payda $x = \\pi/2$ civarında türevlenebilir ve paydanın türevi $1 \\ne 0$ olduğundan L'Hôpital kuralı uygulanabilir:\n$$\\lim_{x\\to \\pi/2} \\frac{\\cos(x)}{x - \\frac{\\pi}{2}} = \\lim_{x\\to \\pi/2} \\frac{-\\sin(x)}{1} = -\\sin\\!\\left(\\frac{\\pi}{2}\\right) = -1.$$",
    "Limit değeri $-1$ olarak bulunur. Kaynaktaki cevapla aynı."
   ],
   "answer": "$-1$"
  },
  {
   "id": "MAT1-V2-S41",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 41,
   "title": "Tanjant Paydalı $0/0$ Belirsizliği",
   "topic": "L'Hôpital belirsizlikleri (0/0)",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 2(b)",
    "url": "https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=1"
   },
   "prompt": "Aşağıdaki limiti hesaplayınız (uygun olan yerlerde $\\infty$, $-\\infty$ veya \"mevcut değil\" ifadelerini kullanınız):\n$$\\lim_{\\theta\\to 0} \\frac{\\theta^2 - \\theta}{\\tan(4\\theta)}$$",
   "steps": [
    "$\\theta \\to 0$ iken $\\theta^2 - \\theta \\to 0$ ve $\\tan(0) = 0$ olduğundan $\\frac{0}{0}$ belirsizliği vardır; pay ve payda $\\theta = 0$ civarında türevlenebilirdir.",
    "L'Hôpital kuralı uygulandığında payın türevi $2\\theta - 1$, paydanın türevi $4\\sec^2(4\\theta)$ olur:\n$$\\lim_{\\theta\\to 0} \\frac{\\theta^2 - \\theta}{\\tan(4\\theta)} = \\lim_{\\theta\\to 0} \\frac{2\\theta - 1}{4\\sec^2(4\\theta)}.$$",
    "$\\theta = 0$ yerine konulduğunda $\\frac{2(0) - 1}{4\\sec^2(0)} = \\frac{-1}{4\\cdot 1^2} = -\\frac{1}{4}$ bulunur. Kaynaktaki cevapla aynı."
   ],
   "answer": "$-\\frac{1}{4}$"
  },
  {
   "id": "MAT1-V2-S42",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 42,
   "title": "Sonsuzda $\\infty/\\infty$ Belirsizliği",
   "topic": "L'Hôpital belirsizlikleri ($\\infty/\\infty$)",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "University of Georgia · MATH 2250, 2019 Bahar Final, Soru 1(d)",
    "url": "https://math.uga.edu/sites/default/files/inline-files/final_S19_solutions.pdf#page=2"
   },
   "prompt": "Aşağıdaki limiti hesaplayınız; düşüncenizi kısaca açıklayınız. L'Hôpital kuralı uygularsanız nerede ve neden uygulayabildiğinizi belirtiniz. Sonuç $\\infty$, $-\\infty$ veya \"mevcut değil\" ise cevabınızı kısaca açıklayınız:\n$$\\lim_{x\\to \\infty} \\frac{3x^2(x - 1)}{x^2 - 2}$$",
   "steps": [
    "$x \\to \\infty$ iken $3x^2(x-1) = 3x^3 - 3x^2 \\to \\infty$ ve $x^2 - 2 \\to \\infty$ olduğundan $\\frac{\\infty}{\\infty}$ belirsizliği vardır. Pay ve payda polinomdur.",
    "İlk kez L'Hôpital kuralı uygulanırsa:\n$$\\lim_{x\\to \\infty} \\frac{9x^2 - 6x}{2x}$$\nelde edilir; $9x^2 - 6x = x(9x - 6) \\to \\infty$ ve $2x \\to \\infty$ olduğundan yeniden $\\frac{\\infty}{\\infty}$ belirsizliği vardır.",
    "İkinci kez L'Hôpital kuralı uygulanırsa:\n$$\\lim_{x\\to \\infty} \\frac{18x - 6}{2} = \\lim_{x\\to \\infty} (9x - 3) = \\infty$$\nbulunur (pay ve payda $x^2$'ye bölünerek de $\\lim_{x\\to\\infty}\\frac{3(x-1)}{1-2/x^2}=\\infty$ görülür). Kaynaktaki cevapla aynı."
   ],
   "answer": "$\\infty$"
  },
  {
   "id": "MAT1-V2-S43",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 43,
   "title": "Köklü İfadelerde $\\infty - \\infty$ Belirsizliği",
   "topic": "L'Hôpital belirsizlikleri ($\\infty - \\infty$)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 2(c)",
    "url": "https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=1"
   },
   "prompt": "Aşağıdaki limiti hesaplayınız (uygun olan yerlerde $\\infty$, $-\\infty$ veya \"mevcut değil\" ifadelerini kullanınız):\n$$\\lim_{x\\to \\infty} \\left(\\sqrt{x^2 + 5x} - \\sqrt{x^2 + 2x}\\right)$$",
   "steps": [
    "$x \\to \\infty$ iken her iki karekök de $\\infty$'a gittiğinden $\\infty - \\infty$ belirsizliği oluşur. $t = \\frac{1}{x}$ dönüşümü yapılırsa $x \\to \\infty$ iken $t \\to 0^+$ olur:\n$$\\sqrt{\\frac{1}{t^2} + \\frac{5}{t}} - \\sqrt{\\frac{1}{t^2} + \\frac{2}{t}} = \\frac{\\sqrt{1 + 5t} - \\sqrt{1 + 2t}}{t}.$$",
    "$t \\to 0^+$ iken pay $1 - 1 = 0$ ve payda $0$ olduğundan $\\frac{0}{0}$ belirsizliği elde edilir. L'Hôpital kuralı uygulanırsa:\n$$\\lim_{t\\to 0^+} \\frac{\\frac{5}{2\\sqrt{1+5t}} - \\frac{2}{2\\sqrt{1+2t}}}{1} = \\frac{5}{2} - \\frac{2}{2} = \\frac{3}{2}.$$",
    "Aynı sonuç eşlenikle çarpma yoluyla $\\lim_{x\\to\\infty}\\frac{3x}{\\sqrt{x^2+5x}+\\sqrt{x^2+2x}} = \\frac{3}{1+1} = \\frac{3}{2}$ şeklinde de doğrulanır. Kaynaktaki cevapla aynı."
   ],
   "answer": "$\\frac{3}{2}$"
  },
  {
   "id": "MAT1-V2-S44",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 44,
   "title": "Çarpım Fonksiyonunda Yatay Teğet (Kritik Noktalar)",
   "topic": "Kritik nokta",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 9",
    "url": "https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=2"
   },
   "prompt": "$y = (x - 5)^4(2x - 1)^5$ eğrisine çizilen teğet doğrusunun hangi $x$ değerleri için yatay olduğunu bulunuz.",
   "steps": [
    "Teğet doğrusunun yatay olması için eğimin sıfır, yani $\\frac{dy}{dx} = 0$ olması gerekir. Çarpım ve zincir kuralı ile türev alınır:\n$$\\frac{dy}{dx} = 4(x-5)^3(2x-1)^5 + (x-5)^4 \\cdot 5(2x-1)^4 \\cdot 2 = 4(x-5)^3(2x-1)^5 + 10(x-5)^4(2x-1)^4.$$",
    "Ortak çarpan olan $2(x-5)^3(2x-1)^4$ parantezine alınır:\n$$\\frac{dy}{dx} = 2(x-5)^3(2x-1)^4 \\big[2(2x-1) + 5(x-5)\\big] = 2(x-5)^3(2x-1)^4 (9x - 27) = 18(x-5)^3(2x-1)^4(x-3).$$",
    "$\\frac{dy}{dx} = 0$ denkleminin kökleri $x = 5$, $x = \\frac{1}{2}$ ve $x = 3$ olarak bulunur. Kaynaktaki cevapla aynı."
   ],
   "answer": "$x = 5,\\; x = \\frac{1}{2},\\; x = 3$"
  },
  {
   "id": "MAT1-V2-S45",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 45,
   "title": "Kapalı Aralıkta Rasyonel Fonksiyonun Mutlak Ekstremumu",
   "topic": "Kapalı aralıkta mutlak ekstremum",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "University of Georgia · MATH 2250, 2019 Bahar Final, Soru 8",
    "url": "https://math.uga.edu/sites/default/files/inline-files/final_S19_solutions.pdf#page=9"
   },
   "prompt": "$[-10, 1]$ aralığı üzerinde aşağıdaki fonksiyonun mutlak maksimum ve mutlak minimum değerlerini türev kullanarak bulunuz:\n$$f(x) = \\frac{x}{x^2 + 9}$$",
   "steps": [
    "Payda $x^2 + 9 \\ge 9 > 0$ olduğundan $f$ tüm gerçel sayılarda, dolayısıyla $[-10, 1]$ kapalı aralığında sürekli ve türevlenebilirdir. Bölüm kuralıyla türev:\n$$f'(x) = \\frac{(x^2 + 9)(1) - x(2x)}{(x^2 + 9)^2} = \\frac{9 - x^2}{(x^2 + 9)^2}.$$",
    "Kritik noktalar için $f'(x) = 0 \\implies 9 - x^2 = 0 \\implies x = \\pm 3$ bulunur. Bunlardan yalnızca $x = -3$, $[-10, 1]$ aralığının içindedir ($x = 3$ aralık dışındadır).",
    "Uç noktalar ve aralıktaki kritik noktada fonksiyon değerleri hesaplanır:\n$$f(-10) = \\frac{-10}{100 + 9} = -\\frac{10}{109}, \\qquad f(-3) = \\frac{-3}{9 + 9} = -\\frac{1}{6}, \\qquad f(1) = \\frac{1}{1 + 9} = \\frac{1}{10}.$$",
    "$-\\frac{1}{6} < -\\frac{10}{109} < \\frac{1}{10}$ olduğundan mutlak minimum değer $-\\frac{1}{6}$ ($x = -3$'te) ve mutlak maksimum değer $\\frac{1}{10}$ ($x = 1$'de) olur. Kaynaktaki cevapla aynı."
   ],
   "answer": "Mutlak maksimum $\\frac{1}{10}$ ($x = 1$), mutlak minimum $-\\frac{1}{6}$ ($x = -3$)"
  },
  {
   "id": "MAT1-V2-S46",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 46,
   "title": "Köşeli Kritik Noktalı Fonksiyonun Mutlak Ekstremumu",
   "topic": "Kapalı aralıkta mutlak ekstremum",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 13",
    "url": "https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=2"
   },
   "prompt": "$f(x) = (2x - 1)\\sqrt[3]{x}$ fonksiyonunun $[-1, 1]$ aralığındaki mutlak ekstremumlarını bulunuz.",
   "steps": [
    "$f(x) = 2x^{4/3} - x^{1/3}$ fonksiyonu $[-1, 1]$ kapalı aralığında süreklidir. Türevi:\n$$f'(x) = \\frac{8}{3}x^{1/3} - \\frac{1}{3}x^{-2/3} = \\frac{8x - 1}{3x^{2/3}}.$$",
    "Kritik noktalar: $f'(x) = 0 \\implies x = \\frac{1}{8}$ ve $f'(x)$'in tanımsız olduğu $x = 0$ noktalarının ikisi de $(-1, 1)$ aralığındadır.",
    "Uç noktalarda ve kritik noktalarda $f$ değerleri hesaplanır:\n$$f(-1) = (2(-1) - 1)\\sqrt[3]{-1} = (-3)(-1) = 3, \\qquad f(0) = 0,$$\n$$f\\!\\left(\\frac{1}{8}\\right) = \\left(2\\cdot\\frac{1}{8} - 1\\right)\\sqrt[3]{\\frac{1}{8}} = \\left(-\\frac{3}{4}\\right)\\left(\\frac{1}{2}\\right) = -\\frac{3}{8}, \\qquad f(1) = (2 - 1)\\sqrt[3]{1} = 1.$$",
    "Değerler karşılaştırıldığında en büyük değer $(-1, 3)$ noktasında $3$, en küçük değer $(\\frac{1}{8}, -\\frac{3}{8})$ noktasında $-\\frac{3}{8}$ bulunur. Kaynaktaki cevapla aynı."
   ],
   "answer": "Mutlak maksimum $(-1, 3)$, mutlak minimum $\\left(\\frac{1}{8}, -\\frac{3}{8}\\right)$"
  },
  {
   "id": "MAT1-V2-S47",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 47,
   "title": "Ortalama Değer Teoremi ve Hipotez İhlali",
   "topic": "Ortalama Değer Teoremi",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 5",
    "url": "https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=1"
   },
   "prompt": "$f(x) = \\frac{4}{x - 1}$ olsun.\n(a) $[2, 5]$ aralığında bu $f$ fonksiyonu için Ortalama Değer Teoremi'nin sonucunu sağlayan tüm $c$ sayılarını bulunuz.\n(b) $[0, 2]$ aralığında bu $f$ fonksiyonu için Ortalama Değer Teoremi'nin sonucunu sağlayan hiçbir $c$ değeri olmadığını gösteriniz. Bu durum Ortalama Değer Teoremi ile neden çelişmez?",
   "steps": [
    "$f'(x) = -\\frac{4}{(x-1)^2}$ olur.",
    "**(a)** $f$, $[2, 5]$ üzerinde sürekli ve $(2, 5)$ üzerinde türevlenebilir olduğundan Ortalama Değer Teoremi uygulanır. Ortalama değişim hızı:\n$$\\frac{f(5) - f(2)}{5 - 2} = \\frac{\\frac{4}{4} - \\frac{4}{1}}{3} = \\frac{1 - 4}{3} = -1.$$\n$f'(c) = -1$ eşitliğinden $-\\frac{4}{(c-1)^2} = -1 \\implies (c-1)^2 = 4 \\implies c - 1 = \\pm 2$, yani $c = 3$ veya $c = -1$ bulunur. $(2, 5)$ açık aralığında yer alan tek değer $c = 3$'tür.",
    "**(b)** $[0, 2]$ aralığında ortalama değişim hızı $\\frac{f(2) - f(0)}{2 - 0} = \\frac{4 - (-4)}{2} = 4$'tür. $f'(c) = 4$ için $-\\frac{4}{(c-1)^2} = 4 \\implies (c-1)^2 = -1$ gerekir; ancak her $c \\in (0, 2)\\setminus\\{1\\}$ için $-\\frac{4}{(c-1)^2} < 0 \\ne 4$ olduğundan sağlayan bir $c$ değeri yoktur.",
    "Bu durum Ortalama Değer Teoremi ile çelişmez; çünkü $f$ fonksiyonu $x = 1 \\in [0, 2]$ noktasında süreksizdir (teoremin $[0, 2]$ üzerinde süreklilik hipotezi sağlanmaz). Kaynaktaki cevapla aynı."
   ],
   "answer": "(a) $c = 3$; (b) Tüm $c \\in (0,2)$ için $f'(c) < 0 \\ne 4$ olduğundan $c$ yoktur; $f$, $x=1$'de süreksiz olduğu için teoremle çelişmez."
  },
  {
   "id": "MAT1-V2-S48",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 48,
   "title": "L'Hôpital ile $\\infty \\cdot 0$ Belirsizliği",
   "topic": "L'Hôpital Kuralı ($\\infty \\cdot 0$ Belirsizliği)",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "University of Kentucky · MA 113, Güz 2010 Final, Soru 1(b)",
    "url": "https://www.ms.uky.edu/~MA113/exams/t4.f.10-sol.pdf#page=2"
   },
   "prompt": "Aşağıdaki limiti hesaplayınız:\n$$\\lim_{x \\to \\infty} x \\sin\\left(\\frac{\\pi}{x}\\right)$$",
   "steps": [
    "$x \\to \\infty$ iken $x \\to \\infty$ ve $\\frac{\\pi}{x} \\to 0$ olduğundan $\\sin\\left(\\frac{\\pi}{x}\\right) \\to 0$ olur; yani ifade $\\infty \\cdot 0$ belirsizliği biçimindedir.",
    "L'Hôpital kuralını uygulayabilmek için ifadeyi $\\frac{0}{0}$ kesrine dönüştürelim: $\\lim_{x \\to \\infty} x \\sin\\left(\\frac{\\pi}{x}\\right) = \\lim_{x \\to \\infty} \\frac{\\sin\\left(\\frac{\\pi}{x}\\right)}{\\frac{1}{x}}$.",
    "Pay ve paydanın $x$'e göre türevlerini alarak L'Hôpital kuralını uygulayalım: $\\lim_{x \\to \\infty} \\frac{-\\frac{\\pi}{x^2}\\cos\\left(\\frac{\\pi}{x}\\right)}{-\\frac{1}{x^2}} = \\lim_{x \\to \\infty} \\pi \\cos\\left(\\frac{\\pi}{x}\\right)$.",
    "$x \\to \\infty$ iken $\\frac{\\pi}{x} \\to 0$ ve kosinüs fonksiyonu $0$'da sürekli olduğundan $\\lim_{x \\to \\infty} \\pi \\cos\\left(\\frac{\\pi}{x}\\right) = \\pi \\cos(0) = \\pi$ elde edilir.",
    "Kaynaktaki cevapla aynı."
   ],
   "answer": "$\\pi$"
  },
  {
   "id": "MAT1-V2-S49",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 49,
   "title": "Ortalama Değer ve Rolle Teoremi ile İkinci Türev Kökü",
   "topic": "Ortalama Değer Teoremi ve Rolle Teoremi",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "McGill University · 201-NYA-05, Kış 2016 Final, Soru 9",
    "url": "https://www.math.mcgill.ca/rags/jacarc/exam16/NYA-Winter2016-short.pdf#page=1"
   },
   "prompt": "(a) Ortalama Değer Teoremi'ni ifade ediniz (veya açıklayınız).\n\n(b) $f(x)$ iki kez türevlenebilir bir fonksiyon olsun ve $f(x)$'in en az iki kritik değeri bulunsun. $f''(x)$'in en az bir kökü olduğunu gösteriniz.",
   "steps": [
    "**(a) Ortalama Değer Teoremi:** Eğer $f$ fonksiyonu $[a, b]$ kapalı aralığında sürekli ve $(a, b)$ açık aralığında türevlenebilir ise, $(a, b)$ aralığında $f(b) - f(a) = f'(c)(b - a)$ (yani $f'(c) = \\frac{f(b) - f(a)}{b - a}$) eşitliğini sağlayan en az bir $c \\in (a, b)$ sayısı vardır.",
    "**(b)** $f$ fonksiyonu iki kez türevlenebilir olduğu için $f'$ her noktada tanımlıdır; dolayısıyla $f$'nin kritik değerleri yalnızca $f'(x) = 0$ denkleminin kökleri olabilir.",
    "$f$'nin en az iki kritik değeri bulunduğundan $x_1 < x_2$ olmak üzere $f'(x_1) = 0$ ve $f'(x_2) = 0$ sağlayan iki nokta vardır.",
    "$f''$ her yerde mevcut olduğundan $f'$ fonksiyonu $[x_1, x_2]$ aralığında sürekli ve $(x_1, x_2)$ aralığında türevlenebilirdir; ayrıca $f'(x_1) = f'(x_2) = 0$'dır. Rolle Teoremi gereğince $(x_1, x_2)$ aralığında $f''(c) = 0$ sağlayan en az bir $c \\in (x_1, x_2)$ noktası vardır.",
    "Kaynaktaki cevapla aynı."
   ],
   "answer": "(a) $[a, b]$'de sürekli, $(a, b)$'de türevlenebilir $f$ için $f(b) - f(a) = f'(c)(b - a)$ sağlayan $c \\in (a, b)$ vardır. (b) Kritik noktalarda $f'(x_1) = f'(x_2) = 0$ olduğundan, $f'$'ye $[x_1, x_2]$ üzerinde Rolle Teoremi uygulanarak $f''(c) = 0$ sağlayan $c \\in (x_1, x_2)$ elde edilir."
  },
  {
   "id": "MAT1-V2-S59",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 59,
   "title": "$\\frac{5x}{3^{\\sqrt x}}$ ve $(x+1)^{101/(e^x-1)}$ limitleri",
   "topic": "Büyüme hızı, $1^\\infty$ belirsizliği",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "TOBB ETÜ · MAT 101 Matematik I, 2013 Güz 2. Ara Sınav (20 Kasım 2013), Soru 3",
    "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_2.pdf#page=3"
   },
   "prompt": "Limitleri (varsa) hesaplayın.\n\na) $\\displaystyle\\lim_{x\\to\\infty}\\frac{5x}{3^{\\sqrt x}}$\nb) $\\displaystyle\\lim_{x\\to0}(x+1)^{\\frac{101}{e^x-1}}$",
   "steps": [
    "**(a)** Biçim $\\frac\\infty\\infty$. Doğrudan türev almak yerine $t=\\sqrt x$ ($x=t^2$, $t\\to\\infty$) koymak ifadeyi temizler:\n$$\\lim_{t\\to\\infty}\\frac{5t^2}{3^t}.$$",
    "İki kez L'Hôpital uygula (her adımda biçim yine $\\frac\\infty\\infty$):\n$$\\lim_{t\\to\\infty}\\frac{10t}{3^t\\ln3}=\\lim_{t\\to\\infty}\\frac{10}{3^t(\\ln3)^2}=0.$$",
    "**(b)** $x\\to0$ iken taban $\\to1$, üs $\\to\\pm\\infty$: biçim $1^\\infty$. $y$ ifadenin kendisi olsun:\n$$\\ln y=\\frac{101\\ln(1+x)}{e^x-1}\\qquad\\left(\\tfrac00\\right).$$",
    "L'Hôpital:\n$$\\lim_{x\\to0}\\ln y=101\\lim_{x\\to0}\\frac{\\frac1{1+x}}{e^x}=101.$$",
    "Üstele geri dön: $\\lim y=e^{101}$.",
    "**Kısa yol kontrolü:** $1^\\infty$ biçiminde $\\lim u^v=e^{\\lim v(u-1)}$. Burada $v(u-1)=\\dfrac{101x}{e^x-1}\\to101$. ✓\n\n**Tuzak:** (b)'de \"$1$'in her kuvveti $1$'dir\" deyip $1$ yazmak. $1^\\infty$ belirsizdir. Diğer hata, $101$'i bulup $e^{101}$'e geri dönmemektir."
   ],
   "answer": "(a) $0$; (b) $e^{101}$."
  },
  {
   "id": "MAT1-V2-S60",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 60,
   "title": "$\\displaystyle\\lim_{x\\to\\infty}(e^{6x}+11x)^{17/x}$",
   "topic": "$\\infty^0$ belirsizliği, baskın terim",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış final",
   "source": {
    "label": "TOBB ETÜ · MAT 101 Matematik I, 2014 Güz Final (8 Aralık 2014), Soru 5(b)",
    "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1415guz/final.pdf#page=4"
   },
   "prompt": "$\\displaystyle\\lim_{x\\to\\infty}\\left(e^{6x}+11x\\right)^{\\frac{17}{x}}$ limitini hesaplayın.",
   "steps": [
    "Taban $\\to\\infty$, üs $\\to0$: biçim $\\infty^0$, belirsiz. Logaritma al:\n$$\\ln y=\\frac{17\\ln(e^{6x}+11x)}{x}\\qquad\\left(\\tfrac\\infty\\infty\\right).$$",
    "**L'Hôpital yerine baskın terim:** Logaritmanın içinde $e^{6x}$'i paranteze al:\n$$\\ln(e^{6x}+11x)=\\ln\\!\\big(e^{6x}(1+11xe^{-6x})\\big)=6x+\\ln(1+11xe^{-6x}).$$",
    "$xe^{-6x}\\to0$ olduğundan ikinci terim $\\ln1=0$'a gider. Buna göre\n$$\\ln y=17\\cdot\\frac{6x+\\ln(1+11xe^{-6x})}{x}\\to17\\cdot6=102.$$",
    "$\\lim y=e^{102}$.",
    "**L'Hôpital ile kontrol:** $17\\cdot\\dfrac{6e^{6x}+11}{e^{6x}+11x}$; pay ve paydayı $e^{6x}$'e böl: $17\\cdot\\dfrac{6+11e^{-6x}}{1+11xe^{-6x}}\\to102$ ✓.\n\n**Tuzak:** $\\ln(e^{6x}+11x)=6x+\\ln(11x)$ yazmak. Toplamın logaritması ayrılmaz; önce ortak çarpan parantezine al."
   ],
   "answer": "$e^{102}$."
  },
  {
   "id": "MAT1-V2-S61",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 61,
   "title": "$\\displaystyle\\lim_{x\\to0^+}\\left(\\frac{3x+1}{\\sin x}-\\frac1x\\right)$",
   "topic": "$\\infty-\\infty$ belirsizliği",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış final",
   "source": {
    "label": "TOBB ETÜ · MAT 101 Matematik I, 2013 Güz Final (19 Aralık 2013), Soru 5",
    "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/final.pdf#page=4"
   },
   "prompt": "$\\displaystyle\\lim_{x\\to0^+}\\left(\\frac{3x+1}{\\sin x}-\\frac1x\\right)$ limitini bulun.",
   "steps": [
    "İki terim de $+\\infty$'a gider: $\\infty-\\infty$. L'Hôpital yalnız bölüme uygulanır, bu yüzden payda eşitle:\n$$\\frac{(3x+1)x-\\sin x}{x\\sin x}=\\frac{3x^2+x-\\sin x}{x\\sin x}\\qquad\\left(\\tfrac00\\right).$$",
    "Birinci L'Hôpital:\n$$\\lim_{x\\to0^+}\\frac{6x+1-\\cos x}{\\sin x+x\\cos x}\\qquad\\left(\\tfrac00\\right).$$",
    "Biçim hâlâ $\\frac00$, ikinci L'Hôpital:\n$$\\lim_{x\\to0^+}\\frac{6+\\sin x}{2\\cos x-x\\sin x}=\\frac{6}{2}=3.$$",
    "**Parçalayarak kontrol:** $\\dfrac{3x+1}{\\sin x}-\\dfrac1x=3\\cdot\\dfrac{x}{\\sin x}+\\dfrac{x-\\sin x}{x\\sin x}$. İlk terim $3$'e, ikincisi $\\dfrac{x^3/6}{x^2}\\to0$'a gider. Toplam $3$ ✓.\n\n**Tuzak:** \"$\\infty-\\infty=0$\" demek. Ayrıca paydadaki $x\\sin x$'in türevinde çarpım kuralı gerekir; $(x\\sin x)'=\\cos x$ değildir."
   ],
   "answer": "$3$."
  },
  {
   "id": "MAT1-V2-S62",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 62,
   "title": "$4x^4-2x-3$ polinomunun tam iki reel kökü olduğunu gösterme",
   "topic": "Ara Değer Teoremi + Rolle, kök sayısı",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "TOBB ETÜ · MAT 101 Matematik I, 2013 Güz 2. Ara Sınav (20 Kasım 2013), Soru 2(b)",
    "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_2.pdf#page=2"
   },
   "prompt": "$P(x)=4x^4-2x-3$ polinomunun tam olarak iki reel kökü olduğunu gösterin.",
   "steps": [
    "**İspat planı:** \"Tam iki\" iki ayrı iddiadır: *en az iki* (Ara Değer Teoremi) ve *en çok iki* (Rolle).",
    "**En az iki kök:** $P$ polinom olduğu için her yerde süreklidir.\n$$P(-1)=4+2-3=3>0,\\quad P(0)=-3<0,\\quad P(1)=-1<0,\\quad P(2)=64-4-3=57>0.$$\nİşaret $(-1,0)$'da ve $(1,2)$'de değişir. Ara Değer Teoremi'ne göre bu iki **ayrık** aralığın her birinde en az bir kök vardır.",
    "**En çok iki kök:** Çelişki için üç farklı kök $r_1<r_2<r_3$ olsun. $P$ her yerde türevlenebilir ve $P(r_1)=P(r_2)=P(r_3)=0$ olduğundan Rolle, $(r_1,r_2)$ ve $(r_2,r_3)$ aralıklarının her birinde $P'=0$ olan bir nokta verir. Yani $P'$'nin en az iki farklı kökü olmalıdır.",
    "Oysa $P'(x)=16x^3-2=0\\iff x^3=\\frac18\\iff x=\\frac12$; tek reel kök. Çelişki.",
    "Kök sayısı hem en az hem en çok $2$, yani tam $2$'dir. $\\blacksquare$\n\n**Tuzak:** Yalnız işaret değişimini gösterip bırakmak. Bu \"en az iki\" demektir; soru \"tam iki\" istiyor. Rolle'yi kullanırken türevlenebilirliği de yaz."
   ],
   "answer": "Kökler $(-1,0)$ ve $(1,2)$ aralıklarındadır; $P'$'nin tek kökü olduğundan üçüncü kök olamaz."
  },
  {
   "id": "MAT1-V2-S63",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 63,
   "title": "$\\displaystyle\\lim_{x\\to0}\\frac{e^{-1/x^2}}{x^3}$",
   "topic": "Değişken değiştirip L'Hôpital uygulama",
   "difficulty": "Zor",
   "origin": "Türkiye",
   "kind": "Çıkmış final",
   "source": {
    "label": "Bilkent Üniversitesi · Math 113, 2005 Güz Final (28 Aralık 2005), Soru 2(a)",
    "url": "https://sertoz.bilkent.edu.tr/courses/math113/2005/final-sol.pdf#page=1"
   },
   "prompt": "$\\displaystyle\\lim_{x\\to0}\\frac{e^{-1/x^2}}{x^3}$ limitini hesaplayın.",
   "steps": [
    "$x\\to0$ iken $-\\frac1{x^2}\\to-\\infty$, pay $\\to0$; payda da $0$: biçim $\\frac00$.",
    "**Neden doğrudan L'Hôpital olmaz?** Payın türevi $\\frac{2}{x^3}e^{-1/x^2}$ olur ve ifade $\\dfrac{2e^{-1/x^2}}{3x^5}$'e döner. Paydanın derecesi **artar**, ifade kötüleşir. Yöntemi değiştirmek gerekir.",
    "$t=\\frac1x$ koy. $x\\to0^\\pm$ iken $t\\to\\pm\\infty$ olur:\n$$\\frac{e^{-1/x^2}}{x^3}=t^3e^{-t^2}=\\frac{t^3}{e^{t^2}}\\qquad\\left(\\tfrac{\\pm\\infty}{\\infty}\\right).$$",
    "Şimdi L'Hôpital işe yarar:\n$$\\lim_{t\\to\\pm\\infty}\\frac{3t^2}{2te^{t^2}}=\\lim_{t\\to\\pm\\infty}\\frac{3t}{2e^{t^2}}=\\lim_{t\\to\\pm\\infty}\\frac{3}{4te^{t^2}}=0.$$",
    "İki tek taraflı limit de $0$ olduğundan limit $0$'dır.",
    "**Anlamı:** $e^{-1/x^2}$, $0$ yakınında $x$'in her kuvvetinden hızlı sıfıra gider. Aynı yöntem $\\frac{e^{-1/x^2}}{x^n}\\to0$ sonucunu her $n$ için verir.\n\n**Tuzak:** L'Hôpital'i kör biçimde tekrarlamak. İfade her adımda büyüyorsa dur, $t=\\frac1x$ dene. $t\\to-\\infty$ yönünü de kontrol etmeyi unutma."
   ],
   "answer": "$0$."
  },
  {
   "id": "MAT1-V2-S64",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 64,
   "title": "Parçalı fonksiyonun $[0,8]$ üzerindeki mutlak ekstremumları",
   "topic": "Kapalı aralık yöntemi, birleşme noktası",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Bilkent Üniversitesi · Math 113, 2005 Güz Second Midterm (2 Aralık 2005), Soru 3",
    "url": "https://sertoz.bilkent.edu.tr/courses/math113/2005/midterm2-sol.pdf#page=2"
   },
   "prompt": "$$f(x)=\\begin{cases}x^3-4x^2-3x+8,&0\\le x\\le5\\\\ x^2-14x+63,&5\\le x\\le8\\end{cases}$$\nfonksiyonunun $[0,8]$ üzerindeki en küçük ve en büyük değerlerini bulun.",
   "steps": [
    "**Süreklilik:** $x=5$'te birinci parça $125-100-15+8=18$, ikinci parça $25-70+63=18$ verir. $f$ sürekli, aralık kapalı; Ekstremum Değer Teoremi'ne göre maksimum ve minimum **vardır**.",
    "**$(0,5)$ içindeki kritik noktalar:** $f'(x)=3x^2-8x-3=(3x+1)(x-3)=0$. $x=-\\frac13$ aralık dışında, $x=3$ içeride.",
    "**$(5,8)$ içindeki kritik noktalar:** $f'(x)=2x-14=0\\Rightarrow x=7$.",
    "**Birleşme noktası:** $f'_-(5)=75-40-3=32$, $f'_+(5)=10-14=-4$. Eşit değiller, yani $f'(5)$ yok; $x=5$ de **kritik noktadır**.",
    "Aday listesi (uçlar + kritik noktalar):\n$$f(0)=8,\\quad f(3)=27-36-9+8=-10,\\quad f(5)=18,\\quad f(7)=49-98+63=14,\\quad f(8)=64-112+63=15.$$",
    "En küçük $-10$, en büyük $18$.\n\n**Tuzak:** $x=5$'i listeye almamak. Burada maksimum tam olarak o köşede oluşuyor; atlayan $15$ bulur."
   ],
   "answer": "Mutlak minimum $f(3)=-10$; mutlak maksimum $f(5)=18$."
  },
  {
   "id": "MAT1-V2-S65",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 65,
   "title": "Parçalı fonksiyonda Ortalama Değer Teoremi",
   "topic": "ODT koşulları ve $c$ değerleri",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Okan Üniversitesi · MAT 113, 2014 Güz İkinci Arasınav (5 Aralık 2014), Soru 7",
    "url": "https://users.okan.edu.tr/sezgin.sezer/summer2016/mat113/113t2f2014_sols.pdf#page=5"
   },
   "prompt": "$$g(x)=\\begin{cases}x^3,&-2\\le x\\le0\\\\ x^2,&0<x\\le2\\end{cases}$$\n\na) $x=0$'daki sol ve sağ türevleri bulun.\nb) $g$ bu aralıkta Ortalama Değer Teoremi'nin koşullarını sağlar mı? Açıklayın.\nc) Teoremin sonucundaki $\\dfrac{g(b)-g(a)}{b-a}=g'(c)$ eşitliğini sağlayan bütün $c$ değerlerini bulun.",
   "steps": [
    "**(a)** $g(0)=0$. Tanımdan:\n$$g'_-(0)=\\lim_{h\\to0^-}\\frac{h^3-0}{h}=0,\\qquad g'_+(0)=\\lim_{h\\to0^+}\\frac{h^2-0}{h}=0.$$\nEşit olduklarından $g'(0)=0$ vardır.",
    "**(b)** $x\\ne0$ noktalarında $g$ polinomdur, $0$'da (a)'ya göre türevlenebilir. Türevlenebilirlik sürekliliği gerektirir. Buna göre $g$, $[-2,2]$'de sürekli ve $(-2,2)$'de türevlenebilirdir; koşullar **sağlanır**.",
    "**(c)** Kirişin eğimi:\n$$\\frac{g(2)-g(-2)}{2-(-2)}=\\frac{4-(-8)}{4}=3.$$",
    "**Sol parça** ($-2<c<0$): $3c^2=3\\Rightarrow c=\\pm1$; yalnız $c=-1$ bu parçada.",
    "**Sağ parça** ($0<c<2$): $2c=3\\Rightarrow c=\\frac32$, parçanın içinde.",
    "$c=0$: $g'(0)=0\\ne3$. Sonuç: $c\\in\\{-1,\\frac32\\}$. Teorem \"en az bir\" der; burada iki tane var.\n\n**Tuzak:** Bulunan her kökü kabul etmek. $c=1$, $3c^2=3$'ü sağlar ama orada kural $x^3$ değil $x^2$'dir. Her kökü kendi parçasında kontrol et."
   ],
   "answer": "(a) ikisi de $0$; (b) evet; (c) $c=-1$ ve $c=\\dfrac32$."
  },
  {
   "id": "MAT1-V2-S66",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 66,
   "title": "$\\ln\\cos x$ ve $\\cot^2 2x$ içeren parçalı fonksiyonun sürekliliği",
   "topic": "Belirsizlikle süreklilik inceleme",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış bütünleme",
   "source": {
    "label": "Ondokuz Mayıs Üniversitesi · Analiz I, Bütünleme Sınavı (3 Şubat 2024), Soru 9",
    "url": "https://mat-fen.omu.edu.tr/en/degisken/odevler-quizler-calisma-sorulari-cevap-anahtarlari-2/analizI05022024.pdf#page=1"
   },
   "prompt": "$$f(x)=\\begin{cases}(x+2)^2+\\ln\\cos x,&x\\le0\\\\[4pt] \\dfrac{e^x}{x^2\\cot^2 2x},&x>0\\end{cases}$$\nfonksiyonunun $x=0$ noktasındaki sürekliliğini inceleyin.",
   "steps": [
    "**Süreklilik için üç şey gerekir:** $f(0)$ tanımlı, iki tek taraflı limit var ve üçü de eşit.",
    "**Değer ve sol limit:** $x\\le0$ kuralı $0$'da süreklidir ($\\cos0=1>0$):\n$$f(0)=\\lim_{x\\to0^-}f(x)=(0+2)^2+\\ln1=4.$$",
    "**Sağ limit:** $x^2\\cot^2 2x$ ifadesi $0\\cdot\\infty$ biçimindedir. $\\cot=\\frac1{\\tan}$ yazmak belirsizliği tanıdık hâle getirir:\n$$\\frac{e^x}{x^2\\cot^2 2x}=e^x\\cdot\\frac{\\tan^2 2x}{x^2}=e^x\\left(\\frac{\\tan 2x}{x}\\right)^2.$$",
    "$\\displaystyle\\lim_{x\\to0}\\frac{\\tan2x}{x}=\\lim_{x\\to0}2\\cdot\\frac{\\tan 2x}{2x}=2$ (L'Hôpital ile de $\\frac{2\\sec^2 2x}{1}\\to2$). Böylece\n$$\\lim_{x\\to0^+}f(x)=1\\cdot2^2=4.$$",
    "$f(0)=\\lim_{x\\to0^-}f=\\lim_{x\\to0^+}f=4$, yani $f$ $x=0$'da **süreklidir**.\n\n**Tuzak:** $\\left(\\frac{\\tan2x}{x}\\right)^2$ limitinde kareyi unutup $2$ yazmak; o zaman yanlışlıkla \"süreksiz\" denir."
   ],
   "answer": "Üç değer de $4$; $f$, $x=0$'da süreklidir."
  },
  {
   "id": "MAT1-V2-S67",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 67,
   "title": "$(e^{-x}+3x)^{2/x}$ ve arcsec–arctan limiti",
   "topic": "$1^\\infty$ ve sonsuzda $0/0$",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Toronto · MAT186H1F Calculus I, 2015 Güz Term Test 2, Soru 5",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov15.pdf#page=6"
   },
   "prompt": "Her limitin hangi belirsizlik türünde olduğunu belirtin, sonra hesaplayın.\n\na) $\\displaystyle\\lim_{x\\to0^+}\\left(e^{-x}+3x\\right)^{2/x}$\nb) $\\displaystyle\\lim_{x\\to-\\infty}\\frac{\\pi-2\\operatorname{arcsec}(2x)}{\\pi+2\\arctan(3x)}$",
   "steps": [
    "**(a)** Taban $\\to1$, üs $\\to\\infty$: biçim $1^\\infty$. Logaritma al, sonra L'Hôpital uygula:\n$$\\lim_{x\\to0^+}\\frac{2\\ln(e^{-x}+3x)}{x}=2\\lim_{x\\to0^+}\\frac{-e^{-x}+3}{e^{-x}+3x}=2\\cdot\\frac{-1+3}{1}=4.$$",
    "Limit $e^4$'tür.",
    "**(b)** $x\\to-\\infty$ iken $\\operatorname{arcsec}(2x)=\\arccos\\frac1{2x}\\to\\arccos0=\\frac\\pi2$ ve $\\arctan(3x)\\to-\\frac\\pi2$. Pay ve payda $0$'a gider: $\\frac00$.",
    "**Türevler:** $\\operatorname{arcsec}(2x)=\\arccos\\frac{1}{2x}$ için zincir kuralı, $x<0$ iken\n$$\\frac{d}{dx}\\operatorname{arcsec}(2x)=\\frac{2}{|2x|\\sqrt{4x^2-1}}=\\frac{1}{|x|\\sqrt{4x^2-1}},\\qquad \\frac{d}{dx}\\arctan(3x)=\\frac{3}{1+9x^2}.$$",
    "L'Hôpital:\n$$\\lim_{x\\to-\\infty}\\frac{-\\dfrac{2}{|x|\\sqrt{4x^2-1}}}{\\dfrac{6}{1+9x^2}}=-\\frac13\\lim_{x\\to-\\infty}\\frac{1+9x^2}{|x|\\sqrt{4x^2-1}}.$$",
    "$\\sqrt{4x^2-1}=|x|\\sqrt{4-\\frac1{x^2}}$ olduğundan payda $x^2\\sqrt{4-\\frac1{x^2}}$ olur:\n$$-\\frac13\\cdot\\lim_{x\\to-\\infty}\\frac{\\frac1{x^2}+9}{\\sqrt{4-\\frac1{x^2}}}=-\\frac13\\cdot\\frac92=-\\frac32.$$",
    "Burada ikinci kez L'Hôpital uygulamak ifadeyi karmaşıklaştırır; en yüksek kuvvete bölmek yeterlidir.\n\n**Tuzak:** arcsec türevindeki mutlak değeri düşürmek. $x\\to-\\infty$ olduğu için $|x|=-x$'tir; mutlak değer unutulursa işaret ters çıkar ve $+\\frac32$ bulunur."
   ],
   "answer": "(a) $1^\\infty$, $e^4$; (b) $\\frac00$, $-\\dfrac32$.",
   "notes": [
    "Not: Sınavın soru ortalaması 5,93/10 olarak verilmiş. $\\operatorname{arcsec}u=\\arccos\\frac1u$, $|u|\\ge1$."
   ]
  },
  {
   "id": "MAT1-V2-S68",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 68,
   "title": "$\\frac{x}{\\ln x}=4$ denkleminin kaç çözümü var?",
   "topic": "Monotonlukla kök sayısı, parametreye genelleme",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "UBC · MATH 100, Aralık 2019 Final, Soru 12",
    "url": "https://wiki.ubc.ca/Science:Math_Exam_Resources/Courses/MATH100/December_2019/Question_12"
   },
   "prompt": "$\\dfrac{x}{\\ln x}=4$ denkleminin kaç çözümü vardır? Cevabınızı gerekçelendirin.",
   "steps": [
    "**Tanım:** $x>0$ ve $x\\ne1$. Payda sorununu kaldırmak için $x=4\\ln x$ yaz ve $f(x)=x-4\\ln x$ ($x>0$) tanımla. $f(1)=1\\ne0$ olduğundan bu dönüşüm yeni kök eklemez; iki denklemin çözümleri aynıdır.",
    "**Monotonluk:** $f'(x)=1-\\frac4x$. $(0,4)$'te $f'<0$ (azalan), $(4,\\infty)$'da $f'>0$ (artan). $x=4$ mutlak minimumdur:\n$$f(4)=4-4\\ln4=4(1-\\ln4)<0\\qquad(4>e\\Rightarrow\\ln4>1).$$",
    "**Her kolda bir kök:** $f(1)=1>0$ ve $f(4)<0$, dolayısıyla Ara Değer Teoremi $(1,4)$'te bir kök verir. $f(16)=16-16\\ln2=16(1-\\ln2)>0$, dolayısıyla $(4,16)$'da da bir kök vardır.",
    "**Başka kök yok:** $f$, $(0,4)$ ve $(4,\\infty)$ üzerinde kesin monoton olduğundan her kolda en çok bir kök bulunur. Toplam **iki** çözüm (yaklaşık $1{,}43$ ve $8{,}61$).",
    "**Genelleme ($\\frac{x}{\\ln x}=k$):** $h(x)=\\frac x{\\ln x}$ için $h'(x)=\\dfrac{\\ln x-1}{(\\ln x)^2}$. $(1,\\infty)$'da minimum $h(e)=e$; $(0,1)$'de ise $h$ azalır ve bütün negatif değerleri birer kez alır. Buna göre\n$$k<0:\\ 1\\text{ çözüm},\\qquad 0\\le k<e:\\ 0,\\qquad k=e:\\ 1,\\qquad k>e:\\ 2.$$\n$4>e$ olduğundan iki çözüm bulunması bu tabloyla uyumludur.\n\n**Tuzak:** Yalnız \"kritik nokta bir tane, demek ki bir kök var\" demek. Kök sayısını **minimum değerin işareti** ile uç davranış belirler."
   ],
   "answer": "Tam iki çözüm; biri $(1,4)$, diğeri $(4,16)$ aralığında."
  },
  {
   "id": "MAT1-V2-S69",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 69,
   "title": "$2<f'(x)<5$ ve $f(4)=2$ ise $f(1)$ hangi değerleri alabilir?",
   "topic": "ODT ile değer aralığı bulma",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 1A (Prof. Paulin), 2019 Güz Midterm 2 (002), Soru 3",
    "url": "https://math.berkeley.edu/~apaulin/1AMidterm2%28002%29Fall2019sol.pdf#page=5"
   },
   "prompt": "$f$, $\\mathbb R$ üzerinde türevlenebilir ve her $x$ için $2<f'(x)<5$ olsun. $f(4)=2$ ise $f(1)$'in alabileceği değerler nelerdir?",
   "steps": [
    "$f$ her yerde türevlenebilir, dolayısıyla $[1,4]$'te sürekli ve $(1,4)$'te türevlenebilir. ODT uygulanabilir: bir $c\\in(1,4)$ için\n$$\\frac{f(4)-f(1)}{4-1}=f'(c).$$",
    "$2<f'(c)<5$ olduğundan\n$$6<2-f(1)<15.$$",
    "$2$ çıkar ve $-1$ ile çarp (eşitsizlik yön değiştirir): $4<-f(1)<13\\Rightarrow-13<f(1)<-4$.",
    "**Hepsi gerçekten alınır mı?** \"Alabileceği değerler\" sorulduğu için bunu da göstermek gerekir. $2<m<5$ olan her $m$ için $f(x)=2+m(x-4)$ koşulları sağlar ve $f(1)=2-3m$ olur. $m$, $(2,5)$'i tararken $2-3m$ tam olarak $(-13,-4)$'ü tarar.",
    "Bu yüzden cevap yalnız bir sınır değil, kümenin **tamamıdır**.\n\n**Tuzak:** $-1$ ile çarparken eşitsizlik yönünü çevirmemek ve uçları dahil etmek. $f'$ kesin eşitsizlik sağladığı için $-13$ ve $-4$ alınamaz."
   ],
   "answer": "$f(1)\\in(-13,-4)$."
  },
  {
   "id": "MAT1-V2-S70",
   "exam": "2. Vize",
   "moduleId": "09",
   "module": "Belirsizlikler, ekstremum ve teoremler",
   "number": 70,
   "title": "$\\arctan x=2+7x$ denkleminin tam bir reel çözümü olduğunu gösterme",
   "topic": "Ara Değer Teoremi + ODT, teklik",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek sınav",
   "source": {
    "label": "UC Berkeley · Math 1A (Prof. Paulin), Midterm 2 Practice 2, Soru 4",
    "url": "https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice2%29sol.pdf#page=6"
   },
   "prompt": "$\\arctan x=2+7x$ denkleminin tam olarak bir reel çözümü olduğunu gösterin. Kullandığınız teoremleri açıkça belirtin.",
   "steps": [
    "$h(x)=\\arctan x-7x-2$ tanımla; denklemin çözümleri $h$'nin kökleridir. $h$ her yerde sürekli ve türevlenebilirdir.",
    "**Varlık (Ara Değer Teoremi):**\n$$h(0)=-2<0,\\qquad h(-1)=-\\frac\\pi4+7-2=5-\\frac\\pi4>0.$$\n$h$, $[-1,0]$'da sürekli olduğundan $(-1,0)$'da en az bir kök vardır.",
    "**Teklik:** $a<b$ iki farklı kök olsaydı Rolle (ya da ODT) ile bir $c\\in(a,b)$ için $h'(c)=0$ olurdu. Oysa\n$$h'(x)=\\frac{1}{1+x^2}-7\\le1-7=-6<0\\qquad(\\forall x).$$\nÇelişki; ikinci kök olamaz.",
    "Varlık ile teklik birlikte \"tam bir çözüm\" demektir. $\\blacksquare$\n\n**Tuzak:** $\\frac1{1+x^2}$ ifadesinin en büyük değerinin $1$ olduğunu yazmadan \"$h'$ açıkça negatif\" demek. Puan bu sınırlama adımındadır."
   ],
   "answer": "Kök $(-1,0)$ aralığındadır (yaklaşık $-0{,}33$) ve $h'\\le-6$ olduğu için tektir."
  },
  {
   "id": "MAT1-F-S1",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 1,
   "title": "$y=xe^{-x}$: ekstremum, büküm ve grafik",
   "topic": "Birinci ve ikinci türev testi, büküm noktası, asimptot",
   "difficulty": "Kolay",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Marmara Üniversitesi · Calculus I, 2019 Güz Midterm Exam 2, Soru 5",
    "url": "https://taylansengul.github.io/home/files/calc1%2019%20exam2.pdf#page=2"
   },
   "prompt": "$y=xe^{-x}$ fonksiyonunun yerel ve mutlak ekstremum noktalarının ve büküm noktalarının koordinatlarını bulun. Fonksiyonun grafiğini çizin.",
   "steps": [
    "Uç davranış: $\\lim_{x\\to\\infty}\\dfrac{x}{e^x}=\\lim\\dfrac{1}{e^x}=0$ (L'Hôpital), dolayısıyla sağda $y=0$ yatay asimptottur. $x\\to-\\infty$ iken $y\\to-\\infty$.",
    "$y'=e^{-x}(1-x)$. Tek kritik nokta $x=1$. $x<1$'de $y'>0$ (artan), $x>1$'de $y'<0$ (azalan). Bu yüzden $(1,1/e)$ yerel ve aynı zamanda mutlak maksimumdur.",
    "Mutlak minimum yoktur, çünkü $y\\to-\\infty$.",
    "$y''=e^{-x}(x-2)$. $x<2$'de aşağı bükülü, $x>2$'de yukarı bükülü. Büküm noktası $(2,2/e^2)$.",
    "Grafik: $(0,0)$'dan geçer, $(1,1/e)$'de tepe yapar, $(2,2/e^2)$'de bükülür ve sağda $x$-eksenine yaklaşır."
   ],
   "answer": "Mutlak (ve yerel) maksimum $(1,1/e)$, minimum yok, büküm noktası $(2,2/e^2)$, $x\\to\\infty$'da yatay asimptot $y=0$."
  },
  {
   "id": "MAT1-F-S2",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 2,
   "title": "$f(x)=x^{7/3}-7x^{1/3}$ eğrisi",
   "topic": "Kritik nokta (türevsiz nokta dahil), türev testleri, büküm",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Toronto · MAT186H1F, 2017 Güz Term Test 2, Soru 5",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov17.pdf#page=6"
   },
   "prompt": "$f(x)=x^{7/3}-7x^{1/3}$ olsun. Şunları kabul edebilirsiniz:\n$$ f'(x)=\\tfrac73x^{4/3}-\\tfrac73x^{-2/3},\\qquad f''(x)=\\tfrac{28}{9}x^{1/3}+\\tfrac{14}{9}x^{-5/3}. $$\n\na) $f$'nin tüm kritik noktalarını bulun ve her birinde maksimum mu minimum mu olduğunu belirleyin.\nb) Varsa büküm noktalarını bulun.\nc) Kritik noktaları, büküm noktalarını ve eksen kesişimlerini işaretleyerek grafiği çizin.",
   "steps": [
    "$f'(x)=\\dfrac{7(x^2-1)}{3x^{2/3}}$. $f'=0\\Rightarrow x=\\pm1$. $x=0$'da $f'$ tanımsız ama $f$ tanımlı. Kritik noktalar: $-1,0,1$.",
    "Payda $x\\ne0$ için pozitiftir. İşaret $x^2-1$'den gelir: $|x|>1$'de $+$, $|x|<1$'de $-$.",
    "Bu yüzden $(-1,6)$ yerel maksimum, $(1,-6)$ yerel minimumdur. $x=0$'da işaret değişmez, ekstremum yoktur (orada dikey teğet vardır).",
    "Kontrol: $f''(\\pm1)=\\pm\\tfrac{14}{3}$, ikinci türev testi de aynı sonucu verir.",
    "$f''(x)=\\dfrac{14(2x^2+1)}{9x^{5/3}}$. İşareti $x$'in işaretiyle aynıdır: $x<0$'da aşağı, $x>0$'da yukarı bükülü. Büküm noktası $(0,0)$.",
    "Kesişimler: $f=x^{1/3}(x^2-7)=0\\Rightarrow x=0,\\pm\\sqrt7$."
   ],
   "answer": "Yerel maksimum $(-1,6)$, yerel minimum $(1,-6)$, $x=0$'da ekstremum yok. Büküm noktası $(0,0)$. Kesişimler $(0,0)$, $(\\pm\\sqrt7,0)$."
  },
  {
   "id": "MAT1-F-S3",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 3,
   "title": "İki direk arasındaki en kısa ip",
   "topic": "Optimizasyon",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Toronto · MAT186H1F, 2017 Güz Term Test 2, Soru 8",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov17.pdf#page=9"
   },
   "prompt": "Yükseklikleri $m$ ve $n$ olan iki dikey direk arasında yatay $d$ uzaklığı var. Bir ip, bir direğin tepesinden iki direk arasındaki zeminde bir noktaya, oradan da diğer direğin tepesine geriliyor. İpin toplam uzunluğunun en küçük olması için ip zemine hangi noktadan bağlanmalıdır? ($x$, noktanın yüksekliği $m$ olan direğin dibine uzaklığı olsun.)",
   "steps": [
    "Uzunluk: $L(x)=\\sqrt{x^2+m^2}+\\sqrt{(d-x)^2+n^2}$, $0\\le x\\le d$.",
    "Türev:\n$$ L'(x)=\\frac{x}{\\sqrt{x^2+m^2}}-\\frac{d-x}{\\sqrt{(d-x)^2+n^2}}=0. $$",
    "Kare alıp düzenleyince $n^2x^2=m^2(d-x)^2$ çıkar. $x,d-x\\ge0$ olduğundan $nx=m(d-x)$, yani\n$$ x=\\frac{md}{m+n}. $$",
    "Neden minimum: Her iki terim de $x$'in dışbükey fonksiyonu olduğundan $L''>0$ ve $L$ dışbükeydir. Kritik nokta tektir, dolayısıyla mutlak minimumdur. Uç noktalarla karşılaştırma da aynı sonucu verir.",
    "Geometrik yorum: Bu noktada iki ipin zeminle yaptığı açılar eşittir (yansıma ilkesi). Bir direği zeminin altına yansıtınca en kısa yol düz bir doğru olur ve en küçük uzunluk $L_{\\min}=\\sqrt{d^2+(m+n)^2}$ çıkar."
   ],
   "answer": "$x=\\dfrac{md}{m+n}$ ($m$ yüksekliğindeki direğin dibinden). Bu durumda $L_{\\min}=\\sqrt{d^2+(m+n)^2}$."
  },
  {
   "id": "MAT1-F-S4",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 4,
   "title": "$f'=\\arctan\\!\\big((2x-3)^2/(x+1)^3\\big)$ verilen fonksiyonun ekstremum ve büküm noktaları",
   "topic": "Birinci türev testi (ikinci test başarısız olunca), büküm",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Michigan · Math 115, 2016 Güz Exam 2, Problem 7",
    "url": "https://dhsp.math.lsa.umich.edu/exams/115exam2/f16/s7.pdf#page=1"
   },
   "prompt": "$f(x)$ tüm reel sayılarda tanımlı, sürekli bir fonksiyon. Türevleri:\n$$ f'(x)=\\arctan\\!\\left(\\frac{(2x-3)^2}{(x+1)^3}\\right),\\qquad f''(x)=\\frac{(x+1)^3(2x-3)(13-2x)}{(x+1)\\big[(x+1)^6+(2x-3)^4\\big]}. $$\n\na) $f$'nin tüm kritik noktalarını ve yerel ekstremumlarının olduğu tüm $x$ değerlerini bulun. Cevabınızı gerekçelendirin.\nb) $f$'nin tüm büküm noktalarının $x$-koordinatlarını bulun.",
   "steps": [
    "(a) $\\arctan u=0\\iff u=0$, yani $f'=0\\iff x=\\tfrac32$. $x=-1$'de $f'$ tanımsızdır ama $f$ süreklidir. Kritik noktalar: $x=-1,\\ \\tfrac32$.",
    "İkinci türev testi işe yaramaz: $f''(-1)$ tanımsız, $f''(3/2)=0$. Birinci türev testi kullanılır.",
    "$\\arctan$ işareti korur, dolayısıyla $\\operatorname{sgn} f'=\\operatorname{sgn}\\dfrac{(2x-3)^2}{(x+1)^3}=\\operatorname{sgn}(x+1)$ ($x\\ne\\tfrac32$ için).",
    "$x<-1$'de $f'<0$, $-1<x<\\tfrac32$'de $f'>0$, $x>\\tfrac32$'de $f'>0$. Buna göre $x=-1$ yerel minimumdur, $x=\\tfrac32$'de ekstremum yoktur.",
    "(b) $x\\ne-1$ için $f''=\\dfrac{(x+1)^2(2x-3)(13-2x)}{(x+1)^6+(2x-3)^4}$. Payda ve $(x+1)^2$ pozitif olduğundan işaret $(2x-3)(13-2x)$'ten gelir.",
    "İşaretler: $x<-1$: $-$; $-1<x<\\tfrac32$: $-$; $\\tfrac32<x<\\tfrac{13}2$: $+$; $x>\\tfrac{13}{2}$: $-$. $x=-1$'de bükülme yönü değişmez."
   ],
   "answer": "a) Kritik noktalar $x=-1$ ve $x=\\tfrac32$. Yerel minimum $x=-1$'de, yerel maksimum yok. b) Büküm noktaları $x=\\tfrac32$ ve $x=\\tfrac{13}{2}$ (kaynaktaki çözümle aynı)."
  },
  {
   "id": "MAT1-F-S5",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 5,
   "title": "Kutu hacmi $V(x)=x(10-2x)(16-2x)$",
   "topic": "Optimizasyon, açık aralıkta ekstremum",
   "difficulty": "Kolay",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Okan Üniversitesi · MAT 113, 2019 Güz İkinci Arasınav, Soru 1(a)",
    "url": "https://users.okan.edu.tr/sezgin.sezer/Fall2019/Mat113f19/pastexams/113t2f19.pdf#page=1"
   },
   "prompt": "Bir kutunun hacmini modelleyen $V(x)=x(10-2x)(16-2x)$ fonksiyonunun $0<x<5$ aralığındaki ekstremum (maksimum ve minimum) değerlerini bulun.",
   "steps": [
    "Açılım: $V=4x^3-52x^2+160x$.",
    "Türev: $V'=12x^2-104x+160=4(3x^2-26x+40)=4(3x-20)(x-2)$.",
    "Kökler $x=2$ ve $x=\\tfrac{20}{3}$. İkincisi $(0,5)$ aralığının dışındadır.",
    "$V''=24x-104$ ve $V''(2)=-56<0$: $x=2$ yerel maksimumdur. Aralıktaki tek kritik nokta olduğundan mutlak maksimumdur.",
    "$V(2)=2\\cdot6\\cdot12=144$.",
    "Açık aralığın uçlarında $V\\to0$ olur ama bu değere ulaşılmaz. Bu yüzden $(0,5)$'te minimum yoktur."
   ],
   "answer": "Maksimum $V(2)=144$ birim³. Açık aralıkta minimum yoktur."
  },
  {
   "id": "MAT1-F-S6",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 6,
   "title": "$f(x)=\\tfrac{x^4}{4}+2x^3-\\tfrac{135}{2}x^2$: kritik noktalar ve büküm",
   "topic": "İkinci türev testi, büküm noktası",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UCLA · Math 31A, Practice Final, Problem 5(b)",
    "url": "https://www.math.ucla.edu/~mjandr/Math31A/finalprac.pdf#page=3"
   },
   "prompt": "$f(x)=\\dfrac{x^4}{4}+2x^3-\\dfrac{135}{2}x^2$ olsun. Birinci türev hesaplanıp çarpanlarına ayrıldığında $f'(x)=(x+15)x(x-9)$ bulunuyor. $f$'nin kritik noktalarını bulun ve sınıflandırın. $f$'nin büküm noktalarını bulun. (İpucu: $3\\cdot3\\cdot3\\cdot5=135$.)",
   "steps": [
    "Kritik noktalar: $x=-15,\\ 0,\\ 9$.",
    "$f''(x)=3x^2+12x-135=3(x^2+4x-45)=3(x+9)(x-5)$.",
    "İkinci türev testi:\n$$ f''(-15)=3(-6)(-20)=360>0,\\quad f''(0)=-135<0,\\quad f''(9)=3(18)(4)=216>0. $$\nBuna göre $x=-15$ yerel minimum, $x=0$ yerel maksimum, $x=9$ yerel minimumdur.",
    "Değerler (isteğe bağlı): $f(0)=0$, $f(9)=-\\tfrac{9477}{4}$, $f(-15)=-\\tfrac{37125}{4}$. Mutlak minimum $x=-15$'tedir.",
    "$f''$, $x=-9$ ve $x=5$'te işaret değiştirir ($+,-,+$). Büküm noktalarının apsisleri bunlardır."
   ],
   "answer": "Yerel minimumlar $x=-15$ ve $x=9$'da, yerel maksimum $x=0$'da. Büküm noktaları $x=-9$ ve $x=5$."
  },
  {
   "id": "MAT1-F-S7",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 7,
   "title": "$y=\\ln\\!\\dfrac{x}{2x^2-x^3}$ eğrisinin çizimi",
   "topic": "Tam eğri çizimi (tanım kümesi, dikey asimptot, ekstremum, konkavlık)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 1A (Prof. Paulin), Final Practice 2, Soru 5",
    "url": "https://math.berkeley.edu/~apaulin/1AFinal%28Practice2%29.pdf#page=6"
   },
   "prompt": "Aşağıdaki eğriyi çizin. Asimptotları, yerel maksimum ve minimumları ve konkavlığı belirtin:\n$$ y=\\ln\\!\\left(\\frac{x}{2x^2-x^3}\\right). $$",
   "steps": [
    "Sadeleştirme ($x\\ne0$): $\\dfrac{x}{x^2(2-x)}=\\dfrac{1}{x(2-x)}$, yani $y=-\\ln\\big(x(2-x)\\big)$.",
    "Tanım kümesi: $\\dfrac{1}{x(2-x)}>0\\iff 0<x<2$.",
    "Asimptotlar: $x\\to0^+$ ve $x\\to2^-$ iken $x(2-x)\\to0^+$ olur ve $y\\to+\\infty$. Dolayısıyla $x=0$ ve $x=2$ dikey asimptottur. Tanım kümesi sınırlı olduğundan yatay asimptot yoktur.",
    "Türev: $y'=-\\dfrac{2-2x}{2x-x^2}=\\dfrac{2(x-1)}{x(2-x)}$. $(0,1)$'de $y'<0$ (azalan), $(1,2)$'de $y'>0$ (artan). Yerel ve mutlak minimum $(1,0)$; maksimum yoktur.",
    "İkinci türev:\n$$ y''=\\frac{2(2x-x^2)-2(x-1)(2-2x)}{(2x-x^2)^2}=\\frac{2\\big((x-1)^2+1\\big)}{(2x-x^2)^2}>0. $$\nEğri her yerde yukarı bükülüdür, büküm noktası yoktur.",
    "$x(2-x)$, $x=1$'e göre simetrik olduğundan grafik $x=1$ doğrusuna göre simetriktir. Görünüşü iki dikey asimptot arasında, $(1,0)$'a oturan bir U'dur."
   ],
   "answer": "Tanım kümesi $(0,2)$. Dikey asimptotlar $x=0$ ve $x=2$ (her ikisinde $y\\to+\\infty$). Mutlak minimum $(1,0)$. Her yerde yukarı bükülü, büküm noktası yok."
  },
  {
   "id": "MAT1-F-S8",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 8,
   "title": "En ucuz silindirik kutu",
   "topic": "Optimizasyon (maliyet)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 1A (Prof. Paulin), Final Practice 2, Soru 7",
    "url": "https://math.berkeley.edu/~apaulin/1AFinal%28Practice2%29.pdf#page=9"
   },
   "prompt": "Bir içecek, hacmi $40\\ \\text{in}^3$ olan silindirik bir kutuya konacak. Kutunun alt ve üst yüzeyleri inç kare başına 4 sent, yan yüzeyi inç kare başına 3 sent tutuyor. Maliyeti en küçük yapan kutu boyutlarını bulun.",
   "steps": [
    "Yarıçap $r$, yükseklik $h$ olsun. Hacim kısıtı: $\\pi r^2h=40\\Rightarrow h=\\dfrac{40}{\\pi r^2}$.",
    "Maliyet: $C=4\\cdot2\\pi r^2+3\\cdot2\\pi rh=8\\pi r^2+6\\pi r\\cdot\\dfrac{40}{\\pi r^2}=8\\pi r^2+\\dfrac{240}{r}$, $r>0$.",
    "$C'(r)=16\\pi r-\\dfrac{240}{r^2}=0\\Rightarrow r^3=\\dfrac{15}{\\pi}\\Rightarrow r=\\left(\\dfrac{15}{\\pi}\\right)^{1/3}$.",
    "$C''(r)=16\\pi+\\dfrac{480}{r^3}>0$: tek kritik nokta mutlak minimumdur. Ayrıca $r\\to0^+$ ve $r\\to\\infty$ iken $C\\to\\infty$.",
    "$h=\\dfrac{40}{\\pi r^2}=\\dfrac{40r}{\\pi r^3}=\\dfrac{40r}{15}=\\dfrac83r$."
   ],
   "answer": "$r=\\sqrt[3]{15/\\pi}\\approx1{,}68$ in, $h=\\tfrac83r=\\tfrac83\\sqrt[3]{15/\\pi}\\approx4{,}49$ in."
  },
  {
   "id": "MAT1-F-S9",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 9,
   "title": "$x\\arctan\\dfrac1x$ ve $e^{-1/x}$ grafikleri (asimptot, kırık nokta, büküm)",
   "topic": "Tam eğri çizimi (arctan, $e^{-1/x}$)",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize (honors)",
   "source": {
    "label": "University of Toronto · Math 157 (Analysis I), 2002 Şubat Exam 3, Soru 3(a),(c)",
    "url": "https://www.math.utoronto.ca/drorbn/classes/0203/157AnalysisI/TermExam3/LastYear.pdf#page=1"
   },
   "prompt": "Aşağıdaki fonksiyonların her biri için dikkatli bir grafik çizin; fonksiyonun tek/çift olup olmadığını, $\\pm\\infty$'daki davranışını ve tekil noktalarını belirtin (artan/azalan aralıkları, konkavlığı ve varsa bükümleri bulun):\n\n(a) $f(x)=x\\arctan\\dfrac1x$  (b) $g(x)=e^{-1/x}$",
   "steps": [
    "**(a)** $x\\neq0$ için tanımlı. $\\arctan$ tek olduğundan $f(-x)=(-x)\\arctan(-1/x)=f(x)$: **çift**; $x>0$'a bakmak yeter.",
    "Sınırlar: $x\\to\\infty$'da $\\arctan\\frac1x=\\frac1x-\\frac1{3x^3}+\\dots$ olduğundan $f(x)\\to1$ (ve $f(x)=1-\\frac1{3x^2}+\\dots<1$). $y=1$ her iki yönde yatay asimptot. $x\\to0^{\\pm}$'da $f\\to0\\cdot\\frac{\\pm\\pi}2=0$: $(0,0)$'da kaldırılabilir süreksizlik (grafikte boşluk; $f(0)=0$ alınırsa sürekli olur).",
    "$\\dfrac{d}{dx}\\arctan\\dfrac1x=\\dfrac{1}{1+1/x^2}\\cdot\\Big(-\\dfrac1{x^2}\\Big)=-\\dfrac1{1+x^2}$. Böylece\n$$f'(x)=\\arctan\\frac1x-\\frac{x}{1+x^2}.$$",
    "$f''(x)=-\\dfrac1{1+x^2}-\\dfrac{(1+x^2)-2x^2}{(1+x^2)^2}=-\\dfrac{(1+x^2)+(1-x^2)}{(1+x^2)^2}=-\\dfrac{2}{(1+x^2)^2}<0.$ Yani $x>0$'da $f'$ **azalan**.",
    "$x\\to\\infty$'da $f'(x)=\\Big(\\frac1x-\\frac1{3x^3}\\Big)-\\Big(\\frac1x-\\frac1{x^3}\\Big)+\\dots=\\frac2{3x^3}>0$; yani $f'\\to0^+$. $f'$ azalan ve $0$'a iniyorsa her $x>0$'da $f'>0$: $f$, $(0,\\infty)$'da **artan**, $0$'dan $1$'e. $f'(0^+)=\\pi/2$.",
    "Çiftlikle: $(-\\infty,0)$'da azalan, $f'(0^-)=-\\pi/2$. $f''<0$ her yerde (her iki yarıda) konkav aşağı; **büküm yok**. $x=0$'da (boşluk doldurulursa) bir **kırık nokta** (V gibi açısı olan uç) var, $f(0)=0$ alınırsa yerel ve global minimum $0$. Aralık: $0<f<1$.\n\n**(b)** Tanım kümesi $x\\neq0$.",
    "$x\\to\\pm\\infty$: $-1/x\\to0$, $g\\to1$; $y=1$ yatay asimptot (sağda $1$'in altından, solda $1$'in üstünden yaklaşır).",
    "$x\\to0^+$: $-1/x\\to-\\infty$, $g\\to0$. $x\\to0^-$: $-1/x\\to+\\infty$, $g\\to+\\infty$. Yani $x=0$ **yalnızca soldan** dikey asimptot.",
    "$g'(x)=\\dfrac{e^{-1/x}}{x^2}>0$: her iki aralıkta da artan, kritik nokta yok. $g'(0^+)=0$ (üstel sıfır olma polinomu yener): sağ dal $(0,0)$'a yatay teğetle girer.",
    "$g''(x)=e^{-1/x}\\Big(\\dfrac1{x^4}-\\dfrac2{x^3}\\Big)=\\dfrac{e^{-1/x}(1-2x)}{x^4}$. İşaret $1-2x$'e bağlı: $g''>0$ için $x<\\frac12$ ($x\\ne0$), $g''<0$ için $x>\\frac12$. Büküm: $x=\\frac12$, $g\\!\\left(\\tfrac12\\right)=e^{-2}$.",
    "Sol dal $(-\\infty,0)$: $1$'den $+\\infty$'a artan, konveks. Sağ dal: $0$'dan $1$'e artan; $(0,\\tfrac12)$ konveks, $(\\tfrac12,\\infty)$ konkav.\n\n**Tuzak:** (b)'de $x=0$'ı \"dikey asimptot\" diye iki yandan alırsanız hata olur; sağdan limit $0$'dır (asimptot değil), soldan $+\\infty$'dır. (a)'da $f(0)$ tanımsız olduğu için grafikte boşluk vardır, ama sınırdan gelen $\\pm\\pi/2$ eğimleri bir kırık oluşturur."
   ],
   "answer": "(a) çift; $y=1$ yatay asimptot; $(0,\\infty)$'da artan ve konkav aşağı; büküm yok; $x=0$'da kırık (eğimler $\\pm\\pi/2$). (b) $y=1$ yatay, $x=0$ yalnızca soldan dikey asimptot; her yerde artan; büküm $\\big(\\tfrac12,e^{-2}\\big)$."
  },
  {
   "id": "MAT1-F-S10",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 10,
   "title": "$f(x)=\\dfrac{x^2}{x^3+1}$ tam grafiği ve konkavlık",
   "topic": "Tam eğri çizimi (rasyonel fonksiyon, büküm noktaları)",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final/vize (honors)",
   "source": {
    "label": "University of Toronto · Math 157 (Analysis I), 2001 Güz Exam 2, Soru 2",
    "url": "https://www.math.utoronto.ca/drorbn/classes/0203/157AnalysisI/TermExam2/LastYear.pdf#page=3"
   },
   "prompt": "$f(x)=\\dfrac{x^2}{x^3+1}$ fonksiyonunun grafiğini çizin; $\\pm\\infty$'daki davranışı, tanımsız olduğu noktaları, artan/azalan ve konveks/konkav olduğu aralıkları gösterin. Tüm yerel maksimum, minimum ve kritik noktaları bulun (büküm noktalarını tam hesaplamak gerekmez, ancak sayısını ve yerini belirleyin).",
   "steps": [
    "**Tanım:** $x^3+1=0\\Rightarrow x=-1$, tanım kümesi $x\\neq-1$. Kesişim: $f(0)=0$ ve başka kök yok.",
    "**Asimptotlar:** $x\\to-1^-$'de payda $0^-$, pay $1$: $f\\to-\\infty$; $x\\to-1^+$'da $f\\to+\\infty$. Dikey asimptot $x=-1$. Derece $2<3$ olduğundan $y=0$ yatay asimptot; $x\\to+\\infty$'da $f\\sim\\frac1x>0$ (yukarıdan), $x\\to-\\infty$'da $f<0$ (aşağıdan).",
    "**Birinci türev:**\n$$f'(x)=\\frac{2x(x^3+1)-x^2\\cdot3x^2}{(x^3+1)^2}=\\frac{x(2-x^3)}{(x^3+1)^2}.$$\nKritik noktalar $x=0$ ve $x=\\sqrt[3]2$ ($x=-1$ tanım dışı). İşaret: $(-\\infty,-1)$'de $x<0$, $2-x^3>0\\Rightarrow f'<0$; $(-1,0)$'da da $f'<0$; $(0,\\sqrt[3]2)$'de $f'>0$; $(\\sqrt[3]2,\\infty)$'da $f'<0$.",
    "**Ekstremumlar:** $x=0$'da azalandan artana: **yerel min** $f(0)=0$. $x=\\sqrt[3]2$'de artandan azalana: **yerel maks** $f(\\sqrt[3]2)=\\dfrac{2^{2/3}}{3}\\approx0.53$. $x=-1$ tanımsız olduğundan kritik nokta değil ama $(-\\infty,-1)$ ve $(-1,0)$'da fonksiyon azalır.",
    "**İkinci türev:**\n$$f''(x)=\\frac{(2-4x^3)(x^3+1)-6x^2(2x-x^4)}{(x^3+1)^3}=\\frac{2\\,(x^6-7x^3+1)}{(x^3+1)^3}.$$\n$u=x^3$ ile $u^2-7u+1=0\\Rightarrow u=\\dfrac{7\\pm3\\sqrt5}2$, yani $x_1=\\sqrt[3]{\\tfrac{7-3\\sqrt5}2}\\approx0.53$ ve $x_2=\\sqrt[3]{\\tfrac{7+3\\sqrt5}2}\\approx1.90$.",
    "**Konkavlık:** $x<-1$'de payda negatif, pay pozitif ($u<-1$ için $u^2-7u+1>0$): $f''<0$ (konkav aşağı). $x>-1$'de payda pozitif; pay $x<x_1$ ve $x>x_2$'de pozitif, $(x_1,x_2)$'de negatif. Yani $(-1,x_1)$ konveks, $(x_1,x_2)$ konkav, $(x_2,\\infty)$ konveks. **İki büküm noktası:** $x_1\\approx0.53$ ve $x_2\\approx1.90$. ($x=-1$'de işaret değişir ama tanım dışı olduğundan büküm değil.)",
    "**Kontrol:** $x=0$'da yerel min ve $f''(0)=2>0$ tutarlı; $x=\\sqrt[3]2\\approx1.26\\in(x_1,x_2)$'de konkav ve yerel maks tutarlı.\n\n**Tuzak:** $x=-1$'de $f''$ işaret değiştirir ama $f$ orada tanımsız; büküm noktası sayılmaz. Ayrıca $f'$'nin payı $x(2-x^3)$ olduğunda $x=0$'ı unutup yalnızca $\\sqrt[3]2$'yi almak yaygın hatadır."
   ],
   "answer": "Yerel min $(0,0)$, yerel maks $\\big(\\sqrt[3]2,\\,2^{2/3}/3\\big)$; dikey asimptot $x=-1$, yatay asimptot $y=0$; $(-\\infty,-1)$ ve $(x_1,x_2)$ konkav aşağı, $(-1,x_1)$ ve $(x_2,\\infty)$ konveks; iki büküm: $x^3=\\frac{7\\pm3\\sqrt5}2$."
  },
  {
   "id": "MAT1-F-S11",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 11,
   "title": "Parametreye bağlı minimum: $f(x)=\\dfrac{x^3}3+tx$, $0\\le x\\le1$ için $m(t)$",
   "topic": "Parametreli fonksiyon ailesi, kapalı aralıkta minimum, $m(t)$'nin yorumu",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final/vize (honors)",
   "source": {
    "label": "University of Toronto · Math 157 (Analysis I), 2001 Güz Exam 2, Soru 5",
    "url": "https://www.math.utoronto.ca/drorbn/classes/0203/157AnalysisI/TermExam2/LastYear.pdf#page=6"
   },
   "prompt": "$t$ herhangi bir gerçel sayı olmak üzere $f_t(x)=\\dfrac13x^3+tx$ olsun. $m(t)$, $f_t$'nin $0\\le x\\le1$ üzerindeki minimum değeridir (minimumun nerede alındığı önemli değil).\n\n(a) $m(t)$ her $t$ için var mıdır?\n(b) $m(t)$ için $t$'ye göre parçalı bir formül bulun ve grafiğini çizin.\n(c) $t_1<t_2$ ise $f_{t_1}$ ve $f_{t_2}$ grafikleri arasında nasıl bir ilişki vardır? Bundan $m(t)$'nin azalmayan olduğunu kanıtlayın.",
   "steps": [
    "**(a)** $f_t$ polinom, $[0,1]$ kapalı ve sınırlı: Ekstremum Değer Teoremi gereği minimum her $t$ için vardır.\n\n**(b)** $f_t'(x)=x^2+t$. Durumlar $t$'ye göre ayrılır:",
    "$t\\ge0$: $f_t'\\ge0$, $f_t$ artan, minimum $x=0$'da: $m(t)=0$.",
    "$t\\le-1$: $x\\in[0,1]$ için $x^2\\le1\\le-t$, yani $f_t'\\le0$, $f_t$ azalan, minimum $x=1$'de: $m(t)=\\frac13+t$.",
    "$-1<t<0$: $f_t'=0\\Rightarrow x_0=\\sqrt{-t}\\in(0,1)$; $f_t'$ solunda negatif, sağında pozitif: minimum $x_0$'da.\n$$m(t)=\\frac{x_0^3}3+t\\,x_0=\\frac{(-t)^{3/2}}3-(-t)(-t)^{1/2}=-\\frac23(-t)^{3/2}.$$",
    "**Süreklilik kontrolü:** $t=0$'da $0$; $t=-1$'de ikinci formül $-\\tfrac23$, üçüncü formül $\\tfrac13-1=-\\tfrac23$. Eşit, $m$ sürekli.\n$$m(t)=\\begin{cases}\\tfrac13+t,&t\\le-1\\\\[2pt]-\\tfrac23(-t)^{3/2},&-1\\le t\\le0\\\\[2pt]0,&t\\ge0.\\end{cases}$$\nGrafik: $t\\to-\\infty$'da eğimi $1$ olan doğru, $[-1,0]$'da $0$'da yatay teğetle biten eğri (türev $m'(t)=(-t)^{1/2}\\to0$), $t\\ge0$'da sıfır doğrusu.\n\n**(c)** $t_1<t_2$ ve $x\\in[0,1]$ ise $f_{t_1}(x)=f_{t_2}(x)-(t_2-t_1)x\\le f_{t_2}(x)$: $f_{t_1}$'in grafiği $f_{t_2}$'nin grafiğinin (her $x$ için $(t_2-t_1)x$ kadar) altındadır; $x=0$'da çakışırlar. $f_{t_2}$'nin minimumunun alındığı nokta $x^*$ ise\n$$m(t_1)\\le f_{t_1}(x^*)\\le f_{t_2}(x^*)=m(t_2).$$\nYani $m$ azalmayandır. (Doğrudan formülden de $m'(t)=\\sqrt{-t}\\ge0$ ya da sabit/artan çıkar.)\n\n**Tuzak:** $x_0=\\sqrt{-t}$ yalnızca $0<-t<1$ iken $[0,1]$ içindedir; $t\\le-1$ iken uç nokta, $t\\ge0$ iken $x=0$ uç noktası alınmalıdır. Üç durumu ayırmadan tek formül yazmak yanlış sonuç verir. (c)'de \"$\\min$ karşılaştırması\"nı $m(t_1)\\le f_{t_1}(x^*)$ ile başlatın: $x^*$, $f_{t_1}$'in minimumu olmak zorunda değildir."
   ],
   "answer": "(a) Evet. (b) Yukarıdaki üç parçalı $m(t)$. (c) $f_{t_1}\\le f_{t_2}$ ve bu yüzden $m(t_1)\\le m(t_2)$."
  },
  {
   "id": "MAT1-F-S12",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 12,
   "title": "$f''>1$ ve $f(0)>0$ iken $f(x)/x$'in kritik noktaları",
   "topic": "$f'$ ve $f''$ bilgisiyle $f/x$'in ekstremum sayısı ve türü",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 1A (Prof. Weinstein), 2000 Güz Midterm 2, Soru 5",
    "url": "https://tbp.studentorg.berkeley.edu/exams/1905/download#page=2"
   },
   "prompt": "$f$, gerçel doğrunun her noktasında tanımlı ve $f$, $f'$, $f''$ var olsun. Ayrıca $f(0)>0$, $f'(0)=0$ ve her $x$ için $f''(x)>1$ olsun.\n\n(A) $f(x)/x$ fonksiyonunun kritik noktalarını belirleyen denklemi yazın.\n(B) $f$ için bu koşulları sağlayan bir grafik çizin; (A)'daki denklemin geometrik anlamını açıklayın: kritik nokta $x_0$ ise $(x_0,f(x_0))$'daki teğetin $y$-keseni nedir?\n(C) $f(x)/x$'in kaç kritik noktası vardır?\n(D) (Bonus) Bu kritik noktalar yerel maksimum mu, yerel minimum mu?",
   "steps": [
    "**(A)** $g(x)=\\dfrac{f(x)}x$ ($x\\ne0$), $g'(x)=\\dfrac{xf'(x)-f(x)}{x^2}$. Kritik nokta için\n$$x\\,f'(x)=f(x),\\quad x\\neq0.$$\n**(B)** $(x_0,f(x_0))$'daki teğet: $y=f(x_0)+f'(x_0)(x-x_0)$; $y$-keseni $f(x_0)-x_0f'(x_0)$, ki (A)'dan bu $0$ olur. Yani kritik noktalarda teğet **orijinden geçer**. Örnek: $f(x)=1+x^2$ ($f(0)=1>0$, $f'(0)=0$, $f''=2>1$): orijinden $f$'ye çizilen teğetler $x=\\pm1$'de değer.\n**(C)** $h(x)=xf'(x)-f(x)$ olsun; $g'(x)=h(x)/x^2$ ve $h$'nin işareti önemlidir.",
    "$h(0)=-f(0)<0$.",
    "$h'(x)=f'(x)+xf''(x)-f'(x)=x\\,f''(x)$. $f''>1>0$ olduğundan $h'<0$ ($x<0$) ve $h'>0$ ($x>0$): $h$, $x=0$'da (global) minimum değerini $-f(0)$ ile alır; $(-\\infty,0)$'da azalan, $(0,\\infty)$'da artan.",
    "Büyüme: $x>0$ için $h(x)=h(0)+\\int_0^x t\\,f''(t)\\,dt>-f(0)+\\dfrac{x^2}2\\to+\\infty$. $x<0$ için $h(x)=h(0)+\\int_x^0(-t)\\,f''(t)\\,dt>-f(0)+\\dfrac{x^2}2\\to+\\infty$.",
    "$h$ $(0,\\infty)$'da sürekli, kesin artan, $0$'da negatif, $+\\infty$'a gidiyor: orada **tam bir** kök $a>0$ (ADT + monotonluk). Aynı şekilde $(-\\infty,0)$'da tam bir kök $b<0$.",
    "Böylece $f(x)/x$'in **tam iki** kritik noktası vardır: $a>0$ ve $b<0$.\n**(D)** $g'=h/x^2$ ile işaret $h$'nin işareti. $x<b$'de $h>0$, $(b,0)$'da $h<0$: $b$'de artandan azalana: **yerel maksimum**. $(0,a)$'da $h<0$, $x>a$'da $h>0$: $a$'da azalandan artana: **yerel minimum**. (Örnekte $g=x+\\tfrac1x$: $x=-1$ maks, $x=1$ min.)\n\n**Tuzak:** $f(x)/x$ fonksiyonunda $x=0$ tanım dışıdır; kritik nokta sayımına katılmaz. Ayrıca \"tek kök\" demek için $h$'nin monoton olduğu her yarıda ayrı ayrı kök varlığı ve tekliği göstermelisiniz; $h$ tek parça monoton değildir (minimumu $0$'da)."
   ],
   "answer": "(A) $xf'(x)=f(x)$. (B) Teğetin $y$-keseni $0$; teğet orijinden geçer. (C) Tam iki kritik nokta. (D) $x<0$'daki yerel maks, $x>0$'daki yerel min."
  },
  {
   "id": "MAT1-F-S13",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 13,
   "title": "$f'>0,\\ f''>0$ olan fonksiyonun yatay asimptot sayısı",
   "topic": "$f'$ ve $f''$ bilgisiyle $f$'nin uç davranışını yorumlama",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "UBC · Math 100, 2023 Güz (2023WT1) Final C, Soru 30 (4 yıldızlı soru)",
    "url": "https://www.math.ubc.ca/sites/default/files/documents/Ugrad/PastExams/math100_180/100C_2023WT1.pdf#page=36"
   },
   "prompt": "$f(x)$, her $x$ için $f'(x)>0$ ve $f''(x)>0$ olan bir fonksiyon olsun. Böyle bir $f$'nin sahip olabileceği **en fazla** ve **en az** kaç yatay asimptot vardır? Cevaplarınızı dikkatle gerekçelendirin.",
   "steps": [
    "$f'>0$: $f$ kesin artan. Bu yüzden $x\\to\\pm\\infty$'daki limitler vardır (sonlu ya da $\\pm\\infty$). Yatay asimptot sayısı $0$, $1$ ya da $2$ olabilir.",
    "**$x\\to+\\infty$'da yatay asimptot yoktur.** $f''>0$ olduğundan $f'$ artan; $f'(1)=:m>0$ için $x\\ge1$'de $f'(x)\\ge m$. ODT ile $f(x)-f(1)=f'(c)(x-1)\\ge m(x-1)$, yani $f(x)\\ge f(1)+m(x-1)\\to+\\infty$. Limit sonlu değil.",
    "Demek ki yatay asimptot yalnızca $x\\to-\\infty$'da olabilir: **en fazla $1$**. Örnek: $f(x)=e^x$ ($f'=f''=e^x>0$), $x\\to-\\infty$'da $f\\to0$, $y=0$ yatay asimptot. Sonuç: en fazla $=1$.",
    "**En az $0$:** $f(x)=e^x+x$. $f'=e^x+1>0$, $f''=e^x>0$; $x\\to-\\infty$'da $f\\to-\\infty$, $x\\to+\\infty$'da $f\\to+\\infty$: hiç yatay asimptot yok. Sonuç: en az $=0$.\n\n**Tuzak:** \"Artan ve konveks\" derken sağ uçta sonlu limit olamayacağını ODT ile (en az bir doğrusal büyüme) göstermelisiniz; sadece \"konveks bir şey yukarı kıvrılır\" yetersizdir. Sol uçta ise artan fonksiyon sonlu limite yaklaşabilir; bunun için örnek vermek şarttır."
   ],
   "answer": "En fazla $1$, en az $0$."
  },
  {
   "id": "MAT1-F-S14",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 14,
   "title": "$y=\\dfrac{x^3}{(x+1)^2}$: eğik asimptot, ekstremum ve büküm",
   "topic": "Tam eğri çizimi (eğik asimptot)",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 1A (Prof. Paulin), Midterm 2 Practice 1, Soru 4",
    "url": "https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice1%29sol.pdf#page=5"
   },
   "prompt": "$y=\\dfrac{x^3}{(x+1)^2}$ eğrisini çizin; asimptotları, yerel maksimum/minimumları ve konkavlığı gösterin.",
   "steps": [
    "**Tanım:** $x\\ne-1$. Kesişim: $(0,0)$. Simetri yok.",
    "**Dikey asimptot:** $x\\to-1$'de pay $\\to-1$, payda $\\to0^+$: her iki yandan $y\\to-\\infty$. $x=-1$.",
    "**Eğik asimptot:** polinom bölmesiyle $x^3=(x-2)(x+1)^2+(3x+2)$. Yani\n$$y=x-2+\\frac{3x+2}{(x+1)^2}.$$\nSon terim $x\\to\\pm\\infty$'da $0$'a gider: $y=x-2$ eğik asimptot. $x>-\\frac23$'te eğri asimptotun üstünde, $x<-\\frac23$'te altında.",
    "**Birinci türev:**\n$$y'=\\frac{3x^2(x+1)^2-x^3\\cdot2(x+1)}{(x+1)^4}=\\frac{x^2(3(x+1)-2x)}{(x+1)^3}=\\frac{x^2(x+3)}{(x+1)^3}.$$\nKritik: $x=0$, $x=-3$. İşaret: $x<-3$'te $+$ (artan); $(-3,-1)$'de $-$ (azalan); $(-1,0)$'da $+$; $(0,\\infty)$'da $+$. $x=-3$'te artandan azalana: **yerel maks** $y(-3)=-\\frac{27}4$. $x=0$'da işaret değişmez: ekstremum **yok** (yatay teğetli geçiş).",
    "**İkinci türev:** $y'=\\dfrac{x^3+3x^2}{(x+1)^3}$;\n$$y''=\\frac{(3x^2+6x)(x+1)-3(x^3+3x^2)}{(x+1)^4}=\\frac{6x}{(x+1)^4}.$$\n$x<0$ ($x\\ne-1$) konkav aşağı, $x>0$ konkav yukarı. Büküm: $(0,0)$ (yatay teğetle).",
    "**Çizim:** $x<-1$'de eğri $(-3,-\\tfrac{27}4)$ tepesinden $-\\infty$'a (dikey asimptota) iner, solda $y=x-2$'nin altından yaklaşır; $x>-1$'de $-\\infty$'dan başlar, $(0,0)$'dan yatay geçip büküm yapar, sonra $y=x-2$'ye yukarıdan yaklaşır.\n\n**Tuzak:** $x=-1$'de $y'$ işaret değiştirir ama tanımsız: ekstremum değil. $x=0$'da $y'=0$ olması ekstremum anlamına gelmez; $y''$ burada işaret değiştirdiği için büküm noktasıdır."
   ],
   "answer": "Dikey asimptot $x=-1$, eğik asimptot $y=x-2$; yerel maks $\\big(-3,-\\tfrac{27}4\\big)$; ekstremumsuz kritik nokta ve büküm $(0,0)$; $x<0$ konkav aşağı, $x>0$ konkav yukarı."
  },
  {
   "id": "MAT1-F-S15",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 15,
   "title": "$y=x^{2/3}-x^{5/3}$: sivri uç ve büküm",
   "topic": "Tam eğri çizimi (kesirli üs, sivri uç)",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 1A (Prof. Paulin), Midterm 2 Practice 3, Soru 3",
    "url": "https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice3%29sol.pdf#page=4"
   },
   "prompt": "$y=x^{2/3}-x^{5/3}$ eğrisini çizin; asimptotları, yerel maksimum/minimumları ve konkavlığı belirtin (ekstremum ve büküm noktalarının $y$ koordinatlarını tam vermek gerekmez).",
   "steps": [
    "**Tanım:** tüm $\\mathbb R$ ($x^{1/3}$ negatif $x$ için de tanımlı). $y=x^{2/3}(1-x)$: sıfırları $x=0$ ve $x=1$. $x\\to+\\infty$'da $y\\to-\\infty$, $x\\to-\\infty$'da $y\\to+\\infty$ (negatif $x$'te $-x^{5/3}>0$). Asimptot yok.",
    "**Türev:**\n$$y'=\\tfrac23x^{-1/3}-\\tfrac53x^{2/3}=\\frac{2-5x}{3\\,x^{1/3}}.$$\nKritik: $x=\\tfrac25$ ve $x=0$ ($y'$ tanımsız). İşaret: $x<0$'da $x^{1/3}<0$, $2-5x>0\\Rightarrow y'<0$ (azalan); $0<x<\\tfrac25$'te $y'>0$ (artan); $x>\\tfrac25$'te $y'<0$ (azalan).",
    "**Ekstremum:** $x=0$'da azalandan artana: **yerel min** $y(0)=0$. $x=\\tfrac25$'te **yerel maks**, $y=(\\tfrac25)^{2/3}\\cdot\\tfrac35\\approx0.33$.",
    "$x\\to0^-$'da $y'\\to-\\infty$, $x\\to0^+$'da $y'\\to+\\infty$: $x=0$'da **dikey teğetli sivri uç** (cusp), alttadır.",
    "**İkinci türev:**\n$$y''=-\\tfrac29x^{-4/3}-\\tfrac{10}9x^{-1/3}=-\\frac{2(1+5x)}{9\\,x^{4/3}}.$$\n$x^{4/3}>0$ ($x\\neq0$): $y''>0\\iff 1+5x<0\\iff x<-\\tfrac15$ (konkav yukarı); $-\\tfrac15<x<0$ ve $x>0$ için $y''<0$ (konkav aşağı). **Büküm:** $x=-\\tfrac15$ ($y\\approx0.41$). $x=0$'da $y''$ tanımsız ama **işaret değiştirmez** (iki yanda da negatif): büküm değil, sivri uç.",
    "**Çizim:** soldan yüksekten gelen eğri $x=-\\tfrac15$'te bükülür, $(0,0)$'a dik inip sivri uç yapar, $(\\tfrac25,0.33)$'e tırmanır, $(1,0)$'dan geçip $-\\infty$'a gider.\n\n**Tuzak:** $x=0$'da $y'$ tanımsız diye ekstremum olmadığını düşünmeyin; birinci türev testi işaret değişimine bakar (yerel min). Bir de $y''$'nün tanımsız olduğu her nokta büküm değildir; işaret değişimi gerekir."
   ],
   "answer": "Yerel min $(0,0)$ (sivri uç), yerel maks $x=\\tfrac25$; büküm $x=-\\tfrac15$; asimptot yok."
  },
  {
   "id": "MAT1-F-S16",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 16,
   "title": "Kare ve eşkenar üçgen için 6 m çit: toplam alanı maksimize etme",
   "topic": "Zor optimizasyon (uç nokta maksimumu)",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Sınav arşivi (ödül sınavı)",
   "source": {
    "label": "UT Austin · Albert A. Bennett Calculus Prize Exam, 8 Mayıs 2017, Soru 5",
    "url": "https://www.ma.utexas.edu/users/rusin/Bennett/Ben-Spr17-ans.pdf#page=2"
   },
   "prompt": "6 metre çitim var. Bununla tamamen ayrık iki bölge çevireceğim: biri kare, diğeri eşkenar üçgen. Bölgelerin çevreleri toplamı 6 m ise çevrelenebilecek toplam alanın en büyük değeri nedir?",
   "steps": [
    "Eşkenar üçgenin kenarı $2x$ olsun: çevresi $6x$, alanı $\\tfrac12\\cdot2x\\cdot\\sqrt3x=\\sqrt3x^2$. Kalan $6-6x$ m çit kareye gider: kenar $\\tfrac32(1-x)$, alan $\\tfrac94(1-x)^2$; $0\\le x\\le1$.",
    "$A(x)=\\sqrt3\\,x^2+\\tfrac94(1-x)^2$, $[0,1]$ üzerinde.",
    "$A'(x)=2\\sqrt3\\,x-\\tfrac92(1-x)=0\\Rightarrow x_0=\\dfrac{9}{9+4\\sqrt3}\\approx0.565$.",
    "$A''(x)=2\\sqrt3+\\tfrac92>0$: $A$ konveks (parabol); $x_0$'daki kritik nokta **minimumdur**, maksimum uç noktalardadır.",
    "$A(0)=\\tfrac94=2.25$ (yalnız kare), $A(1)=\\sqrt3\\approx1.73$ (yalnız üçgen), $A(x_0)=\\dfrac{27\\sqrt3-36}{11}\\approx0.98$ (minimum).",
    "Maksimum $x=0$'da: bütün çit kareye gider, $A=\\tfrac94$ m$^2$.\n\n**Tuzak:** $A'=0$ çözülüp \"bulunan değer maksimum\" demek tipik hatadır: $A''>0$ ise bu bir minimumdur. Kapalı aralıkta uç noktalar mutlaka kontrol edilmeli. Ayrıca iki bölgenin de gerçekten var olması isteniyorsa ($0<x<1$) maksimum alınamaz, yalnızca $\\tfrac94$'e yaklaşılır (supremum)."
   ],
   "answer": "$\\tfrac94$ m$^2$ (tüm çit tek bir kareye)."
  },
  {
   "id": "MAT1-F-S17",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 17,
   "title": "Aile $g(x)=e^x-kx$: global minimum ve $k$'ya göre en iyi değer",
   "topic": "Parametreli fonksiyon ailesi, kritik nokta ve global minimum",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "University of Michigan · Math 115, 2017 Güz Final, Soru 10",
    "url": "https://dhsp.math.lsa.umich.edu/exams/115exam3/f17/s10.pdf#page=1"
   },
   "prompt": "$k>0$ sabit olmak üzere $g(x)=e^x-kx$ fonksiyon ailesini ele alın.\n\n(a) $\\big(\\ln k,\\ k-k\\ln k\\big)$ noktasının her $k>0$ için $g$'nin tek kritik noktası olduğunu gösterin.\n(b) $g$'nin $(-\\infty,\\infty)$ üzerinde $x=\\ln k$'de global minimumu olduğunu gösterin.\n(c) $0.5\\le k\\le2$ için global minimumun $y$-değerini en büyük yapan $k$ değerini bulun.",
   "steps": [
    "**(a)** $g'(x)=e^x-k$ her yerde tanımlı; $g'=0\\iff e^x=k\\iff x=\\ln k$. Başka kritik nokta yok (türev her yerde var). Değer: $g(\\ln k)=e^{\\ln k}-k\\ln k=k-k\\ln k$.\n**(b)** $x\\to\\pm\\infty$'da $e^x-kx\\to+\\infty$ (sağda $e^x$ doğrusal terimi yener, solda $-kx\\to+\\infty$). Tek kritik nokta ve iki uçta $+\\infty$ ise bu nokta global minimumdur. (Alternatif: $g''=e^x>0$; $g'$ $x<\\ln k$'da negatif, sonra pozitif.)\n**(c)** $h(k)=k-k\\ln k$, $[0.5,2]$ üzerinde. $h'(k)=1-\\ln k-1=-\\ln k=0\\Rightarrow k=1$. Uç değerlerle karşılaştır:\n$$h(0.5)=0.5(1+\\ln2)\\approx0.85,\\quad h(1)=1,\\quad h(2)=2(1-\\ln2)\\approx0.61.$$\nEn büyüğü $k=1$'dir ($h'$ $k<1$'de $+$, $k>1$'de $-$, yani $h$ maksimum).\n\n**Tuzak:** (c)'de $h$ bir $k$ fonksiyonudur, $x$ değil. $x=\\ln k$'yi yerine koyduktan sonra $k$'ya göre türev almak gerekir. Uç noktalar yine kontrol edilmeli (burada kritik nokta içeride).\n\n**Not (ek, sınav sorusunun parçası değil):** $g$'nin minimumu $k(1-\\ln k)$ olduğundan $e^x=kx$ denkleminin kök sayısı buradan okunur: $0<k<e$'de $0$ kök, $k=e$'de $1$ kök, $k>e$'de $2$ kök."
   ],
   "answer": "(a) tek kritik nokta $x=\\ln k$; (b) global min; (c) $k=1$ (min değer $1$)."
  },
  {
   "id": "MAT1-F-S18",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 18,
   "title": "$y'=(x-1)^2(x-2)(x-4)$ verilen $f$: yerel ekstremum ve büküm noktaları",
   "topic": "$f'$ bilgisinden $f$'nin ekstremum ve bükümlerini yorumlama",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış final",
   "source": {
    "label": "Okan Üniversitesi · MAT 113, 2017 Güz Final (21 Aralık 2017) (α), Soru 4(b)",
    "url": "https://users.okan.edu.tr/sezgin.sezer/Fall2017/Mat113/pastexams/113fxf17.pdf#page=3"
   },
   "prompt": "$y=f(x)$ fonksiyonunun türevi $y'=(x-1)^2(x-2)(x-4)$ olsun. $f$'nin grafiği hangi noktalarda yerel maksimuma, yerel minimuma veya büküm noktasına sahiptir?",
   "steps": [
    "**Kritik noktalar:** $y'=0\\iff x=1$ (çift katlı), $x=2$, $x=4$.",
    "**Birinci türev işareti:** $(x-1)^2\\ge0$ olduğu için işareti $(x-2)(x-4)$ belirler: $x<2$'de $+$ ($x=1$'de $0$ ama işaret değişmez), $(2,4)$'te $-$, $x>4$'te $+$. Yani artan $(-\\infty,2)$, azalan $(2,4)$, artan $(4,\\infty)$.",
    "**Ekstremum:** $x=2$'de **yerel maks**, $x=4$'te **yerel min**. $x=1$'de $y'=0$ ama işaret değişmediği için ekstremum **değil**.",
    "**İkinci türev (çarpım kuralı):**\n$$y''=2(x-1)(x-2)(x-4)+(x-1)^2(x-4)+(x-1)^2(x-2)=(x-1)\\big[2(x-2)(x-4)+(x-1)(x-4)+(x-1)(x-2)\\big].$$\nKöşeli parantez $=2x^2-12x+16+x^2-5x+4+x^2-3x+2=4x^2-20x+22$. Yani\n$$y''=2(x-1)(2x^2-10x+11),\\qquad 2x^2-10x+11=0\\Rightarrow x=\\frac{5\\pm\\sqrt3}2\\ (\\approx1.63,\\ 3.37).$$",
    "**Konkavlık:** $x<1$: $y''<0$ (aşağı); $(1,\\tfrac{5-\\sqrt3}2)$: $+$ (yukarı); $(\\tfrac{5-\\sqrt3}2,\\tfrac{5+\\sqrt3}2)$: $-$ (aşağı); $x>\\tfrac{5+\\sqrt3}2$: $+$ (yukarı). Üç noktada da işaret değişir: **üç büküm**.",
    "**Kontrol:** $x=2\\in(1.63,3.37)$'te $y''<0$ yerel maks ile uyumlu; $x=4>3.37$'te $y''>0$ yerel min ile uyumlu.\n\n**Tuzak:** $x=1$'de $y'=0$ olduğu halde ekstremum yoktur ($(x-1)^2$ işareti değiştirmez), ama $x=1$ aynı zamanda bir büküm noktasıdır (yatay teğetli). İkinci türevi hesaplarken tek bir köşeli parantezde toplayıp $(x-1)$'i dışarı almak çarpanlara ayırmayı kolaylaştırır."
   ],
   "answer": "Yerel maks $x=2$; yerel min $x=4$; büküm noktaları $x=1,\\ x=\\dfrac{5-\\sqrt3}2,\\ x=\\dfrac{5+\\sqrt3}2$."
  },
  {
   "id": "MAT1-F-S19",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 19,
   "title": "1. ve 2. Türev Tablosundan Tam Eğri Çizimi",
   "topic": "Artan/azalan, 1. ve 2. türev testi, konkavlık-büküm, tam eğri çizimi",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış bütünleme",
   "source": {
    "label": "İstanbul Okan Üniv. · MAT 113, 2018 Bütünleme, Soru 4(a)",
    "url": "https://users.okan.edu.tr/sezgin.sezer/Fall2018/Mat113/pastexams/113buts18.pdf#page=4"
   },
   "prompt": "İki kere-türevli bir $y = f(x)$ fonksiyonunun verilen özelliklerini kullanarak grafiğini çiziniz. Bütün önemli noktaları belirtiniz.\n\n| $x$ | $y$ | Türevler |\n| :--- | :---: | :--- |\n| $x < -4$ | | $y' > 0,\\; y'' < 0$ |\n| $-4$ | $-3$ | $y' = 0,\\; y'' = 0$ |\n| $-4 < x < 0$ | | $y' > 0,\\; y'' > 0$ |\n| $0$ | $0$ | $y' > 0,\\; y'' = 0$ |\n| $0 < x < 3$ | | $y' > 0,\\; y'' < 0$ |\n| $3$ | $2$ | $y' = 0,\\; y'' < 0$ |\n| $x > 3$ | | $y' < 0,\\; y'' < 0$ |",
   "steps": [
    "**Artanlık ve azalanlık:** $x \\in (-\\infty, 3)$ üzerinde $y' \\ge 0$ (yalnızca $x = -4$'te $0$) olduğundan $f$ fonksiyonu $(-\\infty, 3]$ aralığında artan, $(3, \\infty)$ aralığında $y' < 0$ olduğundan azalandır.",
    "**Ekstremumlar:** $x = -4$'te $y' = 0$ olmasına karşın $y'$ işaret değiştirmediği ($+$'dan $+$'a) için burada ekstremum yoktur (yatay teğet). $x = 3$'te $y' = 0$ ve $y'' < 0$ (ayrıca $y'$ işareti $+$'dan $-$'ye geçer) olduğundan $(3, 2)$ noktası yerel maksimumdur.",
    "**Konkavlık ve büküm noktaları:**\n   - $(-\\infty, -4)$ üzerinde $y'' < 0$ (aşağı bükük / konkav aşağı),\n   - $(-4, 0)$ üzerinde $y'' > 0$ (yukarı bükük / konkav yukarı),\n   - $(0, \\infty)$ üzerinde $y'' < 0$ (aşağı bükük / konkav aşağı).\n   Dolayısıyla $(-4, -3)$ (yatay teğetli) ve $(0, 0)$ (pozitif eğimli) noktaları büküm (dönüm) noktalarıdır.",
    "**Grafiğin çizimi:** İki kez türevli olduğundan eğri köşesiz ve süreklidir; $(-4, -3)$ noktasına kadar artarak ve aşağı bükük gelip yataylaşır, $(-4, -3)$'ten $(0, 0)$'a kadar yukarı bükük olarak artar, $(0, 0)$'da büküm değiştirip $(3, 2)$ yerel maksimumuna kadar aşağı bükük biçimde yükselir ve $x > 3$ için aşağı bükük olarak azalır. Kaynaktaki cevapla aynı."
   ],
   "answer": "$(-\\infty, 3]$'te artan, $[3, \\infty)$'da azalan; $(-4,-3)$ yatay büküm noktası, $(0,0)$ büküm noktası ve $(3,2)$ yerel maksimum noktası olan pürüzsüz eğri."
  },
  {
   "id": "MAT1-F-S20",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 20,
   "title": "Tam Eğri Çizimi (Kesenler, Asimptotlar, Ekstremum, Konkavlık ve Büküm)",
   "topic": "Tam eğri çizimi, artan/azalan, konkavlık-büküm, asimptotlar",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 12",
    "url": "https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=2"
   },
   "prompt": "$f(x) = x\\sqrt[3]{x + 4}$, $f'(x) = \\frac{4(x+3)}{3(x+4)^{2/3}}$ ve $f''(x) = \\frac{4(x+6)}{9(x+4)^{5/3}}$ verildiğine göre aşağıdakilerin tümünü bulunuz:\n(a) $x$ ve $y$ eksenlerini kestiği noktalar.\n(b) Düşey ve yatay asimptotlar.\n(c) $f(x)$'in artan ve azalan olduğu aralıklar.\n(d) Yerel (bağıl) ekstremumlar.\n(e) Yukarı ve aşağı konkavlık aralıkları.\n(f) Büküm noktası / noktaları.\n(g) $f(x)$'in grafiğini çiziniz. Tüm eksen kesim noktalarını, asimptotları, ekstremumları ve büküm noktalarını işaretleyiniz.",
   "steps": [
    "**(a) Eksen kesimleri:** $f$ tüm $\\mathbb{R}$'de tanımlıdır. $y$-kesimi: $f(0) = 0 \\implies (0,0)$. $x$-kesimleri: $x\\sqrt[3]{x+4} = 0 \\implies x = 0$ veya $x = -4$, yani $(0,0)$ ve $(-4,0)$.",
    "**(b) Asimptotlar:** $f$ her yerde sürekli olduğundan düşey asimptot yoktur ($x = -4$'te $f'$ tanımsızdır, yani düşey teğet vardır). $\\lim_{x\\to\\infty} x\\sqrt[3]{x+4} = \\infty$ ve $\\lim_{x\\to -\\infty} x\\sqrt[3]{x+4} = \\infty$ olduğundan yatay asimptot da yoktur.",
    "**(c) Artan/azalan:** $x \\ne -4$ için $(x+4)^{2/3} > 0$ olduğundan $f'(x)$'in işareti $x + 3$'e bağlıdır. $x < -4$ ve $-4 < x < -3$ için $f'(x) < 0$, $x > -3$ için $f'(x) > 0$'dır. $f$ sürekli olduğundan $(-\\infty, -3)$ aralığında azalan, $(-3, \\infty)$ aralığında artandır.",
    "**(d) Yerel ekstremumlar:** $x = -4$'te işaret değişimi yoktur. $x = -3$'te $f'$ negatiften pozitife geçtiğinden yerel minimum vardır: $f(-3) = -3\\sqrt[3]{1} = -3$. Yani $(-3, -3)$ yerel minimumdur; yerel maksimum yoktur.",
    "**(e)–(f) Konkavlık ve büküm noktaları:** $(x+4)^{5/3}$ ifadesi $x < -4$ için negatif, $x > -4$ için pozitiftir:\n   - $(-\\infty, -6)$'da $x+6 < 0$ ve $(x+4)^{5/3} < 0 \\implies f''(x) > 0$ (yukarı bükük / konkav yukarı),\n   - $(-6, -4)$'te $x+6 > 0$ ve $(x+4)^{5/3} < 0 \\implies f''(x) < 0$ (aşağı bükük / konkav aşağı),\n   - $(-4, \\infty)$'da $x+6 > 0$ ve $(x+4)^{5/3} > 0 \\implies f''(x) > 0$ (yukarı bükük / konkav yukarı).\n   İşaret değişimi $x = -6$ ve $x = -4$ noktalarında gerçekleşir; $f(-6) = -6\\sqrt[3]{-2} = 6\\sqrt[3]{2}$ ve $f(-4) = 0$ olduğundan büküm noktaları $(-6, 6\\sqrt[3]{2})$ ve $(-4, 0)$'dır.",
    "**(g) Grafik:** Eğri sol uçta $+\\infty$'dan azalıp yukarı bükük gelir, $(-6, 6\\sqrt[3]{2})$'de aşağı bükük olur, $(-4, 0)$'da düşey teğetle büküm değiştirip yukarı bükük olarak $(-3, -3)$ yerel minimumuna iner, ardından $(0,0)$'dan geçerek $+\\infty$'a yükselir. Kaynaktaki cevapla aynı."
   ],
   "answer": "(a) $(0,0), (-4,0)$; (b) Asimptot yok; (c) $(-\\infty, -3)$'te azalan, $(-3, \\infty)$'da artan; (d) Yerel min $(-3,-3)$; (e) Yukarı konkav $(-\\infty,-6)\\cup(-4,\\infty)$, aşağı konkav $(-6,-4)$; (f) Büküm noktaları $(-6, 6\\sqrt[3]{2})$ ve $(-4,0)$."
  },
  {
   "id": "MAT1-F-S21",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 21,
   "title": "Renkli Yarım Daireli Pencere Optimizasyonu",
   "topic": "Optimizasyon ve 2. türev testi",
   "difficulty": "Zor",
   "origin": "Türkiye",
   "kind": "Çıkmış bütünleme",
   "source": {
    "label": "İstanbul Okan Üniv. · MAT 113, 2018 Bütünleme, Soru 3(b)",
    "url": "https://users.okan.edu.tr/sezgin.sezer/Fall2018/Mat113/pastexams/113buts18.pdf#page=3"
   },
   "prompt": "Şekildeki pencerenin toplam çevresi $P$ birim olup dikdörtgen kısmına düz cam takılmıştır. Yarım daire kısmın camı da renklidir. Renkli camın birim alanda ışık geçirgenliği düz camın yarısıdır. En fazla ışık geçirecek şekilde pencerenin oranlarını bulunuz. *(Şekilde dikdörtgenin tabanı $2r$, yüksekliği $h$ ve üstteki yarım dairenin yarıçapı $r$ olarak verilmiştir.)*",
   "steps": [
    "Toplam çevre koşulundan $P = 2r + 2h + \\pi r \\implies 2h = P - 2r - \\pi r$ elde edilir ($0 < r < \\frac{P}{2+\\pi}$).",
    "Düz camın birim alan geçirgenliği $1$ alınırsa renkli camınki $\\frac{1}{2}$ olur; iletilen ışık miktarıyla orantılı $A$ fonksiyonu:\n$$A(r) = 2rh + \\frac{1}{2}\\left(\\frac{1}{2}\\pi r^2\\right) = r(P - 2r - \\pi r) + \\frac{1}{4}\\pi r^2 = Pr - 2r^2 - \\frac{3}{4}\\pi r^2.$$",
    "Birinci türev sıfıra eşitlenir:\n$$\\frac{dA}{dr} = P - 4r - \\frac{3}{2}\\pi r = 0 \\implies r\\left(\\frac{8 + 3\\pi}{2}\\right) = P \\implies r = \\frac{2P}{8 + 3\\pi}.$$",
    "İkinci türev $\\frac{d^2A}{dr^2} = -4 - \\frac{3}{2}\\pi < 0$ olduğundan bu kritik nokta mutlak maksimumu verir.",
    "$2h$ ve genişlik/yükseklik oranı hesaplanır:\n$$2h = P - \\frac{4P}{8+3\\pi} - \\frac{2\\pi P}{8+3\\pi} = \\frac{(4+\\pi)P}{8+3\\pi} \\implies \\frac{2r}{h} = \\frac{\\frac{4P}{8+3\\pi}}{\\frac{(4+\\pi)P}{2(8+3\\pi)}} = \\frac{8}{4 + \\pi}.$$\nKaynaktaki cevapla aynı."
   ],
   "answer": "$\\frac{2r}{h} = \\frac{8}{4 + \\pi}$"
  },
  {
   "id": "MAT1-F-S22",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 22,
   "title": "Dikdörtgen Alanı Optimizasyonu",
   "topic": "Optimizasyon ve 1. türev testi / kapalı aralık",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "University of Georgia · MATH 2250, 2019 Bahar Final, Soru 15",
    "url": "https://math.uga.edu/sites/default/files/inline-files/final_S19_solutions.pdf#page=16"
   },
   "prompt": "Tabanı $x$ birim olan bir dikdörtgende, bir köşeyi karşı kenarın orta noktası $M$'ye birleştiren $4\\text{ cm}$ uzunluğunda bir doğru parçası bulunmaktadır. Dikdörtgenin alanı $A(x) = 2x\\sqrt{16 - x^2}$ fonksiyonu ile verilmektedir.\n(a) $A(x)$ fonksiyonu için uygun bir tanım kümesi belirleyiniz ve cevabınızı kısaca açıklayınız.\n(b) Dikdörtgenin mümkün olan maksimum alanını bulunuz. Cevabınızı türev (kalkülüs) kullanarak gerekçelendiriniz.",
   "steps": [
    "**(a)** $x$ uzunluk olduğundan $x > 0$ (dejenere \"düz\" dikdörtgenlere izin verilirse $x \\ge 0$) ve karekökün içi için $16 - x^2 \\ge 0 \\implies x \\le 4$ olmalıdır. Dolayısıyla uygun tanım kümesi $(0, 4)$ veya $[0, 4]$'tür.",
    "**(b)** $A(x) = 2x(16 - x^2)^{1/2}$ fonksiyonunun türevi alınır:\n$$A'(x) = 2\\sqrt{16 - x^2} + 2x \\cdot \\frac{-2x}{2\\sqrt{16 - x^2}} = \\frac{2(16 - x^2) - 2x^2}{\\sqrt{16 - x^2}} = \\frac{32 - 4x^2}{\\sqrt{16 - x^2}} = \\frac{4(8 - x^2)}{\\sqrt{16 - x^2}}.$$",
    "$(0, 4)$ aralığında $A'(x)$ her yerde tanımlıdır; $A'(x) = 0 \\implies 8 - x^2 = 0 \\implies x = \\sqrt{8}$ ($-\\sqrt{8}$ tanım kümesinde değildir).",
    "**Gerekçelendirme:** $(0, \\sqrt{8})$ üzerinde $A'(x) > 0$ ve $(\\sqrt{8}, 4)$ üzerinde $A'(x) < 0$ olduğundan (1. türev testi ve tek kritik nokta olması nedeniyle) $x = \\sqrt{8}$'de mutlak maksimum vardır (kapalı aralık $[0,4]$ alınırsa $A(0)=A(4)=0$ ve $A(\\sqrt{8})=16$ bulunur).",
    "Maksimum alan $A(\\sqrt{8}) = 2\\sqrt{8}\\sqrt{16 - 8} = 2\\sqrt{8}\\sqrt{8} = 16\\text{ cm}^2$ olur. Kaynaktaki cevapla aynı."
   ],
   "answer": "(a) $[0, 4]$ veya $(0, 4)$; (b) Maksimum alan $16\\text{ cm}^2$"
  },
  {
   "id": "MAT1-F-S23",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 23,
   "title": "Nehir Boyunca Boru Hattı Maliyet Optimizasyonu",
   "topic": "Optimizasyon",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "McGill Üniv. (201-NYA-05 arşivi) · Math 201-NYA-05, Güz 2011 Final, Soru 14",
    "url": "https://www.math.mcgill.ca/rags/jacarc/exam11/201-NYA-05-dec2011.pdf#page=2"
   },
   "prompt": "Bir petrol şirketinin $1\\text{ km}$ genişliğinde düz bir nehrin kıyısındaki $A$ noktasında bir rafinerisi vardır. Şirket, $A$ noktasından karşı kıyıdaki bir $P$ noktasına su altından, ardından nehir kıyısı boyunca $A$'nın $3\\text{ km}$ akıntı aşağısındaki bir $T$ tankına düz bir boru hattı döşeyecektir. Boruyu su altından döşemenin maliyeti kilometre başına $15$ bin dolar, kıyı boyunca döşemenin maliyeti ise kilometre başına $9$ bin dolardır. Boru hattının toplam maliyetini en aza indirmek için $P$ ile $T$ arasındaki uzaklık ne olmalıdır?",
   "steps": [
    "$A$'nın tam karşısındaki kıyı noktasından $P$'ye olan uzaklık $u$ km olsun ($0 \\le u \\le 3$). Bu durumda su altındaki boru uzunluğu $\\sqrt{1 + u^2}$ km, kıyıdaki $PT$ uzunluğu ise $3 - u$ km olur.",
    "Toplam maliyet fonksiyonu (bin dolar cinsinden):\n$$C(u) = 15\\sqrt{1 + u^2} + 9(3 - u), \\quad u \\in [0, 3].$$",
    "Türev alınıp sıfıra eşitlenir:\n$$C'(u) = \\frac{15u}{\\sqrt{1 + u^2}} - 9 = 0 \\implies 15u = 9\\sqrt{1 + u^2} \\implies 5u = 3\\sqrt{1 + u^2}.$$\n$u \\ge 0$ olduğundan her iki tarafın karesi alınır:\n$$25u^2 = 9 + 9u^2 \\implies 16u^2 = 9 \\implies u = \\frac{3}{4}\\text{ km} \\in [0, 3].$$",
    "Kapalı aralık $[0, 3]$ üzerinde uç ve kritik nokta değerleri kontrol edilir: $C(0) = 15 + 27 = 42$, $C\\!\\left(\\frac{3}{4}\\right) = 15\\cdot\\frac{5}{4} + 9\\cdot\\frac{9}{4} = \\frac{156}{4} = 39$, $C(3) = 15\\sqrt{10} \\approx 47{,}43$. Dolayısıyla minimum maliyet $u = \\frac{3}{4}\\text{ km}$ değerinde sağlanır.",
    "İstenen $P$ ile $T$ arasındaki uzaklık $3 - u = 3 - \\frac{3}{4} = \\frac{9}{4}\\text{ km}$ olarak bulunur. Kaynaktaki cevapla aynı."
   ],
   "answer": "$\\frac{9}{4}\\text{ km}$"
  },
  {
   "id": "MAT1-F-S24",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 24,
   "title": "Trigonometrik Köklü Fonksiyonda Konkavlık ve Büküm Noktaları",
   "topic": "Konkavlık ve Büküm Noktaları",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "McGill University · 201-NYA-05, Kış 2016 Final, Soru 11",
    "url": "https://www.math.mcgill.ca/rags/jacarc/exam16/NYA-Winter2016-short.pdf#page=1"
   },
   "prompt": "$$f(x) = (1 + \\sin(x))^{2/3}, \\qquad f''(x) = \\frac{-2(1 + 2\\sin(x))}{9\\sqrt[3]{1 + \\sin(x)}}$$\nverildiğine göre, $f(x)$ fonksiyonunun $[0, 2\\pi]$ aralığındaki konkavlık aralıklarını ve büküm noktalarını bulunuz.",
   "steps": [
    "$f(x) = (1 + \\sin(x))^{2/3}$ fonksiyonu $[0, 2\\pi]$ aralığının her noktasında tanımlı ve süreklidir. İkinci türevin işaret değiştirebileceği aday noktalar $f''(x) = 0$ ve $f''(x)$'in tanımsız olduğu yerlerdir.",
    "Payın sıfır olması için $1 + 2\\sin(x) = 0 \\implies \\sin(x) = -\\frac{1}{2}$ olmalıdır; $[0, 2\\pi]$ aralığında bu değerler $x = \\frac{7\\pi}{6}$ ve $x = \\frac{11\\pi}{6}$'dır. Paydanın sıfır olması için $1 + \\sin(x) = 0 \\implies \\sin(x) = -1$ olmalıdır; bu da $x = \\frac{3\\pi}{2}$ noktasını verir.",
    "Her $x \\in [0, 2\\pi]$ için $1 + \\sin(x) \\ge 0$ olduğundan $x \\neq \\frac{3\\pi}{2}$ iken payda $9\\sqrt[3]{1 + \\sin(x)} > 0$'dır. Bu nedenle $f''(x)$'in işaretini yalnızca $-2(1 + 2\\sin(x))$ payı belirler.",
    "Alt aralıklarda $f''(x)$'in işaretini inceleyelim: $\\left(0, \\frac{7\\pi}{6}\\right)$ aralığında $\\sin(x) > -\\frac{1}{2}$ olduğundan $f''(x) < 0$ (aşağı konkav); $\\left(\\frac{7\\pi}{6}, \\frac{3\\pi}{2}\\right)$ ve $\\left(\\frac{3\\pi}{2}, \\frac{11\\pi}{6}\\right)$ aralıklarında $-1 < \\sin(x) < -\\frac{1}{2}$ olduğundan her iki aralıkta da $f''(x) > 0$ (yukarı konkav); $\\left(\\frac{11\\pi}{6}, 2\\pi\\right)$ aralığında $\\sin(x) > -\\frac{1}{2}$ olduğundan $f''(x) < 0$ (aşağı konkav) olur.",
    "$x = \\frac{3\\pi}{2}$ noktasının her iki yanında da $f''(x) > 0$ kaldığından ve $f$ burada sürekli olduğundan büküm noktası değildir; yukarı konkavlık aralığı $\\left[\\frac{7\\pi}{6}, \\frac{11\\pi}{6}\\right]$ olarak birleşir. Konkavlığın değiştiği büküm noktaları $x = \\frac{7\\pi}{6}$ ve $x = \\frac{11\\pi}{6}$'dadır.",
    "Fonksiyon değerleri $f\\left(\\frac{7\\pi}{6}\\right) = \\left(1 - \\frac{1}{2}\\right)^{2/3} = \\left(\\frac{1}{2}\\right)^{2/3} = \\frac{1}{\\sqrt[3]{4}}$ ve $f\\left(\\frac{11\\pi}{6}\\right) = \\left(1 - \\frac{1}{2}\\right)^{2/3} = \\frac{1}{\\sqrt[3]{4}}$ olur.",
    "Kaynaktaki cevapla aynı."
   ],
   "answer": "Yukarı konkav: $\\left[\\frac{7\\pi}{6}, \\frac{11\\pi}{6}\\right]$; aşağı konkav: $\\left[0, \\frac{7\\pi}{6}\\right], \\left[\\frac{11\\pi}{6}, 2\\pi\\right]$; büküm noktaları: $\\left(\\frac{7\\pi}{6}, \\frac{1}{\\sqrt[3]{4}}\\right)$ ve $\\left(\\frac{11\\pi}{6}, \\frac{1}{\\sqrt[3]{4}}\\right)$."
  },
  {
   "id": "MAT1-F-S25",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 25,
   "title": "Kesirli Üslü Fonksiyonda Artanlık-Azalanlık ve Ekstremum",
   "topic": "Artan-Azalan Aralıklar ve Yerel Ekstremum",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "McGill University · 201-NYA-05, Kış 2016 Final, Soru 10",
    "url": "https://www.math.mcgill.ca/rags/jacarc/exam16/NYA-Winter2016-short.pdf#page=1"
   },
   "prompt": "$f(x) = 9x^{2/3}(x - 20)$ fonksiyonunun artan/azalan olduğu aralıkları ve tüm yerel ekstremum noktalarının koordinatlarını bulunuz.",
   "steps": [
    "Fonksiyonun tanım kümesi $\\mathbb{R}$'dir. Parantezi açarak $f(x) = 9x^{5/3} - 180x^{2/3}$ biçiminde yazalım.",
    "Birinci türevi hesaplayalım: $f'(x) = 9 \\cdot \\frac{5}{3}x^{2/3} - 180 \\cdot \\frac{2}{3}x^{-1/3} = 15x^{2/3} - 120x^{-1/3} = \\frac{15(x - 8)}{x^{1/3}}$.",
    "Kritik noktalar $f'(x) = 0$ veren $x = 8$ ve $f'(x)$'in tanımsız olduğu (ancak $f$'nin tanımlı olduğu) $x = 0$ noktalarıdır.",
    "İşaret incelemesi yapalım: $x \\in (-\\infty, 0)$ için $x - 8 < 0$ ve $x^{1/3} < 0$ olduğundan $f'(x) > 0$ ($f$ artan); $x \\in (0, 8)$ için $x - 8 < 0$ ve $x^{1/3} > 0$ olduğundan $f'(x) < 0$ ($f$ azalan); $x \\in (8, \\infty)$ için $x - 8 > 0$ ve $x^{1/3} > 0$ olduğundan $f'(x) > 0$ ($f$ artan).",
    "Birinci türev testine göre $x = 0$'da yerel maksimum vardır ve $f(0) = 0$ olduğundan koordinatı $(0, 0)$'dır. $x = 8$'de yerel minimum vardır ve $f(8) = 9 \\cdot 8^{2/3}(8 - 20) = 9 \\cdot 4 \\cdot (-12) = -432$ olduğundan koordinatı $(8, -432)$'dir.",
    "Kaynaktaki cevapla aynı."
   ],
   "answer": "Artan: $(-\\infty, 0)$ ve $(8, \\infty)$; azalan: $(0, 8)$; yerel maksimum: $(0, 0)$; yerel minimum: $(8, -432)$."
  },
  {
   "id": "MAT1-F-S26",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 26,
   "title": "Üstel Fonksiyonun Yatay ve Dikey Asimptotları",
   "topic": "Yatay ve Dikey Asimptotlar (Üstel Fonksiyon)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "Rutgers University · Math 135, Güz 2005 Final, Soru 13",
    "url": "https://ow3.math.rutgers.edu/courses/135/resources/f05finalasolns.pdf#page=7"
   },
   "prompt": "$$\\frac{4e^{-x} + 3}{7e^{-x} - 2}$$\nfonksiyonunun tüm yatay ve dikey asimptotlarının denklemlerini bulunuz.",
   "steps": [
    "Fonksiyona $f(x) = \\frac{4e^{-x} + 3}{7e^{-x} - 2}$ diyelim. Yatay asimptotları bulmak için $x \\to \\infty$ ve $x \\to -\\infty$ limitlerini ayrı ayrı hesaplamalıyız.",
    "$x \\to \\infty$ iken $e^{-x} \\to 0$ olduğundan $\\lim_{x \\to \\infty} f(x) = \\frac{4 \\cdot 0 + 3}{7 \\cdot 0 - 2} = -\\frac{3}{2}$ elde edilir; yani $y = -\\frac{3}{2}$ bir yatay asimptottur.",
    "$x \\to -\\infty$ iken pay ve paydayı $e^x$ ile çarpalım: $\\lim_{x \\to -\\infty} f(x) = \\lim_{x \\to -\\infty} \\frac{4 + 3e^x}{7 - 2e^x} = \\frac{4 + 3 \\cdot 0}{7 - 2 \\cdot 0} = \\frac{4}{7}$ olur; dolayısıyla $y = \\frac{4}{7}$ ikinci bir yatay asimptottur.",
    "Pay her yerde tanımlı ve sürekli olduğundan dikey asimptot yalnızca paydanın sıfır olduğu yerde oluşabilir: $7e^{-x} - 2 = 0 \\implies e^{-x} = \\frac{2}{7} \\implies -x = \\ln\\left(\\frac{2}{7}\\right) \\implies x = -\\ln\\left(\\frac{2}{7}\\right) = \\ln\\left(\\frac{7}{2}\\right)$. Bu noktada pay $4\\left(\\frac{2}{7}\\right) + 3 = \\frac{29}{7} \\neq 0$ olduğundan $x = \\ln\\left(\\frac{7}{2}\\right)$ tek dikey asimptottur.",
    "Kaynaktaki cevapla aynı."
   ],
   "answer": "Yatay asimptotlar: $y = -\\frac{3}{2}$ ve $y = \\frac{4}{7}$; dikey asimptot: $x = \\ln\\left(\\frac{7}{2}\\right)$."
  },
  {
   "id": "MAT1-F-S27",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 27,
   "title": "Optimizasyon: Parkta En Büyük Alanlı Oyun Alanı",
   "topic": "Optimizasyon",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "McGill University · 201-NYA-05, Kış 2016 Final, Soru 13",
    "url": "https://www.math.mcgill.ca/rags/jacarc/exam16/NYA-Winter2016-short.pdf#page=1"
   },
   "prompt": "$600\\text{ m}$'ye $800\\text{ m}$ boyutlarında dikdörtgen biçimindeki bir parkı köşegen boyunca kesen bir bisiklet yolu vardır (şekilde parkın sol üst köşesinden sağ alt köşesine uzanan köşegenin altındaki dik üçgen bölgede, kenarları park kenarlarına paralel ve bir köşesi köşegen üzerinde olan dikdörtgen oyun alanı gösterilmektedir). Bisiklet yolunun altındaki alanda dikdörtgen bir oyun alanı çitle çevrilecektir. Oyun alanının mümkün olan en büyük alana sahip olması için boyutları ne olmalıdır?",
   "steps": [
    "Parkın yatay kenarını $800\\text{ m}$, dikey kenarını $600\\text{ m}$ alalım ve sol alt köşeyi orijin $(0, 0)$ seçelim (kenarların yeri değiştirilse de sonuç simetrik olarak aynı boyutları verir). Bisiklet yolu $(0, 600)$ ve $(800, 0)$ noktalarını birleştirdiğinden denklemi $\\frac{x}{800} + \\frac{y}{600} = 1$, yani $y = 600 - \\frac{3}{4}x$ olur.",
    "Oyun alanının boyutları $x$ ve $y$ olmak üzere ($0 \\le x \\le 800$), alan fonksiyonu $A(x) = xy = x\\left(600 - \\frac{3}{4}x\\right) = 600x - \\frac{3}{4}x^2$ biçimindedir.",
    "Türevi alıp sıfıra eşitleyelim: $A'(x) = 600 - \\frac{3}{2}x = 0 \\implies \\frac{3}{2}x = 600 \\implies x = 400\\text{ m}$.",
    "$A''(x) = -\\frac{3}{2} < 0$ olduğundan (ve uç noktalarda $A(0) = A(800) = 0$ olduğundan) $x = 400\\text{ m}$ mutlak maksimum verir. Bu değer için $y = 600 - \\frac{3}{4}(400) = 600 - 300 = 300\\text{ m}$ bulunur.",
    "Kaynaktaki cevapla aynı."
   ],
   "answer": "Oyun alanının boyutları $300\\text{ m} \\times 400\\text{ m}$ olmalıdır."
  },
  {
   "id": "MAT1-F-S28",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 28,
   "title": "Optimizasyon: Eğri Üzerindeki En Yakın Nokta",
   "topic": "Optimizasyon",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "Rutgers University · Math 135, Güz 2005 Final, Soru 12",
    "url": "https://ow3.math.rutgers.edu/courses/135/resources/f05finalasolns.pdf#page=6"
   },
   "prompt": "$y = \\sqrt{x}$ grafiği üzerindeki hangi nokta $(3, 0)$ noktasına en yakındır?",
   "steps": [
    "Grafik üzerindeki genel bir nokta $x \\ge 0$ olmak üzere $P = (x, \\sqrt{x})$ şeklindedir. Uzaklığı en aza indirmek için uzaklığın karesini en aza indirmek yeterlidir.",
    "$P$ ile $(3, 0)$ arasındaki uzaklığın karesi $f(x) = (x - 3)^2 + (\\sqrt{x})^2 = x^2 - 6x + 9 + x = x^2 - 5x + 9$ ($x \\ge 0$) olur.",
    "Türevi alıp kritik noktayı bulalım: $f'(x) = 2x - 5 = 0 \\implies x = \\frac{5}{2}$.",
    "$0 \\le x < \\frac{5}{2}$ için $f'(x) < 0$ ve $x > \\frac{5}{2}$ için $f'(x) > 0$ olduğundan birinci türev testine göre $x = \\frac{5}{2}$ noktasında yerel minimum vardır; uç nokta $x = 0$'da $f(0) = 9 > 2{,}75 = f\\left(\\frac{5}{2}\\right)$ olduğu için bu nokta mutlak minimumdur.",
    "$x = \\frac{5}{2}$ için $y = \\sqrt{\\frac{5}{2}}$ olduğundan aranan nokta $\\left(\\frac{5}{2}, \\sqrt{\\frac{5}{2}}\\right)$'dir.",
    "Kaynaktaki cevapla aynı."
   ],
   "answer": "$\\left(\\frac{5}{2}, \\sqrt{\\frac{5}{2}}\\right)$"
  },
  {
   "id": "MAT1-F-S29",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 29,
   "title": "Optimizasyon: Çarpımı Sabit Pozitif İki Sayı",
   "topic": "Optimizasyon",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "University of Kentucky · MA 113, Güz 2010 Final, Soru 7",
    "url": "https://www.ms.uky.edu/~MA113/exams/t4.f.10-sol.pdf#page=8"
   },
   "prompt": "$a$ ve $b$, çarpımları $8$ olan pozitif sayılar olsun. $a^2 + 2b$ ifadesinin alabileceği en küçük değeri bulunuz. Bu en küçük değerin hangi $a$ ve $b$ değerleri için elde edildiğini belirleyiniz (her zamanki gibi yanıtınızı gerekçelendiriniz).",
   "steps": [
    "$a > 0$, $b > 0$ ve $ab = 8$ olduğundan $b = \\frac{8}{a}$ yazabiliriz. Buna göre en aza indirmek istediğimiz ifade tek değişkene bağlı olarak $F(a) = a^2 + 2b = a^2 + \\frac{16}{a}$ ($a > 0$) olur.",
    "$a$'ya göre türev alıp sıfıra eşitleyelim: $F'(a) = 2a - \\frac{16}{a^2} = 0 \\implies 2a = \\frac{16}{a^2} \\implies a^3 = 8 \\implies a = 2$.",
    "İşaret tablosuna göre $0 < a < 2$ için $F'(a) < 0$ ($F$ azalan) ve $a > 2$ için $F'(a) > 0$ ($F$ artan) olduğundan $F(a)$'nın mutlak minimumu $a = 2$ noktasında elde edilir.",
    "Bu durumda $b = \\frac{8}{2} = 4$ ve en küçük değer $F(2) = 2^2 + \\frac{16}{2} = 4 + 8 = 12$ olarak bulunur.",
    "Kaynaktaki cevapla aynı."
   ],
   "answer": "En küçük değer $12$'dir; $a = 2$ ve $b = 4$ için elde edilir."
  },
  {
   "id": "MAT1-F-S30",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 30,
   "title": "Koni içine çizilen en büyük hacimli silindir",
   "topic": "Optimizasyon, benzer üçgen",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "TOBB ETÜ · MAT 101 Matematik I, 2013 Güz 2. Ara Sınav (20 Kasım 2013), Soru 4",
    "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_2.pdf#page=3"
   },
   "prompt": "Taban yarıçapı $3$ ve yüksekliği $15$ olan bir koni içerisine dairesel dik bir silindir çiziliyor. Böyle bir silindirin sahip olabileceği en büyük hacmi bulun.",
   "steps": [
    "**Değişkenler:** Silindirin yarıçapı $r$, yüksekliği $h$. Amaç $V=\\pi r^2h$; iki değişken var, bir bağ gerekir.",
    "**Bağ (benzer üçgen):** Silindirin üstünde kalan küçük koninin yarıçapı $r$, yüksekliği $15-h$'dir ve büyük koniye benzer:\n$$\\frac{15-h}{r}=\\frac{15}{3}=5\\ \\Longrightarrow\\ h=15-5r.$$",
    "**Tek değişken ve aralık:** $0\\le r\\le3$ için\n$$V(r)=\\pi r^2(15-5r)=\\pi(15r^2-5r^3).$$",
    "**Kritik nokta:** $V'(r)=\\pi(30r-15r^2)=15\\pi r(2-r)=0\\Rightarrow r=0$ veya $r=2$.",
    "**Mutlak maksimum:** $V$ sürekli, aralık kapalı. $V(0)=0$, $V(3)=0$, $V(2)=\\pi\\cdot4\\cdot5=20\\pi$. En büyüğü $20\\pi$.",
    "**Kontrol:** Genel sonuç $r=\\frac23R$, $h=\\frac13H$'dir; burada $r=2$, $h=5$ ✓.\n\n**Tuzak:** Benzerliği $\\frac hr=5$ diye kurmak. Benzer olan, silindirin **üstünde** kalan konidir; onun yüksekliği $15-h$'dir."
   ],
   "answer": "$r=2$, $h=5$ için $V_{\\max}=20\\pi$."
  },
  {
   "id": "MAT1-F-S31",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 31,
   "title": "150 cm tel: kare ve çember alanları toplamının minimumu",
   "topic": "Optimizasyon, uç nokta karşılaştırması",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış final",
   "source": {
    "label": "TOBB ETÜ · MAT 101 Matematik I, 2014 Güz Final (8 Aralık 2014), Soru 2",
    "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1415guz/final.pdf#page=2"
   },
   "prompt": "Uzunluğu $150$ cm olan bir tel iki parçaya ayrılıyor. Birinci parçadan bir kare, ikinci parçadan yarıçapı $r$ olan bir çember yapılıyor. Bu iki şeklin alanları toplamının minimum olması için parçaların uzunlukları ne olmalıdır? Türev yardımıyla bulun.",
   "steps": [
    "Kareye giden parça $x$ cm olsun, $0\\le x\\le150$. Karenin kenarı $\\frac x4$. Çembere kalan $150-x=2\\pi r$, yani $r=\\frac{150-x}{2\\pi}$.",
    "**Toplam alan:**\n$$A(x)=\\frac{x^2}{16}+\\pi\\left(\\frac{150-x}{2\\pi}\\right)^2=\\frac{x^2}{16}+\\frac{(150-x)^2}{4\\pi}.$$",
    "**Türev:**\n$$A'(x)=\\frac x8-\\frac{150-x}{2\\pi}=0\\ \\Longrightarrow\\ \\pi x=4(150-x)\\ \\Longrightarrow\\ x=\\frac{600}{\\pi+4}\\approx84{,}01.$$",
    "$A''(x)=\\frac18+\\frac1{2\\pi}>0$ (her $x$): $A$ yukarı konkavdır ve tek kritik nokta **mutlak minimumdur**. Uçları ayrıca denemeye gerek kalmaz.",
    "Çembere kalan: $150-\\dfrac{600}{\\pi+4}=\\dfrac{150\\pi}{\\pi+4}\\approx65{,}99$ cm.",
    "**Kontrol:** Minimumda karenin kenarı $\\frac{150}{\\pi+4}$, çemberin yarıçapı $\\frac{75}{\\pi+4}$. Yani kenar $=2r$ (çemberin çapı) ✓; bu tür sorunun bilinen sonucudur.\n\n**Tuzak:** Soru **maksimumu** isteseydi kritik nokta cevap olmazdı. Yukarı konkav fonksiyonun maksimumu uçtadır ($x=0$, telin tamamı çember). Ne istendiğini oku."
   ],
   "answer": "Kare için $\\dfrac{600}{\\pi+4}\\approx84{,}0$ cm, çember için $\\dfrac{150\\pi}{\\pi+4}\\approx66{,}0$ cm."
  },
  {
   "id": "MAT1-F-S32",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 32,
   "title": "$y=\\dfrac{x^2-4}{x^2-1}$ fonksiyonunun tam grafik incelemesi",
   "topic": "Tam eğri çizimi, asimptotlar",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "TOBB ETÜ · MAT 101 Matematik I, 2013 Güz 2. Ara Sınav (20 Kasım 2013), Soru 5",
    "url": "https://matservis.etu.edu.tr/mat101/calismasorular/eskisinavlar/1314guz/vize_2.pdf#page=4"
   },
   "prompt": "$y=\\dfrac{x^2-4}{x^2-1}$ fonksiyonunun tanım kümesini, artan–azalan olduğu aralıkları, varsa asimptotlarını, maksimum/minimum noktalarını ve bükeyliğini inceleyerek grafiğini çizin.",
   "steps": [
    "**Önce sadeleştir:** $y=\\dfrac{(x^2-1)-3}{x^2-1}=1-\\dfrac{3}{x^2-1}$. Türevler bu biçimde çok kısalır.",
    "**Tanım, simetri, kesişim:** $D=\\mathbb R\\setminus\\{-1,1\\}$. $y(-x)=y(x)$, çift fonksiyon. $x$-kesişimleri $(\\pm2,0)$, $y$-kesişimi $(0,4)$.",
    "**Asimptotlar:** $x\\to\\pm\\infty$ iken $y\\to1$: yatay asimptot $y=1$. $x\\to1^+$ iken $x^2-1\\to0^+$, $y\\to-\\infty$; $x\\to1^-$ iken $y\\to+\\infty$. Simetriden $x\\to-1^-$: $-\\infty$, $x\\to-1^+$: $+\\infty$. Düşey asimptotlar $x=\\pm1$.",
    "**Birinci türev:**\n$$y'=\\frac{6x}{(x^2-1)^2}.$$\nPayda pozitif, işareti $x$ belirler: $(-\\infty,-1)$ ve $(-1,0)$'da azalan, $(0,1)$ ve $(1,\\infty)$'da artan. $x=0$'da **yerel minimum** $y(0)=4$.",
    "**İkinci türev:**\n$$y''=\\frac{6(x^2-1)^2-6x\\cdot4x(x^2-1)}{(x^2-1)^4}=\\frac{-6(3x^2+1)}{(x^2-1)^3}.$$\n$3x^2+1>0$ olduğundan işareti payda belirler: $|x|<1$'de $y''>0$ (yukarı bükey), $|x|>1$'de $y''<0$ (aşağı bükey).",
    "**Büküm yok:** Konkavlık $x=\\pm1$'de değişir ama bu noktalar tanım kümesinde değildir.",
    "**Çizim:** Ortada, $x=\\pm1$ arasında tabanı $(0,4)$ olan U biçimli kol. Dışarıda $x=\\pm1$'de $-\\infty$'dan başlayıp $(\\pm2,0)$'dan geçerek $y=1$'e **alttan** yaklaşan iki kol ($1-\\frac3{x^2-1}<1$).\n\n**Tuzak:** $y(0)=4$ yerel minimumdur ama mutlak değildir; dış kollar $-\\infty$'a iner. Mutlak maksimum ve minimum yoktur."
   ],
   "answer": "DA: $x=\\pm1$; YA: $y=1$; yerel min $(0,4)$; $(-1,1)$'de yukarı, $|x|>1$'de aşağı bükey; büküm noktası yok."
  },
  {
   "id": "MAT1-F-S33",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 33,
   "title": "Verilen özelliklerden $f(x)=\\dfrac{ax^3+b}{|x|^3+c}$ için $a,b,c$ bulma",
   "topic": "Grafik özelliklerinden parametre belirleme",
   "difficulty": "Zor",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Bilkent Üniversitesi · Math 101, 2021 Güz Midterm, Soru 5 (Sertöz derlemesi)",
    "url": "https://sertoz.bilkent.edu.tr/depo/BoxProblems.pdf#page=12"
   },
   "prompt": "$(-\\infty,\\infty)$'da iki kez türevlenebilen $f$ şu koşulları sağlıyor:\n\n1. koşul: $f(-5)=0,\\ f(-3)=A,\\ f(0)=B,\\ f(3)=C$ ve $2<A<C$.\n2. koşul: $\\displaystyle\\lim_{x\\to-\\infty}f(x)=-2,\\ \\lim_{x\\to\\infty}f(x)=2$.\n3. koşul: $x<0$ için $f'>0$; $x>0$ için $f'<0$.\n4. koşul: $f''(0)=0$; $x<-3$ ve $x>3$ için $f''>0$; $-3<x<0$ ve $0<x<3$ için $f''<0$.\n\na) $y=f(x)$ grafiğini kabaca çizin.\nb) $f(x)=\\dfrac{ax^3+b}{|x|^3+c}$ bu koşulları sağlıyorsa $a,b,c$ kaçtır?",
   "steps": [
    "**(a) Koşulları çevir:** $y=-2$ (solda) ve $y=2$ (sağda) yatay asimptot. $f$, $0$'a kadar artıp sonra azalır, dolayısıyla $x=0$'da mutlak maksimum $B$. $x=\\pm3$'te konkavlık değişir: $(-3,A)$ ve $(3,C)$ büküm noktaları. $f''(0)=0$ olduğu hâlde $0$'da işaret değişmez (iki yanda da $-$), büküm yoktur.",
    "**Çizim:** Soldan $y=-2$'den yukarı konkav yükselir, $(-5,0)$'dan geçer, $(-3,A)$'da bükülür, aşağı konkav olarak $(0,B)$ tepesine çıkar, iner, $(3,C)$'de bükülür ve $y=2$'ye üstten yaklaşır.",
    "**(b) $a$:** $x\\to\\infty$ iken $f\\to a$, buna göre $a=2$. ($x\\to-\\infty$'da $|x|^3=-x^3$ olur ve limit $-a=-2$ ✓.)",
    "**$b$:** $f(-5)=0\\Rightarrow-125a+b=0\\Rightarrow b=250$.",
    "**$c$ için büküm bilgisini kullan.** $x<0$'da $|x|^3=-x^3$:\n$$f=\\frac{2x^3+250}{c-x^3},\\qquad f'=\\frac{6x^2(c-x^3)+3x^2(2x^3+250)}{(c-x^3)^2}=\\frac{(6c+750)x^2}{(c-x^3)^2}.$$",
    "Bir kez daha türev al ve ortak çarpanları topla:\n$$f''=(6c+750)\\,\\frac{2x(c-x^3)+6x^4}{(c-x^3)^3}=(6c+750)\\,\\frac{2x\\,(c+2x^3)}{(c-x^3)^3}.$$",
    "$f''$, $x=-3$'te işaret değiştirdiği ve orada sürekli olduğu için $f''(-3)=0$: $c+2(-27)=0\\Rightarrow c=54$.",
    "**Sağ tarafı doğrula:** $x>0$'da $f'=\\dfrac{(6c-750)x^2}{(x^3+c)^2}$. $c=54$ için $6c-750=-426<0$ ✓. $f''$'nün sıfırı $c-2x^3=0\\Rightarrow x=3$ ✓.",
    "**Kalan koşul:** $A=f(-3)=\\frac{196}{81}\\approx2{,}42$ ve $C=f(3)=\\frac{304}{81}\\approx3{,}75$; $2<A<C$ ✓.\n\n**Tuzak:** $|x|^3$'ü iki yanda da $x^3$ almak. Sol limit $-2$ olmaz ve hesap çöker. Yalnız sağ taraftan gidilirse $c$ için ikinci dereceden denklem çıkar ($54$ veya $125$); $f'<0$ koşulu $c<125$ gerektirdiğinden $125$ elenir."
   ],
   "answer": "$a=2,\\ b=250,\\ c=54$."
  },
  {
   "id": "MAT1-F-S34",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 34,
   "title": "$a+\\dfrac{b}{x^2}+\\dfrac{c}{x^5}$: asimptot, kök ve bükümden katsayı bulma",
   "topic": "Grafik özelliklerinden parametre belirleme",
   "difficulty": "Zor",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Bilkent Üniversitesi · Math 101, 2026 Güz Midterm 2, Soru 1 (Sertöz derlemesi)",
    "url": "https://sertoz.bilkent.edu.tr/depo/BoxProblems.pdf#page=26"
   },
   "prompt": "$(-\\infty,0)\\cup(0,\\infty)$'da iki kez türevlenebilen $f$ şu koşulları sağlıyor ($A,B,C$ pozitif sabitler):\n\n1. koşul: $f(-2)=0,\\ f(A)=B,\\ f(2)=C$.\n2. koşul: $\\displaystyle\\lim_{x\\to\\infty}f(x)=3,\\ \\lim_{x\\to-\\infty}f(x)=3$.\n3. koşul: $\\displaystyle\\lim_{x\\to0^+}f(x)=\\infty,\\ \\lim_{x\\to0^-}f(x)=-\\infty$.\n4. koşul: $x<0$ ve $0<x<A$ için $f'<0$; $x>A$ için $f'>0$.\n5. koşul: $x<0$ ve $x>2$ için $f''<0$; $0<x<2$ için $f''>0$.\n\na) $y=f(x)$ grafiğini kabaca çizin.\nb) $f(x)=a+\\dfrac{b}{x^2}+\\dfrac{c}{x^5}$ bu koşulları sağlıyorsa $a,b,c$ kaçtır?",
   "steps": [
    "**(a)** $y=3$ iki yönde yatay asimptot, $x=0$ düşey asimptot. **Sol kol:** $y=3$'ün altından başlar, hep azalır ve aşağı konkavdır, $(-2,0)$'dan geçip $-\\infty$'a iner. **Sağ kol:** $+\\infty$'dan iner, $(A,B)$'de yerel minimum yapar, artarken $(2,C)$'de bükülür ve $y=3$'e alttan yaklaşır.",
    "**(b) $a$:** $x\\to\\pm\\infty$'da $\\frac b{x^2},\\frac c{x^5}\\to0$, dolayısıyla $a=3$.",
    "**Kök koşulu:** $f(-2)=3+\\dfrac b4-\\dfrac c{32}=0$. Her iki yanı $32$ ile çarp: $8b-c=-96$.",
    "**Büküm koşulu:** $f'=-\\dfrac{2b}{x^3}-\\dfrac{5c}{x^6}$ ve $f''=\\dfrac{6b}{x^4}+\\dfrac{30c}{x^7}$. $f''$, $x=2$'de sürekli ve işaret değiştiriyor, dolayısıyla $f''(2)=0$:\n$$\\frac{6b}{16}+\\frac{30c}{128}=0\\ \\Longrightarrow\\ 48b+30c=0\\ \\Longrightarrow\\ b=-\\frac58c.$$",
    "Yerine koy: $-5c-c=-96\\Rightarrow c=16$, $b=-10$.",
    "**Diğer koşulları doğrula:** $f(x)=3-\\dfrac{10}{x^2}+\\dfrac{16}{x^5}$ için\n$$f'(x)=\\frac{20}{x^3}-\\frac{80}{x^6}=\\frac{20(x^3-4)}{x^6}.$$\n$A=\\sqrt[3]4\\approx1{,}59$; $x<A$'da $f'<0$, $x>A$'da $f'>0$ ✓. $B=f(\\sqrt[3]4)\\approx0{,}62>0$ ve $C=f(2)=1>0$ ✓. $0$ yakınında $\\frac{16}{x^5}$ baskındır: sağda $+\\infty$, solda $-\\infty$ ✓.\n\n**Tuzak:** $(-2)^5=-32$ işaretini kaçırmak. Ayrıca bulunan katsayıları kullanılmayan koşullarla (burada $A,B,C>0$ ve $f'$ işareti) denetlemeden bırakma."
   ],
   "answer": "$a=3,\\ b=-10,\\ c=16$."
  },
  {
   "id": "MAT1-F-S35",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 35,
   "title": "$\\frac{P(x)}{P'(x)}$ grafiğinin eğik asimptotundan $P$'yi bulma",
   "topic": "Eğik asimptot, kritik nokta ve kök sayısı",
   "difficulty": "Zor",
   "origin": "Türkiye",
   "kind": "Çıkmış final",
   "source": {
    "label": "Bilkent Üniversitesi · Math 101, 2025 Güz Final, Soru 4(a–d) (Sertöz derlemesi)",
    "url": "https://sertoz.bilkent.edu.tr/depo/BoxProblems.pdf#page=24"
   },
   "prompt": "Her şıkta, koşulu sağlayan **en küçük dereceli** bir $P(x)$ polinomu örneği verin; böyle bir polinom yoksa \"yoktur\" yazın.\n\na) $y=\\frac12x+\\frac34$ doğrusu $y=\\dfrac{P(x)}{P'(x)}$ grafiğinin eğik asimptotudur.\nb) $y=\\frac34x+\\frac12$ doğrusu $y=\\dfrac{P(x)}{P'(x)}$ grafiğinin eğik asimptotudur.\nc) $P$'nin tam iki kritik noktası vardır: $x=-2$ ve $x=1$.\nd) $P$'nin tam üç kritik noktası ve tam iki reel kökü vardır.",
   "steps": [
    "**Eğim neyi söyler?** $P(x)=a_nx^n+a_{n-1}x^{n-1}+\\cdots$ olsun. $P'$ baş katsayısı $na_n$'dir, buna göre\n$$\\lim_{x\\to\\infty}\\frac{P(x)}{xP'(x)}=\\frac{a_n}{na_n}=\\frac1n.$$\nDemek ki eğim **her zaman** $\\frac1n$ biçimindedir.",
    "**(a)** $\\frac1n=\\frac12\\Rightarrow n=2$. $P=x^2+px+q$ al ve böl:\n$$\\frac{x^2+px+q}{2x+p}=\\frac x2+\\frac p4+\\frac{q-p^2/4}{2x+p}.$$\n$\\frac p4=\\frac34\\Rightarrow p=3$. $q$ asimptotu etkilemez; $q=0$ seç: $P(x)=x^2+3x$.",
    "**(b)** $\\frac1n=\\frac34\\Rightarrow n=\\frac43$, tam sayı değil. Böyle bir polinom **yoktur**.",
    "**(c)** $P'$ yalnız $-2$ ve $1$'de sıfırlanmalı; en küçük dereceli seçim $P'(x)=(x+2)(x-1)=x^2+x-2$. Buradan (türevi bu olan bir polinom)\n$$P(x)=\\frac{x^3}3+\\frac{x^2}2-2x.$$",
    "**(d)** Üç kritik nokta $P'$'nin üç farklı kökü demektir; $P'$ en az $3$., $P$ en az $4$. derecedendir. $P'(x)=4x^3-4x=4x(x-1)(x+1)$ dersek $P(x)=x^4-2x^2+k$ olur. Yerel maksimum $P(0)=k$, yerel minimumlar $P(\\pm1)=k-1$.",
    "Tam iki kök için yerel maksimum bile eksenin altında kalmalı: $k<0$. $k=-1$ seç: $P(x)=x^4-2x^2-1$. ($u=x^2$ ile $u=1\\pm\\sqrt2$; yalnız $1+\\sqrt2>0$, iki reel kök ✓.) Kaynağın örneği $x^4-x^2-1$ de aynı mantıkla doğrudur.\n\n**Tuzak:** (d)'de $k=1$ de iki kök verir ($x=\\pm1$, çift katlı), ama $0<k<1$ dört, $k=0$ üç kök verir. \"W biçimli grafiğin iki kökü vardır\" diye ezberleme; yerel uç **değerlerine** bak."
   ],
   "answer": "(a) $x^2+3x$; (b) yoktur; (c) $\\frac{x^3}3+\\frac{x^2}2-2x$; (d) örneğin $x^4-2x^2-1$.",
   "notes": [
    "Not: Sınavdaki e şıkkı genelleştirilmiş integral sorduğu için MAT1 kapsamı dışında kaldı, alınmadı."
   ]
  },
  {
   "id": "MAT1-F-S36",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 36,
   "title": "Yerel maksimumu $(0,0)$, yerel minimumu $(1,-1)$ olan kübik",
   "topic": "Ekstremumdan katsayı bulma, ikinci türev testi",
   "difficulty": "Kolay",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Okan Üniversitesi · MAT 113, 2014 Güz İkinci Arasınav (5 Aralık 2014), Soru 1",
    "url": "https://users.okan.edu.tr/sezgin.sezer/summer2016/mat113/113t2f2014_sols.pdf#page=1"
   },
   "prompt": "$f(x)=ax^3+bx^2+cx+d$ fonksiyonunun $(0,0)$'da yerel maksimumu ve $(1,-1)$'de yerel minimumu olacak şekilde $a,b,c,d$ sabitlerini belirleyin.",
   "steps": [
    "Her ekstremum noktası **iki** bilgi verir: nokta grafiğin üstündedir ve (polinom türevlenebilir olduğu için) orada $f'=0$'dır. Dört bilinmeyene dört denklem.",
    "$f(0)=0\\Rightarrow d=0$; $f'(x)=3ax^2+2bx+c$, $f'(0)=0\\Rightarrow c=0$.",
    "$f(1)=-1\\Rightarrow a+b=-1$; $f'(1)=0\\Rightarrow3a+2b=0$.",
    "$b=-\\frac32a$ yaz: $a-\\frac32a=-1\\Rightarrow a=2$, $b=-3$. Yani $f(x)=2x^3-3x^2$.",
    "**Doğrulama şart:** $f'=0$ yalnız adaydır; tür istenen gibi mi bakılmalı. $f''(x)=12x-6$: $f''(0)=-6<0$ (yerel maks ✓), $f''(1)=6>0$ (yerel min ✓).\n\n**Tuzak:** Son adımı atlamak. Denklemler maksimum ile minimumu ayırt etmez; türlerin yer değiştirmediğini ikinci türev testi gösterir."
   ],
   "answer": "$a=2,\\ b=-3,\\ c=0,\\ d=0$."
  },
  {
   "id": "MAT1-F-S37",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 37,
   "title": "$\\frac xa+\\frac yb=1$ doğrusunun orijine en yakın noktası",
   "topic": "Parametreli optimizasyon, uzaklığın karesi",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Okan Üniversitesi · MAT 113, 2019 Yaz İkinci Arasınav (16 Temmuz 2019), Soru 2(a)",
    "url": "https://users.okan.edu.tr/sezgin.sezer/Fall2019/Mat113f19/pastexams/113t2u19.pdf#page=2"
   },
   "prompt": "$\\dfrac xa+\\dfrac yb=1$ doğrusu üzerindeki orijine en yakın noktayı optimizasyon problemi olarak bulun ($a,b\\ne0$).",
   "steps": [
    "Doğru üzerindeki nokta: $y=b-\\frac bax$. Uzaklık $d=\\sqrt{x^2+y^2}$.",
    "**Köktan kurtul:** $\\sqrt{\\cdot}$ kesin artan olduğundan $d$ ile $D=d^2$ aynı $x$'te minimum olur:\n$$D(x)=x^2+\\left(b-\\frac bax\\right)^2,\\qquad x\\in\\mathbb R.$$",
    "**Türev** ($a,b$ sabit!):\n$$D'(x)=2x-\\frac{2b}{a}\\left(b-\\frac bax\\right)=0\\ \\Longrightarrow\\ x\\left(1+\\frac{b^2}{a^2}\\right)=\\frac{b^2}{a}\\ \\Longrightarrow\\ x=\\frac{ab^2}{a^2+b^2}.$$",
    "$y=b-\\dfrac ba\\cdot\\dfrac{ab^2}{a^2+b^2}=\\dfrac{b(a^2+b^2)-b^3}{a^2+b^2}=\\dfrac{a^2b}{a^2+b^2}$.",
    "$D''(x)=2+\\dfrac{2b^2}{a^2}>0$ (her $x$): tek kritik nokta mutlak minimumdur.",
    "**Geometrik kontrol:** Bulunan noktanın orijine bağlantı eğimi $\\frac yx=\\frac ab$; doğrunun eğimi $-\\frac ba$. Çarpımları $-1$, yani dikme ayağı ✓. En kısa uzaklık $\\dfrac{|ab|}{\\sqrt{a^2+b^2}}$.\n\n**Tuzak:** $a$ ve $b$'yi değişken sanıp onlara göre de türev almak. Tek değişken $x$'tir."
   ],
   "answer": "$\\left(\\dfrac{ab^2}{a^2+b^2},\\ \\dfrac{a^2b}{a^2+b^2}\\right)$."
  },
  {
   "id": "MAT1-F-S38",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 38,
   "title": "$y=27-x^2$ parabolü altında tepesi orijinde ikizkenar üçgen",
   "topic": "Optimizasyon, alan",
   "difficulty": "Kolay",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Okan Üniversitesi · MAT 113, 2014 Güz İkinci Arasınav (5 Aralık 2014), Soru 3",
    "url": "https://users.okan.edu.tr/sezgin.sezer/summer2016/mat113/113t2f2014_sols.pdf#page=3"
   },
   "prompt": "Bir ikizkenar üçgenin tepesi orijinde, tabanı $x$-eksenine paralel ve taban köşeleri $x$-ekseninin üstünde, $y=27-x^2$ eğrisi üzerindedir. Bu üçgenin alanı en çok kaç olabilir?",
   "steps": [
    "Sağ taban köşesi $(x,27-x^2)$ olsun. Simetriden taban uzunluğu $2x$, yükseklik $27-x^2$.",
    "Köşeler eksenin üstünde olmalı: $0<x<3\\sqrt3$.",
    "**Alan:**\n$$A(x)=\\tfrac12(2x)(27-x^2)=27x-x^3.$$",
    "$A'(x)=27-3x^2=0\\Rightarrow x=3$ ($x=-3$ aralık dışı).",
    "$A''(x)=-6x<0$ (aralığın tamamında): tek kritik nokta mutlak maksimumdur. $A(3)=81-27=54$.",
    "Uçlarda $A\\to0$ olması da sonucu destekler.\n\n**Tuzak:** Tabanı $x$ almak; taban $2x$'tir. Bu hata alanı yarıya indirir."
   ],
   "answer": "En büyük alan $54$ birimkare (taban $6$, yükseklik $18$)."
  },
  {
   "id": "MAT1-F-S39",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 39,
   "title": "Kenar boşluklu posterde en büyük baskı alanı",
   "topic": "Açık aralıkta optimizasyon",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış final",
   "source": {
    "label": "Marmara Üniversitesi · Calculus I, 2019 Güz Final (9 Ocak 2020), Soru 2",
    "url": "https://taylansengul.github.io/home/files/calc1%2019%20final.pdf#page=1"
   },
   "prompt": "Toplam alanı $200$ inç² olan bir poster tasarlanacak. Yanlarda $1$'er inç, üstte $2$ inç ve altta $1{,}5$ inç boşluk bırakılacak. Boşluklar dışında kalan alanın en büyük olması için posterin genişliği kaç inç olmalıdır? Sonucunuzu gerekçelendirin.",
   "steps": [
    "Genişlik $w$, yükseklik $h$; $wh=200\\Rightarrow h=\\frac{200}w$. Baskı alanının boyutları $w-2$ ve $h-3{,}5$'tir.",
    "**Aralık:** $w>2$ ve $h>3{,}5\\Rightarrow w<\\frac{200}{3{,}5}=\\frac{400}7$. Yani $2<w<\\frac{400}7$.",
    "**Amaç fonksiyonu:**\n$$A(w)=(w-2)\\left(\\frac{200}w-3{,}5\\right)=207-3{,}5w-\\frac{400}w.$$",
    "**Türev:** $A'(w)=-3{,}5+\\dfrac{400}{w^2}=0\\Rightarrow w^2=\\dfrac{400}{3{,}5}=\\dfrac{800}7$, $w=\\sqrt{\\dfrac{800}7}\\approx10{,}69$. Aralığın içinde ✓.",
    "**Neden mutlak maksimum?** Aralık açık olduğu için uç değer karşılaştırması yapılamaz. İşarete bakılır: $w$ bu değerden küçükken $A'>0$, büyükken $A'<0$. $A$ önce artıp sonra azaldığından tek kritik nokta mutlak maksimumdur. ($A''=-\\frac{800}{w^3}<0$ da aynı sonucu verir.)",
    "Yükseklik $h=\\frac{200}w\\approx18{,}71$ inç.\n\n**Tuzak:** Yan boşlukları bir kez çıkarmak ($w-1$). Boşluk iki yandadır: $w-2$; dikeyde $2+1{,}5=3{,}5$."
   ],
   "answer": "$w=\\sqrt{800/7}\\approx10{,}69$ inç."
  },
  {
   "id": "MAT1-F-S40",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 40,
   "title": "Dikdörtgenin tabanındaki noktadan görülen en büyük açı",
   "topic": "Ters trigonometrik fonksiyonla optimizasyon",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Toronto · MAT186H1F Calculus I, 2014 Güz Term Test 2, Soru 8",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov14.pdf#page=9"
   },
   "prompt": "Genişliği $4$, yüksekliği $3$ olan bir dikdörtgenin alt kenarı üzerinde, sol alt köşeden $x$ uzaklıkta bir nokta alınıyor. Bu noktadan üst iki köşeye çizilen doğru parçaları arasındaki açı $\\theta$ olsun. $\\theta$'yı en büyük yapan $x$ değerini bulun ve çözümünüzü açıklayın.",
   "steps": [
    "**Açıyı parçala:** Noktanın solundaki eğik parçanın tabanla yaptığı açı $\\alpha$, sağındakinin $\\beta$ olsun. $\\alpha+\\theta+\\beta=\\pi$ olduğundan $\\theta$'yı büyütmek $\\alpha+\\beta$'yı küçültmektir.",
    "Dik üçgenlerden $\\tan\\alpha=\\frac3x$, $\\tan\\beta=\\frac3{4-x}$. $0<x<4$ için\n$$\\theta(x)=\\pi-\\arctan\\frac3x-\\arctan\\frac3{4-x}.$$",
    "**Türev** ($\\left(\\arctan\\frac3x\\right)'=\\frac{1}{1+9/x^2}\\cdot\\left(-\\frac3{x^2}\\right)=-\\frac{3}{x^2+9}$):\n$$\\theta'(x)=\\frac{3}{x^2+9}-\\frac{3}{(4-x)^2+9}.$$",
    "$\\theta'=0\\iff x^2=(4-x)^2\\iff x=2$.",
    "**İşaret:** $x<2$ iken $x^2<(4-x)^2$, ilk kesir büyüktür, $\\theta'>0$; $x>2$'de $\\theta'<0$. Tek kritik nokta, artandan azalana geçiş: **mutlak maksimum**.",
    "En büyük açı: $\\theta(2)=\\pi-2\\arctan\\frac32\\approx1{,}176$ rad ($\\approx67{,}4^\\circ$). Uçlarda $\\theta\\to\\frac\\pi2-\\arctan\\frac34\\approx0{,}927$ rad, daha küçük ✓.\n\n**Tuzak:** \"Simetriden orta nokta\" demek doğru **adayı** verir ama maksimum olduğunu kanıtlamaz; simetri noktası minimum da olabilirdi. İşaret incelemesi gerekir. Ayrıca $\\arctan\\frac3x$'in türevinde iç türev $-\\frac3{x^2}$'yi unutma."
   ],
   "answer": "$x=2$.",
   "notes": [
    "Not: Kaynakta soru şekille verilmiş; şekil burada sözle anlatıldı."
   ]
  },
  {
   "id": "MAT1-F-S41",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 41,
   "title": "$f(x)=\\dfrac{30\\ln x}{x^2}$ grafiği",
   "topic": "Logaritmalı eğri çizimi",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Toronto · MAT186H1F Calculus I, 2014 Güz Term Test 2, Soru 2",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov14.pdf#page=3"
   },
   "prompt": "$f(x)=\\dfrac{30\\ln x}{x^2}$ için $f$'nin arttığı/azaldığı aralıkları, konkavlığını ve $\\displaystyle\\lim_{x\\to\\infty}f(x)$ limitini bulun. Kritik noktayı, büküm noktasını ve asimptotları işaretleyerek grafiği çizin.",
   "steps": [
    "**Tanım:** $x>0$. $x$-kesişimi $\\ln x=0\\Rightarrow(1,0)$.",
    "**Birinci türev** (bölüm kuralı, $x$ sadeleşir):\n$$f'(x)=30\\cdot\\frac{\\frac1x x^2-2x\\ln x}{x^4}=\\frac{30(1-2\\ln x)}{x^3}.$$\n$x^3>0$; işareti $1-2\\ln x$ belirler. $\\ln x<\\frac12$, yani $0<x<\\sqrt e$'de artan; $x>\\sqrt e$'de azalan.",
    "**Maksimum:** $f(\\sqrt e)=\\dfrac{30\\cdot\\frac12}{e}=\\dfrac{15}e\\approx5{,}52$ (mutlak maksimum).",
    "**İkinci türev:**\n$$f''(x)=30\\cdot\\frac{-\\frac2x x^3-3x^2(1-2\\ln x)}{x^6}=\\frac{30(6\\ln x-5)}{x^4}.$$\n$0<x<e^{5/6}$'da aşağı, $x>e^{5/6}$'da yukarı konkav. **Büküm:** $\\left(e^{5/6},\\dfrac{30\\cdot\\frac56}{e^{5/3}}\\right)=\\left(e^{5/6},\\dfrac{25}{e^{5/3}}\\right)\\approx(2{,}30;\\ 4{,}72)$.",
    "**Asimptotlar:** $x\\to\\infty$'da L'Hôpital: $\\dfrac{30/x}{2x}=\\dfrac{15}{x^2}\\to0$, yatay asimptot $y=0$. $x\\to0^+$'da $\\ln x\\to-\\infty$ ve $\\frac1{x^2}\\to\\infty$, çarpım $-\\infty$; düşey asimptot $x=0$.",
    "**Çizim:** $-\\infty$'dan yükselir, $(1,0)$'ı keser, $(\\sqrt e,\\frac{15}e)$'de tepe yapar, $e^{5/6}$'da bükülür, $y=0$'a üstten yaklaşır.\n\n**Tuzak:** $x\\to0^+$ limitinde L'Hôpital kullanmak. Biçim $\\frac{-\\infty}{0^+}$'dır, belirsiz değildir; sonuç doğrudan $-\\infty$'dur."
   ],
   "answer": "$(0,\\sqrt e)$'de artan, $(\\sqrt e,\\infty)$'da azalan; maks $(\\sqrt e,\\frac{15}e)$; büküm $(e^{5/6},\\frac{25}{e^{5/3}})$; $\\lim_{x\\to\\infty}f=0$; asimptotlar $x=0$, $y=0$."
  },
  {
   "id": "MAT1-F-S42",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 42,
   "title": "$f(x)=\\sqrt[3]{x^3+9x^2}-x$: sivri uç, düşey teğet ve yatay asimptot",
   "topic": "Türevsiz kritik noktalar, tam eğri çizimi",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Toronto · MAT186H1F Calculus I, 2019 Güz Term Test 2, Soru 2",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov19.pdf#page=3"
   },
   "prompt": "$f(x)=(x^3+9x^2)^{1/3}-x$ için şunlar veriliyor:\n$$f'(x)=\\frac{x+6}{x^{1/3}(x+9)^{2/3}}-1,\\qquad f''(x)=\\frac{-18}{x^{4/3}(x+9)^{5/3}}.$$\n\na) $f'(-8)=0$ olduğunu gösterin. $x=-8$'in $f'(x)=0$'ın tek çözümü olduğu bilindiğine göre bütün kritik noktaları bulun.\nb) $f'$ ve $f''$ işaret tablolarını yapın; büküm noktalarını bulun.\nc) $\\displaystyle\\lim_{x\\to\\pm\\infty}f(x)$ limitlerini bulun.\nd) $f$'nin mutlak maksimum ve minimum değerleri nedir?",
   "steps": [
    "**(a)** $f'(-8)=\\dfrac{-2}{(-8)^{1/3}\\cdot1^{2/3}}-1=\\dfrac{-2}{-2}-1=0$ ✓. $f'$, $x=0$ ve $x=-9$'da tanımsızdır ama $f$ bu noktalarda tanımlıdır; ikisi de **kritiktir**. Değerler:\n$$f(-9)=0+9=9,\\qquad f(-8)=\\sqrt[3]{64}+8=12,\\qquad f(0)=0.$$",
    "**(b) $f'$ işareti:** Test noktalarıyla $(-\\infty,-9)$: $+$; $(-9,-8)$: $+$; $(-8,0)$: $-$; $(0,\\infty)$: $+$. ($0^+$'da kesir $+\\infty$, $0^-$'de $-\\infty$'dur.)",
    "**$f''$ işareti:** $x^{4/3}\\ge0$; işareti $-(x+9)^{5/3}$ belirler. $x<-9$: $+$; $(-9,0)$ ve $(0,\\infty)$: $-$.",
    "**Noktaların türü:** $x=-9$: $f'$ işaret değiştirmez, $f''$ değiştirir; $(-9,9)$ düşey teğetli **büküm**. $x=-8$: $+\\to-$, yerel maks. $x=0$: $-\\to+$ ve $f'\\to\\mp\\infty$, **sivri uçlu** yerel min. $x=0$'da $f''$ işaret değiştirmez, büküm değildir.",
    "**(c)** $x\\ne0$ için $f(x)=x\\left[\\left(1+\\frac9x\\right)^{1/3}-1\\right]$, biçim $\\infty\\cdot0$. $s=\\frac1x\\to0$ koy:\n$$\\lim_{s\\to0}\\frac{(1+9s)^{1/3}-1}{s}=\\lim_{s\\to0}\\frac{\\frac13(1+9s)^{-2/3}\\cdot9}{1}=3.$$\n$s\\to0^+$ ve $s\\to0^-$ aynı sonucu verir; $y=3$ iki yönde yatay asimptottur.",
    "**(d)** $f$ soldan $3$'ten başlayıp $12$'ye çıkar, $0$'a iner, tekrar $3$'e yükselir. Mutlak maksimum $f(-8)=12$, mutlak minimum $f(0)=0$.\n\n**Tuzak:** Yalnız $f'=0$'a bakıp $x=-9$ ve $x=0$'ı kaçırmak; mutlak minimum tam da türevin olmadığı $x=0$'dadır. $\\lim f=0$ sanmak da yaygındır: $\\sqrt[3]{x^3+9x^2}\\approx x$ demek farkı yok saymaktır."
   ],
   "answer": "Kritik $x=-9,-8,0$; tek büküm $(-9,9)$; iki limit de $3$; mutlak maks $12$, mutlak min $0$."
  },
  {
   "id": "MAT1-F-S43",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 43,
   "title": "İçine sığan en büyük dikdörtgenin alanı 18 olan yarım daire",
   "topic": "Parametreli (ters) optimizasyon",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Toronto · MAT186H1F Calculus I, 2019 Güz Term Test 2, Soru 7",
    "url": "https://www.math.utoronto.ca/burbulla/detailed/mat186testsandexams/mat186nov19.pdf#page=9"
   },
   "prompt": "Bir yarım dairenin içine, bir kenarı çap üzerinde olan dikdörtgenler çiziliyor. Bu dikdörtgenlerin **en büyüğünün** alanı $18$ olacak şekilde yarım dairenin $r$ yarıçapını belirleyin. Maksimumun gerçekten $18$ olduğunu gerekçelendirin.",
   "steps": [
    "**Soruyu ters çevir:** $r$ sabit bir parametre. Önce maksimum alanı $r$ cinsinden bul, sonra $18$'e eşitle.",
    "Merkez orijinde, sağ üst köşe $(x,y)$, $y=\\sqrt{r^2-x^2}$. Taban $2x$:\n$$A(x)=2x\\sqrt{r^2-x^2},\\qquad0\\le x\\le r.$$",
    "**Kareyle kolaylaştır:** $A\\ge0$ olduğundan $A$ ile $A^2$ aynı yerde maksimumdur.\n$$Q(x)=A^2=4x^2(r^2-x^2)=4r^2x^2-4x^4,\\qquad Q'(x)=8r^2x-16x^3=8x(r^2-2x^2).$$",
    "$(0,r)$ içindeki tek kritik nokta $x=\\frac r{\\sqrt2}$. Uçlarda $Q(0)=Q(r)=0$, içeride $Q>0$; kapalı aralıkta sürekli olduğundan mutlak maksimum buradadır.",
    "**Maksimum alan:**\n$$A_{\\max}=2\\cdot\\frac r{\\sqrt2}\\cdot\\sqrt{r^2-\\frac{r^2}2}=2\\cdot\\frac r{\\sqrt2}\\cdot\\frac r{\\sqrt2}=r^2.$$",
    "$r^2=18\\Rightarrow r=3\\sqrt2$. Dikdörtgenin boyutları $2x=6$ ve $y=3$; alan $18$ ✓.\n\n**Tuzak:** $18$'i en başta yerine koyup $2x\\sqrt{r^2-x^2}=18$ denkleminden $r$'yi türevlemek. Bu, \"alanı $18$ olan bir dikdörtgen\" der; \"**en büyüğü** $18$\" demez. Türev $x$'e göre alınır, $r$ sabittir."
   ],
   "answer": "$r=3\\sqrt2$.",
   "notes": [
    "Not: Sınavın soru ortalaması 3,5/10 olarak verilmiş; testin en zorlanılan sorusu."
   ]
  },
  {
   "id": "MAT1-F-S44",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 44,
   "title": "$f'(x)=(x-4)^3(x+2)^{2/3}$ verilen $f$ için ekstremum ve büküm",
   "topic": "Türev bilgisinden ekstremum ve büküm",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Michigan · Math 115, 2015 Güz Exam 2 (17 Kasım 2015), Soru 2",
    "url": "https://dhsp.math.lsa.umich.edu/exams/115/f15e2.pdf#page=3"
   },
   "prompt": "Tüm reel sayılarda tanımlı $f$ için\n$$f'(x)=(x-4)^3(x+2)^{2/3},\\qquad f''(x)=\\frac{(11x+10)(x-4)^2}{3(x+2)^{1/3}}$$\nveriliyor.\n\na) $f$'nin bütün kritik noktalarını ve yerel ekstremumlarının $x$ değerlerini bulun.\nb) $f$'nin bütün büküm noktalarının $x$ değerlerini bulun.\n\nYanıtlarınızı gerekçelendirin.",
   "steps": [
    "**(a)** $f'$ her yerde tanımlı; $f'=0\\iff x=4$ veya $x=-2$. İki kritik nokta vardır.",
    "**İşaret:** $(x+2)^{2/3}\\ge0$ (bir karenin küp kökü), işareti $(x-4)^3$ belirler:\n$$x<-2:\\ -,\\qquad -2<x<4:\\ -,\\qquad x>4:\\ +.$$",
    "$x=-2$'de işaret değişmez: ekstremum **yok**. $x=4$'te $-\\to+$: **yerel minimum**. Yerel maksimum yoktur.",
    "**(b) Adaylar:** $f''=0\\iff x=-\\frac{10}{11}$ veya $x=4$; $f''$ tanımsız: $x=-2$. $f$ üçünde de süreklidir.",
    "**İşaret tablosu** ($(x-4)^2\\ge0$; işaret $\\frac{11x+10}{(x+2)^{1/3}}$'ten gelir):\n$$x<-2:\\ \\tfrac{-}{-}=+,\\qquad -2<x<-\\tfrac{10}{11}:\\ \\tfrac{-}{+}=-,\\qquad x>-\\tfrac{10}{11}:\\ +\\ (x=4\\text{'ün iki yanında da}).$$",
    "$x=-2$ ve $x=-\\frac{10}{11}$'de işaret değişir: ikisi de **büküm**. $x=4$'te değişmez: büküm değil (zaten yerel minimum).\n\n**Tuzak:** $f''(-2)$ tanımsız diye $-2$'yi atlamak. $f$ orada tanımlı ve süreklidir, konkavlık değişir. Tersi de var: $f''(4)=0$ büküm garantisi değildir."
   ],
   "answer": "(a) Kritik $x=-2,4$; yerel min $x=4$; yerel maks yok. (b) Büküm $x=-2$ ve $x=-\\dfrac{10}{11}$."
  },
  {
   "id": "MAT1-F-S45",
   "exam": "Final",
   "moduleId": "10",
   "module": "Türev testleri ve eğri çizimi",
   "number": 45,
   "title": "$x+y^2=4$ kısıtı altında $x+6y$'nin en büyük değeri",
   "topic": "Kısıtlı optimizasyon, uç noktada maksimum",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek sınav",
   "source": {
    "label": "UC Berkeley · Math 1A (Prof. Paulin), Midterm 2 Practice 2, Soru 5",
    "url": "https://math.berkeley.edu/~apaulin/1AMidterm2%28Practice2%29sol.pdf#page=7"
   },
   "prompt": "$x$ ve $y$ negatif olmayan reel sayılar ve $x+y^2=4$ olmak üzere $x+6y$ ifadesinin alabileceği en büyük değer nedir?",
   "steps": [
    "**Hangi değişkeni yok etmeli?** $x=4-y^2$ kök içermez, onu seç:\n$$g(y)=4-y^2+6y.$$",
    "**Aralık** (en kritik adım): $y\\ge0$ ve $x=4-y^2\\ge0\\Rightarrow0\\le y\\le2$.",
    "$g'(y)=6-2y=0\\Rightarrow y=3$. Bu nokta $[0,2]$ **dışındadır**; aralıkta kritik nokta yoktur.",
    "$[0,2]$'de $g'(y)\\ge2>0$, $g$ artandır. Maksimum sağ uçta:\n$$g(0)=4,\\qquad g(2)=4-4+12=12.$$",
    "$y=2\\Rightarrow x=0$; kısıt sağlanır ✓.\n\n**Tuzak:** $y=3$'ü kabul edip $g(3)=13$ yazmak. O zaman $x=4-9=-5<0$ olur ve koşul bozulur. Aralığı yazmadan türev alma."
   ],
   "answer": "En büyük değer $12$; $(x,y)=(0,2)$'de alınır."
  }
 ]
};
