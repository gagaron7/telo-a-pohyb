# -*- coding: utf-8 -*-
import json
from pathlib import Path

items = json.loads(Path("/tmp/facts_part1.json").read_text(encoding="utf-8"))

def add(**k):
    items.append(k)

add(
 id="pot", kind="mytus", topic="Tělo",
 image="images/pot.svg",
 claim="Větší pot neznamená, že jste právě spálili víc tuku.",
 myth="Kdo se víc potí, víc hubne.",
 means="MedlinePlus popisuje pot jako čirou slanou tekutinu, kterou žlázy v kůži vypouštějí proto, aby se tělo ochladilo. Víc potu je normální v horku, při cvičení, při úzkosti nebo při horečce. Pot tedy hlásí teplotu a námahu, ne účet za tuk. Kapka na čele není tuk, který právě opustil břicho.",
 why="Tělo se při práci zahřívá a chlazení řeší odparem vody z kůže. Kolik vody odejde, záleží na horku, oblečení, vlhkosti vzduchu i na tom, jak je kdo zvyklý se potit. Dva lidé mohou udělat stejnou práci a jeden bude mokrý a druhý skoro suchý. Energetický výdej je o práci svalů, ne o tom, kolik slané vody steklo na podlahu.",
 leads="Sauna, igelit nebo vrstvy oblečení „ať to teče“ zvednou pot a váha na druhý den může klesnout o vodu. Jakmile se napijete, voda se vrátí. Kdo hubnutí měří ručníkem, měří špatnou věc a ještě riskuje přehřátí. Správná otázka zní, jestli pohyb trval dost dlouho a byl dost živý, ne jestli je tričko mokré.",
 tip="Cvičte v oblečení, ve kterém vám není vedro navíc. Pijte, když máte žízeň, a pokrok sledujte na tom, co zvládnete, ne na tom, jak moc jste se zpotili.",
 sources=[
  ("MedlinePlus: Sweat", "https://medlineplus.gov/sweat.html"),
  ("Ramírez-Campillo a spol., Human Movement 2022", "https://doi.org/10.5114/hm.2022.110373"),
 ])

add(
 id="vnejsi-pozornost", kind="fakt", topic="Motorické učení",
 image="images/vnejsi-pozornost.svg",
 claim="Pohyb se lépe učí, když koukáte na výsledek, ne na vlastní loket.",
 myth="",
 means="Vnější pozornost znamená soustředit se na účinek pohybu: kam letí míč, jak zní dopad, kam má dojít činka. Vnitřní pozornost kouká do těla: „ohněte koleno, zvedněte loket“. Metaanalýza 73 studií u výkonu našla pro vnější pozornost Hedgesovo g 0,264. U zapamatování to bylo 0,583 a u přenosu do nové situace 0,584. Věk, zdraví ani úroveň dovednosti ten rozdíl nestíraly.",
 why="Když mozek hlídá každý kus těla, pohyb se rozpadne na návod a svaly se zapojí zbytečně tvrdě. Když hlídá cíl, řízení se víc podobá tomu, jak pohyb používáme venku. Doplňková analýza ukázala i úspornější práci svalů. Vzdálenější cíl, třeba let míče místo pohybu ruky, vycházel ještě o něco lépe, g 0,224.",
 leads="Rada „dívej se na nohy“ často pohyb zhorší právě ve chvíli, kdy ho chceme opravit. Lepší věta míří ven: „polož míč do rohu“, „dokrokni potichu“, „činka ať skončí u stropu“. Platí to u dětí i u dospělých, u začátečníků i u lidí, kteří už dovednost umí. Není to jediná rada na světě, ale je to ta, která ve studiích opakovaně vyhrává nad radou do těla.",
 tip="Příště místo „zvedni koleno“ řekněte „ťukni kolenem do mé dlaně“ nebo „hoď pytlík na židli“. Jedna věta, jeden cíl venku z těla.",
 sources=[
  ("Chua a spol., Psychological Bulletin 2021 (PDF)", "https://www.apa.org/pubs/journals/features/bul-bul0000335.pdf"),
 ])

