# -*- coding: utf-8 -*-
"""Emit data/facts.js. Order is the append-only day schedule."""
from pathlib import Path

items = []

def add(**k):
    items.append(k)

add(
 id="rust-posilovani", kind="mytus", topic="Síla",
 image="images/rust-posilovani.svg",
 claim="Činky dětem růst do výšky neuberou.",
 myth="Když dítě posiluje, přestane růst.",
 means="Posilování znamená, že sval pracuje proti odporu. Odpor může být činka, guma, lavice nebo vlastní tělo při kliku a dřepu. U dětí nejde o rekordy, ale o učení pohybu. Tělo pořád roste do výšky podle dědičnosti, jídla a spánku. Silový trénink tenhle plán růstu nevypne.",
 why="Obava vznikla z toho, že u rostoucí kosti jsou růstové chrupavky měkčí než hotová kost. Vypadá to, jako by je zátěž mohla „zavřít“. Prospektivní studie dětského posilování ale poranění růstové chrupavky neukázaly. Stanovisko NSCA i britské UKSCA říká, že není vědecký důkaz, že by rozumné posilování zhoršilo růst nebo ubralo dospělou výšku. Naopak zátěž kostem pomáhá ukládat minerály.",
 leads="Dítě, které se posilování bojí, přijde o sílu, kterou pak potřebuje při doskocích, pádech i v běžném sportu. Když cvičí s někým, kdo hlídá techniku, a nezvedá maximum „na krev“, riziko je nízké a síla roste nad to, co by přinesl samotný věk. Metaanalýzy, na které se NSCA odvolává, našly střední až větší přírůstek síly.",
 tip="Domluvte si dvakrát týdně krátké kolo: dřepy ke židli, výstupy na schod, klik o stůl a přítah gumy. Dospělý je u toho a zastaví cvik, který dítě nezvládá čistě. Žádné závody, kdo zvedne nejvíc.",
 sources=[
  ("NSCA: Youth resistance training, stanovisko 2009 (PDF)", "https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"),
  ("UKSCA: position statement on youth resistance training (PDF)", "https://cdn.uksca.org.uk/assets/pdfs/UkscaIqPdfs/uksca-position-statement-youth-resistance-training-636830625999752322.pdf"),
 ])

add(
 id="chrupavka", kind="mytus", topic="Síla",
 image="images/chrupavka.svg",
 claim="Růstovou chrupavku neničí samotná činka, ale špatná technika a zvedání nadoraz.",
 myth="Každé posilování dětem ničí růstové ploténky.",
 means="Růstová chrupavka je měkčí místo u konce dlouhé kosti, kde kost ještě přirůstá. Je citlivější na opakované nárazy a na špatně vedený pohyb než hotová kost. To ale není totéž jako zákaz posilování. NSCA píše, že v prospektivních studiích dětského posilování se zranění téhle chrupavky neobjevilo.",
 why="Staré kazuistiky ze sedmdesátých a osmdesátých let popisovaly úrazy u dospívajících, kteří zvedali maximální váhy, měli špatnou techniku, nebo u nich nikdo dospělý nestál. Šlo o nehody z podmínek, ne o důkaz, že řízený trénink ploténky zavírá. Mladší děti mají růstovou chrupavku vůči některým střihovým silám dokonce odolnější než dospívající.",
 leads="Strach z plotének často vede k tomu, že dítě nedostane žádnou silovou průpravu a pak skáče a dopadá bez přípravy. Bezpečnější cesta je opačná: málo opakování na začátku, váha, kterou cvik ještě vypadá čistě, a dospělý, který zastaví soutěž. Maximální pokusy „kdo dá víc“ do školní tělocvičny nepatří.",
 tip="Až bude dítě chtít činky, začněte vlastní vahou a gumou. Jedno pravidlo pro celou rodinu: jakmile se záda kulatí nebo kolena sjíždějí dovnitř, váha je moc velká a cvik se zjednoduší.",
 sources=[
  ("NSCA: Youth resistance training, stanovisko 2009 (PDF)", "https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"),
 ])

