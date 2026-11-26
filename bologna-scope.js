(() => {
  'use strict';
  const content = window.MAT3_CONTENT;
  content.bolognaScope = {
    verified: true,
    courseCode: 'MAT2001',
    courseName: 'Matematik Analiz 3',
    program: 'İstatistik Lisans Programı (%30 İngilizce)',
    sourceUrl: 'https://bologna.yildiz.edu.tr/index.php?aid=11&id=9049&pid=9&r=course%2Fview',
    checkedAt: '28 Ekim 2026',
    midtermWeek: 8,
    topics: [
      { week: 1, topic: 'Kutupsal koordinatlar; kutupsal grafik çizimi; kutupsal alan ve eğri uzunluğu', moduleId: 'polar', note: 'Bologna ön hazırlığı: ders kitabı 1, bölüm 11.' },
      { week: 2, topic: 'Vektör değerli fonksiyonlar; doğru ve düzlem denklemleri', moduleId: 'vectors', note: 'Vektör işlemleri bu konular için ön bilgi olarak tekrar edilir.' },
      { week: 3, topic: 'Çok değişkenli fonksiyonlar; tanım ve değer kümeleri; limit ve süreklilik', moduleId: 'limits' },
      { week: 4, topic: 'Kısmi türevler; yüksek mertebeden kısmi türevler; zincir kuralı; kapalı fonksiyonlar', moduleId: 'partials' },
      { week: 5, topic: 'Yönlü türev ve gradyan vektörü', moduleId: 'gradient' },
      { week: 6, topic: 'Teğet düzlem ve normal doğru; lineerleştirme; diferansiyeller ve toplam diferansiyel', moduleId: 'gradient' },
      { week: 7, topic: 'Çok değişkenli fonksiyonlarda maksimum ve minimum; Lagrange çarpanları', moduleId: 'extrema' }
    ],
    summary: 'Resmî MAT2001 haftalık planında 1. ara sınav 8. haftada yer alıyor. Bu plana göre hazırlık aralığı 1–7. haftalardır; gradyan, teğet düzlem, maksimum–minimum ve Lagrange çarpanları da sınavdan önce işlenir.',
    limitation: 'Bu, Bologna ders planındaki sıralamadır; güncel şubenin sınav tarihini veya hocanın soru kapsamını tek başına kesinleştirmez. Hocanın dönem içi duyurusu önceliklidir.',
    afterMidterm: [
      { week: 9, topic: 'Fonksiyonel determinant; iki katlı integraller' },
      { week: 10, topic: 'Kutupsal koordinatlarda iki katlı integraller' },
      { week: 11, topic: 'İki katlı integralde değişken dönüşümü' },
      { week: 12, topic: 'Ara sınav 2; üç katlı integral ve uygulamaları' }
    ]
  };
  content.scopeNote = 'Bologna MAT2001 planında 1. ara sınav 8. haftada; çalışma kapsamı 1–7. haftalardır. Gradyan, teğet düzlem, maksimum–minimum ve Lagrange bu plana dâhildir. Güncel şubede hocanın duyurduğu kapsamı esas al.';
  if (!content.sources.some(source => source.url === content.bolognaScope.sourceUrl)) {
    content.sources.push({ title: 'YTÜ Bologna · MAT2001 haftalık ders planı', url: content.bolognaScope.sourceUrl, note: '28 Ekim 2026 tarihinde doğrudan resmî sayfadan doğrulandı: 1. ara sınav 8. hafta; önceki konular 1–7. haftalar.' });
  }
})();
