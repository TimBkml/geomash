// Statistik und Training lesen denselben Fortschritt, auch nach einem Sprachwechsel.
(() => {
  "use strict";
  const { progress, rounds, settings, text } = geoQuiz;
  const el = id => document.getElementById(id);
  const select = el("practice-mode");
  const number = n => n.toLocaleString(settings.language);
  const rate = row => row.played ? (row.hits / row.played).toLocaleString(settings.language,
    { style: "percent", maximumFractionDigits: 1 }) : "—";
  const hits = row => text("stats.count", { n: number(row.hits), total: number(row.played) });
  const practiceTitle = n => n ? text(n === 1 ? "practice.one" : "practice.many", { n })
    : text(Object.keys(progress.summary().countries).length ? "practice.cleared" : "practice.empty");

  function node(tag, label, name) {
    const element = document.createElement(tag);
    if (name) element.className = name;
    if (label !== undefined) element.textContent = label;
    return element;
  }

  function duration(ms, precise = false) {
    const units = precise ? 100 : 1;
    const value = Math.max(ms ? 1 : 0, Math.round(ms * units / 1000));
    const seconds = Math.floor(value / units);
    const hours = Math.floor(seconds / 3600);
    const pad = n => String(n).padStart(2, "0");
    const clock = (hours ? hours + ":" : "") + pad(Math.floor(seconds / 60) % 60) + ":" + pad(seconds % 60);
    if (!precise) return clock;
    const decimal = new Intl.NumberFormat(settings.language).formatToParts(0.1).find(p => p.type === "decimal");
    return clock + decimal.value + pad(value % units);
  }

  function result(element, game) {
    element.hidden = !game.ms;
    element.textContent = game.ms ? text(game.record ? "stats.newRecord" : "stats.result",
      { time: duration(game.ms, true) }) : "";
  }

  function modeRow(mode, row) {
    const link = node("a", undefined, "mode-result");
    link.href = "#" + mode.id;
    link.dataset.color = mode.color;
    const img = node("img");
    img.src = "assets/art/" + mode.id + ".svg";
    img.alt = "";
    const name = node("div");
    name.append(node("strong", text(mode.id + ".title")),
      node("small", row.played ? hits(row) : text("stats.unplayed")));
    const track = node("div", undefined, "rate-track");
    const fill = node("span");
    fill.style.width = (row.played ? 100 * row.hits / row.played : 0) + "%";
    track.append(fill);
    const time = node("span", row.played ? duration(row.ms) : "—", "mode-time");
    time.setAttribute("aria-label", text("stats.time") + " " + time.textContent);
    link.append(img, name, track, node("strong", rate(row)), time);
    return link;
  }

  function recordRow([key, ms]) {
    const [mode, region, n, format] = key.split(".");
    const labels = mode === "fusion"
      ? [text("mix." + region), text(n === "2" ? "mix.two" : "mix.three")]
      : [text("regions." + region), text("quiz.count", { n })];
    if (format && format !== "default") labels.push(text(format === "mixed" ? "stats.mixed" : "quiz." + format));
    const item = node("li");
    const label = node("div");
    label.append(node("strong", text(mode + ".title")), node("small", labels.join(" · ")));
    item.append(label, node("strong", duration(ms, true)));
    return item;
  }

  function stats() {
    const { all, totals, streak, best, records } = progress.summary();
    el("stat-rate").textContent = rate(all);
    el("stat-count").textContent = hits(all);
    el("stat-time").textContent = duration(all.ms);
    el("stat-average").textContent = text("stats.average", { time: all.played ? duration(all.ms / all.played) : "—" });
    el("stat-streak").textContent = number(streak);
    el("stat-best").textContent = number(best);
    el("stat-modes").replaceChildren(...geoQuiz.modes.filter(mode => totals[mode.id])
      .map(mode => modeRow(mode, totals[mode.id])));
    const entries = Object.entries(records).reverse();
    el("empty-records").hidden = entries.length > 0;
    el("stat-records").replaceChildren(...entries.map(recordRow));
    el("stat-weak").textContent = practiceTitle(progress.weak().length);
  }

  function updateStart() {
    const mode = select.value;
    const round = rounds.pending(mode, true);
    const start = el("practice-start");
    start.href = "#practice/" + mode;
    start.textContent = round
      ? text("practice.resume", { n: round.index + 1, total: round.questions.length })
      : text("practice.start", { n: Math.min(10, rounds.practicePool(mode).length) });
  }

  function countryRow(id, row) {
    const item = node("li");
    const code = id.startsWith("-") ? geoQuiz.mapSearch.byId.get(id).flag : id.toLowerCase();
    const flag = node("span", undefined, "practice-flag");
    if (code) {
      const img = node("img");
      img.src = "assets/flags/" + code + ".svg";
      img.alt = "";
      flag.append(img);
    } else flag.textContent = "—";
    const name = node("div");
    name.append(node("strong", text("countries." + id)),
      node("small", text(row.misses === 1 ? "practice.miss" : "practice.misses", { n: number(row.misses) })));
    const steps = node("span", text("practice.progress", { n: row.step }), "practice-steps");
    for (let i = 0; i < 2; i++) steps.append(node("i", "", i < row.step ? "filled" : ""));
    item.append(flag, name, steps);
    return item;
  }

  function practice() {
    const ids = progress.weak();
    const { countries } = progress.summary();
    el("practice-heading").textContent = practiceTitle(ids.length);
    el("practice-list").hidden = !ids.length;
    el("weak-countries").replaceChildren(...ids.map(id => countryRow(id, countries[id])));
    const previous = select.value;
    select.replaceChildren();
    for (const mode of rounds.modes) {
      if (mode === "learn") continue;
      if (rounds.pending(mode, true) || rounds.practicePool(mode).length) {
        select.add(new Option(text(mode + ".title"), mode));
      }
    }
    el("practice-tools").hidden = !select.length;
    el("practice-empty").hidden = Boolean(select.length);
    if (!select.length) return;
    if ([...select.options].some(option => option.value === previous)) select.value = previous;
    updateStart();
  }

  select.addEventListener("change", updateStart);
  function translate() {
    if (!el("statistics").hidden) stats();
    if (!el("training").hidden) practice();
  }
  function show(view, focus) {
    el("statistics").hidden = view !== "stats";
    el("training").hidden = view !== "practice";
    if (!["stats", "practice"].includes(view)) return;
    translate();
    window.scrollTo(0, 0);
    if (focus) el(view + "-title").focus({ preventScroll: true });
  }
  geoQuiz.progressUI = { show, translate, result };
})();
