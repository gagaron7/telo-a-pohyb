/* Banka pro Fakt dne.
   LAUNCH = 2026-11-30 (Europe/Prague).
   Den D (počet dní od startu) ukazuje ORDER[D], pokud D < ORDER.length.
   Až kalendář banku přeroste, jede se ORDER[D % CYCLE], kde CYCLE je délka
   ORDER v den, kdy první kolo skončilo. Tu délku pak nezměníte.
   Nový fakt přidejte na KONEC pole ORDER dřív, než kalendář dojde na konec.
   Minulé dny se tím neposunou. Nikdy nevsouvejte doprostřed a neměňte pořadí.
   Volitelný obrázek: images/<id>.webp nebo images/<id>.jpg */
(function (root) {
  "use strict";
  var ORDER = ["rust-posilovani", "chrupavka", "sila-nad-vek", "dohled", "strecink", "sila-zraneni", "rozcvicka", "kyselina", "brzdeni", "lokalni-tuk", "pot", "vnejsi-pozornost", "spanek-pamet", "michani", "predstava", "zlate-okno", "skolka-mic", "biologicky-vek", "kosti-deti", "kosti-vrchol", "artritida", "tehotenstvi-klid", "tehotenstvi-davka", "naznak", "klouby-tehotenstvi", "panevni", "chuze-pady", "rovnovaha", "sezeni", "kratke-useky", "test-reci", "jeste-dnes", "spanek-kvalita", "nalada", "deti-60", "predskolaci", "konkretni-sval", "zvolna", "propriocepce", "kosti-90", "obrazovka"];
  root.FAKT_DNE = {
    launch: "2026-11-30",
    order: ORDER,
    items: {
  "rust-posilovani": {
    "id": "rust-posilovani",
    "kind": "mytus",
    "topic": "Síla",
    "claim": "Činky dětem růst do výšky neuberou.",
    "body": [
      "Posilování je práce svalu proti odporu. Tím odporem může být činka, guma, lavice nebo vlastní tělo. U dětí nejde o rekordy, ale o čistý pohyb a o pravidelný podnět pro sval i kost.",
      "Drží se u toho představa, že činky růst zastaví. Rostoucí kost má na koncích růstové štěrbiny, měkčí místa, kde ještě přibývá do délky. Zní to, jako by je zátěž mohla zavřít. Stanoviska NSCA a UKSCA říkají něco jiného: není důkaz, že by dobře vedené posilování zhoršilo růst do výšky nebo ubralo dospělou postavu.",
      "Mechanická zátěž, tah svalu a dopad, je naopak to, co růstová štěrbina k tvorbě kosti potřebuje. Právě takový podnět pomáhá ukládat kostní minerál, tedy látky, ze kterých je kost hutná. Dětství a dospívání jsou na to nejlepší doba. Bez zátěže ten signál nepřijde a zásoba, kterou si člověk nese dál, je menší.",
      "Růst do délky pořád řídí hlavně dědičnost, jídlo a spánek. Posilování ho nevypíná. Přidává sílu a hutnější kost. Zranění růstové štěrbiny se v prospektivních studiích dětského posilování neobjevilo. Staré popisy úrazů se týkaly maximálních pokusů, špatné techniky a chybějícího dohledu."
    ],
    "sources": [
      [
        "NSCA: Youth resistance training, stanovisko 2009 (PDF)",
        "https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"
      ],
      [
        "UKSCA: position statement on youth resistance training (PDF)",
        "https://cdn.uksca.org.uk/assets/pdfs/UkscaIqPdfs/uksca-position-statement-youth-resistance-training-636830625999752322.pdf"
      ]
    ]
  },
  "chrupavka": {
    "id": "chrupavka",
    "kind": "mytus",
    "topic": "Síla",
    "claim": "Růstové štěrbiny neničí samotná činka, ale špatná technika a zvedání nadoraz.",
    "body": [
      "Růstová štěrbina je měkčí místo na konci dlouhé kosti, kde kost ještě roste do délky. Je citlivější na opakovaný špatný pohyb než hotová kost. Z toho ale neplyne, že by každé posilování štěrbinu ničilo.",
      "NSCA píše, že v prospektivních studiích dětského posilování se zranění růstové chrupavky neobjevilo. Staré kazuistiky ze sedmdesátých a osmdesátých let popisovaly úrazy u těch, kdo zvedali maximum, měli špatnou techniku, nebo u nich nikdo nestál. Šlo o podmínky, ne o samotný odpor.",
      "Když je pohyb čistý a váha taková, že cvik ještě drží tvar, štěrbina dostává podnět k tvorbě kosti, ne ránu. UKSCA k tomu dodává, že mechanický stres z posilování a ze silových sportů tvorbu kosti a růst spíš podporuje. Nebezpečí začíná tam, kde se soutěží o největší váhu a technika se rozpadá.",
      "Proto má smysl sílu učit brzy a klidně. Dítě, které se činek bojí a nikdy se nenaučí dopadnout a zvednout, přijde o podnět, který kost v růstu potřebuje."
    ],
    "sources": [
      [
        "NSCA: Youth resistance training, stanovisko 2009 (PDF)",
        "https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"
      ],
      [
        "UKSCA: position statement on youth resistance training (PDF)",
        "https://cdn.uksca.org.uk/assets/pdfs/UkscaIqPdfs/uksca-position-statement-youth-resistance-training-636830625999752322.pdf"
      ]
    ]
  },
  "sila-nad-vek": {
    "id": "sila-nad-vek",
    "kind": "fakt",
    "topic": "Síla",
    "claim": "Děti umí zesílit víc, než by jim přidal jen samotný růst.",
    "body": [
      "I bez tréninku děti sílí, protože rostou. Krátký a lehký program se proto od růstu někdy vůbec nedá rozeznat. Když je ale zátěž dost dlouhá a dost výrazná, přibývá síla nad tenhle přirozený trend.",
      "NSCA to shrnuje tak, že děti a dospívající sílu zvýší, pokud má program dostatečnou intenzitu, objem i délku. Velká část přírůstku je v tom, jak nervová soustava sval zapíná a časuje, ne v tom, že by dítě najednou vypadalo jako kulturista. Dvě metaanalýzy, na které se stanovisko odvolává, měly průměrnou velikost účinku 0,57 a 0,75.",
      "Tahle síla navíc není okrasa. Drží kloub při dopadu, pomáhá zvednout tělo ze země a dává kosti tah, na který ukládá minerál. Bez opakování se zase vrací k tomu, co by přinesl samotný věk. Proto má smysl se k ní vracet, ne ji odbýt jedním měsícem v roce."
    ],
    "sources": [
      [
        "NSCA: Youth resistance training, stanovisko 2009 (PDF)",
        "https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"
      ]
    ]
  },
  "dohled": {
    "id": "dohled",
    "kind": "fakt",
    "topic": "Síla",
    "claim": "Dětské posilování je poměrně bezpečné, když je někdo učí a hlídá.",
    "body": [
      "NSCA staví bezpečnost na dvou podmínkách: program má být dobře postavený a někdo dospělý u něj má být. Dítě nemá samo zkoušet, co unese. Dospělý vybere cvik podle síly a koordinace a zastaví ho, když se rozpadá technika.",
      "V takovém rámci je posilování pro mládež podle stanoviska poměrně bezpečné a sílu i výkon umí zlepšit. Většina vážných příhod v literatuře nevznikla u řízeného cvičení, ale tam, kde se zvedalo maximum, technika byla špatná, nebo dohled chyběl.",
      "Dohled není ozdoba. Je to důvod, proč se z rizika stává cvičení. Společná řada cviků, ve které se mluví o jedné věci najednou, drží tvar pohybu i chuť u něj zůstat. Zákaz ze strachu dítě na skoky a dopady nepřipraví."
    ],
    "sources": [
      [
        "NSCA: Youth resistance training, stanovisko 2009 (PDF)",
        "https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"
      ]
    ]
  },
  "strecink": {
    "id": "strecink",
    "kind": "mytus",
    "topic": "Zranění",
    "claim": "Dlouhé statické protažení před sportem samo o sobě zranění nezabrání.",
    "body": [
      "Statický strečink je pozice, ve které sval chvíli podržíte v natažení. Často se od něj čeká, že sval připraví a úraz se mu vyhne. Metaanalýza náhodných studií v British Journal of Sports Medicine to u samotného strečinku nepotvrdila. Relativní riziko zranění bylo 0,963 a interval 0,846 až 1,095. Ten interval zahrnuje jedničku, tedy výsledek bez rozdílu.",
      "Zranění při sportu často vznikne, když sval nestihne udržet kloub, nebo když je zatížení nové a velké. Dlouhé protažení tuhle pohotovost nezvýší. Programy, které sval posílily, riziko naopak snížily výrazně, relativní riziko 0,315. Lépe než samotný strečink vycházely i kombinované programy a cvičení rovnováhy.",
      "Protažení má své místo, když chcete dlouhodobě udržet rozsah pohybu. Jako jediná pojistka před zápasem ale nestačí. Pojistka, která ve studiích fungovala, byla síla a příprava, která sílu a rovnováhu obsahuje."
    ],
    "sources": [
      [
        "Lauersen, Bertelsen a Andersen, British Journal of Sports Medicine 2014",
        "https://pubmed.ncbi.nlm.nih.gov/24100287/"
      ]
    ]
  },
  "sila-zraneni": {
    "id": "sila-zraneni",
    "kind": "fakt",
    "topic": "Zranění",
    "claim": "Silový trénink ve studiích snížil sportovní zranění zhruba na třetinu.",
    "body": [
      "Stejná metaanalýza, která u strečinku nenašla ochranu, našla u silového tréninku relativní riziko 0,315. Interval byl 0,207 až 0,480, tedy celý pod jedničkou. Autoři to shrnuli tak, že silový trénink snížil sportovní zranění na méně než třetinu. Šlo o 25 studií, 26 610 lidí a 3 464 zranění.",
      "Silnější sval a šlacha líp podrží kloub, když přijde náhlá změna směru nebo dopad. Trénink také učí tělo zvládat zátěž, kterou by jinak potkalo poprvé až v zápase. Účinek se ukázal u akutních úrazů i u úrazů z přetížení.",
      "Není to amulet a úrazy nezmizí. Tým, který posiluje, jich ale ve studiích měl výrazně míň než tým, který jen protahoval nebo jen hrál. Část týdne proto patří síle, ne jen hře, a přidává se postupně, ne jednorázově před turnajem."
    ],
    "sources": [
      [
        "Lauersen, Bertelsen a Andersen, British Journal of Sports Medicine 2014",
        "https://pubmed.ncbi.nlm.nih.gov/24100287/"
      ]
    ]
  },
  "rozcvicka": {
    "id": "rozcvicka",
    "kind": "fakt",
    "topic": "Rozcvička",
    "claim": "Rozcvička, která chrání, není jen klus. Patří do ní síla, rovnováha a dopady.",
    "body": [
      "Program FIFA 11+ je rozcvička pro fotbal. Běhá se v ní, ale taky se posiluje, balancuje a skáče s důrazem na dopad. Metaanalýza šesti studií u rekreačního a nižšího fotbalu našla u téhle novější verze incidence rate ratio 0,61, interval 0,48 až 0,77. To je zhruba o 39 procent míň zranění. Starší a kratší verze FIFA 11 ten účinek neukázala.",
      "Samotné proběhnutí zvedne tep, ale nenaučí koleno a kotník, jak dopadnout. 11+ přidává právě úkoly, při kterých se zranění v zápase stávají. Studie byly u lidí mimo nejvyšší soutěž a sledovaly hodiny na hřišti. Není to tedy slib pro profesionální kádr ani stejné procento v každém sportu. Je to důkaz, že obsah rozcvičky rozhoduje.",
      "Zahřátí má smysl, protože připraví oběh a nervy na práci. Ochrana přibude, až se k němu přidá síla, rovnováha a kontrolovaný dopad. Až potom hra."
    ],
    "sources": [
      [
        "Thorborg a spol., British Journal of Sports Medicine 2017 (PDF)",
        "https://bjsm.bmj.com/content/bjsports/51/7/562.full.pdf"
      ]
    ]
  },
  "kyselina": {
    "id": "kyselina",
    "kind": "mytus",
    "topic": "Svaly",
    "claim": "Bolest svalů druhý den nedělá kyselina mléčná, která by v těle zůstala.",
    "body": [
      "Při tuhé práci sval tvoří laktát, kterému se pořád říká kyselina mléčná. Lidé od něj čekají, že právě on bolí ještě zítra. Opožděná svalová bolest, označovaná zkratkou DOMS, se ale objevuje později a často je nejhorší další den. Laktát se přitom vrací k původní hladině zhruba do hodiny.",
      "Kdyby šlo o něj, bolelo by to nejvíc tam, kde ho vzniklo nejvíc. Zkracující, soustředná práce ho vyrábí víc a tuhle pozdní bolest skoro nedělá. Brzdící, excentrická práce, třeba sběh z kopce, ho zvedne míň a bolest ano. Přehledy se opírají o starší pokus s během po rovině a z kopce a shodují se, že teorie „zbytkové kyseliny“ u DOMS neobstojí.",
      "Druhý den tedy ve svalu nezůstal jed z poslední minuty tréninku. Sval se potkal s neznámým brzděním a jeho čidla hlásí citlivost. Lehký pohyb druhý den nevadí. Další stejná tvrdá dávka hned ano. Příště se podobná zátěž přidává po kouskách, protože na známé brzdění si sval zvykne."
    ],
    "sources": [
      [
        "Mizumura a Taguchi, Journal of Physiological Sciences 2016",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10716961/"
      ],
      [
        "Wilke a kol., International Journal of Molecular Sciences 2021",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC8431437/"
      ]
    ]
  },
  "brzdeni": {
    "id": "brzdeni",
    "kind": "fakt",
    "topic": "Svaly",
    "claim": "Sval bolí víc po brzdění než po samotném zvedání.",
    "body": [
      "Když sval pod zátěží povoluje a prodlužuje se, jde o excentrickou práci. Je to sběh, dosednutí do dřepu nebo spouštění činky. Právě tenhle typ pohybu, hlavně když je nový, souvisí s opožděnou svalovou bolestí, DOMS. Soustředná práce, kdy sval jen zkracuje a zvedá, ji spouští mnohem míň, i když je metabolicky náročná.",
      "Při brzdění se část vláken a jejich obalů potká se silou, na kterou nejsou zvyklá. Přehled v Journal of Physiological Sciences dodává, že viditelné poškození pod mikroskopem není nutná podmínka. Bolest umí vzniknout i bez něj, přes růstové faktory ve vlákně. Poškození stačí, ale není jediná cesta.",
      "Život je plný brzdění: schody dolů, doskok, položení nákupu. Trénink, který jen zvedá, na to tělo nepřipraví. Když brzdění přidáte poprvé ve velkém, přijde citlivost. Když ho přidáváte často a po mále, další stejná dávka už bolí míň. To je důvod začínat kratší trasou, ne důvod se brzdění vyhýbat."
    ],
    "sources": [
      [
        "Mizumura a Taguchi, Journal of Physiological Sciences 2016",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10716961/"
      ]
    ]
  },
  "lokalni-tuk": {
    "id": "lokalni-tuk",
    "kind": "mytus",
    "topic": "Tělo",
    "claim": "Sedy-lehy nespalují tuk z břicha.",
    "body": [
      "Představa, že cvičením jedné partie zmizí tuk hned vedle ní, se jmenuje lokální spalování. Metaanalýza 13 kontrolovaných studií u 1 158 lidí ve věku 14 až 71 let srovnávala procvičenou končetinu s tou druhou, která odpočívala. Souhrnný účinek byl −0,03, interval −0,10 až 0,05. Rozdíl v tuku u svalu, který pracoval, se neukázal, ať šlo o jakýkoli program.",
      "Sval pálí palivo, které mu přinese krev, ne tukovou vrstvu, která nad ním leží jako sklad. Tuk se z buněk uvolňuje do oběhu podle hormonů a podle toho, kolik energie tělo za den přijme a vydá. Ne podle toho, který sval se zrovna hýbe.",
      "Hodina zkracovaček může střed těla posílit, a to je pro záda i pro sport užitečné. Břišní tuk tím sama neodebere. Množství tuku mění pohyb celého těla spolu s tím, co sníte. Síla břicha a úbytek tuku jsou dvě různé věci a obě mají svůj důvod."
    ],
    "sources": [
      [
        "Ramírez-Campillo a spol., Human Movement 2022",
        "https://doi.org/10.5114/hm.2022.110373"
      ]
    ]
  },
  "pot": {
    "id": "pot",
    "kind": "mytus",
    "topic": "Tělo",
    "claim": "Větší pot neznamená, že jste právě spálili víc tuku.",
    "body": [
      "MedlinePlus popisuje pot jako čirou slanou tekutinu, kterou žlázy v kůži vypouštějí proto, aby se tělo ochladilo. Víc potu je normální v horku, při cvičení, při úzkosti nebo při horečce. Kapka na čele tedy není tuk, který právě opustil břicho.",
      "Kolik vody odejde, záleží na teplotě, oblečení, vlhkosti vzduchu i na tom, jak je kdo zvyklý se potit. Dva lidé mohou udělat stejnou práci a jeden bude mokrý a druhý skoro suchý. Energetický výdej je o práci svalů, ne o tom, kolik slané vody steklo na zem.",
      "Vrstvy oblečení „ať to teče“ zvednou pot a váha může dočasně klesnout o vodu. Jakmile se napijete, voda se vrátí. Tuk se takhle neodpaří. A jak ukázaly studie lokálního cvičení, ani práce jednoho svalu neubere tuk právě nad ním. Počítá se délka a živost pohybu, ne mokré tričko."
    ],
    "sources": [
      [
        "MedlinePlus: Sweat",
        "https://medlineplus.gov/sweat.html"
      ],
      [
        "Ramírez-Campillo a spol., Human Movement 2022",
        "https://doi.org/10.5114/hm.2022.110373"
      ]
    ]
  },
  "vnejsi-pozornost": {
    "id": "vnejsi-pozornost",
    "kind": "fakt",
    "topic": "Motorické učení",
    "claim": "Pohyb se lépe učí, když sledujete výsledek, ne vlastní loket.",
    "body": [
      "V motorickém učení se rozlišuje, kam jde pozornost. Vnější pozornost míří na účinek pohybu: kam letí míč, jak zní dopad, kam má dojít činka. Vnitřní pozornost kouká do těla, na koleno nebo loket.",
      "Metaanalýza 73 studií našla u výkonu pro vnější pozornost Hedgesovo g 0,264. U zapamatování to bylo 0,583 a při použití dovednosti v nové situaci 0,584. Věk, zdraví ani úroveň dovednosti ten rozdíl nestíraly. Vzdálenější cíl, třeba let míče místo pohybu ruky, vycházel ještě o něco lépe.",
      "Když mozek hlídá každý kus těla, pohyb se rozpadne na návod a svaly se zapojí zbytečně tvrdě. Když hlídá cíl, řízení se víc podobá tomu, jak pohyb používáme venku. Doplňková analýza ukázala i úspornější práci svalů. Rada „dívej se na nohy“ proto často pohyb zhorší právě ve chvíli, kdy ho chceme opravit. Lepší věta míří ven."
    ],
    "sources": [
      [
        "Chua a spol., Psychological Bulletin 2021 (PDF)",
        "https://www.apa.org/pubs/journals/features/bul-bul0000335.pdf"
      ]
    ]
  },
  "spanek-pamet": {
    "id": "spanek-pamet",
    "kind": "fakt",
    "topic": "Motorické učení",
    "claim": "Nový pohyb se do paměti ukládá i v noci, ne jen při samotném tréninku.",
    "body": [
      "Po nácviku dovednost často ještě přes noc dozraje. Přehled motorického představování shrnuje, že spánek hraje podstatnou roli v upevnění výkonu po skutečném cvičení. Laboratorní studie našly podobné noční přírůstky i po tom, co lidé pohyb jen pečlivě prošli v hlavě. Pomohl i krátký spánek přes den, pokud obsahoval aspoň lehký spánek.",
      "Během spánku mozek přehrává čerstvé stopy a spojuje je, aniž byste cvik znovu dělali. Není to magie polštáře. Je to pokračování motorického učení v klidu. Když po nácviku hned přijde úplně jiný úkol, může se čerstvá stopa přepsat.",
      "Odpolední nácvik nového hodu a pak obyčejná noc dávají ráno šanci, že hod sedí líp. Učení pozdě v noci, po kterém ještě hodinu sledujete jiný pohyb, tuhle výhodu bere. Trénink nekončí posledním opakováním. Končí až tím, že tělo dostane spánek."
    ],
    "sources": [
      [
        "Di Rienzo a spol., Frontiers in Human Neuroscience 2016",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC4923126/"
      ]
    ]
  },
  "michani": {
    "id": "michani",
    "kind": "fakt",
    "topic": "Motorické učení",
    "claim": "Střídání variant dospělým pomáhá si dovednost udržet. U malých dětí ten efekt skoro není.",
    "body": [
      "Když se pořád dokola opakuje jedna verze cviku, jde učení na místě lehce. Když se verze střídají, je to těžší a na tréninku to vypadá hůř. Metaanalýza z roku 2024 u zapamatování našla u střídání střední přínos. V laboratoři byl výrazný, v běžném sportu téměř zanedbatelný. U dospělých a starších byl, u mladých účastníků byl malý a statisticky nevyšel.",
      "Střídání nutí mozek pokaždé znovu vybrat plán pohybu, místo aby jel podle jedné šablony. Tenhle odpor učení zpomalí a paměť pak drží líp. U dětí je učení rozjeté jinak a studie tenhle trik spolehlivě neukazují. Není tedy pravda, že by malé děti neměly nic opakovat. Není ani pravda, že by dospělý měl celou hodinu jet jedinou variantu a čekat, že mu zůstane.",
      "Dospělý, který se učí hod nebo krok a dělá pořád totéž, se na tréninku cítí dobře a za týden je zaskočený. U něj se vyplatí střídat vzdálenost, stranu nebo tempo. U mladšího dítěte klidně nechte delší sérii stejného úkolu a pestrost dejte do hry, ne do umělého míchání po každém pokusu."
    ],
    "sources": [
      [
        "Czyż a spol., Scientific Reports 2024",
        "https://www.nature.com/articles/s41598-024-65753-3"
      ],
      [
        "Czyż a spol., Frontiers in Psychology 2024",
        "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2024.1377122/full"
      ]
    ]
  },
  "predstava": {
    "id": "predstava",
    "kind": "mytus",
    "topic": "Motorické učení",
    "claim": "Představa pohybu pomáhá, ale trénink na hřišti nenahradí.",
    "body": [
      "Motorické představování znamená živě projít pohyb, aniž by se sval hýbal tak jako při výkonu. Přehled chování i snímků mozku ukazuje, že takové zkoušení umí výkon posunout a že část přírůstku se objeví až později, třeba po spánku. Není to ale stejná dávka jako skutečné opakování.",
      "Mozek při živé představě zapíná část sítí, které používá i při opravdovém pohybu. Chybí mu zpětná zpráva z dopadu, z míče a z únavy. Bez ní se dovednost nedoladí do podmínek, ve kterých ji pak chcete použít. Laboratorní úkoly, třeba posloupnost prstů, představě sedí líp než chaotická hra.",
      "Zraněný člověk, který pohyb aspoň prochází v hlavě, neztrácí celý týden. Dítě, které si hod jen představuje a nikdy nehodí, se hod nenaučí. Nejlepší pořádek je krátká představa, pak skutečné pokusy, a v noci spánek. Představa může pozornost srovnat na cíl. Nenahradí hodinu, ve které tělo dostane chybu a opravu."
    ],
    "sources": [
      [
        "Di Rienzo a spol., Frontiers in Human Neuroscience 2016",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC4923126/"
      ]
    ]
  },
  "zlate-okno": {
    "id": "zlate-okno",
    "kind": "mytus",
    "topic": "Vývoj",
    "claim": "Kdo se dovednost nenaučí mezi šestým a dvanáctým rokem, nemá ji zavřenou navždy.",
    "body": [
      "Ve sportu se často říká, že věk zhruba šest až dvanáct let je zlaté okno pro techniku. Studie, která srovnala desetileté, osmnáctileté a čtyřicetileté na hodu šipkou nedominantní rukou, to nepotvrdila. Všichni začínali podobně a terč byl přizpůsobený velikosti těla. Křivky učení se nelišily. Děti byly jen proměnlivější.",
      "Modely dlouhodobého rozvoje sportovce kreslí okna pro rychlost, sílu nebo vytrvalost podle věku. Přehled ve Strength and Conditioning Journal dochází k tomu, že obecná citlivá období pro celé pohybové schopnosti nemají oporu a neměla by trénink mládeže řídit. Chybějící trénink v jednom věku neznamená, že dospělý už svůj strop nepotká.",
      "Dovednost je výsledek cvičení, ne razítka v kalendáři. Začít později jde. Zároveň platí, že rané hraní s míčem, během a rovnováhou dá širší zásobu, ze které se později staví. Nejde o poslední vlak. Jde o to, že čím dřív je hra pestrá, tím víc je z čeho brát. Učit se dá i potom."
    ],
    "sources": [
      [
        "Solum, Lorås a Pedersen, Frontiers in Psychology 2020",
        "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2020.00538/full"
      ],
      [
        "Van Hooren a De Ste Croix, Strength and Conditioning Journal 2020 (PDF)",
        "https://eprints.glos.ac.uk/8211/1/8211-De-Ste-Croix-%282020%29-Sensitive-periods-to-train-general-motor-abilities-in-children.pdf"
      ]
    ]
  },
  "skolka-mic": {
    "id": "skolka-mic",
    "kind": "fakt",
    "topic": "Vývoj",
    "claim": "V českém souboru předškoláků děvčata výrazně zaostávala v házení a chytání.",
    "body": [
      "Tým z FTVS UK, včetně Martina Musálka, změřil 121 dětí na konci školky, v průměru 6,5 roku. Test MABC-2 sledoval obratnost rukou, míření a chytání a rovnováhu. Těžké motorické obtíže mělo 2,5 procenta dětí a riziko dalších obtíží 10,7 procenta. Na 50. percentilu testu nebo pod ním bylo 64 procent chlapců a 81,6 procenta dívek.",
      "Chlapci byli v házení a chytání lepší, velikost rozdílu d = 1,10. V celkové obratnosti rukou a v rovnováze už takový rozdíl nebyl. Házení a chytání není dárek, který přijde s věkem. Je to dovednost z opakované hry s míčem. Když ji děvčata potkávají míň, test to na konci školky ukáže.",
      "Jde o jeden soubor, ne o všechna města. Pořád je to varování z domácí laboratoře. Konec školky je doba, kdy se základní dovednosti mají stihnout, protože na nich stojí pozdější sport. Když chybí hod a chycení, dítě se míčovým hrám vyhne a mezera se zvětší. Autoři proto píšou, že právě míření a chytání je u předškolních dívek potřeba podpořit."
    ],
    "sources": [
      [
        "Kokštejn, Musálek, Šťastný a Golas, Acta Gymnica 2017",
        "https://doi.org/10.5507/ag.2017.024"
      ]
    ]
  },
  "biologicky-vek": {
    "id": "biologicky-vek",
    "kind": "fakt",
    "topic": "Vývoj",
    "claim": "Dítě, které na testu zaostává, může být jen pomaleji vyspělé, ne bez nadání.",
    "body": [
      "Martin Musálek z FTVS UK vysvětluje, že motorická výkonnost dětí se s růstem mění nerovnoměrně. Někdo je dočasně nad vrstevníky, protože dřív vyspěl, ne proto, že by měl výjimečný talent. Někdo vypadá podprůměrně, protože jeho biologické tempo je pomalejší. Kalendářní věk a zralost těla nejsou totéž.",
      "Testy síly a rychlosti čtou i velikost těla a posun puberty. Dřívější vyspělost přidá centimetry a sílu, které trénink ještě nevyrobil. V českém dorosteneckém hokeji se podle Musálka prosazují spíš vyspělí hráči a těm pomalejším se nedává čas dozrát. Obě skupiny přitom potřebují jiný trénink, mají-li obstát až mezi dospělými.",
      "Výběr podle výsledku dneška vyhazuje pozdní typy a přeceňuje rané. Dítě, které je mezi nejmenšími ve třídě, může za rok vypadat jinak. Užitečnější je neudělat z jednoho testu ortel a nechat ho u pohybu, který jeho tělo teď unese."
    ],
    "sources": [
      [
        "Rozhovor s Martinem Musálkem, iForum Univerzity Karlovy, 7. 6. 2019",
        "https://iforum.cuni.cz/IFORUM-16510.html"
      ]
    ]
  },
  "kosti-deti": {
    "id": "kosti-deti",
    "kind": "fakt",
    "topic": "Kosti",
    "claim": "Skoky a běh v dětství staví kost, kterou si pak nesete desítky let.",
    "body": [
      "Kost je živá tkáň. Staré kousky se odbourávají a nové se ukládají. V dětství a v dospívání se ukládá mnohem víc, než se bere. NIAMS píše, že u většiny lidí množství kosti vrcholí v polovině až na konci dvacátých let a že tahle zásoba pak ovlivňuje kosti po zbytek života.",
      "Fyzicky aktivní děti získají víc kostní hmoty a obvykle si ji udrží i v dospělosti. Načasování vrcholu určují geny, ale pohyb před pubertou je pro růst zdravé kosti zvlášť důležitý. Nejvíc zabírají činnosti, které nesou váhu a ještě přidají tah nebo náraz: skoky, běh, tanec, gymnastika, míčové hry.",
      "Americká doporučení doplňují, že aktivní děti od tří do sedmnácti let mají vyšší kostní hmotu, lepší stavbu i větší pevnost. Dítě, které celé dětství jen sedí, přijde o část zásoby, kterou už později tak snadno nedožene. Nemusí být vrcholový gymnasta. Stačí, že několikrát týdně dopadá, skáče a běhá."
    ],
    "sources": [
      [
        "NIAMS: Kids and Their Bones",
        "https://www.niams.nih.gov/health-topics/kids-and-their-bones"
      ],
      [
        "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)",
        "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
      ]
    ]
  },
  "kosti-vrchol": {
    "id": "kosti-vrchol",
    "kind": "fakt",
    "topic": "Kosti",
    "claim": "Nejvíc kostní hmoty máme až kolem pětadvaceti, ne v patnácti.",
    "body": [
      "NIAMS uvádí, že kostní hmota se nabírá během růstu a u většiny lidí vrcholí v polovině až na konci dvacátých let. U mužů bývá vrchol vyšší a úbytek později pomalejší, mimo jiné proto, že ženy po menopauze přijdou o estrogen, který kost hlídá. Téměř celá dospělá kost se přestaví zhruba každých deset let.",
      "I po skončení růstu do výšky kost pořád vyměňuje materiál. Když je zatížená, nová vrstva se ukládá hustěji. Když je jen v klidu, přestavba umí hmotu ubírat. Patnáctiletý, který už vyrostl, proto nemá hotovou kost. Pětadvacetiletý, který přestal skákat, ji pořád může ovlivnit.",
      "Desetiletý cyklus přestavby znamená, že dnešní návyk se do kosti zapíše znovu a znovu. Čím dřív se nárazy a tah stanou zvykem, tím vyšší je strop, od kterého se později ubírá. Vápník na lžičce bez zátěže ten signál nenahradí."
    ],
    "sources": [
      [
        "NIAMS: Kids and Their Bones",
        "https://www.niams.nih.gov/health-topics/kids-and-their-bones"
      ],
      [
        "NIAMS: Osteoporosis in Men",
        "https://www.niams.nih.gov/health-topics/osteoporosis-men"
      ]
    ]
  },
  "artritida": {
    "id": "artritida",
    "kind": "fakt",
    "topic": "Klouby",
    "claim": "Při artróze pohyb bolest spíš zvládá, než by kloub dál ničil.",
    "body": [
      "Osteoartróza, lidově artróza, je opotřebení kloubu, při kterém bolí pohyb i klid. Americká doporučení k pohybové aktivitě píšou, že pravidelný pohyb lidem s ní pomáhá. Konkrétně 150 minut středně intenzivní aerobní aktivity týdně plus posilování zlepšuje zvládání bolesti, funkci a kvalitu života.",
      "Kloub potřebuje pohyb, aby se chrupavka proplachovala a sval kolem něj kloub držel. Když člověk z bolesti přestane chodit, sval slábne a další krok bolí víc. Běžná chůze a posilování jsou jiná dávka než roky profesionálních dopadů. Velmi vysoká nárazová zátěž u vrcholových sportovců už s vyšším rizikem artrózy kyčle a kolena souvisí, hlavně kvůli zraněním.",
      "Klid kloub nezachrání. Bolest je signál k úpravě cviku, ne automaticky k konci pohybu. Při silné bolesti patří plán k lékaři nebo fyzioterapeutovi. Princip ze směrnic je ale jasný: hýbat se v mezích, které kloub druhý den ještě snese."
    ],
    "sources": [
      [
        "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)",
        "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
      ]
    ]
  },
  "tehotenstvi-klid": {
    "id": "tehotenstvi-klid",
    "kind": "mytus",
    "topic": "Těhotenství",
    "claim": "Zdravé těhotenství není důvod přestat se hýbat.",
    "body": [
      "Při zdravém a běžně probíhajícím těhotenství je podle ACOG bezpečné v pohybu pokračovat nebo s ním začít. Pohyb nezvyšuje riziko samovolného potratu, nízké porodní hmotnosti ani předčasného porodu. WHO dochází k podobnému závěru: u žen bez kontraindikace nesouvisí s vyšším výskytem potratu, mrtvorozenosti ani komplikací porodu.",
      "Rada „ležet a šetřit se“ pochází z doby, kdy se každý otřes bral jako hrozba. Novější souhrny u běžné zátěže ukazují opak. Svaly, srdce i záda pracují dál a plod z klidu matky výhodu nemá. Výjimky existují. Krvácení, bolest na hrudi, závrať nebo pravidelné stahy jsou důvod hned přestat a ozvat se lékaři.",
      "Žena, která bez důvodu stráví těhotenství v klidu, ztrácí kondici a záda ji bolí víc. Žena, která chodí a plave, si drží sílu na porod i na měsíce po něm. Není to závod. Je to pokračování obyčejného pohybu, nebo velmi pozvolný start, a plán patří do prenatální poradny."
    ],
    "sources": [
      [
        "ACOG: Exercise During Pregnancy",
        "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"
      ],
      [
        "WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
      ]
    ]
  },
  "tehotenstvi-davka": {
    "id": "tehotenstvi-davka",
    "kind": "fakt",
    "topic": "Těhotenství",
    "claim": "V těhotenství je základ 150 minut svižného pohybu týdně, klidně po kouskách.",
    "body": [
      "WHO i ACOG doporučují ženám bez komplikací aspoň 150 minut středně intenzivní aerobní aktivity za týden. Střední intenzita znamená, že tep stoupne, člověk se může zpotit a ještě mluví, ale nezpívá. Minuty se dají rozdělit na pětkrát třicet, nebo na desetiminutové kusy.",
      "Kdo začíná, může podle ACOG začít na pěti minutách denně a každý týden přidat pět minut, dokud se nedostane na třicet. Pozvolný start chrání ženu, která před těhotenstvím nesportovala, před skokem, na který není zvyklá. Kratší kusy se sčítají, protože tělo nerozlišuje, jestli pohyb přišel v jednom bloku.",
      "ACOG mezi přínosy uvádí úlevu od bolesti zad a zácpy a to, že pohyb může snížit riziko těhotenské cukrovky, preeklampsie a císařského řezu. Slovo může je ve zdroji schválně. V podkladech WHO vyšlo u těhotenské cukrovky relativní riziko 0,71, interval 0,57 až 0,89, a nižší přírůstek hmotnosti v průměru o 1,14 kilogramu."
    ],
    "sources": [
      [
        "ACOG: Exercise During Pregnancy",
        "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"
      ],
      [
        "WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
      ]
    ]
  },
  "naznak": {
    "id": "naznak",
    "kind": "fakt",
    "topic": "Těhotenství",
    "claim": "Po třetím měsíci těhotenství necvičte vleže na zádech.",
    "body": [
      "WHO mezi bezpečnostními zásadami uvádí vyhnout se cvičení vleže na zádech po prvním trimestru. ACOG vysvětluje proč. Děloha v té poloze tlačí na velkou žílu, která vrací krev k srdci. Dlouhé nehybné stání zase nechává krev hromadit v nohou. Obojí může na chvíli snížit krevní tlak a přivodit slabost.",
      "Žíla, která sbírá krev z dolní poloviny těla, běží pod dělohou. Když na ni leží váha, průtok klesne a srdce má míň krve k vypumpování. V prvních měsících je děloha ještě malá, proto se omezení týká doby po třetím měsíci.",
      "Cviky vleže na zádech se zvedáním nohou do pozdějšího těhotenství nepatří. Patří tam cviky na boku, vsedě, v kleku nebo ve stoji. Když se v lehu zatočí hlava, stačí překulit se na bok. Není to panika. Je to mechanika cév, která se dá obejít polohou."
    ],
    "sources": [
      [
        "WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
      ],
      [
        "ACOG: Exercise During Pregnancy",
        "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"
      ]
    ]
  },
  "klouby-tehotenstvi": {
    "id": "klouby-tehotenstvi",
    "kind": "fakt",
    "topic": "Těhotenství",
    "claim": "V těhotenství jsou vazy volnější a těžiště jinde. Výskoky a jízda na kole jsou pak rizikovější.",
    "body": [
      "ACOG popisuje, že hormony v těhotenství uvolňují vazy. Klouby jsou pohyblivější a snáz se zraní, takže se mají vynechat trhavé a výskokové pohyby. Rostoucí břicho zároveň posouvá těžiště dopředu. Pánev a bedra nesou víc a rovnováha je horší. Proto je na obyčejném kole větší riziko pádu než na rotopedu.",
      "Volnější vaz pustí kloub dál, než je zvyklý. Když k tomu přidáte odraz nebo pád, šlacha a vaz dostanou ránu, kterou by jindy udržely. Posunuté těžiště znamená, že schod, který žena dřív nevnímala, najednou stačí k pádu. Voda při plavání část váhy nese, proto ACOG plavání mezi šetrné volby řadí.",
      "Těhotenství není zákaz pohybu. Je to důvod vynechat zbytečné riziko pádu a nárazu do břicha. Kontaktní sporty, sjezd a gymnastika ACOG odkládá. Chůze, plavání a rotoped zůstávají. Rovný povrch a pomalejší krok jsou součást cvičení."
    ],
    "sources": [
      [
        "ACOG: Exercise During Pregnancy",
        "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"
      ]
    ]
  },
  "panevni": {
    "id": "panevni",
    "kind": "fakt",
    "topic": "Těhotenství",
    "claim": "Svaly pánevního dna se v těhotenství vyplatí cvičit každý den.",
    "body": [
      "WHO u těhotných a u žen po porodu uvádí, že cvičení pánevního dna lze dělat denně, aby se snížilo riziko úniku moči. Je to vedle 150 minut aerobního pohybu a vedle posilování, ne místo nich. Po císařském řezu se má pohyb vracet postupně a po poradě s lékařem.",
      "Pánevní dno je skupina svalů, která drží močový měchýř a další orgány a při kašli nebo zátěži se stáhne. Těhotenství a porod tuhle skupinu zatíží vahou i průchodem dítěte. Cílené stahy ji učí zapnout se včas. Není to vidět zvenku, proto se cvik snadno vynechá, ačkoli zabere chvilku.",
      "Cvik neumí slíbit, že únik nepřijde nikdy. Doporučení ho ale dává právě jako prevenci. Po císařském řezu se nespěchá s během. Spěchá se s tím, zeptat se, kdy smí začít aspoň jemné stahy a chůze."
    ],
    "sources": [
      [
        "WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
      ]
    ]
  },
  "chuze-pady": {
    "id": "chuze-pady",
    "kind": "mytus",
    "topic": "Stárnutí",
    "claim": "Samotná pomalá procházka pádům se zraněním nestačí.",
    "body": [
      "Chůze je pro srdce, náladu i kosti cenná. Americká doporučení ale upozorňují, že samotná chůze nízké intenzity riziko zranění a zlomenin z pádů nejspíš nesnižuje. Nejlépe vycházejí programy z více složek: posilování, rovnováha, někdy nácvik chůze a středně intenzivní pohyb.",
      "Pád často přijde ve chvíli, kdy se tělo zakymácí a sval nohy nestihne přitáhnout. Pomalá chůze po rovné cestě tenhle reflex neučí. Stoj na jedné noze, vstávání ze židle a chůze pata–špička ano. Síla stehen pak dá energii krok zachránit.",
      "WHO proto lidem od 65 let přidává aspoň tři dny v týdnu cvičení rovnováhy a síly, aby se zlepšila soběstačnost a pádům se předcházelo. Kdo „přece chodí každý den“, může stejně spadnout doma o koberec. Ke chůzi patří pár minut rovnováhy a síly. Když na 150 minut aerobního pohybu zdraví nestačí, platí být aktivní podle možností, ne nedělat nic."
    ],
    "sources": [
      [
        "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)",
        "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
      ],
      [
        "WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
      ],
      [
        "CDC: pohyb pro lidi od 65 let",
        "https://www.cdc.gov/physical-activity-basics/guidelines/older-adults.html"
      ]
    ]
  },
  "rovnovaha": {
    "id": "rovnovaha",
    "kind": "fakt",
    "topic": "Stárnutí",
    "claim": "Od pětašedesáti patří rovnováha do týdne stejně jako chůze.",
    "body": [
      "WHO doporučuje lidem od 65 let stejnou aerobní dávku jako mladším dospělým a k tomu aspoň dva dny posilování. Navíc aspoň tři dny rozmanitého cvičení, které zdůrazní rovnováhu a sílu. Cíl je soběstačnost a méně pádů. CDC to překládá do příkladů: chůze pata–špička a vstávání ze sedu, vedle 150 minut střední aktivity.",
      "S věkem se zhoršuje cit v chodidle, rychlost záškubu svalu i síla, která pád vyrovná. Rovnovážné cviky tyhle věci znovu trénují v bezpečí, ne až na schodech. Tři dny nejsou náhoda. Jde o opakování, bez kterého se rovnováha neudrží, podobně jako se neudrží síla.",
      "Kdo rovnováhu trénuje, déle si sám dojde na záchod, do obchodu a ze židle. To je soběstačnost, ne sportovní výkon. Kuchyně na to stačí. Ruce jsou připravené chytit se, ne opírat se pořád."
    ],
    "sources": [
      [
        "WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
      ],
      [
        "CDC: pohyb pro lidi od 65 let",
        "https://www.cdc.gov/physical-activity-basics/guidelines/older-adults.html"
      ]
    ]
  },
  "sezeni": {
    "id": "sezeni",
    "kind": "fakt",
    "topic": "Sezení",
    "claim": "I pomalá chůze místo sezení má zdravotní přínos.",
    "body": [
      "Sedavé chování je bdělý čas vsedě, vleže nebo v polosedě s velmi nízkým výdejem, pod zhruba 1,5násobek klidové energie. WHO říká, ať dospělí, starší lidé i těhotné tenhle čas omezí a nahradí ho pohybem jakékoli intenzity, včetně lehké. Pomalá chůze už do sedavého chování nepatří.",
      "Dlouhé sezení drží svaly vypnuté a oběh pomalý. Lehký pohyb to přeruší, i když se u něj nezadýcháte. Směrnice zároveň neznají jedno číslo hodin, které by bylo bezpečné pro všechny, protože riziko závisí i na tom, kolik středního a intenzivního pohybu člověk stihne. Kdo sedí skoro pořád, má podle WHO dělat středního a intenzivního pohybu víc, než je běžné doporučení.",
      "Večerní trénink nevymaže celý den na židli. Pomůže, ale mezery mezi sezením taky. U dětí se má omezit hlavně rekreační čas u obrazovek, protože víc sezení u nich souvisí i s kratším spánkem. Není potřeba hodina. Je potřeba vyměnit kus sezení za jakýkoli pohyb."
    ],
    "sources": [
      [
        "WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
      ],
      [
        "WHO: Physical activity, přehled faktů",
        "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
      ]
    ]
  },
  "kratke-useky": {
    "id": "kratke-useky",
    "kind": "fakt",
    "topic": "Návyky",
    "claim": "I pár minut se počítá. Desetiminutové minimum už neplatí.",
    "body": [
      "Starší doporučení chtěla, aby se aerobní pohyb sčítal jen v blocích od deseti minut. WHO v podkladech z roku 2020 tuhle podmínku zrušila. Je střední jistota, že pohyb jakékoli délky souvisí s lepšími zdravotními výsledky. Americká směrnice z roku 2018 říká totéž: i krátká epizoda, třeba vyjít pár pater, se do součtu počítá.",
      "Dřív se myslelo, že tělo potřebuje nejdřív naskočit a teprve potom pohyb něco dělá. Měření čidly ukázala, že i krátké úseky střední a vysoké intenzity jdou do celkového prospěchu. Desetiminutové pravidlo lidi od pohybu spíš odhánělo. Kdo neměl souvislou půlhodinu, měl pocit, že nemá smysl začínat.",
      "Schody, cesta na zastávku a dvouminutová hra nejsou zbytky. Jsou to kusy týdne. Pořád platí, že víc pohybu udělá víc a že dospělý míří k 150 až 300 minutám střední intenzity. Cesta k tomu ale může být poskládaná z drobků. Jakékoli množství je lepší než žádné."
    ],
    "sources": [
      [
        "WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
      ],
      [
        "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)",
        "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
      ]
    ]
  },
  "test-reci": {
    "id": "test-reci",
    "kind": "fakt",
    "topic": "Návyky",
    "claim": "Střední tempo poznáte tak, že ještě mluvíte a už nezpíváte.",
    "body": [
      "Britská NHS popisuje střední intenzitu větou: ještě dokážete mluvit, ale nezazpíváte slova písničky. Dech i tep jsou rychlejší a je vám tepleji. Ministerstvo zdravotnictví používá stejnou pomůcku. Vysokou intenzitu pozná podle toho, že se dýchá zhluboka a rychle a bez zastavení zvládnete jen pár slov.",
      "Intenzita není rychlost na displeji. Je to poměr vaší práce k tomu, co vaše tělo zrovna umí. Stejná chůze je pro někoho střední a pro trénovaného lehká. Řeč to změří bez přístroje, protože dech, který zbývá na větu, odpovídá tomu, kolik kyslíku svaly právě berou. Stejnou zkoušku používá i ACOG u těhotných.",
      "Kdo celou procházku zpívá, je spíš na lehké intenzitě. Ta pořád nahrazuje sezení, ale do 150 minut střední intenzity se nepočítá celá. Kdo nemůže říct větu, je výš a takovou dávku stačí mít kratší. Ve směru WHO odpovídá 75 minut vysoké intenzity 150 minutám střední."
    ],
    "sources": [
      [
        "NHS: Benefits of exercise",
        "https://www.nhs.uk/live-well/exercise/exercise-health-benefits/"
      ],
      [
        "Ministerstvo zdravotnictví ČR: Kolik pohybu potřebujeme",
        "https://ministerstvozdravotnictvi.cz/magazin/pohyb/kolik-pohybu/"
      ],
      [
        "ACOG: Exercise During Pregnancy",
        "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"
      ]
    ]
  },
  "jeste-dnes": {
    "id": "jeste-dnes",
    "kind": "fakt",
    "topic": "Nálada a spánek",
    "claim": "Jeden úsek pohybu umí ještě tentýž den ztišit úzkost a projasnit myšlení.",
    "body": [
      "Americká doporučení říkají, že jediné sezení středního až intenzivního pohybu může ještě v ten den snížit krevní tlak, zlepšit citlivost na inzulin, zlepšit spánek, zmírnit příznaky úzkosti a zlepšit některé poznávací funkce. Při pravidelnosti jsou tyhle změny většinou větší. Snížení rizika nemocí přichází v řádu dnů až týdnů, ne až po letech.",
      "Pohyb hned mění průtok krve, hormony stresu i to, jak mozek filtruje podněty. Není potřeba čekat, až se změní váha nebo vytrvalost. Část účinku je chemie jednoho odpoledne. Proto má smysl vyjít ven i v den, kdy už to „nestihnete pořádně“.",
      "Není to léčba úzkostné poruchy. Je to páka, kterou směrnice berou vážně a která je po ruce. Když se opakuje, přidá se i lepší spánek a trvalejší klid krevního tlaku. Jeden úsek tedy není záloha za týden. Je to dnešní dávka."
    ],
    "sources": [
      [
        "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)",
        "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
      ]
    ]
  },
  "spanek-kvalita": {
    "id": "spanek-kvalita",
    "kind": "fakt",
    "topic": "Nálada a spánek",
    "claim": "Pravidelný střední pohyb zkracuje usínání a přidává hluboký spánek.",
    "body": [
      "Americká doporučení označují za silný důkaz, že střední až intenzivní pohyb zlepšuje kvalitu spánku u dospělých. Zkracuje čas, než člověk usne, i čas, kdy je po usnutí vzhůru. Umí přidat hluboký spánek a ubrat denní ospalost. WHO doplňuje, že spánek zlepšují jak jednotlivé úseky pohybu, tak pravidelná aktivita.",
      "Tělo, které přes den pracovalo, má jasnější rozdíl mezi dnem a nocí. Teplota, hormony a únava svalů se srovnají do vlny, která večer klesá. Spánek není jen vypnutí hlavy. Je to dohra dne. Když den nemá žádný živější pohyb, vlna je plošší a usínání se táhne.",
      "Večerní rituál pomáhá, ale chybí mu denní práce těla. Většina dní venku je víc než jeden dlouhý víkend. Není to prášek. Je to opakování, po kterém má tělo fyziologický důvod být unavené správným způsobem."
    ],
    "sources": [
      [
        "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)",
        "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
      ],
      [
        "WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
      ]
    ]
  },
  "nalada": {
    "id": "nalada",
    "kind": "fakt",
    "topic": "Nálada a spánek",
    "claim": "Pohyb umí zmírnit příznaky úzkosti ještě dnes a příznaky deprese spíš s pravidelností.",
    "body": [
      "WHO řadí zmírnění příznaků deprese a úzkosti mezi hlavní přínosy pohybu u dospělých. Americká doporučení rozlišují tempo. Jedno cvičení může úzkost ztišit ještě ten den, zatímco ústup depresivních příznaků se objevuje spíš tehdy, když se pohyb opakuje.",
      "Úzkost je často tělesná: tep, dech, napětí. Pohyb těm signálům dá úkol a pak je nechá opadnout. Depresivní příznaky souvisejí s delším rytmem spánku, aktivity a odměny, proto jedna procházka nestačí jako celý plán. Opakování ten rytmus vrací. Směrnice proto mluví o příznacích, ne o vyléčení diagnózy.",
      "Špatný den se dá zmenšit deseti minutami venku. Špatné týdny potřebují, aby pohyb v kalendáři zůstal, i když se nechce. Když smutek nebo úzkost trvají, pohyb je jedna věc a druhá je říct to někomu a zajít k lékaři. Čekat, že sport depresi zažene, a proto nevyhledat pomoc, je opačná chyba."
    ],
    "sources": [
      [
        "WHO: Physical activity, přehled faktů",
        "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
      ],
      [
        "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)",
        "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
      ]
    ]
  },
  "deti-60": {
    "id": "deti-60",
    "kind": "fakt",
    "topic": "Děti",
    "claim": "Dětem patří v průměru hodina živějšího pohybu denně, sečtená za celý týden.",
    "body": [
      "Pro věk 5 až 17 let WHO doporučuje v průměru 60 minut středního až intenzivního pohybu denně, většinou aerobního, v součtu za týden. Není to příkaz mít každý den přesně stejných šedesát minut. Podklady říkají, že studie používaly práh průměru, ne minimum v každém jednotlivém dni.",
      "Alespoň tři dny v týdnu má být pohyb intenzivní a má posilovat svaly a kosti. Srdce, kost i mozek dětí reagují na součet a na občasnou vyšší intenzitu, ne na to, jestli neděle vyšla přesně jako úterý. Průměr dovolí, aby jeden den pršelo a druhý se dohnalo. Tři dny síly a kostí zůstávají, protože právě ty tkáně potřebují opakovaný signál.",
      "Praktický účet je sedmkrát šedesát, tedy 420 minut týdně, plus skoky nebo lezení aspoň třikrát. Americké CDC pro věk 6 až 17 let formuluje cíl přísněji jako 60 minut každý den. Oba směry se shodnou na tom, že hodina živého pohybu je měřítko, ne strop. Nedělní výlet sám průměr nesplní."
    ],
    "sources": [
      [
        "WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
      ],
      [
        "CDC: doporučený pohyb podle věku",
        "https://www.cdc.gov/physical-activity-basics/guidelines/"
      ]
    ]
  },
  "predskolaci": {
    "id": "predskolaci",
    "kind": "fakt",
    "topic": "Děti",
    "claim": "Předškolák potřebuje za den aspoň tři hodiny různého pohybu, z toho hodinu živějšího.",
    "body": [
      "WHO pro děti ve věku 3 až 4 roky doporučuje aspoň 180 minut různých pohybových aktivit denně. Z toho aspoň 60 minut má být střední až vysoká intenzita, rozložená do dne, a víc je lepší. Sedavý čas u obrazovky nemá přesáhnout hodinu a méně je lepší.",
      "U dětí od jednoho do dvou let je také aspoň 180 minut pohybu různé intenzity. U ročních se obrazovka nedoporučuje vůbec a u dvouletých je strop hodina. Malé dítě se učí svět pohybem. Hodina kroužku tenhle účet nesplní, když zbytek dne stráví v kočárku nebo u videa.",
      "Živější kus, běh a hra, zatíží srdce a kosti. Zbytek může být lezení, chůze a obyčejné hraní. Obrazovka ten čas nenahradí, proto má strop už v předškolním věku, přísnější než později."
    ],
    "sources": [
      [
        "WHO: doporučení pro děti do 5 let, 2019 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/60a1cbaa-2bef-4251-9557-e52ce22112b3/content"
      ]
    ]
  },
  "konkretni-sval": {
    "id": "konkretni-sval",
    "kind": "fakt",
    "topic": "Svaly",
    "claim": "Posílí jen sval, který opravdu pracuje.",
    "body": [
      "Americká doporučení píšou, že účinek posilování je omezený na svaly, které právě dělají práci. Proto se mají procvičit nohy, boky, záda, břicho, hrudník, ramena i paže. Odpor může být činka, guma nebo vlastní tělo. Není potřeba posilovna. Je potřeba, aby v týdnu přišel signál na každou velkou partii.",
      "Sval roste a sílí tam, kde opakovaně táhne nebo brzdí. Sousední sval o tom nedostane zprávu. Kdo celý rok dělá jen břicho, má silnější břicho a pořád slabé nohy na schody. Kdo jen běhá, má vytrvalost a pořád slabý úchop i záda na zvednutí dítěte. Specifičnost je důvod, proč „nějaký pohyb“ sílu celého těla nezajistí.",
      "Dospělým WHO i americké směrnice říkají aspoň dva dny v týdnu na všechny hlavní skupiny. Dětem aspoň tři dny v rámci jejich pohybu. Dva krátké dny přebijí jeden náhodný víkend v posilovně jednou za měsíc. Když cvik jde snadno dvanáctkrát a pořád čistě, zpomalí se spouštění nebo se přidá odpor."
    ],
    "sources": [
      [
        "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)",
        "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
      ],
      [
        "WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
      ]
    ]
  },
  "zvolna": {
    "id": "zvolna",
    "kind": "fakt",
    "topic": "Zranění",
    "claim": "Zranění často udělá skok v dávce, ne pohyb sám.",
    "body": [
      "Americká doporučení píšou, že riziko úrazu kostí, svalů a kloubů souvisí s mezerou mezi tím, co tělo umí, a tím, co po něm najednou chcete. Když se má dávka zvýšit, má se zvýšit postupně, ať je startovní úroveň jakákoli. Neaktivní lidé mají začít nízko a pomalu: nižší intenzita, pak častěji, pak déle.",
      "Tkáň se přizpůsobuje zátěži, kterou opakuje. Nová dávka, která je o kus dál, přijde dřív, než se vaz, šlacha a kost stihnou předělat. Stejný výlet, který zvládne člověk zvyklý chodit, zraní člověka, který vstal rovnou na horu. Postup není slabost. Je to způsob, jak mezeru zmenšit dřív, než skočí.",
      "Pondělní předsevzetí „od zítra každý den hodinu“ je častý scénář úrazu i konce chuti. Lepší je tento týden polovina toho, co chcete za měsíc. Platí to pro děti, které po zimě naskočí do kroužku, i pro dospělé po nemoci. Návrat po pauze je nový start, ne pokračování tam, kde jste skončili v létě."
    ],
    "sources": [
      [
        "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)",
        "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
      ]
    ]
  },
  "propriocepce": {
    "id": "propriocepce",
    "kind": "fakt",
    "topic": "Zranění",
    "claim": "Cvičení rovnováhy ve studiích snížilo sportovní zranění zhruba na polovinu.",
    "body": [
      "V metaanalýze Lauersena a kolegů mělo cvičení propriocepce, tedy vnímání polohy a rovnováhy, relativní riziko zranění 0,550. Interval byl 0,347 až 0,869. To je zhruba polovina rizika proti srovnání, i když interval je širší než u silového tréninku. Není to nula. Je to posun, který se ve studiích opakoval.",
      "Kotník a koleno se zraní, když tělo pozdě zjistí, že se kloub hýbe špatným směrem. Rovnovážné cviky tenhle odhad trénují na malé ploše a v bezpečí. Sval se naučí přitáhnout dřív, než je pozdě. Proto se rovnováha objevuje i v rozcvičkách typu FIFA 11+, které zranění ve fotbale snižovaly.",
      "Není to jen stoj na jedné noze pro seniory. Hráč, který jen běhá a nikdy nestojí na jedné noze, má rychlost a nemá pojistku při doskoku. Pár minut rovnováhy po tréninku je levnější než týden bez kotníku."
    ],
    "sources": [
      [
        "Lauersen, Bertelsen a Andersen, British Journal of Sports Medicine 2014",
        "https://pubmed.ncbi.nlm.nih.gov/24100287/"
      ]
    ]
  },
  "kosti-90": {
    "id": "kosti-90",
    "kind": "fakt",
    "topic": "Kosti",
    "claim": "Pohyb umí zpomalit úbytek kostní hustoty. Ve studiích se změna ukazuje už kolem 90 minut týdně.",
    "body": [
      "Americká doporučení píšou, že častý úbytek hustoty kostí s věkem lze pravidelným pohybem zpomalit. Platí to pro programy aerobního pohybu, posilování a aktivit, které kost zatěžují, ve střední nebo vysoké intenzitě. Rozptyl dávek ve studiích je široký. Podstatné změny podle textu začínají už kolem 90 minut týdně.",
      "Kostní hustota říká, kolik minerálu je v kosti uloženo. Když kost cítí tah a náraz, zpomalí odbourávání a podrží víc. Devadesát minut nejsou celé dny v posilovně. Jsou to třeba tři půlhodiny svižné chůze, tance nebo cvičení se zátěží.",
      "Věta se týká zpomalení úbytku, ne toho, že by 90 minut splnilo všechny ostatní cíle. Pro srdce dospělých pořád platí 150 až 300 minut. Kdo přidá i posilování, trefí zároveň sval, který kost tahá a při pádu ji chrání."
    ],
    "sources": [
      [
        "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)",
        "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
      ]
    ]
  },
  "obrazovka": {
    "id": "obrazovka",
    "kind": "fakt",
    "topic": "Děti",
    "claim": "U dětí souvisí víc sezení s kratším spánkem.",
    "body": [
      "WHO u dětí a dospívajících spojuje větší množství sezení s větším množstvím tělesného tuku, horší zdatností, horším chováním vůči druhým a s kratším spánkem. Doporučení zní sezení omezit, zejména rekreační čas u obrazovek. Přesný minutový strop pro věk 5 až 17 let z důkazů nevyčíslili. U předškoláků strop je: hodina, a méně je lepší.",
      "Sezení u obrazovky často sahá do hodiny, kdy má tělo zhasínat. Světlo a příběh drží pozornost vzhůru a svaly mezitím nedostaly denní práci, po které se lépe usíná. V podkladech WHO delší čas u televize a u obrazovek souvisel s kratším spánkem. U počítačových her se v citovaném přehledu stejná souvislost nenašla, takže nejde o každé kliknutí stejně. Širší závěr o sezení a spánku zůstává.",
      "Poslední hodina před spaním je kus, který jde ubrat nejdřív. Přes den pak pohyb, který sezení nahradí. Není potřeba dokonalý zákaz. Je potřeba, aby obrazovka nespolkla hodinu, ve které má přijít spánek, a aby den měl i běh, hru a chůzi."
    ],
    "sources": [
      [
        "WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
      ],
      [
        "WHO: doporučení pro děti do 5 let, 2019 (PDF)",
        "https://iris.who.int/server/api/core/bitstreams/60a1cbaa-2bef-4251-9557-e52ce22112b3/content"
      ]
    ]
  }
}
  };
})(typeof window !== "undefined" ? window : globalThis);
