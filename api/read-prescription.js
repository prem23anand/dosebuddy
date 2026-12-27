import { gemini, send } from './_gemini.js';

const TYPES = ['tablet', 'capsule', 'syrup', 'powder', 'cream', 'drops', 'inhaler', 'injection', 'patch', 'other'];
const SLOTS = ['morning', 'afternoon', 'evening', 'night'];

const schema = {
  type: 'OBJECT',
  properties: {
    patientName: { type: 'STRING' },
    doctorName: { type: 'STRING' },
    medicines: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          name: { type: 'STRING' },
          strength: { type: 'STRING' },
          type: { type: 'STRING', enum: TYPES },
          amount: { type: 'NUMBER' },
          unit: { type: 'STRING' },
          area: { type: 'STRING' },
          slots: { type: 'ARRAY', items: { type: 'STRING', enum: SLOTS } },
          times: { type: 'ARRAY', items: { type: 'STRING' } },
          food: { type: 'STRING', enum: ['before', 'after', 'with', 'any'] },
          days: { type: 'INTEGER' },
          asNeeded: { type: 'BOOLEAN' },
          maxPerDay: { type: 'INTEGER' },
          notes: { type: 'STRING' },
          confidence: { type: 'STRING', enum: ['high', 'low'] }
        },
        required: ['name', 'type', 'amount', 'unit', 'slots', 'food', 'asNeeded', 'confidence']
      }
    }
  },
  required: ['medicines']
};

const RULES = `You read a doctor's prescription (photo or text) for a family app that reminds an elderly parent to take medicines.
Return every medicine you can see. Rules:
- name: the medicine name only, without the strength or the form word (e.g. "Amlodipine", "Diclofenac gel"). strength: e.g. "5 mg", "1%". Copy them exactly as written. Never invent a medicine, a dose, a time or a duration.
- type: tablet, capsule, syrup, powder (sachet), cream (also ointment, gel, lotion), drops (eye, ear, nose), inhaler, injection (also insulin), patch, or other.
- amount + unit: e.g. 1 tablet, 0.5 tablet, 10 ml, 1 sachet, 2 drops, 2 puffs, 10 units, 1 patch. For cream use 1 and unit "thin layer".
- area: where to apply or put it (e.g. "both knees", "each eye", "left ear"); empty if not relevant.
- Indian prescription codes: 1-0-1 means morning and night; 1-1-1 morning, afternoon, night; 0-0-1 night; OD once a day (morning); BD twice (morning, night); TDS/TID three times (morning, afternoon, night); QID four times (morning, afternoon, evening, night); HS at bedtime (night); SOS or PRN means as needed. AC = before food, PC = after food.
- slots: morning, afternoon, evening, night. times: exact times only if written (HH:MM, 24-hour).
- days: course length in days if written (e.g. "x 5 days", "for 2 weeks" = 14, "1 month" = 30); 0 if ongoing or not written.
- asNeeded true for SOS/PRN/"when required"; then put the daily maximum in maxPerDay if written.
- confidence "low" if any part is hard to read, unclear or guessed, or if a strength or amount looks unusual for that medicine (for example an extra zero, such as 40000 mg instead of 400 mg). Handwritten numbers are easy to misread: check them twice. When unsure, leave the field empty rather than guessing.
- notes: short extra instruction in plain English (e.g. "Shake well", "Do not crush"), else empty.
If the input is not a prescription or has no medicines, return an empty medicines list.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Use POST.' });
  try {
    const { text, image, mime } = req.body || {};
    if (!text && !image) return send(res, 400, { error: 'Add a photo or some text.' });
    if (image && image.length > 6_000_000) return send(res, 413, { error: 'The photo is too large.' });
    if (text && text.length > 8000) return send(res, 413, { error: 'The text is too long.' });
    const parts = [{ text: RULES }];
    if (image) parts.push({ inline_data: { mime_type: mime || 'image/jpeg', data: image } });
    if (text) parts.push({ text: 'Prescription text:\n' + text });
    // A stalled model should hand over quickly: typed text is fast, photos need a little longer.
    const out = await gemini(parts, schema, { timeoutMs: parts.some(x => x.inline_data || x.inlineData) ? 22000 : 14000, budgetMs: 55000 });
    const meds = (out.medicines || []).map(m => ({
      ...m,
      name: m.strength && m.name ? m.name.replace(new RegExp('\\s*' + m.strength.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*', 'i'), ' ').replace(/\s+/g, ' ').trim() : m.name,
      type: TYPES.includes(m.type) ? m.type : 'other',
      slots: (m.slots || []).filter(s => SLOTS.includes(s)),
      times: (m.times || []).filter(t => /^\d{1,2}:\d{2}$/.test(t))
    }));
    return send(res, 200, { patientName: out.patientName || '', doctorName: out.doctorName || '', medicines: meds });
  } catch (e) {
    return send(res, e.status && e.status < 600 ? e.status : 500, { error: e.message || 'Something went wrong.', tried: e.tried });
  }
}
