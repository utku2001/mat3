// Hocanın tahta notlarından aktarılan ders kayıtları. Yeni ders için diziye bir kayıt ekle;
// fotoğraflar mat1/ders-notlari/<ders id>/ altında, yalnızca tahta görünecek şekilde kırpılmış durur.
(() => {
  'use strict';
  const R = String.raw;

  window.MAT1_DERS_NOTLARI = [{
    id: 'lhopital',
    title: 'Belirsiz biçimler ve L’Hôpital kuralı',
    moduleId: 'lhopital-extrema',
    meta: 'Tahta fotoğrafları · 2 Ocak 2027',
    intro: [
      R`L’Hôpital kuralı yalnızca $\frac00$ ve $\frac{\pm\infty}{\pm\infty}$ biçimindeki bölümlere uygulanır. Diğer belirsizlikler önce bu iki biçimden birine çevrilir.`
    ],
    forms: [
      {name: R`\frac00,\quad \frac{\pm\infty}{\pm\infty}`, title: 'Bölüm', how: [R`\lim\frac fg=\lim\frac{f'}{g'}`], note: 'Pay ile paydanın türevini ayrı ayrı al. Her adımdan önce belirsizliğin sürdüğünü kontrol et.'},
      {name: R`0\cdot\infty`, title: 'Çarpım', how: [R`f\cdot g=\frac{f}{1/g}=\frac{g}{1/f}`], note: 'Çarpanlardan birini paydaya indir. Türevi kolay olan yazımı seç.'},
      {name: R`\infty-\infty`, title: 'Fark', how: [R`\frac1a-\frac1b=\frac{b-a}{ab}`, R`\ln a-\ln b=\ln\frac ab`], note: 'Payda eşitle ya da logaritmaları birleştir; tek bir ifade elde et.'},
      {name: R`1^\infty,\quad 0^0,\quad \infty^0`, title: 'Kuvvet', how: [R`f^{\,g}=e^{\,g\ln f}`, R`\lim g\ln f=L\;\Rightarrow\;\lim f^{\,g}=e^{L}`], note: 'Önce üsteki L limitini bul. Cevap L değil, e üzeri L’dir.'}
    ],
    groups: [
      {title: '0/0 biçimi', examples: [
        {
          title: 'Köklü pay, arcsin payda', photo: 2,
          prompt: [R`$$\lim_{x\to0}\frac{1-\sqrt{1-x^2}}{\arcsin x}$$`],
          steps: [
            [R`$x=0$ koyunca $\frac00$ çıkar, L’Hôpital uygulanabilir.`],
            [R`Payın türevi için zincir kuralı:`, R`$$\left(\sqrt{1-x^2}\right)'=\tfrac12(1-x^2)^{-1/2}(-2x)=\frac{-x}{\sqrt{1-x^2}}$$`, R`Önündeki eksi ile payın türevi $\frac{x}{\sqrt{1-x^2}}$ olur.`],
            [R`$(\arcsin x)'=\frac1{\sqrt{1-x^2}}$ olduğundan kökler sadeleşir:`, R`$$\lim_{x\to0}\frac{\dfrac{x}{\sqrt{1-x^2}}}{\dfrac1{\sqrt{1-x^2}}}=\lim_{x\to0}x=0$$`]
          ],
          answer: '$0$'
        },
        {
          title: 'Üstel fark', photo: 3,
          prompt: [R`$$\lim_{x\to0}\frac{e^{x^2}-e^{-x^2}}{x^2}$$`],
          steps: [
            [R`Biçim $\frac{1-1}{0}=\frac00$.`],
            [R`$(e^f)'=e^f f'$ ile L’Hôpital uygula. İkinci terimde iki eksi birbirini götürür:`, R`$$\lim_{x\to0}\frac{2xe^{x^2}+2xe^{-x^2}}{2x}$$`],
            [R`$2x$ ortak çarpanını sadeleştir:`, R`$$\lim_{x\to0}\left(e^{x^2}+e^{-x^2}\right)=1+1=2$$`]
          ],
          answer: '$2$'
        },
        {
          title: 'arctan ve logaritma birlikte', photo: 3,
          note: 'Tahtada bu sorunun çözümü yarım kalmış. Aşağıdaki çözüm siteye hazırlanırken tamamlandı.',
          prompt: [R`$$\lim_{x\to0}\frac{x\arctan x-\ln\sqrt{1+x^2}}{x^2}$$`],
          steps: [
            [R`Biçim $\frac00$. Türevden önce logaritmayı sadeleştir: $\ln\sqrt{1+x^2}=\frac12\ln(1+x^2)$.`],
            [R`Payın türevinde iki terim birbirini götürür:`, R`$$\arctan x+\frac{x}{1+x^2}-\frac12\cdot\frac{2x}{1+x^2}=\arctan x$$`],
            [R`Kalan limit yine $\frac00$; bir kez daha L’Hôpital uygula:`, R`$$\lim_{x\to0}\frac{\arctan x}{2x}=\lim_{x\to0}\frac{\dfrac1{1+x^2}}{2}=\frac12$$`]
          ],
          answer: R`$\frac12$`
        }
      ]},
      {title: '∞/∞ biçimi', examples: [
        {
          title: 'Logaritma, doğrusal ve üstel terimler', photo: 2,
          prompt: [R`$$\lim_{x\to\infty}\frac{\ln x+x}{e^x+x}$$`],
          steps: [
            [R`Sonucu önceden tahmin et: $x>0$ için $\ln x<x<e^x$ ve sonsuzda $e^x$ diğerlerinden çok daha hızlı büyür. Limitin 0 olması beklenir.`],
            [R`Biçim $\frac\infty\infty$. L’Hôpital uygula, sonra pay ve paydayı $x$ ile çarp:`, R`$$\lim_{x\to\infty}\frac{\dfrac1x+1}{e^x+1}=\lim_{x\to\infty}\frac{x+1}{x(e^x+1)}$$`],
            [R`Biçim yine $\frac\infty\infty$. Paydada çarpım kuralıyla bir kez daha:`, R`$$\lim_{x\to\infty}\frac{1}{(e^x+1)+xe^x}=0$$`]
          ],
          answer: '$0$'
        }
      ]},
      {title: '0·∞ biçimi', examples: [
        {
          title: 'x ile arcsin çarpımı, iki yol', photo: 3,
          prompt: [R`$$\lim_{x\to\infty}x\arcsin(e^{-x})$$`],
          steps: [
            [R`Biçim $\infty\cdot0$. Birinci yol $\frac{\arcsin(e^{-x})}{1/x}$ yazıp L’Hôpital uygulamaktır; türev $(\arcsin f)'=\frac{f'}{\sqrt{1-f^2}}$ yüzünden uzar. İkinci yol daha kısa.`],
            [R`İkinci yol: $e^{-x}$ ile çarp ve böl.`, R`$$\lim_{x\to\infty}x\cdot\frac{\arcsin(e^{-x})}{e^{-x}}\cdot e^{-x}$$`],
            [R`Ortadaki kesir için $u=\arcsin(e^{-x})$ koy. O zaman $\sin u=e^{-x}$ ve $x\to\infty$ iken $u\to0$:`, R`$$\lim_{u\to0}\frac{u}{\sin u}=1$$`],
            [R`Geriye $\frac\infty\infty$ biçiminde bir limit kalır:`, R`$$\lim_{x\to\infty}xe^{-x}=\lim_{x\to\infty}\frac{x}{e^x}=\lim_{x\to\infty}\frac1{e^x}=0$$`]
          ],
          answer: '$0$'
        },
        {
          title: 'Temel sinüs limitini ortaya çıkarma', photo: 4,
          prompt: [R`$$\lim_{x\to\infty}x\,\sin\!\left(\frac{x}{x^2+\ln x}\right)$$`],
          steps: [
            [R`Sinüsün içine $u$ de. L’Hôpital ile $u\to0$:`, R`$$\lim_{x\to\infty}\frac{x}{x^2+\ln x}=\lim_{x\to\infty}\frac1{2x+\frac1x}=\lim_{x\to\infty}\frac{x}{2x^2+1}=0$$`, R`Demek ki biçim $\infty\cdot0$.`],
            [R`$u$ ile çarp ve böl; $\lim_{u\to0}\frac{\sin u}{u}=1$ olduğundan:`, R`$$\lim_{x\to\infty}x\cdot\frac{\sin u}{u}\cdot u=\lim_{x\to\infty}x\cdot\frac{x}{x^2+\ln x}=\lim_{x\to\infty}\frac{x^2}{x^2+\ln x}$$`],
            [R`Biçim $\frac\infty\infty$; L’Hôpital ve ardından $x$ ile genişletme:`, R`$$\lim_{x\to\infty}\frac{2x}{2x+\frac1x}=\lim_{x\to\infty}\frac{2x^2}{2x^2+1}=\lim_{x\to\infty}\frac{4x}{4x}=1$$`]
          ],
          answer: '$1$'
        },
        {
          title: 'Tanjantı paydaya indirme', photo: 6, mark: 'Fotoğrafta “çıkmış” notu var',
          prompt: [R`$$\lim_{x\to1^+}(x-1)\tan\!\left(\frac{\pi}{2}x\right)$$`],
          steps: [
            [R`$x\to1^+$ iken açı $\frac\pi2$’yi geçer, tanjant $-\infty$’a gider. Biçim $0\cdot(-\infty)$.`],
            [R`Tanjantı kotanjant olarak paydaya indir; biçim $\frac00$ olur:`, R`$$\lim_{x\to1^+}\frac{x-1}{\cot\left(\frac\pi2x\right)}$$`],
            [R`L’Hôpital uygula. Kotanjantın türevindeki eksiyi ve iç türev $\frac\pi2$’yi unutma:`, R`$$\lim_{x\to1^+}\frac{1}{-\csc^2\left(\frac\pi2x\right)\cdot\frac\pi2}$$`],
            [R`$\csc^2\left(\frac\pi2x\right)=\frac1{\sin^2\left(\frac\pi2x\right)}\to1$ olduğundan sonuç $-\frac2\pi$.`]
          ],
          answer: R`$-\frac2\pi$`
        }
      ]},
      {title: '∞−∞ biçimi', examples: [
        {
          title: 'Payda eşitleyip iki kez L’Hôpital', photo: 5,
          prompt: [R`$$\lim_{x\to0^+}\left(\frac1{\sin x}-\frac1{x^2+x}\right)$$`],
          steps: [
            [R`Payda eşitle; biçim $\frac00$ olur:`, R`$$\lim_{x\to0^+}\frac{x^2+x-\sin x}{(x^2+x)\sin x}$$`],
            [R`L’Hôpital; paydada çarpım kuralı kullanılır. Sonuç hâlâ $\frac00$:`, R`$$\lim_{x\to0^+}\frac{2x+1-\cos x}{(2x+1)\sin x+(x^2+x)\cos x}$$`],
            [R`Bir kez daha L’Hôpital:`, R`$$\lim_{x\to0^+}\frac{2+\sin x}{2\sin x+(2x+1)\cos x-(x^2+x)\sin x+(2x+1)\cos x}=\frac{2}{1+1}=1$$`]
          ],
          answer: '$1$'
        },
        {
          title: 'Logaritma farkı ve sonsuz L’Hôpital döngüsü', photo: 5, photo2: 7, mark: 'Fotoğrafta “önemli” notu var',
          prompt: [R`$$\lim_{x\to0^+}\left[\ln\left(x-e^{-1/x}\right)-\ln x\right]$$`],
          steps: [
            [R`$\ln a-\ln b=\ln\frac ab$ ile tek logaritmaya indir:`, R`$$\lim_{x\to0^+}\ln\frac{x-e^{-1/x}}{x}=\lim_{x\to0^+}\ln\left(1-\frac{e^{-1/x}}{x}\right)$$`],
            [R`Şimdi $L=\lim_{x\to0^+}\frac{e^{-1/x}}{x}$ gerekir; biçim $\frac00$. Doğrudan L’Hôpital işi zorlaştırır: paydanın derecesi her adımda artar ve belirsizlik hiç bitmez.`, R`$$\frac{e^{-1/x}}{x}\;\to\;\frac{e^{-1/x}}{x^2}\;\to\;\frac{e^{-1/x}}{2x^3}\;\to\;\cdots$$`],
            [R`Çıkış yolu ifadeyi $\frac\infty\infty$ biçiminde yeniden yazmak:`, R`$$L=\lim_{x\to0^+}\frac{1/x}{e^{1/x}}=\lim_{x\to0^+}\frac{-\frac1{x^2}}{-\frac1{x^2}\,e^{1/x}}=\lim_{x\to0^+}\frac1{e^{1/x}}=0$$`],
            [R`Logaritma sürekli olduğundan limit içeri girer: $\ln(1-0)=\ln1=0$.`]
          ],
          answer: '$0$'
        }
      ]},
      {title: 'Kuvvet biçimleri', examples: [
        {
          title: '∞⁰ biçimi', photo: 8,
          note: 'Tahtanın ilk satırında üs x gibi okunuyor; belirsizlik ∞⁰ ve çözüm 1/x üssüyle yapıldığı için soru 1/x olarak yazıldı.',
          prompt: [R`$$\lim_{x\to\infty}\left(e^x+x\right)^{1/x}$$`],
          steps: [
            [R`$f^g=e^{g\ln f}$ yaz ve üssün limitine $L$ de:`, R`$$L=\lim_{x\to\infty}\frac{\ln(e^x+x)}{x}\qquad\left(\tfrac\infty\infty\right)$$`],
            [R`L’Hôpital’i belirsizlik bitene kadar uygula:`, R`$$L=\lim_{x\to\infty}\frac{e^x+1}{e^x+x}=\lim_{x\to\infty}\frac{e^x}{e^x+1}=\lim_{x\to\infty}\frac{e^x}{e^x}=1$$`],
            [R`Aranan limit $e^L=e^1=e$.`]
          ],
          answer: '$e$'
        },
        {
          title: '1 üzeri ∞ biçimi', photo: 6, mark: 'Fotoğrafta “çıkmış” notu var',
          prompt: [R`$$\lim_{x\to1^+}(2x-1)^{\cot\pi x}$$`],
          steps: [
            [R`Taban 1’e, üs $+\infty$’a gider. Üssün limitini yaz; biçim $\infty\cdot0$:`, R`$$L=\lim_{x\to1^+}\cot(\pi x)\,\ln(2x-1)$$`],
            [R`$\frac1{\cot\pi x}=\tan\pi x$ ile $\frac00$ biçimine çevir:`, R`$$L=\lim_{x\to1^+}\frac{\ln(2x-1)}{\tan\pi x}$$`],
            [R`L’Hôpital uygula. $\sec^2\pi=\frac1{\cos^2\pi}=\frac1{(-1)^2}=1$:`, R`$$L=\lim_{x\to1^+}\frac{\dfrac2{2x-1}}{\pi\sec^2\pi x}=\frac2\pi$$`],
            [R`Aranan limit $e^L=e^{2/\pi}$.`]
          ],
          answer: '$e^{2/\\pi}$'
        },
        {
          title: '0⁰ biçimi', photo: 3,
          note: 'Tahtada x → 0 yazıyor. Tabanın pozitif olması için x > 0 gerektiğinden burada sağdan limit alındı. Tahtada L = 0 bulunmuş; son adım olan e⁰ = 1 eklendi.',
          prompt: [R`$$\lim_{x\to0^+}\left(1-\sqrt{1-x}\right)^x$$`],
          steps: [
            [R`Üssün limiti $0\cdot(-\infty)$ biçiminde; $x$’i paydaya indir:`, R`$$L=\lim_{x\to0^+}x\ln\left(1-\sqrt{1-x}\right)=\lim_{x\to0^+}\frac{\ln\left(1-\sqrt{1-x}\right)}{1/x}$$`],
            [R`L’Hôpital uygula ve kesri düzenle:`, R`$$L=\lim_{x\to0^+}\frac{\dfrac{1}{2\sqrt{1-x}\left(1-\sqrt{1-x}\right)}}{-\dfrac1{x^2}}=\lim_{x\to0^+}\frac{-x^2}{2\left[\sqrt{1-x}-1+x\right]}$$`],
            [R`Biçim $\frac00$; bir kez daha L’Hôpital. Payda $2\left(-\frac12+1\right)=1$’e gider:`, R`$$L=\lim_{x\to0^+}\frac{-2x}{2\left[\dfrac{-1}{2\sqrt{1-x}}+1\right]}=\frac01=0$$`],
            [R`Aranan limit $e^L=e^0=1$. Üssün limiti olan 0’ı cevap diye yazma.`]
          ],
          answer: '$1$'
        }
      ]}
    ],
    photos: [
      'Belirsiz biçimler ve kuvvet belirsizliklerinin özeti',
      '0/0 ve ∞/∞ örnekleri',
      'arcsin çarpımı, 0⁰ biçimi, üstel fark ve yarım kalan arctan sorusu',
      'Sinüslü 0·∞ örneği',
      '∞−∞ örnekleri, “önemli” notlu logaritma farkı',
      'Tanjant çarpımı ve 1 üzeri ∞ örneği, “çıkmış” notlu fotoğraf',
      'Sonsuz L’Hôpital döngüsünden çıkış',
      '∞⁰ örneği'
    ]
  }];
})();
