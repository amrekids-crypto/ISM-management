// Summary of everything the user answered and everything the app concluded.
// Used for the "Ask Gemini" prompt (always English, so the AI reads the source facts)
// and for the "Download summary (PDF)" button (in the language the user picked).

function withLang(lang, fn) {
  const keep = LANG; LANG = lang;
  try { return fn(); } finally { LANG = keep; }
}

function buildSummary() {
  const d = decision();
  const ds = checkedDims();
  const sw = swotData();
  const tows = towsData();
  const rum = rumeltData();
  const next = nextStep(d.cls, d.reds);
  const tv = testVerdict();
  const spent = S.log.reduce((a, w) => a + w.spent, 0);
  const stamp = { green: "Admitted", yellow: "Admitted for testing", red: "Entry refused" }[d.cls];
  const pestelNames = { P: "Political", E: "Economic", S: "Social", T: "Technological", L: "Legal" };
  return {
    date: new Date().toISOString().slice(0, 10),
    home: COUNTRIES[S.home].name, target: COUNTRIES[S.target].name, homeCode: S.home, targetCode: S.target,
    sector: trString(sector().name), sectorGroup: trString(sector().group),
    product: S.product.trim(),
    gutMsg: gutMsg(d.total).msg,
    hype: (() => { const h = hypeData(); return h && h.known ? h.msg + " " + T("{n} comments read, language found for {k}.", { n: h.total, k: h.known }) + " " + h.list.slice(0, 5).map((x) => `${trString(LANG_NAMES[x.l])} ${x.n}`).join(", ") : ""; })(),
    hypeUrl: (S.hypeUrl || "").trim(),
    mapLine: (() => { const { list, rank } = marketList(); return T("{c} is number {r} of {n} for you.", { c: COUNTRIES[S.target].name, r: rank, n: list.length }) + " " + trString("Best culture fit:") + " " + list.slice(0, 5).map((x) => `${trString(COUNTRIES[x.k].name)} ${x.v}`).join(", "); })(),
    buyer: sellLabel(BUYERS, S.buyer), channel: sellLabel(CHANNELS, S.channel), price: sellLabel(PRICES, S.price), selling: sellingTips(),
    reason: trString(reason().label), reasonIsHunch: reason().hunch, gut: S.gut || 7,
    strengths: S.strengths.map(trString), weaknesses: S.weaknesses.map(trString),
    areas: CATEGORIES.filter((c) => S.cats.includes(c.id)).map((c) => trString(c.name)),
    forces: FORCES.map((f) => ({ q: trString(f.q), name: trString(f.name), v: S.forces[f.id] })),
    forcesTouched: !!S.forcesTouched,
    rogers: ROGERS.filter((r) => r.id !== "compatibility").map((r) => ({ q: trString(r.q), name: trString(r.name), v: S.rogers[r.id] })),
    diag: S.diag.trim(), policy: S.policy.trim(), actions: S.actions.split("\n").map((x) => x.trim()).filter(Boolean),
    budget: S.budget, weeks: S.weeks, targetWeek: S.targetWeek, stopRule: S.stopRule,
    total: d.total, verdict: trString(d.verdict), cls: d.cls, stamp: trString(stamp),
    culture: d.c, market: d.m, adoption: d.a,
    next, fixes: d.fixes, sectorRules: sectorTips().map(trString),
    rumelt: { cls: rum.cls, head: trString(rum.head), problems: rum.problems.map(trString) },
    swot: sw, tows,
    pestel: Object.entries(pestelNames).map(([k, n]) => {
      const rows = ds.filter((x) => x.pestel === k);
      return { name: trString(n), v: rows.length ? weightedFit(rows) : null };
    }),
    rows: ds.filter((x) => weight(x) > 0).map((x) => ({
      title: trString(x.title), pestel: x.pestel, status: statusOf(x), key: weight(x) >= 2,
      home: x.v[S.home][1], target: x.v[S.target][1]
    })),
    log: S.log.map((w, i) => ({ week: i + 1, spent: w.spent, result: w.result, note: w.note })),
    spent, testVerdict: tv ? tv.txt : ""
  };
}

