// Language switch: English is the source. Text nodes and placeholders are swapped by exact match
// with the dictionaries in i18n-lt.js and i18n-ru.js. Anything without a translation stays in English.
const I18N = { lt: {}, ru: {} };
Object.assign(I18N.lt, { "Admitted": "Įleista", "Admitted for testing": "Įleista testui", "Entry refused": "Atsisakyta įleisti", "score {n}": "balas {n}", "Average market: you need a clear edge.": "Vidutinė rinka: reikia aiškaus pranašumo." });
Object.assign(I18N.ru, { "Admitted": "Въезд разрешён", "Admitted for testing": "Въезд на тест", "Entry refused": "Во въезде отказано", "score {n}": "балл {n}", "Average market: you need a clear edge.": "Средний рынок: нужно явное преимущество." });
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
