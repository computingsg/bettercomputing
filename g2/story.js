// The Story edition of G2. One object holds the whole story. js/saga.js turns it into pages.
const SAGA = {
  title: 'Who Else Is Awake?', shape: 'night', pics: ['parts'],
  lead: ['In the block across the road, one window on the twelfth floor is lit all night. Every night. Kaya has watched it since she was nine.', 'Tonight, her father is taking her along in his delivery van, from 7 pm to 7 am. Seventeen stops. Somebody out there must know who lives behind that window.'],
  start: 'Get in the van',
  mark: '<svg viewBox="0 0 520 420"><rect x="90" y="20" width="340" height="400" fill="#1d2760"/><g fill="#2b3778">' + Array.from({ length: 30 }, (_, i) => `<rect x="${120 + (i % 5) * 60}" y="${50 + Math.floor(i / 5) * 60}" width="38" height="34"/>`).join('') + '</g><rect x="300" y="110" width="38" height="34" fill="#ffb43b"/></svg>',
  planTitle: '7 pm to 7 am',
  planText: 'One stop every 45 minutes. At each one, take over somebody\'s job, then hand it back with a note that a stranger could follow. The first stop is ready to play.',
  plan: [
    ['parts', '7:00 pm', 'A computer that survives the night', 'The van depot, Ubi'], ['io', '7:45 pm', 'The shutter that knows', 'A loading bay, Jurong'], ['networks', '8:30 pm', 'Six hundred clean sheets', 'A hospital laundry'], ['home', '9:15 pm', 'The class keeps freezing', 'A flat in Bukit Batok'], ['cloud', '10:00 pm', 'Three editors, one front page', 'A newsroom'], ['change', '10:45 pm', 'The other cleaner', 'Orchard Road'],
    ['safe', '11:30 pm', 'An urgent message from the boss', 'A guard house'], ['tidy', '12:15 am', 'Crates from six countries', 'Pasir Panjang Wholesale Centre'], ['formulas', '1:00 am', 'Kway teow for forty stalls', 'A noodle factory'], ['charts', '1:45 am', 'A city of air conditioners', 'An electricity control room'], ['vector', '2:30 am', 'Jalan, Lorong, Kway', 'A street sign workshop'], ['raster', '3:15 am', 'Smoke from far away', 'A satellite station'],
    ['video', '4:00 am', 'Thirty seconds before the squall', 'A weather studio'], ['blocks', '4:45 am', 'Breakfast for a tapir', 'A keeper\'s shed, Mandai'], ['lists', '5:30 am', 'Two hundred doors', 'A newspaper round'], ['games', '6:15 am', 'The boy who wakes too early', 'A children\'s ward'], ['micro', '7:00 am', 'Two lamps', 'Kaya\'s window'],
  ],
  howTitle: 'What happens at each stop',
  how: [['Arrive', 'Watch someone who does this every night. Notice what a visitor would miss.'], ['Take over', 'Do the job yourself. The night will tell you if you got it right.'], ['Hand over', 'Leave a note for the next shift. Good notes are how night workers look after one another.'], ['Collect a clue', 'Everyone knows one small thing about the window. Can you solve it before sunrise?']],
  book: { title: 'My clue book', text: 'What you have learned about the lit window so far, with your own guesses. It stays in this browser.', heads: ['Time', 'Who told you', 'The clue', 'Your guess'], empty: 'Your clue book is empty. The first clue is at the depot.' },
  episodes: [{
    id: 'parts', title: 'A computer that survives the night', book: ['7:00 pm', 'Kumar, at the depot', 'A voice that does not belong to the depot greets the drivers at 7 pm'],
    alt: 'Kaya and her father stand by an open delivery van at dusk in a busy depot, as a mechanic holds up a small rugged computer.',
    lead: ['The depot, Ubi. The sky is the colour of a mango. Dad\'s van has everything it needs, except for the computer that used to be under the dashboard.', '"Died last night," says Kumar, who keeps forty vans running. "Fourth one this year. People buy them as if a van is an office. You choose the next one. You have four hundred and twenty dollars, and he leaves in ten minutes."'],
    scenes: [
      { n: 'Arrive', h: 'Why did the last four die?', use: 'match', p: ['Kumar has kept every dead computer on a shelf, with a label. Match what happened to the part that let the driver down.'],
        d: { hint: 'Which part spins? Which part holds what is in use now? Which part does the calculating?', end: 'None of them was a bad computer. Each was wrong for a van.', pairs: [['"Went over a hump at Loyang. Clicking noise. All files gone."', 'Magnetic hard disk', 'Its disks spin under a moving head. A hard knock can destroy it.'], ['"Froze whenever map, scanner and radio were open together."', 'Too little main memory', 'Everything in use at once has to fit in main memory.'], ['"Took a minute to find a new route each time."', 'A slow CPU', 'Working out a route is a great deal of calculation.'], ['"Sucked in flour at the noodle factory. Cooked itself."', 'An open cooling fan', 'A fan pulls in whatever is in the air.']] } },
      { n: 'Take over', h: 'Choose the parts. Then drive the night.', use: 'kit', p: ['Choose five things and stay within the budget. Then press the button and see what the night does to your choices.'],
        d: { budget: 420, rows: [
          { n: 'Storage', o: [['1 TB hard disk', 60], ['256 GB solid-state drive', 55], ['1 TB solid-state drive', 110]] },
          { n: 'Main memory', o: [['4 GB', 25], ['8 GB', 45], ['16 GB', 90]] },
          { n: 'CPU', o: [['2 cores, low power', 70], ['4 cores, low power', 120], ['8 cores, high power', 210]] },
          { n: 'Screen', o: [['Standard, 300 nits', 80], ['Bright, 1000 nits', 140]] },
          { n: 'Cooling', o: [['Fan with open vents', 15], ['Sealed metal case, no fan', 45]] }],
        events: [
          ['7:20 pm', (c) => c[3] === 1, 'The setting sun shines straight in, and the map is still easy to read.', 'The setting sun shines straight in, and Dad cannot see the map. He misses the turning. (The brightness of a screen is measured in nits.)'],
          ['8:30 pm', (c) => c[1] >= 1, 'Map, scanner and radio are all open together. Nothing freezes.', 'Map, scanner and radio are open together, and main memory is full. The screen freezes outside the hospital.'],
          ['10:45 pm', (c) => c[2] >= 1, 'A road is closed. A new route appears in two seconds.', 'A road is closed. The new route takes 50 seconds, and the van is already on the wrong road.'],
          ['1:00 am', (c) => c[4] === 1, 'Flour hangs in the air at the noodle factory. The sealed case does not care.', 'The fan sucks in flour at the noodle factory. The temperature begins to climb.'],
          ['2:10 am', (c) => c[0] !== 0, 'A deep hump. The drive has no moving parts, so nothing happens.', 'A deep hump. The hard disk clicks twice and stops. The rest of the delivery list is gone.'],
          ['4:00 am', (c) => c[2] !== 2, 'The battery is healthy, even with the engine off at every stop.', 'The powerful CPU has been draining the battery at every stop. The van will not start.']],
        good: 'Seven in the morning, and it is still running. It is not the fastest computer, or the one with the most storage. It is the one that **suits the job**. Dad pats the dashboard.' } },
      { n: 'Decide', h: 'The box that remembers', use: 'heart', p: ['Kumar holds up one more part. "The company wants this too. It records where the van goes, how fast, and every time the driver stops. Safety, they say." Dad looks at his shoes. The box costs nothing, and there is still time to fit it.'],
        d: { options: [
          { t: 'Fit it. Safety comes first.', good: 'If there is an accident at 3 am, help will know where to go. Dangerous driving is noticed early.', cost: 'Every toilet break is on a screen in somebody\'s office. A tired man may skip his rest so that his line looks better.', ask: 'Who reads the record, and what do they do with it?' },
          { t: 'Do not fit it. Trust the drivers.', good: 'Dad has driven for eleven years without an accident. Trust is a kind of respect.', cost: 'If something does go wrong, nobody knows where he is. And not every driver is Dad.', ask: 'Would I say the same about a driver whom I did not know?' },
          { t: 'Fit it, with rules that the drivers help to write', good: 'It could share his place only in an emergency, and keep nothing after a week. The people who are watched have a say.', cost: 'Rules take time to agree, and someone must check that they are kept.', ask: 'What is the first rule that Dad would write?' }] } },
      { n: 'Hand over', h: 'A note for the next driver', use: 'bins', p: ['Another driver takes the van at 7 am. She has two minutes to read your note, taped beside the screen. What goes on it?'],
        d: { bins: ['Put it on the note', 'Leave it out'], end: 'A good handover answers one question: what does she need to know, that she cannot see?', items: [
          { t: 'The storage holds 256 GB, so clear old scans every Friday', b: 0, why: 'It will fill up slowly, and nobody would notice until it was full.' }, { t: 'The case has no vents. It feels warm, and that is normal', b: 0, why: 'Otherwise, someone will worry, or drill holes in it.' }, { t: 'A full history of the four computers that died', b: 1, why: 'It is a good story, but not at 7 am.' }, { t: 'Hold the button for 5 seconds to restart', b: 0, why: 'She may need it on the road, with nobody to ask.' }, { t: 'The CPU has four cores', b: 1, why: 'It is true, but it does not change anything that she will do.' }] } },
      { n: 'Clue', h: 'The voice at seven o\'clock', use: 'line', p: ['The radio crackles. "Good evening, all vans. Rain by four. Drive gently." Dad presses the button. "Good evening, sir."', '"Is that the boss?" you ask. Kumar shakes his head. "No idea. He is not from the depot. Every night at seven, for years. Knows the weather, knows the roads. Nobody has ever met him."'],
        d: { label: 'Who do you think he is? Give one reason from what you have heard.', min: 7, short: 'Make a guess, and give a reason. A guess without a reason is hard to improve.', good: 'Kept. Look back at it at sunrise.', sample: 'For example: He may have worked at night himself, because he knows what drivers need to hear before they set off.' } },
    ],
    end: { h: '7:10 pm. The van pulls out.', p: ['The new computer hums under the dashboard, though of course it does not hum at all. It has no fan. You imagine it.', 'The way to Jurong passes your own block. You look up. Twelfth floor, second from the right. The light has just come on.'] },
  }],
};
