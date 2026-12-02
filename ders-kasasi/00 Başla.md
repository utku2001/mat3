# 🎓 Ders Kasası

Bu kasa, bir AI (Claude) ile **konu konu ders öğrenmek**, **çıkmış/sınav tipi soruları birlikte çözmek** ve **nerede kaldığımızı unutmamak** için kuruldu. Konular, `mat3` çalışma sitesinin verisinden (Bologna haftalık planı + zihin haritası) üretildi.

## Dersler
- [[MAT3 Ders Haritası]] — MAT2001 Matematik Analiz 3 (10 modül, 61 konu)
- [[MAT1 Ders Haritası]] — MAT1001 Matematik 1 (10 modül, 69 konu)

## Takip
- [[Nerede Kaldık]] — **tek doğru kaynak**: aktif ders, aktif konu, sıradaki adım
- [[İlerleme Panosu]] — tüm konuların durumu (Dataview eklentisi ile)
- [[Çözülen Sorular]] — birlikte çözdüğümüz soruların listesi
- [[Örnek Sınav Soruları]] — diğer üniversitelerin sınavlarından vize/final kapsamına göre 168 soru
- `Oturumlar/` — her çalışma gününün kısa kaydı

## AI ile nasıl çalışılır?
Claude Code'u bu klasörde aç (veya Claude'a klasörü göster) ve şunlardan birini yaz:
- **"Nerede kaldık, devam edelim."** → AI [[Nerede Kaldık]]'ı okur, kaldığın konudan sürdürür.
- **"MAT3 iki katlı integrallere başlayalım."** → AI o modülün ilk konusunu anlatmaya başlar.
- **"Bu konudan sınav sorusu çözelim."** → AI modülün *Sorular* notundan soru seçer, sen denersin.
- **"Oturumu kapat."** → AI tüm notları günceller.

AI'nın uyduğu kurallar [[CLAUDE]] dosyasındadır (Codex vb. için `AGENTS.md`).

## Konu notundaki durumlar
| durum | anlamı |
|---|---|
| `başlanmadı` | henüz açılmadı |
| `devam` | anlatım yarıda kaldı |
| `anlatıldı` | tüm konu anlatıldı, kontrol sorusu çözüldü |
| `pekişti` | tekrar + en az bir sınav tipi soru doğru çözüldü |

`guven`: 1 (hiç oturmadı) – 5 (sınavda rahat çözerim). Utku söyler, AI yazar.
