// Language switch: English is the source. Text nodes and placeholders are swapped by exact match
// with the dictionaries in i18n-lt.js and i18n-ru.js. Anything without a translation stays in English.
const I18N = { lt: {}, ru: {} };
Object.assign(I18N.lt, { "Admitted": "Įleista", "Admitted for testing": "Įleista testui", "Entry refused": "Atsisakyta įleisti", "score {n}": "balas {n}", "Average market: you need a clear edge.": "Vidutinė rinka: reikia aiškaus pranašumo." });
Object.assign(I18N.ru, { "Admitted": "Въезд разрешён", "Admitted for testing": "Пробный въезд", "Entry refused": "Во въезде отказано", "score {n}": "балл {n}", "Average market: you need a clear edge.": "Средний рынок: нужно явное преимущество." });
Object.assign(I18N.lt, {
  "For young Baltic start-ups picking their first foreign market. Three short screens, then your result.": "Jauniems Baltijos startuoliams, kurie renkasi pirmą užsienio rinką. Trys trumpi ekranai, tada jūsų rezultatas.",
  "Guess if you're not sure. 3 means average, or \"I don't know\".": "Jei nežinote, spėkite. 3 reiškia vidutiniškai arba \"nežinau\".",
  "Plain words are fine. We'll check it against Rumelt's idea of good and bad strategy.": "Rašykite paprastai. Patikrinsime pagal Rumelto gerą ir blogą strategiją.",
  "Untick what doesn't matter for you.": "Nužymėkite tai, kas jums nesvarbu.",
  "Home on the left, your target on the right. The letter shows which part of PESTEL the row belongs to.": "Kairėje jūsų šalis, dešinėje tikslinė. Raidė rodo, kuriai PESTEL daliai priklauso eilutė.",
  "The stronger these five forces are, the less money is left for a newcomer (Porter).": "Kuo stipresnės šios penkios jėgos, tuo mažiau pinigų lieka naujokui (Porteris).",
  "SWOT is what's true now. TOWS turns it into moves.": "SWOT parodo, kas yra dabar. TOWS paverčia tai veiksmais.",
  "New things spread from a few early fans to everyone else. Test on the first 16%.": "Naujovės plinta nuo kelių pirmųjų gerbėjų iki visų kitų. Testuokite su pirmaisiais 16 %.",
  "Your plan is the deliberate strategy. What you change along the way is the emergent one (Mintzberg). Add a row each week.": "Jūsų planas yra apgalvota strategija. Tai, ką keičiate pakeliui, yra besiformuojanti strategija (Mintzbergas). Kas savaitę pridėkite eilutę.",
  "You didn't move the market sliders, so the market score uses average values.": "Rinkos slankiklių nejudinote, todėl rinkos balas skaičiuojamas pagal vidutines reikšmes.",
  "Your result": "Jūsų rezultatas",
  "Download summary (PDF)": "Atsisiųsti santrauką (PDF)",
  "Making the PDF...": "Kuriamas PDF...",
  "Could not make the PDF. Try again or use Ctrl+P.": "Nepavyko sukurti PDF. Bandykite dar kartą arba spauskite Ctrl+P.",
  "TOWS moves": "TOWS veiksmai",
  "Budget €{b}, {w} weeks, target {t} sign-ups a week.": "Biudžetas €{b}, {w} sav., tikslas {t} registracijų per savaitę.",
  "Week {n}: spent €{s}, {r} sign-ups.": "{n} savaitė: išleista €{s}, registracijų {r}."
});
Object.assign(I18N.ru, {
  "For young Baltic start-ups picking their first foreign market. Three short screens, then your result.": "Для молодых стартапов из Балтии, которые выбирают первый зарубежный рынок. Три коротких экрана, потом ваш результат.",
  "Guess if you're not sure. 3 means average, or \"I don't know\".": "Если не знаете точно, угадайте. 3 значит \"средне\" или \"не знаю\".",
  "Plain words are fine. We'll check it against Rumelt's idea of good and bad strategy.": "Пишите простыми словами. Мы проверим план по идее Румельта о хорошей и плохой стратегии.",
  "Untick what doesn't matter for you.": "Снимите то, что вам не важно.",
  "Home on the left, your target on the right. The letter shows which part of PESTEL the row belongs to.": "Слева ваша страна, справа целевая. Буква показывает, к какой части PESTEL относится строка.",
  "The stronger these five forces are, the less money is left for a newcomer (Porter).": "Чем сильнее эти пять сил, тем меньше денег остаётся новичку (Портер).",
  "SWOT is what's true now. TOWS turns it into moves.": "SWOT показывает, что есть сейчас. TOWS превращает это в действия.",
  "New things spread from a few early fans to everyone else. Test on the first 16%.": "Новое распространяется от немногих первых фанатов ко всем остальным. Тестируйте на первых 16%.",
  "Your plan is the deliberate strategy. What you change along the way is the emergent one (Mintzberg). Add a row each week.": "Ваш план это запланированная стратегия. То, что вы меняете по ходу, это возникающая стратегия (Минцберг). Добавляйте строку каждую неделю.",
  "You didn't move the market sliders, so the market score uses average values.": "Вы не двигали ползунки рынка, поэтому оценка рынка считается по средним значениям.",
  "Your result": "Ваш результат",
  "Download summary (PDF)": "Скачать сводку (PDF)",
  "Making the PDF...": "Делаем PDF...",
  "Could not make the PDF. Try again or use Ctrl+P.": "Не получилось сделать PDF. Попробуйте ещё раз или нажмите Ctrl+P.",
  "TOWS moves": "Действия по TOWS",
  "Budget €{b}, {w} weeks, target {t} sign-ups a week.": "Бюджет €{b}, {w} нед., цель {t} регистраций в неделю.",
  "Week {n}: spent €{s}, {r} sign-ups.": "Неделя {n}: потрачено €{s}, регистраций {r}."
});
Object.assign(I18N.lt, {
  "How sure are you that this country will work?": "Kiek esate tikri, kad ši šalis pasiteisins?",
  "Not sure at all": "Visai nesu tikras",
  "Completely sure": "Visiškai tikras",
  "Copy share link": "Kopijuoti nuorodą",
  "Link copied. Anyone who opens it sees this result with your answers.": "Nuoroda nukopijuota. Kas ją atidarys, matys šį rezultatą su jūsų atsakymais.",
  "Your gut vs the evidence": "Nuojauta prieš faktus",
  "Your gut feeling": "Jūsų nuojauta",
  "The evidence": "Faktai",
  "You are much more sure than the facts are. This gap is how start-ups keep spending after the signals say stop (escalation of commitment). Let the test decide, not the feeling.": "Esate daug tikresni nei rodo faktai. Būtent dėl tokio atotrūkio startuoliai toliau leidžia pinigus, nors signalai sako sustoti (įsipareigojimo eskalacija). Tegul sprendžia testas, o ne jausmas.",
  "The facts look better than you feel. Your doubts may be about something the app doesn't check: write them down as test questions.": "Faktai atrodo geriau nei jaučiate. Gal abejojate dėl to, ko programa netikrina: užrašykite tai kaip testo klausimus.",
  "Your feeling roughly matches the evidence. Good: now let the small test confirm it.": "Jūsų jausmas maždaug sutampa su faktais. Gerai: tegul mažas testas tai patvirtina.",
  "Market map: all countries for your sector": "Rinkų žemėlapis: visos šalys jūsų sektoriui",
  "Culture fit from your home country, with your sector's key rows counted double. Your target is marked.": "Kultūrinis tinkamumas iš jūsų šalies; svarbiausios sektoriaus eilutės skaičiuojamos dvigubai. Jūsų tikslinė šalis pažymėta.",
  "{c} is number {r} of {n} for you.": "Šalis {c} jums yra {r} vietoje iš {n}."
});
Object.assign(I18N.ru, {
  "How sure are you that this country will work?": "Насколько вы уверены, что эта страна сработает?",
  "Not sure at all": "Совсем не уверен",
  "Completely sure": "Полностью уверен",
  "Copy share link": "Скопировать ссылку",
  "Link copied. Anyone who opens it sees this result with your answers.": "Ссылка скопирована. Кто её откроет, увидит этот результат с вашими ответами.",
  "Your gut vs the evidence": "Чутьё против фактов",
  "Your gut feeling": "Ваше чутьё",
  "The evidence": "Факты",
  "You are much more sure than the facts are. This gap is how start-ups keep spending after the signals say stop (escalation of commitment). Let the test decide, not the feeling.": "Вы уверены гораздо больше, чем говорят факты. Из-за такого разрыва стартапы продолжают тратить, когда сигналы уже говорят стоп (эскалация обязательств). Пусть решает тест, а не чувство.",
  "The facts look better than you feel. Your doubts may be about something the app doesn't check: write them down as test questions.": "Факты выглядят лучше, чем вам кажется. Возможно, вы сомневаетесь в том, чего приложение не проверяет: запишите это как вопросы для теста.",
  "Your feeling roughly matches the evidence. Good: now let the small test confirm it.": "Ваше чувство примерно совпадает с фактами. Хорошо: пусть маленький тест это подтвердит.",
  "Market map: all countries for your sector": "Карта рынков: все страны для вашего сектора",
  "Culture fit from your home country, with your sector's key rows counted double. Your target is marked.": "Культурное соответствие от вашей страны; ключевые для сектора строки считаются дважды. Ваша цель отмечена.",
  "{c} is number {r} of {n} for you.": "{c} для вас на {r} месте из {n}."
});
const LANG_KEY = "culturefit-lang";
let LANG = localStorage.getItem(LANG_KEY) || "en";
const I18N_PATTERNS = {
  lt: [[/^(\d) of 5$/, "$1 iš 5"], [/^Question (\d) of 3$/, "Klausimas $1 iš 3"], [/^(\d+) rows? hidden as not relevant for (.+)\.$/, "Paslėpta eilučių: $1 (nesvarbu šiam sektoriui)."], [/^(\d+) rows?$/, "eil.: $1"], [/^Key for (.+)$/, "Svarbu šiam sektoriui"]],
  ru: [[/^(\d) of 5$/, "$1 из 5"], [/^Question (\d) of 3$/, "Вопрос $1 из 3"], [/^(\d+) rows? hidden as not relevant for (.+)\.$/, "Скрыто строк: $1 (не важны для этого сектора)."], [/^(\d+) rows?$/, "строк: $1"], [/^Key for (.+)$/, "Важно для этого сектора"]]
};
const ORIG_TEXT = new WeakMap();
function trString(en) {
  if (LANG === "en") return en;
  const d = I18N[LANG] || {};
  if (d[en]) return d[en];
  for (const [re, rep] of I18N_PATTERNS[LANG] || []) if (re.test(en)) return en.replace(re, rep);
  return en;
}
function translatePage(root) {
  root = root || document.body;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const el = n.parentElement;
    if (!el || el.closest("script,style,textarea,.pair")) continue;
    if (!ORIG_TEXT.has(n)) ORIG_TEXT.set(n, n.nodeValue);
    const orig = ORIG_TEXT.get(n), key = orig.trim();
    if (!key) continue;
    const t = trString(key);
    const next = t === key ? orig : orig.replace(key, t);
    if (n.nodeValue !== next) n.nodeValue = next;
  }
  root.querySelectorAll("[placeholder]").forEach((el) => {
    if (!el.dataset.ph) el.dataset.ph = el.placeholder;
    el.placeholder = trString(el.dataset.ph);
  });
  document.documentElement.lang = LANG;
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === LANG));
}
function setLang(l) { LANG = l; localStorage.setItem(LANG_KEY, l); if (typeof renderAll === "function") renderAll(); translatePage(); }
// translate a template with {name} slots; slot values are translated too (country and sector names)
function T(tpl, vars) {
  let s = trString(tpl);
  for (const k in vars || {}) s = s.split("{" + k + "}").join(typeof vars[k] === "string" ? trString(vars[k]) : vars[k]);
  return s;
}
