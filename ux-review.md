# UX review (agent 4, phone 390x844, 07:50 UTC)

Tested: setup, all category toggles, LV→LT, LT→AE, home = target, empty fields, bad and good Rumelt text, manual/demo/clear log, Result, Ask Gemini, reload, Start over. No JS errors, no horizontal page overflow.

## P1: fix before 11:50

1. **Ask Gemini may be blocked on iPhone/Safari.** app.js `$("askAI").onclick`: `window.open` runs after `await navigator.clipboard.writeText`, so the user-gesture is lost and popup blockers can stop it. Fix: open first, then copy:
   `const w = window.open("https://gemini.google.com/app", "_blank"); try { await navigator.clipboard.writeText(text); ... }` (drop `"noopener"` or set `w.opener = null`).
2. **Step tabs overflow, Result tab is hidden.** `#steps` scrollWidth 517px vs 390px; on step 1 the user can't see that "5 Test" and "Result" exist. Fix (style.css): shorter labels on mobile ("1 Plan" etc.), or `.steps button{padding:8px 8px;font-size:13px}` + `.steps{justify-content:space-between}`, or scroll the active tab into view in `go()`: `document.querySelector('#steps .active').scrollIntoView({inline:'center',block:'nearest'})`.
3. **Rumelt verdict can never turn green if reason = TikTok/friend.** The hunch reason stays a "problem" even after a full good diagnosis, so the user gets "Weak strategy" forever. Fix (app.js `renderRumelt`): count the reason as a problem only when the diagnosis is short: `if (S.reason === "trend" && S.diag.trim().length < 40) problems.push(...)`, else show it as a note under a green verdict.
4. **"Ignores red cards" check is fooled by common words.** It matches only the first word of the title ("how", "who", "market", "business"), so actions like "How we handle it" count as addressing "How direct people are". Fix: match on a keyword list per row, e.g. add `kw:["religio","modest","halal"]` to DIMS, or match `d.id` plus 2 longest title words: `d.title.toLowerCase().split(" ").filter(w=>w.length>5)`.

## P2: should fix

5. **Five Forces untouched = silent 50/100.** Result uses default 3s even if the user never opened step 3. Fix: track `S.forcesTouched`; on Result show "Market not rated yet, go to step 3" instead of 50.
6. **Sliders show no value.** Five Forces and Rogers ranges have no number. Fix: add `<output>` with "2 of 5" next to each name, updated on input.
7. **Mintzberg "emergent" counts any note as a change.** "English ads, almost no sign-ups" is an observation, not a course change. Fix: add a checkbox "We changed the plan this week" to the log form and count those, not notes.
8. **Budget check ignores success.** €600 spent with 30 sign-ups (3x target) shows red "stop". Fix: if budget hit and last week ≥ target, say "Budget used up, but target hit: decide deliberately whether to raise the budget (watch escalation of commitment)".
9. **PESTEL bars from 1 row look extreme.** LT→AE shows "Political 0" from a single row. Fix: show the row count, "0 (1 row)", and use grey for letters with fewer than 2 rows.
10. **Weeks field is unused.** `S.weeks` never affects the verdict. Fix: when `S.log.length > S.weeks`, say "Planned test period is over: decide go or stop."
11. **Sector rules box shows even when all categories are off** (with "Pick at least one area above"). Fine to keep, but put it above the empty message.

## P3: nice

12. home = target: picking LV as target when home is LV resets home to LT instead of swapping. Fix: swap with the previous value.
13. TOWS uses only the first S/W/O/T item, and "Fix 'Small budget' ... find a local partner" doesn't make sense. Use 2 items per quadrant and per-weakness fixes (budget → "cap the test at €X").
14. "Enter spend and sign-ups." uses `alert()`; show an inline message under the form instead.
15. A one-line "why this model" note under each step heading (e.g. "Rumelt: a goal is not a strategy") would make the theory easier to spot in the video.
