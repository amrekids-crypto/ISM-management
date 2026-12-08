// CultureFit data. Levels are 1-5. "scale" rows compare the gap between home and target.
// "match" rows compare groups: same group = acceptable, different = the row's mismatch status.
// Facts were checked against the sources listed in SOURCES. Re-check before real decisions.

const COUNTRIES = {
  LT: { name: "Lithuania", flag: "🇱🇹" },
  LV: { name: "Latvia", flag: "🇱🇻" },
  PL: { name: "Poland", flag: "🇵🇱" },
  DE: { name: "Germany", flag: "🇩🇪" },
  US: { name: "USA", flag: "🇺🇸" },
  JP: { name: "Japan", flag: "🇯🇵" },
  AE: { name: "UAE", flag: "🇦🇪" }
};

const CATEGORIES = [
  { id: "symbols", name: "Colours & symbols", pestel: "S" },
  { id: "meetings", name: "Meetings & communication", pestel: "S" },
  { id: "workers", name: "Workers & HR", pestel: "L" },
  { id: "payments", name: "Payments & shopping", pestel: "E" },
  { id: "law", name: "Marketing & law", pestel: "L" },
  { id: "calendar", name: "Calendar & seasons", pestel: "S" }
];

const DIMS = [
  // ---------- Colours & symbols ----------
  { id: "colours", cat: "symbols", pestel: "S", title: "Colour meanings", type: "match", mismatch: "yellow",
    v: {
      LT: ["west", "White means clean or wedding, black means mourning."],
      LV: ["west", "Same European meanings: white for weddings, black for mourning."],
      PL: ["west", "European meanings; white and red are the national colours."],
      DE: ["west", "European meanings; plain, clean design is trusted."],
      US: ["west", "Western meanings; red, white and blue read as patriotic."],
      JP: ["jp", "White is linked to funerals as well as purity. Red and white together mean celebration."],
      AE: ["ae", "Green is tied to Islam and the flag. Use national colours and religious symbols with care."]
    }},
  { id: "numbers", cat: "symbols", pestel: "S", title: "Unlucky numbers in prices and packs", type: "scale",
    v: {
      LT: [1, "No strong number taboos in business."],
      LV: [1, "No strong number taboos in business."],
      PL: [1, "No strong number taboos in business."],
      DE: [1, "No strong number taboos in business."],
      US: [2, "13 is mildly unlucky; many buildings skip the 13th floor."],
      JP: [5, "4 (shi) sounds like 'death' and 9 like 'suffering'. Avoid packs of 4."],
      AE: [1, "No major number taboos in retail."]
    }},
  { id: "religion", cat: "symbols", pestel: "S", title: "Religion and modesty in ads", type: "scale",
    v: {
      LT: [2, "Catholic majority, mostly relaxed. Mocking religion still backfires."],
      LV: [1, "Mixed Lutheran, Catholic and Orthodox; mostly secular day to day."],
      PL: [3, "Strong Catholic identity. Religious jokes in ads can cause real backlash."],
      DE: [2, "Secular in business; religion is rarely used in ads."],
      US: [2, "Varies by state; brands usually stay neutral."],
      JP: [2, "Low religious sensitivity in ads, strong norms about politeness."],
      AE: [5, "No alcohol or pork imagery, modest clothing in visuals, respect Ramadan."]
    }},
  { id: "gifts", cat: "symbols", pestel: "S", title: "Business gifts", type: "scale",
    v: {
      LT: [2, "Small gifts are fine, not expected at a first meeting."],
      LV: [2, "Small gifts are fine, not expected."],
      PL: [2, "Small gifts like flowers or sweets are welcome."],
      DE: [2, "Modest gifts only; many firms have strict compliance limits."],
      US: [2, "Kept small; anti-bribery rules and company limits apply."],
      JP: [5, "A ritual: wrapped, given with both hands, often at first meetings and in seasons (ochugen, oseibo)."],
      AE: [4, "Common in building relationships. Never alcohol. Give and receive with the right hand."]
    }},

  // ---------- Meetings & communication ----------
  { id: "punctual", cat: "meetings", pestel: "S", title: "Punctuality", type: "scale",
    v: {
      LT: [4, "Be on time; small delays are tolerated."],
      LV: [4, "On time is expected."],
      PL: [4, "On time is expected, with a bit of flexibility."],
      DE: [5, "Being late reads as unreliable. Agendas are sent in advance."],
      US: [4, "On time; meetings are short and goal-focused."],
      JP: [5, "Arrive early. Lateness damages trust."],
      AE: [2, "Meetings may start late or be interrupted; the relationship comes first."]
    }},
  { id: "direct", cat: "meetings", pestel: "S", title: "How direct people are", type: "scale",
    v: {
      LT: [4, "Fairly direct, little small talk."],
      LV: [4, "Reserved but direct; few compliments."],
      PL: [4, "Direct, but trust is built through personal contacts."],
      DE: [5, "Very direct; criticism is about the work, not the person."],
      US: [3, "Direct on goals, but feedback is wrapped in positives."],
      JP: [1, "Indirect: 'that is difficult' often means no. A 'yes' can mean 'I hear you'."],
      AE: [2, "Indirect and polite; open disagreement in public is avoided."]
    }},
  { id: "hierarchy", cat: "meetings", pestel: "S", title: "Who makes the decision", type: "scale",
    v: {
      LT: [3, "Managers decide, but open discussion is normal."],
      LV: [3, "Managers decide after some discussion."],
      PL: [4, "Titles matter; the senior person decides."],
      DE: [3, "Clear responsibilities; decisions follow process and expertise."],
      US: [2, "Flat style, first names; one person can decide fast."],
      JP: [5, "Group consensus (nemawashi) before formal approval. Slow, but decisions stick."],
      AE: [5, "The senior person or owner family decides; personal trust matters most."]
    }},

  // ---------- Workers & HR ----------
  { id: "leave", cat: "workers", pestel: "L", title: "Minimum paid holiday", type: "scale",
    v: {
      LT: [3, "20 working days a year (5-day week)."],
      LV: [3, "4 calendar weeks a year."],
      PL: [3, "20 days, 26 after 10 years of work history."],
      DE: [3, "20 days on a 5-day week by law; 25 to 30 is common."],
      US: [1, "No federal minimum paid holiday."],
      JP: [2, "10 days after 6 months, rising with years of service."],
      AE: [4, "30 calendar days after one year of service."]
    }},
  { id: "wage", cat: "workers", pestel: "E", title: "Wage floor and labour cost", type: "scale",
    v: {
      LT: [3, "Minimum wage €1,153 per month gross (2026)."],
      LV: [2, "Minimum wage €780 per month (2026)."],
      PL: [3, "Minimum wage PLN 4,806 per month (2026), about €1,130."],
      DE: [5, "Minimum wage €13.90 per hour (2026), €14.60 from 2027."],
      US: [4, "Federal $7.25/h, but many states and cities pay $15+."],
      JP: [4, "National average minimum about ¥1,121/h (Oct 2025). Check the latest."],
      AE: [3, "No general minimum wage, but skilled staff are expensive and employers pay visas."]
    }},
  { id: "firing", cat: "workers", pestel: "L", title: "Hiring and firing rules", type: "scale",
    v: {
      LT: [3, "Written contract; notice and severance set by the Labour Code."],
      LV: [3, "Written contract; dismissal only for reasons listed in the Labour Law."],
      PL: [3, "Notice of 2 weeks to 3 months, depending on tenure."],
      DE: [5, "Strong protection after 6 months in firms with 10+ staff; works councils have a say."],
      US: [1, "Mostly at-will: either side can end the job at any time (not in Montana)."],
      JP: [4, "Dismissal must be objectively reasonable; firing is hard in practice."],
      AE: [3, "Employer handles work visas; end-of-service gratuity must be paid."]
    }},

  // ---------- Payments & shopping ----------
  { id: "payment", cat: "payments", pestel: "T", title: "Need for local payment methods", type: "scale",
    v: {
      LT: [2, "Cards, bank links and Apple/Google Pay."],
      LV: [2, "Cards and bank links."],
      PL: [5, "BLIK is the top online method; without it you lose many buyers."],
      DE: [4, "PayPal and pay-on-invoice (Kauf auf Rechnung) are expected."],
      US: [1, "Cards, Apple Pay and buy-now-pay-later."],
      JP: [4, "Credit cards, convenience-store (konbini) payment and PayPay."],
      AE: [3, "Cards are common, but cash on delivery is still widely used."]
    }},
  { id: "returns", cat: "payments", pestel: "L", title: "Returns and consumer rights", type: "scale",
    v: {
      LT: [4, "EU: 14-day right to cancel online orders."],
      LV: [4, "EU: 14-day right to cancel online orders."],
      PL: [4, "EU: 14-day right to cancel online orders."],
      DE: [5, "EU 14 days, plus high return rates in fashion; free returns are expected."],
      US: [2, "No federal right; 30-day store policies are the norm."],
      JP: [2, "Seller sets the return policy; if none is shown, buyers get 8 days."],
      AE: [2, "Depends on seller policy; it must be clear at checkout."]
    }},
  { id: "language", cat: "payments", pestel: "L", title: "Language of shop, labels, support", type: "match", mismatch: "yellow",
    v: {
      LT: ["lt", "Lithuanian required for consumer information."],
      LV: ["lv", "Latvian required for consumer information (State Language Law)."],
      PL: ["pl", "Polish required for consumer information (Polish Language Act)."],
      DE: ["de", "German needed for labels, terms and support."],
      US: ["en", "English."],
      JP: ["ja", "Japanese site and support expected; English alone sells poorly."],
      AE: ["ar", "Arabic and English; Arabic labels required on food."]
    }},

  // ---------- Marketing & law ----------
  { id: "data", cat: "law", pestel: "L", title: "Customer data rules", type: "match", mismatch: "yellow",
    v: {
      LT: ["eu", "GDPR."],
      LV: ["eu", "GDPR, same as the rest of the EU."],
      PL: ["eu", "GDPR, same as the rest of the EU."],
      DE: ["eu", "GDPR, enforced strictly by German regulators."],
      US: ["us", "No single federal law; state laws like California's CCPA."],
      JP: ["jp", "APPI. The EU has an adequacy decision for Japan, so data can flow."],
      AE: ["ae", "UAE PDPL (2021), plus separate free-zone rules (DIFC, ADGM)."]
    }},
  { id: "ads", cat: "law", pestel: "L", title: "Advertising rules", type: "scale",
    v: {
      LT: [3, "Alcohol advertising banned since 2018; influencer ads must be labelled."],
      LV: [3, "Strict alcohol and gambling ad rules; ads must be in Latvian."],
      PL: [3, "Strict alcohol ad rules; influencer ads must be labelled."],
      DE: [4, "Strict fair-competition law (UWG); paid posts must say 'Werbung'."],
      US: [2, "FTC requires clear #ad disclosure; otherwise fairly free."],
      JP: [3, "Stealth marketing illegal since Oct 2023; exaggerated claims are punished."],
      AE: [5, "Influencers need an advertiser permit; content must respect religion and public morals."]
    }},
  { id: "entry", cat: "law", pestel: "P", title: "Market entry and trade rules", type: "match", mismatch: "red",
    v: {
      LT: ["eu", "EU single market."],
      LV: ["eu", "EU single market: no customs; VAT on online sales via OSS."],
      PL: ["eu", "EU single market: no customs; VAT on online sales via OSS."],
      DE: ["eu", "EU single market, plus packaging registration (LUCID) before selling."],
      US: ["us", "Customs and import duties; sales tax differs by state."],
      JP: ["jp", "Customs, import duties and 10% consumption tax."],
      AE: ["ae", "Needs a mainland or free-zone licence; 5% VAT."]
    }},

  // ---------- Calendar & seasons ----------
  { id: "peaks", cat: "calendar", pestel: "E", title: "Shopping calendar", type: "scale",
    v: {
      LT: [1, "Christmas and Black Friday; Joninės (24 June) is a holiday."],
      LV: [1, "Christmas and Black Friday; Jāņi (23 to 24 June) slows the whole country."],
      PL: [1, "Christmas and Black Friday; long May weekend (1 to 3 May)."],
      DE: [1, "Christmas season from late November; Black Friday is growing."],
      US: [2, "Thanksgiving, Black Friday and Cyber Monday are the biggest days."],
      JP: [4, "Golden Week (late April to early May), Obon (August), New Year (1 to 3 Jan)."],
      AE: [5, "Ramadan and Eid move about 11 days earlier each year; White Friday; Dubai Shopping Festival."]
    }},
  { id: "sunday", cat: "calendar", pestel: "L", title: "Sunday trading", type: "scale",
    v: {
      LT: [1, "Shops open on Sundays."],
      LV: [1, "Shops open on Sundays."],
      PL: [5, "Most Sunday trading in shops is banned (8 trading Sundays in 2026). Online sales are allowed."],
      DE: [5, "Shops closed on Sundays by law. Online sales are allowed."],
      US: [1, "Shops open on Sundays."],
      JP: [1, "Shops open on Sundays."],
      AE: [1, "Weekend is Saturday and Sunday since 2022; malls open daily."]
    }}
];

