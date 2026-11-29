/* Banka ověřených faktů pro stránku Fakt dne.
   Pořadí pole je pořadí rotace: stejný kalendářní den v Europe/Prague
   ukáže všem návštěvníkům stejnou položku. Pořadí neměňte, jinak se
   posune, který den ukazuje který fakt. Naposledy ověřeno 29. 11. 2026. */
(function (root) {
  "use strict";

  var WHO_FS = "https://www.who.int/news-room/fact-sheets/detail/physical-activity";
  var WHO_NEWS = "https://www.who.int/news/item/26-06-2024-nearly-1.8-billion-adults-at-risk-of-disease-from-not-doing-enough-physical-activity";
  var WHO_GL = "https://www.who.int/publications/i/item/9789240015128";
  var WHO_PDF = "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content";
  var WHO_BJSM = "https://pmc.ncbi.nlm.nih.gov/articles/PMC7719906/";
  var WHO_U5 = "https://www.who.int/publications/i/item/9789241550536";
  var WHO_U5_PDF = "https://iris.who.int/server/api/core/bitstreams/60a1cbaa-2bef-4251-9557-e52ce22112b3/content";
  var PAG = "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf";
  var ACOG = "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy";
  var CDC = "https://www.cdc.gov/physical-activity-basics/guidelines/";
  var CDC_OA = "https://www.cdc.gov/physical-activity-basics/guidelines/older-adults.html";
  var NHS = "https://www.nhs.uk/live-well/exercise/exercise-health-benefits/";
  var MZ = "https://ministerstvozdravotnictvi.cz/magazin/pohyb/kolik-pohybu/";
  var NIAMS_KIDS = "https://www.niams.nih.gov/health-topics/kids-and-their-bones";
  var NIAMS_EX = "https://www.niams.nih.gov/health-topics/exercise-your-bone-health";
  var NIAMS_MEN = "https://www.niams.nih.gov/health-topics/osteoporosis-men";
  var DOI_ADULT = "https://doi.org/10.1016/S2214-109X(24)00150-5";
  var DOI_ADOL = "https://doi.org/10.1016/j.langlo.2026.104099";

  root.FAKTA = [
    {
      id: "definice-pohybu",
      category: "Obecné přínosy",
      teaser: "Pohyb není jen sport: podle WHO je to každý pohyb kosterních svalů, který spotřebuje energii, včetně cesty do školy nebo práce doma.",
      explanation: "Světová zdravotnická organizace v přehledu faktů říká, že pohybová aktivita je jakýkoli pohyb způsobený kosterními svaly, při kterém tělo vydává energii. Patří do ní volný čas, doprava i domácí činnosti. Pomáhá střední i vysoká intenzita a může ji dělat každý, bez ohledu na výkonnost.",
      tip: "Část cesty do školy nebo na nákup ujdete pěšky nebo na kole. I taková cesta se do pohybu počítá.",
      sources: [
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS }
      ]
    },
    {
      id: "kazdy-usek-se-pocita",
      category: "Obecné přínosy",
      teaser: "I pár minut se počítá: WHO v roce 2020 zrušila starší podmínku, že aerobní pohyb má trvat v kuse alespoň 10 minut.",
      explanation: "V podkladech doporučení je střední jistota důkazů, že pohyb jakékoli délky souvisí s lepšími zdravotními výsledky, včetně nižšího rizika úmrtí. Dřívější požadavek bloků alespoň 10 minut proto odpadl. Stejný závěr mají americká doporučení z roku 2018: i krátký úsek, třeba vyjít pár pater schodů, se do celkového pohybu počítá.",
      tip: "Když není čas na trénink, počítejte schody, cestu na zastávku nebo krátkou hru o přestávce.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "WHO: stránka publikace doporučení (2020)", url: WHO_GL },
        { name: "Ministerstvo zdravotnictví ČR: Kolik pohybu potřebujeme (23. 9. 2026)", url: MZ },
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "vyssi-riziko-umrti",
      category: "Obecné přínosy",
      teaser: "Lidé, kteří se hýbou málo, mají podle WHO o 20 až 30 % vyšší riziko úmrtí než lidé, kteří se hýbou dostatečně.",
      explanation: "WHO řadí nedostatek pohybu mezi hlavní rizikové faktory úmrtí na neinfekční nemoci. Věta porovnává celé skupiny lidí, ne osud jednoho člověka. „Dostatečně“ u dospělých znamená splnit doporučení, tedy aspoň 150 minut středně intenzivní nebo 75 minut vysoce intenzivní aktivity týdně, případně kombinaci.",
      tip: "Kdo zatím na 150 minut nedosáhne, přidává po malých krocích. I menší množství je podle WHO lepší než žádné.",
      sources: [
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS }
      ]
    },
    {
      id: "tretina-dospelych",
      category: "Obecné přínosy",
      teaser: "V roce 2022 nesplňovalo doporučený pohyb 31,3 % dospělých na světě, tedy asi 1,8 miliardy lidí.",
      explanation: "Jde o věkově standardizovaný odhad ze studie v Lancet Global Health (interval nejistoty 28,6 až 34,0 %). V roce 2010 to bylo 26,4 % a v roce 2000 23,4 %. Autoři popisují nárůst mezi lety 2010 a 2022 jako 5 procentních bodů. WHO v přehledu faktů i v tiskové zprávě uvádí přibližně 31 % a 1,8 miliardy lidí.",
      tip: "Číslo je světový průměr, ne výsledek jedné třídy. Ve škole si můžete férově spočítat, kolik z vás se za týden hýbe aspoň těch 150 minut.",
      sources: [
        { name: "Strain a spol., Lancet Global Health 2024 (DOI 10.1016/S2214-109X(24)00150-5)", url: DOI_ADULT },
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS },
        { name: "WHO: tisková zpráva 26. 6. 2024", url: WHO_NEWS }
      ]
    },
    {
      id: "projekce-2030",
      category: "Obecné přínosy",
      teaser: "Když bude trend z let 2010 až 2022 pokračovat, studie odhaduje pro rok 2030 podíl málo aktivních dospělých na 34,7 %.",
      explanation: "Interval nejistoty u tohoto odhadu je 30,4 až 39,1 % a svět je podle autorů mimo cestu ke cíli snížit nedostatek pohybu do roku 2030 o 15 % oproti roku 2010. WHO v přehledu faktů zaokrouhluje stejný výhled na 35 %. Jde o projekci, ne o už změřený výsledek.",
      tip: "Cíl se týká států a měst, nejen jednotlivce: bezpečné cesty pěšky a na kole, hřiště a kvalitní tělocvik.",
      sources: [
        { name: "Strain a spol., Lancet Global Health 2024 (DOI 10.1016/S2214-109X(24)00150-5)", url: DOI_ADULT },
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS },
        { name: "WHO: tisková zpráva 26. 6. 2024", url: WHO_NEWS }
      ]
    },
    {
      id: "zeny-a-po-sedesatce",
      category: "Obecné přínosy",
      teaser: "V roce 2022 bylo málo aktivních 33,8 % žen a 28,7 % mužů, a po 60. roce věku nedostatek pohybu roste u obou.",
      explanation: "Studie uvádí, že podíl u žen byl o 5 procentních bodů vyšší než u mužů (intervaly 29,9 až 37,7 % a 25,0 až 32,6 %). WHO doplňuje, že průměrný rozdíl pěti procentních bodů se od roku 2000 nezměnil. Po 60. roce věku nedostatek pohybu stoupá u žen i u mužů ve všech regionech, které studie sledovala.",
      tip: "Nabídka pohybu má být otevřená všem. Zkuste ve třídě i aktivity, do kterých se snadno zapojí holky i kluci s různou zkušeností.",
      sources: [
        { name: "Strain a spol., Lancet Global Health 2024 (DOI 10.1016/S2214-109X(24)00150-5)", url: DOI_ADULT },
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS }
      ]
    },
    {
      id: "naklady-300-miliard",
      category: "Obecné přínosy",
      teaser: "WHO odhaduje, že nedostatek pohybu bude v letech 2020 až 2030 stát veřejné zdravotnictví téměř 300 miliard dolarů.",
      explanation: "V přehledu faktů WHO to odpovídá asi 27 miliardám dolarů ročně. Jde o odhad nákladů zdravotních systémů, ne o částku pro jednu rodinu. Autoři tím ukazují, že málo pohybu není jen soukromá věc.",
      tip: "Až budete doma mluvit o tom, proč má tělocvik smysl, můžete vedle zdraví zmínit i tuhle společnou cenu nečinnosti.",
      sources: [
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS }
      ]
    },
    {
      id: "test-reci",
      category: "Obecné přínosy",
      teaser: "Střední intenzitu poznáte bez hodinek: ještě mluvíte, ale nezazpíváte slova písničky.",
      explanation: "Tak střední zátěž popisuje britská NHS. Dech a tep jsou rychlejší a je vám tepleji, větu ale udržíte. Ministerstvo zdravotnictví ČR používá stejnou pomůcku a vysokou intenzitu poznává podle toho, že člověk dýchá zhluboka a rychle a bez zastavení zvládne jen pár slov.",
      tip: "Při svižné chůzi zkuste větu o tom, co bylo ve škole. Když ji řeknete a nezpíváte, jste nejspíš ve střední intenzitě.",
      sources: [
        { name: "NHS: Benefits of exercise", url: NHS },
        { name: "Ministerstvo zdravotnictví ČR: Kolik pohybu potřebujeme (23. 9. 2026)", url: MZ }
      ]
    },
    {
      id: "pomer-intenzity",
      category: "Obecné přínosy",
      teaser: "V doporučení WHO odpovídá 75 minut vysoké intenzity týdně stejným základním přínosům jako 150 minut střední intenzity.",
      explanation: "Dospělí mají pro podstatný zdravotní přínos dělat 150 až 300 minut středně intenzivní aerobní aktivity, nebo 75 až 150 minut vysoké intenzity, nebo odpovídající kombinaci. Ministerstvo zdravotnictví ČR k tomu uvádí, že jedna minuta intenzivní aktivity přibližně odpovídá dvěma minutám střední. Poměr vychází právě z dvojice 150 a 75 minut.",
      tip: "Kdo má rád běh nebo rychlý sport, může část týdenního cíle splnit kratším, ale intenzivnějším pohybem. Posilování tím ale neodpadá.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "British Journal of Sports Medicine 2020: otevřené shrnutí doporučení WHO", url: WHO_BJSM },
        { name: "Ministerstvo zdravotnictví ČR: Kolik pohybu potřebujeme (23. 9. 2026)", url: MZ }
      ]
    },
    {
      id: "prinos-jeste-dnes",
      category: "Obecné přínosy",
      teaser: "Jediný úsek středního až intenzivního pohybu může ještě tentýž den snížit krevní tlak, zmírnit úzkost a zlepšit spánek i část myšlení.",
      explanation: "Americká doporučení to říkají přímo: jedno sezení může snížit krevní tlak, zlepšit citlivost na inzulin, zlepšit spánek, zmírnit příznaky úzkosti a zlepšit některé poznávací funkce v ten samý den. Při pravidelném pohybu jsou tyto změny většinou ještě větší. Snížení rizika nemocí a lepší tělesná zdatnost přicházejí v řádu dnů až týdnů, ne až po letech.",
      tip: "Před učením nebo před spaním zkuste jeden kratší úsek svižného pohybu. Část účinků se podle amerických doporučení může ukázat ještě tentýž den.",
      sources: [
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "neni-minimalni-prah",
      category: "Obecné přínosy",
      teaser: "Neexistuje povinné minimum, od kterého teprve pohyb začne pomáhat: i malé přidání střední intenzity má zdravotní přínos.",
      explanation: "Americká doporučení to formulují tak, že práh, který by bylo nutné překročit, není. Platí to pro lidi, kteří se už trochu hýbou, ale ještě nesplní cíl 150 až 300 minut střední intenzity týdně. Větší přínos přinese víc pohybu, méně sezení, nebo obojí. Neaktivní lidé mají začít zvolna a zátěž postupně zvyšovat.",
      tip: "Přidejte tento týden jen jednu krátkou procházku navíc. Nemusíte hned splnit celý cíl.",
      sources: [
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG },
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS }
      ]
    },
    {
      id: "srdce-se-uci",
      category: "Srdce",
      teaser: "Srdce je sval, který se tréninkem učí pracovat účinněji: při aerobním pohybu musí přečerpat víc krve a časem mu to jde lépe.",
      explanation: "Americká doporučení popisují princip přetížení. Aerobní aktivita nutí plíce hnát víc vzduchu a srdce pumpovat víc krve do pracujících svalů. Opakovanou zátěží roste výkonnost plic, srdce, oběhu i svalů. Změna nepřijde po jedné hodině, tělo se přizpůsobuje postupně.",
      tip: "Prodlužujte nebo zrychlujte pohyb pomalu, ať se srdce i klouby stihnou přizpůsobit. Americká doporučení tomu říkají začít nízko a pokračovat zvolna.",
      sources: [
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "tlak-a-cevni-nemoci",
      category: "Srdce",
      teaser: "Pravidelný pohyb souvisí s nižším rizikem vysokého krevního tlaku, ischemické choroby srdeční a mozkové mrtvice.",
      explanation: "WHO mezi přínosy u dospělých a starších dospělých uvádí nižší riziko úmrtí na kardiovaskulární nemoci a nižší výskyt hypertenze. Jedno cvičení může krevní tlak snížit ještě tentýž den a při pravidelné aktivitě bývá pokles trvalejší, popisují americká doporučení. Pohyb nenahrazuje léčbu, kterou člověku předepsal lékař.",
      tip: "Svižná chůze je středně intenzivní aerobní pohyb a může být hlavní cestou, jak týdenní cíl pro srdce plnit.",
      sources: [
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS },
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "cukrovka-a-konkretni-nadory",
      category: "Obecné přínosy",
      teaser: "Vyšší pohybová aktivita u dospělých souvisí s nižším rizikem cukrovky 2. typu a jen některých nádorů, ne rakoviny jako celku.",
      explanation: "Doporučení WHO z roku 2020 jmenuje nižší výskyt nádorů močového měchýře, prsu, tlustého střeva, děložní sliznice, adenokarcinomu jícnu (jednoho typu nádoru jícnu), žaludku a ledviny. Stejný dokument řadí mezi přínosy i nižší výskyt cukrovky 2. typu. Jde o výsledky studií v populaci, ne o záruku pro jednoho člověka.",
      tip: "Na tyto přínosy stačí běžný týdenní cíl: aerobní pohyb a k tomu aspoň dva dny posilování hlavních svalových skupin.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS }
      ]
    },
    {
      id: "deti-mysleni-a-skola",
      category: "Mozek a učení",
      teaser: "U dětí a dospívajících má podle WHO pohyb střední až vysoké intenzity příznivý vliv na myšlení, školní výsledky i duševní zdraví.",
      explanation: "V podkladech doporučení z roku 2020 je to závěr se střední jistotou důkazů a týká se krátkodobého i dlouhodobého pohybu. Mezi poznávacími výsledky WHO jmenuje školní výkon a exekutivní funkce, tedy třeba pracovní paměť, pružné myšlení a sebeovládání. Neznamená to, že jedna hodina tělocviku sama opraví známku.",
      tip: "Před učením zařaďte krátkou hru nebo svižnou chůzi. I jeden úsek pohybu může ještě tentýž den zlepšit část poznávacích funkcí.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "British Journal of Sports Medicine 2020: otevřené shrnutí doporučení WHO", url: WHO_BJSM },
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "poznavani-6-az-13",
      category: "Mozek a učení",
      teaser: "Americká doporučení uvádějí lepší poznávací funkce u dětí ve věku 6 až 13 let jako jeden z nověji doložených přínosů pohybu.",
      explanation: "Jde o závěr druhého vydání Physical Activity Guidelines for Americans. Pohyb podle nich může u dětí i dospělých zlepšovat paměť, pozornost a exekutivní funkce. U dospělých se mezi přínosy střední až vysoké intenzity uvádí i nižší riziko demence včetně Alzheimerovy nemoci.",
      tip: "Přestávka s během nebo míčem není ztracený čas na učení. Pro mozek může být součástí učení.",
      sources: [
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "pohyb-a-demence",
      category: "Mozek a učení",
      teaser: "WHO doporučuje pohyb dospělým s běžným myšlením i lidem s mírnou kognitivní poruchou, aby se snížilo riziko úbytku poznávacích funkcí.",
      explanation: "V úvodu doporučení k pohybu z roku 2020 se cituje samostatné vodítko WHO ke snížení rizika kognitivního úbytku a demence. Pro dospělé s normální kognicí je to silné doporučení, pro lidi s mírnou kognitivní poruchou podmíněné. Podmíněné doporučení znamená, že důkazy jsou slabší a rozhodnutí má být individuální.",
      tip: "Pro starší příbuzné je pravidelná chůze nebo tanec rozumný návyk i tehdy, když už jim myšlení nejde jako dřív. Konkrétní plán patří k lékaři.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF }
      ]
    },
    {
      id: "deprese-a-uzkost",
      category: "Psychika",
      teaser: "Pravidelný pohyb podle WHO zmírňuje příznaky deprese a úzkosti, ale není to náhrada pomoci, když je člověku opravdu těžko.",
      explanation: "Aktuální přehled faktů WHO to uvádí mezi hlavními přínosy u dospělých. V doporučení z roku 2020 je snížení příznaků úzkosti a deprese mezi výsledky, pro které pohyb přináší prospěch. Jedno cvičení může příznaky úzkosti zmírnit ještě tentýž den, zatímco ústup depresivních příznaků se podle amerických doporučení objevuje spíš s pravidelností.",
      tip: "Když je nálada špatná, zkuste krátkou procházku nebo sport s někým, komu věříte. Když úzkost nebo smutek trvají, je na místě říct to dospělému nebo lékaři.",
      sources: [
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS },
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "spanek-dospelych",
      category: "Spánek",
      teaser: "Střední až intenzivní pohyb u dospělých zlepšuje spánek: člověk rychleji usne, v noci se méně budí a má víc hlubokého spánku.",
      explanation: "Americká doporučení to označují za silný důkaz. Pohyb také může zkrátit čas, kdy je člověk po usnutí vzhůru, a snížit denní ospalost. WHO doplňuje, že spánek a kvalitu života zlepšují jak jednotlivé úseky pohybu, tak pravidelná aktivita.",
      tip: "Zkuste většinu dní aspoň svižnou procházku. Pravidelnost spánku, tedy podobný čas vstávání, k tomu pomáhá taky.",
      sources: [
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG },
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF }
      ]
    },
    {
      id: "sezeni-a-spanek-deti",
      category: "Spánek",
      teaser: "U dětí a dospívajících souvisí větší množství sezení s kratším spánkem.",
      explanation: "WHO to řadí mezi nepříznivé souvislosti sedavého chování, spolu s vyšším množstvím tělesného tuku, horším stavem srdce a metabolismu, horší zdatností a chováním vůči druhým. Jde o souvislost ve studiích, ne o důkaz, že každé sezení samo o sobě spánek vždy zkrátí. Doporučení proto zní sezení omezit, zejména rekreační čas u obrazovek.",
      tip: "Večer zkraťte rekreační čas u obrazovky a místo toho se projděte. WHO spojuje u dětí víc sezení s kratším spánkem.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS },
        { name: "British Journal of Sports Medicine 2020: otevřené shrnutí doporučení WHO", url: WHO_BJSM }
      ]
    },
    {
      id: "televize-a-hry",
      category: "Spánek",
      teaser: "V přehledu, z něhož vychází WHO, souvisel delší čas u televize a u obrazovek s kratším spánkem dětí, u počítačových her se stejná souvislost nenašla.",
      explanation: "Doporučení WHO z roku 2020 to uvádí s odkazem na konkrétní přehled studií. Neznamená to, že hraní je pro spánek jedno, ani že televize vždy spánek zkrátí. Širší závěr WHO pořád platí: čím víc sedavého času, tím častěji se u dětí objevuje kratší spánek.",
      tip: "Sledujte spíš celkový čas vsedě než jen jednu aplikaci. Pohyb přes den a klidná poslední hodina před spaním jsou praktický začátek.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF }
      ]
    },
    {
      id: "tehotenstvi-nezvysuje-riziko",
      category: "Těhotenství",
      teaser: "Při zdravém, běžně probíhajícím těhotenství pohyb podle ACOG nezvyšuje riziko samovolného potratu, nízké porodní hmotnosti ani předčasného porodu.",
      explanation: "ACOG píše, že zdravá žena s normálním těhotenstvím může v pravidelném pohybu pokračovat nebo s ním začít. WHO dochází se střední jistotou důkazů k podobnému závěru: pohyb nesouvisí s vyšším výskytem potratu, mrtvorozenosti ani komplikací porodu a nemá nepříznivý vliv na porodní hmotnost. Týká se to žen bez zdravotní kontraindikace a plán patří do rozhovoru s lékařem.",
      tip: "Při krvácení, závrati, bolesti na hrudi, bolesti hlavy, otoku lýtka nebo pravidelných stazích dělohy ACOG radí aktivitu přerušit a ozvat se lékaři.",
      sources: [
        { name: "ACOG: Exercise During Pregnancy (aktualizace září 2024, revize listopad 2025)", url: ACOG },
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF }
      ]
    },
    {
      id: "tehotenstvi-150-minut",
      category: "Těhotenství",
      teaser: "Těhotným ženám bez komplikací doporučují WHO i ACOG alespoň 150 minut středně intenzivní aerobní aktivity týdně.",
      explanation: "ACOG vysvětluje, že při střední intenzitě stoupne tep, člověk se začne potit a ještě mluví, ale nezpívá. 150 minut lze rozdělit třeba na 30 minut pětkrát týdně nebo na kratší desetiminutové úseky. Kdo s pohybem začíná, může podle ACOG začít na 5 minutách denně a každý týden přidat 5 minut, dokud se nedostane na 30 minut. ACOG mezi přínosy uvádí úlevu od bolesti zad a zácpy a to, že pohyb může snížit riziko těhotenské cukrovky, preeklampsie a císařského řezu.",
      tip: "Svižná chůze je příklad střední intenzity, který ACOG uvádí. Jde skládat i z krátkých desetiminutových úseků.",
      sources: [
        { name: "ACOG: Exercise During Pregnancy (aktualizace září 2024, revize listopad 2025)", url: ACOG },
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "CDC: doporučený pohyb podle věku, včetně těhotenství", url: CDC }
      ]
    },
    {
      id: "tehotenska-cukrovka",
      category: "Těhotenství",
      teaser: "V podkladech WHO souvisí pohyb v těhotenství s nižším rizikem těhotenské cukrovky: relativní riziko vyšlo 0,71.",
      explanation: "Interval spolehlivosti byl 0,57 až 0,89, tedy celý pod hodnotou 1, která by znamenala stejné riziko. Stejné shrnutí uvádí i nižší přírůstek hmotnosti v těhotenství, v průměru o 1,14 kg, s intervalem 0,62 až 1,67 kg. WHO mluví o vysoké jistotě důkazů, že pohyb v těhotenství může přírůstek hmotnosti i riziko těhotenské cukrovky snížit, nejde ale o slib pro každou ženu.",
      tip: "O pohybovém plánu v těhotenství rozhoduje lékař. Číslo ze studií nenahrazuje vyšetření.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF }
      ]
    },
    {
      id: "klouby-a-teziste",
      category: "Těhotenství",
      teaser: "Hormony v těhotenství uvolňují vazy, klouby jsou pohyblivější a snáze se zraní, proto ACOG radí vyhnout se trhavým a výskokovým pohybům.",
      explanation: "ACOG popisuje i posun těžiště: rostoucí břicho táhne váhu dopředu, pánev a bedra jsou víc zatížené a roste riziko pádu. Kvůli tomu je na klasickém kole větší riziko pádu než na rotopedu. Mezi šetrnější volby ACOG řadí svižnou chůzi, plavání a cvičení ve vodě, kde voda nese část váhy.",
      tip: "Boty s dobrou přilnavostí a rovný povrch snižují riziko pádu, které ACOG u těhotných zdůrazňuje.",
      sources: [
        { name: "ACOG: Exercise During Pregnancy (aktualizace září 2024, revize listopad 2025)", url: ACOG }
      ]
    },
    {
      id: "poloha-naznak-a-sporty",
      category: "Těhotenství",
      teaser: "Po prvním trimestru se nemají cvičit polohy na zádech: děloha tlačí na velkou žílu, která vrací krev k srdci.",
      explanation: "WHO to uvádí mezi bezpečnostními zásadami pro těhotné. ACOG vysvětluje totéž a přidává, že dlouhé nehybné stání může nechat krev hromadit v nohou a obojí může na chvíli snížit krevní tlak. V těhotenství se také vynechávají kontaktní sporty, sporty s velkým rizikem pádu, potápění s přístrojem a hot jóga, při které hrozí přehřátí.",
      tip: "ACOG mezi aktivitami, kterým se vyhnout, uvádí i pohyb ve výšce nad 6 000 stop (přibližně 1 829 metrů), pokud v takové výšce žena běžně nežije.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "ACOG: Exercise During Pregnancy (aktualizace září 2024, revize listopad 2025)", url: ACOG }
      ]
    },
    {
      id: "panevni-dno-a-po-porodu",
      category: "Těhotenství",
      teaser: "Cvičení svalů pánevního dna lze podle WHO v těhotenství dělat každý den, aby se snížilo riziko úniku moči.",
      explanation: "Je to uvedeno jako možnost vedle 150 minut aerobní aktivity a posilování. Po císařském řezu se má pohyb vracet postupně a po poradě s lékařem. Po porodu může cvičení podle ACOG zlepšit náladu a snižuje riziko hluboké žilní trombózy, tedy krevní sraženiny v žíle.",
      tip: "Po porodu, a zvlášť po císařském řezu, se má pohyb podle WHO vracet postupně a po poradě s lékařem.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "ACOG: Exercise During Pregnancy (aktualizace září 2024, revize listopad 2025)", url: ACOG }
      ]
    },
    {
      id: "poporodni-deprese",
      category: "Těhotenství",
      teaser: "Souhrn studií, z něhož vychází WHO, našel souvislost mezi pohybem v těhotenství a mírnějšími příznaky poporodní deprese.",
      explanation: "Šlo o metaanalýzu 6 studií, ve kterých se pohyb zadával, a 11 pozorovacích studií. Standardizovaný rozdíl průměrů byl 0,58 a interval 0,08 až 1,09. U pěti studií se střední nebo vyšší intenzitou byl rozdíl 0,70. WHO označuje jistotu tohoto důkazu za nízkou, takže jde o souvislost, ne o jistou ochranu před depresí.",
      tip: "Pohyb může být jedna z věcí, které náladě pomáhají. Příznaky deprese po porodu patří k lékaři nebo k jiné odborné pomoci, nestačí jen „víc sportovat“.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF }
      ]
    },
    {
      id: "rovnovaha-tri-dny",
      category: "Stárnutí",
      teaser: "Lidem od 65 let WHO doporučuje aspoň 3 dny v týdnu cvičení rovnováhy a síly, aby se zlepšila soběstačnost a předcházelo se pádům.",
      explanation: "Aerobní část je stejná jako u mladších dospělých: 150 až 300 minut střední nebo 75 až 150 minut vysoké intenzity a k tomu posilování hlavních svalových skupin aspoň 2 dny v týdnu. Americké CDC to shrnuje jako 150 minut střední aktivity, 2 dny posilování a cvičení rovnováhy, třeba chůzi pata–špička nebo vstávání ze židle. Když na 150 minut zdraví nestačí, platí být aktivní podle svých možností.",
      tip: "CDC jako příklady rovnováhy uvádí chůzi pata–špička a vstávání ze sedu. Ministerstvo zdravotnictví přidává stoj na jedné noze u opory, chůzi po čáře a vstávání ze židle bez pomoci rukou.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "CDC: pohyb pro lidi od 65 let", url: CDC_OA },
        { name: "Ministerstvo zdravotnictví ČR: Kolik pohybu potřebujeme (23. 9. 2026)", url: MZ }
      ]
    },
    {
      id: "sila-do-stari",
      category: "Stárnutí",
      teaser: "Pohyb může oddálit řadu potíží spojených se stářím a udržet sílu na běžné denní činnosti, aby člověk nebyl závislý na druhých.",
      explanation: "Tak to formuluje CDC pro lidi od 65 let. NIAMS doplňuje, že starší lidé častěji ztrácejí svaly, čemuž se říká sarkopenie, a že silné svaly pomáhají držet rovnováhu a snižují riziko pádu a zlomeniny. Posilování přitom účinkuje jen na svaly, které pracují, proto se mají procvičit nohy, boky, záda, břicho, hrudník, ramena i paže.",
      tip: "Dřep u židle, nošení nákupu nebo cvičení s gumou zapojí velké svaly nohou, které člověk potřebuje na chůzi a vstávání.",
      sources: [
        { name: "CDC: pohyb pro lidi od 65 let", url: CDC_OA },
        { name: "NIAMS: Exercise for Your Bone Health", url: NIAMS_EX },
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "pomala-chuze-a-pady",
      category: "Stárnutí",
      teaser: "Samotná pomalá chůze podle amerických doporučení nestačí ke snížení rizika zranění z pádů.",
      explanation: "Nejlépe v těchto doporučeních vycházejí programy z více složek, které spojují posilování a nácvik rovnováhy a mohou přidat i nácvik chůze a středně intenzivní aktivitu, třeba svižnější chůzi. Samotná chůze nízké intenzity riziko zranění a zlomenin z pádů podle textu snižovat nejspíš neumí. Pohyb přesto dál pomáhá jinak: aktivní lidé ve středním a vyšším věku mají nižší riziko toho, že nezvládnou běžné denní činnosti.",
      tip: "Ke každodenní chůzi přidejte aspoň třikrát týdně pár minut rovnováhy a síly. Právě tuhle kombinaci WHO u starších lidí chce.",
      sources: [
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG },
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF }
      ]
    },
    {
      id: "kost-je-ziva",
      category: "Kosti a svaly",
      teaser: "Kost není mrtvá výztuha: je to živá tkáň, která se pořád přestavuje, a nejvíc jí máme kolem poloviny až konce dvacátých let.",
      explanation: "NIAMS píše, že v dětství a dospívání se nové kosti ukládá mnohem víc, než se odbourává. Množství kostní hmoty u většiny lidí vrcholí v polovině až na konci dvacátých let a tahle zásoba pak ovlivňuje kosti po zbytek života. U dospělých se podle NIAMS přestaví téměř celá kost zhruba každých 10 let.",
      tip: "Druhý stupeň základní školy je pořád doba, kdy se kost staví. Pravidelný běh, skoky a hry s dopadem se do té stavby počítají.",
      sources: [
        { name: "NIAMS: Kids and Their Bones", url: NIAMS_KIDS },
        { name: "NIAMS: Osteoporosis in Men", url: NIAMS_MEN }
      ]
    },
    {
      id: "kosti-v-detstvi",
      category: "Kosti a svaly",
      teaser: "Fyzicky aktivní děti získají víc kostní hmoty než méně aktivní a cvičení před pubertou je pro růst kostí zvlášť důležité.",
      explanation: "NIAMS uvádí, že načasování vrcholu kostní hmoty určují geny, ale pohyb, zejména před pubertou, je pro zdravý růst kostí důležitý. Vyšší kostní hmota z dětství obvykle zůstává vysoká i v dospělosti. Americká doporučení doplňují, že fyzicky aktivní děti a dospívající ve věku 3 až 17 let, kteří běhají, skáčou a dělají další aktivity posilující kosti, mají vyšší kostní hmotu, lepší stavbu kosti a větší pevnost.",
      tip: "Švihadlo, skoky, běh, tanec, gymnastika nebo míčové hry jsou příklady, které NIAMS pro dětské kosti uvádí.",
      sources: [
        { name: "NIAMS: Kids and Their Bones", url: NIAMS_KIDS },
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "ubytek-kosti-90-minut",
      category: "Kosti a svaly",
      teaser: "Úbytek hustoty kostí, který přichází s věkem, může pravidelný pohyb zpomalit, a podstatné změny podle amerických doporučení začínají už kolem 90 minut týdně.",
      explanation: "Platí to pro programy aerobního pohybu, posilování svalů a aktivit posilujících kosti, ve střední nebo vysoké intenzitě. Rozptyl celkové dávky, u které se přínos ve studiích objevil, je široký. Věta o 90 minutách se týká zpomalení úbytku kostní hmoty, ne všech zdravotních přínosů pohybu.",
      tip: "90 minut týdně je třeba třikrát 30 minut svižné chůze, tance nebo cvičení se zátěží. Pro celkový cíl dospělých je to pořád jen část doporučených 150 až 300 minut.",
      sources: [
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "posilovani-vlastni-vahou",
      category: "Kosti a svaly",
      teaser: "Posilovat nejde jen v posilovně: odpor může tvořit guma, činka i vlastní tělo, třeba při kliku nebo šplhu.",
      explanation: "Americká doporučení výslovně uvádějí gumové pásy a váhu vlastního těla, například šplh nebo klik. Účinek se týká jen svalů, které právě pracují, proto je potřeba střídat partie. NIAMS přidává, že taková zátěž namáhá i kost a může ji zpevnit, a mezi příklady řadí kliky i shyby.",
      tip: "Dospělým se posilování všech hlavních skupin doporučuje aspoň 2 dny v týdnu, dětem aspoň 3 dny jako součást jejich hodiny pohybu.",
      sources: [
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG },
        { name: "NIAMS: Exercise for Your Bone Health", url: NIAMS_EX },
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF }
      ]
    },
    {
      id: "osteoartritida",
      category: "Kosti a svaly",
      teaser: "Až 10 000 kroků denně podle amerických doporučení nezhoršuje průběh osteoartrózy, tedy opotřebení kloubů.",
      explanation: "150 minut středně intenzivního aerobního pohybu týdně plus posilování u lidí s osteoartrózou zlepšuje zvládání bolesti, funkci a kvalitu života. Velmi vysoká zátěž s tvrdými dopady, typická pro vrcholové a profesionální sportovce, už s vyšším rizikem osteoartrózy kyčle a kolena souvisí, hlavně kvůli zraněním. Běžná chůze a doporučená dávka pohybu tedy nejsou totéž co profesionální sport s opakovanými nárazy.",
      tip: "Bolavý kloub není automaticky důvod přestat chodit. Druh a dávku pohybu je ale rozumné sladit s lékařem nebo fyzioterapeutem.",
      sources: [
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "definice-sezeni",
      category: "Sezení",
      teaser: "Sedavé chování není totéž co stání: je to bdělý čas vsedě, vleže nebo v polosedě s velmi nízkým výdejem energie.",
      explanation: "WHO i americká doporučení používají hranici 1,5 MET nebo méně. MET je násobek energie, kterou tělo vydá v klidu. Typické příklady jsou práce u stolu, řízení auta a sledování televize. Stání má taky nízký výdej, americká doporučení ho ale od sedavého chování odlišují, protože na zdraví působí jinak.",
      tip: "Lehká aktivita, třeba pomalá chůze, je už nad hranicí sezení. WHO ji popisuje jako zhruba 1,5 až 3 MET.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "nahradit-sezeni",
      category: "Sezení",
      teaser: "Nahrazení sezení pohybem jakékoli intenzity, i pomalou chůzí, má podle WHO zdravotní přínos.",
      explanation: "Platí to pro dospělé, starší lidi i těhotné ženy bez kontraindikace. U dětí WHO doporučuje sezení omezit, zejména rekreační čas u obrazovek. Přesný počet hodin, který by byl pro všechny bezpečný, se stanovit nepodařilo: americká doporučení píšou, že riziko sezení závisí na tom, kolik středního a intenzivního pohybu člověk stihne.",
      tip: "Při učení vstaňte aspoň jednou za delší blok, projděte se po místnosti nebo si dojděte pro vodu. I lehký pohyb se do nahrazení sezení počítá.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS },
        { name: "British Journal of Sports Medicine 2020: otevřené shrnutí doporučení WHO", url: WHO_BJSM },
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "vycvik-proti-sedu",
      category: "Sezení",
      teaser: "Aby se u lidí, kteří sedí nejvíc, srovnalo vyšší riziko úmrtí, odhadují americká doporučení zhruba 60 až 75 minut středního pohybu denně.",
      explanation: "Druhá možnost ve stejném odhadu je 30 až 40 minut vysoké intenzity denně. Takové množství splní jen velmi malá část lidí. U neaktivních proto dává smysl i lehčí krok: nahradit část sezení lehkou aktivitou, což podle doporučení snižuje riziko úmrtí z jakékoli příčiny. WHO k vysokému sezení dodává, že je vhodné překročit běžné doporučené množství středního a intenzivního pohybu.",
      tip: "Kdo sedí skoro celý den, nevyřeší to jedním večerním tréninkem za týden. Pomáhá víc pohybových přestávek i delší součet za týden.",
      sources: [
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG },
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF }
      ]
    },
    {
      id: "sed-7-7-hodiny",
      category: "Sezení",
      teaser: "V americkém měření, které citují doporučení z roku 2018, trávili děti i dospělí vsedě přibližně 7,7 hodiny denně.",
      explanation: "Bylo to 55 % sledovaného času, kdy byli vzhůru, a data pocházejí z přístrojů v průzkumu NHANES. Není to údaj za Českou republiku ani za dnešek. Ukazuje ale, jak velkou část dne může sezení zabrat, i když člověk občas sportuje. Přínos má proto nejen trénink, ale i to, čím se vyplní zbytek dne.",
      tip: "Zkuste jeden všední den zapsat, kolik hodin prosedíte ve škole, v dopravě a u obrazovky. Číslo často překvapí víc než obecná rada.",
      sources: [
        { name: "U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (2018, PDF)", url: PAG }
      ]
    },
    {
      id: "deti-prumer-60",
      category: "Děti a doporučení",
      teaser: "Dětem ve věku 5 až 17 let WHO doporučuje v průměru 60 minut středního až intenzivního pohybu denně, součet za celý týden.",
      explanation: "Není to příkaz mít každý den úplně stejných 60 minut. V podkladech WHO se píše, že studie používaly práh průměru 60 minut denně, ne minimum 60 minut v každém jednotlivém dni. Alespoň 3 dny v týdnu má být pohyb intenzivní a má posilovat svaly a kosti. Americké CDC pro věk 6 až 17 let formuluje cíl přísněji: 60 minut nebo víc každý den.",
      tip: "Týdenní součet si můžete spočítat: 7 × 60 = 420 minut. Když jeden den prší, dá se část dohnat jindy, ale tři dny síly, kostí a intenzity v týdnu pořád platí.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "British Journal of Sports Medicine 2020: otevřené shrnutí doporučení WHO", url: WHO_BJSM },
        { name: "CDC: doporučený pohyb podle věku", url: CDC },
        { name: "Ministerstvo zdravotnictví ČR: Kolik pohybu potřebujeme (23. 9. 2026)", url: MZ }
      ]
    },
    {
      id: "dospivajici-2-7-dne",
      category: "Děti a doporučení",
      teaser: "V roce 2025 měli dospívající na světě v průměru jen 2,7 dne v týdnu, kdy se hýbali aspoň 60 minut.",
      explanation: "Aktivní den v této studii znamená den s alespoň 60 minutami středního až intenzivního pohybu u lidí ve věku 11 až 17 let. 24,9 % nemělo takový den ani jeden (interval 21,8 až 28,5 %) a 13,9 % je mělo všech sedm (interval 12,6 až 15,6 %). WHO z toho shrnuje, že 86 % nemělo sedm aktivních dní a že bez jediného aktivního dne byla asi čtvrtina, tedy 240 milionů dospívajících.",
      tip: "2,7 dne je světový průměr, ne známka vaší třídy. Férový týdenní záznam pohybu ve škole řekne víc než globální číslo.",
      sources: [
        { name: "Strain a spol., Lancet Global Health 2026 (DOI 10.1016/j.langlo.2026.104099)", url: DOI_ADOL },
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS }
      ]
    },
    {
      id: "divky-a-chlapci",
      category: "Děti a doporučení",
      teaser: "Bez jediného dne s 60 minutami pohybu bylo v odhadu pro rok 2025 28,4 % dívek a 21,7 % chlapců ve věku 11 až 17 let.",
      explanation: "Průměr aktivních dní byl 2,4 u dívek (interval 2,2 až 2,7) a 3,0 u chlapců (interval 2,8 až 3,2). WHO tento rozdíl zaokrouhluje na 28 % dívek a 22 % chlapců bez aktivního dne. Jde o světový odhad ze sebehodnocení, ne o měření v jedné české škole.",
      tip: "Když ve škole chybí nabídka, která holky baví, rozdíl se snadno udrží. Ptejte se, jaký pohyb by dělaly rády, a ten do hodin zařaďte.",
      sources: [
        { name: "Strain a spol., Lancet Global Health 2026 (DOI 10.1016/j.langlo.2026.104099)", url: DOI_ADOL },
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS }
      ]
    },
    {
      id: "omezit-obrazovky",
      category: "Děti a doporučení",
      teaser: "Děti a dospívající mají podle WHO omezit sezení, zejména rekreační čas u obrazovek, i když přesný minutový strop pro věk 5 až 17 let nestanovila.",
      explanation: "Je to silné doporučení, jistota důkazů je ale nízká. Vyšší množství sezení souvisí s větším množstvím tělesného tuku, horším stavem srdce a metabolismu, horší zdatností, chováním vůči druhým a kratším spánkem. Číselný limit „tolik a tolik minut denně“ z těchto důkazů pro školní věk nevyplývá.",
      tip: "Domluvte si aspoň jedno místo nebo denní dobu bez obrazovky, třeba večeři a hodinu před spaním, a místo toho jděte ven.",
      sources: [
        { name: "WHO: plné znění doporučení k pohybu a sedavému chování (2020, PDF)", url: WHO_PDF },
        { name: "British Journal of Sports Medicine 2020: otevřené shrnutí doporučení WHO", url: WHO_BJSM },
        { name: "WHO: Physical activity, přehled faktů (4. 11. 2026)", url: WHO_FS }
      ]
    },
    {
      id: "predskolaci-180",
      category: "Děti a doporučení",
      teaser: "Děti ve věku 3 až 4 roky mají podle WHO za den aspoň 180 minut různého pohybu, a z toho aspoň 60 minut středního až intenzivního.",
      explanation: "Sedavý čas u obrazovky u nich nemá přesáhnout 1 hodinu a méně je lepší. U dětí ve věku 1 až 2 roky WHO doporučuje aspoň 180 minut pohybu různé intenzity rozložených do dne. U ročních dětí se sedavý čas u obrazovky nedoporučuje vůbec a u dvouletých je strop také 1 hodina, méně je lepší. Jde o doporučení pro mladší sourozence, ne pro druhý stupeň.",
      tip: "Rodičům předškoláků stačí často hra venku, chůze a méně času v kočárku nebo u videa. WHO říká, že víc pohybu je lepší.",
      sources: [
        { name: "WHO: Guidelines on physical activity, sedentary behaviour and sleep for children under 5 years of age (2019, PDF)", url: WHO_U5_PDF },
        { name: "WHO: stránka publikace doporučení pro děti do 5 let (2019)", url: WHO_U5 },
        { name: "Ministerstvo zdravotnictví ČR: Kolik pohybu potřebujeme (23. 9. 2026)", url: MZ }
      ]
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
