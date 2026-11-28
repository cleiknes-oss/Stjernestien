// ===== MATTE: NYE FERDIGHETER ETTER MAT01-06 (6. og 7. trinn) =====
// 6. trinn: fig (6.4), sym (6.5), trans (6.6), circle (6.7), vol (6.8), distr (6.9), prog (6.11), dec-tallinje (6.1), pct grunnleggende (6.3)
// 7. trinn: pct (7.1–7.2), neg (7.3), order (7.4), eq (7.5–7.6), ineq (7.7), stat (7.8), chart (7.9), eco (7.10), prog med data (7.11)
const code = lines => `<pre class="code">${lines.join("\n")}</pre>`;
const grid100 = k => { let r = ""; for (let i = 0; i < 100; i++) { const x = (i % 10) * 18, y = Math.floor(i / 10) * 18; r += `<rect x="${x + 1}" y="${y + 1}" width="16" height="16" rx="2" class="${i < k ? "fill" : "empty"}"/>`; } return `<svg class="fig" viewBox="0 0 182 182" width="182" height="182" role="img" aria-label="${k} av 100 ruter er farget">${r}</svg>`; };

// ---------- prosent ----------
GEN.pct = l => {
  const type = Math.random() < 0.6 ? l : R(1, l);
  if (type === 1) { const k = pick([10, 20, 25, 30, 40, 50, 60, 75, 80, 90, 5, 15, 35, 45, 65]); return { kind: "num", ans: k, unit: "%", prompt: `<p>Hvor mange prosent av rutene er farget?</p>${grid100(k)}`, explain: `Det er 100 ruter, og ${k} er farget. ${k} av 100 er <b>${k} %</b>. Prosent betyr «av hundre».` }; }
  if (type === 2) { const [f, p] = pick([["1/2", 50], ["1/4", 25], ["3/4", 75], ["1/10", 10], ["1/5", 20], ["2/5", 40], ["3/10", 30], ["7/10", 70], ["4/5", 80], ["9/10", 90]]); const [a, b] = f.split("/"); return Math.random() < .5 ? { kind: "num", ans: p, unit: "%", prompt: `<div class="big">${fr(a, b)} = ? %</div>`, explain: `Gjør nevneren til 100: ${fr(a, b)} = ${fr(p, 100)} = <b>${p} %</b>.` } : { ...mc([nf(p / 100), nf(p / 10), nf(p / 1000), nf(Math.min(0.99, p / 100 + 0.05))].filter((v, i, x) => x.indexOf(v) === i), nf(p / 100)), prompt: `<p>Hvilket desimaltall er det samme som</p><div class="big">${p} %</div>`, explain: `${p} % = ${p} hundredeler = <b>${nf(p / 100)}</b>.` }; }
  if (type === 3) { const p = pick([10, 50, 25, 20]), base = p === 10 ? R(2, 9) * 10 : p === 50 ? R(2, 9) * 2 * (Math.random() < .5 ? 1 : 5) : p === 25 ? R(2, 9) * 4 : R(2, 9) * 5; const a = base * p / 100; const tip = { 10: `10 % er en tiendedel: del på 10.`, 50: `50 % er halvparten: del på 2.`, 25: `25 % er en firedel: del på 4.`, 20: `20 % er en femdel: del på 5.` }[p]; return { kind: "num", ans: a, prompt: `<div class="big">${p} % av ${base}</div>`, explain: `${tip} ${base} → <b>${nf(a)}</b>.` }; }
  if (type === 4) { const price = pick([80, 120, 160, 200, 240, 300, 400, 500]), p = pick([10, 25, 50, 20]); const off = price * p / 100; const item = pick(["En jakke", "Et spill", "Et par sko", "En sekk", "En ball"]); return { kind: "num", ans: price - off, unit: "kr", prompt: `<p class="story">${item} koster ${price} kr. Den er satt ned med ${p} %. Hva er den nye prisen?</p>`, explain: `${p} % av ${price} = ${off} kr i avslag. Ny pris: ${price} − ${off} = <b>${price - off} kr</b>.` }; }
  const [part, whole, p] = pick([[3, 12, 25], [5, 20, 25], [6, 12, 50], [2, 10, 20], [4, 20, 20], [9, 30, 30], [12, 48, 25], [7, 28, 25], [15, 60, 25], [8, 40, 20], [18, 24, 75], [9, 12, 75]]);
  const ctx = pick([`${part} av ${whole} elever i klassen går til skolen`, `Laget vant ${part} av ${whole} kamper`, `${part} av ${whole} epler i kassa er røde`]);
  return { kind: "num", ans: p, unit: "%", prompt: `<p class="story">${ctx}. Hvor mange prosent er det?</p>`, explain: `Skriv som brøk: ${fr(part, whole)}. Forkort eller utvid til hundredeler: ${fr(part, whole)} = ${fr(p, 100)} = <b>${p} %</b>.` };
};

// ---------- negative tall ----------
GEN.neg = l => {
  const type = Math.random() < 0.6 ? l : R(1, l);
  if (type === 1) { const t = R(1, 6), d = R(t + 1, t + 8); return { kind: "num", minus: true, ans: t - d, unit: "°C", prompt: `<p class="story">Det er ${t} ${t === 1 ? "grad" : "grader"} ute. I løpet av kvelden synker temperaturen med ${d} grader. Hvor mange grader er det da?</p>`, explain: `Gå ${d} steg ned fra ${t} på tallinja: først ${t} ned til 0, så ${d - t} til. Svaret er <b>${t - d} °C</b>.` }; }
  if (type === 2) { const s = shuffle([R(-9, -6), R(-5, -2), 0, R(1, 4), R(5, 9)]).slice(0, 4); const mn = Math.min(...s); const m = mc(s.map(x => nf(x)), nf(mn)); return { ...m, prompt: `<p>Hvilket tall er minst?</p>`, explain: `På tallinja er tallene lengst til venstre minst. Et negativt tall med stort tallsiffer, som ${nf(mn)}, ligger langt til venstre. Minst er <b>${nf(mn)}</b>.` }; }
  if (type === 3) { const a = R(1, 9), b = R(a + 1, a + 9); return Math.random() < .5 ? { kind: "num", minus: true, ans: a - b, prompt: `<div class="big">${a} − ${b}</div>`, explain: `${a} − ${a} = 0, og du må ta bort ${b - a} til. Svaret er <b>${nf(a - b)}</b>.` } : { kind: "num", minus: true, ans: -a + b, prompt: `<div class="big">${nf(-a)} + ${b}</div>`, explain: `Start på ${nf(-a)} og gå ${b} steg til høyre: <b>${nf(b - a)}</b>.` }; }
  if (type === 4) { const a = R(2, 9), b = R(2, 9); return Math.random() < .5 ? { kind: "num", minus: true, ans: -a - b, prompt: `<div class="big">${nf(-a)} − ${b}</div>`, explain: `Start på ${nf(-a)} og gå ${b} steg til venstre: <b>${nf(-a - b)}</b>.` } : { kind: "num", ans: a + b, prompt: `<p class="story">Om natta var det ${nf(-a)} °C. På dagen var det ${b} °C. Hvor mange grader steg temperaturen?</p>`, unit: "°C", explain: `Fra ${nf(-a)} til 0 er ${a} grader, og fra 0 til ${b} er ${b} grader. Til sammen <b>${a + b} grader</b>.` }; }
  const a = -R(2, 10) * 2 + (Math.random() < .5 ? 0 : 0), b = R(1, 6) * 2; const mid = (a + b) / 2; const m = mc([nf(mid), nf(mid + 1), nf(mid - 2), nf(-mid)].filter((v, i, x) => x.indexOf(v) === i), nf(mid));
  return { ...m, prompt: `<p>Hvilket tall ligger midt mellom ${nf(a)} og ${b} på tallinja?</p>`, explain: `Avstanden fra ${nf(a)} til ${b} er ${b - a}. Halvparten er ${(b - a) / 2}. ${nf(a)} + ${(b - a) / 2} = <b>${nf(mid)}</b>.` };
};

