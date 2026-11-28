// ===== MATTEGENERATORER =====
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// norsk tallformat: tusenskille med smalt mellomrom, desimalkomma
const nf = x => { const neg = x < 0; x = Math.abs(x); let [i, d] = (Math.round(x * 1000) / 1000).toString().split("."); i = i.length > 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : i; return (neg ? "−" : "") + i + (d ? "," + d : ""); };
const fr = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const NAMES = ["Ida", "Emma", "Nora", "Sara", "Maja", "Ella", "Leah", "Thea", "Jonas", "Noah", "Lucas", "Emil", "Filip", "Ali", "Mathias", "Oskar", "Aksel", "Ingrid", "Sofie", "Amir"];
const GIRLS = ["Ida", "Emma", "Nora", "Sara", "Maja", "Ella", "Leah", "Thea", "Ingrid", "Sofie"];
const two = () => { const a = pick(NAMES); let b; do { b = pick(NAMES); } while (b === a); return [a, b]; };

// tallsvar: {kind:'num', ans:Number}; flervalg: {kind:'mc', choices:[str], ans:index}
function mc(choices, correct) { const c = shuffle(choices); return { kind: "mc", choices: c, ans: c.indexOf(correct) }; }
function uniqNums(correct, cands, n = 4) { const s = [correct]; for (const c of cands) { if (s.length >= n) break; if (c > 0 && !s.includes(c)) s.push(c); } let k = 1; while (s.length < n) { const c = correct + k * (k % 2 ? 1 : -1) * 10; if (c > 0 && !s.includes(c)) s.push(c); k++; } return s; }

// ---------- forklaringer med oppstilling ----------
function addSteps(nums) {
  const L = Math.max(...nums.map(n => String(n).length)); let carry = 0; const out = []; const place = ["enerne", "tierne", "hundrerne", "tusenerne", "titusenerne"];
  for (let i = 0; i < L; i++) {
    const ds = nums.map(n => Math.floor(n / 10 ** i) % 10).filter((d, k) => String(nums[k]).length > i);
    const s = ds.reduce((a, b) => a + b, 0) + carry;
    out.push(`<b>${place[i] || "neste plass"}:</b> ${ds.join(" + ")}${carry ? " + " + carry + " (mente)" : ""} = ${s}${s >= 10 && i < L - 1 ? `. Skriv ${s % 10}, ${Math.floor(s / 10)} i mente` : ""}`);
    carry = Math.floor(s / 10);
  }
  return "<ol>" + out.map(x => `<li>${x}</li>`).join("") + "</ol>";
}
function longDivSteps(a, d) {
  const s = String(a); let cur = 0, started = false; const out = [];
  for (let i = 0; i < s.length; i++) {
    cur = cur * 10 + +s[i];
    if (!started && cur < d && i < s.length - 1) continue;
    started = true; const q = Math.floor(cur / d), p = q * d;
    out.push(`${d} går <b>${q}</b> ganger i ${cur}. ${q} · ${d} = ${p}. ${cur} − ${p} = ${cur - p}${i < s.length - 1 ? `. Flytt ned ${s[i + 1]}` : ""}`);
    cur = cur - p;
  }
  return "<ol>" + out.map(x => `<li>${x}</li>`).join("") + "</ol>";
}

