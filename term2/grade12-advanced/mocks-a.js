/* Term 2 Remedial Mock Exams 1–2 · Grade 12 Advanced. Original exam-style practice, a little easier than the real exam. */
window.T2_MOCKS = window.T2_MOCKS || [];
window.T2_MOCKS.push({
  id: 'mock1', title: 'Mock Exam 1', covers: 'Chapter 3: Compete or Cooperate?', level: 'Warm-up · easier than the real exam',
  reading: { minutes: 60, sections: [
    { type: 'text', title: 'Text 1: Never Give Up', kind: 'Biography', text: [
      'When Khalid was young, his ambition was to become a professional football player. He trained every day after school and played for his local club.',
      'At eighteen, he tried to join a big team, but they did not choose him. He was very sad, and his self-esteem was low for a few months.',
      'However, Khalid did not give up. He studied sports science at university. Today, he is a coach and helps young players to achieve their dreams. He says perseverance is more important than talent.'
    ], qs: [
      { q: 'What was Khalid\'s ambition?', o: ['to become a professional football player', 'to become a doctor', 'to open a shop'], a: 0, why: 'Paragraph 1.' },
      { q: 'What happened when he was eighteen?', o: ['A big team did not choose him.', 'He became a famous player.', 'He stopped playing football.'], a: 0, why: 'Paragraph 2.' },
      { q: 'How did he feel after that?', o: ['sad, with low self-esteem', 'happy and proud', 'angry with his coach'], a: 0, why: 'Paragraph 2.' },
      { q: 'What did he study at university?', o: ['sports science', 'business', 'medicine'], a: 0, why: 'Paragraph 3.' },
      { q: 'What is his job now?', o: ['a coach', 'a professional player', 'a teacher of English'], a: 0, why: 'Paragraph 3.' },
      { q: 'In paragraph 3, "perseverance" means …', o: ['continuing to try when it is difficult', 'being very talented', 'winning every game'], a: 0, why: 'He did not give up.' }
    ] },
    { type: 'text', title: 'Text 2: Working Together in Nature', kind: 'Science article', text: [
      'In nature, animals compete for food and space. But many animals also cooperate to survive.',
      'Bees are a good example. Thousands of bees work together in one hive. Some collect food, some look after the young, and some protect the hive.',
      'Some different species also help each other. Small fish clean the teeth of big fish, and the big fish do not eat them. Both animals benefit, so scientists call this a "win-win" relationship.'
    ], qs: [
      { q: 'What do animals compete for?', o: ['food and space', 'money', 'music'], a: 0, why: 'Paragraph 1.' },
      { q: 'Why do animals cooperate?', o: ['to survive', 'to have fun', 'to travel'], a: 0, why: 'Paragraph 1.' },
      { q: 'Which animal is the main example?', o: ['bees', 'lions', 'camels'], a: 0, why: 'Paragraph 2.' },
      { q: 'What do some bees do?', o: ['protect the hive', 'clean fish', 'build nests in trees'], a: 0, why: 'Paragraph 2.' },
      { q: 'What do small fish do for big fish?', o: ['clean their teeth', 'bring them food', 'fight them'], a: 0, why: 'Paragraph 3.' },
      { q: 'A "win-win" relationship means …', o: ['both sides benefit', 'only one side benefits', 'nobody benefits'], a: 0, why: 'Both animals benefit.' }
    ] },
    { type: 'maze', title: 'Grammar MAZE', maze: { title: 'Grammar MAZE: My Dream', text: 'Last year, I {1} a science competition. I {2} very hard for it. Can you tell me where {3}? I don\'t know {4} I will win next year. I practised a lot, {5} I was still nervous.', gaps: [
      { o: ['entered', 'enter', 'entering'], a: 0, why: 'Past simple: last year.' },
      { o: ['worked', 'work', 'works'], a: 0, why: 'Past simple.' },
      { o: ['the hall is', 'is the hall', 'the hall are'], a: 0, why: 'Indirect question: subject + verb.' },
      { o: ['if', 'what', 'who'], a: 0, why: 'Yes/no indirect question → if.' },
      { o: ['but', 'because', 'so'], a: 0, why: 'Contrast → but.' }
    ] } },
    { type: 'maze', title: 'Vocabulary MAZE', maze: { title: 'Vocabulary MAZE: Compete or Cooperate?', text: 'Winning the prize was a great {1}. Two companies {2} for the same customers. The students {3} to finish the project. My teacher gave me useful {4}. This famous {5} sells furniture all over the world.', gaps: [
      { o: ['achievement', 'argument', 'household'], a: 0, why: 'something good you did = achievement.' },
      { o: ['compete', 'cooperate', 'apologise'], a: 0, why: 'try to be better than others.' },
      { o: ['cooperated', 'competed', 'interfered'], a: 0, why: 'worked together.' },
      { o: ['feedback', 'revenue', 'brand'], a: 0, why: 'comments that help you improve.' },
      { o: ['brand', 'ambition', 'feedback'], a: 0, why: 'a company name.' }
    ] } }
  ] },
  writing: { minutes: 90, parts: [
    { part: 'Part A', title: 'Summary', suggested: 25, minWords: 30, maxWords: 70,
      source: 'Many students think that competition is the best way to learn. However, research shows that cooperation is also very useful. When students work in groups, they share ideas and help each other. Weaker students learn from stronger students, and stronger students understand the lesson better when they explain it. As a result, the whole class improves.',
      task: 'Summarise the main ideas of the text in 3–4 sentences, using your own words.',
      frame: ['The text is about …', 'Many students think …', 'However, research shows …', 'As a result, …'], bank: 'competition · cooperation · groups · share ideas · improve', open: true,
      checklist: ['I wrote 3–4 sentences.', 'I included the common belief.', 'I included the research finding.', 'I included the result.', 'I used my own words.'],
      model: 'The text is about competition and cooperation in learning. Many students believe competing helps them learn best. However, studies show that working in groups is also helpful, because students share ideas and support each other. As a result, everyone in the class makes progress.' },
    { part: 'Part B', title: 'Five-paragraph essay', suggested: 65, minWords: 120, maxWords: 200, rubric: true,
      task: 'Is it better to compete or to cooperate at school? Write a 5-paragraph essay. Write one body paragraph on each point below.',
      prompts: ['Advantages of competition', 'Advantages of cooperation', 'Your opinion'],
      frame: ['Introduction: Some students like to compete, but others prefer to work together. In my opinion, …', 'Body 1: First, competition … For example, …', 'Body 2: On the other hand, cooperation … because …', 'Body 3: In my opinion, … because …', 'Conclusion: In conclusion, …'],
      bank: 'First · In addition · Moreover · For example · On the other hand · However · Therefore · In conclusion', open: true,
      model: 'Some students like to compete with their classmates, but others prefer to work together. Both have advantages. In my opinion, a mix of competition and cooperation is the best way to learn.\n\nFirst, competition can motivate students. When there is a prize or a high grade, students work harder. For example, a reading competition can encourage students to read more books.\n\nOn the other hand, cooperation helps students learn from each other. In groups, they share ideas and solve problems together. In addition, they learn important skills like communication and teamwork.\n\nIn my opinion, schools should use both. Competition is good for motivation, but too much can cause stress. Therefore, teachers should also give students many chances to work in teams.\n\nIn conclusion, competition and cooperation are both useful. When we use them together, every student can succeed.' }
  ] }
});
window.T2_MOCKS.push({
  id: 'mock2', title: 'Mock Exam 2', covers: 'Chapter 4: The Ties That Bind', level: 'Warm-up · easier than the real exam',
  reading: { minutes: 60, sections: [
    { type: 'text', title: 'Text 1: Talking in the Family', kind: 'Magazine article', text: [
      'Good communication is important in every family. When family members listen to each other, they have fewer arguments.',
      'Experts give some simple advice. You should put your phone away at dinner. You should listen without interrupting. If you make a mistake, you should apologise quickly.',
      'Many families also have a "family meeting" every week. Everyone can share their ideas and problems. This helps parents and children to understand each other better.'
    ], qs: [
      { q: 'Why is good communication important?', o: ['Families have fewer arguments.', 'Families buy more phones.', 'Families eat more.'], a: 0, why: 'Paragraph 1.' },
      { q: 'What should you do at dinner?', o: ['put your phone away', 'watch TV', 'eat quickly'], a: 0, why: 'Paragraph 2.' },
      { q: 'What should you do if you make a mistake?', o: ['apologise quickly', 'say nothing', 'leave the room'], a: 0, why: 'Paragraph 2.' },
      { q: '"Interrupting" means …', o: ['speaking while someone else is talking', 'listening carefully', 'agreeing with someone'], a: 0, why: 'Listen without interrupting.' },
      { q: 'How often do many families have a meeting?', o: ['every week', 'every year', 'every day'], a: 0, why: 'Paragraph 3.' },
      { q: 'What is the main idea of the text?', o: ['Simple habits improve family communication.', 'Phones are bad.', 'Families should not talk at dinner.'], a: 0, why: 'Whole text.' }
    ] },
    { type: 'text', title: 'Text 2: Sharing the Housework', kind: 'Report', text: [
      'In the past, mothers usually did most of the household jobs. Today, many families share these responsibilities.',
      'In a recent survey, 70% of teenagers said they help at home. They clean their rooms, wash the dishes and help with shopping.',
      'Experts say that sharing housework is good for everyone. Parents have more free time, and teenagers learn to be independent. It also builds mutual respect in the family.'
    ], qs: [
      { q: 'Who did most household jobs in the past?', o: ['mothers', 'teenagers', 'grandfathers'], a: 0, why: 'Paragraph 1.' },
      { q: 'What percentage of teenagers help at home?', o: ['70%', '17%', '100%'], a: 0, why: 'Paragraph 2.' },
      { q: 'Which job do teenagers do?', o: ['wash the dishes', 'drive the car', 'pay the bills'], a: 0, why: 'Paragraph 2.' },
      { q: 'How does sharing housework help parents?', o: ['They have more free time.', 'They earn more money.', 'They sleep less.'], a: 0, why: 'Paragraph 3.' },
      { q: 'What do teenagers learn?', o: ['to be independent', 'to cook only fast food', 'to work in a shop'], a: 0, why: 'Paragraph 3.' },
      { q: '"Mutual respect" means …', o: ['respect from both sides', 'respect for teachers only', 'no respect'], a: 0, why: 'mutual = shared by both.' }
    ] },
    { type: 'maze', title: 'Grammar MAZE', maze: { title: 'Grammar MAZE: Advice for a Friend', text: 'You {1} talk to your sister about the problem. You {2} shout at her. She is not answering her phone, so she {3} be busy. That {4} be her car. Her car is red! By the time I called, she {5} already left.', gaps: [
      { o: ['should', 'shouldn\'t', 'can\'t'], a: 0, why: 'Advice → should.' },
      { o: ['shouldn\'t', 'should', 'must'], a: 0, why: 'Negative advice.' },
      { o: ['might', 'can\'t', 'shouldn\'t'], a: 0, why: 'Maybe → might.' },
      { o: ['can\'t', 'must', 'should'], a: 0, why: 'Sure it is not true → can\'t.' },
      { o: ['had', 'has', 'have'], a: 0, why: 'Past perfect: had + past participle.' }
    ] } },
    { type: 'maze', title: 'Vocabulary MAZE', maze: { title: 'Vocabulary MAZE: The Ties That Bind', text: 'I have a good {1} with my brother. We had an {2} about the TV. I wanted to {3} because I was wrong. Everyone in the {4} helps with cooking. Looking after my little sister is my {5}.', gaps: [
      { o: ['relationship', 'revenue', 'brand'], a: 0, why: 'connection between people.' },
      { o: ['argument', 'achievement', 'ambition'], a: 0, why: 'an angry disagreement.' },
      { o: ['apologise', 'compete', 'interfere'], a: 0, why: 'say sorry.' },
      { o: ['household', 'morale', 'feedback'], a: 0, why: 'the people living in a home.' },
      { o: ['responsibility', 'compromise', 'argument'], a: 0, why: 'a duty.' }
    ] } }
  ] },
  writing: { minutes: 90, parts: [
    { part: 'Part A', title: 'Summary', suggested: 25, minWords: 30, maxWords: 70,
      source: 'More people now work from home. This has advantages for families. Parents can spend more time with their children and do not waste time in traffic. However, it can also be difficult. Some parents find it hard to stop working in the evening, and children may interrupt them during meetings. Experts say families need clear rules to keep a good work-life balance.',
      task: 'Summarise the main ideas of the text in 3–4 sentences, using your own words.',
      frame: ['The text is about …', 'One advantage is …', 'However, …', 'Experts say …'], bank: 'work from home · more time · traffic · difficult · rules · balance', open: true,
      checklist: ['I wrote 3–4 sentences.', 'I included the advantages.', 'I included the problems.', 'I included the experts\' advice.', 'I used my own words.'],
      model: 'The text is about parents who work from home. One benefit is that they have more time with their children and avoid traffic. However, they may work too late, and children can disturb them. Experts advise families to make clear rules to balance work and home life.' },
    { part: 'Part B', title: 'Five-paragraph essay', suggested: 65, minWords: 120, maxWords: 200, rubric: true,
      task: 'How can families build strong relationships? Write a 5-paragraph essay. Write one body paragraph on each point below.',
      prompts: ['Communication', 'Sharing responsibilities', 'Spending time together'],
      frame: ['Introduction: Family is very important. Families can build strong relationships in three ways: …', 'Body 1: First, family members should communicate … For example, …', 'Body 2: In addition, they should share … because …', 'Body 3: Finally, spending time together …', 'Conclusion: In conclusion, …'],
      bank: 'First · In addition · Moreover · For example · should · Finally · Therefore · In conclusion',
      model: 'Family is one of the most important things in our lives. Strong family relationships make us feel safe and happy. In my opinion, families can build strong relationships through communication, sharing responsibilities and spending time together.\n\nFirst, family members should communicate well. They should listen to each other without interrupting and apologise when they are wrong. For example, a weekly family meeting gives everyone a chance to talk.\n\nIn addition, families should share household responsibilities. When everyone helps with cooking and cleaning, parents are less tired and children learn to be independent. Moreover, it builds mutual respect.\n\nFinally, families should spend time together. They can eat dinner without phones, visit grandparents or go on trips. These moments create happy memories.\n\nIn conclusion, good communication, shared responsibilities and time together make family ties strong. Every family member has a role to play.' }
  ] }
});
