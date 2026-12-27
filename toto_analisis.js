class EnjinDwiCartaGD {
    constructor() {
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

    // === UTILITI ASAS ===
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

    janaShadowPaksi(normStr, paksiStr, eBayangStr) {
        if (!normStr || !paksiStr || !eBayangStr) return "";
        if (!normStr.includes(paksiStr) || normStr.includes(eBayangStr)) return "";
        return normStr.replace(paksiStr, eBayangStr).split('').sort().join('');
    }

    padanPairDalamNombor(norm, p) {
        if (!norm || !p || p.length !== 2) return false;
        if (p[0] === p[1]) {
            let bil = 0;
            for (const ch of norm) { if (ch === p[0]) bil++; }
            return bil >= 2;
        }
        return norm.includes(p[0]) && norm.includes(p[1]);
    }

    kiraPasanganPlus5(str) {
        const set = new Set(str.split('').map(Number));
        let bil = 0;
        for (let d = 0; d <= 4; d++) {
            if (set.has(d) && set.has(d + 5)) bil++;
        }
        return bil;
    }

    adaPasanganPlus5(str) { return this.kiraPasanganPlus5(str) >= 1; }

    adaPasanganCermin9(str) {
        const set = new Set(str.split('').map(Number));
        for (const d of set) { if (set.has(9 - d)) return true; }
        return false;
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

    ekstrakSejarah(historyRaw) {
        if (!historyRaw) return [];
        return historyRaw.toString().match(/\b\d{4}\b/g) || [];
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
                if (parts[0].length === 4) {
                    y = parseInt(parts[0], 10); m = parseBulan(parts[1]); d = parseInt(parts[2], 10);
                } else {
                    d = parseInt(parts[0], 10); m = parseBulan(parts[1]); y = parseInt(parts[2], 10);
                    if (y < 100) y += 2000;
                }
                if (!isNaN(y) && !isNaN(m) && !isNaN(d)) {
                    const t = new Date(y, m, d, 12, 0, 0);
                    if (!isNaN(t.getTime())) return t;
                }
            }
        }
        const s = new Date();
        return new Date(s.getFullYear(), s.getMonth(), s.getDate(), 12, 0, 0);
    }

    // === KALENDAR, KUNCI TARIKH & MOD HARI GD LOTTO ===
    kiraNoCabutanGD(tarikhObj) {
        const refUtc = Date.UTC(2026, 11, 12);
        const curUtc = Date.UTC(tarikhObj.getFullYear(), tarikhObj.getMonth(), tarikhObj.getDate());
        const diffHari = Math.round((curUtc - refUtc) / 86400000);
        return `${3652 + diffHari}/20`;
    }

    tentukanModHari(tarikhObj) {
        const hariIdx = tarikhObj.getDay();
        const isSoloGD = [1, 2, 4, 5].includes(hariIdx);
        return {
            hariIdx,
            namaHari: this.HARI_JAWA[hariIdx].nama,
            isSoloGD,
            label: isSoloGD
                ? "GD LOTTO · SINGLE MODE (v4.3.5-GD · Draw -7 Bersih · Konsensus 2D · 🎯🔥💥🌟)"
                : "GD LOTTO · HARI CABUTAN PENUH (v4.3.5-GD · Draw -7 Bersih · Konsensus 2D · 🎯🔥💥🌟)",
            ringkas: isSoloGD ? "Single Mode GD" : "Cabutan Penuh GD"
        };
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

    // === CARTA, FORMULA DRAW -7 BERSIH & KONSENSUS 2D ===
    dapatkanBarisDrawGD(noDraw) {
        const n = Number(noDraw);
        const puluh = Math.floor((n % 100) / 10), sa = n % 10;
        return [puluh, this.indeksPlus5(puluh), sa, this.indeksPlus5(sa)];
    }

    binaCartaDigitUnikGD(tarikhObj, drawNoRaw = "") {
        let noDrawUtama = null;
        if (drawNoRaw && drawNoRaw.toString().trim()) {
            const bersih = drawNoRaw.toString().trim().split('/')[0].replace(/\D/g, '');
            if (bersih.length >= 4) noDrawUtama = parseInt(bersih.slice(0, 4), 10);
        }
        if (!noDrawUtama) noDrawUtama = parseInt(this.kiraNoCabutanGD(tarikhObj).split('/')[0], 10);

        const empatDrawBerturut = [];
        for (let offset = -3; offset <= 0; offset++) {
            const dNo = noDrawUtama + offset, baris = this.dapatkanBarisDrawGD(dNo);
            empatDrawBerturut.push({ drawNo: dNo, baris, duaDBelakang: [baris[2], baris[3]], teks: baris.join('') });
        }

        const senarai7Hari = [];
        for (let offset = -3; offset <= 3; offset++) {
            const dNo = noDrawUtama + offset, baris = this.dapatkanBarisDrawGD(dNo);
            senarai7Hari.push({ drawNo: dNo, baris, teks: baris.join('') });
        }

        const setKotak4D = new Set(), set3DUnik = new Set();
        for (let r = 0; r < senarai7Hari.length - 1; r++) {
            const rowA = senarai7Hari[r].baris, rowB = senarai7Hari[r + 1].baris;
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

        return { noDrawUtama, empatDrawBerturut, senarai7Hari, setKotak4D, kandidat3D: Array.from(set3DUnik) };
    }

    binaMatriksTarikh(tarikhObj) {
        const d = tarikhObj.getDate(), m = tarikhObj.getMonth() + 1, yy = tarikhObj.getFullYear() % 100;
        let pusat = (d + m + yy) % 10;
        if (pusat === 0) pusat = 5;
        const offsetLoShu = [[7, 2, 1], [4, 0, 6], [9, 8, 3]];
        const grid = offsetLoShu.map(row => row.map(off => (pusat + off) % 10));
        const hadir = new Set(grid.flat());
        const pelengkapPlus5 = [];
        for (let i = 0; i <= 9; i++) { if (!hadir.has(i)) pelengkapPlus5.push(i); }
        return { grid, pusat, pelengkapPlus5 };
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

    binaCartaPlusMinus7(tarikhObj, mirrorMode = "INDEX_PLUS5") {
        const d = tarikhObj.getDate();
        const atasKiri = Math.abs(d - 7) % 10, bawahKiri = (d + 7) % 10;
        const gridUtama = [[atasKiri, 5, 9], [1, 2, 6], [bawahKiri, 9, 3]];
        const gridBayangan = gridUtama.map(row => row.map(v => this.bayanganDigit(v, mirrorMode)));
        const cariHilang = (g) => {
            const setAda = new Set(g.flat()), res = [];
            for (let i = 0; i <= 9; i++) { if (!setAda.has(i)) res.push(i); }
            return res;
        };
        return {
            atasKiri, bawahKiri, gridUtama, gridBayangan,
            hilangUtama: cariHilang(gridUtama), hilangBayangan: cariHilang(gridBayangan)
        };
    }

    kiraFormulaDrawMinus7(drawNoRaw) {
        if (!drawNoRaw) return null;
        const digits = drawNoRaw.toString().trim().split('/')[0].replace(/\D/g, '');
        if (digits.length < 4) return null;

        const drawStr = digits.slice(0, 4);
        const barisDigit = drawStr.split('').map(ch => Math.abs(Number(ch) - 7)).join('');
        const barisTolak = String((((parseInt(drawStr, 10) - 7) % 10000) + 10000) % 10000).padStart(4, '0');
        const pengukurTengah = barisDigit.slice(1, 3);
        const pairLuar = [barisDigit[0], barisDigit[3]].sort().join('');

        const set1 = new Set(barisDigit.split('')), set2 = new Set(barisTolak.split(''));
        const digitTindihan = [...set1].filter(d => set2.has(d)).sort();

        const digitUlangDraw = new Set();
        [barisDigit, barisTolak].forEach(str => {
            const kira = {};
            str.split('').forEach(ch => {
                kira[ch] = (kira[ch] || 0) + 1;
                if (kira[ch] >= 2) digitUlangDraw.add(ch);
            });
        });

        const setPairTolak = new Set();
        for (let i = 0; i < 4; i++) {
            for (let j = i + 1; j < 4; j++) {
                setPairTolak.add([barisTolak[i], barisTolak[j]].sort().join(''));
            }
        }
        const pairTindihan = [pairLuar];
        const pairTeras = Array.from(setPairTolak).filter(p => p !== pairLuar).sort();

        const setCantum = new Set();
        pairTindihan.forEach(a => {
            const setA = new Set(a.split(''));
            pairTeras.forEach(b => {
                if (!b.split('').some(ch => setA.has(ch))) {
                    setCantum.add((a + b).split('').sort().join(''));
                }
            });
        });

        return {
            drawStr,
            barisDigit,
            barisTolak,
            pengukurTengah,
            digitTindihan,
            digitUlangDraw: Array.from(digitUlangDraw),
            pairTindihan,
            pairTeras,
            cantumanF4D: Array.from(setCantum).sort()
        };
    }

    kiraKonsensus2D(podiumT1 = [], podiumT2 = []) {
        const pT1 = (podiumT1 || []).filter(s => /^\d{4}$/.test(s)).slice(0, 3);
        const pT2 = (podiumT2 || []).filter(s => /^\d{4}$/.test(s)).slice(0, 3);
        const kosong = { top3Dominan: [], silangX: [], lompat1: [], bezaP1P2: [], konsensus: [], ekorSemalam: [], semuaCalon: [] };
        if (pT1.length === 0) return kosong;

        const pairUnikDariDigit = (dList) => {
            const ds = [...new Set(dList.map(String))].sort();
            const res = [];
            for (let i = 0; i < ds.length; i++) {
                for (let j = i + 1; j < ds.length; j++) res.push(ds[i] + ds[j]);
            }
            return res;
        };

        const kiraT1 = {};
        pT1.join('').split('').forEach(ch => { kiraT1[ch] = (kiraT1[ch] || 0) + 1; });
        const susunT1 = Object.entries(kiraT1).sort((a, b) => (b[1] - a[1]) || a[0].localeCompare(b[0]));

        const top3Dominan = pairUnikDariDigit(susunT1.slice(0, 3).map(x => x[0]));

        const silangMentah = [];
        if (pT1.length >= 3) {
            const [p1, p2, p3] = pT1;
            silangMentah.push(p1[0] + p3[3], p1[3] + p3[0], p2[0] + p2[3], p1[1] + p3[2], p1[2] + p3[1]);
        } else if (pT1.length === 2) {
            const [p1, p2] = pT1;
            silangMentah.push(p1[0] + p2[3], p1[3] + p2[0], p2[0] + p2[3]);
        }
        const silangX = [...new Set(silangMentah.map(x => x.split('').sort().join('')))].sort();

        const setT1 = new Set(pT1.join('').split(''));
        const top2Dom = susunT1.slice(0, 2).map(x => x[0]);
        let kolamSkip = [];
        if (pT2.length > 0) {
            const setT2 = new Set(pT2.join('').split(''));
            kolamSkip = [...setT2].filter(d => !setT1.has(d)).sort();
        } else {
            for (let d = 0; d <= 9; d++) { if (!setT1.has(String(d))) kolamSkip.push(String(d)); }
        }
        const setLompat = new Set();
        top2Dom.forEach(a => kolamSkip.forEach(b => {
            if (a !== b) setLompat.add([a, b].sort().join(''));
        }));
        const lompat1 = Array.from(setLompat).sort();

        let bezaP1P2 = [];
        if (pT1.length >= 2) {
            const diffStr = String(Math.abs(parseInt(pT1[0], 10) - parseInt(pT1[1], 10))).padStart(4, '0');
            bezaP1P2 = pairUnikDariDigit(diffStr.split(''));
        }

        const undi = {};
        [top3Dominan, silangX, lompat1, bezaP1P2].forEach(senarai => {
            new Set(senarai).forEach(p => { undi[p] = (undi[p] || 0) + 1; });
        });
        const entriUndi = Object.entries(undi).sort((a, b) => (b[1] - a[1]) || a[0].localeCompare(b[0]));
        const konsensus = entriUndi.filter(x => x[1] >= 2).map(x => x[0]);
        const semuaCalon = entriUndi.map(x => x[0]);
        const ekorSemalam = [...new Set(pT1.map(p => p.slice(2).split('').sort().join('')))].sort();

        return { top3Dominan, silangX, lompat1, bezaP1P2, konsensus, ekorSemalam, semuaCalon };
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
        const bayangan = grid.map(row => row.map(v => this.bayanganDigit(v, mirrorMode)));
        return { grid, bayangan };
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
        for (let i = 0; i <= 9; i++) { if (streakHilang[i] >= 1) missingMentah.push(i); }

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

    ekstrakKesinambunganMDB(matriksTarikh, missing, kunciUtama) {
        const g = matriksTarikh.grid;
        const setMissing = new Set(missing.map(Number)), setKunci = new Set(kunciUtama.map(Number));
        const kunciTeratas = kunciUtama.length ? Number(kunciUtama[0]) : -1;
        const calonLaluan = [
            [g[1][0], g[1][1], g[1][2], g[2][2]],
            [g[1][0], g[1][1], g[1][2], g[0][2]],
            [g[0][0], g[1][1], g[1][2], g[2][2]],
            [g[2][0], g[2][1], g[2][2], g[1][2]],
            [g[0][1], g[1][1], g[2][1], g[2][2]]
        ];
        let terbaik = calonLaluan[0], skorTerbaik = -Infinity;
        calonLaluan.forEach((arr, idx) => {
            if (new Set(arr).size < 4) return;
            let skor = idx === 0 ? 4.0 : 0;
            if (kunciTeratas >= 0 && arr.includes(kunciTeratas)) skor += 2.5;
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

    binaCarta4x4SejarahMatrix(cartaDigitUnik, matriksTarikh, missing, streakHilang, kunciUtama, bazi, mirrorMode = "INDEX_PLUS5") {
        const d4 = cartaDigitUnik.empatDrawBerturut;
        const baris1 = [...d4[0].duaDBelakang, ...d4[1].duaDBelakang];
        const baris2 = [...d4[2].duaDBelakang, ...d4[3].duaDBelakang];
        const baris3 = this.ekstrakKesinambunganMDB(matriksTarikh, missing, kunciUtama);
        const infoMissing = this.binaBarisPaksiMissing(missing, streakHilang, kunciUtama, bazi, mirrorMode, baris3);
        return { grid: [baris1, baris2, baris3, infoMissing.baris4], baris1, baris2, baris3, baris4: infoMissing.baris4, paksiHilang: infoMissing.paksiHilang };
    }

    // === EKSTRAKSI LALUAN, KOTAK & HEAT WALL ===
    semakBayanganTerus(dA, dB, dC, mirrorMode = "INDEX_PLUS5") {
        const petaUtama = this.dapatkanInfoCermin(mirrorMode).map;
        if (petaUtama[dA] === dC || petaUtama[dB] === dC) return { lulus: true, jenis: this.dapatkanInfoCermin(mirrorMode).nama };
        for (const [kunci, info] of Object.entries(this.MIRROR_MAPS)) {
            if (kunci === mirrorMode) continue;
            if (info.map[dA] === dC || info.map[dB] === dC) return { lulus: true, jenis: info.nama };
        }
        return { lulus: false, jenis: null };
    }

    ekstrakLaluanBersambung3x3(g) {
        const setNorm = new Set();
        if (!g || g.length !== 3) return setNorm;
        const isJiran = (r1, c1, r2, c2) => !(r1 === r2 && c1 === c2) && Math.abs(r1 - r2) <= 1 && Math.abs(c1 - c2) <= 1;
        for (let r1 = 0; r1 < 3; r1++) {
            for (let c1 = 0; c1 < 3; c1++) {
                for (let r2 = 0; r2 < 3; r2++) {
                    for (let c2 = 0; c2 < 3; c2++) {
                        if (!isJiran(r1, c1, r2, c2)) continue;
                        for (let r3 = 0; r3 < 3; r3++) {
                            for (let c3 = 0; c3 < 3; c3++) {
                                if ((r3 === r1 && c3 === c1) || (r3 === r2 && c3 === c2) || !isJiran(r2, c2, r3, c3)) continue;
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

    ekstrakLaluan3D(g) {
        if (!g || g.length !== 3) return [];
        const laluan = [
            [g[0][0], g[0][1], g[0][2]], [g[1][0], g[1][1], g[1][2]], [g[2][0], g[2][1], g[2][2]],
            [g[0][0], g[1][0], g[2][0]], [g[0][1], g[1][1], g[2][1]], [g[0][2], g[1][2], g[2][2]],
            [g[0][0], g[1][1], g[2][2]], [g[0][2], g[1][1], g[2][0]],
            [g[0][0], g[0][1], g[1][0]], [g[0][1], g[0][2], g[1][2]],
            [g[2][0], g[1][0], g[2][1]], [g[2][2], g[1][2], g[2][1]],
            [g[0][1], g[1][1], g[1][0]], [g[0][1], g[1][1], g[1][2]],
            [g[2][1], g[1][1], g[1][0]], [g[2][1], g[1][1], g[1][2]],
            [g[0][0], g[0][1], g[1][1]], [g[0][0], g[1][0], g[1][1]],
            [g[0][2], g[0][1], g[1][1]], [g[0][2], g[1][2], g[1][1]],
            [g[2][0], g[1][0], g[1][1]], [g[2][0], g[2][1], g[1][1]],
            [g[2][2], g[1][2], g[1][1]], [g[2][2], g[2][1], g[1][1]]
        ];
        return laluan.map(arr => arr.join(''));
    }

    ekstrakKotakTarikh(grid) {
        const kotak4D = [], setKotakTarikh = new Set(), set3D = new Set();
        if (grid && grid.length === 3) {
            const boxes = [
                [grid[0][0], grid[0][1], grid[1][0], grid[1][1]],
                [grid[0][1], grid[0][2], grid[1][1], grid[1][2]],
                [grid[1][0], grid[1][1], grid[2][0], grid[2][1]],
                [grid[1][1], grid[1][2], grid[2][1], grid[2][2]]
            ];
            boxes.forEach(box => {
                if (new Set(box).size === 4) {
                    const norm = box.map(String).sort().join('');
                    if (!setKotakTarikh.has(norm)) { setKotakTarikh.add(norm); kotak4D.push({ nombor: norm, jenis: "O" }); }
                    const strArr = box.map(String);
                    for (let i = 0; i < 4; i++) {
                        const sub = strArr.filter((_, idx) => idx !== i);
                        if (new Set(sub).size === 3) set3D.add(sub.sort().join(''));
                    }
                }
            });
        }
        return { kotak4D, kandidat3D: Array.from(set3D), setKotakTarikh };
    }

    ekstrakKotak4x4(m4x4) {
        const petaKotak = new Map(), setKotakJambatanMDB = new Set(), setKotakSemua = new Set(), set3D = new Set();
        const daftarKotak = (digitsArr, isJambatan = false) => {
            const unik = new Set(digitsArr);
            if (unik.size < 3) return;
            const norm = digitsArr.map(String).sort().join('');
            setKotakSemua.add(norm);
            if (isJambatan) setKotakJambatanMDB.add(norm);
            const sedia = petaKotak.get(norm);
            if (!sedia || (isJambatan && !sedia.isJambatan)) {
                petaKotak.set(norm, { nombor: norm, isJambatan: isJambatan || (sedia ? sedia.isJambatan : false), bilUnik: unik.size });
            }
            const strArr = digitsArr.map(String);
            for (let i = 0; i < 4; i++) {
                const sub = strArr.filter((_, idx) => idx !== i);
                if (new Set(sub).size === 3) set3D.add(sub.sort().join(''));
            }
        };
        if (m4x4 && m4x4.length === 4) {
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 3; c++) daftarKotak([m4x4[r][c], m4x4[r][c + 1], m4x4[r + 1][c], m4x4[r + 1][c + 1]], r >= 1);
            }
            for (let c = 0; c < 4; c++) daftarKotak([m4x4[0][c], m4x4[1][c], m4x4[2][c], m4x4[3][c]], true);
        }
        return { kotak4D: Array.from(petaKotak.values()), kandidat3D: Array.from(set3D), setKotakJambatanMDB, setKotakSemua };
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

    binaMatriksKedudukan(noInduk, historyArr) {
        const base = this.PROFIL_KEDUDUKAN_GD.map(r => [...r]);
        [noInduk, ...historyArr].filter(Boolean).slice(0, 60).forEach(num => {
            num.split('').forEach((ch, pos) => { if (pos < 4) base[pos][Number(ch)] += 4; });
        });
        return base;
    }

    susunTegak4D(norm4D, matriksKedudukan, heatPairsMap) {
        const arr = norm4D.split(''), permSet = new Set();
        const janaPerm = (current, baki) => {
            if (baki.length === 0) { permSet.add(current); return; }
            for (let i = 0; i < baki.length; i++) janaPerm(current + baki[i], baki.slice(0, i).concat(baki.slice(i + 1)));
        };
        janaPerm("", arr);

        let terbaik = norm4D, skorTerbaik = -Infinity, pairPanasPadan = [];
        permSet.forEach(perm => {
            let skor = 0;
            const d = perm.split('').map(Number);
            for (let pos = 0; pos < 4; pos++) skor += (matriksKedudukan[pos][d[pos]] - 115) * 0.25;
            const slotPairs = [perm.slice(0, 2), perm.slice(1, 3), perm.slice(2, 4)], hitList = [];
            slotPairs.forEach((p, idx) => {
                if (heatPairsMap.has(p)) {
                    const freq = heatPairsMap.get(p);
                    skor += Math.max(1.5, (freq - 34.5) * 0.45);
                    if (freq >= 40) hitList.push(`${p}(${freq})`);
                } else if (this.PAIR_SEJUK_GD.has(p)) {
                    skor -= 2.2;
                }
                if ((Number(p[0]) % 2) !== (Number(p[1]) % 2)) skor += 0.6;
                if (idx === 2 && (d[3] === 0 || d[3] === 5 || d[3] === 3)) skor += 0.5;
            });
            if (skor > skorTerbaik) { skorTerbaik = skor; terbaik = perm; pairPanasPadan = hitList; }
        });
        return { tegak: terbaik, skorTegak: Number(skorTerbaik.toFixed(2)), pairPanasPadan };
    }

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
            const s1 = (d1 + d4) % 10, s2 = (d2 + d3) % 10;
            const calon = [[s1, s2], [s1, jarak], [s2, jarak], [d1, d4], [d2, d3]];
            if (enableCermin) {
                const b1 = this.bayanganDigit(s1, mirrorMode), b2 = this.bayanganDigit(s2, mirrorMode);
                calon.push([b1, s2], [s1, b2], [b1, b2]);
            }
            calon.forEach(([x, y]) => tambahPasangan(x, y, 11 * berat));
        });
        if (enableCermin && noInduk) {
            const digitUnik = [...new Set(this.cerminkanString(noInduk, mirrorMode).split('').map(Number))];
            for (let i = 0; i < digitUnik.length; i++) {
                for (let j = i + 1; j < digitUnik.length; j++) tambahPasangan(digitUnik[i], digitUnik[j], 6.0);
            }
        }
        return skorPasangan;
    }

    tapisSlotPintar(senaraiSusun, sasaranBil, opsi = {}) {
        const {
            hadBiasa = 3, lockDigit = null, hadLock = 4, hadJurang = 4.5,
            hadKeras = false, sudahAdaGlobal = null, kiraanDigitGlobal = null
        } = opsi;
        const hasil = [];
        const sudahAda = sudahAdaGlobal || new Set();
        const kiraanDigit = kiraanDigitGlobal || Array(10).fill(0);
        const lockNum = (lockDigit !== null && lockDigit !== undefined && lockDigit !== "") ? Number(lockDigit) : -1;
        const baki = senaraiSusun.filter(x => !sudahAda.has(x.nombor));
        const langgarDigit = (item) => [...new Set(item.nombor.split('').map(Number))]
            .some(d => kiraanDigit[d] >= (d === lockNum ? hadLock : hadBiasa));

        while (hasil.length < sasaranBil && baki.length > 0) {
            const calonUtama = baki[0];
            let indeksPilih = 0;
            if (langgarDigit(calonUtama)) {
                const idxGanti = baki.findIndex((x, idx) => idx > 0 && !langgarDigit(x));
                if (idxGanti !== -1 && (hadKeras || (calonUtama.skor - baki[idxGanti].skor) <= hadJurang)) indeksPilih = idxGanti;
            }
            const terpilih = baki.splice(indeksPilih, 1)[0];
            if (!sudahAda.has(terpilih.nombor)) {
                hasil.push(terpilih);
                sudahAda.add(terpilih.nombor);
                [...new Set(terpilih.nombor.split('').map(Number))].forEach(d => { kiraanDigit[d]++; });
            }
        }
        return hasil;
    }

    // === GRID +9 (-1), BARIS +3 (-7), BAYANG +5 PODIUM & STRUKTUR F4D ===
    binaGridAnjakan(top3, shift) {
        return top3.map(num => num.split('').map(ch => (Number(ch) + shift) % 10));
    }

    ekstrakPolaOGrid(grid) {
        const iboxSet = new Set(), tegakSet = new Set();
        if (!grid || grid.length < 2) return { iboxSet, tegakSet };
        for (let r = 0; r < grid.length - 1; r++) {
            for (let c = 0; c < grid[r].length - 1; c++) {
                const ring = [grid[r][c], grid[r][c + 1], grid[r + 1][c + 1], grid[r + 1][c]];
                iboxSet.add([...ring].sort().join(''));
                for (let i = 0; i < 4; i++) {
                    tegakSet.add([0, 1, 2, 3].map(k => ring[(i + k) % 4]).join(''));
                    tegakSet.add([0, 1, 2, 3].map(k => ring[(i - k + 4) % 4]).join(''));
                }
            }
        }
        return { iboxSet, tegakSet };
    }

    sediakanKonteksAnjakan(senaraiPodium = []) {
        const top3 = (senaraiPodium || []).filter(s => /^\d{4}$/.test(s)).slice(0, 3);
        const setDigitPodium = new Set(top3.join('').split('').map(Number));
        const bayanganPodiumSet = new Set(), bayanganPodiumKembar = [];
        top3.forEach(num => {
            const norm = this.cerminkanString(num, "INDEX_PLUS5").split('').sort().join('');
            bayanganPodiumSet.add(norm);
            if (new Set(norm.split('')).size === 3) {
                const kira = {};
                let dup = norm[0];
                norm.split('').forEach(ch => { kira[ch] = (kira[ch] || 0) + 1; if (kira[ch] === 2) dup = ch; });
                bayanganPodiumKembar.push({ norm, asal: num, digitKembar: dup });
            }
        });
        let o9 = { iboxSet: new Set(), tegakSet: new Set() }, baris3Set = new Set();
        if (top3.length >= 3) {
            o9 = this.ekstrakPolaOGrid(this.binaGridAnjakan(top3, 9));
            baris3Set = new Set(this.binaGridAnjakan(top3, 3).map(row => [...row].sort().join('')));
        }
        return { top3, setDigitPodium, bayanganPodiumSet, bayanganPodiumKembar, o9, baris3Set };
    }

    skorStrukturF4D(norm4D, setDigitPodium = null) {
        const digits = norm4D.split('').map(Number);
        const bilUnik = new Set(digits).size;
        const jumlah = digits.reduce((a, b) => a + b, 0);
        const ganjil = digits.filter(d => d % 2 === 1).length;
        const besar = digits.filter(d => d >= 5).length;
        let skor = 0;
        const catatan = [];
        if (bilUnik === 4) {
            if (jumlah >= 14 && jumlah <= 23) skor += 3.0;
            else if (jumlah < 10 || jumlah > 27) { skor -= 2.5; catatan.push("JmlEkstrem"); }
            if (ganjil === 0 || ganjil === 4) { skor -= 3.0; catatan.push("GG-Ekstrem"); }
            if (besar === 0 || besar === 4) { skor -= 3.0; catatan.push("BK-Ekstrem"); }
        }
        if (setDigitPodium && setDigitPodium.size > 0) {
            const bilHilang = digits.filter(d => !setDigitPodium.has(d)).length;
            if (bilHilang >= 1 && bilHilang <= 2) skor += 3.0;
            else if (bilHilang === 0) { skor -= 2.5; catatan.push("0-Hilang"); }
        }
        return { skor, jumlah, ganjil, besar, catatan };
    }

    // === PENJANAAN 2D, 3D, 4D & KEMBAR ===
    jana2D(vektor2D, missing, streakHilang, kunciUtama, kunciSekunder, matriksTarikh, m4x4, paksi1D, modHari, cartaNota = null, enableCermin = true, drawMinus7 = null, heatPairsMap = null, konsensus2D = null) {
        const peta = new Map();
        const setDigitTarikh = new Set((matriksTarikh?.grid || []).flat().map(Number));
        const paksiUtama = matriksTarikh.pusat;
        const isSolo = modHari.isSoloGD;

        const tambah = (a, b, nilai) => {
            const key = [a, b].sort((x, y) => x - y).join('');
            peta.set(key, (peta.get(key) || 0) + nilai);
        };

        const gMDB = matriksTarikh.grid;
        const arah = [[0, 1], [1, 0], [1, 1], [1, -1]];
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                for (const [dr, dc] of arah) {
                    const nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < 3 && nc >= 0 && nc < 3) {
                        const a = gMDB[r][c], b = gMDB[nr][nc];
                        if (a !== b) tambah(a, b, (isSolo ? 4.2 : 3.0) + (a !== paksiUtama && b !== paksiUtama ? 1.5 : 0));
                    }
                }
            }
        }

        vektor2D.forEach((nilai, key) => peta.set(key, (peta.get(key) || 0) + nilai));

        if (m4x4 && m4x4.length === 4) {
            for (let r = 1; r < 3; r++) {
                for (let c = 0; c < 4; c++) {
                    if (m4x4[r][c] !== m4x4[r + 1][c]) tambah(m4x4[r][c], m4x4[r + 1][c], 3.0);
                    if (c < 3 && m4x4[r][c] !== m4x4[r][c + 1]) tambah(m4x4[r][c], m4x4[r][c + 1], 2.4);
                }
            }
        }

        const setPairSudah = new Set();
        kunciUtama.forEach(u => kunciSekunder.forEach(s => {
            if (u !== s) {
                const k = [u, s].sort((x, y) => x - y).join('');
                if (!setPairSudah.has(k)) { setPairSudah.add(k); tambah(u, s, 6.0); }
            }
        }));

        for (let i = 0; i < missing.length; i++) {
            for (let j = i + 1; j < missing.length; j++) tambah(missing[i], missing[j], 6.0);
            kunciUtama.forEach(u => { if (missing[i] !== u) tambah(missing[i], u, 5.5); });
        }

        if (paksi1D?.digitRakanAktif) paksi1D.digitRakanAktif.forEach(r => tambah(paksi1D.paksi, r, 5.5));

        if (cartaNota) {
            const laluanNota = this.ekstrakLaluan3D(cartaNota.gridUtama);
            if (enableCermin) laluanNota.push(...this.ekstrakLaluan3D(cartaNota.gridBayangan));
            laluanNota.forEach(str3 => {
                const d = str3.split('').map(Number);
                if (d[0] !== d[1]) tambah(d[0], d[1], isSolo ? 1.1 : 1.5);
                if (d[1] !== d[2]) tambah(d[1], d[2], isSolo ? 1.1 : 1.5);
                if (d[0] !== d[2]) tambah(d[0], d[2], isSolo ? 0.7 : 1.0);
            });
            cartaNota.hilangUtama.forEach(h => {
                setDigitTarikh.forEach(m => { if (h !== m && m !== paksiUtama) tambah(h, m, 2.0); });
                missing.forEach(m => { if (h !== m) tambah(h, m, 2.5); });
            });
        }

        const setDrawTindihan = new Set(drawMinus7 ? drawMinus7.pairTindihan : []);
        const setDrawTeras = new Set(drawMinus7 ? drawMinus7.pairTeras : []);
        if (drawMinus7) {
            drawMinus7.pairTindihan.forEach(p => tambah(Number(p[0]), Number(p[1]), 9.0));
            drawMinus7.pairTeras.forEach(p => tambah(Number(p[0]), Number(p[1]), 4.5));
        }

        const setKonsensus = new Set(konsensus2D ? konsensus2D.konsensus : []);
        const setEkorSemalam = new Set(konsensus2D ? konsensus2D.ekorSemalam : []);
        if (konsensus2D) {
            konsensus2D.konsensus.forEach(p => tambah(Number(p[0]), Number(p[1]), 7.5));
            konsensus2D.lompat1.forEach(p => tambah(Number(p[0]), Number(p[1]), 2.0));
            konsensus2D.bezaP1P2.forEach(p => tambah(Number(p[0]), Number(p[1]), 2.0));
        }

        if (heatPairsMap && heatPairsMap.size > 0) {
            heatPairsMap.forEach((freq, p) => {
                if (freq >= 38) tambah(Number(p[0]), Number(p[1]), Math.min((freq - 34) * 0.4, 7.0));
            });
        }

        const semuaSusun = [];
        peta.forEach((skorAsas, nombor) => {
            const [d1, d2] = nombor.split('').map(Number);
            let skor = skorAsas;
            if (missing.includes(d1)) skor += 3.0;
            if (missing.includes(d2)) skor += 3.0;
            if (streakHilang && streakHilang[d1] >= 3) skor += 1.5;
            if (streakHilang && streakHilang[d2] >= 3) skor += 1.5;
            if (kunciUtama.includes(d1) || kunciUtama.includes(d2)) skor += 2.5;
            if (setDrawTindihan.has(nombor)) skor += 3.5;
            if (setDrawTeras.has(nombor)) skor += 1.8;
            if (setKonsensus.has(nombor)) skor += 3.0;
            if (setEkorSemalam.has(nombor) && !setDrawTindihan.has(nombor) && !setKonsensus.has(nombor)) skor -= 2.0;
            if (setDigitTarikh.has(d1) && setDigitTarikh.has(d2)) skor += isSolo ? 6.0 : 3.2;

            semuaSusun.push({
                nombor,
                skor: Number(skor.toFixed(2)),
                isDrawTindihan: setDrawTindihan.has(nombor),
                isKonsensus: setKonsensus.has(nombor),
                isEkorSemalam: setEkorSemalam.has(nombor),
                isKembar: d1 === d2
            });
        });

        return semuaSusun.sort((a, b) => b.skor - a.skor).slice(0, 12);
    }

    susun3D(
        matriksTarikh, kotakTarikh, m4x4, kotak4x4, m3x3Teras, m3x3Bayangan,
        cartaNota, cartaDigitUnik, hasil2D, missing, streakHilang, lockDominan,
        kunciUtama, kunciSekunder, paksi1D, modHari, enableCermin, mirrorMode,
        drawMinus7 = null, heatPairsMap = null, indukBayangan = null
    ) {
        const petaCalon = new Map();
        const normkan = (s) => s.split('').sort().join('');
        const isSolo = modHari.isSoloGD;
        const paksiStr = String(matriksTarikh.pusat);
        const eBayangStr = matriksTarikh?.pelengkapPlus5?.length ? String(matriksTarikh.pelengkapPlus5[0]) : "";

        const setSambungMDB = this.ekstrakLaluanBersambung3x3(matriksTarikh.grid);
        const setKotakTarikh3D = new Set((kotakTarikh?.kandidat3D || []).map(normkan));
        const set4x4_3D = new Set((kotak4x4?.kandidat3D || []).map(normkan));
        const setTeras3x3 = this.ekstrakLaluanBersambung3x3(m3x3Teras);
        const setBayang3x3 = (enableCermin && m3x3Bayangan) ? this.ekstrakLaluanBersambung3x3(m3x3Bayangan) : new Set();
        const setNotaUtama = cartaNota ? this.ekstrakLaluanBersambung3x3(cartaNota.gridUtama) : new Set();
        const setNotaBayang = (cartaNota && enableCermin) ? this.ekstrakLaluanBersambung3x3(cartaNota.gridBayangan) : new Set();
        const setDigitUnik3D = new Set((cartaDigitUnik?.kandidat3D || []).map(normkan));

        const setDigitMDB = new Set((matriksTarikh?.grid || []).flat().map(String));
        const setPelengkapPlus5 = new Set((matriksTarikh?.pelengkapPlus5 || []).map(String));
        const setDigitNotaGrid = cartaNota ? new Set(cartaNota.gridUtama.flat().map(String)) : new Set();
        const setHilangNota = cartaNota ? new Set(cartaNota.hilangUtama.map(String)) : new Set();
        const setDigitNotaSemua = cartaNota
            ? new Set([...setDigitNotaGrid, ...setHilangNota, ...(enableCermin ? cartaNota.gridBayangan.flat().map(String) : [])])
            : new Set();
        const setHilang = new Set(missing.map(String));
        const setKunciUtama = new Set(kunciUtama.map(String));
        const semuaKunci = new Set([...kunciUtama, ...kunciSekunder].map(String));
        const lockStr = (lockDominan !== null && lockDominan !== undefined) ? String(lockDominan) : "";

        const senarai2DUnik = hasil2D.map(x => x.nombor).filter(p => p.length === 2 && p[0] !== p[1]);
        const drawPairTindihan = (drawMinus7 ? drawMinus7.pairTindihan : []).filter(p => p[0] !== p[1]);
        const drawPairTeras = drawMinus7 ? drawMinus7.pairTeras : [];
        const setDrawTindihan = new Set(drawPairTindihan);
        const set2DHidup = new Set(senarai2DUnik);

        const daftarCalon = (str3D, sumberBonus = 0, metaPautan = null) => {
            if (!str3D || str3D.length !== 3) return;
            const norm = normkan(str3D);
            const digitArr = norm.split('');
            const digitUnik = new Set(digitArr);
            if (digitUnik.size < 3) return;

            const d0 = Number(digitArr[0]), d1 = Number(digitArr[1]), d2 = Number(digitArr[2]);
            const tigaPair = [digitArr[0] + digitArr[1], digitArr[0] + digitArr[2], digitArr[1] + digitArr[2]];
            const bilPair2DHidup = tigaPair.filter(p =>
                set2DHidup.has(p) || setDrawTindihan.has(p) || (heatPairsMap && heatPairsMap.has(p))
            ).length;

            const adaPaksiMDB = digitUnik.has(paksiStr);
            const dalamMDB = setSambungMDB.has(norm) || setKotakTarikh3D.has(norm);
            const bilPetakMDB = digitArr.filter(d => setDigitMDB.has(d)).length;
            const penuhDalamMDB = bilPetakMDB === 3;
            const dalam4x4 = set4x4_3D.has(norm);
            const dalamTeras = setTeras3x3.has(norm);
            const dalamBayang3x3 = setBayang3x3.has(norm);
            const dalamNota = setNotaUtama.has(norm);
            const dalamNotaBayang = setNotaBayang.has(norm);
            const dalamDigitUnik = setDigitUnik3D.has(norm);
            const adaPelengkapPlus5 = digitArr.some(d => setPelengkapPlus5.has(d));
            const bilSilangNotaGrid = digitArr.filter(d => setDigitNotaGrid.has(d)).length;
            const bilSilangNota = digitArr.filter(d => setDigitNotaSemua.has(d)).length;
            const adaHilangNota = digitArr.some(d => setHilangNota.has(d));

            const bayang01_2 = this.semakBayanganTerus(d0, d1, d2, mirrorMode);
            const bayang02_1 = this.semakBayanganTerus(d0, d2, d1, mirrorMode);
            const bayang12_0 = this.semakBayanganTerus(d1, d2, d0, mirrorMode);
            const jenisBayangCermin = bayang01_2.jenis || bayang02_1.jenis || bayang12_0.jenis || (metaPautan?.jenisBayang || null);
            const lulusBayanganCermin = Boolean(jenisBayangCermin) || dalamBayang3x3 || dalamNotaBayang || adaPelengkapPlus5;

            const bilHilang = digitArr.filter(d => setHilang.has(d)).length;
            const padanDrawTindihan = drawPairTindihan.some(p => this.padanPairDalamNombor(norm, p));

            const isZon2 = !adaPaksiMDB &&
                (penuhDalamMDB || (bilPetakMDB === 2 && adaPelengkapPlus5)) &&
                (dalamNota || bilSilangNotaGrid === 3 || (bilSilangNotaGrid === 2 && (adaPelengkapPlus5 || adaHilangNota)));
            const isZon1 = !isZon2;

            const lulusLaluanHot =
                (dalamMDB || isZon2 || padanDrawTindihan || (penuhDalamMDB && (dalam4x4 || dalamTeras || dalamNota))) &&
                (bilPair2DHidup >= 2 || padanDrawTindihan || (isZon2 && bilSilangNota >= 3));

            const lulusLaluanSolid =
                lulusBayanganCermin &&
                (dalamBayang3x3 || dalamNotaBayang || dalamMDB || dalam4x4 || dalamTeras || bilHilang >= 1 || bilPair2DHidup >= 1);

            if (!lulusLaluanHot && !lulusLaluanSolid) return;
            if (isSolo && !penuhDalamMDB && !(bilPetakMDB === 2 && adaPelengkapPlus5) && !dalamBayang3x3 && !dalamNotaBayang && !padanDrawTindihan) return;

            let skor = sumberBonus;
            if (dalamMDB) skor += isSolo ? 9.5 : 6.0;
            if (penuhDalamMDB) skor += isSolo ? 7.0 : 4.2;
            if (dalam4x4) skor += 5.2;
            if (dalamTeras) skor += isSolo ? 4.2 : 5.5;
            if (dalamBayang3x3) skor += 4.2;
            if (dalamNota) skor += isSolo ? 4.2 : 5.5;
            if (dalamNotaBayang) skor += 4.0;
            if (isZon2) {
                if (bilSilangNotaGrid === 3) skor += 7.5;
                else if (bilSilangNotaGrid === 2 && (adaPelengkapPlus5 || adaHilangNota)) skor += 6.0;
            }
            if (dalamDigitUnik) skor += 2.5;
            if (bilPair2DHidup === 3) skor += 6.0;
            else if (bilPair2DHidup === 2) skor += 3.5;
            if (jenisBayangCermin) skor += 3.0;
            if (adaPelengkapPlus5 && (dalamTeras || dalamBayang3x3 || dalam4x4 || dalamNota || bilPetakMDB === 2)) skor += 3.5;

            if (padanDrawTindihan) skor += 5.5;
            if (drawPairTeras.some(p => this.padanPairDalamNombor(norm, p))) skor += 2.0;

            let bonusKunci = 0, bonusStreak = 0;
            digitArr.forEach(d => {
                if (setHilang.has(d)) skor += 2.6;
                if (streakHilang && streakHilang[Number(d)] >= 3) bonusStreak += 1.5;
                if (setKunciUtama.has(d)) bonusKunci += 2.2;
                else if (semuaKunci.has(d)) bonusKunci += 1.0;
            });
            skor += Math.min(bonusKunci, 4.5) + Math.min(bonusStreak, 3.0);
            if (lockStr && digitUnik.has(lockStr)) skor += 1.8;
            if (this.adaPasanganPlus5(norm)) skor += 1.8;
            if (paksi1D && digitUnik.has(String(paksi1D.paksi)) && paksi1D.digitRakanAktif.some(r => digitUnik.has(String(r)))) skor += 1.8;

            const rekodSedia = petaCalon.get(norm);
            if (!rekodSedia || skor > rekodSedia.skor) {
                petaCalon.set(norm, {
                    nombor: norm, norm, shadowPaksi: this.janaShadowPaksi(norm, paksiStr, eBayangStr),
                    skor: Number(skor.toFixed(2)), isZon1, isZon2, lulusLaluanHot, lulusLaluanSolid,
                    dalamMDB, penuhDalamMDB, dalam4x4, dalamBayang3x3, dalamNota, dalamNotaBayang,
                    dalamDigitUnik, padanDrawTindihan, adaPelengkapPlus5, jenisBayangCermin, bilHilang, bilPair2DHidup
                });
            }
        };

        setSambungMDB.forEach(c => daftarCalon(c, 3.0));
        setKotakTarikh3D.forEach(c => daftarCalon(c, 3.0));
        set4x4_3D.forEach(c => daftarCalon(c, 2.5));
        setTeras3x3.forEach(c => daftarCalon(c, 2.0));
        setBayang3x3.forEach(c => daftarCalon(c, 2.2));
        setNotaUtama.forEach(c => daftarCalon(c, 2.2));
        setNotaBayang.forEach(c => daftarCalon(c, 2.2));
        setDigitUnik3D.forEach(c => daftarCalon(c, 1.5));

        const irisMdbNotaTanpaPaksi = [...setDigitMDB].filter(d => d !== paksiStr && setDigitNotaGrid.has(d));
        const kolamZon2 = [...new Set([...irisMdbNotaTanpaPaksi, ...setPelengkapPlus5, ...setHilangNota])];
        if (kolamZon2.length >= 3) this.janaKombinasi(kolamZon2, 3).forEach(komb => daftarCalon(komb.join(''), 4.0));

        if (indukBayangan) {
            const dUnik = [...new Set(indukBayangan.split(''))];
            if (dUnik.length === 3) daftarCalon(dUnik.join(''), 2.2);
            else if (dUnik.length === 4) {
                for (let i = 0; i < 4; i++) daftarCalon(dUnik.filter((_, idx) => idx !== i).join(''), 1.8);
            }
        }

        const calonPengikatC = [...new Set([...setDigitMDB, ...setPelengkapPlus5, ...setHilang, ...setKunciUtama, ...setHilangNota])];
        [...new Set([...senarai2DUnik, ...drawPairTindihan])].forEach(p2 => {
            const a = Number(p2[0]), b = Number(p2[1]);
            calonPengikatC.forEach(cStr => {
                if (p2.includes(cStr)) return;
                daftarCalon(p2 + cStr, 1.5, { jenisBayang: this.semakBayanganTerus(a, b, Number(cStr), mirrorMode).jenis });
            });
        });

        const semuaSusun = Array.from(petaCalon.values()).sort((a, b) => b.skor - a.skor);
        const sudahDipakai = new Set(), kiraanDigit3D = Array(10).fill(0);
        const opsi3D = { hadBiasa: 3, lockDigit: lockDominan, hadLock: 4, hadJurang: 4.5, sudahAdaGlobal: sudahDipakai, kiraanDigitGlobal: kiraanDigit3D };

        let hasil3DHot = [
            ...this.tapisSlotPintar(semuaSusun.filter(x => x.lulusLaluanHot && x.isZon1), 2, opsi3D),
            ...this.tapisSlotPintar(semuaSusun.filter(x => x.lulusLaluanHot && x.isZon2), 2, opsi3D)
        ];
        if (hasil3DHot.length < 4) {
            hasil3DHot = [...hasil3DHot, ...this.tapisSlotPintar(semuaSusun.filter(x => x.lulusLaluanHot), 4 - hasil3DHot.length, opsi3D)];
        }
        hasil3DHot.sort((a, b) => b.skor - a.skor);

        if (drawPairTindihan.length > 0 && !hasil3DHot.slice(0, 3).some(x => x.padanDrawTindihan)) {
            const idxAda = hasil3DHot.findIndex(x => x.padanDrawTindihan);
            if (idxAda !== -1) {
                const [itemD7] = hasil3DHot.splice(idxAda, 1);
                hasil3DHot.splice(Math.min(2, hasil3DHot.length), 0, itemD7);
            } else {
                const calonDraw7 = semuaSusun.find(x => x.padanDrawTindihan && !sudahDipakai.has(x.norm));
                if (calonDraw7) {
                    if (hasil3DHot.length >= 4) { const dibuang = hasil3DHot.pop(); if (dibuang) sudahDipakai.delete(dibuang.norm); }
                    hasil3DHot.splice(Math.min(2, hasil3DHot.length), 0, calonDraw7);
                    sudahDipakai.add(calonDraw7.norm);
                }
            }
        }

        const calonSolid = semuaSusun.filter(x => !sudahDipakai.has(x.norm) && x.lulusLaluanSolid).map(x => ({ ...x, isSolidBayangan: true }));
        const opsiSolid = { hadBiasa: 3, lockDigit: lockDominan, hadLock: 4, hadJurang: 4.5, sudahAdaGlobal: sudahDipakai, kiraanDigitGlobal: Array(10).fill(0) };
        let hasil3DNormal = [
            ...this.tapisSlotPintar(calonSolid.filter(x => x.isZon1), 1, opsiSolid),
            ...this.tapisSlotPintar(calonSolid.filter(x => x.isZon2), 1, opsiSolid)
        ];
        if (hasil3DNormal.length < 2) {
            hasil3DNormal = [...hasil3DNormal, ...this.tapisSlotPintar(calonSolid.length ? calonSolid : semuaSusun, 2 - hasil3DNormal.length, opsiSolid)];
        }
        hasil3DNormal.sort((a, b) => b.skor - a.skor);

        return { hasil3DHot, hasil3DNormal };
    }

    susun4D(
        hasil3DHot, hasil3DNormal, hasil2D,
        missing, streakHilang, lockDominan, kunciUtama, kunciSekunder, jawa, bazi, m4x4,
        kotak4x4, m3x3Teras, m3x3Bayangan, matriksTarikh, kotakTarikh, cartaDigitUnik, paksi1D, modHari,
        cartaNota = null, enableCermin = true, drawMinus7 = null,
        mirrorMode = "INDEX_PLUS5", indukBayangan = null,
        enableHeatTegak = true, matriksKedudukan = null, heatPairsMap = null,
        setRekodSudahKeluar = new Set(), senaraiPodium = []
    ) {
        const peta4D = new Map();
        const isSolo = modHari.isSoloGD;
        const paksiStr = String(matriksTarikh.pusat);
        const eBayangStr = matriksTarikh?.pelengkapPlus5?.length ? String(matriksTarikh.pelengkapPlus5[0]) : "";
        const konteksAnjakan = this.sediakanKonteksAnjakan(senaraiPodium);

        const semuaKunci = new Set([...kunciUtama, ...kunciSekunder].map(String));
        const setHilang = new Set(missing.map(String));
        const setKunciUtama = new Set(kunciUtama.map(String));
        const setDigitMDB = new Set((matriksTarikh?.grid || []).flat().map(String));
        const setPelengkapPlus5 = new Set((matriksTarikh?.pelengkapPlus5 || []).map(String));
        const setDigitTeras = new Set((m3x3Teras || []).flat().map(String));
        const setDigitBayang = m3x3Bayangan ? new Set(m3x3Bayangan.flat().map(String)) : new Set();
        const setKotakTarikh = kotakTarikh ? kotakTarikh.setKotakTarikh : new Set();
        const setKotak4x4Jambatan = kotak4x4 ? kotak4x4.setKotakJambatanMDB : new Set();
        const setKotak4x4Semua = kotak4x4 ? kotak4x4.setKotakSemua : new Set();
        const setKotakDigitUnik = cartaDigitUnik ? cartaDigitUnik.setKotak4D : new Set();

        const setNotaUtama = cartaNota ? new Set(cartaNota.gridUtama.flat().map(String)) : null;
        const setNotaBayangan = (cartaNota && enableCermin) ? new Set(cartaNota.gridBayangan.flat().map(String)) : null;
        const setHilangNota = cartaNota ? new Set(cartaNota.hilangUtama.map(String)) : new Set();

        const drawPairTindihan = drawMinus7 ? drawMinus7.pairTindihan : [];
        const drawPairTeras = drawMinus7 ? drawMinus7.pairTeras : [];
        const setCantumanDraw7 = new Set(drawMinus7?.cantumanF4D || []);

        const kiraSimbolHot = (h3) =>
            (h3.dalamMDB ? 1 : 0) + (h3.dalam4x4 ? 1 : 0) +
            ((h3.jenisBayangCermin || h3.dalamBayang3x3 || h3.dalamNotaBayang) ? 1 : 0) + (h3.dalamNota ? 1 : 0);

        const daftar4D = (str4, bonusAsal = 0, jenisPengikatD = "") => {
            if (!str4 || str4.length !== 4) return;
            const norm = str4.split('').sort().join('');
            const digitArr = norm.split(''), digitUnik = new Set(digitArr);
            if (digitUnik.size < 4) return;

            const padanMDB = digitArr.filter(ch => setDigitMDB.has(ch)).length;
            const adaPelengkapPlus5 = digitArr.some(ch => setPelengkapPlus5.has(ch));
            const padanBayanganPodium = konteksAnjakan.bayanganPodiumSet.has(norm);
            const padanO9 = konteksAnjakan.o9.iboxSet.has(norm);
            const padanB3 = konteksAnjakan.baris3Set.has(norm);
            const padanCantumanDraw7 = setCantumanDraw7.has(norm);

            if (padanMDB < 2) return;
            if (padanMDB === 2 && !padanBayanganPodium && !padanO9 && !padanCantumanDraw7) return;
            if (padanMDB === 3 && !adaPelengkapPlus5 && !padanBayanganPodium && !padanO9 && !padanCantumanDraw7) return;

            const adaPaksiMDB = digitUnik.has(paksiStr);
            const padanUtamaNota = setNotaUtama ? digitArr.filter(ch => setNotaUtama.has(ch)).length : 0;
            const padanNotaBayang = setNotaBayangan ? digitArr.filter(ch => setNotaBayangan.has(ch)).length : 0;
            const adaHilangNota = digitArr.some(ch => setHilangNota.has(ch));

            const padanDrawTindihan = drawPairTindihan.some(p => this.padanPairDalamNombor(norm, p));
            const padanDrawTeras = drawPairTeras.some(p => this.padanPairDalamNombor(norm, p));
            const dariKotakTarikh = setKotakTarikh.has(norm);
            const dariKotak4x4 = setKotak4x4Jambatan.has(norm) || setKotak4x4Semua.has(norm);

            const isUlangRekod = setRekodSudahKeluar.has(norm);
            const hotPadanList = hasil3DHot.filter(h3 => h3.norm.split('').every(ch => norm.includes(ch)));
            const padanHot3D = hotPadanList.length > 0;
            const padanSolid3D = hasil3DNormal.some(s3 => s3.norm.split('').every(ch => norm.includes(ch)));
            if (isUlangRekod && !(dariKotakTarikh || padanHot3D || padanSolid3D || dariKotak4x4 || padanUtamaNota >= 3 || padanCantumanDraw7)) return;

            const isZon2 = hotPadanList.some(h3 => h3.isZon2) || (!adaPaksiMDB && (
                padanUtamaNota >= 3 || padanNotaBayang >= 3 || (padanUtamaNota >= 2 && adaHilangNota)
            ));
            const isZon1 = !isZon2;

            let skor = bonusAsal;
            if (padanMDB === 4) skor += isSolo ? 9.5 : 6.0;
            else if (adaPelengkapPlus5 && isZon2) skor += 6.0;
            else if (adaPelengkapPlus5) skor += 3.5;

            if (dariKotakTarikh) skor += 5.5;
            if (setKotak4x4Jambatan.has(norm)) skor += 5.5;
            else if (setKotak4x4Semua.has(norm)) skor += 3.2;

            if (digitArr.filter(ch => setDigitTeras.has(ch)).length === 4) skor += isSolo ? 3.5 : 5.0;
            if (m3x3Bayangan && digitArr.filter(ch => setDigitBayang.has(ch)).length === 4) skor += 3.5;

            if (setNotaUtama) {
                if (isZon2) {
                    if (padanUtamaNota === 4) skor += 9.5;
                    else if (padanUtamaNota === 3 && (adaPelengkapPlus5 || adaHilangNota)) skor += 7.5;
                    else if (padanNotaBayang >= 3) skor += 4.5;
                } else {
                    if (padanUtamaNota === 4 || padanNotaBayang === 4) skor += isSolo ? 3.5 : 5.0;
                    else if (padanUtamaNota >= 3 || padanNotaBayang >= 3) skor += isSolo ? 1.5 : 2.5;
                }
            }

            const dariDigitUnik = setKotakDigitUnik.has(norm);
            if (dariDigitUnik) skor += 3.8;

            let bonusSimbolMaks = 0;
            hasil3DHot.forEach((h3, i) => {
                if (h3.norm.split('').every(ch => norm.includes(ch))) {
                    skor += (4 - i) * 1.8 + 6.0;
                    const bilSim = kiraSimbolHot(h3);
                    if (bilSim >= 4) bonusSimbolMaks = Math.max(bonusSimbolMaks, 4.5);
                    else if (bilSim === 3) bonusSimbolMaks = Math.max(bonusSimbolMaks, 2.0);
                }
            });
            skor += bonusSimbolMaks;
            hasil3DNormal.forEach(s3 => { if (s3.norm.split('').every(ch => norm.includes(ch))) skor += 6.0; });

            const tagAnjakan = [];
            if (padanO9) { skor += 4.0; tagAnjakan.push("O+9"); }
            if (padanB3) { skor += 2.5; tagAnjakan.push("B+3"); }
            if (padanBayanganPodium) { skor += 4.5; tagAnjakan.push("Bay5Pod"); }
            if (padanCantumanDraw7) { skor += 5.0; tagAnjakan.push("⚡×Teras"); }

            const infoStruktur = this.skorStrukturF4D(norm, konteksAnjakan.setDigitPodium);
            skor += infoStruktur.skor;

            let bilHilang = 0, bonusKunci = 0, bonusStreak = 0;
            digitUnik.forEach(d => {
                if (setHilang.has(d)) { skor += 3.0; bilHilang++; }
                if (streakHilang && streakHilang[Number(d)] >= 3) bonusStreak += 1.5;
                if (setKunciUtama.has(d)) bonusKunci += 2.0;
                else if (semuaKunci.has(d)) bonusKunci += 1.0;
            });
            skor += Math.min(bonusKunci, 5.0) + Math.min(bonusStreak, 3.0);
            if (norm.includes(String(lockDominan))) skor += 2.0;
            if (bilHilang >= 2) skor += 1.8;

            const bilPlus5 = this.kiraPasanganPlus5(norm);
            const punyaPlus5 = bilPlus5 >= 1;
            if (punyaPlus5) { skor += 2.8; if (bilPlus5 >= 2) skor += 1.4; }
            else if (this.adaPasanganCermin9(norm)) skor += 1.8;

            if (paksi1D && digitUnik.has(String(paksi1D.paksi)) && paksi1D.digitRakanAktif.some(r => digitUnik.has(String(r)))) skor += 1.8;

            if (padanDrawTindihan) skor += 5.5;
            if (padanDrawTeras) skor += 2.5;
            if (isUlangRekod && !dariKotakTarikh) skor -= 3.5;

            const rekod = peta4D.get(norm);
            if (!rekod || skor > rekod.skor) {
                peta4D.set(norm, {
                    nombor: norm, shadowPaksi: this.janaShadowPaksi(norm, paksiStr, eBayangStr),
                    skor: Number(skor.toFixed(2)), isZon1, isZon2, padanSolid3D,
                    jumlahDigit: infoStruktur.jumlah, catatanStruktur: infoStruktur.catatan,
                    tagAnjakan, padanO9, padanBayanganPodium, padanDrawTindihan, padanCantumanDraw7,
                    adaBayanganDalaman: punyaPlus5, dariKotak4x4, dariKotakTarikh, dariDigitUnik,
                    adaPelengkapPlus5, isUlangRekod, jenisPengikatD: jenisPengikatD || (rekod ? rekod.jenisPengikatD : "")
                });
            }
        };

        [...hasil3DHot, ...hasil3DNormal].forEach((item3, idx) => {
            const bonus3 = idx < 4 ? 6.0 : 5.5, terasStr = item3.norm;
            terasStr.split('').map(Number).forEach(d => {
                [
                    [String(this.bayanganDigit(d, mirrorMode)), 2.0, "Bayangan Aktif"],
                    [String(this.indeksPlus5(d)), 2.0, "Bayangan +5"],
                    [String(this.MIRROR_MAPS.MISTIK_LAMA.map[d]), 1.5, "Mistik Lama"],
                    [String(this.MIRROR_MAPS.MISTIK_BARU.map[d]), 1.5, "Mistik Baru"],
                    [String(this.MIRROR_MAPS.CERMIN_9.map[d]), 1.5, "Cermin 9"],
                    [String(this.MIRROR_MAPS.CERMIN_10_LOSHU.map[d]), 1.5, "Lo Shu"]
                ].forEach(([dC, b, lbl]) => { if (!terasStr.includes(dC)) daftar4D(terasStr + dC, bonus3 + b, lbl); });
            });
            [...missing, ...kunciUtama, ...(matriksTarikh?.pelengkapPlus5 || []), ...(cartaNota?.hilangUtama || [])].forEach(m => {
                const mStr = String(m);
                if (!terasStr.includes(mStr)) daftar4D(terasStr + mStr, bonus3 + 2.5, "Missing / Kunci / ±7");
            });
        });

        setCantumanDraw7.forEach(normC => { if (new Set(normC.split('')).size === 4) daftar4D(normC, 5.5, "Cantuman ⚡×Teras"); });
        konteksAnjakan.bayanganPodiumSet.forEach(normB5 => { if (new Set(normB5.split('')).size === 4) daftar4D(normB5, 4.0, "Bayangan +5 Podium"); });
        konteksAnjakan.o9.iboxSet.forEach(normO9 => { if (new Set(normO9.split('')).size === 4) daftar4D(normO9, 3.0, "Grid +9 Pola O"); });

        if (setNotaUtama) {
            const iris = [...setDigitMDB].filter(d => d !== paksiStr && setNotaUtama.has(d));
            if (iris.length >= 4) this.janaKombinasi(iris, 4).forEach(komb => daftar4D(komb.join(''), 6.5, "Silang Penuh MDB × C±7"));
            if (iris.length >= 3) {
                const pengikatLuar = [...new Set([...setPelengkapPlus5, ...setHilangNota])];
                this.janaKombinasi(iris, 3).forEach(komb3 => {
                    const base3 = komb3.join('');
                    pengikatLuar.forEach(dLuar => { if (!base3.includes(dLuar)) daftar4D(base3 + dLuar, 5.8, "Silang MDB×C±7 + Pelengkap/Hilang"); });
                });
            }
        }

        if (kotakTarikh?.kotak4D) kotakTarikh.kotak4D.forEach(k => daftar4D(k.nombor, 5.0, "Kotak 2×2 MDB"));
        if (kotak4x4?.kotak4D) kotak4x4.kotak4D.forEach(k => daftar4D(k.nombor, k.isJambatan ? 5.0 : 3.0, "Kotak 4×4"));
        if (cartaDigitUnik?.setKotak4D) cartaDigitUnik.setKotak4D.forEach(normBox => daftar4D(normBox, 3.5, "Carta Unik"));
        setRekodSudahKeluar.forEach(normLama => { if (normLama.length === 4 && new Set(normLama.split('')).size === 4) daftar4D(normLama, 2.0, "Ulang Aktif MDB ↻"); });

        let senaraiCalon = Array.from(peta4D.values()).sort((a, b) => b.skor - a.skor).slice(0, 120);
        if (enableHeatTegak && matriksKedudukan) {
            senaraiCalon = senaraiCalon.map(item => {
                const infoTegak = this.susunTegak4D(item.nombor, matriksKedudukan, heatPairsMap || new Map());
                const bonusHeat = Math.min(infoTegak.pairPanasPadan.length * 2.0, 4.0);
                const isO9Tegak = konteksAnjakan.o9.tegakSet.has(infoTegak.tegak);
                const tagBaru = isO9Tegak ? [...item.tagAnjakan.filter(t => t !== "O+9"), "O+9T"] : item.tagAnjakan;
                return { ...item, skor: Number((item.skor + bonusHeat + (isO9Tegak ? 3.0 : 0)).toFixed(2)), tegak: infoTegak.tegak, pairPanasPadan: infoTegak.pairPanasPadan, tagAnjakan: tagBaru };
            }).sort((a, b) => b.skor - a.skor);
        }

        const opsiSlot = { hadBiasa: 3, lockDigit: lockDominan, hadLock: 3, hadKeras: true, sudahAdaGlobal: new Set(), kiraanDigitGlobal: Array(10).fill(0) };
        let hasilGabung = [
            ...this.tapisSlotPintar(senaraiCalon.filter(x => x.isZon1), 2, opsiSlot),
            ...this.tapisSlotPintar(senaraiCalon.filter(x => x.isZon2), 2, opsiSlot),
            ...this.tapisSlotPintar(senaraiCalon.filter(x => x.padanSolid3D), 1, opsiSlot)
        ];
        if (hasilGabung.length < 5) hasilGabung = [...hasilGabung, ...this.tapisSlotPintar(senaraiCalon, 5 - hasilGabung.length, opsiSlot)];
        return hasilGabung.sort((a, b) => b.skor - a.skor);
    }

    susun4DKembar(
        hasil3DHot, hasil3DNormal, missing, streakHilang, lockDominan,
        kunciUtama, bazi, m4x4, matriksTarikh, m3x3Teras, m3x3Bayangan, cartaNota,
        enableCermin, drawMinus7, enableHeatTegak, matriksKedudukan, heatPairsMap,
        hasil2D = [], senaraiPodium = []
    ) {
        const petaKembarTeras = new Map(), petaKembarJambatan = new Map();
        const konteksAnjakan = this.sediakanKonteksAnjakan(senaraiPodium);
        const setHilang = new Set(missing.map(String)), setKunciUtama = new Set(kunciUtama.map(String));
        const setBazi = new Set((bazi?.digit || []).map(String)), setPelengkapPlus5 = new Set((matriksTarikh?.pelengkapPlus5 || []).map(String));
        const setDigitMDB = new Set((matriksTarikh?.grid || []).flat().map(String));
        const lockStr = (lockDominan !== null && lockDominan !== undefined) ? String(lockDominan) : "";

        const senaraiGridAktif = [matriksTarikh.grid, m4x4, m3x3Teras];
        if (enableCermin && m3x3Bayangan) senaraiGridAktif.push(m3x3Bayangan);
        if (cartaNota) { senaraiGridAktif.push(cartaNota.gridUtama); if (enableCermin) senaraiGridAktif.push(cartaNota.gridBayangan); }
        const setUlangCarta = this.kesanDigitBerulangCarta(senaraiGridAktif);
        const setUlangDraw = new Set(drawMinus7?.digitUlangDraw || []);
        const drawPairTindihan = drawMinus7 ? drawMinus7.pairTindihan : [];
        const drawPairTeras = drawMinus7 ? drawMinus7.pairTeras : [];

        [...hasil3DHot, ...hasil3DNormal].forEach((item3, idx) => {
            const dUnik = [...new Set(item3.norm.split(''))];
            if (dUnik.length !== 3) return;
            const penuhMDB = dUnik.every(d => setDigitMDB.has(d));
            dUnik.forEach(dup => {
                const norm = (item3.norm + dup).split('').sort().join('');
                let skor = item3.skor * 0.65 + (idx < 4 ? 6.5 : 4.5) + (penuhMDB ? 4.5 : 0);
                const sebabKembar = [];
                if (setHilang.has(dup)) { skor += 3.5; sebabKembar.push("Missing"); }
                if (dup === lockStr) { skor += 3.0; sebabKembar.push("Lock"); }
                if (setKunciUtama.has(dup)) { skor += 3.0; sebabKembar.push("Kunci"); }
                if (setBazi.has(dup)) { skor += 2.5; sebabKembar.push("BaZi"); }
                if (setPelengkapPlus5.has(dup)) { skor += 3.5; sebabKembar.push("Pelengkap +5"); }
                if (streakHilang && streakHilang[Number(dup)] >= 3) { skor += 2.0; sebabKembar.push("Streak"); }
                if (setUlangCarta.has(dup)) { skor += 3.5; sebabKembar.push("Ulang Carta"); }
                if (setUlangDraw.has(dup)) { skor += 3.5; sebabKembar.push("Ulang Draw"); }
                if (konteksAnjakan.o9.iboxSet.has(norm)) { skor += 4.0; sebabKembar.push("O+9"); }
                if (konteksAnjakan.bayanganPodiumSet.has(norm)) { skor += 4.5; sebabKembar.push("Bay5Pod"); }

                const pairKembar = dup + dup;
                if (heatPairsMap && heatPairsMap.has(pairKembar)) {
                    const freq = heatPairsMap.get(pairKembar);
                    skor += freq >= 40 ? 5.0 : 2.5;
                    sebabKembar.push(`Heat ${pairKembar}`);
                }
                const punyaPlus5 = this.adaPasanganPlus5(norm);
                if (punyaPlus5) skor += 2.5;
                const padanDrawTindihan = drawPairTindihan.some(p => this.padanPairDalamNombor(norm, p));
                if (padanDrawTindihan) skor += 5.0;
                if (drawPairTeras.some(p => this.padanPairDalamNombor(norm, p))) skor += 2.0;

                const rekod = petaKembarTeras.get(norm);
                if (!rekod || skor > rekod.skor) {
                    petaKembarTeras.set(norm, {
                        nombor: norm, skor: Number(skor.toFixed(2)), terasAsal: item3.norm,
                        isZon2: Boolean(item3.isZon2), digitKembar: dup, sebabKembar,
                        padanDrawTindihan, adaBayanganDalaman: punyaPlus5, sumberKembar: "Teras 3D"
                    });
                }
            });
        });

        const top2DUnik = (hasil2D || []).map(x => x.nombor).filter(p => p.length === 2 && p[0] !== p[1]);
        for (let i = 0; i < top2DUnik.length; i++) {
            for (let j = i + 1; j < top2DUnik.length; j++) {
                const a = top2DUnik[i], b = top2DUnik[j], gabungan = new Set([...a, ...b]);
                if (gabungan.size !== 3) continue;
                const asas3D = [...gabungan].sort().join('');
                [...gabungan].forEach(dup => {
                    if (!setKunciUtama.has(dup) && !setHilang.has(dup) && dup !== lockStr) return;
                    const norm = (asas3D + dup).split('').sort().join('');
                    let skor = (24 - (i + j)) * 0.95;
                    const sebabKembar = [`2D(${a}+${b})`];
                    if (setKunciUtama.has(dup)) { skor += 4.0; sebabKembar.push("Kunci"); }
                    if (setHilang.has(dup)) { skor += 3.0; sebabKembar.push("Missing"); }
                    if (dup === lockStr) { skor += 2.5; sebabKembar.push("Lock"); }
                    if (konteksAnjakan.o9.iboxSet.has(norm)) { skor += 4.0; sebabKembar.push("O+9"); }
                    if (konteksAnjakan.bayanganPodiumSet.has(norm)) { skor += 4.5; sebabKembar.push("Bay5Pod"); }
                    const punyaPlus5 = this.adaPasanganPlus5(norm);
                    if (punyaPlus5) skor += 2.5;
                    const padanDrawTindihan = drawPairTindihan.some(p => this.padanPairDalamNombor(norm, p));
                    if (padanDrawTindihan) skor += 4.5;
                    const rekod = petaKembarJambatan.get(norm);
                    if (!rekod || skor > rekod.skor) {
                        petaKembarJambatan.set(norm, {
                            nombor: norm, skor: Number(skor.toFixed(2)), terasAsal: asas3D,
                            digitKembar: dup, sebabKembar, padanDrawTindihan, adaBayanganDalaman: punyaPlus5, sumberKembar: "Jambatan 2D"
                        });
                    }
                });
            }
        }

        (drawMinus7?.cantumanF4D || []).forEach(normC => {
            const unikC = [...new Set(normC.split(''))];
            if (unikC.length !== 3) return;
            const kiraC = {};
            let dup = normC[0];
            normC.split('').forEach(ch => { kiraC[ch] = (kiraC[ch] || 0) + 1; if (kiraC[ch] === 2) dup = ch; });
            const punyaPlus5 = this.adaPasanganPlus5(normC);
            const skor = 24.5 + (setKunciUtama.has(dup) ? 3.0 : 0) + (setHilang.has(dup) ? 2.5 : 0) + (punyaPlus5 ? 2.5 : 0);
            const rekod = petaKembarJambatan.get(normC);
            if (!rekod || skor > rekod.skor) {
                petaKembarJambatan.set(normC, {
                    nombor: normC, skor: Number(skor.toFixed(2)), terasAsal: unikC.sort().join(''),
                    digitKembar: dup, sebabKembar: ["Cantuman ⚡×Teras"], padanDrawTindihan: true,
                    adaBayanganDalaman: punyaPlus5, sumberKembar: "⚡×Teras"
                });
            }
        });

        konteksAnjakan.bayanganPodiumKembar.forEach(bk => {
            const norm = bk.norm, punyaPlus5 = this.adaPasanganPlus5(norm);
            const padanDrawTindihan = drawPairTindihan.some(p => this.padanPairDalamNombor(norm, p));
            const skor = 22.0 + (setKunciUtama.has(bk.digitKembar) ? 3.0 : 0) + (punyaPlus5 ? 2.5 : 0);
            const rekod = petaKembarJambatan.get(norm);
            if (!rekod || skor > rekod.skor) {
                petaKembarJambatan.set(norm, {
                    nombor: norm, skor: Number(skor.toFixed(2)), terasAsal: [...new Set(norm.split(''))].sort().join(''),
                    digitKembar: bk.digitKembar, sebabKembar: [`Bay5(${bk.asal})`],
                    padanDrawTindihan, adaBayanganDalaman: punyaPlus5, sumberKembar: "Bayang +5 Podium"
                });
            }
        });

        const susunTegakSenarai = (list) => {
            const topList = list.sort((a, b) => b.skor - a.skor).slice(0, 24);
            if (!enableHeatTegak || !matriksKedudukan) return topList;
            return topList.map(item => {
                const infoTegak = this.susunTegak4D(item.nombor, matriksKedudukan, heatPairsMap || new Map());
                const bonusHeat = Math.min(infoTegak.pairPanasPadan.length * 2.0, 4.0);
                const isO9Tegak = konteksAnjakan.o9.tegakSet.has(infoTegak.tegak);
                return {
                    ...item, skor: Number((item.skor + bonusHeat + (isO9Tegak ? 3.0 : 0)).toFixed(2)),
                    tegak: infoTegak.tegak, pairPanasPadan: infoTegak.pairPanasPadan,
                    sebabKembar: isO9Tegak ? [...item.sebabKembar, "O+9T"] : item.sebabKembar
                };
            }).sort((a, b) => b.skor - a.skor);
        };

        const senaraiTeras = susunTegakSenarai(Array.from(petaKembarTeras.values()));
        const senaraiJambatan = susunTegakSenarai(Array.from(petaKembarJambatan.values()));
        const hasilTop4 = [], gunaNombor = new Set(), terasDipakai = new Set(), kembarDipakai = new Set();

        const cubaTambah = (item, wajibUnikKembar = true) => {
            if (!item || gunaNombor.has(item.nombor)) return false;
            if (wajibUnikKembar && (terasDipakai.has(item.terasAsal) || kembarDipakai.has(item.digitKembar))) return false;
            hasilTop4.push(item); gunaNombor.add(item.nombor); terasDipakai.add(item.terasAsal); kembarDipakai.add(item.digitKembar);
            return true;
        };

        cubaTambah(senaraiTeras.find(x => !x.isZon2), true);
        cubaTambah(senaraiTeras.find(x => x.isZon2), true);
        for (const item of senaraiTeras) { if (hasilTop4.length >= 2) break; cubaTambah(item, true); }
        for (const item of senaraiJambatan) { if (hasilTop4.length >= 4) break; cubaTambah(item, true); }
        for (const item of [...senaraiJambatan, ...senaraiTeras]) { if (hasilTop4.length >= 4) break; cubaTambah(item, false); }
        return hasilTop4;
    }

    jana({
        mirrorMode = "INDEX_PLUS5", noInduk = "2870",
        drawDate = "", drawNoRaw = "", historyRaw = "", heatPairsRaw = "",
        enableCermin = true, enableCartaPlusMinus7 = true, enableDrawMinus7 = true, enableHeatTegak = true
    }) {
        const bersihInduk = (noInduk || "").replace(/\D/g, "").padStart(4, "0").slice(0, 4);
        const tarikhObj = this.parseTarikh(drawDate);
        const modHari = this.tentukanModHari(tarikhObj);
        const historyArr = this.ekstrakSejarah(historyRaw);
        const infoCermin = this.dapatkanInfoCermin(mirrorMode);
        const indukBayangan = enableCermin ? this.cerminkanString(bersihInduk, mirrorMode) : null;

        const drawEfektif = (drawNoRaw && drawNoRaw.trim()) ? drawNoRaw.trim() : this.kiraNoCabutanGD(tarikhObj);
        const heatPairsMap = enableHeatTegak ? this.parseHeatPairs(heatPairsRaw) : new Map();
        const matriksKedudukan = enableHeatTegak ? this.binaMatriksKedudukan(bersihInduk, historyArr) : null;

        const jawa = this.dapatkanKalendarJawa(tarikhObj);
        const bazi = this.dapatkanElemenBazi(tarikhObj);
        const { utama: kunciUtama, sekunder: kunciSekunder } = this.kiraKunciTarikhUtamaSekunder(tarikhObj);
        const matriksTarikh = this.binaMatriksTarikh(tarikhObj);
        const paksi1D = this.analisisPaksi1D(matriksTarikh);
        const kotakTarikh = this.ekstrakKotakTarikh(matriksTarikh.grid);
        const cartaNota = enableCartaPlusMinus7 ? this.binaCartaPlusMinus7(tarikhObj, mirrorMode) : null;
        const cartaDigitUnik = this.binaCartaDigitUnikGD(tarikhObj, drawEfektif);
        const drawMinus7 = enableDrawMinus7 ? this.kiraFormulaDrawMinus7(drawEfektif) : null;

        const { senaraiPodium, missing, streakHilang, tekananTinggi, lockDominan } = this.kesanNomborKunciLock(
            bersihInduk, historyArr, kunciUtama, bazi, matriksTarikh, cartaNota, enableCermin
        );

        const semuaPodiumPenuh = [bersihInduk, ...historyArr].filter(s => /^\d{4}$/.test(s));
        const podiumT1 = semuaPodiumPenuh.slice(0, 3);
        const podiumT2 = semuaPodiumPenuh.length >= 6 ? semuaPodiumPenuh.slice(3, 6) : [];
        const konsensus2D = this.kiraKonsensus2D(podiumT1, podiumT2);

        const binaInfoGridPlus9 = (listPod, labelSumber) => {
            const g = listPod.length ? this.binaGridAnjakan(listPod, 9) : [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
            const setAda = new Set(g.flat()), hilang = [];
            for (let i = 0; i <= 9; i++) { if (!setAda.has(i)) hilang.push(i); }
            return { grid: g, podiumAsal: listPod, hilang, labelSumber };
        };
        const gridPlus9T1 = binaInfoGridPlus9(podiumT1, "T-1 (Semalam)");
        const gridPlus9T2 = binaInfoGridPlus9(podiumT2.length ? podiumT2 : podiumT1, podiumT2.length ? "T-2 (2 Hari Lepas)" : "T-1 (Semalam)");

        const info4x4 = this.binaCarta4x4SejarahMatrix(cartaDigitUnik, matriksTarikh, missing, streakHilang, kunciUtama, bazi, mirrorMode);
        const m4x4 = info4x4.grid, kotak4x4 = this.ekstrakKotak4x4(m4x4);
        const { grid: m3x3Teras, bayangan: m3x3BayanganMentah } = this.binaTeras3x3(bersihInduk, jawa, bazi, kunciUtama, mirrorMode);
        const m3x3Bayangan = enableCermin ? m3x3BayanganMentah : null;

        const vektor2D = this.kiraVektorKoordinatGD(bersihInduk, historyArr, enableCermin, mirrorMode);
        const setRekodSudahKeluar = new Set([bersihInduk, ...historyArr.slice(0, 14)].map(s => s.split('').sort().join('')));

        const hasil2D = this.jana2D(
            vektor2D, missing, streakHilang, kunciUtama, kunciSekunder,
            matriksTarikh, m4x4, paksi1D, modHari, cartaNota, enableCermin, drawMinus7, heatPairsMap, konsensus2D
        );
        const { hasil3DHot, hasil3DNormal } = this.susun3D(
            matriksTarikh, kotakTarikh, m4x4, kotak4x4, m3x3Teras, m3x3Bayangan,
            cartaNota, cartaDigitUnik, hasil2D, missing, streakHilang, lockDominan,
            kunciUtama, kunciSekunder, paksi1D, modHari, enableCermin, mirrorMode, drawMinus7, heatPairsMap, indukBayangan
        );
        const hasil4D = this.susun4D(
            hasil3DHot, hasil3DNormal, hasil2D,
            missing, streakHilang, lockDominan, kunciUtama, kunciSekunder, jawa, bazi, m4x4,
            kotak4x4, m3x3Teras, m3x3Bayangan, matriksTarikh, kotakTarikh, cartaDigitUnik, paksi1D, modHari,
            cartaNota, enableCermin, drawMinus7, mirrorMode, indukBayangan, enableHeatTegak, matriksKedudukan, heatPairsMap, setRekodSudahKeluar, senaraiPodium
        );
        const hasil4DKembar = this.susun4DKembar(
            hasil3DHot, hasil3DNormal, missing, streakHilang, lockDominan,
            kunciUtama, bazi, m4x4, matriksTarikh, m3x3Teras, m3x3Bayangan, cartaNota,
            enableCermin, drawMinus7, enableHeatTegak, matriksKedudukan, heatPairsMap, hasil2D, senaraiPodium
        );

        const fmtShadow = (item) => (item.shadowPaksi ? `${item.nombor} (${item.shadowPaksi})` : item.nombor);
        const pod4DItem = hasil4D[0];
        const pod4DTeks = pod4DItem ? `${fmtShadow(pod4DItem)}${pod4DItem.tegak ? ` [Tegak: ${pod4DItem.tegak}]` : ""}` : "-";

        return {
            operatorMode: "GDLOTTO", mirrorMode, infoCermin, indukBayangan, tarikhObj, modHari, paksi1D,
            noInduk: bersihInduk, senaraiPodium, enableCermin, enableCartaPlusMinus7,
            enableDrawMinus7, enableHeatTegak, drawMinus7, konsensus2D, jawa, bazi, kunciUtama, kunciSekunder,
            missing, streakHilang, tekananTinggi, lockDominan, info4x4, m4x4, m3x3Teras, m3x3Bayangan,
            gridPlus9T1, gridPlus9T2, cartaDigitUnik, matriksTarikh, cartaNota,
            hasil2D, hasil3DHot, hasil3DNormal, hasil4D, hasil4DKembar,
            pod: {
                duaD: hasil2D.slice(0, 3).map(x => x.nombor),
                tigaD: [...hasil3DHot.slice(0, 3).map(fmtShadow), ...(hasil3DNormal[0] ? [fmtShadow(hasil3DNormal[0])] : [])],
                empatD: pod4DTeks,
                kembar: hasil4DKembar.slice(0, 4).map(x => (x.tegak ? `${x.nombor}➔${x.tegak}` : x.nombor))
            }
        };
    }
}

// =============================================================================
// PENGURUS KEADAAN, SIMPANAN KEKAL & ANTARA MUKA (FOKUS GD LOTTO SAHAJA)
// =============================================================================
const enjin = new EnjinDwiCartaGD();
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
            noInduk: "2870",
            drawNo: "",
            history: "7334\n8550\n9052\n6413\n8106\n3836\n6745\n9655\n5551\n5787\n0506\n1498\n7137\n2493\n1395\n6493\n1899\n9359\n5326\n5927\n0740\n7157\n4692\n0194\n2834\n4030\n0953\n2587\n5370\n5983\n0855\n0686\n4667\n4765\n9746",
            heatPairs: "18:54, 33:49, 83:43, 46:40, 03:40, 05:40, 23:39, 89:39, 07:38, 69:37, 16:36, 61:36, 13:45, 17:44, 11:44",
            rekodTarikh: {
                "2026-12-27": ["2870", "7334", "8550"],
                "2026-12-21": ["9052", "6413", "8106"],
                "2026-12-20": ["3836", "6745", "9655"],
                "2026-12-19": ["5551", "5787", "0506"],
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
        }
    }
};

const PALET_WARNA = [
    "#d9534f", "#3b82f6", "#22a06b", "#f59e0b", "#8b5cf6", "#0ea5e9",
    "#ec4899", "#14b8a6", "#ea580c", "#6366f1", "#84cc16", "#64748b"
];

const SENARAI_CARTA_IMBAS = [
    { id: "gridTarikh", nama: "MDB", isMdb: true },
    { id: "grid4x4", nama: "4×4" },
    { id: "gridTeras", nama: "Teras" },
    { id: "gridBayangan", nama: "G+9" },
    { id: "gridNotaUtama", nama: "±7" },
    { id: "gridNotaBayangan", nama: "B±7" }
];

let simpanan = muatSimpanan();
let keputusanSemasa = null;
let nyalaanAktif = new Map();
let modGridPlus9 = "T2";
let modSorotanBerdekatan = true;

let senaraiCalon3DManual = [];
let modFokusTop10Manual = true;
let statusAutoBuangManual = "";
const setDitandaManual = new Set();
const setDigugurManual = new Set();

function salinObj(obj) { return JSON.parse(JSON.stringify(obj)); }

function formatTarikhISO(tarikhObj) {
    return `${tarikhObj.getFullYear()}-${String(tarikhObj.getMonth() + 1).padStart(2, '0')}-${String(tarikhObj.getDate()).padStart(2, '0')}`;
}

function selarasRekodTarikhGD(opData, lalaiData) {
    const hasil = { ...salinObj(lalaiData), ...(opData || {}) };
    if (!hasil.rekodTarikh || typeof hasil.rekodTarikh !== "object") {
        hasil.rekodTarikh = salinObj(lalaiData.rekodTarikh || {});
    } else if (lalaiData.rekodTarikh) {
        for (const [k, v] of Object.entries(lalaiData.rekodTarikh)) {
            if (!hasil.rekodTarikh[k]) hasil.rekodTarikh[k] = [...v];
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
            operatorAktif: "GDLOTTO",
            dataOperator: {
                GDLOTTO: selarasRekodTarikhGD(parsed.dataOperator?.GDLOTTO, DATA_LALAI.dataOperator.GDLOTTO)
            }
        };
    } catch (e) { return salinObj(DATA_LALAI); }
}

function dapatkanRekodGD() {
    if (!simpanan.dataOperator) simpanan.dataOperator = {};
    if (!simpanan.dataOperator.GDLOTTO) simpanan.dataOperator.GDLOTTO = salinObj(DATA_LALAI.dataOperator.GDLOTTO);
    return simpanan.dataOperator.GDLOTTO;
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
    el.textContent = notaRingkas ? `${notaRingkas} (GD: ${bil} rekod)` : `Tersimpan Kekal · GD Lotto: ${bil} rekod sejarah`;
}

function simpanBorangKeMemori(nota = null, kemasKiniAsas = false) {
    const rec = dapatkanRekodGD();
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
    simpanan.operatorAktif = "GDLOTTO";
    simpanan.mirrorMode = document.getElementById("mirrorMode").value;
    simpanan.enableCermin = document.getElementById("enableCermin").checked;
    simpanan.enableCartaPlusMinus7 = document.getElementById("enableCartaPlusMinus7").checked;
    simpanan.enableDrawMinus7 = document.getElementById("enableDrawMinus7").checked;
    simpanan.enableHeatTegak = document.getElementById("enableHeatTegak").checked;
    tulisSimpanan(nota);
}

function selarasSejarahIkutTarikh() {
    const rec = dapatkanRekodGD();
    if (!rec.rekodTarikh) return null;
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

    const gabungan = [...layakSebelum, ...(rec.sejarahAsas || []).filter(n => !setDisembunyikan.has(n))];
    if (gabungan.length > 0) {
        document.getElementById("noInduk").value = gabungan[0];
        document.getElementById("historyInput").value = gabungan.slice(1, 120).join("\n");
    } else if (bilTarikhSembunyi > 0) {
        document.getElementById("historyInput").value = "";
    }

    const dd = String(tarikhObj.getDate()).padStart(2, '0'), mm = String(tarikhObj.getMonth() + 1).padStart(2, '0');
    return bilTarikhSembunyi > 0
        ? `Backtest ${dd}/${mm}/${tarikhObj.getFullYear()}: ${bilTarikhSembunyi} hari podium disembunyikan`
        : `Tarikh ${dd}/${mm}/${tarikhObj.getFullYear()}: Semua rekod podium dipulihkan`;
}

function kunciAntaraMukaGD() {
    const elOp = document.getElementById("operatorMode");
    if (elOp) {
        elOp.innerHTML = `<option value="GDLOTTO">Grand Dragon Lotto (Fokus GD Sahaja)</option>`;
        elOp.value = "GDLOTTO";
        elOp.disabled = true;
        elOp.title = "Mod fokus GD Lotto sahaja aktif";
    }
    const labelDraw = document.getElementById("labelDrawNo");
    if (labelDraw) labelDraw.textContent = "No. Cabutan GD Lotto (Auto Ikut Tarikh):";
}

function muatGDKeBorang() {
    const rec = dapatkanRekodGD();
    document.getElementById("noInduk").value = rec.noInduk || "";
    document.getElementById("historyInput").value = rec.history || "";
    document.getElementById("heatPairsInput").value = rec.heatPairs || "";
    kemasKiniAutoDrawGD();
    kemasKiniBadgeSimpanan(selarasSejarahIkutTarikh());
}

function kemasKiniAutoDrawGD() {
    document.getElementById("drawNoInput").value = enjin.kiraNoCabutanGD(enjin.parseTarikh(document.getElementById("drawDate").value));
}

function tetapkanNilaiTarikh(elDate, tarikhObj) {
    if (!elDate) return;
    const yyyy = tarikhObj.getFullYear();
    const mm = String(tarikhObj.getMonth() + 1).padStart(2, '0');
    const dd = String(tarikhObj.getDate()).padStart(2, '0');
    elDate.value = elDate.type === 'date' ? `${yyyy}-${mm}-${dd}` : `${dd}/${mm}/${yyyy}`;
}

function tetapkanTarikhHariIni(elDate) {
    tetapkanNilaiTarikh(elDate, new Date());
}

function rekodPodiumBaru() {
    const p1 = document.getElementById("baru1st").value.replace(/\D/g, "");
    const p2 = document.getElementById("baru2nd").value.replace(/\D/g, "");
    const p3 = document.getElementById("baru3rd").value.replace(/\D/g, "");
    if (p1.length !== 4) { alert("Sila masukkan sekurang-kurangnya 1st Prize 4 digit (cth: 2870)."); return; }
    if ((p2 && p2.length !== 4) || (p3 && p3.length !== 4)) { alert("2nd dan 3rd Prize mestilah tepat 4 digit jika diisi."); return; }

    const tarikhObj = enjin.parseTarikh(document.getElementById("drawDate").value);
    const isoTarikh = formatTarikhISO(tarikhObj);
    const drawNoSemasa = enjin.kiraNoCabutanGD(tarikhObj);
    const dd = String(tarikhObj.getDate()).padStart(2, '0');
    const mm = String(tarikhObj.getMonth() + 1).padStart(2, '0');
    const yyyy = tarikhObj.getFullYear();

    if (!confirm(`Sahkan rekod podium GD Lotto [${p1}${p2 ? ", " + p2 : ""}${p3 ? ", " + p3 : ""}]?\n\nTarikh: ${dd}/${mm}/${yyyy}\nCabutan: ${drawNoSemasa}`)) {
        return;
    }

    const rec = dapatkanRekodGD();
    const entriHariIni = [p1, ...(p2 ? [p2] : []), ...(p3 ? [p3] : [])];

    if (!rec.rekodTarikh || typeof rec.rekodTarikh !== "object") rec.rekodTarikh = {};
    const entriLama = Array.isArray(rec.rekodTarikh[isoTarikh]) ? rec.rekodTarikh[isoTarikh] : [];
    rec.rekodTarikh[isoTarikh] = entriHariIni;
    const setBuang = new Set([...entriLama, ...entriHariIni]);
    rec.sejarahAsas = (rec.sejarahAsas || []).filter(n => !setBuang.has(n));

    document.getElementById("baru1st").value = "";
    document.getElementById("baru2nd").value = "";
    document.getElementById("baru3rd").value = "";

    // Auto-anjak +1 hari ke cabutan GD esok supaya T-1, MDB, Jawa, BaZi & Draw -7 sentiasa selari
    const tarikhEsok = new Date(tarikhObj.getFullYear(), tarikhObj.getMonth(), tarikhObj.getDate() + 1, 12, 0, 0);
    tetapkanNilaiTarikh(document.getElementById("drawDate"), tarikhEsok);
    kemasKiniAutoDrawGD();
    selarasSejarahIkutTarikh();

    const ddE = String(tarikhEsok.getDate()).padStart(2, '0');
    const mmE = String(tarikhEsok.getMonth() + 1).padStart(2, '0');
    simpanBorangKeMemori(`✓ Podium GD ${dd}/${mm}/${yyyy} direkod · Tarikh dianjak ke ${ddE}/${mmE}/${tarikhEsok.getFullYear()}`);
    kemasKiniLangsungJikaAktif();
}

function eksportSandaran() {
    simpanBorangKeMemori();
    const teks = JSON.stringify(simpanan);
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(teks).then(() => {
            kemasKiniBadgeSimpanan("✓ Sandaran GD disalin");
            alert("Sandaran penuh GD Lotto telah disalin ke clipboard.");
        }).catch(() => prompt("Salin teks sandaran di bawah:", teks));
    } else prompt("Salin teks sandaran di bawah:", teks);
}

function importSandaran() {
    const mentah = prompt("Tampal teks sandaran JSON yang dieksport sebelum ini:");
    if (!mentah || !mentah.trim()) return;
    try {
        const parsed = JSON.parse(mentah.trim());
        if (!parsed.dataOperator?.GDLOTTO) throw new Error("Format tidak sah");
        simpanan = {
            ...salinObj(DATA_LALAI),
            ...parsed,
            operatorAktif: "GDLOTTO",
            dataOperator: {
                GDLOTTO: selarasRekodTarikhGD(parsed.dataOperator.GDLOTTO, DATA_LALAI.dataOperator.GDLOTTO)
            }
        };
        document.getElementById("mirrorMode").value = simpanan.mirrorMode || "INDEX_PLUS5";
        document.getElementById("enableCermin").checked = simpanan.enableCermin !== false;
        document.getElementById("enableCartaPlusMinus7").checked = simpanan.enableCartaPlusMinus7 !== false;
        document.getElementById("enableDrawMinus7").checked = simpanan.enableDrawMinus7 !== false;
        document.getElementById("enableHeatTegak").checked = simpanan.enableHeatTegak !== false;
        selarasStatusDropdownCermin();
        muatGDKeBorang();
        tulisSimpanan("✓ Sandaran GD dipulihkan");
        kemasKiniLangsungJikaAktif();
    } catch (e) { alert("Teks sandaran tidak sah."); }
}

// =============================================================================
// PAPARAN CARTA, CARTA 3 (GRID +9 3×4), SOROTAN 2-LAPIS & LAMBANG 🎯🔥💥🌟
// =============================================================================
function renderMatriks(grid, containerId) {
    const el = document.getElementById(containerId);
    if (!el || !Array.isArray(grid) || grid.length === 0) return;
    const rows = grid.length, cols = Array.isArray(grid[0]) ? grid[0].length : 3;
    el.dataset.rows = String(rows);
    el.dataset.cols = String(cols);
    el.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    el.innerHTML = "";

    grid.flat().forEach((val, idx) => {
        const div = document.createElement("div");
        div.className = "cell";
        div.dataset.digit = String(val);
        div.dataset.idx = String(idx);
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

function renderCartaGridPlus9() {
    if (!keputusanSemasa) return;
    const cardBayangan = document.getElementById("cardBayangan");
    if (!cardBayangan) return;
    cardBayangan.classList.remove("hidden");
    const info = modGridPlus9 === "T1" ? keputusanSemasa.gridPlus9T1 : keputusanSemasa.gridPlus9T2;
    const titleB = document.getElementById("titleBayangan"), subB = document.getElementById("subBayangan");

    if (titleB) {
        titleB.innerHTML =
            `3. Carta Grid +9 (-1) ` +
            `<button type="button" id="btnTogolGrid9" style="margin-left:6px;padding:2px 8px;font-size:0.74rem;font-weight:700;border:1px solid #0284c7;border-radius:999px;background:#e0f2fe;color:#0369a1;cursor:pointer;">${modGridPlus9 === "T2" ? "T-2 ⇄ T-1" : "T-1 ⇄ T-2"}</button>`;
        const btnTogol = document.getElementById("btnTogolGrid9");
        if (btnTogol) {
            btnTogol.addEventListener("click", (e) => {
                e.stopPropagation();
                modGridPlus9 = modGridPlus9 === "T2" ? "T1" : "T2";
                renderCartaGridPlus9();
                kemasKiniLambangSemuaCip3D();
                kemasKiniSorotanCarta();
                if (senaraiCalon3DManual.length > 0) renderPanel3DManual();
            });
        }
    }
    renderMatriks(info.grid, "gridBayangan");
    if (subB) {
        subB.textContent = `${info.labelSumber} [${info.podiumAsal.join(" · ") || "-"}] · Hilang G+9: ${info.hilang.join(", ") || "Tiada"}`;
    }
}

function cariSelBersambungDalamCarta(strNombor, senaraiDigitSel, rows, cols, opsi = {}) {
    const { maxDr = 1, maxDc = 1, maxSpanR = null } = opsi;
    const L = strNombor.length, hasilIndeks = new Set();
    if (L === 0 || senaraiDigitSel.length !== rows * cols) return { lulus: false, penuh4D: false, setIndeksPadan: hasilIndeks };

    const perlu = {};
    for (const ch of strNombor) perlu[ch] = (perlu[ch] || 0) + 1;
    const setSasaran = new Set(Object.keys(perlu));

    const calonIdx = [];
    for (let i = 0; i < senaraiDigitSel.length; i++) {
        if (senaraiDigitSel[i].some(d => setSasaran.has(d))) calonIdx.push(i);
    }
    if (calonIdx.length < L) return { lulus: false, penuh4D: false, setIndeksPadan: hasilIndeks };

    const setCalon = new Set(calonIdx), jiranMap = new Map();
    calonIdx.forEach(idx => {
        const r = Math.floor(idx / cols), c = idx % cols, jiran = [];
        for (let dr = -maxDr; dr <= maxDr; dr++) {
            for (let dc = -maxDc; dc <= maxDc; dc++) {
                if (dr === 0 && dc === 0) continue;
                const nr = r + dr, nc = c + dc;
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                    const nIdx = nr * cols + nc;
                    if (setCalon.has(nIdx)) jiran.push(nIdx);
                }
            }
        }
        jiranMap.set(idx, jiran);
    });

    const digitKeys = Object.keys(perlu);
    for (const root of calonIdx) {
        const sudahNegeri = new Set();
        for (const dRoot of senaraiDigitSel[root]) {
            if (!perlu[dRoot]) continue;
            const baki = { ...perlu };
            baki[dRoot]--;
            const dipilih = [root], setDipilih = new Set([root]);
            const barisanMula = new Set((jiranMap.get(root) || []).filter(n => n > root));

            const cari = (tinggal, barisan) => {
                if (tinggal === 0) {
                    if (maxSpanR !== null) {
                        let minR = Infinity, maxR = -Infinity;
                        dipilih.forEach(idx => {
                            const r = Math.floor(idx / cols);
                            if (r < minR) minR = r;
                            if (r > maxR) maxR = r;
                        });
                        if (maxR - minR > maxSpanR) return;
                    }
                    dipilih.forEach(idx => hasilIndeks.add(idx));
                    return;
                }
                const kunciNegeri = `${dipilih.slice().sort((a, b) => a - b).join(",")}|${digitKeys.map(k => baki[k]).join("")}`;
                if (sudahNegeri.has(kunciNegeri)) return;
                sudahNegeri.add(kunciNegeri);

                for (const nxt of barisan) {
                    for (const dg of senaraiDigitSel[nxt]) {
                        if (baki[dg] > 0) {
                            baki[dg]--; dipilih.push(nxt); setDipilih.add(nxt);
                            const barisanBaru = new Set(barisan);
                            barisanBaru.delete(nxt);
                            (jiranMap.get(nxt) || []).forEach(nb => { if (nb > root && !setDipilih.has(nb)) barisanBaru.add(nb); });
                            cari(tinggal - 1, barisanBaru);
                            setDipilih.delete(nxt); dipilih.pop(); baki[dg]++;
                        }
                    }
                }
            };
            cari(L - 1, barisanMula);
        }
    }
    return { lulus: hasilIndeks.size > 0, penuh4D: L === 4 && hasilIndeks.size > 0, setIndeksPadan: hasilIndeks };
}

function semakPadananBebasDalamCarta(strNombor, senaraiDigitSel) {
    const perlu = {}, kira = {};
    for (const ch of strNombor) perlu[ch] = (perlu[ch] || 0) + 1;
    senaraiDigitSel.forEach(dList => dList.forEach(d => { kira[d] = (kira[d] || 0) + 1; }));

    let jumlahPadan = 0;
    const setDigitPadan = new Set();
    for (const [digit, bilPerlu] of Object.entries(perlu)) {
        const guna = Math.min(bilPerlu, kira[digit] || 0);
        jumlahPadan += guna;
        if (guna > 0) setDigitPadan.add(digit);
    }

    const setIndeksPadan = new Set();
    if (jumlahPadan === strNombor.length) {
        senaraiDigitSel.forEach((dList, idx) => { if (dList.some(d => setDigitPadan.has(d))) setIndeksPadan.add(idx); });
    }
    return { lulus: jumlahPadan === strNombor.length, penuh4D: strNombor.length === 4 && jumlahPadan === 4, setIndeksPadan };
}

function semakPadananDalamCarta(strNombor, senaraiDigitSel, rows, cols) {
    if (modSorotanBerdekatan) {
        const ketat = cariSelBersambungDalamCarta(strNombor, senaraiDigitSel, rows, cols, { maxDr: 1, maxDc: 1, maxSpanR: null });
        if (ketat.lulus) return ketat;
        return cariSelBersambungDalamCarta(strNombor, senaraiDigitSel, rows, cols, { maxDr: 1, maxDc: 2, maxSpanR: 1 });
    }
    return semakPadananBebasDalamCarta(strNombor, senaraiDigitSel);
}

function tentukanLambangCarta(imbas) {
    if (!imbas || imbas.bilCarta === 0) return { simbol: "✕", label: "Tiada dalam carta", tier: 0, bg: "#f1f5f9", border: "#cbd5e1" };
    if (imbas.adaMdb && imbas.bilCarta >= 2) return { simbol: "🎯", label: `MDB${imbas.adaMdbAsal ? "✓" : "*"} + ${imbas.bilCarta - 1} carta lain`, tier: 4, bg: "#dcfce7", border: "#16a34a" };
    if (imbas.bilCarta >= 3) return { simbol: "🔥", label: `${imbas.bilCarta} carta`, tier: 3, bg: "#ffedd5", border: "#ea580c" };
    if (imbas.bilCarta === 2) return { simbol: "💥", label: "2 carta", tier: 2, bg: "#fef9c3", border: "#ca8a04" };
    return { simbol: "🌟", label: "1 carta", tier: 1, bg: "#e0f2fe", border: "#0284c7" };
}

function imbasNomborDalamSemuaCarta(norm3) {
    let adaMdbAsal = false, adaMdbShadow = false, jumlahCartaAktif = 0;
    const cartaPadan = [];

    SENARAI_CARTA_IMBAS.forEach(c => {
        const el = document.getElementById(c.id);
        if (!el) return;
        const kad = el.closest(".matrix-card");
        if (kad && kad.classList.contains("hidden")) return;
        const selList = Array.from(el.querySelectorAll(".cell"));
        if (selList.length === 0) return;
        jumlahCartaAktif++;

        const cols = parseInt(el.dataset.cols, 10) || (selList.length === 16 || selList.length === 12 ? 4 : 3);
        const rows = Math.ceil(selList.length / cols);

        let paksiAsal = "", paksiBayang = "", idxPaksi = -1;
        const digitAsal = selList.map((cell, idx) => {
            if (c.isMdb && cell.dataset.isPaksiMdb === "1") {
                paksiAsal = cell.dataset.paksiAsal; paksiBayang = cell.dataset.paksiBayang; idxPaksi = idx;
                return [paksiAsal];
            }
            return [cell.dataset.digit];
        });

        const lulusAsal = semakPadananDalamCarta(norm3, digitAsal, rows, cols).lulus;
        if (c.isMdb) {
            if (lulusAsal) { adaMdbAsal = true; cartaPadan.push("MDB"); }
            else if (idxPaksi !== -1 && paksiBayang && norm3.includes(paksiBayang) && !norm3.includes(paksiAsal)) {
                const digitShadow = digitAsal.map((arr, idx) => (idx === idxPaksi ? [paksiBayang] : arr));
                if (semakPadananDalamCarta(norm3, digitShadow, rows, cols).lulus) { adaMdbShadow = true; cartaPadan.push("MDB*"); }
            }
        } else if (lulusAsal) {
            cartaPadan.push(c.nama);
        }
    });

    const hasil = { adaMdbAsal, adaMdbShadow, adaMdb: adaMdbAsal || adaMdbShadow, cartaPadan, bilCarta: cartaPadan.length, jumlahCartaAktif };
    hasil.badge = tentukanLambangCarta(hasil);
    return hasil;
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
            selPaksiMdb.dataset.digit = paksiAsalStr; selPaksiMdb.textContent = paksiAsalStr; selPaksiMdb.style.border = "";
        } else if (adaUjiBayang && !adaUjiAsal) {
            selPaksiMdb.dataset.digit = paksiBayangStr;
            selPaksiMdb.innerHTML = `${paksiBayangStr}<span style="font-size:0.62rem;vertical-align:super;">*</span>`;
            selPaksiMdb.style.border = "2px dashed #111827";
        } else {
            modPaksiDual = true;
            selPaksiMdb.dataset.digit = paksiAsalStr; selPaksiMdb.textContent = `${paksiAsalStr}/${paksiBayangStr}`;
            selPaksiMdb.style.border = "2px dashed #111827";
        }
    }

    const semuaKad = document.querySelectorAll("#outputArea .matrix-card");
    const rekodStat = new Map();
    nyalaanAktif.forEach((_, strNum) => rekodStat.set(strNum, { penuh4D: 0, penuh3D: 0 }));

    semuaKad.forEach(kad => {
        const selKad = Array.from(kad.querySelectorAll(".cell"));
        if (selKad.length === 0) return;
        const gridBox = selKad[0].parentElement;
        const cols = parseInt(gridBox?.dataset?.cols, 10) || (selKad.length === 16 || selKad.length === 12 ? 4 : 3);
        const rows = Math.ceil(selKad.length / cols);
        const kadTerpapar = !kad.classList.contains("hidden");

        const senaraiDigitSel = selKad.map(cell =>
            (cell.dataset.isPaksiMdb === "1" && modPaksiDual) ? [cell.dataset.digit, paksiBayangStr] : [cell.dataset.digit]
        );

        const nyalaanLayak = [];
        nyalaanAktif.forEach((warna, strNum) => {
            const hasil = semakPadananDalamCarta(strNum, senaraiDigitSel, rows, cols);
            if (hasil.lulus) {
                nyalaanLayak.push({ strNum, warna, setIndeksPadan: hasil.setIndeksPadan });
                if (kadTerpapar) {
                    const st = rekodStat.get(strNum);
                    if (hasil.penuh4D) st.penuh4D++;
                    else st.penuh3D++;
                }
            }
        });

        selKad.forEach((cell, idx) => {
            const warnaPadan = [];
            nyalaanLayak.forEach(({ warna, setIndeksPadan }) => { if (setIndeksPadan.has(idx)) warnaPadan.push(warna); });
            cell.classList.remove("hl");
            cell.style.background = "";
            if (warnaPadan.length === 1) {
                cell.classList.add("hl");
                cell.style.background = warnaPadan[0];
            } else if (warnaPadan.length > 1) {
                cell.classList.add("hl");
                const langkah = 100 / warnaPadan.length;
                cell.style.background = `repeating-linear-gradient(135deg, ${warnaPadan.map((w, i) => `${w} ${i * langkah}%, ${w} ${(i + 1) * langkah}%`).join(", ")})`;
            }
        });
    });

    document.querySelectorAll("[data-chip3d]").forEach(chip => chip.classList.toggle("active", nyalaanAktif.has(chip.dataset.chip3d)));
    document.querySelectorAll("[data-chip4d]").forEach(chip => {
        const num4 = chip.dataset.chip4d, aktif = nyalaanAktif.has(num4);
        chip.classList.toggle("active", aktif);
        chip.style.background = aktif ? nyalaanAktif.get(num4) : "";
    });

    const statusEl = document.getElementById("statusNyalaan");
    const modTeks = modSorotanBerdekatan ? "2-Lapis (Ketat + Jalur 2-Baris)" : "Bebas (Semua Petak)";
    const butangMod = `<button type="button" id="btnTogolModSorotan" style="margin-left:8px;padding:2px 8px;font-size:0.75rem;font-weight:700;border:1px solid #0f766e;border-radius:999px;background:${modSorotanBerdekatan ? "#ccfbf1" : "#f1f5f9"};color:#0f172a;cursor:pointer;">Mod: ${modTeks}</button>`;

    if (nyalaanAktif.size === 0) {
        statusEl.innerHTML = `Sedang menyala: Tiada — hanya petak berdekatan/jalur 2-baris menyala. ${butangMod}`;
    } else {
        const jenisLbl = modSorotanBerdekatan ? "berdekatan" : "penuh";
        const ringkasan = Array.from(nyalaanAktif.keys()).map(strNum => {
            const st = rekodStat.get(strNum);
            return strNum.length === 4
                ? (st.penuh4D > 0 ? `${strNum} (4D ${jenisLbl}: ${st.penuh4D} carta)` : `${strNum} (tiada 4D ${jenisLbl})`)
                : (st.penuh3D > 0 ? `${strNum} (3D ${jenisLbl}: ${st.penuh3D} carta)` : `${strNum} (tiada 3D ${jenisLbl})`);
        }).join("  •  ");
        statusEl.innerHTML = `Sedang menyala: ${ringkasan} ${butangMod}`;
    }

    const btnMod = document.getElementById("btnTogolModSorotan");
    if (btnMod) {
        btnMod.addEventListener("click", () => {
            modSorotanBerdekatan = !modSorotanBerdekatan;
            kemasKiniLambangSemuaCip3D();
            kemasKiniSorotanCarta();
            if (senaraiCalon3DManual.length > 0) renderPanel3DManual();
        });
    }
}

function togolWarnaNombor(strNum, warna) {
    if (nyalaanAktif.has(strNum)) nyalaanAktif.delete(strNum);
    else nyalaanAktif.set(strNum, warna);
    kemasKiniSorotanCarta();
}

function kemasKiniLambangSemuaCip3D() {
    document.querySelectorAll("[data-chip3d]").forEach(span => {
        const norm3 = span.dataset.chip3d;
        const imbas = imbasNomborDalamSemuaCarta(norm3), badge = imbas.badge;
        const teksNom = span.dataset.teksNom || norm3;
        const ikonDraw7 = span.dataset.draw7 === "1" ? " ⚡" : "";
        span.textContent = `${badge.simbol} ${teksNom}${ikonDraw7} · ${imbas.bilCarta}/${imbas.jumlahCartaAktif}`;
        span.title = `${badge.simbol} ${badge.label} [${imbas.cartaPadan.join(", ") || "Tiada"}] | ${span.dataset.notaAsas || ""}`;
    });
}

function binaCip3D(containerId, senarai, offsetWarna = 0) {
    const el = document.getElementById(containerId);
    el.innerHTML = "";
    senarai.forEach((item, idx) => {
        const warna = PALET_WARNA[(idx + offsetWarna) % PALET_WARNA.length];
        const imbas = imbasNomborDalamSemuaCarta(item.nombor), badge = imbas.badge;
        const span = document.createElement("span");
        span.className = "chip";
        span.dataset.chip3d = item.nombor;
        span.style.background = warna;

        let notaHover = `Skor: ${item.skor} | ${item.isZon2 ? "Zon 2: Silang MDB×C±7" : "Zon 1: Paksi/MDB"}`;
        if (item.shadowPaksi) notaHover += ` | Shadow Paksi MDB: ${item.shadowPaksi}`;
        if (item.padanDrawTindihan) notaHover += " | Draw -7 ⚡";
        if (item.dalamMDB) notaHover += " | Bersambung MDB";
        if (item.dalam4x4) notaHover += " | 4×4 Matrix";
        if (item.jenisBayangCermin) notaHover += ` | Bayangan (${item.jenisBayangCermin})`;
        if (item.dalamNota) notaHover += " | Carta ±7";

        const teksNom = item.shadowPaksi ? `${item.nombor} (${item.shadowPaksi})` : item.nombor;
        span.dataset.teksNom = teksNom;
        span.dataset.draw7 = item.padanDrawTindihan ? "1" : "0";
        span.dataset.notaAsas = notaHover;
        span.textContent = `${badge.simbol} ${teksNom}${item.padanDrawTindihan ? " ⚡" : ""} · ${imbas.bilCarta}/${imbas.jumlahCartaAktif}`;
        span.title = `${badge.simbol} ${badge.label} [${imbas.cartaPadan.join(", ") || "Tiada"}] | ${notaHover}`;
        span.addEventListener("click", () => togolWarnaNombor(item.nombor, warna));
        el.appendChild(span);
    });
}

// =============================================================================
// PANEL KOTAK 2D MANUAL -> 3D TAMBAHAN (🎯🔥💥🌟 · AUTO BUANG · KONSENSUS 2D)
// =============================================================================
function tambahPairKeKotakManual(pairStr) {
    const inputEl = document.getElementById("kotak2DManual");
    if (!inputEl || !pairStr) return;
    const sedia = inputEl.value.split(/[^0-9]+/).filter(s => s.length === 2 && s[0] !== s[1]).map(s => s.split('').sort().join(''));
    const baru = pairStr.split('').sort().join('');
    if (baru.length !== 2 || baru[0] === baru[1]) return;
    if (!sedia.includes(baru)) sedia.push(baru);
    inputEl.value = sedia.join(", ");
    if (sedia.length >= 2) jana3DDariKotak2D();
}

function binaAuto2DSeimbang(maxPairs = 8, maxPerDigit = 2) {
    if (!keputusanSemasa) return [];
    const d7Tindihan = keputusanSemasa.drawMinus7 ? keputusanSemasa.drawMinus7.pairTindihan : [];
    const d7Teras = keputusanSemasa.drawMinus7 ? keputusanSemasa.drawMinus7.pairTeras : [];
    const kons2D = keputusanSemasa.konsensus2D ? keputusanSemasa.konsensus2D.konsensus : [];
    const setEkor = new Set(keputusanSemasa.konsensus2D ? keputusanSemasa.konsensus2D.ekorSemalam : []);
    const setKeutamaan = new Set([...d7Tindihan, ...kons2D]);
    const top2D = keputusanSemasa.hasil2D.map(x => x.nombor);

    const sumber = [], sudah = new Set();
    const masuk = (list, elakEkor = false) => {
        list.forEach(p => {
            if (!p || p.length !== 2 || p[0] === p[1]) return;
            const norm = p.split('').sort().join('');
            if (elakEkor && setEkor.has(norm) && !setKeutamaan.has(norm)) return;
            if (!sudah.has(norm)) { sudah.add(norm); sumber.push(norm); }
        });
    };

    masuk(d7Tindihan, false);
    masuk(kons2D, false);
    const maxLen = Math.max(top2D.length, d7Teras.length);
    for (let i = 0; i < maxLen; i++) {
        if (i < d7Teras.length) masuk([d7Teras[i]], true);
        if (i < top2D.length) masuk([top2D[i]], true);
    }
    masuk([...d7Teras, ...top2D], false);

    const terpilih = [], kira = Array(10).fill(0);
    for (const p of sumber) {
        if (terpilih.length >= maxPairs) break;
        const a = Number(p[0]), b = Number(p[1]);
        if (kira[a] < maxPerDigit && kira[b] < maxPerDigit) { terpilih.push(p); kira[a]++; kira[b]++; }
    }
    return terpilih;
}

function tapis3DManualSeimbang(senarai, hadBil = 10, maksPerDigit = 3) {
    const hasil = [], kira = Array(10).fill(0), baki = [...senarai];
    while (hasil.length < hadBil && baki.length > 0) {
        const idxLayak = baki.findIndex(it => it.nombor.split('').every(ch => kira[Number(ch)] < maksPerDigit));
        const item = baki.splice(idxLayak !== -1 ? idxLayak : 0, 1)[0];
        hasil.push(item);
        item.nombor.split('').forEach(ch => { kira[Number(ch)]++; });
    }
    return hasil;
}

function kiraCantumanDraw7F4D() {
    return (keputusanSemasa && keputusanSemasa.drawMinus7) ? (keputusanSemasa.drawMinus7.cantumanF4D || []) : [];
}

function autoBuang3DManual() {
    if (senaraiCalon3DManual.length === 0) {
        alert("Tiada senarai 3D manual untuk ditapis. Klik Isi Auto Seimbang atau Rumus 3D dahulu.");
        return;
    }
    const modEl = document.getElementById("modAutoBuang");
    const mod = modEl ? modEl.value : "1";
    let bilDibuang = 0;

    senaraiCalon3DManual.forEach(item => {
        if (setDigugurManual.has(item.nombor)) return;
        const im = imbasNomborDalamSemuaCarta(item.nombor);
        let patutBuang = false;
        if (mod === "0") patutBuang = im.bilCarta === 0;
        else if (mod === "1") patutBuang = im.bilCarta <= 1;
        else if (mod === "2") patutBuang = im.bilCarta <= 2;
        else if (mod === "nomdb") patutBuang = !(im.adaMdb && im.bilCarta >= 2);
        if (patutBuang) {
            setDigugurManual.add(item.nombor);
            setDitandaManual.delete(item.nombor);
            nyalaanAktif.delete(item.nombor);
            bilDibuang++;
        }
    });

    const baki = senaraiCalon3DManual.filter(x => !setDigugurManual.has(x.nombor)).length;
    const labelMod = mod === "0" ? "0 carta" : (mod === "1" ? "≤1 carta (0 & 🌟)" : (mod === "2" ? "≤2 carta" : "tiada 🎯"));
    statusAutoBuangManual = bilDibuang > 0
        ? `✓ Auto Buang (${labelMod}): ${bilDibuang} set digugurkan · baki ${baki} set aktif (tekan Pulih Gugur untuk batal).`
        : `Auto Buang (${labelMod}): Tiada set lemah ditemui untuk dibuang (baki ${baki} set aktif).`;
    kemasKiniSorotanCarta();
    renderPanel3DManual();
}

function jana3DDariKotak2D() {
    const inputEl = document.getElementById("kotak2DManual");
    if (!inputEl) return;
    const pairUnik = [...new Set(
        inputEl.value.split(/[^0-9]+/).filter(s => s.length === 2 && s[0] !== s[1]).map(s => s.split('').sort().join(''))
    )];
    if (pairUnik.length < 2) { alert("Sila masukkan sekurang-kurangnya 2 pasangan 2D (contoh: 46, 35, 36, 56)."); return; }

    const setPair = new Set(pairUnik);
    const digitUnik = [...new Set(pairUnik.flatMap(p => p.split('')))].sort();
    const setD7 = new Set(keputusanSemasa?.drawMinus7?.pairTindihan || []);
    const setD7Teras = new Set(keputusanSemasa?.drawMinus7?.pairTeras || []);
    const setKons = new Set(keputusanSemasa?.konsensus2D?.konsensus || []);
    const paksiStr = keputusanSemasa ? String(keputusanSemasa.matriksTarikh.pusat) : "";
    const eBayangStr = keputusanSemasa?.matriksTarikh?.pelengkapPlus5?.length ? String(keputusanSemasa.matriksTarikh.pelengkapPlus5[0]) : "";

    const calon = [];
    for (let i = 0; i < digitUnik.length; i++) {
        for (let j = i + 1; j < digitUnik.length; j++) {
            for (let k = j + 1; k < digitUnik.length; k++) {
                const a = digitUnik[i], b = digitUnik[j], c = digitUnik[k];
                const p1 = a + b, p2 = a + c, p3 = b + c;
                const bilPair = (setPair.has(p1) ? 1 : 0) + (setPair.has(p2) ? 1 : 0) + (setPair.has(p3) ? 1 : 0);
                if (bilPair < 2) continue;

                const norm3 = a + b + c;
                const padanD7 = [p1, p2, p3].some(p => setD7.has(p));
                const padanD7Teras = [p1, p2, p3].some(p => setD7Teras.has(p));
                const padanKons = [p1, p2, p3].some(p => setKons.has(p));
                const imbas = imbasNomborDalamSemuaCarta(norm3);
                const skor = (bilPair === 3 ? 30 : 15) +
                    (imbas.adaMdbAsal ? 12 : (imbas.adaMdbShadow ? 9 : 0)) +
                    (imbas.bilCarta * 4) + (padanD7 ? 8 : 0) + (padanD7Teras ? 3 : 0) + (padanKons ? 4 : 0);

                calon.push({
                    nombor: norm3, shadowPaksi: enjin.janaShadowPaksi(norm3, paksiStr, eBayangStr),
                    bilPair, padanD7, padanD7Teras, padanKons, imbas, skor
                });
            }
        }
    }

    calon.sort((a, b) => (b.imbas.badge.tier - a.imbas.badge.tier) || (b.skor - a.skor));
    senaraiCalon3DManual = calon.slice(0, 30);
    setDitandaManual.clear();
    setDigugurManual.clear();
    statusAutoBuangManual = "";
    renderPanel3DManual();
}

function renderCantumanF4DManual() {
    const bekas = document.getElementById("barCantumanF4D");
    if (!bekas) return;
    const senarai = kiraCantumanDraw7F4D();
    if (senarai.length === 0) { bekas.innerHTML = ""; return; }

    bekas.innerHTML = `<span style="font-size:0.8rem;font-weight:700;color:#475569;margin-right:6px;">Cantuman F4D (⚡×Teras):</span>`;
    senarai.forEach((norm4, idx) => {
        const warna = PALET_WARNA[(idx + 2) % PALET_WARNA.length], aktif = nyalaanAktif.has(norm4);
        const btn = document.createElement("span");
        btn.dataset.chip4d = norm4;
        btn.style.cssText =
            `display:inline-flex;align-items:center;margin:2px 4px 2px 0;padding:3px 9px;border-radius:999px;font-size:0.82rem;font-weight:700;cursor:pointer;user-select:none;` +
            (aktif ? `background:${warna};color:#fff;border:2px solid #111827;` : `background:#fef3c7;color:#92400e;border:1px solid #f59e0b;`);
        btn.textContent = `${norm4} ⚡`;
        btn.title = "Klik untuk nyalakan petak berdekatan 4D ini dalam semua carta";
        btn.addEventListener("click", () => { togolWarnaNombor(norm4, warna); renderCantumanF4DManual(); });
        bekas.appendChild(btn);
    });
}

function renderPanel3DManual() {
    const bekasCip = document.getElementById("senaraiCip3DManual");
    const laporanEl = document.getElementById("laporan3DManual");
    const btnFokus = document.getElementById("btnTogolFokus3D");
    if (!bekasCip || !laporanEl) return;

    renderCantumanF4DManual();
    if (btnFokus) btnFokus.textContent = modFokusTop10Manual ? "Fokus: Top 10 Seimbang" : "Fokus: Papar Semua";

    bekasCip.innerHTML = "";
    const semuaAktif = senaraiCalon3DManual
        .filter(x => !setDigugurManual.has(x.nombor))
        .map(x => { x.imbas = imbasNomborDalamSemuaCarta(x.nombor); return x; })
        .sort((a, b) => (b.imbas.badge.tier - a.imbas.badge.tier) || (b.skor - a.skor));
    const aktifList = modFokusTop10Manual ? tapis3DManualSeimbang(semuaAktif, 10, 3) : semuaAktif;

    if (aktifList.length === 0) {
        bekasCip.innerHTML = statusAutoBuangManual
            ? `<div style="font-size:0.84rem;color:#b45309;font-weight:600;">${statusAutoBuangManual}</div>`
            : `<span style="font-size:0.84rem;color:#64748b;">Klik <strong>Isi Auto Seimbang</strong> (atau klik pair di Draw -7 / Konsensus 2D) lalu tekan <strong>Rumus 3D</strong>.</span>`;
        laporanEl.innerHTML = "";
        return;
    }

    aktifList.forEach((item, idx) => {
        const badge = item.imbas.badge, ditanda = setDitandaManual.has(item.nombor);
        const warna = PALET_WARNA[idx % PALET_WARNA.length];

        const bungkus = document.createElement("span");
        bungkus.style.cssText =
            `display:inline-flex;align-items:center;gap:4px;margin:3px;padding:4px 8px;border-radius:999px;font-size:0.84rem;font-weight:600;cursor:pointer;user-select:none;` +
            (ditanda ? `background:${warna};color:#fff;border:2px solid #111827;` : `background:${badge.bg};color:#0f172a;border:1px solid ${badge.border};`);

        const labelUtama = document.createElement("span");
        const ikonJenis = item.bilPair === 3 ? "△" : "⟁";
        const tagMdb = item.imbas.adaMdbAsal ? "MDB✓" : (item.imbas.adaMdbShadow ? "MDB*" : `${item.imbas.bilCarta}C`);
        const teksNom = item.shadowPaksi ? `${item.nombor}(${item.shadowPaksi})` : item.nombor;
        labelUtama.textContent = `${badge.simbol} ${teksNom} ${ikonJenis}${item.padanD7 ? "⚡" : ""} · ${tagMdb} (${item.imbas.bilCarta}/${item.imbas.jumlahCartaAktif})`;
        labelUtama.title = `${badge.simbol} ${badge.label} | Carta padan: ${item.imbas.cartaPadan.join(", ") || "Tiada"}`;

        labelUtama.addEventListener("click", () => {
            if (setDitandaManual.has(item.nombor)) { setDitandaManual.delete(item.nombor); nyalaanAktif.delete(item.nombor); }
            else { setDitandaManual.add(item.nombor); nyalaanAktif.set(item.nombor, warna); }
            kemasKiniSorotanCarta();
            renderPanel3DManual();
        });

        const btnBuang = document.createElement("button");
        btnBuang.type = "button";
        btnBuang.textContent = "✕";
        btnBuang.title = "Gugurkan / buang 3D ini";
        btnBuang.style.cssText = "margin-left:3px;border:none;background:rgba(0,0,0,0.16);color:inherit;border-radius:50%;width:18px;height:18px;line-height:16px;font-size:0.72rem;cursor:pointer;padding:0;";
        btnBuang.addEventListener("click", (e) => {
            e.stopPropagation();
            setDigugurManual.add(item.nombor);
            setDitandaManual.delete(item.nombor);
            nyalaanAktif.delete(item.nombor);
            kemasKiniSorotanCarta();
            renderPanel3DManual();
        });

        bungkus.appendChild(labelUtama);
        bungkus.appendChild(btnBuang);
        bekasCip.appendChild(bungkus);
    });

    const notaAutoBuang = statusAutoBuangManual
        ? `<div style="margin-bottom:5px;padding:4px 8px;background:#fef3c7;color:#92400e;border-radius:5px;font-weight:600;font-size:0.81rem;">${statusAutoBuangManual}</div>`
        : "";
    const senaraiDitanda = aktifList.filter(x => setDitandaManual.has(x.nombor));
    if (senaraiDitanda.length === 0) {
        const notaJumlah = modFokusTop10Manual && semuaAktif.length > aktifList.length ? ` (papar Top ${aktifList.length}/${semuaAktif.length} anti-ulang digit)` : "";
        laporanEl.innerHTML = `${notaAutoBuang}<div style="font-size:0.83rem;color:#475569;">Klik mana-mana cip 3D di atas untuk <strong>tanda &amp; nyalakan petak berdekatan</strong> dalam semua carta${notaJumlah}.</div>`;
    } else {
        const baris = senaraiDitanda.map(item => {
            const im = item.imbas;
            const statusMdb = im.adaMdbAsal ? `<strong style="color:#15803d;">MDB Asal ✓</strong>`
                : (im.adaMdbShadow ? `<strong style="color:#b45309;">MDB Tukar Paksi* ✓</strong>` : `<strong style="color:#dc2626;">Tiada dalam MDB</strong>`);
            return `<div style="padding:3px 0;border-bottom:1px dashed #e2e8f0;"><strong>${im.badge.simbol} ${item.nombor}</strong>${item.shadowPaksi ? ` (${item.shadowPaksi})` : ""} &rarr; ${statusMdb} &nbsp;|&nbsp; Carta (${im.bilCarta}/${im.jumlahCartaAktif}): <strong>${im.cartaPadan.join(", ") || "Tiada carta berdekatan 3/3"}</strong></div>`;
        }).join("");
        laporanEl.innerHTML = `${notaAutoBuang}<div style="font-weight:700;margin-bottom:4px;color:#0f172a;">Semakan 3D Ditanda (${senaraiDitanda.length} dipilih):</div>${baris}`;
    }
}

function binaPanel2DKe3D() {
    if (document.getElementById("panel2DKe3DManual")) return;
    const anchor = document.getElementById("statusNyalaan") || document.getElementById("outputArea");
    if (!anchor) return;

    const panel = document.createElement("div");
    panel.id = "panel2DKe3DManual";
    panel.style.cssText = "margin:14px 0;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;";
    panel.innerHTML = `
        <div style="font-weight:700;margin-bottom:6px;color:#0f172a;">
            Kotak 2D Manual &rarr; 3D Tambahan (🎯🔥💥🌟 · Auto Buang · Konsensus 2D · ⚡×Teras)
        </div>
        <textarea id="kotak2DManual" rows="2" placeholder="Tampal senarai 2D di sini atau klik pair Draw -7 / Konsensus 2D di atas (cth: 46, 35, 36, 56)..."
            style="width:100%;box-sizing:border-box;padding:8px;border:1px solid #94a3b8;border-radius:6px;font-family:monospace;font-size:0.9rem;"></textarea>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;align-items:center;">
            <button type="button" id="btnIsiAuto2D" style="padding:6px 10px;background:#0284c7;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Isi Auto Seimbang (8 Pair)</button>
            <button type="button" id="btnTambahTerasD7" style="padding:6px 10px;background:#d97706;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">+ Teras Draw -7</button>
            <button type="button" id="btnTambahKonsensus2D" style="padding:6px 10px;background:#0d9488;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">+ Konsensus 2D</button>
            <button type="button" id="btnRumus3DManual" style="padding:6px 12px;background:#16a34a;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Rumus 3D</button>
            <button type="button" id="btnTogolFokus3D" style="padding:6px 10px;background:#7c3aed;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Fokus: Top 10 Seimbang</button>
            <select id="modAutoBuang" title="Pilih syarat Auto Buang 3D manual" style="padding:5px 8px;border:1px solid #dc2626;border-radius:6px;font-size:0.82rem;font-weight:600;color:#991b1b;background:#fef2f2;">
                <option value="1" selected>Syarat: ≤1 Carta (0 &amp; 🌟)</option>
                <option value="0">Syarat: 0 Carta Sahaja</option>
                <option value="2">Syarat: ≤2 Carta (0, 🌟, 💥)</option>
                <option value="nomdb">Syarat: Kekal 🎯 Sahaja</option>
            </select>
            <button type="button" id="btnAutoBuang3D" style="padding:6px 10px;background:#be123c;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Auto Buang</button>
            <button type="button" id="btnNyalakanDitanda" style="padding:6px 10px;background:#dc2626;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Nyalakan Ditanda</button>
            <button type="button" id="btnSalinDitanda" style="padding:6px 10px;background:#334155;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Salin Ditanda</button>
            <button type="button" id="btnPulihGugur" style="padding:6px 10px;background:#e2e8f0;color:#0f172a;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Pulih Gugur</button>
        </div>
        <div style="font-size:0.78rem;color:#475569;margin-bottom:4px;">
            <strong>Petunjuk Lambang:</strong> 🎯 MDB + lain carta &nbsp;·&nbsp; 🔥 3+ carta (tanpa MDB) &nbsp;·&nbsp; 💥 2 carta &nbsp;·&nbsp; 🌟 1 carta &nbsp;·&nbsp; ✕ Tiada
        </div>
        <div id="barCantumanF4D" style="display:flex;flex-wrap:wrap;align-items:center;margin:4px 0 6px 0;"></div>
        <div id="senaraiCip3DManual" style="display:flex;flex-wrap:wrap;gap:2px;margin-top:4px;"></div>
        <div id="laporan3DManual" style="margin-top:8px;padding:8px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;font-size:0.84rem;"></div>
    `;

    if (anchor.id === "statusNyalaan") anchor.insertAdjacentElement("afterend", panel);
    else anchor.appendChild(panel);

    document.getElementById("btnIsiAuto2D").addEventListener("click", () => {
        if (!keputusanSemasa) { alert("Klik Jana terlebih dahulu."); return; }
        document.getElementById("kotak2DManual").value = binaAuto2DSeimbang(8, 2).join(", ");
        jana3DDariKotak2D();
    });

    document.getElementById("btnTambahTerasD7").addEventListener("click", () => {
        if (!keputusanSemasa?.drawMinus7) { alert("Klik Jana terlebih dahulu (pastikan Formula Draw -7 aktif)."); return; }
        const d7 = keputusanSemasa.drawMinus7;
        const sedia = document.getElementById("kotak2DManual").value.split(/[^0-9]+/).filter(s => s.length === 2 && s[0] !== s[1]).map(s => s.split('').sort().join(''));
        const gab = [...new Set([...sedia, ...[...d7.pairTindihan, ...d7.pairTeras].filter(p => p[0] !== p[1])])];
        document.getElementById("kotak2DManual").value = gab.join(", ");
        if (gab.length >= 2) jana3DDariKotak2D();
    });

    document.getElementById("btnTambahKonsensus2D").addEventListener("click", () => {
        if (!keputusanSemasa?.konsensus2D) { alert("Klik Jana terlebih dahulu."); return; }
        const k2d = keputusanSemasa.konsensus2D;
        const sumber = k2d.konsensus.length >= 2 ? k2d.konsensus : k2d.semuaCalon.slice(0, 6);
        const sedia = document.getElementById("kotak2DManual").value.split(/[^0-9]+/).filter(s => s.length === 2 && s[0] !== s[1]).map(s => s.split('').sort().join(''));
        const gab = [...new Set([...sedia, ...sumber.filter(p => p[0] !== p[1])])];
        document.getElementById("kotak2DManual").value = gab.join(", ");
        if (gab.length >= 2) jana3DDariKotak2D();
    });

    document.getElementById("btnRumus3DManual").addEventListener("click", jana3DDariKotak2D);
    document.getElementById("btnAutoBuang3D").addEventListener("click", autoBuang3DManual);
    document.getElementById("btnTogolFokus3D").addEventListener("click", () => { modFokusTop10Manual = !modFokusTop10Manual; renderPanel3DManual(); });

    document.getElementById("btnNyalakanDitanda").addEventListener("click", () => {
        if (setDitandaManual.size === 0) { alert("Sila klik/tanda sekurang-kurangnya satu 3D dahulu."); return; }
        nyalaanAktif.clear();
        Array.from(setDitandaManual).forEach((num, idx) => nyalaanAktif.set(num, PALET_WARNA[idx % PALET_WARNA.length]));
        kemasKiniSorotanCarta();
    });

    document.getElementById("btnSalinDitanda").addEventListener("click", (e) => {
        if (setDitandaManual.size === 0) { alert("Tiada 3D ditanda untuk disalin."); return; }
        navigator.clipboard.writeText(Array.from(setDitandaManual).join(", ")).then(() => {
            const asal = e.target.textContent;
            e.target.textContent = "Disalin!";
            setTimeout(() => { e.target.textContent = asal; }, 1300);
        });
    });

    document.getElementById("btnPulihGugur").addEventListener("click", () => {
        setDigugurManual.clear();
        statusAutoBuangManual = "";
        renderPanel3DManual();
    });
}

// =============================================================================
// AUTO-AUDIT & AUTO-BACKTEST SEMUA TARIKH (GD LOTTO)
// =============================================================================
function jalankanAutoAudit() {
    if (!keputusanSemasa) return;
    const entri = [
        { label: "1st Prize", val: document.getElementById("audit1st").value.replace(/\D/g, ""), warna: "#dc2626" },
        { label: "2nd Prize", val: document.getElementById("audit2nd").value.replace(/\D/g, ""), warna: "#2563eb" },
        { label: "3rd Prize", val: document.getElementById("audit3rd").value.replace(/\D/g, ""), warna: "#16a34a" }
    ].filter(x => x.val.length === 4);
    if (entri.length === 0) { alert("Masukkan sekurang-kurangnya satu nombor Podium 4 digit untuk disemak."); return; }

    const res = keputusanSemasa, box = document.getElementById("hasilAuditBox");
    box.innerHTML = "";
    nyalaanAktif.clear();
    setDitandaManual.clear();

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
    const setD7Cross = new Set(res.drawMinus7?.cantumanF4D || []);
    const setKons2D = new Set(res.konsensus2D?.konsensus || []);

    entri.forEach(({ label, val, warna }) => {
        nyalaanAktif.set(val, warna);
        const norm4 = val.split('').sort().join(''), lencana = [];

        const hit4D = res.hasil4D.find(x => x.nombor === norm4);
        if (hit4D) {
            const rank = res.hasil4D.indexOf(hit4D) + 1;
            lencana.push(`<span class="audit-badge ab-4d">${hit4D.tegak === val ? `4D TEGAK #${rank}!` : `4D iBox #${rank}`}</span>`);
        } else {
            const hit4DShadow = res.hasil4D.find(x => x.shadowPaksi === norm4);
            if (hit4DShadow) lencana.push(`<span class="audit-badge ab-4d">4D SHADOW #${res.hasil4D.indexOf(hit4DShadow) + 1} (${hit4DShadow.nombor})</span>`);
        }
        if (setD7Cross.has(norm4)) lencana.push(`<span class="audit-badge ab-4d" style="background:#d97706;">⚡×Teras</span>`);

        const hitTwin = res.hasil4DKembar.find(x => x.nombor === norm4);
        if (hitTwin) lencana.push(`<span class="audit-badge ab-twin">${hitTwin.tegak === val ? `KEMBAR TEGAK #${res.hasil4DKembar.indexOf(hitTwin) + 1}!` : `4D KEMBAR #${res.hasil4DKembar.indexOf(hitTwin) + 1}`}</span>`);

        const sub3 = ekstrakSub3(val);
        const hitHot = sub3.filter(s => setHot3D.has(s)), hitHotShadow = sub3.filter(s => !setHot3D.has(s) && setHot3DShadow.has(s));
        const hitSolid = sub3.filter(s => setSolid3D.has(s)), hitSolidShadow = sub3.filter(s => !setSolid3D.has(s) && setSolid3DShadow.has(s));
        if (hitHot.length) lencana.push(`<span class="audit-badge ab-3d">HOT 3D: ${hitHot.join(", ")}</span>`);
        if (hitHotShadow.length) lencana.push(`<span class="audit-badge ab-3d">HOT 3D (SHADOW): ${hitHotShadow.join(", ")}</span>`);
        if (hitSolid.length) lencana.push(`<span class="audit-badge ab-3d" style="background:#b45309;">SOLID 3D: ${hitSolid.join(", ")}</span>`);
        if (hitSolidShadow.length) lencana.push(`<span class="audit-badge ab-3d" style="background:#b45309;">SOLID 3D (SHADOW): ${hitSolidShadow.join(", ")}</span>`);

        const hit2D = [], hitKons = [];
        for (let i = 0; i < 4; i++) {
            for (let j = i + 1; j < 4; j++) {
                const p = [val[i], val[j]].sort().join('');
                if (set2D.has(p) && !hit2D.includes(p)) hit2D.push(p);
                if (setKons2D.has(p) && !hitKons.includes(p)) hitKons.push(p);
            }
        }
        if (hitKons.length) lencana.push(`<span class="audit-badge ab-2d" style="background:#0d9488;">KONS 2D: ${hitKons.join(", ")}</span>`);
        if (hit2D.length) lencana.push(`<span class="audit-badge ab-2d">2D: ${hit2D.join(", ")}</span>`);
        if (lencana.length === 0) lencana.push(`<span class="audit-badge ab-miss">Tiada dalam Top Senarai</span>`);

        const div = document.createElement("div");
        div.className = "audit-item";
        div.innerHTML = `<strong style="color:${warna};">${label}: ${val}</strong> (iBox ${norm4}) &rarr; ${lencana.join(" ")}`;
        box.appendChild(div);
    });

    box.classList.remove("hidden");
    kemasKiniSorotanCarta();
    renderPanel3DManual();
}

function jalankanAutoBacktestSemua() {
    const rec = dapatkanRekodGD();
    if (!rec.rekodTarikh) { alert("Tiada rekod tarikh GD Lotto untuk diuji."); return; }
    const semuaTarikh = Object.keys(rec.rekodTarikh).sort((a, b) => a.localeCompare(b));
    if (semuaTarikh.length < 2) { alert("Perlukan sekurang-kurangnya 2 hari rekod podium untuk Auto-Backtest."); return; }

    const box = document.getElementById("hasilAuditBox");
    box.innerHTML = `<div style="font-weight:700;margin-bottom:6px;">Laporan Auto-Backtest GD Lotto v4.3.5-GD (${semuaTarikh.length - 1} Cabutan Podium):</div>`;
    const stat = { hari: 0, hit4D: 0, hit3D: 0, hit2D: 0, hot3D: 0, solid3D: 0, shadow: 0, g9T1: 0, g9T2: 0, d7Cross: 0, kons2D: 0 };

    const ekstrakSub3 = (str4) => {
        const arr = str4.split(''), set = new Set();
        for (let i = 0; i < 4; i++) {
            const sub = arr.filter((_, idx) => idx !== i);
            if (new Set(sub).size === 3) set.add(sub.sort().join(''));
        }
        return Array.from(set);
    };
    const bolehBentukGrid = (numStr, grid) => {
        const kira = {}, perlu = {};
        grid.flat().map(String).forEach(ch => { kira[ch] = (kira[ch] || 0) + 1; });
        for (const ch of numStr) perlu[ch] = (perlu[ch] || 0) + 1;
        return Object.entries(perlu).every(([d, k]) => (kira[d] || 0) >= k);
    };

    for (let idx = 1; idx < semuaTarikh.length; idx++) {
        const tKey = semuaTarikh[idx], podiumHariIni = rec.rekodTarikh[tKey] || [];
        if (podiumHariIni.length === 0) continue;
        const sejarahSebelum = [];
        for (let j = idx - 1; j >= 0; j--) sejarahSebelum.push(...(rec.rekodTarikh[semuaTarikh[j]] || []));
        if (sejarahSebelum.length === 0) continue;

        const res = enjin.jana({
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
        let kena4D = [], kenaCross = [], kena3D = [], kena2D = [], kenaKons = [];
        const set2D = new Set(res.hasil2D.map(x => x.nombor));
        const setD7Cross = new Set(res.drawMinus7?.cantumanF4D || []);
        const setKons2D = new Set(res.konsensus2D?.konsensus || []);

        podiumHariIni.forEach(num => {
            const norm4 = num.split('').sort().join('');
            if (res.gridPlus9T1 && bolehBentukGrid(num, res.gridPlus9T1.grid)) stat.g9T1++;
            if (res.gridPlus9T2 && bolehBentukGrid(num, res.gridPlus9T2.grid)) stat.g9T2++;
            if (setD7Cross.has(norm4)) { stat.d7Cross++; kenaCross.push(num); }

            const f4 = res.hasil4D.find(x => x.nombor === norm4);
            const f4Sh = res.hasil4D.find(x => x.shadowPaksi === norm4);
            const fTwin = res.hasil4DKembar.find(x => x.nombor === norm4);
            if (f4) kena4D.push(num);
            else if (f4Sh) { kena4D.push(`${num}(Sh)`); stat.shadow++; }
            else if (fTwin) kena4D.push(`${num}(Twin)`);

            ekstrakSub3(num).forEach(s3 => {
                const h3 = res.hasil3DHot.find(x => x.norm === s3);
                const h3Sh = res.hasil3DHot.find(x => x.shadowPaksi === s3);
                const s3Hit = res.hasil3DNormal.find(x => x.norm === s3);
                const s3Sh = res.hasil3DNormal.find(x => x.shadowPaksi === s3);
                if (h3) { kena3D.push(`${s3}[Hot]`); stat.hot3D++; }
                else if (h3Sh) { kena3D.push(`${s3}[Hot-Sh]`); stat.hot3D++; stat.shadow++; }
                else if (s3Hit) { kena3D.push(`${s3}[Solid]`); stat.solid3D++; }
                else if (s3Sh) { kena3D.push(`${s3}[Solid-Sh]`); stat.solid3D++; stat.shadow++; }
            });

            let podKenaKons = false;
            for (let a = 0; a < 4; a++) {
                for (let b = a + 1; b < 4; b++) {
                    const p = [num[a], num[b]].sort().join('');
                    if (set2D.has(p)) kena2D.push(p);
                    if (setKons2D.has(p)) { kenaKons.push(p); podKenaKons = true; }
                }
            }
            if (podKenaKons) stat.kons2D++;
        });

        if (kena4D.length) stat.hit4D++;
        if (kena3D.length) stat.hit3D++;
        if (kena2D.length) stat.hit2D++;

        const row = document.createElement("div");
        row.className = "audit-item";
        row.style.fontSize = "0.85rem";
        const crossLuarTop = kenaCross.filter(n => !kena4D.includes(n));
        row.innerHTML =
            `<strong>${tKey}</strong> (${podiumHariIni.join(", ")}) &rarr; ` +
            (kena4D.length ? `<span class="audit-badge ab-4d">4D: ${[...new Set(kena4D)].join(", ")}</span> ` : "") +
            (crossLuarTop.length ? `<span class="audit-badge ab-4d" style="background:#d97706;">⚡×Teras: ${[...new Set(crossLuarTop)].join(", ")}</span> ` : "") +
            (kena3D.length ? `<span class="audit-badge ab-3d">3D: ${[...new Set(kena3D)].join(", ")}</span> ` : "") +
            (kenaKons.length ? `<span class="audit-badge ab-2d" style="background:#0d9488;">Kons: ${[...new Set(kenaKons)].join(", ")}</span> ` : "") +
            (kena2D.length ? `<span class="audit-badge ab-2d">2D: ${[...new Set(kena2D)].slice(0, 4).join(", ")}</span>` : `<span class="audit-badge ab-miss">Kosong</span>`);
        box.appendChild(row);
    }

    const ringkas = document.createElement("div");
    ringkas.style.cssText = "margin-top:8px;padding:8px;background:#fef3c7;border-radius:6px;font-size:0.85rem;";
    ringkas.innerHTML =
        `<strong>Rumusan GD Lotto v4.3.5-GD (${stat.hari} Cabutan Podium):</strong> ` +
        `4D Tembus: <strong>${stat.hit4D}/${stat.hari}</strong> | 3D Tembus: <strong>${stat.hit3D}/${stat.hari}</strong> | 2D Tembus: <strong>${stat.hit2D}/${stat.hari}</strong><br>` +
        `<strong>Pecahan 3D:</strong> Hot 3D: <strong>${stat.hot3D}</strong> · Solid 3D: <strong>${stat.solid3D}</strong> · Shadow Paksi (E*): <strong>${stat.shadow}</strong><br>` +
        `<strong>Log Modul (Podium):</strong> Grid +9 T-1: <strong>${stat.g9T1}</strong> · Grid +9 T-2: <strong>${stat.g9T2}</strong> · Cantuman ⚡×Teras: <strong>${stat.d7Cross}</strong> · Konsensus 2D: <strong>${stat.kons2D}</strong>`;
    box.appendChild(ringkas);
    box.classList.remove("hidden");
}

// =============================================================================
// PENJANAAN UTAMA & PENGENDALI PERISTIWA
// =============================================================================
function selarasStatusDropdownCermin() {
    document.getElementById("mirrorMode").disabled = !document.getElementById("enableCermin").checked;
}

function janaKeputusan() {
    const noIndukVal = document.getElementById("noInduk").value.trim();
    if (!/^\d{4}$/.test(noIndukVal)) { alert("Sila masukkan Nombor Induk 4 digit yang sah (contoh: 2870)."); return; }

    simpanBorangKeMemori();
    const res = enjin.jana({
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
    setDitandaManual.clear();
    document.getElementById("hasilAuditBox").classList.add("hidden");

    renderMatriks(res.m4x4, "grid4x4");
    document.getElementById("sub4x4").textContent =
        `2D Unik: ${res.info4x4.baris1.join("")}/${res.info4x4.baris2.join("")} · MDB: ${res.info4x4.baris3.join("")} · Hilang (•): ${res.info4x4.baris4.join("")}`;

    renderMatriks(res.m3x3Teras, "gridTeras");
    document.getElementById("subTeras").textContent = `${res.jawa.label} (${res.jawa.totalNeptu}) | ${res.bazi.nama} (${res.bazi.elemen})`;

    renderCartaGridPlus9();

    renderMatriks(res.matriksTarikh.grid, "gridTarikh");
    document.getElementById("subTarikh").textContent =
        `Paksi: ${res.matriksTarikh.pusat} (Auto-Tukar: ${res.paksi1D.pelengkapPlus5}) | Sambung: ${res.info4x4.baris3.join("")}`;

    const cardNotaUtama = document.getElementById("cardNotaUtama");
    const cardNotaBayangan = document.getElementById("cardNotaBayangan");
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
        `<br><strong style="color:${warnaMod};">${res.modHari.label}</strong> &nbsp;|&nbsp; <strong>Pola 1D Paksi ${p1.paksi}:</strong> Lo Shu <strong>${p1.loShu}</strong> · C9 <strong>${p1.cermin9}</strong> · M.Baru <strong>${p1.mistikBaru}</strong> · M.Lama <strong>${p1.mistikLama}</strong> · <span style="color:#15803d;">Pelengkap (+5): <strong>${p1.pelengkapPlus5}</strong></span>`;

    const infoCermin = document.getElementById("infoCermin");
    if (infoCermin) {
        const bahagianBayang = (res.enableCermin && res.indukBayangan)
            ? `<strong>Pembayang Aktif (${res.infoCermin.nama}):</strong> Induk ${res.noInduk} &rarr; <strong>${res.indukBayangan}</strong> &nbsp;|&nbsp; `
            : "";
        infoCermin.innerHTML = `${bahagianBayang}<strong>Carta Digit Unik GD (4 Draw Berturut):</strong> ${res.cartaDigitUnik.empatDrawBerturut.map(x => `${x.drawNo}:${x.teks}`).join(" · ")}`;
        infoCermin.classList.remove("hidden");
    }

    const infoDraw7 = document.getElementById("infoDraw7");
    if (res.drawMinus7 || (res.konsensus2D && res.konsensus2D.konsensus.length)) {
        const binaCipKlik = (list, gaya = "teras") => list.map(p => {
            const isT = gaya === "tindihan", isK = gaya === "konsensus";
            const border = isT ? "#d97706" : (isK ? "#0d9488" : "#94a3b8");
            const bg = isT ? "#fef3c7" : (isK ? "#ccfbf1" : "#f1f5f9");
            const col = isT ? "#92400e" : (isK ? "#115e59" : "#1e293b");
            const ikon = isT ? "⚡" : (isK ? "🔥" : "");
            return `<button type="button" data-d7pair="${p}" title="Klik untuk masukkan ${p} ke Kotak 2D Manual" style="margin:1px 3px;padding:1px 7px;border-radius:999px;font-size:0.8rem;font-weight:700;cursor:pointer;border:1px solid ${border};background:${bg};color:${col};">${p}${ikon}</button>`;
        }).join("");

        let htmlD7 = "";
        if (res.drawMinus7) {
            const d7 = res.drawMinus7;
            const dFmt = `${d7.barisDigit[0]}[<span style="opacity:0.55;">${d7.pengukurTengah}</span>]${d7.barisDigit[3]}`;
            htmlD7 +=
                `<strong>Formula Draw -7 GD (${d7.drawStr}):</strong> |d-7| = <strong>${dFmt}</strong> &nbsp;|&nbsp; Draw-7 = <strong>${d7.barisTolak}</strong> &nbsp;|&nbsp; <strong>Pair Luar (⚡):</strong> ${binaCipKlik(d7.pairTindihan, "tindihan")}` +
                `<br><span style="font-size:0.84rem;">2D Teras Bersih (tanpa pengukur ${d7.pengukurTengah}): ${d7.pairTeras.length ? binaCipKlik(d7.pairTeras, "teras") : "-"}</span>`;
        }
        if (res.konsensus2D && (res.konsensus2D.konsensus.length || res.konsensus2D.lompat1.length)) {
            const k2 = res.konsensus2D;
            const cipKons = k2.konsensus.length ? binaCipKlik(k2.konsensus, "konsensus") : `<span style="color:#64748b;">Tiada ≥2 undi</span>`;
            const ekorNota = k2.ekorSemalam.length ? ` &nbsp;|&nbsp; <span style="color:#64748b;">Elak Ekor Semalam: ${k2.ekorSemalam.join(", ")}</span>` : "";
            htmlD7 +=
                `<div style="margin-top:5px;padding-top:5px;border-top:1px dashed #cbd5e1;font-size:0.83rem;">` +
                `<strong>Konsensus 2D (4 Formula Hasil):</strong> ${cipKons}${ekorNota}` +
                `<br><span style="font-size:0.78rem;color:#475569;">Dominan: [${k2.top3Dominan.join(", ")}] · Silang-X: [${k2.silangX.join(", ")}] · Lompat-1: [${k2.lompat1.join(", ")}] · Beza P1-P2: [${k2.bezaP1P2.join(", ")}]</span>` +
                `</div>`;
        }
        infoDraw7.innerHTML = htmlD7;
        infoDraw7.querySelectorAll("[data-d7pair]").forEach(btn => btn.addEventListener("click", () => tambahPairKeKotakManual(btn.dataset.d7pair)));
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

    document.getElementById("infoHilang").innerHTML = `<strong>Digit Hilang Podium (Paksi Miss ${res.info4x4.paksiHilang}):</strong> ${labelHilang}`;
    document.getElementById("infoLock").innerHTML = `<strong>Nombor Kunci Podium (Lock Dominan):</strong> ${res.lockDominan}`;
    document.getElementById("infoPod2D").innerHTML = `<strong>POD 2D Terkuat:</strong> ${res.pod.duaD.join(", ")}`;
    document.getElementById("infoPod3D").innerHTML = `<strong>POD 3D Terkuat (Dwi-Zon + Draw -7):</strong> ${res.pod.tigaD.join(", ")}`;
    document.getElementById("infoPod4D").innerHTML = `<strong>POD 4D Sasaran (F4D):</strong> ${res.pod.empatD}`;
    document.getElementById("infoPodKembar").innerHTML = `<strong>Pelindung Kembar (Twin Top 4):</strong> ${res.pod.kembar.length ? res.pod.kembar.join(" , ") : "-"}`;

    document.getElementById("barKunciTarikh").innerHTML =
        `<strong>Kunci Tarikh Utama:</strong> ${res.kunciUtama.join(", ")} &nbsp;|&nbsp; <strong>Sekunder:</strong> ${res.kunciSekunder.join(", ")}` +
        ` &nbsp;|&nbsp; <strong>Simbol:</strong> (xxx) = Shadow Paksi MDB, ⚡ = Draw -7, ❖ = Kotak MDB, ↻ = Ulang Aktif MDB, ▣ = Carta 4&times;4, ◎ = Bayangan, ★ = Carta &plusmn;7, ⑨ = Grid +9 (-1) &nbsp;|&nbsp; <strong>Lambang 3D:</strong> 🎯 MDB+lain · 🔥 3+ carta · 💥 2 carta · 🌟 1 carta`;

    document.getElementById("notaHot3D").textContent = `*Hot 3D v4.3.5-GD (4 Set · Lambang 🎯🔥💥🌟 · Sorotan 2-Lapis · Kunci 1 Slot Draw -7 ⚡)`;

    binaCip3D("hlHotChips", res.hasil3DHot, 0);
    binaCip3D("hlSolidChips", res.hasil3DNormal, 6);
    binaCip3D("listHot3D", res.hasil3DHot, 0);
    binaCip3D("listSolid3D", res.hasil3DNormal, 6);

    const list2D = document.getElementById("list2D");
    list2D.innerHTML = "";
    res.hasil2D.forEach(item => {
        const s = document.createElement("span");
        s.className = item.isDrawTindihan ? "chip badge-2d draw-pair" : "chip badge-2d";
        let tip = `Skor: ${item.skor}`;
        if (item.isDrawTindihan) tip += " | Pair Luar Draw -7 ⚡";
        if (item.isKonsensus) tip += " | Konsensus 2D (≥2 formula) 🔥";
        if (item.isEkorSemalam) tip += " | Ekor Semalam";
        s.title = `${tip} | Klik untuk masukkan ke Kotak 2D Manual`;
        s.style.cursor = "pointer";
        s.textContent = `${item.nombor}${item.isDrawTindihan ? " ⚡" : ""}${item.isKonsensus ? " 🔥" : ""}`;
        s.addEventListener("click", () => tambahPairKeKotakManual(item.nombor));
        list2D.appendChild(s);
    });

    const list4D = document.getElementById("list4D");
    list4D.innerHTML = "";
    document.getElementById("nota4D").textContent = `*Full Set 4D v4.3.5-GD (5 Set: 2 Zon 1 + 2 Zon 2 + 1 Solid · Anti-Monopoli ≤3x/Digit · ⚡×Teras · Grid +9 ⑨) — Disusun Tegak`;

    res.hasil4D.forEach((item, idx) => {
        const warna4D = PALET_WARNA[idx % PALET_WARNA.length];
        const s = document.createElement("span");
        s.className = (item.padanDrawTindihan || item.padanCantumanDraw7) ? "chip badge-4d draw-4d" : "chip badge-4d";
        s.dataset.chip4d = item.nombor;

        let notaHover = `Skor: ${item.skor} | ${item.isZon2 ? "Zon 2: Silang MDB×C±7" : "Zon 1: Paksi/MDB"} | Jumlah: ${item.jumlahDigit}`;
        if (item.shadowPaksi) notaHover += ` | Shadow Paksi MDB: ${item.shadowPaksi}`;
        if (item.jenisPengikatD) notaHover += ` | Pengikat Ke-4: ${item.jenisPengikatD}`;
        if (item.tagAnjakan?.length) notaHover += ` | Anjakan/Bayang: ${item.tagAnjakan.join(", ")}`;
        if (item.catatanStruktur?.length) notaHover += ` | Nota Struktur: ${item.catatanStruktur.join(", ")}`;
        if (item.tegak) notaHover += ` | Cadangan Tegak: ${item.tegak}`;
        s.title = notaHover;

        let simbol = "";
        if (item.padanDrawTindihan || item.padanCantumanDraw7) simbol += "⚡";
        if (item.dariKotakTarikh) simbol += "❖";
        if (item.isUlangRekod) simbol += "↻";
        if (item.adaBayanganDalaman) simbol += "◎";
        if (item.dariKotak4x4) simbol += "▣";
        if (item.padanO9) simbol += "⑨";

        const teksUtama = item.shadowPaksi ? `${item.nombor} (${item.shadowPaksi})` : item.nombor;
        s.innerHTML = item.tegak
            ? `<span>${teksUtama}${simbol ? " " + simbol : ""}</span><span class="tegak-tag">➔ ${item.tegak}</span>`
            : `${teksUtama}${simbol ? " " + simbol : ""}`;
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

        let notaHover = `Skor: ${item.skor} | Sumber: ${item.sumberKembar || "Teras 3D"} | Teras: ${item.terasAsal} | Kembar: ${item.digitKembar}${item.digitKembar}`;
        if (item.sebabKembar?.length) notaHover += ` (${item.sebabKembar.join(", ")})`;
        if (item.tegak) notaHover += ` | Cadangan Tegak: ${item.tegak}`;
        s.title = notaHover;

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
    renderCantumanF4DManual();
    if (senaraiCalon3DManual.length > 0) renderPanel3DManual();
}

function kemasKiniLangsungJikaAktif() {
    const outputEl = document.getElementById("outputArea");
    const noIndukVal = document.getElementById("noInduk").value.trim();
    if (!outputEl.classList.contains("hidden") && /^\d{4}$/.test(noIndukVal)) janaKeputusan();
}

function salinSenarai(jenis, btnEl) {
    if (!keputusanSemasa) return;
    const fmt = (x) => (x.shadowPaksi ? `${x.nombor} (${x.shadowPaksi})` : x.nombor);
    let teks = "";
    if (jenis === "hot3d") teks = keputusanSemasa.hasil3DHot.map(fmt).join(", ");
    else if (jenis === "2d") teks = keputusanSemasa.hasil2D.map(x => x.nombor).join(", ");
    else if (jenis === "solid3d") teks = keputusanSemasa.hasil3DNormal.map(fmt).join(", ");
    else if (jenis === "4d") teks = keputusanSemasa.hasil4D.map(x => `${fmt(x)}${x.tegak ? ` [${x.tegak}]` : ""}`).join(", ");
    else if (jenis === "kembar4d") teks = keputusanSemasa.hasil4DKembar.map(x => (x.tegak ? `${x.nombor} (${x.tegak})` : x.nombor)).join(", ");
    if (!teks) return;
    navigator.clipboard.writeText(teks).then(() => {
        const asal = btnEl.textContent;
        btnEl.textContent = "Disalin!";
        setTimeout(() => { btnEl.textContent = asal; }, 1400);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    kunciAntaraMukaGD();
    tetapkanTarikhHariIni(document.getElementById("drawDate"));
    document.getElementById("mirrorMode").value = simpanan.mirrorMode || "INDEX_PLUS5";
    document.getElementById("enableCermin").checked = simpanan.enableCermin !== false;
    document.getElementById("enableCartaPlusMinus7").checked = simpanan.enableCartaPlusMinus7 !== false;
    document.getElementById("enableDrawMinus7").checked = simpanan.enableDrawMinus7 !== false;
    document.getElementById("enableHeatTegak").checked = simpanan.enableHeatTegak !== false;

    selarasStatusDropdownCermin();
    muatGDKeBorang();
    binaPanel2DKe3D();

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
        setDitandaManual.clear();
        kemasKiniSorotanCarta();
        renderPanel3DManual();
    });

    document.getElementById("btnReset").addEventListener("click", () => {
        nyalaanAktif.clear();
        setDitandaManual.clear();
        setDigugurManual.clear();
        senaraiCalon3DManual = [];
        statusAutoBuangManual = "";
        keputusanSemasa = null;
        document.getElementById("uji3DInput").value = "";
        const k2d = document.getElementById("kotak2DManual");
        if (k2d) k2d.value = "";
        renderPanel3DManual();
        document.getElementById("hasilAuditBox").classList.add("hidden");
        document.getElementById("outputArea").classList.add("hidden");
    });

    document.getElementById("btnPadamSimpanan").addEventListener("click", () => {
        if (!confirm("Padam semua rekod sejarah tersimpan dan pulihkan tetapan lalai GD Lotto?")) return;
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        simpanan = salinObj(DATA_LALAI);
        tetapkanTarikhHariIni(document.getElementById("drawDate"));
        document.getElementById("mirrorMode").value = "INDEX_PLUS5";
        document.getElementById("enableCermin").checked = true;
        document.getElementById("enableCartaPlusMinus7").checked = true;
        document.getElementById("enableDrawMinus7").checked = true;
        document.getElementById("enableHeatTegak").checked = true;
        selarasStatusDropdownCermin();
        muatGDKeBorang();
        document.getElementById("outputArea").classList.add("hidden");
    });

    document.getElementById("drawDate").addEventListener("change", () => {
        kemasKiniAutoDrawGD();
        simpanBorangKeMemori(selarasSejarahIkutTarikh());
        kemasKiniLangsungJikaAktif();
    });

    ["noInduk", "historyInput"].forEach(id => {
        document.getElementById(id).addEventListener("input", () => simpanBorangKeMemori(null, true));
    });
    ["drawNoInput", "heatPairsInput"].forEach(id => {
        document.getElementById(id).addEventListener("input", () => simpanBorangKeMemori());
    });

    document.getElementById("mirrorMode").addEventListener("change", () => { simpanBorangKeMemori(); kemasKiniLangsungJikaAktif(); });
    document.getElementById("enableCermin").addEventListener("change", () => { selarasStatusDropdownCermin(); simpanBorangKeMemori(); kemasKiniLangsungJikaAktif(); });
    ["enableCartaPlusMinus7", "enableDrawMinus7", "enableHeatTegak"].forEach(id => {
        document.getElementById(id).addEventListener("change", () => { simpanBorangKeMemori(); kemasKiniLangsungJikaAktif(); });
    });

    document.getElementById("btnPaparSemuaHot").addEventListener("click", () => {
        if (!keputusanSemasa) return;
        nyalaanAktif.clear();
        setDitandaManual.clear();
        keputusanSemasa.hasil3DHot.forEach((item, idx) => nyalaanAktif.set(item.nombor, PALET_WARNA[idx % PALET_WARNA.length]));
        kemasKiniSorotanCarta();
        renderPanel3DManual();
    });

    document.getElementById("btnPadamWarna").addEventListener("click", () => {
        nyalaanAktif.clear();
        setDitandaManual.clear();
        kemasKiniSorotanCarta();
        renderPanel3DManual();
    });

    document.getElementById("btnNyalakan").addEventListener("click", () => {
        const val = document.getElementById("uji3DInput").value.replace(/\D/g, "");
        if (val.length !== 3 && val.length !== 4) { alert("Sila masukkan tepat 3 digit atau 4 digit untuk diuji."); return; }
        nyalaanAktif.set(val, "#dc2626");
        kemasKiniSorotanCarta();
    });

    document.querySelectorAll(".btn-copy").forEach(btn => btn.addEventListener("click", () => salinSenarai(btn.dataset.copy, btn)));
});
// === UJIAN BANDING 4 MOD: ASAL vs SUNTINGAN 1 vs SUNTINGAN 2&3 vs SEMUA ===
(function () {
    function binaVarianSusun3D() {
        const srcMentah = enjin.susun3D.toString();
        const sudahEdit = /if\s*\(\s*dalamMDB\s*\)\s*skor\s*\+=\s*isSolo\s*\?\s*3\.5\s*:\s*2\.5\s*;/.test(srcMentah);

        const keBaru = (s) => s
            .replace(
                /const\s+lulusLaluanHot\s*=\s*\(\s*dalamMDB\s*\|\|\s*isZon2\s*\|\|\s*padanDrawTindihan\s*\|\|\s*\(\s*penuhDalamMDB\s*&&\s*\(\s*dalam4x4\s*\|\|\s*dalamTeras\s*\|\|\s*dalamNota\s*\)\s*\)\s*\)/,
                "const lulusLaluanHot = (dalamMDB || penuhDalamMDB || isZon2 || padanDrawTindihan)"
            )
            .replace(/dalamMDB\s*\|\|\s*dalam4x4\s*\|\|\s*dalamTeras/, "dalamMDB || penuhDalamMDB || dalam4x4 || dalamTeras")
            .replace(/if\s*\(\s*dalamMDB\s*\)\s*skor\s*\+=\s*isSolo\s*\?\s*9\.5\s*:\s*6\.0\s*;/, "if (dalamMDB) skor += isSolo ? 3.5 : 2.5;")
            .replace(/if\s*\(\s*penuhDalamMDB\s*\)\s*skor\s*\+=\s*isSolo\s*\?\s*7\.0\s*:\s*4\.2\s*;/, "if (penuhDalamMDB) skor += isSolo ? 10.0 : 7.0;")
            .replace(
                /setDigitUnik3D\.forEach\(c\s*=>\s*daftarCalon\(c,\s*1\.5\)\);/,
                "setDigitUnik3D.forEach(c => daftarCalon(c, 1.5)); this.janaKombinasi([...setDigitMDB], 3).forEach(komb => daftarCalon(komb.join(''), 2.0));"
            );

        const keAsal = (s) => s
            .replace(
                /const\s+lulusLaluanHot\s*=\s*\(\s*dalamMDB\s*\|\|\s*penuhDalamMDB\s*\|\|\s*isZon2\s*\|\|\s*padanDrawTindihan\s*\)/,
                "const lulusLaluanHot = (dalamMDB || isZon2 || padanDrawTindihan || (penuhDalamMDB && (dalam4x4 || dalamTeras || dalamNota)))"
            )
            .replace(/dalamMDB\s*\|\|\s*penuhDalamMDB\s*\|\|\s*dalam4x4\s*\|\|\s*dalamTeras/, "dalamMDB || dalam4x4 || dalamTeras")
            .replace(/if\s*\(\s*dalamMDB\s*\)\s*skor\s*\+=\s*isSolo\s*\?\s*3\.5\s*:\s*2\.5\s*;/, "if (dalamMDB) skor += isSolo ? 9.5 : 6.0;")
            .replace(/if\s*\(\s*penuhDalamMDB\s*\)\s*skor\s*\+=\s*isSolo\s*\?\s*10\.0\s*:\s*7\.0\s*;/, "if (penuhDalamMDB) skor += isSolo ? 7.0 : 4.2;")
            .replace(/this\.janaKombinasi\(\[\.\.\.setDigitMDB\],\s*3\)\.forEach\(komb\s*=>\s*daftarCalon\(komb\.join\(''\),\s*2\.0\)\);/, "");

        const srcAsal = sudahEdit ? keAsal(srcMentah) : srcMentah;
        const srcBaru = sudahEdit ? srcMentah : keBaru(srcMentah);
        if (srcAsal === srcBaru) {
            alert("Baris susun3D() tidak sepadan dengan versi v4.3.5-GD — semak suntingan anda.");
            return null;
        }
        return {
            asal: new Function("return function " + srcAsal)(),
            baru: new Function("return function " + srcBaru)()
        };
    }

    function jalankanSatuMod(kekalPusat0, fnSusun3D) {
        const rec = dapatkanRekodGD();
        const semuaTarikh = Object.keys(rec.rekodTarikh || {}).sort((a, b) => a.localeCompare(b));
        const mdbSimpan = enjin.binaMatriksTarikh;
        const s3Simpan = enjin.susun3D;

        const ekstrakSub3 = (str4) => {
            const arr = str4.split(''), set = new Set();
            for (let i = 0; i < 4; i++) {
                const sub = arr.filter((_, idx) => idx !== i);
                if (new Set(sub).size === 3) set.add(sub.sort().join(''));
            }
            return Array.from(set);
        };

        const stat = { hari: 0, hit4D: 0, hit3D: 0, hit2D: 0, hot3D: 0, solid3D: 0, shadow: 0, log3D: {} };
        try {
            enjin.binaMatriksTarikh = function (tObj) {
                const d = tObj.getDate(), m = tObj.getMonth() + 1, yy = tObj.getFullYear() % 100;
                let pusat = (d + m + yy) % 10;
                if (!kekalPusat0 && pusat === 0) pusat = 5;
                const grid = [[7, 2, 1], [4, 0, 6], [9, 8, 3]].map(row => row.map(off => (pusat + off) % 10));
                const hadir = new Set(grid.flat()), pelengkapPlus5 = [];
                for (let i = 0; i <= 9; i++) { if (!hadir.has(i)) pelengkapPlus5.push(i); }
                return { grid, pusat, pelengkapPlus5 };
            };
            enjin.susun3D = fnSusun3D;

            for (let idx = 1; idx < semuaTarikh.length; idx++) {
                const tKey = semuaTarikh[idx], podium = rec.rekodTarikh[tKey] || [];
                if (!podium.length) continue;
                const sejarah = [];
                for (let j = idx - 1; j >= 0; j--) sejarah.push(...(rec.rekodTarikh[semuaTarikh[j]] || []));
                if (!sejarah.length) continue;

                const res = enjin.jana({
                    mirrorMode: document.getElementById("mirrorMode").value,
                    noInduk: sejarah[0],
                    drawDate: tKey, drawNoRaw: "",
                    historyRaw: sejarah.slice(1).join("\n"),
                    heatPairsRaw: rec.heatPairs || "",
                    enableCermin: document.getElementById("enableCermin").checked,
                    enableCartaPlusMinus7: document.getElementById("enableCartaPlusMinus7").checked,
                    enableDrawMinus7: document.getElementById("enableDrawMinus7").checked,
                    enableHeatTegak: document.getElementById("enableHeatTegak").checked
                });

                stat.hari++;
                let ada4 = false, ada3 = [], ada2 = false;
                const set2D = new Set(res.hasil2D.map(x => x.nombor));

                podium.forEach(num => {
                    const norm4 = num.split('').sort().join('');
                    const f4 = res.hasil4D.find(x => x.nombor === norm4);
                    const f4Sh = res.hasil4D.find(x => x.shadowPaksi === norm4);
                    const fTwin = res.hasil4DKembar.find(x => x.nombor === norm4);
                    if (f4 || fTwin) ada4 = true;
                    else if (f4Sh) { ada4 = true; stat.shadow++; }

                    ekstrakSub3(num).forEach(s3 => {
                        if (res.hasil3DHot.some(x => x.norm === s3)) { ada3.push(`${s3}[H]`); stat.hot3D++; }
                        else if (res.hasil3DHot.some(x => x.shadowPaksi === s3)) { ada3.push(`${s3}[H*]`); stat.hot3D++; stat.shadow++; }
                        else if (res.hasil3DNormal.some(x => x.norm === s3)) { ada3.push(`${s3}[S]`); stat.solid3D++; }
                        else if (res.hasil3DNormal.some(x => x.shadowPaksi === s3)) { ada3.push(`${s3}[S*]`); stat.solid3D++; stat.shadow++; }
                    });

                    for (let a = 0; a < 4; a++) {
                        for (let b = a + 1; b < 4; b++) {
                            if (set2D.has([num[a], num[b]].sort().join(''))) ada2 = true;
                        }
                    }
                });

                if (ada4) stat.hit4D++;
                if (ada3.length) stat.hit3D++;
                if (ada2) stat.hit2D++;
                stat.log3D[tKey] = [...new Set(ada3)].join(", ") || "-";
            }
        } finally {
            enjin.binaMatriksTarikh = mdbSimpan;
            enjin.susun3D = s3Simpan;
        }
        return stat;
    }

    function ujiBanding4Mod() {
        const varian = binaVarianSusun3D();
        if (!varian) return;
        const senarai = [
            { label: "Asal (0→5, Rapat)", st: jalankanSatuMod(false, varian.asal) },
            { label: "Sunt 1 Sahaja (0=0)", st: jalankanSatuMod(true, varian.asal) },
            { label: "Sunt 2+3 Sahaja (84)", st: jalankanSatuMod(false, varian.baru) },
            { label: "Sunt 1+2+3 (Semua)", st: jalankanSatuMod(true, varian.baru) }
        ];

        const box = document.getElementById("hasilAuditBox");
        const barisRingkas = senarai.map(x =>
            `<tr>
                <td style="padding:5px 8px;border:1px solid #cbd5e1;"><strong>${x.label}</strong></td>
                <td style="padding:5px 8px;border:1px solid #cbd5e1;text-align:center;">${x.st.hit4D}/${x.st.hari}</td>
                <td style="padding:5px 8px;border:1px solid #cbd5e1;text-align:center;"><strong>${x.st.hit3D}/${x.st.hari}</strong></td>
                <td style="padding:5px 8px;border:1px solid #cbd5e1;text-align:center;">${x.st.hit2D}/${x.st.hari}</td>
                <td style="padding:5px 8px;border:1px solid #cbd5e1;text-align:center;">H:${x.st.hot3D} · S:${x.st.solid3D} · Sh:${x.st.shadow}</td>
            </tr>`
        ).join("");

        const tarikhSemua = Object.keys(senarai[0].st.log3D).sort();
        const barisBeza = tarikhSemua
            .filter(t => new Set(senarai.map(x => x.st.log3D[t])).size > 1)
            .map(t => `<tr>
                <td style="padding:4px 6px;border:1px solid #e2e8f0;"><strong>${t}</strong></td>
                ${senarai.map(x => `<td style="padding:4px 6px;border:1px solid #e2e8f0;font-size:0.8rem;">${x.st.log3D[t]}</td>`).join("")}
            </tr>`).join("");

        box.innerHTML =
            `<div style="font-weight:700;margin-bottom:6px;">Bandingan 4 Mod Auto-Backtest (GD Lotto):</div>
             <table style="width:100%;border-collapse:collapse;font-size:0.84rem;background:#fff;">
                <thead><tr style="background:#f1f5f9;">
                    <th style="padding:5px 8px;border:1px solid #cbd5e1;text-align:left;">Mod</th>
                    <th style="padding:5px 8px;border:1px solid #cbd5e1;">4D</th>
                    <th style="padding:5px 8px;border:1px solid #cbd5e1;">3D</th>
                    <th style="padding:5px 8px;border:1px solid #cbd5e1;">2D</th>
                    <th style="padding:5px 8px;border:1px solid #cbd5e1;">Pecahan 3D</th>
                </tr></thead>
                <tbody>${barisRingkas}</tbody>
             </table>` +
            (barisBeza
                ? `<div style="font-weight:700;margin:8px 0 4px;">Tarikh Yang Berbeza (3D):</div>
                   <table style="width:100%;border-collapse:collapse;font-size:0.8rem;background:#fff;">
                     <thead><tr style="background:#fef3c7;">
                       <th style="padding:4px 6px;border:1px solid #e2e8f0;">Tarikh</th>
                       ${senarai.map(x => `<th style="padding:4px 6px;border:1px solid #e2e8f0;">${x.label.split(" (")[0]}</th>`).join("")}
                     </tr></thead>
                     <tbody>${barisBeza}</tbody>
                   </table>`
                : `<div style="margin-top:6px;font-size:0.82rem;color:#475569;">Tiada perbezaan hit 3D antara keempat-empat mod.</div>`);
        box.classList.remove("hidden");
    }

    function pasangButang() {
        const anchor = document.getElementById("btnBacktestSemua") || document.getElementById("btnSemakAudit");
        if (!anchor || document.getElementById("btnUjiBanding4Mod")) return;
        const btn = document.createElement("button");
        btn.id = "btnUjiBanding4Mod";
        btn.type = "button";
        btn.textContent = "Uji Banding 4 Mod";
        btn.style.cssText = "margin-left:6px;padding:8px 12px;background:#0f766e;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;";
        btn.addEventListener("click", ujiBanding4Mod);
        anchor.insertAdjacentElement("afterend", btn);
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pasangButang);
    else pasangButang();
})();
