// ===== ENGELSK: FLERE OPPGAVER ETTER ENG01-06 (mål etter 7. trinn) =====
// 5/6: høflig språk og samtaler · 7: likheter med andre språk · 8: setningsledd og ordklasser · 4/11: lytte og lese
// 16: levemåter og tradisjoner · 13/14: skrive og bearbeide tekster
const EN_RULES = {
  talk: { name: "Samtaler", rule: "Høflige ord gjør samtalen hyggeligere: please, thank you, sorry, excuse me. For å holde en samtale i gang kan du stille et spørsmål tilbake: And you? What do you like?" },
  culture: { name: "Land og tradisjoner", rule: "Engelsk snakkes blant annet i Storbritannia, Irland, USA, Canada, Australia og New Zealand. Hvert land har egne høytider og tradisjoner." },
  cognate: { name: "Like og falske ord", rule: "Mange engelske ord ligner norske: hus – house, bok – book. Noen er falske venner og betyr noe annet: gift = gave, brave = modig, actually = faktisk." },
  wclass: { name: "Ordklasser på engelsk", rule: "Noun = substantiv (cat), verb = verb (runs), adjective = adjektiv (big), adverb = adverb (quickly), pronoun = pronomen (they), preposition = preposisjon (under). Subjektet er den som gjør noe." }
};
const EN_RAW = [
  ["talk","You want to borrow a pencil. What do you say?","Can I borrow your pencil, please?|Give me your pencil.|Pencil now!"],
  ["talk","Someone says: «Thank you!» What can you answer?","You're welcome.|Yes, please.|Goodbye."],
  ["talk","You meet a new classmate. What do you say first?","Hi! I'm Ida. What's your name?|What do you want?|Go away."],
  ["talk","You didn't hear what the teacher said. What do you say?","Sorry, could you say that again?|What?!|Be quiet."],
  ["talk","Your friend says: «I'm sad today.» What is a kind answer?","Oh no, what happened?|That's funny.|I don't care."],
  ["talk","In a shop: How do you ask for the price?","How much is this, please?|How many is this?|What price you?"],
  ["talk","How do you end a conversation politely?","It was nice talking to you. See you!|Stop talking.|Bye, finally."],
  ["talk","Someone asks: «How are you?» What can you answer?","I'm fine, thanks. And you?|I'm eleven.|Yes, I am."],
  ["talk","You want to keep the conversation going. What do you ask?","What do you like to do in your free time?|Why are you here?|Are we done?"],
  ["talk","You bump into someone by accident. What do you say?","Sorry!|Thanks!|Cheers!"],
  ["culture","What is the capital of the United Kingdom?","London|Dublin|Edinburgh"],["culture","What is the capital of Ireland?","Dublin|Belfast|Cork"],["culture","What is the capital of the USA?","Washington, D.C.|New York|Los Angeles"],["culture","What is the capital of Canada?","Ottawa|Toronto|Vancouver"],["culture","What is the capital of Australia?","Canberra|Sydney|Melbourne"],["culture","What is the capital of New Zealand?","Wellington|Auckland|Sydney"],
  ["culture","When do people in the USA celebrate Thanksgiving?","In November|In July|In May"],["culture","What do Americans celebrate on the Fourth of July?","Independence Day|Halloween|Christmas"],["culture","Which country celebrates St Patrick's Day on 17 March?","Ireland|Australia|Canada"],["culture","What do many British people do on Bonfire Night, 5 November?","Watch fireworks|Go on an egg hunt|Eat turkey"],["culture","What is Boxing Day?","The day after Christmas Day|A boxing match|A day in summer"],["culture","Who are the Māori?","The first people of New Zealand|A football team in London|A band from the USA"],["culture","In which country is English NOT an official language?","Norway|Ireland|New Zealand"],["culture","When is Halloween?","31 October|1 May|25 December"],
  ["cognate","Which English word is like the Norwegian word «hus»?","house|horse|hose"],["cognate","Which English word is like the Norwegian word «bok»?","book|bike|back"],["cognate","Which English word is like the Norwegian word «vann»?","water|wind|van"],["cognate","Which English word is like the Norwegian word «hånd»?","hand|head|hound"],["cognate","What does «actually» mean?","faktisk|aktuelt|akkurat"],["cognate","What does «brave» mean?","modig|bra|brå"],["cognate","What does «gift» mean?","gave|gift (giftig stoff)|giftet seg"],["cognate","What does «eventually» mean?","til slutt|eventuelt|kanskje"],["cognate","What does «fabric» mean?","stoff (tekstil)|fabrikk|fabel"],
  ["wclass","Which word is a verb? – The girl quickly opens the door.","opens|girl|quickly"],["wclass","Which word is an adjective? – We have a big garden.","big|garden|have"],["wclass","Which word is a noun? – My cat sleeps a lot.","cat|sleeps|my"],["wclass","Which word is an adverb? – She sings beautifully.","beautifully|sings|she"],["wclass","Which word is a pronoun? – They live in Bergen.","They|live|Bergen"],["wclass","Which word is a preposition? – The ball is under the table.","under|ball|table"],["wclass","Which word is the subject? – Tom plays football.","Tom|plays|football"],["wclass","Which word is the verb? – The dogs ran home.","ran|dogs|home"]
];
const ENMORE = EN_RAW.map((g, i) => ({ id: "x" + i, cat: g[0], s: g[1], opts: g[2].split("|") }));

