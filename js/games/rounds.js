// Die Runde speichert nur Kennungen. Reihenfolge und Auswertung hängen nicht von der Sprache ab.
(() => {
  "use strict";
  const { countries, countrySearch, storage, settings, progress } = geoQuiz;
  const regions = ["world", "af", "as", "eu", "na", "oc", "sa"];
  const lengths = ["5", "10", "all"];
  const flagModes = ["guess", "choose"];
  const mapModes = ["locate", "name", "hybrid", "learn"];
  const modes = [...flagModes, ...mapModes, "capitals"];
  const similar = [["RO", "TD"], ["ID", "MC"], ["LU", "NL"], ["IL", "PS"]];
  const sessions = new Map();
  // Die bisherigen Schlüssel bleiben erhalten, damit angefangene Flaggenrunden weiterlaufen.
  const group = mode => flagModes.includes(mode) ? "flag" : "geo";
  const key = (mode, practice) => "geomash." + (practice ? "practice" : flagModes.includes(mode) ? "flags" : "geo") + "." + mode + ".v1";
  const save = round => storage.write(key(round.mode, round.practice), round);
  for (const setting of ["flagRegion", "geoRegion", "learnRegion"]) {
    if (!regions.includes(settings[setting]) && !(setting !== "flagRegion" && settings[setting] === "an")) settings[setting] = "world";
  }

  function regionsFor(mode) {
    return ["locate", "name", "learn"].includes(mode) ? [...regions, "an"] : regions;
  }

  function pool(region, mode) {
    const items = mapModes.includes(mode) ? geoQuiz.mapCountries : countries;
    return items.filter(item => (region === "world" || item.continent === region) &&
      (mode !== "hybrid" || !item.id.startsWith("-") || item.flag)).map(item => item.id);
  }

  function shuffled(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function compatible(options, id) {
    return !options.includes(id) && !similar.some(pair =>
      pair.includes(id) && options.some(other => pair.includes(other)));
  }

  function optionsFor(id, available) {
    const options = [id];
    for (const other of shuffled(available)) {
      if (compatible(options, other)) options.push(other);
      if (options.length === 4) break;
    }
    return shuffled(options);
  }

  // Gewichtete Zufallsreihenfolge ohne Zurücklegen. Auch alle übrigen Länder bleiben erreichbar.
  function order(ids) {
    return ids.map(id => ({ id, rank: -Math.log(1 - Math.random()) / (1 + progress.need(id)) }))
      .sort((a, b) => a.rank - b.rank).map(item => item.id);
  }

  function practicePool(mode) {
    return pool("world", mode).filter(progress.need);
  }

  function start(mode, region = settings[group(mode) + "Region"], length = settings[group(mode) + "Length"], practice = false) {
    if (practice) {
      region = "world";
      length = "10";
    }
    if (!regionsFor(mode).includes(region)) region = "world";
    const all = pool(region, mode);
    const candidates = practice ? practicePool(mode) : all;
    if (!candidates.length) return null;
    const count = length === "all" ? candidates.length : Math.min(candidates.length, Number(length));
    const questions = order(candidates).slice(0, count).map(id => ({
      id, options: mapModes.includes(mode) ? [] : optionsFor(id, all)
    }));
    const round = { mode, region, length, questions, index: 0, practice };
    sessions.set(key(mode, practice), round);
    save(round);
    return round;
  }

  function resumable(round, mode, practice) {
    if (!round || round.mode !== mode || !regionsFor(mode).includes(round.region) || !lengths.includes(round.length)) return false;
    if (Boolean(round.practice) !== practice || (practice && (round.region !== "world" || round.questions?.length > 10))) return false;
    const { questions, index } = round;
    const allowed = new Set(pool(round.region, mode));
    const count = practice || round.length === "all" ? questions?.length : Math.min(allowed.size, Number(round.length));
    if (!Array.isArray(questions) || questions.length !== count ||
        count > allowed.size || !Number.isInteger(index) || index < 0 || index >= count) return false;
    const used = new Set();
    return questions.every((question, i) => {
      if (!question || !allowed.has(question.id) || used.has(question.id)) return false;
      used.add(question.id);
      const { options, answer } = question;
      if (!Array.isArray(options)) return false;
      if (mapModes.includes(mode)) {
        if (options.length) return false;
      } else {
        if (options.length !== 4 || !options.includes(question.id) || new Set(options).size !== 4) return false;
        if (!options.every(id => allowed.has(id))) return false;
      }
      if (answer === undefined) return i >= index;
      return i <= index && (answer === null || (mapModes.includes(mode) ? geoQuiz.mapSearch : countrySearch).byId.has(answer));
    });
  }

  function pending(mode, practice = false) {
    const id = key(mode, practice);
    if (sessions.has(id)) return sessions.get(id);
    const round = storage.read(id);
    if (!resumable(round, mode, practice)) return null;
    sessions.set(id, round);
    return round;
  }

  function open(mode, practice = false) {
    return pending(mode, practice) || start(mode, undefined, undefined, practice);
  }

  function watch(round) {
    const question = round.questions?.[round.index];
    progress.watch(question?.answer === undefined ? question : null, () => save(round));
  }

  function answer(round, id) {
    const question = round.questions[round.index];
    if (!question || question.answer !== undefined) return;
    if (id !== null && !(mapModes.includes(round.mode) ? geoQuiz.mapSearch : countrySearch).byId.has(id)) return;
    question.answer = id; // null bedeutet, dass die Lösung aufgedeckt wurde.
    progress.answer(round, question);
    save(round);
  }

  function advance(round) {
    if (round.questions[round.index]?.answer === undefined) return;
    round.index++;
    if (round.index === round.questions.length) {
      sessions.delete(key(round.mode, round.practice));
      storage.write(key(round.mode, round.practice), null);
    } else {
      save(round);
    }
  }

  geoQuiz.rounds = { modes, mapModes, group, regions, regionsFor, pool, practicePool, pending, start, open, watch, answer, advance };
})();
