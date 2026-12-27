// Shared helper: calls the Gemini API with the key kept on the server (Vercel env var GEMINI_API_KEY).
const MODELS = (process.env.GEMINI_MODEL ? [process.env.GEMINI_MODEL] : [])
  .concat(['gemini-3.5-flash', 'gemini-3.6-flash', 'gemini-3.1-flash-lite']);

export async function gemini(parts, schema) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw Object.assign(new Error('The AI key is not set on the server.'), { status: 503 });
  let lastErr;
  for (const model of [...new Set(MODELS)]) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ role: 'user', parts }],
        generationConfig: { temperature: 0.1, responseMimeType: 'application/json', responseSchema: schema }
      })
    });
    if (r.status === 404 || r.status === 400 && model !== MODELS[MODELS.length - 1]) { lastErr = new Error(`Model ${model} unavailable (${r.status})`); continue; }
    if (!r.ok) {
      const t = await r.text();
      throw Object.assign(new Error(r.status === 429 ? 'The free AI limit was reached. Please wait a minute and try again.' : 'The AI service had a problem.'), { status: r.status, detail: t.slice(0, 300) });
    }
    const j = await r.json();
    const text = j?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
    return JSON.parse(text);
  }
  throw lastErr || new Error('No AI model available.');
}

export function send(res, status, body) {
  res.status(status).setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}
