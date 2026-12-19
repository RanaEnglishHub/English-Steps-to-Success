/* Term 2 Remedial Mock Exams 1–2 · Grade 9 Advanced / Grade 10 General. Original exam-style practice, a little easier than the real exam. */
window.T2_MOCKS = window.T2_MOCKS || [];
window.T2_MOCKS.push({
  id: 'mock1', title: 'Mock Exam 1', covers: 'Chapter 3: Diet? A Piece of Cake!', level: 'Warm-up · easier than the real exam',
  reading: { minutes: 60, sections: [
    { type: 'text', title: 'Text 1: The School Canteen', kind: 'School newsletter', text: [
      'This term, our school canteen has a new menu. In the past, students bought a lot of chips, sweets and fizzy drinks. Now the canteen sells fruit, sandwiches, salads and water.',
      'At first, some students were not happy. They missed their favourite snacks. But after a few weeks, many students started to enjoy the new food. The fruit cups are now the most popular snack.',
      'Our principal says students who eat healthy food can concentrate better in class. She also says the canteen will add a "healthy dish of the week" from a different country every month.'
    ], qs: [
      { q: 'What did students buy a lot of in the past?', o: ['chips, sweets and fizzy drinks', 'fruit and salads', 'sandwiches and water'], a: 0, why: 'Paragraph 1.' },
      { q: 'How did some students feel at first?', o: ['not happy', 'excited', 'hungry'], a: 0, why: 'Paragraph 2.' },
      { q: 'What is the most popular snack now?', o: ['fruit cups', 'salads', 'chips'], a: 0, why: 'Paragraph 2.' },
      { q: 'Why is healthy food good, according to the principal?', o: ['Students concentrate better.', 'It is cheaper.', 'It is quicker to cook.'], a: 0, why: 'Paragraph 3.' },
      { q: 'In paragraph 3, "concentrate" means …', o: ['give your full attention', 'eat quickly', 'feel tired'], a: 0, why: 'Concentrate = focus.' },
      { q: 'What will the canteen add every month?', o: ['a healthy dish from a different country', 'a new fizzy drink', 'a free lunch'], a: 0, why: 'Paragraph 3.' }
    ] },
    { type: 'text', title: 'Text 2: Making Luqaimat', kind: 'Recipe', text: [
      'Luqaimat are small, sweet dumplings that are popular in the UAE, especially during Ramadan. They are crispy outside and soft inside.',
      'To make them, mix flour, yeast, sugar, a little salt and warm water. Leave the mixture for one hour. Then, fry small balls of the mixture in hot oil until they are golden.',
      'Finally, dip the luqaimat in date syrup and serve them warm. They are delicious, but they have a lot of sugar, so you shouldn\'t eat too many!'
    ], qs: [
      { q: 'When are luqaimat especially popular?', o: ['during Ramadan', 'in summer', 'at breakfast'], a: 0, why: 'Paragraph 1.' },
      { q: 'How are luqaimat inside?', o: ['soft', 'crispy', 'hard'], a: 0, why: 'Paragraph 1.' },
      { q: 'How long do you leave the mixture?', o: ['one hour', 'one day', 'ten minutes'], a: 0, why: 'Paragraph 2.' },
      { q: 'How do you cook the balls?', o: ['fry them in oil', 'bake them in the oven', 'boil them in water'], a: 0, why: 'Paragraph 2.' },
      { q: 'What do you dip them in?', o: ['date syrup', 'honey and milk', 'chocolate'], a: 0, why: 'Paragraph 3.' },
      { q: 'Why shouldn\'t you eat too many?', o: ['They have a lot of sugar.', 'They are expensive.', 'They are spicy.'], a: 0, why: 'Paragraph 3.' }
    ] },
    { type: 'maze', title: 'Grammar MAZE', maze: { title: 'Grammar MAZE: My Eating Habits', text: 'I eat {1} fruit every day. How {2} water do you drink? I only drink {3} cups of coffee a week. Fresh food is {4} than processed food. {5} the vegetables before you cook them.', gaps: [
      { o: ['a lot of', 'many', 'a few'], a: 0, why: 'fruit (uncountable) → a lot of.' },
      { o: ['much', 'many', 'few'], a: 0, why: 'water is uncountable.' },
      { o: ['a few', 'a little', 'much'], a: 0, why: 'cups are countable.' },
      { o: ['healthier', 'more healthy', 'healthiest'], a: 0, why: 'Comparative: healthier.' },
      { o: ['Wash', 'Washes', 'Washing'], a: 0, why: 'Imperative.' }
    ] } },
    { type: 'maze', title: 'Vocabulary MAZE', maze: { title: 'Vocabulary MAZE: A Good Diet', text: 'A {1} diet includes fruit, vegetables and {2} like fish and eggs. Bread and rice are {3}. Chips are {4} food: they have a lot of salt. Before you cook, read the {5} carefully.', gaps: [
      { o: ['balanced', 'processed', 'fast'], a: 0, why: 'balanced diet.' },
      { o: ['protein', 'portion', 'snacks'], a: 0, why: 'Fish and eggs = protein.' },
      { o: ['carbohydrates', 'minerals', 'additives'], a: 0, why: 'Bread and rice = carbohydrates.' },
      { o: ['processed', 'natural', 'nutritious'], a: 0, why: 'Chips are processed.' },
      { o: ['recipe', 'meal', 'canteen'], a: 0, why: 'You read a recipe.' }
    ] } }
  ] },
  writing: { minutes: 90, parts: [
    { part: 'Part A', title: 'Summary', suggested: 25, minWords: 30, maxWords: 70,
      source: 'Breakfast is the most important meal of the day. Students who eat breakfast have more energy and can focus better in class. However, many teenagers skip breakfast because they wake up late or are not hungry. Experts suggest simple, quick breakfasts like eggs, bread and fruit.',
      task: 'Summarise the main ideas of the text in 3–4 sentences, using your own words.',
      frame: ['The text is about …', 'Students who eat breakfast …', 'However, many teenagers …', 'Experts suggest …'], bank: 'energy · focus · skip · wake up late · quick', open: true,
      checklist: ['I wrote 3–4 sentences.', 'I included the main idea.', 'I included why teenagers skip breakfast.', 'I included the experts\' suggestion.', 'I used my own words.'],
      model: 'The text explains why breakfast is very important. Eating breakfast gives students energy and helps them concentrate at school. However, lots of teenagers miss it because they get up late or do not feel hungry. Experts recommend easy breakfasts such as eggs, bread and fruit.' },
    { part: 'Part B', title: 'Opinion essay', suggested: 65, minWords: 120, maxWords: 200, rubric: true,
      task: 'Should schools sell only healthy food? Write a 5-paragraph essay. Write one body paragraph on each point below.',
      prompts: ['Why healthy food is good for students', 'Why some students don\'t like the idea', 'Your opinion'],
      frame: ['Introduction: Many schools sell … In my opinion, …', 'Body 1: First, healthy food … For example, …', 'Body 2: However, some students … because …', 'Body 3: In my opinion, … because …', 'Conclusion: In conclusion, …'],
      bank: 'First · Also · For example · However · because · In my opinion · In conclusion', open: true,
      model: 'Many school canteens sell chips, sweets and fizzy drinks. Some people think schools should sell only healthy food. In my opinion, this is a good idea.\n\nFirst, healthy food is good for students\' bodies and minds. For example, fruit and sandwiches give students energy, and they can concentrate better in class.\n\nHowever, some students do not like this idea. They love their favourite snacks, and they think healthy food is boring. They also want to choose what they eat.\n\nIn my opinion, schools should sell only healthy food because school is a place to learn good habits. Canteens can make healthy food tasty, for example with fruit cups and dishes from different countries.\n\nIn conclusion, selling healthy food at school helps students stay healthy and do better in their studies.' }
  ] }
});
window.T2_MOCKS.push({
  id: 'mock2', title: 'Mock Exam 2', covers: 'Chapter 4: A Connected World', level: 'Warm-up · easier than the real exam',
  reading: { minutes: 60, sections: [
    { type: 'text', title: 'Text 1: Volunteering at the Food Bank', kind: 'Blog post', text: [
      'Every Saturday morning, I volunteer at the food bank in our community. We collect food from supermarkets and families, and we pack boxes for people who need help.',
      'Last Saturday, I was packing rice and dates when a little girl came in with her mother. She was carrying a bag of tins. She wanted to give her own food to other families. Everyone smiled.',
      'Volunteering makes me feel that I belong to my community. I have made new friends, and I have learned that small actions can make a big difference.'
    ], qs: [
      { q: 'When does the writer volunteer?', o: ['every Saturday morning', 'every evening', 'once a month'], a: 0, why: 'Paragraph 1.' },
      { q: 'What do volunteers pack?', o: ['boxes of food', 'school bags', 'clothes'], a: 0, why: 'Paragraph 1.' },
      { q: 'What was the writer doing when the girl came in?', o: ['packing rice and dates', 'talking to friends', 'cleaning the floor'], a: 0, why: 'Paragraph 2 (past continuous).' },
      { q: 'What did the little girl want to do?', o: ['give food to other families', 'get free food', 'find her mother'], a: 0, why: 'Paragraph 2.' },
      { q: 'In paragraph 3, "belong" means …', o: ['feel part of a group', 'feel lonely', 'feel tired'], a: 0, why: 'Belong = be part of.' },
      { q: 'What has the writer learned?', o: ['Small actions can make a big difference.', 'Food banks need more money.', 'Volunteering is boring.'], a: 0, why: 'Paragraph 3.' }
    ] },
    { type: 'text', title: 'Text 2: How to Find the Library', kind: 'Directions', text: [
      'Welcome to our new school! The library is easy to find. When you come in through the main gate, go straight on and pass the reception on your left.',
      'At the end of the corridor, turn right. Walk past the science labs. The library is the big room opposite the art room, next to the computer lab.',
      'The library is open from 7:30 am to 2:30 pm. You can borrow three books for two weeks. Please be quiet and respect other students.'
    ], qs: [
      { q: 'Where is the reception?', o: ['on your left', 'on your right', 'upstairs'], a: 0, why: 'Paragraph 1.' },
      { q: 'Where do you turn right?', o: ['at the end of the corridor', 'at the main gate', 'at the art room'], a: 0, why: 'Paragraph 2.' },
      { q: 'What is opposite the library?', o: ['the art room', 'the computer lab', 'the science labs'], a: 0, why: 'Paragraph 2.' },
      { q: 'What is next to the library?', o: ['the computer lab', 'the reception', 'the main gate'], a: 0, why: 'Paragraph 2.' },
      { q: 'How many books can you borrow?', o: ['three', 'two', 'five'], a: 0, why: 'Paragraph 3.' },
      { q: 'What should students do in the library?', o: ['be quiet', 'eat snacks', 'play games'], a: 0, why: 'Paragraph 3.' }
    ] },
    { type: 'maze', title: 'Grammar MAZE', maze: { title: 'Grammar MAZE: Clean-Up Day', text: 'Last Saturday, we {1} the beach. While I {2} plastic bottles, I saw a turtle. My friends {3} photos. The turtle was {4} the rocks. You {5} leave rubbish on the beach!', gaps: [
      { o: ['cleaned', 'clean', 'were clean'], a: 0, why: 'Past simple.' },
      { o: ['was collecting', 'collected while', 'were collecting'], a: 0, why: 'While + past continuous, I → was.' },
      { o: ['were taking', 'was taking', 'are taking'], a: 0, why: 'Friends → were.' },
      { o: ['between', 'on time', 'at'], a: 0, why: 'Preposition of place: between.' },
      { o: ['mustn\'t', 'must', 'can'], a: 0, why: 'Not allowed → mustn\'t.' }
    ] } },
    { type: 'maze', title: 'Vocabulary MAZE', maze: { title: 'Vocabulary MAZE: Online and Offline', text: 'I am in an online {1} for young artists. Members {2} their drawings and give advice. We {3} each other, even when we disagree. If you feel sad, you can talk to the school {4}. She always gives good {5}.', gaps: [
      { o: ['community', 'landmark', 'corner'], a: 0, why: 'online community.' },
      { o: ['share', 'cook', 'park'], a: 0, why: 'share drawings.' },
      { o: ['respect', 'rescue', 'route'], a: 0, why: 'respect each other.' },
      { o: ['counsellor', 'police officer', 'neighbour'], a: 0, why: 'School counsellor helps with feelings.' },
      { o: ['support', 'location', 'block'], a: 0, why: 'give support.' }
    ] } }
  ] },
  writing: { minutes: 90, parts: [
    { part: 'Part A', title: 'Summary', suggested: 25, minWords: 30, maxWords: 70,
      source: 'Online communities are groups of people who meet on the internet. Members can share ideas, learn new skills and make friends. However, people must be careful. They shouldn\'t share personal information like their address. Also, they should spend time with friends in real life too.',
      task: 'Summarise the main ideas of the text in 3–4 sentences, using your own words.',
      frame: ['The text is about …', 'Members can …', 'However, …', 'Also, …'], bank: 'internet · share · skills · careful · personal information · real life', open: true,
      checklist: ['I wrote 3–4 sentences.', 'I included what online communities are.', 'I included the good points.', 'I included the warnings.', 'I used my own words.'],
      model: 'The text explains that online communities are groups that meet on the internet. In these groups, people exchange ideas, develop skills and find friends. However, they need to be careful and keep private information safe. They should also meet friends face to face.' },
    { part: 'Part B', title: 'Recount essay', suggested: 65, minWords: 120, maxWords: 200, rubric: true,
      task: 'Write a 5-paragraph essay about a time you helped your community. Write one body paragraph on each point below.',
      prompts: ['What happened at the beginning', 'What you were doing and what happened next', 'How you felt and what you learned'],
      frame: ['Introduction: Last …, I helped … at …', 'Body 1: First, we … The weather was …', 'Body 2: While I was …, … Then, …', 'Body 3: I felt … because … I learned that …', 'Conclusion: In conclusion, …'],
      bank: 'Last · First · While · Then · Finally · I felt · I learned', open: true,
      model: 'Last winter, I helped my community at a beach clean-up in Ajman. It was organised by my school and a local volunteer group.\n\nFirst, we met at eight o\'clock in the morning. The weather was cool and sunny. Our teacher gave us gloves and big bags, and we divided into small teams.\n\nWhile I was collecting plastic bottles near the rocks, I found a small turtle. Its leg was caught in a fishing net. We called a volunteer, and she carefully cut the net. Then, the turtle walked back into the sea.\n\nI felt very proud because we helped the beach and an animal. I learned that small actions can make a big difference.\n\nIn conclusion, the clean-up day was one of the best days of the year. I want to volunteer again soon.' }
  ] }
});