// ---------- Ask Gemini: every answer the user gave, plus every result ----------
function aiPrompt() {
  const s = withLang("en", buildSummary);
  const st = { green: "fits", yellow: "needs adapting", red: "must change" };
  const lines = [];
  lines.push(`I run a young start-up from ${s.home}. I want to expand to ${s.target}. Please act as an honest international business advisor.`);
  lines.push("");
  lines.push("## About us (my answers)");
  lines.push(`- Sector: ${s.sector} (${s.sectorGroup.toLowerCase()})`);
  lines.push(`- Product: ${s.product || "(not given)"}`);
  lines.push(`- Who buys: ${s.buyer}. How we sell there: ${s.channel}. Price: ${s.price}`);
  lines.push(`- Why we picked ${s.target}: ${s.reason}${s.reasonIsHunch ? " (the tool flags this as a hunch, not evidence)" : ""}`);
  lines.push(`- How sure we feel that ${s.target} will work: ${s.gut}/10 (the tool's evidence score is ${s.total}/100)`);
  lines.push(`- What we are good at: ${s.strengths.join(", ") || "(nothing picked)"}`);
  lines.push(`- What holds us back: ${s.weaknesses.join(", ") || "(nothing picked)"}`);
  lines.push("");
  lines.push("## The market (my answers, 1 = low, 5 = high)");
  s.forces.forEach((f) => lines.push(`- ${f.q} ${f.v}/5 (${f.name})`));
  if (!s.forcesTouched) lines.push("- Note: I did not adjust these five; they are typical values for my sector.");
  s.rogers.forEach((r) => lines.push(`- ${r.q} ${r.v}/5 (${r.name})`));
  lines.push(`- Areas I asked to check: ${s.areas.join(", ")}`);
  lines.push("");
  lines.push("## My plan (my own words)");
  lines.push(`- Main problem in this market: ${s.diag || "(empty)"}`);
  lines.push(`- How we will deal with it: ${s.policy || "(empty)"}`);
  lines.push(`- Actions: ${s.actions.length ? s.actions.map((a, i) => `${i + 1}) ${a}`).join(" ") : "(empty)"}`);
  lines.push(`- First test: budget cap €${s.budget}, ${s.weeks} weeks, target ${s.targetWeek} sign-ups per week`);
  lines.push(`- Stop rule: ${s.stopRule}`);
  if (s.log.length) {
    lines.push("- Weekly results so far:");
    s.log.forEach((w) => lines.push(`  - Week ${w.week}: spent €${w.spent}, ${w.result} sign-ups. ${w.note ? "What changed: " + w.note : ""}`));
  }
  lines.push("");
  lines.push("## What the CultureFit tool concluded");
  lines.push(`- Verdict: ${s.verdict}. Score ${s.total}/100 (culture fit ${s.culture}, market / Five Forces ${s.market}, adoption / Rogers ${s.adoption})`);
  lines.push(`- PESTEL fit: ${s.pestel.map((p) => `${p.name} ${p.v === null ? "not covered" : p.v}`).join(", ")}`);
  lines.push(`- Rumelt strategy check: ${s.rumelt.head}${s.rumelt.problems.length ? " Problems: " + s.rumelt.problems.join(" ") : ""}`);
  lines.push(`- Next step suggested: ${[s.next.why, s.next.step].filter(Boolean).join(" ")}`);
  lines.push(`- Things to change before launch: ${s.fixes.join(" | ") || "none"}`);
  lines.push(`- Sector rules: ${s.sectorRules.join(" | ") || "none"}`);
  lines.push(`- Advice for how we sell: ${s.selling.join(" | ") || "none"}`);
  lines.push(`- Gut vs evidence: ${s.gutMsg}`);
  if (s.hype) lines.push(`- Hype check on comments from the post that gave us the idea${s.hypeUrl ? " (" + s.hypeUrl + ")" : ""}: ${s.hype}`);
  lines.push(`- Market map: ${s.mapLine}`);
  lines.push(`- SWOT. Strengths: ${s.swot.S.join("; ") || "-"}. Weaknesses: ${s.swot.W.join("; ") || "-"}. Opportunities: ${s.swot.O.join("; ") || "-"}. Threats: ${s.swot.T.join("; ") || "-"}`);
  lines.push(`- TOWS moves. SO: ${s.tows.SO.join(" ") || "-"} ST: ${s.tows.ST.join(" ") || "-"} WO: ${s.tows.WO.join(" ") || "-"} WT: ${s.tows.WT.join(" ") || "-"}`);
  if (s.testVerdict) lines.push(`- Test verdict (Mintzberg): ${s.testVerdict}`);
  lines.push("- Culture check, home vs target:");
  s.rows.forEach((r) => lines.push(`  - ${r.title} [${st[r.status]}${r.key ? ", key for our sector" : ""}]. ${s.home}: ${r.home} ${s.target}: ${r.target}`));
  lines.push("");
  lines.push("## Please");
  lines.push("1) Check if any of these culture or legal facts are wrong or out of date, and say which source to check.");
  lines.push("2) Tell me honestly if we should enter this market now, given our reason, plan and weaknesses.");
  lines.push("3) Improve my diagnosis, guiding policy and actions so they pass Rumelt's test.");
  lines.push("4) Give 3 concrete, cheap next steps for the first 30 days, with numbers.");
  lines.push("5) Say what test result would prove we should stop.");
  lines.push("6) Compare our gut feeling with the evidence and tell us if we are fooling ourselves.");
  if (LANG === "lt") lines.push("Answer in Lithuanian.");
  if (LANG === "ru") lines.push("Answer in Russian.");
  return lines.join("\n");
}