// ---------- regnerekkefølge ----------
GEN.order = l => {
  const type = Math.random() < 0.6 ? l : R(1, l);
  if (type === 1) { const a = R(2, 9), b = R(2, 6), c = R(2, 6); return { kind: "num", ans: a + b * c, prompt: `<div class="big">${a} + ${b} · ${c}</div>`, explain: `Gange før pluss: ${b} · ${c} = ${b * c}. Så ${a} + ${b * c} = <b>${a + b * c}</b>.` }; }
  if (type === 2) { const d = R(2, 6), q = R(2, 8), a = R(d * q + 1, d * q + 30); return { kind: "num", ans: a - q, prompt: `<div class="big">${a} − ${d * q} : ${d}</div>`, explain: `Dele før minus: ${d * q} : ${d} = ${q}. Så ${a} − ${q} = <b>${a - q}</b>.` }; }
  if (type === 3) { const a = R(2, 9), b = R(2, 9), c = R(2, 5); return { kind: "num", ans: (a + b) * c, prompt: `<div class="big">(${a} + ${b}) · ${c}</div>`, explain: `Parentesen først: ${a} + ${b} = ${a + b}. Så ${a + b} · ${c} = <b>${(a + b) * c}</b>.` }; }
  if (type === 4) { const a = R(2, 5), b = R(2, 6), d = R(2, 5), q = R(2, 6), e = R(1, 5); return { kind: "num", ans: a * b + q - e, prompt: `<div class="big">${a} · ${b} + ${d * q} : ${d} − ${e}</div>`, explain: `Gange og dele først: ${a} · ${b} = ${a * b} og ${d * q} : ${d} = ${q}. Så fra venstre: ${a * b} + ${q} − ${e} = <b>${a * b + q - e}</b>.` }; }
  const n = R(2, 5), p = pick([12, 15, 18, 20]), x = pick([10, 20, 25, 30]);
  const right = `${n} · ${p} + ${x}`;
  const m = mc([right, `(${n} + ${p}) · ${x}`, `${n} + ${p} · ${x}`, `${n} · (${p} + ${x})`], right);
  return { ...m, prompt: `<p class="story">Du kjøper ${n} brus til ${p} kr per stykk og en pose chips til ${x} kr. Hvilket regneuttrykk viser hva du betaler?</p>`, explain: `Brusene koster ${n} · ${p}, og chipsen kommer i tillegg: <b>${right}</b> = ${n * p + x} kr.` };
};

// ---------- likninger ----------
GEN.eq = l => {
  // Prealgebra med vekt: k bokser + c kuler = r kuler. Hun fjerner like mye fra begge sider og deler i like grupper.
  let k, x, c;
  if (l === 1) { k = 1; x = R(1, 6); c = R(1, 5); }
  else if (l === 2) { k = 1; x = R(2, 8); c = R(3, 7); }
  else if (l === 3) { k = R(2, 3); x = R(1, 4); c = 0; }
  else { k = R(2, 3); x = R(1, l === 4 ? 3 : 4); c = R(1, l === 4 ? 4 : 5); }
  x = Math.min(x, Math.max(1, Math.floor((15 - c) / k)));
  const r = k * x + c, sym = l >= 4;
  const steps = []; if (c) steps.push(`Ta bort ${c} kule${c > 1 ? "r" : ""} fra hver side: ${k > 1 ? k + " bokser" : "boksen"} = ${r - c} kuler.`); if (k > 1) steps.push(`Del begge sider i ${k} like grupper: 1 boks = ${(r - c) / k} kuler.`);
  return { kind: "balance", ans: x, st: { k, c, r }, sym, prompt: `<p>Få én boks alene på venstre side. Det du gjør på den ene siden, må du gjøre på den andre.</p>`, explain: `${steps.join(" ")} Én boks veier <b>${x}</b>.${sym ? ` Som likning: ${k}x + ${c} = ${r}, så x = ${x}.` : ""}` };
};

// ---------- ulikheter ----------
GEN.ineq = l => {
  const type = Math.random() < 0.6 ? l : R(1, l);
  if (type === 1) { const a = R(-9, 20), b = pick([a, a + R(1, 8), a - R(1, 8)]); const s = a < b ? "<" : a > b ? ">" : "="; const m = mc(["<", ">", "="], s); return { ...m, prompt: `<p>Hvilket tegn passer?</p><div class="big">${nf(a)} ? ${nf(b)}</div>`, explain: `${nf(a)} ${s} ${nf(b)}. Tips: < peker mot det minste tallet.` }; }
  if (type === 2) { const a = R(2, 9), b = R(a + 3, a + 12); const lim = b - a; const right = R(Math.max(0, lim - 4), lim - 1); const wrong = shuffle([lim, lim + 1, lim + 3, lim + 5]).slice(0, 3); const m = mc([right, ...wrong].map(String), String(right)); return { ...m, prompt: `<p>Hvilket tall kan x være?</p><div class="big">x + ${a} &lt; ${b}</div>`, explain: `x + ${a} må bli mindre enn ${b}. Da må x være mindre enn ${b} − ${a} = ${lim}. Av tallene passer bare <b>${right}</b>.` }; }
  if (type === 3) { const a = R(2, 9), b = R(a + 4, a + 15); return { kind: "num", ans: b - a - 1, prompt: `<p>Hva er det største hele tallet x kan være?</p><div class="big">x + ${a} &lt; ${b}</div>`, explain: `x + ${a} = ${b} gir x = ${b - a}. Men det skal være <i>mindre enn</i>, så største hele tall er <b>${b - a - 1}</b>.` }; }
  if (type === 4) { const k = R(2, 6), q = R(3, 9); return { kind: "num", ans: q - 1, prompt: `<p>Hva er det største hele tallet x kan være?</p><div class="big">${k}x &lt; ${k * q}</div>`, explain: `${k}x = ${k * q} gir x = ${q}. Siden det skal være mindre enn, blir største hele tall <b>${q - 1}</b>.` }; }
  const k = R(2, 4), q = R(2, 6); const cnt = 10 - q; return { kind: "num", ans: cnt, prompt: `<p>Hvor mange hele tall fra 1 til 10 passer i ulikheten?</p><div class="big">${k}x &gt; ${k * q}</div>`, explain: `${k}x > ${k * q} betyr x > ${q}. Tallene ${q + 1} til 10 passer. Det er <b>${cnt}</b> tall.` };
};

