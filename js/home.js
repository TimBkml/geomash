// Die Startseite wechselt nur Texte und Ansichten. Ein Sprachwechsel lädt nichts neu.
(() => {
  "use strict";
  const { languages, settings, modes, extras, text, rounds, quizUI, fusionUI, progressUI } = geoQuiz;
  const allViews = [...modes, ...extras];
  const language = document.querySelector("#language");
  const theme = document.querySelector("#theme");
  const grid = document.querySelector("#modes");
  const template = document.querySelector("#mode-card");
  const filters = document.querySelectorAll("[data-filter]");
  const welcome = document.querySelector("#welcome");
  const random = document.querySelector("#random");
  const about = document.querySelector("#about-dialog");
  let selected = null;
  let filter = "all";
  let returnTo = null;

  function createCard(mode) {
    const card = template.content.firstElementChild.cloneNode(true);
    card.href = "#" + mode.id;
    card.dataset.color = mode.color;
    card.querySelector("img").src = "assets/art/" + mode.id + ".svg";
    card.querySelector("strong").dataset.text = mode.id + ".title";
    card.querySelector(".summary").dataset.text = mode.id + ".summary";
    card.classList.add("ready");
    card.querySelector(".icon path").setAttribute("d", "M8 5 19 12 8 19Z");
    grid.append(card);
    return card;
  }

  const cards = new Map(modes.map(mode => [mode, createCard(mode)]));

  function updateTheme() {
    document.documentElement.dataset.theme = settings.theme;
    const action = text(settings.theme === "light" ? "dark" : "light");
    theme.setAttribute("aria-label", action);
    theme.title = action;
  }

  function updateTitle() {
    const title = text(selected ? selected.id + ".title" : "play");
    document.title = text("brand") + " – " + title;
  }

  function translate() {
    document.documentElement.lang = settings.language;
    language.value = settings.language;
    document.querySelectorAll("[data-text]").forEach(node => {
      node.textContent = text(node.dataset.text);
    });
    document.querySelectorAll("[data-label]").forEach(node => {
      node.setAttribute("aria-label", text(node.dataset.label));
    });
    updateTheme();
    updateTitle();
    quizUI.translate();
    fusionUI.translate();
    progressUI.translate();
  }

  function matchesFilter(mode) {
    return filter === "all" || mode.groups.includes(filter);
  }

  function applyFilter(group) {
    filter = group;
    for (const button of filters) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    }
    for (const [mode, card] of cards) card.hidden = !matchesFilter(mode);
  }

  // Das Kürzel nach dem # funktioniert auch im lokalen Dateisystem und mit dem Zurück-Knopf.
  function showView(moveFocus) {
    const training = rounds.modes.find(mode => mode !== "learn" && location.hash === "#practice/" + mode);
    selected = allViews.find(view => view.id === (training ? "practice" : location.hash.slice(1)));
    const playing = modes.includes(selected);
    welcome.hidden = Boolean(selected);
    document.querySelector(".catalog").hidden = Boolean(selected);
    const section = extras.includes(selected) ? selected.id : "home";
    for (const link of document.querySelectorAll(".navigation a")) {
      if (link.hash === "#" + section) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    for (const [mode, card] of cards) {
      if (mode === selected) card.setAttribute("aria-current", "true");
      else card.removeAttribute("aria-current");
    }

    updateTitle();
    geoQuiz.progress.watch(null);
    progressUI.show(training ? null : section, moveFocus);
    if (selected?.id === "fusion") {
      quizUI.close();
      fusionUI.open(moveFocus);
      return;
    }
    fusionUI.close();
    if (training || playing) return quizUI.open(training || selected.id, moveFocus, Boolean(training));
    quizUI.close();
    if (moveFocus && !selected) {
      const target = returnTo && !returnTo.hidden ? returnTo : random;
      target.focus({ preventScroll: true });
      if (target === random) window.scrollTo(0, 0);
      else target.scrollIntoView({ block: "nearest" });
      returnTo = null;
    }
  }

  for (const [code, strings] of Object.entries(languages)) {
    const option = new Option(strings.languageName, code);
    option.lang = code;
    language.add(option);
  }
  if (!Object.hasOwn(languages, settings.language)) settings.language = "de";

  language.addEventListener("change", () => {
    settings.language = language.value;
    translate();
    geoQuiz.saveSettings();
  });
  document.querySelector("#about-open").addEventListener("click", () => about.showModal());
  theme.addEventListener("click", () => {
    settings.theme = settings.theme === "light" ? "dark" : "light";
    updateTheme();
    geoQuiz.saveSettings();
  });
  for (const button of filters) {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  }
  random.addEventListener("click", () => {
    const matching = modes.filter(matchesFilter);
    returnTo = random;
    location.hash = matching[Math.floor(Math.random() * matching.length)].id;
  });
  grid.addEventListener("click", event => {
    const card = event.target.closest(".mode-card");
    if (!card) return;
    returnTo = card;
    if (card.hash === location.hash) showView(true);
  });
  document.querySelector(".site-header").addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    returnTo = null;
    if (link.hash === "#home") applyFilter("all");
    if (link.hash === location.hash) window.scrollTo(0, 0);
  });
  window.addEventListener("hashchange", () => showView(true));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && selected && !event.defaultPrevented && !document.querySelector("dialog[open]")) {
      location.hash = location.hash.startsWith("#practice/") ? "practice" : "home";
    }
  });
  document.querySelector("#storage-warning").hidden = geoQuiz.storage.available;
  translate();
  showView(false);
})();
