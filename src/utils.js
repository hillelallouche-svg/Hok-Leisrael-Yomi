export const PARASHOT_FR = {
  bereshit:`Béréchit`, noach:`Noa'h`, 'lech-lecha':`Lekh Lékha`,
  vayera:`Vayéra`, 'chayei-sara':`'Hayé Sarah`, toldot:`Toledot`,
  vayetzei:`Vayétsé`, vayishlach:`Vayichla'h`, vayeshev:`Vayéchev`,
  miketz:`Mikets`, vayigash:`Vayigach`, vayechi:`Vaye'hi`,
  shemot:`Chemot`, vaera:`Vaéra`, bo:`Bo`,
  beshalach:`Béchala'h`, yitro:`Yitro`, mishpatim:`Michpatim`,
  terumah:`Terouma`, tetzaveh:`Tetsavé`, 'ki-tisa':`Ki Tissa`,
  vayakhel:`Vayakhel`, pekudei:`Pékoudé`,
  vayikra:`Vayikra`, tzav:`Tsav`, shmini:`Chémini`,
  tazria:`Tazria`, metzora:`Metsora`, 'achrei-mot':`A'haré Mot`,
  kedoshim:`Kedochim`, emor:`Emor`, behar:`Béhar`,
  bechukotai:`Bé'houkotaï`, bamidbar:`Bamidbar`, nasso:`Nasso`,
  behaalotcha:`Béhaalotékha`, shlach:`Chéla'h Lékha`,
  korach:`Kora'h`, chukat:`Houkat`, balak:`Balak`,
  pinchas:`Pin'has`, matot:`Matot`, masei:`Massé`,
  devarim:`Devarim`, vaetchanan:`Vaet'hanane`, eikev:`Ekev`,
  reeh:`Réé`, shoftim:`Choftim`, 'ki-teitzei':`Ki Tetsé`,
  'ki-tavo':`Ki Tavo`, nitzavim:`Nitsavim`, vayeilech:`Vayélèkh`,
  haazinu:`Haazinou`, 'vzot-habracha':`Vézot Haberakha`,
};

// Map Hebcal API names to our slugs
const HEBCAL_MAP = {
  'Bereshit':'bereshit','Noach':'noach','Lech-Lecha':'lech-lecha','Lech Lecha':'lech-lecha',
  'Vayera':'vayera','Chayei Sara':'chayei-sara','Toldot':'toldot',
  'Vayetzei':'vayetzei','Vayishlach':'vayishlach','Vayeshev':'vayeshev',
  'Miketz':'miketz','Vayigash':'vayigash','Vayechi':'vayechi',
  'Shemot':'shemot','Vaera':'vaera','Bo':'bo',
  'Beshalach':'beshalach','Yitro':'yitro','Mishpatim':'mishpatim',
  'Terumah':'terumah','Tetzaveh':'tetzaveh','Ki Tisa':'ki-tisa','Ki-Tisa':'ki-tisa',
  'Vayakhel':'vayakhel','Pekudei':'pekudei','Vayakhel-Pekudei':'vayakhel',
  'Vayikra':'vayikra','Tzav':'tzav','Shmini':'shmini',
  'Tazria':'tazria','Metzora':'metzora','Tazria-Metzora':'tazria',
  'Achrei Mot':'achrei-mot','Achrei-Mot':'achrei-mot','Kedoshim':'kedoshim',
  'Achrei Mot-Kedoshim':'achrei-mot',
  'Emor':'emor','Behar':'behar','Bechukotai':'bechukotai','Behar-Bechukotai':'behar',
  'Bamidbar':'bamidbar','Nasso':'nasso','Beha\'alotcha':'behaalotcha','Beha`alotcha':'behaalotcha',
  'Shelach':'shlach','Sh\'lach':'shlach','Korach':'korach','Chukat':'chukat',
  'Chukat-Balak':'chukat','Balak':'balak','Pinchas':'pinchas',
  'Matot':'matot','Masei':'masei','Matot-Masei':'matot',
  'Devarim':'devarim','Vaetchanan':'vaetchanan','Eikev':'eikev',
  'Re\'eh':'reeh','Reeh':'reeh','Shoftim':'shoftim','Ki Teitzei':'ki-teitzei',
  'Ki-Teitzei':'ki-teitzei','Ki Tavo':'ki-tavo','Ki-Tavo':'ki-tavo',
  'Nitzavim':'nitzavim','Vayeilech':'vayeilech','Nitzavim-Vayeilech':'nitzavim',
  'Ha\'azinu':'haazinu','Haazinu':'haazinu','V\'Zot HaBerachah':'vzot-habracha',
  'Vezot Haberakhah':'vzot-habracha',
};