// ---------- statistikk ----------
const listTxt = a => a.join(", ");
GEN.stat = l => {
  const type = Math.random() < 0.6 ? l : R(1, l);
  if (type === 1) { const n = R(3, 5), m = R(3, 12); const a = Array.from({ length: n - 1 }, () => m + R(-3, 3)); a.push(m * n - a.reduce((x, y) => x + y, 0)); if (a.some(x => x < 0)) return GEN.stat(l); return { kind: "num", ans: m, prompt: `<p class="story">Ida løp disse rundene i uka: ${listTxt(a)}. Hva er gjennomsnittet?</p>`, explain: `Legg sammen: ${a.join(" + ")} = ${m * n}. Del på antall tall (${n}): ${m * n} : ${n} = <b>${m}</b>.` }; }
  if (type === 2) { const t = R(2, 9); const a = shuffle([t, t, t, R(1, 9), R(1, 9), R(1, 9)].map((x, i) => i < 3 ? t : x === t ? x + 1 : x)); return { kind: "num", ans: t, prompt: `<p class="story">Antall mål i kampene: ${listTxt(a)}. Hva er typetallet?</p>`, explain: `Typetallet er tallet som kommer flest ganger. ${t} kommer ${a.filter(x => x === t).length} ganger, så typetallet er <b>${t}</b>.` }; }
  if (type === 3) { const a = Array.from({ length: pick([5, 7]) }, () => R(1, 20)); const s = a.slice().sort((x, y) => x - y); const md = s[(s.length - 1) / 2]; return { kind: "num", ans: md, prompt: `<p>Hva er medianen?</p><div class="big" style="font-size:26px;white-space:normal">${listTxt(a)}</div>`, explain: `Sorter: ${listTxt(s)}. Medianen er tallet i midten: <b>${md}</b>.` }; }
  if (type === 4) { let a; do { a = Array.from({ length: pick([4, 6]) }, () => R(1, 20)); } while ((a.slice().sort((x, y) => x - y)[a.length / 2 - 1] + a.slice().sort((x, y) => x - y)[a.length / 2]) % 1); const s = a.slice().sort((x, y) => x - y); const md = (s[s.length / 2 - 1] + s[s.length / 2]) / 2; return { kind: "num", ans: md, prompt: `<p>Hva er medianen?</p><div class="big" style="font-size:26px;white-space:normal">${listTxt(a)}</div>`, explain: `Sorter: ${listTxt(s)}. Det er to tall i midten, ${s[s.length / 2 - 1]} og ${s[s.length / 2]}. Medianen er gjennomsnittet av dem: <b>${nf(md)}</b>.` }; }
  if (Math.random() < .5) { const m = R(4, 9), x = [m - 1, m + 2, m - 2]; const last = 4 * m - x.reduce((p, q) => p + q, 0); return { kind: "num", ans: last, prompt: `<p class="story">Gjennomsnittet av fire tall er ${m}. Tre av tallene er ${listTxt(x)}. Hva er det fjerde tallet?</p>`, explain: `Summen av fire tall må være 4 · ${m} = ${4 * m}. ${x.join(" + ")} = ${x.reduce((p, q) => p + q, 0)}. Det fjerde tallet er ${4 * m} − ${x.reduce((p, q) => p + q, 0)} = <b>${last}</b>.` }; }
  const sc = pick([
    ["Fem venner får 50, 60, 60, 70 og 900 kr i ukepenger. Hvilket mål viser best hva som er vanlig?", "Medianen", "Ett tall (900) er mye større enn de andre. Det drar gjennomsnittet opp. Medianen påvirkes ikke av ett ekstremt tall."],
    ["En butikk vil vite hvilken skostørrelse den selger mest av. Hvilket mål passer?", "Typetallet", "Typetallet viser hva som forekommer oftest – her den mest solgte størrelsen."],
    ["En lærer vil finne hvor mange poeng klassen fikk i snitt på en prøve der alle fikk mellom 10 og 20. Hvilket mål passer?", "Gjennomsnittet", "Tallene ligger jevnt, uten ekstreme verdier. Da gir gjennomsnittet et godt bilde."]
  ]);
  const m = mc(["Gjennomsnittet", "Medianen", "Typetallet"], sc[1]); return { ...m, prompt: `<p class="story">${sc[0]}</p>`, explain: `<b>${sc[1]}</b>. ${sc[2]}` };
};

// ---------- diagrammer ----------
function barChart(labels, vals, unit) {
  const W = 300, H = 190, base = 160, top = 30, mv = Math.max(...vals), st = mv <= 10 ? 2 : mv <= 25 ? 5 : 10, max = Math.ceil(mv / st) * st, bw = 240 / labels.length;
  let s = "", g = "";
  for (let v = 0; v <= max; v += st) { const y = base - v / max * (base - top); g += `<line x1="40" x2="290" y1="${y}" y2="${y}" class="gl"/><text x="34" y="${y + 4}" text-anchor="end" class="ax">${v}</text>`; }
  labels.forEach((lb, i) => { const h = vals[i] / max * (base - top), x = 50 + i * bw; s += `<rect x="${x + 6}" y="${base - h}" width="${bw - 12}" height="${h}" rx="3" class="bar"/><text x="${x + bw / 2}" y="${base + 18}" text-anchor="middle" class="ax">${lb}</text>`; });
  return `<svg class="fig chart" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Søylediagram"><text x="4" y="14" class="ax">${unit}</text>${g}${s}</svg>`;
}
GEN.chart = l => {
  const sets = [["fotball", "håndball", "svømming", "ski", "dans"], ["mandag", "tirsdag", "onsdag", "torsdag", "fredag"], ["hund", "katt", "kanin", "fisk", "hest"]];
  const k = R(0, 2), full = sets[k], n = l <= 2 ? 4 : 5, labels = full.slice(0, n), short = labels.map(x => ({ fotball: "fotb.", "håndball": "håndb.", "svømming": "svøm.", mandag: "man", tirsdag: "tir", onsdag: "ons", torsdag: "tor", fredag: "fre" })[x] || x);
  const step = l <= 2 ? 1 : pick([1, 2, 5]);
  const vals = labels.map(() => R(1, 10) * step); if (new Set(vals).size < n) return GEN.chart(l);
  const unit = ["Antall elever", "Antall bøker lånt", "Antall stemmer"][k];
  const ctx = ["Diagrammet viser hvilken idrett elevene i 6. trinn liker best.", "Diagrammet viser hvor mange bøker som ble lånt på skolebiblioteket.", "Diagrammet viser hvilket kjæledyr klassen stemte på."][k];
  const abbr = labels.map((x, i) => short[i] !== x ? `${short[i]} = ${x}` : "").filter(Boolean);
  const fig = `<p class="small muted">${ctx}${abbr.length ? " Forkortelser: " + abbr.join(", ") + "." : ""}</p>${barChart(short, vals, unit)}`;
  const type = Math.random() < 0.6 ? l : R(1, l);
  const mx = Math.max(...vals), iMax = vals.indexOf(mx);
  if (type === 1) { const m = mc(labels, labels[iMax]); return { ...m, prompt: `<p>Hvilken søyle er høyest?</p>${fig}`, explain: `Den høyeste søylen er <b>${labels[iMax]}</b> med ${mx}.` }; }
  if (type === 2) { const i = R(0, n - 1); return { kind: "num", ans: vals[i], prompt: `<p>Hvor mange er det for ${labels[i]}?</p>${fig}`, explain: `Følg toppen av søylen for ${labels[i]} bort til aksen: <b>${vals[i]}</b>.` }; }
  if (type === 3) { const [i, j] = shuffle([...Array(n).keys()]).slice(0, 2); return { kind: "num", ans: Math.abs(vals[i] - vals[j]), prompt: `<p>Hvor mange flere er det for ${vals[i] > vals[j] ? labels[i] : labels[j]} enn for ${vals[i] > vals[j] ? labels[j] : labels[i]}?</p>${fig}`, explain: `${Math.max(vals[i], vals[j])} − ${Math.min(vals[i], vals[j])} = <b>${Math.abs(vals[i] - vals[j])}</b>.` }; }
  if (type === 4) { const t = vals.reduce((a, b) => a + b, 0); return { kind: "num", ans: t, prompt: `<p>Hvor mange er det til sammen?</p>${fig}`, explain: `Les av alle søylene og legg sammen: ${vals.join(" + ")} = <b>${t}</b>.` }; }
  const sc = pick([["Du vil vise hvordan temperaturen endrer seg time for time gjennom et døgn.", "Linjediagram", "Et linjediagram viser godt hvordan noe endrer seg over tid."], ["Du vil sammenligne hvor mange elever som liker ulike idretter.", "Søylediagram", "Et søylediagram er fint for å sammenligne antall i ulike kategorier."], ["Du vil vise hvor stor del av lommepengene som går til mat, klær og sparing.", "Sektordiagram", "Et sektordiagram (kakediagram) viser deler av en helhet."], ["Du vil vise hvordan høyden din har økt fra år til år.", "Linjediagram", "Endring over tid vises best i et linjediagram."]]);
  const m = mc(["Søylediagram", "Linjediagram", "Sektordiagram"], sc[1]); return { ...m, prompt: `<p class="story">${sc[0]} Hvilket diagram passer best?</p>`, explain: `<b>${sc[1]}</b>. ${sc[2]}` };
};

