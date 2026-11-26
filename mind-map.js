/* Harita, mevcut ders başlıklarına bağlanır; yeni bir sınav kapsamı tanımlamaz. */
window.MAT3_MIND_MAP = {
 polar: {
  label:'Kutupsal koordinatlar', question:'Eğri nasıl görünür; alanı ve uzunluğu nasıl bulunur?',
  summary:'Noktayı yerleştir → eğriyi tanı → ölçüm yap.',
  needs:'Özel açılar, sinüs–kosinüs, temel türev ve integral.', prerequisites:[], notes:true,
  connection:'Alan ve uzunluk hesabında integral kullanırsın. Bu dalı bitirmek, çok değişkenli türeve başlamak için zorunlu değildir.',
  groups:[{title:'Noktayı ve grafiği anla',sections:[0,1,2,3]},{title:'Eğri ailelerini tanı',sections:[4,5,6]},{title:'Eğri üzerinde hesap yap',sections:[7,8,9]}]
 },
 vectors: {
  label:'Vektörler ve uzay', question:'Uzaydaki yönü, doğruyu, düzlemi ve hareketi nasıl anlatırım?',
  summary:'Yönü anla → doğru ve düzlem kur → hareketi incele.',
  needs:'Koordinatlar, Pisagor, tek değişkenli türev ve integral.', prerequisites:[],
  connection:'Birim yön ve iç çarpım, yönlü türevde yeniden karşına çıkar. Düzlemin normali de teğet düzlem ve normal doğru için temel olur.',
  groups:[{title:'Yön ve temel işlemler',sections:[0]},{title:'Uzayın geometrisi',sections:[1,2]},{title:'Hareketi fonksiyonla anlat',sections:[3,4]}]
 },
 limits: {
  label:'Çok değişkenli limit', question:'İki değişken bir noktaya yaklaşırken fonksiyon ne yapar?',
  summary:'Bölgeyi belirle → yaklaşma yollarını incele → sürekliliği kontrol et.',
  needs:'Eşitsizlikler, tek değişkenli limit ve koordinat düzlemindeki bölgeler.', prerequisites:[],
  connection:'Burada iki değişkenli fonksiyon diline alışırsın. Kısmi türev ve türevlenebilirlik kavramlarını anlamaya hazırlanırsın.',
  groups:[{title:'Fonksiyon nerede tanımlı?',sections:[0,1]},{title:'Limiti araştır',sections:[2,3]},{title:'Nokta değeriyle karşılaştır',sections:[4]}]
 },
 partials: {
  label:'Kısmi türev', question:'Bir değişkeni değiştirip diğerlerini sabit tutarsam ne olur?',
  summary:'Tek yönde türev al → yeniden türevle → bağımlılıkları izle.',
  needs:'Temel türev, çarpım ve zincir kuralı; iki değişkenli fonksiyon fikri.', prerequisites:['limits'],
  connection:'Gradyanın bileşenleri kısmi türevlerdir. Ekstremum ararken de önce bu türevleri hesaplayacaksın.',
  groups:[{title:'Bir değişkeni hareket ettir',sections:[0]},{title:'Türevin türevini al',sections:[1]},{title:'Değişkenler birbirine bağlıysa',sections:[2,3]}]
 },
 gradient: {
  label:'Gradyan ve teğet düzlem', question:'Hangi yönde daha hızlı değişir; yüzeyi yakından nasıl yaklaşıklarım?',
  summary:'Kısmi türevleri birleştir → yön seç → yerel yaklaşım kur.',
  needs:'Kısmi türev, vektör uzunluğu, birim vektör, iç çarpım ve düzlem denklemi.', prerequisites:['partials','vectors'],
  connection:'Gradyan, kısmi türevleri yön bilgisiyle birleştirir. Sonraki dalda kritik noktalarda ve Lagrange denkleminde tekrar kullanılır.',
  groups:[{title:'Değişimin yönünü bul',sections:[0,1]},{title:'Yüzeye yakından bak',sections:[2]},{title:'Küçük değişim ve normal',sections:[3]},{title:'Seviye eğrisi ile gradyan',sections:[4]}]
 },
 extrema: {
  label:'Maksimum–minimum', question:'Fonksiyon en büyük veya en küçük değerini nerede alır?',
  summary:'Adayları bul → türünü belirle → sınır ve kısıtı incele.',
  needs:'Birinci ve ikinci kısmi türevler, denklem sistemi çözme ve gradyan.', prerequisites:['partials','gradient'],
  connection:'Bu dal önceki türev bilgilerini bir amaçta toplar: en iyi değeri bulmak. Bölge sınırı ile denklem biçimindeki kısıtı ayrıca incelemeyi unutma.',
  groups:[{title:'İç bölgedeki adaylar',sections:[0,1]},{title:'Bölgenin tamamı',sections:[2]},{title:'Bir kısıt varsa',sections:[3]}]
 }
};
