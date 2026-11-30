# -*- coding: utf-8 -*-
import json
from pathlib import Path

items = json.loads(Path("/tmp/facts_part2.json").read_text(encoding="utf-8"))

def add(**k):
    items.append(k)

add(
 id="artritida", kind="fakt", topic="Klouby",
 image="images/artritida.svg",
 claim="Při osteoartróze pohyb bolest spíš zvládá, než by kloub dál ničil.",
 myth="",
 means="Osteoartróza je opotřebení kloubu, při kterém bolí pohyb i klid. Americká doporučení k pohybové aktivitě píšou, že pravidelný pohyb lidem s osteoartrózou pomáhá. Konkrétně 150 minut středně intenzivní aerobní aktivity týdně plus posilování zlepšuje zvládání bolesti, funkci a kvalitu života. Velmi vysoká nárazová zátěž u vrcholových sportovců už s vyšším rizikem osteoartrózy kyčle a kolena souvisí, hlavně kvůli zraněním.",
 why="Kloub potřebuje pohyb, aby se chrupavka proplachovala a sval kolem něj kloub držel. Když člověk z bolesti přestane chodit, sval slábne a další krok bolí víc. Běžná chůze a posilování jsou jiná dávka než roky profesionálních dopadů. Doporučení proto neodrazují od pohybu. Odrazují od představy, že klid kloub zachrání.",
 leads="Člověk, který s artrózou zůstane na židli, ztratí sílu a sebeobsluhu rychleji než člověk, který chodí a posiluje v mezích bolesti. Bolest je signál k úpravě cviku, ne automaticky k konci pohybu. Plán při silné bolesti patří k lékaři nebo fyzioterapeutovi. Princip ze směrnic je ale jasný: hýbat se.",
 tip="Začněte deseti minutami chůze po rovině a dvěma dny, kdy posílíte stehna o židli. Když bolest druhý den není horší než obvykle, minutu přidejte. Nechoďte do kopce s doskoky.",
 sources=[
  ("U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)", "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"),
 ])

add(
 id="tehotenstvi-klid", kind="mytus", topic="Těhotenství",
 image="images/tehotenstvi-klid.svg",
 claim="Zdravé těhotenství není důvod přestat se hýbat.",
 myth="Těhotná má ležet a šetřit se.",
 means="Americká gynekologicko-porodnická společnost ACOG píše, že při zdravém a běžně probíhajícím těhotenství je bezpečné v pohybu pokračovat nebo s ním začít. Pohyb nezvyšuje riziko samovolného potratu, nízké porodní hmotnosti ani předčasného porodu. WHO dochází k podobnému závěru: u žen bez kontraindikace pohyb nesouvisí s vyšším výskytem potratu, mrtvorozenosti ani komplikací porodu.",
 why="Stará rada „šetři se“ vznikla v době, kdy se každý otřes bral jako hrozba. Novější souhrny studií ukazují opak u běžné zátěže. Svaly, srdce i záda pracují dál a plod z klidu matky výhodu nemá. Výjimky existují. Krvácení, bolest na hrudi, závrať nebo pravidelné stahy jsou důvod hned přestat a zavolat lékaři. Plán patří do prenatální poradny.",
 leads="Žena, která z těhotenství udělá klid na lůžku bez důvodu, ztrácí kondici, hůř spí a záda ji bolí víc. Žena, která chodí a plave, si drží sílu na porod i na měsíce po něm. Není to závod. Je to pokračování obyčejného pohybu, který tělo zná, nebo velmi pozvolný start.",
 tip="Pokud lékař neřekl jinak, jděte spolu na svižnou procházku, při které ještě jde mluvit. Když se objeví krvácení, bolest hlavy, otok lýtka nebo pravidelné stahy, procházka končí a volá se poradna.",
 sources=[
  ("ACOG: Exercise During Pregnancy", "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"),
  ("WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)", "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"),
 ])