add(
 id="sila-nad-vek", kind="fakt", topic="Síla",
 image="images/sila-nad-vek.svg",
 claim="Děti umí zesílit víc, než by jim přidal jen samotný růst.",
 myth="",
 means="I bez tréninku děti sílí, protože rostou. Proto krátký a lehký program nemusí být od růstu vůbec rozeznat. Když je ale zátěž dost dlouhá a dost výrazná, přibývá síla nad tenhle přirozený trend. NSCA to shrnuje tak, že děti a dospívající sílu zvýší, pokud má program dostatečnou intenzitu, objem i délku.",
 why="Sval i nervová soustava se učí zapojit víc vláken a lépe je časovat. U dětí je velká část přírůstku právě v tom „řízení“, ne v tom, že by sval najednou vypadal jako u kulturisty. Dvě metaanalýzy, které stanovisko cituje, měly průměrné velikosti účinku 0,57 a 0,75. To je v řeči výzkumu střední až větší posun.",
 leads="Dítě, které jen roste, má sílu svých vrstevníků. Dítě, které se navíc učí zvedat, tahat a držet, má rezervu pro sport, pro nošení batohu i pro pád, ze kterého se chce zvednout. Síla se ale bez opakování zase ztrácí směrem k tomu, co by dítě mělo jen z růstu. Proto má smysl vracet se k ní víc než jednou za sezonu.",
 tip="Vyberte čtyři cviky na celé tělo a dělejte je dvakrát týdně po dobu aspoň dvou měsíců. Zapisujte jen počet čistých opakování, ne kila na hrdinství. Až cvik vypadá lehce a čistě, přidejte opakování, ne skok ve váze.",
 sources=[
  ("NSCA: Youth resistance training, stanovisko 2009 (PDF)", "https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"),
 ])

add(
 id="dohled", kind="fakt", topic="Síla",
 image="images/dohled.svg",
 claim="Dětské posilování je podle NSCA poměrně bezpečné, když je někdo učí a hlídá.",
 myth="",
 means="Stanovisko NSCA staví bezpečnost na dvou slovech: dobře postavený a dohlížený program. Dítě nemá samo zkoušet, co unese. Dospělý vybere cvik, který odpovídá síle a koordinaci, a zastaví ho, když se rozpadá technika. V takovém rámci je posilování pro mládež poměrně bezpečné a sílu i výkon umí zlepšit.",
 why="Většina vážných příhod v literatuře nevznikla u řízeného cvičení, ale tam, kde se zvedalo maximum, technika byla špatná, nebo chyběl dohled. Růstová chrupavka je zranitelná právě při opakovaném špatném pohybu. Dohled není ozdoba. Je to podmínka, kvůli které se z rizika stává cvičení.",
 leads="Rodina, která nechá činky v garáži „ať si dítě zkusí“, hraje jinou hru než rodina, která cvičí spolu deset minut. Společné cvičení navíc drží techniku i náladu. Dítě, které cvičení baví a rozumí mu, u něj zůstane. Samotný zákaz ze strachu ho nepřipraví na sport, kde se skáče a dopadá.",
 tip="Cvičte ve stejné místnosti. Jeden dospělý komentuje jen jednu věc najednou, třeba „kolena nad špičky“. Když je v místnosti víc dětí, ať se střídají a neopravují se navzájem křikem.",
 sources=[
  ("NSCA: Youth resistance training, stanovisko 2009 (PDF)", "https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf"),
 ])

add(
 id="strecink", kind="mytus", topic="Zranění",
 image="images/strecink.svg",
 claim="Dlouhé statické protažení před sportem zraněním samo nezabrání.",
 myth="Když se před zápasem pořádně vytáhnu, nic si neudělám.",
 means="Statický strečink je pozice, ve které sval podržíte v protažení. Lidé od něj čekají, že sval „připraví“ a úraz se mu vyhne. Velká metaanalýza náhodných studií v British Journal of Sports Medicine to u strečinku nepotvrdila. Relativní riziko zranění bylo 0,963 a interval 0,846 až 1,095. Interval zahrnuje jedničku, tedy „bez rozdílu“.",
 why="Zranění při sportu často vzniká ve chvíli, kdy sval nestihne udržet kloub, nebo když je zatížení nové a velké. Dlouhé protažení tuhle pohotovost nezvýší. Naopak programy, které sval posílily, riziko snížily výrazně: relativní riziko 0,315, interval 0,207 až 0,480. Kombinované programy a cvičení rovnováhy také vycházely lépe než samotný strečink.",
 leads="Kdo před tréninkem jen stojí v předklonu, má pocit, že pro prevenci něco udělal, a přitom vynechal to, co ve studiích opravdu snižovalo úrazy. Protažení může patřit k večernímu uvolnění nebo k dlouhodobé pohyblivosti. Jako jediná pojistka před zápasem nestačí. Pojistka, která ve studiích fungovala, byla síla a příprava, která sílu a rovnováhu obsahuje.",
 tip="Před pohybem dejte pět minut chůze a pak dřepy, výpady a lehké poskoky. Dlouhé tahy „až to bolí“ si nechte na jindy, ne jako jedinou přípravu.",
 sources=[
  ("Lauersen, Bertelsen a Andersen, British Journal of Sports Medicine 2014", "https://pubmed.ncbi.nlm.nih.gov/24100287/"),
 ])

