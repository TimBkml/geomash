// Zusätzliche Gebiete im Natural-Earth-Datensatz. Kennungen entsprechen den Kartenobjekten.
// flag bezeichnet eine lokal vorhandene, für dieses Gebiet unterscheidbare Flagge.
geoQuiz.mapTerritories = [
  ["-MNP","oc","mp","Saipan","Saipan"],
  ["-VIR","na","vi","Charlotte Amalie","Charlotte Amalie"],
  ["-GUM","oc","gu","Hagåtña","Hagåtña"],
  ["-ASM","oc","as","Pago Pago","Pago Pago"],
  ["-PRI","na","pr","San Juan","San Juan"],
  ["-SGS","sa","gs","King Edward Point","King Edward Point"],
  ["-IOT","as",null,"Diego Garcia","Diego Garcia","disputed"],
  ["-SHN","af",null,"Jamestown","Jamestown"],
  ["-PCN","oc","pn","Adamstown","Adamstown"],
  ["-AIA","na","ai","The Valley","The Valley"],
  ["-FLK","sa","fk","Stanley","Stanley","disputed"],
  ["-CYM","na","ky","George Town","George Town"],
  ["-BMU","na","bm","Hamilton","Hamilton"],
  ["-VGB","na","vg","Road Town","Road Town"],
  ["-TCA","na","tc","Cockburn Town","Cockburn Town"],
  ["-MSR","na","ms","Brades","Brades"],
  ["-JEY","eu","je","Saint Helier","Saint Helier"],
  ["-GGY","eu","gg","Saint Peter Port","Saint Peter Port"],
  ["-IMN","eu","im","Douglas","Douglas"],
  ["-TWN","as","tw","Taipeh","Taipei","disputed"],
  ["-SOL","af",null,"Hargeisa","Hargeisa","disputed"],
  ["-NIU","oc","nu","Alofi","Alofi","associated"],
  ["-COK","oc","ck","Avarua","Avarua","associated"],
  ["-ABW","na","aw","Oranjestad","Oranjestad"],
  ["-CUW","na","cw","Willemstad","Willemstad"],
  ["-SAH","af",null,null,null,"disputed"],
  ["-KOS","eu","xk","Pristina","Pristina","disputed"],
  ["-SPM","na",null,"Saint-Pierre","Saint-Pierre"],
  ["-WLF","oc","wf","Mata-Utu","Mata-Utu"],
  ["-MAF","na",null,"Marigot","Marigot"],
  ["-BLM","na",null,"Gustavia","Gustavia"],
  ["-PYF","oc","pf","Papeete","Papeete"],
  ["-NCL","oc",null,"Nouméa","Nouméa"],
  ["-ATF","af","tf","Saint-Pierre (Réunion)","Saint-Pierre (Réunion)"],
  ["-ALD","eu","ax","Mariehamn","Mariehamn"],
  ["-GRL","na","gl","Nuuk","Nuuk"],
  ["-FRO","eu","fo","Tórshavn","Tórshavn"],
  ["-CYN","as",null,"Nord-Nikosia","North Nicosia","disputed"],
  ["-MAC","as","mo","Macau","Macao"],
  ["-HKG","as","hk","Tamar, Hongkong","Tamar, Hong Kong"],
  ["-IOA","as",null,null,null],
  ["-HMD","an",null,null,null],
  ["-NFK","oc","nf","Kingston","Kingston"],
  ["-ATC","oc",null,null,null],
  ["-KAS","as",null,null,null,"disputed"],
  ["-ATA","an",null,null,null,"antarctica"],
  ["-SXM","na","sx","Philipsburg","Philipsburg"]
].map(([id,continent,flag,seatDe,seatEn,status="territory"]) => ({id,continent,flag,seatDe,seatEn,status}));

// Geprüfte Punkte innerhalb der zugehörigen Natural-Earth-Flächen.
geoQuiz.territoryPoints = {
  "-MNP": [
    145.734397,
    15.188188
  ],
  "-VIR": [
    -64.779172,
    17.746706
  ],
  "-GUM": [
    144.703614,
    13.354173
  ],
  "-ASM": [
    -170.747153,
    -14.32671
  ],
  "-PRI": [
    -66.481065,
    18.234668
  ],
  "-SGS": [
    -36.69415,
    -54.36426
  ],
  "-IOT": [
    72.3513,
    -7.26345
  ],
  "-SHN": [
    -5.71262,
    -15.950487
  ],
  "-PCN": [
    -128.317536,
    -24.364576
  ],
  "-AIA": [
    -63.026361,
    18.242979
  ],
  "-FLK": [
    -58.738602,
    -51.608913
  ],
  "-CYM": [
    -81.24055,
    19.319862
  ],
  "-BMU": [
    -64.763573,
    32.296592
  ],
  "-VGB": [
    -64.63661,
    18.426606
  ],
  "-TCA": [
    -71.752704,
    21.81663
  ],
  "-MSR": [
    -62.188252,
    16.73717
  ],
  "-JEY": [
    -2.090146,
    49.220808
  ],
  "-GGY": [
    -2.561736,
    49.463533
  ],
  "-IMN": [
    -4.530069,
    54.220833
  ],
  "-TWN": [
    120.868204,
    23.652408
  ],
  "-SOL": [
    46.731595,
    9.443889
  ],
  "-NIU": [
    -169.862565,
    -19.045956
  ],
  "-COK": [
    -159.785675,
    -21.215993
  ],
  "-ABW": [
    -69.972795,
    12.5174
  ],
  "-CUW": [
    -68.920578,
    12.145039
  ],
  "-SAH": [
    -12.630304,
    23.967592
  ],
  "-KOS": [
    20.860719,
    42.593587
  ],
  "-SPM": [
    -56.332352,
    47.040344
  ],
  "-WLF": [
    -178.137436,
    -14.286415
  ],
  "-MAF": [
    -63.049399,
    18.081302
  ],
  "-BLM": [
    -62.833193,
    17.901987
  ],
  "-PYF": [
    -149.46157,
    -17.628081
  ],
  "-NCL": [
    165.084004,
    -21.064697
  ],
  "-ATF": [
    69.122136,
    -49.303721
  ],
  "-ALD": [
    19.869671,
    60.156467
  ],
  "-GRL": [
    -39.335251,
    74.319387
  ],
  "-FRO": [
    -7.058429,
    62.185604
  ],
  "-CYN": [
    33.692434,
    35.216071
  ],
  "-MAC": [
    113.50927,
    22.22311
  ],
  "-HKG": [
    114.097769,
    22.448829
  ],
  "-IOA": [
    105.67259,
    -10.490789
  ],
  "-HMD": [
    73.50521,
    -53.103462
  ],
  "-NFK": [
    167.954531,
    -29.033042
  ],
  "-ATC": [
    123.586368,
    -12.432571
  ],
  "-KAS": [
    77.129553,
    35.340606
  ],
  "-ATA": [
    35.885455,
    -79.843222
  ],
  "-SXM": [
    -63.070133,
    18.04088
  ]
};
