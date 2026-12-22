/* Treść gry. Wszystkie fakty oparte na źródłach instytucjonalnych,
   linkowanych przy każdym elemencie. Data sprawdzenia: 22.12.2026. */

window.WIGILIA = window.WIGILIA || {};

/* ---------- ŹRÓDŁA ---------- */
window.WIGILIA.sources = {
  mkidnStoly: {
    label: "Ministerstwo Kultury i Dziedzictwa Narodowego – „Polskie Stoły Wigilijne”",
    url: "https://www.gov.pl/web/kultura/polskie-stoly-wigilijne--wyjatkowa-wystawa-w-muzeum-palacu-krola-jana-iii-w-wilanowie",
  },
  mkidnUnesco: {
    label: "Ministerstwo Kultury i Dziedzictwa Narodowego – Wigilia na liście UNESCO",
    url: "https://www.gov.pl/web/kultura/wigilia-wpisana-na-liste-niematerialnego-dziedzictwa-unesco",
  },
  mkidnKrajowa: {
    label: "Ministerstwo Kultury i Dziedzictwa Narodowego – wpis na Krajową listę",
    url: "https://www.gov.pl/web/kultura/nowy-wpis-na-krajowej-liscie-niematerialnego-dziedzictwa-kulturowego",
  },
  msz: {
    label: "Ministerstwo Spraw Zagranicznych – Christmas Eve on the UNESCO list",
    url: "https://www.gov.pl/web/diplomacy/christmas-eve-celebrations-st-barbaras-day-and-pastoral-traditions-on-unescos-intangible-cultural-heritage-list",
  },
  nidSwieta: {
    label: "Narodowy Instytut Dziedzictwa – Niematerialne dziedzictwo Świąt Bożego Narodzenia",
    url: "https://nid.pl/2024/12/20/niematerialne-dziedzictwo-swiat-bozego-narodzenia/",
  },
  nidWigilia: {
    label: "Narodowy Instytut Dziedzictwa – Tradycje Wigilii Bożego Narodzenia w Polsce (wpis 108)",
    url: "https://niematerialne.nid.pl/zjawisko/108-wigilia-bozego-narodzenia/",
  },
  nidCertyfikaty: {
    label: "Narodowy Instytut Dziedzictwa – certyfikaty UNESCO w Wilanowie",
    url: "https://nid.pl/2026/12/15/certyfikaty-unesco-wilanow/",
  },
  mrIRW: {
    label: "Ministerstwo Rolnictwa i Rozwoju Wsi – Potrawy i tradycje bożonarodzeniowe",
    url: "https://www.gov.pl/web/rolnictwo/potrawy-i-tradycje-bozonarodzeniowych",
  },
  mrOpolskie: {
    label: "Ministerstwo Rolnictwa i Rozwoju Wsi – woj. opolskie, potrawy wigilijne",
    url: "https://www.gov.pl/web/rolnictwo/woj-opolskie1",
  },
  mrMolcka: {
    label: "Ministerstwo Rolnictwa i Rozwoju Wsi – Mołcka, potrawa wigilijna",
    url: "https://www.gov.pl/web/rolnictwo/molcka-potrawa-wigilijna",
  },
  mrSlaskie: {
    label: "Ministerstwo Rolnictwa i Rozwoju Wsi – woj. śląskie, potrawy wigilijne",
    url: "https://www.gov.pl/web/rolnictwo/woj-slaskie1",
  },
  mrMazowieckie: {
    label: "Ministerstwo Rolnictwa i Rozwoju Wsi – woj. mazowieckie, potrawy wigilijne",
    url: "https://www.gov.pl/web/rolnictwo/woj-mazowieckie1",
  },
  mrWielkopolskie: {
    label: "Ministerstwo Rolnictwa i Rozwoju Wsi – woj. wielkopolskie, potrawy wigilijne",
    url: "https://www.gov.pl/web/rolnictwo/woj-wielkopolskie1",
  },
  mrLubelskie: {
    label: "Ministerstwo Rolnictwa i Rozwoju Wsi – woj. lubelskie, potrawy wigilijne",
    url: "https://www.gov.pl/web/rolnictwo/woj-lubelskie1",
  },
  mrZachodniopomorskie: {
    label: "Ministerstwo Rolnictwa i Rozwoju Wsi – woj. zachodniopomorskie, potrawy wigilijne",
    url: "https://www.gov.pl/web/rolnictwo/woj-zachodniopomorskie1",
  },
  mrBarszczGrzybowy: {
    label: "Ministerstwo Rolnictwa i Rozwoju Wsi – Barszcz czerwony czysty na wywarze grzybowym",
    url: "https://www.gov.pl/web/rolnictwo/barszcz-czerwony-czysty-na-wywarze-grzybowym",
  },
  mrBarszczKrakowski: {
    label: "Ministerstwo Rolnictwa i Rozwoju Wsi – Barszcz czerwony krakowski",
    url: "https://www.gov.pl/web/rolnictwo/barszcz-czerwony-krakowski",
  },
  mrBoszcz: {
    label: "Ministerstwo Rolnictwa i Rozwoju Wsi – Boszcz na zakwasie",
    url: "https://www.gov.pl/web/rolnictwo/boszcz-na-zakwasie",
  },
  mrZakwas: {
    label: "Ministerstwo Rolnictwa i Rozwoju Wsi – Zakwas buraczany z Dębna",
    url: "https://www.gov.pl/web/rolnictwo/zakwas-buraczany-z-debna",
  },
  mrLPT: {
    label: "Ministerstwo Rolnictwa i Rozwoju Wsi – Lista produktów tradycyjnych",
    url: "https://www.gov.pl/web/rolnictwo/lista-produktow-tradycyjnych2",
  },
  dziejeKielce: {
    label: "dzieje.pl (Muzeum Historii Polski) – Dawne wigilijne potrawy mieszkańców wsi świętokrzyskiej",
    url: "https://dzieje.pl/dziedzictwo-kulturowe/dawne-wigilijne-potrawy-mieszkancow-wsi-swietokrzyskiej",
  },
  ethnoKutia: {
    label: "Państwowe Muzeum Etnograficzne w Warszawie – Kutia",
    url: "https://ethnomuseum.pl/kutia/",
  },
  etnoTorun: {
    label: "Muzeum Etnograficzne w Toruniu – Wigilia w Polsce niematerialnym dziedzictwem",
    url: "https://etnomuzeum.pl/aktualnosci/wigilia-w-polsce-niematerialnym-dziedzictwem/",
  },
  cultureWigilie: {
    label: "Culture.pl – Polskie Wigilie dawniej i dziś",
    url: "https://culture.pl/pl/artykul/polskie-wigilie-dawniej-i-dzis",
  },
  cultureZwyczaje: {
    label: "Culture.pl – 5 zwyczajów świątecznych, o których (być może) nie słyszeliście",
    url: "https://culture.pl/pl/artykul/5-zwyczajow-swiatecznych-o-ktorych-byc-moze-nie-slyszeliscie",
  },
  malopolska: {
    label: "Małopolska – „Na dobrą wróżbę” (materiał z Muzeum Etnograficznym w Krakowie)",
    url: "https://www.malopolska.pl/malopolskauskrzydla/na-dobra-wrozbe",
  },
  unescoSzopka: {
    label: "UNESCO – Nativity scene (szopka) tradition in Krakow",
    url: "https://ich.unesco.org/en/RL/nativity-scene-szopka-tradition-in-krakow-01362",
  },
  krakowSzopka: {
    label: "krakow.pl – Krakowskie szopkarstwo z certyfikatem UNESCO",
    url: "https://www.krakow.pl/aktualnosci/230278,33,komunikat,krakowskie_szopkarstwo_z_certyfikatem_unesco.html",
  },
  unescoBookPl: {
    label: "Litewska Komisja Narodowa ds. UNESCO – Traditional Christmas Eve Dishes in Lithuania, Poland, and Ukraine (PDF)",
    url: "https://unesco.lt/wp-content/uploads/2026/11/Galutinis-Christmas-Eve-Dishes-in-Lithuania_Poland_Ukraine.pdf",
  },
  unescoBookPage: {
    label: "Litewska Komisja Narodowa ds. UNESCO – strona publikacji",
    url: "https://unesco.lt/leidiniai/traditional-christmas-eve-dishes-in-lithuania-poland-and-ukraine/",
  },
  nfzEbook: {
    label: "Narodowy Fundusz Zdrowia – e-book „Świąteczne smaki” (PDF)",
    url: "https://diety.nfz.gov.pl/images/ebooki/zdrowe_swiateczne_przepisy.pdf",
  },
  swedenLucia: {
    label: "sweden.se – The Lucia tradition",
    url: "https://sweden.se/culture/celebrations/lucia-in-sweden",
  },
  swedenFood: {
    label: "sweden.se – Saffron buns and gingerbread biscuits",
    url: "https://sweden.se/culture/food/saffron-buns-and-gingerbread-biscuits",
  },
  italiaBefana: {
    label: "italia.it – Epiphany in Italy: Befana meaning and traditions",
    url: "https://www.italia.it/en/italy/things-to-do/epiphany-in-italy-befana-meaning-and-traditions",
  },
  mexicoPosadas: {
    label: "Secretaría de Cultura (Meksyk) – „Y tú, ¿cómo celebras las posadas?”",
    url: "https://www.gob.mx/cultura/articulos/y-tu-como-celebras-las-posadas",
  },
  mexicoConanp: {
    label: "Gobierno de México (CONANP) – Las posadas, tradición navideña",
    url: "https://www.gob.mx/conanp/articulos/las-posadas-tradicion-navidena",
  },
  papUnesco: {
    label: "PAP – Poland’s Christmas Eve traditions added to UNESCO list",
    url: "https://www.pap.pl/en/news/polands-christmas-eve-traditions-added-unesco-cultural-heritage-list",
  },
  bbcUnesco: {
    label: "BBC Newsround – Traditions from around the world recognised by Unesco",
    url: "https://www.bbc.com/newsround/articles/cxe89g7n69e4o",
  },
  nidLista: {
    label: "Narodowy Instytut Dziedzictwa – Krajowa lista niematerialnego dziedzictwa kulturowego",
    url: "https://niematerialne.nid.pl/krajowa-lista-niematerialnego-dziedzictwa-kulturowego/",
  },
  nidWystawa: {
    label: "Narodowy Instytut Dziedzictwa – wystawa „W oczekiwaniu na pierwszą gwiazdkę”",
    url: "https://nid.pl/2026/12/02/wystawa-wigilia-2/",
  },
  mkidnWystawa: {
    label: "Ministerstwo Kultury i Dziedzictwa Narodowego – wystawa „W oczekiwaniu na pierwszą gwiazdkę”",
    url: "https://www.gov.pl/web/kultura/w-oczekiwaniu-na-pierwsza-gwiazdke",
  },
  naukaKielce: {
    label: "Nauka w Polsce (PAP) – Etnograf: Wigilia to kwintesencja polskości",
    url: "https://naukawpolsce.pl/aktualnosci/news,378686,etnograf-wigilia-kwintesencja-polskosci.html",
  },
  powiatPoznan: {
    label: "Powiat poznański – Wigilijne potrawy z ryb",
    url: "https://powiat.poznan.pl/wigilijne-potrawy-z-ryb/",
  },
  redditPolska: {
    label: "Reddit – r/Polska",
    url: "https://www.reddit.com/r/Polska/",
  },
  redditFood: {
    label: "Reddit – r/AskFoodHistorians",
    url: "https://www.reddit.com/r/AskFoodHistorians/",
  },
  redditBaking: {
    label: "Reddit – r/Baking",
    url: "https://www.reddit.com/r/Baking/",
  },
};

