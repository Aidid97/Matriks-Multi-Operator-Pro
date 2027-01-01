class EnjinDwiCartaGD {
    constructor() {
        this.MIRROR_MAPS = {
            INDEX_PLUS5: { nama: "Indeks +5", huraian: "0↔5, 1↔6, 2↔7, 3↔8, 4↔9", map: { 0: 5, 1: 6, 2: 7, 3: 8, 4: 9, 5: 0, 6: 1, 7: 2, 8: 3, 9: 4 } },
            MISTIK_LAMA: { nama: "Mistik Lama", huraian: "0↔1, 2↔5, 3↔8, 4↔7, 6↔9", map: { 0: 1, 1: 0, 2: 5, 3: 8, 4: 7, 5: 2, 6: 9, 7: 4, 8: 3, 9: 6 } },
            MISTIK_BARU: { nama: "Mistik Baru", huraian: "0↔8, 1↔7, 2↔6, 3↔9, 4↔5", map: { 0: 8, 1: 7, 2: 6, 3: 9, 4: 5, 5: 4, 6: 2, 7: 1, 8: 0, 9: 3 } },
            CERMIN_9: { nama: "Cermin 9 (9-d)", huraian: "0↔9, 1↔8, 2↔7, 3↔6, 4↔5", map: { 0: 9, 1: 8, 2: 7, 3: 6, 4: 5, 5: 4, 6: 3, 7: 2, 8: 1, 9: 0 } },
            CERMIN_10_LOSHU: { nama: "Cermin 10 / Lo Shu", huraian: "0↔5, 1↔9, 2↔8, 3↔7, 4↔6", map: { 0: 5, 1: 9, 2: 8, 3: 7, 4: 6, 5: 0, 6: 4, 7: 3, 8: 2, 9: 1 } },
            CERMIN_VISUAL: { nama: "Cermin Visual", huraian: "0↔0, 1↔7, 2↔5, 3↔8, 4↔4, 6↔9", map: { 0: 0, 1: 7, 2: 5, 3: 8, 4: 4, 5: 2, 6: 9, 7: 1, 8: 3, 9: 6 } }
        };
        this.PROFIL_KEDUDUKAN_GD = [
            [120, 122, 100, 113, 130, 111, 117, 102, 109, 126],
            [119, 116, 109, 117, 123, 103, 121, 110, 120, 112],
            [115, 135, 110, 138, 107,  94, 102, 119, 121, 109],
            [132, 111, 119, 123, 103, 131, 105, 111, 111, 104]
        ];
        this.PAIR_SEJUK_GD = new Set(["06", "25", "28", "39", "49", "56", "57", "58", "65", "67", "73", "75", "76", "84", "85"]);
        this.PASARAN = [{ nama: "Legi", neptu: 5 }, { nama: "Pahing", neptu: 9 }, { nama: "Pon", neptu: 7 }, { nama: "Wage", neptu: 4 }, { nama: "Kliwon", neptu: 8 }];
        this.HARI_JAWA = [{ nama: "Ahad", neptu: 5 }, { nama: "Isnin", neptu: 4 }, { nama: "Selasa", neptu: 3 }, { nama: "Rabu", neptu: 7 }, { nama: "Khamis", neptu: 8 }, { nama: "Jumaat", neptu: 6 }, { nama: "Sabtu", neptu: 9 }];
        this.BATANG_BAZI = [
            { nama: "Jia", elemen: "Kayu", digit: [3, 8] }, { nama: "Yi", elemen: "Kayu", digit: [3, 8] },
            { nama: "Bing", elemen: "Api", digit: [2, 7] }, { nama: "Ding", elemen: "Api", digit: [2, 7] },
            { nama: "Wu", elemen: "Tanah", digit: [5, 0] }, { nama: "Ji", elemen: "Tanah", digit: [5, 0] },
            { nama: "Geng", elemen: "Logam", digit: [4, 9] }, { nama: "Xin", elemen: "Logam", digit: [4, 9] },
            { nama: "Ren", elemen: "Air", digit: [1, 6] }, { nama: "Gui", elemen: "Air", digit: [1, 6] }
        ];
    }

    indeksPlus5(v) { return (((Number(v) % 10) + 10) % 10 + 5) % 10; }
    dapatkanInfoCermin(m = "INDEX_PLUS5") { return this.MIRROR_MAPS[m] || this.MIRROR_MAPS.INDEX_PLUS5; }
    bayanganDigit(v, m = "INDEX_PLUS5") { return this.dapatkanInfoCermin(m).map[((Number(v) % 10) + 10) % 10]; }
    cerminkanString(s, m = "INDEX_PLUS5") { return s.split('').map(c => this.bayanganDigit(Number(c), m)).join(''); }

    janaShadowPaksi(normStr, pStr, eStr) {
        if (!normStr || !pStr || !eStr || !normStr.includes(pStr) || normStr.includes(eStr)) return "";
        return normStr.replace(pStr, eStr).split('').sort().join('');
    }

    padanPairDalamNombor(norm, p) {
        if (!norm || !p || p.length !== 2) return false;
        if (p[0] === p[1]) return norm.split('').filter(c => c === p[0]).length >= 2;
        return norm.includes(p[0]) && norm.includes(p[1]);
    }

    kiraPasanganPlus5(str) {
        const s = new Set(str.split('').map(Number));
        let b = 0;
        for (let d = 0; d <= 4; d++) if (s.has(d) && s.has(d + 5)) b++;
        return b;
    }
    adaPasanganPlus5(str) { return this.kiraPasanganPlus5(str) >= 1; }
    adaPasanganCermin9(str) {
        const s = new Set(str.split('').map(Number));
        for (const d of s) if (s.has(9 - d)) return true;
        return false;
    }

    kesanDigitBerulangCarta(grids) {
        const u = new Set();
        grids.forEach(g => {
            if (!g) return;
            const k = {};
            g.flat().forEach(v => { const s = String(v); k[s] = (k[s] || 0) + 1; if (k[s] >= 2) u.add(s); });
        });
        return u;
    }

    janaKombinasi(arr, r) {
        const res = [];
        const go = (m, cur) => {
            if (cur.length === r) { res.push([...cur]); return; }
            for (let i = m; i <= arr.length - (r - cur.length); i++) { cur.push(arr[i]); go(i + 1, cur); cur.pop(); }
        };
        go(0, []);
        return res;
    }

    ekstrakSejarah(raw) { return raw ? (raw.toString().match(/\b\d{4}\b/g) || []) : []; }

    parseTarikh(inp) {
        if (inp instanceof Date && !isNaN(inp.getTime())) return new Date(inp.getFullYear(), inp.getMonth(), inp.getDate(), 12, 0, 0);
        if (inp) {
            const p = inp.toString().trim().split(/[-/\s]+/);
            if (p.length === 3) {
                const bln = { jan: 0, feb: 1, mar: 2, mac: 2, apr: 3, may: 4, mei: 4, jun: 5, jul: 6, aug: 7, ogo: 7, sep: 8, oct: 9, okt: 9, nov: 10, dec: 11, dis: 11 };
                const pb = v => (/^\d+$/.test(v) ? parseInt(v, 10) - 1 : (bln[v.toLowerCase().slice(0, 3)] ?? NaN));
                let y, m, d;
                if (p[0].length === 4) { y = parseInt(p[0], 10); m = pb(p[1]); d = parseInt(p[2], 10); }
                else { d = parseInt(p[0], 10); m = pb(p[1]); y = parseInt(p[2], 10); if (y < 100) y += 2000; }
                if (!isNaN(y) && !isNaN(m) && !isNaN(d)) { const t = new Date(y, m, d, 12, 0, 0); if (!isNaN(t.getTime())) return t; }
            }
        }
        const s = new Date();
        return new Date(s.getFullYear(), s.getMonth(), s.getDate(), 12, 0, 0);
    }

    // === 1. MODUL PIRAMID TARIKH AUTOMATIK (RINGKAS DDMMYY & PENUH DDMMYYYY) ===
    binaSatuPiramid(digitStr) {
        const rows = [digitStr.split('').map(Number)];
        while (rows[rows.length - 1].length > 1) {
            const prev = rows[rows.length - 1], nxt = [];
            for (let i = 0; i < prev.length - 1; i++) nxt.push((prev[i] + prev[i + 1]) % 10);
            rows.push(nxt);
        }
        const r4 = rows[rows.length - 4], r3 = rows[rows.length - 3], r2 = rows[rows.length - 2], r1 = rows[rows.length - 1];
        const empatD = r4.join(''), mendatar = r3.join(''), duaD = r2.join(''), satuD = String(r1[0]);
        const pepKanan = `${r4[1]}${r3[1]}${r2[1]}`; // ↘ (xyx)
        const pepKiri = `${r4[2]}${r3[1]}${r2[0]}`;  // ↙
        const ada = new Set(rows.flat()), hilang = [];
        for (let d = 0; d <= 9; d++) if (!ada.has(d)) hilang.push(d);
        return {
            asas: digitStr, empatD, empatDSh: this.cerminkanString(empatD),
            mendatar, mendatarSh: this.cerminkanString(mendatar),
            pepKanan, pepKananSh: this.cerminkanString(pepKanan),
            pepKiri, pepKiriSh: this.cerminkanString(pepKiri),
            duaD, duaDSh: this.cerminkanString(duaD),
            satuD: Number(satuD), satuDSh: this.indeksPlus5(Number(satuD)),
            hilang
        };
    }

    binaPiramidTarikh(tarikhObj) {
        const dd = String(tarikhObj.getDate()).padStart(2, '0');
        const mm = String(tarikhObj.getMonth() + 1).padStart(2, '0');
        const yyyy = String(tarikhObj.getFullYear());
        const ringkas = this.binaSatuPiramid(`${dd}${mm}${yyyy.slice(2)}`);
        const penuh = this.binaSatuPiramid(`${dd}${mm}${yyyy}`);

        const tigaDUnik = [], tigaDKembar = [];
        const daftar3 = (s, sumber) => {
            const norm = s.split('').sort().join('');
            const bilU = new Set(norm.split('')).size;
            if (bilU === 3) {
                if (!tigaDUnik.some(x => x.norm === norm)) tigaDUnik.push({ raw: s, norm, sumber });
            } else if (bilU === 2) {
                if (!tigaDKembar.some(x => x.norm === norm)) tigaDKembar.push({ raw: s, norm, sumber });
            }
        };
        [
            [penuh.mendatar, "Pnh-Mdt"], [penuh.mendatarSh, "Pnh-Mdt(+5)"],
            [ringkas.mendatar, "Rng-Mdt"], [ringkas.mendatarSh, "Rng-Mdt(+5)"],
            [ringkas.pepKiri, "Rng-Pep↙"], [ringkas.pepKiriSh, "Rng-Pep↙(+5)"],
            [penuh.pepKiri, "Pnh-Pep↙"], [penuh.pepKiriSh, "Pnh-Pep↙(+5)"],
            [ringkas.pepKanan, "Rng-Pep↘"], [ringkas.pepKananSh, "Rng-Pep↘(+5)"],
            [penuh.pepKanan, "Pnh-Pep↘"], [penuh.pepKananSh, "Pnh-Pep↘(+5)"]
        ].forEach(([s, lbl]) => daftar3(s, lbl));

        const pair2D = [...new Set([
            ringkas.duaD, ringkas.duaDSh, penuh.duaD, penuh.duaDSh
        ].map(p => p.split('').sort().join('')))];
        const satuDSet = [...new Set([ringkas.satuD, ringkas.satuDSh, penuh.satuD, penuh.satuDSh])];
        const hilangGabung = [...new Set([...ringkas.hilang, ...penuh.hilang])];

        return { ringkas, penuh, tigaDUnik, tigaDKembar, pair2D, satuDSet, hilangGabung };
    }

    // === 2. MODUL FORMULA MATH f_K(a,b,c) ===
    kiraFormulaFK(podiumT1 = [], tarikhObj, missingPodium = []) {
        const d = tarikhObj.getDate(), m = tarikhObj.getMonth() + 1;
        const K = (d % 10) || (m % 10) || 1;
        const barisInput = [];
        const pod = (podiumT1 || []).filter(s => /^\d{4}$/.test(s)).slice(0, 3);
        pod.forEach((num, idx) => barisInput.push({ label: `Utama B${idx + 1}`, triple: num.slice(0, 3), isBayang: false }));
        pod.forEach((num, idx) => barisInput.push({ label: `Bayang B${idx + 1}`, triple: this.cerminkanString(num.slice(0, 3)), isBayang: true }));

        const setHilang = new Set(missingPodium.map(Number));
        const rows = [], benih3D = new Map(), benih2D = new Map(), benihKembar4D = new Set();
        let bilKunciBulat2 = 0;

        barisInput.forEach(item => {
            const [a, b, c] = item.triple.split('').map(Number);
            const term = (x, y, z) => {
                if (x === 0) return 0;
                const den = Math.sqrt(x * x + y * z * K);
                return den > 0 ? (x / den) : 0;
            };
            const val = term(a, b, c) + term(b, a, c) + term(c, a, b);
            const isBulat2 = Math.abs(val - 2) < 1e-6;
            const dec4 = isBulat2 ? "BULAT-2" : val.toFixed(4).split('.')[1];
            if (isBulat2) bilKunciBulat2++;

            const teras3D = [];
            if (!isBulat2 && /^\d{4}$/.test(dec4)) {
                const arr = dec4.split('');
                const unik = new Set(arr);
                if (unik.size === 3 || unik.size === 2) benihKembar4D.add(dec4);
                for (let i = 0; i < 4; i++) {
                    const sub = arr.filter((_, k) => k !== i);
                    if (new Set(sub).size === 3) {
                        const norm3 = sub.sort().join('');
                        if (!teras3D.includes(norm3)) teras3D.push(norm3);
                        benih3D.set(norm3, (benih3D.get(norm3) || 0) + 1);
                    }
                }
                for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
                    if (arr[i] !== arr[j]) {
                        const p2 = [arr[i], arr[j]].sort().join('');
                        benih2D.set(p2, (benih2D.get(p2) || 0) + 1);
                    }
                }
            }
            rows.push({
                label: item.label, triple: item.triple, isBayang: item.isBayang,
                nilai: isBulat2 ? "2.0000" : val.toFixed(4), isBulat2, dec4, teras3D
            });
        });

        const kunciBulat2Sah = bilKunciBulat2 >= 2 && setHilang.has(2);
        return {
            K, rows, bilKunciBulat2, kunciBulat2Sah,
            senarai3D: Array.from(benih3D.entries()).sort((a, b) => b[1] - a[1]).map(x => x[0]),
            set3D: new Set(benih3D.keys()),
            senarai2D: Array.from(benih2D.entries()).sort((a, b) => b[1] - a[1]).map(x => x[0]),
            kembar4D: Array.from(benihKembar4D)
        };
    }

    // === 3. FORMULA NOTA 4 LAJUR & ZON SAUH 2D DRAW ID ===
    kiraNota4Lajur(drawNoRaw) {
        if (!drawNoRaw) return null;
        const digits = drawNoRaw.toString().trim().split('/')[0].replace(/\D/g, '');
        if (digits.length < 4) return null;
        const drawStr = digits.slice(0, 4);
        const baris = drawStr.split('').map(ch => {
            const d = Number(ch), l2 = Math.abs(d - 7), l4 = (l2 + 7) % 10;
            return [d, l2, 7, l4];
        });
        const lajur4 = baris.map(r => r[3]), baris4 = baris[3];
        const janaPair = arr => {
            const u = [...new Set(arr.map(String))].sort(), r = [];
            for (let i = 0; i < u.length; i++) for (let j = i + 1; j < u.length; j++) r.push(u[i] + u[j]);
            return r;
        };
        const pairDrawID = janaPair(drawStr.split(''));
        const pairLajur4 = janaPair(lajur4), pairBaris4 = janaPair(baris4);
        const setL4 = new Set(pairLajur4);
        const pairTindihan = pairBaris4.filter(p => setL4.has(p));
        const semuaPair = [...new Set([...pairTindihan, ...pairLajur4, ...pairBaris4])];
        return {
            drawStr, ekorDraw: Number(drawStr[3]), digitDrawUnik: [...new Set(drawStr.split(''))],
            baris, lajur4, baris4, pairDrawID, pairLajur4, pairBaris4, pairTindihan, semuaPair
        };
    }

    ekstrakZonSauhDrawID(mtGrid, m4x4Grid, drawStr, missingPodium = []) {
        const setSauh = new Set((drawStr || "").split(''));
        const setHilang = new Set(missingPodium.map(String));
        const pairSauh = new Map(), tigaDSauh = new Map();

        const imbasGrid = (g, berat) => {
            if (!g || !g.length) return;
            const rows = g.length, cols = g[0].length;
            const jiran = (r, c) => {
                const list = [];
                for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
                    if (!dr && !dc) continue;
                    const nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) list.push([nr, nc]);
                }
                return list;
            };
            for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
                const d1 = String(g[r][c]);
                if (!setSauh.has(d1)) continue;
                const jr1 = jiran(r, c);
                jr1.forEach(([r2, c2]) => {
                    const d2 = String(g[r2][c2]);
                    if (d1 !== d2) {
                        const p = [d1, d2].sort().join('');
                        const b = berat + (setHilang.has(d2) ? 2.5 : 0) + (setSauh.has(d2) ? 1.5 : 0);
                        pairSauh.set(p, (pairSauh.get(p) || 0) + b);
                    }
                    jiran(r2, c2).forEach(([r3, c3]) => {
                        if (r3 === r && c3 === c) return;
                        const d3 = String(g[r3][c3]);
                        if (new Set([d1, d2, d3]).size === 3) {
                            const n3 = [d1, d2, d3].sort().join('');
                            const bilH = [d1, d2, d3].filter(x => setHilang.has(x)).length;
                            const bilS = [d1, d2, d3].filter(x => setSauh.has(x)).length;
                            const sk = berat + (bilH === 1 || bilH === 2 ? 3.5 : 0) + (bilS >= 2 ? 2.0 : 0.8);
                            tigaDSauh.set(n3, Math.max(tigaDSauh.get(n3) || 0, sk));
                        }
                    });
                });
            }
        };

        imbasGrid(mtGrid, 4.0);
        imbasGrid(m4x4Grid, 3.5);
        return {
            setSauh,
            pairSauhList: Array.from(pairSauh.entries()).sort((a, b) => b[1] - a[1]).map(x => x[0]),
            pairSauhMap: pairSauh,
            tigaDSauhList: Array.from(tigaDSauh.entries()).sort((a, b) => b[1] - a[1]).map(x => x[0]),
            tigaDSauhMap: tigaDSauh
        };
    }

    // === MODUL 5x5 PARITI (TETINGKAP 7 HARI, 23 NOMBOR/HARI) ===
    kiraPariti5x5(rekodPenuh23 = {}, isoSasaran = "", windowHari = 7) {
        const tarikh = Object.keys(rekodPenuh23 || {}).filter(t => !isoSasaran || t < isoSasaran).sort((a, b) => b.localeCompare(a)).slice(0, windowHari);
        const ganjil = [1, 3, 5, 7, 9], genap = [0, 2, 4, 6, 8], skorPeta = {};
        ganjil.forEach(g => genap.forEach(e => { skorPeta[[g, e].sort((a, b) => a - b).join('')] = 0; }));
        let jumlahNombor = 0;
        tarikh.forEach(tKey => {
            const entri = rekodPenuh23[tKey]; if (!entri) return;
            [{ list: entri.podium || [], w: 3.0 }, { list: entri.special || [], w: 1.5 }, { list: entri.consolation || [], w: 1.0 }].forEach(({ list, w }) => {
                list.forEach(num => {
                    if (!/^\d{4}$/.test(num)) return;
                    jumlahNombor++;
                    const unik = new Set();
                    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
                        const d1 = Number(num[i]), d2 = Number(num[j]);
                        if ((d1 % 2) !== (d2 % 2)) unik.add([d1, d2].sort((a, b) => a - b).join(''));
                    }
                    unik.forEach(p => { skorPeta[p] = Number(((skorPeta[p] || 0) + w).toFixed(2)); });
                });
            });
        });
        const susun = Object.entries(skorPeta).map(([pair, skor]) => ({ pair, skor: Number(skor.toFixed(1)) })).sort((a, b) => b.skor - a.skor || a.pair.localeCompare(b.pair));
        const topPanas = susun.slice(0, 6);
        const topBeku = [...susun].sort((a, b) => a.skor - b.skor || a.pair.localeCompare(b.pair)).slice(0, 4);
        const purata = jumlahNombor > 0 ? Number((Object.values(skorPeta).reduce((a, b) => a + b, 0) / 25).toFixed(1)) : 0;
        return { tarikhDiguna: tarikh.sort(), bilHari: tarikh.length, jumlahNombor, purata, skorPeta, ganjil, genap, topPanas, topBeku, setPanas: new Set(topPanas.map(x => x.pair)), setBeku: new Set(topBeku.map(x => x.pair)) };
    }

    kiraNoCabutanGD(t) {
        const diff = Math.round((Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) - Date.UTC(2026, 11, 12)) / 86400000);
        return `${3652 + diff}/20`;
    }

    tentukanModHari(t) {
        const h = t.getDay(), isSoloGD = [1, 2, 4, 5].includes(h);
        return {
            hariIdx: h, namaHari: this.HARI_JAWA[h].nama, isSoloGD,
            label: isSoloGD ? "GD LOTTO · SINGLE MODE (v5.0-Sharp · MDB · Piramid · f_K · Zon Draw ID)" : "GD LOTTO · CABUTAN PENUH (v5.0-Sharp · MDB · Piramid · f_K · Zon Draw ID)"
        };
    }

    dapatkanKalendarJawa(t) {
        const diff = Math.round((Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) - Date.UTC(2026, 11, 5)) / 86400000);
        const hi = this.HARI_JAWA[t.getDay()], pi = this.PASARAN[((diff % 5) + 5) % 5];
        const totalNeptu = hi.neptu + pi.neptu, d1 = totalNeptu % 10, paksi = (hi.neptu * pi.neptu) % 10;
        return { label: `${hi.nama} ${pi.nama}`, neptuHari: hi.neptu, neptuPasaran: pi.neptu, totalNeptu, digitJawa1: d1, digitJawa2: this.indeksPlus5(d1), paksiTengah: paksi, bayanganTengah: this.indeksPlus5(paksi) };
    }

    dapatkanElemenBazi(t) {
        const e = Math.floor(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 86400000);
        return this.BATANG_BAZI[(((e + 7) % 10) + 10) % 10];
    }

    kiraKunciTarikhSatuHari(t) {
        const d = t.getDate(), m = t.getMonth() + 1, a = (d + m) % 10, b = Math.abs(d - m) % 10;
        return [...new Set([a, this.indeksPlus5(a), b, this.indeksPlus5(b)])];
    }
    kiraKunciTarikhUtamaSekunder(t) {
        return { utama: this.kiraKunciTarikhSatuHari(t), sekunder: this.kiraKunciTarikhSatuHari(new Date(t.getFullYear(), t.getMonth(), t.getDate() - 1, 12, 0, 0)) };
    }

    dapatkanBarisDrawGD(n) { const x = Number(n), p = Math.floor((x % 100) / 10), s = x % 10; return [p, this.indeksPlus5(p), s, this.indeksPlus5(s)]; }

    binaCartaDigitUnikGD(t, drawRaw = "") {
        let n = null;
        if (drawRaw && drawRaw.toString().trim()) {
            const b = drawRaw.toString().trim().split('/')[0].replace(/\D/g, '');
            if (b.length >= 4) n = parseInt(b.slice(0, 4), 10);
        }
        if (!n) n = parseInt(this.kiraNoCabutanGD(t).split('/')[0], 10);
        const empatDrawBerturut = [], senarai7Hari = [];
        for (let o = -3; o <= 3; o++) {
            const dNo = n + o, baris = this.dapatkanBarisDrawGD(dNo);
            senarai7Hari.push({ drawNo: dNo, baris, teks: baris.join('') });
            if (o <= 0) empatDrawBerturut.push({ drawNo: dNo, baris, duaDBelakang: [baris[2], baris[3]], teks: baris.join('') });
        }
        const setKotak4D = new Set(), set3DUnik = new Set();
        for (let r = 0; r < senarai7Hari.length - 1; r++) {
            const a = senarai7Hari[r].baris, b = senarai7Hari[r + 1].baris;
            for (let c = 0; c < 3; c++) {
                const box = [a[c], a[c + 1], b[c], b[c + 1]];
                setKotak4D.add(box.map(String).sort().join(''));
                const sa = box.map(String);
                for (let i = 0; i < 4; i++) { const sub = sa.filter((_, k) => k !== i); if (new Set(sub).size === 3) set3DUnik.add(sub.sort().join('')); }
            }
        }
        return { noDrawUtama: n, empatDrawBerturut, senarai7Hari, setKotak4D, kandidat3D: Array.from(set3DUnik) };
    }

    binaMatriksTarikh(t) {
        const pusat = (t.getDate() + (t.getMonth() + 1) + (t.getFullYear() % 100)) % 10;
        const grid = [
            [(pusat + 2) % 10, (pusat + 7) % 10, (pusat + 6) % 10],
            [(pusat + 9) % 10, pusat,            (pusat + 1) % 10],
            [(pusat + 4) % 10, (pusat + 3) % 10, (pusat + 8) % 10]
        ];
        const hadir = new Set(grid.flat()), pelengkapPlus5 = [];
        for (let i = 0; i <= 9; i++) if (!hadir.has(i)) pelengkapPlus5.push(i);
        return { grid, pusat, pelengkapPlus5 };
    }

    analisisPaksi1D(mt) {
        const p = mt.pusat, pel = this.indeksPlus5(p);
        const loShu = this.MIRROR_MAPS.CERMIN_10_LOSHU.map[p], cermin9 = this.MIRROR_MAPS.CERMIN_9.map[p];
        const mistikBaru = this.MIRROR_MAPS.MISTIK_BARU.map[p], mistikLama = this.MIRROR_MAPS.MISTIK_LAMA.map[p];
        return { paksi: p, pelengkapPlus5: pel, loShu, cermin9, mistikBaru, mistikLama, digitRakanAktif: [...new Set([loShu, cermin9, mistikBaru, mistikLama])].filter(d => d !== p && d !== pel) };
    }

    binaCartaPlusMinus7(t, mirrorMode = "INDEX_PLUS5") {
        const d = t.getDate(), a = Math.abs(d - 7) % 10, b = (d + 7) % 10;
        const gridUtama = [[a, 5, 9], [1, 2, 6], [b, 9, 3]];
        const gridBayangan = gridUtama.map(r => r.map(v => this.bayanganDigit(v, mirrorMode)));
        const ch = g => { const s = new Set(g.flat()), res = []; for (let i = 0; i <= 9; i++) if (!s.has(i)) res.push(i); return res; };
        return { atasKiri: a, bawahKiri: b, gridUtama, gridBayangan, hilangUtama: ch(gridUtama), hilangBayangan: ch(gridBayangan) };
    }

    kiraFormulaDrawMinus7(raw) {
        if (!raw) return null;
        const dig = raw.toString().trim().split('/')[0].replace(/\D/g, '');
        if (dig.length < 4) return null;
        const drawStr = dig.slice(0, 4);
        const barisDigit = drawStr.split('').map(c => Math.abs(Number(c) - 7)).join('');
        const barisTolak = String((((parseInt(drawStr, 10) - 7) % 10000) + 10000) % 10000).padStart(4, '0');
        const pairLuar = [barisDigit[0], barisDigit[3]].sort().join('');
        const digitUlangDraw = new Set();
        [barisDigit, barisTolak].forEach(str => { const k = {}; str.split('').forEach(c => { k[c] = (k[c] || 0) + 1; if (k[c] >= 2) digitUlangDraw.add(c); }); });
        const setPT = new Set();
        for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) setPT.add([barisTolak[i], barisTolak[j]].sort().join(''));
        const pairTindihan = [pairLuar], pairTeras = Array.from(setPT).filter(p => p !== pairLuar).sort();
        const setCantum = new Set();
        pairTindihan.forEach(a => {
            const sa = new Set(a.split(''));
            pairTeras.forEach(b => { if (!b.split('').some(c => sa.has(c))) setCantum.add((a + b).split('').sort().join('')); });
        });
        return { drawStr, barisDigit, barisTolak, pengukurTengah: barisDigit.slice(1, 3), digitUlangDraw: Array.from(digitUlangDraw), pairTindihan, pairTeras, cantumanF4D: Array.from(setCantum).sort() };
    }

    kiraKonsensus2D(podiumT1 = [], podiumT2 = []) {
        const pT1 = (podiumT1 || []).filter(s => /^\d{4}$/.test(s)).slice(0, 3);
        const pT2 = (podiumT2 || []).filter(s => /^\d{4}$/.test(s)).slice(0, 3);
        const kosong = { top3Dominan: [], silangX: [], lompat1: [], bezaP1P2: [], konsensus: [], ekorSemalam: [], semuaCalon: [] };
        if (!pT1.length) return kosong;
        const pairU = list => { const ds = [...new Set(list.map(String))].sort(), r = []; for (let i = 0; i < ds.length; i++) for (let j = i + 1; j < ds.length; j++) r.push(ds[i] + ds[j]); return r; };
        const kira = {}; pT1.join('').split('').forEach(c => { kira[c] = (kira[c] || 0) + 1; });
        const susun = Object.entries(kira).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
        const top3Dominan = pairU(susun.slice(0, 3).map(x => x[0]));
        const silangM = [];
        if (pT1.length >= 3) { const [p1, p2, p3] = pT1; silangM.push(p1[0] + p3[3], p1[3] + p3[0], p2[0] + p2[3], p1[1] + p3[2], p1[2] + p3[1]); }
        else if (pT1.length === 2) { const [p1, p2] = pT1; silangM.push(p1[0] + p2[3], p1[3] + p2[0], p2[0] + p2[3]); }
        const silangX = [...new Set(silangM.map(x => x.split('').sort().join('')))].sort();
        const setT1 = new Set(pT1.join('').split('')), top2 = susun.slice(0, 2).map(x => x[0]);
        let skip = [];
        if (pT2.length) { const setT2 = new Set(pT2.join('').split('')); skip = [...setT2].filter(d => !setT1.has(d)).sort(); }
        else { for (let d = 0; d <= 9; d++) if (!setT1.has(String(d))) skip.push(String(d)); }
        const setL = new Set(); top2.forEach(a => skip.forEach(b => { if (a !== b) setL.add([a, b].sort().join('')); }));
        const lompat1 = Array.from(setL).sort();
        const bezaP1P2 = pT1.length >= 2 ? pairU(String(Math.abs(parseInt(pT1[0], 10) - parseInt(pT1[1], 10))).padStart(4, '0').split('')) : [];
        const undi = {}; [top3Dominan, silangX, lompat1, bezaP1P2].forEach(arr => new Set(arr).forEach(p => { undi[p] = (undi[p] || 0) + 1; }));
        const entri = Object.entries(undi).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
        return { top3Dominan, silangX, lompat1, bezaP1P2, konsensus: entri.filter(x => x[1] >= 2).map(x => x[0]), semuaCalon: entri.map(x => x[0]), ekorSemalam: [...new Set(pT1.map(p => p.slice(2).split('').sort().join('')))].sort() };
    }

    binaTeras3x3(noInduk, jawa, bazi, kunciUtama, mirrorMode = "INDEX_PLUS5") {
        const d = noInduk.split('').map(Number), c = jawa.digitJawa1, p = jawa.paksiTengah;
        const k0 = kunciUtama[0] ?? 0, k1 = kunciUtama[1] ?? this.indeksPlus5(k0);
        const grid = [
            [(d[0] + p) % 10, (d[1] + k0) % 10, bazi.digit[0]],
            [(d[2] + bazi.digit[1]) % 10, c, (d[3] + jawa.digitJawa2) % 10],
            [(k1 + d[0]) % 10, (bazi.digit[1] + p) % 10, (d[1] + d[3]) % 10]
        ];
        return { grid, bayangan: grid.map(r => r.map(v => this.bayanganDigit(v, mirrorMode))) };
    }

    kesanNomborKunciLock(noInduk, historyArr, kunciUtama, bazi, mt, nota = null, enableCermin = true) {
        const semua = [noInduk, ...historyArr].filter(Boolean), senaraiPodium = semua.slice(0, 3);
        const setPel = new Set((mt?.pelengkapPlus5 || []).map(Number)), kump = [];
        for (let i = 0; i < semua.length; i += 3) kump.push(semua.slice(i, i + 3));
        const streakHilang = Array(10).fill(0);
        for (let d = 0; d <= 9; d++) {
            let b = 0;
            for (const dr of kump) { if (!dr.some(n => n.includes(String(d)))) b++; else break; }
            streakHilang[d] = b;
        }
        const missM = []; for (let i = 0; i <= 9; i++) if (streakHilang[i] >= 1) missM.push(i);
        const skorH = missM.map(d => {
            const st = streakHilang[d];
            let s = 10 + (kunciUtama.includes(d) ? 6 : 0) + (bazi.digit.includes(d) ? 4 : 0) + (setPel.has(d) ? 1.5 : 2.0);
            if (nota && nota.hilangUtama.includes(d)) s += 3;
            if (nota && enableCermin && nota.hilangBayangan.includes(d)) s += 2.5;
            if (st >= 3) s += Math.min((st - 1) * 2.5, 9.0); else if (st === 2) s += 1.5;
            return { digit: d, skor: s, streak: st };
        }).sort((a, b) => b.skor - a.skor);
        const missing = skorH.map(x => x.digit);
        return { senaraiPodium, missing, streakHilang, tekananTinggi: skorH.filter(x => x.streak >= 3).map(x => ({ digit: x.digit, streak: x.streak })), lockDominan: missing.length ? missing[0] : kunciUtama[0] };
    }

    // === CARTA 4x4 HIBRID: Baris 1-3 (3D Belakang + L4 Pembayang) · Baris 4 ([Baki Hilang, Ekor Draw d4, 1D Pir Rng, 1D Pir Pnh]) ===
    binaCarta4x4Hibrid(cUnik, missing, kunciUtama, podiumT1 = [], nota4L = null, piramid = null) {
        const d3List = [0, 1, 2].map(i => (/^\d{4}$/.test(podiumT1[i] || "") ? podiumT1[i].slice(1, 4).split('').map(Number) : (cUnik.empatDrawBerturut[i]?.baris.slice(0, 3) || [0, 0, 0])));
        const setAda = new Set(d3List.flat()), hilang3D = [];
        for (let d = 0; d <= 9; d++) if (!setAda.has(d)) hilang3D.push(d);
        const kolam = hilang3D.length ? [...hilang3D] : (missing.length ? missing.map(Number) : [Number(kunciUtama[0] ?? 0)]);

        const skorP = (d3, c) => {
            let s = 0;
            [d3[2], d3[1], d3[0]].forEach((base, idx) => {
                const w = idx === 0 ? 3 : (idx === 1 ? 2 : 1);
                if (this.indeksPlus5(base) === c) s += 5 * w;
                if (this.MIRROR_MAPS.MISTIK_LAMA.map[base] === c) s += 3 * w;
                if (this.MIRROR_MAPS.MISTIK_BARU.map[base] === c) s += 2 * w;
                if (this.MIRROR_MAPS.CERMIN_10_LOSHU.map[base] === c) s += 2 * w;
            });
            return s;
        };
        const gunaL4 = new Set();
        const baris123 = d3List.map(d3 => {
            const sumber = kolam.filter(c => !gunaL4.has(c));
            const calon = sumber.length ? sumber : kolam;
            let best = calon[0], maxS = -1;
            calon.forEach(c => { const s = skorP(d3, c); if (s > maxS) { maxS = s; best = c; } });
            gunaL4.add(best);
            return [...d3, best];
        });

        const sisa = kolam.filter(c => !gunaL4.has(c)), paksiHilang = sisa.length ? sisa[0] : kolam[0];
        const ekorDraw = nota4L ? nota4L.ekorDraw : 0;
        const p1Rng = piramid ? piramid.ringkas.satuD : this.MIRROR_MAPS.MISTIK_LAMA.map[paksiHilang];
        const p1Pnh = piramid ? piramid.penuh.satuD : this.MIRROR_MAPS.MISTIK_BARU.map[paksiHilang];

        const baris4 = [];
        const add4 = d => { const v = Number(d); if (!isNaN(v) && v >= 0 && v <= 9 && !baris4.includes(v) && baris4.length < 4) baris4.push(v); };
        sisa.forEach(add4);
        add4(ekorDraw);
        add4(p1Rng);
        add4(p1Pnh);
        [this.indeksPlus5(paksiHilang), this.MIRROR_MAPS.MISTIK_LAMA.map[paksiHilang], this.MIRROR_MAPS.MISTIK_BARU.map[paksiHilang]].forEach(add4);
        for (let d = 0; baris4.length < 4 && d <= 9; d++) add4(d);

        return { grid: [...baris123, baris4.slice(0, 4)], baris1: baris123[0], baris2: baris123[1], baris3: baris123[2], baris4: baris4.slice(0, 4), paksiHilang, hilang3D };
    }

    semakBayanganTerus(a, b, c, m = "INDEX_PLUS5") {
        const pu = this.dapatkanInfoCermin(m).map;
        if (pu[a] === c || pu[b] === c) return { lulus: true, jenis: this.dapatkanInfoCermin(m).nama };
        for (const [k, info] of Object.entries(this.MIRROR_MAPS)) if (k !== m && (info.map[a] === c || info.map[b] === c)) return { lulus: true, jenis: info.nama };
        return { lulus: false, jenis: null };
    }

    ekstrakLaluanBersambung3x3(g) {
        const set = new Set(); if (!g || g.length !== 3) return set;
        const jr = (r1, c1, r2, c2) => !(r1 === r2 && c1 === c2) && Math.abs(r1 - r2) <= 1 && Math.abs(c1 - c2) <= 1;
        for (let r1 = 0; r1 < 3; r1++) for (let c1 = 0; c1 < 3; c1++)
            for (let r2 = 0; r2 < 3; r2++) for (let c2 = 0; c2 < 3; c2++) if (jr(r1, c1, r2, c2))
                for (let r3 = 0; r3 < 3; r3++) for (let c3 = 0; c3 < 3; c3++)
                    if (!(r3 === r1 && c3 === c1) && !(r3 === r2 && c3 === c2) && jr(r2, c2, r3, c3)) {
                        const v = [g[r1][c1], g[r2][c2], g[r3][c3]];
                        if (new Set(v).size === 3) set.add(v.map(String).sort().join(''));
                    }
        return set;
    }

    ekstrakLaluan3D(g) {
        if (!g || g.length !== 3) return [];
        const l = [
            [g[0][0], g[0][1], g[0][2]], [g[1][0], g[1][1], g[1][2]], [g[2][0], g[2][1], g[2][2]],
            [g[0][0], g[1][0], g[2][0]], [g[0][1], g[1][1], g[2][1]], [g[0][2], g[1][2], g[2][2]],
            [g[0][0], g[1][1], g[2][2]], [g[0][2], g[1][1], g[2][0]],
            [g[0][0], g[0][1], g[1][0]], [g[0][1], g[0][2], g[1][2]], [g[2][0], g[1][0], g[2][1]], [g[2][2], g[1][2], g[2][1]],
            [g[0][1], g[1][1], g[1][0]], [g[0][1], g[1][1], g[1][2]], [g[2][1], g[1][1], g[1][0]], [g[2][1], g[1][1], g[1][2]],
            [g[0][0], g[0][1], g[1][1]], [g[0][0], g[1][0], g[1][1]], [g[0][2], g[0][1], g[1][1]], [g[0][2], g[1][2], g[1][1]],
            [g[2][0], g[1][0], g[1][1]], [g[2][0], g[2][1], g[1][1]], [g[2][2], g[1][2], g[1][1]], [g[2][2], g[2][1], g[1][1]]
        ];
        return l.map(a => a.join(''));
    }

    ekstrakKotakTarikh(g) {
        const kotak4D = [], setKotakTarikh = new Set(), set3D = new Set();
        if (g && g.length === 3) {
            [[g[0][0], g[0][1], g[1][0], g[1][1]], [g[0][1], g[0][2], g[1][1], g[1][2]], [g[1][0], g[1][1], g[2][0], g[2][1]], [g[1][1], g[1][2], g[2][1], g[2][2]]].forEach(box => {
                if (new Set(box).size === 4) {
                    const norm = box.map(String).sort().join('');
                    if (!setKotakTarikh.has(norm)) { setKotakTarikh.add(norm); kotak4D.push({ nombor: norm, jenis: "O" }); }
                    const sa = box.map(String);
                    for (let i = 0; i < 4; i++) { const sub = sa.filter((_, k) => k !== i); if (new Set(sub).size === 3) set3D.add(sub.sort().join('')); }
                }
            });
        }
        return { kotak4D, kandidat3D: Array.from(set3D), setKotakTarikh };
    }

    ekstrakKotak4x4(m) {
        const peta = new Map(), setJ = new Set(), setS = new Set(), set3D = new Set();
        const add = (arr, isJ) => {
            const u = new Set(arr); if (u.size < 3) return;
            const norm = arr.map(String).sort().join('');
            setS.add(norm); if (isJ) setJ.add(norm);
            const sed = peta.get(norm);
            if (!sed || (isJ && !sed.isJambatan)) peta.set(norm, { nombor: norm, isJambatan: isJ || (sed?.isJambatan || false), bilUnik: u.size });
            const sa = arr.map(String);
            for (let i = 0; i < 4; i++) { const sub = sa.filter((_, k) => k !== i); if (new Set(sub).size === 3) set3D.add(sub.sort().join('')); }
        };
        if (m && m.length === 4) {
            for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) add([m[r][c], m[r][c + 1], m[r + 1][c], m[r + 1][c + 1]], r >= 1);
            for (let c = 0; c < 4; c++) add([m[0][c], m[1][c], m[2][c], m[3][c]], true);
        }
        return { kotak4D: Array.from(peta.values()), kandidat3D: Array.from(set3D), setKotakJambatanMDB: setJ, setKotakSemua: setS };
    }

    parseHeatPairs(raw) {
        const p = new Map(); if (!raw) return p;
        raw.toString().split(/[,;\n]+/).forEach(it => { const m = it.trim().match(/^(\d{2})(?:\s*[:=\-·]\s*(\d+))?$/); if (m) p.set(m[1], m[2] ? parseInt(m[2], 10) : 42); });
        return p;
    }

    binaMatriksKedudukan(induk, hist) {
        const base = this.PROFIL_KEDUDUKAN_GD.map(r => [...r]);
        [induk, ...hist].filter(Boolean).slice(0, 60).forEach(n => n.split('').forEach((c, pos) => { if (pos < 4) base[pos][Number(c)] += 4; }));
        return base;
    }

    susunTegak4D(norm4D, mk, heatMap) {
        const permSet = new Set();
        const gp = (cur, baki) => { if (!baki.length) { permSet.add(cur); return; } for (let i = 0; i < baki.length; i++) gp(cur + baki[i], baki.slice(0, i).concat(baki.slice(i + 1))); };
        gp("", norm4D.split(''));
        let best = norm4D, bestS = -Infinity, hitP = [];
        permSet.forEach(perm => {
            let s = 0; const d = perm.split('').map(Number), hits = [];
            for (let pos = 0; pos < 4; pos++) s += (mk[pos][d[pos]] - 115) * 0.25;
            [perm.slice(0, 2), perm.slice(1, 3), perm.slice(2, 4)].forEach((p, idx) => {
                if (heatMap.has(p)) { const f = heatMap.get(p); s += Math.max(1.5, (f - 34.5) * 0.45); if (f >= 40) hits.push(`${p}(${f})`); }
                else if (this.PAIR_SEJUK_GD.has(p)) s -= 2.2;
                if ((Number(p[0]) % 2) !== (Number(p[1]) % 2)) s += 0.6;
                if (idx === 2 && (d[3] === 0 || d[3] === 5 || d[3] === 3)) s += 0.5;
            });
            if (s > bestS) { bestS = s; best = perm; hitP = hits; }
        });
        return { tegak: best, skorTegak: Number(bestS.toFixed(2)), pairPanasPadan: hitP };
    }

    kiraVektorKoordinatGD(induk, hist, enableCermin = true, m = "INDEX_PLUS5") {
        const pod = [induk, ...hist.slice(0, 2)].filter(Boolean), sp = new Map();
        const add = (x, y, v) => { if (x !== y) { const k = [x, y].sort((a, b) => a - b).join(''); sp.set(k, (sp.get(k) || 0) + v); } };
        pod.forEach((num, idx) => {
            const [d1, d2, d3, d4] = num.split('').map(Number), w = idx === 0 ? 1.0 : (idx === 1 ? 0.72 : 0.55);
            const j = Math.round(Math.hypot(d3 - d1, d4 - d2)) % 10, s1 = (d1 + d4) % 10, s2 = (d2 + d3) % 10;
            const c = [[s1, s2], [s1, j], [s2, j], [d1, d4], [d2, d3]];
            if (enableCermin) { const b1 = this.bayanganDigit(s1, m), b2 = this.bayanganDigit(s2, m); c.push([b1, s2], [s1, b2], [b1, b2]); }
            c.forEach(([x, y]) => add(x, y, 11 * w));
        });
        if (enableCermin && induk) {
            const du = [...new Set(this.cerminkanString(induk, m).split('').map(Number))];
            for (let i = 0; i < du.length; i++) for (let j = i + 1; j < du.length; j++) add(du[i], du[j], 6.0);
        }
        return sp;
    }

    tapisSlotPintar(list, sasaran, opsi = {}) {
        const { hadBiasa = 3, lockDigit = null, hadLock = 4, hadJurang = 4.5, hadKeras = false, sudahAdaGlobal = null, kiraanDigitGlobal = null } = opsi;
        const hasil = [], ada = sudahAdaGlobal || new Set(), kira = kiraanDigitGlobal || Array(10).fill(0);
        const ln = (lockDigit !== null && lockDigit !== undefined && lockDigit !== "") ? Number(lockDigit) : -1;
        const baki = list.filter(x => !ada.has(x.nombor));
        const langgar = it => [...new Set(it.nombor.split('').map(Number))].some(d => kira[d] >= (d === ln ? hadLock : hadBiasa));
        while (hasil.length < sasaran && baki.length) {
            let idx = 0;
            if (langgar(baki[0])) {
                const ig = baki.findIndex((x, k) => k > 0 && !langgar(x));
                if (ig !== -1 && (hadKeras || (baki[0].skor - baki[ig].skor) <= hadJurang)) idx = ig;
            }
            const t = baki.splice(idx, 1)[0];
            if (!ada.has(t.nombor)) { hasil.push(t); ada.add(t.nombor); [...new Set(t.nombor.split('').map(Number))].forEach(d => kira[d]++); }
        }
        return hasil;
    }

    binaGridAnjakan(top3, shift) { return top3.map(n => n.split('').map(c => (Number(c) + shift) % 10)); }

    ekstrakPolaOGrid(g) {
        const iboxSet = new Set(), tegakSet = new Set();
        if (!g || g.length < 2) return { iboxSet, tegakSet };
        for (let r = 0; r < g.length - 1; r++) for (let c = 0; c < g[r].length - 1; c++) {
            const ring = [g[r][c], g[r][c + 1], g[r + 1][c + 1], g[r + 1][c]];
            iboxSet.add([...ring].sort().join(''));
            for (let i = 0; i < 4; i++) {
                tegakSet.add([0, 1, 2, 3].map(k => ring[(i + k) % 4]).join(''));
                tegakSet.add([0, 1, 2, 3].map(k => ring[(i - k + 4) % 4]).join(''));
            }
        }
        return { iboxSet, tegakSet };
    }

    sediakanKonteksAnjakan(pod = []) {
        const top3 = (pod || []).filter(s => /^\d{4}$/.test(s)).slice(0, 3);
        const setDigitPodium = new Set(top3.join('').split('').map(Number));
        const bayanganPodiumSet = new Set(), bayanganPodiumKembar = [];
        top3.forEach(num => {
            const norm = this.cerminkanString(num, "INDEX_PLUS5").split('').sort().join('');
            bayanganPodiumSet.add(norm);
            if (new Set(norm.split('')).size === 3) {
                const k = {}; let dup = norm[0];
                norm.split('').forEach(c => { k[c] = (k[c] || 0) + 1; if (k[c] === 2) dup = c; });
                bayanganPodiumKembar.push({ norm, asal: num, digitKembar: dup });
            }
        });
        const o9 = top3.length >= 3 ? this.ekstrakPolaOGrid(this.binaGridAnjakan(top3, 9)) : { iboxSet: new Set(), tegakSet: new Set() };
        const baris3Set = top3.length >= 3 ? new Set(this.binaGridAnjakan(top3, 3).map(r => [...r].sort().join(''))) : new Set();
        return { top3, setDigitPodium, bayanganPodiumSet, bayanganPodiumKembar, o9, baris3Set };
    }

    skorStrukturF4D(norm, setPod = null) {
        const d = norm.split('').map(Number), u = new Set(d).size, jml = d.reduce((a, b) => a + b, 0);
        const gj = d.filter(x => x % 2 === 1).length, bs = d.filter(x => x >= 5).length;
        let skor = 0; const cat = [];
        if (u === 4) {
            if (jml >= 14 && jml <= 23) skor += 3.0; else if (jml < 10 || jml > 27) { skor -= 2.5; cat.push("JmlEkstrem"); }
            if (gj === 0 || gj === 4) { skor -= 3.0; cat.push("GG-Ekstrem"); }
            if (bs === 0 || bs === 4) { skor -= 3.0; cat.push("BK-Ekstrem"); }
        }
        if (setPod && setPod.size) {
            const bh = d.filter(x => !setPod.has(x)).length;
            if (bh >= 1 && bh <= 2) skor += 3.0; else if (bh === 0) { skor -= 2.5; cat.push("0-Hilang"); }
        }
        return { skor, jumlah: jml, catatan: cat };
    }

    // === PENJANAAN 2D (KONSENSUS + PIRAMID + 2D DRAW ID + 5x5 + f_K + MDB) ===
    jana2D(vektor2D, missing, streakHilang, kunciUtama, kunciSekunder, mt, m4x4, paksi1D, modHari, nota, enableCermin, d7, heatMap, kons2D, p5, nota4L, piramid, fK, zonSauh) {
        const peta = new Map(), setMDB = new Set((mt?.grid || []).flat().map(Number)), paksi = mt.pusat, isSolo = modHari.isSoloGD;
        const add = (a, b, v) => { const k = [a, b].sort((x, y) => x - y).join(''); peta.set(k, (peta.get(k) || 0) + v); };

        const g = mt.grid, setJiranMDB = new Set();
        [[0, 1], [1, 0], [1, 1], [1, -1]].forEach(([dr, dc]) => {
            for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
                const nr = r + dr, nc = c + dc;
                if (nr >= 0 && nr < 3 && nc >= 0 && nc < 3 && g[r][c] !== g[nr][nc]) {
                    const a = g[r][c], b = g[nr][nc];
                    setJiranMDB.add([a, b].sort((x, y) => x - y).join(''));
                    add(a, b, (isSolo ? 4.2 : 3.0) + (a !== paksi && b !== paksi ? 1.4 : 0));
                }
            }
        });
        vektor2D.forEach((v, k) => peta.set(k, (peta.get(k) || 0) + v));
        if (m4x4?.length === 4) {
            for (let r = 1; r < 3; r++) for (let c = 0; c < 4; c++) {
                if (m4x4[r][c] !== m4x4[r + 1][c]) add(m4x4[r][c], m4x4[r + 1][c], 2.8);
                if (c < 3 && m4x4[r][c] !== m4x4[r][c + 1]) add(m4x4[r][c], m4x4[r][c + 1], 2.2);
            }
        }
        for (let i = 0; i < missing.length; i++) {
            for (let j = i + 1; j < missing.length; j++) add(missing[i], missing[j], 4.2);
            kunciUtama.forEach(u => { if (missing[i] !== u) add(missing[i], u, 3.8); });
        }
        if (paksi1D?.digitRakanAktif) paksi1D.digitRakanAktif.forEach(r => add(paksi1D.paksi, r, 3.6));

        const setD7T = new Set(d7?.pairTindihan || []), setKons = new Set(kons2D?.konsensus || []), setEkor = new Set(kons2D?.ekorSemalam || []);
        if (kons2D) {
            kons2D.konsensus.forEach(p => add(Number(p[0]), Number(p[1]), 11.0));
            kons2D.lompat1.forEach(p => add(Number(p[0]), Number(p[1]), 2.5));
        }
        if (p5?.topPanas) p5.topPanas.forEach(x => add(Number(x.pair[0]), Number(x.pair[1]), 7.2));

        // Sumbangan Piramid 2D, Nota Lajur 4, Zon Sauh Draw ID & f_K
        const setPir2D = new Set(piramid?.pair2D || []);
        setPir2D.forEach(p => { if (p[0] !== p[1]) add(Number(p[0]), Number(p[1]), 6.8); });

        const setNotaL4 = new Set(nota4L?.semuaPair || []);
        const setSauh2D = new Set((zonSauh?.pairSauhList || []).slice(0, 10));
        if (nota4L) {
            nota4L.pairLajur4.forEach(p => add(Number(p[0]), Number(p[1]), 4.5));
            nota4L.pairBaris4.forEach(p => add(Number(p[0]), Number(p[1]), 5.2));
        }
        (zonSauh?.pairSauhList || []).slice(0, 8).forEach((p, idx) => add(Number(p[0]), Number(p[1]), Math.max(2.5, 6.0 - idx * 0.5)));
        (fK?.senarai2D || []).slice(0, 6).forEach(p => add(Number(p[0]), Number(p[1]), 4.0));
        if (heatMap?.size) heatMap.forEach((f, p) => { if (f >= 38) add(Number(p[0]), Number(p[1]), Math.min((f - 34) * 0.3, 4.5)); });

        const semua = [];
        peta.forEach((skorAsas, nombor) => {
            const [d1, d2] = nombor.split('').map(Number);
            let skor = skorAsas;
            if (missing.includes(d1)) skor += 2.2; if (missing.includes(d2)) skor += 2.2;
            if (streakHilang?.[d1] >= 3) skor += 1.4; if (streakHilang?.[d2] >= 3) skor += 1.4;
            if (kunciUtama.includes(d1) || kunciUtama.includes(d2)) skor += 1.8;
            if (setKons.has(nombor)) skor += 5.0;
            if (p5?.setPanas?.has(nombor)) skor += 3.8;
            if (setPir2D.has(nombor)) skor += 4.5;
            if (setSauh2D.has(nombor) && (setNotaL4.has(nombor) || missing.includes(d1) || missing.includes(d2))) skor += 4.5;
            if (setEkor.has(nombor) && !setKons.has(nombor) && !p5?.setPanas?.has(nombor) && !setPir2D.has(nombor)) skor -= 2.5;
            if (setMDB.has(d1) && setMDB.has(d2)) skor += isSolo ? 5.2 : 3.2;

            semua.push({
                nombor, skor: Number(skor.toFixed(2)),
                isKonsensus: setKons.has(nombor), isParitiPanas: Boolean(p5?.setPanas?.has(nombor)),
                isNotaL4: setNotaL4.has(nombor), isPir2D: setPir2D.has(nombor),
                isSauhDrawID: setSauh2D.has(nombor), isJiranMDB: setJiranMDB.has(nombor), isKembar: d1 === d2
            });
        });
        return semua.sort((a, b) => b.skor - a.skor).slice(0, 12);
    }

    // === ENJIN 3 MOD 3D: 'drawid' (Sharp 2D Draw ID + Piramid + f_K) | 'kunci2d' | 'asal' ===
    susun3D(
        mt, kotakTarikh, m4x4, kotak4x4, m3Teras, m3Bayang, nota, cUnik, hasil2D,
        missing, streakHilang, lockDom, kunciUtama, kunciSekunder, paksi1D, modHari,
        enableCermin, mirrorMode, d7, heatMap, indukBayang, kons2D, p5, nota4L,
        piramid, fK, zonSauh, mod3D = "drawid"
    ) {
        const petaCalon = new Map(), normkan = s => s.split('').sort().join(''), isSolo = modHari.isSoloGD;
        const paksiStr = String(mt.pusat), eBayangStr = mt?.pelengkapPlus5?.length ? String(mt.pelengkapPlus5[0]) : "";
        const setSambungMDB = this.ekstrakLaluanBersambung3x3(mt.grid);
        const setKT3 = new Set((kotakTarikh?.kandidat3D || []).map(normkan));
        const set4x4_3 = new Set((kotak4x4?.kandidat3D || []).map(normkan));
        const setTeras = this.ekstrakLaluanBersambung3x3(m3Teras);
        const setBayang = (enableCermin && m3Bayang) ? this.ekstrakLaluanBersambung3x3(m3Bayang) : new Set();
        const setNotaU = nota ? this.ekstrakLaluanBersambung3x3(nota.gridUtama) : new Set();
        const setNotaB = (nota && enableCermin) ? this.ekstrakLaluanBersambung3x3(nota.gridBayangan) : new Set();
        const setUnik3 = new Set((cUnik?.kandidat3D || []).map(normkan));

        const setDigitMDB = new Set((mt?.grid || []).flat().map(String));
        const setPel = new Set((mt?.pelengkapPlus5 || []).map(String));
        const setNotaG = nota ? new Set(nota.gridUtama.flat().map(String)) : new Set();
        const setHilangNota = nota ? new Set(nota.hilangUtama.map(String)) : new Set();
        const setNotaS = nota ? new Set([...setNotaG, ...setHilangNota, ...(enableCermin ? nota.gridBayangan.flat().map(String) : [])]) : new Set();
        const setHilang = new Set(missing.map(String)), setKU = new Set(kunciUtama.map(String));
        const semuaKunci = new Set([...kunciUtama, ...kunciSekunder].map(String)), lockStr = lockDom != null ? String(lockDom) : "";

        const senarai2DU = hasil2D.map(x => x.nombor).filter(p => p.length === 2 && p[0] !== p[1]);
        const konsPair = (kons2D?.konsensus || []).filter(p => p[0] !== p[1]);
        const paritiPair = p5 ? p5.topPanas.map(x => x.pair) : [];
        const notaPair = (nota4L?.semuaPair || []).filter(p => p[0] !== p[1]);
        const drawIDPair = [...new Set([...(nota4L?.pairDrawID || []), ...(nota4L?.semuaPair || []), ...(zonSauh?.pairSauhList || []).slice(0, 8)])].filter(p => p.length === 2 && p[0] !== p[1]);
        const d7Pair = (d7?.pairTindihan || []).filter(p => p[0] !== p[1]);

        const setPir3D = new Set((piramid?.tigaDUnik || []).map(x => x.norm));
        const setPir2D = new Set((piramid?.pair2D || []).filter(p => p[0] !== p[1]));
        const setPir1D = new Set((piramid?.satuDSet || []).map(String));
        const setFK3D = fK?.set3D || new Set();
        const setSauh2D = new Set(drawIDPair);
        const setSauh3D = new Set(zonSauh?.tigaDSauhList || []);

        const tapak2DKunci = [];
        const addTapak = list => list.forEach(p => { if (p && p.length === 2 && p[0] !== p[1] && !tapak2DKunci.includes(p)) tapak2DKunci.push(p); });
        addTapak(konsPair); addTapak(paritiPair.slice(0, 4)); addTapak(nota4L?.pairTindihan || []);
        addTapak(hasil2D.filter(x => !x.isKembar && (x.isNotaL4 || x.isJiranMDB)).slice(0, 4).map(x => x.nombor));
        addTapak(senarai2DU.slice(0, 6));
        const setTapakWajib = new Set(tapak2DKunci.slice(0, 8));
        const set2DHidup = new Set([...senarai2DU, ...konsPair, ...paritiPair, ...notaPair, ...setPir2D]);

        const daftar = (str3, bonus = 0, tagSumber = "") => {
            if (!str3 || str3.length !== 3) return;
            const norm = normkan(str3), arr = norm.split(''), u = new Set(arr);
            if (u.size < 3) return;
            const d0 = Number(arr[0]), d1 = Number(arr[1]), d2 = Number(arr[2]);
            const tigaP = [arr[0] + arr[1], arr[0] + arr[2], arr[1] + arr[2]];
            const bilTapakWajib = tigaP.filter(p => setTapakWajib.has(p)).length;
            const bilPairDrawID = tigaP.filter(p => setSauh2D.has(p)).length;
            const bil2DHidup = tigaP.filter(p => set2DHidup.has(p) || d7Pair.includes(p) || (heatMap && heatMap.has(p))).length;

            const adaPaksi = u.has(paksiStr);
            const dalamMDB = setSambungMDB.has(norm) || setKT3.has(norm);
            const bilMDB = arr.filter(d => setDigitMDB.has(d)).length, penuhMDB = bilMDB === 3;
            const dalam4x4 = set4x4_3.has(norm), dalamTeras = setTeras.has(norm), dalamBay = setBayang.has(norm);
            const dalamNota = setNotaU.has(norm), dalamNotaB = setNotaB.has(norm), dalamUnik = setUnik3.has(norm);
            const adaPel = arr.some(d => setPel.has(d));
            const bilHilang = arr.filter(d => setHilang.has(d)).length;

            const isPir3D = setPir3D.has(norm);
            const isFK3D = setFK3D.has(norm);
            const isSauh3D = setSauh3D.has(norm);
            const padanPir2D = tigaP.some(p => setPir2D.has(p));
            const padanKons = konsPair.some(p => this.padanPairDalamNombor(norm, p));
            const padanP5 = paritiPair.some(p => this.padanPairDalamNombor(norm, p));
            const padanNotaL4 = notaPair.some(p => this.padanPairDalamNombor(norm, p));
            const padanD7 = d7Pair.some(p => this.padanPairDalamNombor(norm, p));

            // Saringan khusus ikut mod3D
            if (mod3D === "kunci2d") {
                if (bilTapakWajib === 0) return;
                if (!dalamMDB && !dalam4x4 && !(bilMDB === 2 && adaPel) && bilTapakWajib < 2) return;
            } else if (mod3D === "drawid") {
                const sahSharp = isPir3D || isFK3D || (bilPairDrawID >= 1 && (dalamMDB || dalam4x4 || isSauh3D));
                if (!sahSharp) return;
            }

            const b0 = this.semakBayanganTerus(d0, d1, d2, mirrorMode);
            const b1 = this.semakBayanganTerus(d0, d2, d1, mirrorMode);
            const b2 = this.semakBayanganTerus(d1, d2, d0, mirrorMode);
            const jenisB = b0.jenis || b1.jenis || b2.jenis || null;
            const lulusBay = Boolean(jenisB) || dalamBay || dalamNotaB || adaPel || isPir3D || isFK3D;

            const bilSN = arr.filter(d => setNotaG.has(d)).length, bilSAll = arr.filter(d => setNotaS.has(d)).length, adaHN = arr.some(d => setHilangNota.has(d));
            const isZon2 = !adaPaksi && (penuhMDB || (bilMDB === 2 && adaPel)) && (dalamNota || bilSN === 3 || (bilSN === 2 && (adaPel || adaHN)));
            const isZon1 = !isZon2;

            const lulusHot = mod3D === "drawid"
                ? (isPir3D || isFK3D || (bilPairDrawID >= 1 && (dalamMDB || dalam4x4 || isSauh3D)))
                : (mod3D === "kunci2d"
                    ? (bilTapakWajib >= 1 && (dalamMDB || dalam4x4 || (bilMDB === 2 && adaPel)))
                    : ((dalamMDB || isZon2 || padanKons || padanP5 || (penuhMDB && (dalam4x4 || dalamTeras || dalamNota))) && (bil2DHidup >= 2 || padanKons || (isZon2 && bilSAll >= 3))));
            const lulusSolid = lulusBay && (dalamBay || dalamNotaB || dalamMDB || dalam4x4 || dalamTeras || bilHilang >= 1 || bil2DHidup >= 1);
            if (!lulusHot && !lulusSolid) return;
            if (mod3D === "asal" && isSolo && !penuhMDB && !(bilMDB === 2 && adaPel) && !dalamBay && !dalamNotaB && !padanKons) return;

            let skor = bonus;
            if (dalamMDB) skor += isSolo ? 10.5 : 7.5;
            if (penuhMDB) skor += isSolo ? 6.5 : 4.5;
            if (dalam4x4) skor += 6.0;
            if (dalamTeras) skor += isSolo ? 3.5 : 4.8;
            if (dalamBay) skor += 3.8;
            if (dalamNota) skor += 3.2;
            if (dalamUnik) skor += 1.8;

            if (mod3D === "drawid") {
                if (isPir3D) skor += 12.0;
                if (isFK3D) skor += 11.0;
                if (isSauh3D) skor += 8.5 + (zonSauh?.tigaDSauhMap?.get(norm) || 0);
                skor += bilPairDrawID * 5.2;
                if (padanPir2D) skor += 5.0;
                if (arr.some(d => setPir1D.has(d))) skor += 3.5;
                if (fK?.kunciBulat2Sah && u.has("2")) skor += 4.5;
                if (bilHilang === 1 || bilHilang === 2) skor += 5.5;
                else if (bilHilang === 0 || bilHilang === 3) skor -= 3.5;
            } else if (mod3D === "kunci2d") {
                skor += bilTapakWajib * 6.5;
                if (bilHilang === 1 || bilHilang === 2) skor += 4.5;
                else if (bilHilang === 0 || bilHilang === 3) skor -= 3.5;
            }

            if (bil2DHidup === 3) skor += 5.5; else if (bil2DHidup === 2) skor += 3.2;
            if (jenisB) skor += 2.5;
            if (adaPel && (dalamTeras || dalamBay || dalam4x4 || bilMDB === 2)) skor += 3.2;
            if (padanKons) skor += 6.0;
            if (padanP5) skor += 4.8;
            if (padanNotaL4) skor += 4.0;
            if (padanD7) skor += 2.0;

            let bK = 0, bS = 0;
            arr.forEach(d => {
                if (setHilang.has(d)) skor += 2.0;
                if (streakHilang?.[Number(d)] >= 3) bS += 1.4;
                if (setKU.has(d)) bK += 1.8; else if (semuaKunci.has(d)) bK += 0.9;
            });
            skor += Math.min(bK, 4.0) + Math.min(bS, 2.8) + (lockStr && u.has(lockStr) ? 1.5 : 0) + (this.adaPasanganPlus5(norm) ? 1.6 : 0);

            const sed = petaCalon.get(norm);
            if (!sed || skor > sed.skor) {
                petaCalon.set(norm, {
                    nombor: norm, norm, shadowPaksi: this.janaShadowPaksi(norm, paksiStr, eBayangStr),
                    skor: Number(skor.toFixed(2)), isZon1, isZon2, lulusLaluanHot: lulusHot, lulusLaluanSolid: lulusSolid,
                    dalamMDB, penuhDalamMDB: penuhMDB, dalam4x4, padanDrawTindihan: padanD7, padanKonsensus: padanKons,
                    padanPariti: padanP5, isPir3D, isFK3D, isSauh3D, bilPairDrawID, bilTapakWajib, bilHilang,
                    tagSharp: tagSumber || (sed?.tagSharp || "")
                });
            }
        };

        // Sumber calon ikut mod
        (piramid?.tigaDUnik || []).forEach(x => daftar(x.norm, 4.5, `Piramid ${x.sumber}`));
        (fK?.senarai3D || []).forEach(n3 => daftar(n3, 4.5, `f_K(K=${fK.K})`));
        (zonSauh?.tigaDSauhList || []).slice(0, 28).forEach(n3 => daftar(n3, 3.8, "Zon Sauh Draw ID"));

        const pengikatC = [...new Set([...setDigitMDB, ...setPel, ...setHilang, ...setKU, ...setPir1D])];
        const kolamPair = mod3D === "drawid"
            ? [...new Set([...drawIDPair, ...setPir2D, ...paritiPair.slice(0, 4), ...konsPair])]
            : [...new Set([...tapak2DKunci, ...senarai2DU, ...konsPair, ...paritiPair, ...notaPair, ...d7Pair])];
        kolamPair.forEach(p2 => {
            if (!p2 || p2.length !== 2 || p2[0] === p2[1]) return;
            pengikatC.forEach(cStr => { if (!p2.includes(cStr)) daftar(p2 + cStr, setSauh2D.has(p2) ? 3.5 : 1.5, setSauh2D.has(p2) ? "2D Draw ID" : ""); });
        });

        setSambungMDB.forEach(c => daftar(c, 3.0));
        setKT3.forEach(c => daftar(c, 3.0));
        set4x4_3.forEach(c => daftar(c, 2.8));
        if (mod3D === "asal") {
            setTeras.forEach(c => daftar(c, 2.0)); setBayang.forEach(c => daftar(c, 2.2));
            setNotaU.forEach(c => daftar(c, 2.0)); setNotaB.forEach(c => daftar(c, 2.0)); setUnik3.forEach(c => daftar(c, 1.5));
            const iris = [...setDigitMDB].filter(d => d !== paksiStr && setNotaG.has(d));
            const kz = [...new Set([...iris, ...setPel, ...setHilangNota])];
            if (kz.length >= 3) this.janaKombinasi(kz, 3).forEach(k => daftar(k.join(''), 4.0));
            if (indukBayang) {
                const du = [...new Set(indukBayang.split(''))];
                if (du.length === 3) daftar(du.join(''), 2.2);
                else if (du.length === 4) for (let i = 0; i < 4; i++) daftar(du.filter((_, k) => k !== i).join(''), 1.8);
            }
        }

        const semua = Array.from(petaCalon.values()).sort((a, b) => b.skor - a.skor);
        const sudah = new Set(), k3 = Array(10).fill(0);
        const op3 = { hadBiasa: 3, lockDigit: lockDom, hadLock: 4, hadJurang: 4.5, sudahAdaGlobal: sudah, kiraanDigitGlobal: k3 };

        // Bina 3 Teras 3D Sharp (Slot #1 Piramid, Slot #2 f_K, Slot #3 Zon Sauh Draw ID)
        const sharp3Teras = [];
        const gunaSharp = new Set();
        const pilihSlotSharp = (pred, labelSlot) => {
            const c = semua.find(x => !gunaSharp.has(x.norm) && pred(x));
            if (c) { gunaSharp.add(c.norm); sharp3Teras.push({ ...c, labelSlot }); }
        };
        pilihSlotSharp(x => x.isPir3D && (x.dalamMDB || x.penuhDalamMDB || x.dalam4x4), "#1 Piramid × MDB");
        if (sharp3Teras.length < 1) pilihSlotSharp(x => x.isPir3D || (x.dalamMDB && x.bilHilang >= 1), "#1 Piramid/MDB");
        pilihSlotSharp(x => x.isFK3D && x.bilHilang >= 1, "#2 Math f_K × Hilang");
        if (sharp3Teras.length < 2) pilihSlotSharp(x => x.isFK3D || x.bilHilang >= 2, "#2 Math f_K / Hilang");
        pilihSlotSharp(x => (x.isSauh3D || x.bilPairDrawID >= 1) && (x.dalamMDB || x.dalam4x4), "#3 Zon Draw ID");
        while (sharp3Teras.length < 3 && semua.length > sharp3Teras.length) {
            pilihSlotSharp(() => true, `#${sharp3Teras.length + 1} Teras MDB`);
        }

        let hasil3DHot = [];
        if (mod3D === "drawid") {
            sharp3Teras.forEach(s => { hasil3DHot.push(s); sudah.add(s.norm); s.norm.split('').forEach(ch => k3[Number(ch)]++); });
            hasil3DHot = [...hasil3DHot, ...this.tapisSlotPintar(semua.filter(x => x.lulusLaluanHot), Math.max(0, 4 - hasil3DHot.length), op3)];
        } else {
            hasil3DHot = [
                ...this.tapisSlotPintar(semua.filter(x => x.lulusLaluanHot && x.isZon1), 2, op3),
                ...this.tapisSlotPintar(semua.filter(x => x.lulusLaluanHot && x.isZon2), 2, op3)
            ];
            if (hasil3DHot.length < 4) hasil3DHot = [...hasil3DHot, ...this.tapisSlotPintar(semua.filter(x => x.lulusLaluanHot), 4 - hasil3DHot.length, op3)];
            hasil3DHot.sort((a, b) => b.skor - a.skor);
        }

        const cSolid = semua.filter(x => !sudah.has(x.norm) && x.lulusLaluanSolid).map(x => ({ ...x, isSolidBayangan: true }));
        const opS = { hadBiasa: 3, lockDigit: lockDom, hadLock: 4, hadJurang: 4.5, sudahAdaGlobal: sudah, kiraanDigitGlobal: Array(10).fill(0) };
        let hasil3DNormal = [
            ...this.tapisSlotPintar(cSolid.filter(x => x.isZon1), 1, opS),
            ...this.tapisSlotPintar(cSolid.filter(x => x.isZon2), 1, opS)
        ];
        if (hasil3DNormal.length < 2) hasil3DNormal = [...hasil3DNormal, ...this.tapisSlotPintar(cSolid.length ? cSolid : semua, 2 - hasil3DNormal.length, opS)];
        hasil3DNormal.sort((a, b) => b.skor - a.skor);

        return { hasil3DHot, hasil3DNormal, sharp3Teras, tapak2DKunci: tapak2DKunci.slice(0, 8), semua3DCalon: semua.slice(0, 18) };
    }

    susun4D(
        h3Hot, h3Norm, h2D, missing, streakHilang, lockDom, kunciUtama, kunciSekunder, jawa, bazi, m4x4,
        kotak4x4, m3Teras, m3Bayang, mt, kotakTarikh, cUnik, paksi1D, modHari, nota,
        enableCermin, d7, mirrorMode, indukBayang, enableHeatTegak, mk, heatMap, setRekod, pod, kons2D, p5, nota4L, piramid, fK, zonSauh
    ) {
        const peta = new Map(), isSolo = modHari.isSoloGD, pStr = String(mt.pusat), eStr = mt?.pelengkapPlus5?.length ? String(mt.pelengkapPlus5[0]) : "";
        const kAnj = this.sediakanKonteksAnjakan(pod);
        const semuaK = new Set([...kunciUtama, ...kunciSekunder].map(String)), setH = new Set(missing.map(String)), setKU = new Set(kunciUtama.map(String));
        const setMDB = new Set((mt?.grid || []).flat().map(String)), setPel = new Set((mt?.pelengkapPlus5 || []).map(String));
        const setKT = kotakTarikh?.setKotakTarikh || new Set(), set4J = kotak4x4?.setKotakJambatanMDB || new Set(), set4S = kotak4x4?.setKotakSemua || new Set();
        const konsP = kons2D?.konsensus || [], p5P = p5 ? p5.topPanas.map(x => x.pair) : [], notaP = nota4L?.semuaPair || [];
        const pir4DSet = new Set([piramid?.ringkas?.empatD, piramid?.ringkas?.empatDSh, piramid?.penuh?.empatD, piramid?.penuh?.empatDSh].filter(Boolean).map(s => s.split('').sort().join('')));
        const sauhPairSet = new Set((zonSauh?.pairSauhList || []).slice(0, 8));

        const setKuning = new Set();
        const gab = (a, b) => { if (!a || !b) return; const s = new Set([...a, ...b]); if (s.size === 4) setKuning.add([...s].sort().join('')); };
        [...konsP, ...(piramid?.pair2D || [])].forEach(k => { [...p5P, ...notaP].forEach(p => gab(k, p)); });

        const daftar = (str4, bonus = 0, jenis = "") => {
            if (!str4 || str4.length !== 4) return;
            const norm = str4.split('').sort().join(''), arr = norm.split(''), u = new Set(arr);
            if (u.size < 4) return;
            const pMDB = arr.filter(c => setMDB.has(c)).length, adaPel = arr.some(c => setPel.has(c));
            const pKun = setKuning.has(norm), pPir4 = pir4DSet.has(norm);
            if (pMDB < 2 || (pMDB === 2 && !pKun && !pPir4) || (pMDB === 3 && !adaPel && !pKun && !pPir4)) return;

            let skor = bonus + (pMDB === 4 ? (isSolo ? 9.5 : 6.5) : (adaPel ? 4.5 : 0));
            if (setKT.has(norm)) skor += 5.0; if (set4J.has(norm)) skor += 5.5; else if (set4S.has(norm)) skor += 3.5;
            if (pPir4) skor += 6.5;

            const tag = [];
            h3Hot.slice(0, 3).forEach((h, i) => { if (h.norm.split('').every(c => norm.includes(c))) { skor += (4 - i) * 2.5 + 6.5; tag.push(`3D#${i + 1}`); } });
            h3Norm.forEach(s => { if (s.norm.split('').every(c => norm.includes(c))) skor += 4.5; });
            if (pKun) { skor += 6.5; tag.push("Kuning"); }
            if (konsP.some(p => this.padanPairDalamNombor(norm, p))) { skor += 4.5; tag.push("Kons"); }
            if (p5P.some(p => this.padanPairDalamNombor(norm, p))) { skor += 4.0; tag.push("5×5"); }
            if (Array.from(sauhPairSet).some(p => this.padanPairDalamNombor(norm, p))) { skor += 4.0; tag.push("DrawID"); }
            if (kAnj.o9.iboxSet.has(norm)) { skor += 3.5; tag.push("O+9"); }

            const st = this.skorStrukturF4D(norm, kAnj.setDigitPodium);
            skor += st.skor;
            u.forEach(d => { if (setH.has(d)) skor += 2.0; if (setKU.has(d)) skor += 1.5; else if (semuaK.has(d)) skor += 0.7; });
            if (this.adaPasanganPlus5(norm)) skor += 2.0;
            if (setRekod.has(norm) && !setKT.has(norm)) skor -= 3.5;

            const sed = peta.get(norm);
            if (!sed || skor > sed.skor) {
                peta.set(norm, {
                    nombor: norm, shadowPaksi: this.janaShadowPaksi(norm, pStr, eStr), skor: Number(skor.toFixed(2)),
                    padanKuning: pKun || tag.some(t => t.startsWith("3D#")), tagAnjakan: [...new Set(tag)], jenisPengikatD: jenis
                });
            }
        };

        setKuning.forEach(k => { if (new Set(k.split('')).size === 4) daftar(k, 8.0, "Kuning"); });
        pir4DSet.forEach(p4 => { if (new Set(p4.split('')).size === 4) daftar(p4, 7.0, "Piramid 4D"); });
        [...h3Hot, ...h3Norm].forEach((it, idx) => {
            const b = idx < 3 ? 7.5 : 5.0, ts = it.norm;
            const pengikat = [...new Set([...missing, ...(piramid?.satuDSet || []), ...kunciUtama, ...(mt?.pelengkapPlus5 || [])])].map(String);
            pengikat.forEach(m => { if (!ts.includes(m)) daftar(ts + m, b + 2.0, "Teras 3D + Kunci"); });
            ts.split('').map(Number).forEach(d => {
                const s = String(this.indeksPlus5(d));
                if (!ts.includes(s)) daftar(ts + s, b + 1.5, "Teras 3D + Bayang");
            });
        });
        if (kotakTarikh?.kotak4D) kotakTarikh.kotak4D.forEach(k => daftar(k.nombor, 4.5, "Kotak MDB"));
        if (kotak4x4?.kotak4D) kotak4x4.kotak4D.forEach(k => daftar(k.nombor, k.isJambatan ? 4.8 : 3.0, "Kotak 4×4"));

        let calon = Array.from(peta.values()).sort((a, b) => b.skor - a.skor).slice(0, 90);
        if (enableHeatTegak && mk) {
            calon = calon.map(it => {
                const inf = this.susunTegak4D(it.nombor, mk, heatMap || new Map());
                return { ...it, skor: Number((it.skor + Math.min(inf.pairPanasPadan.length * 1.8, 3.6)).toFixed(2)), tegak: inf.tegak };
            }).sort((a, b) => b.skor - a.skor);
        }
        return this.tapisSlotPintar(calon, 4, { hadBiasa: 3, lockDigit: lockDom, hadLock: 3, hadKeras: true, sudahAdaGlobal: new Set(), kiraanDigitGlobal: Array(10).fill(0) });
    }

    susun4DKembar(h3Hot, h3Norm, missing, lockDom, kunciUtama, mt, mk, heatMap, enableHeatTegak, piramid, fK) {
        const peta = new Map(), setH = new Set(missing.map(String)), setKU = new Set(kunciUtama.map(String));
        const addTwin = (norm, skor, sumber) => {
            const u = new Set(norm.split('')).size;
            if (norm.length !== 4 || u < 2 || u > 3) return;
            const sed = peta.get(norm);
            if (!sed || skor > sed.skor) peta.set(norm, { nombor: norm, skor: Number(skor.toFixed(2)), sumber });
        };

        // 1. Benih kembar dari f_K (cth 7337, 7227)
        (fK?.kembar4D || []).forEach(k4 => addTwin(k4.split('').sort().join(''), 26.0, "f_K Perpuluhan"));

        // 2. Benih Pep ↘ (xyx) dari Piramid Tarikh + pengikat Digit Hilang / 1D Piramid
        (piramid?.tigaDKembar || []).forEach(tk => {
            const pengikat = [...new Set([...missing, ...(piramid?.satuDSet || []), mt.pusat])].map(String);
            pengikat.forEach(d => {
                const n4 = (tk.norm + d).split('').sort().join('');
                addTwin(n4, 24.5 + (setH.has(d) ? 3.5 : 0) + (setKU.has(d) ? 2.0 : 0), `Piramid ${tk.sumber}`);
            });
        });

        // 3. Dari 3 Teras 3D Utama
        [...h3Hot.slice(0, 3), ...h3Norm.slice(0, 1)].forEach((it, idx) => {
            it.norm.split('').forEach(dup => {
                const n4 = (it.norm + dup).split('').sort().join('');
                const s = 21.0 + (3 - idx) * 1.5 + (setH.has(dup) ? 3.5 : 0) + (setKU.has(dup) ? 2.5 : 0) + (heatMap?.has(dup + dup) ? 3.5 : 0);
                addTwin(n4, s, "Teras 3D");
            });
        });

        let list = Array.from(peta.values()).sort((a, b) => b.skor - a.skor).slice(0, 16);
        if (enableHeatTegak && mk) {
            list = list.map(it => ({ ...it, tegak: this.susunTegak4D(it.nombor, mk, heatMap || new Map()).tegak }));
        }
        return list.slice(0, 4);
    }

    jana({
        mirrorMode = "INDEX_PLUS5", noInduk = "9037", drawDate = "", drawNoRaw = "", historyRaw = "", heatPairsRaw = "",
        enableCermin = true, enableCartaPlusMinus7 = true, enableDrawMinus7 = true, enableHeatTegak = true,
        rekodPenuh23 = {}, mod3D = "drawid"
    }) {
        const bersihInduk = (noInduk || "").replace(/\D/g, "").padStart(4, "0").slice(0, 4);
        const tarikhObj = this.parseTarikh(drawDate);
        const isoTarikh = `${tarikhObj.getFullYear()}-${String(tarikhObj.getMonth() + 1).padStart(2, '0')}-${String(tarikhObj.getDate()).padStart(2, '0')}`;
        const modHari = this.tentukanModHari(tarikhObj);
        const historyArr = this.ekstrakSejarah(historyRaw);
        const infoCermin = this.dapatkanInfoCermin(mirrorMode);
        const indukBayangan = enableCermin ? this.cerminkanString(bersihInduk, mirrorMode) : null;
        const drawEfektif = (drawNoRaw && drawNoRaw.trim()) ? drawNoRaw.trim() : this.kiraNoCabutanGD(tarikhObj);
        const heatPairsMap = enableHeatTegak ? this.parseHeatPairs(heatPairsRaw) : new Map();
        const matriksKedudukan = enableHeatTegak ? this.binaMatriksKedudukan(bersihInduk, historyArr) : null;

        const jawa = this.dapatkanKalendarJawa(tarikhObj), bazi = this.dapatkanElemenBazi(tarikhObj);
        const { utama: kunciUtama, sekunder: kunciSekunder } = this.kiraKunciTarikhUtamaSekunder(tarikhObj);
        const matriksTarikh = this.binaMatriksTarikh(tarikhObj), paksi1D = this.analisisPaksi1D(matriksTarikh);
        const kotakTarikh = this.ekstrakKotakTarikh(matriksTarikh.grid);
        const cartaNota = enableCartaPlusMinus7 ? this.binaCartaPlusMinus7(tarikhObj, mirrorMode) : null;
        const cartaDigitUnik = this.binaCartaDigitUnikGD(tarikhObj, drawEfektif);
        const drawMinus7 = enableDrawMinus7 ? this.kiraFormulaDrawMinus7(drawEfektif) : null;
        const nota4Lajur = this.kiraNota4Lajur(drawEfektif);
        const piramid = this.binaPiramidTarikh(tarikhObj);
        const pariti5x5 = this.kiraPariti5x5(rekodPenuh23, isoTarikh, 7);

        const { senaraiPodium, missing, streakHilang, tekananTinggi, lockDominan } = this.kesanNomborKunciLock(bersihInduk, historyArr, kunciUtama, bazi, matriksTarikh, cartaNota, enableCermin);
        const semuaPod = [bersihInduk, ...historyArr].filter(s => /^\d{4}$/.test(s));
        const podiumT1 = semuaPod.slice(0, 3), podiumT2 = semuaPod.length >= 6 ? semuaPod.slice(3, 6) : [];
        const konsensus2D = this.kiraKonsensus2D(podiumT1, podiumT2);
        const fK = this.kiraFormulaFK(podiumT1, tarikhObj, missing);

        const binaG9 = (list, lbl) => {
            const g = list.length ? this.binaGridAnjakan(list, 9) : [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
            const s = new Set(g.flat()), h = []; for (let i = 0; i <= 9; i++) if (!s.has(i)) h.push(i);
            return { grid: g, podiumAsal: list, hilang: h, labelSumber: lbl };
        };
        const gridPlus9T1 = binaG9(podiumT1, "T-1 (Semalam)");
        const gridPlus9T2 = binaG9(podiumT2.length ? podiumT2 : podiumT1, podiumT2.length ? "T-2 (2 Hari Lepas)" : "T-1 (Semalam)");

        const info4x4 = this.binaCarta4x4Hibrid(cartaDigitUnik, missing, kunciUtama, podiumT1, nota4Lajur, piramid);
        const m4x4 = info4x4.grid, kotak4x4 = this.ekstrakKotak4x4(m4x4);
        const zonSauh = this.ekstrakZonSauhDrawID(matriksTarikh.grid, m4x4, nota4Lajur?.drawStr || "", missing);

        const { grid: m3x3Teras, bayangan: m3B } = this.binaTeras3x3(bersihInduk, jawa, bazi, kunciUtama, mirrorMode);
        const m3x3Bayangan = enableCermin ? m3B : null;
        const vektor2D = this.kiraVektorKoordinatGD(bersihInduk, historyArr, enableCermin, mirrorMode);
        const setRekod = new Set([bersihInduk, ...historyArr.slice(0, 14)].map(s => s.split('').sort().join('')));

        const hasil2D = this.jana2D(vektor2D, missing, streakHilang, kunciUtama, kunciSekunder, matriksTarikh, m4x4, paksi1D, modHari, cartaNota, enableCermin, drawMinus7, heatPairsMap, konsensus2D, pariti5x5, nota4Lajur, piramid, fK, zonSauh);
        const { hasil3DHot, hasil3DNormal, sharp3Teras, tapak2DKunci, semua3DCalon } = this.susun3D(
            matriksTarikh, kotakTarikh, m4x4, kotak4x4, m3x3Teras, m3x3Bayangan, cartaNota, cartaDigitUnik, hasil2D,
            missing, streakHilang, lockDominan, kunciUtama, kunciSekunder, paksi1D, modHari, enableCermin, mirrorMode,
            drawMinus7, heatPairsMap, indukBayangan, konsensus2D, pariti5x5, nota4Lajur, piramid, fK, zonSauh, mod3D
        );
        const hasil4D = this.susun4D(
            hasil3DHot, hasil3DNormal, hasil2D, missing, streakHilang, lockDominan, kunciUtama, kunciSekunder, jawa, bazi, m4x4,
            kotak4x4, m3x3Teras, m3x3Bayangan, matriksTarikh, kotakTarikh, cartaDigitUnik, paksi1D, modHari, cartaNota,
            enableCermin, drawMinus7, mirrorMode, indukBayangan, enableHeatTegak, matriksKedudukan, heatPairsMap, setRekod, senaraiPodium, konsensus2D, pariti5x5, nota4Lajur, piramid, fK, zonSauh
        );
        const hasil4DKembar = this.susun4DKembar(hasil3DHot, hasil3DNormal, missing, lockDominan, kunciUtama, matriksTarikh, matriksKedudukan, heatPairsMap, enableHeatTegak, piramid, fK);

        const fmtS = it => (it.shadowPaksi ? `${it.nombor} (${it.shadowPaksi})` : it.nombor);
        const p4 = hasil4D[0];
        return {
            operatorMode: "GDLOTTO", mod3D, mirrorMode, infoCermin, indukBayangan, tarikhObj, isoTarikh, modHari, paksi1D,
            noInduk: bersihInduk, senaraiPodium, enableCermin, enableCartaPlusMinus7, enableDrawMinus7, enableHeatTegak,
            drawMinus7, nota4Lajur, piramid, fK, zonSauh, konsensus2D, pariti5x5, jawa, bazi, kunciUtama, kunciSekunder,
            missing, streakHilang, tekananTinggi, lockDominan, info4x4, m4x4, m3x3Teras, m3x3Bayangan, gridPlus9T1, gridPlus9T2,
            cartaDigitUnik, matriksTarikh, cartaNota, hasil2D, hasil3DHot, hasil3DNormal, sharp3Teras, tapak2DKunci, semua3DCalon, hasil4D, hasil4DKembar,
            pod: {
                duaD: hasil2D.slice(0, 5).map(x => x.nombor),
                tigaD: sharp3Teras.map(fmtS),
                empatD: p4 ? `${fmtS(p4)}${p4.tegak ? ` [Tegak: ${p4.tegak}]` : ""}` : "-",
                kembar: hasil4DKembar.slice(0, 2).map(x => (x.tegak ? `${x.nombor}➔${x.tegak}` : x.nombor))
            }
        };
    }
}

