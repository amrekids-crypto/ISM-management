# CultureFit: Go or No-Go

Challenge **I1 · Going abroad on a hunch** (Topic 10 Hackathon).

A young Lithuanian (or Latvian) start-up picks its home country and a target country. The app compares the two side by side across 18 rules in 6 areas (colours and symbols, meetings, workers, payments, marketing law, calendar) and marks each one acceptable, risky or not acceptable. It then rates the market, builds a strategy, checks whether that strategy is real, and helps run a small, capped test before the company spends serious money.

Countries (25): Lithuania, Latvia, Estonia, Poland, Germany, Finland, Sweden, Norway, UK, Ireland, France, Netherlands, Spain, Italy, Ukraine, Turkey, USA, Canada, Japan, China, South Korea, India, Singapore, Australia, UAE.

Sectors (10 products and services): the chosen sector decides which rules matter (hidden or counted double), sets typical Five Forces values and adds sector rules for the target country (e.g. CPNP for cosmetics in the EU, halal for food in the UAE).

## Course models inside the app (and where the user sees them)

| Model | Where in the app |
|---|---|
| PESTEL | Step 2: every culture card has a PESTEL tag. Step 3: PESTEL bars per letter |
| Porter's Five Forces | Step 3: five sliders give a Market Attractiveness score |
| SWOT → TOWS | Step 4: SWOT built from user strengths/weaknesses, culture cards and forces; TOWS gives SO, ST, WO, WT strategies |
| Rumelt: good vs bad strategy | Step 4: checks for diagnosis, guiding policy, coherent actions, fluff words, ignored red flags, "hunch" reasons (TikTok trend, a friend) |
| Mintzberg: deliberate vs emergent | Step 5: test plan (deliberate) vs weekly log of what changed (emergent), with a budget cap and stop rule |
| Rogers: diffusion of innovations | Step 5: adoption curve (innovators 2.5%, early adopters 13.5%) and the five attributes; compatibility comes from the Culture Fit Score |

The Result screen combines Culture Fit (40%), Market (35%) and Adoption (25%) into Go / Test small / No-Go, lists the 3 things to change before launch, and has an **Ask AI (Gemini)** button that copies the full result as a prompt and opens Gemini.

## Run

Static site, no build, no server, no keys. Open `index.html`, or use GitHub Pages. Answers are stored only in the browser (localStorage).

## Files

- `index.html`: layout of the 6 steps
- `style.css`: mobile-first styles
- `data.js`: country facts and sources
- `app.js`: logic and scoring
- `WORKLOG.md`, `AGENTS.md`: how our team and our AI assistants split the work

Facts in `data.js` are short summaries. Check them with the official sources listed in the app before making real decisions.
