// Sector rules for the countries in data-more-2.js. Loaded after sectors.js.
(function () {
  const add = (sector, code, list) => {
    const s = SECTORS.find((x) => x.id === sector);
    if (s) s.tips[code] = (s.tips[code] || []).concat(list);
  };
  add("food", "SA", ["Food needs halal certification and Arabic labels; products are registered with the SFDA."]);
  add("cosmetics", "SA", ["Cosmetics must be listed with the SFDA (Saudi Food and Drug Authority) before sale."]);
  add("food", "BR", ["Food labels must be in Portuguese and follow ANVISA rules."]);
  add("cosmetics", "BR", ["Cosmetics are regulated by ANVISA; many need a notification before sale."]);
  add("food", "MX", ["Packaged food needs Spanish labels with black warning octagons (NOM-051)."]);
  add("fashion", "CH", ["Switzerland is outside the EU: buyers pay import VAT, so show prices with duties included."]);
})();
