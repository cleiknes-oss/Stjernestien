{
// ================= GRUNNLAG =================
const KEY = "stjernesti-v1";
const app = document.getElementById("app");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const strip = h => String(h).replace(/<span class="frac"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, " $1/$2 ").replace(/<svg[\s\S]*?<\/svg>/g, " [figur] ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const p2 = n => String(n).padStart(2, "0");
const dstr = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const today = () => dstr(new Date());
const addDays = (ds, n) => { const [y, m, d] = ds.split("-").map(Number); return dstr(new Date(y, m - 1, d + n)); };
const diffDays = (a, b) => { const u = s => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); }; return Math.round((u(b) - u(a)) / 864e5); };
const dayNum = ds => diffDays("2026-01-01", ds);
const pct = x => x == null ? "–" : Math.round(x * 100) + " %";
const sum = a => a.reduce((x, y) => x + y, 0);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

const IC = {
  flame: `<svg class="svgi" viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z" fill="#ff7a1a"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-1.5 1-2.5 1.5-3 .3 1 .8 1.4 1.5 1.4 0-1.2-.4-2.2 0-3.4z" fill="#ffd34d"/></svg>`,
  gem: `<svg class="svgi" viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 13L2 9z" fill="#2bb3d9"/><path d="M2 9h20M8 3l4 6 4-6M12 9v13" stroke="#bdeefb" stroke-width="1.3" fill="none"/></svg>`,
  star: `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#fff" stroke="#e0a100" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  starY: `<svg class="svgi" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#ffc21a"/></svg>`,
  shield: `<svg class="svgi" viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="#3f8cff"/><path d="M8 12l3 3 5-6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
  speaker: `<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  x: `<svg class="svgi" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  gear: `<svg class="svgi" viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.5 3.5l-2 .8-.5 1.3.9 2-1.8 1.8-2-.9-1.3.5-.8 2h-2.6l-.8-2-1.3-.5-2 .9-1.8-1.8.9-2-.5-1.3-2-.8v-2.6l2-.8.5-1.3-.9-2 1.8-1.8 2 .9 1.3-.5.8-2h2.6l.8 2 1.3.5 2-.9 1.8 1.8-.9 2 .5 1.3 2 .8z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
  check: `<svg class="svgi" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`,
  cross: `<svg class="svgi" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  math: `<svg viewBox="0 0 40 40"><path d="M11 8v12M5 14h12" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M24 9l9 9M33 9l-9 9" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M5 30h12" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M23 27h11M23 33h11" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`,
  no: `<svg viewBox="0 0 40 40"><text x="20" y="29" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-size="22" font-weight="700" fill="#fff">Æø</text></svg>`,
  en: `<svg viewBox="0 0 40 40"><text x="20" y="29" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-size="24" font-weight="700" fill="#fff">Aa</text></svg>`,
  book: `<svg viewBox="0 0 40 40"><path d="M6 9c5-2 10-1 14 2 4-3 9-4 14-2v22c-5-2-10-1-14 2-4-3-9-4-14-2z" fill="#fff"/><path d="M20 11v22" stroke="#3f8cff" stroke-width="2"/></svg>`,
  chest: (open) => `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="90" rx="38" ry="6" fill="rgba(0,0,0,.15)"/>${open ? `<path d="M14 44 L22 18 H78 L86 44 Z" fill="#b8641f"/><path d="M28 40l6-14h32l6 14" fill="#ffd34d"/><circle cx="40" cy="34" r="4" fill="#fff6c2"/><circle cx="58" cy="31" r="3" fill="#fff6c2"/>` : `<path d="M14 44 Q14 22 50 22 Q86 22 86 44 Z" fill="#c8732a"/><path d="M14 44 Q14 22 50 22 Q86 22 86 44" fill="none" stroke="#8a4a14" stroke-width="3"/>`}<rect x="14" y="44" width="72" height="42" rx="6" fill="#d9822f"/><rect x="14" y="44" width="72" height="8" fill="#8a4a14"/><rect x="44" y="46" width="12" height="16" rx="3" fill="#ffc21a" stroke="#8a4a14" stroke-width="2"/><path d="M22 52v30M78 52v30" stroke="#8a4a14" stroke-width="3"/></svg>`,
  path: `<svg viewBox="0 0 24 24"><path d="M5 20c0-5 14-4 14-9S7 7 9 3" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-dasharray="3 3.5"/><circle cx="9" cy="3.5" r="2.3" fill="currentColor"/></svg>`,
  dumb: `<svg viewBox="0 0 24 24"><path d="M3 12h18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="4.5" y="7" width="3.5" height="10" rx="1.2" fill="currentColor"/><rect x="16" y="7" width="3.5" height="10" rx="1.2" fill="currentColor"/></svg>`,
  album: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="2" fill="currentColor"/><rect x="13" y="3" width="8" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3" y="13" width="8" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="13" width="8" height="8" rx="2" fill="currentColor"/></svg>`,
  clock: `<svg class="svgi" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#2f9e44"/><path d="M12 6.5V12l3.5 2.2" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
  pencil: `<svg class="svgi" viewBox="0 0 24 24"><path d="M4 20l1-4L16 5l3 3L8 19z" fill="#ffc21a" stroke="#8a6a00" stroke-width="1.4" stroke-linejoin="round"/><path d="M14 7l3 3" stroke="#8a6a00" stroke-width="1.4"/></svg>`,
  medal: `<svg viewBox="0 0 24 24"><path d="M7 2h4l2 6H9zM13 2h4l-2 6h-4z" fill="currentColor" opacity=".6"/><circle cx="12" cy="15" r="7" fill="currentColor"/><path d="M12 11l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z" fill="#fff"/></svg>`
};
const medalSvg = (c) => `<svg class="medal" viewBox="0 0 60 60"><path d="M18 4h10l5 16H23zM32 4h10l-5 16H27z" fill="${c}" opacity=".55"/><circle cx="30" cy="38" r="18" fill="${c}"/><circle cx="30" cy="38" r="13" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><path d="M30 29l2.8 5.6 6.2.9-4.5 4.3 1.1 6.1L30 43l-5.6 2.9 1.1-6.1L21 35.5l6.2-.9z" fill="#fff"/></svg>`;

const STICKERS = "🐶 Hund,🐱 Katt,🐭 Mus,🐹 Hamster,🐰 Kanin,🦊 Rev,🐻 Bjørn,🐼 Panda,🐨 Koala,🐯 Tiger,🦁 Løve,🐮 Ku,🐷 Gris,🐸 Frosk,🐵 Ape,🐔 Høne,🐧 Pingvin,🐦 Fugl,🐤 Kylling,🦆 And,🐴 Hest,🐝 Bie,🐞 Marihøne,🐢 Skilpadde|🦉 Ugle,🦋 Sommerfugl,🐙 Blekksprut,🦀 Krabbe,🐬 Delfin,🐳 Hval,🦒 Sjiraff,🦓 Sebra,🦔 Pinnsvin,🦦 Oter,🦥 Dovendyr,🐿️ Ekorn,🦩 Flamingo|🦄 Enhjørning,🦖 T-rex,🦕 Langhals,🦚 Påfugl,🦜 Papegøye,🦈 Hai,🐆 Gepard,🦌 Hjort|🐉 Drage,🧜‍♀️ Havfrue,🌟 Superstjerne"
  .split("|").flatMap((g, r) => g.split(",").map(s => { const i = s.indexOf(" "); return { e: s.slice(0, i), n: s.slice(i + 1), r: r + 1 }; }));
const RAR = ["", "Vanlig", "Sjelden", "Episk", "Legendarisk"];
const AVAS = ["🦊", "🐼", "🐱", "🐶", "🐰", "🐸", "🐨", "🐯", "🐧", "🐢"];
const LVL_NAMES = ["Nybegynner", "Lærling", "Oppdager", "Stifinner", "Tenker", "Utforsker", "Ekspert", "Mester", "Stormester", "Legende"];
const SUBJ = { math: ["Matte", "tag"], en: ["Engelsk", "tag en"], no: ["Norsk", "tag no"] };
const BASIC = ["add", "sub", "mul", "div"];
const THEME_POOL = ["word", "frac", "dec", "meas", "geo", "time", "fig", "sym", "trans", "circle", "vol", "prog", "pct", "chart", "stat", "neg", "order", "eco", "eq", "ineq"];
const PAPER = ["word", "pct", "eco", "vol"];
const INIT_LVL = { add: 3, sub: 3, mul: 2, div: 2, word: 1, frac: 1, dec: 1, meas: 1, geo: 1, time: 1 };
const INTERVAL = [0, 1, 2, 4, 7, 14, 30];

// ================= LAGRING =================
let S, storageOK = true;
function fresh() {
  return { v: 1, name: "", ava: "🦊", created: today(), xp: 0, gems: 30, streak: { n: 0, best: 0, last: null, shields: 0 },
    days: {}, plan: null, skills: {}, words: {}, gseen: {}, sdone: {}, readDone: [], mistakes: [], stickers: {}, badges: {}, wk: {}, texts: [],
    stats: { rounds: 0, perfect: 0, bestCombo: 0, fixed: 0, daysFull: 0, early: 0, pathFull: 0, weeks: 0 }, set: { sound: true, rate: 0.9, pin: "", goal: 15 } };
}
function load() {
  try { const raw = localStorage.getItem(KEY); S = raw ? Object.assign(fresh(), JSON.parse(raw)) : fresh(); }
  catch (e) { storageOK = false; S = fresh(); }
  S.stats = Object.assign(fresh().stats, S.stats); S.set = Object.assign(fresh().set, S.set); S.wk = S.wk || {}; S.texts = S.texts || [];
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { if (storageOK) { storageOK = false; toast("Obs! Fremgangen kan ikke lagres i denne nettleseren."); } } }
load();
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}

// ================= HJELPERE FOR STATUS =================
const day = (d = today()) => (S.days[d] ||= { r: 0, xp: 0, c: 0, t: 0, s: 0, m: 0, g: 0 });
const monday = (ds = today()) => { const [y, m, d] = ds.split("-").map(Number); const dow = (new Date(y, m - 1, d).getDay() + 6) % 7; return addDays(ds, -dow); };
const weekSecs = (mon = monday()) => { let t = 0; for (let i = 0; i < 7; i++) { const d = S.days[addDays(mon, i)]; if (d) t += d.s || 0; } return t; };
const totalMin = () => Math.floor(sum(Object.values(S.days).map(d => d.s || 0)) / 60);
const fmtMS = s => { s = Math.floor(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? `${h}:${p2(m)}:${p2(s % 60)}` : `${m}:${p2(s % 60)}`; };
const todayMin = () => Math.floor((S.days[today()] ? S.days[today()].s : 0) / 60);
function sk(id) { return (S.skills[id] ||= { l: INIT_LVL[id] || 1, run: 0, wr: 0, h: [], a: 0, c: 0 }); }
const acc = s => s && s.h.length ? sum(s.h) / s.h.length : null;
function lvlInfo(xp) { let n = 1; while (xp >= 75 * (n + 1) * n) n++; const lo = 75 * n * (n - 1), hi = 75 * (n + 1) * n; return { n, name: LVL_NAMES[Math.min(n - 1, 9)] + (n > 10 ? " " + (n - 9) : ""), p: (xp - lo) / (hi - lo), toNext: hi - xp }; }
function liveStreak() { const st = S.streak; if (!st.last) return 0; const g = diffDays(st.last, today()); if (g <= 1) return st.n; if (g - 1 <= st.shields) return st.n; return 0; }
const doneToday = () => S.streak.last === today();
const learnedWords = () => Object.values(S.words).filter(w => w.b >= 4).length;
const sk0 = k => (S.skills[k] ? S.skills[k].l : (INIT_LVL[k] || 1));
function unlocked(k) { const st = SKILL_START[k]; if (!st || today() >= st) return true; const base = ["frac", "dec", "meas", "geo", "word", "fig", "sym", "circle", "vol"]; return sum(base.map(sk0)) / base.length >= 3.5; }
function pickTheme() {
  const pool = THEME_POOL.filter(unlocked), t = today();
  const w = pool.map(k => { const s = S.skills[k], ds = s && s.last ? Math.min(14, diffDays(s.last, t)) : 14, a = acc(s); return (ds + 1) * (a == null ? 1.3 : 1.4 - a); });
  const out = []; for (let n = 0; n < 2 && pool.length; n++) { let r = Math.random() * sum(w), i = 0; for (; i < pool.length; i++) { r -= w[i]; if (r <= 0) break; } i = Math.min(i, pool.length - 1); out.push(pool[i]); pool.splice(i, 1); w.splice(i, 1); }
  return out;
}
function ensurePlan() { const d = today(); if (!S.plan || S.plan.d !== d || S.plan.done.length !== 5) { S.plan = { d, done: [0, 0, 0, 0, 0], chest: false, theme: pickTheme() }; save(); } }
function planSteps() {
  const dn = dayNum(S.plan.d), nv = ((dn % 3) + 3) % 3, ev = (((dn + 1) % 3) + 3) % 3;
  return [
    { id: "calc", subj: "math", t: "Regning", s: "Hoderegning" },
    { id: "vocab", subj: "en", t: "Gloser", s: "Ord og staving" },
    { id: "theme", subj: "math", t: "Mattetema", s: (S.plan.theme || []).map(k => MATH_SKILLS[k]).join(" og ") },
    { id: "no" + nv, subj: "no", t: "Norsk", s: ["Rettskriving", "Grammatikk og språk", "Lesing og sjanger"][nv] },
    { id: "en" + ev, subj: "en", t: "Engelsk", s: ["Grammatikk", "Lesing og lytting", "Samtale og kultur"][ev] }
  ];
}

// ================= LYD, TALE, EFFEKTER =================
let AC;
function beep(seq) {
  if (!S.set.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume();
    const t0 = AC.currentTime;
    seq.forEach(([f, d, st]) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t0 + st); g.gain.exponentialRampToValueAtTime(0.16, t0 + st + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + st + d); o.connect(g).connect(AC.destination); o.start(t0 + st); o.stop(t0 + st + d + 0.05); });
  } catch (e) {}
}
const SND = { ok: [[660, .12, 0], [990, .2, .1]], bad: [[260, .18, 0], [200, .25, .12]], win: [[523, .14, 0], [659, .14, .13], [784, .14, .26], [1046, .35, .39]], pop: [[880, .06, 0], [1320, .1, .05]] };
const TTS = {
  ok: "speechSynthesis" in window, v: null,
  init() { if (!this.ok) return; const pv = () => { try { const vs = speechSynthesis.getVoices(); this.v = vs.find(v => /en[-_]GB/i.test(v.lang) && /Daniel|Kate|Serena|Arthur|Martha|Stephanie/i.test(v.name)) || vs.find(v => /en[-_]GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null; } catch (e) {} }; pv(); try { speechSynthesis.onvoiceschanged = pv; } catch (e) {} },
  say(t) { if (!this.ok || !t) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = this.v ? this.v.lang : "en-GB"; if (this.v) u.voice = this.v; u.rate = S.set.rate; speechSynthesis.speak(u); } catch (e) {} }
};
TTS.init();
function confetti() {
  if (reduced) return;
  const c = document.createElement("canvas"); c.id = "fx"; document.body.appendChild(c);
  const x = c.getContext("2d"), dp = devicePixelRatio || 1, W = c.width = innerWidth * dp, H = c.height = innerHeight * dp;
  const cols = ["#ff5a36", "#ffc21a", "#3f8cff", "#2f9e44", "#2bb3d9", "#ff7aa5"];
  const P = Array.from({ length: 150 }, () => ({ x: W / 2 + (Math.random() - .5) * W * .4, y: H * .38, vx: (Math.random() - .5) * 15 * dp, vy: (-Math.random() * 15 - 4) * dp, s: (7 + Math.random() * 6) * dp, c: cols[Math.random() * cols.length | 0], r: Math.random() * 6 }));
  let f = 0; const step = () => { x.clearRect(0, 0, W, H); for (const p of P) { p.vy += .42 * dp; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += .18; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); } if (++f < 120) requestAnimationFrame(step); else c.remove(); }; step();
}
const toastQ = []; let toastOn = false;
function toast(msg) { toastQ.push(msg); if (!toastOn) nextToast(); }
function nextToast() { const m = toastQ.shift(); if (!m) { toastOn = false; return; } toastOn = true; const d = document.createElement("div"); d.className = "toast"; d.textContent = m; document.body.appendChild(d); setTimeout(() => { d.remove(); nextToast(); }, 2400); }

// ================= ENGELSKE OPPGAVER =================
const VBY = Object.fromEntries(VOCAB.map(v => [v.id, v]));
function distract(v, key, n = 3) { const same = shuffle(VOCAB.filter(w => w.theme === v.theme && w.id !== v.id)); const other = shuffle(VOCAB.filter(w => w.theme !== v.theme)); const out = []; for (const w of same.concat(other)) { if (out.length >= n) break; if (w[key] !== v[key] && !out.includes(w[key])) out.push(w[key]); } return out; }
function vq(v, mode) {
  const b = S.words[v.id] ? S.words[v.id].b : 0;
  if (!mode) { if (b <= 1) mode = pick(TTS.ok ? ["en2no", "listen", "no2en"] : ["en2no", "no2en"]); else if (b === 2) mode = v.en.includes(" ") ? "no2en" : "tiles"; else mode = "type"; }
  const base = { subj: "en", ref: v.id, vmode: mode, say: v.en, explain: `<b>${esc(v.en)}</b> = ${esc(v.no)}`, tag: "Gloser" };
  if (mode === "intro") return { ...base, kind: "intro", skill: "vocab", prompt: "" };
  if (mode === "no2en") { const m = mc([v.en, ...distract(v, "en")], v.en); return { ...base, ...m, skill: "vocab", prompt: `<p>Hva heter <b>${esc(v.no)}</b> på engelsk?</p>` }; }
  if (mode === "en2no") { const m = mc([v.no, ...distract(v, "no")], v.no); return { ...base, ...m, skill: "vocab", speakBtn: true, prompt: `<p>Hva betyr dette ordet?</p><div class="word">${esc(v.en)}</div>` }; }
  if (mode === "listen") { const m = mc([v.en, ...distract(v, "en")], v.en); return { ...base, ...m, skill: "vocab", auto: true, prompt: `<p>Hør og velg ordet du hører.</p><div class="center"><button class="speak huge" data-act="say" aria-label="Spill av ordet">${IC.speaker}</button></div>` }; }
  if (mode === "tiles") { const letters = v.en.split(""); const abc = "abcdeghiklmnoprstuw"; const extra = [pick(abc.split("")), pick(abc.split(""))]; return { ...base, kind: "tiles", skill: "spell", tag: "Staving", tiles: shuffle(letters.concat(extra)), ans: v.en, prompt: `<p>Stav <b>${esc(v.no)}</b> på engelsk.</p>` }; }
  return { ...base, kind: "text", skill: "spell", tag: "Staving", ans: v.en, speakBtn: TTS.ok, prompt: `<p>Skriv <b>${esc(v.no)}</b> på engelsk.</p>` };
}
function gq(item) {
  const r = GRAM_RULES[item.cat], right = item.opts[0];
  const filled = right === "—" ? item.s.replace("___ ", "") : item.s.replace("___", right);
  const m = mc(item.opts, right);
  return { ...m, subj: "en", skill: "g_" + item.cat, ref: item.id, tag: "Grammatikk · " + r.name, say: filled, prompt: `<p>Velg ordet som passer.</p><p class="story">${esc(item.s).replace("___", '<span class="blank">?</span>')}</p>`, explain: `<i>${esc(filled)}</i><br><b>Regel:</b> ${esc(r.rule)}` };
}
function sq(i) {
  const [no, en] = SENTENCES[i]; const words = en.split(" "); const low = new Set(words.map(w => w.toLowerCase().replace(/[.,?!]/g, "")));
  const pool = shuffle(SENTENCES.filter((_, k) => k !== i).flatMap(s => s[1].split(" ").map(w => w.replace(/[.,?!]/g, ""))).filter(w => !low.has(w.toLowerCase())));
  const extra = [...new Set(pool)].slice(0, 2);
  return { subj: "en", kind: "order", skill: "sent", ref: i, tag: "Setninger", tiles: shuffle(words.concat(extra)), ans: en, say: en, prompt: `<p>Bygg setningen på engelsk:</p><p class="story"><b>${esc(no)}</b></p>`, explain: `Riktig: <i>${esc(en)}</i>` };
}
function rq(ti, qi) {
  const T = READINGS[ti], [qq, os, qn] = T.q[qi], opts = os.split("|"); const m = mc(opts, opts[0]);
  const gl = T.gl.split(";").map(x => x.split("=")).map(([a, b]) => `<b>${esc(a)}</b> = ${esc(b)}`).join(" · ");
  return { ...m, subj: "en", skill: "read", ref: [ti, qi], tag: "Lesing", passage: `<div class="passage"><div class="row" style="justify-content:space-between"><h3>${esc(T.t)}</h3>${TTS.ok ? `<button class="speak" data-act="sayp" aria-label="Les teksten høyt">${IC.speaker}</button>` : ""}</div><div>${esc(T.txt)}</div><div class="gloss">${gl}</div></div>`, sayp: T.txt, prompt: `<p class="story" style="margin-bottom:2px"><b>${esc(qq)}</b></p><p class="small muted">${esc(qn || "")}</p>`, explain: `Svaret står i teksten: <i>${esc(opts[0])}</i>.` };
}
const splitQ = (s, quoteCls = "story") => { const i = s.indexOf(" – "); return i > 0 ? `<p>${esc(s.slice(0, i))}</p><p class="${quoteCls}">${esc(s.slice(i + 3))}</p>` : `<p class="story">${esc(s)}</p>`; };
function nq(item) {
  const r = NO_RULES[item.cat], right = item.opts[0], m = mc(item.opts, right); let prompt, explain;
  if (item.s.includes("___")) { const filled = item.s.replace("___", right); prompt = `<p>Velg riktig skrivemåte.</p><p class="story">${esc(item.s).replace("___", '<span class="blank">?</span>')}</p>`; explain = `<i>${esc(filled)}</i><br><b>Regel:</b> ${esc(r.rule)}`; }
  else if (item.cat === "ordkl") { prompt = `<p>Hvilken ordklasse er det uthevede ordet?</p><p class="story">${esc(item.s).replace(/\[\[(.+?)\]\]/, '<b class="hl">$1</b>')}</p>`; explain = `<b>${esc(right)}</b>. ${esc(r.rule)}`; }
  else { prompt = splitQ(item.s); explain = `Riktig: <b>${esc(right)}</b>.<br>${esc(r.rule)}`; }
  return { ...m, subj: "no", skill: "n_" + item.cat, ref: item.id, tag: "Norsk · " + r.name, prompt, explain };
}
function xq(item) { const r = EN_RULES[item.cat], right = item.opts[0], m = mc(item.opts, right); return { ...m, subj: "en", skill: "e_" + item.cat, ref: item.id, tag: "Engelsk · " + r.name, say: item.cat === "talk" ? right : "", prompt: splitQ(item.s), explain: `Riktig: <b>${esc(right)}</b>.<br>${esc(r.rule)}` }; }
function lq(i) { const [sent, qq, qn, os] = LISTEN[i], opts = os.split("|"), m = mc(opts, opts[0]); return { ...m, subj: "en", skill: "listen", ref: i, tag: "Engelsk · Lytting", auto: TTS.ok, say: sent, prompt: TTS.ok ? `<p>Hør og svar. Trykk for å høre igjen.</p><div class="center"><button class="speak huge" data-act="say" aria-label="Hør setningen">${IC.speaker}</button></div><p class="story" style="margin-bottom:2px"><b>${esc(qq)}</b></p><p class="small muted">${esc(qn)}</p>` : `<p>Les og svar.</p><p class="story"><i>${esc(sent)}</i></p><p class="story" style="margin-bottom:2px"><b>${esc(qq)}</b></p><p class="small muted">${esc(qn)}</p>`, explain: `Setningen var: <i>${esc(sent)}</i>` }; }
function rq2(ti, qi) {
  const T = READINGS2[ti], [qq, os, qn] = T.q[qi], opts = os.split("|"), m = mc(opts, opts[0]);
  const gl = T.gl.split(";").map(x => x.split("=")).map(([a, b]) => `<b>${esc(a)}</b> = ${esc(b)}`).join(" · ");
  return { ...m, subj: "en", skill: "read", ref: ["b", ti, qi], tag: "Engelsk · Lesing", passage: `<div class="passage"><div class="row" style="justify-content:space-between"><h3>${esc(T.t)}</h3>${TTS.ok ? `<button class="speak" data-act="sayp" aria-label="Les teksten høyt">${IC.speaker}</button>` : ""}</div><div>${esc(T.txt)}</div><div class="gloss">${gl}</div></div>`, sayp: T.txt, prompt: `<p class="story" style="margin-bottom:2px"><b>${esc(qq)}</b></p><p class="small muted">${esc(qn)}</p>`, explain: `Svaret står i teksten: <i>${esc(opts[0])}</i>.` };
}
function nrq(ti, qi) {
  const T = NO_READ[ti], [qq, os] = T.q[qi], opts = os.split("|"), m = mc(opts, opts[0]);
  return { ...m, subj: "no", skill: "nread", ref: ti * 10 + qi, tag: "Norsk · Lesing", passage: `<div class="passage"><h3>${esc(T.t)}</h3><div class="small muted" style="margin-bottom:6px">${esc(T.lang)}</div><div style="white-space:pre-line">${esc(T.txt)}</div></div>`, prompt: `<p class="story"><b>${esc(qq)}</b></p>`, explain: `Riktig: <b>${esc(opts[0])}</b>. Les teksten igjen og finn stedet der svaret står.` };
}
function wq(subj) {
  const list = subj === "no" ? WRITE_NO : WRITE_EN, used = S.texts.filter(t => t.subj === subj).map(t => t.p);
  const left = list.filter(w => !used.includes(w.p)); const w = left.length ? left[0] : pick(list);
  return { kind: "write", subj, skill: subj === "no" ? "n_write" : "e_write", tag: (subj === "no" ? "Norsk" : "Engelsk") + " · Skriveoppgave", wp: w.p, prompt: `<p class="story"><b>${esc(w.p)}</b></p><div class="small"><b>Sjekkliste:</b><ul class="tips">${w.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`, explain: "" };
}
function pickItems(ITEMS, n, cats, build) {
  const out = [], used = new Set(), skillOf = it => (ITEMS === NORSK ? "n_" : ITEMS === ENMORE ? "e_" : "g_") + it.cat;
  for (let k = 0; k < n; k++) {
    const cw = cats.map(c => { const a = acc(S.skills[(ITEMS === NORSK ? "n_" : ITEMS === ENMORE ? "e_" : "g_") + c]); return a == null ? 1 : 0.35 + (1 - a) * 1.8; });
    let r = Math.random() * sum(cw), c = cats[cats.length - 1]; for (let i = 0; i < cats.length; i++) { r -= cw[i]; if (r <= 0) { c = cats[i]; break; } }
    const items = ITEMS.filter(g => g.cat === c && !used.has(g.id)); if (!items.length) continue;
    const iw = items.map(g => { const s = S.gseen[g.id]; return !s ? 1.5 : s.w ? 3 : 1 / (1 + s.c); });
    let q = Math.random() * sum(iw), it = items[0]; for (let i = 0; i < items.length; i++) { q -= iw[i]; if (q <= 0) { it = items[i]; break; } }
    used.add(it.id); out.push(build(it));
  }
  return out;
}
const pickNorsk = (n, cats) => pickItems(NORSK, n, cats, nq);
const pickEnMore = (n, cats) => pickItems(ENMORE, n, cats, xq);
const pickListen = n => shuffle(LISTEN.map((_, i) => i)).slice(0, n).map(lq);
const useLevel2 = () => today() >= "2027-08-01" || READINGS.every((_, i) => S.readDone.includes(i));
function readBlock() { if (useLevel2()) { const left = READINGS2.map((_, i) => i).filter(i => !S.readDone.includes("b" + i)); const t = left.length ? left[0] : R(0, READINGS2.length - 1); return [0, 1, 2].map(i => rq2(t, i)); } const t = pickReading(); return [0, 1, 2].map(i => rq(t, i)); }
function noReadBlock() { const left = NO_READ.map((_, i) => i).filter(i => !S.readDone.includes("n" + i)); const t = left.length ? left[0] : R(0, NO_READ.length - 1); return [0, 1, 2].map(i => nrq(t, i)); }
function pickGrammar(n, cat) {
  const out = [], used = new Set();
  for (let k = 0; k < n; k++) {
    let c = cat;
    if (!c) { const cats = Object.keys(GRAM_RULES); const w = cats.map(x => { const a = acc(S.skills["g_" + x]); return a == null ? 1 : 0.35 + (1 - a) * 1.8; }); let r = Math.random() * sum(w); c = cats[cats.length - 1]; for (let i = 0; i < cats.length; i++) { r -= w[i]; if (r <= 0) { c = cats[i]; break; } } }
    const items = GRAMMAR.filter(g => g.cat === c && !used.has(g.id)); if (!items.length) continue;
    const iw = items.map(g => { const s = S.gseen[g.id]; return !s ? 1.5 : s.w ? 3 : 1 / (1 + s.c); });
    let r = Math.random() * sum(iw), pickd = items[0]; for (let i = 0; i < items.length; i++) { r -= iw[i]; if (r <= 0) { pickd = items[i]; break; } }
    used.add(pickd.id); out.push(gq(pickd));
  }
  return out;
}
function pickSentences(n) { const idx = SENTENCES.map((_, i) => i).sort((a, b) => (S.sdone[a] || 0) - (S.sdone[b] || 0) || Math.random() - .5); return shuffle(idx.slice(0, Math.max(n, 6))).slice(0, n).map(sq); }
function pickReading() { const left = READINGS.map((_, i) => i).filter(i => !S.readDone.includes(i)); return left.length ? left[0] : R(0, READINGS.length - 1); }
function vocabRound(n = 10) {
  const t = today(), W = S.words;
  const due = shuffle(VOCAB.filter(v => W[v.id] && W[v.id].due <= t)).sort((a, b) => W[a.id].b - W[b.id].b);
  const fresh = VOCAB.filter(v => !W[v.id]);
  const nNew = Math.min(fresh.length, due.length > 14 ? 2 : due.length > 6 ? 3 : 4);
  const out = []; const used = new Set();
  for (const v of fresh.slice(0, nNew)) { out.push(vq(v, "intro"), vq(v, "no2en")); used.add(v.id); }
  const rest = [];
  for (const v of due) { if (rest.length + nNew >= n) break; rest.push(vq(v)); used.add(v.id); }
  const known = shuffle(VOCAB.filter(v => W[v.id] && !used.has(v.id)));
  while (rest.length + nNew < n && known.length) { const v = known.pop(); rest.push(vq(v)); used.add(v.id); }
  let g = nNew + rest.length, extra = 0;
  for (const v of fresh.slice(nNew)) { if (g >= n || nNew + extra >= 6) break; out.push(vq(v, "intro"), vq(v, "no2en")); extra++; g++; }
  const newOnes = fresh.slice(0, nNew + extra); let k = 0;
  while (g < n && newOnes.length) { rest.push(vq(newOnes[k % newOnes.length], k % 2 || !TTS.ok ? "en2no" : "listen")); k++; g++; }
  return out.concat(shuffle(rest));
}
function spellRound(n = 8) { const ws = shuffle(VOCAB.filter(v => S.words[v.id] && S.words[v.id].b >= 1)); if (ws.length < 4) return vocabRound(n); return ws.slice(0, n).map(v => vq(v, v.en.includes(" ") || Math.random() < .5 ? "type" : "tiles")); }

// ================= MATTEOPPGAVER =================
function mq(skill) { const s = sk(skill); const g = GEN[skill](s.l); const plain = strip(g.prompt).replace(/(\d)\u202f(\d)/g, "$1$2"); const paper = PAPER.includes(skill) && /\b\d{3,}\b/.test(plain); return { ...g, paper, subj: "math", skill, tag: MATH_SKILLS[skill] + " · nivå " + s.l }; }
function weightedSkills(list, n) { const w = list.map(x => { const a = acc(S.skills[x]); return a == null ? 1.2 : 0.6 + (1 - a) * 2.2; }); const out = []; for (let k = 0; k < n; k++) { let r = Math.random() * sum(w), c = list[0]; for (let i = 0; i < list.length; i++) { r -= w[i]; if (r <= 0) { c = list[i]; break; } } out.push(c); } return out; }

// ================= RUNDER =================
let RUN = null;
function buildRound(id) {
  const dn = dayNum(today());
  if (id === "calc") { const ext = ["dec", "pct", "neg", "order"].filter(unlocked); return shuffle(weightedSkills(BASIC, ext.length ? 6 : 10).concat(ext.length ? weightedSkills(ext, 4) : []).map(mq)); }
  if (id === "theme") { ensurePlan(); const th0 = (S.plan.theme || []).filter(k => MATH_SKILLS[k]); const th = th0.length ? th0 : pickTheme(); return shuffle(th.flatMap(k => Array.from({ length: th.length > 1 ? 4 : 8 }, () => mq(k)))); }
  if (id === "no0") return pickNorsk(8, ["ogaa", "dobb", "kj", "stum", "saer", "verb", "subst", "adj", "tegn"]).concat(dn % 4 === 1 ? [wq("no")] : []);
  if (id === "no1") return pickNorsk(8, ["ordkl", "setn", "nyn", "nabo", "verb", "subst", "sam"]).concat(dn % 4 === 1 ? [wq("no")] : []);
  if (id === "no2") return noReadBlock().concat(pickNorsk(4, ["virk", "sjanger", "kilde", "etikk"])).concat(dn % 4 === 1 ? [wq("no")] : []);
  if (id === "en0") { const g = pickGrammar(6), s = pickSentences(3); return [g[0], g[1], s[0], g[2], g[3], s[1], g[4], g[5], s[2]].filter(Boolean).concat(dn % 4 === 3 ? [wq("en")] : []); }
  if (id === "en1") return readBlock().concat(pickListen(3), pickGrammar(2)).concat(dn % 4 === 3 ? [wq("en")] : []);
  if (id === "en2") return shuffle(pickEnMore(6, ["talk", "culture", "cognate", "wclass"]).concat(pickListen(2), pickSentences(1))).concat(dn % 4 === 3 ? [wq("en")] : []);
  if (id === "p_nread") return noReadBlock();
  if (id === "p_nwrite") return [wq("no")];
  if (id === "p_ewrite") return [wq("en")];
  if (id === "p_listen") return pickListen(8);
  if (id === "p_read2") return readBlock();
  if (id.startsWith("p_n_")) return pickNorsk(8, [id.slice(4)]);
  if (id.startsWith("p_e_")) return pickEnMore(8, [id.slice(4)]);
  if (id === "theme0") return Array.from({ length: 7 }, () => mq("word"));
  if (id === "theme1") return shuffle(weightedSkills(["frac", "dec"], 8).map(mq));
  if (id === "theme2") return shuffle(weightedSkills(["meas", "geo", "time"], 8).map(mq));
  if (id === "vocab") return vocabRound(10);
  if (id === "gram") { const g = pickGrammar(7), s = pickSentences(3); return [g[0], g[1], s[0], g[2], g[3], s[1], g[4], g[5], s[2], g[6]].filter(Boolean); }
  if (id === "read") { const t = pickReading(); const g = pickGrammar(4), s = pickSentences(2); return [rq(t, 0), rq(t, 1), rq(t, 2), g[0], s[0], g[1], g[2], s[1], g[3]].filter(Boolean); }
  // øvemodus
  if (id === "p_vocab") return vocabRound(10);
  if (id === "p_spell") return spellRound(8);
  if (id === "p_sent") return pickSentences(8);
  if (id === "p_read") { const a = pickReading(); let b = R(0, READINGS.length - 1); if (b === a) b = (a + 1) % READINGS.length; return [0, 1, 2].map(i => rq(a, i)).concat([0, 1, 2].map(i => rq(b, i))); }
  if (id === "p_fix") return S.mistakes.slice(-10).reverse().map(m => { const q = rebuild(m.q); q.mid = m.id; return q; });
  if (id.startsWith("p_g_")) return pickGrammar(8, id.slice(4));
  if (id.startsWith("p_m_")) return Array.from({ length: 8 }, () => mq(id.slice(4)));
  return [];
}
function rebuild(q) { if (q.skill === "vocab" || q.skill === "spell") return vq(VBY[q.ref], q.vmode); if (q.skill && q.skill.startsWith("g_")) return gq(GRAMMAR.find(g => g.id === q.ref)); if (q.skill && q.skill.startsWith("n_") && q.kind !== "write") return nq(NORSK.find(g => g.id === q.ref)); if (q.skill && q.skill.startsWith("e_") && q.kind !== "write") return xq(ENMORE.find(g => g.id === q.ref)); if (q.skill === "listen") return lq(q.ref); if (q.skill === "nread") return nrq(Math.floor(q.ref / 10), q.ref % 10); if (q.skill === "sent") return sq(q.ref); if (q.skill === "read") return q.ref[0] === "b" ? rq2(q.ref[1], q.ref[2]) : rq(q.ref[0], q.ref[1]); return JSON.parse(JSON.stringify(q)); }
function startRound(id, planIdx, title) {
  const qs = buildRound(id); if (!qs.length) { toast("Ingen oppgaver her ennå."); return; }
  RUN = { id, planIdx, title, queue: qs.map(q => ({ q, tries: 0 })), i: 0, total: qs.length, okCount: 0, xp: 0, secs: 0, tXp: 0, first: 0, firstOk: 0, combo: 0, best: 0, start: Date.now(), qStart: Date.now(), inp: null, answered: false };
  showQ();
}
const curE = () => RUN.queue[RUN.i];

function showQ() {
  const e = curE(), q = e.q; RUN.inp = { val: "", sel: -1, built: [] }; RUN.answered = false; RUN.qStart = Date.now();
  const tagc = SUBJ[q.subj][1];
  let body = "", ans = "", btn = "Sjekk";
  if (q.kind === "intro") {
    const v = VBY[q.ref];
    body = `<p>Nytt ord!</p><div class="center" style="margin:10px 0 6px"><div class="word">${esc(v.en)}</div><div style="font-size:21px;margin:6px 0 14px">${esc(v.no)}</div>${TTS.ok ? `<button class="speak huge" data-act="say" aria-label="Hør ordet">${IC.speaker}</button>` : ""}</div><p class="muted small center">Les ordet høyt selv også. Om litt kommer det en oppgave med ordet.</p>`;
    btn = "Jeg har lært det";
  } else body = (q.paper ? `<div class="paper">${IC.pencil} Store tall: regn ut på ark før du skriver svaret.</div>` : "") + (q.passage || "") + q.prompt + (q.speakBtn && TTS.ok ? `<div class="center"><button class="speak" data-act="say" aria-label="Hør ordet">${IC.speaker}</button></div>` : "");
  if (q.kind === "mc") {
    const short = q.choices.every(c => String(c).length <= 7) && q.choices.length === 4;
    ans = `<div class="choices ${short || q.fmt === "html" ? "two" : ""}">${q.choices.map((c, i) => `<button class="choice" data-act="choice" data-arg="${i}">${q.fmt === "frac" ? fr(...String(c).split("/")) : q.fmt === "html" ? c : esc(c)}</button>`).join("")}</div>`;
  } else if (q.kind === "num") {
    ans = `<div class="numout"><div class="f empty" id="nf">?</div>${q.unit ? `<span class="u">${esc(q.unit)}</span>` : ""}</div><div class="pad">${["1", "2", "3", "4", "5", "6", "7", "8", "9", q.minus ? "−" : ",", "0", "⌫"].map(k => `<button data-act="key" data-arg="${k}" aria-label="${k === "⌫" ? "Slett" : k}">${k}</button>`).join("")}</div>`;
  } else if (q.kind === "text") {
    ans = `<input class="txt" id="txt" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Skriv på engelsk" aria-label="Svar">`;
  } else if (q.kind === "balance") {
    q.cur = Object.assign({}, q.st); ans = `<div id="bal"></div>`;
  } else if (q.kind === "write") {
    ans = `<textarea class="write" id="wr" placeholder="Skriv her …" aria-label="Teksten din"></textarea><div class="small muted" id="wc">0 tegn · minst 80 for å levere</div>`; btn = "Lever teksten";
  } else if (q.kind === "tiles" || q.kind === "order") {
    ans = `<div class="build" id="build"></div><div class="bank">${q.tiles.map((t, i) => `<button class="chip ${q.kind === "tiles" ? "letter" : ""}" data-act="chip" data-arg="${i}">${t === " " ? "␣" : esc(t)}</button>`).join("")}</div>`;
  }
  app.innerHTML = `<div class="qtop"><button class="iconbtn" data-act="quit" aria-label="Avslutt">${IC.x}</button><div class="prog"><i style="width:${Math.round(RUN.okCount / RUN.total * 100)}%"></i></div><span class="tmr" id="tmr">${IC.clock} ${fmtMS(day().s)}</span></div>
  <div class="qcard"><div class="qkind"><span class="${tagc}">${SUBJ[q.subj][0]}</span>${esc(q.tag || "")}${e.tries ? " · prøv igjen" : ""}${RUN.combo >= 3 ? ` <span class="combo">· ${RUN.combo} på rad</span>` : ""}</div><div class="qbody">${body}</div></div>
  <div class="answer">${ans}</div>
  <div class="dock"><div class="in"><button class="btn wide" id="go" data-act="${q.kind === "intro" ? "intro" : q.kind === "write" ? "submitw" : "check"}" ${q.kind === "intro" ? "" : "disabled"}>${btn}</button></div></div>`;
  window.scrollTo(0, 0);
  if (q.kind === "text") { const t = document.getElementById("txt"); t.addEventListener("input", () => { RUN.inp.val = t.value; setGo(t.value.trim().length > 0); }); t.addEventListener("keydown", ev => { if (ev.key === "Enter" && t.value.trim()) { ev.preventDefault(); act("check"); } }); setTimeout(() => { try { t.focus(); } catch (x) {} }, 50); }
  if (q.kind === "balance") renderBalance();
  if (q.kind === "write") { const t = document.getElementById("wr"), wc = document.getElementById("wc"); t.addEventListener("input", () => { const n = t.value.trim().length; wc.textContent = `${n} tegn · minst 80 for å levere`; setGo(n >= 80); }); }
  if ((q.auto || q.kind === "intro") && TTS.ok) TTS.say(q.say);
}
const setGo = on => { const g = document.getElementById("go"); if (g) g.disabled = !on; };
function balanceSvg(st, sym) {
  const W = 320, H = 200, items = (cx, n, boxes) => { let o = "", i = 0; const tot = n + boxes, perRow = 5, sz = 22; for (let j = 0; j < tot; j++) { const row = Math.floor(j / perRow), col = j % perRow, rowN = Math.min(perRow, tot - row * perRow), x = cx - rowN * sz / 2 + col * sz + sz / 2, y = 150 - row * sz - sz / 2 - 2; if (j < boxes) o += `<rect x="${x - 10}" y="${y - 10}" width="20" height="20" rx="4" fill="var(--mathc)" stroke="#b84a1f" stroke-width="1.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="#fff" style="font:800 14px Nunito,sans-serif">${sym ? "x" : "?"}</text>`; else o += `<circle cx="${x}" cy="${y}" r="9" fill="var(--enc)" stroke="#2a63bb" stroke-width="1.5"/>`; } return o; };
  return `<svg class="fig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Vekt i balanse"><polygon points="160,62 145,190 175,190" fill="var(--soft)"/><rect x="20" y="56" width="280" height="8" rx="4" fill="var(--ink)"/><circle cx="160" cy="60" r="7" fill="var(--star)"/><line x1="85" y1="64" x2="40" y2="152" stroke="var(--soft)" stroke-width="2"/><line x1="85" y1="64" x2="130" y2="152" stroke="var(--soft)" stroke-width="2"/><line x1="235" y1="64" x2="190" y2="152" stroke="var(--soft)" stroke-width="2"/><line x1="235" y1="64" x2="280" y2="152" stroke="var(--soft)" stroke-width="2"/><rect x="25" y="150" width="120" height="7" rx="3" fill="var(--ink)"/><rect x="175" y="150" width="120" height="7" rx="3" fill="var(--ink)"/>${items(85, st.c, st.k)}${items(235, st.r, 0)}</svg>`;
}
function renderBalance() {
  const q = curE().q, st = q.cur, el = document.getElementById("bal"); if (!el) return;
  const bx = q.sym ? "x" : "□", lhs = `${st.k > 1 ? st.k + (q.sym ? "" : " · ") : ""}${bx}${st.c ? " + " + st.c : ""}`, done = st.k === 1 && st.c === 0;
  el.innerHTML = `<div class="qcard" style="margin:0 0 12px;padding:12px">${balanceSvg(st, q.sym)}<div class="big" style="font-size:28px;margin:4px 0">${lhs} = ${st.r}</div><p class="small muted center" style="margin:0">${q.sym ? "x" : "Hver boks"} veier like mye. Hver kule veier 1.</p></div>` +
    (done ? `<p class="center"><b>Boksen står alene! Hvor mange kuler veier den?</b></p><div class="numout"><div class="f empty" id="nf">?</div></div><div class="pad">${["1", "2", "3", "4", "5", "6", "7", "8", "9", ",", "0", "⌫"].map(k => `<button data-act="key" data-arg="${k}" aria-label="${k === "⌫" ? "Slett" : k}">${k}</button>`).join("")}</div>`
      : `<div class="choices"><button class="choice" data-act="balsub" ${st.c ? "" : "disabled"}>Fjern 1 kule fra hver side</button>${st.k > 1 ? `<button class="choice" data-act="baldiv">Del begge sider i ${st.k} like grupper</button>` : ""}<button class="choice" data-act="balreset" style="font-size:16px">Start på nytt</button></div>`);
}
function renderBuild() {
  const q = curE().q, b = document.getElementById("build"); if (!b) return;
  b.innerHTML = RUN.inp.built.map((ti, pos) => `<button class="chip ${q.kind === "tiles" ? "letter" : ""}" data-act="unchip" data-arg="${pos}">${q.tiles[ti] === " " ? "␣" : esc(q.tiles[ti])}</button>`).join("");
  document.querySelectorAll(".bank .chip").forEach((c, i) => c.classList.toggle("used", RUN.inp.built.includes(i)));
  setGo(RUN.inp.built.length > 0);
}
const norm = s => String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, " ").trim();
function lev(a, b) { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
function evaluate(q) {
  const I = RUN.inp;
  if (q.kind === "mc") return { ok: I.sel === q.ans, given: q.choices[I.sel] };
  if (q.kind === "balance") { const v = Number(I.val.replace(",", ".")); return { ok: v === q.ans, given: I.val }; }
  if (q.kind === "num") { const v = Number(I.val.replace(/\s| /g, "").replace(",", ".").replace("−", "-")); return { ok: Number.isFinite(v) && Math.abs(v - q.ans) < 1e-6, given: I.val + (q.unit ? " " + q.unit : "") }; }
  if (q.kind === "text") { const ok = norm(I.val) === norm(q.ans); return { ok, given: I.val, near: !ok && lev(norm(I.val), norm(q.ans)) === 1 }; }
  const s = I.built.map(i => q.tiles[i]).join(q.kind === "tiles" ? "" : " ");
  return { ok: norm(s) === norm(q.ans), given: s };
}
const answerText = q => q.kind === "balance" ? String(q.ans) : q.kind === "mc" ? (q.fmt === "frac" ? String(q.choices[q.ans]) : q.fmt === "html" ? "[figur]" : q.choices[q.ans]) : q.kind === "num" ? nf(q.ans) + (q.unit ? " " + q.unit : "") : q.ans;
const answerHtml = q => q.kind === "mc" && q.fmt === "frac" ? fr(...String(q.choices[q.ans]).split("/")) : q.kind === "mc" && q.fmt === "html" ? q.choices[q.ans] : esc(answerText(q));
const PRAISE = ["Riktig!", "Supert!", "Kjempebra!", "Helt rett!", "Sånn ja!", "Knallbra!"];

function check() {
  if (RUN.answered) return; const e = curE(), q = e.q; const res = evaluate(q); RUN.answered = true; e.tries++;
  const first = e.tries === 1, d = day();
  let gain = 0;
  if (res.ok) { RUN.okCount++; RUN.combo++; RUN.best = Math.max(RUN.best, RUN.combo); gain = first ? 5 : 2; if (RUN.combo % 5 === 0) gain += 5; beep(SND.ok); }
  else { RUN.combo = 0; beep(SND.bad); if (e.tries < 2) RUN.queue.push({ q: rebuild(q), tries: e.tries }); else RUN.okCount++; }
  RUN.xp += gain;
  if (first) {
    RUN.first++; if (res.ok) RUN.firstOk++; d.t++; if (res.ok) d.c++;
    record(q, res.ok);
    if (!res.ok) addMistake(q, q.fmt === "html" ? "[figur]" : res.given);
    if (res.ok && q.mid) { S.mistakes = S.mistakes.filter(m => m.id !== q.mid); S.stats.fixed++; }
  }
  // marker svar visuelt
  document.querySelectorAll("[data-act=choice],[data-act=key],[data-act=chip],[data-act=unchip]").forEach(b => b.disabled = true);
  const t = document.getElementById("txt"); if (t) { t.disabled = true; t.blur(); }
  if (q.kind === "mc") { const bs = document.querySelectorAll(".choice"); bs[q.ans].classList.add("right"); if (!res.ok && RUN.inp.sel >= 0) bs[RUN.inp.sel].classList.add("wrong"); }
  if (q.subj === "en" && q.say && TTS.ok && (res.ok || q.skill !== "read")) TTS.say(q.say);
  const head = res.ok ? `${IC.check} ${pick(PRAISE)} <span class="muted small">+${gain} XP</span>` : `${IC.cross} ${res.near ? "Nesten! Én bokstav feil." : "Ikke helt."}`;
  const sol = res.ok ? "" : `<div>Riktig svar: <b>${answerHtml(q)}</b></div>`;
  const ex = (!res.ok || q.subj === "en") ? q.explain : "";
  const sheet = document.createElement("div"); sheet.className = "sheet " + (res.ok ? "ok" : "bad");
  sheet.innerHTML = `<div class="in"><h3>${head}</h3><div class="exp">${sol}${ex ? `<div>${ex}</div>` : ""}${!res.ok && e.tries < 2 ? `<div class="small muted" style="margin-top:6px">Du får prøve denne igjen senere i økta.</div>` : ""}</div><div class="sticky">${res.ok && q.subj === "math" && q.explain ? `<button class="btn ghost" data-act="why">Utregning</button>` : ""}<button class="btn wide ${res.ok ? "ok" : "bad"}" data-act="next">Fortsett</button></div></div>`;
  document.querySelector(".dock").remove(); app.appendChild(sheet);
  const pr = document.querySelector(".prog i"); if (pr) pr.style.width = Math.round(RUN.okCount / RUN.total * 100) + "%";
  save();
}
function record(q, ok) {
  const s = sk(q.skill); s.last = today(); s.a++; if (ok) s.c++; s.h.push(ok ? 1 : 0); if (s.h.length > 20) s.h.shift();
  if (q.subj === "math") {
    if (ok) { s.run++; s.wr = 0; if (s.run >= 4 && s.l < 5) { s.l++; s.run = 0; toast(`Nivå opp i ${MATH_SKILLS[q.skill]}! Nå nivå ${s.l}`); } }
    else { s.wr++; s.run = 0; if (s.wr >= 2 && s.l > 1) { s.l--; s.wr = 0; } }
  }
  if (q.skill === "vocab" || q.skill === "spell") { const w = (S.words[q.ref] ||= { b: 0, due: today(), a: 0, c: 0 }); w.a++; if (ok) { w.c++; w.b = Math.min(6, w.b + 1); w.due = addDays(today(), INTERVAL[w.b]); } else { w.b = 1; w.due = addDays(today(), 1); } }
  if (q.skill.startsWith("g_") || q.skill.startsWith("n_") || q.skill.startsWith("e_")) { const g = (S.gseen[q.ref] ||= { c: 0, w: false }); if (ok) { g.c++; g.w = false; } else g.w = true; }
  if (q.skill === "sent" && ok) S.sdone[q.ref] = (S.sdone[q.ref] || 0) + 1;
}
function addMistake(q, given) {
  if (q.mid) return;
  const keep = JSON.parse(JSON.stringify(q)); delete keep.mid;
  S.mistakes.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), d: today(), subj: q.subj, skill: q.skill, p: strip(q.prompt).slice(0, 160), a: answerText(q), g: String(given == null ? "" : given), q: keep });
  if (S.mistakes.length > 60) S.mistakes.splice(0, S.mistakes.length - 60);
}
function next() {
  const sh = document.querySelector(".sheet"); if (sh) sh.remove();
  RUN.i++; if (RUN.i >= RUN.queue.length) finishRound(); else showQ();
}
function finishRound() {
  const r = RUN, d = day(); r.xp += 10; const perfect = r.first > 0 && r.firstOk === r.first; let gems = 3;
  if (perfect) { r.xp += 10; gems += 3; S.stats.perfect++; }
  const lv0 = lvlInfo(S.xp).n; S.xp += r.xp; S.gems += gems; d.xp += r.xp;
  S.stats.rounds++; S.stats.bestCombo = Math.max(S.stats.bestCombo, r.best); if (new Date().getHours() < 8) S.stats.early = 1;
  for (const e of r.queue) { const q = e.q; let key = null; if (q.skill === "read") key = q.ref[0] === "b" ? "b" + q.ref[1] : q.ref[0]; if (q.skill === "nread") key = "n" + Math.floor(q.ref / 10); if (key != null && !S.readDone.includes(key)) S.readDone.push(key); }
  if (r.planIdx != null) { ensurePlan(); if (!S.plan.done[r.planIdx]) { S.plan.done[r.planIdx] = 1; d.r++; if (S.plan.done.every(Boolean)) S.stats.pathFull++; } }
  const lv1 = lvlInfo(S.xp);
  save(); checkBadges();
  const secs = r.secs, g = S.set.goal, mt = Math.floor(d.s / 60);
  const allDone = d.g && !S.plan.chest;
  app.innerHTML = `<div class="hero"><svg class="big-ico" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#ffc21a" stroke="#e0a100" stroke-width=".8"/></svg>
  <h1>${perfect ? "Feilfri økt!" : "Økt fullført!"}</h1><p class="muted">${esc(r.title)}</p>
  <div class="stats"><div class="stat g"><small>TID I ØKTA</small><b>${fmtMS(secs)}</b></div><div class="stat y"><small>XP</small><b>+${r.xp + r.tXp}</b></div><div class="stat b"><small>FØRSTE FORSØK</small><b>${r.first ? Math.round(r.firstOk / r.first * 100) : 100} %</b></div></div>
  <div class="card" style="text-align:left"><div class="tbar"><span>I dag</span><span class="t"><i style="width:${Math.min(100, Math.round(d.s / 60 / g * 100))}%"></i></span><b>${mt} / ${g} min</b></div><div class="small muted" style="margin-top:6px">${d.g ? "Dagens mål er nådd!" : `${g - mt} min igjen til dagens mål.`} Tiden ga deg ${r.tXp} XP i denne økta.</div></div>
  <p class="pill" style="justify-content:center;width:100%">${IC.gem} +${gems} diamanter${r.best >= 5 ? ` &nbsp;·&nbsp; beste rekke: ${r.best}` : ""}</p>
  ${lv1.n > lv0 ? `<div class="card"><b class="disp" style="font-size:20px">Nytt nivå: ${lv1.n} – ${esc(lv1.name)}</b></div>` : ""}
  </div><div class="wrap">${allDone ? `<button class="btn wide" data-act="chest">Åpne dagens kiste</button>` : pathDone() ? (() => { const rc = recommend(); return `<button class="btn wide" data-act="practice" data-arg="${rc.id}">Øv videre: ${esc(rc.name)}</button><button class="btn ghost wide" style="margin-top:10px" data-act="tab" data-arg="practice">Velg en annen øving</button>`; })() : `<button class="btn wide" data-act="home">Fortsett</button>`}</div>`;
  beep(SND.win); confetti(); RUN = null;
}
function bumpStreak() {
  const st = S.streak, t = today(); let msg;
  if (!st.last) { st.n = 1; msg = "Streaken har startet!"; }
  else { const g = diffDays(st.last, t); if (g === 1) { st.n++; msg = `${st.n} dager på rad!`; } else if (g > 1 && st.shields >= g - 1) { st.shields -= g - 1; st.n++; msg = `Streakskjoldet reddet streaken! ${st.n} dager.`; } else { st.n = 1; msg = "Ny streak har startet!"; } }
  st.last = t; st.best = Math.max(st.best, st.n);
  if (st.n % 7 === 0 && st.shields < 2) { st.shields++; toast("Du fikk et streakskjold!"); }
  save(); return msg;
}

