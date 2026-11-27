(() => {
'use strict';
const content=window.MAT3_CONTENT;
if(!content.bolognaScope?.verified)return;
const gradient=content.modules.find(m=>m.id==='gradient');
if(gradient){
 gradient.description='Bologna 5–6. haftalar: yönlü türev, teğet düzlem, normal doğru ve lineer yaklaşım.';
 gradient.duration='2 saat';
 gradient.sections=gradient.sections.filter(s=>s.title!=='Kapsamını kontrol et');
 gradient.checklist=gradient.checklist.filter(x=>!x.includes('kapsamıma'));
}
for(const video of content.videoPractice||[]){video.note=video.note.replace('Bu konu vize kapsamındaysa çalış. ','');}
content.plan=[
 {day:1,title:'Bu hafta · Kutupsal koordinatlar',moduleIds:['polar'],tasks:['25 dk: negatif yarıçap, dönüşüm, simetri ve kutupsal eşitsizliklerle bölge çizimini öğren.','35 dk: grafik, alan, uzunluk ve teğet bölümlerini örneklerle çalış.','45 dk: örnekleri kapatarak çöz (negatif yarıçaplı kutupsal eşitsizlik alanı dâhil), sonra konu sorularını dene.','15 dk: yanlışlarında hangi adımın eksik olduğunu yaz.']},
 {day:2,title:'Bu hafta · Vektörler ve limit',moduleIds:['vectors','limits'],tasks:['45 dk: nokta–doğrultu ile doğru, nokta–normal ile düzlem kur; vektörel çarpım, nokta–düzlem uzaklığı ile uzay eğrisi teğeti ve yay uzunluğunu çalış.','45 dk: tanım/değer kümesi (ters trigonometrik tanım kümeleri ve seviye yüzeyleri dâhil), yol testi, sıkıştırma ve kutupsal limit testini oku.','30 dk: her iki modülden seçtiğin soruları bağımsız çöz.']},
 {day:3,title:'Gelecek hafta · Kısmi türev ve zincir kuralı',moduleIds:['partials'],tasks:['30 dk: sabit değişken, yüksek mertebeden türev ile parçalı fonksiyonda tanımdan kısmi türev ve diferansiyellenebilirlik koşulunu çalış.','35 dk: tek ve iki parametreli zincir kuralını ağaç diyagramıyla takip et; kapalı fonksiyon türevini öğren.','40 dk: ayrıntılı örnekleri kapatıp yeniden çöz.','15 dk: kendi yanlışlarından iki küçük kontrol sorusu seç.']},
 {day:4,title:'Gelecek hafta · Gradyan ve teğet düzlem',moduleIds:['gradient'],tasks:['35 dk: gradyan, seviye eğrisine diklik ve birim vektörle yönlü türevi çalış.','35 dk: teğet düzlem, normal doğru, lineerleştirme ve diferansiyeli öğren.','35 dk: çözümlü örnekleri ve kontrol sorularını dene.','15 dk: önceki günün iki parametreli zincir kuralından veya diferansiyellenebilirlik testinden bir soruyu tekrar çöz.']},
 {day:5,title:'Sınavdan 2–3 gün önce · Ekstremum ve genel tekrar',moduleIds:['extrema','polar','partials','gradient'],tasks:['40 dk: kritik noktalar ve ikinci türev testini çalış.','35 dk: sınır üzerindeki adayları, 2B ve 3B Lagrange çarpanlarıyla mesafe optimizasyonunu öğren.','30 dk: her modülden bir kısa soru seçerek karışık tekrar yap.','15 dk: formülleri ve yöntem seçimlerini tek sayfada özetle.','Bu beş gün ana çalışma oturumlarıdır. Aradaki günlerde 10 dakika ayırabilirsen eski bir yanlışını çöz; bir adım oturmadıysa örneğe geri dön.']}
];
})();
