// Starter dataset. Coordinates are approximate; verify place identifications before treating routes as exact.
const JOURNEYS = [
  {
    id:"abraham", name:"Abraham’s Journey", category:"Patriarchs", eraIndex:0,
    summary:"From Ur and Haran into Canaan, with later travel to Egypt and the Negev.",
    description:"A sequence of journeys associated with Abraham. The route is schematic: the precise path and identification of some ancient sites remain debated.",
    scripture:"Genesis 11:31–12:9; 12:10–20; 13:1–18; 20:1",
    stops:[
      {name:"Ur (traditional identification)",timeLabel:"c. 2000–1800 BC · approximate; chronology debated",eraIndex:0,lat:30.9626,lng:46.1031,ref:"Genesis 11:28–31",detail:"Terah’s family setting out toward Canaan."},
      {name:"Haran",timeLabel:"c. 2000–1800 BC · approximate; chronology debated",eraIndex:0,lat:36.8667,lng:39.0333,ref:"Genesis 11:31–12:5",detail:"Abram’s family stayed here before Abram continued."},
      {name:"Shechem",timeLabel:"c. 2000–1800 BC · approximate; chronology debated",eraIndex:0,lat:32.2167,lng:35.2833,ref:"Genesis 12:6–7",detail:"Abram receives the promise concerning the land."},
      {name:"Bethel / Ai region",timeLabel:"c. 2000–1800 BC · approximate; chronology debated",eraIndex:0,lat:31.93,lng:35.23,ref:"Genesis 12:8; 13:3–4",detail:"Abram pitches his tent and builds an altar."},
      {name:"Egypt (general area)",timeLabel:"c. 2000–1800 BC · approximate; chronology debated",eraIndex:0,lat:30.0444,lng:31.2357,ref:"Genesis 12:10–20",detail:"Abram goes to Egypt during a famine."},
      {name:"Hebron / Mamre",timeLabel:"c. 2000–1800 BC · approximate; chronology debated",eraIndex:0,lat:31.5326,lng:35.0998,ref:"Genesis 13:18",detail:"Abram settles by the oaks of Mamre."}
    ]
  },
  {
    id:"exodus", name:"The Exodus (overview)", category:"Israel", eraIndex:1,
    summary:"Israel’s departure from Egypt and movement toward Sinai.",
    description:"This is a broad overview, not a claim that the exact Exodus route has been conclusively identified. Several proposed locations for the sea crossing and wilderness stations remain disputed.",
    scripture:"Exodus 12–19; Numbers 33:1–15",
    stops:[
      {name:"Rameses (proposed region)",timeLabel:"c. 1446 BC (early-date) or c. 1270 BC (late-date)",eraIndex:1,lat:30.8,lng:31.8,ref:"Exodus 12:37; Numbers 33:3–5",detail:"The Israelites set out from Rameses."},
      {name:"Succoth (site uncertain)",timeLabel:"c. 1446 BC (early-date) or c. 1270 BC (late-date)",eraIndex:1,lat:30.55,lng:32.1,ref:"Exodus 12:37; 13:20",detail:"First named encampment after leaving Rameses."},
      {name:"Wilderness of Etham (region uncertain)",timeLabel:"c. 1446 BC (early-date) or c. 1270 BC (late-date)",eraIndex:1,lat:30.7,lng:32.6,ref:"Exodus 13:20; Numbers 33:6",detail:"The route turns toward the wilderness."},
      {name:"Mount Sinai (traditional Jebel Musa)",timeLabel:"c. 1446 BC (early-date) or c. 1270 BC (late-date)",eraIndex:1,lat:28.5395,lng:33.975,ref:"Exodus 19:1–2; Numbers 33:15",detail:"Traditional location associated with the Sinai encampment."}
    ]
  },

  {
    id:"tabernacle", name:"The Tabernacle’s Journey", category:"Tabernacle", eraIndex:1,
    summary:"From Sinai through Israel’s Jordan crossing and Gilgal to Shiloh, Gibeon, and Solomon’s Temple.",
    description:"This map records places Scripture associates with the Tabernacle or its sanctuary. It is not a verified travel itinerary: the Bible does not narrate every transfer or give the exact route between these places. Nob is included cautiously because Scripture identifies it as a priestly sanctuary but does not explicitly say the Tabernacle stood there. David’s tent in Jerusalem, where the Ark was placed, is distinct from the Tabernacle at Gibeon.",
    scripture:"Exodus 25–40; Joshua 4–5; 18:1; 1 Samuel 21–22; 1 Chronicles 16:39; 21:29; 2 Chronicles 1:3–6; 1 Kings 8:1–4",
    stops:[
      {name:"Mount Sinai",timeLabel:"c. 1446 BC (early-date) or c. 1270 BC (late-date)",eraIndex:1,lat:28.5395,lng:33.975,ref:"Exodus 25:1–9; 40:1–2, 17",detail:"The Tabernacle is made according to the pattern shown to Moses and erected in the wilderness. The traditional Mount Sinai identification is not certain."},
      {name:"Gilgal (Jordan Valley)",timeLabel:"c. 1400 BC (early-date) or c. 1250 BC (late-date); debated",eraIndex:1,lat:31.87,lng:35.46,ref:"Joshua 4:19–20; 5:10–12; 9:6; 10:6–7",detail:"Israel camps at Gilgal after crossing the Jordan, sets up the memorial stones, and celebrates Passover. Joshua also departs from this camp for military action. Scripture does not explicitly say the Tabernacle was erected here, so Gilgal is included as an important wilderness-to-conquest encampment, not a confirmed Tabernacle station. The exact location of biblical Gilgal is debated."},
      {name:"Shiloh",timeLabel:"c. 1200–1050 BC · approximate",eraIndex:2,lat:32.055,lng:35.287,ref:"Joshua 18:1; 1 Samuel 1:3, 24; 3:3",detail:"Israel assembles at Shiloh, where the tent of meeting is set up. Hannah brings Samuel to the house of the LORD there."},
      {name:"Nob",timeLabel:"c. 1050–1010 BC · Saul’s reign (approx.)",eraIndex:3,lat:31.817,lng:35.238,ref:"1 Samuel 21:1–6; 22:11, 19",detail:"Nob is identified as a priestly town and sanctuary where Ahimelech serves holy bread. These passages do not explicitly identify the Tabernacle as being there, so this stop is a qualified possibility, not a confirmed Tabernacle location."},
      {name:"Gibeon",timeLabel:"c. 1000–960 BC · approximate",eraIndex:3,lat:31.848,lng:35.184,ref:"1 Chronicles 16:39–40; 21:29; 2 Chronicles 1:3–6",detail:"Scripture explicitly places the Tabernacle/tent of meeting at the high place in Gibeon. Zadok and the priests minister there while the Ark is in Jerusalem."},
      {name:"Jerusalem — Solomon’s Temple",timeLabel:"c. 960 BC · approximate; traditional chronology",eraIndex:3,lat:31.778,lng:35.235,ref:"1 Kings 8:1–4; 2 Chronicles 5:2–5",detail:"At the Temple dedication, the tent of meeting and its holy furnishings are brought up, along with the Ark. David’s separate tent for the Ark should not be confused with the Tabernacle at Gibeon."}
    ]
  },
  {
    id:"ark", name:"The Ark of the Covenant", category:"Ark", eraIndex:2,
    summary:"Track the Ark’s documented movements from Shiloh through Jerusalem.",
    description:"Important distinction: Scripture records movements of the Ark, but does not give a complete itinerary for the Tabernacle itself. This map follows the Ark where the text identifies locations; it should not be read as the Tabernacle’s route.",
    scripture:"Joshua 18:1; 1 Samuel 4–7; 2 Samuel 6; 1 Kings 8",
    stops:[
      {name:"Shiloh",timeLabel:"c. 1100 BC · approximate",eraIndex:2,lat:32.055,lng:35.287,ref:"Joshua 18:1; 1 Samuel 4:3–4",detail:"The Tabernacle was set up at Shiloh; the Ark was taken from there into battle."},
      {name:"Aphek / Ebenezer area",timeLabel:"c. 1100 BC · approximate",eraIndex:2,lat:32.1,lng:34.93,ref:"1 Samuel 4:1–11",detail:"The Ark is captured by the Philistines after Israel’s defeat."},
      {name:"Ashdod",timeLabel:"c. 1100 BC · approximate",eraIndex:2,lat:31.8,lng:34.65,ref:"1 Samuel 5:1–8",detail:"The Philistines bring the Ark to Ashdod."},
      {name:"Gath",timeLabel:"c. 1100 BC · approximate",eraIndex:2,lat:31.683,lng:34.85,ref:"1 Samuel 5:8–9",detail:"The Ark is sent to Gath."},
      {name:"Ekron",timeLabel:"c. 1100 BC · approximate",eraIndex:2,lat:31.78,lng:34.82,ref:"1 Samuel 5:10–12",detail:"The Ark is sent to Ekron."},
      {name:"Beth-shemesh",timeLabel:"c. 1100 BC · approximate",eraIndex:2,lat:31.75,lng:34.97,ref:"1 Samuel 6:9–20",detail:"The Ark returns to Israel and arrives at Beth-shemesh."},
      {name:"Kiriath-jearim",timeLabel:"Late 11th–c. 960 BC · approximate; traditional chronology",eraIndex:2,lat:31.81,lng:35.11,ref:"1 Samuel 7:1–2",detail:"The Ark is taken to the house of Abinadab."},
      {name:"Jerusalem",timeLabel:"c. 1000 BC onward · approximate",eraIndex:3,lat:31.778,lng:35.235,ref:"2 Samuel 6:1–17; 1 Kings 8:1–11",detail:"David brings the Ark to Jerusalem; Solomon later brings it into the Temple."}
    ]
  },
  {
    id:"paul1", name:"Paul’s First Missionary Journey", category:"New Testament", eraIndex:6,
    summary:"Antioch, Cyprus, and cities of southern Galatia.",
    description:"The journey narrated in Acts 13–14. The route is shown schematically between the principal locations named in the narrative.",
    scripture:"Acts 13:1–14:28",
    stops:[
      {name:"Antioch in Syria",timeLabel:"c. AD 46–48 · approximate",eraIndex:6,lat:36.2,lng:36.16,ref:"Acts 13:1–3",detail:"The church sends Barnabas and Saul."},
      {name:"Salamis, Cyprus",timeLabel:"c. AD 46–48 · approximate",eraIndex:6,lat:35.185,lng:33.9,ref:"Acts 13:4–5",detail:"They proclaim the word in the synagogues."},
      {name:"Paphos, Cyprus",timeLabel:"c. AD 46–48 · approximate",eraIndex:6,lat:34.775,lng:32.425,ref:"Acts 13:6–12",detail:"They encounter the proconsul and Elymas."},
      {name:"Perga",timeLabel:"c. AD 46–48 · approximate",eraIndex:6,lat:36.96,lng:30.85,ref:"Acts 13:13; 14:25",detail:"They arrive in Pamphylia."},
      {name:"Pisidian Antioch",timeLabel:"c. AD 46–48 · approximate",eraIndex:6,lat:38.3,lng:31.18,ref:"Acts 13:14–52",detail:"Paul preaches in the synagogue."},
      {name:"Iconium",timeLabel:"c. AD 46–48 · approximate",eraIndex:6,lat:37.87,lng:32.49,ref:"Acts 14:1–7",detail:"They preach and face opposition."},
      {name:"Lystra",timeLabel:"c. AD 46–48 · approximate",eraIndex:6,lat:37.58,lng:32.45,ref:"Acts 14:8–20",detail:"Paul heals a man and is later stoned."},
      {name:"Derbe",timeLabel:"c. AD 46–48 · approximate",eraIndex:6,lat:37.35,lng:33.27,ref:"Acts 14:20–21",detail:"They preach the gospel and make many disciples."}
    ]
  }
];