// ================= MERKER =================
const BADGES = [
  ["first", "Første stjerne", "Fullfør din første økt", s => s.stats.rounds >= 1, "#ffc21a"],
  ["day1", "Hele stien", "Fullfør alle fire øktene på stien samme dag", s => s.stats.pathFull >= 1, "#ff7a45"],
  ["goal1", "Dagens mål", "Nå dagens tidsmål for første gang", s => Object.values(s.days).some(d => d.g), "#2f9e44"],
  ["t60", "En hel time", "Jobb 60 minutter til sammen", s => totalMin() >= 60, "#2f9e44"],
  ["t300", "Fem timer", "Jobb 300 minutter til sammen", s => totalMin() >= 300, "#237a34"],
  ["t600", "Ti timer", "Jobb 600 minutter til sammen", s => totalMin() >= 600, "#17582a"],
  ["wk1", "Ukemål", "Nå ukemålet for tid", s => Object.keys(s.wk || {}).length >= 1, "#3f8cff"],
  ["wk4", "Fire ukemål", "Nå ukemålet fire uker", s => Object.keys(s.wk || {}).length >= 4, "#2a63bb"],
  ["s3", "Tre på rad", "Hold streaken i 3 dager", s => s.streak.best >= 3, "#ff7a1a"],
  ["s7", "Ukestjerne", "Hold streaken i 7 dager", s => s.streak.best >= 7, "#ff5a36"],
  ["s14", "To uker!", "Hold streaken i 14 dager", s => s.streak.best >= 14, "#e8402a"],
  ["s30", "Månedens mester", "Hold streaken i 30 dager", s => s.streak.best >= 30, "#b02a1a"],
  ["perf", "Feilfri", "Fullfør en økt uten feil", s => s.stats.perfect >= 1, "#2f9e44"],
  ["perf10", "Presisjon", "10 feilfrie økter", s => s.stats.perfect >= 10, "#237a34"],
  ["c10", "Ti på rad", "10 riktige svar på rad", s => s.stats.bestCombo >= 10, "#3f8cff"],
  ["c25", "Ustoppelig", "25 riktige svar på rad", s => s.stats.bestCombo >= 25, "#2a63bb"],
  ["w25", "Ordsamler", "Lær 25 engelske ord godt", s => learnedWords() >= 25, "#2bb3d9"],
  ["w100", "Ordmester", "Lær 100 engelske ord godt", s => learnedWords() >= 100, "#1a87a8"],
  ["l5", "Toppnivå", "Nå nivå 5 i en matteferdighet", s => Object.keys(MATH_SKILLS).some(k => s.skills[k] && s.skills[k].l >= 5), "#b06cff"],
  ["all3", "Allsidig", "Nivå 3 eller mer i alle matteferdighetene", s => Object.keys(MATH_SKILLS).every(k => s.skills[k] && s.skills[k].l >= 3), "#8a4dd9"],
  ["r5", "Lesehest", "Les 5 tekster", s => s.readDone.length >= 5, "#ff7aa5"],
  ["rall", "Bokorm", "Les alle de engelske tekstene", s => READINGS.every((_, i) => s.readDone.includes(i)), "#d6336c"],
  ["w1", "Forfatter", "Lever din første skriveoppgave", s => (s.texts || []).length >= 1, "#d6336c"],
  ["w10", "Ti tekster", "Lever ti skriveoppgaver", s => (s.texts || []).length >= 10, "#a8204f"],
  ["fix10", "Feilfikser", "Rett opp 10 gamle feil", s => s.stats.fixed >= 10, "#5bb56a"],
  ["xp1", "1000 XP", "Samle 1000 XP", s => s.xp >= 1000, "#e0a100"],
  ["xp5", "5000 XP", "Samle 5000 XP", s => s.xp >= 5000, "#b88400"],
  ["a12", "Samler", "Få 12 ulike klistremerker", s => Object.keys(s.stickers).length >= 12, "#2bb3d9"],
  ["a48", "Komplett album", "Få alle klistremerkene", s => Object.keys(s.stickers).length >= STICKERS.length, "#ffc21a"],
  ["early", "Morgenfugl", "Fullfør en økt før klokka 8", s => s.stats.early >= 1, "#ffb347"]
];
function checkBadges() { for (const [id, name, , f] of BADGES) if (!S.badges[id] && f(S)) { S.badges[id] = today(); S.gems += 10; toast(`Nytt merke: ${name}! +10 diamanter`); } save(); }

