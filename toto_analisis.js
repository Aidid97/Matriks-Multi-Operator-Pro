class EnjinDwiCartaToto {
    constructor() {
        // Pemetaan rasmi Bayangan / Cermin (+5 mod 10)
        this.MIRROR_MAP = {
            0: 5, 1: 6, 2: 7, 3: 8, 4: 9,
            5: 0, 6: 1, 7: 2, 8: 3, 9: 4
        };

        this.PASARAN = [
            { nama: "Legi", neptu: 5 },
            { nama: "Pahing", neptu: 9 },
            { nama: "Pon", neptu: 7 },
            { nama: "Wage", neptu: 4 },
            { nama: "Kliwon", neptu: 8 }
        ];

        this.HARI_JAWA = [
            { nama: "Ahad", neptu: 5 },
            { nama: "Isnin", neptu: 4 },
            { nama: "Selasa", neptu: 3 },
            { nama: "Rabu", neptu: 7 },
            { nama: "Khamis", neptu: 8 },
            { nama: "Jumaat", neptu: 6 },
            { nama: "Sabtu", neptu: 9 }
        ];

        this.BATANG_BAZI = [
            { nama: "Jia", elemen: "Kayu", digit: [3, 8] },
            { nama: "Yi", elemen: "Kayu", digit: [3, 8] },
            { nama: "Bing", elemen: "Api", digit: [2, 7] },
            { nama: "Ding", elemen: "Api", digit: [2, 7] },
            { nama: "Wu", elemen: "Tanah", digit: [5, 0] },
            { nama: "Ji", elemen: "Tanah", digit: [5, 0] },
            { nama: "Geng", elemen: "Logam", digit: [4, 9] },
            { nama: "Xin", elemen: "Logam", digit: [4, 9] },
            { nama: "Ren", elemen: "Air", digit: [1, 6] },
            { nama: "Gui", elemen: "Air", digit: [1, 6] }
        ];
    }

    // Helper pemetaan Mirror Map (+5)
    bayanganDigit(val) {
        const d = ((Number(val) % 10) + 10) % 10;
        return this.MIRROR_MAP[d];
    }

    // 1. Sokong dd/mm/yyyy, dd/mm/yy, dd/month/year (BM/EN), dan yyyy-mm-dd
    parseTarikh(tarikhInput) {
        if (tarikhInput instanceof Date && !isNaN(tarikhInput.getTime())) {
            return new Date(tarikhInput.getFullYear(), tarikhInput.getMonth(), tarikhInput.getDate(), 12, 0, 0);
        }

        if (tarikhInput) {
            const cleanStr = tarikhInput.toString().trim();
            const parts = cleanStr.split(/[-/\s]+/);

            if (parts.length === 3) {
                const petaBulan = {
                    jan: 0, januari: 0, january: 0,
                    feb: 1, februari: 1, february: 1,
                    mar: 2, mac: 2, march: 2,
                    apr: 3, april: 3,
                    may: 4, mei: 4,
                    jun: 5, june: 5,
                    jul: 6, julai: 6, july: 6,
                    aug: 7, ogo: 7, ogos: 7, august: 7,
                    sep: 8, sept: 8, september: 8,
                    oct: 9, okt: 9, october: 9, oktober: 9,
                    nov: 10, november: 10,
                    dec: 11, dis: 11, december: 11, disember: 11
                };

                const parseBulan = (val) => {
                    if (/^\d+$/.test(val)) return parseInt(val, 10) - 1;
                    const kunci = val.toLowerCase();
                    return petaBulan[kunci] !== undefined ? petaBulan[kunci] : NaN;
                };

                let y, m, d;
                if (parts[0].length === 4) {
                    y = parseInt(parts[0], 10);
                    m = parseBulan(parts[1]);
                    d = parseInt(parts[2], 10);
                } else {
                    d = parseInt(parts[0], 10);
                    m = parseBulan(parts[1]);
                    y = parseInt(parts[2], 10);
                    if (y < 100) y += 2000;
                }

                if (!isNaN(y) && !isNaN(m) && !isNaN(d)) {
                    const tarikhTepat = new Date(y, m, d, 12, 0, 0);
                    if (!isNaN(tarikhTepat.getTime())) return tarikhTepat;
                }
            }
        }

        const sekarang = new Date();
        return new Date(sekarang.getFullYear(), sekarang.getMonth(), sekarang.getDate(), 12, 0, 0);
    }

    // 2. Kalendar Jawa (rujukan tepat: 05/12/2026 = Sabtu Legi)
    dapatkanKalendarJawa(tarikhObj) {
        const refUtc = Date.UTC(2026, 11, 5);
        const curUtc = Date.UTC(tarikhObj.getFullYear(), tarikhObj.getMonth(), tarikhObj.getDate());
        const diffHari = Math.round((curUtc - refUtc) / 86400000);

        const hariInfo = this.HARI_JAWA[tarikhObj.getDay()];
        const pasaranIdx = ((diffHari % 5) + 5) % 5;
        const pasaranInfo = this.PASARAN[pasaranIdx];

        const totalNeptu = hariInfo.neptu + pasaranInfo.neptu;
        const digitJawa1 = totalNeptu % 10;
        const digitJawa2 = this.bayanganDigit(digitJawa1);
        const paksiTengah = (hariInfo.neptu * pasaranInfo.neptu) % 10;
        const bayanganTengah = this.bayanganDigit(paksiTengah);

        return {
            label: `${hariInfo.nama} ${pasaranInfo.nama}`,
            neptuHari: hariInfo.neptu,
            neptuPasaran: pasaranInfo.neptu,
            totalNeptu,
            digitJawa1,
            digitJawa2,
            paksiTengah,
            bayanganTengah
        };
    }

    // 3. Elemen BaZi (offset +7: 05/12/2026 = Gui Air, 10/12 = Wu Tanah, 12/12 = Geng Logam)
    dapatkanElemenBazi(tarikhObj) {
        const curUtc = Date.UTC(tarikhObj.getFullYear(), tarikhObj.getMonth(), tarikhObj.getDate());
        const epochHari = Math.floor(curUtc / 86400000);
        const stemIdx = (((epochHari + 7) % 10) + 10) % 10;
        return this.BATANG_BAZI[stemIdx];
    }

    // 4. Kunci Tarikh Utama (hari ini) & Sekunder (semalam)
    kiraKunciTarikhSatuHari(tarikhObj) {
        const d = tarikhObj.getDate();
        const m = tarikhObj.getMonth() + 1;
        const a = (d + m) % 10;
        const b = Math.abs(d - m) % 10;
        return [...new Set([a, this.bayanganDigit(a), b, this.bayanganDigit(b)])];
    }

    kiraKunciTarikhUtamaSekunder(tarikhObj) {
        const utama = this.kiraKunciTarikhSatuHari(tarikhObj);
        const semalam = new Date(tarikhObj.getFullYear(), tarikhObj.getMonth(), tarikhObj.getDate() - 1, 12, 0, 0);
        const sekunder = this.kiraKunciTarikhSatuHari(semalam);
        return { utama, sekunder };
    }

    // 5. Matriks Tarikh Baru (Lo Shu Dinamik)
    binaMatriksTarikh(tarikhObj) {
        const d = tarikhObj.getDate();
        const m = tarikhObj.getMonth() + 1;
        const yy = tarikhObj.getFullYear() % 100;
        let pusat = (d + m + yy) % 10;
        if (pusat === 0) pusat = 5;

        const offsetLoShu = [
            [2, 7, 6],
            [4, 0, 5],
            [8, 3, 1]
        ];

        const grid = offsetLoShu.map(row => row.map(off => (pusat + off) % 10));
        const hadir = new Set(grid.flat());
        const hilang = [];
        for (let i = 0; i <= 9; i++) {
            if (!hadir.has(i)) hilang.push(i);
        }

        return { grid, pusat, hilang };
    }

    // 6. CARTA TAMBAHAN ±7 (BUKU NOTA) + BAYANGAN (+5)
    // Rangka: [|d - 7| % 10, 5, 9] / [1, 2, 6] / [(d + 7) % 10, 9, 3]
    binaCartaPlusMinus7(tarikhObj) {
        const d = tarikhObj.getDate();
        const atasKiri = Math.abs(d - 7) % 10;
        const bawahKiri = (d + 7) % 10;

        const gridUtama = [
            [atasKiri, 5, 9],
            [1, 2, 6],
            [bawahKiri, 9, 3]
        ];

        const gridBayangan = gridUtama.map(row => row.map(v => this.bayanganDigit(v)));

        const cariHilang = (g) => {
            const setAda = new Set(g.flat());
            const res = [];
            for (let i = 0; i <= 9; i++) {
                if (!setAda.has(i)) res.push(i);
            }
            return res;
        };

        return {
            atasKiri,
            bawahKiri,
            gridUtama,
            gridBayangan,
            hilangUtama: cariHilang(gridUtama),
            hilangBayangan: cariHilang(gridBayangan)
        };
    }

    // 7. MODUL BAHARU: Formula No. Cabutan (-7)
    // Baris A = |d - 7| setiap digit; Baris B = Draw - 7
    kiraFormulaDrawMinus7(drawNoRaw) {
        if (!drawNoRaw) return null;
        const bahagianAsal = drawNoRaw.toString().trim().split('/')[0];
        const digits = bahagianAsal.replace(/\D/g, '');
        if (digits.length < 4) return null;

        const drawStr = digits.slice(0, 4);
        const barisDigit = drawStr
            .split('')
            .map(ch => Math.abs(Number(ch) - 7))
            .join('');

        const valTolak = (((parseInt(drawStr, 10) - 7) % 10000) + 10000) % 10000;
        const barisTolak = String(valTolak).padStart(4, '0');

        const set1 = new Set(barisDigit.split(''));
        const set2 = new Set(barisTolak.split(''));
        const digitTindihan = [...set1].filter(d => set2.has(d)).sort();

        const ekstrakPairUnik = (str4) => {
            const arr = [...new Set(str4.split(''))].sort();
            const res = [];
            for (let i = 0; i < arr.length; i++) {
                for (let j = i + 1; j < arr.length; j++) {
                    res.push(arr[i] + arr[j]);
                }
            }
            return res;
        };

        const pairBaris1 = ekstrakPairUnik(barisDigit);
        const pairBaris2 = ekstrakPairUnik(barisTolak);
        const setPair2 = new Set(pairBaris2);

        // Pair Tindihan = wujud serentak dalam Baris |d-7| dan Baris (Draw - 7)
        const pairTindihan = pairBaris1.filter(p => setPair2.has(p));
        const setTindihan = new Set(pairTindihan);

        const pairTeras = [...new Set([...pairBaris2, ...pairBaris1])].filter(p => !setTindihan.has(p));
        const semuaDigit = [...new Set([...set1, ...set2])].sort();

        return {
            drawStr,
            barisDigit,
            barisTolak,
            digitTindihan,
            pairTindihan,
            pairTeras,
            semuaDigit
        };
    }

    // 8. Ekstrak Sejarah (sokong susunan ke bawah, koma, atau jarak)
    ekstrakSejarah(historyRaw) {
        if (!historyRaw) return [];
        const matches = historyRaw.toString().match(/\b\d{4}\b/g);
        return matches ? matches : [];
    }

    // 9. Kesan Digit Hilang Podium & Lock Dominan
    kesanNomborKunciLock(noInduk, historyArr, kunciUtama, dataBazi, hilangTarikh, cartaNota = null) {
        const senaraiPodium = [noInduk, ...historyArr.slice(0, 2)].filter(Boolean);
        const digitKeluar = new Set();
        senaraiPodium.forEach(num => {
            num.split('').forEach(ch => digitKeluar.add(Number(ch)));
        });

        const missingMentah = [];
        for (let i = 0; i <= 9; i++) {
            if (!digitKeluar.has(i)) missingMentah.push(i);
        }

        const skorHilang = missingMentah.map(d => {
            let skor = 10;
            if (kunciUtama.includes(d)) skor += 6;
            if (dataBazi.digit.includes(d)) skor += 4;
            if (hilangTarikh.includes(d)) skor += 4;
            if (cartaNota && cartaNota.hilangUtama.includes(d)) skor += 3;
            return { digit: d, skor };
        }).sort((a, b) => b.skor - a.skor);

        const missing = skorHilang.map(x => x.digit);
        const lockDominan = missing.length > 0 ? missing[0] : kunciUtama[0];

        return { senaraiPodium, missing, lockDominan };
    }

    // 10. Kira Trajektori (GD: 7 draw/21 nombor; TOTO: 4 draw/12 nombor, pemberat terkini 0.70)
    kiraTrajektori(noInduk, historyArr, operatorMode) {
        const had = operatorMode === "TOTO" ? 12 : 21;
        const senarai = [noInduk, ...historyArr].slice(0, had);
        const skorDigit = Array(10).fill(0);

        senarai.forEach((num, idx) => {
            let pemberat;
            if (operatorMode === "TOTO") {
                pemberat = idx < 3 ? 0.70 : Math.max(0.15, 0.70 * Math.pow(0.65, Math.floor(idx / 3)));
            } else {
                pemberat = idx < 3 ? 1.0 : Math.max(0.2, 1.0 - Math.floor(idx / 3) * 0.14);
            }
            num.split('').forEach(ch => {
                skorDigit[Number(ch)] += pemberat;
            });
        });

        const urutan = skorDigit
            .map((skor, digit) => ({ digit, skor }))
            .sort((a, b) => b.skor - a.skor || a.digit - b.digit);

        return {
            skorDigit,
            panas: urutan.slice(0, 4).map(x => x.digit),
            sejuk: urutan.slice(-4).reverse().map(x => x.digit),
            urutan
        };
    }

    // 11. Matriks 4x4 Dinamik
    binaMatrix4x4Dinamik(noInduk, jawa, bazi, trajektori) {
        const baris1 = noInduk.split('').map(Number);
        const baris2 = [jawa.digitJawa1, jawa.paksiTengah, bazi.digit[0], bazi.digit[1]];
        const baris3 = trajektori.panas.slice(0, 4);
        const baris4 = trajektori.sejuk.slice(0, 4);
        return [baris1, baris2, baris3, baris4];
    }

    // 12. Teras 3x3 Utama & Bayangan (+5)
    binaTeras3x3(noInduk, jawa, bazi, kunciUtama) {
        const d = noInduk.split('').map(Number);
        const c = jawa.digitJawa1;
        const p = jawa.paksiTengah;
        const k0 = kunciUtama[0] ?? 0;
        const k1 = kunciUtama[1] ?? this.bayanganDigit(k0);

        const grid = [
            [(d[0] + p) % 10, (d[1] + k0) % 10, bazi.digit[0]],
            [(d[2] + bazi.digit[1]) % 10, c, (d[3] + jawa.digitJawa2) % 10],
            [(k1 + d[0]) % 10, (bazi.digit[1] + p) % 10, (d[1] + d[3]) % 10]
        ];
        const bayangan = grid.map(row => row.map(v => this.bayanganDigit(v)));
        return { grid, bayangan };
    }

    // 13. Vektor Koordinat Euclidean GD (hormat suis enableCermin)
    kiraVektorKoordinatGD(noInduk, historyArr, enableCermin = true) {
        const podium = [noInduk, ...historyArr.slice(0, 2)].filter(Boolean);
        const skorPasangan = new Map();

        podium.forEach((num, idx) => {
            const [d1, d2, d3, d4] = num.split('').map(Number);
            const berat = idx === 0 ? 1.0 : (idx === 1 ? 0.72 : 0.55);
            const jarak = Math.round(Math.hypot(d3 - d1, d4 - d2)) % 10;
            const s1 = (d1 + d4) % 10;
            const s2 = (d2 + d3) % 10;

            const calon = [
                [s1, s2], [s1, jarak], [s2, jarak],
                [d1, d4], [d2, d3]
            ];

            if (enableCermin) {
                const b1 = this.bayanganDigit(s1);
                const b2 = this.bayanganDigit(s2);
                calon.push([b1, s2], [s1, b2], [b1, b2]);
            }

            calon.forEach(([x, y]) => {
                if (x === y) return;
                const key = [x, y].sort((m, n) => m - n).join('');
                skorPasangan.set(key, (skorPasangan.get(key) || 0) + 12 * berat);
            });
        });

        return skorPasangan;
    }

    // 14. Ekstrak Laluan 3D (Baris, Lajur, Pepenjuru, 8 Penjuru L-Kecil)
    ekstrakLaluan3D(g) {
        if (!g || g.length !== 3) return [];
        const laluan = [
            // 3 Baris
            [g[0][0], g[0][1], g[0][2]],
            [g[1][0], g[1][1], g[1][2]],
            [g[2][0], g[2][1], g[2][2]],
            // 3 Lajur
            [g[0][0], g[1][0], g[2][0]],
            [g[0][1], g[1][1], g[2][1]],
            [g[0][2], g[1][2], g[2][2]],
            // 2 Pepenjuru
            [g[0][0], g[1][1], g[2][2]],
            [g[0][2], g[1][1], g[2][0]],
            // 8 Bentuk-L kecil
            [g[0][0], g[0][1], g[1][0]],
            [g[0][1], g[0][2], g[1][2]],
            [g[2][0], g[1][0], g[2][1]],
            [g[2][2], g[1][2], g[2][1]],
            [g[0][1], g[1][1], g[1][0]],
            [g[0][1], g[1][1], g[1][2]],
            [g[2][1], g[1][1], g[1][0]],
            [g[2][1], g[1][1], g[1][2]]
        ];

        return laluan.map(arr => arr.join(''));
    }

    // 15. Penjanaan Top 12 2D (Seimbang + Suntikan Pair No. Cabutan -7)
    jana2D(vektor2D, missing, kunciUtama, kunciSekunder, trajektori, cartaNota = null, enableCermin = true, drawMinus7 = null) {
        const peta = new Map();
        const tambah = (a, b, nilai) => {
            if (a === b) return;
            const key = [a, b].sort((x, y) => x - y).join('');
            peta.set(key, (peta.get(key) || 0) + nilai);
        };

        vektor2D.forEach((nilai, key) => {
            peta.set(key, (peta.get(key) || 0) + nilai);
        });

        kunciUtama.forEach(u => {
            kunciSekunder.forEach(s => tambah(u, s, 14.0));
        });

        // Pemberat digit hilang diseimbangkan supaya tidak menutup pair carta/draw
        missing.forEach(h => {
            kunciUtama.forEach(u => tambah(h, u, 11.5));
            missing.forEach(h2 => { if (h !== h2) tambah(h, h2, 9.5); });
        });

        if (cartaNota) {
            const laluanNota = this.ekstrakLaluan3D(cartaNota.gridUtama);
            if (enableCermin) laluanNota.push(...this.ekstrakLaluan3D(cartaNota.gridBayangan));
            laluanNota.forEach(str3 => {
                const d = str3.split('').map(Number);
                tambah(d[0], d[1], 1.3);
                tambah(d[1], d[2], 1.3);
                tambah(d[0], d[2], 1.0);
            });
            cartaNota.hilangUtama.forEach(h => {
                missing.forEach(m => tambah(h, m, 4.5));
            });
        }

        // Suntikan Pair No. Cabutan (-7)
        const setDrawTindihan = new Set(drawMinus7 ? drawMinus7.pairTindihan : []);
        const setDrawTeras = new Set(drawMinus7 ? drawMinus7.pairTeras : []);

        if (drawMinus7) {
            drawMinus7.pairTindihan.forEach(p => {
                tambah(Number(p[0]), Number(p[1]), 24.0);
            });
            drawMinus7.pairTeras.forEach(p => {
                tambah(Number(p[0]), Number(p[1]), 8.5);
            });
        }

        const hasil = [];
        peta.forEach((skorAsas, nombor) => {
            const [d1, d2] = nombor.split('').map(Number);
            let skor = skorAsas;
            if (missing.includes(d1)) skor += 5.0;
            if (missing.includes(d2)) skor += 5.0;
            if (kunciUtama.includes(d1) || kunciUtama.includes(d2)) skor += 4.5;
            if (setDrawTindihan.has(nombor)) skor += 6.0;
            else if (setDrawTeras.has(nombor)) skor += 2.5;
            skor += (trajektori.skorDigit[d1] + trajektori.skorDigit[d2]) * 1.8;
            hasil.push({
                nombor,
                skor: Number(skor.toFixed(2)),
                isDrawTindihan: setDrawTindihan.has(nombor)
            });
        });

        return hasil.sort((a, b) => b.skor - a.skor).slice(0, 12);
    }

    // 16. susun3D() — Pemberat Digit Hilang Dilaraskan (+3.5) + Kuasa Teras 3x3 & Pair Draw -7 (⚡)
    susun3D(
        kandidatCartaLama,
        kandidatCartaTarikh,
        kandidatCartaNota,
        hasil2D,
        missing,
        kunciUtama,
        kunciSekunder,
        m3x3Teras,
        trajektori,
        drawMinus7 = null
    ) {
        const petaSkor = new Map();
        const normkan = (s) => s.split('').sort().join('');

        const setLama = new Set(kandidatCartaLama.map(normkan));
        const setTarikh = new Set(kandidatCartaTarikh.map(normkan));
        const setNota = new Set((kandidatCartaNota || []).map(normkan));
        const setDigitTeras = new Set((m3x3Teras || []).flat().map(String));

        const top6_2D = hasil2D.slice(0, 6).map(item => (typeof item === 'string' ? item : item.nombor));
        const baki_2D = hasil2D.slice(6, 12).map(item => (typeof item === 'string' ? item : item.nombor));
        const top8_2D = hasil2D.slice(0, 8).map(item => (typeof item === 'string' ? item : item.nombor));

        const semuaKunci = new Set([...kunciUtama, ...kunciSekunder].map(String));
        const setHilang = new Set(missing.map(String));
        const setKunciUtama = new Set(kunciUtama.map(String));

        const drawPairTindihan = drawMinus7 ? drawMinus7.pairTindihan : [];
        const drawPairTeras = drawMinus7 ? drawMinus7.pairTeras : [];

        const daftarCalon = (str3D, sumberBonus = 0) => {
            if (!str3D || str3D.length !== 3) return;
            const norm = normkan(str3D);
            const digitArr = norm.split('');
            const digitUnik = new Set(digitArr);

            let skor = sumberBonus;

            // 1. Bonus Geometri Carta Lama, Tarikh, & Carta Tambahan ±7
            const dalamLama = setLama.has(norm);
            const dalamTarikh = setTarikh.has(norm);
            const dalamNota = setNota.has(norm);
            const adalahLaluanCarta = dalamLama || dalamTarikh || dalamNota;

            if (dalamLama && dalamTarikh) skor += 4.5;
            else if (dalamLama || dalamTarikh) skor += 2.0;

            if (dalamNota) {
                skor += (dalamLama || dalamTarikh) ? 6.0 : 4.5;
            }

            // Bonus besar jika 3/3 digit duduk penuh dalam Teras 3x3 Utama (contoh: 467 pada 11/12)
            if (digitUnik.size === 3 && digitArr.every(d => setDigitTeras.has(d))) {
                skor += 5.5;
            }

            // 2. Bonus No. Cabutan (-7) — Pair Tindihan (⚡) & Pair Teras
            let padanDrawTindihan = false;
            if (drawPairTindihan.length > 0) {
                for (const p of drawPairTindihan) {
                    if (norm.includes(p[0]) && norm.includes(p[1])) {
                        skor += 9.5;
                        padanDrawTindihan = true;
                        break;
                    }
                }
            }
            if (!padanDrawTindihan && drawPairTeras.length > 0) {
                let bilTeras = 0;
                for (const p of drawPairTeras) {
                    if (norm.includes(p[0]) && norm.includes(p[1])) bilTeras++;
                }
                if (bilTeras > 0) skor += Math.min(bilTeras, 2) * 3.0;
            }

            // 3. Pemberat Digit Hilang Dilaraskan (+3.5 per digit, supaya tidak memonopoli semua slot)
            let bilHilang = 0;
            let bilKunciUtama = 0;
            digitUnik.forEach(d => {
                if (setHilang.has(d)) {
                    skor += 3.5;
                    bilHilang++;
                }
                if (setKunciUtama.has(d)) {
                    skor += 4.0;
                    bilKunciUtama++;
                } else if (semuaKunci.has(d)) {
                    skor += 2.0;
                }
            });

            if (bilHilang >= 2) skor += 1.5;
            if (bilHilang >= 1 && bilKunciUtama >= 1) skor += 1.5;

            // 4. Sauh daripada Top 12 POD 2D (Top 6 kuat, #7-#12 sokongan)
            let padanTop6 = 0;
            for (const p2 of top6_2D) {
                if (norm.includes(p2[0]) && norm.includes(p2[1])) padanTop6++;
            }
            let padanBaki = 0;
            for (const p2 of baki_2D) {
                if (norm.includes(p2[0]) && norm.includes(p2[1])) padanBaki++;
            }
            if (padanTop6 > 0) skor += 5.5 + Math.min(padanTop6 - 1, 2) * 2.0;
            if (padanBaki > 0) skor += Math.min(padanBaki, 2) * 3.0;

            // 5. Momentum Trajektori sejarah (mengangkat teras aktif seperti 467)
            if (trajektori && trajektori.skorDigit) {
                const jumlahTraj = digitArr.reduce((acc, d) => acc + (trajektori.skorDigit[Number(d)] || 0), 0);
                skor += Math.min(jumlahTraj * 0.9, 6.5);
            }

            // 6. Penalti 3D kembar (twin) supaya 3 digit unik menguasai POD 3D
            if (digitUnik.size < 3) skor -= 8.0;

            const rekodSediaAda = petaSkor.get(norm);
            if (!rekodSediaAda || skor > rekodSediaAda.skor) {
                petaSkor.set(norm, {
                    nombor: norm,
                    norm,
                    skor: Number(skor.toFixed(2)),
                    isHotMatch: (dalamLama && dalamTarikh) || (dalamNota && (dalamLama || dalamTarikh)),
                    dariNota: dalamNota,
                    padanDrawTindihan,
                    adalahLaluanCarta,
                    bilHilang,
                    bilUnik: digitUnik.size,
                    isGeometriTulen: false
                });
            }
        };

        // Langkah A: Semua laluan 3x3 dari Carta Lama, Carta Tarikh, dan Carta ±7
        kandidatCartaLama.forEach(c => daftarCalon(c, 1.5));
        kandidatCartaTarikh.forEach(c => daftarCalon(c, 1.5));
        (kandidatCartaNota || []).forEach(c => daftarCalon(c, 2.0));

        // Langkah B: Sintesis Top 8 2D + Digit Hilang, Kunci Utama, dan Digit Teras 3x3
        const pengikatUtama = [...new Set([...setHilang, ...setKunciUtama, ...setDigitTeras])];
        top8_2D.forEach(p2 => {
            pengikatUtama.forEach(d => {
                if (!p2.includes(d)) daftarCalon(p2 + d, 2.5);
            });
        });

        // Langkah C: Sintesis terus Pair Tindihan No. Cabutan (-7) + Teras 3x3 / Kunci / Hilang
        if (drawPairTindihan.length > 0) {
            const pengikatDraw = [...new Set([
                ...setDigitTeras,
                ...setHilang,
                ...semuaKunci,
                ...drawMinus7.semuaDigit
            ])];
            drawPairTindihan.forEach(p => {
                pengikatDraw.forEach(d => {
                    if (!p.includes(d)) daftarCalon(p + d, 3.0);
                });
            });
        }

        const semuaSusun = Array.from(petaSkor.values()).sort((a, b) => b.skor - a.skor);

        // Hot 3D: 6 teras markah tertinggi keseluruhan
        const hasil3DHot = semuaSusun.slice(0, 6);
        const sudahDipakai = new Set(hasil3DHot.map(x => x.norm));

        // Solid 3D (6 set): 4 pelindung terkuat + 2 slot khas Pelindung Geometri Tulen (0 Digit Hilang)
        const calonGeometriTulen = semuaSusun
            .filter(x => !sudahDipakai.has(x.norm) && (x.adalahLaluanCarta || x.padanDrawTindihan) && x.bilHilang === 0 && x.bilUnik === 3)
            .slice(0, 2)
            .map(x => ({ ...x, isGeometriTulen: true }));

        const setGeo = new Set(calonGeometriTulen.map(x => x.norm));
        const bakiSolid = semuaSusun
            .filter(x => !sudahDipakai.has(x.norm) && !setGeo.has(x.norm))
            .slice(0, 6 - calonGeometriTulen.length);

        const hasil3DNormal = [...bakiSolid, ...calonGeometriTulen];

        return { hasil3DHot, hasil3DNormal };
    }

    // 17. Penjanaan Top 10 4D (Seimbang + Bonus Teras 3x3 & Pair Draw -7)
    susun4D(
        operatorMode, tarikhObj, hasil3DHot, hasil3DNormal, hasil2D,
        missing, lockDominan, kunciUtama, kunciSekunder, jawa, bazi, m4x4,
        m3x3Teras, trajektori, cartaNota = null, enableCermin = true, drawMinus7 = null
    ) {
        const peta4D = new Map();
        const semuaKunci = new Set([...kunciUtama, ...kunciSekunder].map(String));
        const setHilang = new Set(missing.map(String));
        const setKunciUtama = new Set(kunciUtama.map(String));
        const setDigitTeras = new Set((m3x3Teras || []).flat().map(String));
        const setNotaUtama = cartaNota ? new Set(cartaNota.gridUtama.flat().map(String)) : null;
        const setNotaBayangan = (cartaNota && enableCermin)
            ? new Set(cartaNota.gridBayangan.flat().map(String))
            : null;

        const drawPairTindihan = drawMinus7 ? drawMinus7.pairTindihan : [];
        const drawPairTeras = drawMinus7 ? drawMinus7.pairTeras : [];

        const hari = tarikhObj.getDay(); // 0=Ahad, 3=Rabu, 6=Sabtu
        const semakNisbahToto = (str4) => {
            let ganjil = 0;
            str4.split('').forEach(ch => { if (Number(ch) % 2 !== 0) ganjil++; });
            if (hari === 6) return ganjil === 2 || ganjil === 3; // Sabtu: 2G 2E atau 3G 1E
            return ganjil >= 1 && ganjil <= 3; // Rabu/Ahad: elak 4G0E atau 0G4E
        };

        const daftar4D = (str4, bonusAsal = 0) => {
            if (!str4 || str4.length !== 4) return;
            const norm = str4.split('').sort().join('');
            if (operatorMode === "TOTO" && !semakNisbahToto(norm)) return;

            const digitArr = norm.split('');
            const digitUnik = new Set(digitArr);
            if (digitUnik.size <= 2) return; // Elak triple/quad

            let skor = bonusAsal;

            // Bonus seimbang Digit Hilang Podium (+4.0 GD / +4.5 Toto)
            let bilHilang = 0;
            digitUnik.forEach(d => {
                if (setHilang.has(d)) {
                    skor += operatorMode === "GDLOTTO" ? 4.0 : 4.5;
                    bilHilang++;
                }
                if (setKunciUtama.has(d)) skor += 3.5;
                else if (semuaKunci.has(d)) skor += 2.0;
            });

            if (norm.includes(String(lockDominan))) skor += 3.0;
            if (bilHilang >= 2) skor += 2.0;

            // Bonus ringan 4 digit unik (24-Way) tanpa menyekat twin kuat seperti 4667
            if (digitUnik.size === 4) skor += 1.5;

            // Bonus padanan penuh dalam Teras 3x3 Utama (contoh: 4667 & 4765 pada 11/12)
            const padanTeras = digitArr.filter(ch => setDigitTeras.has(ch)).length;
            if (padanTeras === 4) skor += 4.5;
            else if (padanTeras === 3) skor += 2.0;

            // Bonus No. Cabutan (-7) Pair Tindihan (⚡)
            let padanDrawTindihan = false;
            if (drawPairTindihan.length > 0) {
                for (const p of drawPairTindihan) {
                    if (norm.includes(p[0]) && norm.includes(p[1])) {
                        skor += 8.0;
                        padanDrawTindihan = true;
                        break;
                    }
                }
            }
            if (!padanDrawTindihan && drawPairTeras.length > 0) {
                for (const p of drawPairTeras) {
                    if (norm.includes(p[0]) && norm.includes(p[1])) {
                        skor += 3.0;
                        break;
                    }
                }
            }

            // Bonus padanan 3D Hot & Solid (termasuk 2 slot Pelindung Geometri Tulen)
            hasil3DHot.forEach((h3, i) => {
                if (h3.norm.split('').every(ch => norm.includes(ch))) {
                    skor += (6 - i) * 1.6 + 4.5;
                }
            });
            hasil3DNormal.forEach((s3) => {
                if (s3.norm.split('').every(ch => norm.includes(ch))) {
                    skor += s3.isGeometriTulen ? 4.5 : 3.0;
                }
            });

            // Bonus silangan Carta ±7 Buku Nota (jika aktif; bayangan hanya jika enableCermin aktif)
            if (setNotaUtama) {
                const padanUtama = digitArr.filter(ch => setNotaUtama.has(ch)).length;
                const padanBayangan = setNotaBayangan
                    ? digitArr.filter(ch => setNotaBayangan.has(ch)).length
                    : 0;
                if (padanUtama === 4 || padanBayangan === 4) skor += 6.0;
                else if (padanUtama >= 3 || padanBayangan >= 3) skor += 3.0;
            }

            const rekod = peta4D.get(norm);
            if (!rekod || skor > rekod.skor) {
                peta4D.set(norm, {
                    nombor: norm,
                    skor: Number(skor.toFixed(2)),
                    padanDrawTindihan
                });
            }
        };

        // 1. Gabung semua Hot 3D & semua 6 Solid 3D dengan Hilang, Kunci, BaZi, Jawa, Trajektori Panas, & Draw -7
        const pengikat4 = [...new Set([
            ...missing,
            ...kunciUtama,
            ...kunciSekunder,
            ...bazi.digit,
            jawa.digitJawa1,
            jawa.paksiTengah,
            ...(trajektori ? trajektori.panas : []),
            ...(cartaNota ? cartaNota.hilangUtama : []),
            ...(drawMinus7 ? drawMinus7.semuaDigit : [])
        ])].map(String);

        [...hasil3DHot, ...hasil3DNormal].forEach((item3, idx) => {
            const bonus3 = idx < 6 ? 6.0 : (item3.isGeometriTulen ? 4.5 : 3.5);
            pengikat4.forEach(d => {
                daftar4D(item3.norm + d, bonus3);
            });
        });

        // 2. Baris 2 Matriks 4x4 (Jawa + BaZi) & Bayangan (+5 jika enableCermin aktif)
        const barisJawaBazi = m4x4[1].join('');
        daftar4D(barisJawaBazi, 5.0);
        if (enableCermin) {
            daftar4D(m4x4[1].map(v => this.bayanganDigit(v)).join(''), 4.0);
        }

        // 3. Cantuman silang Top 2D
        const top2 = hasil2D.slice(0, 6).map(x => x.nombor);
        for (let i = 0; i < top2.length; i++) {
            for (let j = i + 1; j < top2.length; j++) {
                daftar4D(top2[i] + top2[j], 3.5);
            }
        }

        // 4. Binaan terus daripada Carta ±7 (jika aktif) + Hilang / Kunci
        if (cartaNota) {
            const barisNota = [
                cartaNota.gridUtama[0].join(''),
                cartaNota.gridUtama[1].join(''),
                cartaNota.gridUtama[2].join('')
            ];
            if (enableCermin) {
                barisNota.push(
                    cartaNota.gridBayangan[0].join(''),
                    cartaNota.gridBayangan[1].join(''),
                    cartaNota.gridBayangan[2].join('')
                );
            }
            barisNota.forEach(b3 => {
                [...missing, ...kunciUtama].forEach(d => {
                    daftar4D(b3 + String(d), 3.5);
                });
            });
        }

        return Array.from(peta4D.values())
            .sort((a, b) => b.skor - a.skor)
            .slice(0, 10);
    }

    // 18. Fungsi Induk jana()
    jana({
        operatorMode = "GDLOTTO",
        noInduk = "4667",
        drawDate = "",
        drawNoRaw = "",
        historyRaw = "",
        enableCermin = true,
        enableCartaPlusMinus7 = true,
        enableDrawMinus7 = true
    }) {
        const bersihInduk = (noInduk || "").replace(/\D/g, "").padStart(4, "0").slice(0, 4);
        const tarikhObj = this.parseTarikh(drawDate);
        const historyArr = this.ekstrakSejarah(historyRaw);

        const jawa = this.dapatkanKalendarJawa(tarikhObj);
        const bazi = this.dapatkanElemenBazi(tarikhObj);
        const { utama: kunciUtama, sekunder: kunciSekunder } = this.kiraKunciTarikhUtamaSekunder(tarikhObj);
        const matriksTarikh = this.binaMatriksTarikh(tarikhObj);
        const cartaNota = enableCartaPlusMinus7 ? this.binaCartaPlusMinus7(tarikhObj) : null;
        const drawMinus7 = enableDrawMinus7 ? this.kiraFormulaDrawMinus7(drawNoRaw) : null;

        const { senaraiPodium, missing, lockDominan } = this.kesanNomborKunciLock(
            bersihInduk, historyArr, kunciUtama, bazi, matriksTarikh.hilang, cartaNota
        );

        const trajektori = this.kiraTrajektori(bersihInduk, historyArr, operatorMode);
        const m4x4 = this.binaMatrix4x4Dinamik(bersihInduk, jawa, bazi, trajektori);
        const { grid: m3x3Teras, bayangan: m3x3Bayangan } = this.binaTeras3x3(bersihInduk, jawa, bazi, kunciUtama);
        const vektor2D = this.kiraVektorKoordinatGD(bersihInduk, historyArr, enableCermin);

        const hasil2D = this.jana2D(
            vektor2D, missing, kunciUtama, kunciSekunder, trajektori, cartaNota, enableCermin, drawMinus7
        );

        const kandidatCartaLama = [...this.ekstrakLaluan3D(m3x3Teras)];
        if (enableCermin) {
            kandidatCartaLama.push(...this.ekstrakLaluan3D(m3x3Bayangan));
        }
        const kandidatCartaTarikh = this.ekstrakLaluan3D(matriksTarikh.grid);
        const kandidatCartaNota = cartaNota
            ? [
                ...this.ekstrakLaluan3D(cartaNota.gridUtama),
                ...(enableCermin ? this.ekstrakLaluan3D(cartaNota.gridBayangan) : [])
              ]
            : [];

        const { hasil3DHot, hasil3DNormal } = this.susun3D(
            kandidatCartaLama,
            kandidatCartaTarikh,
            kandidatCartaNota,
            hasil2D,
            missing,
            kunciUtama,
            kunciSekunder,
            m3x3Teras,
            trajektori,
            drawMinus7
        );

        const hasil4D = this.susun4D(
            operatorMode,
            tarikhObj,
            hasil3DHot,
            hasil3DNormal,
            hasil2D,
            missing,
            lockDominan,
            kunciUtama,
            kunciSekunder,
            jawa,
            bazi,
            m4x4,
            m3x3Teras,
            trajektori,
            cartaNota,
            enableCermin,
            drawMinus7
        );

        return {
            operatorMode,
            tarikhObj,
            noInduk: bersihInduk,
            senaraiPodium,
            enableCermin,
            enableCartaPlusMinus7,
            enableDrawMinus7,
            drawMinus7,
            jawa,
            bazi,
            kunciUtama,
            kunciSekunder,
            missing,
            lockDominan,
            m4x4,
            m3x3Teras,
            m3x3Bayangan,
            matriksTarikh,
            cartaNota,
            hasil2D,
            hasil3DHot,
            hasil3DNormal,
            hasil4D,
            pod: {
                duaD: hasil2D.slice(0, 3).map(x => x.nombor),
                tigaD: hasil3DHot.slice(0, 4).map(x => x.nombor),
                empatD: hasil4D.length ? hasil4D[0].nombor : "-"
            }
        };
    }
}