/* ---------- TRYB: QUIZ ---------- */
window.WIGILIA.quiz = [
  {
    q: "Kiedy tradycje wigilijne Polski, Litwy i Ukrainy wpisano na Listę Reprezentatywną UNESCO?",
    a: ["1 grudnia 2026 r.", "24 grudnia 2018 r.", "6 stycznia 2024 r."],
    correct: 0,
    why: "Wspólny wniosek trzech krajów wpisano 1 grudnia 2026 r. Decyzja komitetu zapadła podczas sesji w Xiamen (30 listopada – 5 grudnia 2026).",
    src: "msz",
  },
  {
    q: "Które potrawy ministerstwo kultury wymienia jako wspólne dla stołów Polski, Litwy i Ukrainy?",
    a: ["Kutia, kisiel, barszcz oraz dania z karpia i śledzia", "Bigos, żurek i pierogi z mięsem", "Sernik, makowiec i kompot z rabarbaru"],
    correct: 0,
    why: "W komunikacie o wpisie UNESCO wskazano kutię, kisiel, barszcz i dania z karpia oraz śledzia jako przykłady potraw wspólnych.",
    src: "mkidnUnesco",
  },
  {
    q: "Co na Kurpiach wieszano pod sufitem podczas świąt?",
    a: ["Kierec", "Lemiesz", "Wieniec z opłatka"],
    correct: 0,
    why: "Na Kurpiach pod sufitem wieszano kierec, a na święta pieczono byśki i nowe latka – figurki z ciasta.",
    src: "mkidnStoly",
  },
  {
    q: "Jak na Mazowszu symbolicznie zapewniano, że chleb nie opuści domu?",
    a: ["Pod ławą kładziono lemiesz, a nogi ławy obwiązywano łańcuchem", "Wieszano u powały snop zboża", "Stawiano w kącie misę z kutią"],
    correct: 0,
    why: "Opis wystawy „Polskie Stoły Wigilijne” podaje lemiesz pod ławą i łańcuch na jej nogach.",
    src: "mkidnStoly",
  },
  {
    q: "Kiedy prawosławni na Podlasiu obchodzili Wigilię zgodnie z kalendarzem juliańskim?",
    a: ["6 stycznia", "24 grudnia", "25 grudnia"],
    correct: 0,
    why: "Katolicy zasiadali do wieczerzy 24 grudnia, a prawosławni – 6 stycznia, w dniu zamykającym wystawę w Wilanowie.",
    src: "mkidnStoly",
  },
  {
    q: "Ile muzeów i skansenów przygotowało stoły na wystawę „Polskie Stoły Wigilijne”?",
    a: ["Siedem", "Dwanascie", "Trzy"],
    correct: 0,
    why: "Ekspozycję przygotowało siedem muzeów etnograficznych i skansenów – od Kurpiów po Karkonosze.",
    src: "mkidnStoly",
  },
  {
    q: "Kiedy prawdopodobnie ukształtował się zwyczaj dwunastu potraw wigilijnych?",
    a: ["Na przełomie XIX i XX wieku", "W średniowieczu", "W latach 60. XX wieku"],
    correct: 0,
    why: "Culture.pl zwraca uwagę, że zwyczaj dwunastu potraw ukształtował się prawdopodobnie na przełomie XIX i XX wieku.",
    src: "cultureWigilie",
  },
  {
    q: "Jakie liczby potraw pojawiały się w starszych przekazach ludowych?",
    a: ["Pięć, siedem lub dziewięć", "Zawsze dwanaście", "Dwa lub trzy"],
    correct: 0,
    why: "Materiał Małopolski, przygotowany z udziałem Muzeum Etnograficznego w Krakowie, przypomina o nieparzystych liczbach potraw i późnym pochodzeniu dwunastki.",
    src: "malopolska",
  },
  {
    q: "Co dawniej na wsi świętokrzyskiej najczęściej zastępowało karpia?",
    a: ["Solony śledź", "Sandacz", "Łosoś"],
    correct: 0,
    why: "Etnograf z Muzeum Wsi Kieleckiej przypomina, że karp gościł raczej na stołach zamożnych, a na chłopskim stole bywał śledź.",
    src: "dziejeKielce",
  },
  {
    q: "Czego według wielu przekazów nie jedzono w wigilię na wsi świętokrzyskiej?",
    a: ["Ziemniaków", "Maku", "Kapusty"],
    correct: 0,
    why: "Ziemniaki kojarzono z chorobami skóry i według wielu przekazów pomijano je w wigilijnym menu.",
    src: "dziejeKielce",
  },
  {
    q: "Czym był „siemieniec” opisywany przez etnografa z Muzeum Wsi Kieleckiej?",
    a: ["Zupą z siemienia lnianego z kaszą jęczmienną", "Pierogiem z kapustą", "Napojem z maku"],
    correct: 0,
    why: "Siemię rozcierano w makutrze, zalewano mlekiem i wodą, dodawano kaszę jęczmienną i podawano na gorąco.",
    src: "dziejeKielce",
  },
  {
    q: "Z czego przygotowuje się tradycyjną kutię?",
    a: ["Z ziarna (najczęściej pszenicy), maku i miodu", "Z ryżu, mięsa i cebuli", "Z kaszy gryczanej i grzybów"],
    correct: 0,
    why: "Państwowe Muzeum Etnograficzne opisuje kutię jako słodką mieszankę ziaren, maku i miodu, dziś z bakaliami.",
    src: "ethnoKutia",
  },
  {
    q: "Z jakim zjawiskiem astronomicznym Muzeum Etnograficzne wiąże genezę kutii?",
    a: ["Z przesileniem zimowym", "Z zaćmieniem Słońca", "Z pełnią księżyca w Adwencie"],
    correct: 0,
    why: "Muzeum wskazuje na związek potrawy z przesileniem zimowym i symboliką ziarna oraz maku.",
    src: "ethnoKutia",
  },
  {
    q: "Czym są makówki, potrawa z Opolskiego?",
    a: ["Bułkami moczanymi w słodkim mleku z miodem i tartym makiem", "Kluskami z kapustą", "Rodzajem piernika"],
    correct: 0,
    why: "Ministerstwo Rolnictwa opisuje makówki jako bułki moczone w słodkim mleku wymieszanym z miodem i tartym makiem.",
    src: "mrOpolskie",
  },
  {
    q: "Które potrawy ministerstwo wymienia dla województwa opolskiego?",
    a: ["Makówki, siemieniotkę i mołckę", "Żurek, bigos i pierogi z mięsem", "Karpia, kutię i uzvar"],
    correct: 0,
    why: "Na stronie resortu rolnictwa wymieniono m.in. kompoty z suszu, kluski z makiem, makówki, siemieniotkę i mołckę.",
    src: "mrOpolskie",
  },
  {
    q: "Na kiedy przypada Lucia w Szwecji?",
    a: ["13 grudnia", "24 grudnia", "6 stycznia"],
    correct: 0,
    why: "Szwecja obchodzi Lucię 13 grudnia – z pochodami ze świecami, białymi szatami i śpiewem.",
    src: "swedenLucia",
  },
  {
    q: "Kiedy włoska Befana odwiedza dzieci?",
    a: ["W noc z 5 na 6 stycznia", "W wigilię Bożego Narodzenia", "13 grudnia"],
    correct: 0,
    why: "Według Italia.it Befana w noc z 5 na 6 stycznia wypełnia skarpety słodyczami albo węglem.",
    src: "italiaBefana",
  },
  {
    q: "Kiedy trwają meksykańskie Las Posadas?",
    a: ["Od 16 do 24 grudnia", "Od 1 do 6 grudnia", "Od 6 do 13 stycznia"],
    correct: 0,
    why: "Meksykańska Secretaría de Cultura podaje, że posadas zaczynają się 16, a kończą 24 grudnia.",
    src: "mexicoPosadas",
  },
  {
    q: "Co według ministerstwa kultury często zawiera litewska kolacja wigilijna?",
    a: ["Kisiel żurawinowy, napój makowy i kūčiukai", "Barszcz z uszkami i makowiec", "Kutię i uzvar"],
    correct: 0,
    why: "W komunikacie o wpisie UNESCO wymieniono litewski kisiel żurawinowy, napój z maku (aguonpienis) i małe ciasteczka z makiem (kūčiukai).",
    src: "mkidnUnesco",
  },
  {
    q: "Kiedy szopkarstwo krakowskie wpisano na Listę Reprezentatywną UNESCO?",
    a: ["W 2018 roku", "W 2003 roku", "W 2026 roku"],
    correct: 0,
    why: "Szopkarstwo krakowskie wpisano w 2018 r. jako pierwszy polski wpis na tę listę.",
    src: "unescoSzopka",
  },
];

