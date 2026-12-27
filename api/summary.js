import { gemini, send, LITE_MODELS } from './_gemini.js';

// AI writes a short, factual "doctor visit summary" from the family's dose records. No medical advice.
export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Use POST.' });
  try {
    const { language, person, days, stats } = req.body || {};
    if (!stats || !Array.isArray(stats.medicines)) return send(res, 400, { error: 'No records to summarise.' });
    const data = JSON.stringify({ person: String(person || '').slice(0, 60), days: Number(days) || 7, ...stats }).slice(0, 12000);
    const schema = {
      type: 'OBJECT',
      properties: {
        headline: { type: 'STRING' },
        points: { type: 'ARRAY', items: { type: 'STRING' } },
        forDoctor: { type: 'ARRAY', items: { type: 'STRING' } }
      },
      required: ['headline', 'points', 'forDoctor']
    };
    const prompt = `You write a short "doctor visit summary" for a family who looks after an elderly parent's medicines.
Use only the facts in the JSON records below. Write in ${String(language || 'English').slice(0, 40)}, in simple, warm, everyday words, in that language's own script. Keep medicine names as written.
- headline: one sentence on how the period went overall, with the share of doses done (e.g. "28 of 32 doses were taken (88%)").
- points: 3 to 6 short bullet points: which medicines were always taken, which were missed or skipped and how often, any pattern (time of day, weekend, a particular weekday), reasons given for skipping, and who usually gave the doses if recorded.
- forDoctor: 1 to 3 short, factual things the family may want to mention to the doctor (e.g. "Metformin night dose was missed 3 times, mostly on weekends"; "Eye drops ran out on one day").
Rules: never give medical advice, never suggest changing, stopping or adding a medicine or dose, never diagnose, never guess facts that are not in the records. If there are no records yet, say so kindly.
Records:
${data}`;
    const out = await gemini([{ text: prompt }], schema, { models: LITE_MODELS, timeoutMs: 20000, budgetMs: 50000 });
    return send(res, 200, out);
  } catch (e) {
    return send(res, e.status && e.status < 600 ? e.status : 500, { error: e.message || 'Something went wrong.', tried: e.tried });
  }
}
