# 📊 İlerleme Panosu

> Bu tablolar **Dataview** topluluk eklentisiyle çalışır (Ayarlar → Topluluk eklentileri → Dataview). Eklenti yoksa ders haritalarındaki kutucuklara bak.

## Şu an üzerinde çalışılan
```dataview
TABLE ders, durum, guven, son_calisma
FROM #konu
WHERE durum = "devam"
SORT son_calisma DESC
```

## Tekrar zamanı gelenler
```dataview
TABLE ders, durum, guven, tekrar_tarihi
FROM #konu
WHERE tekrar_tarihi AND date(tekrar_tarihi) <= date(today)
SORT tekrar_tarihi ASC
```

## Güveni düşük konular (≤ 2)
```dataview
TABLE ders, durum, guven
FROM #konu
WHERE guven AND guven <= 2
```

## Modül bazında ilerleme
```dataview
TABLE length(filter(rows.durum, (d) => d = "anlatıldı" OR d = "pekişti")) AS "Biten", length(rows) AS "Toplam"
FROM #konu
GROUP BY modul
SORT modul ASC
```
