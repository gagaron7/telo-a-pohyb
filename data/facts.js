/* Banka pro Fakt dne.
   LAUNCH = 2026-11-30 (Europe/Prague).
   Den D (počet dní od startu) ukazuje ORDER[D], pokud D < ORDER.length.
   Až kalendář banku přeroste, jede se ORDER[D % CYCLE], kde CYCLE je délka
   ORDER v den, kdy první kolo skončilo. Tu délku pak nezměníte.
   Nový fakt přidejte na KONEC pole ORDER dřív, než kalendář dojde na konec.
   Minulé dny se tím neposunou, protože používají přímý index, ne modulo.
   Nikdy nevsouvejte doprostřed a neměňte pořadí. */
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
    "image": "images/rust-posilovani.svg",
    "claim": "Činky dětem růst do výšky neuberou.",
    "myth": "Když dítě posiluje, přestane růst.",
    "means": "Posilování znamená, že sval pracuje proti odporu. Odpor může být činka, guma, lavice nebo vlastní tělo při kliku a dřepu. U dětí nejde o rekordy, ale o učení pohybu. Tělo pořád roste do výšky podle dědičnosti, jídla a spánku. Silový trénink tenhle plán růstu nevypne.",
    "why": "Obava vznikla z toho, že u rostoucí kosti jsou růstové chrupavky měkčí než hotová kost. Vypadá to, jako by je zátěž mohla „zavřít“. Prospektivní studie dětského posilování ale poranění růstové chrupavky neukázaly. Stanovisko NSCA i britské UKSCA říká, že není vědecký důkaz, že by rozumné posilování zhoršilo růst nebo ubralo dospělou výšku. Naopak zátěž kostem pomáhá ukládat minerály.",
    "leads": "Dítě, které se posilování bojí, přijde o sílu, kterou pak potřebuje při doskocích, pádech i v běžném sportu. Když cvičí s někým, kdo hlídá techniku, a nezvedá maximum „na krev“, riziko je nízké a síla roste nad to, co by přinesl samotný věk. Metaanalýzy, na které se NSCA odvolává, našly střední až větší přírůstek síly.",
    "tip": "Domluvte si dvakrát týdně krátké kolo: dřepy ke židli, výstupy na schod, klik o stůl a přítah gumy. Dospělý je u toho a zastaví cvik, který dítě nezvládá čistě. Žádné závody, kdo zvedne nejvíc.",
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
    "image": "images/chrupavka.svg",
    "claim": "Růstovou chrupavku neničí samotná činka, ale špatná technika a zvedání nadoraz.",
    "myth": "Každé posilování dětem ničí růstové ploténky.",
    "means": "Růstová chrupavka je měkčí místo u konce dlouhé kosti, kde kost ještě přirůstá. Je citlivější na opakované nárazy a na špatně vedený pohyb než hotová kost. To ale není totéž jako zákaz posilování. NSCA píše, že v prospektivních studiích dětského posilování se zranění téhle chrupavky neobjevilo.",
    "why": "Staré kazuistiky ze sedmdesátých a osmdesátých let popisovaly úrazy u dospívajících, kteří zvedali maximální váhy, měli špatnou techniku, nebo u nich nikdo dospělý nestál. Šlo o nehody z podmínek, ne o důkaz, že řízený trénink ploténky zavírá. Mladší děti mají růstovou chrupavku vůči některým střihovým silám dokonce odolnější než dospívající.",
    "leads": "Strach z plotének často vede k tomu, že dítě nedostane žádnou silovou průpravu a pak skáče a dopadá bez přípravy. Bezpečnější cesta je opačná: málo opakování na začátku, váha, kterou cvik ještě vypadá čistě, a dospělý, který zastaví soutěž. Maximální pokusy „kdo dá víc“ do školní tělocvičny nepatří. Když cvik bolí v kloubu a ne ve svalu, je to důvod přestat, ne důvod přidat váhu.",
    "tip": "Až bude dítě chtít činky, začněte vlastní vahou a gumou. Jedno pravidlo pro celou rodinu: jakmile se záda kulatí nebo kolena sjíždějí dovnitř, váha je moc velká a cvik se zjednoduší.",
    "sources": [
      [
        "NSCA: Youth resistance training, stanovisko 2009 (PDF)",
        "https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"
      ]
    ]
  },
  "sila-nad-vek": {
    "id": "sila-nad-vek",
    "kind": "fakt",
    "topic": "Síla",
    "image": "images/sila-nad-vek.svg",
    "claim": "Děti umí zesílit víc, než by jim přidal jen samotný růst.",
    "myth": "",
    "means": "I bez tréninku děti sílí, protože rostou. Proto krátký a lehký program nemusí být od růstu vůbec rozeznat. Když je ale zátěž dost dlouhá a dost výrazná, přibývá síla nad tenhle přirozený trend. NSCA to shrnuje tak, že děti a dospívající sílu zvýší, pokud má program dostatečnou intenzitu, objem i délku.",
    "why": "Sval i nervová soustava se učí zapojit víc vláken a lépe je časovat. U dětí je velká část přírůstku právě v tom „řízení“, ne v tom, že by sval najednou vypadal jako u kulturisty. Dvě metaanalýzy, které stanovisko cituje, měly průměrné velikosti účinku 0,57 a 0,75. To je v řeči výzkumu střední až větší posun.",
    "leads": "Dítě, které jen roste, má sílu svých vrstevníků. Dítě, které se navíc učí zvedat, tahat a držet, má rezervu pro sport, pro nošení batohu i pro pád, ze kterého se chce zvednout. Síla se ale bez opakování zase ztrácí směrem k tomu, co by dítě mělo jen z růstu. Proto má smysl vracet se k ní víc než jednou za sezonu.",
    "tip": "Vyberte čtyři cviky na celé tělo a dělejte je dvakrát týdně po dobu aspoň dvou měsíců. Zapisujte jen počet čistých opakování, ne kila na hrdinství. Až cvik vypadá lehce a čistě, přidejte opakování, ne skok ve váze.",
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
    "image": "images/dohled.svg",
    "claim": "Dětské posilování je podle NSCA poměrně bezpečné, když je někdo učí a hlídá.",
    "myth": "",
    "means": "Stanovisko NSCA staví bezpečnost na dvou slovech: dobře postavený a dohlížený program. Dítě nemá samo zkoušet, co unese. Dospělý vybere cvik, který odpovídá síle a koordinaci, a zastaví ho, když se rozpadá technika. V takovém rámci je posilování pro mládež poměrně bezpečné a sílu i výkon umí zlepšit.",
    "why": "Většina vážných příhod v literatuře nevznikla u řízeného cvičení, ale tam, kde se zvedalo maximum, technika byla špatná, nebo chyběl dohled. Růstová chrupavka je zranitelná právě při opakovaném špatném pohybu. Dohled není ozdoba. Je to podmínka, kvůli které se z rizika stává cvičení.",
    "leads": "Rodina, která nechá činky v garáži „ať si dítě zkusí“, hraje jinou hru než rodina, která cvičí spolu deset minut. Společné cvičení navíc drží techniku i náladu. Dítě, které cvičení baví a rozumí mu, u něj zůstane. Samotný zákaz ze strachu ho nepřipraví na sport, kde se skáče a dopadá. Jedna společná řada cviků je lepší než tiché experimentování za zavřenými dveřmi.",
    "tip": "Cvičte ve stejné místnosti. Jeden dospělý komentuje jen jednu věc najednou, třeba „kolena nad špičky“. Když je v místnosti víc dětí, ať se střídají a neopravují se navzájem křikem.",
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
    "image": "images/strecink.svg",
    "claim": "Dlouhé statické protažení před sportem zraněním samo nezabrání.",
    "myth": "Když se před zápasem pořádně vytáhnu, nic si neudělám.",
    "means": "Statický strečink je pozice, ve které sval podržíte v protažení. Lidé od něj čekají, že sval „připraví“ a úraz se mu vyhne. Velká metaanalýza náhodných studií v British Journal of Sports Medicine to u strečinku nepotvrdila. Relativní riziko zranění bylo 0,963 a interval 0,846 až 1,095. Interval zahrnuje jedničku, tedy „bez rozdílu“.",
    "why": "Zranění při sportu často vzniká ve chvíli, kdy sval nestihne udržet kloub, nebo když je zatížení nové a velké. Dlouhé protažení tuhle pohotovost nezvýší. Naopak programy, které sval posílily, riziko snížily výrazně: relativní riziko 0,315, interval 0,207 až 0,480. Kombinované programy a cvičení rovnováhy také vycházely lépe než samotný strečink.",
    "leads": "Kdo před tréninkem jen stojí v předklonu, má pocit, že pro prevenci něco udělal, a přitom vynechal to, co ve studiích opravdu snižovalo úrazy. Protažení může patřit k večernímu uvolnění nebo k dlouhodobé pohyblivosti. Jako jediná pojistka před zápasem nestačí. Pojistka, která ve studiích fungovala, byla síla a příprava, která sílu a rovnováhu obsahuje.",
    "tip": "Před pohybem dejte pět minut chůze a pak dřepy, výpady a lehké poskoky. Dlouhé tahy „až to bolí“ si nechte na jindy, ne jako jedinou přípravu.",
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
    "image": "images/sila-zraneni.svg",
    "claim": "Silový trénink ve studiích srazil sportovní zranění zhruba na třetinu.",
    "myth": "",
    "means": "Stejná metaanalýza, která u strečinku nenašla ochranu, našla u silového tréninku relativní riziko 0,315. Interval spolehlivosti byl 0,207 až 0,480, tedy celý pod jedničkou. Autoři to shrnuli tak, že silový trénink snížil sportovní zranění na méně než třetinu. Šlo o 25 studií, 26 610 lidí a 3 464 zranění.",
    "why": "Silnější sval a šlacha lépe podrží kloub, když přijde náhlá změna směru nebo dopad. Trénink také učí tělo zvládat zátěž, kterou by jinak potkalo poprvé až v zápase. Proto vycházel účinek u akutních úrazů i u úrazů z přetížení. Není to amulet. Je to opakovaná příprava tkáně na to, co ji pak čeká.",
    "leads": "Tým, který posiluje, nemá jistotu nulových úrazů. Má ale ve studiích výrazně míň úrazů než tým, který jen protahuje nebo jen hraje. Pro rodinu z toho plyne jednoduchá věc: část týdne má patřit síle, ne jen hře. Děti i dospělí. A postupně, ne jednorázovým „doháněním“ před turnajem. Posilování proto patří do týdne i těm, kdo „jen“ hrají.",
    "tip": "Vyberte dva dny, kdy se nehraje zápas, a dejte na ně dřep, výpad, přítah a výdrž břicha. Stačí tolik opakování, aby poslední byla těžká, ale pořád čistá.",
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
    "image": "images/rozcvicka.svg",
    "claim": "Rozcvička, která chrání, není jen klus. Obsahuje sílu, rovnováhu a dopady.",
    "myth": "",
    "means": "Program FIFA 11+ je rozcvička pro fotbal, ve které se běhá, ale taky se posiluje, balancuje a skáče s důrazem na dopad. Metaanalýza šesti studií u rekreačního a nižšího fotbalu našla u téhle novější verze incidence rate ratio 0,61, interval 0,48 až 0,77. To je zhruba o 39 % míň zranění. Starší, kratší verze FIFA 11 ten účinek neukázala.",
    "why": "Klasické proběhnutí zvedne tep, ale nenaučí koleno a kotník, jak dopadnout. 11+ přidává právě ty úkoly, při kterých se zranění v zápase stávají. Studie byly u lidí, kteří nehrají nejvyšší soutěž, a sledovaly hodiny na hřišti. Není to tedy slib pro profesionální kádr ani pro každý sport stejnými procenty. Je to důkaz, že obsah rozcvičky rozhoduje.",
    "leads": "Kdo před tréninkem jen dvakrát oběhne hřiště, je teplý, ale nepřipravený na změnu směru. Rodina i školní družstvo můžou okopírovat princip, i když nehrají fotbal: zahřát, pak výpady, stoj na jedné noze a pár kontrolovaných doskoků. Až potom hra.",
    "tip": "Sestavte si tříminutové kolečko a dejte ho na ledničku: chůze, výpad na každou nohu, stoj na jedné, a pět tichých doskoků. Děláte ho před každou hrou, ne jen když zbude čas.",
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
    "image": "images/kyselina.svg",
    "claim": "Bolest svalů druhý den nedělá kyselina mléčná, která v těle zůstala.",
    "myth": "Svaly bolí, protože jsou zalité kyselinou mléčnou.",
    "means": "Při tuhé práci sval tvoří laktát. Lidé tomu říkají kyselina mléčná a čekají, že právě ona bolí ještě zítra. Přehledy k opožděné svalové bolesti, zvané DOMS, tuhle teorii odmítají kvůli času. Hladina laktátu se vrací k původu zhruba do hodiny. Bolest na dotek a při pohybu přichází až později a často je nejhorší další den.",
    "why": "Kdyby šlo o laktát, bolelo by to nejvíc tam, kde ho vzniklo nejvíc. Přitom zkracující, soustředná práce laktát vyrábí víc a opožděnou bolest skoro nedělá. Brzdící, excentrická práce, třeba sběh z kopce, laktát zvedne míň a bolest ano. Klasický pokus s během po rovině a z kopce to ukázal už v osmdesátých letech a novější přehledy se o něj opírají.",
    "leads": "Kdo druhý den cítí svaly, nemá v nich „jed“ z poslední minuty tréninku. Má tkáň, která se potkala s neznámým brzděním. Protřepání a „vypocení kyseliny“ tenhle typ bolesti nevymaže. Pomůže spíš to, že příště podobnou zátěž přidáte po kouskách, a že bolest nečtete jako důkaz špatného tréninku.",
    "tip": "Až půjdete poprvé po dlouhé době z dlouhého kopce, zkraťte trasu. Druhý den čekejte citlivost, ne důkaz, že jste si zničili sval. Lehká procházka je v pořádku, další tvrdý sběh hned ne.",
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
    "image": "images/brzdeni.svg",
    "claim": "Sval nejvíc bolí po pohybu, při kterém brzdí, ne po tom, při kterém jen tlačí.",
    "myth": "",
    "means": "Když sval pod zátěží povoluje a prodlužuje se, říká se tomu excentrická práce. Je to sběh, dosednutí do dřepu nebo spouštění činky. Právě tenhle typ pohybu, hlavně když je nový, souvisí s opožděnou bolestí. Soustředná práce, kdy sval jen zkracuje a zvedá, bolest druhý den spouští mnohem míň, i když je metabolicky náročná.",
    "why": "Při brzdění se část vláken a jejich obalů potká se silou, na kterou nejsou zvyklá. Sval a jeho čidla pak několik hodin až dní hlásí citlivost. Přehled v Journal of Physiological Sciences dodává, že viditelné poškození pod mikroskopem není nutná podmínka. Bolest umí vzniknout i cestou růstových faktorů v samotném vlákně. Poškození stačí, ale není jediná cesta.",
    "leads": "Trénink, který jen zvedá a nikdy nespouští, tělo na život nepřipraví. Schody dolů, doskok i položení nákupu jsou brzdění. Když je přidáte poprvé ve velkém, přijde bolest. Když je přidáváte často a po mále, tělo si zvykne a další stejná dávka už bolí míň. To není výmluva, to je důvod začínat kratší trasou.",
    "tip": "V jednom tréninku dejte vědomě pomalé spouštění: tři vteřiny dolů při dřepu ke židli. Pět opakování stačí. Druhý den si sval připomeňte procházkou, ne dalším kopcem.",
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
    "image": "images/lokalni-tuk.svg",
    "claim": "Sedy-lehy nespalují tuk z břicha. Tuk se neodebírá z místa, které zrovna cvičíte.",
    "myth": "Kdo maká na břicho, zhubne na břiše.",
    "means": "Představa zní lákavě: cvičím jednu partii a tuk vedle ní mizí. Říká se tomu lokální spalování. Metaanalýza 13 kontrolovaných studií u 1 158 lidí ve věku 14 až 71 let srovnávala procvičenou končetinu s tou druhou, která odpočívala. Souhrnný účinek byl −0,03, interval −0,10 až 0,05, p = 0,508. Rozdíl v tuku u svalu, který pracoval, se neukázal.",
    "why": "Sval při práci pálí palivo, které mu přinese krev, ne tukovou vrstvu, která leží nad ním jako sklad. Tuk se uvolňuje z tukových buněk do oběhu podle hormonů a celkové energetické bilance, ne podle toho, který sval se zrovna hýbe. Studie zahrnovaly různé programy i různé lidi a výsledek byl pořád stejný: lokální úbytek se nekonal.",
    "leads": "Hodina zkracovaček zpevní sval břicha, když je jich dost a technika drží. Břišní tuk tím sama neodebere. Kdo chce měnit množství tuku, potřebuje pohyb celého těla a to, kolik energie za den přijme a vydá. Kdo chce silnější střed těla kvůli zádům a sportu, sedy-lehy nebo lepší varianty pořád dávají smysl. Jen čekají jiný výsledek.",
    "tip": "Necvičte „partii na hubnutí“. Dejte do týdne chůzi nebo hru, která zadýchá, a dvakrát cviky na celé tělo včetně středu. Měřte oblečení a sílu, ne centimetry jednoho místa po týdnu.",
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
    "image": "images/pot.svg",
    "claim": "Větší pot neznamená, že jste právě spálili víc tuku.",
    "myth": "Kdo se víc potí, víc hubne.",
    "means": "MedlinePlus popisuje pot jako čirou slanou tekutinu, kterou žlázy v kůži vypouštějí proto, aby se tělo ochladilo. Víc potu je normální v horku, při cvičení, při úzkosti nebo při horečce. Pot tedy hlásí teplotu a námahu, ne účet za tuk. Kapka na čele není tuk, který právě opustil břicho.",
    "why": "Tělo se při práci zahřívá a chlazení řeší odparem vody z kůže. Kolik vody odejde, záleží na horku, oblečení, vlhkosti vzduchu i na tom, jak je kdo zvyklý se potit. Dva lidé mohou udělat stejnou práci a jeden bude mokrý a druhý skoro suchý. Energetický výdej je o práci svalů, ne o tom, kolik slané vody steklo na podlahu.",
    "leads": "Sauna, igelit nebo vrstvy oblečení „ať to teče“ zvednou pot a váha na druhý den může klesnout o vodu. Jakmile se napijete, voda se vrátí. Kdo hubnutí měří ručníkem, měří špatnou věc a ještě riskuje přehřátí. Správná otázka zní, jestli pohyb trval dost dlouho a byl dost živý, ne jestli je tričko mokré.",
    "tip": "Cvičte v oblečení, ve kterém vám není vedro navíc. Pijte, když máte žízeň, a pokrok sledujte na tom, co zvládnete, ne na tom, jak moc jste se zpotili.",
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
    "image": "images/vnejsi-pozornost.svg",
    "claim": "Pohyb se lépe učí, když koukáte na výsledek, ne na vlastní loket.",
    "myth": "",
    "means": "Vnější pozornost znamená soustředit se na účinek pohybu: kam letí míč, jak zní dopad, kam má dojít činka. Vnitřní pozornost kouká do těla: „ohněte koleno, zvedněte loket“. Metaanalýza 73 studií u výkonu našla pro vnější pozornost Hedgesovo g 0,264. U zapamatování to bylo 0,583 a u přenosu do nové situace 0,584. Věk, zdraví ani úroveň dovednosti ten rozdíl nestíraly.",
    "why": "Když mozek hlídá každý kus těla, pohyb se rozpadne na návod a svaly se zapojí zbytečně tvrdě. Když hlídá cíl, řízení se víc podobá tomu, jak pohyb používáme venku. Doplňková analýza ukázala i úspornější práci svalů. Vzdálenější cíl, třeba let míče místo pohybu ruky, vycházel ještě o něco lépe, g 0,224.",
    "leads": "Rada „dívej se na nohy“ často pohyb zhorší právě ve chvíli, kdy ho chceme opravit. Lepší věta míří ven: „polož míč do rohu“, „dokrokni potichu“, „činka ať skončí u stropu“. Platí to u dětí i u dospělých, u začátečníků i u lidí, kteří už dovednost umí. Není to jediná rada na světě, ale je to ta, která ve studiích opakovaně vyhrává nad radou do těla.",
    "tip": "Příště místo „zvedni koleno“ řekněte „ťukni kolenem do mé dlaně“ nebo „hoď pytlík na židli“. Jedna věta, jeden cíl venku z těla.",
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
    "image": "images/spanek-pamet.svg",
    "claim": "Nový pohyb se do paměti ukládá i v noci, ne jen při samotném tréninku.",
    "myth": "",
    "means": "Po nácviku dovednost často ještě přes noc „dozraje“. Přehled motorického představování shrnuje, že spánek hraje podstatnou roli v upevnění výkonu po skutečném cvičení. Laboratorní studie našly podobné noční přírůstky i po tom, co lidé pohyb jen pečlivě prošli v hlavě. Krátký spánek přes den, který obsahoval aspoň lehký spánek, uměl u představovaného pohybu pomoct taky.",
    "why": "Během spánku mozek přehrává čerstvé stopy a spojuje je, aniž byste museli cvik znovu dělat. Není to magie polštáře. Je to pokračování učení v klidu. Když po nácviku hned přijde další, úplně jiný úkol, může se čerstvá stopa přepsat. Noc mezi učením a dalším použitím proto není ztracený čas.",
    "leads": "Dítě, které odpoledne zkouší nový hod a večer má krátký spánek, má šanci že ráno hod sedí líp. Dospělý, který se novou dovednost učí pozdě v noci a pak ještě hodinu kouká na jiný pohyb, si tuhle výhodu bere. Trénink nekončí posledním opakováním. Končí až tím, že tělo dostane spánek.",
    "tip": "Novou dovednost dávejte dřív během dne, ne jako poslední věc před půlnocí. Večer už jen klidně zopakujte pohyb v hlavě a běžte spát v podobnou hodinu jako včera.",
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
    "image": "images/michani.svg",
    "claim": "Střídání variant dospělým pomáhá si dovednost udržet. U malých dětí ten efekt skoro mizí.",
    "myth": "",
    "means": "Když se pořád dokola opakuje jedna verze cviku, jde učení na místě lehce. Když se verze střídají, je to těžší a vypadá to hůř. Metaanalýza z roku 2024 ale u zapamatování našla u střídání střední přínos. V laboratoři byl výrazný. V běžném sportu byl téměř zanedbatelný. U dospělých a starších byl, u mladých účastníků byl malý a statisticky nevyšel.",
    "why": "Střídání nutí mozek pokaždé znovu vybrat plán pohybu, místo aby jel podle jedné šablony. Tenhle „odpor“ učení zpomalí a paměť pak drží líp. U dětí je učení jinak rozjeté a studie tenhle trik spolehlivě neukazují. Není tedy pravda, že by škola měla malým dětem zakázat opakování. Není ani pravda, že by dospělý měl celou hodinu jet jedinou variantu a čekat, že mu zůstane.",
    "leads": "Dospělý, který se učí hod, servis nebo krok, a dělá pořád totéž, se na tréninku cítí dobře a za týden je zaskočený. Lepší je střídat vzdálenost, stranu nebo tempo. U dítěte na prvním stupni klidně nechte delší série stejného úkolu a pestrost dávejte do hry, ne do umělého míchání po každém pokusu.",
    "tip": "Dospělí v rodině: tři hody na blízko, tři na dálku, tři levou. Děti: nejdřív ať se strefí do jednoho koše, a až to jde, koš posuňte. Nemíchejte jim úkol dřív, než jeden opravdu chytnou.",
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
    "image": "images/predstava.svg",
    "claim": "Představa pohybu pomáhá, ale trénink na hřišti nenahradí.",
    "myth": "Stačí si to v hlavě projet a tělo to umí.",
    "means": "Motorické představování znamená živě projít pohyb, aniž by se sval opravdu hýbal tak jako při výkonu. Přehled chování i snímků mozku ukazuje, že takové zkoušení umí výkon posunout a že část přírůstku se objeví až později, třeba po spánku. Není to ale stejná dávka jako skutečné opakování. Představa je doplněk, ne náhrada.",
    "why": "Mozek při živé představě zapíná část sítí, které používá i při opravdovém pohybu. Chybí mu ale zpětná zpráva z dopadu, z míče a z únavy. Bez téhle zprávy se dovednost nedoladí do podmínek, ve kterých ji pak chcete použít. Laboratorní úkoly, třeba posloupnost prstů, představě sedí líp než chaotická hra.",
    "leads": "Zraněný člověk, který pohyb aspoň prochází v hlavě, neztrácí celý týden. Dítě, které si hod jen představuje a nikdy nehodí, se hod nenaučí. Nejlepší pořádek je krátká představa, pak skutečné pokusy, a v noci spánek. Představa těsně před pokusem může navíc srovnat pozornost na cíl. Deset skutečných hodů naučí víc než deset minut se zavřenýma očima.",
    "tip": "Než poprvé zkoušíte nový hod, zavřete oči a třikrát ho v klidu projděte až do dopadu. Pak hoďte doopravdy desetkrát. Večer už jen jeden průchod v hlavě.",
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
    "image": "images/zlate-okno.svg",
    "claim": "Kdo se dovednost nenaučí mezi šestým a dvanáctým rokem, nemá ji zavřenou navždy.",
    "myth": "Po zlatém věku už se pohyb nenaučíte.",
    "means": "Ve sportu se často říká, že věk zhruba 6 až 12 let je zlaté okno pro techniku. Studie, která srovnala desetileté, osmnáctileté a čtyřicetileté na hodu šipkou nedominantní rukou, to nepotvrdila. Všichni začínali podobně a terč byl přizpůsobený velikosti těla. Křivky učení se nelišily. Děti byly jen proměnlivější.",
    "why": "Modely dlouhodobého rozvoje sportovce kreslí „okna“ pro rychlost, sílu nebo vytrvalost podle věku. Přehled v Strength and Conditioning Journal dochází k tomu, že obecná citlivá období pro celé pohybové schopnosti nemají oporu a neměla by řídit trénink mládeže. Chybějící trénink v jednom věku neznamená, že dospělý už svůj strop nepotká. Dovednost je výsledek cvičení, ne razítka v kalendáři.",
    "leads": "Rodič, který vzdá tenis v patnácti, protože „už je pozdě“, se řídí mapou, kterou výzkum nepotvrdil. Dítě, které začne později, se učit může. Zároveň platí, že rané hraní s míčem, během a rovnováhou dá širší zásobu, ze které se později staví. Nejde o poslední vlak. Jde o to, že čím dřív je hra pestrá, tím víc je z čeho brát. Vlak ale jezdí dál.",
    "tip": "Když někdo v rodině začíná s pohybem „pozdě“, vyberte jednu dovednost a dejte jí dvacet krátkých pokusů obden. Nesrovnávejte ho s dítětem, které ji dělá pět let. Srovnávejte ho s ním samým před týdnem.",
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
    "image": "images/skolka-mic.svg",
    "claim": "V českém souboru předškoláků holčičky výrazně zaostávaly v házení a chytání.",
    "myth": "",
    "means": "Tým z FTVS UK, včetně Martina Musálka, změřil 121 dětí na konci školky, průměrně 6,5 roku. Test MABC-2 sledoval obratnost rukou, míření a chytání a rovnováhu. Těžké motorické obtíže mělo 2,5 % dětí a riziko dalších obtíží 10,7 %. Na 50. percentilu testu nebo pod ním bylo 64 % chlapců a 81,6 % dívek. Chlapci byli v házení a chytání lepší, velikost rozdílu d = 1,10.",
    "why": "Házení a chytání není dárek, který přijde s věkem. Je to dovednost z opakované hry s míčem. Když holčičky takovou hru potkávají míň, test to na konci školky ukáže jako velký rozdíl, i když v rovnováze a v jemné motorice ruky už celkové skóre stejný příběh neřeklo. Jde o jeden soubor, ne o všechna česká města. Pořád je to varování z domácí laboratoře.",
    "leads": "Konec školky je doba, kdy se základní dovednosti mají stihnout, protože na nich stojí pozdější sport. Když chybí hod a chycení, dítě se míčovým hrám vyhne a mezera se zvětší. Rodina to mění bez kroužku: míč, terč, a ať hází i ten, kdo se trefuje míň. Musálkův tým výslovně zmiňuje, že právě u předškolních dívek je potřeba míření a chytání podpořit.",
    "tip": "Dejte na chodbu měkký míč a krabici. Každý den deset hodů každým dítětem, klidně v ponožkách. Počítejte trefy, ne výkon proti sourozenci.",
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
    "image": "images/biologicky-vek.svg",
    "claim": "Dítě, které na testu zaostává, může být jen pomaleji vyspělé, ne netalentované.",
    "myth": "",
    "means": "Martin Musálek z FTVS UK v rozhovoru pro magazín Univerzity Karlovy vysvětluje, že motorická výkonnost dětí se s růstem mění nerovnoměrně. Někdo je dočasně nad vrstevníky, protože dřív vyspěl, ne proto, že by měl výjimečný talent. Někdo vypadá podprůměrně, protože jeho biologické tempo je pomalejší. Kalendářní věk a zralost těla nejsou totéž.",
    "why": "Testy síly a rychlosti čtou i velikost těla a hormonální posun puberty. Dřívější vyspělost přidá centimetry a sílu, které trénink ještě nevyrobil. V českém dorosteneckém hokeji se podle Musálka prosazují spíš vyspělí hráči a těm pomalejším se nedává čas dozrát. Obě skupiny přitom potřebují jiný trénink, mají-li obstát až v dospělých kategoriích.",
    "leads": "Výběr „podle výsledku dnes“ vyhazuje pozdní typy a přeceňuje rané. Rodič, který dítě srovnává jen s nejvyšším ve třídě, může odhlásit právě toho, kdo bude za tři roky silný. Užitečnější je ptát se, jak je dítě zralé, a dát mu úlohu, kterou jeho tělo teď unese. Antropomotorika umí zralost odhadnout. Doma stačí neudělat z jednoho testu ortel.",
    "tip": "Když dítě v kondičním testu propadne, zeptejte se nejdřív, jestli je mezi nejmenšími ve třídě. Nechte ho u pohybu, který ho baví, a za rok test opakujte. Neberte mu místo v týmu kvůli jednomu podzimu.",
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
    "image": "images/kosti-deti.svg",
    "claim": "Skoky a běh v dětství staví kost, kterou si pak nesete desítky let.",
    "myth": "",
    "means": "Kost je živá tkáň. Staré kousky se odbourávají a nové se ukládají. V dětství a v dospívání se ukládá mnohem víc, než se bere. NIAMS píše, že u většiny lidí množství kosti vrcholí v polovině až na konci dvacátých let a že tahle zásoba pak ovlivňuje kosti po zbytek života. Fyzicky aktivní děti získají víc kostní hmoty a obvykle si ji udrží i v dospělosti.",
    "why": "Kost sílí tam, kde cítí náraz a tah. Nejvíc zabírají činnosti, které nesou váhu a ještě přidají odpor: skoky, běh, tanec, gymnastika, míčové hry. Načasování vrcholu určují geny, ale pohyb před pubertou je pro růst zdravé kosti zvlášť důležitý. Americká doporučení doplňují, že aktivní děti od 3 do 17 let mají vyšší kostní hmotu, lepší stavbu i větší pevnost.",
    "leads": "Dítě, které celé dětství jen sedí, přijde o část zásoby, kterou už později tak snadno nedožene. Nemusí být vrcholový gymnasta. Stačí, že několikrát týdně dopadá, skáče a běhá. Plavání je výborné pro srdce a pro klouby, kostem ale chybí náraz o zem, proto ho NIAMS mezi kostními tipy nejmenuje a naopak jmenuje skákání a běh.",
    "tip": "Ke každé procházce přidejte jednu minutu poskoků nebo švihadla. Před pubertou je to investice do kosti, ne jen hra.",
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
    "image": "images/kosti-vrchol.svg",
    "claim": "Nejvíc kosti máme až kolem pětadvaceti, ne v patnácti. Do té doby se pořád vyplatí do ní sahat.",
    "myth": "",
    "means": "NIAMS uvádí dva blízké popisy téhož: u většiny lidí vrcholí kostní hmota v polovině až na konci dvacátých let, a typicky se zásoba nabírá během růstu a vrcholí ve dvacátých letech. U mužů bývá vrchol vyšší a úbytek později pomalejší, mimo jiné proto, že ženy po menopauze přijdou o estrogen, který kost hlídá. Téměř celá dospělá kost se přestaví zhruba každých deset let.",
    "why": "I po skončení růstu do výšky kost pořád vyměňuje materiál. Když je zatížená, nová vrstva se ukládá hustěji. Když je jen v klidu, přestavba umí hmotu ubírat. Proto má smysl běhat a posilovat i ve dvaceti, kdy už člověk neroste, ale zásoba ještě není uzavřená. Desetiletý cyklus přestavby znamená, že dnešní návyk se do kosti zapíše znovu a znovu.",
    "leads": "Patnáctiletý, který „už vyrostl“, nemá hotovou kost. Pětadvacetiletý, který přestal skákat, pořád může hustotu ovlivnit, i když vrchol už je blízko nebo za ním. Čím dřív se nárazy a tah stanou zvykem, tím vyšší je strop, od kterého se později ubírá.",
    "tip": "Ať je vám patnáct nebo čtyřicet, dejte do týdne aspoň jednu činnost s dopadem nebo se zátěží: schody, poskoky, nebo činka. Kost potřebuje signál, ne jen vápník na lžičce.",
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
    "image": "images/artritida.svg",
    "claim": "Při osteoartróze pohyb bolest spíš zvládá, než by kloub dál ničil.",
    "myth": "",
    "means": "Osteoartróza je opotřebení kloubu, při kterém bolí pohyb i klid. Americká doporučení k pohybové aktivitě píšou, že pravidelný pohyb lidem s osteoartrózou pomáhá. Konkrétně 150 minut středně intenzivní aerobní aktivity týdně plus posilování zlepšuje zvládání bolesti, funkci a kvalitu života. Velmi vysoká nárazová zátěž u vrcholových sportovců už s vyšším rizikem osteoartrózy kyčle a kolena souvisí, hlavně kvůli zraněním.",
    "why": "Kloub potřebuje pohyb, aby se chrupavka proplachovala a sval kolem něj kloub držel. Když člověk z bolesti přestane chodit, sval slábne a další krok bolí víc. Běžná chůze a posilování jsou jiná dávka než roky profesionálních dopadů. Doporučení proto neodrazují od pohybu. Odrazují od představy, že klid kloub zachrání.",
    "leads": "Člověk, který s artrózou zůstane na židli, ztratí sílu a sebeobsluhu rychleji než člověk, který chodí a posiluje v mezích bolesti. Bolest je signál k úpravě cviku, ne automaticky k konci pohybu. Plán při silné bolesti patří k lékaři nebo fyzioterapeutovi. Princip ze směrnic je ale jasný: hýbat se.",
    "tip": "Začněte deseti minutami chůze po rovině a dvěma dny, kdy posílíte stehna o židli. Když bolest druhý den není horší než obvykle, minutu přidejte. Nechoďte do kopce s doskoky.",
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
    "image": "images/tehotenstvi-klid.svg",
    "claim": "Zdravé těhotenství není důvod přestat se hýbat.",
    "myth": "Těhotná má ležet a šetřit se.",
    "means": "Americká gynekologicko-porodnická společnost ACOG píše, že při zdravém a běžně probíhajícím těhotenství je bezpečné v pohybu pokračovat nebo s ním začít. Pohyb nezvyšuje riziko samovolného potratu, nízké porodní hmotnosti ani předčasného porodu. WHO dochází k podobnému závěru: u žen bez kontraindikace pohyb nesouvisí s vyšším výskytem potratu, mrtvorozenosti ani komplikací porodu.",
    "why": "Stará rada „šetři se“ vznikla v době, kdy se každý otřes bral jako hrozba. Novější souhrny studií ukazují opak u běžné zátěže. Svaly, srdce i záda pracují dál a plod z klidu matky výhodu nemá. Výjimky existují. Krvácení, bolest na hrudi, závrať nebo pravidelné stahy jsou důvod hned přestat a zavolat lékaři. Plán patří do prenatální poradny.",
    "leads": "Žena, která z těhotenství udělá klid na lůžku bez důvodu, ztrácí kondici, hůř spí a záda ji bolí víc. Žena, která chodí a plave, si drží sílu na porod i na měsíce po něm. Není to závod. Je to pokračování obyčejného pohybu, který tělo zná, nebo velmi pozvolný start.",
    "tip": "Pokud lékař neřekl jinak, jděte spolu na svižnou procházku, při které ještě jde mluvit. Když se objeví krvácení, bolest hlavy, otok lýtka nebo pravidelné stahy, procházka končí a volá se poradna.",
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
    "image": "images/tehotenstvi-davka.svg",
    "claim": "V těhotenství stačí jako základ 150 minut svižného pohybu týdně, klidně po kouskách.",
    "myth": "",
    "means": "WHO i ACOG doporučují ženám bez komplikací aspoň 150 minut středně intenzivní aerobní aktivity za týden. Střední intenzita znamená, že tep stoupne, člověk se může zpotit a ještě mluví, ale nezpívá. 150 minut se dá rozdělit na pětkrát 30 minut nebo na desetiminutové kusy. Kdo začíná, může podle ACOG začít na 5 minutách denně a každý týden přidat 5 minut, dokud se nedostane na 30.",
    "why": "Tahle dávka je stejný řád jako u ostatních dospělých a studie, ze kterých WHO vychází, u ní vidí přínos bez nárůstu rizik, o která jde rodičům. Kratší kusy se sčítají, protože tělo nerozlišuje, jestli pohyb přišel v jednom bloku. Pozvolný start chrání ženu, která před těhotenstvím nesportovala, před skokem, na který není zvyklá.",
    "leads": "150 minut není maraton. Je to třeba procházka svižným tempem většinu dní. ACOG mezi přínosy uvádí úlevu od bolesti zad a zácpy a to, že pohyb může snížit riziko těhotenské cukrovky, preeklampsie a císařského řezu. Slovo „může“ je ve zdroji schválně. V podkladech WHO vyšlo u těhotenské cukrovky relativní riziko 0,71.",
    "tip": "Napište na ledničku pět procházek. Když je den divoký, udělejte dvakrát deset minut. Partner může jít s sebou a hlídat, že ještě jde souvisle mluvit.",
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
    "image": "images/naznak.svg",
    "claim": "Po prvním trimestru necvičte vleže na zádech. Děloha tlačí na žílu k srdci.",
    "myth": "",
    "means": "WHO mezi bezpečnostními zásadami uvádí vyhnout se cvičení vleže na zádech po prvním trimestru. ACOG vysvětluje proč: děloha v té poloze tlačí na velkou žílu, která vrací krev k srdci. Dlouhé nehybné stání zase nechává krev hromadit v nohou. Obojí může na chvíli snížit krevní tlak a přivodit slabost.",
    "why": "Žíla, která sbírá krev z dolní poloviny těla, běží pod dělohou. Když na ni leží váha, průtok klesne a srdce má míň krve k vypumpování. V prvních měsících je děloha ještě malá, proto WHO mluví o době po prvním trimestru. ACOG radí vyhýbat se dlouhému ležení na zádech i dlouhému stání v klidu, jak to jen jde.",
    "leads": "Cviky „leh na zádech a zvedej nohy“ do pozdějšího těhotenství nepatří. Patří tam cviky na boku, vsedě, v kleku nebo ve stoji. Když se ženě v lehu zatočí hlava, stačí překulit se na bok. Není to panika. Je to mechanika cév, která se dá obejít polohou.",
    "tip": "Cvičte spolu na boku nebo o zeď, ne na zádech na koberci. Když si žena potřebuje lehnout, ať je pod zády polštář a ramena výš, nebo ať je na boku.",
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
    "image": "images/klouby-tehotenstvi.svg",
    "claim": "V těhotenství jsou vazy volnější a těžiště jinde, proto jsou výskoky a klasické kolo rizikovější.",
    "myth": "",
    "means": "ACOG popisuje, že hormony v těhotenství uvolňují vazy. Klouby jsou pohyblivější a snáz se zraní, takže se mají vynechat trhavé a výskokové pohyby. Rostoucí břicho zároveň posouvá těžiště dopředu. Pánev a bedra nesou víc a rovnováha je horší. Proto je na obyčejném kole větší riziko pádu než na rotopedu.",
    "why": "Volnější vaz nebolí hned, ale pustí kloub dál, než je zvyklý. Když k tomu přidáte odraz nebo pád, šlacha a vaz dostanou ránu, kterou by jindy udržely. Posunuté těžiště znamená, že schod nebo obrubník, který žena dřív ani nevnímala, najednou stačí k pádu. Voda při plavání část váhy nese, proto ACOG plavání mezi šetrné volby řadí.",
    "leads": "Těhotenství není zákaz pohybu. Je zákaz zbytečného rizika pádu a nárazu do břicha. Kontaktní sporty, sjezd, gymnastika a potápění s přístrojem ACOG výslovně odkládá. Chůze, plavání a rotoped zůstávají. Boty s dobrou podrážkou a rovný povrch jsou součást cvičení, ne móda. Rovný povrch a pomalejší krok jsou součást cvičení, ne ústup.",
    "tip": "Vyměňte kolo venku za rotoped nebo za procházku. Skákejte až po šestinedělí, pokud lékař neřekne jinak. Doma ukliďte kabely z cesty.",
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
    "image": "images/panevni.svg",
    "claim": "Svaly pánevního dna se v těhotenství dají cvičit každý den, aby míň hrozil únik moči.",
    "myth": "",
    "means": "WHO u těhotných a u žen po porodu uvádí, že cvičení pánevního dna lze dělat denně, aby se snížilo riziko úniku moči. Je to vedle 150 minut aerobního pohybu a vedle posilování, ne místo nich. Po císařském řezu se má pohyb vracet postupně a po poradě s lékařem.",
    "why": "Pánevní dno je skupina svalů, která drží močový měchýř a další orgány a při kašli nebo zátěži se stáhne. Těhotenství a porod tuhle skupinu zatíží vahou i průchodem dítěte. Cílené stahy ji učí zapnout se včas. Není to vidět zvenku, proto se cvik snadno vynechá, ačkoli zabere minutku.",
    "leads": "Žena, která dno necvičí, častěji řeší únik při smíchu nebo při zvednutí dítěte. Cvik to neumí slíbit každé, ale doporučení ho dává právě jako prevenci. Po císařském řezu se nespěchá s během. Spěchá se s tím, zeptat se, kdy smí začít aspoň jemné stahy a chůze. Stačí, když stah poznáte. Síla přijde opakováním, ne křečí.",
    "tip": "Naučte se stah „jako když zadržíte plyny i moč“, vydržte pár vteřin a pusťte. Desetkrát denně, klidně u mytí nádobí. Když to bolí nebo nejde poznat, požádejte poradnu o fyzioterapeuta.",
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
    "image": "images/chuze-pady.svg",
    "claim": "Samotná pomalá procházka pádům se zraněním nestačí.",
    "myth": "Kdo chodí, spadnout nemůže.",
    "means": "Americká doporučení upozorňují, že samotná chůze nízké intenzity riziko zranění a zlomenin z pádů nejspíš nesnižuje. Nejlépe vycházejí programy z více složek: posilování, rovnováha, někdy nácvik chůze a středně intenzivní pohyb. WHO proto lidem od 65 let přidává aspoň tři dny v týdnu cvičení rovnováhy a síly, aby se zlepšila soběstačnost a pádům se předcházelo.",
    "why": "Pád často přijde ve chvíli, kdy se tělo zakymácí a sval nohy nestihne přitáhnout. Pomalá chůze po rovné cestě tenhle reflex neučí. Stoj na jedné noze, vstávání ze židle a chůze pata–špička ano. Síla stehen pak dá energii vstát a krok zachránit. Bez nich je chůze příjemná, ale pojistka chybí.",
    "leads": "Prarodič, který „přece chodí každý den“, může stejně spadnout doma o koberec. Chůze je základ pro srdce a náladu. K pádům se musí přilepit pár minut rovnováhy a síly. CDC jako příklady uvádí chůzi pata–špička a vstávání ze sedu. Když na 150 minut aerobního pohybu zdraví nestačí, platí být aktivní podle možností, ne nedělat nic.",
    "tip": "Ke každé procházce přilepte u linky jednu minutu: vstát ze židle bez rukou pětkrát a stát na jedné noze u stolu. Třikrát v týdnu. Ruce jsou připravené chytit se, ne opírat se pořád.",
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
    "image": "images/rovnovaha.svg",
    "claim": "Od pětašedesáti patří rovnováha do týdne stejně jako chůze.",
    "myth": "",
    "means": "WHO doporučuje lidem od 65 let stejnou aerobní dávku jako mladším dospělým a k tomu aspoň dva dny posilování. Navíc aspoň tři dny rozmanitého cvičení, které zdůrazní rovnováhu a sílu, aby se zlepšila soběstačnost a předcházelo se pádům. CDC to překládá do příkladů: chůze pata–špička a vstávání ze sedu, vedle 150 minut střední aktivity.",
    "why": "S věkem se zhoršuje cit v chodidle, rychlost záškubu svalu i síla, která pád vyrovná. Rovnovážné cviky tyhle tři věci znovu trénují v bezpečí, ne až na schodech. Tři dny nejsou náhoda. Jde o opakování, bez kterého se rovnováha neudrží, podobně jako se neudrží síla. Jeden nedělní výlet to nenahradí.",
    "leads": "Rodina, která seniorovi zařídí jen „ať jde ven“, splní půlku rady. Druhá půlka je krátká a dá se dělat v kuchyni. Kdo rovnováhu trénuje, déle si sám dojde na záchod, do obchodu a ze židle. To je soběstačnost, ne sportovní výkon. Kuchyně na to stačí. Není potřeba tělocvična.",
    "tip": "Dejte na ledničku tři tečky v týdnu. V ten den se u stolu udělá stoj na jedné noze na každou stranu a pět vstávání ze židle. Až to jde jistě, teprve pusťte oporu na pár vteřin.",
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
    "image": "images/sezeni.svg",
    "claim": "I pomalá chůze místo sezení se podle WHO počítá jako zdravotní zisk.",
    "myth": "",
    "means": "Sedavé chování je bdělý čas vsedě, vleže nebo v polosedě s velmi nízkým výdejem, pod zhruba 1,5 násobku klidové energie. WHO říká, ať dospělí, starší lidé i těhotné tenhle čas omezí a nahradí ho pohybem jakékoli intenzity, včetně lehké. Pomalá chůze už do sedavého chování nepatří. U dětí se má omezit hlavně rekreační čas u obrazovek.",
    "why": "Dlouhé sezení drží svaly vypnuté a krevní oběh pomalý. Lehký pohyb to přeruší, i když se u něj nezadýcháte. Směrnice zároveň neznají jedno číslo hodin, které by bylo bezpečné pro všechny, protože riziko závisí i na tom, kolik středního a intenzivního pohybu člověk stihne. Kdo sedí skoro pořád, má podle WHO dělat středního a intenzivního pohybu víc, než je běžné doporučení.",
    "leads": "Večerní trénink nevymaže celý den na židli. Pomůže, ale mezery mezi sezením taky. Rodina, která při filmu jednou vstane a projde se po bytě, plní přesně tuhle radu. Není potřeba hodina. Je potřeba vyměnit kus sezení za jakýkoli pohyb.",
    "tip": "Ke každé reklamě nebo ke každé kapitole učení vstaňte a dojďte si pro vodu. Domluvte se, že u jídla telefony leží v jiné místnosti, ať sezení u obrazovky nesplyne s večeří.",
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
    "image": "images/kratke-useky.svg",
    "claim": "I pár minut se počítá. Podmínka „aspoň deset minut v kuse“ už neplatí.",
    "myth": "",
    "means": "Starší doporučení chtěla, aby se aerobní pohyb sčítal jen v blocích od deseti minut. WHO v podkladech z roku 2020 tuhle podmínku zrušila. Je střední jistota, že pohyb jakékoli délky souvisí s lepšími zdravotními výsledky. Americká směrnice z roku 2018 říká totéž: i krátká epizoda, třeba vyjít pár pater, se do součtu počítá. Jakékoli množství je lepší než žádné.",
    "why": "Dřív se myslelo, že tělo potřebuje nejdřív „naskočit“ a teprve potom pohyb něco dělá. Měření pohybovými čidly ukázala, že i krátké úseky střední a vysoké intenzity jdou do celkového prospěchu. Desetiminutové pravidlo proto lidi od pohybu spíš odhánělo. Kdo neměl souvislou půlhodinu, měl pocit, že nemá smysl začínat.",
    "leads": "Schody do bytu, cesta na zastávku a dvouminutová hra s dítětem nejsou zbytky. Jsou to kusy týdne. Pořád platí, že víc pohybu udělá víc, a že dospělý míří k 150 až 300 minutám střední intenzity. Ale cesta k tomu může být poskládaná z drobků, ne z jediného hrdinského tréninku.",
    "tip": "Dejte si dnes tři krátké kusy: schody, procházka kolem bloku a večerní dřepy. Zapište je čárkou. Na konci týdne uvidíte, že drobky udělaly součet.",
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
    "image": "images/test-reci.svg",
    "claim": "Střední tempo poznáte tak, že ještě mluvíte a už nezpíváte.",
    "myth": "",
    "means": "Britská NHS popisuje střední intenzitu větou: ještě dokážete mluvit, ale nezazpíváte slova písničky. Dech i tep jsou rychlejší a je vám tepleji. Ministerstvo zdravotnictví ČR používá stejnou pomůcku a vysokou intenzitu pozná podle toho, že se dýchá zhluboka a rychle a bez zastavení zvládnete jen pár slov. Nemusíte mít hodinky.",
    "why": "Intenzita není rychlost na displeji. Je to poměr vaší práce k tomu, co vaše tělo zrovna umí. Stejná chůze je pro někoho střední a pro trénovaného lehká. Řeč to změří bez přístroje, protože dech, který zbývá na větu, odpovídá tomu, kolik kyslíku svaly právě berou. Proto se tahle zkouška objevuje i v radách pro těhotné u ACOG.",
    "leads": "Kdo celou procházku zpívá, je spíš na lehké intenzitě. Ta pořád nahrazuje sezení, ale do 150 minut střední intenzity se nepočítá celá. Kdo nemůže říct větu, je výš a takovou dávku stačí mít kratší: ve směru WHO odpovídá 75 minut vysoké intenzity 150 minutám střední. Rodina si tím srovná tempo, aniž by někdo musel „držet krok“ s nejrychlejším.",
    "tip": "Jděte spolu a vyprávějte, co bylo ve škole. Když věta jde a písnička ne, jste ve středním tempu. Když zpíváte, přidejte do kroku. Když věta nejde, zpomalte.",
    "sources": [
      [
        "NHS: Benefits of exercise",
        "https://www.nhs.uk/live-well/exercise/exercise-health-benefits/"
      ],
      [
        "Ministerstvo zdravotnictví ČR: Kolik pohybu potřebujeme",
        "https://ministerstvozdravotnictvi.cz/magazin/pohyb/kolik-pohybu/"
      ]
    ]
  },
  "jeste-dnes": {
    "id": "jeste-dnes",
    "kind": "fakt",
    "topic": "Nálada a spánek",
    "image": "images/jeste-dnes.svg",
    "claim": "Jeden úsek pohybu umí ještě tentýž den ztišit úzkost a zlepšit kus myšlení.",
    "myth": "",
    "means": "Americká doporučení říkají, že jediné sezení středního až intenzivního pohybu může ještě v ten den snížit krevní tlak, zlepšit citlivost na inzulin, zlepšit spánek, zmírnit příznaky úzkosti a zlepšit některé poznávací funkce. Při pravidelnosti jsou tyhle změny většinou větší. Snížení rizika nemocí přichází v řádu dnů až týdnů, ne až po letech.",
    "why": "Pohyb hned mění průtok krve, hormony stresu i to, jak mozek filtruje podněty. Není potřeba čekat, až se změní váha nebo vytrvalost. Část účinku je chemie jednoho odpoledne. Proto má smysl vyjít ven i v den, kdy „už to nestihnete pořádně“. Krátký živý pohyb není záloha. Je to dnešní dávka.",
    "leads": "Dítě před písemkou nebo dospělý před těžkým rozhovorem nemusí čekat na změnu kondice. Procházka nebo hra ještě ten den umí ubrat úzkost a srovnat pozornost. Není to léčba úzkostné poruchy. Je to páka, kterou máte po ruce a kterou směrnice berou vážně. Když se opakuje, přidá se i lepší spánek a trvalejší klid krevního tlaku.",
    "tip": "Než otevřete úkol, který vám svírá žaludek, dejte deset minut svižné chůze nebo hry na schodech. Všimněte si nálady předtím a potom. Nic nezapisujte, jen to srovnejte.",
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
    "image": "images/spanek-kvalita.svg",
    "claim": "Pravidelný střední pohyb zkracuje usínání a přidává hluboký spánek.",
    "myth": "",
    "means": "Americká doporučení označují za silný důkaz, že střední až intenzivní pohyb zlepšuje kvalitu spánku u dospělých. Zkracuje čas, než člověk usne, i čas, kdy je po usnutí vzhůru. Umí přidat hluboký spánek a ubrat denní ospalost. WHO doplňuje, že spánek zlepšují jak jednotlivé úseky pohybu, tak pravidelná aktivita.",
    "why": "Tělo, které přes den pracovalo, má jasnější rozdíl mezi dnem a nocí. Teplota, hormony a únava svalů se srovnají do vlny, která večer klesá. Proto spánek není jen „vypnutí hlavy“. Je to dohra dne. Když den nemá žádný živější pohyb, vlna je plošší a usínání se táhne.",
    "leads": "Člověk, který chce spát a přitom celý den sedí, řeší jen večerní rituál. Rituál pomáhá, ale chybí mu denní práce těla. Rodina, která odpoledne jde ven, má večer fyziologický důvod být unavená správným způsobem. Není to prášek. Je to opakování většiny dní, ne jeden hrdinský výlet. Většina dní venku je víc než jeden dlouhý víkend.",
    "tip": "Dejte pohyb do odpoledne nebo do podvečera a večer už jen klid. Držte podobnou hodinu vstávání i o víkendu. Ráno světlo, odpoledne kroky.",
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
    "image": "images/nalada.svg",
    "claim": "Pohyb umí zmírnit příznaky úzkosti ještě dnes a příznaky deprese spíš s pravidelností.",
    "myth": "",
    "means": "WHO řadí zmírnění příznaků deprese a úzkosti mezi hlavní přínosy pohybu u dospělých. Americká doporučení rozlišují tempo: jedno cvičení může úzkost ztišit ještě ten den, zatímco ústup depresivních příznaků se objevuje spíš tehdy, když se pohyb opakuje. Není to náhrada pomoci, když je člověku dlouho těžko.",
    "why": "Úzkost je často tělesná: tep, dech, napětí. Pohyb těm signálům dá úkol a pak je nechá opadnout. Depresivní příznaky souvisejí s delším rytmem spánku, aktivity a odměny, proto jedna procházka nestačí jako celý plán. Opakování ten rytmus vrací. Proto směrnice mluví o příznacích, ne o vyléčení diagnózy.",
    "leads": "Špatný den se dá zmenšit deseti minutami venku. Špatné týdny potřebují, aby pohyb v kalendáři zůstal, i když se nechce. Když smutek nebo úzkost trvají, pohyb je jedna věc a druhá je říct to někomu a zajít k lékaři. Jedno nevylučuje druhé. Čekat, že sport depresi „zažene“, a proto nevyhledat pomoc, je opačná chyba. Procházka a pomoc se nevylučují.",
    "tip": "Domluvte se, že ve špatný den jdete spolu kolem bloku, bez řečí o výkonu. Když je těžko několik týdnů, pohyb nechte a k němu přidejte rozhovor s dospělým nebo s lékařem.",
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
    "image": "images/deti-60.svg",
    "claim": "Dětem WHO počítá v průměru hodinu živějšího pohybu denně, součet za celý týden.",
    "myth": "",
    "means": "Pro věk 5 až 17 let WHO doporučuje v průměru 60 minut středního až intenzivního pohybu denně, většinou aerobního, v součtu za týden. Není to příkaz mít každý den přesně stejných šedesát minut. Podklady říkají, že studie používaly práh průměru, ne minimum v každém jednotlivém dni. Alespoň tři dny v týdnu má být pohyb intenzivní a má posilovat svaly a kosti.",
    "why": "Srdce, kost i mozek dětí reagují na součet a na občasnou vyšší intenzitu, ne na to, jestli neděle vyšla přesně jako úterý. Průměr dovolí, aby jeden den pršelo a druhý se dohnalo. Tři dny síly a kostí zůstávají, protože právě ty tkáně potřebují opakovaný signál, ne jen jednu dlouhou procházku.",
    "leads": "Rodina, která se trápí, že ve středu „nebyla hodina“, může klidně přidat ve čtvrtek. Rodina, která má jen nedělní výlet, průměr nesplní a mine i tři dny síly. Praktický účet je 7 krát 60, tedy 420 minut týdně, plus skoky nebo lezení aspoň třikrát. Americké CDC pro věk 6 až 17 let formuluje cíl přísněji jako 60 minut každý den. Oba směry se shodnou na tom, že hodina živého pohybu je měřítko, ne strop.",
    "tip": "V neděli večer sečtěte minuty, kdy dítě opravdu zadýchalo nebo skákalo. Když je součet pod 420, příští den přidejte cestu do školy pěšky a deset minut hry před večeří.",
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
    "image": "images/predskolaci.svg",
    "claim": "Předškolák potřebuje za den aspoň tři hodiny různého pohybu, z toho hodinu živějšího.",
    "myth": "",
    "means": "WHO pro děti ve věku 3 až 4 roky doporučuje aspoň 180 minut různých pohybových aktivit denně. Z toho aspoň 60 minut má být střední až vysoká intenzita, rozložená do dne, a víc je lepší. Sedavý čas u obrazovky nemá přesáhnout hodinu a méně je lepší. U dětí od jednoho do dvou let je také aspoň 180 minut pohybu různé intenzity. U ročních se obrazovka nedoporučuje vůbec a u dvouletých je strop hodina.",
    "why": "Malé dítě se učí svět pohybem. Hodina „kroužku“ tenhle účet nesplní, protože zbylé hodiny v kočárku nebo u videa ho přebijí. Živější kus, běh a hra, zatíží srdce a kosti. Zbytek může být lezení, chůze a obyčejné hraní. Obrazovka ten čas nenahradí, proto má strop už v předškolním věku, přísnější než později.",
    "leads": "Rodič školáka, který má mladšího sourozence, často řeší pohyb až na druhém stupni. Tahle rada je pro mladšího. Tři hodiny nejsou trénink. Jsou to hry venku, cesta pěšky a míň času připoutaný v kočárku. Když obrazovka svítí celé odpoledne, 180 minut pohybu se do dne nevejde.",
    "tip": "Dopoledne hřiště, odpoledne aspoň jedna hra, při které dítě běhá. Obrazovku měřte kuchynskou minutkou a skončete dřív než u hodiny. Kočárek nechte na dlouhé rovné cestě složený, ať jde samo.",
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
    "image": "images/konkretni-sval.svg",
    "claim": "Posílí jen sval, který opravdu pracuje. Ostatní se vezou.",
    "myth": "",
    "means": "Americká doporučení píšou, že účinek posilování je omezený na svaly, které právě dělají práci. Proto se mají procvičit nohy, boky, záda, břicho, hrudník, ramena i paže. Odpor může být činka, guma nebo vlastní tělo, třeba klik nebo šplh. Není potřeba posilovna. Je potřeba, aby v týdnu přišel signál na každou velkou partii.",
    "why": "Sval roste a sílí tam, kde opakovaně táhne nebo brzdí. Sousední sval o tom nedostane zprávu. Kdo celý rok dělá jen břicho, má silnější břicho a pořád slabé nohy na schody. Kdo jen běhá, má vytrvalost a pořád slabý úchop i záda na zvednutí dítěte. Specifičnost je důvod, proč „nějaký pohyb“ sílu celého těla nezajistí.",
    "leads": "Dospělým WHO i americké směrnice říkají aspoň dva dny v týdnu na všechny hlavní skupiny. Dětem aspoň tři dny v rámci jejich pohybu. Rodina to složí z věcí, které už doma jsou: židle, schod, guma, nákup. Dva dny po dvaceti minutách přebijí jeden náhodný víkend v posilovně jednou za měsíc.",
    "tip": "Sepište sedm partii a ke každé jeden domácí cvik. V úterý a v pátek je projděte. Když cvik jde snadno dvanáctkrát, zpomalte spouštění, nepřidávejte hned druhou sadu.",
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
    "image": "images/zvolna.svg",
    "claim": "Zranění často udělá skok v dávce, ne pohyb sám.",
    "myth": "",
    "means": "Americká doporučení píšou, že riziko úrazu kostí, svalů a kloubů souvisí s mezerou mezi tím, co tělo umí, a tím, co po něm najednou chcete. Když se má dávka zvýšit, má se zvýšit postupně, ať je startovní úroveň jakákoli. Neaktivní lidé mají začít nízko a pomalu: nižší intenzita, pak častěji, pak déle.",
    "why": "Tkáň se přizpůsobuje zátěži, kterou opakuje. Nová dávka, která je o kus dál, přijde dřív, než se vaz, šlacha a kost stihnou předělat. Proto stejný výlet, který zvládne člověk zvyklý chodit, zraní člověka, který vstal z gauče rovnou na horu. Postup není slabost. Je to způsob, jak mezeru zmenšit dřív, než skočí.",
    "leads": "Pondělní předsevzetí „od zítra každý den hodinu“ je častý scénář úrazu i konce motivace. Lepší je tento týden polovina toho, co chcete za měsíc. Platí to pro děti, které po zimě naskočí do kroužku, i pro dospělé po nemoci. Návrat po pauze je nový start, ne pokračování tam, kde jste skončili v létě.",
    "tip": "Zvyšujte za týden jen jednu věc: buď minuty, nebo tempo, nebo váhu. Ne všechny tři. Když druhý den bolest mění chůzi, vraťte se o krok, nepřidávejte.",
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
    "image": "images/propriocepce.svg",
    "claim": "Cvičení rovnováhy ve studiích snižovalo sportovní zranění zhruba na polovinu.",
    "myth": "",
    "means": "V metaanalýze Lauersena a kolegů mělo cvičení propriocepce, tedy vnímání polohy a rovnováhy, relativní riziko zranění 0,550. Interval byl 0,347 až 0,869. To je zhruba polovina rizika proti srovnání, i když interval je širší než u silového tréninku. Není to nula. Je to posun, který se ve studiích opakoval.",
    "why": "Kotník a koleno se zraní, když tělo pozdě zjistí, že se kloub hýbe špatným směrem. Rovnovážné cviky tenhle odhad trénují na malé ploše a v bezpečí. Sval se naučí přitáhnout dřív, než je pozdě. Proto se rovnováha objevuje i v rozcvičkách typu FIFA 11+, které zranění ve fotbale snižovaly. Není to jen stoj na jedné noze pro seniory.",
    "leads": "Hráč, který jen běhá a nikdy nestojí na jedné noze, má rychlost a nemá pojistku při doskoku. Dvě minuty rovnováhy po tréninku jsou levnější než týden bez kotníku. Děti je berou jako hru. Dospělí je berou jako nudu, dokud si nevzpomenou na poslední výron.",
    "tip": "Po každé hře stůjte na jedné noze, až napočítáte do dvaceti, a pak na měkkém polštáři do deseti. Když to jde, zavřete oči jen na tři vteřiny a hned je otevřete.",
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
    "image": "images/kosti-90.svg",
    "claim": "Úbytek hustoty kostí umí pohyb zpomalit. Změny ve studiích začínají už kolem 90 minut týdně.",
    "myth": "",
    "means": "Americká doporučení píšou, že častý úbytek hustoty kostí s věkem lze pravidelným pohybem zpomalit. Platí to pro programy aerobního pohybu, posilování a aktivit, které kost zatěžují, ve střední nebo vysoké intenzitě. Rozptyl dávek ve studiích je široký. Podstatné změny podle textu začínají už kolem 90 minut týdně.",
    "why": "Kost, která cítí tah a náraz, zpomalí odbourávání a podrží víc minerálů. Devadesát minut není celý týden v posilovně. Jsou to třeba tři půlhodiny svižné chůze, tance nebo cvičení se zátěží. Věta se týká zpomalení úbytku, ne toho, že by 90 minut splnilo všechny ostatní cíle. Pro srdce dospělých pořád platí 150 až 300 minut.",
    "leads": "Člověk po čtyřicítce, který „už nemá čas na sport“, může kosti pořád něco dát třemi kratšími okny. Není to omluva, proč nedělat víc. Je to práh, od kterého už studie vidí změnu na kosti. Kdo přidá i posilování, trefí zároveň sval, který kost tahá a při pádu ji chrání.",
    "tip": "Třikrát týdně 30 minut: jednou svižná chůze, jednou schody nebo poskoky, jednou činka nebo guma. Zapište to jako tři kostičky v kalendáři, ne jako předsevzetí.",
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
    "image": "images/obrazovka.svg",
    "claim": "U dětí víc sezení souvisí s kratším spánkem. Večerní obrazovka je nejsnazší kus, který jde ubrat.",
    "myth": "",
    "means": "WHO u dětí a dospívajících spojuje větší množství sezení s větším množstvím tělesného tuku, horší zdatností, horším chováním vůči druhým a s kratším spánkem. Doporučení zní sezení omezit, zejména rekreační čas u obrazovek. Přesný minutový strop pro věk 5 až 17 let z důkazů nevyčíslili. U předškoláků strop je: hodina, a méně je lepší.",
    "why": "Sezení u obrazovky často sahá do hodiny, kdy má tělo zhasínat. Světlo a příběh drží pozornost vzhůru a svaly mezitím nedostaly denní práci, po které se lépe usíná. V podkladech WHO delší čas u televize a u obrazovek souvisel s kratším spánkem. U počítačových her se v citovaném přehledu stejná souvislost nenašla, takže nejde o každé kliknutí stejně. Širší závěr o sezení a spánku ale zůstává.",
    "leads": "Rodina, která večer nechá video „ještě jednu epizodu“, prodlužuje sezení právě v hodině spánku. Nemusíte mít dokonalý zákaz. Stačí, že poslední hodina před spaním patří knize, hře nebo krátké procházce. Přes den pak pohyb, který sezení nahradí, ne jen další pravidlo na papíře.",
    "tip": "Nabíječku dejte mimo ložnici a poslední hodinu před spaním nechte obrazovku v jiné místnosti. Místo ní jděte spolu na konec ulice a zpátky.",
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
