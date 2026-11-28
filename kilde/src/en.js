// ===== ENGELSK INNHOLD =====
// Gloser: tema -> "engelsk=norsk;..."
const VOCAB_RAW = {
  "Skole": "book=bok;pencil=blyant;ruler=linjal;teacher=lærer;classroom=klasserom;homework=lekser;desk=pult;eraser=viskelær;scissors=saks;board=tavle;break=friminutt;question=spørsmål;answer=svar;lesson=skoletime;school bag=skolesekk",
  "Familie og venner": "mother=mor;father=far;sister=søster;brother=bror;grandmother=bestemor;grandfather=bestefar;aunt=tante;uncle=onkel;cousin=fetter eller kusine;friend=venn;neighbour=nabo;parents=foreldre;child=barn (ett);children=barn (flere)",
  "Mat og drikke": "bread=brød;cheese=ost;butter=smør;milk=melk;water=vann;breakfast=frokost;lunch=lunsj;dinner=middag;vegetables=grønnsaker;potato=potet;carrot=gulrot;chicken=kylling;fish=fisk;strawberry=jordbær;cake=kake;soup=suppe",
  "Dyr": "dog=hund;cat=katt;horse=hest;cow=ku;sheep=sau;pig=gris;bird=fugl;mouse=mus;rabbit=kanin;bear=bjørn;wolf=ulv;fox=rev;elk=elg;whale=hval;owl=ugle;squirrel=ekorn;frog=frosk",
  "Kroppen": "head=hode;hair=hår;eye=øye;ear=øre;nose=nese;mouth=munn;tooth=tann;teeth=tenner;hand=hånd;leg=bein;foot=fot;feet=føtter;knee=kne;shoulder=skulder;stomach=mage;back=rygg",
  "Klær": "jacket=jakke;trousers=bukse;shirt=skjorte;sweater=genser;shoes=sko;boots=støvler;hat=hatt;cap=caps;gloves=hansker;scarf=skjerf;dress=kjole;socks=sokker;skirt=skjørt",
  "Hjemme": "house=hus;kitchen=kjøkken;bedroom=soverom;bathroom=bad;living room=stue;window=vindu;door=dør;floor=gulv;roof=tak;garden=hage;table=bord;chair=stol;bed=seng;stairs=trapp;wall=vegg",
  "Vær og natur": "sun=sol;rain=regn;snow=snø;wind=vind;cloud=sky (på himmelen);weather=vær;forest=skog;lake=innsjø;river=elv;mountain=fjell;island=øy;beach=strand;tree=tre;flower=blomst;ice=is;sky=himmel",
  "Tid og dager": "Monday=mandag;Tuesday=tirsdag;Wednesday=onsdag;Thursday=torsdag;Friday=fredag;Saturday=lørdag;Sunday=søndag;week=uke;month=måned;year=år;today=i dag;tomorrow=i morgen;yesterday=i går;morning=morgen;evening=kveld;night=natt;hour=time (60 minutter);minute=minutt",
  "Sport og fritid": "handball=håndball;football=fotball;swimming=svømming;match=kamp;team=lag;goal=mål;coach=trener;game=spill;bike=sykkel;skiing=skigåing;music=musikk;holiday=ferie;birthday=bursdag;win=vinne",
  "Verb": "run=løpe;jump=hoppe;swim=svømme;read=lese;write=skrive;sing=synge;play=spille;eat=spise;drink=drikke;sleep=sove;buy=kjøpe;help=hjelpe;think=tenke;learn=lære;understand=forstå;remember=huske;forget=glemme;begin=begynne;open=åpne;close=lukke",
  "Følelser og beskrivelser": "happy=glad;sad=lei seg;angry=sint;tired=trøtt;hungry=sulten;scared=redd;big=stor;small=liten;tall=høy;old=gammel;young=ung;new=ny;fast=rask;slow=langsom;easy=lett;difficult=vanskelig;beautiful=vakker;funny=morsom;kind=snill;strong=sterk",
  "Byen": "shop=butikk;street=gate;car=bil;bus=buss;train=tog;library=bibliotek;hospital=sykehus;church=kirke;station=stasjon;bridge=bro;money=penger"
};
const VOCAB = [];
for (const [theme, s] of Object.entries(VOCAB_RAW)) {
  s.split(";").forEach(p => { const [en, no] = p.split("="); VOCAB.push({ id: "w_" + en.toLowerCase().replace(/ /g, "_"), en, no, theme }); });
}