// =============================================================================
// PENGURUS KEADAAN, SIMPANAN & ANTARA MUKA (GD LOTTO v5.0-Sharp)
// =============================================================================
const enjin = new EnjinDwiCartaGD();
const STORAGE_KEY = "enjin_dwi_carta_simpanan_v3";

const DATA_PENUH_23_LALAI = {
    "2026-12-24": { podium: ["3172", "5103", "1528"], special: ["5446", "7998", "5549", "7716", "1511", "4693", "4334", "1190", "7168", "4269"], consolation: ["2559", "2932", "5253", "5356", "5376", "5243", "7911", "2650", "5933", "7599"] },
    "2026-12-25": { podium: ["0944", "1682", "7260"], special: ["3452", "3630", "6971", "0016", "3785", "3762", "1096", "9335", "5937", "2127"], consolation: ["5545", "3138", "8474", "9236", "2947", "6328", "2687", "8422", "7230", "3320"] },
    "2026-12-26": { podium: ["5984", "1730", "1552"], special: ["8244", "2955", "8543", "4474", "4789", "1772", "0409", "6883", "7786", "0290"], consolation: ["1416", "0928", "1311", "7217", "3351", "5103", "1006", "7795", "0647", "0398"] },
    "2026-12-27": { podium: ["2870", "7334", "8550"], special: ["2029", "2331", "2578", "7274", "0667", "4714", "5286", "0777", "4090", "5333"], consolation: ["4848", "2131", "7411", "8525", "1503", "3468", "0276", "4667", "5902", "5644"] },
    "2026-12-28": { podium: ["5309", "0950", "6743"], special: ["4407", "0055", "5585", "5477", "4931", "8368", "9510", "5082", "6870", "1713"], consolation: ["4594", "9854", "8625", "3697", "9987", "8548", "4621", "8849", "0685", "6833"] },
    "2026-12-29": { podium: ["6540", "4460", "7140"], special: ["2441", "3455", "5868", "8932", "8700", "5454", "5997", "2055", "4840", "2728"], consolation: ["8939", "1132", "4206", "6023", "2656", "4195", "3664", "0319", "5552", "4176"] },
    "2026-12-30": { podium: ["3345", "8361", "5373"], special: ["8399", "2625", "6196", "1256", "2369", "1278", "8931", "8814", "8011", "2153"], consolation: ["2484", "9059", "9414", "0771", "4703", "2686", "3780", "0115", "0661", "5012"] },
    "2026-12-31": { podium: ["0836", "7443", "8305"], special: ["4477", "2373", "3180", "8956", "7178", "8025", "5391", "6472", "5543", "0040"], consolation: ["0967", "9914", "4688", "5376", "5914", "9931", "7434", "8314", "5630", "2427"] },
    "2027-01-01": { podium: ["9037", "8964", "4067"], special: ["3929", "3443", "5841", "1998", "2625", "9877", "0897", "9612", "2488", "1846"], consolation: ["3851", "9136", "4319", "3515", "5845", "1805", "5704", "1858", "8454", "7395"] }
};

