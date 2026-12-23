// Namen und Kurzformen aller Sprachen zeigen auf dieselbe, sprachunabhängige Landeskennung.
(() => {
  "use strict";
  const { countries, languages, settings, text } = geoQuiz;
  const byId = new Map(countries.map(country => [country.id, country]));

  function normalize(value) {
    return value.toLowerCase().replaceAll("ß", "ss")
      .normalize("NFKD").replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]/gu, "");
  }

  function createSearch(namesKey, aliasesKey, items = countries) {
    const keys = new Map();
    const exact = new Map();
    for (const { id } of items) {
      const forms = new Set();
      for (const lang of Object.values(languages)) {
        for (const name of [lang[namesKey]?.[id], ...(lang[aliasesKey]?.[id] || [])]) {
          if (!name) continue;
          forms.add(normalize(name));
          forms.add(normalize(name.toLowerCase().replaceAll("ä", "ae").replaceAll("ö", "oe").replaceAll("ü", "ue")));
        }
      }
      keys.set(id, [...forms]);
      for (const form of forms) {
        // Mehrdeutige Eingaben dürfen nie stillschweigend einem Land zugeordnet werden.
        if (exact.has(form) && exact.get(form) !== id) exact.set(form, null);
        else exact.set(form, id);
      }
    }

    function suggestions(value, pool) {
      const query = normalize(value);
      if (!query) {
        if (!pool) return [];
        const collator = new Intl.Collator(settings.language);
        return pool.map(id => ({id, name: text(namesKey + "." + id)}))
          .sort((a,b) => collator.compare(a.name,b.name));
      }
      const matches = [];
      for (const [id, forms] of keys) {
        if (pool && !pool.includes(id)) continue;
        const name = text(namesKey + "." + id);
        const label = normalize(name);
        let rank;
        if (forms.includes(query)) rank = 0;
        else if (label.startsWith(query)) rank = 1;
        else if (forms.some(form => form.startsWith(query))) rank = 2;
        else if (forms.some(form => form.includes(query))) rank = 3;
        else continue;
        matches.push({ id, name, rank });
      }
      const collator = new Intl.Collator(settings.language);
      matches.sort((a, b) => a.rank - b.rank || collator.compare(a.name, b.name));
      // Bei kurzen Präfixen haben Treffer in der Anzeigesprache Vorrang.
      const direct = matches.filter(match => match.rank <= 1);
      return (query.length <= 2 && direct.length ? direct : matches).slice(0, 6);
    }

    return {
      byId,
      label: id => text(namesKey + "." + id),
      resolve: value => exact.get(normalize(value)) || null,
      suggestions
    };
  }

  geoQuiz.countrySearch = createSearch("countries", "aliases");
  geoQuiz.citySearch = createSearch("capitalsById", "cityAliases");
  geoQuiz.mapCountries = [...countries, ...geoQuiz.mapTerritories];
  geoQuiz.mapSearch = createSearch("countries", "aliases", geoQuiz.mapCountries);
  geoQuiz.mapSearch.byId = new Map(geoQuiz.mapCountries.map(country => [country.id, country]));
})();