// ---------- regneartene ----------
const GEN = {};
const tensOnes = (a, b) => { const t = Math.floor(a / 10) * 10 + Math.floor(b / 10) * 10, e = a % 10 + b % 10; return `Tiere for seg: ${Math.floor(a / 10) * 10} + ${Math.floor(b / 10) * 10} = ${t}. Enere for seg: ${a % 10} + ${b % 10} = ${e}. Til sammen: ${t} + ${e} = <b>${t + e}</b>.`; };
GEN.add = l => {
  let a, b;
  if (l === 1) { a = R(2, 12); b = R(2, 20 - a); return { kind: "num", ans: a + b, prompt: `<div class="big">${a} + ${b}</div>`, explain: `Start på det største tallet og tell videre: ${Math.max(a, b)} + ${Math.min(a, b)} = <b>${a + b}</b>.` }; }
  if (l === 2) { do { a = R(11, 89); b = R(2, 9); } while (a % 10 + b > 9); return { kind: "num", ans: a + b, prompt: `<div class="big">${a} + ${b}</div>`, explain: `Bare enerne endrer seg: ${a % 10} + ${b} = ${a % 10 + b}. Svaret er <b>${a + b}</b>.` }; }
  if (l === 3) { do { a = R(12, 89); b = R(3, 9); } while (a % 10 + b < 10 || a + b > 99); const up = 10 - a % 10; return { kind: "num", ans: a + b, prompt: `<div class="big">${a} + ${b}</div>`, explain: `Fyll opp til neste tier: ${a} + ${up} = ${a + up}. Du har ${b - up} igjen: ${a + up} + ${b - up} = <b>${a + b}</b>.` }; }
  if (l === 4) { do { a = R(12, 79); b = R(11, 79); } while (a + b > 99); return { kind: "num", ans: a + b, prompt: `<div class="big">${a} + ${b}</div>`, explain: tensOnes(a, b) }; }
  if (Math.random() < .5) { do { a = R(11, 60); b = R(11, 60); } while (a + b > 99); return { kind: "num", ans: b, prompt: `<div class="big">${a} + ? = ${a + b}</div>`, explain: `Hvor mye mangler fra ${a} til ${a + b}? ${a + b} − ${a} = <b>${b}</b>.` }; }
  let c; do { a = R(11, 40); b = R(5, 30); c = R(5, 30); } while (a + b + c > 99); return { kind: "num", ans: a + b + c, prompt: `<div class="big">${a} + ${b} + ${c}</div>`, explain: `Ta to og to: ${a} + ${b} = ${a + b}. ${a + b} + ${c} = <b>${a + b + c}</b>.` };
};
GEN.sub = l => {
  let a, b;
  if (l === 1) { a = R(6, 20); b = R(1, a - 1); return { kind: "num", ans: a - b, prompt: `<div class="big">${a} − ${b}</div>`, explain: `Tell opp fra ${b} til ${a}: det er <b>${a - b}</b>. Sjekk: ${a - b} + ${b} = ${a}.` }; }
  if (l === 2) { do { a = R(21, 99); b = R(1, 9); } while (a % 10 < b); return { kind: "num", ans: a - b, prompt: `<div class="big">${a} − ${b}</div>`, explain: `Bare enerne endrer seg: ${a % 10} − ${b} = ${a % 10 - b}. Svaret er <b>${a - b}</b>.` }; }
  if (l === 3) { do { a = R(31, 99); b = R(11, a - 10); } while (a % 10 < b % 10); return { kind: "num", ans: a - b, prompt: `<div class="big">${a} − ${b}</div>`, explain: `Tiere: ${Math.floor(a / 10) * 10} − ${Math.floor(b / 10) * 10} = ${Math.floor(a / 10) * 10 - Math.floor(b / 10) * 10}. Enere: ${a % 10} − ${b % 10} = ${a % 10 - b % 10}. Svaret er <b>${a - b}</b>.` }; }
  if (l === 4) { do { a = R(31, 99); b = R(12, a - 5); } while (a % 10 >= b % 10); const t = Math.floor(b / 10) * 10; return { kind: "num", ans: a - b, prompt: `<div class="big">${a} − ${b}</div>`, explain: `Trekk fra i to steg. Først tierne: ${a} − ${t} = ${a - t}. Så enerne: ${a - t} − ${b % 10} = <b>${a - b}</b>.` }; }
  a = R(30, 99); b = R(11, a - 8);
  return Math.random() < .5 ? { kind: "num", ans: b, prompt: `<div class="big">${a} − ? = ${a - b}</div>`, explain: `Hvor mye må du ta bort fra ${a} for å få ${a - b}? ${a} − ${a - b} = <b>${b}</b>.` } : { kind: "num", ans: a, prompt: `<div class="big">? − ${b} = ${a - b}</div>`, explain: `Regn baklengs: ${a - b} + ${b} = <b>${a}</b>.` };
};
const TABLES = { 1: [2, 5, 10], 2: [3, 4], 3: [6, 7, 8, 9], 4: [2, 3, 4, 5, 6, 7, 8, 9, 10], 5: [2, 3, 4, 5, 6, 7, 8, 9, 10] };
const tableTip = (a, b) => { const t = { 2: `Å gange med 2 er det dobbelte: ${b} + ${b}.`, 5: `5-gangen er halvparten av 10-gangen: ${b} · 10 = ${b * 10}, halvparten er ${b * 5}.`, 10: `Med 10 legger du på en null.`, 9: `9-gangen: ${b} · 10 − ${b} = ${b * 10} − ${b} = ${b * 9}.`, 4: `4-gangen er det dobbelte av 2-gangen: ${b} · 2 = ${b * 2}, dobbelt er ${b * 4}.`, 8: `8-gangen er det dobbelte av 4-gangen: ${b} · 4 = ${b * 4}, dobbelt er ${b * 8}.`, 6: `6-gangen: ${b} · 5 + ${b} = ${b * 5} + ${b} = ${b * 6}.`, 3: `3-gangen: ${b} · 2 + ${b} = ${b * 2} + ${b} = ${b * 3}.`, 7: `7-gangen: ${b} · 5 + ${b} · 2 = ${b * 5} + ${b * 2} = ${b * 7}.` }; return t[a] || ""; };
GEN.mul = l => {
  const a = pick(TABLES[l]), b = R(1, 10);
  if (l === 5) { return { kind: "num", ans: b, prompt: `<div class="big">${a} · ? = ${a * b}</div>`, explain: `Gå gjennom ${a}-gangen til du kommer til ${a * b}: ${a} · ${b} = ${a * b}. Svaret er <b>${b}</b>.` }; }
  const [x, y] = Math.random() < .5 ? [a, b] : [b, a];
  return { kind: "num", ans: a * b, prompt: `<div class="big">${x} · ${y}</div>`, explain: `${x} · ${y} = <b>${a * b}</b>. ${tableTip(a, b)}` };
};
GEN.div = l => {
  const d = pick(TABLES[l]), q = R(1, 10), a = d * q;
  if (l === 5) return { kind: "num", ans: a, prompt: `<div class="big">? : ${d} = ${q}</div>`, explain: `Divisjon og gange henger sammen: ${q} · ${d} = <b>${a}</b>.` };
  return { kind: "num", ans: q, prompt: `<div class="big">${a} : ${d}</div>`, explain: `Tenk gangetabell: hva ganger ${d} blir ${a}? ${q} · ${d} = ${a}, så svaret er <b>${q}</b>.` };
};

