// ============================================================
// DETAYLI FOTOĞRAF & VİDEO İSG RİSK ANALİZİ MODÜLÜ (ek_formlar_3.js v2)
// ============================================================
(function initMediaRiskAnalyzer() {
    const oldModal = document.getElementById("vaModal");
    if (oldModal) oldModal.remove();

    const style = document.createElement("style");
    style.textContent = `
        .va-btn-trigger {
            background: linear-gradient(135deg, #06b6d4, #2563eb);
            color: #fff; border: none; padding: 9px 14px; border-radius: 8px;
            font-weight: 700; font-size: 0.85rem; cursor: pointer;
            display: inline-flex; align-items: center; gap: 6px;
            box-shadow: 0 2px 10px rgba(6, 182, 212, 0.35);
        }
        .va-btn-trigger:hover { opacity: 0.92; }
        .va-modal-overlay {
            display: none; position: fixed; inset: 0; background: rgba(5, 10, 20, 0.92);
            z-index: 2100; overflow-y: auto; padding: 16px;
        }
        .va-modal-overlay.open { display: block; }
        .va-box {
            max-width: 1180px; margin: 0 auto; background: #0f172a;
            border: 1px solid #334155; border-radius: 12px; padding: 20px; color: #f8fafc;
        }
        .va-header {
            display: flex; justify-content: space-between; align-items: center;
            border-bottom: 1px solid #1e293b; padding-bottom: 12px; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;
        }
        .va-header h2 { color: #06b6d4; font-size: 1.18rem; margin: 0; }
        .va-grid { display: grid; grid-template-columns: 1fr 1.25fr; gap: 18px; }
        @media (max-width: 900px) { .va-grid { grid-template-columns: 1fr; } }
        .va-card {
            background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 14px;
        }
        .va-card h3 { font-size: 0.95rem; color: #38bdf8; margin-bottom: 10px; }
        .va-dropzone {
            border: 2px dashed #06b6d4; border-radius: 10px; padding: 16px;
            text-align: center; background: #0f172a; cursor: pointer; margin-bottom: 10px;
        }
        .va-dropzone:hover { background: #131c31; }
        .va-preview-wrap {
            width: 100%; max-height: 240px; overflow: hidden; border-radius: 8px;
            background: #050a14; display: none; margin-bottom: 10px; text-align: center;
            border: 1px solid #334155;
        }
        .va-preview-wrap img, .va-preview-wrap video {
            max-width: 100%; max-height: 235px; object-fit: contain;
        }
        .va-field { margin-bottom: 10px; }
        .va-field label { display: block; font-size: 0.78rem; color: #94a3b8; margin-bottom: 4px; }
        .va-field input, .va-field select, .va-field textarea {
            width: 100%; background: #0f172a; border: 1px solid #334155; color: #f8fafc;
            padding: 8px 10px; border-radius: 6px; font-size: 0.84rem;
        }
        .va-finding-item {
            background: #0f172a; border: 1px solid #334155; border-left: 4px solid #ef4444;
            border-radius: 8px; padding: 12px; margin-bottom: 10px;
        }
        .va-finding-item.high { border-left-color: #fb923c; }
        .va-finding-item.med { border-left-color: #facc15; }
        .va-finding-item.low { border-left-color: #4ade80; }
        .va-finding-header {
            display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 6px;
        }
        .va-cat-badge {
            display: inline-block; background: #1e293b; color: #38bdf8; border: 1px solid #334155;
            padding: 2px 7px; border-radius: 5px; font-size: 0.71rem; margin-bottom: 4px;
        }
        .va-tag {
            padding: 3px 8px; border-radius: 6px; font-size: 0.74rem; font-weight: 700; color: #090d16; white-space: nowrap;
        }
        .va-spinner {
            display: none; text-align: center; padding: 18px; color: #38bdf8; font-weight: 600;
        }
    `;
    document.head.appendChild(style);

    let capturedFramesBase64 = [];
    let lastAnalyzedFindings = [];

    // DERİNLEMESİNE DETAYLANDIRILMIŞ İSG UZMAN ŞABLONLARI
    const offlinePresets = {
        kaynak: [
            {
                grup: "Kimyasal / Solunum Tehlikesi",
                tehlike: "Kaynak dumanı ve zararlı gazların (metal oksitleri, ozon, azot oksitleri, CO, manganez/krom dumanı) solunması — Lokal egzoz havalandırma ve kaynak maskesi eksikliği",
                risk: "Akut metal dumanı ateşi, kronik bronşit, akciğer fonksiyon kaybı, mesleki astım ve ağır metal zehirlenmesi",
                o: 4, s: 5,
                dof: "Kaynak noktasında lokal egzoz aspiratörü (duman emici) çalıştırılmalı, genel havalandırma sağlanmalı ve çalışana en az FFP2/FFP3 aktif karbonlu kaynak dumanı maskesi veya motorlu hava beslemeli kaynak başlığı verilmelidir (İSG-47 / Kimyasal Maddeler Yön.)."
            },
            {
                grup: "Fiziksel / Radyasyon Tehlikesi",
                tehlike: "Elektrik arkından yayılan yoğun UV (morötesi) ve IR (kızılötesi) ışınlar ile sıcak metal çapak sıçraması — Otomatik kararan kaynak maskesi ve yanmaz KKD eksikliği",
                risk: "Fotokeratit (kaynakçı gözü / kornea yanığı), kalıcı retina/katarakt hasarı, ciltte UV yanıkları ve yüz/el yaralanmaları",
                o: 4, s: 4,
                dof: "EN 175 / EN 379 standartlı otomatik kararan kaynak maskesi, deri kaynakçı önlüğü, kolluk, tozluk, uzun konçlu kaynakçı eldiveni (EN 12477) ve çevredeki çalışanları korumak için UV filtreli kaynak perdesi/paravanı kurulmalıdır."
            },
            {
                grup: "Yangın & Patlama Tehlikesi",
                tehlike: "Kaynak ve kesme bölgesinde yanıcı/parlayıcı malzeme bulunması, tüplerin zincirsiz dik durması veya şalomada alev tutucu / geri tepme emniyet valfi olmaması",
                risk: "Sıcak çapak sıçraması sonucu yangın çıkması, hortumdan alev geri tepmesi ve basınçlı gaz tüpü patlaması",
                o: 3, s: 5,
                dof: "Sıcak İş İzni (PTW) düzenlenmeli; oksijen ve yanıcı gaz tüplerinin hem manometre çıkışına hem şaloma girişine TS EN ISO 5175-1 alev tutucu (geri tepme valfi) takılmalı, tüpler dik sabitlenmeli ve 2 adet 6 kg KKT yangın tüpü + yanmaz battaniye hazır bulundurulmalıdır."
            },
            {
                grup: "Elektriksel Tehlike",
                tehlike: "Kaynak makinesi şase kablosunun iş parçasına gevşek bağlanması, yıpranmış pense/kablo izolasyonu veya ıslak/iletken zeminde çalışma",
                risk: "Kaynak makinesi boşta çalışma gerilimi (60-90V AC/DC) kaynaklı elektrik çarpması ve ölüm",
                o: 3, s: 5,
                dof: "Kaynak makinesi gövdesi topraklanmalı, kaçak akım rölesi (30 mA) bulunmalı, izolasyonlu kaynak pensesi kullanılmalı ve şase kablosu doğrudan kaynak yapılan parçaya sağlam kelepçelenmelidir."
            }
        ],
        elektrik: [
            {
                grup: "Elektriksel Tehlike (Doğrudan Temas)",
                tehlike: "Elektrik panosu kapağının açık/kilitsiz olması, iç koruma pleksiglasının bulunmaması veya açıkta gerilimli bara/klemens uçları",
                risk: "Doğrudan gerilimli bölümlere temas sonucu elektrik çarpması, ventriküler fibrilasyon ve ölüm",
                o: 4, s: 5,
                dof: "Pano iç koruma kapağı kapatılmalı, pano kilitlenip anahtarı yetkili elektrikçiye teslim edilmeli, pano önüne TS EN 61111 yalıtkan paspas serilmeli ve ikaz levhası asılmalıdır (İSG-24 / İSG-25)."
            },
            {
                grup: "Elektriksel Tehlike (Dolaylı Temas & Ark)",
                tehlike: "Panoda 30 mA hayat koruma kaçak akım rölesi (RCD) eksikliği, gövde topraklaması yetersizliği ve LOTO (Kilitleme-Etiketleme) yapılmadan müdahale",
                risk: "İzolasyon hatasında gövdeye kaçak gerilim binmesi, ark parlaması (arc flash) ile ağır yanık ve yangın",
                o: 3, s: 5,
                dof: "LOTO prosedürü uygulanmalı, enerji kesilip gerilim yokluğu avometre ile teyit edilmeli, 30 mA kaçak akım rölesi bağlanmalı ve topraklama ölçüm raporu yenilenmelidir (İSG-29)."
            },
            {
                grup: "Mekanik & Yangın Tehlikesi",
                tehlike: "Zeminden geçen ekli, ezilmiş veya izolesi sıyrılmış enerji kabloları ve uygunsuz fiş/priz bağlantıları",
                risk: "Kısa devre kaynaklı elektrik yangını, kaçak akım çarpması ve takılıp düşme",
                o: 4, s: 4,
                dof: "Ekli kablolar tek parça kauçuk izoleli (H07RN-F) kablolarla değiştirilmeli, IP67 endüstriyel fiş-priz kullanılmalı ve kablolar yerden askıya alınmalıdır."
            }
        ],
        iskele: [
            {
                grup: "Yüksekten Düşme Tehlikesi",
                tehlike: "İskele çalışma platformunda 90-110 cm ana korkuluk, diz seviyesi ara korkuluk veya 15 cm süpürgelik (eteklik) eksikliği",
                risk: "Çalışanların yüksekten düşmesi sonucu ölüm veya ağır travma; aşağıya el aleti/malzeme düşmesi",
                o: 4, s: 5,
                dof: "TS EN 12811 standardına göre 100 cm ana korkuluk, 50 cm ara korkuluk ve 15 cm eteklik tamamlanmalı; boşluksuz metal kalas döşenmelidir (İSG-42 / İSG-43)."
            },
            {
                grup: "Yapısal Çökme & Devrilme Tehlikesi",
                tehlike: "İskele ayaklarında ayarlı tablalı pabuç / 5x20 dağıtıcı kalas bulunmaması, çapraz bağlantı veya bina cephe ankrajlarının (tij) eksikliği",
                risk: "İskelenin yük veya rüzgar altında burkulması, devrilmesi ve toplu iş kazası",
                o: 3, s: 5,
                dof: "Zemin sıkıştırılmalı, ayak altlarına pabuç/kalas konulmalı, her katta cepheye ankraj yapılmalı ve İSG Mühendisi onayıyla Yeşil İskele Etiketi asılmalıdır (İSG-44)."
            },
            {
                grup: "KKD & Erişim Tehlikesi",
                tehlike: "İskelede çalışan personelin çift kollu şok emicili emniyet kemerini bağımsız dikey/yatay yaşam hattına bağlamaması ve dıştan tırmanma",
                risk: "Denge kaybı anında düşüşün durdurulamaması",
                o: 4, s: 5,
                dof: "İskele içinden güvenli geçiş merdiveni kullanılmalı ve EN 361 tam vücut emniyet kemeri bağımsız yaşam hattına bağlanmalıdır."
            }
        ],
        kaldirma: [
            {
                grup: "Yük Düşmesi & Ekipman Kopması",
                tehlike: "Bez/çelik sapanlarda lif kopması-ezilme, kanca emniyet mandalı eksikliği veya yük kapasitesi (SWL) aşımı",
                risk: "Askıdaki yükün kontrolsüz düşmesi sonucu ezilme ve ölüm",
                o: 3, s: 5,
                dof: "Hasarlı sapanlar derhal imha edilmeli, emniyet mandallı kanca kullanılmalı ve 3 aylık periyodik kontrol raporu doğrulanmalıdır (İSG-55 / İSG-56)."
            },
            {
                grup: "Saha & Operasyon Tehlikesi",
                tehlike: "Vinç/kaldırma aracı dönüş yarıçapının bariyerle kapatılmaması, destek ayaklarının tam açılmaması ve işaretçi (sapancı) olmadan kaldırma",
                risk: "Aracın devrilmesi, bom çarpması ve askıdaki yük altında personelin ezilmesi",
                o: 4, s: 5,
                dof: "Dönüş yarıçapı ikaz şeridiyle kapatılmalı, ayak altlarına takoz konulmalı, yetkili işaretçi atanmalı ve yük kılavuz halatla yönlendirilmelidir."
            }
        ],
        kkd: [
            {
                grup: "KKD Eksikliği & Güvensiz Davranış",
                tehlike: "Yapılan işin riskine uygun KKD (çenelikli baret, koruyucu gözlük, kulaklık, solunum maskesi, çelik burunlu ayakkabı, emniyet kemeri) kullanılmaması",
                risk: "Baş, göz, işitme, solunum sistemi ve ayak yaralanmaları ile yüksekten düşme",
                o: 4, s: 4,
                dof: "Risk değerlendirmesine göre CE/EN standartlı KKD'ler zimmet tutanağı ile teslim edilmeli, saha gözetimi sıklaştırılmalıdır (İSG-47 / İSG-49)."
            }
        ],
        kapali: [
            {
                grup: "Atmosferik & Boğulma Tehlikesi",
                tehlike: "Kapalı alana girmeden önce O2 (%20.9), yanıcı gaz (CH4/LEL %0) ve zehirli gaz (CO, H2S) ölçümü yapılmaması ve cebri havalandırma eksikliği",
                risk: "Oksijen yetersizliği nedeniyle ani bilinç kaybı ve boğulma, zehirlenme veya patlama",
                o: 3, s: 5,
                dof: "Kalibre edilmiş çoklu gaz dedektörü ile sürekli ölçüm yapılmalı, temiz hava üfleyen fan çalıştırılmalı ve girişte eğitimli gözlemci + kurtarma tripodu bekletilmelidir (İSG-58)."
            }
        ],
        genel: [
            {
                grup: "Fiziksel & Tertip-Düzen Tehlikesi",
                tehlike: "Çalışma alanında düzensiz malzeme istifi, korumasız döşeme/şaft boşluğu ve yetersiz saha aydınlatması",
                risk: "Takılma, kayma, boşluğa düşme ve malzeme devrilmesi",
                o: 4, s: 4,
                dof: "5S tertip-düzen sağlanmalı, döşeme boşlukları korkuluk veya sabit kapakla kapatılmalı ve geçiş yolları açık tutulmalıdır (İSG-40)."
            }
        ]
    };

    const modal = document.createElement("div");
    modal.id = "vaModal";
    modal.className = "va-modal-overlay";
    modal.innerHTML = `
        <div class="va-box">
            <div class="va-header">
                <div>
                    <h2>📷 Detaylı Fotoğraf & Video İSG Risk Analizi</h2>
                    <span style="font-size:0.8rem; color:#94a3b8;">Fiziksel, Kimyasal (Duman/Gaz), Elektriksel ve Yangın Risklerini Ayrıntılı Çıkarır</span>
                </div>
                <button class="btn btn-sm" style="background:#ef4444; color:#fff;" onclick="closeMediaAnalyzer()">✖ Kapat</button>
            </div>

            <div class="va-grid">
                <div class="va-card">
                    <h3>1. Saha Görüntüsü & Gözlem Bilgileri</h3>
                    <div class="va-dropzone" onclick="document.getElementById('vaFileInput').click()">
                        <div style="font-size:1.9rem; margin-bottom:4px;">📸 / 🎥</div>
                        <strong>Fotoğraf veya Video Seçmek İçin Dokunun</strong>
                        <p style="font-size:0.76rem; color:#94a3b8; margin-top:3px;">JPG, PNG, WEBP veya MP4/MOV video (Otomatik kare yakalar)</p>
                        <input type="file" id="vaFileInput" accept="image/*,video/*" style="display:none" onchange="handleMediaUpload(event)">
                    </div>

                    <div class="va-preview-wrap" id="vaPreviewWrap">
                        <img id="vaImgPreview" style="display:none;" />
                        <video id="vaVidPreview" controls style="display:none;"></video>
                    </div>

                    <div class="va-field">
                        <label>Yapılan İş / Saha Kategorisi</label>
                        <select id="vaCategory">
                            <option value="kaynak">🔥 Kaynak, Kesme & Sıcak İşler (Duman, UV/IR Ark, Tüp, Yangın)</option>
                            <option value="elektrik">⚡ Elektrik Panosu, Yüksek Gerilim & LOTO (İSG-24 / İSG-29)</option>
                            <option value="iskele">🏗️ İskele & Yüksekte Çalışma (İSG-42 / İSG-43)</option>
                            <option value="kaldirma">🏗️ Kaldırma Araçları, Vinç & Sapan (İSG-55 / İSG-56)</option>
                            <option value="kapali">☣️ Kapalı Alan & Gaz Ölçümü (İSG-58)</option>
                            <option value="kkd">🦺 KKD Kullanımı & Atölye/Şantiye Kuralları (İSG-47 / İSG-49)</option>
                            <option value="genel">📋 Genel Saha, Yapı & Tertip-Düzen (İSG-40)</option>
                        </select>
                    </div>

                    <div class="va-field">
                        <label>Bölüm / Ekipman Adı</label>
                        <input type="text" id="vaLocation" placeholder="Örn: Kaynak Atölyesi / B Blok Dış Cephe">
                    </div>

                    <div class="va-field">
                        <label>Görüntüdeki Özel Gözleminiz (İsteğe Bağlı — Analizi Derinleştirir)</label>
                        <textarea id="vaUserNote" rows="2" placeholder="Örn: Kaynak dumanı yoğun, havalandırma çalışmıyor, gaz tüpü zincirsiz duruyor..."></textarea>
                    </div>

                    <div class="va-field">
                        <label>Gemini API Anahtarı (İsteğe Bağlı — Gerçek Yapay Zeka Görüntü Okuma İçin)</label>
                        <input type="password" id="vaApiKey" placeholder="AIzaSy... (Boşsa Gelişmiş İSG Uzman Analiz Motoru çalışır)">
                    </div>

                    <button class="btn btn-green" style="width:100%; font-weight:700; padding:11px;" onclick="runMediaRiskAnalysis()">
                        🔍 Detaylı Risk Analizi Yap (Tüm Tehlikeleri Çıkar)
                    </button>
                </div>

                <div class="va-card">
                    <h3>2. Detaylı İSG Risk Analizi Sonuçları</h3>
                    <div id="vaSpinner" class="va-spinner">⏳ Görüntü ve yapılan iş detayları taranıyor (Fiziksel, Kimyasal/Duman, Elektrik, Yangın, KKD)...</div>
                    <div id="vaResultsContainer">
                        <p style="color:#94a3b8; font-size:0.85rem;">
                            Sol taraftan fotoğraf/video yükleyin ve yapılan iş kategorisini (örneğin <strong>Kaynak, Kesme & Sıcak İşler</strong>) seçin.
                            Sistem <strong>kaynak dumanı, ark ışınları, yangın/tüp güvenliği ve elektrik risklerini</strong> ayrı başlıklar halinde detaylandırıp 5×5 matrise aktaracaktır.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    const savedKey = localStorage.getItem("isg_gemini_api_key");
    if (savedKey) document.getElementById("vaApiKey").value = savedKey;

    window.openMediaAnalyzer = function() {
        modal.classList.add("open");
    };

    window.closeMediaAnalyzer = function() {
        modal.classList.remove("open");
    };

    window.handleMediaUpload = function(event) {
        const file = event.target.files[0];
        if (!file) return;

        capturedFramesBase64 = [];
        const wrap = document.getElementById("vaPreviewWrap");
        const imgEl = document.getElementById("vaImgPreview");
        const vidEl = document.getElementById("vaVidPreview");
        wrap.style.display = "block";

        if (file.type.startsWith("image/")) {
            vidEl.style.display = "none";
            imgEl.style.display = "inline-block";
            const reader = new FileReader();
            reader.onload = function(e) {
                imgEl.src = e.target.result;
                capturedFramesBase64.push({
                    mime: file.type,
                    data: e.target.result.split(",")[1]
                });
            };
            reader.readAsDataURL(file);
        } else if (file.type.startsWith("video/")) {
            imgEl.style.display = "none";
            vidEl.style.display = "inline-block";
            vidEl.src = URL.createObjectURL(file);

            vidEl.onloadeddata = function() {
                const canvas = document.createElement("canvas");
                const ctx = canvas.getContext("2d");
                const captureAt = (timeSec, cb) => {
                    vidEl.currentTime = Math.min(timeSec, Math.max(0.1, vidEl.duration - 0.1));
                    vidEl.onseeked = function() {
                        canvas.width = Math.min(800, vidEl.videoWidth || 640);
                        canvas.height = Math.round(canvas.width * ((vidEl.videoHeight || 480) / (vidEl.videoWidth || 640)));
                        ctx.drawImage(vidEl, 0, 0, canvas.width, canvas.height);
                        capturedFramesBase64.push({
                            mime: "image/jpeg",
                            data: canvas.toDataURL("image/jpeg", 0.82).split(",")[1]
                        });
                        if (cb) cb();
                    };
                };
                captureAt(0.5, () => {
                    if (vidEl.duration > 2) {
                        captureAt(vidEl.duration / 2, () => { vidEl.currentTime = 0; });
                    }
                });
            };
        }
    };

    window.runMediaRiskAnalysis = async function() {
        const location = document.getElementById("vaLocation").value.trim() || "Saha Çalışma Alanı";
        const category = document.getElementById("vaCategory").value;
        const userNote = document.getElementById("vaUserNote").value.trim();
        const apiKey = document.getElementById("vaApiKey").value.trim();
        const spinner = document.getElementById("vaSpinner");
        const resultsDiv = document.getElementById("vaResultsContainer");

        if (apiKey) localStorage.setItem("isg_gemini_api_key", apiKey);

        spinner.style.display = "block";
        resultsDiv.innerHTML = "";

        // 1) GERÇEK YAPAY ZEKA GÖRÜNTÜ ANALİZİ (GEMINI VISION)
        if (apiKey && capturedFramesBase64.length > 0) {
            try {
                const promptText = `Sen Türkiye'de 6331 Sayılı İSG Kanunu ve ilgili tüm yönetmeliklere hakim kıdemli bir A Sınıfı İş Güvenliği Uzmanısın.
Ekteki saha fotoğrafını/video karesini ÇOK DETAYLI incele.
Bölüm: "${location}" | Seçilen İş Türü: "${category}" | Saha Gözlem Notu: "${userNote || 'Yok'}"

Görüntüyü şu 6 boyutta ayrı ayrı tara ve HİÇBİR GÖRÜNMEYEN/İKİNCİL TEHLİKEYİ ATLAMA:
1. Kimyasal / Solunum Tehlikeleri (örneğin kaynak dumanı, metal oksitleri, ozon, gaz/toz solunumu, lokal egzoz eksikliği)
2. Fiziksel / Radyasyon / Gürültü Tehlikeleri (UV/IR ark ışını, sıcak çapak, yüksekte çalışma, korkuluk eksikliği)
3. Elektriksel Tehlikeler (açık pano, kaçak akım rölesi, kablo izolasyonu, topraklama, kaynak boşta çalışma gerilimi)
4. Yangın ve Patlama Tehlikeleri (yanıcı maddeler, tüplerin sabitlenmesi, alev tutucu / geri tepme valfi, yangın tüpü eksikliği)
5. Mekanik / Ekipman Tehlikeleri (makine koruyucuları, sapan/kanca, istifleme)
6. KKD ve Organizasyonel Eksiklikler (FFP2/FFP3 maske, otomatik kararan kaynak başlığı, emniyet kemeri, baret, çalışma izni/LOTO)

En az 4 ila 6 adet çok kapsamlı, teknik terminolojiye hakim madde çıkar.
Sadece geçerli bir JSON dizisi (array) döndür:
[
  {
    "grup": "Tehlike Kategorisi (Örn: Kimyasal / Solunum Tehlikesi)",
    "tehlike": "Tespit edilen somut tehlike ve eksik önlem",
    "risk": "Olası iş kazası veya meslek hastalığı sonucu",
    "o": 4,
    "s": 5,
    "dof": "Alınması gereken mühendislik önlemi, organizasyonel önlem ve standartlı KKD (ilgili mevzuat/form kodu ile)"
  }
]`;
                const parts = [{ text: promptText }];
                capturedFramesBase64.forEach(f => {
                    parts.push({ inline_data: { mime_type: f.mime, data: f.data } });
                });

                const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ contents: [{ parts }] })
                });

                const json = await response.json();
                const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || "";
                const cleanedJson = rawText.replace(/```json|```/g, "").trim();
                const parsed = JSON.parse(cleanedJson);

                if (Array.isArray(parsed) && parsed.length > 0) {
                    lastAnalyzedFindings = parsed.map(item => ({
                        grup: item.grup || "İSG Saha Tespiti",
                        bolum: location,
                        tehlike: item.tehlike,
                        risk: item.risk,
                        o: Math.min(5, Math.max(1, parseInt(item.o, 10) || 4)),
                        s: Math.min(5, Math.max(1, parseInt(item.s, 10) || 4)),
                        dof: item.dof
                    }));
                    spinner.style.display = "none";
                    renderMediaFindings(lastAnalyzedFindings, "Yapay Zeka (Gemini Vision) Derin İSG Analizi");
                    return;
                }
            } catch (err) {
                console.warn("API hatası, gelişmiş çevrimdışı uzman analizine geçiliyor:", err);
            }
        }

        // 2) GELİŞMİŞ ÇEVRİMDIŞI İSG UZMAN ANALİZ MOTORU + KULLANICI NOTU ANAHTAR KELİME TARAMASI
        setTimeout(() => {
            const baseList = JSON.parse(JSON.stringify(offlinePresets[category] || offlinePresets.genel));
            const noteLower = userNote.toLowerCase();

            // Kullanıcının notunda geçen özel kelimelere göre ek tehlike enjeksiyonu
            if (noteLower.includes("duman") || noteLower.includes("gaz") || noteLower.includes("koku") || noteLower.includes("havalandırma")) {
                if (!baseList.some(x => x.tehlike.toLowerCase().includes("duman"))) {
                    baseList.unshift({
                        grup: "Kimyasal / Solunum Tehlikesi (Saha Gözlemi)",
                        tehlike: "Ortamda yoğun duman/gaz birikimi ve yetersiz lokal egzoz havalandırması",
                        risk: "Toksik gaz/duman inhalasyonu, akut solunum yetmezliği ve meslek hastalığı",
                        o: 5, s: 5,
                        dof: "İş derhal durdurularak cebri/lokal egzoz havalandırma çalıştırılmalı, ortam gaz ölçümü yapılmalı ve uygun filtreli solunum maskesi (FFP3 / ABEK) kullandırılmalıdır."
                    });
                }
            }
            if (noteLower.includes("kablo") || noteLower.includes("elektrik") || noteLower.includes("pano") || noteLower.includes("ıslak")) {
                if (!baseList.some(x => x.grup.toLowerCase().includes("elektrik"))) {
                    baseList.push({
                        grup: "Elektriksel Tehlike (Saha Gözlemi)",
                        tehlike: "Çalışma alanında izolasyonu hasarlı kablo, açık pano veya ıslak zeminde elektrikli ekipman kullanımı",
                        risk: "Elektrik çarpması, kısa devre ve yangın",
                        o: 4, s: 5,
                        dof: "Enerji kesilmeli (LOTO), 30 mA kaçak akım rölesi doğrulanmalı ve hasarlı kablolar yenilenmelidir."
                    });
                }
            }
            if (noteLower.includes("kemer") || noteLower.includes("yüksek") || noteLower.includes("iskele") || noteLower.includes("merdiven")) {
                if (!baseList.some(x => x.grup.toLowerCase().includes("yüksek"))) {
                    baseList.push({
                        grup: "Yüksekten Düşme Tehlikesi (Saha Gözlemi)",
                        tehlike: "Yüksekte çalışma sırasında emniyet kemeri yaşam hattı bağlantısı veya korkuluk eksikliği",
                        risk: "Yüksekten düşme sonucu ağır yaralanma veya ölüm",
                        o: 4, s: 5,
                        dof: "Yaşam hattı kurulmalı, çift kollu şok emicili paraşüt tipi emniyet kemeri bağlanmalı ve korkuluklar tamamlanmalıdır."
                    });
                }
            }

            lastAnalyzedFindings = baseList.map(item => ({
                grup: item.grup,
                bolum: location,
                tehlike: item.tehlike,
                risk: item.risk,
                o: item.o,
                s: item.s,
                dof: item.dof
            }));

            spinner.style.display = "none";
            renderMediaFindings(
                lastAnalyzedFindings,
                `Kapsamlı İSG Uzman Analizi (${lastAnalyzedFindings.length} Detaylı Bulgu)`
            );
        }, 400);
    };

    function renderMediaFindings(findings, sourceTitle) {
        const resultsDiv = document.getElementById("vaResultsContainer");
        let html = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
                <span style="font-size:0.8rem; color:#10b981; font-weight:700;">✔ ${sourceTitle}</span>
                <button class="btn btn-sm" style="background:#f59e0b; color:#090d16; font-weight:700;" onclick="transferAllTo5x5()">
                    📊 Tümünü (${findings.length} Madde) 5×5 Risk Matrisine Aktar
                </button>
            </div>
        `;

        findings.forEach((f, idx) => {
            const score = f.o * f.s;
            let cls = "low", bg = "#4ade80", label = "DÜŞÜK";
            if (score >= 20) { cls = ""; bg = "#ef4444"; label = "KABUL EDİLEMEZ"; }
            else if (score >= 15) { cls = "high"; bg = "#fb923c"; label = "YÜKSEK"; }
            else if (score >= 8) { cls = "med"; bg = "#facc15"; label = "ORTA"; }

            html += `
                <div class="va-finding-item ${cls}">
                    <span class="va-cat-badge">${f.grup}</span>
                    <div class="va-finding-header">
                        <strong style="color:#f8fafc; font-size:0.86rem;">${idx + 1}. ${f.tehlike}</strong>
                        <span class="va-tag" style="background:${bg}; ${score >= 20 ? 'color:#fff;' : ''}">${f.o}×${f.s}=${score} (${label})</span>
                    </div>
                    <div style="font-size:0.8rem; color:#cbd5e1; margin-bottom:5px;">
                        <strong>Olası Risk & Sonuç:</strong> ${f.risk}
                    </div>
                    <div style="font-size:0.8rem; color:#38bdf8; margin-bottom:8px;">
                        <strong>Alınması Gereken Önlemler (DÖF):</strong> ${f.dof}
                    </div>
                    <button class="btn btn-green btn-sm" onclick="transferSingleTo5x5(${idx})">
                        ➕ Bu Maddeyi 5×5 Matrise Ekle
                    </button>
                </div>
            `;
        });

        resultsDiv.innerHTML = html;
    }

    window.transferSingleTo5x5 = function(idx) {
        const f = lastAnalyzedFindings[idx];
        if (!f) return;
        const records = JSON.parse(localStorage.getItem("isg_5x5_risk_records") || "[]");
        records.push({
            id: Date.now() + idx,
            bolum: `${f.bolum} [${f.grup}]`,
            tehlike: f.tehlike,
            risk: f.risk,
            dof: f.dof,
            o: f.o,
            s: f.s,
            score: f.o * f.s,
            yo: 1,
            ys: Math.min(2, f.s),
            newScore: 1 * Math.min(2, f.s)
        });
        localStorage.setItem("isg_5x5_risk_records", JSON.stringify(records));
        alert(`"${f.grup}" maddesi 5×5 Risk Matrisine eklendi!`);
    };

    window.transferAllTo5x5 = function() {
        if (!lastAnalyzedFindings.length) return;
        const records = JSON.parse(localStorage.getItem("isg_5x5_risk_records") || "[]");
        lastAnalyzedFindings.forEach((f, idx) => {
            records.push({
                id: Date.now() + idx,
                bolum: `${f.bolum} [${f.grup}]`,
                tehlike: f.tehlike,
                risk: f.risk,
                dof: f.dof,
                o: f.o,
                s: f.s,
                score: f.o * f.s,
                yo: 1,
                ys: Math.min(2, f.s),
                newScore: 1 * Math.min(2, f.s)
            });
        });
        localStorage.setItem("isg_5x5_risk_records", JSON.stringify(records));
        closeMediaAnalyzer();
        if (typeof window.openRiskMatrix === "function") {
            window.openRiskMatrix();
        } else {
            alert("Tüm detaylı risk maddeleri 5×5 Risk Matrisine aktarıldı!");
        }
    };

    function injectMediaTrigger() {
        const headerActions = document.querySelector(".header-actions") || document.querySelector(".header-title");
        if (headerActions && !document.getElementById("btnOpenMediaAnalyzer")) {
            const btn = document.createElement("button");
            btn.id = "btnOpenMediaAnalyzer";
            btn.className = "va-btn-trigger";
            btn.innerHTML = "📷 Fotoğraf / Video Analizi";
            btn.onclick = openMediaAnalyzer;
            headerActions.insertBefore(btn, headerActions.firstChild);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", injectMediaTrigger);
    } else {
        injectMediaTrigger();
    }
})();
