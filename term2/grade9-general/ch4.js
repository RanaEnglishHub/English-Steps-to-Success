/* Term 2 Remedial · Grade 9 General · Chapter 4: Get Well Soon!
   Original practice written from the Term 2 CCG (2026–2027). */
var U=window.UNIT={key:"g9g_ch4",groupName:"Grade 9 General",title:"Chapter 4: Get Well Soon!",icon:"🩺",
 topics:"Health problems and the body · Advice with should / must · Past simple for accidents · Home remedies",
 other:{href:"ch3.html",label:"Chapter 3"}};
U.words=[
 {w:"headache",e:"🤕",d:"a pain in your head",x:"I have a headache. I need to rest.",lv:"support"},
 {w:"sore throat",e:"😷",d:"pain in your throat when you swallow",x:"She has a sore throat and a cough.",lv:"support"},
 {w:"cough",e:"🤧",d:"push air out of your throat with a noise",x:"Drink warm water for your cough.",lv:"support"},
 {w:"medicine",e:"💊",d:"something you take to get better",x:"Take this medicine after lunch.",lv:"support"},
 {w:"rest",e:"🛌",d:"stop working and relax",x:"You should rest at home today.",lv:"support"},
 {w:"healthy",e:"🥗",d:"good for your body",x:"Fruit is healthy food.",lv:"support"},
 {w:"sprained",e:"🦶",d:"hurt a joint, like your ankle, by twisting it",x:"I sprained my ankle in PE.",lv:"core"},
 {w:"dizzy",e:"💫",d:"feeling that everything is turning",x:"I felt dizzy in the hot sun.",lv:"core"},
 {w:"junk food",e:"🍟",d:"food with a lot of fat, sugar or salt",x:"Don't eat junk food every day.",lv:"core"},
 {w:"first aid",e:"🩹",d:"quick help for someone who is hurt",x:"She learned first aid at school.",lv:"core"},
 {w:"remedy",e:"🍯",d:"a way to treat an illness",x:"Honey is a popular home remedy.",lv:"stretch"},
 {w:"balanced diet",e:"⚖️",d:"eating the right amounts of different foods",x:"A balanced diet gives you energy.",lv:"stretch"}
];
U.grammar={title:"Giving advice: should / shouldn't / must",
 support:{rule:"<b>should</b> + verb = good idea. <i>You <b>should</b> drink water.</i><br><b>shouldn't</b> + verb = bad idea. <i>You <b>shouldn't</b> eat junk food.</i>",
  tip:"After should, use the <b>base verb</b>: should <b>go</b> (not should goes / should to go).",
  qs:[
   {q:"You have a cold. You ___ rest.",o:["should","shouldn't"],a:0,why:"Resting is a good idea."},
   {q:"You ___ eat a lot of sweets.",o:["should","shouldn't"],a:1,why:"Too many sweets is a bad idea."},
   {q:"She should ___ to the doctor.",o:["go","goes"],a:0,why:"should + base verb: go."},
   {q:"You ___ sleep eight hours.",o:["should","shouldn't"],a:0,why:"Sleep is good for you."},
   {q:"He ___ play football with a sprained ankle.",o:["should","shouldn't"],a:1,why:"It will hurt more."}
  ]},
 core:{rule:"<b>should</b> = advice. <b>must</b> = it is very important / a rule. <b>mustn't</b> = it is not allowed.<br><i>You <b>should</b> eat more fruit. You <b>must</b> take this medicine twice a day. You <b>mustn't</b> run in the hospital.</i>",
  tip:"Doctors and rules use <b>must</b>. Friends giving advice use <b>should</b>.",
  qs:[
   {q:"Doctor: You ___ take one tablet every morning.",o:["must","mustn't","can't"],a:0,why:"A doctor's instruction → must."},
   {q:"You ___ eat in the science lab. It's a rule.",o:["mustn't","should","must"],a:0,why:"Not allowed → mustn't."},
   {q:"I think you ___ go to bed early tonight.",o:["should","mustn't","shouldn't"],a:0,why:"Friendly advice → should."},
   {q:"You ___ drink so many fizzy drinks.",o:["shouldn't","must","should"],a:0,why:"Bad idea → shouldn't."},
   {q:"___ I take this medicine with food?",o:["Should","Must not","Shoulds"],a:0,why:"Question form: Should I …?"}
  ]},
 stretch:{rule:"Compare: <b>must / have to</b> (necessary) · <b>don't have to</b> (not necessary) · <b>mustn't</b> (not allowed) · <b>should / ought to</b> (advice).<br><i>You <b>don't have to</b> see a doctor for a small cut, but you <b>should</b> clean it.</i>",
  tip:"<b>mustn't</b> and <b>don't have to</b> are very different: <i>You mustn't swim</i> = it is forbidden. <i>You don't have to swim</i> = you can choose.",
  qs:[
   {q:"It's a small cold. You ___ stay in hospital.",o:["don't have to","mustn't","must"],a:0,why:"Not necessary → don't have to."},
   {q:"You ___ give this medicine to children under 6. It's dangerous.",o:["mustn't","don't have to","should"],a:0,why:"Forbidden → mustn't."},
   {q:"If your ankle is swollen, you ought ___ put ice on it.",o:["to","—","for"],a:0,why:"ought to + verb."},
   {q:"Patients ___ wear a mask in this area. It's the rule.",o:["have to","don't have to","ought"],a:0,why:"A rule → have to."},
   {q:"You ___ go to the gym every day, but you should walk more.",o:["don't have to","mustn't","have"],a:0,why:"Not necessary."}
  ]}
};
U.reading={
 support:{title:"At the Clinic",
  text:"Sara is at the school clinic. She has a headache and a sore throat. The nurse checks her temperature. It is 38 degrees. The nurse says, \"You have a cold. You should go home and rest. You should drink warm water. You shouldn't go to school tomorrow.\" Sara calls her mother. Her mother comes to take her home.",
  bank:["clinic","nurse","temperature","cold","rest"],
  qs:[
   {q:"Where is Sara?",o:["At the school clinic","At the hospital","At home"],a:0},
   {q:"What is wrong with Sara?",o:["A headache and a sore throat","A sprained ankle","A backache"],a:0},
   {q:"What should Sara drink?",o:["Warm water","Cold juice","Coffee"],a:0},
   {q:"True or false: Sara should go to school tomorrow.",o:["True","False"],a:1}
  ]},
 core:{title:"Healthy Body, Healthy Mind",
  text:"Being healthy is not only about your body. It is also about your mind. Doctors say teenagers should sleep eight to ten hours every night. They should also eat a balanced diet with fruit, vegetables and protein. Junk food gives you quick energy, but you feel tired soon after. Exercise is important too: thirty minutes of walking a day helps your heart and makes you feel happier. Finally, you should take breaks from your phone. Talking to friends face to face is good for your mind.",
  bank:["balanced diet","protein","junk food","exercise","heart"],
  qs:[
   {q:"How many hours should teenagers sleep?",o:["8–10 hours","5–6 hours","12 hours"],a:0},
   {q:"What happens after you eat junk food?",o:["You feel tired soon","You sleep better","You feel calm all day"],a:0},
   {q:"Why is walking good, according to the text?",o:["It helps your heart and mood","It makes you hungry","It is fast"],a:0},
   {q:"The main idea is that health is about ___.",o:["body and mind","only food","only sport"],a:0}
  ]},
 stretch:{title:"The Danger of Home Remedies",
  text:"In many families, grandparents have a remedy for every problem: honey for a cough, warm salt water for a sore throat, or oil for a burn. Some of these remedies really help. Honey, for example, can soothe a cough. However, doctors warn that other remedies can be harmful. Putting butter or oil on a burn traps the heat and can make the injury worse; cool running water is much safer. The problem is that people often trust a remedy because it is traditional, not because it works. In my opinion, home remedies can be useful for small problems, but you should always see a doctor if the problem is serious or does not get better.",
  bank:["remedy","soothe","harmful","burn","traditional","serious"],
  qs:[
   {q:"Which remedy does the writer say can help?",o:["Honey for a cough","Butter on a burn","Oil on a burn"],a:0},
   {q:"Why is oil on a burn dangerous?",o:["It traps the heat","It is too cold","It is expensive"],a:0},
   {q:"Why do people trust some remedies, according to the writer?",o:["Because they are traditional","Because doctors sell them","Because they are new"],a:0},
   {q:"What is the writer's opinion?",o:["Use remedies for small problems, but see a doctor for serious ones","Never use home remedies","Home remedies are always better than medicine"],a:0}
  ]}
};
U.say={
 support:["I have a headache.","You should drink water.","You shouldn't eat junk food."],
 core:["What's the matter? My throat is sore.","You must take this medicine twice a day.","I sprained my ankle when I was playing football."],
 stretch:["You don't have to see a doctor, but you should rest.","Yesterday I felt dizzy because I didn't drink enough water.","In my opinion, home remedies are useful for small problems only."]
};
U.speak={
 support:"Role-play at the clinic. A: <i>What's the matter?</i> B: <i>I have a ___.</i> A: <i>You should ___. You shouldn't ___.</i>",
 core:"Tell your partner about a time you were ill or hurt. Say what happened, how you felt and what you did. Use the past simple.",
 stretch:"Give a 1-minute talk: <i>Three habits every teenager should have.</i> Use should / must / don't have to and give a reason for each habit."
};
U.write={
 support:{task:"Write 4–5 sentences of advice for a friend with a cold.",frame:["You have a cold.","You should ___ .","You should ___ .","You shouldn't ___ .","Get well soon!"],min:20},
 core:{task:"Write a short health advice text (60–80 words): How to be healthy at school.",frame:["Topic sentence: There are some easy ways to be healthy at school.","First, you should ___ because ___ .","Also, you must ___ .","You shouldn't ___ because ___ .","Finally, ___ .","Closing: If you follow this advice, you will ___ ."],min:60},
 stretch:{task:"Write an opinion paragraph (90–120 words): Are home remedies safe?",frame:["Topic sentence: give your opinion.","Reason 1 + example (Firstly, ...).","Reason 2 + example (Moreover, ...).","The other side (However, some people think ...).","Conclusion (To sum up, ...)."],min:90}
};
U.check=[
 {q:"I have a pain in my head. I have a ___.",o:["headache","backache","sore throat"],a:0},
 {q:"You have a fever. You ___ go to school today.",o:["shouldn't","should","must"],a:0},
 {q:"She should ___ some medicine.",o:["take","takes","to take"],a:0},
 {q:"Yesterday I ___ my ankle in PE.",o:["sprained","sprain","am spraining"],a:0},
 {q:"Doctor: You ___ take this twice a day.",o:["must","mustn't","don't"],a:0},
 {q:"Chips and sweets are ___ .",o:["junk food","a balanced diet","first aid"],a:0},
 {q:"I ___ dizzy because it was very hot.",o:["felt","feel","feeling"],a:0},
 {q:"Choose the correct sentence.",o:["You should drink more water.","You should to drink more water.","You should drinks more water."],a:0}
];
