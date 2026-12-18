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

        // Jadual Penuh Carta Digit Unik GD Lotto (Draw 3651 - 3679)
        this.JADUAL_MINGGUAN_GD = {
            3651: [5, 0, 1, 6], // 11/12/2026
            3652: [5, 0, 2, 7], // 12/12/2026
            3653: [5, 0, 3, 8], // 13/12/2026
            3654: [5, 0, 4, 9], // 14/12/2026
            3655: [5, 0, 5, 0], // 15/12/2026
            3656: [5, 0, 6, 1], // 16/12/2026
            3657: [5, 0, 7, 2], // 17/12/2026
            3658: [5, 0, 8, 3], // 18/12/2026
            3659: [5, 0, 9, 4], // 19/12/2026
            3660: [6, 1, 0, 5], // 20/12/2026
            3661: [6, 2, 1, 6], // 21/12/2026
            3662: [6, 2, 2, 7], // 22/12/2026
            3663: [6, 2, 3, 8], // 23/12/2026
            3664: [6, 2, 4, 9], // 24/12/2026
            3665: [6, 2, 5, 0], // 25/12/2026
            3666: [6, 2, 6, 1], // 26/12/2026
            3667: [6, 2, 7, 2], // 27/12/2026
            3668: [6, 2, 8, 3], // 28/12/2026
            3669: [6, 1, 9, 4], // 29/12/2026
            3670: [7, 2, 0, 5], // 30/12/2026
            3671: [7, 2, 1, 6], // 31/12/2026
            3672: [7, 2, 2, 7], // 01/01/2027
            3673: [7, 2, 3, 8], // 02/01/2027
            3674: [7, 2, 4, 9], // 03/01/2027
            3675: [7, 2, 5, 0], // 04/01/2027
            3676: [7, 2, 6, 1], // 05/01/2027
            3677: [7, 2, 7, 2], // 06/01/2027
            3678: [7, 2, 8, 3], // 07/01/2027
            3679: [7, 2, 9, 4]  // 08/01/2027
        };

        // Profil Kekerapan Kedudukan Tegak (Ribu-Ratus-Puluh-Sa) GD Lotto
        this.PROFIL_KEDUDUKAN_GD = [
            [120, 122, 100, 113, 130, 111, 117, 102, 109, 126],
            [119, 116, 109, 117, 123, 103, 121, 110, 120, 112],
            [115, 135, 110, 138, 107,  94, 102, 119, 121, 109],
            [132, 111, 119, 123, 103, 131, 105, 111, 111, 104]
        ];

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

    janaShadowPaksi(normStr, paksiStr, eBayangStr) {
        if (!normStr || !paksiStr || !eBayangStr) return "";
        if (!normStr.includes(paksiStr) || normStr.includes(eBayangStr)) return "";
        return normStr.replace(paksiStr, eBayangStr).split('').sort().join('');
    }

    dapatkanBarisDrawGD(noDraw) {
        const n = Number(noDraw);
        if (this.JADUAL_MINGGUAN_GD[n]) return [...this.JADUAL_MINGGUAN_GD[n]];
        const puluh = Math.floor((n % 100) / 10);
        const sa = n % 10;
        return [puluh, this.indeksPlus5(puluh), sa, this.indeksPlus5(sa)];
    }

    binaCartaDigitUnikGD(tarikhObj, drawNoRaw = "") {
        let noDrawUtama = null;
        if (drawNoRaw && drawNoRaw.toString().trim()) {
            const bersih = drawNoRaw.toString().trim().split('/')[0].replace(/\D/g, '');
            if (bersih.length >= 4) noDrawUtama = parseInt(bersih.slice(0, 4), 10);
        }
        if (!noDrawUtama) {
            const autoStr = this.kiraNoCabutanGD(tarikhObj).split('/')[0];
            noDrawUtama = parseInt(autoStr, 10);
        }

        const empatDrawBerturut = [];
        for (let offset = -3; offset <= 0; offset++) {
            const dNo = noDrawUtama + offset;
            const baris = this.dapatkanBarisDrawGD(dNo);
            empatDrawBerturut.push({
                drawNo: dNo,
                baris,
                duaDBelakang: [baris[2], baris[3]],
                teks: baris.join('')
            });
        }

        const senarai7Hari = [];
        for (let offset = -3; offset <= 3; offset++) {
            const dNo = noDrawUtama + offset;
            const baris = this.dapatkanBarisDrawGD(dNo);
            senarai7Hari.push({ drawNo: dNo, baris, teks: baris.join('') });
        }

        const setKotak4D = new Set();
        const set3DUnik = new Set();

        for (let r = 0; r < senarai7Hari.length - 1; r++) {
            const rowA = senarai7Hari[r].baris;
            const rowB = senarai7Hari[r + 1].baris;
            for (let c = 0; c < 3; c++) {
                const box = [rowA[c], rowA[c + 1], rowB[c], rowB[c + 1]];
                setKotak4D.add(box.map(String).sort().join(''));
                const strArr = box.map(String);
                for (let i = 0; i < 4; i++) {
                    const sub = strArr.filter((_, idx) => idx !== i);
                    if (new Set(sub).size === 3) set3DUnik.add(sub.sort().join(''));
                }
            }
        }

        senarai7Hari.forEach(item => {
            const strArr = item.baris.map(String);
            for (let i = 0; i < 4; i++) {
                const sub = strArr.filter((_, idx) => idx !== i);
                if (new Set(sub).size === 3) set3DUnik.add(sub.sort().join(''));
            }
        });

        return {
            noDrawUtama,
            empatDrawBerturut,
            senarai7Hari,
            setKotak4D,
            kandidat3D: Array.from(set3DUnik)
        };
    }

    tentukanModHari(tarikhObj, operatorMode = "GDLOTTO") {
        const hariIdx = tarikhObj.getDay();
        const namaHari = this.HARI_JAWA[hariIdx].nama;
        const isSoloGD = operatorMode === "GDLOTTO" && [1, 2, 4, 5].includes(hariIdx);

        return {
            hariIdx,
            namaHari,
            isSoloGD,
            label: isSoloGD
                ? "SINGLE MODE GD (v5.1 · 3 Ejen + Segitiga 2D Clique △)"
                : "MOD MULTI-OPERATOR (v5.1 · 3 Ejen + Segitiga 2D Clique △)",
            ringkas: isSoloGD ? "Single Mode GD" : "Multi-Op"
        };
    }

    analisisPaksi1D(matriksTarikh) {
        const p = matriksTarikh.pusat;
        const pelengkapPlus5 = this.indeksPlus5(p);
        const loShu = this.MIRROR_MAPS.CERMIN_10_LOSHU.map[p];
        const cermin9 = this.MIRROR_MAPS.CERMIN_9.map[p];
        const mistikBaru = this.MIRROR_MAPS.MISTIK_BARU.map[p];
        const mistikLama = this.MIRROR_MAPS.MISTIK_LAMA.map[p];

        const digitRakanAktif = [...new Set([loShu, cermin9, mistikBaru, mistikLama])]
            .filter(d => d !== p && d !== pelengkapPlus5);

        return { paksi: p, pelengkapPlus5, loShu, cermin9, mistikBaru, mistikLama, digitRakanAktif };
    }

    ekstrakLaluanBersambung3x3(g) {
        const setNorm = new Set();
        if (!g || g.length !== 3) return setNorm;
        const isJiran = (r1, c1, r2, c2) =>
            !(r1 === r2 && c1 === c2) && Math.abs(r1 - r2) <= 1 && Math.abs(c1 - c2) <= 1;

        for (let r1 = 0; r1 < 3; r1++) {
            for (let c1 = 0; c1 < 3; c1++) {
                for (let r2 = 0; r2 < 3; r2++) {
                    for (let c2 = 0; c2 < 3; c2++) {
                        if (!isJiran(r1, c1, r2, c2)) continue;
                        for (let r3 = 0; r3 < 3; r3++) {
                            for (let c3 = 0; c3 < 3; c3++) {
                                if ((r3 === r1 && c3 === c1) || (r3 === r2 && c3 === c2)) continue;
                                if (!isJiran(r2, c2, r3, c3)) continue;
                                const vals = [g[r1][c1], g[r2][c2], g[r3][c3]];
                                if (new Set(vals).size === 3) setNorm.add(vals.map(String).sort().join(''));
                            }
                        }
                    }
                }
            }
        }
        return setNorm;
    }

    // Imbasan 41 Pola Geometri MDB (O, T, Y, Z, H + versi Pelengkap E*)
    ekstrakPolaMDB(grid, pelengkapPlus5 = []) {
        const petaPola = new Map();
        const setKotakO = new Set();
        const eBayang = (Array.isArray(pelengkapPlus5) && pelengkapPlus5.length > 0) ? Number(pelengkapPlus5[0]) : null;

        const definisi = [
            { jenis: "O", coords: [[0,0],[0,1],[1,0],[1,1]] },
            { jenis: "O", coords: [[0,1],[0,2],[1,1],[1,2]] },
            { jenis: "O", coords: [[1,0],[1,1],[2,0],[2,1]] },
            { jenis: "O", coords: [[1,1],[1,2],[2,1],[2,2]] },
            { jenis: "T", coords: [[0,0],[0,1],[0,2],[1,1]] },
            { jenis: "T", coords: [[2,0],[2,1],[2,2],[1,1]] },
            { jenis: "T", coords: [[0,0],[1,0],[2,0],[1,1]] },
            { jenis: "T", coords: [[0,2],[1,2],[2,2],[1,1]] },
            { jenis: "Y", coords: [[0,0],[0,2],[1,1],[2,1]] },
            { jenis: "Y", coords: [[2,0],[2,2],[1,1],[0,1]] },
            { jenis: "Y", coords: [[0,0],[2,0],[1,1],[1,2]] },
            { jenis: "Y", coords: [[0,2],[2,2],[1,1],[1,0]] },
            { jenis: "Z", coords: [[0,0],[0,1],[1,1],[1,2]] },
            { jenis: "Z", coords: [[0,2],[0,1],[1,1],[1,0]] },
            { jenis: "Z", coords: [[1,0],[1,1],[2,1],[2,2]] },
            { jenis: "Z", coords: [[1,2],[1,1],[2,1],[2,0]] },
            { jenis: "Z", coords: [[0,0],[1,0],[1,1],[2,1]] },
            { jenis: "Z", coords: [[0,1],[1,1],[1,0],[2,0]] },
            { jenis: "Z", coords: [[0,1],[1,1],[1,2],[2,2]] },
            { jenis: "Z", coords: [[0,2],[1,2],[1,1],[2,1]] },
            { jenis: "H", coords: [[0,0],[0,2],[2,0],[2,2]] }
        ];

        const daftar = (digits, jenis, isBayang) => {
            if (new Set(digits).size < 4) return;
            const norm = digits.map(String).sort().join('');
            const label = isBayang ? `${jenis}*` : jenis;
            if (!petaPola.has(norm)) {
                petaPola.set(norm, { nombor: norm, jenis, label, isBayang });
            }
            if (jenis === "O" && !isBayang) setKotakO.add(norm);
        };

        if (grid && grid.length === 3) {
            definisi.forEach(({ jenis, coords }) => {
                daftar(coords.map(([r, c]) => grid[r][c]), jenis, false);
                if (eBayang !== null && coords.some(([r, c]) => r === 1 && c === 1)) {
                    daftar(coords.map(([r, c]) => (r === 1 && c === 1 ? eBayang : grid[r][c])), jenis, true);
                }
            });
        }

        return { petaPola, setKotakO, senarai: Array.from(petaPola.values()) };
    }

    ekstrakKesinambunganMDB(matriksTarikh, missing, kunciUtama) {
        const g = matriksTarikh.grid;
        const setMissing = new Set(missing.map(Number));
        const setKunci = new Set(kunciUtama.map(Number));
        const calon = [
            [g[1][0], g[1][1], g[1][2], g[2][2]],
            [g[1][0], g[1][1], g[1][2], g[0][2]],
            [g[0][0], g[1][1], g[1][2], g[2][2]],
            [g[2][0], g[2][1], g[2][2], g[1][2]],
            [g[0][1], g[1][1], g[2][1], g[2][2]]
        ];
        let terbaik = calon[0], skorTerbaik = -Infinity;
        calon.forEach((arr, idx) => {
            if (new Set(arr).size < 4) return;
            let skor = idx === 0 ? 4.0 : 0;
            if (arr.includes(9)) skor += 5.0;
            arr.forEach(d => {
                if (setMissing.has(d)) skor += 2.5;
                if (setKunci.has(d)) skor += 1.5;
            });
            if (skor > skorTerbaik) { skorTerbaik = skor; terbaik = arr; }
        });
        return terbaik;
    }

    binaBarisPaksiMissing(missing, streakHilang, kunciUtama, bazi, mirrorMode = "INDEX_PLUS5", baris3MDB = []) {
        const setBaris3 = new Set(baris3MDB.map(Number));
        const missingTanpaTindih = missing.filter(d => !setBaris3.has(Number(d)));
        const susunanMissing = [...missingTanpaTindih, ...missing.filter(d => setBaris3.has(Number(d)))];
        const paksiHilang = susunanMissing.length > 0 ? susunanMissing[0] : (kunciUtama[0] ?? 0);

        const turutanCermin = [
            this.bayanganDigit(paksiHilang, mirrorMode),
            this.indeksPlus5(paksiHilang),
            this.MIRROR_MAPS.MISTIK_LAMA.map[paksiHilang],
            this.MIRROR_MAPS.MISTIK_BARU.map[paksiHilang],
            this.MIRROR_MAPS.CERMIN_9.map[paksiHilang],
            this.MIRROR_MAPS.CERMIN_10_LOSHU.map[paksiHilang],
            this.MIRROR_MAPS.CERMIN_VISUAL.map[paksiHilang]
        ];

        const hasil = [paksiHilang];
        const tambahUnik = (d) => {
            const val = Number(d);
            if (!isNaN(val) && val >= 0 && val <= 9 && !hasil.includes(val) && hasil.length < 4) hasil.push(val);
        };

        missingTanpaTindih.forEach(tambahUnik);
        if (hasil.length < 4) {
            const setMissing = new Set(missing);
            turutanCermin.forEach(d => { if (setMissing.has(d) && !setBaris3.has(d)) tambahUnik(d); });
            turutanCermin.forEach(d => { if (!setBaris3.has(d)) tambahUnik(d); });
        }
        susunanMissing.forEach(tambahUnik);
        turutanCermin.forEach(tambahUnik);
        bazi.digit.forEach(tambahUnik);
        kunciUtama.forEach(tambahUnik);
        for (let d = 0; hasil.length < 4 && d <= 9; d++) tambahUnik(d);

        return { paksiHilang, baris4: hasil.slice(0, 4) };
    }

    kiraNoCabutanGD(tarikhObj) {
        const refUtc = Date.UTC(2026, 11, 12);
        const curUtc = Date.UTC(tarikhObj.getFullYear(), tarikhObj.getMonth(), tarikhObj.getDate());
        const diffHari = Math.round((curUtc - refUtc) / 86400000);
        return `${3652 + diffHari}/20`;
    }

    indeksPlus5(val) { return (((Number(val) % 10) + 10) % 10 + 5) % 10; }
    dapatkanInfoCermin(mirrorMode = "INDEX_PLUS5") { return this.MIRROR_MAPS[mirrorMode] || this.MIRROR_MAPS.INDEX_PLUS5; }
    bayanganDigit(val, mirrorMode = "INDEX_PLUS5") { return this.dapatkanInfoCermin(mirrorMode).map[((Number(val) % 10) + 10) % 10]; }
    cerminkanString(str, mirrorMode = "INDEX_PLUS5") { return str.split('').map(ch => this.bayanganDigit(Number(ch), mirrorMode)).join(''); }

    kiraPasanganPlus5(str) {
        const set = new Set(str.split('').map(Number));
        let bil = 0;
        for (let d = 0; d <= 4; d++) if (set.has(d) && set.has(d + 5)) bil++;
        return bil;
    }
    adaPasanganPlus5(str) { return this.kiraPasanganPlus5(str) >= 1; }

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

    janaKombinasi(arr, r) {
        const hasil = [];
        const bantu = (mula, semasa) => {
            if (semasa.length === r) { hasil.push([...semasa]); return; }
            for (let i = mula; i <= arr.length - (r - semasa.length); i++) {
                semasa.push(arr[i]);
                bantu(i + 1, semasa);
                semasa.pop();
            }
        };
        bantu(0, []);
        return hasil;
    }

    parseTarikh(tarikhInput) {
        if (tarikhInput instanceof Date && !isNaN(tarikhInput.getTime())) {
            return new Date(tarikhInput.getFullYear(), tarikhInput.getMonth(), tarikhInput.getDate(), 12, 0, 0);
        }
        if (tarikhInput) {
            const parts = tarikhInput.toString().trim().split(/[-/\s]+/);
            if (parts.length === 3) {
                const petaBulan = {
                    jan: 0, januari: 0, january: 0, feb: 1, februari: 1, february: 1,
                    mar: 2, mac: 2, march: 2, apr: 3, april: 3, may: 4, mei: 4,
                    jun: 5, june: 5, jul: 6, julai: 6, july: 6, aug: 7, ogo: 7, ogos: 7, august: 7,
                    sep: 8, sept: 8, september: 8, oct: 9, okt: 9, october: 9, oktober: 9,
                    nov: 10, november: 10, dec: 11, dis: 11, december: 11, disember: 11
                };
                const parseBulan = (v) => (/^\d+$/.test(v) ? parseInt(v, 10) - 1 : (petaBulan[v.toLowerCase()] ?? NaN));
                let y, m, d;
                if (parts[0].length === 4) { y = parseInt(parts[0], 10); m = parseBulan(parts[1]); d = parseInt(parts[2], 10); }
                else { d = parseInt(parts[0], 10); m = parseBulan(parts[1]); y = parseInt(parts[2], 10); if (y < 100) y += 2000; }
                if (!isNaN(y) && !isNaN(m) && !isNaN(d)) {
                    const t = new Date(y, m, d, 12, 0, 0);
                    if (!isNaN(t.getTime())) return t;
                }
            }
        }
        const s = new Date();
        return new Date(s.getFullYear(), s.getMonth(), s.getDate(), 12, 0, 0);
    }

    dapatkanKalendarJawa(tarikhObj) {
        const refUtc = Date.UTC(2026, 11, 5);
        const curUtc = Date.UTC(tarikhObj.getFullYear(), tarikhObj.getMonth(), tarikhObj.getDate());
        const diffHari = Math.round((curUtc - refUtc) / 86400000);
        const hariInfo = this.HARI_JAWA[tarikhObj.getDay()];
        const pasaranInfo = this.PASARAN[((diffHari % 5) + 5) % 5];
        const totalNeptu = hariInfo.neptu + pasaranInfo.neptu;
        const digitJawa1 = totalNeptu % 10;
        const paksiTengah = (hariInfo.neptu * pasaranInfo.neptu) % 10;
        return {
            label: `${hariInfo.nama} ${pasaranInfo.nama}`,
            neptuHari: hariInfo.neptu,
            neptuPasaran: pasaranInfo.neptu,
            totalNeptu,
            digitJawa1,
            digitJawa2: this.indeksPlus5(digitJawa1),
            paksiTengah,
            bayanganTengah: this.indeksPlus5(paksiTengah)
        };
    }

    dapatkanElemenBazi(tarikhObj) {
        const curUtc = Date.UTC(tarikhObj.getFullYear(), tarikhObj.getMonth(), tarikhObj.getDate());
        const epochHari = Math.floor(curUtc / 86400000);
        return this.BATANG_BAZI[(((epochHari + 7) % 10) + 10) % 10];
    }

    kiraKunciTarikhSatuHari(tarikhObj) {
        const d = tarikhObj.getDate(), m = tarikhObj.getMonth() + 1;
        const a = (d + m) % 10, b = Math.abs(d - m) % 10;
        return [...new Set([a, this.indeksPlus5(a), b, this.indeksPlus5(b)])];
    }

    kiraKunciTarikhUtamaSekunder(tarikhObj) {
        const utama = this.kiraKunciTarikhSatuHari(tarikhObj);
        const semalam = new Date(tarikhObj.getFullYear(), tarikhObj.getMonth(), tarikhObj.getDate() - 1, 12, 0, 0);
        return { utama, sekunder: this.kiraKunciTarikhSatuHari(semalam) };
    }

    binaMatriksTarikh(tarikhObj) {
        const d = tarikhObj.getDate(), m = tarikhObj.getMonth() + 1, yy = tarikhObj.getFullYear() % 100;
        let pusat = (d + m + yy) % 10;
        if (pusat === 0) pusat = 5;
        const offsetLoShu = [[7, 2, 1], [4, 0, 6], [9, 8, 3]];
        const grid = offsetLoShu.map(row => row.map(off => (pusat + off) % 10));
        const hadir = new Set(grid.flat());
        const pelengkapPlus5 = [];
        for (let i = 0; i <= 9; i++) if (!hadir.has(i)) pelengkapPlus5.push(i);
        return { grid, pusat, pelengkapPlus5 };
    }

    binaCartaPlusMinus7(tarikhObj, mirrorMode = "INDEX_PLUS5") {
        const d = tarikhObj.getDate();
        const atasKiri = Math.abs(d - 7) % 10;
        const bawahKiri = (d + 7) % 10;
        const gridUtama = [[atasKiri, 5, 9], [1, 2, 6], [bawahKiri, 9, 3]];
        const gridBayangan = gridUtama.map(row => row.map(v => this.bayanganDigit(v, mirrorMode)));
        const cariHilang = (g) => {
            const setAda = new Set(g.flat()), res = [];
            for (let i = 0; i <= 9; i++) if (!setAda.has(i)) res.push(i);
            return res;
        };
        return { atasKiri, bawahKiri, gridUtama, gridBayangan, hilangUtama: cariHilang(gridUtama), hilangBayangan: cariHilang(gridBayangan) };
    }

    kiraFormulaDrawMinus7(drawNoRaw) {
        if (!drawNoRaw) return null;
        const digits = drawNoRaw.toString().trim().split('/')[0].replace(/\D/g, '');
        if (digits.length < 4) return null;

        const drawStr = digits.slice(0, 4);
        const barisDigit = drawStr.split('').map(ch => Math.abs(Number(ch) - 7)).join('');
        const barisTolak = String((((parseInt(drawStr, 10) - 7) % 10000) + 10000) % 10000).padStart(4, '0');

        const set1 = new Set(barisDigit.split('')), set2 = new Set(barisTolak.split(''));
        const digitTindihan = [...set1].filter(d => set2.has(d)).sort();

        const digitUlangDraw = new Set();
        [barisDigit, barisTolak].forEach(str => {
            const kira = {};
            str.split('').forEach(ch => { kira[ch] = (kira[ch] || 0) + 1; if (kira[ch] >= 2) digitUlangDraw.add(ch); });
        });

        const ekstrakPairUnik = (str4) => {
            const arr = [...new Set(str4.split(''))].sort(), res = [];
            for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) res.push(arr[i] + arr[j]);
            return res;
        };

        const pairBaris1 = ekstrakPairUnik(barisDigit), pairBaris2 = ekstrakPairUnik(barisTolak);
        const setPair2 = new Set(pairBaris2);
        let pairTindihan = pairBaris1.filter(p => setPair2.has(p));

        if (pairTindihan.length === 0) {
            const calonGanti = new Set();
            digitTindihan.forEach(t => digitUlangDraw.forEach(u => { if (t !== u) calonGanti.add([t, u].sort().join('')); }));
            if (calonGanti.size === 0 && barisDigit[0] !== barisDigit[3]) calonGanti.add([barisDigit[0], barisDigit[3]].sort().join(''));
            pairTindihan = Array.from(calonGanti);
        }

        const setTindihan = new Set(pairTindihan);
        const pairTeras = [...new Set([...pairBaris2, ...pairBaris1])].filter(p => !setTindihan.has(p));
        return { drawStr, barisDigit, barisTolak, digitTindihan, digitUlangDraw: Array.from(digitUlangDraw), pairTindihan, pairTeras };
    }

    parseHeatPairs(heatRaw) {
        const peta = new Map();
        if (!heatRaw) return peta;
        heatRaw.toString().split(/[,;\n]+/).forEach(item => {
            const m = item.trim().match(/^(\d{2})(?:\s*[:=\-·]\s*(\d+))?$/);
            if (m) peta.set(m[1], m[2] ? parseInt(m[2], 10) : 42);
        });
        return peta;
    }

    binaMatriksKedudukan(noInduk, historyArr, operatorMode) {
        const base = operatorMode === "GDLOTTO"
            ? this.PROFIL_KEDUDUKAN_GD.map(r => [...r])
            : Array.from({ length: 4 }, () => Array(10).fill(115));
        [noInduk, ...historyArr].filter(Boolean).slice(0, 60).forEach(num => {
            num.split('').forEach((ch, pos) => { if (pos < 4) base[pos][Number(ch)] += 4; });
        });
        return base;
    }

    susunTegak4D(norm4D, matriksKedudukan, heatPairsMap, operatorMode) {
        const arr = norm4D.split(''), permSet = new Set();
        const janaPerm = (cur, baki) => {
            if (baki.length === 0) { permSet.add(cur); return; }
            for (let i = 0; i < baki.length; i++) janaPerm(cur + baki[i], baki.slice(0, i).concat(baki.slice(i + 1)));
        };
        janaPerm("", arr);

        let terbaik = norm4D, skorTerbaik = -Infinity, pairPanasPadan = [];
        permSet.forEach(perm => {
            let skor = 0;
            const d = perm.split('').map(Number);
            for (let pos = 0; pos < 4; pos++) skor += (matriksKedudukan[pos][d[pos]] - 115) * 0.25;
            const hitList = [];
            [perm.slice(0, 2), perm.slice(1, 3), perm.slice(2, 4)].forEach((p, idx) => {
                if (heatPairsMap.has(p)) {
                    const freq = heatPairsMap.get(p);
                    skor += Math.max(1.5, (freq - 34.5) * 0.45);
                    if (freq >= 40) hitList.push(`${p}(${freq})`);
                } else if (operatorMode === "GDLOTTO" && this.PAIR_SEJUK_GD.has(p)) skor -= 2.2;
                if ((Number(p[0]) % 2) !== (Number(p[1]) % 2)) skor += 0.6;
                if (idx === 2 && (d[3] === 0 || d[3] === 5 || d[3] === 3)) skor += 0.5;
            });
            if (skor > skorTerbaik) { skorTerbaik = skor; terbaik = perm; pairPanasPadan = hitList; }
        });
        return { tegak: terbaik, skorTegak: Number(skorTerbaik.toFixed(2)), pairPanasPadan };
    }

    ekstrakSejarah(historyRaw) {
        if (!historyRaw) return [];
        return historyRaw.toString().match(/\b\d{4}\b/g) || [];
    }

    kesanNomborKunciLock(noInduk, historyArr, kunciUtama, dataBazi, matriksTarikh, cartaNota = null, enableCermin = true) {
        const semuaPodium = [noInduk, ...historyArr].filter(Boolean);
        const senaraiPodium = semuaPodium.slice(0, 3);
        const setPelengkapPlus5 = new Set((matriksTarikh?.pelengkapPlus5 || []).map(Number));

        const kumpulanCabutan = [];
        for (let i = 0; i < semuaPodium.length; i += 3) kumpulanCabutan.push(semuaPodium.slice(i, i + 3));

        const streakHilang = Array(10).fill(0);
        for (let d = 0; d <= 9; d++) {
            const dStr = String(d);
            let berturut = 0;
            for (const drawNums of kumpulanCabutan) {
                if (!drawNums.some(num => num.includes(dStr))) berturut++;
                else break;
            }
            streakHilang[d] = berturut;
        }

        const missingMentah = [];
        for (let i = 0; i <= 9; i++) if (streakHilang[i] >= 1) missingMentah.push(i);

        const skorHilang = missingMentah.map(d => {
            const st = streakHilang[d];
            let skor = 10;
            if (kunciUtama.includes(d)) skor += 6;
            if (dataBazi.digit.includes(d)) skor += 4;
            skor += setPelengkapPlus5.has(d) ? 1.5 : 2.0;
            if (cartaNota && cartaNota.hilangUtama.includes(d)) skor += 3;
            if (cartaNota && enableCermin && cartaNota.hilangBayangan.includes(d)) skor += 2.5;
            if (st >= 3) skor += Math.min((st - 1) * 2.5, 9.0);
            else if (st === 2) skor += 1.5;
            return { digit: d, skor, streak: st };
        }).sort((a, b) => b.skor - a.skor);

        const missing = skorHilang.map(x => x.digit);
        const tekananTinggi = skorHilang.filter(x => x.streak >= 3).map(x => ({ digit: x.digit, streak: x.streak }));
        const lockDominan = missing.length > 0 ? missing[0] : kunciUtama[0];
        return { senaraiPodium, missing, streakHilang, tekananTinggi, lockDominan };
    }

    binaCarta4x4SejarahMatrix(cartaDigitUnik, matriksTarikh, missing, streakHilang, kunciUtama, bazi, mirrorMode = "INDEX_PLUS5") {
        const d4 = cartaDigitUnik.empatDrawBerturut;
        const baris1 = [...d4[0].duaDBelakang, ...d4[1].duaDBelakang];
        const baris2 = [...d4[2].duaDBelakang, ...d4[3].duaDBelakang];
        const baris3 = this.ekstrakKesinambunganMDB(matriksTarikh, missing, kunciUtama);
        const infoMissing = this.binaBarisPaksiMissing(missing, streakHilang, kunciUtama, bazi, mirrorMode, baris3);
        return { grid: [baris1, baris2, baris3, infoMissing.baris4], baris1, baris2, baris3, baris4: infoMissing.baris4, paksiHilang: infoMissing.paksiHilang };
    }

    ekstrakKotak4x4(m4x4) {
        const setKotakJambatanMDB = new Set(), setKotakSemua = new Set();
        const daftar = (arr, isJambatan) => {
            if (new Set(arr).size < 4) return;
            const norm = arr.map(String).sort().join('');
            setKotakSemua.add(norm);
            if (isJambatan) setKotakJambatanMDB.add(norm);
        };
        if (m4x4 && m4x4.length === 4) {
            for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) daftar([m4x4[r][c], m4x4[r][c+1], m4x4[r+1][c], m4x4[r+1][c+1]], r >= 1);
            for (let c = 0; c < 4; c++) daftar([m4x4[0][c], m4x4[1][c], m4x4[2][c], m4x4[3][c]], true);
        }
        return { setKotakJambatanMDB, setKotakSemua };
    }

    binaTeras3x3(noInduk, jawa, bazi, kunciUtama, mirrorMode = "INDEX_PLUS5") {
        const d = noInduk.split('').map(Number);
        const c = jawa.digitJawa1, p = jawa.paksiTengah;
        const k0 = kunciUtama[0] ?? 0, k1 = kunciUtama[1] ?? this.indeksPlus5(k0);
        const grid = [
            [(d[0] + p) % 10, (d[1] + k0) % 10, bazi.digit[0]],
            [(d[2] + bazi.digit[1]) % 10, c, (d[3] + jawa.digitJawa2) % 10],
            [(k1 + d[0]) % 10, (bazi.digit[1] + p) % 10, (d[1] + d[3]) % 10]
        ];
        return { grid, bayangan: grid.map(row => row.map(v => this.bayanganDigit(v, mirrorMode))) };
    }

    // =========================================================================
    // ENJIN TERAS v5.1: 3 EJEN BEBAS + PENGESAN SEGITIGA & PETAK 2D (CLIQUE △)
    // =========================================================================
    jalankan3EjenTopDown({
        operatorMode, tarikhObj, matriksTarikh, polaMDB, m4x4, kotak4x4,
        m3x3Teras, m3x3Bayangan, cartaNota, cartaDigitUnik,
        missing, streakHilang, lockDominan, kunciUtama, kunciSekunder,
        drawMinus7, enableCermin, enableHeatTegak, matriksKedudukan, heatPairsMap,
        setRekodSudahKeluar
    }) {
        const digitMDB = [...new Set(matriksTarikh.grid.flat().map(String))];
        const paksiStr = String(matriksTarikh.pusat);
        const eBayangStr = matriksTarikh.pelengkapPlus5.length ? String(matriksTarikh.pelengkapPlus5[0]) : "";

        const setDigitTeras = new Set(m3x3Teras.flat().map(String));
        const setDigitBayang = m3x3Bayangan ? new Set(m3x3Bayangan.flat().map(String)) : new Set();
        const setDigitNota = cartaNota ? new Set(cartaNota.gridUtama.flat().map(String)) : new Set();
        const setDigitNotaBayang = (cartaNota && enableCermin) ? new Set(cartaNota.gridBayangan.flat().map(String)) : new Set();
        const setHilangNota = cartaNota ? new Set(cartaNota.hilangUtama.map(String)) : new Set();
        const setDigit4x4 = new Set(m4x4.flat().map(String));
        const setBaris4Missing = new Set(m4x4[3].map(String));

        const setMissing = new Set(missing.map(String));
        const setKunciUtama = new Set(kunciUtama.map(String));
        const setKunciSekunder = new Set(kunciSekunder.map(String));
        const drawPairTindihan = drawMinus7 ? drawMinus7.pairTindihan : [];
        const drawPairTeras = drawMinus7 ? drawMinus7.pairTeras : [];

        const setSambungMDB3D = this.ekstrakLaluanBersambung3x3(matriksTarikh.grid);
        const setSambungTeras3D = this.ekstrakLaluanBersambung3x3(m3x3Teras);
        const setSambungNota3D = cartaNota ? this.ekstrakLaluanBersambung3x3(cartaNota.gridUtama) : new Set();

        const hari = tarikhObj.getDay();
        const semakNisbahToto = (str4) => {
            let ganjil = 0;
            str4.split('').forEach(ch => { if (Number(ch) % 2 !== 0) ganjil++; });
            return hari === 6 ? (ganjil === 2 || ganjil === 3) : (ganjil >= 1 && ganjil <= 3);
        };

        const kiraSub3Padan = (norm4, set3D) => {
            let hit = 0;
            const arr = norm4.split('');
            for (let i = 0; i < 4; i++) {
                if (set3D.has(arr.filter((_, idx) => idx !== i).join(''))) hit++;
            }
            return hit;
        };

        // 1. BINA KOLAM LENGKAP SEMUA CALON 4D SAH
        const semua4D_4MDB = this.janaKombinasi(digitMDB, 4).map(c => c.sort().join(''));
        const semua4D_PecahPaksi = eBayangStr
            ? this.janaKombinasi(digitMDB, 3).map(c => [...c, eBayangStr].sort().join(''))
            : [];

        const ejen1Calon = [];
        const ejen2Calon = [];
        const ejen3Calon = [];

        const nilaiSemua = (norm, isPecahPaksi) => {
            if (operatorMode === "TOTO" && !semakNisbahToto(norm)) return;
            const arr = norm.split('');
            const infoPola = polaMDB.petaPola.get(norm) || null;
            const dariKotak4x4 = kotak4x4.setKotakJambatanMDB.has(norm) || kotak4x4.setKotakSemua.has(norm);
            const dariDigitUnik = cartaDigitUnik.setKotak4D.has(norm);
            const padanDrawTindihan = drawPairTindihan.some(p => norm.includes(p[0]) && norm.includes(p[1]));
            const padanDrawTeras = drawPairTeras.some(p => norm.includes(p[0]) && norm.includes(p[1]));

            const bilTeras = arr.filter(d => setDigitTeras.has(d)).length;
            const bilBayang = m3x3Bayangan ? arr.filter(d => setDigitBayang.has(d)).length : 0;
            const bilNota = arr.filter(d => setDigitNota.has(d)).length;
            const bilNotaBay = arr.filter(d => setDigitNotaBayang.has(d)).length;
            const bil4x4 = arr.filter(d => setDigit4x4.has(d)).length;
            const bilMissing = arr.filter(d => setMissing.has(d)).length;
            const bilKunciU = arr.filter(d => setKunciUtama.has(d)).length;
            const bilKunciS = arr.filter(d => setKunciSekunder.has(d)).length;

            const subMDB = kiraSub3Padan(norm, setSambungMDB3D);
            const subTeras = kiraSub3Padan(norm, setSambungTeras3D);
            const subNota = kiraSub3Padan(norm, setSambungNota3D);

            let bilCartaSokong = isPecahPaksi ? 1 : 2;
            if (bilTeras >= 3) bilCartaSokong++;
            if (bilNota >= 3) bilCartaSokong++;
            if (bil4x4 >= 3) bilCartaSokong++;
            if (dariDigitUnik) bilCartaSokong++;

            const isUlangRekod = setRekodSudahKeluar.has(norm);
            if (isUlangRekod && !infoPola && !padanDrawTindihan && bilCartaSokong < 4) return;

            const jumlahDigit = arr.reduce((a, b) => a + Number(b), 0);
            const adaBayanganDalaman = this.adaPasanganPlus5(norm);
            const shadowPaksi = this.janaShadowPaksi(norm, paksiStr, eBayangStr);

            const buatObj = (ejenId, ejenNama, skorAsal) => {
                let s = skorAsal;
                if (isUlangRekod && !infoPola && !padanDrawTindihan) s -= 3.0;
                return {
                    nombor: norm,
                    shadowPaksi,
                    skor: Number(s.toFixed(2)),
                    ejenId,
                    ejenNama,
                    isZon1: ejenId === "E1",
                    isZon2: ejenId !== "E1",
                    jumlahDigit,
                    padanDrawTindihan,
                    adaBayanganDalaman,
                    dariKotak4x4,
                    dariKotakTarikh: Boolean(infoPola && infoPola.jenis === "O"),
                    polaMDB: infoPola ? infoPola.label : "",
                    dariDigitUnik,
                    adaPelengkapPlus5: isPecahPaksi,
                    isUlangRekod,
                    bilCartaSokong,
                    bilPair2D: 0,
                    isClique4D: false
                };
            };

            if (!isPecahPaksi) {
                let s1 = 0;
                if (infoPola) {
                    const pMap = { O: 8.0, T: 6.0, Z: 6.0, Y: 5.0, H: 4.5 };
                    s1 += pMap[infoPola.jenis] || 4.5;
                }
                s1 += subMDB * 2.5 + subTeras * 2.5 + subNota * 2.5;
                if (bilTeras === 4) s1 += 7.0; else if (bilTeras === 3) s1 += 3.0;
                if (bilNota === 4) s1 += 7.5; else if (bilNota === 3) s1 += 3.5;
                if (bilNotaBay === 4) s1 += 3.0;
                if (dariDigitUnik) s1 += 3.5;
                s1 += Math.min(bilKunciU * 2.0 + bilKunciS * 1.0, 5.5);
                if (adaBayanganDalaman) s1 += 2.0;
                if (s1 >= 14.0) ejen1Calon.push(buatObj("E1", "Ejen 1: Tulen Carta", s1));
            }

            if (!isPecahPaksi && bilMissing >= 1) {
                let s2 = 0;
                if (kotak4x4.setKotakJambatanMDB.has(norm)) s2 += 8.5;
                else if (kotak4x4.setKotakSemua.has(norm)) s2 += 5.0;
                if (bil4x4 === 4) s2 += 6.0; else if (bil4x4 === 3) s2 += 2.5;
                s2 += Math.min(bilMissing * 4.2, 10.5);
                const bilBaris4 = arr.filter(d => setBaris4Missing.has(d)).length;
                s2 += Math.min(bilBaris4 * 2.0, 4.5);
                let bonusStreak = 0;
                arr.forEach(d => { if (streakHilang[Number(d)] >= 2) bonusStreak += 2.0; });
                s2 += Math.min(bonusStreak, 4.0);
                if (bilTeras >= 3) s2 += 3.0;
                if (bilNota >= 3) s2 += 3.0;
                if (infoPola) s2 += 3.5;
                if (s2 >= 15.0) ejen2Calon.push(buatObj("E2", "Ejen 2: Missing & 4×4", s2));
            }

            if (isPecahPaksi || padanDrawTindihan) {
                let s3 = 0;
                if (isPecahPaksi) s3 += 6.5;
                if (padanDrawTindihan) s3 += 11.0;
                else if (padanDrawTeras) s3 += 3.5;
                if (infoPola && infoPola.isBayang) s3 += 7.5;
                else if (infoPola) s3 += 4.5;
                if (bilNota >= 3) s3 += 5.0;
                if (bilNotaBay >= 3) s3 += 3.5;
                if (bilBayang >= 3) s3 += 4.0;
                if (dariKotak4x4) s3 += 4.5;
                if (bilMissing >= 1) s3 += Math.min(bilMissing * 2.5, 5.0);
                if (arr.some(d => setHilangNota.has(d))) s3 += 2.5;
                if (adaBayanganDalaman) s3 += 2.5;
                if (s3 >= 15.0) ejen3Calon.push(buatObj("E3", "Ejen 3: Pecah Paksi / Draw-7", s3));
            }
        };

        semua4D_4MDB.forEach(n => nilaiSemua(n, false));
        semua4D_PecahPaksi.forEach(n => nilaiSemua(n, true));

        const prosesTegak = (senarai) => {
            const top = senarai.sort((a, b) => b.skor - a.skor).slice(0, 30);
            if (!enableHeatTegak || !matriksKedudukan) return top;
            return top.map(item => {
                const t = this.susunTegak4D(item.nombor, matriksKedudukan, heatPairsMap || new Map(), operatorMode);
                const bHeat = Math.min(t.pairPanasPadan.length * 1.5, 3.0);
                return { ...item, skor: Number((item.skor + bHeat).toFixed(2)), tegak: t.tegak, pairPanasPadan: t.pairPanasPadan };
            }).sort((a, b) => b.skor - a.skor);
        };

        const poolE1 = prosesTegak(ejen1Calon);
        const poolE2 = prosesTegak(ejen2Calon);
        const poolE3 = prosesTegak(ejen3Calon);

        // 2. EKSTRAK TOP 12 2D TERLEBIH DAHULU (SUMBER CLIQUE YANG TERBUKTI 7/7)
        const peta2D = new Map();
        const sumbang2D = (pool, faktor) => {
            pool.slice(0, 12).forEach((item4, idx) => {
                const w = (12 - idx) * faktor;
                const d = item4.nombor.split('');
                for (let i = 0; i < 4; i++) {
                    for (let j = i + 1; j < 4; j++) {
                        const p = d[i] + d[j];
                        peta2D.set(p, (peta2D.get(p) || 0) + w);
                    }
                }
            });
        };
        sumbang2D(poolE1, 1.0);
        sumbang2D(poolE2, 1.0);
        sumbang2D(poolE3, 0.9);
        drawPairTindihan.forEach(p => peta2D.set(p, (peta2D.get(p) || 0) + 18.0));

        const setDrawTindihan = new Set(drawPairTindihan);
        const hasil2D = Array.from(peta2D.entries())
            .map(([nombor, skor]) => ({
                nombor,
                skor: Number(skor.toFixed(2)),
                isDrawTindihan: setDrawTindihan.has(nombor),
                isKembar: nombor[0] === nombor[1]
            }))
            .sort((a, b) => b.skor - a.skor)
            .slice(0, 12);

        const setTop12_2D = new Set(hasil2D.map(x => x.nombor));
        const petaSkorTop2D = new Map(hasil2D.map(x => [x.nombor, x.skor]));

        // 3. PENGESAN SEGITIGA 2D (3/3 PAIR) & PETAK 4D (>=4/6 PAIR)
        const digitAktif2D = [...new Set(hasil2D.flatMap(x => x.nombor.split('')))].sort();
        const clique3DList = [];
        if (digitAktif2D.length >= 3) {
            this.janaKombinasi(digitAktif2D, 3).forEach(([a, b, c]) => {
                const p1 = a + b, p2 = a + c, p3 = b + c;
                if (setTop12_2D.has(p1) && setTop12_2D.has(p2) && setTop12_2D.has(p3)) {
                    const norm3 = a + b + c;
                    const skorSegitiga = (petaSkorTop2D.get(p1) || 0) + (petaSkorTop2D.get(p2) || 0) + (petaSkorTop2D.get(p3) || 0);
                    clique3DList.push({
                        nombor: norm3,
                        norm: norm3,
                        shadowPaksi: this.janaShadowPaksi(norm3, paksiStr, eBayangStr),
                        skor: Number(skorSegitiga.toFixed(2)),
                        kekerapanF4D: 3,
                        ejenId: "CQ",
                        ejenNama: "Segitiga 2D Clique (3/3 Pair)",
                        isClique: true,
                        dalamMDB: setSambungMDB3D.has(norm3),
                        dalam4x4: norm3.split('').every(d => setDigit4x4.has(d)),
                        dalamNota: setSambungNota3D.has(norm3),
                        padanDrawTindihan: drawPairTindihan.some(p => norm3.includes(p[0]) && norm3.includes(p[1])),
                        adaPelengkapPlus5: eBayangStr ? norm3.includes(eBayangStr) : false
                    });
                }
            });
            clique3DList.sort((a, b) => b.skor - a.skor);
        }

        // Imbas Petak 4D (>= 4/6 pasangan dalam Top 12 2D) daripada gabungan kolam E1, E2, E3
        const petaSemua4D = new Map();
        [...poolE1, ...poolE2, ...poolE3].forEach(item => {
            const d = item.nombor.split('');
            let bilPair = 0;
            for (let i = 0; i < 4; i++) {
                for (let j = i + 1; j < 4; j++) {
                    if (setTop12_2D.has(d[i] + d[j])) bilPair++;
                }
            }
            const sedia = petaSemua4D.get(item.nombor);
            if (!sedia || item.skor > sedia.skor) {
                petaSemua4D.set(item.nombor, { ...item, bilPair2D: bilPair, isClique4D: bilPair >= 4 });
            }
        });

        const clique4DList = Array.from(petaSemua4D.values())
            .filter(x => x.bilPair2D >= 4)
            .map(x => ({ ...x, ejenId: "CQ", ejenNama: `Petak 2D Clique (${x.bilPair2D}/6 Pair)` }))
            .sort((a, b) => (b.bilPair2D - a.bilPair2D) || (b.skor - a.skor));

        // 4. PILIH TOP 5 F4D: Hingga 2 Petak 2D Clique (CQ) + Wakil Bebas E1, E2, E3
        const hasil4D = [];
        const sudah4D = new Set();
        const ambilUnik = (pool, bil, elakSama3 = true) => {
            let dapat = 0;
            for (const item of pool) {
                if (dapat >= bil || hasil4D.length >= 5) break;
                if (sudah4D.has(item.nombor)) continue;
                if (elakSama3 && hasil4D.length > 0) {
                    const terlaluSama = hasil4D.some(prev =>
                        item.nombor.split('').filter(d => prev.nombor.includes(d)).length >= 3
                    );
                    if (terlaluSama && pool.length > 4) continue;
                }
                hasil4D.push(item);
                sudah4D.add(item.nombor);
                dapat++;
            }
            if (dapat < bil && hasil4D.length < 5) {
                for (const item of pool) {
                    if (dapat >= bil || hasil4D.length >= 5) break;
                    if (sudah4D.has(item.nombor)) continue;
                    hasil4D.push(item);
                    sudah4D.add(item.nombor);
                    dapat++;
                }
            }
        };

        ambilUnik(clique4DList, 2, true);
        ambilUnik(poolE1, 1, true);
        ambilUnik(poolE2, 1, true);
        ambilUnik(poolE3, 1, true);
        // Jika belum cukup 5 (cth. hari tiada Clique 4D >=4/6), isi baki daripada E1 & E2
        if (hasil4D.length < 5) ambilUnik(poolE1, 5 - hasil4D.length, true);
        if (hasil4D.length < 5) ambilUnik(poolE2, 5 - hasil4D.length, true);

        // 5. PILIH TOP 4 HOT 3D + 2 SOLID 3D: Utamakan Segitiga Penuh 3/3 (CQ △) + Top-Down E1/E2/E3
        const ekstrak3DTopDown = (pool4D, ejenId, ejenNama, bilAmbil, sudah3DGlobal) => {
            const peta3 = new Map();
            pool4D.slice(0, 15).forEach((item4, rankIdx) => {
                const beratRank = (15 - rankIdx) * 0.4 + item4.skor * 0.12;
                const arr = item4.nombor.split('');
                for (let i = 0; i < 4; i++) {
                    const sub3 = arr.filter((_, idx) => idx !== i).join('');
                    const sedia = peta3.get(sub3) || {
                        nombor: sub3,
                        norm: sub3,
                        shadowPaksi: this.janaShadowPaksi(sub3, paksiStr, eBayangStr),
                        skor: 0,
                        kekerapanF4D: 0,
                        ejenId,
                        ejenNama,
                        isClique: false,
                        dalamMDB: setSambungMDB3D.has(sub3),
                        dalam4x4: sub3.split('').every(d => setDigit4x4.has(d)),
                        dalamNota: setSambungNota3D.has(sub3),
                        padanDrawTindihan: drawPairTindihan.some(p => sub3.includes(p[0]) && sub3.includes(p[1])),
                        adaPelengkapPlus5: eBayangStr ? sub3.includes(eBayangStr) : false
                    };
                    sedia.skor += beratRank;
                    sedia.kekerapanF4D += 1;
                    peta3.set(sub3, sedia);
                }
            });

            const susun3 = Array.from(peta3.values())
                .map(x => ({ ...x, skor: Number(x.skor.toFixed(2)) }))
                .sort((a, b) => b.skor - a.skor);

            const terpilih = [];
            for (const item of susun3) {
                if (terpilih.length >= bilAmbil) break;
                if (sudah3DGlobal.has(item.norm)) continue;
                terpilih.push(item);
                sudah3DGlobal.add(item.norm);
            }
            return terpilih;
        };

        const sudah3D = new Set();
        const hasil3DHot = [];

        // Masuk hingga 2 Segitiga Penuh 3/3 (CQ △) ke dalam Hot 3D
        for (const cq of clique3DList) {
            if (hasil3DHot.length >= 2) break;
            if (sudah3D.has(cq.norm)) continue;
            hasil3DHot.push(cq);
            sudah3D.add(cq.norm);
        }

        // Lengkapkan baki Hot 3D (jumlah 4 set) daripada E1 & E2
        const bakiHot = 4 - hasil3DHot.length;
        const bilE1 = Math.ceil(bakiHot / 2);
        const bilE2 = bakiHot - bilE1;
        hasil3DHot.push(...ekstrak3DTopDown(poolE1, "E1", "Ejen 1: Tulen Carta", bilE1, sudah3D));
        hasil3DHot.push(...ekstrak3DTopDown(poolE2, "E2", "Ejen 2: Missing & 4×4", bilE2, sudah3D));

        // Solid 3D: 2 set daripada Ejen 3 (Pecah Paksi & Draw -7)
        const hasil3DNormal = ekstrak3DTopDown(poolE3, "E3", "Ejen 3: Pecah Paksi / Draw-7", 2, sudah3D);

        return { hasil4D, hasil3DHot, hasil3DNormal, hasil2D, poolE1, poolE2, poolE3 };
    }

    susun4DKembar(
        operatorMode, hasil3DHot, hasil3DNormal, missing, streakHilang, lockDominan,
        kunciUtama, bazi, m4x4, matriksTarikh, m3x3Teras, m3x3Bayangan, cartaNota,
        enableCermin, drawMinus7, enableHeatTegak, matriksKedudukan, heatPairsMap
    ) {
        const petaKembar = new Map();
        const setHilang = new Set(missing.map(String));
        const setKunciUtama = new Set(kunciUtama.map(String));
        const setBazi = new Set((bazi?.digit || []).map(String));
        const setPelengkapPlus5 = new Set((matriksTarikh?.pelengkapPlus5 || []).map(String));
        const lockStr = (lockDominan !== null && lockDominan !== undefined) ? String(lockDominan) : "";

        const senaraiGridAktif = [matriksTarikh.grid, m4x4, m3x3Teras];
        if (enableCermin && m3x3Bayangan) senaraiGridAktif.push(m3x3Bayangan);
        if (cartaNota) {
            senaraiGridAktif.push(cartaNota.gridUtama);
            if (enableCermin) senaraiGridAktif.push(cartaNota.gridBayangan);
        }
        const setUlangCarta = this.kesanDigitBerulangCarta(senaraiGridAktif);
        const setUlangDraw = new Set(drawMinus7?.digitUlangDraw || []);
        const drawPairTindihan = drawMinus7 ? drawMinus7.pairTindihan : [];

        [...hasil3DHot, ...hasil3DNormal].forEach((item3, idx) => {
            const dUnik = [...new Set(item3.norm.split(''))];
            if (dUnik.length !== 3) return;
            dUnik.forEach(dup => {
                const norm = (item3.norm + dup).split('').sort().join('');
                let skor = item3.skor * 0.5 + (idx < 4 ? 6.0 : 4.5);
                const sebabKembar = [];
                if (setHilang.has(dup)) { skor += 3.5; sebabKembar.push("Missing"); }
                if (dup === lockStr) { skor += 2.5; sebabKembar.push("Lock"); }
                if (setKunciUtama.has(dup)) { skor += 3.0; sebabKembar.push("Kunci"); }
                if (setBazi.has(dup)) { skor += 2.5; sebabKembar.push("BaZi"); }
                if (setPelengkapPlus5.has(dup)) { skor += 3.5; sebabKembar.push("Pelengkap +5"); }
                if (setUlangCarta.has(dup)) { skor += 3.0; sebabKembar.push("Ulang Carta"); }
                if (setUlangDraw.has(dup)) { skor += 3.0; sebabKembar.push("Ulang Draw"); }
                if (heatPairsMap && heatPairsMap.has(dup + dup)) skor += 3.5;

                const punyaPlus5 = this.adaPasanganPlus5(norm);
                if (punyaPlus5) skor += 2.0;
                const padanDrawTindihan = drawPairTindihan.some(p => norm.includes(p[0]) && norm.includes(p[1]));
                if (padanDrawTindihan) skor += 4.5;

                const rekod = petaKembar.get(norm);
                if (!rekod || skor > rekod.skor) {
                    petaKembar.set(norm, {
                        nombor: norm,
                        skor: Number(skor.toFixed(2)),
                        terasAsal: item3.norm,
                        digitKembar: dup,
                        sebabKembar,
                        padanDrawTindihan,
                        adaBayanganDalaman: punyaPlus5
                    });
                }
            });
        });

        let senaraiKembar = Array.from(petaKembar.values()).sort((a, b) => b.skor - a.skor).slice(0, 20);
        if (enableHeatTegak && matriksKedudukan) {
            senaraiKembar = senaraiKembar.map(item => {
                const t = this.susunTegak4D(item.nombor, matriksKedudukan, heatPairsMap || new Map(), operatorMode);
                return { ...item, tegak: t.tegak, pairPanasPadan: t.pairPanasPadan };
            });
        }

        const hasilTop2 = [], terasDipakai = new Set(), kembarDipakai = new Set();
        for (const item of senaraiKembar) {
            if (hasilTop2.length >= 2) break;
            if (terasDipakai.has(item.terasAsal) || kembarDipakai.has(item.digitKembar)) continue;
            hasilTop2.push(item);
            terasDipakai.add(item.terasAsal);
            kembarDipakai.add(item.digitKembar);
        }
        return hasilTop2;
    }

    jana({
        operatorMode = "GDLOTTO",
        mirrorMode = "INDEX_PLUS5",
        noInduk = "1498",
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
        const matriksKedudukan = enableHeatTegak ? this.binaMatriksKedudukan(bersihInduk, historyArr, operatorMode) : null;

        const jawa = this.dapatkanKalendarJawa(tarikhObj);
        const bazi = this.dapatkanElemenBazi(tarikhObj);
        const { utama: kunciUtama, sekunder: kunciSekunder } = this.kiraKunciTarikhUtamaSekunder(tarikhObj);

        const matriksTarikh = this.binaMatriksTarikh(tarikhObj);
        const paksi1D = this.analisisPaksi1D(matriksTarikh);
        const polaMDB = this.ekstrakPolaMDB(matriksTarikh.grid, matriksTarikh.pelengkapPlus5);

        const cartaNota = enableCartaPlusMinus7 ? this.binaCartaPlusMinus7(tarikhObj, mirrorMode) : null;
        const cartaDigitUnik = this.binaCartaDigitUnikGD(tarikhObj, drawEfektif);
        const drawMinus7 = enableDrawMinus7 ? this.kiraFormulaDrawMinus7(drawEfektif) : null;

        const { senaraiPodium, missing, streakHilang, tekananTinggi, lockDominan } = this.kesanNomborKunciLock(
            bersihInduk, historyArr, kunciUtama, bazi, matriksTarikh, cartaNota, enableCermin
        );

        const info4x4 = this.binaCarta4x4SejarahMatrix(
            cartaDigitUnik, matriksTarikh, missing, streakHilang, kunciUtama, bazi, mirrorMode
        );
        const m4x4 = info4x4.grid;
        const kotak4x4 = this.ekstrakKotak4x4(m4x4);

        const { grid: m3x3Teras, bayangan: m3x3BayanganMentah } = this.binaTeras3x3(
            bersihInduk, jawa, bazi, kunciUtama, mirrorMode
        );
        const m3x3Bayangan = enableCermin ? m3x3BayanganMentah : null;

        const setRekodSudahKeluar = new Set(
            [bersihInduk, ...historyArr.slice(0, 14)].map(s => s.split('').sort().join(''))
        );

        const { hasil4D, hasil3DHot, hasil3DNormal, hasil2D } = this.jalankan3EjenTopDown({
            operatorMode, tarikhObj, matriksTarikh, polaMDB, m4x4, kotak4x4,
            m3x3Teras, m3x3Bayangan, cartaNota, cartaDigitUnik,
            missing, streakHilang, lockDominan, kunciUtama, kunciSekunder,
            drawMinus7, enableCermin, enableHeatTegak, matriksKedudukan, heatPairsMap,
            setRekodSudahKeluar
        });

        const hasil4DKembar = this.susun4DKembar(
            operatorMode, hasil3DHot, hasil3DNormal, missing, streakHilang, lockDominan,
            kunciUtama, bazi, m4x4, matriksTarikh, m3x3Teras, m3x3Bayangan, cartaNota,
            enableCermin, drawMinus7, enableHeatTegak, matriksKedudukan, heatPairsMap
        );

        const fmtShadow = (item) => (item.shadowPaksi ? `${item.nombor} (${item.shadowPaksi})` : item.nombor);
        const pod4DItem = hasil4D[0];
        const pod4DTeks = pod4DItem
            ? `[${pod4DItem.ejenId}] ${fmtShadow(pod4DItem)}${pod4DItem.tegak ? ` [Tegak: ${pod4DItem.tegak}]` : ""}`
            : "-";

        return {
            operatorMode, mirrorMode, infoCermin, indukBayangan, tarikhObj, modHari, paksi1D,
            noInduk: bersihInduk, senaraiPodium, enableCermin, enableCartaPlusMinus7,
            enableDrawMinus7, enableHeatTegak, drawMinus7, jawa, bazi, kunciUtama, kunciSekunder,
            missing, streakHilang, tekananTinggi, lockDominan, info4x4, m4x4, m3x3Teras, m3x3Bayangan,
            cartaDigitUnik, matriksTarikh, cartaNota, hasil2D, hasil3DHot, hasil3DNormal, hasil4D, hasil4DKembar,
            pod: {
                duaD: hasil2D.slice(0, 3).map(x => x.nombor),
                tigaD: [
                    ...hasil3DHot.slice(0, 3).map(fmtShadow),
                    ...(hasil3DNormal[0] ? [fmtShadow(hasil3DNormal[0])] : [])
                ],
                empatD: pod4DTeks,
                kembar: hasil4DKembar.slice(0, 2).map(x => (x.tegak ? `${x.nombor}➔${x.tegak}` : x.nombor))
            }
        };
    }
}

