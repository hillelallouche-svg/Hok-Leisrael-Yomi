# חֹק לְיִשְׂרָאֵל — Hok Lé-Israël

## Identité
- App d'étude Torah quotidienne selon le Hok Lé-Israël (Ari z"l)
- Auteur : Hillel Allouche
- URL production : https://hok-leisrael.vercel.app
- Vercel project : hillel-allouche-s-projects/hok-leisrael

## Stack
- React 18 + Vite (PAS create-react-app)
- Vercel serverless functions (`api/`)
- Hebcal API (paracha + date hébraïque, gratuit sans clé)
- Sefaria API v3 (textes hébreu + anglais, gratuit sans clé)
- Mistral AI `mistral-small-latest` (traduction FR + explications, clé serveur)
- Upstash Redis via Vercel Storage (cache KV permanent, free tier)

## Fichiers clés
- `src/schedule.js` — Algorithme Hok Lé-Israël : 54 parashot × 8 sections
  - `getSchedule(slug, dow)` : wrapper sur `HOK_SCHEDULE[slug]?.[dow]`
  - Sections : torah, neviim, ketuvim, mishna, gemara, zohar, halacha, mussar
- `src/utils.js` — APIs externes + localStorage + helpers UI
  - `getTodayParasha(dateObj)` : appelle Hebcal, retourne slug/dow/hebrewDate
  - `fetchSefariaText(ref)` : fetch Sefaria v3, stripHtml sur le hébreu
  - `toRashiRef(torahRef)` : `Genesis.1.1-6` → `Rashi on Genesis.1` (chapitre)
  - `formatHalachaRef(ref)` : `Shulchan_Arukh,_Orach_Chayyim.205.1` → `Orach Chayyim 205:1`
  - `getMonthStudyData(year, month)` : lit localStorage, retourne `{dateStr: count}` pour le heatmap
  - streak, studied, notes → localStorage
- `src/App.jsx` — Interface React trilingue FR/EN/HE
  - Navigation de dates : ‹ jour ›, ‹‹ semaine ››, « mois »
  - `renderMd()` : convertit markdown Mistral en HTML
  - Mode Chabbath doré (dow=6)
  - Bouton **Rachi ✦** dans Torah (charge `Rashi on Book.Chapter` depuis Sefaria)
  - Bouton **⬆ Partager** dans chaque section (Web Share API → clipboard fallback)
  - **Heatmap mensuel** : grille cliquable sous la barre de progression (▸ Mois en cours)
  - **שנים מקרא** : carte spéciale visible uniquement le vendredi (dow=5)
  - Refs Halakha formatées lisiblement via `formatHalachaRef`
  - 🔔 Rappel quotidien : bouton demande permission Notification + notif au 1er chargement du jour
- `api/translate.js` — Traduction FR via Mistral + cache Upstash
- `api/explain.js` — Explication contextuelle via Mistral + cache Upstash
- `public/manifest.json` — PWA manifest (installable, thème or `#C9A84C`)
- `public/sw.js` — Service Worker : cache-first app shell, network-first APIs externes (offline)
- `public/icon.svg` — Icône ח dorée sur fond sombre

## Variables d'environnement Vercel
- `MISTRAL_API_KEY` : clé Mistral (console.mistral.ai)
- `KV_REST_API_URL` : ajouté auto par Upstash
- `KV_REST_API_TOKEN` : ajouté auto par Upstash

## Commande de déploiement
```
cd ~/hok-leisrael && npx vercel --prod
```

## Règles de développement
- Modifications ciblées uniquement (str_replace) — ne jamais réécrire App.jsx en entier
- Un seul fichier src/App.jsx (CSS-in-JS, pas de fichier CSS séparé)
- Toujours `npm run build` avant de déployer pour vérifier les erreurs
- Les refs Sefaria : format `Book.Chapter.StartVerse-EndVerse` (ex: `Numbers.4.21-26`)
- Cross-chapter : `Book.StartCh.StartV-EndCh.EndV` (ex: `Genesis.1.27-2.3`)
- `CHAPTERS[book]` est indexé à partir de 1 (index 0 = 0 inutilisé)