/* ---------- TRYB: KRAJ I TRADYCJA ---------- */
window.WIGILIA.countries = ["Polska", "Litwa", "Ukraina", "Szwecja", "Włochy", "Meksyk"];

window.WIGILIA.countryItems = [
  {
    clue: "Pochody ze świecami, białe szaty, lussekatter i data 13 grudnia.",
    answer: "Szwecja",
    why: "Lucia to szwedzkie święto światła obchodzone 13 grudnia, z pochodami i pieczywem szafranowym.",
    src: "swedenLucia",
    src2: "swedenFood",
  },
  {
    clue: "Befana, skarpety przy kominku i noc z 5 na 6 stycznia.",
    answer: "Włochy",
    why: "Italia.it opisuje Befanę jako postać z włoskiego folkloru, która odwiedza dzieci w noc przed Epifanią.",
    src: "italiaBefana",
  },
  {
    clue: "Dziewięć wieczorów procesji od 16 do 24 grudnia, piñaty i ponche.",
    answer: "Meksyk",
    why: "Las Posadas w Meksyku trwają dziewięć dni i nawiązują do poszukiwania schronienia przez Maryję i Józefa.",
    src: "mexicoPosadas",
    src2: "mexicoConanp",
  },
  {
    clue: "Kūčios, kūčiukai, napój makowy aguonpienis i kisiel żurawinowy.",
    answer: "Litwa",
    why: "Te elementy litewskiego stołu wigilijnego wymienia komunikat ministerstwa kultury o wpisie UNESCO.",
    src: "mkidnUnesco",
  },
  {
    clue: "Uzvar, warenyki i kutia na wigilijnym stole opisanym we wspólnej publikacji UNESCO.",
    answer: "Ukraina",
    why: "Wspólna publikacja o potrawach wigilijnych trzech krajów wymienia m.in. uzvar, warenyki i kutię.",
    src: "unescoBookPl",
  },
  {
    clue: "Szopka krakowska – pierwszy wpis tego kraju na listę UNESCO.",
    answer: "Polska",
    why: "Szopkarstwo krakowskie wpisano w 2018 r. jako pierwszy polski wpis na Listę Reprezentatywną UNESCO.",
    src: "unescoSzopka",
  },
  {
    clue: "Makówki i mołcka na stole wigilijnym województwa opolskiego.",
    answer: "Polska",
    why: "Makówki, siemieniotka i mołcka to potrawy wigilijne opisane przez ministerstwo rolnictwa dla Opolskiego.",
    src: "mrOpolskie",
  },
];