// === PENGURUS SIMPANAN KEKAL (LOCALSTORAGE) & AUTO BACKTEST TARIKH ===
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
            noInduk: "1498",
            drawNo: "",
            history: "7137\n2493\n1395\n6493\n1899\n9359\n5326\n5927\n0740\n7157\n4692\n0194\n2834\n4030\n0953\n2587\n5370\n5983\n0855\n0686\n4667\n4765\n9746",
            heatPairs: "18:54, 33:49, 83:43, 46:40, 03:40, 05:40, 23:39, 89:39, 07:38, 69:37, 16:36, 61:36, 13:45, 17:44, 11:44",
            rekodTarikh: {
                "2026-12-18": ["1498", "7137", "2493"],
                "2026-12-17": ["1395", "6493", "1899"],
                "2026-12-16": ["9359", "5326", "5927"],
                "2026-12-15": ["0740", "7157", "4692"],
                "2026-12-14": ["0194", "2834", "4030"],
                "2026-12-13": ["0953", "2587", "5370"],
                "2026-12-12": ["5983", "0855", "0686"],
                "2026-12-11": ["4667", "4765", "9746"]
            },
            sejarahAsas: []
        },
        TOTO: {
            noInduk: "0198",
            drawNo: "6226/26",
            history: "3890\n0031\n7859\n8309\n1743\n7256\n9675\n0997",
            heatPairs: "",
            rekodTarikh: {},
            sejarahAsas: ["0198", "3890", "0031", "7859", "8309", "1743", "7256", "9675", "0997"]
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

function salinObj(obj) { return JSON.parse(JSON.stringify(obj)); }

function formatTarikhISO(tarikhObj) {
    return `${tarikhObj.getFullYear()}-${String(tarikhObj.getMonth() + 1).padStart(2, '0')}-${String(tarikhObj.getDate()).padStart(2, '0')}`;
}

function selarasRekodTarikhOperator(opData, lalaiData) {
    const hasil = { ...salinObj(lalaiData), ...(opData || {}) };
    if (!hasil.rekodTarikh || typeof hasil.rekodTarikh !== "object") {
        hasil.rekodTarikh = salinObj(lalaiData.rekodTarikh || {});
    } else if (lalaiData.rekodTarikh) {
        for (const [k, v] of Object.entries(lalaiData.rekodTarikh)) {
            if (!hasil.rekodTarikh[k] || k === "2026-12-17" || k === "2026-12-18") hasil.rekodTarikh[k] = [...v];
        }
    }
    const semuaTersimpan = [
        ...(hasil.noInduk ? [hasil.noInduk.replace(/\D/g, "")] : []),
        ...enjin.ekstrakSejarah(hasil.history || "")
    ].filter(s => s.length === 4);
    if (!Array.isArray(hasil.sejarahAsas)) {
        const setBertarikh = new Set(Object.values(hasil.rekodTarikh).flat());
        hasil.sejarahAsas = semuaTersimpan.filter(n => !setBertarikh.has(n));
    }
    return hasil;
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
                GDLOTTO: selarasRekodTarikhOperator(parsed.dataOperator?.GDLOTTO, DATA_LALAI.dataOperator.GDLOTTO),
                TOTO: selarasRekodTarikhOperator(parsed.dataOperator?.TOTO, DATA_LALAI.dataOperator.TOTO)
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

function simpanBorangKeMemori(opTarget = operatorSemasa, nota = null, kemasKiniAsas = false) {
    const rec = simpanan.dataOperator[opTarget];
    if (rec) {
        rec.noInduk = document.getElementById("noInduk").value.trim();
        rec.drawNo = document.getElementById("drawNoInput").value.trim();
        rec.history = document.getElementById("historyInput").value;
        rec.heatPairs = document.getElementById("heatPairsInput").value.trim();
        if (kemasKiniAsas) {
            const setBertarikh = new Set(Object.values(rec.rekodTarikh || {}).flat());
            const semasaList = [
                ...(rec.noInduk ? [rec.noInduk.replace(/\D/g, "")] : []),
                ...enjin.ekstrakSejarah(rec.history)
            ].filter(s => s.length === 4);
            rec.sejarahAsas = semasaList.filter(n => !setBertarikh.has(n));
        }
    }
    simpanan.operatorAktif = document.getElementById("operatorMode").value;
    simpanan.mirrorMode = document.getElementById("mirrorMode").value;
    simpanan.enableCermin = document.getElementById("enableCermin").checked;
    simpanan.enableCartaPlusMinus7 = document.getElementById("enableCartaPlusMinus7").checked;
    simpanan.enableDrawMinus7 = document.getElementById("enableDrawMinus7").checked;
    simpanan.enableHeatTegak = document.getElementById("enableHeatTegak").checked;
    tulisSimpanan(nota);
}

function selarasSejarahIkutTarikh(opTarget = operatorSemasa) {
    const rec = simpanan.dataOperator[opTarget];
    if (!rec || !rec.rekodTarikh) return null;

    const tarikhObj = enjin.parseTarikh(document.getElementById("drawDate").value);
    const isoDipilih = formatTarikhISO(tarikhObj);
    const semuaTarikh = Object.keys(rec.rekodTarikh).sort((a, b) => b.localeCompare(a));
    if (semuaTarikh.length === 0) return null;

    const layakSebelum = [], setDisembunyikan = new Set();
    let bilTarikhSembunyi = 0;

    semuaTarikh.forEach(tKey => {
        const list = rec.rekodTarikh[tKey] || [];
        if (tKey < isoDipilih) layakSebelum.push(...list);
        else { bilTarikhSembunyi++; list.forEach(n => setDisembunyikan.add(n)); }
    });

    const asasTapis = (rec.sejarahAsas || []).filter(n => !setDisembunyikan.has(n));
    const gabungan = [...layakSebelum, ...asasTapis];

    if (gabungan.length > 0) {
        document.getElementById("noInduk").value = gabungan[0];
        document.getElementById("historyInput").value = gabungan.slice(1, 120).join("\n");
    } else if (bilTarikhSembunyi > 0) {
        document.getElementById("historyInput").value = "";
    }

    const dd = String(tarikhObj.getDate()).padStart(2, '0');
    const mm = String(tarikhObj.getMonth() + 1).padStart(2, '0');
    return bilTarikhSembunyi > 0
        ? `Backtest ${dd}/${mm}/${tarikhObj.getFullYear()}: ${bilTarikhSembunyi} hari podium disembunyikan`
        : `Tarikh ${dd}/${mm}/${tarikhObj.getFullYear()}: Semua rekod podium dipulihkan`;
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
    kemasKiniBadgeSimpanan(selarasSejarahIkutTarikh(op));
}

function kemasKiniAutoDrawGD() {
    if (document.getElementById("operatorMode").value !== "GDLOTTO") return;
    document.getElementById("drawNoInput").value = enjin.kiraNoCabutanGD(enjin.parseTarikh(document.getElementById("drawDate").value));
}

function tetapkanTarikhHariIni(elDate) {
    if (!elDate) return;
    const s = new Date();
    const yyyy = s.getFullYear(), mm = String(s.getMonth() + 1).padStart(2, '0'), dd = String(s.getDate()).padStart(2, '0');
    elDate.value = elDate.type === 'date' ? `${yyyy}-${mm}-${dd}` : `${dd}/${mm}/${yyyy}`;
}

function rekodPodiumBaru() {
    const p1 = document.getElementById("baru1st").value.replace(/\D/g, "");
    const p2 = document.getElementById("baru2nd").value.replace(/\D/g, "");
    const p3 = document.getElementById("baru3rd").value.replace(/\D/g, "");
    if (p1.length !== 4) { alert("Sila masukkan sekurang-kurangnya 1st Prize 4 digit (cth: 1498)."); return; }
    if ((p2 && p2.length !== 4) || (p3 && p3.length !== 4)) { alert("2nd dan 3rd Prize mestilah tepat 4 digit jika diisi."); return; }

    const tarikhObj = enjin.parseTarikh(document.getElementById("drawDate").value);
    const isoTarikh = formatTarikhISO(tarikhObj);
    const rec = simpanan.dataOperator[operatorSemasa];
    const entriHariIni = [p1, ...(p2 ? [p2] : []), ...(p3 ? [p3] : [])];

    if (rec) {
        if (!rec.rekodTarikh || typeof rec.rekodTarikh !== "object") rec.rekodTarikh = {};
        const entriLama = Array.isArray(rec.rekodTarikh[isoTarikh]) ? rec.rekodTarikh[isoTarikh] : [];
        rec.rekodTarikh[isoTarikh] = entriHariIni;
        const setBuang = new Set([...entriLama, ...entriHariIni]);
        rec.sejarahAsas = (rec.sejarahAsas || []).filter(n => !setBuang.has(n));

        const semuaTarikh = Object.keys(rec.rekodTarikh).sort((a, b) => b.localeCompare(a));
        const gabungan = [];
        semuaTarikh.forEach(tKey => { if (tKey <= isoTarikh) gabungan.push(...(rec.rekodTarikh[tKey] || [])); });
        gabungan.push(...(rec.sejarahAsas || []));
        if (gabungan.length > 0) {
            document.getElementById("noInduk").value = gabungan[0];
            document.getElementById("historyInput").value = gabungan.slice(1, 120).join("\n");
        }
    }

    document.getElementById("baru1st").value = "";
    document.getElementById("baru2nd").value = "";
    document.getElementById("baru3rd").value = "";
    const dd = String(tarikhObj.getDate()).padStart(2, '0'), mm = String(tarikhObj.getMonth() + 1).padStart(2, '0');
    simpanBorangKeMemori(operatorSemasa, `✓ Podium ${dd}/${mm}/${tarikhObj.getFullYear()} direkod bersih`);
    kemasKiniLangsungJikaAktif();
}

function eksportSandaran() {
    simpanBorangKeMemori(operatorSemasa);
    const teks = JSON.stringify(simpanan);
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(teks).then(() => {
            kemasKiniBadgeSimpanan("✓ Sandaran disalin");
            alert("Sandaran penuh telah disalin ke clipboard.");
        }).catch(() => prompt("Salin teks sandaran di bawah:", teks));
    } else prompt("Salin teks sandaran di bawah:", teks);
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
                GDLOTTO: selarasRekodTarikhOperator(parsed.dataOperator.GDLOTTO, DATA_LALAI.dataOperator.GDLOTTO),
                TOTO: selarasRekodTarikhOperator(parsed.dataOperator.TOTO, DATA_LALAI.dataOperator.TOTO)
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
    } catch (e) { alert("Teks sandaran tidak sah."); }
}

