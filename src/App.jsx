import React, { useState, useEffect, useCallback, useRef } from 'react';
import { getSchedule } from './schedule.js';
import {
  getTodayParasha, fetchSefariaText, getStudied, setStudied,
  getNote, setNote, getLang, setLang, getStreakData, updateStreak,
  getDayName, getVersesCount, PARASHOT_FR,
  toRashiRef, formatHalachaRef, getMonthStudyData,
} from './utils.js';

// Simple markdown → HTML (no library)
function renderMd(text) {
  if (!text) return ``;
  return text
    .replace(/### (.*)/g, `<strong style="font-size:15px;color:#C9A84C">$1</strong>`)
    .replace(/## (.*)/g, `<strong style="font-size:15px;color:#C9A84C">$1</strong>`)
    .replace(/\*\*(.*?)\*\*/g, `<strong>$1</strong>`)
    .replace(/\*(.*?)\*/g, `<em>$1</em>`)
    .replace(/\n\n/g, `<br/><br/>`)
    .replace(/\n/g, `<br/>`);
}

// ─── Design tokens ───────────────────────────────────────────────────────────
const DARK_COLORS = {
  bg:      `linear-gradient(160deg, #0C0A1A 0%, #181030 50%, #0A1520 100%)`,
  panel:   `rgba(255,255,255,0.04)`,
  border:  `rgba(201,168,76,0.25)`,
  gold:    `#C9A84C`,
  goldDim: `#8a7035`,
  cream:   `#E8DFC8`,
  muted:   `#9a9080`,
  dark:    `#0C0A1A`,
  error:   `#c06060`,
  shabbat: `linear-gradient(160deg, #1a1400 0%, #2d2200 50%, #1a1000 100%)`,
};
const LIGHT_COLORS = {
  bg:      `linear-gradient(160deg, #ECE0C4 0%, #E4D4AC 50%, #E8D8B8 100%)`,
  panel:   `rgba(100,65,15,0.08)`,
  border:  `rgba(120,80,20,0.30)`,
  gold:    `#7A5010`,
  goldDim: `#9A6828`,
  cream:   `#221205`,
  muted:   `#6E5A3A`,
  dark:    `#ECE0C4`,
  error:   `#9A2828`,
  shabbat: `linear-gradient(160deg, #F2E4C0 0%, #E8D4A8 50%, #F2E4C0 100%)`,
};

const sectionColors = {
  torah:`#C9A84C`, neviim:`#6B9E78`, ketuvim:`#8B6BB1`,
  mishna:`#C25E5E`, gemara:`#4A90C4`, zohar:`#D4845A`,
  halacha:`#5B8A6E`, mussar:`#B87A3A`,
};

// ─── i18n ─────────────────────────────────────────────────────────────────────
const UI = {
  fr: {
    tagline:     `חֹק לְיִשְׂרָאֵל — Étude quotidienne`,
    paracha:     `Paracha`,
    day:         `Jour`,
    verses:      `versets`,
    progress:    `Progression du jour`,
    sections:    `sections`,
    showEn:      `Voir EN`,
    showFr:      `Traduction FR ✨`,
    explain:     `Explication`,
    notes:       `📝 Notes`,
    saveNote:    `Sauvegarder`,
    markStudied: `✓ Étudié`,
    studied:     `✅ Étudié`,
    loading:     `Chargement…`,
    loadingTrans:`Traduction en cours…`,
    loadingExp:  `Explication en cours…`,
    shabbatTitle:`חַג שַׁבָּת — Chabbath Chalom ! 🕯️`,
    shabbatMsg:  `Aujourd'hui c'est Chabbath. Que cette journée sainte vous apporte paix et élévation.`,
    streak:      `jours consécutifs`,
    reminder:    `L'étude du Hok Lé-Israël est une source de Parnassa.`,
    reminderSrc: `— Guémara Béitsa 16a`,
    errorLoad:   `Impossible de charger ce texte. Vérifiez votre connexion.`,
    retry:       `Réessayer`,
    noSection:   `Cette section n'est pas disponible aujourd'hui.`,
    jeudSoir:    `Jeudi soir — 26 versets Torah`,
    linkSefaria: `Ouvrir sur Sefaria ↗`,
    transFailed: `Traduction indisponible (service temporairement hors-ligne).`,
    expFailed:   `Explication indisponible.`,
    hideText:    `Masquer`,
    showText:    `Afficher le texte`,
    shabbatZohar:`Zohar du Chabbath`,
    shabbatHaf:  `Haftara`,
    rashiBtn:    `Rachi ✦`,
    rashiHide:   `Fermer Rachi`,
    shnayimTitle:`שנים מקרא ואחד תרגום`,
    shnayimMsg:  `Vendredi : relisez la paracha 2× en hébreu + 1× en araméen (Onkelos) avant Chabbath`,
    shnayimLink: `Paracha complète sur Sefaria ↗`,
    shareBtn:    `⬆ Partager`,
    shareCopied: `✓ Copié !`,
    heatmapTitle:`Mois en cours`,
    notifBtn:    `🔔 Rappel quotidien`,
    notifSet:    `🔔 Rappel activé !`,
  },
  en: {
    tagline:     `חֹק לְיִשְׂרָאֵל — Daily Study`,
    paracha:     `Parashah`,
    day:         `Day`,
    verses:      `verses`,
    progress:    `Today's Progress`,
    sections:    `sections`,
    showEn:      `View EN`,
    showFr:      `French Translation ✨`,
    explain:     `Explanation`,
    notes:       `📝 Notes`,
    saveNote:    `Save`,
    markStudied: `✓ Mark Studied`,
    studied:     `✅ Studied`,
    loading:     `Loading…`,
    loadingTrans:`Translating…`,
    loadingExp:  `Generating explanation…`,
    shabbatTitle:`חַג שַׁבָּת — Shabbat Shalom! 🕯️`,
    shabbatMsg:  `Today is Shabbat. May this holy day bring you peace and elevation.`,
    streak:      `consecutive days`,
    reminder:    `Study of Hok Le-Israel is a source of blessing.`,
    reminderSrc: `— Talmud Beitzah 16a`,
    errorLoad:   `Could not load this text. Check your connection.`,
    retry:       `Retry`,
    noSection:   `This section is not available today.`,
    jeudSoir:    `Thursday night — 26 verses Torah`,
    linkSefaria: `Open on Sefaria ↗`,
    transFailed: `Translation unavailable (service temporarily offline).`,
    expFailed:   `Explanation unavailable.`,
    hideText:    `Hide`,
    showText:    `Show text`,
    shabbatZohar:`Shabbat Zohar`,
    shabbatHaf:  `Haftarah`,
    rashiBtn:    `Rashi ✦`,
    rashiHide:   `Close Rashi`,
    shnayimTitle:`שנים מקרא ואחד תרגום`,
    shnayimMsg:  `Friday: re-read the whole parasha 2× in Hebrew + 1× Onkelos before Shabbat`,
    shnayimLink: `Full parasha on Sefaria ↗`,
    shareBtn:    `⬆ Share`,
    shareCopied: `✓ Copied!`,
    heatmapTitle:`This month`,
    notifBtn:    `🔔 Daily reminder`,
    notifSet:    `🔔 Reminder enabled!`,
  },
  he: {
    tagline:     `חֹק לְיִשְׂרָאֵל — לִמּוּד יוֹמִי`,
    paracha:     `פָּרָשָׁה`,
    day:         `יוֹם`,
    verses:      `פְּסוּקִים`,
    progress:    `הַתְקָדְמוּת הַיּוֹם`,
    sections:    `מַדּוּרִים`,
    showEn:      `אֲנְגלִית`,
    showFr:      `תִּרְגּוּם צָרְפָתִי ✨`,
    explain:     `בֵּאוּר`,
    notes:       `📝 הֶעָרוֹת`,
    saveNote:    `שְׁמֹר`,
    markStudied: `✓ סָיַמְתִּי`,
    studied:     `✅ נִלְמַד`,
    loading:     `טוֹעֵן…`,
    loadingTrans:`מְתַרְגֵּם…`,
    loadingExp:  `מְבָאֵר…`,
    shabbatTitle:`שַׁבָּת שָׁלוֹם ! 🕯️`,
    shabbatMsg:  `הַיּוֹם שַׁבָּת קוֹדֶשׁ`,
    streak:      `יָמִים רְצוּפִים`,
    reminder:    `לִמּוּד הַחֹק לְיִשְׂרָאֵל הוּא מְקוֹר לְפַרְנָסָה`,
    reminderSrc: `— בֵּיצָה טז.`,
    errorLoad:   `לֹא נִטְעַן הַטֶּקְסט`,
    retry:       `נַסֵּה שׁוּב`,
    noSection:   `מַדּוּר זֶה אֵינוֹ זָמִין הַיּוֹם`,
    jeudSoir:    `לֵיל שִׁישִׁי — כ"ו פְּסוּקֵי תוֹרָה`,
    linkSefaria: `פְּתַח בְּסְפַרְיָא ↗`,
    transFailed: `תִּרְגּוּם אֵינוֹ זָמִין`,
    expFailed:   `בֵּאוּר אֵינוֹ זָמִין`,
    hideText:    `הַסְתֵּר`,
    showText:    `הַצֵּג טֶקְסט`,
    shabbatZohar:`זֹהַר שַׁבָּת`,
    shabbatHaf:  `הַפְטָרָה`,
    rashiBtn:    `רש״י ✦`,
    rashiHide:   `סגור`,
    shnayimTitle:`שנים מקרא ואחד תרגום`,
    shnayimMsg:  `יום שישי: קרא כל הפרשה 2× בעברית + 1× תרגום אונקלוס לפני שבת`,
    shnayimLink: `פרשה מלאה בספריא ↗`,
    shareBtn:    `⬆ שתף`,
    shareCopied: `✓ הועתק`,
    heatmapTitle:`החודש`,
    notifBtn:    `🔔 תזכורת`,
    notifSet:    `🔔 תזכורת הופעלה`,
  },
};

const SECTIONS = [
  { id:`torah`,   icon:`📜`, name:{ fr:`Torah`,       en:`Torah`,     he:`תּוֹרָה`     } },
  { id:`neviim`,  icon:`🕊️`, name:{ fr:`Nevi'im`,     en:`Nevi'im`,   he:`נְבִיאִים`   } },
  { id:`ketuvim`, icon:`✍️`, name:{ fr:`Ketouvim`,    en:`Ketuvim`,   he:`כְּתוּבִים`  } },
  { id:`mishna`,  icon:`📖`, name:{ fr:`Michna`,      en:`Mishnah`,   he:`מִשְׁנָה`    } },
  { id:`gemara`,  icon:`🕯️`, name:{ fr:`Guémara`,    en:`Gemara`,    he:`גְּמָרָא`    } },
  { id:`zohar`,   icon:`⭐`, name:{ fr:`Zohar`,       en:`Zohar`,     he:`זֹהַר`      } },
  { id:`halacha`, icon:`⚖️`, name:{ fr:`Halakha`,    en:`Halacha`,   he:`הֲלָכָה`    } },
  { id:`mussar`,  icon:`🌟`, name:{ fr:`Moussar`,     en:`Mussar`,    he:`מוּסָר`     } },
];

// ─── CSS helpers (computed inside App based on darkMode) ─────────────────────

export default function App() {
  const [lang, setLangState] = useState(() => getLang());
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [parashaData, setParashaData] = useState(null);
  const [schedule, setSchedule] = useState(null);
  const [activeSection, setActiveSection] = useState(`torah`);
  const [textData, setTextData] = useState({});
  const [translation, setTranslation] = useState(null);
  const [explanation, setExplanation] = useState(null);
  const [studied, setStudiedState] = useState({});
  const [streak, setStreakState] = useState({ count: 0 });
  const [loadingParasha, setLoadingParasha] = useState(true);
  const [loadingText, setLoadingText] = useState(false);
  const [loadingTrans, setLoadingTrans] = useState(false);
  const [loadingExp, setLoadingExp] = useState(false);
  const [error, setError] = useState(null);
  const [noteText, setNoteText] = useState(``);
  const [showNote, setShowNote] = useState(false);
  const [showHebrew, setShowHebrew] = useState(true);
  const [rashiData, setRashiData] = useState(null);
  const [loadingRashi, setLoadingRashi] = useState(false);
  const [showRashi, setShowRashi] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [notifPerm, setNotifPerm] = useState(() =>
    typeof Notification !== `undefined` ? Notification.permission : `denied`
  );
  const [darkMode, setDarkMode] = useState(() =>
    localStorage.getItem(`hok_darkmode`) !== `false`
  );
  const C = darkMode ? DARK_COLORS : LIGHT_COLORS;
  const globalStyle = `
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { height: 100%; }
    body { font-family: Georgia, serif; background: ${C.dark}; color: ${C.cream}; transition: background 0.3s, color 0.3s; }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 3px; }
    .hebrew { font-family: 'Frank Ruhl Libre', 'Times New Roman', serif; direction: rtl; text-align: right; line-height: 1.8; }
    .rtl-ui { direction: rtl; text-align: right; }
    @keyframes fadeIn { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
    .fade-in { animation: fadeIn 0.3s ease-out; }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
    .pulse { animation: pulse 1.5s infinite; }
  `;

  const t = UI[lang] || UI.fr;
  const isRTL = lang === `he`;

  // Navigate date
  const navigate = useCallback((deltaDays) => {
    setSelectedDate(prev => {
      const d = new Date(prev);
      d.setDate(d.getDate() + deltaDays);
      return d;
    });
  }, []);

  const goToday = useCallback(() => setSelectedDate(new Date()), []);

  // Load paracha when selectedDate changes
  useEffect(() => {
    (async () => {
      setLoadingParasha(true);
      setTextData({});
      setTranslation(null);
      setExplanation(null);
      setActiveSection(`torah`);
      try {
        const pd = await getTodayParasha(selectedDate);
        setParashaData(pd);
        const sched = getSchedule(pd.slug, pd.dow);
        setSchedule(sched);
        setStudiedState(getStudied(pd.dateStr));
        if (pd.isToday) setStreakState(updateStreak(pd.dateStr));
      } catch (e) {
        setError(e.message);
      } finally {
        setLoadingParasha(false);
      }
    })();
  }, [selectedDate]);

  // Load text when section changes
  useEffect(() => {
    if (!schedule || !parashaData) return;
    const ref = schedule[activeSection];
    if (!ref) { setTextData(prev => ({ ...prev, [activeSection]: null })); return; }
    if (textData[activeSection]) return; // already loaded
    setLoadingText(true);
    setError(null);
    setTranslation(null);
    setExplanation(null);
    fetchSefariaText(ref).then(data => {
      setTextData(prev => ({ ...prev, [activeSection]: data }));
    }).catch(e => {
      setError(e.message);
    }).finally(() => {
      setLoadingText(false);
    });
  }, [activeSection, schedule, parashaData]);

  // Reset translation/explanation/rachi when section changes
  useEffect(() => {
    setTranslation(null);
    setExplanation(null);
    setRashiData(null);
    setShowRashi(false);
    if (parashaData) {
      setNoteText(getNote(parashaData.slug, parashaData.dow, activeSection));
    }
  }, [activeSection, parashaData]);

  // Sync theme-color meta with dark/light mode
  useEffect(() => {
    const meta = document.querySelector(`meta[name="theme-color"]`);
    if (meta) meta.setAttribute(`content`, darkMode ? `#C9A84C` : `#8B5E20`);
  }, [darkMode]);

  // Daily notification on first open
  useEffect(() => {
    if (typeof Notification === `undefined` || Notification.permission !== `granted`) return;
    const today = new Date().toISOString().slice(0, 10);
    const key = `hok_notif_${today}`;
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, `1`);
    setTimeout(() => {
      new Notification(`חֹק לְיִשְׂרָאֵל`, {
        body: `Votre étude quotidienne vous attend 📜`,
        icon: `/icon.svg`,
      });
    }, 2000);
  }, []);

  const handleLang = useCallback((l) => {
    setLang(l);
    setLangState(l);
  }, []);

  const handleStudied = useCallback(() => {
    if (!parashaData) return;
    setStudied(parashaData.dateStr, activeSection);
    const newStudied = { ...studied, [activeSection]: true };
    setStudiedState(newStudied);
    const available = SECTIONS.filter(s => schedule?.[s.id]);
    const idx = available.findIndex(s => s.id === activeSection);
    for (let i = idx + 1; i < available.length; i++) {
      if (!newStudied[available[i].id]) {
        setActiveSection(available[i].id);
        return;
      }
    }
  }, [parashaData, activeSection, studied, schedule]);

  const handleSaveNote = useCallback(() => {
    if (!parashaData) return;
    setNote(parashaData.slug, parashaData.dow, activeSection, noteText);
  }, [parashaData, activeSection, noteText]);

  const handleTranslate = useCallback(async () => {
    const current = textData[activeSection];
    if (!current) return;
    setLoadingTrans(true);
    setTranslation(null);
    try {
      const res = await fetch(`/api/translate`, {
        method: `POST`,
        headers: { 'Content-Type': `application/json` },
        body: JSON.stringify({
          ref: schedule[activeSection],
          text_en: current.en,
          text_he: current.he,
          source_name: activeSection,
        }),
      });
      const data = await res.json();
      setTranslation(data.translation || t.transFailed);
    } catch {
      setTranslation(t.transFailed);
    } finally {
      setLoadingTrans(false);
    }
  }, [textData, activeSection, schedule, t]);

  const handleExplain = useCallback(async () => {
    const current = textData[activeSection];
    if (!current) return;
    setLoadingExp(true);
    setExplanation(null);
    try {
      const res = await fetch(`/api/explain`, {
        method: `POST`,
        headers: { 'Content-Type': `application/json` },
        body: JSON.stringify({
          ref: schedule[activeSection],
          text_en: current.en,
          text_he: current.he,
          section_type: activeSection,
          paracha: parashaData?.nameFr || parashaData?.slug,
          lang,
        }),
      });
      const data = await res.json();
      setExplanation(data.explanation || t.expFailed);
    } catch {
      setExplanation(t.expFailed);
    } finally {
      setLoadingExp(false);
    }
  }, [textData, activeSection, schedule, lang, parashaData, t]);

  const handleRachi = useCallback(async () => {
    if (showRashi) { setShowRashi(false); return; }
    const ref = schedule?.torah;
    if (!ref) return;
    const rashiRef = toRashiRef(ref);
    if (!rashiRef) return;
    setLoadingRashi(true);
    try {
      const data = await fetchSefariaText(rashiRef);
      setRashiData(data);
      setShowRashi(true);
    } catch { /* ignore */ } finally {
      setLoadingRashi(false);
    }
  }, [schedule, showRashi]);

  const handleShare = useCallback(async () => {
    const current = textData[activeSection];
    const ref = schedule?.[activeSection];
    if (!current || !ref) return;
    const pName = lang === `fr` ? parashaData?.nameFr : lang === `en` ? parashaData?.nameEn : parashaData?.nameHe;
    const secMeta = SECTIONS.find(s => s.id === activeSection);
    const secName = secMeta?.name[lang] || activeSection;
    const note = getNote(parashaData?.slug, parashaData?.dow, activeSection);
    let text = `📜 חֹק לְיִשְׂרָאֵל — ${pName}\n`;
    text += `${getDayName(parashaData?.dow, lang)} · ${secName} · ${ref}\n\n`;
    if (current.he) text += `${current.he.slice(0, 300)}…\n\n`;
    if (note) text += `📝 ${note}\n\n`;
    text += `hok-leisrael.vercel.app`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `חֹק לְיִשְׂרָאֵל`, text });
      } else {
        await navigator.clipboard.writeText(text);
        setShareCopied(true);
        setTimeout(() => setShareCopied(false), 2000);
      }
    } catch { /* ignore */ }
  }, [textData, activeSection, schedule, parashaData, lang]);

  const touchStartRef = useRef(null);
  const handleTouchStart = useCallback((e) => {
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, []);
  const handleTouchEnd = useCallback((e) => {
    if (!touchStartRef.current || !schedule) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const available = SECTIONS.filter(s => schedule[s.id]);
    const idx = available.findIndex(s => s.id === activeSection);
    if (dx < 0 && idx < available.length - 1) setActiveSection(available[idx + 1].id);
    else if (dx > 0 && idx > 0) setActiveSection(available[idx - 1].id);
  }, [activeSection, schedule]);

  const handleNotif = useCallback(async () => {
    if (typeof Notification === `undefined`) return;
    const perm = await Notification.requestPermission();
    setNotifPerm(perm);
    if (perm === `granted`) {
      new Notification(`חֹק לְיִשְׂרָאֵל`, { body: t.notifSet, icon: `/icon.svg` });
    }
  }, [t]);

  const studiedCount = Object.values(studied).filter(Boolean).length;
  const totalSections = schedule?.special ? 3 : SECTIONS.filter(s => schedule?.[s.id]).length;

  // ─── Styles ───────────────────────────────────────────────────────────────
  const S = {
    app: {
      minHeight: `100dvh`,
      background: parashaData?.isShabbat ? C.shabbat : C.bg,
      display: `flex`,
      flexDirection: `column`,
      alignItems: `center`,
      padding: `0 0 80px`,
      direction: isRTL ? `rtl` : `ltr`,
    },
    inner: { width: `100%`, maxWidth: `720px`, padding: `0 16px` },
    header: {
      padding: `20px 0 12px`,
      borderBottom: `1px solid ${C.border}`,
      marginBottom: `16px`,
      textAlign: `center`,
    },
    title: {
      fontSize: `clamp(22px, 5vw, 32px)`,
      color: C.gold,
      fontFamily: `'Frank Ruhl Libre', 'Times New Roman', serif`,
      letterSpacing: `0.05em`,
      marginBottom: `4px`,
    },
    tagline: { fontSize: `13px`, color: C.muted, marginBottom: `10px` },
    metaRow: {
      display: `flex`, gap: `10px`, justifyContent: `center`, flexWrap: `wrap`,
      fontSize: `12px`, color: C.muted,
    },
    badge: {
      background: `rgba(201,168,76,0.15)`,
      border: `1px solid ${C.border}`,
      borderRadius: `20px`, padding: `3px 10px`, color: C.gold,
    },
    langRow: {
      display: `flex`, gap: `6px`, justifyContent: `center`, marginTop: `10px`,
    },
    langBtn: (active) => ({
      padding: `5px 14px`, borderRadius: `20px`, border: `1px solid`,
      borderColor: active ? C.gold : C.border,
      background: active ? `rgba(201,168,76,0.2)` : `transparent`,
      color: active ? C.gold : C.muted,
      cursor: `pointer`, fontSize: `13px`, transition: `all 0.2s`,
    }),
    progressBar: {
      height: `4px`, background: `rgba(255,255,255,0.1)`,
      borderRadius: `2px`, margin: `12px 0 4px`, overflow: `hidden`,
    },
    progressFill: {
      height: `100%`,
      width: `${totalSections > 0 ? (studiedCount / totalSections) * 100 : 0}%`,
      background: `linear-gradient(90deg, ${C.goldDim}, ${C.gold})`,
      borderRadius: `2px`, transition: `width 0.5s ease`,
    },
    progressLabel: { fontSize: `11px`, color: C.muted, textAlign: isRTL ? `right` : `left` },
    navScroll: {
      display: `flex`, gap: `8px`, overflowX: `auto`,
      paddingBottom: `8px`, marginBottom: `16px`,
      scrollbarWidth: `none`,
    },
    navBtn: (active, sid) => ({
      flexShrink: 0, padding: `8px 14px`, borderRadius: `20px`,
      border: `1px solid`,
      borderColor: active ? sectionColors[sid] : `rgba(255,255,255,0.12)`,
      background: active ? `rgba(255,255,255,0.08)` : `transparent`,
      color: active ? sectionColors[sid] : C.muted,
      cursor: `pointer`, fontSize: `13px`, whiteSpace: `nowrap`,
      transition: `all 0.2s`, minWidth: `44px`,
    }),
    card: {
      background: C.panel, border: `1px solid ${C.border}`,
      borderRadius: `12px`, padding: `20px`, marginBottom: `12px`,
    },
    cardTitle: {
      fontSize: `18px`, color: C.gold, marginBottom: `4px`,
      fontFamily: `'Frank Ruhl Libre', 'Times New Roman', serif`,
    },
    refLabel: {
      fontSize: `11px`, color: C.muted, marginBottom: `14px`,
      fontFamily: `monospace`, letterSpacing: `0.05em`,
    },
    hebrewText: {
      fontSize: `clamp(18px, 3.5vw, 22px)`, lineHeight: `2`,
      color: C.cream, direction: `rtl`, textAlign: `right`,
      fontFamily: `'Frank Ruhl Libre', 'Times New Roman', serif`,
      marginBottom: `16px`,
    },
    engText: {
      fontSize: `15px`, lineHeight: `1.8`, color: `rgba(232,223,200,0.8)`,
      marginBottom: `16px`,
    },
    transBox: {
      background: `rgba(201,168,76,0.06)`, border: `1px solid rgba(201,168,76,0.2)`,
      borderRadius: `8px`, padding: `14px`, marginBottom: `12px`,
      fontSize: `15px`, lineHeight: `1.8`, color: C.cream,
    },
    explainBox: {
      background: `rgba(100,180,120,0.06)`, border: `1px solid rgba(100,180,120,0.2)`,
      borderRadius: `8px`, padding: `14px`, marginBottom: `12px`,
      fontSize: `14px`, lineHeight: `1.8`, color: `rgba(232,223,200,0.9)`,
      whiteSpace: `pre-wrap`,
    },
    btnRow: { display: `flex`, gap: `8px`, flexWrap: `wrap`, marginTop: `8px` },
    btn: (color = C.gold) => ({
      padding: `9px 16px`, borderRadius: `8px`, border: `1px solid ${color}`,
      background: `rgba(255,255,255,0.04)`, color, cursor: `pointer`,
      fontSize: `13px`, transition: `all 0.2s`, minHeight: `44px`,
    }),
    btnStudied: {
      padding: `9px 16px`, borderRadius: `8px`, border: `1px solid #5a9a6a`,
      background: `rgba(90,154,106,0.15)`, color: `#7dc48a`, cursor: `default`,
      fontSize: `13px`, minHeight: `44px`,
    },
    sefariaLink: {
      fontSize: `12px`, color: C.muted, textDecoration: `none`,
      display: `inline-block`, marginTop: `8px`,
    },
    noteArea: {
      width: `100%`, minHeight: `80px`, background: `rgba(255,255,255,0.04)`,
      border: `1px solid ${C.border}`, borderRadius: `8px`, padding: `10px`,
      color: C.cream, fontSize: `14px`, resize: `vertical`, outline: `none`,
      fontFamily: `Georgia, serif`, marginTop: `8px`,
    },
    skeleton: {
      background: `rgba(255,255,255,0.06)`, borderRadius: `6px`,
      height: `18px`, marginBottom: `8px`,
    },
    shabbatCard: {
      textAlign: `center`, padding: `40px 20px`,
    },
    navArrow: {
      padding:`5px 10px`, borderRadius:`8px`, border:`1px solid ${C.border}`,
      background:`transparent`, color:C.muted, cursor:`pointer`, fontSize:`16px`,
      minHeight:`36px`, minWidth:`36px`, transition:`all 0.15s`,
    },
    shabbatIcon: { fontSize: `64px`, marginBottom: `16px` },
    shabbatTitle: {
      fontSize: `24px`, color: `#d4a93e`,
      fontFamily: `'Frank Ruhl Libre', 'Times New Roman', serif`,
      marginBottom: `12px`,
    },
    reminderBox: {
      marginTop: `24px`, padding: `16px`,
      background: `rgba(201,168,76,0.08)`, border: `1px solid rgba(201,168,76,0.2)`,
      borderRadius: `8px`, textAlign: `center`,
    },
  };

  // ─── Render helpers ────────────────────────────────────────────────────────
  function Skeleton() {
    return (
      <div>
        {[`90%`,`100%`,`80%`,`95%`,`70%`].map((w,i) => (
          <div key={i} style={{ ...S.skeleton, width:w }} className="pulse" />
        ))}
      </div>
    );
  }

  function ShabbatMode() {
    return (
      <div style={{ ...S.card, ...S.shabbatCard }} className="fade-in">
        <div style={S.shabbatIcon}>🕯️🕯️</div>
        <div style={S.shabbatTitle}>{t.shabbatTitle}</div>
        <p style={{ color: C.muted, lineHeight:`1.7`, marginBottom:`20px` }}>{t.shabbatMsg}</p>
        {schedule?.zohar && (
          <div style={{ marginBottom:`16px` }}>
            <div style={{ color: C.gold, fontSize:`13px`, marginBottom:`8px` }}>
              {t.shabbatZohar} — {schedule.zohar}
            </div>
            <a href={`https://sefaria.org/${encodeURIComponent(schedule.zohar)}`}
               target="_blank" rel="noreferrer" style={S.sefariaLink}>
              {t.linkSefaria}
            </a>
          </div>
        )}
        {schedule?.haftara && (
          <div>
            <div style={{ color: C.gold, fontSize:`13px`, marginBottom:`4px` }}>
              {t.shabbatHaf} — {schedule.haftara}
            </div>
            <a href={`https://sefaria.org/${encodeURIComponent(schedule.haftara)}`}
               target="_blank" rel="noreferrer" style={S.sefariaLink}>
              {t.linkSefaria}
            </a>
          </div>
        )}
        <div style={S.reminderBox}>
          <div style={{ color: C.gold, fontSize:`15px`, fontStyle:`italic`, marginBottom:`4px` }}>
            {t.reminder}
          </div>
          <div style={{ color: C.muted, fontSize:`12px` }}>{t.reminderSrc}</div>
        </div>
      </div>
    );
  }

  function StudyCard() {
    const ref = schedule?.[activeSection];
    const current = textData[activeSection];
    const color = sectionColors[activeSection] || C.gold;
    const secMeta = SECTIONS.find(s => s.id === activeSection);
    const isStudied = studied[activeSection];

    if (!ref) {
      return (
        <div style={S.card} className="fade-in">
          <div style={{ color: C.muted, textAlign:`center`, padding:`20px 0` }}>
            {t.noSection}
          </div>
        </div>
      );
    }

    return (
      <div style={S.card} className="fade-in">
        <div style={{ ...S.cardTitle, color }}>
          {secMeta?.icon} {secMeta?.name[lang] || activeSection}
        </div>
        <div style={S.refLabel}>
          {activeSection === `halacha` ? formatHalachaRef(ref) : ref}
        </div>

        {loadingText ? (
          <Skeleton />
        ) : current?.error ? (
          <div>
            <div style={{ color: C.error, fontSize:`14px`, marginBottom:`12px` }}>
              {t.errorLoad}
            </div>
            <a href={`https://sefaria.org/${encodeURIComponent(ref)}`}
               target="_blank" rel="noreferrer" style={{ ...S.btn(C.muted), textDecoration:`none`, display:`inline-block` }}>
              {t.linkSefaria}
            </a>
          </div>
        ) : current ? (
          <>
            {/* Toggle Hebrew */}
            <div style={{ display:`flex`, justifyContent:`flex-end`, marginBottom:`8px` }}>
              <button onClick={() => setShowHebrew(p => !p)} style={S.btn(C.muted)}>
                {showHebrew ? t.hideText : t.showText} (עברית)
              </button>
            </div>
            {showHebrew && current.he && (
              <div style={S.hebrewText} className="hebrew fade-in">
                {current.he}
              </div>
            )}
            {lang !== `he` && current.en && (
              <div style={S.engText} className="fade-in">
                {current.en}
              </div>
            )}

            {/* Rachi — Torah only */}
            {activeSection === `torah` && (
              <div style={{ marginBottom:`8px` }}>
                <button
                  onClick={handleRachi}
                  disabled={loadingRashi}
                  style={S.btn(`#B8965A`)}
                >
                  {loadingRashi ? `…` : showRashi ? t.rashiHide : t.rashiBtn}
                </button>
              </div>
            )}
            {showRashi && rashiData && !rashiData.error && (
              <div style={{ ...S.explainBox, borderColor:`rgba(184,150,90,0.35)`, background:`rgba(184,150,90,0.05)` }} className="fade-in">
                <div style={{ color:`#B8965A`, fontSize:`12px`, marginBottom:`8px`, fontFamily:`monospace` }}>
                  📚 {t.rashiBtn} — {rashiData.ref}
                </div>
                {rashiData.he && (
                  <div style={{ ...S.hebrewText, fontSize:`17px`, marginBottom:0 }} className="hebrew">
                    {rashiData.he}
                  </div>
                )}
              </div>
            )}

            {/* Translation FR */}
            {translation ? (
              <div style={{ ...S.transBox, position:`relative` }} className="fade-in">
                <button
                  onClick={() => setTranslation(null)}
                  style={{ position:`absolute`, top:`8px`, right:`8px`, background:`none`, border:`none`, color:C.muted, cursor:`pointer`, fontSize:`18px`, lineHeight:1 }}
                >✕</button>
                {translation}
              </div>
            ) : loadingTrans ? (
              <div style={{ color: C.muted, fontSize:`13px` }} className="pulse">{t.loadingTrans}</div>
            ) : lang !== `he` ? (
              <div style={S.btnRow}>
                <button onClick={handleTranslate} style={S.btn(C.gold)}>{t.showFr}</button>
              </div>
            ) : null}

            {/* Explanation */}
            {explanation ? (
              <div style={{ ...S.explainBox, position:`relative` }} className="fade-in">
                <button
                  onClick={() => setExplanation(null)}
                  style={{ position:`absolute`, top:`8px`, right:`8px`, background:`none`, border:`none`, color:C.muted, cursor:`pointer`, fontSize:`18px`, lineHeight:1 }}
                >✕</button>
                <div dangerouslySetInnerHTML={{ __html: renderMd(explanation) }} />
              </div>
            ) : loadingExp ? (
              <div style={{ color: C.muted, fontSize:`13px` }} className="pulse">{t.loadingExp}</div>
            ) : !loadingTrans ? (
              <div style={S.btnRow}>
                <button onClick={handleExplain} style={S.btn(`#6B9E78`)}>{t.explain}</button>
                {isStudied
                  ? <div style={S.btnStudied}>{t.studied}</div>
                  : <button onClick={handleStudied} style={S.btn(`#5B8A6E`)}>{t.markStudied}</button>
                }
                <button onClick={() => setShowNote(p => !p)} style={S.btn(C.muted)}>{t.notes}</button>
                <button onClick={handleShare} style={S.btn(`#7A6B9E`)}>
                  {shareCopied ? t.shareCopied : t.shareBtn}
                </button>
              </div>
            ) : null}

            {/* Notes */}
            {showNote && (
              <div className="fade-in">
                <textarea
                  value={noteText}
                  onChange={e => setNoteText(e.target.value)}
                  placeholder={`Notes…`}
                  style={S.noteArea}
                  dir={isRTL ? `rtl` : `ltr`}
                />
                <button onClick={handleSaveNote} style={{ ...S.btn(C.goldDim), marginTop:`6px` }}>
                  {t.saveNote}
                </button>
              </div>
            )}

            <a href={`https://sefaria.org/${encodeURIComponent(ref)}`}
               target="_blank" rel="noreferrer" style={S.sefariaLink}>
              {t.linkSefaria}
            </a>
          </>
        ) : null}
      </div>
    );
  }

  // ─── Month heatmap ────────────────────────────────────────────────────────
  function MonthHeatmap() {
    const now = new Date();
    const year = now.getFullYear(), month = now.getMonth();
    const studyData = getMonthStudyData(year, month);
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const today = now.toISOString().slice(0, 10);
    const monthName = firstDay.toLocaleDateString(`fr-FR`, { month:`long`, year:`numeric` });

    const cells = [];
    for (let i = 0; i < firstDay.getDay(); i++) cells.push(null);
    for (let d = 1; d <= lastDay.getDate(); d++) {
      const dateStr = `${year}-${String(month+1).padStart(2,`0`)}-${String(d).padStart(2,`0`)}`;
      cells.push({ day:d, dateStr, count: studyData[dateStr] || 0 });
    }
    while (cells.length % 7 !== 0) cells.push(null);
    const weeks = [];
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i+7));

    return (
      <div style={{ padding:`6px 0 2px` }}>
        <div
          onClick={() => setShowHeatmap(p => !p)}
          style={{ fontSize:`11px`, color:C.muted, marginBottom:`6px`, cursor:`pointer`, display:`flex`, alignItems:`center`, gap:`6px`, userSelect:`none` }}
        >
          <span>{showHeatmap ? `▾` : `▸`}</span>
          <span>{t.heatmapTitle} — {monthName}</span>
        </div>
        {showHeatmap && (
          <div style={{ display:`flex`, flexDirection:`column`, gap:`3px` }} className="fade-in">
            {weeks.map((week, wi) => (
              <div key={wi} style={{ display:`flex`, gap:`3px` }}>
                {week.map((cell, di) => {
                  if (!cell) return <div key={di} style={{ width:`28px`, height:`28px` }} />;
                  const isToday = cell.dateStr === today;
                  const bg = cell.count === 0
                    ? `rgba(255,255,255,0.05)`
                    : `rgba(201,168,76,${0.12 + (cell.count / 8) * 0.78})`;
                  return (
                    <div
                      key={di}
                      onClick={() => setSelectedDate(new Date(year, month, cell.day))}
                      title={`${cell.dateStr}: ${cell.count}/8`}
                      style={{
                        width:`28px`, height:`28px`, borderRadius:`4px`,
                        background: bg,
                        border: isToday ? `1px solid ${C.gold}` : `1px solid rgba(255,255,255,0.07)`,
                        cursor:`pointer`, display:`flex`, alignItems:`center`, justifyContent:`center`,
                        fontSize:`9px`, color: cell.count > 4 ? C.cream : C.muted,
                        transition:`background 0.2s`,
                      }}
                    >
                      {cell.day}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ─── Shnayim Mikra (Friday only) ──────────────────────────────────────────
  function ShnayimMikra() {
    if (parashaData?.dow !== 5) return null;
    const sundaySched = getSchedule(parashaData.slug, 0);
    const startRef = sundaySched?.torah || ``;
    const m = startRef.match(/^([A-Za-z_]+)\.(\d+)\./);
    const sefariaUrl = m
      ? `https://www.sefaria.org/${m[1]}.${m[2]}`
      : `https://www.sefaria.org/${(parashaData.nameEn || ``).replace(/[\s']/g, `_`)}`;

    return (
      <div style={{ ...S.card, borderColor:`rgba(201,168,76,0.45)`, background:`rgba(201,168,76,0.04)`, marginBottom:`12px` }} className="fade-in">
        <div style={{ ...S.cardTitle, fontSize:`15px`, marginBottom:`6px` }}>
          ✡ {t.shnayimTitle}
        </div>
        <p style={{ color:C.muted, fontSize:`13px`, lineHeight:`1.7`, marginBottom:`12px` }}>
          {t.shnayimMsg}
        </p>
        <a
          href={sefariaUrl}
          target="_blank"
          rel="noreferrer"
          style={{ ...S.btn(C.gold), textDecoration:`none`, display:`inline-block` }}
        >
          {t.shnayimLink}
        </a>
      </div>
    );
  }

  // ─── Main render ──────────────────────────────────────────────────────────
  if (loadingParasha) {
    return (
      <>
        <style>{globalStyle}</style>
        <div style={{ ...S.app, justifyContent:`center` }}>
          <div style={{ color: C.gold, fontSize:`24px` }} className="pulse">
            חֹק לְיִשְׂרָאֵל
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{globalStyle}</style>
      <div style={S.app}>
        <div style={S.inner}>
          {/* Header */}
          <header style={S.header}>
            <div style={S.title}>חֹק לְיִשְׂרָאֵל</div>
            <div style={S.tagline}>{t.tagline}</div>

            {parashaData && (
              <div style={S.metaRow}>
                <span style={S.badge}>
                  {t.paracha} : {lang === `fr` ? parashaData.nameFr : lang === `en` ? parashaData.nameEn : parashaData.nameHe || parashaData.nameFr}
                </span>
                <span style={S.badge}>
                  {getDayName(parashaData.dow, lang)}
                </span>
                {parashaData.hebrewDate && (
                  <span style={S.badge} className="hebrew">{parashaData.hebrewDate}</span>
                )}
                {streak.count > 1 && (
                  <span style={S.badge}>🔥 {streak.count} {t.streak}</span>
                )}
                {parashaData.isJeudSoir && (
                  <span style={{ ...S.badge, color:`#d4a93e` }}>{t.jeudSoir}</span>
                )}
              </div>
            )}

            {/* Language switcher + notification + dark/light */}
            <div style={{ ...S.langRow, flexWrap:`wrap` }}>
              {[`fr`,`en`,`he`].map(l => (
                <button key={l} onClick={() => handleLang(l)} style={S.langBtn(lang === l)}>
                  {l === `fr` ? `FR` : l === `en` ? `EN` : `עב`}
                </button>
              ))}
              <button
                onClick={() => setDarkMode(p => { const n = !p; localStorage.setItem(`hok_darkmode`, n); return n; })}
                style={{ ...S.langBtn(false), fontSize:`15px`, minWidth:`44px` }}
                title={darkMode ? `Mode clair` : `Mode sombre`}
              >
                {darkMode ? `☀️` : `🌙`}
              </button>
              {notifPerm === `default` && (
                <button onClick={handleNotif} style={{ ...S.langBtn(false), fontSize:`12px` }}>
                  {t.notifBtn}
                </button>
              )}
            </div>

            {/* Date navigation */}
            <div style={{ display:`flex`, alignItems:`center`, justifyContent:`center`, gap:`4px`, marginTop:`12px`, flexWrap:`wrap` }}>
              <button onClick={() => navigate(-30)} style={S.navArrow} title={`-1 mois`}>«</button>
              <button onClick={() => navigate(-7)}  style={S.navArrow} title={`-1 semaine`}>‹‹</button>
              <button onClick={() => navigate(-1)}  style={S.navArrow} title={`-1 jour`}>‹</button>
              <div style={{
                padding:`5px 14px`, borderRadius:`20px`,
                background:`rgba(201,168,76,0.12)`, border:`1px solid ${C.border}`,
                color: C.cream, fontSize:`13px`, minWidth:`130px`, textAlign:`center`,
              }}>
                {selectedDate.toLocaleDateString(`fr-FR`, { weekday:`short`, day:`numeric`, month:`short`, year:`numeric` })}
                {parashaData?.isToday && <span style={{ color:C.gold, marginLeft:`6px` }}>★</span>}
              </div>
              <button onClick={() => navigate(1)}  style={S.navArrow} title={`+1 jour`}>›</button>
              <button onClick={() => navigate(7)}  style={S.navArrow} title={`+1 semaine`}>››</button>
              <button onClick={() => navigate(30)} style={S.navArrow} title={`+1 mois`}>»</button>
              {!parashaData?.isToday && (
                <button onClick={goToday} style={{ ...S.navArrow, color:C.gold, border:`1px solid ${C.gold}`, padding:`5px 10px`, fontSize:`11px` }}>
                  Auj.
                </button>
              )}
            </div>
          </header>

          {/* Progress bar + heatmap */}
          {!parashaData?.isShabbat && (
            <div>
              <div style={S.progressBar}>
                <div style={S.progressFill} />
              </div>
              <div style={S.progressLabel}>
                {t.progress} — {studiedCount}/{totalSections} {t.sections}
              </div>
              <MonthHeatmap />
            </div>
          )}

          {/* Content */}
          {parashaData?.isShabbat ? (
            <ShabbatMode />
          ) : (
            <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
              {/* Section navigation */}
              <div style={S.navScroll}>
                {SECTIONS.map(sec => {
                  const hasRef = schedule?.[sec.id];
                  if (!hasRef) return null;
                  const isStudiedSec = studied[sec.id];
                  return (
                    <button
                      key={sec.id}
                      onClick={() => setActiveSection(sec.id)}
                      style={S.navBtn(activeSection === sec.id, sec.id)}
                      aria-label={sec.name[lang]}
                    >
                      {isStudiedSec ? `✅ ` : ``}{sec.icon} {sec.name[lang]}
                    </button>
                  );
                })}
              </div>

              {/* Shnayim Mikra (vendredi) */}
              <ShnayimMikra />

              {/* Study card */}
              <StudyCard />

              {/* Reminder */}
              <div style={S.reminderBox}>
                <div style={{ color: C.gold, fontSize:`13px`, fontStyle:`italic`, marginBottom:`4px` }}>
                  {t.reminder}
                </div>
                <div style={{ color: C.muted, fontSize:`11px` }}>{t.reminderSrc}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
