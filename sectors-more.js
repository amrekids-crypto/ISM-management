// More sectors. Loaded after sectors.js. Same format: weights 0 = row hidden, 1 = normal, 2 = key row (counts double).

SECTORS.push(
  // ---------- Products ----------
  { id: "furniture", name: "Furniture and home decor", group: "Products",
    weights: { colours: 2, returns: 2, entry: 2, peaks: 2, payment: 1, hierarchy: 0, gifts: 0, firing: 0 },
    forces: { rivalry: 4, buyers: 4, suppliers: 3, substitutes: 3, entrants: 3 },
    tips: {
      all: ["Bulky items are costly to ship and to take back; price delivery and returns into the product."],
      EU: ["The General Product Safety Regulation (EU 2023/988) requires safety info and a traceable EU contact for items sold online."],
      US: ["Furniture that can tip over, like dressers, must meet the US STURDY Act stability rules."]
    }},
  { id: "toys", name: "Toys and baby products", group: "Products",
    weights: { entry: 2, language: 2, returns: 2, ads: 2, peaks: 2, colours: 1, hierarchy: 0, firing: 0, gifts: 0 },
    forces: { rivalry: 5, buyers: 4, suppliers: 3, substitutes: 3, entrants: 3 },
    tips: {
      all: ["Parents check safety first: show test results and age labels clearly."],
      EU: ["Toys need CE marking under the EU Toy Safety Directive 2009/48/EC, with warnings in the buyer's language."],
      US: ["Children's products need third-party testing and a Children's Product Certificate (CPSIA)."],
      GB: ["Toys sold in Great Britain need the UKCA or CE mark."]
    }},
  { id: "sports", name: "Sports and outdoor gear", group: "Products",
    weights: { peaks: 2, returns: 2, payment: 2, ads: 1, colours: 1, hierarchy: 0, gifts: 0, firing: 0 },
    forces: { rivalry: 5, buyers: 4, suppliers: 3, substitutes: 3, entrants: 4 },
    tips: {
      all: ["Seasons decide demand: winter gear sells at different times north and south of the equator."],
      EU: ["Protective gear like helmets and gloves counts as PPE and needs CE marking (EU Regulation 2016/425)."]
    }},
  { id: "pets", name: "Pet products", group: "Products",
    weights: { entry: 2, language: 2, returns: 1, religion: 1, ads: 1, hierarchy: 0, gifts: 0, firing: 0 },
    forces: { rivalry: 4, buyers: 4, suppliers: 3, substitutes: 3, entrants: 4 },
    tips: {
      all: ["Pet food is treated like food: check import rules for animal products before shipping."],
      EU: ["Pet food labels must follow the EU feed labelling rules (Regulation 767/2009) in the buyer's language."]
    }},
  { id: "jewellery", name: "Jewellery and accessories", group: "Products",
    weights: { colours: 2, numbers: 2, gifts: 2, peaks: 2, religion: 2, returns: 1, hierarchy: 0, firing: 0 },
    forces: { rivalry: 5, buyers: 3, suppliers: 3, substitutes: 3, entrants: 4 },
    tips: {
      all: ["Many buyers want jewellery as a gift: offer gift wrap and show delivery dates before holidays."],
      EU: ["Nickel in jewellery that touches skin is limited under REACH Annex XVII."],
      GB: ["Gold, silver and platinum items above set weights must be hallmarked by a UK assay office."]
    }},
  { id: "books", name: "Books, print and stationery", group: "Products",
    weights: { language: 2, peaks: 2, religion: 1, returns: 1, ads: 1, payment: 1, hierarchy: 0, firing: 0, gifts: 0 },
    forces: { rivalry: 4, buyers: 4, suppliers: 3, substitutes: 5, entrants: 4 },
    tips: {
      all: ["Books sell in the reader's language; a translation costs money before the first sale."],
      DE: ["Germany has fixed book prices: every shop must sell a new book at the price set by the publisher."],
      FR: ["France has fixed book prices (Lang law): discounts are capped at 5%."]
    }},
  { id: "supplements", name: "Health and wellness supplements", group: "Products",
    weights: { ads: 2, entry: 2, language: 2, religion: 2, data: 1, returns: 1, hierarchy: 0, firing: 0, gifts: 0 },
    forces: { rivalry: 5, buyers: 4, suppliers: 3, substitutes: 4, entrants: 4 },
    tips: {
      all: ["Health claims are tightly controlled; don't promise to cure or prevent illness."],
      EU: ["Only health claims on the EU approved list may be used (Regulation 1924/2006); many countries ask for a notification before sale."],
      US: ["Supplements are not approved by the FDA, but labels must follow FDA rules and new ingredients need a notification."],
      AE: ["Supplements must be registered with the health authority before sale."]
    }},
  { id: "b2bparts", name: "B2B manufacturing and parts", group: "Products",
    weights: { hierarchy: 2, punctual: 2, direct: 2, gifts: 2, entry: 2, returns: 0, sunday: 0, peaks: 0, colours: 0, ads: 0 },
    forces: { rivalry: 4, buyers: 5, suppliers: 3, substitutes: 2, entrants: 2 },
    tips: {
      all: ["Buyers ask for samples, certificates and fixed delivery dates before the first order.", "Agree Incoterms in the contract so both sides know who pays shipping and duties."],
      EU: ["Machinery and many industrial parts need CE marking and a declaration of conformity."],
      nonEU: ["Check customs duty and rules of origin; an EU origin can lower duty under trade agreements."]
    }},

  // ---------- Services ----------
  { id: "fintech", name: "Fintech and payments", group: "Services",
    weights: { data: 2, entry: 2, payment: 2, language: 2, ads: 2, colours: 0, numbers: 0, gifts: 0, returns: 0, sunday: 0, peaks: 0 },
    forces: { rivalry: 5, buyers: 4, suppliers: 4, substitutes: 4, entrants: 2 },
    tips: {
      all: ["Most payment and lending services need a licence or a licensed partner before launch."],
      EU: ["A payment or e-money licence from one EU country can be passported to others (PSD2); Lithuania issues many of them."],
      GB: ["Payment firms need FCA authorisation or registration in the UK."],
      US: ["Money transmission needs a licence in most US states, plus FinCEN registration."]
    }},
  { id: "restaurant", name: "Restaurant, café or food franchise", group: "Services",
    weights: { religion: 2, wage: 2, firing: 2, leave: 2, sunday: 2, peaks: 2, entry: 2, data: 0, returns: 0 },
    forces: { rivalry: 5, buyers: 4, suppliers: 3, substitutes: 5, entrants: 3 },
    tips: {
      all: ["Staff costs and rent decide profit; check local wages and lease terms first.", "The menu may need changes for local tastes and religious rules."],
      EU: ["Menus must show the 14 allergens (EU Regulation 1169/2011), and kitchens need a HACCP food safety plan."],
      US: ["Franchisors must give buyers a Franchise Disclosure Document under the FTC Franchise Rule."]
    }}
);
