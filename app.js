import { BASE, LANGS, SAMPLE_TEXT, SAMPLE_PARSED } from './i18n.js';

/* ---------- extra built-in strings (units and sentence order) ---------- */
Object.assign(BASE, {
  sentence: '{verb} {qty}', spoons: '{n} spoons', u_tablet: 'tablet', u_tablets: 'tablets', u_half: 'half a tablet', u_capsule: 'capsule', u_capsules: 'capsules',
  u_ml: 'ml', u_sachet: 'sachet', u_drop: 'drop', u_drops: 'drops', u_puff: 'puff', u_puffs: 'puffs', u_unit: 'unit', u_units: 'units', u_patch: 'patch', u_layer: 'thin layer',
  modeLabel: 'Who gives the medicine', changeLang: 'Change language', parentName: 'Parent’s name', addContact: '+ Add a contact', sampleNum: 'Sample — add a real number', noMeds: 'No medicines yet.',
  samplePhoto: 'Try the sample prescription photo', readingWait: 'This takes about 10 seconds.', saved: 'Saved', checkFirst: 'Please check the cards marked “Please check” before saving.', aiOffline: 'AI is not reachable right now, so the ready-made sample is shown.'
});
Object.assign(LANGS.ta.strings, { sentence: '{qty} {verb}', spoons: '{n} ஸ்பூன்', u_tablet: 'மாத்திரை', u_tablets: 'மாத்திரைகள்', u_half: 'அரை மாத்திரை', u_capsule: 'கேப்ஸ்யூல்', u_capsules: 'கேப்ஸ்யூல்கள்', u_sachet: 'சாஷே', u_drop: 'சொட்டு', u_drops: 'சொட்டுகள்', u_puff: 'முறை', u_puffs: 'முறை', u_unit: 'யூனிட்', u_units: 'யூனிட்கள்', u_patch: 'பேட்ச்', u_layer: 'மெல்லிய அடுக்கு', modeLabel: 'மருந்தை யார் கொடுப்பார்', changeLang: 'மொழியை மாற்று', parentName: 'பெற்றோரின் பெயர்', addContact: '+ தொடர்பைச் சேர்', sampleNum: 'மாதிரி — உண்மையான எண்ணைச் சேர்க்கவும்', noMeds: 'இன்னும் மருந்துகள் இல்லை.', samplePhoto: 'மாதிரி மருந்துச்சீட்டுப் படத்தை முயற்சிக்கவும்', readingWait: 'இதற்கு சுமார் 10 விநாடிகள் ஆகும்.', saved: 'சேமிக்கப்பட்டது', checkFirst: '“சரிபார்க்கவும்” என்று குறிக்கப்பட்டவற்றைச் சரிபார்க்கவும்.', aiOffline: 'AI இப்போது கிடைக்கவில்லை, எனவே தயாரான மாதிரி காட்டப்படுகிறது.' });
Object.assign(LANGS.hi.strings, { sentence: '{qty} {verb}', spoons: '{n} चम्मच', u_tablet: 'गोली', u_tablets: 'गोलियाँ', u_half: 'आधी गोली', u_capsule: 'कैप्सूल', u_capsules: 'कैप्सूल', u_sachet: 'सैशे', u_drop: 'बूँद', u_drops: 'बूँदें', u_puff: 'पफ़', u_puffs: 'पफ़', u_unit: 'यूनिट', u_units: 'यूनिट', u_patch: 'पैच', u_layer: 'पतली परत', modeLabel: 'दवा कौन देगा', changeLang: 'भाषा बदलें', parentName: 'माता/पिता का नाम', addContact: '+ संपर्क जोड़ें', sampleNum: 'नमूना — असली नंबर जोड़ें', noMeds: 'अभी कोई दवा नहीं।', samplePhoto: 'नमूना पर्चे की फ़ोटो आज़माएँ', readingWait: 'इसमें लगभग 10 सेकंड लगते हैं।', saved: 'सेव हो गया', checkFirst: '“जाँच करें” वाले कार्ड पहले जाँच लें।', aiOffline: 'AI अभी उपलब्ध नहीं, इसलिए तैयार नमूना दिखाया गया है।' });