// === PENGAWAL ANTARA MUKA & PENANDA WARNA ===
const enjin = new EnjinDwiCartaToto();
const PALET_WARNA = [
    "#d9534f", "#3b82f6", "#22a06b", "#f59e0b", "#8b5cf6", "#0ea5e9",
    "#ec4899", "#14b8a6", "#ea580c", "#6366f1", "#84cc16", "#64748b"
];

let keputusanSemasa = null;
let nyalaanAktif = new Map();

function tetapkanTarikhHariIni(elDate) {
    if (!elDate) return;
    const sekarang = new Date();
    const yyyy = sekarang.getFullYear();
    const mm = String(sekarang.getMonth() + 1).padStart(2, '0');
    const dd = String(sekarang.getDate()).padStart(2, '0');
    elDate.value = elDate.type === 'date' ? `${yyyy}-${mm}-${dd}` : `${dd}/${mm}/${yyyy}`;
}

function renderMatriks(grid, containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = "";
    grid.flat().forEach(val => {
        const div = document.createElement("div");
        div.className = "cell";
        div.dataset.digit = String(val);
        div.textContent = val;
        el.appendChild(div);
    });
}

function kemasKiniSorotanCarta() {
    const semuaSel = document.querySelectorAll("#outputArea .cell");
    semuaSel.forEach(cell => {
        const d = cell.dataset.digit;
        const warnaPadan = [];
        nyalaanAktif.forEach((warna, str3) => {
            if (str3.includes(d)) warnaPadan.push(warna);
        });

        cell.classList.remove("hl");
        cell.style.background = "";

        if (warnaPadan.length === 1) {
            cell.classList.add("hl");
            cell.style.background = warnaPadan[0];
        } else if (warnaPadan.length > 1) {
            cell.classList.add("hl");
            const langkah = 100 / warnaPadan.length;
            const jalur = warnaPadan.map((w, i) => `${w} ${i * langkah}%, ${w} ${(i + 1) * langkah}%`).join(", ");
            cell.style.background = `repeating-linear-gradient(135deg, ${jalur})`;
        }
    });

    document.querySelectorAll("[data-chip3d]").forEach(chip => {
        chip.classList.toggle("active", nyalaanAktif.has(chip.dataset.chip3d));
    });

    const statusEl = document.getElementById("statusNyalaan");
    if (nyalaanAktif.size === 0) {
        statusEl.textContent = "Sedang menyala dalam carta: Tiada (Petak berbelang = angka bertindih lebih daripada 1 3D)";
    } else {
        const senarai = Array.from(nyalaanAktif.keys()).join(", ");
        statusEl.textContent = `Sedang menyala dalam carta: ${senarai} (Petak berbelang = angka bertindih lebih daripada 1 3D)`;
    }
}

