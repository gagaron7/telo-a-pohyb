# -*- coding: utf-8 -*-
import json
from pathlib import Path

items = json.loads(Path("/tmp/facts_part3.json").read_text(encoding="utf-8"))

def add(**k):
    items.append(k)

add(
 id="test-reci", kind="fakt", topic="Návyky",
 image="images/test-reci.svg",
 claim="Střední tempo poznáte tak, že ještě mluvíte a už nezpíváte.",
 myth="",
 means="Britská NHS popisuje střední intenzitu větou: ještě dokážete mluvit, ale nezazpíváte slova písničky. Dech i tep jsou rychlejší a je vám tepleji. Ministerstvo zdravotnictví ČR používá stejnou pomůcku a vysokou intenzitu pozná podle toho, že se dýchá zhluboka a rychle a bez zastavení zvládnete jen pár slov. Nemusíte mít hodinky.",
 why="Intenzita není rychlost na displeji. Je to poměr vaší práce k tomu, co vaše tělo zrovna umí. Stejná chůze je pro někoho střední a pro trénovaného lehká. Řeč to změří bez přístroje, protože dech, který zbývá na větu, odpovídá tomu, kolik kyslíku svaly právě berou. Proto se tahle zkouška objevuje i v radách pro těhotné u ACOG.",
 leads="Kdo celou procházku zpívá, je spíš na lehké intenzitě. Ta pořád nahrazuje sezení, ale do 150 minut střední intenzity se nepočítá celá. Kdo nemůže říct větu, je výš a takovou dávku stačí mít kratší: ve směru WHO odpovídá 75 minut vysoké intenzity 150 minutám střední. Rodina si tím srovná tempo, aniž by někdo musel „držet krok“ s nejrychlejším.",
 tip="Jděte spolu a vyprávějte, co bylo ve škole. Když věta jde a písnička ne, jste ve středním tempu. Když zpíváte, přidejte do kroku. Když věta nejde, zpomalte.",
 sources=[
  ("NHS: Benefits of exercise", "https://www.nhs.uk/live-well/exercise/exercise-health-benefits/"),
  ("Ministerstvo zdravotnictví ČR: Kolik pohybu potřebujeme", "https://ministerstvozdravotnictvi.cz/magazin/pohyb/kolik-pohybu/"),
 ])

add(
 id="jeste-dnes", kind="fakt", topic="Nálada a spánek",
 image="images/jeste-dnes.svg",
 claim="Jeden úsek pohybu umí ještě tentýž den ztišit úzkost a zlepšit kus myšlení.",
 myth="",
 means="Americká doporučení říkají, že jediné sezení středního až intenzivního pohybu může ještě v ten den snížit krevní tlak, zlepšit citlivost na inzulin, zlepšit spánek, zmírnit příznaky úzkosti a zlepšit některé poznávací funkce. Při pravidelnosti jsou tyhle změny většinou větší. Snížení rizika nemocí přichází v řádu dnů až týdnů, ne až po letech.",
 why="Pohyb hned mění průtok krve, hormony stresu i to, jak mozek filtruje podněty. Není potřeba čekat, až se změní váha nebo vytrvalost. Část účinku je chemie jednoho odpoledne. Proto má smysl vyjít ven i v den, kdy „už to nestihnete pořádně“. Krátký živý pohyb není záloha. Je to dnešní dávka.",
 leads="Dítě před písemkou nebo dospělý před těžkým rozhovorem nemusí čekat na změnu kondice. Procházka nebo hra ještě ten den umí ubrat úzkost a srovnat pozornost. Není to léčba úzkostné poruchy. Je to páka, kterou máte po ruce a kterou směrnice berou vážně. Když se opakuje, přidá se i lepší spánek a trvalejší klid krevního tlaku.",
 tip="Než otevřete úkol, který vám svírá žaludek, dejte deset minut svižné chůze nebo hry na schodech. Všimněte si nálady předtím a potom. Nic nezapisujte, jen to srovnejte.",
 sources=[
  ("U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)", "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"),
 ])