// ---------- PDF export ----------
function loadScript(src) {
  return new Promise((ok, fail) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = fail; document.head.appendChild(s); });
}
async function fontB64(url) {
  const buf = await (await fetch(url)).arrayBuffer();
  let bin = ""; const bytes = new Uint8Array(buf);
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
async function exportPdf() {
  if (!window.jspdf) await loadScript("vendor/jspdf.umd.min.js");
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  doc.addFileToVFS("Plex-R.ttf", await fontB64("fonts/IBMPlexSans_400Regular.ttf"));
  doc.addFileToVFS("Plex-B.ttf", await fontB64("fonts/IBMPlexSans_700Bold.ttf"));
  doc.addFont("Plex-R.ttf", "Plex", "normal");
  doc.addFont("Plex-B.ttf", "Plex", "bold");
  const s = buildSummary();
  const C = { ink: [28, 38, 36], muted: [86, 98, 94], cover: [94, 27, 43], paper: [243, 245, 242], rule: [197, 206, 201],
    green: [223, 236, 227], yellow: [243, 233, 207], red: [243, 218, 213], gInk: [46, 107, 74], yInk: [127, 92, 18], rInk: [166, 48, 34] };
  const W = 210, M = 16, CW = W - 2 * M;
  let y = 0;
  const page = () => { doc.addPage(); y = M; };
  const need = (h) => { if (y + h > 297 - 16) page(); };
  const text = (t, o = {}) => {
    doc.setFont("Plex", o.bold ? "bold" : "normal"); doc.setFontSize(o.size || 10); doc.setTextColor(...(o.color || C.ink));
    const lines = doc.splitTextToSize(String(t), o.w || CW);
    const lh = (o.size || 10) * 0.42 + 1.2;
    lines.forEach((ln) => { need(lh); doc.text(ln, o.x || M, y + lh * 0.8); y += lh; });
    y += o.after === undefined ? 1.5 : o.after;
  };
  const h2 = (t) => { need(14); y += 4; text(t, { bold: true, size: 13, after: 1 }); doc.setDrawColor(...C.ink); doc.setLineWidth(0.5); doc.line(M, y, M + CW, y); y += 3; };
  const bullets = (arr) => arr.forEach((t) => {
    doc.setFont("Plex", "normal"); doc.setFontSize(10);
    const lines = doc.splitTextToSize(String(t), CW - 5); need(lines.length * 5.4);
    doc.setTextColor(...C.ink); doc.text("•", M + 1, y + 3.4); text(t, { x: M + 5, w: CW - 5, after: 0.8 });
  });
  const bar = (label, v, color) => {
    need(8); doc.setFont("Plex", "normal"); doc.setFontSize(10); doc.setTextColor(...C.ink);
    doc.text(label, M, y + 4);
    if (v !== null) { doc.setFillColor(...C.rule); doc.rect(M + 62, y + 1.6, 100, 3, "F"); doc.setFillColor(...(color || C.ink)); doc.rect(M + 62, y + 1.6, Math.max(v, 2), 3, "F"); doc.text(String(v), M + 166, y + 4); }
    else { doc.setTextColor(...C.muted); doc.text(trString("not covered, check it yourself"), M + 62, y + 4); }
    y += 7;
  };

  // header band
  doc.setFillColor(...C.cover); doc.rect(0, 0, W, 30, "F");
  doc.setTextColor(255, 255, 255); doc.setFont("Plex", "bold"); doc.setFontSize(18);
  doc.text("CultureFit", M, 13);
  doc.setFont("Plex", "normal"); doc.setFontSize(11);
  doc.text(`${trString(s.home)} → ${trString(s.target)}  ·  ${s.sector}  ·  ${s.date}`, M, 22);
  y = 40;

  // verdict box
  const vc = { green: [C.green, C.gInk], yellow: [C.yellow, C.yInk], red: [C.red, C.rInk] }[s.cls];
  doc.setFillColor(...vc[0]); doc.roundedRect(M, y, CW, 26, 2, 2, "F");
  doc.setTextColor(...vc[1]); doc.setFont("Plex", "bold"); doc.setFontSize(30); doc.text(String(s.total), M + 6, y + 17);
  const tw = doc.getTextWidth(String(s.total)); doc.setFontSize(10); doc.setFont("Plex", "normal"); doc.text("/ 100", M + 8 + tw, y + 17);
  doc.setFont("Plex", "bold"); doc.setFontSize(14); doc.text(s.stamp, M + 46, y + 11);
  doc.setFont("Plex", "normal"); doc.setFontSize(11); doc.setTextColor(...C.ink); doc.text(s.verdict, M + 46, y + 19);
  y += 32;
  bar(trString("Culture fit (40%)"), s.culture);
  bar(trString("Market, Five Forces (35%)"), s.market);
  bar(trString("Adoption, Rogers (25%)"), s.adoption);
  text(`${trString("Your gut feeling")}: ${s.gut * 10}  ·  ${trString("The evidence")}: ${s.total}`, { size: 9.5, color: C.muted });
  text(s.gutMsg, { size: 9.5 });
  if (s.hype) text(trString("Hype check") + ": " + s.hype, { size: 9.5 });
  text(s.mapLine, { size: 9.5 });
  if (!s.forcesTouched) text(trString("You didn't move the market sliders, so the market score uses typical values for your sector."), { size: 8.5, color: C.muted });

  h2(trString("Your next step"));
  if (s.next.why) text(s.next.why);
  text(s.next.step);
  h2(trString("3 things to change before launch"));
  bullets(s.fixes.length ? s.fixes : [trString("Nothing major. Still run a small test.")]);
  if (s.sectorRules.length) { h2(T("Sector rules: {s}", { s: sector().name })); bullets(s.sectorRules); }
  h2(trString("How you sell"));
  text(`${s.buyer} · ${s.channel} · ${s.price}`, { size: 9.5, color: C.muted });
  if (s.selling.length) bullets(s.selling);

  h2(trString("What is your plan?"));
  const kv = (k, v) => { text(k, { bold: true, size: 9.5, color: C.muted, after: 0.3 }); text(v || "-", { after: 2.5 }); };
  kv(trString("What is the main problem in this market?"), s.diag);
  kv(trString("How will you deal with it?"), s.policy);
  kv(trString("What will you actually do? (one action per line)"), s.actions.map((a, i) => `${i + 1}. ${a}`).join("\n"));
  kv(trString("Your first small test"), T("Budget €{b}, {w} weeks, target {t} sign-ups a week.", { b: s.budget, w: s.weeks, t: s.targetWeek }) + " " + s.stopRule);
  h2(trString("Strategy check (Rumelt)"));
  text(s.rumelt.head, { bold: true, color: vc && { green: C.gInk, yellow: C.yInk, red: C.rInk }[s.rumelt.cls] });
  if (s.rumelt.problems.length) bullets(s.rumelt.problems);

  h2(trString("Strategy"));
  const quad = [[trString("Strengths"), s.swot.S], [trString("Weaknesses"), s.swot.W], [trString("Opportunities"), s.swot.O], [trString("Threats"), s.swot.T]];
  quad.forEach(([t, arr]) => { text(t, { bold: true, after: 0.5 }); bullets(arr.length ? arr : ["-"]); y += 1; });
  text(trString("TOWS moves"), { bold: true, size: 11, after: 1 });
  [["SO", s.tows.SO], ["ST", s.tows.ST], ["WO", s.tows.WO], ["WT", s.tows.WT]].forEach(([k, arr]) => { if (arr.length) bullets(arr.map((x) => `${k}: ${x}`)); });

  h2(trString("Market"));
  s.forces.forEach((f) => text(`${f.name}: ${f.v}/5`, { size: 9.5, after: 0.6 }));
  y += 2; text(trString("PESTEL fit"), { bold: true, after: 1 });
  s.pestel.forEach((p) => bar(p.name, p.v, p.v === null ? null : p.v >= 70 ? C.gInk : p.v >= 40 ? C.yInk : C.rInk));

  h2(trString("Culture check"));
  const colW = (CW - 8) / 2;
  s.rows.forEach((r) => {
    doc.setFont("Plex", "normal"); doc.setFontSize(9);
    const a = doc.splitTextToSize(r.home, colW), b = doc.splitTextToSize(r.target, colW);
    const h = 11 + Math.max(a.length, b.length) * 4.1;
    need(h + 2);
    doc.setFillColor(...C[r.status]); doc.roundedRect(M, y, CW, h, 1.5, 1.5, "F");
    doc.setFont("Plex", "bold"); doc.setFontSize(10); doc.setTextColor(...C.ink); doc.text(`${r.title}  ·  PESTEL ${r.pestel}`, M + 3, y + 5.5);
    doc.setFont("Plex", "normal"); doc.setFontSize(8); doc.setTextColor(...C.muted);
    doc.text(trString(s.home), M + 3, y + 9.6); doc.text(trString(s.target), M + 5 + colW, y + 9.6);
    doc.setFontSize(9); doc.setTextColor(...C.ink);
    doc.text(a, M + 3, y + 13.4); doc.text(b, M + 5 + colW, y + 13.4);
    y += h + 2;
  });

  if (s.log.length) {
    h2(trString("Track your test (Mintzberg)"));
    bullets(s.log.map((w) => T("Week {n}: spent €{s}, {r} sign-ups.", { n: w.week, s: w.spent, r: w.result }) + (w.note ? " " + w.note : "")));
    if (s.testVerdict) text(s.testVerdict, { bold: true });
  }
  y += 4;
  text(trString("Rules change. Check each fact with an official source before you spend money. Your answers are saved only in this browser."), { size: 8, color: C.muted });

  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) { doc.setPage(i); doc.setFont("Plex", "normal"); doc.setFontSize(8); doc.setTextColor(...C.muted); doc.text(`CultureFit · ${i}/${pages}`, W - M, 290, { align: "right" }); }
  doc.save(`CultureFit-${s.homeCode}-${s.targetCode}-${s.date}.pdf`);
}