/* ---------- TRYB: PRAWDA CZY MIT ---------- */
window.WIGILIA.myths = [
  {
    statement: "Tradycje wigilijne Polski, Litwy i Ukrainy są od 2026 r. na liście UNESCO.",
    isTrue: true,
    why: "Wspólny wpis trzech krajów ogłoszono 1 grudnia 2026 r.",
    src: "msz",
  },
  {
    statement: "Dwanaście potraw to najstarszy ludowy zwyczaj, znany od średniowiecza.",
    isTrue: false,
    why: "Dwunastka upowszechniła się prawdopodobnie na przełomie XIX i XX wieku, a wcześniej spotykano 5, 7 lub 9 potraw.",
    src: "cultureWigilie",
  },
  {
    statement: "Karp był dawniej typową potrawą chłopską.",
    isTrue: false,
    why: "Etnograf z Muzeum Wsi Kieleckiej mówi, że karp gościł na stołach zamożnych, a chłop jadł raczej solonego śledzia.",
    src: "dziejeKielce",
  },
  {
    statement: "Na Kurpiach na święta pieczono byśki i nowe latka – figurki z ciasta.",
    isTrue: true,
    why: "Tak opisano kurpiowski zwyczaj przy wystawie „Polskie Stoły Wigilijne”.",
    src: "mkidnStoly",
  },
  {
    statement: "Wszystkie regiony Polski mają identyczny zestaw potraw wigilijnych.",
    isTrue: false,
    why: "Ministerstwo kultury podkreśla, że każda część Polski wypracowała własne, niepowtarzalne tradycje.",
    src: "mkidnStoly",
  },
  {
    statement: "Ziemniaki były podstawą wigilijnego stołu na dawnej wsi świętokrzyskiej.",
    isTrue: false,
    why: "Według wielu przekazów ziemniaków w wigilię nie jedzono, a potrawy przygotowywano na bazie zbóż.",
    src: "dziejeKielce",
  },
  {
    statement: "Włoska Befana przynosi prezenty w wigilię Bożego Narodzenia.",
    isTrue: false,
    why: "Befana działa w noc z 5 na 6 stycznia, czyli w Epifanię.",
    src: "italiaBefana",
  },
  {
    statement: "Las Posadas w Meksyku trwają trzy dni.",
    isTrue: false,
    why: "Trwają dziewięć dni, od 16 do 24 grudnia.",
    src: "mexicoPosadas",
  },
  {
    statement: "Szopkarstwo krakowskie było pierwszym polskim wpisem na Listę Reprezentatywną UNESCO.",
    isTrue: true,
    why: "Wpis z 2018 r. był pierwszym polskim na tej liście.",
    src: "unescoSzopka",
  },
  {
    statement: "Kutia to potrawa z ryżu, mięsa i cebuli.",
    isTrue: false,
    why: "Kutia to mieszanka ziarna, maku i miodu, dziś często z bakaliami.",
    src: "ethnoKutia",
  },
  {
    statement: "Puste nakrycie przy wigilijnym stole wiąże się z pamięcią o zmarłych i gościach.",
    isTrue: true,
    why: "Culture.pl wiąże puste krzesło z kultem zmarłych, a nominacja UNESCO – z gościnnością wobec nieoczekiwanego gościa.",
    src: "cultureZwyczaje",
  },
  {
    statement: "W opisie tradycji mołcki z Opolskiego jadłospis wigilii wymienia dziewięć potraw.",
    isTrue: true,
    why: "Opis na portalu gov.pl mówi o dziewięciu potrawach, w tym o makówce.",
    src: "mrMolcka",
  },
];

