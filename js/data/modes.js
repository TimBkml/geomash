// Stabile Kennungen verbinden die Kacheln mit Texten, Grafiken und später den Spielen.
// In mehreren Gruppen enthaltene Modi brauchen trotzdem nur einen Eintrag.
geoQuiz.modes = [
  { id: "guess",    groups: ["flags"],        stage: 2, color: "sky" },
  { id: "choose",   groups: ["flags"],        stage: 2, color: "mint" },
  { id: "fusion",   groups: ["flags"],        stage: 4, color: "lilac" },
  { id: "locate",   groups: ["map"],          stage: 3, color: "peach" },
  { id: "name",     groups: ["map"],          stage: 3, color: "aqua" },
  { id: "hybrid",   groups: ["flags", "map"], stage: 3, color: "butter" },
  { id: "capitals", groups: ["knowledge"],    stage: 3, color: "rose" },
  { id: "learn",    groups: ["knowledge", "map"], stage: 3, color: "periwinkle" }
];

geoQuiz.extras = [
  { id: "stats",    stage: 5, color: "lilac" },
  { id: "practice", stage: 5, color: "mint" }
];
