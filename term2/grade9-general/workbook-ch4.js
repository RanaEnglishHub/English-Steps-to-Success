/* Term 2 Support Workbook · Grade 9 General · Chapter 4: Get Well Soon!
   Easy, scaffolded remedial activities that follow the CCG lesson order (2026–2027). */
window.BOOKLET = window.BOOKLET || { chapters: [] };
window.BOOKLET.chapters.push({
  title: 'Chapter 4: Get Well Soon!',
  weeks: [
    { week: 5, lessons: [
      { n: '17–18', title: 'Where Does It Hurt?', focus: 'Listening', goal: 'understand simple words at a clinic.',
        vocab: ['🤕 headache', '😷 sore throat', '🤧 cough', '🌡️ fever', '🦷 toothache'],
        tip: 'I have <b>a</b> headache · I have <b>a</b> cough · I have <b>a</b> fever · My <b>arm</b> hurts.',
        acts: [
          { t: 'match', title: 'Match the problem and the picture word', left: ['headache', 'toothache', 'sore throat', 'fever'], right: ['pain in your head', 'pain in your tooth', 'pain in your throat', 'very hot body temperature'] },
          { t: 'listen', title: 'Listen and circle', intro: 'Listen to the nurse and the student. Circle a or b.',
            script: 'Nurse: Hello. What\'s the matter? Student: I have a headache and a sore throat. Nurse: Do you have a fever? Student: Yes, I feel hot. Nurse: Your temperature is 38. You should go home and rest.',
            qs: [{ q: 'The student has a headache and a ___.', o: ['sore throat', 'backache'], a: 0 }, { q: 'Her temperature is ___.', o: ['38', '36'], a: 0 }, { q: 'She should go ___.', o: ['home', 'to class'], a: 0 }] }
        ] },
      { n: '19–20', title: 'Health Habits', focus: 'Speaking', grammar: 'should / shouldn\'t', goal: 'give simple health advice.',
        vocab: ['✅ should', '❌ shouldn\'t', '🛌 rest', '💧 drink water', '🍟 junk food'],
        tip: '<b>should</b> + verb = good idea. <b>shouldn\'t</b> + verb = bad idea. <i>You <b>should</b> sleep early.</i>',
        acts: [
          { t: 'gap', title: 'should or shouldn\'t?', box: ['should', 'shouldn\'t'], items: [['You ___ drink a lot of water.', 'should'], ['You ___ eat junk food every day.', 'shouldn\'t'], ['You ___ sleep eight hours.', 'should'], ['You ___ play on your phone all night.', 'shouldn\'t']] },
          { t: 'speak', title: 'Ask and give advice', cards: [['Student A', 'Say a problem: "I have a cough."'], ['Student B', 'Give advice: "You should … / You shouldn\'t …"'], ['Swap', 'Change roles. Use a new problem.']], bank: 'drink warm water · rest · see a doctor · take medicine · go to bed early' }
        ] }
    ] },
    { week: 6, lessons: [
      { n: '21–22', title: 'Healthy Body, Healthy Mind', focus: 'Reading & Viewing', goal: 'find simple facts in a short health text.',
        vocab: ['🥗 healthy', '🏃 exercise', '😴 sleep', '🍎 fruit', '❤️ heart'],
        acts: [
          { t: 'tf', title: 'Read and tick True or False', text: ['Noura wants to be healthy. She walks for thirty minutes every day. She eats fruit and vegetables. She sleeps nine hours every night. She doesn\'t drink fizzy drinks. She feels happy and strong.'],
            items: [['Noura walks every day.', true], ['She sleeps five hours.', false, 'nine hours'], ['She drinks fizzy drinks.', false, 'she doesn\'t'], ['She feels happy.', true]] },
          { t: 'gap', title: 'Complete the sentences', box: ['fruit', 'sleep', 'walk', 'water'], items: [['I eat ___ every day.', 'fruit'], ['I ___ for 30 minutes after school.', 'walk'], ['I drink a lot of ___.', 'water'], ['I ___ nine hours every night.', 'sleep']] }
        ] },
      { n: '23–24', title: 'Are You Healthy?', focus: 'Writing & Representing', grammar: 'should / must', goal: 'write simple health advice.',
        vocab: ['⚖️ balanced diet', '🛋️ couch potato', '🍟 junk food', '🩺 blood pressure'],
        tip: '<b>must</b> = very important. <i>You <b>must</b> wear a helmet on a bike.</i>',
        acts: [
          { t: 'mcq', title: 'Choose the correct word', qs: [{ q: 'A person who watches TV all day is a ___.', o: ['couch potato', 'doctor'], a: 0 }, { q: 'Chips and sweets are ___.', o: ['junk food', 'a balanced diet'], a: 0 }, { q: 'You ___ wear a seatbelt in the car.', o: ['must', 'mustn\'t'], a: 0 }] },
          { t: 'write', title: 'Write health advice', task: 'Write 4 sentences of advice for a couch potato.', lines: 4, plan: ['You should …', 'You should …', 'You shouldn\'t …', 'You must …'], bank: 'walk every day · eat fruit · watch TV all day · eat junk food · sleep early', check: ['Capital letter', 'Full stop', 'should + verb'] }
        ] }
    ] },
    { week: 7, lessons: [
      { n: '25–26', title: 'Doctor\'s Orders', focus: 'Listening', goal: 'understand simple instructions from a doctor.',
        vocab: ['💊 tablet', '🕗 twice a day', '🍽️ after meals', '🧊 ice'],
        acts: [
          { t: 'listen', title: 'Listen and circle', intro: 'Listen to the doctor. Circle a or b.',
            script: 'Doctor: Take one tablet twice a day, after meals. Drink a lot of water. Don\'t play sport for one week. Put ice on your ankle three times a day.',
            qs: [{ q: 'Take one tablet ___ a day.', o: ['twice', 'five times'], a: 0 }, { q: 'Take it ___ meals.', o: ['after', 'before'], a: 0 }, { q: 'Don\'t play sport for one ___.', o: ['week', 'day'], a: 0 }] },
          { t: 'order', title: 'Put the doctor\'s instructions in order', intro: 'Write 1, 2, 3, 4.', items: ['First, sit down and rest.', 'Then, put ice on your ankle.', 'Next, take one tablet.', 'Finally, come back next week.'] }
        ] },
      { n: '27–28', title: 'Complaints, Emergencies and First Aid', focus: 'Speaking', grammar: 'Past simple (to be)', goal: 'say what happened in the past.',
        vocab: ['🦶 ankle', '💪 elbow', '🫁 chest', '💫 dizzy', '☀️ sunburn'],
        tip: 'Past: <b>was / were</b>. Regular verbs + <b>-ed</b>: hurt → <b>hurt</b>, fall → <b>fell</b>, sprain → <b>sprained</b>.',
        acts: [
          { t: 'gap', title: 'was or were?', box: ['was', 'were'], items: [['I ___ ill yesterday.', 'was'], ['My brothers ___ at the hospital.', 'were'], ['She ___ dizzy in the sun.', 'was'], ['We ___ tired after PE.', 'were']] },
          { t: 'gap', title: 'Write the past', items: [['fall → ___', 'fell'], ['sprain → ___', 'sprained'], ['go → ___', 'went'], ['feel → ___', 'felt'], ['help → ___', 'helped']] }
        ] }
    ] },
    { week: 8, lessons: [
      { n: '29–30', title: 'The Danger of Home Remedies', focus: 'Reading & Viewing', goal: 'understand a short text about home remedies.',
        vocab: ['🍯 honey', '🔥 burn', '🚿 cool water', '🍯 remedy', '⚠️ dangerous'],
        acts: [
          { t: 'mcq', title: 'Read and choose', text: ['My grandmother has many remedies. She gives me honey for a cough. It helps! But once I had a burn, and she put oil on it. The doctor said, "Don\'t put oil on a burn. It is dangerous. Use cool water."'],
            qs: [{ q: 'Honey is for a ___.', o: ['cough', 'burn'], a: 0 }, { q: 'Oil on a burn is ___.', o: ['dangerous', 'good'], a: 0 }, { q: 'For a burn, use ___.', o: ['cool water', 'oil'], a: 0 }] },
          { t: 'tf', title: 'True or False?', items: [['Honey can help a cough.', true], ['Oil is good for a burn.', false, 'it is dangerous'], ['Cool water is good for a burn.', true]] }
        ] },
      { n: '31–32', title: 'Are Home Remedies Safe?', focus: 'Writing & Representing', grammar: 'because / so / when', goal: 'give my opinion with a reason.',
        vocab: ['💭 I think', '➕ because', '➡️ so', '⏰ when'],
        tip: '<b>because</b> gives a reason: <i>I drink honey <b>because</b> it helps my cough.</i>',
        acts: [
          { t: 'gap', title: 'because or so?', box: ['because', 'so'], items: [['I stayed at home ___ I was ill.', 'because'], ['I was tired, ___ I went to bed.', 'so'], ['I drink water ___ it is healthy.', 'because'], ['It was hot, ___ I felt dizzy.', 'so']] },
          { t: 'write', title: 'My opinion', task: 'Are home remedies safe? Complete the frame.', lines: 4, plan: ['I think home remedies are …', 'For example, …', 'But …', 'So you should …'], bank: 'safe · not always safe · honey · oil on a burn · see a doctor', check: ['Capital letter', 'Full stop', 'because / so'] }
        ] }
    ] },
    { week: 9, lessons: [
      { n: '33–34', title: 'Complaints', focus: 'Listening', goal: 'write short notes when I listen.',
        vocab: ['📝 notes', '🤕 problem', '⏳ how long', '💊 advice'],
        acts: [
          { t: 'listen', title: 'Listen and complete the notes', intro: 'Circle a or b for each note.',
            script: 'Patient: I have a backache. Doctor: How long have you had it? Patient: For three days. I carry a very heavy school bag. Doctor: You should carry a lighter bag and do some stretching.',
            qs: [{ q: 'Problem: ___', o: ['backache', 'headache'], a: 0 }, { q: 'How long: ___', o: ['three days', 'three weeks'], a: 0 }, { q: 'Advice: carry a ___ bag', o: ['lighter', 'bigger'], a: 0 }] }
        ] },
      { n: '35–36', title: 'Research and Present', focus: 'Speaking', grammar: 'should + verb', goal: 'present three health tips.',
        vocab: ['🎤 present', '1️⃣ First', '2️⃣ Second', '3️⃣ Finally'],
        acts: [
          { t: 'write', title: 'Plan your mini-presentation', task: 'Write three health tips. Then say them to the class.', lines: 3, plan: ['Hello. My topic is …', 'First, you should …', 'Second, you should …', 'Finally, you shouldn\'t …', 'Thank you for listening!'], bank: 'sleep early · drink water · walk every day · eat fruit · junk food', check: ['should + verb', 'First / Second / Finally', 'Speak slowly and clearly'] }
        ] }
    ] }
  ]
});
