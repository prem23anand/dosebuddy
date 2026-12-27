import { gemini, send, LITE_MODELS } from './_gemini.js';

// The app has ~300 phrases. A schema with one named field per phrase is too big for Gemini,
// so phrases go as a numbered list, in a few batches that run at the same time.
const BATCH = 80;

async function translateBatch(language, items) {
  const schema = { type: 'OBJECT', properties: { t: { type: 'ARRAY', items: { type: 'STRING' } } }, required: ['t'] };
  const prompt = `Translate each item of this JSON list into ${language} for a medicine reminder app used by elderly people in India and their families.
Use simple, warm, everyday words, in the language's own script. Keep {placeholders} exactly as they are. Keep medicine names, numbers and units like ml unchanged.
Return "t": a list with exactly ${items.length} translations, in the same order.
JSON list:\n${JSON.stringify(items)}`;
  const out = await gemini([{ text: prompt }], schema, { models: LITE_MODELS, timeoutMs: 20000, budgetMs: 48000 });
  if (!Array.isArray(out.t) || out.t.length !== items.length) throw Object.assign(new Error('The translation came back incomplete. Please try again.'), { status: 502 });
  return out.t;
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
    const parts = await Promise.all(batches.map(b => translateBatch(lang, b)));
    const flat = parts.flat(), out = {};
    keys.forEach((k, i) => { const v = flat[i]; const want = (vals[i].match(/\{\w+\}/g) || []); out[k] = v && want.every(p => v.includes(p)) ? v : vals[i]; });
    const m = await meta;
    return send(res, 200, { languageName: m.languageName || lang, speechCode: m.speechCode || 'en-IN', strings: out });
  } catch (e) {
    return send(res, e.status && e.status < 600 ? e.status : 500, { error: e.message || 'Something went wrong.', tried: e.tried });
  }
}
