// Darstellung und Bedienung der Spielmodi. Die Spielregeln stehen in games/rounds.js.
(() => {
  "use strict";
  const { rounds, countrySearch, text, settings } = geoQuiz;
  const el = id => document.getElementById(id);
  const quiz = el("quiz");
  const input = el("country-input");
  const search = geoQuiz.autocomplete(input, el("suggestions"), el("input-error"));
  const dialog = el("round-dialog");
  const region = el("region");
  const length = el("length");
  const switches = document.querySelectorAll("[data-input]");
  const country = id => text("countries." + id);
  const continent = id => text("regions." + geoQuiz.mapSearch.byId.get(id).continent);
  const city = id => text("capitalsById." + id);
  const words = () => geoQuiz.languages[settings.language];
  const imagePath = id => {
    const code = id.startsWith("-") ? geoQuiz.mapSearch.byId.get(id).flag : id.toLowerCase();
    return code ? "assets/flags/" + code + ".svg" : null;
  };
  let round = null;
  const current = () => round.questions?.[round.index];
  const isCity = () => round.mode === "capitals";
  const isMap = () => rounds.mapModes.includes(round.mode);
  const learning = () => round.mode === "learn";
  const inputSetting = () => isCity() ? "cityInput" : "flagInput";
  const typing = () => round.mode === "name" ||
    ((round.mode === "guess" || isCity()) && settings[inputSetting()] === "type");
  const answerName = id => isCity() ? city(id) : country(id);

  function node(tag, className, label) {
    const element = document.createElement(tag);
    element.className = className;
    if (label !== undefined) element.textContent = label;
    return element;
  }

  function flag(id) {
    const source = imagePath(id);
    if (!source) return node("span", "flag territory-no-flag", "—");
    const image = node("img", "flag");
    image.alt = "";
    image.src = source;
    return image;
  }

  function drawOptions(question, answered) {
    const group = el("answer-options");
    const reverse = round.mode === "choose";
    group.hidden = typing() || isMap();
    group.replaceChildren();
    if (group.hidden) return;
    for (const [index, id] of question.options.entries()) {
      const option = node("button", "choice");
      option.type = "button";
      option.disabled = answered;
      option.setAttribute("aria-keyshortcuts", String(index + 1));
      const key = node("span", "key", index + 1);
      key.setAttribute("aria-hidden", "true");
      option.append(key);
      if (reverse) {
        option.append(flag(id));
        if (!answered) option.setAttribute("aria-label", text("quiz.flagOption", { n: index + 1 }));
      }
      if (!reverse || answered) option.append(node("span", "choice-name", answerName(id)));
      if (answered) {
        const correct = id === question.id;
        if (correct || id === question.answer) {
          option.classList.add(correct ? "correct" : "incorrect");
          key.textContent = correct ? "✓" : "×";
        }
      }
      option.addEventListener("click", () => submit(id));
      group.append(option);
    }
  }

  function drawQuestion(question, score) {
    const { id, answer } = question;
    const answered = answer !== undefined;
    const showFlag = ["guess", "hybrid", "capitals"].includes(round.mode);
    const showName = ["choose", "locate", "capitals"].includes(round.mode);
    const total = round.questions.length;
    el("question-number").textContent = text("quiz.number", { n: round.index + 1, total });
    el("round-progress").style.width = (round.index + 1) / total * 100 + "%";
    el("correct-count").textContent = text("quiz.points", { n: score });
    el("question").textContent = isCity()
      ? words().cityQuestions[id] || text("city.question")
      : text((isMap() ? "geo." : "quiz.") + round.mode);
    const picture = el("question-flag");
    picture.hidden = !showFlag;
    if (showFlag) {
      picture.src = imagePath(id);
      picture.alt = answered || showName ? country(id) : text("quiz.flag");
    }
    el("question-country").hidden = !showName;
    el("question-country").textContent = showName ? country(id) : "";
    el("question").setAttribute("aria-describedby", "question-country flag-clue");

    // Bei nahezu identischen Flaggen ist die freie Eingabe sonst ein Ratespiel.
    let clue = "";
    if (((round.mode === "guess" && typing()) || round.mode === "hybrid") && !answered) {
      if (["RO", "TD", "ID", "MC"].includes(id)) clue = text("quiz.hint", { region: continent(id) });
      if (id === "NL" || id === "LU") clue = text(id === "NL" ? "quiz.darkBlue" : "quiz.lightBlue");
    }
    el("flag-clue").textContent = clue;
    el("flag-clue").hidden = !clue;
    drawOptions(question, answered);
    el("written-answer").hidden = !typing();
    input.disabled = answered;
    el("written-answer").querySelector("button").hidden = answered;
    if (answered && typing()) input.value = answerName(answer ?? id);

    el("map-tip").hidden = !isMap() || typing() || answered;
    if (isMap()) geoQuiz.atlas.show(round.mode, round.region, question, submit);

    el("reveal").hidden = answered;
    el("next-question").hidden = !answered;
    el("feedback").hidden = !answered;
    if (answered) {
      const status = answer === null ? "skipped" : answer === id ? "yes" : "no";
      el("outcome").textContent = text("quiz." + status);
      el("feedback").dataset.result = status;
      el("solution").textContent = isCity()
        ? text("geo.answer", { country: country(id), capital: city(id) })
        : country(id) + " · " + continent(id);
      let note = isCity() ? words().cityNotes[id] : words().quiz.notes?.[id];
      if (isMap() && status === "no") note = text("geo.picked", { name: country(answer) });
      el("flag-note").hidden = !note;
      el("flag-note").textContent = note || "";
      el("review-progress").hidden = question.step === undefined;
      el("review-progress").textContent = question.step === 2 ? text("practice.mastered")
        : text("practice.progress", { n: question.step });
      el("next-question").querySelector("span").textContent =
        text(round.index === total - 1 ? "quiz.finish" : "quiz.next");
    }
  }

  function drawResults(score) {
    const total = round.questions.length;
    el("results-title").textContent = text(score === total ? "quiz.perfect" : "quiz.done");
    el("results-score").textContent = text(isCity() ? "city.total" : "quiz.total", { n: score, total });
    geoQuiz.progressUI.result(el("round-time"), round);
    el("play-again").hidden = round.practice && !rounds.practicePool(round.mode).length;
    el("review").hidden = score === total;
    const list = el("mistakes");
    list.replaceChildren();
    for (const { id, answer } of round.questions) {
      if (id === answer) continue;
      const item = node("li", "review-item");
      const details = node("div", "review-text");
      const correct = isCity() ? text("geo.answer", { country: country(id), capital: city(id) }) : country(id);
      details.append(node("strong", "", correct), node("span", "",
        answer ? text("quiz.yourAnswer", { name: answerName(answer) }) : text("quiz.revealed")));
      item.append(flag(id), details);
      list.append(item);
    }
  }

  function drawExplorer() {
    const select = el("learn-select");
    const ids = rounds.pool(round.region, "learn");
    if (!ids.includes(round.id)) round.id = ids[0];
    const listKey = settings.language + "-" + round.region;
    if (select.dataset.list !== listKey) {
      select.replaceChildren();
      const collator = new Intl.Collator(settings.language);
      ids.sort((a, b) => collator.compare(country(a), country(b)));
      for (const id of ids) select.add(new Option(country(id), id));
      select.dataset.list = listKey;
    }
    select.value = round.id;
    el("learn-name").textContent = country(round.id);
    const source = imagePath(round.id);
    el("learn-flag").hidden = !source;
    if (source) el("learn-flag").src = source;
    else el("learn-flag").removeAttribute("src");
    el("learn-continent").textContent = continent(round.id);
    const territory = round.id.startsWith("-") ? geoQuiz.mapSearch.byId.get(round.id) : null;
    el("learn-role").textContent = territory ? text("geo.seat") : words().cityLabels[round.id] || text("geo.capital");
    el("learn-capital").textContent = territory && !territory.seatDe ? text("geo.none") : city(round.id);
    el("learn-detail").textContent = territory ? text("geo." + territory.status) : words().cityNotes[round.id] || words().quiz.notes[round.id] || text("geo.learnTip");
    geoQuiz.atlas.show("learn", round.region, round, explore);
  }

  function explore(id, zoom = false) {
    round.id = id;
    settings.learnCountry = id;
    geoQuiz.saveSettings();
    drawExplorer();
    if (zoom) geoQuiz.atlas.center();
  }

  function draw() {
    const question = current();
    const finished = !learning() && !question;
    quiz.dataset.direction = round.mode;
    quiz.classList.toggle("map-mode", isMap() && !finished);
    el("map-frame").hidden = el("map-help").hidden = !isMap() || finished;
    if (el("map-frame").hidden) geoQuiz.atlas.hide();
    el("learn-info").hidden = el("explorer").hidden = !learning();
    el("challenge").hidden = learning();
    document.querySelector(".progress-row").hidden = learning();
    document.querySelector(".response-area").hidden = learning();
    const title = text(round.mode + ".title");
    el("game-title").textContent = round.practice ? text("practice.round", { mode: title }) : title;
    el("configure-round").hidden = Boolean(round.practice);
    const back = quiz.querySelector(".game-home");
    const end = quiz.querySelector(".finish-actions a");
    back.href = end.href = round.practice ? "#practice" : "#home";
    end.textContent = text(round.practice ? "practice.back" : "quiz.home");
    back.setAttribute("aria-label", end.textContent);
    el("current-region").textContent = text("regions." + round.region);
    const configure = text(learning() ? "geo.area" : "quiz.setup");
    el("configure-round").title = configure;
    el("configure-round").setAttribute("aria-label", configure + " · " + el("current-region").textContent);
    el("input-mode").hidden = !(round.mode === "guess" || isCity()) || !question;
    for (const button of switches) {
      button.setAttribute("aria-pressed", String(settings[inputSetting()] === button.dataset.input));
      button.disabled = question?.answer !== undefined;
    }
    el("round-panel").hidden = finished;
    el("results").hidden = !finished;
    if (learning()) return drawExplorer();
    const score = round.questions.filter(q => q.answer === q.id).length;
    if (question) {
      drawQuestion(question, score);
      rounds.watch(round);
    }
    else drawResults(score);
  }

  function focusQuestion() {
    const target = learning() ? el("game-title") : !current() ? el("results-title")
      : current().answer !== undefined ? el("next-question") : typing() ? input : el("question");
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "nearest" });
  }

  function submit(id) {
    if (!current() || current().answer !== undefined) return;
    rounds.answer(round, id);
    search.reset();
    draw();
    focusQuestion();
  }

  function start(regionId, count) {
    geoQuiz.progress.watch(null);
    round = rounds.start(round.mode, regionId, count, round.practice);
    search.reset();
    draw();
    window.scrollTo(0, 0);
    focusQuestion();
  }

  function updateLengths() {
    const total = rounds.pool(region.value, round?.mode).length;
    for (const option of length.options) {
      option.textContent = option.value === "all" ? text("quiz.all", { n: total }) : text("quiz.count", { n: option.value });
      option.disabled = option.value !== "all" && Number(option.value) > total;
    }
    if (length.selectedOptions[0]?.disabled) length.value = "all";
  }

  function translate() {
    search.translate();
    const chosen = region.value;
    region.replaceChildren();
    for (const id of rounds.regionsFor(round?.mode)) region.add(new Option(text("regions." + id), id));
    region.value = chosen || settings.flagRegion;
    updateLengths();
    el("map-help").setAttribute("aria-label", text("geo.help"));
    el("learn-random").setAttribute("aria-label", text("geo.random"));
    for (const button of document.querySelectorAll(".map-buttons button")) button.title = button.getAttribute("aria-label");
    if (round) draw();
  }

  for (const button of switches) {
    button.addEventListener("click", () => {
      settings[inputSetting()] = button.dataset.input;
      geoQuiz.saveSettings();
      draw();
      focusQuestion();
    });
  }
  el("written-answer").addEventListener("submit", event => {
    event.preventDefault();
    const id = search.read();
    if (id) submit(id);
  });
  el("reveal").addEventListener("click", () => submit(null));
  el("next-question").addEventListener("click", () => {
    rounds.advance(round);
    search.reset();
    draw();
    focusQuestion();
  });
  el("play-again").addEventListener("click", () => start(round.region, round.length));
  el("map-help").addEventListener("click", () => el("map-dialog").showModal());
  el("learn-select").addEventListener("change", event => explore(event.target.value, true));
  el("learn-zoom").addEventListener("click", () => geoQuiz.atlas.center());
  el("learn-random").addEventListener("click", () => {
    const others = rounds.pool(round.region, "learn").filter(id => id !== round.id);
    if (others.length) explore(others[Math.floor(Math.random() * others.length)], true);
  });
  el("configure-round").addEventListener("click", () => {
    region.replaceChildren();
    for (const id of rounds.regionsFor(round.mode)) region.add(new Option(text("regions." + id), id));
    region.value = round.region;
    el("round-heading").textContent = text(learning() ? "geo.area" : "quiz.setup");
    dialog.querySelector("button[type=submit]").textContent = text(learning() ? "geo.apply" : "quiz.start");
    length.hidden = dialog.querySelector("label[for=length]").hidden = learning();
    length.value = round.length || "10";
    updateLengths();
    el("reset-warning").hidden = !current() || (!round.index && current().answer === undefined && !input.value);
    dialog.showModal();
  });
  region.addEventListener("change", updateLengths);
  el("close-setup").addEventListener("click", () => dialog.close());
  dialog.querySelector("form").addEventListener("submit", event => {
    event.preventDefault();
    dialog.close();
    if (learning()) {
      settings.learnRegion = region.value;
      round.region = region.value;
      const pool = rounds.pool(round.region, "learn");
      explore(pool.includes(round.id) ? round.id : pool[0]);
      return;
    }
    const group = rounds.group(round.mode);
    settings[group + "Region"] = region.value;
    settings[group + "Length"] = length.value;
    geoQuiz.saveSettings();
    start(region.value, length.value);
  });

  document.addEventListener("keydown", event => {
    if (!round || isMap() || document.querySelector("dialog[open]") || event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.matches("input, select, textarea")) return;
    if (!typing() && current() && /^[1-4]$/.test(event.key)) {
      event.preventDefault();
      submit(current().options[Number(event.key) - 1]);
    }
  });

  geoQuiz.quizUI = {
    translate,
    open(mode, moveFocus, practice) {
      if (dialog.open) dialog.close();
      if (el("map-dialog").open) el("map-dialog").close();
      round = mode === "learn"
        ? { mode, region: settings.learnRegion, id: settings.learnCountry || "DE" }
        : rounds.open(mode, practice);
      if (!round) {
        location.replace("#practice");
        return;
      }
      quiz.hidden = false;
      search.useCities(isCity(), mode === "name");
      draw();
      window.scrollTo(0, 0);
      if (moveFocus) focusQuestion();
    },
    close() {
      if (dialog.open) dialog.close();
      if (el("map-dialog").open) el("map-dialog").close();
      geoQuiz.atlas.hide();
      round = null;
      quiz.hidden = true;
    }
  };
})();