// ---------- tekstoppgaver ----------
const WP = {
  1: [
    () => { const n = pick(GIRLS), a = R(24, 68), b = R(12, 39); return { p: `${n} har ${a} klistremerker. Hun får ${b} til av bestemoren sin. Hvor mange klistremerker har ${n} nå?`, a: a + b, u: "stk", ex: `Hun får flere, så vi legger sammen: ${a} + ${b} = ${a + b}.` }; },
    () => { const a = R(22, 30), b = R(9, a - 8); return { p: `Det går ${a} elever i klassen. ${b} av dem er jenter. Hvor mange gutter er det?`, a: a - b, u: "gutter", ex: `Gutter er resten: ${a} − ${b} = ${a - b}.` }; },
    () => { const p = pick([25, 29, 35, 39, 45, 48]), n = R(3, 6); return { p: `En pose boller koster ${p} kr. Hva koster ${n} poser?`, a: p * n, u: "kr", ex: `Like mye for hver pose, så vi ganger: ${p} · ${n} = ${p * n} kr.` }; },
    () => { const n = R(4, 9), k = R(6, 12); return { p: `${n * k} epler skal pakkes i poser med ${n} epler i hver. Hvor mange poser trengs?`, a: k, u: "poser", ex: `Vi deler opp i grupper på ${n}: ${n * k} : ${n} = ${k}.` }; },
    () => { const n = pick(GIRLS), a = pick([100, 200, 250, 300]), b = R(45, a - 15); return { p: `${n} har ${a} kr. Hun kjøper en bok som koster ${b} kr. Hvor mye har hun igjen?`, a: a - b, u: "kr", ex: `Igjen betyr minus: ${a} − ${b} = ${a - b} kr.` }; },
    () => { const r = R(5, 12), m = R(6, 12); return { p: `I gymsalen står det ${r} rader med ${m} stoler i hver rad. Hvor mange stoler er det?`, a: r * m, u: "stoler", ex: `${r} rader med like mange i hver: ${r} · ${m} = ${r * m}.` }; },
    () => { const [n] = two(), b = R(120, 260), r = R(30, 140); return { p: `En bok har ${b + r} sider. ${n} har lest ${b} sider. Hvor mange sider er det igjen?`, a: r, u: "sider", ex: `${b + r} − ${b} = ${r} sider igjen.` }; },
    () => { const n = R(3, 6), k = pick([15, 20, 25, 30, 35, 40, 45]); return { p: `${n} venner finner ${n * k} kr og deler dem likt. Hvor mye får hver?`, a: k, u: "kr", ex: `Dele likt betyr divisjon: ${n * k} : ${n} = ${k} kr.` }; },
    () => { const a = R(11, 25), b = R(9, 22); return { p: `Et håndballag scoret ${a} mål i første omgang og ${b} i andre omgang. Hvor mange mål scoret laget til sammen?`, a: a + b, u: "mål", ex: `Til sammen: ${a} + ${b} = ${a + b}.` }; }
  ],
  2: [
    () => { const b = pick([85, 95, 105, 110]), p = pick([35, 40, 45, 55]), n = R(3, 7); return { p: `En kinobillett koster ${b} kr, og en popcorn koster ${p} kr. Hvor mye betaler ${n} elever til sammen hvis alle kjøper billett og popcorn?`, a: (b + p) * n, u: "kr", ex: `Først prisen for én elev: ${b} + ${p} = ${b + p}. Så for ${n}: ${b + p} · ${n} = ${(b + p) * n} kr.` }; },
    () => { const n = pick(GIRLS), w = pick([40, 50, 60, 75]), k = R(5, 12), s = pick([60, 100, 150, 200]); return { p: `${n} vil kjøpe noe som koster ${s + w * k} kr. Hun har spart ${s} kr, og hun sparer ${w} kr hver uke. Hvor mange uker må hun spare?`, a: k, u: "uker", ex: `Hun mangler ${s + w * k} − ${s} = ${w * k} kr. ${w * k} : ${w} = ${k} uker.` }; },
    () => { const n = R(10, 16), k = pick([200, 250, 300, 350, 400]), sp = pick([1000, 1500, 2000]); return { p: `Et håndballag skal på cup. Cupen koster ${nf(n * k + sp)} kr for hele laget. En sponsor betaler ${nf(sp)} kr. Resten deles likt på ${n} spillere. Hvor mye betaler hver spiller?`, a: k, u: "kr", ex: `Resten: ${nf(n * k + sp)} − ${nf(sp)} = ${nf(n * k)}. Delt på ${n}: ${nf(n * k)} : ${n} = ${k} kr.` }; },
    () => { const x = R(2, 4), p = pick([24, 28, 32, 35]), y = R(2, 3), q = pick([19, 22, 23, 26]), t = x * p + y * q, pay = t < 200 ? 200 : 500; return { p: `Pappa kjøper ${x} kg epler til ${p} kr per kg og ${y} liter melk til ${q} kr per liter. Han betaler med ${pay} kr. Hvor mye får han igjen?`, a: pay - t, u: "kr", ex: `Epler: ${x} · ${p} = ${x * p}. Melk: ${y} · ${q} = ${y * q}. Til sammen ${t} kr. ${pay} − ${t} = ${pay - t} kr igjen.` }; },
    () => { const h = pick([12, 18, 24, 30, 36]), e = R(4, 6); return { p: `En gård har ${h} høner. Hver høne legger ${e} egg i uka. Eggene pakkes i esker med 6 egg. Hvor mange fulle esker blir det på en uke?`, a: h * e / 6, u: "esker", ex: `Egg: ${h} · ${e} = ${h * e}. Esker: ${h * e} : 6 = ${h * e / 6}.` }; },
    () => { const n = pick(GIRLS), s = R(12, 25), d = R(4, 9), r = R(20, 90); return { p: `En bok har ${s * d + r} sider. ${n} leser ${s} sider hver dag i ${d} dager. Hvor mange sider har hun igjen?`, a: r, u: "sider", ex: `Lest: ${s} · ${d} = ${s * d}. Igjen: ${s * d + r} − ${s * d} = ${r} sider.` }; },
    () => { const a = R(25, 45), b = R(6, 15), c = R(4, 18); return { p: `Det sitter ${a} personer på bussen. På neste stopp går ${b} av og ${c} går på. Hvor mange er det på bussen nå?`, a: a - b + c, u: "personer", ex: `${a} − ${b} = ${a - b}. ${a - b} + ${c} = ${a - b + c}.` }; },
    () => { const n = R(2, 4), p = pick([199, 249, 299]), q = pick([449, 599, 699]); return { p: `Mamma kjøper ${n} gensere til ${p} kr per stykk og en jakke til ${q} kr. Hva betaler hun til sammen?`, a: n * p + q, u: "kr", ex: `Gensere: ${n} · ${p} = ${n * p}. Med jakka: ${n * p} + ${q} = ${n * p + q} kr.` }; }
  ],
  3: [
    () => { const a = R(15, 30) * 100 + pick([0, 40, 60]), d = R(4, 12) * 100, b = a + d; return { p: `På loppemarkedet tjente 5. trinn ${nf(a)} kr. 6. trinn tjente ${nf(d)} kr mer enn 5. trinn. 7. trinn tjente halvparten av det 6. trinn tjente. Hvor mye tjente de tre trinnene til sammen?`, a: a + b + b / 2, u: "kr", ex: `6. trinn: ${nf(a)} + ${nf(d)} = ${nf(b)}. 7. trinn: ${nf(b)} : 2 = ${nf(b / 2)}. Til sammen: ${nf(a)} + ${nf(b)} + ${nf(b / 2)} = ${nf(a + b + b / 2)} kr.` }; },
    () => { const [x, y] = two(), small = R(18, 45), d = R(4, 16), t = 2 * small + d; return { p: `${x} og ${y} har til sammen ${t} kort. ${x} har ${d} flere enn ${y}. Hvor mange kort har ${x}?`, a: small + d, u: "kort", ex: `Ta bort forskjellen: ${t} − ${d} = ${2 * small}. Del på to: ${small}. Det er ${y} sine. ${x} har ${small} + ${d} = ${small + d}.` }; },
    () => { const x = R(4, 25), k = R(2, 6), c = R(5, 30); return { p: `Jeg tenker på et tall. Når jeg ganger det med ${k} og legger til ${c}, får jeg ${x * k + c}. Hvilket tall tenker jeg på?`, a: x, u: "", ex: `Regn baklengs: ${x * k + c} − ${c} = ${x * k}. ${x * k} : ${k} = ${x}.` }; },
    () => { const l = R(8, 20), b = R(5, 12), g = pick([1, 2, 3]), p = pick([50, 75, 85, 100]), m = 2 * (l + b) - g; return { p: `En hage er ${l} m lang og ${b} m bred. Det skal settes opp gjerde rundt hele hagen, men med en åpning på ${g} m til en port. Gjerdet koster ${p} kr per meter. Hva koster gjerdet?`, a: m * p, u: "kr", ex: `Omkrets: ${l} + ${b} + ${l} + ${b} = ${2 * (l + b)} m. Minus porten: ${m} m. Pris: ${m} · ${p} = ${nf(m * p)} kr.` }; },
    () => { const v = pick([110, 120, 130]), c = pick([55, 60, 65, 70]), f = pick([340, 360, 380, 399]), tot = 2 * v + 3 * c; if (tot <= f) return WP[3][4](); return { p: `I svømmehallen koster det ${v} kr for en voksen og ${c} kr for et barn. Et familiekort for 2 voksne og 3 barn koster ${f} kr. Hvor mye sparer familien på å kjøpe familiekort?`, a: tot - f, u: "kr", ex: `Vanlig pris: 2 · ${v} + 3 · ${c} = ${2 * v} + ${3 * c} = ${tot}. Spart: ${tot} − ${f} = ${tot - f} kr.` }; },
    () => { const n = R(4, 7); return { p: `I en håndballcup er det ${n} lag i en gruppe. Alle lagene spiller én kamp mot hvert av de andre lagene. Hvor mange kamper blir det?`, a: n * (n - 1) / 2, u: "kamper", ex: `Hvert lag møter ${n - 1} andre: ${n} · ${n - 1} = ${n * (n - 1)}. Men da er hver kamp telt to ganger: ${n * (n - 1)} : 2 = ${n * (n - 1) / 2}.` }; },
    () => { const people = pick([12, 18, 24]), bp = pick([179, 189, 199]), sp = pick([109, 119, 125]), big = people / 3 * bp, small = people / 2 * sp; if (big === small) return WP[3][6](); return { p: `${people} personer skal spise pizza. En stor pizza koster ${bp} kr og holder til 3 personer. En liten koster ${sp} kr og holder til 2 personer. Hvor mange kroner sparer de på å velge det billigste: bare store eller bare små?`, a: Math.abs(big - small), u: "kr", ex: `Store: ${people} : 3 = ${people / 3} pizzaer, ${people / 3} · ${bp} = ${big} kr. Små: ${people} : 2 = ${people / 2} pizzaer, ${people / 2} · ${sp} = ${small} kr. Forskjell: ${Math.abs(big - small)} kr (${big < small ? "store" : "små"} er billigst).` }; },
    () => { const m = R(14, 22); const s = [m + R(-6, 6), m + R(-6, 6), m + R(-6, 6)]; const last = 4 * m - s[0] - s[1] - s[2]; if (last < 3) return WP[3][7](); s.push(last); return { p: `Et lag scoret ${s.join(", ")} mål i fire kamper. Hvor mange mål scoret laget i gjennomsnitt per kamp?`, a: m, u: "mål", ex: `Sum: ${s.join(" + ")} = ${4 * m}. Gjennomsnitt: ${4 * m} : 4 = ${m}.` }; }
  ]
};
GEN.word = l => {
  const lev = l <= 1 ? 1 : l <= 3 ? 2 : 3; const pool = (l === 3 || l === 5) && Math.random() < 0.35 ? WP[Math.max(1, lev - 1)] : WP[lev];
  const w = pick(pool)();
  return { kind: "num", ans: w.a, unit: w.u, prompt: `<p class="story">${w.p}</p>`, explain: w.ex };
};