function togolWarna3D(str3, warna) {
    if (nyalaanAktif.has(str3)) {
        nyalaanAktif.delete(str3);
    } else {
        nyalaanAktif.set(str3, warna);
    }
    kemasKiniSorotanCarta();
}

function binaCip3D(containerId, senarai, offsetWarna = 0) {
    const el = document.getElementById(containerId);
    el.innerHTML = "";
    senarai.forEach((item, idx) => {
        const warna = PALET_WARNA[(idx + offsetWarna) % PALET_WARNA.length];
        const span = document.createElement("span");
        span.className = "chip";
        span.dataset.chip3d = item.nombor;
        span.style.background = warna;

        let notaHover = `Skor: ${item.skor}`;
        if (item.padanDrawTindihan) notaHover += " | Mengunci Pair Tindihan Draw -7";
        if (item.dariNota) notaHover += " | Bertindih Carta ±7";
        if (item.isGeometriTulen) notaHover += " | Pelindung Geometri Carta (0 Hilang)";
        span.title = notaHover;

        let teks = item.nombor;
        if (item.padanDrawTindihan) teks += " ⚡";
        if (item.dariNota) teks += " ★";
        if (item.isGeometriTulen) teks += " ◆";
        span.textContent = teks;

        span.addEventListener("click", () => togolWarna3D(item.nombor, warna));
        el.appendChild(span);
    });
}

