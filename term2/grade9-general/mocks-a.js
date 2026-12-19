/* Term 2 Remedial Mock Exams 1–2 · Grade 9 General. Original exam-style practice, a little easier than the real exam. */
window.T2_MOCKS = window.T2_MOCKS || [];
window.T2_MOCKS.push({
  id: 'mock1', title: 'Mock Exam 1', covers: 'Chapter 3: Nearest and Dearest', level: 'Warm-up · easier than the real exam',
  reading: { minutes: 60, sections: [
    { type: 'text', title: 'Text 1: Our Family Group', kind: 'Blog post', text: [
      'My name is Alia and I am fifteen. My family is big. My grandparents live in Fujairah, my aunt lives in Kuwait, and my uncle studies in London. We can\'t meet every week, but we keep in touch.',
      'Two years ago, my brother made a family group chat. Now everyone sends messages and photos every day. My grandmother sends a photo of her garden every morning. My uncle sends videos of London.',
      'On Friday evenings, we make a video call. My grandfather tells funny stories, and everyone laughs. I feel close to my family even when they are far away.'
    ], qs: [
      { q: 'How old is Alia?', o: ['fifteen', 'twelve', 'eighteen'], a: 0, why: 'Paragraph 1: I am fifteen.' },
      { q: 'Where does Alia\'s uncle study?', o: ['in London', 'in Kuwait', 'in Fujairah'], a: 0, why: 'Paragraph 1: my uncle studies in London.' },
      { q: 'Who made the family group chat?', o: ['Alia\'s brother', 'Alia\'s grandmother', 'Alia\'s aunt'], a: 0, why: 'Paragraph 2: my brother made a family group chat.' },
      { q: 'What does the grandmother send every morning?', o: ['a photo of her garden', 'a funny video', 'a long letter'], a: 0, why: 'Paragraph 2.' },
      { q: 'When do they make a video call?', o: ['on Friday evenings', 'every morning', 'on Monday afternoons'], a: 0, why: 'Paragraph 3.' },
      { q: 'How does Alia feel about her family?', o: ['close to them', 'bored with them', 'angry with them'], a: 0, why: 'Paragraph 3: I feel close to my family.' }
    ] },
    { type: 'text', title: 'Text 2: The Lost Hiker', kind: 'News report', text: [
      'Last week, a man got lost while he was walking in the mountains near Hatta. It was getting dark, and he was injured. He had hurt his leg and could not walk.',
      'Luckily, his phone had an emergency app. He pressed a button, and the app sent his location to the police. A helicopter rescued him after one hour.',
      'The police say people should always tell their family where they are going. They should also take water, a flashlight and a charged phone.'
    ], qs: [
      { q: 'Where was the man walking?', o: ['in the mountains near Hatta', 'on a beach in Dubai', 'in a park in Sharjah'], a: 0, why: 'Paragraph 1.' },
      { q: 'What was the man\'s problem?', o: ['He hurt his leg.', 'He lost his phone.', 'He had no food.'], a: 0, why: 'Paragraph 1: he had hurt his leg.' },
      { q: 'How did the app help him?', o: ['It sent his location to the police.', 'It called his family.', 'It showed him the way home.'], a: 0, why: 'Paragraph 2.' },
      { q: 'How long did the rescue take?', o: ['one hour', 'one day', 'ten minutes'], a: 0, why: 'Paragraph 2: after one hour.' },
      { q: 'In paragraph 1, "injured" means …', o: ['hurt', 'happy', 'hungry'], a: 0, why: 'He had hurt his leg = he was injured.' },
      { q: 'What do the police advise?', o: ['Tell your family where you are going.', 'Never walk in the mountains.', 'Walk only at night.'], a: 0, why: 'Paragraph 3.' }
    ] },
    { type: 'maze', title: 'Grammar MAZE', maze: { title: 'Grammar MAZE: My Cousin', text: 'My cousin Noor {1} in Ajman. She {2} to my school. Right now, she {3} a video call with me. She is {4} than me. If she visits on Friday, we {5} go to the park.', gaps: [
      { o: ['lives', 'live', 'living'], a: 0, why: 'She → lives (present simple).' },
      { o: ['goes', 'go', 'is go'], a: 0, why: 'Routine: she goes.' },
      { o: ['is making', 'makes every', 'make'], a: 0, why: 'Right now → present continuous.' },
      { o: ['taller', 'more tall', 'tallest'], a: 0, why: 'Comparative of a short adjective.' },
      { o: ['will', 'are', 'did'], a: 0, why: 'First conditional: will + verb.' }
    ] } },
    { type: 'maze', title: 'Vocabulary MAZE', maze: { title: 'Vocabulary MAZE: Keeping in Touch', text: 'My {1} live in Egypt, so we use a {2} to see each other. We send {3} every day. My grandmother is very {4}: she always gives us presents. I am very {5} to my sister. She is my best friend.', gaps: [
      { o: ['relatives', 'neighbours', 'teachers'], a: 0, why: 'relatives = family members.' },
      { o: ['video call', 'letter box', 'flashlight'], a: 0, why: 'You can see people on a video call.' },
      { o: ['messages', 'remedies', 'emergencies'], a: 0, why: 'We send messages.' },
      { o: ['generous', 'shy', 'lazy'], a: 0, why: 'Gives presents → generous.' },
      { o: ['close', 'far', 'remote'], a: 0, why: 'close = strong relationship.' }
    ] } }
  ] },
  writing: { minutes: 90, parts: [
    { part: 'Part A', title: 'Summary', suggested: 25, minWords: 30, maxWords: 70,
      source: 'Many teenagers use their phones to keep in touch with family and friends. They send messages, share photos and make video calls. This is fast and free. However, some teenagers spend too much time on their phones and talk less with their families at home. Experts say teenagers should put their phones away at meal times.',
      task: 'Summarise the main ideas of the text in 3–4 sentences, using your own words.',
      frame: ['The text is about …', 'Phones help teenagers …', 'However, …', 'Experts say …'], bank: 'keep in touch · fast · free · too much time · meal times', open: true,
      checklist: ['I wrote 3–4 sentences.', 'I included the main idea.', 'I included the problem.', 'I included the experts\' advice.', 'I used my own words.'],
      model: 'The text is about how teenagers use phones to stay in contact with family and friends. Phones are quick and free for messages, photos and video calls. However, some teenagers use their phones too much and talk less at home. Experts advise them to put their phones away when they eat.' },
    { part: 'Part B', title: 'Opinion essay', suggested: 65, minWords: 120, maxWords: 200, rubric: true,
      task: 'Does technology bring families closer? Write a 5-paragraph essay. Write one body paragraph on each point below.',
      prompts: ['How does technology help families keep in touch?', 'What problems can technology cause in families?', 'What is your opinion?'],
      frame: ['Introduction: Today, families use … In my opinion, …', 'Body 1: First, technology helps families … For example, …', 'Body 2: However, technology can … For example, …', 'Body 3: In my opinion, … because …', 'Conclusion: In conclusion, …'],
      bank: 'First · Also · For example · However · because · In my opinion · In conclusion', open: true,
      model: 'Today, many families use phones and the internet every day. Some people think technology brings families closer, but others disagree. In my opinion, technology helps families if they use it in the right way.\n\nFirst, technology helps families keep in touch. For example, my aunt lives in Kuwait, and we make a video call every Friday. It is free and easy.\n\nHowever, technology can also cause problems. Some teenagers play on their phones all evening. They do not talk to their parents at dinner.\n\nIn my opinion, technology is useful, but families need rules. For example, we put our phones away at meal times, and we talk to each other.\n\nIn conclusion, technology can bring families closer when they use it carefully. Families should use it to connect, not to stop talking.' }
  ] }
});
window.T2_MOCKS.push({
  id: 'mock2', title: 'Mock Exam 2', covers: 'Chapter 4: Get Well Soon!', level: 'Warm-up · easier than the real exam',
  reading: { minutes: 60, sections: [
    { type: 'text', title: 'Text 1: A Visit to the Clinic', kind: 'Story', text: [
      'On Monday morning, Hessa woke up with a sore throat and a headache. She felt very hot. Her mother took her temperature. It was 38.5 degrees.',
      'They went to the clinic. The doctor said, "You have the flu. You should stay in bed for three days. You must take this medicine twice a day, after meals. You should drink a lot of warm water."',
      'Hessa stayed at home and rested. Her friend Mona called her every day and told her about the lessons. On Thursday, Hessa felt much better.'
    ], qs: [
      { q: 'What was wrong with Hessa on Monday?', o: ['a sore throat and a headache', 'a broken arm', 'a toothache'], a: 0, why: 'Paragraph 1.' },
      { q: 'What was her temperature?', o: ['38.5 degrees', '36 degrees', '40 degrees'], a: 0, why: 'Paragraph 1.' },
      { q: 'How long should Hessa stay in bed?', o: ['three days', 'one week', 'one day'], a: 0, why: 'Paragraph 2.' },
      { q: 'When must she take the medicine?', o: ['twice a day, after meals', 'once a day, before bed', 'three times a day, before meals'], a: 0, why: 'Paragraph 2.' },
      { q: 'How did Mona help?', o: ['She told Hessa about the lessons.', 'She took Hessa to the clinic.', 'She gave Hessa medicine.'], a: 0, why: 'Paragraph 3.' },
      { q: 'When did Hessa feel better?', o: ['on Thursday', 'on Monday', 'on Saturday'], a: 0, why: 'Paragraph 3.' }
    ] },
    { type: 'text', title: 'Text 2: Healthy Habits for Teenagers', kind: 'Article', text: [
      'Being healthy is easy if you have good habits. First, you should sleep eight to ten hours every night. Sleep helps your body and your brain.',
      'Second, you should eat a balanced diet. Eat fruit, vegetables and protein. You shouldn\'t eat a lot of junk food, because it has too much sugar and fat.',
      'Finally, you should exercise every day. You don\'t have to go to a gym. Walking for thirty minutes is enough. If you follow these habits, you will feel happier and stronger.'
    ], qs: [
      { q: 'How many hours should teenagers sleep?', o: ['eight to ten', 'five to six', 'twelve'], a: 0, why: 'Paragraph 1.' },
      { q: 'Why is sleep important?', o: ['It helps your body and brain.', 'It makes you hungry.', 'It gives you more free time.'], a: 0, why: 'Paragraph 1.' },
      { q: 'Why shouldn\'t you eat a lot of junk food?', o: ['It has too much sugar and fat.', 'It is too expensive.', 'It takes a long time to cook.'], a: 0, why: 'Paragraph 2.' },
      { q: '"You don\'t have to go to a gym" means …', o: ['going to a gym is not necessary', 'gyms are not allowed', 'you must go to a gym'], a: 0, why: 'don\'t have to = not necessary.' },
      { q: 'How long should you walk?', o: ['thirty minutes', 'three hours', 'five minutes'], a: 0, why: 'Paragraph 3.' },
      { q: 'What is the main idea of the article?', o: ['Good habits keep you healthy.', 'Gyms are expensive.', 'Teenagers sleep too much.'], a: 0, why: 'The whole text gives healthy habits.' }
    ] },
    { type: 'maze', title: 'Grammar MAZE', maze: { title: 'Grammar MAZE: At the Doctor\'s', text: 'Yesterday I {1} my ankle in PE. It {2} very painful. The doctor said, "You {3} play football for two weeks. You {4} put ice on it." I stayed home {5} I couldn\'t walk.', gaps: [
      { o: ['sprained', 'sprain', 'am spraining'], a: 0, why: 'Yesterday → past simple.' },
      { o: ['was', 'were', 'is'], a: 0, why: 'It → was.' },
      { o: ['mustn\'t', 'must', 'can'], a: 0, why: 'Not allowed → mustn\'t.' },
      { o: ['should', 'shouldn\'t', 'can\'t'], a: 0, why: 'Advice → should.' },
      { o: ['because', 'so', 'but'], a: 0, why: 'Reason → because.' }
    ] } },
    { type: 'maze', title: 'Vocabulary MAZE', maze: { title: 'Vocabulary MAZE: Feeling Ill', text: 'I have a pain in my tooth. I have a {1}. My sister has a {2}: she can\'t stop coughing. In the hot sun, my brother felt {3} and nearly fell. My grandmother gives us honey. It is her favourite home {4}. A good {5} diet keeps you healthy.', gaps: [
      { o: ['toothache', 'backache', 'headache'], a: 0, why: 'Pain in the tooth.' },
      { o: ['cough', 'sunburn', 'remedy'], a: 0, why: 'coughing → cough.' },
      { o: ['dizzy', 'generous', 'sore'], a: 0, why: 'Felt like falling → dizzy.' },
      { o: ['remedy', 'emergency', 'clinic'], a: 0, why: 'home remedy.' },
      { o: ['balanced', 'junk', 'injured'], a: 0, why: 'balanced diet.' }
    ] } }
  ] },
  writing: { minutes: 90, parts: [
    { part: 'Part A', title: 'Summary', suggested: 25, minWords: 30, maxWords: 70,
      source: 'Many families use home remedies. For example, they give honey for a cough or warm salt water for a sore throat. Some remedies really help. However, doctors say that some remedies can be dangerous, like putting oil on a burn. If an illness is serious, people should always see a doctor.',
      task: 'Summarise the main ideas of the text in 3–4 sentences, using your own words.',
      frame: ['The text is about …', 'For example, …', 'However, doctors say …', 'If …, people should …'], bank: 'home remedies · honey · dangerous · serious · see a doctor', open: true,
      checklist: ['I wrote 3–4 sentences.', 'I included the main idea.', 'I included an example.', 'I included the doctors\' warning.', 'I used my own words.'],
      model: 'The text talks about home remedies that many families use. For instance, people use honey for coughs and salt water for sore throats, and some of these work. However, doctors warn that a few remedies, such as oil on a burn, are not safe. When someone is very ill, they need to visit a doctor.' },
    { part: 'Part B', title: 'Advice essay', suggested: 65, minWords: 120, maxWords: 200, rubric: true,
      task: 'How can teenagers be healthy? Write a 5-paragraph essay. Write one body paragraph on each point below.',
      prompts: ['Sleep', 'Food', 'Exercise'],
      frame: ['Introduction: Many teenagers are not healthy. Here are three ways to be healthy.', 'Body 1: First, teenagers should sleep … because …', 'Body 2: Second, they should eat … They shouldn\'t …', 'Body 3: Finally, they should exercise … For example, …', 'Conclusion: In conclusion, if teenagers …, they will …'],
      bank: 'should · shouldn\'t · must · First · Second · Finally · because · For example', open: true,
      model: 'Many teenagers today are tired and do not feel healthy. However, it is not difficult to be healthy. There are three easy ways.\n\nFirst, teenagers should sleep eight to ten hours every night. Sleep helps the body grow and helps the brain learn. Teenagers shouldn\'t use their phones in bed.\n\nSecond, they should eat a balanced diet. They should eat fruit, vegetables and protein every day. They shouldn\'t eat a lot of chips and sweets because they have too much sugar and fat.\n\nFinally, teenagers should exercise every day. They don\'t have to go to a gym. For example, they can walk for thirty minutes or play football with friends.\n\nIn conclusion, if teenagers sleep well, eat healthy food and exercise, they will feel happier and stronger.' }
  ] }
});