// === BUTANG AUTO-BACKTEST SEMUA TARIKH (1-KLIK) ===
function jalankanAutoBacktestSemua() {
    const rec = simpanan.dataOperator[operatorSemasa];
    if (!rec || !rec.rekodTarikh) { alert("Tiada rekod tarikh untuk diuji."); return; }

    const semuaTarikh = Object.keys(rec.rekodTarikh).sort((a, b) => a.localeCompare(b));
    if (semuaTarikh.length < 2) { alert("Perlukan sekurang-kurangnya 2 hari rekod podium untuk Auto-Backtest."); return; }

    const box = document.getElementById("hasilAuditBox");
    box.innerHTML = `<div style="font-weight:700;margin-bottom:6px;">Laporan Auto-Backtest v5.1 Clique (${semuaTarikh.length - 1} Cabutan Podium):</div>`;

    const stat = { hari: 0, hit4D: 0, hit3D: 0, hit2D: 0, cq: 0, e1: 0, e2: 0, e3: 0 };

    const ekstrakSub3 = (str4) => {
        const arr = str4.split(''), set = new Set();
        for (let i = 0; i < 4; i++) {
            const sub = arr.filter((_, idx) => idx !== i);
            if (new Set(sub).size === 3) set.add(sub.sort().join(''));
        }
        return Array.from(set);
    };

    for (let idx = 1; idx < semuaTarikh.length; idx++) {
        const tKey = semuaTarikh[idx];
        const podiumHariIni = rec.rekodTarikh[tKey] || [];
        if (podiumHariIni.length === 0) continue;

        const sejarahSebelum = [];
        for (let j = idx - 1; j >= 0; j--) sejarahSebelum.push(...(rec.rekodTarikh[semuaTarikh[j]] || []));
        if (sejarahSebelum.length === 0) continue;

        const res = enjin.jana({
            operatorMode: operatorSemasa,
            mirrorMode: document.getElementById("mirrorMode").value,
            noInduk: sejarahSebelum[0],
            drawDate: tKey,
            drawNoRaw: "",
            historyRaw: sejarahSebelum.slice(1).join("\n"),
            heatPairsRaw: rec.heatPairs || "",
            enableCermin: document.getElementById("enableCermin").checked,
            enableCartaPlusMinus7: document.getElementById("enableCartaPlusMinus7").checked,
            enableDrawMinus7: document.getElementById("enableDrawMinus7").checked,
            enableHeatTegak: document.getElementById("enableHeatTegak").checked
        });

        stat.hari++;
        let kena4D = [], kena3D = [], kena2D = [];

        const semua3D = [...res.hasil3DHot, ...res.hasil3DNormal];
        const set2D = new Set(res.hasil2D.map(x => x.nombor));

        podiumHariIni.forEach(num => {
            const norm4 = num.split('').sort().join('');
            const f4 = res.hasil4D.find(x => x.nombor === norm4 || x.shadowPaksi === norm4);
            if (f4) {
                kena4D.push(`${num}[${f4.ejenId}]`);
                if (f4.ejenId === "CQ") stat.cq++;
                else if (f4.ejenId === "E1") stat.e1++;
                else if (f4.ejenId === "E2") stat.e2++;
                else if (f4.ejenId === "E3") stat.e3++;
            }

            ekstrakSub3(num).forEach(s3 => {
                const m3 = semua3D.find(x => x.norm === s3 || x.shadowPaksi === s3);
                if (m3) {
                    kena3D.push(`${s3}[${m3.ejenId}]`);
                    if (m3.ejenId === "CQ") stat.cq++;
                    else if (m3.ejenId === "E1") stat.e1++;
                    else if (m3.ejenId === "E2") stat.e2++;
                    else if (m3.ejenId === "E3") stat.e3++;
                }
            });

            const dUnik = [...new Set(num.split(''))].sort();
            for (let a = 0; a < dUnik.length; a++) {
                for (let b = a + 1; b < dUnik.length; b++) {
                    if (set2D.has(dUnik[a] + dUnik[b])) kena2D.push(dUnik[a] + dUnik[b]);
                }
            }
        });

        if (kena4D.length) stat.hit4D++;
        if (kena3D.length) stat.hit3D++;
        if (kena2D.length) stat.hit2D++;

        const row = document.createElement("div");
        row.className = "audit-item";
        row.style.fontSize = "0.85rem";
        row.innerHTML =
            `<strong>${tKey}</strong> (${podiumHariIni.join(", ")}) &rarr; ` +
            (kena4D.length ? `<span class="audit-badge ab-4d">4D: ${[...new Set(kena4D)].join(", ")}</span> ` : "") +
            (kena3D.length ? `<span class="audit-badge ab-3d">3D: ${[...new Set(kena3D)].join(", ")}</span> ` : "") +
            (kena2D.length ? `<span class="audit-badge ab-2d">2D: ${[...new Set(kena2D)].slice(0, 4).join(", ")}</span>` : `<span class="audit-badge ab-miss">Kosong</span>`);
        box.appendChild(row);
    }

    const ringkas = document.createElement("div");
    ringkas.style.cssText = "margin-top:8px;padding:8px;background:#fef3c7;border-radius:6px;font-size:0.85rem;";
    ringkas.innerHTML =
        `<strong>Rumusan (${stat.hari} Cabutan Podium):</strong> ` +
        `4D Tembus: <strong>${stat.hit4D}/${stat.hari}</strong> | ` +
        `3D Tembus: <strong>${stat.hit3D}/${stat.hari}</strong> | ` +
        `2D Tembus: <strong>${stat.hit2D}/${stat.hari}</strong><br>` +
        `<strong>Sumbangan (3D+4D):</strong> Clique (△): <strong>${stat.cq}</strong> · E1 (Tulen): <strong>${stat.e1}</strong> · E2 (Missing): <strong>${stat.e2}</strong> · E3 (Pecah Paksi): <strong>${stat.e3}</strong>`;
    box.appendChild(ringkas);
    box.classList.remove("hidden");
}

