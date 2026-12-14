class EnjinDwiCartaToto {
    constructor() {
        // 6 Jadual Pembayang / Cermin Pilihan
        this.MIRROR_MAPS = {
            INDEX_PLUS5: {
                nama: "Indeks +5",
                huraian: "0↔5, 1↔6, 2↔7, 3↔8, 4↔9",
                map: { 0: 5, 1: 6, 2: 7, 3: 8, 4: 9, 5: 0, 6: 1, 7: 2, 8: 3, 9: 4 }
            },
            MISTIK_LAMA: {
                nama: "Mistik Lama",
                huraian: "0↔1, 2↔5, 3↔8, 4↔7, 6↔9",
                map: { 0: 1, 1: 0, 2: 5, 3: 8, 4: 7, 5: 2, 6: 9, 7: 4, 8: 3, 9: 6 }
            },
            MISTIK_BARU: {
                nama: "Mistik Baru",
                huraian: "0↔8, 1↔7, 2↔6, 3↔9, 4↔5",
                map: { 0: 8, 1: 7, 2: 6, 3: 9, 4: 5, 5: 4, 6: 2, 7: 1, 8: 0, 9: 3 }
            },
            CERMIN_9: {
                nama: "Cermin 9 (9-d)",
                huraian: "0↔9, 1↔8, 2↔7, 3↔6, 4↔5",
                map: { 0: 9, 1: 8, 2: 7, 3: 6, 4: 5, 5: 4, 6: 3, 7: 2, 8: 1, 9: 0 }
            },
            CERMIN_10_LOSHU: {
                nama: "Cermin 10 / Lo Shu",
                huraian: "0↔5, 1↔9, 2↔8, 3↔7, 4↔6",
                map: { 0: 5, 1: 9, 2: 8, 3: 7, 4: 6, 5: 0, 6: 4, 7: 3, 8: 2, 9: 1 }
            },
            CERMIN_VISUAL: {
                nama: "Cermin Visual",
                huraian: "0↔0, 1↔7, 2↔5, 3↔8, 4↔4, 6↔9",
                map: { 0: 0, 1: 7, 2: 5, 3: 8, 4: 4, 5: 2, 6: 9, 7: 1, 8: 3, 9: 6 }
            }
        };

        // Profil Kekerapan Kedudukan 50 Cabutan GD Lotto (1,150 nombor)
        this.PROFIL_KEDUDUKAN_GD = [
            [120, 122, 100, 113, 130, 111, 117, 102, 109, 126], // Ribu (Thousands)
            [119, 116, 109, 117, 123, 103, 121, 110, 120, 112], // Ratus (Hundreds)
            [115, 135, 110, 138, 107,  94, 102, 119, 121, 109], // Puluh (Tens)
            [132, 111, 119, 123, 103, 131, 105, 111, 111, 104]  // Sa (Units)
        ];

        // Profil Pasangan Sejuk 50 Cabutan (bawah 30 kali)
        this.PAIR_SEJUK_GD = new Set([
            "06", "25", "28", "39", "49", "56", "57", "58", "65", "67", "73", "75", "76", "84", "85"
        ]);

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

    // BAHARU v3.4: Tentukan Mod Hari Automatik (Solo GD: Isnin, Selasa, Khamis, Jumaat vs Multi-Operator: Rabu, Sabtu, Ahad)
    tentukanModHari(tarikhObj, operatorMode = "GDLOTTO") {
        const hariIdx = tarikhObj.getDay(); // 0=Ahad, 1=Isnin, 2=Selasa, 3=Rabu, 4=Khamis, 5=Jumaat, 6=Sabtu
        const namaHari = this.HARI_JAWA[hariIdx].nama;
        const isSoloGD = operatorMode === "GDLOTTO" && [1, 2, 4, 5].includes(hariIdx);

        return {
            hariIdx,
            namaHari,
            isSoloGD,
            label: isSoloGD
                ? "MOD SOLO GD (Matriks Tarikh & 4×4 Dominan)"
                : "MOD MULTI-OPERATOR (Stabil Seimbang)",
            ringkas: isSoloGD ? "Solo GD" : "Multi-Op"
        };
    }

    // BAHARU v3.4: Analisis 1D Paksi Tarikh (Lo Shu, Cermin 9, Mistik Baru, Mistik Lama vs Zon Jarang +5)
    analisisPaksi1D(matriksTarikh) {
        const p = matriksTarikh.pusat;
        const hilangTarikh = this.indeksPlus5(p);
        const loShu = this.MIRROR_MAPS.CERMIN_10_LOSHU.map[p];
        const cermin9 = this.MIRROR_MAPS.CERMIN_9.map[p];
        const mistikBaru = this.MIRROR_MAPS.MISTIK_BARU.map[p];
        const mistikLama = this.MIRROR_MAPS.MISTIK_LAMA.map[p];

        const digitRakanAktif = [...new Set([loShu, cermin9, mistikBaru, mistikLama])]
            .filter(d => d !== p && d !== hilangTarikh);

        const pairAktifSet = new Set(
            digitRakanAktif.map(d => [p, d].sort((a, b) => a - b).join(''))
        );

        return {
            paksi: p,
            hilangTarikh,
            loShu,
            cermin9,
            mistikBaru,
            mistikLama,
            digitRakanAktif,
            pairAktifSet
        };
    }

    // BAHARU v3.4: Pengimbas 4 Kotak 2x2 Dalam Matriks Tarikh Baru (cth: 2834 & 9462 pada 14/12)
    ekstrakKotakTarikh(grid) {
        const kotak4D = [];
        const setKotakTarikh = new Set();
        const set3D = new Set();

        if (grid && grid.length === 3) {
            for (let r = 0; r < 2; r++) {
                for (let c = 0; c < 2; c++) {
                    const box = [grid[r][c], grid[r][c + 1], grid[r + 1][c], grid[r + 1][c + 1]];
                    const norm = box.map(String).sort().join('');
                    if (!setKotakTarikh.has(norm)) {
                        setKotakTarikh.add(norm);
                        kotak4D.push({ nombor: norm, posisi: `${r},${c}` });
                    }
                    const strArr = box.map(String);
                    for (let i = 0; i < 4; i++) {
                        const sub = strArr.filter((_, idx) => idx !== i).sort().join('');
                        set3D.add(sub);
                    }
                }
            }
        }

        return {
            kotak4D,
            kandidat3D: Array.from(set3D),
            setKotakTarikh
        };
    }

    // Auto No. Cabutan GD Lotto ikut tarikh (rujukan tepat: 12/12/2026 = 3652/20)
    kiraNoCabutanGD(tarikhObj) {
        const refUtc = Date.UTC(2026, 11, 12);
        const curUtc = Date.UTC(tarikhObj.getFullYear(), tarikhObj.getMonth(), tarikhObj.getDate());
        const diffHari = Math.round((curUtc - refUtc) / 86400000);
        const noDraw = 3652 + diffHari;
        return `${noDraw}/20`;
    }

    indeksPlus5(val) {
        const d = ((Number(val) % 10) + 10) % 10;
        return (d + 5) % 10;
    }

    dapatkanInfoCermin(mirrorMode = "INDEX_PLUS5") {
        return this.MIRROR_MAPS[mirrorMode] || this.MIRROR_MAPS.INDEX_PLUS5;
    }

    bayanganDigit(val, mirrorMode = "INDEX_PLUS5") {
        const d = ((Number(val) % 10) + 10) % 10;
        return this.dapatkanInfoCermin(mirrorMode).map[d];
    }

    cerminkanString(str, mirrorMode = "INDEX_PLUS5") {
        return str.split('').map(ch => this.bayanganDigit(Number(ch), mirrorMode)).join('');
    }

    kiraPasanganPlus5(str) {
        const set = new Set(str.split('').map(Number));
        let bil = 0;
        for (let d = 0; d <= 4; d++) {
            if (set.has(d) && set.has(d + 5)) bil++;
        }
        return bil;
    }

    adaPasanganPlus5(str) {
        return this.kiraPasanganPlus5(str) >= 1;
    }

    adaPasanganCermin9(str) {
        const set = new Set(str.split('').map(Number));
        for (const d of set) {
            if (set.has(9 - d)) return true;
        }
        return false;
    }

    ekstrakPairBersebelahan3x3(g) {
        if (!g || g.length !== 3) return [];
        const setPair = new Set();
        const arah = [[0, 1], [1, 0], [1, 1], [1, -1]];
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                for (const [dr, dc] of arah) {
                    const nr = r + dr;
                    const nc = c + dc;
                    if (nr >= 0 && nr < 3 && nc >= 0 && nc < 3) {
                        const a = g[r][c];
                        const b = g[nr][nc];
                        if (a !== b) setPair.add([a, b].sort((x, y) => x - y).join(''));
                    }
                }
            }
        }
        return Array.from(setPair);
    }

    kesanDigitBerulangCarta(senaraiGrid) {
        const setUlang = new Set();
        senaraiGrid.forEach(grid => {
            if (!grid) return;
            const kira = {};
            grid.flat().forEach(v => {
                const k = String(v);
                kira[k] = (kira[k] || 0) + 1;
                if (kira[k] >= 2) setUlang.add(k);
            });
        });
        return setUlang;
    }

    // BAHARU v3.4: Saringan Slot Pintar (Slot Wajib Draw -7 + Kuota Hilang Tarikh + Had Monopoli Digit)
    tapisSlotPintar(senaraiSusun, sasaranBil, opsi = {}) {
        const {
            hadBiasa = 4,
            lockDigit = null,
            hadLock = 5,
            hadJurang = 12.0,
            maxHilangTarikh = null,
            setHilangTarikh = new Set(),
            slotWajibList = []
        } = opsi;

        const hasil = [];
        const sudahAda = new Set();
        const kiraanDigit = Array(10).fill(0);
        let bilHilangTarikh = 0;

        const lockNum = (lockDigit !== null && lockDigit !== undefined && lockDigit !== "")
            ? Number(lockDigit)
            : -1;

        const adaHT = (item) => {
            if (!setHilangTarikh || setHilangTarikh.size === 0) return false;
            return item.nombor.split('').some(ch => setHilangTarikh.has(ch));
        };

        const masukkanItem = (item) => {
            if (!item || sudahAda.has(item.nombor)) return;
            hasil.push(item);
            sudahAda.add(item.nombor);
            const dUnik = [...new Set(item.nombor.split('').map(Number))];
            dUnik.forEach(d => { kiraanDigit[d]++; });
            if (adaHT(item)) bilHilangTarikh++;
        };

        // 1. Kunci dahulu slot wajib (cth: Pair Tindihan Draw -7 dalam Matriks Tarikh)
        slotWajibList.forEach(item => {
            if (hasil.length < sasaranBil) masukkanItem(item);
        });

        const baki = senaraiSusun.filter(x => !sudahAda.has(x.nombor));

        const langgarHT = (item) => maxHilangTarikh !== null && adaHT(item) && bilHilangTarikh >= maxHilangTarikh;
        const langgarDigit = (item) => {
            const dUnik = [...new Set(item.nombor.split('').map(Number))];
            return dUnik.some(d => {
                const had = (d === lockNum) ? hadLock : hadBiasa;
                return kiraanDigit[d] >= had;
            });
        };

        // 2. Isi baki slot dengan hormati had Hilang Tarikh dahulu, kemudian had monopoli digit
        while (hasil.length < sasaranBil && baki.length > 0) {
            let idxCalon = baki.findIndex(x => !langgarHT(x));
            if (idxCalon === -1) idxCalon = 0;

            const calonUtama = baki[idxCalon];
            let indeksPilih = idxCalon;

            if (langgarDigit(calonUtama)) {
                const idxGanti = baki.findIndex(
                    (x, idx) => idx !== idxCalon && !langgarHT(x) && !langgarDigit(x)
                );
                if (idxGanti !== -1 && (calonUtama.skor - baki[idxGanti].skor) <= hadJurang) {
                    indeksPilih = idxGanti;
                }
            }

            const terpilih = baki.splice(indeksPilih, 1)[0];
            masukkanItem(terpilih);
        }

        return hasil;
    }

    // 1. Parse Tarikh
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
        const digitJawa2 = this.indeksPlus5(digitJawa1);
        const paksiTengah = (hariInfo.neptu * pasaranInfo.neptu) % 10;
        const bayanganTengah = this.indeksPlus5(paksiTengah);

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

    // 3. Elemen BaZi
    dapatkanElemenBazi(tarikhObj) {
        const curUtc = Date.UTC(tarikhObj.getFullYear(), tarikhObj.getMonth(), tarikhObj.getDate());
        const epochHari = Math.floor(curUtc / 86400000);
        const stemIdx = (((epochHari + 7) % 10) + 10) % 10;
        return this.BATANG_BAZI[stemIdx];
    }

    // 4. Kunci Tarikh Utama & Sekunder
    kiraKunciTarikhSatuHari(tarikhObj) {
        const d = tarikhObj.getDate();
        const m = tarikhObj.getMonth() + 1;
        const a = (d + m) % 10;
        const b = Math.abs(d - m) % 10;
        return [...new Set([a, this.indeksPlus5(a), b, this.indeksPlus5(b)])];
    }

    kiraKunciTarikhUtamaSekunder(tarikhObj) {
        const utama = this.kiraKunciTarikhSatuHari(tarikhObj);
        const semalam = new Date(tarikhObj.getFullYear(), tarikhObj.getMonth(), tarikhObj.getDate() - 1, 12, 0, 0);
        const sekunder = this.kiraKunciTarikhSatuHari(semalam);
        return { utama, sekunder };
    }

    // 5. Matriks Tarikh Baru (Lo Shu Dinamik — Offset Tepat Paksi 5: 276 / 951 / 438)
    binaMatriksTarikh(tarikhObj) {
        const d = tarikhObj.getDate();
        const m = tarikhObj.getMonth() + 1;
        const yy = tarikhObj.getFullYear() % 100;
        let pusat = (d + m + yy) % 10;
        if (pusat === 0) pusat = 5;

        const offsetLoShu = [
            [7, 2, 1],
            [4, 0, 6],
            [9, 8, 3]
        ];

        const grid = offsetLoShu.map(row => row.map(off => (pusat + off) % 10));
        const hadir = new Set(grid.flat());
        const hilang = [];
        for (let i = 0; i <= 9; i++) {
            if (!hadir.has(i)) hilang.push(i);
        }

        return { grid, pusat, hilang };
    }

    // 6. CARTA TAMBAHAN ±7 (BUKU NOTA) + BAYANGAN
    binaCartaPlusMinus7(tarikhObj, mirrorMode = "INDEX_PLUS5") {
        const d = tarikhObj.getDate();
        const atasKiri = Math.abs(d - 7) % 10;
        const bawahKiri = (d + 7) % 10;

        const gridUtama = [
            [atasKiri, 5, 9],
            [1, 2, 6],
            [bawahKiri, 9, 3]
        ];

        const gridBayangan = gridUtama.map(row => row.map(v => this.bayanganDigit(v, mirrorMode)));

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

    // 7. Formula No. Cabutan (-7)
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

        const digitUlangDraw = new Set();
        [barisDigit, barisTolak].forEach(str => {
            const kira = {};
            str.split('').forEach(ch => {
                kira[ch] = (kira[ch] || 0) + 1;
                if (kira[ch] >= 2) digitUlangDraw.add(ch);
            });
        });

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

        const pairTindihan = pairBaris1.filter(p => setPair2.has(p));
        const setTindihan = new Set(pairTindihan);

        const pairTeras = [...new Set([...pairBaris2, ...pairBaris1])].filter(p => !setTindihan.has(p));
        const semuaDigit = [...new Set([...set1, ...set2])].sort();

        return {
            drawStr,
            barisDigit,
            barisTolak,
            digitTindihan,
            digitUlangDraw: Array.from(digitUlangDraw),
            pairTindihan,
            pairTeras,
            semuaDigit
        };
    }

    // 8. Parse Pair Panas Heat Wall
    parseHeatPairs(heatRaw) {
        const peta = new Map();
        if (!heatRaw) return peta;
        const itemList = heatRaw.toString().split(/[,;\n]+/);
        itemList.forEach(item => {
            const m = item.trim().match(/^(\d{2})(?:\s*[:=\-·]\s*(\d+))?$/);
            if (m) {
                const pair = m[1];
                const freq = m[2] ? parseInt(m[2], 10) : 42;
                peta.set(pair, freq);
            }
        });
        return peta;
    }

    // 9. Gabung Profil Kekerapan Kedudukan
    binaMatriksKedudukan(noInduk, historyArr, operatorMode) {
        const base = operatorMode === "GDLOTTO"
            ? this.PROFIL_KEDUDUKAN_GD.map(r => [...r])
            : Array.from({ length: 4 }, () => Array(10).fill(115));

        const senarai = [noInduk, ...historyArr].filter(Boolean).slice(0, 60);
        senarai.forEach(num => {
            num.split('').forEach((ch, pos) => {
                if (pos < 4) base[pos][Number(ch)] += 4;
            });
        });

        return base;
    }

    // 10. Auto-Susun Tegak (Straight)
    susunTegak4D(norm4D, matriksKedudukan, heatPairsMap, operatorMode) {
        const arr = norm4D.split('');
        const permSet = new Set();

        const janaPerm = (current, baki) => {
            if (baki.length === 0) {
                permSet.add(current);
                return;
            }
            for (let i = 0; i < baki.length; i++) {
                const nextBaki = baki.slice(0, i).concat(baki.slice(i + 1));
                janaPerm(current + baki[i], nextBaki);
            }
        };
        janaPerm("", arr);

        let terbaik = norm4D;
        let skorTerbaik = -Infinity;
        let pairPanasPadan = [];

        permSet.forEach(perm => {
            let skor = 0;
            const d = perm.split('').map(Number);

            for (let pos = 0; pos < 4; pos++) {
                skor += (matriksKedudukan[pos][d[pos]] - 115) * 0.25;
            }

            const slotPairs = [perm.slice(0, 2), perm.slice(1, 3), perm.slice(2, 4)];
            const hitList = [];

            slotPairs.forEach((p, idx) => {
                if (heatPairsMap.has(p)) {
                    const freq = heatPairsMap.get(p);
                    const bonus = Math.max(1.5, (freq - 34.5) * 0.45);
                    skor += bonus;
                    if (freq >= 40) hitList.push(`${p}(${freq})`);
                } else if (operatorMode === "GDLOTTO" && this.PAIR_SEJUK_GD.has(p)) {
                    skor -= 2.2;
                }

                const parA = Number(p[0]) % 2;
                const parB = Number(p[1]) % 2;
                if (parA !== parB) skor += 0.6;
                if (idx === 2 && (d[3] === 0 || d[3] === 5 || d[3] === 3)) skor += 0.5;
            });

            if (skor > skorTerbaik) {
                skorTerbaik = skor;
                terbaik = perm;
                pairPanasPadan = hitList;
            }
        });

        return { tegak: terbaik, skorTegak: Number(skorTerbaik.toFixed(2)), pairPanasPadan };
    }

    // 11. Ekstrak Sejarah
    ekstrakSejarah(historyRaw) {
        if (!historyRaw) return [];
        const matches = historyRaw.toString().match(/\b\d{4}\b/g);
        return matches ? matches : [];
    }

    // 12. Kesan Digit Hilang Podium + Tekanan Streak Pelbagai-Hari
    kesanNomborKunciLock(noInduk, historyArr, kunciUtama, dataBazi, hilangTarikh, cartaNota = null, isSoloGD = false) {
        const semuaPodium = [noInduk, ...historyArr].filter(Boolean);
        const senaraiPodium = semuaPodium.slice(0, 3);

        const kumpulanCabutan = [];
        for (let i = 0; i < semuaPodium.length; i += 3) {
            kumpulanCabutan.push(semuaPodium.slice(i, i + 3));
        }

        const streakHilang = Array(10).fill(0);
        for (let d = 0; d <= 9; d++) {
            const dStr = String(d);
            let berturut = 0;
            for (const drawNums of kumpulanCabutan) {
                const wujud = drawNums.some(num => num.includes(dStr));
                if (!wujud) berturut++;
                else break;
            }
            streakHilang[d] = berturut;
        }

        const missingMentah = [];
        for (let i = 0; i <= 9; i++) {
            if (streakHilang[i] >= 1) missingMentah.push(i);
        }

        const skorHilang = missingMentah.map(d => {
            const st = streakHilang[d];
            let skor = 10;
            if (kunciUtama.includes(d)) skor += 6;
            if (dataBazi.digit.includes(d)) skor += 4;
            // Pada hari Solo GD, elak angkat Hilang Tarikh sebagai Lock Dominan
            if (hilangTarikh.includes(d)) skor += isSoloGD ? -2 : 4;
            if (cartaNota && cartaNota.hilangUtama.includes(d)) skor += 3;
            if (st >= 3) skor += Math.min((st - 1) * 2.5, 9.0);
            else if (st === 2) skor += 1.5;
            return { digit: d, skor, streak: st };
        }).sort((a, b) => b.skor - a.skor);

        const missing = skorHilang.map(x => x.digit);
        const tekananTinggi = skorHilang.filter(x => x.streak >= 3).map(x => ({ digit: x.digit, streak: x.streak }));
        const lockDominan = missing.length > 0 ? missing[0] : kunciUtama[0];

        return { senaraiPodium, missing, streakHilang, tekananTinggi, lockDominan };
    }

    // 13. Kira Trajektori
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

    // 14. Matriks 4x4 Dinamik
    binaMatrix4x4Dinamik(noInduk, jawa, bazi, trajektori) {
        const baris1 = noInduk.split('').map(Number);
        const baris2 = [jawa.digitJawa1, jawa.paksiTengah, bazi.digit[0], bazi.digit[1]];
        const baris3 = trajektori.panas.slice(0, 4);
        const baris4 = trajektori.sejuk.slice(0, 4);
        return [baris1, baris2, baris3, baris4];
    }

    // 14B. DIKEMAS KINI v3.4: Imbasan Kotak 2x2 Matriks 4x4 + Baris Panas×Sejuk + Jambatan Induk×Sejuk (cth: 0194)
    ekstrakKotak4x4(m4x4) {
        const petaKotak = new Map();
        const setKotakPanasSejuk = new Set();
        const setIndukSejuk = new Set();
        const setKotakSemua = new Set();
        const set3D = new Set();

        const daftarKotak = (digitsArr, jenis = "BIASA") => {
            const unik = new Set(digitsArr);
            if (unik.size <= 2) return;
            const norm = digitsArr.map(String).sort().join('');
            setKotakSemua.add(norm);
            if (jenis === "PANAS_SEJUK") setKotakPanasSejuk.add(norm);
            if (jenis === "INDUK_SEJUK") setIndukSejuk.add(norm);

            const sedia = petaKotak.get(norm);
            const isPS = jenis === "PANAS_SEJUK";
            const isIS = jenis === "INDUK_SEJUK";
            if (!sedia || (isPS && !sedia.isPanasSejuk)) {
                petaKotak.set(norm, {
                    nombor: norm,
                    isPanasSejuk: isPS,
                    isIndukSejuk: isIS || (sedia ? sedia.isIndukSejuk : false)
                });
            }

            if (isPS || isIS) {
                const strArr = digitsArr.map(String);
                for (let i = 0; i < 4; i++) {
                    const sub = strArr.filter((_, idx) => idx !== i);
                    if (new Set(sub).size === 3) {
                        set3D.add(sub.sort().join(''));
                    }
                }
            }
        };

        if (m4x4 && m4x4.length === 4) {
            // A. 9 kotak 2x2 bersebelahan
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 3; c++) {
                    const box = [m4x4[r][c], m4x4[r][c + 1], m4x4[r + 1][c], m4x4[r + 1][c + 1]];
                    daftarKotak(box, r === 2 ? "PANAS_SEJUK" : "BIASA");
                }
            }

            // B. Gugusan Panas x Sejuk
            const induk = m4x4[0];
            const panas = m4x4[2];
            const sejuk = m4x4[3];
            daftarKotak([panas[0], panas[2], sejuk[0], sejuk[1]], "PANAS_SEJUK");
            daftarKotak([panas[1], panas[2], sejuk[0], sejuk[1]], "PANAS_SEJUK");

            // C. Jambatan Baris 1 Induk x Baris 4 Sejuk (menangkap pola spt 0-9 x 1-4-9 -> 0149)
            daftarKotak([induk[0], induk[1], sejuk[0], sejuk[2]], "INDUK_SEJUK");
            daftarKotak([induk[0], induk[1], sejuk[0], sejuk[1]], "INDUK_SEJUK");
            daftarKotak([induk[2], induk[3], sejuk[0], sejuk[2]], "INDUK_SEJUK");
            daftarKotak([induk[0], sejuk[0], sejuk[2], sejuk[3]], "INDUK_SEJUK");
            daftarKotak([induk[3], sejuk[0], sejuk[2], sejuk[3]], "INDUK_SEJUK");
        }

        return {
            kotak4D: Array.from(petaKotak.values()),
            kandidat3D: Array.from(set3D),
            setKotakPanasSejuk,
            setIndukSejuk,
            setKotakSemua
        };
    }

    // 15. Teras 3x3 Utama & Bayangan
    binaTeras3x3(noInduk, jawa, bazi, kunciUtama, mirrorMode = "INDEX_PLUS5") {
        const d = noInduk.split('').map(Number);
        const c = jawa.digitJawa1;
        const p = jawa.paksiTengah;
        const k0 = kunciUtama[0] ?? 0;
        const k1 = kunciUtama[1] ?? this.indeksPlus5(k0);

        const grid = [
            [(d[0] + p) % 10, (d[1] + k0) % 10, bazi.digit[0]],
            [(d[2] + bazi.digit[1]) % 10, c, (d[3] + jawa.digitJawa2) % 10],
            [(k1 + d[0]) % 10, (bazi.digit[1] + p) % 10, (d[1] + d[3]) % 10]
        ];
        const bayangan = grid.map(row => row.map(v => this.bayanganDigit(v, mirrorMode)));
        return { grid, bayangan };
    }

    // 16. Vektor Koordinat Euclidean GD
    kiraVektorKoordinatGD(noInduk, historyArr, enableCermin = true, mirrorMode = "INDEX_PLUS5") {
        const podium = [noInduk, ...historyArr.slice(0, 2)].filter(Boolean);
        const skorPasangan = new Map();

        const tambahPasangan = (x, y, nilai) => {
            if (x === y) return;
            const key = [x, y].sort((m, n) => m - n).join('');
            skorPasangan.set(key, (skorPasangan.get(key) || 0) + nilai);
        };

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
                const b1 = this.bayanganDigit(s1, mirrorMode);
                const b2 = this.bayanganDigit(s2, mirrorMode);
                calon.push([b1, s2], [s1, b2], [b1, b2]);
            }

            calon.forEach(([x, y]) => tambahPasangan(x, y, 12 * berat));
        });

        if (enableCermin && noInduk) {
            const indukBayangan = this.cerminkanString(noInduk, mirrorMode);
            const digitUnik = [...new Set(indukBayangan.split('').map(Number))];
            for (let i = 0; i < digitUnik.length; i++) {
                for (let j = i + 1; j < digitUnik.length; j++) {
                    tambahPasangan(digitUnik[i], digitUnik[j], 6.5);
                }
            }
        }

        return skorPasangan;
    }

    // 17. 24 Laluan 3D
    ekstrakLaluan3D(g) {
        if (!g || g.length !== 3) return [];
        const laluan = [
            [g[0][0], g[0][1], g[0][2]],
            [g[1][0], g[1][1], g[1][2]],
            [g[2][0], g[2][1], g[2][2]],
            [g[0][0], g[1][0], g[2][0]],
            [g[0][1], g[1][1], g[2][1]],
            [g[0][2], g[1][2], g[2][2]],
            [g[0][0], g[1][1], g[2][2]],
            [g[0][2], g[1][1], g[2][0]],
            [g[0][0], g[0][1], g[1][0]],
            [g[0][1], g[0][2], g[1][2]],
            [g[2][0], g[1][0], g[2][1]],
            [g[2][2], g[1][2], g[2][1]],
            [g[0][1], g[1][1], g[1][0]],
            [g[0][1], g[1][1], g[1][2]],
            [g[2][1], g[1][1], g[1][0]],
            [g[2][1], g[1][1], g[1][2]],
            [g[0][0], g[0][1], g[1][1]],
            [g[0][0], g[1][0], g[1][1]],
            [g[0][2], g[0][1], g[1][1]],
            [g[0][2], g[1][2], g[1][1]],
            [g[2][0], g[1][0], g[1][1]],
            [g[2][0], g[2][1], g[1][1]],
            [g[2][2], g[1][2], g[1][1]],
            [g[2][2], g[2][1], g[1][1]]
        ];

        return laluan.map(arr => arr.join(''));
    }

    // 18. Penjanaan Top 12 2D (hormati Mod Solo GD & Paksi 1D)
    jana2D(vektor2D, missing, streakHilang, kunciUtama, kunciSekunder, trajektori, matriksTarikh, paksi1D, modHari, cartaNota = null, enableCermin = true, drawMinus7 = null, heatPairsMap = null) {
        const peta = new Map();
        const setHilangTarikh = new Set((matriksTarikh?.hilang || []).map(Number));
        const tambah = (a, b, nilai) => {
            if (a === b) return;
            const key = [a, b].sort((x, y) => x - y).join('');
            peta.set(key, (peta.get(key) || 0) + nilai);
        };

        vektor2D.forEach((nilai, key) => {
            peta.set(key, (peta.get(key) || 0) + nilai);
        });

        kunciUtama.forEach(u => {
            kunciSekunder.forEach(s => tambah(u, s, modHari.isSoloGD ? 9.5 : 13.0));
        });

        missing.forEach(h => {
            kunciUtama.forEach(u => tambah(h, u, 10.5));
            missing.forEach(h2 => { if (h !== h2) tambah(h, h2, 9.0); });
        });

        // Suntikan Pasangan 1D Aktif Paksi Tarikh (Lo Shu / Cermin 9 / Mistik)
        if (paksi1D && paksi1D.digitRakanAktif) {
            paksi1D.digitRakanAktif.forEach(r => {
                tambah(paksi1D.paksi, r, modHari.isSoloGD ? 7.0 : 4.5);
            });
        }

        if (cartaNota) {
            const laluanNota = this.ekstrakLaluan3D(cartaNota.gridUtama);
            if (enableCermin) laluanNota.push(...this.ekstrakLaluan3D(cartaNota.gridBayangan));
            laluanNota.forEach(str3 => {
                const d = str3.split('').map(Number);
                tambah(d[0], d[1], 1.0);
                tambah(d[1], d[2], 1.0);
                tambah(d[0], d[2], 0.7);
            });
            cartaNota.hilangUtama.forEach(h => {
                missing.forEach(m => tambah(h, m, 4.0));
            });
        }

        const setDrawTindihan = new Set(drawMinus7 ? drawMinus7.pairTindihan : []);
        const setDrawTeras = new Set(drawMinus7 ? drawMinus7.pairTeras : []);

        if (drawMinus7) {
            drawMinus7.pairTindihan.forEach(p => tambah(Number(p[0]), Number(p[1]), 24.0));
            drawMinus7.pairTeras.forEach(p => tambah(Number(p[0]), Number(p[1]), 7.5));
        }

        if (heatPairsMap && heatPairsMap.size > 0) {
            heatPairsMap.forEach((freq, p) => {
                if (p[0] !== p[1] && freq >= 38) {
                    tambah(Number(p[0]), Number(p[1]), Math.min((freq - 34) * 0.4, 7.0));
                }
            });
        }

        const hasil = [];
        peta.forEach((skorAsas, nombor) => {
            const [d1, d2] = nombor.split('').map(Number);
            let skor = skorAsas;
            if (missing.includes(d1)) skor += 4.5;
            if (missing.includes(d2)) skor += 4.5;
            if (streakHilang && streakHilang[d1] >= 3) skor += 1.5;
            if (streakHilang && streakHilang[d2] >= 3) skor += 1.5;
            if (kunciUtama.includes(d1) || kunciUtama.includes(d2)) skor += 3.5;
            if (setDrawTindihan.has(nombor)) skor += 6.0;
            else if (setDrawTeras.has(nombor)) skor += 2.5;
            // Pada Mod Solo GD, kawal sedikit pasangan yang membawa Hilang Tarikh
            if (modHari.isSoloGD && (setHilangTarikh.has(d1) || setHilangTarikh.has(d2))) {
                skor -= 4.5;
            }
            skor += (trajektori.skorDigit[d1] + trajektori.skorDigit[d2]) * 1.6;
            hasil.push({
                nombor,
                skor: Number(skor.toFixed(2)),
                isDrawTindihan: setDrawTindihan.has(nombor)
            });
        });

        return hasil.sort((a, b) => b.skor - a.skor).slice(0, 12);
    }

    // 19. susun3D() v3.4 — Mod Solo GD (Matriks Tarikh Dominan + Kunci Wajib Draw -7 + Siling Kunci Utama + 1D Paksi)
    susun3D(
        kandidatTeras,
        kandidatBayangan,
        kandidatCartaTarikh,
        kotakTarikh,
        kandidatCartaNota,
        kandidat4x4_3D,
        hasil2D,
        missing,
        streakHilang,
        lockDominan,
        kunciUtama,
        kunciSekunder,
        m3x3Teras,
        m3x3Bayangan,
        matriksTarikh,
        paksi1D,
        modHari,
        enableCermin,
        trajektori,
        drawMinus7 = null,
        indukBayangan = null
    ) {
        const petaSkor = new Map();
        const normkan = (s) => s.split('').sort().join('');
        const isSolo = modHari.isSoloGD;

        const setTerasLaluan = new Set(kandidatTeras.map(normkan));
        const setBayanganLaluan = new Set((kandidatBayangan || []).map(normkan));
        const setTarikh = new Set(kandidatCartaTarikh.map(normkan));
        const setKotakTarikh3D = new Set((kotakTarikh?.kandidat3D || []).map(normkan));
        const setNota = new Set((kandidatCartaNota || []).map(normkan));
        const set4x4 = new Set((kandidat4x4_3D || []).map(normkan));

        const setDigitTeras = new Set((m3x3Teras || []).flat().map(String));
        const setDigitBayangan = (enableCermin && m3x3Bayangan)
            ? new Set(m3x3Bayangan.flat().map(String))
            : new Set();
        const setDigitTarikh = new Set((matriksTarikh?.grid || []).flat().map(String));
        const setHilangTarikh = new Set((matriksTarikh?.hilang || []).map(String));

        const pairBersebelahanTarikh = matriksTarikh ? this.ekstrakPairBersebelahan3x3(matriksTarikh.grid) : [];
        const setPairTarikh = new Set(pairBersebelahanTarikh);

        const top6_2D = hasil2D.slice(0, 6).map(item => (typeof item === 'string' ? item : item.nombor));
        const baki_2D = hasil2D.slice(6, 12).map(item => (typeof item === 'string' ? item : item.nombor));
        const top9_2D = hasil2D.slice(0, 9).map(item => (typeof item === 'string' ? item : item.nombor));

        const semuaKunci = new Set([...kunciUtama, ...kunciSekunder].map(String));
        const setHilang = new Set(missing.map(String));
        const setKunciUtama = new Set(kunciUtama.map(String));
        const lockStr = (lockDominan !== null && lockDominan !== undefined) ? String(lockDominan) : "";

        const drawPairTindihan = drawMinus7 ? drawMinus7.pairTindihan : [];
        const drawPairTeras = drawMinus7 ? drawMinus7.pairTeras : [];
        const setDrawTindihanNorm = new Set(drawPairTindihan.map(normkan));

        const daftarCalon = (str3D, sumberBonus = 0) => {
            if (!str3D || str3D.length !== 3) return;
            const norm = normkan(str3D);
            const digitArr = norm.split('');
            const digitUnik = new Set(digitArr);

            let skor = sumberBonus;

            const dalamTeras = setTerasLaluan.has(norm);
            const dalamBayangan = setBayanganLaluan.has(norm);
            const dalamTarikh = setTarikh.has(norm);
            const dalamKotakTarikh = setKotakTarikh3D.has(norm);
            const dalamNota = setNota.has(norm);
            const dalam4x4 = set4x4.has(norm);
            const penuhDalamTarikh = digitUnik.size === 3 && digitArr.every(d => setDigitTarikh.has(d));
            const adaHilangTarikh = digitArr.some(d => setHilangTarikh.has(d));

            // TIADA lagi triple-dipping: Hilang Tarikh tidak dikira dalam bilSumberCarta
            const bilSumberCarta =
                (dalamTeras ? 1 : 0) +
                (dalamBayangan ? 1 : 0) +
                (dalamTarikh ? 1 : 0) +
                (dalamNota ? 1 : 0) +
                (dalam4x4 ? 1 : 0);

            const adalahLaluanCarta = bilSumberCarta > 0 || penuhDalamTarikh;

            // 1. Pemberat Geometri Mengikut Mod Hari (Solo GD vs Multi-Operator)
            if (dalamTeras) skor += isSolo ? 2.5 : 2.5;
            if (dalamBayangan) skor += isSolo ? 2.0 : 2.5;
            if (dalamTarikh) skor += isSolo ? 5.5 : 3.5;
            if (dalamKotakTarikh) skor += isSolo ? 3.5 : 2.0;
            if (penuhDalamTarikh) skor += isSolo ? 4.0 : 1.5;
            if (dalamNota) skor += isSolo ? 2.5 : 4.0;
            if (dalam4x4) skor += isSolo ? 4.0 : 3.5;

            if (bilSumberCarta >= 2) skor += 2.5;
            if (bilSumberCarta >= 3) skor += 2.0;

            if (digitUnik.size === 3) {
                if (digitArr.every(d => setDigitTeras.has(d))) skor += 2.0;
                if (setDigitBayangan.size > 0 && digitArr.every(d => setDigitBayangan.has(d))) skor += 1.5;
            }

            // 2. Kawalan Hilang Tarikh & Bonus Pasangan 1D Aktif Paksi Tarikh
            if (adaHilangTarikh) {
                skor += isSolo ? -2.5 : 2.0;
            }
            if (paksi1D && digitUnik.has(String(paksi1D.paksi))) {
                const adaRakan1D = paksi1D.digitRakanAktif.some(r => digitUnik.has(String(r)));
                if (adaRakan1D) skor += isSolo ? 2.5 : 1.5;
            }

            // 3. Bonus No. Cabutan (-7) — Tinggi bila wujud penuh dalam Matriks Tarikh pada Solo GD
            let padanDrawTindihan = false;
            const drawPairYangPadan = new Set();
            if (drawPairTindihan.length > 0) {
                for (const p of drawPairTindihan) {
                    if (norm.includes(p[0]) && norm.includes(p[1])) {
                        skor += isSolo ? (penuhDalamTarikh ? 8.5 : 5.5) : 6.5;
                        padanDrawTindihan = true;
                        drawPairYangPadan.add(normkan(p));
                        break;
                    }
                }
            }
            if (!padanDrawTindihan && drawPairTeras.length > 0) {
                let bilTeras = 0;
                for (const p of drawPairTeras) {
                    if (norm.includes(p[0]) && norm.includes(p[1])) bilTeras++;
                }
                if (bilTeras > 0) skor += Math.min(bilTeras, 2) * 2.2;
            }

            // 4. Pemberat Digit Hilang & Kunci Tarikh DENGAN SILING (elak lambakan +12.0!)
            let bilHilang = 0;
            let bilKunciUtama = 0;
            let bonusKunci = 0;
            let bonusStreak = 0;

            digitUnik.forEach(d => {
                if (setHilang.has(d)) {
                    skor += 3.2;
                    bilHilang++;
                }
                if (streakHilang && streakHilang[Number(d)] >= 3) {
                    bonusStreak += 1.5;
                }
                if (setKunciUtama.has(d)) {
                    bonusKunci += 3.0;
                    bilKunciUtama++;
                } else if (semuaKunci.has(d)) {
                    bonusKunci += 1.5;
                }
            });

            // Siling Kunci: maks 6.0 (Solo GD) / 6.5 (Multi-Op)
            skor += Math.min(bonusKunci, isSolo ? 6.0 : 6.5);
            skor += Math.min(bonusStreak, 3.0);
            if (lockStr && digitUnik.has(lockStr)) skor += 2.0;
            if (bilHilang >= 2) skor += 1.5;
            if (bilHilang >= 1 && bilKunciUtama >= 1) skor += 1.0;

            // Bonus Pasangan Bayangan Dalaman (+5)
            if (digitUnik.size === 3 && this.adaPasanganPlus5(norm)) {
                skor += 2.0;
            }

            // 5. Sauh daripada Top 12 POD 2D (Anti double-dipping Draw -7)
            let padanTop6 = 0;
            for (const p2 of top6_2D) {
                if (padanDrawTindihan && (drawPairYangPadan.has(p2) || setDrawTindihanNorm.has(p2))) continue;
                if (norm.includes(p2[0]) && norm.includes(p2[1])) padanTop6++;
            }
            let padanBaki = 0;
            for (const p2 of baki_2D) {
                if (padanDrawTindihan && (drawPairYangPadan.has(p2) || setDrawTindihanNorm.has(p2))) continue;
                if (norm.includes(p2[0]) && norm.includes(p2[1])) padanBaki++;
            }
            if (padanTop6 > 0) skor += 4.5 + Math.min(padanTop6 - 1, 2) * 1.8;
            if (padanBaki > 0) skor += Math.min(padanBaki, 2) * 2.5;

            // 6. Momentum Trajektori sejarah
            if (trajektori && trajektori.skorDigit) {
                const jumlahTraj = digitArr.reduce((acc, d) => acc + (trajektori.skorDigit[Number(d)] || 0), 0);
                skor += Math.min(jumlahTraj * 0.85, 6.0);
            }

            if (digitUnik.size < 3) skor -= 8.0;

            const rekodSediaAda = petaSkor.get(norm);
            if (!rekodSediaAda || skor > rekodSediaAda.skor) {
                petaSkor.set(norm, {
                    nombor: norm,
                    norm,
                    skor: Number(skor.toFixed(2)),
                    isHotMatch: bilSumberCarta >= 2 || dalamKotakTarikh,
                    dariNota: dalamNota,
                    dalamKotakTarikh,
                    penuhDalamTarikh,
                    padanDrawTindihan,
                    adaHilangTarikh,
                    adalahLaluanCarta,
                    bilHilang,
                    bilUnik: digitUnik.size,
                    isGeometriTulen: false
                });
            }
        };

        // Langkah A: Semua laluan 24-arah, kotak 2x2 Matriks Tarikh, & kotak 4x4 (termasuk Induk x Sejuk)
        kandidatTeras.forEach(c => daftarCalon(c, 1.5));
        (kandidatBayangan || []).forEach(c => daftarCalon(c, 1.5));
        kandidatCartaTarikh.forEach(c => daftarCalon(c, isSolo ? 2.5 : 1.8));
        (kotakTarikh?.kandidat3D || []).forEach(c => daftarCalon(c, isSolo ? 2.5 : 1.5));
        (kandidatCartaNota || []).forEach(c => daftarCalon(c, isSolo ? 1.5 : 2.0));
        (kandidat4x4_3D || []).forEach(c => daftarCalon(c, 2.2));

        // Langkah B: Jambatan Pair Tarikh + Hilang Tarikh (aktif kuat pada Multi-Op, ringan pada Solo GD)
        if (setHilangTarikh.size > 0 && pairBersebelahanTarikh.length > 0) {
            pairBersebelahanTarikh.forEach(pair => {
                setHilangTarikh.forEach(ht => {
                    if (!pair.includes(ht)) daftarCalon(pair + ht, isSolo ? 0.5 : 2.0);
                });
            });
        }

        // Langkah C: Induk Pembayang
        if (indukBayangan) {
            const dUnik = [...new Set(indukBayangan.split(''))];
            if (dUnik.length === 3) {
                daftarCalon(dUnik.join(''), 2.5);
            } else if (dUnik.length === 4) {
                for (let i = 0; i < 4; i++) {
                    const trio = dUnik.filter((_, idx) => idx !== i).join('');
                    daftarCalon(trio, 2.0);
                }
            }
        }

        // Langkah D: Sintesis Top 9 2D + Digit Tarikh, Hilang, Kunci Utama
        const pengikatUtama = [...new Set([
            ...setHilang,
            ...setKunciUtama,
            ...setDigitTarikh,
            ...setDigitTeras
        ])];
        top9_2D.forEach(p2 => {
            pengikatUtama.forEach(d => {
                if (!p2.includes(d)) daftarCalon(p2 + d, 1.8);
            });
        });

        // Langkah E: Sintesis Pair Tindihan No. Cabutan (-7) dengan semua digit Matriks Tarikh (cth: 34 + 0/2/8/1/6)
        if (drawPairTindihan.length > 0) {
            const pengikatDraw = [...new Set([
                ...setDigitTarikh,
                ...setDigitTeras,
                ...setHilang,
                ...semuaKunci,
                ...drawMinus7.semuaDigit
            ])];
            drawPairTindihan.forEach(p => {
                pengikatDraw.forEach(d => {
                    if (!p.includes(d)) daftarCalon(p + d, 2.5);
                });
            });
        }

        const semuaSusun = Array.from(petaSkor.values()).sort((a, b) => b.skor - a.skor);

        // Kunci Slot Wajib Draw -7 (maks 2 slot Solo GD / 1 slot Multi-Op jika wujud penuh dalam Matriks Tarikh)
        const bilSlotWajibDraw = isSolo ? 2 : 1;
        const slotWajibDraw = semuaSusun
            .filter(x => x.padanDrawTindihan && x.penuhDalamTarikh && x.bilUnik === 3)
            .slice(0, bilSlotWajibDraw);

        // Hot 3D (Top 6): Solo GD -> maks 1 slot Hilang Tarikh (5/6 penuh Tarikh); Multi-Op -> maks 3 slot
        const hasil3DHot = this.tapisSlotPintar(semuaSusun, 6, {
            hadBiasa: 3,
            lockDigit: lockDominan,
            hadLock: 4,
            hadJurang: 12.0,
            maxHilangTarikh: isSolo ? 1 : 3,
            setHilangTarikh,
            slotWajibList: slotWajibDraw
        });

        const sudahDipakai = new Set(hasil3DHot.map(x => x.norm));
        const bakiUntukSolid = semuaSusun.filter(x => !sudahDipakai.has(x.norm));

        // Solid 3D (6 Set): 4 pelindung terkuat (maks 1 Hilang Tarikh pada Solo GD) + 2 Pelindung Geometri Tulen (0 Hilang)
        const calonGeometriTulen = bakiUntukSolid
            .filter(x => (x.adalahLaluanCarta || x.padanDrawTindihan) && x.bilHilang === 0 && x.bilUnik === 3 && (!isSolo || x.penuhDalamTarikh))
            .slice(0, 2)
            .map(x => ({ ...x, isGeometriTulen: true }));

        const setGeo = new Set(calonGeometriTulen.map(x => x.norm));
        const bakiSolid = this.tapisSlotPintar(
            bakiUntukSolid.filter(x => !setGeo.has(x.norm)),
            6 - calonGeometriTulen.length,
            {
                hadBiasa: 3,
                lockDigit: lockDominan,
                hadLock: 4,
                hadJurang: 10.0,
                maxHilangTarikh: isSolo ? 1 : 3,
                setHilangTarikh
            }
        );

        const hasil3DNormal = [...bakiSolid, ...calonGeometriTulen];

        return { hasil3DHot, hasil3DNormal };
    }

    // 20. susun4D() v3.4 — Kotak 2x2 Tarikh (❖) + Induk×Sejuk (▣) + Kuota Solo GD (maks 2 Hilang Tarikh) + Had Monopoli Ketat
    susun4D(
        operatorMode, tarikhObj, hasil3DHot, hasil3DNormal, hasil2D,
        missing, streakHilang, lockDominan, kunciUtama, kunciSekunder, jawa, bazi, m4x4,
        kotak4x4, m3x3Teras, m3x3Bayangan, matriksTarikh, kotakTarikh, setLaluanTarikh, paksi1D, modHari, trajektori,
        cartaNota = null, enableCermin = true, drawMinus7 = null,
        mirrorMode = "INDEX_PLUS5", indukBayangan = null,
        enableHeatTegak = true, matriksKedudukan = null, heatPairsMap = null
    ) {
        const peta4D = new Map();
        const isSolo = modHari.isSoloGD;

        const semuaKunci = new Set([...kunciUtama, ...kunciSekunder].map(String));
        const setHilang = new Set(missing.map(String));
        const setKunciUtama = new Set(kunciUtama.map(String));
        const setDigitTeras = new Set((m3x3Teras || []).flat().map(String));
        const setDigitBayangan = (enableCermin && m3x3Bayangan)
            ? new Set(m3x3Bayangan.flat().map(String))
            : new Set();
        const setDigitTarikh = new Set((matriksTarikh?.grid || []).flat().map(String));
        const setHilangTarikh = new Set((matriksTarikh?.hilang || []).map(String));
        const setKotakTarikh = kotakTarikh ? kotakTarikh.setKotakTarikh : new Set();

        const setNotaUtama = cartaNota ? new Set(cartaNota.gridUtama.flat().map(String)) : null;
        const setNotaBayangan = (cartaNota && enableCermin)
            ? new Set(cartaNota.gridBayangan.flat().map(String))
            : null;

        const setKotakPanasSejuk = kotak4x4 ? kotak4x4.setKotakPanasSejuk : new Set();
        const setIndukSejuk = kotak4x4 ? kotak4x4.setIndukSejuk : new Set();
        const setKotakSemua = kotak4x4 ? kotak4x4.setKotakSemua : new Set();

        const drawPairTindihan = drawMinus7 ? drawMinus7.pairTindihan : [];
        const drawPairTeras = drawMinus7 ? drawMinus7.pairTeras : [];

        const hari = tarikhObj.getDay();
        const semakNisbahToto = (str4) => {
            let ganjil = 0;
            str4.split('').forEach(ch => { if (Number(ch) % 2 !== 0) ganjil++; });
            if (hari === 6) return ganjil === 2 || ganjil === 3;
            return ganjil >= 1 && ganjil <= 3;
        };

        const kiraGugusanTarikh = (norm4) => {
            if (!setLaluanTarikh || setLaluanTarikh.size === 0) return 0;
            const arr = norm4.split('');
            const subUnik = new Set();
            for (let i = 0; i < 4; i++) {
                subUnik.add(arr.filter((_, idx) => idx !== i).join(''));
            }
            let bil = 0;
            subUnik.forEach(s3 => {
                if (setLaluanTarikh.has(s3)) bil++;
            });
            return bil;
        };

        const daftar4D = (str4, bonusAsal = 0) => {
            if (!str4 || str4.length !== 4) return;
            const norm = str4.split('').sort().join('');
            if (operatorMode === "TOTO" && !semakNisbahToto(norm)) return;

            const digitArr = norm.split('');
            const digitUnik = new Set(digitArr);
            if (digitUnik.size < 4) return;

            let skor = bonusAsal;

            // Siling Kunci Utama & Sekunder (maks 7.5)
            let bilHilang = 0;
            let bonusKunci = 0;
            let bonusStreak = 0;
            digitUnik.forEach(d => {
                if (setHilang.has(d)) {
                    skor += operatorMode === "GDLOTTO" ? 3.5 : 4.5;
                    bilHilang++;
                }
                if (streakHilang && streakHilang[Number(d)] >= 3) {
                    bonusStreak += 1.5;
                }
                if (setKunciUtama.has(d)) bonusKunci += 3.0;
                else if (semuaKunci.has(d)) bonusKunci += 1.5;
            });

            skor += Math.min(bonusKunci, 7.5);
            skor += Math.min(bonusStreak, 3.5);
            if (norm.includes(String(lockDominan))) skor += 2.5;
            if (bilHilang >= 2) skor += 1.8;
            skor += 1.5;

            // Bayangan Dalaman (+5, Double +5, & Cermin 9)
            const bilPlus5 = this.kiraPasanganPlus5(norm);
            const punyaPlus5 = bilPlus5 >= 1;
            const punyaCermin9 = this.adaPasanganCermin9(norm);
            if (punyaPlus5) {
                skor += 5.5;
                if (bilPlus5 >= 2) skor += 2.5;
                if (punyaCermin9) skor += 1.5;
            } else if (punyaCermin9) {
                skor += 2.5;
            }

            // Bonus Pasangan 1D Aktif Paksi Tarikh
            if (paksi1D && digitUnik.has(String(paksi1D.paksi))) {
                const adaRakan1D = paksi1D.digitRakanAktif.some(r => digitUnik.has(String(r)));
                if (adaRakan1D) skor += isSolo ? 2.5 : 1.5;
            }

            // Mean Sum 17.7 + Keseimbangan 50/50 (2G 2E)
            const jumlahDigit = digitArr.reduce((acc, ch) => acc + Number(ch), 0);
            if (enableHeatTegak) {
                if (jumlahDigit >= 14 && jumlahDigit <= 22) skor += 3.0;
                else if (jumlahDigit >= 11 && jumlahDigit <= 25) skor += 1.5;
                else if (jumlahDigit < 8 || jumlahDigit > 29) skor -= 2.0;

                const bilGanjil = digitArr.filter(ch => Number(ch) % 2 !== 0).length;
                if (bilGanjil === 2) skor += 1.5;
            }

            // Teras & Bayangan 3x3
            const padanTeras = digitArr.filter(ch => setDigitTeras.has(ch)).length;
            if (padanTeras === 4) skor += 2.5;
            else if (padanTeras === 3) skor += 1.2;

            if (setDigitBayangan.size > 0) {
                const padanBayangan = digitArr.filter(ch => setDigitBayangan.has(ch)).length;
                if (padanBayangan === 4) skor += 2.0;
                else if (padanBayangan === 3) skor += 1.0;
            }

            // Matriks Tarikh Baru: Penuh 4/4, Gugusan Rapat, & Kotak 2x2 Tarikh (❖)
            const bilGugusanTarikh = kiraGugusanTarikh(norm);
            const adaHilangTarikh = digitArr.some(ch => setHilangTarikh.has(ch));
            const padanTarikhDigit = digitArr.filter(ch => setDigitTarikh.has(ch)).length;
            const dariKotakTarikh = setKotakTarikh.has(norm);

            if (padanTarikhDigit === 4) skor += isSolo ? 5.5 : 2.5;
            if (dariKotakTarikh) skor += isSolo ? 6.0 : 3.5;
            if (bilGugusanTarikh >= 2) skor += isSolo ? 4.5 : 3.5;
            else if (bilGugusanTarikh === 1) skor += 1.5;

            if (adaHilangTarikh) {
                skor += isSolo ? -3.0 : (padanTarikhDigit === 3 ? 2.5 : 0);
            }

            // Kotak 2x2 Matriks 4x4 (Panas×Sejuk & Induk×Sejuk ▣)
            const dariKotak4x4 = setKotakPanasSejuk.has(norm) || setIndukSejuk.has(norm);
            if (setKotakPanasSejuk.has(norm)) skor += 5.5;
            else if (setIndukSejuk.has(norm)) skor += 4.5;
            else if (setKotakSemua.has(norm)) skor += 2.0;

            // Bonus No. Cabutan (-7)
            let padanDrawTindihan = false;
            if (drawPairTindihan.length > 0) {
                for (const p of drawPairTindihan) {
                    if (norm.includes(p[0]) && norm.includes(p[1])) {
                        skor += isSolo ? 8.5 : 6.5;
                        padanDrawTindihan = true;
                        break;
                    }
                }
            }
            if (!padanDrawTindihan && drawPairTeras.length > 0) {
                for (const p of drawPairTeras) {
                    if (norm.includes(p[0]) && norm.includes(p[1])) {
                        skor += 2.5;
                        break;
                    }
                }
            }

            // Padanan 3D Hot & Solid
            hasil3DHot.forEach((h3, i) => {
                if (h3.norm.split('').every(ch => norm.includes(ch))) {
                    skor += (6 - i) * 1.5 + 4.5;
                }
            });
            hasil3DNormal.forEach((s3) => {
                if (s3.norm.split('').every(ch => norm.includes(ch))) {
                    skor += s3.isGeometriTulen ? 4.0 : 2.8;
                }
            });

            // Carta ±7 Buku Nota (sederhana pada Solo GD supaya tidak kalahkan Matriks Tarikh)
            if (setNotaUtama) {
                const padanUtama = digitArr.filter(ch => setNotaUtama.has(ch)).length;
                const padanBayangan = setNotaBayangan
                    ? digitArr.filter(ch => setNotaBayangan.has(ch)).length
                    : 0;
                if (padanUtama === 4 || padanBayangan === 4) skor += isSolo ? 4.0 : 5.5;
                else if (padanUtama >= 3 || padanBayangan >= 3) skor += isSolo ? 2.0 : 2.8;
            }

            const rekod = peta4D.get(norm);
            if (!rekod || skor > rekod.skor) {
                peta4D.set(norm, {
                    nombor: norm,
                    skor: Number(skor.toFixed(2)),
                    jumlahDigit,
                    padanDrawTindihan,
                    adaBayanganDalaman: punyaPlus5,
                    dariKotak4x4,
                    dariKotakTarikh
                });
            }
        };

        // 1. Gabung Hot 3D & Solid 3D dengan pengikat utama + Auto-Pelengkap Bayangan Dalaman
        const pengikat4 = [...new Set([
            ...missing,
            ...(isSolo ? [] : (matriksTarikh?.hilang || [])),
            ...kunciUtama,
            ...kunciSekunder,
            ...bazi.digit,
            jawa.digitJawa1,
            jawa.paksiTengah,
            ...(matriksTarikh ? matriksTarikh.grid.flat() : []),
            ...(trajektori ? trajektori.panas : []),
            ...(drawMinus7 ? drawMinus7.semuaDigit : [])
        ])].map(String);

        [...hasil3DHot, ...hasil3DNormal].forEach((item3, idx) => {
            const bonus3 = idx < 6 ? 5.5 : (item3.isGeometriTulen ? 4.0 : 3.2);
            const terasStr = item3.norm;
            const digitTeras = [...new Set(terasStr.split('').map(Number))];
            const terasSudahPlus5 = this.adaPasanganPlus5(terasStr);

            pengikat4.forEach(d => daftar4D(terasStr + d, bonus3));

            digitTeras.forEach(d => {
                const pelengkapPlus5 = String(this.indeksPlus5(d));
                if (!terasStr.includes(pelengkapPlus5)) {
                    daftar4D(terasStr + pelengkapPlus5, bonus3 + 2.2);
                }
            });

            if (terasSudahPlus5) {
                digitTeras.forEach(d => {
                    const cermin9 = String(9 - d);
                    const loShu = String(d === 0 ? 5 : (d === 5 ? 0 : 10 - d));
                    if (!terasStr.includes(cermin9)) daftar4D(terasStr + cermin9, bonus3 + 1.8);
                    if (!terasStr.includes(loShu)) daftar4D(terasStr + loShu, bonus3 + 1.5);
                });
            }
        });

        // 2. Kotak 2x2 Matriks Tarikh (❖) & Kotak Matriks 4x4 (▣)
        if (kotakTarikh && kotakTarikh.kotak4D) {
            kotakTarikh.kotak4D.forEach(k => daftar4D(k.nombor, isSolo ? 5.0 : 3.0));
        }
        if (kotak4x4 && kotak4x4.kotak4D) {
            kotak4x4.kotak4D.forEach(k => {
                daftar4D(k.nombor, k.isPanasSejuk ? 4.5 : (k.isIndukSejuk ? 4.0 : 2.5));
            });
        }

        // 3. Baris 2 Matriks 4x4 (Jawa + BaZi), Bayangan & Induk Pembayang
        const barisJawaBazi = m4x4[1].join('');
        daftar4D(barisJawaBazi, 4.5);
        if (enableCermin) {
            daftar4D(m4x4[1].map(v => this.bayanganDigit(v, mirrorMode)).join(''), 3.5);
            if (indukBayangan) daftar4D(indukBayangan, 4.0);
        }

        // 4. Cantuman silang Top 9 2D
        const top2 = hasil2D.slice(0, 9).map(x => x.nombor);
        for (let i = 0; i < top2.length; i++) {
            for (let j = i + 1; j < top2.length; j++) {
                daftar4D(top2[i] + top2[j], 3.2);
            }
        }

        // 5. Binaan terus daripada Carta ±7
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
                [...missing, ...kunciUtama].forEach(d => daftar4D(b3 + String(d), 3.0));
            });
        }

        let senaraiCalon = Array.from(peta4D.values())
            .sort((a, b) => b.skor - a.skor)
            .slice(0, 50);

        if (enableHeatTegak && matriksKedudukan) {
            senaraiCalon = senaraiCalon.map(item => {
                const infoTegak = this.susunTegak4D(
                    item.nombor,
                    matriksKedudukan,
                    heatPairsMap || new Map(),
                    operatorMode
                );
                const bonusHeat = Math.min(infoTegak.pairPanasPadan.length * 2.2, 4.5);
                return {
                    ...item,
                    skor: Number((item.skor + bonusHeat).toFixed(2)),
                    tegak: infoTegak.tegak,
                    pairPanasPadan: infoTegak.pairPanasPadan
                };
            }).sort((a, b) => b.skor - a.skor);
        }

        // Saringan Pintar Top 10 4D: Solo GD -> maks 2 Hilang Tarikh & maks 4 biasa / 5 Lock (jurang <= 18)
        return this.tapisSlotPintar(senaraiCalon, 10, {
            hadBiasa: isSolo ? 4 : 5,
            lockDigit: lockDominan,
            hadLock: isSolo ? 5 : 6,
            hadJurang: isSolo ? 18.0 : 12.0,
            maxHilangTarikh: isSolo ? 2 : 4,
            setHilangTarikh
        });
    }

    // 20B. Penjanaan 4D Kembar / Twin Pelindung (Top 4 — turut hormati Mod Solo GD & ulangan Matriks 4x4)
    susun4DKembar(
        operatorMode, hasil3DHot, hasil3DNormal, missing, streakHilang, lockDominan,
        kunciUtama, bazi, m4x4, matriksTarikh, modHari, m3x3Teras, m3x3Bayangan, cartaNota,
        enableCermin, drawMinus7, enableHeatTegak, matriksKedudukan, heatPairsMap
    ) {
        const petaKembar = new Map();
        const isSolo = modHari.isSoloGD;
        const setHilang = new Set(missing.map(String));
        const setKunciUtama = new Set(kunciUtama.map(String));
        const setBazi = new Set((bazi?.digit || []).map(String));
        const setHilangTarikh = new Set((matriksTarikh?.hilang || []).map(String));
        const setDigitTarikh = new Set((matriksTarikh?.grid || []).flat().map(String));
        const lockStr = (lockDominan !== null && lockDominan !== undefined) ? String(lockDominan) : "";

        const senaraiGridAktif = [m3x3Teras, m4x4];
        if (enableCermin && m3x3Bayangan) senaraiGridAktif.push(m3x3Bayangan);
        if (cartaNota) {
            senaraiGridAktif.push(cartaNota.gridUtama);
            if (enableCermin) senaraiGridAktif.push(cartaNota.gridBayangan);
        }
        const setUlangCarta = this.kesanDigitBerulangCarta(senaraiGridAktif);
        const setUlangDraw = new Set(drawMinus7?.digitUlangDraw || []);
        const drawPairTindihan = drawMinus7 ? drawMinus7.pairTindihan : [];

        const kiraFreqGrid = (g) => {
            const f = {};
            if (g) g.flat().forEach(v => { f[String(v)] = (f[String(v)] || 0) + 1; });
            return f;
        };
        const freqNotaUtama = cartaNota ? kiraFreqGrid(cartaNota.gridUtama) : null;
        const freqNotaBayangan = (cartaNota && enableCermin) ? kiraFreqGrid(cartaNota.gridBayangan) : null;

        const semakPenuhNota = (norm4, freqMap) => {
            if (!freqMap) return false;
            const perlu = {};
            norm4.split('').forEach(ch => { perlu[ch] = (perlu[ch] || 0) + 1; });
            return Object.entries(perlu).every(([d, bil]) => (freqMap[d] || 0) >= bil);
        };

        const semua3D = [...hasil3DHot, ...hasil3DNormal];
        semua3D.forEach((item3, idx) => {
            const dUnik = [...new Set(item3.norm.split(''))];
            if (dUnik.length !== 3) return;

            const penuhTarikh = dUnik.every(d => setDigitTarikh.has(d));

            dUnik.forEach(dup => {
                const norm = (item3.norm + dup).split('').sort().join('');
                let skor = item3.skor * 0.65 + (idx < 6 ? 6.0 : 3.5);
                if (isSolo && penuhTarikh) skor += 4.0;
                if (isSolo && dUnik.some(d => setHilangTarikh.has(d))) skor -= 3.5;

                const sebabKembar = [];
                if (setHilang.has(dup)) { skor += 3.0; sebabKembar.push("Hilang"); }
                if (dup === lockStr) { skor += 2.5; sebabKembar.push("Lock"); }
                if (setKunciUtama.has(dup)) { skor += 3.0; sebabKembar.push("Kunci"); }
                if (setBazi.has(dup)) { skor += 2.5; sebabKembar.push("BaZi"); }
                if (!isSolo && setHilangTarikh.has(dup)) { skor += 2.0; sebabKembar.push("H.Tarikh"); }
                if (streakHilang && streakHilang[Number(dup)] >= 3) { skor += 2.0; sebabKembar.push("Streak"); }
                if (setUlangCarta.has(dup)) { skor += 4.0; sebabKembar.push("Ulang Carta"); }
                if (setUlangDraw.has(dup)) { skor += 3.5; sebabKembar.push("Ulang Draw"); }

                const pairKembar = dup + dup;
                if (heatPairsMap && heatPairsMap.has(pairKembar)) {
                    const freq = heatPairsMap.get(pairKembar);
                    skor += freq >= 40 ? 5.0 : 2.5;
                    sebabKembar.push(`Heat ${pairKembar}`);
                }

                const punyaPlus5 = this.adaPasanganPlus5(norm);
                if (punyaPlus5) skor += 4.0;
                if (this.adaPasanganCermin9(norm)) skor += 1.5;

                let padanDrawTindihan = false;
                for (const p of drawPairTindihan) {
                    if (norm.includes(p[0]) && norm.includes(p[1])) {
                        skor += 5.5;
                        padanDrawTindihan = true;
                        break;
                    }
                }

                if (semakPenuhNota(norm, freqNotaUtama) || semakPenuhNota(norm, freqNotaBayangan)) {
                    skor += 3.5;
                }

                const jumlahDigit = norm.split('').reduce((acc, ch) => acc + Number(ch), 0);
                if (jumlahDigit >= 12 && jumlahDigit <= 22) skor += 2.0;

                const rekod = petaKembar.get(norm);
                if (!rekod || skor > rekod.skor) {
                    petaKembar.set(norm, {
                        nombor: norm,
                        skor: Number(skor.toFixed(2)),
                        jumlahDigit,
                        terasAsal: item3.norm,
                        digitKembar: dup,
                        sebabKembar,
                        padanDrawTindihan,
                        adaBayanganDalaman: punyaPlus5
                    });
                }
            });
        });

        let senaraiKembar = Array.from(petaKembar.values())
            .sort((a, b) => b.skor - a.skor)
            .slice(0, 20);

        if (enableHeatTegak && matriksKedudukan) {
            senaraiKembar = senaraiKembar.map(item => {
                const infoTegak = this.susunTegak4D(
                    item.nombor,
                    matriksKedudukan,
                    heatPairsMap || new Map(),
                    operatorMode
                );
                const bonusHeat = Math.min(infoTegak.pairPanasPadan.length * 2.0, 4.0);
                return {
                    ...item,
                    skor: Number((item.skor + bonusHeat).toFixed(2)),
                    tegak: infoTegak.tegak,
                    pairPanasPadan: infoTegak.pairPanasPadan
                };
            }).sort((a, b) => b.skor - a.skor);
        }

        // Ambil 4 set kembar terbaik daripada 4 teras 3D berbeza (maks 1 Hilang Tarikh pada Solo GD)
        const hasilTop4 = [];
        const terasDipakai = new Set();
        let bilHT = 0;

        for (const item of senaraiKembar) {
            if (hasilTop4.length >= 4) break;
            if (terasDipakai.has(item.terasAsal)) continue;
            const adaHT = item.nombor.split('').some(ch => setHilangTarikh.has(ch));
            if (isSolo && adaHT && bilHT >= 1) continue;

            hasilTop4.push(item);
            terasDipakai.add(item.terasAsal);
            if (adaHT) bilHT++;
        }
        return hasilTop4;
    }

    // 21. Fungsi Induk jana()
    jana({
        operatorMode = "GDLOTTO",
        mirrorMode = "INDEX_PLUS5",
        noInduk = "0194",
        drawDate = "",
        drawNoRaw = "",
        historyRaw = "",
        heatPairsRaw = "",
        enableCermin = true,
        enableCartaPlusMinus7 = true,
        enableDrawMinus7 = true,
        enableHeatTegak = true
    }) {
        const bersihInduk = (noInduk || "").replace(/\D/g, "").padStart(4, "0").slice(0, 4);
        const tarikhObj = this.parseTarikh(drawDate);
        const modHari = this.tentukanModHari(tarikhObj, operatorMode);
        const historyArr = this.ekstrakSejarah(historyRaw);
        const infoCermin = this.dapatkanInfoCermin(mirrorMode);
        const indukBayangan = enableCermin ? this.cerminkanString(bersihInduk, mirrorMode) : null;

        const drawEfektif = (operatorMode === "GDLOTTO" && !drawNoRaw.trim())
            ? this.kiraNoCabutanGD(tarikhObj)
            : drawNoRaw;

        const heatPairsMap = enableHeatTegak ? this.parseHeatPairs(heatPairsRaw) : new Map();
        const matriksKedudukan = enableHeatTegak
            ? this.binaMatriksKedudukan(bersihInduk, historyArr, operatorMode)
            : null;

        const jawa = this.dapatkanKalendarJawa(tarikhObj);
        const bazi = this.dapatkanElemenBazi(tarikhObj);
        const { utama: kunciUtama, sekunder: kunciSekunder } = this.kiraKunciTarikhUtamaSekunder(tarikhObj);
        const matriksTarikh = this.binaMatriksTarikh(tarikhObj);
        const paksi1D = this.analisisPaksi1D(matriksTarikh);
        const kotakTarikh = this.ekstrakKotakTarikh(matriksTarikh.grid);
        const cartaNota = enableCartaPlusMinus7 ? this.binaCartaPlusMinus7(tarikhObj, mirrorMode) : null;
        const drawMinus7 = enableDrawMinus7 ? this.kiraFormulaDrawMinus7(drawEfektif) : null;

        const { senaraiPodium, missing, streakHilang, tekananTinggi, lockDominan } = this.kesanNomborKunciLock(
            bersihInduk, historyArr, kunciUtama, bazi, matriksTarikh.hilang, cartaNota, modHari.isSoloGD
        );

        const trajektori = this.kiraTrajektori(bersihInduk, historyArr, operatorMode);
        const m4x4 = this.binaMatrix4x4Dinamik(bersihInduk, jawa, bazi, trajektori);
        const kotak4x4 = this.ekstrakKotak4x4(m4x4);
        const { grid: m3x3Teras, bayangan: m3x3Bayangan } = this.binaTeras3x3(bersihInduk, jawa, bazi, kunciUtama, mirrorMode);
        const vektor2D = this.kiraVektorKoordinatGD(bersihInduk, historyArr, enableCermin, mirrorMode);

        const hasil2D = this.jana2D(
            vektor2D, missing, streakHilang, kunciUtama, kunciSekunder, trajektori,
            matriksTarikh, paksi1D, modHari, cartaNota, enableCermin, drawMinus7, heatPairsMap
        );

        const kandidatTeras = this.ekstrakLaluan3D(m3x3Teras);
        const kandidatBayangan = enableCermin ? this.ekstrakLaluan3D(m3x3Bayangan) : [];
        const kandidatCartaTarikh = this.ekstrakLaluan3D(matriksTarikh.grid);
        const setLaluanTarikh = new Set(kandidatCartaTarikh.map(s => s.split('').sort().join('')));
        const kandidatCartaNota = cartaNota
            ? [
                ...this.ekstrakLaluan3D(cartaNota.gridUtama),
                ...(enableCermin ? this.ekstrakLaluan3D(cartaNota.gridBayangan) : [])
              ]
            : [];

        const { hasil3DHot, hasil3DNormal } = this.susun3D(
            kandidatTeras,
            kandidatBayangan,
            kandidatCartaTarikh,
            kotakTarikh,
            kandidatCartaNota,
            kotak4x4.kandidat3D,
            hasil2D,
            missing,
            streakHilang,
            lockDominan,
            kunciUtama,
            kunciSekunder,
            m3x3Teras,
            m3x3Bayangan,
            matriksTarikh,
            paksi1D,
            modHari,
            enableCermin,
            trajektori,
            drawMinus7,
            indukBayangan
        );

        const hasil4D = this.susun4D(
            operatorMode,
            tarikhObj,
            hasil3DHot,
            hasil3DNormal,
            hasil2D,
            missing,
            streakHilang,
            lockDominan,
            kunciUtama,
            kunciSekunder,
            jawa,
            bazi,
            m4x4,
            kotak4x4,
            m3x3Teras,
            m3x3Bayangan,
            matriksTarikh,
            kotakTarikh,
            setLaluanTarikh,
            paksi1D,
            modHari,
            trajektori,
            cartaNota,
            enableCermin,
            drawMinus7,
            mirrorMode,
            indukBayangan,
            enableHeatTegak,
            matriksKedudukan,
            heatPairsMap
        );

        const hasil4DKembar = this.susun4DKembar(
            operatorMode,
            hasil3DHot,
            hasil3DNormal,
            missing,
            streakHilang,
            lockDominan,
            kunciUtama,
            bazi,
            m4x4,
            matriksTarikh,
            modHari,
            m3x3Teras,
            m3x3Bayangan,
            cartaNota,
            enableCermin,
            drawMinus7,
            enableHeatTegak,
            matriksKedudukan,
            heatPairsMap
        );

        return {
            operatorMode,
            mirrorMode,
            infoCermin,
            indukBayangan,
            tarikhObj,
            modHari,
            paksi1D,
            noInduk: bersihInduk,
            senaraiPodium,
            enableCermin,
            enableCartaPlusMinus7,
            enableDrawMinus7,
            enableHeatTegak,
            drawMinus7,
            jawa,
            bazi,
            kunciUtama,
            kunciSekunder,
            missing,
            streakHilang,
            tekananTinggi,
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
            hasil4DKembar,
            pod: {
                duaD: hasil2D.slice(0, 3).map(x => x.nombor),
                tigaD: hasil3DHot.slice(0, 4).map(x => x.nombor),
                empatD: hasil4D.length
                    ? (hasil4D[0].tegak ? `${hasil4D[0].nombor} (Tegak: ${hasil4D[0].tegak})` : hasil4D[0].nombor)
                    : "-",
                kembar: hasil4DKembar.slice(0, 2).map(x => (x.tegak ? `${x.nombor}➔${x.tegak}` : x.nombor))
            }
        };
    }
}

