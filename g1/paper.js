// The G1 practice papers. Written questions: t is the topic to revise, q the question, o four options with the correct one first, s one line per mark.
LEVEL.paper = { mins: 75, time: '1 hour 15 minutes', v: 3, about: '20 multiple-choice questions, then short questions. Some ask you to match or trace.' };
const PAPER = [
  { sec: 'Section A: multiple choice', t: 'inside', q: 'Which part of a computer carries out the instructions of a program?', o: ['CPU', 'Main memory', 'Hard disk', 'Power supply'], why: 'The CPU (central processing unit) carries out instructions.' },
  { t: 'inside', q: 'Which is the largest amount of storage?', o: ['2 TB', '900 GB', '5000 MB', '80 000 KB'], why: '1 TB is about 1000 GB, so 2 TB is the largest.' },
  { t: 'devices', q: 'Which device is used for **input**?', o: ['Webcam', 'Printer', 'Projector', 'Headphones'], why: 'A webcam sends pictures into the computer. The others give output.' },
  { t: 'software', q: 'Which job is done by an operating system?', o: ['Sharing the memory between open programs', 'Correcting the grammar in a report', 'Making the processor run without power', 'Choosing which words to put in an email'], why: 'The operating system manages the memory, the files and the devices.' },
  { t: 'software', q: 'Why might you compress a folder before you email it?', o: ['To make the file smaller', 'To sharpen the photos', 'To lock it with a password', 'To remove a virus'], why: 'A smaller file is faster to send.' },
  { t: 'connect', q: 'A network joins the computers in one small office. What is it called?', o: ['LAN', 'WAN', 'The internet', 'Intranet'], why: 'A LAN (local area network) covers a small area, such as an office.' },
  { t: 'online', q: 'Visitors must choose **one** of three delivery times on a web form. Which control is best?', o: ['Radio buttons', 'Check boxes', 'A short text box', 'A date picker'], why: 'Radio buttons allow only one choice. Check boxes allow several.' },
  { t: 'newtech', q: 'What does generative AI do?', o: ['Makes new text, pictures or sound from patterns in its training data', 'Finds the best web page for a question, and copies its words', 'Follows fixed rules that a programmer wrote for every question', 'Checks that each fact is true before it answers'], why: 'It makes new content from patterns, so its facts must still be checked.' },
  { t: 'care', q: 'Which is the strongest password?', o: ['copper-Tiger7-lamp-river', 'P@ssword123456789', 'WeilingTan15March2011', 'aaaaaaaaaaaaaaaaaaaaaaaaaa'], why: 'It is long, and it is hard to guess.' },
  { t: 'care', q: 'You want to use a song in a video that you will put online. What should you do first?', o: ['Check the licence, or ask for permission', 'Write the singer\'s name at the end of the video', 'Use less than one minute of the song', 'Make sure that you will not earn any money'], why: 'The song belongs to its maker. A short part can still need permission.' },
  { t: 'text', q: 'A name is spelled wrongly 30 times in a report. Which tool corrects it fastest?', o: ['Find and replace', 'Format painter', 'Track changes', 'Paste as text'], why: 'Replace changes every copy of the word.' },
  { t: 'pages', q: 'Which feature shows the same title at the top of every page?', o: ['Header', 'Footnote', 'Title page', 'Page border'], why: 'A header repeats at the top of each page.' },
  { t: 'lists', q: 'A list has 200 customers. You want to see only the customers in Yishun, and keep the others. Which tool should you use?', o: ['Filter', 'Delete the other rows', 'Sort by name', 'Conditional formatting'], why: 'A filter hides the other rows without deleting them.' },
  { t: 'sums', q: 'Cell B2 holds 6 and cell C2 holds 4. What does `=B2*C2-4` show?', o: ['20', '0', '6', '24'], why: '6 × 4 = 24, and 24 − 4 = 20.' },
  { t: 'functions', q: 'Which formula counts how many cells from C2 to C20 contain the word Yes?', o: ['`=COUNTIF(C2:C20,"Yes")`', '`=COUNT(C2:C20,"Yes")`', '`=SUMIF(C2:C20,"Yes")`', '`=IF(C2:C20="Yes",COUNT)`'], why: 'COUNTIF counts the cells that match a condition.' },
  { t: 'charts', q: 'Which chart best shows how the temperature changed during one day?', o: ['Line chart', 'Pie chart', 'Doughnut chart', 'Column chart with one column'], why: 'A line chart shows change over time.' },
  { t: 'vector', q: 'A logo must stay sharp on a pen and on a tall wall. Which type of graphic should be used?', o: ['Vector', 'Raster', 'JPEG with high quality', 'PNG'], why: 'A vector graphic is made of shapes, so it can be any size.' },
  { t: 'steps', q: 'The variable `cups` is 2. The script runs "repeat 3: change cups by 2". What is `cups` now?', o: ['8', '6', '5', '12'], why: '2 + 2 + 2 + 2 = 8.' },
  { t: 'choices', q: '`age` is 12. The script runs "if age > 12 then say Adult ticket, else say Child ticket". What does the sprite say?', o: ['Child ticket', 'Adult ticket', 'Both', 'Nothing'], why: '12 is not greater than 12, so the else part runs.' },
  { t: 'game', q: 'A sprite is at x: 50, y: 0. Which block moves it to x: 20, y: 0?', o: ['change x by −30', 'change y by −30', 'change x by 30', 'set y to 20'], why: '50 − 30 = 20, and y stays the same.' },

  { sec: 'Section B: short questions', t: 'devices', q: 'Hui Min opens a florist shop. She needs to type in orders, show photos of flowers to customers, and print address labels.\nName a suitable device for each job.', s: ['Typing orders: a keyboard (or a touchscreen).', 'Showing photos: a monitor, tablet or projector.', 'Labels: a printer.'] },
  { t: 'inside', q: 'Hui Min wants to understand the laptop that she bought. Match each part to its job.', m: [['CPU', 'Carries out instructions'], ['Main memory', 'Holds the programs that are in use now'], ['Solid-state drive', 'Keeps files when the power is off'], ['Webcam', 'Sends pictures into the laptop']], x: ['Prints a paper copy'] },
  { t: 'connect', q: 'Her shop needs a network. Choose the correct device for each job.', m: [['Lets the laptop join a network', 'Network interface card'], ['Changes signals between the shop and the internet provider', 'Modem'], ['Sends data between different networks', 'Router']], x: ['Projector', 'Barcode scanner'] },
  { t: 'online', q: 'Hui Min keeps her orders in the cloud. Give **one** benefit and **one** problem.', s: ['Benefit: she can open the orders on any device, or the files are still safe if the laptop breaks.', 'Problem: she needs an internet connection, or must trust another company with the data.'] },
  { t: 'care', q: 'An optician stores the eye test results of its customers. Does each measure help to stop a stranger on the internet from opening the files?', m: [['A firewall', 'Yes'], ['A second copy of the files (a backup)', 'No'], ['Up-to-date anti-malware software', 'Yes']] },
  { t: 'care', q: 'A student receives this message: "Your free spectacles are ready! Pay $2 for delivery in the next 10 minutes: free-frames.example"\nGive **two** signs that this could be a scam, and **one** safe thing to do.', s: ['It hurries the reader with a short time limit.', 'Another sign, such as an unknown link, an offer that is too good, or a payment for something free.', 'Do not open the link. Check with the shop in another way, or ask a trusted adult.'] },
  { t: 'newtech', q: 'An optician uses an app that shows spectacles on a live picture of the customer\'s face. Name this technology, and give **one** benefit for the customer.', s: ['Mixed reality (or augmented reality).', 'The customer can try many frames quickly, or can try them from home.'] },
  { t: 'layout', q: 'A resident writes a two-page newsletter for a block of flats. A photo covers part of the text. Explain how to correct this.', s: ['Change how the text wraps around the photo.', 'Choose a setting such as Square, so that the words go around it.'] },
  { t: 'sums', q: 'A stall at a night market sells grilled corn. Column A has the day, column B the number sold and column C the money taken. Cell F1 holds the cost of making one corn. The data is in rows 2 to 8.\nWrite a formula for D2 that gives the profit: the money taken minus the cost of the corn sold. It must be copied down to row 8.', s: ['Multiplies B2 by F1, and subtracts the result from C2.', 'Fixes the cost with $, as in `=C2-B2*$F$1`.'] },
  { t: 'functions', q: 'Write formulas for the **total** money taken in the week and for the **highest** number of corn sold in one day.', s: ['`=SUM(C2:C8)`', '`=MAX(B2:B8)`'] },
  { t: 'functions', q: 'Cell E2 should show "Busy" if more than 100 corn were sold, and "Quiet" if not. Write the formula.', s: ['Uses IF with the condition B2>100.', '`=IF(B2>100,"Busy","Quiet")`'] },
  { t: 'slides', q: 'A rowing team makes a 60-second video to welcome new members. Name **two** things that its storyboard should show for each scene.', s: ['One detail, such as a sketch of the picture.', 'A second detail, such as the words, the sound, or how long the scene lasts.'] },
  { t: 'layout', q: 'The resident edits a drawing for the newsletter. Match each job to the tool that does it.', m: [['Join several shapes so that they move together', 'Group'], ['Show the drawing as if in a mirror', 'Flip'], ['Cut off an empty edge of a picture', 'Crop']], x: ['Rotate', 'Resize'] },
  { t: 'steps', q: 'This flowchart is for a kitchen timer. The user types the number 5.\nName the variable, and list the three outputs in order.', flow: { alt: 'Flowchart. Start. Input minutes. Print minutes. Set minutes to minutes minus 2. Is minutes greater than 0? If yes, go back to print minutes. If no, stop.', n: { a: [0, 0, 'end', 'start'], b: [0, 1, 'io', 'input minutes'], c: [0, 2, 'io', 'print minutes'], d: [0, 3, 'box', 'minutes = minutes − 2'], e: [0, 4, 'ask', 'minutes > 0?'], f: [0, 5, 'end', 'stop'] }, e: [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'e'], ['e', 'c', 'yes', 'left'], ['e', 'f', 'no']] }, s: ['The variable is minutes.', 'The first output is 5.', 'The second output is 3.', 'The third output is 1, and then the program stops.'] },
  { t: 'choices', q: 'A barber shop has 6 chairs for waiting. A sign should say "Please come in" if fewer than 6 people are waiting, and "Please come back later" if not.\nDescribe the blocks that are needed. Use the variable `waiting`.', s: ['Uses an if-else block.', 'Uses the condition waiting < 6.', 'Puts "Please come in" in the first part and "Please come back later" in the else part.'] },
];

