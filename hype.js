// Hype Check: is the buzz that gave you the idea really from your target country?
// The founder pastes comments from the TikTok / Instagram / YouTube post. We guess each
// comment's language from its letters, common words and flag emoji, then compare the
// share in the target country's language with the rest. No server, no API keys.

const LANG_NAMES = {
  lt: "Lithuanian", lv: "Latvian", et: "Estonian", pl: "Polish", de: "German", fi: "Finnish", sv: "Swedish",
  no: "Norwegian", da: "Danish", en: "English", fr: "French", nl: "Dutch", es: "Spanish", pt: "Portuguese",
  it: "Italian", uk: "Ukrainian", ru: "Russian", tr: "Turkish", cs: "Czech", hu: "Hungarian", ro: "Romanian",
  el: "Greek", ar: "Arabic", ja: "Japanese", ko: "Korean", zh: "Chinese", hi: "Hindi"
};
// languages people in each country mostly write in
const COUNTRY_LANGS = {
  LT: ["lt"], LV: ["lv"], EE: ["et"], PL: ["pl"], DE: ["de"], AT: ["de"], CH: ["de", "fr", "it"], FI: ["fi"],
  SE: ["sv"], NO: ["no"], DK: ["da"], GB: ["en"], IE: ["en"], US: ["en"], CA: ["en", "fr"], AU: ["en"],
  SG: ["en", "zh"], FR: ["fr"], BE: ["fr", "nl"], NL: ["nl"], ES: ["es"], MX: ["es"], PT: ["pt"], BR: ["pt"],
  IT: ["it"], UA: ["uk"], TR: ["tr"], CZ: ["cs"], HU: ["hu"], RO: ["ro"], GR: ["el"], AE: ["ar"], SA: ["ar"],
  JP: ["ja"], KR: ["ko"], CN: ["zh"], IN: ["hi", "en"]
};
// letters that point to one language (strong signal)
const HYPE_CHARS = {
  lt: /[ėįųū]/g, lv: /[āēīģķļņ]/g, et: /õ/g, pl: /[łśźżćń]/g, cs: /[řůě]/g, hu: /[őű]/g, ro: /[ășț]/g,
  tr: /[ğış]/g, de: /ß/g, da: /[æø]/g, sv: /å/g, fr: /[çœèêû]/g, es: /[ñ¿¡]/g, pt: /[ãõ]/g
};
// short common words (weak signal, needed for text without special letters)
const HYPE_WORDS = {
  en: "the and is this i you love want where buy need so wow it my can how much please".split(" "),
  de: "und ich ist nicht das wo kaufen wie viel schön auch haben will gibt".split(" "),
  nl: "het een niet ik wil waar mooi kopen ook heel dit".split(" "),
  fr: "je est pas et c'est très où acheter le les une veux trop magnifique".split(" "),
  es: "que es muy quiero dónde donde comprar el la me encanta precio hermoso".split(" "),
  pt: "não que muito eu onde comprar lindo quero amei preço demais".split(" "),
  it: "che è non molto voglio dove bello comprare sono questo bellissimo".split(" "),
  pl: "jest nie gdzie kupić chcę super i w to ile piękne bardzo".split(" "),
  lt: "labai kur noriu nusipirkti ir gražu nėra kiek kaina".split(" "),
  lv: "ļoti kur gribu nopirkt un skaisti cik maksā".split(" "),
  et: "väga kus tahan osta ja ilus kui palju".split(" "),
  fi: "tosi missä haluan ostaa ja ihana on paljonko".split(" "),
  sv: "jag och inte vill köpa var fin hur mycket".split(" "),
  da: "jeg og ikke vil købe hvor fin".split(" "),
  no: "jeg og ikke vil kjøpe hvor fin".split(" "),
  cs: "je není chci koupit kde krásné moc".split(" "),
  hu: "nagyon hol szeretném venni és szép mennyi".split(" "),
  ro: "este foarte unde vreau și frumos cât".split(" "),
  tr: "çok nerede istiyorum almak ve güzel bu fiyat".split(" "),
  uk: "дуже де хочу купити це скільки гарно".split(" "),
  ru: "очень где хочу купить это сколько красиво".split(" ")
};