add(
 id="tehotenstvi-davka", kind="fakt", topic="Těhotenství",
 image="images/tehotenstvi-davka.svg",
 claim="V těhotenství stačí jako základ 150 minut svižného pohybu týdně, klidně po kouskách.",
 myth="",
 means="WHO i ACOG doporučují ženám bez komplikací aspoň 150 minut středně intenzivní aerobní aktivity za týden. Střední intenzita znamená, že tep stoupne, člověk se může zpotit a ještě mluví, ale nezpívá. 150 minut se dá rozdělit na pětkrát 30 minut nebo na desetiminutové kusy. Kdo začíná, může podle ACOG začít na 5 minutách denně a každý týden přidat 5 minut, dokud se nedostane na 30.",
 why="Tahle dávka je stejný řád jako u ostatních dospělých a studie, ze kterých WHO vychází, u ní vidí přínos bez nárůstu rizik, o která jde rodičům. Kratší kusy se sčítají, protože tělo nerozlišuje, jestli pohyb přišel v jednom bloku. Pozvolný start chrání ženu, která před těhotenstvím nesportovala, před skokem, na který není zvyklá.",
 leads="150 minut není maraton. Je to třeba procházka svižným tempem většinu dní. ACOG mezi přínosy uvádí úlevu od bolesti zad a zácpy a to, že pohyb může snížit riziko těhotenské cukrovky, preeklampsie a císařského řezu. Slovo „může“ je ve zdroji schválně. V podkladech WHO vyšlo u těhotenské cukrovky relativní riziko 0,71.",
 tip="Napište na ledničku pět procházek. Když je den divoký, udělejte dvakrát deset minut. Partner může jít s sebou a hlídat, že ještě jde souvisle mluvit.",
 sources=[
  ("ACOG: Exercise During Pregnancy", "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"),
  ("WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)", "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"),
 ])

add(
 id="naznak", kind="fakt", topic="Těhotenství",
 image="images/naznak.svg",
 claim="Po prvním trimestru necvičte vleže na zádech. Děloha tlačí na žílu k srdci.",
 myth="",
 means="WHO mezi bezpečnostními zásadami uvádí vyhnout se cvičení vleže na zádech po prvním trimestru. ACOG vysvětluje proč: děloha v té poloze tlačí na velkou žílu, která vrací krev k srdci. Dlouhé nehybné stání zase nechává krev hromadit v nohou. Obojí může na chvíli snížit krevní tlak a přivodit slabost.",
 why="Žíla, která sbírá krev z dolní poloviny těla, běží pod dělohou. Když na ni leží váha, průtok klesne a srdce má míň krve k vypumpování. V prvních měsících je děloha ještě malá, proto WHO mluví o době po prvním trimestru. ACOG radí vyhýbat se dlouhému ležení na zádech i dlouhému stání v klidu, jak to jen jde.",
 leads="Cviky „leh na zádech a zvedej nohy“ do pozdějšího těhotenství nepatří. Patří tam cviky na boku, vsedě, v kleku nebo ve stoji. Když se ženě v lehu zatočí hlava, stačí překulit se na bok. Není to panika. Je to mechanika cév, která se dá obejít polohou.",
 tip="Cvičte spolu na boku nebo o zeď, ne na zádech na koberci. Když si žena potřebuje lehnout, ať je pod zády polštář a ramena výš, nebo ať je na boku.",
 sources=[
  ("WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)", "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"),
  ("ACOG: Exercise During Pregnancy", "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"),
 ])

add(
 id="klouby-tehotenstvi", kind="fakt", topic="Těhotenství",
 image="images/klouby-tehotenstvi.svg",
 claim="V těhotenství jsou vazy volnější a těžiště jinde, proto jsou výskoky a klasické kolo rizikovější.",
 myth="",
 means="ACOG popisuje, že hormony v těhotenství uvolňují vazy. Klouby jsou pohyblivější a snáz se zraní, takže se mají vynechat trhavé a výskokové pohyby. Rostoucí břicho zároveň posouvá těžiště dopředu. Pánev a bedra nesou víc a rovnováha je horší. Proto je na obyčejném kole větší riziko pádu než na rotopedu.",
 why="Volnější vaz nebolí hned, ale pustí kloub dál, než je zvyklý. Když k tomu přidáte odraz nebo pád, šlacha a vaz dostanou ránu, kterou by jindy udržely. Posunuté těžiště znamená, že schod nebo obrubník, který žena dřív ani nevnímala, najednou stačí k pádu. Voda při plavání část váhy nese, proto ACOG plavání mezi šetrné volby řadí.",
 leads="Těhotenství není zákaz pohybu. Je zákaz zbytečného rizika pádu a nárazu do břicha. Kontaktní sporty, sjezd, gymnastika a potápění s přístrojem ACOG výslovně odkládá. Chůze, plavání a rotoped zůstávají. Boty s dobrou podrážkou a rovný povrch jsou součást cvičení, ne móda.",
 tip="Vyměňte kolo venku za rotoped nebo za procházku. Skákejte až po šestinedělí, pokud lékař neřekne jinak. Doma ukliďte kabely z cesty.",
 sources=[
  ("ACOG: Exercise During Pregnancy", "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy"),
 ])