// ---------- brøk ----------
function fracBar(n, k) { const W = 280, h = 44, w = W / n; let r = ""; for (let i = 0; i < n; i++) r += `<rect x="${i * w + 1}" y="1" width="${w - 2}" height="${h - 2}" rx="4" class="${i < k ? "fill" : "empty"}"/>`; return `<svg class="fig" viewBox="0 0 ${W} ${h}" width="${W}" height="${h}" role="img" aria-label="${k} av ${n} deler er farget">${r}</svg>`; }
GEN.frac = l => {
  const type = Math.random() < 0.55 ? l : R(1, l);
  if (type === 1) {
    const n = R(3, 10), k = R(1, n - 1); const right = `${k}/${n}`;
    const cands = [`${n - k}/${n}`, `${k}/${n + 1}`, `${n}/${k}`, `${k + 1}/${n}`, `${k}/${n - 1}`].filter(x => x !== right && !x.endsWith("/0") && !x.endsWith("/1"));
    const c = [right, ...[...new Set(cands)].slice(0, 3)];
    const m = mc(c, right); m.choices = m.choices.map(x => x); m.fmt = "frac";
    return { ...m, prompt: `<p>Hvor stor del av figuren er farget?</p>${fracBar(n, k)}`, explain: `Figuren har ${n} like deler, og ${k} er farget. Det er ${fr(k, n)}.` };
  }
  if (type === 2) { const n = pick([2, 3, 4, 5, 6, 8, 10]), k = R(1, n - 1), A = n * R(2, 12); return { kind: "num", ans: A / n * k, prompt: `<div class="big">${fr(k, n)} av ${A}</div>`, explain: `Finn først ${fr(1, n)}: ${A} : ${n} = ${A / n}. Så ${k} slike: ${A / n} · ${k} = <b>${A / n * k}</b>.` }; }
  if (type === 3) {
    let set; do { const dens = shuffle([2, 3, 4, 5, 6, 8, 10, 12]).slice(0, 3); set = dens.map(d => [R(1, d - 1), d]); } while (new Set(set.map(([a, b]) => a / b)).size < 3);
    const best = set.reduce((x, y) => (x[0] / x[1] >= y[0] / y[1] ? x : y)); const lab = f => `${f[0]}/${f[1]}`;
    const m = mc(set.map(lab), lab(best)); m.fmt = "frac";
    return { ...m, prompt: `<p>Hvilken brøk er størst?</p>`, explain: `Tenk på brøkene som deler av en hel: ${set.map(f => `${fr(f[0], f[1])} ≈ ${nf(Math.round(f[0] / f[1] * 100) / 100)}`).join(", ")}. Størst er ${fr(best[0], best[1])}. Tips: Jo større nevner, jo mindre er hver del.` };
  }
  if (type === 4) { const b = R(2, 6), a = R(1, b - 1), m = R(2, 5); return { kind: "num", ans: a * m, prompt: `<div class="big">${fr(a, b)} = ${fr("?", b * m)}</div>`, explain: `Nevneren ble ganget med ${m} (${b} · ${m} = ${b * m}). Da må telleren også ganges med ${m}: ${a} · ${m} = <b>${a * m}</b>.` }; }
  // type 5: addisjon med lik nevner
  const n = pick([5, 6, 7, 8, 9, 10, 12]), a = R(1, n - 2), b = R(1, n - a - 1 + 0), s = a + b; const g = gcd(s, n); const right = `${s}/${n}`;
  const m = mc([right, `${s}/${2 * n}`, `${a * b}/${n}`, `${s + 1}/${n}`].filter((v, i, arr) => arr.indexOf(v) === i).concat([`${s}/${n + 1}`]).slice(0, 4), right); m.fmt = "frac";
  return { ...m, prompt: `<div class="big">${fr(a, n)} + ${fr(b, n)}</div>`, explain: `Når nevnerne er like, legger du sammen tellerne og beholder nevneren: ${a} + ${b} = ${s}. Svaret er ${fr(s, n)}${g > 1 ? `, som også kan forkortes til ${fr(s / g, n / g)}` : ""}.` };
};