// Grammatikk: [kategori, setning med ___, "riktig|feil|feil", hint på norsk (valgfritt)]
const GRAM_RULES = {
  be: { name: "am / is / are", rule: "am brukes med I. is brukes med he, she, it og ett navn eller én ting. are brukes med you, we, they og flere." },
  was: { name: "was / were", rule: "Fortid av be: was med I, he, she og it. were med you, we og they." },
  have: { name: "have / has", rule: "has brukes med he, she, it og ett navn. have brukes med I, you, we og they." },
  do: { name: "do / does", rule: "I spørsmål og nektelser: does og doesn't med he, she og it. do og don't med I, you, we og they. Etter does står verbet uten -s." },
  s3: { name: "Verb med -s", rule: "I presens får verbet -s når det handler om he, she, it eller ett navn: she plays, he goes, it watches." },
  past: { name: "Fortid", rule: "Regelrette verb får -ed: play → played. Mange vanlige verb er uregelrette og må pugges: go → went, see → saw, eat → ate." },
  plural: { name: "Flertall", rule: "De fleste ord får -s. Ord som slutter på s, x, ch og sh får -es. Noen er uregelrette: child → children, man → men, foot → feet, mouse → mice." },
  article: { name: "a / an", rule: "Bruk an foran ord som starter med en vokallyd: an apple, an hour. Ellers bruker du a: a dog, a uniform." },
  this: { name: "this / these", rule: "this og that er om én ting. these og those er om flere. this og these er nær, that og those er lenger unna." },
  comp: { name: "Gradbøying", rule: "Korte adjektiv får -er og -est: big, bigger, biggest. Lange adjektiv får more og most: more beautiful. Uregelrett: good, better, best og bad, worse, worst." },
  pron: { name: "Pronomen", rule: "Subjekt: I, he, she, we, they. Objekt: me, him, her, us, them. Eiendom: my, his, her, our, their." },
  prep: { name: "in / on / at", rule: "in = inni (in the box, in May, in Norway). on = oppå og dager (on the table, on Monday). at = ved et punkt og klokkeslett (at school, at 8 o'clock)." },
  cont: { name: "-ing-form", rule: "Når noe skjer akkurat nå: am, is eller are + verb med -ing. She is reading. They are playing." },
  qw: { name: "Spørreord", rule: "what = hva, where = hvor, when = når, who = hvem, why = hvorfor, how = hvordan, how many = hvor mange." }
};
const GRAM_RAW = [
  ["be","I ___ eleven years old.","am|is|are"],["be","She ___ my best friend.","is|are|am"],["be","We ___ in the same class.","are|is|am"],["be","The dog ___ very hungry.","is|are|am"],["be","My parents ___ at work.","are|is|am"],["be","___ you ready for the match?","Are|Is|Am"],["be","It ___ cold outside today.","is|are|am"],["be","Tom and Lisa ___ cousins.","are|is|am"],["be","The books ___ on the table.","are|is|am"],["be","My teacher ___ very kind.","is|are|am"],
  ["was","I ___ tired yesterday.","was|were|are"],["was","They ___ at the beach last summer.","were|was|is"],["was","The film ___ really funny.","was|were|are"],["was","We ___ late for school.","were|was|is"],["was","___ you at home on Sunday?","Were|Was|Are"],["was","My grandmother ___ a teacher.","was|were|is"],["was","The games ___ difficult.","were|was|is"],
  ["have","She ___ two brothers.","has|have|haves"],["have","I ___ a new bike.","have|has|haves"],["have","My dog ___ a long tail.","has|have|haves"],["have","We ___ math on Mondays.","have|has|haves"],["have","Emma ___ blue eyes.","has|have|haves"],["have","They ___ a big garden.","have|has|haves"],["have","The school ___ a library.","has|have|haves"],["have","Do you ___ a pencil?","have|has|haves"],
  ["do","___ she like pizza?","Does|Do|Is"],["do","___ you play handball?","Do|Does|Are"],["do","He ___ like fish.","doesn't|don't|isn't"],["do","We ___ have school on Saturday.","don't|doesn't|aren't"],["do","Where ___ your cousin live?","does|do|is"],["do","I ___ understand the question.","don't|doesn't|am not"],["do","___ they go to the same school?","Do|Does|Are"],["do","My cat ___ like water.","doesn't|don't|isn't"],["do","What ___ you want for dinner?","do|does|are"],["do","Does he ___ in Oslo?","live|lives|living"],
  ["s3","She ___ handball every Tuesday.","plays|play|playing"],["s3","My brother ___ to school by bus.","goes|go|gos"],["s3","I ___ breakfast at seven.","eat|eats|eating"],["s3","The baby ___ a lot.","sleeps|sleep|sleeping"],["s3","Dad ___ TV in the evening.","watches|watch|watchs"],["s3","They ___ in a small house.","live|lives|living"],["s3","Lisa ___ her homework after school.","does|do|dos"],["s3","The shop ___ at nine.","opens|open|opening"],["s3","We ___ English and math.","learn|learns|learning"],["s3","He always ___ his teacher.","helps|help|helping"],
  ["past","Yesterday I ___ to the cinema.","went|goed|go"],["past","We ___ a whale on our holiday.","saw|seed|see"],["past","She ___ three pancakes.","ate|eated|eat"],["past","They ___ the match 5–2.","won|winned|win"],["past","I ___ my homework last night.","did|doed|do"],["past","He ___ a letter to his aunt.","wrote|writed|write"],["past","We ___ football after school.","played|plaied|play"],["past","She ___ the bus this morning.","missed|misst|miss"],["past","The dog ___ over the fence.","jumped|jumpt|jump"],["past","I ___ a new jacket on Saturday.","bought|buyed|buy"],["past","They ___ in the lake.","swam|swimmed|swim"],["past","My mum ___ a cake for my birthday.","made|maked|make"],["past","He ___ the answer.","knew|knowed|know"],["past","We ___ the train to Oslo.","took|taked|take"],["past","The baby ___ all night.","cried|cryed|cry"],
  ["plural","I have two ___.","brothers|brotheres|brother"],["plural","There are three ___ in the box.","foxes|foxs|fox"],["plural","The ___ are playing outside.","children|childs|childrens"],["plural","I brush my ___ every morning.","teeth|tooths|toothes"],["plural","My ___ are cold.","feet|foots|feets"],["plural","We saw two ___ in the kitchen.","mice|mouses|mouse"],["plural","She has five ___.","watches|watchs|watch"],["plural","Three ___ are waiting at the bus stop.","men|mans|mens"],["plural","We need four ___ for the game.","balls|balles|ball"],["plural","There are many ___ in the library.","books|bookes|book"],["plural","The ___ are full of toys.","boxes|boxs|box"],["plural","I saw many ___ on the farm.","sheep|sheeps|sheepes"],
  ["article","She is eating ___ apple.","an|a|—"],["article","I have ___ dog and a cat.","a|an|—"],["article","We waited for ___ hour.","an|a|—"],["article","He is ___ good friend.","a|an|—"],["article","That is ___ elephant!","an|a|—"],["article","I need ___ umbrella.","an|a|—"],["article","My mum is ___ nurse.","a|an|—"],["article","It was ___ easy question.","an|a|—"],["article","She lives in ___ old house.","an|a|—"],["article","He wants ___ new bike.","a|an|—"],
  ["this","___ shoes are too small.","These|This|That"],["this","Look at ___ bird over there!","that|these|those"],["this","___ is my sister.","This|These|Those"],["this","Can you see ___ mountains far away?","those|this|that"],["this","___ apples are very sweet.","These|This|That"],["this","Is ___ your pencil here?","this|these|those"],["this","___ cars over there are fast.","Those|That|This"],["this","I like ___ song.","this|these|those"],
  ["comp","An elephant is ___ than a dog.","bigger|more big|biggest"],["comp","This is the ___ day of the year.","hottest|hotter|most hot"],["comp","Math is ___ than English for me.","easier|more easy|easyer"],["comp","She is the ___ girl in the class.","tallest|taller|most tall"],["comp","This book is ___ than that one.","more interesting|interestinger|most interesting"],["comp","My grade is ___ than last time.","better|gooder|best"],["comp","The weather is ___ today than yesterday.","worse|badder|worst"],["comp","He is the ___ player on the team.","best|better|goodest"],["comp","A car is ___ than a bike.","faster|more fast|fastest"],["comp","This is the ___ flower in the garden.","most beautiful|beautifullest|more beautiful"],["comp","Winter is ___ than summer.","colder|more cold|coldest"],
  ["pron","Tom is my friend. I like ___ a lot.","him|he|his"],["pron","Lisa and I play handball. ___ are on the same team.","We|Us|Our"],["pron","This is my sister. ___ name is Ida.","Her|She|Hers"],["pron","Can you help ___? I don't understand.","me|I|my"],["pron","My grandparents live in Bergen. I visit ___ every summer.","them|they|their"],["pron","The dog wagged ___ tail.","its|it's|it"],["pron","___ is my brother. His name is Jonas.","He|Him|His"],["pron","Mum gave ___ a present. We were very happy.","us|we|our"],["pron","Is this Emma's bag? – Yes, it is ___ bag.","her|she|hers"],["pron","They lost ___ ball in the lake.","their|there|they're"],
  ["prep","The cat is sleeping ___ the bed.","on|in|at"],["prep","My birthday is ___ May.","in|on|at"],["prep","We have handball ___ Thursday.","on|in|at"],["prep","School starts ___ eight o'clock.","at|in|on"],["prep","The milk is ___ the fridge.","in|on|at"],["prep","I live ___ Norway.","in|on|at"],["prep","She is ___ school right now.","at|in|on"],["prep","The picture is ___ the wall.","on|in|at"],["prep","We go skiing ___ winter.","in|on|at"],["prep","See you ___ Saturday!","on|in|at"],
  ["cont","Be quiet! The baby ___ sleeping.","is|are|am"],["cont","Look! They ___ in the lake.","are swimming|swimming|swim"],["cont","I ___ my homework right now.","am doing|doing|do"],["cont","What ___ you reading?","are|is|do"],["cont","She is ___ a letter.","writing|write|writes"],["cont","We ___ for the bus.","are waiting|waiting|is waiting"],["cont","It ___ raining outside.","is|are|am"],["cont","Dad is ___ dinner.","making|make|makes"],
  ["qw","___ is your name? – My name is Ida.","What|Where|Who"],["qw","___ do you live? – In Norway.","Where|When|What"],["qw","___ is your birthday? – In June.","When|Where|Who"],["qw","___ is that girl? – She is my cousin.","Who|What|Where"],["qw","___ are you sad? – Because I lost my cap.","Why|How|What"],["qw","___ old are you? – I am eleven.","How|What|Who"],["qw","___ brothers do you have? – Two.","How many|How much|How old"],["qw","___ do you go to school? – By bike.","How|Why|Where"]
];
const GRAMMAR = GRAM_RAW.map((g, i) => ({ id: "g" + i, cat: g[0], s: g[1], opts: g[2].split("|") }));

