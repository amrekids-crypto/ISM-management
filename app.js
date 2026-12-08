// CultureFit app logic. All state lives in localStorage, no server.
const $ = (id) => document.getElementById(id);
const KEY = "culturefit-v1";

const defaults = {
  step: 1, gut: 7, home: "LT", target: "LV", sector: "fashion", product: "", reason: "data", buyer: "b2c", channel: "shop", price: "mid",
  strengths: [], weaknesses: [], cats: CATEGORIES.map((c) => c.id),
  forces: Object.assign({}, SECTORS[0].forces),
  diag: "", policy: "", actions: "",
  rogers: { advantage: 3, simplicity: 3, trialability: 3, observability: 3 },
  budget: 500, weeks: 4, targetWeek: 10,
  stopRule: "Stop if we reach less than 50% of target for 2 weeks in a row, or spend the full budget.",
  log: [], done: [], hypeText: "", hypeUrl: ""
};
let S = Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY) || "{}"));
// a shared link carries all answers in the URL (#s=...), no server needed
const fromLink = (() => {
  const m = location.hash.match(/^#s=(.+)$/);
  if (!m) return false;
  try { S = Object.assign({}, defaults, JSON.parse(decodeURIComponent(escape(atob(m[1]))))); S.step = 4; return true; } catch (e) { return false; }
})();
function shareUrl() {
  const keep = Object.assign({}, S); delete keep.step;
  return location.href.split("#")[0] + "#s=" + btoa(unescape(encodeURIComponent(JSON.stringify(keep))));
}
if (!SECTORS.some((x) => x.id === S.sector)) S.sector = SECTORS[0].id;
if (!S.forcesTouched) S.forces = Object.assign({}, (SECTORS.find((x) => x.id === S.sector) || SECTORS[0]).forces);
if (!BUYERS.some((x) => x.id === S.buyer)) S.buyer = "b2c";
if (!CHANNELS.some((x) => x.id === S.channel)) S.channel = "shop";
if (!PRICES.some((x) => x.id === S.price)) S.price = "mid";
if (!COUNTRIES[S.home]) S.home = "LT";
if (!COUNTRIES[S.target] || S.target === S.home) S.target = Object.keys(COUNTRIES).find((k) => k !== S.home);
S.strengths = (S.strengths || []).filter((x) => STRENGTHS.includes(x));
S.weaknesses = (S.weaknesses || []).filter((x) => WEAKNESSES.includes(x));
S.done = Array.isArray(S.done) ? S.done : [];
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const C = (code) => COUNTRIES[code].name;
const flagUrl = (code) => `flags/${code.toLowerCase()}.svg`;
const STATUS_TXT = { green: "Acceptable", yellow: "Risky", red: "Not acceptable" };
const STATUS_PTS = { green: 1, yellow: 0.5, red: 0 };

// ---------- core calculations ----------
function statusOf(dim) {
  const h = dim.v[S.home], t = dim.v[S.target];
  if (dim.type === "match") return h[0] === t[0] ? "green" : dim.mismatch;
  const gap = Math.abs(h[0] - t[0]);
  return gap <= 1 ? "green" : gap === 2 ? "yellow" : "red";
}
function reason() { return REASONS.find((x) => x.id === S.reason) || REASONS[0]; }
function sector() { return SECTORS.find((x) => x.id === S.sector) || SECTORS[0]; }
function weight(d) { const w = sector().weights[d.id]; return sellWeight(d.id, w === undefined ? 1 : w); }
function hasData(d) { return d.v[S.home] && d.v[S.target]; }
function checkedDims() { return DIMS.filter((d) => S.cats.includes(d.cat) && weight(d) > 0 && hasData(d)); }
function weightedFit(ds) {
  const tw = ds.reduce((a, d) => a + weight(d), 0);
  if (!tw) return 0;
  return Math.round((ds.reduce((a, d) => a + weight(d) * STATUS_PTS[statusOf(d)], 0) / tw) * 100);
}
function cultureScore() { return weightedFit(checkedDims()); }
// keywords that show a plan deals with a culture row (Rumelt check)
const KW = {
  colours: ["colour", "color", "white", "green", "design"], numbers: ["number", "four", "pack", "price"],
  religion: ["relig", "modest", "halal", "alcohol", "pork", "ramadan"], gifts: ["gift"],
  punctual: ["punctual", "on time", "late"], direct: ["direct", "polite", "feedback", "communicat"],
  hierarchy: ["hierarch", "senior", "consensus", "decision", "owner"], leave: ["holiday", "leave", "vacation"],
  wage: ["wage", "salary", "labour cost", "labor cost", "hire", "hiring"], firing: ["contract", "dismiss", "freelanc", "hire"],
  payment: ["paymen", "checkout", "blik", "paypal", "ideal", "swish", "vipps", "mobilepay", "bizum", "konbini", "paypay", "alipay", "wechat", "upi", "paynow", "interac", "cash on delivery", "invoice", "klarna"],
  returns: ["return", "refund"], language: ["translat", "language", "localis", "localiz"],
  data: ["gdpr", "privacy", "personal data", "pdpl", "appi", "ccpa"], ads: ["advert", "influencer", "#ad", "permit", "werbung"],
  entry: ["customs", "duty", "duties", "vat", "licen", "import", "tax"],
  peaks: ["season", "calendar", "ramadan", "golden week", "singles", "11.11", "diwali", "black friday", "christmas", "holiday"],
  sunday: ["sunday", "weekend", "opening hours", "online only"]
};
// the same check for plans written in Russian or Lithuanian
const KW_LOCAL = {
  colours: ["цвет", "дизайн", "spalv", "dizain"], numbers: ["числ", "цифр", "skaič"], religion: ["религ", "халял", "relig", "halal"],
  gifts: ["подар", "dovan"], punctual: ["пункту", "опозд", "vėluo", "punktual"], direct: ["прям", "вежлив", "tiesmuk", "mandag"],
  hierarchy: ["иерарх", "решени", "руковод", "hierarch", "sprend", "vadov"], leave: ["отпуск", "atostog"],
  wage: ["зарплат", "найм", "atlygin", "samd"], firing: ["договор", "контракт", "фрилан", "sutart", "laisvai samdom"],
  payment: ["оплат", "платеж", "платёж", "mokėj", "apmokėj"], returns: ["возврат", "grąžin"],
  language: ["перевод", "перевед", "язык", "išvers", "vert", "kalb"], data: ["данн", "конфиденц", "duomen", "privatum"],
  ads: ["реклам", "блогер", "инфлюенс", "reklam", "influenc"], entry: ["тамож", "пошлин", "налог", "лиценз", "ндс", "muit", "mokesč", "licenc", "pvm"],
  peaks: ["сезон", "праздн", "распрод", "sezon", "švent", "išpardav"], sunday: ["воскрес", "выходн", "sekmad", "savaitgal"]
};
Object.keys(KW_LOCAL).forEach((k) => { KW[k] = (KW[k] || []).concat(KW_LOCAL[k]); });
// what to do about each row when it is a threat (TOWS ST moves)
const FIX = {
  colours: "Redesign colours and visuals with a local designer before launch.",
  numbers: "Change pack sizes and prices that use unlucky numbers.",
  religion: "Check every ad and photo against local religious norms.",
  gifts: "Learn the local gift etiquette before the first partner meeting.",
  punctual: "Plan meetings around local time habits; confirm the day before.",
  direct: "Adapt how you give feedback and say no; brief the team on local style.",
  hierarchy: "Find out who really decides and meet that person, not only the contact.",
  leave: "Budget for local holiday rules before hiring anyone.",
  wage: "Start with freelancers or an agency instead of local staff.",
  firing: "Use contractors first; take local legal advice before hiring.",
  payment: "Add the local payment method to checkout before spending on ads.",
  returns: "Write a return policy that meets local law and buyer habits.",
  language: "Translate the shop, labels and support into the local language.",
  data: "Check data-protection rules before collecting customer data.",
  ads: "Check local ad and influencer rules before the first campaign.",
  entry: "Price in customs, duties and local tax; get the needed licence.",
  peaks: "Time the launch around the local shopping calendar.",
  sunday: "Sell online first; plan deliveries and shop hours around Sunday rules."
};
const STR_MOVE = {
  "Low price": "Lead with price: compare yourself openly with local rivals.",
  "High quality": "Sell on quality: show materials, tests and a guarantee in the local language.",
  "Unique product": "Show what locals can't buy elsewhere; aim at innovators first.",
  "Eco or sustainable product": "Use the eco angle where buyers pay for it; back it with a real certificate.",
  "Already selling well at home": "Copy what works at home: same best-seller, same ad, translated.",
  "Good reviews and loyal customers": "Translate your best reviews and ask happy customers abroad for new ones.",
  "Strong social media": "Reach early adopters on social media, in the local language.",
  "Fast delivery": "Promise and prove fast delivery; put the delivery time on every ad.",
  "Digital product, no shipping": "Launch online in days: no customs or delivery, test with paid ads first.",
  "Team speaks English": "Handle support and partners in English while you translate the shop.",
  "Founders know the industry": "Use your industry contacts to find the first local buyer or partner."
};
const WEAK_MOVE = {
  "Small budget": "Cap the first test at the budget you set and start online only.",
  "No sales yet at home": "Prove the product at home first, or run the foreign test as your very first market test.",
  "No local language speaker": "Hire a freelance translator or native student for shop and ads.",
  "No local partner": "Find one local partner (reseller, influencer, marketplace) before scaling.",
  "No brand abroad": "Borrow trust: marketplaces, local reviews, small influencers.",
  "Team of 1 to 3 people": "Use a marketplace or agency so the team stays small.",
  "Founders also study or work": "Pick one market and a test that needs under 5 hours a week.",
  "Slow or costly shipping": "Use a local fulfilment centre or marketplace warehouse, or start with pre-orders.",
  "No legal or tax know-how": "Pay for one hour with a local accountant before the first sale.",
  "Product is hard to adapt": "Choose a market where few culture rows are red, so less needs changing.",
  "Support only in our time zone": "Set clear reply times and use a chatbot or FAQ in the local language."
};
// the market most similar to home for this sector (for WT and next-step advice)
function closestMarket() {
  const keep = S.target; let best = null, bestScore = -1;
  Object.keys(COUNTRIES).forEach((k) => {
    if (k === S.home) return;
    S.target = k; const sc = cultureScore();
    if (sc > bestScore) { bestScore = sc; best = k; }
  });
  S.target = keep;
  return { code: best, score: bestScore };
}

function sectorTips() {
  const t = sector().tips, eu = EU_CODES.includes(S.target);
  return [...(t.all || []), ...(eu ? t.EU || [] : t.nonEU || []), ...(t[S.target] || [])];
}
function marketScore() {
  const vals = Object.values(S.forces);
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  return Math.round(100 - ((avg - 1) / 4) * 100);
}
function adoptionScore() {
  const comp = 1 + (cultureScore() / 100) * 4;
  const vals = [S.rogers.advantage, comp, S.rogers.simplicity, S.rogers.trialability, S.rogers.observability];
  return Math.round(((vals.reduce((a, b) => a + b, 0) / 5 - 1) / 4) * 100);
}

// ---------- step 1 ----------
function initSetup() {
  const opts = Object.keys(COUNTRIES).map((k) => `<option value="${k}">${C(k)}</option>`).join("");
  $("home").innerHTML = opts; $("target").innerHTML = opts;
  $("reason").innerHTML = REASONS.map((x) => `<option value="${x.id}">${esc(x.label)}</option>`).join("");
  const opt = (list) => list.map((x) => `<option value="${x.id}">${esc(x.label)}</option>`).join("");
  $("buyer").innerHTML = opt(BUYERS); $("channel").innerHTML = opt(CHANNELS); $("price").innerHTML = opt(PRICES);
  ["home", "target", "product", "reason", "buyer", "channel", "price"].forEach((id) => {
    $(id).value = S[id];
    $(id).addEventListener("input", () => {
      const prev = S[id];
      S[id] = $(id).value;
      if (S.home === S.target) {
        if (id === "home") S.target = prev !== S.home ? prev : Object.keys(COUNTRIES).find((k) => k !== S.home);
        else S.home = prev !== S.target ? prev : Object.keys(COUNTRIES).find((k) => k !== S.target);
        $("home").value = S.home; $("target").value = S.target;
      }
      save(); renderAll();
    });
  });
  const groups = [...new Set(SECTORS.map((x) => x.group))];
  $("sector").innerHTML = groups.map((g) => `<optgroup data-g="${g}" label="${g}">${SECTORS.filter((x) => x.group === g).map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join("")}</optgroup>`).join("");
  $("sector").value = S.sector;
  $("sector").addEventListener("input", () => {
    S.sector = $("sector").value;
    S.forces = Object.assign({}, sector().forces); S.forcesTouched = false;
    FORCES.forEach((f) => { if ($("f_" + f.id)) $("f_" + f.id).value = S.forces[f.id]; });
    save(); renderAll();
  });
  ["hypeText", "hypeUrl"].forEach((id) => {
    $(id).value = S[id] || "";
    $(id).addEventListener("input", () => { S[id] = $(id).value; save(); renderAll(); });
  });
  $("ytKey").value = localStorage.getItem(YT_KEY) || "";
  $("ytKey").addEventListener("input", () => localStorage.setItem(YT_KEY, $("ytKey").value.trim()));
  const showSource = () => {
    const v = videoSource(S.hypeUrl);
    $("ytBox").classList.toggle("hidden", v.kind !== "youtube");
    $("hypeNote").textContent = v.kind === "closed" ? "TikTok and Instagram don't let websites read comments without logging in. Open the post, copy the comments and paste them below." : "";
    translatePage($("hypeNote"));
  };
  $("hypeUrl").addEventListener("input", showSource); showSource();
  $("ytFetch").onclick = async () => {
    const v = videoSource(S.hypeUrl), key = $("ytKey").value.trim(), btn = $("ytFetch");
    if (!key) { $("hypeNote").textContent = "Paste your YouTube API key first."; translatePage($("hypeNote")); return; }
    btn.disabled = true; $("hypeNote").textContent = "Loading comments..."; translatePage($("hypeNote"));
    try {
      const list = await fetchYouTubeComments(v.id, key);
      S.hypeText = list.join("\n"); $("hypeText").value = S.hypeText; save(); renderAll();
      $("hypeNote").textContent = T("Loaded {n} comments.", { n: list.length });
    } catch (e) { $("hypeNote").textContent = ytErrorText(e); translatePage($("hypeNote")); }
    btn.disabled = false;
  };
  $("hypeDemo").onclick = () => { S.hypeText = HYPE_DEMO; $("hypeText").value = HYPE_DEMO; save(); renderAll(); };
  $("hypeClear").onclick = () => { S.hypeText = ""; S.hypeUrl = ""; $("hypeText").value = ""; $("hypeUrl").value = ""; save(); renderAll(); showSource(); };
  $("hypeBox").open = !!S.hypeText || reason().hunch;
  $("reason").addEventListener("input", () => { if (reason().hunch) $("hypeBox").open = true; });
  chipGroup("strengths", STRENGTHS, "strengths");
  chipGroup("weaknesses", WEAKNESSES, "weaknesses");
}
function chipGroup(el, items, key, labelFn) {
  const draw = () => {
    $(el).innerHTML = items.map((it) => {
      const id = typeof it === "string" ? it : it.id;
      const label = labelFn ? labelFn(it) : it;
      return `<button class="chip ${S[key].includes(id) ? "on" : ""}" data-id="${esc(id)}">${esc(label)}</button>`;
    }).join("");
  };
  $(el).addEventListener("click", (e) => {
    const id = e.target.dataset.id; if (!id) return;
    S[key] = S[key].includes(id) ? S[key].filter((x) => x !== id) : [...S[key], id];
    save(); draw(); renderAll();
  });
  draw();
}

// ---------- step 2 ----------
function renderCards() {
  let html = "";
  CATEGORIES.filter((c) => S.cats.includes(c.id)).forEach((c) => {
    const rows = DIMS.filter((d) => d.cat === c.id && weight(d) > 0 && hasData(d));
    if (rows.length) html += `<div class="cathead">${c.name}</div>`;
    rows.forEach((d) => {
      const st = statusOf(d);
      const key = "";
      html += `<div class="card ${st}">
        <div class="t"><span>${esc(d.title)} <span class="tag">PESTEL: ${d.pestel}</span>${key}</span><span class="sr-only">${STATUS_TXT[st]}</span></div>
        <div class="cmp"><div><b>${COUNTRIES[S.home].name} <span>(home)</span></b>${esc(d.v[S.home][1])}</div><div><b>${COUNTRIES[S.target].name}</b>${esc(d.v[S.target][1])}</div></div>
      </div>`;
    });
  });
  const hidden = DIMS.filter((d) => S.cats.includes(d.cat) && weight(d) === 0).length;
  $("cards").innerHTML = html || "<p>Pick at least one area in step 2.</p>";
  const ds = checkedDims();
  const n = (s) => ds.filter((d) => statusOf(d) === s).length;
  $("cultureScore").innerHTML = `<div>Culture Fit Score</div><div class="big">${cultureScore()}/100</div>
    <div>${T("{g} acceptable, {y} risky, {r} not acceptable", { g: n("green"), y: n("yellow"), r: n("red") })}</div>
    <h3>${esc(T("Rules for {s} in {c}", { s: sector().name, c: COUNTRIES[S.target].name }))}</h3>${li(sectorTips(), "No extra sector rules on file. Check with the official regulator.")}`;
}

// ---------- step 3 ----------
function initForces() {
  $("forces").innerHTML = FORCES.map((f) => `<div class="force"><b>${f.q} <span class="tag" id="fv_${f.id}">${S.forces[f.id]} of 5</span></b><div class="tag">${f.name}</div>
    <input type="range" min="1" max="5" step="1" id="f_${f.id}" value="${S.forces[f.id]}">
    <div class="ends"><span>${f.low}</span><span>${f.high}</span></div></div>`).join("");
  FORCES.forEach((f) => $("f_" + f.id).addEventListener("input", (e) => { S.forces[f.id] = +e.target.value; S.forcesTouched = true; save(); renderAll(); }));
}
function renderMarket() {
  const m = marketScore();
  $("marketScore").innerHTML = `<div>Market Attractiveness</div><div class="big">${m}/100</div>
    <div>${m >= 60 ? "The forces are weak enough to make money here." : m >= 40 ? "Average market: you need a clear edge." : "Strong forces: profits will be squeezed."}</div>`;
  const letters = { P: "Political", E: "Economic", S: "Social", T: "Technological", En: "Environmental", L: "Legal" };
  $("pestel").innerHTML = Object.entries(letters).map(([k, name]) => {
    const ds = checkedDims().filter((d) => d.pestel === k);
    if (!ds.length) return `<div class="bar"><span class="lbl">${name}</span><span class="tag">not covered, check it yourself</span></div>`;
    const v = weightedFit(ds);
    const col = ds.length < 2 ? "var(--muted)" : v >= 70 ? "var(--ok)" : v >= 40 ? "var(--risk)" : "var(--no)";
    return `<div class="bar"><span class="lbl">${name}</span><span class="track"><span class="fill" style="display:block;width:${Math.max(v, 3)}%;background:${col}"></span></span><span>${v}</span></div>`;
  }).join("");
}

// ---------- step 4 ----------
function swotData() {
  const ds = checkedDims();
  const greens = ds.filter((d) => statusOf(d) === "green" && weight(d) > 0).sort((a, b) => weight(b) - weight(a));
  const O = greens.length ? [trString("Works like at home:") + " " + greens.slice(0, 4).map((d) => trString(d.title).toLowerCase()).join(", ") + (greens.length > 4 ? " " + T("and {n} more", { n: greens.length - 4 }) : "")] : [];
  FORCES.filter((f) => S.forces[f.id] <= 2).forEach((f) => O.push(trString(f.low) + " (" + trString(f.name).toLowerCase() + ")"));
  const Th = ds.filter((d) => statusOf(d) === "red").slice(0, 4).map((d) => trString(d.title) + ": " + trString(d.v[S.target][1]));
  const yl = ds.filter((d) => statusOf(d) === "yellow");
  const Ty = yl.length ? [trString("Needs adapting:") + " " + yl.map((d) => trString(d.title).toLowerCase()).join(", ")] : [];
  FORCES.filter((f) => S.forces[f.id] >= 4).forEach((f) => Th.push(trString(f.high) + " (" + trString(f.name).toLowerCase() + ")"));
  const W = [...S.weaknesses.map(trString), ...Ty];
  return { S: S.strengths.map(trString), W, O, T: Th };
}
function li(arr, empty) { return arr.length ? "<ul>" + arr.map((x) => `<li>${esc(x)}</li>`).join("") + "</ul>" : `<p class="tag">${empty}</p>`; }
function towsData() {
  const reds = checkedDims().filter((x) => statusOf(x) === "red").sort((a, b) => weight(b) - weight(a));
  const SO = S.strengths.slice(0, 2).map((x) => STR_MOVE[x]).filter(Boolean).map(trString);
  const ST = reds.slice(0, 2).map((x) => FIX[x.id]).filter(Boolean).map(trString);
  const WO = S.weaknesses.slice(0, 2).map((x) => WEAK_MOVE[x]).filter(Boolean).map(trString);
  const alt = closestMarket();
  const WT = S.weaknesses.length && reds.length >= 2 ? [T("{r} red rows plus {w} weak spot(s): keep the test tiny, or compare with {c} (culture fit {f}).", { r: reds.length, w: S.weaknesses.length, c: COUNTRIES[alt.code].name, f: alt.score })] : [];
  return { SO, ST, WO, WT };
}
function renderStrategy() {
  const d = swotData();
  $("swot").innerHTML = `<div><h4>Strengths</h4>${li(d.S, "Pick strengths in step 1")}</div>
    <div><h4>Weaknesses</h4>${li(d.W, "Pick weaknesses in step 1")}</div>
    <div><h4>Opportunities</h4>${li(d.O, "None found")}</div>
    <div><h4>Threats</h4>${li(d.T, "No red flags")}</div>`;
  const { SO, ST, WO, WT } = towsData();
  $("tows").innerHTML = `<div><h4>SO: use strengths on opportunities</h4>${li(SO, "Pick strengths in question 1")}</div>
    <div><h4>ST: use strengths to block threats</h4>${li(ST, "No red rows to block")}</div>
    <div><h4>WO: fix weaknesses with opportunities</h4>${li(WO, "Pick weaknesses in question 1")}</div>
    <div><h4>WT: avoid the danger zone</h4>${li(WT, "No danger zone found")}</div>`;
  renderRumelt();
}
function rumeltData() {
  const problems = [];
  const all = (S.diag + " " + S.policy + " " + S.actions).toLowerCase();
  const reds = checkedDims().filter((d) => statusOf(d) === "red");
  const hunch = S.diag.trim().length < 40;
  if (reason().hunch && hunch) problems.push(reason().rumelt);
  if (S.diag.trim().length < 20) problems.push("No real diagnosis. Name the main problem in this market.");
  if (S.policy.trim().length < 15) problems.push("No guiding policy. Say how you will deal with the problem.");
  const acts = S.actions.split("\n").filter((x) => x.trim());
  if (acts.length < 2) problems.push("Fewer than 2 concrete actions.");
  const fluff = FLUFF.filter((f) => all.includes(f));
  if (fluff.length) problems.push(T("Fluff words found: {w}. Rumelt calls this bad strategy.", { w: fluff.join(", ") }));
  const STOP = ["people", "rules", "prices", "packs", "makes", "decision", "local", "methods", "shop", "labels", "support", "customer", "market"];
  const words = (t) => t.toLowerCase().replace(/[^\p{L} ]/gu, " ").split(" ").filter((w) => w.length > 4 && !STOP.includes(w)).map((w) => w.slice(0, 6));
  const keys = (d) => [d.id, ...words(d.title), ...(I18N.lt[d.title] ? words(I18N.lt[d.title]) : []), ...(I18N.ru[d.title] ? words(I18N.ru[d.title]) : [])];
  const ignored = reds.filter((d) => !keys(d).concat(KW[d.id] || []).some((k) => all.includes(k)));
  if (reds.length && ignored.length === reds.length) problems.push(T("Your plan ignores all {n} red rows (e.g. \"{t}\").", { n: reds.length, t: reds[0].title }));
  const cls = problems.length === 0 ? "green" : problems.length <= 2 ? "yellow" : "red";
  const head = cls === "green" ? "Good strategy: diagnosis, policy and actions fit together." : cls === "yellow" ? "Weak strategy: fix these first." : "Bad strategy (Rumelt): this is a hunch, not a plan.";
  return { cls, head, problems };
}
function renderRumelt() {
  const { cls, head, problems } = rumeltData();
  $("rumelt").className = "hidden"; $("rumelt").dataset.cls = cls;
  $("rumelt").innerHTML = `<b>${head}</b>${li(problems, "")}`;
}

// ---------- step 5 ----------
function drawCurve() {
  const pts = [];
  for (let x = 0; x <= 320; x += 4) { const z = (x - 160) / 50; pts.push([x, 125 - 105 * Math.exp(-z * z / 2)]); }
  const seg = [[0, 60, "#5e1b2b", "Innovators 2.5%"], [60, 110, "#8c4a57", "Early adopters 13.5%"], [110, 160, "#c5cec9", "Early majority 34%"], [160, 210, "#d4dbd7", "Late majority 34%"], [210, 320, "#e1e6e3", "Laggards 16%"]];
  let svg = "";
  seg.forEach(([a, b, col]) => {
    const p = pts.filter(([x]) => x >= a && x <= b);
    svg += `<path d="M${a},125 ${p.map(([x, y]) => `L${x},${y.toFixed(1)}`).join(" ")} L${b},125 Z" fill="${col}"/>`;
  });
  svg += `<text x="10" y="14" font-size="10" font-weight="700" fill="#5e1b2b">Test target: first 16%</text>`;
  $("curve").innerHTML = svg;
}
function initRogers() {
  $("rogers").innerHTML = ROGERS.map((r) => r.id === "compatibility"
    ? `<div id="compVal" class="hidden"></div>`
    : `<div class="force"><b>${r.q} <span class="tag" id="rv_${r.id}">${S.rogers[r.id]} of 5</span></b><div class="tag">${r.name}</div><input type="range" min="1" max="5" id="r_${r.id}" value="${S.rogers[r.id]}"></div>`).join("");
  ROGERS.filter((r) => r.id !== "compatibility").forEach((r) => $("r_" + r.id).addEventListener("input", (e) => { S.rogers[r.id] = +e.target.value; save(); renderAll(); }));
  ["budget", "weeks", "targetWeek", "stopRule"].forEach((id) => {
    $(id).value = S[id];
    $(id).addEventListener("input", () => { S[id] = $(id).type === "number" ? +$(id).value : $(id).value; save(); renderAll(); });
  });
  ["diag", "policy", "actions"].forEach((id) => {
    $(id).value = S[id];
    $(id).addEventListener("input", () => { S[id] = $(id).value; save(); renderRumelt(); renderResult(); });
  });
  $("addLog").onclick = () => {
    if ($("logSpent").value === "" || $("logResult").value === "") return alert(trString("Enter spend and sign-ups."));
    S.log.push({ spent: +$("logSpent").value, result: +$("logResult").value, note: $("logNote").value });
    $("logSpent").value = $("logResult").value = $("logNote").value = "";
    save(); renderAll();
  };
  $("demoLog").onclick = () => {
    S.log = DEMO_WEEKS.map((w) => Object.assign({}, w));
    save(); renderAll();
  };
  $("clearLog").onclick = () => { S.log = []; save(); renderAll(); };
}
const DEMO_WEEKS = [{ spent: 120, result: 4, note: "English ads, almost no sign-ups" },
  { spent: 110, result: 6, note: "Switched ads to local language" },
  { spent: 100, result: 14, note: "Added local payment method, conversion doubled" }];
// what the test block looks like once weeks are logged (budget €500, target 10 a week)
function testExampleHtml() {
  const keep = { log: S.log, budget: S.budget, targetWeek: S.targetWeek, weeks: S.weeks };
  Object.assign(S, { log: DEMO_WEEKS, budget: 500, targetWeek: 10, weeks: 4 });
  const v = testVerdict();
  Object.assign(S, keep);
  return `<p>${trString("Nothing logged yet. After you launch, add one row a week in \"Track your test\" below.")}</p>
    <p class="tag">${trString("Example: budget €500, target 10 sign-ups a week.")}</p>
    <ul>${DEMO_WEEKS.map((w, i) => `<li>${esc(T("Week {n}: spent €{s}, {r} sign-ups.", { n: i + 1, s: w.spent, r: w.result }))} ${esc(trString(w.note))}</li>`).join("")}</ul>
    <div class="verdict ${v.cls}">${esc(trString(v.txt))}</div>`;
}
function testVerdict() {
  if (!S.log.length) return null;
  const spent = S.log.reduce((a, w) => a + w.spent, 0);
  const tgt = Math.max(1, +S.targetWeek || 0), bud = +S.budget || 0;
  const last2 = S.log.slice(-2);
  const weak = last2.length === 2 && last2.every((w) => w.result < tgt * 0.5);
  const changes = S.log.filter((w) => /chang|switch|add|drop|mov|new|pivot|stop|start|replac|tri|test|измен|помен|перев|переш|добав|убра|замен|попроб|тест|запуст|pakeit|perėj|pridėj|išbraukė|pakeitė|išband|test|pradėj|nauj/i.test(w.note)).length;
  const lastHit = S.log[S.log.length - 1].result >= tgt;
  if (bud > 0 && spent >= bud && lastHit) return { cls: "yellow", txt: T("Budget used up (€{s} of €{b}), but the last week hit the target. Decide on purpose whether to raise the budget: don't let sunk costs decide (escalation of commitment).", { s: spent, b: S.budget }) };
  if (bud > 0 && spent >= bud) return { cls: "red", txt: T("Budget cap hit (€{s} of €{b}). Stop rule says: stop and review. Don't escalate commitment.", { s: spent, b: S.budget }) };
  if (weak) return { cls: "red", txt: "Two weeks in a row below 50% of target. Stop rule says: stop or change the plan." };
  if (S.log.length >= Math.max(1, +S.weeks || 0) && !lastHit) return { cls: "red", txt: T("The planned {w}-week test is over and the target was not reached. Decide now: stop, or write a new plan. Don't just keep going.", { w: S.weeks }) };
  if (lastHit && changes) return { cls: "green", txt: T("Emergent strategy is working: you changed course {n} time(s) and the last week hit the target. Write the new plan down: it becomes your deliberate strategy.", { n: changes }) };
  if (lastHit) return { cls: "green", txt: "Deliberate strategy on track: the plan works as written." };
  return { cls: "yellow", txt: T("Below target, still within budget (€{s} of €{b}). Keep testing, log what you change.", { s: spent, b: S.budget }) };
}
function renderTest() {
  $("compVal").innerHTML = `<b>${(1 + (cultureScore() / 100) * 4).toFixed(1)} / 5</b>`;
  const a = adoptionScore();
  $("adoption").innerHTML = `<div>Adoption Potential (Rogers)</div><div class="big">${a}/100</div><div>${a >= 65 ? "Likely to spread fast among early adopters." : a >= 40 ? "Will spread slowly; make it easier to try." : "Hard to adopt; rethink the product for this market."}</div>`;
  let spent = 0;
  $("log").innerHTML = S.log.length ? `<table><tr><th>Week</th><th>Spent</th><th>Total</th><th>Sign-ups</th><th>vs target</th><th>Note</th></tr>${S.log.map((w, i) => {
    spent += w.spent; const pct = S.targetWeek > 0 ? Math.round((w.result / S.targetWeek) * 100) : "-";
    return `<tr><td>${i + 1}</td><td>€${w.spent}</td><td>€${spent}</td><td>${w.result}</td><td>${pct === "-" ? "-" : pct + "%"}</td><td>${esc(w.note)}</td></tr>`;
  }).join("")}</table>` : "";
  const v = testVerdict();
  $("mintz").className = "verdict " + (v ? v.cls : "");
  $("mintz").innerHTML = v ? v.txt : "No weeks logged yet. The plan above is your deliberate strategy.";
}

// ---------- result ----------
function nextStep(cls, reds) {
  const why = reason().advice ? T("You picked {c} because {r}.", { c: COUNTRIES[S.target].name, r: reason().short }) + " " + T(reason().advice, { T: COUNTRIES[S.target].name }) : "";
  const alt = closestMarket();
  const altTxt = alt.code !== S.target ? " " + T("For comparison: {c} has the best culture fit for you ({f}).", { c: COUNTRIES[alt.code].name, f: alt.score }) : "";
  const first = reds[0] ? FIX[reds[0].id] : "Prepare the shop and ads in the local language.";
  const step = cls === "red" ? trString("Don't spend money here yet.") + altTxt
    : cls === "yellow" ? T("Step 1: {f} Step 2: run your €{b}, {w}-week test aimed at early adopters and follow the stop rule.", { f: first, b: S.budget, w: S.weeks }) + altTxt
    : T("Run your €{b}, {w}-week test now and log every week below.", { b: S.budget, w: S.weeks });
  return { why, step };
}
function nextStepHtml(cls, reds) {
  const { why, step } = nextStep(cls, reds);
  return (why ? `<p><b>${trString("About your reason.")}</b> ${esc(why)}</p>` : "") + `<p>${esc(step)}</p>`;
}
function decision() {
  const c = cultureScore(), m = marketScore(), a = adoptionScore();
  const total = Math.round(c * 0.4 + m * 0.35 + a * 0.25);
  const reds = checkedDims().filter((d) => statusOf(d) === "red");
  const yell = checkedDims().filter((d) => statusOf(d) === "yellow");
  let verdict, cls;
  if (total >= 70 && reds.length <= 1) { verdict = "Go: start with a small test"; cls = "green"; }
  else if (total >= 45) { verdict = "Test small before spending more"; cls = "yellow"; }
  else { verdict = "No-go for now"; cls = "red"; }
  if (reason().hunch && cls === "green") { verdict = "Test small before spending more"; cls = "yellow"; }
  const byKey = (a, b) => (weight(b) - weight(a)) || ((a.id === "sunday") - (b.id === "sunday"));
  const ordered = [...reds.sort(byKey), ...yell.sort(byKey)];
  const fixes = [...ordered.filter((d) => d.id !== "sunday"), ...ordered.filter((d) => d.id === "sunday")].slice(0, 3).map((d) => `${trString(d.title)}: ${trString(d.v[S.target][1])}`);
  return { c, m, a, total, reds, yell, verdict, cls, fixes };
}
function gutScore() { return (S.gut || 7) * 10; }
function gutMsg(total) {
  const g = gutScore(), gap = g - total;
  const msg = gap >= 25 ? trString("You are much more sure than the facts are. This gap is how start-ups keep spending after the signals say stop (escalation of commitment). Let the test decide, not the feeling.")
    : gap <= -25 ? trString("The facts look better than you feel. Your doubts may be about something the app doesn't check: write them down as test questions.")
    : trString("Your feeling roughly matches the evidence. Good: now let the small test confirm it.");
  const cls = gap >= 25 ? "red" : gap <= -25 ? "yellow" : "green";
  return { msg, cls };
}
function gutHtml(total) {
  const g = gutScore(), { msg, cls } = gutMsg(total);
  return `<div class="bar"><span class="lbl">${trString("Your gut feeling")}</span><span class="track"><span class="fill" style="display:block;width:${g}%;background:var(--cover)"></span></span><span>${g}</span></div>
    <div class="bar"><span class="lbl">${trString("The evidence")}</span><span class="track"><span class="fill" style="display:block;width:${total}%;background:var(--ink)"></span></span><span>${total}</span></div>
    <div class="verdict ${cls}">${esc(msg)}</div>`;
}
function marketList() {
  const keep = S.target;
  const list = Object.keys(COUNTRIES).filter((k) => k !== S.home).map((k) => { S.target = k; return { k, v: cultureScore() }; });
  S.target = keep;
  list.sort((a, b) => b.v - a.v);
  return { list, rank: list.findIndex((x) => x.k === keep) + 1 };
}
function marketMapHtml() {
  const keep = S.target;
  const { list, rank } = marketList();
  const shown = list.slice(0, 8);
  if (rank > 8) shown.push(list[rank - 1]);
  return `<p>${T("{c} is number {r} of {n} for you.", { c: COUNTRIES[keep].name, r: rank, n: list.length })}</p><div class="mapl">` + shown.map((x) => {
    const i = list.indexOf(x) + 1;
    const col = x.v >= 75 ? "var(--ok)" : x.v >= 55 ? "var(--risk)" : "var(--no)";
    return `<div class="bar ${x.k === keep ? "me" : ""}"><span class="lbl"><span class="rk">${i}</span><img class="mflag" src="${flagUrl(x.k)}" alt="">${esc(trString(COUNTRIES[x.k].name))}</span><span class="track"><span class="fill" style="display:block;width:${x.v}%;background:${col}"></span></span><span>${x.v}</span></div>`;
  }).join("") + `</div>`;
}
// one list of everything to do before launch, ticks saved in this browser
function checklistItems() {
  const d = decision();
  const rows = [...d.reds, ...d.yell].sort((a, b) => (a.id === "sunday") - (b.id === "sunday")).map((r) => FIX[r.id]).filter(Boolean);
  return [...new Set([...rows, ...sectorTips(), ...sellingTips(), "Set up the stop rule and log every test week below."])];
}
function checklistHtml() {
  const items = checklistItems(), done = S.done || [];
  const n = items.filter((x) => done.includes(x)).length;
  return `<p class="tag">${esc(T("{n} of {m} done. Your ticks are saved in this browser.", { n, m: items.length }))}</p>
    <ul class="checklist">${items.map((x) => `<li><label><input type="checkbox" data-k="${esc(x)}" ${done.includes(x) ? "checked" : ""}> <span>${esc(trString(x))}</span></label></li>`).join("")}</ul>`;
}
const VERDICT_LABEL = { green: "Go", yellow: "Test first", red: "Not now" };
function renderResult() {
  const { c, m, a, total, reds, yell, verdict, cls, fixes } = decision();
  const tv = testVerdict();
  const label = VERDICT_LABEL[cls];
  const today = new Date().toISOString().slice(0, 10);
  $("result").innerHTML = `<div class="scorehead ${cls}">
      <div class="gauge" style="--p:${total}" role="img" aria-label="${total} / 100"><span>${total}</span></div>
      <div class="scoretext"><div class="vlabel">${trString(label)}</div><div class="vtext">${verdict}</div>
        <div class="tag"><img class="mflag" src="${flagUrl(S.home)}" alt=""> ${esc(trString(COUNTRIES[S.home].name))} → <img class="mflag" src="${flagUrl(S.target)}" alt=""> ${esc(trString(COUNTRIES[S.target].name))}, <span class="nowrap">${today}</span></div></div>
    </div>
    <div class="bar"><span class="lbl">Culture fit (40%)</span><span class="track"><span class="fill" style="display:block;width:${c}%;background:var(--ink)"></span></span><span>${c}</span></div>
    <div class="bar"><span class="lbl">Market, Five Forces (35%)</span><span class="track"><span class="fill" style="display:block;width:${m}%;background:var(--ink)"></span></span><span>${m}</span></div>
    <div class="bar"><span class="lbl">Adoption, Rogers (25%)</span><span class="track"><span class="fill" style="display:block;width:${a}%;background:var(--ink)"></span></span><span>${a}</span></div>
    ${S.forcesTouched ? "" : `<p class="tag">${trString("You didn't move the market sliders, so the market score uses typical values for your sector.")}</p>`}
    <h2>Your next step</h2><div class="verdict ${cls}">${nextStepHtml(cls, reds)}</div>
    <h2>3 things to change before launch</h2>${li(fixes, "Nothing major. Still run a small test.")}
    <h2>${trString("Launch checklist")}</h2>
    <p class="tag">${esc(sellLabel(BUYERS, S.buyer))} · ${esc(sellLabel(CHANNELS, S.channel))} · ${esc(sellLabel(PRICES, S.price))} · ${esc(trString(sector().name))}</p>${checklistHtml()}
    <h2>Strategy check (Rumelt)</h2><p class="tag">A good strategy has a diagnosis, a guiding policy and coherent actions.</p><div class="verdict ${$("rumelt").dataset.cls || ""}">${$("rumelt").innerHTML}</div>
    <h2>${trString("Your gut vs the evidence")}</h2>${gutHtml(total)}${hypeData() && hypeData().known ? `<h3>${trString("Hype check")}</h3><div class="verdict ${hypeData().cls}">${esc(hypeData().msg)}</div>` : ""}
    <h2>${trString("Market map: all countries for your sector")}</h2><p class="tag">${trString("Culture fit from your home country, with your sector's key rows counted double. Your target is marked.")}</p>${marketMapHtml()}
    ${tv ? `<h2>${trString("Your test (Mintzberg)")}</h2><div class="verdict ${tv.cls}">${tv.txt}</div>` : ""}`;
}

// Ask AI prompt and PDF export live in summary.js

// ---------- nav ----------
function go(n) {
  if (!$("step" + n)) n = 1;
  S.step = n; save();
  document.querySelectorAll(".step").forEach((s) => s.classList.add("hidden"));
  $("step" + n).classList.remove("hidden");
  document.querySelectorAll("#steps button").forEach((b) => b.classList.toggle("active", +b.dataset.step === n));
  window.scrollTo(0, 0);
  const act = document.querySelector("#steps button.active");
  if (act && act.scrollIntoView) act.scrollIntoView({ inline: "center", block: "nearest" });
}
function renderAll() {
  $("tabFlags").innerHTML = `<img src="${flagUrl(S.home)}" alt="${esc(COUNTRIES[S.home].name)}"> → <img src="${flagUrl(S.target)}" alt="${esc(COUNTRIES[S.target].name)}">`;
  $("homeFlag").src = flagUrl(S.home); $("targetFlag").src = flagUrl(S.target);
  FORCES.forEach((f) => { const el = $("fv_" + f.id); if (el) el.textContent = S.forces[f.id] + " of 5"; if ($("f_" + f.id)) $("f_" + f.id).value = S.forces[f.id]; });
  ROGERS.forEach((r) => { const el = $("rv_" + r.id); if (el) el.textContent = S.rogers[r.id] + " of 5"; });
  $("gutVal").textContent = (S.gut || 7) + " / 10"; $("gut").value = S.gut || 7;
  $("hypeOut").innerHTML = hypeHtml();
  renderCards(); renderMarket(); renderStrategy(); renderTest(); renderResult();
  if ($("aiPrompt")) $("aiPrompt").value = aiPrompt();
  translatePage();
  document.querySelectorAll("#sector optgroup").forEach((g) => (g.label = trString(g.dataset.g)));
}
document.querySelectorAll("#steps button").forEach((b) => (b.onclick = () => go(+b.dataset.step)));
document.querySelectorAll("button.next").forEach((b) => (b.onclick = () => go(+b.dataset.go)));
$("askAI").onclick = () => {
  const text = aiPrompt();
  $("aiPrompt").value = text;
  // copy synchronously so the click still counts as a user gesture for the new tab
  const ta = document.createElement("textarea");
  ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.top = "-1000px";
  document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => {}, () => {});
  const w = window.open("https://gemini.google.com/app", "_blank");
  if (w) w.opener = null;
  $("askNote").textContent = ok ? "Prompt copied. Paste it into Gemini and press Enter." : "Open \"See the prompt\", copy it, then paste it into Gemini."; translatePage($("askNote"));
};
document.querySelectorAll(".lang button").forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));
$("exportPdf").onclick = async () => {
  const btn = $("exportPdf");
  btn.disabled = true; btn.textContent = trString("Making the PDF...");
  try { await exportPdf(); } catch (e) { console.error(e); alert(trString("Could not make the PDF. Try again or use Ctrl+P.")); }
  btn.disabled = false; btn.textContent = "Download summary (PDF)"; translatePage(btn);
};
$("gut").addEventListener("input", (e) => { S.gut = +e.target.value; save(); renderAll(); });
$("shareLink").onclick = () => {
  const url = shareUrl();
  const ta = document.createElement("textarea"); ta.value = url; ta.style.position = "fixed"; ta.style.top = "-1000px";
  document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (e) {} ta.remove();
  if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => {}, () => {});
  $("askNote").textContent = ok ? "Link copied. Anyone who opens it sees this result with your answers." : url; translatePage($("askNote"));
};
$("result").addEventListener("change", (e) => {
  const k = e.target.dataset && e.target.dataset.k; if (!k) return;
  S.done = e.target.checked ? [...new Set([...(S.done || []), k])] : (S.done || []).filter((x) => x !== k);
  save(); renderAll();
});
$("logo").onclick = (e) => { e.preventDefault(); go(1); };
$("reset").onclick = () => { if (confirm(trString("Clear all answers?"))) { localStorage.removeItem(KEY); location.reload(); } };
$("sources").innerHTML = SOURCES.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join("");

initSetup();
chipGroup("cats", CATEGORIES, "cats", (c) => c.name);
initForces(); initRogers(); drawCurve();
renderAll(); go(S.step || 1);
if (fromLink) { history.replaceState(null, "", location.pathname); $("askNote").textContent = "You are viewing a shared result. Your own saved answers stay as they were until you change something."; translatePage($("askNote")); }
