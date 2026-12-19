/* Term 2 Remedial Mock Exams 1–2 · Grade 10 Advanced / Grade 11 General. Original exam-style practice, a little easier than the real exam. */
window.T2_MOCKS = window.T2_MOCKS || [];
window.T2_MOCKS.push({
  id: 'mock1', title: 'Mock Exam 1', covers: "Chapter 3: Let's Hang Out!", level: 'Warm-up · easier than the real exam',
  reading: { minutes: 60, sections: [
    { type: 'text', title: 'Text 1: Long Time No See!', kind: 'Story', text: [
      'Reem and Dana were best friends in primary school. Then, when they were twelve, Dana\'s family moved to Al Ain, and the two girls slowly drifted apart.',
      'Last month, they met by chance in a bookshop in Dubai. "Long time no see!" Dana shouted. They hugged and went to a café to catch up. Dana has been studying engineering for a year, and Reem has been working at a hospital since last summer.',
      'They talked for three hours. Before they said goodbye, they promised to keep in touch. Now they send messages every week, and they are planning a reunion with their old classmates.'
    ], qs: [
      { q: 'Why did the friends drift apart?', o: ['Dana\'s family moved to Al Ain.', 'They had an argument.', 'Reem changed schools.'], a: 0, why: 'Paragraph 1.' },
      { q: 'Where did they meet last month?', o: ['in a bookshop in Dubai', 'at a hospital', 'in Al Ain'], a: 0, why: 'Paragraph 2.' },
      { q: 'How long has Dana been studying engineering?', o: ['for a year', 'since she was twelve', 'for three hours'], a: 0, why: 'Paragraph 2.' },
      { q: '"Catch up" in paragraph 2 means …', o: ['talk about news since you last met', 'run after someone', 'arrive late'], a: 0, why: 'They talked about their news.' },
      { q: 'What did they promise?', o: ['to keep in touch', 'to study together', 'to move to Dubai'], a: 0, why: 'Paragraph 3.' },
      { q: 'What are they planning now?', o: ['a reunion with old classmates', 'a trip to Al Ain', 'a new job'], a: 0, why: 'Paragraph 3.' }
    ] },
    { type: 'text', title: 'Text 2: Friendship in the Digital Age', kind: 'Article', text: [
      'Today, teenagers can have hundreds of friends on social media. But are these real friendships? Psychologists say that the number of friends is not important. The quality of friendship is what matters.',
      'A genuine friend listens to you, supports you and tells you the truth. Online, it is easy to like a photo or send an emoji, but these small actions do not build a strong bond.',
      'Experts advise teenagers to spend real time with their close friends. They can study together, play sport or simply talk. These moments make friendships stronger.'
    ], qs: [
      { q: 'What do psychologists say is not important?', o: ['the number of friends', 'the quality of friendship', 'spending time together'], a: 0, why: 'Paragraph 1.' },
      { q: 'What does a genuine friend do?', o: ['listens and tells the truth', 'sends a lot of emojis', 'likes all your photos'], a: 0, why: 'Paragraph 2.' },
      { q: 'In paragraph 2, "bond" means …', o: ['a strong connection', 'a social media app', 'a short message'], a: 0, why: 'A strong bond = strong connection.' },
      { q: 'Why don\'t emojis build strong friendships?', o: ['They are small actions.', 'They are expensive.', 'They are rude.'], a: 0, why: 'Paragraph 2.' },
      { q: 'What do experts advise?', o: ['Spend real time with close friends.', 'Get more followers.', 'Stop using phones forever.'], a: 0, why: 'Paragraph 3.' },
      { q: 'What is the main idea?', o: ['Real friendship needs quality time.', 'Social media is the best way to make friends.', 'Teenagers have too many friends.'], a: 0, why: 'Whole text.' }
    ] },
    { type: 'maze', title: 'Grammar MAZE', maze: { title: 'Grammar MAZE: My Best Friend', text: 'I {1} Sara since we were six. We {2} been chatting on the phone for an hour! She enjoys {3} novels, and she wants {4} a writer. She is kind, {5} sometimes she is a little shy.', gaps: [
      { o: ['have known', 'have been knowing', 'know'], a: 0, why: 'know is a state verb → present perfect simple.' },
      { o: ['have', 'has', 'are'], a: 0, why: 'We → have.' },
      { o: ['reading', 'to read', 'read'], a: 0, why: 'enjoy + -ing.' },
      { o: ['to become', 'becoming', 'become'], a: 0, why: 'want + to.' },
      { o: ['but', 'so', 'because'], a: 0, why: 'Contrast → but.' }
    ] } },
    { type: 'maze', title: 'Vocabulary MAZE', maze: { title: 'Vocabulary MAZE: Friends Forever?', text: 'A {1} friend always stays with you. I {2} well with my classmates. My cousin and I have a strong {3}. Some friendships are {4}: they are not deep. Don\'t do bad things because of peer {5}.', gaps: [
      { o: ['loyal', 'toxic', 'isolated'], a: 0, why: 'loyal = stays with you.' },
      { o: ['get along', 'drift apart', 'binge-watch'], a: 0, why: 'get along with.' },
      { o: ['bond', 'reunion', 'presence'], a: 0, why: 'a strong bond.' },
      { o: ['superficial', 'supportive', 'genuine'], a: 0, why: 'not deep = superficial.' },
      { o: ['pressure', 'support', 'touch'], a: 0, why: 'peer pressure.' }
    ] } }
  ] },
  writing: { minutes: 90, parts: [
    { part: 'Part A', title: 'Summary', suggested: 25, minWords: 30, maxWords: 70,
      source: 'Binge-watching means watching many episodes of a series one after another. Many teenagers do this at weekends. It can be relaxing, but experts say it can also cause problems. People who binge-watch often sleep less and exercise less. Experts suggest watching only one or two episodes a day and taking breaks.',
      task: 'Summarise the main ideas of the text in 3–4 sentences, using your own words.',
      frame: ['The text is about …', 'Many teenagers …', 'However, experts say …', 'They suggest …'], bank: 'binge-watch · episodes · relaxing · sleep less · breaks', open: true,
      checklist: ['I wrote 3–4 sentences.', 'I explained binge-watching.', 'I included the problems.', 'I included the experts\' advice.', 'I used my own words.'],
      model: 'The text is about binge-watching, which means watching lots of episodes in a row. Many teenagers do it at the weekend because it is relaxing. However, experts say it can lead to less sleep and less exercise. They recommend watching one or two episodes a day and having breaks.' },
    { part: 'Part B', title: 'Opinion essay', suggested: 65, minWords: 120, maxWords: 200, rubric: true,
      task: 'Can online friends be real friends? Write a 5-paragraph essay. Write one body paragraph on each point below.',
      prompts: ['Good points of online friendships', 'Problems with online friendships', 'Your opinion'],
      frame: ['Introduction: Many teenagers have online friends. In my opinion, …', 'Body 1: First, online friends can … For example, …', 'Body 2: However, … For example, …', 'Body 3: In my opinion, … because …', 'Conclusion: In conclusion, …'],
      bank: 'First · Also · For example · However · because · In my opinion · In conclusion', open: true,
      model: 'Today, many teenagers have friends they only know online. Some people think these friendships are not real. In my opinion, online friends can be real friends, but only sometimes.\n\nFirst, online friends can share the same interests. For example, a student who loves drawing can meet other young artists in an online group. They can support each other and give advice.\n\nHowever, online friendships also have problems. You cannot always know if a person is honest. Also, it is easy to send an emoji, but it is difficult to help someone in real life.\n\nIn my opinion, an online friend can become a real friend if you trust each other and you are kind. But teenagers should be careful and never share personal information.\n\nIn conclusion, online friendships can be real, but face-to-face friends are still very important.' }
  ] }
});
window.T2_MOCKS.push({
  id: 'mock2', title: 'Mock Exam 2', covers: 'Chapter 4: Get Up, Go Out, Get Moving!', level: 'Warm-up · easier than the real exam',
  reading: { minutes: 60, sections: [
    { type: 'text', title: 'Text 1: Sports Day Report', kind: 'School news', text: [
      'Our school\'s Sports Day was a great success. More than 300 students took part, and hundreds of parents came to watch. The weather was perfect: sunny but not too hot.',
      'The most exciting event was the 4 × 100-metre relay. The Grade 11 team, which had trained every morning for a month, won the race in the last second. Their coach, who is a former national runner, was very proud.',
      'At the end of the day, the principal gave medals to the winners. She said that the most important thing was not winning but taking part and having fun.'
    ], qs: [
      { q: 'How many students took part?', o: ['more than 300', 'about 100', 'exactly 400'], a: 0, why: 'Paragraph 1.' },
      { q: 'What was the weather like?', o: ['sunny but not too hot', 'very hot', 'rainy'], a: 0, why: 'Paragraph 1.' },
      { q: 'Which was the most exciting event?', o: ['the relay race', 'the football match', 'the long jump'], a: 0, why: 'Paragraph 2.' },
      { q: 'How did the Grade 11 team prepare?', o: ['They trained every morning for a month.', 'They watched videos.', 'They did not train.'], a: 0, why: 'Paragraph 2.' },
      { q: 'Who is the coach?', o: ['a former national runner', 'the principal', 'a parent'], a: 0, why: 'Paragraph 2.' },
      { q: 'What did the principal say was most important?', o: ['taking part and having fun', 'winning medals', 'training every day'], a: 0, why: 'Paragraph 3.' }
    ] },
    { type: 'text', title: 'Text 2: Esports', kind: 'Fact file', text: [
      'Esports is competitive video gaming. Players compete in teams or alone, and big tournaments have millions of viewers online.',
      'Professional players train for many hours a day. They need very fast reactions, good teamwork and clever strategies. Some top players earn a lot of money from prizes and sponsors.',
      'However, some people say esports is not a real sport because players sit down all the time. Doctors also warn that players should take breaks and exercise to stay healthy.'
    ], qs: [
      { q: 'What is esports?', o: ['competitive video gaming', 'extreme outdoor sport', 'a type of football'], a: 0, why: 'Paragraph 1.' },
      { q: 'How many people watch big tournaments?', o: ['millions', 'hundreds', 'a few'], a: 0, why: 'Paragraph 1.' },
      { q: 'Which skill do players need?', o: ['fast reactions', 'strong legs', 'good swimming'], a: 0, why: 'Paragraph 2.' },
      { q: 'Where does top players\' money come from?', o: ['prizes and sponsors', 'schools', 'parents'], a: 0, why: 'Paragraph 2.' },
      { q: 'Why do some people say esports is not a real sport?', o: ['Players sit down all the time.', 'It is too dangerous.', 'There are no teams.'], a: 0, why: 'Paragraph 3.' },
      { q: 'What do doctors advise?', o: ['take breaks and exercise', 'play more games', 'stop eating'], a: 0, why: 'Paragraph 3.' }
    ] },
    { type: 'maze', title: 'Grammar MAZE', maze: { title: 'Grammar MAZE: The Big Match', text: 'Our team played {1} match of the season yesterday. The referee, {2} was very fair, gave two yellow cards. Our goalkeeper was {3} good! {4}, we warmed up. Then we played and won. It was the {5} day of the year!', gaps: [
      { o: ['the most important', 'the importantest', 'more important'], a: 0, why: 'Superlative of a long adjective.' },
      { o: ['who', 'which', 'that'], a: 0, why: 'Person + extra info → who.' },
      { o: ['extremely', 'a bit of', 'slightly much'], a: 0, why: 'Adverb of degree.' },
      { o: ['First', 'Finally', 'After'], a: 0, why: 'Sequencing: first.' },
      { o: ['best', 'goodest', 'better'], a: 0, why: 'good → the best.' }
    ] } },
    { type: 'maze', title: 'Vocabulary MAZE', maze: { title: 'Vocabulary MAZE: Weekend Sports', text: 'The tennis {1} lasted two weeks. In the final, Sara beat her {2} 6–4. The {3} cheered loudly. Before playing, always {4} for ten minutes. You need the right {5}: a racket, balls and good shoes.', gaps: [
      { o: ['tournament', 'referee', 'injury'], a: 0, why: 'A competition with many matches.' },
      { o: ['opponent', 'commentator', 'sponsor'], a: 0, why: 'The person you play against.' },
      { o: ['spectators', 'athletes', 'scores'], a: 0, why: 'People who watch.' },
      { o: ['warm up', 'give up', 'catch up'], a: 0, why: 'Light exercise before sport.' },
      { o: ['equipment', 'endurance', 'adrenaline'], a: 0, why: 'Things you need for a sport.' }
    ] } }
  ] },
  writing: { minutes: 90, parts: [
    { part: 'Part A', title: 'Summary', suggested: 25, minWords: 30, maxWords: 70,
      source: 'Exercise is important for teenagers. It makes the heart and muscles strong, and it also helps people feel less stressed. However, many teenagers do not exercise enough because they spend a lot of time on screens. Experts say teenagers should be active for at least one hour every day, for example by walking, swimming or playing football.',
      task: 'Summarise the main ideas of the text in 3–4 sentences, using your own words.',
      frame: ['The text is about …', 'Exercise helps …', 'However, …', 'Experts say …'], bank: 'heart · muscles · stressed · screens · one hour', open: true,
      checklist: ['I wrote 3–4 sentences.', 'I included the benefits.', 'I included the problem.', 'I included the experts\' advice.', 'I used my own words.'],
      model: 'The text explains why exercise matters for teenagers. Being active strengthens the heart and muscles and reduces stress. However, lots of teenagers do not move enough because they use screens a lot. Experts recommend at least an hour of activity a day, such as walking or swimming.' },
    { part: 'Part B', title: 'Opinion essay', suggested: 65, minWords: 120, maxWords: 200, rubric: true,
      task: 'Is esports a real sport? Write a 5-paragraph essay. Write one body paragraph on each point below.',
      prompts: ['Why some people think esports is a sport', 'Why some people think it is not', 'Your opinion'],
      frame: ['Introduction: Esports is very popular. Some people … In my opinion, …', 'Body 1: First, esports players need … For example, …', 'Body 2: However, other people think … because …', 'Body 3: In my opinion, … because …', 'Conclusion: In conclusion, …'],
      bank: 'First · Also · For example · However · because · In my opinion · In conclusion', open: true,
      model: 'Esports is extremely popular with teenagers, and big tournaments have millions of viewers. Some people think esports is a real sport, but others disagree. In my opinion, esports is a kind of sport, but a different kind.\n\nFirst, esports players need many skills. For example, they need very fast reactions, teamwork and good strategies. Professional players also train for many hours every day, just like athletes.\n\nHowever, other people think esports is not a real sport because players sit down all the time. They do not run or use their bodies like football or tennis players.\n\nIn my opinion, esports is a sport for the mind. It needs practice and determination. But players should also do physical exercise to stay healthy.\n\nIn conclusion, esports is different from traditional sports, but it is still a real competition that needs skill and hard work.' }
  ] }
});