## Algorithme Hok Lé-Israël
- Versets Torah/jour : Dim=6, Lun=4, Mar=5, Mer=6, Jeu=5, Ven=reste, Chab=spécial
- Total 26 versets (valeur numérique de יהוה) du dim au jeu
- Neviim : mêmes counts depuis le début de la Haftara
- Ketuvim : rotation Psaumes (absent le vendredi)
- Mishna/Gemara/Halacha/Mussar : tableaux plats cycliques (% longueur)
- Zohar : format Sefaria `Zohar, SectionName.chapter` (ex: `Zohar, Bereshit.1`)
  - Chaque jour de la semaine = chapitre N (dim=ch1 … chab=ch7)
  - Sections sans Zohar dédié → section la plus proche (Masei→Matot, Devarim→Vaetchanan…)

## Architecture API Mistral
- `api/prompts.js` — source unique des prompts Mistral :
  - `SYSTEM_TRANSLATE` : 10 règles de traduction séfarade francophone
  - `buildExplainPrompt(sectionType, parashaFr, lang)` : 2 paragraphes structurés
  - `MISTRAL_CONFIG` : translate (temp=0.2, max_tokens=800), explain (temp=0.6, max_tokens=400)
- `api/translate.js` importe `SYSTEM_TRANSLATE` depuis `./prompts.js`
- `api/explain.js` importe `buildExplainPrompt` depuis `./prompts.js`

## Schedule statique HOK_SCHEDULE
- `src/schedule.js` contient `HOK_SCHEDULE` : table statique complète
  - 54 parashot × 7 jours × 8 sections = 3 024 références Sefaria pré-calculées
  - Export nommé `getSchedule(slug, dow)` → wrapper sur `HOK_SCHEDULE[slug]?.[dow]`
  - App.jsx continue d'importer `getSchedule` sans changement

## Refs Sefaria — formats corrects
| Section  | Format                                  | Exemple                        |
|----------|-----------------------------------------|--------------------------------|
| Torah    | `Book.Chapter.StartV-EndV`              | `Numbers.4.21-26`              |
| Neviim   | idem                                    | `Isaiah.42.5-10`               |
| Mishna   | `Mishnah_Tractate.Chapter.Mishnah`      | `Mishnah_Berakhot.1.1`         |
| Gemara   | `Tractate.Daf`                          | `Berakhot.2a`                  |
| Zohar    | `Zohar, Section.Chapter`               | `Zohar, Bereshit.1`            |
| Halacha  | `Book,_Section.Siman.Seif`             | `Shulchan_Arukh,_Orach_Chayyim.1.1` |
| Mussar   | `Book.Chapter`                          | `Mesilat_Yesharim.1`           |

**Pièges :**
- Zohar est un "complex book" dans Sefaria v3 → il FAUT le nom de section (`Zohar, Bereshit.1`), pas `Zohar.1.15a`
- Mishna : utiliser `Mishnah_` (pas `Berakhot.1` seul → 404)
- Noms de traités : `Mishnah_Sheviit` (pas `Shviit`), `Mishnah_Chagigah` (pas `Hagigah`)
- Cross-chapter Torah : `Genesis.1.27-2.3` (StartCh.StartV-EndCh.EndV)

## Bugs corrigés
- HTML brut Sefaria → `stripHtml()` dans utils.js
- Markdown brut Mistral → `renderMd()` dans App.jsx
- Zohar `Zohar.1.15a` → Sefaria 400 (complex book) → corrigé en `Zohar, Bereshit.1`
- 324 refs Michna `Mishnah_X.N` → manquait le n° de michna → corrigé en `Mishnah_X.N.1`
- `Mishnah_Shviit` → 404 → corrigé en `Mishnah_Sheviit`
- `Mishnah_Hagigah` → 404 → corrigé en `Mishnah_Chagigah`
- Prompts Mistral trop courts → remplacés par prompts experts dans `api/prompts.js`