function renderMatriks(grid, containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = "";
    grid.flat().forEach((val, idx) => {
        const div = document.createElement("div");
        div.className = "cell";
        div.dataset.digit = String(val);

        if (containerId === "gridTarikh" && idx === 4) {
            div.dataset.isPaksiMdb = "1";
            div.dataset.paksiAsal = String(val);
            div.dataset.paksiBayang = String(enjin.indeksPlus5(val));
            div.title = `Paksi MDB Asal: ${val} (Auto-tukar ke ${enjin.indeksPlus5(val)} jika nombor uji tiada ${val})`;
        }

        if (containerId === "grid4x4" && idx >= 12) {
            div.dataset.isMissingRow = "1";
            div.style.border = "2px dashed #d97706";
            div.style.position = "relative";
            div.title = `Digit Hilang (Baris 4): ${val}`;
            div.innerHTML = `${val}<span style="position:absolute;top:1px;right:4px;font-size:0.65rem;font-weight:700;opacity:0.85;">•</span>`;
        } else {
            div.textContent = val;
        }
        el.appendChild(div);
    });
}

function semakPadananDalamCarta(strNombor, kiraanDigitCarta) {
    const perlu = {};
    for (const ch of strNombor) perlu[ch] = (perlu[ch] || 0) + 1;
    let jumlahPadan = 0;
    const setDigitPadan = new Set();
    for (const [digit, bilPerlu] of Object.entries(perlu)) {
        const guna = Math.min(bilPerlu, kiraanDigitCarta[digit] || 0);
        jumlahPadan += guna;
        if (guna > 0) setDigitPadan.add(digit);
    }
    return { lulus: jumlahPadan === strNombor.length, penuh4D: strNombor.length === 4 && jumlahPadan === 4, setDigitPadan };
}

