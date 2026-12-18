class EnjinDwiCartaToto {
    constructor() {
        // 6 Jadual Pembayang / Cermin Pilihan (untuk Bayangan ±7, Paksi Missing, Indeks +5, Auto-Bayang & Solid 3D)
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

        // Jadual Penuh Carta Digit Unik GD Lotto (Buku Nota: Draw 3651 - 3679)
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
            [120, 122, 100, 113, 130, 111, 117, 102, 109, 126], // Ribu
            [119, 116, 109, 117, 123, 103, 121, 110, 120, 112], // Ratus
            [115, 135, 110, 138, 107,  94, 102, 119, 121, 109], // Puluh
            [132, 111, 119, 123, 103, 131, 105, 111, 111, 104]  // Sa
        ];

        // Profil Pasangan Lemah Kedudukan Tegak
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

    // Dapatkan baris 4 digit Carta Digit Unik bagi satu cabutan
    dapatkanBarisDrawGD(noDraw) {
        const n = Number(noDraw);
        if (this.JADUAL_MINGGUAN_GD[n]) {
            return [...this.JADUAL_MINGGUAN_GD[n]];
        }
        const puluh = Math.floor((n % 100) / 10);
        const sa = n % 10;
        return [puluh, this.indeksPlus5(puluh), sa, this.indeksPlus5(sa)];
    }

    // CARTA DIGIT UNIK (Jadual GD 4 Cabutan Berturut + Seminggu 7 Hari)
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
            senarai7Hari.push({
                drawNo: dNo,
                baris,
                teks: baris.join('')
            });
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
                    if (new Set(sub).size === 3) {
                        set3DUnik.add(sub.sort().join(''));
                    }
                }
            }
        }

        senarai7Hari.forEach(item => {
            const strArr = item.baris.map(String);
            for (let i = 0; i < 4; i++) {
                const sub = strArr.filter((_, idx) => idx !== i);
                if (new Set(sub).size === 3) {
                    set3DUnik.add(sub.sort().join(''));
                }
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

    // Tentukan Mod Hari Automatik (Single Mode GD vs Multi-Operator)
    tentukanModHari(tarikhObj, operatorMode = "GDLOTTO") {
        const hariIdx = tarikhObj.getDay();
        const namaHari = this.HARI_JAWA[hariIdx].nama;
        const isSoloGD = operatorMode === "GDLOTTO" && [1, 2, 4, 5].includes(hariIdx);

        return {
            hariIdx,
            namaHari,
            isSoloGD,
            label: isSoloGD
                ? "SINGLE MODE DRAW GD (v4.3.2 Auto-Bayang 6 Formula · Pola O/T/Y/Z/H · Anti-Ulang ↻)"
                : "MOD MULTI-OPERATOR (v4.3.2 Auto-Bayang 6 Formula · Pola O/T/Y/Z/H · Anti-Ulang ↻)",
            ringkas: isSoloGD ? "Single Mode GD" : "Multi-Op"
        };
    }

    // Analisis 1D Paksi Tarikh MDB
    analisisPaksi1D(matriksTarikh) {
        const p = matriksTarikh.pusat;
        const pelengkapPlus5 = this.indeksPlus5(p);
        const loShu = this.MIRROR_MAPS.CERMIN_10_LOSHU.map[p];
        const cermin9 = this.MIRROR_MAPS.CERMIN_9.map[p];
        const mistikBaru = this.MIRROR_MAPS.MISTIK_BARU.map[p];
        const mistikLama = this.MIRROR_MAPS.MISTIK_LAMA.map[p];

        const digitRakanAktif = [...new Set([loShu, cermin9, mistikBaru, mistikLama])]
            .filter(d => d !== p && d !== pelengkapPlus5);

        const pairAktifSet = new Set(
            digitRakanAktif.map(d => [p, d].sort((a, b) => a - b).join(''))
        );

        return {
            paksi: p,
            pelengkapPlus5,
            loShu,
            cermin9,
            mistikBaru,
            mistikLama,
            digitRakanAktif,
            pairAktifSet
        };
    }

    // === AUTO-BAYANG 2D KERAS -> MDB v4.3.2 (6 FORMULA 3 LAPISAN + TAPIS SELF-LOOP) ===
    kembangBayang2DKeras(senaraiPairKeras, matriksTarikh, mirrorMode = "INDEX_PLUS5") {
        const paksi = matriksTarikh.pusat;
        const setPelengkap = new Set((matriksTarikh?.pelengkapPlus5 || []).map(Number));
        const setDigitMDB = new Set((matriksTarikh?.grid || []).flat().map(Number));

        const pairAsal = new Set();
        const pairBayangMDB = new Set();    // Lapisan 1: Teras aktif jatuh penuh dalam MDB
        const pairKonsensusMDB = new Set(); // Lapisan 2: Konsensus >=2 formula dalam MDB
        const pairSilang = new Set();       // Pasangan bayangan yang kekal bawa Pelengkap (+5)
        const digitPengesah = new Set();    // Lapisan 3: Digit tunggal pengesah (tie-breaker)
        const teras3DBayang = new Set();    // Teras 3D terus (cth: 459, 469, 149)

        const tukarUtama = (d, pasanganLain) => {
            if (setPelengkap.has(d)) return paksi;
            let bay = this.bayanganDigit(d, mirrorMode);
            // Elak self-loop (cth: 45 dalam Mistik Baru / Cermin 9 pusing balik ke 45)
            if (bay === d || bay === pasanganLain) {
                bay = this.indeksPlus5(d);
            }
            return bay;
        };

        const tambahPair = (x, y, sasaranSetMDB) => {
            if (x === y) return;
            const p = [x, y].sort((m, n) => m - n).join('');
            if (pairAsal.has(p)) return;
            if (setDigitMDB.has(x) && setDigitMDB.has(y)) sasaranSetMDB.add(p);
            else pairSilang.add(p);
        };

        (senaraiPairKeras || []).forEach(pStr => {
            if (!pStr || pStr.length !== 2 || pStr[0] === pStr[1]) return;
            pairAsal.add(pStr);

            const a = Number(pStr[0]);
            const b = Number(pStr[1]);
            const aBay = tukarUtama(a, b);
            const bBay = tukarUtama(b, a);

            // LAPISAN 1: Teras Utama (Pelengkap -> Paksi MDB + formula aktif)
            tambahPair(aBay, b, pairBayangMDB);
            tambahPair(a, bBay, pairBayangMDB);
            tambahPair(aBay, bBay, pairBayangMDB);
            if (!setPelengkap.has(a)) tambahPair(a, aBay, pairBayangMDB);
            if (!setPelengkap.has(b)) tambahPair(b, bBay, pairBayangMDB);

            const calon3 = [
                [aBay, b, bBay],
                [a, aBay, bBay],
                [a, b, bBay],
                [a, aBay, b]
            ];
            calon3.forEach(arr => {
                if (new Set(arr).size === 3) {
                    teras3DBayang.add(arr.map(String).sort().join(''));
                }
            });

            // LAPISAN 2 & 3: Imbas kesemua 6 formula MIRROR_MAPS & kira konsensus
            const kiraDigit = Array(10).fill(0);
            Object.values(this.MIRROR_MAPS).forEach(info => {
                const ma = info.map[a];
                const mb = info.map[b];
                if (ma !== a && ma !== b) kiraDigit[ma]++;
                if (mb !== a && mb !== b) kiraDigit[mb]++;
            });

            for (let d = 0; d <= 9; d++) {
                if (d === a || d === b) continue;
                if (kiraDigit[d] >= 2 && setDigitMDB.has(d)) {
                    // Konsensus >= 2 formula dalam MDB
                    tambahPair(d, a, pairKonsensusMDB);
                    tambahPair(d, b, pairKonsensusMDB);
                    if (setDigitMDB.has(a) && setDigitMDB.has(b)) {
                        teras3DBayang.add([a, b, d].map(String).sort().join(''));
                    }
                } else if (kiraDigit[d] === 1 && setDigitMDB.has(d)) {
                    digitPengesah.add(String(d));
                }
            }
        });

        // Bersihkan pertindihan antara Lapisan 1 dan Lapisan 2
        pairBayangMDB.forEach(p => pairKonsensusMDB.delete(p));

        return {
            pairAsal: Array.from(pairAsal),
            pairBayangMDB: Array.from(pairBayangMDB),
            pairKonsensusMDB: Array.from(pairKonsensusMDB),
            pairSilang: Array.from(pairSilang),
            digitPengesah: Array.from(digitPengesah),
            teras3DBayang: Array.from(teras3DBayang)
        };
    }

    // Semak sama ada digit C ialah bayangan langsung bagi A atau B melalui mana-mana hukum cermin
    semakBayanganTerus(dA, dB, dC, mirrorMode = "INDEX_PLUS5") {
        const petaUtama = this.dapatkanInfoCermin(mirrorMode).map;
        if (petaUtama[dA] === dC || petaUtama[dB] === dC) {
            return { lulus: true, jenis: this.dapatkanInfoCermin(mirrorMode).nama };
        }
        for (const [kunci, info] of Object.entries(this.MIRROR_MAPS)) {
            if (kunci === mirrorMode) continue;
            if (info.map[dA] === dC || info.map[dB] === dC) {
                return { lulus: true, jenis: info.nama };
            }
        }
        return { lulus: false, jenis: null };
    }

    // Imbas semua laluan 3-petak bersambung dalam grid 3×3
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
                                if (new Set(vals).size === 3) {
                                    setNorm.add(vals.map(String).sort().join(''));
                                }
                            }
                        }
                    }
                }
            }
        }
        return setNorm;
    }

    // Pengimbas Geometri Penuh MDB: 21 Asas (O, T, Y, Z, H) + 20 Pelengkap (+5) = 41 Set Unik
    ekstrakKotakTarikh(grid, pelengkapPlus5 = []) {
        const kotak4D = [];
        const pola4D = [];
        const setKotakTarikh = new Set();
        const setPolaMDB = new Set();
        const petaPolaMDB = new Map();
        const set3D = new Set();

        const eBayang = (Array.isArray(pelengkapPlus5) && pelengkapPlus5.length > 0)
            ? Number(pelengkapPlus5[0])
            : null;

        const definisiPola = [
            // O — 4 Kotak 2×2
            { jenis: "O", coords: [[0, 0], [0, 1], [1, 0], [1, 1]] },
            { jenis: "O", coords: [[0, 1], [0, 2], [1, 1], [1, 2]] },
            { jenis: "O", coords: [[1, 0], [1, 1], [2, 0], [2, 1]] },
            { jenis: "O", coords: [[1, 1], [1, 2], [2, 1], [2, 2]] },
            // T — 4 Arah
            { jenis: "T", coords: [[0, 0], [0, 1], [0, 2], [1, 1]] },
            { jenis: "T", coords: [[2, 0], [2, 1], [2, 2], [1, 1]] },
            { jenis: "T", coords: [[0, 0], [1, 0], [2, 0], [1, 1]] },
            { jenis: "T", coords: [[0, 2], [1, 2], [2, 2], [1, 1]] },
            // Y — 4 Arah
            { jenis: "Y", coords: [[0, 0], [0, 2], [1, 1], [2, 1]] },
            { jenis: "Y", coords: [[2, 0], [2, 2], [1, 1], [0, 1]] },
            { jenis: "Y", coords: [[0, 0], [2, 0], [1, 1], [1, 2]] },
            { jenis: "Y", coords: [[0, 2], [2, 2], [1, 1], [1, 0]] },
            // Z — 8 Zigzag
            { jenis: "Z", coords: [[0, 0], [0, 1], [1, 1], [1, 2]] },
            { jenis: "Z", coords: [[0, 2], [0, 1], [1, 1], [1, 0]] },
            { jenis: "Z", coords: [[1, 0], [1, 1], [2, 1], [2, 2]] },
            { jenis: "Z", coords: [[1, 2], [1, 1], [2, 1], [2, 0]] },
            { jenis: "Z", coords: [[0, 0], [1, 0], [1, 1], [2, 1]] },
            { jenis: "Z", coords: [[0, 1], [1, 1], [1, 0], [2, 0]] },
            { jenis: "Z", coords: [[0, 1], [1, 1], [1, 2], [2, 2]] },
            { jenis: "Z", coords: [[0, 2], [1, 2], [1, 1], [2, 1]] },
            // H — 4 Penjuru
            { jenis: "H", coords: [[0, 0], [0, 2], [2, 0], [2, 2]] }
        ];

        const daftarPola = (digits, jenis, isBayangPaksi) => {
            if (new Set(digits).size < 4) return;
            const norm = digits.map(String).sort().join('');
            const label = isBayangPaksi ? `${jenis}*` : jenis;

            if (!petaPolaMDB.has(norm)) {
                const info = { nombor: norm, jenis, label, isBayangPaksi };
                petaPolaMDB.set(norm, info);
                setPolaMDB.add(norm);
                pola4D.push(info);
            }

            if (jenis === "O" && !isBayangPaksi && !setKotakTarikh.has(norm)) {
                setKotakTarikh.add(norm);
                kotak4D.push({ nombor: norm, jenis: "O" });
            }

            if (!isBayangPaksi && (jenis === "O" || jenis === "T" || jenis === "Z")) {
                const strArr = digits.map(String);
                for (let i = 0; i < 4; i++) {
                    const sub = strArr.filter((_, idx) => idx !== i);
                    if (new Set(sub).size === 3) set3D.add(sub.sort().join(''));
                }
            }
        };

        if (grid && grid.length === 3) {
            definisiPola.forEach(({ jenis, coords }) => {
                const asal = coords.map(([r, c]) => grid[r][c]);
                daftarPola(asal, jenis, false);

                const laluTengah = coords.some(([r, c]) => r === 1 && c === 1);
                if (laluTengah && eBayang !== null) {
                    const bayang = coords.map(([r, c]) => (r === 1 && c === 1 ? eBayang : grid[r][c]));
                    daftarPola(bayang, jenis, true);
                }
            });
        }

        return {
            kotak4D,
            pola4D,
            petaPolaMDB,
            kandidat3D: Array.from(set3D),
            setKotakTarikh,
            setPolaMDB
        };
    }

    // Ekstrak laluan kesinambungan 4-digit daripada MDB
    ekstrakKesinambunganMDB(matriksTarikh, missing, kunciUtama) {
        const g = matriksTarikh.grid;
        const setMissing = new Set(missing.map(Number));
        const setKunci = new Set(kunciUtama.map(Number));

        const calonLaluan = [
            [g[1][0], g[1][1], g[1][2], g[2][2]],
            [g[1][0], g[1][1], g[1][2], g[0][2]],
            [g[0][0], g[1][1], g[1][2], g[2][2]],
            [g[2][0], g[2][1], g[2][2], g[1][2]],
            [g[0][1], g[1][1], g[2][1], g[2][2]]
        ];

        let terbaik = calonLaluan[0];
        let skorTerbaik = -Infinity;

        calonLaluan.forEach((arr, idx) => {
            if (new Set(arr).size < 4) return;
            let skor = idx === 0 ? 4.0 : 0;
            if (arr.includes(9)) skor += 5.0;
            arr.forEach(d => {
                if (setMissing.has(d)) skor += 2.5;
                if (setKunci.has(d)) skor += 1.5;
            });
            if (skor > skorTerbaik) {
                skorTerbaik = skor;
                terbaik = arr;
            }
        });

        return terbaik;
    }

    // Bina Baris 4 Carta 4×4 (Tanpa Tindih Dengan Baris 3 MDB)
    binaBarisPaksiMissing(missing, streakHilang, kunciUtama, bazi, mirrorMode = "INDEX_PLUS5", baris3MDB = []) {
        const setBaris3 = new Set(baris3MDB.map(Number));
        const missingTanpaTindih = missing.filter(d => !setBaris3.has(Number(d)));
        const missingBertindih = missing.filter(d => setBaris3.has(Number(d)));
        const susunanMissing = [...missingTanpaTindih, ...missingBertindih];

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
            if (!isNaN(val) && val >= 0 && val <= 9 && !hasil.includes(val) && hasil.length < 4) {
                hasil.push(val);
            }
        };

        missingTanpaTindih.forEach(d => tambahUnik(d));

        if (hasil.length < 4) {
            const setMissing = new Set(missing);
            turutanCermin.forEach(d => {
                if (setMissing.has(d) && !setBaris3.has(d)) tambahUnik(d);
            });
            turutanCermin.forEach(d => {
                if (!setBaris3.has(d)) tambahUnik(d);
            });
        }

        susunanMissing.forEach(d => tambahUnik(d));
        turutanCermin.forEach(d => tambahUnik(d));
        bazi.digit.forEach(d => tambahUnik(d));
        kunciUtama.forEach(d => tambahUnik(d));

        for (let d = 0; hasil.length < 4 && d <= 9; d++) {
            tambahUnik(d);
        }

        return {
            paksiHilang,
            baris4: hasil.slice(0, 4)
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
            if (semasa.length === r) {
                hasil.push([...semasa]);
                return;
            }
            for (let i = mula; i <= arr.length - (r - semasa.length); i++) {
                semasa.push(arr[i]);
                bantu(i + 1, semasa);
                semasa.pop();
            }
        };
        bantu(0, []);
        return hasil;
    }

    // Saringan Slot Pintar v4.3.2 (Anti-Monopoli Global + Kuota Pelengkap Global + Had maxDraw7)
    tapisSlotPintar(senaraiSusun, sasaranBil, opsi = {}) {
        const {
            hadBiasa = 3,
            lockDigit = null,
            hadLock = 3,
            hadKeras = null,
            hadJurang = 12.0,
            maxPelengkapPlus5 = null,
            setPelengkapPlus5 = new Set(),
            maxDraw7 = null,
            slotWajibList = [],
            kiraanDigitSediaAda = null,
            sudahAdaGlobal = null,
            kaunterGlobal = null
        } = opsi;

        const hasil = [];
        const sudahAda = sudahAdaGlobal || new Set();
        const kiraanDigit = kiraanDigitSediaAda || Array(10).fill(0);
        const kaunter = kaunterGlobal || { bilPelengkap: 0, bilDraw7: 0 };

        const lockNum = (lockDigit !== null && lockDigit !== undefined && lockDigit !== "")
            ? Number(lockDigit)
            : -1;

        const adaPelengkap = (item) => {
            if (!setPelengkapPlus5 || setPelengkapPlus5.size === 0) return false;
            return item.nombor.split('').some(ch => setPelengkapPlus5.has(ch));
        };

        const masukkanItem = (item) => {
            if (!item || sudahAda.has(item.nombor)) return;
            hasil.push(item);
            sudahAda.add(item.nombor);
            const dUnik = [...new Set(item.nombor.split('').map(Number))];
            dUnik.forEach(d => { kiraanDigit[d]++; });
            if (adaPelengkap(item)) kaunter.bilPelengkap++;
            if (item.padanDrawTindihan) kaunter.bilDraw7++;
        };

        // Masukkan slot kontinjensi wajib dahulu
        slotWajibList.forEach(item => {
            if (hasil.length < sasaranBil) masukkanItem(item);
        });

        const baki = senaraiSusun.filter(x => !sudahAda.has(x.nombor));

        const langgarKuotaPelengkap = (item) =>
            maxPelengkapPlus5 !== null && adaPelengkap(item) && kaunter.bilPelengkap >= maxPelengkapPlus5;

        const langgarKuotaDraw7 = (item) =>
            maxDraw7 !== null && item.padanDrawTindihan && kaunter.bilDraw7 >= maxDraw7;

        const langgarHadKeras = (item) => {
            if (hadKeras === null) return false;
            const dUnik = [...new Set(item.nombor.split('').map(Number))];
            return dUnik.some(d => kiraanDigit[d] >= hadKeras);
        };

        const langgarDigit = (item) => {
            const dUnik = [...new Set(item.nombor.split('').map(Number))];
            return dUnik.some(d => {
                const had = (d === lockNum) ? hadLock : hadBiasa;
                return kiraanDigit[d] >= had;
            });
        };

        while (hasil.length < sasaranBil && baki.length > 0) {
            let idxCalon = baki.findIndex(x => !langgarKuotaPelengkap(x) && !langgarKuotaDraw7(x) && !langgarHadKeras(x));
            if (idxCalon === -1) idxCalon = baki.findIndex(x => !langgarKuotaDraw7(x) && !langgarHadKeras(x));
            if (idxCalon === -1) idxCalon = baki.findIndex(x => !langgarHadKeras(x));
            if (idxCalon === -1) idxCalon = baki.findIndex(x => !langgarKuotaPelengkap(x) && !langgarKuotaDraw7(x));
            if (idxCalon === -1) idxCalon = 0;

            const calonUtama = baki[idxCalon];
            let indeksPilih = idxCalon;

            if (langgarDigit(calonUtama)) {
                const idxGanti = baki.findIndex(
                    (x, idx) => idx !== idxCalon && !langgarKuotaPelengkap(x) && !langgarKuotaDraw7(x) && !langgarHadKeras(x) && !langgarDigit(x)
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

    // 5. CARTA MDB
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
        const pelengkapPlus5 = [];
        for (let i = 0; i <= 9; i++) {
            if (!hadir.has(i)) pelengkapPlus5.push(i);
        }

        return { grid, pusat, pelengkapPlus5 };
    }

    // 6. CARTA ±7 (Buku Nota) & Bayangan ±7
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

        let pairTindihan = pairBaris1.filter(p => setPair2.has(p));

        if (pairTindihan.length === 0) {
            const calonGanti = new Set();
            digitTindihan.forEach(t => {
                digitUlangDraw.forEach(u => {
                    if (t !== u) calonGanti.add([t, u].sort().join(''));
                });
            });
            if (calonGanti.size === 0 && barisDigit[0] !== barisDigit[3]) {
                calonGanti.add([barisDigit[0], barisDigit[3]].sort().join(''));
            }
            pairTindihan = Array.from(calonGanti);
        }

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

    // 9. Profil Kekerapan Kedudukan Tegak (Ribu-Ratus-Puluh-Sa)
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

    // 11. Ekstrak Sejarah Podium
    ekstrakSejarah(historyRaw) {
        if (!historyRaw) return [];
        const matches = historyRaw.toString().match(/\b\d{4}\b/g);
        return matches ? matches : [];
    }

    // 12. Kesan Digit Hilang Podium & Tekanan Streak
    kesanNomborKunciLock(noInduk, historyArr, kunciUtama, dataBazi, matriksTarikh, cartaNota = null, enableCermin = true) {
        const semuaPodium = [noInduk, ...historyArr].filter(Boolean);
        const senaraiPodium = semuaPodium.slice(0, 3);
        const setPelengkapPlus5 = new Set((matriksTarikh?.pelengkapPlus5 || []).map(Number));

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
            if (!setPelengkapPlus5.has(d)) skor += 2.0;
            else skor += 1.5;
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

    // 13. CARTA 4×4 Sejarah Matrix
    binaCarta4x4SejarahMatrix(cartaDigitUnik, matriksTarikh, missing, streakHilang, kunciUtama, bazi, mirrorMode = "INDEX_PLUS5") {
        const d4 = cartaDigitUnik.empatDrawBerturut;
        const baris1 = [...d4[0].duaDBelakang, ...d4[1].duaDBelakang];
        const baris2 = [...d4[2].duaDBelakang, ...d4[3].duaDBelakang];
        const baris3 = this.ekstrakKesinambunganMDB(matriksTarikh, missing, kunciUtama);
        const infoMissing = this.binaBarisPaksiMissing(missing, streakHilang, kunciUtama, bazi, mirrorMode, baris3);
        const baris4 = infoMissing.baris4;

        const grid = [baris1, baris2, baris3, baris4];

        return {
            grid,
            baris1,
            baris2,
            baris3,
            baris4,
            paksiHilang: infoMissing.paksiHilang
        };
    }

    // 14. Imbasan Kotak 2×2 & Laluan Bersambung Dalam Carta 4×4
    ekstrakKotak4x4(m4x4) {
        const petaKotak = new Map();
        const setKotakJambatanMDB = new Set();
        const setKotakSemua = new Set();
        const set3D = new Set();

        const daftarKotak = (digitsArr, isJambatan = false) => {
            const unik = new Set(digitsArr);
            if (unik.size < 3) return;
            const norm = digitsArr.map(String).sort().join('');
            setKotakSemua.add(norm);
            if (isJambatan) setKotakJambatanMDB.add(norm);

            const sedia = petaKotak.get(norm);
            if (!sedia || (isJambatan && !sedia.isJambatan)) {
                petaKotak.set(norm, {
                    nombor: norm,
                    isJambatan: isJambatan || (sedia ? sedia.isJambatan : false),
                    bilUnik: unik.size
                });
            }

            const strArr = digitsArr.map(String);
            for (let i = 0; i < 4; i++) {
                const sub = strArr.filter((_, idx) => idx !== i);
                if (new Set(sub).size === 3) {
                    set3D.add(sub.sort().join(''));
                }
            }
        };

        if (m4x4 && m4x4.length === 4) {
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 3; c++) {
                    const box = [m4x4[r][c], m4x4[r][c + 1], m4x4[r + 1][c], m4x4[r + 1][c + 1]];
                    daftarKotak(box, r >= 1);
                }
            }

            for (let c = 0; c < 4; c++) {
                const col4 = [m4x4[0][c], m4x4[1][c], m4x4[2][c], m4x4[3][c]];
                daftarKotak(col4, true);
            }
        }

        return {
            kotak4D: Array.from(petaKotak.values()),
            kandidat3D: Array.from(set3D),
            setKotakJambatanMDB,
            setKotakSemua
        };
    }

    // 15. TERAS 3×3 & CARTA BAYANG +5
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

    // 16. Trajektori Vektor Podium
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

            calon.forEach(([x, y]) => tambahPasangan(x, y, 11 * berat));
        });

        if (enableCermin && noInduk) {
            const indukBayangan = this.cerminkanString(noInduk, mirrorMode);
            const digitUnik = [...new Set(indukBayangan.split('').map(Number))];
            for (let i = 0; i < digitUnik.length; i++) {
                for (let j = i + 1; j < digitUnik.length; j++) {
                    tambahPasangan(digitUnik[i], digitUnik[j], 6.0);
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

    // 18. Penjanaan Top 12 2D v4.3.2 (Kiraan Missing Sekali Sahaja + Auto-Bayang 6 Formula + POD 2D Seimbang)
    jana2D(vektor2D, missing, streakHilang, kunciUtama, kunciSekunder, matriksTarikh, m4x4, paksi1D, modHari, cartaNota = null, enableCermin = true, drawMinus7 = null, heatPairsMap = null, cartaDigitUnik = null, bayangKeras = null) {
        const peta = new Map();
        const setPelengkapPlus5 = new Set((matriksTarikh?.pelengkapPlus5 || []).map(Number));
        const setDigitTarikh = new Set((matriksTarikh?.grid || []).flat().map(Number));
        const paksiUtama = matriksTarikh.pusat;
        const isSolo = modHari.isSoloGD;

        const tambah = (a, b, nilai) => {
            const key = [a, b].sort((x, y) => x - y).join('');
            peta.set(key, (peta.get(key) || 0) + nilai);
        };

        // 1. Keutamaan MDB (Zon Paksi & Zon Bukan Paksi MDB)
        const gMDB = matriksTarikh.grid;
        const arah = [[0, 1], [1, 0], [1, 1], [1, -1]];
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                for (const [dr, dc] of arah) {
                    const nr = r + dr;
                    const nc = c + dc;
                    if (nr >= 0 && nr < 3 && nc >= 0 && nc < 3) {
                        const a = gMDB[r][c];
                        const b = gMDB[nr][nc];
                        if (a !== b) {
                            const tanpaPaksi = a !== paksiUtama && b !== paksiUtama;
                            tambah(a, b, (isSolo ? 4.2 : 3.0) + (tanpaPaksi ? 1.5 : 0));
                        }
                    }
                }
            }
        }

        // 2. Trajektori Vektor Podium
        vektor2D.forEach((nilai, key) => {
            peta.set(key, (peta.get(key) || 0) + nilai);
        });

        // 3. Carta 4×4 Sejarah Matrix
        if (m4x4 && m4x4.length === 4) {
            for (let r = 1; r < 3; r++) {
                for (let c = 0; c < 4; c++) {
                    const a = m4x4[r][c];
                    const b = m4x4[r + 1][c];
                    if (a !== b) tambah(a, b, 3.0);
                    if (c < 3 && m4x4[r][c] !== m4x4[r][c + 1]) {
                        tambah(m4x4[r][c], m4x4[r][c + 1], 2.4);
                    }
                }
            }
        }

        // 4. Kunci Tarikh & Missing Podium (BAIKI: kira sekali sahaja tanpa pertindihan 2x)
        const setPairSudahKunci = new Set();
        kunciUtama.forEach(u => {
            kunciSekunder.forEach(s => {
                if (u !== s) {
                    const k = [u, s].sort((x, y) => x - y).join('');
                    if (!setPairSudahKunci.has(k)) {
                        setPairSudahKunci.add(k);
                        tambah(u, s, 6.5);
                    }
                }
            });
        });

        const setPairMissing = new Set();
        for (let i = 0; i < missing.length; i++) {
            for (let j = i + 1; j < missing.length; j++) {
                const k = [missing[i], missing[j]].sort((x, y) => x - y).join('');
                setPairMissing.add(k);
                tambah(missing[i], missing[j], 6.5);
            }
            kunciUtama.forEach(u => {
                if (missing[i] !== u) {
                    const k = [missing[i], u].sort((x, y) => x - y).join('');
                    if (!setPairMissing.has(k)) {
                        setPairMissing.add(k);
                        tambah(missing[i], u, 6.5);
                    }
                }
            });
        }

        if (paksi1D && paksi1D.digitRakanAktif) {
            paksi1D.digitRakanAktif.forEach(r => {
                tambah(paksi1D.paksi, r, 5.5);
            });
        }

        // 5. Silang MDB × Carta ±7 & Bayangan ±7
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
            if (enableCermin) {
                cartaNota.hilangBayangan.forEach(hb => {
                    missing.forEach(m => { if (hb !== m) tambah(hb, m, 2.2); });
                });
            }
        }

        // 6. Formula Draw -7 (Dilaras seimbang) & Auto-Bayang 6 Formula -> MDB
        const setDrawTindihan = new Set(drawMinus7 ? drawMinus7.pairTindihan : []);
        const setDrawTeras = new Set(drawMinus7 ? drawMinus7.pairTeras : []);
        const setBayangMDB = new Set(bayangKeras ? bayangKeras.pairBayangMDB : []);
        const setKonsensusMDB = new Set(bayangKeras ? bayangKeras.pairKonsensusMDB : []);
        const setDigitPengesah = new Set(bayangKeras ? bayangKeras.digitPengesah : []);

        if (drawMinus7) {
            drawMinus7.pairTindihan.forEach(p => tambah(Number(p[0]), Number(p[1]), 12.0));
            drawMinus7.pairTeras.forEach(p => tambah(Number(p[0]), Number(p[1]), 5.0));
            drawMinus7.digitUlangDraw.forEach(u => {
                const du = Number(u);
                tambah(du, du, 13.5);
            });
        }

        if (bayangKeras) {
            bayangKeras.pairBayangMDB.forEach(p => tambah(Number(p[0]), Number(p[1]), 6.5));
            bayangKeras.pairKonsensusMDB.forEach(p => tambah(Number(p[0]), Number(p[1]), 3.5));
            bayangKeras.pairSilang.forEach(p => tambah(Number(p[0]), Number(p[1]), 2.5));
        }

        // 7. 2D Kembar Hot
        for (let d = 0; d <= 9; d++) {
            let skorKembar = 0;
            if (d === paksi1D.paksi) skorKembar += 12.0;
            if (setPelengkapPlus5.has(d)) skorKembar += 7.0;
            if (kunciUtama.includes(d)) skorKembar += 7.0;
            if (streakHilang && streakHilang[d] >= 2) skorKembar += 9.5;
            if (skorKembar >= 14.0) {
                tambah(d, d, skorKembar);
            }
        }

        if (heatPairsMap && heatPairsMap.size > 0) {
            heatPairsMap.forEach((freq, p) => {
                if (freq >= 38) {
                    tambah(Number(p[0]), Number(p[1]), Math.min((freq - 34) * 0.4, 7.0));
                }
            });
        }

        const semuaSusun = [];
        peta.forEach((skorAsas, nombor) => {
            const [d1, d2] = nombor.split('').map(Number);
            let skor = skorAsas;
            if (missing.includes(d1)) skor += 3.2;
            if (missing.includes(d2)) skor += 3.2;
            if (streakHilang && streakHilang[d1] >= 3) skor += 1.6;
            if (streakHilang && streakHilang[d2] >= 3) skor += 1.6;
            if (kunciUtama.includes(d1) || kunciUtama.includes(d2)) skor += 2.5;
            if (setDrawTindihan.has(nombor)) skor += 4.0;
            else if (setDrawTeras.has(nombor)) skor += 2.0;

            if (setDigitTarikh.has(d1) && setDigitTarikh.has(d2)) {
                skor += isSolo ? 6.0 : 3.2;
            }
            if (setPelengkapPlus5.has(d1) || setPelengkapPlus5.has(d2)) {
                skor += 2.0;
            }
            // Lapisan 3: Pengesah tunggal baki formula (tie-breaker sahaja)
            if (setDigitPengesah.has(String(d1)) || setDigitPengesah.has(String(d2))) {
                skor += 1.5;
            }

            semuaSusun.push({
                nombor,
                skor: Number(skor.toFixed(2)),
                isDrawTindihan: setDrawTindihan.has(nombor),
                isBayangMDB: setBayangMDB.has(nombor) || setKonsensusMDB.has(nombor),
                isKembar: d1 === d2
            });
        });

        semuaSusun.sort((a, b) => b.skor - a.skor);

        // KONTINJENSI & ANTI-MONOPOLI 2D: lindungi pair Draw -7 & hadkan maks 4 kali per digit
        const hasil = [];
        const sudahAda = new Set();
        const kiraDigit2D = Array(10).fill(0);
        let bilKembar = 0;

        const masukkan2D = (item) => {
            if (!item || sudahAda.has(item.nombor)) return;
            hasil.push(item);
            sudahAda.add(item.nombor);
            const [a, b] = item.nombor.split('').map(Number);
            kiraDigit2D[a]++;
            if (b !== a) kiraDigit2D[b]++;
            if (item.isKembar) bilKembar++;
        };

        // 1. Kunci pair Tindihan Draw -7 dahulu (maks 2)
        semuaSusun.filter(x => x.isDrawTindihan).slice(0, 2).forEach(x => masukkan2D(x));

        // 2. Isi baki dengan had anti-monopoli (maks 4 pasangan per digit, maks 2 kembar)
        for (const item of semuaSusun) {
            if (hasil.length >= 12) break;
            if (sudahAda.has(item.nombor)) continue;
            if (item.isKembar && bilKembar >= 2) continue;
            const [a, b] = item.nombor.split('').map(Number);
            if (kiraDigit2D[a] >= 4 || kiraDigit2D[b] >= 4) continue;
            masukkan2D(item);
        }

        // 3. Fallback jika belum cukup 12
        for (const item of semuaSusun) {
            if (hasil.length >= 12) break;
            if (sudahAda.has(item.nombor)) continue;
            if (item.isKembar && bilKembar >= 3) continue;
            masukkan2D(item);
        }

        hasil.sort((a, b) => b.skor - a.skor);

        // POD 2D Top 3 Seimbang: hadkan maks 2 kali per digit dalam 3 tangga teratas
        const pod3 = [];
        const kiraPod = Array(10).fill(0);
        const sisa = [];
        for (const item of hasil) {
            const [a, b] = item.nombor.split('').map(Number);
            if (pod3.length < 3 && kiraPod[a] < 2 && kiraPod[b] < 2) {
                pod3.push(item);
                kiraPod[a]++;
                if (b !== a) kiraPod[b]++;
            } else {
                sisa.push(item);
            }
        }
        return [...pod3, ...sisa];
    }

    // 19. PENAPIS DWI-LALUAN & DWI-ZON 3D v4.3.2 (Auto-Bayang 6 Formula + Auto-Tukar 3D Berulang + Laluan Bersih Hot/Solid)
    susun3D(
        matriksTarikh,
        kotakTarikh,
        m4x4,
        kotak4x4,
        m3x3Teras,
        m3x3Bayangan,
        cartaNota,
        cartaDigitUnik,
        hasil2D,
        missing,
        streakHilang,
        lockDominan,
        kunciUtama,
        kunciSekunder,
        paksi1D,
        modHari,
        enableCermin,
        mirrorMode,
        drawMinus7 = null,
        heatPairsMap = null,
        indukBayangan = null,
        bayangKeras = null
    ) {
        const petaCalon = new Map();
        const setIsyaratKembar3D = new Set(); // Salur digit berulang 3D ke susun4DKembar()
        const normkan = (s) => s.split('').sort().join('');
        const isSolo = modHari.isSoloGD;
        const paksiStr = String(matriksTarikh.pusat);

        const setSambungMDB = this.ekstrakLaluanBersambung3x3(matriksTarikh.grid);
        const setKotakTarikh3D = new Set((kotakTarikh?.kandidat3D || []).map(normkan));
        const set4x4_3D = new Set((kotak4x4?.kandidat3D || []).map(normkan));
        const setTeras3x3 = this.ekstrakLaluanBersambung3x3(m3x3Teras);
        const setBayang3x3 = (enableCermin && m3x3Bayangan) ? this.ekstrakLaluanBersambung3x3(m3x3Bayangan) : new Set();
        const setNotaUtama = cartaNota ? this.ekstrakLaluanBersambung3x3(cartaNota.gridUtama) : new Set();
        const setNotaBayang = (cartaNota && enableCermin)
            ? this.ekstrakLaluanBersambung3x3(cartaNota.gridBayangan)
            : new Set();
        const setDigitUnik3D = new Set((cartaDigitUnik?.kandidat3D || []).map(normkan));
        const setTerasBayangKeras = new Set((bayangKeras?.teras3DBayang || []).map(normkan));
        const setPairBayangMDB = new Set([
            ...(bayangKeras?.pairBayangMDB || []),
            ...(bayangKeras?.pairKonsensusMDB || [])
        ]);

        const setDigitMDB = new Set((matriksTarikh?.grid || []).flat().map(String));
        const setPelengkapPlus5 = new Set((matriksTarikh?.pelengkapPlus5 || []).map(String));
        const setDigitNotaGrid = cartaNota ? new Set(cartaNota.gridUtama.flat().map(String)) : new Set();
        const setHilangNota = cartaNota ? new Set(cartaNota.hilangUtama.map(String)) : new Set();
        const setDigitNotaSemua = cartaNota
            ? new Set([
                ...setDigitNotaGrid,
                ...setHilangNota,
                ...(enableCermin ? cartaNota.gridBayangan.flat().map(String) : [])
            ])
            : new Set();
        const setHilang = new Set(missing.map(String));
        const setKunciUtama = new Set(kunciUtama.map(String));
        const semuaKunci = new Set([...kunciUtama, ...kunciSekunder].map(String));
        const lockStr = (lockDominan !== null && lockDominan !== undefined) ? String(lockDominan) : "";

        const senarai2DUnik = hasil2D
            .map(item => (typeof item === 'string' ? item : item.nombor))
            .filter(p => p.length === 2 && p[0] !== p[1]);
        const drawPairTindihan = drawMinus7 ? drawMinus7.pairTindihan : [];
        const drawPairTeras = drawMinus7 ? drawMinus7.pairTeras : [];
        const setDrawTindihan = new Set(drawPairTindihan);

        // Suntik wajib: Draw -7 + Auto-Bayang MDB + semua Top 12 2D bukan kembar
        const benih2D = [...new Set([
            ...drawPairTindihan.filter(p => p.length === 2 && p[0] !== p[1]),
            ...setPairBayangMDB,
            ...senarai2DUnik
        ])];
        const set2DHidup = new Set(benih2D);

        const daftarCalon = (str3D, sumberBonus = 0, metaPautan = null) => {
            if (!str3D || str3D.length !== 3) return;
            let norm = normkan(str3D);
            let digitArr = norm.split('');
            let digitUnik = new Set(digitArr);

            // PENGENDALIAN 3D BERULANG (cth: 445 -> rekod '4' untuk 4D Kembar & auto-tukar +5 jadi 459)
            if (digitUnik.size === 2) {
                const dup = digitArr.find((d, i) => digitArr.indexOf(d) !== i);
                if (dup !== undefined) setIsyaratKembar3D.add(dup);

                const digitLain = digitArr.find(d => d !== dup);
                const dupBayang = String(this.indeksPlus5(Number(dup)));
                if (dupBayang !== dup && dupBayang !== digitLain) {
                    norm = normkan(dup + digitLain + dupBayang);
                    digitArr = norm.split('');
                    digitUnik = new Set(digitArr);
                } else {
                    return;
                }
            } else if (digitUnik.size < 2) {
                return;
            }

            const d0 = Number(digitArr[0]);
            const d1 = Number(digitArr[1]);
            const d2 = Number(digitArr[2]);

            const p01 = digitArr[0] + digitArr[1];
            const p02 = digitArr[0] + digitArr[2];
            const p12 = digitArr[1] + digitArr[2];
            const tigaPair = [p01, p02, p12];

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
            const dariTerasBayangKeras = setTerasBayangKeras.has(norm);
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
            const padanDrawTindihan = drawPairTindihan.some(p => norm.includes(p[0]) && norm.includes(p[1]));

            // ZON 2: Silang MDB × Carta ±7 Tanpa Paksi Utama
            const isZon2 = !adaPaksiMDB &&
                (penuhDalamMDB || (bilPetakMDB === 2 && adaPelengkapPlus5)) &&
                (dalamNota || bilSilangNotaGrid === 3 || (bilSilangNotaGrid === 2 && (adaPelengkapPlus5 || adaHilangNota)) || padanDrawTindihan || dariTerasBayangKeras);

            const isZon1 = !isZon2;

            // KONTINJENSI DRAW -7: Jika penuh 3/3 MDB -> Hot 3D; jika bawa Pelengkap (+5) -> Solid 3D
            const lulusKontinjensiDraw7 = padanDrawTindihan && (penuhDalamMDB || (bilPetakMDB === 2 && adaPelengkapPlus5));

            // LALUAN 1 (HOT 3D): Utamakan teras bersih 3/3 MDB (tidak lagi dirampas oleh Pelengkap +5 luar MDB)
            const lulusLaluanHot =
                penuhDalamMDB &&
                (dalamMDB || isZon2 || dariTerasBayangKeras || dalam4x4 || dalamTeras || dalamNota) &&
                (bilPair2DHidup >= 2 || padanDrawTindihan || dariTerasBayangKeras || (isZon2 && bilSilangNota >= 3));

            // LALUAN 2 (SOLID 3D — PENYELAMAT BAYANGAN & KONTINJENSI PELENGKAP +5)
            const lulusLaluanSolid =
                (lulusBayanganCermin || lulusKontinjensiDraw7 || dariTerasBayangKeras) &&
                (dalamBayang3x3 || dalamNotaBayang || dalamMDB || dalam4x4 || dalamTeras || bilHilang >= 1 || bilPair2DHidup >= 1 || padanDrawTindihan);

            if (!lulusLaluanHot && !lulusLaluanSolid) return;
            if (isSolo && !penuhDalamMDB && !(bilPetakMDB === 2 && adaPelengkapPlus5) && !dalamBayang3x3 && !dalamNotaBayang && !padanDrawTindihan) return;

            let skor = sumberBonus;

            // 1. MDB
            if (dalamMDB) skor += isSolo ? 9.5 : 6.0;
            if (penuhDalamMDB) skor += isSolo ? 7.5 : 4.5;

            // 2. Carta 4×4
            if (dalam4x4) skor += 5.2;

            // 3. Teras 3×3 & Carta Bayang +5
            if (dalamTeras) skor += isSolo ? 4.2 : 5.5;
            if (dalamBayang3x3) skor += 4.2;

            // 4. Carta ±7 & Bayangan ±7
            if (dalamNota) skor += isSolo ? 4.2 : 5.5;
            if (dalamNotaBayang) skor += 4.0;
            if (isZon2) {
                if (bilSilangNotaGrid === 3) skor += 7.5;
                else if (bilSilangNotaGrid === 2 && (adaPelengkapPlus5 || adaHilangNota)) skor += 6.0;
            }

            // 5. Carta Digit Unik & Auto-Bayang 6 Formula
            if (dalamDigitUnik) skor += 2.5;
            if (dariTerasBayangKeras) skor += penuhDalamMDB ? 5.5 : 4.0;

            // Bonus Segitiga 2D & Penyelamat Bayangan
            if (bilPair2DHidup === 3) skor += 6.0;
            else if (bilPair2DHidup === 2) skor += 3.5;
            if (jenisBayangCermin) skor += 3.0;
            if (adaPelengkapPlus5 && (dalamTeras || dalamBayang3x3 || dalam4x4 || dalamNota || bilPetakMDB === 2 || padanDrawTindihan)) {
                skor += 3.8;
            }

            // Bonus Draw -7
            if (padanDrawTindihan) {
                skor += penuhDalamMDB ? 6.5 : 5.0;
            } else if (drawPairTeras.some(p => norm.includes(p[0]) && norm.includes(p[1]))) {
                skor += 2.0;
            }

            // Bonus Missing & Kunci Tarikh
            let bonusKunci = 0;
            let bonusStreak = 0;
            digitArr.forEach(d => {
                if (setHilang.has(d)) skor += 2.5;
                if (streakHilang && streakHilang[Number(d)] >= 3) bonusStreak += 1.5;
                if (setKunciUtama.has(d)) bonusKunci += 2.2;
                else if (semuaKunci.has(d)) bonusKunci += 1.0;
            });
            skor += Math.min(bonusKunci, 4.5) + Math.min(bonusStreak, 3.0);
            if (lockStr && digitUnik.has(lockStr)) skor += 1.8;
            if (this.adaPasanganPlus5(norm)) skor += 1.8;

            if (paksi1D && digitUnik.has(String(paksi1D.paksi))) {
                if (paksi1D.digitRakanAktif.some(r => digitUnik.has(String(r)))) skor += 1.8;
            }

            const rekodSedia = petaCalon.get(norm);
            if (!rekodSedia || skor > rekodSedia.skor) {
                petaCalon.set(norm, {
                    nombor: norm,
                    norm,
                    skor: Number(skor.toFixed(2)),
                    isZon1,
                    isZon2,
                    lulusLaluanHot,
                    lulusLaluanSolid,
                    lulusKontinjensiDraw7,
                    dalamMDB,
                    penuhDalamMDB,
                    dalam4x4,
                    dalamBayang3x3,
                    dalamNota,
                    dalamNotaBayang,
                    dalamDigitUnik,
                    dariTerasBayangKeras,
                    padanDrawTindihan,
                    adaPelengkapPlus5,
                    jenisBayangCermin,
                    bilHilang,
                    bilPair2DHidup
                });
            }
        };

        // Sumber 1: Laluan terus daripada 6 carta aktif + Auto-Bayang 6 Formula
        setSambungMDB.forEach(c => daftarCalon(c, 3.0));
        setKotakTarikh3D.forEach(c => daftarCalon(c, 3.0));
        set4x4_3D.forEach(c => daftarCalon(c, 2.5));
        setTeras3x3.forEach(c => daftarCalon(c, 2.0));
        setBayang3x3.forEach(c => daftarCalon(c, 2.2));
        setNotaUtama.forEach(c => daftarCalon(c, 2.2));
        setNotaBayang.forEach(c => daftarCalon(c, 2.2));
        setDigitUnik3D.forEach(c => daftarCalon(c, 1.5));
        setTerasBayangKeras.forEach(c => daftarCalon(c, 3.2));

        // Sumber Silang Terus Zon 2: Persilangan (MDB ∩ C±7) tanpa Paksi Utama
        const irisMdbNotaTanpaPaksi = [...setDigitMDB].filter(d => d !== paksiStr && setDigitNotaGrid.has(d));
        const kolamZon2 = [...new Set([...irisMdbNotaTanpaPaksi, ...setPelengkapPlus5, ...setHilangNota])];
        if (kolamZon2.length >= 3) {
            this.janaKombinasi(kolamZon2, 3).forEach(komb => {
                daftarCalon(komb.join(''), 4.0);
            });
        }

        if (indukBayangan) {
            const dUnik = [...new Set(indukBayangan.split(''))];
            if (dUnik.length === 3) daftarCalon(dUnik.join(''), 2.2);
            else if (dUnik.length === 4) {
                for (let i = 0; i < 4; i++) {
                    daftarCalon(dUnik.filter((_, idx) => idx !== i).join(''), 1.8);
                }
            }
        }

        // Sumber 2: Penjanaan Dwi-Laluan daripada kesemua benih2D
        const calonPengikatC = [...new Set([
            ...setDigitMDB,
            ...setPelengkapPlus5,
            ...setHilang,
            ...setKunciUtama,
            ...setHilangNota
        ])];

        benih2D.forEach(p2 => {
            const a = Number(p2[0]);
            const b = Number(p2[1]);
            const bonusBenih = setDrawTindihan.has(p2) ? 3.0 : (setPairBayangMDB.has(p2) ? 2.5 : 1.5);
            calonPengikatC.forEach(cStr => {
                if (p2.includes(cStr)) return;
                const c = Number(cStr);
                const semakCermin = this.semakBayanganTerus(a, b, c, mirrorMode);
                daftarCalon(p2 + cStr, bonusBenih, { jenisBayang: semakCermin.jenis });
            });
        });

        const semuaSusun = Array.from(petaCalon.values()).sort((a, b) => b.skor - a.skor);

        // PEMBILANG ANTI-MONOPOLI GLOBAL (Maks 3 kali per digit merentasi kesemua 6 set 3D)
        const kiraanDigitGlobal = Array(10).fill(0);
        const sudahDipakaiGlobal = new Set();
        const kaunter3DGlobal = { bilPelengkap: 0, bilDraw7: 0 };

        // KONTINJENSI 3D: Hanya suntik ke Hot 3D jika ia penuh 3/3 MDB; jika bawa Pelengkap (+5), halakan ke Solid 3D
        const kontinjensiHotDraw7 = drawPairTindihan.length
            ? semuaSusun.find(x => x.padanDrawTindihan && x.lulusLaluanHot && x.penuhDalamMDB)
            : null;

        const hotZon1 = semuaSusun.filter(x => x.lulusLaluanHot && x.isZon1);
        const hotZon2 = semuaSusun.filter(x => x.lulusLaluanHot && x.isZon2);

        const pilihHotZ1 = this.tapisSlotPintar(hotZon1, 2, {
            hadBiasa: 2,
            lockDigit: lockDominan,
            hadLock: 2,
            hadKeras: 3,
            hadJurang: 10.0,
            maxPelengkapPlus5: 0,
            setPelengkapPlus5,
            slotWajibList: (kontinjensiHotDraw7 && kontinjensiHotDraw7.isZon1) ? [kontinjensiHotDraw7] : [],
            kiraanDigitSediaAda: kiraanDigitGlobal,
            sudahAdaGlobal: sudahDipakaiGlobal,
            kaunterGlobal: kaunter3DGlobal
        });

        const pilihHotZ2 = this.tapisSlotPintar(hotZon2, 2, {
            hadBiasa: 2,
            lockDigit: lockDominan,
            hadLock: 2,
            hadKeras: 3,
            hadJurang: 10.0,
            maxPelengkapPlus5: 0,
            setPelengkapPlus5,
            slotWajibList: (kontinjensiHotDraw7 && kontinjensiHotDraw7.isZon2) ? [kontinjensiHotDraw7] : [],
            kiraanDigitSediaAda: kiraanDigitGlobal,
            sudahAdaGlobal: sudahDipakaiGlobal,
            kaunterGlobal: kaunter3DGlobal
        });

        let hasil3DHot = [...pilihHotZ1, ...pilihHotZ2];
        if (hasil3DHot.length < 4) {
            const tambahHot = this.tapisSlotPintar(
                semuaSusun.filter(x => x.lulusLaluanHot),
                4 - hasil3DHot.length,
                {
                    hadBiasa: 2,
                    lockDigit: lockDominan,
                    hadLock: 3,
                    hadKeras: 3,
                    hadJurang: 10.0,
                    kiraanDigitSediaAda: kiraanDigitGlobal,
                    sudahAdaGlobal: sudahDipakaiGlobal,
                    kaunterGlobal: kaunter3DGlobal
                }
            );
            hasil3DHot = [...hasil3DHot, ...tambahHot];
        }
        hasil3DHot.sort((a, b) => b.skor - a.skor);

        // 2. SOLID 3D (2 Set Tajam = 1 Zon 1 + 1 Zon 2 + slot kontinjensi Draw -7 jika belum masuk Hot)
        const calonSolidSemua = semuaSusun
            .filter(x => !sudahDipakaiGlobal.has(x.norm) && x.lulusLaluanSolid)
            .map(x => ({ ...x, isSolidBayangan: true }));

        const sudahAdaDraw7DiHot = hasil3DHot.some(x => x.padanDrawTindihan);
        const kontinjensiSolidDraw7 = (!sudahAdaDraw7DiHot && drawPairTindihan.length)
            ? calonSolidSemua.find(x => x.padanDrawTindihan)
            : null;

        const solidZon1 = calonSolidSemua.filter(x => x.isZon1);
        const solidZon2 = calonSolidSemua.filter(x => x.isZon2);

        const pilihSolidZ1 = this.tapisSlotPintar(solidZon1, 1, {
            hadBiasa: 3,
            lockDigit: lockDominan,
            hadLock: 3,
            hadKeras: 3,
            hadJurang: 10.0,
            slotWajibList: (kontinjensiSolidDraw7 && kontinjensiSolidDraw7.isZon1) ? [kontinjensiSolidDraw7] : [],
            kiraanDigitSediaAda: kiraanDigitGlobal,
            sudahAdaGlobal: sudahDipakaiGlobal,
            kaunterGlobal: kaunter3DGlobal
        });

        const pilihSolidZ2 = this.tapisSlotPintar(solidZon2, 1, {
            hadBiasa: 3,
            lockDigit: lockDominan,
            hadLock: 3,
            hadKeras: 3,
            hadJurang: 10.0,
            slotWajibList: (kontinjensiSolidDraw7 && kontinjensiSolidDraw7.isZon2) ? [kontinjensiSolidDraw7] : [],
            kiraanDigitSediaAda: kiraanDigitGlobal,
            sudahAdaGlobal: sudahDipakaiGlobal,
            kaunterGlobal: kaunter3DGlobal
        });

        let hasil3DNormal = [...pilihSolidZ1, ...pilihSolidZ2];
        if (hasil3DNormal.length < 2) {
            const tambahSolid = this.tapisSlotPintar(
                calonSolidSemua.length ? calonSolidSemua : semuaSusun,
                2 - hasil3DNormal.length,
                {
                    hadBiasa: 3,
                    lockDigit: lockDominan,
                    hadLock: 3,
                    hadKeras: 4,
                    hadJurang: 10.0,
                    kiraanDigitSediaAda: kiraanDigitGlobal,
                    sudahAdaGlobal: sudahDipakaiGlobal,
                    kaunterGlobal: kaunter3DGlobal
                }
            );
            hasil3DNormal = [...hasil3DNormal, ...tambahSolid];
        }
        hasil3DNormal.sort((a, b) => b.skor - a.skor);

        return { hasil3DHot, hasil3DNormal, setIsyaratKembar3D };
    }

    // 20. FULL SET 4D v4.3.2 (41 Pola O/T/Y/Z/H + Anti-Ulang ↻ + maxDraw7: 1 + Pelengkap Global + slice 150)
    susun4D(
        operatorMode, tarikhObj, hasil3DHot, hasil3DNormal, hasil2D,
        missing, streakHilang, lockDominan, kunciUtama, kunciSekunder, jawa, bazi, m4x4,
        kotak4x4, m3x3Teras, m3x3Bayangan, matriksTarikh, kotakTarikh, cartaDigitUnik, paksi1D, modHari,
        cartaNota = null, enableCermin = true, drawMinus7 = null,
        mirrorMode = "INDEX_PLUS5", indukBayangan = null,
        enableHeatTegak = true, matriksKedudukan = null, heatPairsMap = null,
        setRekodSudahKeluar = new Set(), bayangKeras = null
    ) {
        const peta4D = new Map();
        const isSolo = modHari.isSoloGD;
        const paksiStr = String(matriksTarikh.pusat);

        const semuaKunci = new Set([...kunciUtama, ...kunciSekunder].map(String));
        const setHilang = new Set(missing.map(String));
        const setKunciUtama = new Set(kunciUtama.map(String));
        const setDigitMDB = new Set((matriksTarikh?.grid || []).flat().map(String));
        const setPelengkapPlus5 = new Set((matriksTarikh?.pelengkapPlus5 || []).map(String));
        const setDigitTeras = new Set((m3x3Teras || []).flat().map(String));
        const setDigitBayang = m3x3Bayangan ? new Set(m3x3Bayangan.flat().map(String)) : new Set();
        const setKotakTarikh = kotakTarikh ? kotakTarikh.setKotakTarikh : new Set();
        const petaPolaMDB = kotakTarikh && kotakTarikh.petaPolaMDB ? kotakTarikh.petaPolaMDB : new Map();
        const setKotak4x4Jambatan = kotak4x4 ? kotak4x4.setKotakJambatanMDB : new Set();
        const setKotak4x4Semua = kotak4x4 ? kotak4x4.setKotakSemua : new Set();
        const setKotakDigitUnik = cartaDigitUnik ? cartaDigitUnik.setKotak4D : new Set();
        const pairBayangMDBList = bayangKeras ? [...bayangKeras.pairBayangMDB, ...bayangKeras.pairKonsensusMDB] : [];

        const setNotaUtama = cartaNota ? new Set(cartaNota.gridUtama.flat().map(String)) : null;
        const setNotaBayangan = (cartaNota && enableCermin)
            ? new Set(cartaNota.gridBayangan.flat().map(String))
            : null;
        const setHilangNota = cartaNota ? new Set(cartaNota.hilangUtama.map(String)) : new Set();

        const drawPairTindihan = drawMinus7 ? drawMinus7.pairTindihan : [];
        const drawPairTeras = drawMinus7 ? drawMinus7.pairTeras : [];

        const hari = tarikhObj.getDay();
        const semakNisbahToto = (str4) => {
            let ganjil = 0;
            str4.split('').forEach(ch => { if (Number(ch) % 2 !== 0) ganjil++; });
            if (hari === 6) return ganjil === 2 || ganjil === 3;
            return ganjil >= 1 && ganjil <= 3;
        };

        const daftar4D = (str4, bonusAsal = 0, jenisPengikatD = "") => {
            if (!str4 || str4.length !== 4) return;
            const norm = str4.split('').sort().join('');
            if (operatorMode === "TOTO" && !semakNisbahToto(norm)) return;

            const digitArr = norm.split('');
            const digitUnik = new Set(digitArr);
            if (digitUnik.size < 4) return;

            const padanMDB = digitArr.filter(ch => setDigitMDB.has(ch)).length;
            const adaPelengkapPlus5 = digitArr.some(ch => setPelengkapPlus5.has(ch));

            // Wajib 4/4 MDB atau 3/4 MDB + Pelengkap (+5)
            if (padanMDB < 3) return;
            if (padanMDB === 3 && !adaPelengkapPlus5) return;

            const adaPaksiMDB = digitUnik.has(paksiStr);
            const padanUtamaNota = setNotaUtama ? digitArr.filter(ch => setNotaUtama.has(ch)).length : 0;
            const padanNotaBayang = setNotaBayangan ? digitArr.filter(ch => setNotaBayangan.has(ch)).length : 0;
            const adaHilangNota = digitArr.some(ch => setHilangNota.has(ch));

            let padanDrawTindihan = false;
            if (drawPairTindihan.length > 0) {
                for (const p of drawPairTindihan) {
                    if (norm.includes(p[0]) && norm.includes(p[1])) {
                        padanDrawTindihan = true;
                        break;
                    }
                }
            }

            const padanBayangMDB = pairBayangMDBList.some(p => norm.includes(p[0]) && norm.includes(p[1]));

            // === ANTI-ULANG BERSYARAT (BUKA KUNCI JIKA HIDUP DALAM MDB / POLA HARI INI) ===
            const isUlangRekod = setRekodSudahKeluar.has(norm);
            const infoPolaMDB = petaPolaMDB.get(norm) || null;
            const dariKotakTarikh = setKotakTarikh.has(norm);
            const dariPolaMDB = Boolean(infoPolaMDB);
            const dariKotak4x4 = setKotak4x4Jambatan.has(norm) || setKotak4x4Semua.has(norm);
            const padanHot3D = hasil3DHot.some(h3 => h3.norm.split('').every(ch => norm.includes(ch)));
            const padanSolid3D = hasil3DNormal.some(s3 => s3.norm.split('').every(ch => norm.includes(ch)));

            const lulusUlangMDB =
                (padanMDB === 4 || (padanMDB === 3 && adaPelengkapPlus5)) &&
                (dariPolaMDB || padanDrawTindihan || padanHot3D || padanSolid3D || dariKotak4x4 || padanUtamaNota >= 3);

            if (isUlangRekod && !lulusUlangMDB) return;

            // Zon 2: Silang MDB × Carta ±7 Tanpa Paksi Utama
            const isZon2 = !adaPaksiMDB && (
                padanUtamaNota >= 3 ||
                padanNotaBayang >= 3 ||
                (padanUtamaNota >= 2 && adaHilangNota) ||
                padanDrawTindihan ||
                padanBayangMDB
            );
            const isZon1 = !isZon2;

            let skor = bonusAsal;

            // 1. Keutamaan MDB & Skor Bertingkat 41 Pola Geometri O, T, Y, Z, H (+ E*)
            if (padanMDB === 4) {
                skor += isSolo ? 9.5 : 6.0;
            } else if (adaPelengkapPlus5 && (isZon2 || padanDrawTindihan || dariPolaMDB)) {
                skor += 5.5;
            } else if (adaPelengkapPlus5) {
                skor += 3.0;
            }

            if (infoPolaMDB) {
                const skorPolaMap = { O: 5.8, T: 4.5, Z: 4.5, Y: 4.0, H: 3.8 };
                let bonusPola = skorPolaMap[infoPolaMDB.jenis] || 3.8;
                if (infoPolaMDB.isBayangPaksi) bonusPola -= 0.5;
                skor += bonusPola;
            }

            // 2. Carta 4×4 Sejarah Matrix
            if (setKotak4x4Jambatan.has(norm)) skor += 5.5;
            else if (setKotak4x4Semua.has(norm)) skor += 3.2;

            // 3. Teras 3×3 & Carta Bayang +5
            const padanTeras = digitArr.filter(ch => setDigitTeras.has(ch)).length;
            const padanBayang = m3x3Bayangan ? digitArr.filter(ch => setDigitBayang.has(ch)).length : 0;
            if (padanTeras === 4) skor += isSolo ? 3.5 : 5.0;
            if (padanBayang === 4) skor += 3.5;

            // 4. Carta ±7 & Bayangan ±7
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

            // 5. Carta Digit Unik & Auto-Bayang 6 Formula
            const dariDigitUnik = setKotakDigitUnik.has(norm);
            if (dariDigitUnik) skor += 3.8;
            if (padanBayangMDB && padanMDB === 4) skor += 4.5;

            // Pengesahan Teras 6 Set 3D (4 Hot + 2 Solid)
            hasil3DHot.forEach((h3, i) => {
                if (h3.norm.split('').every(ch => norm.includes(ch))) {
                    skor += (4 - i) * 1.8 + 6.0;
                }
            });
            hasil3DNormal.forEach((s3) => {
                if (s3.norm.split('').every(ch => norm.includes(ch))) {
                    skor += 5.5;
                }
            });

            // Missing & Kunci Tarikh
            let bilHilang = 0;
            let bonusKunci = 0;
            let bonusStreak = 0;
            digitUnik.forEach(d => {
                if (setHilang.has(d)) {
                    skor += 2.8;
                    bilHilang++;
                }
                if (streakHilang && streakHilang[Number(d)] >= 3) bonusStreak += 1.5;
                if (setKunciUtama.has(d)) bonusKunci += 2.0;
                else if (semuaKunci.has(d)) bonusKunci += 1.0;
            });
            skor += Math.min(bonusKunci, 5.0) + Math.min(bonusStreak, 3.0);
            if (norm.includes(String(lockDominan))) skor += 2.0;
            if (bilHilang >= 2) skor += 1.8;

            // Pasangan Bayangan Dalaman (+5 & Cermin 9)
            const bilPlus5 = this.kiraPasanganPlus5(norm);
            const punyaPlus5 = bilPlus5 >= 1;
            const punyaCermin9 = this.adaPasanganCermin9(norm);
            if (punyaPlus5) {
                skor += 2.8;
                if (bilPlus5 >= 2) skor += 1.4;
            } else if (punyaCermin9) {
                skor += 1.8;
            }

            if (paksi1D && digitUnik.has(String(paksi1D.paksi))) {
                if (paksi1D.digitRakanAktif.some(r => digitUnik.has(String(r)))) skor += 1.8;
            }

            // Formula Draw -7 (Dilaras seimbang — had keras maxDraw7: 1 di bawah)
            if (padanDrawTindihan) {
                skor += isZon1 ? 6.5 : 5.5;
            } else if (drawPairTeras.length > 0 && drawPairTeras.some(p => norm.includes(p[0]) && norm.includes(p[1]))) {
                skor += 2.0;
            }

            // Penalti lembut ulangan (0 penalti jika disahkan Pola Geometri MDB atau Draw -7 ⚡)
            if (isUlangRekod && !dariPolaMDB && !padanDrawTindihan) {
                skor -= 3.5;
            }

            const jumlahDigit = digitArr.reduce((acc, ch) => acc + Number(ch), 0);

            const rekod = peta4D.get(norm);
            if (!rekod || skor > rekod.skor) {
                peta4D.set(norm, {
                    nombor: norm,
                    skor: Number(skor.toFixed(2)),
                    isZon1,
                    isZon2,
                    jumlahDigit,
                    padanDrawTindihan,
                    adaBayanganDalaman: punyaPlus5,
                    dariKotak4x4,
                    dariKotakTarikh,
                    dariPolaMDB,
                    polaMDB: infoPolaMDB ? infoPolaMDB.label : "",
                    dariDigitUnik,
                    adaPelengkapPlus5,
                    isUlangRekod,
                    jenisPengikatD: jenisPengikatD || (rekod ? rekod.jenisPengikatD : "")
                });
            }
        };

        // 1. Lengkapkan 6 Teras 3D kepada Full 4D
        const semua6Teras3D = [...hasil3DHot, ...hasil3DNormal];
        semua6Teras3D.forEach((item3, idx) => {
            const bonus3 = idx < 4 ? 6.0 : 5.5;
            const terasStr = item3.norm;
            const digitTeras = terasStr.split('').map(Number);

            digitTeras.forEach(d => {
                const bayangAktif = String(this.bayanganDigit(d, mirrorMode));
                const bayangPlus5 = String(this.indeksPlus5(d));
                const mistikLama = String(this.MIRROR_MAPS.MISTIK_LAMA.map[d]);
                const mistikBaru = String(this.MIRROR_MAPS.MISTIK_BARU.map[d]);
                const cermin9 = String(this.MIRROR_MAPS.CERMIN_9.map[d]);
                const loShu = String(this.MIRROR_MAPS.CERMIN_10_LOSHU.map[d]);

                if (!terasStr.includes(bayangAktif)) daftar4D(terasStr + bayangAktif, bonus3 + 2.0, "Bayangan Aktif");
                if (!terasStr.includes(bayangPlus5)) daftar4D(terasStr + bayangPlus5, bonus3 + 2.0, "Bayangan +5");
                if (!terasStr.includes(mistikLama)) daftar4D(terasStr + mistikLama, bonus3 + 1.5, "Mistik Lama");
                if (!terasStr.includes(mistikBaru)) daftar4D(terasStr + mistikBaru, bonus3 + 1.5, "Mistik Baru");
                if (!terasStr.includes(cermin9)) daftar4D(terasStr + cermin9, bonus3 + 1.5, "Cermin 9");
                if (!terasStr.includes(loShu)) daftar4D(terasStr + loShu, bonus3 + 1.5, "Lo Shu");
            });

            [...missing, ...(matriksTarikh?.pelengkapPlus5 || []), ...(cartaNota?.hilangUtama || [])].forEach(m => {
                const mStr = String(m);
                if (!terasStr.includes(mStr)) {
                    daftar4D(terasStr + mStr, bonus3 + 2.5, "Missing / Hilang ±7");
                }
            });
        });

        // 2. Kontinjensi Terus Draw -7 (⚡)
        if (drawPairTindihan.length > 0) {
            const kolamPengikatDraw7 = [...new Set([
                ...setDigitMDB,
                ...setHilang,
                ...setHilangNota
            ])];
            drawPairTindihan.forEach(pair => {
                const bakiDigit = kolamPengikatDraw7.filter(d => !pair.includes(d));
                if (bakiDigit.length >= 2) {
                    this.janaKombinasi(bakiDigit, 2).forEach(komb2 => {
                        daftar4D(pair + komb2.join(''), 5.0, "Kontinjensi Draw -7 ⚡");
                    });
                }
            });
        }

        // 3. Penjanaan Silang Terus Zon 2: Persilangan (MDB ∩ C±7) Tanpa Paksi Utama
        if (setNotaUtama) {
            const irisMdbNotaTanpaPaksi = [...setDigitMDB].filter(d => d !== paksiStr && setNotaUtama.has(d));
            if (irisMdbNotaTanpaPaksi.length >= 4) {
                this.janaKombinasi(irisMdbNotaTanpaPaksi, 4).forEach(komb => {
                    daftar4D(komb.join(''), 6.5, "Silang Penuh MDB × C±7");
                });
            }
            if (irisMdbNotaTanpaPaksi.length >= 3) {
                const pengikatLuar = [...new Set([...setPelengkapPlus5, ...setHilangNota])];
                this.janaKombinasi(irisMdbNotaTanpaPaksi, 3).forEach(komb3 => {
                    const base3 = komb3.join('');
                    pengikatLuar.forEach(dLuar => {
                        if (!base3.includes(dLuar)) {
                            daftar4D(base3 + dLuar, 5.5, "Silang MDB×C±7 + Pelengkap/Hilang");
                        }
                    });
                });
            }
        }

        // 4. Suntik Kesemua 41 Pola Geometri MDB (O, T, Y, Z, H + versi Pelengkap E*)
        if (kotakTarikh && kotakTarikh.pola4D) {
            kotakTarikh.pola4D.forEach(p => {
                const bonusAsal = p.jenis === "O" ? 5.2 : (p.jenis === "T" || p.jenis === "Z" ? 4.4 : 4.0);
                daftar4D(p.nombor, bonusAsal, `Pola MDB ${p.label}`);
            });
        }

        if (kotak4x4 && kotak4x4.kotak4D) {
            kotak4x4.kotak4D.forEach(k => daftar4D(k.nombor, k.isJambatan ? 5.0 : 3.0, "Kotak 4×4"));
        }
        if (cartaDigitUnik && cartaDigitUnik.setKotak4D) {
            cartaDigitUnik.setKotak4D.forEach(normBox => daftar4D(normBox, 3.5, "Carta Unik"));
        }

        // 5. Semak Semula Rekod Ulangan Yang Masih Aktif Dalam MDB Hari Ini
        setRekodSudahKeluar.forEach(normLama => {
            if (normLama.length === 4 && new Set(normLama.split('')).size === 4) {
                daftar4D(normLama, 2.5, "Ulang Aktif MDB ↻");
            }
        });

        // Luaskan kolam calon kepada slice(0, 150) supaya hadKeras: 3 tidak lagi pecah atau tarik calon lemah
        const semua4D = Array.from(peta4D.values()).sort((a, b) => b.skor - a.skor);
        const topDraw7 = semua4D.filter(x => x.padanDrawTindihan).slice(0, 15);
        const setTop150 = new Set(semua4D.slice(0, 150).map(x => x.nombor));
        let senaraiCalon = [
            ...semua4D.slice(0, 150),
            ...topDraw7.filter(x => !setTop150.has(x.nombor))
        ];

        if (enableHeatTegak && matriksKedudukan) {
            senaraiCalon = senaraiCalon.map(item => {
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

        // Pembahagian Seimbang Global: 2 Zon 1 + 3 Zon 2 | maxDraw7: 1 | maxPelengkapPlus5: 2 | hadKeras: 3
        const kiraanDigit4D = Array(10).fill(0);
        const sudahAda4D = new Set();
        const kaunter4DGlobal = { bilPelengkap: 0, bilDraw7: 0 };

        const kontinjensi4DDraw7 = drawPairTindihan.length
            ? senaraiCalon.find(x => x.padanDrawTindihan)
            : null;

        const pilih4DZ1 = this.tapisSlotPintar(
            senaraiCalon.filter(x => x.isZon1),
            2,
            {
                hadBiasa: 2,
                lockDigit: lockDominan,
                hadLock: 2,
                hadKeras: 3,
                hadJurang: 14.0,
                maxPelengkapPlus5: 2,
                maxDraw7: 1,
                setPelengkapPlus5,
                slotWajibList: (kontinjensi4DDraw7 && kontinjensi4DDraw7.isZon1) ? [kontinjensi4DDraw7] : [],
                kiraanDigitSediaAda: kiraanDigit4D,
                sudahAdaGlobal: sudahAda4D,
                kaunterGlobal: kaunter4DGlobal
            }
        );

        const pilih4DZ2 = this.tapisSlotPintar(
            senaraiCalon.filter(x => x.isZon2),
            3,
            {
                hadBiasa: 2,
                lockDigit: lockDominan,
                hadLock: 3,
                hadKeras: 3,
                hadJurang: 14.0,
                maxPelengkapPlus5: 2,
                maxDraw7: 1,
                setPelengkapPlus5,
                slotWajibList: (kontinjensi4DDraw7 && kontinjensi4DDraw7.isZon2) ? [kontinjensi4DDraw7] : [],
                kiraanDigitSediaAda: kiraanDigit4D,
                sudahAdaGlobal: sudahAda4D,
                kaunterGlobal: kaunter4DGlobal
            }
        );

        let hasilGabung = [...pilih4DZ1, ...pilih4DZ2];
        if (hasilGabung.length < 5) {
            const tambahBaki = this.tapisSlotPintar(
                senaraiCalon,
                5 - hasilGabung.length,
                {
                    hadBiasa: 2,
                    lockDigit: lockDominan,
                    hadLock: 3,
                    hadKeras: 3,
                    hadJurang: 14.0,
                    maxPelengkapPlus5: 2,
                    maxDraw7: 1,
                    setPelengkapPlus5,
                    kiraanDigitSediaAda: kiraanDigit4D,
                    sudahAdaGlobal: sudahAda4D,
                    kaunterGlobal: kaunter4DGlobal
                }
            );
            hasilGabung = [...hasilGabung, ...tambahBaki];
        }

        return hasilGabung.sort((a, b) => b.skor - a.skor);
    }

    // 20B. Penjanaan 4D Kembar Pelindung v4.3.2 (Terima Isyarat Kembar 3D + Wajib Digit Kembar Berbeza)
    susun4DKembar(
        operatorMode, hasil3DHot, hasil3DNormal, missing, streakHilang, lockDominan,
        kunciUtama, bazi, m4x4, matriksTarikh, modHari, m3x3Teras, m3x3Bayangan, cartaNota,
        enableCermin, drawMinus7, enableHeatTegak, matriksKedudukan, heatPairsMap,
        setIsyaratKembar3D = new Set()
    ) {
        const petaKembar = new Map();
        const setHilang = new Set(missing.map(String));
        const setKunciUtama = new Set(kunciUtama.map(String));
        const setBazi = new Set((bazi?.digit || []).map(String));
        const setPelengkapPlus5 = new Set((matriksTarikh?.pelengkapPlus5 || []).map(String));
        const setDigitMDB = new Set((matriksTarikh?.grid || []).flat().map(String));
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

        const semua3D = [...hasil3DHot, ...hasil3DNormal];
        semua3D.forEach((item3, idx) => {
            const dUnik = [...new Set(item3.norm.split(''))];
            if (dUnik.length !== 3) return;

            const penuhMDB = dUnik.every(d => setDigitMDB.has(d));

            dUnik.forEach(dup => {
                const norm = (item3.norm + dup).split('').sort().join('');
                let skor = item3.skor * 0.65 + (idx < 4 ? 6.5 : 4.5);
                if (penuhMDB) skor += 4.5;

                const sebabKembar = [];
                if (setIsyaratKembar3D && setIsyaratKembar3D.has(dup)) { skor += 4.0; sebabKembar.push("Ulang 3D"); }
                if (setHilang.has(dup)) { skor += 3.5; sebabKembar.push("Missing"); }
                if (dup === lockStr) { skor += 3.0; sebabKembar.push("Lock"); }
                if (setKunciUtama.has(dup)) { skor += 3.0; sebabKembar.push("Kunci"); }
                if (setBazi.has(dup)) { skor += 2.5; sebabKembar.push("BaZi"); }
                if (setPelengkapPlus5.has(dup)) { skor += 3.5; sebabKembar.push("Pelengkap +5"); }
                if (streakHilang && streakHilang[Number(dup)] >= 3) { skor += 2.0; sebabKembar.push("Streak"); }
                if (setUlangCarta.has(dup)) { skor += 3.5; sebabKembar.push("Ulang Carta"); }
                if (setUlangDraw.has(dup)) { skor += 3.5; sebabKembar.push("Ulang Draw"); }

                const pairKembar = dup + dup;
                if (heatPairsMap && heatPairsMap.has(pairKembar)) {
                    const freq = heatPairsMap.get(pairKembar);
                    skor += freq >= 40 ? 5.0 : 2.5;
                    sebabKembar.push(`Heat ${pairKembar}`);
                }

                const punyaPlus5 = this.adaPasanganPlus5(norm);
                if (punyaPlus5) skor += 2.5;

                let padanDrawTindihan = false;
                for (const p of drawPairTindihan) {
                    if (norm.includes(p[0]) && norm.includes(p[1])) {
                        skor += 6.0;
                        padanDrawTindihan = true;
                        break;
                    }
                }

                const jumlahDigit = norm.split('').reduce((acc, ch) => acc + Number(ch), 0);

                const rekod = petaKembar.get(norm);
                if (!rekod || skor > rekod.skor) {
                    petaKembar.set(norm, {
                        nombor: norm,
                        skor: Number(skor.toFixed(2)),
                        isZon1: item3.isZon1,
                        isZon2: item3.isZon2,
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
            .slice(0, 24);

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

        // 1 Kembar Zon 1 + 1 Kembar Zon 2 — WAJIB digitKembar & terasAsal berbeza
        const hasilTop2 = [];
        const terasDipakai = new Set();
        const kembarDipakai = new Set();

        const kembarZ1 = senaraiKembar.find(x => x.isZon1);
        if (kembarZ1) {
            hasilTop2.push(kembarZ1);
            terasDipakai.add(kembarZ1.terasAsal);
            kembarDipakai.add(kembarZ1.digitKembar);
        }

        const kembarZ2 = senaraiKembar.find(
            x => x.isZon2 && !terasDipakai.has(x.terasAsal) && !kembarDipakai.has(x.digitKembar)
        ) || senaraiKembar.find(
            x => x.isZon2 && !terasDipakai.has(x.terasAsal)
        );
        if (kembarZ2) {
            hasilTop2.push(kembarZ2);
            terasDipakai.add(kembarZ2.terasAsal);
            kembarDipakai.add(kembarZ2.digitKembar);
        }

        for (const item of senaraiKembar) {
            if (hasilTop2.length >= 2) break;
            if (terasDipakai.has(item.terasAsal) || kembarDipakai.has(item.digitKembar)) continue;
            hasilTop2.push(item);
            terasDipakai.add(item.terasAsal);
            kembarDipakai.add(item.digitKembar);
        }

        return hasilTop2;
    }

    // 21. Fungsi Induk jana()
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
        const matriksKedudukan = enableHeatTegak
            ? this.binaMatriksKedudukan(bersihInduk, historyArr, operatorMode)
            : null;

        const jawa = this.dapatkanKalendarJawa(tarikhObj);
        const bazi = this.dapatkanElemenBazi(tarikhObj);
        const { utama: kunciUtama, sekunder: kunciSekunder } = this.kiraKunciTarikhUtamaSekunder(tarikhObj);

        // CARTA MDB + 41 Pola Geometri O, T, Y, Z, H (+ Pelengkap E*)
        const matriksTarikh = this.binaMatriksTarikh(tarikhObj);
        const paksi1D = this.analisisPaksi1D(matriksTarikh);
        const kotakTarikh = this.ekstrakKotakTarikh(matriksTarikh.grid, matriksTarikh.pelengkapPlus5);

        // CARTA ±7 & Carta Digit Unik
        const cartaNota = enableCartaPlusMinus7 ? this.binaCartaPlusMinus7(tarikhObj, mirrorMode) : null;
        const cartaDigitUnik = this.binaCartaDigitUnikGD(tarikhObj, drawEfektif);
        const drawMinus7 = enableDrawMinus7 ? this.kiraFormulaDrawMinus7(drawEfektif) : null;

        // AUTO-BAYANG 2D KERAS -> MDB (6 Formula 3 Lapisan)
        const bayangKeras = (enableCermin && drawMinus7 && drawMinus7.pairTindihan.length > 0)
            ? this.kembangBayang2DKeras(drawMinus7.pairTindihan, matriksTarikh, mirrorMode)
            : null;

        // Ekstrak Podium Missing & Streak daripada sejarah
        const { senaraiPodium, missing, streakHilang, tekananTinggi, lockDominan } = this.kesanNomborKunciLock(
            bersihInduk, historyArr, kunciUtama, bazi, matriksTarikh, cartaNota, enableCermin
        );

        // CARTA 4×4 Sejarah Matrix
        const info4x4 = this.binaCarta4x4SejarahMatrix(
            cartaDigitUnik, matriksTarikh, missing, streakHilang, kunciUtama, bazi, mirrorMode
        );
        const m4x4 = info4x4.grid;
        const kotak4x4 = this.ekstrakKotak4x4(m4x4);

        // TERAS 3×3 & CARTA BAYANG +5
        const { grid: m3x3Teras, bayangan: m3x3BayanganMentah } = this.binaTeras3x3(
            bersihInduk, jawa, bazi, kunciUtama, mirrorMode
        );
        const m3x3Bayangan = enableCermin ? m3x3BayanganMentah : null;

        // Trajektori Vektor Podium
        const vektor2D = this.kiraVektorKoordinatGD(bersihInduk, historyArr, enableCermin, mirrorMode);

        // Set iBox rekod terkini (15 rekod podium terakhir) untuk tapisan Anti-Ulang Bersyarat
        const setRekodSudahKeluar = new Set(
            [bersihInduk, ...historyArr.slice(0, 14)].map(s => s.split('').sort().join(''))
        );

        // Penjanaan 2D -> 3D -> Full 4D
        const hasil2D = this.jana2D(
            vektor2D, missing, streakHilang, kunciUtama, kunciSekunder,
            matriksTarikh, m4x4, paksi1D, modHari, cartaNota, enableCermin, drawMinus7, heatPairsMap, cartaDigitUnik, bayangKeras
        );

        const { hasil3DHot, hasil3DNormal, setIsyaratKembar3D } = this.susun3D(
            matriksTarikh,
            kotakTarikh,
            m4x4,
            kotak4x4,
            m3x3Teras,
            m3x3Bayangan,
            cartaNota,
            cartaDigitUnik,
            hasil2D,
            missing,
            streakHilang,
            lockDominan,
            kunciUtama,
            kunciSekunder,
            paksi1D,
            modHari,
            enableCermin,
            mirrorMode,
            drawMinus7,
            heatPairsMap,
            indukBayangan,
            bayangKeras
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
            cartaDigitUnik,
            paksi1D,
            modHari,
            cartaNota,
            enableCermin,
            drawMinus7,
            mirrorMode,
            indukBayangan,
            enableHeatTegak,
            matriksKedudukan,
            heatPairsMap,
            setRekodSudahKeluar,
            bayangKeras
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
            heatPairsMap,
            setIsyaratKembar3D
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
            bayangKeras,
            jawa,
            bazi,
            kunciUtama,
            kunciSekunder,
            missing,
            streakHilang,
            tekananTinggi,
            lockDominan,
            info4x4,
            m4x4,
            m3x3Teras,
            m3x3Bayangan,
            cartaDigitUnik,
            matriksTarikh,
            cartaNota,
            hasil2D,
            hasil3DHot,
            hasil3DNormal,
            hasil4D,
            hasil4DKembar,
            pod: {
                duaD: hasil2D.slice(0, 3).map(x => x.nombor),
                tigaD: [
                    ...hasil3DHot.slice(0, 3).map(x => x.nombor),
                    ...(hasil3DNormal[0] ? [hasil3DNormal[0].nombor] : [])
                ],
                empatD: hasil4D.length
                    ? (hasil4D[0].tegak ? `${hasil4D[0].nombor} (Tegak: ${hasil4D[0].tegak})` : hasil4D[0].nombor)
                    : "-",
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

function salinObj(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function formatTarikhISO(tarikhObj) {
    const yyyy = tarikhObj.getFullYear();
    const mm = String(tarikhObj.getMonth() + 1).padStart(2, '0');
    const dd = String(tarikhObj.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

function selarasRekodTarikhOperator(opData, lalaiData) {
    const hasil = {
        ...salinObj(lalaiData),
        ...(opData || {})
    };

    if (!hasil.rekodTarikh || typeof hasil.rekodTarikh !== "object") {
        hasil.rekodTarikh = salinObj(lalaiData.rekodTarikh || {});
    } else if (lalaiData.rekodTarikh) {
        // Pastikan rekod rasmi 17/12 & 18/12 sentiasa lengkap dan tepat
        for (const [k, v] of Object.entries(lalaiData.rekodTarikh)) {
            if (!hasil.rekodTarikh[k] || k === "2026-12-17" || k === "2026-12-18") {
                hasil.rekodTarikh[k] = [...v];
            }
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

// Auto-sembunyi keputusan podium tarikh terpilih (backtest) & pulih semula apabila kembali ke tarikh tersebut/selepasnya
function selarasSejarahIkutTarikh(opTarget = operatorSemasa) {
    const rec = simpanan.dataOperator[opTarget];
    if (!rec || !rec.rekodTarikh) return null;

    const tarikhObj = enjin.parseTarikh(document.getElementById("drawDate").value);
    const isoDipilih = formatTarikhISO(tarikhObj);
    const semuaTarikh = Object.keys(rec.rekodTarikh).sort((a, b) => b.localeCompare(a));

    if (semuaTarikh.length === 0) return null;

    const layakSebelum = [];
    const setDisembunyikan = new Set();
    let bilTarikhSembunyi = 0;

    semuaTarikh.forEach(tKey => {
        const list = rec.rekodTarikh[tKey] || [];
        if (tKey < isoDipilih) {
            layakSebelum.push(...list);
        } else {
            bilTarikhSembunyi++;
            list.forEach(n => setDisembunyikan.add(n));
        }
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
    const yyyy = tarikhObj.getFullYear();

    if (bilTarikhSembunyi > 0) {
        return `Backtest ${dd}/${mm}/${yyyy}: ${bilTarikhSembunyi} hari podium disembunyikan`;
    }
    return `Tarikh ${dd}/${mm}/${yyyy}: Semua rekod podium dipulihkan`;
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

    const notaTarikh = selarasSejarahIkutTarikh(op);
    kemasKiniBadgeSimpanan(notaTarikh);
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

// Bina semula sejarah secara bersih bila menimpa tarikh sama (tiada lagi nombor "hantu")
function rekodPodiumBaru() {
    const p1 = document.getElementById("baru1st").value.replace(/\D/g, "");
    const p2 = document.getElementById("baru2nd").value.replace(/\D/g, "");
    const p3 = document.getElementById("baru3rd").value.replace(/\D/g, "");

    if (p1.length !== 4) {
        alert("Sila masukkan sekurang-kurangnya 1st Prize 4 digit (cth: 1498).");
        return;
    }
    if ((p2 && p2.length !== 4) || (p3 && p3.length !== 4)) {
        alert("2nd dan 3rd Prize mestilah tepat 4 digit jika diisi.");
        return;
    }

    const tarikhObj = enjin.parseTarikh(document.getElementById("drawDate").value);
    const isoTarikh = formatTarikhISO(tarikhObj);
    const rec = simpanan.dataOperator[operatorSemasa];
    const entriHariIni = [p1, ...(p2 ? [p2] : []), ...(p3 ? [p3] : [])];

    if (rec) {
        if (!rec.rekodTarikh || typeof rec.rekodTarikh !== "object") rec.rekodTarikh = {};
        const entriLamaTarikhIni = Array.isArray(rec.rekodTarikh[isoTarikh]) ? rec.rekodTarikh[isoTarikh] : [];
        rec.rekodTarikh[isoTarikh] = entriHariIni;

        const setBuang = new Set([...entriLamaTarikhIni, ...entriHariIni]);
        rec.sejarahAsas = (rec.sejarahAsas || []).filter(n => !setBuang.has(n));

        const semuaTarikh = Object.keys(rec.rekodTarikh).sort((a, b) => b.localeCompare(a));
        const gabungan = [];
        semuaTarikh.forEach(tKey => {
            if (tKey <= isoTarikh) {
                gabungan.push(...(rec.rekodTarikh[tKey] || []));
            }
        });
        gabungan.push(...(rec.sejarahAsas || []));

        if (gabungan.length > 0) {
            document.getElementById("noInduk").value = gabungan[0];
            document.getElementById("historyInput").value = gabungan.slice(1, 120).join("\n");
        }
    }

    document.getElementById("baru1st").value = "";
    document.getElementById("baru2nd").value = "";
    document.getElementById("baru3rd").value = "";

    const dd = String(tarikhObj.getDate()).padStart(2, '0');
    const mm = String(tarikhObj.getMonth() + 1).padStart(2, '0');
    const yyyy = tarikhObj.getFullYear();

    simpanBorangKeMemori(operatorSemasa, `✓ Podium ${dd}/${mm}/${yyyy} direkod bersih`);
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
    } catch (e) {
        alert("Teks sandaran tidak sah. Pastikan anda menyalin teks eksport yang lengkap.");
    }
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

    const lulus = jumlahPadan === strNombor.length;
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
    const selPaksiMdb = document.querySelector('#gridTarikh .cell[data-is-paksi-mdb="1"]');
    let modPaksiDual = false;
    let paksiAsalStr = "";
    let paksiBayangStr = "";

    if (selPaksiMdb) {
        paksiAsalStr = selPaksiMdb.dataset.paksiAsal;
        paksiBayangStr = selPaksiMdb.dataset.paksiBayang;

        let adaUjiAsal = false;
        let adaUjiBayang = false;
        nyalaanAktif.forEach((_, strNum) => {
            if (strNum.includes(paksiAsalStr)) {
                adaUjiAsal = true;
            } else if (strNum.includes(paksiBayangStr)) {
                adaUjiBayang = true;
            }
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
    nyalaanAktif.forEach((_, strNum) => {
        rekodStat.set(strNum, { penuh4D: 0, penuh3D: 0 });
    });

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
                const padanSel = setDigitPadan.has(d) ||
                    (cell.dataset.isPaksiMdb === "1" && modPaksiDual && setDigitPadan.has(paksiBayangStr));
                if (padanSel) warnaPadan.push(warna);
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
        statusEl.textContent = "Sedang menyala: Tiada — 3D (wajib 3/3 penuh) | F4D & Kembar (wajib 4/4 penuh).";
    } else {
        const ringkasan = Array.from(nyalaanAktif.keys()).map(strNum => {
            const st = rekodStat.get(strNum);
            if (strNum.length === 4) {
                return st.penuh4D > 0
                    ? `${strNum} (F4D penuh: ${st.penuh4D} carta)`
                    : `${strNum} (tiada carta penuh 4/4)`;
            } else {
                return st.penuh3D > 0
                    ? `${strNum} (3D penuh: ${st.penuh3D} carta)`
                    : `${strNum} (tiada carta penuh 3/3)`;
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

        let notaHover = `Skor: ${item.skor} | ${item.isZon2 ? "Zon 2: Silang MDB×C±7" : "Zon 1: Paksi/Draw-7"}`;
        if (item.padanDrawTindihan) notaHover += " | Kontinjensi Draw -7 ⚡";
        if (item.dariTerasBayangKeras) notaHover += " | Auto-Bayang 6 Formula";
        if (item.dalamMDB) notaHover += " | Bersambung Dalam MDB";
        if (item.penuhDalamMDB) notaHover += " | 3/3 Petak MDB";
        if (item.dalam4x4) notaHover += " | Carta 4×4 Sejarah Matrix";
        if (item.dalamBayang3x3 || item.dalamNotaBayang) notaHover += " | Grid Carta Bayangan";
        if (item.jenisBayangCermin) notaHover += ` | Penyelamat Bayangan (${item.jenisBayangCermin})`;
        if (item.adaPelengkapPlus5) notaHover += " | Membawa Pelengkap (+5)";
        if (item.dalamNota) notaHover += " | Carta ±7";
        span.title = notaHover;

        let teks = item.nombor;
        if (item.padanDrawTindihan) teks += " ⚡";
        if (item.dalamMDB) teks += " ❖";
        if (item.dalam4x4) teks += " ▣";
        if (item.jenisBayangCermin || item.dalamBayang3x3 || item.dalamNotaBayang || item.dariTerasBayangKeras) teks += " ◎";
        if (item.dalamNota) teks += " ★";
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
            const sub = arr.filter((_, idx) => idx !== i);
            if (new Set(sub).size === 3) {
                set.add(sub.sort().join(''));
            }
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
        alert("Sila masukkan Nombor Induk 4 digit yang sah (contoh: 1498).");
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

    // 1. CARTA 4×4 SEJARAH MATRIX
    renderMatriks(res.m4x4, "grid4x4");
    document.getElementById("sub4x4").textContent =
        `2D Unik: ${res.info4x4.baris1.join("")}/${res.info4x4.baris2.join("")} · MDB: ${res.info4x4.baris3.join("")} · Hilang (•): ${res.info4x4.baris4.join("")}`;

    // 2. TERAS 3×3
    renderMatriks(res.m3x3Teras, "gridTeras");
    document.getElementById("subTeras").textContent = `${res.jawa.label} (${res.jawa.totalNeptu}) | ${res.bazi.nama} (${res.bazi.elemen})`;

    // 3. CARTA BAYANG +5
    const cardBayangan = document.getElementById("cardBayangan");
    const titleBayangan = document.getElementById("titleBayangan");
    const subBayangan = document.getElementById("subBayangan");
    if (cardBayangan) {
        cardBayangan.classList.toggle("hidden", !res.enableCermin || !res.m3x3Bayangan);
        if (res.enableCermin && res.m3x3Bayangan) {
            if (titleBayangan) titleBayangan.textContent = `3. Carta Bayang +5 (${res.infoCermin.nama})`;
            renderMatriks(res.m3x3Bayangan, "gridBayangan");
            if (subBayangan) subBayangan.textContent = `Penyelamat Solid 3D · ${res.infoCermin.huraian}`;
        }
    }

    // 4. MATRIKS TARIKH BARU (MDB)
    renderMatriks(res.matriksTarikh.grid, "gridTarikh");
    document.getElementById("subTarikh").textContent =
        `Paksi: ${res.matriksTarikh.pusat} (Auto-Tukar: ${res.paksi1D.pelengkapPlus5}) | Sambung: ${res.info4x4.baris3.join("")}`;

    // 5 & 6. CARTA ±7 & BAYANGAN ±7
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

    const dd = String(res.tarikhObj.getDate()).padStart(2, '0');
    const mm = String(res.tarikhObj.getMonth() + 1).padStart(2, '0');
    const yyyy = res.tarikhObj.getFullYear();

    const p1 = res.paksi1D;
    const warnaMod = res.modHari.isSoloGD ? "#15803d" : "#1d4ed8";
    document.getElementById("infoKalendar").innerHTML =
        `<strong>Tarikh (${dd}/${mm}/${yyyy}):</strong> ${res.jawa.label} (Neptu ${res.jawa.totalNeptu}) | BaZi: ${res.bazi.nama} - ${res.bazi.elemen} [${res.bazi.digit.join(", ")}]` +
        `<br><strong style="color:${warnaMod};">${res.modHari.label}</strong> &nbsp;|&nbsp; <strong>Pola 1D Paksi ${p1.paksi}:</strong> Lo Shu <strong>${p1.loShu}</strong> · C9 <strong>${p1.cermin9}</strong> · M.Baru <strong>${p1.mistikBaru}</strong> · M.Lama <strong>${p1.mistikLama}</strong> · <span style="color:#15803d;">Pelengkap (+5): <strong>${p1.pelengkapPlus5}</strong></span>`;

    const cu = res.cartaDigitUnik;
    const infoCermin = document.getElementById("infoCermin");
    if (infoCermin) {
        const bahagianBayang = (res.enableCermin && res.indukBayangan)
            ? `<strong>Pembayang Aktif (${res.infoCermin.nama}):</strong> Induk ${res.noInduk} &rarr; <strong>${res.indukBayangan}</strong> &nbsp;|&nbsp; `
            : "";
        const teksUnik4 = cu.empatDrawBerturut.map(x => `${x.drawNo}:${x.teks}`).join(" · ");
        infoCermin.innerHTML =
            `${bahagianBayang}<strong>Carta Digit Unik (4 Draw Berturut):</strong> ${teksUnik4}`;
        infoCermin.classList.remove("hidden");
    }

    const infoDraw7 = document.getElementById("infoDraw7");
    if (res.drawMinus7) {
        const d7 = res.drawMinus7;
        const teksTindihan = d7.pairTindihan.length ? d7.pairTindihan.join(", ") : "Tiada (guna Pair Teras)";
        let barisAutoBayang = "";
        if (res.bayangKeras && (res.bayangKeras.pairBayangMDB.length || res.bayangKeras.pairKonsensusMDB.length)) {
            const mdbUtama = res.bayangKeras.pairBayangMDB.join(", ") || "-";
            const mdbKons = res.bayangKeras.pairKonsensusMDB.length ? ` | Konsensus 6F: ${res.bayangKeras.pairKonsensusMDB.join(", ")}` : "";
            barisAutoBayang = `<br><span style="font-size:0.84rem;color:#92400e;"><strong>Auto-Bayang 6 Formula &rarr; MDB:</strong> ${mdbUtama}${mdbKons}</span>`;
        }
        infoDraw7.innerHTML =
            `<strong>Formula Draw -7 (${d7.drawStr}):</strong> |d-7| = <strong>${d7.barisDigit}</strong> &nbsp;|&nbsp; Draw-7 = <strong>${d7.barisTolak}</strong> &nbsp;|&nbsp; <strong>Pair Tindihan Kontinjensi (⚡): ${teksTindihan}</strong>` +
            barisAutoBayang +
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
        `<strong>Digit Hilang Podium (Paksi Miss ${res.info4x4.paksiHilang}):</strong> ${labelHilang}`;
    document.getElementById("infoLock").innerHTML =
        `<strong>Nombor Kunci Podium (Lock Dominan):</strong> ${res.lockDominan}`;
    document.getElementById("infoPod2D").innerHTML =
        `<strong>POD 2D Terkuat:</strong> ${res.pod.duaD.join(", ")}`;
    document.getElementById("infoPod3D").innerHTML =
        `<strong>POD 3D Terkuat (Dwi-Zon):</strong> ${res.pod.tigaD.join(", ")}`;
    document.getElementById("infoPod4D").innerHTML =
        `<strong>POD 4D Sasaran (F4D):</strong> ${res.pod.empatD}`;
    document.getElementById("infoPodKembar").innerHTML =
        `<strong>Pelindung Kembar (Twin):</strong> ${res.pod.kembar.length ? res.pod.kembar.join(" , ") : "-"}`;

    document.getElementById("barKunciTarikh").innerHTML =
        `<strong>Kunci Tarikh Utama:</strong> ${res.kunciUtama.join(", ")} &nbsp;|&nbsp; <strong>Sekunder:</strong> ${res.kunciSekunder.join(", ")}` +
        ` &nbsp;|&nbsp; <strong>Simbol:</strong> ⚡ = Kontinjensi Draw -7, ❖O/T/Y/Z/H = Pola MDB, ↻ = Ulang Aktif MDB, ▣ = Carta 4&times;4 Matrix, ◎ = Auto-Bayang / Penyelamat, ★ = Carta &plusmn;7`;

    document.getElementById("notaHot3D").textContent =
        `*Hot 3D v4.3.2 (4 Set Bersih 3/3 MDB + Auto-Bayang 6 Formula): 2 Set Zon 1 + 2 Set Zon 2`;

    binaCip3D("hlHotChips", res.hasil3DHot, 0);
    binaCip3D("hlSolidChips", res.hasil3DNormal, 6);
    binaCip3D("listHot3D", res.hasil3DHot, 0);
    binaCip3D("listSolid3D", res.hasil3DNormal, 6);

    const list2D = document.getElementById("list2D");
    list2D.innerHTML = "";
    res.hasil2D.forEach(item => {
        const s = document.createElement("span");
        s.className = item.isDrawTindihan ? "chip badge-2d draw-pair" : "chip badge-2d";
        s.title = `Skor: ${item.skor}${item.isDrawTindihan ? " | Kontinjensi Pair Draw -7" : ""}${item.isBayangMDB ? " | Auto-Bayang 6 Formula -> MDB" : ""}`;
        s.textContent = item.isDrawTindihan ? `${item.nombor} ⚡` : item.nombor;
        list2D.appendChild(s);
    });

    const list4D = document.getElementById("list4D");
    list4D.innerHTML = "";
    document.getElementById("nota4D").textContent =
        `*Full Set 4D v4.3.2 (5 Set Dwi-Zon · 41 Pola O/T/Y/Z/H · Auto-Bayang 6F · Anti-Ulang ↻ · Had maxDraw7: 1) — Disusun Tegak`;

    res.hasil4D.forEach((item, idx) => {
        const warna4D = PALET_WARNA[idx % PALET_WARNA.length];
        const s = document.createElement("span");
        s.className = item.padanDrawTindihan ? "chip badge-4d draw-4d" : "chip badge-4d";
        s.dataset.chip4d = item.nombor;

        let notaHover = `Skor: ${item.skor} | ${item.isZon2 ? "Zon 2: Silang MDB×C±7" : "Zon 1: Paksi/Draw-7"} | Jumlah: ${item.jumlahDigit}`;
        if (item.jenisPengikatD) notaHover += ` | Pengikat Ke-4: ${item.jenisPengikatD}`;
        if (item.tegak) notaHover += ` | Cadangan Tegak: ${item.tegak}`;
        if (item.pairPanasPadan && item.pairPanasPadan.length) notaHover += ` | Heat Pair: ${item.pairPanasPadan.join(", ")}`;
        if (item.polaMDB) notaHover += ` | Pola Geometri MDB: ${item.polaMDB}`;
        else if (item.dariKotakTarikh) notaHover += " | Kotak 2×2 MDB";
        if (item.isUlangRekod) notaHover += " | Ulang Aktif MDB (↻)";
        if (item.dariKotak4x4) notaHover += " | Kotak 4×4 Matrix";
        if (item.padanDrawTindihan) notaHover += " | Kontinjensi Draw -7 ⚡";
        if (item.adaBayanganDalaman) notaHover += " | Bayangan Dalaman (+5)";
        s.title = notaHover;

        let simbol = "";
        if (item.padanDrawTindihan) simbol += "⚡";
        if (item.polaMDB) simbol += `❖${item.polaMDB}`;
        else if (item.dariKotakTarikh) simbol += "❖";
        if (item.isUlangRekod) simbol += "↻";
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

        let notaHover = `Skor: ${item.skor} | ${item.isZon2 ? "Zon 2" : "Zon 1"} | Teras 3D: ${item.terasAsal} | Kembar: ${item.digitKembar}${item.digitKembar}`;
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
        const notaTarikh = selarasSejarahIkutTarikh(operatorSemasa);
        simpanBorangKeMemori(operatorSemasa, notaTarikh);
        kemasKiniLangsungJikaAktif();
    });

    ["noInduk", "historyInput"].forEach(id => {
        document.getElementById(id).addEventListener("input", () => {
            simpanBorangKeMemori(operatorSemasa, null, true);
        });
    });

    ["drawNoInput", "heatPairsInput"].forEach(id => {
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
            alert("Sila masukkan tepat 3 digit atau 4 digit untuk diuji (contoh: 148, 925 atau 4085).");
            return;
        }
        nyalaanAktif.set(val, "#dc2626");
        kemasKiniSorotanCarta();
    });

    document.querySelectorAll(".btn-copy").forEach(btn => {
        btn.addEventListener("click", () => salinSenarai(btn.dataset.copy, btn));
    });
});