// The practical paper: js/exam.js marks each part when the learner finishes.
const PRACTICAL = {
  v: 2,
  mins: 120,
  about: 'Three tasks: media, documents with spreadsheets, and block programming.',
  extra: 'The tests mark what your work does. They cannot judge good design, so ask a teacher or a classmate about that. In a real practical paper you would use real software, such as Word, Excel and Scratch, and it may look different. This paper was written for this site and is not from an exam board.',
  tasks: [
    { title: 'Task 1: Media', intro: 'Your school has planted a small garden for butterflies. You will draw a sign for it, and then choose the right settings for its files.', parts: [
      { id: 'sign', use: 'vector', title: 'Draw the sign', intro: 'Add shapes, select them in the list or in the picture, and use the controls.', d: {}, todo: ['Draw a **green rectangle** for the background, at least 250 wide and 200 high.', 'Draw **two blue wings**. Each wing is a circle stretched so that it is **taller than it is wide**. Put them side by side.', 'Draw the body: a thin **navy rectangle** between the wings. It must be in front of both wings.', 'Put a small **yellow circle** on each wing.', 'Make a **red flower** from **two circles** joined into one shape with Unite. It must be in front of the background.'], marks: [
        ['A green background of the right size', 2, (L) => L.some(isBack)],
        ['Two blue wings, taller than they are wide', 3, (L) => wings(L).length === 2],
        ['The wings are side by side, at about the same height', 2, (L) => { const [a, b] = wings(L); return Math.abs(a.x - b.x) >= 20 && Math.abs(a.y - b.y) <= 20; }],
        ['A thin navy body between the wings', 2, (L) => { const [a, b] = wings(L); return L.some((o) => isBody(o) && o.x > Math.min(a.x, b.x) && o.x < Math.max(a.x, b.x)); }],
        ['The body is in front of both wings', 2, (L) => wings(L).length === 2 && wings(L).every((w) => L.findIndex(isBody) > L.indexOf(w))],
        ['A small yellow circle on each wing, in front of it', 3, (L) => wings(L).length === 2 && wings(L).every((w) => L.some((o, i) => o.kind === 'circle' && o.fill === '#ffc02e' && i > L.indexOf(w) && o.w < w.w && o.h < w.h && Math.abs(o.x - w.x) < w.w / 2 && Math.abs(o.y - w.y) < w.h / 2))],
        ['Two circles joined with Unite', 2, (L) => L.some((o) => o.merge === 'unite' && o.of.every((x) => x.kind === 'circle'))],
        ['The flower is red', 1, (L) => L.some((o) => o.merge === 'unite' && o.fill === '#d8452f')],
        ['The flower is in front of the background', 1, (L) => L.some(isBack) && L.findIndex((o) => o.merge === 'unite') > L.findIndex(isBack)],
      ], answer: ['Add a rectangle, choose green, and set its width to 250 or more and its height to 200 or more.', 'Add a circle, choose blue, and make its height larger than its width. Press **Duplicate**, and move the copy to the other side at the same height.', 'Add a rectangle, choose navy, make it thin, and move it between the wings. If it is behind a wing, press **Bring forward**.', 'Add two small circles, choose yellow, and move one onto each wing.', 'Add two circles, move one a little, select both and press **Unite**. Choose red.'] },
      { id: 'media', use: 'fields', title: 'Choose the settings', intro: 'Choose or type the best answer for each job.', d: { fields: [
        { q: 'The sign will be printed very large on a wall. Which kind of file should you send?', short: 'Sign for the wall', m: 2, opts: ['Vector (SVG)', 'JPEG photo', 'PNG image', 'GIF image'], a: 'Vector (SVG)', why: 'A vector file stays sharp at any size' },
        { q: 'You took 30 photos of butterflies and want to email them. Which format keeps the files small?', short: 'Photos for the email', m: 2, opts: ['JPEG', 'BMP', 'SVG', 'TIFF'], a: 'JPEG', why: 'JPEG compresses photos into smaller files' },
        { q: 'One photo is too dark. Which setting should you raise first?', short: 'Dark photo', m: 2, opts: ['Brightness', 'Contrast', 'Sharpness', 'Resolution'], a: 'Brightness', why: 'Brightness makes every pixel lighter' },
        { q: 'A video of a butterfly has 240 frames and plays at 24 frames per second. How long is it?', short: 'Length of the video', m: 2, unit: 'seconds', a: '10', why: '240 ÷ 24 = 10' },
        { q: 'You will give a talk about the garden. Which slide is easiest to read from the back of the room?', short: 'Slide for the talk', m: 2, opts: ['One photo and a short heading in large text', 'Four full sentences, so that nobody misses a detail', 'Yellow text on a white background, to look sunny', 'Ten small photos, so that there is more to see'], a: 'One photo and a short heading in large text', why: 'Large text and one idea are easy to follow' },
        { q: 'You want to remove the empty path at the side of a photo. Which tool should you use?', short: 'Empty path', m: 2, opts: ['Crop', 'Resize', 'Rotate', 'Compress'], a: 'Crop', why: 'Cropping cuts away the part that you do not want' },
      ] } },
    ] },
    { title: 'Task 2: Documents and spreadsheets', intro: 'Six teams will play in a netball carnival. You will prepare the programme, and then the table of results.', parts: [
      { id: 'prog', use: 'doc', title: 'Set out the programme', intro: 'Select a paragraph in the pages, then use the controls above them.', d: { title: 'Netball carnival', paras: [
        { t: 'Netball carnival programme', big: true }, { t: 'Six teams meet at the school courts this Saturday. Come and cheer for them!' },
        { t: 'Times', big: true }, { t: 'Teams arrive\t8.00 am\nFirst match\t8.30 am\nLunch\t12.00 noon\nFinal\t2.00 pm' },
        { t: 'Advice for players', big: true }, { t: 'Drink water before you feel thirsty. Rest in the shade between matches.', id: 'a1' }, { t: 'Tell a teacher at once if you feel dizzy or if you are hurt.', id: 'a2' },
        { t: 'Read more', big: true }, { t: 'Lim, P. and Osman, R. (2026). A first book of netball: rules, positions and simple drills for new teams. School Sports Press.', id: 'ref' },
        { t: 'Map of the courts', big: true }, { t: '[ A wide map of the four courts goes here. ]' }] }, todo: ['Add the **header**, and page numbers that start from **1**.', 'Start "Times" on a **new page** with a page break.', 'Use a **tab stop** of at least 7 to line up the times.', 'Put the **two** paragraphs of advice for players in **two columns**. Leave the heading in one column.', 'Give the book under "Read more" a **hanging indent** of 2: the first line starts at the left, and the other lines start 2 steps in.', 'Start "Map of the courts" on a **landscape** page with a section break.'], marks: [
        ['A header, and page numbers from 1', 2, (S) => S.head === 'Netball carnival' && S.num === 1],
        ['"Times" starts on a new page', 2, (S) => S[2].brk === 'page'],
        ['The times line up with a tab stop', 2, (S) => S[3].tab >= 7],
        ['The advice is in two columns, and the heading is not', 2, (S) => S[5].cols === 2 && S[6].cols === 2 && S[4].cols === 1],
        ['The book has a hanging indent', 2, (S) => S[8].first === -2 && S[8].left === 2],
        ['The map has a landscape page of its own', 2, (S) => S[9].brk === 'section' && S[9].wide === true && S.filter((p) => p.wide).length === 1],
      ], answer: ['Press **Header**, and set "Page numbers from" to 1.', 'Select "Times" and press **Page break before**.', 'Select the times and raise **Tab stop** to 7 or more.', 'Select each paragraph of advice and press **Two columns**.', 'Select the book. Set **Left indent** to 2 and **First line** to −2.', 'Select "Map of the courts" and press **Section break before, landscape**.'] },
      { id: 'table', use: 'sheet', title: 'Complete the results', intro: 'Use formulas, not typed numbers. The sheet must still work if the data changes. Copy down fills a formula to row 10.', d: { cols: 'ABCDEFG', rows: 17, copy: 10, start: 'E5', heads: ['A', '4'], cells: { A1: 'Points for a win', B1: '3', A2: 'Points for a draw', B2: '1', A3: 'Points for the final', B3: '9', A4: 'Team', B4: 'Code', C4: 'Wins', D4: 'Draws', E4: 'Points', F4: 'Result', G4: 'Group', A5: 'Falcons', B5: 'A-01', C5: '4', D5: '1', A6: 'Comets', B6: 'B-02', C6: '2', D6: '0', A7: 'Tides', B7: 'A-03', C7: '3', D7: '0', A8: 'Ravens', B8: 'B-04', C8: '1', D8: '2', A9: 'Sparks', B9: 'A-05', C9: '3', D9: '2', A10: 'Lancers', B10: 'B-06', C10: '0', D10: '1', A12: 'Average points', A13: 'Highest points', A14: 'Teams in the final', A16: 'Find team', B16: 'Ravens', A17: 'Points' } }, todo: ['In **E5 to E10**, find the points: wins times the value in B1, plus draws times the value in B2.', 'In **F5 to F10**, show "Final" if the team has **at least** the points in B3, and "Out" if not.', 'In **G5 to G10**, take the group, which is the **first letter** of the code.', 'In **B12**, find the average points, **rounded** to 1 decimal place. In **B13**, find the highest points. In **B14**, count the teams in the final.', 'A team is typed in B16. In **B17**, look up its points.'], marks: [
        ['E5 finds the points from wins and draws', 2, (T) => T({ C5: '7', D5: '3', B1: '5', B2: '2' }, 'E5') === 41],
        ['Column E is copied to row 10 and still uses B1 and B2', 2, (T) => [6, 8, 10].every((r) => T({ ['C' + r]: '7', ['D' + r]: '3', B1: '5', B2: '2' }, 'E' + r) === 41)],
        ['F5 shows "Final" or "Out"', 2, (T) => T({ C5: '9' }, 'F5') === 'Final' && T({ C5: '0' }, 'F5') === 'Out'],
        ['A team with exactly the points in B3 is in the final', 1, (T) => T({ C5: '3', D5: '0' }, 'F5') === 'Final' && T({ C5: '2', D5: '2' }, 'F5') === 'Out'],
        ['Column F is copied and still uses B3', 1, (T) => T({ B3: '1' }, 'F10') === 'Final' && T({ B3: '2' }, 'F10') === 'Out' && T({ B3: '6' }, 'F6') === 'Final'],
        ['Column G shows the group of every team', 1, (T) => T({}, 'G5') === 'A' && T({}, 'G10') === 'B' && T({ B7: 'C-03' }, 'G7') === 'C'],
        ['B12 gives the average, rounded to 1 decimal place', 2, (T) => Math.abs(T({}, 'B12') - 7.5) < 0.001 && Math.abs(T({ D10: '2' }, 'B12') - 7.7) < 0.001],
        ['B13 gives the highest points', 1, (T) => T({}, 'B13') === 13 && T({ C10: '8' }, 'B13') === 25],
        ['B14 counts the teams in the final', 2, (T) => T({}, 'B14') === 3 && T({ B3: '5' }, 'B14') === 5],
        ['B17 finds the points of any team', 2, (T) => T({}, 'B17') === 5 && T({ B16: 'Lancers' }, 'B17') === 1 && T({ B16: 'Falcons' }, 'B17') === 13],
      ], answer: ['E5: `=C5*$B$1+D5*$B$2`, copied down', 'F5: `=IF(E5>=$B$3,"Final","Out")`, copied down', 'G5: `=LEFT(B5,1)`, copied down', 'B12: `=ROUND(AVERAGE(E5:E10),1)`', 'B13: `=MAX(E5:E10)`', 'B14: `=COUNTIF(F5:F10,"Final")`', 'B17: `=VLOOKUP(B16,A5:E10,5,FALSE)`'] },
      { id: 'advice', use: 'fields', title: 'Choose the tools', intro: 'The teacher in charge asks for your advice about the table.', d: { fields: [
        { q: 'Each team plays 5 matches. Which validation rule suits the Wins column?', short: 'Validation rule', m: 2, opts: ['Whole number from 0 to 5', 'Whole number from 1 to 5', 'Decimal from 0 to 5', 'Whole number greater than 5'], a: 'Whole number from 0 to 5', why: 'A team cannot win fewer than 0 or more than 5 matches' },
        { q: 'The team with the most points should be at the top of the table. What should you do?', short: 'Order of the table', m: 2, opts: ['Sort Points from largest to smallest', 'Sort Points from smallest to largest', 'Filter Points to show only the largest', 'Sort only the Points column, and leave the rest'], a: 'Sort Points from largest to smallest', why: 'Sorting changes the order of the rows' },
        { q: 'Which chart is best for comparing the points of the six teams?', short: 'Chart', m: 1, opts: ['Column chart', 'Line chart', 'Pie chart'], a: 'Column chart', why: 'The teams are separate groups, and heights are easy to compare' },
        { q: 'Which tool colours a cell green when it says "Final"?', short: 'Green cells', m: 1, opts: ['Conditional formatting', 'Data validation with a list', 'Number format'], a: 'Conditional formatting', why: 'The colour depends on the value in the cell' },
        { q: 'What happens to F5 if you correct the number of wins in C5?', short: 'After a correction', m: 1, opts: ['It is worked out again', 'It keeps its old value until you type the formula again', 'It shows an error'], a: 'It is worked out again', why: 'Formulas use the values that are in the cells now' },
      ] } },
    ] },
    { title: 'Task 3: Programming', intro: 'Press a block to add it at the yellow line. Press a gap to choose another place. Press the dotted grip to select a block, then move, copy or delete it.', parts: [
      { id: 'garden', use: 'blocks', title: 'The butterfly game', intro: 'The player moves a butterfly with the arrow keys. It visits flowers to drink, and must keep away from a rain cloud. Choose a sprite at the top of the script area, and build its blocks. A broadcast lets one sprite tell the others that the game is won or lost.', d: { backdrop: 'sky', backdrops: ['sky', 'win', 'lose'], messages: ['won', 'lost'], sprites: { butterfly: { x: -160, y: 0, r: 22, fixed: true }, flower: { x: 100, y: 0, r: 24, fixed: true }, cloud: { x: 0, y: 120, r: 28, fixed: true } }, vars: { score: 0, wet: 0, across: 0, height: 0 }, watch: ['score', 'wet'], pads: ['up', 'down', 'left', 'right'], edit: 'butterfly', palette: ['flag', 'key', 'msg', 'goto', 'glide', 'addx', 'addy', 'say', 'sayfor', 'size', 'show', 'hide', 'backdrop', 'sound', 'send', 'wait', 'repeat', 'forever', 'if', 'ifelse', 'set', 'change', 'random'], presets: { key: ['down'], addx: [10], addy: [10], goto: [0, 0], size: [100], random: ['across', 0, 10], if: [['touch', 'edge']], change: ['score', 1], set: ['score', 1], msg: ['won'], send: ['won'], sayfor: ['Hello!', 1], glide: [2, 0, 0] }, start: { butterfly: [['flag', []], ['key', 'up', [['addy', 20]]]], flower: [['flag', []]], cloud: [['flag', [['forever', [['glide', 3, 60, -120], ['glide', 3, 0, 120]]]]]] } }, todo: ['**When the game starts:** switch to the backdrop `sky`, and set `score` and `wet` to 0. Show all three sprites. The butterfly has a size of 80, goes to x: −160, y: 0, and says "Find the flowers" for 2 seconds.', '**Butterfly:** the up key works already. Add scripts for the **down**, **left** and **right** keys, with 20 steps for each press.', '**Flower:** for the whole game, check if it touches the butterfly. If it does, change `score` by 1 and move to a **random** place: across from −200 to 200, and height from −120 to 120.', '**Cloud:** it moves already. If the butterfly touches the cloud, change `wet` by 1, return the butterfly to x: −160, y: 0, and make it say "Wet wings!" for 1 second.', '**When `wet` is 3:** switch to the backdrop `lose`, and hide all three sprites.', '**When `score` is 5:** switch to the backdrop `win`, and hide the butterfly.'], marks: [
        ['Starts with the backdrop `sky`', 1, (T, P) => T({ secs: 1 }, { backdrop: 'lose' }).backdrop === 'sky' && JSON.stringify(P).includes('"backdrop"')],
        ['`score` and `wet` start at 0', 2, (T, P) => { const M = T({ secs: 1 }, { vars: { score: 2, wet: 1, across: 0, height: 0 } }); return M.vars.score === 0 && M.vars.wet === 0 && JSON.stringify(P).includes('["set","score",0]'); }],
        ['All three sprites are shown at the start', 1, (T, P) => { const G = {}; for (const [n, x, y] of [['butterfly', -160, 0], ['flower', 100, 0], ['cloud', 0, 120]]) G[n] = { x, y, r: 22, show: false }; return Object.values(T({ secs: 1 }, { sprites: G }).sprites).every((s) => s.show) && JSON.stringify(P).includes('["show"]'); }],
        ['The butterfly starts with the correct size and place', 2, (T) => { const s = T({ secs: 1 }, { sprites: { butterfly: { x: 0, y: -150, r: 22 }, flower: { x: 200, y: 100, r: 24 }, cloud: { x: 0, y: 120, r: 28 } } }).sprites.butterfly; return s.size === 80 && s.x === -160 && s.y === 0; }],
        ['The butterfly gives its first message', 1, (T) => { const M = T({ secs: 3 }); return /flowers/i.test(M.said[0] || '') && !M.sprites.butterfly.text; }],
        ['The down, left and right keys move the butterfly', 3, (T) => { const at = (k) => { const s = T({ secs: 3.5, keys: [[2.6, 2.7, k]] }, { sprites: { butterfly: { x: -160, y: 0, r: 22 }, flower: { x: 200, y: 150, r: 24 }, cloud: { x: 0, y: 120, r: 28 } } }).sprites.butterfly; return [s.x + 160, s.y]; }; const [d, l, r] = ['down', 'left', 'right'].map(at); return d[0] === 0 && d[1] < 0 && l[0] < 0 && l[1] === 0 && r[0] > 0 && r[1] === 0; }],
        ['Each visit to the flower scores exactly 1', 3, (T) => visits(T, 1).score === 1 && visits(T, 3).score === 3],
        ['The flower moves to a random place after each visit', 3, (T) => { const V = [3, 20, 40].map((seed) => [...visits(T, 3, seed).places]); const all = V.flatMap((v) => v.slice(1)).map((s) => s.split(',').map(Number)); return V.every((v) => v.length === 4) && new Set(V.map(String)).size === 3 && new Set(all.map((p) => p[0])).size > 4 && new Set(all.map((p) => p[1])).size > 4; }],
        ['Each touch of the cloud adds exactly 1 to `wet`', 2, (T) => showers(T, 1).M.vars.wet === 1 && showers(T, 2).M.vars.wet === 2],
        ['The butterfly returns to the start and says "Wet wings!"', 2, (T) => { const r = showers(T, 1); return r.back && r.M.said.some((x) => /wet/i.test(x)); }],
        ['The game is lost at 3, and not before', 3, (T) => { const [a, b] = [showers(T, 2).M, showers(T, 3).M]; return a.backdrop === 'sky' && a.sprites.butterfly.show && b.backdrop === 'lose' && Object.values(b.sprites).every((s) => !s.show); }],
        ['The game is won at 5, and not before', 2, (T) => { const [a, b] = [visits(T, 4).M, visits(T, 5).M]; return a.backdrop === 'sky' && a.sprites.butterfly.show && b.backdrop === 'win' && !b.sprites.butterfly.show; }],
      ], answer: { butterfly: [['flag', [['backdrop', 'sky'], ['set', 'score', 0], ['set', 'wet', 0], ['show'], ['size', 80], ['goto', -160, 0], ['sayfor', 'Find the flowers', 2], ['forever', [['if', ['touch', 'cloud'], [['change', 'wet', 1], ['goto', -160, 0], ['sayfor', 'Wet wings!', 1], ['if', ['=', 'wet', 3], [['backdrop', 'lose'], ['send', 'lost']]]]]]]]], ['key', 'up', [['addy', 20]]], ['key', 'down', [['addy', -20]]], ['key', 'left', [['addx', -20]]], ['key', 'right', [['addx', 20]]], ['msg', 'lost', [['hide']]], ['msg', 'won', [['hide']]]], flower: [['flag', [['show'], ['forever', [['if', ['touch', 'butterfly'], [['change', 'score', 1], ['random', 'across', -200, 200], ['random', 'height', -120, 120], ['goto', 'across', 'height'], ['if', ['=', 'score', 5], [['backdrop', 'win'], ['send', 'won']]]]]]]]], ['msg', 'lost', [['hide']]]], cloud: [['flag', [['show'], ['forever', [['glide', 3, 60, -120], ['glide', 3, 0, 120]]]]], ['msg', 'lost', [['hide']]]] } },
    ] },
  ],
};
function isBack(o) { return o.kind === 'rectangle' && o.fill === '#2f8f5b' && o.w >= 250 && o.h >= 200; }
function isBody(o) { return o.kind === 'rectangle' && o.fill === '#14233b' && o.w <= 40 && o.h >= 40; }
function wings(L) { return L.filter((o) => o.kind === 'circle' && o.fill === '#1f5fae' && o.h > o.w); }
// Puts the butterfly on the flower n times, once every 2 seconds, and in a far corner in between. The cloud is kept out of the way.
// A random place can be so near that the two still touch, which scores again. Such a run is not a fair test, so another one is tried.
const DRY = { x: -400, y: 400, r: 1 };
function visits(T, n, first = 5) {
  let r;
  for (let seed = first; seed < first + 12; seed++) {
    const places = new Set();
    let done = 0;
    let since = -1;
    let fair = true;
    const M = T({ secs: n * 2 + 5, seed, each: (m, t) => {
      const b = m.sprites.butterfly;
      const f = m.sprites.flower;
      m.sprites.cloud.x = -400;
      m.sprites.cloud.y = 400;
      const place = Math.round(f.x) + ',' + Math.round(f.y);
      if (t >= 2.9) places.add(place);
      if (done < n && t >= 3 + done * 2) { b.x = f.x; b.y = f.y; done++; since = place; } else if (since !== -1 && place !== since) {
        if (m.touching('butterfly', 'flower')) fair = false;
        b.x = f.x > 0 ? -210 : 210;
        b.y = f.y > 0 ? -150 : 150;
        since = -1;
      }
    } }, { sprites: { butterfly: { x: -160, y: 0, r: 22 }, flower: { x: 100, y: 0, r: 24 }, cloud: { ...DRY } } });
    r = { M, score: M.vars.score, places };
    if (fair) break;
  }
  return r;
}
// Puts the butterfly under the cloud n times, once every 3 seconds. The flower is kept out of the way.
function showers(T, n) {
  let done = 0;
  let back = true;
  const M = T({ secs: n * 3 + 5, each: (m, t) => {
    const { butterfly: b, cloud: c, flower: f } = m.sprites;
    f.x = 400;
    f.y = 400;
    const k = (t - 3) % 3;
    if (done < n && t >= 3 + done * 3) { b.x = c.x; b.y = c.y; done++; } else if (done && Math.abs(k - 0.5) < 0.02 && (b.x !== -160 || b.y !== 0)) back = false;
  } });
  return { M, back: back && done === n };
}