const STRENGTHS = ["Low price", "High quality", "Unique product", "Eco or sustainable product", "Already selling well at home", "Good reviews and loyal customers", "Strong social media", "Fast delivery", "Digital product, no shipping", "Team speaks English", "Founders know the industry"];
const WEAKNESSES = ["Small budget", "No sales yet at home", "No local language speaker", "No local partner", "No brand abroad", "Team of 1 to 3 people", "Founders also study or work", "Slow or costly shipping", "No legal or tax know-how", "Product is hard to adapt", "Support only in our time zone"];

const FORCES = [
  { id: "rivalry", q: "How many competitors already sell something like this there?", name: "Rivalry among competitors", low: "Few rivals", high: "Crowded market" },
  { id: "buyers", q: "How easily can buyers switch to someone else?", name: "Bargaining power of buyers", low: "Buyers have few options", high: "Buyers can switch easily" },
  { id: "suppliers", q: "How much do your suppliers control prices and terms?", name: "Bargaining power of suppliers", low: "Many suppliers", high: "Few suppliers set terms" },
  { id: "substitutes", q: "How many other ways can people solve the same need?", name: "Threat of substitutes", low: "No real substitute", high: "Many substitutes" },
  { id: "entrants", q: "How easy is it for new sellers to start there?", name: "Threat of new entrants", low: "Hard to enter", high: "Anyone can enter" }
];

