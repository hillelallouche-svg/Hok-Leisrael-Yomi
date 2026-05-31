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
  } catch { /* cache write failure is non-fatal */ }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { ref, text_he, text_en, source_name } = req.body || {};
  if (!ref) return res.status(400).json({ error: 'Missing ref' });

  const cacheKey = `fr_${ref}`;

  // Check KV cache
  const cached = await kvGet(cacheKey);
  if (cached) return res.json({ translation: cached, cached: true });

  // Call Mistral
  const apiKey = process.env.MISTRAL_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'MISTRAL_API_KEY not set' });

  const sourceText = text_en || text_he || '';
  if (!sourceText.trim()) return res.status(400).json({ error: 'No text to translate' });

  const SYSTEM_TRANSLATE = `Tu es un traducteur expert de textes juifs sacrés, \nspécialisé dans la tradition séfarade francophone.\n\nRÈGLES ABSOLUES :\n1. Traduis fidèlement depuis l'hébreu ou l'araméen, jamais depuis l'anglais\n2. Conserve les noms propres en translittération française standard :\n   - Hachem (jamais "Dieu" seul, jamais "l'Éternel" sauf pour le tétragramme)\n   - Moïse, Aharon, Yitshak, Yaakov (pas les formes chrétiennes)\n   - Chabbath, Michna, Guémara, Zohar (orthographe séfarade)\n3. Pour le tétragramme יהוה : traduis par "l'Éternel"\n4. Pour אלהים : traduis par "D-ieu" (avec tiret, par respect)\n5. Garde la structure des versets numérotés : (א), (ב) ou (1), (2)\n6. Ne commente JAMAIS — traduis uniquement\n7. Préserve la poésie et le rythme des textes poétiques (Tehilim, etc.)\n8. Pour la Guémara et la Michna : garde la structure question/réponse/débat\n9. Pour le Zohar : la langue est l'araméen — traduis en français soutenu et mystique\n10. Longueur : la traduction doit être approximativement aussi longue que l'original\n\nSTYLE : français soutenu, accessible, sans archaïsmes excessifs ni langage familier.\nLa communauté cible est la communauté juive francophone contemporaine.\n\nRéponds UNIQUEMENT avec la traduction. Aucun commentaire, aucune introduction.`;

  try {
    const mistralRes = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: 'mistral-small-latest',
        max_tokens: 800,
        temperature: 0.2,
        messages: [
          {
            role: 'system',
            content: SYSTEM_TRANSLATE,
          },
          {
            role: 'user',
            content: `Traduis ce passage en français :\n\nRéférence : ${ref}${source_name ? ` (${source_name})` : ''}\n\n${sourceText}`,
          },
        ],
      }),
    });

    if (!mistralRes.ok) {
      const errText = await mistralRes.text();
      return res.status(502).json({ error: `Mistral error: ${errText}` });
    }

    const data = await mistralRes.json();
    const translation = data.choices?.[0]?.message?.content?.trim() || '';

    // Store in KV (no TTL — sacred texts don't change)
    await kvSet(cacheKey, translation);

    return res.json({ translation, cached: false });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
