/* Term 2 Remedial · Grade 9 General · Chapter 3: Nearest and Dearest
   Original practice written from the Term 2 CCG (2026–2027). */
var U=window.UNIT={key:"g9g_ch3",groupName:"Grade 9 General",title:"Chapter 3: Nearest and Dearest",icon:"💞",
 topics:"Family, friends and keeping in touch · Present simple and present continuous · Describing people",
 other:{href:"ch4.html",label:"Chapter 4"}};
U.words=[
 {w:"keep in touch",e:"🤝",d:"keep talking or writing to someone",x:"I keep in touch with my cousins.",lv:"support"},
 {w:"relatives",e:"👨‍👩‍👧",d:"people in your family",x:"My relatives visit us on Eid.",lv:"support"},
 {w:"close",e:"💞",d:"having a strong, friendly relationship",x:"My sister and I are very close.",lv:"support"},
 {w:"video call",e:"📱",d:"a phone call where you can see the person",x:"We make a video call to Grandma.",lv:"support"},
 {w:"friendly",e:"😊",d:"kind and nice to people",x:"Our neighbour is friendly.",lv:"support"},
 {w:"generous",e:"🎁",d:"happy to give things to others",x:"My grandfather is generous.",lv:"support"},
 {w:"post online",e:"🌐",d:"put a photo or message on the internet",x:"She posts photos online.",lv:"core"},
 {w:"updates",e:"🔔",d:"new information about what is happening",x:"I send my family updates every day.",lv:"core"},
 {w:"grow up",e:"🌱",d:"change from a child to an adult",x:"I grew up in Al Ain.",lv:"core"},
 {w:"privacy",e:"🔒",d:"keeping your personal information secret",x:"Check your privacy settings.",lv:"core"},
 {w:"advantage / disadvantage",e:"⚖️",d:"a good point / a bad point",x:"One advantage of phones is speed.",lv:"stretch"},
 {w:"rely on",e:"🧱",d:"need and trust someone or something",x:"Many families rely on messaging apps.",lv:"stretch"}
];

U.grammar={title:"Present simple or present continuous?",
 support:{
  rule:"<b>Present simple</b> = things we do <b>every day</b> (habits).<br>She <b>calls</b> her grandmother every Friday.<br><b>Present continuous</b> = things happening <b>now</b>.<br>She <b>is calling</b> her grandmother now.",
  tip:"Look for clue words: <b>every day, always, usually</b> → present simple. <b>now, look!, at the moment</b> → present continuous.",
  qs:[
   {q:"I ___ my cousin every weekend.",o:["visit","am visiting"],a:0,why:"every weekend = habit → present simple."},
   {q:"Look! Dad ___ a video call now.",o:["makes","is making"],a:1,why:"Look! + now → present continuous."},
   {q:"My sister ___ very friendly.",o:["is","are"],a:0,why:"She / my sister → is."},
   {q:"We ___ in touch on WhatsApp.",o:["keep","keeps"],a:0,why:"We → keep (no -s)."},
   {q:"Grandma ___ tea at the moment.",o:["drinks","is drinking"],a:1,why:"at the moment → present continuous."}
  ]},
 core:{
  rule:"<b>Present simple</b>: routines, facts, likes. He <b>messages</b> his friends every day.<br><b>Present continuous</b>: now, or temporary situations. This week he <b>is staying</b> with his uncle.",
  tip:"Remember the <b>-s</b> with he / she / it, and <b>am / is / are + -ing</b> for the continuous.",
  qs:[
   {q:"My brother usually ___ (play) football after school.",o:["plays","is playing","play"],a:0,why:"usually → present simple, he → plays."},
   {q:"This week, my aunt ___ (stay) with us.",o:["stays","is staying","stay"],a:1,why:"Temporary situation → present continuous."},
   {q:"___ your parents ___ social media?",o:["Do / use","Are / use","Does / use"],a:0,why:"Question with they → Do ... use?"},
   {q:"Shh! The baby ___ (sleep).",o:["sleeps","is sleeping","sleep"],a:1,why:"Shh! = happening now."},
   {q:"My best friend ___ (not / live) near me.",o:["doesn't live","isn't living","don't live"],a:0,why:"Fact about where she lives → doesn't live."}
  ]},
 stretch:{
  rule:"Use both tenses together to describe people and life now: <i>My cousin <b>lives</b> in Sharjah, but this year she <b>is studying</b> in Dubai, so we <b>are</b> not <b>seeing</b> each other much.</i>",
  tip:"Some verbs are almost never continuous: <b>know, like, love, want, need, believe</b>. Say <i>I know</i>, not <i>I am knowing</i>.",
  qs:[
   {q:"I ___ my grandfather's stories. They are amazing.",o:["love","am loving","loving"],a:0,why:"love is a state verb → present simple."},
   {q:"More and more families ___ video calls these days.",o:["use","are using","uses"],a:1,why:"A changing trend → present continuous."},
   {q:"She ___ what she wants to study yet.",o:["doesn't know","isn't knowing","don't know"],a:0,why:"know is a state verb."},
   {q:"Why ___ you ___ at your phone? Is something wrong?",o:["are / looking","do / look","is / looking"],a:0,why:"Right now → present continuous question."},
   {q:"My uncle ___ abroad, so we ___ him updates every day.",o:["works / send","is working / sends","work / sending"],a:0,why:"Facts and routines → works / send."}
  ]}
};