// ================= KISTE OG KLISTREMERKER =================
function rollSticker() { const r = Math.random() * 100; const rar = r < 2 ? 4 : r < 11 ? 3 : r < 38 ? 2 : 1; const s = pick(STICKERS.filter(x => x.r === rar)); return s; }
function giveSticker() { const s = rollSticker(); const dup = !!S.stickers[s.e]; S.stickers[s.e] = (S.stickers[s.e] || 0) + 1; if (dup) S.gems += 5; return { s, dup }; }
function stickerHtml(s, n) { return `<div class="sticker r${s.r}">${s.e}<small>${esc(s.n)}</small>${n > 1 ? `<span class="n">×${n}</span>` : ""}</div>`; }
function showChest() {
  app.innerHTML = `<div class="hero"><h1>Dagens kiste</h1><p class="muted">Du har nådd dagens mål. Trykk på kista!</p><button data-act="openchest" aria-label="Åpne kista" style="display:block;margin:0 auto">${IC.chest(false).replace("<svg", '<svg class="chestbox shake"')}</button></div>`;
}
function openChest() {
  if (S.plan.chest) return goHome();
  S.plan.chest = true; S.stats.daysFull++; const g = R(20, 40); S.gems += g; const { s, dup } = giveSticker(); save(); checkBadges();
  beep(SND.win); confetti();
  app.innerHTML = `<div class="hero"><div style="width:150px;margin:0 auto">${IC.chest(true)}</div><p class="pill" style="justify-content:center;width:100%;font-size:22px">${IC.gem} +${g} diamanter</p><div class="reveal">${stickerHtml(s, 1)}</div><h2>${esc(s.n)}</h2><p class="muted">${RAR[s.r]} klistremerke${dup ? " · du hadde det fra før, så du får 5 ekstra diamanter" : " · nytt i albumet!"}</p></div><div class="wrap"><button class="btn wide" data-act="tab" data-arg="practice">Øv videre</button><button class="btn ghost wide" style="margin-top:10px" data-act="home">Til stien</button></div>`;
}

