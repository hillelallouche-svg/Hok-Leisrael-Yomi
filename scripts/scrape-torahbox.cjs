#!/usr/bin/env node
/**
 * Scrape Torah Box Hok L'Israel — reconstruit schedule.js avec données réelles
 * URL pattern: https://www.torah-box.com/hok/{paracha_id}/{jour_id}
 * Paracha: 1=Bereshit..54=Vzot Habracha, Jour: 1=Dim..6=Ven
 *
 * Extrait: Ketuvim, Mishna, Gemara, Moussar (garde Torah+Neviim+Halacha+Zohar de l'original)
 *
 * Usage:
 *   node scripts/scrape-torahbox.cjs          # reprend depuis scraped-refs.json
 *   node scripts/scrape-torahbox.cjs --fresh  # repart de zéro (re-fetch tout)
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// ─── Conversion lettres hébraïques → chiffres arabes ──────────────────────────
const HEB_VALS = {
  'א':1,'ב':2,'ג':3,'ד':4,'ה':5,'ו':6,'ז':7,'ח':8,'ט':9,
  'י':10,'כ':20,'ל':30,'מ':40,'נ':50,'ס':60,'ע':70,'פ':80,'צ':90,
  'ק':100,'ר':200,'ש':300,'ת':400,
  // finales
  'ך':20,'ם':40,'ן':50,'ף':80,'ץ':90
};

function hebToNum(s) {
  if (!s) return 0;
  s = s.replace(/['"״׳]/g, '').trim();
  let n = 0;
  for (const c of s) n += (HEB_VALS[c] || 0);
  return n;
}

function hebStr(s) {
  return hebToNum((s || '').trim());
}

// Supprime les points-voyelles hébreux (niqqud, U+0591–U+05C7) et la ponctuation geresh/gershayim
function stripNiqqud(s) {
  return (s || '')
    .replace(/[֑-ׇ]/g, '')   // niqqud range
    .replace(/[׳״]/g, '');    // geresh U+05F3, gershayim U+05F4 (used in daf numbers like "ז'")
}

// ─── Noms de livres hébreux → Sefaria ─────────────────────────────────────────
const NEVIIM_MAP = {
  'ישעיה':'Isaiah', 'ישעיהו':'Isaiah',
  'ירמיה':'Jeremiah', 'ירמיהו':'Jeremiah',
  'יחזקאל':'Ezekiel',
  'הושע':'Hosea', 'יואל':'Joel', 'עמוס':'Amos',
  'עובדיה':'Obadiah', 'יונה':'Jonah', 'מיכה':'Micah',
  'נחום':'Nahum', 'חבקוק':'Habakkuk', 'צפניה':'Zephaniah',
  'חגי':'Haggai', 'זכריה':'Zechariah', 'מלאכי':'Malachi',
  'יהושע':'Joshua', 'שופטים':'Judges',
  'שמואל א':'I_Samuel', 'שמואל ב':'II_Samuel',
  'מלכים א':'I_Kings', 'מלכים ב':'II_Kings',
};

const KETUVIM_MAP = {
  'תהילים':'Psalms', 'משלי':'Proverbs', 'איוב':'Job',
  'שיר השירים':'Song_of_Songs', 'רות':'Ruth',
  'איכה':'Lamentations', 'קהלת':'Ecclesiastes',
  'אסתר':'Esther', 'דניאל':'Daniel',
  'עזרא':'Ezra', 'נחמיה':'Nehemiah',
  'דברי הימים א':'I_Chronicles', 'דברי הימים ב':'II_Chronicles',
};

const MISHNA_MAP = {
  // Seder Zeraim
  'ברכות':'Berakhot', 'פאה':'Peah', 'דמאי':'Demai',
  'כלאים':'Kilayim', 'שביעית':'Sheviit', 'תרומות':'Terumot',
  'מעשרות':'Maasrot', 'מעשר שני':'Maaser_Sheni', 'חלה':'Challah',
  'ערלה':'Orlah', 'ביכורים':'Bikkurim',
  // Seder Moed
  'שבת':'Shabbat', 'עירובין':'Eruvin', 'פסחים':'Pesachim',
  'שקלים':'Shekalim', 'יומא':'Yoma', 'סוכה':'Sukkah',
  'ביצה':'Beitzah', 'ראש השנה':'Rosh_Hashanah',
  'תענית':'Taanit', 'מגילה':'Megillah',
  'מועד קטן':'Moed_Katan', 'חגיגה':'Chagigah',
  // Seder Nashim
  'יבמות':'Yevamot', 'כתובות':'Ketubot', 'נדרים':'Nedarim',
  'נזיר':'Nazir', 'סוטה':'Sotah', 'גיטין':'Gittin',
  'קידושין':'Kiddushin',
  // Seder Nezikin
  'בבא קמא':'Bava_Kamma', 'בבא מציעא':'Bava_Metzia', 'בבא בתרא':'Bava_Batra',
  'סנהדרין':'Sanhedrin', 'מכות':'Makkot', 'שבועות':'Shevuot',
  'עדויות':'Eduyot', 'עבודה זרה':'Avodah_Zarah',
  'אבות':'Avot', 'הוריות':'Horayot',
  // Seder Kodashim
  'זבחים':'Zevachim', 'מנחות':'Menachot', 'חולין':'Chullin',
  'בכורות':'Bekhorot', 'ערכין':'Arakhin', 'תמורה':'Temurah',
  'כריתות':'Keritot', 'מעילה':'Meilah', 'תמיד':'Tamid',
  'מידות':'Middot', 'קינים':'Kinnim',
  // Seder Tohorot
  'כלים':'Kelim', 'אהלות':'Ohalot', 'נגעים':'Negaim',
  'פרה':'Parah', 'טהרות':'Tohorot', 'מקואות':'Mikvaot',
  'נידה':'Niddah', 'מכשירין':'Makhshirin', 'זבים':'Zavim',
  'טבול יום':'Tevul_Yom', 'ידים':'Yadayim', 'עוקצין':'Uktzin',
  // Alternate spellings used by Torah Box
  'עדיות':'Eduyot', 'עדויות':'Eduyot',
  'קדושין':'Kiddushin',
};

const GEMARA_MAP = {
  'ברכות':'Berakhot', 'שבת':'Shabbat', 'עירובין':'Eruvin',
  'פסחים':'Pesachim', 'שקלים':'Shekalim', 'יומא':'Yoma',
  'סוכה':'Sukkah', 'ביצה':'Beitzah', 'ראש השנה':'Rosh_Hashanah',
  'תענית':'Taanit', 'מגילה':'Megillah', 'מועד קטן':'Moed_Katan',
  'חגיגה':'Chagigah', 'יבמות':'Yevamot', 'כתובות':'Ketubot',
  'נדרים':'Nedarim', 'נזיר':'Nazir', 'סוטה':'Sotah',
  'גיטין':'Gittin', 'קידושין':'Kiddushin',
  // Full names
  'בבא קמא':'Bava_Kamma', 'בבא מציעא':'Bava_Metzia', 'בבא בתרא':'Bava_Batra',
  // Abbreviations / alternate spellings used by Torah Box
  'בק':'Bava_Kamma', 'במ':'Bava_Metzia', 'בב':'Bava_Batra',
  'מציעא':'Bava_Metzia',         // "מציעא דף א א" style
  'עבודה זרה':'Avodah_Zarah',
  'עז':'Avodah_Zarah',           // abbreviation
  'קידושין':'Kiddushin', 'קדושין':'Kiddushin', // alternate spelling
  'סנהדרין':'Sanhedrin', 'מכות':'Makkot', 'שבועות':'Shevuot',
  'הוריות':'Horayot',
  'זבחים':'Zevachim', 'מנחות':'Menachot', 'חולין':'Chullin',
  'בכורות':'Bekhorot', 'ערכין':'Arakhin', 'תמורה':'Temurah',
  'כריתות':'Keritot', 'מעילה':'Meilah', 'תמיד':'Tamid',
  'נידה':'Niddah', 'נדה':'Niddah', // alternate spelling (without yod)
};

// ─── Mapping paracha ID → slug ────────────────────────────────────────────────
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

// Torah Box jour IDs that actually exist:
// j=1-5 → Sun-Thu (dow 0-4), j=6 redirects (no content), j=7 → Shabbat (dow 6)
// Friday (dow=5) has no Torah Box page — kept from original schedule.js
const VALID_JOURS = [1, 2, 3, 4, 5, 7];
const JOUR_TO_DOW = { 1:0, 2:1, 3:2, 4:3, 5:4, 7:6 };

// ─── Fetch helper ─────────────────────────────────────────────────────────────
function fetchURL(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

// ─── HTML helper ─────────────────────────────────────────────────────────────
function stripHtml(s) {
  return s
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#[0-9]+;/g, '')
    .replace(/&[a-z]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// ─── Dictionary-based prefix lookup (handles multi-word tractates) ─────────────
function findLongestPrefix(text, MAP) {
  const keys = Object.keys(MAP).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    if (text.startsWith(key)) {
      return { name: key, en: MAP[key], rest: text.slice(key.length).replace(/^\s+/, '') };
    }
  }
  return null;
}

// ─── Section reference parser ─────────────────────────────────────────────────
function parseSectionRef(sectionName, rawText) {
  // Strip niqqud and normalize whitespace
  const text = stripNiqqud(rawText.replace(/\s+/g, ' ').trimStart());
  const first = text.slice(0, 200);

  switch (sectionName) {

    case 'neviim': {
      // "ישעיה - פרק מב (ה)" or "שמואל א - פרק א"
      const mBook = first.match(/^([א-ת ]+?)\s*-\s*פרק\s+([א-ת'']+)/);
      if (!mBook) return null;
      const bookHeb = mBook[1].trim();
      const chapter = hebStr(mBook[2]);
      const mVerse = first.match(/\(([א-ת]+)\)/);
      const verse = mVerse ? hebStr(mVerse[1]) : 1;
      const bookEn = NEVIIM_MAP[bookHeb] || bookHeb;
      return { type: 'neviim', book: bookEn, chapter, verse };
    }

    case 'ketuvim': {
      // "משלי - פרק א א (א)" or "תהילים - פרק נ (א)"
      const mBook = first.match(/^([א-ת ]+?)\s*-\s*פרק\s+([א-ת'']+)/);
      if (!mBook) return null;
      const bookHeb = mBook[1].trim();
      const chapter = hebStr(mBook[2]);
      const mVerse = first.match(/\(([א-ת]+)\)/);
      const verse = mVerse ? hebStr(mVerse[1]) : 1;
      const bookEn = KETUVIM_MAP[bookHeb] || bookHeb;
      return { type: 'ketuvim', book: bookEn, chapter, verse };
    }

    case 'mishna': {
      // "שביעית ג א. " or "בבא קמא א א." or "מסכת פרה ג א." (Shabbat adds מסכת prefix)
      let mfirst = first;
      if (mfirst.startsWith('מסכת ')) mfirst = mfirst.slice(5);
      const match = findLongestPrefix(mfirst, MISHNA_MAP);
      if (!match) {
        console.warn(`  Unknown Mishna tractate: "${mfirst.slice(0,50)}"`);
        return null;
      }
      const mRef = match.rest.match(/^([א-ת'']+)\s+([א-ת'']+)/);
      if (!mRef) {
        console.warn(`  Bad Mishna ref after "${match.name}": "${match.rest.slice(0,30)}"`);
        return null;
      }
      return { type: 'mishna', tractate: match.en, chapter: hebStr(mRef[1]), mishna: hebStr(mRef[2]) };
    }

    case 'gemara': {
      // "ברכות יב ב" or "בבא קמא כ א" or "מציעא דף א א" (some entries have word "דף")
      const match = findLongestPrefix(first, GEMARA_MAP);
      if (!match) {
        console.warn(`  Unknown Gemara tractate: "${first.slice(0,50)}"`);
        return null;
      }
      // After tractate: optional "דף " + daf (Hebrew letters) + side (א/ב)
      const mRef = match.rest.match(/^(?:דף\s+)?([א-ת'']+)\s+([אב])/);
      if (!mRef) {
        console.warn(`  Bad Gemara daf after "${match.name}": "${match.rest.slice(0,30)}"`);
        return null;
      }
      return { type: 'gemara', tractate: match.en, daf: hebStr(mRef[1]), side: mRef[2] === 'א' ? 'a' : 'b' };
    }

    case 'mussar': {
      if (first.includes('חסידים')) {
        const mSim = first.match(/סימן\s+([א-ת'']+)/);
        return { type: 'mussar', source: 'Sefer_Chasidim', num: mSim ? hebStr(mSim[1]) : 1 };
      }
      if (first.includes('מסילת ישרים')) {
        const mPer = first.match(/פרק\s+([א-ת'']+)/);
        return { type: 'mussar', source: 'Mesilat_Yesharim', num: mPer ? hebStr(mPer[1]) : 1 };
      }
      if (first.includes('אורחות צדיקים')) {
        const mShaar = first.match(/שער\s+([א-ת'']+)/);
        return { type: 'mussar', source: 'Orchot_Tzaddikim', num: mShaar ? hebStr(mShaar[1]) : 1 };
      }
      if (first.includes('שערי תשובה')) {
        const mNum = first.match(/([א-ת'']+)\s*[.:]/);
        return { type: 'mussar', source: "Sha'are_Teshuva", num: mNum ? hebStr(mNum[1]) : 1 };
      }
      if (first.includes('שבט מוסר')) {
        const mPer = first.match(/פרק\s+([א-ת'']+)/);
        return { type: 'mussar', source: 'Shevet_Mussar', num: mPer ? hebStr(mPer[1]) : 1 };
      }
      if (first.includes('ראשית חכמה')) {
        const mShaar = first.match(/שער\s+([א-ת'']+)/);
        return { type: 'mussar', source: 'Reshit_Chochmah', num: mShaar ? hebStr(mShaar[1]) : 1 };
      }
      if (first.includes('פלא יועץ')) {
        return { type: 'mussar', source: 'Peleh_Yoetz', num: 1 };
      }
      if (first.includes('שערי קדושה')) {
        // שערי קדושה (R. Chaim Vital) n'est pas disponible sur Sefaria — garde l'original
        return { type: 'mussar', source: null, unknown: true };
      }
      // Unknown source — conversion script will keep existing schedule.js entry
      console.warn(`  Unknown mussar: "${first.slice(0,70)}"`);
      return { type: 'mussar', source: null, unknown: true };
    }

    default:
      return null;
  }
}

// ─── Page parser ──────────────────────────────────────────────────────────────
function parsePage(html) {
  const sectionOrder = [
    'Torah écrite',
    'Néviim (Prophètes)',
    'Kétouvim (Hagiographes)',
    'Michna',
    'Guémara',
    'Zohar',
    'Halakha',
    'Moussar',
  ];
  const keyMap = {
    'Torah écrite': 'torah',
    'Néviim (Prophètes)': 'neviim',
    'Kétouvim (Hagiographes)': 'ketuvim',
    'Michna': 'mishna',
    'Guémara': 'gemara',
    'Zohar': 'zohar',
    'Halakha': 'halacha',
    'Moussar': 'mussar',
  };

  const result = {};

  for (let i = 0; i < sectionOrder.length; i++) {
    const name = sectionOrder[i];
    const key = keyMap[name];
    const escapedName = name.replace(/[()]/g, '\\$&').replace(/é/g, '[eé]');
    const pattern = new RegExp(
      `<h3[^>]*>${escapedName}<\\/h3>(.*?)(?=<h3|<div[^>]+id=["']footer|<footer|$)`,
      's'
    );
    const m = html.match(pattern);
    if (!m) { result[key] = null; continue; }

    const rawText = stripHtml(m[1]);
    const parsed = parseSectionRef(key, rawText);
    result[key] = { rawText: rawText.slice(0, 200), parsed };
  }

  return result;
}

// ─── Re-parse existing rawText without re-fetching ────────────────────────────
function reparseEntry(entry) {
  if (!entry || entry.empty) return entry;
  const result = {};
  for (const [sec, data] of Object.entries(entry)) {
    if (data && data.rawText !== undefined) {
      result[sec] = { rawText: data.rawText, parsed: parseSectionRef(sec, data.rawText) };
    } else {
      result[sec] = data;
    }
  }
  return result;
}

// ─── Sefaria ref builder ──────────────────────────────────────────────────────
function toSefaria(parsed, dow) {
  if (!parsed) return null;
  const verseCounts = [6, 4, 5, 6, 5, null]; // dow 0-5
  const count = verseCounts[dow];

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

// ─── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  const fresh = process.argv.includes('--fresh');
  const OUTPUT_FILE = path.join(__dirname, 'scraped-refs.json');

  let allRefs = {};
  if (!fresh && fs.existsSync(OUTPUT_FILE)) {
    allRefs = JSON.parse(fs.readFileSync(OUTPUT_FILE, 'utf8'));
    console.log(`Resuming from existing file (${Object.keys(allRefs).length} entries)`);
    // Re-parse all existing entries with the fixed parser
    let reparsed = 0;
    for (const key of Object.keys(allRefs)) {
      allRefs[key] = reparseEntry(allRefs[key]);
      reparsed++;
    }
    if (reparsed > 0) {
      console.log(`Re-parsed ${reparsed} existing entries with fixed parser`);
      fs.writeFileSync(OUTPUT_FILE, JSON.stringify(allRefs, null, 2));
    }
  }

  let fetched = 0, errors = 0;

  for (let paracha = 1; paracha <= 54; paracha++) {
    for (const jour of VALID_JOURS) {
      const key = `${paracha}-${jour}`;
      if (allRefs[key]) {
        process.stdout.write(`  Skip ${key} (cached)\n`);
        continue;
      }

      const dow = JOUR_TO_DOW[jour];
      const url = `https://www.torah-box.com/hok/${paracha}/${jour}`;
      try {
        console.log(`Fetching p=${paracha} j=${jour} (${PARACHA_SLUGS[paracha]} dow=${dow})...`);
        const html = await fetchURL(url);

        if (html.includes('Aucune étude')) {
          console.log(`  → No study`);
          allRefs[key] = { empty: true };
        } else {
          const parsed = parsePage(html);
          allRefs[key] = parsed;

          const g = parsed.gemara?.parsed;
          const m = parsed.mishna?.parsed;
          const k = parsed.ketuvim?.parsed;
          const mu = parsed.mussar?.parsed;
          console.log(`  Ketuvim: ${k ? `${k.book} ${k.chapter}:${k.verse}` : 'null'}`);
          console.log(`  Mishna:  ${m ? `${m.tractate} ${m.chapter}:${m.mishna}` : 'null'}`);
          console.log(`  Gemara:  ${g ? `${g.tractate} ${g.daf}${g.side}` : 'null'}`);
          console.log(`  Mussar:  ${mu ? (mu.source ? `${mu.source}.${mu.num}` : `unknown`) : 'null'}`);
        }

        fetched++;
        if (fetched % 10 === 0) {
          fs.writeFileSync(OUTPUT_FILE, JSON.stringify(allRefs, null, 2));
          console.log(`  [Saved ${fetched} fetched]`);
        }

        await sleep(600);
      } catch (err) {
        console.error(`  ERROR p=${paracha} j=${jour}: ${err.message}`);
        errors++;
        await sleep(2000);
      }
    }
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(allRefs, null, 2));
  console.log(`\nDone! ${fetched} pages fetched, ${errors} errors.`);
  console.log(`Results → ${OUTPUT_FILE}`);
}

main().catch(console.error);
