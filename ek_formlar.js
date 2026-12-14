formsCatalog.push(
    // --- 5. SAHA DENETİM, RAPOR VE DÖF ---
    {
        id: "DOC-40",
        code: "İSG-40",
        category: "5. Saha Denetim, Rapor ve DÖF",
        name: "İnşaat ve Yapı İşleri Kontrol Listesi (Çek List)",
        structureDesc: "5 Bölümde 43 Saha Kontrolü (Geçit/Merdiven, İskele, Döşeme Boşluğu, Elektrik, Kule Vinç)",
        metaFields: [
            { key: "yuklenici", label: "Yüklenici / Contractor", placeholder: "Firma Adı" },
            { key: "tarih", label: "Tarih / Date", type: "date" },
            { key: "sozlesme", label: "Sözleşme / Contract", placeholder: "Sözleşme No" },
            { key: "bolge", label: "Çalışılan Bölge / Work Field", placeholder: "Blok / Saha" },
            { key: "kontrolNo", label: "Kontrol No / Inspection No", placeholder: "INS-001" },
            { key: "guvenlikSorumlusu", label: "Güvenlik Sorumlusu", placeholder: "Ad Soyad" }
        ],
        type: "groupedChecklist",
        groups: [
            {
                title: "1. Geçitler - Merdivenler - El Merdivenleri",
                items: [
                    "1.1 Metal merdiven kullanılmıyor.",
                    "1.2 4 basamak (900 mm) yukarısı için korkuluk yapılmış.",
                    "1.3-1.6 Taşıyıcı sistem uygun, güvenliği sağlanmış, korkulukları tamam ve temiz.",
                    "1.7 El merdivenleri dayanıklı malzemeden imal edilmiş ve uygun açı ile yerleştirilmiş.",
                    "1.8 El merdivenleri alttan veya üstten kaymayacak şekilde sabitlenmiş.",
                    "1.10 Yüksek merdivenlerde her 10 metrede bir dinlenme platformu mevcut."
                ]
            },
            {
                title: "2. İskeleler (Kalıp ve İş İskelesi)",
                items: [
                    "2.1-2.2 İskele uygun standart borulardan kurulmuş ve bağlantıları uygun.",
                    "2.3-2.4 İş ve kalıp iskelesi korkulukları, tekmelikleri ve platformları uygun.",
                    "2.5 Çapraz takviyeler atılmış ve iskele yapı yüzeyine sabitlenmiş.",
                    "2.6-2.7 Hareketli iskelelerde tekerlekler uygun, frenleri var ve tekerlekler kilitli.",
                    "2.8 Gün sonu iskele üzerindeki moloz ve gereksiz malzemeler temizlenmiş.",
                    "2.9 İskelede çalışan personel emniyet kemeri ve güvenlik ekipmanı kullanıyor.",
                    "2.10-2.13 İskele tırmanma merdiveni mevcut, zemine pabuçla oturtulmuş ve aşırı yükleme yok."
                ]
            },
            {
                title: "3. Döşemedeki Boşluklar ve Açıklıklar (Kule Vinç - Şaft - Döşeme Delikleri)",
                items: [
                    "3.1 Boşluk çevresinde sağlam korkuluk / bariyer yapılmış.",
                    "3.2 Küçük boşluklar için sabitlenmiş geçici kapaklar yapılmış.",
                    "3.3 Perde boşluklarına çapraz engel konulmuş.",
                    "3.4-3.5 Uyarı işaretlemesi ve ortam aydınlatması tamamlanmış."
                ]
            },
            {
                title: "4. Elektrik",
                items: [
                    "4.1 Elektrik tehlikeleri için yeterli ikaz levhası asılı.",
                    "4.2-4.3 Kablo kesitleri uygun; panolarda kaçak akım rölesi ve topraklama mevcut.",
                    "4.4-4.6 Fiş/prizler endüstriyel tipte uygun, kablolar sağlam ve eksiz.",
                    "4.7-4.8 Kablo güzergahı güvenli ve panolar ulaşılabilir/kilitli konumda."
                ]
            },
            {
                title: "5. Kule Vinç - Ağır İş Makinaları",
                items: [
                    "5.1-5.3 Çalışma alanı güvenliği sağlanmış, ikaz levhaları ve aydınlatma yeterli.",
                    "5.4 Operatörler yetkili/ehliyetli ve belgesi güncel.",
                    "5.5-5.6 Ağırlık sınırları/yük kapasitesi ikazları mevcut ve operatör görüş hakimiyeti tam.",
                    "5.7-5.8 Makine ve ekipmanlarda yağ sızıntısı kontrol ediliyor ve sızıntılar temizleniyor."
                ]
            }
        ],
        signers: ["Kontrolü Yapan (Inspector)", "Güvenlik Sorumlusu (Safety Personnel)"]
    },

    // --- 1. ACİL DURUM VE YANGIN ---
    {
        id: "DOC-41",
        code: "İSG-41",
        category: "1. Acil Durum ve Yangın",
        name: "İlkyardım Dolabı Kontrol Formu (3 Aylık Periyot)",
        structureDesc: "6 Bölüm Dolabı (Laboratuvar, Matbaa, Üretim, Depo, Çek, İdari Kat) Eksik/Miad Takibi",
        metaFields: [
            { key: "donem", label: "Kontrol Dönemi / Yıl", placeholder: "2026 - 1. Periyot" },
            { key: "tarih", label: "Kontrol Tarihi", type: "date" },
            { key: "kontrolYapan", label: "Kontrol Yapan", placeholder: "Ad Soyad / Unvan" }
        ],
        type: "checklist",
        options: ["Tam / Uygun", "Eksik Var", "Miadı Dolmuş"],
        defaultRows: [
            "LABORATUVAR İlkyardım Dolabı (Eksik ve miadı dolmuş malzeme kontrolü)",
            "MATBAA İlkyardım Dolabı (Eksik ve miadı dolmuş malzeme kontrolü)",
            "ÜRETİM İlkyardım Dolabı (Eksik ve miadı dolmuş malzeme kontrolü)",
            "ÜRETİM (DEPO) İlkyardım Dolabı (Eksik ve miadı dolmuş malzeme kontrolü)",
            "ÜRETİM (ÇEK) İlkyardım Dolabı (Eksik ve miadı dolmuş malzeme kontrolü)",
            "İDARİ KAT İlkyardım Dolabı (Eksik ve miadı dolmuş malzeme kontrolü)"
        ],
        extraNotesLabel: "Eksik veya Miadı Dolmuş Malzeme Detayları ve Temin Tarihi",
        signers: ["Kontrol Yapan", "İşyeri Hekimi / İSG Uzmanı"]
    },

    // --- 4. KALDIRMA, İLETME VE İSKELE ---
    {
        id: "DOC-42",
        code: "İSG-42",
        category: "4. Kaldırma, İletme ve İskele",
        name: "İskele Günlük Kontrol Formu",
        structureDesc: "17+3 Kontrol Kriteri (Pabuç/Takoz, 90-110cm Korkuluk, 15cm Eteklik, Statik Rapor) + Sonuç",
        metaFields: [
            { key: "projeKodu", label: "Proje Adı - Kodu", placeholder: "Proje Adı" },
            { key: "santiyeSefi", label: "Şantiye Şefi", placeholder: "Ad Soyad" },
            { key: "tarih", label: "Kontrol Tarihi", type: "date" }
        ],
        type: "checklist",
        options: ["Evet", "Hayır", "Gereksiz"],
        defaultRows: [
            "İskele taşıyıcı ayaklarının bastığı zemin uygun ve altında pabuç/kalas/takoz var mı?",
            "İskele ayak ara bağlantı elemanları uygun ve sallanmayacak şekilde sabitlenmiş mi?",
            "İskele dış kısmında yeterli destek elemanları var ve platform yeterli taşıma mukavemetine sahip mi?",
            "En az 15 cm yüksekliğinde süpürgelik-eteklik yapılmış ve iniş-çıkış için uygun merdiven var mı?",
            "İskele üzerinde taşıma kapasitesi yazılı ve gerekli uyarı ikaz levhaları asılı mı?",
            "İskele platformunun korkuluk yüksekliği 90-110 cm ve diz seviyesinde ara korkuluk var mı?",
            "Platform sağlam sabitlenmiş, iskele kalasları enine ve boyuna boşluksuz tamamen kapatıyor mu?",
            "İskelenin topraklaması ile ölçümleri yapıldı ve tedarikçi firmadan statik/mukavemet raporları alındı mı?",
            "Gerekli ise bağımsız yaşam hattı oluşturuldu mu?"
        ],
        extraNotesLabel: "Notlar",
        hasResultBox: true,
        signers: ["Kontrol Eden (Adı-Soyadı / Tarih / İmza)", "Onaylayan (Adı-Soyadı / Tarih / İmza)"]
    },

    {
        id: "DOC-43",
        code: "İSG-43",
        category: "4. Kaldırma, İletme ve İskele",
        name: "İskele Kurulum / Kontrol Formu (Dış Cephe İskelesi)",
        structureDesc: "22 Kurulum & Dış Cephe Kriteri (Çapraz Boru, Tij Ankraj, 5x20 Kalas, Tablalı Pabuç, KKD)",
        metaFields: [
            { key: "projeAdi", label: "Proje Adı", placeholder: "Proje Adı" },
            { key: "tarih", label: "Kontrol Tarihi", type: "date" },
            { key: "revizyon", label: "Yayınlanma Tarihi / Rev.", placeholder: "Rev. 00" }
        ],
        type: "checklist",
        options: ["Evet (✓)", "Hayır (✗)", "Gereksiz"],
        defaultRows: [
            "İskelelerde tehlike yaratacak arıza, zayıf kısım, eskime veya deformasyon bulunmuyor mu?",
            "Yağmur, kar, buz vb. nedenlerle kayganlaşmaya karşı kaymayı önleyici tedbirler alınmış mı?",
            "İskele çalışanlarına yüksekte çalışma eğitimi verilmiş ve alt/çevre geçiş güvenliği alınmış mı?",
            "Montaj, demontaj ve yükseltme/uzatma değişiklikleri şantiye İSG sorumlusunun onayıyla yapıldı mı?",
            "İskele sağa-sola sallanmayacak şekilde çapraz borularla takviye edilip her katta tijlerle binaya tespit edildi mi?",
            "İskele uygun şekilde topraklanmış ve karanlık kısımlarda yeterli aydınlatma yapılmış mı?",
            "İskele yükleri stabilizesini bozmayacak şekilde eşit dağıtılıyor ve korkuluk/ara korkuluklar tam mı?",
            "Zemin sağlam/düz, ayaklarda özel tablalı pabuçlar takılı ve mecbur kalındığında 5x20 kalas kullanılmış mı?",
            "Çalışma platformu en az 3 adet 5x20 ahşap kalas veya baklavalı sacdan oluşup iskeleye bağlı mı?",
            "El aletleri düşmeye karşı muhafaza ediliyor, acil çıkışlar açık ve çalışanlar EN standartlı KKD kullanıyor mu?"
        ],
        extraNotesLabel: "Açıklama(lar)",
        signers: ["Kontrol (İş Sağlığı ve Güvenliği Birimi)", "Kontrol (İlgili Saha Sorumlusu)", "Onay (Proje Müdürü)"]
    },

    // --- 3. ÇALIŞMA İZİNLERİ (PTW) ---
    {
        id: "DOC-44",
        code: "İSG-44",
        category: "3. Çalışma İzinleri (PTW)",
        name: "İskele Kurma / Sökme İşi Çalışma İzin Formu",
        structureDesc: "32 Teknik İskele Kontrolü (2.4m/3m Dikme Aralığı, 4m Tekerlekli Sınır) + 8 Risk + Onaylar",
        metaFields: [
            { key: "formKod", label: "Form Kod / İzin Sıra No", placeholder: "İS-01 / 001" },
            { key: "tanzimTarihi", label: "Tanzim Tarihi", type: "date" },
            { key: "gecerliTarih", label: "Geçerli İzin Tarihi ve Süresi", placeholder: "13.12.2026 / 08:00-17:30" },
            { key: "calismaYeri", label: "İşin Yapılacağı Yer", placeholder: "Blok / Cephe" },
            { key: "firma", label: "İşi Yapacak Firma / Müteahhit / Ekip Amiri", placeholder: "Firma / Sorumlu / Tel" },
            { key: "personelSayisi", label: "Müteahhit Personel Sayısı", placeholder: "0" }
        ],
        type: "trafficPermit",
        checkItems: [
            "1-5. Çelik iskele elemanları yeni/sağlam, imalat standardına uygun, eksiksiz ve ahşap iskele kullanılmıyor mu?",
            "6-9. Alan ön keşfi yapıldı; elektrik/gaz/su hatları ile makinalar korundu ve bariyer/ikaz levhaları tamam mı?",
            "10-13. Ayak dikmeleri sağlam pabuç üzerinde, su terazisi ile dengede, bina ankrajları/yan destekleri sağlam mı?",
            "14-15. Korkuluklar 90-100 cm yükseklikte her aralıkta mevcut ve iskele iç kısmından bağlanmış mı?",
            "16-19. Ekip ve ekip amiri yetkin, Ağır ve Tehlikeli İşler sağlık raporları mevcut ve KKD'ler sağlanmış mı?",
            "20-23. Kurulum sonrası İSG Mühendisi onayı alındı, yeşil/kırmızı etiket ve azami yük kartı asıldı, çıkış merdiveni tam mı?",
            "24-25. İskele platformları tamamen boşluksuz kapalı ve kirişlere güvenli şekilde sabitlenmiş mi?",
            "26-27. Yük taşıyan dikme aralıkları azami 2.4 m, yük taşımayan dikme aralıkları azami 3 m sınırında mı?",
            "28-30. İskele topraklaması test edildi; tekerlekli iskeleler 4 metreyi aşmıyor ve tekerlek kilitleri/pabuçları tam mı?",
            "31-32. Asma iskele İSG onaylı olup aydınlatma, havalandırma ve hava koşulları çalışmaya uygun mu?"
        ],
        signers: ["Sorumlu Amir", "Alan Amiri", "İlgili Amir", "Sağlık / İş Güvenliği", "Güvenlik & Çevre", "Kapatma Onayı"]
    },

    // --- 5. SAHA DENETİM, RAPOR VE DÖF ---
    {
        id: "DOC-45",
        code: "İSG-45",
        category: "5. Saha Denetim, Rapor ve DÖF",
        name: "İSG Dosya İçeriği Kontrol Formu (Uzmanlar İçin)",
        structureDesc: "58 Zorunlu İSG Evrakının OSGB ve Firma Arşiv Durumu Denetimi (7 Ana Başlık)",
        metaFields: [
            { key: "firmaAdi", label: "Firma Adı", placeholder: "İşletme / Firma Unvanı" },
            { key: "tarih", label: "Dosya Kontrol Tarihi", type: "date" },
            { key: "uzman", label: "Kontrol Eden İSG Uzmanı", placeholder: "Ad Soyad / Belge No" }
        ],
        type: "groupedChecklist",
        groups: [
            {
                title: "1. Temel Evraklar (Madde 1 - 13)",
                items: [
                    "1-3. Uzman/Hekim İSG-KATİP sözleşmeleri, Yıllık Çalışma Planı ve Yıllık Eğitim Planı",
                    "4-7. Çalışan Temsilcisi seçim duyurusu, aday başvuru formu, seçim tutanağı ve eğitim katılım formu",
                    "8-9. Destek elemanı atama yazıları ve destek elemanı eğitim katılım formları",
                    "10-13. Risk değerlendirme ekibi formu, risk analiz eğitimi, OSGB-Firma sözleşmesi ve Onaylı Defter suretleri"
                ]
            },
            {
                title: "2. Eğitim Evrakları (Madde 14 - 18)",
                items: [
                    "14-15. Eğitim katılım formları ile eğitim öncesi ve sonrası ölçme-değerlendirme sınavları",
                    "16-18. Eğitim sertifikaları, eğitim içerikleri ve Oryantasyon / İşbaşı eğitimi formları"
                ]
            },
            {
                title: "3. Genel Saha ve Özlük Evrakları (Madde 19 - 34)",
                items: [
                    "19-23. Organizasyon şeması, işyeri tanıtım bilgileri, SGK hizmet listesi, alt işveren sözleşmeleri ve özel risk grupları",
                    "24-28. Kimyasal MSDS formları, dış görev formu, aylık saha gözlem raporları ve yıllık değerlendirme raporu",
                    "29-31. İSG talimatları, İSG politikası/iç yönetmelik ve güncel Risk Analizi raporu",
                    "32-34. Çalışan özlük dosyaları, işe giriş/periyodik sağlık raporları ve laboratuvar tetkikleri"
                ]
            },
            {
                title: "4. Acil Durumlar, İş Kazaları, Kurul ve Mesleki Belgeler (Madde 35 - 58)",
                items: [
                    "35-41. ADEP prosedürü/talimatları, acil telefon ve ekip listeleri, tahliye krokileri ve tatbikat kayıtları",
                    "42-44. İş kazası tutanağı, kaza-olay akış levhası ve SGK kaza bildirim formları",
                    "45-49. İSG Kurulu iç yönetmeliği, toplantı çağrı/tutanak formları, atama yazıları ve kurul eğitimi",
                    "50-58. Operatörlük (İş makinası/Forklift), kaynakçı, elektrikçi, ateşçi, ilkyardım ve mesleki eğitim belgeleri"
                ]
            }
        ],
        signers: ["İSG Uzmanı İmza", "OSGB / Firma Yetkilisi Onay"]
    },

    // --- 4. KALDIRMA, İLETME VE İSKELE ---
    {
        id: "DOC-46",
        code: "İSG-46",
        category: "4. Kaldırma, İletme ve İskele",
        name: "İskele ve Platform Gözle Kontrol Formu",
        structureDesc: "10 Gözle Kontrol Sorusu (2m Çelik Taşıyıcı, Çivili Kalas, Kule Vinç Yükü, Gece Aydınlatma)",
        metaFields: [
            { key: "firmaUnvani", label: "Firma Ünvanı", placeholder: "Firma Adı" },
            { key: "yapiAdi", label: "Yapının Adı", placeholder: "Blok / Şantiye" },
            { key: "tarih", label: "Tarih", type: "date" }
        ],
        type: "checklist",
        options: ["Evet", "Hayır"],
        defaultRows: [
            "Çelik iskele kurma ve sökme işlemi yetkili teknik eleman gözetiminde bulundurulmakta mıdır?",
            "İskele ve platform taşıyıcı sistemleri çelikten yapılmakta ve altında en az 2 metrede bir desteklenmekte midir?",
            "Platform üzerinde çalışanlar emniyet kemerlerini iskele haricinde bağımsız bir noktaya uzatma halatıyla bağlıyor mu?",
            "İskele ve platformlar üzerinde geçişleri engelleyecek malzeme bulunmuyor mu?",
            "Kule vinç ile platform üzerine aşırı/tehlikeli kalıp malzemesi bırakılmaması kuralına uyuluyor mu?",
            "Platform genişlikleri tamamen kalaslarla kapatılmış ve kalaslar birbirine çivi ile sabitlenmiş midir?",
            "Platformların korkulukları bulunmakta ve gece çalışmalarında yeterli aydınlatma yapılmış mıdır?"
        ],
        extraNotesLabel: "Düşünceler",
        signers: ["Kontrol Eden (Adı Soyadı / İmza)"]
    },

    // --- 7. EĞİTİM VE PERSONEL GİRİŞ ---
    {
        id: "DOC-47",
        code: "İSG-47",
        category: "7. Eğitim ve Personel Giriş",
        name: "İSG ve Çevre Kurallarına İlişkin Talimat / Taahhüt Formu (Fabrika)",
        structureDesc: "Fabrika Üretim Alanı, CNC/Pres/Torna, Kaynak, 1.5m Yüksekte Çalışma ve KKD Taahhütnamesi",
        metaFields: [
            { key: "firma", label: "Fabrika / İşletme Unvanı", placeholder: "Fabrika Adı" },
            { key: "tarih", label: "Tebliğ / İmza Tarihi", type: "date" },
            { key: "adSoyad", label: "Çalışanın Adı ve Soyadı", placeholder: "Ad Soyad" },
            { key: "gorevi", label: "Görevi / Bölümü", placeholder: "Operatör / Bakım / Üretim" },
            { key: "tcNo", label: "T.C. Kimlik Numarası", placeholder: "11 Haneli T.C. No" }
        ],
        type: "checklist",
        options: ["Okudum / Kabul Ediyorum", "Uygulanacak"],
        defaultRows: [
            "1. Genel Kurallar: İşyerindeki İSG talimatlarına, ikaz levhalarına uyacağım; şaka/laubali davranış ve izinsiz iş yapmayacağım.",
            "2. Elektrik ve Ekipman: Kablo, sigorta ve elektrik panolarına müdahale etmeyeceğim; arızaları yetkili elektrikçiye bildireceğim.",
            "3. Ofis, Tertip-Düzen ve İstifleme: Yürüme yollarını açık tutacağım, 3 metreden yüksek istif yapmayacağım ve ergonomi/kaldırma kurallarına uyacağım.",
            "4. Makine ve Tezgah Güvenliği: El aletleri, CNC, torna, pres ve kesme makinelerinin koruyucularını iptal etmeyeceğim; yetki belgem olmadan makine kullanmayacağım.",
            "5. Yüksekte Çalışma, Kaynak ve Sıcak İşler: 1.5 m üzeri işlerde emniyet kemeri takacağım; kaynak/sıcak işlerde maske, eldiven, yangın tüpü ve yanmaz battaniye kullanacağım.",
            "6. KKD ve Acil Durum: Zimmetlenen KKD'leri eksiksiz kullanacağım, asılı yük altında durmayacağım ve acil durum/ilk yardım kurallarına uyacağım."
        ],
        extraNotesLabel: "Taahhüt Beyanı: Bu talimat tutanağını tamamen okuyup anlayarak ve İş Güvenliği kaidelerine harfiyen riayet edeceğimi bildiririm.",
        signers: ["Çalışan Adı Soyadı - İmza", "Tebliğ Eden (İSG Uzmanı / İnsan Kaynakları)"]
    },

    {
        id: "DOC-48",
        code: "İSG-48",
        category: "7. Eğitim ve Personel Giriş",
        name: "İSG ve Çevre Kurallarına İlişkin Talimat / Taahhüt Formu (Ofis)",
        structureDesc: "Ofis Çalışma Ortamı, Ergonomi, Elektrikli Ofis Cihazları, İstifleme ve Acil Durum Taahhüdü",
        metaFields: [
            { key: "firma", label: "İşletme / Kurum Unvanı", placeholder: "Kurum Adı" },
            { key: "tarih", label: "Tebliğ / İmza Tarihi", type: "date" },
            { key: "adSoyad", label: "Çalışanın Adı ve Soyadı", placeholder: "Ad Soyad" },
            { key: "gorevi", label: "Görevi / Departmanı", placeholder: "Ofis Personeli / İdari" },
            { key: "tcNo", label: "T.C. Kimlik Numarası", placeholder: "11 Haneli T.C. No" }
        ],
        type: "checklist",
        options: ["Okudum / Kabul Ediyorum", "Uygulanacak"],
        defaultRows: [
            "1. Genel Ofis Düzeni: Dolap ve çekmeceleri açık bırakmayacağım, koşmayacağım ve yüksek raflar için sandalye yerine portatif merdiven kullanacağım.",
            "2. Ergonomi ve Elle Taşıma: Klavye/ekran çalışma pozisyonuna dikkat edeceğim; ağır klasör/malzemeleri dizlerimi kırarak kaldıracağım.",
            "3. Elektrik ve Ofis Cihazları: Bilgisayar, yazıcı kabloları ve prizlerdeki hasarları amirime bildireceğim; sigorta panolarına yaklaşmayacağım.",
            "4. Yangın, Çevre ve Hijyen: Ofiste sigara içmeyeceğim, atık kağıt/ambalajları ilgili atık kutusuna atacağım ve ortamı düzenli havalandıracağım.",
            "5. Acil Durum ve Ziyaretçi: Yangın söndürücü ve acil çıkış yerlerini öğrendim; izinsiz işyerinden ayrılmayacak ve misafir kabul etmeyeceğim."
        ],
        extraNotesLabel: "Taahhüt Beyanı: Bu talimat tutanağını tamamen okuyup anlayarak ve İş Güvenliği kaidelerine harfiyen riayet edeceğimi bildiririm.",
        signers: ["Çalışan Adı Soyadı - İmza", "Tebliğ Eden (İSG Uzmanı / İnsan Kaynakları)"]
    },

    {
        id: "DOC-49",
        code: "İSG-49",
        category: "7. Eğitim ve Personel Giriş",
        name: "İSG ve Çevre Kurallarına İlişkin Talimat / Taahhüt Formu (Şantiye)",
        structureDesc: "Şantiye KKD, El Merdivenleri, İskele, Oksijen Tüpleri ve 16 Maddelik Yangın Güvenliği Taahhüdü",
        metaFields: [
            { key: "firma", label: "Şantiye / Yüklenici Unvanı", placeholder: "Şantiye Adı" },
            { key: "tarih", label: "Tebliğ / İmza Tarihi", type: "date" },
            { key: "adSoyad", label: "Çalışanın Adı ve Soyadı", placeholder: "Ad Soyad" },
            { key: "gorevi", label: "Görevi / Ustalık Alanı", placeholder: "Formen / Usta / İşçi" },
            { key: "tcNo", label: "T.C. Kimlik Numarası", placeholder: "11 Haneli T.C. No" }
        ],
        type: "checklist",
        options: ["Okudum / Kabul Ediyorum", "Uygulanacak"],
        defaultRows: [
            "1. Şantiye Sahası ve KKD: Şantiyede baretsiz dolaşmayacağım; yüksekte emniyet kemeri, taşlamada gözlük, kaynakta maske kullanacağım.",
            "2. Elektrik ve Havai Hatlar: Elektrik panolarına ve makinalara yetkisiz dokunmayacağım; elektrik direklerine izinsiz çıkmayacağım.",
            "3. El Merdivenleri: Kusurlu/eklenmiş merdiven kullanmayacağım; 4 metreden uzun merdivenleri çelik/profil seçecek ve taban/üst sabitlemesi yapacağım.",
            "4. Oksijen Tüpleri ve Montaj: Oksijen tüplerini yağlı elle tutmayacağım; iskele ve kalıp kontrol edilmeden çalışmayacak, asılı yük altında durmayacağım.",
            "5. Yangın Güvenliği (16 Madde): Koğuş/ambarlarda sigara ve LPG tüpü bulundurmayacağım; elektrik yangınlarında su kullanmayacak, söndürücü önünü kapatmayacağım.",
            "6. Çevre ve Yasaklı Alanlar: Atıkları Atık Yönetim Planına göre toplayacağım, enerji tasarrufuna uyacak ve ikaz bantlı alanlara girmeyeceğim."
        ],
        extraNotesLabel: "Taahhüt Beyanı: Bu talimat tutanağını tamamen okuyup anlayarak ve İş Güvenliği kaidelerine harfiyen riayet edeceğimi bildiririm.",
        signers: ["Çalışan Adı Soyadı - İmza", "Tebliğ Eden (Şantiye İSG Uzmanı)"]
    }
);

