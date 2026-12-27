// Shared helper: calls the Gemini API with the key kept on the server (Vercel env var GEMINI_API_KEY).
// Tries several models in turn, so one busy or unavailable model does not stop the app.
const DEFAULT_MODELS = ['gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.6-flash', 'gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-flash-latest'];
export const LITE_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-2.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-2.5-flash', 'gemini-3.5-flash'];
const RETRY = new Set([400, 403, 404, 429, 500, 502, 503, 504]);

export async function gemini(parts, schema, opts = {}) {
  const order = [...new Set([process.env.GEMINI_MODEL, ...(opts.models || DEFAULT_MODELS)].filter(Boolean))];
  const timeoutMs = opts.timeoutMs || 20000, started = Date.now(), budget = opts.budgetMs || 50000;
  const key = (process.env.GEMINI_API_KEY || '').trim();
  if (!key) throw Object.assign(new Error('The AI key is not set on the server.'), { status: 503 });
  const tried = [];
  for (const model of order) {
    if (Date.now() - started > budget) { tried.push('time budget used'); break; }
    let r; const ac = new AbortController(); const timer = setTimeout(() => ac.abort(), timeoutMs);
    try {
      r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST', signal: ac.signal,
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          contents: [{ role: 'user', parts }],
          generationConfig: { temperature: 0.1, responseMimeType: 'application/json', responseSchema: schema }
        })
      });
    } catch (e) { clearTimeout(timer); tried.push(`${model}: ${e.name === 'AbortError' ? 'timeout' : 'network'}`); continue; }
    if (r.ok) {
      let j; try { j = await r.json(); } catch { clearTimeout(timer); tried.push(`${model}: timeout`); continue; }
      clearTimeout(timer);
      const text = j?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
      try { return JSON.parse(text); } catch { tried.push(`${model}: bad JSON`); continue; }
    }
    let msg = ''; try { msg = (await r.json())?.error?.message || ''; } catch {} clearTimeout(timer);
    tried.push(`${model}: ${r.status} ${msg.slice(0, 120)}`);
    if (r.status === 401 || (r.status === 400 && /API key/i.test(msg))) break;     // bad key: no point trying other models
    if (!RETRY.has(r.status)) break;
  }
  console.error('Gemini failed:', tried.join(' | '));
  const keyProblem = tried.some(t => /API key|PERMISSION_DENIED|401/i.test(t));
  const busy = tried.every(t => / (429|503) |timeout|budget/.test(t));
  throw Object.assign(new Error(keyProblem ? 'The AI key was not accepted. Please check the key in Vercel.' : busy ? 'The free AI service is busy. Please try again in a minute.' : 'The AI service had a problem. Please try again.'), { status: 503, tried });
}

export function send(res, status, body) {
  res.status(status).setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}
