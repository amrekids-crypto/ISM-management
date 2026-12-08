# WORKLOG: who did what

Every person and every AI on this team writes here. Read the whole file BEFORE you start, so two people don't build the same thing.

## Rules (for humans and AI assistants)

1. Before starting: `git pull`, read this file, check the "In progress" table.
2. Claim your task: add a row to "In progress" with your name/AI, the task and the files you will touch. Commit and push this change right away.
3. Don't edit files someone else has claimed. If you must, ask them first.
4. When done: move your row to "Done" with a one-line summary, then commit and push.
5. Keep commits small and pull often to avoid merge conflicts.

## Project

CultureFit: Go or No-Go. Challenge I1 (Going abroad on a hunch). A static web app (HTML + CSS + JS, no server, no keys).
Files: `index.html` (layout), `style.css`, `data.js` (country facts), `app.js` (logic).
Flow: 3 question screens (about you; the market: Five Forces + Rogers sliders + areas; your plan: Rumelt fields + test plan) → one result page (stamp, next step, culture check with PESTEL, market, SWOT/TOWS, Rogers curve, Mintzberg test tracker, Ask Gemini).

## In progress

| Who | Task | Files | Started |
|---|---|---|---|

## Done

| Who | What | Files | Time |
|---|---|---|---|
| Claude (session A) | Data for 7 countries (LT, LV, PL, DE, US, JP, UAE), 18 culture rows in 6 categories, with sources | data.js | 07:16 UTC |
| Claude (session A) | Page layout for all 6 steps, mobile-first styles | index.html, style.css | 07:17 UTC |
| Claude (session A) | Created this WORKLOG and AI rules (AGENTS.md, CLAUDE.md) | WORKLOG.md, AGENTS.md, CLAUDE.md | 07:18 UTC |
| Claude (session A) | app.js: all 6 steps work, scores, SWOT/TOWS, Rumelt check, Rogers curve, Mintzberg log, Result | app.js | 07:22 UTC |
| Claude (session A) | "Ask AI (Gemini)" button on Result: copies a full prompt and opens Gemini | app.js, index.html, style.css | 07:24 UTC |

| Claude (session A) | README.md | README.md | 07:26 UTC |
| Claude (session A) | Redesign: passport/visa-page look, entry stamp on Result, IBM Plex, no emoji or gradients | style.css, index.html, app.js, data.js | 07:34 UTC |
| Claude (session A) | Moved code to branch main; GitHub Pages turned on by owner | - | 07:36 UTC |

| Claude agent 2 | Sector picker (10 products/services): row weights, hidden rows, Five Forces defaults, sector rules per country, in scores and Gemini prompt | sectors.js, app.js | 07:41 UTC |
| Claude agent 3 | UI: Back buttons, "Step N of 5", 44px tap targets, contrast checked, desktop layout, clearer step texts | style.css, index.html | 07:41 UTC |
| Claude agent 4 | Phone UX test, 15 issues in ux-review.md | ux-review.md | 07:41 UTC |
| Claude (session A) | Fixed UX P1 1-4 (Gemini popup on iPhone, hidden Result tab, Rumelt never green, red-card check) and P2 6, 7, 8, 10 (slider values, emergent change detection, budget vs success, test period over) | app.js | 07:43 UTC |

| Claude agent 1 | 18 more countries (EE, FI, SE, NO, GB, FR, NL, ES, IT, IE, UA, CN, KR, IN, CA, AU, SG, TR), all 18 rows. To check: 2025 wage figures for GB, FR, NL, ES, IE, UA, KR, CA, AU | data-more.js | 07:42 UTC |

| Claude (session A) | Questionnaire first (3 screens: about you, market, plan), one result page at the end; Five Forces and Rogers sliders written as questions | index.html, app.js, data.js, README.md | 07:45 UTC |
| Claude (session A) | Fixes after web fact check: 2026 wages (9 countries), BLIK/keyword Rumelt bug, sensible TOWS, short Opportunities, Sunday trading order, default-slider note, PESTEL row counts, "Your next step" (reason + closest market), one-line model explanations, PL/LT sources, README problem + links, BUILD_LOG.md with AI declaration | data.js, data-more.js, app.js, index.html, README.md, BUILD_LOG.md | 07:53 UTC |