add(
 id="sila-zraneni", kind="fakt", topic="Zranění",
 image="images/sila-zraneni.svg",
 claim="Silový trénink ve studiích srazil sportovní zranění zhruba na třetinu.",
 myth="",
 means="Stejná metaanalýza, která u strečinku nenašla ochranu, našla u silového tréninku relativní riziko 0,315. Interval spolehlivosti byl 0,207 až 0,480, tedy celý pod jedničkou. Autoři to shrnuli tak, že silový trénink snížil sportovní zranění na méně než třetinu. Šlo o 25 studií, 26 610 lidí a 3 464 zranění.",
 why="Silnější sval a šlacha lépe podrží kloub, když přijde náhlá změna směru nebo dopad. Trénink také učí tělo zvládat zátěž, kterou by jinak potkalo poprvé až v zápase. Proto vycházel účinek u akutních úrazů i u úrazů z přetížení. Není to amulet. Je to opakovaná příprava tkáně na to, co ji pak čeká.",
 leads="Tým, který posiluje, nemá jistotu nulových úrazů. Má ale ve studiích výrazně míň úrazů než tým, který jen protahuje nebo jen hraje. Pro rodinu z toho plyne jednoduchá věc: část týdne má patřit síle, ne jen hře. Děti i dospělí. A postupně, ne jednorázovým „doháněním“ před turnajem.",
 tip="Vyberte dva dny, kdy se nehraje zápas, a dejte na ně dřep, výpad, přítah a výdrž břicha. Stačí tolik opakování, aby poslední byla těžká, ale pořád čistá.",
 sources=[
  ("Lauersen, Bertelsen a Andersen, British Journal of Sports Medicine 2014", "https://pubmed.ncbi.nlm.nih.gov/24100287/"),
 ])

add(
 id="rozcvicka", kind="fakt", topic="Rozcvička",
 image="images/rozcvicka.svg",
 claim="Rozcvička, která chrání, není jen klus. Obsahuje sílu, rovnováhu a dopady.",
 myth="",
 means="Program FIFA 11+ je rozcvička pro fotbal, ve které se běhá, ale taky se posiluje, balancuje a skáče s důrazem na dopad. Metaanalýza šesti studií u rekreačního a nižšího fotbalu našla u téhle novější verze incidence rate ratio 0,61, interval 0,48 až 0,77. To je zhruba o 39 % míň zranění. Starší, kratší verze FIFA 11 ten účinek neukázala.",
 why="Klasické proběhnutí zvedne tep, ale nenaučí koleno a kotník, jak dopadnout. 11+ přidává právě ty úkoly, při kterých se zranění v zápase stávají. Studie byly u lidí, kteří nehrají nejvyšší soutěž, a sledovaly hodiny na hřišti. Není to tedy slib pro profesionální kádr ani pro každý sport stejnými procenty. Je to důkaz, že obsah rozcvičky rozhoduje.",
 leads="Kdo před tréninkem jen dvakrát oběhne hřiště, je teplý, ale nepřipravený na změnu směru. Rodina i školní družstvo můžou okopírovat princip, i když nehrají fotbal: zahřát, pak výpady, stoj na jedné noze a pár kontrolovaných doskoků. Až potom hra.",
 tip="Sestavte si tříminutové kolečko a dejte ho na ledničku: chůze, výpad na každou nohu, stoj na jedné, a pět tichých doskoků. Děláte ho před každou hrou, ne jen když zbude čas.",
 sources=[
  ("Thorborg a spol., British Journal of Sports Medicine 2017 (PDF)", "https://bjsm.bmj.com/content/bjsports/51/7/562.full.pdf"),
 ])