const DATA_LALAI = {
    operatorAktif: "GDLOTTO",
    mirrorMode: "INDEX_PLUS5",
    mod3D: "drawid",
    enableCermin: true,
    enableCartaPlusMinus7: true,
    enableDrawMinus7: true,
    enableHeatTegak: true,
    dataOperator: {
        GDLOTTO: {
            noInduk: "9037",
            drawNo: "",
            history: "8964\n4067\n0836\n7443\n8305\n3345\n8361\n5373\n6540\n4460\n7140\n5309\n0950\n6743\n2870\n7334\n8550\n5984\n1730\n1552\n0944\n1682\n7260\n3172\n5103\n1528\n2757\n4821\n2997\n6530\n9717\n5177\n9052\n6413\n8106\n3836\n6745\n9655\n5551\n5787\n0506\n1498\n7137\n2493\n1395\n6493\n1899\n9359\n5326\n5927\n0740\n7157\n4692\n0194\n2834\n4030\n0953\n2587\n5370\n5983\n0855\n0686\n4667\n4765\n9746",
            heatPairs: "18:54, 33:49, 83:43, 46:40, 03:40, 05:40, 23:39, 89:39, 07:38, 69:37, 16:36, 61:36, 13:45, 17:44, 11:44",
            rekodTarikh: {
                "2027-01-01": ["9037", "8964", "4067"],
                "2026-12-31": ["0836", "7443", "8305"],
                "2026-12-30": ["3345", "8361", "5373"],
                "2026-12-29": ["6540", "4460", "7140"],
                "2026-12-28": ["5309", "0950", "6743"],
                "2026-12-27": ["2870", "7334", "8550"],
                "2026-12-26": ["5984", "1730", "1552"],
                "2026-12-25": ["0944", "1682", "7260"],
                "2026-12-24": ["3172", "5103", "1528"],
                "2026-12-23": ["2757", "4821", "2997"],
                "2026-12-22": ["6530", "9717", "5177"],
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
            rekodPenuh23: DATA_PENUH_23_LALAI,
            deleted3DByDate: {},
            sejarahAsas: []
        }
    }
};

const LABEL_MOD_3D = { drawid: "2D Draw ID (Sharp)", kunci2d: "Kunci 2D→3D", asal: "3D Asal" };
const PALET_WARNA = ["#d9534f", "#3b82f6", "#22a06b", "#f59e0b", "#8b5cf6", "#0ea5e9", "#ec4899", "#14b8a6", "#ea580c", "#6366f1", "#84cc16", "#64748b"];
const SENARAI_CARTA_IMBAS = [
    { id: "gridTarikh", nama: "MDB", isMdb: true }, { id: "grid4x4", nama: "4×4" },
    { id: "gridTeras", nama: "Teras" }, { id: "gridBayangan", nama: "G+9" },
    { id: "gridNotaUtama", nama: "±7" }, { id: "gridNotaBayangan", nama: "B±7" }
];

let simpanan = muatSimpanan();
let keputusanSemasa = null;
let nyalaanAktif = new Map();
let modGridPlus9 = "T2";
let modSorotanBerdekatan = true;
let paparAlatLanjutan = false;
let senaraiCalon3DManual = [];
let modFokusTop10Manual = true;
let statusAutoBuangManual = "";
const setDitandaManual = new Set();
const setDigugurManual = new Set();
const setPairKunciFokus = new Set();

function salinObj(o) { return JSON.parse(JSON.stringify(o)); }
function formatTarikhISO(t) { return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; }

function selarasRekodTarikhGD(opData, lalaiData) {
    const h = { ...salinObj(lalaiData), ...(opData || {}) };
    h.rekodTarikh = h.rekodTarikh || salinObj(lalaiData.rekodTarikh);
    for (const [k, v] of Object.entries(lalaiData.rekodTarikh || {})) if (!h.rekodTarikh[k]) h.rekodTarikh[k] = [...v];
    h.rekodPenuh23 = h.rekodPenuh23 || salinObj(lalaiData.rekodPenuh23);
    for (const [k, v] of Object.entries(lalaiData.rekodPenuh23 || {})) if (!h.rekodPenuh23[k]) h.rekodPenuh23[k] = salinObj(v);
    h.deleted3DByDate = h.deleted3DByDate || {};
    if (!Array.isArray(h.sejarahAsas)) {
        const sb = new Set(Object.values(h.rekodTarikh).flat());
        const semua = [...(h.noInduk ? [h.noInduk.replace(/\D/g, "")] : []), ...enjin.ekstrakSejarah(h.history || "")].filter(s => s.length === 4);
        h.sejarahAsas = semua.filter(n => !sb.has(n));
    }
    return h;
}

function muatSimpanan() {
    try {
        const m = localStorage.getItem(STORAGE_KEY);
        if (!m) return salinObj(DATA_LALAI);
        const p = JSON.parse(m);
        const modSah = ["drawid", "kunci2d", "asal"].includes(p.mod3D) ? p.mod3D : "drawid";
        return {
            ...salinObj(DATA_LALAI), ...p, operatorAktif: "GDLOTTO", mod3D: modSah,
            dataOperator: { GDLOTTO: selarasRekodTarikhGD(p.dataOperator?.GDLOTTO, DATA_LALAI.dataOperator.GDLOTTO) }
        };
    } catch (e) { return salinObj(DATA_LALAI); }
}

function dapatkanRekodGD() {
    if (!simpanan.dataOperator?.GDLOTTO) simpanan.dataOperator = { GDLOTTO: salinObj(DATA_LALAI.dataOperator.GDLOTTO) };
    return simpanan.dataOperator.GDLOTTO;
}

function dapatkanSetPadamKekal3D(iso) { return new Set((dapatkanRekodGD().deleted3DByDate || {})[iso] || []); }
function tambahPadamKekal3D(iso, n3) {
    const r = dapatkanRekodGD(); r.deleted3DByDate = r.deleted3DByDate || {};
    const s = new Set(r.deleted3DByDate[iso] || []); s.add(n3); r.deleted3DByDate[iso] = Array.from(s);
    nyalaanAktif.delete(n3); tulisSimpanan(`✓ 3D ${n3} dipadam kekal (${iso})`);
}
function pulihPadamKekal3D(iso) {
    const r = dapatkanRekodGD();
    if (r.deleted3DByDate?.[iso]) { delete r.deleted3DByDate[iso]; tulisSimpanan(`✓ Cip 3D dipulihkan (${iso})`); }
}

function tulisSimpanan(nota = null) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(simpanan)); kemasKiniBadgeSimpanan(nota); }
    catch (e) { const el = document.getElementById("statusSimpan"); if (el) el.textContent = "Mod Pelayar Terhad"; }
}
function kemasKiniBadgeSimpanan(nota = null) {
    const el = document.getElementById("statusSimpan"); if (!el) return;
    const bil = enjin.ekstrakSejarah(document.getElementById("historyInput").value).length;
    el.textContent = nota ? `${nota} (GD: ${bil} rekod)` : `Tersimpan Kekal · GD Lotto v5.0-Sharp: ${bil} rekod sejarah`;
}