| Claude (session A) | Click on the CultureFit logo goes back to question 1 | index.html, app.js, style.css | 07:54 UTC |

| Claude (session A) | Flags as SVG files in flags/ (flag-icons, MIT) because Windows does not draw flag emoji | flags/, index.html, app.js, style.css | 07:54 UTC |

| Claude (session A) | "Why this country?": 12 answers (5 evidence, 7 hunch), each with its own Rumelt warning and next-step advice | data.js, app.js, index.html | 07:55 UTC |

| Claude (session A) | 11 strengths and 11 weaknesses (removed "Experience in the Baltics"), each with its own TOWS move | data.js, app.js | 07:56 UTC |

| Claude (session A) | Culture rows: soft green/yellow/red background instead of status words; legend with swatches | app.js, index.html, style.css | 07:59 UTC |

| Claude (session A) + agents | Language switch EN / LT / RU (UI, options, verdicts; country notes stay English). Cache-busting ?v= on all files | i18n*.js, index.html, app.js, style.css | 08:04 UTC |

| Claude agents LT, RU | Batch 2 translations: advice, sector rules, TOWS moves, sentence templates | i18n-lt-2.js, i18n-ru-2.js | 08:06 UTC |

| Claude (session A) | Removed filler labels (hidden rows, key-for, row counts, question numbers), plainer hints, flags next to Your result tab instead of LT → FR in header | app.js, index.html, i18n*.js, style.css | 08:14 UTC |

| Claude (session A) | summary.js: full Gemini prompt with all user answers; Download summary (PDF) with jsPDF + IBM Plex (works for LT and RU letters). Pitch videos recorded (desktop + mobile, 60s cuts) | summary.js, app.js, index.html, vendor/, fonts/ | 08:19 UTC |