add(
 id="spanek-kvalita", kind="fakt", topic="Nálada a spánek",
 image="images/spanek-kvalita.svg",
 claim="Pravidelný střední pohyb zkracuje usínání a přidává hluboký spánek.",
 myth="",
 means="Americká doporučení označují za silný důkaz, že střední až intenzivní pohyb zlepšuje kvalitu spánku u dospělých. Zkracuje čas, než člověk usne, i čas, kdy je po usnutí vzhůru. Umí přidat hluboký spánek a ubrat denní ospalost. WHO doplňuje, že spánek zlepšují jak jednotlivé úseky pohybu, tak pravidelná aktivita.",
 why="Tělo, které přes den pracovalo, má jasnější rozdíl mezi dnem a nocí. Teplota, hormony a únava svalů se srovnají do vlny, která večer klesá. Proto spánek není jen „vypnutí hlavy“. Je to dohra dne. Když den nemá žádný živější pohyb, vlna je plošší a usínání se táhne.",
 leads="Člověk, který chce spát a přitom celý den sedí, řeší jen večerní rituál. Rituál pomáhá, ale chybí mu denní práce těla. Rodina, která odpoledne jde ven, má večer fyziologický důvod být unavená správným způsobem. Není to prášek. Je to opakování většiny dní, ne jeden hrdinský výlet.",
 tip="Dejte pohyb do odpoledne nebo do podvečera a večer už jen klid. Držte podobnou hodinu vstávání i o víkendu. Ráno světlo, odpoledne kroky.",
 sources=[
  ("U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)", "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"),
  ("WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)", "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"),
 ])

