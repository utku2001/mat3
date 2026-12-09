(() => {
  'use strict';
  const R = String.raw;
  // MAT3 Kritik Özet · Formül hatırlatıcı.
  // Her kayıt: s = bölüm indeksi (konu anlatımına bağlantı), l = kısa başlık, f = KaTeX formülü, n = ne zaman / hangi koşulla (isteğe bağlı).
  // Hazır sonuçlar (ör. kardiyoid alanı) ders çalışırken kullanılan kalıpları hatırlatmak içindir; sınavda kısa gerekçesiyle yaz.
  window.MAT3_CRITICAL_FORMULAS = {
    polar: [
      { s: 0, l: 'Kutupsal ↔ Kartezyen', f: R`x=r\cos\theta,\quad y=r\sin\theta,\quad r^2=x^2+y^2,\quad \tan\theta=\frac{y}{x}\ (x\ne0)`, n: 'θ’yı arctan(y/x) ile bulduktan sonra noktanın bölgesine bak; gerekirse π ekle.' },
      { s: 0, l: 'Aynı noktanın temsilleri', f: R`(r,\theta)=(r,\theta+2k\pi)=(-r,\theta+\pi+2k\pi),\quad k\in\mathbb Z` },
      { s: 1, l: 'Orijinden geçen çemberler', f: R`\begin{gathered}r=a\cos\theta\iff\left(x-\tfrac a2\right)^2+y^2=\tfrac{a^2}{4}\\ r=a\sin\theta\iff x^2+\left(y-\tfrac a2\right)^2=\tfrac{a^2}{4}\end{gathered}`, n: 'Denklemi r ile çarp: r² = a r cos θ → x² + y² = a x.' },
      { s: 1, l: 'Genel çember ve doğrular', f: R`\begin{gathered}r=2h\cos\theta+2k\sin\theta\iff(x-h)^2+(y-k)^2=h^2+k^2\\ r\cos\theta=a\iff x=a,\qquad r\sin\theta=b\iff y=b,\qquad \theta=\theta_0:\ y=(\tan\theta_0)\,x\end{gathered}`, n: 'r = a orijin merkezli, yarıçapı |a| olan çemberdir.' },
      { s: 3, l: 'Simetri testleri (yeterli koşul)', f: R`\begin{gathered}x\text{ ekseni: }(r,-\theta)\ \text{veya}\ (-r,\pi-\theta)\\ y\text{ ekseni: }(r,\pi-\theta)\ \text{veya}\ (-r,-\theta)\\ \text{orijin: }(-r,\theta)\ \text{veya}\ (r,\theta+\pi)\end{gathered}`, n: 'Denklem değişmiyorsa simetri vardır; değişmesi simetri yok demek değildir.' },
      { s: 4, l: 'Kardiyoid: hazır sonuçlar', f: R`r=a(1\pm\cos\theta):\quad A=\frac{3\pi a^2}{2},\qquad L=8a\qquad(a>0)`, n: 'Sivri uç kutupta; en uzak nokta 2a uzaklıkta.' },
      { s: 5, l: 'Gül eğrisi', f: R`\begin{gathered}r=a\cos(n\theta):\ n\text{ tek}\Rightarrow n,\ n\text{ çift}\Rightarrow 2n\text{ yaprak}\\ A_{\text{1 yaprak}}=\frac{\pi a^2}{4n},\qquad A_{\text{toplam}}=\begin{cases}\pi a^2/4,& n\text{ tek}\\ \pi a^2/2,& n\text{ çift}\end{cases}\end{gathered}`, n: 'Bir yaprak r = 0’ın ardışık iki kökü arasında: cos(nθ) için −π/(2n) ≤ θ ≤ π/(2n).' },
      { s: 6, l: 'Limason türleri (a, b > 0)', f: R`r=a+b\cos\theta:\quad \begin{cases}a<b:&\text{iç döngü}\\ a=b:&\text{kardiyoid}\\ b<a<2b:&\text{çukurlu}\\ a\ge 2b:&\text{dışbükey}\end{cases}`, n: 'İç döngü sınırları: r = 0 ⇒ cos θ = −a/b.' },
      { s: 7, l: 'Teğet eğimi', f: R`\frac{dy}{dx}=\frac{r'\sin\theta+r\cos\theta}{r'\cos\theta-r\sin\theta}`, n: 'Yatay teğet: dy/dθ = 0, dx/dθ ≠ 0. Düşey teğet: dx/dθ = 0, dy/dθ ≠ 0.' },
      { s: 7, l: 'Kutupta teğet', f: R`r(\theta_0)=0,\ r'(\theta_0)\ne0\ \Rightarrow\ \text{teğet doğru }\theta=\theta_0,\quad m=\tan\theta_0`, n: 'Eğri kutuptan geçerken teğet, o açıdaki ışındır.' },
      { s: 8, l: 'Alan', f: R`A=\frac12\int_\alpha^\beta r^2\,d\theta,\qquad A=\frac12\int_\alpha^\beta\bigl(R^2-r^2\bigr)\,d\theta`, n: 'Aralık bölgeyi bir kez taramalı; kesişimde r₁ = r₂ çözümüne ek olarak kutbu da kontrol et.' },
      { s: 8, l: 'Alan integrallerinde kullanılan özdeşlikler', f: R`\cos^2\theta=\frac{1+\cos2\theta}{2},\qquad \sin^2\theta=\frac{1-\cos2\theta}{2},\qquad \int_0^{2\pi}\cos^2\theta\,d\theta=\pi` },
      { s: 9, l: 'Yay uzunluğu', f: R`L=\int_\alpha^\beta\sqrt{r^2+\left(\frac{dr}{d\theta}\right)^2}\,d\theta`, n: '1 + cos θ = 2cos²(θ/2), 1 − cos θ = 2sin²(θ/2); karekökten mutlak değerle çık.' },
      { s: 10, l: 'Halka dilimi', f: R`r_1\le r\le r_2,\ \alpha\le\theta\le\beta\ \Rightarrow\ A=\frac12\bigl(r_2^2-r_1^2\bigr)(\beta-\alpha)` }
    ],

    vectors: [
      { s: 0, l: 'Uzunluk ve iç çarpım', f: R`\lVert\mathbf u\rVert=\sqrt{\mathbf u\cdot\mathbf u},\qquad \mathbf u\cdot\mathbf v=\lVert\mathbf u\rVert\lVert\mathbf v\rVert\cos\theta`, n: 'u · v = 0 ⇔ dik (sıfırdan farklı vektörler).' },
      { s: 0, l: 'İzdüşüm', f: R`\operatorname{comp}_{\mathbf v}\mathbf u=\frac{\mathbf u\cdot\mathbf v}{\lVert\mathbf v\rVert},\qquad \operatorname{proj}_{\mathbf v}\mathbf u=\frac{\mathbf u\cdot\mathbf v}{\lVert\mathbf v\rVert^2}\,\mathbf v`, n: 'Bileşen bir sayı, izdüşüm bir vektördür.' },
      { s: 1, l: 'Doğru: parametrik ve simetrik', f: R`\begin{gathered}x=x_0+at,\quad y=y_0+bt,\quad z=z_0+ct\\ \frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}\quad(a,b,c\ne0)\end{gathered}` },
      { s: 1, l: 'Noktanın doğruya uzaklığı', f: R`d=\frac{\lVert\overrightarrow{PQ}\times\mathbf v\rVert}{\lVert\mathbf v\rVert}\qquad(P\text{ doğru üzerinde})` },
      { s: 1, l: 'Aykırı doğrular arası uzaklık', f: R`d=\frac{\bigl|\overrightarrow{P_1P_2}\cdot(\mathbf v_1\times\mathbf v_2)\bigr|}{\lVert\mathbf v_1\times\mathbf v_2\rVert}`, n: 'Doğrular paralel değil ve kesişmiyorsa aykırıdır.' },
      { s: 2, l: 'Düzlem', f: R`a(x-x_0)+b(y-y_0)+c(z-z_0)=0,\qquad \mathbf n=\overrightarrow{PQ}\times\overrightarrow{PR}`, n: 'Üç noktadan geçen düzlemde normal iki kenar vektörünün çarpımıdır.' },
      { s: 2, l: 'İki düzlem: açı ve kesişim doğrusu', f: R`\cos\theta=\frac{|\mathbf n_1\cdot\mathbf n_2|}{\lVert\mathbf n_1\rVert\lVert\mathbf n_2\rVert},\qquad \mathbf v=\mathbf n_1\times\mathbf n_2` },
      { s: 2, l: 'Paralel düzlemler arası uzaklık', f: R`ax+by+cz=d_1,\ \ ax+by+cz=d_2\ \Rightarrow\ D=\frac{|d_1-d_2|}{\sqrt{a^2+b^2+c^2}}` },
      { s: 3, l: 'Türev kuralları', f: R`\begin{gathered}(\mathbf u\cdot\mathbf v)'=\mathbf u'\cdot\mathbf v+\mathbf u\cdot\mathbf v',\qquad (\mathbf u\times\mathbf v)'=\mathbf u'\times\mathbf v+\mathbf u\times\mathbf v'\\ \lVert\mathbf r(t)\rVert\ \text{sabit}\ \Rightarrow\ \mathbf r\cdot\mathbf r'=0\end{gathered}`, n: 'Vektörel çarpımın türevinde sırayı koru.' },
      { s: 3, l: 'Hız, sürat, ivme', f: R`\mathbf v=\mathbf r',\quad \text{sürat}=\lVert\mathbf r'\rVert,\quad \mathbf a=\mathbf r'',\quad \mathbf T=\frac{\mathbf r'}{\lVert\mathbf r'\rVert}` },
      { s: 4, l: 'Hızdan konuma', f: R`\mathbf r(t)=\mathbf r(t_0)+\int_{t_0}^{t}\mathbf r'(u)\,du,\qquad \mathbf v(t)=\mathbf v(t_0)+\int_{t_0}^{t}\mathbf a(u)\,du`, n: 'Başlangıç koşulu sabit vektörü (C₁, C₂, C₃) belirler.' },
      { s: 5, l: 'Vektörel çarpım', f: R`\mathbf u\times\mathbf v=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ u_1&u_2&u_3\\ v_1&v_2&v_3\end{vmatrix},\qquad \lVert\mathbf u\times\mathbf v\rVert=\lVert\mathbf u\rVert\lVert\mathbf v\rVert\sin\theta`, n: 'i × j = k, j × k = i, k × i = j; u × v = 0 ⇔ paralel.' },
      { s: 5, l: 'Alan ve hacim', f: R`A_{\text{paralelkenar}}=\lVert\mathbf u\times\mathbf v\rVert,\quad A_{\text{üçgen}}=\tfrac12\lVert\mathbf u\times\mathbf v\rVert,\quad V=\bigl|\mathbf u\cdot(\mathbf v\times\mathbf w)\bigr|`, n: 'Üçlü çarpım 3×3 determinanttır; sıfırsa üç vektör aynı düzlemdedir.' },
      { s: 5, l: 'Nokta–düzlem uzaklığı', f: R`d=\frac{|ax_1+by_1+cz_1-d|}{\sqrt{a^2+b^2+c^2}}\qquad(ax+by+cz=d)` },
      { s: 6, l: 'Teğet doğru', f: R`\mathbf L(s)=\mathbf r(t_0)+s\,\mathbf r'(t_0)` },
      { s: 6, l: 'Yay uzunluğu ve yay fonksiyonu', f: R`L=\int_a^b\lVert\mathbf r'(t)\rVert\,dt,\qquad s(t)=\int_{t_0}^{t}\lVert\mathbf r'(u)\rVert\,du`, n: 'Helis (a cos t, a sin t, bt): ‖r′‖ = √(a² + b²) sabit, L = √(a² + b²)·(t₂ − t₁).' }
    ],

    limits: [
      { s: 0, l: 'Tanım kümesi koşulları', f: R`\sqrt[2k]{g}:\ g\ge0,\qquad \ln g:\ g>0,\qquad \frac1g:\ g\ne0,\qquad \frac{1}{\sqrt g}:\ g>0` },
      { s: 1, l: 'Seviye eğrisi', f: R`f(x,y)=k\ \ (k\in f(D))`, n: 'Görüntü kümesi, seviye eğrisi boş olmayan k değerlerinin kümesidir.' },
      { s: 2, l: 'Yol testi', f: R`\begin{gathered}y=mx:\ \lim_{x\to0}f(x,mx)\ \text{m’ye bağlıysa limit yok}\\ y=kx^2,\ x=ky^2,\ y=kx^{p}:\ \text{paydadaki kuvvetleri eşitle}\end{gathered}`, n: 'Örn. x²y/(x⁴ + y²) için y = kx² yolu k/(1 + k²) verir.' },
      { s: 3, l: 'Sıkıştırmada kullanılan eşitsizlikler', f: R`\begin{gathered}|x|\le\sqrt{x^2+y^2},\qquad |y|\le\sqrt{x^2+y^2},\qquad |xy|\le\frac{x^2+y^2}{2}\\ \frac{x^2}{x^2+y^2}\le1,\qquad |\sin u|\le|u|\end{gathered}` },
      { s: 3, l: 'Hazır limit', f: R`\lim_{(x,y)\to(0,0)}\frac{\sin(x^2+y^2)}{x^2+y^2}=1,\qquad \lim_{(x,y)\to(0,0)}\frac{1-\cos(x^2+y^2)}{(x^2+y^2)}=0`, n: 'u = x² + y² → 0 diyerek tek değişkenli limite indir.' },
      { s: 3, l: 'Kesir kuvvet kuralı (orijinde)', f: R`\left|\frac{x^ay^b}{x^2+y^2}\right|\le\rho^{\,a+b-2}\ \Rightarrow\ a+b>2\text{ ise limit }0`, n: 'a, b ≥ 0; a + b ≤ 2 ise yol testine geç.' },
      { s: 4, l: 'Süreklilik', f: R`f\ (a,b)\text{’de sürekli}\iff \lim_{(x,y)\to(a,b)}f(x,y)=f(a,b)`, n: 'Polinomlar her yerde, rasyonel fonksiyonlar paydanın sıfır olmadığı yerde, bileşkeler sürekli fonksiyonlardan kuruluyorsa süreklidir.' },
      { s: 5, l: 'Ters trigonometrik tanım', f: R`\arcsin g,\ \arccos g:\ -1\le g\le 1,\qquad \arctan g:\ \text{her }g` },
      { s: 5, l: 'Temel yüzeyler', f: R`\begin{gathered}x^2+y^2+z^2=R^2\ \text{küre},\qquad \frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1\ \text{elipsoit}\\ z=x^2+y^2\ \text{paraboloit},\qquad z^2=x^2+y^2\ \text{koni},\qquad x^2+y^2=R^2\ \text{silindir}\\ x^2+y^2-z^2=1\ \text{tek kanatlı},\qquad x^2+y^2-z^2=-1\ \text{iki kanatlı hiperboloit}\end{gathered}` },
      { s: 6, l: 'Kutupsal limit testi', f: R`\begin{gathered}x=r\cos\theta,\ y=r\sin\theta:\quad |f-L|\le g(r)\to0\ \Rightarrow\ \lim=L\\ f=h(\theta)\ \text{(sabit değil)}\ \Rightarrow\ \text{limit yok}\end{gathered}` }
    ],

    partials: [
      { s: 0, l: 'Tanım', f: R`f_x(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}{h},\qquad f_y(a,b)=\lim_{k\to0}\frac{f(a,b+k)-f(a,b)}{k}`, n: 'Geometrik anlam: y = b (veya x = a) kesitindeki teğet eğimi.' },
      { s: 1, l: 'İkinci mertebe gösterimi', f: R`f_{xy}=(f_x)_y=\frac{\partial^2 f}{\partial y\,\partial x},\qquad f_{xy}=f_{yx}\ \ (\text{karma türevler sürekliyse})` },
      { s: 1, l: 'Laplace (harmonik) denklemi', f: R`f_{xx}+f_{yy}=0`, n: 'Örn. ln(x² + y²), eˣ sin y, x² − y² harmoniktir.' },
      { s: 2, l: 'Tek parametreli zincir', f: R`\frac{dw}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}+f_z\frac{dz}{dt}` },
      { s: 3, l: 'Kapalı türev (bir denklem)', f: R`F(x,y)=0:\ \frac{dy}{dx}=-\frac{F_x}{F_y},\qquad F(x,y,z)=0:\ z_x=-\frac{F_x}{F_z},\ z_y=-\frac{F_y}{F_z}` },
      { s: 3, l: 'İki yüzeyin kesişim eğrisi', f: R`F=0,\ G=0:\quad \frac{dy}{dx}=-\frac{\begin{vmatrix}F_x&F_z\\G_x&G_z\end{vmatrix}}{\begin{vmatrix}F_y&F_z\\G_y&G_z\end{vmatrix}}`, n: 'İki denklemi x’e göre türet: F_x + F_y y′ + F_z z′ = 0 ve G için aynısı; Cramer ile y′ çöz.' },
      { s: 4, l: 'Diferansiyellenebilirlik', f: R`\lim_{(h,k)\to(0,0)}\frac{f(a+h,b+k)-f(a,b)-f_xh-f_yk}{\sqrt{h^2+k^2}}=0` },
      { s: 4, l: 'Gerektirme zinciri', f: R`C^1\ \Rightarrow\ \text{diferansiyellenebilir}\ \Rightarrow\ \text{sürekli ve }f_x,f_y\text{ var}`, n: 'Tersleri genelde doğru değil: f_x, f_y var olsa da f süreksiz olabilir.' },
      { s: 4, l: 'Lineer yaklaşım', f: R`L(x,y)=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)` },
      { s: 5, l: 'İki parametreli zincir', f: R`z_s=f_x x_s+f_y y_s,\qquad z_t=f_x x_t+f_y y_t` },
      { s: 5, l: 'Kutupsal dönüşümde zincir', f: R`\begin{gathered}z_r=f_x\cos\theta+f_y\sin\theta,\qquad z_\theta=-f_x\,r\sin\theta+f_y\,r\cos\theta\\ f_x^2+f_y^2=z_r^2+\frac{1}{r^2}z_\theta^2\end{gathered}` },
      { s: 5, l: 'İkinci türevde zincir', f: R`\frac{\partial}{\partial s}(f_x)=f_{xx}x_s+f_{xy}y_s`, n: 'f_x ve f_y de (s, t)’ye bağlıdır; çarpım kuralını unutma.' }
    ],

    gradient: [
      { s: 0, l: 'Gradyan', f: R`\nabla f=(f_x,f_y,f_z)`, n: 'Kurallar: ∇(f + g) = ∇f + ∇g, ∇(fg) = f∇g + g∇f.' },
      { s: 0, l: 'En hızlı değişim', f: R`\max_{\mathbf u}D_{\mathbf u}f=\lVert\nabla f\rVert\ (\text{yön }\nabla f),\qquad \min=-\lVert\nabla f\rVert\ (\text{yön }-\nabla f)`, n: 'D_u f = 0 olan yönler ∇f’ye diktir.' },
      { s: 1, l: 'Yönlü türev', f: R`D_{\mathbf u}f=\nabla f\cdot\mathbf u=\lVert\nabla f\rVert\cos\theta,\qquad \mathbf u=\frac{\mathbf v}{\lVert\mathbf v\rVert}`, n: 'Açıyla verilen yön: u = (cos α, sin α) ⇒ D_u f = f_x cos α + f_y sin α.' },
      { s: 1, l: 'Tanım', f: R`D_{\mathbf u}f(a,b)=\lim_{h\to0}\frac{f(a+hu_1,\,b+hu_2)-f(a,b)}{h}` },
      { s: 2, l: 'Teğet düzlem (z = f)', f: R`z-z_0=f_x(a,b)(x-a)+f_y(a,b)(y-b),\qquad z_0=f(a,b)` },
      { s: 2, l: 'Lineer yaklaşım', f: R`f(a+\Delta x,\,b+\Delta y)\approx f(a,b)+f_x\,\Delta x+f_y\,\Delta y` },
      { s: 3, l: 'Toplam diferansiyel', f: R`dz=f_x\,dx+f_y\,dy,\qquad \Delta z\approx dz`, n: 'Bağıl hata: f = xᵃyᵇ ise df/f = a·dx/x + b·dy/y.' },
      { s: 3, l: 'Seviye yüzeyi: teğet düzlem ve normal doğru', f: R`\begin{gathered}F_x(P)(x-x_0)+F_y(P)(y-y_0)+F_z(P)(z-z_0)=0\\ \frac{x-x_0}{F_x(P)}=\frac{y-y_0}{F_y(P)}=\frac{z-z_0}{F_z(P)}\end{gathered}`, n: 'z = f(x, y) için F = f − z, normal (f_x, f_y, −1).' },
      { s: 4, l: 'Seviye eğrisine teğet', f: R`f_x(a,b)(x-a)+f_y(a,b)(y-b)=0,\qquad \nabla f\perp\text{seviye eğrisi}` },
      { s: 4, l: 'İki yüzeyin kesişim eğrisi', f: R`\mathbf v=\nabla F(P)\times\nabla G(P)`, n: 'Kesişim eğrisinin P’deki teğet doğrultusu; yüzeyler arası açı normallerin açısıdır.' }
    ],

    extrema: [
      { s: 0, l: 'Kritik nokta', f: R`f_x=0,\ f_y=0\quad\text{veya}\quad f_x,f_y\text{ tanımsız}` },
      { s: 1, l: 'İkinci türev testi', f: R`D=\begin{vmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{vmatrix}=f_{xx}f_{yy}-f_{xy}^2`, n: 'D > 0, f_xx > 0: min · D > 0, f_xx < 0: maks · D < 0: eyer · D = 0: test karar vermez.' },
      { s: 1, l: 'Karar vermeyen durumda', f: R`D=0\ \Rightarrow\ f(a+h,b+k)-f(a,b)\ \text{işaretini incele}`, n: 'Örn. orijinde x⁴ + y⁴ minimumdur, x³ + y³ ekstremum değildir; ikisinde de D = 0.' },
      { s: 2, l: 'Mutlak ekstremum adayları', f: R`\text{iç kritik noktalar}\ \cup\ \text{sınır adayları}\ \cup\ \text{köşeler}`, n: 'Kapalı-sınırlı bölgede sürekli f için mutlak uçlar mutlaka vardır.' },
      { s: 2, l: 'Sınırı parametrele', f: R`\begin{gathered}x^2+y^2=a^2:\ x=a\cos t,\ y=a\sin t\\ \text{doğru parçası }y=mx+n:\ g(x)=f(x,mx+n)\end{gathered}`, n: 'Tek değişkenli g’nin kritik noktalarını ve uç noktalarını al.' },
      { s: 3, l: 'Lagrange (iki değişken)', f: R`\nabla f=\lambda\nabla g,\quad g(x,y)=c\ \Longleftrightarrow\ \begin{cases}f_x=\lambda g_x\\ f_y=\lambda g_y\\ g=c\end{cases}`, n: 'λ’yı yok etmek için f_x g_y = f_y g_x eşitliği işe yarar.' },
      { s: 4, l: 'Lagrange (üç değişken, bir veya iki kısıt)', f: R`\nabla f=\lambda\nabla g\qquad\text{veya}\qquad \nabla f=\lambda\nabla g+\mu\nabla h` },
      { s: 4, l: 'Uzaklık problemi', f: R`\min d\iff\min d^2=(x-x_0)^2+(y-y_0)^2+(z-z_0)^2`, n: 'Kontrol: orijinin ax + by + cz = d düzlemine uzaklığı |d|/√(a² + b² + c²).' }
    ],

    'double-integrals': [
      { s: 0, l: 'Riemann toplamı', f: R`\iint_R f\,dA=\lim_{\lVert P\rVert\to0}\sum_{i,j}f(x_i^*,y_j^*)\,\Delta A_{ij}` },
      { s: 0, l: 'Fubini ve ayrılabilir integrand', f: R`\iint_{[a,b]\times[c,d]}g(x)h(y)\,dA=\left(\int_a^b g\,dx\right)\left(\int_c^d h\,dy\right)` },
      { s: 0, l: 'Özellikler', f: R`\begin{gathered}\iint_R(\alpha f+\beta g)=\alpha\iint_R f+\beta\iint_R g,\qquad \iint_{R_1\cup R_2}=\iint_{R_1}+\iint_{R_2}\\ f\le g\ \Rightarrow\ \iint_R f\le\iint_R g\end{gathered}`, n: 'R₁ ve R₂ yalnız sınırda kesişiyorsa toplanabilir.' },
      { s: 1, l: 'Tip I ve Tip II', f: R`\int_a^b\!\int_{g_1(x)}^{g_2(x)}f\,dy\,dx,\qquad \int_c^d\!\int_{h_1(y)}^{h_2(y)}f\,dx\,dy`, n: 'Dış sınırlar sabit, iç sınırlar yalnız dış değişkene bağlı.' },
      { s: 2, l: 'Sıra değiştirme kalıbı', f: R`\int_0^1\!\int_{x}^{1}F(y)\,dy\,dx=\int_0^1\!\int_0^{y}F(y)\,dx\,dy=\int_0^1 yF(y)\,dy`, n: 'e^(y²), sin(y²), (sin y)/y gibi ilkeli olmayan ifadelerde kullan.' },
      { s: 3, l: 'Alan, hacim, ortalama', f: R`A=\iint_R dA,\qquad V=\iint_R(z_{\text{üst}}-z_{\text{alt}})\,dA,\qquad f_{\text{ort}}=\frac{1}{A}\iint_R f\,dA` },
      { s: 3, l: 'Kütle ve kütle merkezi', f: R`m=\iint_R\delta\,dA,\qquad \bar x=\frac{1}{m}\iint_R x\delta\,dA,\qquad \bar y=\frac{1}{m}\iint_R y\delta\,dA`, n: 'M_y = ∬ xδ dA, M_x = ∬ yδ dA (eksene uzaklıkla çarp).' },
      { s: 4, l: 'Jakobiyen', f: R`J=\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}x_u&x_v\\y_u&y_v\end{vmatrix},\qquad dA=|J|\,du\,dv` },
      { s: 4, l: 'Ters Jakobiyen', f: R`\frac{\partial(x,y)}{\partial(u,v)}=\frac{1}{\partial(u,v)/\partial(x,y)}`, n: 'u, v; x ve y cinsinden verildiyse x, y’yi çözmeden kullan.' }
    ],

    'polar-jacobian': [
      { s: 0, l: 'Kutupsal alan elemanı', f: R`dA=r\,dr\,d\theta,\qquad \iint_R f\,dA=\int_\alpha^\beta\!\int_{r_1(\theta)}^{r_2(\theta)}f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta`, n: 'Polar Jakobiyen: |∂(x, y)/∂(r, θ)| = r.' },
      { s: 0, l: 'Disk ve halka', f: R`x^2+y^2\le a^2:\ 0\le r\le a,\ 0\le\theta\le2\pi;\qquad a^2\le x^2+y^2\le b^2:\ a\le r\le b` },
      { s: 1, l: 'Eksen dışı çemberler', f: R`\begin{gathered}x^2+y^2=2ax:\ r=2a\cos\theta,\ -\tfrac{\pi}{2}\le\theta\le\tfrac{\pi}{2}\\ x^2+y^2=2ay:\ r=2a\sin\theta,\ 0\le\theta\le\pi\end{gathered}`, n: 'a > 0.' },
      { s: 2, l: 'Gauss integrali', f: R`\int_{-\infty}^{\infty}e^{-x^2}dx=\sqrt\pi,\qquad \int_0^\infty e^{-x^2}dx=\frac{\sqrt\pi}{2},\qquad \int_{-\infty}^{\infty}\frac{1}{\sqrt{2\pi}}e^{-x^2/2}dx=1` },
      { s: 2, l: 'Disk üzerinde Gauss', f: R`\iint_{x^2+y^2\le a^2}e^{-(x^2+y^2)}\,dA=\pi\bigl(1-e^{-a^2}\bigr)` },
      { s: 2, l: 'Hazır hacimler', f: R`\begin{gathered}V_{\text{küre}}=\frac43\pi a^3,\qquad V\bigl(z=a^2-x^2-y^2,\ z\ge0\bigr)=\frac{\pi a^4}{2}\\ V_{\text{koni}}=\frac13\pi a^2h\end{gathered}`, n: 'Sonucunu bu değerlerle kontrol et.' },
      { s: 3, l: 'Genel değişken dönüşümü', f: R`\iint_R f(x,y)\,dx\,dy=\iint_S f\bigl(x(u,v),y(u,v)\bigr)\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv` },
      { s: 4, l: 'Doğrusal dönüşüm', f: R`u=ax+by,\ v=cx+dy\ \Rightarrow\ dA=\frac{du\,dv}{|ad-bc|}` },
      { s: 4, l: 'Elips', f: R`x=ar\cos\theta,\ y=br\sin\theta:\ dA=ab\,r\,dr\,d\theta,\qquad A_{\text{elips}}=\pi ab` },
      { s: 4, l: 'Hiperbolik dönüşüm', f: R`u=xy,\ v=\frac{y}{x}\ (x,y>0):\quad \frac{\partial(u,v)}{\partial(x,y)}=2v,\quad dA=\frac{du\,dv}{2v}` }
    ],

    'triple-integrals': [
      { s: 0, l: 'İzdüşümle kurulum', f: R`\iiint_E f\,dV=\iint_D\left[\int_{u_1(x,y)}^{u_2(x,y)}f\,dz\right]dA`, n: '6 farklı integrasyon sırası vardır; izdüşümü en sade olanı seç.' },
      { s: 0, l: 'Dörtyüzlü', f: R`\frac{x}{a}+\frac{y}{b}+\frac{z}{c}\le1,\ x,y,z\ge0:\quad V=\frac{abc}{6}`, n: 'İç sınır: 0 ≤ z ≤ c(1 − x/a − y/b).' },
      { s: 1, l: 'Hacim, kütle, momentler', f: R`\begin{gathered}V=\iiint_E dV,\qquad m=\iiint_E\delta\,dV\\ M_{yz}=\iiint_E x\delta\,dV,\quad M_{xz}=\iiint_E y\delta\,dV,\quad M_{xy}=\iiint_E z\delta\,dV\end{gathered}` },
      { s: 1, l: 'Kütle merkezi', f: R`\bar x=\frac{M_{yz}}{m},\qquad \bar y=\frac{M_{xz}}{m},\qquad \bar z=\frac{M_{xy}}{m}`, n: 'Bölge ve yoğunluk simetrikse ilgili koordinat 0.' },
      { s: 2, l: 'Silindirik koordinatlar', f: R`x=r\cos\theta,\ y=r\sin\theta,\ z=z,\qquad x^2+y^2=r^2,\qquad dV=r\,dz\,dr\,d\theta` },
      { s: 3, l: 'Küresel koordinatlar', f: R`\begin{gathered}x=\rho\sin\phi\cos\theta,\quad y=\rho\sin\phi\sin\theta,\quad z=\rho\cos\phi\\ \rho^2=x^2+y^2+z^2,\quad r=\rho\sin\phi,\quad dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta\end{gathered}`, n: '0 ≤ φ ≤ π (+z ekseninden), 0 ≤ θ ≤ 2π.' },
      { s: 4, l: 'Yüzeylerin küresel karşılığı', f: R`\begin{gathered}x^2+y^2+z^2=a^2\iff\rho=a,\qquad z=\sqrt{x^2+y^2}\iff\phi=\tfrac\pi4\\ z=\sqrt3\sqrt{x^2+y^2}\iff\phi=\tfrac\pi6,\qquad x^2+y^2+(z-a)^2=a^2\iff\rho=2a\cos\phi\\ z=a\iff\rho=a\sec\phi,\qquad x^2+y^2=a^2\iff\rho\sin\phi=a\end{gathered}`, n: 'Genel koni z = k√(x² + y²) ⇔ tan φ = 1/k (k > 0).' },
      { s: 4, l: 'Dondurma külahı', f: R`0\le\rho\le a,\ 0\le\phi\le\phi_0:\quad V=\frac{2\pi a^3}{3}\bigl(1-\cos\phi_0\bigr)`, n: 'φ₀ = π/2 yarım küre, φ₀ = π tam küre hacmini verir.' }
    ],

    'line-integrals': [
      { s: 0, l: 'Skaler eğrisel integral', f: R`\int_C f\,ds=\int_a^b f(\mathbf r(t))\,\lVert\mathbf r'(t)\rVert\,dt`, n: 'Yönden bağımsız. f = 1 → yay uzunluğu; f = δ → telin kütlesi.' },
      { s: 0, l: 'Hazır parametrizasyonlar', f: R`\begin{gathered}\text{doğru parçası }P\to Q:\ \mathbf r(t)=(1-t)P+tQ,\ 0\le t\le1\\ \text{çember: }(a\cos t,\ a\sin t),\ 0\le t\le2\pi\ (\text{saat yönünün tersi})\\ y=g(x):\ ds=\sqrt{1+g'(x)^2}\,dx\end{gathered}` },
      { s: 1, l: 'İş / dolaşım', f: R`\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt=\int_C P\,dx+Q\,dy+R\,dz`, n: 'Yön ters dönerse işaret değişir.' },
      { s: 2, l: 'Temel teorem', f: R`\mathbf F=\nabla f\ \Rightarrow\ \int_C\mathbf F\cdot d\mathbf r=f(B)-f(A)` },
      { s: 2, l: 'Denk ifadeler (bağlantılı açık bölge)', f: R`\mathbf F=\nabla f\iff\text{yoldan bağımsız}\iff\oint_C\mathbf F\cdot d\mathbf r=0\ \ \text{her kapalı }C` },
      { s: 3, l: 'Korunumluluk testi', f: R`\begin{gathered}\text{2B: }Q_x=P_y\\ \text{3B: }\nabla\times\mathbf F=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ \partial_x&\partial_y&\partial_z\\ P&Q&R\end{vmatrix}=\mathbf 0\end{gathered}`, n: 'Yeter koşul olması için bölge basit bağlantılı olmalı.' },
      { s: 3, l: 'Potansiyel bulma', f: R`f=\int P\,dx+g(y,z),\qquad f_y=Q\Rightarrow g_y,\qquad f_z=R\Rightarrow g_z` },
      { s: 3, l: 'Klasik karşı örnek', f: R`\mathbf F=\left(\frac{-y}{x^2+y^2},\frac{x}{x^2+y^2}\right):\ Q_x=P_y,\ \text{ama}\ \oint_{x^2+y^2=1}\mathbf F\cdot d\mathbf r=2\pi`, n: 'Orijin bölgede bir deliktir; orijini çevreleyen her CCW eğride sonuç 2π.' },
      { s: 4, l: 'Green teoremi', f: R`\oint_C P\,dx+Q\,dy=\iint_R\left(Q_x-P_y\right)dA`, n: 'C pozitif yönlü (saat yönünün tersi, bölge solda); CW ise önüne eksi.' },
      { s: 4, l: 'Alan formülleri', f: R`A=\oint_C x\,dy=-\oint_C y\,dx=\frac12\oint_C\bigl(x\,dy-y\,dx\bigr)`, n: 'Elips (a cos t, b sin t) için A = πab.' },
      { s: 4, l: 'Delikli bölge', f: R`\oint_{C_{\text{dış}}^{\circlearrowleft}}+\oint_{C_{\text{iç}}^{\circlearrowright}}=\iint_R\left(Q_x-P_y\right)dA`, n: 'İç sınır saat yönünde dolaşılır (bölge yine solda kalır).' }
    ]
  };
})();
