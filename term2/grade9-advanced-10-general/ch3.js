/* Term 2 Remedial · Grade 9 Advanced / Grade 10 General · Chapter 3: Diet? A Piece of Cake!
   Original practice written from the Term 2 CCG (2026–2027). */
var U=window.UNIT={key:"g9a10g_ch3",groupName:"Grade 9 Advanced / Grade 10 General",title:"Chapter 3: Diet? A Piece of Cake!",icon:"🥗",
 topics:"Food, diets and healthy eating · Quantifiers · Comparatives · Imperatives for recipes · should / must",
 other:{href:"ch4.html",label:"Chapter 4"}};
U.words=[
 {w:"diet",e:"🍽️",d:"the food you usually eat",x:"My diet has a lot of vegetables.",lv:"support"},
 {w:"healthy",e:"🥦",d:"good for your body",x:"Dates are a healthy snack.",lv:"support"},
 {w:"snack",e:"🍪",d:"a small amount of food between meals",x:"I have a snack after school.",lv:"support"},
 {w:"meal",e:"🍛",d:"breakfast, lunch or dinner",x:"Lunch is my biggest meal.",lv:"support"},
 {w:"ingredients",e:"🧂",d:"the foods you use to make a dish",x:"The ingredients are rice, chicken and spices.",lv:"support"},
 {w:"recipe",e:"📖",d:"instructions for cooking a dish",x:"This is my mother's recipe for harees.",lv:"support"},
 {w:"protein",e:"🍗",d:"food like meat, fish and eggs that builds muscles",x:"Fish is full of protein.",lv:"core"},
 {w:"processed food",e:"🥫",d:"food changed in a factory, often with added salt or sugar",x:"Chips are processed food.",lv:"core"},
 {w:"balanced diet",e:"⚖️",d:"eating the right amounts of different foods",x:"A balanced diet gives you energy.",lv:"core"},
 {w:"portion",e:"🥄",d:"the amount of food for one person",x:"The portions in this restaurant are big.",lv:"core"},
 {w:"nutritious",e:"💪",d:"full of things your body needs",x:"Lentil soup is cheap and nutritious.",lv:"stretch"},
 {w:"consumption",e:"📈",d:"how much people eat or use",x:"Sugar consumption is increasing.",lv:"stretch"}
];
U.grammar={title:"Talking about amounts: quantifiers",
 support:{rule:"<b>a lot of</b> = big amount. <b>some</b> = a small amount. <b>no / not any</b> = zero.<br><i>I eat <b>a lot of</b> fruit. I eat <b>some</b> bread. I eat <b>no</b> fast food.</i>",
  tip:"Questions and negatives: <b>any</b>. <i>Do you eat <b>any</b> sweets? I don't eat <b>any</b> sweets.</i>",
  qs:[
   {q:"I eat ___ vegetables. I love them!",o:["a lot of","no"],a:0,why:"I love them → a big amount."},
   {q:"Do you have ___ milk?",o:["any","a lot"],a:0,why:"Question → any."},
   {q:"I don't eat ___ chips.",o:["any","some"],a:0,why:"Negative → any."},
   {q:"Can I have ___ water, please?",o:["some","any"],a:0,why:"Asking politely → some."},
   {q:"There are ___ sweets in my bag. It's empty.",o:["no","a lot of"],a:0,why:"Empty → no."}
  ]},
 core:{rule:"<b>how much</b> + uncountable (water, rice, sugar). <b>how many</b> + countable (apples, meals).<br><b>a little</b> + uncountable · <b>a few</b> + countable.<br><i>How <b>many</b> meals do you eat? I eat <b>a few</b> snacks and <b>a little</b> rice.</i>",
  tip:"Can you count it (1 apple, 2 apples)? → many / a few. If not (water, sugar) → much / a little.",
  qs:[
   {q:"How ___ water do you drink every day?",o:["much","many","few"],a:0,why:"water is uncountable."},
   {q:"How ___ eggs are in the recipe?",o:["many","much","little"],a:0,why:"eggs are countable."},
   {q:"Add ___ salt. Not too much!",o:["a little","a few","many"],a:0,why:"salt is uncountable."},
   {q:"I only eat ___ biscuits a week.",o:["a few","a little","much"],a:0,why:"biscuits are countable."},
   {q:"Most students in our survey eat ___ fruit every day.",o:["some","many","a few"],a:0,why:"fruit (as a food) is uncountable here."}
  ]},
 stretch:{rule:"Report survey results with <b>proportions</b>: <b>all / most / half / some / a few / none</b> of the students.<br><i><b>Most of</b> the students eat breakfast, but <b>only a few</b> eat vegetables at lunch. <b>None of</b> them skip dinner.</i>",
  tip:"Use a <b>plural verb</b> after <i>most of the students</i>: <i>Most of the students <b>eat</b> …</i>. After <i>none of</i>, both singular and plural are accepted in modern English.",
  qs:[
   {q:"18 of 20 students eat breakfast: ___ of the students eat breakfast.",o:["Most","A few","None"],a:0,why:"18/20 is most."},
   {q:"10 of 20 students drink coffee: ___ of the students drink coffee.",o:["Half","All","Most"],a:0,why:"10/20 = half."},
   {q:"0 of 20 students eat fast food every day: ___ of them eat fast food daily.",o:["None","Some","Half"],a:0,why:"0 = none."},
   {q:"Only 2 of 20 students cook at home: ___ students cook at home.",o:["Only a few","Most","All"],a:0,why:"2/20 = only a few."},
   {q:"Fewer and fewer people ___ home-cooked meals these days.",o:["are eating","eats","is eating"],a:0,why:"A changing trend, plural subject."}
  ]}
};
U.reading={
 support:{title:"My Healthy Day",
  text:"My name is Hessa. I eat three meals a day. For breakfast, I have eggs and bread. At school, I have an apple as a snack. For lunch, I eat rice, fish and salad. I drink a lot of water. I don't eat a lot of sweets. On Fridays, my family eats together. We eat my grandmother's machboos. It is delicious!",
  bank:["meals","breakfast","snack","lunch","delicious"],
  qs:[
   {q:"How many meals does Hessa eat?",o:["Three","Two","Five"],a:0},
   {q:"What is her snack at school?",o:["An apple","Chips","A sandwich"],a:0},
   {q:"What does she drink a lot of?",o:["Water","Juice","Milk"],a:0},
   {q:"True or false: Hessa eats a lot of sweets.",o:["True","False"],a:1}
  ]},
 core:{title:"The Problem with Processed Food",
  text:"Today, many families buy processed food because it is quick and cheap. Ready meals, chips and fizzy drinks are easy to find in every supermarket. However, this food often has a lot of salt, sugar and fat, and very little fibre. Experts say that eating too much processed food can lead to weight gain and heart problems. Fresh food, on the other hand, is more nutritious. Cooking simple meals at home, such as grilled fish with vegetables, takes a little more time, but it is much healthier.",
  bank:["processed","ready meals","fibre","weight gain","fresh"],
  qs:[
   {q:"Why do families buy processed food?",o:["It is quick and cheap","It is healthier","It has more fibre"],a:0},
   {q:"What does processed food often have a lot of?",o:["Salt, sugar and fat","Fibre and vitamins","Water"],a:0},
   {q:"What is the main argument of the text?",o:["Fresh home-cooked food is healthier","Supermarkets are bad","Fish is expensive"],a:0},
   {q:"'On the other hand' introduces ___.",o:["a contrast","an example","a result"],a:0}
  ]},
 stretch:{title:"Less Processing, Please!",
  text:"Over the past thirty years, the consumption of ultra-processed food in the UAE and many other countries has increased sharply. Supermarket shelves are full of products that are designed to be convenient, attractive and long-lasting. The problem is that convenience often comes at a cost. Studies suggest that people who eat a lot of ultra-processed food are more likely to develop diabetes and heart disease. Some governments have responded by adding sugar taxes or clear labels on packaging. Nevertheless, the most powerful change may happen at home. When families plan their meals, cook together and choose fresh ingredients, they not only improve their health but also save money and reduce food waste.",
  bank:["consumption","sharply","convenient","diabetes","labels","nevertheless","food waste"],
  qs:[
   {q:"What has happened to ultra-processed food consumption?",o:["It has increased sharply","It has fallen","It has stayed the same"],a:0},
   {q:"What 'cost' does the writer mean?",o:["Health problems","Higher prices only","Longer cooking time"],a:0},
   {q:"How have some governments responded?",o:["Sugar taxes and clear labels","Closing supermarkets","Banning fresh food"],a:0},
   {q:"According to the writer, cooking at home also ___.",o:["saves money and reduces waste","takes no time","is always cheaper than fast food"],a:0}
  ]}
};
U.say={
 support:["I eat three meals a day.","I drink a lot of water.","I don't eat a lot of sweets."],
 core:["How much water do you drink every day?","Most of my friends eat breakfast at home.","First, wash the rice. Then, add the water."],
 stretch:["Half of the students we asked skip breakfast at least twice a week.","Processed food is convenient; however, it is often less nutritious.","In my opinion, schools should sell healthier snacks."]
};
U.speak={
 support:"Talk about your food. Use: <i>For breakfast, I eat ___. My favourite snack is ___. I drink a lot of ___. I don't eat a lot of ___.</i>",
 core:"Ask 3 classmates: <i>How many meals do you eat? How much water do you drink? Do you eat any fast food?</i> Then report: <i>Most of them … / A few of them …</i>",
 stretch:"Explain how to cook a simple dish from your region in 1 minute. Use First, Then, Next, After that, Finally and imperatives (cut, mix, add, fry, serve)."
};
U.write={
 support:{task:"Write 4–5 sentences about what you eat.",frame:["I eat ___ meals a day.","For breakfast, I eat ___ .","For lunch, I eat ___ .","My favourite snack is ___ .","I think my diet is healthy / not healthy because ___ ."],min:25},
 core:{task:"Write a paragraph (60–80 words): Is your diet healthy?",frame:["Topic sentence: My diet is quite healthy / not very healthy.","Good habits: I eat a lot of ___ and some ___ .","Bad habits: However, I eat too much / too many ___ .","Change: I should ___ .","Closing: In conclusion, ___ ."],min:60},
 stretch:{task:"Write a paragraph (90–120 words): Should schools ban fast food and fizzy drinks?",frame:["Topic sentence: your opinion.","Reason 1 + evidence (Firstly, ...).","Reason 2 + evidence (In addition, ...).","Counterargument (Some people argue that ... However, ...).","Conclusion (To conclude, ...)."],min:90}
};
U.check=[
 {q:"Breakfast, lunch and dinner are ___.",o:["meals","snacks","recipes"],a:0},
 {q:"How ___ sugar do you put in your tea?",o:["much","many","few"],a:0},
 {q:"I eat ___ apples every week.",o:["a few","a little","much"],a:0},
 {q:"___ the onion into small pieces.",o:["Cut","Cuts","Cutting"],a:0},
 {q:"Fresh food is ___ than processed food.",o:["healthier","more healthy","healthiest"],a:0},
 {q:"You ___ eat fast food every day.",o:["shouldn't","should","must"],a:0},
 {q:"The things you need for a recipe are the ___.",o:["ingredients","portions","meals"],a:0},
 {q:"18 of 20 students like rice: ___ of the students like rice.",o:["Most","None","A few"],a:0}
];
