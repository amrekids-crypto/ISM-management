// Sectors: what the start-up sells. Changes which culture rows matter, the default Five Forces
// and adds sector-specific warnings.
// weights: 0 = not relevant (row hidden), 1 = normal (default for any row not listed), 2 = key row (counts double).
// tips: "all" for every target, "EU" for EU targets, "nonEU" for targets outside the EU, or a country code.

const EU_CODES = ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE"];

const SECTORS = [
  // ---------- Products ----------
  { id: "fashion", name: "Fashion and clothing", group: "Products",
    weights: { colours: 2, returns: 2, payment: 2, peaks: 2, ads: 2, hierarchy: 0, gifts: 0, firing: 0 },
    forces: { rivalry: 5, buyers: 4, suppliers: 2, substitutes: 4, entrants: 4 },
    tips: {
      all: ["Size charts differ between countries; show local sizes next to yours."],
      EU: ["Fibre composition must be on the label in the buyer's language (EU Textile Regulation 1007/2011)."],
      DE: ["Free returns are expected in German fashion e-commerce; budget for a high return rate."],
      US: ["Clothes need fibre content, country of origin and maker ID on the label (FTC Textile Act)."]
    }},
  { id: "food", name: "Food and drinks", group: "Products",
    weights: { religion: 2, entry: 2, language: 2, colours: 1, returns: 0, hierarchy: 0, firing: 0 },
    forces: { rivalry: 4, buyers: 4, suppliers: 3, substitutes: 4, entrants: 3 },
    tips: {
      all: ["Check shelf life against delivery time to the target country."],
      EU: ["Labels need ingredients and the 14 allergens in the local language (EU Regulation 1169/2011)."],
      AE: ["Meat and many food products need halal certification; Arabic labels are required."],
      US: ["Food facilities must register with the FDA before exporting to the US."],
      JP: ["Every food import needs a notification at a Japanese quarantine station (MHLW)."]
    }},
  { id: "cosmetics", name: "Cosmetics and beauty", group: "Products",
    weights: { religion: 2, ads: 2, colours: 2, language: 2, entry: 2, hierarchy: 0, firing: 0, sunday: 0 },
    forces: { rivalry: 5, buyers: 4, suppliers: 2, substitutes: 3, entrants: 4 },
    tips: {
      EU: ["Each product must be notified on the EU CPNP portal, with a Responsible Person in the EU, before sale."],
      US: ["Under MoCRA (2022), cosmetic makers must register facilities and list products with the FDA."],
      JP: ["Imported cosmetics must be sold through a company holding a Japanese cosmetics marketing licence."],
      AE: ["Cosmetics need product registration with the local authority (for example Dubai Municipality) before sale."]
    }},
  { id: "electronics", name: "Electronics and gadgets", group: "Products",
    weights: { entry: 2, returns: 2, payment: 2, language: 2, religion: 0, gifts: 0, hierarchy: 0 },
    forces: { rivalry: 5, buyers: 4, suppliers: 4, substitutes: 3, entrants: 3 },
    tips: {
      all: ["Plugs and voltage differ by country (Japan uses 100 V, the US 120 V)."],
      EU: ["CE marking is required, and you must register for WEEE (e-waste) in each EU country you sell to."],
      US: ["Devices that send radio signals need FCC authorisation."],
      JP: ["Many electrical products need the PSE mark; radio devices need Japanese radio (Giteki) certification."]
    }},
  { id: "handmade", name: "Handmade and home goods", group: "Products",
    weights: { colours: 2, numbers: 2, gifts: 2, peaks: 2, returns: 1, hierarchy: 0, firing: 0 },
    forces: { rivalry: 3, buyers: 3, suppliers: 2, substitutes: 4, entrants: 4 },
    tips: {
      all: ["Heavy or bulky items: check that delivery cost abroad doesn't eat the margin."],
      EU: ["The General Product Safety Regulation (from Dec 2024) requires product safety info and traceability for items sold online."],
      JP: ["Avoid sets of 4 in gift packs; seasonal gift peaks are in summer (ochugen) and December (oseibo)."]
    }},

  // ---------- Services ----------
  { id: "saas", name: "SaaS and software", group: "Services",
    weights: { data: 2, language: 2, payment: 2, ads: 1, returns: 0, sunday: 0, colours: 0, numbers: 0, gifts: 0, religion: 0, peaks: 0 },
    forces: { rivalry: 4, buyers: 4, suppliers: 2, substitutes: 4, entrants: 4 },
    tips: {
      all: ["Show prices in local currency; foreign-currency prices lower conversion."],
      EU: ["VAT on digital services is charged at the buyer's country rate; you can report it through the EU OSS scheme."],
      US: ["Sales tax on SaaS depends on the state; some states tax it and some don't."],
      JP: ["Foreign providers of digital services to Japanese consumers must charge 10% consumption tax."],
      AE: ["5% VAT applies to electronic services sold in the UAE."]
    }},
  { id: "app", name: "Mobile app", group: "Services",
    weights: { data: 2, language: 2, payment: 2, ads: 2, returns: 0, sunday: 0, gifts: 0, numbers: 0, hierarchy: 0, firing: 0 },
    forces: { rivalry: 5, buyers: 4, suppliers: 4, substitutes: 4, entrants: 5 },
    tips: {
      all: ["Apple and Google take 15 to 30% of in-app payments; price with that in mind.", "Localise the store listing and screenshots, not only the app."],
      EU: ["GDPR consent is needed before tracking or analytics that use personal data."]
    }},
  { id: "courses", name: "Online courses and education", group: "Services",
    weights: { language: 2, direct: 2, hierarchy: 2, data: 2, peaks: 2, returns: 1, sunday: 0, colours: 0, numbers: 0, gifts: 0 },
    forces: { rivalry: 4, buyers: 4, suppliers: 1, substitutes: 5, entrants: 5 },
    tips: {
      all: ["Live sessions must fit the target time zone.", "Say clearly whether your certificate is officially recognised in that country."],
      EU: ["VAT on e-learning is charged at the buyer's country rate (EU OSS scheme)."]
    }},
  { id: "agency", name: "Marketing or design agency", group: "Services",
    weights: { punctual: 2, direct: 2, hierarchy: 2, gifts: 2, ads: 2, data: 2, returns: 0, sunday: 0, payment: 0, peaks: 0 },
    forces: { rivalry: 5, buyers: 4, suppliers: 1, substitutes: 3, entrants: 5 },
    tips: {
      all: ["Clients buy on trust: expect several meetings before the first deal.", "Agree in the contract which country's law applies and the currency."],
      DE: ["German clients expect a formal written offer, and a German-facing website needs an Impressum."],
      JP: ["Business cards (meishi) are exchanged formally at the first meeting; bring them."]
    }},
  { id: "tourism", name: "Tourism and events", group: "Services",
    weights: { peaks: 2, religion: 2, language: 2, payment: 2, returns: 2, colours: 1, firing: 0, numbers: 0 },
    forces: { rivalry: 4, buyers: 4, suppliers: 3, substitutes: 4, entrants: 3 },
    tips: {
      all: ["Demand follows the target country's holidays and school breaks; plan around them."],
      EU: ["Package trips sold in the EU must follow the Package Travel Directive, including insolvency protection."],
      AE: ["June to August is very hot and low season for outdoor tourism."]
    }}
];