/* ---------- PRZEPISY ---------- */
window.WIGILIA.recipeTags = ["wszystkie", "zupa", "ryba", "ciasto", "deser", "danie główne", "regionalne"];

window.WIGILIA.recipes = [
  { name: "Barszcz czerwony czysty na wywarze grzybowym", country: "Polska", tags: ["zupa", "regionalne"], type: "przepis", note: "Przepis i opis tradycji na portalu gov.pl; barszcz z uszkami jako postna potrawa wieczerzy.", src: "mrBarszczGrzybowy" },
  { name: "Barszcz czerwony krakowski", country: "Polska", tags: ["zupa", "regionalne"], type: "przepis", note: "Wpis na Listę Produktów Tradycyjnych wraz z opisem i sposobem przygotowania.", src: "mrBarszczKrakowski" },
  { name: "Boszcz na zakwasie", country: "Polska", tags: ["zupa", "regionalne"], type: "przepis", note: "Barszcz na zakwasie buraczanym, gotowany w wielu domach na Wigilię – opis wpisu i receptura.", src: "mrBoszcz" },
  { name: "Zakwas buraczany z Dębna", country: "Polska", tags: ["zupa", "regionalne"], type: "przepis", note: "Podstawa wigilijnego barszczu; strona zawiera opis tradycji i przygotowania zakwasu.", src: "mrZakwas" },
  { name: "Wigilijny barszcz czerwony z uszkami", country: "Polska", tags: ["zupa"], type: "przepis", note: "Przepis z darmowego e-booka NFZ „Świąteczne smaki”.", src: "nfzEbook" },
  { name: "Zupa grzybowa", country: "Polska", tags: ["zupa"], type: "przepis", note: "Jedna z 24 potraw w bezpłatnej publikacji UNESCO o potrawach wigilijnych.", src: "unescoBookPl" },
  { name: "Karp po żydowsku", country: "Polska", tags: ["ryba"], type: "przepis", note: "Przepis z publikacji UNESCO; obok niego także karp pieczony i śledź z cebulą.", src: "unescoBookPl" },
  { name: "Groch z kapustą", country: "Polska", tags: ["danie główne"], type: "przepis", note: "Tradycyjna potrawa z publikacji UNESCO; wersje regionalne różnią się dodatkami.", src: "unescoBookPl" },
  { name: "Kapusta z grzybami", country: "Polska", tags: ["danie główne"], type: "przepis", note: "Przepis z darmowej publikacji UNESCO o stołach trzech krajów.", src: "unescoBookPl" },
  { name: "Pierogi z kapustą i grzybami", country: "Polska", tags: ["danie główne"], type: "przepis", note: "W publikacji UNESCO jako „cabbage and mushroom dumplings”.", src: "unescoBookPl" },
  { name: "Makowiec", country: "Polska", tags: ["ciasto", "deser"], type: "przepis", note: "Przepis z publikacji UNESCO; makowiec wymienia też resort kultury w opisie polskiego stołu.", src: "unescoBookPl" },
  { name: "Piernik", country: "Polska", tags: ["ciasto", "deser"], type: "przepis", note: "Przepis z publikacji UNESCO; pierniki mają własne wpisy na liście produktów tradycyjnych.", src: "unescoBookPl" },
  { name: "Kutia", country: "Polska, Litwa, Ukraina", tags: ["deser", "regionalne"], type: "przepis", note: "Przepis w publikacji UNESCO, a symbolikę potrawy omawia Muzeum Etnograficzne w Warszawie.", src: "unescoBookPl", src2: "ethnoKutia" },
  { name: "Kisiel żurawinowy", country: "Litwa", tags: ["deser", "regionalne"], type: "przepis", note: "Litewski kisiel z publikacji UNESCO; wymieniany też w komunikacie o wpisie UNESCO.", src: "unescoBookPl" },
  { name: "Kūčiukai", country: "Litwa", tags: ["ciasto", "regionalne"], type: "przepis", note: "Małe ciasteczka z makiem – przepis w publikacji UNESCO.", src: "unescoBookPl" },
  { name: "Uzvar", country: "Ukraina", tags: ["deser", "regionalne"], type: "przepis", note: "Kompot z suszonych owoców – przepis w publikacji UNESCO.", src: "unescoBookPl" },
  { name: "Barszcz z uszkami (uszka z grzybami)", country: "Polska, Litwa, Ukraina", tags: ["zupa"], type: "przepis", note: "W publikacji UNESCO jako „borscht with mushroom dumplings known as little ears”.", src: "unescoBookPl" },
  { name: "Makówki", country: "Polska – Opolskie", tags: ["deser", "regionalne"], type: "opis", note: "Opis potrawy i tradycji na portalu gov.pl, bez pełnej receptury.", src: "mrOpolskie" },
  { name: "Mołcka", country: "Polska – Opolskie", tags: ["zupa", "regionalne"], type: "opis", note: "Opis tradycji i jadłospisu wigilijnego; strona zawiera też informacje o potrawie.", src: "mrMolcka" },
  { name: "Siemieniotka", country: "Polska – Opolskie", tags: ["zupa", "regionalne"], type: "opis", note: "Zupa z siemienia lnianego wymieniana wśród potraw wigilijnych Opolskiego.", src: "mrOpolskie" },
  { name: "Wigilijne potrawy z ryb", country: "Polska – Wielkopolska", tags: ["ryba", "regionalne"], type: "opis", note: "Omówienie potraw rybnych na wigilijnym stole przez powiat poznański.", src: "powiatPoznan" },
  { name: "Żmiocorz", country: "Polska – Świętokrzyskie", tags: ["danie główne", "regionalne"], type: "opis", note: "Opis placka ziemniaczanego z relacji etnografa Muzeum Wsi Kieleckiej; to opis, nie przepis kulinarny.", src: "dziejeKielce" },
];

