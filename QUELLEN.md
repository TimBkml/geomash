# Länder, Karten, Hauptstädte und Flaggen in GeoMash

Stand der Prüfung am 22. Dezember 2026

## Auswahl der Länder

Die Grundlage sind die [193 Mitgliedstaaten der Vereinten Nationen](https://www.un.org/en/about-us/member-states). Hinzu kommen Palästina und Vatikanstadt. [Die UN bezeichnet ihre beiden Beobachterstaaten als Staat Palästina und Heiligen Stuhl](https://www.un.org/en/model-united-nations/un-glance). Im Spiel verwenden wir für die Geografie den Namen „Vatikanstadt“.

Für jedes Land wurden der zweistellige und der dreistellige ISO-Code sowie die numerische Kennung mit der [UN-Tabelle M49](https://unstats.un.org/unsd/methodology/m49/overview/) abgeglichen. Die [Ländersammlung von mledoze](https://github.com/mledoze/countries) diente als unabhängige Gegenprobe für Mitgliedschaft und Codes. Für alle 195 Länder stimmten die Kennungen überein. Führende Nullen bleiben erhalten. Zum Beispiel hat Afghanistan die Kennung `004`.

Die geografische Einteilung folgt den UN-Regionen. Für die Spielauswahl teilen wir Amerika in Nordamerika einschließlich Mittelamerika und Karibik sowie Südamerika auf. Russland ist Europa zugeordnet, die Türkei, Zypern, Georgien, Armenien, Aserbaidschan und Kasachstan gehören zur Asien-Auswahl. So kommt jedes Land in der weltweiten Runde genau einmal vor.

| Region | Länder |
| --- | ---: |
| Afrika | 54 |
| Asien | 48 |
| Europa | 44 |
| Nordamerika | 23 |
| Ozeanien | 14 |
| Südamerika | 12 |
| **Gesamt** | **195** |

Die deutschen und englischen Kurzformen beruhen auf den lokal ermittelten Regionsnamen von `Intl.DisplayNames` und wurden für das Quiz überarbeitet. Bei der Auswahl gibt es pro Land genau einen Anzeigenamen. Für die Eingabe sind weitere Namen und Abkürzungen hinterlegt.

- Die [UN dokumentiert die Umbenennung von Nauru in Naoero](https://www.un.org/en/about-us/member-states/naoero) im Juni 2026. Beide Antworten werden akzeptiert.
- „Kongo“ allein lässt zwei Länder offen. „Republik Kongo“ oder „Kongo-Brazzaville“ bezeichnet `CG`. „DR Kongo“ oder „Kongo-Kinshasa“ bezeichnet `CD`.
- Palästina (`PS`) und Vatikanstadt (`VA`) haben jeweils eine Flagge, eine Kartenfläche, einen anklickbaren Punkt und einen Eintrag im Hauptstädtetraining.

## Wie die Weltkarte entsteht

Für GeoMash wurde [Natural Earth, Admin 0 Countries im Maßstab 1 zu 50 Millionen](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/) aus dem [Datenstand v5.1.2](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_50m_admin_0_countries.geojson) verwendet. Die Daten sind [gemeinfrei](https://www.naturalearthdata.com/about/terms-of-use/). Die zusätzlich geprüfte [Karte von world-atlas 2.0.2](https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json) enthielt keinen eigenen Eintrag für Tuvalu (`798`) und verwendete `036` sowohl für Australien als auch für die Ashmore- und Cartierinseln. Deshalb basiert die Spielkarte direkt auf der Natural-Earth-Datei.

Für jedes der 195 Länder gibt es genau einen zugeordneten Datensatz. Mehrere Inseln können gemeinsam zu einem Land gehören. Die ISO-Kennungen mit zwei und drei Buchstaben sowie die dreistellige Nummer wurden zusätzlich anhand der Felder `ISO_A2_EH`, `ISO_A3_EH` und `ISO_N3_EH` geprüft.

| Land | Besonderheit in den Quelldaten | Kennungen in GeoMash |
| --- | --- | --- |
| Frankreich | In den regulären ISO-Feldern steht `-99`. Die Zuordnung erfolgte über `ADM0_A3 = FRA`. | FR · FRA · 250 |
| Norwegen | In den regulären ISO-Feldern steht `-99`. Die Zuordnung erfolgte über `ADM0_A3 = NOR`. | NO · NOR · 578 |
| Palästina | Der interne Natural-Earth-Code lautet `PSX`. | PS · PSE · 275 |
| Südsudan | Der interne Natural-Earth-Code lautet `SDS`. | SS · SSD · 728 |

Die Datei [world-50m.js](js/data/world-50m.js) speichert die Grenzlinien platzsparend im TopoJSON-Format. Die Karte folgt der vereinfachten Gebietsaufteilung von Natural Earth, auch bei umstrittenen Grenzen. Weitere 47 Flächen einschließlich der Antarktis sind in [map-territories.js](js/data/map-territories.js) erfasst und auswählbar. Die 242 Kartengebiete entsprechen der Aufteilung dieses Datensatzes. Die Karte folgt den [Darstellungsregeln von Natural Earth](https://www.naturalearthdata.com/about/disputed-boundaries-policy/). Die [UN-Liste der Gebiete ohne Selbstregierung](https://www.un.org/sites/un2.un.org/files/quick_guide_un_and_decolonization.pdf) enthält einen Teil dieser Gebiete. Im Lernmodus werden Verwaltungssitze und Hinweise zum Status angezeigt, soweit sie zugeordnet werden konnten. Die Hybrid-Fragen umfassen zusätzlich 33 Gebiete mit unterscheidbaren Flaggen aus derselben SVG-Sammlung. Gebiete ohne geeignete separate Flagge bleiben auf der Karte anklickbar. Chagos wird aufgrund des sich ändernden Status neutral als Archipel bezeichnet. Alle 47 zusätzlichen Markierungspunkte wurden mit D3 innerhalb der jeweiligen Fläche geprüft. Ein Kontinentfilter richtet den Kartenausschnitt auf die Punkte der ausgewählten Region aus.

Der Markierungspunkt zeigt auf das Land und ist kein Hauptstadtstandort. Bei Antigua und Barbuda, Äquatorialguinea, Neuseeland, São Tomé und Príncipe, St. Vincent und den Grenadinen, Trinidad und Tobago sowie Vatikanstadt lag der ursprüngliche Beschriftungspunkt außerhalb der erfassten Fläche. Diese sieben Punkte wurden korrigiert. Für Kiribati wurde eine Insel bei Tarawa gewählt, damit der Punkt im Ozeanien-Ausschnitt bleibt. Nach der Umwandlung wurde bei allen 195 Punkten mit [D3 geoContains](https://d3js.org/d3-geo/math#geoContains) überprüft, dass sie innerhalb des zugehörigen Landes liegen.

Die beiden verwendeten Bibliotheken liegen im Projekt. [D3 7.9.0](https://github.com/d3/d3/tree/v7.9.0) zeichnet die Karte und steuert den [Zoom](https://d3js.org/d3-zoom). [TopoJSON Client 3.1.0](https://github.com/topojson/topojson-client/tree/v3.1.0) wandelt die kompakten Daten für D3 um. Die Lizenztexte liegen bei [D3](js/vendor/d3.txt) und [TopoJSON](js/vendor/topojson.txt).

## Hauptstädte und besondere Fragen

Für zusätzliche Kartengebiete werden Verwaltungssitze angegeben. In Montserrat befindet sich die Regierung in [Brades](https://www.gov.ms/government/non-ministerial-departments/governors-office/sanctions/). Die Verwaltung der französischen Süd- und Antarktisgebiete hat ihren Sitz in [Saint-Pierre auf Réunion](https://taaf.fr/nous-contacter/). Die Regierungsbüros Hongkongs liegen in [Tamar](https://www.1823.gov.hk/en/complaint-channels/departments).

Die Städte wurden anhand der [Ortsdaten von Natural Earth](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_50m_populated_places_simple.geojson) und der [Länderdaten von mledoze und Mitwirkenden](https://github.com/mledoze/countries) zusammengestellt und abgeglichen. Die letztgenannte Datenbank steht unter der [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Die Spielauswahl umfasst 195 Länder. Deutsche und englische Anzeigenamen, zusätzliche Schreibweisen und gezielte Fragen stehen in [capitals-de.js](js/i18n/capitals-de.js) und [capitals-en.js](js/i18n/capitals-en.js). Beide Sprachen funktionieren auch bei der Eingabe.

Die folgende Auswahl zeigt, welche Antwort das Quiz bei mehreren gebräuchlichen Angaben erwartet. Bei einem Wechsel von Hauptstadt oder Regierungssitz müssen die lokalen Daten aktualisiert werden.

| Land | Gesuchte Antwort und Einordnung |
| --- | --- |
| Äquatorialguinea | **Ciudad de la Paz** löste Malabo ab. Das [Dekret vom 2. Januar 2026](https://www.guineaecuatorialpress.com/index.php/noticias/decreto_ley_por_el_que_se_declara_la_ciudad_de_la_paz_djibloho_capital_de_la_republica_de_guinea_ecuatorial) wurde vom Informations- und Presseamt Äquatorialguineas veröffentlicht. |
| Bolivien | **Sucre** ist die [verfassungsmäßige Hauptstadt](https://peacemaker.un.org/sites/default/files/document/files/2022/07/bo2009constitutionsp_0.pdf#page=4). Die Regierung sitzt in La Paz. |
| Eswatini | **Mbabane** ist die Verwaltungshauptstadt. In [Lobamba](https://www.thekingdomofeswatini.com/central-eswatini/) befinden sich das Königshaus und das Parlament. |
| Indonesien | **Jakarta** bleibt vorerst die Lösung. Die formelle Verlegung nach Nusantara erfordert laut [indonesischem Gesetz](https://ikn.go.id/storage/regulasi/law-number-3-2022-english.pdf#page=4) einen Präsidialerlass. Dieser stand [zum Prüfzeitpunkt noch aus](https://www.straitstimes.com/asia/se-asia/indonesias-new-capital-nusantara-faces-fresh-doubts-as-key-financial-agency-scraps-office-plans?ai-allowed=1). |
| Israel und Palästina | Gefragt wird nach der jeweils erklärten oder beanspruchten Hauptstadt. Die UN-Statistik führt [Jerusalem für Israel](https://data.un.org/legacy/en/iso/il.html) und [Ostjerusalem für Palästina](https://data.un.org/legacy/en/iso/ps.html). Der Status Jerusalems ist umstritten. Die [palästinensische Verwaltung sitzt in Ramallah](https://www.palestine-australia.com/assets/2026/Brochure-Country-Profile-2026.pdf#page=1). |
| Naoero | Der Staat hat [keine offizielle Hauptstadt](https://micronesia.un.org/en/about/naoero). Gefragt wird nach dem Regierungsdistrikt **[Yaren](https://data.un.org/legacy/en/iso/nr.html)**. |
| Schweiz | Gefragt wird nach der [Bundesstadt Bern](https://www.aboutswitzerland.eda.admin.ch/de/politisches-system). |
| Sri Lanka | Der gesuchte [Parlamentssitz](https://www.transport.gov.lk/web/images/2026/1_Environment_and_Social_Management_Framework_Volume_1.pdf#page=50) ist **Sri Jayewardenepura Kotte**. Auch „Kotte“ wird angenommen. |
| Südafrika | Gefragt wird nach **Pretoria** als Sitz der Exekutive. Kapstadt und Bloemfontein haben [andere Hauptstadtfunktionen](https://dirco.gov.za/rome/information-on-sa/). |

## Flaggen und Nutzungsangaben

Die 228 SVGs (195 Länder, 33 weitere Gebiete) in `assets/flags/` stammen aus [Accurate country flags von Hampus Borgos und Mitwirkenden](https://github.com/hampusborgos/country-flags/tree/main/svg). [Die Sammlung nennt Wikimedia Commons als Ursprung und bezeichnet die Flaggen als gemeinfrei](https://github.com/hampusborgos/country-flags/blob/main/README.md). GeoMash lädt die Dateien lokal oder von der eigenen Website und erhält die Seitenverhältnisse. Grafiken aus `assets/art/` dienen ausschließlich der Gestaltung.

- **Afghanistan** wird im Quiz mit der schwarz-rot-grünen Trikolore gezeigt. Sie ist bei der [afghanischen UN-Vertretung](https://afghanmission-un.org/wp-content/uploads/2026/03/Final-version-of-AFG-Statement-UNSC-10-December-1.pdf) in Gebrauch. Die De-facto-Regierung im Land nutzt eine [andere, weiße Flagge](https://en.wikipedia.org/wiki/Flag_of_Afghanistan).
- **Honduras** wird in `hn.svg` mit türkisblauen Streifen und Sternen dargestellt. Dafür habe ich den Farbwert der Vorlage geändert. [Die honduranische Regierungszeitung](https://dnh.gob.hn/diario/de-franjas-azules-y-blancas-a-cinco-estrellas-asi-nacio-la-bandera-de-honduras) beschreibt die Rückkehr zu Türkis im Jahr 2022. [Der Kongress meldete im September 2026 einen Vorschlag für einen dunkleren Blauton](https://www.congresonacional.hn/noticias/6ab4834ef02476394afec7bc). Eine endgültige neue Festlegung konnte ich nicht bestätigen. Der gewählte Farbwert ist eine Annäherung.
- **Syrien** trägt die grün-weiß-schwarze Flagge mit drei roten Sternen. [Die UN kündigte das Hissen dieser Flagge im April 2025 an](https://www.un.org/sg/en/content/highlight/2025-04-24.html).
- Bei Bolivien, Costa Rica und Peru zeigt die Sammlung die Variante mit Wappen. Auch Varianten ohne Wappen sind verbreitet.

Die Paare Rumänien und Tschad, Indonesien und Monaco sowie Luxemburg und Niederlande stehen nie gemeinsam in einer Viererauswahl. Bei freier Eingabe gibt die Frage für diese Länder einen zusätzlichen Hinweis.

## Flaggenfusion

Die 46 SVG-Vorlagen in [fusion-art.js](js/fusion-art.js) sind eigene vereinfachte Zeichnungen mit einer einheitlichen Zeichenfläche von 360 mal 240 Einheiten. Farben und Merkmale orientieren sich an den oben genannten Flaggen. Für die Kombination werden die Flächen mit der ausgewählten Farbfolge gefüllt. Das Emblem wird als eigene Form an einer für den jeweiligen Aufbau vorgesehenen Stelle gezeichnet. Für gute Lesbarkeit können sich die Größe und die Farbe des Emblems ändern. Die Auflösung zeigt wieder die regulären Quizflaggen samt ihren ursprünglichen Seitenverhältnissen.

| Rolle bei drei Ländern | Vorlagen |
| --- | --- |
| Aufbau | Bahamas, Jamaika, Botsuana, Laos, Tschechien, Norwegen, Trinidad und Tobago, Vereinigtes Königreich, Südafrika, Seychellen, Panama, USA, Benin |
| Farben | Deutschland, Irland, Estland, Litauen, Gabun, Armenien, Ungarn, Bulgarien, Frankreich, Italien, Kolumbien, Belgien, Niederlande, Madagaskar |
| Emblem | Kanada, Libanon, Indien, Südkorea, China, Brasilien, Neuseeland, Barbados, Marokko, Israel, Argentinien, Nordmazedonien, Türkei, Kambodscha, Kenia, Kasachstan, Angola |

Katar und Griechenland ergänzen die zweiländrigen Grundflaggen. Die 29 möglichen Grundflaggen mit 17 Emblemen ergeben nach zwei Ausschlüssen 491 Rätsel. Die 13 Muster mit 14 Farbpaletten und 17 Emblemen ergeben nach Ausschluss der Kombination Benin und Madagaskar 3.077 Rätsel. Beide Varianten verwenden den erweiterten Katalog.

Die Antworten können aus der gesamten Länder- und Gebietsliste gewählt werden. Bei besonders ähnlichen internationalen Motiven zeigt GeoMash zusätzlich einen Anfangsbuchstaben. Ähnlichkeiten mit historischen, regionalen oder weiteren Landesflaggen sind möglich.

Im aktualisierten Katalog wurden alle 3.568 Bilder auf pixelgleiche Duplikate geprüft und mit den lokalen Flaggen verglichen. Vereinzelt ähneln sich Grundflaggen bei kleinen Emblemen; die Lupe macht diese Details sichtbar.

### Daten für die Hinweise

- Die Kontinente stammen aus der gemeinsamen Länderliste. Der Anfangsbuchstabe folgt dem sichtbaren Ländernamen in der gewählten Sprache.
- Die Einwohnerzahlen in [js/data/fusion.js](js/data/fusion.js) stammen aus dem Weltbankindikator [Population, total](https://data.worldbank.org/indicator/SP.POP.TOTL) für [2024](https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?date=2024&format=json&per_page=400) mit Datenstand vom 16. Dezember 2026. Die Angaben werden auf drei gültige Stellen gerundet und unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) verwendet. Die Seite braucht dazu keine Internetverbindung.
- Die Sprachangaben wurden mit der oben genannten Länderliste abgeglichen. Der Hinweis nennt eine Amts- oder Verwaltungssprache des Landes. Bei mehreren möglichen Sprachen ist es ein Beispiel. Für Kanada ist das Französisch, für [Indien](https://rajbhasha.gov.in/en/web/rajbhasha/bharat-samhita-code-of-india-) Hindi und für [Neuseeland](https://en.tetaurawhiri.govt.nz/legislation) Māori.
- Bei [Botsuana](https://www.gov.bw/about-our-country?page=0) und [Jamaika](https://jis.gov.jm/information/parish-profiles/) wird Englisch angegeben. Für [Tschechien](https://mzv.gov.cz/dublin/en/about_the_czech_republic/basic_facts/) ist es die Verwaltungssprache Tschechisch. Die Bezeichnung Hochchinesisch bezieht sich auf [Putonghua](https://en.moe.gov.cn/Resources/Laws_and_Policies/201506/t20150626_191388.html).

### Wie das Datum das Rätsel bestimmt

Das Spiel zählt die seit dem 1. Januar 1970 vergangenen UTC-Tage. Jeder vierte Tag ist ein Rätsel mit zwei Ländern. An den anderen Tagen sind es drei. Zwei feste Schrittweiten durchlaufen die beiden Listen in einer vorhersehbaren Reihenfolge. Das Datum des Geräts und die Reihenfolge der Vorlagen in der Spielversion bestimmen damit das Tagesrätsel. Sprache, Zeitzone und bisherige Antworten verändern es nicht.
