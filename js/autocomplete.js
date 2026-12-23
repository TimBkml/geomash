// Vorschläge füllen das Feld. Erst "Prüfen" oder Enter wertet den Namen aus.
geoQuiz.autocomplete = function (input, list, error, pool) {
  "use strict";
  const { text } = geoQuiz;
  let search = geoQuiz.countrySearch;
  let prefix = "quiz.";
  let highlighted = -1;
  let picked = null;
  let errorKey = "";

  function hide() {
    highlighted = -1;
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
  }

  function showError(key) {
    errorKey = key;
    error.hidden = !key;
    error.textContent = key ? text(key) : "";
    input.setAttribute("aria-invalid", String(Boolean(key)));
  }

  function suggest() {
    hide();
    list.replaceChildren();
    if (input.disabled || picked || (pool && pool.includes(search.resolve(input.value)))) return;
    for (const { id, name } of search.suggestions(input.value, pool)) {
      const option = document.createElement("li");
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", "false");
      option.id = list.id + "-" + id;
      option.dataset.country = id;
      option.textContent = name;
      list.append(option);
    }
    if (list.childElementCount) {
      list.hidden = false;
      input.setAttribute("aria-expanded", "true");
    }
  }

  function select(id) {
    picked = id;
    input.value = search.label(id);
    showError("");
    hide();
    input.focus();
  }

  function reset() {
    input.value = "";
    picked = null;
    hide();
    showError("");
  }

  input.addEventListener("input", () => {
    picked = null;
    showError("");
    suggest();
  });
  input.addEventListener("focus", suggest);
  input.addEventListener("blur", hide);
  list.addEventListener("mousedown", event => event.preventDefault());
  list.addEventListener("click", event => {
    const option = event.target.closest("[role=option]");
    if (option) select(option.dataset.country);
  });

  input.addEventListener("keydown", event => {
    if (event.isComposing) return;
    if (event.key === "Escape" && !list.hidden) {
      event.preventDefault();
      hide();
      return;
    }
    if (event.key === "Enter" && highlighted >= 0) {
      event.preventDefault();
      select(list.children[highlighted].dataset.country);
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    if (list.hidden) suggest();
    if (list.hidden) return;
    event.preventDefault();
    const count = list.childElementCount;
    const down = event.key === "ArrowDown";
    if (highlighted < 0) highlighted = down ? 0 : count - 1;
    else highlighted = (highlighted + (down ? 1 : -1) + count) % count;
    for (const [index, option] of [...list.children].entries()) {
      option.setAttribute("aria-selected", String(index === highlighted));
    }
    const active = list.children[highlighted];
    input.setAttribute("aria-activedescendant", active.id);
    active.scrollIntoView({ block: "nearest" });
  });

  function read() {
    const id = search.resolve(input.value);
    if (!id) {
      const matches = search.suggestions(input.value, pool);
      showError(prefix + (!input.value.trim() ? "empty" : matches.length ? "incomplete" : "unknown"));
      input.focus();
      suggest();
    }
    return id;
  }

  function translate() {
    input.placeholder = text(prefix + "placeholder");
    input.setAttribute("aria-label", input.placeholder);
    list.setAttribute("aria-label", text(prefix + "suggestions"));
    if (picked) input.value = search.label(picked);
    if (!list.hidden) suggest();
    if (errorKey) showError(errorKey);
  }

  function useCities(enabled, map = false) {
    search = enabled ? geoQuiz.citySearch : map ? geoQuiz.mapSearch : geoQuiz.countrySearch;
    prefix = enabled ? "city." : "quiz.";
    reset();
    translate();
  }

  return { read, reset, translate, useCities, select };
};