function simpanBorangKeMemori(nota = null, updateAsas = false) {
    const r = dapatkanRekodGD();
    r.noInduk = document.getElementById("noInduk").value.trim();
    r.drawNo = document.getElementById("drawNoInput").value.trim();
    r.history = document.getElementById("historyInput").value;
    r.heatPairs = document.getElementById("heatPairsInput").value.trim();
    if (updateAsas) {
        const sb = new Set(Object.values(r.rekodTarikh || {}).flat());
        r.sejarahAsas = [...(r.noInduk ? [r.noInduk.replace(/\D/g, "")] : []), ...enjin.ekstrakSejarah(r.history)].filter(s => s.length === 4 && !sb.has(s));
    }
    simpanan.mirrorMode = document.getElementById("mirrorMode").value;
    simpanan.enableCermin = document.getElementById("enableCermin").checked;
    simpanan.enableCartaPlusMinus7 = document.getElementById("enableCartaPlusMinus7").checked;
    simpanan.enableDrawMinus7 = document.getElementById("enableDrawMinus7").checked;
    simpanan.enableHeatTegak = document.getElementById("enableHeatTegak").checked;
    tulisSimpanan(nota);
}

function selarasSejarahIkutTarikh() {
    const r = dapatkanRekodGD(); if (!r.rekodTarikh) return null;
    const tObj = enjin.parseTarikh(document.getElementById("drawDate").value), iso = formatTarikhISO(tObj);
    const semuaT = Object.keys(r.rekodTarikh).sort((a, b) => b.localeCompare(a));
    if (!semuaT.length) return null;
    const layak = [], sembunyi = new Set(); let bilS = 0;
    semuaT.forEach(tk => { const l = r.rekodTarikh[tk] || []; if (tk < iso) layak.push(...l); else { bilS++; l.forEach(n => sembunyi.add(n)); } });
    const gab = [...layak, ...(r.sejarahAsas || []).filter(n => !sembunyi.has(n))];
    if (gab.length) { document.getElementById("noInduk").value = gab[0]; document.getElementById("historyInput").value = gab.slice(1, 120).join("\n"); }
    else if (bilS > 0) document.getElementById("historyInput").value = "";
    const dd = String(tObj.getDate()).padStart(2, '0'), mm = String(tObj.getMonth() + 1).padStart(2, '0');
    return bilS > 0 ? `Backtest ${dd}/${mm}/${tObj.getFullYear()}: ${bilS} hari disembunyikan` : `Tarikh ${dd}/${mm}/${tObj.getFullYear()}: Semua rekod aktif`;
}

