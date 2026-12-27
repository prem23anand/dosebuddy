# DoseBuddy

**Every dose, on time. Together.**
A medicine reminder for family members managing an elderly parent's medicines, built for the AI Orchestrator 48-hour hackathon (Medicine Reminder).

- AI reads a prescription photo or text and builds a daily schedule for every medicine type (tablets, syrup, cream, drops, inhaler, injection, patch, powder, "as needed").
- The family checks it before saving. Unclear items are marked "Please check".
- Today screen: one dose at a time, one big button: "I took it", or "Given ✓ by…" when someone gives the dose. Read aloud. Skip with a reason.
- Family view, 7-day history, Care card (doctor, next appointment, emergency contacts, allergies) and a Help button (call family, call 112, loud alarm).
- English, Tamil and Hindi built in, plus "Add your language" (AI translates the app).
- No sign-up. Everything stays on the phone.

DoseBuddy helps you remember. Always follow your doctor or pharmacist.

## Publish on Vercel

1. Put these files in a GitHub repository (keep the `api` and `assets` folders).
2. On vercel.com: **Add New… → Project**, import the repository, framework preset **Other**, no build command.
3. Under **Environment Variables**, add `GEMINI_API_KEY` with your key from aistudio.google.com. Optional: `GEMINI_MODEL`.
4. **Deploy**. Open the link in an incognito window and on a phone.

## Files

- `index.html`, `style.css`, `app.js`, `i18n.js` — the app (no build step)
- `api/read-prescription.js` — AI reads the prescription (Gemini, JSON schema)
- `api/translate.js` — AI translates the app into a new language
- `api/_gemini.js` — shared Gemini helper; the key stays on the server