// ---------- desimaltall (regn i hundredeler for å unngå avrundingsfeil) ----------
GEN.dec = l => {
  const type = Math.random() < 0.55 ? l : R(1, l);
  if (type === 1) {
    const a = R(3, 8); let set = Math.random() < .5 ? [a * 10, a * 10 + R(1, 9), (a - 1) * 10 + R(1, 9), R(1, 9)] : [a * 10, (a - 1) * 10 + R(1, 9), (a - 2) * 10 + R(1, 9), R(1, 9)];
    const max = Math.max(...set); const lab = x => nf(x / 100);
    const m = mc(set.map(lab), lab(max));
    return { ...m, prompt: `<p>Hvilket tall er størst?</p>`, explain: `Sammenlign tidelene først, så hundredelene. Det hjelper å skrive alle med like mange desimaler: ${set.map(x => "0," + String(x).padStart(2, "0")).join(", ")}. Størst er <b>${lab(max)}</b>.` };
  }
  if (type === 2) { const a = R(11, 99), b = R(11, 99); return { kind: "num", ans: (a + b) / 10, prompt: `<div class="big">${nf(a / 10)} + ${nf(b / 10)}</div>`, explain: `Komma under komma. Tidelene: ${a % 10} + ${b % 10} = ${a % 10 + b % 10}. Svaret blir <b>${nf((a + b) / 10)}</b>.` }; }
  if (type === 3) { const a = R(300, 999), b = R(110, a - 50); const bb = Math.random() < .5 ? Math.round(b / 10) * 10 : b; return { kind: "num", ans: (a - bb) / 100, prompt: `<div class="big">${nf(a / 100)} − ${nf(bb / 100)}</div>`, explain: `Skriv begge med to desimaler (${(a / 100).toFixed(2).replace(".", ",")} − ${(bb / 100).toFixed(2).replace(".", ",")}) og still opp med komma under komma. Svaret er <b>${nf((a - bb) / 100)}</b>.` }; }
  if (type === 4) { const x = R(12, 999) / 10, f = pick([10, 100, 1000]); const div = Math.random() < .35; const ans = div ? Math.round(x / 10 * 1000) / 1000 : Math.round(x * f * 1000) / 1000; return { kind: "num", ans, prompt: `<div class="big">${nf(x)} ${div ? ": 10" : "· " + f}</div>`, explain: div ? `Når du deler med 10, flytter kommaet seg én plass til venstre: <b>${nf(ans)}</b>.` : `Når du ganger med ${f}, flytter kommaet seg ${String(f).length - 1} plass${f > 10 ? "er" : ""} til høyre: <b>${nf(ans)}</b>.` }; }
  const pairs = [["1/2", 0.5], ["1/4", 0.25], ["3/4", 0.75], ["1/5", 0.2], ["2/5", 0.4], ["3/10", 0.3], ["7/10", 0.7], ["1/10", 0.1], ["7/100", 0.07], ["9/100", 0.09], ["4/5", 0.8], ["1/8", 0.125]];
  const [f, v] = pick(pairs); const cands = [v, Math.round(v * 10 * 1000) / 1000 > 1 ? v + 0.05 : Math.round(v * 10 * 1000) / 1000, Math.round(v / 10 * 1000) / 1000, Math.round((v + 0.1) * 1000) / 1000, +f.split("/")[0] / 10 === v ? v + 0.2 : +f.split("/")[0] / 10];
  const u = [...new Set(cands.map(nf))].filter(x => x !== nf(v)).slice(0, 3);
  const m = mc([nf(v), ...u], nf(v)); const [t, nn] = f.split("/");
  return { ...m, prompt: `<p>Hvilket desimaltall er det samme som</p><div class="big">${fr(t, nn)}</div>`, explain: `${fr(t, nn)} betyr ${t} : ${nn} = <b>${nf(v)}</b>.${nn === "4" || nn === "5" ? ` Tips: gjør nevneren til 10 eller 100 først.` : ""}` };
};