function openWeekChest() {
  const wid = monday(); if (S.wk[wid] !== 0) return goHome();
  S.wk[wid] = 1; S.stats.weeks++; S.gems += 50; const a = giveSticker(), b = giveSticker(); save(); checkBadges(); beep(SND.win); confetti();
  app.innerHTML = `<div class="hero"><h1>Ukeskista!</h1><p class="muted">Du nådde ukemålet på ${S.set.goal * 5} minutter.</p><div style="width:150px;margin:0 auto">${IC.chest(true)}</div><p class="pill" style="justify-content:center;width:100%;font-size:22px">${IC.gem} +50 diamanter</p><div class="grid2" style="max-width:300px;margin:0 auto">${stickerHtml(a.s, 1)}${stickerHtml(b.s, 1)}</div></div><div class="wrap"><button class="btn wide" data-act="tab" data-arg="practice">Øv videre</button><button class="btn ghost wide" style="margin-top:10px" data-act="home">Til stien</button></div>`;
}

// ================= TIDTAKING =================
let lastAct = Date.now();
["pointerdown", "keydown", "touchstart", "input"].forEach(ev => document.addEventListener(ev, () => { lastAct = Date.now(); }, true));
function tick() {
  if (!RUN || document.hidden) return;
  const el = document.getElementById("tmr");
  if (Date.now() - lastAct > 90000) { if (el) el.innerHTML = `${IC.clock} pause`; return; }
  const d = day(); d.s = Math.floor(d.s || 0) + 1; RUN.secs++;
  const m = Math.floor(d.s / 60);
  if (m > (d.m || 0)) { d.m = m; S.xp += 5; RUN.tXp += 5; if (m % 5 === 0) { S.gems += 3; toast(`${m} minutter i dag! +3 diamanter`); beep(SND.pop); } }
  if (!d.g && d.s >= S.set.goal * 60) { d.g = 1; const msg = bumpStreak(); toast(`Dagens mål er nådd! ${msg} Fortsett gjerne!`); beep(SND.win); checkBadges(); }
  const wid = monday(); if (!(wid in S.wk) && weekSecs(wid) >= S.set.goal * 5 * 60) { S.wk[wid] = 0; toast("Ukemålet er nådd! Ukeskista venter på stien."); }
  if (el) el.innerHTML = `${IC.clock} ${fmtMS(d.s)}`;
  if (d.s % 10 === 0) save();
}
setInterval(tick, 1000);
document.addEventListener("visibilitychange", () => { if (document.hidden) save(); });

