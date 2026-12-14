formsCatalog.push(
    // --- 2. ÇALIŞMA İZİNLERİ (PTW) ---
    {
        id: "DOC-50",
        code: "İSG-50",
        category: "3. Çalışma İzinleri (PTW)",
        name: "İş Makinası İşletme İzin Formu",
        structureDesc: "10 Makine Tipi (Vinç, Forklift, Ekskavatör, Jeneratör vb.) + 32 Teknik Kontrol + 8 Risk",
        metaFields: [
            { key: "formKod", label: "Form Kod / İzin Sıra No", placeholder: "İM-01 / 001" },
            { key: "tanzimTarihi", label: "Tanzim Tarihi", type: "date" },
            { key: "gecerliTarih", label: "Geçerli İzin Tarihi ve Süresi", placeholder: "13.12.2026 / 08:00-17:30" },
            { key: "makinaTipi", label: "İş Makinası Tipi", placeholder: "Mobil/Kule Vinç, Forklift, Lift, Ekskavatör, Jeneratör..." },
            { key: "calismaYeri", label: "İş Makinasının Çalışacağı Yer / İşin Tanımı", placeholder: "Saha / Yapılacak İş" },
            { key: "firma", label: "İşi Yapacak Firma / Müteahhit / Ekip Amiri", placeholder: "Firma / Ekip Amiri / Tel" }
        ],
        type: "trafficPermit",
        checkItems: [
            "1-4. Çalışma alanı ön kontrolü yapıldı; alandaki personel/ekipman/sistem riskleri tayin edilip önlemleri alındı mı?",
            "5-9. Son bakım kontrolleri yapılmış, devrilmeye karşı önlem alınmış; emniyet kilidi, tahliye vanası, sinyaller ve limit şalter faal mi?",
            "10-14. Operatör ehliyetli/eğitimli, Ağır ve Tehlikeli İşler sağlık raporu mevcut ve ekip amiri bu iş için yeterli mi?",
            "15-18. Baret, emniyet kemeri, gözlük, toz maskesi, çelik burunlu ayakkabı, eldiven ve kaynak siperi/perdesi temin edilmiş mi?",
            "19-23. Sigara/yemek ve el telefonu/telsiz yasağına uyuluyor; alan giriş-çıkışı kontrol altında ve bariyer/ikaz levhaları tamam mı?",
            "24-26. Gereken kısımlarda LOTO (kilitleme/etiketleme) yapıldı; akü bakımı sahada yapılmıyor ve elektrik panoları topraklı/sağlam mı?",
            "27-28. Hidrolik/pnömatik hortumlar, pistonlar kaçaksız; çelik halat, zincir, sapan, kanca ve tamburlar sağlam ve bakımlı mı?",
            "29-30. Kaynak gaz tüpleri vana/manometreleri faal ve hortumlarda alev tutucu / geri tepme vanası mevcut mu?",
            "31-32. Acil durum planı personele anlatıldı; aydınlatma, havalandırma ve hava koşulları çalışmaya uygun mu?"
        ],
        signers: ["Sorumlu Amir", "Alan Amiri", "İlgili Amir", "Sağlık / İş Güvenliği", "Güvenlik & Çevre", "Kapatma Onayı"]
    },

    // --- 5. PERSONEL, EĞİTİM & YÖNETİM ---
    {
        id: "DOC-51",
        code: "İSG-51",
        category: "5. Saha Denetim, Rapor ve DÖF",
        name: "İş Kazaları ve Viziteye Çıkılan Hastalıklar İstatistik Değerlendirme Çizelgesi",
        structureDesc: "Sağlık Birimi Aylık Kayıt Çizelgesi (Revir Süresi, İstirahat Günleri, Kayıp İş Günü, Maliyet, Tanı/Organ)",
        metaFields: [
            { key: "firma", label: "İşyeri / Firma Adı", placeholder: "Firma Unvanı" },
            { key: "donem", label: "Rapor Ayı / Yılı", placeholder: "Aralık 2026" },
            { key: "tarih", label: "Düzenleme Tarihi", type: "date" }
        ],
        type: "dynamicTable",
        columns: [
            { key: "adSoyad", label: "Adı Soyadı", width: "16%" },
            { key: "gelisTarihi", label: "Revire Geliş Tarihi", width: "12%" },
            { key: "revirGun", label: "Revir Süresi (a)", width: "10%" },
            { key: "istirahat", label: "İstirahat Revir(b)+Kurul(c)", width: "14%" },
            { key: "toplamKayip", label: "Toplam Kayıp İş Günü (a+b+c)", width: "12%" },
            { key: "maliyet", label: "Toplam Maliyet (TL)", width: "11%" },
            { key: "taniOrgan", label: "Hastalık Tanısı / Kazalanan Organ & Sonuç", width: "25%" }
        ],
        initialRows: 6,
        signers: ["Raporu Düzenleyen (Sağlık Birimi)", "Onaylayan (İSG Sorumlusu)"]
    },

    {
        id: "DOC-52",
        code: "İSG-52",
        category: "7. Eğitim ve Personel Giriş",
        name: "İşe Giriş Onay Formu (Hekim & İSG Koordinatörü Onayı)",
        structureDesc: "Çok Tehlikeli/Tehlikeli İşler Hekim Muayene Onayı + İSG İşe Giriş Eğitimi ve Başlatma Onayı",
        metaFields: [
            { key: "ad", label: "Personelin Adı", placeholder: "Adı" },
            { key: "soyad", label: "Personelin Soyadı", placeholder: "Soyadı" },
            { key: "meslegi", label: "Mesleği / Görevi", placeholder: "Elektrik Teknisyeni / Operatör" },
            { key: "yasi", label: "Yaşı", placeholder: "28" },
            { key: "tecrube", label: "Tecrübe Süresi", placeholder: "5 Yıl" },
            { key: "tarih", label: "Onay Tarihi", type: "date" }
        ],
        type: "checklist",
        options: ["Evet / Uygun", "Hayır / Uygun Değil"],
        defaultRows: [
            "1. İşyeri Hekimi Muayene Sonucu: Çok Tehlikeli ve Tehlikeli İşlerde Çalışabilir",
            "2. İşyeri Hekimi Muayene Sonucu: Kontrol Altında Çalışabilir",
            "3. İSG Eğitimi: Projede yapacağı işle ilgili tehlikeler, riskler ve alınacak önlemler konusunda İşe Giriş Eğitimini almıştır.",
            "4. Nihai Karar: Personelin İşe Giriş İşlemlerinin Yapılması Uygundur."
        ],
        extraNotesLabel: "Hekim / İSG Koordinatörü Özel Şerh ve Değerlendirme Notları",
        signers: ["İşyeri Hekimi 1", "İşyeri Hekimi 2", "Eğitimi Veren (İSG Mühendisi)", "Onay (İSG Koordinatörü)"]
    },

    {
        id: "DOC-53",
        code: "İSG-53",
        category: "5. Saha Denetim, Rapor ve DÖF",
        name: "İş Kazası ve Meslek Hastalığı Bildirim Formu (SGK EK-7)",
        structureDesc: "5510 Sayılı Kanun Md.13-14 Resmi Bildirim Formu (İşyeri, Kazazede, ESAW Kaza Kodları, Tanık ve Meslek Hastalığı)",
        metaFields: [
            { key: "ilSicil", label: "Bağlı Bulunduğu İl / SGK Sicil No", placeholder: "İstanbul / Sicil No" },
            { key: "isyeriUnvan", label: "İşyeri Unvanı, Adresi ve Vergi No", placeholder: "Unvan / Adres / VKN" },
            { key: "isciSayisi", label: "İşçi Sayısı (Erkek/Kadın/Stajyer/Toplam)", placeholder: "E: .. K: .. Toplam: .." },
            { key: "kazazedeAd", label: "Kazazede Adı Soyadı / T.C. Kimlik No", placeholder: "Ad Soyad / 11 Haneli T.C." },
            { key: "kisiselBilgi", label: "Doğum Tarihi / İşe Giriş Tarihi / Mesleği", placeholder: "GG.AA.YYYY / GG.AA.YYYY / Meslek" },
            { key: "kazaTarihSaat", label: "Kaza Tarihi / İşbaşı Saati / Kaza Saati", placeholder: "GG.AA.YYYY / 08:00 / 11:30" }
        ],
        type: "checklist",
        options: ["Tamamlandı", "İlgili Değil"],
        defaultRows: [
            "Bölüm 1-2 (İşyeri ve Kazazede): Sigortalılık durumu (4-a/4-b), öğrenim durumu, çalışma şekli ve 1. derece yakını bilgileri girildi.",
            "Bölüm 3-7 (Kaza ve Yaralanma): Kaza anında yaptığı iş, kazanın sebebi, iş göremezlik durumu, yaranın türü ve vücuttaki yeri kaydedildi.",
            "Bölüm 8-17 (ESAW Faaliyet/Sapma Kodları): Çalışılan ortam/çevre, genel-özel faaliyet, sapmaya sebep olan olay ve kullanılan materyal tanımlandı.",
            "Bölüm 18-19 (Tanıklar ve Oluş Şekli): Kazayı gören şahitlerin ad-soyad/adres/imzaları alındı ve kazanın oluş şekli ayrıntılı yazıldı.",
            "Bölüm 20-21 (Meslek Hastalığı & Yasal Süre): Varsa meslek hastalığı tanı bilgileri girildi; SGK'ya en geç 3 iş günü içinde bildirim onaylandı."
        ],
        extraNotesLabel: "19. Kazanın Oluş Şeklini, Sebebini, Yaranın Türünü ve Tanık Bilgilerini Detaylı Açıklayınız",
        signers: ["Kazazede / Tanık İmza", "İşveren veya Vekilinin Adı Soyadı ve İmzası"]
    },

    {
        id: "DOC-54",
        code: "İSG-54",
        category: "5. Saha Denetim, Rapor ve DÖF",
        name: "Yıllık İzleme ve Ölçme Planı / Tablosu",
        structureDesc: "Ortam Ölçümleri, Çevresel Ölçümler, Periyodik Teknik Kontroller, Eğitim ve Sağlık Tetkikleri Yıllık Takibi",
        metaFields: [
            { key: "yil", label: "İzleme ve Ölçme Yılı", placeholder: "2026" },
            { key: "firma", label: "İşletme / Tesis Adı", placeholder: "Firma Unvanı" },
            { key: "hazirlayan", label: "Hazırlayan İSG Uzmanı / Hekim", placeholder: "Ad Soyad" }
        ],
        type: "groupedChecklist",
        groups: [
            {
                title: "1. Ortam ve Çevresel Ölçümler",
                items: [
                    "1.1 Gürültü, İç Ortam Toz ve İç Ortam Gaz Ölçümleri (Yılda Bir)",
                    "1.2 Termal Konfor Şartları ve Aydınlatma Ölçümleri (Yılda Bir)",
                    "1.3 Çevresel Emisyon/İmisyon ve Çevresel Gürültü Ölçümleri"
                ]
            },
            {
                title: "2. Test, Periyodik Kontrol ve Tahliller",
                items: [
                    "2.1 Elektrikle Çalışan Makinelerin Topraklama, Paratoner ve Elektrik/Aydınlatma Tesisatı Kontrolü (Yılda Bir)",
                    "2.2 Caraskal, Yük Asansörü, Forklift ve Vinç Periyodik Test ve Kontrolleri (3 Ayda Bir)",
                    "2.3 Kazan, Kompresör ve Hava Tankı Periyodik Test/Bakımları (Yılda Bir)",
                    "2.4 Yangın Söndürme Cihazları Bakımı ve Yangın Tatbikatı (6 Ayda Bir) / Motopomp (Haftalık) / İçme Suyu Tahlili (Aylık)"
                ]
            },
            {
                title: "3. Eğitim, Kurul Toplantıları ve Sağlık Gözetimi",
                items: [
                    "3.1 İSG Kurulu Toplantısı (Her Ay), İSG Eğitimleri ve İlkyardım Eğitimleri (3 Yılda Bir)",
                    "3.2 Akciğer Grafisi, SFT, Odyometri, Ağır ve Tehlikeli İş Raporu ve Göz Muayenesi (Yılda Bir)",
                    "3.3 Portör, İdrarda Fenol/Hippürik Asit, Tam Kan, Böbrek Fonksiyon ve Karaciğer/Akciğer Enzim Analizi (6 Ayda Bir) / Tetanos (5 Yıl)"
                ]
            }
        ],
        signers: ["İSG Uzmanı", "İşyeri Hekimi", "İşveren / İşveren Vekili"]
    },

    // --- 4. KALDIRMA, İLETME VE İSKELE ---
    {
        id: "DOC-55",
        code: "İSG-55",
        category: "4. Kaldırma, İletme ve İskele",
        name: "Kaldırma Araçları Gözle Kontrol Formu (Sapan & Kanca)",
        structureDesc: "Kule Vinç Bez Sapan (Ezilme/Çürüme/Lif), Çelik Halat Sapan (Kıvrılma/Tel Kopması) ve Kanca Kontrolü",
        metaFields: [
            { key: "seriNo", label: "Kule Vinç Seri Numarası", placeholder: "KV-001" },
            { key: "tarih", label: "Kontrol Tarihi", type: "date" },
            { key: "kontrolEden", label: "Kontrol Eden", placeholder: "Ad Soyad / Görevi" }
        ],
        type: "groupedChecklist",
        groups: [
            {
                title: "1. Bez Sapan Kontrolü",
                items: [
                    "1.a Bez sapanda ezilme var mı? (Olumsuz durum kontrolü)",
                    "1.b Bez sapanda çürüme var mı?",
                    "1.c Bez sapanda lif kopması var mı?"
                ]
            },
            {
                title: "2. Çelik Halat Sapan Kontrolü",
                items: [
                    "2.a Çelik halatta kıvrılma var mı?",
                    "2.b Çelik halatta ezilme var mı?",
                    "2.c Çelik halatta bükülme var mı?",
                    "2.d Çelik halatta tel kopması var mı?",
                    "2.e Çelik halatta bağlantılarda sorun var mı?"
                ]
            },
            {
                title: "3. Kanca Kontrolü",
                items: [
                    "3.a Kancada aşınma var mı?",
                    "3.b Kanca emniyet mandalı ve pimi tam ve çalışır durumda mı?",
                    "3.c Kanca ağız açıklığı normal standartlarda mı?",
                    "3.d Kanca bağlantıları ve kilitleri sağlam mı?"
                ]
            }
        ],
        signers: ["Kontrol Eden (İmza)"]
    },

    {
        id: "DOC-56",
        code: "İSG-56",
        category: "4. Kaldırma, İletme ve İskele",
        name: "Kaldırma Araçları Kontrol Formu (Vinç & Operasyon)",
        structureDesc: "10 Maddelik Vinç Operatörü, Periyodik Sertifika, Destek Ayakları, Dönüş Yarıçapı, GÇY ve İşaretçi Kontrolü",
        metaFields: [
            { key: "yer", label: "Yer / Saha", placeholder: "Şantiye / Atölye" },
            { key: "tarihSaat", label: "Tarih / Saat", placeholder: "13.12.2026 - 09:00" },
            { key: "degerlendiren", label: "Değerlendirmeyi Tamamlayan", placeholder: "Ad Soyad / Unvan" }
        ],
        type: "checklist",
        options: ["Evet (E)", "Hayır (H)", "Uygulama Yok (U/Y)"],
        defaultRows: [
            "1. Vinç operatörü yetkinlik sertifikasına / G sınıfı ehliyete sahip mi?",
            "2. Kaldırma aracının geçerli periyodik kontrol sertifikası var mı ve güvenli gereçleri/alarmları çalışıyor mu?",
            "3. Vinç operatörü günlük denetim formunu doldurmuş mu?",
            "4. Kaldırılan yük ile kaldırmayı yapan ekipman (vinç türü, kapasite) uyumlu mu?",
            "5. Zemin koşulları uygun mu (sağlam, dengeli yüzey)?",
            "6. Destek ayaklarının tümü açılmış ve ayakların altına uygun tahta takozlar yerleştirilmiş mi?",
            "7. Kaldırma aracının dönüş yarıçapını kapsayan alanın güvenliği (bariyer/şerit) alınmış mı?",
            "8. Alan engellerden temizlenmiş mi (ekipman çevresi ve hareket edeceği yol)?",
            "9. Kazıcılar kaldırma aracı olarak kullanılıyorsa GÇY (Güvenli Çalışma Yükü) belirlenmiş ve kaldırma noktası yerleştirilmiş mi?",
            "10. Kaldırma işleri için yetkili bir işaretçi (sapancı) atanmış ve bu kişi kaldırılacak yükün ağırlığından haberdar mı?"
        ],
        extraNotesLabel: "Yorumlar / Gerekli Düzeltmeler",
        signers: ["Değerlendirmeyi Tamamlayan", "Saha Sorumlusu / İSG Uzmanı"]
    },

    {
        id: "DOC-57",
        code: "İSG-57",
        category: "5. Saha Denetim, Rapor ve DÖF",
        name: "Kalıp Söküm Gözle Kontrol Formu",
        structureDesc: "19 Maddelik Kalıp Söküm Güvenliği (İskele, Emniyet Kemeri, İp/Makara, Dikme Kuralı, Hayat Hattı, İstif)",
        metaFields: [
            { key: "yapiAdi", label: "Yapının Adı / Blok", placeholder: "A Blok / Kat" },
            { key: "tarih", label: "Kontrol Tarihi", type: "date" },
            { key: "kontrolEden", label: "Kontrol Eden", placeholder: "Ad Soyad / Unvan" }
        ],
        type: "checklist",
        options: ["Evet", "Hayır"],
        defaultRows: [
            "1-2. İskeleler emniyetli ve tedbir alınmış mı; sökümü yapanlar paraşüt tipi emniyet kemeri takıyor mu?",
            "3-5. Aşağı sahalara kontrolsüz malzeme atılmıyor; malzeme indiren ipler, halatlar ve makaralar sağlam/emniyetli mi?",
            "6-8. Sökümü yapılan sahanın korkulukları tam; kullanılan el aletleri ve portatif merdivenler emniyetli mi?",
            "9-10. Alt sahalar girişe karşı kontrol ediliyor ve sökülen malzemeler elden ele emniyetle indiriliyor mu?",
            "11-13. Kalıbı alınacak kısmın önce çaprazları/kolon kanatları alınıyor, en çok iki aksın dikmeleri alınıyor ve işçiler dikmelere tırmanmıyor mu?",
            "14-15. Sökülen kalıp malzemesi uygun tarzda istif ediliyor ve söküm sahasına sökücüden başka kimse girmiyor mu?",
            "16-17. Dış yüz ve boşluk kısımlarda düşmeye karşı önlem alınmış ve malzeme indirme/çıkarmada dengeli bağlama yapılıyor mu?",
            "18-19. Söküm sahasında emniyet kemeri halatını bağlamak için hayat hattı kullanılıyor ve ekip arasında iyi haberleşme yapılıyor mu?"
        ],
        extraNotesLabel: "Düşünceler",
        signers: ["Kontrol Eden (İmza)"]
    },

    // --- 2. ÇALIŞMA İZİNLERİ (PTW) ---
    {
        id: "DOC-58",
        code: "İSG-58",
        category: "3. Çalışma İzinleri (PTW)",
        name: "Kapalı Alanda Çalışma İzin Formu",
        structureDesc: "32 Maddelik Kapalı Alan Kontrolü (O2 %21, CH4, CO, CO2 %0.5, H2S, Klor Ölçümleri + Kurtarma + LOTO)",
        metaFields: [
            { key: "formKod", label: "Form Kod / İzin Sıra No", placeholder: "KA-01 / 001" },
            { key: "tanzimTarihi", label: "Tanzim Tarihi", type: "date" },
            { key: "gecerliTarih", label: "Geçerli İzin Tarihi ve Süresi", placeholder: "13.12.2026 / 08:00-17:30" },
            { key: "kapaliAlanYeri", label: "Kapalı Alanın Yeri / Adresi / Hacmi", placeholder: "Tank / Kuyu / Galeri / En-Boy-Yükseklik" },
            { key: "firma", label: "İşi Yapacak Firma / Ekip Amiri / Gözlemci", placeholder: "Firma / Gözlemci Adı / Tel" },
            { key: "gazOlcum", label: "Gaz Ölçüm Değerleri (O2 / LEL / CO / H2S)", placeholder: "O2: %20.9 | CH4: %0 | CO: 0 ppm | H2S: 0 ppm" }
        ],
        type: "trafficPermit",
        checkItems: [
            "1-6. Çalışma izni alındı; kapalı alan ön keşfi, boyut/hacim tespiti ve içerideki malzeme/ekipman risk analizi yapıldı mı?",
            "7-9. Acil durumda kullanılacak kurtarma araçları (tripod, vinç, solunum seti) belirlendi, sağlam ve ekip eğitimli mi?",
            "10-13. Baret, emniyet kemeri, gözlük, toz/gaz maskesi, kaymaz çizme/eldiven ve tulum temin edildi mi?",
            "14-17. Personel kapalı alan eğitimli, Ağır ve Tehlikeli İşler sağlık raporu mevcut ve dışarıda bekleyen gözlemci yeterli mi?",
            "18-20. Kullanılacak ex-proof/uygun el aletleri hazır; Oksijen ölçümü normal (%21) ve Metan (CH4) gazı sıfır (%0) mı?",
            "21-22. Karbonmonoksit (CO) gazı sıfır ve Karbondioksit (CO2) ölçümü normal sınırlar (%0.5 altı) içinde mi?",
            "23-26. Hidrojen sülfür (H2S), Kükürtdioksit, Klor, Alkol, Benzin, LPG, Aseton buhar/gazları bulunmadığı doğrulandı mı?",
            "27-30. Bariyer/ikaz levhaları tamam; sigara/yemek/telefon yasak ve enerji kesilip kilitleme/etiketleme (LOTO) yapıldı mı?",
            "31-32. Acil durum kurtarma planı personele anlatıldı; aydınlatma ve cebri havalandırma çalışmaya uygun mu?"
        ],
        signers: ["Sorumlu Amir", "Alan Amiri", "İlgili Amir", "Sağlık / İş Güvenliği", "Güvenlik & Çevre", "Kapatma Onayı"]
    },

    // --- 5. PERSONEL, EĞİTİM & YÖNETİM ---
    {
        id: "DOC-59",
        code: "İSG-59",
        category: "5. Saha Denetim, Rapor ve DÖF",
        name: "Kaza / Olay Araştırma Raporu (Kök Sebep & DÖF)",
        structureDesc: "Kaza Oluş Mekanizması, Risk Analizi/Kurul Kararı Sorgusu, Tehlike-Risk-Kök Sebep, DÖF ve 3 Görgü Tanığı",
        metaFields: [
            { key: "faaliyet", label: "Kaza / Olaya Neden Olan Faaliyet", placeholder: "Yapılan İş / Proses" },
            { key: "yerZaman", label: "Kaza / Olay Nerede ve Ne Zaman Oldu", placeholder: "Bölüm / Tarih / Saat" },
            { key: "turSonuc", label: "Kaza / Olay Türü ve Sonucu", placeholder: "Ramak Kala / Yaralanmalı / Uzuv Kaybı" },
            { key: "kazazede", label: "Kazazede Adı Soyadı / Yaşı / SGK Sicil No", placeholder: "Ad Soyad / Yaş / Sicil No" },
            { key: "gorev", label: "Görev Ünvanı / Bünyesi / Görev Süresi", placeholder: "Unvan / Birim / Kıdem" },
            { key: "tarih", label: "Rapor Düzenlenme Tarihi", type: "date" }
        ],
        type: "checklist",
        options: ["Evet / Tamamlandı", "Hayır / Eksik"],
        defaultRows: [
            "1. Kaza ve Olayın Tanımlanması: Kazanın oluş mekanizması, şeması ve olay yeri fotoğrafları rapora eklendi.",
            "2. Risk Analizi ve Kurul Kararı: Kazaya ilişkin önceden risk analizi yapılmış, risk kontrol süreci uygulanıyor ve Kurul Kararı mevcut.",
            "3. Tehlike - Risk - Kök Sebep Analizi: Kazaya yol açan temel tehlike, risk ve kök sebepler belirlendi.",
            "4. Düzeltici - Önleyici Faaliyetler (DÖF): Kazanın tekrarını engellemek için terminli DÖF planı oluşturuldu.",
            "5. Görgü Şahitleri (Ek-1): En az 3 görgü şahidinin adı-soyadı, ünvanı ve imzalı ifade tutanakları Ek-1 olarak eklendi."
        ],
        extraNotesLabel: "Oluş Mekanizması, Tehlike / Risk / Kök Sebep, Planlanan DÖF'ler ve Görgü Şahitleri (Ad Soyad / Görev)",
        signers: ["Görgü Şahitleri (Ek-1)", "Raporu Düzenleyen (İSG Uzmanı)", "Raporu Onaylayan (İşveren / Vekili)"]
    }
);

// ============================================================
// SOL MENÜ AĞACINA YENİ 10 FORMU (İSG-50 - İSG-59) BAĞLAMA
// ============================================================
(function registerBatch2ToSidebar() {
    // Menü düğmelerini ve sayaçlarını güncel formlarla senkronize et
    const origRenderSidebar = window.renderSidebarMenu;
    if (typeof origRenderSidebar === "function") {
        // ek_formlar.js içindeki menuTree'ye yeni kodları otomatik enjekte etmek için
        // tablo ve menüyü yeniden çiz
        renderSidebarMenu();
        renderMainTable();
    }
})();