// Setninger å bygge: [norsk, engelsk]
const SENTENCES = [
  ["Jeg liker å spille håndball.", "I like to play handball."],
  ["Hun har en hund og en katt.", "She has a dog and a cat."],
  ["Vi går på skolen hver dag.", "We go to school every day."],
  ["Min bror er eldre enn meg.", "My brother is older than me."],
  ["Hvor bor du?", "Where do you live?"],
  ["Han spiser frokost klokka sju.", "He eats breakfast at seven."],
  ["De så en elg i skogen.", "They saw an elk in the forest."],
  ["Jeg forstår ikke spørsmålet.", "I don't understand the question."],
  ["Kan du hjelpe meg med leksene?", "Can you help me with my homework?"],
  ["Det regner i dag.", "It is raining today."],
  ["Bestemoren min bor i Bergen.", "My grandmother lives in Bergen."],
  ["Vi vant kampen i går.", "We won the match yesterday."],
  ["Liker du jordbær?", "Do you like strawberries?"],
  ["Hun leser en bok på senga.", "She is reading a book in bed."],
  ["Katten sover på stolen.", "The cat is sleeping on the chair."],
  ["Jeg har bursdag i mai.", "My birthday is in May."],
  ["Han liker ikke fisk.", "He doesn't like fish."],
  ["Laget vårt har en ny trener.", "Our team has a new coach."],
  ["Det var kaldt i går.", "It was cold yesterday."],
  ["Hvor mange søsken har du?", "How many brothers and sisters do you have?"],
  ["Jeg glemte skolesekken min hjemme.", "I forgot my school bag at home."],
  ["Vi skal på ferie i morgen.", "We are going on holiday tomorrow."],
  ["Vennen min er veldig morsom.", "My friend is very funny."],
  ["De kjøpte brød og melk i butikken.", "They bought bread and milk at the shop."],
  ["Hun svømmer raskere enn meg.", "She swims faster than me."],
  ["Hvorfor er du trøtt?", "Why are you tired?"],
  ["Barna leker i hagen.", "The children are playing in the garden."],
  ["Jeg husker ikke svaret.", "I don't remember the answer."],
  ["Toget går klokka ni.", "The train leaves at nine."],
  ["Dette er den beste dagen noensinne.", "This is the best day ever."],
  ["Vi spiste kake i bursdagsselskapet hennes.", "We ate cake at her birthday party."],
  ["Har du en blyant?", "Do you have a pencil?"],
  ["Han skrev et brev til tanten sin.", "He wrote a letter to his aunt."],
  ["Det er tre epler på bordet.", "There are three apples on the table."],
  ["Jeg er sulten etter treningen.", "I am hungry after practice."],
  ["Hun går på ski hver helg.", "She goes skiing every weekend."]
];