// ================= SKJERMER =================
let TAB = "home";
function topbar() {
  const L = lvlInfo(S.xp), st = liveStreak();
  return `<div class="top"><button class="ava" data-act="tab" data-arg="album" aria-label="Profilbilde">${S.ava}</button><div class="who"><b>${esc(S.name || "Hei!")}</b><div class="small muted">Nivå ${L.n}</div><div class="lvbar"><i style="width:${Math.round(L.p * 100)}%"></i></div></div>
  <span class="pill" title="Tid i dag">${IC.clock}${todayMin()}m</span><span class="pill ${doneToday() ? "" : "cold"}" title="Streak">${IC.flame}${st}</span><span class="pill" title="Diamanter">${IC.gem}${S.gems}</span><button class="iconbtn" data-act="parent" aria-label="Foreldreside">${IC.gear}</button></div>`;
}
const pathDone = () => S.plan && S.plan.done.every(Boolean);
function recommend() {
  const cand = Object.keys(MATH_SKILLS).filter(unlocked).map(k => ["p_m_" + k, MATH_SKILLS[k], S.skills[k]])
    .concat(Object.entries(NO_RULES).map(([k, r]) => ["p_n_" + k, "Norsk: " + r.name, S.skills["n_" + k]]))
    .concat(Object.entries(GRAM_RULES).map(([k, r]) => ["p_g_" + k, "Engelsk: " + r.name, S.skills["g_" + k]]))
    .concat(Object.entries(EN_RULES).map(([k, r]) => ["p_e_" + k, "Engelsk: " + r.name, S.skills["e_" + k]]));
  const tried = cand.filter(c => c[2] && c[2].h.length >= 3).sort((a, b) => acc(a[2]) - acc(b[2]));
  const fresh = shuffle(cand.filter(c => !c[2] || !c[2].a));
  const c = tried.length && acc(tried[0][2]) < 0.85 ? tried[0] : fresh[0] || pick(cand);
  return { id: c[0], name: c[1] };
}
function nav() { const t = [["home", "Sti", IC.path], ["practice", "Øv", IC.dumb], ["album", "Album", IC.album], ["badges", "Merker", IC.medal]]; return `<nav class="nav">${t.map(([id, n, ic]) => `<button class="${TAB === id ? "on" : ""} ${id === "practice" && pathDone() && TAB !== "practice" ? "hot" : ""}" data-act="tab" data-arg="${id}">${ic}${id === "practice" && pathDone() && TAB !== "practice" ? "Øv mer!" : n}</button>`).join("")}</nav>`; }
function frame(inner) { app.innerHTML = topbar() + `<div class="screen">${inner}</div>` + nav(); window.scrollTo(0, 0); }
function goHome() { TAB = "home"; render(); }

