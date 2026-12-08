// 12 more countries. Loaded after data-more.js. Same scales and match groups as data.js.
// Where a 2026 number was uncertain, the note describes the rule without a figure.

Object.assign(COUNTRIES, {
  DK: { name: "Denmark", flag: "🇩🇰" },
  CZ: { name: "Czechia", flag: "🇨🇿" },
  AT: { name: "Austria", flag: "🇦🇹" },
  CH: { name: "Switzerland", flag: "🇨🇭" },
  BE: { name: "Belgium", flag: "🇧🇪" },
  PT: { name: "Portugal", flag: "🇵🇹" },
  GR: { name: "Greece", flag: "🇬🇷" },
  RO: { name: "Romania", flag: "🇷🇴" },
  HU: { name: "Hungary", flag: "🇭🇺" },
  BR: { name: "Brazil", flag: "🇧🇷" },
  MX: { name: "Mexico", flag: "🇲🇽" },
  SA: { name: "Saudi Arabia", flag: "🇸🇦" }
});

const EU_OSS = "EU single market: no customs; VAT on online sales via OSS.";
const EU_CANCEL = "EU: 14-day right to cancel online orders.";
const EU_ADS = "EU rules; paid influencer posts must be labelled.";

const MORE2 = {
  colours: {
    DK: ["west", "European meanings; red and white are the national colours."],
    CZ: ["west", "European meanings: white for weddings, black for mourning."],
    AT: ["west", "European meanings; red and white are the national colours."],
    CH: ["west", "European meanings; red and white read as Swiss."],
    BE: ["west", "European meanings: white for weddings, black for mourning."],
    PT: ["west", "European meanings; black is worn for mourning, often for long."],
    GR: ["west", "European meanings; blue and white read as national colours."],
    RO: ["west", "European meanings; blue, yellow and red are national colours."],
    HU: ["west", "European meanings; red, white and green are national colours."],
    BR: ["west", "Western meanings; green and yellow are national colours."],
    MX: ["west", "Western meanings; marigold orange is tied to the Day of the Dead."],
    SA: ["ae", "Green is tied to Islam and the flag. The flag carries the Shahada, so never print it on products."]
  },
  numbers: {
    DK: [1, "No strong number taboos in business."],
    CZ: [1, "No strong number taboos in business."],
    AT: [1, "No strong number taboos in business."],
    CH: [1, "No strong number taboos in business."],
    BE: [1, "No strong number taboos in business."],
    PT: [1, "No strong number taboos in business."],
    GR: [2, "Tuesday the 13th is the unlucky day, not Friday."],
    RO: [1, "No strong number taboos in pricing; give flowers in odd numbers."],
    HU: [1, "No strong number taboos in business."],
    BR: [1, "No strong number taboos in business."],
    MX: [2, "Tuesday the 13th is the unlucky day, not Friday."],
    SA: [1, "No major number taboos in retail."]
  },
  religion: {
    DK: [1, "Mostly secular; religion is rarely used in ads."],
    CZ: [1, "One of the least religious countries in Europe."],
    AT: [2, "Catholic tradition, mostly relaxed in ads."],
    CH: [2, "Mixed Catholic and Protestant; secular in business."],
    BE: [2, "Catholic tradition, mostly secular day to day."],
    PT: [2, "Catholic majority, mostly relaxed. Religious holidays matter."],
    GR: [3, "The Orthodox Church is strong; mocking religion causes backlash."],
    RO: [3, "Orthodox majority, among the most religious in the EU."],
    HU: [2, "Christian tradition, mostly relaxed in ads."],
    BR: [3, "Catholic and fast-growing evangelical groups; religious jokes can backfire."],
    MX: [3, "Catholic majority; the Virgin of Guadalupe is sacred, don't use her lightly."],
    SA: [5, "No alcohol, pork or immodest images. Respect prayer times and Ramadan."]
  },
  gifts: {
    DK: [1, "Rare in business; keep anything small."],
    CZ: [2, "Small gifts are fine, not expected at a first meeting."],
    AT: [2, "Modest gifts only; company limits apply."],
    CH: [2, "Modest gifts only; company limits apply."],
    BE: [2, "Small gifts are fine, not expected."],
    PT: [2, "Small gifts are fine once you know each other."],
    GR: [3, "Small gifts and hospitality help build the relationship."],
    RO: [3, "Small gifts are welcome; flowers in odd numbers (even numbers are for funerals)."],
    HU: [2, "Small gifts are fine, not expected."],
    BR: [2, "Small gifts are fine once a relationship forms."],
    MX: [3, "Small gifts are common, especially at Christmas."],
    SA: [4, "Common in building relationships. Never alcohol or pork. Give with the right hand."]
  },
  punctual: {
    DK: [5, "Be on time; meetings start and end as planned."],
    CZ: [4, "On time is expected."],
    AT: [5, "Being late reads as unreliable."],
    CH: [5, "Arrive on time or a little early."],
    BE: [4, "On time is expected."],
    PT: [3, "Be on time yourself; meetings often start a little late."],
    GR: [3, "Some flexibility; the relationship comes first."],
    RO: [3, "Be on time yourself; small delays are common."],
    HU: [4, "On time is expected."],
    BR: [2, "Meetings often start late; be on time yourself."],
    MX: [2, "Flexible start times are common; be on time yourself."],
    SA: [2, "Meetings may start late; prayer times can pause them."]
  },
  direct: {
    DK: [5, "Very direct and informal."],
    CZ: [3, "Reserved at first; direct once trust is built."],
    AT: [4, "Direct but more formal than Germany."],
    CH: [4, "Direct and factual, but polite."],
    BE: [3, "Diplomatic; compromise is valued."],
    PT: [2, "Polite and indirect; open conflict is avoided."],
    GR: [3, "Expressive and open in talk, but trust comes first."],
    RO: [3, "Polite at first; more direct once you know each other."],
    HU: [4, "Fairly direct; small talk is short."],
    BR: [2, "Warm and indirect; a 'no' is often softened."],
    MX: [2, "Polite and indirect; a 'yes' may mean 'maybe'."],
    SA: [2, "Indirect and polite; avoid open disagreement."]
  },
  hierarchy: {
    DK: [1, "Very flat; staff expect to be asked before decisions."],
    CZ: [3, "Managers decide after some discussion."],
    AT: [4, "Titles (Dr., Mag.) matter; the senior person decides."],
    CH: [3, "Consensus-minded; decisions follow process."],
    BE: [3, "Managers decide, often after long consultation."],
    PT: [4, "The senior person decides; titles are used."],
    GR: [4, "The owner or senior person decides; many family firms."],
    RO: [4, "The boss decides; titles matter."],
    HU: [4, "The senior person decides."],
    BR: [4, "The senior person decides; personal ties matter."],
    MX: [4, "The boss decides; personal trust matters most."],
    SA: [5, "The senior person or owner family decides; personal trust matters most."]
  },
  leave: {
    DK: [4, "5 weeks (25 days) a year."],
    CZ: [3, "4 weeks a year."],
    AT: [4, "5 weeks a year (25 days on a 5-day week)."],
    CH: [3, "4 weeks a year; 5 weeks up to age 20."],
    BE: [3, "20 days on a 5-day week, based on last year's work."],
    PT: [3, "22 working days a year."],
    GR: [3, "20 days on a 5-day week, rising with years of service."],
    RO: [3, "At least 20 working days a year."],
    HU: [3, "20 working days, plus extra days by age and for children."],
    BR: [4, "30 calendar days after 12 months, paid with a one-third bonus."],
    MX: [2, "12 days after the first year (since 2023), rising with tenure."],
    SA: [3, "21 days a year, 30 after 5 years with the same employer."]
  },
  wage: {
    DK: [5, "No statutory minimum; set by collective agreements. Very high labour cost."],
    CZ: [2, "Statutory minimum wage, raised each January."],
    AT: [4, "No statutory minimum; collective agreements cover almost all jobs."],
    CH: [5, "No national minimum; some cantons (e.g. Geneva) set one. Very high labour cost."],
    BE: [5, "National minimum by collective agreement; high employer social charges."],
    PT: [3, "National minimum wage, paid in 14 payments a year."],
    GR: [3, "National minimum wage set each spring, paid in 14 payments."],
    RO: [2, "National minimum wage, among the lower ones in the EU."],
    HU: [2, "National minimum wage, plus a higher guaranteed minimum for skilled jobs."],
    BR: [1, "National minimum wage set each January; payroll taxes are high."],
    MX: [1, "National minimum wage, higher in the northern border zone."],
    SA: [3, "No general minimum for expats; firms must hire Saudis under Nitaqat quotas."]
  },
  firing: {
    DK: [2, "Flexible hiring and firing (flexicurity); notice set by law for salaried staff."],
    CZ: [3, "Dismissal only for reasons listed in the Labour Code."],
    AT: [3, "Notice periods by law; the works council must be told."],
    CH: [2, "Liberal: notice periods apply, few reasons needed."],
    BE: [3, "Notice periods grow with seniority."],
    PT: [4, "Strong protection; dismissal needs a just cause."],
    GR: [3, "Written notice and severance based on years of service."],
    RO: [3, "Contracts are registered with the labour inspectorate; dismissal only for legal reasons."],
    HU: [3, "Notice and severance set by the Labour Code."],
    BR: [4, "CLT labour code; dismissal without cause costs a 40% FGTS penalty."],
    MX: [4, "Unjustified dismissal costs 3 months' pay plus 20 days per year worked."],
    SA: [4, "Employer sponsors work visas; Saudization quotas; end-of-service award."]
  },
  payment: {
    DK: [4, "MobilePay and Dankort are expected."],
    CZ: [3, "Cards and bank transfers; cash on delivery still common."],
    AT: [3, "Cards, PayPal and Klarna; pay on invoice is common."],
    CH: [4, "TWINT is used by most people; pay on invoice is common."],
    BE: [4, "Bancontact is the default; without it you lose buyers."],
    PT: [4, "MB WAY and Multibanco references are expected."],
    GR: [3, "Cards are common now; cash on delivery still used."],
    RO: [4, "Cash on delivery is still very common; cards are growing."],
    HU: [3, "Cards; cash on delivery still common."],
    BR: [5, "Pix dominates, plus boleto and card instalments (parcelado)."],
    MX: [4, "Cash payment at OXXO stores is common; many people have no card."],
    SA: [4, "mada debit cards, Apple Pay and STC Pay are expected."]
  },
  returns: {
    DK: [4, EU_CANCEL],
    CZ: [4, EU_CANCEL],
    AT: [4, EU_CANCEL],
    CH: [2, "No legal right to cancel online orders; the seller's policy applies."],
    BE: [4, EU_CANCEL],
    PT: [4, EU_CANCEL],
    GR: [4, EU_CANCEL],
    RO: [4, EU_CANCEL],
    HU: [4, EU_CANCEL],
    BR: [4, "7-day right to cancel online purchases (Consumer Defence Code)."],
    MX: [3, "Seller policy plus PROFECO consumer rules; terms must be clear."],
    SA: [3, "E-commerce Law (2019) gives a 7-day cancel right for many online orders."]
  },
  language: {
    DK: ["da", "Danish expected; English widely understood."],
    CZ: ["cs", "Czech required for consumer information."],
    AT: ["de", "German, with some Austrian terms."],
    CH: ["ch", "German, French or Italian by region; labels often in all three."],
    BE: ["be", "Dutch, French or German by region; labels often in Dutch and French."],
    PT: ["pt", "Portuguese required for consumer information."],
    GR: ["el", "Greek required for consumer information."],
    RO: ["ro", "Romanian required for consumer information."],
    HU: ["hu", "Hungarian required on labels and terms."],
    BR: ["pt", "Brazilian Portuguese; English alone sells poorly."],
    MX: ["es", "Spanish required on product labels."],
    SA: ["ar", "Arabic required on labels; English is common in business."]
  },
  data: {
    DK: ["eu", "GDPR, same as the rest of the EU."],
    CZ: ["eu", "GDPR, same as the rest of the EU."],
    AT: ["eu", "GDPR, same as the rest of the EU."],
    CH: ["ch", "Revised FADP (2023); the EU has an adequacy decision for Switzerland."],
    BE: ["eu", "GDPR, same as the rest of the EU."],
    PT: ["eu", "GDPR, same as the rest of the EU."],
    GR: ["eu", "GDPR, same as the rest of the EU."],
    RO: ["eu", "GDPR, same as the rest of the EU."],
    HU: ["eu", "GDPR, same as the rest of the EU."],
    BR: ["br", "LGPD, similar to GDPR."],
    MX: ["mx", "Federal personal data protection law (LFPDPPP)."],
    SA: ["sa", "PDPL, enforced since September 2024."]
  },
  ads: {
    DK: [3, EU_ADS],
    CZ: [3, EU_ADS],
    AT: [3, EU_ADS],
    CH: [2, "Fairly free; the unfair competition law (UWG) applies."],
    BE: [3, EU_ADS],
    PT: [3, EU_ADS],
    GR: [3, EU_ADS],
    RO: [3, EU_ADS],
    HU: [3, EU_ADS],
    BR: [4, "Active ad self-regulator (CONAR); strict rules on ads aimed at children."],
    MX: [3, "PROFECO checks misleading prices; warning labels on processed food."],
    SA: [5, "Influencers need a Mawthooq licence; content must respect Islam and public morals."]
  },
  entry: {
    DK: ["eu", EU_OSS],
    CZ: ["eu", EU_OSS],
    AT: ["eu", EU_OSS],
    CH: ["ch", "Outside the EU: customs and 8.1% Swiss VAT; foreign sellers may need to register."],
    BE: ["eu", EU_OSS],
    PT: ["eu", EU_OSS],
    GR: ["eu", EU_OSS],
    RO: ["eu", EU_OSS],
    HU: ["eu", EU_OSS],
    BR: ["br", "High import duties and complex taxes; many sell through local partners."],
    MX: ["mx", "Customs; the EU and Mexico have a trade agreement; 16% VAT."],
    SA: ["sa", "Customs and SABER product certification; 15% VAT; foreign firms need a MISA licence."]
  },
  peaks: {
    DK: [1, "Christmas and Black Friday; July is a quiet holiday month."],
    CZ: [1, "Christmas and Black Friday."],
    AT: [1, "Christmas season from late November; Black Friday is growing."],
    CH: [1, "Christmas and Black Friday."],
    BE: [1, "Christmas, Saint Nicholas gifts (6 Dec) and Black Friday."],
    PT: [1, "Christmas and Black Friday; August holidays slow business."],
    GR: [2, "Orthodox Easter (date moves) and August holidays slow business; Christmas."],
    RO: [2, "Orthodox Easter and Christmas; Black Friday is very big."],
    HU: [1, "Christmas and Black Friday."],
    BR: [2, "Black Friday is huge; Christmas falls in summer; Carnival slows February or March."],
    MX: [2, "El Buen Fin (November), Day of the Dead, Christmas and Three Kings (6 Jan)."],
    SA: [5, "Ramadan and Eid move about 11 days earlier each year; White Friday; National Day (23 Sept)."]
  },
  sunday: {
    DK: [1, "Shops open on Sundays."],
    CZ: [1, "Shops open on Sundays; big shops close on some public holidays."],
    AT: [5, "Shops closed on Sundays by law. Online sales are allowed."],
    CH: [4, "Most shops closed on Sundays; cantons set exceptions. Online sales are allowed."],
    BE: [3, "Shops must close one day a week; many choose Sunday. Online sales are allowed."],
    PT: [1, "Shops open on Sundays."],
    GR: [4, "Most shops closed on Sundays, except tourist areas and set dates. Online sales are allowed."],
    RO: [1, "Shops open on Sundays."],
    HU: [1, "Shops open on Sundays (the 2015 ban was lifted in 2016)."],
    BR: [1, "Shops open on Sundays."],
    MX: [1, "Shops open on Sundays."],
    SA: [1, "Weekend is Friday and Saturday; malls open daily."]
  }
};

DIMS.forEach((d) => Object.assign(d.v, MORE2[d.id] || {}));

SOURCES.push(
  ["Your Europe: consumer rights for online shopping (European Commission)", "https://europa.eu/youreurope/citizens/consumers/shopping/guarantees-returns/index_en.htm"],
  ["Saudi Ministry of Investment (MISA)", "https://misa.gov.sa/"],
  ["Swiss Federal Tax Administration: VAT", "https://www.estv.admin.ch/estv/en/home/value-added-tax.html"]
);
