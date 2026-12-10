/*
  Curated notes for each public GitHub repo.
  The live GitHub API fills in language, last push and any repo not listed here;
  this list is also the offline fallback (snapshot taken 10 Dec 2026).

  Fields: name, title, category, blurb, language, pushed (YYYY-MM-DD), hasPages
  Categories: web · client · ai · security · chat · fun · tools
  To hide a repo, add it to HIDDEN_REPOS.
*/
window.HIDDEN_REPOS = ["hadhihavath", "portfolio"];

window.REPO_NOTES = [
  ["salonbook",           "SalonBook",            "web",      "Salon appointment booking and management app.",                                                   "TypeScript", "2026-12-02", false],
  ["portfolio",           "Portfolio v1",         "web",      "My previous portfolio, with an in-browser terminal and CTF easter egg.",                          "HTML",       "2026-11-25", true],
  ["ratetrackernew",      "RateTracker — next",   "web",      "Next version of ratetracker.in: a price-comparison platform for Indian e-commerce.",              "TypeScript", "2026-11-10", true],
  ["ajnas",               "YouTube Splitter",     "client",   "Custom tool for a client: download a video and slice it into clips, chapters or equal parts.",    "JavaScript", "2026-09-24", true],
  ["ceemmadaneeyam",      "CEEM Madaneeyam",      "client",   "Web presence for CEEM Madaneeyam's organisational services.",                                     "JavaScript", "2026-08-08", true],
  ["madaneeyam",          "Madaneeyam",           "client",   "Community information portal and resource hub.",                                                  "HTML",       "2026-07-15", true],
  ["aswindas",            "Aswin Das",            "client",   "Portfolio site for a digital marketer — React 19, Vite and Tailwind v4.",                         "TypeScript", "2026-07-09", true],
  ["qtrendz",             "QTrendz",              "web",      "E-commerce storefront with product catalogue, cart state and checkout flow.",                     "TypeScript", "2026-07-02", true],
  ["havchat",             "HavChat",              "chat",     "Real-time messaging app with live message feeds.",                                                "JavaScript", "2026-06-30", true],
  ["indexmarks",          "IndexMarks",           "tools",    "Bookmark index and organised resource navigator.",                                                "HTML",       "2026-05-30", true],
  ["numberformat",        "NumberFormat",         "tools",    "Number notation and currency formatting utility.",                                                "HTML",       "2026-05-26", true],
  ["index",               "Index",                "tools",    "Clean web directory and landing portal.",                                                         "HTML",       "2026-05-26", true],
  ["pediatric",           "Pediatric Calc",       "tools",    "Reference calculator for paediatric dosage calculations.",                                        "HTML",       "2026-05-05", true],
  ["ocr",                 "OCR",                  "ai",       "Optical character recognition that runs entirely in the browser.",                                "HTML",       "2026-04-30", true],
  ["ainus",               "Ainus",                "web",      "PHP and MySQL backend with a data management interface.",                                         "PHP",        "2026-04-15", true],
  ["perunnal",            "Perunnal",             "fun",      "Festive countdown with celebration effects.",                                                     "HTML",       "2026-03-05", true],
  ["phonepe",             "UPI Pay UI",           "web",      "Interactive simulation of a UPI payment flow.",                                                   "HTML",       "2026-02-25", true],
  ["face",                "Face",                 "ai",       "Real-time webcam face detection and landmark tracking.",                                          "HTML",       "2026-02-25", true],
  ["okhota-mobile",       "Okhota Mobile",        "fun",      "Touch-first mobile build of the Okhota browser game.",                                            "HTML",       "2026-02-24", true],
  ["o-hunt",              "O-Hunt",               "fun",      "Scavenger-hunt game with time trials and clue checkpoints.",                                      "HTML",       "2026-02-23", true],
  ["afk",                 "AFK",                  "tools",    "Idle detection and session-inactivity dashboard.",                                                "HTML",       "2026-02-07", true],
  ["emojicrypt",          "EmojiCrypt",           "security", "Playful visual cryptography — encrypted strings rendered as emoji sequences.",                     "HTML",       "2026-02-06", true],
  ["okhota",              "Okhota",               "fun",      "Evasion and target-acquisition browser mini-game.",                                               "HTML",       "2026-01-27", true],
  ["loc",                 "Loc",                  "tools",    "Geolocation mapping and distance estimation.",                                                    "HTML",       "2026-01-20", true],
  ["wifi-security-check", "Wi-Fi Security Check", "security", "Client-side Wi-Fi security analyser and connection safety checker.",                              "HTML",       "2026-01-13", true],
  ["boutique_book",       "Boutique Book",        "web",      "Appointments, client records and order tracking for boutiques.",                                  "HTML",       "2026-01-10", true],
  ["strangerchat",        "StrangerChat",         "chat",     "Anonymous one-to-one real-time chat with ephemeral rooms.",                                       "HTML",       "2026-01-08", true]
];