function catmull(pts) { let d = `M${pts[0][0]},${pts[0][1]}`; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2; d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`; } return d; }
function homeScreen() {
  ensurePlan(); const steps = planSteps(), done = S.plan.done, cur = done.indexOf(0);
  const P = [[50, 90], [26, 75], [70, 60], [28, 44], [68, 28], [40, 10]]; const W = 360, H = 680; const pts = P.map(([x, y]) => [x / 100 * W, y / 100 * H]);
  const land = `<svg class="land" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#sk)"/>
  <circle cx="300" cy="62" r="34" fill="#ffd34d" opacity=".9"/><g fill="#fff" opacity=".85"><ellipse cx="70" cy="70" rx="38" ry="13"/><ellipse cx="95" cy="60" rx="24" ry="13"/><ellipse cx="250" cy="150" rx="30" ry="10"/></g>
  <path d="M0 230 Q90 170 190 220 T360 190 V680 H0Z" fill="var(--hill1)"/><path d="M0 380 Q120 320 230 370 T360 350 V680 H0Z" fill="var(--hill2)"/><path d="M0 540 Q100 490 200 530 T360 510 V680 H0Z" fill="var(--hill3)"/>
  <g fill="var(--hill3)" opacity=".8"><path d="M40 190l12-30 12 30z"/><path d="M318 168l10-26 10 26z"/><path d="M330 300l12-30 12 30z"/><path d="M14 320l10-26 10 26z"/></g>
  <path d="${catmull(pts)}" fill="none" stroke="var(--path)" stroke-width="30" stroke-linecap="round"/><path d="${catmull(pts)}" fill="none" stroke="var(--dash)" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/></svg>`;
  const nodes = steps.map((s, i) => { const st = done[i] ? "done" : i === cur ? "cur" : "lock"; const ic = done[i] ? IC.star : s.subj === "math" ? IC.math : s.subj === "no" ? IC.no : IC.en;
    return `<button class="node ${s.subj} ${st}" style="left:${P[i][0]}%;top:${P[i][1]}%" data-act="plan" data-arg="${i}" aria-label="${esc(s.t)}${done[i] ? ", fullført" : ""}"><span class="disc">${ic}${done[i] ? `<span class="okbadge">✓</span>` : ""}</span><span class="lab">${esc(s.t)}<small>${done[i] ? "Ferdig i dag ✓" : esc(s.s)}</small></span></button>`; }).join("");
  const all = done.every(Boolean), D = day(), g = S.set.goal, mt = Math.floor(D.s / 60), wsec = weekSecs(), wg = g * 5;
  const chest = `<button class="node chest ${D.g && !S.plan.chest ? "cur" : D.g ? "done" : "lock"}" style="left:${P[5][0]}%;top:${P[5][1]}%" data-act="chestnode" aria-label="Dagens kiste"><span class="disc">${IC.chest(S.plan.chest)}</span><span class="lab">${S.plan.chest ? "Åpnet!" : D.g ? "Åpne kista!" : `Kiste ved ${g} min`}</span></button>`;
  const msg = D.g ? (S.plan.chest ? "Dagens mål er nådd! Hvert ekstra minutt gir XP og diamanter, og hjelper deg mot ukemålet." : "Dagens mål er nådd! Åpne kista på toppen av stien.") : all ? `Stien er ferdig! Øv videre for å nå dagens mål: ${g - mt} min igjen.` : `Jobb ${g - mt} min til for å holde streaken og åpne dagens kiste.`;
  const rec = all ? recommend() : null;
  const more = all ? `<div class="morecard"><div><b class="disp" style="font-size:20px">Alle stjernene er tent!</b><div class="small">Fortsett å samle XP og diamanter. Forslag til neste økt: <b>${esc(rec.name)}</b></div></div><div class="row" style="gap:8px;margin-top:10px"><button class="btn" style="flex:1" data-act="practice" data-arg="${rec.id}">Øv videre</button><button class="btn ghost" data-act="tab" data-arg="practice">Velg selv</button></div></div>` : "";
  const tbars = `<div class="tbar"><span>I dag</span><span class="t"><i style="width:${Math.min(100, Math.round(D.s / 60 / g * 100))}%"></i></span><b>${mt} / ${g} min</b></div><div class="tbar"><span>Denne uka</span><span class="t"><i style="width:${Math.min(100, Math.round(wsec / 60 / wg * 100))}%;background:var(--enc)"></i></span><b>${Math.floor(wsec / 60)} / ${wg} min</b></div>`;
  const wkChest = S.wk[monday()] === 0 ? `<button class="daymsg" style="width:calc(100% - 32px);border:3px solid var(--star)" data-act="weekchest"><span style="width:56px;flex:none">${IC.chest(false)}</span><span style="text-align:left"><b class="disp">Ukeskista er klar!</b><br><span class="small">Du nådde ukemålet. Trykk for å åpne.</span></span></button>` : "";
  // ukevisning
  const t = today(), dow = (new Date().getDay() + 6) % 7, mon = addDays(t, -dow);
  const wk = ["M", "T", "O", "T", "F", "L", "S"].map((n, i) => { const ds = addDays(mon, i), dd = S.days[ds], mm = dd ? (dd.s || 0) / 60 : 0; return `<div class="${mm >= g ? "full" : mm >= g / 2 ? "half" : ""} ${ds === t ? "today" : ""}">${n}<span>${mm >= g ? IC.starY : ""}</span></div>`; }).join("");
  frame(`${wkChest}${more}<div class="daymsg"><div style="flex:1"><b class="disp">${D.g ? "Dagens mål nådd" : "Dagens mål"}</b><div class="small">${msg}</div>${tbars}</div></div><div class="scene">${land}${nodes}${chest}</div><div class="daymsg"><div style="flex:1"><b class="disp">Uka di</b><div class="small muted">Stjerne = dagens mål nådd</div><div class="week">${wk}</div></div></div>
  ${S.streak.shields ? `<p class="small muted center">${IC.shield} ${S.streak.shields} streakskjold beskytter streaken hvis du glemmer en dag.</p>` : ""}${!storageOK ? `<p class="small center" style="color:var(--bad)">Fremgangen lagres ikke i denne nettleseren.</p>` : ""}`);
}
function practiceScreen() {
  const mt = Object.entries(MATH_SKILLS).map(([k, n]) => { const s = S.skills[k], l = s ? s.l : INIT_LVL[k], a = acc(s); return `<button class="tile" data-act="practice" data-arg="p_m_${k}"><b>${esc(n)}</b><span class="dots">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= l ? "on" : ""}"></i>`).join("")}</span><span class="small muted">${a == null ? "Ikke øvd ennå" : "Treff " + pct(a)}</span></button>`; }).join("");
  const nW = Object.keys(S.words).length;
  const en = [["p_vocab", "Gloser", `${learnedWords()} lært godt · ${nW} startet`], ["p_spell", "Staving", "Skriv ordene du har lært"], ["p_read", "Lesing", `${S.readDone.length} av ${READINGS.length} tekster lest`], ["p_sent", "Setninger", "Bygg setninger på engelsk"]]
    .map(([id, n, s]) => `<button class="tile" data-act="practice" data-arg="${id}"><b>${n}</b><span class="small muted">${esc(s)}</span></button>`).join("");
  const gr = Object.entries(GRAM_RULES).map(([k, r]) => { const a = acc(S.skills["g_" + k]); return `<button class="tile" data-act="practice" data-arg="p_g_${k}"><b>${esc(r.name)}</b><span class="small muted">${a == null ? "Ikke øvd ennå" : "Treff " + pct(a)}</span></button>`; }).join("");
  const tileOf = (id, n, s) => `<button class="tile" data-act="practice" data-arg="${id}"><b>${esc(n)}</b><span class="small muted">${s}</span></button>`;
  const nt = Object.entries(NO_RULES).map(([k, r]) => { const a = acc(S.skills["n_" + k]); return tileOf("p_n_" + k, r.name, a == null ? "Ikke øvd ennå" : "Treff " + pct(a)); }).join("") + tileOf("p_nread", "Lesing", `${S.readDone.filter(x => String(x)[0] === "n").length} av ${NO_READ.length} tekster`) + tileOf("p_nwrite", "Skriv en tekst", `${S.texts.filter(t => t.subj === "no").length} levert`);
  const ex = Object.entries(EN_RULES).map(([k, r]) => { const a = acc(S.skills["e_" + k]); return tileOf("p_e_" + k, r.name, a == null ? "Ikke øvd ennå" : "Treff " + pct(a)); }).join("") + tileOf("p_listen", "Lytting", acc(S.skills.listen) == null ? "Ikke øvd ennå" : "Treff " + pct(acc(S.skills.listen))) + tileOf("p_read2", "Lesing, nivå 2", "Faktatekster og fortellinger") + tileOf("p_ewrite", "Skriv en tekst", `${S.texts.filter(t => t.subj === "en").length} levert`);
  frame(`<div class="wrap"><h2>Øv mer</h2><p class="muted small">Ekstra øving gir XP og diamanter. Dagens sti finner du under Sti.</p>
  ${S.mistakes.length ? `<button class="card row" style="width:100%;text-align:left;border:2px solid var(--bad)" data-act="practice" data-arg="p_fix"><div style="flex:1"><b class="disp" style="font-size:19px">Rett opp feil</b><div class="small muted">${S.mistakes.length} oppgaver du bommet på. Riktig svar fjerner dem fra lista.</div></div><span style="font-size:34px;color:var(--bad);font-weight:800">›</span></button>` : ""}
  <div class="sec">MATTE</div><div class="grid2">${mt}</div><div class="sec">NORSK</div><div class="grid2">${nt}</div><div class="sec">ENGELSK</div><div class="grid2">${en}${ex}</div><div class="sec">ENGELSK GRAMMATIKK</div><div class="grid2">${gr}</div><div style="height:20px"></div></div>`);
}
function albumScreen() {
  const have = Object.keys(S.stickers).length;
  const cells = STICKERS.map(s => S.stickers[s.e] ? `<button data-act="setava" data-arg="${s.e}" aria-label="${esc(s.n)}" style="padding:0">${stickerHtml(s, S.stickers[s.e])}</button>` : `<div class="sticker none">?</div>`).join("");
  frame(`<div class="wrap"><h2>Klistremerkealbum</h2><p class="muted small">${have} av ${STICKERS.length} samlet. Du får ett klistremerke i kista hver dag du fullfører hele stien. Trykk på et merke for å bruke det som profilbilde.</p>
  <div class="card"><div class="row"><div style="flex:1"><b class="disp">Klistremerkepakke</b><div class="small muted">Ett tilfeldig klistremerke</div></div><button class="btn" data-act="buy" ${S.gems < 50 ? "disabled" : ""}>${IC.gem} 50</button></div>
  <div class="row" style="margin-top:12px"><div style="flex:1"><b class="disp">Streakskjold</b><div class="small muted">Redder streaken én dag du glemmer. Du har ${S.streak.shields} av 2.</div></div><button class="btn" data-act="buyshield" ${S.gems < 60 || S.streak.shields >= 2 ? "disabled" : ""}>${IC.gem} 60</button></div></div>
  <div class="album">${cells}</div><p class="small muted center" style="margin-top:14px">Vanlig · Sjelden (blå) · Episk (lilla) · Legendarisk (gull)</p></div>`);
}
function badgesScreen() {
  const n = Object.keys(S.badges).length;
  frame(`<div class="wrap"><h2>Merker</h2><p class="muted small">${n} av ${BADGES.length} merker. Hvert nytt merke gir 10 diamanter.</p>${BADGES.map(([id, name, desc, , c]) => `<div class="badge ${S.badges[id] ? "" : "off"}">${medalSvg(c)}<div><b>${esc(name)}</b><span class="small muted">${esc(desc)}${S.badges[id] ? " · " + S.badges[id].split("-").reverse().join(".") : ""}</span></div></div>`).join("")}</div>`);
}
function render() { ensurePlan(); if (!S.name) return onboard(); ({ home: homeScreen, practice: practiceScreen, album: albumScreen, badges: badgesScreen })[TAB](); }