// ---------- overslag og økonomi ----------
GEN.eco = l => {
  const type = Math.random() < 0.6 ? l : R(1, l);
  if (type === 1) { const p = [R(11, 29), R(21, 49), R(31, 59)]; const s = p.reduce((a, b) => a + b, 0); const est = p.map(x => Math.round(x / 10) * 10).reduce((a, b) => a + b, 0); const opts = [est, est + 30, est - 30, est + 60].filter(x => x > 0); const m = mc(opts.map(x => x + " kr"), est + " kr"); return { ...m, prompt: `<p class="story">Du kjøper tre ting som koster ${p.join(" kr, ")} kr. Omtrent hvor mye koster det til sammen?</p>`, explain: `Rund av til nærmeste tier: ${p.map(x => Math.round(x / 10) * 10).join(" + ")} = <b>${est} kr</b>. (Nøyaktig: ${s} kr.)` }; }
  if (type === 2) { const have = pick([50, 100, 200]); const p = [R(15, 45), R(15, 45), R(10, 40)].map(x => Math.round(x)); const s = p.reduce((a, b) => a + b, 0); const ok = s <= have; const m = mc(["Ja", "Nei"], ok ? "Ja" : "Nei"); return { ...m, prompt: `<p class="story">Du har ${have} kr. Du vil kjøpe ting til ${p.join(" kr, ")} kr. Har du nok penger?</p>`, explain: `${p.join(" + ")} = ${s} kr. ${ok ? `Det er mindre enn ${have} kr, så <b>ja</b>.` : `Det er mer enn ${have} kr, så <b>nei</b>.`}` }; }
  if (type === 3) { const unit1 = R(4, 9), unit2 = unit1 + pick([-1, 1, 2]); const n1 = pick([4, 6]), n2 = pick([8, 10]); const A = `${n1} stk for ${n1 * unit1} kr`, B = `${n2} stk for ${n2 * unit2} kr`; const best = unit1 < unit2 ? A : B; const m = mc([A, B, "Like billig"], unit1 === unit2 ? "Like billig" : best); return { ...m, prompt: `<p class="story">Yoghurt selges i to pakker. Hvilken er billigst per yoghurt?</p>`, explain: `Pris per stykk: ${n1 * unit1} : ${n1} = ${unit1} kr og ${n2 * unit2} : ${n2} = ${unit2} kr. <b>${unit1 === unit2 ? "Like billig" : best}</b> er billigst.` }; }
  if (type === 4) { const inc = pick([100, 120, 150, 200]), a = R(3, 6) * 5 + R(0, 4), b = R(3, 7) * 5 + R(0, 4); return { kind: "num", ans: inc - a - b, unit: "kr", prompt: `<p class="story">Du får ${inc} kr i ukepenger. Du bruker ${a} kr på kino og ${b} kr på godteri. Hvor mye kan du spare denne uka?</p>`, explain: `${a} + ${b} = ${a + b}. ${inc} − ${a + b} = <b>${inc - a - b} kr</b>.` }; }
  const p = pick([18, 20, 24, 30]); const a = 2 * p; const b = 3 * p * 0.8; const best = a < b ? "Butikk A" : "Butikk B";
  const m = mc(["Butikk A", "Butikk B", "Like billig"], a === b ? "Like billig" : best);
  return { ...m, prompt: `<p class="story">En brus koster ${p} kr. Butikk A har «3 for 2». Butikk B gir 20 % avslag på alt. Du skal kjøpe 3 brus. Hvor er det billigst?</p>`, explain: `A: du betaler for 2, altså ${a} kr. B: 3 · ${p} = ${3 * p}, minus 20 % = ${nf(b)} kr. <b>${a === b ? "Like billig" : best}</b>.` };
};

// ---------- sirkel ----------
function circleFig(r, showD) { return `<svg class="fig" viewBox="0 0 160 140" width="160" height="140"><circle cx="80" cy="70" r="55" class="shape"/><circle cx="80" cy="70" r="3" fill="currentColor"/>${showD ? `<line x1="25" y1="70" x2="135" y2="70" stroke="currentColor" stroke-width="2.5"/><text x="80" y="62" text-anchor="middle">d = ${showD}</text>` : `<line x1="80" y1="70" x2="135" y2="70" stroke="currentColor" stroke-width="2.5"/><text x="107" y="62" text-anchor="middle">r = ${r}</text>`}</svg>`; }
GEN.circle = l => {
  const type = Math.random() < 0.6 ? l : R(1, l);
  if (type === 1) { const r = R(2, 15); return Math.random() < .5 ? { kind: "num", ans: 2 * r, unit: "cm", prompt: `<p>Radien er ${r} cm. Hvor lang er diameteren?</p>${circleFig(r)}`, explain: `Diameteren går tvers over sirkelen og er dobbelt så lang som radien: 2 · ${r} = <b>${2 * r} cm</b>.` } : { kind: "num", ans: r, unit: "cm", prompt: `<p>Diameteren er ${2 * r} cm. Hvor lang er radien?</p>${circleFig(r, 2 * r + " cm")}`, explain: `Radien er halvparten av diameteren: ${2 * r} : 2 = <b>${r} cm</b>.` }; }
  if (type === 2) { const q = pick([["Hva kaller vi avstanden fra sentrum til kanten av sirkelen?", "Radius", ["Radius", "Diameter", "Omkrets"]], ["Hva kaller vi lengden rundt hele sirkelen?", "Omkrets", ["Omkrets", "Diameter", "Radius"]], ["Hva kaller vi en rett linje gjennom sentrum fra kant til kant?", "Diameter", ["Diameter", "Radius", "Omkrets"]], ["Omtrent hvor mange ganger lengre er omkretsen enn diameteren?", "Litt over 3 ganger", ["Litt over 3 ganger", "2 ganger", "4 ganger"]]]); const m = mc(q[2], q[1]); return { ...m, prompt: `<p>${q[0]}</p>`, explain: `<b>${q[1]}</b>. Omkretsen delt på diameteren er alltid det samme tallet, π (pi), som er omtrent 3,14.` }; }
  if (type === 3) { const d = pick([1, 2, 3, 4, 5, 10, 20, 100]); const o = Math.round(3.14 * d * 100) / 100; return { kind: "num", ans: o, unit: "cm", prompt: `<p>Diameteren er ${d} cm. Regn ut omkretsen. Bruk π ≈ 3,14.</p>`, explain: `Omkrets = π · diameter ≈ 3,14 · ${d} = <b>${nf(o)} cm</b>.` }; }
  if (type === 4) { const r = pick([1, 2, 5, 10, 50]); const o = Math.round(3.14 * 2 * r * 100) / 100; return { kind: "num", ans: o, unit: "cm", prompt: `<p>Radien er ${r} cm. Regn ut omkretsen. Bruk π ≈ 3,14.</p>${circleFig(r)}`, explain: `Diameteren er 2 · ${r} = ${2 * r} cm. Omkrets ≈ 3,14 · ${2 * r} = <b>${nf(o)} cm</b>.` }; }
  const d = pick([2, 5, 10, 20, 50]); const o = Math.round(3.14 * d * 100) / 100; return { kind: "num", ans: d, unit: "cm", prompt: `<p>Omkretsen av en sirkel er ${nf(o)} cm. Hvor lang er diameteren? Bruk π ≈ 3,14.</p>`, explain: `Omkrets = 3,14 · d, så d = ${nf(o)} : 3,14 = <b>${d} cm</b>.` };
};

