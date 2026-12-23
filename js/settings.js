// Diese Datei läuft vor dem ersten Zeichnen der Seite, damit das Design nicht aufblitzt.
(() => {
  "use strict";
  const storage = {
    available: true,
    read(key) {
      try {
        return JSON.parse(localStorage.getItem(key));
      } catch (error) {
        if (!(error instanceof SyntaxError)) this.available = false;
        return null;
      }
    },
    write(key, value) {
      try {
        if (value === null) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(value));
      } catch {
        this.available = false;
      }
      document.querySelector("#storage-warning").hidden = this.available;
    }
  };

  const key = "geomash.settings.v1";
  const saved = storage.read(key) || {};
  const systemTheme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const settings = {
    language: typeof saved.language === "string" ? saved.language : "de",
    theme: ["light", "dark"].includes(saved.theme) ? saved.theme : systemTheme,
    flagInput: saved.flagInput === "type" ? "type" : "options",
    flagRegion: typeof saved.flagRegion === "string" ? saved.flagRegion : "world",
    flagLength: ["5", "10", "all"].includes(saved.flagLength) ? saved.flagLength : "10",
    cityInput: saved.cityInput === "type" ? "type" : "options",
    geoRegion: saved.geoRegion,
    geoLength: ["5", "10", "all"].includes(saved.geoLength) ? saved.geoLength : "10",
    learnRegion: saved.learnRegion,
    learnCountry: saved.learnCountry,
    mapPoints: saved.mapPoints !== false,
    fusionMode: ["two", "three"].includes(saved.fusionMode) ? saved.fusionMode : "daily",
    fusionSize: saved.fusionSize === "three" ? "three" : "two"
  };
  document.documentElement.dataset.theme = settings.theme;

  window.geoQuiz = {
    languages: {},
    settings,
    storage,
    saveSettings: () => storage.write(key, settings),
    text(key, fields = {}) {
      const read = strings => key.split(".").reduce((value, part) => value?.[part], strings);
      const words = geoQuiz.languages;
      const value = read(words[settings.language]) ?? read(words.de) ?? key;
      return value.replace(/\{(\w+)\}/g, (original, name) => fields[name] ?? original);
    }
  };
})();
