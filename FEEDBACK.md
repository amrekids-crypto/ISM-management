# QA Test Report & Feedback for Claude

- **Tested commit:** `8f878a5` (`Final version`) on `claude/happy-cray-brn80t` / `main`
- **Test method:** Full code audit (`index.html`, `style.css`, `app.js`, `summary.js`, `data.js`, `data-more.js`, `sectors.js`, `i18n*.js`) + live browser testing on desktop (`1280×800`) and mobile (`390×844`) across **EN / LT / RU**, plus inspection of generated PDFs (`CultureFit-LT-GB-*.pdf` and `CultureFit-LT-PL-*.pdf`).
- **No project files were modified.** This file is review-only feedback.

> **Heads-up on `AGENTS.md` Rule 7:** Remember to check the 11:50 LT deadline and commit naming rule (`Final version`) before pushing fixes, and bump `?v=0825` in `index.html` if you edit JS/CSS so browsers don't serve cached files.

---

## What Works Well
- **Zero console errors & zero failed network requests** across initial load, full 4-step flow, language switching, share links, and PDF generation (all 25 SVG flags, IBM Plex fonts, and scripts load with HTTP 200).
- **Strong visual identity & mobile baseline:** The passport/visa-page look and animated entry stamp read clearly on 390px screens, and the outer page has no horizontal overflow.
- **PDF Cyrillic & Lithuanian glyph rendering:** Embedding `IBMPlexSans` works cleanly in RU/LT PDFs (no broken boxes).
- **Share link (`#s=...`)** restores answers cleanly in a fresh tab and strips the hash afterward.

---

## P1 — High-Priority Bugs (Fix First)

### 1. Rumelt verdict box renders TWICE on Step 4 (`index.html:109`, `app.js:292`)
- **What happens:** `index.html:109` defines `<div class="hidden" id="rumelt"></div>` as a hidden staging container whose `innerHTML` is copied into `#result` (`app.js:439`). However, `renderRumelt()` (`app.js:292`) runs:
  ```js
  $("rumelt").className = "verdict " + cls;
  ```
  This wipes out the `hidden` class on every render, so the Rumelt verdict appears **twice** on the Result screen — once under `Strategy check (Rumelt)` and a second orphan copy right underneath `TOWS moves`.
- **Fix:** Either keep `"hidden verdict " + cls` on `#rumelt`, or remove `<div id="rumelt">` entirely and build the Rumelt verdict directly in `renderResult()` from `rumeltData()`.

### 2. Default sector ("Fashion") silently uses flat `3/5` Five Forces instead of Fashion's sector defaults (`app.js:8, 164-169`)
- **What happens:**
  - `defaults.forces` (`app.js:8`) is `{ rivalry: 3, buyers: 3, suppliers: 3, substitutes: 3, entrants: 3 }` (Market score **50/100**).
  - `SECTORS[0]` (`fashion`, `sectors.js:12`) defines `{ rivalry: 5, buyers: 4, suppliers: 2, substitutes: 4, entrants: 4 }` (Market score **30/100**).
  - `S.forces` is only synced to `sector().forces` inside the `#sector` `input` event (`app.js:166`).
  - Result: A user who keeps the default sector gets 50/100 (and `summary.js:69` tells Gemini *"they are typical values for my sector"* — which is false!). If they switch to another sector and back to Fashion, their score suddenly drops by 20 points.
  - Also, changing `#sector` overwrites `S.forces` even if `S.forcesTouched` was `true`, without resetting `S.forcesTouched = false`.
- **Fix:** Initialize `defaults.forces` from `SECTORS[0].forces` (cloned), and when `#sector` changes either reset `S.forcesTouched = false` or avoid overwriting custom forces if `S.forcesTouched` is already `true`.

### 3. Mintzberg table shows `Infinity%` / `NaN%` and breaks verdicts when `targetWeek` or `budget` is `0` / empty (`app.js:317, 341-358`)
- **What happens:** Clearing `targetWeek` or typing `0` sets `S.targetWeek = 0`.
  - `Math.round((w.result / S.targetWeek) * 100)` (`app.js:358`) displays `Infinity%` (or `NaN%` if `result === 0`).
  - In `testVerdict()` (`app.js:343`), `result >= 0` evaluates to `true`, so 0 sign-ups counts as "hit the target".
  - If `S.budget === 0`, `spent >= S.budget` (`0 >= 0`) immediately flags "Budget cap hit".