function janaKeputusan() {
    const noIndukVal = document.getElementById("noInduk").value.trim();
    if (!/^\d{4}$/.test(noIndukVal)) {
        alert("Sila masukkan Nombor Induk 4 digit yang sah (contoh: 4667).");
        return;
    }

    const res = enjin.jana({
        operatorMode: document.getElementById("operatorMode").value,
        noInduk: noIndukVal,
        drawDate: document.getElementById("drawDate").value,
        drawNoRaw: document.getElementById("drawNoInput").value,
        historyRaw: document.getElementById("historyInput").value,
        enableCermin: document.getElementById("enableCermin").checked,
        enableCartaPlusMinus7: document.getElementById("enableCartaPlusMinus7").checked,
        enableDrawMinus7: document.getElementById("enableDrawMinus7").checked
    });

    keputusanSemasa = res;
    nyalaanAktif.clear();

    // Papar 4 Carta Asal
    renderMatriks(res.m4x4, "grid4x4");
    document.getElementById("sub4x4").textContent = `Podium: ${res.senaraiPodium.join(", ")}`;

    renderMatriks(res.m3x3Teras, "gridTeras");
    document.getElementById("subTeras").textContent = `${res.jawa.label} (${res.jawa.totalNeptu}) | ${res.bazi.nama} (${res.bazi.elemen})`;

    const cardBayangan = document.getElementById("cardBayangan");
    cardBayangan.classList.toggle("hidden", !res.enableCermin);
    if (res.enableCermin) renderMatriks(res.m3x3Bayangan, "gridBayangan");

    renderMatriks(res.matriksTarikh.grid, "gridTarikh");
    document.getElementById("subTarikh").textContent = `Paksi: ${res.matriksTarikh.pusat} | Hilang Tarikh: ${res.matriksTarikh.hilang.join(", ")}`;

    // Papar / Sembunyi Carta Tambahan ±7 (Buku Nota)
    const cardNotaUtama = document.getElementById("cardNotaUtama");
    const cardNotaBayangan = document.getElementById("cardNotaBayangan");

    if (res.enableCartaPlusMinus7 && res.cartaNota) {
        cardNotaUtama.classList.remove("hidden");
        renderMatriks(res.cartaNota.gridUtama, "gridNotaUtama");
        document.getElementById("subNotaUtama").textContent = `Hilang ±7: ${res.cartaNota.hilangUtama.join(", ")}`;

        cardNotaBayangan.classList.toggle("hidden", !res.enableCermin);
        if (res.enableCermin) {
            renderMatriks(res.cartaNota.gridBayangan, "gridNotaBayangan");
            document.getElementById("subNotaBayangan").textContent = `Hilang Bayangan: ${res.cartaNota.hilangBayangan.join(", ")}`;
        }
    } else {
        cardNotaUtama.classList.add("hidden");
        cardNotaBayangan.classList.add("hidden");
    }

    // Ringkasan POD
    const dd = String(res.tarikhObj.getDate()).padStart(2, '0');
    const mm = String(res.tarikhObj.getMonth() + 1).padStart(2, '0');
    const yyyy = res.tarikhObj.getFullYear();

    document.getElementById("infoKalendar").innerHTML =
        `<strong>Tarikh (${dd}/${mm}/${yyyy}):</strong> ${res.jawa.label} (Neptu ${res.jawa.totalNeptu}) | BaZi: ${res.bazi.nama} - ${res.bazi.elemen} [${res.bazi.digit.join(", ")}]`;

    // Papar Ringkasan Formula No. Cabutan (-7)
    const infoDraw7 = document.getElementById("infoDraw7");
    if (res.drawMinus7) {
        const d7 = res.drawMinus7;
        const teksTindihan = d7.pairTindihan.length ? d7.pairTindihan.join(", ") : "Tiada (guna Pair Teras)";
        infoDraw7.innerHTML =
            `<strong>Formula Draw -7 (${d7.drawStr}):</strong> |d-7| = <strong>${d7.barisDigit}</strong> &nbsp;|&nbsp; Draw-7 = <strong>${d7.barisTolak}</strong> &nbsp;|&nbsp; <strong>Pair Tindihan (⚡): ${teksTindihan}</strong>` +
            `<br><span style="font-size:0.84rem;">Pair Teras Sokongan: ${d7.pairTeras.join(", ")}</span>`;
        infoDraw7.classList.remove("hidden");
    } else {
        infoDraw7.classList.add("hidden");
    }

    document.getElementById("infoHilang").innerHTML =
        `<strong>Digit Hilang Utama:</strong> ${res.missing.length ? res.missing.join(", ") : "Tiada"}`;
    document.getElementById("infoLock").innerHTML =
        `<strong>Nombor Kunci (Lock Dominan):</strong> ${res.lockDominan}`;
    document.getElementById("infoPod2D").innerHTML =
        `<strong>POD 2D Terkuat:</strong> ${res.pod.duaD.join(", ")}`;
    document.getElementById("infoPod3D").innerHTML =
        `<strong>POD 3D Terkuat:</strong> ${res.pod.tigaD.join(", ")}`;
    document.getElementById("infoPod4D").innerHTML =
        `<strong>POD 4D Sasaran:</strong> ${res.pod.empatD}`;

    // Bar Kunci Tarikh & Petunjuk Simbol
    document.getElementById("barKunciTarikh").innerHTML =
        `<strong>Kunci Tarikh Utama:</strong> ${res.kunciUtama.join(", ")} &nbsp;|&nbsp; <strong>Sekunder:</strong> ${res.kunciSekunder.join(", ")}` +
        ` &nbsp;|&nbsp; <strong>Simbol:</strong> ⚡ = Pair Draw -7, ★ = Carta &plusmn;7, ◆ = Pelindung Geometri`;

    // Penanda Warna & Senarai 3D
    binaCip3D("hlHotChips", res.hasil3DHot, 0);
    binaCip3D("hlSolidChips", res.hasil3DNormal, 6);
    binaCip3D("listHot3D", res.hasil3DHot, 0);
    binaCip3D("listSolid3D", res.hasil3DNormal, 6);

    // Senarai 2D Top 12
    const list2D = document.getElementById("list2D");
    list2D.innerHTML = "";
    res.hasil2D.forEach(item => {
        const s = document.createElement("span");
        s.className = item.isDrawTindihan ? "chip badge-2d draw-pair" : "chip badge-2d";
        s.title = `Skor: ${item.skor}${item.isDrawTindihan ? " | Pair Tindihan Draw -7" : ""}`;
        s.textContent = item.isDrawTindihan ? `${item.nombor} ⚡` : item.nombor;
        list2D.appendChild(s);
    });

    // Senarai 4D Top 10
    const list4D = document.getElementById("list4D");
    list4D.innerHTML = "";
    document.getElementById("nota4D").textContent = res.operatorMode === "TOTO"
        ? "*Mod Sports Toto: Penapis nisbah Ganjil/Genap hari aktif (Sabtu: 2G 2E / 3G 1E) + Pemberat Seimbang"
        : "*Mod GD Lotto: Pemberat Seimbang (Hilang +4.0 | Teras 3x3 +4.5 | Pair Draw -7 ⚡ +8.0 | Carta ±7 +6.0)";

    res.hasil4D.forEach(item => {
        const s = document.createElement("span");
        s.className = item.padanDrawTindihan ? "chip badge-4d draw-4d" : "chip badge-4d";
        s.title = `Skor: ${item.skor}${item.padanDrawTindihan ? " | Mengunci Pair Tindihan Draw -7" : ""}`;
        s.textContent = item.padanDrawTindihan ? `${item.nombor} ⚡` : item.nombor;
        list4D.appendChild(s);
    });

    // Nyalakan automatik Hot 3D #1
    if (res.hasil3DHot.length > 0) {
        nyalaanAktif.set(res.hasil3DHot[0].nombor, PALET_WARNA[0]);
    }
    kemasKiniSorotanCarta();

    document.getElementById("outputArea").classList.remove("hidden");
}