add(
 id="spanek-pamet", kind="fakt", topic="Motorické učení",
 image="images/spanek-pamet.svg",
 claim="Nový pohyb se do paměti ukládá i v noci, ne jen při samotném tréninku.",
 myth="",
 means="Po nácviku dovednost často ještě přes noc „dozraje“. Přehled motorického představování shrnuje, že spánek hraje podstatnou roli v upevnění výkonu po skutečném cvičení. Laboratorní studie našly podobné noční přírůstky i po tom, co lidé pohyb jen pečlivě prošli v hlavě. Krátký spánek přes den, který obsahoval aspoň lehký spánek, uměl u představovaného pohybu pomoct taky.",
 why="Během spánku mozek přehrává čerstvé stopy a spojuje je, aniž byste museli cvik znovu dělat. Není to magie polštáře. Je to pokračování učení v klidu. Když po nácviku hned přijde další, úplně jiný úkol, může se čerstvá stopa přepsat. Noc mezi učením a dalším použitím proto není ztracený čas.",
 leads="Dítě, které odpoledne zkouší nový hod a večer má krátký spánek, má šanci že ráno hod sedí líp. Dospělý, který se novou dovednost učí pozdě v noci a pak ještě hodinu kouká na jiný pohyb, si tuhle výhodu bere. Trénink nekončí posledním opakováním. Končí až tím, že tělo dostane spánek.",
 tip="Novou dovednost dávejte dřív během dne, ne jako poslední věc před půlnocí. Večer už jen klidně zopakujte pohyb v hlavě a běžte spát v podobnou hodinu jako včera.",
 sources=[
  ("Di Rienzo a spol., Frontiers in Human Neuroscience 2016", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4923126/"),
 ])

add(
 id="michani", kind="fakt", topic="Motorické učení",
 image="images/michani.svg",
 claim="Střídání variant dospělým pomáhá si dovednost udržet. U malých dětí ten efekt skoro mizí.",
 myth="",
 means="Když se pořád dokola opakuje jedna verze cviku, jde učení na místě lehce. Když se verze střídají, je to těžší a vypadá to hůř. Metaanalýza z roku 2024 ale u zapamatování našla u střídání střední přínos. V laboratoři byl výrazný. V běžném sportu byl téměř zanedbatelný. U dospělých a starších byl, u mladých účastníků byl malý a statisticky nevyšel.",
 why="Střídání nutí mozek pokaždé znovu vybrat plán pohybu, místo aby jel podle jedné šablony. Tenhle „odpor“ učení zpomalí a paměť pak drží líp. U dětí je učení jinak rozjeté a studie tenhle trik spolehlivě neukazují. Není tedy pravda, že by škola měla malým dětem zakázat opakování. Není ani pravda, že by dospělý měl celou hodinu jet jedinou variantu a čekat, že mu zůstane.",
 leads="Dospělý, který se učí hod, servis nebo krok, a dělá pořád totéž, se na tréninku cítí dobře a za týden je zaskočený. Lepší je střídat vzdálenost, stranu nebo tempo. U dítěte na prvním stupni klidně nechte delší série stejného úkolu a pestrost dávejte do hry, ne do umělého míchání po každém pokusu.",
 tip="Dospělí v rodině: tři hody na blízko, tři na dálku, tři levou. Děti: nejdřív ať se strefí do jednoho koše, a až to jde, koš posuňte. Nemíchejte jim úkol dřív, než jeden opravdu chytnou.",
 sources=[
  ("Czyż a spol., Scientific Reports 2024", "https://www.nature.com/articles/s41598-024-65753-3"),
  ("Czyż a spol., Frontiers in Psychology 2024", "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2024.1377122/full"),
 ])

add(
 id="predstava", kind="mytus", topic="Motorické učení",
 image="images/predstava.svg",
 claim="Představa pohybu pomáhá, ale trénink na hřišti nenahradí.",
 myth="Stačí si to v hlavě projet a tělo to umí.",
 means="Motorické představování znamená živě projít pohyb, aniž by se sval opravdu hýbal tak jako při výkonu. Přehled chování i snímků mozku ukazuje, že takové zkoušení umí výkon posunout a že část přírůstku se objeví až později, třeba po spánku. Není to ale stejná dávka jako skutečné opakování. Představa je doplněk, ne náhrada.",
 why="Mozek při živé představě zapíná část sítí, které používá i při opravdovém pohybu. Chybí mu ale zpětná zpráva z dopadu, z míče a z únavy. Bez téhle zprávy se dovednost nedoladí do podmínek, ve kterých ji pak chcete použít. Laboratorní úkoly, třeba posloupnost prstů, představě sedí líp než chaotická hra.",
 leads="Zraněný člověk, který pohyb aspoň prochází v hlavě, neztrácí celý týden. Dítě, které si hod jen představuje a nikdy nehodí, se hod nenaučí. Nejlepší pořádek je krátká představa, pak skutečné pokusy, a v noci spánek. Představa těsně před pokusem může navíc srovnat pozornost na cíl.",
 tip="Než poprvé zkoušíte nový hod, zavřete oči a třikrát ho v klidu projděte až do dopadu. Pak hoďte doopravdy desetkrát. Večer už jen jeden průchod v hlavě.",
 sources=[
  ("Di Rienzo a spol., Frontiers in Human Neuroscience 2016", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4923126/"),
 ])

add(
 id="zlate-okno", kind="mytus", topic="Vývoj",
 image="images/zlate-okno.svg",
 claim="Kdo se dovednost nenaučí mezi šestým a dvanáctým rokem, nemá ji zavřenou navždy.",
 myth="Po zlatém věku už se pohyb nenaučíte.",
 means="Ve sportu se často říká, že věk zhruba 6 až 12 let je zlaté okno pro techniku. Studie, která srovnala desetileté, osmnáctileté a čtyřicetileté na hodu šipkou nedominantní rukou, to nepotvrdila. Všichni začínali podobně a terč byl přizpůsobený velikosti těla. Křivky učení se nelišily. Děti byly jen proměnlivější.",
 why="Modely dlouhodobého rozvoje sportovce kreslí „okna“ pro rychlost, sílu nebo vytrvalost podle věku. Přehled v Strength and Conditioning Journal dochází k tomu, že obecná citlivá období pro celé pohybové schopnosti nemají oporu a neměla by řídit trénink mládeže. Chybějící trénink v jednom věku neznamená, že dospělý už svůj strop nepotká. Dovednost je výsledek cvičení, ne razítka v kalendáři.",
 leads="Rodič, který vzdá tenis v patnácti, protože „už je pozdě“, se řídí mapou, kterou výzkum nepotvrdil. Dítě, které začne později, se učit může. Zároveň platí, že rané hraní s míčem, během a rovnováhou dá širší zásobu, ze které se později staví. Nejde o poslední vlak. Jde o to, že čím dřív je hra pestrá, tím víc je z čeho brát. Vlak ale jezdí dál.",
 tip="Když někdo v rodině začíná s pohybem „pozdě“, vyberte jednu dovednost a dejte jí dvacet krátkých pokusů obden. Nesrovnávejte ho s dítětem, které ji dělá pět let. Srovnávejte ho s ním samým před týdnem.",
 sources=[
  ("Solum, Lorås a Pedersen, Frontiers in Psychology 2020", "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2020.00538/full"),
  ("Van Hooren a De Ste Croix, Strength and Conditioning Journal 2020 (PDF)", "https://eprints.glos.ac.uk/8211/1/8211-De-Ste-Croix-%282020%29-Sensitive-periods-to-train-general-motor-abilities-in-children.pdf"),
 ])

add(
 id="skolka-mic", kind="fakt", topic="Vývoj",
 image="images/skolka-mic.svg",
 claim="V českém souboru předškoláků holčičky výrazně zaostávaly v házení a chytání.",
 myth="",
 means="Tým z FTVS UK, včetně Martina Musálka, změřil 121 dětí na konci školky, průměrně 6,5 roku. Test MABC-2 sledoval obratnost rukou, míření a chytání a rovnováhu. Těžké motorické obtíže mělo 2,5 % dětí a riziko dalších obtíží 10,7 %. Na 50. percentilu testu nebo pod ním bylo 64 % chlapců a 81,6 % dívek. Chlapci byli v házení a chytání lepší, velikost rozdílu d = 1,10.",
 why="Házení a chytání není dárek, který přijde s věkem. Je to dovednost z opakované hry s míčem. Když holčičky takovou hru potkávají míň, test to na konci školky ukáže jako velký rozdíl, i když v rovnováze a v jemné motorice ruky už celkové skóre stejný příběh neřeklo. Jde o jeden soubor, ne o všechna česká města. Pořád je to varování z domácí laboratoře.",
 leads="Konec školky je doba, kdy se základní dovednosti mají stihnout, protože na nich stojí pozdější sport. Když chybí hod a chycení, dítě se míčovým hrám vyhne a mezera se zvětší. Rodina to mění bez kroužku: míč, terč, a ať hází i ten, kdo se trefuje míň. Musálkův tým výslovně zmiňuje, že právě u předškolních dívek je potřeba míření a chytání podpořit.",
 tip="Dejte na chodbu měkký míč a krabici. Každý den deset hodů každým dítětem, klidně v ponožkách. Počítejte trefy, ne výkon proti sourozenci.",
 sources=[
  ("Kokštejn, Musálek, Šťastný a Golas, Acta Gymnica 2017", "https://doi.org/10.5507/ag.2017.024"),
 ])

add(
 id="biologicky-vek", kind="fakt", topic="Vývoj",
 image="images/biologicky-vek.svg",
 claim="Dítě, které na testu zaostává, může být jen pomaleji vyspělé, ne netalentované.",
 myth="",
 means="Martin Musálek z FTVS UK v rozhovoru pro magazín Univerzity Karlovy vysvětluje, že motorická výkonnost dětí se s růstem mění nerovnoměrně. Někdo je dočasně nad vrstevníky, protože dřív vyspěl, ne proto, že by měl výjimečný talent. Někdo vypadá podprůměrně, protože jeho biologické tempo je pomalejší. Kalendářní věk a zralost těla nejsou totéž.",
 why="Testy síly a rychlosti čtou i velikost těla a hormonální posun puberty. Dřívější vyspělost přidá centimetry a sílu, které trénink ještě nevyrobil. V českém dorosteneckém hokeji se podle Musálka prosazují spíš vyspělí hráči a těm pomalejším se nedává čas dozrát. Obě skupiny přitom potřebují jiný trénink, mají-li obstát až v dospělých kategoriích.",
 leads="Výběr „podle výsledku dnes“ vyhazuje pozdní typy a přeceňuje rané. Rodič, který dítě srovnává jen s nejvyšším ve třídě, může odhlásit právě toho, kdo bude za tři roky silný. Užitečnější je ptát se, jak je dítě zralé, a dát mu úlohu, kterou jeho tělo teď unese. Antropomotorika umí zralost odhadnout. Doma stačí neudělat z jednoho testu ortel.",
 tip="Když dítě v kondičním testu propadne, zeptejte se nejdřív, jestli je mezi nejmenšími ve třídě. Nechte ho u pohybu, který ho baví, a za rok test opakujte. Neberte mu místo v týmu kvůli jednomu podzimu.",
 sources=[
  ("Rozhovor s Martinem Musálkem, iForum Univerzity Karlovy, 7. 6. 2019", "https://iforum.cuni.cz/IFORUM-16510.html"),
 ])

add(
 id="kosti-deti", kind="fakt", topic="Kosti",
 image="images/kosti-deti.svg",
 claim="Skoky a běh v dětství staví kost, kterou si pak nesete desítky let.",
 myth="",
 means="Kost je živá tkáň. Staré kousky se odbourávají a nové se ukládají. V dětství a v dospívání se ukládá mnohem víc, než se bere. NIAMS píše, že u většiny lidí množství kosti vrcholí v polovině až na konci dvacátých let a že tahle zásoba pak ovlivňuje kosti po zbytek života. Fyzicky aktivní děti získají víc kostní hmoty a obvykle si ji udrží i v dospělosti.",
 why="Kost sílí tam, kde cítí náraz a tah. Nejvíc zabírají činnosti, které nesou váhu a ještě přidají odpor: skoky, běh, tanec, gymnastika, míčové hry. Načasování vrcholu určují geny, ale pohyb před pubertou je pro růst zdravé kosti zvlášť důležitý. Americká doporučení doplňují, že aktivní děti od 3 do 17 let mají vyšší kostní hmotu, lepší stavbu i větší pevnost.",
 leads="Dítě, které celé dětství jen sedí, přijde o část zásoby, kterou už později tak snadno nedožene. Nemusí být vrcholový gymnasta. Stačí, že několikrát týdně dopadá, skáče a běhá. Plavání je výborné pro srdce a pro klouby, kostem ale chybí náraz o zem, proto ho NIAMS mezi kostními tipy nejmenuje a naopak jmenuje skákání a běh.",
 tip="Ke každé procházce přidejte jednu minutu poskoků nebo švihadla. Před pubertou je to investice do kosti, ne jen hra.",
 sources=[
  ("NIAMS: Kids and Their Bones", "https://www.niams.nih.gov/health-topics/kids-and-their-bones"),
  ("U.S. HHS: Physical Activity Guidelines for Americans, 2. vydání (PDF)", "https://health.gov/sites/default/files/2019-09/Physical_Activity_Guidelines_2nd_edition.pdf"),
 ])

add(
 id="kosti-vrchol", kind="fakt", topic="Kosti",
 image="images/kosti-vrchol.svg",
 claim="Nejvíc kosti máme až kolem pětadvaceti, ne v patnácti. Do té doby se pořád vyplatí do ní sahat.",
 myth="",
 means="NIAMS uvádí dva blízké popisy téhož: u většiny lidí vrcholí kostní hmota v polovině až na konci dvacátých let, a typicky se zásoba nabírá během růstu a vrcholí ve dvacátých letech. U mužů bývá vrchol vyšší a úbytek později pomalejší, mimo jiné proto, že ženy po menopauze přijdou o estrogen, který kost hlídá. Téměř celá dospělá kost se přestaví zhruba každých deset let.",
 why="I po skončení růstu do výšky kost pořád vyměňuje materiál. Když je zatížená, nová vrstva se ukládá hustěji. Když je jen v klidu, přestavba umí hmotu ubírat. Proto má smysl běhat a posilovat i ve dvaceti, kdy už člověk neroste, ale zásoba ještě není uzavřená. Desetiletý cyklus přestavby znamená, že dnešní návyk se do kosti zapíše znovu a znovu.",
 leads="Patnáctiletý, který „už vyrostl“, nemá hotovou kost. Pětadvacetiletý, který přestal skákat, pořád může hustotu ovlivnit, i když vrchol už je blízko nebo za ním. Čím dřív se nárazy a tah stanou zvykem, tím vyšší je strop, od kterého se později ubírá.",
 tip="Ať je vám patnáct nebo čtyřicet, dejte do týdne aspoň jednu činnost s dopadem nebo se zátěží: schody, poskoky, nebo činka. Kost potřebuje signál, ne jen vápník na lžičce.",
 sources=[
  ("NIAMS: Kids and Their Bones", "https://www.niams.nih.gov/health-topics/kids-and-their-bones"),
  ("NIAMS: Osteoporosis in Men", "https://www.niams.nih.gov/health-topics/osteoporosis-men"),
 ])

Path("/tmp/facts_part2.json").write_text(json.dumps(items, ensure_ascii=False), encoding="utf-8")
print("n", len(items))