- **Fix:** Guard divisions (`S.targetWeek > 0 ? Math.round(...) + "%" : "—"`) and clamp `targetWeek`/`weeks` to `>= 1` when calculating verdicts.

### 4. Rogers SVG curve labels overlap severely in RU and LT (`app.js:306`)
- **What happens:** Verified live on both desktop (`1280×800`) and mobile (`390×844`):
  - Fixed x positions (`4, 66, 128, 186, 262`) only fit short English labels.
  - **RU:** `Ранние последователи` overlaps `Раннее большинство` by **~65px**, which overlaps `Позднее большинство` by **~49px**. On 390px mobile the bottom labels collide into an unreadable mass.
  - **LT:** `Ankstyvieji pirkėjai` overlaps `Ankstyvoji dauguma` by **~23px**, which overlaps `Vėlyvoji dauguma` by **~32px**.
- **Fix:** Increase `viewBox` height (e.g., `0 0 320 154`), center each label (`text-anchor="middle"`) under its segment midpoint, and wrap 2-word labels onto two `<tspan>` lines (or replace SVG bottom labels with a responsive 5-column HTML caption strip under the `<svg>`).

### 5. Rumelt & Mintzberg keyword detectors fail when the user writes in RU or LT (`app.js:57-69, 280-285, 342`)
- **What happens:**
  - `KW` (`app.js:57-69`), `FLUFF` (`data.js:237`), and `d.title.toLowerCase().replace(/[^a-z ]/g, " ")` (`app.js:283`) only match English ASCII words. A user writing a thorough plan in Russian or Lithuanian gets falsely flagged with *"Your plan ignores all N red rows"* unless they happen to type an English acronym (`BLIK`, `GDPR`).
  - Mintzberg emergent-change detection (`app.js:342`): `/chang|switch|add|drop|mov|new|pivot|stop|start|replac|tri|test/i.test(w.note)` never matches RU/LT notes, so **"Emergent strategy is working"** can never trigger for non-English logs (and English notes can false-positive on words like `"trial"`, `"starting"`, `"country"`).