function kemasKiniSorotanCarta() {
    const selPaksiMdb = document.querySelector('#gridTarikh .cell[data-is-paksi-mdb="1"]');
    let modPaksiDual = false, paksiAsalStr = "", paksiBayangStr = "";

    if (selPaksiMdb) {
        paksiAsalStr = selPaksiMdb.dataset.paksiAsal;
        paksiBayangStr = selPaksiMdb.dataset.paksiBayang;
        let adaUjiAsal = false, adaUjiBayang = false;
        nyalaanAktif.forEach((_, strNum) => {
            if (strNum.includes(paksiAsalStr)) adaUjiAsal = true;
            else if (strNum.includes(paksiBayangStr)) adaUjiBayang = true;
        });

        if (nyalaanAktif.size === 0 || !adaUjiBayang) {
            selPaksiMdb.dataset.digit = paksiAsalStr;
            selPaksiMdb.textContent = paksiAsalStr;
            selPaksiMdb.style.border = "";
        } else if (adaUjiBayang && !adaUjiAsal) {
            selPaksiMdb.dataset.digit = paksiBayangStr;
            selPaksiMdb.innerHTML = `${paksiBayangStr}<span style="font-size:0.62rem;vertical-align:super;">*</span>`;
            selPaksiMdb.style.border = "2px dashed #111827";
        } else {
            modPaksiDual = true;
            selPaksiMdb.dataset.digit = paksiAsalStr;
            selPaksiMdb.textContent = `${paksiAsalStr}/${paksiBayangStr}`;
            selPaksiMdb.style.border = "2px dashed #111827";
        }
    }

    const semuaKad = document.querySelectorAll("#outputArea .matrix-card");
    const rekodStat = new Map();
    nyalaanAktif.forEach((_, strNum) => rekodStat.set(strNum, { penuh4D: 0, penuh3D: 0 }));

    semuaKad.forEach(kad => {
        const selKad = kad.querySelectorAll(".cell");
        const kadTerpapar = !kad.classList.contains("hidden");
        const kiraanDigitCarta = {};
        selKad.forEach(cell => {
            const d = cell.dataset.digit;
            kiraanDigitCarta[d] = (kiraanDigitCarta[d] || 0) + 1;
            if (cell.dataset.isPaksiMdb === "1" && modPaksiDual) {
                kiraanDigitCarta[paksiBayangStr] = (kiraanDigitCarta[paksiBayangStr] || 0) + 1;
            }
        });

        const nyalaanLayak = [];
        nyalaanAktif.forEach((warna, strNum) => {
            const hasil = semakPadananDalamCarta(strNum, kiraanDigitCarta);
            if (hasil.lulus) {
                nyalaanLayak.push({ strNum, warna, setDigitPadan: hasil.setDigitPadan });
                if (kadTerpapar) {
                    const st = rekodStat.get(strNum);
                    if (hasil.penuh4D) st.penuh4D++;
                    else st.penuh3D++;
                }
            }
        });

        selKad.forEach(cell => {
            const d = cell.dataset.digit;
            const warnaPadan = [];
            nyalaanLayak.forEach(({ warna, setDigitPadan }) => {
                if (setDigitPadan.has(d) || (cell.dataset.isPaksiMdb === "1" && modPaksiDual && setDigitPadan.has(paksiBayangStr))) {
                    warnaPadan.push(warna);
                }
            });
            cell.classList.remove("hl");
            cell.style.background = "";
            if (warnaPadan.length === 1) { cell.classList.add("hl"); cell.style.background = warnaPadan[0]; }
            else if (warnaPadan.length > 1) {
                cell.classList.add("hl");
                const l = 100 / warnaPadan.length;
                cell.style.background = `repeating-linear-gradient(135deg, ${warnaPadan.map((w, i) => `${w} ${i * l}%, ${w} ${(i + 1) * l}%`).join(", ")})`;
            }
        });
    });

    document.querySelectorAll("[data-chip3d]").forEach(c => c.classList.toggle("active", nyalaanAktif.has(c.dataset.chip3d)));
    document.querySelectorAll("[data-chip4d]").forEach(c => {
        const aktif = nyalaanAktif.has(c.dataset.chip4d);
        c.classList.toggle("active", aktif);
        c.style.background = aktif ? nyalaanAktif.get(c.dataset.chip4d) : "";
    });

    const statusEl = document.getElementById("statusNyalaan");
    if (nyalaanAktif.size === 0) {
        statusEl.textContent = "Sedang menyala: Tiada — 3D (wajib 3/3 penuh) | F4D & Kembar (wajib 4/4 penuh).";
    } else {
        statusEl.textContent = "Sedang menyala: " + Array.from(nyalaanAktif.keys()).map(strNum => {
            const st = rekodStat.get(strNum);
            return strNum.length === 4
                ? (st.penuh4D > 0 ? `${strNum} (F4D penuh: ${st.penuh4D} carta)` : `${strNum} (tiada carta penuh 4/4)`)
                : (st.penuh3D > 0 ? `${strNum} (3D penuh: ${st.penuh3D} carta)` : `${strNum} (tiada carta penuh 3/3)`);
        }).join("  •  ");
    }
}