// ================= OPPSTART =================
let obAva = "🦊";
function onboard() {
  app.innerHTML = `<div class="hero"><svg class="big-ico" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#ffc21a"/></svg><h1>Stjernestien</h1><p class="muted">Matte, norsk og engelsk litt hver dag</p></div>
  <div class="wrap"><div class="card"><label for="nm"><b>Hva heter du?</b></label><input class="field" id="nm" maxlength="20" autocomplete="off" style="margin:8px 0 14px">
  <b>Velg en figur</b><div class="avas" style="margin-top:8px">${AVAS.map(a => `<button class="${a === obAva ? "sel" : ""}" data-act="obava" data-arg="${a}">${a}</button>`).join("")}</div></div>
  <div class="card small"><b>Slik fungerer det</b><ul style="margin:6px 0 0;padding-left:20px"><li>Hver dag får du en sti med fem korte økter: to i matte, to i engelsk og én i norsk.</li><li>Det er tiden du jobber som teller mest. Jobb ${S.set.goal} minutter om dagen for å holde streaken og åpne dagens kiste.</li><li>Hvert minutt gir XP, og hvert femte minutt gir diamanter.</li><li>Feil er lov! Du får prøve igjen, og appen tilpasser seg det du kan.</li></ul></div>
  <button class="btn wide" data-act="obgo">Start eventyret</button></div>`;
}

// ================= FORELDRESIDE =================
let pinBuf = "", pinStage = "", pinFirst = "", parentOK = false;
function parentGate() {
  if (parentOK) return parentScreen();
  pinStage = S.set.pin ? "enter" : "new"; pinBuf = ""; drawPin();
}
function drawPin(err) {
  const title = pinStage === "enter" ? "Skriv PIN-koden" : pinStage === "new" ? "Lag en PIN-kode for foreldresiden" : "Skriv PIN-koden én gang til";
  app.innerHTML = `<div class="qtop"><button class="iconbtn" data-act="home" aria-label="Tilbake">${IC.x}</button><b class="disp" style="font-size:20px">Foreldreside</b></div><div class="wrap center"><p><b>${title}</b></p>${err ? `<p style="color:var(--bad)">${err}</p>` : ""}<div class="pin">${[0, 1, 2, 3].map(i => `<i class="${i < pinBuf.length ? "on" : ""}"></i>`).join("")}</div>
  <div class="pad" style="max-width:300px;margin:0 auto">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map(k => k ? `<button data-act="pin" data-arg="${k}">${k}</button>` : "<span></span>").join("")}</div></div>`;
}
function pinKey(k) {
  if (k === "⌫") pinBuf = pinBuf.slice(0, -1); else if (pinBuf.length < 4) pinBuf += k;
  if (pinBuf.length < 4) return drawPin();
  if (pinStage === "enter") { if (pinBuf === S.set.pin) { parentOK = true; return parentScreen(); } pinBuf = ""; return drawPin("Feil PIN. Prøv igjen."); }
  if (pinStage === "new") { pinFirst = pinBuf; pinBuf = ""; pinStage = "confirm"; return drawPin(); }
  if (pinBuf === pinFirst) { S.set.pin = pinBuf; save(); parentOK = true; return parentScreen(); }
  pinBuf = ""; pinStage = "new"; drawPin("Kodene var ulike. Start på nytt.");
}
function bar(label, a, n, col) { return `<div class="b"><span>${esc(label)}</span><span class="t"><i style="width:${a == null ? 0 : Math.round(a * 100)}%;background:${col}"></i></span><span class="v">${a == null ? "–" : pct(a)}</span></div>`; }
function weakest() { const all = Object.entries(MATH_SKILLS).map(([k, n]) => [n, S.skills[k]]).concat(Object.entries(GRAM_RULES).map(([k, r]) => ["Engelsk: " + r.name, S.skills["g_" + k]])).concat([["Engelsk: gloser", S.skills.vocab], ["Engelsk: staving", S.skills.spell], ["Engelsk: lesing", S.skills.read], ["Engelsk: setninger", S.skills.sent], ["Engelsk: lytting", S.skills.listen], ["Norsk: lesing", S.skills.nread]]).concat(Object.entries(NO_RULES).map(([k, r]) => ["Norsk: " + r.name.toLowerCase(), S.skills["n_" + k]])).concat(Object.entries(EN_RULES).map(([k, r]) => ["Engelsk: " + r.name.toLowerCase(), S.skills["e_" + k]])); return all.filter(([, s]) => s && s.h.length >= 5).map(([n, s]) => [n, acc(s)]).filter(x => x[1] < 0.85).sort((a, b) => a[1] - b[1]).slice(0, 3); }
function weekStats(nd) { const t = today(); let days = 0, secs = 0, rounds = 0, c = 0, tt = 0; for (let i = 0; i < nd; i++) { const d = S.days[addDays(t, -i)]; if (!d) continue; if ((d.s || 0) >= 60) days++; secs += d.s; rounds += d.r; c += d.c; tt += d.t; } return { days, min: Math.round(secs / 60), rounds, acc: tt ? c / tt : null }; }
function reportText() {
  const w = weekStats(7), m = weekStats(30), lines = [];
  lines.push(`Stjernestien – rapport for ${S.name} (${today().split("-").reverse().join(".")})`, "");
  const mon = monday(); const perDay = ["man", "tir", "ons", "tor", "fre", "lør", "søn"].map((n, i) => { const d = S.days[addDays(mon, i)]; return `${n} ${d ? Math.floor((d.s || 0) / 60) : 0}`; }).join(", ");
  lines.push(`Tid denne uka: ${Math.floor(weekSecs() / 60)} av ${S.set.goal * 5} min (${perDay})`, `Dagens mål: ${S.set.goal} min · streak ${liveStreak()} dager (rekord ${S.streak.best})`, `Siste 7 dager: øvd ${w.days} dager, ${w.min} min, ${w.rounds} økter, ${pct(w.acc)} riktig`, `Siste 30 dager: øvd ${m.days} dager, ${m.min} min`, "", "MATTE (nivå 1–5, treff siste 20 svar)");
  for (const [k, n] of Object.entries(MATH_SKILLS)) { const s = S.skills[k]; lines.push(`- ${n}: nivå ${s ? s.l : INIT_LVL[k]}, ${s && s.h.length ? pct(acc(s)) : "ikke øvd"}`); }
  lines.push("", "ENGELSK", `- Gloser: ${learnedWords()} lært godt, ${Object.keys(S.words).length} startet av ${VOCAB.length}`, `- Staving: ${pct(acc(S.skills.spell))}`, `- Lesing: ${S.readDone.length} av ${READINGS.length} tekster, ${pct(acc(S.skills.read))}`, `- Setninger: ${pct(acc(S.skills.sent))}`);
  for (const [k, r] of Object.entries(GRAM_RULES)) { const s = S.skills["g_" + k]; if (s && s.h.length) lines.push(`- Grammatikk, ${r.name}: ${pct(acc(s))}`); }
  lines.push("", "NORSK", `- Lesing: ${S.readDone.filter(x => String(x)[0] === "n").length} av ${NO_READ.length} tekster, ${pct(acc(S.skills.nread))}`, `- Skrevne tekster: ${S.texts.filter(t => t.subj === "no").length} på norsk, ${S.texts.filter(t => t.subj === "en").length} på engelsk`);
  for (const [k, r] of Object.entries(NO_RULES)) { const s = S.skills["n_" + k]; if (s && s.h.length) lines.push(`- ${r.name}: ${pct(acc(s))}`); }
  const wk = weakest(); if (wk.length) lines.push("", "BØR ØVE MER PÅ", ...wk.map(([n, a]) => `- ${n} (${pct(a)})`));
  return lines.join("\n");
}
function parentScreen() {
  const w = weekStats(7), t = today();
  const G = S.set.goal; const cal = Array.from({ length: 35 }, (_, i) => { const ds = addDays(t, -34 + i), d = S.days[ds], mm = d ? (d.s || 0) / 60 : 0; const c = mm <= 0.5 ? 0 : mm < G / 2 ? 1 : mm < G ? 2 : mm < G * 1.5 ? 3 : 4; return `<span class="c${c}" title="${ds}: ${Math.floor(mm)} min">${+ds.slice(8)}</span>`; }).join("");
  const days14 = Array.from({ length: 14 }, (_, i) => { const ds = addDays(t, -13 + i), d = S.days[ds], mm = d ? Math.floor((d.s || 0) / 60) : 0; return `<div class="b"><span>${["søn", "man", "tir", "ons", "tor", "fre", "lør"][new Date(+ds.slice(0, 4), +ds.slice(5, 7) - 1, +ds.slice(8)).getDay()]} ${+ds.slice(8)}.${+ds.slice(5, 7)}</span><span class="t"><i style="width:${Math.min(100, Math.round(mm / (G * 2) * 100))}%;background:${mm >= G ? "var(--ok)" : "var(--star)"}"></i></span><span class="v">${mm} min</span></div>`; }).join("");
  const wmin = Math.floor(weekSecs() / 60);
  const mrows = Object.entries(MATH_SKILLS).map(([k, n]) => { const s = S.skills[k]; return `<div class="b"><span>${esc(n)}</span><span class="t"><i style="width:${s && s.h.length ? Math.round(acc(s) * 100) : 0}%;background:var(--mathc)"></i></span><span class="v">${s && s.h.length ? pct(acc(s)) : "–"}</span></div><div class="small muted" style="margin:-4px 0 6px 0">nivå ${s ? s.l : INIT_LVL[k]} av 5 · ${s ? s.a : 0} svar <button class="link small" data-act="lvl" data-arg="${k}:-1" aria-label="Senk nivå">−</button><button class="link small" data-act="lvl" data-arg="${k}:1" aria-label="Øk nivå">+</button></div>`; }).join("");
  const grows = Object.entries(GRAM_RULES).map(([k, r]) => bar(r.name, acc(S.skills["g_" + k]), 0, "var(--enc)")).join("");
  const inProg = Object.values(S.words).filter(x => x.b < 4).length;
  const mist = S.mistakes.slice(-12).reverse().map(m => `<div class="mist">${esc(m.p)}<br>Riktig: <b>${esc(m.a)}</b> · Svarte: <s>${esc(m.g || "–")}</s> <span class="muted">(${m.d.slice(8)}.${m.d.slice(5, 7)})</span></div>`).join("") || `<p class="small muted">Ingen feil registrert ennå.</p>`;
  const wk = weakest();
  app.innerHTML = `<div class="qtop"><button class="iconbtn" data-act="phome" aria-label="Lukk">${IC.x}</button><b class="disp" style="font-size:20px">Foreldreside · ${esc(S.name)}</b></div><div class="wrap">
  <div class="card"><div class="kpi"><div><small>Tid i dag</small><b>${todayMin()} min</b><small>mål ${G} min</small></div><div><small>Tid denne uka</small><b>${wmin} min</b><small>mål ${G * 5} min</small></div><div><small>Streak</small><b>${liveStreak()} ${liveStreak() === 1 ? "dag" : "dager"}</b><small>rekord ${S.streak.best}</small></div><div><small>Riktig første gang</small><b>${pct(w.acc)}</b><small>siste 7 dager</small></div></div></div>
  <div class="card bars"><h3>Tid per dag</h3><p class="small muted">Siste 14 dager. Grønn = dagens mål nådd. Tiden teller bare når hun er i en økt, og den stopper etter 90 sekunder uten aktivitet.</p>${days14}</div>
  <div class="card"><h3>Siste 5 uker</h3><p class="small muted">Lys farge = litt øving, gul = minst halve målet, sterk gul = målet nådd, grønn = 50 % over målet.</p><div class="cal">${cal}</div></div>
  ${wk.length ? `<div class="card"><h3>Bør øve mer på</h3>${wk.map(([n, a]) => `<div class="small">${esc(n)} – ${pct(a)} riktig</div>`).join("")}<p class="small muted">Appen gir automatisk flere oppgaver i det hun strever med.</p></div>` : ""}
  <div class="card bars"><h3>Matte</h3><p class="small muted">Treff siste 20 svar. Nivået går opp etter 4 riktige på rad og ned etter 2 feil på rad. Juster med − og +.</p>${mrows}</div>
  <div class="card bars"><h3>Engelsk</h3><div class="kpi" style="margin-bottom:10px"><div><small>Gloser lært godt</small><b>${learnedWords()}</b><small>${inProg} under arbeid · ${VOCAB.length} totalt</small></div><div><small>Tekster lest</small><b>${S.readDone.length} av ${READINGS.length}</b><small>treff ${pct(acc(S.skills.read))}</small></div></div>
  ${bar("Gloser", acc(S.skills.vocab), 0, "var(--enc)")}${bar("Staving", acc(S.skills.spell), 0, "var(--enc)")}${bar("Setninger", acc(S.skills.sent), 0, "var(--enc)")}${bar("Lytting", acc(S.skills.listen), 0, "var(--enc)")}${Object.entries(EN_RULES).map(([k, r]) => bar(r.name, acc(S.skills["e_" + k]), 0, "var(--enc)")).join("")}<div class="sec">GRAMMATIKK</div>${grows}</div>
  <div class="card bars"><h3>Norsk</h3><div class="kpi" style="margin-bottom:10px"><div><small>Tekster lest</small><b>${S.readDone.filter(x => String(x)[0] === "n").length} av ${NO_READ.length}</b><small>treff ${pct(acc(S.skills.nread))}</small></div><div><small>Skrevne tekster</small><b>${S.texts.filter(t => t.subj === "no").length}</b><small>se under</small></div></div>${Object.entries(NO_RULES).map(([k, r]) => bar(r.name, acc(S.skills["n_" + k]), 0, "var(--noc)")).join("")}</div>
  <div class="card"><h3>Tekster hun har skrevet</h3><p class="small muted">Skriveoppgavene rettes ikke av appen. Les dem gjerne sammen med henne og gi en ros og ett tips.</p>${S.texts.slice(-20).reverse().map(t => `<details class="txtd"><summary>${t.d.slice(8)}.${t.d.slice(5, 7)} · ${t.subj === "no" ? "Norsk" : "Engelsk"} · ${esc(t.p.slice(0, 60))}${t.p.length > 60 ? "…" : ""}</summary><div style="white-space:pre-wrap">${esc(t.t)}</div></details>`).join("") || `<p class="small muted">Ingen tekster ennå.</p>`}</div>
  <div class="card"><h3>Siste feil</h3>${mist}</div>
  <div class="card"><h3>Del rapport</h3><p class="small muted">Kopier en tekstrapport og lim den inn i en melding.</p><button class="btn ghost wide" data-act="copyrep">Kopier rapport</button><textarea id="rep" readonly style="margin-top:10px;display:none"></textarea></div>
  <div class="card"><h3>Innstillinger</h3>
  <div class="row" style="justify-content:space-between;margin:6px 0"><span>Daglig tidsmål</span><span>${[10, 15, 20, 30].map(m => `<button class="link" data-act="goal" data-arg="${m}" style="${S.set.goal === m ? "color:var(--ink);text-decoration:none" : ""}">${m}</button>`).join("")} min</span></div>
  <p class="small muted" style="margin:0 0 6px">Ukemålet er fem ganger dagsmålet. Når hun når ukemålet, får hun en ukeskiste.</p>
  <div class="row" style="justify-content:space-between;margin:6px 0"><span>Lyder</span><button class="btn ghost" data-act="sound">${S.set.sound ? "På" : "Av"}</button></div>
  <div class="row" style="justify-content:space-between;margin:6px 0"><span>Tempo på engelsk tale</span><span>${[[0.7, "Rolig"], [0.85, "Litt rolig"], [1, "Normal"]].map(([r, n]) => `<button class="link" data-act="rate" data-arg="${r}" style="${S.set.rate === r ? "color:var(--ink);text-decoration:none" : ""}">${n}</button>`).join("")}</span></div>
  ${TTS.ok ? "" : `<p class="small" style="color:var(--bad)">Denne nettleseren kan ikke lese engelsk høyt. Lytteoppgaver hoppes over.</p>`}
  <div class="row" style="justify-content:space-between;margin:6px 0"><span>Navn</span><input class="field" id="pname" value="${esc(S.name)}" maxlength="20" style="max-width:180px"></div><button class="btn ghost wide" data-act="savename">Lagre navn</button>
  <button class="btn ghost wide" style="margin-top:10px" data-act="newpin">Bytt PIN-kode</button></div>
  <div class="card"><h3>Sikkerhetskopi</h3><p class="small muted">Fremgangen lagres bare på denne enheten. Kopier koden og ta vare på den (for eksempel i Notater). Med koden kan du flytte fremgangen til en annen telefon eller hente den tilbake.</p>
  <button class="btn ghost wide" data-act="backup">Vis og kopier kode</button><textarea id="bk" style="margin-top:10px" placeholder="Lim inn en kode her for å hente tilbake fremgang"></textarea><button class="btn ghost wide" style="margin-top:8px" data-act="restore">Hent fremgang fra koden</button></div>
  <div class="card"><h3>Start på nytt</h3><p class="small muted">Sletter all fremgang på denne enheten. Skriv SLETT for å bekrefte.</p><input class="field" id="del" autocomplete="off"><button class="btn bad wide" style="margin-top:8px" data-act="reset">Slett alt</button></div></div>`;
  window.scrollTo(0, 0);
}
async function copyText(t, fallbackId) { try { await navigator.clipboard.writeText(t); toast("Kopiert!"); } catch (e) { const el = document.getElementById(fallbackId); if (el) { el.style.display = "block"; el.value = t; el.select(); } toast("Marker teksten og kopier den."); } }
const enc64 = o => btoa(unescape(encodeURIComponent(JSON.stringify(o))));
const dec64 = s => JSON.parse(decodeURIComponent(escape(atob(s.trim()))));

