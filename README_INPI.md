# חֹק לְיִשְׂרָאֵל (Hok Lé-Israël) — Dossier de dépôt INPI

```
DÉPOSANT       : Hillel Allouche
DATE CRÉATION  : 2026
LOGICIEL       : Hok Lé-Israël (חֹק לְיִשְׂרָאֵל)
NATURE         : Application web progressive (PWA)
USAGE          : Compagnon d'étude Torah quotidienne selon le programme du Hok Lé-Israël (Ari z"l)
URL PRODUCTION : https://hok-leisrael.vercel.app
```

---

## Description générale

**Hok Lé-Israël** est une application web progressive (PWA) permettant à l'utilisateur de suivre le programme d'étude Torah quotidienne institué par le saint Ari z"l. Chaque jour de la semaine, 8 sections différentes sont étudiées : Torah, Nevi'im (Prophètes), Ketouvim (Hagiographes), Michna, Guémara, Zohar, Halakha (Choulhan Aroukh) et Moussar.

L'application intègre :

- Un **algorithme propriétaire `HOK_SCHEDULE`** : table statique complète de 54 parashot × 7 jours × 8 sections = **3 024 références Sefaria pré-calculées**, conforme au programme traditionnel (26 versets Torah par semaine = valeur numérique de יהוה)
- La récupération automatique de la paracha du jour via l'**API Hebcal** (date hébraïque, identifiant de la paracha, jour de la semaine hébraïque)
- L'affichage des textes hébreu et anglais via l'**API Sefaria v3**
- La **traduction française séfarade fidèle** via Mistral AI (`mistral-small-latest`), avec cache permanent Upstash Redis
- Des **explications contextuelles structurées** (2 paragraphes) générées par Mistral AI, adaptées par type de section (Torah, Guémara, Zohar, Moussar…)
- Un **mode trilingue FR / EN / HE** avec support RTL complet
- Un **mode Chabbath** avec affichage spécial (fond doré, Zohar du Chabbath, Haftara)
- Le commentaire de **Rachi** sur la Torah (chargé depuis Sefaria au chapitre correspondant)
- La pratique des **שנים מקרא ואחד תרגום** (Chnayim Mikra vé-Ehad Targum) — affichée le vendredi uniquement
- Un **heatmap mensuel cliquable** de progression, un **compteur de série** (streak), des **notes personnelles** par section et par jour
- L'**installation en PWA** (Service Worker cache-first + manifest, icône ח dorée)
- Les **rappels quotidiens** via l'API Notification du navigateur
- Le **partage des textes** (Web Share API avec fallback presse-papier)

---

## Architecture technique

| Composant | Technologie |
|-----------|-------------|
| Frontend | React 18 + Vite, CSS-in-JS, `src/App.jsx` |
| Données Torah | API Sefaria v3 (gratuit, sans clé) |
| Calendrier hébraïque | API Hebcal (gratuit, sans clé) |
| IA — Traduction & Explication | Mistral AI `mistral-small-latest` (clé serveur) |
| Cache | Upstash Redis via Vercel KV Storage |
| Backend | Vercel Serverless Functions — `api/translate.js`, `api/explain.js` |
| Déploiement | Vercel |
| PWA | Service Worker (`public/sw.js`) + Manifest (`public/manifest.json`) |
| Stockage local | localStorage (streak, studied, notes, langue) |

---

## Liste des fichiers à joindre au dépôt INPI

> **Chemin Finder :** Macintosh HD › Utilisateurs › allouchehillel › hok-leisrael

| N° | Fichier | Chemin depuis `hok-leisrael/` | Description |
|----|---------|------------------------------|-------------|
| 1 | `App.jsx` | `src/App.jsx` | Interface React complète — rendu, navigation, modes, heatmap, Rachi, Chabbath, Chnayim Mikra |
| 2 | `schedule.js` | `src/schedule.js` | **Cœur du logiciel** — table `HOK_SCHEDULE` (3 024 références) + fonction `getSchedule()` |
| 3 | `utils.js` | `src/utils.js` | Intégrations API (Hebcal, Sefaria), helpers localStorage, formatage des références |
| 4 | `main.jsx` | `src/main.jsx` | Point d'entrée Vite/React |
| 5 | `translate.js` | `api/translate.js` | Fonction serverless — traduction FR via Mistral + cache Upstash |
| 6 | `explain.js` | `api/explain.js` | Fonction serverless — explication contextuelle via Mistral + cache Upstash |
| 7 | `prompts.js` | `api/prompts.js` | Prompts Mistral centralisés (10 règles de traduction séfarade, génération d'explications) |
| 8 | `sw.js` | `public/sw.js` | Service Worker — cache-first app shell, network-first APIs externes |
| 9 | `manifest.json` | `public/manifest.json` | Manifest PWA (icône, thème or `#C9A84C`, mode standalone) |
| 10 | `icon.svg` | `public/icon.svg` | Icône ח dorée sur fond sombre |
| 11 | `index.html` | `index.html` | Template HTML principal (Vite) |
| 12 | `package.json` | `package.json` | Dépendances et configuration du projet |
| 13 | `vite.config.js` | `vite.config.js` | Configuration Vite |
| 14 | `CLAUDE.md` | `CLAUDE.md` | Documentation interne de l'architecture |

> **Fichiers à exclure :** `node_modules/`, `dist/`, `.env.example`, `.vercel/`

---

## Originalité et création intellectuelle revendiquée

1. **La table `HOK_SCHEDULE`** (`src/schedule.js`) — transposition numérique originale du programme traditionnel du Hok Lé-Israël en 3 024 références Sefaria pré-calculées et vérifiées, couvrant les 54 parashot × 7 jours × 8 disciplines. Ce travail de mise en correspondance, de vérification et de normalisation des références (Torah, Nevi'im, Ketouvim, Michna, Guémara, Zohar, Halakha, Moussar) constitue une œuvre de l'esprit originale.
2. **L'algorithme de calcul des sections quotidiennes** — règle des 26 versets Torah (valeur numérique de יהוה), rotation des Psaumes (Ketouvim), traitement spécifique du Zohar en tant que "complex book" Sefaria, normalisation des références Michna (`Mishnah_X.N.M`) et Halakha (Choulhan Aroukh)
3. **La couche IA séfarade** — prompts spécialisés originaux : 10 règles de traduction séfarade francophone, et structure d'explication en 2 paragraphes adaptée par type de section
4. **L'interface trilingue FR/EN/HE** avec support RTL natif, mode Chabbath doré, heatmap de progression mensuelle, streak quotidien, notes par section, partage et rappels

---

*© 2026 Hillel Allouche — Hok Lé-Israël (חֹק לְיִשְׂרָאֵל). Tous droits réservés. Reproduction interdite sans autorisation écrite de l'auteur.*
