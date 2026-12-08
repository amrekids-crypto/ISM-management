// How the start-up sells: who buys, through which channel, at what price.
// These answers change which culture rows count (weights) and add advice to the result.
// Loaded after sectors.js and before app.js.

const BUYERS = [
  { id: "b2c", label: "People (consumers)" },
  { id: "b2b", label: "Companies (B2B)" },
  { id: "both", label: "Both people and companies" }
];
const CHANNELS = [
  { id: "shop", label: "Our own online shop or website" },
  { id: "market", label: "A big marketplace (Amazon, Allegro and similar)" },
  { id: "social", label: "Social media shop (Instagram, TikTok)" },
  { id: "retail", label: "A local distributor or shops that resell us" },
  { id: "store", label: "Our own physical shop there" },
  { id: "team", label: "Our own sales team or office there" }
];
const PRICES = [
  { id: "budget", label: "Cheaper than most rivals" },
  { id: "mid", label: "About the same as rivals" },
  { id: "premium", label: "Premium, more expensive" }
];

// weight overrides on top of the sector (0 hidden, 1 normal, 2 key). Channel wins over buyer.
const SELL_W = {
  b2b: { returns: 0, sunday: 0, hierarchy: 2, punctual: 2, direct: 2, gifts: 1 },
  both: { hierarchy: 1, punctual: 1, direct: 1 },
  market: { payment: 1 },
  social: { ads: 2, payment: 2 },
  retail: { hierarchy: 2, direct: 2, punctual: 2, gifts: 1, payment: 1 },
  store: { wage: 2, leave: 1, firing: 2, sunday: 2, peaks: 2 },
  team: { wage: 2, leave: 2, firing: 2, direct: 2 }
};
function sellWeight(id, base) {
  let w = base;
  const b = SELL_W[S.buyer] || {}, c = SELL_W[S.channel] || {};
  if (b[id] !== undefined) w = b[id];
  if (c[id] !== undefined) w = c[id];
  return w;
}

// the marketplaces most people use in each country
const MARKETPLACES = {
  LT: "Pigu.lt", LV: "220.lv", EE: "Kaup24.ee", FI: "Hobbyhall.fi, Amazon.de",
  PL: "Allegro", DE: "Amazon.de, Otto", AT: "Amazon.de", CH: "Galaxus",
  GB: "Amazon.co.uk", IE: "Amazon.co.uk", FR: "Amazon.fr, Cdiscount", NL: "Bol.com", BE: "Bol.com",
  ES: "Amazon.es", IT: "Amazon.it", SE: "Amazon.se, CDON", CZ: "Alza, Allegro.cz", GR: "Skroutz",
  RO: "eMAG", HU: "eMAG", UA: "Rozetka, Prom.ua", TR: "Trendyol, Hepsiburada",
  US: "Amazon, Etsy for handmade", CA: "Amazon.ca", MX: "Mercado Libre, Amazon.com.mx", BR: "Mercado Livre",
  JP: "Amazon.co.jp, Rakuten", KR: "Coupang", CN: "Tmall Global, JD.com", IN: "Amazon.in, Flipkart",
  SG: "Shopee, Lazada", AU: "Amazon.com.au", AE: "Amazon.ae, Noon", SA: "Noon, Amazon.sa"
};

const CHANNEL_TIP = {
  shop: "With your own shop you handle local payment, language and returns yourself. Those rows count fully.",
  social: "A social shop lives on ads and influencers. Check the local ad and influencer rules before the first post.",
  retail: "A distributor or shop keeps part of the price but already knows the buyers. Meet the person who decides, not only your contact.",
  store: "A physical shop means rent, staff and local opening-hour rules. Try a pop-up or online sales first.",
  team: "Hiring locally brings local wage, holiday and contract rules. Start with one freelancer or an agency."
};
const BUYER_TIP = {
  b2b: "Companies decide slowly and in meetings, so plan more test weeks than for consumers and count meetings, not only sign-ups.",
  both: "Test one group first. Selling to people and companies at once doubles the work for a small team."
};

// buyers' spending power, taken from the wage row (1 low to 5 high)
function priceNote() {
  const w = DIMS.find((d) => d.id === "wage");
  if (!w || !w.v[S.home] || !w.v[S.target]) return "";
  const gap = w.v[S.target][0] - w.v[S.home][0];
  const c = COUNTRIES[S.target].name;
  if (S.price === "premium" && gap <= -1) return T("Wages in {c} are lower than at home, so fewer people can pay a premium price. Test a smaller pack or an entry product.", { c });
  if (S.price === "budget" && gap >= 1) return T("Wages in {c} are higher than at home. You may be able to charge more there: test a higher price on part of your ads.", { c });
  if (S.price === "budget") return trString("A low price needs volume. Check that shipping and fees still leave you a margin.");
  if (S.price === "premium") return trString("A premium price needs trust: local reviews, a guarantee and the local language everywhere.");
  return "";
}

function sellingTips() {
  const out = [];
  if (BUYER_TIP[S.buyer]) out.push(trString(BUYER_TIP[S.buyer]));
  if (S.channel === "market") {
    const m = MARKETPLACES[S.target];
    out.push(m ? T("Most used marketplaces in {c}: {m}. They run checkout for you, but you follow their fees and return rules.", { c: COUNTRIES[S.target].name, m })
      : T("Find out which marketplace people in {c} use most before you list.", { c: COUNTRIES[S.target].name }));
  } else if (CHANNEL_TIP[S.channel]) out.push(trString(CHANNEL_TIP[S.channel]));
  const p = priceNote(); if (p) out.push(p);
  return out;
}
const sellLabel = (list, id) => trString((list.find((x) => x.id === id) || list[0]).label);