// ================= HANDLINGER =================
let quitArmed = false;
const ACT = {
  tab: a => { TAB = a; render(); }, home: () => goHome(),
  plan: a => { ensurePlan(); const i = +a, st = planSteps()[i]; if (S.plan.done[i]) { toast("Ferdig for i dag! Velg noe under «Øv» for å fortsette."); return; } beep(SND.pop); startRound(st.id, i, st.t); },
  chestnode: () => { if (day().g && !S.plan.chest) showChest(); else if (S.plan.chest) toast("Kista er åpnet! Øv videre for å nå ukemålet."); else toast(`Jobb ${S.set.goal} minutter i dag for å åpne kista.`); },
  weekchest: () => openWeekChest(),
  chest: () => showChest(), openchest: () => openChest(),
  practice: a => { const names = { p_vocab: "Gloser", p_spell: "Staving", p_read: "Lesing", p_read2: "Lesing", p_sent: "Setninger", p_fix: "Rett opp feil", p_nread: "Norsk: lesing", p_nwrite: "Norsk: skriv en tekst", p_ewrite: "Engelsk: skriv en tekst", p_listen: "Engelsk: lytting" }; const t = names[a] || (a.startsWith("p_g_") ? "Grammatikk: " + GRAM_RULES[a.slice(4)].name : a.startsWith("p_n_") ? "Norsk: " + NO_RULES[a.slice(4)].name : a.startsWith("p_e_") ? "Engelsk: " + EN_RULES[a.slice(4)].name : MATH_SKILLS[a.slice(4)]); beep(SND.pop); startRound(a, null, t); },
  choice: (a, el) => { if (RUN.answered) return; RUN.inp.sel = +a; document.querySelectorAll(".choice").forEach(b => b.classList.toggle("sel", b === el)); setGo(true); },
  key: a => { if (RUN.answered) return; const I = RUN.inp; if (a === "−") I.val = I.val.startsWith("−") ? I.val.slice(1) : "−" + I.val; else if (a === "⌫") I.val = I.val.slice(0, -1); else if (a === ",") { if (!I.val.includes(",") && I.val) I.val += ","; } else if (I.val.length < 9) I.val = (I.val === "0" ? "" : I.val === "−0" ? "−" : I.val) + a; const f = document.getElementById("nf"); f.textContent = I.val || "?"; f.classList.toggle("empty", !I.val); setGo(I.val.replace("−", "").length > 0 && !I.val.endsWith(",")); },
  chip: a => { if (RUN.answered) return; const i = +a; if (!RUN.inp.built.includes(i)) { RUN.inp.built.push(i); renderBuild(); } },
  unchip: a => { if (RUN.answered) return; RUN.inp.built.splice(+a, 1); renderBuild(); },
  check: () => check(), next: () => next(),
  balsub: () => { if (RUN.answered) return; const st = curE().q.cur; if (st.c > 0 && st.r > 0) { st.c--; st.r--; beep(SND.pop); } renderBalance(); },
  baldiv: () => { if (RUN.answered) return; const st = curE().q.cur; if (st.c > 0) { toast("Fjern de løse kulene først, så boksene står alene."); return; } if (st.r % st.k) { toast("Det går ikke opp. Start på nytt og prøv igjen."); return; } st.r /= st.k; st.k = 1; beep(SND.pop); renderBalance(); },
  balreset: () => { if (RUN.answered) return; const q = curE().q; q.cur = Object.assign({}, q.st); RUN.inp.val = ""; setGo(false); renderBalance(); },
  submitw: () => { const t = document.getElementById("wr"); const txt = t.value.trim(); if (txt.length < 80) return; const q = curE().q; S.texts.push({ d: today(), subj: q.subj, p: q.wp, t: txt.slice(0, 4000) }); if (S.texts.length > 80) S.texts.shift(); sk(q.skill).a++; sk(q.skill).last = today(); RUN.okCount++; RUN.xp += 15; RUN.answered = true; beep(SND.ok); save(); t.disabled = true;
    const sheet = document.createElement("div"); sheet.className = "sheet ok"; sheet.innerHTML = `<div class="in"><h3>${IC.check} Teksten er levert! <span class="muted small">+15 XP</span></h3><div class="exp">Bra jobba! Les gjerne teksten høyt for noen hjemme. Foreldrene dine kan lese den på foreldresiden.</div><div class="sticky"><button class="btn wide ok" data-act="next">Fortsett</button></div></div>`; document.querySelector(".dock").remove(); app.appendChild(sheet); },
  intro: () => { const q = curE().q; if (!S.words[q.ref]) S.words[q.ref] = { b: 0, due: today(), a: 0, c: 0 }; RUN.okCount++; save(); next(); },
  why: (a, el) => { const ex = document.querySelector(".sheet .exp"); if (ex) { ex.innerHTML = curE().q.explain; el.remove(); } },
  say: () => { const q = curE().q; TTS.say(q.say); }, sayp: () => TTS.say(curE().q.sayp),
  quit: () => { const m = document.createElement("div"); m.className = "modal"; m.innerHTML = `<div class="card center"><h3>Avslutte økta?</h3><p>Svarene du har gitt er lagret, men økta blir ikke fullført og du får ikke XP for den.</p><div class="row"><button class="btn ghost" style="flex:1" data-act="unquit">Fortsett</button><button class="btn bad" style="flex:1" data-act="doquit">Avslutt</button></div></div>`; document.body.appendChild(m); m.addEventListener("click", ev => { const t = ev.target.closest("[data-act]"); if (!t) return; m.remove(); if (t.dataset.act === "doquit") { try { speechSynthesis.cancel(); } catch (e) {} RUN = null; goHome(); } }); },
  setava: a => { S.ava = a; save(); toast("Nytt profilbilde!"); render(); },
  buy: () => { if (S.gems < 50) return; S.gems -= 50; const { s, dup } = giveSticker(); save(); checkBadges(); beep(SND.win); const m = document.createElement("div"); m.className = "modal"; m.innerHTML = `<div class="card center"><div class="reveal">${stickerHtml(s, 1)}</div><h3>${esc(s.n)}</h3><p class="muted">${RAR[s.r]}${dup ? " · dobbel, +5 diamanter tilbake" : " · nytt!"}</p><button class="btn wide">Flott!</button></div>`; document.body.appendChild(m); m.addEventListener("click", () => { m.remove(); render(); }); },
  buyshield: () => { if (S.gems < 60 || S.streak.shields >= 2) return; S.gems -= 60; S.streak.shields++; save(); toast("Streakskjold kjøpt!"); render(); },
  obava: (a, el) => { obAva = a; document.querySelectorAll(".avas button").forEach(b => b.classList.toggle("sel", b === el)); },
  obgo: () => { const n = document.getElementById("nm").value.trim(); if (!n) { toast("Skriv navnet ditt først."); return; } S.name = n; S.ava = obAva; save(); beep(SND.win); goHome(); },
  parent: () => parentGate(), pin: a => pinKey(a), phome: () => { parentOK = false; goHome(); },
  lvl: a => { const [k, d] = a.split(":"); const s = sk(k); s.l = Math.max(1, Math.min(5, s.l + +d)); s.run = 0; s.wr = 0; save(); parentScreen(); },
  copyrep: () => copyText(reportText(), "rep"),
  goal: a => { S.set.goal = +a; save(); parentScreen(); },
  sound: () => { S.set.sound = !S.set.sound; save(); parentScreen(); },
  rate: a => { S.set.rate = +a; save(); TTS.say("Hello! This is how fast I speak."); parentScreen(); },
  savename: () => { const v = document.getElementById("pname").value.trim(); if (v) { S.name = v; save(); toast("Navnet er lagret."); } },
  newpin: () => { pinStage = "new"; pinBuf = ""; drawPin(); },
  backup: () => { const code = enc64(S); const b = document.getElementById("bk"); b.value = code; copyText(code, "bk"); },
  restore: () => { const v = document.getElementById("bk").value; try { const o = dec64(v); if (typeof o !== "object" || o.v !== 1 || typeof o.xp !== "number") throw 0; S = Object.assign(fresh(), o); save(); toast("Fremgangen er hentet!"); parentScreen(); } catch (e) { toast("Koden ser ikke riktig ut."); } },
  reset: () => { if (document.getElementById("del").value.trim().toUpperCase() !== "SLETT") { toast("Skriv SLETT for å bekrefte."); return; } S = fresh(); save(); parentOK = false; render(); }
};
function act(name, arg, el) { const f = ACT[name]; if (f) f(arg, el); }
app.addEventListener("click", ev => { const t = ev.target.closest("[data-act]"); if (!t || t.disabled) return; act(t.dataset.act, t.dataset.arg, t); });
document.addEventListener("keydown", ev => {
  if (!RUN || ev.target.tagName === "INPUT" || ev.target.tagName === "TEXTAREA") return; const q = curE().q;
  if (ev.key === "Enter") { const g = document.querySelector("[data-act=next]") || document.getElementById("go"); if (g && !g.disabled) g.click(); return; }
  if (q.kind === "num" && !RUN.answered) { if (/^[0-9]$/.test(ev.key)) act("key", ev.key); else if (ev.key === "," || ev.key === ".") act("key", ","); else if (ev.key === "Backspace") act("key", "⌫"); }
  if (q.kind === "mc" && !RUN.answered && /^[1-4]$/.test(ev.key)) { const b = document.querySelectorAll(".choice")[+ev.key - 1]; if (b) b.click(); }
});
document.addEventListener("visibilitychange", () => { if (!document.hidden && !RUN && S.name) { const was = S.plan && S.plan.d; ensurePlan(); if (was !== S.plan.d) render(); } });
// til automatiske tester
window.__st = { get S() { return S; }, get RUN() { return RUN; }, act, unlocked, evaluate: () => RUN && evaluate(curE().q) };
render();
}