add(
 id="kyselina", kind="mytus", topic="Svaly",
 image="images/kyselina.svg",
 claim="Bolest svalů druhý den nedělá kyselina mléčná, která v těle zůstala.",
 myth="Svaly bolí, protože jsou zalité kyselinou mléčnou.",
 means="Při tuhé práci sval tvoří laktát. Lidé tomu říkají kyselina mléčná a čekají, že právě ona bolí ještě zítra. Přehledy k opožděné svalové bolesti, zvané DOMS, tuhle teorii odmítají kvůli času. Hladina laktátu se vrací k původu zhruba do hodiny. Bolest na dotek a při pohybu přichází až později a často je nejhorší další den.",
 why="Kdyby šlo o laktát, bolelo by to nejvíc tam, kde ho vzniklo nejvíc. Přitom zkracující, soustředná práce laktát vyrábí víc a opožděnou bolest skoro nedělá. Brzdící, excentrická práce, třeba sběh z kopce, laktát zvedne míň a bolest ano. Klasický pokus s během po rovině a z kopce to ukázal už v osmdesátých letech a novější přehledy se o něj opírají.",
 leads="Kdo druhý den cítí svaly, nemá v nich „jed“ z poslední minuty tréninku. Má tkáň, která se potkala s neznámým brzděním. Protřepání a „vypocení kyseliny“ tenhle typ bolesti nevymaže. Pomůže spíš to, že příště podobnou zátěž přidáte po kouskách, a že bolest nečtete jako důkaz špatného tréninku.",
 tip="Až půjdete poprvé po dlouhé době z dlouhého kopce, zkraťte trasu. Druhý den čekejte citlivost, ne důkaz, že jste si zničili sval. Lehká procházka je v pořádku, další tvrdý sběh hned ne.",
 sources=[
  ("Mizumura a Taguchi, Journal of Physiological Sciences 2016", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10716961/"),
  ("Wilke a kol., International Journal of Molecular Sciences 2021", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8431437/"),
 ])

add(
 id="brzdeni", kind="fakt", topic="Svaly",
 image="images/brzdeni.svg",
 claim="Sval nejvíc bolí po pohybu, při kterém brzdí, ne po tom, při kterém jen tlačí.",
 myth="",
 means="Když sval pod zátěží povoluje a prodlužuje se, říká se tomu excentrická práce. Je to sběh, dosednutí do dřepu nebo spouštění činky. Právě tenhle typ pohybu, hlavně když je nový, souvisí s opožděnou bolestí. Soustředná práce, kdy sval jen zkracuje a zvedá, bolest druhý den spouští mnohem míň, i když je metabolicky náročná.",
 why="Při brzdění se část vláken a jejich obalů potká se silou, na kterou nejsou zvyklá. Sval a jeho čidla pak několik hodin až dní hlásí citlivost. Přehled v Journal of Physiological Sciences dodává, že viditelné poškození pod mikroskopem není nutná podmínka. Bolest umí vzniknout i cestou růstových faktorů v samotném vlákně. Poškození stačí, ale není jediná cesta.",
 leads="Trénink, který jen zvedá a nikdy nespouští, tělo na život nepřipraví. Schody dolů, doskok i položení nákupu jsou brzdění. Když je přidáte poprvé ve velkém, přijde bolest. Když je přidáváte často a po mále, tělo si zvykne a další stejná dávka už bolí míň. To není výmluva, to je důvod začínat kratší trasou.",
 tip="V jednom tréninku dejte vědomě pomalé spouštění: tři vteřiny dolů při dřepu ke židli. Pět opakování stačí. Druhý den si sval připomeňte procházkou, ne dalším kopcem.",
 sources=[
  ("Mizumura a Taguchi, Journal of Physiological Sciences 2016", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10716961/"),
 ])

add(
 id="lokalni-tuk", kind="mytus", topic="Tělo",
 image="images/lokalni-tuk.svg",
 claim="Sedy-lehy nespalují tuk z břicha. Tuk se neodebírá z místa, které zrovna cvičíte.",
 myth="Kdo maká na břicho, zhubne na břiše.",
 means="Představa zní lákavě: cvičím jednu partii a tuk vedle ní mizí. Říká se tomu lokální spalování. Metaanalýza 13 kontrolovaných studií u 1 158 lidí ve věku 14 až 71 let srovnávala procvičenou končetinu s tou druhou, která odpočívala. Souhrnný účinek byl −0,03, interval −0,10 až 0,05, p = 0,508. Rozdíl v tuku u svalu, který pracoval, se neukázal.",
 why="Sval při práci pálí palivo, které mu přinese krev, ne tukovou vrstvu, která leží nad ním jako sklad. Tuk se uvolňuje z tukových buněk do oběhu podle hormonů a celkové energetické bilance, ne podle toho, který sval se zrovna hýbe. Studie zahrnovaly různé programy i různé lidi a výsledek byl pořád stejný: lokální úbytek se nekonal.",
 leads="Hodina zkracovaček zpevní sval břicha, když je jich dost a technika drží. Břišní tuk tím sama neodebere. Kdo chce měnit množství tuku, potřebuje pohyb celého těla a to, kolik energie za den přijme a vydá. Kdo chce silnější střed těla kvůli zádům a sportu, sedy-lehy nebo lepší varianty pořád dávají smysl. Jen čekají jiný výsledek.",
 tip="Necvičte „partii na hubnutí“. Dejte do týdne chůzi nebo hru, která zadýchá, a dvakrát cviky na celé tělo včetně středu. Měřte oblečení a sílu, ne centimetry jednoho místa po týdnu.",
 sources=[
  ("Ramírez-Campillo a spol., Human Movement 2022", "https://doi.org/10.5114/hm.2022.110373"),
 ])

print("items", len(items))
Path("/tmp/facts_part1.py").write_text("ok")
# store as pickle-like by exec later; write json
import json
Path("/tmp/facts_part1.json").write_text(json.dumps(items, ensure_ascii=False), encoding="utf-8")
print("bytes", Path("/tmp/facts_part1.json").stat().st_size)