// ============================================================
// SOL AÇILIR MENÜ (5 ANA KATEGORİ + ALT BAŞLIKLAR)
// ============================================================
function initSidebarNavigation() {
    const origContainer = document.querySelector(".container");
    if (!origContainer || !origContainer.parentNode) return;
    if (document.querySelector(".app-shell")) return;

    const menuTree = [
        {
            id: "main-1",
            title: "1. Saha & Ekipman Kontrolleri",
            icon: "🛡️",
            subs: [
                { id: "sub-iskele", title: "İskele & Platform Kontrolleri", codes: ["İSG-10", "İSG-38", "İSG-42", "İSG-43", "İSG-46"] },
                { id: "sub-kaldirma", title: "Kaldırma, İletme & Araçlar", codes: ["İSG-07", "İSG-21", "İSG-23", "İSG-27", "İSG-30", "İSG-32"] },
                { id: "sub-saha", title: "Saha, Yapı & Tesis Denetimi", codes: ["İSG-05", "İSG-35", "İSG-40"] }
            ]
        },
        {
            id: "main-2",
            title: "2. Çalışma İzinleri (PTW)",
            icon: "📋",
            subs: [
                { id: "sub-genel-izin", title: "Genel, Gece & Trafik İzinleri", codes: ["İSG-16", "İSG-31A", "İSG-31B"] },
                { id: "sub-enerji-izin", title: "Elektrik & Enerji (LOTO) İzinleri", codes: ["İSG-22", "İSG-28", "İSG-29"] },
                { id: "sub-iskele-izin", title: "İskele Kurma / Sökme İzinleri", codes: ["İSG-44"] }
            ]
        },
        {
            id: "main-3",
            title: "3. Elektrik & Enerji Güvenliği",
            icon: "⚡",
            subs: [
                { id: "sub-pano", title: "Pano, Topraklama & Renk Kodları", codes: ["İSG-24", "İSG-25", "İSG-26", "İSG-37"] }
            ]
        },
        {
            id: "main-4",
            title: "4. Acil Durum & Yangın",
            icon: "🚨",
            subs: [
                { id: "sub-acil-ekip", title: "Tatbikat, Ekipler & Telefonlar", codes: ["İSG-02", "İSG-03", "İSG-04"] },
                { id: "sub-acil-ekipman", title: "Göz Duşu, İlkyardım & EN 1127", codes: ["İSG-01", "İSG-06", "İSG-41"] }
            ]
        },
        {
            id: "main-5",
            title: "5. Personel, Eğitim & Yönetim",
            icon: "👷",
            subs: [
                { id: "sub-temsilci", title: "Çalışan Temsilcisi Seçimi", codes: ["İSG-11", "İSG-12", "İSG-13", "İSG-14", "İSG-15"] },
                { id: "sub-egitim", title: "Eğitim & Günübirlik Giriş", codes: ["İSG-19", "İSG-20", "İSG-36"] },
                { id: "sub-talimat", title: "Talimat & Taahhütnameler", codes: ["İSG-47", "İSG-48", "İSG-49"] },
                { id: "sub-yonetim", title: "Raporlar, DÖF & İSG Arşivi", codes: ["İSG-08", "İSG-09", "İSG-17", "İSG-18", "İSG-33", "İSG-34", "İSG-45"] }
            ]
        }
    ];

    window.activeMainId = "ALL";
    window.activeSubId = null;

    const style = document.createElement("style");
    style.textContent = `
        body { padding: 0 !important; }
        .app-shell { display: flex; min-height: 100vh; }
        .sidebar {
            width: 300px; min-width: 300px; background: #0d1322;
            border-right: 1px solid #1f2937; padding: 18px 14px;
            display: flex; flex-direction: column; gap: 8px;
            position: sticky; top: 0; height: 100vh; overflow-y: auto;
            z-index: 900; transition: transform 0.25s ease;
        }
        .sidebar-brand { padding: 10px 12px 14px 12px; border-bottom: 1px solid #1f2937; margin-bottom: 6px; }
        .sidebar-brand h2 { color: #06b6d4; font-size: 1.08rem; margin-bottom: 2px; }
        .sidebar-brand span { color: #9ca3af; font-size: 0.78rem; }
        .nav-all-btn {
            width: 100%; text-align: left; background: #111827;
            border: 1px solid #374151; color: #f3f4f6; padding: 10px 12px;
            border-radius: 8px; font-weight: 600; font-size: 0.86rem; cursor: pointer;
            display: flex; justify-content: space-between; align-items: center;
        }
        .nav-all-btn.active { background: #06b6d4; color: #050a14; border-color: #06b6d4; }
        .nav-group { border: 1px solid #1f2937; border-radius: 8px; background: #111827; overflow: hidden; }
        .nav-main-btn {
            width: 100%; background: transparent; border: none; color: #f3f4f6;
            padding: 11px 12px; text-align: left; font-size: 0.85rem; font-weight: 600;
            cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 6px;
        }
        .nav-main-btn:hover { background: rgba(6, 182, 212, 0.08); }
        .nav-main-btn.active-main { color: #06b6d4; background: rgba(6, 182, 212, 0.12); }
        .nav-arrow { font-size: 0.72rem; transition: transform 0.2s; color: #9ca3af; }
        .nav-group.open .nav-arrow { transform: rotate(90deg); color: #06b6d4; }
        .nav-sub-list {
            display: none; flex-direction: column; background: #090d16;
            border-top: 1px solid #1f2937; padding: 6px; gap: 4px;
        }
        .nav-group.open .nav-sub-list { display: flex; }
        .nav-sub-btn {
            width: 100%; background: transparent; border: none; color: #9ca3af;
            padding: 8px 10px; border-radius: 6px; text-align: left; font-size: 0.81rem;
            cursor: pointer; display: flex; justify-content: space-between; align-items: center;
        }
        .nav-sub-btn:hover { color: #f3f4f6; background: #161f33; }
        .nav-sub-btn.active-sub { background: rgba(16, 185, 129, 0.16); color: #10b981; font-weight: 600; }
        .count-pill { background: rgba(255,255,255,0.08); padding: 2px 7px; border-radius: 10px; font-size: 0.73rem; }
        .main-content { flex: 1; padding: 18px; min-width: 0; }
        .container { max-width: 100% !important; }
        #categoryBar { display: none !important; }
        .mobile-menu-btn {
            display: none; background: #06b6d4; color: #050a14; border: none;
            padding: 8px 12px; border-radius: 6px; font-weight: 700; cursor: pointer; font-size: 0.85rem;
        }
        .sidebar-backdrop { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.65); z-index: 850; }
        @media (max-width: 960px) {
            .sidebar { position: fixed; left: 0; top: 0; transform: translateX(-100%); }
            .sidebar.mobile-open { transform: translateX(0); }
            .sidebar-backdrop.show { display: block; }
            .mobile-menu-btn { display: inline-flex; align-items: center; gap: 6px; }
        }
    `;
    document.head.appendChild(style);

    const shell = document.createElement("div");
    shell.className = "app-shell";

    const backdrop = document.createElement("div");
    backdrop.className = "sidebar-backdrop";
    backdrop.onclick = () => {
        sidebar.classList.remove("mobile-open");
        backdrop.classList.remove("show");
    };

    const sidebar = document.createElement("aside");
    sidebar.className = "sidebar";

    const mainContent = document.createElement("main");
    mainContent.className = "main-content";

    origContainer.parentNode.insertBefore(shell, origContainer);
    mainContent.appendChild(origContainer);
    shell.appendChild(backdrop);
    shell.appendChild(sidebar);
    shell.appendChild(mainContent);

    const headerTitle = origContainer.querySelector(".header-title");
    if (headerTitle) {
        const mobBtn = document.createElement("button");
        mobBtn.className = "mobile-menu-btn";
        mobBtn.style.marginBottom = "10px";
        mobBtn.innerHTML = "☰ Kategoriler (5 Ana Bölüm)";
        mobBtn.onclick = () => {
            sidebar.classList.add("mobile-open");
            backdrop.classList.add("show");
        };
        headerTitle.insertBefore(mobBtn, headerTitle.firstChild);
    }

    window.renderSidebarMenu = function() {
        const totalDocs = formsCatalog.length;
        let html = `
            <div class="sidebar-brand">
                <h2>📁 İSG Form Merkezi</h2>
                <span>5 Ana Kategori • ${totalDocs} Belge</span>
            </div>
            <button class="nav-all-btn ${window.activeMainId === 'ALL' ? 'active' : ''}" onclick="selectAllDocs()">
                <span>📑 Tüm Belgeleri Göster</span>
                <span class="count-pill">${totalDocs}</span>
            </button>
        `;

        menuTree.forEach(main => {
            const allCodesInMain = main.subs.flatMap(s => s.codes);
            const mainDocsCount = formsCatalog.filter(d => allCodesInMain.includes(d.code)).length;
            const isOpen = window.activeMainId === main.id;

            html += `
                <div class="nav-group ${isOpen ? 'open' : ''}">
                    <button class="nav-main-btn ${isOpen ? 'active-main' : ''}" onclick="toggleMainCategory('${main.id}')">
                        <span>${main.icon} ${main.title}</span>
                        <span style="display:flex; align-items:center; gap:6px;">
                            <span class="count-pill">${mainDocsCount}</span>
                            <span class="nav-arrow">▶</span>
                        </span>
                    </button>
                    <div class="nav-sub-list">
                        ${main.subs.map(sub => {
                            const subCount = formsCatalog.filter(d => sub.codes.includes(d.code)).length;
                            const isSubActive = window.activeSubId === sub.id;
                            return `
                                <button class="nav-sub-btn ${isSubActive ? 'active-sub' : ''}" onclick="selectSubCategory('${main.id}', '${sub.id}')">
                                    <span>• ${sub.title}</span>
                                    <span class="count-pill">${subCount}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        });

        sidebar.innerHTML = html;
    };

    window.selectAllDocs = function() {
        window.activeMainId = "ALL";
        window.activeSubId = null;
        renderSidebarMenu();
        renderMainTable();
        sidebar.classList.remove("mobile-open");
        backdrop.classList.remove("show");
    };

    window.toggleMainCategory = function(mainId) {
        if (window.activeMainId === mainId && !window.activeSubId) {
            window.activeMainId = "ALL";
        } else {
            window.activeMainId = mainId;
            window.activeSubId = null;
        }
        renderSidebarMenu();
        renderMainTable();
    };

    window.selectSubCategory = function(mainId, subId) {
        window.activeMainId = mainId;
        window.activeSubId = subId;
        renderSidebarMenu();
        renderMainTable();
        sidebar.classList.remove("mobile-open");
        backdrop.classList.remove("show");
    };

    window.renderMainTable = function() {
        const q = (document.getElementById('searchInput').value || '').toLowerCase();
        const tbody = document.getElementById('docTableBody');
        tbody.innerHTML = '';

        let allowedCodes = null;
        if (window.activeMainId !== "ALL") {
            const mObj = menuTree.find(m => m.id === window.activeMainId);
            if (mObj) {
                if (window.activeSubId) {
                    const sObj = mObj.subs.find(s => s.id === window.activeSubId);
                    allowedCodes = sObj ? sObj.codes : [];
                } else {
                    allowedCodes = mObj.subs.flatMap(s => s.codes);
                }
            }
        }

        const filtered = formsCatalog
            .filter(d => !allowedCodes || allowedCodes.includes(d.code))
            .filter(d =>
                d.name.toLowerCase().includes(q) ||
                d.code.toLowerCase().includes(q) ||
                d.category.toLowerCase().includes(q) ||
                d.structureDesc.toLowerCase().includes(q)
            );

        const h1 = document.querySelector(".header-title h1");
        if (h1) h1.textContent = `İSG Dijital Form ve Kontrol Listesi Sistemi (${filtered.length} / ${formsCatalog.length} Belge)`;

        filtered.forEach(doc => {
            const isSaved = !!savedStorage[doc.id];
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><span class="code-badge">${doc.code}</span></td>
                <td><span class="cat-tag">${doc.category}</span></td>
                <td><strong>${doc.name}</strong></td>
                <td style="color:var(--text-muted); font-size:0.8rem;">${doc.structureDesc}</td>
                <td>${isSaved ? '<span style="color:var(--accent-green); font-weight:bold;">✔ Kayıtlı</span>' : '<span style="color:var(--text-muted);">Boş Şablon</span>'}</td>
                <td>
                    <button class="btn ${isSaved ? 'btn-green' : ''} btn-sm" onclick="openModal('${doc.id}')">
                        ${isSaved ? '✏️ Düzenle' : '📝 Formu Aç'}
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    };

    renderSidebarMenu();
    renderMainTable();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSidebarNavigation);
} else {
    initSidebarNavigation();
}