add(
 id="panevni", kind="fakt", topic="Těhotenství",
 image="images/panevni.svg",
 claim="Svaly pánevního dna se v těhotenství dají cvičit každý den, aby míň hrozil únik moči.",
 myth="",
 means="WHO u těhotných a u žen po porodu uvádí, že cvičení pánevního dna lze dělat denně, aby se snížilo riziko úniku moči. Je to vedle 150 minut aerobního pohybu a vedle posilování, ne místo nich. Po císařském řezu se má pohyb vracet postupně a po poradě s lékařem.",
 why="Pánevní dno je skupina svalů, která drží močový měchýř a další orgány a při kašli nebo zátěži se stáhne. Těhotenství a porod tuhle skupinu zatíží vahou i průchodem dítěte. Cílené stahy ji učí zapnout se včas. Není to vidět zvenku, proto se cvik snadno vynechá, ačkoli zabere minutku.",
 leads="Žena, která dno necvičí, častěji řeší únik při smíchu nebo při zvednutí dítěte. Cvik to neumí slíbit každé, ale doporučení ho dává právě jako prevenci. Po císařském řezu se nespěchá s během. Spěchá se s tím, zeptat se, kdy smí začít aspoň jemné stahy a chůze.",
 tip="Naučte se stah „jako když zadržíte plyny i moč“, vydržte pár vteřin a pusťte. Desetkrát denně, klidně u mytí nádobí. Když to bolí nebo nejde poznat, požádejte poradnu o fyzioterapeuta.",
 sources=[
  ("WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)", "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"),
 ])

add(
 id="chuze-pady", kind="mytus", topic="Stárnutí",
 image="images/chuze-pady.svg",
 claim="Samotná pomalá procházka pádům se zraněním nestačí.",
 myth="Kdo chodí, spadnout nemůže.",
 means="Americká doporučení upozorňují, že samotná chůze nízké intenzity riziko zranění a zlomenin z pádů nejspíš nesnižuje. Nejlépe vycházejí programy z více složek: posilování, rovnováha, někdy nácvik chůze a středně intenzivní pohyb. WHO proto lidem od 65 let přidává aspoň tři dny v týdnu cvičení rovnováhy a síly, aby se zlepšila soběstačnost a pádům se předcházelo.",
 why="Pád často přijde ve chvíli, kdy se tělo zakymácí a sval nohy nestihne přitáhnout. Pomalá chůze po rovné cestě tenhle reflex neučí. Stoj na jedné noze, vstávání ze židle a chůze pata–špička ano. Síla stehen pak dá energii vstát a krok zachránit. Bez nich je chůze příjemná, ale pojistka chybí.",
 leads="Prarodič, který „přece chodí každý den“, může stejně spadnout doma o koberec. Chůze je základ pro srdce a náladu. K pádům se musí přilepit pár minut rovnováhy a síly. CDC jako příklady uvádí chůzi pata–špička a vstávání ze sedu. Když na 150 minut aerobního pohybu zdraví nestačí, platí být aktivní podle možností, ne nedělat nic.",
 tip="Ke každé procházce přilepte u linky jednu minutu: vstát ze židle bez rukou pětkrát a stát na jedné noze u stolu. Třikrát v týdnu. Ruce jsou připravené chytit se, ne opírat se pořád.",
 sources=[
  ("U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)", "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"),
  ("WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)", "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"),
  ("CDC: pohyb pro lidi od 65 let", "https://www.cdc.gov/physical-activity-basics/guidelines/older-adults.html"),
 ])

add(
 id="rovnovaha", kind="fakt", topic="Stárnutí",
 image="images/rovnovaha.svg",
 claim="Od pětašedesáti patří rovnováha do týdne stejně jako chůze.",
 myth="",
 means="WHO doporučuje lidem od 65 let stejnou aerobní dávku jako mladším dospělým a k tomu aspoň dva dny posilování. Navíc aspoň tři dny rozmanitého cvičení, které zdůrazní rovnováhu a sílu, aby se zlepšila soběstačnost a předcházelo se pádům. CDC to překládá do příkladů: chůze pata–špička a vstávání ze sedu, vedle 150 minut střední aktivity.",
 why="S věkem se zhoršuje cit v chodidle, rychlost záškubu svalu i síla, která pád vyrovná. Rovnovážné cviky tyhle tři věci znovu trénují v bezpečí, ne až na schodech. Tři dny nejsou náhoda. Jde o opakování, bez kterého se rovnováha neudrží, podobně jako se neudrží síla. Jeden nedělní výlet to nenahradí.",
 leads="Rodina, která seniorovi zařídí jen „ať jde ven“, splní půlku rady. Druhá půlka je krátká a dá se dělat v kuchyni. Kdo rovnováhu trénuje, déle si sám dojde na záchod, do obchodu a ze židle. To je soběstačnost, ne sportovní výkon.",
 tip="Dejte na ledničku tři tečky v týdnu. V ten den se u stolu udělá stoj na jedné noze na každou stranu a pět vstávání ze židle. Až to jde jistě, teprve pusťte oporu na pár vteřin.",
 sources=[
  ("WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)", "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"),
  ("CDC: pohyb pro lidi od 65 let", "https://www.cdc.gov/physical-activity-basics/guidelines/older-adults.html"),
 ])

