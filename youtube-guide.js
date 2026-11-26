window.MAT3_YOUTUBE_GUIDE = {
  "intro": [
    {
      "text": "Videoları aşağıdaki sırayla izle. Bağlantılı videolar BUders kanalından seçildi. Kanalda dersin adı “Calculus-II” olarak geçiyor; burada MAT2001’in konu içeriğine göre seçim yapıldı."
    },
    {
      "text": "Her bölümde şu yöntemi uygula: Konu anlatımını izle, örneğin çözümü başlamadan videoyu durdur, kendin dene, sonra karşılaştır. Bölüm sonundaki kontrol sorusunu çözebildiğinde ilerle."
    }
  ],
  "sections": [
    {
      "title": "1. Vektör temeli — sonraki konuların ön koşulu",
      "blocks": [
        {
          "headers": [
            "Sıra",
            "Video",
            "Odaklanacağın nokta"
          ],
          "rows": [
            [
              "1",
              "[Birim baz vektörler: i, j, k](https://www.youtube.com/watch?v=Cs_xzlFPCnM)",
              "Vektörün bileşen gösterimi."
            ],
            [
              "2",
              "[Vektörün uzunluğu ve birim vektör](https://www.youtube.com/watch?v=_IC55Jh1ahQ)",
              "Vektörün büyüklüğünü hesaplamak."
            ],
            [
              "3",
              "[Vektörü birim vektör yapma](https://www.youtube.com/watch?v=ejtCUEIAtGU)",
              "Yönü koruyarak uzunluğu 1 yapmak."
            ],
            [
              "4",
              "[İç çarpım](https://www.youtube.com/watch?v=JsB-XP0V3PE)",
              "İki vektörden bir sayı elde etmek."
            ],
            [
              "5",
              "[Diklik ve paralellik şartları](https://www.youtube.com/watch?v=5acvbAKtHMw)",
              "Vektörlerin geometrik ilişkisini belirlemek."
            ],
            [
              "6",
              "[Vektörel çarpım](https://www.youtube.com/watch?v=QaaqS8oTl6E)",
              "İki vektöre de dik bir vektör bulmak."
            ]
          ]
        },
        {
          "text": "**Anlaman gereken:** Bir vektörün yönü ile uzunluğu ayrı bilgilerdir. Yönlü türevde yönü kullanmak için sıfırdan farklı vektörü birimleştirirsin:"
        },
        {
          "text": "\\[\n\\mathbf u=\\frac{\\mathbf v}{\\|\\mathbf v\\|}.\n\\]"
        },
        {
          "text": "İç çarpım gradyan ve yönlü türevde; vektörel çarpım ise düzleme normal vektör bulmada işine yarar."
        },
        {
          "text": "**Kendini kontrol et:** \\(\\mathbf v=(-2,3,6)\\) için uzunluğu ve birim yön vektörünü bul. Sonra \\(\\mathbf w=(3,2,0)\\) ile dik olup olmadığını kontrol et."
        }
      ]
    },
    {
      "title": "2. Kutupsal koordinatlar — dönüşüm, grafik, alan ve eğri uzunluğu",
      "blocks": [
        {
          "headers": [
            "Sıra",
            "Video",
            "Odaklanacağın nokta"
          ],
          "rows": [
            [
              "7",
              "[Kutupsal koordinatlar nedir?](https://www.youtube.com/watch?v=gISmBTNmjzY)",
              "Bir noktayı uzaklık ve açıyla göstermek."
            ],
            [
              "8",
              "[Kartezyen denklemi kutupsala çevirme](https://www.youtube.com/watch?v=DlKltmUUv7U)",
              "\\(x,y\\) yerine dönüşüm bağıntılarını yazmak."
            ],
            [
              "9",
              "[Kutupsal denklemi Kartezyene çevirme](https://www.youtube.com/watch?v=em3MmgzlhYc)",
              "Eğrinin bilinen şeklini tanımak."
            ],
            [
              "10",
              "[Kutupsal çemberlerin grafikleri](https://www.youtube.com/watch?v=z2pvFPhdFYE)",
              "Çemberin konumunu ve yarıçapını belirlemek."
            ],
            [
              "11",
              "[Kardioid nedir, nasıl çizilir?](https://www.youtube.com/watch?v=djfJvslgD1I)",
              "Açı değiştikçe eğriyi takip etmek."
            ],
            [
              "12",
              "[Kutupsal koordinatlarda alan](https://www.youtube.com/watch?v=cjmANSHQDIk)",
              "Alan integralini ve açı sınırlarını kurmak."
            ],
            [
              "13",
              "[Kardioid alanı — örnek](https://www.youtube.com/watch?v=bBO3Z1qDusQ)",
              "Simetriyi kullanarak alan hesaplamak."
            ],
            [
              "14",
              "[Kutupsal eğrilerde yay uzunluğu](https://www.youtube.com/watch?v=M6Wb3TXFAr0)",
              "Alan ve uzunluk formüllerini ayırt etmek."
            ]
          ]
        },
        {
          "text": "**Anlaman gereken:**"
        },
        {
          "text": "\\[\nx=r\\cos\\theta,\\qquad y=r\\sin\\theta,\\qquad r^2=x^2+y^2.\n\\]"
        },
        {
          "text": "Alan ve uzunluk için farklı integraller kurulur:"
        },
        {
          "text": "\\[\nA=\\frac12\\int_{\\alpha}^{\\beta}r(\\theta)^2\\,d\\theta,\n\\qquad\nL=\\int_{\\alpha}^{\\beta}\n\\sqrt{r(\\theta)^2+r'(\\theta)^2}\\,d\\theta.\n\\]"
        },
        {
          "text": "Buradaki esas beceri **istenen eğri parçasının hangi açı aralığında çizildiğini belirlemek**. İki eğri arasındaki alanda kesişmeleri ve hangi eğrinin dışta kaldığını da incelemelisin."
        },
        {
          "text": "**Yan konular:** Radyan, trigonometrik işaretler, simetri, eğrinin birden fazla kez taranması, negatif \\(r\\)."
        },
        {
          "text": "**Kendini kontrol et:** \\(r=2\\cos\\theta\\) eğrisini Kartezyen biçime çevir; merkezini ve yarıçapını bul. Çemberin tamamını bir kez tarayan bir açı aralığı belirle."
        }
      ]
    },
    {
      "title": "3. Uzayda doğru, düzlem ve vektör değerli fonksiyonlar",
      "blocks": [
        {
          "headers": [
            "Sıra",
            "Video",
            "Odaklanacağın nokta"
          ],
          "rows": [
            [
              "15",
              "[Uzayda doğru denklemi](https://www.youtube.com/watch?v=kaP9IHWcpXU)",
              "Nokta ve yön vektöründen doğru yazmak."
            ],
            [
              "16",
              "[Düzlem denklemi](https://www.youtube.com/watch?v=DP2wWoUXPxM)",
              "Nokta ve normal vektörden düzlem yazmak."
            ],
            [
              "17",
              "[Vektör değerli fonksiyon nedir?](https://www.youtube.com/watch?v=ZgGhErZG6tU)",
              "Parametreyle uzayda bir eğri tanımlamak."
            ],
            [
              "18",
              "[Vektör fonksiyonunun limiti](https://www.youtube.com/watch?v=IU980LZ01L8)",
              "Limiti bileşenler üzerinden hesaplamak."
            ],
            [
              "19",
              "[Vektör fonksiyonunun türevi](https://www.youtube.com/watch?v=k65_UpHpECE)",
              "Eğrinin hareket yönünü bulmak."
            ],
            [
              "20",
              "[Teğet ve birim teğet vektör](https://www.youtube.com/watch?v=KuclhbLOplU)",
              "Türev vektörünü geometrik olarak yorumlamak."
            ]
          ]
        },
        {
          "text": "**Anlaman gereken:** Doğru için yön vektörü, düzlem için normal vektör kullanılır:"
        },
        {
          "text": "\\[\n\\mathbf r(t)=\\mathbf r_0+t\\mathbf v,\n\\qquad\n\\mathbf n\\cdot(\\mathbf r-\\mathbf r_0)=0.\n\\]"
        },
        {
          "text": "Bir eğri \\(\\mathbf r(t)\\) ile verilmişse \\(\\mathbf r'(t_0)\\), sıfırdan farklı olduğunda, o noktadaki teğetin yönünü verir."
        },
        {
          "text": "**Yan konular:** Parametrik ve simetrik doğru denklemleri; iki noktadan yön vektörü; üç noktadan düzlem; paralellik ve diklik."
        },
        {
          "text": "**Kendini kontrol et:** \\(\\mathbf r(t)=(t,t^2,t^3)\\) eğrisinin \\(t=1\\) noktasındaki teğet doğrusunu yaz."
        },
        {
          "text": "**Ek çalışma:** Hocanız eğri uzunluğunu işlediyse [vektör fonksiyonlarında yay uzunluğunu](https://www.youtube.com/watch?v=7CnJD6OgR8I) da izle."
        }
      ]
    },
    {
      "title": "4. Çok değişkenli fonksiyonlar — tanım kümesi ve seviye eğrileri",
      "blocks": [
        {
          "headers": [
            "Sıra",
            "Video",
            "Odaklanacağın nokta"
          ],
          "rows": [
            [
              "21",
              "[Tanım kümesi bulma](https://www.youtube.com/watch?v=m0zOwGWyNhs)",
              "Fonksiyonun hangi \\((x,y)\\) çiftlerinde tanımlı olduğunu belirlemek."
            ],
            [
              "22",
              "[Görüntü kümesi bulma](https://www.youtube.com/watch?v=yyjpN403D8Y)",
              "Fonksiyonun alabileceği değerleri bulmak."
            ],
            [
              "23",
              "[Seviye eğrileri](https://www.youtube.com/watch?v=YAlKf7DfJ20)",
              "\\(f(x,y)=c\\) eğrilerini yorumlamak."
            ]
          ]
        },
        {
          "text": "**Anlaman gereken:** Tanım kümesi girdilerle, görüntü kümesi çıktılarla ilgilidir. Seviye eğrisi, fonksiyonun aynı değeri aldığı noktaları birleştirir. Bu fikir daha sonra gradyanın geometrik anlamını açıklar."
        },
        {
          "text": "**Yan konular:** Paydanın sıfır olmaması, kökün içinin negatif olmaması, logaritmanın içinin pozitif olması; bu koşulların kesişimini çizmek."
        },
        {
          "text": "**Kendini kontrol et:**"
        },
        {
          "text": "\\[\nf(x,y)=\\frac{\\sqrt{9-x^2-y^2}}{x-y}\n\\]"
        },
        {
          "text": "için tanım kümesini hem eşitsizlikle yaz hem düzlemde çiz."
        }
      ]
    },
    {
      "title": "5. Çok değişkenli limit ve süreklilik",
      "blocks": [
        {
          "headers": [
            "Sıra",
            "Video",
            "Odaklanacağın nokta"
          ],
          "rows": [
            [
              "24",
              "[Çok değişkenli fonksiyonlarda limit](https://www.youtube.com/watch?v=DMBaNrikfCY)",
              "Noktaya farklı yollardan yaklaşmak."
            ],
            [
              "25",
              "[Limitin olmadığını gösterme](https://www.youtube.com/watch?v=AIujORL2jJQ)",
              "Farklı sonuç veren iki yol bulmak."
            ],
            [
              "26",
              "[\\(y=mx\\) kullanarak limit inceleme](https://www.youtube.com/watch?v=ZRx3Y0dbbtE)",
              "Doğrusal yolları karşılaştırmak."
            ],
            [
              "27",
              "[Kutupsal dönüşümle limit](https://www.youtube.com/watch?v=trDUdKDh_zk)",
              "Orijine yaklaşmayı \\(r\\to0\\) biçiminde incelemek."
            ],
            [
              "28",
              "[Sıkıştırma teoremi](https://www.youtube.com/watch?v=dVweyJxewCE)",
              "Limitin varlığını bir sınırla göstermek."
            ],
            [
              "29",
              "[Çok değişkenli fonksiyonlarda süreklilik](https://www.youtube.com/watch?v=RyEGZxAetFU)",
              "Limit ile fonksiyon değerini karşılaştırmak."
            ]
          ]
        },
        {
          "text": "**Anlaman gereken:** İki farklı yoldan farklı sonuç çıkması limitin olmadığını kanıtlar. Birkaç yolda aynı sonuç çıkması ise limitin varlığını kanıtlamaz. Özellikle bütün \\(y=mx\\) doğrularında aynı sonucu bulsan bile eğrisel bir yol farklı davranabilir."
        },
        {
          "text": "Kutupsal yöntemde de yalnızca sabit açılar için limit almak yeterli değildir; açıdan bağımsız bir tahmin veya başka geçerli bir gerekçe aramalısın."
        },
        {
          "text": "**Yan konular:** \\(y=x^2\\) gibi eğrisel yollar; parçalı tanım; bir noktadaki değeri seçerek süreklilik sağlama."
        },
        {
          "text": "**Kendini kontrol et:** Orijinde"
        },
        {
          "text": "\\[\n\\frac{xy}{x^2+y^2}\n\\quad\\text{ve}\\quad\n\\frac{x^2y}{x^2+y^2}\n\\]"
        },
        {
          "text": "ifadelerinin limitlerini incele. Birinde yol karşılaştırması, diğerinde sıkıştırma kullanmayı dene."
        },
        {
          "text": "**İspat çalışması:** Dersinizde \\(\\varepsilon\\)-\\(\\delta\\) soruluyorsa [bu anlatımı](https://www.youtube.com/watch?v=ONPKoUgIhSk) da izle."
        }
      ]
    },
    {
      "title": "6. Kısmi türev — hesap, tanım ve yüksek mertebeler",
      "blocks": [
        {
          "headers": [
            "Sıra",
            "Video",
            "Odaklanacağın nokta"
          ],
          "rows": [
            [
              "30",
              "[Kısmi türev konu anlatımı](https://www.youtube.com/watch?v=E1P0psEV7TM)",
              "Diğer bağımsız değişkenleri sabit tutmak."
            ],
            [
              "31",
              "[Kısmi türevin geometrik yorumu](https://www.youtube.com/watch?v=Ddct-Fzms_0)",
              "Yüzeyin koordinat yönlerindeki eğimlerini anlamak."
            ],
            [
              "32",
              "[Limit tanımıyla kısmi türev](https://www.youtube.com/watch?v=MzUg-JSQlcg)",
              "Türevi tanımından hesaplamak."
            ],
            [
              "33",
              "[Parçalı fonksiyonda kısmi türev — örnek](https://www.youtube.com/watch?v=8NV9Ab3iA-E)",
              "Özel noktada doğru tanımı kullanmak."
            ],
            [
              "34",
              "[Kısmi türev — örnek soru](https://www.youtube.com/watch?v=lAjj623iFF0)",
              "Hesap pratiği yapmak."
            ]
          ]
        },
        {
          "text": "Ardından [Khan Academy’nin ikinci kısmi türevler açıklamasını](https://tr.khanacademy.org/partial-derivatives/a/second-partial-derivatives) oku. Bu, yüksek mertebeden türev ve karışık türev gösterimleri için kısa bir destek kaynağı."
        },
        {
          "text": "**Anlaman gereken:** \\(f_x,f_y\\) hesaplamanın ardından \\(f_{xx},f_{xy},f_{yx},f_{yy}\\) hesaplayabilmelisin. Karışık ikinci türevler, uygun süreklilik koşulları altında eşittir."
        },
        {
          "text": "**Önemli ayrım:** Bir noktada kısmi türevlerin bulunması, tek başına fonksiyonun orada sürekli veya diferansiyellenebilir olduğunu göstermez."
        },
        {
          "text": "**Kendini kontrol et:**"
        },
        {
          "text": "\\[\nf(x,y)=x^2y+e^{xy}\n\\]"
        },
        {
          "text": "için bütün birinci ve ikinci kısmi türevleri bul. Önce genel türevleri hesapla, sonra \\((1,0)\\) noktasındaki değerlerini bul."
        }
      ]
    },
    {
      "title": "7. Zincir kuralı ve kapalı fonksiyonlar",
      "blocks": [
        {
          "headers": [
            "Sıra",
            "Video",
            "Odaklanacağın nokta"
          ],
          "rows": [
            [
              "35",
              "[Kısmi türevde zincir kuralı](https://www.youtube.com/watch?v=F13ypBH4h6o)",
              "Değişkenlerin birbirine nasıl bağlı olduğunu izlemek."
            ],
            [
              "36",
              "[Zincir kuralı — örnek soru](https://www.youtube.com/watch?v=qR7YEVWjRO4)",
              "Bütün bağımlılık yollarını hesaba katmak."
            ],
            [
              "37",
              "[Kapalı fonksiyonun kısmi türevi](https://www.youtube.com/watch?v=0zXtByj8Meg)",
              "Fonksiyonu açıkça çözmeden türev bulmak."
            ]
          ]
        },
        {
          "text": "**Anlaman gereken:** \\(z=f(x,y)\\), \\(x=x(t)\\), \\(y=y(t)\\) ise"
        },
        {
          "text": "\\[\n\\frac{dz}{dt}=f_x\\frac{dx}{dt}+f_y\\frac{dy}{dt}.\n\\]"
        },
        {
          "text": "\\(F(x,y,z)=0\\) bağıntısı yerel olarak \\(z=z(x,y)\\) tanımlıyorsa ve ilgili noktada \\(F_z\\ne0\\) ise"
        },
        {
          "text": "\\[\nz_x=-\\frac{F_x}{F_z},\n\\qquad\nz_y=-\\frac{F_y}{F_z}.\n\\]"
        },
        {
          "text": "**Yan konular:** Bağımlı ve bağımsız değişkenler, değişken ağacı, iki parametreli bileşkeler, kısmi türev ile toplam türev arasındaki fark."
        },
        {
          "text": "**Kendini kontrol et:** \\(z=x^2y\\), \\(x=t^2\\), \\(y=e^t\\) için \\(dz/dt\\)’yi hem zincir kuralıyla hem doğrudan yerine koyarak bul."
        }
      ]
    },
    {
      "title": "8. Gradyan ve yönlü türev — senin çıkmış sorunun bölümü",
      "blocks": [
        {
          "headers": [
            "Sıra",
            "Video",
            "Odaklanacağın nokta"
          ],
          "rows": [
            [
              "38",
              "[Gradyan vektörü](https://www.youtube.com/watch?v=FsgaCDfcETs)",
              "Kısmi türevleri bir vektörde toplamak."
            ],
            [
              "39",
              "[Yönlü türev](https://www.youtube.com/watch?v=p62_BWxo5LM)",
              "İstenen yöndeki değişim hızını hesaplamak."
            ],
            [
              "40",
              "[Maksimum ve minimum yönlü türev](https://www.youtube.com/watch?v=7qXTG2ZC40A)",
              "En hızlı artış ve azalışı belirlemek."
            ],
            [
              "41",
              "[Yönlü türev — soru 1](https://www.youtube.com/watch?v=r0_Sv4bgvf0)",
              "Formülü soruya uygulamak."
            ],
            [
              "42",
              "[Yönlü türev — soru 2](https://www.youtube.com/watch?v=p8x6mhtdZDI)",
              "Birimleştirme ve iç çarpımı pekiştirmek."
            ]
          ]
        },
        {
          "text": "**Anlaman gereken:** Diferansiyellenebilir bir fonksiyon için birim \\(\\mathbf u\\) yönünde"
        },
        {
          "text": "\\[\nD_{\\mathbf u}f(P)=\\nabla f(P)\\cdot\\mathbf u.\n\\]"
        },
        {
          "text": "Gradyan sıfırdan farklıysa en hızlı artış yönü gradyanın yönüdür; en büyük yönlü türev değeri \\(\\|\\nabla f(P)\\|\\)’dir. Gradyan, düzenli bir noktada seviye eğrisine diktir."
        },
        {
          "text": "**Senin çıkmış sorunda gereken ek beceri:** Fonksiyonun açık ifadesi verilmeden gradyanı bulmak. İki yönlü türev bilgisinden iki denklem kurup \\(f_x(P)\\) ve \\(f_y(P)\\)’yi çözersin."
        },
        {
          "text": "**Bölüm sonu görevi:** Obsidian’daki “çıkmış mat 3 sorusu”nu çözümüne bakmadan tekrar çöz. Özellikle \\(-2\\mathbf j\\)’nin birim yönünün \\((0,-1)\\) olduğunu açıklayabilmelisin."
        }
      ]
    },
    {
      "title": "9. Teğet düzlem, normal doğru, lineer yaklaşım ve diferansiyel",
      "blocks": [
        {
          "headers": [
            "Sıra",
            "Video",
            "Odaklanacağın nokta"
          ],
          "rows": [
            [
              "43",
              "[Yüzeye teğet düzlem](https://www.youtube.com/watch?v=SomYsqDMTsA)",
              "Kısmi türevlerden düzlem denklemi kurmak."
            ],
            [
              "44",
              "[Yüzeye normal doğru](https://www.youtube.com/watch?v=ZIXIZ6uQTNo)",
              "Yüzeye dik yönde doğru yazmak."
            ],
            [
              "45",
              "[Lineer yaklaşım fonksiyonu](https://www.youtube.com/watch?v=o21U6XrKdHU)",
              "Yakın değerleri teğet düzlemle tahmin etmek."
            ],
            [
              "46",
              "[Toplam diferansiyel](https://www.youtube.com/watch?v=oqFE5TofMko)",
              "Girdilerdeki küçük değişimleri çıktıya taşımak."
            ],
            [
              "47",
              "[Diferansiyelle yaklaşık değer hesabı](https://www.youtube.com/watch?v=6frBpF-ABgo)",
              "Yaklaşımı sayısal bir soruda kullanmak."
            ]
          ]
        },
        {
          "text": "**Anlaman gereken:** \\(z=f(x,y)\\) için teğet düzlem ve lineer yaklaşım aynı yerel bilgiyi kullanır:"
        },
        {
          "text": "\\[\nL(x,y)=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b).\n\\]"
        },
        {
          "text": "Diferansiyel ise"
        },
        {
          "text": "\\[\ndz=f_x\\,dx+f_y\\,dy\n\\]"
        },
        {
          "text": "biçimindedir. Küçük değişimlerde \\(\\Delta z\\approx dz\\) kullanılır."
        },
        {
          "text": "Kapalı yüzey \\(F(x,y,z)=0\\) biçimindeyse, gradyanın sıfır olmadığı bir noktada \\(\\nabla F\\) yüzeyin normalidir."
        },
        {
          "text": "**Yan konu — diferansiyellenebilirlik:** Fonksiyonun bir noktada lineer bir ifadeyle, uzaklığa göre yeterince küçük kalan bir hata ile yaklaşılabilmesidir. Kısmi türevlerin bir komşulukta bulunup noktada sürekli olması yeterli bir koşuldur."
        },
        {
          "text": "**Kendini kontrol et:** \\(f(x,y)=\\sqrt{x^2+y^2}\\) için \\((3,4)\\) noktasında lineer yaklaşımı yaz; bunu kullanarak \\(f(3.02,3.99)\\)’u yaklaşık hesapla."
        }
      ]
    },
    {
      "title": "10. Maksimum, minimum, eyer noktası ve Lagrange",
      "blocks": [
        {
          "text": "Bu bölüm resmî planda 1. vizeden önce yer alıyor. Hocanızın kapsamına dahilse tamamla."
        },
        {
          "headers": [
            "Sıra",
            "Video",
            "Odaklanacağın nokta"
          ],
          "rows": [
            [
              "48",
              "[Yerel maksimum, minimum ve eyer noktası](https://www.youtube.com/watch?v=zOBSIk5yV6U)",
              "Kritik noktaları bulup sınıflandırmak."
            ],
            [
              "49",
              "[Yerel ekstremum — örnek](https://www.youtube.com/watch?v=hrD7wGANBHk)",
              "Birden fazla kritik noktayı incelemek."
            ],
            [
              "50",
              "[Hesse matrisi](https://www.youtube.com/watch?v=sodt4vIrhzs)",
              "İkinci türevleri düzenlemek."
            ],
            [
              "51",
              "[Mutlak maksimum ve minimum](https://www.youtube.com/watch?v=5nDUUpXcots)",
              "İç bölge ile sınırı birlikte incelemek."
            ],
            [
              "52",
              "[Lagrange çarpanı yöntemi](https://www.youtube.com/watch?v=WchFhYD6YWA)",
              "Bir kısıt altında ekstremum aramak."
            ],
            [
              "53",
              "[Lagrange — örnek 1](https://www.youtube.com/watch?v=n5gxKQo_13k)",
              "Denklem sistemini kurup çözmek."
            ],
            [
              "54",
              "[Lagrange — örnek 2](https://www.youtube.com/watch?v=soGWZVX2PoM)",
              "Aday noktalardaki değerleri karşılaştırmak."
            ]
          ]
        },
        {
          "text": "**Anlaman gereken:** İç bölgedeki türevlenebilir bir ekstremum noktasında \\(f_x=f_y=0\\) olur; ancak bu eşitlikler tek başına ekstremum olduğunu göstermez."
        },
        {
          "text": "Kritik noktada"
        },
        {
          "text": "\\[\nD=f_{xx}f_{yy}-(f_{xy})^2\n\\]"
        },
        {
          "text": "hesaplandığında, standart ikinci türev testi şöyle kullanılır:"
        },
        {
          "headers": [
            "Koşul",
            "Sonuç"
          ],
          "rows": [
            [
              "\\(D>0,\\ f_{xx}>0\\)",
              "Yerel minimum"
            ],
            [
              "\\(D>0,\\ f_{xx}<0\\)",
              "Yerel maksimum"
            ],
            [
              "\\(D<0\\)",
              "Eyer noktası"
            ],
            [
              "\\(D=0\\)",
              "Test sonuç vermez"
            ]
          ]
        },
        {
          "text": "Mutlak ekstremumda sınırları da kontrol et. Düzenli bir \\(g(x,y)=c\\) kısıtı altında Lagrange sistemi"
        },
        {
          "text": "\\[\n\\nabla f=\\lambda\\nabla g,\\qquad g(x,y)=c\n\\]"
        },
        {
          "text": "şeklinde kurulur. Bulduğun noktalar adaydır; fonksiyon değerlerini karşılaştırmalısın. İşlem sırasında bir değişkene bölüyorsan, onun sıfır olduğu durumu ayrıca incele."
        },
        {
          "text": "**Kendini kontrol et:** \\(f(x,y)=xy\\)’nin \\(x^2+y^2=1\\) üzerindeki maksimum ve minimum değerlerini bul."
        }
      ]
    },
    {
      "title": "Rehberi çalışma oturumlarına bölme",
      "blocks": [
        {
          "text": "Aşağıdaki dağılım video sürelerine göre hazırlanmış bir takvim değil; konu bağlantılarına göre önerilen bir çalışma sırası. Uzun gelen oturumu ikiye bölebilirsin."
        },
        {
          "headers": [
            "Oturum",
            "Çalışılacak bölüm",
            "Tamamlanma ölçütü"
          ],
          "rows": [
            [
              "1",
              "Vektörler",
              "Birim vektör, iç çarpım ve normal vektör bulabiliyorum."
            ],
            [
              "2",
              "Kutupsal koordinatlar",
              "Grafiği çizip alan ve uzunluk integralini kurabiliyorum."
            ],
            [
              "3",
              "Uzay geometrisi ve vektör fonksiyonları",
              "Doğru, düzlem ve teğet doğrusu yazabiliyorum."
            ],
            [
              "4",
              "Çok değişkenli fonksiyonlar, limit ve süreklilik",
              "Limitin varlığına veya yokluğuna gerekçe gösterebiliyorum."
            ],
            [
              "5",
              "Kısmi türev, zincir kuralı, kapalı türev",
              "Değişken bağımlılıklarını doğru takip edebiliyorum."
            ],
            [
              "6",
              "Gradyan ve yönlü türev",
              "Elimdeki çıkmış soruyu yardımsız çözebiliyorum."
            ],
            [
              "7",
              "Teğet düzlem ve diferansiyel",
              "Denklem kurup yakın değer tahmini yapabiliyorum."
            ],
            [
              "8",
              "Ekstremum ve Lagrange",
              "Kritik noktaları ve kısıtlı adayları inceleyebiliyorum."
            ],
            [
              "9",
              "Karışık soru çözümü",
              "Konu başlığı verilmeden yöntemi seçebiliyorum."
            ]
          ]
        },
        {
          "text": "**Sınav öncesi son çalışma:** Hocanın çözdüğü örneklerden ve elindeki çıkmışlardan karışık sorular seç. Önce süre tutmadan yöntemini kur, ardından süreli çöz. Yanlışlarını “konuyu bilmiyorum”, “yöntemi seçemedim” ve “işlem hatası” olarak işaretle; sonraki tekrarını buna göre yap."
        }
      ]
    }
  ]
};
