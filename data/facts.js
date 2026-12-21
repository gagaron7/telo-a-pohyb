/* Banka pro Fakt dne.
   LAUNCH = 2026-11-30 (Europe/Prague).
   Den D od startu ukazuje ORDER[D], dokud D < ORDER.length.
   Až kalendář banku přeroste, jede se ORDER[D % CYCLE]. CYCLE je délka
   ORDER v den, kdy první kolo skončilo. Tu délku pak nezměníte.
   Nový fakt přidejte na KONEC pole ORDER dřív, než kolo dojde.
   30. 11. 2026 je natvrdo rust-posilovani, 1. 12. 2026 je natvrdo chrupavka.
   Od 2. 12. 2026 nesmí dva sousední dny sdílet pole topic.
   Výjimka je jen tato už zveřejněná dvojice, obě o posilování.
   Při dalším kole platí totéž: poslední den nesmí mít téma Posilování,
   protože po něm znovu přijde rust-posilovani.
   Volitelný obrázek: images/<id>.webp nebo images/<id>.jpg */
(function (root) {
  "use strict";
  root.FAKT_DNE = {
  "launch": "2026-11-30",
  "order": [
    "rust-posilovani",
    "chrupavka",
    "zlate-okno",
    "tehotenstvi-klid",
    "skolka-mic",
    "strecink",
    "biologicky-vek",
    "vnejsi-pozornost",
    "kosti-deti",
    "tehotenstvi-davka",
    "sila-zraneni",
    "kyselina",
    "spanek-pamet",
    "naznak",
    "jeste-dnes",
    "deti-60",
    "sila-nad-vek",
    "brzdeni",
    "lokalni-tuk",
    "michani",
    "kosti-vrchol",
    "klouby-tehotenstvi",
    "chuze-pady",
    "kratke-useky",
    "spanek-kvalita",
    "predskolaci",
    "zvolna",
    "dohled",
    "rozcvicka",
    "pot",
    "predstava",
    "artritida",
    "panevni",
    "rovnovaha",
    "sezeni",
    "test-reci",
    "nalada",
    "konkretni-sval",
    "propriocepce",
    "kosti-90",
    "obrazovka",
    "mozek-hipokampus",
    "srdce-tepy",
    "dech-branice",
    "slachy-pruziny",
    "spanek-cisteni",
    "svaly-myokiny",
    "kosti-prestavba",
    "imunita-pohyb",
    "oko-rovnovaha",
    "teplo-odparovani",
    "sval-unava-mozek",
    "cevy-vlasecnice",
    "chuze-kyvadlo",
    "krupani-kloubu",
    "krev-kyslik",
    "svaly-cukr",
    "stari-sila",
    "fascie-sit",
    "dech-nos",
    "mozek-energie",
    "svalova-pamet",
    "krizovy-prenos",
    "srdce-objem",
    "reflex-micha",
    "klenba-chodidla",
    "vestibularni-reflex",
    "svaly-bdnf",
    "cirkadianni-sila",
    "drobny-pohyb",
    "vydech-tep",
    "svalova-vlakna",
    "jatra-regenerace",
    "kuze-obnova",
    "chuze-tvorivost",
    "uchop-kondice",
    "sliny-traveni",
    "strevo-nervy",
    "plice-plocha",
    "svaly-teplo",
    "voda-zizen",
    "svaly-tuk-premena",
    "protazeni-svalovka",
    "kosti-voda",
    "hmat-prsty",
    "mitochondrie-svaly"
  ],
  "items": {
    "rust-posilovani": {
      "id": "rust-posilovani",
      "kind": "mytus",
      "topic": "Posilování",
      "claim": "Posilování v dětství nebrzdí růst.",
      "body": [
        "Posilování znamená, že sval pracuje proti odporu. Odpor může být činka, guma, lavice nebo vlastní váha. U dětí nejde o rekordy. Jde o to, aby se pohyb naučily vést čistě a aby sval i kost dostaly pravidelný podnět.",
        "Pořád se říká, že činky růst zastaví. Kost do délky přirůstá v růstové ploténce. To je chrupavčitá destička mezi koncem kosti a její střední částí, taky se jí říká epifýzová chrupavka. Zní to, jako by ji zátěž mohla zavřít. Stanoviska NSCA a UKSCA k tomu ale říkají jasně: není důkaz, že by rozumné posilování zhoršilo růst do výšky nebo ubralo dospělou postavu.",
        "Naopak. Tah svalu a náraz, které při posilování a při dopadu vznikají, ploténka ke stavbě kosti potřebuje. Právě taková zátěž pomáhá ukládat kostní minerál, tedy to, z čeho je kost hutná. Dětství a dospívání jsou na to nejlepší doba. Když zátěž chybí, kost ten signál nedostane.",
        "Růst do délky pořád řídí hlavně dědičnost, jídlo a spánek. Posilování ho nevypíná. Přidává sílu a hutnější kost. Ve studiích, které děti sledovaly od začátku, se zranění růstové ploténky při řízeném posilování neobjevilo. Staré popisy úrazů se týkaly maximálních pokusů, špatné techniky a toho, že u toho nikdo nestál."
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
      "topic": "Posilování",
      "claim": "Růstovou ploténku neničí činka sama. Škodí špatná technika a zvedání nadoraz.",
      "body": [
        "Růstová ploténka je měkčí místo, kde dlouhá kost ještě roste do délky. Opakovaný špatný pohyb snáší hůř než hotová kost. Z toho ale neplyne, že by každé posilování ploténku ničilo.",
        "NSCA píše, že ve studiích, které děti sledovaly od začátku, se takové zranění při posilování neobjevilo. Staré případy ze sedmdesátých a osmdesátých let popisovaly úrazy tam, kde se zvedalo maximum, technika byla špatná, nebo u cvičení nikdo dospělý nestál.",
        "Když cvik drží tvar a váha není na krev, ploténka dostává podnět ke stavbě kosti, ne ránu. UKSCA k tomu dodává, že mechanická zátěž z posilování a ze silových sportů tvorbu kosti spíš podporuje. Problém začíná ve chvíli, kdy se soutěží, kdo zvedne víc, a pohyb se rozpadne.",
        "Sílu se proto vyplatí učit brzy a v klidu. Dítě, které se činek bojí a nikdy se nenaučí dopadnout a zvednout, přijde o podnět, který rostoucí kost potřebuje."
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
      "topic": "Posilování",
      "claim": "Děti zesílí víc, než by jim přidal jen samotný růst.",
      "body": [
        "I bez tréninku děti sílí, protože rostou. Krátké a lehké cvičení se od toho růstu někdy vůbec nedá rozeznat. Když je ale zátěž dost dlouhá a dost výrazná, síla přibývá nad to, co by přišel sám věk.",
        "NSCA to říká takhle: děti a dospívající zesílí, pokud má posilování dostatečnou intenzitu, objem i délku. Velká část přírůstku je v tom, jak nervy sval zapínají a časují. Ne v tom, že by dítě najednou vypadalo jako kulturista. Dvě souhrnné analýzy, na které se stanovisko odvolává, vyšly s účinkem 0,57 a 0,75.",
        "Tahle síla navíc není na ozdobu. Drží kloub při dopadu, pomůže zvednout tělo ze země a dává kosti tah, na který ukládá minerál. Bez opakování se zase vrátí k tomu, co by přinesl samotný růst. Proto se k ní vyplatí vracet, ne ji odbýt jedním měsícem v roce."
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
      "topic": "Posilování",
      "claim": "Když posilování někdo hlídá, je pro děti poměrně bezpečné.",
      "body": [
        "NSCA staví bezpečnost na dvou věcech. Program má být rozumně sestavený a u cvičení má stát dospělý. Dítě nemá samo zkoušet, co unese. Dospělý vybere cvik podle síly a šikovnosti a zastaví ho, jakmile se technika rozpadne.",
        "V takovém rámci je posilování pro mládež podle stanoviska poměrně bezpečné. Sílu i výkon umí zlepšit. Vážné úrazy v literatuře většinou nevznikly u hlídaného cvičení. Vznikly tam, kde se zvedalo maximum, technika byla špatná, nebo dohled chyběl.",
        "Dohled není formalita. Je to důvod, proč se z rizika stává cvičení. Společná řada cviků, při které se mluví o jedné věci najednou, drží tvar pohybu i chuť u něj zůstat. Zákaz ze strachu dítě na skoky a dopady nepřipraví."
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
      "claim": "Dlouhé protahování před sportem samo před zraněním neochrání.",
      "body": [
        "Statické protahování je výdrž v natažené poloze. Často se od něj čeká, že sval připraví a úraz se mu vyhne. Velký souhrn náhodných studií v British Journal of Sports Medicine to u samotného protahování nepotvrdil. Riziko zranění vyšlo 0,963, interval 0,846 až 1,095. Interval zahrnuje jedničku, tedy výsledek bez rozdílu.",
        "Úraz při sportu často vznikne, když sval nestihne kloub podržet, nebo když je zátěž nová a velká. Dlouhé protažení tuhle pohotovost nezvedne. Programy, které sval posílily, riziko naopak snížily výrazně, na 0,315. Lépe než samotné protahování dopadly i programy, které skládaly víc věcí dohromady, a cvičení rovnováhy.",
        "Protahování má své místo, když chcete dlouhodobě udržet rozsah pohybu. Jako jediná pojistka před zápasem ale nestačí. Ve studiích chránila síla a příprava, která sílu a rovnováhu obsahuje."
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
      "claim": "Posilování ve studiích snížilo sportovní zranění zhruba na třetinu.",
      "body": [
        "Stejný souhrn studií, který u protahování ochranu nenašel, ji našel u posilování. Riziko vyšlo 0,315, interval 0,207 až 0,480, tedy celé pod jedničkou. Autoři to shrnuli tak, že posilování snížilo sportovní zranění na méně než třetinu. Šlo o 25 studií, 26 610 lidí a 3 464 zranění.",
        "Silnější sval a šlacha líp podrží kloub, když přijde náhlá změna směru nebo dopad. Trénink taky učí tělo zvládat zátěž, kterou by jinak potkalo poprvé až v zápase. Účinek se ukázal u náhlých úrazů i u úrazů z přetížení.",
        "Úrazy tím nezmizí. Družstvo, které posiluje, jich ale ve studiích mělo výrazně míň než družstvo, které jen protahovalo nebo jen hrálo. Část týdne proto patří síle, ne jen hře. A přidává se postupně, ne narychlo před turnajem."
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
      "topic": "Rozcvičení",
      "claim": "Rozcvičení, které chrání, není jen klus.",
      "body": [
        "Program FIFA 11+ je rozcvičení pro fotbal. Běhá se v něm, ale taky se posiluje, balancuje a skáče s důrazem na dopad. Souhrn šesti studií u rekreačního a nižšího fotbalu našel u téhle novější verze riziko 0,61, interval 0,48 až 0,77. To je zhruba o 39 procent míň zranění. Starší a kratší verze FIFA 11 ten účinek neukázala.",
        "Samotné proběhnutí zvedne tep, ale nenaučí koleno a kotník, jak dopadnout. 11+ přidává právě ty úkoly, při kterých se zranění v zápase stávají. Studie byly u lidí mimo nejvyšší soutěž a počítaly hodiny na hřišti. Není to tedy slib pro profesionální kádr ani stejné procento v každém sportu. Je to důkaz, že záleží na tom, co v rozcvičení je.",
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
      "claim": "Svalovici druhý den nedělá kyselina mléčná.",
      "body": [
        "Při tuhé práci sval tvoří laktát. Pořád se mu říká kyselina mléčná a pořád se od něj čeká, že právě on bolí ještě zítra. Opožděná bolest svalů, v literatuře DOMS a lidově svalovice, se ale ozve později. Nejhorší často bývá až další den. Laktát se přitom vrátí k původní hladině zhruba do hodiny.",
        "Kdyby šlo o něj, bolelo by to nejvíc tam, kde ho vzniklo nejvíc. Práce, při které se sval zkracuje, ho vyrobí víc a tuhle pozdní bolest skoro nedělá. Práce, při které sval brzdí a prodlužuje se, ho zvedne míň a bolest ano. Přehledy se opírají o starší pokus s během po rovině a z kopce. Shodují se, že představa „zbytkové kyseliny“ u svalovice neobstojí.",
        "Druhý den tedy ve svalu nezůstal jed z poslední minuty tréninku. Sval se potkal se zátěží, na kterou nebyl zvyklý, a jeho čidla hlásí citlivost. Lehké rozhýbání nevadí. Stejná tvrdá dávka hned znovu ano. Příště se podobná zátěž přidává po kouskách, protože na známou práci si sval zvykne."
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
      "claim": "Víc bolí práce, při které sval brzdí a prodlužuje se.",
      "body": [
        "Když sval pod zátěží povoluje a natahuje se, jde o excentrickou kontrakci. Sval přitom pořád vyvíjí sílu, jen se prodlužuje. Je to sběh, dosednutí do dřepu nebo spouštění činky. Právě tahle práce, hlavně když je nová, souvisí s opožděnou bolestí svalů. Práce, při které se sval jen zkracuje a zvedá, ji spouští mnohem míň, i když je metabolicky náročná.",
        "Při brzdění se část vláken a jejich obalů potká se silou, na kterou nejsou zvyklá. Přehled v Journal of Physiological Sciences dodává, že viditelné poškození pod mikroskopem není nutná podmínka. Bolest umí vzniknout i bez něj. Poškození stačí, ale není jediná cesta.",
        "Život je plný brzdění. Schody dolů, doskok, položení nákupu. Trénink, který jen zvedá, na to tělo nepřipraví. Když brzdění přidáte poprvé ve velkém, přijde citlivost. Když ho přidáváte často a po mále, další stejná dávka už bolí míň. Proto se začíná kratší trasou, ne proto, aby se brzdění vynechalo."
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
      "claim": "Sedy-lehy tuk z břicha nespálí.",
      "body": [
        "Představa, že cvičením jedné partie zmizí tuk hned vedle ní, se jmenuje lokální spalování. Souhrn 13 kontrolovaných studií u 1 158 lidí ve věku 14 až 71 let srovnával procvičenou končetinu s tou druhou, která odpočívala. Účinek vyšel −0,03, interval −0,10 až 0,05. Tuk u svalu, který pracoval, neubyl víc, ať šlo o jakýkoli program.",
        "Sval pálí palivo, které mu přinese krev. Nepálí tukovou vrstvu, která nad ním leží jako sklad. Tuk se z buněk uvolňuje do oběhu podle hormonů a podle toho, kolik energie tělo za den přijme a vydá. Ne podle toho, který sval se zrovna hýbe.",
        "Hodina lehů-sedů může střed těla posílit. To je pro záda i pro sport užitečné. Tuk na břiše tím sama neodebere. Množství tuku mění pohyb celého těla spolu s tím, co sníte. Síla břicha a úbytek tuku jsou dvě různé věci a obě mají svůj důvod."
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
      "claim": "Větší pot neznamená, že spalujete víc tuku.",
      "body": [
        "MedlinePlus popisuje pot jako čirou slanou tekutinu. Žlázy v kůži ji vypouštějí proto, aby se tělo ochladilo. Víc potu je normální v horku, při cvičení, při úzkosti nebo při horečce. Kapka na čele tedy není tuk, který právě opustil břicho.",
        "Kolik vody odejde, záleží na teplotě, oblečení, vlhkosti vzduchu i na tom, jak je kdo zvyklý se potit. Dva lidé mohou udělat stejnou práci. Jeden bude mokrý a druhý skoro suchý. Výdej energie je o práci svalů, ne o tom, kolik slané vody steklo na zem.",
        "Vrstvy oblečení navíc zvednou pot a váha může dočasně klesnout o vodu. Jakmile se napijete, voda se vrátí. Tuk se takhle neodpaří. A jak ukázaly studie lokálního cvičení, ani práce jednoho svalu neubere tuk právě nad ním. Počítá se, jak dlouho a jak živě se hýbete, ne jak mokré je tričko."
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
      "topic": "Učení",
      "claim": "Dovednost se líp učí, když koukáte na výsledek pohybu, ne na loket.",
      "body": [
        "V motorickém učení záleží na tom, kam jde pozornost. Zevní zaměření míří na účinek pohybu. Kam letí míč, jak zní dopad, kam má dojít činka. Vnitřní zaměření kouká do těla, na koleno nebo na loket.",
        "Souhrn 73 studií našel u výkonu pro zevní zaměření účinek 0,264. U zapamatování to bylo 0,583 a při použití dovednosti v nové situaci 0,584. Věk, zdraví ani úroveň dovednosti ten rozdíl nestíraly. Vzdálenější cíl, třeba let míče místo pohybu ruky, vycházel ještě o něco lépe, účinek 0,224.",
        "Když hlava hlídá každý kus těla, pohyb se rozpadne na návod a svaly se zapojí zbytečně tvrdě. Když hlídá cíl, řízení se víc podobá tomu, jak pohyb používáme venku. Doplňková analýza ukázala i úspornější práci svalů. Rada „dívej se na nohy“ proto často pohyb zhorší právě ve chvíli, kdy ho chceme opravit. Lepší věta míří ven."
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
      "topic": "Učení",
      "claim": "Nový pohyb se ukládá i ve spánku, ne jen při nácviku.",
      "body": [
        "Po nácviku dovednost často ještě přes noc dozraje. Přehled o motorickém představování shrnuje, že spánek hraje podstatnou roli v tom, jak se výkon po skutečném cvičení upevní. Laboratorní studie našly podobné noční přírůstky i po tom, co lidé pohyb jen pečlivě prošli v hlavě. Pomohl i krátký spánek přes den, pokud v něm byl aspoň lehký spánek.",
        "Ve spánku mozek čerstvé stopy přehrává a spojuje, aniž byste cvik znovu dělali. Není to kouzlo polštáře. Je to pokračování motorického učení v klidu. Když po nácviku hned přijde úplně jiný úkol, může se čerstvá stopa přepsat.",
        "Odpolední nácvik nového hodu a pak obyčejná noc dávají ráno šanci, že hod sedí líp. Učení pozdě v noci, po kterém ještě hodinu sledujete jiný pohyb, tuhle výhodu bere. Nácvik nekončí posledním opakováním. Končí až tím, že tělo dostane spánek."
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
      "topic": "Učení",
      "claim": "Dospělým pomáhá střídat varianty. Malým dětem to skoro nic nepřidá.",
      "body": [
        "Když se pořád dokola opakuje jedna verze cviku, jde to na místě lehce. Když se verze střídají, je to těžší a na tréninku to vypadá hůř. Souhrn studií z roku 2024 u zapamatování našel u střídání střední přínos. V laboratoři byl výrazný, v běžném sportu skoro žádný. U dospělých a starších byl. U mladých vyšel malý a statisticky nevyšel.",
        "Střídání nutí mozek pokaždé znovu vybrat plán pohybu, místo aby jel podle jedné šablony. Učení se tím zpomalí a paměť pak drží líp. U dětí je učení rozjeté jinak a studie tenhle trik spolehlivě neukazují. Není tedy pravda, že by malé děti neměly nic opakovat. Není ani pravda, že by dospělý měl celou hodinu jet jedinou variantu a čekat, že mu zůstane.",
        "Dospělý, který se učí hod nebo krok a dělá pořád totéž, se na tréninku cítí dobře a za týden je zaskočený. Jemu se vyplatí střídat vzdálenost, stranu nebo tempo. U mladšího dítěte klidně nechte delší sérii stejného úkolu. Pestrost dejte do hry, ne do umělého míchání po každém pokusu."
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
      "topic": "Učení",
      "claim": "Představa cviku pomůže, nácvik nenahradí.",
      "body": [
        "Motorické představování znamená živě si projít pohyb, aniž by se sval hýbal jako při výkonu. Přehled chování i snímků mozku ukazuje, že takové zkoušení umí výkon posunout. Část přírůstku se objeví až později, třeba po spánku. Není to ale stejná dávka jako skutečné opakování.",
        "Mozek při živé představě zapíná část sítí, které používá i při opravdovém pohybu. Chybí mu zpráva z dopadu, z míče a z únavy. Bez ní se dovednost nedoladí do podmínek, ve kterých ji pak chcete použít. Úkoly v laboratoři, třeba posloupnost prstů, představě sedí líp než chaotická hra.",
        "Zraněný, který pohyb aspoň projde v hlavě, neztratí celý týden. Dítě, které si hod jen představuje a nikdy nehodí, se hod nenaučí. Nejlepší pořádek je krátká představa, pak skutečné pokusy a v noci spánek. Představa umí srovnat pozornost na cíl. Hodinu, ve které tělo dostane chybu a opravu, nenahradí."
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
      "topic": "Děti",
      "claim": "Pohybové dovednosti se dá naučit i po dvanáctém roce. Žádné okno se nezavírá.",
      "body": [
        "Ve sportu se často říká, že věk zhruba od šesti do dvanácti let je zlaté okno pro techniku. Studie, která srovnala desetileté, osmnáctileté a čtyřicetileté na hodu šipkou slabší rukou, to nepotvrdila. Všichni začínali podobně a terč byl přizpůsobený velikosti těla. Křivky učení se nelišily. Děti byly jen nestálejší.",
        "Modely dlouhodobé přípravy sportovce kreslí okna pro rychlost, sílu nebo vytrvalost podle věku. Přehled ve Strength and Conditioning Journal dochází k tomu, že obecná citlivá období pro celé pohybové schopnosti oporu nemají a neměla by přípravu mládeže řídit. Když se něco v jednom věku netrénuje, neznamená to, že dospělý už svůj strop nepotká.",
        "Dovednost je výsledek cvičení, ne razítka v kalendáři. Začít později jde. Zároveň platí, že raná hra s míčem, během a rovnováhou dá širší zásobu, ze které se později staví. Není to poslední vlak. Čím dřív je hra pestrá, tím víc je z čeho brát. Učit se dá i potom."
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
      "topic": "Děti",
      "claim": "V jednom českém souboru předškoláků děvčata hůř házela a chytala.",
      "body": [
        "Tým z FTVS UK, včetně Martina Musálka, změřil 121 dětí na konci školky, v průměru v šesti a půl letech. Test MABC-2 sledoval šikovnost rukou, házení a chytání a rovnováhu. Těžké motorické obtíže mělo 2,5 procenta dětí. Riziko dalších obtíží 10,7 procenta. Na průměru testu nebo pod ním bylo 64 procent chlapců a 81,6 procenta dívek.",
        "Chlapci byli v házení a chytání lepší. Velikost rozdílu byla 1,10. V celkové šikovnosti rukou a v rovnováze už takový rozdíl nebyl. Házení a chytání není dárek, který přijde s věkem. Je to dovednost z opakované hry s míčem. Když ji děvčata potkávají míň, test to na konci školky ukáže.",
        "Jde o jeden soubor, ne o všechna města. Pořád je to varování z domácí laboratoře. Konec školky je doba, kdy se základní dovednosti mají stihnout, protože na nich stojí pozdější sport. Když chybí hod a chycení, dítě se míčovým hrám vyhne a mezera se zvětší. Autoři proto píšou, že právě házení a chytání je u předškolních dívek potřeba podpořit."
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
      "topic": "Děti",
      "claim": "Slabší výsledek v testu může znamenat jen pomalejší vyspívání.",
      "body": [
        "Martin Musálek z FTVS UK vysvětluje, že pohybová výkonnost dětí se s růstem mění nerovnoměrně. Někdo je dočasně nad vrstevníky, protože dřív vyspěl, ne proto, že by měl výjimečný talent. Někdo vypadá podprůměrně, protože jeho tělo zraje pomaleji. Kalendářní věk a biologická zralost nejsou totéž.",
        "Testy síly a rychlosti čtou i velikost těla a nástup puberty. Dřívější vyspělost přidá centimetry a sílu, které trénink ještě nevyrobil. V českém dorosteneckém hokeji se podle Musálka prosazují spíš vyspělí hráči. Těm pomalejším se nedává čas dozrát. Obě skupiny přitom potřebují jiný trénink, mají-li obstát až mezi dospělými.",
        "Výběr podle výsledku dneška vyhazuje pozdní typy a přeceňuje rané. Dítě, které je mezi nejmenšími ve třídě, může za rok vypadat jinak. Z jednoho testu se proto nevyplatí dělat ortel. Lepší je nechat ho u pohybu, který jeho tělo teď unese."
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
      "topic": "Děti",
      "claim": "Skoky a běh v dětství staví kost na desítky let dopředu.",
      "body": [
        "Kost je živá tkáň. Staré kousky se odbourávají a nové se ukládají. V dětství a v dospívání se ukládá mnohem víc, než se bere. NIAMS píše, že u většiny lidí kostní hmota vrcholí v polovině až na konci dvacátých let. Tahle zásoba pak ovlivňuje kosti po zbytek života.",
        "Fyzicky aktivní děti získají víc kostní hmoty a obvykle si ji udrží i v dospělosti. Kdy vrchol přijde, určují geny. Pohyb před pubertou je ale pro růst zdravé kosti zvlášť důležitý. Nejvíc zabírají činnosti, které nesou váhu a ještě přidají tah nebo náraz. Skoky, běh, tanec, gymnastika, míčové hry.",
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
        "NIAMS uvádí, že kostní hmota se nabírá během růstu. U většiny lidí vrcholí v polovině až na konci dvacátých let. U mužů bývá vrchol vyšší a úbytek později pomalejší. Mimo jiné proto, že ženy po přechodu přijdou o estrogen, který kost hlídá. Téměř celá dospělá kost se přestaví zhruba každých deset let.",
        "I když už člověk neroste do výšky, kost pořád vyměňuje materiál. Když je zatížená, nová vrstva se ukládá hustěji. Když je jen v klidu, přestavba umí hmotu ubírat. Patnáctiletý, který už vyrostl, proto nemá hotovou kost. Pětadvacetiletý, který přestal skákat, ji pořád může ovlivnit.",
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
      "claim": "Při artróze pohyb bolest spíš zvládá, než aby kloub dál ničil.",
      "body": [
        "Osteoartróza, lidově artróza, je opotřebení kloubu. Bolí při něm pohyb i klid. Americká doporučení k pohybové aktivitě píšou, že pravidelný pohyb lidem s ní pomáhá. Konkrétně 150 minut středně svižné aerobní aktivity týdně plus posilování zlepšuje zvládání bolesti, funkci a kvalitu života.",
        "Kloub potřebuje pohyb, aby se chrupavka proplachovala a sval kolem něj kloub držel. Když člověk z bolesti přestane chodit, sval slábne a další krok bolí víc. Běžná chůze a posilování jsou jiná dávka než roky profesionálních dopadů. Velmi vysoká nárazová zátěž u vrcholových sportovců už s vyšším rizikem artrózy kyčle a kolena souvisí, hlavně kvůli zraněním.",
        "Klid kloub nezachrání. Bolest je signál k úpravě cviku, ne automaticky k konci pohybu. Při silné bolesti patří plán k lékaři nebo fyzioterapeutovi. Princip ze směrnic je ale jasný. Hýbat se v mezích, které kloub druhý den ještě snese."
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
        "Při zdravém a běžně probíhajícím těhotenství je podle ACOG bezpečné v pohybu pokračovat nebo s ním začít. Pohyb nezvyšuje riziko samovolného potratu, nízké porodní hmotnosti ani předčasného porodu. WHO dochází k podobnému závěru. U žen bez zdravotní překážky nesouvisí s vyšším výskytem potratu, mrtvorozenosti ani komplikací porodu.",
        "Rada ležet a šetřit se pochází z doby, kdy se každý otřes bral jako hrozba. Novější souhrny u běžné zátěže ukazují opak. Svaly, srdce i záda pracují dál. Plod z klidu matky výhodu nemá. Výjimky existují. Krvácení, bolest na hrudi, závrať nebo pravidelné stahy jsou důvod hned přestat a ozvat se lékaři.",
        "Žena, která bez důvodu stráví těhotenství v klidu, ztrácí kondici a záda ji bolí víc. Žena, která chodí a plave, si drží sílu na porod i na měsíce po něm. Není to závod. Je to pokračování obyčejného pohybu, nebo velmi pozvolný start. Plán patří do prenatální poradny."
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
      "claim": "V těhotenství je základ 150 minut svižného pohybu týdně.",
      "body": [
        "WHO i ACOG doporučují ženám bez komplikací aspoň 150 minut středně svižné aerobní aktivity za týden. Střední tempo znamená, že tep stoupne, člověk se může zpotit a ještě mluví, ale nezpívá. Minuty se dají rozdělit na pětkrát třicet, nebo na desetiminutové kusy.",
        "Kdo začíná, může podle ACOG začít na pěti minutách denně a každý týden přidat pět minut, dokud se nedostane na třicet. Pozvolný start chrání ženu, která před těhotenstvím nesportovala, před skokem, na který není zvyklá. Kratší kusy se sčítají. Tělo nerozlišuje, jestli pohyb přišel v jednom bloku.",
        "ACOG mezi přínosy uvádí úlevu od bolesti zad a od zácpy. Pohyb taky může snížit riziko těhotenské cukrovky, preeklampsie a císařského řezu. Slovo může je ve zdroji schválně. V podkladech WHO vyšlo u těhotenské cukrovky riziko 0,71, interval 0,57 až 0,89, a nižší přírůstek hmotnosti v průměru o 1,14 kilogramu."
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
      "claim": "Po třetím měsíci těhotenství necvičte na zádech.",
      "body": [
        "WHO mezi bezpečnostními zásadami uvádí vyhnout se cvičení vleže na zádech po prvním trimestru. ACOG vysvětluje proč. Děloha v té poloze tlačí na velkou žílu, která vrací krev k srdci. Dlouhé nehybné stání zase nechává krev hromadit v nohou. Obojí může na chvíli snížit krevní tlak a přivodit slabost.",
        "Žíla, která sbírá krev z dolní poloviny těla, běží pod dělohou. Když na ni leží váha, průtok klesne a srdce má míň krve k vypumpování. V prvních měsících je děloha ještě malá. Proto se omezení týká doby po třetím měsíci.",
        "Lehy na zádech se zvedáním nohou do pozdějšího těhotenství nepatří. Patří tam cviky na boku, vsedě, v kleku nebo ve stoji. Když se v lehu zatočí hlava, stačí překulit se na bok. Není to panika. Je to uspořádání cév, které se dá obejít polohou."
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
      "claim": "V těhotenství jsou vazy volnější a těžiště jinde.",
      "body": [
        "ACOG popisuje, že hormony v těhotenství vazy uvolňují. Klouby jsou pohyblivější a snáz se zraní, takže se mají vynechat trhavé pohyby a výskoky. Rostoucí břicho zároveň posouvá těžiště dopředu. Pánev a bedra nesou víc a rovnováha je horší. Proto je na obyčejném kole větší riziko pádu než na rotopedu.",
        "Volnější vaz pustí kloub dál, než je zvyklý. Když k tomu přidáte odraz nebo pád, šlacha a vaz dostanou ránu, kterou by jindy udržely. Posunuté těžiště znamená, že schod, který žena dřív nevnímala, najednou stačí k pádu. Voda při plavání část váhy nese, proto ACOG plavání mezi šetrné volby řadí.",
        "Těhotenství není zákaz pohybu. Je to důvod vynechat zbytečné riziko pádu a nárazu do břicha. Kontaktní sporty, sjezd a gymnastiku ACOG odkládá. Chůze, plavání a rotoped zůstávají. Rovný povrch a pomalejší krok jsou součást cvičení."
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
      "claim": "Pánevní dno se v těhotenství vyplatí cvičit každý den.",
      "body": [
        "WHO u těhotných a u žen po porodu uvádí, že cvičení pánevního dna lze dělat denně, aby se snížilo riziko úniku moči. Je to vedle 150 minut aerobního pohybu a vedle posilování, ne místo nich. Po císařském řezu se má pohyb vracet postupně a po poradě s lékařem.",
        "Pánevní dno je skupina svalů, která drží močový měchýř a další orgány. Při kašli nebo při zátěži se stáhne. Těhotenství a porod tuhle skupinu zatíží vahou i průchodem dítěte. Cílené stahy ji učí zapnout se včas. Není to vidět zvenku, proto se cvik snadno vynechá, ačkoli zabere chvilku.",
        "Cvik neslíbí, že únik nepřijde nikdy. Doporučení ho ale dává právě jako prevenci. Po císařském řezu se nespěchá s během. Spěchá se s otázkou, kdy smí začít aspoň jemné stahy a chůze."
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
      "topic": "Stáří",
      "claim": "Pomalá procházka sama pády se zraněním neodvrátí.",
      "body": [
        "Chůze je pro srdce, náladu i kosti cenná. Americká doporučení ale upozorňují, že samotná pomalá chůze riziko zranění a zlomenin z pádů nejspíš nesnižuje. Nejlíp vycházejí programy z víc složek. Posilování, rovnováha, někdy nácvik chůze a středně svižný pohyb.",
        "Pád často přijde ve chvíli, kdy se tělo zakymácí a sval nohy nestihne přitáhnout. Pomalá chůze po rovné cestě tenhle reflex neučí. Stoj na jedné noze, vstávání ze židle a chůze pata–špička ano. Síla stehen pak dá energii krok zachránit.",
        "WHO proto lidem od 65 let přidává aspoň tři dny v týdnu cvičení rovnováhy a síly. Cíl je soběstačnost a míň pádů. Kdo chodí každý den, může stejně spadnout doma o koberec. Ke chůzi patří pár minut rovnováhy a síly. Když na 150 minut svižnějšího pohybu zdraví nestačí, platí být aktivní podle možností, ne nedělat nic."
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
      "topic": "Stáří",
      "claim": "Od pětašedesáti patří rovnováha do týdne stejně jako chůze.",
      "body": [
        "WHO doporučuje lidem od 65 let stejnou aerobní dávku jako mladším dospělým a k tomu aspoň dva dny posilování. Navíc aspoň tři dny pestrého cvičení, které zdůrazní rovnováhu a sílu. Cíl je soběstačnost a míň pádů. CDC to překládá do příkladů. Chůze pata–špička a vstávání ze sedu, vedle 150 minut středně svižné aktivity.",
        "S věkem se zhoršuje cit v chodidle, rychlost záškubu svalu i síla, která pád vyrovná. Cviky na rovnováhu tyhle věci znovu trénují v bezpečí, ne až na schodech. Tři dny nejsou náhoda. Jde o opakování, bez kterého se rovnováha neudrží, podobně jako se neudrží síla.",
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
      "claim": "I pomalá chůze místo sezení zdraví prospívá.",
      "body": [
        "Sedavé chování je čas vzhůru, který člověk tráví vsedě, vleže nebo v polosedě a skoro při tom nevydává energii. Hranice je zhruba jedenapůlnásobek klidového výdeje. WHO říká, ať dospělí, starší lidé i těhotné tenhle čas omezí a nahradí ho pohybem jakékoli intenzity, včetně lehké. Pomalá chůze už do sedavého chování nepatří.",
        "Dlouhé sezení drží svaly vypnuté a oběh pomalý. Lehký pohyb to přeruší, i když se u něj nezadýcháte. Směrnice zároveň neznají jedno číslo hodin, které by bylo bezpečné pro všechny. Riziko totiž záleží i na tom, kolik svižnějšího pohybu člověk stihne. Kdo sedí skoro pořád, má podle WHO dělat svižného a intenzivního pohybu víc, než je běžné doporučení.",
        "Večerní trénink nevymaže celý den na židli. Pomůže, ale mezery mezi sezením taky. U dětí se má omezit hlavně volný čas u obrazovek, protože víc sezení u nich souvisí i s kratším spánkem. Není potřeba hodina. Je potřeba vyměnit kus sezení za jakýkoli pohyb."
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
      "claim": "Počítá se i pár minut. Deset minut v kuse už není podmínka.",
      "body": [
        "Starší doporučení chtěla, aby se aerobní pohyb sčítal jen v blocích od deseti minut. WHO v podkladech z roku 2020 tuhle podmínku zrušila. Je střední jistota, že pohyb jakékoli délky souvisí s lepším zdravím. Americká směrnice z roku 2018 říká totéž. I krátký úsek, třeba vyjít pár pater, se do součtu počítá.",
        "Dřív se myslelo, že tělo musí nejdřív naskočit a teprve potom pohyb něco dělá. Měření čidly ukázala, že i krátké úseky svižného a intenzivního pohybu jdou do celkového prospěchu. Desetiminutové pravidlo lidi od pohybu spíš odhánělo. Kdo neměl souvislou půlhodinu, měl pocit, že nemá smysl začínat.",
        "Schody, cesta na zastávku a dvouminutová hra nejsou zbytky. Jsou to kusy týdne. Pořád platí, že víc pohybu udělá víc a že dospělý míří ke 150 až 300 minutám středního tempa. Cesta k tomu ale může být poskládaná z drobků. Jakékoli množství je lepší než žádné."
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
      "claim": "Střední tempo poznáte tak, že ještě mluvíte, ale už nezpíváte.",
      "body": [
        "Britská NHS popisuje střední intenzitu větou. Ještě dokážete mluvit, ale nezazpíváte slova písničky. Dech i tep jsou rychlejší a je vám tepleji. Ministerstvo zdravotnictví používá stejnou pomůcku. Vysoké tempo pozná podle toho, že se dýchá zhluboka a rychle a bez zastavení zvládnete jen pár slov.",
        "Intenzita není rychlost na displeji. Je to poměr vaší práce k tomu, co vaše tělo zrovna umí. Stejná chůze je pro někoho střední a pro trénovaného lehká. Řeč to změří bez přístroje, protože dech, který zbývá na větu, odpovídá tomu, kolik kyslíku svaly právě berou. Stejnou zkoušku používá i ACOG u těhotných.",
        "Kdo celou procházku zpívá, je spíš na lehkém tempu. To pořád nahrazuje sezení, ale do 150 minut středního tempa se nepočítá celé. Kdo nemůže říct větu, je výš a takovou dávku stačí mít kratší. Ve směru WHO odpovídá 75 minut vysokého tempa 150 minutám středního."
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
      "topic": "Nálada",
      "claim": "Jeden úsek pohybu umí ještě ten den ztišit úzkost.",
      "body": [
        "Americká doporučení říkají, že jediné sezení svižného až intenzivního pohybu může ještě v ten den snížit krevní tlak, zlepšit citlivost na inzulin, zlepšit spánek, zmírnit příznaky úzkosti a zlepšit některé poznávací funkce. Když se pohyb opakuje, jsou tyhle změny většinou větší. Snížení rizika nemocí přichází v řádu dnů až týdnů, ne až po letech.",
        "Pohyb hned mění průtok krve, hormony stresu i to, jak mozek třídí podněty. Není potřeba čekat, až se změní váha nebo vytrvalost. Část účinku je chemie jednoho odpoledne. Proto má smysl vyjít ven i v den, kdy už to nestihnete pořádně.",
        "Není to léčba úzkostné poruchy. Je to páka, kterou směrnice berou vážně a která je po ruce. Když se opakuje, přidá se i lepší spánek a trvalejší klid krevního tlaku. Jeden úsek tedy není náhrada za celý týden. Je to dnešní dávka."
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
      "topic": "Nálada",
      "claim": "Pravidelný pohyb zkracuje usínání a prohlubuje spánek.",
      "body": [
        "Americká doporučení berou jako silný důkaz, že svižný až intenzivní pohyb zlepšuje kvalitu spánku u dospělých. Zkracuje čas, než člověk usne, i čas, kdy je po usnutí vzhůru. Umí přidat hluboký spánek a ubrat denní ospalost. WHO doplňuje, že spánek zlepšují jak jednotlivé úseky pohybu, tak pravidelná aktivita.",
        "Tělo, které přes den pracovalo, má jasnější rozdíl mezi dnem a nocí. Teplota, hormony a únava svalů se srovnají do vlny, která večer klesá. Spánek není jen vypnutí hlavy. Je to dohra dne. Když den nemá žádný živější pohyb, vlna je plošší a usínání se táhne.",
        "Večerní rituál pomáhá, ale chybí mu denní práce těla. Většina dní venku je víc než jeden dlouhý víkend. Není to prášek. Je to opakování, po kterém má tělo důvod být unavené správným způsobem."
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
      "topic": "Nálada",
      "claim": "Úzkost umí pohyb ztišit ještě dnes, depresi spíš pravidelnost.",
      "body": [
        "WHO řadí zmírnění příznaků deprese a úzkosti mezi hlavní přínosy pohybu u dospělých. Americká doporučení rozlišují tempo. Jedno cvičení může úzkost ztišit ještě ten den. Ústup depresivních příznaků se objevuje spíš tehdy, když se pohyb opakuje.",
        "Úzkost je často tělesná. Tep, dech, napětí. Pohyb těm signálům dá úkol a pak je nechá opadnout. Depresivní příznaky souvisejí s delším rytmem spánku, aktivity a odměny, proto jedna procházka nestačí jako celý plán. Opakování ten rytmus vrací. Směrnice proto mluví o příznacích, ne o vyléčení diagnózy.",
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
      "claim": "Dětem patří v průměru hodina živějšího pohybu denně.",
      "body": [
        "Pro věk 5 až 17 let WHO doporučuje v průměru 60 minut středně svižného až intenzivního pohybu denně, většinou aerobního, v součtu za týden. Není to příkaz mít každý den přesně stejných šedesát minut. Podklady říkají, že studie používaly práh průměru, ne minimum v každém jednotlivém dni.",
        "Alespoň tři dny v týdnu má být pohyb intenzivní a má posilovat svaly a kosti. Srdce, kost i mozek dětí reagují na součet a na občasné vyšší tempo, ne na to, jestli neděle vyšla přesně jako úterý. Průměr dovolí, aby jeden den pršelo a druhý se dohnalo. Tři dny síly a kostí zůstávají, protože právě ty tkáně potřebují opakovaný signál.",
        "Praktický účet je sedmkrát šedesát, tedy 420 minut týdně, plus skoky nebo lezení aspoň třikrát. Americké CDC pro věk 6 až 17 let formuluje cíl přísněji, jako 60 minut každý den. Oba směry se shodnou na tom, že hodina živého pohybu je měřítko, ne strop. Nedělní výlet sám průměr nesplní."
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
      "claim": "Předškolák potřebuje za den aspoň tři hodiny pohybu.",
      "body": [
        "WHO pro děti ve věku 3 až 4 roky doporučuje aspoň 180 minut různého pohybu denně. Z toho aspoň 60 minut má být svižnější až intenzivní tempo, rozložené do dne, a víc je lepší. Volný čas u obrazovky nemá přesáhnout hodinu a méně je lepší.",
        "U dětí od jednoho do dvou let je taky aspoň 180 minut pohybu různého tempa. U ročních se obrazovka nedoporučuje vůbec a u dvouletých je strop hodina. Malé dítě se učí svět pohybem. Hodina kroužku tenhle účet nesplní, když zbytek dne stráví v kočárku nebo u videa.",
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
      "claim": "Posílí jen ten sval, který opravdu pracuje.",
      "body": [
        "Americká doporučení píšou, že účinek posilování se týká svalů, které právě dělají práci. Proto se mají procvičit nohy, boky, záda, břicho, hrudník, ramena i paže. Odpor může být činka, guma nebo vlastní tělo. Posilovna není potřeba. Potřeba je, aby v týdnu přišel signál na každou velkou partii.",
        "Sval roste a sílí tam, kde opakovaně táhne nebo brzdí. Sousední sval o tom nedostane zprávu. Kdo celý rok dělá jen břicho, má silnější břicho a pořád slabé nohy na schody. Kdo jen běhá, má vytrvalost a pořád slabý úchop i záda na zvednutí dítěte. Proto nějaký pohyb sílu celého těla nezajistí.",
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
        "Americká doporučení píšou, že riziko úrazu kostí, svalů a kloubů souvisí s mezerou mezi tím, co tělo umí, a tím, co po něm najednou chcete. Když se má dávka zvýšit, má se zvýšit postupně, ať začínáte odkudkoli. Kdo se nehýbe, má začít nízko a pomalu. Nejdřív mírnější tempo, pak častěji, pak déle.",
        "Tkáň se přizpůsobuje zátěži, kterou opakuje. Nová dávka, která je o kus dál, přijde dřív, než se vaz, šlacha a kost stihnou předělat. Stejný výlet, který zvládne člověk zvyklý chodit, zraní člověka, který vstal rovnou na horu. Postup není slabost. Je to způsob, jak mezeru zmenšit dřív, než skočí.",
        "Předsevzetí od zítra každý den hodinu je častý scénář úrazu i konce chuti. Lepší je tento týden polovina toho, co chcete za měsíc. Platí to pro děti, které po zimě naskočí do kroužku, i pro dospělé po nemoci. Návrat po pauze je nový start, ne pokračování tam, kde jste skončili v létě."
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
      "claim": "Cvičení rovnováhy ve studiích snížilo zranění zhruba na polovinu.",
      "body": [
        "V souhrnu Lauersena a kolegů mělo cvičení propriocepce, tedy vnímání polohy a rovnováhy, riziko zranění 0,550. Interval byl 0,347 až 0,869. To je zhruba polovina rizika proti srovnání, i když interval je širší než u posilování. Není to nula. Je to posun, který se ve studiích opakoval.",
        "Kotník a koleno se zraní, když tělo pozdě zjistí, že se kloub hýbe špatným směrem. Cviky na rovnováhu tenhle odhad trénují na malé ploše a v bezpečí. Sval se naučí přitáhnout dřív, než je pozdě. Proto se rovnováha objevuje i v rozcvičeních typu FIFA 11+, která zranění ve fotbale snižovala.",
        "Není to jen stoj na jedné noze pro starší lidi. Hráč, který jen běhá a nikdy na jedné noze nestojí, má rychlost a nemá pojistku při doskoku. Pár minut rovnováhy po tréninku je levnější než týden bez kotníku."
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
      "claim": "Pohyb umí zpomalit úbytek kostní denzity. Ve studiích se to ukazuje už kolem 90 minut týdně.",
      "body": [
        "Americká doporučení píšou, že častý úbytek hustoty kostí s věkem lze pravidelným pohybem zpomalit. Platí to pro svižný pohyb, posilování a aktivity, které kost zatěžují, ve středním nebo vyšším tempu. Rozptyl dávek ve studiích je široký. Podstatné změny podle textu začínají už kolem 90 minut týdně.",
        "Kostní denzita říká, kolik minerálu je v kosti uloženo. Když kost cítí tah a náraz, zpomalí odbourávání a podrží víc. Devadesát minut nejsou celé dny v posilovně. Jsou to třeba tři půlhodiny svižné chůze, tance nebo cvičení se zátěží.",
        "Věta se týká zpomalení úbytku, ne toho, že by 90 minut splnilo všechny ostatní cíle. Pro srdce dospělých pořád platí 150 až 300 minut. Kdo přidá i posilování, zasáhne zároveň sval, který kost tahá a při pádu ji chrání."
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
      "claim": "U dětí jde víc sezení ruku v ruce s kratším spánkem.",
      "body": [
        "WHO u dětí a dospívajících spojuje víc sezení s větším množstvím tělesného tuku, horší zdatností, horším chováním vůči druhým a s kratším spánkem. Doporučení zní sezení omezit, zejména volný čas u obrazovek. Přesný minutový strop pro věk 5 až 17 let z důkazů nevyčíslili. U předškoláků strop je. Hodina, a méně je lepší.",
        "Sezení u obrazovky často sahá do hodiny, kdy má tělo zhasínat. Světlo a příběh drží pozornost vzhůru a svaly mezitím nedostaly denní práci, po které se líp usíná. V podkladech WHO delší čas u televize a u obrazovek souvisel s kratším spánkem. U počítačových her se v citovaném přehledu stejná souvislost nenašla, takže nejde o každé kliknutí stejně. Širší závěr o sezení a spánku zůstává.",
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
    },
    "mozek-hipokampus": {
      "id": "mozek-hipokampus",
      "kind": "fakt",
      "topic": "Mozek",
      "claim": "Pravidelný vytrvalostní pohyb dokáže v dospělosti zvětšit centrum paměti v mozku.",
      "body": [
        "Dlouho se věřilo, že dospělý mozek už jen postupně ztrácí buňky. Dnes víme, že si po celý život zachovává neuroplasticitu — schopnost přestavovat spojení mezi nervovými buňkami. Jednou z oblastí, která na pohyb reaguje nejvýrazněji, je hipokampus, klíčová struktura pro paměť a prostorovou orientaci.",
        "Při svižné chůzi, běhu nebo jízdě na kole se zlepšuje prokrvení mozku a stoupá hladina neurotrofního faktoru BDNF. Tato bílkovina funguje jako výživa pro nervové buňky: podporuje jejich přežívání, tvorbu nových spojů a v hipokampu i vznik nových neuronů.",
        "V dospělosti hipokampus přirozeně mírně ubývá. Pravidelný vytrvalostní pohyb tento úbytek nejen brzdí, ale dokáže objem hipokampu i o něco zvětšit — a tím podpořit paměť a duševní svěžest do pozdějšího věku."
      ],
      "sources": [
        [
          "Erickson a kol.: Exercise training increases size of hippocampus and improves memory (PNAS, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/21282661/"
        ]
      ]
    },
    "srdce-tepy": {
      "id": "srdce-tepy",
      "kind": "fakt",
      "topic": "Srdce",
      "claim": "Srdce za jediný den udeří přibližně stotisíckrát a přečerpá tisíce litrů krve.",
      "body": [
        "V klidu lidské srdce tepe zhruba šedesátkrát až osmdesátkrát za minutu a každým stahem pošle do oběhu několik desítek mililitrů krve. Za čtyřiadvacet hodin se to nasčítá na zhruba sto tisíc stahů a kolem sedmi tisíc litrů přečerpané krve, aniž by se sval kdykoli zastavil na přestávku.",
        "Tuhle vytrvalost umožňuje zvláštní stavba srdeční svaloviny, takzvaného myokardu. Jeho buňky jsou doslova nabité mitochondriemi — drobnými buněčnými elektrárnami, které umí vyrábět energii nepřetržitě za přítomnosti kyslíku. Srdeční sval proto na rozdíl od kosterních svalů při běžné práci nepodléhá únavě.",
        "Při pravidelném vytrvalostním pohybu se srdce postupně přizpůsobuje: komory pojmou o něco víc krve a svalovina pracuje úsporněji. Stejné množství kyslíku pak tělu dodá s menším počtem tepů za minutu, takže v klidu pracuje s větší rezervou."
      ],
      "sources": [
        [
          "InformedHealth.org (NCBI Bookshelf): How does the heart work?",
          "https://www.ncbi.nlm.nih.gov/books/NBK279249/"
        ]
      ]
    },
    "dech-branice": {
      "id": "dech-branice",
      "kind": "fakt",
      "topic": "Dech",
      "claim": "Při klidném dýchání odvede většinu práce jediný sval — bránice.",
      "body": [
        "Bránice je klenutý sval, který odděluje hrudní dutinu od břišní. Při nádechu se stáhne a klesne níž, čímž zvětší prostor v hrudníku, vytvoří podtlak a plíce nasají vzduch. V klidu zařizuje zhruba sedmdesát až osmdesát procent dechové práce, zatímco krční a ramenní svaly mají odpočívat.",
        "Bránice ale není jen dýchací píst. Spolu s břišními svaly, hlubokými svaly zad a pánevním dnem tvoří systém, který zevnitř zpevňuje trup a chrání páteř při zvedání, běhu i obyčejné chůzi. Její pohyb navíc jemně masíruje orgány v břišní dutině a pomáhá návratu žilní krve k srdci.",
        "Když je dech dlouhodobě mělký a zvedají se při něm hlavně ramena, přetěžují se pomocné nádechové svaly v oblasti šíje a hrudníku. Hlubší práce bránice naopak šetří energii a souvisí i se zklidněním srdečního tepu při výdechu."
      ],
      "sources": [
        [
          "StatPearls (NCBI Bookshelf): Anatomy, Thorax, Diaphragm",
          "https://www.ncbi.nlm.nih.gov/books/NBK519558/"
        ]
      ]
    },
    "slachy-pruziny": {
      "id": "slachy-pruziny",
      "kind": "fakt",
      "topic": "Šlachy",
      "claim": "Achillova šlacha funguje při běhu jako pružina, která vrací část energie do dalšího kroku.",
      "body": [
        "Šlacha není jen pasivní provaz, který spojuje sval s kostí. Je to pružná kolagenová tkáň. Při každém došlapu při běhu se Achillova šlacha spolu s klenbou chodidla natáhne a uloží v sobě mechanickou energii — podobně jako natažená guma nebo ocelová pružina.",
        "V okamžiku odrazu se šlacha bleskově smrští zpět a velkou část uložené energie vrátí do pohybu vpřed. Tomuhle ději se říká cyklus protažení a zkrácení. Díky němu nemusí lýtkové svaly vyrobit veškerou sílu odrazu samy z chemické energie, což dělá lidský běh překvapivě úsporným.",
        "Šlacha se stejně jako sval přizpůsobuje zátěži, jen pomaleji, protože má slabší prokrvení. Postupná, pravidelná zátěž zlepšuje její tuhost a odolnost, zatímco náhlé přetížení bez přípravy ji snadno podráždí."
      ],
      "sources": [
        [
          "PubMed: Quantifying mechanical loading and elastic strain energy of the human Achilles tendon during walking and running",
          "https://pubmed.ncbi.nlm.nih.gov/33712639/"
        ],
        [
          "PubMed: Tendon elastic strain energy in the human ankle plantar-flexors and its role with increased running speed",
          "https://pubmed.ncbi.nlm.nih.gov/24948642/"
        ]
      ]
    },
    "spanek-cisteni": {
      "id": "spanek-cisteni",
      "kind": "fakt",
      "topic": "Spánek",
      "claim": "Během hlubokého spánku mozek doslova proplachuje prostor kolem buněk od odpadních látek.",
      "body": [
        "Přes den mozek pracuje na plný výkon a jako vedlejší produkt látkové výměny v něm vznikají bílkovinné zbytky, mimo jiné beta-amyloid. Mozek ale nemá klasické lymfatické cévy jako zbytek těla. O jeho úklid se stará takzvaný glymfatický systém.",
        "Když usneme hlubokým spánkem, mezibuněčný prostor v mozkové tkáni se znatelně rozšíří. Mozkomíšní mok pak může mnohem snáz proudit kolem nervových buněk a odplavovat nahromaděné metabolické zplodiny pryč z mozku.",
        "Spánek tedy není jen pasivní vypnutí. Je to aktivní noční údržba, bez které se v mozku hromadí únavové a odpadní látky a druhý den klesá pozornost, rychlost reakcí i schopnost učit se novým pohybům."
      ],
      "sources": [
        [
          "Xie a kol.: Sleep drives metabolite clearance from the adult brain (Science, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/24136970/"
        ]
      ]
    },
    "svaly-myokiny": {
      "id": "svaly-myokiny",
      "kind": "fakt",
      "topic": "Svaly",
      "claim": "Pracující sval není jen motor — vylučuje do krve signální látky, které komunikují s celým tělem.",
      "body": [
        "Kosterní svaly dnes fyziologie řadí mezi žlázy s vnitřním vyměšováním. Ve chvíli, kdy se sval opakovaně stahuje, začne do krevního oběhu uvolňovat stovky signálních bílkovin a peptidů zvaných myokiny.",
        "Tyto látky cestují krví ke vzdáleným orgánům a předávají jim zprávu, že tělo je v pohybu. Ovlivňují hospodaření s energií v játrech a tukové tkáni, tlumí chronický zánět nízkého stupně, podporují přestavbu kostí a některé z nich působí až v mozku.",
        "Právě myokiny vysvětlují, proč pohyb prospívá i orgánům, které se samy vůbec nehýbou. Když svaly celé dny zahálejí, tenhle biochemický dialog mezi svalem a zbytkem těla ztichne."
      ],
      "sources": [
        [
          "Pedersen & Febbraio: Muscles, exercise and obesity — skeletal muscle as a secretory organ (Nature Reviews Endocrinology)",
          "https://www.nature.com/articles/nrendo.2012.49"
        ],
        [
          "PMC: Exercise-Released Myokines in the Control of Energy Metabolism",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC7031345/"
        ]
      ]
    },
    "kosti-prestavba": {
      "id": "kosti-prestavba",
      "kind": "fakt",
      "topic": "Kosti",
      "claim": "Kostra není mrtvé lešení. Živé buňky ji celý život odbourávají a znovu staví podle zátěže.",
      "body": [
        "Na pohled působí kost jako tvrdý neživý minerál, ve skutečnosti je to prokrvená a neobyčejně aktivní tkáň. Nepřetržitě v ní pracují dva druhy buněk: osteoklasty starou nebo mikroskopicky poškozenou kost odbourávají a osteoblasty na jejím místě staví novou kostní hmotu.",
        "Celou tuhle přestavbu řídí mechanická zátěž. Když na kost působí tah svalů a nárazy při chůzi, běhu, skocích nebo posilování, kostní buňky zachytí drobné prohnutí kosti a spustí signál k jejímu zpevnění přesně v místech, kde je namáhána.",
        "Funguje to ale i opačně. Bez pravidelného zatížení — třeba při dlouhém ležení nebo v beztížném stavu ve vesmíru — tělo vyhodnotí, že tak pevnou kost nepotřebuje, a odbourávání převáží nad stavbou."
      ],
      "sources": [
        [
          "StatPearls (NCBI Bookshelf): Physiology, Bone Remodeling",
          "https://www.ncbi.nlm.nih.gov/books/NBK499863/"
        ]
      ]
    },
    "imunita-pohyb": {
      "id": "imunita-pohyb",
      "kind": "fakt",
      "topic": "Imunita",
      "claim": "Jedna svižná procházka nebo výběh okamžitě uvolní do krevního oběhu miliony imunitních buněk.",
      "body": [
        "Velká část bílých krvinek normálně čeká usazená na stěnách cév nebo v lymfatických orgánech. Jakmile se tělo rozhýbe, zrychlí se průtok krve a mírně stoupne hladina stresových hormonů — to společně odlepí obrovské množství imunitních buněk, zejména NK buněk a T-lymfocytů, a vyplaví je přímo do oběhu.",
        "Tyto buňky pak ve zvýšeném počtu procházejí tkáněmi a plícemi, kde vyhledávají viry, bakterie a poškozené buňky. Nejde o jednorázový zázrak, který by zničil nemoc přes noc, ale o soustavné zlepšení imunitního dohledu.",
        "Při pravidelném středně náročném pohybu se tyto krátké vlny obranyschopnosti sčítají a dlouhodobě souvisí s nižším výskytem infekcí horních cest dýchacích i s klidnější zánětlivou reakcí v těle."
      ],
      "sources": [
        [
          "Nieman & Wentz: The compelling link between physical activity and the body's defense system (PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/31193280/"
        ]
      ]
    },
    "oko-rovnovaha": {
      "id": "oko-rovnovaha",
      "kind": "fakt",
      "topic": "Smysly",
      "claim": "Rovnováhu nedrží jen nohy — mozek při ní nepřetržitě skládá signály z očí, vnitřního ucha a svalů.",
      "body": [
        "Udržet se ve stoje na jedné noze nebo na nerovné pěšině je pro mozek blesková výpočetní úloha. Zrak mu říká, kde je horizont a jak se hýbe okolí. Rovnovážné ústrojí ve vnitřním uchu — vestibulární systém — hlásí každé naklonění i zrychlení hlavy.",
        "Třetí pilíř tvoří propriocepce, tedy drobné snímače ve svalech, šlachách, kloubech a chodidlech, které hlásí přesnou polohu každé končetiny a tlak pod patou či špičkou. Mozek všechny tři zdroje ve zlomku sekundy porovnává a posílá opravné povely svalům.",
        "Právě proto je stoj na jedné noze se zavřenýma očima o tolik těžší: vypadne jeden ze tří smyslů a mozek se musí spolehnout na vnitřní ucho a cit v kloubech. Stejně jako jiné dovednosti se i tahle souhra dá v každém věku udržovat a zpřesňovat."
      ],
      "sources": [
        [
          "NIDCD (NIH): Balance Disorders — How does the balance system work?",
          "https://www.nidcd.nih.gov/health/balance-disorders"
        ]
      ]
    },
    "teplo-odparovani": {
      "id": "teplo-odparovani",
      "kind": "fakt",
      "topic": "Termoregulace",
      "claim": "Člověka neochlazuje samotné pocení, ale až chvíle, kdy se pot z kůže odpaří.",
      "body": [
        "Při pohybu přemění svaly jen menší část energie na mechanickou práci — zbytek se změní v teplo. Aby se tělesné jádro nepřehřálo, rozšíří se kožní cévy a potní žlázy vytlačí na povrch kůže vodu se solemi.",
        "Samotná kapka potu, která jen steče po čele nebo ji setřete ručníkem, tělo téměř neochladí. Chladicí účinek nastane až při odpařování: změna vody z kapaliny na páru spotřebuje značné množství tepelné energie, kterou odebere přímo z kůže a z krve pod ní.",
        "Proto se člověk v dusném, vlhkém vzduchu přehřívá mnohem rychleji než v suchém horku. Vzduch už je nasycený vodní párou, pot se nemá kam odpařovat a hlavní lidská klimatizace ztrácí výkon."
      ],
      "sources": [
        [
          "StatPearls (NCBI Bookshelf): Physiology, Temperature Regulation",
          "https://www.ncbi.nlm.nih.gov/books/NBK507838/"
        ]
      ]
    },
    "sval-unava-mozek": {
      "id": "sval-unava-mozek",
      "kind": "mytus",
      "topic": "Nervy",
      "claim": "Pocit vyčerpání při pohybu vzniká hlavně v mozku, dřív než svalům skutečně dojde energie.",
      "body": [
        "Často to vypadá, že člověk musí zpomalit nebo zastavit ve chvíli, kdy svaly fyzicky vyčerpají palivo a přestanou fungovat. Ve skutečnosti mají svaly v okamžiku, kdy hlava velí přestat, pořád ještě nezanedbatelnou výkonnostní rezervu.",
        "Mozek nepřetržitě vyhodnocuje vnímanou námahu, tělesnou teplotu, dech, zásoby energie i motivaci. Pocit těžkých nohou a nutkání zpomalit funguje jako ochranná brzda, která hlídá vnitřní rovnováhu organismu a brání nebezpečnému vyčerpání.",
        "Proto může výkon citelně ovlivnit i duševní únava, nedostatek spánku nebo naopak povzbuzení a jasný cíl — svaly jsou stejné, mění se ale to, jak náročný pohyb mozku připadá."
      ],
      "sources": [
        [
          "Marcora & Staiano: The limit to exercise tolerance in humans — mind over muscle? (PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/20221773/"
        ]
      ]
    },
    "cevy-vlasecnice": {
      "id": "cevy-vlasecnice",
      "kind": "fakt",
      "topic": "Cévy",
      "claim": "Vytrvalostní pohyb nutí svaly prorůstat sítí nových vlásečnic.",
      "body": [
        "Krev se do svalů dostává tepnami, ale samotná výměna kyslíku, živin a odpadních látek probíhá až v mikroskopických vlásečnicích — kapilárách. Jejich stěnu tvoří jediná vrstva buněk a červené krvinky jimi často projíždějí jedna za druhou.",
        "Když sval opakovaně pracuje při chůzi, běhu, plavání nebo jízdě na kole, vzniká v něm dočasný hlad po kyslíku a mechanický tah proudící krve na stěny cév. To spustí proces zvaný angiogeneze: z existujících kapilár začnou vyrůstat nové větvičky a hustota cévní sítě ve svalu stoupne.",
        "Hustší síť vlásečnic zkracuje cestu kyslíku ke každému svalovému vláknu a zrychluje odvod tepla i metabolických zplodin. Sval díky tomu zvládne delší práci s menším zadýcháním a rychleji po ní regeneruje."
      ],
      "sources": [
        [
          "PubMed: Exercise-induced skeletal muscle angiogenesis — impact of age, sex, angiocrines and cellular mediators",
          "https://pubmed.ncbi.nlm.nih.gov/36715739/"
        ],
        [
          "PubMed: Angiogenesis-related ultrastructural changes to capillaries in human skeletal muscle in response to endurance exercise",
          "https://pubmed.ncbi.nlm.nih.gov/26384412/"
        ]
      ]
    },
    "chuze-kyvadlo": {
      "id": "chuze-kyvadlo",
      "kind": "fakt",
      "topic": "Biomechanika",
      "claim": "Lidská chůze šetří energii jako obrácené kyvadlo — v každém kroku přelévá výšku v rychlost.",
      "body": [
        "Vzpřímená lidská chůze patří k nejúspornějším způsobům přesunu po souši. Při každém kroku se těžiště těla zhoupne přes nataženou stojnou nohu nahoru, podobně jako obrácené kyvadlo. Tím se pohybová energie přemění na polohovou energii ve výšce.",
        "V druhé polovině kroku tělo jemně padá dopředu a dolů, takže se uložená výška znovu mění na rychlost. V ideálním přirozeném tempu se takto mezi sebou dokáže přelévat přes šedesát procent mechanické energie kroku, kterou svaly nemusí znovu vyrábět.",
        "Jakmile zrychlíme nad určitou hranici, kyvadlový princip přestane stačit a tělo samovolně přejde do běhu — tam už šetří energii jiný mechanismus, pružení šlach a svalů."
      ],
      "sources": [
        [
          "PMC: The role of gravity in human walking — pendular energy exchange, external work and optimal speed",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC2270143/"
        ],
        [
          "PubMed: The six determinants of gait and the inverted pendulum analogy",
          "https://pubmed.ncbi.nlm.nih.gov/17617481/"
        ]
      ]
    },
    "krupani-kloubu": {
      "id": "krupani-kloubu",
      "kind": "mytus",
      "topic": "Klouby",
      "claim": "Praskání kloubů na prstech artrózu nezpůsobuje — zvuk dělá plynová dutinka v kloubní tekutině.",
      "body": [
        "Když si někdo protáhne prst a kloub hlasitě lupne, nepřejíždějí přes sebe kosti ani se neláme chrupavka. Zobrazování magnetickou rezonancí v reálném čase ukázalo, že prudké oddálení kloubních ploch sníží tlak v kloubní tekutině natolik, až se v ní během zlomku sekundy vytvoří dutinka z rozpuštěných plynů.",
        "Právě náhlý vznik této dutinky — jev zvaný kavitace — vydá typické prasknutí. Než se plyn znovu rozpustí zpět do tekutiny, chvíli to trvá, a proto stejný kloub nejde okamžitě prokřupnout podruhé.",
        "Dlouhodobá srovnání lidí, kteří si klouby prstů prokřupávají desítky let, s těmi, kteří to nedělají, nenašla vyšší výskyt artrózy. Samotné bezbolestné lupnutí je tedy spíš zvukový efekt než známka poškození kloubu."
      ],
      "sources": [
        [
          "Kawchuk a kol.: Real-Time Visualization of Joint Cavitation (PLOS ONE, PMC)",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC4398549/"
        ],
        [
          "Harvard Health: Knuckle cracking — Annoying and harmful, or just annoying?",
          "https://www.health.harvard.edu/blog/knuckle-cracking-annoying-and-harmful-or-just-annoying-2018051413797"
        ]
      ]
    },
    "krev-kyslik": {
      "id": "krev-kyslik",
      "kind": "fakt",
      "topic": "Krev",
      "claim": "Červená krvinka žije zhruba čtyři měsíce a tělo jich každou sekundu vyrobí miliony nových.",
      "body": [
        "Červené krvinky neboli erytrocyty mají tvar zploštělého disku promáčklého uprostřed. Nemají buněčné jádro — obětovaly ho proto, aby v nich zbylo co nejvíc místa pro hemoglobin, bílkovinu, která na sebe váže kyslík z plic a předává ho tkáním.",
        "Díky svému tvaru a pružné membráně se krvinka dokáže protáhnout i vlásečnicí užší, než je její vlastní průměr. Neustálé mačkání v těsných cévách ji ale postupně opotřebovává, takže průměrná červená krvinka vydrží v oběhu zhruba sto dvacet dní.",
        "Staré krvinky rozebírá slezina a játra a železo z nich pečlivě vrací zpět do oběhu. Kostní dřeň mezitím bez přestávky vyrábí miliony čerstvých krvinek každou sekundu, aby zásobování těla kyslíkem ani na chvíli nepolevilo."
      ],
      "sources": [
        [
          "StatPearls (NCBI Bookshelf): Histology, Red Blood Cell",
          "https://www.ncbi.nlm.nih.gov/books/NBK539702/"
        ]
      ]
    },
    "svaly-cukr": {
      "id": "svaly-cukr",
      "kind": "fakt",
      "topic": "Metabolismus",
      "claim": "Pracující sval dokáže vstřebat cukr z krve i bez pomoci inzulinu.",
      "body": [
        "V klidu potřebují svalové buňky ke vstupu glukózy z krve signál od hormonu inzulinu. Ten dá buňce pokyn, aby na svůj povrch vysunula přenašeče zvané GLUT4 — jakési brány, kterými cukr projde dovnitř.",
        "Jakmile se ale sval začne stahovat při chůzi, běhu nebo posilování, spustí se v něm nezávislá dráha. Samotná svalová práce a úbytek buněčné energie přimějí buňku vysunout brány GLUT4 na povrch i bez inzulinu, takže pracující sval odebírá glukózu přímo z krve.",
        "Tenhle mechanismus má zásadní význam pro stabilní hladinu krevního cukru i pro prevenci cukrovky druhého typu. Navíc po skončení pohybu zůstávají svaly na inzulin citlivější ještě mnoho hodin."
      ],
      "sources": [
        [
          "PubMed: Kinetics of contraction-induced GLUT4 translocation in skeletal muscle fibers",
          "https://pubmed.ncbi.nlm.nih.gov/20622170/"
        ]
      ]
    },
    "stari-sila": {
      "id": "stari-sila",
      "kind": "mytus",
      "topic": "Stáří",
      "claim": "Schopnost budovat svaly a sílu s věkem nemizí — tělo na zátěž reaguje i po osmdesátce.",
      "body": [
        "S přibývajícími roky svalové hmoty přirozeně ubývá, zvlášť když člověk postupně ubírá na náročném pohybu. Často se z toho vyvozuje, že ve vysokém věku už svaly posílit nejdou a člověk se s úbytkem síly musí jen smířit.",
        "Biologie svalu ale funguje i v pozdním stáří. Svalová vlákna si uchovávají schopnost reagovat na odporovou zátěž — zesilují jak nervové řízení svalu, tak samotný objem svalových vláken. Ve slavných výzkumech výrazně zesílili i lidé nad osmdesát a devadesát let.",
        "Síla ve stáří neznamená jen větší činku. Rozhoduje o tom, jestli člověk bez pomoci vstane ze židle, vyjde schody, unese nákup a udrží rovnováhu, když zakopne."
      ],
      "sources": [
        [
          "Fiatarone a kol.: High-intensity strength training in nonagenarians — Effects on skeletal muscle (JAMA, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/2342214/"
        ]
      ]
    },
    "fascie-sit": {
      "id": "fascie-sit",
      "kind": "fakt",
      "topic": "Pojivo",
      "claim": "Svaly nepracují izolovaně — obaluje a propojuje je souvislá síť vazivové tkáně zvaná fascie.",
      "body": [
        "Pod kůží i hluboko mezi svaly se táhne trojrozměrná síť kolagenového vaziva zvaná fascie. Obaluje jednotlivá svalová vlákna, celé svaly, cévy i nervy, a zároveň je propojuje do funkčních celků od chodidel až po hlavu.",
        "Díky tenké vrstvě tekutiny bohaté na kyselinu hyaluronovou po sobě sousední vrstvy fascií při pohybu hladce kloužou a přenášejí část svalové síly přes několik kloubů najednou. Fascie navíc obsahuje hustou síť nervových zakončení, která mozku hlásí tah, tlak i polohu těla.",
        "Tahle tkáň není pasivní obal, ale živý orgán, který se mění podle toho, jak se hýbeme. Pravidelný a pestrý pohyb udržuje její pružnost a skluznost, zatímco dlouhá strnulost ji nechává tuhnout."
      ],
      "sources": [
        [
          "StatPearls (NCBI Bookshelf): Anatomy, Fascia Layers",
          "https://www.ncbi.nlm.nih.gov/books/NBK526038/"
        ],
        [
          "StatPearls (NCBI Bookshelf): Physiology, Fascia",
          "https://www.ncbi.nlm.nih.gov/books/NBK568725/"
        ]
      ]
    },
    "dech-nos": {
      "id": "dech-nos",
      "kind": "fakt",
      "topic": "Dech",
      "claim": "Nos není jen trubice na vzduch — ohřívá ho, zvlhčuje, filtruje a obohacuje o oxid dusnatý.",
      "body": [
        "Vzduch, který projde nosem, dorazí do plic v úplně jiném stavu než vzduch vdechnutý ústy. Bohatě prokrvená nosní sliznice ho bleskově ohřeje téměř na tělesnou teplotu, zvlhčí ho a zachytí velkou část prachu i mikroorganismů na vrstvě hlenu.",
        "Vedlejší nosní dutiny navíc nepřetržitě vyrábějí plyn zvaný oxid dusnatý. Při nádechu nosem se tenhle plyn strhává proudem vzduchu až do plic, kde pomáhá rozšiřovat drobné plicní cévy, zlepšuje přestup kyslíku do krve a působí i proti choroboplodným zárodkům.",
        "Při vysoké intenzitě pohybu tělo přirozeně přidá i dýchání ústy, aby nabralo víc vzduchu. V klidu, ve spánku a při lehčím pohybu ale dýchání nosem plně využívá jemnou přípravu vzduchu, na kterou je dýchací soustava stavěná."
      ],
      "sources": [
        [
          "Lundberg a kol.: High nitric oxide production in human paranasal sinuses (Nature Medicine, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/7585069/"
        ],
        [
          "Lundberg: Nitric oxide and the paranasal sinuses (PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/18951492/"
        ]
      ]
    },
    "mozek-energie": {
      "id": "mozek-energie",
      "kind": "fakt",
      "topic": "Mozek",
      "claim": "Mozek tvoří jen dvě procenta tělesné hmotnosti, ale spotřebuje kolem pětiny veškeré energie v klidu.",
      "body": [
        "Lidský mozek váží u dospělého zhruba jeden a půl kilogramu, přesto je to energeticky nejnáročnější orgán v těle. I když člověk jen klidně sedí a na nic složitého nemyslí, mozek si bere zhruba dvacet procent veškerého kyslíku a glukózy, které tělo v klidu spotřebuje.",
        "Většina téhle energie nejde na vědomé počítání nebo čtení, ale na nepřetržitou základní komunikaci mezi miliardami nervových buněk. Neurony musí neustále udržovat elektrické napětí na svých membránách a vyměňovat si signály na synapsích, aby mozek zůstal připravený reagovat.",
        "Proto je mozek tak citlivý na plynulé zásobování krví, kyslíkem a energií. Dobrý stav cév, srdce a spánku přímo určuje, v jaké kondici dokáže tenhle náročný orgán dlouhodobě pracovat."
      ],
      "sources": [
        [
          "Raichle & Gusnard: Appraising the brain's energy budget (PNAS, PMC)",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC124895/"
        ]
      ]
    },
    "svalova-pamet": {
      "id": "svalova-pamet",
      "kind": "fakt",
      "topic": "Svaly",
      "claim": "Svaly si pamatují dřívější trénink — buněčná jádra v nich zůstávají i po dlouhé pauze.",
      "body": [
        "Když člověk dlouhodobě posiluje a pak na celé měsíce přestane, objem svalů časem klesne, ale po návratu k pohybu se síla i hmota vrací mnohem rychleji než poprvé. Tomuhle jevu se říká svalová paměť a neodehrává se jen v nervovém systému.",
        "Svalové vlákno je obrovská buňka, která potřebuje stovky buněčných jader k tomu, aby stíhala vyrábět nové bílkoviny. Při růstu svalu mu další jádra dodávají okolní satelitní buňky — a podle výzkumů velká část těchto přidaných jader ve vlákně zůstává i ve chvíli, kdy sval bez zátěže zmenší svůj objem.",
        "Jakmile sval znovu dostane podnět k práci, nemusí složitě budovat buněčné zázemí od nuly. Výrobní kapacita už uvnitř čeká připravená, a proto se tělo dokáže vrátit do dřívější formy překvapivě svižně."
      ],
      "sources": [
        [
          "Eftestøl et al.: Muscle memory: are myonuclei ever lost? (J Appl Physiol, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/31854249/"
        ],
        [
          "Gundersen: Muscle memory: virtues of your youth? (J Physiol, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/30145845/"
        ]
      ]
    },
    "krizovy-prenos": {
      "id": "krizovy-prenos",
      "kind": "fakt",
      "topic": "Nervy",
      "claim": "Když posilujete jen jednu ruku nebo nohu, částečně zesílí i druhá, která vůbec necvičila.",
      "body": [
        "V těle neplatí, že by levá a pravá strana fungovaly jako dva oddělené světy. Když člověk několik týdnů silově zatěžuje pouze jednu končetinu, měřitelný nárůst síly se objeví i u té druhé, která celou dobu odpočívala.",
        "Za tento křížový přenos síly nemůže růst samotného svalu na netrénované straně, ale adaptace nervového systému. Motorická kůra mozku a míšní dráhy se učí vysílat silnější a lépe sladěné signály do svalových vláken a část tohoto řízení se přenáší i do zrcadlové poloviny těla.",
        "Právě díky tomu má pohyb jedné strany velký význam třeba při znehybnění druhé končetiny v sádře. Nervové spojení na zraněné straně zůstává aktivnější a ztráta síly bývá během pauzy menší."
      ],
      "sources": [
        [
          "Manca et al.: Cross-education of muscular strength following unilateral resistance training (Eur J Appl Physiol, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/28936703/"
        ]
      ]
    },
    "srdce-objem": {
      "id": "srdce-objem",
      "kind": "fakt",
      "topic": "Srdce",
      "claim": "Trénované srdce nebije v klidu pomaleji ze slabosti, ale proto, že jedním stahem vypumpuje víc krve.",
      "body": [
        "Vytrvalostní sportovci mívají v klidu výrazně nižší tepovou frekvenci než lidé bez pravidelného pohybu — někdy kolem padesáti nebo i čtyřiceti úderů za minutu. Nejde o známku únavy, ale o vysokou efektivitu krevního oběhu.",
        "Pravidelná aerobní zátěž postupně zvětšuje objem srdečních komor a zlepšuje pružnost srdečního svalu. Srdce se pak mezi údery naplní větším množstvím krve a jediným stahem jí dokáže do těla vypudit znatelně větší dávku — roste takzvaný tepový objem.",
        "Protože tělo v klidu potřebuje přibližně stálý přísun kyslíku, stačí výkonnější pumpě méně úderů za minutu. Každý další rok tak trénované srdce ušetří miliony zbytečných stahů a při zátěži má mnohem větší výkonovou rezervu."
      ],
      "sources": [
        [
          "Helgerud et al.: Aerobic high-intensity intervals improve VO2max more than moderate training (Med Sci Sports Exerc, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/17414804/"
        ],
        [
          "Dalen et al.: Diastolic function and dysfunction in athletes (Eur Heart J Cardiovasc Imaging, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/39023211/"
        ]
      ]
    },
    "reflex-micha": {
      "id": "reflex-micha",
      "kind": "fakt",
      "topic": "Reflexy",
      "claim": "Ruku z horké plotny ucukne mícha dřív, než si mozek vůbec uvědomí bolest.",
      "body": [
        "Když se člověk nečekaně dotkne rozpáleného hrnce nebo ostrého předmětu, ruka vystřelí zpátky během zlomku sekundy — a samotný pálivý vjem bolesti často dojde až o chvilku později. Tělo totiž v nouzi nečeká na vědomé rozhodnutí.",
        "Záchranný povel vyřizuje takzvaný obranný reflexní oblouk přímo v páteřní míše. Signál z receptorů v kůži dorazí do míchy, která okamžitě zapojí ohýbače paže a zároveň uvolní protilehlé svaly, zatímco informace teprve putuje nahoru do mozkové kůry.",
        "Tahle zkrácená nervová zkratka šetří cenné desítky milisekund. U popálení nebo poranění rozhoduje právě tento nepatrný náskok o tom, jak hluboké poškození tkáně tělo utrpí."
      ],
      "sources": [
        [
          "Derderian & Tadi: Physiology, Withdrawal Response (NCBI StatPearls, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/31335012/"
        ]
      ]
    },
    "klenba-chodidla": {
      "id": "klenba-chodidla",
      "kind": "fakt",
      "topic": "Chodidla",
      "claim": "Chodidlo obsahuje čtvrtinu všech kostí v těle a jeho klenba při každém kroku pruží i zpevňuje odraz.",
      "body": [
        "V každé lidské noze od kotníku dolů najdeme dvacet šest kostí, takže obě chodidla dohromady tvoří více než čtvrtinu ze všech dvou set šesti kostí dospělé kostry. Desítky drobných kloubů, vazů a svalů dělají z chodidla mimořádně citlivý a přizpůsobivý mechanismus.",
        "Při dopadu se podélná klenba mírně oploští, čímž tlumí náraz a ukládá pružnou energii do vazů a plantární povázky. V závěru kroku, kdy se zvedají prsty, se povázka napne jako tětiva a klenba se zpevní do pevné páky — biomechanika tomu říká efekt rumpálu.",
        "Chodidlo tak během jediného kroku plynule přepíná mezi měkkým tlumičem a pevným odrazovým můstkem. Bez téhle proměnlivé konstrukce by lidská chůze i běh byly mnohem méně úsporné."
      ],
      "sources": [
        [
          "Welte et al.: Influence of the windlass mechanism on arch-spring mechanics (J R Soc Interface, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/30111662/"
        ]
      ]
    },
    "vestibularni-reflex": {
      "id": "vestibularni-reflex",
      "kind": "fakt",
      "topic": "Smysly",
      "claim": "Při běhu se vám obraz před očima netřese díky jednomu z nejrychlejších reflexů v těle.",
      "body": [
        "Kdybyste natáčeli běh z ruky obyčejnou kamerou bez stabilizace, záznam by byl roztřesený a téměř nekoukatelný. Lidské oči ale při stejném pohybu vidí překvapivě klidný, ostrý svět.",
        "Starost o stabilní obraz má vestibulookulární reflex. Jakmile senzory ve vnitřním uchu zaznamenají sebemenší pootočení nebo otřes hlavy, během přibližně deseti milisekund pošlou přímý povel okohybným svalům, aby oči stočily stejnou rychlostí přesně na opačnou stranu.",
        "Obraz na sítnici tak zůstává zakotvený na svém místě bez vědomého úsilí. Díky tomu dokáže člověk za běhu číst směrovky, sledovat letící míč nebo jistě vybrat další krok v nerovném terénu."
      ],
      "sources": [
        [
          "Somisetty & Das: Neuroanatomy, Vestibulo-ocular Reflex (NCBI StatPearls, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/31424881/"
        ]
      ]
    },
    "svaly-bdnf": {
      "id": "svaly-bdnf",
      "kind": "fakt",
      "topic": "Mozek",
      "claim": "Pohyb spouští v mozku tvorbu bílkoviny BDNF, která podporuje růst a propojování nervových buněk.",
      "body": [
        "Fyzická aktivita neprospívá jen svalům a srdci — mění i chemické prostředí přímo uvnitř mozku. Už středně intenzivní vytrvalostní nebo svižný pohyb zvyšuje hladinu neurotrofního faktoru BDNF, kterému neurovědci někdy přezdívají hnojivo pro mozek.",
        "Tato signální bílkovina pomáhá stávajícím neuronům přežívat, podporuje tvorbu nových spojení na synapsích a usnadňuje neuroplasticitu — tedy schopnost mozku přestavovat své obvody na základě nových zkušeností.",
        "Právě vyšší dostupnost BDNF vysvětluje, proč pravidelný pohyb dlouhodobě podporuje paměť, pozornost i schopnost učit se novým věcem v každém věku."
      ],
      "sources": [
        [
          "de Sousa Fernandes et al.: Effects of Physical Exercise on Neuroplasticity and Brain Function (Neural Plast, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/33414823/"
        ]
      ]
    },
    "cirkadianni-sila": {
      "id": "cirkadianni-sila",
      "kind": "fakt",
      "topic": "Biorytmy",
      "claim": "Svalová síla a rychlost reakcí nejsou celý den stejné — u většiny lidí vrcholí v pozdním odpoledni.",
      "body": [
        "Lidské tělo nepracuje s plochým výkonem od rána do večera, ale řídí se vnitřními biologickými hodinami. Měření síly, výbušnosti i koordinace u většiny lidí ukazují, že fyzický výkon bývá o několik procent vyšší odpoledne a k večeru než brzy ráno.",
        "Hlavní roli hraje přirozený denní průběh tělesné teploty. Kolem pozdního odpoledne bývá teplota tělesného jádra nejvyšší, což zrychluje vedení nervových vzruchů, snižuje tuhost svalů i kloubů a zlepšuje efektivitu svalových enzymů.",
        "Zároveň ale platí, že tělo se umí na pravidelnou denní dobu tréninku částečně přizpůsobit. Biorytmus vysvětluje, proč se ranní rozjezd zdá těžší — ne proto, že by síla přes noc zmizela, ale protože organismus se teprve zahřívá."
      ],
      "sources": [
        [
          "Hayes et al.: Interactions of cortisol, testosterone, and resistance training: influence of circadian rhythms (Chronobiol Int, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/20560706/"
        ]
      ]
    },
    "drobny-pohyb": {
      "id": "drobny-pohyb",
      "kind": "fakt",
      "topic": "Metabolismus",
      "claim": "Běžné denní pobíhání, gesta a chůze po schodech dokážou spálit víc energie než samotné cvičení.",
      "body": [
        "Když lidé přemýšlejí o výdeji energie, většinou počítají jen plánovaný sport. Ve skutečnosti ale obrovskou část denního energetického výdeje tvoří takzvaný NEAT — veškerý běžný pohyb mimo cvičení, od stání a chůze přes úklid až po gestikulaci.",
        "Zatímco hodina cvičení zabere jen malý zlomek dne, drobné pohyby se sčítají po celých patnáct až šestnáct bdělých hodin. Mezi člověkem, který většinu dne prosedí, a člověkem v běžném denním provozu na nohou může rozdíl činit stovky i přes tisíc kilokalorií denně.",
        "Tělo tak reaguje na celkový objem každodenního pohybu, ne jen na izolovanou návštěvu tělocvičny. Přirozená pohyblivost během dne je z pohledu metabolismu překvapivě silný motor."
      ],
      "sources": [
        [
          "Levine: Non-exercise activity thermogenesis (NEAT) (Best Pract Res Clin Endocrinol Metab, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/12468415/"
        ]
      ]
    },
    "vydech-tep": {
      "id": "vydech-tep",
      "kind": "fakt",
      "topic": "Dech",
      "claim": "Při každém nádechu srdce nepatrně zrychlí a při delším výdechu zase zpomalí.",
      "body": [
        "Zdravé srdce v klidu nebije s mechanickou přesností metronomu. Naopak — rozestupy mezi jednotlivými údery se plynule mění v rytmu dýchání, čemuž fyziologie říká respirační sinusová arytmie.",
        "Při nádechu se na chvíli utlumí brzdný vliv bloudivého nervu a tep mírně zrychlí, aby krev rychleji prošla okysličenými plícemi. Při výdechu se bloudivý nerv — hlavní dráha zklidňujícího parasympatiku — znovu naplno zapojí a srdeční frekvence znatelně klesne.",
        "Tahle jemná souhra šetří srdci práci a zároveň propojuje dech s nervovým systémem. Výrazné kolísání tepu v rytmu dechu je přirozeným znakem pružného a zdravě reagujícího oběhu."
      ],
      "sources": [
        [
          "Yasuma & Hayano: Respiratory sinus arrhythmia (Chest, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/14769752/"
        ],
        [
          "Menuet et al.: Redefining respiratory sinus arrhythmia as respiratory heart rate variability (Nat Rev Cardiol, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/40328963/"
        ]
      ]
    },
    "svalova-vlakna": {
      "id": "svalova-vlakna",
      "kind": "fakt",
      "topic": "Svaly",
      "claim": "Každý sval je směsí pomalých vytrvalostních a rychlých silových vláken, jejichž vlastnosti se mění podle zátěže.",
      "body": [
        "Lidské svaly nejsou jednolitá hmota se stejnou výdrží a rychlostí. Každý kosterní sval v sobě kombinuje pomalá vlákna typu I, která skvěle využívají kyslík a vydrží pracovat dlouho bez únavy, a rychlá vlákna typu II, která dokážou vyvinout prudkou sílu a rychlost.",
        "Základní poměr těchto vláken je zčásti dán genetikou i funkcí konkrétního svalu — například svaly držící páteř mají více vytrvalostních vláken než rychlé svaly okohybné. Výrazná část rychlých vláken je ale překvapivě tvárná a dokáže měnit svůj metabolický profil podle toho, jakou zátěž tělo dlouhodobě dostává.",
        "Díky téhle kombinaci zvládne stejná lidská noha jít celé hodiny do kopce i během zlomku sekundy uskočit před překážkou. Svalová soustava je navržená jako univerzální nástroj, ne jednoúčelový stroj."
      ],
      "sources": [
        [
          "Dave et al.: Anatomy, Skeletal Muscle (NCBI StatPearls, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/30725921/"
        ]
      ]
    },
    "jatra-regenerace": {
      "id": "jatra-regenerace",
      "kind": "fakt",
      "topic": "Orgány",
      "claim": "Játra jsou jediný vnitřní orgán člověka, který dokáže dorůst zpět do původní velikosti i po ztrátě většiny tkáně.",
      "body": [
        "Zatímco většina vnitřních orgánů po větším poškození vytvoří jizvu, lidská játra mají výjimečnou schopnost plnohodnotné regenerace. I když chirurg odstraní více než polovinu jaterní tkáně, zbývající část dokáže během několika týdnů dorůst zpět k původní hmotnosti a funkci.",
        "Děje se tak proto, že dospělé jaterní buňky — hepatocyty — zůstávají v pohotovosti a po ztrátě tkáně se dokážou rychle znovu začít dělit. Proces je přesně řízený růstovými signály, takže játra zastaví růst ve chvíli, kdy dosáhnou velikosti odpovídající potřebám organismu.",
        "Právě tato biologická vlastnost umožňuje například dárcovství části jater od žijícího dárce. Jak dárcova zbývající část, tak transplantovaný štěp u příjemce se dokážou přestavět do plně funkčního orgánu."
      ],
      "sources": [
        [
          "Michalopoulos & Bhushan: Liver regeneration: biological and pathological mechanisms (Nat Rev Gastroenterol Hepatol, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/32764740/"
        ]
      ]
    },
    "kuze-obnova": {
      "id": "kuze-obnova",
      "kind": "fakt",
      "topic": "Kůže",
      "claim": "Vrchní vrstva lidské kůže se úplně obmění přibližně každý měsíc.",
      "body": [
        "Pokožka, kterou na sobě vidíme dnes, není táž, jakou jsme měli před pár týdny. Svrchní vrstva kůže se nepřetržitě obnovuje z hloubky směrem k povrchu a celý tento cyklus trvá u zdravého dospělého člověka zhruba čtyři až šest týdnů.",
        "V nejhlubší zárodečné vrstvě pokožky se neustále dělí nové buňky zvané keratinocyty. Postupně jsou vytlačovány vzhůru, plní se pevnou bílkovinou keratinem, zplošťují se a na povrchu vytvoří odolnou ochrannou bariéru, ze které se nakonec nenápadně odloupnou.",
        "Tahle tichá a stálá výměna chrání tělo před vysycháním, drobným odřením i mikroorganismy. Kůže tak funguje jako živý štít, který sám sebe bez přestání opravuje."
      ],
      "sources": [
        [
          "Weinstein et al.: Cell proliferation in normal epidermis (J Invest Dermatol, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/6725985/"
        ]
      ]
    },
    "chuze-tvorivost": {
      "id": "chuze-tvorivost",
      "kind": "fakt",
      "topic": "Mozek",
      "claim": "Obyčejná chůze prokazatelně zvyšuje příliv originálních nápadů ve srovnání se sezením.",
      "body": [
        "Mnoho spisovatelů, vědců i učitelů si všimlo, že nejlepší nápady často nepřicházejí u stolu, ale za chůze. Experimentální psychologie ukázala, že nejde jen o hezký zvyk — lidé při chůzi skutečně vymýšlejí znatelně více nových a neotřelých řešení než vsedě.",
        "Zajímavé je, že efekt se projevil i při chůzi v uzavřené místnosti na pásu bez výhledu do přírody, a přetrvával ještě krátce po zastavení. Rytmický pohyb zlepšuje prokrvení mozku, lehce uvolňuje sevřenou pozornost a podporuje volnější propojování vzdálenějších souvislostí.",
        "Naproti tomu u úloh s jedinou přesnou odpovědí chůze takový rozdíl nedělala. Pohyb těla tak zjevně neotevírá jen plíce a svaly, ale i prostor pro tvořivé myšlení."
      ],
      "sources": [
        [
          "Oppezzo & Schwartz: Give your ideas some legs: the positive effect of walking on creative thinking (J Exp Psychol Learn Mem Cogn, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/24749966/"
        ]
      ]
    },
    "uchop-kondice": {
      "id": "uchop-kondice",
      "kind": "fakt",
      "topic": "Síla",
      "claim": "Síla stisku ruky není jen o předloktí — ve výzkumech spolehlivě vypovídá o celkové kondici těla.",
      "body": [
        "Jednoduché stisknutí siloměru v dlani vypadá jako malý lokální test, v medicíně a sportovních vědách ale patří k nejpřekvapivěji přesným ukazatelům celkového tělesného stavu. Síla úchopu úzce souvisí s množstvím svalové hmoty, funkcí nervového systému i celkovou vitalitou.",
        "Důvodem není to, že by samotné svaly předloktí chránily srdce nebo kosti. Úchop je spíš citlivým zrcadlem toho, jak aktivně člověk tělo používá, jak dobře funguje jeho nervosvalové řízení a jakou si udržuje silovou rezervu.",
        "Proto se jednoduché měření stisku dnes využívá napříč výzkumem stárnutí i rehabilitace. Ruka v něm funguje jako rychlé okénko do kondice celého pohybového aparátu."
      ],
      "sources": [
        [
          "Bohannon: Grip Strength: An Indispensable Biomarker For Older Adults (Clin Interv Aging, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/31631989/"
        ]
      ]
    },
    "sliny-traveni": {
      "id": "sliny-traveni",
      "kind": "fakt",
      "topic": "Trávení",
      "claim": "Trávení nezačíná v žaludku, ale už v ústech — enzym ve slinách rozkládá škrob během prvních vteřin žvýkání.",
      "body": [
        "Když chvíli žvýkáte kousek nesladkého chleba, začne v ústech chutnat lehce nasládle. Není to klam — přímo na jazyku v tu chvíli probíhá první chemický krok trávení potravy.",
        "Lidské sliny totiž nejsou jen voda na zvlhčení sousta. Obsahují enzym slinnou amylázu, která okamžitě štěpí dlouhé řetězce škrobu na kratší cukry, zatímco zuby zvětšují povrch potravy, aby se k ní enzymy snadno dostaly.",
        "Sliny zároveň chrání zubní sklovinu před kyselinami, pomáhají rozpouštět látky pro chuťové pohárky a obalují sousto hlenem pro bezpečné polknutí. Už samotná ústa tak pracují jako promyšlená chemická laboratoř."
      ],
      "sources": [
        [
          "Dawes et al.: The functions of human saliva (Arch Oral Biol, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/25841068/"
        ],
        [
          "Boehlke et al.: Salivary amylase (Arch Oral Biol, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/26043446/"
        ]
      ]
    },
    "strevo-nervy": {
      "id": "strevo-nervy",
      "kind": "fakt",
      "topic": "Nervy",
      "claim": "Ve stěně trávicího traktu žije vlastní síť stovek milionů nervových buněk, která řídí trávení i bez pokynu z mozku.",
      "body": [
        "Trávicí trubice není jen pasivní potrubí, kterým projde jídlo. Po celé délce jícnu, žaludku a střev je rozprostřena složitá enterická nervová soustava, která obsahuje stovky milionů neuronů — zhruba tolik, kolik má celá mícha.",
        "Tato nervová síť sama vyhodnocuje složení a objem potravy, řídí rytmické vlny stahů střevní stěny, vylučování trávicích šťáv i místní prokrvení. Proto jí fyziologové často přezdívají druhý mozek.",
        "S hlavním mozkem je přitom propojená obousměrnou dálnicí přes bloudivý nerv a chemické signály. Právě tahle hustá komunikace vysvětluje, proč se stres, napětí nebo radost tak bezprostředně ozývají v břiše."
      ],
      "sources": [
        [
          "Cryan et al.: The Microbiota-Gut-Brain Axis (Physiol Rev, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/31460832/"
        ]
      ]
    },
    "plice-plocha": {
      "id": "plice-plocha",
      "kind": "fakt",
      "topic": "Dech",
      "claim": "Kdyby se rozprostřely všechny plicní sklípky v lidských plicích, pokryly by plochu velkého bytu.",
      "body": [
        "Plíce se pohodlně vejdou do hrudního koše, přesto v sobě ukrývají obrovský pracovní povrch. V dospělých plicích jsou stovky milionů drobných plicních sklípků — alveolů — jejichž celková plocha dosahuje zhruba sedmdesáti metrů čtverečních.",
        "Každý sklípek má stěnu tenčí než setina tloušťky lidského vlasu a je hustě obalený sítí jemných krevních vlásečnic. Díky této kombinaci obří plochy a minimální vzdálenosti dokáže kyslík přejít ze vzduchu do krve a oxid uhličitý zpět během zlomku sekundy.",
        "Právě tahle důmyslná prostorová úspora umožňuje, aby tělo při náročném běhu dokázalo během minuty vyměnit násobně více plynů než v klidu."
      ],
      "sources": [
        [
          "Powers & Dhamoon: Physiology, Pulmonary Ventilation and Perfusion (NCBI StatPearls, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/30969729/"
        ],
        [
          "Schittny: Development of the lung (Cell Tissue Res, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/28144783/"
        ]
      ]
    },
    "svaly-teplo": {
      "id": "svaly-teplo",
      "kind": "fakt",
      "topic": "Termoregulace",
      "claim": "Když se člověk třese zimou, svaly záměrně mění chemickou energii na teplo místo pohybu.",
      "body": [
        "Svalový třes v mrazu působí jako nepříjemná ztráta kontroly, ve skutečnosti jde ale o vysoce účinný nouzový ohřívač. Jakmile chladové receptory v kůži a centrum termoregulace v mozku zjistí, že tělesné jádro ztrácí teplo, spustí rychlé mimovolní stahy kosterních svalů.",
        "Protože se přitom stahují protichůdné svalové skupiny proti sobě, nevzniká žádná užitečná mechanická práce — téměř sto procent spotřebované chemické energie se přemění přímo v teplo. Intenzivní třes dokáže klidovou tvorbu tepla zvýšit i několikanásobně.",
        "Svaly tak neslouží jen k chůzi a zvedání břemen, ale i jako záložní topný systém, který chrání životně důležité orgány před podchlazením."
      ],
      "sources": [
        [
          "Castellani & Young: Human physiological responses to cold exposure (Auton Neurosci, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/26924539/"
        ]
      ]
    },
    "voda-zizen": {
      "id": "voda-zizen",
      "kind": "mytus",
      "topic": "Hydratace",
      "claim": "Pocit žízně není znak, že je na pití pozdě — je to přesný a včasný signál zdravého těla.",
      "body": [
        "Často se opakuje, že když člověk ucítí žízeň, už je dávno dehydratovaný. Fyziologie ale ukazuje, že u zdravého dospělého člověka funguje pocit žízně jako citlivě seřízený senzor, který se ozve včas, nikoli až v krizové situaci.",
        "V hypotalamu mozku hlídají hustotu krve speciální osmoreceptory. Už nepatrné zvýšení koncentrace rozpuštěných látek v krevní plazmě — řádově o jedno až dvě procenta — vyvolá pocit žízně a zároveň dá ledvinám signál šetřit vodou.",
        "Tělo si tak samo a spolehlivě hlídá vodní rovnováhu v běžném dni i při mírném pohybu. Výjimkou bývají spíš malí jedinci, velmi staří lidé nebo extrémní dlouhá zátěž v horku, kde může být vnímání žízně otupené."
      ],
      "sources": [
        [
          "Koshy & Tadi: Physiology, Osmoreceptors (NCBI StatPearls, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/32491442/"
        ],
        [
          "Stricker & Sved: Thirst (Nutrition, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/11054586/"
        ]
      ]
    },
    "svaly-tuk-premena": {
      "id": "svaly-tuk-premena",
      "kind": "mytus",
      "topic": "Tělo",
      "claim": "Svaly se po přestání cvičení nikdy nemění v tuk — jde o dvě úplně odlišné tkáně.",
      "body": [
        "Mezi sportovci i laiky přežívá představa, že když člověk přestane pravidelně trénovat, vybudované svaly se mu časem přemění v tuk. Biologicky je něco takového nemožné, stejně jako se kost nemůže proměnit v kůži.",
        "Svalová vlákna a tukové buňky mají zcela odlišnou stavbu, původ i úkol. Když zmizí tréninkový podnět, svalová vlákna se postupně zmenší — nastává svalová atrofie — a pokud si člověk zároveň nechá stejný příjem jídla při nižším výdeji, tělo začne ukládat přebytečnou energii do tukové tkáně.",
        "Klamný dojem přeměny vzniká jen proto, že oba děje probíhají souběžně. Ve skutečnosti ubývá jedna tkáň a přibývá druhá, ale žádná svalová buňka se na tuk nikdy nepromění."
      ],
      "sources": [
        [
          "Dave et al.: Anatomy, Skeletal Muscle (NCBI StatPearls, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/30725921/"
        ],
        [
          "Rahmati et al.: Myonuclear permanence in skeletal muscle memory (J Cachexia Sarcopenia Muscle, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/35961635/"
        ]
      ]
    },
    "protazeni-svalovka": {
      "id": "protazeni-svalovka",
      "kind": "mytus",
      "topic": "Zranění",
      "claim": "Protahování po náročném tréninku svalovici druhý den neodstraní.",
      "body": [
        "Po těžkém výběhu nebo posilování si mnoho lidí poctivě protáhne nohy v naději, že je druhý den nebudou bolet svaly. Rozsáhlé přehledy kontrolovaných studií ale opakovaně ukázaly, že statické protahování před ani po zátěži opožděnou svalovou bolestivost prakticky nezmírní.",
        "Svalovice totiž nevzniká zkrácením nebo zatuhnutím svalu, které by šlo vyžehlit tahem. Je výsledkem drobných mikroskopických poškození svalových vláken a následné přirozené zánětlivé a opravné reakce, která vrcholí jeden až dva dny po nezvyklé zátěži.",
        "Protahování může být příjemné na uvolnění a dlouhodobě rozvíjí rozsah pohybu, ale jako pojistka proti svalovici nefunguje. Nejspolehlivější cestou, jak svaly chránit, je postupné zvykání na nový typ zátěže."
      ],
      "sources": [
        [
          "Herbert et al.: Stretching to prevent or reduce muscle soreness after exercise (Cochrane Database Syst Rev, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/21735398/"
        ]
      ]
    },
    "kosti-voda": {
      "id": "kosti-voda",
      "kind": "mytus",
      "topic": "Kosti",
      "claim": "Kosti nejsou suchý kámen — živá kostní tkáň je zhruba z pětiny až třetiny tvořena vodou.",
      "body": [
        "Když si lidé představí kost, vybaví se jim suchý bílý exponát ze školní vitríny. Živá kost uvnitř lidského těla je ale výrazně jiný materiál — kromě minerálů a pružných kolagenových vláken tvoří přibližně dvacet až třicet procent jejího objemu voda.",
        "Voda v kostech není jen pasivní výplň, ale důležitý konstrukční prvek. Obklopuje kolagen i minerální krystaly, umožňuje přenos živin k živým kostním buňkám a dodává kosti houževnatost, díky níž dokáže pohlcovat rázy bez prasknutí.",
        "Jakmile kost ztratí vodu — jak se děje u vysušených preparátů nebo zčásti s věkem — stává se výrazně křehčí. Právě spojení tvrdého minerálu, pružného kolagenu a vody dělá z lidské kostry tak odolný kompozit."
      ],
      "sources": [
        [
          "Surowiec et al.: In Vivo Assessment of Bone Quality Without X-rays (Curr Osteoporos Rep, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/38227178/"
        ],
        [
          "Willett et al.: Bone collagen network integrity and fracture toughness (Bone, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/30394355/"
        ]
      ]
    },
    "hmat-prsty": {
      "id": "hmat-prsty",
      "kind": "fakt",
      "topic": "Smysly",
      "claim": "Bříška prstů patří k nejcitlivějším místům těla — dokážou rozlišit nerovnost tenčí než lidský vlas.",
      "body": [
        "Lidský hmat v konečcích prstů má rozlišení, které předčí většinu běžných představ. V experimentech dokázali lidé pouhým přejetím prstu rozpoznat mikroskopické vlnky na hladkém povrchu o výšce v řádu desítek nanometrů — tisíckrát tenčí než lidský vlas.",
        "Za tuhle jemnost mohou tisíce specializovaných mechanoreceptorů namačkaných v kůži prstů a také samotné papilární linie otisků prstů. Když bříško klouže po povrchu, drobné rýhy zesilují vznikající vibrace přesně na frekvence, na které jsou nervová zakončení nejcitlivější.",
        "Proto dokážeme poslepu najít správný klíč v kapse, odhadnout kvalitu látky nebo jemně dávkovat sílu při držení křehkého předmětu. Prsty jsou nejen nástroj k uchopení, ale i mimořádně přesný měřicí přístroj."
      ],
      "sources": [
        [
          "Skedung et al.: Feeling small: exploring the tactile perception limits (Sci Rep, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/24030568/"
        ],
        [
          "Nakatani et al.: Mechanotransduction in epidermal Merkel cells (Pflugers Arch, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/25053537/"
        ]
      ]
    },
    "mitochondrie-svaly": {
      "id": "mitochondrie-svaly",
      "kind": "fakt",
      "topic": "Energie",
      "claim": "Pravidelný pohyb násobí ve svalech počet mitochondrií — buněčných elektráren, které vyrábějí energii z kyslíku.",
      "body": [
        "Každá svalová buňka obsahuje drobné organely zvané mitochondrie, které pomocí kyslíku přeměňují živiny na použitelnou buněčnou energii. Právě na jejich množství a výkonnosti závisí, jak dlouho sval vydrží pracovat bez rychlého vyčerpání.",
        "Pravidelný vytrvalostní i intervalový pohyb spouští v buňkách řídicí dráhu kolem bílkoviny PGC-1α, která dává povel k tvorbě nových mitochondrií a propojuje je do hustší sítě. Už po několika týdnech tréninku tak dokážou svaly zpracovat výrazně více kyslíku.",
        "Díky téhle přestavbě se tělo při stejném tempu méně zadýchává, šetří zásoby cukru a rychleji regeneruje mezi výkony. Vytrvalost se tak neodehrává jen v plicích, ale hluboko uvnitř každé svalové buňky."
      ],
      "sources": [
        [
          "Abrego-Guandique et al.: The impact of exercise on mitochondrial biogenesis in skeletal muscle (Biomol Concepts, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/40459444/"
        ],
        [
          "Halling & Pilegaard: PGC-1α-mediated regulation of mitochondrial function (Appl Physiol Nutr Metab, PubMed)",
          "https://pubmed.ncbi.nlm.nih.gov/32516539/"
        ]
      ]
    }
  }
};
})(typeof window !== "undefined" ? window : globalThis);