// === PENGURUS SIMPANAN KEKAL (LOCALSTORAGE) & ANTARA MUKA ===
const enjin = new EnjinDwiCartaToto();
const STORAGE_KEY = "enjin_dwi_carta_simpanan_v3";

const DATA_LALAI = {
    operatorAktif: "GDLOTTO",
    mirrorMode: "INDEX_PLUS5",
    enableCermin: true,
    enableCartaPlusMinus7: true,
    enableDrawMinus7: true,
    enableHeatTegak: true,
    dataOperator: {
        GDLOTTO: {
            noInduk: "0194",
            drawNo: "",
            history: "2834\n4030\n0953\n2587\n5370\n5983\n0855\n0686\n4667\n4765\n9746",
            heatPairs: "18:54, 33:49, 83:43, 46:40, 03:40, 05:40, 23:39, 89:39, 07:38, 69:37, 16:36, 61:36, 13:45, 17:44, 11:44"
        },
        TOTO: {
            noInduk: "0198",
            drawNo: "6226/26",
            history: "3890\n0031\n7859\n8309\n1743\n7256\n9675\n0997",
            heatPairs: ""
        }
    }
};

const PALET_WARNA = [
    "#d9534f", "#3b82f6", "#22a06b", "#f59e0b", "#8b5cf6", "#0ea5e9",
    "#ec4899", "#14b8a6", "#ea580c", "#6366f1", "#84cc16", "#64748b"
];

