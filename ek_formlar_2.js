// ============================================================
// UYGULAMA İÇİ İNTERAKTİF 5x5 L-TİPİ RİSK MATRİSİ MODÜLÜ
// ============================================================
(function initRiskMatrixModule() {
    const oldModal = document.getElementById("rmModal");
    if (oldModal) oldModal.remove();

    const style = document.createElement("style");
    style.textContent = `
        .rm-btn-trigger {
            background: linear-gradient(135deg, #ef4444, #f59e0b);
            color: #fff; border: none; padding: 9px 14px; border-radius: 8px;
            font-weight: 700; font-size: 0.85rem; cursor: pointer;
            display: inline-flex; align-items: center; gap: 6px;
            box-shadow: 0 2px 10px rgba(239, 68, 68, 0.3);
        }
        .rm-btn-trigger:hover { opacity: 0.92; }
        .rm-modal-overlay {
            display: none; position: fixed; inset: 0; background: rgba(5, 10, 20, 0.88);
            z-index: 2000; overflow-y: auto; padding: 18px;
        }
        .rm-modal-overlay.open { display: block; }
        .rm-box {
            max-width: 1180px; margin: 0 auto; background: #0f172a;
            border: 1px solid #334155; border-radius: 12px; padding: 20px; color: #f8fafc;
        }
        .rm-header {
            display: flex; justify-content: space-between; align-items: center;
            border-bottom: 1px solid #1e293b; padding-bottom: 12px; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;
        }
        .rm-header h2 { color: #38bdf8; font-size: 1.2rem; margin: 0; }
        .rm-grid-top {
            display: grid; grid-template-columns: 1.15fr 1fr; gap: 18px; margin-bottom: 18px;
        }
        @media (max-width: 900px) { .rm-grid-top { grid-template-columns: 1fr; } }
        .rm-card {
            background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 14px;
        }
        .rm-card h3 { font-size: 0.95rem; color: #cbd5e1; margin-bottom: 10px; }
        .rm-matrix-table { width: 100%; border-collapse: collapse; text-align: center; font-size: 0.78rem; }
        .rm-matrix-table th, .rm-matrix-table td {
            border: 1px solid #334155; padding: 7px 4px; font-weight: 700;
        }
        .rm-matrix-table th { background: #0f172a; color: #94a3b8; }
        .rm-cell { cursor: pointer; transition: transform 0.12s; color: #090d16; }
        .rm-cell:hover { transform: scale(1.06); outline: 2px solid #fff; z-index: 2; }
        .rm-cell.selected { outline: 3px solid #38bdf8; box-shadow: 0 0 10px #38bdf8; }
        .lvl-1 { background: #4ade80; }
        .lvl-2 { background: #a3e635; }
        .lvl-3 { background: #facc15; }
        .lvl-4 { background: #fb923c; }
        .lvl-5 { background: #ef4444; color: #fff !important; }
        .rm-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .rm-form-grid .full { grid-column: 1 / -1; }
        .rm-field label { display: block; font-size: 0.76rem; color: #94a3b8; margin-bottom: 4px; }
        .rm-field input, .rm-field select, .rm-field textarea {
            width: 100%; background: #0f172a; border: 1px solid #334155; color: #f8fafc;
            padding: 8px 10px; border-radius: 6px; font-size: 0.84rem;
        }
        .rm-score-banner {
            padding: 10px; border-radius: 8px; text-align: center; font-weight: 700;
            margin-top: 10px; font-size: 0.9rem;
        }
        .rm-list-table { width: 100%; border-collapse: collapse; font-size: 0.8rem; margin-top: 10px; }
        .rm-list-table th, .rm-list-table td {
            border: 1px solid #334155; padding: 8px; text-align: left; vertical-align: top;
        }
        .rm-list-table th { background: #0f172a; color: #38bdf8; }
        .rm-badge {
            display: inline-block; padding: 3px 8px; border-radius: 6px; font-weight: 700; font-size: 0.75rem; color: #090d16;
        }
    `;
    document.head.appendChild(style);

    function getRiskInfo(score) {
        if (score >= 20) return { label: "KABUL EDİLEMEZ RİSK (Derhal İş Durdurulmalı)", cls: "lvl-5" };
        if (score >= 15) return { label: "YÜKSEK RİSK (Acil Önlem Gerekli)", cls: "lvl-4" };
        if (score >= 8)  return { label: "ORTA RİSK (Planlı DÖF Gerekli)", cls: "lvl-3" };
        if (score >= 4)  return { label: "DÜŞÜK RİSK (Kontrol Altında Tutulmalı)", cls: "lvl-2" };
        return { label: "KABUL EDİLEBİLİR RİSK (Mevcut Önlemler Yeterli)", cls: "lvl-1" };
    }

    let riskRecords = JSON.parse(localStorage.getItem("isg_5x5_risk_records") || "[]");

    const modal = document.createElement("div");
    modal.id = "rmModal";
    modal.className = "rm-modal-overlay";
    modal.innerHTML = `
        <div class="rm-box">
            <div class="rm-header">
                <div>
                    <h2>📊 5×5 L-Tipi Risk Değerlendirme Matrisi (R = Olasılık × Şiddet)</h2>
                    <span style="font-size:0.8rem; color:#94a3b8;">6331 Sayılı İSG Kanunu & Risk Değerlendirmesi Yönetmeliği Uyumlu</span>
                </div>
                <div class="no-print" style="display:flex; gap:8px;">
                    <button class="btn btn-green btn-sm" onclick="window.print()">🖨️ Yazdır / PDF</button>
                    <button class="btn btn-sm" style="background:#ef4444; color:#fff;" onclick="closeRiskMatrix()">✖ Kapat</button>
                </div>
            </div>

            <div class="rm-grid-top no-print">
                <div class="rm-card">
                    <h3>1. İnteraktif 5×5 L-Tipi Matris (Hücreye Tıklayarak Seçin)</h3>
                    <table class="rm-matrix-table" id="rmInteractiveGrid">
                        <thead>
                            <tr>
                                <th rowspan="2">OLASILIK (O)</th>
                                <th colspan="5">ŞİDDET (Ş)</th>
                            </tr>
                            <tr>
                                <th>1<br><small>Çok Hafif</small></th>
                                <th>2<br><small>Hafif</small></th>
                                <th>3<br><small>Orta</small></th>
                                <th>4<br><small>Ciddi</small></th>
                                <th>5<br><small>Çok Ciddi</small></th>
                            </tr>
                        </thead>
                        <tbody>
                            ${[5, 4, 3, 2, 1].map(o => {
                                const oNames = { 5: "5 - Çok Yüksek", 4: "4 - Yüksek", 3: "3 - Orta", 2: "2 - Düşük", 1: "1 - Çok Düşük" };
                                return `<tr>
                                    <th>${oNames[o]}</th>
                                    ${[1, 2, 3, 4, 5].map(s => {
                                        const sc = o * s;
                                        const info = getRiskInfo(sc);
                                        return `<td class="rm-cell ${info.cls}" data-o="${o}" data-s="${s}" onclick="selectMatrixCell(${o}, ${s})">${sc}</td>`;
                                    }).join("")}
                                </tr>`;
                            }).join("")}
                        </tbody>
                    </table>
                    <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:10px; font-size:0.73rem;">
                        <span class="rm-badge lvl-1">1-3: Kabul Edilebilir</span>
                        <span class="rm-badge lvl-2">4-6: Düşük</span>
                        <span class="rm-badge lvl-3">8-12: Orta</span>
                        <span class="rm-badge lvl-4">15-16: Yüksek</span>
                        <span class="rm-badge lvl-5">20-25: Kabul Edilemez</span>
                    </div>
                </div>

                <div class="rm-card">
                    <h3>2. Yeni Tehlike & Risk Kaydı Ekle</h3>
                    <div class="rm-form-grid">
                        <div class="rm-field">
                            <label>Bölüm / Ekipman / Faaliyet</label>
                            <input type="text" id="rmBolum" placeholder="Örn: Trafo Merkezi / Yüksekte Çalışma">
                        </div>
                        <div class="rm-field">
                            <label>Tehlike Kaynağı</label>
                            <input type="text" id="rmTehlike" placeholder="Örn: Açıkta bulunan gerilimli bara">
                        </div>
                        <div class="rm-field full">
                            <label>Risk ve Olası Etki</label>
                            <input type="text" id="rmRisk" placeholder="Örn: Elektrik çarpması, ark parlaması, ölüm/ağır yanık">
                        </div>
                        <div class="rm-field">
                            <label>Olasılık (1 - 5)</label>
                            <select id="rmOlasilik" onchange="updateMatrixPreview()">
                                <option value="1">1 - Çok Düşük (Yılda 1 veya daha az)</option>
                                <option value="2">2 - Düşük (3 ayda 1)</option>
                                <option value="3" selected>3 - Orta (Ayda 1)</option>
                                <option value="4">4 - Yüksek (Haftada 1)</option>
                                <option value="5">5 - Çok Yüksek (Hemen hemen her gün)</option>
                            </select>
                        </div>
                        <div class="rm-field">
                            <label>Şiddet (1 - 5)</label>
                            <select id="rmSiddet" onchange="updateMatrixPreview()">
                                <option value="1">1 - Çok Hafif (İş saati kaybı yok)</option>
                                <option value="2">2 - Hafif (İlk yardım gerektiren)</option>
                                <option value="3" selected>3 - Orta (Hafif yaralanma / tedavi)</option>
                                <option value="4">4 - Ciddi (Ağır yaralanma / meslek hastalığı)</option>
                                <option value="5">5 - Çok Ciddi (Ölüm / Sürekli iş göremezlik)</option>
                            </select>
                        </div>
                        <div class="rm-field full">
                            <label>Planlanan Düzeltici / Önleyici Faaliyet (DÖF) & Sorumlu</label>
                            <input type="text" id="rmDof" placeholder="Örn: LOTO uygulanması, izolasyon halısı ve ark koruyucu KKD temini - Bakım Şefi">
                        </div>
                        <div class="rm-field">
                            <label>DÖF Sonrası Yeni Olasılık</label>
                            <select id="rmYeniO">
                                <option value="1" selected>1 - Çok Düşük</option>
                                <option value="2">2 - Düşük</option>
                                <option value="3">3 - Orta</option>
                                <option value="4">4 - Yüksek</option>
                                <option value="5">5 - Çok Yüksek</option>
                            </select>
                        </div>
                        <div class="rm-field">
                            <label>DÖF Sonrası Yeni Şiddet</label>
                            <select id="rmYeniS">
                                <option value="1">1 - Çok Hafif</option>
                                <option value="2" selected>2 - Hafif</option>
                                <option value="3">3 - Orta</option>
                                <option value="4">4 - Ciddi</option>
                                <option value="5">5 - Çok Ciddi</option>
                            </select>
                        </div>
                    </div>
                    <div id="rmPreviewBanner" class="rm-score-banner lvl-3">
                        İlk Risk Skoru: 3 × 3 = 9 (ORTA RİSK)
                    </div>
                    <button class="btn btn-green" style="width:100%; margin-top:10px; font-weight:700;" onclick="addRiskRecord()">
                        ➕ Risk Değerlendirme Tablosuna Ekle
                    </button>
                </div>
            </div>

            <div class="rm-card">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <h3>3. Saha Risk Değerlendirme Kayıt Listesi (<span id="rmCount">0</span> Madde)</h3>
                    <button class="btn btn-sm no-print" style="background:#475569; color:#fff;" onclick="clearAllRisks()">🗑️ Tümünü Temizle</button>
                </div>
                <div style="overflow-x:auto;">
                    <table class="rm-list-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Bölüm / Faaliyet</th>
                                <th>Tehlike</th>
                                <th>Risk & Etki</th>
                                <th>İlk Risk (O×Ş=R)</th>
                                <th>DÖF & Sorumlu</th>
                                <th>Son Risk (O×Ş=R)</th>
                                <th class="no-print">İşlem</th>
                            </tr>
                        </thead>
                        <tbody id="rmRecordsBody"></tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    window.openRiskMatrix = function() {
        riskRecords = JSON.parse(localStorage.getItem("isg_5x5_risk_records") || "[]");
        modal.classList.add("open");
        updateMatrixPreview();
        renderRiskRecords();
    };

    window.closeRiskMatrix = function() {
        modal.classList.remove("open");
    };

    window.selectMatrixCell = function(o, s) {
        document.getElementById("rmOlasilik").value = o;
        document.getElementById("rmSiddet").value = s;
        updateMatrixPreview();
    };

    window.updateMatrixPreview = function() {
        const o = parseInt(document.getElementById("rmOlasilik").value, 10);
        const s = parseInt(document.getElementById("rmSiddet").value, 10);
        const score = o * s;
        const info = getRiskInfo(score);

        document.querySelectorAll(".rm-cell").forEach(c => c.classList.remove("selected"));
        const activeCell = document.querySelector(`.rm-cell[data-o="${o}"][data-s="${s}"]`);
        if (activeCell) activeCell.classList.add("selected");

        const banner = document.getElementById("rmPreviewBanner");
        banner.className = `rm-score-banner ${info.cls}`;
        banner.textContent = `İlk Risk Skoru: ${o} × ${s} = ${score} — ${info.label}`;
    };

    window.addRiskRecord = function() {
        const bolum = document.getElementById("rmBolum").value.trim();
        const tehlike = document.getElementById("rmTehlike").value.trim();
        const risk = document.getElementById("rmRisk").value.trim();
        const dof = document.getElementById("rmDof").value.trim();
        if (!bolum || !tehlike || !risk) {
            alert("Lütfen en az Bölüm, Tehlike ve Risk alanlarını doldurun.");
            return;
        }
        const o = parseInt(document.getElementById("rmOlasilik").value, 10);
        const s = parseInt(document.getElementById("rmSiddet").value, 10);
        const yo = parseInt(document.getElementById("rmYeniO").value, 10);
        const ys = parseInt(document.getElementById("rmYeniS").value, 10);

        riskRecords.push({
            id: Date.now(),
            bolum, tehlike, risk, dof,
            o, s, score: o * s,
            yo, ys, newScore: yo * ys
        });
        localStorage.setItem("isg_5x5_risk_records", JSON.stringify(riskRecords));

        document.getElementById("rmBolum").value = "";
        document.getElementById("rmTehlike").value = "";
        document.getElementById("rmRisk").value = "";
        document.getElementById("rmDof").value = "";
        renderRiskRecords();
    };

    window.deleteRiskRecord = function(id) {
        riskRecords = riskRecords.filter(r => r.id !== id);
        localStorage.setItem("isg_5x5_risk_records", JSON.stringify(riskRecords));
        renderRiskRecords();
    };

    window.clearAllRisks = function() {
        if (confirm("Tüm 5x5 risk değerlendirme kayıtları silinsin mi?")) {
            riskRecords = [];
            localStorage.setItem("isg_5x5_risk_records", JSON.stringify(riskRecords));
            renderRiskRecords();
        }
    };

    window.renderRiskRecords = function() {
        const tbody = document.getElementById("rmRecordsBody");
        document.getElementById("rmCount").textContent = riskRecords.length;
        if (riskRecords.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:#94a3b8;">Henüz risk kaydı eklenmedi. Yukarıdaki formdan yeni tehlike/risk ekleyebilirsiniz.</td></tr>`;
            return;
        }
        tbody.innerHTML = riskRecords.map((r, i) => {
            const inf1 = getRiskInfo(r.score);
            const inf2 = getRiskInfo(r.newScore);
            return `
                <tr>
                    <td><strong>${i + 1}</strong></td>
                    <td>${r.bolum}</td>
                    <td>${r.tehlike}</td>
                    <td>${r.risk}</td>
                    <td><span class="rm-badge ${inf1.cls}">${r.o}×${r.s} = ${r.score}</span><br><small>${inf1.label.split("(")[0]}</small></td>
                    <td>${r.dof || "-"}</td>
                    <td><span class="rm-badge ${inf2.cls}">${r.yo}×${r.ys} = ${r.newScore}</span><br><small>${inf2.label.split("(")[0]}</small></td>
                    <td class="no-print"><button class="btn btn-sm" style="background:#ef4444; color:#fff;" onclick="deleteRiskRecord(${r.id})">Sil</button></td>
                </tr>
            `;
        }).join("");
    };

    function injectTriggerButton() {
        const headerActions = document.querySelector(".header-actions") || document.querySelector(".header-title");
        if (headerActions && !document.getElementById("btnOpen5x5")) {
            const btn = document.createElement("button");
            btn.id = "btnOpen5x5";
            btn.className = "rm-btn-trigger";
            btn.innerHTML = "📊 5×5 Risk Matrisi";
            btn.onclick = openRiskMatrix;
            headerActions.insertBefore(btn, headerActions.firstChild);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", injectTriggerButton);
    } else {
        injectTriggerButton();
    }
})();