function kunciAntaraMukaGD() {
    const elOp = document.getElementById("operatorMode");
    if (elOp) { elOp.innerHTML = `<option value="GDLOTTO">Grand Dragon Lotto (v5.0-Sharp · 3 Mod)</option>`; elOp.value = "GDLOTTO"; elOp.disabled = true; }
    const l = document.getElementById("labelDrawNo"); if (l) l.textContent = "No. Cabutan GD Lotto (Auto Ikut Tarikh):";
}
function kemasKiniAutoDrawGD() { document.getElementById("drawNoInput").value = enjin.kiraNoCabutanGD(enjin.parseTarikh(document.getElementById("drawDate").value)); }
function muatGDKeBorang() {
    const r = dapatkanRekodGD();
    document.getElementById("noInduk").value = r.noInduk || "";
    document.getElementById("historyInput").value = r.history || "";
    document.getElementById("heatPairsInput").value = r.heatPairs || "";
    kemasKiniAutoDrawGD(); kemasKiniBadgeSimpanan(selarasSejarahIkutTarikh());
}
function tetapkanNilaiTarikh(el, t) {
    if (!el) return;
    const y = t.getFullYear(), m = String(t.getMonth() + 1).padStart(2, '0'), d = String(t.getDate()).padStart(2, '0');
    el.value = el.type === 'date' ? `${y}-${m}-${d}` : `${d}/${m}/${y}`;
}

function rekodPodiumBaru() {
    const p1 = document.getElementById("baru1st").value.replace(/\D/g, ""), p2 = document.getElementById("baru2nd").value.replace(/\D/g, ""), p3 = document.getElementById("baru3rd").value.replace(/\D/g, "");
    if (p1.length !== 4 || (p2 && p2.length !== 4) || (p3 && p3.length !== 4)) { alert("Masukkan nombor 4 digit yang sah."); return; }
    const tObj = enjin.parseTarikh(document.getElementById("drawDate").value), iso = formatTarikhISO(tObj), r = dapatkanRekodGD();
    const entri = [p1, ...(p2 ? [p2] : []), ...(p3 ? [p3] : [])];
    r.rekodTarikh = r.rekodTarikh || {}; r.rekodTarikh[iso] = entri;
    const sb = new Set(entri); r.sejarahAsas = (r.sejarahAsas || []).filter(n => !sb.has(n));
    ["baru1st", "baru2nd", "baru3rd"].forEach(id => { document.getElementById(id).value = ""; });
    tetapkanNilaiTarikh(document.getElementById("drawDate"), new Date(tObj.getFullYear(), tObj.getMonth(), tObj.getDate() + 1, 12, 0, 0));
    kemasKiniAutoDrawGD(); selarasSejarahIkutTarikh(); simpanBorangKeMemori(`✓ Podium GD ${iso} direkod`); kemasKiniLangsungJikaAktif();
}

function simpanBlok23Nombor() {
    const el = document.getElementById("inputBlok23"); if (!el) return;
    const semua = (el.value || "").match(/\b\d{4}\b/g) || [];
    if (semua.length < 3) { alert("Tampal sekurang-kurangnya 3 nombor 4 digit."); return; }
    const iso = formatTarikhISO(enjin.parseTarikh(document.getElementById("drawDate").value)), r = dapatkanRekodGD();
    r.rekodPenuh23 = r.rekodPenuh23 || {}; r.rekodTarikh = r.rekodTarikh || {};
    r.rekodPenuh23[iso] = { podium: semua.slice(0, 3), special: semua.slice(3, 13), consolation: semua.slice(13, 23) };
    r.rekodTarikh[iso] = semua.slice(0, 3);
    el.value = ""; tulisSimpanan(`✓ Blok 23 nombor (${semua.length}) disimpan untuk ${iso}`); kemasKiniLangsungJikaAktif();
}

function eksportSandaran() {
    simpanBorangKeMemori(); const t = JSON.stringify(simpanan);
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(t).then(() => alert("Sandaran GD disalin.")).catch(() => prompt("Salin sandaran:", t));
    else prompt("Salin sandaran:", t);
}

function importSandaran() {
    const m = prompt("Tampal JSON sandaran:"); if (!m?.trim()) return;
    try {
        const p = JSON.parse(m.trim()); if (!p.dataOperator?.GDLOTTO) throw new Error();
        simpanan = { ...salinObj(DATA_LALAI), ...p, operatorAktif: "GDLOTTO", dataOperator: { GDLOTTO: selarasRekodTarikhGD(p.dataOperator.GDLOTTO, DATA_LALAI.dataOperator.GDLOTTO) } };
        document.getElementById("mirrorMode").value = simpanan.mirrorMode || "INDEX_PLUS5";
        document.getElementById("enableCermin").checked = simpanan.enableCermin !== false;
        document.getElementById("enableCartaPlusMinus7").checked = simpanan.enableCartaPlusMinus7 !== false;
        document.getElementById("enableDrawMinus7").checked = simpanan.enableDrawMinus7 !== false;
        document.getElementById("enableHeatTegak").checked = simpanan.enableHeatTegak !== false;
        selarasStatusDropdownCermin(); muatGDKeBorang(); tulisSimpanan("✓ Sandaran dipulihkan"); kemasKiniLangsungJikaAktif();
    } catch (e) { alert("Format sandaran tidak sah."); }
}

// =============================================================================
// PAPARAN CARTA (ZON SAUH DRAW ID), PANEL SHARP (PIRAMID + f_K + 3 TERAS) & LIPAT
// =============================================================================
function renderMatriks(grid, id, setSauhDraw = null) {
    const el = document.getElementById(id); if (!el || !Array.isArray(grid) || !grid.length) return;
    const rows = grid.length, cols = Array.isArray(grid[0]) ? grid[0].length : 3;
    el.dataset.rows = String(rows); el.dataset.cols = String(cols);
    el.style.gridTemplateColumns = `repeat(${cols}, 1fr)`; el.innerHTML = "";
    grid.flat().forEach((val, idx) => {
        const div = document.createElement("div"); div.className = "cell"; div.dataset.digit = String(val); div.dataset.idx = String(idx);
        const isSauh = setSauhDraw && setSauhDraw.has(String(val)) && (id === "gridTarikh" || id === "grid4x4");
        if (isSauh) {
            div.style.boxShadow = "inset 0 0 0 2px #f59e0b";
            div.title = `Zon Sauh Draw ID (${val})`;
        }
        if (id === "gridTarikh" && idx === 4) {
            div.dataset.isPaksiMdb = "1"; div.dataset.paksiAsal = String(val); div.dataset.paksiBayang = String(enjin.indeksPlus5(val));
            div.title = `Paksi MDB: ${val} (Auto-tukar: ${enjin.indeksPlus5(val)})`;
        }
        if (id === "grid4x4" && idx >= 12) {
            div.dataset.isMissingRow = "1"; div.style.border = "2px dashed #d97706"; div.style.position = "relative";
            div.innerHTML = `${val}<span style="position:absolute;top:1px;right:4px;font-size:0.65rem;font-weight:700;">•</span>`;
        } else div.textContent = val;
        el.appendChild(div);
    });
}

function renderCartaGridPlus9() {
    if (!keputusanSemasa) return;
    const card = document.getElementById("cardBayangan"); if (!card) return;
    card.classList.remove("hidden");
    const info = modGridPlus9 === "T1" ? keputusanSemasa.gridPlus9T1 : keputusanSemasa.gridPlus9T2;
    const tB = document.getElementById("titleBayangan"), sB = document.getElementById("subBayangan");
    if (tB) {
        tB.innerHTML = `3. Carta Grid +9 (-1) <button type="button" id="btnTogolGrid9" style="margin-left:6px;padding:2px 8px;font-size:0.74rem;font-weight:700;border:1px solid #0284c7;border-radius:999px;background:#e0f2fe;color:#0369a1;cursor:pointer;">${modGridPlus9 === "T2" ? "T-2 ⇄ T-1" : "T-1 ⇄ T-2"}</button>`;
        document.getElementById("btnTogolGrid9")?.addEventListener("click", e => {
            e.stopPropagation(); modGridPlus9 = modGridPlus9 === "T2" ? "T1" : "T2";
            renderCartaGridPlus9(); kemasKiniLambangSemuaCip3D(); renderPanelSharp3Teras(); kemasKiniSorotanCarta();
        });
    }
    renderMatriks(info.grid, "gridBayangan");
    if (sB) sB.textContent = `${info.labelSumber} [${info.podiumAsal.join(" · ") || "-"}] · Hilang G+9: ${info.hilang.join(", ") || "Tiada"}`;
}

