# GeoMash

## Version 1.0 – GeoMash

Öffne **index.html** per Doppelklick. GeoMash läuft direkt im Browser, auch ohne Internet. Wenn du das Projekt auf einen anderen Rechner kopierst, nimm den gesamten Ordner mit.

Alle acht Spielkacheln, **Statistik** und **Meine Schwächen** sind verfügbar. Falls du die vorherige Version schon geöffnet hattest, drücke einmal **Strg + R**.

## Kostenlos veröffentlichen mit GitHub Pages

1. Melde dich auf [GitHub](https://github.com/) an und lege ein neues öffentliches Repository namens `geomash` an. Für öffentliche Repositories ist GitHub Pages im kostenlosen Tarif verfügbar.
2. Lade den Inhalt dieses Projektordners in die oberste Ebene des Repositorys. Dazu gehören `index.html`, `assets/`, `css/`, `js/`, `README.md`, `QUELLEN.md` und `.nojekyll`. Die letzte Datei deaktiviert die automatische Verarbeitung mit Jekyll.
3. Öffne im Repository **Settings → Pages**. Unter **Build and deployment** wählst du **Deploy from a branch** und dann den Branch `main` mit dem Ordner `/ (root)`. Speichere die Einstellung.
4. Warte, bis GitHub Pages die erfolgreiche Veröffentlichung meldet, und öffne die dort angezeigte Adresse. Bei einem normalen Projektrepository lautet sie `https://<benutzername>.github.io/geomash/`.
5. Teste dort das Tagesrätsel, einen Kartenmodus und die Statistik. Änderungen an den Dateien auf `main` werden anschließend erneut veröffentlicht.

Die offizielle Anleitung findest du in der [GitHub-Pages-Dokumentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site). Der statische Projektordner benötigt weder Installation noch Build-Schritt. Alle Pfade sind relativ, sodass auch ein Unterordner einer Domain funktioniert.

Deine bisherigen lokalen Spielstände sind weiterhin in deinem Browser unter der lokalen Dateiadresse verfügbar. Die veröffentlichte Website besitzt einen eigenen lokalen Speicher. Beim erstmaligen Öffnen der Online-Version startet die Statistik deshalb bei null.

Über den Link **Über GeoMash & Quellen** am Seitenende sind Herkunft der Daten, Lizenzhinweise und Informationen zu den Spielständen direkt im Spiel zugänglich.

## Statistik und Training ausprobieren

1. Öffne **Flaggen raten** und klicke einmal auf **Lösung zeigen**. Das zählt als Fehler. Unter **Statistik** siehst du die Trefferquote, deine Spielzeit sowie die aktuelle und die längste Serie richtiger Antworten.
2. Öffne **Meine Schwächen**. Das aufgedeckte Land steht jetzt auf der Liste. Wähle zum Beispiel **Länder finden** und starte das Training. Deine reguläre Kartenrunde bleibt erhalten.
3. Beantworte die Frage zu diesem Land zweimal hintereinander richtig, etwa einmal auf der Karte und einmal beim Flaggenraten. Andere Länder dazwischen sind erlaubt. Bei einem neuen Fehler für dieses Land beginnt die Zählung wieder bei null.
4. Für deine erste **Bestzeit** wähle in einem regulären Quiz eine kurze Runde und beantworte alle Fragen richtig. Alternativ kannst du eine Flaggenfusion lösen. Unter **Statistik** öffnest du durch Anklicken eines Spielmodus direkt die zugehörige Runde.

### So zählt GeoMash

- Die gemeinsame Statistik beginnt mit den Antworten ab Etappe 5. Frühere Ergebnisse und Zeiten lassen sich aus den alten Spielständen nicht vollständig rekonstruieren.
- Jede bestätigte Quizantwort zählt einmal, auch beim gezielten Üben. Fehler und aufgedeckte Lösungen beenden die aktuelle Serie. Im Lernmodus kannst du ohne Wertung nachschlagen.
- Eine Flaggenfusion zählt als eine Aufgabe, sobald sie gelöst ist oder alle Herzen verbraucht sind. Für die Übungsliste zählt jedes gesuchte Land einzeln. Richtig zugeordnete Länder zählen als Treffer, am Ende offene Felder als Fehler. Ein vertauschtes Land kostet weiterhin kein Herz.
- Die Spielzeit addiert die Antwortzeiten gewerteter Aufgaben. Die Uhr pausiert bei einem ausgeblendeten Tab, beim Verlassen des Modus und während du die Auswertung liest. Eine offene Frage zählt erst nach der Antwort zur Gesamtzeit.
- Bestzeiten gelten für fehlerfreie reguläre Runden mit demselben Modus, derselben Region, Fragenzahl und Antwortart. Für die Fusion zählen gelöste Rätsel, getrennt nach Tagesrätsel, Endlosspiel und Anzahl der Länder.
- In neuen Flaggen-, Karten- und Hauptstädterunden haben schwierige Länder eine höhere Chance. Die gewählte Region gilt weiter. In einer Runde kommt jedes Land höchstens einmal dran. Bei „Alle“ erscheinen schwierige Länder tendenziell früher. Die Reihenfolge der Fusionen bleibt unabhängig von der persönlichen Statistik.
- Das gezielte Training umfasst bis zu zehn passende Einträge deiner Liste. Der Modus bestimmt, welche Länder und Gebiete möglich sind. Alle 242 kannst du bei **Länder finden** und **Länder benennen** üben, 228 bei **Flagge & Karte** und 195 bei den klassischen Flaggen- und Hauptstädtefragen.

## Die Flaggenfusion ausprobieren

1. Öffne **Flaggenfusion**. Das **Tagesrätsel** ist für alle mit derselben Spielversion und korrekt gestellter Uhr identisch. Der neue Tag beginnt um **00:00 Uhr UTC**. Bleibt die Seite über Mitternacht geöffnet, kannst du dein angefangenes Rätsel zuerst beenden.
2. Klicke auf die Flagge, um das Emblem zu vergrößern. Beim Öffnen eines Eingabefelds erscheint die Liste aller 242 Länder und Gebiete. Tippe den Namen ein, um die Liste einzugrenzen. In den Rätseln kommen aktuell 46 verschiedene Flaggenvorlagen vor.
3. Im **Endlos**-Modus kannst du zwischen zwei und drei Ländern wechseln. Bei zwei Ländern bleiben Aufbau und Farben der Grundflagge zusammen. Das andere Land liefert das Emblem. Bei drei Ländern kommen Aufbau, Farben und Emblem aus jeweils einem anderen Land. Die kleinen Farbpunkte geben die ursprüngliche Reihenfolge der Farben an.
4. Gib ein Land oder mehrere Länder ein. Mit **Antwort prüfen** oder **Enter** wertest du sie gemeinsam aus. Bei einem markierten Vorschlag übernimmt **Enter** zuerst den Vorschlag. Das nächste **Enter** prüft die Antwort.
5. Teste die Wertung im Endlosspiel mit zwei Ländern. Erkennst du das Emblem, trage sein Land zuerst bei **Grundflagge** ein. Es erscheint orange und du behältst alle fünf Herzen. Im richtigen Feld erscheint es grün und bleibt stehen.
6. Jeder Tipp mit mindestens einem falschen Land kostet insgesamt ein Herz. Nach dem ersten Fehler siehst du die Kontinente der offenen Länder. Danach folgen Einwohnerzahlen, Anfangsbuchstaben und jeweils eine Amtssprache. Nach dem fünften Fehler werden die passenden Flaggen, Ländernamen und Hauptstädte aufgedeckt.

Ungültige Eingaben, doppelte Länder und bereits geprüfte falsche Tipps werden zur Korrektur zurückgegeben. Du verlierst dabei kein Herz. Bei einem Sprachwechsel passen sich auch Anfangsbuchstaben, Zahlen und die bisherigen Tipps an.

## Die Kartenmodi und das Hauptstädtequiz ausprobieren

| Kachel | Was du ausprobieren kannst |
| --- | --- |
| **Lernmodus** | Klicke ein Land an oder wähle es in der Liste. Du siehst Flagge, Namen, Kontinent und Hauptstadt. Wähle zum Beispiel Südafrika und lies die Erklärung unter der Karte. Hier gibt es keine Wertung. |
| **Länder finden** | Öffne das Reglersymbol, wähle Europa und starte mit fünf Fragen. Klicke auf das gesuchte Land. Nach einer falschen Antwort sind deine Wahl rot und die Lösung grün markiert. |
| **Länder benennen** | Gib den Namen des violett markierten Landes ein. Zoome mit **−** heraus, wenn du mehr Nachbarländer sehen möchtest. |
| **Flagge & Karte** | Ordne die gezeigte Flagge einem Land auf der Karte zu. Bei sehr ähnlichen Flaggen hilft ein zusätzlicher Hinweis. |
| **Hauptstädte** | Wähle eine von vier Städten oder klicke auf **Eintippen**. „Brasilia“ wird auch ohne Akzent erkannt. Wenn ein Land mehrere Regierungssitze hat, achte auf den genauen Wortlaut der Frage. |

Wechsle während einer Frage zwischen **Deutsch** und **English**. Das Land, dein Punktestand und der Kartenausschnitt bleiben erhalten. Antworten in beiden Sprachen werden akzeptiert. Weltweit kannst du in den Kartenmodi alle 242 Flächen des Kartendatensatzes auswählen. Die Auswahl der Hybrid-Fragen umfasst 228 Länder und Gebiete mit geeigneter eigener Flagge. Graue Flächen liegen außerhalb eines aktivierten Kontinentfilters.

### Die Karte bedienen

- **Maus oder Finger** – Ziehe die Karte zum Verschieben. Zoome mit dem Mausrad, mit zwei Fingern oder mit **+** und **−**. Das Symbol mit vier Ecken zeigt die ganze gewählte Region. Die Zielscheibe bringt dich zum markierten Land.
- **Kleine Staaten** – Blaue Punkte kannst du direkt auswählen. Eine Zahl vergrößert eine Gruppe, ohne eine Antwort abzugeben. Tippe bei Bedarf noch einmal auf eine Zahl. Über **Kleine Staaten** blendest du die Punkte ein oder aus.
- **Tastatur** – Gehe mit **Tab** auf die Karte. Die Pfeiltasten bewegen die orange Markierung, **Enter** oder die Leertaste wählt das Land aus. Mit **Bild auf** und **Bild ab** erreichst du alle Länder der Region. **Umschalt + Pfeiltaste** verschiebt die Karte, **Pos1** setzt die Ansicht zurück.

## Das Flaggenquiz ausprobieren

1. Öffne **Flaggen raten**. Die erste Runde enthält zehn zufällige Länder aus aller Welt.
2. Klicke rechts oben im Spiel auf **Weltweit** oder das Reglersymbol. Wähle eine Region und fünf, zehn oder alle Länder. Erst **Neue Runde starten** ersetzt die bisherige Runde in diesem Modus.
3. Beantworte die erste Frage mit einer der Tasten **1 bis 4**. Die richtige Antwort ist grün mit einem Haken markiert. Drücke **Enter**, um weiterzuspielen.
4. Wähle **Eintippen** und gib „Oester“ ein. Du kannst einen Vorschlag anklicken oder mit den Pfeiltasten und **Enter** übernehmen. **Prüfen** oder ein weiteres **Enter** gibt die Antwort ab. Auch „USA“, „U.S.A.“ und „United States“ werden erkannt.
5. Stelle oben rechts **English** ein und wechsle mit dem Mond zum Dunkelmodus. Die laufende Frage bleibt erhalten. Du darfst in beiden Sprachen antworten.
6. Verwende **Lösung zeigen**, falls du nicht weiterweißt. Die Frage zählt dann als ungelöst. Am Ende siehst du dein Ergebnis und alle Länder, die du wiederholen kannst.
7. Gehe mit dem Pfeil neben der Überschrift zurück und probiere **Flaggen finden** aus. Du kannst in beiden Spielrichtungen später an deiner letzten Frage weitermachen.

Mit **Tab** springst du vorwärts, mit **Umschalt + Tab** rückwärts. **Esc** schließt zuerst eine offene Vorschlagsliste oder die Rundeneinstellungen. Ansonsten bringt dich die Taste zur Übersicht zurück.

## Wo finde ich was?

| Datei oder Ordner | Aufgabe |
| --- | --- |
| [index.html](index.html) | Enthält Startseite, Spielfeld, Kartenbereich und Dialoge. Lädt alle Dateien direkt aus dem Projektordner. |
| [css/style.css](css/style.css) | Bestimmt Farben, Schrift, Abstände und die Anordnung auf Handy und PC. |
| [css/quiz.css](css/quiz.css) | Gestaltet die gemeinsamen Quizfelder, die Einstellungen und die Ergebnisansicht. |
| [css/map.css](css/map.css) | Bestimmt Kartenfarben, Markierungen, Zoomtasten und die Anordnung der Lernansicht. |
| [css/fusion.css](css/fusion.css) | Gestaltet die Rätselansicht, die Herzen, Hinweise und die Länder-Eingabefelder. |
| [js/home.js](js/home.js) | Erzeugt die Kacheln und steuert Ansichten, Sprachwechsel, Filter und Zufallsauswahl. |
| [js/games/progress.js](js/games/progress.js) | Misst die Zeit, wertet Antworten aus und merkt sich die Länder zum Üben. |
| [js/progress-ui.js](js/progress-ui.js) und [css/progress.css](css/progress.css) | Zeigen Statistik, Rekorde und das Menü für gezieltes Training. |
| [js/i18n/progress-de.js](js/i18n/progress-de.js) und [progress-en.js](js/i18n/progress-en.js) | Enthalten die Texte für Statistik und Training. |
| [js/settings.js](js/settings.js) | Verwaltet den lokalen Speicher und die Einstellungen. |
| [js/data/modes.js](js/data/modes.js) | Verknüpft jeden Modus mit seinen Filtern, seiner Farbe und der geplanten Etappe. |
| [js/data/countries.js](js/data/countries.js) | Enthält die Codes und die geografische Zuordnung der 195 Länder. |
| [js/data/world-50m.js](js/data/world-50m.js) | Enthält die Küsten, Grenzen und einen geprüften Punkt pro Spielland. |
| [js/data/fusion.js](js/data/fusion.js) | Ordnet 46 Vorlagen ihre Rollen, Farben, Einwohnerzahlen und Sprachkürzel zu. |
| [js/data/map-territories.js](js/data/map-territories.js) | Enthält 47 zusätzliche Kartengebiete samt geprüften Punkten und Verwaltungsinformationen. |
| [js/i18n/territories.js](js/i18n/territories.js) | Übersetzt Namen und Hinweise der zusätzlichen Gebiete. |
| [js/vendor/](js/vendor/) | Enthält die lokalen Kopien von D3 und TopoJSON samt Lizenzdateien. |
| [js/i18n/de.js](js/i18n/de.js) und [js/i18n/en.js](js/i18n/en.js) | Enthalten die deutschen und englischen Texte. |
| [js/i18n/countries-de.js](js/i18n/countries-de.js) und [js/i18n/countries-en.js](js/i18n/countries-en.js) | Enthalten Ländernamen und alternative Antworten. |
| [js/i18n/capitals-de.js](js/i18n/capitals-de.js) und [capitals-en.js](js/i18n/capitals-en.js) | Enthalten die Städtenamen, erlaubte Schreibweisen und Erklärungen zu besonderen Fällen. |
| [js/i18n/geo-de.js](js/i18n/geo-de.js) und [geo-en.js](js/i18n/geo-en.js) | Enthalten Kartentexte, die Hilfe und die Fragen zum Geografietraining. |
| [js/i18n/fusion-de.js](js/i18n/fusion-de.js) und [fusion-en.js](js/i18n/fusion-en.js) | Enthalten die Spielanleitung, die Hinweise und alle Rückmeldungen der Flaggenfusion. |
| [js/games/fusion.js](js/games/fusion.js) | Wählt die Kombination aus, prüft Antworten, zählt Fehlversuche und speichert das Rätsel. |
| [js/fusion-art.js](js/fusion-art.js) | Zeichnet die eigenen SVG-Vorlagen aus einzelnen Flächen, Streifen, Formen und Emblemen. |
| [js/fusion-ui.js](js/fusion-ui.js) | Verbindet die Eingabefelder, Namensvorschläge und die Auflösung mit den Spielregeln. |
| [js/games/rounds.js](js/games/rounds.js) | Stellt Quizrunden zusammen, nimmt Antworten an und speichert den Stand. Hieß vorher `flags.js`. |
| [js/games/map.js](js/games/map.js) | Zeichnet die Weltkarte und verarbeitet Zoomen, Verschieben, Markierungen und Länderauswahl. |
| [js/quiz-ui.js](js/quiz-ui.js) | Zeigt Fragen, Lernansicht und Ergebnisse. Verbindet die Bedienung mit den Spielregeln. Hieß vorher `flags-ui.js`. |
| [js/country-search.js](js/country-search.js) und [js/autocomplete.js](js/autocomplete.js) | Erkennen die Schreibweisen und zeigen Vorschläge beim Tippen. |
| [assets/flags/](assets/flags/) | Enthält lokale SVG-Flaggen der 195 Länder und zusätzlicher Kartengebiete. |
| [assets/art/](assets/art/) | Enthält das Logo und die selbst gezeichneten SVG-Illustrationen. |
| [assets/fonts/](assets/fonts/) | Enthält die Schrift Nunito und ihre [Lizenz](assets/fonts/OFL.txt). |

Die Kennung eines Modus bleibt in jeder Sprache gleich. Zum Beispiel gehört `guess` sowohl zu „Flaggen raten“ als auch zu „Guess the country“. Zum Übersetzen muss die Seite dadurch nur den angezeigten Text austauschen.

Für eine weitere Sprache kopierst du die sechs Sprachdateien, zum Beispiel `de.js`, `countries-de.js`, `capitals-de.js`, `geo-de.js`, `fusion-de.js` und `progress-de.js`. Ändere das Sprachkürzel in den Dateinamen und im Inhalt, übersetze die Texte und binde die Dateien in `index.html` neben den bisherigen Sprachdateien ein. Ergänze die Übersetzungen der Kartengebiete in `js/i18n/territories.js`. Lade zuerst die Oberfläche. Das Auswahlmenü übernimmt die Sprache automatisch.

## Was der Browser speichert

Beim ersten Start verwendet GeoMash Deutsch und übernimmt das helle oder dunkle Design deines Systems. Die Einstellungen stehen danach im lokalen Browserspeicher (`localStorage`) unter `geomash.settings.v1`. Dazu gehören auch die zuletzt ausgewählte Lernregion, das erkundete Land und die Einstellung für kleine Staaten.

Jeder Quizmodus hat einen eigenen Spielstand. Die Schlüssel der beiden Flaggenrunden aus Etappe 2 bleiben erhalten. Gespeichert werden die Fragen, die Reihenfolge der Antworten und deine bereits abgegebenen Antworten. Ein noch unbestätigter Text und der genaue Kartenausschnitt bleiben beim Sprachwechsel erhalten. Nach dem Schließen des Tabs werden sie zurückgesetzt.

Die Flaggenfusion hat drei getrennte Spielstände im lokalen Speicher. Sie heißen `geomash.fusion.daily.v1`, `geomash.fusion.two.v1` und `geomash.fusion.three.v1`. Auch ein gelöstes Tagesrätsel bleibt bis zum Tageswechsel erhalten. Im Endlosspiel kommen erst alle Rätsel der gewählten Größe einmal dran, bevor sich ein Rätsel wiederholen kann.

Mit **Zum Ergebnis** endet eine klassische Quizrunde. Die gemeinsame Statistik und die Übungsliste stehen unter `geomash.stats.v1`. Gezielte Trainingsrunden werden je Modus getrennt unter `geomash.practice.<Modus>.v1` gespeichert. Die Daten bleiben lokal in diesem Browserprofil. Wenn du die Websitedaten löschst, gehen auch diese Ergebnisse verloren.

Öffnest du eine Datei direkt, hängt das Speichern vom Browser und dessen Einstellungen ab. Wird der Zugriff blockiert, erscheint ein Hinweis. Du kannst die Seite weiter benutzen. [MDN erklärt das Verhalten bei lokalen Dateien](https://developer.mozilla.org/de/docs/Web/API/Window/localStorage#beschreibung).

## Länderdaten und Quellen

Die Grafiken auf der Startseite sind vereinfachte Illustrationen. Die Quizflaggen liegen separat im Projekt. Die [Quellen und Besonderheiten](QUELLEN.md) erklären den Kartenabgleich, die Auswahl der Hauptstädte, die Namen Naoero und Nauru sowie die Flaggenvarianten von Afghanistan und Honduras.

Die lokale Schrift [Nunito](https://fonts.google.com/specimen/Nunito) stammt von den Nunito Project Authors und steht unter der [SIL Open Font License 1.1](https://raw.githubusercontent.com/google/fonts/main/ofl/nunito/OFL.txt).