function togolWarnaNombor(strNum, warna) {
    if (nyalaanAktif.has(strNum)) nyalaanAktif.delete(strNum);
    else nyalaanAktif.set(strNum, warna);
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

        let notaHover = `[${item.ejenId}] ${item.ejenNama} | Skor: ${item.skor}`;
        if (item.shadowPaksi) notaHover += ` | Shadow Paksi MDB: ${item.shadowPaksi}`;
        if (item.padanDrawTindihan) notaHover += " | Draw -7 ⚡";
        span.title = notaHover;

        let teks = `[${item.ejenId}] ${item.shadowPaksi ? `${item.nombor} (${item.shadowPaksi})` : item.nombor}`;
        if (item.isClique) teks += " △";
        if (item.padanDrawTindihan) teks += " ⚡";
        if (item.dalamMDB) teks += " ❖";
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

    if (entri.length === 0) { alert("Masukkan sekurang-kurangnya satu nombor Podium 4 digit untuk disemak."); return; }

    const res = keputusanSemasa;
    const box = document.getElementById("hasilAuditBox");
    box.innerHTML = "";
    nyalaanAktif.clear();

    const ekstrakSub3 = (str4) => {
        const arr = str4.split(''), set = new Set();
        for (let i = 0; i < 4; i++) {
            const sub = arr.filter((_, idx) => idx !== i);
            if (new Set(sub).size === 3) set.add(sub.sort().join(''));
        }
        return Array.from(set);
    };

    const setHot3D = new Set(res.hasil3DHot.map(x => x.norm));
    const setHot3DShadow = new Set(res.hasil3DHot.map(x => x.shadowPaksi).filter(Boolean));
    const setSolid3D = new Set(res.hasil3DNormal.map(x => x.norm));
    const setSolid3DShadow = new Set(res.hasil3DNormal.map(x => x.shadowPaksi).filter(Boolean));
    const set2D = new Set(res.hasil2D.map(x => x.nombor));

    entri.forEach(({ label, val, warna }) => {
        nyalaanAktif.set(val, warna);
        const norm4 = val.split('').sort().join('');
        const lencana = [];

        const hit4D = res.hasil4D.find(x => x.nombor === norm4);
        if (hit4D) {
            lencana.push(`<span class="audit-badge ab-4d">${hit4D.tegak === val ? `4D TEGAK [${hit4D.ejenId}]!` : `4D iBox [${hit4D.ejenId}]`}</span>`);
        } else {
            const hit4DShadow = res.hasil4D.find(x => x.shadowPaksi === norm4);
            if (hit4DShadow) lencana.push(`<span class="audit-badge ab-4d">4D SHADOW [${hit4DShadow.ejenId}] (${hit4DShadow.nombor})</span>`);
        }

        const hitTwin = res.hasil4DKembar.find(x => x.nombor === norm4);
        if (hitTwin) lencana.push(`<span class="audit-badge ab-twin">4D KEMBAR</span>`);

        const sub3 = ekstrakSub3(val);
        const hitHot = sub3.filter(s => setHot3D.has(s));
        const hitHotShadow = sub3.filter(s => !setHot3D.has(s) && setHot3DShadow.has(s));
        const hitSolid = sub3.filter(s => setSolid3D.has(s));
        const hitSolidShadow = sub3.filter(s => !setSolid3D.has(s) && setSolid3DShadow.has(s));
        if (hitHot.length) lencana.push(`<span class="audit-badge ab-3d">HOT 3D: ${hitHot.join(", ")}</span>`);
        if (hitHotShadow.length) lencana.push(`<span class="audit-badge ab-3d">HOT 3D (SHADOW): ${hitHotShadow.join(", ")}</span>`);
        if (hitSolid.length) lencana.push(`<span class="audit-badge ab-3d" style="background:#b45309;">SOLID 3D: ${hitSolid.join(", ")}</span>`);
        if (hitSolidShadow.length) lencana.push(`<span class="audit-badge ab-3d" style="background:#b45309;">SOLID 3D (SHADOW): ${hitSolidShadow.join(", ")}</span>`);

        const dUnik = [...new Set(val.split(''))].sort(), hit2D = [];
        for (let i = 0; i < dUnik.length; i++) for (let j = i + 1; j < dUnik.length; j++) if (set2D.has(dUnik[i] + dUnik[j])) hit2D.push(dUnik[i] + dUnik[j]);
        if (hit2D.length) lencana.push(`<span class="audit-badge ab-2d">2D: ${hit2D.join(", ")}</span>`);
        if (lencana.length === 0) lencana.push(`<span class="audit-badge ab-miss">Tiada dalam Top Senarai</span>`);

        const div = document.createElement("div");
        div.className = "audit-item";
        div.innerHTML = `<strong style="color:${warna};">${label}: ${val}</strong> (iBox ${norm4}) &rarr; ${lencana.join(" ")}`;
        box.appendChild(div);
    });

    box.classList.remove("hidden");
    kemasKiniSorotanCarta();
}