let simpanan = muatSimpanan();
let operatorSemasa = simpanan.operatorAktif || "GDLOTTO";
let keputusanSemasa = null;
let nyalaanAktif = new Map();

function salinObj(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function muatSimpanan() {
    try {
        const mentah = localStorage.getItem(STORAGE_KEY);
        if (!mentah) return salinObj(DATA_LALAI);
        const parsed = JSON.parse(mentah);
        return {
            ...salinObj(DATA_LALAI),
            ...parsed,
            dataOperator: {
                GDLOTTO: { ...DATA_LALAI.dataOperator.GDLOTTO, ...(parsed.dataOperator?.GDLOTTO || {}) },
                TOTO: { ...DATA_LALAI.dataOperator.TOTO, ...(parsed.dataOperator?.TOTO || {}) }
            }
        };
    } catch (e) {
        return salinObj(DATA_LALAI);
    }
}

function tulisSimpanan(notaRingkas = null) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(simpanan));
        kemasKiniBadgeSimpanan(notaRingkas);
    } catch (e) {
        const el = document.getElementById("statusSimpan");
        if (el) el.textContent = "Mod Pelayar Terhad (Simpanan Sementara)";
    }
}

function kemasKiniBadgeSimpanan(notaRingkas = null) {
    const el = document.getElementById("statusSimpan");
    if (!el) return;
    const bil = enjin.ekstrakSejarah(document.getElementById("historyInput").value).length;
    const labelOp = operatorSemasa === "GDLOTTO" ? "GD" : "Toto";
    el.textContent = notaRingkas
        ? `${notaRingkas} (${labelOp}: ${bil} rekod)`
        : `Tersimpan Kekal · ${labelOp}: ${bil} rekod sejarah`;
}

