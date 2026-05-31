#!/usr/bin/env node
/**
 * build-schedule.cjs
 * Fusionne les données scrapées de Torah Box dans src/schedule.js
 *
 * Remplace : ketuvim, mishna, gemara, mussar
 * Conserve  : torah, neviim, zohar, halacha (+ entries spéciales Chabbath)
 * Mussar inconnu (non dispo sur Sefaria) → conserve la valeur d'origine
 *
 * Usage:
 *   node scripts/build-schedule.cjs
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SCRAPED_PATH = path.join(__dirname, 'scraped-refs.json');
const SCHEDULE_PATH = path.join(ROOT, 'src', 'schedule.js');
const OUT_PATH = path.join(ROOT, 'src', 'schedule.js'); // overwrite in place

// ─── Helpers (copiés depuis le scraper) ──────────────────────────────────────
const HEB_VALS = {
  'א':1,'ב':2,'ג':3,'ד':4,'ה':5,'ו':6,'ז':7,'ח':8,'ט':9,
  'י':10,'כ':20,'ל':30,'מ':40,'נ':50,'ס':60,'ע':70,'פ':80,'צ':90,
  'ק':100,'ר':200,'ש':300,'ת':400,
  'ך':20,'ם':40,'ן':50,'ף':80,'ץ':90
};
function hebStr(s){ let n=0; for(const c of (s||'').replace(/['"״׳]/g,'').trim()) n+=(HEB_VALS[c]||0); return n; }

const PARACHA_SLUGS = [
  null,
  'bereshit','noach','lech-lecha','vayera','chayei-sara',
  'toldot','vayetzei','vayishlach','vayeshev','miketz',
  'vayigash','vayechi',
  'shemot','vaera','bo','beshalach','yitro','mishpatim',
  'terumah','tetzaveh','ki-tisa','vayakhel','pekudei',
  'vayikra','tzav','shmini','tazria','metzora',
  'achrei-mot','kedoshim','emor','behar','bechukotai',
  'bamidbar','nasso','behaalotcha','shlach','korach',
  'chukat','balak','pinchas','matot','masei',
  'devarim','vaetchanan','eikev','reeh','shoftim',
  'ki-teitzei','ki-tavo','nitzavim','vayeilech','haazinu','vzot-habracha',
];

// dow 0-5 → Torah Box jour ID (5=vendredi pas de page)
const DOW_TO_JOUR = { 0:1, 1:2, 2:3, 3:4, 4:5, 6:7 };
const VERSE_COUNTS = [6, 4, 5, 6, 5, null, null]; // dow 0-6

// ─── Sefaria ref builder ──────────────────────────────────────────────────────
function toSefaria(parsed, dow) {
  if (!parsed) return null;
  const count = VERSE_COUNTS[dow];

  switch (parsed.type) {
    case 'ketuvim': {
      if (count === null) return null;
      const endVerse = parsed.verse + count - 1;
      return `${parsed.book}.${parsed.chapter}.${parsed.verse}-${endVerse}`;
    }
    case 'mishna':
      return `Mishnah_${parsed.tractate}.${parsed.chapter}.${parsed.mishna}`;
    case 'gemara':
      return `${parsed.tractate}.${parsed.daf}${parsed.side}`;
    case 'mussar':
      return parsed.source ? `${parsed.source}.${parsed.num}` : null;
    default:
      return null;
  }
}

// ─── Load original schedule.js ────────────────────────────────────────────────
function loadSchedule() {
  let code = fs.readFileSync(SCHEDULE_PATH, 'utf8');
  // Strip all ESM export keywords so we can eval the object
  code = code.replace(/^export const HOK_SCHEDULE\s*=\s*/m, 'const HOK_SCHEDULE = ');
  code = code.replace(/^export default[^\n]*\n/gm, '');
  code = code.replace(/^export function[\s\S]*$/m, '');
  code = code.replace(/^export \{[^}]*\}[^\n]*\n/gm, '');
  // Eval in an isolated function scope
  const fn = new Function(code + '; return HOK_SCHEDULE;');
  return fn();
}

// ─── Load scraped data ────────────────────────────────────────────────────────
const scraped = JSON.parse(fs.readFileSync(SCRAPED_PATH, 'utf8'));

// ─── Build new HOK_SCHEDULE ───────────────────────────────────────────────────
const original = loadSchedule();
const updated = {};