// ---------- volum og enheter ----------
GEN.vol = l => {
  const type = Math.random() < 0.6 ? l : R(1, l);
  if (type === 1) { const a = R(2, 5), b = R(2, 4), c = R(1, 3); return { kind: "num", ans: a * b * c, unit: "terninger", prompt: `<p class="story">En eske fylles med terninger. Det er plass til ${a} terninger i lengden, ${b} i bredden og ${c} lag i høyden. Hvor mange terninger får plass?</p>`, explain: `Ett lag: ${a} · ${b} = ${a * b}. ${c} lag: ${a * b} · ${c} = <b>${a * b * c}</b>.` }; }
  if (type === 2) { const a = R(2, 10), b = R(2, 6), c = R(2, 5); return { kind: "num", ans: a * b * c, unit: "cm³", prompt: `<p>En eske er ${a} cm lang, ${b} cm bred og ${c} cm høy. Hva er volumet?</p>`, explain: `Volum = lengde · bredde · høyde = ${a} · ${b} · ${c} = <b>${a * b * c} cm³</b>.` }; }
  if (type === 3) { const q = pick([["volumet av et svømmebasseng", "m³", ["m³", "cm³", "dl"]], ["arealet av en fotballbane", "m²", ["m²", "cm²", "km"]], ["arealet av et frimerke", "cm²", ["cm²", "m²", "km²"]], ["volumet av en terning med sider på 2 cm", "cm³", ["cm³", "m³", "m²"]], ["hvor mye melk det er i et glass", "dl", ["dl", "m³", "kg"]], ["arealet av gulvet i et klasserom", "m²", ["m²", "cm²", "m³"]]]); const m = mc(q[2], q[1]); return { ...m, prompt: `<p>Hvilken enhet passer best for ${q[0]}?</p>`, explain: `<b>${q[1]}</b>. Areal måles i kvadrat-enheter (m², cm²), volum i kubikk-enheter (m³, cm³) eller liter og dl.` }; }
  if (type === 4) { const [a, b, c] = pick([[20, 10, 10], [10, 10, 10], [30, 10, 10], [20, 20, 10], [50, 20, 10], [40, 25, 10]]); const v = a * b * c; return { kind: "num", ans: v / 1000, unit: "liter", prompt: `<p class="story">Et akvarium er ${a} cm langt, ${b} cm bredt og ${c} cm høyt. Hvor mange liter vann får plass? (1 liter = 1000 cm³)</p>`, explain: `Volum: ${a} · ${b} · ${c} = ${v} cm³. ${v} : 1000 = <b>${nf(v / 1000)} liter</b>.` }; }
  const a = R(3, 6), b = R(3, 5), p = pick([100, 150, 200]); return { kind: "num", ans: a * b * p, unit: "kr", prompt: `<p class="story">Et rom er ${a} m langt og ${b} m bredt. Nytt gulv koster ${p} kr per m². Hva koster gulvet?</p>`, explain: `Areal: ${a} · ${b} = ${a * b} m². Pris: ${a * b} · ${p} = <b>${nf(a * b * p)} kr</b>.` };
};

// ---------- figurer ----------
const SHAPES2 = [["trekant", 3], ["firkant", 4], ["femkant", 5], ["sekskant", 6], ["åttekant", 8]];
const SOLIDS = [["kube", 6, 12, 8], ["eske (rett prisme)", 6, 12, 8], ["trekantet prisme", 5, 9, 6], ["firkantet pyramide", 5, 8, 5]];
const FIGQ = [
  ["Hvilken firkant har fire like lange sider og fire rette vinkler?", "Kvadrat", ["Kvadrat", "Rektangel", "Rombe", "Trapes"], "Et kvadrat har både like lange sider og rette vinkler."],
  ["Hvilken firkant har fire like lange sider, men trenger ikke ha rette vinkler?", "Rombe", ["Rombe", "Kvadrat", "Rektangel", "Trapes"], "En rombe har fire like lange sider. Vinklene kan være skjeve."],
  ["Hvilken firkant har bare ett par parallelle sider?", "Trapes", ["Trapes", "Parallellogram", "Rektangel", "Kvadrat"], "Et trapes har akkurat ett par parallelle sider."],
  ["Hva har et kvadrat og et rektangel felles?", "Fire rette vinkler", ["Fire rette vinkler", "Fire like lange sider", "Ingen parallelle sider", "Tre hjørner"], "Begge har fire rette vinkler. Bare kvadratet har alltid fire like lange sider."],
  ["Hvilken påstand er sann?", "Et kvadrat er alltid et rektangel", ["Et kvadrat er alltid et rektangel", "Et rektangel er alltid et kvadrat", "En trekant kan ha fire hjørner", "En rombe har alltid rette vinkler"], "Et rektangel er en firkant med fire rette vinkler. Det har kvadratet, så et kvadrat er en spesiell type rektangel."],
  ["Hvilken romfigur har ingen kanter og ingen hjørner?", "Kule", ["Kule", "Sylinder", "Kube", "Pyramide"], "En kule har bare én krum flate, uten kanter og hjørner."],
  ["Hvilken romfigur har to sirkelformede flater?", "Sylinder", ["Sylinder", "Kjegle", "Kule", "Prisme"], "En sylinder (som en boks) har to sirkler og en krum flate."],
  ["Hvilken romfigur har én sirkelformet flate og en spiss?", "Kjegle", ["Kjegle", "Sylinder", "Pyramide", "Kule"], "En kjegle (som en iskremkjeks) har en sirkel som bunn og en spiss."],
  ["Hva skiller en kube fra en eske (rett prisme)?", "Alle flatene på kuben er kvadrater", ["Alle flatene på kuben er kvadrater", "Kuben har flere hjørner", "Esken har ingen kanter", "Kuben har krumme flater"], "Begge har 6 flater, 12 kanter og 8 hjørner. Men på kuben er alle flatene like store kvadrater."],
  ["Hva har en pyramide og en kjegle felles?", "Begge har en spiss", ["Begge har en spiss", "Begge har krumme flater", "Begge har to bunnflater", "Begge har 8 hjørner"], "Både pyramiden og kjeglen smalner av mot en spiss."]
];
GEN.fig = l => {
  const type = Math.random() < 0.6 ? l : R(1, l);
  if (type === 1) { const [n, k] = pick(SHAPES2); return { kind: "num", ans: k, prompt: `<p>Hvor mange hjørner har en ${n}?</p>`, explain: `En ${n} har ${k} sider og <b>${k}</b> hjørner.` }; }
  if (type <= 3) { const [n, f, k, h] = pick(SOLIDS); const what = pick([["flater", f], ["kanter", k], ["hjørner", h]]); return { kind: "num", ans: what[1], prompt: `<p>Hvor mange ${what[0]} har en ${n}?</p>`, explain: `En ${n} har ${f} flater, ${k} kanter og ${h} hjørner. Svaret er <b>${what[1]}</b>. Tips: Se for deg en ekte gjenstand, for eksempel en melkekartong eller et telt.` }; }
  const q = pick(type === 4 ? FIGQ.slice(0, 5) : FIGQ); const m = mc(q[2], q[1]); return { ...m, prompt: `<p>${q[0]}</p>`, explain: `<b>${q[1]}</b>. ${q[3]}` };
};

