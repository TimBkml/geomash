// Die Eingabefelder und Hinweise folgen den Rollen der aktuellen Flagge.
(() => {
  "use strict";
  const { fusion, fusionData, fusionArt, settings, mapSearch: countrySearch, text } = geoQuiz;
  const el = id => document.getElementById("fusion-" + id);
  const t = (key, vars) => text("mix." + key, vars);
  const country = id => text("countries." + id);
  const dialog = el("dialog");
  const drafts = new WeakMap();
  const answers = geoQuiz.mapCountries.map(country => country.id);
  let game, error, timer;
  let fields = [];

  function node(tag, className, value) {
    const n = document.createElement(tag);
    n.className = className;
    if (value) n.textContent = value;
    return n;
  }

  function saveDraft() {
    if (!game) return;
    drafts.set(game, fields.map(input => {
      const value = input?.value.trim() || "";
      return { value, id: countrySearch.resolve(value) };
    }));
  }

  function showError(key, index) {
    error = key ? { key, index } : null;
    el("error").hidden = !key;
    el("error").textContent = key ? text(key) : "";
    fields.forEach((field, i) => field?.setAttribute("aria-invalid", String(i === index)));
  }

  function clues(id, count) {
    const { people, language } = fusionData.countries[id];
    const number = new Intl.NumberFormat(settings.language, { maximumSignificantDigits: 3 }).format(people);
    return [
      text("regions." + countrySearch.byId.get(id).continent),
      t("people", { n: number }),
      t("initial", { letter: country(id)[0] }),
      t("language", { name: t("tongues." + language) }),
      t("capital", { name: text("capitalsById." + id) })
    ].slice(0, count);
  }

  function feedback(id, index) {
    if (id === game.parts[index]) return "right";
    return game.parts.includes(id) ? "misplaced" : "wrong";
  }

  function createInput(index, label, parent) {
    const box = node("div", "mix-entry");
    const field = node("input", "mix-input");
    const list = node("ul", "mix-options");
    const warning = node("span", "mix-validation");
    field.id = "fusion-input-" + index;
    field.type = "text";
    field.maxLength = 100;
    field.spellcheck = false;
    field.placeholder = text("quiz.placeholder");
    field.setAttribute("role", "combobox");
    field.setAttribute("aria-autocomplete", "list");
    field.setAttribute("aria-expanded", "false");
    field.setAttribute("aria-describedby", "fusion-error");
    label.htmlFor = field.id;
    list.id = "fusion-options-" + index;
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-label", text("quiz.suggestions"));
    field.setAttribute("aria-controls", list.id);
    list.hidden = warning.hidden = true;
    const draft = drafts.get(game)?.[index];
    const autocomplete = geoQuiz.autocomplete(field, list, warning, answers);
    autocomplete.useCities(false, true);
    if (draft) field.value = draft.id ? country(draft.id) : draft.value;
    field.addEventListener("input", () => {
      const room = window.innerHeight - field.getBoundingClientRect().bottom;
      list.classList.toggle("above", room < list.offsetHeight + 8 && field.getBoundingClientRect().top > list.offsetHeight);
    });
    box.append(field, list, warning);
    parent.append(box);
    fields[index] = field;
  }

  function drawFields(state) {
    fields = [];
    el("fields").replaceChildren();
    const last = game.rows.at(-1);
    fusion.roles(game.parts).forEach((role, i) => {
      const id = game.parts[i];
      const block = node("div", "mix-field");
      const solved = state.locked[i];
      const label = node(solved || state.done ? "span" : "label", "mix-label", t(role));
      // Bei Motiven, die sich international sehr ähneln, ist ein Buchstabe von Anfang an sichtbar.
      const ambiguous = {layout:["NO","CZ","BJ"],base:[],colors:["CO","NL"],mark:["TR","AR"]};
      if (!solved && !state.done && ambiguous[role]?.includes(id)) {
        label.append(node("span", "mix-disambiguation", "· " + country(id)[0] + "…"));
      }
      if (role === "colors") {
        const colors = node("span", "mix-swatches");
        colors.title = t("colorOrder");
        for (const color of fusionData.countries[id].colors) {
          const swatch = node("i", "");
          swatch.style.backgroundColor = color;
          colors.append(swatch);
        }
        label.append(colors);
      }
      block.append(label);
      if (solved || state.done) {
        const result = node("div", "mix-solution " + (solved ? "right" : "answer"));
        const flag = node("img", "flag");
        flag.src = "assets/flags/" + id.toLowerCase() + ".svg";
        flag.alt = "";
        result.append(flag, node("strong", "", country(id)), node("span", "", solved ? "✓" : t("answer")));
        block.append(result);
      } else {
        createInput(i, label, block);
        if (last?.[i]) {
          const verdict = feedback(last[i], i);
          block.append(node("span", "mix-response " + verdict, country(last[i]) + " · " + t(verdict)));
        }
      }
      if (state.errors && !solved) {
        const hint = node("p", "mix-hint", clues(id, state.errors).join(" · "));
        hint.prepend(node("strong", "", t("hint") + " · "));
        hint.id = "fusion-hint-" + i;
        fields[i]?.setAttribute("aria-describedby", hint.id + " fusion-error");
        block.append(hint);
      }
      el("fields").append(block);
    });
  }

  function message(state) {
    if (state.won) return state.errors ? t("finish", { n: fusion.lives - state.errors }) : t("perfect");
    if (state.done) return t("exhausted");
    if (!game.rows.length) return "";
    const verdicts = game.rows.at(-1).map((id, i) => id && feedback(id, i));
    if (verdicts.includes("wrong")) return t(verdicts.includes("misplaced") ? "mixed" : "miss");
    return t(verdicts.includes("misplaced") ? "move" : "progress");
  }

  function history() {
    el("log").hidden = !game.rows.length;
    el("entries").replaceChildren();
    const roles = fusion.roles(game.parts);
    for (const row of game.rows.slice().reverse()) {
      const item = node("li", "mix-log-row");
      row.forEach((id, i) => {
        if (!id) return;
        const result = feedback(id, i);
        const guess = node("span", "mix-guess " + result);
        guess.append(node("small", "", t(roles[i])), node("strong", "", country(id)), node("span", "", t(result)));
        item.append(guess);
      });
      el("entries").append(item);
    }
  }

  function updateDay() {
    const changed = game?.variant === "daily" && game.day !== fusion.utcDay();
    el("new-day").hidden = !changed;
    if (changed) el("tomorrow").hidden = true;
  }

  function draw() {
    const state = fusion.status(game);
    const daily = game.variant === "daily";
    for (const id of ["daily", "endless", "two", "three"]) {
      el(id).setAttribute("aria-pressed", String(id === "endless" ? !daily : id === game.variant));
    }
    el("date").hidden = !daily;
    el("size").hidden = daily;
    if (daily) {
      const date = new Date(game.day * 86400000);
      el("date").dateTime = date.toISOString().slice(0, 10);
      el("date").textContent = new Intl.DateTimeFormat(settings.language, {
        day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
      }).format(date);
    }
    fusionArt.draw(el("flag"), game.parts);
    el("attempts").textContent = t("lives", { n: fusion.lives - state.errors });
    el("lives").replaceChildren();
    for (let i = 0; i < fusion.lives; i++) {
      el("lives").append(node("span", i >= fusion.lives - state.errors ? "used" : "", "♥"));
    }
    el("question").textContent = t(state.done ? (state.won ? "won" : "lost") : "question" + game.parts.length);
    el("question").classList.toggle("won", state.won);
    drawFields(state);
    el("submit").hidden = state.done;
    el("message").textContent = message(state);
    el("message").hidden = !game.rows.length;
    geoQuiz.progressUI.result(el("time"), game);
    el("next").hidden = !state.done;
    el("next").textContent = t(daily ? "continue" : "next");
    el("tomorrow").hidden = !daily || !state.done;
    updateDay();
    history();
    showError(error?.key, error?.index);
    fusion.watch(game);
  }

  function openDialog(index) {
    const zoom = index === "zoom";
    el("dialog-title").textContent = t(zoom ? "detail" : "help");
    el("guide").hidden = zoom;
    el("detail").hidden = !zoom;
    if (zoom) {
      fusionArt.draw(el("detail").firstElementChild, game.parts);
      fusionArt.draw(el("detail").lastElementChild, game.parts, true);
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function switchTo(variant, advance = false) {
    saveDraft();
    geoQuiz.progress.watch(null);
    const previous = game;
    game = advance ? fusion.next(variant, previous) : fusion.open(variant);
    settings.fusionMode = variant;
    if (variant !== "daily") settings.fusionSize = variant;
    geoQuiz.saveSettings();
    error = null;
    draw();
  }

  el("form").addEventListener("input", () => showError());
  el("form").addEventListener("submit", event => {
    event.preventDefault();
    if (fusion.status(game).done) return;
    const row = game.parts.map(() => null);
    for (const [i, field] of fields.entries()) {
      if (!field?.value.trim()) continue;
      const id = countrySearch.resolve(field.value);
      if (!id) {
        showError(countrySearch.suggestions(field.value).length ? "quiz.incomplete" : "quiz.unknown", i);
        field.focus();
        return;
      }
      row[i] = id;
    }
    const problem = fusion.submit(game, row);
    if (problem) {
      showError("mix." + problem);
      return;
    }
    drafts.delete(game);
    error = null;
    draw();
    const focus = el("question");
    focus.focus({ preventScroll: true });
    focus.scrollIntoView({ block: "nearest" });
  });
  el("daily").addEventListener("click", () => switchTo("daily"));
  el("endless").addEventListener("click", () => switchTo(settings.fusionSize));
  for (const size of ["two", "three"]) el(size).addEventListener("click", () => switchTo(size));
  el("help").addEventListener("click", () => openDialog("help"));
  el("zoom").addEventListener("click", () => openDialog("zoom"));
  el("close").addEventListener("click", () => dialog.close());
  el("new-day").addEventListener("click", () => switchTo("daily"));
  el("next").addEventListener("click", () => {
    if (game.variant === "daily") switchTo(settings.fusionSize);
    else switchTo(game.variant, true);
    window.scrollTo(0, 0);
    el("question").focus({ preventScroll: true });
  });
  geoQuiz.fusionUI = {
    open(moveFocus) {
      el("game").hidden = false;
      switchTo(settings.fusionMode);
      clearInterval(timer);
      timer = setInterval(updateDay, 1000);
      window.scrollTo(0, 0);
      if (moveFocus) el("title").focus({ preventScroll: true });
    },
    translate() {
      if (!game) return;
      saveDraft();
      draw();
    },
    close() {
      saveDraft();
      if (dialog.open) dialog.close();
      clearInterval(timer);
      game = null;
      el("game").hidden = true;
    }
  };
})();