for (let p = 1; p <= 54; p++) {
  const slug = PARACHA_SLUGS[p];
  if (!slug) continue;
  const orig = original[slug];
  if (!orig) { console.warn(`Missing original for slug: ${slug}`); continue; }

  updated[slug] = {};

  for (let dow = 0; dow <= 6; dow++) {
    const origDay = orig[dow];
    if (!origDay) { updated[slug][dow] = undefined; continue; }

    // Shabbat (dow=6): special entry — add mishna/gemara if scraped, keep rest
    if (dow === 6) {
      const jour = DOW_TO_JOUR[6]; // 7
      const scrapedEntry = scraped[`${p}-${jour}`];
      const newDay = { ...origDay };

      if (scrapedEntry && !scrapedEntry.empty) {
        const mishnaRef = toSefaria(scrapedEntry.mishna?.parsed, dow);
        const gemaraRef = toSefaria(scrapedEntry.gemara?.parsed, dow);
        if (mishnaRef) newDay.mishna = mishnaRef;
        if (gemaraRef) newDay.gemara = gemaraRef;
        // Mussar on Shabbat (if known source)
        if (scrapedEntry.mussar?.parsed?.source) {
          const mussarRef = toSefaria(scrapedEntry.mussar.parsed, dow);
          if (mussarRef) newDay.mussar = mussarRef;
        }
      }

      updated[slug][dow] = newDay;
      continue;
    }

    // Friday (dow=5): no Torah Box page — keep original entirely
    if (dow === 5) {
      updated[slug][dow] = { ...origDay };
      continue;
    }

    // Sunday–Thursday (dow 0-4)
    const jour = DOW_TO_JOUR[dow];
    const scrapedEntry = scraped[`${p}-${jour}`];

    if (!scrapedEntry || scrapedEntry.empty) {
      console.warn(`No scraped data for p=${p} dow=${dow} (${slug})`);
      updated[slug][dow] = { ...origDay };
      continue;
    }

    const newDay = { ...origDay };

    // Ketuvim
    const ketuvimRef = toSefaria(scrapedEntry.ketuvim?.parsed, dow);
    if (ketuvimRef) newDay.ketuvim = ketuvimRef;

    // Mishna
    const mishnaRef = toSefaria(scrapedEntry.mishna?.parsed, dow);
    if (mishnaRef) newDay.mishna = mishnaRef;

    // Gemara
    const gemaraRef = toSefaria(scrapedEntry.gemara?.parsed, dow);
    if (gemaraRef) newDay.gemara = gemaraRef;

    // Mussar — only replace if a known Sefaria source was found
    if (scrapedEntry.mussar?.parsed?.source) {
      const mussarRef = toSefaria(scrapedEntry.mussar.parsed, dow);
      if (mussarRef) newDay.mussar = mussarRef;
      // else: keep original
    }
    // If mussar.parsed is null or unknown source → keep original

    updated[slug][dow] = newDay;
  }
}

// ─── Output stats ─────────────────────────────────────────────────────────────
let changed = 0, kept = 0;
for (const slug of Object.keys(updated)) {
  for (const dow of Object.keys(updated[slug])) {
    const o = original[slug]?.[dow];
    const n = updated[slug][dow];
    if (!o || !n) continue;
    if (JSON.stringify(o) !== JSON.stringify(n)) changed++;
    else kept++;
  }
}
console.log(`Entries changed: ${changed} | unchanged: ${kept}`);

// ─── Serialize back to schedule.js ───────────────────────────────────────────
function serializeDay(dow, day) {
  if (!day) return null;
  const parts = [];
  // Weekday: torah, neviim, ketuvim, mishna, gemara, zohar, halacha, mussar
  // Shabbat: special, label, zohar, haftara, [mishna], [gemara], [mussar]
  for (const [k, v] of Object.entries(day)) {
    if (v === null) parts.push(`${k}:null`);
    else if (v === true) parts.push(`${k}:true`);
    else if (typeof v === 'string') parts.push(`${k}:${JSON.stringify(v)}`);
    else parts.push(`${k}:${JSON.stringify(v)}`);
  }
  return `    ${dow}: { ${parts.join(', ')} }`;
}

// ─── Serialize back to schedule.js ───────────────────────────────────────────
let out = `/**
 * HOK_SCHEDULE — Références Sefaria complètes pour les 54 parashot
 * Source : Torah Box (https://www.torah-box.com/hok/)
 * Sections mises à jour : ketuvim, mishna, gemara, mussar
 * Sections conservées   : torah, neviim, zohar, halacha
 */

export const HOK_SCHEDULE = {

`;

for (let p = 1; p <= 54; p++) {
  const slug = PARACHA_SLUGS[p];
  if (!slug) continue;

  out += `  // ─── ${slug} ───\n`;
  out += `  "${slug}": {\n`;

  for (let dow = 0; dow <= 6; dow++) {
    const day = updated[slug]?.[dow];
    if (day === undefined) continue;
    const line = serializeDay(dow, day);
    if (line) out += line + ',\n';
  }

  out += `  },\n\n`;
}

out += `};\n\nexport function getSchedule(slug, dow) { return HOK_SCHEDULE[slug]?.[dow]; }\n`;

fs.writeFileSync(OUT_PATH, out, 'utf8');
console.log(`Written to ${OUT_PATH}`);