/* ---------- TRADYCJE ---------- */
window.WIGILIA.traditions = [
  {
    group: "Polska",
    title: "Opłatek i dodatkowe nakrycie",
    text: "Dzielenie się opłatkiem, wspólne kolędowanie i nakrycie dla nieoczekiwanego gościa to elementy, które UNESCO wskazało w nominacji Polski, Litwy i Ukrainy.",
    src: "msz",
  },
  {
    group: "Polska",
    title: "Kurpie: kierec i ciasto",
    text: "Pod sufitem wieszano kierec, a na święta pieczono byśki i nowe latka – figurki z ciasta, którym przypisywano ochronę domu i gospodarstwa.",
    src: "mkidnStoly",
  },
  {
    group: "Polska",
    title: "Mazowsze: lemiesz i łańcuch",
    text: "Pod ławą umieszczano lemiesz, a jej nogi obwiązywano łańcuchem – symbolicznie, by chleb nie opuścił domu.",
    src: "mkidnStoly",
  },
  {
    group: "Polska",
    title: "Podlasie: dwa kalendarze",
    text: "Katolicy zasiadali do wieczerzy 24 grudnia, prawosławni – zgodnie z kalendarzem juliańskim – 6 stycznia.",
    src: "mkidnStoly",
  },
  {
    group: "Polska",
    title: "Karkonosze: mozaika smaków",
    text: "Stół z Karkonoszy opowiada o powojennych osadnikach; razem z nimi dotarły przepisy z Wielkopolski, Roztocza, Kresów, a nawet Bośni.",
    src: "mkidnStoly",
  },
  {
    group: "Polska",
    title: "Świętokrzyskie: skromny stół",
    text: "Etnograf z Muzeum Wsi Kieleckiej opisuje stół jaworowy, siano i lnianą płachtę, żmiocorz, siemieniec oraz śledzia zamiast karpia.",
    src: "dziejeKielce",
  },
  {
    group: "Polska",
    title: "Opolskie: makówki i mołcka",
    text: "Wśród potraw wigilijnych regionu wymienia się kompoty z suszu, kluski z makiem, makówki, siemieniotkę i mołckę.",
    src: "mrOpolskie",
  },
  {
    group: "Polska",
    title: "Kraków: szopka",
    text: "Szopkarstwo krakowskie wpisano na listę UNESCO w 2018 r. jako pierwszy polski wpis; twórcy spotykają się na Rynku Głównym w pierwszy czwartek grudnia.",
    src: "unescoSzopka",
  },
  {
    group: "Polska",
    title: "Nie zawsze dwanaście",
    text: "Dwanaście potraw to stosunkowo późny zwyczaj; starsze przekazy podają 5, 7 lub 9 dań, zależnie od regionu i zamożności domu.",
    src: "cultureWigilie",
    src2: "malopolska",
  },
  {
    group: "Świat",
    title: "Litwa: Kūčios",
    text: "Na litewskim stole pojawiają się m.in. kisiel żurawinowy, napój makowy aguonpienis i małe ciasteczka z makiem kūčiukai.",
    src: "mkidnUnesco",
  },
  {
    group: "Świat",
    title: "Ukraina: uzvar i warenyki",
    text: "Wspólna publikacja UNESCO opisuje ukraińskie potrawy wigilijne, m.in. uzvar, warenyki i pierogi. Wspólne dla trzech krajów są też kutia i barszcz.",
    src: "unescoBookPl",
  },
  {
    group: "Świat",
    title: "Szwecja: Lucia",
    text: "13 grudnia Szwecja obchodzi Lucię – pochody ze świecami, białe szaty, śpiew i pieczywo szafranowe, np. lussekatter.",
    src: "swedenLucia",
    src2: "swedenFood",
  },
  {
    group: "Świat",
    title: "Włochy: Befana",
    text: "W noc z 5 na 6 stycznia Befana odwiedza domy, zostawiając w skarpetach słodycze albo węgiel.",
    src: "italiaBefana",
  },
  {
    group: "Świat",
    title: "Meksyk: Las Posadas",
    text: "Od 16 do 24 grudnia odbywa się dziewięć wieczorów procesji przypominających poszukiwanie schronienia przez Maryję i Józefa, z piñatami i ponche.",
    src: "mexicoPosadas",
    src2: "mexicoConanp",
  },
  {
    group: "Świat",
    title: "UNESCO 2026: wspólny wpis",
    text: "Tradycje wigilijne Polski, Litwy i Ukrainy trafiły na Listę Reprezentatywną 1 grudnia 2026 r.; UNESCO podkreśliło rodzinny i wspólnotowy charakter święta.",
    src: "msz",
    src2: "nidSwieta",
  },
];

