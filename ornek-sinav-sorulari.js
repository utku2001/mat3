// Bu dosya tools/build-ornek-sinav.js ile ders-kasasi/Örnek Sınav Soruları notlarından üretildi; elle düzenleme.
window.MAT3_ORNEK_SINAV = {
 "course": "MAT3",
 "exams": [
  "1. Vize",
  "2. Vize",
  "Final"
 ],
 "modules": [
  {
   "id": "01",
   "title": "Kutupsal koordinatlar"
  },
  {
   "id": "02",
   "title": "Vektörler ve uzay geometrisi"
  },
  {
   "id": "03",
   "title": "Çok değişkenli limit"
  },
  {
   "id": "04",
   "title": "Kısmi türev ve zincir kuralı"
  },
  {
   "id": "05",
   "title": "Gradyan ve teğet düzlem"
  },
  {
   "id": "06",
   "title": "Maksimum, minimum ve Lagrange"
  },
  {
   "id": "07",
   "title": "İki katlı integraller ve Jakobiyen"
  },
  {
   "id": "08",
   "title": "Kutupsal iki katlı integral ve değişken dönüşümü"
  },
  {
   "id": "09",
   "title": "Üç katlı integraller, silindirik ve küresel koordinatlar"
  },
  {
   "id": "10",
   "title": "Eğrisel integraller ve Green teoremi"
  }
 ],
 "questions": [
  {
   "id": "MAT3-V1-S1",
   "exam": "1. Vize",
   "moduleId": "01",
   "module": "Kutupsal koordinatlar",
   "number": 1,
   "title": "Logaritmik spiralin yay uzunluğu",
   "topic": "Kutupsal yay uzunluğu",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 53, Güz 2003 Vize 1 soru 1",
    "url": "https://math.berkeley.edu/~hutching/teach/53-2008/midterm1-2003.pdf#page=1"
   },
   "prompt": "(a) Kutupsal koordinatlarda $r = e^{2\\theta},\\ 0 \\le \\theta \\le 2\\pi$ ile verilen eğrinin kabaca grafiğini çizin.\n(b) Bu eğrinin uzunluğunu hesaplayın.",
   "steps": [
    "(a) $r$, $\\theta$ arttıkça üstel olarak büyür. $\\theta=0$'da $r=1$ olur ve eğri orijinden uzaklaşarak saat yönünün tersine bir tur döner. Bu bir logaritmik spiraldir. Tur sonunda $r=e^{4\\pi}$ olur.",
    "(b) Kutupsal yay uzunluğu formülünde $r' = 2e^{2\\theta}$ alınır:\n$$L=\\int_0^{2\\pi}\\sqrt{r^2+(r')^2}\\,d\\theta=\\int_0^{2\\pi}\\sqrt{e^{4\\theta}+4e^{4\\theta}}\\,d\\theta=\\sqrt5\\int_0^{2\\pi}e^{2\\theta}\\,d\\theta$$",
    "$$L=\\frac{\\sqrt5}{2}\\left(e^{4\\pi}-1\\right)$$"
   ],
   "answer": "$L=\\dfrac{\\sqrt5}{2}\\,(e^{4\\pi}-1)$"
  },
  {
   "id": "MAT3-V1-S2",
   "exam": "1. Vize",
   "moduleId": "01",
   "module": "Kutupsal koordinatlar",
   "number": 2,
   "title": "$r = 5\\sec\\theta$ ile iki ışın arasındaki alan",
   "topic": "Kutupsal alan",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 53, Güz 2007 Vize 1 soru 1",
    "url": "https://math.berkeley.edu/~hutching/teach/53-2008/midterm1-2007f.pdf#page=1"
   },
   "prompt": "$r = 5\\sec\\theta$, $\\theta=-\\pi/4$ ve $\\theta=\\pi/4$ kutupsal eğrilerinin sınırladığı bölgenin alanını bulun.",
   "steps": [
    "$r=5\\sec\\theta \\iff r\\cos\\theta=5 \\iff x=5$ olduğundan bu eğri düşey bir doğrudur. Bölge, orijinden çıkan $\\theta=\\pm\\pi/4$ ışınlarıyla $x=5$ doğrusunun arasında kalan üçgendir.",
    "Kutupsal alan formülüyle:\n$$A=\\frac12\\int_{-\\pi/4}^{\\pi/4}25\\sec^2\\theta\\,d\\theta=\\frac{25}{2}\\Big[\\tan\\theta\\Big]_{-\\pi/4}^{\\pi/4}=\\frac{25}{2}\\cdot 2=25$$",
    "Kontrol: Üçgenin köşeleri $(0,0)$, $(5,5)$ ve $(5,-5)$'tir. Alan $\\tfrac12\\cdot 10\\cdot 5=25$ çıkar."
   ],
   "answer": "$A=25$"
  },
  {
   "id": "MAT3-V1-S3",
   "exam": "1. Vize",
   "moduleId": "01",
   "module": "Kutupsal koordinatlar",
   "number": 3,
   "title": "Bir doğrunun kutupsal denklemi",
   "topic": "Kartezyen–kutupsal dönüşüm",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UCLA · Math 32A, Bahar 2002 Pratik Vize 1 soru 4",
    "url": "https://www.math.ucla.edu/~shlyakht/32a.2.02s/midterm1/32a-practice-midterm1.pdf#page=6"
   },
   "prompt": "$y = 3x + 1$ doğrusunu kutupsal koordinatlarda veren bir denklem bulun.",
   "steps": [
    "$x=r\\cos\\theta$ ve $y=r\\sin\\theta$ yazılır: $r\\sin\\theta = 3r\\cos\\theta + 1$.",
    "$r(\\sin\\theta-3\\cos\\theta)=1$ olur. Doğru orijinden geçmediği için $\\sin\\theta-3\\cos\\theta\\neq 0$ olan açılarda:\n$$r=\\frac{1}{\\sin\\theta-3\\cos\\theta}$$"
   ],
   "answer": "$r=\\dfrac{1}{\\sin\\theta-3\\cos\\theta}$"
  },
  {
   "id": "MAT3-V1-S4",
   "exam": "1. Vize",
   "moduleId": "01",
   "module": "Kutupsal koordinatlar",
   "number": 4,
   "title": "Gülün bir yaprağının içinde, çemberin dışında kalan alan",
   "topic": "Kutupsal alan, kesişim noktaları",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "Lehigh University · Math 22, Kutupsal koordinatlar pratik sınavı soru 6",
    "url": "https://www.lehigh.edu/~mas906/pex/lu22pex1003-04polar.pdf#page=5"
   },
   "prompt": "$r = 4\\cos(2\\theta)$ eğrisinin bir yaprağının içinde ve $r = 2$ eğrisinin dışında kalan bölgenin alanını bulun.",
   "steps": [
    "Kesişim için $4\\cos 2\\theta = 2$ çözülür: $\\cos 2\\theta=\\tfrac12$, yani $\\theta=\\pm\\pi/6$. Bu açılar $x$ ekseni üzerindeki yaprakta, $-\\pi/4\\le\\theta\\le\\pi/4$ aralığındadır.",
    "Simetriden yararlanarak:\n$$A=\\frac12\\int_{-\\pi/6}^{\\pi/6}\\left(16\\cos^2 2\\theta-4\\right)d\\theta=\\int_0^{\\pi/6}\\left(8+8\\cos4\\theta-4\\right)d\\theta$$",
    "$$A=\\Big[4\\theta+2\\sin4\\theta\\Big]_0^{\\pi/6}=\\frac{2\\pi}{3}+2\\cdot\\frac{\\sqrt3}{2}=\\frac{2\\pi}{3}+\\sqrt3$$"
   ],
   "answer": "$A=\\dfrac{2\\pi}{3}+\\sqrt3$"
  },
  {
   "id": "MAT3-V1-S5",
   "exam": "1. Vize",
   "moduleId": "01",
   "module": "Kutupsal koordinatlar",
   "number": 5,
   "title": "Kardioidin yatay ve düşey teğetleri",
   "topic": "Kutupsal teğet eğimi",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "Lehigh University · Math 22, Kutupsal koordinatlar pratik sınavı soru 7",
    "url": "https://www.lehigh.edu/~mas906/pex/lu22pex1003-04polar.pdf#page=6"
   },
   "prompt": "$r = 1 + \\sin\\theta$ eğrisi üzerinde teğet doğrusunun yatay ya da düşey olduğu noktaları bulun.",
   "steps": [
    "$x=r\\cos\\theta=\\cos\\theta+\\sin\\theta\\cos\\theta$ ve $y=r\\sin\\theta=\\sin\\theta+\\sin^2\\theta$ olur.",
    "Türevler:\n$$\\frac{dy}{d\\theta}=\\cos\\theta(1+2\\sin\\theta),\\qquad \\frac{dx}{d\\theta}=1-\\sin\\theta-2\\sin^2\\theta=-(2\\sin\\theta-1)(\\sin\\theta+1)$$",
    "**Yatay teğet** ($dy/d\\theta=0$, $dx/d\\theta\\ne0$): $\\theta=\\pi/2$ için nokta $(0,2)$'dir. $\\sin\\theta=-\\tfrac12$ için ($\\theta=7\\pi/6$ ve $11\\pi/6$, $r=\\tfrac12$) noktalar $\\left(\\mp\\tfrac{\\sqrt3}{4},-\\tfrac14\\right)$'tür.",
    "**Düşey teğet** ($dx/d\\theta=0$, $dy/d\\theta\\ne0$): $\\sin\\theta=\\tfrac12$ için ($\\theta=\\pi/6$ ve $5\\pi/6$, $r=\\tfrac32$) noktalar $\\left(\\pm\\tfrac{3\\sqrt3}{4},\\tfrac34\\right)$'tür.",
    "$\\theta=3\\pi/2$'de iki türev de sıfırdır; bu nokta kutuptur ($r=0$). $\\theta\\to3\\pi/2$ iken $dy/dx\\approx \\dfrac{-\\cos\\theta}{3(1+\\sin\\theta)}\\to\\pm\\infty$ olur. Yani kardioidin sivri ucunda teğet düşeydir."
   ],
   "answer": "Yatay teğet: $(0,2)$ ve $(\\pm\\sqrt3/4,\\,-1/4)$. Düşey teğet: $(\\pm 3\\sqrt3/4,\\,3/4)$; ayrıca kutupta $(0,0)$ sivri uçta düşey teğet vardır."
  },
  {
   "id": "MAT3-V1-S6",
   "exam": "1. Vize",
   "moduleId": "01",
   "module": "Kutupsal koordinatlar",
   "number": 6,
   "title": "$r = 3+\\cos 3\\theta$ eğrisinde teğet eğimi",
   "topic": "Kutupsal teğet eğimi",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "Lehigh University · Math 22, Kutupsal koordinatlar pratik sınavı soru 8",
    "url": "https://www.lehigh.edu/~mas906/pex/lu22pex1003-04polar.pdf#page=7"
   },
   "prompt": "$r = 3 + \\cos(3\\theta)$ eğrisinin $\\theta = \\pi/2$ noktasındaki teğet doğrusunun eğimini bulun.",
   "steps": [
    "$\\theta=\\pi/2$'de $r=3+\\cos(3\\pi/2)=3$ ve $r'=-3\\sin3\\theta=-3\\sin(3\\pi/2)=3$ olur.",
    "Kutupsal eğim formülü:\n$$\\frac{dy}{dx}=\\frac{r'\\sin\\theta+r\\cos\\theta}{r'\\cos\\theta-r\\sin\\theta}=\\frac{3\\cdot1+3\\cdot0}{3\\cdot0-3\\cdot1}=-1$$"
   ],
   "answer": "$dy/dx=-1$"
  },
  {
   "id": "MAT3-V1-S7",
   "exam": "1. Vize",
   "moduleId": "02",
   "module": "Vektörler ve uzay geometrisi",
   "number": 7,
   "title": "Doğru ile düzlemin kesişimi ve bir vektörün düzleme izdüşümü",
   "topic": "Doğru–düzlem kesişimi, izdüşüm",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UCLA · Math 32A, Güz 2025 Pratik Vize 1 soru 1",
    "url": "https://jsempliner.github.io/Teaching/Math32A2025F/Practice_Midterm.pdf#page=2"
   },
   "prompt": "$P:\\ 2x - 3y + z = 5$ düzlemi ve $\\vec l(t) = (1,2,-4) + t\\,(3,1,2)$ ile parametrelenen $L$ doğrusu veriliyor.\n(a) $L$ doğrusunun $P$ düzlemiyle kesişim noktasını bulun.\n(b) $(3,1,2)$ vektörünün $P$ düzlemine izdüşümünü hesaplayın.",
   "steps": [
    "(a) Doğrunun noktası düzlem denkleminde yerine yazılır: $2(1+3t)-3(2+t)+(-4+2t)=5t-8=5$, buradan $t=\\tfrac{13}{5}$.",
    "Kesişim noktası $\\left(1+\\tfrac{39}{5},\\ 2+\\tfrac{13}{5},\\ -4+\\tfrac{26}{5}\\right)=\\left(\\tfrac{44}{5},\\tfrac{23}{5},\\tfrac65\\right)$'tir. Kontrol: $\\tfrac{88-69+6}{5}=5$ ✓.",
    "(b) Düzlemin normali $\\vec n=(2,-3,1)$, $|\\vec n|^2=14$ ve $\\vec v\\cdot\\vec n=6-3+2=5$'tir. Normal bileşen çıkarılır:\n$$\\vec v_{\\parallel}=\\vec v-\\frac{\\vec v\\cdot\\vec n}{|\\vec n|^2}\\vec n=(3,1,2)-\\frac{5}{14}(2,-3,1)=\\left(\\frac{16}{7},\\frac{29}{14},\\frac{23}{14}\\right)$$",
    "Kontrol: $\\vec v_\\parallel\\cdot\\vec n=\\tfrac{64-87+23}{14}=0$ ✓."
   ],
   "answer": "(a) $\\left(\\tfrac{44}{5},\\tfrac{23}{5},\\tfrac{6}{5}\\right)$; (b) $\\left(\\tfrac{16}{7},\\tfrac{29}{14},\\tfrac{23}{14}\\right)$"
  },
  {
   "id": "MAT3-V1-S8",
   "exam": "1. Vize",
   "moduleId": "02",
   "module": "Vektörler ve uzay geometrisi",
   "number": 8,
   "title": "Uzay üçgeni: alan, düzlem ve bir doğruyla kesişim",
   "topic": "Vektörel çarpım, düzlem denklemi",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1A soru 1",
    "url": "https://people.math.harvard.edu/~auroux/53f17/prac1A.pdf#page=1"
   },
   "prompt": "$P_0(2,1,0)$, $P_1(1,0,1)$ ve $P_2(2,-1,1)$ noktaları veriliyor.\n(a) Köşeleri bu üç nokta olan üçgenin alanını bulun.\n(b) Üç noktayı içeren düzlemin denklemini bulun.\n(c) $\\vec V=\\langle 1,1,1\\rangle$ vektörüne paralel olup $S(-1,0,0)$ noktasından geçen doğrunun bu düzlemle kesişim noktasını bulun.",
   "steps": [
    "$\\overrightarrow{P_0P_1}=\\langle-1,-1,1\\rangle$ ve $\\overrightarrow{P_0P_2}=\\langle0,-2,1\\rangle$ olur.",
    "Vektörel çarpım:\n$$\\overrightarrow{P_0P_1}\\times\\overrightarrow{P_0P_2}=\\begin{vmatrix}\\mathbf i&\\mathbf j&\\mathbf k\\\\-1&-1&1\\\\0&-2&1\\end{vmatrix}=\\langle1,1,2\\rangle$$",
    "(a) Alan $=\\tfrac12|\\langle1,1,2\\rangle|=\\tfrac{\\sqrt6}{2}$.",
    "(b) Normal $\\langle1,1,2\\rangle$ ve $P_0$ noktası kullanılınca $x+y+2z=3$ bulunur. $P_1$ ve $P_2$ de bu denklemi sağlar.",
    "(c) Doğru: $(-1+t,\\ t,\\ t)$. Yerine yazınca $-1+t+t+2t=3$, yani $t=1$; kesişim noktası $(0,1,1)$'dir."
   ],
   "answer": "(a) $\\sqrt6/2$; (b) $x+y+2z=3$; (c) $(0,1,1)$. (Kaynaktaki resmi çözümle aynı.)"
  },
  {
   "id": "MAT3-V1-S9",
   "exam": "1. Vize",
   "moduleId": "02",
   "module": "Vektörler ve uzay geometrisi",
   "number": 9,
   "title": "İki düzlem arasındaki açı ve kesişim doğrusunun doğrultusu",
   "topic": "Düzlemler arası açı, vektörel çarpım",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 53, Güz 2003 Vize 1 soru 5",
    "url": "https://math.berkeley.edu/~hutching/teach/53-2008/midterm1-2003.pdf#page=1"
   },
   "prompt": "(a) $2x + 2y + z = 5$ ve $2x - y - 2z = -1$ düzlemlerinin normal vektörlerini bulun.\n(b) Bu iki düzlem bir $L$ doğrusu boyunca kesişir. Düzlemler hangi açıyla kesişir? (İpucu: Bu açı, iki normal vektör arasındaki açıdır.)\n(c) $L$ doğrusuna teğet bir vektör bulun. (İpucu: Bu vektör iki normale de dik olmalıdır.)",
   "steps": [
    "(a) $\\vec n_1=\\langle2,2,1\\rangle$ ve $\\vec n_2=\\langle2,-1,-2\\rangle$.",
    "(b) $\\vec n_1\\cdot\\vec n_2=4-2-2=0$ olduğundan $\\cos\\theta=0$ ve $\\theta=\\pi/2$ olur; düzlemler diktir.",
    "(c) Doğrultu vektörü:\n$$\\vec n_1\\times\\vec n_2=\\begin{vmatrix}\\mathbf i&\\mathbf j&\\mathbf k\\\\2&2&1\\\\2&-1&-2\\end{vmatrix}=\\langle-3,6,-6\\rangle\\ \\parallel\\ \\langle1,-2,2\\rangle$$"
   ],
   "answer": "(a) $\\langle2,2,1\\rangle$, $\\langle2,-1,-2\\rangle$; (b) $90^\\circ$; (c) $\\langle1,-2,2\\rangle$ (ya da herhangi bir katı)"
  },
  {
   "id": "MAT3-V1-S10",
   "exam": "1. Vize",
   "moduleId": "02",
   "module": "Vektörler ve uzay geometrisi",
   "number": 10,
   "title": "Paralel düzlem, dik doğru ve izdüşüm noktası",
   "topic": "Düzlem/doğru denklemleri, nokta–düzlem uzaklığı",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize (telafi)",
   "source": {
    "label": "Georgia Tech · MATH 2551, Yaz 2025 Vize 1 telafi (C) soru 4",
    "url": "https://sbarone7.math.gatech.edu/ma2551su25_exam1C_makeup.pdf#page=4"
   },
   "prompt": "$P_1$ düzlemi $2x - 2y + z = 1$ denklemiyle veriliyor ve $Q=(1,2,1)$ bir nokta.\n(a) $Q$ noktasını içeren ve $P_1$'e paralel olan $P_2$ düzleminin denklemini bulun.\n(b) $Q$'dan geçen ve iki düzleme de dik olan $\\ell$ doğrusunun denklemini bulun.\n(c) $\\ell$ doğrusunun $P_1$ düzlemini kestiği $R$ noktasını bulun.",
   "steps": [
    "(a) Paralel düzlemlerin normali aynıdır, $\\vec n=\\langle2,-2,1\\rangle$. $Q$ noktasında $2-4+1=-1$ olduğundan $P_2:\\ 2x-2y+z=-1$.",
    "(b) $\\ell(t)=(1+2t,\\ 2-2t,\\ 1+t)$.",
    "(c) $2(1+2t)-2(2-2t)+(1+t)=9t-1=1$, buradan $t=\\tfrac29$ ve $R=\\left(\\tfrac{13}{9},\\tfrac{14}{9},\\tfrac{11}{9}\\right)$.",
    "Not: $|QR|=\\tfrac29|\\vec n|=\\tfrac29\\cdot3=\\tfrac23$ çıkar. Bu, nokta–düzlem uzaklık formülünün verdiği $\\dfrac{|-1-1|}{3}=\\tfrac23$ değeriyle aynıdır. Aynı değer iki paralel düzlem arasındaki uzaklıktır."
   ],
   "answer": "(a) $2x-2y+z=-1$; (b) $\\ell(t)=(1+2t,\\,2-2t,\\,1+t)$; (c) $R=\\left(\\tfrac{13}{9},\\tfrac{14}{9},\\tfrac{11}{9}\\right)$"
  },
  {
   "id": "MAT3-V1-S11",
   "exam": "1. Vize",
   "moduleId": "02",
   "module": "Vektörler ve uzay geometrisi",
   "number": 11,
   "title": "Helis üzerinde verilen yay uzunluğundaki nokta",
   "topic": "Uzay eğrisi yay uzunluğu",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize (telafi)",
   "source": {
    "label": "Georgia Tech · MATH 2550, Güz 2025 Vize 1 telafi (C) soru 3",
    "url": "https://sbarone7.math.gatech.edu/ma2550f25_exam1C_makeup.pdf#page=3"
   },
   "prompt": "$\\vec r(t) = \\langle \\cos t, \\sin t, t\\rangle$ helisi üzerinde, $(1,0,0)$ noktasından başlayıp parametre artış yönünde $\\sqrt2\\,\\pi/2$ uzaklıkta bulunan noktanın koordinatlarını bulun. (İpucu: Uygun bir $t_0$ için $s(t)=\\int_{t_0}^{t}|\\vec r\\,'(\\tau)|\\,d\\tau$ yay uzunluğu parametresini bulun.)",
   "steps": [
    "$(1,0,0)=\\vec r(0)$ olduğundan $t_0=0$ seçilir.",
    "$\\vec r\\,'(t)=\\langle-\\sin t,\\cos t,1\\rangle$ ve $|\\vec r\\,'(t)|=\\sqrt2$ olduğundan $s(t)=\\sqrt2\\,t$ bulunur.",
    "$s=\\sqrt2\\,\\pi/2$ için $t=\\pi/2$ olur ve nokta $\\vec r(\\pi/2)=\\left(0,1,\\tfrac{\\pi}{2}\\right)$'dir."
   ],
   "answer": "$\\left(0,\\,1,\\,\\pi/2\\right)$"
  },
  {
   "id": "MAT3-V1-S12",
   "exam": "1. Vize",
   "moduleId": "03",
   "module": "Çok değişkenli limit",
   "number": 12,
   "title": "Kök içeren fonksiyonun tanım kümesi",
   "topic": "Tanım kümesi",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize (telafi)",
   "source": {
    "label": "Georgia Tech · MATH 2551, Yaz 2025 Vize 1 telafi (C) soru 7",
    "url": "https://sbarone7.math.gatech.edu/ma2551su25_exam1C_makeup.pdf#page=7"
   },
   "prompt": "$f(x,y)=\\dfrac{1}{\\sqrt{9-x^2-y^2}}$ fonksiyonunun tanım kümesini bulun ve $xy$-düzleminde çizin. Sınırın her parçasının tanım kümesine dahil olup olmadığını belirtin.",
   "steps": [
    "Kökün içi negatif olamaz ve payda sıfır olamaz. Bu yüzden $9-x^2-y^2>0$, yani $x^2+y^2<9$ olmalıdır.",
    "Tanım kümesi, merkezi orijinde ve yarıçapı $3$ olan açık disktir. Sınırdaki $x^2+y^2=9$ çemberinde payda sıfır olduğundan çember dahil değildir; çizimde kesikli gösterilir."
   ],
   "answer": "$D=\\{(x,y): x^2+y^2<9\\}$; sınır çemberi dahil değildir."
  },
  {
   "id": "MAT3-V1-S13",
   "exam": "1. Vize",
   "moduleId": "03",
   "module": "Çok değişkenli limit",
   "number": 13,
   "title": "Sadeleştirmeyle limit",
   "topic": "Limit hesabı",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize (telafi)",
   "source": {
    "label": "Georgia Tech · MATH 2550, Güz 2025 Vize 1 telafi (C) soru 6",
    "url": "https://sbarone7.math.gatech.edu/ma2550f25_exam1C_makeup.pdf#page=6"
   },
   "prompt": "Limiti bulun ya da limitin olmadığını gösterin. Kullandığınız yöntemi belirtin.\n$$\\lim_{(x,y)\\to(8,8)}\\frac{x+y-16}{\\sqrt{x+y}-4}$$",
   "steps": [
    "$u=\\sqrt{x+y}$ denirse $x+y-16=u^2-16=(u-4)(u+4)$ olur.",
    "$\\sqrt{x+y}\\ne4$ olan noktalarda kesir $\\sqrt{x+y}+4$'e sadeleşir. Bu fonksiyon $(8,8)$'de süreklidir:\n$$\\lim_{(x,y)\\to(8,8)}\\left(\\sqrt{x+y}+4\\right)=\\sqrt{16}+4=8$$"
   ],
   "answer": "$8$"
  },
  {
   "id": "MAT3-V1-S14",
   "exam": "1. Vize",
   "moduleId": "03",
   "module": "Çok değişkenli limit",
   "number": 14,
   "title": "İki yol testi: $(1,1)$ noktasında limit yok",
   "topic": "İki yol testi",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 53, Güz 2003 Vize 1 soru 2",
    "url": "https://math.berkeley.edu/~hutching/teach/53-2008/midterm1-2003.pdf#page=1"
   },
   "prompt": "Aşağıdaki limitin olmadığını gösterin:\n$$\\lim_{(x,y)\\to(1,1)}\\frac{x+2y-3}{x+y-2}$$",
   "steps": [
    "$y=1$ doğrusu boyunca ($x\\ne1$): $\\dfrac{x-1}{x-1}=1\\to1$.",
    "$x=1$ doğrusu boyunca ($y\\ne1$): $\\dfrac{2y-2}{y-1}=2\\to2$.",
    "İki yol farklı değer verdiği için limit yoktur."
   ],
   "answer": "Limit yoktur (yol limitleri $1$ ve $2$)."
  },
  {
   "id": "MAT3-V1-S15",
   "exam": "1. Vize",
   "moduleId": "03",
   "module": "Çok değişkenli limit",
   "number": 15,
   "title": "Kuvvet fonksiyonlarıyla üç limit",
   "topic": "Sıkıştırma, eğri boyunca yol testi",
   "difficulty": "Zor",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Bilkent Üniversitesi · MATH 102, Bahar 2026 Vize 2 soru 2",
    "url": "https://sertoz.bilkent.edu.tr/courses/math102/2026/Mid02-sol.pdf#page=2"
   },
   "prompt": "Aşağıdaki limitleri hesaplayın.\n\na. $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{x^3y^8}{x^8+y^{12}}$  b. $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{x^2y^9}{x^8+y^{12}}$  c. $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{x^7y^2}{x^8-x^5y^5+y^{12}}$",
   "steps": [
    "**Ortak fikir:** $u=x^8$ ve $v=y^{12}$ olsun; $S=u+v$ denirse $u\\le S$ ve $v\\le S$ olur. $|x|^a|y|^b=u^{a/8}v^{b/12}\\le S^{a/8+b/12}$ olduğundan\n$$\\frac{|x|^a|y|^b}{x^8+y^{12}}\\le S^{\\frac a8+\\frac b{12}-1}$$\nÜs pozitifse ($\\tfrac a8+\\tfrac b{12}>1$) bu ifade $S\\to0$ iken sıfıra gider.",
    "(a) $\\tfrac38+\\tfrac8{12}=\\tfrac{25}{24}>1$. Sınır $S^{1/24}\\to0$ olduğundan sıkıştırmayla limit $0$'dır.",
    "(b) $\\tfrac28+\\tfrac9{12}=1$ olduğu için sıkıştırma işe yaramaz. Paydanın iki terimini eşitleyen $x=t^3,\\ y=t^2$ ($t>0$) eğrisi denenir: $x^8=y^{12}=t^{24}$ ve $\\dfrac{t^6\\,t^{18}}{2t^{24}}=\\tfrac12$ çıkar. $x=0$ ekseni boyunca ise değer $0$'dır. Değerler farklı olduğu için limit yoktur.",
    "(c) Pay ve payda $x^8+y^{12}$'ye bölünür:\n$$\\frac{x^7y^2}{x^8-x^5y^5+y^{12}}=\\frac{\\dfrac{x^7y^2}{x^8+y^{12}}}{1-\\dfrac{x^5y^5}{x^8+y^{12}}}$$\n$x^7y^2$ için $\\tfrac78+\\tfrac2{12}=\\tfrac{25}{24}>1$, $x^5y^5$ için $\\tfrac58+\\tfrac5{12}=\\tfrac{25}{24}>1$ olur. İki oran da $0$'a gider, dolayısıyla limit $\\dfrac{0}{1-0}=0$'dır."
   ],
   "answer": "(a) $0$; (b) limit yoktur; (c) $0$. (Kaynaktaki resmi çözümle aynı; orada hazır bir \"üs toplamı\" kuralı kullanılmış.)"
  },
  {
   "id": "MAT3-V1-S16",
   "exam": "1. Vize",
   "moduleId": "03",
   "module": "Çok değişkenli limit",
   "number": 16,
   "title": "Doğrular boyunca limit var, süreklilik yok",
   "topic": "Süreklilik, yol testi",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Cornell University · MATH 2220, Bahar 2013 Prelim 1 soru 5",
    "url": "https://pi.math.cornell.edu/~gomez/Math2220/Files/PE4.pdf#page=6"
   },
   "prompt": "$$f(x,y)=\\begin{cases}1, & x>0 \\text{ ve } y>\\sqrt{x}\\\\ 0, & \\text{diğer durumlarda}\\end{cases}$$\n(a) Orijinden geçen her $y=mx$ doğrusu boyunca $(x,y)\\to(0,0)$ iken $f(x,y)$'nin limitini hesaplayın.\n(b) $f$, $(0,0)$ noktasında sürekli midir? Kanıtlayın ya da çürütün. (İpucu: $f$'nin $0$ ve $1$ olduğu bölgeleri çizin.)",
   "steps": [
    "(a) $m\\le0$ ise doğru üzerinde $x>0$ için $y=mx\\le0<\\sqrt x$ olur, yani $f=0$. $x\\le0$ için de tanım gereği $f=0$'dır.",
    "$m>0$ ise $x>0$ için $mx>\\sqrt x\\iff\\sqrt x>\\tfrac1m\\iff x>\\tfrac1{m^2}$ olur. $0<x\\le 1/m^2$ aralığında $f=0$'dır. Düşey doğru $x=0$ üzerinde de $f=0$'dır.",
    "Orijinin yakınında her doğru üzerinde $f\\equiv0$ olduğundan her doğru boyunca limit $0$'dır.",
    "(b) $y=2\\sqrt x$ eğrisi ($x>0$) boyunca $2\\sqrt x>\\sqrt x$ olduğundan $f=1$ olur ve limit $1\\ne f(0,0)=0$ çıkar. $f$, $(0,0)$'da sürekli değildir. Bu örnek, bütün doğrular boyunca aynı limiti bulmanın limitin varlığını kanıtlamadığını gösterir."
   ],
   "answer": "(a) Her doğru boyunca $0$; (b) sürekli değil ($y=2\\sqrt x$ boyunca limit $1$)."
  },
  {
   "id": "MAT3-V1-S17",
   "exam": "1. Vize",
   "moduleId": "04",
   "module": "Kısmi türev ve zincir kuralı",
   "number": 17,
   "title": "Harmonik olma koşulu",
   "topic": "İkinci mertebe kısmi türevler",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Bilkent Üniversitesi · MATH 102, Bahar 2026 Vize 2 soru 1",
    "url": "https://sertoz.bilkent.edu.tr/courses/math102/2026/Mid02-sol.pdf#page=1"
   },
   "prompt": "Açık bir $D$ kümesindeki her $(x,y)$ için $f_{xx}+f_{yy}=0$ sağlanıyorsa $f(x,y)$'ye $D$ üzerinde harmonik denir. $f(x,y)=xy\\,(x^2+y^2)^c$ fonksiyonunu $D=\\{(x,y):(x,y)\\ne(0,0)\\}$ üzerinde harmonik yapan bütün $c$ sabitlerini bulun.",
   "steps": [
    "$f_x=y(x^2+y^2)^c+2c\\,x^2y\\,(x^2+y^2)^{c-1}$.",
    "Bir kez daha türev alınınca:\n$$f_{xx}=6c\\,xy(x^2+y^2)^{c-1}+4c(c-1)\\,x^3y\\,(x^2+y^2)^{c-2}$$",
    "Simetriden $f_{yy}=6c\\,xy(x^2+y^2)^{c-1}+4c(c-1)\\,xy^3(x^2+y^2)^{c-2}$ bulunur.",
    "Toplarken $x^3y+xy^3=xy(x^2+y^2)$ kullanılır:\n$$f_{xx}+f_{yy}=\\big(12c+4c(c-1)\\big)xy(x^2+y^2)^{c-1}=4c(c+2)\\,xy\\,(x^2+y^2)^{c-1}$$",
    "Bunun $D$'nin her noktasında sıfır olması için $c(c+2)=0$ gerekir. (Kontrol: Kutupsal yazımla $f=\\tfrac12r^{2c+2}\\sin2\\theta$ olur ve $\\Delta(r^n\\sin2\\theta)=(n^2-4)r^{n-2}\\sin2\\theta$ formülüyle aynı sonuç çıkar.)"
   ],
   "answer": "$c=0$ veya $c=-2$"
  },
  {
   "id": "MAT3-V1-S18",
   "exam": "1. Vize",
   "moduleId": "04",
   "module": "Kısmi türev ve zincir kuralı",
   "number": 18,
   "title": "Parçalı tanımlı fonksiyonda tanımla kısmi türev",
   "topic": "Tanımla kısmi türev, süreklilik, diferansiyellenebilirlik",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Cornell University · MATH 2220, Bahar 2013 Prelim 1 soru 1",
    "url": "https://pi.math.cornell.edu/~gomez/Math2220/Files/PE4.pdf#page=2"
   },
   "prompt": "$$f(x,y)=\\begin{cases}\\dfrac{x}{\\sqrt{x^2+y^2}}, & (x,y)\\ne(0,0)\\\\[2mm] 0, & (x,y)=(0,0)\\end{cases}$$\n(a) $f$'nin sürekli olduğu noktaların kümesini bulun.\n(b) Kısmi türevleri var oldukları yerlerde hesaplayın.\n(c) Kısmi türevler $\\mathbb R^2$'nin her noktasında sürekli midir?",
   "steps": [
    "(a) $(0,0)$ dışında $f$, paydası sıfır olmayan sürekli fonksiyonların bölümü olduğu için süreklidir. Orijinde $y=0,\\ x>0$ boyunca $f=1$, $x=0$ boyunca $f=0$ olur. Limit yoktur ve $f$ yalnızca orijinde süreksizdir.",
    "(b) $(x,y)\\ne(0,0)$ için:\n$$f_x=\\frac{y^2}{(x^2+y^2)^{3/2}},\\qquad f_y=-\\frac{xy}{(x^2+y^2)^{3/2}}$$",
    "Orijinde tanım kullanılır:\n$$f_x(0,0)=\\lim_{h\\to0}\\frac{h/|h|-0}{h}=\\lim_{h\\to0}\\frac{1}{|h|}=\\infty$$\nBu limit yoktur. Öte yandan $f_y(0,0)=\\lim_{h\\to0}\\dfrac{0-0}{h}=0$'dır.",
    "(c) Hayır. $f_x$ orijinde tanımlı bile değildir. Kısmi türevler her yerde sürekli olsaydı $f$ diferansiyellenebilir, dolayısıyla sürekli olurdu; oysa $f$ orijinde süreksizdir."
   ],
   "answer": "(a) $\\mathbb R^2\\setminus\\{(0,0)\\}$; (b) yukarıdaki formüller, $f_x(0,0)$ yok, $f_y(0,0)=0$; (c) hayır."
  },
  {
   "id": "MAT3-V1-S19",
   "exam": "1. Vize",
   "moduleId": "04",
   "module": "Kısmi türev ve zincir kuralı",
   "number": 19,
   "title": "Kapalı fonksiyonun kısmi türevleri",
   "topic": "Kapalı türev",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 53, Güz 2003 Vize 1 soru 6",
    "url": "https://math.berkeley.edu/~hutching/teach/53-2008/midterm1-2003.pdf#page=1"
   },
   "prompt": "$z$, $x$ ve $y$'nin bir fonksiyonu olarak $z\\,e^{x+2y+3z}=4$ denklemiyle kapalı biçimde tanımlanıyor. $\\partial z/\\partial x$ ve $\\partial z/\\partial y$'yi $x$, $y$ ve/veya $z$ cinsinden hesaplayın.",
   "steps": [
    "$F(x,y,z)=z\\,e^{x+2y+3z}-4$ ve $E=e^{x+2y+3z}$ olsun. Kısmi türevler: $F_x=zE$, $F_y=2zE$, $F_z=E+3zE=E(1+3z)$.",
    "$$\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}=-\\frac{z}{1+3z},\\qquad \\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}=-\\frac{2z}{1+3z}$$"
   ],
   "answer": "$z_x=-\\dfrac{z}{1+3z}$, $z_y=-\\dfrac{2z}{1+3z}$"
  },
  {
   "id": "MAT3-V1-S20",
   "exam": "1. Vize",
   "moduleId": "04",
   "module": "Kısmi türev ve zincir kuralı",
   "number": 20,
   "title": "Zincir kuralı: $u=y/x$, $v=x^2+y^2$",
   "topic": "Zincir kuralı (ağaç diyagramı)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1B soru 8",
    "url": "https://people.math.harvard.edu/~auroux/53f17/prac1B.pdf#page=2"
   },
   "prompt": "$u=y/x$, $v=x^2+y^2$ ve $w=w(u,v)$ olsun.\n(a) $w_x$ ve $w_y$ kısmi türevlerini $w_u$, $w_v$ (ve $x$, $y$) cinsinden yazın.\n(b) $x w_x + y w_y$ ifadesini $w_u$ ve $w_v$ cinsinden yazın; katsayıları $u$ ve $v$'nin fonksiyonu olarak verin.\n(c) $w=v^5$ ise $x w_x + y w_y$'yi bulun.",
   "steps": [
    "Ağaç diyagramında $w\\to(u,v)\\to(x,y)$ dalları vardır. Gerekli türevler: $u_x=-y/x^2$, $u_y=1/x$, $v_x=2x$, $v_y=2y$.",
    "(a) $$w_x=-\\frac{y}{x^2}\\,w_u+2x\\,w_v,\\qquad w_y=\\frac1x\\,w_u+2y\\,w_v$$",
    "(b) $x w_x+y w_y=\\left(-\\tfrac yx+\\tfrac yx\\right)w_u+2(x^2+y^2)w_v=0\\cdot w_u+2v\\,w_v$.",
    "(c) $w_v=5v^4$ olduğundan $2v\\cdot5v^4=10v^5=10(x^2+y^2)^5$."
   ],
   "answer": "(a) yukarıdaki formüller; (b) $x w_x+y w_y=2v\\,w_v$; (c) $10v^5=10(x^2+y^2)^5$"
  },
  {
   "id": "MAT3-V1-S21",
   "exam": "1. Vize",
   "moduleId": "04",
   "module": "Kısmi türev ve zincir kuralı",
   "number": 21,
   "title": "İki yüzeyin kesişim eğrisinde $dy/dx$",
   "topic": "Toplam diferansiyel, kapalı türev",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1B soru 10",
    "url": "https://people.math.harvard.edu/~auroux/53f17/prac1B.pdf#page=2"
   },
   "prompt": "$x^2 + y^3 - z^4 = 1$ ve $z^3 + zx + xy = 3$ olsun.\n(a) Her iki denklemin toplam diferansiyelini alın.\n(b) İki yüzey, boyunca $y$'nin $x$'in fonksiyonu olduğu bir eğri üzerinde kesişir. $(x,y,z)=(1,1,1)$ noktasında $dy/dx$'i bulun.",
   "steps": [
    "(a) $2x\\,dx+3y^2\\,dy-4z^3\\,dz=0$ ve $(z+y)\\,dx+x\\,dy+(3z^2+x)\\,dz=0$.",
    "(b) $(1,1,1)$ iki denklemi de sağlar ($1+1-1=1$ ve $1+1+1=3$). Bu noktada sistem:\n$$2\\,dx+3\\,dy-4\\,dz=0,\\qquad 2\\,dx+dy+4\\,dz=0$$",
    "İki denklem toplanınca $dz$ yok olur: $4\\,dx+4\\,dy=0$, dolayısıyla $dy/dx=-1$."
   ],
   "answer": "$dy/dx=-1$"
  },
  {
   "id": "MAT3-V1-S22",
   "exam": "1. Vize",
   "moduleId": "05",
   "module": "Gradyan ve teğet düzlem",
   "number": 22,
   "title": "Gradyan, teğet düzlem, lineer yaklaşım ve yönlü türev",
   "topic": "Gradyan, teğet düzlem, lineer yaklaşım, yönlü türev",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1B soru 6",
    "url": "https://people.math.harvard.edu/~auroux/53f17/prac1B.pdf#page=2"
   },
   "prompt": "$f(x,y)=x^2y^2-x$ olsun.\n(a) $(2,1)$ noktasında $\\nabla f$'yi bulun.\n(b) $f$'nin grafiğine $(2,1,2)$ noktasındaki teğet düzlemin denklemini yazın.\n(c) Lineer yaklaşımla $f(1.9,\\,1.1)$ değerini yaklaşık hesaplayın.\n(d) $(2,1)$ noktasında $-\\mathbf i+\\mathbf j$ yönündeki yönlü türevi bulun.",
   "steps": [
    "(a) $\\nabla f=\\langle2xy^2-1,\\ 2x^2y\\rangle$ olduğundan $\\nabla f(2,1)=\\langle3,8\\rangle$.",
    "(b) $z=2+3(x-2)+8(y-1)$, yani $z=3x+8y-12$.",
    "(c) $f(1.9,1.1)\\approx2+3(-0.1)+8(0.1)=2.5$. Gerçek değer $2.4681$'dir.",
    "(d) Birim vektör $\\vec u=\\tfrac1{\\sqrt2}\\langle-1,1\\rangle$ olur ve $D_{\\vec u}f=\\tfrac{-3+8}{\\sqrt2}=\\tfrac{5}{\\sqrt2}$."
   ],
   "answer": "(a) $\\langle3,8\\rangle$; (b) $z=3x+8y-12$; (c) $\\approx2.5$; (d) $5/\\sqrt2$"
  },
  {
   "id": "MAT3-V1-S23",
   "exam": "1. Vize",
   "moduleId": "05",
   "module": "Gradyan ve teğet düzlem",
   "number": 23,
   "title": "Seviye yüzeyine teğet düzlem (1)",
   "topic": "Teğet düzlem",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1A soru 6",
    "url": "https://people.math.harvard.edu/~auroux/53f17/prac1A.pdf#page=2"
   },
   "prompt": "$x^3y + z^2 = 3$ yüzeyine $(-1,1,2)$ noktasındaki teğet düzlemin denklemini bulun.",
   "steps": [
    "$F=x^3y+z^2$ alınınca $\\nabla F=\\langle3x^2y,\\ x^3,\\ 2z\\rangle$ ve $\\nabla F(-1,1,2)=\\langle3,-1,4\\rangle$ olur.",
    "$3(x+1)-(y-1)+4(z-2)=0$, yani $3x-y+4z=4$. Kontrol: $-3-1+8=4$ ✓.",
    "Normal doğru da istenirse: $(-1,1,2)+t\\langle3,-1,4\\rangle$."
   ],
   "answer": "$3x-y+4z=4$"
  },
  {
   "id": "MAT3-V1-S24",
   "exam": "1. Vize",
   "moduleId": "05",
   "module": "Gradyan ve teğet düzlem",
   "number": 24,
   "title": "Seviye yüzeyine teğet düzlem (2)",
   "topic": "Teğet düzlem",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Cornell University · MATH 2220, Bahar 2013 Prelim 1 soru 4",
    "url": "https://pi.math.cornell.edu/~gomez/Math2220/Files/PE4.pdf#page=5"
   },
   "prompt": "$z + 1 = x\\,e^{y}\\cos z$ yüzeyine $(1,0,0)$ noktasındaki teğet düzlemin denklemini bulun.",
   "steps": [
    "Yüzey $F(x,y,z)=xe^y\\cos z-z=1$ seviye yüzeyi olarak yazılır.",
    "Gradyan:\n$$\\nabla F=\\langle e^y\\cos z,\\ xe^y\\cos z,\\ -xe^y\\sin z-1\\rangle,\\qquad \\nabla F(1,0,0)=\\langle1,1,-1\\rangle$$",
    "$1(x-1)+1(y-0)-1(z-0)=0$, yani $x+y-z=1$."
   ],
   "answer": "$x+y-z=1$"
  },
  {
   "id": "MAT3-V1-S25",
   "exam": "1. Vize",
   "moduleId": "05",
   "module": "Gradyan ve teğet düzlem",
   "number": 25,
   "title": "En hızlı artışın verilen yönde olduğu noktalar",
   "topic": "Gradyan, maksimum artış yönü",
   "difficulty": "Zor",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Bilkent Üniversitesi · MATH 102, Bahar 2026 Vize 2 soru 3",
    "url": "https://sertoz.bilkent.edu.tr/courses/math102/2026/Mid02-sol.pdf#page=3"
   },
   "prompt": "$f(x,y,z)=3xy+z^3$ fonksiyonu ve $\\mathbf A=2\\mathbf i+\\mathbf j+2\\mathbf k$ vektörü veriliyor.\n(a) $\\nabla f$'yi hesaplayın.\n$f$'nin en hızlı $\\mathbf A$ yönünde arttığı $P(x,y,z)$ noktalarının kümesi bir $\\mathscr C$ eğrisidir.\n(b) $\\mathscr C$'yi iki silindirin kesişimi $\\mathscr S_1\\cap\\mathscr S_2$ olarak yazın; her silindirin denklemini bulun.\n(c) $\\mathscr C$ için türevlenebilir bir parametrizasyon bulun.\n(d) $\\mathscr C$'ye $P_0(1/8,\\,1/4,\\,1/2)$ noktasındaki teğet doğrunun parametrik denklemlerini bulun.",
   "steps": [
    "(a) $\\nabla f=\\langle3y,\\ 3x,\\ 3z^2\\rangle$.",
    "(b) $f$, $\\nabla f$ yönünde en hızlı artar. Koşul, bir $c>0$ için $\\nabla f=c\\,\\mathbf A$ olmasıdır: $3y=2c$, $3x=c$, $3z^2=2c$.",
    "$c$ yok edilince $y=2x$ ve $z^2=2x$ bulunur. Yani $\\mathscr S_1:\\ x=\\tfrac12z^2$ ve $\\mathscr S_2:\\ y=z^2$. Not: $c>0$ olması için $z\\ne0$ gerekir. $z=0$'da gradyan sıfırdır ve \"en hızlı artış yönü\" tanımsızdır.",
    "(c) $z=t$ alınırsa $\\vec r(t)=\\left\\langle\\tfrac{t^2}{2},\\ t^2,\\ t\\right\\rangle$, $t\\ne0$.",
    "(d) $P_0$ noktası $t=\\tfrac12$'ye karşılık gelir. $\\vec r\\,'(t)=\\langle t,2t,1\\rangle$ olduğundan $\\vec r\\,'(1/2)=\\langle\\tfrac12,1,1\\rangle$ olur. Teğet doğru:\n$$x=\\tfrac18+\\tfrac12 s,\\quad y=\\tfrac14+s,\\quad z=\\tfrac12+s,\\qquad s\\in\\mathbb R$$"
   ],
   "answer": "(a) $\\langle3y,3x,3z^2\\rangle$; (b) $x=z^2/2$ ve $y=z^2$; (c) $\\vec r(t)=\\langle t^2/2,\\,t^2,\\,t\\rangle$; (d) yukarıdaki doğru. (Kaynaktaki resmi çözümle aynı.)"
  },
  {
   "id": "MAT3-V1-S26",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Maksimum, minimum ve Lagrange",
   "number": 26,
   "title": "Parametreye bağlı kritik nokta sınıflandırması",
   "topic": "Kritik nokta, ikinci türev (D) testi",
   "difficulty": "Zor",
   "origin": "Türkiye",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Bilkent Üniversitesi · MATH 102, Bahar 2026 Vize 2 soru 4",
    "url": "https://sertoz.bilkent.edu.tr/courses/math102/2026/Mid02-sol.pdf#page=4"
   },
   "prompt": "$c$ sabitinin her değeri için $f(x,y)=y^2-c^2y+cx^2y$ fonksiyonunun kritik noktalarını bulun ve sınıflandırın.",
   "steps": [
    "Kritik nokta denklemleri: $f_x=2cxy=0$ ve $f_y=2y-c^2+cx^2=0$. İkinci türevler: $f_{xx}=2cy$, $f_{xy}=2cx$, $f_{yy}=2$. Buradan $D=4cy-4c^2x^2$.",
    "**$c\\ne0$:** $x=0$ ise $y=c^2/2$ ve nokta $(0,c^2/2)$ olur; burada $D=2c^3$'tür.\n   - $c>0$: $D>0$ ve $f_{yy}=2>0$ olduğundan **yerel minimum**.\n   - $c<0$: $D<0$ olduğundan **eyer noktası**.",
    "$y=0$ ise $cx^2=c^2$, yani $x^2=c$. Çözüm yalnızca $c>0$ iken vardır: $(\\pm\\sqrt c,0)$. Burada $D=-4c^3<0$ olduğundan bu noktalar **eyer noktasıdır**.",
    "**$c=0$:** $f=y^2$ olur. $x$ ekseni üzerindeki her $(a,0)$ noktası kritiktir ve $f(a,0)=0\\le y^2$ olduğundan hepsi yerel (hatta mutlak) minimumdur. Bu noktalarda $D=0$ çıktığı için test sonuç vermez; doğrudan inceleme gerekir."
   ],
   "answer": "$c>0$: $(0,c^2/2)$ yerel minimum, $(\\pm\\sqrt c,0)$ eyer. $c<0$: $(0,c^2/2)$ eyer. $c=0$: $x$ eksenindeki her nokta (non-strict) yerel minimum."
  },
  {
   "id": "MAT3-V1-S27",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Maksimum, minimum ve Lagrange",
   "number": 27,
   "title": "Paraboloid altındaki en büyük kutu (3 değişkenli Lagrange)",
   "topic": "Lagrange çarpanları (3 değişken)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1A soru 8",
    "url": "https://people.math.harvard.edu/~auroux/53f17/prac1A.pdf#page=2"
   },
   "prompt": "Birinci bölgeye bir dikdörtgenler prizması yerleştiriliyor: bir köşesi orijinde, orijine komşu üç yüzü koordinat düzlemlerinde. Karşı köşe $P(x,y,z)$, $x^2+y^2+z=1$ paraboloidi üzerinde olmak zorunda. Hangi $P$ noktası en büyük hacimli kutuyu verir?",
   "steps": [
    "$V=xyz$, $x,y,z>0$ koşuluyla ve $g=x^2+y^2+z=1$ kısıtı altında maksimize edilecek.",
    "Lagrange denklemleri $\\nabla V=\\lambda\\nabla g$: $yz=2\\lambda x$, $xz=2\\lambda y$, $xy=\\lambda$.",
    "İlk iki denklem bölünürse $y/x=x/y$, yani $x=y$ (pozitif değerler) çıkar. Üçüncüden $\\lambda=x^2$, ilkinden $z=2\\lambda=2x^2$ bulunur.",
    "Kısıtta yerine yazınca $x^2+x^2+2x^2=1$, buradan $x=\\tfrac12$, $y=\\tfrac12$, $z=\\tfrac12$ ve $V=\\tfrac18$.",
    "Sınırda (herhangi bir koordinat $0$ olduğunda) $V=0$'dır ve bölge kapalı-sınırlıdır. Bulunan iç nokta bu yüzden mutlak maksimumdur."
   ],
   "answer": "$P=\\left(\\tfrac12,\\tfrac12,\\tfrac12\\right)$, $V_{\\max}=\\tfrac18$"
  },
  {
   "id": "MAT3-V1-S28",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Maksimum, minimum ve Lagrange",
   "number": 28,
   "title": "Kritik nokta ve birinci bölgede mutlak maksimum",
   "topic": "D testi, sınırlı olmayan bölgede mutlak ekstremum",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Örnek/pratik sınav",
   "source": {
    "label": "UC Berkeley · Math 53 (D. Auroux), Güz 2017 Pratik Vize 1B soru 7",
    "url": "https://people.math.harvard.edu/~auroux/53f17/prac1B.pdf#page=2"
   },
   "prompt": "(a) $w=-3x^2-4xy-y^2-12y+16x$ fonksiyonunun kritik noktalarını bulun ve her birinin türünü belirtin.\n(b) Birinci bölgede ($x\\ge0,\\ y\\ge0$) $w$'nin en büyük olduğu noktayı bulun. Cevabınızı gerekçelendirin.",
   "steps": [
    "(a) $w_x=-6x-4y+16=0$ ve $w_y=-4x-2y-12=0$. İkinciden $y=-2x-6$ elde edilir; birincide yerine yazınca $2x+40=0$ bulunur. Kritik nokta $(-20,34)$'tür.",
    "$w_{xx}=-6$, $w_{yy}=-2$, $w_{xy}=-4$ olduğundan $D=12-16=-4<0$ ve nokta **eyer noktasıdır**.",
    "(b) Kritik nokta birinci bölgede değildir, bu yüzden maksimum sınırda aranır. Bölgede $-3x^2-4xy-y^2\\le0$ ve ikinci derece terimler baskın olduğundan $w\\to-\\infty$ olur; maksimum vardır ve sınırdadır.",
    "$y=0$ kenarında $w=-3x^2+16x$ olur. Maksimum $x=\\tfrac83$'te ve değeri $\\tfrac{64}{3}$'tür.",
    "$x=0$ kenarında $w=-y^2-12y\\le0$ olur; maksimum $(0,0)$'da ve değeri $0$'dır."
   ],
   "answer": "(a) $(-20,34)$ eyer noktası; (b) maksimum $\\left(\\tfrac83,0\\right)$ noktasında, $w=\\tfrac{64}{3}$."
  },
  {
   "id": "MAT3-V1-S29",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Maksimum, minimum ve Lagrange",
   "number": 29,
   "title": "27 m² kartondan kapaksız kutu",
   "topic": "Kısıtlı optimizasyon (yerine koyma veya Lagrange)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Cornell University · MATH 2220, Bahar 2013 Prelim 1 soru 6",
    "url": "https://pi.math.cornell.edu/~gomez/Math2220/Files/PE4.pdf#page=7"
   },
   "prompt": "Kapağı olmayan (5 yüzlü) dikdörtgenler prizması biçiminde bir kutu $27\\ \\text{m}^2$ kartondan yapılıyor. Mümkün olan en büyük hacmi bulmak istiyoruz.\n(a) Problemi çözülebilir bir maksimizasyon problemi olarak kurun.\n(b) Çözün.",
   "steps": [
    "(a) Boyutlar $l,w,h>0$ olsun. Kısıt $lw+2lh+2wh=27$, amaç $V=lwh$'yi maksimize etmektir.",
    "(b) Lagrange denklemleri: $wh=\\lambda(w+2h)$, $lh=\\lambda(l+2h)$, $lw=\\lambda(2l+2w)$.",
    "İlk ikisinden $\\lambda=\\dfrac{wh}{w+2h}=\\dfrac{lh}{l+2h}$ olur; içler dışlar çarpımından $2h^2(w-l)=0$, yani $l=w$ bulunur.",
    "Üçüncüde $l=w$ yazılırsa $l^2=4\\lambda l$, yani $\\lambda=l/4$. İlkinde yerine konunca $lh=\\tfrac l4(l+2h)$, buradan $h=l/2$.",
    "Kısıtta yerine yazınca $l^2+l^2+l^2=27$, yani $l=w=3$ ve $h=\\tfrac32$ olur. Hacim $V=\\tfrac{27}{2}$'dir. Kenarlar sıfıra giderken $V\\to0$ olduğundan bu değer maksimumdur."
   ],
   "answer": "$3\\times3\\times\\tfrac32$ boyutlarında, $V_{\\max}=\\tfrac{27}{2}\\ \\text{m}^3$. (Kaynakta $h$ yok edilerek iki değişkenli kritik nokta yoluyla aynı sonuç bulunuyor.)"
  },
  {
   "id": "MAT3-V1-S30",
   "exam": "1. Vize",
   "moduleId": "06",
   "module": "Maksimum, minimum ve Lagrange",
   "number": 30,
   "title": "Kritik noktaları bulma ve sınıflandırma",
   "topic": "Yerel ekstremum ve ikinci türev testi",
   "difficulty": "Orta",
   "origin": "YTÜ",
   "kind": "Ders içi örnek (tahta)",
   "source": {
    "label": "YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü",
    "url": null
   },
   "prompt": "$f(x,y) = x(x^2 + y^2 - 1)$ fonksiyonunun kritik noktalarını bulunuz ve sınıflandırınız.",
   "steps": [
    "**Yöntemi seç ve ifadeyi aç** — $f$ tüm $\\mathbb{R}^2$ üzerinde pürüzsüz bir polinom olduğundan yerel ekstremum adayları yalnızca birinci kısmi türevlerin aynı anda sıfırlandığı kritik noktalarda çıkar; bu noktaları sınıflandırmak için ikinci türev testi uygulanır. Önce parantezi açarak türev almayı sadeleştir.\n$$f(x,y) = x^3 + xy^2 - x$$",
    "**Birinci kısmi türevleri sıfıra eşitleyip kritik noktaları bul** — Teğet düzlemin yatay olduğu adayları bulmak için $f_x = 0$ ve $f_y = 0$ sistemini kur; çarpım halindeki $f_y = 2xy = 0$ denkleminden başlamak çözümü $x = 0$ ve $y = 0$ olarak iki temiz dala ayırır.\n$$f_x(x,y) = 3x^2 + y^2 - 1 = 0, \\qquad f_y(x,y) = 2xy = 0$$\n$$x = 0 \\implies y^2 - 1 = 0 \\implies (0,-1),\\ (0,1)$$\n$$y = 0 \\implies 3x^2 - 1 = 0 \\implies \\left(-\\frac{1}{\\sqrt{3}}, 0\\right),\\ \\left(\\frac{1}{\\sqrt{3}}, 0\\right)$$",
    "**İkinci kısmi türevleri hesapla** — Her kritik noktanın civarında yüzeyin yukarı mı, aşağı mı, yoksa iki yönde zıt mı büküldüğünü ölçmek için $A = f_{xx}$, $B = f_{xy}$ ve $C = f_{yy}$ ifadelerini çıkar.\n$$A = f_{xx} = 6x, \\qquad B = f_{xy} = 2y, \\qquad C = f_{yy} = 2x$$",
    "**Her kritik noktada $B^2 - AC$ işaretini inceleyip sınıflandır** — $B^2 - AC > 0$ eyer noktası, $B^2 - AC < 0$ ise yerel ekstremum verir; ekstremumun maksimum mu minimum mu olduğunu $A = f_{xx}$ işareti belirler.\n$$(0,\\pm 1): \\ A = 0,\\ B = \\pm 2,\\ C = 0 \\implies B^2 - AC = 4 > 0$$\n$$\\left(-\\frac{1}{\\sqrt{3}}, 0\\right): \\ A = -\\frac{6}{\\sqrt{3}},\\ B = 0,\\ C = -\\frac{2}{\\sqrt{3}} \\implies B^2 - AC = 0 - \\frac{12}{3} = -4 < 0,\\quad A < 0$$\n$$\\left(\\frac{1}{\\sqrt{3}}, 0\\right): \\ A = \\frac{6}{\\sqrt{3}},\\ B = 0,\\ C = \\frac{2}{\\sqrt{3}} \\implies B^2 - AC = 0 - \\frac{12}{3} = -4 < 0,\\quad A > 0$$",
    "**Neden böyle?** — Birinci kısmi türevlerin sıfırlanması yalnızca yüzeyin o noktada yatay teğet düzleme sahip olduğunu gösterir, tepede mi çukurda mı yoksa geçitte mi olduğumuzu söylemez. İkinci türevlerden kurulan $B^2 - AC$ ifadesi (Hessian determinantının eksilisi) eğriliklerin yönünü ölçer: $B^2 - AC < 0$ tüm yönlerde aynı tarafa bükülen bir çanak, $B^2 - AC > 0$ ise bir yönde yukarı diğer yönde aşağı bükülen bir eyer geometrisi demektir.",
    "**Sık yapılan hata** — $2xy = 0$ denkleminden yalnızca bir dalı ($x = 0$ veya $y = 0$) çözüp dört kritik noktadan ikisini kaçırmak çok yaygındır. Ayrıca ders notundaki $B^2 - AC$ kuralı ile bazı kitaplardaki $AC - B^2$ kuralının işaretlerini karıştırıp eyer noktasıyla yerel ekstremumu ters yazmamaya dikkat et."
   ],
   "answer": "$(0,-1)$ ve $(0,1)$ eyer noktası; $\\left(-\\frac{1}{\\sqrt{3}}, 0\\right)$ yerel maksimum; $\\left(\\frac{1}{\\sqrt{3}}, 0\\right)$ yerel minimumdur."
  },
  {
   "id": "MAT3-V2-S1",
   "exam": "2. Vize",
   "moduleId": "07",
   "module": "İki katlı integraller ve Jakobiyen",
   "number": 1,
   "title": "Dikdörtgen üzerinde işaret değiştiren fonksiyonun hacmi",
   "topic": "Dikdörtgen bölgede iki katlı integral, hacim",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Johns Hopkins · Calculus III, Fall 2008 Exam 2 soru 2",
    "url": "https://math.jhu.edu/~wsw/F08/EXAM2/exam2.pdf#page=2"
   },
   "prompt": "$f(x,y)=xy$ fonksiyonunun grafiği ile $xy$-düzlemi arasında, $0\\le x\\le 1,\\ -1\\le y\\le 1$ bölgesi üzerinde kalan hacmi hesaplayın.",
   "steps": [
    "Dikkat: $y<0$ iken $xy<0$ olur. Hacim pozitif bir büyüklüktür, bu yüzden $|xy|$ integre edilir. Doğrudan $\\iint xy\\,dA$ hesaplanırsa sonuç $0$ çıkar ve bu yanlıştır.",
    "Simetri nedeniyle:\n$$V=\\int_0^1\\!\\int_{-1}^{1}|xy|\\,dy\\,dx = 2\\int_0^1 x\\,dx\\int_0^1 y\\,dy = 2\\cdot\\tfrac12\\cdot\\tfrac12$$"
   ],
   "answer": "$V=\\tfrac12$"
  },
  {
   "id": "MAT3-V2-S2",
   "exam": "2. Vize",
   "moduleId": "07",
   "module": "İki katlı integraller ve Jakobiyen",
   "number": 2,
   "title": "Üçgen üzerinde ortalama değer",
   "topic": "Tip I bölge, ortalama değer",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Kentucky · MA 213, Fall 2017 Exam 3 soru 2",
    "url": "https://www.ms.uky.edu/~ma213/213-f18/_assets/old-exams/MA213_F17_Exam_3.pdf#page=2"
   },
   "prompt": "$f(x,y)=xy$ fonksiyonunun köşeleri $(0,0)$, $(1,0)$ ve $(1,3)$ olan üçgen üzerindeki ortalama değerini bulun.",
   "steps": [
    "Üçgeni Tip I bölge olarak yazın: $0\\le x\\le 1,\\ 0\\le y\\le 3x$. Alan $A=\\tfrac12\\cdot1\\cdot3=\\tfrac32$.",
    "İntegral:\n$$\\iint_D xy\\,dA=\\int_0^1 x\\cdot\\frac{(3x)^2}{2}\\,dx=\\frac92\\int_0^1 x^3\\,dx=\\frac98$$",
    "Ortalama değer $\\dfrac{1}{A}\\iint_D f\\,dA=\\dfrac{9/8}{3/2}$."
   ],
   "answer": "$f_{\\text{ort}}=\\tfrac34$"
  },
  {
   "id": "MAT3-V2-S3",
   "exam": "2. Vize",
   "moduleId": "07",
   "module": "İki katlı integraller ve Jakobiyen",
   "number": 3,
   "title": "Sırayı değiştirerek $\\int\\!\\!\\int \\frac{\\cos y}{y}$",
   "topic": "İntegrasyon sırasını değiştirme",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 53, Spring 2007 Midterm 2 soru 3",
    "url": "https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf#page=1"
   },
   "prompt": "Aşağıdaki ardışık integrali hesaplayın:\n$$\\int_0^1\\int_x^1 \\frac{\\cos y}{y}\\,dy\\,dx$$",
   "steps": [
    "$\\cos y/y$ fonksiyonunun elementer bir ters türevi yoktur, bu yüzden integrasyon sırası değiştirilmelidir.",
    "Bölge $0\\le x\\le y\\le 1$ üçgenidir. Bunu $0\\le y\\le 1,\\ 0\\le x\\le y$ olarak yazın.",
    "$$\\int_0^1\\int_0^y \\frac{\\cos y}{y}\\,dx\\,dy=\\int_0^1 \\frac{\\cos y}{y}\\cdot y\\,dy=\\int_0^1\\cos y\\,dy$$"
   ],
   "answer": "$\\sin 1$"
  },
  {
   "id": "MAT3-V2-S4",
   "exam": "2. Vize",
   "moduleId": "07",
   "module": "İki katlı integraller ve Jakobiyen",
   "number": 4,
   "title": "Bölgeyi çiz, sırayı ters çevir, hesapla",
   "topic": "Tip I/II bölge, sıra değiştirme",
   "difficulty": "Orta",
   "origin": "Türkiye",
   "kind": "Quiz",
   "source": {
    "label": "Bilkent Üniversitesi · MATH 102, Bahar 2026 Quiz 11 (Bölüm 10) soru 1",
    "url": "https://sertoz.bilkent.edu.tr/courses/math102/2026/Quiz11-Sec10-sol.pdf#page=1"
   },
   "prompt": "$\\displaystyle\\int_0^1\\int_{y^{1/3}}^{1} y^2 e^{x^{10}}\\,dx\\,dy$ integrali veriliyor.\n(a) İntegrasyon bölgesini çizin.\n(b) İntegrali ters sırada kurun.\n(c) İntegrali hesaplayın.",
   "steps": [
    "Bölge: $0\\le y\\le 1$ ve $y^{1/3}\\le x\\le 1$. Bu, $x\\ge y^{1/3}$ yani $y\\le x^3$ demektir. Bölge $y=x^3$ eğrisinin altında, $0\\le x\\le 1$ aralığında kalır (Tip I).",
    "Ters sıra:\n$$\\int_0^1\\int_0^{x^3} y^2 e^{x^{10}}\\,dy\\,dx$$",
    "İç integral $\\tfrac13 x^9 e^{x^{10}}$ olur. Ardından $u=x^{10}$ dönüşümüyle:\n$$\\frac13\\int_0^1 x^9e^{x^{10}}\\,dx=\\frac13\\cdot\\frac1{10}\\left[e^{x^{10}}\\right]_0^1$$"
   ],
   "answer": "$\\dfrac{e-1}{30}\\approx 0{,}057$ (kaynaktaki çözüm anahtarıyla aynı)"
  },
  {
   "id": "MAT3-V2-S5",
   "exam": "2. Vize",
   "moduleId": "07",
   "module": "İki katlı integraller ve Jakobiyen",
   "number": 5,
   "title": "Ters türevi olmayan integrali sırayı değiştirerek hesaplama",
   "topic": "İntegrasyon sırasını değiştirme",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Harvard · Math 21a, Summer 2024 Second Hourly soru 8",
    "url": "https://people.math.harvard.edu/~knill/teaching/summer2024/hourly2/mid2sol.pdf#page=14"
   },
   "prompt": "Aşağıdaki iki katlı integrali hesaplayın:\n$$\\int_0^1\\int_{-y^{1/4}}^{\\,y^{1/4}} e^{\\,x-x^5/5}\\,dx\\,dy$$",
   "steps": [
    "Bölge: $0\\le y\\le 1$ ve $|x|\\le y^{1/4}$. Bu, $x^4\\le y$ demektir. Dolayısıyla $-1\\le x\\le 1,\\ x^4\\le y\\le 1$.",
    "Sırayı değiştirin:\n$$\\int_{-1}^{1}\\int_{x^4}^{1} e^{x-x^5/5}\\,dy\\,dx=\\int_{-1}^{1}(1-x^4)\\,e^{x-x^5/5}\\,dx$$",
    "$u=x-x^5/5$ dönüşümüyle $du=(1-x^4)\\,dx$ olur. $x=\\pm1$ için $u=\\pm\\tfrac45$.\n$$\\int_{-4/5}^{4/5}e^u\\,du=e^{4/5}-e^{-4/5}$$"
   ],
   "answer": "$e^{4/5}-e^{-4/5}=2\\sinh(4/5)$ (kaynaktaki çözümle aynı)"
  },
  {
   "id": "MAT3-V2-S6",
   "exam": "2. Vize",
   "moduleId": "07",
   "module": "İki katlı integraller ve Jakobiyen",
   "number": 6,
   "title": "Ölçekleme dönüşümü ve Jakobiyen",
   "topic": "Jakobiyen tanımı, dikdörtgenden birim kareye dönüşüm",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Johns Hopkins · Calculus III, Fall 2008 Exam 2 soru 5",
    "url": "https://math.jhu.edu/~wsw/F08/EXAM2/exam2.pdf#page=5"
   },
   "prompt": "$\\displaystyle\\int_0^3\\int_0^2 xy\\,dy\\,dx$ integralini hesaplayın. Sonra bu integrali $\\displaystyle\\int_0^1\\int_0^1 g(u,v)\\,dv\\,du$ biçimine getiren bir $T(u,v)=(x,y)$ değişken dönüşümü bulun. $g(u,v)$'yi belirleyin ve yeni integrali hesaplayın.",
   "steps": [
    "Doğrudan hesap: $\\int_0^3 x\\,dx\\cdot\\int_0^2 y\\,dy=\\tfrac92\\cdot 2=9$.",
    "$T(u,v)=(3u,\\,2v)$ dönüşümü $[0,1]^2$ karesini $[0,3]\\times[0,2]$ dikdörtgenine götürür.",
    "Jakobiyen:\n$$\\frac{\\partial(x,y)}{\\partial(u,v)}=\\begin{vmatrix}3&0\\\\0&2\\end{vmatrix}=6$$",
    "$g(u,v)=(3u)(2v)\\cdot 6=36uv$ olur ve $\\int_0^1\\int_0^1 36uv\\,dv\\,du=36\\cdot\\tfrac14=9$."
   ],
   "answer": "İntegral $9$, $T(u,v)=(3u,2v)$, $g(u,v)=36uv$. Yeni integral de $9$ verir."
  },
  {
   "id": "MAT3-V2-S7",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Kutupsal iki katlı integral ve değişken dönüşümü",
   "number": 7,
   "title": "Üst yarım diskte $e^{-(x^2+y^2)}$",
   "topic": "Kutupsal koordinatlara geçiş",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "Cornell · Math 1920, Fall 2016 Final soru 1",
    "url": "https://pi.math.cornell.edu/%7Eweb1920/pdf/2016.fall.final.pdf#page=1"
   },
   "prompt": "$\\displaystyle\\int_{-1}^{1}\\int_0^{\\sqrt{1-x^2}} e^{-(x^2+y^2)}\\,dy\\,dx$ integrali veriliyor.\n(a) Bu Kartezyen integrali kutupsal koordinatlarda denk bir integrale dönüştürün.\n(b) İntegrali hesaplayın.",
   "steps": [
    "Bölge birim diskin üst yarısıdır: $0\\le r\\le1,\\ 0\\le\\theta\\le\\pi$. Ayrıca $dA=r\\,dr\\,d\\theta$.",
    "(a)\n$$\\int_0^{\\pi}\\int_0^1 e^{-r^2}\\,r\\,dr\\,d\\theta$$",
    "(b) İç integral $\\left[-\\tfrac12e^{-r^2}\\right]_0^1=\\tfrac12(1-e^{-1})$ olur. $\\pi$ ile çarpın."
   ],
   "answer": "$\\dfrac{\\pi}{2}\\left(1-e^{-1}\\right)$"
  },
  {
   "id": "MAT3-V2-S8",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Kutupsal iki katlı integral ve değişken dönüşümü",
   "number": 8,
   "title": "Kartezyen sınırları kutupsala çevirme (dilim bölge)",
   "topic": "Kutupsal koordinatlara geçiş",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 53, Spring 2007 Midterm 2 soru 6",
    "url": "https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf#page=1"
   },
   "prompt": "Aşağıdaki ardışık integrali hesaplayın:\n$$\\int_0^{1/\\sqrt2}\\int_x^{\\sqrt{1-x^2}} e^{x^2+y^2}\\,dy\\,dx$$",
   "steps": [
    "Bölge $y=x$ doğrusu ile $x^2+y^2=1$ çemberi arasında, $x\\ge0$ tarafında kalır. İkisi $x=1/\\sqrt2$ noktasında kesişir.",
    "Kutupsal olarak $\\pi/4\\le\\theta\\le\\pi/2$ ve $0\\le r\\le1$ yazılır.",
    "$$\\int_{\\pi/4}^{\\pi/2}\\int_0^1 e^{r^2}r\\,dr\\,d\\theta=\\frac{\\pi}{4}\\cdot\\frac{e-1}{2}$$"
   ],
   "answer": "$\\dfrac{\\pi(e-1)}{8}$"
  },
  {
   "id": "MAT3-V2-S9",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Kutupsal iki katlı integral ve değişken dönüşümü",
   "number": 9,
   "title": "Diskin dörtte üçü üzerinde kutupsal integral",
   "topic": "Kutupsal integral, açı aralığını doğru belirleme",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Harvard · Math 21a, Summer 2024 Second Hourly soru 9",
    "url": "https://people.math.harvard.edu/~knill/teaching/summer2024/hourly2/mid2sol.pdf#page=15"
   },
   "prompt": "$$\\iint_G (x^2+y^2)\\,e^{-(x^2+y^2)^2}\\,dx\\,dy$$\nintegralini hesaplayın. Burada $G$ bölgesi $\\{x\\ge0 \\text{ veya } y\\ge0\\}$ kümesi ile $\\{0\\le x^2+y^2\\le4\\}$ kümesinin kesişimidir.",
   "steps": [
    "\"$x\\ge0$ veya $y\\ge0$\" koşulu yalnızca üçüncü çeyreği dışarıda bırakır. Yani $\\theta\\in[-\\pi/2,\\ \\pi]$ ve açı aralığının uzunluğu $3\\pi/2$ olur. Ayrıca $0\\le r\\le2$.",
    "$$\\int_{-\\pi/2}^{\\pi}\\int_0^2 r^2e^{-r^4}\\,r\\,dr\\,d\\theta=\\frac{3\\pi}{2}\\int_0^2 r^3e^{-r^4}\\,dr$$",
    "$u=r^4$ dönüşümüyle $\\int_0^2 r^3e^{-r^4}dr=\\tfrac14(1-e^{-16})$ olur."
   ],
   "answer": "$\\dfrac{3\\pi}{8}\\left(1-e^{-16}\\right)$ (kaynaktaki çözümle aynı)"
  },
  {
   "id": "MAT3-V2-S10",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Kutupsal iki katlı integral ve değişken dönüşümü",
   "number": 10,
   "title": "Paralelkenarı birim kareye götürme",
   "topic": "Doğrusal dönüşüm, Jakobiyen, iki sırada kurma",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "Johns Hopkins · Calculus III, Fall 2008 Exam 2 soru 8–9",
    "url": "https://math.jhu.edu/~wsw/F08/EXAM2/exam2.pdf#page=8"
   },
   "prompt": "$f(x,y)=xy$ fonksiyonunun $y=0$, $y=1$, $y=x$ ve $y=x-1$ doğrularıyla sınırlı bölge üzerindeki integralini iki şekilde kurun: önce dış integral $x$'e göre, sonra dış integral $y$'ye göre olsun. İkinci yolla hesaplayın. Ardından integrali $0\\le u\\le1,\\ 0\\le v\\le1$ karesi üzerinde hesaplamaya izin veren bir değişken dönüşümü bulun, integrali kurun ve hesaplayın.",
   "steps": [
    "Bölge, köşeleri $(0,0),(1,0),(2,1),(1,1)$ olan paralelkenardır. Bunu $0\\le y\\le1,\\ y\\le x\\le y+1$ olarak yazabiliriz.",
    "Dış integral $x$'e göre iki parçaya bölünür:\n$$\\int_0^1\\int_0^{x}xy\\,dy\\,dx+\\int_1^2\\int_{x-1}^{1}xy\\,dy\\,dx$$",
    "Dış integral $y$'ye göre:\n$$\\int_0^1\\int_y^{y+1}xy\\,dx\\,dy=\\int_0^1 y\\cdot\\frac{(y+1)^2-y^2}{2}\\,dy=\\int_0^1\\left(y^2+\\tfrac{y}{2}\\right)dy=\\tfrac13+\\tfrac14$$",
    "Dönüşüm: $u=x-y,\\ v=y$, yani $x=u+v,\\ y=v$. Bu dönüşüm kareyi paralelkenara götürür. Jakobiyen $\\begin{vmatrix}1&1\\\\0&1\\end{vmatrix}=1$ olur.",
    "$$\\int_0^1\\int_0^1 (u+v)v\\,du\\,dv=\\int_0^1\\left(\\tfrac{v}{2}+v^2\\right)dv=\\tfrac14+\\tfrac13$$"
   ],
   "answer": "$\\dfrac{7}{12}$ (iki yöntem de aynı sonucu verir)"
  },
  {
   "id": "MAT3-V2-S11",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Kutupsal iki katlı integral ve değişken dönüşümü",
   "number": 11,
   "title": "$x=u^2,\\ y=v^2$ ile üçgeni çeyrek diske açma",
   "topic": "Doğrusal olmayan değişken dönüşümü, Jakobiyen",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 53, Spring 2007 Midterm 2 soru 5",
    "url": "https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf#page=1"
   },
   "prompt": "$R$, $xy$-düzleminde köşeleri $(0,0)$, $(1,0)$ ve $(0,1)$ olan üçgen olsun. $x=u^2,\\ y=v^2$ değişken dönüşümünü kullanarak\n$$\\iint_R \\frac{1}{\\sqrt{xy}}\\,dA$$\nintegralini hesaplayın.",
   "steps": [
    "$u,v\\ge0$ alın. $x+y\\le1$ koşulu $u^2+v^2\\le1$ olur. Yani yeni bölge birinci çeyrekteki çeyrek birim disktir.",
    "Jakobiyen:\n$$\\frac{\\partial(x,y)}{\\partial(u,v)}=\\begin{vmatrix}2u&0\\\\0&2v\\end{vmatrix}=4uv$$",
    "$\\sqrt{xy}=uv$ olduğundan integrand $\\dfrac{1}{uv}\\cdot 4uv=4$ olur.",
    "$\\iint 4\\,du\\,dv=4\\cdot(\\text{çeyrek disk alanı})=4\\cdot\\tfrac{\\pi}{4}$."
   ],
   "answer": "$\\pi$"
  },
  {
   "id": "MAT3-V2-S12",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Kutupsal iki katlı integral ve değişken dönüşümü",
   "number": 12,
   "title": "Jakobiyen ile fonksiyonel bağımlılık",
   "topic": "Jakobiyen ve fonksiyonel bağımlılık",
   "difficulty": "Zor",
   "origin": "YTÜ",
   "kind": "Ders içi örnek (tahta)",
   "source": {
    "label": "YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü",
    "url": null
   },
   "prompt": "$x = \\ln u - \\ln v$ ve $y = \\dfrac{u^2 - v^2 + uv}{u^2 - 2uv + v^2}$ fonksiyonlarının Jakobiyen determinantının sıfır olduğunu göstererek fonksiyonel bağımlı olduklarını belirleyiniz ve $y$'yi $x$ cinsinden yazınız.",
   "steps": [
    "**Yöntemi seç** — İki fonksiyon arasında değişkenlerden bağımsız bir $F(x,y) = 0$ ilişkisi olup olmadığını göstermenin doğrudan testi Jakobiyen determinantını hesaplamaktır; determinant özdeş olarak sıfırsa fonksiyonlar bağımlıdır. İkinci kısım için $x = \\ln u - \\ln v = \\ln(u/v)$ yapısından $u/v$ oranını çekip $y$'de yerine koyacağız.",
    "**$x$'in kısmi türevlerini al** — Jakobiyen matrisinin ilk satırını oluşturmak için $x = \\ln u - \\ln v$ ifadesinin $u$ ve $v$'ye göre kısmi türevlerini hesapla.\n$$x_u = \\frac{1}{u}, \\qquad x_v = -\\frac{1}{v}$$",
    "**Paydayı tam kare yazıp $y$'nin kısmi türevlerini hesapla** — Paydadaki $u^2 - 2uv + v^2$ ifadesini $(u - v)^2$ biçiminde yazmak bölüm türevinde ortak $(u - v)$ çarpanını hemen sadeleştirmeni sağlar.\n$$y_u = \\frac{(2u+v)(u-v)^2 - 2(u-v)(u^2-v^2+uv)}{(u-v)^4} = \\frac{(2u^2 - uv - v^2) - (2u^2 - 2v^2 + 2uv)}{(u-v)^3} = \\frac{v^2 - 3uv}{(u-v)^3}$$\n$$y_v = \\frac{(-2v+u)(u-v)^2 + 2(u-v)(u^2-v^2+uv)}{(u-v)^4} = \\frac{(u^2 - 3uv + 2v^2) + (2u^2 - 2v^2 + 2uv)}{(u-v)^3} = \\frac{3u^2 - uv}{(u-v)^3}$$",
    "**Jakobiyen determinantını hesaplayıp bağımlılığı doğrula** — İki satırı $2 \\times 2$ determinantta birleştir; köşegen çarpımlarda $1/u$ ve $1/v$ çarpanları paylardaki $u$ ve $v$'yi götürünce iki terim birbirini sıfırlar.\n$$\\frac{\\partial(x,y)}{\\partial(u,v)} = \\begin{vmatrix} \\frac{1}{u} & -\\frac{1}{v} \\\\ \\frac{v^2 - 3uv}{(u-v)^3} & \\frac{3u^2 - uv}{(u-v)^3} \\end{vmatrix} = \\frac{3u - v}{(u-v)^3} + \\frac{v - 3u}{(u-v)^3} = 0$$",
    "**$u$'yu $v$ ve $x$ cinsinden çekip $y$'yi $x$'e bağlı yaz** — Jakobiyen sıfır çıktığına göre $y$ yalnızca $x$'e bağlı yazılabilir; $x = \\ln(u/v)$ eşitliğinden $u = ve^x$ çekip $y$'de yerine koyduğunda $v^2$ çarpanları sadeleşir.\n$$x = \\ln\\left(\\frac{u}{v}\\right) \\implies \\frac{u}{v} = e^x \\implies u = ve^x$$\n$$y = \\frac{(ve^x)^2 - v^2 + (ve^x)v}{(ve^x - v)^2} = \\frac{v^2(e^{2x} + e^x - 1)}{v^2(e^x - 1)^2} = \\frac{e^{2x} + e^x - 1}{(e^x - 1)^2}$$",
    "**Neden böyle?** — Jakobiyen determinantı $\\nabla x$ ve $\\nabla y$ gradyan vektörlerinin doğrusal bağımlı olup olmadığını ölçer; her noktada sıfır olması bu iki fonksiyonun seviye eğrilerinin çakıştığını, yani $x$ sabitlenince $y$'nin de sabitlendiğini gösterir. Burada hem $x$ hem $y$ yalnızca $u/v$ oranına bağlı olduğundan iki değişkenli ifade aslında tek parametreye indirgenir.",
    "**Sık yapılan hata** — $y_v$ alınırken paydadaki $(u - v)^2$ türevinden gelen zincir kuralı eksisini ($-2(u - v)$) atlamak bölüm türevindeki artı işaretini bozar ve determinant sıfır çıkmaz. Bir diğer yaygın hata da Jakobiyen'i sıfır gösterip sorunun istediği $y(x)$ bağıntısını açıkça yazmayı unutmaktır."
   ],
   "answer": "$\\dfrac{\\partial(x,y)}{\\partial(u,v)} = 0$ olduğundan $x$ ve $y$ fonksiyonel bağımlıdır; $y = \\dfrac{e^{2x} + e^x - 1}{(e^x - 1)^2}$."
  },
  {
   "id": "MAT3-V2-S13",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Kutupsal iki katlı integral ve değişken dönüşümü",
   "number": 13,
   "title": "Yarım diskte kutupsal koordinatlarla iki katlı integral",
   "topic": "Kutupsal koordinatlarda iki katlı integral",
   "difficulty": "Kolay",
   "origin": "YTÜ",
   "kind": "Ders içi örnek (tahta)",
   "source": {
    "label": "YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü",
    "url": null
   },
   "prompt": "$D$ bölgesi $y = 0$ ve $y = \\sqrt{1 - x^2}$ eğrileriyle sınırlı olmak üzere aşağıdaki iki katlı integrali kutupsal koordinatlar kullanarak hesaplayınız:\n\n$$\\iint_D e^{x^2 + y^2}\\,dy\\,dx$$",
   "steps": [
    "**Yöntemi seç** — İntegrandda $x^2 + y^2$ toplamı var (üstelik $e^{x^2}$'nin kartezyende ilkel fonksiyonu yok) ve $y = \\sqrt{1 - x^2}$ sınırı orijin merkezli bir çember yayıdır; bu iki özellik doğrudan kutupsal koordinatlara ($x = r\\cos\\theta$, $y = r\\sin\\theta$) geçmemizi işaret eder.",
    "**$D$ bölgesini kutupsal sınırlara çevir** — $y = \\sqrt{1 - x^2}$ eğrisi $x^2 + y^2 = 1$ birim çemberinin $y \\ge 0$ üst yarısını verir; bu nedenle yarıçap $0$'dan $1$'e, açı ise üst yarı düzlemi tarayacak biçimde $0$'dan $\\pi$'ye uzanır.\n$$0 \\le r \\le 1, \\qquad 0 \\le \\theta \\le \\pi$$",
    "**İntegrandı ve alan elemanını kutupsal forma yaz** — $x^2 + y^2 = r^2$ dönüşümünü uygula ve alan elemanını Jakobiyen çarpanıyla birlikte $dy\\,dx = r\\,dr\\,d\\theta$ olarak güncelle.\n$$\\iint_D e^{x^2 + y^2}\\,dy\\,dx = \\int_0^\\pi \\int_0^1 e^{r^2} r\\,dr\\,d\\theta$$",
    "**İç ve dış integralleri sırayla hesapla** — Jakobiyen'den gelen $r$ çarpanı sayesinde $e^{r^2}r$ ifadesinin $r$'ye göre ilkeli doğrudan $\\frac{1}{2}e^{r^2}$ olur; ardından sabit kalan sonucu $\\theta \\in [0,\\pi]$ üzerinde entegre et.\n$$\\int_0^1 e^{r^2} r\\,dr = \\left[\\frac{1}{2}e^{r^2}\\right]_0^1 = \\frac{e - 1}{2}$$\n$$\\int_0^\\pi \\frac{e - 1}{2}\\,d\\theta = \\left[\\frac{e - 1}{2}\\theta\\right]_0^\\pi = \\frac{\\pi(e - 1)}{2}$$",
    "**Neden böyle?** — Kutupsal koordinatlarda bir $(r,\\theta)$ hücresinin açı yönündeki kenarı $d\\theta$ değil $r\\,d\\theta$ yay uzunluğuna eşittir; dolayısıyla alan elemanı $dA = r\\,dr\\,d\\theta$ olur ve bu $r$ çarpanı kutupsal dönüşümün Jakobiyen'idir. Burada o $r$ çarpanı yalnızca alanı düzeltmekle kalmaz, kartezyende çözülemeyen $e^{x^2+y^2}$ integralini basit bir zincir kuralı tersine çevirir.",
    "**Sık yapılan hata** — Alan elemanındaki $r$ çarpanını unutup $\\int_0^1 e^{r^2}\\,dr$ integralinde takılmak, ya da üst yarım disk için $\\theta$ sınırını $[0,\\pi]$ yerine tam disk gibi $[0,2\\pi]$ veya çeyrek disk gibi $[0,\\pi/2]$ yazmak."
   ],
   "answer": "$\\dfrac{\\pi(e - 1)}{2}$"
  },
  {
   "id": "MAT3-V2-S14",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Kutupsal iki katlı integral ve değişken dönüşümü",
   "number": 14,
   "title": "Çeyrek diskte kutupsal koordinatlarla iki katlı integral",
   "topic": "Kutupsal koordinatlarda iki katlı integral",
   "difficulty": "Kolay",
   "origin": "YTÜ",
   "kind": "Ders içi örnek (tahta)",
   "source": {
    "label": "YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü",
    "url": null
   },
   "prompt": "Aşağıdaki iki katlı integrali kutupsal koordinatlara geçerek hesaplayınız:\n\n$$\\int_0^1 \\int_0^{\\sqrt{1 - x^2}} (x^2 + y^2)\\,dy\\,dx$$",
   "steps": [
    "**Yöntemi seç** — Üst sınırda $\\sqrt{1 - x^2}$ çember yayı, integrandda ise $x^2 + y^2$ toplamı yer alıyor; kutupsal koordinatlar köklü sınırı sabit sınırlara çevirirken integrandı da tek terimli bir kuvvete indirger.",
    "**Verilen sınırlardan bölgeyi okuyup $(r,\\theta)$ aralığını belirle** — $0 \\le x \\le 1$ ve $0 \\le y \\le \\sqrt{1 - x^2}$ eşitsizlikleri her iki koordinatın da negatif olmadığını gösterir; yani bölge birim diskin yalnızca birinci bölgedeki çeyrek parçasıdır.\n$$0 \\le r \\le 1, \\qquad 0 \\le \\theta \\le \\frac{\\pi}{2}$$",
    "**İntegrandı ve alan elemanını kutupsal koordinatlara aktar** — $x^2 + y^2 = r^2$ ve $dy\\,dx = r\\,dr\\,d\\theta$ yazarak iki $r$ çarpanını $r^3$ şeklinde birleştir.\n$$\\int_0^1 \\int_0^{\\sqrt{1 - x^2}} (x^2 + y^2)\\,dy\\,dx = \\int_0^{\\pi/2} \\int_0^1 r^2 \\cdot r\\,dr\\,d\\theta = \\int_0^{\\pi/2} \\int_0^1 r^3\\,dr\\,d\\theta$$",
    "**Önce $r$, ardından $\\theta$ üzerinden integralleri hesapla** — İç integral sabit bir sayı üretir; bunu $[0, \\pi/2]$ aralığı boyunca entegre ederek sonuca ulaş.\n$$\\int_0^{\\pi/2} \\left[\\frac{r^4}{4}\\right]_0^1 d\\theta = \\int_0^{\\pi/2} \\frac{1}{4}\\,d\\theta = \\left[\\frac{\\theta}{4}\\right]_0^{\\pi/2} = \\frac{\\pi}{8}$$",
    "**Neden böyle?** — Dairesel simetride kutupsal dönüşüm $x$ ile $y$ arasındaki köklü bağımlılığı koparıp bölgeyi $r \\in [0,1]$, $\\theta \\in [0,\\pi/2]$ dikdörtgenine dönüştürür. Jakobiyen'den gelen $r$ çarpanı, orijinden uzaklaştıkça aynı $d\\theta$ açısının daha geniş bir alan taramasını ($dA = r\\,dr\\,d\\theta$) doğru biçimde hesaba katar.",
    "**Sık yapılan hata** — İntegranddan gelen $r^2$ terimini yazıp $dA = r\\,dr\\,d\\theta$ içindeki ek $r$ çarpanını unutarak $r^3$ yerine $r^2$ entegre etmek, ya da $0 \\le x \\le 1$ alt sınırına dikkat etmeyip bölgeyi üst yarım disk ($0 \\le \\theta \\le \\pi$) almak."
   ],
   "answer": "$\\dfrac{\\pi}{8}$"
  },
  {
   "id": "MAT3-V2-S15",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Kutupsal iki katlı integral ve değişken dönüşümü",
   "number": 15,
   "title": "Üçgen bölgede değişken dönüşümüyle iki katlı integral",
   "topic": "İki katlı integrallerde değişken dönüşümü",
   "difficulty": "Orta",
   "origin": "YTÜ",
   "kind": "Ders içi örnek (tahta)",
   "source": {
    "label": "YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü",
    "url": null
   },
   "prompt": "$D$ bölgesi $x = 0$, $y = 0$ ve $x + y = 1$ doğrularıyla sınırlı olmak üzere $u = x$, $v = x + y$ dönüşümünü kullanarak aşağıdaki integrali hesaplayınız:\n\n$$\\iint_D e^{\\frac{x}{x + y}}\\,dx\\,dy$$",
   "steps": [
    "**Yöntemi seç** — İntegranddaki $e^{\\frac{x}{x+y}}$ üssünde paydada $x + y$ toplamı olduğu için kartezyende doğrudan ilkel fonksiyon alınamaz; $u = x$ ve $v = x + y$ dönüşümü üssü $u/v$ haline getirip $v$ sabitken $u$'ya göre temel bir üstel integral oluşturur.",
    "**Ters dönüşümü yaz ve Jakobiyen determinantını bul** — Alan elemanını $dx\\,dy = |J(u,v)|\\,du\\,dv$ olarak güncellemek için önce $x$ ve $y$'yi $(u,v)$ cinsinden çöz, sonra $2 \\times 2$ Jakobiyen determinantını hesapla.\n$$x = u, \\qquad y = v - u$$\n$$J(u,v) = \\frac{\\partial(x,y)}{\\partial(u,v)} = \\begin{vmatrix} 1 & 0 \\\\ -1 & 1 \\end{vmatrix} = 1 \\implies |J(u,v)| = 1$$",
    "**$D$ sınırlarını $uv$-düzlemine aktar** — Üçgenin her kenar denklemini $u$ ve $v$ cinsinden yeniden yazarak yeni $G$ bölgesinin sınırlarını çıkar.\n$$x = 0 \\implies u = 0, \\qquad y = 0 \\implies v = u, \\qquad x + y = 1 \\implies v = 1$$\n$$G = \\{(u,v) : 0 \\le v \\le 1,\\ 0 \\le u \\le v\\}$$",
    "**İntegrali $(u,v)$ değişkenlerinde kur ve iç integrali $u$'ya göre al** — $e^{u/v}$ üssünde $u$ payda değil pay kısmında olduğundan iç integral $u$'ya göre alınmalıdır; $v$ sabit tutulurken $e^{u/v}$'nin $u$'ya göre ilkeli $v e^{u/v}$ olur.\n$$\\iint_D e^{\\frac{x}{x + y}}\\,dx\\,dy = \\int_0^1 \\int_0^v e^{u/v} \\cdot 1\\,du\\,dv = \\int_0^1 \\left[v e^{u/v}\\right]_0^v dv = \\int_0^1 v(e - 1)\\,dv$$",
    "**Dış integrali $v$ üzerinden tamamla** — $(e - 1)$ sabitini integral dışına alıp basit kuvvet integralini hesapla.\n$$(e - 1)\\int_0^1 v\\,dv = (e - 1)\\left[\\frac{v^2}{2}\\right]_0^1 = \\frac{e - 1}{2}$$",
    "**Neden böyle?** — Bu dönüşüm geometrik olarak bir kesme (shear) hareketidir; üçgenin taban ve yüksekliğini koruduğu için alan değişmez ve Jakobiyen $|J| = 1$ çıkar. Dönüşümün asıl gücü bölgeyi dikdörtgen yapmak değil, paydadaki $x + y$'yi tek bir dış değişkene ($v$) atayıp iç integrali $e^{u/v}$ şeklinde çözülebilir kılmaktır.",
    "**Sık yapılan hata** — İntegrasyon sırasını $dv\\,du$ alıp $\\int_u^1 e^{u/v}\\,dv$ gibi kapalı formu olmayan bir iç integralle uğraşmak, ya da $e^{u/v}$'nin $u$'ya göre ilkelinde $v$ çarpanı yerine yanlışlıkla $\\frac{1}{v}$ yazmak."
   ],
   "answer": "$\\dfrac{e - 1}{2}$"
  },
  {
   "id": "MAT3-V2-S16",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Kutupsal iki katlı integral ve değişken dönüşümü",
   "number": 16,
   "title": "Paralelkenar bölgede değişken dönüşümüyle iki katlı integral",
   "topic": "İki katlı integrallerde değişken dönüşümü",
   "difficulty": "Orta",
   "origin": "YTÜ",
   "kind": "Ders içi örnek (tahta)",
   "source": {
    "label": "YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü",
    "url": null
   },
   "prompt": "$u = \\dfrac{2x - y}{2}$ ve $v = \\dfrac{y}{2}$ dönüşümünü uygulayarak aşağıdaki integrali hesaplayınız:\n\n$$\\int_0^4 \\int_{y/2}^{y/2 + 1} \\frac{2x - y}{2}\\,dx\\,dy$$",
   "steps": [
    "**Yöntemi seç** — İç sınırlar $x - \\frac{y}{2} = 0$ ve $x - \\frac{y}{2} = 1$ paralel doğrularını tanımlıyor, integrand da aynı $\\frac{2x - y}{2} = x - \\frac{y}{2}$ kombinasyonudur; $u = \\frac{2x - y}{2}$ ve $v = \\frac{y}{2}$ dönüşümü bu paralelkenarı sabit sınırlı bir dikdörtgene dönüştürür.",
    "**Ters dönüşümü bul ve Jakobiyen'i hesapla** — Alan ölçek çarpanını görmek için $x$ ve $y$'yi $(u,v)$ cinsinden yazıp $\\frac{\\partial(x,y)}{\\partial(u,v)}$ determinantını hesapla.\n$$v = \\frac{y}{2} \\implies y = 2v, \\qquad u = x - v \\implies x = u + v$$\n$$J(u,v) = \\frac{\\partial(x,y)}{\\partial(u,v)} = \\begin{vmatrix} 1 & 1 \\\\ 0 & 2 \\end{vmatrix} = 2 \\implies |J(u,v)| = 2$$",
    "**Dört sınır doğrusunu $uv$-düzlemine taşı** — Verilen integraldeki alt ve üst sınırları $u$ ve $v$ cinsinden ifade et; tüm sınırlar sabit sayıya döndüğünden yeni $G$ bölgesi bir dikdörtgen olur.\n$$y = 0 \\implies v = 0, \\qquad y = 4 \\implies v = 2$$\n$$x = \\frac{y}{2} \\implies u = 0, \\qquad x = \\frac{y}{2} + 1 \\implies u = 1 \\implies G = [0,1] \\times [0,2]$$",
    "**İntegrali $|J(u,v)| = 2$ çarpanıyla yeni değişkenlerde kur** — İntegrandı $u$ olarak, alan elemanını da $dx\\,dy = 2\\,dv\\,du$ olarak yazıp $G$ dikdörtgeni üzerinde düzenle.\n$$\\int_0^4 \\int_{y/2}^{y/2 + 1} \\frac{2x - y}{2}\\,dx\\,dy = \\int_0^1 \\int_0^2 u \\cdot 2\\,dv\\,du = \\int_0^1 \\int_0^2 2u\\,dv\\,du$$",
    "**İç ve dış integralleri hesapla** — Sınırlar sabit olduğundan önce $v \\in [0,2]$, sonra $u \\in [0,1]$ integralini sırayla al.\n$$\\int_0^1 \\left[2uv\\right]_0^2 du = \\int_0^1 4u\\,du = \\left[2u^2\\right]_0^1 = 2$$",
    "**Neden böyle?** — Doğrusal dönüşüm $xy$-düzlemindeki eğik paralelkenarı $uv$-düzleminde eksenlere paralel bir dikdörtgene düzleştirirken alanını sabit bir oranda değiştirir. Orijinal paralelkenarın alanı $1 \\times 4 = 4$, yeni $G = [0,1] \\times [0,2]$ dikdörtgeninin alanı ise $2$'dir; Jakobiyen'in $|J| = 2$ çıkması tam olarak bu alan sıkışmasını geri ölçekler.",
    "**Sık yapılan hata** — $\\frac{\\partial(u,v)}{\\partial(x,y)} = \\frac{1}{2}$ ile $\\frac{\\partial(x,y)}{\\partial(u,v)} = 2$ determinantlarını karıştırıp integrali $2$ yerine $\\frac{1}{2}$ ile çarpmak, ya da $v = \\frac{y}{2}$ değişimini unutup $v$ sınırlarını $y$ gibi $[0,4]$ bırakmak."
   ],
   "answer": "$2$"
  },
  {
   "id": "MAT3-V2-S17",
   "exam": "2. Vize",
   "moduleId": "08",
   "module": "Kutupsal iki katlı integral ve değişken dönüşümü",
   "number": 17,
   "title": "Doğrusal dönüşümle iki katlı integral",
   "topic": "İki katlı integrallerde değişken dönüşümü",
   "difficulty": "Zor",
   "origin": "YTÜ",
   "kind": "Ders içi örnek (tahta)",
   "source": {
    "label": "YTÜ MAT3 dersi, 11 Aralık 2026 tahta çözümü",
    "url": null
   },
   "prompt": "$u = x + y$ ve $v = y - 2x$ dönüşümünü kullanarak aşağıdaki iki katlı integrali hesaplayınız:\n\n$$\\int_0^1 \\int_0^{1 - x} \\sqrt{x + y}\\,(y - 2x)^2\\,dy\\,dx$$",
   "steps": [
    "**Yöntemi seç** — İntegrandda $\\sqrt{x + y}$ ve $(y - 2x)^2$ kombinasyonları çarpım halinde, üst sınırda da $x + y = 1$ doğrusu var; $u = x + y$ ve $v = y - 2x$ dönüşümü karekök içini tek değişkene indirip integrandı $u^{1/2}v^2$ çarpımına ayırır.",
    "**Ters dönüşümü çöz ve Jakobiyen determinantını hesapla** — Verilen iki doğrusal denklemden $x$ ve $y$'yi çekerek hem sınırları taşımaya hem de $|J(u,v)|$ alan çarpanını bulmaya hazırlan.\n$$u - v = 3x \\implies x = \\frac{u - v}{3}, \\qquad 2u + v = 3y \\implies y = \\frac{2u + v}{3}$$\n$$J(u,v) = \\frac{\\partial(x,y)}{\\partial(u,v)} = \\begin{vmatrix} \\frac{1}{3} & -\\frac{1}{3} \\\\ \\frac{2}{3} & \\frac{1}{3} \\end{vmatrix} = \\frac{1}{9} + \\frac{2}{9} = \\frac{1}{3}$$",
    "**$D$ üçgeninin sınırlarını $uv$-düzlemine aktar** — Orijinal üçgenin $x = 0$, $y = 0$ ve $y = 1 - x$ kenarlarını ters dönüşümle $u$ ve $v$ cinsinden yaz; $x \\ge 0$ ve $y \\ge 0$ koşulları $v$'nin $-2u$ ile $u$ arasında kaldığını verir.\n$$x = 0 \\implies v = u, \\qquad y = 0 \\implies v = -2u, \\qquad y = 1 - x \\implies u = 1$$\n$$G = \\{(u,v) : 0 \\le u \\le 1,\\ -2u \\le v \\le u\\}$$",
    "**İntegrali dönüştür ve iç integrali $v$'ye göre hesapla** — $\\sqrt{x + y} = u^{1/2}$, $(y - 2x)^2 = v^2$ ve $|J| = \\frac{1}{3}$ çarpanını yerleştirip önce $v \\in [-2u, u]$ integralini al; alt sınırdaki $(-2u)^3 = -8u^3$ işaretine dikkat et.\n$$I = \\frac{1}{3}\\int_0^1 \\int_{-2u}^u u^{1/2} v^2\\,dv\\,du = \\frac{1}{3}\\int_0^1 u^{1/2}\\left[\\frac{v^3}{3}\\right]_{-2u}^u du = \\frac{1}{3}\\int_0^1 u^{1/2}\\left(\\frac{u^3}{3} + \\frac{8u^3}{3}\\right)du$$",
    "**Üsleri birleştirip $u$ üzerinden dış integrali hesapla** — Parantez içi $\\frac{9u^3}{3} = 3u^3$ olur ve baştaki $\\frac{1}{3}$ ile sadeleşir; kalan tek kuvvet integralini tamamla.\n$$I = \\frac{1}{3}\\int_0^1 3u^{7/2}\\,du = \\int_0^1 u^{7/2}\\,du = \\left[\\frac{2}{9}u^{9/2}\\right]_0^1 = \\frac{2}{9}$$",
    "**Neden böyle?** — Doğrusal dönüşüm yalnızca eğik $x + y = 1$ sınırını dikey $u = 1$ doğrusuna çevirmekle kalmaz, integrandı da iç ve dış değişkenlerde ayrılabilir $u^{1/2}v^2$ kuvvetlerine dönüştürür. $uv$-düzlemindeki yeni $G$ üçgeninin alanı orijinal $D$ üçgeninin $3$ katı olduğu için $|J| = \\frac{1}{3}$ çarpanı bu genişlemeyi telafi ederek gerçek integral değerini korur.",
    "**Sık yapılan hata** — Alt sınır $v = -2u$ yerine koyulurken $(-2u)^3 = -8u^3$ eksisini çıkarma işlemiyle birleştirmeyi unutup $\\frac{u^3}{3} - \\frac{8u^3}{3}$ yazmak, ya da $v$'nin alt ve üst sınırını ters koyup ($\\int_u^{-2u}$) pozitif bir integranddan negatif sonuç elde etmek."
   ],
   "answer": "$\\dfrac{2}{9}$"
  },
  {
   "id": "MAT3-F-S1",
   "exam": "Final",
   "moduleId": "09",
   "module": "Üç katlı integraller, silindirik ve küresel koordinatlar",
   "number": 1,
   "title": "Değişken sınırlı ardışık üç katlı integral",
   "topic": "Üç katlı integral sınırları",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Kentucky · MA 213, Fall 2017 Exam 3 soru 6",
    "url": "https://www.ms.uky.edu/~ma213/213-f18/_assets/old-exams/MA213_F17_Exam_3.pdf#page=5"
   },
   "prompt": "Aşağıdaki integrali hesaplayın:\n$$\\int_0^2\\int_0^{z^2}\\int_0^{y-z}(2x-y)\\,dx\\,dy\\,dz$$",
   "steps": [
    "En içteki integral:\n$$\\left[x^2-yx\\right]_0^{y-z}=(y-z)^2-y(y-z)=(y-z)(-z)=z^2-yz$$",
    "Ortadaki integral:\n$$\\int_0^{z^2}(z^2-yz)\\,dy=z^4-\\frac{z\\cdot z^4}{2}=z^4-\\frac{z^5}{2}$$",
    "En dıştaki integral: $\\int_0^2\\left(z^4-\\tfrac{z^5}{2}\\right)dz=\\tfrac{32}{5}-\\tfrac{64}{12}=\\tfrac{32}{5}-\\tfrac{16}{3}$."
   ],
   "answer": "$\\dfrac{16}{15}$"
  },
  {
   "id": "MAT3-F-S2",
   "exam": "Final",
   "moduleId": "09",
   "module": "Üç katlı integraller, silindirik ve küresel koordinatlar",
   "number": 2,
   "title": "Küre ile silindirin ortak hacmi",
   "topic": "Silindirik koordinatlarla hacim",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "Cornell · Math 1920, Fall 2016 Final soru 2",
    "url": "https://pi.math.cornell.edu/%7Eweb1920/pdf/2016.fall.final.pdf#page=1"
   },
   "prompt": "Merkezleri orijinde olan, yarıçapı 2 olan kürenin içinde ve yarıçapı 1 olan silindirin içinde kalan bölgenin hacmini hesaplayın.",
   "steps": [
    "Silindirik koordinatlarda bölge $0\\le r\\le1,\\ 0\\le\\theta\\le2\\pi$ ve $-\\sqrt{4-r^2}\\le z\\le\\sqrt{4-r^2}$ olarak yazılır.",
    "$$V=\\int_0^{2\\pi}\\int_0^1 2\\sqrt{4-r^2}\\;r\\,dr\\,d\\theta=2\\pi\\left[-\\tfrac23(4-r^2)^{3/2}\\right]_0^1=2\\pi\\cdot\\tfrac23\\left(8-3\\sqrt3\\right)$$"
   ],
   "answer": "$V=\\dfrac{4\\pi}{3}\\left(8-3\\sqrt3\\right)$"
  },
  {
   "id": "MAT3-F-S3",
   "exam": "Final",
   "moduleId": "09",
   "module": "Üç katlı integraller, silindirik ve küresel koordinatlar",
   "number": 3,
   "title": "Küre ile paraboloit arasında, birinci oktantta",
   "topic": "Silindirik koordinatlarla üç katlı integral",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "UCLA · Math 32B, Final (dönem belirtilmemiş) soru 3",
    "url": "https://www.math.ucla.edu/~mjandr/Math32B/final.pdf#page=2"
   },
   "prompt": "$\\mathcal E$, $x^2+y^2+z^2=8$ ve $x^2+y^2=2z$ yüzeylerinin $x,y,z\\ge0$ oktantında sınırladığı bölge olsun. $f(x,y,z)=3z$ için $\\iiint_{\\mathcal E} f\\,dV$ integralini hesaplayın.",
   "steps": [
    "Kesişim: $r^2+z^2=8$ ve $r^2=2z$ denklemlerinden $z^2+2z-8=0$ elde edilir. Buradan $z=2$ ve $r=2$ bulunur.",
    "Silindirik koordinatlarda: $0\\le\\theta\\le\\pi/2,\\ 0\\le r\\le2,\\ \\tfrac{r^2}{2}\\le z\\le\\sqrt{8-r^2}$.",
    "İç integral $\\int 3z\\,dz=\\tfrac32\\left(8-r^2-\\tfrac{r^4}{4}\\right)$ olur.",
    "$$\\frac{\\pi}{2}\\int_0^2\\frac32\\left(8r-r^3-\\frac{r^5}{4}\\right)dr=\\frac{\\pi}{2}\\cdot\\frac32\\left(16-4-\\frac{8}{3}\\right)=\\frac{\\pi}{2}\\cdot 14$$"
   ],
   "answer": "$7\\pi$ (kaynaktaki çözümle aynı)"
  },
  {
   "id": "MAT3-F-S4",
   "exam": "Final",
   "moduleId": "09",
   "module": "Üç katlı integraller, silindirik ve küresel koordinatlar",
   "number": 4,
   "title": "Koni dışında, yarım kürede küresel integral",
   "topic": "Küresel koordinatlar, $\\varphi$ sınırlarını belirleme",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "UC Berkeley · Math 53, Spring 2007 Midterm 2 soru 4",
    "url": "https://math.berkeley.edu/~hutching/teach/53-2007s/midterm2.pdf#page=1"
   },
   "prompt": "$E$ bölgesi $x^2+y^2+z^2\\le1$, $z\\ge0$ ve $z^2\\le x^2+y^2$ eşitsizlikleriyle belirleniyor. Aşağıdaki üç katlı integrali hesaplayın:\n$$\\iiint_E (x^2+y^2+z^2)^{3/2}\\,dV$$",
   "steps": [
    "$z^2\\le x^2+y^2$ koşulu $\\cos^2\\varphi\\le\\sin^2\\varphi$ demektir. $z\\ge0$ ile birlikte $\\pi/4\\le\\varphi\\le\\pi/2$ elde edilir. Ayrıca $0\\le\\rho\\le1$ ve $0\\le\\theta\\le2\\pi$.",
    "İntegrand $\\rho^3$, hacim elemanı $\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$ olur.",
    "$$\\int_0^{2\\pi}\\!d\\theta\\int_{\\pi/4}^{\\pi/2}\\sin\\varphi\\,d\\varphi\\int_0^1\\rho^5\\,d\\rho=2\\pi\\cdot\\frac{\\sqrt2}{2}\\cdot\\frac16$$"
   ],
   "answer": "$\\dfrac{\\sqrt2\\,\\pi}{6}$"
  },
  {
   "id": "MAT3-F-S5",
   "exam": "Final",
   "moduleId": "09",
   "module": "Üç katlı integraller, silindirik ve küresel koordinatlar",
   "number": 5,
   "title": "İki küre arasındaki kabuk",
   "topic": "Küresel koordinatlarda bölge tanımı ve integral kurma",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Kentucky · MA 213, Fall 2017 Exam 3 soru 10",
    "url": "https://www.ms.uky.edu/~ma213/213-f18/_assets/old-exams/MA213_F17_Exam_3.pdf#page=8"
   },
   "prompt": "(a) $x^2+y^2+z^2=4$ ve $x^2+y^2+z^2=9$ küreleri arasında kalan $E$ bölgesini küresel koordinatlarla tanımlayın.\n(b) $x^2+y^2$ ifadesini küresel koordinatlarla $(\\rho,\\theta,\\varphi)$ yazın.\n(c) $\\iiint_E (x^2+y^2)\\,dV$ integralini küresel koordinatlarda ardışık integral olarak yazın. (Kaynakta hesaplanması istenmiyor. Pratik olsun diye burada değeri de bulun.)",
   "steps": [
    "(a) $E=\\{\\,2\\le\\rho\\le3,\\ 0\\le\\theta\\le2\\pi,\\ 0\\le\\varphi\\le\\pi\\,\\}$.",
    "(b) $x^2+y^2=\\rho^2\\sin^2\\varphi$.",
    "(c)\n$$\\int_0^{2\\pi}\\int_0^{\\pi}\\int_2^3 \\rho^2\\sin^2\\varphi\\cdot\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$$",
    "Değeri: $\\int_0^\\pi\\sin^3\\varphi\\,d\\varphi=\\tfrac43$ ve $\\int_2^3\\rho^4\\,d\\rho=\\tfrac{243-32}{5}=\\tfrac{211}{5}$. Böylece $2\\pi\\cdot\\tfrac43\\cdot\\tfrac{211}{5}$ bulunur."
   ],
   "answer": "(c)'deki integral. Değeri $\\dfrac{1688\\pi}{15}$."
  },
  {
   "id": "MAT3-F-S6",
   "exam": "Final",
   "moduleId": "09",
   "module": "Üç katlı integraller, silindirik ve küresel koordinatlar",
   "number": 6,
   "title": "Değişken yoğunluklu çeyrek disk levhanın kütle merkezi",
   "topic": "Kütle ve kütle merkezi (kutupsal koordinatlarla)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Kentucky · MA 213, Fall 2017 Exam 3 soru 4",
    "url": "https://www.ms.uky.edu/~ma213/213-f18/_assets/old-exams/MA213_F17_Exam_3.pdf#page=4"
   },
   "prompt": "Bir levha, $x^2+y^2\\le1$ diskinin birinci çeyrekte kalan kısmını kaplıyor. Yoğunluk $\\rho(x,y)=x+y$ ise levhanın kütle merkezini bulun.",
   "steps": [
    "Kütle:\n$$M=\\int_0^{\\pi/2}\\int_0^1 r(\\cos\\theta+\\sin\\theta)\\,r\\,dr\\,d\\theta=\\frac13\\cdot(1+1)=\\frac23$$",
    "$y$-eksenine göre moment:\n$$M_y=\\iint x(x+y)\\,dA=\\int_0^{\\pi/2}\\!\\!\\int_0^1 r^3(\\cos^2\\theta+\\sin\\theta\\cos\\theta)\\,dr\\,d\\theta=\\frac14\\left(\\frac{\\pi}{4}+\\frac12\\right)$$",
    "$\\bar x=\\dfrac{M_y}{M}=\\dfrac{3}{2}\\cdot\\dfrac14\\left(\\dfrac\\pi4+\\dfrac12\\right)=\\dfrac{3\\pi+6}{32}$.",
    "Hem bölge hem yoğunluk $y=x$ doğrusuna göre simetrik olduğundan $\\bar y=\\bar x$."
   ],
   "answer": "$(\\bar x,\\bar y)=\\left(\\dfrac{3\\pi+6}{32},\\ \\dfrac{3\\pi+6}{32}\\right)\\approx(0{,}482,\\ 0{,}482)$"
  },
  {
   "id": "MAT3-F-S7",
   "exam": "Final",
   "moduleId": "10",
   "module": "Eğrisel integraller ve Green teoremi",
   "number": 7,
   "title": "Parabol üzerinde skaler eğrisel integral",
   "topic": "Skaler eğrisel integral ($ds$)",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "UCLA · Math 32B, Final (dönem belirtilmemiş) soru 1(b)",
    "url": "https://www.math.ucla.edu/~mjandr/Math32B/final.pdf#page=2"
   },
   "prompt": "$C$, $xy$-düzleminde $z=0,\\ y=x^2,\\ -2\\le x\\le2$ ile verilen eğri olsun. $f(x,y,z)=12\\left(x+\\sqrt y+z^3\\right)$ için $\\int_C f\\,ds$ integralini hesaplayın.",
   "steps": [
    "Eğriyi $\\mathbf r(t)=(t,t^2,0)$ ile parametrize edin. Bu durumda $ds=\\sqrt{1+4t^2}\\,dt$ olur.",
    "Eğri üzerinde $z=0$ ve $\\sqrt y=|t|$ olduğundan $f=12(t+|t|)$.",
    "$12t\\sqrt{1+4t^2}$ tek fonksiyondur ve $[-2,2]$ üzerindeki integrali $0$ olur. Geriye çift kısım kalır:\n$$2\\int_0^2 12t\\sqrt{1+4t^2}\\,dt=24\\cdot\\frac{1}{12}\\left[(1+4t^2)^{3/2}\\right]_0^2$$"
   ],
   "answer": "$2\\left(17^{3/2}-1\\right)$ (kaynaktaki çözümle aynı)"
  },
  {
   "id": "MAT3-F-S8",
   "exam": "Final",
   "moduleId": "10",
   "module": "Eğrisel integraller ve Green teoremi",
   "number": 8,
   "title": "Doğru parçası boyunca iş",
   "topic": "Vektörel eğrisel integral (parametrizasyon)",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Maryland · MATH 241, Spring 2023 Exam 4 soru 5",
    "url": "https://www.math.umd.edu/~immortal/MATH241/exams/exam4spring2023.pdf#page=5"
   },
   "prompt": "$C$, $(0,1)$ noktasından $(8,3)$ noktasına giden doğru parçası olsun. Aşağıdaki integrali hesaplayın:\n$$\\int_C \\left(x\\,\\mathbf i+xy\\,\\mathbf j\\right)\\cdot d\\mathbf r$$",
   "steps": [
    "$\\mathbf r(t)=(8t,\\ 1+2t)$, $0\\le t\\le1$ alın. Bu durumda $dx=8\\,dt$ ve $dy=2\\,dt$.",
    "$$\\int_0^1\\left[8t\\cdot8+8t(1+2t)\\cdot2\\right]dt=\\int_0^1\\left(80t+32t^2\\right)dt=40+\\frac{32}{3}$$"
   ],
   "answer": "$\\dfrac{152}{3}$"
  },
  {
   "id": "MAT3-F-S9",
   "exam": "Final",
   "moduleId": "10",
   "module": "Eğrisel integraller ve Green teoremi",
   "number": 9,
   "title": "Korunumlu alan: karmaşık eğri, kolay hesap",
   "topic": "Potansiyel fonksiyon, eğrisel integraller için temel teorem",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Maryland · MATH 241, Spring 2023 Exam 4 soru 4(a)",
    "url": "https://www.math.umd.edu/~immortal/MATH241/exams/exam4spring2023.pdf#page=4"
   },
   "prompt": "$C$, $\\mathbf r(t)=t^2\\,\\mathbf i+t\\cos t\\,\\mathbf j$, $0\\le t\\le\\pi$ ile parametrize edilen eğri olsun. Kullandığınız teoremi belirterek hesaplayın:\n$$\\int_C (1+y)\\,dx+x\\,dy$$",
   "steps": [
    "$P=1+y,\\ Q=x$ için $P_y=1=Q_x$ olur ve alan $\\mathbb R^2$'nin tamamında tanımlıdır. Dolayısıyla alan korunumludur.",
    "Potansiyel fonksiyon: $f_x=1+y$ ise $f=x+xy+g(y)$ olur. $f_y=x$ koşulundan $g'=0$ çıkar. Böylece $f=x+xy$.",
    "Uç noktalar: $\\mathbf r(0)=(0,0)$ ve $\\mathbf r(\\pi)=(\\pi^2,-\\pi)$.",
    "Eğrisel integraller için temel teoreme göre integral $f(\\pi^2,-\\pi)-f(0,0)=\\pi^2+\\pi^2(-\\pi)$ olur."
   ],
   "answer": "$\\pi^2-\\pi^3$"
  },
  {
   "id": "MAT3-F-S10",
   "exam": "Final",
   "moduleId": "10",
   "module": "Eğrisel integraller ve Green teoremi",
   "number": 10,
   "title": "Saat yönünde üçgende Green teoremi",
   "topic": "Green teoremi, yönlendirme işareti",
   "difficulty": "Orta",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Maryland · MATH 241, Spring 2023 Exam 4 soru 4(b)",
    "url": "https://www.math.umd.edu/~immortal/MATH241/exams/exam4spring2023.pdf#page=4"
   },
   "prompt": "$C$, köşeleri $(0,0)$, $(2,2)$ ve $(6,0)$ olan, saat yönünde dolaşılan üçgen olsun. Kullandığınız teoremi belirterek hesaplayın:\n$$\\oint_C 2xy\\,dx+(x^2-7x)\\,dy$$",
   "steps": [
    "Green teoremine göre (pozitif yönde, yani saat yönünün tersine dolaşımda) $\\oint P\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,dA$.",
    "$Q_x-P_y=(2x-7)-2x=-7$ sabittir.",
    "Üçgenin alanı $\\tfrac12\\cdot6\\cdot2=6$ olduğundan saat yönünün tersine dolaşımda integral $-7\\cdot6=-42$ olur.",
    "Eğri saat yönünde dolaşıldığı için işaret değişir."
   ],
   "answer": "$42$"
  },
  {
   "id": "MAT3-F-S11",
   "exam": "Final",
   "moduleId": "10",
   "module": "Eğrisel integraller ve Green teoremi",
   "number": 11,
   "title": "Yamuk sınırında Green teoremi",
   "topic": "Green teoremi (alanla ilişki)",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "Cornell · Math 1920, Fall 2016 Final soru 8",
    "url": "https://pi.math.cornell.edu/%7Eweb1920/pdf/2016.fall.final.pdf#page=2"
   },
   "prompt": "Düzlemde $\\mathbf F=\\langle x^2-y,\\ x-y^2\\rangle$ vektör alanı veriliyor. Green teoremini kullanarak $\\oint_{\\partial T}\\mathbf F\\cdot d\\mathbf r$ integralini hesaplayın. Burada $\\partial T$, $x$-eksenine paralel kenarlarının uzunlukları 1 ve 2, yüksekliği 1 olan bir yamuğun saat yönünün tersine yönlendirilmiş sınırıdır.",
   "steps": [
    "$Q_x-P_y=1-(-1)=2$ sabittir. Bu yüzden integral $2\\cdot\\text{Alan}(T)$ olur ve yamuğun tam konumu önemli değildir.",
    "Yamuğun alanı $\\dfrac{(1+2)}{2}\\cdot1=\\dfrac32$.",
    "Not: $\\mathbf F=\\langle -y/2,\\ x/2\\rangle$ alınırsa $Q_x-P_y=1$ olur ve Green teoremi doğrudan alanı verir: $A=\\tfrac12\\oint x\\,dy-y\\,dx$."
   ],
   "answer": "$3$"
  },
  {
   "id": "MAT3-F-S12",
   "exam": "Final",
   "moduleId": "10",
   "module": "Eğrisel integraller ve Green teoremi",
   "number": 12,
   "title": "Rotasyoneli sıfır ama korunumlu mu?",
   "topic": "Korunumlu alan, yoldan bağımsızlık, tanım bölgesinin rolü",
   "difficulty": "Zor",
   "origin": "Yabancı",
   "kind": "Çıkmış final",
   "source": {
    "label": "UCLA · Math 32B, Final (dönem belirtilmemiş) soru 4(a)(b)",
    "url": "https://www.math.ucla.edu/~mjandr/Math32B/final.pdf#page=3"
   },
   "prompt": "Cevaplarınızı tam olarak gerekçelendirin.\n(a) $\\mathbf F(x,y,z)=\\dfrac{(x,y,0)}{x^2+y^2}$ alanı $\\mathbb R^3-(z\\text{-ekseni})$ üzerinde korunumlu mudur?\n(b) $\\mathbf F(x,y,z)=\\dfrac{(-y,x,0)}{x^2+y^2}$ alanı $\\mathbb R^3-(z\\text{-ekseni})$ üzerinde korunumlu mudur?",
   "steps": [
    "(a) $f=\\tfrac12\\ln(x^2+y^2)$ fonksiyonunu deneyin: $\\nabla f=\\left(\\dfrac{x}{x^2+y^2},\\dfrac{y}{x^2+y^2},0\\right)=\\mathbf F$. Potansiyel, tanım bölgesinin tamamında tanımlı olduğundan alan korunumludur.",
    "(b) Rotasyonel sıfırdır, çünkü $\\partial_x\\!\\left(\\tfrac{x}{x^2+y^2}\\right)-\\partial_y\\!\\left(\\tfrac{-y}{x^2+y^2}\\right)=\\tfrac{y^2-x^2}{(x^2+y^2)^2}+\\tfrac{x^2-y^2}{(x^2+y^2)^2}=0$. Ancak bölge basit bağlantılı değildir, bu yüzden bu tek başına yeterli değildir.",
    "$z=0$ düzleminde birim çemberi $\\mathbf r(t)=(\\cos t,\\sin t,0)$ ile saat yönünün tersine dolaşın. Bu durumda $\\mathbf F\\cdot\\mathbf r'=\\sin^2t+\\cos^2t=1$ olur ve $\\oint\\mathbf F\\cdot d\\mathbf r=2\\pi\\ne0$ bulunur.",
    "Kapalı bir eğri üzerindeki integral sıfırdan farklı olduğundan alan yoldan bağımsız değildir."
   ],
   "answer": "(a) Evet, potansiyel $\\tfrac12\\ln(x^2+y^2)$. (b) Hayır, birim çember üzerindeki dolaşım $2\\pi\\neq0$ (kaynaktaki çözümle aynı)."
  },
  {
   "id": "MAT3-F-S13",
   "exam": "Final",
   "moduleId": "10",
   "module": "Eğrisel integraller ve Green teoremi",
   "number": 13,
   "title": "Bir alanın korunumlu olmadığını gösterme",
   "topic": "Korunumlu alan testi (rotasyonel)",
   "difficulty": "Kolay",
   "origin": "Yabancı",
   "kind": "Çıkmış vize",
   "source": {
    "label": "University of Maryland · MATH 241, Spring 2023 Exam 4 soru 3",
    "url": "https://www.math.umd.edu/~immortal/MATH241/exams/exam4spring2023.pdf#page=3"
   },
   "prompt": "Aşağıdaki vektör alanının korunumlu olmadığını kanıtlayın:\n$$\\mathbf F(x,y,z)=xz\\,\\mathbf i+(z-y)\\,\\mathbf j+y\\,\\mathbf k$$",
   "steps": [
    "$P=xz,\\ Q=z-y,\\ R=y$ alın. Korunumlu bir $C^1$ alanda karışık türevler eşleşmelidir: $P_z=R_x$, $P_y=Q_x$ ve $Q_z=R_y$.",
    "$P_z=x$ fakat $R_x=0$ olduğundan bu koşul $x\\neq0$ için sağlanmaz. Yani $\\nabla\\times\\mathbf F=(R_y-Q_z,\\ P_z-R_x,\\ Q_x-P_y)=(1-1,\\ x-0,\\ 0-0)=(0,x,0)\\neq\\mathbf 0$.",
    "Rotasyoneli sıfır olmayan bir alan bir gradyan olamaz."
   ],
   "answer": "$\\nabla\\times\\mathbf F=(0,x,0)\\ne\\mathbf 0$ olduğundan $\\mathbf F$ korunumlu değildir."
  }
 ]
};