function cariSelBersambungDalamCarta(str, selDigit, rows, cols, opsi = {}) {
    const { maxDr = 1, maxDc = 1, maxSpanR = null } = opsi, L = str.length, hasil = new Set();
    if (!L || selDigit.length !== rows * cols) return { lulus: false, penuh4D: false, setIndeksPadan: hasil };
    const perlu = {}; for (const c of str) perlu[c] = (perlu[c] || 0) + 1;
    const setS = new Set(Object.keys(perlu)), calon = [];
    for (let i = 0; i < selDigit.length; i++) if (selDigit[i].some(d => setS.has(d))) calon.push(i);
    if (calon.length < L) return { lulus: false, penuh4D: false, setIndeksPadan: hasil };
    const setC = new Set(calon), jMap = new Map();
    calon.forEach(idx => {
        const r = Math.floor(idx / cols), c = idx % cols, jr = [];
        for (let dr = -maxDr; dr <= maxDr; dr++) for (let dc = -maxDc; dc <= maxDc; dc++) {
            if (!dr && !dc) continue;
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && setC.has(nr * cols + nc)) jr.push(nr * cols + nc);
        }
        jMap.set(idx, jr);
    });
    const keys = Object.keys(perlu);
    for (const root of calon) {
        const sudah = new Set();
        for (const dr of selDigit[root]) {
            if (!perlu[dr]) continue;
            const baki = { ...perlu }; baki[dr]--;
            const dip = [root], setDip = new Set([root]), bar = new Set((jMap.get(root) || []).filter(n => n > root));
            const cari = (tinggal, barisan) => {
                if (tinggal === 0) {
                    if (maxSpanR !== null) {
                        const rs = dip.map(x => Math.floor(x / cols));
                        if (Math.max(...rs) - Math.min(...rs) > maxSpanR) return;
                    }
                    dip.forEach(x => hasil.add(x)); return;
                }
                const k = `${dip.slice().sort((a, b) => a - b).join(",")}|${keys.map(x => baki[x]).join("")}`;
                if (sudah.has(k)) return; sudah.add(k);
                for (const nxt of barisan) for (const dg of selDigit[nxt]) if (baki[dg] > 0) {
                    baki[dg]--; dip.push(nxt); setDip.add(nxt);
                    const nb = new Set(barisan); nb.delete(nxt);
                    (jMap.get(nxt) || []).forEach(x => { if (x > root && !setDip.has(x)) nb.add(x); });
                    cari(tinggal - 1, nb);
                    setDip.delete(nxt); dip.pop(); baki[dg]++;
                }
            };
            cari(L - 1, bar);
        }
    }
    return { lulus: hasil.size > 0, penuh4D: L === 4 && hasil.size > 0, setIndeksPadan: hasil };
}

function semakPadananBebasDalamCarta(str, selDigit) {
    const perlu = {}, kira = {};
    for (const c of str) perlu[c] = (perlu[c] || 0) + 1;
    selDigit.forEach(l => l.forEach(d => { kira[d] = (kira[d] || 0) + 1; }));
    let jml = 0; const sp = new Set();
    for (const [d, p] of Object.entries(perlu)) { const g = Math.min(p, kira[d] || 0); jml += g; if (g > 0) sp.add(d); }
    const idxP = new Set();
    if (jml === str.length) selDigit.forEach((l, i) => { if (l.some(d => sp.has(d))) idxP.add(i); });
    return { lulus: jml === str.length, penuh4D: str.length === 4 && jml === 4, setIndeksPadan: idxP };
}

function semakPadananDalamCarta(str, selDigit, rows, cols) {
    if (modSorotanBerdekatan) {
        const k = cariSelBersambungDalamCarta(str, selDigit, rows, cols, { maxDr: 1, maxDc: 1, maxSpanR: null });
        return k.lulus ? k : cariSelBersambungDalamCarta(str, selDigit, rows, cols, { maxDr: 1, maxDc: 2, maxSpanR: 1 });
    }
    return semakPadananBebasDalamCarta(str, selDigit);
}

function tentukanLambangCarta(imbas) {
    if (!imbas || imbas.bilCarta === 0) return { simbol: "✕", label: "Tiada carta", tier: 0, bg: "#f1f5f9", border: "#cbd5e1" };
    if (imbas.adaMdbAsal && imbas.bilCarta >= 4) return { simbol: "🎯", label: `MDB✓ + ${imbas.bilCarta - 1} carta`, tier: 4, bg: "#dcfce7", border: "#16a34a" };
    if ((imbas.adaMdb && imbas.bilCarta >= 3) || imbas.bilCarta >= 4) return { simbol: "🔥", label: `${imbas.bilCarta} carta`, tier: 3, bg: "#ffedd5", border: "#ea580c" };
    if (imbas.bilCarta >= 2) return { simbol: "💥", label: `${imbas.bilCarta} carta`, tier: 2, bg: "#fef9c3", border: "#ca8a04" };
    return { simbol: "🌟", label: "1 carta", tier: 1, bg: "#e0f2fe", border: "#0284c7" };
}

function imbasNomborDalamSemuaCarta(norm3) {
    let adaMdbAsal = false, adaMdbShadow = false, jml = 0; const padan = [];
    SENARAI_CARTA_IMBAS.forEach(c => {
        const el = document.getElementById(c.id); if (!el) return;
        const kad = el.closest(".matrix-card"); if (kad?.classList.contains("hidden")) return;
        const sel = Array.from(el.querySelectorAll(".cell")); if (!sel.length) return;
        jml++;
        const cols = parseInt(el.dataset.cols, 10) || (sel.length === 16 || sel.length === 12 ? 4 : 3), rows = Math.ceil(sel.length / cols);
        let pA = "", pB = "", iP = -1;
        const dAsal = sel.map((cell, i) => {
            if (c.isMdb && cell.dataset.isPaksiMdb === "1") { pA = cell.dataset.paksiAsal; pB = cell.dataset.paksiBayang; iP = i; return [pA]; }
            return [cell.dataset.digit];
        });
        const lulusA = semakPadananDalamCarta(norm3, dAsal, rows, cols).lulus;
        if (c.isMdb) {
            if (lulusA) { adaMdbAsal = true; padan.push("MDB"); }
            else if (iP !== -1 && pB && norm3.includes(pB) && !norm3.includes(pA)) {
                if (semakPadananDalamCarta(norm3, dAsal.map((a, i) => (i === iP ? [pB] : a)), rows, cols).lulus) { adaMdbShadow = true; padan.push("MDB*"); }
            }
        } else if (lulusA) padan.push(c.nama);
    });
    const h = { adaMdbAsal, adaMdbShadow, adaMdb: adaMdbAsal || adaMdbShadow, cartaPadan: padan, bilCarta: padan.length, jumlahCartaAktif: jml };
    h.badge = tentukanLambangCarta(h);
    return h;
}

// === PANEL UTAMA v5.0-SHARP: 3 TERAS 3D + PIRAMID + JADUAL f_K(a,b,c) ===
function renderPanelSharp3Teras() {
    if (!keputusanSemasa) return;
    let panel = document.getElementById("panelFokus3D");
    const anchor = document.getElementById("statusNyalaan"); if (!anchor) return;
    if (!panel) {
        panel = document.createElement("div"); panel.id = "panelFokus3D";
        panel.style.cssText = "margin:12px 0;padding:12px;background:#ecfdf5;border:1.5px solid #10b981;border-radius:10px;";
        anchor.insertAdjacentElement("beforebegin", panel);
    }

    const res = keputusanSemasa, pir = res.piramid, fK = res.fK, setPadam = dapatkanSetPadamKekal3D(res.isoTarikh);
    const pairPilihan = [...new Set([
        ...(pir?.pair2D || []),
        ...(res.nota4Lajur?.pairTindihan || []),
        ...(res.zonSauh?.pairSauhList?.slice(0, 4) || []),
        ...(res.pariti5x5?.topPanas?.slice(0, 3).map(x => x.pair) || []),
        ...(res.konsensus2D?.konsensus || [])
    ])].filter(p => p && p.length === 2 && p[0] !== p[1]).slice(0, 10);

    const aktifKunci = Array.from(setPairKunciFokus);
    const sumber3 = aktifKunci.length
        ? [...res.sharp3Teras, ...res.hasil3DHot, ...(res.semua3DCalon || [])].filter((x, i, a) => !setPadam.has(x.nombor) && a.findIndex(y => y.nombor === x.nombor) === i && aktifKunci.some(p => enjin.padanPairDalamNombor(x.nombor, p))).slice(0, 3)
        : res.sharp3Teras.filter(x => !setPadam.has(x.nombor));

    const htmlTop3 = sumber3.length ? sumber3.map((it, i) => {
        const w = PALET_WARNA[i % PALET_WARNA.length], on = nyalaanAktif.has(it.nombor), im = imbasNomborDalamSemuaCarta(it.nombor);
        const sTeks = it.shadowPaksi ? ` (${it.shadowPaksi})` : "";
        return `<span data-fokus3d="${it.nombor}" data-warna="${w}" style="display:inline-flex;align-items:center;gap:5px;margin:3px;padding:6px 12px;border-radius:999px;font-size:0.88rem;font-weight:700;cursor:pointer;background:${on ? w : "#fff"};color:${on ? "#fff" : "#064e3b"};border:2px solid ${on ? "#111827" : im.badge.border};">${im.badge.simbol} ${it.labelSlot || `#${i + 1}`}: <strong>${it.nombor}${sTeks}</strong> · ${im.bilCarta}/${im.jumlahCartaAktif}</span>`;
    }).join("") : `<span style="font-size:0.83rem;color:#b45309;">Tiada 3D sepadan pair dikunci. Klik Lepas Kunci.</span>`;

    const htmlPair = pairPilihan.map(p => {
        const on = setPairKunciFokus.has(p);
        return `<button type="button" data-kunci2d="${p}" style="margin:2px;padding:2px 8px;border-radius:999px;font-size:0.78rem;font-weight:700;cursor:pointer;border:1px solid ${on ? "#065f46" : "#6ee7b7"};background:${on ? "#059669" : "#fff"};color:${on ? "#fff" : "#065f46"};">${p}${on ? " ✓" : ""}</button>`;
    }).join("");

    const rowsFK = fK.rows.map(r => `<tr><td style="padding:3px 6px;border:1px solid #cbd5e1;">${r.label} (${r.triple})</td><td style="padding:3px 6px;border:1px solid #cbd5e1;font-family:monospace;"><strong>${r.nilai}</strong></td><td style="padding:3px 6px;border:1px solid #cbd5e1;font-family:monospace;">${r.dec4}${r.teras3D.length ? ` → <strong>${r.teras3D.join(", ")}</strong>` : ""}</td></tr>`).join("");

    panel.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
            <strong style="color:#065f46;">3 Teras 3D Sharp · Mod Aktif: ${LABEL_MOD_3D[res.mod3D]}</strong>
            ${aktifKunci.length ? `<button type="button" id="btnLepasKunci2D" style="padding:2px 8px;font-size:0.75rem;border:1px solid #dc2626;border-radius:999px;background:#fee2e2;color:#991b1b;cursor:pointer;font-weight:700;">Lepas Kunci (${aktifKunci.join(", ")})</button>` : `<span style="font-size:0.76rem;color:#047857;">Klik 1–2 pair 2D di bawah untuk tapis 3D</span>`}
        </div>
        <div style="margin-bottom:6px;">${htmlPair}</div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;margin-bottom:10px;">${htmlTop3}</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;font-size:0.8rem;">
            <div style="background:#fff;padding:8px;border:1px solid #a7f3d0;border-radius:8px;">
                <div style="font-weight:700;color:#065f46;margin-bottom:4px;">Piramid Tarikh (${res.isoTarikh})</div>
                <div><strong>Ringkas:</strong> 4D ${pir.ringkas.empatD}(${pir.ringkas.empatDSh}) · Mdt <strong>${pir.ringkas.mendatar}</strong>(${pir.ringkas.mendatarSh}) · ↙ <strong>${pir.ringkas.pepKiri}</strong>(${pir.ringkas.pepKiriSh}) · ↘ ${pir.ringkas.pepKanan} · 2D <strong>${pir.ringkas.duaD}/${pir.ringkas.duaDSh}</strong> · 1D <strong>${pir.ringkas.satuD}/${pir.ringkas.satuDSh}</strong> · Hilang: ${pir.ringkas.hilang.join(",") || "Tiada"}</div>
                <div style="margin-top:4px;"><strong>Penuh:</strong> 4D ${pir.penuh.empatD}(${pir.penuh.empatDSh}) · Mdt <strong>${pir.penuh.mendatar}</strong>(${pir.penuh.mendatarSh}) · ↙ <strong>${pir.penuh.pepKiri}</strong>(${pir.penuh.pepKiriSh}) · ↘ ${pir.penuh.pepKanan} · 2D <strong>${pir.penuh.duaD}/${pir.penuh.duaDSh}</strong> · 1D <strong>${pir.penuh.satuD}/${pir.penuh.satuDSh}</strong> · Hilang: ${pir.penuh.hilang.join(",") || "Tiada"}</div>
            </div>
            <div style="background:#fff;padding:8px;border:1px solid #a7f3d0;border-radius:8px;overflow-x:auto;">
                <div style="font-weight:700;color:#065f46;margin-bottom:4px;">Formula Math f_K (K = ${fK.K}) ${fK.kunciBulat2Sah ? "· <span style='color:#dc2626;'>Kunci 2 AKTIF (Hilang!)</span>" : ""}</div>
                <table style="border-collapse:collapse;width:100%;font-size:0.76rem;">
                    <tr style="background:#f1f5f9;"><th style="padding:3px 6px;border:1px solid #cbd5e1;">Input</th><th style="padding:3px 6px;border:1px solid #cbd5e1;">Nilai</th><th style="padding:3px 6px;border:1px solid #cbd5e1;">4D / Teras 3D</th></tr>
                    ${rowsFK}
                </table>
            </div>
        </div>
    `;

    panel.querySelectorAll("[data-kunci2d]").forEach(btn => btn.addEventListener("click", () => {
        const p = btn.dataset.kunci2d;
        if (setPairKunciFokus.has(p)) setPairKunciFokus.delete(p);
        else { if (setPairKunciFokus.size >= 2) setPairKunciFokus.delete(Array.from(setPairKunciFokus)[0]); setPairKunciFokus.add(p); }
        renderPanelSharp3Teras();
        binaCip3D("hlHotChips", res.hasil3DHot, 0); binaCip3D("hlSolidChips", res.hasil3DNormal, 6);
        binaCip3D("listHot3D", res.hasil3DHot, 0); binaCip3D("listSolid3D", res.hasil3DNormal, 6);
    }));
    document.getElementById("btnLepasKunci2D")?.addEventListener("click", () => {
        setPairKunciFokus.clear(); renderPanelSharp3Teras();
        binaCip3D("hlHotChips", res.hasil3DHot, 0); binaCip3D("hlSolidChips", res.hasil3DNormal, 6);
        binaCip3D("listHot3D", res.hasil3DHot, 0); binaCip3D("listSolid3D", res.hasil3DNormal, 6);
    });
    panel.querySelectorAll("[data-fokus3d]").forEach(sp => sp.addEventListener("click", () => {
        togolWarnaNombor(sp.dataset.fokus3d, sp.dataset.warna); renderPanelSharp3Teras();
    }));
}

function selarasAlatLanjutan() {
    ["panel2DKe3DManual", "panelPariti5x5"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = paparAlatLanjutan ? "block" : "none";
    });
}

function renderPanelPariti5x5() {
    if (!keputusanSemasa?.pariti5x5) return;
    let panel = document.getElementById("panelPariti5x5");
    const anchor = document.getElementById("panel2DKe3DManual") || document.getElementById("outputArea"); if (!anchor) return;
    if (!panel) {
        panel = document.createElement("div"); panel.id = "panelPariti5x5";
        panel.style.cssText = "margin:14px 0;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;";
        anchor.insertAdjacentElement("afterend", panel);
    }
    const p5 = keputusanSemasa.pariti5x5;
    let rowsHtml = "";
    p5.ganjil.forEach(g => {
        let cells = `<th style="padding:4px 8px;background:#e2e8f0;border:1px solid #cbd5e1;font-size:0.8rem;">${g}</th>`;
        p5.genap.forEach(e => {
            const pair = [g, e].sort((a, b) => a - b).join(''), sk = p5.skorPeta[pair] || 0;
            const bg = p5.setPanas.has(pair) ? "#fee2e2" : (p5.setBeku.has(pair) ? "#e0f2fe" : "#fff");
            const col = p5.setPanas.has(pair) ? "#b91c1c" : (p5.setBeku.has(pair) ? "#0369a1" : "#334155");
            cells += `<td data-p5pair="${pair}" title="Klik masuk Kotak 2D Manual" style="padding:5px;border:1px solid #cbd5e1;text-align:center;cursor:pointer;background:${bg};color:${col};font-size:0.8rem;"><strong>${pair}</strong><br>${sk.toFixed(1)}</td>`;
        });
        rowsHtml += `<tr>${cells}</tr>`;
    });
    panel.innerHTML = `
        <div style="font-weight:700;color:#0f172a;margin-bottom:4px;">Pair Panas 5×5 Pariti (Tetingkap ${p5.bilHari} Hari · ${p5.jumlahNombor} Nombor · Purata ${p5.purata})</div>
        <div style="font-size:0.78rem;color:#475569;margin-bottom:8px;">🔥 <strong>Top Panas:</strong> ${p5.topPanas.map(x => `${x.pair}(${x.skor})`).join(" · ")} &nbsp;|&nbsp; ❄️ <strong>Top Beku:</strong> ${p5.topBeku.map(x => `${x.pair}(${x.skor})`).join(" · ")}</div>
        <div style="overflow-x:auto;"><table style="border-collapse:collapse;width:100%;max-width:460px;"><tr><th style="padding:4px 8px;background:#cbd5e1;border:1px solid #94a3b8;font-size:0.78rem;">G\\E</th>${p5.genap.map(e => `<th style="padding:4px 8px;background:#e2e8f0;border:1px solid #cbd5e1;font-size:0.8rem;">${e}</th>`).join("")}</tr>${rowsHtml}</table></div>
        <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            <textarea id="inputBlok23" rows="2" placeholder="Tampal blok keputusan penuh 23 nombor (Pod 1-3 + 10 Spc + 10 Cons) untuk tarikh di atas..." style="flex:1;min-width:240px;padding:6px 8px;border:1px solid #94a3b8;border-radius:6px;font-family:monospace;font-size:0.82rem;"></textarea>
            <button type="button" id="btnSimpanBlok23" style="padding:7px 12px;background:#0f766e;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Simpan 23 Nombor</button>
        </div>`;
    panel.querySelectorAll("[data-p5pair]").forEach(td => td.addEventListener("click", () => tambahPairKeKotakManual(td.dataset.p5pair)));
    document.getElementById("btnSimpanBlok23")?.addEventListener("click", simpanBlok23Nombor);
    selarasAlatLanjutan();
}

function kemasKiniSorotanCarta() {
    const selP = document.querySelector('#gridTarikh .cell[data-is-paksi-mdb="1"]');
    let modDual = false, pA = "", pB = "";
    if (selP) {
        pA = selP.dataset.paksiAsal; pB = selP.dataset.paksiBayang;
        let adaA = false, adaB = false;
        nyalaanAktif.forEach((_, s) => { if (s.includes(pA)) adaA = true; else if (s.includes(pB)) adaB = true; });
        if (!nyalaanAktif.size || !adaB) { selP.dataset.digit = pA; selP.textContent = pA; selP.style.border = ""; }
        else if (adaB && !adaA) { selP.dataset.digit = pB; selP.innerHTML = `${pB}<span style="font-size:0.62rem;vertical-align:super;">*</span>`; selP.style.border = "2px dashed #111827"; }
        else { modDual = true; selP.dataset.digit = pA; selP.textContent = `${pA}/${pB}`; selP.style.border = "2px dashed #111827"; }
    }

    const stat = new Map(); nyalaanAktif.forEach((_, s) => stat.set(s, { penuh4D: 0, penuh3D: 0 }));
    document.querySelectorAll("#outputArea .matrix-card").forEach(kad => {
        const sel = Array.from(kad.querySelectorAll(".cell")); if (!sel.length) return;
        const gb = sel[0].parentElement, cols = parseInt(gb?.dataset?.cols, 10) || (sel.length === 16 || sel.length === 12 ? 4 : 3), rows = Math.ceil(sel.length / cols);
        const aktifKad = !kad.classList.contains("hidden");
        const sDig = sel.map(c => (c.dataset.isPaksiMdb === "1" && modDual ? [c.dataset.digit, pB] : [c.dataset.digit]));
        const layak = [];
        nyalaanAktif.forEach((w, s) => {
            const h = semakPadananDalamCarta(s, sDig, rows, cols);
            if (h.lulus) { layak.push({ w, setIdx: h.setIndeksPadan }); if (aktifKad) { const st = stat.get(s); if (h.penuh4D) st.penuh4D++; else st.penuh3D++; } }
        });
        sel.forEach((cell, i) => {
            const wp = []; layak.forEach(({ w, setIdx }) => { if (setIdx.has(i)) wp.push(w); });
            cell.classList.remove("hl"); cell.style.background = "";
            if (wp.length === 1) { cell.classList.add("hl"); cell.style.background = wp[0]; }
            else if (wp.length > 1) {
                cell.classList.add("hl"); const step = 100 / wp.length;
                cell.style.background = `repeating-linear-gradient(135deg, ${wp.map((w, k) => `${w} ${k * step}%, ${w} ${(k + 1) * step}%`).join(", ")})`;
            }
        });
    });

    document.querySelectorAll("[data-chip3d]").forEach(c => c.classList.toggle("active", nyalaanAktif.has(c.dataset.chip3d)));
    document.querySelectorAll("[data-chip4d]").forEach(c => { const on = nyalaanAktif.has(c.dataset.chip4d); c.classList.toggle("active", on); c.style.background = on ? nyalaanAktif.get(c.dataset.chip4d) : ""; });

    const stEl = document.getElementById("statusNyalaan");
    const btnModS = `<button type="button" id="btnTogolModSorotan" style="margin-left:6px;padding:2px 8px;font-size:0.74rem;font-weight:700;border:1px solid #0f766e;border-radius:999px;background:${modSorotanBerdekatan ? "#ccfbf1" : "#f1f5f9"};color:#0f172a;cursor:pointer;">Sorotan: ${modSorotanBerdekatan ? "2-Lapis" : "Bebas"}</button>`;
    const selMod3D = `<select id="pilihMod3D" style="margin-left:6px;padding:2px 8px;font-size:0.74rem;font-weight:700;border:1px solid #7c3aed;border-radius:999px;background:#ede9fe;color:#4c1d95;cursor:pointer;">
        <option value="drawid" ${simpanan.mod3D === "drawid" ? "selected" : ""}>Mod: 2D Draw ID (Sharp)</option>
        <option value="kunci2d" ${simpanan.mod3D === "kunci2d" ? "selected" : ""}>Mod: Kunci 2D→3D</option>
        <option value="asal" ${simpanan.mod3D === "asal" ? "selected" : ""}>Mod: 3D Asal</option>
    </select>`;
    const btnLanjut = `<button type="button" id="btnTogolAlatLanjutan" style="margin-left:6px;padding:2px 8px;font-size:0.74rem;font-weight:700;border:1px solid #334155;border-radius:999px;background:#f1f5f9;color:#0f172a;cursor:pointer;">${paparAlatLanjutan ? "− Tutup Alat Lanjutan" : "+ Alat Lanjutan (Manual/5×5)"}</button>`;
    const btnPulih = `<button type="button" id="btnPulih3DKekal" style="margin-left:6px;padding:2px 8px;font-size:0.74rem;font-weight:700;border:1px solid #d97706;border-radius:999px;background:#fef3c7;color:#92400e;cursor:pointer;">Pulih 3D</button>`;

    const ringkas = nyalaanAktif.size ? Array.from(nyalaanAktif.keys()).map(s => {
        const st = stat.get(s), b = s.length === 4 ? st.penuh4D : st.penuh3D;
        return `${s} (${s.length}D: ${b} carta)`;
    }).join(" • ") : "Tiada";
    stEl.innerHTML = `Menyala: ${ringkas} ${btnModS}${selMod3D}${btnLanjut}${btnPulih}`;

    document.getElementById("btnTogolModSorotan")?.addEventListener("click", () => {
        modSorotanBerdekatan = !modSorotanBerdekatan; kemasKiniLambangSemuaCip3D(); renderPanelSharp3Teras(); kemasKiniSorotanCarta();
        if (senaraiCalon3DManual.length) renderPanel3DManual();
    });
    document.getElementById("pilihMod3D")?.addEventListener("change", e => {
        simpanan.mod3D = e.target.value; tulisSimpanan(`✓ Mod 3D: ${LABEL_MOD_3D[simpanan.mod3D]}`); janaKeputusan();
    });
    document.getElementById("btnTogolAlatLanjutan")?.addEventListener("click", () => {
        paparAlatLanjutan = !paparAlatLanjutan; selarasAlatLanjutan(); kemasKiniSorotanCarta();
    });
    document.getElementById("btnPulih3DKekal")?.addEventListener("click", () => {
        if (!keputusanSemasa) return;
        pulihPadamKekal3D(keputusanSemasa.isoTarikh);
        binaCip3D("hlHotChips", keputusanSemasa.hasil3DHot, 0); binaCip3D("hlSolidChips", keputusanSemasa.hasil3DNormal, 6);
        binaCip3D("listHot3D", keputusanSemasa.hasil3DHot, 0); binaCip3D("listSolid3D", keputusanSemasa.hasil3DNormal, 6);
        renderPanelSharp3Teras(); kemasKiniSorotanCarta();
    });
}

