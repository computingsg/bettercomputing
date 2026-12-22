// The Story edition of G1. One object holds the whole story. js/saga.js turns it into pages.
// To add an episode: write it in episodes, using the topic id of its Classic topic.
const SAGA = {
  title: 'One Rubber Band', shape: 'chain', pics: ['inside'],
  lead: ['Kaya empties her pockets. She has one rubber band, left over from a game of zero point.', 'By the end of this story, it will have become the key to a room. She will not buy anything, and she will not trick anyone. She will only make things that people need.'],
  start: 'Make the first swap',
  mark: '<svg viewBox="0 0 520 420"><g fill="none" stroke="#ff5d7c" stroke-width="13" stroke-linecap="round"><path d="M112 214C70 96 214 34 300 74s176 24 162 142-150 156-236 118S76 326 112 214Z"/><path d="M150 214C124 128 226 84 296 118s128 34 120 108-116 104-180 78-70-28-86-90Z" stroke="#ffc93d"/></g></svg>',
  planTitle: 'Twenty swaps',
  planText: 'Whatever Kaya is given turns out to be what the next person is missing. The first episode is ready to play.',
  plan: [
    ['inside', 'Rubber band', 'The tailor who lost her patterns', 'Geylang Serai'], ['devices', 'Songket offcuts', 'A puppeteer with no free hands', 'A temple feast day'], ['software', 'A tiger puppet', 'Nobody likes the dental chair', 'A school dental clinic'], ['connect', 'An old fish tank', 'Three feeders at sea', 'A kelong in the Johor Strait'], ['online', 'A mended net', 'Is tonight\'s game on?', 'A street court in Bedok'],
    ['newtech', 'A whistle', 'The camera beside the pool', 'A public pool'], ['care', 'A rescue float', 'Someone is using her face', 'A swimming class'], ['text', 'A giant umbrella', 'A letter to Ipoh', 'Chinatown'], ['pages', 'A typewriter', 'Twelve pages before curtain', 'A bangsawan troupe'], ['layout', 'A spotlight', 'The orchid with no name', 'Kranji'],
    ['lists', 'A pot of orchids', 'Six hundred guests', 'A void deck wedding'], ['sums', 'Twelve tins of kueh', 'How much is a tin?', 'A silat team'], ['functions', 'Bamboo poles', 'Forty moon kites', 'A wau maker'], ['charts', 'A wau', 'When does the wind come?', 'Marina Barrage'], ['slides', 'A tripod', 'A speech without sound', 'A dancer who is deaf'],
    ['vector', 'A drum', 'New eyes for the lion', 'A lion dance troupe'], ['raster', 'A lion head', 'The kampong on the wall', 'A shophouse mural'], ['steps', 'Tins of paint', 'The dragon path', 'A preschool in Toa Payoh'], ['choices', 'A robot', 'He wants to beat his sister', 'A toy library'], ['game', 'A key', 'The locked room', 'The end of a void deck'],
  ],
  howTitle: 'How a swap works',
  how: [['Meet', 'Someone has a problem. Listen first. What they ask for is not always what they need.'], ['Make', 'Use the computer to make something for them. It has to work for this person, in this place.'], ['Give', 'See it used, and face a choice that has no perfect answer.'], ['Swap', 'Write a line in your swap book. It will grow into a real spreadsheet as you learn.']],
  book: { title: 'My swap book', text: 'Every swap in the story, with your own words beside it. It stays in this browser.', heads: ['Kaya gave', 'Kaya got', 'From', 'What mattered, in your words'], empty: 'Your swap book is empty. Finish the first episode to write its first line.' },
  episodes: [{
    id: 'inside', title: 'The tailor who lost her patterns', swap: ['One rubber band', 'A bag of songket offcuts'], book: ['A rubber band', 'Songket offcuts', 'Mdm Zainab, tailor'],
    alt: 'Kaya kneels beside an open computer under a sewing table in a tailor\'s shop full of colourful baju kurung, as the tailor watches with a tape measure around her neck.',
    lead: ['Geylang Serai, two weeks before Hari Raya. Families want to match when they go visiting, and Mdm Zainab has thirty-one outfits left to finish. Her embroidery machine is run by an old computer.', '"I draw the flowers. I save them. Tomorrow, gone," she says. "Is it the machine, or is it me?"'],
    scenes: [
      { n: 'Listen', h: 'What does she really need?', use: 'bins', p: ['Mdm Zainab talks fast, with pins in her mouth. Some of what she says will help you to find the fault. Some of it matters to her, but tells you nothing about the computer.'],
        d: { bins: ['A clue about the fault', 'Good to know'], end: 'It works when the shop is still, and fails when the big machine is running. Remember that.', items: [
          { t: '"Yesterday\'s flowers are gone, but last year\'s are still there."', b: 0, why: 'So the computer **can** keep files. Something goes wrong only sometimes.' },
          { t: '"It happens on busy days, when the big machine is running."', b: 0, why: 'The table shakes on busy days. That may matter.' },
          { t: '"My daughter wants green this year. Everyone wants green."', b: 1, why: 'It tells you about the order, and not about the computer.' },
          { t: '"The screen is fine. The machine sews beautifully."', b: 0, why: 'A part that works well is a clue too. You can cross it off.' },
          { t: '"My mother had this shop before me."', b: 1, why: 'It tells you why the patterns matter. Some of them were hers.' }] } },
      { n: 'Find', h: 'Open it up', use: 'probe', p: ['Mdm Zainab switches off at the wall and pulls out the plug. Only then does she let you unscrew the side. She has done this before.', 'Tap each part to see its job. Close the case and run some tests. Then decide which part is at fault.'],
        d: { fault: 'drive', parts: [
          ['board', 'Motherboard', 24, 26, 366, 348, 'It joins all the other parts, so that they can work together.'],
          ['cpu', 'CPU', 60, 62, 120, 108, 'It follows the instructions in programs, billions of them every second.'],
          ['ram', 'RAM', 224, 54, 120, 128, 'Main memory. It holds what is being used **now**, and forgets everything when the power goes off.'],
          ['fan', 'Fan', 60, 204, 120, 90, 'It keeps the parts cool. Dust and loose thread are its enemies.'],
          ['power', 'Power supply', 430, 40, 186, 112, 'It turns mains electricity into the small voltages that the parts need. Never open one.'],
          ['drive', 'Storage|drive', 430, 206, 186, 92, 'It **keeps** files and programs when the power is off. The clip that should hold this one is broken.']],
        tests: [
          ['Switch it on', 'The lights come on, the fan turns and the desktop appears.', 'Power supply, motherboard and fan: working.'],
          ['Open five patterns at once', 'They all open, and nothing slows down.', 'The CPU and the RAM can cope with the work.'],
          ['Save a pattern in a quiet shop', 'She saves, shuts down and starts again. The pattern is still there.', 'The storage drive can keep a file, as long as nothing moves.'],
          ['Save while the big machine sews', 'The table shakes. A message appears: "Drive not found."', 'Something comes loose when the table shakes.'],
          ['Try another mouse', 'Nothing changes.', 'The mouse has nothing to do with it.']],
        wrong: { board: 'If the motherboard had failed, nothing would work at all. Which part went missing when the table shook?', cpu: 'Five patterns opened at once without slowing down. The CPU is doing its job.', ram: 'It is true that RAM forgets when the power goes off. But a **saved** file is not kept in RAM. Where does saving put it?', fan: 'The fan turned, and nothing overheated. What did the message say was missing?', power: 'The lights came on every time, so power is arriving.' },
        good: 'The drive works, but its clip is broken, so it slips off its cable when the table shakes. You need something small, stretchy and strong. You look at your wrist. **One rubber band**, twice around the drive, holds it until the new clip arrives.' } },
      { n: 'Make', h: 'Leave a card inside the lid', use: 'match', p: ['One day, someone else will open this case, perhaps when you are not there. Make the card that you would have liked to find.', 'Match each part to the line that Mdm Zainab will understand at once.'],
        d: { hint: 'Say each job in the language of a tailor. Which part follows, which part holds, and which part keeps?', end: 'She reads the card twice, and tapes it inside the lid.', pairs: [['CPU', 'The hands: follow every instruction', 'It carries out the work, one instruction after another.'], ['RAM', 'The sewing table: what I am working on now', 'It is cleared when the power goes off.'], ['Storage drive', 'The cupboard: what I want to keep', 'Files stay there without power.'], ['Power supply', 'The wall socket\'s translator', 'It gives each part the voltage that it needs.'], ['Motherboard', 'The shop floor: joins everyone together', 'Every part is connected to it.']] } },
      { n: 'Give', h: 'The patterns in the drive', use: 'heart', p: ['The drive now holds. As the files appear, you see more than flowers. There are the names, phone numbers and body measurements of nine hundred customers. "Copy everything to your own thumb drive," says Mdm Zainab. "Then if it breaks again, you can save me."'],
        d: { options: [
          { t: 'Copy everything, as she asks', good: 'Her work is safe tonight, and it is her shop and her decision.', cost: 'Nine hundred people gave their measurements to a tailor, and not to a girl with a thumb drive. If you lose it, you cannot take that back.', ask: 'Would I feel the same if my own measurements were on the list?' },
          { t: 'Copy only the patterns', good: 'The flowers are saved, including her mother\'s, and nobody\'s private details leave the shop.', cost: 'If the drive fails, the customer list is gone, two weeks before Hari Raya.', ask: 'What could she do about the list herself?' },
          { t: 'Help her to make her own backup', good: 'She keeps a second drive in a locked drawer, and knows how to use it. The data stays with the person who was trusted with it.', cost: 'It takes an hour, and there are thirty-one outfits to finish.', ask: 'Is it better to be needed, or to teach someone not to need me?' }] } },
      { n: 'Swap', h: 'Write it in your swap book', use: 'line', p: ['Mdm Zainab will not hear of a free repair. She fills a bag with offcuts of songket, a cloth woven with gold thread. "Too small for me. Someone will want them."'],
        d: { label: 'In one or two sentences: which part was at fault, and how did you know?', min: 8, short: 'Say which part it was, and give at least one test that showed it.', good: 'Written down. You gave a reason, and not only an answer.', sample: 'For example: The storage drive was loose. Files were saved when the table was still, but the drive went missing when the table shook.' } },
    ],
    end: { h: 'One rubber band, gone', p: ['Mdm Zainab saves a new pattern, starts the big machine and lets the whole table shake. She opens the file again. The flowers are there. She laughs so loudly that the neighbour comes to look.', 'You walk to the bus stop with a bag of gold thread and no idea what to do with it. Behind a temple, someone is shouting that he needs three hands.'] },
  }],
};