// Lesetekster (enkelt nivå): tittel, tekst, ordliste, spørsmål [engelsk, "riktig|feil|feil", norsk]
const READINGS = [
  { t: "My dog Max", txt: "I have a dog. His name is Max. Max is big and brown. He likes to run in the garden. He likes to eat, too. Every day I walk with Max after school. At night he sleeps in my room. Max is my best friend.",
    gl: "walk=gå tur;after=etter;at night=om natta",
    q: [["What colour is Max?","Brown|Black|White","Hvilken farge har Max?"],["When do they walk?","After school|Before school|At night","Når går de tur?"],["Where does Max sleep?","In my room|In the garden|In the kitchen","Hvor sover Max?"]] },
  { t: "Emma plays handball", txt: "Emma is eleven. She plays handball. She has practice on Monday and Thursday. Her team has twelve girls. Today they have a match. Emma scores two goals. The team wins! After the match they eat pizza. Emma is happy.",
    gl: "practice=trening;scores=scorer;wins=vinner",
    q: [["How old is Emma?","Eleven|Twelve|Ten","Hvor gammel er Emma?"],["How many goals does Emma score?","Two|Twelve|One","Hvor mange mål scorer Emma?"],["What do they eat after the match?","Pizza|Cake|Fish","Hva spiser de etter kampen?"]] },
  { t: "A rainy day", txt: "It is raining today. Jonas and his sister cannot go out. They play a game in the living room. Then they bake a cake with Grandpa. The cake is very good. In the evening they watch a film about whales.",
    gl: "cannot go out=kan ikke gå ut;bake=bake;whales=hvaler",
    q: [["What is the weather like?","It is raining|It is sunny|It is snowing","Hvordan er været?"],["Who do they bake with?","Grandpa|Mum|A friend","Hvem baker de sammen med?"],["What is the film about?","Whales|Dogs|Cars","Hva handler filmen om?"]] },
  { t: "My school", txt: "My name is Noah. My school is near a lake. I am in class 6B. My teacher is kind. My favourite subject is science. I don't like tests! In the break I play football with my friends.",
    gl: "near=nær;favourite subject=yndlingsfag;tests=prøver",
    q: [["Where is the school?","Near a lake|Near a shop|In the forest","Hvor ligger skolen?"],["What is Noah's favourite subject?","Science|Math|Music","Hva er Noah sitt yndlingsfag?"],["What does Noah play in the break?","Football|Handball|Games","Hva spiller Noah i friminuttet?"]] },
  { t: "The red fox", txt: "Sara looks out of the window. She sees a red fox in the garden! The fox is under the apple tree. Sara is very quiet. The fox looks at Sara. Then it runs into the forest.",
    gl: "looks out=ser ut;quiet=stille;runs=løper",
    q: [["What does Sara see?","A fox|A cat|A bird","Hva ser Sara?"],["Where is the fox?","Under the apple tree|In the house|On the roof","Hvor er reven?"],["Where does the fox run?","Into the forest|Into the house|To the lake","Hvor løper reven?"]] },
  { t: "A trip to London", txt: "Lucas is in London with his mum and dad. They go on a big red bus. Lucas sees Big Ben. It is a very big clock. They go to a museum. Lucas buys a book about dinosaurs.",
    gl: "trip=tur;clock=klokke;buys=kjøper",
    q: [["Who is Lucas with?","His mum and dad|His friends|His teacher","Hvem er Lucas sammen med?"],["What colour is the bus?","Red|Blue|Yellow","Hvilken farge har bussen?"],["What does Lucas buy?","A book|A cap|A ball","Hva kjøper Lucas?"]] },
  { t: "The lost cap", txt: "Ali has a blue cap. It is a present from his uncle. On Monday the cap is gone! Ali looks in the classroom. He looks in the library. He is sad. The next day his teacher has the cap. Ali is happy again.",
    gl: "present=gave;gone=borte;again=igjen",
    q: [["What colour is the cap?","Blue|Red|Green","Hvilken farge har capsen?"],["Who gave Ali the cap?","His uncle|His teacher|His dad","Hvem ga Ali capsen?"],["Who has the cap the next day?","His teacher|His friend|His sister","Hvem har capsen dagen etter?"]] },
  { t: "Winter", txt: "It is winter in Norway. It is cold and there is a lot of snow. The days are short. Mia likes winter. She goes skiing with her family. They make a snowman. Then they drink hot chocolate.",
    gl: "a lot of=mye;short=korte;snowman=snømann",
    q: [["What is the weather like in winter?","Cold|Hot|Rainy","Hvordan er været om vinteren?"],["What does Mia do with her family?","She goes skiing|She goes swimming|She plays football","Hva gjør Mia med familien?"],["What do they drink?","Hot chocolate|Milk|Juice","Hva drikker de?"]] },
  { t: "Grandma's birthday", txt: "Today is Grandma's birthday. She is eighty years old. All the family comes to her house. Maja makes a card for her. Dad makes a strawberry cake. Grandma is very happy. Everybody sings for her.",
    gl: "eighty=åtti;card=kort;everybody=alle",
    q: [["How old is Grandma?","Eighty|Eighteen|Eight","Hvor gammel er bestemor?"],["What does Maja make?","A card|A cake|A hat","Hva lager Maja?"],["What kind of cake does Dad make?","A strawberry cake|A chocolate cake|An apple cake","Hva slags kake lager pappa?"]] },
  { t: "A day in the forest", txt: "Class 6B goes to the forest. They walk for two hours. They stop by a small lake. They make a fire and eat sausages. Mathias finds the tracks of an elk. On the way home it starts to rain.",
    gl: "hours=timer;fire=bål;sausages=pølser;tracks=spor",
    q: [["How long do they walk?","Two hours|Two days|Ten minutes","Hvor lenge går de?"],["What do they eat?","Sausages|Pizza|Apples","Hva spiser de?"],["What happens on the way home?","It starts to rain|It starts to snow|They see a bear","Hva skjer på vei hjem?"]] }
];