function togolWarnaNombor(s, w) { if (nyalaanAktif.has(s)) nyalaanAktif.delete(s); else nyalaanAktif.set(s, w); kemasKiniSorotanCarta(); }

function kemasKiniLambangSemuaCip3D() {
    document.querySelectorAll("[data-chip3d]").forEach(sp => {
        const im = imbasNomborDalamSemuaCarta(sp.dataset.chip3d);
        const t = `${im.badge.simbol} ${sp.dataset.teksNom || sp.dataset.chip3d} · ${im.bilCarta}/${im.jumlahCartaAktif}`;
        const lbl = sp.querySelector(".cip-lbl"); if (lbl) lbl.textContent = t; else sp.textContent = t;
    });
}

function binaCip3D(id, list, offset = 0) {
    const el = document.getElementById(id); if (!el) return;
    el.innerHTML = "";
    const iso = keputusanSemasa ? keputusanSemasa.isoTarikh : formatTarikhISO(enjin.parseTarikh(document.getElementById("drawDate").value));
    const setPadam = dapatkanSetPadamKekal3D(iso), aktifKunci = Array.from(setPairKunciFokus);

    list.forEach((it, idx) => {
        if (setPadam.has(it.nombor)) return;
        if (aktifKunci.length && !aktifKunci.some(p => enjin.padanPairDalamNombor(it.nombor, p))) return;
        const w = PALET_WARNA[(idx + offset) % PALET_WARNA.length], im = imbasNomborDalamSemuaCarta(it.nombor);
        const sp = document.createElement("span"); sp.className = "chip"; sp.dataset.chip3d = it.nombor;
        sp.style.cssText = `background:${w};display:inline-flex;align-items:center;gap:4px;`;
        const teks = it.shadowPaksi ? `${it.nombor} (${it.shadowPaksi})` : it.nombor;
        sp.dataset.teksNom = teks;
        sp.title = `${im.badge.simbol} ${im.badge.label} [${im.cartaPadan.join(", ") || "Tiada"}] | ${it.labelSlot || it.tagSharp || ""}`;

        const lbl = document.createElement("span"); lbl.className = "cip-lbl";
        lbl.textContent = `${im.badge.simbol} ${teks} · ${im.bilCarta}/${im.jumlahCartaAktif}`;
        lbl.addEventListener("click", () => { togolWarnaNombor(it.nombor, w); renderPanelSharp3Teras(); });

        const bx = document.createElement("button"); bx.type = "button"; bx.textContent = "✕"; bx.title = "Padam kekal 3D";
        bx.style.cssText = "border:none;background:rgba(0,0,0,0.22);color:#fff;border-radius:50%;width:18px;height:18px;line-height:16px;font-size:0.7rem;cursor:pointer;padding:0;";
        bx.addEventListener("click", e => {
            e.stopPropagation(); tambahPadamKekal3D(iso, it.nombor);
            binaCip3D("hlHotChips", keputusanSemasa.hasil3DHot, 0); binaCip3D("hlSolidChips", keputusanSemasa.hasil3DNormal, 6);
            binaCip3D("listHot3D", keputusanSemasa.hasil3DHot, 0); binaCip3D("listSolid3D", keputusanSemasa.hasil3DNormal, 6);
            renderPanelSharp3Teras(); kemasKiniSorotanCarta();
        });
        sp.appendChild(lbl); sp.appendChild(bx); el.appendChild(sp);
    });
}

// =============================================================================
// KOTAK 2D MANUAL -> 3D TAMBAHAN (DALAM ALAT LANJUTAN)
// =============================================================================
function tambahPairKeKotakManual(pairStr) {
    const el = document.getElementById("kotak2DManual"); if (!el || !pairStr) return;
    paparAlatLanjutan = true; selarasAlatLanjutan();
    const sed = el.value.split(/[^0-9]+/).filter(s => s.length === 2 && s[0] !== s[1]).map(s => s.split('').sort().join(''));
    const b = pairStr.split('').sort().join('');
    if (b.length !== 2 || b[0] === b[1]) return;
    if (!sed.includes(b)) sed.push(b);
    el.value = sed.join(", ");
    if (sed.length >= 2) jana3DDariKotak2D();
}

function binaAuto2DSeimbang(maxP = 8, maxD = 3) {
    if (!keputusanSemasa) return [];
    const sumber = [], sudah = new Set();
    const masuk = l => (l || []).forEach(p => { if (p && p.length === 2 && p[0] !== p[1]) { const n = p.split('').sort().join(''); if (!sudah.has(n)) { sudah.add(n); sumber.push(n); } } });
    masuk(keputusanSemasa.piramid?.pair2D); masuk(keputusanSemasa.konsensus2D?.konsensus);
    masuk(keputusanSemasa.nota4Lajur?.pairTindihan); masuk(keputusanSemasa.zonSauh?.pairSauhList?.slice(0, 6));
    masuk(keputusanSemasa.pariti5x5?.topPanas?.slice(0, 4).map(x => x.pair)); masuk(keputusanSemasa.hasil2D.map(x => x.nombor));
    const res = [], k = Array(10).fill(0);
    for (const p of sumber) { if (res.length >= maxP) break; const a = Number(p[0]), b = Number(p[1]); if (k[a] < maxD && k[b] < maxD) { res.push(p); k[a]++; k[b]++; } }
    return res;
}

function autoBuang3DManual() {
    if (!senaraiCalon3DManual.length) return;
    const mod = document.getElementById("modAutoBuang")?.value || "1"; let bil = 0;
    senaraiCalon3DManual.forEach(it => {
        if (setDigugurManual.has(it.nombor)) return;
        const im = imbasNomborDalamSemuaCarta(it.nombor);
        const buang = mod === "1" ? im.bilCarta <= 1 : (mod === "2" ? im.bilCarta <= 2 : !(im.adaMdbAsal && im.bilCarta >= 4));
        if (buang) { setDigugurManual.add(it.nombor); setDitandaManual.delete(it.nombor); nyalaanAktif.delete(it.nombor); bil++; }
    });
    statusAutoBuangManual = `✓ Auto Buang: ${bil} set digugurkan · baki ${senaraiCalon3DManual.filter(x => !setDigugurManual.has(x.nombor)).length} set aktif.`;
    kemasKiniSorotanCarta(); renderPanel3DManual();
}

function jana3DDariKotak2D() {
    const el = document.getElementById("kotak2DManual"); if (!el) return;
    const pairU = [...new Set(el.value.split(/[^0-9]+/).filter(s => s.length === 2 && s[0] !== s[1]).map(s => s.split('').sort().join('')))];
    if (pairU.length < 2) { alert("Masukkan sekurang-kurangnya 2 pair 2D."); return; }
    const setP = new Set(pairU), dU = [...new Set(pairU.flatMap(p => p.split('')))].sort();
    const pS = keputusanSemasa ? String(keputusanSemasa.matriksTarikh.pusat) : "", eS = keputusanSemasa?.matriksTarikh?.pelengkapPlus5?.[0] != null ? String(keputusanSemasa.matriksTarikh.pelengkapPlus5[0]) : "";
    const calon = [];
    for (let i = 0; i < dU.length; i++) for (let j = i + 1; j < dU.length; j++) for (let k = j + 1; k < dU.length; k++) {
        const a = dU[i], b = dU[j], c = dU[k], bp = [a + b, a + c, b + c].filter(p => setP.has(p)).length;
        if (bp < 2) continue;
        const n3 = a + b + c, im = imbasNomborDalamSemuaCarta(n3);
        calon.push({ nombor: n3, shadowPaksi: enjin.janaShadowPaksi(n3, pS, eS), bilPair: bp, imbas: im, skor: (bp === 3 ? 30 : 15) + (im.adaMdbAsal ? 12 : 0) + im.bilCarta * 4 });
    }
    calon.sort((a, b) => (b.imbas.badge.tier - a.imbas.badge.tier) || (b.skor - a.skor));
    senaraiCalon3DManual = calon.slice(0, 24); setDitandaManual.clear(); setDigugurManual.clear(); statusAutoBuangManual = ""; renderPanel3DManual();
}

function renderPanel3DManual() {
    const bc = document.getElementById("senaraiCip3DManual"), lap = document.getElementById("laporan3DManual"); if (!bc || !lap) return;
    bc.innerHTML = "";
    const aktif = senaraiCalon3DManual.filter(x => !setDigugurManual.has(x.nombor)).map(x => { x.imbas = imbasNomborDalamSemuaCarta(x.nombor); return x; }).sort((a, b) => (b.imbas.badge.tier - a.imbas.badge.tier) || (b.skor - a.skor)).slice(0, modFokusTop10Manual ? 10 : 24);
    if (!aktif.length) { bc.innerHTML = `<span style="font-size:0.83rem;color:#64748b;">Klik Isi Auto Seimbang atau tampal pair 2D lalu klik Rumus 3D.</span>`; lap.innerHTML = ""; return; }
    aktif.forEach((it, idx) => {
        const bg = it.imbas.badge, on = setDitandaManual.has(it.nombor), w = PALET_WARNA[idx % PALET_WARNA.length];
        const sp = document.createElement("span");
        sp.style.cssText = `display:inline-flex;align-items:center;gap:4px;margin:3px;padding:4px 8px;border-radius:999px;font-size:0.83rem;font-weight:600;cursor:pointer;${on ? `background:${w};color:#fff;border:2px solid #111827;` : `background:${bg.bg};color:#0f172a;border:1px solid ${bg.border};`}`;
        const lb = document.createElement("span"); lb.textContent = `${bg.simbol} ${it.nombor} · ${it.imbas.bilCarta}/${it.imbas.jumlahCartaAktif}`;
        lb.addEventListener("click", () => { if (on) { setDitandaManual.delete(it.nombor); nyalaanAktif.delete(it.nombor); } else { setDitandaManual.add(it.nombor); nyalaanAktif.set(it.nombor, w); } kemasKiniSorotanCarta(); renderPanel3DManual(); });
        const bx = document.createElement("button"); bx.type = "button"; bx.textContent = "✕";
        bx.style.cssText = "border:none;background:rgba(0,0,0,0.16);color:inherit;border-radius:50%;width:18px;height:18px;font-size:0.72rem;cursor:pointer;padding:0;";
        bx.addEventListener("click", e => { e.stopPropagation(); setDigugurManual.add(it.nombor); nyalaanAktif.delete(it.nombor); kemasKiniSorotanCarta(); renderPanel3DManual(); });
        sp.appendChild(lb); sp.appendChild(bx); bc.appendChild(sp);
    });
    lap.innerHTML = statusAutoBuangManual || `<span style="color:#475569;">Klik cip 3D untuk nyala carta.</span>`;
}

function binaPanel2DKe3D() {
    if (document.getElementById("panel2DKe3DManual")) return;
    const anchor = document.getElementById("statusNyalaan") || document.getElementById("outputArea"); if (!anchor) return;
    const p = document.createElement("div"); p.id = "panel2DKe3DManual";
    p.style.cssText = "margin:14px 0;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;";
    p.innerHTML = `
        <div style="font-weight:700;margin-bottom:6px;color:#0f172a;">Alat Lanjutan: Kotak 2D Manual &rarr; 3D Tambahan</div>
        <textarea id="kotak2DManual" rows="2" placeholder="Tampal senarai 2D atau klik Isi Auto Seimbang..." style="width:100%;box-sizing:border-box;padding:8px;border:1px solid #94a3b8;border-radius:6px;font-family:monospace;font-size:0.9rem;"></textarea>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;align-items:center;">
            <button type="button" id="btnIsiAuto2D" style="padding:6px 10px;background:#0284c7;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Isi Auto Seimbang</button>
            <button type="button" id="btnRumus3DManual" style="padding:6px 12px;background:#16a34a;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Rumus 3D</button>
            <select id="modAutoBuang" style="padding:5px 8px;border:1px solid #dc2626;border-radius:6px;font-size:0.82rem;font-weight:600;color:#991b1b;background:#fef2f2;">
                <option value="1" selected>Buang ≤1 Carta</option><option value="2">Buang ≤2 Carta</option><option value="nomdb">Kekal 🎯 Sahaja</option>
            </select>
            <button type="button" id="btnAutoBuang3D" style="padding:6px 10px;background:#be123c;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Auto Buang</button>
            <button type="button" id="btnPulihGugur" style="padding:6px 10px;background:#e2e8f0;color:#0f172a;border:none;border-radius:6px;cursor:pointer;font-weight:600;">Pulih Gugur</button>
        </div>
        <div id="senaraiCip3DManual" style="display:flex;flex-wrap:wrap;gap:2px;"></div>
        <div id="laporan3DManual" style="margin-top:8px;padding:8px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;font-size:0.84rem;"></div>`;
    anchor.insertAdjacentElement(anchor.id === "statusNyalaan" ? "afterend" : "beforeend", p);
    document.getElementById("btnIsiAuto2D").addEventListener("click", () => { if (!keputusanSemasa) return; document.getElementById("kotak2DManual").value = binaAuto2DSeimbang(8, 3).join(", "); jana3DDariKotak2D(); });
    document.getElementById("btnRumus3DManual").addEventListener("click", jana3DDariKotak2D);
    document.getElementById("btnAutoBuang3D").addEventListener("click", autoBuang3DManual);
    document.getElementById("btnPulihGugur").addEventListener("click", () => { setDigugurManual.clear(); statusAutoBuangManual = ""; renderPanel3DManual(); });
    selarasAlatLanjutan();
}

// =============================================================================
// AUTO-AUDIT & AUTO-BACKTEST BANDINGAN 3 MOD (2D DRAW ID / KUNCI 2D / 3D ASAL)
// =============================================================================
function ekstrakSub3(str4) {
    const a = str4.split(''), s = new Set();
    for (let i = 0; i < 4; i++) { const sub = a.filter((_, k) => k !== i); if (new Set(sub).size === 3) s.add(sub.sort().join('')); }
    return Array.from(s);
}

function jalankanAutoAudit() {
    if (!keputusanSemasa) return;
    const entri = [
        { label: "1st Prize", val: document.getElementById("audit1st").value.replace(/\D/g, ""), warna: "#dc2626" },
        { label: "2nd Prize", val: document.getElementById("audit2nd").value.replace(/\D/g, ""), warna: "#2563eb" },
        { label: "3rd Prize", val: document.getElementById("audit3rd").value.replace(/\D/g, ""), warna: "#16a34a" }
    ].filter(x => x.val.length === 4);
    if (!entri.length) return;
    const res = keputusanSemasa, box = document.getElementById("hasilAuditBox");
    box.innerHTML = ""; nyalaanAktif.clear(); setDitandaManual.clear();
    const sSharp = new Set([...res.sharp3Teras.map(x => x.norm), ...res.sharp3Teras.map(x => x.shadowPaksi).filter(Boolean)]);
    const sH = new Set([...res.hasil3DHot.map(x => x.norm), ...res.hasil3DHot.map(x => x.shadowPaksi).filter(Boolean)]);
    const sS = new Set([...res.hasil3DNormal.map(x => x.norm), ...res.hasil3DNormal.map(x => x.shadowPaksi).filter(Boolean)]);
    const s2 = new Set(res.hasil2D.map(x => x.nombor));

    entri.forEach(({ label, val, warna }) => {
        nyalaanAktif.set(val, warna);
        const norm4 = val.split('').sort().join(''), lc = [];
        const h4 = res.hasil4D.find(x => x.nombor === norm4 || x.shadowPaksi === norm4);
        if (h4) lc.push(`<span class="audit-badge ab-4d">${h4.tegak === val ? "4D TEGAK!" : "4D iBox"}</span>`);
        if (res.hasil4DKembar.find(x => x.nombor === norm4)) lc.push(`<span class="audit-badge ab-twin">4D KEMBAR</span>`);
        const sub = ekstrakSub3(val);
        const hitSh = sub.filter(s => sSharp.has(s)), hh = sub.filter(s => sH.has(s)), hs = sub.filter(s => sS.has(s));
        if (hitSh.length) lc.push(`<span class="audit-badge ab-4d" style="background:#059669;">SHARP 3D: ${hitSh.join(", ")}</span>`);
        else if (hh.length) lc.push(`<span class="audit-badge ab-3d">HOT 3D: ${hh.join(", ")}</span>`);
        if (hs.length) lc.push(`<span class="audit-badge ab-3d" style="background:#b45309;">SOLID 3D: ${hs.join(", ")}</span>`);
        const h2 = [];
        for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const p = [val[i], val[j]].sort().join(''); if (s2.has(p) && !h2.includes(p)) h2.push(p); }
        if (h2.length) lc.push(`<span class="audit-badge ab-2d">2D: ${h2.join(", ")}</span>`);
        if (!lc.length) lc.push(`<span class="audit-badge ab-miss">Tiada dalam Top Senarai</span>`);
        const d = document.createElement("div"); d.className = "audit-item";
        d.innerHTML = `<strong style="color:${warna};">${label}: ${val}</strong> &rarr; ${lc.join(" ")}`; box.appendChild(d);
    });
    box.classList.remove("hidden"); kemasKiniSorotanCarta(); renderPanelSharp3Teras();
}