function simpanBorangKeMemori(opTarget = operatorSemasa, nota = null) {
    const rec = simpanan.dataOperator[opTarget];
    if (rec) {
        rec.noInduk = document.getElementById("noInduk").value.trim();
        rec.drawNo = document.getElementById("drawNoInput").value.trim();
        rec.history = document.getElementById("historyInput").value;
        rec.heatPairs = document.getElementById("heatPairsInput").value.trim();
    }
    simpanan.operatorAktif = document.getElementById("operatorMode").value;
    simpanan.mirrorMode = document.getElementById("mirrorMode").value;
    simpanan.enableCermin = document.getElementById("enableCermin").checked;
    simpanan.enableCartaPlusMinus7 = document.getElementById("enableCartaPlusMinus7").checked;
    simpanan.enableDrawMinus7 = document.getElementById("enableDrawMinus7").checked;
    simpanan.enableHeatTegak = document.getElementById("enableHeatTegak").checked;
    tulisSimpanan(nota);
}

function muatOperatorKeBorang(op) {
    operatorSemasa = op;
    const rec = simpanan.dataOperator[op] || DATA_LALAI.dataOperator.GDLOTTO;
    document.getElementById("noInduk").value = rec.noInduk || "";
    document.getElementById("historyInput").value = rec.history || "";
    document.getElementById("heatPairsInput").value = rec.heatPairs || "";

    const labelDraw = document.getElementById("labelDrawNo");
    if (op === "GDLOTTO") {
        if (labelDraw) labelDraw.textContent = "No. Cabutan GD (Auto Ikut Tarikh):";
        kemasKiniAutoDrawGD();
    } else {
        if (labelDraw) labelDraw.textContent = "No. Cabutan Sports Toto (Simpanan Kekal):";
        document.getElementById("drawNoInput").value = rec.drawNo || "";
    }
    kemasKiniBadgeSimpanan();
}