export function slugFromHebcal(name) {
  if (!name) return null;
  const direct = HEBCAL_MAP[name];
  if (direct) return direct;
  // Normalize and try lowercase
  const lower = name.toLowerCase().replace(/[\s'`]/g,'-').replace(/-+/g,'-');
  return lower;
}

export async function getTodayParasha(dateObj = new Date()) {
  const now = dateObj;
  const Y = now.getFullYear(), M = now.getMonth() + 1;
  const dow = now.getDay(); // 0=Sun
  const today = new Date();
  const isToday = now.toISOString().slice(0,10) === today.toISOString().slice(0,10);
  const hour = now.getHours();
  const isJeudSoir = isToday && dow === 4 && hour >= 20;

  try {
    const url = `https://www.hebcal.com/hebcal?cfg=json&v=1&maj=on&s=on&i=off&year=${Y}&month=${M}&leyning=on&lg=en`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Hebcal ${res.status}`);
    const data = await res.json();

    const items = data.items || [];
    const dateStr = now.toISOString().slice(0, 10);

    let parashaItem = null;
    let hebrewDate = ``;
    let yomTov = null;

    for (const item of items) {
      if (item.date === dateStr && item.hdate) hebrewDate = item.hdate;
      if (item.date === dateStr && item.category === `holiday`) yomTov = item.title;
    }

    // Shabbat of the week containing the selected date
    const weekSat = new Date(now);
    weekSat.setDate(now.getDate() + (6 - dow + 7) % 7);
    const satStr = weekSat.toISOString().slice(0, 10);

    for (const item of items) {
      if ((item.category === `parashat` || item.category === `parasha`) &&
          item.date === satStr) {
        parashaItem = item;
        break;
      }
    }

    // If not found in this month, fetch the month of the Shabbat
    if (!parashaItem && weekSat.getMonth() !== now.getMonth()) {
      const Y2 = weekSat.getFullYear(), M2 = weekSat.getMonth() + 1;
      const url2 = `https://www.hebcal.com/hebcal?cfg=json&v=1&maj=on&s=on&i=off&year=${Y2}&month=${M2}&leyning=on&lg=en`;
      try {
        const res2 = await fetch(url2);
        const data2 = await res2.json();
        for (const item of (data2.items || [])) {
          if ((item.category === `parashat` || item.category === `parasha`) &&
              item.date === satStr) {
            parashaItem = item;
            break;
          }
        }
      } catch (_) {}
    }

    if (!parashaItem) {
      for (const item of items) {
        if (item.category === `parashat` || item.category === `parasha`) {
          if (!parashaItem || item.date <= satStr) parashaItem = item;
        }
      }
    }

    if (!parashaItem) throw new Error(`No parasha found`);

    const rawName = parashaItem.title?.replace(`Parashat `, ``).replace(`Shabbat `, ``);
    const slug = slugFromHebcal(rawName);
    const nameFr = PARASHOT_FR[slug] || rawName;

    return {
      slug,
      nameEn: rawName,
      nameFr,
      nameHe: parashaItem.hebrew || ``,
      dow,
      hebrewDate: hebrewDate || parashaItem.hdate || ``,
      isJeudSoir,
      isShabbat: dow === 6,
      yomTov,
      dateStr,
      isToday,
    };
  } catch (err) {
    console.error(`Hebcal error:`, err);
    return getFallbackParasha(now);
  }
}

// Local fallback: compute approximate paracha from date
function getFallbackParasha(now) {
  const dow = now.getDay();
  const slugs = [
    `bereshit`,`noach`,`lech-lecha`,`vayera`,`chayei-sara`,`toldot`,
    `vayetzei`,`vayishlach`,`vayeshev`,`miketz`,`vayigash`,`vayechi`,
    `shemot`,`vaera`,`bo`,`beshalach`,`yitro`,`mishpatim`,`terumah`,
    `tetzaveh`,`ki-tisa`,`vayakhel`,`pekudei`,`vayikra`,`tzav`,`shmini`,
    `tazria`,`metzora`,`achrei-mot`,`kedoshim`,`emor`,`behar`,`bechukotai`,
    `bamidbar`,`nasso`,`behaalotcha`,`shlach`,`korach`,`chukat`,`balak`,
    `pinchas`,`matot`,`masei`,`devarim`,`vaetchanan`,`eikev`,`reeh`,
    `shoftim`,`ki-teitzei`,`ki-tavo`,`nitzavim`,`vayeilech`,`haazinu`,`vzot-habracha`,
  ];
  // Use week number of year to pick paracha
  const start = new Date(now.getFullYear(), 0, 1);
  const week = Math.floor((now - start) / (7 * 24 * 3600 * 1000));
  const slug = slugs[week % slugs.length];
  return {
    slug, nameEn: slug, nameFr: PARASHOT_FR[slug] || slug, nameHe: ``,
    dow, hebrewDate: ``, isJeudSoir: false, isShabbat: dow === 6,
    yomTov: null, dateStr: now.toISOString().slice(0, 10),
  };
}

export async function fetchSefariaText(ref) {
  if (!ref) return null;
  try {
    const encoded = encodeURIComponent(ref);
    const url = `https://www.sefaria.org/api/v3/texts/${encoded}?return_format=default&context=0`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Sefaria ${res.status}`);
    const data = await res.json();
    return {
      he: extractText(data.versions?.find(v => v.language === `he`)?.text || data.he),
      en: extractText(data.versions?.find(v => v.language === `en`)?.text || data.text),
      ref: data.ref || ref,
      sectionRef: data.sectionRef || ref,
    };
  } catch (err) {
    console.error(`Sefaria error for ${ref}:`, err);
    return { he: null, en: null, ref, error: err.message };
  }
}

function stripHtml(str) {
  if (!str) return ``;
  return String(str)
    .replace(/<[^>]*>/g, ``)
    .replace(/&nbsp;/g, ` `)
    .replace(/&amp;/g, `&`)
    .replace(/&lt;/g, `<`)
    .replace(/&gt;/g, `>`)
    .replace(/&quot;/g, `"`)
    .replace(/&#x[0-9a-fA-F]+;/g, ``)
    .replace(/\{[a-z]\}/g, ``)
    .replace(/ +/g, ` `)
    .trim();
}

function extractText(raw) {
  if (!raw) return ``;
  if (typeof raw === `string`) return stripHtml(raw);
  if (Array.isArray(raw)) {
    return raw.flat(Infinity).filter(Boolean).map(s => stripHtml(String(s))).join(` `);
  }
  return stripHtml(String(raw));
}

export function getStreakData() {
  try {
    const raw = localStorage.getItem(`hok_streak`);
    if (!raw) return { count: 0, lastDate: null };
    return JSON.parse(raw);
  } catch { return { count: 0, lastDate: null }; }
}

export function updateStreak(dateStr) {
  const streak = getStreakData();
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (streak.lastDate === dateStr) return streak;
  const newCount = streak.lastDate === yesterday ? streak.count + 1 : 1;
  const updated = { count: newCount, lastDate: dateStr };
  localStorage.setItem(`hok_streak`, JSON.stringify(updated));
  return updated;
}

export function getStudied(dateStr) {
  const result = {};
  const sections = [`torah`,`neviim`,`ketuvim`,`mishna`,`gemara`,`zohar`,`halacha`,`mussar`];
  for (const s of sections) {
    result[s] = localStorage.getItem(`hok_studied_${dateStr}_${s}`) === `1`;
  }
  return result;
}

export function setStudied(dateStr, section) {
  localStorage.setItem(`hok_studied_${dateStr}_${section}`, `1`);
}

export function getNote(parashaSlug, dow, section) {
  return localStorage.getItem(`hok_notes_${parashaSlug}_${dow}_${section}`) || ``;
}

export function setNote(parashaSlug, dow, section, text) {
  localStorage.setItem(`hok_notes_${parashaSlug}_${dow}_${section}`, text);
}

export function getLang() {
  return localStorage.getItem(`hok_lang`) || `fr`;
}

export function setLang(lang) {
  localStorage.setItem(`hok_lang`, lang);
}

export function formatHebrewDate(hdate) {
  if (!hdate) return ``;
  return hdate;
}

const DAY_NAMES_FR = [`Dimanche`,`Lundi`,`Mardi`,`Mercredi`,`Jeudi`,`Vendredi`,`Chabbath`];
const DAY_NAMES_EN = [`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Shabbat`];
const DAY_NAMES_HE = [`יוֹם רִאשׁוֹן`,`יוֹם שֵׁנִי`,`יוֹם שְׁלִישִׁי`,`יוֹם רְבִיעִי`,`יוֹם חֲמִישִׁי`,`יוֹם שִׁישִּׁי`,`שַׁבָּת`];

export function getDayName(dow, lang) {
  if (lang === `he`) return DAY_NAMES_HE[dow] || ``;
  if (lang === `en`) return DAY_NAMES_EN[dow] || ``;
  return DAY_NAMES_FR[dow] || ``;
}

export function getVersesCount(dow) {
  return [6, 4, 5, 6, 5, null, null][dow];
}

export function toRashiRef(torahRef) {
  if (!torahRef) return null;
  const m = torahRef.match(/^([A-Z][a-z_]+)\.(\d+)\./);
  if (!m) return null;
  return `Rashi on ${m[1]}.${m[2]}`;
}

export function formatHalachaRef(ref) {
  if (!ref) return ref;
  const m1 = ref.match(/^[^,]+,_(.+)\.(\d+)\.(\d+)$/);
  if (m1) return `${m1[1].replace(/_/g, ` `)} ${m1[2]}:${m1[3]}`;
  const m2 = ref.match(/^([^,]+)\.(\d+)\.(\d+)$/);
  if (m2) return `${m2[1].replace(/_/g, ` `)} ${m2[2]}:${m2[3]}`;
  const m3 = ref.match(/^([^,]+)\.(\d+)$/);
  if (m3) return `${m3[1].replace(/_/g, ` `)} ${m3[2]}`;
  return ref;
}

export function getMonthStudyData(year, month) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const result = {};
  const sections = [`torah`,`neviim`,`ketuvim`,`mishna`,`gemara`,`zohar`,`halacha`,`mussar`];
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, `0`)}-${String(d).padStart(2, `0`)}`;
    let count = 0;
    for (const s of sections) {
      if (localStorage.getItem(`hok_studied_${dateStr}_${s}`) === `1`) count++;
    }
    result[dateStr] = count;
  }
  return result;
}