function resetBorang() {
    document.getElementById("operatorMode").value = "GDLOTTO";
    document.getElementById("noInduk").value = "";
    document.getElementById("drawNoInput").value = "";
    document.getElementById("historyInput").value = "";
    document.getElementById("enableCermin").checked = true;
    document.getElementById("enableCartaPlusMinus7").checked = true;
    document.getElementById("enableDrawMinus7").checked = true;
    document.getElementById("uji3DInput").value = "";
    tetapkanTarikhHariIni(document.getElementById("drawDate"));
    nyalaanAktif.clear();
    keputusanSemasa = null;
    document.getElementById("outputArea").classList.add("hidden");
}

function salinSenarai(jenis, btnEl) {
    if (!keputusanSemasa) return;
    let teks = "";
    if (jenis === "hot3d") teks = keputusanSemasa.hasil3DHot.map(x => x.nombor).join(", ");
    else if (jenis === "2d") teks = keputusanSemasa.hasil2D.map(x => x.nombor).join(", ");
    else if (jenis === "solid3d") teks = keputusanSemasa.hasil3DNormal.map(x => x.nombor).join(", ");
    else if (jenis === "4d") teks = keputusanSemasa.hasil4D.map(x => x.nombor).join(", ");

    if (!teks) return;
    navigator.clipboard.writeText(teks).then(() => {
        const asal = btnEl.textContent;
        btnEl.textContent = "Disalin!";
        setTimeout(() => { btnEl.textContent = asal; }, 1400);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    tetapkanTarikhHariIni(document.getElementById("drawDate"));

    document.getElementById("btnJana").addEventListener("click", janaKeputusan);
    document.getElementById("btnReset").addEventListener("click", resetBorang);

    document.getElementById("btnPaparSemuaHot").addEventListener("click", () => {
        if (!keputusanSemasa) return;
        nyalaanAktif.clear();
        keputusanSemasa.hasil3DHot.forEach((item, idx) => {
            nyalaanAktif.set(item.nombor, PALET_WARNA[idx % PALET_WARNA.length]);
        });
        kemasKiniSorotanCarta();
    });

    document.getElementById("btnPadamWarna").addEventListener("click", () => {
        nyalaanAktif.clear();
        kemasKiniSorotanCarta();
    });

    document.getElementById("btnNyalakan").addEventListener("click", () => {
        const val = document.getElementById("uji3DInput").value.replace(/\D/g, "");
        if (val.length !== 3) {
            alert("Sila masukkan tepat 3 digit untuk diuji (contoh: 467).");
            return;
        }
        nyalaanAktif.set(val, "#dc2626");
        kemasKiniSorotanCarta();
    });

    document.querySelectorAll(".btn-copy").forEach(btn => {
        btn.addEventListener("click", () => salinSenarai(btn.dataset.copy, btn));
    });
});
