// Nur bestätigte Antworten zählen. Die Zeit einer offenen Frage gehört bis dahin zum Spielstand.
(() => {
  "use strict";
  const { storage, mapSearch, settings } = geoQuiz;
  const key = "geomash.stats.v1";
  const modes = geoQuiz.modes.map(item => item.id).filter(id => id !== "learn");
  const count = value => Number.isSafeInteger(value) && value >= 0 ? value : 0;
  const saved = storage.read(key);
  const totals = {};
  const countries = {};
  const records = {};
  let streak = count(saved?.streak);
  let best = Math.max(streak, count(saved?.best));

  for (const mode of modes) {
    const row = saved?.totals?.[mode];
    const played = count(row?.played);
    totals[mode] = { played, hits: Math.min(played, count(row?.hits)), ms: count(row?.ms) };
  }
  for (const [id, row] of Object.entries(saved?.countries || {})) {
    if (!mapSearch.byId.has(id) || !count(row?.misses)) continue;
    countries[id] = { misses: row.misses, step: Math.min(2, count(row.step)) };
  }
  for (const [id, ms] of Object.entries(saved?.records || {})) {
    if (/^((guess|choose|locate|name|hybrid|capitals)\.(world|af|as|eu|na|oc|sa|an)\.\d{1,3}\.(default|type|options|mixed)|fusion\.(daily|endless)\.[23])$/.test(id)
        && count(ms)) records[id] = ms;
  }

  // Bei Tabwechsel, Seitenwechsel oder Neuladen bleiben bereits gemessene Abschnitte erhalten.
  let active;
  function resume() {
    if (active && active.since === null && !document.hidden) active.since = performance.now();
  }
  function pause(persist = true) {
    if (!active || active.since === null) return;
    const { item, since, save } = active;
    active.since = null;
    item.elapsed = count(item.elapsed) + Math.max(0, Math.round(performance.now() - since));
    if (persist) save();
  }
  function watch(item, save) {
    if (active?.item === item) return;
    pause();
    active = item ? { item, save, since: null } : null;
    resume();
  }
  function finish(item) {
    if (active?.item === item) {
      pause(false); // Die Spielregel speichert gleich die vollständige Auswertung.
      active = null;
    }
    return Math.max(1, count(item.elapsed));
  }
  document.addEventListener("visibilitychange", () => document.hidden ? pause() : resume());
  window.addEventListener("pagehide", () => pause());
  window.addEventListener("pageshow", resume);

  function need(id) {
    const row = countries[id];
    if (!row || row.step === 2) return 0;
    return (2 - row.step) * Math.min(row.misses + 2, 6);
  }
  function weak() {
    return Object.keys(countries).filter(need).sort((a, b) => need(b) - need(a));
  }
  function review(id, hit) {
    if (!hit) countries[id] = { misses: (countries[id]?.misses || 0) + 1, step: 0 };
    else if (need(id)) countries[id].step++;
  }
  function score(mode, hit, ms, recordKey, time) {
    const row = totals[mode];
    row.played++;
    row.ms += ms;
    if (hit) row.hits++;
    streak = hit ? streak + 1 : 0;
    best = Math.max(best, streak);
    const improved = Boolean(recordKey && time < (records[recordKey] || Infinity));
    if (improved) records[recordKey] = time;
    storage.write(key, { totals, streak, best, countries, records });
    return improved;
  }

  function answer(round, question) {
    const { mode, questions } = round;
    const hit = question.id === question.answer;
    question.ms = finish(question);
    if (mode === "guess") question.format = settings.flagInput;
    if (mode === "capitals") question.format = settings.cityInput;
    const training = round.practice || need(question.id);
    review(question.id, hit);
    if (training) question.step = countries[question.id]?.step;
    let recordKey;
    if (round.index === questions.length - 1 && questions.every(q => count(q.ms))) {
      round.ms = questions.reduce((sum, q) => sum + q.ms, 0);
      if (!round.practice && questions.every(q => q.answer === q.id)) {
        const format = questions.every(q => q.format === question.format) ? question.format || "default" : "mixed";
        recordKey = [mode, round.region, questions.length, format].join(".");
      }
    }
    round.record = score(mode, hit, question.ms, recordKey, round.ms);
  }

  // Ein Rätsel zählt einmal. Für die Wiederholung zählt jedes gesuchte Land einzeln.
  function puzzle(game, state) {
    const ms = finish(game);
    game.parts.forEach((id, i) => review(id, state.locked[i]));
    const variant = game.variant === "daily" ? "daily" : "endless";
    const recordKey = state.won && !game.legacy ? ["fusion", variant, game.parts.length].join(".") : null;
    game.ms = ms;
    game.record = score("fusion", state.won, ms, recordKey, ms);
  }
  function summary() {
    const all = { played: 0, hits: 0, ms: 0 };
    for (const row of Object.values(totals)) {
      for (const field of Object.keys(all)) all[field] += row[field];
    }
    return { all, totals, streak, best, countries, records };
  }
  geoQuiz.progress = { watch, answer, puzzle, need, weak, summary };
})();