// ---------- symmetri ----------
function symPattern(cells, cols, rows, line) { const s = 18; let r = ""; for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) r += `<rect x="${x * s + 1}" y="${y * s + 1}" width="${s - 2}" height="${s - 2}" rx="2" class="${cells.has(x + "," + y) ? "fill" : "empty"}"/>`; return `<svg class="fig" viewBox="0 0 ${cols * s} ${rows * s}" width="${cols * s}" height="${rows * s}" style="margin:2px auto">${r}<line x1="${line * s}" y1="-6" x2="${line * s}" y2="${rows * s + 6}" stroke="var(--coral)" stroke-width="3" stroke-dasharray="5 4"/></svg>`; }
GEN.sym = l => {
  const type = Math.random() < 0.6 ? l : R(1, l);
  if (type <= 2) { const q = pick(type === 1 ? [["et kvadrat", 4], ["et rektangel", 2], ["en likesidet trekant", 3], ["bokstaven H", 2], ["bokstaven A", 1], ["bokstaven F", 0], ["bokstaven E", 1], ["et hjerte", 1]] : [["en regulær sekskant", 6], ["en regulær femkant", 5], ["et parallellogram uten rette vinkler", 0], ["en rombe", 2], ["bokstaven X", 2], ["bokstaven Z", 0], ["en likebeint trekant", 1], ["tallet 8", 2]]); return { kind: "num", ans: q[1], prompt: `<p>Hvor mange symmetrilinjer har ${q[0]}?</p>`, explain: `En symmetrilinje deler figuren i to like halvdeler som er speilbilder av hverandre. ${q[0][0].toUpperCase() + q[0].slice(1)} har <b>${q[1]}</b>.` }; }
  // mønster: hvilket er symmetrisk om den stiplede linja
  const cols = 6, rows = 4, half = new Set(); while (half.size < 4) half.add(R(0, 2) + "," + R(0, rows - 1));
  const mirror = new Set([...half, ...[...half].map(c => { const [x, y] = c.split(",").map(Number); return (cols - 1 - x) + "," + y; })]);
  const variants = [mirror];
  const shift = new Set([...half, ...[...half].map(c => { const [x, y] = c.split(",").map(Number); return (x + 3) + "," + y; })]); variants.push(shift);
  const flipV = new Set([...half, ...[...half].map(c => { const [x, y] = c.split(",").map(Number); return (cols - 1 - x) + "," + (rows - 1 - y); })]); variants.push(flipV);
  const miss = new Set(mirror); for (const c of mirror) { const [x] = c.split(",").map(Number); if (x >= 3) { miss.delete(c); break; } } variants.push(miss);
  const key = s => [...s].sort().join("|"); const uniq = []; for (const v of variants) if (!uniq.some(u => key(u) === key(v))) uniq.push(v);
  if (uniq.length < 3) return GEN.sym(l);
  const html = uniq.map(v => symPattern(v, cols, rows, 3)); const m = mc(html, html[0]); m.fmt = "html";
  return { ...m, prompt: `<p>Hvilket mønster er symmetrisk om den stiplede linja?</p>`, explain: `I et symmetrisk mønster er høyre side et speilbilde av venstre side. Hver rute har en tvilling like langt fra linja på den andre siden.` };
};

// ---------- kongruensavbildninger ----------
function coordFig(pts, n = 8, neg = false) { const s = 20, o = neg ? n / 2 : 0, W = n * s; let g = ""; for (let i = 0; i <= n; i++) { g += `<line x1="${i * s}" y1="0" x2="${i * s}" y2="${W}" class="gl"/><line x1="0" y1="${i * s}" x2="${W}" y2="${i * s}" class="gl"/>`; } g += `<line x1="${o * s}" y1="0" x2="${o * s}" y2="${W}" class="axl"/><line x1="0" y1="${W - o * s}" x2="${W}" y2="${W - o * s}" class="axl"/>`;
  for (let i = 0; i <= n; i++) { const v = i - o; if (v === 0 && neg) continue; g += `<text x="${i * s}" y="${W - o * s + 14}" text-anchor="middle" class="ax">${nf(v)}</text>`; if (v !== 0) g += `<text x="${o * s - 5}" y="${W - i * s + 4}" text-anchor="end" class="ax">${nf(v)}</text>`; } const P = pts.map(([x, y, lb]) => `<circle cx="${(x + o) * s}" cy="${W - (y + o) * s}" r="5" class="pt"/><text x="${(x + o) * s + 7}" y="${W - (y + o) * s - 6}">${lb}</text>`).join(""); return `<svg class="fig" viewBox="-22 -10 ${W + 34} ${W + 30}" width="${W + 34}" height="${W + 30}">${g}${P}</svg>`; }