function selarasStatusDropdownCermin() {
    document.getElementById("mirrorMode").disabled = !document.getElementById("enableCermin").checked;
}

function janaKeputusan() {
    const noIndukVal = document.getElementById("noInduk").value.trim();
    if (!/^\d{4}$/.test(noIndukVal)) { alert("Sila masukkan Nombor Induk 4 digit yang sah (contoh: 1498)."); return; }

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
    document.getElementById("sub4x4").textContent =
        `2D Unik: ${res.info4x4.baris1.join("")}/${res.info4x4.baris2.join("")} · MDB: ${res.info4x4.baris3.join("")} · Hilang (•): ${res.info4x4.baris4.join("")}`;

    renderMatriks(res.m3x3Teras, "gridTeras");
    document.getElementById("subTeras").textContent = `${res.jawa.label} (${res.jawa.totalNeptu}) | ${res.bazi.nama} (${res.bazi.elemen})`;

    const cardBayangan = document.getElementById("cardBayangan");
    if (cardBayangan) {
        cardBayangan.classList.toggle("hidden", !res.enableCermin || !res.m3x3Bayangan);
        if (res.enableCermin && res.m3x3Bayangan) {
            const titleB = document.getElementById("titleBayangan"), subB = document.getElementById("subBayangan");
            if (titleB) titleB.textContent = `3. Carta Bayang +5 (${res.infoCermin.nama})`;
            renderMatriks(res.m3x3Bayangan, "gridBayangan");
            if (subB) subB.textContent = `Sokongan Ejen 3 · ${res.infoCermin.huraian}`;
        }
    }

    renderMatriks(res.matriksTarikh.grid, "gridTarikh");
    document.getElementById("subTarikh").textContent =
        `Paksi: ${res.matriksTarikh.pusat} (Auto-Tukar: ${res.paksi1D.pelengkapPlus5}) | Sambung: ${res.info4x4.baris3.join("")}`;

    const cardNotaUtama = document.getElementById("cardNotaUtama"), cardNotaBayangan = document.getElementById("cardNotaBayangan");
    if (res.enableCartaPlusMinus7 && res.cartaNota) {
        if (cardNotaUtama) {
            cardNotaUtama.classList.remove("hidden");
            renderMatriks(res.cartaNota.gridUtama, "gridNotaUtama");
            document.getElementById("subNotaUtama").textContent = `Hilang ±7: ${res.cartaNota.hilangUtama.join(", ")}`;
        }
        if (cardNotaBayangan) {
            cardNotaBayangan.classList.toggle("hidden", !res.enableCermin);
            if (res.enableCermin) {
                document.getElementById("titleNotaBayangan").textContent = `6. Bayangan ±7 (${res.infoCermin.nama})`;
                renderMatriks(res.cartaNota.gridBayangan, "gridNotaBayangan");
                document.getElementById("subNotaBayangan").textContent = `Hilang Bayangan: ${res.cartaNota.hilangBayangan.join(", ")}`;
            }
        }
    } else {
        if (cardNotaUtama) cardNotaUtama.classList.add("hidden");
        if (cardNotaBayangan) cardNotaBayangan.classList.add("hidden");
    }

    const dd = String(res.tarikhObj.getDate()).padStart(2, '0'), mm = String(res.tarikhObj.getMonth() + 1).padStart(2, '0');
    const p1 = res.paksi1D, warnaMod = res.modHari.isSoloGD ? "#15803d" : "#1d4ed8";
    document.getElementById("infoKalendar").innerHTML =
        `<strong>Tarikh (${dd}/${mm}/${res.tarikhObj.getFullYear()}):</strong> ${res.jawa.label} (Neptu ${res.jawa.totalNeptu}) | BaZi: ${res.bazi.nama} - ${res.bazi.elemen} [${res.bazi.digit.join(", ")}]` +
        `<br><strong style="color:${warnaMod};">${res.modHari.label}</strong> &nbsp;|&nbsp; <strong>Paksi ${p1.paksi}:</strong> Pelengkap (+5): <strong style="color:#15803d;">${p1.pelengkapPlus5}</strong>`;

    const infoCermin = document.getElementById("infoCermin");
    if (infoCermin) {
        const bahagianBayang = (res.enableCermin && res.indukBayangan)
            ? `<strong>Pembayang (${res.infoCermin.nama}):</strong> Induk ${res.noInduk} &rarr; <strong>${res.indukBayangan}</strong> &nbsp;|&nbsp; `
            : "";
        infoCermin.innerHTML = `${bahagianBayang}<strong>Carta Digit Unik:</strong> ${res.cartaDigitUnik.empatDrawBerturut.map(x => `${x.drawNo}:${x.teks}`).join(" · ")}`;
        infoCermin.classList.remove("hidden");
    }

    const infoDraw7 = document.getElementById("infoDraw7");
    if (res.drawMinus7) {
        const d7 = res.drawMinus7;
        infoDraw7.innerHTML =
            `<strong>Formula Draw -7 (${d7.drawStr}):</strong> |d-7| = <strong>${d7.barisDigit}</strong> &nbsp;|&nbsp; Draw-7 = <strong>${d7.barisTolak}</strong> &nbsp;|&nbsp; <strong>Pair Tindihan (⚡): ${d7.pairTindihan.join(", ") || "-"}</strong>` +
            `<br><span style="font-size:0.84rem;">Pair Teras Sokongan: ${d7.pairTeras.join(", ")}</span>`;
        infoDraw7.classList.remove("hidden");
    } else infoDraw7.classList.add("hidden");

    const labelHilang = res.missing.length
        ? res.missing.map(d => (res.streakHilang[d] >= 3 ? `<span class="streak-pill">${d} (${res.streakHilang[d]} draw!)</span>` : (res.streakHilang[d] === 2 ? `<strong>${d}</strong> (2 draw)` : `${d}`))).join(", ")
        : "Tiada";

    document.getElementById("infoHilang").innerHTML = `<strong>Digit Hilang Podium (Paksi Miss ${res.info4x4.paksiHilang}):</strong> ${labelHilang}`;
    document.getElementById("infoLock").innerHTML = `<strong>Nombor Kunci Podium (Lock):</strong> ${res.lockDominan}`;
    document.getElementById("infoPod2D").innerHTML = `<strong>POD 2D Terkuat:</strong> ${res.pod.duaD.join(", ")}`;
    document.getElementById("infoPod3D").innerHTML = `<strong>POD 3D Clique / Top-Down:</strong> ${res.pod.tigaD.join(", ")}`;
    document.getElementById("infoPod4D").innerHTML = `<strong>POD 4D Sasaran (F4D):</strong> ${res.pod.empatD}`;
    document.getElementById("infoPodKembar").innerHTML = `<strong>Pelindung Kembar (Twin):</strong> ${res.pod.kembar.length ? res.pod.kembar.join(" , ") : "-"}`;

    document.getElementById("barKunciTarikh").innerHTML =
        `<strong>Kunci Tarikh:</strong> ${res.kunciUtama.join(", ")} &nbsp;|&nbsp; <strong>Simbol v5.1:</strong> [CQ]△ = Segitiga/Petak 2D Clique · [E1] Tulen · [E2] Missing · [E3] Pecah Paksi · (xxx) = Shadow Paksi`;

    document.getElementById("notaHot3D").textContent = `*Hot 3D v5.1: Utamakan Segitiga 2D Penuh 3/3 ([CQ] △) + Top-Down [E1] & [E2]`;

    binaCip3D("hlHotChips", res.hasil3DHot, 0);
    binaCip3D("hlSolidChips", res.hasil3DNormal, 6);
    binaCip3D("listHot3D", res.hasil3DHot, 0);
    binaCip3D("listSolid3D", res.hasil3DNormal, 6);

    const list2D = document.getElementById("list2D");
    list2D.innerHTML = "";
    res.hasil2D.forEach(item => {
        const s = document.createElement("span");
        s.className = item.isDrawTindihan ? "chip badge-2d draw-pair" : "chip badge-2d";
        s.title = `Skor Top-Down: ${item.skor}${item.isDrawTindihan ? " | Pair Draw -7" : ""}`;
        s.textContent = item.isDrawTindihan ? `${item.nombor} ⚡` : item.nombor;
        list2D.appendChild(s);
    });

    const list4D = document.getElementById("list4D");
    list4D.innerHTML = "";
    document.getElementById("nota4D").textContent = `*Full Set 4D v5.1 (Petak 2D Clique [CQ]△ + Wakil Bebas [E1], [E2], [E3] · Shadow Paksi) — Disusun Tegak`;

    res.hasil4D.forEach((item, idx) => {
        const warna4D = PALET_WARNA[idx % PALET_WARNA.length];
        const s = document.createElement("span");
        s.className = (item.ejenId === "CQ" || item.ejenId === "E3") ? "chip badge-4d draw-4d" : "chip badge-4d";
        s.dataset.chip4d = item.nombor;

        let notaHover = `[${item.ejenId}] ${item.ejenNama} | Skor: ${item.skor} | Sokongan: ${item.bilCartaSokong} carta`;
        if (item.bilPair2D >= 4) notaHover += ` | Petak 2D: ${item.bilPair2D}/6 pair`;
        if (item.shadowPaksi) notaHover += ` | Shadow Paksi: ${item.shadowPaksi}`;
        if (item.polaMDB) notaHover += ` | Pola MDB: ${item.polaMDB}`;
        if (item.tegak) notaHover += ` | Cadangan Tegak: ${item.tegak}`;
        if (item.isUlangRekod) notaHover += " | Ulang Aktif (↻)";
        s.title = notaHover;

        let simbol = "";
        if (item.isClique4D) simbol += "△";
        if (item.padanDrawTindihan) simbol += "⚡";
        if (item.polaMDB) simbol += `❖${item.polaMDB}`;
        if (item.isUlangRekod) simbol += "↻";
        if (item.dariKotak4x4) simbol += "▣";

        const teksUtama = `[${item.ejenId}] ${item.shadowPaksi ? `${item.nombor} (${item.shadowPaksi})` : item.nombor}`;
        if (item.tegak) {
            s.innerHTML = `<span>${teksUtama}${simbol ? " " + simbol : ""}</span><span class="tegak-tag">➔ ${item.tegak}</span>`;
        } else {
            s.textContent = `${teksUtama}${simbol ? " " + simbol : ""}`;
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
        s.title = `Skor: ${item.skor} | Teras 3D: ${item.terasAsal} | Kembar: ${item.digitKembar}${item.digitKembar}`;
        const simbol = (item.padanDrawTindihan ? "⚡" : "") + (item.adaBayanganDalaman ? "◎" : "");
        s.innerHTML = item.tegak
            ? `<span>${item.nombor}${simbol ? " " + simbol : ""}</span><span class="tegak-tag">➔ ${item.tegak}</span>`
            : `${item.nombor}${simbol ? " " + simbol : ""}`;
        s.addEventListener("click", () => togolWarnaNombor(item.nombor, warnaTwin));
        listKembar.appendChild(s);
    });

    if (res.hasil3DHot.length > 0) nyalaanAktif.set(res.hasil3DHot[0].nombor, PALET_WARNA[0]);
    kemasKiniSorotanCarta();
    document.getElementById("outputArea").classList.remove("hidden");
}

function kemasKiniLangsungJikaAktif() {
    const outputEl = document.getElementById("outputArea");
    if (!outputEl.classList.contains("hidden") && /^\d{4}$/.test(document.getElementById("noInduk").value.trim())) janaKeputusan();
}

function salinSenarai(jenis, btnEl) {
    if (!keputusanSemasa) return;
    const fmt = (x) => (x.shadowPaksi ? `${x.nombor} (${x.shadowPaksi})` : x.nombor);
    let teks = "";
    if (jenis === "hot3d") teks = keputusanSemasa.hasil3DHot.map(fmt).join(", ");
    else if (jenis === "2d") teks = keputusanSemasa.hasil2D.map(x => x.nombor).join(", ");
    else if (jenis === "solid3d") teks = keputusanSemasa.hasil3DNormal.map(fmt).join(", ");
    else if (jenis === "4d") teks = keputusanSemasa.hasil4D.map(x => `[${x.ejenId}] ${fmt(x)}${x.tegak ? ` [${x.tegak}]` : ""}`).join(", ");
    else if (jenis === "kembar4d") teks = keputusanSemasa.hasil4DKembar.map(x => (x.tegak ? `${x.nombor} (${x.tegak})` : x.nombor)).join(", ");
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

    const btnSemak = document.getElementById("btnSemakAudit");
    if (btnSemak && !document.getElementById("btnBacktestSemua")) {
        const btnBT = document.createElement("button");
        btnBT.id = "btnBacktestSemua";
        btnBT.type = "button";
        btnBT.textContent = "Auto-Backtest Semua Tarikh";
        btnBT.style.cssText = "margin-left:6px;padding:8px 12px;background:#7c3aed;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;";
        btnBT.addEventListener("click", jalankanAutoBacktestSemua);
        btnSemak.insertAdjacentElement("afterend", btnBT);
    }

    document.getElementById("btnJana").addEventListener("click", janaKeputusan);
    document.getElementById("btnTambahPodium").addEventListener("click", rekodPodiumBaru);
    document.getElementById("btnEksportData").addEventListener("click", eksportSandaran);
    document.getElementById("btnImportData").addEventListener("click", importSandaran);
    if (btnSemak) btnSemak.addEventListener("click", jalankanAutoAudit);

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
        simpanBorangKeMemori(operatorSemasa, selarasSejarahIkutTarikh(operatorSemasa));
        kemasKiniLangsungJikaAktif();
    });

    ["noInduk", "historyInput"].forEach(id => {
        document.getElementById(id).addEventListener("input", () => simpanBorangKeMemori(operatorSemasa, null, true));
    });
    ["drawNoInput", "heatPairsInput"].forEach(id => {
        document.getElementById(id).addEventListener("input", () => simpanBorangKeMemori(operatorSemasa));
    });
    document.getElementById("mirrorMode").addEventListener("change", () => { simpanBorangKeMemori(operatorSemasa); kemasKiniLangsungJikaAktif(); });
    document.getElementById("enableCermin").addEventListener("change", () => { selarasStatusDropdownCermin(); simpanBorangKeMemori(operatorSemasa); kemasKiniLangsungJikaAktif(); });
    ["enableCartaPlusMinus7", "enableDrawMinus7", "enableHeatTegak"].forEach(id => {
        document.getElementById(id).addEventListener("change", () => { simpanBorangKeMemori(operatorSemasa); kemasKiniLangsungJikaAktif(); });
    });

    document.getElementById("btnPaparSemuaHot").addEventListener("click", () => {
        if (!keputusanSemasa) return;
        nyalaanAktif.clear();
        keputusanSemasa.hasil3DHot.forEach((item, idx) => nyalaanAktif.set(item.nombor, PALET_WARNA[idx % PALET_WARNA.length]));
        kemasKiniSorotanCarta();
    });
    document.getElementById("btnPadamWarna").addEventListener("click", () => { nyalaanAktif.clear(); kemasKiniSorotanCarta(); });
    document.getElementById("btnNyalakan").addEventListener("click", () => {
        const val = document.getElementById("uji3DInput").value.replace(/\D/g, "");
        if (val.length !== 3 && val.length !== 4) { alert("Sila masukkan tepat 3 digit atau 4 digit untuk diuji."); return; }
        nyalaanAktif.set(val, "#dc2626");
        kemasKiniSorotanCarta();
    });

    document.querySelectorAll(".btn-copy").forEach(btn => {
        btn.addEventListener("click", () => salinSenarai(btn.dataset.copy, btn));
    });
});