// Lytteoppgaver: [setning som leses opp, spørsmål, norsk hjelp, "riktig|feil|feil"]
const LISTEN = [
  ["I usually go to bed at nine o'clock.", "When does the person go to bed?", "Når legger personen seg?", "At nine|At five|At ten"],
  ["My sister has got two cats and a dog.", "How many cats does the sister have?", "Hvor mange katter har søsteren?", "Two|One|Three"],
  ["We are going to the beach on Saturday.", "When are they going to the beach?", "Når skal de på stranda?", "On Saturday|On Sunday|Today"],
  ["The bus to school was late this morning.", "What was late?", "Hva var forsinket?", "The bus|The train|The teacher"],
  ["I would like a cheese sandwich and an apple, please.", "What does the person want?", "Hva vil personen ha?", "A cheese sandwich and an apple|A pizza|Fish and chips"],
  ["My favourite subject is art because I love drawing.", "Why does the person like art?", "Hvorfor liker personen kunst og håndverk?", "Because they love drawing|Because it is easy|Because the teacher is funny"],
  ["It is cold and windy, so take your jacket.", "What should you take?", "Hva bør du ta med?", "Your jacket|Your bike|Your hat"],
  ["Tom lives in a small village near the sea.", "Where does Tom live?", "Hvor bor Tom?", "Near the sea|In a big city|In the mountains"],
  ["The match starts at half past four.", "When does the match start?", "Når starter kampen?", "At 4:30|At 4:00|At 5:30"],
  ["Please open your books at page twelve.", "Which page?", "Hvilken side?", "Page 12|Page 20|Page 2"],
  ["My grandmother is seventy years old, and she still plays tennis.", "What does the grandmother play?", "Hva spiller bestemoren?", "Tennis|Football|The piano"],
  ["We didn't go out yesterday because it was raining.", "Why didn't they go out?", "Hvorfor gikk de ikke ut?", "It was raining|They were tired|It was too hot"]
];

