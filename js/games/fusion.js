// Spielregeln ohne Oberflächentexte. Ein Eintrag in rows ist eine abgegebene Feldgruppe.
(() => {
  "use strict";
  const { layouts, palettes, emblems } = geoQuiz.fusionData;
  const pool = [...layouts, ...palettes, ...emblems];
  const answers = geoQuiz.mapCountries.map(country => country.id);
  const lives = 5;
  const catalog = { two: [], three: [] };
  for (const base of [...layouts, ...palettes]) {
    for (const mark of emblems) {
      // Irlands senkrechte Streifen mit Rad könnten als gedrehte indische Flagge gelesen werden.
      if (base === "IE" && mark === "IN") continue;
      // Das gezackte Grundmuster zusammen mit einem Halbmond bleibt ausgeschlossen.
      if (base === "QA" && mark === "TR") continue;
      catalog.two.push([base, mark]);
    }
  }
  for (const layout of layouts) {
    if (["QA", "GR"].includes(layout)) continue; // Beide Muster haben nur zwei Farben.
    for (const colors of palettes) {
      if (layout === "BJ" && colors === "MG") continue; // Zu ähnlich zur zweiländrigen Fusion mit Madagaskar.
      for (const mark of emblems) catalog.three.push([layout, colors, mark]);
    }
  }

  const utcDay = () => Math.floor(Date.now() / 86400000);
  const roles = parts => parts.length === 2 ? ["base", "mark"] : ["layout", "colors", "mark"];
  const key = variant => "geomash.fusion." + variant + ".v1";
  const sessions = new Map();

  // Jeder vierte Tag hat zwei Quellen. Die Länder ändern sich regelmäßig in jeder Rolle.
  function coprimeStep(length, preferred) {
    const gcd = (a,b) => b ? gcd(b,a%b) : a;
    while (gcd(length,preferred) !== 1) preferred++;
    return preferred;
  }
  const pairStep = coprimeStep(catalog.two.length, 73);
  const tripleStep = coprimeStep(catalog.three.length, 291);
  function daily(day) {
    const pairDays = Math.floor(day / 4);
    if (day % 4 === 0) return catalog.two[pairDays * pairStep % catalog.two.length];
    return catalog.three[((day - pairDays - 1) * tripleStep + 158) % catalog.three.length];
  }

  function status(game) {
    const locked = game.parts.map(() => false);
    const missed = new Set();
    let errors = 0;
    for (const row of game.rows) {
      let failed = false;
      row.forEach((id, i) => {
        if (id === game.parts[i]) locked[i] = true;
        else if (id && !game.parts.includes(id)) {
          failed = true;
          missed.add(id);
        }
      });
      if (failed) errors++;
    }
    const won = locked.every(Boolean);
    return { locked, errors, missed, won, done: won || errors === lives };
  }

  function check(game, row) {
    const { locked, missed, done } = status(game);
    if (done || !Array.isArray(row) || row.length !== game.parts.length) return "invalid";
    if (row.every(id => id === null)) return "empty";
    for (const [i, id] of row.entries()) {
      if (id === null) continue;
      if (!answers.includes(id) || locked[i]) return "invalid";
      if (row.indexOf(id) !== i) return "duplicate";
      if (locked[game.parts.indexOf(id)]) return "solved";
      if (missed.has(id) || game.rows.some(previous => previous[i] === id)) return "repeated";
    }
    return null;
  }

  function store(game) {
    sessions.set(game.variant, game);
    geoQuiz.storage.write(key(game.variant), game);
    return game;
  }

  function submit(game, row) {
    const problem = check(game, row);
    if (problem) return problem;
    game.rows.push(row);
    const state = status(game);
    if (state.done) geoQuiz.progress.puzzle(game, state);
    store(game);
    return null;
  }

  function next(variant, previous) {
    if (variant === "daily") {
      const day = utcDay();
      return store({ variant, day, version: 2, parts: daily(day), rows: [] });
    }
    const list = catalog[variant];
    const left = previous?.left.length ? previous.left.slice() : list.map((_, i) => i);
    // Nach einem vollständigen Durchlauf ist auch an der Grenze keine direkte Wiederholung möglich.
    const different = left.filter(i => list[i].join() !== previous?.parts.join());
    const fresh = different.filter(i => !list[i].some(id => previous?.parts.includes(id)));
    const candidates = fresh.length ? fresh : different;
    const selected = candidates[Math.floor(Math.random() * candidates.length)];
    left.splice(left.indexOf(selected), 1);
    return store({ variant, version: 2, left, parts: list[selected], rows: [] });
  }

  function valid(game, variant) {
    if (!game || game.variant !== variant || !Array.isArray(game.parts) || !Array.isArray(game.rows)) return false;
    if (variant === "daily") {
      if (game.day !== utcDay() || game.parts.join() !== daily(game.day).join()) return false;
    } else {
      const list = catalog[variant];
      const current = list.findIndex(entry => entry.join() === game.parts.join());
      const left = game.left;
      if (current < 0 || !Array.isArray(left) || new Set(left).size !== left.length ||
          !left.every(i => Number.isInteger(i) && list[i] && i !== current)) return false;
    }
    if (!game.parts.every(id => pool.includes(id))) return false;
    const replay = { parts: game.parts, rows: [] };
    for (const row of game.rows) {
      if (check(replay, row)) return false;
      replay.rows.push(row);
    }
    return true;
  }

  function open(variant) {
    const game = sessions.get(variant) || geoQuiz.storage.read(key(variant));
    if (game && game.version !== 2 && variant !== "daily" && Array.isArray(game.parts)) {
      // Ein laufendes Rätsel aus dem alten Katalog behalten, den vergrößerten Vorrat neu aufbauen.
      const current = catalog[variant].findIndex(parts => parts.join() === game.parts.join());
      if (current >= 0) {
        game.version = 2;
        game.left = catalog[variant].map((_, i) => i).filter(i => i !== current);
        if (valid(game, variant)) return store(game);
      }
    }
    if (!valid(game, variant)) return next(variant);
    if (game.rows.length && game.elapsed === undefined) game.legacy = true;
    sessions.set(variant, game);
    return game;
  }

  function watch(game) {
    geoQuiz.progress.watch(status(game).done ? null : game, () => store(game));
  }
  geoQuiz.fusion = { pool, lives, roles, daily, utcDay, catalog, status, open, next, submit, watch };
})();