U.reading={
 support:{title:"My Family Group Chat",
  text:"My name is Mariam. I have a big family. My grandmother lives in Fujairah. My uncle lives in Canada. We have a family group chat. Every day, we send photos and messages. My grandmother likes the photos. She is happy. On Fridays, we make a video call. It is fun!",
  bank:["group chat","messages","video call","Fujairah","Canada"],
  qs:[
   {q:"Where does Mariam's grandmother live?",o:["In Fujairah","In Canada","In Dubai"],a:0},
   {q:"What do they send every day?",o:["Letters","Photos and messages","Gifts"],a:1},
   {q:"When do they make a video call?",o:["On Mondays","On Fridays","Every night"],a:1},
   {q:"True or false: The grandmother is sad.",o:["True","False"],a:1}
  ]},
 core:{title:"Staying Connected",
  text:"Today, many families live far apart. Some parents work in another city, and some brothers and sisters study abroad. Social networking helps them keep in touch. People post updates online, share photos and make video calls for free. However, there are disadvantages too. Some people spend too much time on their phones and forget to talk to the people next to them. Also, it is important to protect your privacy and not share personal information with strangers.",
  bank:["far apart","abroad","for free","disadvantages","privacy"],
  qs:[
   {q:"Why do families use social networking?",o:["To keep in touch","To buy things","To study"],a:0},
   {q:"Which is an advantage in the text?",o:["Video calls are free","People forget to talk","Strangers see your information"],a:0},
   {q:"What is one disadvantage?",o:["Phones are cheap","People spend too much time on phones","Families live close"],a:1},
   {q:"What does 'privacy' mean here?",o:["Keeping personal information safe","Making new friends","Posting photos"],a:0}
  ]},
 stretch:{title:"Connected, but Close?",
  text:"Thirty years ago, a family member who moved abroad might send a letter once a month. Today, the same family can share updates every minute. Social networking has made it easy and free to stay in touch, and for many grandparents a video call is the highlight of the week. Yet some experts believe that constant messaging can make relationships shallower. A quick emoji is not the same as a real conversation, and teenagers who are always online may feel lonely even when they have hundreds of contacts. The answer, perhaps, is balance: technology should bring people together, not replace the time we spend face to face.",
  bank:["highlight","constant","shallower","contacts","balance","face to face"],
  qs:[
   {q:"How did families keep in touch thirty years ago?",o:["By letter","By video call","By group chat"],a:0},
   {q:"What does 'shallower' suggest about relationships?",o:["They are less deep","They are stronger","They are longer"],a:0},
   {q:"Why might teenagers feel lonely, according to the text?",o:["They have no phone","Online contacts are not real conversations","Their grandparents live far away"],a:1},
   {q:"What is the writer's main message?",o:["Stop using phones","Use technology in balance","Write more letters"],a:1}
  ]}
};

U.say={
 support:["I keep in touch with my family.","My grandmother is kind and generous.","We make a video call every Friday."],
 core:["I'm close to my cousin. We message each other every day.","At the moment, my brother is studying abroad.","One advantage of video calls is that they are free."],
 stretch:["Social networking helps families stay connected, but balance is important.","My grandfather, who lives in Fujairah, loves telling stories about growing up.","In my opinion, a real conversation is better than a quick emoji."]
};
U.speak={
 support:"Talk about one person in your family. Use: <i>This is my ___. He / She is ___. He / She lives in ___. Every day, he / she ___.</i>",
 core:"Describe someone you are close to. Say what they look like, what they are like, what they usually do and what they are doing these days.",
 stretch:"Give a 1-minute opinion: <i>Does social networking bring families closer?</i> Give one advantage, one disadvantage and your conclusion."
};

U.write={
 support:{task:"Write 4–5 sentences about a person you love.",frame:["This is my ___ .","His / Her name is ___ .","He / She is ___ and ___ . (tall, kind, funny, generous)","Every day, he / she ___ .","I love him / her because ___ ."],min:25},
 core:{task:"Write a paragraph (60–80 words) describing a family member or friend you are close to.",frame:["Topic sentence: The person I am closest to is ___ .","Looks: He / She has ___ hair and ___ eyes.","Personality: He / She is very ___ . For example, ___ .","Routine: Every ___ , we ___ .","Now: These days, he / she is ___ .","Closing: I am lucky to have ___ because ___ ."],min:60},
 stretch:{task:"Write a paragraph (90–120 words): How does technology help your family stay connected? Give advantages and one disadvantage.",frame:["Topic sentence: answer the question in one sentence.","Advantage 1 + example (First, ...).","Advantage 2 + example (Also, ...).","Disadvantage (However, ...).","Conclusion with your opinion (In conclusion, ...)."],min:90}
};

U.check=[
 {q:"We use video calls to keep in ___ with our relatives.",o:["touch","hand","time"],a:0},
 {q:"My grandmother ___ us every Friday.",o:["visits","is visiting now","visit"],a:0},
 {q:"Look! My brother ___ a video call.",o:["makes","is making","make"],a:1},
 {q:"A person who likes giving things is ___ .",o:["generous","shy","lazy"],a:0},
 {q:"\"People in your family\" are your ___ .",o:["neighbours","relatives","strangers"],a:1},
 {q:"One ___ of social networking is that it is free.",o:["advantage","disadvantage","privacy"],a:0},
 {q:"She ___ what to say.",o:["doesn't know","isn't knowing","not know"],a:0},
 {q:"Choose the correct sentence.",o:["My sister is taller than me.","My sister is more tall than me.","My sister tall than me."],a:0}
];