| Claude (session A) | Gut vs evidence (Q1 slider + result), market map of all countries for the sector, share link (#s= in URL), added to prompt and PDF | app.js, summary.js, index.html, i18n.js, style.css, README.md, BUILD_LOG.md | 08:26 UTC |

| Claude (session A) | Team names in README and BUILD_LOG; Final version commit | README.md, BUILD_LOG.md, WORKLOG.md | 08:40 UTC |

| Claude agents | 12 more countries with flags and LT/RU names; 10 more sectors with tips and LT/RU | data-more-2.js, sectors-tips-2.js, i18n-countries-2.js, sectors-more.js, i18n-sectors-2.js, flags/ | 09:00 UTC |

| Claude (session A) | New questions: who buys, sales channel, price level (weights, marketplace names, price vs wages), in result, prompt and PDF | selling.js, i18n-selling.js, app.js, summary.js, index.html | 09:02 UTC |

| Claude (session A) | Empty test block on the result now shows a worked example (3 demo weeks and the Mintzberg verdict) | app.js, i18n-selling.js | 09:15 UTC |

| Claude (session A) | QA fixes from Gemini review (FEEDBACK.md on feedback/qa-review): Rumelt box shown twice, sector Five Forces on first load, zero target/budget guards, SWOT translated in PDF, 20+ missing LT/RU strings, SWOT one column on phones, Rogers 5th attribute hint, duplicate sources. Not done: Hype Check (needs server/API), RU/LT keyword detection, Rogers label overlap in LT/RU | app.js, style.css, index.html, data.js, i18n-fixes.js | 09:20 UTC |

| Claude (session A) | QA round 2: Rogers labels as a legend (no overlap in LT/RU), plan check and test notes understand RU/LT words, PDF score and 'not covered' layout, gut verdict and market map in PDF and prompt, PDF button keeps language, '(home)' translated, share link no longer overwrites saved answers, home/target swap, phone tabs and test table. FEEDBACK.md copied to main | app.js, summary.js, style.css, index.html, i18n-fixes.js, FEEDBACK.md | 09:22 UTC |

| Claude (session A) | Launch checklist on the result: every fix, sector rule and selling tip as a tick box, saved in the browser, EN/LT/RU | app.js, style.css, i18n-fixes.js | 09:24 UTC |

| Claude (session A) | Result page reordered: next step, 3 fixes and the checklist first; sector rules and selling tips live in the checklist; detailed model sections fold open on tap | app.js, index.html, style.css, i18n-fixes.js | 09:35 UTC |

| Claude (session A) | Result shows the test verdict only once weeks are logged; example removed | app.js | 09:36 UTC |

| Claude (session A) | Removed the "Change my answers" button from the result | index.html | 09:39 UTC |

| Claude (session A) | Passport security-print look on the cover band and a stamp mark in the logo (page lines removed: they hurt readability) | style.css | 09:44 UTC |

| Claude (session A) | Hype Check: paste comments from the post that gave you the idea; the app guesses each comment's language (letters, common words, flag emoji) and shows how many are in the target country's language. In result, prompt and PDF; EN/LT/RU | hype.js, i18n-hype.js, app.js, summary.js, index.html, style.css | 09:47 UTC |

| Claude (session A) | Design: the result is now a visa sticker (holder, destination, goods, valid for, score, decision), the entry stamp beside it and a machine-readable zone at the bottom; verdict boxes use soft fills instead of side stripes; stamp animates only when the result opens | app.js, style.css, i18n-fixes.js, i18n-ru.js | 09:49 UTC |

| Claude (session A) | Visa sticker result reverted to the stamp and big score (team didn't like it); soft verdict fills and one-time stamp animation kept | app.js, style.css | 09:52 UTC |

| Claude (session A) | Soft verdict fills reverted to side stripes; stamp animates as before; slow drifting background wash in burgundy, green and ochre (40s loop, off with reduced motion) | style.css | 09:55 UTC |

| Claude (session A) | Header: pattern lines removed, static soft burgundy gradient instead | style.css | 09:57 UTC |

| Claude (session A) | Hype Check loads YouTube comments by itself (YouTube Data API v3, up to 300 comments, user's own free key kept only in their browser, never in the repo or share link). TikTok/Instagram links get a note to paste comments, since those sites need a login | hype.js, i18n-hype.js, app.js, index.html | 09:59 UTC |

| Claude (session A) | RU: stamp 'Пробный въезд' instead of 'Въезд на тест'; country names after prepositions reworded ('в стране {T}', 'Ваш выбор: {c}') | i18n.js, i18n-ru-2.js | 10:02 UTC |
| Claude (session A) | Dropped the passport/entry theme: result is now a score ring with a plain verdict (Go, Test first, Not now), heading 'Your result', no stamp. Same labels in the PDF | app.js, summary.js, style.css, index.html, i18n-fixes.js, README.md | 10:06 UTC |
| Claude (session A) | README and BUILD_LOG: why Hype Check has no built-in YouTube key (AGENTS.md bans keys in a public repo), so users paste comments or use their own key | README.md, BUILD_LOG.md | 10:09 UTC |
| Claude (session A) | LT/RU: 534 country notes and sector tips translated (new i18n-notes.js), notes in '3 things', SWOT threats and PDF now translated; RU wording fixes (TOWS, SO/ST/WO/WT, test verdicts, Five Forces line, product field); LT verdict 'Pirmiausia testas' | i18n-notes.js, i18n-ru.js, i18n-ru-2.js, i18n-fixes.js, i18n.js, app.js, summary.js, index.html | 10:23 UTC |
| Claude (session A) | BUILD_LOG.md brought up to date (timeline to 12:23, Hype Check, translations, design round, Gemini and YouTube in the AI-use table); WORKLOG times corrected from git | BUILD_LOG.md, WORKLOG.md | 10:26 UTC |

## Free tasks (claim one by moving it to "In progress")

- Check facts in `data.js` against official sources (minimum wages 2026, leave days, ad rules). Fix any wrong ones.
- Add the YouTube link to the hand-in (due 9 Dec 12:00).
- Test on a phone: every step, every country pair, report bugs here.
- Video script (2 to 3 min) for tomorrow.