- **Fix:**
  - For Mintzberg: add a simple `"We changed the plan this week"` checkbox to the log form (as originally suggested in `ux-review.md` #7) — language-independent and accurate.
  - For Rumelt: either add basic RU/LT stems to `KW` and `FLUFF` (and allow Unicode letters `\p{L}` in `keys(d)` using `trString(d.title)`), or check translated titles too.

### 6. PDF export (`summary.js`) has 5 visible defects (verified on generated RU PDF)
1. **SWOT Strengths & Weaknesses are untranslated in RU/LT PDFs (`app.js:245`, `summary.js:38, 195`):**
   - Verified on page 2 of `CultureFit-LT-PL-2026-12-08_1.pdf`: `• High quality`, `• Unique product`, `• Small budget`, `• No local language speaker` appear in English.
   - Cause: `swotData()` returns raw English `S.strengths` and `S.weaknesses` (DOM relies on `translatePage()`), while `summary.js` reads `s.swot` directly without `trString()`.
   - **Fix:** Map `S: S.strengths.map(trString)` and `W: [...S.weaknesses.map(trString), ...Ty]` in `swotData()`.
2. **PDF button label permanently freezes in the clicked language (`app.js:484-489`):**
   - Clicking `Download summary (PDF)` while in RU saves `label = "Скачать сводку (PDF)"`, overwrites `btn.textContent` (destroying the `ORIG_TEXT` WeakMap node), and restores `"Скачать сводку (PDF)"`. Switching back to EN or LT never translates the button again.
   - Same `ORIG_TEXT` bug hits `$("askNote").textContent = ...` after clicking "Ask Gemini" (`app.js:481`, also missing `trString()`) or "Copy share link" (`app.js:496`).
   - **Fix:** Restore the English key (`btn.textContent = "Download summary (PDF)"; translatePage(btn);`) or store the active English key in `data-i18n` / re-run `translatePage()` on the element.
3. **PESTEL `"not covered"` text overflows off the right edge of the PDF page (`summary.js:151`):**
   - `doc.text(trString("not covered, check it yourself"), M + 166, y + 4)` starts at `x = 182mm` on a `210mm` A4 page — only `28mm` from the right edge. If any PESTEL bar is `null`, the text clips off the page.
   - **Fix:** Draw the muted `"not covered"` note at `M + 62` (over/instead of the empty track) rather than `M + 166`.
4. **3-digit total score (`100`) overlaps `/ 100` (`summary.js:166-167`):**
   - `doc.text(String(s.total), M + 6, y + 17)` at 30pt bold + `doc.text("/ 100", M + 25, y + 17)`. Position `/ 100` dynamically using `M + 8 + doc.getTextWidth(String(s.total))`.
5. **Missing sections vs `WORKLOG.md` / web result (`summary.js:20, 174`):**
   - `WORKLOG.md` says Market Map and Gut-vs-Evidence were added to the prompt and PDF, but **Market Map (rank + top countries)** is absent from both `aiPrompt()` and `exportPdf()`, and the **Gut-vs-Evidence verdict text** is omitted from the PDF.
   - `summary.js:20` omits `En: "Environmental"` from `pestelNames` (while `app.js:224` shows all 6 PESTEL letters).
   - Also note: `fetch("fonts/...")` (`summary.js:114`) fails under `file://` due to browser CORS restrictions, even though `README.md:44` says *"Open `index.html`"*. Worth either noting that PDF export needs HTTP/GitHub Pages or falling back gracefully.

---

## P2 — i18n Completeness & Translation Gaps (RU & LT)

### 7. 24 active runtime strings are missing from BOTH `i18n-ru*.js` and `i18n-lt*.js`
Most notably, **positive/green verdicts** stay in English when switching to RU or LT:
- **Decision & Strategy verdicts:**
  - `"Go: start with a small test"`
  - `"Good strategy: diagnosis, policy and actions fit together."` *(verified untranslated on Step 4 & PDF in RU/LT)*
  - `"Weak strategy: fix these first."`
  - `"The forces are weak enough to make money here."`
  - `"Likely to spread fast among early adopters."`
  - `"Hard to adopt; rethink the product for this market."`
  - `"Two weeks in a row below 50% of target. Stop rule says: stop or change the plan."`
  - `"Deliberate strategy on track: the plan works as written."`
- **Mintzberg table headers (`app.js:357`):**
  - `"Week"`, `"Spent"`, `"Total"`, `"vs target"`, `"Note"` *(currently only `"Sign-ups"` is translated, creating a mixed-language header row!)*
- **Empty states & messages:**
  - `"Nothing major. Still run a small test."`
  - `"No extra sector rules on file."`
  - `"No extra sector rules on file. Check with the official regulator."`
  - `"Pick at least one area above."`
  - `"None found"`, `"No red flags"`
- **Alerts, confirms, copy notes & default input value (also need `trString()` in JS!):**
  - `"Prompt copied. Paste it into Gemini and press Enter."` (`app.js:481`)
  - `'Open "See the prompt", copy it, then paste it into Gemini.'` (`app.js:481`)
  - `"Enter spend and sign-ups."` (`app.js:324`)
  - `"Clear all answers?"` (`app.js:499`)
  - Default `stopRule` value: `"Stop if we reach less than 50% of target for 2 weeks in a row, or spend the full budget."` (`index.html:77`, `app.js:12`) — `translatePage()` does not translate `<input>` values, so even if added to `I18N`, you should translate default `stopRule` when untouched.

### 8. Elements `translatePage()` currently misses (`i18n.js`, `app.js`)
- **`<optgroup label="Products">` & `<optgroup label="Services">`** (`index.html` / `app.js:162`): Translations already exist in `i18n-ru-2.js` and `i18n-lt-2.js`, but `translatePage()` never translates `optgroup[label]`. Add a 4-line loop over `root.querySelectorAll("optgroup[label]")`.
- **Culture card home header `"Lithuania (home)"`** (`app.js:200`): Concatenated into one text node, so `"Lithuania"` fails exact lookup. Wrap `(home)` in its own `<span>` or translate each part via `trString()`.
- **Dead snapshot keys in `i18n-ru.js` / `i18n-lt.js`:** ~40+ old hardcoded strings (e.g., `"from Culture Fit 53/100"`, `"10 acceptable · 1 risky · 0 not acceptable"`, `"You picked Japan because..."`) are no longer matched after the move to `T()` templates and can be pruned later.
- **Grammar in RU/LT templates (minor):** Nominative country names are injected after prepositions (`"в Польша"`, `"Вы выбрали Польша"`, `"šalyje Lenkija"`). Rewording templates to avoid oblique cases — e.g. `"Вы выбрали страну: {c}"`, `"на рынке {c} -> страна {c}"`, `"Pasirinkta šalis: {c}"` — makes all 25 countries read naturally without building a declension table.

---

## P2 — UX, Mobile & Data Polish

### 9. SWOT grid doesn't stack on mobile (`style.css:83`)
- On `390×844` mobile, `.tows` stacks cleanly to 1 column (`@media (max-width: 560px)`), but `.swot` was omitted from that rule, leaving two cramped ~150px columns where bullet points wrap into 8–10 narrow lines.
- **Fix:** Change `style.css:83` selector from `.tows` to `.swot, .tows` (and `.swot div, .tows div`).

### 10. Step 2 heading says "Rogers' five attributes" but shows 4 sliders (`index.html:56`, `app.js:311-313`)
- `compatibility` renders as `<div id="compVal" class="hidden"></div>`, so users see a heading mentioning **five** attributes followed by **four** sliders.
- **Fix:** Add a one-line `<p class="hint">` under the heading: *"Compatibility (the 5th attribute) is calculated automatically from your culture check."*

### 11. Unticking all 6 categories on Step 2 gives a confusing Result screen (`app.js:52, 205`)
- Culture Fit becomes `0/100`, Market Map ranks all 24 countries at `0` in arbitrary order, and Step 4 displays `"Pick at least one area above."` — even though the category chips are on **Step 2**, not above Step 4.
- **Fix:** Prevent unchecking the last remaining category chip (keep at least 1 selected), OR update the message to `"Pick at least one area in step 2."` and hide/note the Market Map when `checkedDims().length === 0`.

### 12. Share link overwrites the recipient's own `localStorage` & ignores `hashchange` (`app.js:17-21, 506`)
- Opening someone else's `#s=...` link immediately calls `save()` (`app.js:506`), silently erasing the recipient's saved answers. Also, navigating to a `#s=...` URL in an already-open tab doesn't reload state unless a `hashchange` listener is attached.
- **Fix:** Skip `save()` on initial `fromLink` load (only save once the user modifies an input), show a subtle `"Viewing shared result"` note, and optionally listen to `hashchange`.

### 13. Duplicate entries & URL typo in `SOURCES` (`data.js:243,245` vs `data-more.js:391,392`)
- `SOURCES` renders duplicate links on Step 4:
  - UK National Minimum Wage (`https://www.gov.uk/national-minimum-wage-rates`) appears twice (`data.js:243` and `data-more.js:391`).
  - Australia Fair Work appears twice (`data.js:245` and `data-more.js:392`), and the URLs differ:
    - `data.js:245`: `https://www.fairwork.gov.au/pay-and-wage/minimum-wages` *(missing `s` in `pay-and-wages`)*
    - `data-more.js:392`: `https://www.fairwork.gov.au/pay-and-wages/minimum-wages`
- **Fix:** Remove the duplicate entries (keep the valid `/pay-and-wages/minimum-wages` URL).

### 14. Minor Polish Items (P3)
- **PESTEL `Environmental` row is always empty (`data.js` has 0 `En` dims):** Either add 1 real Environmental row (e.g., packaging/EPR registration like Germany's LUCID & EU PPWR / greenwashing ad rules, which already appear in `entry`) or briefly explain in the hint that Environmental rules are sector-specific and checked manually.
- **Mobile sticky nav clipping on 390px:** With 4 tabs + the flag pair inside Tab 4, Tab 4 is clipped on Step 1–3 (`"Your r..."`) and Tab 1 scrolls off-screen on Step 4. Slightly tighter mobile tab padding (`padding: 8px 8px; font-size: 13px`) helps all 4 tabs stay discoverable.
- **`home === target` selection (`app.js:153-157`):** Picking `target = PL` when `home = PL` resets `home` to `LT` instead of swapping with the previous target value.
- **Mobile Mintzberg table (`style.css:154`):** `min-width: 520px` forces sideways scrolling inside 390px screens; hiding or shortening the `Total` column on narrow phones (or rendering each week as a compact stacked row on `<560px`) would make it much cleaner to read on phones.
- **Inline validation instead of `alert()` (`app.js:324`):** Replacing `alert("Enter spend and sign-ups.")` with a small inline message under the Mintzberg form improves mobile polish (as noted in `ux-review.md` #14).

---

## Feature Proposal — "Hype Check" (Video Comment Origin Analyzer)

**Idea:** Add a **Hype Check** tool where a founder pastes a video link (**TikTok, YouTube, or Instagram**) and gets a breakdown of **how many comments come from each country**, with a highlighted comparison for their **two selected countries (Home vs Target)**.

### Why it fits CultureFit (Challenge I1)
- Directly addresses *"Going abroad on a hunch"* — specifically the **"It looks big on TikTok or Instagram"** trap. A viral video may have 5,000 comments, yet 80% are from the US/UK and only 2% from Poland or Germany.
- Ties naturally into **Step 1** (especially when `reason === "trend"`, or as an optional tool card on Step 1 / Step 4) and feeds straight into the **Gut vs Evidence** story, **Ask Gemini** prompt, and **PDF summary**.

### Expected User Flow & Output
1. **Input:** Video URL field (`tiktok.com`, `youtube.com` / `youtu.be`, `instagram.com`) — auto-detects the platform badge.
2. **Output:**
   - **Your two countries (highlighted at top with flags):** e.g., `🇱🇹 Lithuania (home): 14 comments (3%)` vs `🇵🇱 Poland (target): 22 comments (5%)`.
   - **All detected countries bar chart:** Top countries ranked by comment count & percentage (same `.bar` + flag style as Market Map).
   - **Hype verdict:** e.g.
     - Target share ≥ 25% → Green (*"Real local chatter in {target}: {pct}% of comments."*)
     - Target share 8–24% → Yellow (*"Mixed audience: only {pct}% of comments look local to {target}. Test carefully."*)
     - Target share < 8% → Red (*"Global hype, not local demand: only {pct}% of comments are from {target}. Don't mistake views for local buyers."*)
3. **Integration:** Save the Hype Check result in `S.hypeCheck` (so it persists in `localStorage`, `#s=...` share links, the Gemini prompt, and the PDF).

### Technical Reality Check & Implementation Options (Static App Constraints)
Per `AGENTS.md` Rules 5 & 6 (public repo, **no API keys**, **no server**, plain HTML/CSS/JS), browsers cannot directly scrape comments from TikTok/Instagram/YouTube URLs because of **CORS, login walls, and API key requirements**. Furthermore, social platforms do not expose commenters' real IP/country — origin must be inferred from **comment language, script/diacritics, currency, flag emojis, and country/city mentions**.

Three ways to implement this cleanly:

1. **Option A — 100% Static, Zero-Key, Hackathon-Safe (Recommended now):**
   - User pastes the **video URL** (validates & detects TikTok / YouTube / Instagram) **plus** pastes copied comments (or drops a `.txt`/`.csv` comment export), with a **"Load demo viral video"** button pre-loaded with realistic multi-country comments for instant pitching/testing.
   - A pure-JS **comment origin classifier** scans each line for:
     - Scripts & unique diacritics (Lithuanian `ąčęėįšųūž`, Polish `ąćęłńóśźż`, German `äöüß`, French/Spanish/Nordic chars, Ukrainian vs Russian Cyrillic `їієґ`, Japanese kana/kanji, Korean hangul, Chinese hanzi, Arabic, Hindi/Devanagari, Turkish `ğşİı`).
     - Common stopwords per language, flag emojis (`🇵🇱`, `🇩🇪`, `🇱🇹`, etc.), currency symbols (`zł`, `PLN`, `£`, `¥`, `₹`), and country/city names.
   - Outputs counts + `%` per country and highlights **Home vs Target** immediately, works offline & on phones, zero keys needed.
   - For ambiguous English comments, group honestly as `"English-speaking (US/UK/CA/AU/intl)"` rather than faking exact country precision, and include a one-line note: *"Estimated from comment language, flags and local cues."*
   - Bonus: include the video URL + comment breakdown in the **Ask Gemini** prompt so Gemini can cross-check the trend.

2. **Option B — Static + Optional BYO YouTube API Key (Hybrid):**
   - Same UI and classifier as Option A, **plus** for YouTube URLs allow an optional user-pasted YouTube Data API v3 key (kept only in the user's browser `localStorage`, never committed) to fetch `commentThreads` directly from `https://www.googleapis.com/youtube/v3/commentThreads` (CORS-enabled). TikTok/Instagram gracefully use the paste/demo flow.

3. **Option C — Lightweight Serverless Proxy (Post-hackathon v2 only):**
   - A small Cloudflare Worker fetches comments server-side (YouTube Data API / approved comment API) and returns aggregated country counts to the frontend. *Note: breaks `AGENTS.md` Rule 6 ("no server"), so only do this if moving beyond the static hackathon requirement.*
