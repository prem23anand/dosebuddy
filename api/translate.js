import { gemini, send, LITE_MODELS } from './_gemini.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Use POST.' });
  try {
    const { language, strings } = req.body || {};
    if (!language || !strings || typeof strings !== 'object') return send(res, 400, { error: 'Missing language or text.' });
    const keys = Object.keys(strings).slice(0, 400);
    const src = Object.fromEntries(keys.map(k => [k, String(strings[k]).slice(0, 300)]));
    const schema = { type: 'OBJECT', properties: { languageName: { type: 'STRING' }, speechCode: { type: 'STRING' }, strings: { type: 'OBJECT', properties: Object.fromEntries(keys.map(k => [k, { type: 'STRING' }])), required: keys } }, required: ['strings', 'languageName'] };
    const prompt = `Translate the values of this JSON into ${String(language).slice(0, 40)} for a medicine reminder app used by elderly people in India and their families.
Use simple, warm, everyday words, in the language's own script. Keep {placeholders} exactly as they are. Keep medicine names, numbers and units like ml unchanged.
Return languageName (the language's name in its own script) and speechCode (a BCP-47 code for text-to-speech, e.g. te-IN), and strings with the same keys.
JSON:\n${JSON.stringify(src)}`;
    const out = await gemini([{ text: prompt }], schema, { models: LITE_MODELS, timeoutMs: 15000, budgetMs: 50000 });
    return send(res, 200, out);
  } catch (e) {
    return send(res, e.status && e.status < 600 ? e.status : 500, { error: e.message || 'Something went wrong.', tried: e.tried });
  }
}