const pt = (x, y) => `(${nf(x)}, ${nf(y)})`;
GEN.trans = l => {
  const type = Math.random() < 0.6 ? l : R(1, l);
  const opts = (x, y, right) => { const c = [pt(x, y), pt(y, x), pt(x + 1, y), pt(x, y - 1), pt(right[0], right[1])].map(String); return [...new Set(c)]; };
  if (type === 1) { const x = R(1, 4), y = R(1, 4), dx = R(1, 3), dy = R(1, 3); const r = pt(x + dx, y + dy); const m = mc([r, pt(x + dy, y + dx), pt(x + dx, y), pt(x - dx < 0 ? x + dx + 1 : x - dx, y + dy)].filter((v, i, a) => a.indexOf(v) === i), r); return { ...m, prompt: `<p>Punktet A ${pt(x, y)} flyttes ${dx} til høyre og ${dy} opp. Hvor havner det?</p>${coordFig([[x, y, "A"]])}`, explain: `Til høyre øker x: ${x} + ${dx} = ${x + dx}. Opp øker y: ${y} + ${dy} = ${y + dy}. Svaret er <b>${r}</b>. Dette kalles en parallellforskyvning.` }; }
  if (type === 2) { const k = 4, x = R(1, 3), y = R(1, 6); const r = pt(2 * k - x, y); const m = mc([r, pt(x, 2 * k - y > 8 ? y + 1 : 2 * k - y), pt(k + x, y), pt(2 * k - x, y + 1)].filter((v, i, a) => a.indexOf(v) === i), r); return { ...m, prompt: `<p>Punktet A ${pt(x, y)} speiles om den loddrette linja x = ${k}. Hvor havner det?</p>${coordFig([[x, y, "A"]])}`, explain: `A er ${k - x} ruter til venstre for linja. Speilbildet blir like langt til høyre: x = ${k} + ${k - x} = ${2 * k - x}. y er det samme. Svaret er <b>${r}</b>.` }; }
  if (type === 3) { const q = pick([["Figuren flyttes uten å snu eller vende den.", "Parallellforskyvning"], ["Figuren vendes som i et speil.", "Speiling"], ["Figuren dreies rundt et punkt.", "Rotasjon"], ["Bildet i en vannpytt viser huset opp ned.", "Speiling"], ["Visere på ei klokke beveger seg.", "Rotasjon"], ["En sjakkbrikke flyttes tre ruter fram.", "Parallellforskyvning"]]); const m = mc(["Parallellforskyvning", "Speiling", "Rotasjon"], q[1]); return { ...m, prompt: `<p class="story">${q[0]} Hvilken avbildning er det?</p>`, explain: `<b>${q[1]}</b>. Alle tre er kongruensavbildninger: figuren beholder form og størrelse.` }; }
  if (type === 4) { const x = R(1, 3), y = R(1, 3); const ax = pick(["y", "x"]); const r = ax === "y" ? pt(-x, y) : pt(x, -y); const m = mc([r, pt(-x, -y), pt(y, x), ax === "y" ? pt(x, -y) : pt(-x, y)], r); return { ...m, prompt: `<p>Punktet A ${pt(x, y)} speiles om ${ax}-aksen. Hvor havner det?</p>${coordFig([[x, y, "A"]], 8, true)}`, explain: `Speiling om ${ax}-aksen bytter fortegn på ${ax === "y" ? "x" : "y"}-koordinaten. Svaret er <b>${r}</b>.` }; }
  const x = R(1, 3), y = R(1, 3); const r = pt(-x, -y); const m = mc([r, pt(-x, y), pt(x, -y), pt(y, x)], r); return { ...m, prompt: `<p>Punktet A ${pt(x, y)} roteres 180° om origo (0, 0). Hvor havner det?</p>${coordFig([[x, y, "A"]], 8, true)}`, explain: `En halv omdreining om origo bytter fortegn på begge koordinatene: <b>${r}</b>.` };
};

// ---------- areal ved oppdeling og distributivitet ----------
GEN.distr = l => {
  const type = Math.random() < 0.6 ? l : R(1, l);
  if (type === 1) { const a = R(3, 9), b = R(1, 9); return { kind: "num", ans: b, prompt: `<div class="big">${a} · 1${b} = ${a} · 10 + ${a} · ?</div>`, explain: `1${b} = 10 + ${b}. Da blir ${a} · 1${b} = ${a} · 10 + ${a} · <b>${b}</b> = ${10 * a} + ${a * b} = ${a * (10 + b)}.` }; }
  if (type === 2) { const a = R(3, 9), t = R(1, 4) * 10, e = R(1, 9); return { kind: "num", ans: a * (t + e), prompt: `<div class="big">${a} · ${t + e}</div><p class="small muted center">Del opp: ${a} · ${t} + ${a} · ${e}</p>`, explain: `${a} · ${t} = ${a * t} og ${a} · ${e} = ${a * e}. ${a * t} + ${a * e} = <b>${a * (t + e)}</b>.` }; }
  if (type === 3) { const h = R(3, 8), w1 = 10, w2 = R(2, 6); const sc = 14, W = (w1 + w2) * sc, H = h * sc; const fig = `<svg class="fig" viewBox="0 0 ${W + 40} ${H + 40}" width="${W + 40}" height="${H + 40}"><rect x="20" y="10" width="${w1 * sc}" height="${H}" class="shape"/><rect x="${20 + w1 * sc}" y="10" width="${w2 * sc}" height="${H}" class="shape" style="opacity:.7"/><text x="${20 + w1 * sc / 2}" y="${H + 30}" text-anchor="middle">10 m</text><text x="${20 + w1 * sc + w2 * sc / 2}" y="${H + 30}" text-anchor="middle">${w2} m</text><text x="6" y="${10 + H / 2 + 5}" text-anchor="end">${h}</text></svg>`; return { kind: "num", ans: h * (w1 + w2), unit: "m²", prompt: `<p>Hagen er delt i to deler. Hva er det samlede arealet? Høyden er ${h} m.</p>${fig}`, explain: `Del 1: ${h} · 10 = ${h * 10}. Del 2: ${h} · ${w2} = ${h * w2}. Til sammen: <b>${h * (w1 + w2)} m²</b>. Det er det samme som ${h} · ${w1 + w2}.` }; }
  if (type === 4) { const a = R(3, 9), t = R(2, 5) * 10; return { kind: "num", ans: a * (t - 1), prompt: `<div class="big">${a} · ${t - 1}</div><p class="small muted center">Tips: ${t - 1} = ${t} − 1</p>`, explain: `${a} · ${t} = ${a * t}. Trekk fra ${a} · 1 = ${a}: ${a * t} − ${a} = <b>${a * (t - 1)}</b>.` }; }
  const n = R(3, 8), p = R(11, 19); return { kind: "num", ans: n * p, unit: "kr", prompt: `<p class="story">${n} venner kjøper hver sin is til ${p} kr. Regn ut hva de betaler til sammen ved å dele opp ${p} i 10 + ${p - 10}.</p>`, explain: `${n} · 10 = ${10 * n} og ${n} · ${p - 10} = ${n * (p - 10)}. Til sammen <b>${n * p} kr</b>.` };
};

