/* Term 2 Remedial Mock Exams 1–2 · Grade 11 Advanced / Grade 12 General. Original exam-style practice, a little easier than the real exam. */
window.T2_MOCKS = window.T2_MOCKS || [];
window.T2_MOCKS.push({
  id: 'mock1', title: 'Mock Exam 1', covers: 'Chapter 3: The Way We Live', level: 'Warm-up · easier than the real exam',
  reading: { minutes: 60, sections: [
    { type: 'text', title: 'Text 1: The Happiest Countries', kind: 'Article', text: [
      'Every year, the World Happiness Report lists the happiest countries in the world. Researchers ask people to give their life a score from 0 to 10.',
      'The happiest countries usually have good health care, free education and safe streets. People also trust each other and their government. Money is important, but it is not the only factor.',
      'The UAE is one of the happiest countries in the Arab world. Many residents say that safety, family and a good quality of life make them happy.'
    ], qs: [
      { q: 'How do researchers measure happiness?', o: ['People score their life from 0 to 10.', 'They count people\'s money.', 'They check the weather.'], a: 0, why: 'Paragraph 1.' },
      { q: 'What do the happiest countries usually have?', o: ['good health care and safe streets', 'very hot weather', 'many shopping malls'], a: 0, why: 'Paragraph 2.' },
      { q: 'What does the text say about money?', o: ['It is important but not the only factor.', 'It is the only factor.', 'It is not important.'], a: 0, why: 'Paragraph 2.' },
      { q: 'In paragraph 2, "factor" means …', o: ['something that has an effect', 'a type of country', 'a number'], a: 0, why: 'Factor = cause / influence.' },
      { q: 'Where is the UAE in the report?', o: ['one of the happiest in the Arab world', 'the least happy country', 'not in the report'], a: 0, why: 'Paragraph 3.' },
      { q: 'What makes UAE residents happy?', o: ['safety, family and quality of life', 'cold weather', 'long working hours'], a: 0, why: 'Paragraph 3.' }
    ] },
    { type: 'text', title: 'Text 2: Changes in the Family', kind: 'Report', text: [
      'Families in the UAE have changed a lot in the last fifty years. In the past, families were very big, and grandparents, parents and children often lived in the same house.',
      'Today, families are smaller. The average family has three or four children. Many young couples live in their own apartments, but they still visit their parents every week.',
      'Another change is that more women now work outside the home. As a result, fathers help more with childcare, and grandparents often look after the children after school.'
    ], qs: [
      { q: 'How were families in the past?', o: ['very big', 'very small', 'always living alone'], a: 0, why: 'Paragraph 1.' },
      { q: 'How many children does the average family have today?', o: ['three or four', 'eight or more', 'one'], a: 0, why: 'Paragraph 2.' },
      { q: 'Where do many young couples live?', o: ['in their own apartments', 'with their grandparents', 'abroad'], a: 0, why: 'Paragraph 2.' },
      { q: 'How often do they visit their parents?', o: ['every week', 'once a year', 'never'], a: 0, why: 'Paragraph 2.' },
      { q: '"As a result" in paragraph 3 shows …', o: ['a consequence', 'a contrast', 'an example'], a: 0, why: 'Result linker.' },
      { q: 'Who often looks after children after school?', o: ['grandparents', 'teachers', 'neighbours'], a: 0, why: 'Paragraph 3.' }
    ] },
    { type: 'maze', title: 'Grammar MAZE', maze: { title: 'Grammar MAZE: My City', text: 'My city is clean. {1}, it is very safe. {2}, it is expensive to live here. Rents are high; {3}, many families share villas. I am proud {4} my city. People {5} respect the environment.', gaps: [
      { o: ['Moreover', 'However', 'Therefore'], a: 0, why: 'Adding → Moreover.' },
      { o: ['However', 'Furthermore', 'As a result'], a: 0, why: 'Contrast → However.' },
      { o: ['as a result', 'moreover', 'nevertheless'], a: 0, why: 'Result.' },
      { o: ['of', 'about', 'for'], a: 0, why: 'proud of.' },
      { o: ['should', 'shouldn\'t', 'mustn\'t'], a: 0, why: 'Advice → should.' }
    ] } },
    { type: 'maze', title: 'Vocabulary MAZE', maze: { title: 'Vocabulary MAZE: The Way We Live', text: 'Sport and good sleep improve your {1}. In the UAE, life {2} has increased. The {3} of the city is growing fast. There is a {4} towards smaller families. A home gives us a sense of {5}.', gaps: [
      { o: ['well-being', 'statistic', 'employment'], a: 0, why: 'well-being = health and happiness.' },
      { o: ['expectancy', 'trend', 'climate'], a: 0, why: 'life expectancy.' },
      { o: ['population', 'identity', 'symbol'], a: 0, why: 'number of people = population.' },
      { o: ['trend', 'finding', 'comfort'], a: 0, why: 'a trend towards.' },
      { o: ['security', 'transportation', 'average'], a: 0, why: 'sense of security.' }
    ] } }
  ] },
  writing: { minutes: 90, parts: [
    { part: 'Part A', title: 'Summary', suggested: 25, minWords: 30, maxWords: 70,
      source: 'Many people think a bigger house will make them happier. However, research shows this is not always true. People who live in large houses are not much happier than people in small apartments. What really matters is having good relationships with family and neighbours, and feeling safe and comfortable at home.',
      task: 'Summarise the main ideas of the text in 3–4 sentences, using your own words.',
      frame: ['The text is about …', 'Many people think …', 'However, research shows …', 'What really matters is …'], bank: 'bigger house · happier · relationships · safe · comfortable', open: true,
      checklist: ['I wrote 3–4 sentences.', 'I included the common belief.', 'I included the research finding.', 'I included what really matters.', 'I used my own words.'],
      model: 'The text discusses whether a bigger home makes people happier. Lots of people believe it does. However, studies show that people in big houses are not much happier than those in small flats. Good relationships and feeling safe at home are more important.' },
    { part: 'Part B', title: 'Opinion essay', suggested: 65, minWords: 120, maxWords: 200, rubric: true,
      task: 'What makes people happy? Write a 5-paragraph essay. Write one body paragraph on each point below.',
      prompts: ['Family and friends', 'Health', 'Money'],
      frame: ['Introduction: Everyone wants to be happy. In my opinion, … make people happy.', 'Body 1: First, family and friends … For example, …', 'Body 2: In addition, health … because …', 'Body 3: However, money … ', 'Conclusion: In conclusion, …'],
      bank: 'First · In addition · Moreover · For example · However · Therefore · In conclusion', open: true,
      model: 'Everyone wants to be happy, but people have different ideas about what happiness is. In my opinion, family, friends and good health make people happier than money.\n\nFirst, family and friends are very important. For example, when I have a problem, my mother and my best friend always listen to me. This makes me feel safe and loved.\n\nIn addition, health is necessary for happiness. If you are ill, it is difficult to enjoy life. Therefore, people should eat well, exercise and sleep enough.\n\nHowever, money is also important. People need money for a home, food and education. But research shows that more money does not always make people much happier.\n\nIn conclusion, money helps, but real happiness comes from good relationships and a healthy lifestyle.' }
  ] }
});
window.T2_MOCKS.push({
  id: 'mock2', title: 'Mock Exam 2', covers: 'Chapter 4: World Village', level: 'Warm-up · easier than the real exam',
  reading: { minutes: 60, sections: [
    { type: 'text', title: 'Text 1: Body Language Around the World', kind: 'Lecture notes', text: [
      'Body language is the message we send with our face, hands and body. It is very important, but it is not the same in every culture.',
      'For example, in Japan, people bow to say hello. In many Western countries, people shake hands. In the UAE, men often greet each other by touching noses, which is a traditional sign of respect.',
      'A gesture that is polite in one country can be rude in another. For instance, a thumbs-up means "good" in many places, but it is offensive in some countries. Travellers should be aware of these differences.'
    ], qs: [
      { q: 'What is body language?', o: ['messages we send with our face and body', 'a foreign language', 'a type of sport'], a: 0, why: 'Paragraph 1.' },
      { q: 'How do people say hello in Japan?', o: ['They bow.', 'They shake hands.', 'They touch noses.'], a: 0, why: 'Paragraph 2.' },
      { q: 'What does touching noses show in the UAE?', o: ['respect', 'anger', 'sadness'], a: 0, why: 'Paragraph 2.' },
      { q: 'In paragraph 3, "offensive" means …', o: ['rude and upsetting', 'friendly', 'funny'], a: 0, why: 'Opposite of polite.' },
      { q: 'What does a thumbs-up mean in many places?', o: ['good', 'stop', 'hello'], a: 0, why: 'Paragraph 3.' },
      { q: 'What should travellers do?', o: ['be aware of cultural differences', 'use a thumbs-up everywhere', 'never travel'], a: 0, why: 'Paragraph 3.' }
    ] },
    { type: 'text', title: 'Text 2: Dibba Then and Now', kind: 'Personal story', text: [
      'My grandfather grew up in Dibba, a small town by the sea. When he was young, people used to fish every morning and grow dates in their farms. There were no big roads, and everyone knew their neighbours.',
      'Today, Dibba is very different. There are new roads, hotels and cafés, and many tourists visit every winter. Tourism has created jobs for young people.',
      'My grandfather likes some of the changes, but he is worried that traditions may disappear. He says we must preserve our heritage, like traditional fishing and old houses.'
    ], qs: [
      { q: 'What did people use to do every morning?', o: ['fish', 'drive to work', 'visit hotels'], a: 0, why: 'Paragraph 1.' },
      { q: 'What was true about Dibba in the past?', o: ['Everyone knew their neighbours.', 'There were many hotels.', 'It had big roads.'], a: 0, why: 'Paragraph 1.' },
      { q: 'When do many tourists visit?', o: ['every winter', 'every summer', 'only at Eid'], a: 0, why: 'Paragraph 2.' },
      { q: 'What is one good effect of tourism?', o: ['It has created jobs.', 'It has closed farms.', 'It has stopped fishing.'], a: 0, why: 'Paragraph 2.' },
      { q: 'What is the grandfather worried about?', o: ['Traditions may disappear.', 'There are no tourists.', 'The sea is too cold.'], a: 0, why: 'Paragraph 3.' },
      { q: 'In paragraph 3, "preserve" means …', o: ['keep safe', 'destroy', 'sell'], a: 0, why: 'Preserve heritage = protect it.' }
    ] },
    { type: 'maze', title: 'Grammar MAZE', maze: { title: 'Grammar MAZE: My Grandmother\'s Village', text: 'My grandmother {1} live in a small village. Every evening, she {2} sit with her neighbours. {3} is important for the village today. It is {4} village in the region. Visitors should be aware {5} local customs.', gaps: [
      { o: ['used to', 'use to', 'was used'], a: 0, why: 'Past state → used to.' },
      { o: ['would', 'used', 'will'], a: 0, why: 'Repeated past action → would.' },
      { o: ['Tourism', 'The tourism', 'A tourism'], a: 0, why: 'General → zero article.' },
      { o: ['the most beautiful', 'the beautifulest', 'more beautiful'], a: 0, why: 'Superlative.' },
      { o: ['of', 'about', 'with'], a: 0, why: 'aware of.' }
    ] } },
    { type: 'maze', title: 'Vocabulary MAZE', maze: { title: 'Vocabulary MAZE: A Changing World', text: 'Al Ula is a popular {1} for tourists. The local {2} are proud of their history. Fast-food chains are a result of {3}. Some local crops are now {4}. Tourism has a big {5} on small towns.', gaps: [
      { o: ['destination', 'consumer', 'obstacle'], a: 0, why: 'A place you travel to.' },
      { o: ['residents', 'benefits', 'contrasts'], a: 0, why: 'People who live there.' },
      { o: ['globalisation', 'tradition', 'harmony'], a: 0, why: 'World becoming connected.' },
      { o: ['endangered', 'affectionate', 'aware'], a: 0, why: 'In danger of disappearing.' },
      { o: ['impact', 'shift', 'culture'], a: 0, why: 'a big impact.' }
    ] } }
  ] },
  writing: { minutes: 90, parts: [
    { part: 'Part A', title: 'Summary', suggested: 25, minWords: 30, maxWords: 70,
      source: 'Tourism brings many benefits to small towns. It creates jobs and helps local shops and restaurants. However, it can also cause problems. Prices can rise, roads can become busy, and traditional buildings may be replaced by hotels. Experts say towns should plan tourism carefully to protect their culture.',
      task: 'Summarise the main ideas of the text in 3–4 sentences, using your own words.',
      frame: ['The text is about …', 'Tourism helps …', 'However, …', 'Experts say …'], bank: 'benefits · jobs · prices · traditional · protect · culture', open: true,
      checklist: ['I wrote 3–4 sentences.', 'I included the benefits.', 'I included the problems.', 'I included the experts\' advice.', 'I used my own words.'],
      model: 'The text explains the effects of tourism on small towns. Tourism creates work and supports local businesses. However, it can make things more expensive, increase traffic and replace old buildings with hotels. Experts recommend careful planning to keep local culture safe.' },
    { part: 'Part B', title: 'Then and now essay', suggested: 65, minWords: 120, maxWords: 200, rubric: true,
      task: 'How has life in the UAE changed since your grandparents were young? Write a 5-paragraph essay. Write one body paragraph on each point below.',
      prompts: ['Homes and towns', 'Work and daily life', 'Traditions we should preserve'],
      frame: ['Introduction: Life in the UAE has changed a lot since …', 'Body 1: In the past, people used to live in … Now, …', 'Body 2: My grandparents used to work … Every day, they would … Today, …', 'Body 3: However, we should preserve … because …', 'Conclusion: In conclusion, …'],
      bank: 'used to · would · In the past · Today · However · because · In conclusion', open: true,
      model: 'Life in the UAE has changed a lot since my grandparents were young. Some changes are very positive, but some traditions are disappearing.\n\nIn the past, people used to live in small houses made of stone and palm leaves. Towns were small, and there were no big roads. Today, people live in modern villas and apartments, and cities have tall buildings and highways.\n\nMy grandparents used to work as fishermen and farmers. Every morning, my grandfather would go to the sea before sunrise. Today, most people work in offices, schools and hospitals.\n\nHowever, we should preserve our traditions. For example, Arabic coffee, falconry and traditional crafts are part of our identity. Young people should learn about them from older family members.\n\nIn conclusion, the UAE has developed quickly, and life is easier now. But we must remember and protect our heritage for the future.' }
  ] }
});
