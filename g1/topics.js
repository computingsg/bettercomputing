// G1 Computing: one object per topic. The format is explained at the top of g3/topics.js.
const UNITS = [
  { n: 'Computing fundamentals', t: 'The parts, the devices and the software that make a computer work.' },
  { n: 'Networking', t: 'Joining computers together, and using the cloud.' },
  { n: 'Impact of computing', t: 'How technology changes our days, and how to stay safe.' },
  { n: 'Documents', t: 'Pages that are easy to read and easy to change.' },
  { n: 'Spreadsheets', t: 'Lists, sums and charts that answer a question.' },
  { n: 'Media', t: 'Slides, drawings and photos with a message.' },
  { n: 'Programming', t: 'Blocks, decisions, loops and a game of your own.' },
];
const TOPICS = [
{
  id: 'inside', unit: 0, title: 'Parts of a computer', ref: '1.1',
  intro: 'Every phone, tablet and laptop has the same few parts inside. Learn what each part does, and you can tell what is slow, what is full, and what to buy.',
  outcomes: ['Say what the CPU, main memory and storage do.', 'Tell volatile memory from non-volatile memory.', 'Name examples of storage.', 'Put the units of data in order.', 'Compare two computers for a purpose.'],
  body: [
    { h: 'The main parts', b: [
      { table: [['Part', 'Its job', 'Like a kitchen'], ['CPU', 'Follows the instructions', 'The cook'], ['Main memory (RAM)', 'Holds what is being used right now', 'The worktop'], ['Secondary storage', 'Keeps things until you need them', 'The cupboard']] },
      'Main memory is **volatile**. It is wiped when the power goes off. Storage is **non-volatile**. It keeps its data without power.',
      { use: 'bins', title: 'Power cut!', intro: 'The lights go out, and a computer without a battery stops at once. What is lost, and what is safe?', d: { bins: ['Lost', 'Safe'], sub: ['it was only in main memory', 'it was in storage'], end: 'Saving copies your work from main memory to storage.', items: [
        { t: 'A poem typed but not yet saved', b: 0, why: 'It was only in main memory.' },
        { t: 'A photo saved last week', b: 1, why: 'It is in storage.' },
        { t: 'A game app that you installed', b: 1, why: 'Apps are kept in storage.' },
        { t: 'The number you just typed into a calculator app', b: 0, why: 'It was never saved.' }] } },
    ] },
    { h: 'Storage', b: [
      { table: [['Storage', 'How it keeps data', 'Good to know'], ['Hard disk drive', 'Magnetic disks that spin', 'Large and cheap, but slower and easier to damage'], ['Solid-state drive', 'Chips with no moving parts', 'Fast and quiet, but costs more'], ['Memory card, USB drive', 'Chips', 'Small, easy to carry and easy to lose']] },
      { key: 'A phone uses solid-state storage. That is why it can survive a bumpy bus ride.' },
    ] },
    { h: 'Units of data', b: [
      'The smallest piece of data is a **bit**, which is 0 or 1. Eight bits make a **byte**. After that, each unit is 1000 times the one before.',
      { table: [['Unit', 'Size', 'About enough for'], ['Byte (B)', '8 bits', 'One letter'], ['Kilobyte (KB)', '1000 bytes', 'A short message'], ['Megabyte (MB)', '1000 KB', 'One small photo'], ['Gigabyte (GB)', '1000 MB', 'A short film'], ['Terabyte (TB)', '1000 GB', 'Hundreds of films'], ['Petabyte (PB)', '1000 TB', 'A large data centre']] },
      { use: 'order', title: 'From tiny to huge', intro: 'Put the units in order, with the smallest first.', d: { items: ['Bit', 'Byte', 'Kilobyte', 'Megabyte', 'Gigabyte', 'Terabyte', 'Petabyte'], hint: 'Bit, then byte. After that: kilo, mega, giga and two more.', why: 'From kilobyte upwards, each step is 1000 times larger.' } },
      { ex: { q: 'A tablet has 2 GB free. One video is 500 MB. How many videos will fit?', steps: ['Change to the same unit: 2 GB = 2000 MB.', 'Divide: 2000 ÷ 500 = 4.'], a: '4 videos' } },
    ] },
    { h: 'Choosing a computer', b: [
      { table: [['', 'Tablet A', 'Tablet B'], ['CPU', '2.0 GHz, 4 cores', '2.8 GHz, 8 cores'], ['Main memory', '4 GB', '8 GB'], ['Storage', '256 GB', '64 GB'], ['Price', '$350', '$520']] },
      { use: 'bins', title: 'Which tablet?', intro: 'Use the table. Choose the better tablet for each person.', d: { bins: ['Tablet A', 'Tablet B'], end: 'More expensive does not mean better for everyone.', items: [
        { t: 'A grandfather who keeps thousands of family photos', b: 0, why: 'He needs storage most.' },
        { t: 'An artist who draws with several large apps open', b: 1, why: 'She needs a faster CPU and more main memory.' },
        { t: 'A pupil with $400 who reads and writes notes', b: 0, why: 'It does the job and fits the budget.' }] } },
    ] },
  ],
  drill: ['data'],
  quick: [
    ['Which part follows the instructions in a program?', ['CPU', 'Main memory', 'Hard disk', 'Motherboard'], 'CPU stands for central processing unit.', ['Memory holds the instructions. The CPU carries them out.', 'A hard disk only keeps the files.', 'The motherboard joins the parts together.']],
    ['Which one loses its data when the power is off?', ['Main memory', 'Hard disk drive', 'USB drive', 'Memory card'], 'Main memory is volatile.', ['It keeps files on magnetic disks without power.', 'It keeps files in chips that need no power.', 'It keeps photos in a camera even when it is off.']],
    ['How many bits are in one byte?', ['8', '10', '100', '1000'], 'Eight bits make one byte.', ['We often count in tens, but a byte has 8 bits.', 'A byte is much smaller than this.', '1000 bytes make about one kilobyte.']],
    ['Which is the largest?', ['1 TB', '1 GB', '900 MB', '500 KB'], '1 TB is 1000 GB.', ['1 GB is about one thousandth of 1 TB.', '900 MB is less than 1 GB.', '500 KB is less than 1 MB.']],
    ['Which storage has no moving parts?', ['Solid-state drive', 'Hard disk drive', 'DVD drive', 'All drives have moving parts'], 'It keeps data in chips.', ['It has disks that spin.', 'It spins the disc.', 'A solid-state drive uses chips, and nothing moves.']],
  ],
  exam: [
    { q: 'State the difference between volatile and non-volatile memory.', s: ['Volatile memory loses its data when the power is off.', 'Non-volatile memory keeps its data without power.'] },
    { q: 'A pupil needs a laptop to carry to school every day. Give **two** reasons to choose a solid-state drive.', s: ['It has no moving parts, so it is harder to damage when carried.', 'It is faster, so the laptop starts quickly. (It is also quiet and uses less power.)'] },
    { q: 'A memory card holds 32 GB. Each photo is 4 MB. Work out how many photos will fit. Use 1 GB = 1000 MB.', s: ['32 × 1000 = 32 000 MB', '32 000 ÷ 4 = 8000 photos'] },
  ],
  terms: [['CPU', 'The part that follows the instructions in programs.'], ['Main memory', 'Memory that holds the programs and data being used now.'], ['Secondary storage', 'Where programs and files are kept when the power is off.'], ['Volatile', 'Loses its data when the power is off.'], ['Non-volatile', 'Keeps its data when the power is off.'], ['Byte', 'A group of eight bits.']],
},
{
  id: 'devices', unit: 0, title: 'Input and output', ref: '1.2',
  intro: 'A computer has no eyes, ears or voice of its own. Devices bring data in and send results out.',
  outcomes: ['Say what input and output devices do.', 'Name common examples and what they are used for.', 'Choose devices for a person and a place.'],
  body: [
    { h: 'In, process, out', b: [
      'An **input device** sends data into a computer. An **output device** gives the results to people. In between, the computer **processes** the data.',
      { table: [['Input device', 'Used to'], ['Keyboard', 'Type text and numbers'], ['Mouse, touchpad', 'Point, click and drag'], ['Microphone', 'Record sound'], ['Camera, scanner', 'Take pictures, or copy pages'], ['Barcode or QR reader', 'Read a code quickly and without typing mistakes'], ['Sensor', 'Measure something, such as temperature or light']] },
      { table: [['Output device', 'Used to'], ['Monitor, projector', 'Show text and pictures'], ['Speaker, headphones', 'Play sound'], ['Printer', 'Put a page on paper'], ['3D printer', 'Make a solid object'], ['Motor, lamp', 'Move or light something']] },
      { use: 'bins', title: 'Karaoke night', intro: 'Sort the devices in the karaoke room.', d: { bins: ['Input', 'Output'], sub: ['data goes in', 'results come out'], end: 'Ask which way the data is moving.', items: [
        { t: 'Microphone', b: 0, why: 'The voice goes in.' }, { t: 'Large screen with the words', b: 1, why: 'The words come out.' }, { t: 'Speakers', b: 1, why: 'The music comes out.' }, { t: 'Remote control used to choose a song', b: 0, why: 'The choice goes in.' }, { t: 'Lights that flash with the beat', b: 1, why: 'The computer controls them.' }] } },
      { key: 'A touch screen is both. It shows a picture, which is output, and it senses your finger, which is input.' },
    ] },
    { h: 'What happens in order', b: [
      { use: 'order', title: 'One note of a song', intro: 'Put the steps in order, from the singer to the listeners.', d: { items: ['The singer sings a note', 'The microphone turns the sound into data', 'The computer adds an echo to the data', 'The speaker turns the data back into sound', 'The room hears the song'], hint: 'Input comes first, then process, then output.', why: 'Input, process, output. You will find these three steps in every computer.' } },
    ] },
    { h: 'Devices for everyone', b: [
      'The best device depends on the **person**, the **place** and the **task**.',
      { use: 'match', title: 'A better fit', intro: 'Match each person to a helpful device.', d: { hint: 'What can the person do easily? What does the place need?', pairs: [['A cook with wet hands who wants to hear a recipe', 'Speaker with voice control', 'It needs no touching at all.'], ['A reader who is blind', 'Braille display', 'It shows text as dots that can be felt.'], ['A librarian who checks in 300 books a day', 'Barcode reader', 'It is faster than typing, with fewer mistakes.'], ['A pupil whose hand shakes', 'Large button switch', 'One big target is easier than a small key.']] } },
      { ex: { q: 'A museum wants visitors of all ages to choose a video. Suggest one input device and one output device, with reasons.', steps: ['Think about who will use it, and where.'], a: 'A touch screen for input, because people can point without learning anything. Headphones for output, so that the room stays quiet.' } },
    ] },
  ],
  quick: [
    ['Which is an input device?', ['Scanner', 'Projector', 'Printer', 'Speaker'], 'It sends a picture of the page into the computer.', ['A projector shows a picture, which is output.', 'A printer puts work on paper, which is output.', 'A speaker plays sound, which is output.']],
    ['Which is an output device?', ['Headphones', 'Keyboard', 'Webcam', 'Mouse'], 'Sound comes out of them.', ['A keyboard sends letters in.', 'A webcam sends pictures in.', 'A mouse sends your movements in.']],
    ['Which device is both input and output?', ['Touch screen', 'Microphone', 'Printer', 'Barcode reader'], 'It senses touch and shows a picture.', ['A microphone only sends sound in.', 'A printer mainly gives output.', 'A barcode reader only sends a code in.']],
    ['Why do shops use barcode readers?', ['They are quick and make few mistakes', 'The price is stored inside the black lines', 'They store the customer\'s payment', 'They work without any light'], 'Typing long numbers is slow and easy to get wrong.', ['The lines hold only a code. The shop\'s computer finds the price.', 'A reader only reads a code. The payment is stored by other systems.', 'Most readers shine their own light, because they need it.']],
    ['What comes between input and output?', ['Process', 'Storage', 'Feedback', 'Output'], 'The computer works on the data.', ['Storage keeps data. It does not change input into output.', 'Feedback comes after the output.', 'Output is the last step. Something must make it first.']],
  ],
  exam: [
    { q: 'A machine at a clinic lets a visitor scan an identity card and then prints a queue number. Name the input device and the output device.', s: ['Input: scanner or barcode reader', 'Output: printer'] },
    { q: 'Suggest **two** input devices that a pupil could use to add a drawing on paper to a project on a computer.', s: ['Scanner', 'Camera'] },
    { q: 'Explain why headphones may be better than speakers in a shared study room.', s: ['Only the person wearing them hears the sound.', 'Other people are not disturbed.'] },
  ],
  terms: [['Input device', 'Hardware that sends data into a computer.'], ['Output device', 'Hardware that gives results from a computer.'], ['Process', 'To work on data, for example by sorting or adding.'], ['Sensor', 'A device that measures something around it.']],
},
{
  id: 'software', unit: 0, title: 'Software', ref: '1.3',
  intro: 'Hardware is what you can touch. Software is the set of programs that tells it what to do. Without software, a computer is a warm box.',
  outcomes: ['Say what an operating system does.', 'Choose an application for a job.', 'Name the parts of a graphical user interface.', 'Explain why files are compressed.'],
  body: [
    { h: 'The operating system', b: [
      'The **operating system** (OS) is the software that runs the computer. Windows, macOS, Android and iOS are examples. It starts first, and every other program depends on it.',
      { ul: ['It shares the CPU and memory among the programs that are open.', 'It keeps files in folders.', 'It works with devices such as the printer and the screen.', 'It checks who you are when you log in.', 'It gives you a way to control the computer.'] },
      { use: 'order', title: 'Good morning, laptop', intro: 'What happens when you switch on? Put the steps in order.', d: { items: ['Press the power button', 'The operating system loads from storage into main memory', 'Log in with your password', 'Open the application you need', 'Open your file and start work'], hint: 'Nothing can open before the operating system is ready.', why: 'Applications cannot run without an operating system to share out the memory and the CPU.' } },
    ] },
    { h: 'Applications', b: [
      '**Application software** helps you to do a job.',
      { use: 'match', title: 'The right tool', intro: 'Match each job to a type of application.', d: { hint: 'Is the job mostly words, numbers, slides, pictures or web pages?', pairs: [['Write a letter to a neighbour', 'Word processor', 'It is made for text and pages.'], ['Add up the money from a cake sale', 'Spreadsheet', 'It calculates for you.'], ['Show ten pictures to an audience', 'Presentation software', 'It shows slides one at a time.'], ['Read the news on a website', 'Web browser', 'It opens web pages.'], ['Brighten a dark photo', 'Image editor', 'It changes pictures.']] } },
      { key: 'Choose the job first, and then the tool. A table of sums in a word processor will not update itself.' },
    ] },
    { h: 'The graphical user interface', b: [
      'A **graphical user interface** (GUI) lets you use pictures and pointing instead of typing commands.',
      { table: [['Part', 'What it is'], ['Window', 'An area of the screen for one program'], ['Icon', 'A small picture that stands for a file, a program or an action'], ['Menu', 'A list of choices'], ['Pointer', 'The arrow that you move with the mouse'], ['Button', 'A place to press to make something happen']] },
      'A GUI is easy to learn, because you can see your choices. It needs more memory than typed commands do.',
    ] },
    { h: 'Smaller files', b: [
      '**File compression** makes a file smaller. A ZIP file can also hold many files in one.',
      { ul: ['Small files take up **less storage**.', 'They are **quicker to send**.', 'They use **less mobile data**.'] },
      { ex: { q: 'A folder of 60 MB is compressed to 24 MB. How much space is saved?', steps: ['Subtract: 60 − 24 = 36.'], a: '36 MB' } },
    ] },
  ],
  quick: [
    ['Which is an operating system?', ['Android', 'Microsoft Word', 'Google Chrome', 'Photoshop'], 'It runs the phone and all of its apps.', ['Word is an application for writing.', 'Chrome is an application for web pages.', 'Photoshop is an application for pictures.']],
    ['Which is a job of the operating system?', ['Managing files in folders', 'Checking the facts in an essay', 'Choosing the best chart for data', 'Making the processor larger'], 'The other jobs belong to applications.', ['That is your job, or a job for another application.', 'A spreadsheet application can suggest a chart.', 'Software cannot change the size of the hardware.']],
    ['What is an icon?', ['A small picture that stands for an app or file', 'The full list of apps on the computer', 'The area where an open app shows its work', 'The arrow that moves with the mouse'], 'You press it to open a file or a program.', ['That is a menu.', 'That is a window.', 'That is the pointer.']],
    ['Which application is best for adding up costs?', ['Spreadsheet', 'Word processor', 'Presentation software', 'Image editor'], 'Its formulas do the sums.', ['It is best for writing.', 'It is best for slides.', 'It is best for pictures.']],
    ['Why compress a file before sending it?', ['It is quicker to send', 'It protects the file with a password', 'It removes any virus in the file', 'It improves the quality of the photos'], 'A smaller file has less data to send.', ['Compressing makes a file smaller. A password is a separate step.', 'A virus can still be inside a compressed file.', 'The quality does not improve.']],
  ],
  exam: [
    { q: 'State **two** functions of an operating system.', s: ['Any two, such as: manages memory; manages files; controls devices; checks users who log in; provides a user interface.'] },
    { q: 'Give **one** benefit of a graphical user interface for a beginner.', s: ['The choices can be seen as icons and menus.', 'So there is no need to remember commands.'] },
    { q: 'A pupil wants to email 30 photos to a teacher. Explain how file compression can help.', s: ['The files become smaller, so they are quicker to send.', 'The photos can be put into one ZIP file.'] },
  ],
  terms: [['Software', 'Programs that tell a computer what to do.'], ['Operating system', 'Software that runs the computer and supports all the other programs.'], ['Application', 'Software that helps a person to do a job.'], ['GUI', 'Graphical user interface: windows, icons, menus and a pointer.'], ['File compression', 'Making a file smaller.']],
},
{
  id: 'connect', unit: 1, title: 'Networks', ref: '2.1',
  intro: 'One computer is useful. Joined to others, it can share a printer, a file, a message or a whole internet.',
  outcomes: ['Say what a network is and why we use one.', 'Compare wired and wireless connections.', 'Tell a LAN from a WAN.', 'Say what common network devices do.'],
  body: [
    { h: 'Why join computers?', b: [
      'A **network** is two or more computers that are connected so that they can share.',
      { use: 'bins', title: 'Good news, bad news', intro: 'A study corner joins its six laptops in a network. Sort what may happen.', d: { bins: ['Advantage', 'Disadvantage'], end: 'Networks help people to share. They must be looked after.', items: [
        { t: 'All six laptops can use one printer', b: 0, why: 'Sharing saves money.' }, { t: 'Pupils can work on the same file', b: 0, why: 'Files can be shared.' }, { t: 'A virus on one laptop may reach the others', b: 1, why: 'Harmful programs can travel through a network.' }, { t: 'If the router breaks, no one can get online', b: 1, why: 'Everyone depends on it.' }, { t: 'Updates can be sent to every laptop at once', b: 0, why: 'It saves time.' }] } },
    ] },
    { h: 'Wired or wireless', b: [
      { table: [['', 'Wired', 'Wireless'], ['Uses', 'Cables', 'Radio waves, such as Wi-Fi'], ['Speed', 'Usually faster and steadier', 'Can slow down with distance and walls'], ['Movement', 'You stay near the cable', 'You can move about'], ['Safety', 'Harder for a stranger to join', 'Needs a strong password']] },
      { use: 'match', title: 'Cable or Wi-Fi?', intro: 'Match each need to a connection.', d: { hint: 'Does the device move? Does it need a steady connection?', pairs: [['A phone carried from room to room', 'Wi-Fi', 'It must be free to move.'], ['A desktop computer that sends huge video files', 'Network cable', 'A cable is fast and steady.'], ['Headphones for a phone in your pocket', 'Bluetooth', 'It works over a few metres and uses little power.']] } },
    ] },
    { h: 'Small and large networks', b: [
      { ul: ['A **local area network** (LAN) covers a small place, such as a home or a school.', 'A **wide area network** (WAN) covers a large area, such as a country or the world. The internet is the largest WAN.'] },
      { table: [['Device', 'What it does'], ['Router', 'Joins a network to another network, such as the internet'], ['Switch', 'Joins devices in one network with cables'], ['Wireless access point', 'Lets devices join a network by Wi-Fi'], ['Modem', 'Changes signals so that they can travel to and from the internet provider'], ['Network interface card', 'The part inside a device that lets it join a network']] },
      { key: 'The box from your internet provider often does three jobs: modem, router and access point in one.' },
    ] },
  ],
  quick: [
    ['What is a network?', ['Computers connected to share data', 'One computer with several screens', 'Any computer that uses electricity from a socket', 'The program used to open web pages'], 'At least two devices are connected.', ['It is still only one computer.', 'A kettle uses electricity, but it is not in a network.', 'That is a web browser.']],
    ['Which network covers one school?', ['LAN', 'WAN', 'The internet', 'A mobile data network'], 'The L stands for local.', ['A WAN covers a large area, such as a country.', 'The internet joins networks all over the world.', 'A phone company runs it across the whole country.']],
    ['Which device joins a home network to the internet?', ['Router', 'Web browser', 'Network cable', 'Web server'], 'It passes data between two networks.', ['A browser is software that shows web pages.', 'A cable carries data, but does not direct it.', 'A web server is far away, and sends you pages.']],
    ['Which is an advantage of a wired connection?', ['It is steady and fast', 'You can move around the room freely', 'It costs nothing to install', 'It can never be attacked'], 'Walls and distance matter less.', ['That is an advantage of Wi-Fi.', 'Cables cost money, and somebody must lay them.', 'A virus can still come through a cable.']],
    ['Which is a risk of joining computers in a network?', ['A virus can spread', 'Each computer loses its own storage', 'Every user must share one password', 'The computers must all be the same brand'], 'Protect every computer on it.', ['Each computer keeps its own storage.', 'Each user can have a different password.', 'Different brands can share a network.']],
  ],
  exam: [
    { q: 'State **two** advantages of connecting the computers in a school office.', s: ['They can share devices, such as a printer.', 'They can share files. (Also: messages, or one internet connection.)'] },
    { q: 'A café gives its customers Wi-Fi. Give **one** reason why Wi-Fi is better than cables here.', s: ['Customers can connect their own phones and laptops from any seat.', 'No cables lie on the floor.'] },
    { q: 'State the difference between a LAN and a WAN.', s: ['A LAN covers a small area, such as one building.', 'A WAN covers a large area, such as several cities or countries.'] },
  ],
  terms: [['Network', 'Two or more computers connected so that they can share.'], ['LAN', 'Local area network: a network in a small area.'], ['WAN', 'Wide area network: a network over a large area.'], ['Router', 'A device that joins one network to another.'], ['Wireless access point', 'A device that lets others join a network by Wi-Fi.']],
},
{
  id: 'online', unit: 1, title: 'The cloud, forms and websites', ref: '2.2',
  intro: 'The cloud is not in the sky. It is other people\'s computers, reached through the internet. It lets a group work together from many places.',
  outcomes: ['Say what cloud computing is, with its benefits and problems.', 'Design a clear web form.', 'Plan a simple website from a template.'],
  body: [
    { h: 'The cloud', b: [
      '**Cloud computing** means using storage or software on computers that belong to a company, through the internet. A shared drive and web email are examples.',
      { use: 'bins', title: 'Keep it in the cloud?', intro: 'Sort these facts about cloud storage.', d: { bins: ['Benefit', 'Problem'], end: 'The cloud is useful. Know its limits, and keep a copy of important work.', items: [
        { t: 'You can open your files on any device', b: 0, why: 'They are not tied to one computer.' }, { t: 'You cannot reach your files without internet access', b: 1, why: 'Everything travels through the internet.' }, { t: 'Several people can edit one file', b: 0, why: 'There is only one version.' }, { t: 'If your laptop breaks, the files are still there', b: 0, why: 'They are kept somewhere else.' }, { t: 'Someone who learns your password can read your files', b: 1, why: 'Use a strong password and a second check.' }] } },
    ] },
    { h: 'Web forms', b: [
      'A **web form** collects answers from many people and puts them into one table. A good form is short, clear and asks only for what is needed.',
      { table: [['Question type', 'Use it for'], ['Short answer', 'A name or a number'], ['Paragraph', 'A longer comment'], ['Multiple choice', 'One choice from a list'], ['Tick boxes', 'Any number of choices from a list'], ['Date', 'A day, picked from a calendar']] },
      { use: 'form', title: 'Who is coming to the beach?', intro: 'You are planning a beach clean-up. Choose the best type for each question. One of the questions should not be there at all.', d: { rows: [
        ['What is your first name?', 'Short answer', 'A few letters are enough.'],
        ['Which **one** session will you join: morning or afternoon?', 'Multiple choice', 'Each person picks one.'],
        ['Which of these can you bring: gloves, tongs, a bucket?', 'Tick boxes', 'Someone may bring all three.'],
        ['What is your identity card number?', 'Leave it out', 'You do not need it to clean a beach. Never collect what you do not need.'],
        ['Is there anything we should know to help you take part?', 'Paragraph', 'The answer may need a few sentences.']],
        nudge: { 'Short answer': 'The answer is only a word or two.', 'Multiple choice': 'Each person must choose exactly one.', 'Tick boxes': 'Could a person choose more than one?', 'Leave it out': 'Is this really needed for a beach clean-up?', Paragraph: 'Leave enough room for a longer answer.' }, why: 'The answers will arrive in a neat table, and you have kept people\'s private details out of it.' } },
      { key: 'In Singapore, organisations must have a good reason to collect personal data, and must protect it. Good habits start with your own forms.' },
    ] },
    { h: 'A simple website', b: [
      'A **template** is a ready-made design. You add your own words and pictures.',
      { use: 'order', title: 'Build it in order', intro: 'Your group wants a website about the clean-up. Put the steps in order.', d: { items: ['Decide who the website is for and what they need to know', 'Sketch the pages and the menu on paper', 'Choose a template that suits the plan', 'Add the words, pictures and links', 'Ask someone to test it on a phone', 'Publish it'], hint: 'Think before you build, and test before you publish.', why: 'Once you know what people need, choosing a template is easy.' } },
      { ul: ['Use short headings and short paragraphs.', 'Use pictures that you made, or that you have permission to use.', 'Check that every link works.', 'Do not show faces or names without permission.'] },
    ] },
  ],
  quick: [
    ['What is cloud storage?', ['Storage reached through the internet', 'Storage that works only on phones', 'Storage in the memory of your browser', 'Storage kept in satellites above the clouds'], 'The files are on a company\'s computers.', ['Any device with a connection can use it.', 'The files are on servers, not in your browser.', 'The files are in buildings on the ground.']],
    ['What do you need in order to open a file that is only in the cloud?', ['An internet connection', 'Enough free space on a USB drive', 'The same computer that saved the file', 'The owner to be online too'], 'The file must travel to your device.', ['A USB drive is not part of the cloud.', 'Any device will do, if you can sign in.', 'The file is on a server, so the owner can be asleep.']],
    ['Which question type lets people choose several answers?', ['Tick boxes', 'Radio buttons', 'Drop-down list', 'Short answer'], 'Each box can be ticked or left empty.', ['Radio buttons allow only one answer.', 'A normal drop-down list allows only one answer.', 'People type their own answer here.']],
    ['What is a website template?', ['A ready-made design', 'A finished website that belongs to you', 'The address of a website', 'A program that checks for viruses'], 'You add your own content to it.', ['You still have to add your own words and pictures.', 'That is a URL.', 'That is anti-malware software.']],
    ['Which detail should a sign-up form for a picnic not ask for?', ['Identity card number', 'Food that you cannot eat', 'Which session you will join', 'Name to call you by'], 'It is not needed for a picnic.', ['The organisers need this to keep people safe.', 'The organisers need this to plan.', 'A name is enough to greet you.']],
  ],
  exam: [
    { q: 'State **one** benefit and **one** problem of keeping schoolwork in the cloud.', s: ['Benefit, such as: it can be opened from any device, or shared with others.', 'Problem, such as: it needs an internet connection, or an account may be broken into.'] },
    { q: 'A class wants to know which **one** of five films to watch. Name a suitable question type for a web form, and give a reason.', s: ['Multiple choice', 'Each pupil can choose only one film.'] },
    { q: 'Give **two** things to check before publishing a class website.', s: ['Any two, such as: links work; words are spelled correctly; it can be read on a phone; there is permission for the pictures.'] },
  ],
  terms: [['Cloud computing', 'Using storage or software on other computers through the internet.'], ['Web form', 'A page that collects answers from people.'], ['Template', 'A ready-made design that you fill with your own content.'], ['Publish', 'To put something online so that others can see it.'], ['Personal data', 'Facts that can show who a person is.']],
},
{
  id: 'newtech', unit: 2, title: 'New technology', ref: '3.1',
  intro: 'New tools can help people, and they can cause problems too. A wise user asks both questions before deciding.',
  outcomes: ['Describe generative AI, autonomous machines, and virtual and mixed reality.', 'Give a benefit and a problem of each.', 'Think about who is helped and who may be left out.'],
  body: [
    { h: 'Three technologies', b: [
      { table: [['Technology', 'What it is', 'Example'], ['Generative AI', 'Makes new text, pictures or sound from what you ask', 'A chatbot that drafts a story'], ['Autonomous machine', 'Senses the world and acts without a person controlling each step', 'A bus with no driver'], ['Virtual reality (VR)', 'Puts you in a place made by a computer', 'Practising a fire rescue with a headset'], ['Mixed reality (MR)', 'Adds computer objects to the real world around you', 'Seeing a new sofa in your own room']] },
      { use: 'match', title: 'Name the technology', intro: 'Match each story to the technology.', d: { hint: 'Does it make something, move by itself, or change what you see?', pairs: [['A pilot trains for a storm without leaving the ground', 'Virtual reality', 'Everything the pilot sees is made by a computer.'], ['A mechanic sees arrows floating over a real engine', 'Mixed reality', 'Computer pictures are added to the real engine.'], ['A robot cleans a station floor and steers around people', 'Autonomous machine', 'It senses and decides for itself.'], ['A program writes a birthday rhyme for Aunty Mei', 'Generative AI', 'It makes new text.']] } },
    ] },
    { h: 'Using generative AI well', b: [
      'Generative AI predicts what is likely to come next. It does not check whether something is true. It can sound very sure and still be **wrong**.',
      { use: 'bins', title: 'Wise or unwise?', intro: 'Sort these ways to use a chatbot.', d: { bins: ['Wise', 'Unwise'], end: 'You are responsible for what you hand in and what you share.', items: [
        { t: 'Ask for five ideas, then choose one and make it your own', b: 0, why: 'You do the thinking.' }, { t: 'Copy the answer and say that you wrote it', b: 1, why: 'It is not honest, and you learn nothing.' }, { t: 'Check a surprising fact in a book or on a trusted website', b: 0, why: 'AI can be wrong.' }, { t: 'Type in a friend\'s secret to ask for advice', b: 1, why: 'Private details should not be shared.' }, { t: 'Tell your teacher which parts AI helped with', b: 0, why: 'It is honest and clear.' }] } },
    ] },
    { h: 'Helped, or left out?', b: [
      { table: [['Area of life', 'It can help', 'It can cause problems'], ['Work', 'Machines do dangerous or boring jobs', 'Some workers must learn new jobs'], ['Talking to others', 'Families far apart can meet by video', 'People may spend less time face to face'], ['Health', 'Watches can warn of heart problems', 'Too much screen time harms sleep'], ['Learning', 'Lessons can be watched again', 'Not every home has a good device']] },
      { ex: { q: 'A town plans buses without drivers. Give one benefit and one problem.', steps: ['Think about passengers, workers and safety.'], a: 'Benefit: buses could run late at night, when few drivers are available. Problem: a driver helps a person in a wheelchair to board, and someone must still do that.' } },
      { key: 'Ask three questions about any new technology. Who does it help? Who might it hurt or leave out? What could we do about that?' },
    ] },
  ],
  quick: [
    ['Which technology can write a new poem when asked?', ['Generative AI', 'Virtual reality', 'Voice recognition', 'Augmented reality'], 'It generates new text.', ['It shows a computer-made world.', 'It turns speech into words, but it does not make up a poem.', 'It adds computer pictures to what you see.']],
    ['What makes a machine autonomous?', ['It acts without step-by-step control', 'It is controlled from far away by a person', 'It is connected to the internet', 'It has a screen and can talk'], 'It senses, decides and acts.', ['Then a person still controls it.', 'Many devices are online but do not act by themselves.', 'A screen and a voice do not mean that it decides.']],
    ['What does mixed reality do?', ['Adds computer objects to the real world', 'Replaces the real world with a computer one', 'Records the real world as a video', 'Joins two videos into a single film'], 'Hiding the real world completely is virtual reality.', ['That is virtual reality.', 'That is filming.', 'That is video editing.']],
    ['Why must you check what a chatbot tells you?', ['It can be wrong and still sound sure', 'It gives facts only if you pay for it', 'It copies every answer from one website', 'It always says when it is guessing'], 'It predicts words, not truth.', ['Paying does not make every answer true.', 'It makes new text from patterns in many texts.', 'It often gives no warning when it is wrong.']],
    ['Which is a problem that technology can cause?', ['Some people lose the jobs they had', 'Robots can do dangerous work', 'Families can see each other online', 'Lessons can be watched again'], 'They may need help to learn new skills.', ['That is a benefit, because people stay safe.', 'That is a benefit for families.', 'That is a benefit for learners.']],
  ],
  exam: [
    { q: 'Give **one** way virtual reality can help a trainee nurse.', s: ['The nurse can practise a difficult task many times.', 'No real patient can be harmed.'] },
    { q: 'A pupil uses a chatbot to help with a history project. Give **two** pieces of advice.', s: ['Check the facts with a trusted source.', 'Say where AI was used, and write in your own words. (Also: do not type in private details.)'] },
    { q: 'Describe **one** benefit and **one** problem of robots that serve food in a restaurant.', s: ['Benefit, such as: staff do less heavy carrying and can spend more time with customers.', 'Problem, such as: fewer jobs for people, or a robot cannot help a customer who has a special need.'] },
  ],
  terms: [['Generative AI', 'Software that makes new text, pictures or sound.'], ['Autonomous machine', 'A machine that senses and acts without a person controlling each step.'], ['Virtual reality', 'A world made by a computer that surrounds the user.'], ['Mixed reality', 'Computer objects added to the real world.']],
},
{
  id: 'care', unit: 2, title: 'Safe and responsible', ref: '3.2',
  intro: 'Most people online are kind. A few are not. A calm person who stops and checks is very hard to trick.',
  outcomes: ['Recognise scams and harmful software.', 'Protect accounts and files.', 'Respect copyright.', 'Read a privacy policy for the important parts.'],
  body: [
    { h: 'Scams', b: [
      'A **scam** is a trick to get your money or your personal data. Scammers often use a prize, a threat or a hurry, so that you act before you think.',
      { use: 'bins', title: 'You have won!', intro: 'A message arrives: "Congratulations! You have won free bubble tea for a year. Pay $1 for delivery in the next 10 minutes at bubble-prize-sg.example". Sort the clues.', d: { bins: ['Warning sign', 'Not a clue'], end: 'You cannot win a contest that you did not enter.', items: [
        { t: 'You never entered a contest', b: 0, why: 'This is the strongest sign.' }, { t: 'You have only 10 minutes', b: 0, why: 'A hurry stops people from thinking.' }, { t: 'It asks for your card details to pay $1', b: 0, why: 'They want the card, not the dollar.' }, { t: 'The web address is not the shop\'s own', b: 0, why: 'Always look at the address.' }, { t: 'The message arrived in the afternoon', b: 1, why: 'The time tells you nothing.' }] } },
      { key: 'Stop. Check. Tell. In Singapore, you can call the ScamShield Helpline on 1799 if you are not sure.' },
    ] },
    { h: 'Harmful software', b: [
      '**Malware** is software made to do harm.',
      { table: [['Malware', 'What it does'], ['Virus', 'Copies itself when an infected file is opened'], ['Worm', 'Spreads through a network by itself'], ['Trojan horse', 'Pretends to be something useful'], ['Spyware', 'Secretly watches what you do'], ['Ransomware', 'Locks your files and asks for money']] },
      { use: 'match', title: 'What is it?', intro: 'Match each story to the malware.', d: { hint: 'Does it hide, lock, watch or spread?', pairs: [['A free game also lets a stranger into the computer', 'Trojan horse', 'It pretends to be a game.'], ['Every file is locked, and a note asks for $500', 'Ransomware', 'It holds the files for ransom.'], ['A hidden program records every key you press', 'Spyware', 'It watches in secret.'], ['It moves from laptop to laptop with no one opening a file', 'Worm', 'It spreads by itself.']] } },
      { ul: ['Use a **strong password** that is long and different for each account.', 'Turn on **two-factor authentication**, which asks for a second proof.', 'Keep **anti-malware** software and the operating system up to date.', 'Use a **firewall**, which blocks unwanted network traffic.', 'Keep a **backup**: a second copy, in a different place.'] },
      { ex: { q: 'Which password is strongest: kaya2013, Password1! or otter-lamp-noodle-river-7?', steps: ['The first has a name and a year, which are easy to guess.', 'The second is one of the first that attackers try.', 'The third is long, and its words have nothing to do with one another.'], a: 'otter-lamp-noodle-river-7. Now that it is printed here, nobody should use it.' } },
    ] },
    { h: 'Other people\'s work and your own data', b: [
      '**Copyright** protects the person who made a song, a photo, a story or a program. It begins when the work is made. You usually need **permission** to copy or share it.',
      { use: 'bins', title: 'May I use it?', intro: 'You are making a poster. Sort these pictures.', d: { bins: ['Fine to use', 'Ask first, or choose another'], end: 'Being on the internet does not make a picture free.', items: [
        { t: 'A photo that you took of a tree', b: 0, why: 'It is your own work.' }, { t: 'A cartoon character from a film', b: 1, why: 'The film company owns it.' }, { t: 'A picture with a licence that lets anyone use it, if they name the artist', b: 0, why: 'Remember to name the artist.' }, { t: 'A photo from a stranger\'s social media page', b: 1, why: 'The stranger owns it.' }] } },
      'A **privacy policy** tells you what an app does with your data. Look for four things: **what** it collects, **why**, **who** it is shared with, and **how** you can delete it.',
    ] },
  ],
  quick: [
    ['A message says that your account will close in five minutes. What should you do first?', ['Stop, and check in another way', 'Use the link, but check the logo first', 'Reply to ask if it is real', 'Log in quickly, then change your password'], 'A hurry is a warning sign.', ['A logo is easy to copy, and so the link is not safe.', 'You would be asking the scammer.', 'The scammer would get your password at once.']],
    ['Which malware asks for money to unlock files?', ['Ransomware', 'Spyware', 'Worm', 'Virus'], 'It holds the files for ransom.', ['Spyware secretly watches what you do.', 'A worm spreads by itself across a network.', 'A virus spreads through files that people open.']],
    ['What is a backup?', ['A second copy kept in another place', 'A file moved from one folder to another', 'A copy of a file saved in the same folder', 'A program that finds and removes a virus'], 'It lets you recover if the first copy is lost.', ['Then there is still only one copy.', 'If the device breaks, both copies are lost.', 'That is anti-malware software.']],
    ['Who usually owns the copyright of a new photo?', ['The person who took it', 'The first person to post it online', 'The person who appears in it', 'Nobody, unless it is registered'], 'It belongs to its maker from the start.', ['Posting a photo does not make you its owner.', 'The person has a right to privacy, but the photographer usually owns the copyright.', 'Copyright does not need to be registered.']],
    ['What does two-factor authentication ask for?', ['A second proof of who you are', 'A longer password with symbols', 'The same password typed twice', 'The email address you signed up with'], 'A code on your phone is one example.', ['A stronger password is still only one proof.', 'Two copies of one password are still one proof.', 'Other people may know your address, so it proves nothing.']],
  ],
  exam: [
    { q: 'State **two** warning signs that a message may be a scam.', s: ['Any two, such as: it asks for personal or bank details; it says to hurry; it offers a prize for nothing; the web address looks strange.'] },
    { q: 'Give **two** ways to protect a computer from malware.', s: ['Any two, such as: use anti-malware software; keep software up to date; do not open unknown files; use a firewall.'] },
    { q: 'A pupil wants to use a song in a video for the public. Explain what the pupil should do.', s: ['The song is protected by copyright.', 'Ask the owner for permission, or use music with a licence that allows it.'] },
  ],
  terms: [['Scam', 'A trick to get money or personal data.'], ['Malware', 'Software made to do harm.'], ['Backup', 'A second copy of data, kept in a different place.'], ['Copyright', 'The right of a maker to decide how a work is used.'], ['Privacy policy', 'A page that says what is done with your data.'], ['Two-factor authentication', 'Asking for a second proof of who you are.']],
},
{
  id: 'text', unit: 3, title: 'Words on a page', ref: '4.1',
  intro: 'Spaces and the Enter key can push words into place, but the page falls apart at the first change. Indents and tab stops keep everything where it belongs.',
  outcomes: ['Use find and replace.', 'Paste with or without formatting.', 'Set left, first-line and hanging indents.', 'Line up text with tab stops.'],
  body: [
    { h: 'Changing text quickly', b: [
      '**Find and replace** changes a word everywhere in one go. Check each change, because a short word can hide inside a longer one.',
      { ex: { q: 'You replace every "ant" with "bee" in a story. What happens to the word "plant"?', steps: ['"plant" contains "ant".', 'The last three letters are replaced.'], a: 'It becomes "plbee". Choose the option for whole words only, or check each match.' } },
      { table: [['Paste option', 'What you get'], ['Keep the source formatting', 'The words look as they did in the old place'], ['Text only', 'The words take the style of the new page']] },
      'A **soft line break** (Shift + Enter) starts a new line in the **same paragraph**. It is useful for an address, where the lines belong together.',
    ] },
    { h: 'Indents and tab stops', b: [
      { table: [['Setting', 'What it does', 'Used for'], ['Left indent', 'Moves the whole paragraph to the right', 'A quotation'], ['First-line indent', 'Moves only the first line', 'A story'], ['Hanging indent', 'Moves every line **except** the first', 'Numbered steps'], ['Tab stop', 'Marks where the text goes after you press Tab', 'Two neat columns']] },
      { use: 'doc', title: 'Nenek\'s recipe card', intro: 'Nenek is Malay for grandmother. Her recipe for bubur kacang hijau, a sweet green bean porridge, was typed in a hurry. Press a paragraph to select it, and use the controls.', d: { title: 'Bubur kacang hijau', paras: [
        { t: 'Bubur kacang hijau', big: true },
        { t: 'My mother made this whenever it rained. We sat on the kitchen floor, and nobody was allowed to talk until the first bowl was finished.' },
        { t: 'Green beans\t200 g' },
        { t: 'Coconut milk\t250 ml' },
        { t: 'Palm sugar\t100 g' },
        { t: '1. Boil the beans in plenty of water until they are soft and beginning to open.' },
        { t: '2. Add the sugar and a knotted pandan leaf. Stir in the coconut milk at the end.' }], goals: [
        { q: 'The second paragraph tells a story. Give it a **first-line indent** of 2.', test: (S) => S[1].first === 2 && S[1].left === 0, why: 'Only the first line moved. It shows the reader where a paragraph begins.', hint: 'Select the paragraph that begins "My mother". Press + beside First line until it shows 2.' },
        { q: 'The amounts are hard to compare. Give all **three ingredients** a tab stop at **10**.', test: (S) => [2, 3, 4].every((i) => S[i].tab === 10), why: 'The amounts now start at the same place. They will stay there if an ingredient changes.', hint: 'Select each ingredient in turn, and raise its Tab stop to 10.' },
        { q: 'Make each **numbered step** hang: a left indent of **2**, with the first line at **−2**.', test: (S) => [5, 6].every((i) => S[i].left === 2 && S[i].first === -2), why: 'The number stands out on the left, so a cook with busy hands can find the next step.', hint: 'Select step 1. Set Left indent to 2 and First line to −2. Then do the same for step 2.' }], end: 'Try a longer ingredient. The columns do not break.' } },
      { key: 'If you are pressing the space bar again and again, there is a better tool.' },
    ] },
  ],
  quick: [
    ['Which tool changes a name everywhere in a long story?', ['Find and replace', 'Spelling check', 'Format painter', 'Word count'], 'It finds every match for you.', ['It finds words that are not in its dictionary, not every use of a name.', 'It copies the style of text, not the words.', 'It only counts the words.']],
    ['What does a hanging indent do?', ['Moves every line except the first', 'Moves only the first line to the right', 'Moves the whole paragraph to the right', 'Adds a space above the paragraph'], 'The first line hangs out on the left.', ['That is a first line indent.', 'That is a left indent.', 'That is paragraph spacing.']],
    ['Which paste option takes the style of the new page?', ['Text only', 'Keep the source formatting', 'Paste as a picture', 'Paste as a link'], 'The old fonts and colours are left behind.', ['This keeps the old fonts and colours.', 'This makes a picture, and you cannot edit the words.', 'This joins it to the first file. It is not about the style.']],
    ['What is the best way to line up a column of prices?', ['Use a tab stop', 'Press the space bar until they line up', 'Centre every line', 'Use a smaller font'], 'Spaces go wrong when the words change.', ['It looks right until the words or the font change.', 'Prices of different lengths will not line up.', 'Smaller numbers are still not lined up.']],
    ['What does Shift + Enter do?', ['Starts a new line in the same paragraph', 'Starts a new paragraph with a space above', 'Starts a new page in the same document', 'Joins this line to the line above it'], 'It is called a soft line break.', ['That is Enter alone.', 'That is Ctrl + Enter.', 'That is Backspace at the start of the line.']],
  ],
  exam: [
    { q: 'A pupil copies text from a website into a report, and it arrives in large purple letters. Explain how to avoid this.', s: ['Use the paste option that keeps the text only.', 'The text then takes the formatting of the report.'] },
    { q: 'State the difference between a first-line indent and a hanging indent.', s: ['A first-line indent moves only the first line.', 'A hanging indent moves all the lines except the first.'] },
    { q: 'Explain why tab stops are better than spaces for a list of names and phone numbers.', s: ['Tab stops line up every number at the same place.', 'The columns stay in line when a name is changed.'] },
  ],
  terms: [['Find and replace', 'A tool that finds text and changes it to something else.'], ['Indent', 'The space between a paragraph and the margin.'], ['Hanging indent', 'An indent on every line except the first.'], ['Tab stop', 'A place on the line where text goes after the Tab key is pressed.'], ['Soft line break', 'A new line that stays in the same paragraph.']],
},
{
  id: 'pages', unit: 3, title: 'Longer documents', ref: '4.2',
  intro: 'A booklet has many pages, and each one must help the reader. Breaks, columns, headers and page numbers do the work for you.',
  outcomes: ['Use page breaks and section breaks.', 'Set text in columns.', 'Add headers, footers and page numbers.', 'Mix portrait and landscape pages.'],
  body: [
    { h: 'Breaks', b: [
      { table: [['Break', 'What it does', 'Use it when'], ['Page break', 'Starts a new page', 'A new part should begin at the top of a page'], ['Section break', 'Starts a part with its own page settings', 'One page must be landscape, or the numbers must start again']] },
      { key: 'Do not press Enter again and again to reach the next page. Add one line later, and everything slips.' },
    ] },
    { h: 'Headers, footers and columns', b: [
      { ul: ['A **header** repeats at the top of each page, and a **footer** at the bottom.', '**Page numbers** count by themselves. You can choose the number they start from.', '**Columns** help readers when lines are short, such as lists of names.', '**Portrait** pages are tall. **Landscape** pages are wide, which suits maps and wide tables.'] },
      { use: 'doc', title: 'The Racial Harmony Day booklet', intro: 'The booklet will be printed tonight. Press a paragraph to select it, and use the controls.', d: { title: 'Racial Harmony Day', paras: [
        { t: 'Racial Harmony Day', big: true },
        { t: 'Welcome to our school. Come hungry, and come curious.' },
        { t: 'Performances', big: true },
        { t: 'Dikir barat, a lion dance, bharatanatyam and a branyo by our Eurasian friends.' },
        { t: 'Thank you to our helpers: Aisyah, Ben, Chitra, Damian, Elise' },
        { t: 'Farid, Grace, Hema, Irfan, Jia Xin and Kavya' },
        { t: 'Map of the stalls', big: true }], goals: [
        { q: '"Performances" should begin at the top of a **new page**.', test: (S) => S[2].brk === 'page', why: 'The heading now stays at the top, even if the welcome message grows.', hint: 'Select the heading "Performances", and press Page break before.' },
        { q: 'Set the two paragraphs of **helpers** in **two columns**.', test: (S) => S[4].cols === 2 && S[5].cols === 2 && S[3].cols === 1, why: 'Short items fit well in columns, and you save paper.', hint: 'Select the paragraph that begins "Thank you", and press Two columns. Do the same for the next paragraph.' },
        { q: 'The map is very wide. Put it on a **landscape** page.', test: (S) => S[6].brk === 'section' && S[6].wide && !S[2].wide, why: 'The section break lets one page be landscape while the others stay portrait.', hint: 'Select "Map of the stalls", and press Section break before, landscape.' },
        { q: 'Add a **header**, and **page numbers** that start from **1**.', test: (S) => !!S.head && S.num === 1, why: 'A dropped booklet can now be put back in order.', hint: 'Press Header. Then press + beside "Page numbers from" once.' }], end: 'What would you put on the back page?' } },
    ] },
    { h: 'Choose the right tool', b: [
      { use: 'match', title: 'What would you use?', intro: 'Match each need to a feature.', d: { hint: 'Should it repeat, start again, or sit side by side?', pairs: [['The school name at the top of every page', 'Header', 'It repeats by itself.'], ['A new chapter on a new page', 'Page break', 'It stays put when the text changes.'], ['One wide timetable in a tall report', 'Section break', 'That part can be landscape.'], ['A newsletter with short lines, side by side', 'Columns', 'Short lines are easy to read.']] } },
    ] },
  ],
  quick: [
    ['Which break lets one page be landscape in a portrait document?', ['Section break', 'Page break', 'Column break', 'Line break'], 'A section has its own page settings.', ['A page break starts a new page, but the page settings stay the same.', 'A column break moves the text to the next column.', 'A line break only starts a new line.']],
    ['Where is a footer?', ['At the bottom of each page', 'At the top of each page', 'On the first page only', 'Between two columns'], 'The foot is at the bottom.', ['That is the header.', 'A footer normally repeats on every page.', 'That space is called the gutter.']],
    ['Why use automatic page numbers?', ['They change when pages are added', 'They stop pages from being deleted', 'They keep each picture on its own page', 'They are the only way to number pages'], 'You never have to renumber by hand.', ['They only count the pages. They do not protect them.', 'Page numbers do not move pictures.', 'You can type them by hand, but they will be wrong when pages change.']],
    ['Which page is wider than it is tall?', ['Landscape', 'Portrait', 'Mirrored', 'Double-sided'], 'Think of a wide view of hills.', ['Portrait is taller than it is wide.', 'Mirrored is about the margins of facing pages.', 'Double-sided is about printing on both sides.']],
    ['What is wrong with pressing Enter many times to start a new page?', ['The layout breaks when text changes', 'The document can no longer be printed', 'The blank lines are removed when you save', 'The header disappears from the new page'], 'A page break always works.', ['It still prints, but the pages may be in the wrong places.', 'The blank lines stay, and that is the problem.', 'The header stays on every page.']],
  ],
  exam: [
    { q: 'Explain why a page break is better than several empty lines.', s: ['A page break always starts a new page.', 'Empty lines move when text is added or removed, so the layout goes wrong.'] },
    { q: 'A report has a cover page that should not be counted. The next page should be numbered 1. Name the features needed.', s: ['A section break after the cover.', 'Page numbers set to start from 1 in the second section.'] },
    { q: 'Give **one** kind of content that suits a landscape page, with a reason.', s: ['Such as a wide table, a map or a timeline.', 'It needs more width than height.'] },
  ],
  terms: [['Page break', 'A mark that starts a new page.'], ['Section break', 'A mark that starts a part with its own page settings.'], ['Header', 'Text that repeats at the top of each page.'], ['Footer', 'Text that repeats at the bottom of each page.'], ['Landscape', 'A page that is wider than it is tall.']],
},
{
  id: 'layout', unit: 3, title: 'Pictures in documents', ref: '4.3',
  intro: 'A picture can stop someone in the street. A flyer has about three seconds to do its work, so every part must earn its place.',
  outcomes: ['Resize, crop, rotate and flip a picture.', 'Choose how text wraps around a picture.', 'Use text boxes, borders and charts from a spreadsheet.'],
  body: [
    { h: 'Working with pictures', b: [
      { table: [['Tool', 'What it does'], ['Resize', 'Makes it larger or smaller. Drag a **corner** to keep its shape'], ['Crop', 'Cuts away the edges that you do not need'], ['Rotate', 'Turns it'], ['Flip', 'Shows it as in a mirror'], ['Wrap text', 'Decides how the words flow around it'], ['Border', 'Draws a line around it, or around the page']] },
      { use: 'match', title: 'Have you seen Biscuit?', intro: 'Biscuit, a ginger cat with one white paw, is missing. You are making a flyer. Match each problem to a tool.', d: { hint: 'Which tool changes only the thing that is wrong?', pairs: [['The photo shows a whole sofa, with a small cat at one end', 'Crop', 'Now Biscuit fills the picture.'], ['The photo is lying on its side', 'Rotate', 'Turn it by 90 degrees.'], ['The photo covers the words', 'Wrap text', 'The words can flow around the photo.'], ['The photo is too small to see from the lift', 'Resize', 'Drag a corner so that it is not stretched.']] } },
      { key: 'Do not flip the photo of a missing pet. The white paw would be on the wrong side.' },
    ] },
    { h: 'Text boxes', b: [
      'A **text box** holds words that you can place anywhere on the page. When two text boxes are **linked**, words that do not fit in the first flow into the second. It is useful for a newsletter.',
      { use: 'bins', title: 'Three seconds', intro: 'Someone is walking past. What must be large, and what can be small or left out?', d: { bins: ['Large', 'Small', 'Leave out'], end: 'Design is deciding what matters most.', items: [
        { t: 'MISSING CAT', b: 0, why: 'It tells people at once what the flyer is about.' }, { t: 'A clear photo of Biscuit', b: 0, why: 'People recognise a picture faster than words.' }, { t: 'A phone number to call', b: 0, why: 'Without it, no one can help. Ask an adult before you print a number.' }, { t: '"She answers to the sound of a biscuit tin"', b: 1, why: 'It helps those who stop to read.' }, { t: 'Your full name and flat number', b: 2, why: 'Strangers do not need to know where you live.' }] } },
    ] },
    { h: 'A chart in a document', b: [
      'You can copy a **chart** from a spreadsheet into a document.',
      { table: [['Way to paste', 'When the spreadsheet changes'], ['Linked', 'The chart in the document can be updated'], ['As a picture', 'The chart stays as it was']] },
      { ex: { q: 'A monthly report uses the same chart each month with new numbers. Should the chart be linked or pasted as a picture?', steps: ['The numbers will change.', 'A linked chart can follow them.'], a: 'Linked. For a final copy that must never change, a picture is safer.' } },
      { use: 'order', title: 'Make the flyer', intro: 'Put the steps in order.', d: { items: ['Write down the few facts that people need', 'Sketch where the picture and words will go', 'Add the photo, then crop and resize it', 'Add the text boxes', 'Ask a friend to look for three seconds and say what they remember', 'Fix what they missed, then print'], hint: 'Facts first, then a plan. Test it before you print.', why: 'If your friend remembers the cat and the number, the flyer works.' } },
    ] },
  ],
  quick: [
    ['Which tool removes the edges of a picture?', ['Crop', 'Compress', 'Rotate', 'Resize'], 'It cuts away what you do not need.', ['Compress makes the file smaller.', 'Rotate turns the picture.', 'Resize changes the size of the whole picture.']],
    ['How do you keep the shape of a picture when you resize it?', ['Drag a corner', 'Drag the handle on one side', 'Drag the top, then the bottom', 'Rotate it first'], 'Dragging a side stretches the picture.', ['This stretches the picture.', 'It is very hard to stretch both by the same amount.', 'Turning it does not stop it from stretching.']],
    ['What does text wrapping control?', ['How words flow around a picture', 'How words are split between two pages', 'How large the picture is on the page', 'How much space is between the lines'], 'Words can go beside, above or behind it.', ['That is done with page breaks.', 'You change that by resizing the picture.', 'That is line spacing.']],
    ['What happens when two text boxes are linked?', ['Extra words flow into the second box', 'Both boxes always show the same words', 'Both boxes are kept the same size', 'A click on one box opens the other'], 'The text continues.', ['The words continue. They are not copied.', 'You can give each box its own size.', 'That is a hyperlink.']],
    ['Which chart in a document can follow changes in the spreadsheet?', ['A linked chart', 'A chart pasted as a picture', 'A screenshot of the chart', 'Any chart, because they all update'], 'It stays connected to its data.', ['A picture never changes by itself.', 'A screenshot is only a picture.', 'Only a linked chart updates.']],
  ],
  exam: [
    { q: 'A pupil drags the side of a photo, and a face becomes very wide. Explain the mistake and how to avoid it.', s: ['Dragging the side changes the width but not the height.', 'Drag a corner to keep the shape.'] },
    { q: 'Give **two** features that make a poster easy to read from far away.', s: ['Any two, such as: large text; few words; strong contrast between text and background; one clear picture.'] },
    { q: 'State **one** advantage of linking a chart instead of pasting it as a picture.', s: ['The chart can be updated when the numbers in the spreadsheet change.'] },
  ],
  terms: [['Crop', 'To cut away the edges of a picture.'], ['Text wrapping', 'How words flow around a picture.'], ['Text box', 'A box of words that can be placed anywhere on a page.'], ['Linked chart', 'A chart that can be updated from its spreadsheet.']],
},
{
  id: 'lists', unit: 4, title: 'Tidy lists', ref: '5.1, 5.5, 5.6',
  intro: 'A spreadsheet keeps facts in rows and columns. Once they are tidy, you can sort them, filter them and spot problems in a second.',
  outcomes: ['Format cells for money, dates and percentages.', 'Highlight cells with a rule.', 'Sort and filter to find answers.', 'Set validation to stop wrong entries.'],
  body: [
    { h: 'Cells and formats', b: [
      'Each box in a spreadsheet is a **cell**. Its name is its column letter and row number, such as `B3`.',
      { table: [['You type', 'Format', 'It shows'], ['4.5', 'Currency', '$4.50'], ['0.25', 'Percentage', '25%'], ['3/7/2027', 'Date', '3 July 2027'], ['A long name', 'Wrap text', 'The name on two lines in one cell']] },
      'A format changes how the value **looks**. The value stays the same.',
    ] },
    { h: 'Highlight with a rule', b: [
      '**Conditional formatting** colours the cells that match a rule.',
      { use: 'rule', title: 'The board game shelf', intro: 'Neighbours borrow games from a shelf at the community club. The numbers show how many days each game has been out.', d: { label: 'the days', items: [['Chess', 3], ['Congkak', 16], ['Carrom', 14], ['Mahjong', 21], ['Snakes', 7], ['Puzzle', 1]], goals: [
        { q: 'Games may be kept for 14 days. Highlight the games that are out for **more than 14 days**.', want: (v) => v > 14, extra: [14, 15], why: 'Two games are late. Carrom, at exactly 14 days, is not late.', hint: 'Choose "greater than" and type 14.' },
        { q: 'Now highlight the games that went out in the last week: **less than 7 days**.', want: (v) => v < 7, extra: [6, 7], why: 'Chess and Puzzle have just gone out. Snakes, at exactly 7, is not included.', hint: 'Choose "less than" and type 7.' }] } },
    ] },
    { h: 'Sort and filter', b: [
      '**Sort** puts the rows in order. **Filter** hides the rows that you do not need. Nothing is deleted.',
      { use: 'sift', title: 'Who has what?', intro: 'Press a heading to sort. Press it again to reverse the order. Use the lists to filter.', d: { heads: ['Game', 'Type', 'Players', 'Times borrowed'], limits: { 2: ['>3', '<3'], 3: ['>20', '<10'] }, rows: [['Chess', 'Board', 2, 25], ['Carrom', 'Board', 4, 31], ['Congkak', 'Board', 2, 12], ['Happy Family', 'Cards', 4, 18], ['Snap', 'Cards', 6, 9], ['Mahjong', 'Tiles', 4, 27], ['Dominoes', 'Tiles', 4, 6]], goals: [
        { q: 'Which game has been borrowed the most?', a: 'Carrom', why: 'After sorting from largest to smallest, it is at the top.', hint: 'Press the heading Times borrowed twice, then read the first game.' },
        { q: 'How many **board** games are there?', a: '3', why: 'The filter counted them for you.', hint: 'Choose Board in the Type list, and look at the number of rows.' },
        { q: 'Four friends want a game for **more than 3** players. Which one is borrowed the least?', a: 'Dominoes', why: 'You filtered first and sorted second.', hint: 'Set Type back to All. Choose >3 for Players, then sort by Times borrowed.' }] } },
    ] },
    { h: 'Keep mistakes out', b: [
      '**Data validation** checks what is typed. You can add an **input message**, which appears before typing, and an **error message**, which appears after a mistake.',
      { use: 'rule', title: 'Players, please', intro: 'A new column asks how many people can play. A game has 1 to 10 players. These were typed on Saturday.', d: { mode: 'valid', label: 'the number', items: [['Entry 1', 4], ['Entry 2', 44], ['Entry 3', 2], ['Entry 4', 0], ['Entry 5', 10], ['Entry 6', -2]], goals: [{ q: 'Set a rule that accepts **1 to 10** only.', want: (v) => v >= 1 && v <= 10, extra: [1, 10, 11], why: 'The typing slip 44 was stopped before it could spoil the list.', hint: 'Choose "between", then type 1 and 10.' }] } },
      { ex: { q: 'Write a helpful error message for this rule.', steps: ['Say what is allowed.', 'Be polite.'], a: '"Please type a number of players from 1 to 10."' } },
    ] },
  ],
  quick: [
    ['Which cell is in column C and row 5?', ['C5', '5C', 'C:5', 'E3'], 'The letter comes first, then the number.', ['The letter of the column comes first.', 'A colon is for a range, such as C1:C5.', 'E3 is column E and row 3.']],
    ['What does a filter do?', ['Hides the rows that do not match', 'Deletes the rows that do not match', 'Moves matching rows to the top', 'Colours the rows that match'], 'The hidden rows come back when you clear it.', ['They are only hidden.', 'Sorting changes the order.', 'That is conditional formatting.']],
    ['Which format shows 0.5 as 50%?', ['Percentage', 'Number', 'Currency', 'Text'], '0.5 is half, or 50 out of 100.', ['It shows 0.5.', 'It shows a money sign, such as $0.50.', 'It shows 0.5 as it was typed.']],
    ['Which tool turns low marks red by itself?', ['Conditional formatting', 'Find and replace', 'Data validation with an error message', 'Sort from smallest to largest'], 'It follows a rule.', ['It changes what is typed in the cells, not their colour.', 'It stops wrong entries, but does not colour marks.', 'It changes the order, not the colour.']],
    ['What does data validation do?', ['Stops entries that break a rule', 'Proves that every entry is true', 'Corrects entries that are misspelt', 'Removes entries that appear twice'], 'It checks what is typed.', ['A sensible entry can still be false.', 'It rejects entries. It does not correct them.', 'Use Remove duplicates for that.']],
  ],
  exam: [
    { q: 'State the difference between sorting and filtering.', s: ['Sorting changes the order of the rows.', 'Filtering hides the rows that do not match.'] },
    { q: 'A form asks for a month as a number. Give a validation rule and a suitable error message.', s: ['A whole number between 1 and 12.', 'Such as: "Please type a number from 1 to 12."'] },
    { q: 'A nurse records body temperatures. Explain how conditional formatting could help.', s: ['A rule can highlight temperatures that are too high, such as above 37.5.', 'The nurse notices them quickly.'] },
  ],
  terms: [['Cell', 'One box in a spreadsheet, named by its column and row.'], ['Conditional formatting', 'Formatting that appears only when a rule is met.'], ['Sort', 'To put rows in order.'], ['Filter', 'To show only the rows that match.'], ['Data validation', 'A rule that checks what is typed.']],
},
{
  id: 'sums', unit: 4, title: 'Formulas', ref: '5.3',
  intro: 'A formula does a sum for you. Change a number, and the answer changes too. It never gets tired and never forgets.',
  outcomes: ['Write formulas with + − * and /.', 'Compare values with operators such as > and =.', 'Copy a formula down.', 'Use $ to fix a cell.'],
  body: [
    { h: 'Start with equals', b: [
      'Every formula starts with `=`. Use the **names of cells**, not the numbers in them.',
      { table: [['Sign', 'Meaning', 'Example'], ['`+` and `-`', 'Add and subtract', '`=B2+C2`'], ['`*`', 'Multiply', '`=B2*C2`'], ['`/`', 'Divide', '`=B2/4`'], ['`>` `<` `=`', 'Compare: gives TRUE or FALSE', '`=B2>10`'], ['`>=` `<=` `<>`', 'At least, at most, not equal', '`=B2<>C2`']] },
      { use: 'sheet', title: 'Saving for a guitar', intro: 'A second-hand guitar costs $180. This is what happened to the pocket money for five weeks. Select a cell, type a formula and press Enter.', d: { id: 'guitar', cols: 'ABCD', rows: 11, copy: 8, heads: ['A', '3'], cells: { A1: 'Guitar', B1: '180', A3: 'Week', B3: 'Allowance', C3: 'Spent', D3: 'Saved', A4: '1', B4: '30', C4: '18', A5: '2', B5: '30', C5: '22', A6: '3', B6: '30', C6: '15', A7: '4', B7: '30', C7: '30', A8: '5', B8: '30', C8: '20', A9: 'Total saved', A10: 'Still needed', A11: 'Weeks to go' }, goals: [
        ['D4', 'In **D4**, work out the money saved in week 1: allowance minus spent.', [[{}, 12], [{ C4: '20' }, 10]], 'The formula reads the cells, so it follows any change.', 'Type `=B4-C4`.'],
        ['D4', 'Select D4 again and press **Copy down**, to fill the other weeks.', [[{}, 8, 'D5'], [{}, 0, 'D7'], [{}, 10, 'D8']], 'In row 5 the formula became =B5-C5. The cell names moved down with it.', 'Select D4, then press Copy down.'],
        ['D9', 'In **D9**, add up the five amounts saved.', [[{}, 45], [{ C4: '20' }, 43]], 'SUM adds every cell from D4 to D8.', 'Type `=SUM(D4:D8)`.'],
        ['D10', 'In **D10**, work out how much is still needed.', [[{}, 135], [{ B1: '200' }, 155]], 'Price minus savings.', 'Type `=B1-D9`.'],
        ['D11', 'She saves about the same each week. In **D11**, divide the money still needed by the average saved.', [[{}, 15]], '45 ÷ 5 is 9 a week, and 135 ÷ 9 is 15 weeks. Now she can plan.', 'Type `=D10/AVERAGE(D4:D8)`.']], end: 'What if she spent $3 less each week? Change the numbers and see.' } },
    ] },
    { h: 'When a cell must not move', b: [
      'When you copy a formula down, its cell names change. That is a **relative** reference. To keep a cell fixed, add dollar signs, as in `$B$1`. That is an **absolute** reference.',
      { use: 'sheet', title: 'Strings from overseas', intro: 'A shop in another country shows its prices in US dollars. One US dollar is worth 1.30 Singapore dollars in this example.', d: { id: 'strings', cols: 'ABC', rows: 6, copy: 6, heads: ['A', '3'], cells: { A1: 'Rate', B1: '1.3', A3: 'Item', B3: 'US$', C3: 'S$', A4: 'Strings', B4: '10', A5: 'Strap', B5: '20', A6: 'Tuner', B6: '15' }, goals: [
        ['C4', 'In **C4**, change the price to Singapore dollars. The rate is in B1. Write it so that it can be **copied down**, and then copy it down.', [[{}, 13], [{}, 26, 'C5'], [{}, 19.5, 'C6'], [{ B1: '1.4' }, 28, 'C5']], 'Every row uses the same rate. If the rate changes, you change one cell.', 'Fix the rate with dollar signs: `=B4*$B$1`. Then select C4 and press Copy down.']] } },
      { key: 'A spreadsheet can also show the formulas instead of the answers. In Excel, choose Show Formulas. It helps you to find a mistake.' },
    ] },
    { h: 'Read a formula', b: [
      { use: 'match', title: 'Say it in words', intro: 'Match each formula to its meaning.', d: { hint: 'Look for the sign first.', pairs: [['`=B2*7`', 'Seven times the value in B2', 'The star means multiply.'], ['`=B2/7`', 'The value in B2 shared by 7', 'The slash means divide.'], ['`=B2>=7`', 'Is B2 at least 7?', 'The answer is TRUE or FALSE.'], ['`=B2-B7`', 'The difference between two cells', 'B2 minus B7.']] } },
    ] },
  ],
  drill: ['cell'],
  quick: [
    ['How does every formula begin?', ['=', 'fx', '(', 'The name of a function'], 'Without =, the cell only shows the text.', ['The fx button only helps you to choose a function.', 'Brackets can be inside a formula, but = comes first.', 'Without =, the name is only text.']],
    ['Which formula multiplies B2 by C2?', ['=B2*C2', '=B2xC2', 'B2*C2', '=B2/C2'], 'The star means multiply.', ['A spreadsheet uses * to multiply, not the letter x.', 'Without =, the cell shows this as text.', 'The sign / divides.']],
    ['=A1+B1 is copied one row down. What does it become?', ['=A2+B2', '=A1+B1', '=B1+C1', '=A1+B2'], 'Both row numbers go up by one.', ['References without $ change when they are copied.', 'Copying down changes the row, not the column.', 'Both rows change, not only one.']],
    ['Which reference stays the same when it is copied?', ['$B$1', 'B1', 'B2', 'C1'], 'The dollar signs fix it.', ['B1 changes, because it has no $ signs.', 'B2 changes, because it has no $ signs.', 'C1 changes, because it has no $ signs.']],
    ['B2 holds 7. What does =B2>10 show?', ['FALSE', 'TRUE', '7', '3'], '7 is not greater than 10.', ['7 is not greater than 10.', 'The formula compares. It does not show the value.', 'The formula does not subtract.']],
  ],
  exam: [
    { q: 'B2 holds the price of a drink, and C2 holds the number of drinks. Write a formula for the cost.', s: ['=B2*C2'] },
    { q: 'Explain why it is better to write =B2-C2 than =30-18.', s: ['It uses the values in the cells.', 'The answer is updated when a value changes.'] },
    { q: 'A bus fare is kept in cell F1. Column B holds the number of trips. Write a formula for cell C2 that can be copied down.', s: ['Multiplies B2 by F1.', 'Uses an absolute reference: =B2*$F$1.'] },
  ],
  terms: [['Formula', 'A calculation in a cell, starting with =.'], ['Relative reference', 'A cell name that changes when the formula is copied.'], ['Absolute reference', 'A cell name, such as $B$1, that stays fixed.'], ['Operator', 'A sign such as +, * or >.']],
},
{
  id: 'functions', unit: 4, title: 'Functions', ref: '5.4',
  intro: 'A function is a ready-made formula with a name. You give it some cells, and it gives you an answer.',
  outcomes: ['Use SUM, AVERAGE, MEDIAN, MIN, MAX and ROUND.', 'Count with COUNT, COUNTA and COUNTIF.', 'Decide with IF.', 'Take part of a text, and look things up.'],
  body: [
    { h: 'The useful ones', b: [
      { table: [['Function', 'What it gives'], ['`SUM(B2:B6)`', 'The total'], ['`AVERAGE(B2:B6)`', 'The mean'], ['`MEDIAN(B2:B6)`', 'The middle value'], ['`MIN` and `MAX`', 'The smallest and the largest'], ['`ROUND(B2,1)`', 'B2 rounded to 1 decimal place'], ['`COUNT`', 'How many cells hold numbers'], ['`COUNTA`', 'How many cells are not empty'], ['`COUNTIF(B2:B6,"M")`', 'How many cells hold M']] },
      'The colon in `B2:B6` means **from** B2 **to** B6.',
    ] },
    { h: 'Decide, cut and look up', b: [
      { table: [['Function', 'What it gives'], ['`IF(C2>=50,"Pass","Try again")`', '"Pass" when the test is true, or "Try again" when it is false'], ['`LEFT(A2,2)`', 'The first 2 characters'], ['`RIGHT(A2,1)`', 'The last character'], ['`MID(A2,4,2)`', '2 characters, starting from the 4th'], ['`LEN(A2)`', 'The number of characters'], ['`VLOOKUP(C2,F2:G4,2,FALSE)`', 'Finds C2 in the first column of the table, and gives the value from column 2']] },
      { use: 'sheet', title: 'Thirty T-shirts', intro: 'The class has ordered T-shirts. These are the first five. The order code ends with the size, and the small table on the right holds the prices.', d: { id: 'shirts', cols: 'ABCDEFG', rows: 9, copy: 6, heads: ['1', 'A8', 'A9'], cells: { A1: 'Order code', B1: 'Size', C1: 'Price', D1: 'Paid', E1: 'Action', F1: 'Size', G1: 'Price', A2: 'KY-04-M', D2: 'Yes', A3: 'AR-11-S', D3: 'No', A4: 'WL-19-L', D4: 'Yes', A5: 'PN-23-M', D5: 'No', A6: 'HM-30-M', D6: 'Yes', F2: 'S', G2: '9', F3: 'M', G3: '10', F4: 'L', G4: '12.5', A8: 'How many M?', A9: 'Total' }, goals: [
        ['B2', 'The size is the **last letter** of the code. In **B2**, take it out. Then **copy it down**.', [[{}, 'M'], [{}, 'S', 'B3'], [{}, 'L', 'B4'], [{}, 'M', 'B6']], 'RIGHT reads from the end.', 'Type `=RIGHT(A2,1)`. Then select B2 and press Copy down.'],
        ['C2', 'In **C2**, look up the price for the size in B2. The table is F2:G4, and it must stay fixed when you **copy it down**.', [[{}, 10], [{}, 9, 'C3'], [{}, 12.5, 'C4'], [{}, 10, 'C6'], [{ G3: '11' }, 11, 'C5']], 'Without the dollar signs, the table would slide down with each copy.', 'Type `=VLOOKUP(B2,$F$2:$G$4,2,FALSE)`. Then select C2 and press Copy down.'],
        ['E2', 'In **E2**, show "Done" if D2 is "Yes", and "Remind" if it is not. Then **copy it down**.', [[{}, 'Done'], [{}, 'Remind', 'E3'], [{}, 'Remind', 'E5'], [{}, 'Done', 'E6']], 'Text inside a formula needs quotation marks.', 'Type `=IF(D2="Yes","Done","Remind")`. Then select E2 and press Copy down.'],
        ['B8', 'In **B8**, count how many shirts are size M.', [[{}, 3], [{ A3: 'AR-11-M' }, 4]], 'COUNTIF counts only the cells that match.', 'Type `=COUNTIF(B2:B6,"M")`.'],
        ['B9', 'In **B9**, find the total price.', [[{}, 51.5], [{ G4: '12' }, 51]], 'One change in the price table now updates everything.', 'Type `=SUM(C2:C6)`.']], end: 'Change a size in one of the codes, and watch the whole order follow.' } },
      { ex: { q: 'Three friends scored 6, 7 and 20 points. Find the mean and the median. Which is fairer to describe the group?', steps: ['Mean: (6 + 7 + 20) ÷ 3 = 11.', 'Median: the middle value is 7.'], a: 'The median, 7. One very high score pulls the mean up, and nobody scored near 11.' } },
    ] },
    { h: 'Pick a function', b: [
      { use: 'match', title: 'Which one?', intro: 'Match each question to a function.', d: { hint: 'Do you want a total, a count, a choice or a piece of text?', pairs: [['How many people have signed up? (a list of names)', 'COUNTA', 'It counts cells that are not empty, including text.'], ['How many people are aged 13?', 'COUNTIF', 'It counts the cells that match.'], ['What was the hottest day?', 'MAX', 'It gives the largest value.'], ['Should this row say "Late" or "On time"?', 'IF', 'It chooses between two answers.']] } },
    ] },
  ],
  drill: ['sheetg'],
  quick: [
    ['Which function finds the smallest value?', ['MIN', 'MAX', 'COUNT', 'LEN'], 'MIN is short for minimum.', ['MAX finds the largest value.', 'COUNT tells you how many numbers there are.', 'LEN counts the letters in a cell.']],
    ['What does =LEFT("OTTER",2) give?', ['OT', 'ER', '2', 'OTTER'], 'The first two characters.', ['Those are the last two letters, from RIGHT.', '2 is how many letters to take.', 'LEFT takes only the first two letters.']],
    ['What does =ROUND(4.36,1) give?', ['4.4', '4.3', '4', '4.36'], '4.36 is nearer to 4.4 than to 4.3.', ['The next digit is 6, so the 3 goes up to 4.', 'That has no decimal places. The formula asks for one.', 'That has two decimal places. The formula asks for one.']],
    ['C2 holds 45. What does =IF(C2>=50,"Pass","Try again") show?', ['Try again', 'Pass', '45', 'Pass, then Try again'], '45 is less than 50, so the second answer is used.', ['45 is not 50 or more, so the test is false.', 'IF shows one of the two answers, not the cell.', 'IF shows only one answer.']],
    ['Which function counts a list of names?', ['COUNTA', 'COUNT', 'SUM', 'LEN'], 'COUNT counts only numbers.', ['COUNT counts only numbers, so names give 0.', 'SUM adds numbers.', 'LEN counts the letters in one cell.']],
  ],
  exam: [
    { q: 'Cells B2 to B31 hold the marks of 30 pupils. Write formulas for the highest mark and the average mark.', s: ['=MAX(B2:B31)', '=AVERAGE(B2:B31)'] },
    { q: 'Cell C2 holds a temperature. Write a formula that shows "Hot" if it is above 32, and "OK" if not.', s: ['Uses IF with the test C2>32.', '=IF(C2>32,"Hot","OK")'] },
    { q: 'Cell A2 holds the book code SCI-204. Write a formula that gives SCI.', s: ['Uses LEFT.', '=LEFT(A2,3)'] },
  ],
  terms: [['Function', 'A ready-made formula with a name.'], ['Range', 'A group of cells, such as B2:B6.'], ['Mean', 'The total divided by how many there are.'], ['Median', 'The middle value when the values are in order.'], ['VLOOKUP', 'A function that finds a value in a table.']],
},
{
  id: 'charts', unit: 4, title: 'Charts', ref: '5.2',
  intro: 'A chart turns numbers into a picture. Choose the picture that answers the question.',
  outcomes: ['Choose a bar, column, pie, line or combination chart.', 'Label a chart clearly.', 'Notice when a chart is unfair.'],
  body: [
    { h: 'Which chart?', b: [
      { table: [['Chart', 'Good for'], ['Column or bar', 'Comparing groups'], ['Line', 'Showing change over time'], ['Pie', 'Showing the parts of one whole'], ['Combination', 'Showing two kinds of data together, as columns and a line']] },
      { use: 'chart', title: 'What the bin said', intro: 'For one week, a class weighed the food that was thrown away in the canteen. Choose the best chart for each question.', d: { sets: [
        { q: 'Which food was thrown away most?', data: [['Rice', 14], ['Vegetables', 22], ['Noodles', 11], ['Fruit', 6]], ok: 'Column', why: 'The tallest column is vegetables. It is easy to compare heights.', no: { Line: 'Foods are not steps in time, so a line means nothing here.', Pie: 'It shows parts, but heights are easier to compare than slices.' } },
        { q: 'After the class put up posters, did the waste go down?', data: [['Wk 1', 53], ['Wk 2', 50], ['Wk 3', 41], ['Wk 4', 33], ['Wk 5', 30]], ok: 'Line', why: 'The line falls from week to week. You can see the change.', no: { Column: 'It is readable, but a line shows a change over time more clearly.', Pie: 'A pie hides the order of the weeks.' } },
        { q: 'What part of the waste could be turned into compost?', data: [['Compost', 40], ['Cannot be used', 13]], ok: 'Pie', why: 'About three quarters of the circle. The question is about a part of the whole.', no: { Column: 'You see which is larger, but not what part of the whole it is.', Line: 'There are only two groups and no time.' } }] } },
    ] },
    { h: 'Make it clear and fair', b: [
      { ul: ['Give the chart a **title**.', 'Label the **axes**, with units such as kg.', 'Add a **legend** if there is more than one colour of data.', 'Start the numbers of a column chart at **0**.'] },
      { use: 'bins', title: 'Fair or unfair?', intro: 'The class wants to show its chart to the principal. Sort the choices.', d: { bins: ['Fair', 'Unfair'], end: 'A fair chart helps people to decide for themselves.', items: [
        { t: 'The axis starts at 50, so that 53 looks huge', b: 1, why: 'The heights no longer match the numbers.' }, { t: 'The axis is labelled "Food thrown away (kg)"', b: 0, why: 'Everyone knows what was measured.' }, { t: 'Week 3 is left out because the scale was broken, and a note says so', b: 0, why: 'The reader is told the truth.' }, { t: 'A bad week is left out, and nobody is told', b: 1, why: 'The reader is tricked.' }] } },
      { key: 'The chart is drawn from the cells. Change a number in the sheet, and the chart changes too.' },
    ] },
  ],
  quick: [
    ['Which chart shows the parts of a whole?', ['Pie', 'Line', 'Column', 'Scatter'], 'The whole circle is 100%.', ['A line chart shows change over time.', 'Columns compare groups.', 'A scatter chart compares two sets of numbers.']],
    ['Which chart is best for the height of a plant each week?', ['Line', 'Pie', 'Doughnut', 'Bar with one bar for all weeks'], 'It shows change over time.', ['A pie chart shows parts of a whole, not change.', 'A doughnut chart also shows parts of a whole.', 'One bar cannot show each week.']],
    ['What does a legend show?', ['What each colour means', 'What the chart is about', 'Where the axis starts', 'How many values there are'], 'It is the key to the chart.', ['That is the chart title.', 'You can see that on the axis itself.', 'Count the columns or points for that.']],
    ['Where should the axis of a column chart start?', ['At 0', 'At the smallest value', 'Just below the smallest value', 'At the average value'], 'Otherwise, the heights mislead.', ['Then the smallest column disappears, and the others look too different.', 'Small differences then look very large.', 'Then half of the columns have the wrong shape.']],
    ['Which chart can show rain as columns and temperature as a line?', ['Combination', 'Stacked column', 'Doughnut', 'Line'], 'It joins two kinds of chart.', ['It stacks columns, and it has no line.', 'It shows parts of a whole.', 'A line chart has no columns.']],
  ],
  exam: [
    { q: 'A pupil counts how many books were borrowed each month for a year. Name a suitable chart, and give a reason.', s: ['Line chart.', 'It shows change over time.'] },
    { q: 'State **three** things that every chart should have.', s: ['A title.', 'Labels on the axes.', 'Units, or a legend where it is needed.'] },
    { q: 'Explain why a pie chart is not suitable for showing the temperature each day.', s: ['The temperatures are not parts of a whole.', 'A line chart would show the change.'] },
  ],
  terms: [['Column chart', 'A chart with upright columns for comparing groups.'], ['Line chart', 'A chart that shows change over time.'], ['Pie chart', 'A circle cut into slices that show parts of a whole.'], ['Legend', 'The key that says what each colour means.'], ['Axis', 'A line at the side or the bottom of a chart that shows the scale.']],
},
{
  id: 'slides', unit: 5, title: 'Media and presentations', ref: '6.1, 6.4',
  intro: 'Text, pictures, sound and movement can tell a story together. The skill is to choose what helps the listener, and to leave out the rest.',
  outcomes: ['Name the media elements and what each is good for.', 'Plan with a storyboard.', 'Make slides that are easy to read.', 'Explain frames and frame rate.'],
  body: [
    { h: 'Media elements', b: [
      '**Multimedia** joins two or more of these: text, graphics, sound, video and animation.',
      { table: [['Element', 'Good for', 'Take care'], ['Text', 'Names, facts and instructions', 'Too much is not read'], ['Graphics', 'Showing what something looks like', 'Add a short description for people who cannot see it'], ['Sound', 'Voices, music and mood', 'Some people cannot hear it, or have no headphones'], ['Video', 'Showing how something is done', 'Files are large. Add captions'], ['Animation', 'Showing what a camera cannot see', 'Too much movement is tiring']] },
      { use: 'match', title: 'Tell it best', intro: 'Match each message to the best element.', d: { hint: 'What does the person need to see, hear or read?', pairs: [['How to fold a paper crane', 'Video', 'You can follow the hands.'], ['The voice of a grandmother telling a story', 'Sound', 'Her voice is the message.'], ['How blood moves through the heart', 'Animation', 'A camera cannot easily show it.'], ['The time and place of a meeting', 'Text', 'People can check it again quickly.']] } },
    ] },
    { h: 'Plan it, then build it', b: [
      'A **storyboard** is a row of small sketches with notes. It shows what comes first, next and last.',
      { use: 'order', title: 'Two minutes to speak', intro: 'You have two minutes to ask your class to visit a home for the elderly. Put your work in order.', d: { items: ['Decide on the one thing that you want the class to do', 'Draw a storyboard', 'Make the slides, with a slide master for the style', 'Practise aloud with a timer', 'Fix the slide where you got stuck', 'Give the talk'], hint: 'Know your message before you open the software.', why: 'You practised early enough to change something. That is what practice is for.' } },
    ] },
    { h: 'Slides that work', b: [
      { ul: ['Leave **white space**. An empty area rests the eye.', 'Use a font that is easy to read, at 24 points or larger.', 'Use strong **contrast**, such as dark words on a light background.', 'Use a **slide master**, so that every slide has the same style.'] },
      { use: 'bins', title: 'Keep or change?', intro: 'Look at each slide in your talk.', d: { bins: ['Keep', 'Change'], end: 'You are the presentation. The slides are only helping.', items: [
        { t: 'One photo of a garden and the words "They miss visitors"', b: 0, why: 'It is short and clear.' }, { t: 'Fourteen lines of small text', b: 1, why: 'No one can read and listen at the same time.' }, { t: 'Orange words on a red background', b: 1, why: 'The contrast is too weak.' }, { t: 'A photo of a resident, used without asking', b: 1, why: 'Ask for permission first.' }, { t: 'A last slide that says what to do next', b: 0, why: 'The class knows how to help.' }] } },
    ] },
    { h: 'How video works', b: [
      'A video is many still pictures, called **frames**, shown quickly one after another. The **frame rate** is how many are shown each second (fps).',
      { use: 'frames', title: 'How many pictures a second?', intro: 'Watch the shuttlecock, and choose a frame rate.', d: { goals: [
        { q: 'Which rate looks like a **flick book**, with each picture easy to see?', a: [5], why: 'Only 5 pictures a second. Your eye can catch each one.', hint: 'Choose the lowest number.' },
        { q: 'Which rate looks natural for a short film, without the largest file?', a: [25], why: 'About 25 fps is common for films and television.', hint: 'It is not the highest, but it no longer flickers.' }] } },
      { ex: { q: 'A film runs at 25 fps for 4 seconds. How many frames is that?', steps: ['Multiply: 25 × 4 = 100.'], a: '100 frames' } },
    ] },
  ],
  drill: ['fps'],
  quick: [
    ['What is multimedia?', ['Two or more media used together', 'A video shown on two screens', 'A file larger than a photo', 'Text in two or more colours'], 'For example, text with sound and pictures.', ['It is still one kind of media.', 'The size of a file does not matter.', 'Coloured text is still only text.']],
    ['What is a storyboard?', ['Sketches that plan a presentation or a video', 'The final slides, printed for the audience', 'The words that the speaker will read aloud', 'The list of people who appear in the video'], 'It is quick to change.', ['A storyboard comes first, before the slides.', 'That is a script.', 'That is a cast list.']],
    ['Why use a slide master?', ['To give every slide the same style', 'To move from one slide to the next by itself', 'To choose the order of the slides', 'To show notes that only the speaker sees'], 'Change it once, and every slide follows.', ['That is a timed transition.', 'You change the order in the list of slides.', 'That is the notes page or presenter view.']],
    ['Which is easiest to read?', ['Black text on pale yellow', 'Yellow text on white', 'Red text on bright green', 'Dark grey text on black'], 'It has the strongest contrast.', ['Both are pale, so there is little contrast.', 'Strong colours together tire the eyes, and some people cannot tell them apart.', 'Both are dark, so there is little contrast.']],
    ['What is a frame?', ['One still picture in a video', 'The coloured border around a video', 'A short clip cut out of a video', 'The number of seconds in a video'], 'Many frames make movement.', ['Here, a frame is a picture, not an edge.', 'A clip holds many frames.', 'That is its length.']],
  ],
  exam: [
    { q: 'Give **two** ways to make a slide easier to read.', s: ['Any two, such as: fewer words; larger text; strong contrast; more white space.'] },
    { q: 'Explain why captions should be added to a video.', s: ['People who cannot hear the sound can still follow it.', 'It also helps in noisy or quiet places.'] },
    { q: 'A video runs at 30 fps for 10 seconds. Work out the number of frames.', s: ['30 × 10', '300 frames'] },
  ],
  terms: [['Multimedia', 'Two or more kinds of media used together.'], ['Storyboard', 'Sketches that plan a presentation or a video.'], ['Slide master', 'The slide that sets the style for all the others.'], ['White space', 'An empty area that makes a page easier to read.'], ['Frame rate', 'The number of frames shown each second.']],
},
{
  id: 'vector', unit: 5, title: 'Vector graphics', ref: '6.2',
  intro: 'A vector picture is made of shapes. The computer remembers each shape, so you can change one at any time and make it any size.',
  outcomes: ['Say what a vector graphic is.', 'Add, move, resize and layer shapes.', 'Group shapes and merge them.', 'Save it as a raster image to share.'],
  body: [
    { h: 'Shapes, not dots', b: [
      'A **vector graphic** is made of points, called **nodes**, joined by lines and curves. The computer stores these as numbers. When you make the picture larger, it is drawn again, so it stays sharp.',
      { table: [['Tool', 'What it does'], ['Fill and outline', 'Colour the inside and the edge'], ['Bring forward, send backward', 'Changes what is on top'], ['Align', 'Lines shapes up neatly'], ['Group', 'Keeps shapes together. You can ungroup them'], ['Unite', 'Turns two shapes into one'], ['Subtract', 'Cuts one shape out of another']] },
      { use: 'vector', title: 'A sticker for every bottle', intro: 'The school is giving a sticker to every pupil who brings a water bottle. Design it. Add shapes, choose them in the list, and use the controls.', d: { goals: [
        { q: 'Add a **circle** in **blue**. Make it at least **200** wide and **200** high.', test: (L) => L.some((o) => o.kind === 'circle' && o.fill === '#1f5fae' && o.w >= 200 && o.h >= 200), why: 'A big, simple shape is easy to cut out.', hint: 'Press circle. Move the Width and Height sliders to the right.' },
        { q: 'Now a **white water drop**. Add a white circle and a white triangle. Move the triangle **up**, so that it sits on the circle. Select both and press **Unite**.', test: (L) => L.some((o) => o.merge === 'unite' && o.fill === '#ffffff' && o.of.some((x) => x.kind === 'circle') && o.of.some((x) => x.kind === 'triangle' && x.y < o.of.find((y) => y.kind === 'circle').y - 15)), why: 'Two simple shapes became one new shape. Most pictures begin this way.', hint: 'Make both shapes white. Move the triangle with Up and down. In the list, choose only the small circle and the triangle, and then press Unite.' },
        { q: 'Add a **yellow** circle that is **larger** than the blue one, and send it to the **back** to make a border.', test: (L) => { const b = L.find((o) => o.kind === 'circle' && o.fill === '#1f5fae' && o.w >= 200); return !!b && L[0].kind === 'circle' && L[0].fill === '#ffc02e' && L[0].w > b.w && L[0].h > b.h; }, why: 'The object at the back is drawn first, and the others cover it.', hint: 'Add a circle, choose yellow, and make it larger than the blue one. Press Send backward until it is last in the list.' }], end: 'Now add something of your own. What would make a friend want this sticker?' } },
    ] },
    { h: 'Group or unite?', b: [
      { use: 'bins', title: 'Can I change my mind?', intro: 'Choose the better tool.', d: { bins: ['Group', 'Unite'], sub: ['shapes stay separate', 'shapes become one'], end: 'If you may want to change one part later, use a group.', items: [
        { t: 'Move a face, with its eyes and mouth, to a new place', b: 0, why: 'The parts move together, and you can still change the smile.' }, { t: 'Make one heart from a square and two circles', b: 1, why: 'It becomes one outline.' }, { t: 'Make all the shapes in a logo smaller together', b: 0, why: 'A group resizes as one.' }, { t: 'Make a key shape with one outline around it', b: 1, why: 'The lines inside disappear.' }] } },
    ] },
    { h: 'Share it', b: [
      'Many apps and websites cannot open a vector file. **Export** a copy as a raster image, such as PNG. Keep the vector file, because you can still change it.',
      { ex: { q: 'The same sticker must be printed 3 cm wide on a label and 3 m wide on a wall. Which kind of graphic should you use?', steps: ['The size changes a lot.', 'A vector graphic is drawn again at each size.'], a: 'A vector graphic. It is sharp at both sizes.' } },
    ] },
  ],
  quick: [
    ['What is a vector graphic made of?', ['Points joined by lines and curves', 'Tiny squares of colour in a grid', 'Layers of photos placed on each other', 'Dots of ink, measured in dpi'], 'The points are called nodes.', ['That is a raster graphic.', 'Photos are made of pixels.', 'That is how a printer works.']],
    ['What happens when you enlarge a vector graphic?', ['It stays sharp', 'It becomes blurred', 'Its file becomes many times larger', 'Its lines break into squares'], 'It is drawn again at the new size.', ['A raster graphic does that.', 'Only the numbers for its size change.', 'A vector has no squares.']],
    ['Which tool changes what is on top?', ['Bring forward', 'Unite', 'Align top', 'Increase the opacity'], 'It moves the shape nearer to the front.', ['Unite joins shapes into one.', 'Align top lines up the edges.', 'This makes a shape less see-through, but it stays behind.']],
    ['Which tool lets you separate the shapes again later?', ['Group', 'Unite', 'Subtract', 'Export as PNG'], 'You can ungroup them.', ['Unite makes one shape, and you cannot easily take it apart.', 'Subtract cuts one shape with another.', 'A PNG is made of pixels, so the shapes are gone.']],
    ['Why export a drawing as PNG?', ['So that more apps can show it', 'So that it stays sharp at any size', 'So that you can edit each shape later', 'So that it can be animated'], 'Keep the vector file for editing.', ['A PNG blurs when you enlarge it. The vector file stays sharp.', 'A PNG has no separate shapes.', 'A PNG is a still picture.']],
  ],
  exam: [
    { q: 'Explain why a school badge should be a vector graphic.', s: ['It is used at many different sizes.', 'It stays sharp when it is resized.'] },
    { q: 'Describe how to draw a crescent moon from two circles.', s: ['Place one circle partly over the other.', 'Select both and use Subtract.'] },
    { q: 'State the difference between Group and Unite.', s: ['Grouped shapes stay separate and can be ungrouped.', 'United shapes become one shape.'] },
  ],
  terms: [['Vector graphic', 'A picture made of points, lines and curves.'], ['Node', 'A point on a line or curve.'], ['Layer order', 'Which objects are in front and which are behind.'], ['Group', 'Shapes kept together that can be separated later.'], ['Export', 'To save a copy in another format.']],
},
{
  id: 'raster', unit: 5, title: 'Raster graphics', ref: '6.3',
  intro: 'A photo is made of thousands of tiny squares. Editing a photo means changing their colours, so do it with care.',
  outcomes: ['Say what a raster graphic is.', 'Choose a file format.', 'Work with resolution.', 'Improve brightness and contrast.'],
  body: [
    { h: 'Tiny squares', b: [
      'A **raster graphic** is a grid of coloured squares called **pixels**. If you make it much larger, you begin to see the squares.',
      '**Resolution** tells you how many dots fit in one inch, which is 2.54 cm. In print, we say **dpi**. On a screen, we say **ppi**. For a clear print that you hold in your hand, use about 300 dpi.',
      { use: 'pixels', title: 'From phone to poster', intro: 'Change the printed width, and watch the picture.', d: { px: 900, goals: [
        { q: 'Set the width to **50 cm**. What happens to the picture?', test: (cm) => cm === 50, why: 'At about 46 dpi, the squares are easy to see.', hint: 'Move the slider until it says 50 cm.' },
        { q: 'Now find the **largest** width that is still **at least 150 dpi**, which is fine for a poster on a classroom wall.', test: (cm) => cm === 15, why: '900 ÷ 150 = 6 inches, which is about 15 cm.', hint: '900 pixels ÷ 150 = 6 inches. One inch is 2.54 cm.' }], end: 'For a larger poster, begin with a photo that has more pixels.' } },
    ] },
    { h: 'File formats', b: [
      { table: [['Format', 'Clear background?', 'Good for'], ['JPEG', 'No', 'Photos, in a small file'], ['PNG', 'Yes', 'Logos and drawings'], ['GIF', 'Yes', 'Short moving pictures with few colours'], ['TIFF', 'Yes', 'High-quality printing'], ['BMP', 'Not usually', 'Simple images, but the files are large']] },
      { use: 'match', title: 'Choose a format', intro: 'Match each picture to a format.', d: { hint: 'Is it a photo, a logo, or something that moves?', pairs: [['Fifty camp photos to send to parents', 'JPEG', 'The files are small.'], ['A sticker with a clear background', 'PNG', 'The background stays clear.'], ['A dancing cat for a chat', 'GIF', 'It can hold several frames.']] } },
    ] },
    { h: 'Better photos', b: [
      { table: [['Control', 'What it does'], ['Brightness', 'Makes everything lighter or darker'], ['Contrast', 'Makes light parts lighter and dark parts darker'], ['Sharpness', 'Makes the edges stand out']] },
      { use: 'tone', title: 'Too dark to see', intro: 'This is the only photo of your friends at the camp fire. Move the controls, and watch how much of the photo becomes pure white or pure black. That detail is lost.', d: { goals: [
        { q: 'Make the **faces** bright enough to see: a level of **110** or more. Lose no more than **5%** of the photo to white.', test: (t) => t.face >= 110 && t.white <= 5, why: 'You can see everyone now, and the fire still has its shape.', hint: 'Raise Brightness a little at a time. Stop when the faces reach 110.' },
        { q: 'The photo now looks grey. Raise the **contrast** to at least **+15**, and keep the faces at **110** or more. Lose no more than **5%** to white and **10%** to black.', test: (t) => t.c >= 15 && t.face >= 110 && t.white <= 5 && t.black <= 10, why: 'A small change is usually enough. Too much of any control throws detail away.', hint: 'Move Contrast to about 20. If the faces become darker, add a little more brightness.' }], end: 'Always keep the original photo, and edit a copy.' } },
      { key: 'It is fine to make a photo clearer. Changing what happened, such as removing a person, is not honest unless you say so.' },
    ] },
  ],
  drill: ['dpi'],
  quick: [
    ['What is a raster graphic made of?', ['Pixels', 'Nodes', 'Paths', 'Vectors'], 'Pixels are tiny coloured squares.', ['Nodes belong to vector graphics.', 'Paths belong to vector graphics.', 'Vector is the other type of graphic.']],
    ['Which format is best for sending many photos?', ['JPEG', 'BMP', 'TIFF', 'GIF'], 'JPEG files are small.', ['BMP files are very large.', 'TIFF files are large. They suit printing.', 'GIF has only 256 colours, so photos look poor.']],
    ['Which format can have a clear background?', ['PNG', 'JPEG', 'Neither PNG nor JPEG', 'Every format'], 'JPEG fills the background with a colour.', ['JPEG fills the clear part with a colour, often white.', 'PNG can have one.', 'JPEG cannot have one.']],
    ['What does dpi mean?', ['Dots per inch', 'Data per image', 'Depth of picture in inches', 'Dots in one image'], 'It is used for printing.', ['It does not measure data.', 'It measures dots along a line, not depth.', 'It counts dots in one inch, not in the whole image.']],
    ['Which control makes the whole photo lighter?', ['Brightness', 'Contrast', 'Sharpness', 'Crop'], 'It lightens every pixel.', ['Contrast makes light parts lighter and dark parts darker.', 'Sharpness makes the edges clearer.', 'Crop cuts off the edges.']],
  ],
  exam: [
    { q: 'State **one** difference between a vector graphic and a raster graphic.', s: ['A vector graphic is made of points and lines, and a raster graphic is made of pixels. (Or: a vector graphic stays sharp when enlarged, and a raster graphic does not.)'] },
    { q: 'A photo is 1500 pixels wide. It is printed 5 inches wide. Work out its resolution in dpi.', s: ['1500 ÷ 5', '300 dpi'] },
    { q: 'Explain why you should edit a copy of a photo and not the original.', s: ['Editing can remove detail that cannot be brought back.', 'With the original, you can start again.'] },
  ],
  terms: [['Raster graphic', 'A picture made of pixels.'], ['Pixel', 'One tiny coloured square in a picture.'], ['Resolution', 'How many dots or pixels fit in one inch.', 'At other times, people give the resolution of a picture as its number of pixels, such as 1,920 by 1,080. That tells you how much detail the picture has. Dots or pixels per inch tell you how sharp it looks at one size.'], ['Contrast', 'The difference between the light parts and the dark parts.']],
},
{
  id: 'steps', unit: 6, title: 'First programs', ref: '7.1',
  intro: 'A program is a list of steps for a computer. The computer does exactly what you say, which is not always what you meant.',
  outcomes: ['Put instructions in order.', 'Use repeat to avoid copying.', 'Use variables to remember values.', 'Find a bug by following the steps.'],
  body: [
    { h: 'Steps in order', b: [
      'In **Scratch**, you build a program by joining **blocks**. A character is called a **sprite**. The blocks run from top to bottom. This is called a **sequence**.',
      'Before you build, plan. A **storyboard** shows the scenes. A **flowchart** shows the steps: ovals for start and stop, boxes for actions, and diamonds for questions.',
      { use: 'order', title: 'A sprite says hello', intro: 'Put the steps in order, so that the sprite walks in, greets us and then hides.', d: { items: ['When the green flag is clicked', 'Go to the left side of the stage and show', 'Glide to the centre', 'Say "Hello!" for 2 seconds', 'Hide'], hint: 'What starts a program? A sprite must arrive before it speaks.', why: 'Change the order and the story changes. A sprite that hides first speaks to nobody.' } },
    ] },
    { h: 'Again and again', b: [
      'A **loop** repeats blocks. Use **repeat** when you know how many times.',
      { blocks: ['flag', [['repeat', 4, [['sound', 'drum'], ['wait', 1]]]]] },
      'This plays a drum four times. Without the loop, you would need eight blocks.',
      { use: 'blocks', title: 'The turtle finds the sea', intro: 'A baby turtle has hatched on the sand at East Coast Park. Help it to reach the water. Press a block to add it at the yellow line. Press a gap to choose another place. Press the dotted grip to select a block, then move or delete it.', d: { id: 'turtle', backdrop: 'sea', axes: true, sprites: { turtle: { x: 0, y: -150, r: 26, dir: 0 } }, vars: { steps: 0 }, watch: ['steps'], palette: ['flag', 'goto', 'point', 'move', 'say', 'wait', 'repeat', 'set', 'change'], presets: { move: [15], repeat: [8], say: ['I can swim!'], wait: [0.2], change: ['steps', 1], set: ['steps', 0] }, start: { turtle: [['flag', [['goto', 0, -150], ['point', 0]]]] }, goals: [
        { q: 'The turtle faces up, towards the sea. **Repeat 8** times: **move 15 steps**.', hint: 'Add "repeat 8" at the end. Then press the gap inside it, and add "move 15 steps".', why: '8 × 15 is 120 steps. It went from y = −150 to y = −30.', a: { turtle: [['flag', [['goto', 0, -150], ['point', 0], ['repeat', 8, [['move', 15]]]]]] }, test: (T) => Math.abs(T({ secs: 6 }).sprites.turtle.y + 30) < 1 },
        { q: 'It moves too fast to see. Inside the loop, **wait 0.2** seconds after each move.', hint: 'Press the gap below "move 15 steps", inside the loop. Then add "wait 0.2 seconds".', why: 'The wait is inside the loop, so it happens 8 times.', a: { turtle: [['flag', [['goto', 0, -150], ['point', 0], ['repeat', 8, [['move', 15], ['wait', 0.2]]]]]] }, test: (T) => T({ secs: 0.9 }).sprites.turtle.y < -60 && Math.abs(T({ secs: 6 }).sprites.turtle.y + 30) < 1 },
        { q: '**Count the moves.** Set `steps` to 0 at the start, and change it by 1 after each move.', hint: 'Put "set steps to 0" before the loop, and "change steps by 1" inside it.', why: 'A **variable** remembers a value. Setting it to 0 first is called initialising. Without it, the old number would stay.', a: { turtle: [['flag', [['set', 'steps', 0], ['goto', 0, -150], ['point', 0], ['repeat', 8, [['move', 15], ['change', 'steps', 1], ['wait', 0.2]]]]]] }, test: (T, P) => T({ secs: 6 }).vars.steps === 8 && JSON.stringify(P).includes('["set","steps",0]') },
        { q: 'When it arrives, it says "I can swim!" **once**.', hint: 'Put "say" after the loop, not inside it.', why: 'Blocks after a loop wait until the loop has finished.', a: { turtle: [['flag', [['set', 'steps', 0], ['goto', 0, -150], ['point', 0], ['repeat', 8, [['move', 15], ['change', 'steps', 1], ['wait', 0.2]]], ['say', 'I can swim!']]]] }, test: (T) => { const M = T({ secs: 6 }); return M.said.length === 1 && Math.abs(M.sprites.turtle.y + 30) < 1; } }], next: 'Make the turtle swim in a square. You will need "point in direction".' } },
    ] },
    { h: 'Find the bug', b: [
      'A mistake in a program is a **bug**. To find it, follow the blocks one at a time and write down what changes.',
      { blocks: ['flag', [['set', 'coins', 0], ['repeat', 3, [['change', 'coins', 2]]], ['set', 'coins', 0], ['say', 'coins']]] },
      { ex: { q: 'This script should say 6. It says 0. Why?', steps: ['coins starts at 0.', 'The loop adds 2 three times, so coins is 6.', 'Then "set coins to 0" wipes it.'], a: 'The second "set" block is the bug. Remove it.' } },
    ] },
  ],
  drill: ['readblocks'],
  quick: [
    ['What is a sprite?', ['A character or object on the stage', 'The background picture of the stage', 'A block that starts a program', 'A script that moves by itself'], 'Each sprite has its own blocks.', ['That is the backdrop.', 'That is a hat block, such as "when flag clicked".', 'A sprite needs a script to move.']],
    ['Which block should you use to clap exactly 10 times?', ['Repeat 10', 'Forever', 'Repeat until touching edge', 'Wait 10 seconds'], 'The number is known.', ['It does not stop at 10.', 'It stops at the edge, not after 10 claps.', 'It waits for 10 seconds, and claps nothing.']],
    ['What is a variable for?', ['Remembering a value', 'Repeating a group of blocks', 'Choosing between two actions', 'Starting a script'], 'A score is a common example.', ['That is a loop.', 'That is an "if" block.', 'That is an event.']],
    ['`points` is 5. "Change points by 3" runs. What is `points` now?', ['8', '3', '53', '5'], 'Change adds to the old value.', ['3 is how much it changes, not the new value.', 'The numbers are added, not written side by side.', '5 was the value before the change.']],
    ['What is a bug?', ['A mistake in a program', 'A virus in a program', 'A block that runs too slowly', 'A program that is not finished'], 'Finding and fixing one is called debugging.', ['A virus is made to do harm. A bug is a mistake.', 'A slow block can still be correct.', 'An unfinished program may have no mistakes so far.']],
  ],
  exam: [
    { q: 'State what the sprite says at the end of this script.', blocks: ['flag', [['set', 'stars', 1], ['repeat', 5, [['change', 'stars', 2]]], ['say', 'stars']]], s: ['5 × 2 = 10 is added to 1.', '11'] },
    { q: 'Give **one** advantage of using a repeat loop.', s: ['Fewer blocks are needed, so the program is shorter and easier to change.'] },
    { q: 'A game shows an old score when it starts again. Explain the mistake and how to fix it.', s: ['The score was not set to 0 at the start.', 'Add "set score to 0" under the green flag.'] },
  ],
  terms: [['Program', 'A list of instructions for a computer.'], ['Sequence', 'Instructions that run one after another.'], ['Loop', 'Blocks that repeat.'], ['Variable', 'A named place that remembers a value.'], ['Bug', 'A mistake in a program.'], ['Flowchart', 'A diagram that shows the steps and decisions.']],
},
{
  id: 'choices', unit: 6, title: 'Making decisions', ref: '7.1',
  intro: 'A useful program does not do the same thing every time. It asks a question, and then it chooses what to do.',
  outcomes: ['Use if and if-else.', 'Write conditions with <, = and >.', 'Join conditions with and, or and not.', 'Choose between repeat, forever and repeat until.'],
  body: [
    { h: 'If and else', b: [
      '**If** runs some blocks only when a **condition** is true. **If-else** has a second set of blocks for when it is false.',
      { blocks: ['flag', [['ask', 'How old are you?'], ['ifelse', ['<', 'answer', 7], [['say', 'You ride free!']], [['say', 'Please tap your card.']]]]] },
      { use: 'blocks', title: 'Which bin?', intro: 'Build a helper for the blue recycling bin. In Singapore, clean paper, plastic, glass and metal can all go into the blue bin. Food and dirty items cannot.', d: { id: 'bin', backdrop: 'room', sprites: { helper: { x: -60, y: -40, r: 30, fixed: true, art: 'guide' } }, vars: { saved: 0 }, watch: ['saved'], conds: ['>', 'or', 'and', 'not'], palette: ['flag', 'ask', 'say', 'sayfor', 'wait', 'if', 'ifelse', 'repeat', 'set', 'change'], presets: { ask: ['What is it made of?'], sayfor: ['Blue bin, please.', 1], say: ['Thank you!'], ifelse: [['=', 'answer', 'plastic']], if: [['=', 'answer', 'plastic']], change: ['saved', 1], set: ['saved', 0], repeat: [3] }, start: { helper: [['flag', [['set', 'saved', 0], ['ask', 'What is it made of?']]]] }, goals: [
        { q: '**If** the answer is plastic, say "Blue bin, please." for 1 second. **Else**, say "Not in the blue bin." for 1 second.', hint: 'Add "if then else". Check that the condition says answer = plastic. Put one "say for 1 seconds" block in each part.', why: 'Only one of the two parts runs each time.', a: { helper: [['flag', [['set', 'saved', 0], ['ask', 'What is it made of?'], ['ifelse', ['=', 'answer', 'plastic'], [['sayfor', 'Blue bin, please.', 1]], [['sayfor', 'Not in the blue bin.', 1]]]]]] }, test: (T) => { const a = T({ answers: ['plastic'] }).said; const b = T({ answers: ['food'] }).said; return /^blue bin/i.test(a[1] || '') && /^not/i.test(b[1] || '') && a.length === 2 && b.length === 2; } },
        { q: 'Glass can go in too. Change the condition to: answer = plastic **or** answer = glass.', hint: 'In the condition, change "compare" to "or". Then set the second part to answer = glass.', why: 'With **or**, one true part is enough. With **and**, both parts must be true.', a: { helper: [['flag', [['set', 'saved', 0], ['ask', 'What is it made of?'], ['ifelse', ['or', ['=', 'answer', 'plastic'], ['=', 'answer', 'glass']], [['sayfor', 'Blue bin, please.', 1]], [['sayfor', 'Not in the blue bin.', 1]]]]]] }, test: (T) => ['plastic', 'glass'].every((x) => /^blue bin/i.test(T({ answers: [x] }).said[1] || '')) && /^not/i.test(T({ answers: ['food'] }).said[1] || '') },
        { q: 'Sort **3 items**. Put the question and the decision inside **repeat 3**, and add 1 to `saved` for each item that goes in the blue bin.', hint: 'Add "repeat 3" after "set saved to 0". Select the "ask" block and move it into the loop. Then move the "if" block in below it. Put "change saved by 1" beside "Blue bin, please."', why: 'The loop asks three times, and the variable remembers how many items were saved.', a: { helper: [['flag', [['set', 'saved', 0], ['repeat', 3, [['ask', 'What is it made of?'], ['ifelse', ['or', ['=', 'answer', 'plastic'], ['=', 'answer', 'glass']], [['sayfor', 'Blue bin, please.', 1], ['change', 'saved', 1]], [['sayfor', 'Not in the blue bin.', 1]]]]]]]] }, test: (T) => T({ secs: 8, answers: ['plastic', 'food', 'glass'] }).vars.saved === 2 && T({ secs: 8, answers: ['food', 'food', 'food'] }).vars.saved === 0 }], next: 'Add paper and metal. What would you say about a plastic box with curry still in it?' } },
    ] },
    { h: 'True or false?', b: [
      { table: [['Condition', 'When age is 12', 'When age is 15'], ['age < 13', 'true', 'false'], ['age > 12', 'false', 'true'], ['age > 6 **and** age < 13', 'true', 'false'], ['age < 7 **or** age > 14', 'false', 'true'], ['**not** (age = 12)', 'false', 'true']] },
      { use: 'bins', title: 'Who may join?', intro: 'A climbing wall has a rule: age > 9 **and** height > 130. Sort the children.', d: { bins: ['May climb', 'Must wait'], sub: ['both parts are true', 'at least one part is false'], end: 'With "and", one false part is enough to say no.', items: [
        { t: 'Age 12, height 145', b: 0, why: 'Both are true.' }, { t: 'Age 9, height 150', b: 1, why: '9 is not greater than 9.' }, { t: 'Age 14, height 128', b: 1, why: '128 is not greater than 130.' }, { t: 'Age 10, height 131', b: 0, why: 'Both are just above the limit.' }] } },
    ] },
    { h: 'Three kinds of loop', b: [
      { table: [['Loop', 'When does it stop?'], ['Repeat 10', 'After 10 times'], ['Repeat until', 'When its condition becomes true'], ['Forever', 'Never, unless the program is stopped']] },
      { use: 'match', title: 'Which loop?', intro: 'Match each job to a loop.', d: { hint: 'Ask: when should it stop?', pairs: [['Clouds that drift for the whole game', 'Forever', 'They never stop.'], ['A dice that is rolled 5 times', 'Repeat', 'The number is known.'], ['A cat that walks until it touches the wall', 'Repeat until', 'The condition stops it.']] } },
    ] },
  ],
  drill: ['readblocks'],
  quick: [
    ['When do the blocks in "else" run?', ['When the condition is false', 'When the condition is true', 'Every time, after the "if" blocks', 'Only when the program ends'], 'Else means otherwise.', ['Then the "if" part runs.', 'Only one of the two parts runs.', 'They run at that moment, not at the end.']],
    ['score is 10. Which condition is true?', ['score > 9', 'score < 10', 'score > 10', 'score = 9'], '10 is greater than 9.', ['10 is not less than 10.', '10 is not greater than 10. It is equal.', 'The score is 10, not 9.']],
    ['Which word needs both parts to be true?', ['and', 'or', 'not', 'else'], '"Or" needs only one.', ['With "or", one true part is enough.', '"not" turns one condition around.', '"else" is part of an "if" block. It joins nothing.']],
    ['Which loop never stops by itself?', ['Forever', 'Repeat 100', 'Repeat until', 'A loop inside another loop'], 'Stop it with the red button.', ['It stops after 100 times.', 'It stops when its condition becomes true.', 'Each loop can still stop.']],
    ['raining is true. What is "not raining"?', ['False', 'True', 'Raining', 'It cannot be worked out'], '"Not" turns it around.', ['"not" changes true to false.', 'A condition gives only true or false.', 'We know that raining is true, so we can work it out.']],
  ],
  exam: [
    { q: 'A cinema gives a discount to people under 13 **or** over 60. Write the condition, using `age`.', s: ['age < 13 or age > 60'] },
    { q: 'State what this script says when the answer is 40, and explain why.', blocks: ['flag', [['ask', 'How hot is the soup?'], ['ifelse', ['>', 'answer', 60], [['say', 'Wait!']], [['say', 'Enjoy!']]]]], s: ['Enjoy!', '40 is not greater than 60, so the else part runs.'] },
    { q: 'Explain the difference between "repeat 10" and "repeat until".', s: ['"Repeat 10" runs a fixed number of times.', '"Repeat until" runs until its condition becomes true.'] },
  ],
  terms: [['Condition', 'Something that is either true or false.'], ['If-else', 'Blocks that choose between two actions.'], ['And', 'True only when both parts are true.'], ['Or', 'True when at least one part is true.'], ['Not', 'Turns true into false, and false into true.']],
},
{
  id: 'game', unit: 6, title: 'Make a game', ref: '7.2',
  intro: 'Now put it all together. A good game is easy to start, a little hard to master, and fair.',
  outcomes: ['Use coordinates to place sprites.', 'Respond to keys.', 'Use forever, random numbers and touching.', 'Send a message between sprites.'],
  body: [
    { h: 'The stage', b: [
      'The stage is 480 wide and 360 high. The centre is (0, 0). **x** goes left and right. **y** goes up and down.',
      { table: [['To move', 'Change'], ['Right', 'x by a positive number'], ['Left', 'x by a negative number'], ['Up', 'y by a positive number'], ['Down', 'y by a negative number']] },
      'Many scripts can run **at the same time**. Each one starts with its own **event**, such as a green flag, a key or a message.',
    ] },
    { h: 'Bags in the sea', b: [
      'Sea turtles can mistake a plastic bag for a jellyfish. In this game, the turtle must stay away from the bags.',
      { table: [['Sprite', 'What it does'], ['turtle', 'Moves up and down with the arrow keys'], ['bag', 'Drifts from right to left, again and again, at a new height each time']] },
      { use: 'blocks', title: 'Keep away from the bag', intro: 'Choose a sprite at the top of the script area, and build its blocks. Play with the arrow buttons or your keyboard.', d: { id: 'bags', backdrop: 'sea', sprites: { turtle: { x: -160, y: 0, r: 24, fixed: true }, bag: { x: 200, y: 0, r: 20, fixed: true } }, vars: { score: 0, height: 0 }, watch: ['score'], pads: ['up', 'down'], messages: ['caught'], edit: 'turtle', palette: ['flag', 'key', 'msg', 'goto', 'addx', 'addy', 'sety', 'say', 'sound', 'forever', 'repeat', 'until', 'if', 'wait', 'stop', 'send', 'set', 'change', 'random'], presets: { key: ['down'], addy: [-20], addx: [-8], random: ['height', -80, 140], sety: ['height'], until: [['<', 'x position', -210]], if: [['touch', 'turtle']], change: ['score', 1], say: ['Not food!'], send: ['caught'] }, start: { turtle: [['flag', [['goto', -160, 0]]], ['key', 'up', [['addy', 20]]]], bag: [['flag', [['set', 'score', 0], ['forever', [['goto', 200, 0], ['until', ['<', 'x position', -210], [['addx', -8]]]]]]]] }, goals: [
        { q: 'The **turtle** can swim up but not down. Add a script for the **down** key.', hint: 'Add "when down arrow key pressed". Inside it, put "change y by −20".', why: 'Each key has its own event.', a: { turtle: [['flag', [['goto', -160, 0]]], ['key', 'up', [['addy', 20]]], ['key', 'down', [['addy', -20]]]] }, test: (T) => T({ secs: 1, keys: [[0.3, 0.4, 'down']] }).sprites.turtle.y < 0 && T({ secs: 1, keys: [[0.3, 0.4, 'up']] }).sprites.turtle.y > 0 },
        { q: 'Choose the **bag**. It always comes at the same height, which is too easy. After "go to", set `height` to a **random** number, and then **set y** to `height`.', hint: 'Press the gap below "go to". Add "set height to (pick random −80 to 140)", then "set y to height".', why: 'Random numbers make each game different.', a: { turtle: [['flag', [['goto', -160, 0]]], ['key', 'up', [['addy', 20]]], ['key', 'down', [['addy', -20]]]], bag: [['flag', [['set', 'score', 0], ['forever', [['goto', 200, 0], ['random', 'height', -80, 140], ['sety', 'height'], ['until', ['<', 'x position', -210], [['addx', -8]]]]]]]] }, test: (T) => { const ys = new Set(); T({ secs: 12, each: (m) => { if (m.sprites.bag.x < 150) ys.add(Math.round(m.sprites.bag.y)); } }); return ys.size >= 3; } },
        { q: 'Add 1 to `score` each time a bag has **passed** the turtle.', hint: 'Put "change score by 1" after the "repeat until" loop, but still inside "forever".', why: 'When the inner loop ends, the bag has reached the left side.', a: { turtle: [['flag', [['goto', -160, 0]]], ['key', 'up', [['addy', 20]]], ['key', 'down', [['addy', -20]]]], bag: [['flag', [['set', 'score', 0], ['forever', [['goto', 200, 0], ['random', 'height', -80, 140], ['sety', 'height'], ['until', ['<', 'x position', -210], [['addx', -8]]], ['change', 'score', 1]]]]]] }, test: (T) => { const s = T({ secs: 8.5 }).vars.score; return s >= 3 && s <= 5; } },
        { q: 'If the bag **touches** the turtle, **broadcast** "caught". When the turtle receives it, the turtle says "Not food!"', hint: 'On the bag, put "if touching turtle" inside the "repeat until" loop, with "broadcast caught" in it. On the turtle, add "when I receive caught" with "say Not food!".', why: 'The bag noticed, and the turtle answered. Messages let sprites work together.', a: { turtle: [['flag', [['goto', -160, 0]]], ['key', 'up', [['addy', 20]]], ['key', 'down', [['addy', -20]]], ['msg', 'caught', [['say', 'Not food!']]]], bag: [['flag', [['set', 'score', 0], ['forever', [['goto', 200, 0], ['random', 'height', -80, 140], ['sety', 'height'], ['until', ['<', 'x position', -210], [['addx', -8], ['if', ['touch', 'turtle'], [['send', 'caught']]]]], ['change', 'score', 1]]]]]] }, test: (T) => { let hit = false; let early = false; const each = (m) => { if (m.touching('bag', 'turtle')) hit = true; if (m.sent.length && !hit) early = true; }; const Ms = [7, 21, 99, 1234].map((seed) => { hit = false; const M = T({ secs: 14, seed, each }); return (hit ? M.sent.includes('caught') && M.said.some((x) => /not food/i.test(x)) : !M.sent.length); }); return !early && Ms.every(Boolean); } }], next: 'Make it yours: speed up the bags, add a sound, or stop the game after three bags.' } },
    ] },
    { h: 'Test it with people', b: [
      { ul: ['Switch **costumes** to make a sprite seem to move.', 'Change the **backdrop** for a start screen.', 'Record a **sound**, and trim the silence at both ends.'] },
      { use: 'bins', title: 'What did your testers say?', intro: 'Sort the comments.', d: { bins: ['A bug to fix', 'An idea to consider'], end: 'Watch people play before you explain anything.', items: [
        { t: '"The turtle goes up when I press down."', b: 0, why: 'The program does the wrong thing.' }, { t: '"Can I play as a crab?"', b: 1, why: 'It works, but this could make it more fun.' }, { t: '"The score starts at 7."', b: 0, why: 'It was not set to 0.' }, { t: '"It is too fast for my little cousin."', b: 1, why: 'An easy level lets more people join in.' }] } },
      { key: 'A game can carry a message. After playing, what might someone do differently at the beach?' },
    ] },
  ],
  drill: ['coords', 'readblocks'],
  quick: [
    ['Where is (0, 0) on the stage?', ['In the centre', 'At the top left', 'At the bottom left', 'Wherever the sprite is'], 'x and y are both zero there.', ['Some programs start there, but Scratch starts in the middle.', 'Graphs in books often do, but on the stage that corner is (−240, −180).', 'The sprite moves, but the point (0, 0) stays.']],
    ['Which change moves a sprite down?', ['y by −10', 'y by 10', 'x by −10', 'x by 10'], 'A smaller y is lower.', ['A positive change in y moves it up.', 'This moves it to the left.', 'This moves it to the right.']],
    ['Why use a random number in a game?', ['So that it is different each time', 'So that players cannot cheat', 'So that the program runs faster', 'So that the score is always fair'], 'Players cannot simply remember the answer.', ['Random numbers add surprise. They do not stop cheating.', 'They do not change the speed.', 'Luck can also make a game less fair.']],
    ['What does "broadcast" do?', ['Sends a message to all the sprites', 'Shows a message in a speech bubble', 'Sends a message to other people online', 'Runs one script again and again'], 'A sprite can wait for the message and respond.', ['That is the "say" block.', 'The message stays inside your project.', 'That is a loop.']],
    ['What is an event?', ['Something that starts a script', 'The last block in a script', 'A number that changes in a game', 'A message shown to the player'], 'A click or a key press is an event.', ['An event comes first. It starts the script.', 'That is a variable.', 'That is a "say" block.']],
  ],
  exam: [
    { q: 'A sprite is at (40, −30). Its x changes by −100. State its new position.', s: ['x = −60', 'y = −30'] },
    { q: 'Describe the blocks needed to make a ball fall from the top of the stage until it touches a basket.', s: ['Go to a position at the top, with a large y.', 'Repeat until touching basket.', 'Inside the loop, change y by a negative number.'] },
    { q: 'Explain why you should let another person test your game.', s: ['A new player may find bugs or instructions that are not clear.', 'You already know how the game should be played.'] },
  ],
  terms: [['Stage', 'The area where the program is shown.'], ['Coordinates', 'Two numbers, x and y, that give a position.'], ['Event', 'Something that starts a script.'], ['Random', 'Chosen by chance.'], ['Broadcast', 'To send a message to all the sprites.'], ['Costume', 'One of the pictures that a sprite can wear.']],
},
];
const CASES = {
  inside: { t: 'No room for the fireworks', alt: 'Kaya holds up a tablet beside her family by the Marina Bay waterfront at night, with fireworks in the sky and a full jar of tiny photos glowing inside the tablet.', p: 'It is National Day. Your whole family is at the bay, and the first firework goes up. You lift the tablet to film it, and a message appears: "Storage full". Your uncle says, "Just close some apps."', q: 'Will closing apps make room for the video?', a: 'No. Open apps use main memory, but a video is kept in storage. You must delete or move something. Knowing which part does which job tells you what to do.' },
  devices: { t: 'Karaoke with Uncle Raju', alt: 'Kaya and a cheerful Indian uncle sing into microphones in a colourful community club room with speakers, a big blank screen and flashing lights.', p: 'It is karaoke night at the community club. Uncle Raju taps a song, sings with his eyes closed, and his voice fills the room with an echo that was not there before. The lights flash with every beat.', q: 'Which things in the room send data in, and which send something out?', a: 'The microphone and the remote control send data in. The speakers, the screen and the lights send something out. In between, a computer adds the echo.' },
  software: { t: 'The laptop that did nothing', alt: 'Kaya and her younger cousin look puzzled at an open old laptop with a dark screen on a living room floor, surrounded by floating blank app icons.', p: 'Your cousin has been given an old laptop. It is clean, it is charged, and every part works. You press the power button. The fan turns, the screen lights up, and then nothing else happens. The last owner erased everything.', q: 'All the parts work. What is missing?', a: 'Software. First an operating system, which runs the computer, and then applications for the jobs that your cousin wants to do.' },
  connect: { t: 'Six laptops and one printer', alt: 'Kaya connects cables between six laptops and one printer in a bright study corner, with a volunteer and two children watching.', p: 'Volunteers have opened a free study corner. It has six laptops and one printer. To print, each child must carry a laptop to the printer, plug it in and wait. The queue now reaches the door.', q: 'How could all six laptops use one printer without anyone moving?', a: 'Join them in a network. Then every laptop can send its pages to the printer, and they can share files and an internet connection too.' },
  online: { t: 'Who is coming to the beach?', alt: 'Kaya sits on a beach log with a laptop, planning a clean-up, while volunteers of all ages arrive with gloves, tongs and buckets.', p: 'You are planning a beach clean-up. Forty people reply in five different chats. Some write "maybe". Two write "me and my brother". Nobody says who is bringing the gloves.', q: 'How could you get clear answers from forty people, in one place?', a: 'Use a web form. It asks everyone the same questions, and it puts the answers in one table that your whole team can open.' },
  newtech: { t: 'Nobody in the driver\'s seat', alt: 'Kaya stands inside a small driverless shuttle bus with an elderly passenger, looking at the empty front seat as trees pass outside.', p: 'You step onto a small shuttle bus. It closes its doors, slows down for a cat and turns the corner. Then you notice that there is no driver\'s seat. The old man beside you holds the rail a little tighter.', q: 'What would you want to know before you trust this bus?', a: 'Good questions include these. How does it see? What does it do when it is not sure? Who helps a passenger who falls? Who is responsible if something goes wrong?' },
  care: { t: 'You have won!', alt: 'Kaya raises a hand to stop a friend from tapping a glowing prize on a phone, while a sly cartoon fishing line dangles a cup of bubble tea.', p: 'Your friend\'s phone buzzes. "Congratulations! You have won free bubble tea for a year!" All she has to do is pay $1 for delivery. There are 9 minutes left. Her thumb is already moving.', q: 'What would you say to her in the next five seconds?', a: '"Wait. Did you enter a contest?" If she did not, she cannot have won. The hurry is part of the trick, and what they really want is the card number.' },
  text: { t: 'Nenek\'s recipe', alt: 'Kaya types beside a Malay grandmother stirring a steaming pot in a warm kitchen, with an old stained recipe card propped on the table.', p: 'Aisyah\'s grandmother has a recipe for bubur kacang hijau that everyone in the family loves. You type it out for a family book. It looks fine. Then you change "sugar" to "palm sugar", and all the amounts jump out of line.', q: 'Why did one longer word spoil the whole list?', a: 'The gaps were made with spaces. The longer word pushed the amount to the right. A tab stop fixes the place where the amounts begin, whatever the word is.' },
  pages: { t: 'The booklet for Racial Harmony Day', alt: 'Kaya lays out large booklet pages on a school hall floor with friends in cheongsam, baju kurung, sari and kebaya.', p: 'The booklet for Racial Harmony Day goes to the printer tonight. Someone adds one line to the welcome message. Every heading slides down, the list of performances is cut in half, and the map no longer fits on its page.', q: 'How could one new line damage every page after it?', a: 'The pages were started by pressing Enter many times. With page breaks and section breaks, each part stays where it should be.' },
  layout: { t: 'Have you seen Biscuit?', alt: 'Kaya pins a large flyer with a picture of a ginger cat with one white paw to a noticeboard, while the real cat peeks from behind a plant pot.', p: 'Biscuit the cat has been missing since Tuesday. Your neighbour has written a full page about her, in small letters, with a tiny photo at the bottom. People walk past it without stopping.', q: 'What should a person see in the first three seconds?', a: 'MISSING CAT, a large clear photo, and how to get in touch. Everything else can be smaller. Design means deciding what comes first.' },
  lists: { t: 'The board game shelf', alt: 'Kaya checks a clipboard in front of a shelf of colourful board games while a Chinese aunty and a Malay boy return a congkak board.', p: 'At the community club, neighbours can borrow board games. They write their names in a notebook. Today, a family asks for carrom. Is it out? Who has it? Is it late? You turn page after page.', q: 'How could you find the answer in five seconds?', a: 'Put the notebook into a spreadsheet. Then you can sort it, filter it, and colour the late games with a rule.' },
  sums: { t: 'Saving for a guitar', alt: 'Kaya gazes through a second-hand shop window at a wooden guitar, holding a small jar of coins and a notebook.', p: 'There is a guitar in the window of the second-hand shop. It costs $180. You get $30 a week, and after food and bus rides, a little is left. In one week, nothing was left at all.', q: 'When will the guitar be yours?', a: 'Work out what you save in a normal week, and divide the price by it. A spreadsheet does this for you, and it can also show what happens if you spend a little less.' },
  functions: { t: 'Thirty T-shirts', alt: 'Kaya sorts stacks of coloured T-shirts by size on a classroom table, while classmates hold shirts that are far too big or too small.', p: 'Your class is ordering T-shirts. There are thirty pupils, three sizes and three prices. Some have paid. Last year, someone counted by hand, and eight pupils got shirts that they could not wear.', q: 'How could you count and check thirty orders without making a mistake?', a: 'Let functions do it. COUNTIF counts each size, VLOOKUP finds each price, and IF shows who still needs a reminder.' },
  charts: { t: 'What the bin said', alt: 'Kaya and two classmates weigh a bin of leftover food in a school canteen, with coloured blocks rising beside it like a chart.', p: 'For one week, your class weighed the food that was thrown away in the canteen: 53 kilograms. You read the number out at assembly. Everybody nodded, and then went to lunch and threw away more.', q: 'How could you make people see 53 kilograms?', a: 'Draw it. A chart can show what was wasted most, and whether the waste is going down. People remember a picture longer than a number.' },
  slides: { t: 'Two minutes to speak', alt: 'Kaya speaks in front of her class beside a large screen showing a simple picture of an elderly person in a garden, while classmates listen closely.', p: 'You want your class to visit a home for the elderly. Your teacher gives you two minutes. You open the software and begin to type everything you know. Soon there are eleven slides, all full of words.', q: 'What should the class remember when they walk out of the room?', a: 'One thing. Choose it first. Then keep only the words, pictures and sounds that help people to remember it.' },
  vector: { t: 'A sticker for every bottle', alt: 'Kaya sticks a round water drop sticker on a reusable bottle, with the same sticker shown giant on the wall behind her.', p: 'The school wants a sticker for everyone who brings a water bottle. You draw one on your phone, and it looks great. Then they ask for a copy that is two metres tall, for the canteen wall. Your drawing turns into a cloud of squares.', q: 'How can one drawing be both tiny and huge?', a: 'Draw it with shapes instead of dots. The computer keeps the shapes as numbers, and draws them again at any size.' },
  raster: { t: 'Too dark to see', alt: 'Kaya and friends sit around a glowing camp fire at night, while one friend holds up a camera showing a very dark picture.', p: 'It was the last night of camp. Someone took one photo of all of you around the fire. Now you look at it, and you can see the flames, but not one face. Everyone has gone home, so you cannot take it again.', q: 'Are the faces gone, or just hidden?', a: 'They are hidden. The pixels are dark, but they are not all the same. Brightness and contrast can bring the faces out. Where a part is pure black or pure white, there is nothing left to find.' },
  steps: { t: 'The turtle finds the sea', alt: 'Kaya lies on the sand at a respectful distance, watching a baby turtle crawl towards the sea at sunrise.', p: 'Early one morning, tiny turtles hatch on a beach in Singapore. They have never seen the sea, but they crawl straight towards it. You want to tell the story in a program. You tell your turtle, "Go to the sea!" It does not move.', q: 'What does a computer need that a baby turtle does not?', a: 'Exact steps, in order: which way to face, how far to move, and how many times. A program is made of small, clear instructions.' },
  choices: { t: 'Which bin?', alt: 'Kaya stands between a blue recycling bin and a green rubbish bin, holding a clean bottle in one hand and a greasy food box in the other.', p: 'You hold a clean bottle in one hand and an oily food box in the other. There is a blue bin and a green one. A little boy watches to see what you do. He is holding a banana skin.', q: 'What questions do you ask yourself before you choose a bin?', a: 'What is it made of, and is it clean? Each answer leads to a different action. A program can ask the same questions, with if and else.' },
  game: { t: 'Bags in the sea', alt: 'Kaya sketches a game on paper by the sea while an imagined underwater scene glows above the page, with a turtle dodging floating plastic bags.', p: 'A diver tells your class that turtles sometimes swallow plastic bags, because the bags look like jellyfish. The class is quiet. Then a boy at the back asks, "What can we do about it?"', q: 'Could a game make people care more than a poster does?', a: 'Perhaps it could. In a game you are the turtle, so you feel how hard it is to stay away from the bags. Build it, watch people play, and find out.' },
};
const PICS = ['steps', 'raster', 'vector', 'slides', 'charts', 'functions', 'sums', 'choices', 'lists', 'game', 'text', 'care', 'newtech', 'online', 'connect', 'software', 'devices', 'inside', 'pages', 'layout'];
