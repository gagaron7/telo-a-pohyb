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
      "mitochondrie-svaly",
      "slachy-jadro",
      "dech-co2",
      "chrupavka-bez-cev",
      "protazeni-vykon",
      "opakovany-ucinek",
      "lytkova-pumpa",
      "hnedy-tuk",
      "rem-atonie",
      "kofein-vecer",
      "ploche-nohy",
      "svich-pazi",
      "zada-klid",
      "bolest-zazitek",
      "krece-svalu",
      "tenis-kost",
      "velikostni-princip",
      "nervova-sila",
      "titin-pruzina",
      "anticipace-postoje",
      "toceni-ucho",
      "mrkani-obrazovka",
      "slepa-skvrna",
      "reakce-sluch",
      "spanek-vykon",
      "nordic-hamstringy",
      "myelin-uceni",
      "vyska-rano",
      "bezecke-opojeni",
      "lehky-pohyb-laktat",
      "ponorovy-reflex"
    ],
    "items": {
      "rust-posilovani": {
        "id": "rust-posilovani",
        "kind": "mytus",
        "topic": "Posilování",
        "claim": "Posilování v dětství nebrzdí růst.",
        "body": [
          "Posilování znamená, že sval pracuje proti odporu – čince, gumě, vlastní váze nebo třeba lavičce. U dětí nejde o rekordy, ale o to, aby se naučily pohyb vést čistě a aby svaly i kosti dostávaly pravidelný podnět k růstu.",
          "Obava, že činky „zastaví růst“, vychází z růstových plotének. Jsou to chrupavčité destičky na koncích dlouhých kostí (odborně epifyzární chrupavky), ve kterých kost přirůstá do délky. Odborná stanoviska NSCA i britské UKSCA se ale shodují, že rozumně vedené posilování růst do výšky nezpomaluje ani nesnižuje konečnou výšku.",
          "Spíš naopak: tah svalů a nárazy při dopadech jsou pro kost signálem, aby se zpevňovala a ukládala minerály. Dětství a dospívání jsou pro budování pevné kostry nejlepším obdobím. Výšku přitom dál určují hlavně geny, výživa a spánek – posilování k nim jen přidává sílu a hustší kost."
        ],
        "sources": [
          [
            "NSCA – Stanovisko k silovému tréninku dětí a mládeže (2009, PDF)",
            "https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"
          ],
          [
            "UKSCA – Stanovisko k silovému tréninku mládeže (PDF)",
            "https://cdn.uksca.org.uk/assets/pdfs/UkscaIqPdfs/uksca-position-statement-youth-resistance-training-636830625999752322.pdf"
          ]
        ]
      },
      "chrupavka": {
        "id": "chrupavka",
        "kind": "mytus",
        "topic": "Posilování",
        "claim": "Růstovým ploténkám neškodí činka, ale špatná technika a zvedání nadoraz.",
        "body": [
          "Růstová ploténka je měkčí, chrupavčité místo, ve kterém dlouhá kost ještě roste do délky. Opakované přetížení snáší hůře než dospělá kost, to ale neznamená, že by ji poškozovalo každé posilování.",
          "Ve studiích, které děti při řízeném posilování sledovaly, se úrazy růstových plotének prakticky neobjevily. Starší kazuistiky ze sedmdesátých a osmdesátých let popisovaly zranění při zvedání maximálních vah, s chybnou technikou a bez dohledu dospělého.",
          "Pokud cvik drží správný tvar a zátěž odpovídá síle dítěte, dostává ploténka podnět ke stavbě kosti, nikoli úder. Mechanická zátěž ze silových sportů tvorbu kosti dokonce podporuje – riziko vzniká teprve ve chvíli, kdy se z tréninku stane soutěž o největší váhu a technika se rozpadne."
        ],
        "sources": [
          [
            "NSCA – Stanovisko k silovému tréninku dětí a mládeže (2009, PDF)",
            "https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"
          ],
          [
            "UKSCA – Stanovisko k silovému tréninku mládeže (PDF)",
            "https://cdn.uksca.org.uk/assets/pdfs/UkscaIqPdfs/uksca-position-statement-youth-resistance-training-636830625999752322.pdf"
          ]
        ]
      },
      "sila-nad-vek": {
        "id": "sila-nad-vek",
        "kind": "fakt",
        "topic": "Posilování",
        "claim": "Posilováním děti zesílí víc, než kolik by jim přidal samotný růst.",
        "body": [
          "Děti sílí přirozeně už tím, že rostou. Krátký a lehký trénink se proto od běžného růstu někdy ani nedá odlišit. Pokud má ale posilování dostatečnou intenzitu, objem a délku, síla přibývá nad rámec toho, co by přinesl samotný věk.",
          "Velká část tohoto přírůstku nevzniká objemem svalů, ale v nervovém systému: mozek se učí zapojovat víc svalových vláken a lépe je časovat. Proto dítě zesílí, aniž by vypadalo jako kulturista. Souhrnné analýzy, o které se opírá stanovisko NSCA, ukazují středně velký až velký účinek.",
          "Tato síla má praktický význam: stabilizuje klouby při dopadu, usnadňuje zvládnout vlastní tělo a dává kostem tah, díky kterému ukládají minerály. Bez pravidelného tréninku se však výkon postupně vrací na úroveň danou jen růstem."
        ],
        "sources": [
          [
            "NSCA – Stanovisko k silovému tréninku dětí a mládeže (2009, PDF)",
            "https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"
          ]
        ]
      },
      "dohled": {
        "id": "dohled",
        "kind": "fakt",
        "topic": "Posilování",
        "claim": "Posilování pod dohledem je pro děti poměrně bezpečné.",
        "body": [
          "Bezpečnost posilování dětí stojí podle stanoviska NSCA na dvou pilířích: rozumně sestaveném programu a kvalifikovaném dohledu. Dospělý volí cviky podle síly a šikovnosti dítěte a cvičení přeruší, jakmile se technika začne rozpadat.",
          "V takovém rámci je silový trénink pro mládež poměrně bezpečný a prokazatelně zlepšuje sílu i výkon. Vážné úrazy popsané v odborné literatuře většinou nevznikaly při cvičení pod dohledem, ale při zvedání maximálních vah, se špatnou technikou nebo bez dozoru.",
          "Dohled tedy není formalita – právě díky němu je posilování pro děti cvičením, a ne rizikem."
        ],
        "sources": [
          [
            "NSCA – Stanovisko k silovému tréninku dětí a mládeže (2009, PDF)",
            "https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"
          ]
        ]
      },
      "strecink": {
        "id": "strecink",
        "kind": "mytus",
        "topic": "Zranění",
        "claim": "Statický strečink před sportem sám o sobě před zraněním nechrání.",
        "body": [
          "Statický strečink znamená výdrž v protažené poloze a často se od něj čeká, že sval připraví a ochrání před úrazem. Rozsáhlá metaanalýza randomizovaných studií v British Journal of Sports Medicine to ale nepotvrdila: samotné protahování riziko zranění prakticky nezměnilo (relativní riziko 0,96, interval spolehlivosti 0,85–1,10).",
          "Sportovní úraz obvykle vzniká, když sval nestihne včas zpevnit kloub nebo když tělo zaskočí nová a velká zátěž. Dlouhá výdrž v protažení tuto pohotovost nezlepší. Silový trénink naopak riziko zranění snížil dramaticky – na necelou třetinu – a lépe než strečink vyšly i kombinované programy a cvičení rovnováhy.",
          "Protahování má svůj smysl pro dlouhodobé udržení rozsahu pohybu v kloubech. Jako jediná pojistka před zápasem ale nestačí – skutečnou ochranu poskytují síla a stabilita."
        ],
        "sources": [
          [
            "British Journal of Sports Medicine – Lauersen, Bertelsen a Andersen: Prevence sportovních zranění",
            "https://pubmed.ncbi.nlm.nih.gov/24100287/"
          ]
        ]
      },
      "sila-zraneni": {
        "id": "sila-zraneni",
        "kind": "fakt",
        "topic": "Zranění",
        "claim": "Posilování snížilo počet sportovních zranění zhruba na třetinu.",
        "body": [
          "Stejná metaanalýza, která u strečinku ochranný účinek nenašla, ho jednoznačně prokázala u posilování. Relativní riziko zranění kleslo na 0,32 – tedy na méně než třetinu. Analýza zahrnovala 25 studií, 26 610 sportovců a 3 464 zranění.",
          "Silnější svaly a šlachy lépe stabilizují kloub při prudké změně směru nebo při dopadu. Silový trénink navíc učí tělo zvládat zátěž, které by jinak čelilo poprvé až v ostrém zápase. Ochranný účinek se ukázal u náhlých úrazů i u zranění z přetížení.",
          "Úrazy tím samozřejmě úplně nezmizí, týmy se silovou přípravou jich ale ve studiích měly výrazně méně než týmy, které se jen protahovaly nebo jen hrály."
        ],
        "sources": [
          [
            "British Journal of Sports Medicine – Lauersen, Bertelsen a Andersen: Prevence sportovních zranění",
            "https://pubmed.ncbi.nlm.nih.gov/24100287/"
          ]
        ]
      },
      "rozcvicka": {
        "id": "rozcvicka",
        "kind": "fakt",
        "topic": "Rozcvičení",
        "claim": "Rozcvičení, které chrání před zraněním, není jen klusání.",
        "body": [
          "FIFA 11+ je rozcvičovací program pro fotbal, který kromě běhu zahrnuje posilování, cvičení rovnováhy a skoky s důrazem na správný dopad. Metaanalýza šesti studií z amatérského fotbalu ukázala, že snižuje počet zranění zhruba o 39 %. Starší a kratší verze FIFA 11 takový účinek neprokázala.",
          "Samotné proběhnutí zvýší tep, ale nenaučí koleno a kotník bezpečně dopadat. Program 11+ přidává právě ty úkoly, při kterých v zápase k úrazům dochází – změny směru, doskoky a udržení rovnováhy.",
          "Výsledky pocházejí z rekreačních a nižších soutěží, takže stejné procento nelze automaticky přenést na každý sport. Jasně ale ukazují, že u rozcvičení záleží hlavně na tom, co obsahuje."
        ],
        "sources": [
          [
            "British Journal of Sports Medicine – Thorborg a kol.: Program FIFA 11+ a prevence zranění (PDF)",
            "https://bjsm.bmj.com/content/bjsports/51/7/562.full.pdf"
          ]
        ]
      },
      "kyselina": {
        "id": "kyselina",
        "kind": "mytus",
        "topic": "Svaly",
        "claim": "Za svalovici druhý den nemůže kyselina mléčná.",
        "body": [
          "Při intenzivní práci tvoří svaly laktát, kterému se dodnes často říká kyselina mléčná, a právě on bývá obviňován z bolesti následujícího dne. Opožděná svalová bolest (odborně DOMS, lidově svalovice) se ale ozývá až po mnoha hodinách a vrcholí obvykle druhý den, zatímco laktát se vrátí na klidovou hladinu zhruba do hodiny.",
          "Navíc nejvíc laktátu vzniká při práci, kdy se sval zkracuje – a ta svalovici téměř nezpůsobuje. Naopak brzdivá (excentrická) práce, kdy se sval pod zátěží prodlužuje, tvoří laktátu méně, a bolí po ní nejvíc. Typický je běh z kopce.",
          "Svalovice je tedy reakcí svalu na neobvyklou, především brzdivou zátěž: drobná poškození tkáně a zánětlivá odpověď zcitliví nervová zakončení ve svalu a jeho obalech. Když se sval na podobnou zátěž adaptuje, další svalovice bývá mnohem mírnější."
        ],
        "sources": [
          [
            "Journal of Physiological Sciences – Mizumura a Taguchi: Opožděná svalová bolest",
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC10716961/"
          ],
          [
            "International Journal of Molecular Sciences – Wilke a kol.: Příčiny svalovice",
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC8431437/"
          ]
        ]
      },
      "brzdeni": {
        "id": "brzdeni",
        "kind": "fakt",
        "topic": "Svaly",
        "claim": "Nejvíc bolí práce, při které sval brzdí a prodlužuje se.",
        "body": [
          "Když sval pod zátěží povoluje a natahuje se, jde o excentrickou (brzdivou) kontrakci: sval stále vyvíjí sílu, ale přitom se prodlužuje. Typicky při běhu z kopce, dosedání do dřepu nebo spouštění činky. Právě taková práce, zvlášť když je pro tělo nová, vyvolává opožděnou svalovou bolest – mnohem víc než zvedání, i když je metabolicky náročnější.",
          "Při brzdění působí na svalová vlákna a jejich obaly síly, na které nejsou zvyklé. Mikroskopické poškození přitom není podmínkou: bolest může vzniknout i bez něj, protože se zcitliví nervová zakončení ve svalu a v okolním vazivu.",
          "Brzdivé pohyby provázejí každý den – chůzi ze schodů, doskok nebo pokládání těžké tašky. Sval se jim ale rychle přizpůsobuje: po první neobvyklé dávce už stejná zátěž příště bolí výrazně méně. Vědci tomu říkají efekt opakované zátěže."
        ],
        "sources": [
          [
            "Journal of Physiological Sciences – Mizumura a Taguchi: Opožděná svalová bolest",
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
          "Představa, že posilováním určité partie zmizí tuk právě z ní, se nazývá lokální spalování tuku. Metaanalýza 13 kontrolovaných studií s 1 158 účastníky ve věku 14 až 71 let porovnávala procvičovanou končetinu s nečinnou – a rozdíl v úbytku tuku byl prakticky nulový, ať šlo o jakýkoli program.",
          "Sval spaluje palivo, které mu přináší krev; tukovou vrstvu, která nad ním leží, přímo nečerpá. Tuk se z tukových buněk uvolňuje do krevního oběhu podle hormonálních signálů a celkové energetické bilance těla, nikoli podle toho, který sval zrovna pracuje.",
          "Sedy-lehy tedy dokážou posílit svaly trupu, což je pro záda i sport užitečné, ale tuk na břiše samy neodstraní. Ten ubývá z celého těla podle toho, kolik energie tělo přijme a vydá."
        ],
        "sources": [
          [
            "Human Movement – Ramírez-Campillo a kol.: Lokální spalování tuku",
            "https://doi.org/10.5114/hm.2022.110373"
          ]
        ]
      },
      "pot": {
        "id": "pot",
        "kind": "mytus",
        "topic": "Tělo",
        "claim": "Víc potu neznamená, že spalujete víc tuku.",
        "body": [
          "Pot je čirá, slaná tekutina, kterou potní žlázy v kůži vylučují, aby tělo ochladily. Potíme se víc v horku, při cvičení, ve stresu nebo při horečce. Kapka na čele tedy není tuk, který právě opustil břicho, ale voda, která odvádí teplo.",
          "Množství potu závisí na teplotě a vlhkosti vzduchu, oblečení i na tom, jak je kdo na teplo zvyklý. Dva lidé mohou odvést stejnou práci a jeden bude promočený, zatímco druhý zůstane téměř suchý. Výdej energie přitom určuje práce svalů, ne množství vody, které steče na zem.",
          "Ve vrstvách oblečení se člověk zpotí víc a váha může dočasně klesnout, jde ale jen o vodu, která se po napití vrátí. Tuk se takto neodpaří – spotřeba energie závisí na délce a intenzitě pohybu."
        ],
        "sources": [
          [
            "MedlinePlus – Pocení",
            "https://medlineplus.gov/sweat.html"
          ],
          [
            "Human Movement – Ramírez-Campillo a kol.: Lokální spalování tuku",
            "https://doi.org/10.5114/hm.2022.110373"
          ]
        ]
      },
      "vnejsi-pozornost": {
        "id": "vnejsi-pozornost",
        "kind": "fakt",
        "topic": "Učení",
        "claim": "Pohyb se učíme lépe, když myslíme na jeho výsledek, a ne na vlastní tělo.",
        "body": [
          "V motorickém učení hodně záleží na tom, kam míří pozornost. Při vnějším zaměření sledujeme účinek pohybu – kam letí míč, jak zní dopad, kudy putuje činka. Při vnitřním zaměření hlídáme vlastní tělo, třeba koleno nebo loket.",
          "Metaanalýza 73 studií ukázala, že vnější zaměření zlepšuje okamžitý výkon, a ještě výrazněji to, jak si dovednost zapamatujeme a jak ji dokážeme použít v nové situaci. Výhoda platila bez ohledu na věk, zdravotní stav i úroveň dovednosti a vzdálenější cíl (let míče místo pohybu ruky) vycházel ještě o něco lépe.",
          "Když mozek kontroluje každou část těla zvlášť, pohyb se rozpadá na jednotlivé kroky a svaly zbytečně tuhnou. Pokud se soustředí na cíl, řízení pohybu běží plynuleji a automatičtěji – měření ukázala dokonce úspornější práci svalů."
        ],
        "sources": [
          [
            "Psychological Bulletin – Chua a kol.: Vnější a vnitřní zaměření pozornosti (PDF)",
            "https://www.apa.org/pubs/journals/features/bul-bul0000335.pdf"
          ]
        ]
      },
      "spanek-pamet": {
        "id": "spanek-pamet",
        "kind": "fakt",
        "topic": "Učení",
        "claim": "Nový pohyb se v mozku ukládá i ve spánku.",
        "body": [
          "Pohybová dovednost často ještě „dozrává“ přes noc. Spánek hraje podstatnou roli v tom, jak se čerstvě nacvičený pohyb v mozku upevní – vědci tomu říkají konsolidace. Podobné noční zlepšení se objevilo i u lidí, kteří pohyb jen pečlivě procházeli v představách.",
          "Během spánku mozek znovu přehrává a propojuje nervové stopy, které při nácviku vznikly, a ukládá je do stabilnější podoby. Pomoci může dokonce i krátký spánek přes den.",
          "Učení pohybu tedy nekončí posledním opakováním v tělocvičně – jeho důležitá část probíhá v noci, kdy tělo odpočívá a mozek pracuje."
        ],
        "sources": [
          [
            "Frontiers in Human Neuroscience – Di Rienzo a kol.: Motorická představivost a spánek",
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC4923126/"
          ]
        ]
      },
      "michani": {
        "id": "michani",
        "kind": "fakt",
        "topic": "Učení",
        "claim": "Dospělí se učí lépe, když střídají varianty cviku, u dětí to tolik neplatí.",
        "body": [
          "Když opakujeme pořád stejnou verzi cviku, jde to na tréninku snadno. Když varianty střídáme, je to těžší a výkon vypadá hůře. Paradoxně si ale střídanou dovednost pamatujeme lépe – v psychologii učení se tomu říká efekt kontextové interference.",
          "Střídání nutí mozek pokaždé znovu sestavit plán pohybu, místo aby jel podle jediné šablony. Učení se tím zpomalí, ale paměťová stopa je pevnější. Metaanalýza z roku 2024 ukázala u dospělých a starších lidí střední přínos, hlavně v laboratorních podmínkách; ve sportovní praxi byl menší.",
          "U dětí a mladých lidí vyšel přínos malý a statisticky neprůkazný. Jejich motorické učení probíhá jinak a delší opakování jedné varianty jim nevadí – výhoda střídání se naplno projevuje hlavně u dospělých."
        ],
        "sources": [
          [
            "Scientific Reports – Czyż a kol.: Střídání variant při učení pohybu",
            "https://www.nature.com/articles/s41598-024-65753-3"
          ],
          [
            "Frontiers in Psychology – Czyż a kol.: Střídání variant a motorické učení",
            "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2024.1377122/full"
          ]
        ]
      },
      "predstava": {
        "id": "predstava",
        "kind": "mytus",
        "topic": "Učení",
        "claim": "Představa pohybu pomáhá, ale skutečný nácvik nenahradí.",
        "body": [
          "Motorická představivost znamená živě si v duchu projít pohyb, aniž bychom ho skutečně provedli. Výzkumy chování i snímky mozku ukazují, že takový mentální trénink může výkon zlepšit, a část přírůstku se objeví až později, například po spánku.",
          "Při živé představě se v mozku aktivuje část stejných nervových sítí jako při skutečném pohybu. Chybí ale zpětná vazba – pocit dopadu, odpor míče nebo únava svalů. Bez ní se dovednost nedokáže doladit do reálných podmínek.",
          "Mentální trénink proto funguje nejlépe jako doplněk: pomáhá například sportovcům během zranění, ale skutečné opakování pohybu, při kterém tělo dostává informace o chybách, nenahradí."
        ],
        "sources": [
          [
            "Frontiers in Human Neuroscience – Di Rienzo a kol.: Motorická představivost a spánek",
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC4923126/"
          ]
        ]
      },
      "zlate-okno": {
        "id": "zlate-okno",
        "kind": "mytus",
        "topic": "Děti",
        "claim": "Pohybové dovednosti se dají naučit i po dvanáctých narozeninách.",
        "body": [
          "Ve sportu se traduje, že věk od šesti do dvanácti let je „zlatým věkem motoriky“ a kdo ho promešká, už techniku nedožene. Pokus, v němž se desetiletí, osmnáctiletí a čtyřicetiletí učili házet šipky nedominantní rukou, to ale nepotvrdil: všechny věkové skupiny se zlepšovaly stejně rychle, děti byly jen méně stálé.",
          "Modely dlouhodobé sportovní přípravy rády kreslí „okna“ pro rychlost, sílu nebo vytrvalost. Odborný přehled ve Strength and Conditioning Journal však dochází k závěru, že pevně ohraničená citlivá období pro celé pohybové schopnosti nemají dostatečnou oporu v datech.",
          "Dovednost je výsledkem opakovaného cvičení, ne data v kalendáři. Pestrá pohybová hra v raném dětství sice vytváří širokou zásobu, ze které se později dobře staví, ale učit se novým pohybům dokáže mozek v každém věku."
        ],
        "sources": [
          [
            "Frontiers in Psychology – Solum, Lorås a Pedersen: Učení pohybu v různém věku",
            "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2020.00538/full"
          ],
          [
            "Strength and Conditioning Journal – Van Hooren a De Ste Croix: Citlivá období v přípravě mládeže (PDF)",
            "https://eprints.glos.ac.uk/8211/1/8211-De-Ste-Croix-%282020%29-Sensitive-periods-to-train-general-motor-abilities-in-children.pdf"
          ]
        ]
      },
      "skolka-mic": {
        "id": "skolka-mic",
        "kind": "fakt",
        "topic": "Děti",
        "claim": "Předškolačky v jednom českém výzkumu zaostávaly v házení a chytání.",
        "body": [
          "Tým z FTVS UK, jehož členem byl i Martin Musálek, otestoval 121 dětí na konci mateřské školy (v průměru šest a půl roku) testovou baterií MABC-2. Ta měří jemnou motoriku rukou, házení a chytání a rovnováhu. Výrazné motorické obtíže mělo 2,5 % dětí a dalších 10,7 % patřilo do rizikové skupiny.",
          "Největší rozdíl mezi pohlavími se ukázal právě v házení a chytání, kde chlapci dívky jasně předčili (velikost účinku 1,10). V jemné motorice a rovnováze takový rozdíl nebyl. Házení a chytání totiž nepřichází samo s věkem – je to dovednost, která roste z opakované hry s míčem.",
          "Jde o jeden konkrétní soubor dětí, nikoli o celorepublikový průzkum. Přesto je to důležitý signál: základní míčové dovednosti, na kterých stojí pozdější sporty, se utvářejí už v předškolním věku, a autoři proto zdůrazňují, že právě u dívek je potřeba je podporovat."
        ],
        "sources": [
          [
            "Acta Gymnica – Kokštejn, Musálek, Šťastný a Golas: Motorické dovednosti českých předškoláků",
            "https://doi.org/10.5507/ag.2017.024"
          ]
        ]
      },
      "biologicky-vek": {
        "id": "biologicky-vek",
        "kind": "fakt",
        "topic": "Děti",
        "claim": "Slabší výsledek v testu může znamenat jen to, že dítě dospívá pomaleji.",
        "body": [
          "Martin Musálek z FTVS UK upozorňuje, že pohybová výkonnost dětí se během růstu mění nerovnoměrně. Někdo vrstevníky dočasně převyšuje ne kvůli mimořádnému talentu, ale proto, že dřív dospěl. Jiný působí podprůměrně jen proto, že jeho tělo zraje pomaleji. Kalendářní a biologický věk zkrátka nejsou totéž.",
          "Testy síly a rychlosti tak do značné míry měří velikost těla a nástup puberty. Dřívější dospívání přidá centimetry i sílu, které trénink ještě nevybudoval. Podle Musálka se například v českém dorosteneckém hokeji prosazují hlavně fyzicky vyspělejší hráči, zatímco pozdě dospívajícím se nedává čas dozrát.",
          "Výběr talentů podle dnešního výkonu proto snadno přehlíží pozdě dospívající děti a přeceňuje ty raně vyspělé. Dítě, které patří k nejmenším ve třídě, může za rok či dva vypadat úplně jinak – jeden test o jeho pohybové budoucnosti nevypovídá."
        ],
        "sources": [
          [
            "iForum UK – Rozhovor s Martinem Musálkem (7. 6. 2019)",
            "https://iforum.cuni.cz/IFORUM-16510.html"
          ]
        ]
      },
      "kosti-deti": {
        "id": "kosti-deti",
        "kind": "fakt",
        "topic": "Děti",
        "claim": "Skákání a běhání v dětství buduje pevné kosti na celý život.",
        "body": [
          "Kost je živá tkáň: staré části se neustále odbourávají a nahrazují novými. V dětství a dospívání se kostní hmota ukládá mnohem rychleji, než ubývá, a u většiny lidí dosahuje vrcholu mezi 25. a 30. rokem. Tato „kostní zásoba“ pak ovlivňuje pevnost kostí po zbytek života.",
          "Fyzicky aktivní děti si vybudují více kostní hmoty a obvykle si ji udrží i v dospělosti. Načasování vrcholu určují geny, množství ale velmi ovlivňuje pohyb, zvlášť před pubertou. Nejúčinnější jsou činnosti, při nichž kost nese váhu těla a navíc zažívá tah či náraz – skoky, běh, tanec, gymnastika a míčové hry.",
          "Aktivní děti ve věku od tří do sedmnácti let mají podle amerických doporučení vyšší kostní hmotu, lepší stavbu kosti i větší pevnost. Co se v dětství nevybuduje, dohání se v dospělosti jen velmi obtížně."
        ],
        "sources": [
          [
            "NIAMS – Děti a jejich kosti",
            "https://www.niams.nih.gov/health-topics/kids-and-their-bones"
          ],
          [
            "U.S. HHS – Doporučení k pohybové aktivitě pro Američany, 2. vydání (PDF)",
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
          "Kostní hmota přibývá během celého růstu a u většiny lidí vrcholí v polovině až na konci třetí dekády života. U mužů bývá vrchol vyšší a pozdější úbytek pomalejší, mimo jiné proto, že ženy po menopauze přicházejí o estrogen, který kosti chrání.",
          "I když člověk už neroste do výšky, kost se neustále přestavuje: téměř celá dospělá kostra se obnoví zhruba každých deset let. Zatížená kost ukládá novou hmotu hustěji, kost v klidu ji naopak postupně ztrácí.",
          "Patnáctiletý člověk, který už dorostl, tedy nemá kostru „hotovou“. Čím vyšší vrchol kostní hmoty si do dospělosti vybuduje, tím větší rezervu má na stáří – a vápník bez mechanického zatížení tento signál k růstu kosti nenahradí."
        ],
        "sources": [
          [
            "NIAMS – Děti a jejich kosti",
            "https://www.niams.nih.gov/health-topics/kids-and-their-bones"
          ],
          [
            "NIAMS – Osteoporóza u mužů",
            "https://www.niams.nih.gov/health-topics/osteoporosis-men"
          ]
        ]
      },
      "artritida": {
        "id": "artritida",
        "kind": "fakt",
        "topic": "Klouby",
        "claim": "Při artróze pohyb bolest spíš zmírňuje, než aby kloub dál ničil.",
        "body": [
          "Osteoartróza, lidově artróza, je degenerativní onemocnění kloubu, při kterém se postupně opotřebovává chrupavka. Bolí při pohybu, ale často i v klidu. Pravidelná aktivita – zhruba 150 minut středně intenzivního aerobního pohybu týdně doplněných posilováním – přitom lidem s artrózou pomáhá lépe zvládat bolest, zlepšuje funkci kloubu i kvalitu života.",
          "Chrupavka nemá vlastní cévy a živiny získává z kloubní tekutiny, kterou do ní vtlačuje střídavé zatížení a odlehčení při pohybu. Svaly kolem kloubu navíc fungují jako jeho opora. Když člověk kvůli bolesti přestane chodit, svaly ochabují a každý další krok bolí víc.",
          "Běžná chůze a posilování jsou něco jiného než roky vrcholových dopadů: velmi vysoká nárazová zátěž u profesionálních sportovců už s vyšším rizikem artrózy kyčlí a kolen souvisí, především kvůli úrazům. Pro běžného člověka s artrózou ale klid kloub nezachrání – prospívá mu přiměřený pohyb."
        ],
        "sources": [
          [
            "U.S. HHS – Doporučení k pohybové aktivitě pro Američany, 2. vydání (PDF)",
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
          "U zdravého, normálně probíhajícího těhotenství je pohyb bezpečný – ať už žena v aktivitě pokračuje, nebo s ní teprve začíná. Pravidelný pohyb nezvyšuje riziko potratu, nízké porodní hmotnosti ani předčasného porodu a nesouvisí ani s častějšími komplikacemi při porodu.",
          "Představa, že se nastávající matka má hlavně šetřit, pochází z doby, kdy se každý otřes považoval za hrozbu. Dnešní poznatky ukazují opak: srdce, svaly i záda pracují dál a dítě z nečinnosti matky žádnou výhodu nemá.",
          "Žena, která se hýbe, si udržuje kondici, sílu na porod i na náročné měsíce po něm a méně ji bolí záda. Existují ovšem jasné varovné signály – krvácení, bolest na hrudi, závrať nebo pravidelné stahy jsou důvodem cvičení ihned přerušit a obrátit se na lékaře."
        ],
        "sources": [
          [
            "ACOG – Pohyb v těhotenství",
            "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"
          ],
          [
            "WHO – Doporučení k pohybové aktivitě a sedavému chování (2020, PDF)",
            "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
          ]
        ]
      },
      "tehotenstvi-davka": {
        "id": "tehotenstvi-davka",
        "kind": "fakt",
        "topic": "Těhotenství",
        "claim": "V těhotenství se doporučuje 150 minut svižného pohybu týdně.",
        "body": [
          "Světová zdravotnická organizace i americká gynekologická společnost ACOG doporučují zdravým těhotným ženám alespoň 150 minut středně intenzivní aerobní aktivity týdně. Střední intenzita znamená, že se zrychlí tep, člověk se může zapotit a ještě zvládne mluvit, ale už ne zpívat.",
          "Těchto 150 minut se dá rozložit třeba do pěti půlhodinových bloků nebo do kratších úseků po deseti minutách – tělo pohyb sčítá. Ženy, které před těhotenstvím nesportovaly, mohou začít pěti minutami denně a postupně přidávat.",
          "Pravidelný pohyb ulevuje od bolesti zad a zácpy a může snižovat riziko těhotenské cukrovky, preeklampsie i císařského řezu. U těhotenské cukrovky vychází v podkladech WHO riziko zhruba o třetinu nižší a přírůstek hmotnosti je v průměru o 1,1 kilogramu menší."
        ],
        "sources": [
          [
            "ACOG – Pohyb v těhotenství",
            "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"
          ],
          [
            "WHO – Doporučení k pohybové aktivitě a sedavému chování (2020, PDF)",
            "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
          ]
        ]
      },
      "naznak": {
        "id": "naznak",
        "kind": "fakt",
        "topic": "Těhotenství",
        "claim": "Od druhého trimestru se v těhotenství nedoporučuje cvičit vleže na zádech.",
        "body": [
          "Mezi bezpečnostní zásady pro pohyb v těhotenství patří vyhýbat se po prvním trimestru delšímu cvičení vleže na zádech. Důvod je čistě anatomický: zvětšená děloha v této poloze tlačí na dolní dutou žílu, která vrací krev z dolní poloviny těla k srdci.",
          "Když je žíla stlačená, k srdci přitéká méně krve, a srdce jí tak méně vypumpuje dál. Krevní tlak může na chvíli klesnout a žena pocítí závrať či slabost – lékaři tomu říkají syndrom dolní duté žíly. Podobně může působit i dlouhé nehybné stání, při kterém se krev hromadí v nohou.",
          "V prvních měsících je děloha ještě malá, a proto se omezení týká až pozdějšího těhotenství. Stačí změnit polohu – cviky na boku, vsedě, ve vzporu klečmo nebo ve stoje krevní oběh nijak neomezují."
        ],
        "sources": [
          [
            "WHO – Doporučení k pohybové aktivitě a sedavému chování (2020, PDF)",
            "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
          ],
          [
            "ACOG – Pohyb v těhotenství",
            "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"
          ]
        ]
      },
      "klouby-tehotenstvi": {
        "id": "klouby-tehotenstvi",
        "kind": "fakt",
        "topic": "Těhotenství",
        "claim": "V těhotenství jsou vazy volnější a těžiště se posouvá.",
        "body": [
          "Těhotenské hormony uvolňují vazy, aby se pánev připravila na porod. Klouby jsou proto pohyblivější, ale také zranitelnější – trhavé pohyby a výskoky je zatěžují víc než obvykle. Rostoucí bříško navíc posouvá těžiště dopředu, pánev a bederní páteř nesou větší zátěž a zhoršuje se rovnováha.",
          "Volnější vaz dovolí kloubu větší rozsah, než na jaký je zvyklý, a při prudkém odrazu nebo pádu tak hrozí vyvrtnutí. Posunuté těžiště zase znamená, že i obyčejný schod, který dřív žena nevnímala, může být příčinou pádu.",
          "Proto se v těhotenství odkládají kontaktní sporty, sjezdové lyžování a gymnastika, zatímco chůze, plavání a rotoped zůstávají bezpečnou volbou. Ve vodě navíc část hmotnosti nese vztlak, takže klouby jsou výrazně odlehčené."
        ],
        "sources": [
          [
            "ACOG – Pohyb v těhotenství",
            "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"
          ]
        ]
      },
      "panevni": {
        "id": "panevni",
        "kind": "fakt",
        "topic": "Těhotenství",
        "claim": "Pánevní dno se v těhotenství vyplatí posilovat každý den.",
        "body": [
          "Těhotným ženám i ženám po porodu se doporučuje každodenní cvičení pánevního dna, které snižuje riziko úniku moči. Doplňuje běžných 150 minut aerobního pohybu a posilování, nenahrazuje je. Po císařském řezu se pohyb vrací postupně a po dohodě s lékařem.",
          "Pánevní dno je skupina svalů a vazů, která jako houpací síť podpírá močový měchýř, dělohu a konečník a při kašli či zátěži se reflexně stahuje. Těhotenství ji zatěžuje rostoucí hmotností a porod navíc průchodem dítěte.",
          "Cílené stahy učí tyto svaly zapojit se včas a dostatečně silně. Protože nejsou vidět, jejich cvičení se snadno opomíjí, přestože jde o několik minut denně."
        ],
        "sources": [
          [
            "WHO – Doporučení k pohybové aktivitě a sedavému chování (2020, PDF)",
            "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
          ]
        ]
      },
      "chuze-pady": {
        "id": "chuze-pady",
        "kind": "mytus",
        "topic": "Stáří",
        "claim": "Pomalá procházka sama o sobě pádům ve stáří nezabrání.",
        "body": [
          "Chůze je skvělá pro srdce, náladu i kosti. Samotná pomalá chůze ale podle dostupných dat riziko pádů a zlomenin ve stáří zřejmě nesnižuje. Nejlépe vycházejí kombinované programy, které spojují posilování, cvičení rovnováhy a svižnější pohyb.",
          "K pádu obvykle dochází ve chvíli, kdy se tělo zakymácí a svaly dolních končetin nestihnou včas zareagovat. Chůze po rovné cestě tuto rychlou vyrovnávací reakci netrénuje, kdežto stoj na jedné noze, vstávání ze židle nebo chůze pata–špička ano. Silná stehna pak dodají energii k záchrannému kroku.",
          "Světová zdravotnická organizace proto lidem od 65 let doporučuje alespoň třikrát týdně cvičení zaměřené na rovnováhu a sílu. Cílem je zachovat soběstačnost a snížit počet pádů, které patří k nejčastějším příčinám úrazů ve vyšším věku."
        ],
        "sources": [
          [
            "U.S. HHS – Doporučení k pohybové aktivitě pro Američany, 2. vydání (PDF)",
            "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
          ],
          [
            "WHO – Doporučení k pohybové aktivitě a sedavému chování (2020, PDF)",
            "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
          ],
          [
            "CDC – Pohyb pro lidi od 65 let",
            "https://www.cdc.gov/physical-activity-basics/guidelines/older-adults.html"
          ]
        ]
      },
      "rovnovaha": {
        "id": "rovnovaha",
        "kind": "fakt",
        "topic": "Stáří",
        "claim": "Po pětašedesátce patří trénink rovnováhy do týdne stejně jako chůze.",
        "body": [
          "Lidem od 65 let se doporučuje stejná aerobní dávka jako mladším dospělým a nejméně dva dny posilování týdně. Navíc by alespoň třikrát týdně mělo přijít pestré cvičení zaměřené na rovnováhu a sílu, například chůze pata–špička nebo vstávání ze židle. Cílem je zachovat soběstačnost a snížit počet pádů.",
          "S věkem se zhoršuje citlivost v chodidlech, rychlost svalové reakce i síla potřebná k vyrovnání zakolísání. Cvičení rovnováhy tyto schopnosti znovu trénuje – a to v bezpečí, ne až ve chvíli, kdy člověk zakopne na schodech.",
          "Tři dny v týdnu nejsou náhodné číslo: rovnováha se bez opakování ztrácí podobně jako síla. Kdo ji trénuje, déle zvládne sám dojít do obchodu, vstát ze židle nebo se obléknout."
        ],
        "sources": [
          [
            "WHO – Doporučení k pohybové aktivitě a sedavému chování (2020, PDF)",
            "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
          ],
          [
            "CDC – Pohyb pro lidi od 65 let",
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
          "Sedavé chování je čas v bdělém stavu strávený vsedě, vleže nebo v polosedě, kdy tělo vydává jen minimum energie – zhruba do jedenapůlnásobku klidového výdeje. Doporučení proto radí tento čas omezit a nahradit ho pohybem jakékoli intenzity, klidně i lehké. Pomalá chůze už mezi sedavé chování nepatří.",
          "Dlouhé sezení nechává svaly téměř nečinné a zpomaluje oběh i látkovou výměnu. Lehký pohyb to přeruší, i když se při něm člověk nezadýchá. Jednotná hranice „bezpečného“ počtu hodin sezení přitom neexistuje, protože riziko závisí i na tom, kolik svižnějšího pohybu člověk během týdne zvládne.",
          "Večerní trénink dlouhý den na židli zcela nevymaže – pomáhají i přestávky během dne. U dětí se doporučuje omezit hlavně volný čas u obrazovek, protože delší sezení u nich souvisí i s kratším spánkem."
        ],
        "sources": [
          [
            "WHO – Doporučení k pohybové aktivitě a sedavému chování (2020, PDF)",
            "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
          ],
          [
            "WHO – Pohybová aktivita: přehled faktů",
            "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
          ]
        ]
      },
      "kratke-useky": {
        "id": "kratke-useky",
        "kind": "fakt",
        "topic": "Návyky",
        "claim": "Počítá se každá minuta pohybu, ne jen desetiminutové bloky.",
        "body": [
          "Starší doporučení počítala aerobní pohyb jen v souvislých blocích nejméně deseti minut. Světová zdravotnická organizace i americká směrnice tuto podmínku zrušily: pohyb jakékoli délky souvisí s lepším zdravím a i krátký úsek, třeba výstup po schodech o pár pater výš, se do celkového součtu počítá.",
          "Dřív se předpokládalo, že tělo musí nejdřív „naskočit“ a teprve potom má pohyb účinek. Měření pomocí nositelných senzorů ale ukázala, že i krátké úseky svižné či intenzivní aktivity přispívají k celkovému zdravotnímu přínosu.",
          "Cílem pro dospělé zůstává 150 až 300 minut středně intenzivního pohybu týdně, ale tato dávka se klidně může skládat z mnoha drobných kousků během dne. Platí přitom jednoduchá zásada: jakékoli množství pohybu je lepší než žádné."
        ],
        "sources": [
          [
            "WHO – Doporučení k pohybové aktivitě a sedavému chování (2020, PDF)",
            "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
          ],
          [
            "U.S. HHS – Doporučení k pohybové aktivitě pro Američany, 2. vydání (PDF)",
            "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
          ]
        ]
      },
      "test-reci": {
        "id": "test-reci",
        "kind": "fakt",
        "topic": "Návyky",
        "claim": "Střední tempo poznáte podle toho, že ještě mluvíte, ale už nezpíváte.",
        "body": [
          "Střední intenzitu pohybu lze odhadnout bez hodinek: člověk ještě dokáže mluvit, ale už by nezazpíval slova písničky. Dech i tep se zrychlují a tělo se zahřívá. Při vysoké intenzitě se naopak dýchá zhluboka a rychle a bez přestávky se dá říct jen pár slov.",
          "Intenzita totiž není rychlost na displeji, ale poměr mezi zátěží a tím, co tělo právě zvládne. Stejná chůze je pro jednoho střední a pro trénovaného člověka lehká. Řeč to dobře prozradí, protože množství dechu, který zbývá na mluvení, odráží, jak usilovně svaly pracují.",
          "Tento „test mluvení“ používají i doporučení pro těhotné. Platí také přepočet: zhruba 75 minut vysoké intenzity odpovídá 150 minutám střední."
        ],
        "sources": [
          [
            "NHS – Přínosy pohybu",
            "https://www.nhs.uk/live-well/exercise/exercise-health-benefits/"
          ],
          [
            "Ministerstvo zdravotnictví ČR – Kolik pohybu potřebujeme",
            "https://ministerstvozdravotnictvi.cz/magazin/pohyb/kolik-pohybu/"
          ],
          [
            "ACOG – Pohyb v těhotenství",
            "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"
          ]
        ]
      },
      "jeste-dnes": {
        "id": "jeste-dnes",
        "kind": "fakt",
        "topic": "Nálada",
        "claim": "Už jediný trénink dokáže ještě týž den zmírnit úzkost.",
        "body": [
          "Pohyb nepůsobí jen dlouhodobě. Už jediný blok svižné či intenzivní aktivity může ještě týž den snížit krevní tlak, zlepšit citlivost na inzulin, prohloubit spánek, zmírnit příznaky úzkosti a zlepšit některé kognitivní funkce. S pravidelným opakováním se tyto účinky dále zvětšují.",
          "Tělo na pohyb reaguje okamžitě: mění se průtok krve mozkem, hladina stresových hormonů i to, jak mozek zpracovává podněty. Není třeba čekat týdny, než se zlepší kondice nebo změní hmotnost – část účinku je doslova chemií jednoho odpoledne.",
          "Nejde o náhradu léčby úzkostné poruchy, ale o účinný a vždy dostupný nástroj, který odborná doporučení berou vážně. Snížení rizika nemocí se pak při pravidelném pohybu dostavuje v řádu dnů až týdnů, nikoli až po letech."
        ],
        "sources": [
          [
            "U.S. HHS – Doporučení k pohybové aktivitě pro Američany, 2. vydání (PDF)",
            "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
          ]
        ]
      },
      "spanek-kvalita": {
        "id": "spanek-kvalita",
        "kind": "fakt",
        "topic": "Nálada",
        "claim": "Pravidelný pohyb pomáhá rychleji usnout a hlouběji spát.",
        "body": [
          "Že svižný až intenzivní pohyb zlepšuje spánek dospělých, patří k nejlépe doloženým účinkům aktivity. Lidé, kteří se hýbou, usínají rychleji, v noci se méně budí, mají více hlubokého spánku a přes den jsou méně ospalí. Prospěch přináší jak jednotlivý trénink, tak dlouhodobě pravidelná aktivita.",
          "Tělo, které přes den pracovalo, má výraznější rozdíl mezi dnem a nocí. Tělesná teplota, hormony i únava svalů vytvářejí denní rytmus, který večer přirozeně klesá – a spánek tak přichází snáz.",
          "Spánek tedy není jen vypnutí mozku, ale do jisté míry dohra celého dne. Když den postrádá živější pohyb, denní křivka se zplošťuje a usínání se prodlužuje."
        ],
        "sources": [
          [
            "U.S. HHS – Doporučení k pohybové aktivitě pro Američany, 2. vydání (PDF)",
            "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
          ],
          [
            "WHO – Doporučení k pohybové aktivitě a sedavému chování (2020, PDF)",
            "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
          ]
        ]
      },
      "nalada": {
        "id": "nalada",
        "kind": "fakt",
        "topic": "Nálada",
        "claim": "Úzkost dokáže pohyb zmírnit ještě týž den, u deprese rozhoduje pravidelnost.",
        "body": [
          "Zmírnění příznaků deprese a úzkosti patří mezi hlavní přínosy pohybu u dospělých. Účinek ale přichází v různém tempu: už jediný trénink může ještě týž den ztišit úzkost, zatímco ústup depresivních příznaků se objevuje spíš tehdy, když se pohyb pravidelně opakuje.",
          "Úzkost se často projevuje tělesně – zrychleným tepem, dechem a svalovým napětím. Pohyb tyto tělesné projevy zaměstná a po něm přichází uvolnění. Depresivní příznaky souvisejí s dlouhodobějším rytmem spánku, aktivity a prožívání odměny, a proto jedna procházka nestačí.",
          "Doporučení mluví o zmírnění příznaků, nikoli o vyléčení diagnózy. Pohyb je cennou součástí péče o duševní zdraví, ale nenahrazuje odbornou pomoc, pokud potíže přetrvávají."
        ],
        "sources": [
          [
            "WHO – Pohybová aktivita: přehled faktů",
            "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
          ],
          [
            "U.S. HHS – Doporučení k pohybové aktivitě pro Američany, 2. vydání (PDF)",
            "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
          ]
        ]
      },
      "deti-60": {
        "id": "deti-60",
        "kind": "fakt",
        "topic": "Děti",
        "claim": "Děti potřebují v průměru hodinu svižného pohybu denně.",
        "body": [
          "Světová zdravotnická organizace doporučuje dětem a dospívajícím od 5 do 17 let v průměru 60 minut středně až vysoce intenzivního, převážně aerobního pohybu denně. Jde o týdenní průměr, nikoli o přísné minimum pro každý jednotlivý den – jeden deštivý den tedy může vyvážit jiný, aktivnější.",
          "Alespoň třikrát týdně by měl být pohyb intenzivní a měl by posilovat svaly a kosti. Právě tyto tkáně totiž potřebují opakovaný silný podnět – skoky, šplhání nebo běh do kopce.",
          "V součtu to dělá zhruba 420 minut týdně. Americké CDC formuluje cíl pro věk 6 až 17 let ještě přísněji: 60 minut každý den. Obě doporučení se shodují, že hodina živého pohybu je spodní hranice, nikoli strop."
        ],
        "sources": [
          [
            "WHO – Doporučení k pohybové aktivitě a sedavému chování (2020, PDF)",
            "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
          ],
          [
            "CDC – Doporučený pohyb podle věku",
            "https://www.cdc.gov/physical-activity-basics/guidelines/"
          ]
        ]
      },
      "predskolaci": {
        "id": "predskolaci",
        "kind": "fakt",
        "topic": "Děti",
        "claim": "Předškolák potřebuje denně alespoň tři hodiny pohybu.",
        "body": [
          "Světová zdravotnická organizace doporučuje dětem ve věku tří až čtyř let nejméně 180 minut rozmanitého pohybu denně, z toho alespoň hodinu svižnějšího až intenzivního, rozloženého do celého dne. Čas u obrazovky by neměl přesáhnout hodinu – a čím méně, tím lépe.",
          "I děti od jednoho do dvou let potřebují alespoň 180 minut pohybu různé intenzity. U ročních dětí se obrazovky nedoporučují vůbec, u dvouletých maximálně hodinu denně. Malé dítě totiž poznává svět především pohybem.",
          "Intenzivnější část – běhání a pohybové hry – zatěžuje srdce i kosti, zbytek tvoří lezení, chůze a volná hra. Čas strávený u obrazovky tento pohyb nenahradí, a proto pro něj doporučení stanovují strop už v předškolním věku."
        ],
        "sources": [
          [
            "WHO – Doporučení pro pohyb, sedavé chování a spánek dětí do 5 let (2019, PDF)",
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
          "Účinek posilování se týká svalů, které při cvičení skutečně pracují. Proto se doporučuje procvičovat nohy, boky, záda, břicho, hrudník, ramena i paže. Odpor přitom může poskytovat činka, pružná guma i vlastní tělo – posilovna není podmínkou.",
          "Sval sílí a roste tam, kde opakovaně táhne nebo brzdí, a sousední svaly z toho nic nemají. Kdo celý rok posiluje jen břicho, má silné břicho, ale nohy mu při výstupu do schodů zůstávají slabé. Kdo jen běhá, má vytrvalost, ale ne nutně silný úchop nebo záda.",
          "Dospělým se proto doporučuje posilovat všechny hlavní svalové skupiny alespoň dvakrát týdně, dětem alespoň třikrát. Když je cvik snadný a technicky čistý i po dvanácti opakováních, bývá čas zvýšit odpor."
        ],
        "sources": [
          [
            "U.S. HHS – Doporučení k pohybové aktivitě pro Američany, 2. vydání (PDF)",
            "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
          ],
          [
            "WHO – Doporučení k pohybové aktivitě a sedavému chování (2020, PDF)",
            "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
          ]
        ]
      },
      "zvolna": {
        "id": "zvolna",
        "kind": "fakt",
        "topic": "Zranění",
        "claim": "Zranění často nezpůsobí pohyb, ale příliš prudké zvýšení zátěže.",
        "body": [
          "Riziko úrazů kostí, svalů a kloubů úzce souvisí s rozdílem mezi tím, na co je tělo zvyklé, a tím, co po něm najednou chceme. Odborná doporučení proto zdůrazňují postupné navyšování: nejprve mírnější tempo, pak častěji a teprve potom déle.",
          "Tkáně se přizpůsobují zátěži, kterou opakovaně zažívají. Vazy, šlachy a kosti se ale přestavují pomaleji než svaly a srdce. Když přijde výrazně vyšší dávka dřív, než se stihnou přizpůsobit, vzniká přetížení – a stejný výšlap, který zvládne zvyklý turista, může netrénovanému člověku způsobit zranění.",
          "To platí i pro návrat po nemoci nebo delší pauze: tělo mezitím část své adaptace ztratilo, a zátěž, kterou dřív snášelo bez problémů, pro něj může být náhle příliš velká."
        ],
        "sources": [
          [
            "U.S. HHS – Doporučení k pohybové aktivitě pro Američany, 2. vydání (PDF)",
            "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
          ]
        ]
      },
      "propriocepce": {
        "id": "propriocepce",
        "kind": "fakt",
        "topic": "Zranění",
        "claim": "Trénink rovnováhy snížil ve studiích riziko zranění zhruba na polovinu.",
        "body": [
          "Propriocepce je schopnost vnímat polohu a pohyb vlastního těla bez zrakové kontroly. V metaanalýze Lauersena a kolegů mělo cvičení zaměřené na propriocepci a rovnováhu relativní riziko zranění 0,55 – tedy zhruba poloviční oproti srovnávací skupině.",
          "Kotník nebo koleno se často poraní ve chvíli, kdy tělo příliš pozdě zaznamená, že se kloub vychyluje špatným směrem. Cvičení na nestabilní ploše tento „odhad“ trénuje a svaly se naučí zareagovat dřív, než je pozdě.",
          "Proto se prvky rovnováhy objevují i v preventivních rozcvičovacích programech, jako je FIFA 11+, které ve fotbale prokazatelně snížily počet zranění."
        ],
        "sources": [
          [
            "British Journal of Sports Medicine – Lauersen, Bertelsen a Andersen: Prevence sportovních zranění",
            "https://pubmed.ncbi.nlm.nih.gov/24100287/"
          ]
        ]
      },
      "kosti-90": {
        "id": "kosti-90",
        "kind": "fakt",
        "topic": "Kosti",
        "claim": "Pravidelný pohyb zpomaluje řídnutí kostí, a to už od zhruba 90 minut týdně.",
        "body": [
          "Hustota kostí s věkem často klesá, ale pravidelný pohyb tento úbytek dokáže zpomalit. Platí to pro svižnou chůzi, posilování i další aktivity, při nichž kost nese zátěž. Dávky ve studiích se lišily, podstatné změny se ale objevovaly už kolem 90 minut týdně.",
          "Kostní hustota (denzita) vyjadřuje, kolik minerálů je v kosti uloženo. Když na kost působí tah svalů a nárazy při dopadu, zpomaluje se její odbourávání a kost si udrží víc hmoty. Devadesát minut přitom nemusí znamenat hodiny v posilovně – stačí třeba tři půlhodiny svižné chůze, tance nebo cvičení se zátěží.",
          "Jde o zpomalení úbytku, nikoli o naplnění všech ostatních zdravotních cílů: pro srdce a cévy zůstává doporučením 150 až 300 minut týdně. Posilování navíc posílí svaly, které kost zatěžují a při případném pádu ji chrání."
        ],
        "sources": [
          [
            "U.S. HHS – Doporučení k pohybové aktivitě pro Američany, 2. vydání (PDF)",
            "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"
          ]
        ]
      },
      "obrazovka": {
        "id": "obrazovka",
        "kind": "fakt",
        "topic": "Děti",
        "claim": "Čím víc děti sedí, tím kratší mívají spánek.",
        "body": [
          "U dětí a dospívajících souvisí delší sezení s vyšším podílem tělesného tuku, horší tělesnou zdatností, horšími vztahy s vrstevníky i kratším spánkem. Doporučení proto radí omezit sezení, zejména volný čas u obrazovek. Přesný minutový limit pro věk 5 až 17 let se z dostupných důkazů stanovit nepodařilo, u předškoláků platí nejvýše hodina denně.",
          "Sezení u obrazovky často zasahuje do doby, kdy se tělo připravuje na spánek. Světlo displeje a napínavý obsah udržují mozek v bdělosti a svaly mezitím nemají za sebou denní práci, po které se lépe usíná.",
          "Souvislost se spánkem se přitom neprojevuje u všech obrazovek stejně: u televize a obecně u času stráveného u obrazovek se ukázala, u počítačových her v jednom z citovaných přehledů nikoli."
        ],
        "sources": [
          [
            "WHO – Doporučení k pohybové aktivitě a sedavému chování (2020, PDF)",
            "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"
          ],
          [
            "WHO – Doporučení pro pohyb, sedavé chování a spánek dětí do 5 let (2019, PDF)",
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
          "Dlouho se věřilo, že dospělý mozek už jen postupně ztrácí buňky. Dnes víme, že si po celý život zachovává neuroplasticitu, tedy schopnost přestavovat spojení mezi nervovými buňkami. Jednou z oblastí, která na pohyb reaguje nejvýrazněji, je hipokampus, klíčová struktura pro paměť a prostorovou orientaci.",
          "Při svižné chůzi, běhu nebo jízdě na kole se zlepšuje prokrvení mozku a stoupá hladina neurotrofního faktoru BDNF. Tato bílkovina funguje jako výživa pro nervové buňky: podporuje jejich přežívání, tvorbu nových spojů a v hipokampu i vznik nových neuronů.",
          "V dospělosti hipokampus přirozeně mírně ubývá. Pravidelný vytrvalostní pohyb tento úbytek nejen brzdí, ale dokáže objem hipokampu i o něco zvětšit, a tím podpořit paměť a duševní svěžest do pozdějšího věku."
        ],
        "sources": [
          [
            "PubMed – Erickson a kol.: Vytrvalostní trénink zvětšuje hipokampus a zlepšuje paměť (PNAS)",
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
          "V klidu lidské srdce tepe zhruba šedesátkrát až osmdesátkrát za minutu a každým stahem pošle do oběhu několik desítek mililitrů krve. Za čtyřiadvacet hodin se to nasčítá na zhruba sto tisíc stahů a kolem sedmi tisíc litrů přečerpané krve, aniž by si sval kdykoli dopřál přestávku.",
          "Tuto vytrvalost umožňuje zvláštní stavba srdeční svaloviny, takzvaného myokardu. Jeho buňky jsou doslova nabité mitochondriemi, drobnými buněčnými elektrárnami, které umějí vyrábět energii nepřetržitě za přítomnosti kyslíku. Srdeční sval proto na rozdíl od kosterních svalů při běžné práci nepodléhá únavě.",
          "Při pravidelném vytrvalostním pohybu se srdce postupně přizpůsobuje: komory pojmou o něco víc krve a svalovina pracuje úsporněji. Stejné množství krve pak tělu dodá s menším počtem tepů za minutu, takže v klidu pracuje s větší rezervou."
        ],
        "sources": [
          [
            "NCBI Bookshelf – InformedHealth.org: Jak funguje srdce?",
            "https://www.ncbi.nlm.nih.gov/books/NBK279249/"
          ]
        ]
      },
      "dech-branice": {
        "id": "dech-branice",
        "kind": "fakt",
        "topic": "Dech",
        "claim": "Při klidném dýchání odvede většinu práce jediný sval – bránice.",
        "body": [
          "Bránice je klenutý sval, který odděluje hrudní dutinu od břišní. Při nádechu se stáhne a klesne níž, čímž zvětší prostor v hrudníku, vytvoří podtlak a plíce nasají vzduch. V klidu obstará zhruba sedmdesát až osmdesát procent dechové práce, zatímco krční a ramenní svaly mohou odpočívat.",
          "Bránice ale není jen dýchací píst. Spolu s břišními svaly, hlubokými svaly zad a pánevním dnem tvoří systém, který zevnitř zpevňuje trup a chrání páteř při zvedání, běhu i obyčejné chůzi. Její pohyb navíc jemně masíruje orgány v břišní dutině a pomáhá návratu žilní krve k srdci.",
          "Když je dech dlouhodobě mělký a zvedají se při něm hlavně ramena, přetěžují se pomocné nádechové svaly v oblasti šíje a hrudníku. Hlubší práce bránice naopak šetří energii a souvisí i se zpomalením srdečního tepu při výdechu."
        ],
        "sources": [
          [
            "NCBI StatPearls – Anatomie: bránice",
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
          "Šlacha není jen pasivní provaz, který spojuje sval s kostí, ale pružná kolagenová tkáň. Při každém došlapu při běhu se Achillova šlacha spolu s klenbou chodidla natáhne a uloží v sobě mechanickou energii, podobně jako natažená guma nebo ocelová pružina.",
          "V okamžiku odrazu se šlacha bleskově smrští zpět a velkou část uložené energie vrátí do pohybu vpřed. Tomuto ději se říká cyklus protažení a zkrácení. Díky němu nemusejí lýtkové svaly vyrobit veškerou sílu odrazu samy z chemické energie, a lidský běh je proto překvapivě úsporný.",
          "Šlacha se stejně jako sval přizpůsobuje zátěži, jen pomaleji, protože je hůře prokrvená. Postupná a pravidelná zátěž zlepšuje její tuhost a odolnost, zatímco náhlé přetížení bez přípravy ji snadno podráždí."
        ],
        "sources": [
          [
            "PubMed – Zatížení a pružná energie Achillovy šlachy při chůzi a běhu",
            "https://pubmed.ncbi.nlm.nih.gov/33712639/"
          ],
          [
            "PubMed – Pružná energie šlach lýtkových svalů a rychlost běhu",
            "https://pubmed.ncbi.nlm.nih.gov/24948642/"
          ]
        ]
      },
      "spanek-cisteni": {
        "id": "spanek-cisteni",
        "kind": "fakt",
        "topic": "Spánek",
        "claim": "Během hlubokého spánku mozek proplachuje prostor kolem buněk od odpadních látek.",
        "body": [
          "Přes den mozek pracuje na plný výkon a jako vedlejší produkt látkové výměny v něm vznikají bílkovinné zbytky, mimo jiné beta-amyloid. Mozek ale nemá klasické lymfatické cévy jako zbytek těla. O jeho úklid se stará takzvaný glymfatický systém.",
          "Když usneme hlubokým spánkem, mezibuněčný prostor v mozkové tkáni se znatelně rozšíří. Mozkomíšní mok pak může mnohem snáz proudit kolem nervových buněk a odplavovat nahromaděné metabolické zplodiny pryč z mozku.",
          "Spánek tedy není jen pasivní vypnutí. Je to aktivní noční údržba, bez které se v mozku hromadí únavové a odpadní látky a druhý den klesá pozornost, rychlost reakcí i schopnost učit se novým pohybům."
        ],
        "sources": [
          [
            "PubMed – Xie a kol.: Spánek podporuje odstraňování metabolitů z mozku (Science)",
            "https://pubmed.ncbi.nlm.nih.gov/24136970/"
          ]
        ]
      },
      "svaly-myokiny": {
        "id": "svaly-myokiny",
        "kind": "fakt",
        "topic": "Svaly",
        "claim": "Pracující sval vylučuje do krve signální látky, kterými komunikuje s celým tělem.",
        "body": [
          "Kosterní svaly dnes fyziologie řadí mezi žlázy s vnitřním vyměšováním. Ve chvíli, kdy se sval opakovaně stahuje, začne do krevního oběhu uvolňovat stovky signálních bílkovin a peptidů zvaných myokiny.",
          "Tyto látky putují krví ke vzdáleným orgánům a předávají jim zprávu, že tělo je v pohybu. Ovlivňují hospodaření s energií v játrech a tukové tkáni, tlumí chronický zánět nízkého stupně, podporují přestavbu kostí a některé z nich působí až v mozku.",
          "Právě myokiny vysvětlují, proč pohyb prospívá i orgánům, které se samy vůbec nehýbou. Když svaly celé dny zahálejí, tento biochemický dialog mezi svalem a zbytkem těla utichá."
        ],
        "sources": [
          [
            "Nature Reviews Endocrinology – Pedersen a Febbraio: Kosterní sval jako sekreční orgán",
            "https://www.nature.com/articles/nrendo.2012.49"
          ],
          [
            "PMC – Myokiny uvolňované při pohybu a řízení energetického metabolismu",
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC7031345/"
          ]
        ]
      },
      "kosti-prestavba": {
        "id": "kosti-prestavba",
        "kind": "fakt",
        "topic": "Kosti",
        "claim": "Kostra není mrtvé lešení – živé buňky ji celý život přestavují podle zátěže.",
        "body": [
          "Na pohled působí kost jako tvrdý neživý minerál, ve skutečnosti je to však prokrvená a neobyčejně aktivní tkáň. Nepřetržitě v ní pracují dva druhy buněk: osteoklasty starou nebo mikroskopicky poškozenou kost odbourávají a osteoblasty na jejím místě staví novou kostní hmotu.",
          "Celou tuto přestavbu řídí mechanická zátěž. Když na kost působí tah svalů a nárazy při chůzi, běhu, skocích nebo posilování, kostní buňky zachytí drobné prohnutí kosti a spustí signál k jejímu zpevnění přesně v místech, kde je namáhána.",
          "Funguje to ale i opačně. Bez pravidelného zatížení, třeba při dlouhém ležení nebo ve stavu beztíže ve vesmíru, tělo vyhodnotí, že tak pevnou kost nepotřebuje, a odbourávání převáží nad stavbou."
        ],
        "sources": [
          [
            "NCBI StatPearls – Fyziologie: přestavba kosti",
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
          "Velká část bílých krvinek normálně čeká přichycená na stěnách cév nebo uložená v lymfatických orgánech. Jakmile se tělo rozhýbe, zrychlí se průtok krve a mírně stoupne hladina stresových hormonů. To společně uvolní obrovské množství imunitních buněk, zejména NK buněk a T-lymfocytů, a vyplaví je přímo do oběhu.",
          "Tyto buňky pak ve zvýšeném počtu procházejí tkáněmi a plícemi, kde vyhledávají viry, bakterie a poškozené buňky. Nejde o jednorázový zázrak, který by nemoc zničil přes noc, ale o soustavné zlepšení imunitního dohledu.",
          "Při pravidelném středně náročném pohybu se tyto krátké vlny obranyschopnosti sčítají a dlouhodobě souvisejí s nižším výskytem infekcí horních cest dýchacích i s mírnější zánětlivou reakcí v těle."
        ],
        "sources": [
          [
            "PubMed – Nieman a Wentz: Pohybová aktivita a obranyschopnost organismu",
            "https://pubmed.ncbi.nlm.nih.gov/31193280/"
          ]
        ]
      },
      "oko-rovnovaha": {
        "id": "oko-rovnovaha",
        "kind": "fakt",
        "topic": "Smysly",
        "claim": "Rovnováhu nedrží jen nohy – mozek při ní skládá signály z očí, vnitřního ucha a svalů.",
        "body": [
          "Udržet se ve stoji na jedné noze nebo na nerovné pěšině je pro mozek blesková výpočetní úloha. Zrak mu říká, kde je horizont a jak se hýbe okolí. Rovnovážné ústrojí ve vnitřním uchu, takzvaný vestibulární systém, hlásí každé naklonění i zrychlení hlavy.",
          "Třetí pilíř tvoří propriocepce, tedy drobné snímače ve svalech, šlachách, kloubech a chodidlech, které hlásí přesnou polohu každé končetiny a tlak pod patou či špičkou. Mozek všechny tři zdroje ve zlomku sekundy porovnává a posílá opravné povely svalům.",
          "Právě proto je stoj na jedné noze se zavřenýma očima o tolik těžší: vypadne jeden ze tří smyslů a mozek se musí spolehnout na vnitřní ucho a cit v kloubech. Stejně jako jiné dovednosti se i tato souhra dá v každém věku udržovat a zpřesňovat."
        ],
        "sources": [
          [
            "NIDCD (NIH) – Poruchy rovnováhy: jak funguje rovnovážný systém?",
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
          "Při pohybu přemění svaly jen menší část energie na mechanickou práci, zbytek se změní v teplo. Aby se tělesné jádro nepřehřálo, rozšíří se kožní cévy a potní žlázy vytlačí na povrch kůže vodu se solemi.",
          "Samotná kapka potu, která jen steče po čele nebo ji setřete ručníkem, tělo téměř neochladí. Chladicí účinek nastane až při odpařování: změna vody z kapaliny na páru spotřebuje značné množství tepelné energie, kterou odebere přímo z kůže a z krve pod ní.",
          "Proto se člověk v dusném, vlhkém vzduchu přehřívá mnohem rychleji než v suchém horku. Vzduch už je nasycený vodní párou, pot se nemá kam odpařovat a hlavní lidská klimatizace ztrácí výkon."
        ],
        "sources": [
          [
            "NCBI StatPearls – Fyziologie: regulace tělesné teploty",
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
          "Často to vypadá, že člověk musí zpomalit nebo zastavit ve chvíli, kdy svaly vyčerpají své palivo a přestanou fungovat. Ve skutečnosti mají svaly v okamžiku, kdy hlava velí přestat, ještě nezanedbatelnou výkonnostní rezervu.",
          "Mozek nepřetržitě vyhodnocuje vnímanou námahu, tělesnou teplotu, dech, zásoby energie i motivaci. Pocit těžkých nohou a nutkání zpomalit funguje jako ochranná brzda, která hlídá vnitřní rovnováhu organismu a brání nebezpečnému vyčerpání.",
          "Proto může výkon citelně ovlivnit i duševní únava, nedostatek spánku, nebo naopak povzbuzení a jasný cíl. Svaly zůstávají stejné, mění se jen to, jak náročný pohyb mozku připadá."
        ],
        "sources": [
          [
            "PubMed – Marcora a Staiano: Hranice vytrvalosti – mysl nad svaly?",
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
          "Krev se do svalů dostává tepnami, ale samotná výměna kyslíku, živin a odpadních látek probíhá až v mikroskopických vlásečnicích neboli kapilárách. Jejich stěnu tvoří jediná vrstva buněk a červené krvinky jimi často procházejí jedna za druhou.",
          "Když sval opakovaně pracuje při chůzi, běhu, plavání nebo jízdě na kole, vzniká v něm dočasný nedostatek kyslíku a proudící krev mechanicky namáhá stěny cév. To spustí proces zvaný angiogeneze: z existujících kapilár začnou vyrůstat nové větvičky a hustota cévní sítě ve svalu stoupne.",
          "Hustší síť vlásečnic zkracuje cestu kyslíku ke každému svalovému vláknu a zrychluje odvod tepla i metabolických zplodin. Sval díky tomu zvládne delší práci s menším zadýcháním a rychleji se po ní zotaví."
        ],
        "sources": [
          [
            "PubMed – Tvorba nových vlásečnic ve svalu vlivem pohybu",
            "https://pubmed.ncbi.nlm.nih.gov/36715739/"
          ],
          [
            "PubMed – Změny vlásečnic v lidském svalu po vytrvalostním tréninku",
            "https://pubmed.ncbi.nlm.nih.gov/26384412/"
          ]
        ]
      },
      "chuze-kyvadlo": {
        "id": "chuze-kyvadlo",
        "kind": "fakt",
        "topic": "Biomechanika",
        "claim": "Lidská chůze šetří energii jako obrácené kyvadlo, které v každém kroku mění výšku na rychlost.",
        "body": [
          "Vzpřímená lidská chůze patří k nejúspornějším způsobům přesunu po souši. Při každém kroku se těžiště těla zhoupne přes nataženou stojnou nohu nahoru, podobně jako obrácené kyvadlo. Pohybová energie se tím přemění na polohovou energii.",
          "V druhé polovině kroku tělo jemně klesá dopředu a dolů, takže se získaná výška znovu mění na rychlost. V přirozeném tempu se takto mezi sebou dokáže přelévat přes šedesát procent mechanické energie kroku, kterou svaly nemusejí znovu vyrábět.",
          "Jakmile zrychlíme nad určitou hranici, kyvadlový princip přestane stačit a tělo samovolně přejde do běhu. Tam už energii šetří jiný mechanismus – pružení šlach a svalů."
        ],
        "sources": [
          [
            "PMC – Gravitace při lidské chůzi: kyvadlová výměna energie a optimální rychlost",
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC2270143/"
          ],
          [
            "PubMed – Šest určujících znaků chůze a analogie obráceného kyvadla",
            "https://pubmed.ncbi.nlm.nih.gov/17617481/"
          ]
        ]
      },
      "krupani-kloubu": {
        "id": "krupani-kloubu",
        "kind": "mytus",
        "topic": "Klouby",
        "claim": "Praskání kloubů na prstech artrózu nezpůsobuje – zvuk vydává plynová bublinka v kloubní tekutině.",
        "body": [
          "Když si někdo protáhne prst a kloub hlasitě lupne, nepřejíždějí přes sebe kosti ani se neláme chrupavka. Zobrazení magnetickou rezonancí v reálném čase ukázalo, že prudké oddálení kloubních ploch sníží tlak v kloubní tekutině natolik, že se v ní během zlomku sekundy vytvoří dutinka z rozpuštěných plynů.",
          "Právě náhlý vznik této dutinky, jev zvaný kavitace, vydá typické prasknutí. Než se plyn znovu rozpustí v tekutině, chvíli to trvá, a proto stejný kloub nejde okamžitě prokřupnout podruhé.",
          "Dlouhodobá srovnání lidí, kteří si klouby prstů prokřupávají desítky let, s těmi, kteří to nedělají, nenašla vyšší výskyt artrózy. Samotné bezbolestné lupnutí je tedy spíš zvukový efekt než známka poškození kloubu."
        ],
        "sources": [
          [
            "PMC – Kawchuk a kol.: Zobrazení kavitace v kloubu v reálném čase (PLOS ONE)",
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC4398549/"
          ],
          [
            "Harvard Health – Praskání kloubů prstů: škodlivé, nebo jen otravné?",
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
          "Červené krvinky neboli erytrocyty mají tvar zploštělého disku promáčklého uprostřed. Nemají buněčné jádro – obětovaly ho proto, aby v nich zbylo co nejvíc místa pro hemoglobin, bílkovinu, která na sebe váže kyslík z plic a předává ho tkáním.",
          "Díky svému tvaru a pružné membráně se krvinka dokáže protáhnout i vlásečnicí užší, než je její vlastní průměr. Neustálé mačkání v těsných cévách ji ale postupně opotřebovává, takže průměrná červená krvinka vydrží v oběhu zhruba sto dvacet dní.",
          "Staré krvinky rozkládá slezina a játra a železo z nich pečlivě vracejí zpět do oběhu. Kostní dřeň mezitím bez přestávky vyrábí miliony čerstvých krvinek každou sekundu, aby zásobování těla kyslíkem ani na chvíli nepolevilo."
        ],
        "sources": [
          [
            "NCBI StatPearls – Histologie: červená krvinka",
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
          "V klidu potřebují svalové buňky ke vstupu glukózy z krve signál od hormonu inzulinu. Ten dá buňce pokyn, aby na svůj povrch přesunula přenašeče zvané GLUT4 – jakési brány, kterými cukr projde dovnitř.",
          "Jakmile se ale sval začne stahovat při chůzi, běhu nebo posilování, spustí se v něm nezávislá dráha. Samotná svalová práce a úbytek buněčné energie přimějí buňku přesunout přenašeče GLUT4 na povrch i bez inzulinu, takže pracující sval odebírá glukózu přímo z krve.",
          "Tento mechanismus má zásadní význam pro stabilní hladinu krevního cukru i pro prevenci cukrovky druhého typu. Navíc po skončení pohybu zůstávají svaly na inzulin citlivější ještě mnoho hodin."
        ],
        "sources": [
          [
            "PubMed – Přesun přenašečů GLUT4 ve svalových vláknech při kontrakci",
            "https://pubmed.ncbi.nlm.nih.gov/20622170/"
          ]
        ]
      },
      "stari-sila": {
        "id": "stari-sila",
        "kind": "mytus",
        "topic": "Stáří",
        "claim": "Schopnost budovat svaly a sílu s věkem nemizí – tělo na zátěž reaguje i po osmdesátce.",
        "body": [
          "S přibývajícími roky svalové hmoty přirozeně ubývá, zvlášť když člověk postupně omezuje náročnější pohyb. Často se z toho vyvozuje, že ve vysokém věku už svaly posílit nejdou a s úbytkem síly se člověk musí jen smířit.",
          "Biologie svalu ale funguje i v pozdním stáří. Svalová vlákna si uchovávají schopnost reagovat na odporovou zátěž – zlepšuje se nervové řízení svalu a zvětšuje se i objem samotných vláken. Ve známých výzkumech výrazně zesílili i lidé starší osmdesáti a devadesáti let.",
          "Síla ve stáří neznamená jen větší činku. Rozhoduje o tom, jestli člověk bez pomoci vstane ze židle, vyjde schody, unese nákup a udrží rovnováhu, když zakopne."
        ],
        "sources": [
          [
            "PubMed – Fiatarone a kol.: Intenzivní silový trénink u devadesátníků (JAMA)",
            "https://pubmed.ncbi.nlm.nih.gov/2342214/"
          ]
        ]
      },
      "fascie-sit": {
        "id": "fascie-sit",
        "kind": "fakt",
        "topic": "Pojivo",
        "claim": "Svaly nepracují izolovaně – obaluje a propojuje je souvislá síť vaziva zvaná fascie.",
        "body": [
          "Pod kůží i hluboko mezi svaly se táhne trojrozměrná síť kolagenního vaziva zvaná fascie. Obaluje jednotlivá svalová vlákna, celé svaly, cévy i nervy a zároveň je propojuje do funkčních celků od chodidel až po hlavu.",
          "Díky tenké vrstvě tekutiny bohaté na kyselinu hyaluronovou po sobě sousední vrstvy fascií při pohybu hladce kloužou a přenášejí část svalové síly přes několik kloubů najednou. Fascie navíc obsahuje hustou síť nervových zakončení, která mozku hlásí tah, tlak i polohu těla.",
          "Tato tkáň není pasivní obal, ale živá struktura, která se mění podle toho, jak se hýbeme. Pravidelný a pestrý pohyb udržuje její pružnost a kluzkost, zatímco dlouhá nehybnost ji nechává tuhnout."
        ],
        "sources": [
          [
            "NCBI StatPearls – Anatomie: vrstvy fascií",
            "https://www.ncbi.nlm.nih.gov/books/NBK526038/"
          ],
          [
            "NCBI StatPearls – Fyziologie: fascie",
            "https://www.ncbi.nlm.nih.gov/books/NBK568725/"
          ]
        ]
      },
      "dech-nos": {
        "id": "dech-nos",
        "kind": "fakt",
        "topic": "Dech",
        "claim": "Nos vzduch nejen propouští – ohřívá ho, zvlhčuje, filtruje a obohacuje o oxid dusnatý.",
        "body": [
          "Vzduch, který projde nosem, dorazí do plic v úplně jiném stavu než vzduch vdechnutý ústy. Bohatě prokrvená nosní sliznice ho bleskově ohřeje téměř na tělesnou teplotu, zvlhčí ho a na vrstvě hlenu zachytí velkou část prachu i mikroorganismů.",
          "Vedlejší nosní dutiny navíc nepřetržitě vyrábějí plyn zvaný oxid dusnatý. Při nádechu nosem ho proud vzduchu strhává až do plic, kde pomáhá rozšiřovat drobné plicní cévy, zlepšuje přestup kyslíku do krve a působí i proti choroboplodným zárodkům.",
          "Při vysoké intenzitě pohybu tělo přirozeně přidá i dýchání ústy, aby nabralo víc vzduchu. V klidu, ve spánku a při lehčím pohybu ale dýchání nosem plně využívá důkladnou přípravu vzduchu, na kterou je dýchací soustava stavěná."
        ],
        "sources": [
          [
            "PubMed – Lundberg a kol.: Vysoká tvorba oxidu dusnatého ve vedlejších nosních dutinách (Nature Medicine)",
            "https://pubmed.ncbi.nlm.nih.gov/7585069/"
          ],
          [
            "PubMed – Lundberg: Oxid dusnatý a vedlejší nosní dutiny",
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
          "Lidský mozek váží u dospělého zhruba jeden a půl kilogramu, přesto je to energeticky nejnáročnější orgán v těle. I když člověk jen klidně sedí a na nic složitého nemyslí, mozek spotřebuje zhruba dvacet procent veškerého kyslíku a glukózy, které tělo v klidu využije.",
          "Většina této energie nejde na vědomé počítání nebo čtení, ale na nepřetržitou základní komunikaci mezi miliardami nervových buněk. Neurony musejí neustále udržovat elektrické napětí na svých membránách a vyměňovat si signály na synapsích, aby byl mozek stále připravený reagovat.",
          "Proto je mozek tak citlivý na plynulé zásobování krví, kyslíkem a energií. Stav cév, srdce a kvalita spánku přímo ovlivňují, jak dobře dokáže tento náročný orgán dlouhodobě pracovat."
        ],
        "sources": [
          [
            "PMC – Raichle a Gusnard: Energetický rozpočet mozku (PNAS)",
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC124895/"
          ]
        ]
      },
      "svalova-pamet": {
        "id": "svalova-pamet",
        "kind": "fakt",
        "topic": "Svaly",
        "claim": "Svaly si pamatují dřívější trénink – buněčná jádra v nich zůstávají i po dlouhé pauze.",
        "body": [
          "Když člověk dlouhodobě posiluje a pak na celé měsíce přestane, objem svalů časem klesne, ale po návratu k pohybu se síla i hmota vracejí mnohem rychleji než poprvé. Tomuto jevu se říká svalová paměť a neodehrává se jen v nervovém systému.",
          "Svalové vlákno je obrovská buňka, která potřebuje stovky buněčných jader, aby stíhala vyrábět nové bílkoviny. Při růstu svalu mu další jádra dodávají okolní satelitní buňky a podle výzkumů velká část těchto přidaných jader ve vlákně zůstává i tehdy, když sval bez zátěže zmenší svůj objem.",
          "Jakmile sval znovu dostane podnět k práci, nemusí buněčné zázemí složitě budovat od nuly. Výrobní kapacita už uvnitř čeká připravená, a proto se tělo dokáže vrátit do dřívější formy překvapivě rychle."
        ],
        "sources": [
          [
            "PubMed – Eftestøl a kol.: Svalová paměť – ztrácejí se někdy buněčná jádra? (J Appl Physiol)",
            "https://pubmed.ncbi.nlm.nih.gov/31854249/"
          ],
          [
            "PubMed – Gundersen: Svalová paměť (J Physiol)",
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
          "Levá a pravá strana těla nefungují jako dva oddělené světy. Když člověk několik týdnů silově zatěžuje pouze jednu končetinu, měřitelný nárůst síly se objeví i u té druhé, která celou dobu odpočívala.",
          "Za tento křížový přenos síly nemůže růst samotného svalu na netrénované straně, ale přizpůsobení nervového systému. Motorická kůra mozku a míšní dráhy se učí vysílat silnější a lépe sladěné signály do svalových vláken a část tohoto řízení se přenáší i do zrcadlové poloviny těla.",
          "Právě proto má posilování jedné strany velký význam třeba tehdy, když je druhá končetina znehybněná v sádře. Nervové spojení na zraněné straně zůstává aktivnější a ztráta síly bývá během pauzy menší."
        ],
        "sources": [
          [
            "PubMed – Manca a kol.: Křížový přenos síly po jednostranném silovém tréninku (Eur J Appl Physiol)",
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
          "Vytrvalostní sportovci mívají v klidu výrazně nižší tepovou frekvenci než lidé bez pravidelného pohybu, někdy kolem padesáti nebo i čtyřiceti úderů za minutu. Nejde o známku únavy, ale o vysokou účinnost krevního oběhu.",
          "Pravidelná aerobní zátěž postupně zvětšuje objem srdečních komor a zlepšuje pružnost srdečního svalu. Srdce se pak mezi údery naplní větším množstvím krve a jediným stahem jí dokáže do těla vypudit znatelně větší dávku – roste takzvaný tepový objem.",
          "Protože tělo v klidu potřebuje přibližně stálý přísun kyslíku, stačí výkonnější pumpě méně úderů za minutu. Trénované srdce tak každý rok ušetří miliony stahů a při zátěži má mnohem větší výkonnostní rezervu."
        ],
        "sources": [
          [
            "PubMed – Helgerud a kol.: Intervalový trénink a VO2max (Med Sci Sports Exerc)",
            "https://pubmed.ncbi.nlm.nih.gov/17414804/"
          ],
          [
            "PubMed – Dalen a kol.: Diastolická funkce srdce u sportovců",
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
          "Když se člověk nečekaně dotkne rozpáleného hrnce nebo ostrého předmětu, ruka ucukne během zlomku sekundy a samotný pocit bolesti často dorazí až o chvilku později. Tělo totiž v nouzi nečeká na vědomé rozhodnutí.",
          "Záchranný povel vyřizuje takzvaný obranný reflexní oblouk přímo v páteřní míše. Signál z receptorů v kůži dorazí do míchy, která okamžitě zapojí ohýbače paže a zároveň uvolní protilehlé svaly, zatímco informace teprve putuje nahoru do mozkové kůry.",
          "Tato nervová zkratka šetří cenné desítky milisekund. U popálení nebo poranění rozhoduje právě tento nepatrný náskok o tom, jak hluboké poškození tkáň utrpí."
        ],
        "sources": [
          [
            "NCBI StatPearls – Fyziologie: obranný reflex",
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
          "Při došlapu se podélná klenba mírně oploští, čímž tlumí náraz a ukládá pružnou energii do vazů a plantární aponeurózy, vazivového pruhu na spodní straně chodidla. V závěru kroku, kdy se zvedá pata a odvíjejí prsty, se aponeuróza napne jako tětiva a klenba se zpevní do pevné páky – biomechanika tomu říká efekt rumpálu.",
          "Chodidlo tak během jediného kroku plynule přepíná mezi měkkým tlumičem a pevným odrazovým můstkem. Bez této proměnlivé konstrukce by lidská chůze i běh byly mnohem méně úsporné."
        ],
        "sources": [
          [
            "PubMed – Welte a kol.: Efekt rumpálu a pružení klenby chodidla (J R Soc Interface)",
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
            "NCBI StatPearls – Neuroanatomie: vestibulookulární reflex",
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
          "Fyzická aktivita neprospívá jen svalům a srdci – mění i chemické prostředí přímo v mozku. Už středně intenzivní vytrvalostní nebo svižný pohyb zvyšuje hladinu neurotrofního faktoru BDNF, kterému neurovědci někdy přezdívají hnojivo pro mozek.",
          "Tato signální bílkovina pomáhá stávajícím neuronům přežívat, podporuje tvorbu nových spojení na synapsích a usnadňuje neuroplasticitu, tedy schopnost mozku přestavovat své obvody na základě nových zkušeností.",
          "Právě vyšší dostupnost BDNF vysvětluje, proč pravidelný pohyb dlouhodobě podporuje paměť, pozornost i schopnost učit se novým věcem v každém věku."
        ],
        "sources": [
          [
            "PubMed – de Sousa Fernandes a kol.: Pohyb, neuroplasticita a funkce mozku (Neural Plast)",
            "https://pubmed.ncbi.nlm.nih.gov/33414823/"
          ]
        ]
      },
      "cirkadianni-sila": {
        "id": "cirkadianni-sila",
        "kind": "fakt",
        "topic": "Biorytmy",
        "claim": "Svalová síla a rychlost reakcí nejsou celý den stejné – u většiny lidí vrcholí pozdě odpoledne.",
        "body": [
          "Lidské tělo nepracuje od rána do večera se stejným výkonem, ale řídí se vnitřními biologickými hodinami. Měření síly, výbušnosti i koordinace ukazují, že u většiny lidí bývá fyzický výkon odpoledne a k večeru o několik procent vyšší než brzy ráno.",
          "Hlavní roli hraje přirozený denní průběh tělesné teploty. Kolem pozdního odpoledne bývá teplota tělesného jádra nejvyšší, což zrychluje vedení nervových vzruchů, snižuje tuhost svalů i kloubů a zlepšuje účinnost svalových enzymů.",
          "Zároveň ale platí, že tělo se umí pravidelné denní době tréninku částečně přizpůsobit. Biorytmus vysvětluje, proč se ranní rozjezd zdá těžší – ne proto, že by síla přes noc zmizela, ale protože se organismus teprve zahřívá."
        ],
        "sources": [
          [
            "PubMed – Hayes a kol.: Cirkadiánní rytmy a silový trénink (Chronobiol Int)",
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
          "Když lidé přemýšlejí o výdeji energie, většinou počítají jen plánovaný sport. Ve skutečnosti ale obrovskou část denního energetického výdeje tvoří takzvaný NEAT – veškerý běžný pohyb mimo cvičení, od stání a chůze přes úklid až po gestikulaci.",
          "Zatímco hodina cvičení zabere jen malý zlomek dne, drobné pohyby se sčítají po celých patnáct až šestnáct hodin bdění. Mezi člověkem, který většinu dne prosedí, a člověkem, který je celý den na nohou, může rozdíl činit stovky, někdy i přes tisíc kilokalorií denně.",
          "Tělo tak reaguje na celkový objem každodenního pohybu, ne jen na izolovanou návštěvu tělocvičny. Přirozená pohyblivost během dne je z pohledu metabolismu překvapivě silný faktor."
        ],
        "sources": [
          [
            "PubMed – Levine: Energetický výdej při běžném pohybu (NEAT)",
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
          "Zdravé srdce v klidu nebije s mechanickou přesností metronomu. Naopak, rozestupy mezi jednotlivými údery se plynule mění v rytmu dýchání, čemuž fyziologie říká respirační sinusová arytmie.",
          "Při nádechu se na chvíli utlumí brzdný vliv bloudivého nervu a tep mírně zrychlí, aby krev rychleji prošla okysličenými plícemi. Při výdechu se bloudivý nerv, hlavní dráha zklidňujícího parasympatiku, znovu naplno zapojí a srdeční frekvence znatelně klesne.",
          "Tato jemná souhra šetří srdci práci a zároveň propojuje dech s nervovým systémem. Výrazné kolísání tepu v rytmu dechu je přirozeným znakem pružného a zdravě reagujícího oběhu."
        ],
        "sources": [
          [
            "PubMed – Yasuma a Hayano: Respirační sinusová arytmie (Chest)",
            "https://pubmed.ncbi.nlm.nih.gov/14769752/"
          ],
          [
            "PubMed – Menuet a kol.: Respirační variabilita srdeční frekvence (Nat Rev Cardiol)",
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
          "Základní poměr těchto vláken je zčásti dán genetikou i funkcí konkrétního svalu – například svaly, které drží páteř, mají více vytrvalostních vláken než rychlé okohybné svaly. Výrazná část rychlých vláken je ale překvapivě tvárná a dokáže měnit svůj metabolický profil podle toho, jakou zátěž tělo dlouhodobě dostává.",
          "Díky této kombinaci zvládne stejná lidská noha jít celé hodiny do kopce i během zlomku sekundy uskočit před překážkou. Svalová soustava je uzpůsobená jako univerzální nástroj, ne jako jednoúčelový stroj."
        ],
        "sources": [
          [
            "NCBI StatPearls – Anatomie: kosterní sval",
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
          "Děje se tak proto, že dospělé jaterní buňky, hepatocyty, zůstávají v pohotovosti a po ztrátě tkáně se dokážou rychle znovu začít dělit. Proces je přesně řízený růstovými signály, takže játra přestanou růst ve chvíli, kdy dosáhnou velikosti odpovídající potřebám organismu.",
          "Právě tato biologická vlastnost umožňuje například dárcovství části jater od žijícího dárce. Jak dárcova zbývající část, tak transplantovaný štěp u příjemce se dokážou přestavět v plně funkční orgán."
        ],
        "sources": [
          [
            "PubMed – Michalopoulos a Bhushan: Regenerace jater (Nat Rev Gastroenterol Hepatol)",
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
          "V nejhlubší, zárodečné vrstvě pokožky se neustále dělí nové buňky zvané keratinocyty. Postupně jsou vytlačovány vzhůru, plní se pevnou bílkovinou keratinem, zplošťují se a na povrchu vytvoří odolnou ochrannou bariéru, ze které se nakonec nenápadně odloupnou.",
          "Tato tichá a stálá výměna chrání tělo před vysycháním, drobným odřením i mikroorganismy. Kůže tak funguje jako živý štít, který sám sebe bez přestání opravuje."
        ],
        "sources": [
          [
            "PubMed – Weinstein a kol.: Obnova buněk v normální pokožce (J Invest Dermatol)",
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
          "Mnoho spisovatelů, vědců i učitelů si všimlo, že nejlepší nápady často nepřicházejí u stolu, ale za chůze. Experimentální psychologie ukázala, že nejde jen o hezký zvyk – lidé při chůzi skutečně vymýšlejí znatelně více nových a neotřelých řešení než vsedě.",
          "Zajímavé je, že efekt se projevil i při chůzi na běžeckém pásu v uzavřené místnosti bez výhledu do přírody a přetrvával ještě krátce po zastavení. Rytmický pohyb zlepšuje prokrvení mozku, lehce uvolňuje soustředěnou pozornost a podporuje volnější propojování vzdálenějších souvislostí.",
          "U úloh s jedinou správnou odpovědí naproti tomu chůze takový rozdíl nedělala. Pohyb těla tak zjevně neprospívá jen plicím a svalům, ale otevírá i prostor pro tvořivé myšlení."
        ],
        "sources": [
          [
            "PubMed – Oppezzo a Schwartz: Chůze a tvořivé myšlení",
            "https://pubmed.ncbi.nlm.nih.gov/24749966/"
          ]
        ]
      },
      "uchop-kondice": {
        "id": "uchop-kondice",
        "kind": "fakt",
        "topic": "Síla",
        "claim": "Síla stisku ruky nevypovídá jen o předloktí – ve výzkumech spolehlivě odráží celkovou kondici těla.",
        "body": [
          "Jednoduché stisknutí siloměru v dlani vypadá jako malý lokální test, v medicíně a sportovních vědách ale patří k překvapivě přesným ukazatelům celkového tělesného stavu. Síla úchopu úzce souvisí s množstvím svalové hmoty, funkcí nervového systému i celkovou vitalitou.",
          "Důvodem není to, že by samotné svaly předloktí chránily srdce nebo kosti. Úchop je spíš citlivým zrcadlem toho, jak aktivně člověk své tělo používá, jak dobře funguje jeho nervosvalové řízení a jakou silovou rezervu si udržuje.",
          "Proto se jednoduché měření stisku dnes využívá napříč výzkumem stárnutí i rehabilitace. Ruka v něm funguje jako rychlé okénko do kondice celého pohybového aparátu."
        ],
        "sources": [
          [
            "PubMed – Bohannon: Síla stisku ruky jako ukazatel zdraví starších lidí (Clin Interv Aging)",
            "https://pubmed.ncbi.nlm.nih.gov/31631989/"
          ]
        ]
      },
      "sliny-traveni": {
        "id": "sliny-traveni",
        "kind": "fakt",
        "topic": "Trávení",
        "claim": "Trávení nezačíná v žaludku, ale už v ústech, kde enzym ve slinách rozkládá škrob.",
        "body": [
          "Když chvíli žvýkáte kousek nesladkého chleba, začne v ústech chutnat lehce nasládle. Není to klam – přímo na jazyku v tu chvíli probíhá první chemický krok trávení potravy.",
          "Lidské sliny totiž nejsou jen voda na zvlhčení sousta. Obsahují enzym slinnou amylázu, která okamžitě štěpí dlouhé řetězce škrobu na kratší cukry, zatímco zuby zvětšují povrch potravy, aby se k ní enzymy snáze dostaly.",
          "Sliny zároveň chrání zubní sklovinu před kyselinami, pomáhají rozpouštět látky pro chuťové pohárky a obalují sousto hlenem, aby se dalo bezpečně spolknout. Už samotná ústa tak pracují jako promyšlená chemická laboratoř."
        ],
        "sources": [
          [
            "PubMed – Dawes a kol.: Funkce lidských slin (Arch Oral Biol)",
            "https://pubmed.ncbi.nlm.nih.gov/25841068/"
          ],
          [
            "PubMed – Boehlke a kol.: Slinná amyláza (Arch Oral Biol)",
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
          "Trávicí trubice není jen pasivní potrubí, kterým prochází jídlo. Po celé délce jícnu, žaludku a střev je rozprostřena složitá enterická nervová soustava, která obsahuje stovky milionů neuronů – zhruba tolik, kolik jich má celá mícha.",
          "Tato nervová síť sama vyhodnocuje složení a objem potravy, řídí rytmické vlny stahů střevní stěny, vylučování trávicích šťáv i místní prokrvení. Proto jí fyziologové často přezdívají druhý mozek.",
          "S hlavním mozkem je přitom obousměrně propojená přes bloudivý nerv a chemické signály. Právě tato hustá komunikace vysvětluje, proč se stres, napětí nebo radost tak bezprostředně ozývají v břiše."
        ],
        "sources": [
          [
            "PubMed – Cryan a kol.: Osa mikrobiom–střevo–mozek (Physiol Rev)",
            "https://pubmed.ncbi.nlm.nih.gov/31460832/"
          ]
        ]
      },
      "plice-plocha": {
        "id": "plice-plocha",
        "kind": "fakt",
        "topic": "Dech",
        "claim": "Kdyby se všechny plicní sklípky rozprostřely, pokryly by plochu velkého bytu.",
        "body": [
          "Plíce se pohodlně vejdou do hrudního koše, přesto v sobě ukrývají obrovský pracovní povrch. V dospělých plicích jsou stovky milionů drobných plicních sklípků neboli alveolů, jejichž celková plocha dosahuje zhruba sedmdesáti metrů čtverečních.",
          "Každý sklípek má stěnu tenčí než setina tloušťky lidského vlasu a je hustě obalený sítí jemných krevních vlásečnic. Díky této kombinaci obrovské plochy a minimální vzdálenosti dokáže kyslík přejít ze vzduchu do krve a oxid uhličitý zpět během zlomku sekundy.",
          "Právě tato důmyslná prostorová úspora umožňuje, aby tělo při náročném běhu vyměnilo za minutu mnohonásobně více plynů než v klidu."
        ],
        "sources": [
          [
            "NCBI StatPearls – Fyziologie: plicní ventilace a perfuze",
            "https://pubmed.ncbi.nlm.nih.gov/30969729/"
          ],
          [
            "PubMed – Schittny: Vývoj plic (Cell Tissue Res)",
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
          "Svalový třes v mrazu působí jako nepříjemná ztráta kontroly, ve skutečnosti jde ale o velmi účinný nouzový ohřívač. Jakmile chladové receptory v kůži a centrum termoregulace v mozku zjistí, že tělesné jádro ztrácí teplo, spustí rychlé mimovolní stahy kosterních svalů.",
          "Protože se přitom stahují protichůdné svalové skupiny proti sobě, nevzniká žádná užitečná mechanická práce a téměř sto procent spotřebované chemické energie se přemění přímo v teplo. Intenzivní třes dokáže klidovou tvorbu tepla zvýšit i několikanásobně.",
          "Svaly tak neslouží jen k chůzi a zvedání břemen, ale i jako záložní topný systém, který chrání životně důležité orgány před podchlazením."
        ],
        "sources": [
          [
            "PubMed – Castellani a Young: Fyziologické reakce člověka na chlad (Auton Neurosci)",
            "https://pubmed.ncbi.nlm.nih.gov/26924539/"
          ]
        ]
      },
      "voda-zizen": {
        "id": "voda-zizen",
        "kind": "mytus",
        "topic": "Hydratace",
        "claim": "Žízeň není známkou, že je na pití pozdě – je to přesný a včasný signál zdravého těla.",
        "body": [
          "Často se opakuje, že když člověk ucítí žízeň, je už dávno dehydratovaný. Fyziologie ale ukazuje, že u zdravého dospělého člověka funguje pocit žízně jako citlivě nastavený senzor, který se ozve včas, a ne až v krizové situaci.",
          "V hypotalamu mozku hlídají koncentraci rozpuštěných látek v krvi speciální osmoreceptory. Už její nepatrné zvýšení, řádově o jedno až dvě procenta, vyvolá pocit žízně a zároveň dá ledvinám signál šetřit vodou.",
          "Tělo si tak samo a spolehlivě hlídá vodní rovnováhu během běžného dne i při mírném pohybu. Výjimkou bývají spíš malé děti, velmi staří lidé nebo extrémně dlouhá zátěž v horku, kdy může být vnímání žízně otupené."
        ],
        "sources": [
          [
            "NCBI StatPearls – Fyziologie: osmoreceptory",
            "https://pubmed.ncbi.nlm.nih.gov/32491442/"
          ],
          [
            "PubMed – Stricker a Sved: Žízeň (Nutrition)",
            "https://pubmed.ncbi.nlm.nih.gov/11054586/"
          ]
        ]
      },
      "svaly-tuk-premena": {
        "id": "svaly-tuk-premena",
        "kind": "mytus",
        "topic": "Tělo",
        "claim": "Svaly se po skončení tréninku nikdy nemění v tuk – jde o dvě zcela odlišné tkáně.",
        "body": [
          "Mezi sportovci i laiky přežívá představa, že když člověk přestane pravidelně trénovat, vybudované svaly se mu časem přemění v tuk. Biologicky je něco takového nemožné, stejně jako se kost nemůže proměnit v kůži.",
          "Svalová vlákna a tukové buňky mají zcela odlišnou stavbu, původ i úkol. Když zmizí tréninkový podnět, svalová vlákna se postupně zmenší – nastává svalová atrofie – a pokud si člověk při nižším výdeji ponechá stejný příjem jídla, tělo začne ukládat přebytečnou energii do tukové tkáně.",
          "Klamný dojem přeměny vzniká jen proto, že oba děje probíhají souběžně. Ve skutečnosti ubývá jedna tkáň a přibývá druhá, ale žádná svalová buňka se v tuk nikdy nepromění."
        ],
        "sources": [
          [
            "NCBI StatPearls – Anatomie: kosterní sval",
            "https://pubmed.ncbi.nlm.nih.gov/30725921/"
          ],
          [
            "PubMed – Rahmati a kol.: Stálost buněčných jader a svalová paměť",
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
          "Po těžkém výběhu nebo posilování si mnoho lidí poctivě protáhne nohy v naději, že je druhý den nebudou bolet svaly. Rozsáhlé přehledy kontrolovaných studií ale opakovaně ukázaly, že statické protahování před zátěží ani po ní opožděnou svalovou bolest prakticky nezmírní.",
          "Svalovice totiž nevzniká zkrácením nebo zatuhnutím svalu, které by šlo tahem napravit. Je výsledkem drobných mikroskopických poškození svalových vláken a následné přirozené zánětlivé a opravné reakce, která vrcholí jeden až dva dny po nezvyklé zátěži.",
          "Protahování může být příjemné pro uvolnění a dlouhodobě rozvíjí rozsah pohybu, jako pojistka proti svalovici ale nefunguje. Nejlépe svaly před svalovicí chrání postupné zvykání na nový typ zátěže."
        ],
        "sources": [
          [
            "Cochrane – Herbert a kol.: Protahování a prevence svalovice",
            "https://pubmed.ncbi.nlm.nih.gov/21735398/"
          ]
        ]
      },
      "kosti-voda": {
        "id": "kosti-voda",
        "kind": "mytus",
        "topic": "Kosti",
        "claim": "Kosti nejsou suchý kámen – živou kostní tkáň tvoří zhruba z pětiny až třetiny voda.",
        "body": [
          "Když si lidé představí kost, vybaví se jim suchý bílý exponát ze školní vitríny. Živá kost uvnitř lidského těla je ale výrazně jiný materiál – kromě minerálů a pružných kolagenních vláken tvoří přibližně dvacet až třicet procent jejího objemu voda.",
          "Voda v kostech není jen pasivní výplň, ale důležitý konstrukční prvek. Obklopuje kolagen i minerální krystaly, umožňuje přenos živin k živým kostním buňkám a dodává kosti houževnatost, díky níž dokáže pohlcovat rázy, aniž by praskla.",
          "Jakmile kost ztratí vodu, jak se děje u vysušených preparátů a zčásti i s věkem, stává se výrazně křehčí. Právě spojení tvrdého minerálu, pružného kolagenu a vody dělá z lidské kostry tak odolný kompozitní materiál."
        ],
        "sources": [
          [
            "PubMed – Surowiec a kol.: Hodnocení kvality kosti bez rentgenu (Curr Osteoporos Rep)",
            "https://pubmed.ncbi.nlm.nih.gov/38227178/"
          ],
          [
            "PubMed – Willett a kol.: Kolagen a houževnatost kosti (Bone)",
            "https://pubmed.ncbi.nlm.nih.gov/30394355/"
          ]
        ]
      },
      "hmat-prsty": {
        "id": "hmat-prsty",
        "kind": "fakt",
        "topic": "Smysly",
        "claim": "Bříška prstů patří k nejcitlivějším místům těla – rozliší i nerovnost tenčí než lidský vlas.",
        "body": [
          "Lidský hmat v konečcích prstů má rozlišení, které předčí většinu běžných představ. V experimentech dokázali lidé pouhým přejetím prstu rozpoznat mikroskopické vlnky na hladkém povrchu vysoké jen desítky nanometrů, tedy tisíckrát tenčí než lidský vlas.",
          "Za tuto jemnost mohou tisíce specializovaných mechanoreceptorů nahromaděných v kůži prstů a také samotné papilární linie otisků prstů. Když bříško klouže po povrchu, drobné rýhy zesilují vznikající vibrace právě na frekvencích, na které jsou nervová zakončení nejcitlivější.",
          "Proto dokážeme poslepu najít správný klíč v kapse, odhadnout kvalitu látky nebo jemně dávkovat sílu při držení křehkého předmětu. Prsty nejsou jen nástrojem k uchopení, ale i mimořádně přesným měřicím přístrojem."
        ],
        "sources": [
          [
            "PubMed – Skedung a kol.: Hranice hmatového vnímání (Sci Rep)",
            "https://pubmed.ncbi.nlm.nih.gov/24030568/"
          ],
          [
            "PubMed – Nakatani a kol.: Merkelovy buňky a hmat (Pflugers Arch)",
            "https://pubmed.ncbi.nlm.nih.gov/25053537/"
          ]
        ]
      },
      "mitochondrie-svaly": {
        "id": "mitochondrie-svaly",
        "kind": "fakt",
        "topic": "Energie",
        "claim": "Pravidelný pohyb zvyšuje ve svalech počet mitochondrií, buněčných elektráren, které vyrábějí energii.",
        "body": [
          "Každá svalová buňka obsahuje drobné organely zvané mitochondrie, které pomocí kyslíku přeměňují živiny na využitelnou buněčnou energii. Právě na jejich množství a výkonnosti závisí, jak dlouho sval vydrží pracovat, aniž by se rychle unavil.",
          "Pravidelný vytrvalostní i intervalový pohyb spouští v buňkách řídicí dráhu kolem bílkoviny PGC-1α, která dává povel k tvorbě nových mitochondrií a propojuje je do hustší sítě. Už po několika týdnech tréninku tak dokážou svaly zpracovat výrazně více kyslíku.",
          "Díky této přestavbě se tělo při stejném tempu méně zadýchává, šetří zásoby cukru a rychleji se zotavuje mezi výkony. Vytrvalost se tak neodehrává jen v plicích, ale hluboko uvnitř každé svalové buňky."
        ],
        "sources": [
          [
            "PubMed – Abrego-Guandique a kol.: Pohyb a tvorba mitochondrií ve svalu (Biomol Concepts)",
            "https://pubmed.ncbi.nlm.nih.gov/40459444/"
          ],
          [
            "PubMed – Halling a Pilegaard: PGC-1α a funkce mitochondrií",
            "https://pubmed.ncbi.nlm.nih.gov/32516539/"
          ]
        ]
      },
      "slachy-jadro": {
        "id": "slachy-jadro",
        "kind": "fakt",
        "topic": "Šlachy",
        "claim": "Jádro Achillovy šlachy vzniká během růstu a v dospělosti se už téměř neobměňuje.",
        "body": [
          "Achillova šlacha přenáší sílu z lýtkových svalů na patní kost a při každém odrazu snáší obrovské zatížení. Přesto je její vnitřní jádro překvapivě stálé – mnohem stálejší než sval, ke kterému patří.",
          "Vědci toho využili díky uhlíku 14, jehož množství v ovzduší prudce vzrostlo při jaderných zkouškách v letech 1955–1963 a od té doby zase klesá. V jádře Achillovy šlachy dospělých zůstalo tolik tohoto uhlíku, kolik ho bylo v ovzduší v jejich prvních zhruba sedmnácti letech. Jádro šlachy se tedy vytvořilo během růstu a potom se už v podstatě neobnovovalo. Svalová tkáň se naproti tomu obměňovala průběžně.",
          "Tím se dá vysvětlit, proč se poraněné šlachy hojí tak pomalu a proč potíže se šlachami bývají vleklé. Šlacha je z velké části tkáň, kterou si tělo vybudovalo v mládí, a proto jí prospívá dlouhodobá, postupně stupňovaná zátěž."
        ],
        "sources": [
          [
            "PubMed – Heinemeier a kol.: Jádro dospělé Achillovy šlachy se téměř neobnovuje (FASEB J)",
            "https://pubmed.ncbi.nlm.nih.gov/23401563/"
          ],
          [
            "PubMed – Magnusson a Kjaer: Jak šlacha reaguje na zátěž, stárnutí a zranění (J Physiol)",
            "https://pubmed.ncbi.nlm.nih.gov/29920664/"
          ]
        ]
      },
      "dech-co2": {
        "id": "dech-co2",
        "kind": "mytus",
        "topic": "Dech",
        "claim": "Klidné dýchání neřídí hlavně nedostatek kyslíku, ale hladina oxidu uhličitého v krvi.",
        "body": [
          "Snadno se nabízí představa, že se nadechujeme proto, že tělo potřebuje kyslík. Při běžném, klidném dýchání je ale hlavním řídicím signálem oxid uhličitý, který vzniká v buňkách jako odpad látkové výměny.",
          "Oxid uhličitý mění kyselost krve a mozkomíšního moku. Tuto změnu zachycují centrální chemoreceptory v mozkovém kmeni, například v retrotrapezoidním jádru, a spolu s periferními chemoreceptory v cévách upravují rytmus a hloubku dechu. Když oxidu uhličitého přibude, dýchání zesílí a přebytek se vydýchá, takže se jeho hladina i kyselost krve rychle vrátí do rovnováhy.",
          "Dýchání tak funguje jako jemný regulátor vnitřního prostředí. Kyslíku má krev za běžných okolností dostatek, a proto o tom, jak usilovně dýcháme, rozhoduje především to, kolik oxidu uhličitého je potřeba z těla odvést."
        ],
        "sources": [
          [
            "PubMed – Guyenet a Bayliss: Nervové řízení dýchání a rovnováha oxidu uhličitého (Neuron)",
            "https://pubmed.ncbi.nlm.nih.gov/26335642/"
          ],
          [
            "NCBI StatPearls – Fyziologie: dechový pohon",
            "https://pubmed.ncbi.nlm.nih.gov/29494021/"
          ]
        ]
      },
      "chrupavka-bez-cev": {
        "id": "chrupavka-bez-cev",
        "kind": "fakt",
        "topic": "Klouby",
        "claim": "Kloubní chrupavka nemá žádné cévy a živiny získává z kloubní tekutiny.",
        "body": [
          "Kloubní chrupavka pokrývá konce kostí v kloubu jako hladká, pružná vrstva. Je zvláštní tím, že do ní nevedou žádné cévy, a přesto v ní žijí buňky, které ji udržují a opravují.",
          "Živiny se k těmto buňkám dostávají hlavně difuzí z kloubní tekutiny, která chrupavku omývá. Při pohybu se chrupavka střídavě stlačuje a uvolňuje a tekutina se v ní pohybuje. U malých molekul, jako je glukóza a kyslík, probíhá výměna převážně samotnou difuzí, u větších látek ji střídavé zatěžování zrychluje.",
          "Chrupavka je tak závislá na pohybu kloubu. Pravidelné střídání zatížení a odlehčení při chůzi, běhu nebo cvičení pomáhá udržovat prostředí, ze kterého chrupavka žije."
        ],
        "sources": [
          [
            "PubMed – O’Hara, Urban a Maroudas: Vliv střídavého zatěžování na výživu kloubní chrupavky (Ann Rheum Dis)",
            "https://pubmed.ncbi.nlm.nih.gov/2383080/"
          ]
        ]
      },
      "protazeni-vykon": {
        "id": "protazeni-vykon",
        "kind": "fakt",
        "topic": "Protahování",
        "claim": "Dlouhé statické protažení těsně před výkonem může na chvíli snížit sílu a výbušnost.",
        "body": [
          "Statické protažení znamená, že sval natáhneme do krajní polohy a chvíli v ní vydržíme. Mnoho lidí ho zařazuje těsně před výkon v domnění, že tím sval připraví na zátěž.",
          "Přehledové práce ale ukazují, že záleží na délce protažení. Krátké statické protažení, do jedné minuty na svalovou skupinu, sílu a výbušnost sníží jen nepatrně, zhruba o jedno až dvě procenta. Pokud však protažení trvá déle než minutu, pokles bývá zřetelnější, přibližně o čtyři až sedm procent. Sval je po dlouhém protažení na chvíli méně schopný vyvinout prudkou sílu.",
          "Když po protažení následuje běžné rozcvičení s pohybem, tento vliv se většinou ztratí. Dynamické protažení s plynulými pohyby naopak výkon mírně zlepšuje. Rozhoduje tedy nejen to, zda se protahujeme, ale i jak dlouho a co následuje potom."
        ],
        "sources": [
          [
            "PubMed – Behm a kol.: Okamžité účinky protahování na výkon (Appl Physiol Nutr Metab)",
            "https://pubmed.ncbi.nlm.nih.gov/26642915/"
          ],
          [
            "PubMed – Chaabene a kol.: Okamžité účinky statického protahování na sílu a výbušnost (Front Physiol)",
            "https://pubmed.ncbi.nlm.nih.gov/31849713/"
          ]
        ]
      },
      "opakovany-ucinek": {
        "id": "opakovany-ucinek",
        "kind": "fakt",
        "topic": "Svaly",
        "claim": "Stejná nezvyklá zátěž bolí podruhé méně, protože sval se už po prvním setkání s ní přizpůsobí.",
        "body": [
          "Když člověk poprvé po dlouhé době běží z kopce nebo dělá nezvyklé dřepy, o den či dva později se často dostaví svalovice. Pokud stejnou činnost brzy zopakuje, bolest bývá výrazně menší.",
          "Tomuto jevu se říká efekt opakované zátěže. Už jediná dávka cvičení, při kterém se sval napíná a zároveň prodlužuje, chrání před poškozením při dalším stejném cvičení. Na ochraně se podílejí změny ve stavbě svalových vláken, například přidání dalších sarkomer, tedy základních stažlivých jednotek, a také jiná zánětlivá odpověď.",
          "Sval se tak na nezvyklou práci připraví velmi rychle. První setkání s novou zátěží bývá nejnepříjemnější, další už tělo zvládá s menším poškozením."
        ],
        "sources": [
          [
            "PubMed – McHugh: Efekt opakované zátěže a ochrana před poškozením svalu (Scand J Med Sci Sports)",
            "https://pubmed.ncbi.nlm.nih.gov/12641640/"
          ]
        ]
      },
      "lytkova-pumpa": {
        "id": "lytkova-pumpa",
        "kind": "fakt",
        "topic": "Cévy",
        "claim": "Lýtka při chůzi fungují jako pumpa, která tlačí krev z nohou zpět k srdci.",
        "body": [
          "Krev se z nohou musí vracet k srdci směrem vzhůru, proti gravitaci. Samotný tlak, který vytváří srdce, by na to při stání a chůzi nestačil tak snadno.",
          "Pomáhají lýtkové svaly. Když se při kroku stáhnou, stlačí hluboké žíly v lýtku a vytlačí z nich krev vzhůru. Zpětnému toku brání žilní chlopně, které fungují jako jednosměrné ventily. Když sval povolí, žíly se znovu naplní a při dalším kroku se vše opakuje.",
          "Proto se chůzi někdy říká, že roztáčí druhé srdce v nohách. Každý krok pomáhá vrátit krev z dolních končetin, zatímco dlouhé nehybné stání tuto pumpu nechává v klidu."
        ],
        "sources": [
          [
            "PubMed – Recek: Činnost lýtkové pumpy a žilní oběh dolní končetiny (Int J Angiol)",
            "https://pubmed.ncbi.nlm.nih.gov/24436580/"
          ],
          [
            "PubMed – Miller a kol.: Svalová a dechová pumpa a návrat krve z dolní končetiny (J Physiol)",
            "https://pubmed.ncbi.nlm.nih.gov/15649978/"
          ]
        ]
      },
      "hnedy-tuk": {
        "id": "hnedy-tuk",
        "kind": "fakt",
        "topic": "Termoregulace",
        "claim": "I dospělý člověk má hnědý tuk, který se v chladu aktivuje a vyrábí teplo.",
        "body": [
          "Kromě běžného bílého tuku, který ukládá energii, má tělo i tuk hnědý. Jeho buňky obsahují mnoho mitochondrií a bílkovinu UCP1, díky níž dokážou energii přeměňovat přímo na teplo.",
          "Dlouho se předpokládalo, že hnědý tuk má význam jen u novorozenců. Snímky pozitronovou emisní tomografií ale ukázaly jeho ložiska i u dospělých, hlavně v oblasti krku a nad klíčními kostmi. Při mírném chladu se tato ložiska aktivují a začnou spotřebovávat energii na tvorbu tepla.",
          "Zahřívání těla tedy nestojí jen na třesu svalů. Hnědý tuk přidává teplo bez pohybu, i když je ho u dospělého člověka jen malé množství."
        ],
        "sources": [
          [
            "PubMed – van Marken Lichtenbelt a kol.: Chladem aktivovaný hnědý tuk u zdravých mužů (N Engl J Med)",
            "https://pubmed.ncbi.nlm.nih.gov/19357405/"
          ],
          [
            "PubMed – Cypess a kol.: Hnědý tuk u dospělých lidí (N Engl J Med)",
            "https://pubmed.ncbi.nlm.nih.gov/19357406/"
          ]
        ]
      },
      "rem-atonie": {
        "id": "rem-atonie",
        "kind": "fakt",
        "topic": "Spánek",
        "claim": "Ve fázi spánku, kdy se zdají nejživější sny, jsou kosterní svaly ochromené.",
        "body": [
          "Během noci se střídají klidnější fáze spánku a fáze REM, pojmenovaná podle rychlých pohybů očí. Právě v této fázi se nejčastěji zdají živé, dějové sny.",
          "Mozek přitom aktivně vypíná napětí kosterních svalů. Tomuto stavu se říká svalová atonie a řídí ho okruhy v mozkovém kmeni. Svaly končetin a trupu tak zůstávají ochablé, zatímco mozek je velmi aktivní a oči se pod víčky rychle pohybují.",
          "Díky tomu tělo během snění zůstává v klidu, i když se ve snu utíká nebo bojuje. Když tento mechanismus selže, může člověk své sny pohybově prožívat. Za běžných okolností ale ochromení svalů drží spící tělo v bezpečí."
        ],
        "sources": [
          [
            "PubMed – Vetrivelan a Bandaru: Nervové řízení REM spánku a svalové atonie (Curr Neurol Neurosci Rep)",
            "https://pubmed.ncbi.nlm.nih.gov/38060134/"
          ],
          [
            "NCBI StatPearls – Fyziologie: fáze spánku",
            "https://pubmed.ncbi.nlm.nih.gov/30252388/"
          ]
        ]
      },
      "kofein-vecer": {
        "id": "kofein-vecer",
        "kind": "fakt",
        "topic": "Kofein",
        "claim": "Kofein může narušit spánek, i když si ho dáte šest hodin před ulehnutím.",
        "body": [
          "Kofein zahání ospalost tím, že v mozku blokuje adenosin, látku, která se během dne hromadí a zvyšuje potřebu spánku. Jeho účinek ale odeznívá pomalu, a proto může zasahovat do noci i tehdy, když už ho člověk nevnímá.",
          "V jedné studii dostali dospělí 400 miligramů kofeinu buď těsně před spaním, nebo tři či šest hodin před ulehnutím. Ve všech třech případech byl spánek narušený víc než po placebu. I dávka užitá šest hodin předem zkrátila celkovou dobu spánku natolik, že to autoři považovali za významné.",
          "Káva nebo energetický nápoj pozdě odpoledne tak může ovlivnit noc, aniž by si to člověk spojil s kofeinem. Čím blíž k ulehnutí kofein přijde, tím snáz spánek zkrátí a rozruší."
        ],
        "sources": [
          [
            "PubMed – Drake a kol.: Vliv kofeinu užitého 0, 3 nebo 6 hodin před spaním (J Clin Sleep Med)",
            "https://pubmed.ncbi.nlm.nih.gov/24235903/"
          ]
        ]
      },
      "ploche-nohy": {
        "id": "ploche-nohy",
        "kind": "mytus",
        "topic": "Chodidla",
        "claim": "Plochá noha u malých dětí je většinou běžná fáze vývoje, ne nemoc.",
        "body": [
          "Rodiče se někdy leknou, když má malé dítě ploché chodidlo bez viditelné klenby. U kojenců a malých dětí je to ale velmi časté, protože chodidlo má víc tukového polštáře a vazy jsou volnější.",
          "Ve většině případů jde o takzvanou flexibilní plochou nohu: klenba se objeví, když dítě stojí na špičkách nebo nohu odlehčí. Taková noha bývá nebolestivá a nijak neomezuje pohyb a s růstem se klenba u většiny dětí postupně vytvoří. Jiná situace nastává, když je noha bolestivá nebo ztuhlá, protože to může ukazovat na jiný problém.",
          "Samotný pohled na nízkou klenbu u malého dítěte tedy ještě neznamená vadu. Odborné přehledy uvádějí, že dítě s pružnou plochou nohou bez bolesti stačí sledovat."
        ],
        "sources": [
          [
            "PubMed – Carr, Yang a Lather: Dětská plochá noha – přehled současných poznatků (Pediatrics)",
            "https://pubmed.ncbi.nlm.nih.gov/26908688/"
          ],
          [
            "NCBI StatPearls – Poruchy postavení dětského chodidla",
            "https://pubmed.ncbi.nlm.nih.gov/37276311/"
          ]
        ]
      },
      "svich-pazi": {
        "id": "svich-pazi",
        "kind": "fakt",
        "topic": "Biomechanika",
        "claim": "Švih paží dokáže výskok z místa výrazně zvýšit.",
        "body": [
          "Při výskoku z podřepu nepracují jen nohy. Když se paže současně švihnou vzhůru, přidají celému tělu hybnost směrem nahoru.",
          "U elitních volejbalistů byl výskok se švihem paží v průměru o 38 procent vyšší než stejný výskok s pažemi u těla. Švih zkrátil fázi, ve které tělo brzdí pohyb dolů, a pomohl vytvořit větší sílu při odrazu.",
          "Výskok je proto pohyb celého těla. Paže nejsou jen doprovod, ale aktivní pomocník, který dokáže poslat těžiště výš."
        ],
        "sources": [
          [
            "PubMed – Vaverka a kol.: Vliv švihu paží na výskok u elitních volejbalistů (J Hum Kinet)",
            "https://pubmed.ncbi.nlm.nih.gov/28149409/"
          ]
        ]
      },
      "zada-klid": {
        "id": "zada-klid",
        "kind": "mytus",
        "topic": "Záda",
        "claim": "Při běžné akutní bolesti zad je lepší zůstat přiměřeně v pohybu než ležet v posteli.",
        "body": [
          "Když záda náhle zabolí, působí jako nejpřirozenější řešení ulehnout a nehýbat se. Dřív se klid na lůžku při bolesti zad skutečně často předepisoval.",
          "Souhrn randomizovaných studií v databázi Cochrane porovnal radu zůstat aktivní s radou ležet v posteli. U lidí s akutní bolestí zad vedla aktivita k o něco menší bolesti a o něco lepší schopnosti zvládat běžné činnosti než klid na lůžku.",
          "Běžná akutní bolest zad tedy neznamená, že páteř potřebuje nehybnost. Šetrný pohyb v rozsahu, který člověk zvládne, vychází lépe než několikadenní ležení."
        ],
        "sources": [
          [
            "Cochrane – Dahm a kol.: Klid na lůžku, nebo aktivita při akutní bolesti zad (Cochrane Database Syst Rev)",
            "https://pubmed.ncbi.nlm.nih.gov/20556780/"
          ]
        ]
      },
      "bolest-zazitek": {
        "id": "bolest-zazitek",
        "kind": "fakt",
        "topic": "Bolest",
        "claim": "Bolest není přesný otisk poškození tkáně, ale nepříjemný zážitek, na kterém se podílejí smysly i emoce.",
        "body": [
          "Bolest si často představujeme jako měřidlo, které ukazuje, jak moc je tělo poškozené. Ve skutečnosti je vztah mezi bolestí a poškozením mnohem volnější.",
          "Mezinárodní asociace pro studium bolesti definuje bolest jako nepříjemný smyslový a emoční zážitek, který souvisí se skutečným nebo možným poškozením tkáně nebo se mu podobá. Bolest je tedy vždy osobní zkušenost. Vzniká v nervovém systému, který kromě signálů z těla zohledňuje i emoce, očekávání a okolnosti.",
          "Proto může bolet i místo, kde není velké poškození, a naopak vážné zranění může být v zápalu hry chvíli téměř necítit. Bolest je skutečná a důležitá, ale nedá se číst jako přesný údaj o škodě v tkáni."
        ],
        "sources": [
          [
            "PubMed – Raja a kol.: Revidovaná definice bolesti Mezinárodní asociace pro studium bolesti (Pain)",
            "https://pubmed.ncbi.nlm.nih.gov/32694387/"
          ]
        ]
      },
      "krece-svalu": {
        "id": "krece-svalu",
        "kind": "mytus",
        "topic": "Křeče",
        "claim": "Svalová křeč při sportu nevzniká jen z nedostatku tekutin nebo minerálů.",
        "body": [
          "Když sportovce v závěru závodu chytne bolestivá křeč do lýtka, obvyklé vysvětlení zní, že málo pil nebo se potem připravil o minerály. Toto vysvětlení je velmi rozšířené, ale důkazy pro něj jsou slabé.",
          "Přehledová práce v British Journal of Sports Medicine ukázala, že teorie dehydratace a ztráty elektrolytů stojí hlavně na ojedinělých pozorováních a malých souborech případů. Výsledky čtyř prospektivních studií, které sportovce sledovaly předem, tyto teorie nepodpořily. Lépe odpovídá představa změněného nervového řízení: unavený sval dostává z nervů víc podnětů ke stažení a méně signálů k uvolnění.",
          "Křeč proto není spolehlivý důkaz, že člověk málo pil. Často souvisí s únavou svalu a s tím, jak ho při velké zátěži řídí nervová soustava."
        ],
        "sources": [
          [
            "PubMed – Schwellnus: Příčina svalových křečí při sportu – nervové řízení, dehydratace, nebo ztráta elektrolytů? (Br J Sports Med)",
            "https://pubmed.ncbi.nlm.nih.gov/18981039/"
          ],
          [
            "NCBI StatPearls – Svalové křeče",
            "https://pubmed.ncbi.nlm.nih.gov/29763070/"
          ]
        ]
      },
      "tenis-kost": {
        "id": "tenis-kost",
        "kind": "fakt",
        "topic": "Kosti",
        "claim": "Hrací paže tenistů má výrazně mohutnější kost než paže druhá.",
        "body": [
          "Kost se přestavuje podle toho, jak je zatěžovaná, a to hlavně tam, kde zátěž působí. Tenis je krásný příklad, protože jedna paže při úderech pracuje mnohem víc než druhá.",
          "U bývalých finských tenistů na národní úrovni měla hrací paže o 14 až 27 procent víc kostní hmoty než paže druhá. Kost byla širší a měla silnější stěnu, zatímco hustota samotné kostní tkáně se mezi pažemi nelišila. Kost tedy zesílila hlavně tím, že narostla do šířky.",
          "Zátěž tak působí na kost místně. Paže, která roky opakovaně nese údery, si vybuduje mohutnější a pevnější kost než paže, která jen doprovází pohyb."
        ],
        "sources": [
          [
            "PubMed – Haapasalo a kol.: Kost hrací paže tenistů roste do šířky (Bone)",
            "https://pubmed.ncbi.nlm.nih.gov/10962345/"
          ]
        ]
      },
      "velikostni-princip": {
        "id": "velikostni-princip",
        "kind": "fakt",
        "topic": "Nervy",
        "claim": "Sval zapojuje své motorické jednotky postupně, od nejmenších k největším.",
        "body": [
          "Motorická jednotka je jeden motoneuron v míše spolu se svalovými vlákny, která ovládá. Malé motorické jednotky mají menší motoneurony a ovládají méně vláken, velké jednotky jich ovládají mnohem víc.",
          "Když sval potřebuje sílu, nezapojí všechny jednotky najednou. Platí takzvaný Hennemanův princip velikosti: nejdřív se aktivují malé jednotky, které pracují přesně a vydrží dlouho. Teprve když je potřeba větší síla, přidávají se postupně větší a silnější jednotky.",
          "Díky tomuto pořadí umí sval dávkovat sílu velmi jemně. Jinak zapojí svaly, když zvedáme tužku, a jinak, když zvedáme plnou bednu."
        ],
        "sources": [
          [
            "PubMed – Gordon a kol.: Stálost principu velikosti při zapojování motorických jednotek (Can J Physiol Pharmacol)",
            "https://pubmed.ncbi.nlm.nih.gov/15523522/"
          ]
        ]
      },
      "nervova-sila": {
        "id": "nervova-sila",
        "kind": "fakt",
        "topic": "Síla",
        "claim": "V prvních týdnech posilování roste síla hlavně díky tomu, že se nervový systém naučí sval lépe zapojit.",
        "body": [
          "Kdo začne posilovat, často už po pár týdnech zvedne víc, i když svaly ještě viditelně nenarostly. Přírůstek síly totiž zpočátku nevzniká hlavně růstem svalu.",
          "V osmitydenním silovém tréninku připadla větší část počátečního nárůstu síly na nervové faktory. Nervový systém se naučil zapojit víc motorických jednotek, vysílat povely rychleji a lépe sladit spolupráci svalů. Teprve po třech až pěti týdnech začal převažovat podíl hypertrofie, tedy skutečného růstu svalových vláken.",
          "První pokroky při posilování jsou proto z velké části otázkou učení a koordinace. Síla roste i tehdy, když se na svalu ještě nic nezměnilo."
        ],
        "sources": [
          [
            "PubMed – Moritani a deVries: Nervové faktory a hypertrofie v průběhu nárůstu síly (Am J Phys Med)",
            "https://pubmed.ncbi.nlm.nih.gov/453338/"
          ]
        ]
      },
      "titin-pruzina": {
        "id": "titin-pruzina",
        "kind": "fakt",
        "topic": "Svaly",
        "claim": "Uvnitř svalového vlákna je obří bílkovina titin, která funguje jako pružina.",
        "body": [
          "Sval se stahuje díky dvěma bílkovinám, aktinu a myosinu, které se po sobě posouvají. Mezi nimi je ale ještě třetí, méně známá složka – titin, největší bílkovina v lidském těle.",
          "Titin spojuje tenká a tlustá vlákna sarkomery, základní stažlivé jednotky svalu. Funguje jako molekulární pružina: dává svalu pasivní napětí a pružnost, takže se protažené vlákno vrací zpět. Zároveň pomáhá řídit, jak sval vyvíjí sílu při různé délce.",
          "Pružnost pohybu tedy nevzniká jen ve šlachách. Část pružení je uložená přímo uvnitř každého svalového vlákna."
        ],
        "sources": [
          [
            "PubMed – Linke: Titin a jeho funkce v pasivním i aktivním svalu (Annu Rev Physiol)",
            "https://pubmed.ncbi.nlm.nih.gov/29131758/"
          ]
        ]
      },
      "anticipace-postoje": {
        "id": "anticipace-postoje",
        "kind": "fakt",
        "topic": "Rovnováha",
        "claim": "Ještě než pohneme rukou, tělo si předem zpevní postoj.",
        "body": [
          "Když zvedneme ruku nebo sáhneme po těžké tašce, změní se rozložení sil v těle. Kdyby postoj zůstal stejný, vlastní pohyb by nás mohl vychýlit z rovnováhy.",
          "Nervový systém proto spouští takzvané anticipační posturální úpravy. Svaly trupu a nohou se aktivují o zlomek sekundy dřív než svaly, které provedou samotný pohyb, a předem vyrovnají síly, které teprve přijdou. Mozek tak pohyb předvídá a připraví na něj celé tělo.",
          "Rovnováha tedy není jen opravování zakolísání. Velká část stability vzniká předem, díky přípravě, kterou si ani neuvědomujeme."
        ],
        "sources": [
          [
            "PubMed – Horak: Posturální orientace a rovnováha – nervové řízení stability (Age Ageing)",
            "https://pubmed.ncbi.nlm.nih.gov/16926210/"
          ],
          [
            "PubMed – Massion: Koordinace postojů a pohybu v průběhu vývoje (Neurosci Biobehav Rev)",
            "https://pubmed.ncbi.nlm.nih.gov/9595556/"
          ]
        ]
      },
      "toceni-ucho": {
        "id": "toceni-ucho",
        "kind": "fakt",
        "topic": "Smysly",
        "claim": "Když se přestaneme točit, pocit otáčení ještě chvíli pokračuje.",
        "body": [
          "Otáčení hlavy a těla vnímá rovnovážné ústrojí ve vnitřním uchu. Jeho polokruhovité kanálky jsou naplněné tekutinou, která se při otáčení pohybuje a ohýbá smyslové vlásky.",
          "Když se člověk po delším točení zastaví, tekutina se díky setrvačnosti ještě chvíli pohybuje dál. Mozek proto dostává signál, jako by se tělo stále otáčelo, jen opačným směrem. Oči dělají rychlé záškuby a vzniká pocit, že se svět točí.",
          "Proto se po kolotoči nebo několika kotoulech okolí na okamžik motá, i když už stojíme. Rovnovážné ústrojí potřebuje chvilku, aby se srovnalo s klidem."
        ],
        "sources": [
          [
            "PubMed – Howard, Zacher a Allison: Pohyby očí a pocity otáčení po zastavení rotace (J Vestib Res)",
            "https://pubmed.ncbi.nlm.nih.gov/9652480/"
          ],
          [
            "NCBI StatPearls – Vestibulární dráhy",
            "https://pubmed.ncbi.nlm.nih.gov/32491312/"
          ]
        ]
      },
      "mrkani-obrazovka": {
        "id": "mrkani-obrazovka",
        "kind": "fakt",
        "topic": "Zrak",
        "claim": "Při pohledu na obrazovku mrkáme méně a méně úplně, takže oči snáz vysychají.",
        "body": [
          "Každé mrknutí rozetře po povrchu oka slzný film, který ho zvlhčuje, chrání a udržuje hladký pro ostré vidění. Když mrkáme méně nebo víčka nedovřeme úplně, film se rychleji trhá.",
          "Při sledování obrazovky se pozornost soustředí na obraz a frekvence mrkání klesá, často spolu s tím, že mrknutí nejsou úplná. Odborná zpráva TFOS o vlivu digitálního prostředí uvádí sníženou frekvenci a neúplnost mrkání mezi hlavními mechanismy, které zhoršují potíže s povrchem oka, jako je pálení, suchost a únava očí.",
          "Unavené oči po dlouhém dni u obrazovky tedy často nesouvisejí jen se zrakem samotným. Podílí se na nich i to, že oko se při soustředěném pohledu méně často svlaží."
        ],
        "sources": [
          [
            "PubMed – Wolffsohn a kol.: TFOS Lifestyle – vliv digitálního prostředí na povrch oka (Ocul Surf)",
            "https://pubmed.ncbi.nlm.nih.gov/37062428/"
          ],
          [
            "PubMed – Sheppard a Wolffsohn: Digitální únava očí – výskyt, měření a zmírnění (BMJ Open Ophthalmol)",
            "https://pubmed.ncbi.nlm.nih.gov/29963645/"
          ]
        ]
      },
      "slepa-skvrna": {
        "id": "slepa-skvrna",
        "kind": "fakt",
        "topic": "Smysly",
        "claim": "Slepou skvrnu v oku si běžně neuvědomujeme, protože ji mozek sám doplní.",
        "body": [
          "V každém oku je místo, kde zrakový nerv vystupuje ze sítnice. Nejsou tam žádné světločivné buňky, a proto se mu říká slepá skvrna.",
          "Přesto v zorném poli nevnímáme žádnou díru. Mozek chybějící část obrazu doplní podle toho, co vidí v okolí, takže plocha působí souvisle. Tomuto jevu se říká percepční vyplnění a podílejí se na něm i nervové buňky v primární zrakové kůře.",
          "Vidění tedy není jen pasivní otisk toho, co dopadne na sítnici. Mozek obraz aktivně skládá a místa, kde informace chybí, dokáže nenápadně zacelit."
        ],
        "sources": [
          [
            "PubMed – Komatsu, Kinoshita a Murakami: Doplňování slepé skvrny v primární zrakové kůře (Neurosci Res)",
            "https://pubmed.ncbi.nlm.nih.gov/12413651/"
          ],
          [
            "PubMed – Spillmann a kol.: Percepční vyplnění od okraje slepé skvrny (Vision Res)",
            "https://pubmed.ncbi.nlm.nih.gov/17034833/"
          ]
        ]
      },
      "reakce-sluch": {
        "id": "reakce-sluch",
        "kind": "fakt",
        "topic": "Reakce",
        "claim": "Na zvukový signál reagujeme rychleji než na světelný.",
        "body": [
          "Reakční čas je doba od chvíle, kdy se objeví podnět, do začátku pohybu. Není stejný pro všechny smysly – záleží i na tom, zda podnět slyšíme, nebo vidíme.",
          "V měřeních u zdravých dospělých byly reakce na zvukový podnět kratší než reakce na světelný nebo dotykový podnět. Zvuková dráha zpracuje signál rychleji, a tělo tak může dřív zahájit odpověď.",
          "Proto se při startech v atletice používá výstřel. Sluch dává tělu rychlejší signál k pohybu než zrak, což při rozhodování o setinách sekundy hraje roli."
        ],
        "sources": [
          [
            "PubMed – Pascual-Leone a kol.: Reakční čas na sluchové, zrakové a dotykové podněty (Brain)",
            "https://pubmed.ncbi.nlm.nih.gov/1559148/"
          ]
        ]
      },
      "spanek-vykon": {
        "id": "spanek-vykon",
        "kind": "fakt",
        "topic": "Spánek",
        "claim": "Když basketbalisté několik týdnů spali déle, zrychlili sprint a zpřesnili střelbu.",
        "body": [
          "Spánek se ve sportu někdy bere jen jako pauza mezi tréninky. Přitom právě během něj se tělo i mozek zotavují a ukládají si, co se naučily.",
          "Hráči basketbalového týmu Stanfordovy univerzity nejprve několik týdnů spali jako obvykle a potom pět až sedm týdnů trávili v posteli nejméně deset hodin za noc. V průměru spali asi o 110 minut déle. Po tomto období zaběhli sprint rychleji a zlepšili přesnost trestných hodů i střelby ze střední vzdálenosti. Cítili se také méně ospalí a měli lepší náladu.",
          "Delší spánek se tak projevil přímo ve výkonu na hřišti. Odpočinek v noci je součástí sportovní přípravy stejně jako samotný trénink."
        ],
        "sources": [
          [
            "PubMed – Mah a kol.: Prodloužení spánku a výkon univerzitních basketbalistů (Sleep)",
            "https://pubmed.ncbi.nlm.nih.gov/21731144/"
          ]
        ]
      },
      "nordic-hamstringy": {
        "id": "nordic-hamstringy",
        "kind": "fakt",
        "topic": "Zranění",
        "claim": "Nordické zakopávání zařazené do preventivního programu snižuje počet zranění hamstringů zhruba na polovinu.",
        "body": [
          "Hamstringy, svaly na zadní straně stehna, patří při sprintu k nejčastěji zraněným svalům. Nejvíc trpí ve chvíli, kdy při došlapu brzdí pohyb nohy vpřed.",
          "Nordické zakopávání je cvik, při kterém člověk klečí, partner mu drží kotníky a on pomalu spouští trup vpřed, zatímco hamstringy pohyb brzdí. Sval se tak posiluje právě při práci, kdy se napíná a prodlužuje. Souhrnná analýza studií s 8459 sportovci ukázala, že programy, které tento cvik obsahovaly, snížily výskyt zranění hamstringů zhruba na polovinu.",
          "Cílená práce zadní strany stehen tedy neslouží jen výkonu. Je jedním z nejlépe doložených způsobů, jak riziko tohoto nepříjemného zranění snížit."
        ],
        "sources": [
          [
            "PubMed – van Dyk, Behan a Whiteley: Nordické zakopávání a poloviční výskyt zranění hamstringů (Br J Sports Med)",
            "https://pubmed.ncbi.nlm.nih.gov/30808663/"
          ]
        ]
      },
      "myelin-uceni": {
        "id": "myelin-uceni",
        "kind": "fakt",
        "topic": "Mozek",
        "claim": "Když se učíme novou pohybovou dovednost, mění se v mozku i myelin, izolační obal nervových vláken.",
        "body": [
          "Myelin je tukový obal kolem nervových vláken. Funguje podobně jako izolace na elektrickém kabelu a umožňuje, aby signály běžely po nervových drahách rychle a přesně.",
          "Dlouho se předpokládalo, že se myelin v dospělosti už příliš nemění. Měření u mladých dospělých, kteří absolvovali deset lekcí nové pohybové dovednosti rukou, ale ukázala, že v oblastech mozku zapojených do úkolu podíl myelinu vzrostl. Podobné změny bílé hmoty se objevily i u zvířat, která se učila obratně sahat po potravě.",
          "Nácvik pohybu tedy nepřestavuje jen svaly a šedou hmotu mozku. Mění i izolaci nervových drah, po kterých se povely k pohybu šíří."
        ],
        "sources": [
          [
            "PubMed – Lakhani a kol.: Osvojování pohybové dovednosti podporuje plasticitu myelinu (Neural Plast)",
            "https://pubmed.ncbi.nlm.nih.gov/27293906/"
          ],
          [
            "PubMed – Sampaio-Baptista a kol.: Učení pohybové dovednosti mění bílou hmotu a myelinizaci (J Neurosci)",
            "https://pubmed.ncbi.nlm.nih.gov/24336716/"
          ]
        ]
      },
      "vyska-rano": {
        "id": "vyska-rano",
        "kind": "fakt",
        "topic": "Páteř",
        "claim": "Ráno jsme o něco vyšší než později během dne.",
        "body": [
          "Tělesná výška se během dne nepatrně mění. Nejvyšší býváme po noci a během dopoledne se výška o něco sníží.",
          "U školních dětí klesla výška mezi devátou a jedenáctou hodinou v průměru asi o tři milimetry a do jedné hodiny odpoledne ještě zhruba o další dva. Hlavní příčinou jsou meziobratlové ploténky, pružné polštářky mezi obratli. Přes den na ně působí váha těla a ztrácejí část tekutiny, takže se snižují. Vleže během noci tekutinu znovu nasají.",
          "Rozdíl je malý, ale měřitelný, a proto záleží na denní době, kdy se výška měří. Páteř je tak každý den ráno o něco delší než večer."
        ],
        "sources": [
          [
            "PubMed – Voss a Bailey: Denní kolísání tělesné výšky (Arch Dis Child)",
            "https://pubmed.ncbi.nlm.nih.gov/9389235/"
          ],
          [
            "PubMed – Botsford, Esses a Ogilvie-Harris: Denní změny objemu meziobratlových plotének (Spine)",
            "https://pubmed.ncbi.nlm.nih.gov/8009352/"
          ]
        ]
      },
      "bezecke-opojeni": {
        "id": "bezecke-opojeni",
        "kind": "mytus",
        "topic": "Nálada",
        "claim": "Příjemný pocit po běhu nevzniká jen díky endorfinům.",
        "body": [
          "Někteří lidé po delším běhu popisují lehkost, dobrou náladu a menší úzkost. Tomuto stavu se říká běžecké opojení a dlouho se vysvětloval vyplavením endorfinů.",
          "Endorfiny ale zřejmě nejsou hlavním aktérem. Když dobrovolníci dostali látku, která opioidní receptory blokuje, euforie ani úleva od úzkosti po 45 minutách běhu nezmizely. Běh zároveň zvýšil hladinu endokanabinoidů, látek, které si tělo vyrábí samo a které se podílejí na náladě a pocitu pohody. Protože tyto látky snadno procházejí do mozku, považují se za pravděpodobnější vysvětlení.",
          "Dobrá nálada po pohybu tak má pestřejší chemii, než se dlouho myslelo. Přesný podíl jednotlivých látek u lidí vědci stále zkoumají."
        ],
        "sources": [
          [
            "PubMed – Siebers a kol.: Euforie po cvičení nezávisí u lidí na endorfinech (Psychoneuroendocrinology)",
            "https://pubmed.ncbi.nlm.nih.gov/33582575/"
          ],
          [
            "PubMed – Siebers, Biedermann a Fuss: Způsobují endokanabinoidy běžecké opojení? (Neuroscientist)",
            "https://pubmed.ncbi.nlm.nih.gov/35081831/"
          ]
        ]
      },
      "lehky-pohyb-laktat": {
        "id": "lehky-pohyb-laktat",
        "kind": "fakt",
        "topic": "Regenerace",
        "claim": "Lehký pohyb po maximálním výkonu odstraní laktát z krve rychleji než úplný klid.",
        "body": [
          "Po velmi intenzivní zátěži, třeba po sprintu na doraz, stoupne v krvi hladina laktátu. Laktát není odpad, který by svaly poškozoval, ale palivo, které tělo dál využívá, a po výkonu jeho hladina postupně klesá.",
          "Když lidé po maximálním běhu pokračovali lehkým pohybem, klesal laktát v krvi rychleji než při úplném klidu. Nejrychleji mizel při mírném tempu kolem 80 procent laktátového prahu, tedy při zátěži, která je ještě pohodlná a dá se udržet delší dobu.",
          "Úplné zastavení proto není nejrychlejší způsob, jak hladinu laktátu v krvi snížit. Klus nebo chůze v lehkém tempu po výkonu tento pokles urychlí."
        ],
        "sources": [
          [
            "PubMed – Devlin a kol.: Odstraňování laktátu po maximálním výkonu závisí na intenzitě aktivního zotavení (J Sports Med Phys Fitness)",
            "https://pubmed.ncbi.nlm.nih.gov/24739289/"
          ],
          [
            "PubMed – Van Hooren a Peake: Potřebujeme po cvičení vydýchání? (Sports Med)",
            "https://pubmed.ncbi.nlm.nih.gov/29663142/"
          ]
        ]
      },
      "ponorovy-reflex": {
        "id": "ponorovy-reflex",
        "kind": "fakt",
        "topic": "Reflexy",
        "claim": "Když ponoříme obličej do studené vody a zadržíme dech, srdce se zpomalí.",
        "body": [
          "Lidské tělo má reakci, která připomíná potápějící se savce. Spouští se, když se voda dotkne obličeje a zároveň se zadrží dech.",
          "Srdce se zpomalí, protože zesílí vliv parasympatiku, části nervové soustavy, která srdeční rytmus tlumí. Zároveň se zúží cévy v rukou a nohou, takže krev proudí přednostně k srdci a mozku. Nejsilněji tato reakce probíhá ve studené vodě.",
          "Tělo tak při ponoření šetří kyslík pro nejdůležitější orgány. Zpomalení srdce tu není známkou slabosti, ale ochrannou reakcí, která pomáhá vydržet déle bez nádechu."
        ],
        "sources": [
          [
            "PubMed – Gooden: Mechanismus potápěcí reakce u člověka (Integr Physiol Behav Sci)",
            "https://pubmed.ncbi.nlm.nih.gov/8018553/"
          ],
          [
            "PubMed – Panneton a Gan: Potápěcí reakce savců a její nervové řízení (Front Neurosci)",
            "https://pubmed.ncbi.nlm.nih.gov/32581683/"
          ]
        ]
      }
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