// Lesetekster nivå 2 (7. trinn): faktatekster og fortellinger
const READINGS2 = [
  { t: "Koalas", txt: "Koalas live in the east of Australia. They spend most of their lives high up in eucalyptus trees. Koalas eat only eucalyptus leaves, and they need about half a kilo every day. The leaves don't give them much energy, so koalas sleep up to twenty hours a day! A baby koala is called a joey. It lives in its mother's pouch for about six months.",
    gl: "spend=tilbringe;leaves=blader;energy=energi;pouch=pung",
    q: [["What do koalas eat?", "Eucalyptus leaves|Insects|Fish", "Hva spiser koalaer?"], ["Why do koalas sleep so much?", "The leaves don't give them much energy|They are lazy|It is too hot", "Hvorfor sover koalaer så mye?"], ["What is a baby koala called?", "A joey|A cub|A kitten", "Hva kalles en koalaunge?"]] },
  { t: "The London Underground", txt: "The London Underground is the oldest underground railway in the world. It opened in 1863. Today, millions of people travel on it every day. People in London often call it «the Tube» because the tunnels are round like a tube. If you travel on the Tube, you will hear the famous words «Mind the gap». They remind you to be careful between the train and the platform.",
    gl: "railway=jernbane;tunnels=tunneler;remind=minne om;careful=forsiktig",
    q: [["When did the Underground open?", "In 1863|In 1963|In 2003", "Når åpnet undergrunnen?"], ["Why is it called «the Tube»?", "The tunnels are round like a tube|It is very old|It is under the river", "Hvorfor kalles den «the Tube»?"], ["What does «Mind the gap» tell you?", "Be careful between the train and the platform|Buy a ticket|Sit down", "Hva betyr «Mind the gap»?"]] },
  { t: "The history of pizza", txt: "Pizza comes from Naples in Italy. Long ago, it was cheap food for poor people. In 1889, a baker made a special pizza for Queen Margherita. It had tomatoes, white cheese and green basil, the colours of the Italian flag. Today the pizza Margherita is famous all over the world. Italian immigrants brought pizza to the USA, and now Americans eat billions of slices every year.",
    gl: "cheap=billig;poor=fattig;immigrants=innvandrere;slices=stykker",
    q: [["Where does pizza come from?", "Naples in Italy|New York|Paris", "Hvor kommer pizza fra?"], ["Why did the pizza Margherita have red, white and green?", "They are the colours of the Italian flag|The queen liked green|It was Christmas", "Hvorfor hadde pizzaen rødt, hvitt og grønt?"], ["Who brought pizza to the USA?", "Italian immigrants|The queen|A baker from Norway", "Hvem tok med pizza til USA?"]] },
  { t: "Recycling", txt: "Every year, people throw away millions of tonnes of rubbish. A lot of it can be recycled. Recycling means that old things are used to make new things. Paper can become new paper, and plastic bottles can become clothes or toys. In Norway, most people return their bottles to the shop and get money back. Recycling saves energy and is good for nature.",
    gl: "throw away=kaste;rubbish=søppel;return=levere tilbake;saves=sparer",
    q: [["What does recycling mean?", "Using old things to make new things|Throwing everything away|Buying new things", "Hva betyr resirkulering?"], ["What can plastic bottles become?", "Clothes or toys|Paper|Food", "Hva kan plastflasker bli til?"], ["What do people in Norway get when they return bottles?", "Money|A new bottle|Nothing", "Hva får man i Norge når man leverer flasker?"]] },
  { t: "The new girl", txt: "When Zara started at her new school in Manchester, she didn't know anyone. In the first break she stood alone by the wall. Then a boy with red hair came over. «Do you want to play football with us?» he asked. Zara wasn't very good at football, but she said yes. She scored a goal by accident, and everybody laughed – in a nice way. After that day, Zara never stood alone again.",
    gl: "anyone=noen;alone=alene;by accident=ved et uhell;laughed=lo",
    q: [["How did Zara feel in the first break?", "Alone|Angry|Excited", "Hvordan hadde Zara det i det første friminuttet?"], ["What did the boy ask her?", "If she wanted to play football|Where she lived|What her name was", "Hva spurte gutten om?"], ["What is the main message of the story?", "A small kind act can make a big difference|Football is the best sport|Red hair is nice", "Hva er hovedbudskapet i fortellingen?"]] },
  { t: "Thanksgiving", txt: "Thanksgiving is a big holiday in the USA. It is on the fourth Thursday in November. Families come together and eat a big dinner with turkey, potatoes and pumpkin pie. Many people say what they are thankful for. The day after Thanksgiving is called Black Friday. Then many shops have big sales, and some people start buying Christmas presents.",
    gl: "thankful=takknemlig;pumpkin pie=gresskarpai;sales=salg",
    q: [["When is Thanksgiving?", "The fourth Thursday in November|The first Monday in July|On Christmas Eve", "Når er Thanksgiving?"], ["What do people often eat?", "Turkey and pumpkin pie|Fish and chips|Pizza", "Hva spiser folk ofte?"], ["What is Black Friday?", "A day with big sales|A sad day|A holiday in Norway", "Hva er Black Friday?"]] }
];

const WRITE_EN = [
  { p: "Write 4–6 sentences about your best friend.", tips: ["Use he/she + verb with -s (she likes, he plays)", "Capital letter and full stop", "Use at least two adjectives", "Tell what you do together"] },
  { p: "Write about your last weekend. What did you do?", tips: ["Use past tense: I went, I played, I saw", "Use first, then, after that", "At least five sentences"] },
  { p: "Describe your dream holiday. Where would you go and why?", tips: ["Use «because»", "Use adjectives: beautiful, warm, exciting", "At least five sentences"] },
  { p: "Write a short story that starts: «When I opened the door, I couldn't believe my eyes…»", tips: ["Tell what you saw", "Use past tense", "Give the story an ending"] },
  { p: "Should children have homework? Write what you think and why.", tips: ["Start with «I think…»", "Give two reasons", "Use «because» and «but»"] },
  { p: "Write an email to a pen friend in England. Tell about yourself and ask two questions.", tips: ["Start with «Hi» or «Dear»", "Tell your age, hobbies and family", "Ask two questions", "End with «Best wishes»"] },
  { p: "Write about a tradition in Norway, for example 17 May or Christmas, so that an English child understands it.", tips: ["Explain what people do", "Use present tense: people eat, children wear", "At least five sentences"] },
  { p: "Write a review of a book, film or game you like.", tips: ["What is it about?", "What did you like? Why?", "Give it stars from 1 to 6"] }
];