add(
 id="nalada", kind="fakt", topic="Nálada a spánek",
 image="images/nalada.svg",
 claim="Pohyb umí zmírnit příznaky úzkosti ještě dnes a příznaky deprese spíš s pravidelností.",
 myth="",
 means="WHO řadí zmírnění příznaků deprese a úzkosti mezi hlavní přínosy pohybu u dospělých. Americká doporučení rozlišují tempo: jedno cvičení může úzkost ztišit ještě ten den, zatímco ústup depresivních příznaků se objevuje spíš tehdy, když se pohyb opakuje. Není to náhrada pomoci, když je člověku dlouho těžko.",
 why="Úzkost je často tělesná: tep, dech, napětí. Pohyb těm signálům dá úkol a pak je nechá opadnout. Depresivní příznaky souvisejí s delším rytmem spánku, aktivity a odměny, proto jedna procházka nestačí jako celý plán. Opakování ten rytmus vrací. Proto směrnice mluví o příznacích, ne o vyléčení diagnózy.",
 leads="Špatný den se dá zmenšit deseti minutami venku. Špatné týdny potřebují, aby pohyb v kalendáři zůstal, i když se nechce. Když smutek nebo úzkost trvají, pohyb je jedna věc a druhá je říct to někomu a zajít k lékaři. Jedno nevylučuje druhé. Čekat, že sport depresi „zažene“, a proto nevyhledat pomoc, je opačná chyba.",
 tip="Domluvte se, že ve špatný den jdete spolu kolem bloku, bez řečí o výkonu. Když je těžko několik týdnů, pohyb nechte a k němu přidejte rozhovor s dospělým nebo s lékařem.",
 sources=[
  ("WHO: Physical activity, přehled faktů", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"),
  ("U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)", "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"),
 ])

add(
 id="deti-60", kind="fakt", topic="Děti",
 image="images/deti-60.svg",
 claim="Dětem WHO počítá v průměru hodinu živějšího pohybu denně, součet za celý týden.",
 myth="",
 means="Pro věk 5 až 17 let WHO doporučuje v průměru 60 minut středního až intenzivního pohybu denně, většinou aerobního, v součtu za týden. Není to příkaz mít každý den přesně stejných šedesát minut. Podklady říkají, že studie používaly práh průměru, ne minimum v každém jednotlivém dni. Alespoň tři dny v týdnu má být pohyb intenzivní a má posilovat svaly a kosti.",
 why="Srdce, kost i mozek dětí reagují na součet a na občasnou vyšší intenzitu, ne na to, jestli neděle vyšla přesně jako úterý. Průměr dovolí, aby jeden den pršelo a druhý se dohnalo. Tři dny síly a kostí zůstávají, protože právě ty tkáně potřebují opakovaný signál, ne jen jednu dlouhou procházku.",
 leads="Rodina, která se trápí, že ve středu „nebyla hodina“, může klidně přidat ve čtvrtek. Rodina, která má jen nedělní výlet, průměr nesplní a mine i tři dny síly. Praktický účet je 7 krát 60, tedy 420 minut týdně, plus skoky nebo lezení aspoň třikrát. Americké CDC pro věk 6 až 17 let formuluje cíl přísněji jako 60 minut každý den. Oba směry se shodnou na tom, že hodina živého pohybu je měřítko, ne strop.",
 tip="V neděli večer sečtěte minuty, kdy dítě opravdu zadýchalo nebo skákalo. Když je součet pod 420, příští den přidejte cestu do školy pěšky a deset minut hry před večeří.",
 sources=[
  ("WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)", "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"),
  ("CDC: doporučený pohyb podle věku", "https://www.cdc.gov/physical-activity-basics/guidelines/"),
 ])

add(
 id="predskolaci", kind="fakt", topic="Děti",
 image="images/predskolaci.svg",
 claim="Předškolák potřebuje za den aspoň tři hodiny různého pohybu, z toho hodinu živějšího.",
 myth="",
 means="WHO pro děti ve věku 3 až 4 roky doporučuje aspoň 180 minut různých pohybových aktivit denně. Z toho aspoň 60 minut má být střední až vysoká intenzita, rozložená do dne, a víc je lepší. Sedavý čas u obrazovky nemá přesáhnout hodinu a méně je lepší. U dětí od jednoho do dvou let je také aspoň 180 minut pohybu různé intenzity. U ročních se obrazovka nedoporučuje vůbec a u dvouletých je strop hodina.",
 why="Malé dítě se učí svět pohybem. Hodina „kroužku“ tenhle účet nesplní, protože zbylé hodiny v kočárku nebo u videa ho přebijí. Živější kus, běh a hra, zatíží srdce a kosti. Zbytek může být lezení, chůze a obyčejné hraní. Obrazovka ten čas nenahradí, proto má strop už v předškolním věku, přísnější než později.",
 leads="Rodič školáka, který má mladšího sourozence, často řeší pohyb až na druhém stupni. Tahle rada je pro mladšího. Tři hodiny nejsou trénink. Jsou to hry venku, cesta pěšky a míň času připoutaný v kočárku. Když obrazovka svítí celé odpoledne, 180 minut pohybu se do dne nevejde.",
 tip="Dopoledne hřiště, odpoledne aspoň jedna hra, při které dítě běhá. Obrazovku měřte kuchynskou minutkou a skončete dřív než u hodiny. Kočárek nechte na dlouhé rovné cestě složený, ať jde samo.",
 sources=[
  ("WHO: doporučení pro děti do 5 let, 2019 (PDF)", "https://iris.who.int/server/api/core/bitstreams/60a1cbaa-2bef-4251-9557-e52ce22112b3/content"),
 ])

add(
 id="konkretni-sval", kind="fakt", topic="Svaly",
 image="images/konkretni-sval.svg",
 claim="Posílí jen sval, který opravdu pracuje. Ostatní se vezou.",
 myth="",
 means="Americká doporučení píšou, že účinek posilování je omezený na svaly, které právě dělají práci. Proto se mají procvičit nohy, boky, záda, břicho, hrudník, ramena i paže. Odpor může být činka, guma nebo vlastní tělo, třeba klik nebo šplh. Není potřeba posilovna. Je potřeba, aby v týdnu přišel signál na každou velkou partii.",
 why="Sval roste a sílí tam, kde opakovaně táhne nebo brzdí. Sousední sval o tom nedostane zprávu. Kdo celý rok dělá jen břicho, má silnější břicho a pořád slabé nohy na schody. Kdo jen běhá, má vytrvalost a pořád slabý úchop i záda na zvednutí dítěte. Specifičnost je důvod, proč „nějaký pohyb“ sílu celého těla nezajistí.",
 leads="Dospělým WHO i americké směrnice říkají aspoň dva dny v týdnu na všechny hlavní skupiny. Dětem aspoň tři dny v rámci jejich pohybu. Rodina to složí z věcí, které už doma jsou: židle, schod, guma, nákup. Dva dny po dvaceti minutách přebijí jeden náhodný víkend v posilovně jednou za měsíc.",
 tip="Sepište sedm partii a ke každé jeden domácí cvik. V úterý a v pátek je projděte. Když cvik jde snadno dvanáctkrát, zpomalte spouštění, nepřidávejte hned druhou sadu.",
 sources=[
  ("U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)", "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"),
  ("WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)", "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"),
 ])

add(
 id="zvolna", kind="fakt", topic="Zranění",
 image="images/zvolna.svg",
 claim="Zranění často udělá skok v dávce, ne pohyb sám.",
 myth="",
 means="Americká doporučení píšou, že riziko úrazu kostí, svalů a kloubů souvisí s mezerou mezi tím, co tělo umí, a tím, co po něm najednou chcete. Když se má dávka zvýšit, má se zvýšit postupně, ať je startovní úroveň jakákoli. Neaktivní lidé mají začít nízko a pomalu: nižší intenzita, pak častěji, pak déle.",
 why="Tkáň se přizpůsobuje zátěži, kterou opakuje. Nová dávka, která je o kus dál, přijde dřív, než se vaz, šlacha a kost stihnou předělat. Proto stejný výlet, který zvládne člověk zvyklý chodit, zraní člověka, který vstal z gauče rovnou na horu. Postup není slabost. Je to způsob, jak mezeru zmenšit dřív, než skočí.",
 leads="Pondělní předsevzetí „od zítra každý den hodinu“ je častý scénář úrazu i konce motivace. Lepší je tento týden polovina toho, co chcete za měsíc. Platí to pro děti, které po zimě naskočí do kroužku, i pro dospělé po nemoci. Návrat po pauze je nový start, ne pokračování tam, kde jste skončili v létě.",
 tip="Zvyšujte za týden jen jednu věc: buď minuty, nebo tempo, nebo váhu. Ne všechny tři. Když druhý den bolest mění chůzi, vraťte se o krok, nepřidávejte.",
 sources=[
  ("U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)", "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"),
 ])

add(
 id="propriocepce", kind="fakt", topic="Zranění",
 image="images/propriocepce.svg",
 claim="Cvičení rovnováhy ve studiích snižovalo sportovní zranění zhruba na polovinu.",
 myth="",
 means="V metaanalýze Lauersena a kolegů mělo cvičení propriocepce, tedy vnímání polohy a rovnováhy, relativní riziko zranění 0,550. Interval byl 0,347 až 0,869. To je zhruba polovina rizika proti srovnání, i když interval je širší než u silového tréninku. Není to nula. Je to posun, který se ve studiích opakoval.",
 why="Kotník a koleno se zraní, když tělo pozdě zjistí, že se kloub hýbe špatným směrem. Rovnovážné cviky tenhle odhad trénují na malé ploše a v bezpečí. Sval se naučí přitáhnout dřív, než je pozdě. Proto se rovnováha objevuje i v rozcvičkách typu FIFA 11+, které zranění ve fotbale snižovaly. Není to jen stoj na jedné noze pro seniory.",
 leads="Hráč, který jen běhá a nikdy nestojí na jedné noze, má rychlost a nemá pojistku při doskoku. Dvě minuty rovnováhy po tréninku jsou levnější než týden bez kotníku. Děti je berou jako hru. Dospělí je berou jako nudu, dokud si nevzpomenou na poslední výron.",
 tip="Po každé hře stůjte na jedné noze, až napočítáte do dvaceti, a pak na měkkém polštáři do deseti. Když to jde, zavřete oči jen na tři vteřiny a hned je otevřete.",
 sources=[
  ("Lauersen, Bertelsen a Andersen, British Journal of Sports Medicine 2014", "https://pubmed.ncbi.nlm.nih.gov/24100287/"),
 ])

add(
 id="kosti-90", kind="fakt", topic="Kosti",
 image="images/kosti-90.svg",
 claim="Úbytek hustoty kostí umí pohyb zpomalit. Změny ve studiích začínají už kolem 90 minut týdně.",
 myth="",
 means="Americká doporučení píšou, že častý úbytek hustoty kostí s věkem lze pravidelným pohybem zpomalit. Platí to pro programy aerobního pohybu, posilování a aktivit, které kost zatěžují, ve střední nebo vysoké intenzitě. Rozptyl dávek ve studiích je široký. Podstatné změny podle textu začínají už kolem 90 minut týdně.",
 why="Kost, která cítí tah a náraz, zpomalí odbourávání a podrží víc minerálů. Devadesát minut není celý týden v posilovně. Jsou to třeba tři půlhodiny svižné chůze, tance nebo cvičení se zátěží. Věta se týká zpomalení úbytku, ne toho, že by 90 minut splnilo všechny ostatní cíle. Pro srdce dospělých pořád platí 150 až 300 minut.",
 leads="Člověk po čtyřicítce, který „už nemá čas na sport“, může kosti pořád něco dát třemi kratšími okny. Není to omluva, proč nedělat víc. Je to práh, od kterého už studie vidí změnu na kosti. Kdo přidá i posilování, trefí zároveň sval, který kost tahá a při pádu ji chrání.",
 tip="Třikrát týdně 30 minut: jednou svižná chůze, jednou schody nebo poskoky, jednou činka nebo guma. Zapište to jako tři kostičky v kalendáři, ne jako předsevzetí.",
 sources=[
  ("U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)", "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"),
 ])

add(
 id="obrazovka", kind="fakt", topic="Děti",
 image="images/obrazovka.svg",
 claim="U dětí víc sezení souvisí s kratším spánkem. Večerní obrazovka je nejsnazší kus, který jde ubrat.",
 myth="",
 means="WHO u dětí a dospívajících spojuje větší množství sezení s větším množstvím tělesného tuku, horší zdatností, horším chováním vůči druhým a s kratším spánkem. Doporučení zní sezení omezit, zejména rekreační čas u obrazovek. Přesný minutový strop pro věk 5 až 17 let z důkazů nevyčíslili. U předškoláků strop je: hodina, a méně je lepší.",
 why="Sezení u obrazovky často sahá do hodiny, kdy má tělo zhasínat. Světlo a příběh drží pozornost vzhůru a svaly mezitím nedostaly denní práci, po které se lépe usíná. V podkladech WHO delší čas u televize a u obrazovek souvisel s kratším spánkem. U počítačových her se v citovaném přehledu stejná souvislost nenašla, takže nejde o každé kliknutí stejně. Širší závěr o sezení a spánku ale zůstává.",
 leads="Rodina, která večer nechá video „ještě jednu epizodu“, prodlužuje sezení právě v hodině spánku. Nemusíte mít dokonalý zákaz. Stačí, že poslední hodina před spaním patří knize, hře nebo krátké procházce. Přes den pak pohyb, který sezení nahradí, ne jen další pravidlo na papíře.",
 tip="Nabíječku dejte mimo ložnici a poslední hodinu před spaním nechte obrazovku v jiné místnosti. Místo ní jděte spolu na konec ulice a zpátky.",
 sources=[
  ("WHO: doporučení k pohybu a sedavému chování, 2020 (PDF)", "https://iris.who.int/server/api/core/bitstreams/faa83413-d89e-4be9-bb01-b24671aef7ca/content"),
  ("WHO: doporučení pro děti do 5 let, 2019 (PDF)", "https://iris.who.int/server/api/core/bitstreams/60a1cbaa-2bef-4251-9557-e52ce22112b3/content"),
 ])

extra = {
 "chrupavka": " Když cvik bolí v kloubu a ne ve svalu, je to důvod přestat, ne důvod přidat váhu.",
 "dohled": " Jedna společná řada cviků je lepší než tiché experimentování za zavřenými dveřmi.",
 "sila-zraneni": " Posilování proto patří do týdne i těm, kdo „jen“ hrají.",
 "predstava": " Deset skutečných hodů naučí víc než deset minut se zavřenýma očima.",
 "klouby-tehotenstvi": " Rovný povrch a pomalejší krok jsou součást cvičení, ne ústup.",
 "panevni": " Stačí, když stah poznáte. Síla přijde opakováním, ne křečí.",
 "rovnovaha": " Kuchyně na to stačí. Není potřeba tělocvična.",
 "spanek-kvalita": " Většina dní venku je víc než jeden dlouhý víkend.",
 "nalada": " Procházka a pomoc se nevylučují.",
}
for it in items:
    if it["id"] in extra:
        it["leads"] += extra[it["id"]]

def words(s):
    return len([w for w in s.replace("\n", " ").split(" ") if w])

print("COUNT", len(items))
short = []
for it in items:
    n = words(it["means"]) + words(it["why"]) + words(it["leads"])
    if n < 150 or n > 260:
        short.append((it["id"], n))
print("out of range", short)

# emit JS
order = [it["id"] for it in items]
header = """/* Banka pro Fakt dne.
   LAUNCH = 2026-11-30 (Europe/Prague).
   Den D (počet dní od startu) ukazuje ORDER[D], pokud D < ORDER.length.
   Až kalendář banku přeroste, jede se ORDER[D % CYCLE], kde CYCLE je délka
   ORDER v den, kdy první kolo skončilo. Tu délku pak nezměníte.
   Nový fakt přidejte na KONEC pole ORDER dřív, než kalendář dojde na konec.
   Minulé dny se tím neposunou, protože používají přímý index, ne modulo.
   Nikdy nevsouvejte doprostřed a neměňte pořadí. */
(function (root) {
  "use strict";
  var ORDER = __ORDER__;
  root.FAKT_DNE = {
    launch: "2026-11-30",
    order: ORDER,
    items: __ITEMS__
  };
})(typeof window !== "undefined" ? window : globalThis);
"""
text = header.replace("__ORDER__", json.dumps(order, ensure_ascii=False))
text = text.replace("__ITEMS__", json.dumps({it["id"]: it for it in items}, ensure_ascii=False, indent=2))
Path("/workspace/data/facts.js").write_text(text, encoding="utf-8")
print("wrote", Path("/workspace/data/facts.js").stat().st_size)
