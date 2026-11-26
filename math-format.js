(() => {
'use strict';
const R = String.raw;
// Formüller tek tek yazılır: farklı anlamlara sahip metinleri otomatik tahmin etmez.
const formulas = {
'Kutupsal nokta ve negatif yarıçap':[R`x=r\cos\theta,\quad y=r\sin\theta,\quad x^2+y^2=r^2`,R`(r,\theta)=(r,\theta+2k\pi)=(-r,\theta+(2k+1)\pi),\quad k\in\mathbb Z`],
'Çemberleri ve doğruları tanı':[R`r=a\cos\theta\quad\Rightarrow\quad\left(x-\frac a2\right)^2+y^2=\left(\frac a2\right)^2`,R`r=a\sin\theta\quad\Rightarrow\quad x^2+\left(y-\frac a2\right)^2=\left(\frac a2\right)^2`],
'Grafiği beş adımda çiz':[R`x(\theta)=r(\theta)\cos\theta,\qquad y(\theta)=r(\theta)\sin\theta`],
'Simetriyi dönüşümle kontrol et':[R`f(-\theta)=f(\theta)\quad\Rightarrow\quad x\text{ eksenine göre simetri}`,R`f(\pi-\theta)=f(\theta)\quad\Rightarrow\quad y\text{ eksenine göre simetri}`,R`f(\theta+\pi)=f(\theta)\quad\Rightarrow\quad\text{orijine göre simetri}`],
'Kardiyoid: şekli değerlerle kur':[R`\begin{array}{c|ccccc}\theta&0&\frac\pi2&\pi&\frac{3\pi}2&2\pi\\\hline r&0&1&2&1&0\end{array}`],
'Gül eğrileri ve negatif r':[R`n\text{ tek}\;\Rightarrow\;n\text{ yaprak},\qquad n\text{ çift}\;\Rightarrow\;2n\text{ yaprak}`,R`\text{Her yaprağın en büyük uzaklığı}=|a|`],
'Limason ve iç döngü':[R`r=1+2\cos\theta=0\quad\Rightarrow\quad\theta=\frac{2\pi}3,\;\frac{4\pi}3`],
'Kutupsal eğride teğetin eğimi':[R`\frac{dx}{d\theta}=r'\cos\theta-r\sin\theta`,R`\frac{dy}{d\theta}=r'\sin\theta+r\cos\theta`,R`\frac{dy}{dx}=\frac{r'\sin\theta+r\cos\theta}{r'\cos\theta-r\sin\theta}`],
'Alanı kur':[R`A=\frac12\int_{\alpha}^{\beta}r^2\,d\theta`,R`A_{\text{iki eğri}}=\frac12\int_{\alpha}^{\beta}\!\left(R^2-r^2\right)\,d\theta`],
'Eğri uzunluğu':[R`L=\int_{\alpha}^{\beta}\sqrt{r^2+\left(\frac{dr}{d\theta}\right)^2}\,d\theta`],
'İşlemin anlamını seç':[R`\mathbf u\cdot\mathbf v=u_1v_1+u_2v_2+u_3v_3,\qquad \hat{\mathbf u}=\frac{\mathbf u}{\lVert\mathbf u\rVert}`],
'Doğru: bir nokta ve bir doğrultu':[R`(x,y,z)=(x_0,y_0,z_0)+t(a,b,c)`],
'Düzlem: bir nokta ve bir normal':[R`a(x-x_0)+b(y-y_0)+c(z-z_0)=0`],
'Vektör değerli fonksiyonlar':[R`\mathbf r'(t)=\bigl(x'(t),y'(t),z'(t)\bigr),\qquad \mathbf T(t)=\frac{\mathbf r'(t)}{\lVert\mathbf r'(t)\rVert}`],
'Önce fonksiyonun tanımlı olduğu yer':[R`\sqrt{g}\;\Rightarrow\;g\ge 0,\quad \ln g\;\Rightarrow\;g>0,\quad \frac1g\;\Rightarrow\;g\ne 0`],
'Her yoldan aynı sonuç':[R`\lim_{(x,y)\to(a,b)}f(x,y)=L`],
'Varlığı nasıl gösterirsin?':[R`0\le |f(x,y)|\le C\rho,\quad \rho\to0\quad\Rightarrow\quad f(x,y)\to0`],
'Sürekliliğin üç şartı':[R`f(a,b)\text{ tanımlı},\quad \lim_{(x,y)\to(a,b)} f(x,y)=f(a,b)`],
'Bir değişken hareket eder':[R`f_x(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}{h}`],
'İkinci ve karma türev':[R`f_{xy}=\frac{\partial}{\partial y}(f_x),\qquad f_{yx}=\frac{\partial}{\partial x}(f_y)`],
'Zincir kuralı: yolları topla':[R`\frac{dz}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}`],
'Kapalı fonksiyonda türev':[R`z_x=-\frac{F_x}{F_z},\qquad z_y=-\frac{F_y}{F_z}\qquad(F_z\ne0)`],
'Gradyan bir vektördür':[R`\nabla f=(f_x,f_y),\qquad \text{en büyük yönlü türev}=\lVert\nabla f\rVert`],
'Yönlü türev için birim yön':[R`\mathbf u=\frac{\mathbf v}{\lVert\mathbf v\rVert},\qquad D_{\mathbf u}f=\nabla f\cdot\mathbf u`],
'Yüzeye yerel bir düzlem':[R`z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)`],
'Diferansiyel ve normal':[R`df=f_x\,dx+f_y\,dy`,R`\text{Normal doğru: }\mathbf r(t)=P+t\nabla F(P)`],
'Açıları radyanla kullan':[R`180^\circ=\pi\text{ radyan},\qquad90^\circ=\frac\pi2,\qquad360^\circ=2\pi`],
'Temel özdeşlikler':[R`\sin^2\theta+\cos^2\theta=1,\qquad1+\tan^2\theta=\sec^2\theta`,R`\tan\theta=\frac{\sin\theta}{\cos\theta},\qquad\sec\theta=\frac1{\cos\theta}`],
'Alan sorularının anahtarı: kareleri indir':[R`\sin^2\theta=\frac{1-\cos(2\theta)}2,\qquad\cos^2\theta=\frac{1+\cos(2\theta)}2`,R`2\sin\theta\cos\theta=\sin(2\theta)`],
'Yarım açı ve eğri uzunluğu':[R`1+\cos\theta=2\cos^2\left(\frac\theta2\right),\qquad1-\cos\theta=2\sin^2\left(\frac\theta2\right)`,R`\sqrt{u^2}=|u|`],
'Simetri ve periyot':[R`\sin(-\theta)=-\sin\theta,\qquad\cos(-\theta)=\cos\theta`,R`\sin(\theta+2\pi)=\sin\theta,\qquad\cos(\theta+2\pi)=\cos\theta`,R`\sin(\pi-\theta)=\sin\theta,\qquad\cos(\pi-\theta)=-\cos\theta`],
'Sık kullanılan türevler':[R`(\sin\theta)'=\cos\theta,\qquad(\cos\theta)'=-\sin\theta`,R`(\tan\theta)'=\sec^2\theta`,R`(\sin(k\theta))'=k\cos(k\theta),\qquad(\cos(k\theta))'=-k\sin(k\theta)`],
'Doğrusallık ve kuvvet kuralı':[R`\int(af+bg)\,d\theta=a\int f\,d\theta+b\int g\,d\theta`,R`\int\theta^n\,d\theta=\frac{\theta^{n+1}}{n+1}+C\quad(n\ne-1)`,R`\int\frac1\theta\,d\theta=\ln|\theta|+C\quad(\theta\ne0)`],
'Temel trigonometrik integraller':[R`\int\sin(k\theta)\,d\theta=-\frac{\cos(k\theta)}{k}+C`,R`\int\cos(k\theta)\,d\theta=\frac{\sin(k\theta)}{k}+C`,R`\int\sec^2\theta\,d\theta=\tan\theta+C`,R`\int\sin\theta\cos\theta\,d\theta=\frac{\sin^2\theta}{2}+C`],
'Karelerin hazır integralleri':[R`\int\cos^2\theta\,d\theta=\frac\theta2+\frac{\sin(2\theta)}4+C`,R`\int\sin^2\theta\,d\theta=\frac\theta2-\frac{\sin(2\theta)}4+C`],
'Belirli integral ve sık çıkan sonuçlar':[R`\int_a^b f(\theta)\,d\theta=F(b)-F(a)`,R`\int_0^{\pi/2}\sin^2\theta\,d\theta=\int_0^{\pi/2}\cos^2\theta\,d\theta=\frac\pi4`,R`\int_0^\pi\sin^2\theta\,d\theta=\int_0^\pi\cos^2\theta\,d\theta=\frac\pi2`,R`\int_0^{2\pi}\sin^2\theta\,d\theta=\int_0^{2\pi}\cos^2\theta\,d\theta=\pi`],
'Değişken değiştirme':[R`u=g(\theta)\quad\Rightarrow\quad du=g'(\theta)\,d\theta`,R`\int 2\sin\theta\cos\theta\,d\theta\;:\quad u=\sin\theta`,R`\int 2u\,du=u^2+C=\sin^2\theta+C`],
'Mutlak değerde aralığı böl':[R`\int_0^{2\pi}\left|\cos\left(\frac\theta2\right)\right|d\theta`,R`=\int_0^\pi\cos\left(\frac\theta2\right)d\theta-\int_\pi^{2\pi}\cos\left(\frac\theta2\right)d\theta`,R`=2+2=4`]
};
function render(source,display){try {return window.katex.renderToString(source,{displayMode:display,throwOnError:true,strict:'ignore',trust:false});}catch{return null;}}
function formula(section){const entries=formulas[section.title];if(!entries)return null;const html=entries.map(expr=>render(expr,true));return html.every(Boolean)?html.join(''):null;}
// Yalnız açık ve kısa kesirleri satır içinde çevir; sözcükleri veya URL'leri yorumlama.
function inlineEscaped(text){
 if(!window.katex)return text;
 const toTex=s=>s.replace(/π/g,'\\pi ').replace(/θ/g,'\\theta ').replace(/ρ/g,'\\rho ').replace(/√(\d+)/g,'\\sqrt{$1}').replace(/−/g,'-');
 const bound=s=>{const parts=s.trim().split('/');return parts.length===2?`\\frac{${toTex(parts[0])}}{${toTex(parts[1])}}`:toTex(s.trim());};
 const pattern=/∫\[([^,\]]+),([^\]]+)\]|(?:√\d+|(?:\d+)?π|(?:d[xyz]|dθ)|\d+|θ)\/(?:\d+|(?:\d+)?π|dθ|d[xyz]|θ)(?![\p{L}\p{N}])/gu;
 return text.replace(pattern,(part,lower,upper)=>{
  if(lower!==undefined)return render(`\\displaystyle\\int_{${bound(lower)}}^{${bound(upper)}}`,false)||part;
  const [n,d]=part.split('/');return render(`\\frac{${toTex(n)}}{${toTex(d)}}`,false)||part;
 });
}
window.MAT3_MATH={formula,inlineEscaped};
})();
