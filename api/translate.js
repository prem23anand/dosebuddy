import { gemini, send, LITE_MODELS } from './_gemini.js';

// The app has ~300 phrases. A schema with one named field per phrase is too big for Gemini,
// so phrases go as a numbered list, in a few batches that run at the same time.
const BATCH = 50;

async function translateBatch(language, items) {
  const schema = { type: 'OBJECT', properties: { t: { type: 'ARRAY', items: { type: 'STRING' } } }, required: ['t'] };
  const prompt = `Translate each item of this JSON list into ${language} for a medicine reminder app used by elderly people in India and their families.
Use simple, warm, everyday words, in the language's own script. Keep {placeholders} exactly as they are. Keep medicine names, numbers and units like ml unchanged.
Return "t": a list with exactly ${items.length} translations, in the same order.
JSON list:\n${JSON.stringify(items)}`;
  const out = await gemini([{ text: prompt }], schema, { models: LITE_MODELS, timeoutMs: 20000, budgetMs: 45000 });
  return Array.isArray(out.t) ? out.t : [];
}
// If a batch comes back with the wrong number of lines, try it again in two halves;
// as a last resort that part stays in English instead of the whole language failing.
async function safeBatch(language, items, depth = 0) {
  try { const t = await translateBatch(language, items); if (t.length === items.length) return t; } catch (e) { if (depth === 0 && !items.length) throw e; }
  if (items.length > 6 && depth < 2) { const h = Math.ceil(items.length / 2); const [a, b] = await Promise.all([safeBatch(language, items.slice(0, h), depth + 1), safeBatch(language, items.slice(h), depth + 1)]); return [...a, ...b]; }
  return items.map(() => null);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Use POST.' });
  try {
    const { language, strings } = req.body || {};
    if (!language || !strings || typeof strings !== 'object') return send(res, 400, { error: 'Missing language or text.' });
    const lang = String(language).slice(0, 40);
    const keys = Object.keys(strings).slice(0, 600);
    const vals = keys.map(k => String(strings[k]).slice(0, 300));
    const batches = [];
    for (let i = 0; i < keys.length; i += BATCH) batches.push(vals.slice(i, i + BATCH));
    const meta = gemini([{ text: `For the language "${lang}", give its name in its own script and a BCP-47 text-to-speech code (e.g. te-IN).` }],
      { type: 'OBJECT', properties: { languageName: { type: 'STRING' }, speechCode: { type: 'STRING' } }, required: ['languageName', 'speechCode'] },
      { models: LITE_MODELS, timeoutMs: 10000, budgetMs: 20000 }).catch(() => ({ languageName: lang, speechCode: 'en-IN' }));
    const parts = await Promise.all(batches.map(b => safeBatch(lang, b)));
    const flat = parts.flat(), out = {};
    const missing = flat.filter(v => !v).length;
    if (missing > keys.length * 0.3) return send(res, 503, { error: 'The AI service is busy. Please try again in a minute.' });
    keys.forEach((k, i) => { const v = flat[i]; const want = (vals[i].match(/\{\w+\}/g) || []); out[k] = v && want.every(p => v.includes(p)) ? v : vals[i]; });
    const m = await meta;
    return send(res, 200, { languageName: m.languageName || lang, speechCode: m.speechCode || 'en-IN', strings: out });
  } catch (e) {
    return send(res, e.status && e.status < 600 ? e.status : 500, { error: e.message || 'Something went wrong.', tried: e.tried });
  }
}