// ============================================================
// PDF / YAZDIRMA ÇIKTISI TEK SAYFA - BEYAZ KAĞIT & RENKLİ BAŞLIK
// ============================================================
(function fixPrintContrast() {
    const printFixStyle = document.createElement("style");
    printFixStyle.textContent = `
        @media print {
            @page {
                size: A4 portrait;
                margin: 8mm;
            }
            * {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
                color-adjust: exact !important;
            }
            html, body {
                background: #ffffff !important;
                color: #000000 !important;
                width: 100% !important;
                height: auto !important;
                overflow: visible !important;
            }
            body > *:not(.modal.open):not(#rmModal.open):not(#vaModal.open) {
                display: none !important;
            }
            .modal.open, #rmModal.open, #vaModal.open {
                position: static !important;
                display: block !important;
                width: 100% !important;
                padding: 0 !important;
                margin: 0 !important;
                background: #ffffff !important;
                overflow: visible !important;
            }
            .modal-content, .rm-box, .rm-card, .doc-sheet, .container, .main-content {
                width: 100% !important;
                max-width: 100% !important;
                padding: 6px !important;
                margin: 0 !important;
                background: #ffffff !important;
                color: #000000 !important;
                border: none !important;
                box-shadow: none !important;
            }
            h1, h2, h3, h4, p, span, label, strong, small, div, li {
                color: #000000 !important;
            }
            input, textarea, select {
                background: #ffffff !important;
                color: #000000 !important;
                border: 1px solid #333333 !important;
            }
            table {
                width: 100% !important;
                border-collapse: collapse !important;
                font-size: 9pt !important;
            }
            tr {
                page-break-inside: avoid !important;
                break-inside: avoid !important;
            }
            table th {
                background-color: #1e3a8a !important;
                color: #ffffff !important;
                padding: 5px 6px !important;
                border: 1px solid #000000 !important;
            }
            table td {
                background-color: #ffffff !important;
                color: #000000 !important;
                padding: 4px 6px !important;
                border: 1px solid #000000 !important;
            }
            td label, .chk-group label {
                display: inline-flex !important;
                align-items: center !important;
                gap: 3px !important;
                margin-right: 6px !important;
                white-space: nowrap !important;
                font-size: 8.5pt !important;
                color: #000000 !important;
            }
            input[type="checkbox"], input[type="radio"] {
                width: 12px !important;
                height: 12px !important;
                margin: 0 !important;
            }
            .sign-grid, .signature-row {
                display: flex !important;
                justify-content: space-between !important;
                gap: 12px !important;
                margin-top: 8px !important;
                page-break-inside: avoid !important;
            }
            .rm-badge.lvl-1 { background: #86efac !important; color: #000000 !important; }
            .rm-badge.lvl-2 { background: #bef264 !important; color: #000000 !important; }
            .rm-badge.lvl-3 { background: #fde047 !important; color: #000000 !important; }
            .rm-badge.lvl-4 { background: #fdba74 !important; color: #000000 !important; }
            .rm-badge.lvl-5 { background: #fca5a5 !important; color: #000000 !important; }
        }
    `;
    document.head.appendChild(printFixStyle);
})();