// ---------- måling og enheter ----------
const UNITS = [["m", "cm", 100], ["km", "m", 1000], ["kg", "g", 1000], ["l", "dl", 10], ["l", "ml", 1000], ["m", "mm", 1000], ["cm", "mm", 10], ["t", "min", 60]];
GEN.meas = l => {
  const [big, small, f] = pick(l <= 2 ? UNITS.slice(0, 4) : UNITS.slice(0, 7));
  const fact = `1 ${big} = ${nf(f)} ${small}`;
  if (l === 1) { const x = R(2, 9); return { kind: "num", ans: x * f, unit: small, prompt: `<div class="big">${x} ${big} = ? ${small}</div>`, explain: `${fact}, så ${x} ${big} = ${x} · ${nf(f)} = <b>${nf(x * f)} ${small}</b>.` }; }
  if (l === 2) { const x = R(2, 9); return { kind: "num", ans: x, unit: big, prompt: `<div class="big">${nf(x * f)} ${small} = ? ${big}</div>`, explain: `${fact}. ${nf(x * f)} : ${nf(f)} = <b>${x} ${big}</b>.` }; }
  if (l === 3) { const x = R(1, 9) + pick([0.5, 0.2, 0.25, 0.75]) ; const xx = f === 10 && x % 0.5 ? Math.round(x * 2) / 2 : x; return { kind: "num", ans: Math.round(xx * f * 100) / 100, unit: small, prompt: `<div class="big">${nf(xx)} ${big} = ? ${small}</div>`, explain: `${fact}. ${nf(xx)} · ${nf(f)} = <b>${nf(Math.round(xx * f * 100) / 100)} ${small}</b>. Kommaet flytter seg ${String(f).length - 1} plass${f > 10 ? "er" : ""} til høyre.` }; }
  if (l === 4) { const v = f === 10 ? R(11, 49) : f === 100 ? R(105, 950) : R(150, 4750); const ans = Math.round(v / f * 1000) / 1000; return { kind: "num", ans, unit: big, prompt: `<div class="big">${nf(v)} ${small} = ? ${big}</div>`, explain: `${fact}. ${nf(v)} : ${nf(f)} = <b>${nf(ans)} ${big}</b>.` }; }
  const a = R(1, 6), b = R(1, f - 1 > 99 ? 99 : f - 1); return { kind: "num", ans: a * f + b, unit: small, prompt: `<div class="big">${a} ${big} og ${b} ${small} = ? ${small}</div>`, explain: `${a} ${big} = ${nf(a * f)} ${small}. ${nf(a * f)} + ${b} = <b>${nf(a * f + b)} ${small}</b>.` };
};

