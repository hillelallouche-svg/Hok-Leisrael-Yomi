import { buildExplainPrompt } from './prompts.js';

async function kvGet(key) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  try {
    const res = await fetch(`${url}/get/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    return data.result || null;
  } catch { return null; }
}

async function kvSet(key, value) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return;
  try {
    await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(['SET', key, value]),
    });
  } catch { /* non-fatal */ }
}

const SECTION_NAMES = {
  torah:   { fr: 'Torah écrite',  en: 'Written Torah',  he: 'תורה' },
  neviim:  { fr: "Nevi'im",       en: "Nevi'im",        he: 'נביאים' },
  ketuvim: { fr: 'Ketouvim',      en: 'Ketuvim',        he: 'כתובים' },
  mishna:  { fr: 'Michna',        en: 'Mishnah',        he: 'משנה' },
  gemara:  { fr: 'Guémara',       en: 'Gemara',         he: 'גמרא' },
  zohar:   { fr: 'Zohar',         en: 'Zohar',          he: 'זוהר' },
  halacha: { fr: 'Halakha',       en: 'Halacha',        he: 'הלכה' },
  mussar:  { fr: 'Moussar',       en: 'Mussar',         he: 'מוסר' },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { ref, text_he, text_en, section_type, paracha, lang = 'fr' } = req.body || {};
  if (!ref) return res.status(400).json({ error: 'Missing ref' });

  const cacheKey = `exp_${ref}_${lang}`;

  // Check KV cache
  const cached = await kvGet(cacheKey);
  if (cached) return res.json({ explanation: cached, cached: true });

  const apiKey = process.env.MISTRAL_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'MISTRAL_API_KEY not set' });

  const sourceText = text_en || text_he || '';

  const systemPrompt = buildExplainPrompt(section_type, paracha, lang);

  try {
    const mistralRes = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: 'mistral-small-latest',
        max_tokens: 400,
        temperature: 0.6,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Référence : ${ref}\n\n${sourceText}` },
        ],
      }),
    });

    if (!mistralRes.ok) {
      const errText = await mistralRes.text();
      return res.status(502).json({ error: `Mistral error: ${errText}` });
    }

    const data = await mistralRes.json();
    const explanation = data.choices?.[0]?.message?.content?.trim() || '';

    await kvSet(cacheKey, explanation);

    return res.json({ explanation, cached: false });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