function kemasKiniAutoDrawGD() {
    if (document.getElementById("operatorMode").value !== "GDLOTTO") return;
    const tarikhObj = enjin.parseTarikh(document.getElementById("drawDate").value);
    document.getElementById("drawNoInput").value = enjin.kiraNoCabutanGD(tarikhObj);
}

function tetapkanTarikhHariIni(elDate) {
    if (!elDate) return;
    const sekarang = new Date();
    const yyyy = sekarang.getFullYear();
    const mm = String(sekarang.getMonth() + 1).padStart(2, '0');
    const dd = String(sekarang.getDate()).padStart(2, '0');
    elDate.value = elDate.type === 'date' ? `${yyyy}-${mm}-${dd}` : `${dd}/${mm}/${yyyy}`;
}

function rekodPodiumBaru() {
    const p1 = document.getElementById("baru1st").value.replace(/\D/g, "");
    const p2 = document.getElementById("baru2nd").value.replace(/\D/g, "");
    const p3 = document.getElementById("baru3rd").value.replace(/\D/g, "");

    if (p1.length !== 4) {
        alert("Sila masukkan sekurang-kurangnya 1st Prize 4 digit (cth: 0194).");
        return;
    }
    if ((p2 && p2.length !== 4) || (p3 && p3.length !== 4)) {
        alert("2nd dan 3rd Prize mestilah tepat 4 digit jika diisi.");
        return;
    }

    const indukLama = document.getElementById("noInduk").value.replace(/\D/g, "");
    const sejarahLama = enjin.ekstrakSejarah(document.getElementById("historyInput").value);

    const senaraiBaru = [];
    if (p2) senaraiBaru.push(p2);
    if (p3) senaraiBaru.push(p3);
    if (indukLama.length === 4 && indukLama !== p1) senaraiBaru.push(indukLama);
    senaraiBaru.push(...sejarahLama);

    document.getElementById("noInduk").value = p1;
    document.getElementById("historyInput").value = senaraiBaru.slice(0, 120).join("\n");

    document.getElementById("baru1st").value = "";
    document.getElementById("baru2nd").value = "";
    document.getElementById("baru3rd").value = "";

    simpanBorangKeMemori(operatorSemasa, "✓ Podium baru direkod");
    kemasKiniLangsungJikaAktif();
}

