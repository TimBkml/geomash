// Geografische Namen der zusätzlichen Kartengebiete in beiden Sprachen.
(() => {
  const entries = [
    ["MNP","Nördliche Marianen","Northern Mariana Islands"],["VIR","Amerikanische Jungferninseln","US Virgin Islands"],
    ["GUM","Guam","Guam"],["ASM","Amerikanisch-Samoa","American Samoa"],["PRI","Puerto Rico","Puerto Rico"],
    ["SGS","Südgeorgien und die Südlichen Sandwichinseln","South Georgia and the South Sandwich Islands"],
    ["IOT","Chagos-Archipel","Chagos Archipelago"],["SHN","St. Helena, Ascension und Tristan da Cunha","Saint Helena, Ascension and Tristan da Cunha"],
    ["PCN","Pitcairninseln","Pitcairn Islands"],["AIA","Anguilla","Anguilla"],["FLK","Falklandinseln","Falkland Islands"],
    ["CYM","Kaimaninseln","Cayman Islands"],["BMU","Bermuda","Bermuda"],["VGB","Britische Jungferninseln","British Virgin Islands"],
    ["TCA","Turks- und Caicosinseln","Turks and Caicos Islands"],["MSR","Montserrat","Montserrat"],
    ["JEY","Jersey","Jersey"],["GGY","Guernsey","Guernsey"],["IMN","Isle of Man","Isle of Man"],
    ["TWN","Taiwan","Taiwan"],["SOL","Somaliland","Somaliland"],["NIU","Niue","Niue"],["COK","Cookinseln","Cook Islands"],
    ["ABW","Aruba","Aruba"],["CUW","Curaçao","Curaçao"],["SAH","Westsahara","Western Sahara"],["KOS","Kosovo","Kosovo"],
    ["SPM","Saint-Pierre und Miquelon","Saint Pierre and Miquelon"],["WLF","Wallis und Futuna","Wallis and Futuna"],
    ["MAF","Saint-Martin","Saint Martin"],["BLM","Saint-Barthélemy","Saint Barthélemy"],["PYF","Französisch-Polynesien","French Polynesia"],
    ["NCL","Neukaledonien","New Caledonia"],["ATF","Französische Süd- und Antarktisgebiete","French Southern and Antarctic Lands"],
    ["ALD","Åland","Åland Islands"],["GRL","Grönland","Greenland"],["FRO","Färöer","Faroe Islands"],
    ["CYN","Nordzypern","Northern Cyprus"],["MAC","Macau","Macao"],["HKG","Hongkong","Hong Kong"],
    ["IOA","Australische Gebiete im Indischen Ozean","Australian Indian Ocean Territories"],
    ["HMD","Heard und McDonaldinseln","Heard and McDonald Islands"],["NFK","Norfolkinsel","Norfolk Island"],
    ["ATC","Ashmore- und Cartierinseln","Ashmore and Cartier Islands"],["KAS","Siachengletscher","Siachen Glacier"],
    ["ATA","Antarktika","Antarctica"],["SXM","Sint Maarten","Sint Maarten"]
  ];
  for (const [id,de,en] of entries) {
    geoQuiz.languages.de.countries["-"+id] = de;
    geoQuiz.languages.en.countries["-"+id] = en;
  }
  Object.assign(geoQuiz.languages.de.aliases, {"-GRL":["Groenland"],"-ATA":["Antarktis"],"-SHN":["St Helena","Saint Helena"],"-FLK":["Malwinen","Malvinas"],"-ALD":["Aland"],"-IOT":["Chagosinseln","Chagos"],"-MAC":["Macao"]});
  Object.assign(geoQuiz.languages.en.aliases, {"-FLK":["Malvinas"],"-SHN":["St Helena","Saint Helena"],"-VIR":["USVI"],"-VGB":["BVI"],"-MAC":["Macau"],"-IOT":["Chagos"],"-GRL":["Greenland"]});
  for (const item of geoQuiz.mapTerritories) {
    if(item.seatDe) geoQuiz.languages.de.capitalsById[item.id] = item.seatDe;
    if(item.seatEn) geoQuiz.languages.en.capitalsById[item.id] = item.seatEn;
  }
  geoQuiz.languages.de.regions.an="Antarktis";
  geoQuiz.languages.en.regions.an="Antarctica";
  Object.assign(geoQuiz.languages.de.geo,{seat:"Verwaltungssitz",none:"–",territory:"Gebiet in der Natural-Earth-Karte.",disputed:"Gebiet mit umstrittenem oder unterschiedlich anerkanntem Status. Die Darstellung folgt Natural Earth.",associated:"Selbstverwalteter Staat in freier Assoziation mit Neuseeland.",antarctica:"Antarktika ist ein Kontinent ohne eigene Hauptstadt oder allgemein anerkannte Nationalflagge."});
  Object.assign(geoQuiz.languages.en.geo,{seat:"Administrative centre",none:"–",territory:"Territory shown in the Natural Earth map.",disputed:"Territory with disputed status or varying recognition. Boundaries follow Natural Earth.",associated:"Self-governing state in free association with New Zealand.",antarctica:"Antarctica is a continent without its own capital or a universally recognised national flag."});
})();
