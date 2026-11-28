/* MAT1001 zihin haritası: 10 modülün ön bilgileri, yönlendirici soruları, alt konu grupları ve bağlantıları. */
window.MAT1_MIND_MAP = {
  numbers: {
    label: 'Reel ve kompleks sayılar',
    question: 'Eşitsizlikleri aralıkla nasıl yazarım; kompleks sayılarla nasıl işlem yaparım?',
    summary: 'Kümeyi tanı → işaret tablosu ve mutlak değer kur → kompleks düzleme geç.',
    needs: 'Temel çarpanlara ayırma, kesir işlemleri ve Pisagor bağıntısı.',
    prerequisites: [],
    notes: true,
    connection: 'Aralık gösterimi ve mutlak değer uzaklık dili, fonksiyon tanım kümelerinde ve ε–δ limit tanımında doğrudan kullanılır.',
    groups: [
      { title: 'Kümeler, aralık, uzaklık ve tamlık', sections: [0, 1, 5] },
      { title: 'İşaret tablosu ile eşitsizlik', sections: [4] },
      { title: 'Kompleks sayılar, Euler biçimi ve n. kökler', sections: [2, 3, 6] }
    ]
  },
  sequences: {
    label: 'Reel sayı dizileri',
    question: 'n büyürken bir dizi tek bir sayıya yaklaşır mı, yoksa salınır veya büyür mü?',
    summary: 'Terimleri kur → monotonluk ve sınırlılığı test et → limiti bul.',
    needs: 'Tümevarım fikri, eşitsizlikler ve mutlak değer.',
    prerequisites: ['numbers'],
    notes: false,
    connection: 'Dizilerdeki limit ve Sıkıştırma Teoremi, x → ∞ için fonksiyon limitlerinin ve yatay asimptotların temelidir.',
    groups: [
      { title: 'Dizi kavramı ve monotonluk', sections: [0, 1] },
      { title: 'Yakınsaklık, sınırlılık, ε–N ve Cauchy', sections: [2, 3, 7] },
      { title: 'Sıkıştırma, alt dizi, oran testi ve özel limitler', sections: [4, 5, 6] }
    ]
  },
  functions: {
    label: 'Fonksiyonlar ve grafikler',
    question: 'Hangi x değerleri izinlidir; grafik simetri ve bileşkeyle nasıl değişir?',
    summary: 'Tanım kümesini sınırla → bileşke ve ters kur → grafiği dönüştür.',
    needs: 'İkinci derece/rasyonel eşitsizlikler, temel trigonometri ve birim çember.',
    prerequisites: ['numbers'],
    notes: true,
    connection: 'Tanım kümesi limitlerde belirsizlik kaynaklarını, ters fonksiyon kavramı ise ters trigonometrik ve logaritmik türevleri hazırlar.',
    groups: [
      { title: 'Tanım, bileşke, bire birlik ve ters', sections: [0, 1, 5] },
      { title: 'Simetri ve dönüşümler', sections: [2, 4] },
      { title: 'Parçalı, polinom, rasyonel, trig ve özel fonksiyonlar', sections: [3, 6] }
    ]
  },
  limits: {
    label: 'Limit: yaklaşma ve yöntem seçimi',
    question: 'x bir noktaya veya sonsuza yaklaşırken fonksiyon nasıl davranır?',
    summary: 'Yönleri ayır → 0/0 ve ∞’da doğru cebiri seç → ε–δ ile kesinleştir.',
    needs: 'Çarpanlara ayırma, eşlenik çarpımı, |x| = √(x²) ve trigonometrik özdeşlikler.',
    prerequisites: ['numbers', 'sequences', 'functions'],
    notes: true,
    connection: 'Limit doğrudan sürekliliğin üç koşulunu ve türevin fark oranı tanımını kurar.',
    groups: [
      { title: 'Tek taraflı yaklaşma, 0/0 cebri ve temel limitler', sections: [0, 1, 2, 9, 10] },
      { title: 'Kesin ε–δ, M–δ, ε–N tanımları ve sonsuz limit', sections: [3, 4, 11] },
      { title: 'Sonsuzda derece, mutlak değer ve eşlenik', sections: [5, 6, 7, 8] }
    ]
  },
  continuity: {
    label: 'Süreklilik ve ara değer',
    question: 'Grafik bir noktada kopmadan ilerliyor mu ve bir aralıkta kök garanti mi?',
    summary: 'Değer = limit şartını kur → türünü ayır → IVT ve EVT ile kanıtla.',
    needs: 'Sağ/sol limitler ve parçalı fonksiyon okuma.',
    prerequisites: ['limits'],
    notes: false,
    connection: 'Süreklilik, türevlenebilirlik için zorunlu ön koşuldur ve Weierstrass EVT ile Rolle/ODT teoremlerinin kapısını açar.',
    groups: [
      { title: 'Süreklilik, bileşke ve süreksizlik türleri', sections: [0, 1, 5] },
      { title: 'Parçalı parametre ve Ara Değer', sections: [2, 3] },
      { title: 'Süreklilikten türeve geçiş', sections: [4] }
    ]
  },
  'derivative-basics': {
    label: 'Türev anlamı ve doğrusal yaklaşım',
    question: 'Bir noktadaki teğet eğimi nasıl doğar ve f′ grafiği f hakkında ne söyler?',
    summary: 'Fark oranından f′ kur → teğet/normal ve hata tahmini yaz → f′ işaretini oku.',
    needs: 'Limit hesabı, doğru denklemi ve süreklilik.',
    prerequisites: ['limits', 'continuity'],
    notes: true,
    connection: 'Fark oranı tanımı çarpım, bölüm, zincir kurallarına; lineerleştirme ve hata yayılımı toplam diferansiyel fikrine bağlanır.',
    groups: [
      { title: 'Limit tanımı ve tek taraflı türev', sections: [0, 1] },
      { title: 'Teğet, normal, lineerleştirme ve hata tahmini', sections: [2, 3, 6] },
      { title: 'Fonksiyon olarak f′ ve aralıkta artış', sections: [4, 5] }
    ]
  },
  'derivative-rules': {
    label: 'Türev kuralları ve kapalı türev',
    question: 'Bileşik, çarpım, bölüm ve kapalı eğrilerde türevi hatasız nasıl alırım?',
    summary: 'Temel kuralları seç → zincir ve Leibniz aç → y′ ve y″ çöz.',
    needs: 'Türev tanımı ve temel trigonometrik özdeşlikler.',
    prerequisites: ['derivative-basics'],
    notes: true,
    connection: 'Zincir ve kapalı türev kuralları, ters fonksiyon türevini, logaritmik türevi ve L’Hôpital hesaplarını doğrudan besler.',
    groups: [
      { title: 'Temel, çarpım, bölüm ve trig', sections: [0, 1, 3] },
      { title: 'Zincir, yüksek mertebe ve Leibniz kuralı', sections: [2, 6] },
      { title: 'Kapalı türev (y′ ve y″)', sections: [4, 5] }
    ]
  },
  transcendentals: {
    label: 'Üstel, logaritmik ve ters fonksiyonlar',
    question: 'Üstel, logaritmik, ters trigonometrik ve hiperbolik fonksiyonları nasıl türevlerim?',
    summary: 'Ters noktayı eşle → logaritmik türev kur → tüm dalları ve hiperbolikleri tanı.',
    needs: 'Bire bir fonksiyon, logaritma kuralları, zincir kuralı ve mutlak değer |u|.',
    prerequisites: ['functions', 'derivative-rules'],
    notes: true,
    connection: 'Transandant türevler 2. vizenin belirsizlik (1^∞ vb.) ve tam eğri çizimi sorularında doğrudan kullanılır.',
    groups: [
      { title: 'Ters, üstel, log ve logaritmik türev', sections: [0, 1, 2] },
      { title: 'Ters trigonometrik dallar, dik üçgen ve (f⁻¹)″', sections: [3, 6, 8] },
      { title: 'Hiperbolik ve ters hiperbolikler', sections: [4, 5, 7] }
    ]
  },
  'lhopital-extrema': {
    label: 'Belirsizlikler, ekstremum ve teoremler',
    question: 'Belirsizlik limitini, mutlak uç değerleri ve Rolle/ODT koşullarını nasıl kurarım?',
    summary: 'Belirsizliği dönüştür → kritik+uçları tara → Rolle, Lagrange ve Cauchy ODT ile kanıtla.',
    needs: 'Tüm türev kuralları, üstel/logaritmik dönüşümler ve Ara Değer Teoremi.',
    prerequisites: ['continuity', 'derivative-rules', 'transcendentals'],
    notes: true,
    connection: 'Rolle, Lagrange ve Cauchy ODT; artış–azalış ve optimizasyonla birleşip son dal olan eğri çizimine bağlanır.',
    groups: [
      { title: 'L’Hôpital ve kuvvet belirsizlikleri', sections: [0, 1, 5] },
      { title: 'Kritik noktalar, Fermat ve optimizasyon', sections: [2, 4] },
      { title: 'Rolle, Lagrange ve Cauchy ODT', sections: [3, 6] }
    ]
  },
  'curve-analysis': {
    label: 'Türev testleri ve eğri çizimi',
    question: 'Asimptotları, türev işaretlerini ve konkavlığı tek tutarlı grafikte nasıl birleştiririm?',
    summary: 'Tanım+asimptotu kur → f′ tablosu yap → f″ ile konkavlık ve bükümü ekle.',
    needs: 'Sonsuzda limitler, L’Hôpital ve birinci/ikinci türev işaret incelemesi.',
    prerequisites: ['limits', 'lhopital-extrema'],
    notes: true,
    connection: 'Tüm dönemin birleşimidir: tanım kümesi, limit/asimptotlar, türevler ve teoremler aynı grafikte buluşur.',
    groups: [
      { title: '1. ve 2. türev testleri ile büküm', sections: [0, 1, 2] },
      { title: 'Asimptotlar ve doğruya göre konum', sections: [3, 5] },
      { title: 'Eğri çizimi ve özel eğri aileleri', sections: [4, 6] }
    ]
  }
};