function eksportSandaran() {
    simpanBorangKeMemori(operatorSemasa);
    const teks = JSON.stringify(simpanan);
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(teks).then(() => {
            kemasKiniBadgeSimpanan("✓ Sandaran disalin");
            alert("Sandaran penuh (GD + Toto + Heat Wall) telah disalin ke clipboard. Simpan di Notes/WhatsApp.");
        }).catch(() => {
            prompt("Salin teks sandaran di bawah:", teks);
        });
    } else {
        prompt("Salin teks sandaran di bawah:", teks);
    }
}

function importSandaran() {
    const mentah = prompt("Tampal teks sandaran JSON yang dieksport sebelum ini:");
    if (!mentah || !mentah.trim()) return;
    try {
        const parsed = JSON.parse(mentah.trim());
        if (!parsed.dataOperator) throw new Error("Format tidak sah");
        simpanan = {
            ...salinObj(DATA_LALAI),
            ...parsed,
            dataOperator: {
                GDLOTTO: { ...DATA_LALAI.dataOperator.GDLOTTO, ...(parsed.dataOperator.GDLOTTO || {}) },
                TOTO: { ...DATA_LALAI.dataOperator.TOTO, ...(parsed.dataOperator.TOTO || {}) }
            }
        };
        document.getElementById("operatorMode").value = simpanan.operatorAktif || "GDLOTTO";
        document.getElementById("mirrorMode").value = simpanan.mirrorMode || "INDEX_PLUS5";
        document.getElementById("enableCermin").checked = simpanan.enableCermin !== false;
        document.getElementById("enableCartaPlusMinus7").checked = simpanan.enableCartaPlusMinus7 !== false;
        document.getElementById("enableDrawMinus7").checked = simpanan.enableDrawMinus7 !== false;
        document.getElementById("enableHeatTegak").checked = simpanan.enableHeatTegak !== false;
        selarasStatusDropdownCermin();
        muatOperatorKeBorang(document.getElementById("operatorMode").value);
        tulisSimpanan("✓ Sandaran dipulihkan");
        kemasKiniLangsungJikaAktif();
    } catch (e) {
        alert("Teks sandaran tidak sah. Pastikan anda menyalin teks eksport yang lengkap.");
    }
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

// 3D wajib cukup 3/3; 4D & 4D Kembar lulus jika 4/4 penuh ATAU cukup 3 digit unik
function semakPadananDalamCarta(strNombor, kiraanDigitCarta) {
    const perlu = {};
    for (const ch of strNombor) {
        perlu[ch] = (perlu[ch] || 0) + 1;
    }

    let jumlahPadan = 0;
    const digitPadan = [];
    const setDigitPadan = new Set();

    for (const [digit, bilPerlu] of Object.entries(perlu)) {
        const ada = kiraanDigitCarta[digit] || 0;
        const guna = Math.min(bilPerlu, ada);
        jumlahPadan += guna;
        if (guna > 0) {
            setDigitPadan.add(digit);
            for (let i = 0; i < guna; i++) digitPadan.push(digit);
        }
    }

    const lulus = jumlahPadan >= 3 && (setDigitPadan.size >= 3 || jumlahPadan === strNombor.length);
    const penuh4D = strNombor.length === 4 && jumlahPadan === 4;

    return {
        lulus,
        penuh4D,
        jumlahPadan,
        setDigitPadan,
        pecahanStr: digitPadan.sort().join('')
    };
}

function kemasKiniSorotanCarta() {
    const semuaKad = document.querySelectorAll("#outputArea .matrix-card");
    const rekodStat = new Map();
    nyalaanAktif.forEach((_, strNum) => {
        rekodStat.set(strNum, { penuh4D: 0, pecahan3D: 0, senaraiPecahan: [] });
    });

    semuaKad.forEach(kad => {
        const selKad = kad.querySelectorAll(".cell");
        const kadTerpapar = !kad.classList.contains("hidden");

        const kiraanDigitCarta = {};
        selKad.forEach(cell => {
            const d = cell.dataset.digit;
            kiraanDigitCarta[d] = (kiraanDigitCarta[d] || 0) + 1;
        });

        const nyalaanLayak = [];
        nyalaanAktif.forEach((warna, strNum) => {
            const hasil = semakPadananDalamCarta(strNum, kiraanDigitCarta);
            if (hasil.lulus) {
                nyalaanLayak.push({ strNum, warna, setDigitPadan: hasil.setDigitPadan });
                if (kadTerpapar) {
                    const st = rekodStat.get(strNum);
                    if (hasil.penuh4D) {
                        st.penuh4D++;
                    } else {
                        st.pecahan3D++;
                        if (!st.senaraiPecahan.includes(hasil.pecahanStr)) {
                            st.senaraiPecahan.push(hasil.pecahanStr);
                        }
                    }
                }
            }
        });

        selKad.forEach(cell => {
            const d = cell.dataset.digit;
            const warnaPadan = [];
            nyalaanLayak.forEach(({ warna, setDigitPadan }) => {
                if (setDigitPadan.has(d)) warnaPadan.push(warna);
            });

            cell.classList.remove("hl");
            cell.style.background = "";

            if (warnaPadan.length === 1) {
                cell.classList.add("hl");
                cell.style.background = warnaPadan[0];
            } else if (warnaPadan.length > 1) {
                cell.classList.add("hl");
                const langkah = 100 / warnaPadan.length;
                const jalur = warnaPadan
                    .map((w, i) => `${w} ${i * langkah}%, ${w} ${(i + 1) * langkah}%`)
                    .join(", ");
                cell.style.background = `repeating-linear-gradient(135deg, ${jalur})`;
            }
        });
    });

    document.querySelectorAll("[data-chip3d]").forEach(chip => {
        chip.classList.toggle("active", nyalaanAktif.has(chip.dataset.chip3d));
    });

    document.querySelectorAll("[data-chip4d]").forEach(chip => {
        const num4 = chip.dataset.chip4d;
        const aktif = nyalaanAktif.has(num4);
        chip.classList.toggle("active", aktif);
        chip.style.background = aktif ? nyalaanAktif.get(num4) : "";
    });

    const statusEl = document.getElementById("statusNyalaan");
    if (nyalaanAktif.size === 0) {
        statusEl.textContent = "Sedang menyala: Tiada — 3D (wajib 3/3) | 4D & Kembar (penuh 4/4 atau teras 3D lengkap). Carta 1D/2D kekal bersih.";
    } else {
        const ringkasan = Array.from(nyalaanAktif.keys()).map(strNum => {
            const st = rekodStat.get(strNum);
            if (strNum.length === 4) {
                const bahagian = [];
                if (st.penuh4D > 0) bahagian.push(`4D: ${st.penuh4D} carta`);
                if (st.pecahan3D > 0) bahagian.push(`3D: ${st.pecahan3D} carta [${st.senaraiPecahan.join(", ")}]`);
                return bahagian.length > 0
                    ? `${strNum} (${bahagian.join(" | ")})`
                    : `${strNum} (tiada carta ≥3D)`;
            } else {
                return st.pecahan3D > 0
                    ? `${strNum} (${st.pecahan3D} carta)`
                    : `${strNum} (tiada carta lengkap 3/3)`;
            }
        }).join("  •  ");
        statusEl.textContent = `Sedang menyala: ${ringkasan}`;
    }
}

function togolWarnaNombor(strNum, warna) {
    if (nyalaanAktif.has(strNum)) {
        nyalaanAktif.delete(strNum);
    } else {
        nyalaanAktif.set(strNum, warna);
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
        if (item.penuhDalamTarikh) notaHover += " | Penuh 3/3 Matriks Tarikh";
        if (item.dalamKotakTarikh) notaHover += " | Kotak 2×2 Matriks Tarikh";
        if (item.padanDrawTindihan) notaHover += " | Mengunci Pair Tindihan Draw -7";
        if (item.dariNota) notaHover += " | Bertindih Carta ±7";
        if (item.adaHilangTarikh) notaHover += " | Mengandungi Hilang Tarikh";
        if (item.isGeometriTulen) notaHover += " | Pelindung Geometri Carta (0 Hilang)";
        span.title = notaHover;

        let teks = item.nombor;
        if (item.padanDrawTindihan) teks += " ⚡";
        if (item.dalamKotakTarikh) teks += " ❖";
        else if (item.dariNota) teks += " ★";
        if (item.isGeometriTulen) teks += " ◆";
        span.textContent = teks;

        span.addEventListener("click", () => togolWarnaNombor(item.nombor, warna));
        el.appendChild(span);
    });
}