// ---------- programmering (lese kode) ----------
GEN.prog = l => {
  const type = Math.random() < 0.6 ? l : R(1, l);
  if (type === 1) { const a = R(2, 9), b = R(2, 9), c = R(1, 5); const ans = (a + b) * c; return { kind: "num", ans, prompt: `<p>Hva skriver programmet?</p>${code([`x = ${a}`, `x = x + ${b}`, `x = x * ${c}`, `skriv(x)`])}`, explain: `x starter som ${a}. Så blir x = ${a} + ${b} = ${a + b}. Så x = ${a + b} · ${c} = <b>${ans}</b>. (* betyr gange.)` }; }
  if (type === 2) { const [n, ang, shape] = pick([[4, 90, "Kvadrat"], [3, 120, "Trekant"], [6, 60, "Sekskant"], [5, 72, "Femkant"]]); const st = pick([10, 20, 50]); if (Math.random() < .5) { const m = mc(["Kvadrat", "Trekant", "Sekskant", "Femkant"], shape); return { ...m, prompt: `<p>Hvilken figur tegner figuren på skjermen?</p>${code([`gjenta ${n} ganger:`, `    gå ${st} steg`, `    snu ${ang} grader`])}`, explain: `Den går ${n} like lange streker og snur like mye hver gang. ${n} sider gir en <b>${shape.toLowerCase()}</b>. ${n} · ${ang} = 360 grader, en hel runde.` }; } return { kind: "num", ans: n * st, unit: "steg", prompt: `<p>Hvor mange steg går figuren til sammen?</p>${code([`gjenta ${n} ganger:`, `    gå ${st} steg`, `    snu ${ang} grader`])}`, explain: `${n} ganger ${st} steg = <b>${n * st} steg</b>.` }; }
  if (type === 3) { const n = R(3, 6), step = R(1, 3); let s = 0; for (let i = 1; i <= n; i++) s += i * step; return { kind: "num", ans: s, prompt: `<p>Hva skriver programmet?</p>${code([`sum = 0`, `for i fra 1 til ${n}:`, `    sum = sum + i * ${step}`, `skriv(sum)`])}`, explain: `i blir 1, 2, … ${n}. Programmet legger til ${Array.from({ length: n }, (_, i) => (i + 1) * step).join(" + ")} = <b>${s}</b>.` }; }
  if (type === 4) { const data = Array.from({ length: 6 }, () => R(1, 15)), g = R(5, 10); const c = data.filter(x => x > g).length; return { kind: "num", ans: c, prompt: `<p>Hva skriver programmet?</p>${code([`tall = [${data.join(", ")}]`, `antall = 0`, `for hvert t i tall:`, `    hvis t > ${g}:`, `        antall = antall + 1`, `skriv(antall)`])}`, explain: `Programmet teller tallene som er større enn ${g}: ${data.filter(x => x > g).join(", ") || "ingen"}. Det er <b>${c}</b>.` }; }
  const data = Array.from({ length: 4 }, () => R(2, 12)); const s = data.reduce((a, b) => a + b, 0); if (s % 4) return GEN.prog(l);
  return { kind: "num", ans: s / 4, prompt: `<p>Hva skriver programmet?</p>${code([`poeng = [${data.join(", ")}]`, `sum = 0`, `for hvert p i poeng:`, `    sum = sum + p`, `skriv(sum / 4)`])}`, explain: `Summen er ${data.join(" + ")} = ${s}. Delt på 4 blir det <b>${s / 4}</b>. Programmet regner ut gjennomsnittet.` };
};

// ---------- desimaltall på tallinja (6.1) ----------
const _decOld = GEN.dec;
GEN.dec = l => {
  if (Math.random() < 0.25) {
    const big = l >= 3; const k = big ? R(11, 99) : R(1, 9); const v = big ? k / 100 : k / 10;
    const W = 300, x0 = 20, x1 = 280, px = x0 + (x1 - x0) * v; let t = "";
    for (let i = 0; i <= 10; i++) { const x = x0 + (x1 - x0) * i / 10; t += `<line x1="${x}" y1="${i % 5 ? 34 : 28}" x2="${x}" y2="46" stroke="currentColor" stroke-width="${i % 5 ? 1.5 : 2.5}"/>`; }
    if (big) for (let i = 0; i <= 100; i++) { if (i % 10) { const x = x0 + (x1 - x0) * i / 100; t += `<line x1="${x}" y1="37" x2="${x}" y2="43" stroke="currentColor" stroke-width=".8"/>`; } }
    const svg = `<svg class="fig" viewBox="0 0 ${W} 80" width="${W}" height="80"><line x1="${x0}" y1="40" x2="${x1}" y2="40" stroke="currentColor" stroke-width="2"/>${t}<text x="${x0}" y="66" text-anchor="middle">0</text><text x="${x1}" y="66" text-anchor="middle">1</text><path d="M${px} 26 l-7 -14 h14 z" class="fill"/></svg>`;
    const right = nf(v); const c = [right, nf(big ? Math.round(v * 100 + (k % 10 > 5 ? -1 : 1)) / 100 : v + .1 > .95 ? v - .1 : v + .1), nf(big ? k / 1000 : k / 100), nf(big ? Math.floor(k / 10) / 10 : k)].filter((x, i, a) => a.indexOf(x) === i);
    const m = mc(c, right); return { ...m, prompt: `<p>Hvilket tall peker pila på?</p>${svg}`, explain: `Fra 0 til 1 er delt i 10 tideler${big ? ", og hver tidel i 10 hundredeler" : ""}. Pila peker på <b>${right}</b>.` };
  }
  return _decOld(l);
};

// ---------- tekstoppgaver med desimaltall, brøk og prosent (6.3) ----------
WP[2].push(
  () => { const kg = pick([1.5, 2.5, 0.5]), p = pick([20, 30, 40]); return { p: `Epler koster ${p} kr per kg. Thea kjøper ${nf(kg)} kg. Hva betaler hun?`, a: kg * p, u: "kr", ex: `${nf(kg)} · ${p}: ${Math.floor(kg)} kg koster ${Math.floor(kg) * p} kr, og 0,5 kg koster ${p / 2} kr. Til sammen ${kg * p} kr.` }; },
  () => { const n = pick([24, 32, 40, 48]); return { p: `Det er ${n} elever på 6. trinn. ${fr(3, 4)} av dem kan svømme 200 meter. Hvor mange kan det?`, a: n * 3 / 4, u: "elever", ex: `${fr(1, 4)} av ${n} er ${n / 4}. ${fr(3, 4)} er 3 · ${n / 4} = ${n * 3 / 4}.` }; }
);
WP[3].push(
  () => { const p = pick([200, 300, 400]), d = pick([10, 25, 50]); return { p: `En sykkelhjelm koster ${p} kr. Den blir satt ned med ${d} %. Ida har 250 kr. Hvor mange kroner mangler hun, eller har hun til overs? Skriv svaret som et positivt tall.`, a: Math.abs(250 - (p - p * d / 100)), u: "kr", ex: `Avslag: ${d} % av ${p} = ${p * d / 100}. Ny pris: ${p - p * d / 100} kr. Forskjell fra 250 kr: ${Math.abs(250 - (p - p * d / 100))} kr (${p - p * d / 100 > 250 ? "hun mangler" : "hun har til overs"}).` }; },
  () => { const a = pick([2.5, 3.5, 1.5]), b = pick([1.25, 0.75, 2.25]); return { p: `Nora løp ${nf(a)} km på mandag og ${nf(b)} km på onsdag. Hvor mange kilometer løp hun til sammen?`, a: a + b, u: "km", ex: `Komma under komma: ${nf(a)} + ${nf(b)} = ${nf(a + b)} km.` }; }
);

Object.assign(MATH_SKILLS, { pct: "Prosent", neg: "Negative tall", order: "Regnerekkefølge", eq: "Likninger", ineq: "Ulikheter", stat: "Statistikk", chart: "Diagrammer", eco: "Overslag og økonomi", circle: "Sirkel", vol: "Volum", fig: "Figurer", sym: "Symmetri", trans: "Flytte og speile", distr: "Dele opp", prog: "Programmering" });
// Når en ferdighet tas inn i dagens sti: 6. trinn med en gang, 7. trinn gradvis (eller tidligere ved god mestring)
const SKILL_START = { fig: "2026-01-01", sym: "2026-01-01", trans: "2026-01-01", circle: "2026-01-01", vol: "2026-01-01", distr: "2026-01-01", prog: "2026-01-01", pct: "2027-01-15", chart: "2027-03-01", stat: "2027-03-01", neg: "2027-05-01", order: "2027-05-01", eco: "2027-08-15", eq: "2027-08-15", ineq: "2027-10-01" };