function hypeLangOf(line) {
  const t = line.toLowerCase();
  // flag emoji: two regional indicator letters name a country
  const flag = [...line.matchAll(/([\u{1F1E6}-\u{1F1FF}])([\u{1F1E6}-\u{1F1FF}])/gu)].map((m) =>
    String.fromCharCode(m[1].codePointAt(0) - 0x1F1E6 + 65) + String.fromCharCode(m[2].codePointAt(0) - 0x1F1E6 + 65));
  for (const code of flag) if (COUNTRY_LANGS[code]) return COUNTRY_LANGS[code][0];
  if (/[가-힯]/.test(t)) return "ko";
  if (/[぀-ヿ]/.test(t)) return "ja";
  if (/[一-鿿]/.test(t)) return "zh";
  if (/[؀-ۿ]/.test(t)) return "ar";
  if (/[ऀ-ॿ]/.test(t)) return "hi";
  if (/[Ͱ-Ͽ]/.test(t)) return "el";
  if (/[Ѐ-ӿ]/.test(t)) return /[ієїґ]/.test(t) ? "uk" : "ru";
  const score = {};
  Object.entries(HYPE_CHARS).forEach(([l, re]) => { const n = (t.match(re) || []).length; if (n) score[l] = (score[l] || 0) + 3 * n; });
  const words = t.split(/[^\p{L}']+/u).filter(Boolean);
  Object.entries(HYPE_WORDS).forEach(([l, list]) => { const n = words.filter((w) => list.includes(w)).length; if (n) score[l] = (score[l] || 0) + n; });
  // ä ö ü without other clues: German, Finnish, Swedish or Estonian; keep the word winner
  const best = Object.entries(score).sort((a, b) => b[1] - a[1])[0];
  return best ? best[0] : null;
}

function hypeData() {
  const lines = (S.hypeText || "").split("\n").map((x) => x.trim()).filter((x) => x.length > 1);
  if (!lines.length) return null;
  const counts = {}; let unknown = 0;
  lines.forEach((l) => { const g = hypeLangOf(l); if (g) counts[g] = (counts[g] || 0) + 1; else unknown++; });
  const known = lines.length - unknown;
  const share = (langs) => known ? Math.round((langs.reduce((a, l) => a + (counts[l] || 0), 0) / known) * 100) : 0;
  const tLangs = COUNTRY_LANGS[S.target] || [], hLangs = COUNTRY_LANGS[S.home] || [];
  const target = share(tLangs), home = share(hLangs);
  const english = tLangs.includes("en");
  const cls = !known ? "" : english ? "yellow" : target >= 25 ? "green" : target >= 8 ? "yellow" : "red";
  const c = COUNTRIES[S.target].name;
  const msg = !known ? trString("We couldn't tell the language of these comments. Paste more of them.")
    : english ? T("{p}% of comments are in English, but English comments can come from anywhere. Look for local cities, prices or delivery questions.", { p: target })
    : cls === "green" ? T("Real local interest: {p}% of comments are in the language of {c}.", { p: target, c })
    : cls === "yellow" ? T("Mixed audience: only {p}% of comments are in the language of {c}. Test carefully.", { p: target, c })
    : T("Global hype, not local demand: only {p}% of comments are in the language of {c}. Views are not buyers.", { p: target, c });
  const list = Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([l, n]) => ({ l, n, p: Math.round((n / known) * 100), mine: tLangs.includes(l) ? "target" : hLangs.includes(l) ? "home" : "" }));
  return { total: lines.length, known, unknown, target, home, cls, msg, list };
}

function hypeHtml() {
  const h = hypeData();
  if (!h) return "";
  const bars = h.list.slice(0, 6).map((x) => {
    const col = x.mine === "target" ? "var(--cover)" : x.mine === "home" ? "var(--ink)" : "var(--muted)";
    const who = x.mine === "target" ? ` <span class="tag">(${esc(trString(COUNTRIES[S.target].name))})</span>` : x.mine === "home" ? ` <span class="tag">(${esc(trString("home"))})</span>` : "";
    return `<div class="bar"><span class="lbl">${esc(trString(LANG_NAMES[x.l]))}${who}</span><span class="track"><span class="fill" style="display:block;width:${x.p}%;background:${col}"></span></span><span>${x.n}</span></div>`;
  }).join("");
  return `<p class="tag">${esc(T("{n} comments read, language found for {k}.", { n: h.total, k: h.known }))}</p>${bars}<div class="verdict ${h.cls}">${esc(h.msg)}</div>
    <p class="tag">${esc(trString("We guess the language from letters, common words and flag emoji. Language shows who writes, not where they live."))}</p>`;
}

const HYPE_DEMO = [
  "where can i buy this??", "omg I need this dress 😍", "link please", "how much is shipping to the US 🇺🇸",
  "so pretty, love the colour", "Do you ship to Canada?", "this is giving summer vibes", "need it in black",
  "¿dónde lo puedo comprar? 😍", "quiero uno así", "que lindo, quanto custa no Brasil?", "amei demais 🇧🇷",
  "Gdzie można to kupić? Wysyłacie do Polski?", "piękne, ile kosztuje?", "Labai gražu, kur nusipirkti?",
  "c'est trop beau, vous livrez en France ?", "wie viel kostet das?", "bellissimo! 🇮🇹", "😍😍😍", "love it"
].join("\n");

// ---------- fetch comments from a link ----------
// YouTube has an open API (needs a free key that stays in this browser, never in the repo).
// TikTok and Instagram only show comments to logged-in users, so a website can't read them.
const YT_KEY = "culturefit-ytkey";
function videoSource(url) {
  const u = (url || "").trim();
  const yt = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (yt) return { kind: "youtube", id: yt[1] };
  if (/tiktok\.com|instagram\.com|facebook\.com|fb\.watch|x\.com|twitter\.com/i.test(u)) return { kind: "closed" };
  return u ? { kind: "other" } : { kind: "none" };
}
async function fetchYouTubeComments(id, key, pages = 3) {
  const out = []; let token = "";
  for (let i = 0; i < pages; i++) {
    const url = `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&maxResults=100&order=relevance&textFormat=plainText&videoId=${id}&key=${encodeURIComponent(key)}${token ? "&pageToken=" + token : ""}`;
    const r = await fetch(url);
    const j = await r.json().catch(() => ({}));
    if (!r.ok) {
      const why = (j.error && j.error.errors && j.error.errors[0] && j.error.errors[0].reason) || "";
      const e = new Error(why || String(r.status)); e.reason = why; throw e;
    }
    (j.items || []).forEach((it) => out.push(it.snippet.topLevelComment.snippet.textOriginal.replace(/\s*\n+\s*/g, " ").trim()));
    token = j.nextPageToken; if (!token) break;
  }
  return out.filter(Boolean);
}
function ytErrorText(e) {
  const r = e.reason || "";
  if (/commentsDisabled/.test(r)) return "Comments are turned off for this video.";
  if (/videoNotFound/.test(r)) return "Video not found. Check the link.";
  if (/quota/i.test(r)) return "The daily YouTube limit for this key is used up. Try again tomorrow or paste the comments.";
  if (/keyInvalid|badRequest|forbidden|accessNotConfigured|API_KEY/i.test(r) || /^40[03]$/.test(e.message)) return "YouTube didn't accept the key. Check it and that YouTube Data API v3 is turned on for it.";
  return "Couldn't load comments. Check your internet connection or paste the comments.";
}