/* ---------- MATERIAŁY ---------- */
window.WIGILIA.materials = [
  {
    group: "Darmowe publikacje",
    title: "Traditional Christmas Eve Dishes in Lithuania, Poland, and Ukraine",
    text: "Bezpłatny PDF Litewskiej Komisji Narodowej ds. UNESCO i Litewskiego Narodowego Centrum Kultury: historia potraw i 24 przepisy z trzech krajów.",
    src: "unescoBookPage",
    link: "unescoBookPl",
    badge: "PDF / UNESCO",
  },
  {
    group: "Darmowe publikacje",
    title: "E-book NFZ „Świąteczne smaki”",
    text: "Zestaw świątecznych przepisów przygotowany przez Narodowy Fundusz Zdrowia, m.in. wigilijny barszcz z uszkami.",
    src: "nfzEbook",
    badge: "PDF / instytucja publiczna",
  },
  {
    group: "Darmowe publikacje",
    title: "Potrawy i tradycje bożonarodzeniowe",
    text: "Strona resortu rolnictwa o potrawach regionalnych i zwyczajach; punkt wyjścia do Listy Produktów Tradycyjnych.",
    src: "mrIRW",
    badge: "gov.pl",
  },
  {
    group: "Darmowe publikacje",
    title: "Lista Produktów Tradycyjnych",
    text: "Wykaz prowadzony przez ministerstwo rolnictwa; wiele wpisów dotyczy potraw wigilijnych i regionalnych.",
    src: "mrLPT",
    badge: "rejestr urzędowy",
  },
  {
    group: "Wystawy i instytucje",
    title: "„Polskie Stoły Wigilijne” w Wilanowie",
    text: "Wystawa siedmiu muzeów i skansenów (15 grudnia 2026 – 6 stycznia 2027) o regionalnych stołach wigilijnych.",
    src: "mkidnStoly",
    badge: "wystawa",
  },
  {
    group: "Wystawy i instytucje",
    title: "„W oczekiwaniu na pierwszą gwiazdkę”",
    text: "Wystawa o polskiej Wigilii w galerii Okno na Kulturę, z materiałami o dziedzictwie niematerialnym.",
    src: "mkidnWystawa",
    link: "nidWystawa",
    badge: "wystawa",
  },
  {
    group: "Wystawy i instytucje",
    title: "NID: Tradycje Wigilii Bożego Narodzenia w Polsce",
    text: "Karta wpisu nr 108 na Krajowej liście niematerialnego dziedzictwa kulturowego – opis zjawiska i depozytariuszy.",
    src: "nidWigilia",
    badge: "źródło instytucjonalne",
  },
  {
    group: "Wystawy i instytucje",
    title: "Państwowe Muzeum Etnograficzne: Kutia",
    text: "Esej o symbolice kutii, maku i ziarna oraz o związku potrawy z przesileniem zimowym.",
    src: "ethnoKutia",
    badge: "muzeum",
  },
  {
    group: "Wystawy i instytucje",
    title: "Muzeum Etnograficzne w Toruniu: Wigilia w Polsce",
    text: "Materiał o przygotowaniach do Wigilii, potrawach i kolędowaniu w kontekście wniosku o wpis UNESCO.",
    src: "etnoTorun",
    badge: "muzeum",
  },
  {
    group: "Wystawy i instytucje",
    title: "Muzeum Wsi Kieleckiej – relacja etnografa",
    text: "Dawne potrawy wigilijne wsi świętokrzyskiej: żmiocorz, siemieniec, siano pod obrusem i niechęć do ziemniaków.",
    src: "dziejeKielce",
    badge: "muzeum / PAP",
  },
  {
    group: "Do czytania i nauki",
    title: "Polskie Wigilie dawniej i dziś",
    text: "Przegląd tradycji i historii potraw, m.in. o późnym pochodzeniu zwyczaju dwunastu dań.",
    src: "cultureWigilie",
    badge: "Culture.pl",
  },
  {
    group: "Do czytania i nauki",
    title: "5 zwyczajów świątecznych, o których być może nie słyszeliście",
    text: "Tekst o byśkach, szczodrowaniu, dunajowaniu i pustym krześle – z odwołaniem do Krajowej listy.",
    src: "cultureZwyczaje",
    badge: "Culture.pl",
  },
  {
    group: "Do czytania i nauki",
    title: "UNESCO: szopka krakowska",
    text: "Oficjalna karta wpisu z opisem praktyki i decyzją komitetu.",
    src: "unescoSzopka",
    badge: "UNESCO",
  },
  {
    group: "Do czytania i nauki",
    title: "NID: niematerialne dziedzictwo świąt",
    text: "Przegląd zwyczajów od Wigilii do Trzech Króli, m.in. kaszubska Gwiôzdka.",
    src: "nidSwieta",
    badge: "NID",
  },
  {
    group: "Do czytania i nauki",
    title: "PAP: polskie tradycje wigilijne na liście UNESCO",
    text: "Depesza agencji o wpisie i jego znaczeniu; wersja angielska.",
    src: "papUnesco",
    badge: "PAP",
  },
];

/* ---------- SPOŁECZNOŚCI ---------- */
window.WIGILIA.communities = [
  {
    name: "r/Polska",
    kind: "forum / społeczność",
    text: "Ogólnopolska społeczność na Reddicie. Pojawiają się wątki o świętach, kuchni i regionalnych zwyczajach – dobre miejsce na pytania, słabsze jako źródło.",
    src: "redditPolska",
  },
  {
    name: "r/AskFoodHistorians",
    kind: "forum / Q&A",
    text: "Anglojęzyczna społeczność o historii jedzenia. Przydatna, gdy chcesz dopytać o pochodzenie potrawy – odpowiedzi warto sprawdzić w publikacjach.",
    src: "redditFood",
  },
  {
    name: "r/Baking",
    kind: "grupa praktyków",
    text: "Społeczność piekących: ciasta, pierniki, ciasteczka. Dużo zdjęć i wątków o przepisach, ale bez weryfikacji merytorycznej.",
    src: "redditBaking",
  },
];