function jalankanAutoBacktestSemua() {
    const rec = dapatkanRekodGD(); if (!rec.rekodTarikh) return;
    const semuaT = Object.keys(rec.rekodTarikh).sort((a, b) => a.localeCompare(b));
    if (semuaT.length < 2) return;

    const kiraMod = (modNama) => {
        const st = { hari: 0, h4: 0, h3: 0, h3Top3: 0, h2: 0, rows: [] };
        for (let i = 1; i < semuaT.length; i++) {
            const tk = semuaT[i], pod = rec.rekodTarikh[tk] || []; if (!pod.length) continue;
            const sej = []; for (let j = i - 1; j >= 0; j--) sej.push(...(rec.rekodTarikh[semuaT[j]] || []));
            const res = enjin.jana({
                mirrorMode: document.getElementById("mirrorMode").value, noInduk: sej[0], drawDate: tk,
                historyRaw: sej.slice(1).join("\n"), heatPairsRaw: rec.heatPairs || "",
                enableCermin: document.getElementById("enableCermin").checked,
                enableCartaPlusMinus7: document.getElementById("enableCartaPlusMinus7").checked,
                enableDrawMinus7: document.getElementById("enableDrawMinus7").checked,
                enableHeatTegak: document.getElementById("enableHeatTegak").checked,
                rekodPenuh23: rec.rekodPenuh23 || {}, mod3D: modNama
            });
            st.hari++;
            const k4 = [], k3 = [], kTop3 = [], k2 = [], set2 = new Set(res.hasil2D.map(x => x.nombor));
            const top3List = res.hasil3DHot.slice(0, 3);
            pod.forEach(num => {
                const n4 = num.split('').sort().join('');
                if (res.hasil4D.find(x => x.nombor === n4 || x.shadowPaksi === n4) || res.hasil4DKembar.find(x => x.nombor === n4)) k4.push(num);
                ekstrakSub3(num).forEach(s3 => {
                    if (top3List.find(x => x.norm === s3 || x.shadowPaksi === s3)) kTop3.push(s3);
                    if (res.hasil3DHot.find(x => x.norm === s3 || x.shadowPaksi === s3)) k3.push(`${s3}[H]`);
                    else if (res.hasil3DNormal.find(x => x.norm === s3 || x.shadowPaksi === s3)) k3.push(`${s3}[S]`);
                });
                for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) { const p = [num[a], num[b]].sort().join(''); if (set2.has(p)) k2.push(p); }
            });
            if (k4.length) st.h4++; if (k3.length) st.h3++; if (kTop3.length) st.h3Top3++; if (k2.length) st.h2++;
            st.rows.push({ tk, pod, k4: [...new Set(k4)], kTop3: [...new Set(kTop3)], k3: [...new Set(k3)], k2: [...new Set(k2)].slice(0, 4) });
        }
        return st;
    };

    const stDrawID = kiraMod("drawid"), stKunci = kiraMod("kunci2d"), stAsal = kiraMod("asal");
    const box = document.getElementById("hasilAuditBox");
    box.innerHTML = `
        <div style="margin-bottom:8px;padding:10px;background:#fef3c7;border:1px solid #f59e0b;border-radius:8px;font-size:0.85rem;line-height:1.55;">
            <strong>Perbandingan Auto-Backtest 3 Mod · GD Lotto v5.0-Sharp (${stDrawID.hari} Cabutan Podium):</strong><br>
            • <strong>1. Mod 2D Draw ID (Sharp):</strong> 4D: <strong>${stDrawID.h4}/${stDrawID.hari}</strong> | Top-3 3D: <strong>${stDrawID.h3Top3}/${stDrawID.hari}</strong> | Semua 3D: <strong>${stDrawID.h3}/${stDrawID.hari}</strong> | 2D: <strong>${stDrawID.h2}/${stDrawID.hari}</strong><br>
            • <strong>2. Mod Kunci 2D→3D:</strong> 4D: <strong>${stKunci.h4}/${stKunci.hari}</strong> | Top-3 3D: <strong>${stKunci.h3Top3}/${stKunci.hari}</strong> | Semua 3D: <strong>${stKunci.h3}/${stKunci.hari}</strong> | 2D: <strong>${stKunci.h2}/${stKunci.hari}</strong><br>
            • <strong>3. Mod 3D Asal (v4.3.6):</strong> 4D: <strong>${stAsal.h4}/${stAsal.hari}</strong> | Top-3 3D: <strong>${stAsal.h3Top3}/${stAsal.hari}</strong> | Semua 3D: <strong>${stAsal.h3}/${stAsal.hari}</strong> | 2D: <strong>${stAsal.h2}/${stAsal.hari}</strong>
        </div>
        <div style="font-size:0.8rem;color:#475569;margin-bottom:6px;">Pecahan harian di bawah mengikut mod aktif sekarang: <strong>${LABEL_MOD_3D[simpanan.mod3D]}</strong></div>`;

    const paparan = simpanan.mod3D === "drawid" ? stDrawID : (simpanan.mod3D === "kunci2d" ? stKunci : stAsal);
    paparan.rows.forEach(r => {
        const row = document.createElement("div"); row.className = "audit-item"; row.style.fontSize = "0.84rem";
        row.innerHTML = `<strong>${r.tk}</strong> (${r.pod.join(", ")}) &rarr; ` +
            (r.k4.length ? `<span class="audit-badge ab-4d">4D: ${r.k4.join(", ")}</span> ` : "") +
            (r.kTop3.length ? `<span class="audit-badge ab-4d" style="background:#059669;">Top3: ${r.kTop3.join(", ")}</span> ` : "") +
            (r.k3.length ? `<span class="audit-badge ab-3d">3D: ${r.k3.join(", ")}</span> ` : "") +
            (r.k2.length ? `<span class="audit-badge ab-2d">2D: ${r.k2.join(", ")}</span>` : `<span class="audit-badge ab-miss">Kosong</span>`);
        box.appendChild(row);
    });
    box.classList.remove("hidden");
}

// =============================================================================
// PENJANAAN UTAMA & EVENT LISTENERS
// =============================================================================
function selarasStatusDropdownCermin() { document.getElementById("mirrorMode").disabled = !document.getElementById("enableCermin").checked; }

function janaKeputusan() {
    const noIndukVal = document.getElementById("noInduk").value.trim();
    if (!/^\d{4}$/.test(noIndukVal)) { alert("Masukkan Nombor Induk 4 digit yang sah."); return; }
    simpanBorangKeMemori();
    const rec = dapatkanRekodGD();
    const res = enjin.jana({
        mirrorMode: document.getElementById("mirrorMode").value, noInduk: noIndukVal,
        drawDate: document.getElementById("drawDate").value, drawNoRaw: document.getElementById("drawNoInput").value,
        historyRaw: document.getElementById("historyInput").value, heatPairsRaw: document.getElementById("heatPairsInput").value,
        enableCermin: document.getElementById("enableCermin").checked,
        enableCartaPlusMinus7: document.getElementById("enableCartaPlusMinus7").checked,
        enableDrawMinus7: document.getElementById("enableDrawMinus7").checked,
        enableHeatTegak: document.getElementById("enableHeatTegak").checked,
        rekodPenuh23: rec.rekodPenuh23 || {}, mod3D: simpanan.mod3D || "drawid"
    });

    keputusanSemasa = res; nyalaanAktif.clear(); setDitandaManual.clear(); setPairKunciFokus.clear();
    document.getElementById("hasilAuditBox").classList.add("hidden");

    const setSauh = res.zonSauh?.setSauh || new Set();
    renderMatriks(res.m4x4, "grid4x4", setSauh);
    document.getElementById("sub4x4").textContent = `Hibrid (L4 Pembayang): ${res.info4x4.baris1.join("")}/${res.info4x4.baris2.join("")}/${res.info4x4.baris3.join("")} · B4 [Hilang,d4,Pir1D]: ${res.info4x4.baris4.join("")}`;
    renderMatriks(res.m3x3Teras, "gridTeras");
    document.getElementById("subTeras").textContent = `${res.jawa.label} (${res.jawa.totalNeptu}) | ${res.bazi.nama} (${res.bazi.elemen})`;
    renderCartaGridPlus9();
    renderMatriks(res.matriksTarikh.grid, "gridTarikh", setSauh);
    document.getElementById("subTarikh").textContent = `Paksi: ${res.matriksTarikh.pusat} (Tukar: ${res.paksi1D.pelengkapPlus5}) · Bingkai Kuning = Zon Draw ID ${res.nota4Lajur?.drawStr || ""}`;

    const cNU = document.getElementById("cardNotaUtama"), cNB = document.getElementById("cardNotaBayangan");
    if (res.enableCartaPlusMinus7 && res.cartaNota) {
        if (cNU) { cNU.classList.remove("hidden"); renderMatriks(res.cartaNota.gridUtama, "gridNotaUtama"); document.getElementById("subNotaUtama").textContent = `Hilang ±7: ${res.cartaNota.hilangUtama.join(", ")}`; }
        if (cNB) { cNB.classList.toggle("hidden", !res.enableCermin); if (res.enableCermin) { document.getElementById("titleNotaBayangan").textContent = `6. Bayangan ±7 (${res.infoCermin.nama})`; renderMatriks(res.cartaNota.gridBayangan, "gridNotaBayangan"); document.getElementById("subNotaBayangan").textContent = `Hilang Bayangan: ${res.cartaNota.hilangBayangan.join(", ")}`; } }
    } else { cNU?.classList.add("hidden"); cNB?.classList.add("hidden"); }

    const dd = String(res.tarikhObj.getDate()).padStart(2, '0'), mm = String(res.tarikhObj.getMonth() + 1).padStart(2, '0'), p1 = res.paksi1D;
    document.getElementById("infoKalendar").innerHTML =
        `<strong>Tarikh (${dd}/${mm}/${res.tarikhObj.getFullYear()}):</strong> ${res.jawa.label} (${res.jawa.totalNeptu}) | BaZi: ${res.bazi.nama} (${res.bazi.elemen}) [${res.bazi.digit.join(", ")}]` +
        `<br><strong style="color:${res.modHari.isSoloGD ? "#15803d" : "#1d4ed8"};">${res.modHari.label}</strong> &nbsp;|&nbsp; <strong>Paksi ${p1.paksi} ↔ ${p1.pelengkapPlus5}</strong> · <strong>1D Piramid:</strong> ${res.piramid.satuDSet.join(", ")}`;

    const infoCermin = document.getElementById("infoCermin");
    if (infoCermin) {
        infoCermin.innerHTML = `${res.enableCermin && res.indukBayangan ? `<strong>Pembayang (${res.infoCermin.nama}):</strong> Induk ${res.noInduk} &rarr; <strong>${res.indukBayangan}</strong> &nbsp;|&nbsp; ` : ""}<strong>Zon Sauh Draw ID (${res.nota4Lajur?.drawStr || ""}):</strong> Pair Terdekat [${(res.zonSauh?.pairSauhList || []).slice(0, 6).join(", ")}]`;
        infoCermin.classList.remove("hidden");
    }

    const infoDraw7 = document.getElementById("infoDraw7");
    if (infoDraw7) {
        const cip = (list, gaya) => (list || []).map(p => {
            const st = gaya === "sauh" ? "border:#d97706;background:#fef3c7;color:#92400e;" : (gaya === "pir" ? "border:#059669;background:#d1fae5;color:#065f46;" : "border:#0284c7;background:#e0f2fe;color:#0369a1;");
            return `<button type="button" data-d7pair="${p}" style="margin:1px 3px;padding:1px 7px;border-radius:999px;font-size:0.79rem;font-weight:700;cursor:pointer;border:1px solid;${st}">${p}</button>`;
        }).join("");
        infoDraw7.innerHTML =
            `<div><strong>2D Draw ID &amp; Nota L4 (${res.nota4Lajur?.drawStr}):</strong> L4=${res.nota4Lajur?.lajur4.join("")} · B4=${res.nota4Lajur?.baris4.join("")} | ${cip(res.nota4Lajur?.semuaPair, "nota")}</div>` +
            `<div style="margin-top:4px;"><strong>2D Piramid:</strong> ${cip(res.piramid?.pair2D, "pir")} &nbsp;|&nbsp; <strong>Zon Sauh MDB/4×4:</strong> ${cip((res.zonSauh?.pairSauhList || []).slice(0, 6), "sauh")}</div>`;
        infoDraw7.querySelectorAll("[data-d7pair]").forEach(b => b.addEventListener("click", () => tambahPairKeKotakManual(b.dataset.d7pair)));
        infoDraw7.classList.remove("hidden");
    }

    const lblH = res.missing.length ? res.missing.map(d => (res.streakHilang[d] >= 3 ? `<span class="streak-pill">${d} (${res.streakHilang[d]}d!)</span>` : `${d}`)).join(", ") : "Tiada";
    document.getElementById("infoHilang").innerHTML = `<strong>Digit Hilang Podium (Baki 4×4: ${res.info4x4.paksiHilang}):</strong> ${lblH}`;
    document.getElementById("infoLock").innerHTML = `<strong>Nombor Kunci Podium:</strong> ${res.lockDominan}`;
    document.getElementById("infoPod2D").innerHTML = `<strong>Top 5 Pair 2D:</strong> ${res.pod.duaD.join(", ")}`;
    document.getElementById("infoPod3D").innerHTML = `<strong>3 Teras 3D Sharp:</strong> ${res.pod.tigaD.join(" , ")}`;
    document.getElementById("infoPod4D").innerHTML = `<strong>POD 4D Sasaran (Top 4):</strong> ${res.pod.empatD}`;
    document.getElementById("infoPodKembar").innerHTML = `<strong>Pelindung Kembar (Pep ↘ / f_K):</strong> ${res.pod.kembar.join(" , ") || "-"}`;
    document.getElementById("barKunciTarikh").innerHTML = `<strong>Kunci Tarikh:</strong> ${res.kunciUtama.join(", ")} | <strong>Sekunder:</strong> ${res.kunciSekunder.join(", ")} | <strong>Lambang:</strong> 🎯 MDB✓+3 lain · 🔥 3+ carta · 💥 2 carta · 🌟 1 carta`;
    document.getElementById("notaHot3D").textContent = `*Hot 3D v5.0-Sharp (${LABEL_MOD_3D[res.mod3D]} · Padam Kekal ✕ + Pulih 3D)`;

    binaCip3D("hlHotChips", res.hasil3DHot, 0); binaCip3D("hlSolidChips", res.hasil3DNormal, 6);
    binaCip3D("listHot3D", res.hasil3DHot, 0); binaCip3D("listSolid3D", res.hasil3DNormal, 6);

    const list2D = document.getElementById("list2D"); list2D.innerHTML = "";
    res.hasil2D.slice(0, 8).forEach(it => {
        const s = document.createElement("span");
        s.className = (it.isPir2D || it.isSauhDrawID || it.isKonsensus) ? "chip badge-2d draw-pair" : "chip badge-2d";
        s.style.cursor = "pointer";
        s.textContent = `${it.nombor}${it.isPir2D ? "▲" : ""}${it.isSauhDrawID ? "⚡" : ""}${it.isParitiPanas ? "★" : ""}`;
        s.addEventListener("click", () => tambahPairKeKotakManual(it.nombor));
        list2D.appendChild(s);
    });

    const list4D = document.getElementById("list4D"); list4D.innerHTML = "";
    document.getElementById("nota4D").textContent = `*4 Set 4D Pod Atas v5.0-Sharp (Dipetik daripada 3 Teras 3D + Piramid + Zon Draw ID)`;
    res.hasil4D.forEach((it, idx) => {
        const w = PALET_WARNA[idx % PALET_WARNA.length], s = document.createElement("span");
        s.className = it.padanKuning ? "chip badge-4d draw-4d" : "chip badge-4d"; s.dataset.chip4d = it.nombor;
        s.title = `Skor: ${it.skor} | Tag: ${(it.tagAnjakan || []).join(", ")}`;
        const t = it.shadowPaksi ? `${it.nombor} (${it.shadowPaksi})` : it.nombor;
        s.innerHTML = it.tegak ? `<span>${t}</span><span class="tegak-tag">➔ ${it.tegak}</span>` : t;
        s.addEventListener("click", () => togolWarnaNombor(it.nombor, w));
        list4D.appendChild(s);
    });

    const listK = document.getElementById("listKembar4D"); listK.innerHTML = "";
    res.hasil4DKembar.forEach((it, idx) => {
        const w = PALET_WARNA[(idx + 4) % PALET_WARNA.length], s = document.createElement("span");
        s.className = "chip badge-twin"; s.dataset.chip4d = it.nombor;
        s.title = `Sumber: ${it.sumber || "Twin"}`;
        s.innerHTML = it.tegak ? `<span>${it.nombor}</span><span class="tegak-tag">➔ ${it.tegak}</span>` : it.nombor;
        s.addEventListener("click", () => togolWarnaNombor(it.nombor, w));
        listK.appendChild(s);
    });

    const firstHot = res.sharp3Teras.find(x => !dapatkanSetPadamKekal3D(res.isoTarikh).has(x.nombor));
    if (firstHot) nyalaanAktif.set(firstHot.nombor, PALET_WARNA[0]);

    kemasKiniSorotanCarta();
    document.getElementById("outputArea").classList.remove("hidden");
    renderPanelSharp3Teras();
    renderPanelPariti5x5();
    if (senaraiCalon3DManual.length) renderPanel3DManual();
}

function kemasKiniLangsungJikaAktif() {
    if (!document.getElementById("outputArea").classList.contains("hidden") && /^\d{4}$/.test(document.getElementById("noInduk").value.trim())) janaKeputusan();
}

function salinSenarai(jenis, btnEl) {
    if (!keputusanSemasa) return;
    const sp = dapatkanSetPadamKekal3D(keputusanSemasa.isoTarikh), fmt = x => (x.shadowPaksi ? `${x.nombor} (${x.shadowPaksi})` : x.nombor);
    let t = "";
    if (jenis === "hot3d") t = keputusanSemasa.sharp3Teras.filter(x => !sp.has(x.nombor)).map(fmt).join(", ");
    else if (jenis === "2d") t = keputusanSemasa.hasil2D.slice(0, 8).map(x => x.nombor).join(", ");
    else if (jenis === "solid3d") t = keputusanSemasa.hasil3DNormal.filter(x => !sp.has(x.nombor)).map(fmt).join(", ");
    else if (jenis === "4d") t = keputusanSemasa.hasil4D.map(x => `${fmt(x)}${x.tegak ? ` [${x.tegak}]` : ""}`).join(", ");
    else if (jenis === "kembar4d") t = keputusanSemasa.hasil4DKembar.map(x => (x.tegak ? `${x.nombor} (${x.tegak})` : x.nombor)).join(", ");
    if (t) navigator.clipboard.writeText(t).then(() => { const a = btnEl.textContent; btnEl.textContent = "Disalin!"; setTimeout(() => { btnEl.textContent = a; }, 1300); });
}

document.addEventListener("DOMContentLoaded", () => {
    kunciAntaraMukaGD();
    tetapkanNilaiTarikh(document.getElementById("drawDate"), new Date());
    document.getElementById("mirrorMode").value = simpanan.mirrorMode || "INDEX_PLUS5";
    document.getElementById("enableCermin").checked = simpanan.enableCermin !== false;
    document.getElementById("enableCartaPlusMinus7").checked = simpanan.enableCartaPlusMinus7 !== false;
    document.getElementById("enableDrawMinus7").checked = simpanan.enableDrawMinus7 !== false;
    document.getElementById("enableHeatTegak").checked = simpanan.enableHeatTegak !== false;
    selarasStatusDropdownCermin(); muatGDKeBorang(); binaPanel2DKe3D();

    const btnSemak = document.getElementById("btnSemakAudit");
    if (btnSemak && !document.getElementById("btnBacktestSemua")) {
        const b = document.createElement("button"); b.id = "btnBacktestSemua"; b.type = "button";
        b.textContent = "Auto-Backtest (Banding 3 Mod)";
        b.style.cssText = "margin-left:6px;padding:8px 12px;background:#7c3aed;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;";
        b.addEventListener("click", jalankanAutoBacktestSemua);
        btnSemak.insertAdjacentElement("afterend", b);
    }

    document.getElementById("btnJana").addEventListener("click", janaKeputusan);
    document.getElementById("btnTambahPodium").addEventListener("click", rekodPodiumBaru);
    document.getElementById("btnEksportData").addEventListener("click", eksportSandaran);
    document.getElementById("btnImportData").addEventListener("click", importSandaran);
    btnSemak?.addEventListener("click", jalankanAutoAudit);

    document.getElementById("btnPadamAudit").addEventListener("click", () => {
        ["audit1st", "audit2nd", "audit3rd"].forEach(id => { document.getElementById(id).value = ""; });
        document.getElementById("hasilAuditBox").classList.add("hidden");
        nyalaanAktif.clear(); setDitandaManual.clear(); kemasKiniSorotanCarta(); renderPanelSharp3Teras();
    });
    document.getElementById("btnReset").addEventListener("click", () => {
        nyalaanAktif.clear(); setDitandaManual.clear(); setDigugurManual.clear(); setPairKunciFokus.clear();
        senaraiCalon3DManual = []; statusAutoBuangManual = ""; keputusanSemasa = null;
        document.getElementById("uji3DInput").value = "";
        const k = document.getElementById("kotak2DManual"); if (k) k.value = "";
        renderPanel3DManual(); document.getElementById("hasilAuditBox").classList.add("hidden"); document.getElementById("outputArea").classList.add("hidden");
    });
    document.getElementById("btnPadamSimpanan").addEventListener("click", () => {
        if (!confirm("Padam semua rekod tersimpan dan pulih tetapan lalai GD Lotto v5.0-Sharp?")) return;
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        simpanan = salinObj(DATA_LALAI); tetapkanNilaiTarikh(document.getElementById("drawDate"), new Date());
        muatGDKeBorang(); document.getElementById("outputArea").classList.add("hidden");
    });

    document.getElementById("drawDate").addEventListener("change", () => { kemasKiniAutoDrawGD(); simpanBorangKeMemori(selarasSejarahIkutTarikh()); kemasKiniLangsungJikaAktif(); });
    ["noInduk", "historyInput"].forEach(id => document.getElementById(id).addEventListener("input", () => simpanBorangKeMemori(null, true)));
    ["drawNoInput", "heatPairsInput"].forEach(id => document.getElementById(id).addEventListener("input", () => simpanBorangKeMemori()));
    ["mirrorMode", "enableCartaPlusMinus7", "enableDrawMinus7", "enableHeatTegak"].forEach(id => document.getElementById(id).addEventListener("change", () => { simpanBorangKeMemori(); kemasKiniLangsungJikaAktif(); }));
    document.getElementById("enableCermin").addEventListener("change", () => { selarasStatusDropdownCermin(); simpanBorangKeMemori(); kemasKiniLangsungJikaAktif(); });

    document.getElementById("btnPaparSemuaHot").addEventListener("click", () => {
        if (!keputusanSemasa) return;
        const sp = dapatkanSetPadamKekal3D(keputusanSemasa.isoTarikh); nyalaanAktif.clear();
        keputusanSemasa.sharp3Teras.filter(x => !sp.has(x.nombor)).forEach((it, i) => nyalaanAktif.set(it.nombor, PALET_WARNA[i % PALET_WARNA.length]));
        kemasKiniSorotanCarta(); renderPanelSharp3Teras();
    });
    document.getElementById("btnPadamWarna").addEventListener("click", () => { nyalaanAktif.clear(); setDitandaManual.clear(); kemasKiniSorotanCarta(); renderPanelSharp3Teras(); });
    document.getElementById("btnNyalakan").addEventListener("click", () => {
        const v = document.getElementById("uji3DInput").value.replace(/\D/g, "");
        if (v.length === 3 || v.length === 4) { nyalaanAktif.set(v, "#dc2626"); kemasKiniSorotanCarta(); }
    });
    document.querySelectorAll(".btn-copy").forEach(b => b.addEventListener("click", () => salinSenarai(b.dataset.copy, b)));
});
