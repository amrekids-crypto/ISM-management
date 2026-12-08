# Build log: CultureFit (I1 · Going abroad on a hunch)

App: https://amrekids-crypto.github.io/ISM-management/
Repository: https://github.com/amrekids-crypto/ISM-management
Times below are Vilnius time (UTC+2), from the git history and WORKLOG.md.

## First prompt

We pasted the hackathon brief into Claude Code and asked: "Need to create a project". Then we asked for three ideas, picked I1, and gave our own idea (translated from Russian): "You are a company: you pick which country you are from and which country you want to expand to. You can pick several categories (colours, meetings, workers) and it shows what is acceptable and not acceptable. Expand this idea."

## Timeline

- 09:27 First working version: 7 countries, 18 culture rows, PESTEL tags, Five Forces, SWOT/TOWS, Rumelt check, Rogers curve, Mintzberg log, Ask Gemini button.
- 09:30 First design pass.
- 09:39 to 09:43 Four AI agents worked in parallel on separate files: 18 more countries, 10 product/service sectors, UI and accessibility, a usability test.
- 09:45 Questionnaire first, one personal result at the end.
- 09:55 Fixes after an independent fact check and review.
- 10:30 Unique features: gut-vs-evidence check, market map of all 24 countries, share link that carries answers in the URL; PDF summary and a fuller Gemini prompt; EN/LT/RU switch.
- 11:00 Two more agents in parallel: 12 more countries (37 in total) and 10 more sectors (20 in total), with LT and RU text. We added three new questions: who buys, sales channel and price level, which change the weights and advice.
- 11:17 to 11:20 Fixes from the Gemini QA review (FEEDBACK.md) and a launch checklist on the result page.
- 11:34 to 11:39 Result page reordered: next step, 3 fixes and the checklist first, details in sections you open.
- 11:43 to 11:57 Design round. The AI tried page lines, a passport print look and a visa sticker; we rejected all three. We kept a soft gradient background.
- 11:47 to 11:59 Hype Check, then automatic loading of YouTube comments.
- 12:06 Passport and entry theme dropped: the result is a score ring with a plain verdict (Go, Test first, Not now).
- 12:23 All 534 country notes and sector tips translated to Lithuanian and Russian; Russian text reviewed line by line.

## Three biggest changes

1. From a tool that showed results on every step to a 3-screen questionnaire that ends with one personal result. Users answer first and are not influenced by scores while answering.
2. From 7 countries and one generic product to 37 countries, 20 sectors and three questions on how the start-up sells (buyer, channel, price). The sector decides which rules matter: for SaaS, returns and Sunday trading are hidden; for food, religion and import rules count double; sector rules are added (e.g. EU allergen labels, halal in the UAE).
3. The result became advice and a to-do list: a score ring with a plain verdict (Go, Test first, Not now), "Your next step" based on why the founder chose the country (TikTok trend, a friend, a competitor), a launch checklist, gut vs evidence, a map of all markets, a PDF summary, a share link and a full prompt for Gemini. Hype Check shows how many comments under a viral video are really in the target country's language.

## What the AI got wrong and how we fixed it

