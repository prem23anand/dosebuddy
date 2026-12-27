// Check page: shows whether the AI key is set and which Gemini models it can use. Never shows the key.
import { send } from './_gemini.js';

export default async function handler(req, res) {
  const key = (process.env.GEMINI_API_KEY || '').trim();
  if (!key) return send(res, 200, { keySet: false });
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { headers: { 'x-goog-api-key': key } });
    const j = await r.json();
    if (!r.ok) return send(res, 200, { keySet: true, keyLooksLike: key.slice(0, 4) + '…', status: r.status, error: j?.error?.message?.slice(0, 200) });
    const usable = (j.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace('models/', '')).filter(n => /flash|pro/.test(n));
    return send(res, 200, { keySet: true, keyLooksLike: key.slice(0, 4) + '…', models: usable });
  } catch (e) { return send(res, 200, { keySet: true, error: String(e.message || e) }); }
}