/* ---------- state ---------- */
const KEY = 'dosebuddy.v1';
const blank = () => ({ v: 1, lang: 'en', profile: null, sample: false, meds: [], log: {}, prn: {}, care: { doctor: '', hospital: '', phone: '', lastVisit: '', nextVisit: '', contacts: [], allergies: '', conditions: '', blood: '' }, langs: {}, tr: {} });
let S = load();
function load() { try { return Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch { return blank(); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('Could not save on this phone.'); } }

let draft = null;      // medicines being checked before saving
let ui = {};           // transient screen state

/* ---------- i18n ---------- */
const lang = () => LANGS[S.lang] || S.langs[S.lang] || LANGS.en;
const t = (k, vars) => { let s = lang().strings[k] ?? BASE[k] ?? k; if (vars) for (const [a, b] of Object.entries(vars)) s = s.replaceAll('{' + a + '}', b); return s; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tx = s => { if (!s) return ''; if (S.lang === 'en') return s; return S.tr[S.lang]?.[s] || s; };   // AI-translated free text

/* ---------- dates ---------- */
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => ymd(new Date());
const addDays = (s, n) => { const d = new Date(s + 'T00:00'); d.setDate(d.getDate() + n); return ymd(d); };
const daysBetween = (a, b) => Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 864e5);
const SLOT_TIME = { morning: '08:00', afternoon: '13:30', evening: '18:00', night: '21:00' };
const slotOf = hm => { const h = +hm.split(':')[0]; return h < 12 ? 'morning' : h < 16 ? 'afternoon' : h < 20 ? 'evening' : 'night'; };
const fmtTime = hm => { let [h, m] = hm.split(':').map(Number); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return `${h}:${pad(m)} ${ap}`; };
const fmtDate = s => s ? new Date(s + 'T00:00').toLocaleDateString(lang().speech || 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

/* ---------- icons ---------- */
const I = {
  logo: (inv) => `<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-35 50 50)"><rect x="18" y="33" width="64" height="34" rx="17" fill="${inv ? '#fff' : '#0c3a40'}"/><path d="M50 33H65a17 17 0 0 1 0 34H50Z" fill="#e8794a"/><circle cx="35" cy="47" r="2.6" fill="${inv ? '#0c3a40' : '#fff'}"/><circle cx="43" cy="47" r="2.6" fill="${inv ? '#0c3a40' : '#fff'}"/><path d="M33.5 54q5.5 5 11 0" stroke="${inv ? '#0c3a40' : '#fff'}" stroke-width="2.6" fill="none" stroke-linecap="round"/></g></svg>`,
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17h.01"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="#B9531F" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="#13616A" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>',
  text: '<svg viewBox="0 0 24 24" fill="none" stroke="#13616A" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 6h14M5 11h14M5 16h9"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="#13616A" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="#E8794A" aria-hidden="true"><path d="M12 2l2.2 6.3L20 10l-5.8 1.7L12 18l-2.2-6.3L4 10l5.8-1.7z"/></svg>',
  speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  skip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  food: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 13h16a8 8 0 0 1-16 0z"/><path d="M9 9c0-2 2-2 2-4M14 9c0-2 2-2 2-4"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="#13616A" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0z"/></svg>',
  hands: '<svg viewBox="0 0 24 24" fill="none" stroke="#B9531F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11V6a1.5 1.5 0 0 1 3 0v4M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12M16 9a1.5 1.5 0 0 1 3 0v5a7 7 0 0 1-7 7h-.5A6.5 6.5 0 0 1 5 16l-2-3a1.5 1.5 0 0 1 2.4-1.8L7 13"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  family: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2.5 20a5.5 5.5 0 0 1 11 0M14 20a4 4 0 0 1 7.5-1.8"/></svg>',
  pills: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-35 12 12.5)"/><path d="M10.5 8.5l4 5.8"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M8.5 11h2l1-2 1.5 4 1-2h1.5"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>'
};
const TYPE_STYLE = {
  tablet: ['#FFF1E8', '#E8794A'], capsule: ['#FFF1E8', '#E8794A'], syrup: ['#E8F1FB', '#2F6DB5'], powder: ['#F3EEFB', '#7A4FB5'], cream: ['#E3F5EE', '#1FA37A'],
  drops: ['#E6F4FA', '#1D8DB8'], inhaler: ['#EEF4F3', '#13616A'], injection: ['#FDECEA', '#C7332C'], patch: ['#FFF7DB', '#B88A00'], other: ['#EEF1F1', '#4F6E70']
};
function typeIcon(type) {
  const c = (TYPE_STYLE[type] || TYPE_STYLE.other)[1];
  const p = {
    tablet: `<circle cx="12" cy="12" r="7.5" fill="${c}"/><path d="M7 12h10" stroke="#fff" stroke-width="2"/>`,
    capsule: `<rect x="3" y="8.5" width="18" height="7" rx="3.5" fill="${c}" transform="rotate(-35 12 12)"/><path d="M12 6.6l0 0" stroke="#fff"/><rect x="12" y="8.5" width="9" height="7" rx="3.5" fill="#fff" opacity=".45" transform="rotate(-35 12 12)"/>`,
    syrup: `<path d="M9 3h6v3l2 3v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9l2-3z" fill="${c}"/><rect x="8.5" y="12" width="7" height="5" rx="1" fill="#fff" opacity=".85"/>`,
    powder: `<path d="M5 5h14l-2 15H7z" fill="${c}"/><path d="M8 9h8" stroke="#fff" stroke-width="2"/>`,
    cream: `<path d="M8 3h8l1 3v13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6z" fill="${c}"/><rect x="9" y="1.5" width="6" height="3" rx="1" fill="${c}"/><path d="M9.5 11h5" stroke="#fff" stroke-width="2"/>`,
    drops: `<path d="M12 3c3 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 3-6.5 6-11z" fill="${c}"/>`,
    inhaler: `<path d="M9 3h5v9h4v6a3 3 0 0 1-3 3H9z" fill="${c}"/><rect x="10" y="5" width="3" height="5" fill="#fff" opacity=".6"/>`,
    injection: `<path d="M17 3l4 4M19 5l-9.5 9.5-3-3L16 2M7 14l-4 4 1.5 1.5L8.5 15.5" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    patch: `<rect x="4" y="7" width="16" height="10" rx="3" fill="${c}"/><rect x="9" y="9.5" width="6" height="5" rx="1" fill="#fff" opacity=".7"/>`,
    other: `<circle cx="12" cy="12" r="8" fill="${c}"/><path d="M12 8v8M8 12h8" stroke="#fff" stroke-width="2.4"/>`
  }[type] || '';
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
}
const miBox = (type, cls = 'mi') => `<span class="${cls}" style="background:${(TYPE_STYLE[type] || TYPE_STYLE.other)[0]}">${typeIcon(type)}</span>`;

/* ---------- medicine sentences ---------- */
function unitWord(m) {
  const u = (m.unit || '').toLowerCase(), n = Number(m.amount) || 1;
  if (m.type === 'cream' || /layer/.test(u)) return { qty: t('u_layer'), noNum: true };
  if ((m.type === 'tablet' || /tab/.test(u)) && n === 0.5) return { qty: t('u_half'), noNum: true };
  const map = [[/tab/, 'u_tablet', 'u_tablets'], [/cap/, 'u_capsule', 'u_capsules'], [/ml/, 'u_ml', 'u_ml'], [/sachet|packet/, 'u_sachet', 'u_sachet'], [/drop/, 'u_drop', 'u_drops'], [/puff/, 'u_puff', 'u_puffs'], [/unit|iu/, 'u_unit', 'u_units'], [/patch/, 'u_patch', 'u_patch']];
  for (const [re, one, many] of map) if (re.test(u)) return { qty: `${n} ${t(n === 1 ? one : many)}` };
  const fall = { tablet: ['u_tablet', 'u_tablets'], capsule: ['u_capsule', 'u_capsules'], syrup: ['u_ml', 'u_ml'], powder: ['u_sachet', 'u_sachet'], drops: ['u_drop', 'u_drops'], inhaler: ['u_puff', 'u_puffs'], injection: ['u_unit', 'u_units'], patch: ['u_patch', 'u_patch'] }[m.type];
  return { qty: fall ? `${n} ${t(n === 1 ? fall[0] : fall[1])}` : `${n} ${esc(m.unit || '')}` };
}
function doseSentence(m) {
  let { qty } = unitWord(m);
  if ((m.type === 'syrup' || /ml/i.test(m.unit || '')) && Number(m.amount) % 5 === 0) qty += ` (${t('spoons', { n: Number(m.amount) / 5 })})`;
  let s = t('sentence', { verb: t('v_' + (m.type || 'other')), qty });
  s = s.charAt(0).toUpperCase() + s.slice(1);
  if (m.area) s += S.lang === 'en' ? ` ${m.type === 'drops' || m.type === 'patch' ? 'in' : 'on'} ${tx(m.area)}`.replace(' in on ', ' on ') : ` — ${tx(m.area)}`;
  return s;
}
const foodLabel = f => f && f !== 'any' ? t(f) : '';

/* ---------- schedule ---------- */
function active(m, day) { if (!m.start) return true; if (day < m.start) return false; if (!m.days) return true; return daysBetween(m.start, day) < m.days; }
function dosesFor(day) {
  const out = [];
  for (const m of S.meds) {
    if (m.asNeeded || !active(m, day)) continue;
    const times = (m.times && m.times.length) ? m.times : (m.slots || []).map(s => SLOT_TIME[s]);
    for (const tm of [...new Set(times)]) out.push({ key: `${m.id}@${tm}`, time: tm, med: m });
  }
  return out.sort((a, b) => a.time.localeCompare(b.time));
}
function statusOf(d, day = today()) {
  const e = S.log[day]?.[d.key];
  if (e) return e.s;
  if (day < today()) return 'missed';
  const now = new Date(), [h, mi] = d.time.split(':').map(Number), due = new Date(); due.setHours(h, mi, 0, 0);
  const diff = (now - due) / 6e4;
  return diff < -15 ? 'later' : diff <= 30 ? 'dueNow' : 'missed';
}
const isDone = s => s === 'taken' || s === 'given' || s === 'skipped';
function statusChip(d, day) {
  const s = statusOf(d, day), e = S.log[day || today()]?.[d.key];
  const label = s === 'given' ? t('givenBy', { who: tx(e?.by || '') }) : t(s);
  return `<span class="status st-${s}">${isDone(s) && s !== 'skipped' ? '✓ ' : ''}${esc(label)}</span>`;
}

/* ---------- AI calls ---------- */
async function api(path, body) {
  const ac = new AbortController(); const timer = setTimeout(() => ac.abort(), 62000);
  let r;
  try { r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ac.signal }); }
  catch (e) { throw new Error(e.name === 'AbortError' ? 'The AI took too long. Please try again.' : 'No internet connection.'); }
  finally { clearTimeout(timer); }
  let j = {}; try { j = await r.json(); } catch {}
  if (!r.ok) throw new Error(j.error || `Error ${r.status}`);
  return j;
}
async function translateFreeText() {
  if (S.lang === 'en') return;
  const need = new Set();
  for (const m of S.meds) for (const s of [m.area, m.notes]) if (s && !S.tr[S.lang]?.[s]) need.add(s);
  for (const c of S.care.contacts || []) if (c.name && !S.tr[S.lang]?.[c.name]) need.add(c.name);
  if (!need.size || ui.translatingFree) return;
  ui.translatingFree = true;
  try {
    const arr = [...need], strings = Object.fromEntries(arr.map((s, i) => ['k' + i, s]));
    const out = await api('/api/translate', { language: lang().en || lang().name, strings });
    S.tr[S.lang] = S.tr[S.lang] || {};
    arr.forEach((s, i) => { if (out.strings?.['k' + i]) S.tr[S.lang][s] = out.strings['k' + i]; });
    save(); render();
  } catch { /* keep English */ } finally { ui.translatingFree = false; }
}

/* ---------- speech + sound ---------- */
function speak(text) {
  if (!('speechSynthesis' in window)) return toast('Read aloud is not available on this phone.');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang().speech || 'en-IN'; u.rate = 0.85;
  const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(u.lang.slice(0, 2).toLowerCase()));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
let actx, alarmTimer;
function tone(freq, dur, when = 0, vol = 0.3) {
  actx = actx || new (window.AudioContext || window.webkitAudioContext)();
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = 'sine'; o.frequency.value = freq; g.gain.value = vol;
  o.connect(g); g.connect(actx.destination);
  const t0 = actx.currentTime + when; o.start(t0); g.gain.setTargetAtTime(0, t0 + dur * 0.7, dur * 0.2); o.stop(t0 + dur);
}
const chime = () => { try { tone(880, .35); tone(1175, .5, .3); navigator.vibrate?.([200, 100, 200]); } catch {} };
function alarmOn() { alarmOff(); const beat = () => { try { tone(960, .45, 0, .9); tone(640, .45, .5, .9); navigator.vibrate?.([400, 100, 400]); } catch {} }; beat(); alarmTimer = setInterval(beat, 1000); ui.alarm = true; render(); }
function alarmOff() { clearInterval(alarmTimer); alarmTimer = null; ui.alarm = false; }

/* ---------- toast / sheet ---------- */
let toastT;
function toast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600); }
function sheet(html) { const el = document.getElementById('sheet'); if (!html) { el.hidden = true; el.innerHTML = ''; return; } el.innerHTML = `<div class="panel">${html}</div>`; el.hidden = false; el.querySelector('button,input')?.focus(); }

/* ---------- router ---------- */
const route = () => (location.hash.slice(2) || (S.profile ? 'today' : 'welcome')).split('/')[0];
const go = r => { if (location.hash === '#/' + r) render(); else location.hash = '#/' + r; };
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); document.getElementById('app').focus({ preventScroll: true }); });

function render() {
  const r = route();
  const screens = { welcome, setup, add, check, today: todayView, family, meds: medsView, care, help, settings };
  const fn = screens[r] || (S.profile ? todayView : welcome);
  document.documentElement.lang = (lang().speech || 'en').slice(0, 2);
  document.getElementById('top').innerHTML = topBar(r);
  document.getElementById('app').innerHTML = fn() + `<footer class="foot">${esc(t('safety'))}<br>${esc(t('privacy'))}</footer>`;
  const showTabs = S.profile && S.meds.length && ['today', 'family', 'meds', 'care'].includes(r);
  const tabs = document.getElementById('tabs');
  tabs.hidden = !showTabs; document.body.classList.toggle('nonav', !showTabs);
  if (showTabs) tabs.innerHTML = [['today', 'navToday', I.home], ['family', 'navFamily', I.family], ['meds', 'navMeds', I.pills], ['care', 'navCare', I.heart]]
    .map(([k, l, ic]) => `<button data-go="${k}" ${r === k ? 'aria-current="page"' : ''}>${ic}<span>${esc(t(l))}</span></button>`).join('');
  if (r === 'today' || r === 'meds' || r === 'family') translateFreeText();
}
function topBar(r) {
  return `<button class="brand" data-go="${S.profile ? 'today' : 'welcome'}" aria-label="DoseBuddy home">${I.logo(true)}<span>Dose<b>Buddy</b></span></button><span class="sp"></span>
  ${S.profile ? `<button class="iconbtn" data-go="settings" aria-label="${esc(t('settings'))}">${I.gear.replace('<svg', '<svg width="24" height="24"')}</button>` : ''}
  <button class="helpbtn" data-go="help" aria-label="${esc(t('help'))}">${I.help}<span>${esc(t('help'))}</span></button>`;
}

/* ---------- screens ---------- */
function langPills() {
  const all = { ...Object.fromEntries(Object.entries(LANGS).map(([k, v]) => [k, v.name])), ...Object.fromEntries(Object.entries(S.langs).map(([k, v]) => [k, v.name])) };
  return `<div class="langpills" role="group" aria-label="${esc(t('language'))}">${Object.entries(all).map(([k, n]) => `<button class="pill" data-lang="${k}" aria-pressed="${S.lang === k}">${esc(n)}</button>`).join('')}<button class="pill" data-act="addlang">${esc(t('addLang'))}</button></div>`;
}
function welcome() {
  return `<section class="hero">${I.logo(false)}<div class="word">Dose<b>Buddy</b></div><div class="tag">${esc(t('tagline'))}</div><p class="lead">${esc(t('welcomeLead'))}</p></section>
  ${langPills()}
  <div class="stack"><button class="btn primary" data-act="start">${esc(t('setupBtn'))}</button>
  <button class="btn ghost" data-act="sample">${I.spark}${esc(t('sampleBtn'))}</button></div>
  <p class="note" style="margin-top:14px">${esc(t('sampleNote'))}</p>`;
}
function setup() {
  const st = ui.step || 1, p = ui.p || (ui.p = { name: S.profile?.name || '', mode: S.profile?.mode || '' });
  const head = `<div class="stepper">${esc(t('step', { n: st }))}</div><div class="progress"><i style="width:${st * 33.4}%"></i></div>`;
  if (st === 1) return head + `<h1>${esc(t('parentNameQ'))}</h1><input class="in" id="pname" value="${esc(p.name)}" placeholder="${esc(t('parentNamePh'))}" autocomplete="off" aria-label="${esc(t('parentNameQ'))}">
    <div class="stack" style="margin-top:18px"><button class="btn primary" data-act="s1">${esc(t('next'))}</button></div>`;
  if (st === 2) { const nm = p.name || 'Amma'; return head + `<h1>${esc(t('whoGivesQ'))}</h1><div class="stack">
    <button class="choice" data-mode="self" aria-pressed="${p.mode === 'self'}"><span class="ic">${I.user}</span><span><b>${esc(t('selfMode', { name: nm }))}</b><span>${esc(t('selfModeSub'))}</span></span></button>
    <button class="choice" data-mode="helper" aria-pressed="${p.mode === 'helper'}"><span class="ic">${I.hands}</span><span><b>${esc(t('helperMode'))}</b><span>${esc(t('helperModeSub'))}</span></span></button></div>
    <div class="row" style="margin-top:18px"><button class="btn soft" data-act="sback">${esc(t('back'))}</button><button class="btn primary" data-act="s2" ${p.mode ? '' : 'disabled'}>${esc(t('next'))}</button></div>`; }
  return head + `<h1>${esc(t('langQ'))}</h1>${langPills()}<div class="row" style="margin-top:8px"><button class="btn soft" data-act="sback">${esc(t('back'))}</button><button class="btn primary" data-act="s3">${esc(t('next'))}</button></div>`;
}
function add() {
  if (ui.busy) return `<h1>${esc(t('addMedsTitle'))}</h1>${ui.img ? `<img class="preview" src="${ui.img}" alt="">` : ''}<div class="busy"><span class="spin"></span><span>${esc(t('reading'))}<br><span class="small muted">${esc(t('readingWait'))}</span></span></div>`;
  const errHtml = ui.err ? `<p class="err" role="alert">${esc(ui.err)}</p>` : '';
  if (ui.paste) return `<h1>${esc(t('pasteBtn'))}</h1>${errHtml}<textarea class="in" id="ptext" placeholder="${esc(t('pastePh'))}" aria-label="${esc(t('pasteBtn'))}">${esc(ui.text || '')}</textarea>
    <div class="row" style="margin-top:14px"><button class="btn soft" data-act="pasteback">${esc(t('back'))}</button><button class="btn primary" data-act="readtext">${I.spark.replace('#E8794A', '#fff')}${esc(t('readAI'))}</button></div>`;
  return `<h1>${esc(t('addMedsTitle'))}</h1><p class="lead">${esc(t('addMedsLead'))}</p>${errHtml}<div class="stack">
    <label class="method star"><span class="ic" style="background:#FFF1E8">${I.camera}</span>${esc(t('photoBtn'))}<input type="file" accept="image/*" capture="environment" class="sr" data-file></label>
    <label class="method"><span class="ic" style="background:#EEF4F3">${I.image}</span>${esc(t('galleryBtn'))}<input type="file" accept="image/*" class="sr" data-file></label>
    <button class="method" data-act="paste"><span class="ic" style="background:#EEF4F3">${I.text}</span>${esc(t('pasteBtn'))}</button>
    <button class="method" data-act="manual"><span class="ic" style="background:#EEF4F3">${I.plus}</span>${esc(t('manualBtn'))}</button>
    <button class="method" data-act="usesample"><span class="ic" style="background:#FFF1E8">${I.spark}</span>${esc(t('useSample'))}</button>
    <button class="method" data-act="samplephoto"><span class="ic" style="background:#FFF1E8">${I.camera}</span>${esc(t('samplePhoto'))}</button></div>`;
}
const emptyMed = () => ({ name: '', strength: '', type: 'tablet', amount: 1, unit: 'tablet', area: '', slots: ['morning'], times: [], food: 'after', days: 0, asNeeded: false, maxPerDay: 0, notes: '', confidence: 'high' });
const cleanName = m => (m.strength && m.name && m.name.toLowerCase().includes(m.strength.toLowerCase())) ? m.name.replace(new RegExp('\\s*' + m.strength.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*', 'i'), ' ').trim() : m.name;
function medSummary(m) {
  const when = m.asNeeded ? t('asNeededTitle') + (m.maxPerDay ? ` · max ${m.maxPerDay}` : '') : ((m.times?.length ? m.times.map(fmtTime) : (m.slots || []).map(s => t(s))).join(' · '));
  return `<div class="med">${miBox(m.type)}<div style="flex:1;min-width:0"><h3>${esc(m.name || '—')} ${m.strength ? `<span class="muted" style="font-weight:600">${esc(m.strength)}</span>` : ''}</h3>
    <div class="sub">${esc(t('t_' + m.type))} · ${esc(doseSentence(m))}${foodLabel(m.food) ? ' · ' + esc(foodLabel(m.food)) : ''}</div>
    <div class="slotrow"><span class="slot">${esc(when || '—')}</span>${m.asNeeded && !m.days ? '' : `<span class="slot" style="background:#EEF4F3;color:#13616A">${m.days ? esc(m.days + (S.lang === 'en' ? ' days' : '')) : esc(t('everyDay'))}</span>`}</div>
    ${m.notes ? `<div class="sub" style="margin-top:6px">${esc(tx(m.notes))}</div>` : ''}${m.confidence === 'low' ? `<span class="tagline">⚠ ${esc(t('pleaseCheck'))}</span>` : ''}</div></div>`;
}
function medForm(m, i) {
  const types = ['tablet', 'capsule', 'syrup', 'powder', 'cream', 'drops', 'inhaler', 'injection', 'patch', 'other'];
  return `<div class="card" data-i="${i}"><label class="f" for="n${i}">${esc(t('medName'))}</label><input class="in" id="n${i}" data-f="name" value="${esc(m.name)}">
  <div class="row"><div><label class="f" for="s${i}">${esc(t('strength'))}</label><input class="in" id="s${i}" data-f="strength" value="${esc(m.strength)}"></div>
  <div><label class="f" for="ty${i}">${esc(t('medType'))}</label><select class="in" id="ty${i}" data-f="type">${types.map(x => `<option value="${x}" ${m.type === x ? 'selected' : ''}>${esc(t('t_' + x))}</option>`).join('')}</select></div></div>
  <div class="row"><div><label class="f" for="a${i}">${esc(t('amount'))}</label><input class="in" id="a${i}" data-f="amount" type="number" step="0.5" min="0" value="${esc(m.amount)}"></div>
  <div><label class="f" for="u${i}">&nbsp;</label><input class="in" id="u${i}" data-f="unit" value="${esc(m.unit)}" aria-label="unit"></div></div>
  <label class="f" for="ar${i}">${esc(t('area'))}</label><input class="in" id="ar${i}" data-f="area" value="${esc(m.area)}">
  <label class="check"><input type="checkbox" data-f="asNeeded" ${m.asNeeded ? 'checked' : ''}> ${esc(t('asNeededQ'))}</label>
  ${m.asNeeded ? `<label class="f" for="mx${i}">${esc(t('maxDayQ'))}</label><input class="in" id="mx${i}" data-f="maxPerDay" type="number" min="0" value="${esc(m.maxPerDay || '')}">` : `
  <label class="f">${esc(t('whenQ'))}</label><div class="chips">${['morning', 'afternoon', 'evening', 'night'].map(s => `<button class="chip" data-slot="${s}" aria-pressed="${(m.slots || []).includes(s)}">${esc(t(s))}</button>`).join('')}</div>`}
  <label class="f">${esc(t('foodQ'))}</label><div class="chips">${['before', 'after', 'with', 'any'].map(f => `<button class="chip" data-food="${f}" aria-pressed="${m.food === f}">${esc(t(f))}</button>`).join('')}</div>
  <label class="f" for="d${i}">${esc(t('daysQ'))}</label><input class="in" id="d${i}" data-f="days" type="number" min="0" value="${esc(m.days || 0)}">
  <div class="cardacts"><button class="btn soft" data-act="delmed" data-i="${i}">${esc(t('remove'))}</button><button class="btn go" data-act="donemed" data-i="${i}">${esc(t('done'))}</button></div></div>`;
}
function check() {
  if (!draft) return add();
  const lowLeft = draft.meds.some(m => m.confidence === 'low' && !m._ok);
  return `<h1>${esc(t('checkTitle'))}</h1><p class="lead">${esc(t('checkLead'))}</p>${ui.notice ? `<p class="note">${esc(ui.notice)}</p>` : ''}
  <div class="stack">${draft.meds.map((m, i) => ui.edit === i ? medForm(m, i) : `<div class="card ${m.confidence === 'low' && !m._ok ? 'warn' : ''}">${medSummary(m)}
    <div class="cardacts"><button class="btn soft" data-act="editmed" data-i="${i}">${esc(t('edit'))}</button>${m.confidence === 'low' && !m._ok ? `<button class="btn go" data-act="okmed" data-i="${i}">✓ OK</button>` : ''}</div></div>`).join('')}
  <button class="btn soft" data-act="addmed">${esc(t('addAnother'))}</button>
  <button class="btn primary" data-act="savesched" ${draft.meds.length ? '' : 'disabled'}>${esc(t('saveSchedule'))}</button>
  ${lowLeft ? `<p class="small muted" style="margin:0">${esc(t('checkFirst'))}</p>` : ''}</div>`;
}
function nextDose(list) { return list.find(d => statusOf(d) === 'dueNow') || list.find(d => statusOf(d) === 'missed') || list.find(d => statusOf(d) === 'later'); }
function todayView() {
  if (!S.profile) return welcome();
  if (!S.meds.length) return `<h1>${esc(t('noMeds'))}</h1><div class="stack"><button class="btn primary" data-go="add">${esc(t('addMore'))}</button><button class="btn ghost" data-act="sample">${I.spark}${esc(t('sampleBtn'))}</button></div>`;
  const list = dosesFor(today()), nd = nextDose(list), p = S.profile;
  const visit = visitBanner();
  let card;
  if (!list.length) card = `<div class="alldone">${esc(t('noDoses'))}</div>`;
  else if (!nd) card = `<div class="alldone">${I.check.replace('stroke="currentColor"', 'stroke="#1FA37A"')}${esc(t('allDone'))}</div>`;
  else {
    const s = statusOf(nd), m = nd.med, sentence = doseSentence(m), food = foodLabel(m.food);
    const speakText = `${fmtTime(nd.time)}. ${m.name}. ${sentence}. ${food}`;
    card = `<article class="dose ${s === 'dueNow' ? 'now' : s === 'missed' ? 'miss' : ''}" aria-label="${esc(t('nextDose'))}">
      <div class="when"><span>${esc(t('nextDose'))} · ${esc(t(slotOf(nd.time)))}</span>${statusChip(nd)}</div>
      <div class="time">${fmtTime(nd.time)}</div>
      <div class="what">${miBox(m.type)}<div><div class="name">${esc(m.name)}</div><div class="muted">${esc(m.strength || '')} ${esc(t('t_' + m.type))}</div></div></div>
      <div class="act">${esc(sentence)}</div>${food ? `<div class="food">${I.food.replace('<svg', '<svg width="24" height="24"')}${esc(food)}</div>` : ''}
      ${m.notes ? `<div class="muted" style="margin-top:6px">${esc(tx(m.notes))}</div>` : ''}
      ${p.mode === 'helper' ? `<button class="btn go bigbtn" data-act="given" data-k="${nd.key}">${I.check}${esc(t('givenBtn'))}</button>` : `<button class="btn go bigbtn" data-act="took" data-k="${nd.key}">${I.check}${esc(t('iTookIt'))}</button>`}
      <div class="subacts"><button class="btn soft" data-act="speak" data-say="${esc(speakText)}">${I.speaker}${esc(t('readAloud'))}</button><button class="btn soft" data-act="skip" data-k="${nd.key}">${I.skip}${esc(t('skip'))}</button></div></article>`;
  }
  const prn = S.meds.filter(m => m.asNeeded && active(m, today()));
  return `<div class="hello"><span class="avatar">${esc((p.name || 'A').trim().charAt(0).toUpperCase())}</span><div><h1>${esc(p.name)}</h1><span class="muted">${esc(t('todayTitle'))} · ${new Date().toLocaleDateString(lang().speech || 'en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</span> ${S.sample ? `<span class="badge">${esc(t('sampleBadge'))}</span>` : ''}</div></div>
  ${visit}${card}
  ${list.length ? `<h2>${esc(t('todayTitle'))}</h2><div class="list">${list.map(d => `<div class="li">${miBox(d.med.type)}<span class="t">${fmtTime(d.time).replace(' ', '\u00a0')}</span><span class="n"><b>${esc(d.med.name)}</b><span>${esc(doseSentence(d.med))}</span>${statusChip(d)}</span></div>`).join('')}</div>` : ''}
  ${prn.length ? `<h2>${esc(t('asNeededTitle'))}</h2><div class="list">${prn.map(prnRow).join('')}</div>` : ''}`;
}
function prnRow(m) {
  const used = (S.prn[today()]?.[m.id] || []).length, max = m.maxPerDay || 0, full = max && used >= max;
  return `<div class="li" style="flex-wrap:wrap">${miBox(m.type)}<span class="n"><b>${esc(m.name)} ${esc(m.strength || '')}</b><span>${esc(doseSentence(m))}${m.notes ? ' · ' + esc(tx(m.notes)) : ''}</span><span>${max ? esc(t('limitLeft', { used, max })) : ''}</span></span>
  ${full ? `<p class="err" style="width:100%;margin:6px 0 0">${esc(t('limitReached'))}</p>` : `<button class="btn go" style="width:auto;min-height:56px;font-size:19px" data-act="prn" data-id="${m.id}">${esc(t('takeNow'))}</button>`}</div>`;
}
function visitBanner() {
  const v = S.care.nextVisit; if (!v) return '';
  const n = daysBetween(today(), v); if (n < 0 || n > 14) return '';
  return `<div class="banner">${I.cal}<span>${esc(n === 0 ? t('visitToday') : t('visitIn', { n }))}${S.care.doctor ? ' · ' + esc(S.care.doctor) : ''}</span></div>`;
}
function family() {
  const list = dosesFor(today()), sts = list.map(d => statusOf(d));
  const done = sts.filter(s => s === 'taken' || s === 'given').length, missed = sts.filter(s => s === 'missed').length, due = sts.filter(s => s === 'dueNow' || s === 'later').length;
  const week = [...Array(7)].map((_, i) => addDays(today(), i - 6)).map(day => { const ds = dosesFor(day); const ok = ds.filter(d => ['taken', 'given'].includes(S.log[day]?.[d.key]?.s)).length; return { day, ok, total: ds.length }; });
  return `<h1>${esc(t('familyTitle'))}</h1><p class="lead">${esc(S.profile.name)} · ${esc(t('familyLead'))}</p>
  <div class="stats"><div class="stat g"><b>${done}</b><span>${esc(t('doneCount'))}</span></div><div class="stat c"><b>${due}</b><span>${esc(t('dueCount'))}</span></div><div class="stat r"><b>${missed}</b><span>${esc(t('missedCount'))}</span></div></div>
  ${visitBanner()}
  <div class="list">${list.map(d => { const e = S.log[today()]?.[d.key]; return `<div class="li">${miBox(d.med.type)}<span class="t">${fmtTime(d.time).replace(' ', '\u00a0')}</span><span class="n"><b>${esc(d.med.name)}</b><span>${esc(doseSentence(d.med))}${e?.at ? ' · ' + new Date(e.at).toLocaleTimeString(lang().speech || 'en-IN', { hour: 'numeric', minute: '2-digit' }) : ''}${e?.why ? ' · ' + esc(e.why) : ''}</span>${statusChip(d)}</span></div>`; }).join('')}</div>
  ${S.meds.some(m => m.asNeeded) ? `<h2>${esc(t('asNeededTitle'))}</h2><div class="list">${S.meds.filter(m => m.asNeeded).map(m => `<div class="li">${miBox(m.type)}<span class="n"><b>${esc(m.name)}</b><span>${esc(t('limitLeft', { used: (S.prn[today()]?.[m.id] || []).length, max: m.maxPerDay || '–' }))}</span></span></div>`).join('')}</div>` : ''}
  <h2>${esc(t('history'))}</h2><div class="week">${week.map(w => `<div class="day">${new Date(w.day + 'T00:00').toLocaleDateString(lang().speech || 'en-IN', { weekday: 'short' })}<i><em style="height:${w.total ? Math.round(w.ok / w.total * 100) : 0}%"></em></i>${w.ok}/${w.total}</div>`).join('')}</div>`;
}
function medsView() {
  return `<h1>${esc(t('medsTitle'))}</h1><div class="stack">${S.meds.map(m => { const left = m.days ? m.days - daysBetween(m.start, today()) : 0; return `<div class="card">${medSummary(m)}${m.days ? `<p class="small muted" style="margin:8px 0 0">${esc(t('daysLeft', { n: Math.max(0, left) }))}</p>` : ''}
    <div class="cardacts"><button class="btn soft" data-act="removemed" data-id="${m.id}">${esc(t('remove'))}</button></div></div>`; }).join('')}
  <button class="btn primary" data-go="add">${esc(t('addMore'))}</button>
  <button class="btn ghost" data-act="ics">${I.cal}${esc(t('calendarBtn'))}</button><p class="small muted" style="margin:0">${esc(t('calendarNote'))}</p></div>`;
}
function care() {
  const c = S.care;
  if (!ui.editCare) return `<h1>${esc(t('careTitle'))}</h1><div class="stack">
    <div class="card"><h2 style="margin-top:0">${esc(t('doctor'))}</h2><dl class="kv"><dt>${esc(t('doctor'))}</dt><dd>${esc(c.doctor || '—')}</dd><dt>${esc(t('hospital'))}</dt><dd>${esc(c.hospital || '—')}</dd><dt>${esc(t('lastVisit'))}</dt><dd>${esc(fmtDate(c.lastVisit) || '—')}</dd><dt>${esc(t('nextVisit'))}</dt><dd>${esc(fmtDate(c.nextVisit) || '—')}</dd></dl>
      ${c.phone ? `<a class="btn ghost" style="margin-top:12px" href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${I.phone}${esc(t('call'))} ${esc(c.doctor || '')}</a>` : ''}</div>
    <div class="card"><h2 style="margin-top:0">${esc(t('emergencyContacts'))}</h2>${(c.contacts || []).length ? c.contacts.map(x => x.phone ? `<a class="btn ghost" style="margin-top:8px" href="tel:${esc(x.phone.replace(/[^\d+]/g, ''))}">${I.phone}${esc(tx(x.name))}</a>` : `<p class="muted">${esc(tx(x.name))} — ${esc(t('sampleNum'))}</p>`).join('') : `<p class="muted">${esc(t('noContact'))}</p>`}</div>
    <div class="card"><h2 style="margin-top:0">${esc(t('healthInfo'))}</h2><dl class="kv"><dt>${esc(t('allergies'))}</dt><dd>${esc(c.allergies || '—')}</dd><dt>${esc(t('conditions'))}</dt><dd>${esc(c.conditions || '—')}</dd><dt>${esc(t('bloodGroup'))}</dt><dd>${esc(c.blood || '—')}</dd></dl></div>
    <button class="btn primary" data-act="editcare">${esc(t('edit'))}</button></div>`;
  const f = (k, label, type = 'text') => `<label class="f" for="c_${k}">${esc(t(label))}</label><input class="in" id="c_${k}" data-c="${k}" type="${type}" value="${esc(c[k] || '')}">`;
  return `<h1>${esc(t('careTitle'))}</h1><div class="card">${f('doctor', 'doctor')}${f('hospital', 'hospital')}${f('phone', 'phone', 'tel')}${f('lastVisit', 'lastVisit', 'date')}${f('nextVisit', 'nextVisit', 'date')}
  <h2>${esc(t('emergencyContacts'))}</h2>${(c.contacts || []).map((x, i) => `<div class="row"><input class="in" data-cn="${i}" value="${esc(x.name)}" placeholder="${esc(t('contactName'))}" aria-label="${esc(t('contactName'))}"><input class="in" data-cp="${i}" type="tel" value="${esc(x.phone)}" placeholder="${esc(t('phone'))}" aria-label="${esc(t('phone'))}"></div>`).join('<div style="height:8px"></div>')}
  <button class="linkbtn" data-act="addcontact">${esc(t('addContact'))}</button>
  ${f('allergies', 'allergies')}${f('conditions', 'conditions')}${f('blood', 'bloodGroup')}
  <div class="row" style="margin-top:16px"><button class="btn soft" data-act="cancelcare">${esc(t('cancel'))}</button><button class="btn primary" data-act="savecare">${esc(t('save'))}</button></div></div>`;
}
function help() {
  const c = S.care, first = (c.contacts || []).find(x => x.phone);
  return `<h1>${esc(t('helpTitle'))}</h1><div class="helpgrid">
  ${first ? `<a class="btn go" href="tel:${esc(first.phone.replace(/[^\d+]/g, ''))}">${I.phone}${esc(t('call'))} ${esc(tx(first.name))}</a>` : `<p class="note">${esc(t('noContact'))}</p>`}
  <a class="btn danger" href="tel:112">${I.phone}${esc(t('call112'))}</a>
  ${ui.alarm ? `<button class="btn ghost" data-act="alarmoff">${I.bell}${esc(t('stopAlarm'))}</button>` : `<button class="btn primary" data-act="alarm">${I.bell}${esc(t('soundAlarm'))}</button>`}
  <div class="info"><h2 style="margin-top:0">${esc(t('healthInfo'))}${S.profile ? ' · ' + esc(S.profile.name) : ''}</h2>
    <p class="big">${esc(t('allergies'))}: ${esc(c.allergies || '—')}</p><p class="big">${esc(t('conditions'))}: ${esc(c.conditions || '—')}</p><p class="big">${esc(t('bloodGroup'))}: ${esc(c.blood || '—')}</p>
    <p>${esc(t('medsTitle'))}: ${esc(S.meds.map(m => m.name + (m.strength ? ' ' + m.strength : '')).join(', ') || '—')}</p></div>
  <button class="btn soft" data-act="back">${esc(t('back'))}</button></div>`;
}
function settings() {
  const p = S.profile || {};
  return `<h1>${esc(t('settings'))}</h1><div class="card"><label class="f" for="sn">${esc(t('parentName'))}</label><input class="in" id="sn" value="${esc(p.name || '')}">
  <label class="f">${esc(t('modeLabel'))}</label><div class="stack"><button class="choice" data-setmode="self" aria-pressed="${p.mode === 'self'}"><span class="ic">${I.user}</span><span><b>${esc(t('selfMode', { name: p.name || 'Amma' }))}</b></span></button>
  <button class="choice" data-setmode="helper" aria-pressed="${p.mode === 'helper'}"><span class="ic">${I.hands}</span><span><b>${esc(t('helperMode'))}</b></span></button></div>
  <label class="f">${esc(t('language'))}</label>${langPills()}
  <button class="btn primary" data-act="savesettings">${esc(t('save'))}</button></div>
  <div class="stack" style="margin-top:16px"><button class="btn soft" data-act="clear">${esc(t('clearData'))}</button></div>`;
}

/* ---------- actions ---------- */
function logDose(key, entry) { const d = today(); S.log[d] = S.log[d] || {}; S.log[d][key] = { ...entry, at: Date.now() }; save(); }
async function readPrescription(payload) {
  ui.busy = true; ui.err = ''; render();
  try {
    const out = await api('/api/read-prescription', payload);
    if (!out.medicines?.length) { ui.busy = false; ui.err = t('noneFound'); return render(); }
    startDraft(out, '');
  } catch (e) {
    ui.busy = false;
    if (payload.text === SAMPLE_TEXT || payload.sample) return startDraft(SAMPLE_PARSED, t('aiOffline'));
    ui.err = t('readFail', { why: e.message }); render();
  }
}
function startDraft(out, notice) {
  draft = { meds: out.medicines.map(m => ({ ...emptyMed(), ...m, name: cleanName(m) })), doctor: out.doctorName || '' };
  if (out.doctorName && !S.care.doctor) S.care.doctor = out.doctorName;
  ui = { notice }; save(); go('check');
}
async function onFile(input) {
  const file = input.files?.[0]; if (!file) return;
  const img = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
  const el = await new Promise(res => { const i = new Image(); i.onload = () => res(i); i.src = img; });
  const max = 1600, k = Math.min(1, max / Math.max(el.width, el.height));
  const c = document.createElement('canvas'); c.width = Math.round(el.width * k); c.height = Math.round(el.height * k);
  c.getContext('2d').drawImage(el, 0, 0, c.width, c.height);
  const url = c.toDataURL('image/jpeg', 0.85); ui.img = url;
  readPrescription({ image: url.split(',')[1], mime: 'image/jpeg' });
}
async function sampleTextOrPhoto() {
  try {
    const blob = await (await fetch('assets/sample-prescription.jpg')).blob();
    const url = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(blob); });
    ui.img = url; readPrescription({ image: url.split(',')[1], mime: 'image/jpeg', sample: true });
  } catch { readPrescription({ text: SAMPLE_TEXT }); }
}
function loadSample() {
  S = blank(); S.lang = load().lang || 'en';
  S.profile = { name: 'Lakshmi', mode: 'self' }; S.sample = true;
  S.care = { doctor: 'Dr. S. Meena', hospital: 'Sunrise Clinic (sample)', phone: '', lastVisit: addDays(today(), -4), nextVisit: addDays(today(), 10), contacts: [{ name: 'Son – Ravi (sample)', phone: '' }], allergies: 'Penicillin (sample)', conditions: 'High blood pressure, diabetes (sample)', blood: 'B+' };
  save(); ui = { text: SAMPLE_TEXT }; location.hash = '#/add'; readPrescription({ text: SAMPLE_TEXT });
}
function downloadICS() {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DoseBuddy//EN', 'CALSCALE:GREGORIAN'];
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  for (const d of dosesFor(today())) {
    const m = d.med, start = today().replace(/-/g, '') + 'T' + d.time.replace(':', '') + '00';
    const left = m.days ? m.days - daysBetween(m.start, today()) : 0;
    lines.push('BEGIN:VEVENT', `UID:${d.key}-${Date.now()}@dosebuddy`, `DTSTAMP:${stamp}`, `DTSTART:${start}`, 'DURATION:PT10M',
      `SUMMARY:💊 ${S.profile.name}: ${m.name} – ${doseSentence(m)}`.replace(/[,;]/g, ' '), left > 0 ? `RRULE:FREQ=DAILY;COUNT=${left}` : 'RRULE:FREQ=DAILY',
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:DoseBuddy reminder', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' })); a.download = 'DoseBuddy-reminders.ics'; a.click();
}
async function addLanguage() {
  sheet(`<h2>${esc(t('addLang'))}</h2><label class="f" for="nl">${esc(t('addLangQ'))}</label><input class="in" id="nl" autocomplete="off"><div class="row" style="margin-top:16px"><button class="btn soft" data-act="closesheet">${esc(t('cancel'))}</button><button class="btn primary" data-act="dolang">${I.spark.replace('#E8794A', '#fff')}${esc(t('next'))}</button></div>`);
}
async function doLanguage() {
  const name = document.getElementById('nl')?.value.trim(); if (!name) return;
  sheet(`<div class="busy"><span class="spin"></span>${esc(t('translating', { lang: name }))}</div>`);
  try {
    const out = await api('/api/translate', { language: name, strings: BASE });
    const code = 'x-' + name.toLowerCase().replace(/[^a-z]/g, '').slice(0, 12);
    S.langs[code] = { name: out.languageName || name, en: name, speech: out.speechCode || 'en-IN', strings: { ...BASE, ...out.strings } };
    S.lang = code; save(); sheet(); render(); toast('✓ ' + (out.languageName || name));
  } catch (e) { sheet(`<p class="err">${esc(e.message)}</p><button class="btn soft" data-act="closesheet">${esc(t('back'))}</button>`); }
}
function pickPerson(key) {
  const who = ['son', 'daughter', 'spouse', 'helper', 'other'];
  sheet(`<h2>${esc(t('givenByQ'))}</h2><div class="stack">${who.map(w => `<button class="btn soft" data-act="givenby" data-k="${key}" data-who="${esc(t(w))}">${esc(t(w))}</button>`).join('')}<button class="linkbtn" data-act="closesheet">${esc(t('cancel'))}</button></div>`);
}
function pickSkip(key) {
  const why = ['skipNotWell', 'skipNoStock', 'skipDoctor', 'skipOther'];
  sheet(`<h2>${esc(t('skipWhy'))}</h2><div class="stack">${why.map(w => `<button class="btn soft" data-act="doskip" data-k="${key}" data-why="${esc(t(w))}">${esc(t(w))}</button>`).join('')}<button class="linkbtn" data-act="closesheet">${esc(t('cancel'))}</button></div>`);
}
function readForm(i) {
  const root = document.querySelector(`.card[data-i="${i}"]`); if (!root || !draft) return;
  const m = draft.meds[i];
  root.querySelectorAll('[data-f]').forEach(el => { const f = el.dataset.f; m[f] = el.type === 'checkbox' ? el.checked : el.type === 'number' ? Number(el.value || 0) : el.value.trim(); });
}

document.addEventListener('click', e => {
  const b = e.target.closest('button,[data-go]'); if (!b) return;
  if (b.dataset.go) { if (b.dataset.go === 'add') { ui = {}; } return go(b.dataset.go); }
  if (b.dataset.lang) { S.lang = b.dataset.lang; save(); return render(); }
  if (b.dataset.mode) { ui.p.mode = b.dataset.mode; return render(); }
  if (b.dataset.setmode) { S.profile.mode = b.dataset.setmode; save(); return render(); }
  if (b.dataset.slot != null && draft) { const i = +b.closest('.card').dataset.i; readForm(i); const m = draft.meds[i], s = b.dataset.slot; m.slots = m.slots.includes(s) ? m.slots.filter(x => x !== s) : [...m.slots, s]; m.times = []; return render(); }
  if (b.dataset.food && draft) { const i = +b.closest('.card').dataset.i; readForm(i); draft.meds[i].food = b.dataset.food; return render(); }
  const a = b.dataset.act, k = b.dataset.k;
  switch (a) {
    case 'start': ui = { step: 1 }; return go('setup');
    case 'sample': return loadSample();
    case 'addlang': return addLanguage();
    case 'dolang': return doLanguage();
    case 'closesheet': return sheet();
    case 's1': ui.p.name = document.getElementById('pname').value.trim(); if (!ui.p.name) return document.getElementById('pname').focus(); ui.step = 2; return render();
    case 's2': ui.step = 3; return render();
    case 'sback': ui.step = Math.max(1, (ui.step || 1) - 1); return render();
    case 's3': S.profile = { name: ui.p.name, mode: ui.p.mode }; S.sample = false; save(); ui = {}; return go('add');
    case 'paste': ui.paste = true; ui.err = ''; return render();
    case 'pasteback': ui.paste = false; return render();
    case 'readtext': { const v = document.getElementById('ptext').value.trim(); ui.text = v; if (!v) return; return readPrescription({ text: v }); }
    case 'usesample': ui.text = SAMPLE_TEXT; return readPrescription({ text: SAMPLE_TEXT });
    case 'samplephoto': return sampleTextOrPhoto();
    case 'manual': draft = { meds: [emptyMed()] }; ui = { edit: 0 }; return go('check');
    case 'editmed': ui.edit = +b.dataset.i; return render();
    case 'donemed': readForm(+b.dataset.i); draft.meds[+b.dataset.i]._ok = true; draft.meds[+b.dataset.i].confidence = 'high'; ui.edit = null; return render();
    case 'okmed': draft.meds[+b.dataset.i]._ok = true; return render();
    case 'delmed': draft.meds.splice(+b.dataset.i, 1); ui.edit = null; return render();
    case 'addmed': if (ui.edit != null) readForm(ui.edit); draft.meds.push(emptyMed()); ui.edit = draft.meds.length - 1; return render();
    case 'savesched': {
      if (ui.edit != null) readForm(ui.edit);
      const st = today();
      for (const m of draft.meds) { const { _ok, confidence, ...clean } = m; if (!clean.name) continue; S.meds.push({ ...clean, id: 'm' + Math.random().toString(36).slice(2, 8), start: st }); }
      draft = null; ui = {}; save(); toast('✓ ' + t('saved')); return go('today');
    }
    case 'took': logDose(k, { s: 'taken' }); chime(); toast('✓ ' + t('taken')); return render();
    case 'given': return pickPerson(k);
    case 'givenby': logDose(k, { s: 'given', by: b.dataset.who }); sheet(); chime(); toast('✓ ' + t('givenBy', { who: b.dataset.who })); return render();
    case 'skip': return pickSkip(k);
    case 'doskip': logDose(k, { s: 'skipped', why: b.dataset.why }); sheet(); return render();
    case 'speak': return speak(b.dataset.say);
    case 'prn': { const d = today(); S.prn[d] = S.prn[d] || {}; (S.prn[d][b.dataset.id] = S.prn[d][b.dataset.id] || []).push(Date.now()); save(); toast('✓ ' + t('taken')); return render(); }
    case 'removemed': S.meds = S.meds.filter(m => m.id !== b.dataset.id); save(); return render();
    case 'ics': return downloadICS();
    case 'editcare': ui.editCare = true; return render();
    case 'cancelcare': ui.editCare = false; return render();
    case 'addcontact': collectCare(); S.care.contacts.push({ name: '', phone: '' }); return render();
    case 'savecare': collectCare(); S.care.contacts = S.care.contacts.filter(c => c.name || c.phone); ui.editCare = false; save(); toast('✓ ' + t('saved')); return render();
    case 'alarm': return alarmOn();
    case 'alarmoff': alarmOff(); return render();
    case 'back': alarmOff(); return history.length > 1 ? history.back() : go('today');
    case 'savesettings': S.profile.name = document.getElementById('sn').value.trim() || S.profile.name; save(); toast('✓ ' + t('saved')); return go('today');
    case 'clear': if (confirmBox()) { localStorage.removeItem(KEY); S = blank(); draft = null; ui = {}; go('welcome'); } return;
  }
});
function confirmBox() { return window.confirm(t('clearConfirm')); }
function collectCare() {
  document.querySelectorAll('[data-c]').forEach(el => { S.care[el.dataset.c] = el.value.trim(); });
  document.querySelectorAll('[data-cn]').forEach(el => { S.care.contacts[+el.dataset.cn].name = el.value.trim(); });
  document.querySelectorAll('[data-cp]').forEach(el => { S.care.contacts[+el.dataset.cp].phone = el.value.trim(); });
}
document.addEventListener('change', e => { if (e.target.matches('[data-file]')) onFile(e.target); if (e.target.matches('[data-f="asNeeded"]') && draft) { const i = +e.target.closest('.card').dataset.i; readForm(i); render(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') sheet(); });
document.getElementById('sheet').addEventListener('click', e => { if (e.target.id === 'sheet') sheet(); });

/* ---------- live reminders while the app is open ---------- */
const chimed = new Set();
setInterval(() => {
  if (!S.profile || !S.meds.length) return;
  for (const d of dosesFor(today())) if (statusOf(d) === 'dueNow' && !chimed.has(today() + d.key)) { chimed.add(today() + d.key); chime(); if (route() === 'today') render(); }
}, 20000);
setInterval(() => { if (route() === 'today' || route() === 'family') render(); }, 60000);

render();