const ROGERS = [
  { id: "advantage", name: "Relative advantage", q: "How much better is it than what locals use now?" },
  { id: "compatibility", name: "Compatibility", q: "Worked out from your culture check in the result." },
  { id: "simplicity", name: "Simplicity", q: "How easy is it to understand and use? (5 = very easy)" },
  { id: "trialability", name: "Trialability", q: "Can people try it cheaply first?" },
  { id: "observability", name: "Observability", q: "Can others see people using it?" }
];

const FLUFF = ["best", "leading", "world-class", "synergy", "disrupt", "revolutionary", "viral", "number one", "#1", "everyone", "dominate", "go big", "innovative", "maximize"];

const SOURCES = [
  ["Lithuania: Ministry of Social Security and Labour", "https://socmin.lrv.lt/en/"],
  ["Poland: legal acts database (Sunday trading law, Labour Code)", "https://isap.sejm.gov.pl/"],
  ["Poland: government portal", "https://www.gov.pl/"],
  ["UK National Minimum Wage rates", "https://www.gov.uk/national-minimum-wage-rates"],
  ["Netherlands minimum wage (Rijksoverheid)", "https://www.rijksoverheid.nl/onderwerpen/minimumloon"],
  ["Australia minimum wages (Fair Work)", "https://www.fairwork.gov.au/pay-and-wage/minimum-wages"],
  ["EU consumer rights, 14-day cancellation", "https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm"],
  ["EU minimum wages (Eurostat)", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Minimum_wage_statistics"],
  ["EU paid annual leave (Your Europe)", "https://europa.eu/youreurope/citizens/work/work-abroad/working-hours-holiday-leave/index_en.htm"],
  ["US Department of Labor, minimum wage and leave", "https://www.dol.gov/agencies/whd/minimum-wage"],
  ["UAE government portal (labour, VAT, weekend)", "https://u.ae/en"],
  ["Japan Ministry of Health, Labour and Welfare", "https://www.mhlw.go.jp/english/"],
  ["Japan Consumer Affairs Agency (stealth marketing rules)", "https://www.caa.go.jp/en/"],
  ["GDPR overview (European Commission)", "https://commission.europa.eu/law/law-topic/data-protection_en"]
];

// "Why this country?" answers. hunch = a reason that is not evidence about the market (Rumelt: not a diagnosis).
const REASONS = [
  { id: "data", label: "Market research and numbers", short: "market research", hunch: false,
    advice: "" },
  { id: "demand", label: "Customers from there already buy from us", short: "customers from there already buy from us", hunch: false,
    advice: "Good evidence. Check how many orders came from {T} last 3 months and what those buyers have in common." },
  { id: "partner", label: "A local partner or distributor offered to sell for us", short: "a local partner offered to sell for us", hunch: false,
    advice: "A partner lowers the risk. Check their track record and agree a small first order before exclusivity." },
  { id: "close", label: "It's close to home and easy to ship to", short: "it is close and easy to ship to", hunch: false,
    advice: "Distance helps with delivery, but check that buyers in {T} actually want the product." },
  { id: "language", label: "Someone on our team speaks the language", short: "someone on our team speaks the language", hunch: false,
    advice: "Language helps with support and ads. It does not prove demand: test it." },
  { id: "big", label: "It's a big market", short: "it is a big market", hunch: true,
    rumelt: "\"It's a big market\" is not a diagnosis. Big markets also have more competitors.",
    advice: "A big market also means more rivals. Pick one city or one customer group in {T} to test first." },
  { id: "cheap", label: "Ads or costs look cheap there", short: "ads or costs look cheap", hunch: true,
    rumelt: "Cheap ads are a cost, not a reason people will buy.",
    advice: "Cheap clicks don't mean sales. Count cost per sale in the test, not cost per click." },
  { id: "trend", label: "It looks big on TikTok or Instagram", short: "a social media trend", hunch: true,
    rumelt: "You picked the country because of a social media trend. A trend is not a diagnosis.",
    advice: "Check that the trend is local: search the hashtag in the local language and count local sellers in {T} before you spend." },
  { id: "friend", label: "A friend or relative lives there", short: "a friend lives there", hunch: true,
    rumelt: "You picked the country because a friend lives there. That is a contact, not a market.",
    advice: "Use your friend in {T} for 5 customer interviews, not as proof of a market." },
  { id: "competitor", label: "A competitor went there", short: "a competitor went there", hunch: true,
    rumelt: "You follow a competitor. Ask why they went and whether it worked.",
    advice: "Find out if it worked for the competitor in {T} before you follow: check their reviews, prices and if they are still there." },
  { id: "programme", label: "A grant, accelerator or event took us there", short: "a grant, accelerator or event took us there", hunch: true,
    rumelt: "A grant or event pays for the trip, not for customers.",
    advice: "Use the programme in {T} to meet 10 potential buyers, and decide on their answers, not on the free trip." },
  { id: "gut", label: "We like the country / gut feeling", short: "a gut feeling", hunch: true,
    rumelt: "A gut feeling is not a diagnosis.",
    advice: "Turn the feeling into a test: write down what would prove you wrong in {T}, then run the small test." }
];