// ---------- omkrets og areal ----------
function rectFig(w, h, lw, lh, u) { const sc = Math.min(220 / w, 120 / h), W = w * sc, H = h * sc; return `<svg class="fig" viewBox="0 0 ${W + 80} ${H + 50}" width="${W + 80}" height="${H + 50}"><rect x="40" y="10" width="${W}" height="${H}" class="shape"/><text x="${40 + W / 2}" y="${H + 36}" text-anchor="middle">${lw} ${u}</text><text x="${W + 48}" y="${10 + H / 2 + 5}">${lh} ${u}</text></svg>`; }
function triFig(g, h, u) { const sc = Math.min(220 / g, 120 / h), W = g * sc, H = h * sc, top = 40 + W * 0.35; return `<svg class="fig" viewBox="0 0 ${W + 80} ${H + 50}" width="${W + 80}" height="${H + 50}"><polygon points="40,${H + 10} ${W + 40},${H + 10} ${top},10" class="shape"/><line x1="${top}" y1="10" x2="${top}" y2="${H + 10}" class="dash"/><text x="${40 + W / 2}" y="${H + 36}" text-anchor="middle">g = ${g} ${u}</text><text x="${top + 6}" y="${10 + H / 2 + 5}">h = ${h} ${u}</text></svg>`; }
function lFig(a, b, c, d, u) { // stor bredde a, høyde b; utsnitt bredde c, høyde d fra øverste høyre hjørne
  const sc = Math.min(220 / a, 130 / b), A = a * sc, B = b * sc, C = c * sc, D = d * sc, x = 40, y = 10;
  return `<svg class="fig" viewBox="0 0 ${A + 90} ${B + 50}" width="${A + 90}" height="${B + 50}"><polygon class="shape" points="${x},${y} ${x + A - C},${y} ${x + A - C},${y + D} ${x + A},${y + D} ${x + A},${y + B} ${x},${y + B}"/><text x="${x + A / 2}" y="${y + B + 26}" text-anchor="middle">${a} ${u}</text><text x="${x - 6}" y="${y + B / 2}" text-anchor="end">${b}</text><text x="${x + (A - C) / 2}" y="${y - 2 + 14}" text-anchor="middle" class="in">${a - c}</text><text x="${x + A + 6}" y="${y + D + (B - D) / 2 + 5}">${b - d}</text></svg>`;
}
GEN.geo = l => {
  const u = pick(["cm", "m"]);
  const type = Math.random() < 0.55 ? l : R(1, l);
  if (type === 1) { const w = R(4, 15), h = R(2, w - 1); return { kind: "num", ans: 2 * (w + h), unit: u, prompt: `<p>Hva er omkretsen av rektangelet?</p>${rectFig(w, h, w, h, u)}`, explain: `Omkrets er lengden rundt hele figuren: ${w} + ${h} + ${w} + ${h} = <b>${2 * (w + h)} ${u}</b>.` }; }
  if (type === 2) { const w = R(3, 12), h = R(2, 9); return { kind: "num", ans: w * h, unit: u + "²", prompt: `<p>Hva er arealet av rektangelet?</p>${rectFig(w, h, w, h, u)}`, explain: `Areal = lengde · bredde = ${w} · ${h} = <b>${w * h} ${u}²</b>. Tenk: ${h} rader med ${w} ruter.` }; }
  if (type === 3) { const s = R(3, 15); return Math.random() < .5 ? { kind: "num", ans: s, unit: u, prompt: `<p>Et kvadrat har omkrets ${4 * s} ${u}. Hvor lang er hver side?</p>`, explain: `Et kvadrat har fire like sider: ${4 * s} : 4 = <b>${s} ${u}</b>.` } : { kind: "num", ans: s * s, unit: u + "²", prompt: `<p>Et kvadrat har sider på ${s} ${u}. Hva er arealet?</p>`, explain: `${s} · ${s} = <b>${s * s} ${u}²</b>.` }; }
  if (type === 4) { let g = R(4, 14), h = R(3, 10); if ((g * h) % 2) g++; return { kind: "num", ans: g * h / 2, unit: u + "²", prompt: `<p>Hva er arealet av trekanten?</p>${triFig(g, h, u)}`, explain: `Areal av trekant = grunnlinje · høyde : 2 = ${g} · ${h} : 2 = ${g * h} : 2 = <b>${g * h / 2} ${u}²</b>.` }; }
  const a = R(8, 14), b = R(6, 10), c = R(2, a - 4), d = R(2, b - 3);
  return { kind: "num", ans: a * b - c * d, unit: u + "²", prompt: `<p>Hva er arealet av figuren? (alle mål i ${u})</p>${lFig(a, b, c, d, u)}`, explain: `Tenk deg et helt rektangel: ${a} · ${b} = ${a * b}. Biten som mangler er ${a} − ${a - c} = ${c} bred og ${b} − ${b - d} = ${d} høy, altså ${c} · ${d} = ${c * d}. Areal: ${a * b} − ${c * d} = <b>${a * b - c * d} ${u}²</b>.` };
};

