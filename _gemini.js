// Shared helper: calls the Gemini API with the key kept on the server (Vercel env var GEMINI_API_KEY).
// Tries several models in turn, so one busy or unavailable model does not stop the app.
const DEFAULT_MODELS = ['gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.6-flash', 'gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-flash-latest'];
const models = () => [...new Set([process.env.GEMINI_MODEL, ...DEFAULT_MODELS].filter(Boolean))];
const RETRY = new Set([400, 403, 404, 429, 500, 502, 503, 504]);

export async function gemini(parts, schema) {
  const key = (process.env.GEMINI_API_KEY || '').trim();
  if (!key) throw Object.assign(new Error('The AI key is not set on the server.'), { status: 503 });
  const tried = [];
  for (const model of models()) {
    let r;
    try {
      r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          contents: [{ role: 'user', parts }],
          generationConfig: { temperature: 0.1, responseMimeType: 'application/json', responseSchema: schema }
        })
      });
    } catch (e) { tried.push(`${model}: network`); continue; }
    if (r.ok) {
      const j = await r.json();
      const text = j?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
      try { return JSON.parse(text); } catch { tried.push(`${model}: bad JSON`); continue; }
    }
    let msg = ''; try { msg = (await r.json())?.error?.message || ''; } catch {}
    tried.push(`${model}: ${r.status} ${msg.slice(0, 120)}`);
    if (r.status === 401 || (r.status === 400 && /API key/i.test(msg))) break;     // bad key: no point trying other models
    if (!RETRY.has(r.status)) break;
  }
  console.error('Gemini failed:', tried.join(' | '));
  const keyProblem = tried.some(t => /API key|PERMISSION_DENIED|401/i.test(t));
  const busy = tried.every(t => / (429|503) /.test(t));
  throw Object.assign(new Error(keyProblem ? 'The AI key was not accepted. Please check the key in Vercel.' : busy ? 'The free AI service is busy. Please try again in a minute.' : 'The AI service had a problem. Please try again.'), { status: 503, tried });
}

export function send(res, status, body) {
  res.status(status).setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}