add(
 id="sezeni", kind="fakt", topic="Sezení",
 image="images/sezeni.svg",
 claim="I pomalá chůze místo sezení se podle WHO počítá jako zdravotní zisk.",
 myth="",
 means="Sedavé chování je bdělý čas vsedě, vleže nebo v polosedě s velmi nízkým výdejem, pod zhruba 1,5 násobku klidové energie. WHO říká, ať dospělí, starší lidé i těhotné tenhle čas omezí a nahradí ho pohybem jakékoli intenzity, včetně lehké. Pomalá chůze už do sedavého chování nepatří. U dětí se má omezit hlavně rekreační čas u obrazovek.",
 why="Dlouhé sezení drží svaly vypnuté a krevní oběh pomalý. Lehký pohyb to přeruší, i když se u něj nezadýcháte. Směrnice zároveň neznají jedno číslo hodin, které by bylo bezpečné pro všechny, protože riziko závisí i na tom, kolik středního a intenzivního pohybu člověk stihne. Kdo sedí skoro pořád, má podle WHO dělat středního a intenzivního pohybu víc, než je běžné doporučení.",
 leads="Večerní trénink nevymaže celý den na židli. Pomůže, ale mezery mezi sezením taky. Rodina, která při filmu jednou vstane a projde se po bytě, plní přesně tuhle radu. Není potřeba hodina. Je potřeba vyměnit kus sezení za jakýkoli pohyb.",
 tip="Ke každé reklamě nebo ke každé kapitole učení vstaňte a dojďte si pro vodu. Domluvte se, že u jídla telefony leží v jiné místnosti, ať sezení u obrazovky nesplyne s večeří.",
 sources=[
  ("WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)", "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"),
  ("WHO: Physical activity, přehled faktů", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"),
 ])

add(
 id="kratke-useky", kind="fakt", topic="Návyky",
 image="images/kratke-useky.svg",
 claim="I pár minut se počítá. Podmínka „aspoň deset minut v kuse“ už neplatí.",
 myth="",
 means="Starší doporučení chtěla, aby se aerobní pohyb sčítal jen v blocích od deseti minut. WHO v podkladech z roku 2020 tuhle podmínku zrušila. Je střední jistota, že pohyb jakékoli délky souvisí s lepšími zdravotními výsledky. Americká směrnice z roku 2018 říká totéž: i krátká epizoda, třeba vyjít pár pater, se do součtu počítá. Jakékoli množství je lepší než žádné.",
 why="Dřív se myslelo, že tělo potřebuje nejdřív „naskočit“ a teprve potom pohyb něco dělá. Měření pohybovými čidly ukázala, že i krátké úseky střední a vysoké intenzity jdou do celkového prospěchu. Desetiminutové pravidlo proto lidi od pohybu spíš odhánělo. Kdo neměl souvislou půlhodinu, měl pocit, že nemá smysl začínat.",
 leads="Schody do bytu, cesta na zastávku a dvouminutová hra s dítětem nejsou zbytky. Jsou to kusy týdne. Pořád platí, že víc pohybu udělá víc, a že dospělý míří k 150 až 300 minutám střední intenzity. Ale cesta k tomu může být poskládaná z drobků, ne z jediného hrdinského tréninku.",
 tip="Dejte si dnes tři krátké kusy: schody, procházka kolem bloku a večerní dřepy. Zapište je čárkou. Na konci týdne uvidíte, že drobky udělaly součet.",
 sources=[
  ("WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)", "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"),
  ("U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)", "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"),
 ])

Path("/tmp/facts_part3.json").write_text(json.dumps(items, ensure_ascii=False), encoding="utf-8")
print("n", len(items))