function jalankanAutoAudit() {
    if (!keputusanSemasa) return;
    const entri = [
        { label: "1st Prize", val: document.getElementById("audit1st").value.replace(/\D/g, ""), warna: "#dc2626" },
        { label: "2nd Prize", val: document.getElementById("audit2nd").value.replace(/\D/g, ""), warna: "#2563eb" },
        { label: "3rd Prize", val: document.getElementById("audit3rd").value.replace(/\D/g, ""), warna: "#16a34a" }
    ].filter(x => x.val.length === 4);

    if (entri.length === 0) {
        alert("Masukkan sekurang-kurangnya satu nombor Podium 4 digit untuk disemak.");
        return;
    }

    const res = keputusanSemasa;
    const box = document.getElementById("hasilAuditBox");
    box.innerHTML = "";
    nyalaanAktif.clear();

    const ekstrakSub3 = (str4) => {
        const arr = str4.split('');
        const set = new Set();
        for (let i = 0; i < 4; i++) {
            set.add(arr.filter((_, idx) => idx !== i).sort().join(''));
        }
        return Array.from(set);
    };

    const setHot3D = new Set(res.hasil3DHot.map(x => x.norm));
    const setSolid3D = new Set(res.hasil3DNormal.map(x => x.norm));
    const set2D = new Set(res.hasil2D.map(x => x.nombor));

    entri.forEach(({ label, val, warna }) => {
        nyalaanAktif.set(val, warna);
        const norm4 = val.split('').sort().join('');
        const lencana = [];

        const hit4D = res.hasil4D.find(x => x.nombor === norm4);
        if (hit4D) {
            const rank = res.hasil4D.indexOf(hit4D) + 1;
            const tegakTepat = hit4D.tegak === val;
            lencana.push(`<span class="audit-badge ab-4d">${tegakTepat ? `4D TEGAK #${rank}!` : `4D iBox #${rank}`}</span>`);
        }

        const hitTwin = res.hasil4DKembar.find(x => x.nombor === norm4);
        if (hitTwin) {
            const rank = res.hasil4DKembar.indexOf(hitTwin) + 1;
            const tegakTepat = hitTwin.tegak === val;
            lencana.push(`<span class="audit-badge ab-twin">${tegakTepat ? `KEMBAR TEGAK #${rank}!` : `4D KEMBAR #${rank}`}</span>`);
        }

        const sub3 = ekstrakSub3(val);
        const hitHot = sub3.filter(s => setHot3D.has(s));
        const hitSolid = sub3.filter(s => setSolid3D.has(s));
        if (hitHot.length) lencana.push(`<span class="audit-badge ab-3d">HOT 3D: ${hitHot.join(", ")}</span>`);
        if (hitSolid.length) lencana.push(`<span class="audit-badge ab-3d" style="background:#b45309;">SOLID 3D: ${hitSolid.join(", ")}</span>`);

        const dUnik = [...new Set(val.split(''))].sort();
        const hit2D = [];
        for (let i = 0; i < dUnik.length; i++) {
            for (let j = i + 1; j < dUnik.length; j++) {
                const p = dUnik[i] + dUnik[j];
                if (set2D.has(p)) hit2D.push(p);
            }
        }
        if (hit2D.length) lencana.push(`<span class="audit-badge ab-2d">2D: ${hit2D.join(", ")}</span>`);

        if (lencana.length === 0) {
            lencana.push(`<span class="audit-badge ab-miss">Tiada dalam Top Senarai</span>`);
        }

        const div = document.createElement("div");
        div.className = "audit-item";
        div.innerHTML = `<strong style="color:${warna};">${label}: ${val}</strong> (iBox ${norm4}) &rarr; ${lencana.join(" ")}`;
        box.appendChild(div);
    });

    box.classList.remove("hidden");
    kemasKiniSorotanCarta();
}

function selarasStatusDropdownCermin() {
    const aktif = document.getElementById("enableCermin").checked;
    document.getElementById("mirrorMode").disabled = !aktif;
}

function janaKeputusan() {
    const noIndukVal = document.getElementById("noInduk").value.trim();
    if (!/^\d{4}$/.test(noIndukVal)) {
        alert("Sila masukkan Nombor Induk 4 digit yang sah (contoh: 0194).");
        return;
    }

    simpanBorangKeMemori(operatorSemasa);

    const res = enjin.jana({
        operatorMode: document.getElementById("operatorMode").value,
        mirrorMode: document.getElementById("mirrorMode").value,
        noInduk: noIndukVal,
        drawDate: document.getElementById("drawDate").value,
        drawNoRaw: document.getElementById("drawNoInput").value,
        historyRaw: document.getElementById("historyInput").value,
        heatPairsRaw: document.getElementById("heatPairsInput").value,
        enableCermin: document.getElementById("enableCermin").checked,
        enableCartaPlusMinus7: document.getElementById("enableCartaPlusMinus7").checked,
        enableDrawMinus7: document.getElementById("enableDrawMinus7").checked,
        enableHeatTegak: document.getElementById("enableHeatTegak").checked
    });

    keputusanSemasa = res;
    nyalaanAktif.clear();
    document.getElementById("hasilAuditBox").classList.add("hidden");

    renderMatriks(res.m4x4, "grid4x4");
    document.getElementById("sub4x4").textContent = `Podium: ${res.senaraiPodium.join(", ")}`;

    renderMatriks(res.m3x3Teras, "gridTeras");
    document.getElementById("subTeras").textContent = `${res.jawa.label} (${res.jawa.totalNeptu}) | ${res.bazi.nama} (${res.bazi.elemen})`;

    const cardBayangan = document.getElementById("cardBayangan");
    cardBayangan.classList.toggle("hidden", !res.enableCermin);
    if (res.enableCermin) {
        document.getElementById("titleBayangan").textContent = `3. Bayangan (${res.infoCermin.nama})`;
        document.getElementById("subBayangan").textContent = res.infoCermin.huraian;
        renderMatriks(res.m3x3Bayangan, "gridBayangan");
    }

    renderMatriks(res.matriksTarikh.grid, "gridTarikh");
    document.getElementById("subTarikh").textContent = `Paksi: ${res.matriksTarikh.pusat} | Hilang Tarikh: ${res.matriksTarikh.hilang.join(", ")} (${res.modHari.isSoloGD ? "Zon Jarang" : "Aktif"})`;

    const cardNotaUtama = document.getElementById("cardNotaUtama");
    const cardNotaBayangan = document.getElementById("cardNotaBayangan");

    if (res.enableCartaPlusMinus7 && res.cartaNota) {
        cardNotaUtama.classList.remove("hidden");
        renderMatriks(res.cartaNota.gridUtama, "gridNotaUtama");
        document.getElementById("subNotaUtama").textContent = `Hilang ±7: ${res.cartaNota.hilangUtama.join(", ")}`;

        cardNotaBayangan.classList.toggle("hidden", !res.enableCermin);
        if (res.enableCermin) {
            document.getElementById("titleNotaBayangan").textContent = `6. Bayangan ±7 (${res.infoCermin.nama})`;
            renderMatriks(res.cartaNota.gridBayangan, "gridNotaBayangan");
            document.getElementById("subNotaBayangan").textContent = `Hilang Bayangan: ${res.cartaNota.hilangBayangan.join(", ")}`;
        }
    } else {
        cardNotaUtama.classList.add("hidden");
        cardNotaBayangan.classList.add("hidden");
    }

    const dd = String(res.tarikhObj.getDate()).padStart(2, '0');
    const mm = String(res.tarikhObj.getMonth() + 1).padStart(2, '0');
    const yyyy = res.tarikhObj.getFullYear();

    const p1 = res.paksi1D;
    const warnaMod = res.modHari.isSoloGD ? "#15803d" : "#1d4ed8";
    document.getElementById("infoKalendar").innerHTML =
        `<strong>Tarikh (${dd}/${mm}/${yyyy}):</strong> ${res.jawa.label} (Neptu ${res.jawa.totalNeptu}) | BaZi: ${res.bazi.nama} - ${res.bazi.elemen} [${res.bazi.digit.join(", ")}]` +
        `<br><strong style="color:${warnaMod};">${res.modHari.label}</strong> &nbsp;|&nbsp; <strong>Pola 1D Paksi ${p1.paksi}:</strong> Lo Shu <strong>${p1.loShu}</strong> · C9 <strong>${p1.cermin9}</strong> · M.Baru <strong>${p1.mistikBaru}</strong> · M.Lama <strong>${p1.mistikLama}</strong> · <span style="color:#991b1b;">Jarang (+5): <strong>${p1.hilangTarikh}</strong></span>`;

    const infoCermin = document.getElementById("infoCermin");
    if (res.enableCermin && res.indukBayangan) {
        infoCermin.innerHTML =
            `<strong>Pembayang Aktif (${res.infoCermin.nama}):</strong> Induk ${res.noInduk} &rarr; <strong>${res.indukBayangan}</strong> &nbsp;|&nbsp; <span style="font-size:0.84rem;">Pemetaan: ${res.infoCermin.huraian}</span>`;
        infoCermin.classList.remove("hidden");
    } else {
        infoCermin.classList.add("hidden");
    }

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

    const labelHilang = res.missing.length
        ? res.missing.map(d => {
            const st = res.streakHilang[d];
            if (st >= 3) return `<span class="streak-pill">${d} (${st} draw!)</span>`;
            if (st === 2) return `<strong>${d}</strong> (2 draw)`;
            return `${d}`;
        }).join(", ")
        : "Tiada";

    document.getElementById("infoHilang").innerHTML =
        `<strong>Digit Hilang Utama (Streak):</strong> ${labelHilang}`;
    document.getElementById("infoLock").innerHTML =
        `<strong>Nombor Kunci (Lock Dominan):</strong> ${res.lockDominan}`;
    document.getElementById("infoPod2D").innerHTML =
        `<strong>POD 2D Terkuat:</strong> ${res.pod.duaD.join(", ")}`;
    document.getElementById("infoPod3D").innerHTML =
        `<strong>POD 3D Terkuat:</strong> ${res.pod.tigaD.join(", ")}`;
    document.getElementById("infoPod4D").innerHTML =
        `<strong>POD 4D Sasaran:</strong> ${res.pod.empatD}`;
    document.getElementById("infoPodKembar").innerHTML =
        `<strong>Pelindung Kembar (Twin):</strong> ${res.pod.kembar.length ? res.pod.kembar.join(" , ") : "-"}`;

    document.getElementById("barKunciTarikh").innerHTML =
        `<strong>Kunci Tarikh Utama:</strong> ${res.kunciUtama.join(", ")} &nbsp;|&nbsp; <strong>Sekunder:</strong> ${res.kunciSekunder.join(", ")}` +
        ` &nbsp;|&nbsp; <strong>Simbol:</strong> ⚡ = Draw -7, ❖ = Kotak 2&times;2 Tarikh, ★ = Carta &plusmn;7, ◆ = Geometri, ◎ = Bayangan +5, ▣ = Kotak 4&times;4`;

    document.getElementById("notaHot3D").textContent = res.modHari.isSoloGD
        ? `*${res.modHari.label}: Min 5/6 penuh Matriks Tarikh + Kunci Wajib Draw -7 (⚡) + Pola 1D Paksi + Maks 1 Hilang Tarikh`
        : `*${res.modHari.label}: Seimbang merentasi Matriks Tarikh, Teras 3×3, Carta ±7 & Draw -7`;

    binaCip3D("hlHotChips", res.hasil3DHot, 0);
    binaCip3D("hlSolidChips", res.hasil3DNormal, 6);
    binaCip3D("listHot3D", res.hasil3DHot, 0);
    binaCip3D("listSolid3D", res.hasil3DNormal, 6);

    const list2D = document.getElementById("list2D");
    list2D.innerHTML = "";
    res.hasil2D.forEach(item => {
        const s = document.createElement("span");
        s.className = item.isDrawTindihan ? "chip badge-2d draw-pair" : "chip badge-2d";
        s.title = `Skor: ${item.skor}${item.isDrawTindihan ? " | Pair Tindihan Draw -7" : ""}`;
        s.textContent = item.isDrawTindihan ? `${item.nombor} ⚡` : item.nombor;
        list2D.appendChild(s);
    });

    const list4D = document.getElementById("list4D");
    list4D.innerHTML = "";
    const labelModCermin = res.enableCermin ? res.infoCermin.nama : "Dimatikan";
    document.getElementById("nota4D").textContent = res.enableHeatTegak
        ? `*${res.modHari.ringkas} | Format iBox [Tegak] — Kotak 2×2 Tarikh (❖) + 4×4 (▣) + Had Monopoli Ketat | Pembayang: ${labelModCermin}`
        : `*${res.modHari.ringkas} | Mod iBox Tulen — Kotak 2×2 Tarikh (❖) + 4×4 (▣) | Pembayang: ${labelModCermin}`;

    res.hasil4D.forEach((item, idx) => {
        const warna4D = PALET_WARNA[idx % PALET_WARNA.length];
        const s = document.createElement("span");
        s.className = item.padanDrawTindihan ? "chip badge-4d draw-4d" : "chip badge-4d";
        s.dataset.chip4d = item.nombor;

        let notaHover = `Skor: ${item.skor} | Jumlah Digit: ${item.jumlahDigit}`;
        if (item.tegak) notaHover += ` | Cadangan Tegak: ${item.tegak}`;
        if (item.pairPanasPadan && item.pairPanasPadan.length) notaHover += ` | Heat Pair: ${item.pairPanasPadan.join(", ")}`;
        if (item.dariKotakTarikh) notaHover += " | Kotak 2×2 Matriks Tarikh";
        if (item.dariKotak4x4) notaHover += " | Kotak / Induk×Sejuk (4×4)";
        if (item.padanDrawTindihan) notaHover += " | Pair Draw -7";
        if (item.adaBayanganDalaman) notaHover += " | Bayangan Dalaman (+5)";
        s.title = notaHover;

        let simbol = "";
        if (item.padanDrawTindihan) simbol += "⚡";
        if (item.dariKotakTarikh) simbol += "❖";
        if (item.adaBayanganDalaman) simbol += "◎";
        if (item.dariKotak4x4) simbol += "▣";

        if (item.tegak) {
            s.innerHTML = `<span>${item.nombor}${simbol ? " " + simbol : ""}</span><span class="tegak-tag">➔ ${item.tegak}</span>`;
        } else {
            s.textContent = `${item.nombor}${simbol ? " " + simbol : ""}`;
        }

        s.addEventListener("click", () => togolWarnaNombor(item.nombor, warna4D));
        list4D.appendChild(s);
    });

    const listKembar = document.getElementById("listKembar4D");
    listKembar.innerHTML = "";
    res.hasil4DKembar.forEach((item, idx) => {
        const warnaTwin = PALET_WARNA[(idx + 4) % PALET_WARNA.length];
        const s = document.createElement("span");
        s.className = "chip badge-twin";
        s.dataset.chip4d = item.nombor;

        let notaHover = `Skor: ${item.skor} | Teras 3D: ${item.terasAsal} | Kembar: ${item.digitKembar}${item.digitKembar}`;
        if (item.sebabKembar && item.sebabKembar.length) notaHover += ` (${item.sebabKembar.join(", ")})`;
        if (item.tegak) notaHover += ` | Cadangan Tegak: ${item.tegak}`;
        s.title = notaHover;

        let simbol = "";
        if (item.padanDrawTindihan) simbol += "⚡";
        if (item.adaBayanganDalaman) simbol += "◎";

        if (item.tegak) {
            s.innerHTML = `<span>${item.nombor}${simbol ? " " + simbol : ""}</span><span class="tegak-tag">➔ ${item.tegak}</span>`;
        } else {
            s.textContent = `${item.nombor}${simbol ? " " + simbol : ""}`;
        }

        s.addEventListener("click", () => togolWarnaNombor(item.nombor, warnaTwin));
        listKembar.appendChild(s);
    });

    if (res.hasil3DHot.length > 0) {
        nyalaanAktif.set(res.hasil3DHot[0].nombor, PALET_WARNA[0]);
    }
    kemasKiniSorotanCarta();

    document.getElementById("outputArea").classList.remove("hidden");
}

function kemasKiniLangsungJikaAktif() {
    const outputEl = document.getElementById("outputArea");
    const noIndukVal = document.getElementById("noInduk").value.trim();
    if (!outputEl.classList.contains("hidden") && /^\d{4}$/.test(noIndukVal)) {
        janaKeputusan();
    }
}

function salinSenarai(jenis, btnEl) {
    if (!keputusanSemasa) return;
    let teks = "";
    if (jenis === "hot3d") teks = keputusanSemasa.hasil3DHot.map(x => x.nombor).join(", ");
    else if (jenis === "2d") teks = keputusanSemasa.hasil2D.map(x => x.nombor).join(", ");
    else if (jenis === "solid3d") teks = keputusanSemasa.hasil3DNormal.map(x => x.nombor).join(", ");
    else if (jenis === "4d") {
        teks = keputusanSemasa.hasil4D
            .map(x => (x.tegak ? `${x.nombor} (${x.tegak})` : x.nombor))
            .join(", ");
    } else if (jenis === "kembar4d") {
        teks = keputusanSemasa.hasil4DKembar
            .map(x => (x.tegak ? `${x.nombor} (${x.tegak})` : x.nombor))
            .join(", ");
    }

    if (!teks) return;
    navigator.clipboard.writeText(teks).then(() => {
        const asal = btnEl.textContent;
        btnEl.textContent = "Disalin!";
        setTimeout(() => { btnEl.textContent = asal; }, 1400);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    tetapkanTarikhHariIni(document.getElementById("drawDate"));
    document.getElementById("operatorMode").value = simpanan.operatorAktif || "GDLOTTO";
    document.getElementById("mirrorMode").value = simpanan.mirrorMode || "INDEX_PLUS5";
    document.getElementById("enableCermin").checked = simpanan.enableCermin !== false;
    document.getElementById("enableCartaPlusMinus7").checked = simpanan.enableCartaPlusMinus7 !== false;
    document.getElementById("enableDrawMinus7").checked = simpanan.enableDrawMinus7 !== false;
    document.getElementById("enableHeatTegak").checked = simpanan.enableHeatTegak !== false;

    selarasStatusDropdownCermin();
    muatOperatorKeBorang(document.getElementById("operatorMode").value);

    document.getElementById("btnJana").addEventListener("click", janaKeputusan);
    document.getElementById("btnTambahPodium").addEventListener("click", rekodPodiumBaru);
    document.getElementById("btnEksportData").addEventListener("click", eksportSandaran);
    document.getElementById("btnImportData").addEventListener("click", importSandaran);
    document.getElementById("btnSemakAudit").addEventListener("click", jalankanAutoAudit);

    document.getElementById("btnPadamAudit").addEventListener("click", () => {
        document.getElementById("audit1st").value = "";
        document.getElementById("audit2nd").value = "";
        document.getElementById("audit3rd").value = "";
        document.getElementById("hasilAuditBox").classList.add("hidden");
        nyalaanAktif.clear();
        kemasKiniSorotanCarta();
    });

    document.getElementById("btnReset").addEventListener("click", () => {
        nyalaanAktif.clear();
        keputusanSemasa = null;
        document.getElementById("uji3DInput").value = "";
        document.getElementById("hasilAuditBox").classList.add("hidden");
        document.getElementById("outputArea").classList.add("hidden");
    });

    document.getElementById("btnPadamSimpanan").addEventListener("click", () => {
        if (!confirm("Padam semua rekod sejarah tersimpan dan pulihkan tetapan lalai?")) return;
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        simpanan = salinObj(DATA_LALAI);
        tetapkanTarikhHariIni(document.getElementById("drawDate"));
        document.getElementById("operatorMode").value = "GDLOTTO";
        document.getElementById("mirrorMode").value = "INDEX_PLUS5";
        document.getElementById("enableCermin").checked = true;
        document.getElementById("enableCartaPlusMinus7").checked = true;
        document.getElementById("enableDrawMinus7").checked = true;
        document.getElementById("enableHeatTegak").checked = true;
        selarasStatusDropdownCermin();
        muatOperatorKeBorang("GDLOTTO");
        document.getElementById("outputArea").classList.add("hidden");
    });

    document.getElementById("operatorMode").addEventListener("change", (e) => {
        simpanBorangKeMemori(operatorSemasa);
        muatOperatorKeBorang(e.target.value);
        simpanBorangKeMemori(e.target.value);
        kemasKiniLangsungJikaAktif();
    });

    document.getElementById("drawDate").addEventListener("change", () => {
        kemasKiniAutoDrawGD();
        simpanBorangKeMemori(operatorSemasa);
        kemasKiniLangsungJikaAktif();
    });

    ["noInduk", "drawNoInput", "historyInput", "heatPairsInput"].forEach(id => {
        document.getElementById(id).addEventListener("input", () => {
            simpanBorangKeMemori(operatorSemasa);
        });
    });

    document.getElementById("mirrorMode").addEventListener("change", () => {
        simpanBorangKeMemori(operatorSemasa);
        kemasKiniLangsungJikaAktif();
    });
    document.getElementById("enableCermin").addEventListener("change", () => {
        selarasStatusDropdownCermin();
        simpanBorangKeMemori(operatorSemasa);
        kemasKiniLangsungJikaAktif();
    });
    ["enableCartaPlusMinus7", "enableDrawMinus7", "enableHeatTegak"].forEach(id => {
        document.getElementById(id).addEventListener("change", () => {
            simpanBorangKeMemori(operatorSemasa);
            kemasKiniLangsungJikaAktif();
        });
    });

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
        if (val.length !== 3 && val.length !== 4) {
            alert("Sila masukkan tepat 3 digit atau 4 digit untuk diuji (contoh: 234, 2348 atau 0034).");
            return;
        }
        nyalaanAktif.set(val, "#dc2626");
        kemasKiniSorotanCarta();
    });

    document.querySelectorAll(".btn-copy").forEach(btn => {
        btn.addEventListener("click", () => salinSenarai(btn.dataset.copy, btn));
    });
});
