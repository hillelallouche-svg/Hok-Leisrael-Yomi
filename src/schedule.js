/**
 * HOK_SCHEDULE — Références Sefaria complètes pour les 54 parashot
 * Source : Torah Box (https://www.torah-box.com/hok/)
 * Sections mises à jour : ketuvim, mishna, gemara, mussar
 * Sections conservées   : torah, neviim, zohar, halacha
 */

export const HOK_SCHEDULE = {

  // ─── bereshit ───
  "bereshit": {
    0: { torah:"Genesis.1.1-6", neviim:"Isaiah.42.5-10", ketuvim:"Proverbs.1.1-6", mishna:"Mishnah_Berakhot.1.1", gemara:"Berakhot.12b", zohar:"Zohar, Bereshit.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.1.1", mussar:"Mesilat_Yesharim.1" },
    1: { torah:"Genesis.1.7-10", neviim:"Isaiah.42.11-14", ketuvim:"Proverbs.1.7-10", mishna:"Mishnah_Shabbat.1.1", gemara:"Shabbat.13a", zohar:"Zohar, Bereshit.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.2.1", mussar:"Mesilat_Yesharim.2" },
    2: { torah:"Genesis.1.11-15", neviim:"Isaiah.42.15-19", ketuvim:"Proverbs.1.11-15", mishna:"Mishnah_Yevamot.1.1", gemara:"Yevamot.16a", zohar:"Zohar, Bereshit.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.3.1", mussar:"Mesilat_Yesharim.3" },
    3: { torah:"Genesis.1.16-21", neviim:"Isaiah.42.20-25", ketuvim:"Proverbs.1.16-21", mishna:"Mishnah_Bava_Kamma.1.1", gemara:"Bava_Kamma.16b", zohar:"Zohar, Bereshit.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.4.1", mussar:"Mesilat_Yesharim.4" },
    4: { torah:"Genesis.1.22-26", neviim:"Isaiah.43.1-5", ketuvim:"Proverbs.1.22-26", mishna:"Mishnah_Zevachim.1.1", gemara:"Zevachim.4a", zohar:"Zohar, Bereshit.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.5.1", mussar:"Mesilat_Yesharim.5" },
    5: { torah:"Genesis.1.27-2.3", neviim:"Isaiah.42.5-43.10", ketuvim:null, mishna:"Mishnah_Niddah.1.1", gemara:"Niddah.2a", zohar:"Zohar, Bereshit.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.6.1", mussar:"Mesilat_Yesharim.6" },
    6: { special:true, label:"שַׁבַּת בְּרֵאשִׁית", zohar:"Zohar, Bereshit.7", haftara:"Isaiah.42.5-43.10", mishna:"Mishnah_Mikvaot.1.1", gemara:"Niddah.7b" },
  },

  // ─── noach ───
  "noach": {
    0: { torah:"Genesis.6.9-14", neviim:"Isaiah.54.1-6", ketuvim:"Proverbs.1.27-32", mishna:"Mishnah_Berakhot.2.1", gemara:"Berakhot.14a", zohar:"Zohar, Noach.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.7.1", mussar:"Mesilat_Yesharim.7" },
    1: { torah:"Genesis.6.15-18", neviim:"Isaiah.54.7-10", ketuvim:"Proverbs.1.33-36", mishna:"Mishnah_Shabbat.2.1", gemara:"Shabbat.28b", zohar:"Zohar, Noach.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.8.1", mussar:"Mesilat_Yesharim.8" },
    2: { torah:"Genesis.6.19-7.3", neviim:"Isaiah.54.11-15", ketuvim:"Proverbs.2.4-8", mishna:"Mishnah_Yevamot.2.1", gemara:"Yevamot.21a", zohar:"Zohar, Noach.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.9.1", mussar:"Mesilat_Yesharim.9" },
    3: { torah:"Genesis.7.4-9", neviim:"Isaiah.54.16-55.1", ketuvim:"Proverbs.2.9-14", mishna:"Mishnah_Bava_Kamma.2.1", gemara:"Bava_Kamma.17b", zohar:"Zohar, Noach.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.10.1", mussar:"Mesilat_Yesharim.10" },
    4: { torah:"Genesis.7.10-14", neviim:"Isaiah.55.2-6", ketuvim:"Proverbs.2.15-19", mishna:"Mishnah_Zevachim.2.1", gemara:"Zevachim.19b", zohar:"Zohar, Noach.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.11.1", mussar:"Orchot_Tzadikim.1" },
    5: { torah:"Genesis.7.15-11.32", neviim:"Isaiah.54.1-55.5", ketuvim:null, mishna:"Mishnah_Niddah.2.1", gemara:"Niddah.4a", zohar:"Zohar, Noach.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.12.1", mussar:"Mesilat_Yesharim.12" },
    6: { special:true, label:"שַׁבַּת נֹחַ", zohar:"Zohar, Noach.7", haftara:"Isaiah.54.1-55.5", mishna:"Mishnah_Mikvaot.2.1", gemara:"Niddah.8b", mussar:"Orchot_Tzadikim.1" },
  },

  // ─── lech-lecha ───
  "lech-lecha": {
    0: { torah:"Genesis.12.1-6", neviim:"Isaiah.40.27-41.2", ketuvim:"Proverbs.2.20-25", mishna:"Mishnah_Berakhot.3.1", gemara:"Berakhot.18a", zohar:"Zohar, Lech Lecha.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.13.1", mussar:"Sefer_Chasidim.1" },
    1: { torah:"Genesis.12.7-10", neviim:"Isaiah.41.3-6", ketuvim:"Proverbs.3.4-7", mishna:"Mishnah_Shabbat.3.1", gemara:"Shabbat.41a", zohar:"Zohar, Lech Lecha.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.14.1", mussar:"Sefer_Chasidim.1" },
    2: { torah:"Genesis.12.11-15", neviim:"Isaiah.41.7-11", ketuvim:"Proverbs.3.8-12", mishna:"Mishnah_Yevamot.3.1", gemara:"Yevamot.30a", zohar:"Zohar, Lech Lecha.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.15.1", mussar:"Sefer_Chasidim.1" },
    3: { torah:"Genesis.12.16-13.1", neviim:"Isaiah.41.12-17", ketuvim:"Proverbs.3.13-18", mishna:"Mishnah_Bava_Kamma.3.1", gemara:"Bava_Kamma.32a", zohar:"Zohar, Lech Lecha.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.16.1", mussar:"Mesilat_Yesharim.16" },
    4: { torah:"Genesis.13.2-6", neviim:"Isaiah.40.27-41.1", ketuvim:"Proverbs.3.19-23", mishna:"Mishnah_Zevachim.3.1", gemara:"Zevachim.32a", zohar:"Zohar, Lech Lecha.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.17.1", mussar:"Mesilat_Yesharim.17" },
    5: { torah:"Genesis.13.7-17.27", neviim:"Isaiah.40.27-41.16", ketuvim:null, mishna:"Mishnah_Parah.1.1", gemara:"Niddah.6a", zohar:"Zohar, Lech Lecha.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.18.1", mussar:"Mesilat_Yesharim.18" },
    6: { special:true, label:"שַׁבַּת לֶךְ-לְךָ", zohar:"Zohar, Lech Lecha.7", haftara:"Isaiah.40.27-41.16", mishna:"Mishnah_Mikvaot.3.1", gemara:"Niddah.9b", mussar:"Orchot_Tzadikim.1" },
  },

  // ─── vayera ───
  "vayera": {
    0: { torah:"Genesis.18.1-6", neviim:"II_Kings.4.1-6", ketuvim:"Proverbs.3.24-29", mishna:"Mishnah_Berakhot.4.1", gemara:"Berakhot.25b", zohar:"Zohar, Vayera.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.19.1", mussar:"Orchot_Tzadikim.1" },
    1: { torah:"Genesis.18.7-10", neviim:"II_Kings.4.7-10", ketuvim:"Proverbs.3.30-33", mishna:"Mishnah_Shabbat.4.1", gemara:"Shabbat.49a", zohar:"Zohar, Vayera.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.20.1", mussar:"Orchot_Tzadikim.2" },
    2: { torah:"Genesis.18.11-15", neviim:"II_Kings.4.11-15", ketuvim:"Proverbs.3.34-38", mishna:"Mishnah_Yevamot.4.1", gemara:"Yevamot.39b", zohar:"Zohar, Vayera.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.21.1", mussar:"Orchot_Tzadikim.3" },
    3: { torah:"Genesis.18.16-21", neviim:"II_Kings.4.16-21", ketuvim:"Proverbs.4.4-9", mishna:"Mishnah_Bava_Kamma.4.1", gemara:"Bava_Kamma.38a", zohar:"Zohar, Vayera.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.22.1", mussar:"Orchot_Tzadikim.4" },
    4: { torah:"Genesis.18.22-26", neviim:"II_Kings.4.22-26", ketuvim:"Proverbs.4.10-14", mishna:"Mishnah_Zevachim.4.1", gemara:"Zevachim.54b", zohar:"Zohar, Vayera.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.23.1", mussar:"Orchot_Tzadikim.5" },
    5: { torah:"Genesis.18.27-22.24", neviim:"II_Kings.4.1-37", ketuvim:null, mishna:"Mishnah_Makhshirin.1.1", gemara:"Niddah.8a", zohar:"Zohar, Vayera.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.24.1", mussar:"Orchot_Tzadikim.6" },
    6: { special:true, label:"שַׁבַּת וַיֵּרָא", zohar:"Zohar, Vayera.7", haftara:"II_Kings.4.1-37", mishna:"Mishnah_Mikvaot.4.1", gemara:"Niddah.12a" },
  },

  // ─── chayei-sara ───
  "chayei-sara": {
    0: { torah:"Genesis.23.1-6", neviim:"I_Kings.1.1-6", ketuvim:"Proverbs.4.15-20", mishna:"Mishnah_Berakhot.5.1", gemara:"Berakhot.34b", zohar:"Zohar, Chayei Sara.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.25.1", mussar:"Orchot_Tzadikim.7" },
    1: { torah:"Genesis.23.7-10", neviim:"I_Kings.1.7-10", ketuvim:"Proverbs.4.21-24", mishna:"Mishnah_Shabbat.5.1", gemara:"Shabbat.54b", zohar:"Zohar, Chayei Sara.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.26.1", mussar:"Orchot_Tzadikim.8" },
    2: { torah:"Genesis.23.11-15", neviim:"I_Kings.1.11-15", ketuvim:"Proverbs.4.25-29", mishna:"Mishnah_Yevamot.5.1", gemara:"Yevamot.60b", zohar:"Zohar, Chayei Sara.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.27.1", mussar:"Orchot_Tzadikim.9" },
    3: { torah:"Genesis.23.16-21", neviim:"I_Kings.1.16-21", ketuvim:"Proverbs.5.3-8", mishna:"Mishnah_Bava_Kamma.5.1", gemara:"Bava_Kamma.50a", zohar:"Zohar, Chayei Sara.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.28.1", mussar:"Orchot_Tzadikim.10" },
    4: { torah:"Genesis.24.1-5", neviim:"I_Kings.1.22-26", ketuvim:"Proverbs.5.9-13", mishna:"Mishnah_Zevachim.5.1", gemara:"Zevachim.57a", zohar:"Zohar, Chayei Sara.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.29.1", mussar:"Orchot_Tzadikim.11" },
    5: { torah:"Genesis.24.6-25.18", neviim:"I_Kings.1.1-31", ketuvim:null, mishna:"Mishnah_Mikvaot.1.1", gemara:"Niddah.10a", zohar:"Zohar, Chayei Sara.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.30.1", mussar:"Orchot_Tzadikim.12" },
    6: { special:true, label:"שַׁבַּת חַיֵּי שָׂרָה", zohar:"Zohar, Chayei Sara.7", haftara:"I_Kings.1.1-31", mishna:"Mishnah_Mikvaot.5.1", gemara:"Niddah.13b" },
  },

  // ─── toldot ───
  "toldot": {
    0: { torah:"Genesis.25.19-24", neviim:"Malachi.1.1-6", ketuvim:"Proverbs.5.14-19", mishna:"Mishnah_Berakhot.6.1", gemara:"Berakhot.35a", zohar:"Zohar, Toldot.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.31.1", mussar:"Orchot_Tzadikim.13" },
    1: { torah:"Genesis.25.25-28", neviim:"Malachi.1.7-10", ketuvim:"Proverbs.5.20-23", mishna:"Mishnah_Shabbat.6.1", gemara:"Shabbat.32a", zohar:"Zohar, Toldot.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.32.1", mussar:"Orchot_Tzadikim.14" },
    2: { torah:"Genesis.25.29-26.3", neviim:"Malachi.1.11-14", ketuvim:"Proverbs.6.1-5", mishna:"Mishnah_Yevamot.6.1", gemara:"Yevamot.62b", zohar:"Zohar, Toldot.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.33.1", mussar:"Sefer_Chasidim.1" },
    3: { torah:"Genesis.26.4-9", neviim:"Malachi.2.1-6", ketuvim:"Proverbs.6.6-11", mishna:"Mishnah_Bava_Kamma.6.1", gemara:"Bava_Kamma.66a", zohar:"Zohar, Toldot.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.34.1", mussar:"Orchot_Tzadikim.16" },
    4: { torah:"Genesis.26.10-14", neviim:"Malachi.1.1-5", ketuvim:"Proverbs.6.12-16", mishna:"Mishnah_Zevachim.6.1", gemara:"Zevachim.64b", zohar:"Zohar, Toldot.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.35.1", mussar:"Orchot_Tzadikim.17" },
    5: { torah:"Genesis.26.15-28.9", neviim:"Malachi.1.1-2.7", ketuvim:null, mishna:"Mishnah_Zavim.1.1", gemara:"Niddah.12a", zohar:"Zohar, Toldot.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.36.1", mussar:"Orchot_Tzadikim.18" },
    6: { special:true, label:"שַׁבַּת תּוֹלְדֹת", zohar:"Zohar, Toldot.7", haftara:"Malachi.1.1-2.7", mishna:"Mishnah_Mikvaot.6.1", gemara:"Niddah.13b" },
  },

  // ─── vayetzei ───
  "vayetzei": {
    0: { torah:"Genesis.28.10-15", neviim:"Hosea.12.13-13.1", ketuvim:"Proverbs.6.17-22", mishna:"Mishnah_Berakhot.7.1", gemara:"Berakhot.49b", zohar:"Zohar, Vayetzei.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.37.1", mussar:"Sefer_Chasidim.1" },
    1: { torah:"Genesis.28.16-19", neviim:"Hosea.13.2-5", ketuvim:"Proverbs.6.23-26", mishna:"Mishnah_Shabbat.7.1", gemara:"Shabbat.69b", zohar:"Zohar, Vayetzei.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.38.1", mussar:"Sefer_Chasidim.2" },
    2: { torah:"Genesis.28.20-29.4", neviim:"Hosea.13.6-10", ketuvim:"Proverbs.6.27-31", mishna:"Mishnah_Yevamot.7.1", gemara:"Yevamot.63b", zohar:"Zohar, Vayetzei.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.39.1", mussar:"Sefer_Chasidim.3" },
    3: { torah:"Genesis.29.5-10", neviim:"Hosea.13.11-16", ketuvim:"Proverbs.6.32-37", mishna:"Mishnah_Bava_Kamma.7.1", gemara:"Bava_Kamma.80a", zohar:"Zohar, Vayetzei.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.40.1", mussar:"Sefer_Chasidim.4" },
    4: { torah:"Genesis.29.11-15", neviim:"Hosea.14.1-5", ketuvim:"Proverbs.7.3-7", mishna:"Mishnah_Zevachim.7.1", gemara:"Zevachim.61b", zohar:"Zohar, Vayetzei.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.41.1", mussar:"Sefer_Chasidim.5" },
    5: { torah:"Genesis.29.16-32.3", neviim:"Hosea.12.13-14.10", ketuvim:null, mishna:"Mishnah_Tevul_Yom.1.1", gemara:"Niddah.14a", zohar:"Zohar, Vayetzei.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.42.1", mussar:"Sefer_Chasidim.6" },
    6: { special:true, label:"שַׁבַּת וַיֵּצֵא", zohar:"Zohar, Vayetzei.7", haftara:"Hosea.12.13-14.10", mishna:"Mishnah_Mikvaot.7.1", gemara:"Niddah.13b" },
  },

  // ─── vayishlach ───
  "vayishlach": {
    0: { torah:"Genesis.32.4-9", neviim:"Obadiah.1.1-6", ketuvim:"Proverbs.7.8-13", mishna:"Mishnah_Berakhot.8.1", gemara:"Berakhot.53a", zohar:"Zohar, Vayishlach.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.43.1", mussar:"Sefer_Chasidim.7" },
    1: { torah:"Genesis.32.10-13", neviim:"Obadiah.1.7-10", ketuvim:"Proverbs.7.14-17", mishna:"Mishnah_Shabbat.8.1", gemara:"Shabbat.118b", zohar:"Zohar, Vayishlach.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.44.1", mussar:"Sefer_Chasidim.8" },
    2: { torah:"Genesis.32.14-18", neviim:"Obadiah.1.11-15", ketuvim:"Proverbs.7.18-22", mishna:"Mishnah_Yevamot.8.1", gemara:"Yevamot.6a", zohar:"Zohar, Vayishlach.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.45.1", mussar:"Sefer_Chasidim.9" },
    3: { torah:"Genesis.32.19-24", neviim:"Obadiah.1.16-21", ketuvim:"Proverbs.7.23-28", mishna:"Mishnah_Bava_Kamma.8.1", gemara:"Bava_Kamma.92a", zohar:"Zohar, Vayishlach.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.46.1", mussar:"Sefer_Chasidim.10" },
    4: { torah:"Genesis.32.25-29", neviim:"Obadiah.1.1-5", ketuvim:"Proverbs.8.2-6", mishna:"Mishnah_Zevachim.8.1", gemara:"Zevachim.88a", zohar:"Zohar, Vayishlach.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.47.1", mussar:"Sefer_Chasidim.11" },
    5: { torah:"Genesis.32.30-36.43", neviim:"Obadiah.1.1-21", ketuvim:null, mishna:"Mishnah_Yadayim.1.1", gemara:"Niddah.16a", zohar:"Zohar, Vayishlach.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.48.1", mussar:"Sefer_Chasidim.12" },
    6: { special:true, label:"שַׁבַּת וַיִּשְׁלַח", zohar:"Zohar, Vayishlach.7", haftara:"Obadiah.1.1-21", mishna:"Mishnah_Mikvaot.8.1", gemara:"Niddah.13b" },
  },

  // ─── vayeshev ───
  "vayeshev": {
    0: { torah:"Genesis.37.1-6", neviim:"Amos.2.6-11", ketuvim:"Proverbs.8.7-12", mishna:"Mishnah_Berakhot.9.1", gemara:"Berakhot.54a", zohar:"Zohar, Vayeshev.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.49.1", mussar:"Sefer_Chasidim.13" },
    1: { torah:"Genesis.37.7-10", neviim:"Amos.2.12-15", ketuvim:"Proverbs.8.13-16", mishna:"Mishnah_Shabbat.9.1", gemara:"Shabbat.89b", zohar:"Zohar, Vayeshev.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.50.1", mussar:"Sefer_Chasidim.14" },
    2: { torah:"Genesis.37.11-15", neviim:"Amos.3.1-5", ketuvim:"Proverbs.8.17-21", mishna:"Mishnah_Yevamot.9.1", gemara:"Yevamot.21a", zohar:"Zohar, Vayeshev.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.51.1", mussar:"Sefer_Chasidim.15" },
    3: { torah:"Genesis.37.16-21", neviim:"Amos.3.6-11", ketuvim:"Proverbs.8.22-27", mishna:"Mishnah_Bava_Kamma.9.1", gemara:"Bava_Kamma.94b", zohar:"Zohar, Vayeshev.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.52.1", mussar:"Sefer_Chasidim.16" },
    4: { torah:"Genesis.37.22-26", neviim:"Amos.2.6-11", ketuvim:"Proverbs.8.28-32", mishna:"Mishnah_Zevachim.9.1", gemara:"Zevachim.85b", zohar:"Zohar, Vayeshev.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.53.1", mussar:"Sefer_Chasidim.17" },
    5: { torah:"Genesis.37.27-40.23", neviim:"Amos.2.6-3.8", ketuvim:null, mishna:"Mishnah_Uktzin.1.1", gemara:"Niddah.18a", zohar:"Zohar, Vayeshev.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.54.1", mussar:"Sefer_Chasidim.18" },
    6: { special:true, label:"שַׁבַּת וַיֵּשֶׁב", zohar:"Zohar, Vayeshev.7", haftara:"Amos.2.6-3.8", mishna:"Mishnah_Mikvaot.9.1", gemara:"Niddah.13a" },
  },

  // ─── miketz ───
  "miketz": {
    0: { torah:"Genesis.41.1-6", neviim:"I_Kings.3.15-20", ketuvim:"Proverbs.8.33-38", mishna:"Mishnah_Peah.1.1", gemara:"Berakhot.5a", zohar:"Zohar, Miketz.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.55.1", mussar:"Sefer_Chasidim.19" },
    1: { torah:"Genesis.41.7-10", neviim:"I_Kings.3.21-24", ketuvim:"Proverbs.9.3-6", mishna:"Mishnah_Shabbat.10.1", gemara:"Shabbat.95a", zohar:"Zohar, Miketz.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.56.1", mussar:"Sefer_Chasidim.20" },
    2: { torah:"Genesis.41.11-15", neviim:"I_Kings.3.25-28", ketuvim:"Proverbs.9.7-11", mishna:"Mishnah_Yevamot.10.1", gemara:"Yevamot.47a", zohar:"Zohar, Miketz.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.57.1", mussar:"Sefer_Chasidim.21" },
    3: { torah:"Genesis.41.16-21", neviim:"I_Kings.3.29-4.1", ketuvim:"Proverbs.9.12-17", mishna:"Mishnah_Bava_Kamma.10.1", gemara:"Bava_Kamma.119a", zohar:"Zohar, Miketz.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.58.1", mussar:"Sefer_Chasidim.22" },
    4: { torah:"Genesis.41.22-26", neviim:"I_Kings.3.15-19", ketuvim:"Proverbs.9.18-22", mishna:"Mishnah_Zevachim.10.1", gemara:"Zevachim.88a", zohar:"Zohar, Miketz.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.59.1", mussar:"Sefer_Chasidim.23" },
    5: { torah:"Genesis.41.27-44.17", neviim:"I_Kings.3.15-4.1", ketuvim:null, mishna:"Mishnah_Kelim.1.1", gemara:"Niddah.20a", zohar:"Zohar, Miketz.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.60.1", mussar:"Sefer_Chasidim.24" },
    6: { special:true, label:"שַׁבַּת מִקֵּץ", zohar:"Zohar, Miketz.7", haftara:"I_Kings.3.15-4.1", mishna:"Mishnah_Mikvaot.10.1", gemara:"Niddah.14a" },
  },

  // ─── vayigash ───
  "vayigash": {
    0: { torah:"Genesis.44.18-23", neviim:"Ezekiel.37.15-20", ketuvim:"Proverbs.10.5-10", mishna:"Mishnah_Peah.2.1", gemara:"Berakhot.4a", zohar:"Zohar, Vayigash.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.61.1", mussar:"Sefer_Chasidim.25" },
    1: { torah:"Genesis.44.24-27", neviim:"Ezekiel.37.21-24", ketuvim:"Proverbs.10.11-14", mishna:"Mishnah_Shabbat.11.1", gemara:"Shabbat.113b", zohar:"Zohar, Vayigash.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.62.1", mussar:"Sefer_Chasidim.26" },
    2: { torah:"Genesis.44.28-45.2", neviim:"Ezekiel.37.25-28", ketuvim:"Proverbs.10.15-19", mishna:"Mishnah_Yevamot.11.1", gemara:"Yevamot.63a", zohar:"Zohar, Vayigash.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.63.1", mussar:"Sefer_Chasidim.27" },
    3: { torah:"Genesis.45.3-8", neviim:"Ezekiel.37.15-20", ketuvim:"Proverbs.10.20-25", mishna:"Mishnah_Bava_Metzia.1.1", gemara:"Bava_Metzia.29b", zohar:"Zohar, Vayigash.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.64.1", mussar:"Sefer_Chasidim.28" },
    4: { torah:"Genesis.45.9-13", neviim:"Ezekiel.37.21-25", ketuvim:"Proverbs.10.26-30", mishna:"Mishnah_Zevachim.11.1", gemara:"Zevachim.115b", zohar:"Zohar, Vayigash.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.65.1", mussar:"Sefer_Chasidim.29" },
    5: { torah:"Genesis.45.14-47.27", neviim:"Ezekiel.37.15-28", ketuvim:null, mishna:"Mishnah_Ohalot.1.1", gemara:"Niddah.22a", zohar:"Zohar, Vayigash.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.66.1", mussar:"Sefer_Chasidim.30" },
    6: { special:true, label:"שַׁבַּת וַיִּגַּשׁ", zohar:"Zohar, Vayigash.7", haftara:"Ezekiel.37.15-28", mishna:"Mishnah_Parah.1.1", gemara:"Niddah.14b" },
  },

  // ─── vayechi ───
  "vayechi": {
    0: { torah:"Genesis.47.28-48.2", neviim:"I_Kings.2.1-6", ketuvim:"Proverbs.10.31-36", mishna:"Mishnah_Peah.3.1", gemara:"Berakhot.6a", zohar:"Zohar, Vayechi.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.67.1", mussar:"Sefer_Chasidim.31" },
    1: { torah:"Genesis.48.3-6", neviim:"I_Kings.2.7-10", ketuvim:"Proverbs.11.5-8", mishna:"Mishnah_Shabbat.12.1", gemara:"Shabbat.105a", zohar:"Zohar, Vayechi.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.68.1", mussar:"Sefer_Chasidim.32" },
    2: { torah:"Genesis.48.7-11", neviim:"I_Kings.2.11-15", ketuvim:"Proverbs.11.9-13", mishna:"Mishnah_Yevamot.12.1", gemara:"Yevamot.105a", zohar:"Zohar, Vayechi.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.69.1", mussar:"Sefer_Chasidim.33" },
    3: { torah:"Genesis.48.12-17", neviim:"I_Kings.2.1-6", ketuvim:"Proverbs.11.14-19", mishna:"Mishnah_Bava_Metzia.2.1", gemara:"Bava_Metzia.33a", zohar:"Zohar, Vayechi.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.70.1", mussar:"Sefer_Chasidim.34" },
    4: { torah:"Genesis.48.18-22", neviim:"I_Kings.2.7-11", ketuvim:"Proverbs.11.20-24", mishna:"Mishnah_Zevachim.12.1", gemara:"Zevachim.118a", zohar:"Zohar, Vayechi.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.71.1", mussar:"Sefer_Chasidim.35" },
    5: { torah:"Genesis.49.1-50.26", neviim:"I_Kings.2.1-12", ketuvim:null, mishna:"Mishnah_Negaim.1.1", gemara:"Niddah.24a", zohar:"Zohar, Vayechi.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.72.1", mussar:"Sefer_Chasidim.36" },
    6: { special:true, label:"שַׁבַּת וַיְחִי", zohar:"Zohar, Vayechi.7", haftara:"I_Kings.2.1-12", mishna:"Mishnah_Parah.2.1", gemara:"Niddah.15a" },
  },

  // ─── shemot ───
  "shemot": {
    0: { torah:"Exodus.1.1-6", neviim:"Isaiah.27.6-11", ketuvim:"Proverbs.11.25-30", mishna:"Mishnah_Peah.4.1", gemara:"Berakhot.6b", zohar:"Zohar, Shemot.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.73.1", mussar:"Sefer_Chasidim.37" },
    1: { torah:"Exodus.1.7-10", neviim:"Isaiah.27.12-28.2", ketuvim:"Proverbs.11.31-34", mishna:"Mishnah_Shabbat.13.1", gemara:"Shabbat.105b", zohar:"Zohar, Shemot.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.74.1", mussar:"Sefer_Chasidim.38" },
    2: { torah:"Exodus.1.11-15", neviim:"Isaiah.28.3-7", ketuvim:"Proverbs.12.4-8", mishna:"Mishnah_Yevamot.13.1", gemara:"Yevamot.105b", zohar:"Zohar, Shemot.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.75.1", mussar:"Sefer_Chasidim.39" },
    3: { torah:"Exodus.1.16-21", neviim:"Isaiah.28.8-13", ketuvim:"Proverbs.12.9-14", mishna:"Mishnah_Bava_Metzia.3.1", gemara:"Bava_Metzia.42a", zohar:"Zohar, Shemot.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.76.1", mussar:"Sefer_Chasidim.40" },
    4: { torah:"Exodus.1.22-2.4", neviim:"Isaiah.29.22-23", ketuvim:"Proverbs.12.15-19", mishna:"Mishnah_Zevachim.13.1", gemara:"Zevachim.115b", zohar:"Zohar, Shemot.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.77.1", mussar:"Sefer_Chasidim.41" },
    5: { torah:"Exodus.2.5-6.1", neviim:"Isaiah.27.6-28.13", ketuvim:null, mishna:"Mishnah_Niddah.4.1", gemara:"Niddah.26a", zohar:"Zohar, Shemot.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.78.1", mussar:"Sefer_Chasidim.42" },
    6: { special:true, label:"שַׁבַּת שְׁמוֹת", zohar:"Zohar, Shemot.7", haftara:"Isaiah.27.6-28.13", mishna:"Mishnah_Parah.3.1", gemara:"Niddah.15b" },
  },

  // ─── vaera ───
  "vaera": {
    0: { torah:"Exodus.6.2-7", neviim:"Ezekiel.28.25-29.2", ketuvim:"Proverbs.12.20-25", mishna:"Mishnah_Peah.5.1", gemara:"Berakhot.6b", zohar:"Zohar, Vaera.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.79.1", mussar:"Sefer_Chasidim.43" },
    1: { torah:"Exodus.6.8-11", neviim:"Ezekiel.29.3-6", ketuvim:"Proverbs.12.26-29", mishna:"Mishnah_Shabbat.14.1", gemara:"Shabbat.117b", zohar:"Zohar, Vaera.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.80.1", mussar:"Sefer_Chasidim.44" },
    2: { torah:"Exodus.6.12-16", neviim:"Ezekiel.29.7-11", ketuvim:"Proverbs.13.2-6", mishna:"Mishnah_Yevamot.14.1", gemara:"Yevamot.109a", zohar:"Zohar, Vaera.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.81.1", mussar:"Sefer_Chasidim.45" },
    3: { torah:"Exodus.6.17-22", neviim:"Ezekiel.29.12-17", ketuvim:"Proverbs.13.7-12", mishna:"Mishnah_Bava_Metzia.4.1", gemara:"Bava_Metzia.58b", zohar:"Zohar, Vaera.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.82.1", mussar:"Sefer_Chasidim.46" },
    4: { torah:"Exodus.6.23-27", neviim:"Ezekiel.29.18-21", ketuvim:"Proverbs.13.13-17", mishna:"Mishnah_Zevachim.14.1", gemara:"Zevachim.119a", zohar:"Zohar, Vaera.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.83.1", mussar:"Sefer_Chasidim.47" },
    5: { torah:"Exodus.6.28-9.35", neviim:"Ezekiel.28.25-29.21", ketuvim:null, mishna:"Mishnah_Negaim.2.1", gemara:"Niddah.28a", zohar:"Zohar, Vaera.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.84.1", mussar:"Sefer_Chasidim.48" },
    6: { special:true, label:"שַׁבַּת וָאֵרָא", zohar:"Zohar, Vaera.7", haftara:"Ezekiel.28.25-29.21", mishna:"Mishnah_Parah.4.1", gemara:"Niddah.17b" },
  },

  // ─── bo ───
  "bo": {
    0: { torah:"Exodus.10.1-6", neviim:"Jeremiah.46.13-18", ketuvim:"Proverbs.13.18-23", mishna:"Mishnah_Peah.6.1", gemara:"Berakhot.6b", zohar:"Zohar, Bo.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.85.1", mussar:"Sefer_Chasidim.49" },
    1: { torah:"Exodus.10.7-10", neviim:"Jeremiah.46.19-22", ketuvim:"Proverbs.13.24-27", mishna:"Mishnah_Shabbat.15.1", gemara:"Shabbat.113a", zohar:"Zohar, Bo.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.86.1", mussar:"Sefer_Chasidim.50" },
    2: { torah:"Exodus.10.11-15", neviim:"Jeremiah.46.23-27", ketuvim:"Proverbs.14.3-7", mishna:"Mishnah_Yevamot.15.1", gemara:"Yevamot.121a", zohar:"Zohar, Bo.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.87.1", mussar:"Sefer_Chasidim.51" },
    3: { torah:"Exodus.10.16-21", neviim:"Jeremiah.46.13-18", ketuvim:"Proverbs.14.8-13", mishna:"Mishnah_Bava_Metzia.5.1", gemara:"Bava_Metzia.59b", zohar:"Zohar, Bo.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.88.1", mussar:"Sefer_Chasidim.52" },
    4: { torah:"Exodus.10.22-26", neviim:"Jeremiah.46.19-23", ketuvim:"Proverbs.14.14-18", mishna:"Mishnah_Menachot.1.1", gemara:"Menachot.11a", zohar:"Zohar, Bo.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.89.1", mussar:"Sefer_Chasidim.53" },
    5: { torah:"Exodus.10.27-13.16", neviim:"Jeremiah.46.13-28", ketuvim:null, mishna:"Mishnah_Makhshirin.2.1", gemara:"Niddah.30a", zohar:"Zohar, Bo.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.90.1", mussar:"Sefer_Chasidim.54" },
    6: { special:true, label:"שַׁבַּת בֹּא", zohar:"Zohar, Bo.7", haftara:"Jeremiah.46.13-28", mishna:"Mishnah_Parah.5.1", gemara:"Niddah.17b" },
  },

  // ─── beshalach ───
  "beshalach": {
    0: { torah:"Exodus.13.17-22", neviim:"Judges.4.4-9", ketuvim:"Proverbs.14.19-24", mishna:"Mishnah_Peah.7.1", gemara:"Berakhot.8a", zohar:"Zohar, Beshalach.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.91.1", mussar:"Sefer_Chasidim.55" },
    1: { torah:"Exodus.14.1-4", neviim:"Judges.4.10-13", ketuvim:"Proverbs.14.25-28", mishna:"Mishnah_Shabbat.16.1", gemara:"Shabbat.122a", zohar:"Zohar, Beshalach.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.92.1", mussar:"Sefer_Chasidim.56" },
    2: { torah:"Exodus.14.5-9", neviim:"Judges.4.14-18", ketuvim:"Proverbs.14.29-33", mishna:"Mishnah_Yevamot.16.1", gemara:"Yevamot.122b", zohar:"Zohar, Beshalach.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.93.1", mussar:"Sefer_Chasidim.57" },
    3: { torah:"Exodus.14.10-15", neviim:"Judges.4.19-24", ketuvim:"Proverbs.14.34-39", mishna:"Mishnah_Bava_Metzia.6.1", gemara:"Bava_Metzia.75b", zohar:"Zohar, Beshalach.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.94.1", mussar:"Sefer_Chasidim.58" },
    4: { torah:"Exodus.14.16-20", neviim:"Judges.5.1-5", ketuvim:"Proverbs.15.5-9", mishna:"Mishnah_Menachot.2.1", gemara:"Menachot.29a", zohar:"Zohar, Beshalach.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.95.1", mussar:"Sefer_Chasidim.59" },
    5: { torah:"Exodus.14.21-17.16", neviim:"Judges.4.4-5.31", ketuvim:null, mishna:"Mishnah_Zavim.2.1", gemara:"Niddah.32a", zohar:"Zohar, Beshalach.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.96.1", mussar:"Sefer_Chasidim.60" },
    6: { special:true, label:"שַׁבַּת בְּשַׁלַּח", zohar:"Zohar, Beshalach.7", haftara:"Judges.4.4-5.31", mishna:"Mishnah_Parah.6.1", gemara:"Niddah.17a" },
  },

  // ─── yitro ───
  "yitro": {
    0: { torah:"Exodus.18.1-6", neviim:"Isaiah.6.1-6", ketuvim:"Proverbs.15.10-15", mishna:"Mishnah_Peah.8.1", gemara:"Berakhot.40a", zohar:"Zohar, Yitro.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.97.1", mussar:"Sefer_Chasidim.61" },
    1: { torah:"Exodus.18.7-10", neviim:"Isaiah.6.7-10", ketuvim:"Proverbs.15.16-19", mishna:"Mishnah_Shabbat.17.1", gemara:"Shabbat.119b", zohar:"Zohar, Yitro.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.98.1", mussar:"Sefer_Chasidim.62" },
    2: { torah:"Exodus.18.11-15", neviim:"Isaiah.6.11-7.1", ketuvim:"Proverbs.15.20-24", mishna:"Mishnah_Ketubot.1.1", gemara:"Ketubot.5a", zohar:"Zohar, Yitro.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.99.1", mussar:"Sefer_Chasidim.63" },
    3: { torah:"Exodus.18.16-21", neviim:"Isaiah.7.2-7", ketuvim:"Proverbs.15.25-30", mishna:"Mishnah_Bava_Metzia.7.1", gemara:"Bava_Metzia.1a", zohar:"Zohar, Yitro.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.100.1", mussar:"Sefer_Chasidim.64" },
    4: { torah:"Exodus.18.22-26", neviim:"Isaiah.9.5-6", ketuvim:"Proverbs.15.31-35", mishna:"Mishnah_Menachot.3.1", gemara:"Menachot.35b", zohar:"Zohar, Yitro.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.101.1", mussar:"Sefer_Chasidim.65" },
    5: { torah:"Exodus.18.27-20.23", neviim:"Isaiah.6.1-7.6", ketuvim:null, mishna:"Mishnah_Yadayim.2.1", gemara:"Niddah.34a", zohar:"Zohar, Yitro.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.102.1", mussar:"Sefer_Chasidim.66" },
    6: { special:true, label:"שַׁבַּת יִתְרוֹ", zohar:"Zohar, Yitro.7", haftara:"Isaiah.6.1-7.6", mishna:"Mishnah_Parah.7.1", gemara:"Niddah.17b" },
  },

  // ─── mishpatim ───
  "mishpatim": {
    0: { torah:"Exodus.21.1-6", neviim:"Jeremiah.34.8-13", ketuvim:"Proverbs.16.3-8", mishna:"Mishnah_Demai.1.1", gemara:"Berakhot.8b", zohar:"Zohar, Mishpatim.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.103.1", mussar:"Sefer_Chasidim.67" },
    1: { torah:"Exodus.21.7-10", neviim:"Jeremiah.34.14-17", ketuvim:"Proverbs.16.9-12", mishna:"Mishnah_Shabbat.18.1", gemara:"Shabbat.127a", zohar:"Zohar, Mishpatim.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.104.1", mussar:"Sefer_Chasidim.68" },
    2: { torah:"Exodus.21.11-15", neviim:"Jeremiah.34.18-22", ketuvim:"Proverbs.16.13-17", mishna:"Mishnah_Ketubot.2.1", gemara:"Ketubot.22a", zohar:"Zohar, Mishpatim.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.105.1", mussar:"Sefer_Chasidim.69" },
    3: { torah:"Exodus.21.16-21", neviim:"Jeremiah.33.25-26", ketuvim:"Proverbs.16.18-23", mishna:"Mishnah_Bava_Metzia.8.1", gemara:"Bava_Metzia.85a", zohar:"Zohar, Mishpatim.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.106.1", mussar:"Sefer_Chasidim.70" },
    4: { torah:"Exodus.21.22-26", neviim:"Jeremiah.34.8-12", ketuvim:"Proverbs.16.24-28", mishna:"Mishnah_Menachot.4.1", gemara:"Menachot.43a", zohar:"Zohar, Mishpatim.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.107.1", mussar:"Sefer_Chasidim.71" },
    5: { torah:"Exodus.21.27-24.18", neviim:"Jeremiah.34.8-22", ketuvim:null, mishna:"Mishnah_Ohalot.2.1", gemara:"Niddah.36a", zohar:"Zohar, Mishpatim.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.108.1", mussar:"Sefer_Chasidim.72" },
    6: { special:true, label:"שַׁבַּת מִשְׁפָּטִים", zohar:"Zohar, Mishpatim.7", haftara:"Jeremiah.34.8-22", mishna:"Mishnah_Parah.8.1", gemara:"Niddah.17a" },
  },

  // ─── terumah ───
  "terumah": {
    0: { torah:"Exodus.25.1-6", neviim:"I_Kings.5.26-6.2", ketuvim:"Proverbs.16.29-34", mishna:"Mishnah_Demai.2.1", gemara:"Berakhot.10b", zohar:"Zohar, Terumah.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.109.1", mussar:"Orchot_Tzadikim.1" },
    1: { torah:"Exodus.25.7-10", neviim:"I_Kings.6.3-6", ketuvim:"Proverbs.17.2-5", mishna:"Mishnah_Shabbat.19.1", gemara:"Shabbat.137b", zohar:"Zohar, Terumah.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.110.1", mussar:"Orchot_Tzadikim.1" },
    2: { torah:"Exodus.25.11-15", neviim:"I_Kings.6.7-11", ketuvim:"Proverbs.17.6-10", mishna:"Mishnah_Ketubot.3.1", gemara:"Ketubot.39b", zohar:"Zohar, Terumah.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.111.1", mussar:"Orchot_Tzadikim.1" },
    3: { torah:"Exodus.25.16-21", neviim:"I_Kings.6.12-13", ketuvim:"Proverbs.17.11-16", mishna:"Mishnah_Bava_Metzia.9.1", gemara:"Bava_Metzia.85a", zohar:"Zohar, Terumah.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.112.1", mussar:"Orchot_Tzadikim.1" },
    4: { torah:"Exodus.25.22-26", neviim:"I_Kings.5.26-6.1", ketuvim:"Proverbs.17.17-21", mishna:"Mishnah_Menachot.5.1", gemara:"Menachot.43b", zohar:"Zohar, Terumah.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.113.1", mussar:"Orchot_Tzadikim.1" },
    5: { torah:"Exodus.25.27-27.19", neviim:"I_Kings.5.26-6.13", ketuvim:null, mishna:"Mishnah_Mikvaot.2.1", gemara:"Niddah.38a", zohar:"Zohar, Terumah.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.114.1", mussar:"Sefer_Chasidim.78" },
    6: { special:true, label:"שַׁבַּת תְּרוּמָה", zohar:"Zohar, Terumah.7", haftara:"I_Kings.5.26-6.13", mishna:"Mishnah_Parah.9.1", gemara:"Niddah.17a", mussar:"Orchot_Tzadikim.1" },
  },

  // ─── tetzaveh ───
  "tetzaveh": {
    0: { torah:"Exodus.27.20-28.4", neviim:"Ezekiel.43.10-15", ketuvim:"Proverbs.17.22-27", mishna:"Mishnah_Demai.3.1", gemara:"Berakhot.12a", zohar:"Zohar, Tetzaveh.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.115.1", mussar:"Orchot_Tzadikim.1" },
    1: { torah:"Exodus.28.5-8", neviim:"Ezekiel.43.16-19", ketuvim:"Proverbs.17.28-31", mishna:"Mishnah_Shabbat.20.1", gemara:"Shabbat.140b", zohar:"Zohar, Tetzaveh.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.116.1", mussar:"Orchot_Tzadikim.1" },
    2: { torah:"Exodus.28.9-13", neviim:"Ezekiel.43.20-24", ketuvim:"Proverbs.18.4-8", mishna:"Mishnah_Ketubot.4.1", gemara:"Ketubot.50a", zohar:"Zohar, Tetzaveh.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.117.1", mussar:"Orchot_Tzadikim.1" },
    3: { torah:"Exodus.28.14-19", neviim:"Ezekiel.43.25-27", ketuvim:"Proverbs.18.9-14", mishna:"Mishnah_Bava_Metzia.10.1", gemara:"Bava_Metzia.107b", zohar:"Zohar, Tetzaveh.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.118.1", mussar:"Orchot_Tzadikim.1" },
    4: { torah:"Exodus.28.20-24", neviim:"Ezekiel.43.10-14", ketuvim:"Proverbs.18.15-19", mishna:"Mishnah_Menachot.6.1", gemara:"Menachot.68a", zohar:"Zohar, Tetzaveh.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.119.1", mussar:"Orchot_Tzadikim.1" },
    5: { torah:"Exodus.28.25-30.10", neviim:"Ezekiel.43.10-27", ketuvim:null, mishna:"Mishnah_Parah.2.1", gemara:"Niddah.40a", zohar:"Zohar, Tetzaveh.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.120.1", mussar:"Sefer_Chasidim.84" },
    6: { special:true, label:"שַׁבַּת תְּצַוֶּה", zohar:"Zohar, Tetzaveh.7", haftara:"Ezekiel.43.10-27", mishna:"Mishnah_Parah.10.1", gemara:"Niddah.17a", mussar:"Orchot_Tzadikim.1" },
  },

  // ─── ki-tisa ───
  "ki-tisa": {
    0: { torah:"Exodus.30.11-16", neviim:"I_Kings.18.1-6", ketuvim:"Proverbs.18.20-25", mishna:"Mishnah_Demai.4.1", gemara:"Berakhot.14b", zohar:"Zohar, Ki Tisa.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.121.1", mussar:"Orchot_Tzadikim.1" },
    1: { torah:"Exodus.30.17-20", neviim:"I_Kings.18.7-10", ketuvim:"Proverbs.19.2-5", mishna:"Mishnah_Shabbat.21.1", gemara:"Shabbat.142b", zohar:"Zohar, Ki Tisa.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.122.1", mussar:"Orchot_Tzadikim.1" },
    2: { torah:"Exodus.30.21-25", neviim:"I_Kings.18.11-15", ketuvim:"Proverbs.19.6-10", mishna:"Mishnah_Ketubot.5.1", gemara:"Ketubot.64b", zohar:"Zohar, Ki Tisa.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.123.1", mussar:"Orchot_Tzadikim.1" },
    3: { torah:"Exodus.30.26-31", neviim:"I_Kings.18.16-21", ketuvim:"Proverbs.19.11-16", mishna:"Mishnah_Bava_Batra.1.1", gemara:"Bava_Batra.9b", zohar:"Zohar, Ki Tisa.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.124.1", mussar:"Orchot_Tzadikim.1" },
    4: { torah:"Exodus.30.32-36", neviim:"I_Kings.18.22-26", ketuvim:"Proverbs.19.17-21", mishna:"Mishnah_Menachot.7.1", gemara:"Menachot.99a", zohar:"Zohar, Ki Tisa.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.125.1", mussar:"Orchot_Tzadikim.1" },
    5: { torah:"Exodus.31.1-34.35", neviim:"I_Kings.18.1-39", ketuvim:null, mishna:"Mishnah_Zavim.3.1", gemara:"Niddah.42a", zohar:"Zohar, Ki Tisa.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.126.1", mussar:"Sefer_Chasidim.90" },
    6: { special:true, label:"שַׁבַּת כִּי תִשָּׂא", zohar:"Zohar, Ki Tisa.7", haftara:"I_Kings.18.1-39", mishna:"Mishnah_Parah.11.1", gemara:"Niddah.89a", mussar:"Orchot_Tzadikim.1" },
  },

  // ─── vayakhel ───
  "vayakhel": {
    0: { torah:"Exodus.35.1-6", neviim:"I_Kings.7.40-45", ketuvim:"Proverbs.19.22-27", mishna:"Mishnah_Demai.5.1", gemara:"Berakhot.15b", zohar:"Zohar, Vayakhel.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.127.1", mussar:"Orchot_Tzadikim.1" },
    1: { torah:"Exodus.35.7-10", neviim:"I_Kings.7.46-49", ketuvim:"Proverbs.19.28-31", mishna:"Mishnah_Shabbat.22.1", gemara:"Shabbat.145a", zohar:"Zohar, Vayakhel.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.128.1", mussar:"Orchot_Tzadikim.1" },
    2: { torah:"Exodus.35.11-15", neviim:"I_Kings.7.50-53", ketuvim:"Proverbs.20.3-7", mishna:"Mishnah_Ketubot.6.1", gemara:"Ketubot.67a", zohar:"Zohar, Vayakhel.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.129.1", mussar:"Orchot_Tzadikim.1" },
    3: { torah:"Exodus.35.16-21", neviim:"I_Kings.7.40-44", ketuvim:"Proverbs.20.8-13", mishna:"Mishnah_Bava_Batra.2.1", gemara:"Bava_Batra.20b", zohar:"Zohar, Vayakhel.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.130.1", mussar:"Orchot_Tzadikim.1" },
    4: { torah:"Exodus.35.22-26", neviim:"I_Kings.7.45-49", ketuvim:"Proverbs.20.14-18", mishna:"Mishnah_Menachot.8.1", gemara:"Menachot.29b", zohar:"Zohar, Vayakhel.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.131.1", mussar:"Orchot_Tzadikim.1" },
    5: { torah:"Exodus.35.27-38.20", neviim:"I_Kings.7.40-50", ketuvim:null, mishna:"Mishnah_Tevul_Yom.2.1", gemara:"Niddah.44a", zohar:"Zohar, Vayakhel.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.132.1", mussar:"Sefer_Chasidim.96" },
    6: { special:true, label:"שַׁבַּת וַיַּקְהֵל", zohar:"Zohar, Vayakhel.7", haftara:"I_Kings.7.40-50", mishna:"Mishnah_Parah.12.1", gemara:"Niddah.19b", mussar:"Orchot_Tzadikim.1" },
  },

  // ─── pekudei ───
  "pekudei": {
    0: { torah:"Exodus.38.21-26", neviim:"I_Kings.7.51-8.2", ketuvim:"Proverbs.20.19-24", mishna:"Mishnah_Demai.6.1", gemara:"Berakhot.20b", zohar:"Zohar, Pekudei.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.133.1", mussar:"Orchot_Tzadikim.1" },
    1: { torah:"Exodus.38.27-30", neviim:"I_Kings.8.3-6", ketuvim:"Proverbs.20.25-28", mishna:"Mishnah_Shabbat.23.1", gemara:"Shabbat.153a", zohar:"Zohar, Pekudei.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.134.1", mussar:"Orchot_Tzadikim.1" },
    2: { torah:"Exodus.39.1-5", neviim:"I_Kings.8.7-11", ketuvim:"Proverbs.20.29-33", mishna:"Mishnah_Ketubot.7.1", gemara:"Ketubot.2a", zohar:"Zohar, Pekudei.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.135.1", mussar:"Orchot_Tzadikim.1" },
    3: { torah:"Exodus.39.6-11", neviim:"I_Kings.8.12-17", ketuvim:"Proverbs.21.4-9", mishna:"Mishnah_Bava_Batra.3.1", gemara:"Bava_Batra.9a", zohar:"Zohar, Pekudei.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.136.1", mussar:"Orchot_Tzadikim.1" },
    4: { torah:"Exodus.39.12-16", neviim:"I_Kings.8.18-21", ketuvim:"Proverbs.21.10-14", mishna:"Mishnah_Menachot.9.1", gemara:"Menachot.44a", zohar:"Zohar, Pekudei.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.137.1", mussar:"Orchot_Tzadikim.1" },
    5: { torah:"Exodus.39.17-40.38", neviim:"I_Kings.7.51-8.21", ketuvim:null, mishna:"Mishnah_Niddah.5.1", gemara:"Niddah.46a", zohar:"Zohar, Pekudei.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.138.1", mussar:"Sefer_Chasidim.102" },
    6: { special:true, label:"שַׁבַּת פְקוּדֵי", zohar:"Zohar, Pekudei.7", haftara:"I_Kings.7.51-8.21", mishna:"Mishnah_Yadayim.1.1", gemara:"Niddah.119b" },
  },

  // ─── vayikra ───
  "vayikra": {
    0: { torah:"Leviticus.1.1-6", neviim:"Isaiah.43.21-44.2", ketuvim:"Proverbs.21.15-20", mishna:"Mishnah_Demai.7.1", gemara:"Berakhot.5a", zohar:"Zohar, Vayikra.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.139.1", mussar:"Orchot_Tzadikim.1" },
    1: { torah:"Leviticus.1.7-10", neviim:"Isaiah.44.3-6", ketuvim:"Proverbs.21.21-24", mishna:"Mishnah_Shabbat.24.1", gemara:"Shabbat.155b", zohar:"Zohar, Vayikra.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.140.1", mussar:"Orchot_Tzadikim.1" },
    2: { torah:"Leviticus.1.11-15", neviim:"Isaiah.44.7-11", ketuvim:"Proverbs.21.25-29", mishna:"Mishnah_Ketubot.8.1", gemara:"Ketubot.82b", zohar:"Zohar, Vayikra.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.141.1", mussar:"Orchot_Tzadikim.1" },
    3: { torah:"Leviticus.1.16-2.4", neviim:"Isaiah.44.12-17", ketuvim:"Proverbs.21.30-35", mishna:"Mishnah_Bava_Batra.4.1", gemara:"Bava_Batra.57b", zohar:"Zohar, Vayikra.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.142.1", mussar:"Orchot_Tzadikim.1" },
    4: { torah:"Leviticus.2.5-9", neviim:"Isaiah.44.18-22", ketuvim:"Proverbs.22.5-9", mishna:"Mishnah_Menachot.10.1", gemara:"Menachot.99b", zohar:"Zohar, Vayikra.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.143.1", mussar:"Orchot_Tzadikim.1" },
    5: { torah:"Leviticus.2.10-5.26", neviim:"Isaiah.43.21-44.23", ketuvim:null, mishna:"Mishnah_Uktzin.2.1", gemara:"Niddah.48a", zohar:"Zohar, Vayikra.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.144.1", mussar:"Sefer_Chasidim.108" },
    6: { special:true, label:"שַׁבַּת וַיִּקְרָא", zohar:"Zohar, Vayikra.7", haftara:"Isaiah.43.21-44.23", mishna:"Mishnah_Yadayim.2.1", gemara:"Niddah.20a", mussar:"Orchot_Tzadikim.1" },
  },

  // ─── tzav ───
  "tzav": {
    0: { torah:"Leviticus.6.1-6", neviim:"Jeremiah.7.21-26", ketuvim:"Proverbs.22.10-15", mishna:"Mishnah_Kilayim.1.1", gemara:"Berakhot.23a", zohar:"Zohar, Tzav.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.145.1", mussar:"Orchot_Tzadikim.1" },
    1: { torah:"Leviticus.6.7-10", neviim:"Jeremiah.7.27-30", ketuvim:"Proverbs.22.16-19", mishna:"Mishnah_Eruvin.1.1", gemara:"Eruvin.17a", zohar:"Zohar, Tzav.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.146.1", mussar:"Orchot_Tzadikim.1" },
    2: { torah:"Leviticus.6.11-15", neviim:"Jeremiah.7.31-8.1", ketuvim:"Proverbs.22.20-24", mishna:"Mishnah_Ketubot.9.1", gemara:"Ketubot.86a", zohar:"Zohar, Tzav.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.147.1", mussar:"Orchot_Tzadikim.1" },
    3: { torah:"Leviticus.6.16-21", neviim:"Jeremiah.8.2-5", ketuvim:"Proverbs.22.25-30", mishna:"Mishnah_Bava_Batra.5.1", gemara:"Bava_Batra.75b", zohar:"Zohar, Tzav.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.148.1", mussar:"Orchot_Tzadikim.1" },
    4: { torah:"Leviticus.6.22-26", neviim:"Jeremiah.9.22-23", ketuvim:"Proverbs.23.2-6", mishna:"Mishnah_Menachot.11.1", gemara:"Menachot.99b", zohar:"Zohar, Tzav.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.149.1", mussar:"Orchot_Tzadikim.1" },
    5: { torah:"Leviticus.6.27-8.36", neviim:"Jeremiah.7.21-8.3", ketuvim:null, mishna:"Mishnah_Yadayim.3.1", gemara:"Niddah.50a", zohar:"Zohar, Tzav.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.150.1", mussar:"Sefer_Chasidim.114" },
    6: { special:true, label:"שַׁבַּת צַו", zohar:"Zohar, Tzav.7", haftara:"Jeremiah.7.21-8.3", mishna:"Mishnah_Yadayim.3.1", gemara:"Niddah.20a", mussar:"Orchot_Tzadikim.1" },
  },

  // ─── shmini ───
  "shmini": {
    0: { torah:"Leviticus.9.1-6", neviim:"II_Samuel.6.1-6", ketuvim:"Proverbs.23.7-12", mishna:"Mishnah_Kilayim.2.1", gemara:"Berakhot.24a", zohar:"Zohar, Shmini.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.151.1", mussar:"Orchot_Tzadikim.1" },
    1: { torah:"Leviticus.9.7-10", neviim:"II_Samuel.6.7-10", ketuvim:"Proverbs.23.13-16", mishna:"Mishnah_Eruvin.2.1", gemara:"Eruvin.21b", zohar:"Zohar, Shmini.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.152.1", mussar:"Orchot_Tzadikim.1" },
    2: { torah:"Leviticus.9.11-15", neviim:"II_Samuel.6.11-15", ketuvim:"Proverbs.23.17-21", mishna:"Mishnah_Ketubot.10.1", gemara:"Ketubot.50a", zohar:"Zohar, Shmini.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.153.1", mussar:"Orchot_Tzadikim.1" },
    3: { torah:"Leviticus.9.16-21", neviim:"II_Samuel.6.16-21", ketuvim:"Proverbs.23.22-27", mishna:"Mishnah_Bava_Batra.6.1", gemara:"Bava_Batra.98a", zohar:"Zohar, Shmini.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.154.1", mussar:"Orchot_Tzadikim.1" },
    4: { torah:"Leviticus.9.22-10.2", neviim:"II_Samuel.6.22-7.3", ketuvim:"Proverbs.23.28-32", mishna:"Mishnah_Menachot.12.1", gemara:"Menachot.110a", zohar:"Zohar, Shmini.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.155.1", mussar:"Orchot_Tzadikim.1" },
    5: { torah:"Leviticus.10.3-11.47", neviim:"II_Samuel.6.1-7.17", ketuvim:null, mishna:"Mishnah_Ohalot.3.1", gemara:"Niddah.52a", zohar:"Zohar, Shmini.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.156.1", mussar:"Sefer_Chasidim.120" },
    6: { special:true, label:"שַׁבַּת שְׁמִינִי", zohar:"Zohar, Shmini.7", haftara:"II_Samuel.6.1-7.17", mishna:"Mishnah_Yadayim.4.1", gemara:"Niddah.20a", mussar:"Orchot_Tzadikim.1" },
  },

  // ─── tazria ───
  "tazria": {
    0: { torah:"Leviticus.12.1-6", neviim:"II_Kings.4.42-5.2", ketuvim:"Proverbs.23.33-38", mishna:"Mishnah_Kilayim.3.1", gemara:"Berakhot.25b", zohar:"Zohar, Tazria.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.157.1", mussar:"Shaarei_Teshuvah.1" },
    1: { torah:"Leviticus.12.7-13.3", neviim:"II_Kings.5.3-6", ketuvim:"Proverbs.24.4-7", mishna:"Mishnah_Eruvin.3.1", gemara:"Eruvin.39b", zohar:"Zohar, Tazria.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.158.1", mussar:"Shaarei_Teshuvah.1" },
    2: { torah:"Leviticus.13.4-8", neviim:"II_Kings.5.7-11", ketuvim:"Proverbs.24.8-12", mishna:"Mishnah_Ketubot.11.1", gemara:"Ketubot.95b", zohar:"Zohar, Tazria.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.159.1", mussar:"Shaarei_Teshuvah.1" },
    3: { torah:"Leviticus.13.9-14", neviim:"II_Kings.5.12-17", ketuvim:"Proverbs.24.13-18", mishna:"Mishnah_Bava_Batra.7.1", gemara:"Bava_Batra.107b", zohar:"Zohar, Tazria.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.160.1", mussar:"Shaarei_Teshuvah.1" },
    4: { torah:"Leviticus.13.15-19", neviim:"II_Kings.5.18-19", ketuvim:"Proverbs.24.19-23", mishna:"Mishnah_Menachot.13.1", gemara:"Menachot.110a", zohar:"Zohar, Tazria.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.161.1", mussar:"Shaarei_Teshuvah.1" },
    5: { torah:"Leviticus.13.20-13.59", neviim:"II_Kings.4.42-5.19", ketuvim:null, mishna:"Mishnah_Negaim.3.1", gemara:"Niddah.54a", zohar:"Zohar, Tazria.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.162.1", mussar:"Sefer_Chasidim.126" },
    6: { special:true, label:"שַׁבַּת תַּזְרִיעַ", zohar:"Zohar, Tazria.7", haftara:"II_Kings.4.42-5.19", mishna:"Mishnah_Ohalot.1.1", gemara:"Niddah.20a", mussar:"Shaarei_Teshuvah.1" },
  },

  // ─── metzora ───
  "metzora": {
    0: { torah:"Leviticus.14.1-6", neviim:"II_Kings.7.3-8", ketuvim:"Proverbs.24.24-29", mishna:"Mishnah_Kilayim.4.1", gemara:"Berakhot.26a", zohar:"Zohar, Metzora.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.163.1", mussar:"Shaarei_Teshuvah.1" },
    1: { torah:"Leviticus.14.7-10", neviim:"II_Kings.7.9-12", ketuvim:"Proverbs.24.30-33", mishna:"Mishnah_Eruvin.4.1", gemara:"Eruvin.52b", zohar:"Zohar, Metzora.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.164.1", mussar:"Shaarei_Teshuvah.1" },
    2: { torah:"Leviticus.14.11-15", neviim:"II_Kings.7.13-16", ketuvim:"Proverbs.24.34-38", mishna:"Mishnah_Ketubot.12.1", gemara:"Ketubot.102b", zohar:"Zohar, Metzora.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.165.1", mussar:"Shaarei_Teshuvah.1" },
    3: { torah:"Leviticus.14.16-21", neviim:"II_Kings.7.17-20", ketuvim:"Proverbs.25.5-10", mishna:"Mishnah_Bava_Batra.8.1", gemara:"Bava_Batra.115a", zohar:"Zohar, Metzora.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.166.1", mussar:"Shaarei_Teshuvah.1" },
    4: { torah:"Leviticus.14.22-26", neviim:"II_Kings.7.3-7", ketuvim:"Proverbs.25.11-15", mishna:"Mishnah_Chullin.1.1", gemara:"Chullin.26b", zohar:"Zohar, Metzora.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.167.1", mussar:"Shaarei_Teshuvah.1" },
    5: { torah:"Leviticus.14.27-15.33", neviim:"II_Kings.7.3-20", ketuvim:null, mishna:"Mishnah_Parah.3.1", gemara:"Niddah.56a", zohar:"Zohar, Metzora.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.168.1", mussar:"Sefer_Chasidim.132" },
    6: { special:true, label:"שַׁבַּת מְצֹרָע", zohar:"Zohar, Metzora.7", haftara:"II_Kings.7.3-20", mishna:"Mishnah_Ohalot.2.1", gemara:"Niddah.20a", mussar:"Shaarei_Teshuvah.1" },
  },

  // ─── achrei-mot ───
  "achrei-mot": {
    0: { torah:"Leviticus.16.1-6", neviim:"Ezekiel.22.1-6", ketuvim:"Proverbs.25.16-21", mishna:"Mishnah_Kilayim.5.1", gemara:"Berakhot.26b", zohar:"Zohar, Achrei Mot.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.169.1", mussar:"Shaarei_Teshuvah.1" },
    1: { torah:"Leviticus.16.7-10", neviim:"Ezekiel.22.7-10", ketuvim:"Proverbs.25.22-25", mishna:"Mishnah_Eruvin.5.1", gemara:"Eruvin.53b", zohar:"Zohar, Achrei Mot.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.170.1", mussar:"Shaarei_Teshuvah.1" },
    2: { torah:"Leviticus.16.11-15", neviim:"Ezekiel.22.11-15", ketuvim:"Proverbs.25.26-30", mishna:"Mishnah_Ketubot.13.1", gemara:"Ketubot.110b", zohar:"Zohar, Achrei Mot.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.171.1", mussar:"Shaarei_Teshuvah.1" },
    3: { torah:"Leviticus.16.16-21", neviim:"Ezekiel.22.16-19", ketuvim:"Proverbs.26.3-8", mishna:"Mishnah_Bava_Batra.9.1", gemara:"Bava_Batra.144a", zohar:"Zohar, Achrei Mot.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.172.1", mussar:"Shaarei_Teshuvah.1" },
    4: { torah:"Leviticus.16.22-26", neviim:"Ezekiel.22.1-5", ketuvim:"Proverbs.26.9-13", mishna:"Mishnah_Chullin.2.1", gemara:"Chullin.44b", zohar:"Zohar, Achrei Mot.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.173.1", mussar:"Shaarei_Teshuvah.1" },
    5: { torah:"Leviticus.16.27-18.30", neviim:"Ezekiel.22.1-19", ketuvim:null, mishna:"Mishnah_Mikvaot.3.1", gemara:"Niddah.58a", zohar:"Zohar, Achrei Mot.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.174.1", mussar:"Sefer_Chasidim.138" },
    6: { special:true, label:"שַׁבַּת אַחֲרֵי מוֹת", zohar:"Zohar, Achrei Mot.7", haftara:"Ezekiel.22.1-19", mishna:"Mishnah_Ohalot.3.1", gemara:"Niddah.2a", mussar:"Shaarei_Teshuvah.1" },
  },

  // ─── kedoshim ───
  "kedoshim": {
    0: { torah:"Leviticus.19.1-6", neviim:"Ezekiel.20.2-7", ketuvim:"Proverbs.26.14-19", mishna:"Mishnah_Kilayim.6.1", gemara:"Berakhot.27a", zohar:"Zohar, Kedoshim.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.175.1", mussar:"Shaarei_Teshuvah.1" },
    1: { torah:"Leviticus.19.7-10", neviim:"Ezekiel.20.8-11", ketuvim:"Proverbs.26.20-23", mishna:"Mishnah_Eruvin.6.1", gemara:"Eruvin.65a", zohar:"Zohar, Kedoshim.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.176.1", mussar:"Shaarei_Teshuvah.1" },
    2: { torah:"Leviticus.19.11-15", neviim:"Ezekiel.20.12-16", ketuvim:"Proverbs.26.24-28", mishna:"Mishnah_Kiddushin.1.1", gemara:"Kiddushin.29a", zohar:"Zohar, Kedoshim.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.177.1", mussar:"Shaarei_Teshuvah.1" },
    3: { torah:"Leviticus.19.16-21", neviim:"Ezekiel.20.17-20", ketuvim:"Proverbs.27.1-6", mishna:"Mishnah_Bava_Batra.10.1", gemara:"Bava_Batra.164b", zohar:"Zohar, Kedoshim.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.178.1", mussar:"Shaarei_Teshuvah.1" },
    4: { torah:"Leviticus.19.22-26", neviim:"Ezekiel.20.2-6", ketuvim:"Proverbs.27.7-11", mishna:"Mishnah_Chullin.3.1", gemara:"Chullin.84a", zohar:"Zohar, Kedoshim.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.179.1", mussar:"Shaarei_Teshuvah.1" },
    5: { torah:"Leviticus.19.27-20.27", neviim:"Ezekiel.20.2-20", ketuvim:null, mishna:"Mishnah_Zavim.4.1", gemara:"Niddah.60a", zohar:"Zohar, Kedoshim.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.180.1", mussar:"Sefer_Chasidim.144" },
    6: { special:true, label:"שַׁבַּת קְדֹשִׁים", zohar:"Zohar, Kedoshim.7", haftara:"Ezekiel.20.2-20", mishna:"Mishnah_Ohalot.4.1", gemara:"Niddah.20b", mussar:"Shaarei_Teshuvah.1" },
  },

  // ─── emor ───
  "emor": {
    0: { torah:"Leviticus.21.1-6", neviim:"Ezekiel.44.15-20", ketuvim:"Proverbs.27.12-17", mishna:"Mishnah_Kilayim.7.1", gemara:"Berakhot.31a", zohar:"Zohar, Emor.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.181.1", mussar:"Shaarei_Teshuvah.1" },
    1: { torah:"Leviticus.21.7-10", neviim:"Ezekiel.44.21-24", ketuvim:"Proverbs.27.18-21", mishna:"Mishnah_Eruvin.7.1", gemara:"Eruvin.82a", zohar:"Zohar, Emor.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.182.1", mussar:"Shaarei_Teshuvah.1" },
    2: { torah:"Leviticus.21.11-15", neviim:"Ezekiel.44.25-28", ketuvim:"Proverbs.27.22-26", mishna:"Mishnah_Kiddushin.2.1", gemara:"Kiddushin.39b", zohar:"Zohar, Emor.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.183.1", mussar:"Shaarei_Teshuvah.1" },
    3: { torah:"Leviticus.21.16-21", neviim:"Ezekiel.44.29-31", ketuvim:"Proverbs.27.27-32", mishna:"Mishnah_Sanhedrin.1.1", gemara:"Sanhedrin.7a", zohar:"Zohar, Emor.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.184.1", mussar:"Sefer_Chasidim.1" },
    4: { torah:"Leviticus.21.22-22.3", neviim:"Ezekiel.44.15-19", ketuvim:"Proverbs.28.6-10", mishna:"Mishnah_Chullin.4.1", gemara:"Chullin.84a", zohar:"Zohar, Emor.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.185.1", mussar:"Sefer_Chasidim.1" },
    5: { torah:"Leviticus.22.4-24.23", neviim:"Ezekiel.44.15-31", ketuvim:null, mishna:"Mishnah_Negaim.4.1", gemara:"Niddah.62a", zohar:"Zohar, Emor.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.186.1", mussar:"Sefer_Chasidim.150" },
    6: { special:true, label:"שַׁבַּת אֱמֹר", zohar:"Zohar, Emor.7", haftara:"Ezekiel.44.15-31", mishna:"Mishnah_Ohalot.5.1", gemara:"Niddah.20b", mussar:"Sefer_Chasidim.1" },
  },

  // ─── behar ───
  "behar": {
    0: { torah:"Leviticus.25.1-6", neviim:"Jeremiah.32.6-11", ketuvim:"Proverbs.28.11-16", mishna:"Mishnah_Kilayim.8.1", gemara:"Berakhot.32a", zohar:"Zohar, Behar.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.187.1", mussar:"Sefer_Chasidim.1" },
    1: { torah:"Leviticus.25.7-10", neviim:"Jeremiah.32.12-15", ketuvim:"Proverbs.28.17-20", mishna:"Mishnah_Eruvin.8.1", gemara:"Eruvin.21b", zohar:"Zohar, Behar.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.188.1", mussar:"Sefer_Chasidim.1" },
    2: { torah:"Leviticus.25.11-15", neviim:"Jeremiah.32.16-20", ketuvim:"Proverbs.28.21-25", mishna:"Mishnah_Kiddushin.3.1", gemara:"Kiddushin.70a", zohar:"Zohar, Behar.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.189.1", mussar:"Sefer_Chasidim.1" },
    3: { torah:"Leviticus.25.16-21", neviim:"Jeremiah.32.21-26", ketuvim:"Proverbs.28.26-31", mishna:"Mishnah_Sanhedrin.2.1", gemara:"Sanhedrin.21b", zohar:"Zohar, Behar.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.190.1", mussar:"Sefer_Chasidim.1" },
    4: { torah:"Leviticus.25.22-26", neviim:"Jeremiah.32.27-31", ketuvim:"Proverbs.29.4-8", mishna:"Mishnah_Chullin.5.1", gemara:"Chullin.60b", zohar:"Zohar, Behar.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.191.1", mussar:"Sefer_Chasidim.1" },
    5: { torah:"Leviticus.25.27-26.2", neviim:"Jeremiah.32.6-27", ketuvim:null, mishna:"Mishnah_Uktzin.3.1", gemara:"Niddah.63b", zohar:"Zohar, Behar.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.192.1", mussar:"Sefer_Chasidim.156" },
    6: { special:true, label:"שַׁבַּת בְּהַר", zohar:"Zohar, Behar.7", haftara:"Jeremiah.32.6-27", mishna:"Mishnah_Ohalot.6.1", gemara:"Niddah.20b", mussar:"Sefer_Chasidim.1" },
  },

  // ─── bechukotai ───
  "bechukotai": {
    0: { torah:"Leviticus.26.3-8", neviim:"Jeremiah.16.19-17.1", ketuvim:"Proverbs.29.9-14", mishna:"Mishnah_Kilayim.9.1", gemara:"Berakhot.32b", zohar:"Zohar, Bechukotai.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.193.1", mussar:"Sefer_Chasidim.1" },
    1: { torah:"Leviticus.26.9-12", neviim:"Jeremiah.17.2-5", ketuvim:"Proverbs.29.15-18", mishna:"Mishnah_Eruvin.9.1", gemara:"Eruvin.100b", zohar:"Zohar, Bechukotai.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.194.1", mussar:"Sefer_Chasidim.1" },
    2: { torah:"Leviticus.26.13-17", neviim:"Jeremiah.17.6-10", ketuvim:"Proverbs.29.19-23", mishna:"Mishnah_Kiddushin.4.1", gemara:"Kiddushin.81a", zohar:"Zohar, Bechukotai.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.195.1", mussar:"Sefer_Chasidim.1" },
    3: { torah:"Leviticus.26.18-23", neviim:"Jeremiah.17.11-14", ketuvim:"Proverbs.29.24-29", mishna:"Mishnah_Sanhedrin.3.1", gemara:"Sanhedrin.24a", zohar:"Zohar, Bechukotai.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.196.1", mussar:"Sefer_Chasidim.1" },
    4: { torah:"Leviticus.26.24-28", neviim:"Jeremiah.16.19-17.1", ketuvim:"Proverbs.30.3-7", mishna:"Mishnah_Chullin.6.1", gemara:"Chullin.89a", zohar:"Zohar, Bechukotai.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.197.1", mussar:"Sefer_Chasidim.1" },
    5: { torah:"Leviticus.26.29-27.34", neviim:"Jeremiah.16.19-17.14", ketuvim:null, mishna:"Mishnah_Niddah.6.1", gemara:"Niddah.63b", zohar:"Zohar, Bechukotai.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.198.1", mussar:"Sefer_Chasidim.162" },
    6: { special:true, label:"שַׁבַּת בְּחֻקֹּתַי", zohar:"Zohar, Bechukotai.7", haftara:"Jeremiah.16.19-17.14", mishna:"Mishnah_Ohalot.7.1", gemara:"Niddah.20b" },
  },

  // ─── bamidbar ───
  "bamidbar": {
    0: { torah:"Numbers.1.1-6", neviim:"Hosea.2.1-6", ketuvim:"Proverbs.30.8-13", mishna:"Mishnah_Sheviit.1.1", gemara:"Berakhot.32b", zohar:"Zohar, Bamidbar.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.199.1", mussar:"Sefer_Chasidim.163" },
    1: { torah:"Numbers.1.7-10", neviim:"Hosea.2.7-10", ketuvim:"Proverbs.30.14-17", mishna:"Mishnah_Eruvin.10.1", gemara:"Eruvin.102b", zohar:"Zohar, Bamidbar.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.200.1", mussar:"Sefer_Chasidim.1" },
    2: { torah:"Numbers.1.11-15", neviim:"Hosea.2.11-15", ketuvim:"Proverbs.30.18-22", mishna:"Mishnah_Gittin.1.1", gemara:"Gittin.6b", zohar:"Zohar, Bamidbar.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.201.1", mussar:"Sefer_Chasidim.1" },
    3: { torah:"Numbers.1.16-21", neviim:"Hosea.2.16-19", ketuvim:"Proverbs.30.23-28", mishna:"Mishnah_Sanhedrin.4.1", gemara:"Sanhedrin.37a", zohar:"Zohar, Bamidbar.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.202.1", mussar:"Sefer_Chasidim.1" },
    4: { torah:"Numbers.1.22-26", neviim:"Hosea.2.20-22", ketuvim:"Proverbs.30.29-33", mishna:"Mishnah_Chullin.7.1", gemara:"Chullin.91a", zohar:"Zohar, Bamidbar.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.203.1", mussar:"Sefer_Chasidim.1" },
    5: { torah:"Numbers.1.27-4.20", neviim:"Hosea.2.1-22", ketuvim:null, mishna:"Mishnah_Ohalot.4.1", gemara:"Niddah.63b", zohar:"Zohar, Bamidbar.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.204.1", mussar:"Sefer_Chasidim.168" },
    6: { special:true, label:"שַׁבַּת בְּמִדְבַּר", zohar:"Zohar, Bamidbar.7", haftara:"Hosea.2.1-22", mishna:"Mishnah_Ohalot.8.1", gemara:"Niddah.20b" },
  },

  // ─── nasso ───
  "nasso": {
    0: { torah:"Numbers.4.21-26", neviim:"Judges.13.2-7", ketuvim:"Proverbs.31.1-6", mishna:"Mishnah_Sheviit.2.1", gemara:"Berakhot.33a", zohar:"Zohar, Nasso.1", halacha:"Mishneh_Torah,_Prayer_and_the_Priestly_Blessing.6.1", mussar:"Sefer_Chasidim.59" },
    1: { torah:"Numbers.4.27-30", neviim:"Judges.13.8-11", ketuvim:"Proverbs.31.7-10", mishna:"Mishnah_Pesachim.1.1", gemara:"Pesachim.7b", zohar:"Zohar, Nasso.2", halacha:"Mishneh_Torah,_Prayer_and_the_Priestly_Blessing.6.3", mussar:"Sefer_Chasidim.59" },
    2: { torah:"Numbers.4.31-35", neviim:"Judges.13.12-16", ketuvim:"Proverbs.31.11-15", mishna:"Mishnah_Gittin.2.1", gemara:"Gittin.23a", zohar:"Zohar, Nasso.3", halacha:"Mishneh_Torah,_Prayer_and_the_Priestly_Blessing.6.5", mussar:"Sefer_Chasidim.1" },
    3: { torah:"Numbers.4.36-41", neviim:"Judges.13.17-22", ketuvim:"Proverbs.31.16-21", mishna:"Mishnah_Sanhedrin.5.1", gemara:"Sanhedrin.42a", zohar:"Zohar, Nasso.4", halacha:"Mishneh_Torah,_Prayer_and_the_Priestly_Blessing.6.7", mussar:"Sefer_Chasidim.1" },
    4: { torah:"Numbers.4.42-46", neviim:"Judges.13.23-25", ketuvim:"Proverbs.31.22-26", mishna:"Mishnah_Chullin.8.1", gemara:"Chullin.105a", zohar:"Zohar, Nasso.5", halacha:"Mishneh_Torah,_Prayer_and_the_Priestly_Blessing.7.1", mussar:"Sefer_Chasidim.1" },
    5: { torah:"Numbers.4.47-7.89", neviim:"Judges.13.2-25", ketuvim:null, mishna:"Mishnah_Sheviit.6.1", gemara:"Berakhot.35b", zohar:"Zohar, Nasso.6", halacha:"Mishneh_Torah,_Prayer_and_the_Priestly_Blessing.7.3", mussar:"Sefer_Chasidim.64" },
    6: { special:true, label:"שַׁבַּת נָשֹׂא", zohar:"Zohar, Nasso.7", haftara:"Judges.13.2-25", mishna:"Mishnah_Ohalot.9.1", gemara:"Niddah.21b", mussar:"Sefer_Chasidim.63" },
  },

  // ─── behaalotcha ───
  "behaalotcha": {
    0: { torah:"Numbers.8.1-6", neviim:"Zechariah.2.14-3.2", ketuvim:"Psalms.1.1-6", mishna:"Mishnah_Sheviit.3.1", gemara:"Berakhot.34a", zohar:"Zohar, Beha'alotcha.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.205.1", mussar:"Sefer_Chasidim.74" },
    1: { torah:"Numbers.8.7-10", neviim:"Zechariah.3.3-6", ketuvim:"Psalms.42.1-4", mishna:"Mishnah_Pesachim.2.1", gemara:"Pesachim.30b", zohar:"Zohar, Beha'alotcha.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.206.1", mussar:"Sefer_Chasidim.76" },
    2: { torah:"Numbers.8.11-15", neviim:"Zechariah.3.7-4.1", ketuvim:"Psalms.73.1-5", mishna:"Mishnah_Gittin.3.1", gemara:"Gittin.31b", zohar:"Zohar, Beha'alotcha.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.207.1", mussar:"Shaarei_Teshuvah.1" },
    3: { torah:"Numbers.8.16-21", neviim:"Zechariah.4.2-5", ketuvim:"Psalms.90.1-6", mishna:"Mishnah_Sanhedrin.6.1", gemara:"Sanhedrin.43b", zohar:"Zohar, Beha'alotcha.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.208.1", mussar:"Shaarei_Teshuvah.1" },
    4: { torah:"Numbers.8.22-26", neviim:"Zechariah.4.6-7", ketuvim:"Psalms.107.1-5", mishna:"Mishnah_Chullin.9.1", gemara:"Chullin.105a", zohar:"Zohar, Beha'alotcha.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.209.1", mussar:"Shaarei_Teshuvah.1" },
    5: { torah:"Numbers.9.1-12.16", neviim:"Zechariah.2.14-4.7", ketuvim:null, mishna:"Mishnah_Makhshirin.3.1", gemara:"Niddah.64a", zohar:"Zohar, Beha'alotcha.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.210.1", mussar:"Sefer_Chasidim.174" },
    6: { special:true, label:"שַׁבַּת בְּהַעֲלֹתְךָ", zohar:"Zohar, Beha'alotcha.7", haftara:"Zechariah.2.14-4.7", mishna:"Mishnah_Ohalot.10.1", gemara:"Niddah.21b", mussar:"Shaarei_Teshuvah.1" },
  },

  // ─── shlach ───
  "shlach": {
    0: { torah:"Numbers.13.1-6", neviim:"Joshua.2.1-6", ketuvim:"Psalms.2.1-6", mishna:"Mishnah_Sheviit.4.1", gemara:"Berakhot.34a", zohar:"Zohar, Sh'lach.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.211.1", mussar:"Shaarei_Teshuvah.1" },
    1: { torah:"Numbers.13.7-10", neviim:"Joshua.2.7-10", ketuvim:"Psalms.42.5-8", mishna:"Mishnah_Pesachim.3.1", gemara:"Pesachim.49a", zohar:"Zohar, Sh'lach.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.212.1", mussar:"Shaarei_Teshuvah.1" },
    2: { torah:"Numbers.13.11-15", neviim:"Joshua.2.11-15", ketuvim:"Psalms.73.6-10", mishna:"Mishnah_Gittin.4.1", gemara:"Gittin.38a", zohar:"Zohar, Sh'lach.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.213.1", mussar:"Shaarei_Teshuvah.1" },
    3: { torah:"Numbers.13.16-21", neviim:"Joshua.2.16-19", ketuvim:"Psalms.90.7-12", mishna:"Mishnah_Sanhedrin.7.1", gemara:"Sanhedrin.58b", zohar:"Zohar, Sh'lach.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.214.1", mussar:"Shaarei_Teshuvah.1" },
    4: { torah:"Numbers.13.22-26", neviim:"Joshua.2.20-24", ketuvim:"Psalms.107.6-10", mishna:"Mishnah_Chullin.10.1", gemara:"Chullin.133a", zohar:"Zohar, Sh'lach.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.215.1", mussar:"Sefer_Chasidim.1" },
    5: { torah:"Numbers.13.27-15.41", neviim:"Joshua.2.1-24", ketuvim:null, mishna:"Mishnah_Parah.4.1", gemara:"Niddah.66a", zohar:"Zohar, Sh'lach.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.216.1", mussar:"Sefer_Chasidim.180" },
    6: { special:true, label:"שַׁבַּת שְׁלַח-לְךָ", zohar:"Zohar, Sh'lach.7", haftara:"Joshua.2.1-24", mishna:"Mishnah_Ohalot.11.1", gemara:"Niddah.22a", mussar:"Sefer_Chasidim.80" },
  },

  // ─── korach ───
  "korach": {
    0: { torah:"Numbers.16.1-6", neviim:"I_Samuel.11.14-12.2", ketuvim:"Psalms.2.7-12", mishna:"Mishnah_Sheviit.5.1", gemara:"Berakhot.34a", zohar:"Zohar, Korach.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.217.1", mussar:"Sefer_Chasidim.1" },
    1: { torah:"Numbers.16.7-10", neviim:"I_Samuel.12.3-6", ketuvim:"Psalms.42.9-12", mishna:"Mishnah_Pesachim.4.1", gemara:"Pesachim.50b", zohar:"Zohar, Korach.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.218.1", mussar:"Sefer_Chasidim.1" },
    2: { torah:"Numbers.16.11-15", neviim:"I_Samuel.12.7-11", ketuvim:"Psalms.73.11-15", mishna:"Mishnah_Gittin.5.1", gemara:"Gittin.59b", zohar:"Zohar, Korach.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.219.1", mussar:"Sefer_Chasidim.86" },
    3: { torah:"Numbers.16.16-21", neviim:"I_Samuel.12.12-16", ketuvim:"Psalms.90.13-18", mishna:"Mishnah_Sanhedrin.8.1", gemara:"Sanhedrin.70a", zohar:"Zohar, Korach.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.220.1", mussar:"Sefer_Chasidim.1" },
    4: { torah:"Numbers.16.22-26", neviim:"I_Samuel.12.17-22", ketuvim:"Psalms.107.11-15", mishna:"Mishnah_Chullin.11.1", gemara:"Chullin.138a", zohar:"Zohar, Korach.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.221.1", mussar:"Sefer_Chasidim.1" },
    5: { torah:"Numbers.16.27-18.32", neviim:"I_Samuel.11.14-12.22", ketuvim:null, mishna:"Mishnah_Zavim.5.1", gemara:"Niddah.68a", zohar:"Zohar, Korach.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.222.1", mussar:"Sefer_Chasidim.186" },
    6: { special:true, label:"שַׁבַּת קֹרַח", zohar:"Zohar, Korach.7", haftara:"I_Samuel.11.14-12.22", mishna:"Mishnah_Ohalot.12.1", gemara:"Niddah.22a", mussar:"Sefer_Chasidim.94" },
  },

  // ─── chukat ───
  "chukat": {
    0: { torah:"Numbers.19.1-6", neviim:"Judges.11.1-6", ketuvim:"Psalms.3.1-6", mishna:"Mishnah_Sheviit.6.1", gemara:"Berakhot.35b", zohar:"Zohar, Chukat.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.223.1", mussar:"Sefer_Chasidim.1" },
    1: { torah:"Numbers.19.7-10", neviim:"Judges.11.7-10", ketuvim:"Psalms.43.1-4", mishna:"Mishnah_Pesachim.5.1", gemara:"Pesachim.64b", zohar:"Zohar, Chukat.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.224.1", mussar:"Sefer_Chasidim.1" },
    2: { torah:"Numbers.19.11-15", neviim:"Judges.11.11-15", ketuvim:"Psalms.73.16-20", mishna:"Mishnah_Gittin.6.1", gemara:"Gittin.64b", zohar:"Zohar, Chukat.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.225.1", mussar:"Sefer_Chasidim.102" },
    3: { torah:"Numbers.19.16-21", neviim:"Judges.11.16-21", ketuvim:"Psalms.91.2-7", mishna:"Mishnah_Sanhedrin.9.1", gemara:"Sanhedrin.81a", zohar:"Zohar, Chukat.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.226.1", mussar:"Sefer_Chasidim.105" },
    4: { torah:"Numbers.19.22-20.4", neviim:"Judges.11.22-26", ketuvim:"Psalms.107.16-20", mishna:"Mishnah_Chullin.12.1", gemara:"Chullin.142b", zohar:"Zohar, Chukat.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.227.1", mussar:"Sefer_Chasidim.1" },
    5: { torah:"Numbers.20.5-22.1", neviim:"Judges.11.1-33", ketuvim:null, mishna:"Mishnah_Tevul_Yom.3.1", gemara:"Niddah.70a", zohar:"Zohar, Chukat.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.228.1", mussar:"Sefer_Chasidim.192" },
    6: { special:true, label:"שַׁבַּת חֻקַּת", zohar:"Zohar, Chukat.7", haftara:"Judges.11.1-33", mishna:"Mishnah_Ohalot.13.1", gemara:"Niddah.23a", mussar:"Sefer_Chasidim.110" },
  },

  // ─── balak ───
  "balak": {
    0: { torah:"Numbers.22.2-7", neviim:"Micah.5.6-5.11", ketuvim:"Psalms.3.7-12", mishna:"Mishnah_Sheviit.7.1", gemara:"Berakhot.39b", zohar:"Zohar, Balak.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.229.1", mussar:"Sefer_Chasidim.1" },
    1: { torah:"Numbers.22.8-11", neviim:"Micah.5.12-6.1", ketuvim:"Psalms.43.5-8", mishna:"Mishnah_Pesachim.6.1", gemara:"Pesachim.68b", zohar:"Zohar, Balak.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.230.1", mussar:"Sefer_Chasidim.1" },
    2: { torah:"Numbers.22.12-16", neviim:"Micah.6.2-6", ketuvim:"Psalms.73.21-25", mishna:"Mishnah_Gittin.7.1", gemara:"Gittin.36a", zohar:"Zohar, Balak.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.231.1", mussar:"Sefer_Chasidim.117" },
    3: { torah:"Numbers.22.17-22", neviim:"Micah.6.7-8", ketuvim:"Psalms.91.8-13", mishna:"Mishnah_Sanhedrin.10.1", gemara:"Sanhedrin.112a", zohar:"Zohar, Balak.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.232.1", mussar:"Sefer_Chasidim.119" },
    4: { torah:"Numbers.22.23-27", neviim:"Micah.5.6-5.10", ketuvim:"Psalms.107.21-25", mishna:"Mishnah_Bekhorot.1.1", gemara:"Bekhorot.12b", zohar:"Zohar, Balak.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.233.1", mussar:"Sefer_Chasidim.1" },
    5: { torah:"Numbers.22.28-25.9", neviim:"Micah.5.6-6.8", ketuvim:null, mishna:"Mishnah_Yadayim.4.1", gemara:"Niddah.72a", zohar:"Zohar, Balak.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.234.1", mussar:"Sefer_Chasidim.198" },
    6: { special:true, label:"שַׁבַּת בָּלָק", zohar:"Zohar, Balak.7", haftara:"Micah.5.6-6.8", mishna:"Mishnah_Ohalot.14.1", gemara:"Niddah.23b", mussar:"Sefer_Chasidim.124" },
  },

  // ─── pinchas ───
  "pinchas": {
    0: { torah:"Numbers.25.10-15", neviim:"I_Kings.18.46-19.5", ketuvim:"Psalms.4.4-9", mishna:"Mishnah_Sheviit.8.1", gemara:"Berakhot.43b", zohar:"Zohar, Pinchas.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.235.1", mussar:"Sefer_Chasidim.1" },
    1: { torah:"Numbers.25.16-26.3", neviim:"I_Kings.19.6-9", ketuvim:"Psalms.44.4-7", mishna:"Mishnah_Pesachim.7.1", gemara:"Pesachim.86b", zohar:"Zohar, Pinchas.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.236.1", mussar:"Sefer_Chasidim.128" },
    2: { torah:"Numbers.26.4-8", neviim:"I_Kings.19.10-14", ketuvim:"Psalms.73.26-30", mishna:"Mishnah_Gittin.8.1", gemara:"Gittin.49b", zohar:"Zohar, Pinchas.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.237.1", mussar:"Sefer_Chasidim.130" },
    3: { torah:"Numbers.26.9-14", neviim:"I_Kings.19.15-18", ketuvim:"Psalms.91.14-19", mishna:"Mishnah_Sanhedrin.11.1", gemara:"Sanhedrin.89b", zohar:"Zohar, Pinchas.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.238.1", mussar:"Sefer_Chasidim.133" },
    4: { torah:"Numbers.26.15-19", neviim:"I_Kings.19.19-21", ketuvim:"Psalms.107.26-30", mishna:"Mishnah_Bekhorot.2.1", gemara:"Bekhorot.30b", zohar:"Zohar, Pinchas.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.239.1", mussar:"Sefer_Chasidim.1" },
    5: { torah:"Numbers.26.20-30.1", neviim:"I_Kings.18.46-19.21", ketuvim:null, mishna:"Mishnah_Negaim.5.1", gemara:"Niddah.74a", zohar:"Zohar, Pinchas.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.240.1", mussar:"Sefer_Chasidim.204" },
    6: { special:true, label:"שַׁבַּת פִּינְחָס", zohar:"Zohar, Pinchas.7", haftara:"I_Kings.18.46-19.21", mishna:"Mishnah_Ohalot.15.1", gemara:"Niddah.23b", mussar:"Sefer_Chasidim.137" },
  },

  // ─── matot ───
  "matot": {
    0: { torah:"Numbers.30.2-7", neviim:"Jeremiah.1.1-6", ketuvim:"Psalms.5.1-6", mishna:"Mishnah_Sheviit.9.1", gemara:"Berakhot.46a", zohar:"Zohar, Matot.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.241.1", mussar:"Sefer_Chasidim.1" },
    1: { torah:"Numbers.30.8-11", neviim:"Jeremiah.1.7-10", ketuvim:"Psalms.44.8-11", mishna:"Mishnah_Pesachim.8.1", gemara:"Pesachim.87a", zohar:"Zohar, Matot.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.242.1", mussar:"Sefer_Chasidim.142" },
    2: { torah:"Numbers.30.12-16", neviim:"Jeremiah.1.11-15", ketuvim:"Psalms.74.3-7", mishna:"Mishnah_Gittin.9.1", gemara:"Gittin.90a", zohar:"Zohar, Matot.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.243.1", mussar:"Sefer_Chasidim.144" },
    3: { torah:"Numbers.31.1-6", neviim:"Jeremiah.1.16-2.1", ketuvim:"Psalms.92.4-9", mishna:"Mishnah_Avodah_Zarah.1.1", gemara:"Avodah_Zarah.2a", zohar:"Zohar, Matot.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.244.1", mussar:"Sefer_Chasidim.145" },
    4: { torah:"Numbers.31.7-11", neviim:"Jeremiah.2.2-3", ketuvim:"Psalms.107.31-35", mishna:"Mishnah_Bekhorot.3.1", gemara:"Bekhorot.24a", zohar:"Zohar, Matot.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.245.1", mussar:"Sefer_Chasidim.153" },
    5: { torah:"Numbers.31.12-32.42", neviim:"Jeremiah.1.1-2.3", ketuvim:null, mishna:"Mishnah_Ohalot.5.1", gemara:"Niddah.76a", zohar:"Zohar, Matot.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.246.1", mussar:"Sefer_Chasidim.210" },
    6: { special:true, label:"שַׁבַּת מַטּוֹת", zohar:"Zohar, Matot.7", haftara:"Jeremiah.1.1-2.3", mishna:"Mishnah_Ohalot.16.1", gemara:"Niddah.23b", mussar:"Sefer_Chasidim.145" },
  },

  // ─── masei ───
  "masei": {
    0: { torah:"Numbers.33.1-6", neviim:"Jeremiah.2.4-9", ketuvim:"Psalms.5.7-12", mishna:"Mishnah_Sheviit.10.1", gemara:"Berakhot.46b", zohar:"Zohar, Matot.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.247.1", mussar:"Sefer_Chasidim.1" },
    1: { torah:"Numbers.33.7-10", neviim:"Jeremiah.2.10-13", ketuvim:"Psalms.44.12-15", mishna:"Mishnah_Pesachim.9.1", gemara:"Pesachim.106a", zohar:"Zohar, Matot.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.248.1", mussar:"Sefer_Chasidim.148" },
    2: { torah:"Numbers.33.11-15", neviim:"Jeremiah.2.14-18", ketuvim:"Psalms.74.8-12", mishna:"Mishnah_Sotah.1.1", gemara:"Sotah.2a", zohar:"Zohar, Matot.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.249.1", mussar:"Sefer_Chasidim.145" },
    3: { torah:"Numbers.33.16-21", neviim:"Jeremiah.2.19-23", ketuvim:"Psalms.92.10-15", mishna:"Mishnah_Avodah_Zarah.2.1", gemara:"Avodah_Zarah.25a", zohar:"Zohar, Matot.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.250.1", mussar:"Sefer_Chasidim.151" },
    4: { torah:"Numbers.33.22-26", neviim:"Jeremiah.2.24-28", ketuvim:"Psalms.107.36-40", mishna:"Mishnah_Bekhorot.4.1", gemara:"Bekhorot.29a", zohar:"Zohar, Matot.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.251.1", mussar:"Sefer_Chasidim.142" },
    5: { torah:"Numbers.33.27-36.13", neviim:"Jeremiah.2.4-28", ketuvim:null, mishna:"Mishnah_Mikvaot.4.1", gemara:"Niddah.78a", zohar:"Zohar, Matot.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.252.1", mussar:"Sefer_Chasidim.216" },
    6: { special:true, label:"שַׁבַּת מַסְעֵי", zohar:"Zohar, Matot.7", haftara:"Jeremiah.2.4-28", mishna:"Mishnah_Ohalot.17.1", gemara:"Niddah.24a" },
  },

  // ─── devarim ───
  "devarim": {
    0: { torah:"Deuteronomy.1.1-6", neviim:"Isaiah.1.1-6", ketuvim:"Psalms.5.13-18", mishna:"Mishnah_Terumot.1.1", gemara:"Berakhot.51a", zohar:"Zohar, Vaetchanan.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.253.1", mussar:"Sefer_Chasidim.153" },
    1: { torah:"Deuteronomy.1.7-10", neviim:"Isaiah.1.7-10", ketuvim:"Psalms.44.16-19", mishna:"Mishnah_Pesachim.10.1", gemara:"Pesachim.117b", zohar:"Zohar, Vaetchanan.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.254.1", mussar:"Sefer_Chasidim.153" },
    2: { torah:"Deuteronomy.1.11-15", neviim:"Isaiah.1.11-15", ketuvim:"Psalms.74.13-17", mishna:"Mishnah_Sotah.2.1", gemara:"Sotah.17a", zohar:"Zohar, Vaetchanan.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.255.1", mussar:"Sefer_Chasidim.153" },
    3: { torah:"Deuteronomy.1.16-21", neviim:"Isaiah.1.16-21", ketuvim:"Psalms.92.16-21", mishna:"Mishnah_Makkot.3.1", gemara:"Makkot.23a", zohar:"Zohar, Vaetchanan.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.256.1", mussar:"Sefer_Chasidim.154" },
    4: { torah:"Deuteronomy.1.22-26", neviim:"Isaiah.1.22-27", ketuvim:"Psalms.107.41-45", mishna:"Mishnah_Bekhorot.5.1", gemara:"Bekhorot.35a", zohar:"Zohar, Vaetchanan.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.257.1", mussar:"Sefer_Chasidim.155" },
    5: { torah:"Deuteronomy.1.27-3.22", neviim:"Isaiah.1.1-27", ketuvim:null, mishna:"Mishnah_Niddah.7.1", gemara:"Niddah.80a", zohar:"Zohar, Vaetchanan.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.258.1", mussar:"Sefer_Chasidim.222" },
    6: { special:true, label:"שַׁבַּת דְּבָרִים", zohar:"Zohar, Vaetchanan.7", haftara:"Isaiah.1.1-27", mishna:"Mishnah_Ohalot.18.1", gemara:"Niddah.24b", mussar:"Sefer_Chasidim.155" },
  },

  // ─── vaetchanan ───
  "vaetchanan": {
    0: { torah:"Deuteronomy.3.23-28", neviim:"Isaiah.40.1-6", ketuvim:"Psalms.6.6-11", mishna:"Mishnah_Terumot.2.1", gemara:"Berakhot.51a", zohar:"Zohar, Vaetchanan.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.259.1", mussar:"Sefer_Chasidim.155" },
    1: { torah:"Deuteronomy.4.1-4", neviim:"Isaiah.40.7-10", ketuvim:"Psalms.44.20-23", mishna:"Mishnah_Chagigah.1.1", gemara:"Chagigah.3a", zohar:"Zohar, Vaetchanan.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.260.1", mussar:"Sefer_Chasidim.155" },
    2: { torah:"Deuteronomy.4.5-9", neviim:"Isaiah.40.11-15", ketuvim:"Psalms.74.18-22", mishna:"Mishnah_Sotah.3.1", gemara:"Sotah.22a", zohar:"Zohar, Vaetchanan.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.261.1", mussar:"Sefer_Chasidim.155" },
    3: { torah:"Deuteronomy.4.10-15", neviim:"Isaiah.40.16-19", ketuvim:"Psalms.94.1-6", mishna:"Mishnah_Shevuot.1.1", gemara:"Shevuot.18a", zohar:"Zohar, Vaetchanan.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.262.1", mussar:"Sefer_Chasidim.155" },
    4: { torah:"Deuteronomy.4.16-20", neviim:"Isaiah.40.20-24", ketuvim:"Psalms.108.3-7", mishna:"Mishnah_Bekhorot.6.1", gemara:"Bekhorot.36a", zohar:"Zohar, Vaetchanan.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.263.1", mussar:"Sefer_Chasidim.156" },
    5: { torah:"Deuteronomy.4.21-7.11", neviim:"Isaiah.40.1-26", ketuvim:null, mishna:"Mishnah_Parah.5.1", gemara:"Niddah.82a", zohar:"Zohar, Vaetchanan.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.264.1", mussar:"Sefer_Chasidim.228" },
    6: { special:true, label:"שַׁבַּת נַחֲמוּ", zohar:"Zohar, Vaetchanan.7", haftara:"Isaiah.40.1-26", mishna:"Mishnah_Negaim.1.1", gemara:"Niddah.24b", mussar:"Sefer_Chasidim.158" },
  },

  // ─── eikev ───
  "eikev": {
    0: { torah:"Deuteronomy.7.12-17", neviim:"Isaiah.49.14-19", ketuvim:"Psalms.7.1-6", mishna:"Mishnah_Terumot.3.1", gemara:"Berakhot.54b", zohar:"Zohar, Eikev.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.265.1", mussar:"Sefer_Chasidim.159" },
    1: { torah:"Deuteronomy.7.18-21", neviim:"Isaiah.49.20-23", ketuvim:"Psalms.44.24-27", mishna:"Mishnah_Chagigah.2.1", gemara:"Chagigah.16a", zohar:"Zohar, Eikev.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.266.1", mussar:"Sefer_Chasidim.160" },
    2: { torah:"Deuteronomy.7.22-8.1", neviim:"Isaiah.49.24-50.3", ketuvim:"Psalms.74.23-27", mishna:"Mishnah_Sotah.4.1", gemara:"Sotah.25a", zohar:"Zohar, Eikev.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.267.1", mussar:"Sefer_Chasidim.161" },
    3: { torah:"Deuteronomy.8.2-7", neviim:"Isaiah.50.4-7", ketuvim:"Psalms.94.7-12", mishna:"Mishnah_Shevuot.2.1", gemara:"Shevuot.15b", zohar:"Zohar, Eikev.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.268.1", mussar:"Sefer_Chasidim.168" },
    4: { torah:"Deuteronomy.8.8-12", neviim:"Isaiah.50.8-51.1", ketuvim:"Psalms.108.8-12", mishna:"Mishnah_Bekhorot.7.1", gemara:"Bekhorot.44b", zohar:"Zohar, Eikev.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.269.1", mussar:"Sefer_Chasidim.167" },
    5: { torah:"Deuteronomy.8.13-11.25", neviim:"Isaiah.49.14-51.3", ketuvim:null, mishna:"Mishnah_Negaim.6.1", gemara:"Niddah.84a", zohar:"Zohar, Eikev.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.270.1", mussar:"Sefer_Chasidim.234" },
    6: { special:true, label:"שַׁבַּת עֵקֶב", zohar:"Zohar, Eikev.7", haftara:"Isaiah.49.14-51.3", mishna:"Mishnah_Negaim.2.1", gemara:"Niddah.24b", mussar:"Sefer_Chasidim.172" },
  },

  // ─── reeh ───
  "reeh": {
    0: { torah:"Deuteronomy.11.26-31", neviim:"Isaiah.54.11-16", ketuvim:"Psalms.7.7-12", mishna:"Mishnah_Terumot.4.1", gemara:"Berakhot.54b", zohar:"Zohar, Shoftim.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.271.1", mussar:"Sefer_Chasidim.173" },
    1: { torah:"Deuteronomy.12.1-4", neviim:"Isaiah.54.17-55.2", ketuvim:"Psalms.45.1-4", mishna:"Mishnah_Chagigah.3.1", gemara:"Chagigah.27a", zohar:"Zohar, Shoftim.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.272.1", mussar:"Sefer_Chasidim.173" },
    2: { torah:"Deuteronomy.12.5-9", neviim:"Isaiah.55.3-5", ketuvim:"Psalms.75.5-9", mishna:"Mishnah_Sotah.5.1", gemara:"Sotah.30b", zohar:"Zohar, Shoftim.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.273.1", mussar:"Sefer_Chasidim.174" },
    3: { torah:"Deuteronomy.12.10-15", neviim:"Isaiah.54.11-55.1", ketuvim:"Psalms.94.13-18", mishna:"Mishnah_Shevuot.3.1", gemara:"Shevuot.29b", zohar:"Zohar, Shoftim.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.274.1", mussar:"Sefer_Chasidim.177" },
    4: { torah:"Deuteronomy.12.16-20", neviim:"Isaiah.55.2-5", ketuvim:"Psalms.108.13-17", mishna:"Mishnah_Bekhorot.8.1", gemara:"Bekhorot.49a", zohar:"Zohar, Shoftim.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.275.1", mussar:"Sefer_Chasidim.178" },
    5: { torah:"Deuteronomy.12.21-16.17", neviim:"Isaiah.54.11-55.5", ketuvim:null, mishna:"Mishnah_Zavim.5.1", gemara:"Niddah.86a", zohar:"Zohar, Shoftim.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.276.1", mussar:"Sefer_Chasidim.240" },
    6: { special:true, label:"שַׁבַּת רְאֵה", zohar:"Zohar, Shoftim.7", haftara:"Isaiah.54.11-55.5", mishna:"Mishnah_Negaim.3.1", gemara:"Niddah.25a", mussar:"Sefer_Chasidim.179" },
  },

  // ─── shoftim ───
  "shoftim": {
    0: { torah:"Deuteronomy.16.18-23", neviim:"Isaiah.51.12-17", ketuvim:"Psalms.7.13-18", mishna:"Mishnah_Terumot.5.1", gemara:"Berakhot.55a", zohar:"Zohar, Shoftim.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.277.1", mussar:"Sefer_Chasidim.180" },
    1: { torah:"Deuteronomy.17.1-4", neviim:"Isaiah.51.18-21", ketuvim:"Psalms.45.5-8", mishna:"Mishnah_Beitzah.1.1", gemara:"Beitzah.14b", zohar:"Zohar, Shoftim.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.278.1", mussar:"Sefer_Chasidim.183" },
    2: { torah:"Deuteronomy.17.5-9", neviim:"Isaiah.52.1-5", ketuvim:"Psalms.75.10-14", mishna:"Mishnah_Sotah.6.1", gemara:"Sotah.39a", zohar:"Zohar, Shoftim.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.279.1", mussar:"Sefer_Chasidim.185" },
    3: { torah:"Deuteronomy.17.10-15", neviim:"Isaiah.52.6-9", ketuvim:"Psalms.94.19-24", mishna:"Mishnah_Shevuot.4.1", gemara:"Shevuot.30a", zohar:"Zohar, Shoftim.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.280.1", mussar:"Sefer_Chasidim.208" },
    4: { torah:"Deuteronomy.17.16-20", neviim:"Isaiah.52.10-12", ketuvim:"Psalms.109.4-8", mishna:"Mishnah_Bekhorot.9.1", gemara:"Bekhorot.58b", zohar:"Zohar, Shoftim.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.281.1", mussar:"Sefer_Chasidim.210" },
    5: { torah:"Deuteronomy.18.1-21.9", neviim:"Isaiah.51.12-52.12", ketuvim:null, mishna:"Mishnah_Ohalot.6.1", gemara:"Niddah.88a", zohar:"Zohar, Shoftim.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.282.1", mussar:"Sefer_Chasidim.246" },
    6: { special:true, label:"שַׁבַּת שֹׁפְטִים", zohar:"Zohar, Shoftim.7", haftara:"Isaiah.51.12-52.12", mishna:"Mishnah_Negaim.4.1", gemara:"Niddah.25a", mussar:"Sefer_Chasidim.212" },
  },

  // ─── ki-teitzei ───
  "ki-teitzei": {
    0: { torah:"Deuteronomy.21.10-15", neviim:"Isaiah.54.1-6", ketuvim:"Psalms.8.1-6", mishna:"Mishnah_Terumot.6.1", gemara:"Berakhot.58a", zohar:"Zohar, Ki Teitzei.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.283.1", mussar:"Sefer_Chasidim.214" },
    1: { torah:"Deuteronomy.21.16-19", neviim:"Isaiah.54.7-10", ketuvim:"Psalms.45.9-12", mishna:"Mishnah_Beitzah.2.1", gemara:"Beitzah.15b", zohar:"Zohar, Ki Teitzei.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.284.1", mussar:"Sefer_Chasidim.215" },
    2: { torah:"Deuteronomy.21.20-24", neviim:"Isaiah.54.1-5", ketuvim:"Psalms.76.4-8", mishna:"Mishnah_Sotah.7.1", gemara:"Sotah.38b", zohar:"Zohar, Ki Teitzei.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.285.1", mussar:"Sefer_Chasidim.219" },
    3: { torah:"Deuteronomy.22.1-6", neviim:"Isaiah.54.6-9", ketuvim:"Psalms.95.2-7", mishna:"Mishnah_Shevuot.5.1", gemara:"Shevuot.38b", zohar:"Zohar, Ki Teitzei.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.286.1", mussar:"Sefer_Chasidim.221" },
    4: { torah:"Deuteronomy.22.7-11", neviim:"Isaiah.54.1-5", ketuvim:"Psalms.109.9-13", mishna:"Mishnah_Arakhin.1.1", gemara:"Arakhin.6a", zohar:"Zohar, Ki Teitzei.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.287.1", mussar:"Sefer_Chasidim.222" },
    5: { torah:"Deuteronomy.22.12-25.19", neviim:"Isaiah.54.1-10", ketuvim:null, mishna:"Mishnah_Negaim.7.1", gemara:"Niddah.90a", zohar:"Zohar, Ki Teitzei.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.288.1", mussar:"Sefer_Chasidim.252" },
    6: { special:true, label:"שַׁבַּת כִּי-תֵצֵא", zohar:"Zohar, Ki Teitzei.7", haftara:"Isaiah.54.1-10", mishna:"Mishnah_Negaim.5.1", gemara:"Niddah.25b", mussar:"Sefer_Chasidim.224" },
  },

  // ─── ki-tavo ───
  "ki-tavo": {
    0: { torah:"Deuteronomy.26.1-6", neviim:"Isaiah.60.1-6", ketuvim:"Psalms.8.7-12", mishna:"Mishnah_Terumot.7.1", gemara:"Berakhot.61a", zohar:"Zohar, Ki Teitzei.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.289.1", mussar:"Sefer_Chasidim.225" },
    1: { torah:"Deuteronomy.26.7-10", neviim:"Isaiah.60.7-10", ketuvim:"Psalms.45.13-16", mishna:"Mishnah_Beitzah.3.1", gemara:"Beitzah.25a", zohar:"Zohar, Ki Teitzei.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.290.1", mussar:"Sefer_Chasidim.228" },
    2: { torah:"Deuteronomy.26.11-15", neviim:"Isaiah.60.11-15", ketuvim:"Psalms.76.9-13", mishna:"Mishnah_Sotah.8.1", gemara:"Sotah.44a", zohar:"Zohar, Ki Teitzei.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.291.1", mussar:"Sefer_Chasidim.233" },
    3: { torah:"Deuteronomy.26.16-27.2", neviim:"Isaiah.60.16-19", ketuvim:"Psalms.95.8-13", mishna:"Mishnah_Shevuot.6.1", gemara:"Shevuot.38b", zohar:"Zohar, Ki Teitzei.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.292.1", mussar:"Shaarei_Teshuvah.1" },
    4: { torah:"Deuteronomy.27.3-7", neviim:"Isaiah.60.20-22", ketuvim:"Psalms.109.14-18", mishna:"Mishnah_Arakhin.2.1", gemara:"Arakhin.10b", zohar:"Zohar, Ki Teitzei.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.293.1", mussar:"Shaarei_Teshuvah.1" },
    5: { torah:"Deuteronomy.27.8-29.8", neviim:"Isaiah.60.1-22", ketuvim:null, mishna:"Mishnah_Parah.6.1", gemara:"Niddah.92a", zohar:"Zohar, Ki Teitzei.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.294.1", mussar:"Sefer_Chasidim.258" },
    6: { special:true, label:"שַׁבַּת כִּי-תָבוֹא", zohar:"Zohar, Ki Teitzei.7", haftara:"Isaiah.60.1-22", mishna:"Mishnah_Negaim.6.1", gemara:"Niddah.30b", mussar:"Shaarei_Teshuvah.1" },
  },

  // ─── nitzavim ───
  "nitzavim": {
    0: { torah:"Deuteronomy.29.9-14", neviim:"Isaiah.61.10-62.3", ketuvim:"Psalms.9.3-8", mishna:"Mishnah_Terumot.8.1", gemara:"Berakhot.62a", zohar:"Zohar, Vayeilech.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.295.1", mussar:"Shaarei_Teshuvah.1" },
    1: { torah:"Deuteronomy.29.15-18", neviim:"Isaiah.62.4-7", ketuvim:"Psalms.45.17-20", mishna:"Mishnah_Beitzah.4.1", gemara:"Beitzah.32a", zohar:"Zohar, Vayeilech.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.296.1", mussar:"Shaarei_Teshuvah.1" },
    2: { torah:"Deuteronomy.29.19-23", neviim:"Isaiah.62.8-12", ketuvim:"Psalms.77.1-5", mishna:"Mishnah_Sotah.9.1", gemara:"Sotah.48a", zohar:"Zohar, Vayeilech.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.297.1", mussar:"Shaarei_Teshuvah.1" },
    3: { torah:"Deuteronomy.29.24-29", neviim:"Isaiah.63.1-4", ketuvim:"Psalms.96.3-8", mishna:"Mishnah_Shevuot.7.1", gemara:"Shevuot.45a", zohar:"Zohar, Vayeilech.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.298.1", mussar:"Shaarei_Teshuvah.1" },
    4: { torah:"Deuteronomy.30.1-5", neviim:"Isaiah.63.5-9", ketuvim:"Psalms.109.19-23", mishna:"Mishnah_Arakhin.3.1", gemara:"Arakhin.14b", zohar:"Zohar, Vayeilech.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.299.1", mussar:"Shaarei_Teshuvah.1" },
    5: { torah:"Deuteronomy.30.6-30.20", neviim:"Isaiah.61.10-63.9", ketuvim:null, mishna:"Mishnah_Mikvaot.5.1", gemara:"Niddah.94a", zohar:"Zohar, Vayeilech.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.300.1", mussar:"Sefer_Chasidim.264" },
    6: { special:true, label:"שַׁבַּת נִצָּבִים", zohar:"Zohar, Vayeilech.7", haftara:"Isaiah.61.10-63.9", mishna:"Mishnah_Negaim.7.1", gemara:"Niddah.31a", mussar:"Shaarei_Teshuvah.1" },
  },

  // ─── vayeilech ───
  "vayeilech": {
    0: { torah:"Deuteronomy.31.1-6", neviim:"Hosea.14.2-7", ketuvim:"Psalms.9.9-14", mishna:"Mishnah_Terumot.9.1", gemara:"Berakhot.63a", zohar:"Zohar, Vayeilech.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.301.1", mussar:"Shaarei_Teshuvah.1" },
    1: { torah:"Deuteronomy.31.7-10", neviim:"Hosea.14.8-10", ketuvim:"Psalms.46.3-6", mishna:"Mishnah_Beitzah.5.1", gemara:"Beitzah.36b", zohar:"Zohar, Vayeilech.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.302.1", mussar:"Shaarei_Teshuvah.1" },
    2: { torah:"Deuteronomy.31.11-15", neviim:"Micah.7.18-20", ketuvim:"Psalms.77.6-10", mishna:"Mishnah_Nedarim.1.1", gemara:"Nedarim.7b", zohar:"Zohar, Vayeilech.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.303.1", mussar:"Shaarei_Teshuvah.1" },
    3: { torah:"Deuteronomy.31.16-21", neviim:"Joel.2.15-20", ketuvim:"Psalms.96.9-14", mishna:"Mishnah_Shevuot.8.1", gemara:"Shevuot.46a", zohar:"Zohar, Vayeilech.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.304.1", mussar:"Shaarei_Teshuvah.1" },
    4: { torah:"Deuteronomy.31.22-26", neviim:"Joel.2.21-25", ketuvim:"Psalms.109.24-28", mishna:"Mishnah_Arakhin.4.1", gemara:"Arakhin.18b", zohar:"Zohar, Vayeilech.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.305.1", mussar:"Shaarei_Teshuvah.1" },
    5: { torah:"Deuteronomy.31.27-31.30", neviim:"Hosea.14.2-10", ketuvim:null, mishna:"Mishnah_Negaim.8.1", gemara:"Niddah.96a", zohar:"Zohar, Vayeilech.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.306.1", mussar:"Sefer_Chasidim.270" },
    6: { special:true, label:"שַׁבַּת וַיֵּלֶךְ", zohar:"Zohar, Vayeilech.7", haftara:"Hosea.14.2-10", mishna:"Mishnah_Negaim.8.1", gemara:"Niddah.31a", mussar:"Shaarei_Teshuvah.1" },
  },

  // ─── haazinu ───
  "haazinu": {
    0: { torah:"Deuteronomy.32.1-6", neviim:"II_Samuel.22.1-6", ketuvim:"Psalms.9.15-20", mishna:"Mishnah_Terumot.10.1", gemara:"Berakhot.63b", zohar:"Zohar, Ha'Azinu.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.307.1", mussar:"Shaarei_Teshuvah.1" },
    1: { torah:"Deuteronomy.32.7-10", neviim:"II_Samuel.22.7-10", ketuvim:"Psalms.46.7-10", mishna:"Mishnah_Moed_Katan.1.1", gemara:"Moed_Katan.6b", zohar:"Zohar, Ha'Azinu.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.308.1", mussar:"Shaarei_Teshuvah.1" },
    2: { torah:"Deuteronomy.32.11-15", neviim:"II_Samuel.22.11-15", ketuvim:"Psalms.77.11-15", mishna:"Mishnah_Nedarim.2.1", gemara:"Nedarim.20a", zohar:"Zohar, Ha'Azinu.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.309.1", mussar:"Shaarei_Teshuvah.1" },
    3: { torah:"Deuteronomy.32.16-21", neviim:"II_Samuel.22.16-21", ketuvim:"Psalms.97.2-7", mishna:"Mishnah_Eduyot.1.1", gemara:"Avodah_Zarah.55a", zohar:"Zohar, Ha'Azinu.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.310.1", mussar:"Shaarei_Teshuvah.1" },
    4: { torah:"Deuteronomy.32.22-26", neviim:"II_Samuel.22.22-26", ketuvim:"Psalms.109.29-33", mishna:"Mishnah_Arakhin.5.1", gemara:"Arakhin.15b", zohar:"Zohar, Ha'Azinu.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.311.1", mussar:"Shaarei_Teshuvah.1" },
    5: { torah:"Deuteronomy.32.27-32.52", neviim:"II_Samuel.22.1-51", ketuvim:null, mishna:"Mishnah_Ohalot.7.1", gemara:"Niddah.98a", zohar:"Zohar, Ha'Azinu.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.312.1", mussar:"Sefer_Chasidim.276" },
    6: { special:true, label:"שַׁבַּת הַאֲזִינוּ", zohar:"Zohar, Ha'Azinu.7", haftara:"II_Samuel.22.1-51", mishna:"Mishnah_Negaim.9.1", gemara:"Niddah.31b", mussar:"Shaarei_Teshuvah.1" },
  },

  // ─── vzot-habracha ───
  "vzot-habracha": {
    0: { torah:"Deuteronomy.33.1-6", neviim:"Joshua.1.1-6", ketuvim:"Psalms.10.1-6", mishna:"Mishnah_Terumot.11.1", gemara:"Berakhot.63b", zohar:"Zohar, Ha'Azinu.1", halacha:"Shulchan_Arukh,_Orach_Chayyim.313.1", mussar:"Shaarei_Teshuvah.1" },
    1: { torah:"Deuteronomy.33.7-10", neviim:"Joshua.1.7-10", ketuvim:"Psalms.46.11-14", mishna:"Mishnah_Moed_Katan.2.1", gemara:"Moed_Katan.12b", zohar:"Zohar, Ha'Azinu.2", halacha:"Shulchan_Arukh,_Orach_Chayyim.314.1", mussar:"Shaarei_Teshuvah.1" },
    2: { torah:"Deuteronomy.33.11-15", neviim:"Joshua.1.11-15", ketuvim:"Psalms.77.16-20", mishna:"Mishnah_Nedarim.3.1", gemara:"Nedarim.32a", zohar:"Zohar, Ha'Azinu.3", halacha:"Shulchan_Arukh,_Orach_Chayyim.315.1", mussar:"Shaarei_Teshuvah.1" },
    3: { torah:"Deuteronomy.33.16-21", neviim:"Joshua.1.16-18", ketuvim:"Psalms.97.8-13", mishna:"Mishnah_Eduyot.2.1", gemara:"Avodah_Zarah.75b", zohar:"Zohar, Ha'Azinu.4", halacha:"Shulchan_Arukh,_Orach_Chayyim.316.1", mussar:"Shaarei_Teshuvah.1" },
    4: { torah:"Deuteronomy.33.22-26", neviim:"Joshua.1.1-5", ketuvim:"Psalms.110.3-7", mishna:"Mishnah_Arakhin.6.1", gemara:"Arakhin.23a", zohar:"Zohar, Ha'Azinu.5", halacha:"Shulchan_Arukh,_Orach_Chayyim.317.1", mussar:"Shaarei_Teshuvah.1" },
    5: { torah:"Deuteronomy.33.27-34.12", neviim:"Joshua.1.1-18", ketuvim:null, mishna:"Mishnah_Negaim.9.1", gemara:"Niddah.100a", zohar:"Zohar, Ha'Azinu.6", halacha:"Shulchan_Arukh,_Orach_Chayyim.318.1", mussar:"Sefer_Chasidim.282" },
    6: { special:true, label:"שִׂמְחַת תּוֹרָה", zohar:"Zohar, Ha'Azinu.7", haftara:"Joshua.1.1-18", mishna:"Mishnah_Negaim.10.1", gemara:"Niddah.44b" },
  },

};

export function getSchedule(slug, dow) { return HOK_SCHEDULE[slug]?.[dow]; }
