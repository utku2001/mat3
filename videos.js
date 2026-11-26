(() => {
const content = window.MAT3_CONTENT;
content.videoPractice = [
 {moduleId:'polar',title:'Kutupsal alan · senin paylaştığın bölüm',url:'https://www.youtube.com/watch?v=cjmANSHQDIk&t=1056s',note:'17:36 · Kardiyoidin iç alanı. Soru metni video karesinden doğrulandı; aşağıdaki testte de çözebilirsin.',kind:'Doğrulanan soru'},
 {moduleId:'polar',title:'Kardiyoid alanı · örnek soru 1',url:'https://www.youtube.com/watch?v=bBO3Z1qDusQ',note:'Önce videodaki soruda durup kendin çöz; sonra çözümle karşılaştır.',kind:'Video sorusu'},
 {moduleId:'polar',title:'Kardiyoid alanı · örnek soru 2',url:'https://www.youtube.com/watch?v=CQLS5yMoMdk',note:'BUders’ın resmî kutupsal koordinatlar listesinden seçildi.',kind:'Video sorusu'},
 {moduleId:'polar',title:'İç döngünün alanını hesaplama',url:'https://www.youtube.com/watch?v=rgQl2ZHToqM',note:'İç döngüde doğru tarama aralığını belirlemek için ek çalışma.',kind:'Video sorusu'},
 {moduleId:'vectors',title:'Vektörler · örnek soru 1',url:'https://www.youtube.com/watch?v=hexKoJUtkgw',note:'BUders’ın resmî vektörler soru listesinden.',kind:'Video sorusu'},
 {moduleId:'vectors',title:'Vektörler · örnek soru 2',url:'https://www.youtube.com/watch?v=zwi5Y3A7aEM',note:'Soruyu videoda aç, çözümden önce durdurup bağımsız dene.',kind:'Video sorusu'},
 {moduleId:'limits',title:'Çok değişkenli limit · örnek soru 1',url:'https://www.youtube.com/watch?v=9W9gv0Swd1Y',note:'BUders’ın resmî çok değişkenli limit listesinden.',kind:'Video sorusu'},
 {moduleId:'limits',title:'Limitte kutupsal dönüşüm · örnek soru 1',url:'https://www.youtube.com/watch?v=Gs9AJabvi_Q',note:'Kutupsal dönüşüm yöntemini pekiştirmek için.',kind:'Video sorusu'},
 {moduleId:'partials',title:'Kısmi türev · örnek soru 1',url:'https://www.youtube.com/watch?v=lAjj623iFF0',note:'BUders’ın resmî kısmi türev listesinden.',kind:'Video sorusu'},
 {moduleId:'partials',title:'Zincir kuralı · örnek soru 1',url:'https://www.youtube.com/watch?v=qR7YEVWjRO4',note:'Bağımlılıkları takip ederek çözüm pratiği yap.',kind:'Video sorusu'},
 {moduleId:'gradient',title:'Yönlü türev · örnek soru 1',url:'https://www.youtube.com/watch?v=r0_Sv4bgvf0',note:'Bu konu vize kapsamındaysa çalış. BUders’ın resmî yönlü türev listesinden.',kind:'Video sorusu'}
];
const polar=content.modules.find(m=>m.id==='polar');
polar.questions.push({id:'buders-cardioid-area',question:'r = 1 + cos θ kardiyoidinin sınırladığı tüm bölgenin alanı kaçtır?',options:['π/2','π','3π/2','3π'],correctIndex:2,explanation:'Eğri [0,2π] aralığında bir kez taranır. A = ½∫[0,2π](1+cos θ)² dθ = ½(2π + 0 + π) = 3π/2. Kare açılımındaki 2cos θ terimini unutma. Çözüm burada bağımsız olarak yeniden yazılmıştır.',source:{title:'BUders · Kutupsal alan · 17:36',url:'https://www.youtube.com/watch?v=cjmANSHQDIk&t=1056s'}});
polar.questions.push(
 {id:'buders-circle-upper',question:'r = 4 cos θ eğrisinin x ekseninin üstünde sınırladığı bölgenin alanı kaçtır?',options:['π','2π','4π','8π'],correctIndex:1,explanation:'Bu eğri (x−2)²+y² = 4 çemberidir. Üst yarı için 0 ≤ θ ≤ π/2 alınır. A = ½∫[0,π/2]16cos²θ dθ = 8·π/4 = 2π. [0,π] aralığı çemberin üst ve alt yarılarını birlikte tarar.',source:{title:'BUders · Çemberin üst yarısı · 08:03',url:'https://www.youtube.com/watch?v=cjmANSHQDIk&t=483s'}},
 {id:'buders-circle-full',question:'Kutupsal denklemi r = 2 olan çemberin iç bölgesinin alanı kaçtır?',options:['2π','π','8π','4π'],correctIndex:3,explanation:'Tüm çemberi bir kez taramak için 0 ≤ θ ≤ 2π. A = ½∫[0,2π]2² dθ = ½·4·2π = 4π. Geometrik kontrol: yarıçap 2 olduğundan πr² = 4π.',source:{title:'BUders · Sabit yarıçaplı çember · 04:10',url:'https://www.youtube.com/watch?v=cjmANSHQDIk&t=250s'}}
);
content.videoPractice.unshift(
 {moduleId:'polar',title:'Çemberin alanı',url:'https://www.youtube.com/watch?v=cjmANSHQDIk&t=250s',note:'04:10 · r = 2. Soru bankasında da çözebilirsin.',kind:'Doğrulanan soru'},
 {moduleId:'polar',title:'Çemberin üst yarısının alanı',url:'https://www.youtube.com/watch?v=cjmANSHQDIk&t=483s',note:'08:03 · r = 4 cos θ. Soru metni video karesinden doğrulandı.',kind:'Doğrulanan soru'}
);
content.sources.push(
 {title:'BUders · Kutupsal koordinatlar ve soru videoları',url:'https://buders.com/altsayfa/kutupsal_koordinatlar.html',note:'Kanalın kendi sitesindeki video listesi; kardiyoid, çember ve iç döngü soruları.'},
 {title:'BUders · Vektörler soru videoları',url:'https://www.buders.com/altsayfa/vektorler.html',note:'Vektörler modülüne eklenen video bağlantılarının birincil kaynağı.'},
 {title:'BUders · Çok değişkenli limit soru videoları',url:'https://www.buders.com/altsayfa/cok_degiskenli_fonksiyonlarda_limit.html',note:'Limit ve kutupsal dönüşüm video soruları.'},
 {title:'BUders · Kısmi türev soru videoları',url:'https://www.buders.com/altsayfa/kismi_turev.html',note:'Kısmi türev ve zincir kuralı video soruları.'},
 {title:'BUders · Gradyan ve yönlü türev',url:'https://www.buders.com/altsayfa/gradyan_vektor_ve_yonlu_turev.html',note:'Yönlü türev video sorusunun birincil kaynağı.'}
);
})();
