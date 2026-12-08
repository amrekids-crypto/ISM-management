# CultureFit: Go or No-Go

Challenge **I1 · Going abroad on a hunch** (Topic 10 Hackathon).

- App: https://amrekids-crypto.github.io/ISM-management/
- Video: YouTube Unlisted, link sent with the hand-in (due 9 Dec 12:00)
- Team: Kristaps Ziemelis, Karolis Kasperiunas, Meri Antonyan, Viktorija Arbačiauskaitė, Ivan Folomieiev, Mykhailo Okonskyi
- Build log and AI-use declaration: [BUILD_LOG.md](BUILD_LOG.md)

## The problem

Gen Z founders can sell online to any country from day one. Many pick the first foreign market because a trend looks big on TikTok or a friend lives there, and keep spending even when the signals say no. Example: a Lithuanian food brand goes to Poland after a viral video. The shop has no BLIK payment and English-only labels, so sales stay near zero while the ad budget burns. CultureFit makes the founder check the market, write a real strategy and run a small, capped test before spending more.

A young Lithuanian (or Latvian) start-up picks its home country and a target country. The app compares the two side by side across 18 rules in 6 areas (colours and symbols, meetings, workers, payments, marketing law, calendar) and marks each one acceptable, risky or not acceptable. It then rates the market, builds a strategy, checks whether that strategy is real, and helps run a small, capped test before the company spends serious money.

Countries (37): Lithuania, Latvia, Estonia, Poland, Germany, Austria, Switzerland, Czechia, Hungary, Romania, Finland, Sweden, Norway, Denmark, UK, Ireland, France, Belgium, Netherlands, Spain, Portugal, Italy, Greece, Ukraine, Turkey, USA, Canada, Mexico, Brazil, Japan, China, South Korea, India, Singapore, Australia, UAE, Saudi Arabia.

Sectors (20 products and services): the chosen sector decides which rules matter (hidden or counted double), sets typical Five Forces values and adds sector rules for the target country (e.g. CPNP for cosmetics in the EU, halal for food in the UAE).

How you sell: who buys (people, companies or both), the channel (own shop, marketplace, social media, distributor, own physical shop, local team) and the price level. B2B makes meetings and decision rows count double and hides consumer returns; a marketplace names the biggest local marketplaces; your own shop or team brings in wage, holiday and contract rules; the price is compared with local wages.

## Course models inside the app (and where the user sees them)

The app is a 3-screen questionnaire (about you, the market, your plan), then one result page built from the answers.

| Model | Where the user answers | Where the user sees it in the result |
|---|---|---|
| PESTEL | Picks areas to check (question 2) | Culture check: every row has a PESTEL letter; PESTEL fit bars |
| Porter's Five Forces | Five sliders written as questions (question 2) | Market score |
| SWOT → TOWS | Strengths and weaknesses (question 1) | SWOT built from answers + culture rows + forces; TOWS moves |
| Rumelt: good vs bad strategy | Problem, approach, actions (question 3) | Strategy check: diagnosis, guiding policy, coherent actions, fluff words, ignored red flags, "hunch" reasons |
| Mintzberg: deliberate vs emergent | Test budget, weeks, target, stop rule (question 3) | Weekly test tracker: plan vs what really happened |
| Rogers: diffusion of innovations | Four product sliders (question 2) | Adoption curve and Adoption score; compatibility comes from the culture check |

The Result screen combines Culture Fit (40%), Market (35%) and Adoption (25%) into Go / Test small / No-Go, lists the 3 things to change before launch, and has an **Ask AI (Gemini)** button that copies the full result as a prompt and opens Gemini.

## What makes it different

- **Gut vs evidence.** The founder says how sure they feel (1 to 10) before seeing anything. The result puts that next to the evidence score and calls out the gap (escalation of commitment).
- **Market map.** Instead of checking one country, the app scores all 36 targets for the founder's sector and shows where their pick ranks.
- **Hype Check.** Founders often go abroad because a post went viral. Paste the comments and the app guesses each comment's language from letters, common words and flag emoji, then shows how many are in the target country's language. "5,000 comments" can turn out to be 2% Polish. No server. For a YouTube link the app loads up to 300 comments itself with the user's own free YouTube API key, which stays in their browser and is never stored in the repo or the share link. TikTok and Instagram need a login to read comments, so there the user pastes them. We wanted to ship our own YouTube key so it works for everyone, but our rules (AGENTS.md) ban keys in a public repo: anyone could copy it and use up the daily quota. So the user either pastes comments or uses their own key.
- **Launch checklist.** Every fix, sector rule and selling tip for the chosen pair becomes a tick box, saved in the browser, so the result turns into a to-do list.
- **Share link without a server.** All answers are packed into the URL (`#s=...`), so a teammate or boss opens the same result. Nothing is stored online.
- **A score ring with a plain verdict (Go, Test first, Not now)**, a Rumelt "fluff word" and "ignored red flag" detector, a PDF summary and a full prompt for Gemini.

## Run

Static site, no build, no server, no keys. Open `index.html`, or use GitHub Pages. Answers are stored only in the browser (localStorage).

## Files

- `index.html`: questionnaire (3 screens) and the result page
- `style.css`: styles, mobile first
- `data.js`: 7 core countries, 18 culture rows, Five Forces, Rogers, sources
- `data-more.js`: 18 more countries for the same rows
- `data-more-2.js`: 12 more countries (DK, CZ, AT, CH, BE, PT, GR, RO, HU, BR, MX, SA)
- `sectors.js`, `sectors-more.js`, `sectors-tips-2.js`: 20 products and services with row weights, Five Forces defaults and sector rules
- `selling.js`: who buys, sales channel and price level, with their weights and advice
- `app.js`: logic, scoring, SWOT/TOWS, Rumelt check, Mintzberg tracker
- `summary.js`: collects every answer and result; builds the Ask Gemini prompt and the downloadable PDF summary
- `i18n*.js`: English, Lithuanian and Russian interface
- `vendor/jspdf.umd.min.js`: jsPDF 2.5.2 (MIT) for the PDF; `fonts/`: IBM Plex Sans (SIL Open Font Licence)
- `WORKLOG.md`, `AGENTS.md`: how our team and our AI assistants split the work
- `flags/`: country flag SVGs from the flag-icons package (MIT licence, see flags/LICENSE)
- `ux-review.md`: the AI usability test we used to fix bugs
- `BUILD_LOG.md`: build log and AI-use declaration

Facts in `data.js` are short summaries. Check them with the official sources listed in the app before making real decisions.
