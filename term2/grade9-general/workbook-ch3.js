/* Term 2 Support Workbook · Grade 9 General · Chapter 3: Nearest and Dearest
   Easy, scaffolded remedial activities that follow the CCG lesson order (2026–2027).
   Every lesson: picture words → match (4 items) → gap fill with a word box and first letters → one grammar step → short reading → guided writing frame. */
window.BOOKLET = window.BOOKLET || { chapters: [] };
window.BOOKLET.chapters.push({
  title: 'Chapter 3: Nearest and Dearest',
  weeks: [
    { week: 1, lessons: [
      { n: '1–2', title: 'Keep in touch!', focus: 'Listening', grammar: 'Present simple (to be)', goal: 'use am / is / are and listen for key information.',
        vocab: ['🏠 home', '🔔 updates', '🤝 keep in touch', '🌱 grow up', '🆓 for free'],
        tip: '<b>I am · You are · He / She is · We are · They are.</b> Example: <i>My grandmother <b>is</b> kind. My cousins <b>are</b> funny.</i>',
        acts: [
          { t: 'match', title: 'Match the word and the meaning', left: ['home', 'for free', 'grow up', 'keep in touch'],
            right: ['the place where you live', 'you do not pay money', 'become an adult', 'continue to talk to someone'] },
          { t: 'gap', title: 'Complete with am, is or are', intro: 'Look at the word before the gap: I → am · he / she / it → is · we / you / they → are.',
            box: ['am', 'is', 'are'],
            items: [['I ___ happy today.', 'am'], ['My sister ___ at home.', 'is'], ['My cousins ___ in Canada.', 'are'], ['We ___ a big family.', 'are'], ['Grandma ___ 70 years old.', 'is']] },
          { t: 'listen', title: 'Listen and circle', intro: 'Listen to Hana and Dana. Circle a or b. The audio is slow.',
            script: 'Hana: Hi Dana! How are you? Dana: I am fine, thanks. I live in Fujairah now. Hana: How do you keep in touch with your friends? Dana: We have a group chat. And we make a video call every Saturday. It is free!',
            qs: [{ q: 'Dana lives in ___.', o: ['Fujairah', 'Dubai'], a: 0 }, { q: 'They have a ___.', o: ['group chat', 'letter'], a: 0 }, { q: 'They make a video call every ___.', o: ['Saturday', 'Monday'], a: 0 }] },
          { t: 'write', title: 'Write about you', task: 'Complete the sentences about you.', lines: 3,
            plan: ['My name is …', 'I am … years old.', 'My best friend is …', 'We keep in touch by …'], bank: 'phone · group chat · video call · at school' }
        ] },
      { n: '3–4', title: 'Keep in touch!', focus: 'Speaking', grammar: 'Present continuous', goal: 'say what I am doing now.',
        vocab: ['📱 video call', '💬 message', '👨‍👩‍👧 relatives', '💞 close'],
        tip: '<b>NOW</b> → am / is / are + verb<b>-ing</b>. Example: <i>I <b>am calling</b> my cousin now.</i>',
        acts: [
          { t: 'gap', title: 'Add -ing', intro: 'Write the verb + ing.', items: [['call → ___', 'calling'], ['play → ___', 'playing'], ['send → ___', 'sending'], ['watch → ___', 'watching'], ['read → ___', 'reading']] },
          { t: 'mcq', title: 'Choose the correct answer', intro: 'Only two choices. Look for <b>now</b>.', qs: [
            { q: 'Look! Dad ___ a video call now.', o: ['is making', 'make'], a: 0 },
            { q: 'I ___ a message now.', o: ['am sending', 'is sending'], a: 0 },
            { q: 'My sisters ___ TV now.', o: ['are watching', 'is watching'], a: 0 },
            { q: 'Grandma ___ tea now.', o: ['is drinking', 'are drinking'], a: 0 }
          ] },
          { t: 'speak', title: 'Speak with a partner', intro: 'Ask and answer. Use the sentence starters.',
            cards: [['Student A', 'Ask: "What are you doing now?"'], ['Student B', 'Answer: "I am … -ing …"'], ['Swap', 'Change roles and ask again.']],
            bank: 'I am reading · I am writing · I am listening · I am talking to …' }
        ] }
    ] },
    { week: 2, lessons: [
      { n: '5–6', title: 'Staying Connected', focus: 'Reading & Viewing', grammar: 'Present simple and present continuous', goal: 'find good points and bad points in a short text.',
        vocab: ['👍 pros (good points)', '👎 cons (bad points)', '🌐 social networking', '🔗 connect'],
        acts: [
          { t: 'tf', title: 'Read and tick True or False', text: ['Mariam uses social networking every day. She connects with her cousins in Canada. It is free and fast. But sometimes Mariam spends too much time on her phone. She does not talk to her family at dinner. Now she puts her phone away at dinner time.'],
            items: [['Mariam has cousins in Canada.', true], ['Social networking is expensive.', false, 'it is free'], ['Mariam sometimes spends too much time on her phone.', true], ['Now she uses her phone at dinner.', false, 'she puts it away']] },
          { t: 'gap', title: 'Pros or cons?', intro: 'Write <b>pro</b> (good point) or <b>con</b> (bad point).', box: ['pro', 'con'],
            items: [['It is free. → ___', 'pro'], ['We spend too much time online. → ___', 'con'], ['We connect with family far away. → ___', 'pro'], ['Strangers can see our photos. → ___', 'con']] }
        ] },
      { n: '7–8', title: 'Pros and Cons Essay', focus: 'Writing & Representing', grammar: 'Adverbs of sequence', goal: 'order my ideas with First, Then, Finally.',
        vocab: ['1️⃣ First', '2️⃣ Then', '3️⃣ Finally', '💭 In my opinion'],
        acts: [
          { t: 'order', title: 'Put the sentences in order', intro: 'Write 1, 2, 3, 4 in the box.',
            items: ['Many teenagers use social networking.', 'First, it helps us talk to our family.', 'Then, it is free and fast.', 'Finally, in my opinion, we must use it carefully.'] },
          { t: 'write', title: 'Guided writing: my phone', task: 'Write 4 sentences. Use the frame.', lines: 5,
            plan: ['Many teenagers …', 'First, …', 'Then, …', 'Finally, in my opinion, …'], bank: 'talk to family · it is free · too much time · be careful',
            check: ['Capital letter', 'Full stop', 'First / Then / Finally'] }
        ] }
    ] },
    { week: 3, lessons: [
      { n: '9–10', title: 'Describing People', focus: 'Listening', grammar: 'Adjectives for appearance', goal: 'describe how a person looks.',
        vocab: ['📏 tall / short', '〰️ curly / straight hair', '😊 friendly', '🎁 generous'],
        tip: 'Adjective <b>before</b> the noun: <i>She has <b>long curly</b> hair.</i> Not: <s>hair curly</s>.',
        acts: [
          { t: 'match', title: 'Match the opposites', left: ['tall', 'curly', 'long', 'thin'], right: ['short', 'straight', 'short (hair)', 'heavy'] },
          { t: 'gap', title: 'Describe the person', box: ['tall', 'curly', 'friendly', 'glasses'],
            items: [['My uncle is very t___. He is 190 cm!', 'tall'], ['My sister has long c___ hair.', 'curly'], ['My friend wears g___ to read.', 'glasses'], ['Our teacher is f___. She always smiles.', 'friendly']] }
        ] },
      { n: '11–12', title: 'Describing People', focus: 'Speaking', grammar: 'Comparative adjectives', goal: 'compare two people.',
        vocab: ['taller', 'shorter', 'older', 'younger', 'friendlier'],
        tip: 'Short word + <b>-er than</b>: <i>tall → taller than</i>. Word ending in y → <b>-ier</b>: <i>funny → funnier than</i>.',
        acts: [
          { t: 'gap', title: 'Make the comparative', items: [['tall → ___ than', 'taller'], ['old → ___ than', 'older'], ['young → ___ than', 'younger'], ['funny → ___ than', 'funnier'], ['big → ___ than', 'bigger']] },
          { t: 'mcq', title: 'Choose the correct sentence', qs: [
            { q: 'Choose:', o: ['My brother is taller than me.', 'My brother is more tall than me.'], a: 0 },
            { q: 'Choose:', o: ['Grandpa is older than Dad.', 'Grandpa is old than Dad.'], a: 0 },
            { q: 'Choose:', o: ['My cat is funnier than my dog.', 'My cat is funnyer than my dog.'], a: 0 }
          ] },
          { t: 'write', title: 'Describe someone you love', task: 'Complete the frame about a family member.', lines: 4,
            plan: ['This is my …', 'He / She is … and …', 'He / She has … hair.', 'He / She is … than me.'], bank: 'tall · short · kind · friendly · generous · curly · straight · older · younger',
            check: ['Capital letter', 'Full stop', 'is / has'] }
        ] }
    ] },
    { week: 4, lessons: [
      { n: '13–14', title: 'Technology to the Rescue', focus: 'Reading & Viewing', grammar: 'First conditional', goal: 'understand a short rescue story.',
        vocab: ['🆘 emergency', '🚁 rescued', '⚠️ warn', '🤕 injured'],
        tip: '<b>If</b> + present, <b>will</b> + verb. <i>If you get lost, the app <b>will</b> help you.</i>',
        acts: [
          { t: 'mcq', title: 'Read and choose', text: ['Ali went walking in the mountains. He fell and he was injured. It was an emergency. He used an app on his phone. The app sent his location. A helicopter rescued him in one hour. Now Ali says, "If you go to the mountains, take your phone!"'],
            qs: [{ q: 'Where was Ali?', o: ['In the mountains', 'At school'], a: 0 }, { q: 'What did the app send?', o: ['His location', 'A photo'], a: 0 }, { q: 'Who rescued him?', o: ['A helicopter', 'His friend'], a: 0 }] },
          { t: 'gap', title: 'Complete with will', box: ['will help', 'will call', 'will find'],
            items: [['If you get lost, the app ___ you.', 'will help'], ['If I see an accident, I ___ 999.', 'will call'], ['If you have a phone signal, rescuers ___ you.', 'will find']] }
        ] },
      { n: '15–16', title: 'Blogs and Comments', focus: 'Writing & Representing', grammar: 'Review', goal: 'write a short, kind comment on a blog.',
        vocab: ['📝 blog', '💬 comment', '👍 I agree', '🙏 Thank you for sharing'],
        acts: [
          { t: 'write', title: 'Write a comment', task: 'Read the blog title: "My grandma learned to video call!" Write a 3-sentence comment.', lines: 4,
            plan: ['Great post! / I love this!', 'My … also …', 'Thank you for sharing!'], bank: 'grandma · grandpa · video call · group chat · happy',
            check: ['Capital letter', 'Full stop', 'Kind words'] }
        ] }
    ] }
  ]
});