- Out-of-date facts: 9 minimum wages (GB, FR, NL, ES, IE, UA, KR, CA, AU) were 2025 values. A second AI (Claude on the web) checked them against official sites (gov.uk, info.gouv.fr, rijksoverheid.nl, BOE, gov.ie, easylaw.go.kr, canada.ca, fairwork.gov.au) and we replaced them with 2026 values.
- The Rumelt check never turned green when the reason was "TikTok trend", even with a good plan. Fixed: the hunch is flagged when the diagnosis is weak, and is always explained in "Your next step".
- The "plan ignores red flags" check was fooled: "Add BLIK checkout" did not count as dealing with the payment row because it matched only words from the row title. Fixed with a keyword list per row.
- TOWS produced sentences that made no sense ("Use strong social media to reduce the threat need for local payment methods"). Rewritten: each strength, weakness and red row has its own concrete move.
- Opportunities listed 12 near-identical lines; now one summary line.
- The Sunday trading ban showed as a top fix for online shops. The text now says online sales are allowed, and it moves to the end of the list.
- The Ask Gemini button could be blocked on iPhone (the tab opened after an async copy). Fixed: copy first without waiting, then open the tab.
- The market score silently used default slider values. Now the result says so.
- The AI wrote estimated times in WORKLOG that were ahead of the real clock; we corrected them from git.
- A QA review by a second AI (Gemini) found the Rumelt box shown twice, the default sector using average Five Forces values, "Infinity%" when the weekly target was 0 and 20+ untranslated strings. We checked each one in the app and fixed it.
- In Lithuanian and Russian the country notes stayed in English, so one sentence mixed two languages. We had all 534 notes translated and reviewed the Russian text line by line: word-for-word phrases like "TOWS moves" and "borrow trust" were rewritten in natural Russian, and the Lithuanian verdict label was corrected.
- Design: the AI proposed background lines, a visa sticker and a passport stamp for the result. We tried them, didn't like them and had them removed.
- Hype Check: we wanted to put our own YouTube API key in the app so it loads comments for every visitor. Our repo rules (AGENTS.md) ban keys in a public repo, since anyone could copy it and use up the daily quota. So we kept two ways: paste the comments, or use your own free key, which stays only in your browser.
- The AI could not turn on GitHub Pages (no permission); we did it by hand in Settings.

## Course models inside the app and where the user sees them

| Model | Question screen | Result page |
|---|---|---|
| PESTEL | Q2: areas to check | Culture check rows with PESTEL letters; PESTEL fit bars |
| Porter's Five Forces | Q2: five sliders written as questions | Market score |
| SWOT → TOWS | Q1: strengths and weaknesses | SWOT grid and four TOWS moves |
| Rumelt: good vs bad strategy | Q3: problem, approach, actions | Strategy check (Rumelt) and "Your next step" |
| Mintzberg: deliberate vs emergent | Q3: budget, weeks, target, stop rule | Track your test: weekly log and verdict |
| Rogers: adoption | Q2: four product sliders | Adoption curve and score; compatibility comes from the culture check |

# AI-use declaration

| Tool | What for | What we checked | What we changed |
|---|---|---|---|
| Claude Code (cloud session) with parallel sub-agents | Ideas, all code, country and sector data, design, translations, README, this log | Ran the app on phone and desktop in EN, LT and RU; automated test of 2 home countries x 36 targets x 20 sectors x 3 buyer types x 6 channels, 25,920 cases (no errors); PDF in EN/LT/RU; scan of LT and RU screens for leftover English; read every result screen | Picked the challenge and the core idea ourselves; asked for questionnaire-first flow, more countries and sectors, sales questions, Hype Check, Ask Gemini button; rejected three design ideas; fixed the issues listed above |
| Claude (web) | Independent check of the live app, repo and facts | Compared wages, leave and Sunday trading rules with official government sites | Updated 9 wage figures, Sunday trading text, added Polish and Lithuanian sources |
| Gemini | QA review of the code and live app (FEEDBACK.md). The app's "Ask Gemini" button also sends the user's own result to Gemini for a second opinion | Checked each finding in the app | Fixed the bugs and translation gaps it found |
| YouTube Data API | Hype Check loads comments with the user's own key | Tested with sample responses | Key stays in the user's browser, never in the repo |

Every fact, screen and translation was checked by a person before it went into the app. No API keys, passwords or personal data are in the repository. Country facts are short summaries: the app tells users to check official sources before spending money.

Team: Kristaps Ziemelis, Karolis Kasperiunas, Meri Antonyan, Viktorija Arbačiauskaitė, Ivan Folomieiev, Mykhailo Okonskyi