// ---------- tid ----------
const hm = m => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
GEN.time = l => {
  const type = Math.random() < 0.55 ? l : R(1, l);
  if (type === 1) { const q = pick([["timer", 60], ["kvarter", 15], ["halvtimer", 30]]), n = R(2, 6); return { kind: "num", ans: n * q[1], unit: "min", prompt: `<div class="big">${n} ${q[0]} = ? minutter</div>`, explain: `1 ${q[0] === "timer" ? "time" : q[0] === "kvarter" ? "kvarter" : "halvtime"} = ${q[1]} minutter. ${n} · ${q[1]} = <b>${n * q[1]} min</b>.` }; }
  if (type === 2) { const h = R(7, 18), a = R(0, 8) * 5, d = R(3, (60 - a) / 5 - 1) * 5; return { kind: "num", ans: d, unit: "min", prompt: `<p>Bussen går ${hm(h * 60 + a)} og kommer fram ${hm(h * 60 + a + d)}. Hvor mange minutter tar turen?</p>`, explain: `Fra ${hm(h * 60 + a)} til ${hm(h * 60 + a + d)}: ${a + d} − ${a} = <b>${d} min</b>.` }; }
  if (type === 3) { const s = R(8, 16) * 60 + R(6, 11) * 5, d = R(5, 20) * 5 + 30; const e = s + d; const toHour = 60 - s % 60; return { kind: "num", ans: d, unit: "min", prompt: `<p>Treningen starter ${hm(s)} og slutter ${hm(e)}. Hvor mange minutter varer den?</p>`, explain: `Tell til hel time: ${hm(s)} → ${hm(s + toHour)} er ${toHour} min. Videre til ${hm(e)} er ${d - toHour} min. Til sammen: <b>${d} min</b>.` }; }
  if (type === 4) { const s = R(8, 19) * 60 + R(0, 11) * 5, d = R(5, 18) * 5; const right = hm(s + d); const c = mc([right, hm(s + d + 60), hm(s + d - 10), hm(s + d + 40 > s + d + 60 ? s + d + 30 : s + d + 40)].filter((v, i, a) => a.indexOf(v) === i), right); return { ...c, prompt: `<p>Filmen starter ${hm(s)} og varer i ${d} minutter. Når er den ferdig?</p>`, explain: `${hm(s)} + ${d} min = <b>${right}</b>. Husk at 60 minutter blir en ny time.` }; }
  const t = R(1, 4), m = R(1, 11) * 5, tot = t * 60 + m; const lab = (a, b) => `${a} t ${b} min`; const right = lab(t, m);
  const c = mc([right, lab(t + 1, m), lab(Math.floor(tot / 100), tot % 100), lab(t, m + 15 > 59 ? m - 15 : m + 15)].filter((v, i, a) => a.indexOf(v) === i && !/^0 t/.test(v)).concat([lab(t + 2, m)]).slice(0, 4), right);
  return { ...c, prompt: `<div class="big">${tot} minutter = ?</div>`, explain: `Hvor mange hele timer er det i ${tot}? ${t} · 60 = ${t * 60}. Resten: ${tot} − ${t * 60} = ${m}. Svaret er <b>${right}</b>.` };
};

const MATH_SKILLS = {
  add: "Addisjon", sub: "Subtraksjon", mul: "Multiplikasjon", div: "Divisjon",
  word: "Tekstoppgaver", frac: "Brøk", dec: "Desimaltall", meas: "Måling og enheter", geo: "Omkrets og areal", time: "Tid"
};
