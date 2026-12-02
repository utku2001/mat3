---
ders: MAT3
modul_no: "10"
hafta: "14–15"
sinav: final
sure: "2.5 saat"
tags: [mat3, modul]
---
# Eğrisel integraller ve Green teoremi

> Skaler ve vektör eğrisel integralleri, konservatif alanları ve Green teoremini kur.
> Bologna hafta **14–15** · Sınav: **final** · Tahmini süre: 2.5 saat · Ders haritası: [[MAT3 Ders Haritası]]

**Ana soru:** Bir eğri boyunca skaler toplamı veya vektör alanının işini nasıl hesaplarım?

**Akış:** ds ile dr’yi ayır → konservatiflik test et → kapalı eğride Green kullan.

**Gerekenler:** Vektör değerli fonksiyonlar r(t), gradyan ve iki katlı integraller.
- Vektör değerli fonksiyonlar r(t) ve hız vektörü r′(t)
- Kısmi türevler, gradyan ve iki katlı integraller

**Önce bitmesi iyi olan modüller:** [[MAT3-02 Vektörler ve uzay geometrisi]], [[MAT3-05 Gradyan ve teğet düzlem]], [[MAT3-07 İki katlı integraller ve Jakobiyen]]

> [!info] Bağlantı
> Green teoremi, 1. dönemden kalan türev–vektör fikrini iki katlı integral ile birleştirerek dönemin kapanış köprüsünü kurar.

## Anlatım sırası (zihin haritasına göre)
AI konuları bu sırayla anlatır; bir konu bitince kutusu işaretlenir.

### Skaler ve vektörel eğrisel
- [ ] [[MAT3-10.01 Eğrilerin parametrizasyonu ve skaler eğrisel integral]]
- [ ] [[MAT3-10.02 Vektör alanları ve vektör eğrisel integrali]]

### Konservatiflik ve potansiyel
- [ ] [[MAT3-10.03 Eğrisel integrallerin temel teoremi ve yoldan bağımsızlık]]
- [ ] [[MAT3-10.04 Konservatif alan testi ve potansiyel fonksiyon bulma]]

### Green teoremi
- [ ] [[MAT3-10.05 Green teoremi ve kapalı eğriyle alan hesabı]]

## Semboller
| Sembol | Anlamı |
|---|---|
| ∫_C f ds | Skaler fonksiyonun C eğrisi boyunca yay uzunluğuna göre eğrisel integrali. |
| ∫_C F·dr | Vektör alanının C eğrisi boyunca yaptığı iş (yönlü eğrisel integral). |
| ∮_C (P dx + Q dy) | Pozitif (saat yönünün tersi) yönlü kapalı eğri integrali. |

> [!tip] Çalışma tavsiyesi
> İlk bakacağın soru şu olsun: “İntegral skaler mi (ds) yoksa vektörel mi (dr veya P dx + Q dy)?” Skalerde yönelim önemsizdir ve ‖r′(t)‖ gerekir; vektörelde yönelim işareti değiştirir ve dr = r′(t) dt alınır.

## Modül bitiş kontrolü
- [ ] Skaler eğrisel integralde ds = ‖r′(t)‖ dt ile vektörel integralde dr = r′(t) dt farkını ayırıyorum.
- [ ] Konservatiflik testini (2B’de Qₓ = Pᵧ) ve basit bağlantılılık şartını kontrol ediyorum.
- [ ] Potansiyel fonksiyon f bulununca Temel Teoremi f(B) − f(A) ile uyguluyorum.
- [ ] Green teoreminde eğrinin yönünü (CCW vs CW) ve Qₓ − Pᵧ sırasını kontrol ediyorum.

## Sorular
[[MAT3-10 Sorular ve örnekler]] — sitedeki çözümlü örnekler, test soruları ve sınav tipi sorular.
