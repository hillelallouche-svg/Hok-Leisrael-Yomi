# חֹק לְיִשְׂרָאֵל — Hok Lé-Israël

Application web d'étude Torah quotidienne selon le Hok Lé-Israël (institué par le Ari z"l).

## Déploiement en 5 étapes

### 1. Clé Mistral AI (gratuit)
- Aller sur [console.mistral.ai](https://console.mistral.ai)
- Créer un compte, puis une clé API
- La copier pour l'étape 3

### 2. GitHub
- Créer un repository `hok-leisrael` sur github.com
- Uploader tous les fichiers (bouton "Add file" → "Upload files")
  ou utiliser : `git init && git add . && git commit -m "init" && git push`

### 3. Vercel
- Aller sur [vercel.com](https://vercel.com) → "Add New Project" → importer depuis GitHub
- Dans **Settings → Environment Variables**, ajouter :
  - `MISTRAL_API_KEY` = votre clé Mistral
- Cliquer **Deploy**

### 4. Vercel KV (cache partagé — gratuit 30 000 req/mois)
- Dans le dashboard Vercel → **Storage** → "Create Database" → **KV**
- **Lier au projet** → les variables `KV_REST_API_URL` et `KV_REST_API_TOKEN` sont ajoutées automatiquement
- Redéployer une fois : `vercel --prod`

### 5. C'est en ligne !
- Partager l'URL avec la communauté
- Premier utilisateur = génère les traductions → mises en cache pour tous
- Après 1 cycle annuel = tout est en cache → coût IA ≈ zéro

## Architecture

```
/api/translate.js   — Traduction FR via Mistral (cachée dans Vercel KV)
/api/explain.js     — Explication contextuelle via Mistral
/src/schedule.js    — Algorithme Hok Lé-Israël : 54 parashot × 8 sections
/src/utils.js       — Hebcal API, Sefaria API, localStorage
/src/App.jsx        — Interface React trilingue (FR/EN/HE)
```

## Stack
- React 18 + Vite
- Vercel (serverless functions + KV)
- Hebcal API (date hébraïque, paracha)
- Sefaria API v3 (textes hébreu + anglais)
- Mistral AI (traduction FR + explications)
