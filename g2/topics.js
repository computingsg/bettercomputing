// G2 Computing: one object per topic. The format is explained at the top of g3/topics.js.
const UNITS = [
  { n: 'Computing fundamentals', t: 'What is inside a computer, and what goes in and out of it.' },
  { n: 'Networking', t: 'How computers share, find each other and reach the cloud.' },
  { n: 'Impact of computing', t: 'What computing changes, and how to stay safe and fair.' },
  { n: 'Spreadsheets', t: 'Turning rows of facts into answers.' },
  { n: 'Media software', t: 'Pictures, slides and video that say something clearly.' },
  { n: 'Programming', t: 'Building with blocks: programs, games and gadgets.' },
];
const TOPICS = [
{
  id: 'parts', unit: 0, title: 'Inside a computer', ref: '1.1',
  intro: 'Two laptops look the same and one costs twice as much. This topic explains the parts behind the price, so that you can choose for a purpose.',
  outcomes: ['Describe the CPU, GPU, main memory and secondary storage.', 'Compare integrated and dedicated graphics.', 'Compare magnetic and solid-state storage.', 'Order the units of data from bit to petabyte.', 'Choose a computer to suit a need.'],
  body: [
    { h: 'The main parts', b: [
      { table: [['Part', 'What it does', 'Think about'], ['CPU', 'Carries out the instructions in programs', 'Speed in GHz, and the number of cores'], ['GPU', 'Draws images and does many similar calculations at once', 'Games, video editing, 3D and AI'], ['Main memory (RAM)', 'Holds the programs and data in use now', 'How much you can have open at once'], ['Secondary storage', 'Keeps programs and files when the power is off', 'How much you can keep']] },
      { use: 'match', title: 'Which part is the problem?', intro: 'The film club has four slow computers. Match each complaint to the part that matters most.', d: { hint: 'Think about what that part does, and when it is used.', pairs: [['"My unsaved work vanished when the battery died"', 'Main memory', 'Main memory is volatile. Unsaved work disappears without power.'], ['"There is no room for more footage"', 'Secondary storage', 'Files are kept in secondary storage.'], ['"3D titles take an hour to draw"', 'GPU', 'Drawing 3D images is work for the graphics processor.'], ['"Every program responds slowly, even with one open"', 'CPU', 'The CPU carries out the instructions of every program.']] } },
      '**Integrated graphics** are built in with the CPU and share main memory. They cost less and use less power. A **dedicated GPU** is separate and has its own memory, so it is faster for heavy graphics, but it costs more and runs hotter.',
    ] },
    { h: 'Storage', b: [
      { table: [['', 'Magnetic (hard disk)', 'Solid-state (SSD, flash drive, memory card)'], ['How it works', 'Spinning disks and a moving head', 'Electronic circuits, with no moving parts'], ['Speed', 'Slower', 'Faster'], ['Durability', 'Can be damaged if dropped', 'Stands up to knocks'], ['Cost for each GB', 'Lower', 'Higher'], ['Good for', 'Large backups that stay in one place', 'Laptops, phones and cameras']] },
      { use: 'bins', title: 'Which storage?', intro: 'Choose for each job.', d: { bins: ['Hard disk', 'Solid-state'], sub: ['cheap and large', 'fast, tough and light'], end: 'The best choice depends on what matters most for the job.', items: [
        { t: 'A camera taken on a kayaking trip', b: 1, why: 'It must survive knocks and be small.' },
        { t: 'Ten years of security video in an office', b: 0, why: 'It needs a huge capacity at a low cost, and it never moves.' },
        { t: 'A laptop that must start quickly', b: 1, why: 'Solid-state storage loads the operating system faster.' },
        { t: 'A weekly backup of the club\'s films, kept in a cupboard', b: 0, why: 'Speed matters little. Capacity for the money matters more.' }] } },
    ] },
    { h: 'Units of data', b: [
      'The smallest unit is a **bit**, a 0 or a 1. Eight bits make a **byte**. After that, each unit is about a thousand times the one before.',
      { use: 'order', title: 'Smallest to largest', intro: 'Put the units in order, smallest first.', d: { items: ['Bit', 'Byte', 'Kilobyte', 'Megabyte', 'Gigabyte', 'Terabyte', 'Petabyte'], hint: 'Remember: kilo, mega, giga, tera, peta.', why: 'A short message is a few hundred bytes, a photo is a few megabytes, and a film is a few gigabytes. A big video website stores many petabytes.' } },
      { ex: { q: 'One minute of the club\'s video takes 400 MB. How many minutes fit on a 32 GB card? Use 1 GB = 1000 MB.', steps: ['Change to the same unit: 32 GB = 32 000 MB.', 'Divide: 32 000 ÷ 400 = 80.'], a: '80 minutes' } },
      { key: 'Never compare numbers until the units match.' },
    ] },
  ],
  drill: ['data'],
  quick: [
    ['Which part holds the programs in use, and loses its contents without power?', ['Main memory', 'SSD', 'Hard disk', 'Motherboard'], 'Main memory is volatile.', ['An SSD keeps its files without power.', 'A hard disk keeps its files without power.', 'The motherboard connects the parts. It does not hold programs.']],
    ['What is true of integrated graphics?', ['They share main memory with the CPU', 'They have their own separate memory', 'They are faster than a dedicated card', 'They work only when no screen is connected'], 'A dedicated GPU has its own memory.', ['That is a dedicated graphics card.', 'A dedicated card is normally faster.', 'Integrated graphics draw the picture on the screen.']],
    ['Why does a phone use solid-state storage?', ['It has no moving parts to damage', 'It is the cheapest storage for each GB', 'It keeps files only while the phone is on', 'It is faster than main memory'], 'Phones are dropped, and space is limited.', ['A hard disk is cheaper for each GB.', 'It keeps files without power. Main memory does not.', 'Main memory is faster than any storage.']],
    ['Which is the largest?', ['2 terabytes', '900 gigabytes', '5000 megabytes', '1 000 000 bytes'], '2 TB is 2000 GB.', ['900 gigabytes is less than 1 terabyte.', '5000 megabytes is only about 5 gigabytes.', '1 000 000 bytes is only about 1 megabyte.']],
    ['A student writes essays and joins video calls. What is the most sensible choice?', ['Integrated graphics and an SSD', 'A dedicated GPU and a hard disk', 'The fastest CPU, with very little memory', 'Several hard disks and no SSD'], 'Paying for a powerful GPU would bring no benefit for these tasks.', ['Essays and calls do not need a dedicated GPU, and the hard disk is slow.', 'With little memory, even a fast CPU has to wait.', 'More space does not make the laptop faster.']],
  ],
  exam: [
    { q: 'Give **two** differences between main memory and secondary storage.', s: ['Main memory is volatile and secondary storage is not.', 'Main memory holds what is in use, and secondary storage keeps files for later (or: main memory is faster, or usually smaller).'] },
    { q: 'A drama group edits long videos. Computer A has integrated graphics, 8 GB of memory and a 256 GB SSD. Computer B has a dedicated GPU, 16 GB of memory and a 1 TB SSD. Recommend one, giving **three** reasons.', s: ['B has a dedicated GPU, which draws video effects faster.', 'B has more memory, so it handles large projects more smoothly.', 'B has more storage for large video files.'] },
    { q: 'A photo takes 5 MB. How many fit on a 16 GB memory card? Use 1 GB = 1000 MB.', s: ['16 × 1000 = 16 000 MB', '16 000 ÷ 5 = 3200 photos'] },
  ],
  terms: [['CPU', 'The central processing unit, which carries out the instructions in programs.'], ['GPU', 'The graphics processing unit, which draws images and does many similar calculations at once.'], ['Main memory', 'Volatile memory that holds the programs and data in use.', 'Here, main memory means RAM. G3 also counts ROM, a small memory that keeps its instructions when the power is off.'], ['Secondary storage', 'Non-volatile storage that keeps files when the power is off.'], ['Integrated graphics', 'Graphics built in with the CPU that share main memory.'], ['Dedicated graphics', 'A separate GPU with its own memory.'], ['Bit', 'The smallest unit of data, a 0 or a 1.'], ['Byte', 'Eight bits.']],
},
{
  id: 'io', unit: 0, title: 'Input, process, output', ref: '1.2',
  intro: 'Every application can be described with the same three words. Use them, and a strange new machine starts to make sense.',
  outcomes: ['Identify the input, process and output of an application.', 'Explain why output is only as good as its input.', 'Choose input and output devices for a purpose.'],
  body: [
    { h: 'Three stages', b: [
      '**Input** is the data that goes in. The **process** is what the computer does with it. **Output** is the result that comes out.',
      { table: [['Application', 'Input', 'Process', 'Output'], ['Photo booth', 'Camera image, coins, chosen frame', 'Checks the payment, crops and adds the frame', 'Preview on screen, printed strip'], ['Weighing scale at a post office', 'Weight, destination', 'Looks up the rate and works out the postage', 'Price on a display, printed label'], ['Karaoke machine', 'Song number, voice', 'Finds the song and mixes the sound', 'Words on a screen, music']] },
      { use: 'bins', title: 'Inside the photo booth', intro: 'Sort what happens in thirty seconds behind the curtain.', d: { bins: ['Input', 'Process', 'Output'], sub: ['data going in', 'work on the data', 'results coming out'], end: 'The same thing can be output from one part and input to the next.', items: [
        { t: 'You press the button for four pictures', b: 0, why: 'The press is data for the booth.' },
        { t: 'The booth adds up the coins', b: 1, why: 'Adding is work done on the data.' },
        { t: 'The camera captures your face', b: 0, why: 'A camera is an input device.' },
        { t: 'The booth brightens the image', b: 1, why: 'The image data is being changed.' },
        { t: 'A countdown shows on the screen', b: 2, why: 'You receive information.' },
        { t: 'A strip of photos drops into the tray', b: 2, why: 'The print is the result.' }] } },
    ] },
    { h: 'Rubbish in, rubbish out', b: [
      'A computer does not know that an answer is silly. If someone types a weight of 20 kg instead of 2.0 kg, the postage will be worked out perfectly, and it will be wrong.',
      { key: 'Output is meaningful only when the correct input has been processed in the correct way.' },
      { ex: { q: 'A machine prints "Total: $0.00" for a basket of six items. Suggest one input fault and one process fault that could cause it.', steps: ['Input fault: what if no item was scanned properly?', 'Process fault: what if the program forgot to add the prices to the total?'], a: 'For example, a dirty scanner sent no codes, or the program did not update the total.' } },
    ] },
    { h: 'Devices', b: [
      { table: [['Input devices', 'Output devices'], ['Keyboard, mouse, touchpad', 'Display'], ['Scanner, barcode reader', 'Printer'], ['Camera or webcam', 'Projector'], ['Microphone', 'Speakers and headphones']] },
      'A touch screen is **both**. It shows output, and it senses your finger as input.',
      { use: 'match', title: 'Choose the device', intro: 'A community radio station run by retirees needs some equipment.', d: { hint: 'Ask whether data goes in or comes out, and who is using it.', pairs: [['Record an interview', 'Microphone', 'It turns sound into data.'], ['Listen without disturbing others', 'Headphones', 'They are an output device for one person.'], ['Turn an old printed photo into a file', 'Scanner', 'It captures a flat picture as data.'], ['Show a video to forty people', 'Projector', 'It gives a large image for a group.'], ['Read the code on a borrowed recorder', 'Barcode reader', 'It is faster and more accurate than typing the code.']] } },
    ] },
  ],
  quick: [
    ['Which is an output device?', ['Projector', 'Scanner', 'Microphone', 'Touchpad'], 'It shows results. The others capture data.', ['A scanner sends data into the computer.', 'A microphone sends sound into the computer.', 'A touchpad sends your movements into the computer.']],
    ['Which of these is the process in a karaoke machine?', ['Mixing the voice with the music', 'Typing the song number', 'Showing the words on the screen', 'Playing the sound through speakers'], 'Mixing changes the data.', ['Typing is input.', 'Showing the words is output.', 'Playing the sound is output.']],
    ['Why might a correct program give a wrong answer?', ['The input was wrong', 'The computer guessed the answer', 'The storage was nearly full', 'The program ran too quickly'], 'The program processes whatever it is given.', ['A computer follows its instructions. It does not guess.', 'Full storage may stop a file from saving, but it does not change a sum.', 'Speed does not change the result.']],
    ['Which device is used for both input and output?', ['Touch screen', 'Barcode scanner', 'Microphone', 'Laser printer'], 'It displays, and it senses touch.', ['A scanner only sends data in.', 'A microphone only sends sound in.', 'A printer mainly gives output.']],
    ['Why use a barcode reader instead of typing a code?', ['It is faster and makes fewer mistakes', 'The price is stored inside the bars', 'It works even if the shop has no database', 'It checks that the product is not damaged'], 'Long codes are easy to mistype.', ['The bars hold only a code. The price is in the database.', 'Without the database, the code has no name or price.', 'It reads the code. It cannot see damage.']],
  ],
  exam: [
    { q: 'A machine at a bowling alley shows each player\'s score. Identify **one** input, **one** process and **one** output.', s: ['Input: the number of pins knocked down, or the player\'s name.', 'Process: adding the points, or working out strikes and spares.', 'Output: the score on the screen.'] },
    { q: 'Give **two** input devices and **two** output devices used in an online lesson.', s: ['One input device, such as a webcam.', 'A second input device, such as a microphone.', 'One output device, such as a display.', 'A second output device, such as headphones.'] },
    { q: 'Explain what is meant by "rubbish in, rubbish out", using an example.', s: ['If the input is wrong, the output is wrong even when the process is right.', 'A suitable example, such as a mistyped weight giving the wrong postage.'] },
  ],
  terms: [['Input', 'Data that goes into a computer system.'], ['Process', 'The work that a computer does on data.'], ['Output', 'The result that a computer system gives.'], ['Input device', 'Hardware that sends data into a computer, such as a microphone.'], ['Output device', 'Hardware that presents results, such as a projector.']],
},
{
  id: 'networks', unit: 1, title: 'Computer networks', ref: '2.1',
  intro: 'One computer is useful. Two that can talk to each other are far more useful. This topic explains what they share, and what connects them.',
  outcomes: ['Explain what networked computers can share.', 'Describe NICs, wireless routers and modems.', 'Compare wired and wireless connections.', 'Tell apart LAN and WAN, intranet and internet, client and server.'],
  body: [
    { h: 'Why connect?', b: [
      'A **network** is two or more devices that are connected so that they can exchange data. They can share **documents**, **hardware** such as a printer, **software**, and **communication**.',
      { table: [['Pair', 'The first', 'The second'], ['LAN and WAN', 'A **local area network** covers a small area, such as a school', 'A **wide area network** joins places far apart, such as offices in two countries'], ['Intranet and internet', 'An **intranet** is private to an organisation', 'The **internet** is a worldwide network open to the public'], ['Client and server', 'A **client** asks for something', 'A **server** provides it, often to many clients']] },
      { use: 'bins', title: 'Sports day at the stadium', intro: 'Thirty schools compete, and every result appears on the big screen within seconds. Decide whether each part is acting as a client or a server.', d: { bins: ['Client', 'Server'], sub: ['asks', 'provides'], end: 'Client and server are roles. What matters is who asks and who answers.', items: [
        { t: 'A tablet that requests the start list for lane 4', b: 0, why: 'It asks for data.' },
        { t: 'The computer that stores every result', b: 1, why: 'It provides results to all who ask.' },
        { t: 'The big screen that fetches the latest medal table', b: 0, why: 'It asks for data to show.' },
        { t: 'A parent\'s phone that opens the results page', b: 0, why: 'A browser is a client.' },
        { t: 'The machine that sends that page to 5000 phones', b: 1, why: 'It answers their requests.' }] } },
    ] },
    { h: 'The hardware', b: [
      { table: [['Device', 'Purpose'], ['Network interface card (NIC)', 'Lets a computer connect to a network, by cable or wirelessly'], ['Wireless router', 'Joins the devices in a network, wired or wireless, and passes data between that network and others'], ['Modem', 'Converts signals between your network and the line of the internet service provider']] },
      { use: 'match', title: 'What is missing?', intro: 'Match each problem at the stadium to the device that solves it.', d: { hint: 'Think about where that device sits: in the computer, in the middle, or at the edge.', pairs: [['An old desktop has no way to join any network', 'NIC', 'Without one, a computer has no connection point.'], ['Twelve tablets must share one connection', 'Wireless router', 'It joins many devices and directs their data.'], ['The provider\'s line cannot be understood by the router', 'Modem', 'It converts the signals.']] } },
    ] },
    { h: 'Wired or wireless?', b: [
      { table: [['', 'Wired', 'Wireless'], ['Speed', 'Usually faster and steadier', 'Varies with distance, walls and other users'], ['Movement', 'Fixed in place', 'Free to move'], ['Security', 'Harder to intercept', 'Signals travel through the air, so encryption matters'], ['Setting up', 'Cables must be laid', 'Quick to add devices']] },
      { use: 'bins', title: 'Cable or no cable?', intro: 'Advise the organisers.', d: { bins: ['Wired', 'Wireless'], sub: ['steady', 'free to move'], end: 'Most real networks use both.', items: [
        { t: 'The finish-line camera that must never drop out', b: 0, why: 'It stays in one place and needs a steady link.' },
        { t: 'Judges walking around the field with tablets', b: 1, why: 'They have to move.' },
        { t: 'The results server in the control room', b: 0, why: 'It never moves, and everyone depends on it.' },
        { t: 'Visitors checking results from their seats', b: 1, why: 'Nobody could lay a cable to every seat.' }] } },
      { key: 'Choose by asking what the device must do. Does it move? How bad would it be if the link failed?' },
    ] },
  ],
  quick: [
    ['A company joins its offices in Singapore and Jakarta. What kind of network is this?', ['WAN', 'LAN', 'Intranet', 'Wi-Fi'], 'It covers a wide area.', ['A LAN covers one small area, such as an office.', 'An intranet is a private set of pages, not a size of network.', 'Wi-Fi is a way to connect over a short distance.']],
    ['Which device converts signals for the internet provider\'s line?', ['Modem', 'Switch', 'NIC', 'Web browser'], 'The router joins devices, and the modem deals with the line.', ['A switch joins devices inside a LAN.', 'A NIC connects one device to the network.', 'A browser is software that shows web pages.']],
    ['What is an intranet?', ['A private network for an organisation', 'Any network that uses cables only', 'The part of the internet that is free', 'A home network with a password'], 'Only members of the organisation can use it.', ['It can use cables or Wi-Fi. What matters is who may use it.', 'An intranet is not open to the public.', 'A home network joins devices. An intranet serves an organisation.']],
    ['Which is an advantage of a wired connection?', ['It is usually steadier', 'You can move around with your laptop', 'It costs less to set up in a large hall', 'It cannot be attacked'], 'It does not depend on signals through the air.', ['That is an advantage of Wi-Fi.', 'Laying many cables usually costs more.', 'Malware can still arrive through a cable.']],
    ['A phone asks for a web page. What role does the phone have?', ['Client', 'Server', 'Router', 'Host'], 'The one who asks is the client.', ['The server sends the page.', 'A router only passes the data on.', 'Here, the host is the computer that keeps the page.']],
  ],
  exam: [
    { q: 'Give **three** things that computers on a school network can share, with an example of each.', s: ['Documents, such as a worksheet in a shared folder.', 'Hardware, such as a printer.', 'Software or communication, such as a shared program or messages.'] },
    { q: 'Describe the difference between a LAN and a WAN.', s: ['A LAN covers a small area such as one building.', 'A WAN joins networks over a large area such as several cities.'] },
    { q: 'A café owner wants customers to connect their phones, and wants the payment terminal to be reliable. Recommend a type of connection for each, with a reason.', s: ['Customers: wireless, because phones move and have no cable.', 'Payment terminal: wired, because it stays in place and needs a steady connection.'] },
  ],
  terms: [['Network', 'Two or more devices connected so that they can exchange data.'], ['LAN', 'A local area network, covering a small area such as a school.'], ['WAN', 'A wide area network, joining places that are far apart.'], ['Intranet', 'A private network used only by the members of an organisation.'], ['Client', 'A device or program that requests a service.'], ['Server', 'A device or program that provides a service to clients.'], ['NIC', 'A network interface card, which lets a device connect to a network.', 'G3 says network interface controller. It is the same part. It was once a separate card, and today it is usually a chip built into the device.'], ['Router', 'A device that joins networks and directs data between them.'], ['Modem', 'A device that converts signals between a network and the internet provider\'s line.']],
},
{
  id: 'home', unit: 1, title: 'Home networks and addresses', ref: '2.2',
  intro: 'Data has to reach the right device out of billions. It does so with two kinds of address, and one small box in the corner.',
  outcomes: ['Explain how home networks join to form the internet.', 'Compare MAC addresses and IP addresses.', 'Set up a modem and a wireless router.'],
  body: [
    { h: 'A network of networks', b: [
      'A home network is a small **LAN**. The **internet** is a huge **WAN** that joins many LANs. Your router stands at the edge, with one side facing the home and the other facing the internet.',
      { use: 'order', title: 'Twelve cousins, one chalet', intro: 'The family has booked a chalet by the beach, and the Wi-Fi is not set up. Put the steps in order.', d: { items: ['Connect the modem to the internet provider\'s wall point', 'Connect the modem to the router\'s internet (WAN) port with a cable', 'Switch on the modem, then the router', 'Set the Wi-Fi name and a strong password on the router', 'Join each phone to the Wi-Fi with that password'], hint: 'Work from the wall inwards. Devices join last.', why: 'Each step depends on the one before. The router can only share a connection that has reached it.' } },
      { key: 'Change the router\'s default password as well as the Wi-Fi password. Default passwords are published online.' },
    ] },
    { h: 'Two kinds of address', b: [
      { table: [['', 'MAC address', 'IP address'], ['Example', '`3C:5A:B4:1F:22:9E`', '`192.168.1.14`'], ['Given by', 'The maker of the network hardware', 'The network you join'], ['Changes?', 'Normally stays the same', 'Can change when you join another network'], ['Used for', 'Finding a device **inside** a LAN', 'Finding a device or network **across** LANs']] },
      { use: 'bins', title: 'MAC or IP?', intro: 'Sort the statements.', d: { bins: ['MAC address', 'IP address'], sub: ['comes with the hardware', 'comes from the network'], end: 'A MAC address is like a name on a birth certificate. An IP address is like the address of the hotel you are staying in.', items: [
        { t: 'Given when the phone joins the chalet Wi-Fi', b: 1, why: 'The network assigns it.' },
        { t: 'Set by the factory', b: 0, why: 'It belongs to the network hardware.' },
        { t: 'Different at the chalet and at home', b: 1, why: 'Each network gives out its own addresses.' },
        { t: 'Used to deliver data between two phones in the chalet', b: 0, why: 'Inside a LAN, data is delivered to a MAC address.' },
        { t: 'Used to reach a web server in another country', b: 1, why: 'Data crosses many networks to an IP address.' }] } },
      'Many phones now use a different, private MAC address for each Wi-Fi network, so that shops and advertisers cannot follow them from place to place.',
    ] },
  ],
  quick: [
    ['What is the internet?', ['A WAN made of many connected LANs', 'All of the web pages in the world', 'One large computer that everyone shares', 'The Wi-Fi signal inside a home'], 'It is a network of networks.', ['The web is one service that uses the internet.', 'It has no single centre. It joins millions of networks.', 'Wi-Fi only connects you to your own router.']],
    ['Which address can change when you join a different network?', ['IP address', 'MAC address', 'Serial number', 'None: addresses never change'], 'The network gives it out.', ['A MAC address belongs to the device and normally stays the same.', 'A serial number is set by the maker.', 'The network gives you an IP address, and another network gives another one.']],
    ['Which device connects directly to the internet provider\'s line?', ['Modem', 'Switch', 'Laptop', 'Wireless access point'], 'The router then connects to the modem.', ['A switch joins devices inside the home.', 'A laptop connects to the router.', 'An access point gives Wi-Fi inside the home.']],
    ['What is a MAC address used for?', ['Identifying a device inside a LAN', 'Finding a website by its name', 'Showing which country a user is in', 'Hiding a device from other users'], 'IP addresses are used across LANs.', ['That is done with a domain name.', 'An IP address may hint at a place. A MAC address does not.', 'It does the opposite, because it names the device.']],
    ['Why change the router\'s default password?', ['Anyone can look it up', 'It makes the Wi-Fi signal stronger', 'It stops working after one year', 'It hides your IP address'], 'A stranger who knows it could control your network.', ['The password does not affect the signal.', 'It keeps working, and that is the danger.', 'A password controls who gets in. It does not hide an address.']],
  ],
  exam: [
    { q: 'State **two** differences between a MAC address and an IP address.', s: ['A MAC address is set by the maker, and an IP address is assigned by the network.', 'A MAC address is normally permanent and an IP address can change (or: MAC inside a LAN, IP across LANs).'] },
    { q: 'Describe how to connect a modem and a wireless router so that several laptops can use the internet.', s: ['Connect the modem to the provider\'s point.', 'Connect the modem to the internet port of the router with a cable.', 'Join the laptops to the router by Wi-Fi or cable.'] },
    { q: 'Explain why a home network is a LAN but the internet is a WAN.', s: ['A home network covers a small area.', 'The internet joins many LANs all over the world.'] },
  ],
  terms: [['MAC address', 'An address set by the maker of network hardware and used inside a LAN.'], ['IP address', 'An address assigned by a network and used to send data across networks.'], ['Internet', 'A worldwide network that joins many LANs.'], ['Home network', 'A LAN that connects the devices in a home.']],
},
{
  id: 'cloud', unit: 1, title: 'Cloud computing', ref: '2.3',
  intro: 'The cloud is not in the sky. It is someone else\'s computer, reached through the internet. That brings freedom, and it brings questions.',
  outcomes: ['Explain what the cloud is.', 'Compare cloud storage and local storage.', 'Compare cloud applications and local applications.'],
  body: [
    { h: 'What it is', b: [
      '**Cloud computing** means using storage or applications that are provided over the internet. The files and programs sit on servers in **data centres**.',
      { table: [['', 'Cloud storage', 'Local storage'], ['Reach your files', 'From any device with internet', 'From the device that holds them'], ['Without internet', 'Often not possible', 'Always possible'], ['If your laptop is lost', 'Files are still safe', 'Files are lost, unless you have a backup'], ['Cost', 'Often a monthly fee for more space', 'Pay once for the device'], ['Privacy', 'You trust the provider', 'You control it yourself']] },
      { table: [['', 'Cloud application', 'Local application'], ['Installing', 'Runs in a browser', 'Must be installed'], ['Updates', 'Made by the provider', 'You install them'], ['Working together', 'Many people edit one file at once', 'Copies are sent back and forth'], ['Speed and features', 'Depends on the connection', 'Can use the full power of the computer']] },
    ] },
    { h: 'Choosing well', b: [
      { use: 'bins', title: 'poster_final_v2_REAL_final', intro: 'The committee has five copies of one poster and cannot tell which is the latest. Decide what suits each need.', d: { bins: ['Cloud', 'Local'], sub: ['over the internet', 'on the device'], end: 'Many people use both: they work in the cloud and keep a local copy of what matters.', items: [
        { t: 'Six people must edit the poster on the same evening', b: 0, why: 'There is one file, and everyone sees each change.' },
        { t: 'Editing photos on a camp with no signal', b: 1, why: 'Cloud tools would not load.' },
        { t: 'Opening the poster on the print shop\'s computer', b: 0, why: 'You can sign in from any device. Remember to sign out.' },
        { t: 'Editing a two-hour 4K film smoothly', b: 1, why: 'The files are very large, and local software can use the full power of the computer.' },
        { t: 'Keeping the committee\'s files safe if a laptop is stolen', b: 0, why: 'They are not only on the laptop.' }] } },
      { ex: { q: 'A tuition teacher wants to store students\' marks in a free cloud service. Give one benefit and one concern.', steps: ['Benefit: think about access, backup or sharing.', 'Concern: whose data is it, and who could see it?'], a: 'The marks can be reached from any device. However, they are personal data, so the teacher must check who can see them and how the provider protects them.' } },
      { key: 'Before you share a cloud file, check who has the link and whether they can view or edit.' },
    ] },
  ],
  quick: [
    ['Where are cloud files kept?', ['On servers in data centres', 'Inside the browser that you use', 'In satellites above the Earth', 'Inside your home router'], 'You reach them over the internet.', ['The browser only shows the files.', 'Data mostly travels through cables, and the files are kept on the ground.', 'The router passes data on. It does not keep your files.']],
    ['Which is an advantage of local storage?', ['It works without the internet', 'It can be opened from any device', 'It is safe even if the laptop is lost', 'Many people can edit at once'], 'The files are on your own device.', ['That is an advantage of cloud storage.', 'If the laptop is lost, its local files are lost too.', 'That is an advantage of cloud applications.']],
    ['What is a benefit of a cloud application?', ['Several people can edit the same file', 'It works faster with no connection', 'Your files are never seen by a company', 'You never need a password'], 'Everyone works on one copy.', ['It needs a connection for most of its work.', 'The files are on a company\'s servers, so check its privacy rules.', 'You must sign in so that others cannot open your files.']],
    ['What should you do after using cloud files on a shared computer?', ['Sign out', 'Close the browser tab', 'Turn off the screen', 'Save the files on the desktop'], 'Otherwise the next user could open your account.', ['You may still be signed in when the tab is opened again.', 'The account is still open behind the dark screen.', 'That leaves a copy for the next user to find.']],
    ['Who installs updates to a cloud application?', ['The provider', 'Each user', 'The school\'s IT staff', 'The browser'], 'The program runs on the provider\'s servers.', ['That is true of an application installed on your own device.', 'They look after the school\'s computers, not the provider\'s servers.', 'The browser updates itself, not the application.']],
  ],
  exam: [
    { q: 'Give **two** advantages and **one** disadvantage of cloud storage compared with local storage.', s: ['Files can be reached from any device with internet access.', 'Files are safe if the device is lost or broken (or: easy to share).', 'It needs an internet connection (or: may cost a monthly fee, or depends on trust in the provider).'] },
    { q: 'A reporter works in places with poor internet access. Recommend a cloud or a local word processor, and explain why.', s: ['Local word processor.', 'It works without an internet connection.'] },
  ],
  terms: [['Cloud computing', 'Using storage or applications provided over the internet.'], ['Cloud storage', 'Keeping files on servers that are reached over the internet.'], ['Local storage', 'Keeping files on your own device.'], ['Data centre', 'A building that holds many servers.']],
},
{
  id: 'change', unit: 2, title: 'Technology in our lives', ref: '3.1',
  intro: 'Computing changes how we talk, learn, travel and shop. Each change helps someone. A good question is: who has it left out?',
  outcomes: ['Give examples of the impact of computing in four areas of life.', 'Describe artificial intelligence and give examples.', 'Discuss new technologies fairly.'],
  body: [
    { h: 'Four areas', b: [
      { table: [['Area', 'What changed', 'What to watch'], ['Communication', 'Free video calls across the world', 'Rumours travel as fast as news'], ['Education', 'Lessons and feedback at any hour', 'Not every home has a quiet place or a good device'], ['Transportation', 'GPS finds a route, and vehicles can sense the road', 'What if the system fails?'], ['Retail', 'Stock is tracked, and customers check out by themselves', 'Some people need help, or lose their work']] },
      { use: 'bins', title: 'The robot in the lift lobby', intro: 'A delivery robot is on trial in an estate in Punggol. Sort what residents say.', d: { bins: ['A benefit', 'A concern'], sub: ['what it improves', 'what to solve'], end: 'A fair report includes both. The next step is to ask who can act on each concern.', items: [
        { t: '"I use a wheelchair, and it brings my parcel to the door."', b: 0, why: 'It helps someone to be independent.' },
        { t: '"It blocks the ramp when it waits."', b: 1, why: 'The ramp is needed by people who cannot use the stairs.' },
        { t: '"Its camera sees my corridor."', b: 1, why: 'What is recorded, and for how long?' },
        { t: '"Drivers can make one stop for the whole block."', b: 0, why: 'This saves time and fuel.' },
        { t: '"My uncle delivers parcels. Will he still have a job?"', b: 1, why: 'New technology can move or remove jobs.' }] } },
    ] },
    { h: 'Artificial intelligence', b: [
      '**Artificial intelligence (AI)** is computer systems that perform complex tasks without constant human guidance, and that can improve as they are given more data.',
      { ul: ['Recognising faces, voices and images', 'Filtering spam', 'Playing games', 'Generating text, pictures and sound'] },
      { use: 'match', title: 'Which AI task is it?', intro: 'Match the situation to the task.', d: { hint: 'Look at what goes in: sound, a picture, a message or a request.', pairs: [['A phone unlocks when you look at it', 'Face recognition', 'It compares your face with a stored pattern.'], ['An unwanted message goes to the junk folder', 'Spam filtering', 'It has learned the signs of spam.'], ['A speaker turns off the lights when asked', 'Voice recognition', 'It turns sound into words.'], ['An app names a flower in a photo', 'Image recognition', 'It has learned from many labelled photos.'], ['A tool writes a birthday poem', 'Content generation', 'It produces new text from patterns.']] } },
      { key: 'AI can be wrong, and it can be unfair if the data it learned from was unfair. Important decisions need a person who can be asked "why?"' },
    ] },
    { h: 'What is coming', b: [
      { table: [['Technology', 'In a sentence'], ['Generative AI', 'Makes new text, images, sound or video from a request'], ['Autonomous machines', 'Vehicles, drones and robots that act without a driver'], ['Internet of Things', 'Everyday objects with sensors that send data'], ['Virtual and mixed reality', 'Headsets that replace or add to what you see'], ['Quantum computing', 'A different kind of computer that may solve certain problems very quickly']] },
      'This list was reviewed in December 2026. The names will change. Four questions will not: What problem does it solve? Who benefits? Who might be harmed? Who decides?',
    ] },
  ],
  quick: [
    ['Which is an example of computing in retail?', ['Self-checkout', 'Finding a route with GPS', 'Joining a lesson online', 'Sending X-rays to a doctor'], 'Customers scan and pay by themselves.', ['That is transport.', 'That is education.', 'That is healthcare.']],
    ['What describes AI best?', ['Systems that do tasks which usually need human thinking', 'Any machine that works without a person near it', 'Robots that understand and feel what people feel', 'Programs that always give the correct answer'], 'It may also improve with more data.', ['A washing machine does that with fixed steps, and with no AI.', 'AI can copy signs of feeling, but it does not feel.', 'AI can be wrong.']],
    ['Which AI task sorts unwanted email?', ['Spam filtering', 'Image generation', 'Speech recognition', 'Route planning'], 'It learns the signs of unwanted messages.', ['That makes new pictures.', 'That turns speech into text.', 'That finds a way from one place to another.']],
    ['Why might an AI system treat a group unfairly?', ['It learned from unfair or incomplete data', 'It was made to dislike that group', 'It has too much data about everyone', 'It is always fair, so users are wrong'], 'It repeats patterns in its data.', ['It has no feelings. The unfairness comes from its data and design.', 'The problem is usually too little data about some groups.', 'A computer can repeat human unfairness, so people must check it.']],
    ['Which technology adds sensors to everyday objects?', ['Internet of Things', 'Virtual reality', 'Quantum computing', 'Cloud storage'], 'For example, a bin that reports when it is full.', ['Virtual reality shows a computer-made world in a headset.', 'Quantum computing is a new way to calculate.', 'Cloud storage keeps files on servers.']],
  ],
  exam: [
    { q: 'Describe **one** benefit and **one** drawback of self-checkout machines in shops.', s: ['Benefit, such as shorter queues.', 'Drawback, such as being hard to use for some customers, or fewer jobs for cashiers.'] },
    { q: 'State what is meant by artificial intelligence, and give **two** examples of its use.', s: ['Computer systems that perform complex tasks without constant human guidance.', 'One example, such as voice recognition.', 'A second example, such as spam filtering.'] },
    { q: 'A town plans to use self-driving buses. Discuss **two** effects on residents.', s: ['One effect, such as buses late at night when drivers are hard to find.', 'A second effect, such as worry about safety, or fewer jobs for drivers.'] },
  ],
  terms: [['Artificial intelligence', 'Computer systems that perform complex tasks without constant human guidance.'], ['Generative AI', 'AI that produces new content such as text or images.'], ['GPS', 'A satellite system that lets a device work out where it is.'], ['Internet of Things', 'Everyday objects with sensors that send and receive data over a network.'], ['Autonomous machine', 'A machine that acts without a person controlling it.']],
},
{
  id: 'safe', unit: 2, title: 'Safe and responsible use', ref: '3.2',
  intro: 'Most attacks do not break the computer first. They hurry, frighten or tempt a person. Learn the signs, and you can protect others as well as yourself.',
  outcomes: ['Recognise scams and types of malware.', 'Take steps to prevent harm and data loss.', 'Use other people\'s work fairly.', 'Check privacy policies and settings.'],
  body: [
    { h: 'Scams', b: [
      'A **scam** is a trick to get your money or your information. The story changes, but the pressure is always there: it is urgent, it is secret, or it is too good to be true.',
      { use: 'bins', title: 'The last two concert tickets', intro: 'Tickets to a sold-out K-pop show appear online at half price. Sort the signs.', d: { bins: ['Warning sign', 'Looks normal'], sub: ['stop and check', 'fine by itself'], end: 'One warning sign is enough to stop. A real seller will wait while you check.', items: [
        { t: '"Pay in 5 minutes or I sell to someone else"', b: 0, why: 'Hurry stops people from thinking.' },
        { t: 'The seller asks to move the chat to another app', b: 0, why: 'This takes you away from the platform\'s protection.' },
        { t: 'The listing shows the date and seat row', b: 1, why: 'This is ordinary detail. It proves nothing either way.' },
        { t: '"Send me the code that you just received by SMS"', b: 0, why: 'That code opens your account. No one else ever needs it.' },
        { t: 'A link to a "bank page" with a strange address', b: 0, why: 'Fake pages collect passwords.' },
        { t: 'The platform holds the payment until you receive the ticket', b: 1, why: 'This protects the buyer.' }] } },
      'In Singapore, the ScamShield Helpline is 1799. If money has been sent, call your bank and the police at once. Being tricked is not shameful. Telling someone quickly can save others.',
    ] },
    { h: 'Malware', b: [
      '**Malware** is software made to cause harm.',
      { use: 'match', title: 'Name the malware', intro: 'Match the behaviour to the type.', d: { hint: 'Ask how it spreads, or what it wants.', pairs: [['Attaches to a file and spreads when the file is opened', 'Virus', 'It needs a host file.'], ['Spreads across a network by itself', 'Worm', 'It needs no host and no help.'], ['Pretends to be a useful program', 'Trojan', 'It is named after the wooden horse.'], ['Secretly records what you do', 'Spyware', 'It sends the information to someone else.'], ['Locks your files and demands payment', 'Ransomware', 'A backup makes it far less powerful.']] } },
      { ul: ['Use a long password that is different for each account, and turn on two-step sign-in.', 'Keep the system and anti-malware software up to date.', 'Keep the **firewall** on. It checks the data that enters and leaves.', 'Keep **backups**, with at least one copy that is not connected to the computer.'] },
    ] },
    { h: 'Fair use and privacy', b: [
      '**Copyright** protects the person who made something. Being able to download a song does not mean that you may use it.',
      { ex: { q: 'You want background music for a class video that will be posted online. What are your choices?', steps: ['Ask the owner for permission.', 'Look for music with a licence that allows your use, and follow its terms, such as giving credit.', 'Make your own.'], a: 'Any of these. Simply writing "I do not own this" is not permission.' } },
      { use: 'order', title: 'Before you sign up', intro: 'A free photo app wants an account. Put these actions in a sensible order.', d: { items: ['Ask whether you really need the app', 'Read what data it collects and who receives it', 'Sign up, giving only what is required', 'Open the settings and turn off sharing that you do not want', 'Delete the account when you stop using it'], hint: 'Think before, during and after signing up.', why: 'The easiest data to protect is the data you never gave away.' } },
      { key: 'A photo of a friend includes their data as well as yours. Ask before you post.' },
    ] },
  ],
  quick: [
    ['Which malware demands money to unlock files?', ['Ransomware', 'Worm', 'Spyware', 'Adware'], 'The files are held to ransom.', ['A worm spreads by itself across networks.', 'Spyware secretly collects information.', 'Adware shows advertisements.']],
    ['What does a firewall do?', ['Checks the data entering and leaving', 'Removes viruses that are already on a disk', 'Keeps a second copy of important files', 'Scrambles files so that nobody can read them'], 'It blocks traffic that breaks its rules.', ['That is the job of anti-malware software.', 'That is a backup.', 'That is encryption.']],
    ['Which is the best sign of a scam?', ['You are told to act at once and tell no one', 'The message has no spelling mistakes in it', 'The message comes from a number you have not saved', 'The message has a company\'s logo at the top'], 'Pressure and secrecy stop you from checking.', ['Good spelling proves nothing. Scammers can write well too.', 'It is a reason for care, but many honest callers are not saved either.', 'A logo is easy to copy, so it proves nothing.']],
    ['What is the best protection against losing photos in a broken phone?', ['A backup', 'A longer password', 'Anti-malware software', 'A screen lock'], 'A second copy survives.', ['A password keeps strangers out, but does not save a broken phone\'s photos.', 'It stops malware, not a fall.', 'It protects your privacy, not the photos themselves.']],
    ['When may you use a photo from a website in your own work?', ['When its licence or owner allows it', 'When there is no copyright sign on it', 'When you write the website\'s name below it', 'When you change its colours first'], 'Copyright belongs to the maker unless permission is given.', ['Copyright applies even with no sign.', 'Naming the source is honest, but it is not permission.', 'A changed copy still uses the owner\'s work.']],
  ],
  exam: [
    { q: 'State the difference between a virus and a worm.', s: ['A virus attaches to a file and spreads when that file is opened.', 'A worm spreads by itself across a network.'] },
    { q: 'Your aunt receives a message that says her parcel is held and that she must enter her card details on a linked page. Give **three** pieces of advice.', s: ['Do not open the link or enter any details.', 'Check through the official app, website or number.', 'Report or block the sender, or call the ScamShield Helpline.'] },
    { q: 'Give **two** ways to prevent data loss or damage caused by malware.', s: ['Keep regular backups, with a copy kept separately.', 'Keep anti-malware software up to date (or avoid unknown attachments).'] },
  ],
  terms: [['Malware', 'Software made to cause harm.'], ['Virus', 'Malware that attaches to a file and spreads when the file is opened.'], ['Worm', 'Malware that spreads across networks by itself.'], ['Trojan', 'Malware that pretends to be a useful program.'], ['Spyware', 'Malware that secretly collects information.'], ['Ransomware', 'Malware that locks files and demands payment.'], ['Firewall', 'Hardware or software that checks and controls the data entering and leaving a network or computer.'], ['Copyright', 'The legal right of a maker to control how their work is used.'], ['Backup', 'A copy of data kept in case the original is lost.']],
},
{
  id: 'tidy', unit: 3, title: 'Formats, sorting and validation', ref: '4.1, 4.5, 4.6',
  intro: 'A table of numbers can hide its message. Formatting, sorting and filtering bring it out, and validation keeps mistakes from getting in.',
  outcomes: ['Choose number and date formats.', 'Use conditional formatting for a purpose.', 'Sort and filter to answer questions.', 'Set validation rules with helpful messages.'],
  body: [
    { h: 'Formats', b: [
      'A format changes how a value **looks**. The value itself stays the same.',
      { table: [['Stored value', 'Format', 'Shown as'], ['0.075', 'Percentage, 1 decimal place', '7.5%'], ['12.5', 'Currency, 2 decimal places', '$12.50'], ['3.14159', 'Number, 2 decimal places', '3.14'], ['14/3/2027', 'Date, long', '14 March 2027']] },
      { key: 'Rounding the display does not round the value. If you need the value itself rounded, use the ROUND function.' },
      '**Conditional formatting** changes the fill or font colour of cells that meet a rule.',
      { use: 'rule', title: 'Bikes that need attention', intro: 'A bicycle shop on Pulau Ubin records how many kilometres each bike has travelled since its last service.', d: { label: 'the distance', items: [['Bike 1', 120], ['Bike 2', 340], ['Bike 3', 80], ['Bike 4', 500], ['Bike 5', 260], ['Bike 6', 505]], goals: [
        { q: 'Highlight every bike that has travelled **more than 300 km**.', want: (v) => v > 300, extra: [300, 301], why: 'Three bikes stand out. No one has to read every number.', hint: 'Choose "greater than" and type 300.' },
        { q: 'A new rule: highlight bikes from **100 to 300 km**, which are due next week.', want: (v) => v >= 100 && v <= 300, extra: [100, 300, 99, 301], why: '"Between" includes both ends.', hint: 'Choose "between", then 100 and 300.' }] } },
    ] },
    { h: 'Sort and filter', b: [
      '**Sorting** changes the order of the rows. **Filtering** hides the rows that do not match. Neither changes the data.',
      { use: 'sift', title: 'The rental book', intro: 'Press a heading to sort, and press again to reverse. Use the lists to filter.', d: { heads: ['Name', 'Type', 'Hours', 'Paid ($)'], limits: { 2: ['>2', '<3'], 3: ['>15', '<10'] }, rows: [['Aqil', 'Mountain', 3, 24], ['Bella', 'Tandem', 2, 20], ['Chandra', 'City', 1, 6], ['Daniel', 'Mountain', 5, 40], ['Elena', 'City', 3, 18], ['Farhan', 'City', 2, 12], ['Gwen', 'Tandem', 3, 30], ['Hui Min', 'Mountain', 1, 8]], goals: [
        { q: 'Who paid the most? Sort by Paid.', a: 'Daniel', why: 'Sort in descending order, and the answer is in the first row.', hint: 'Press the heading Paid ($) twice, then read the first name.' },
        { q: 'How many people rented a City bike?', a: '3', why: 'The filter hides everything else and counts for you.', hint: 'Choose City in the Type list, then look at the number of rows showing.' },
        { q: 'Of those who rented for **more than 2 hours**, who paid the least?', a: 'Elena', why: 'First filter, then sort. The two tools work well together.', hint: 'Set Type back to All. Filter Hours by >2, then sort by Paid.' }] } },
    ] },
    { h: 'Validation', b: [
      '**Data validation** checks an entry before it is accepted. It can require a whole number in a range, a date after today, or an item from a list.',
      { use: 'rule', title: 'Keep bad data out', intro: 'The shop rents bikes for 1 to 8 hours. These are the entries typed on one busy morning.', d: { mode: 'valid', label: 'the hours', items: [['Entry 1', 2], ['Entry 2', 0], ['Entry 3', 8], ['Entry 4', 80], ['Entry 5', -3], ['Entry 6', 5]], goals: [{ q: 'Set a rule that accepts **1 to 8** hours only.', want: (v) => v >= 1 && v <= 8, extra: [1, 8, 9], why: 'The slip of the finger, 80, was caught. But a wrong entry of 5 instead of 3 would still get through: validation checks that data is sensible, not that it is true.', hint: 'Choose "between", then 1 and 8.' }] } },
      { ex: { q: 'Write a helpful error message for this rule.', steps: ['Say what is wrong.', 'Say how to put it right.'], a: '"Please enter a whole number of hours from 1 to 8." The message "Error!" helps no one.' } },
    ] },
  ],
  quick: [
    ['A cell holds 0.2 and is shown as a percentage. What appears?', ['20%', '0.2%', '2%', '200%'], '0.2 is 20 out of 100.', ['0.2 is one fifth, so multiply by 100.', '2% is 0.02.', '200% is 2.']],
    ['What does a filter do?', ['Hides rows that do not match', 'Deletes rows that do not match', 'Moves matching rows to the top', 'Stops wrong values being typed'], 'The rows return when the filter is cleared.', ['The rows are only hidden.', 'Sorting changes the order. A filter does not.', 'That is data validation.']],
    ['Which rule accepts ages from 13 to 17?', ['Between 13 and 17', 'Greater than 13', 'Less than 17', 'Not between 13 and 17'], '"Between" includes both ends.', ['This also accepts 40, and it rejects 13.', 'This also accepts 5, and it rejects 17.', 'This accepts everything except the ages that you want.']],
    ['What can validation not do?', ['Prove that the data is true', 'Limit a number to a range', 'Reject text where a number is needed', 'Offer a list to choose from'], 'A sensible value can still be the wrong one.', ['It can do this with a "between" rule.', 'It can do this by allowing only numbers.', 'It can do this with a drop-down list.']],
    ['Which tool turns overdue bills red?', ['Conditional formatting', 'Sorting from largest to smallest', 'Data validation with a warning', 'Currency number format'], 'It formats the cells that meet a rule.', ['Sorting changes the order, not the colour.', 'Validation checks what is typed. It does not colour old bills.', 'It adds a $ sign to every number.']],
  ],
  exam: [
    { q: 'A sheet records the temperature of a fish tank each hour. Explain how conditional formatting could help the owner.', s: ['Set a rule for unsafe values, such as above 28.', 'Those cells change colour, so they are noticed quickly.'] },
    { q: 'Explain why a column for "number of tickets" should have data validation, and give a suitable rule.', s: ['It prevents entries that are not sensible, such as negative numbers.', 'A rule such as a whole number from 1 to 10.'] },
    { q: 'State the difference between sorting and filtering.', s: ['Sorting changes the order of all the rows.', 'Filtering shows only the rows that match.'] },
  ],
  terms: [['Cell format', 'The way in which a value is displayed.'], ['Conditional formatting', 'Formatting applied only to cells that meet a rule.'], ['Sort', 'To put rows in order by the values in a column.'], ['Filter', 'To show only the rows that match a condition.'], ['Data validation', 'A check that an entry is sensible before it is accepted.']],
},
{
  id: 'formulas', unit: 3, title: 'Formulas and functions', ref: '4.3, 4.4',
  intro: 'A formula is a rule that keeps working. Change the numbers, and the answers follow without anyone doing the sums again.',
  outcomes: ['Write formulas with arithmetic, comparison and & operators.', 'Use relative and absolute references.', 'Use logical, statistical, text, lookup and date functions.'],
  body: [
    { h: 'Formulas', b: [
      'A formula starts with `=`. It can use `+`, `-`, `*`, `/` and `^` for powers, comparisons such as `>=`, and `&` to join text.',
      { table: [['Reference', 'When copied down'], ['`B4` relative', 'Becomes B5, then B6'], ['`$B$1` absolute', 'Stays as $B$1']] },
      { use: 'sheet', title: 'A day on Pulau Ubin', intro: 'Your class is planning a cycling trip. Select a cell, type a formula and press Enter.', d: { id: 'trip', cols: 'ABCDE', rows: 8, copy: 6, heads: ['1', 'A', '3'], cells: { A1: 'Discount', B1: '0.1', A3: 'Item', B3: 'Price', C3: 'Number', D3: 'Cost', E3: 'After discount', A4: 'Boat, both ways', B4: '8', C4: '32', A5: 'Bicycle', B5: '12', C5: '30', A6: 'Coconut', B6: '3.5', C6: '20', A8: 'Total to pay' }, goals: [
        ['D4', 'In **D4**, work out the cost: price times number.', [[{}, 256], [{ B4: '10' }, 320]], 'The formula reads the cells, so it follows any change.', 'Type `=B4*C4`.'],
        ['D4', 'Select D4 again and press **Copy down**, to fill D5 and D6.', [[{}, 360, 'D5'], [{}, 70, 'D6']], 'The references moved down with the copy. They are relative.', 'Select D4, then press Copy down.'],
        ['E4', 'The discount in B1 applies to every item. In **E4**, work out the cost after the discount, in a way that can be **copied down**. Then copy it down.', [[{}, 230.4], [{}, 324, 'E5'], [{}, 63, 'E6'], [{ B1: '0.2' }, 288, 'E5']], 'Without the $ signs, the copy in E5 would look for the discount in the empty cell B2.', 'Fix the discount with dollar signs: `=D4*(1-$B$1)`. Then select E4 and press Copy down.'],
        ['E8', 'In **E8**, add up the three costs after the discount with a function.', [[{}, 617.4], [{ B1: '0.2' }, 548.8]], 'If the discount changes, only B1 has to be edited.', 'Type `=SUM(E4:E6)`.']] } },
    ] },
    { h: 'Decisions', b: [
      '`IF(test, value if true, value if false)` chooses between two results. The tests can be joined with `AND`, `OR` and `NOT`. One IF can sit inside another.',
      { use: 'sheet', title: 'Who may ride where?', intro: 'The mountain trail is for riders who are at least 13 years old **and** have passed the skills test.', d: { id: 'ride', cols: 'ABCDE', rows: 5, copy: 5, heads: ['1'], cells: { A1: 'Rider', B1: 'Age', C1: 'Skills', D1: 'Trail', E1: 'Helmet', A2: 'Aqil', B2: '14', C2: 'Pass', A3: 'Bella', B3: '12', C3: 'Pass', A4: 'Chandra', B4: '15', C4: 'Fail', A5: 'Daniel', B5: '13', C5: 'Pass' }, goals: [
        ['D2', 'In **D2**, show "Yes" if the rider may use the trail, and "No" if not. Use IF with AND.', [[{}, 'Yes'], [{ B2: '12' }, 'No'], [{ C2: 'Fail' }, 'No'], [{ B2: '13' }, 'Yes']], 'Both tests must be true. A rider aged exactly 13 is allowed.', 'Type `=IF(AND(B2>=13,C2="Pass"),"Yes","No")`.'],
        ['D2', 'Copy it down to the other riders.', [[{}, 'No', 'D3'], [{}, 'No', 'D4'], [{}, 'Yes', 'D5']], 'One rule now covers every rider, and treats them all alike.', 'Select D2, then press Copy down.'],
        ['E2', 'Helmets are small for riders under 13, medium up to 14, and large from 15. In **E2**, use an IF inside an IF to show "S", "M" or "L".', [[{}, 'M'], [{ B2: '12' }, 'S'], [{ B2: '15' }, 'L'], [{ B2: '13' }, 'M']], 'The second IF is reached only when the first test is false.', 'Type `=IF(B2<13,"S",IF(B2<15,"M","L"))`.']] } },
    ] },
    { h: 'More functions', b: [
      { table: [['Purpose', 'Functions'], ['Add and average', 'SUM, SUMIF, AVERAGE, AVERAGEIF, MEDIAN, MODE.SNGL'], ['Count', 'COUNT, COUNTA, COUNTBLANK, COUNTIF'], ['Largest and smallest', 'MAX, MIN, LARGE, SMALL'], ['Round', 'ROUND, ROUNDUP, ROUNDDOWN, CEILING.MATH, FLOOR.MATH'], ['Arithmetic', 'QUOTIENT, MOD, POWER, SQRT'], ['Chance', 'RAND, RANDBETWEEN'], ['Text', 'LEFT, MID, RIGHT, LEN, CONCAT, FIND, SEARCH'], ['Look up', 'VLOOKUP, HLOOKUP, INDEX, MATCH'], ['Date', 'TODAY, NOW, DAYS']] },
      { use: 'sheet', title: 'Boats, codes and prices', intro: 'Four small problems from the same trip.', d: { id: 'boats', cols: 'ABCD', rows: 8, heads: ['A', 'C2', 'D2'], cells: { A1: 'Riders', B1: '32', A2: 'Seats in a boat', B2: '12', A3: 'Boats needed', A4: 'Seats empty', A5: 'Locker code', B5: 'UB-07-RED', A6: 'Colour', A7: 'Snack', B7: 'Coconut', A8: 'Price', C2: 'Snack', D2: 'Price', C3: 'Ice pop', D3: '1.2', C4: 'Coconut', D4: '3.5', C5: 'Peanuts', D5: '2' }, goals: [
        ['B3', 'Each boat takes 12 people. In **B3**, find how many boats are needed. Use ROUNDUP with 0 decimal places.', [[{}, 3], [{ B1: '24' }, 2], [{ B1: '25' }, 3]], '32 ÷ 12 is 2.67, but nobody can ride in 0.67 of a boat. Rounding down would leave 8 people behind.', 'Type `=ROUNDUP(B1/B2,0)`.'],
        ['B4', 'In **B4**, find how many seats will be empty.', [[{}, 4], [{ B1: '30' }, 6]], 'A formula can use the result of another formula.', 'Boats times seats, minus riders: `=B3*B2-B1`.'],
        ['B6', 'The colour is the last three letters of the locker code. In **B6**, extract it.', [[{}, 'RED'], [{ B5: 'UB-11-SKY' }, 'SKY']], 'RIGHT takes characters from the end.', 'Type `=RIGHT(B5,3)`.'],
        ['B8', 'In **B8**, look up the price of the snack in B7. The table is C3:D5, and the match must be exact.', [[{}, 3.5], [{ B7: 'Peanuts' }, 2]], 'VLOOKUP searches the first column, then reads across to column 2.', 'Type `=VLOOKUP(B7,C3:D5,2,FALSE)`.']] } },
      '`FIND` cares about capital letters, and `SEARCH` does not. `TODAY()` gives the current date, and `DAYS(end, start)` counts the days between two dates.',
    ] },
  ],
  drill: ['sheetg', 'cell'],
  quick: [
    ['The formula =B2*$F$1 is copied one row down. What does it become?', ['=B3*$F$1', '=B3*$F$2', '=B2*$F$1', '=C2*$F$1'], 'Only the relative reference moves.', ['The $ signs keep $F, fixed.', 'B2 has no $ signs, so its row changes.', 'Copying down changes the row, not the column.']],
    ['Which function finds how many boxes are needed for 50 eggs, 12 in a box?', ['ROUNDUP', 'ROUNDDOWN', 'ROUND', 'MOD'], '50 ÷ 12 is 4.17, and you need 5 boxes.', ['That gives 4 boxes, and 2 eggs are left out.', '4.17 is rounded to 4, which is not enough.', 'MOD gives 2, the eggs left over.']],
    ['What does =LEFT("PULAU",2) give?', ['PU', 'AU', '2', 'PULAU'], 'LEFT takes characters from the start.', ['Those are the last two letters, from RIGHT.', '2 is how many letters to take.', 'LEFT takes only the first two letters.']],
    ['Which counts cells that hold "Pass"?', ['COUNTIF', 'COUNT', 'COUNTA', 'SUMIF'], 'COUNTIF counts the cells that meet a condition.', ['COUNT counts only numbers.', 'COUNTA counts every cell that is not empty, so "Fail" counts too.', 'SUMIF adds numbers. It does not count cells.']],
    ['What is =MOD(17,5)?', ['2', '3', '3.4', '85'], '17 ÷ 5 is 3 remainder 2.', ['3 is how many times 5 goes into 17. MOD gives what is left.', '3.4 is 17 ÷ 5.', '85 is 17 × 5.']],
  ],
  exam: [
    { q: 'Cell B2 holds a mark. Write a formula that shows "Well done" for 80 or more, "Pass" for 50 to 79, and "Try again" below 50.', s: ['Uses IF with a correct first test, such as B2>=80.', 'Uses a second IF inside the first.', 'Gives all three results correctly, such as =IF(B2>=80,"Well done",IF(B2>=50,"Pass","Try again")).'] },
    { q: 'Column C holds the class of each student, from C2 to C40, and column D holds the money they raised. Write a formula for the total raised by class 3A.', s: ['Uses SUMIF.', 'Correct ranges and condition: =SUMIF(C2:C40,"3A",D2:D40).'] },
    { q: 'Explain when you would use an absolute reference, with an example.', s: ['When every copy of a formula must use the same cell.', 'For example, a discount rate kept in one cell, such as $B$1.'] },
  ],
  terms: [['Formula', 'A calculation in a cell, beginning with =.'], ['Function', 'A named calculation such as SUM.'], ['Relative reference', 'A cell reference that changes when the formula is copied.'], ['Absolute reference', 'A cell reference, such as $B$1, that stays the same when copied.'], ['Concatenate', 'To join pieces of text together.'], ['Nested IF', 'An IF function placed inside another IF function.']],
},
{
  id: 'charts', unit: 3, title: 'Charts', ref: '4.2',
  intro: 'A chart is an answer to a question. Begin with the question, and the right chart is usually clear.',
  outcomes: ['Choose between bar, column, pie and line charts.', 'Label a chart so that it can stand alone.', 'Explain when to use a combination chart.', 'Spot a chart that misleads.'],
  body: [
    { h: 'Choosing', b: [
      { table: [['Chart', 'Use it to'], ['Column', 'Compare a few groups'], ['Bar', 'Compare groups with long names, or many groups'], ['Line', 'Show change over time'], ['Pie', 'Show a few parts of one whole'], ['Combination', 'Show two related sets of data together, such as rainfall as columns and temperature as a line']] },
      { use: 'chart', title: 'A year at the reservoir', intro: 'A walking group keeps records of its trips to MacRitchie Reservoir.', d: { sets: [
        { q: 'Did fewer people come as the rainy months began?', data: [['Aug', 31], ['Sep', 28], ['Oct', 25], ['Nov', 16], ['Dec', 9]], ok: 'Line', why: 'The months are in order, so the falling line shows the change.', no: { Column: 'You can see it, but a line makes the change over time clearer.', Pie: 'A pie hides the order of the months.' } },
        { q: 'What part of all sightings were monkeys?', data: [['Monkeys', 48], ['Lizards', 24], ['Squirrels', 24]], ok: 'Pie', why: 'Half the circle is monkeys. The question is about parts of a whole.', no: { Column: 'You can see that monkeys are the most common, but not that they are half.', Line: 'Animals are not steps in time.' } },
        { q: 'Which route was the most popular?', data: [['Tree walk', 42], ['Boardwalk', 38], ['Hill', 17], ['Loop', 35]], ok: 'Column', why: 'The heights are easy to compare, even for 42 and 38.', no: { Pie: 'The slices for 42 and 38 look nearly the same.', Line: 'Routes have no order, so a line has no meaning.' } }] } },
    ] },
    { h: 'Finishing', b: [
      { ul: ['A **title** that says what the chart shows.', '**Axis titles** with units.', 'A **legend** if there is more than one set of data.', '**Data labels** if exact values matter.'] },
      'When the data in the sheet changes, the chart changes too. To chart columns that are not side by side, hold Ctrl (or Command on a Mac) while you select them.',
      { use: 'bins', title: 'Can you trust this chart?', intro: 'The group wants a grant and is tempted to make its numbers look better. Judge each choice.', d: { bins: ['Honest', 'Misleading'], sub: ['helps the reader', 'tricks the reader'], end: 'A chart can use true numbers and still leave a false impression.', items: [
        { t: 'Starting a column chart at 90 so that 92 looks tiny beside 98', b: 1, why: 'The heights no longer match the values.' },
        { t: 'Writing "Number of walkers" on the axis', b: 0, why: 'The reader knows what is measured.' },
        { t: 'Leaving out December because it was a bad month', b: 1, why: 'The missing data changes the story.' },
        { t: 'Using the same colour for the same route in every chart', b: 0, why: 'It is easier to compare.' },
        { t: 'A 3D pie with one slice pulled to the front', b: 1, why: 'The nearest slice looks larger than it is.' }] } },
      { key: 'Ask of any chart: Where does the scale start? What is missing? Who made it, and why?' },
    ] },
  ],
  quick: [
    ['Which chart shows how a plant\'s height changes each week?', ['Line', 'Pie', 'Bar', 'Stacked bar'], 'A line shows change over time.', ['A pie chart shows parts of a whole.', 'Bars suit separate groups, not a change over time.', 'Stacked bars show the parts of several totals.']],
    ['When is a combination chart useful?', ['To compare two related sets of data with different units', 'To show how one total is divided into several parts', 'To show how a single set of data changes over time', 'To put two charts with no link on one page'], 'For example, sales as columns and temperature as a line.', ['That is a pie chart.', 'A line chart does that.', 'The two sets of data should be related.']],
    ['What does a legend explain?', ['Which colour stands for which data', 'What the numbers on the axis measure', 'What the whole chart is about', 'Where the data was collected'], 'It is needed when there is more than one set of data.', ['That is the axis title.', 'That is the chart title.', 'That belongs in a note about the source.']],
    ['A chart is linked to cells B2:B9. What happens when B4 is changed?', ['The chart changes too', 'Nothing, until the chart is made again', 'The chart shows an error', 'Only the title changes'], 'The chart is drawn from the cells.', ['The link keeps the chart up to date by itself.', 'Changing a value does not break the link.', 'The chart is drawn from the values, so its shape changes.']],
    ['Why can a column chart that does not start at zero mislead?', ['Small differences look large', 'Large differences look small', 'The columns are in the wrong order', 'The values in the table change too'], 'The heights are no longer in proportion to the values.', ['It works the other way. The cut-off axis stretches the differences.', 'The order stays the same. Only the heights mislead.', 'The data is correct. Only the picture misleads.']],
  ],
  exam: [
    { q: 'A shop has the number of umbrellas sold and the rainfall for each month. Recommend a type of chart, and explain why.', s: ['A combination chart (columns and a line).', 'It shows both sets of data together, so that a link between them can be seen.'] },
    { q: 'State **three** features that make a chart easy to understand.', s: ['A clear title.', 'Labels on the axes, with units.', 'A legend or data labels.'] },
  ],
  terms: [['Column chart', 'A chart that uses vertical columns to compare groups.'], ['Line chart', 'A chart that joins points to show change over time.'], ['Pie chart', 'A chart that shows the parts of a whole as slices.'], ['Combination chart', 'A chart that shows two kinds of chart together, such as columns and a line.'], ['Legend', 'The key that explains the colours in a chart.']],
},
{
  id: 'vector', unit: 4, title: 'Vector graphics', ref: '5.1',
  intro: 'A vector picture is a set of instructions: a circle here, a curve there. Because it is redrawn each time, it is sharp at any size.',
  outcomes: ['Explain nodes and paths.', 'Draw, arrange, group and merge shapes.', 'Edit a path by moving nodes and handles.', 'Say when to export as a raster image.'],
  body: [
    { h: 'Nodes and paths', b: [
      'A **vector graphic** is made of **paths**. A path passes through points called **nodes**. **Handles** beside a node bend the line that leaves it. The computer stores these positions, not the coloured dots.',
      { key: 'A vector graphic can be resized without losing quality, because it is calculated again at the new size.' },
      { use: 'nodes', title: 'Shape a leaf', intro: 'Drag the yellow nodes and the white handles until the green leaf fits the red outline. You can also press Tab to reach a point and move it with the arrow keys.', d: { want: [[80, 220], [80, 90], [200, 60], [330, 70], [320, 190], [220, 250]], start: [[60, 160], [130, 120], [250, 120], [330, 160], [250, 200], [130, 200]], why: 'Six points are enough to describe the whole leaf, at the size of a stamp or the side of a bus.' } },
    ] },
    { h: 'Building with shapes', b: [
      { table: [['Tool', 'What it does'], ['Bring forward, send backward', 'Changes which object is on top'], ['Group', 'Joins objects so that they move and resize together. You can ungroup them later'], ['Unite', 'Makes two shapes into one'], ['Subtract', 'Cuts the front shape out of the back shape'], ['Intersect', 'Keeps only the part where they overlap'], ['Combine', 'Keeps everything except the overlap'], ['Fragment', 'Breaks the shapes into pieces along every edge']] },
      { use: 'vector', title: 'A crest for the dragon boat crew', intro: 'The crew needs a crest that works on a cap and on a banner. Add shapes, select them in the list, and use the controls.', d: { goals: [
        { q: 'Add a **circle** and make it **navy**. Make it at least 200 wide and 200 high.', test: (L) => L.some((o) => o.kind === 'circle' && o.fill === '#14233b' && o.w >= 200 && o.h >= 200), why: 'This is the background of the crest.', hint: 'Press circle, choose navy, then move the Width and Height sliders to the right.' },
        { q: 'Add a **yellow star** and keep it **in front** of the circle.', test: (L) => { const c = L.findIndex((o) => o.kind === 'circle' && o.fill === '#14233b'); const s = L.findIndex((o) => o.kind === 'star' && o.fill === '#ffc02e'); return c >= 0 && s > c; }, why: 'The object at the front of the list is drawn last, so it is on top.', hint: 'Add a star and choose yellow. If you cannot see it, use Bring forward.' },
        { q: 'Now make a **crescent**: add two more circles that partly overlap, select both, and press **Subtract**.', test: (L) => L.some((o) => o.merge === 'subtract' && o.of.every((x) => x.kind === 'circle') && Math.hypot(o.of[0].x - o.of[1].x, o.of[0].y - o.of[1].y) > 8), why: 'A crescent is hard to draw but easy to cut. Look for simple shapes hidden inside complicated ones.', hint: 'Add two circles. Move one to the side. Select exactly those two in the list, then press Subtract. To deselect an object, press it again.' }], end: 'Finish the crest in your own way. What should it say about the crew?' } },
    ] },
    { h: 'Colour, text and export', b: [
      { ul: ['A **fill** can be solid, a gradient or a pattern. The **outline** has its own colour and thickness.', '**Transparency** lets objects behind show through.', 'Text can follow a curved path, such as the edge of a badge.', '**Export** the picture as a raster file, such as PNG, to use it on a website or in a chat. Keep the vector original so that you can edit it later.'] },
      { use: 'bins', title: 'Group or merge?', intro: 'Choose the better tool.', d: { bins: ['Group', 'Merge'], sub: ['still separate', 'becomes one shape'], end: 'Group when you may want to separate the parts again.', items: [
        { t: 'Move the crest and its text together', b: 0, why: 'They stay separate objects that move together.' },
        { t: 'Cut a window out of a boat', b: 1, why: 'Subtract makes a real hole.' },
        { t: 'Resize ten paddles by the same amount', b: 0, why: 'A group resizes as one, and each paddle can still be changed.' },
        { t: 'Join a circle and a triangle into one map pin', b: 1, why: 'Unite makes a single outline.' }] } },
    ] },
  ],
  quick: [
    ['What is a vector graphic made of?', ['Nodes and paths', 'Tiny pixels', 'Layers of photos', 'Dots of ink'], 'It is stored as positions and curves.', ['That is a raster graphic.', 'Photos are made of pixels.', 'Dots of ink come from a printer.']],
    ['What happens when a vector graphic is made ten times larger?', ['It stays sharp', 'It becomes blurred', 'Its edges show small squares', 'Its file becomes ten times larger'], 'It is calculated again at the new size.', ['Raster graphics blur. A vector is drawn again at the new size.', 'Squares are pixels, and a vector has none.', 'Only the numbers for the size change, so the file hardly grows.']],
    ['Which tool cuts one shape out of another?', ['Subtract', 'Unite', 'Crop', 'Intersect'], 'The front shape is cut from the back shape.', ['Unite joins the shapes into one.', 'Crop cuts off the edges of a picture.', 'Intersect keeps only the part where they overlap.']],
    ['Why group objects?', ['To move and resize them together', 'To join them into one path for ever', 'To make the file smaller', 'To turn them into a grid of pixels'], 'They can be ungrouped later.', ['That is what Unite does. Grouped objects can be separated again.', 'A group holds the same objects, so the file is about the same size.', 'That happens when you export to a raster format.']],
    ['What bends the path at a node?', ['Its handles', 'Its fill', 'Its layer', 'Its stroke width'], 'Moving a handle changes the curve.', ['The fill is the colour inside the shape.', 'A layer sets what is in front.', 'The stroke width makes the line thicker, not curved.']],
  ],
  exam: [
    { q: 'Explain why a company logo should be drawn as a vector graphic.', s: ['It is used at many sizes.', 'Vector graphics can be resized without losing quality.'] },
    { q: 'Describe how to make a ring (a circle with a hole) from two circles.', s: ['Place a smaller circle in the centre of a larger circle, in front of it.', 'Select both and use Subtract (or Combine).'] },
    { q: 'State the difference between Unite and Intersect.', s: ['Unite keeps the area of both shapes as one shape.', 'Intersect keeps only the area where they overlap.'] },
  ],
  terms: [['Vector graphic', 'An image stored as nodes and paths, which can be resized without losing quality.'], ['Node', 'A point that a path passes through.'], ['Handle', 'A control beside a node that bends the path.'], ['Path', 'A line or curve that joins nodes.'], ['Group', 'Objects joined so that they move and resize together.'], ['Merge', 'To make one shape from two or more, for example by uniting or subtracting.']],
},
{
  id: 'raster', unit: 4, title: 'Raster graphics', ref: '5.2',
  intro: 'A photograph is a grid of tiny coloured squares. Once you know that, blurred posters and huge files are no longer a mystery.',
  outcomes: ['Describe a raster graphic.', 'Choose a file format, including for transparency.', 'Explain resolution in dpi and ppi.', 'Adjust sharpness, brightness and contrast with care.'],
  body: [
    { h: 'Pixels and resolution', b: [
      'A **raster graphic** is a grid of coloured **pixels**. When it is enlarged, no new detail appears. The same pixels are spread over a larger area, and the picture looks blurred or blocky.',
      '**Resolution** says how closely the dots are packed: **dpi** (dots per inch) in print, and **ppi** (pixels per inch) on a screen. An inch is 2.54 cm. For a print held in the hand, 300 dpi is a common target. A banner seen from across the street needs far less.',
      { use: 'pixels', title: 'Great-grandfather on the wall', intro: 'The family has one scanned photo. Change the printed width and watch what happens.', d: { px: 1200, goals: [
        { q: 'Find the **largest** width that still gives **at least 300 dpi**.', test: (cm) => cm === 10, why: '1200 ÷ 300 = 4 inches, which is about 10 cm. That is right for an album.', hint: '1200 pixels ÷ 300 dots per inch = 4 inches. How many centimetres is that?' },
        { q: 'Your cousin wants it **50 cm wide** above the sofa. Set that size and look at the resolution.', test: (cm) => cm === 50, why: 'About 61 dpi. From the sofa it may be acceptable, but close up the squares show. A better scan of the original would help. Software cannot bring back detail that was never recorded.', hint: 'Move the slider to 50.' }], end: 'What size would you choose, and where would you hang it?' } },
      { ex: { q: 'A photo is 3000 pixels wide. What is its resolution when it is printed 10 inches wide?', steps: ['Resolution is pixels ÷ inches.', '3000 ÷ 10 = 300.'], a: '300 dpi' } },
    ] },
    { h: 'File formats', b: [
      { table: [['Format', 'Transparency', 'Good for'], ['PNG', 'Yes', 'Logos and pictures with sharp edges'], ['GIF', 'Yes, fully clear or not at all', 'Short animations with few colours'], ['TIFF', 'Yes', 'High-quality printing and archives'], ['BMP', 'Not usually', 'Simple uncompressed images, with large files'], ['JPEG', 'No', 'Photographs, with small files and some loss of detail']] },
      { use: 'match', title: 'Save as...', intro: 'Choose a format for each picture.', d: { hint: 'Does it need transparency, movement, or a small file for a photograph?', pairs: [['A crest with no background, for a website', 'PNG', 'It keeps the background clear and the edges sharp.'], ['Two hundred holiday photos to email', 'JPEG', 'The files are small, and the loss is hard to see.'], ['A waving hand that moves in a chat', 'GIF', 'It can hold several frames.'], ['A scan to be printed in a museum book', 'TIFF', 'Quality matters more than file size.']] } },
    ] },
    { h: 'Improving a photo', b: [
      { table: [['Adjustment', 'What it changes', 'Too much'], ['Brightness', 'Makes every pixel lighter or darker', 'Bright areas lose all detail'], ['Contrast', 'Widens the gap between light and dark', 'Shadows turn solid black'], ['Sharpness', 'Strengthens the edges', 'Edges gain ugly halos']] },
      { key: 'Work on a copy and keep the original. Every change to a raster image can lose something that cannot be recovered.' },
      'It is also a matter of honesty. Brightening an old photo helps people to see it. Removing a person from it changes the record.',
    ] },
  ],
  drill: ['dpi'],
  quick: [
    ['What is a raster graphic made of?', ['Pixels', 'Nodes', 'Paths', 'Handles'], 'It is a grid of coloured squares.', ['Nodes belong to vector graphics.', 'Paths belong to vector graphics.', 'Handles bend the paths in vector graphics.']],
    ['Which format does not support transparency?', ['JPEG', 'PNG', 'GIF', 'TIFF'], 'A clear background becomes a solid colour, usually white.', ['PNG does support it.', 'GIF does support it, but each pixel is either clear or solid.', 'TIFF can support it.']],
    ['What does dpi measure?', ['Dots per inch in print', 'Data stored per image', 'The number of colours in a photo', 'The width of a photo in pixels'], 'On a screen, we use pixels per inch.', ['That is the file size.', 'That is the colour depth.', 'That is part of the resolution in pixels.']],
    ['Why does an enlarged photo look blurred?', ['The same pixels cover a larger area', 'The computer deletes some of the pixels', 'New detail is added between the pixels', 'The number of colours becomes smaller'], 'No new detail is added.', ['The pixels are all there, but each one covers more space.', 'The computer can only guess between pixels. It cannot add real detail.', 'The colours stay the same.']],
    ['Which adjustment widens the difference between light and dark?', ['Contrast', 'Brightness', 'Sharpness', 'Saturation'], 'Brightness moves all the pixels in the same direction.', ['Brightness makes every pixel lighter or darker together.', 'Sharpness makes the edges clearer.', 'Saturation makes the colours stronger or weaker.']],
  ],
  exam: [
    { q: 'State **two** differences between vector and raster graphics.', s: ['Vector graphics are made of nodes and paths, and raster graphics are made of pixels.', 'Vector graphics keep their quality when resized, and raster graphics can lose quality.'] },
    { q: 'An image is 1800 pixels wide. Find the widest it can be printed at 300 dpi, in inches.', s: ['1800 ÷ 300', '6 inches'] },
    { q: 'A designer saves a logo as a JPEG and a white box appears around it on a coloured page. Explain why, and suggest a better format.', s: ['JPEG does not support transparency.', 'Use PNG.'] },
  ],
  terms: [['Raster graphic', 'An image made of a grid of coloured pixels.'], ['Pixel', 'The smallest square of colour in a raster image.'], ['Resolution', 'How closely the dots or pixels of an image are packed.', 'At other times, people give the resolution of a picture as its number of pixels, such as 1,920 by 1,080. That tells you how much detail the picture has. Dots or pixels per inch tell you how sharp it looks at one size.'], ['dpi', 'Dots per inch, used for printing.'], ['ppi', 'Pixels per inch, used for screens.'], ['Transparency', 'The property of letting what is behind show through.']],
},
{
  id: 'video', unit: 4, title: 'Presentations and video', ref: '5.3',
  intro: 'Good slides support a speaker. A good video makes someone want the next second. Both begin on paper.',
  outcomes: ['Plan with a storyboard.', 'Use a slide master for a consistent style.', 'Explain frames and frame rate.', 'Put together a video with text, transitions and sound.'],
  body: [
    { h: 'Plan first', b: [
      'A **storyboard** is a row of quick sketches. Each shows what is seen, what is heard and how long it lasts. Changing a sketch takes a minute. Filming again takes a day.',
      { use: 'order', title: 'One minute of batik', intro: 'Your team is making a one-minute film about a batik artist. Put the work in order.', d: { items: ['Agree on the message and the audience', 'Sketch a storyboard', 'Film the clips and record the sound', 'Put the clips in order and trim them', 'Add titles, transitions and music', 'Export the video and watch it with someone new'], hint: 'What must exist before the next step can begin?', why: 'The last step matters. A new viewer notices what you can no longer see.' } },
    ] },
    { h: 'Slides', b: [
      'The **slide master** holds the fonts, colours, logo and layout for every slide. Change the master once, and the whole presentation follows.',
      { use: 'bins', title: 'Would this slide work?', intro: 'The artist will show the slides in a hall with 200 people.', d: { bins: ['Keep it', 'Change it'], sub: ['helps the audience', 'gets in the way'], end: 'If the audience is reading, they are not listening.', items: [
        { t: 'One large photo and five words', b: 0, why: 'It supports what the speaker says.' },
        { t: 'Pale yellow text on white', b: 1, why: 'The contrast is too low to read.' },
        { t: 'The whole speech typed on the slide', b: 1, why: 'The audience will read ahead.' },
        { t: 'The same heading font on every slide', b: 0, why: 'The slide master makes this easy.' },
        { t: 'Every word flies in with a sound', b: 1, why: 'Movement should direct attention, not compete for it.' }] } },
    ] },
    { h: 'Frames', b: [
      'A video is a series of still images called **frames**. Shown quickly, they look like movement. The **frame rate** is the number of frames shown each second (fps).',
      { use: 'frames', title: 'How smooth is smooth?', intro: 'Watch the badminton shuttlecock at different frame rates.', d: { goals: [
        { q: 'Choose the rate that makes a deliberately **jerky, flick-book** look.', a: [5], why: 'At 5 fps, you can see each separate picture.', hint: 'Look for the lowest rate.' },
        { q: 'The batik film shows slow hand movements and must be a **small file** that still looks natural. Which rate suits it?', a: [25], why: 'About 25 fps is common for film and television. It looks natural, with less than half the frames of a video at 60 fps.', hint: '12 fps still flickers, and 60 fps more than doubles the frames.' },
        { q: 'You are filming a fast badminton rally to study in **slow motion**. File size does not matter.', a: [60], why: 'More frames mean smoother slow motion, but a larger file.', hint: 'You want as many frames as possible.' }] } },
      { key: 'A higher frame rate looks smoother and takes more storage.' },
      { ex: { q: 'A video runs at 30 frames per second for 20 seconds. How many frames does it hold?', steps: ['Multiply the rate by the time.', '30 × 20 = 600.'], a: '600 frames' } },
    ] },
  ],
  drill: ['fps'],
  quick: [
    ['What is a storyboard for?', ['Planning scenes before filming', 'Cutting out the scenes that went wrong', 'Listing the people who made the video', 'Joining the clips after filming'], 'It is quick to change.', ['That is editing, after filming.', 'That is a list of credits.', 'That is editing. A storyboard comes first.']],
    ['What does the slide master control?', ['The style of every slide', 'The words on every slide', 'The order of the slides', 'The notes for the speaker'], 'One change affects the whole presentation.', ['It sets the style. You still type the words on each slide.', 'You set the order in the list of slides.', 'Each slide has its own notes.']],
    ['What is a frame?', ['One still image in a video', 'One second of a video', 'The border around a video', 'A clip between two cuts'], 'Many frames each second look like movement.', ['One second holds many frames, such as 24.', 'Here, a frame is a picture, not an edge.', 'A clip holds many frames.']],
    ['What is the effect of raising the frame rate?', ['Smoother movement and a larger file', 'Sharper pictures and a smaller file', 'A longer video with the same movement', 'Slower movement and a larger file'], 'There are more images to store.', ['Sharpness depends on resolution, and more frames need more space.', 'The length stays the same. More pictures fill each second.', 'The speed stays the same. The movement only looks smoother.']],
    ['Which text is easiest to read on a dark blue slide?', ['White', 'Black', 'Dark green', 'Purple'], 'It has the strongest contrast.', ['Both are dark, so there is little contrast.', 'Both are dark, so the words are hard to see.', 'Purple is too close to dark blue.']],
  ],
  exam: [
    { q: 'Give **two** advantages of using a slide master.', s: ['All slides have a consistent style.', 'A change is made once and applies to every slide.'] },
    { q: 'Explain **one** advantage and **one** disadvantage of using a higher frame rate.', s: ['Movement looks smoother.', 'The file is larger.'] },
    { q: 'A 15-second animation runs at 12 fps. Calculate the number of frames.', s: ['15 × 12', '180 frames'] },
  ],
  terms: [['Storyboard', 'A series of sketches that plan the scenes of a video or presentation.'], ['Slide master', 'A template that sets the style and layout of every slide.'], ['Frame', 'One still image in a video.'], ['Frame rate', 'The number of frames shown each second.'], ['Transition', 'An effect that joins one clip or slide to the next.']],
},
{
  id: 'blocks', unit: 5, title: 'Programming with blocks', ref: '6.1.1 to 6.1.12',
  intro: 'In visual programming, instructions are blocks that fit together. The ideas are the same as in any language: sequence, variables, decisions and loops.',
  outcomes: ['Create, set and change variables.', 'Use if, if-else and nested decisions.', 'Choose between repeat, for, forever, repeat until and while.', 'Find and correct errors.'],
  body: [
    { h: 'Sequence and variables', b: [
      'A **program** is a sequence of instructions. A **variable** is a named place that holds a value, such as `points`. **Initialise** it, by giving it a starting value, before you use it. Otherwise it may still hold the value from last time.',
      { blocks: ['flag', [['set', 'points', 0], ['repeat', 3, [['change', 'points', 5]]], ['say', 'points']]] },
      'This program says 15. The round block `points` inside the **say** block gives the value of the variable, not the word "points".',
      { use: 'blocks', title: 'The heritage trail guide', intro: 'Program a guide who welcomes visitors to a walking trail. Press a block to add it at the yellow line. Press a gap between blocks to choose another place. Press the dotted grip to select a block, then move, copy or delete it.', d: { id: 'guide', backdrop: 'room', sprites: { guide: { x: -60, y: -40, r: 30, fixed: true } }, vars: { visitors: 0, fee: 0 }, watch: ['visitors', 'fee'], palette: ['flag', 'say', 'sayfor', 'ask', 'wait', 'repeat', 'if', 'ifelse', 'set', 'change', 'calc'], conds: ['>'], presets: { say: ['Welcome!'], ask: ['How many visitors?'], calc: ['fee', 'visitors', '*', 3], sayfor: ['Welcome!', 2] }, start: { guide: [['flag', []]] }, goals: [
        { q: 'When the flag is clicked, **ask** "How many visitors?" Then **set** `visitors` to `answer`.', hint: 'Add "ask", then "set visitors to". Type the word answer in the white box.', why: 'The answer is now kept in a variable, so it can be used later.', a: { guide: [['flag', [['ask', 'How many visitors?'], ['set', 'visitors', 'answer']]]] }, test: (T) => [4, 11].every((n) => +T({ answers: [String(n)] }).vars.visitors === n) },
        { q: 'Each visitor pays $3. Work out `fee`, then **say** the words "The fee is $" **joined** with `fee`.', hint: 'Use "set fee to visitors * 3", then "say". Choose "join" in the say block: put the words "The fee is $" in the first space and the variable fee in the second.', why: 'The program works for any number of visitors.', a: { guide: [['flag', [['ask', 'How many visitors?'], ['set', 'visitors', 'answer'], ['calc', 'fee', 'visitors', '*', 3], ['say', 'The fee is $[fee]']]]] }, test: (T) => [4, 11].every((n) => { const M = T({ answers: [String(n)] }); return +M.vars.fee === n * 3 && String(M.said.at(-1)).includes(String(n * 3)); }) },
        { q: 'Groups of **more than 10** pay only $2 each. Use **if-else** to choose the right fee.', hint: 'Put "set fee to visitors * 2" in the first part and "set fee to visitors * 3" in the else part. The condition is visitors > 10.', why: 'Your program was tested on both sides, and at exactly 10. The edge of a rule is where mistakes hide.', a: { guide: [['flag', [['ask', 'How many visitors?'], ['set', 'visitors', 'answer'], ['ifelse', ['>', 'visitors', 10], [['calc', 'fee', 'visitors', '*', 2]], [['calc', 'fee', 'visitors', '*', 3]]], ['say', 'The fee is $[fee]']]]] }, test: (T) => [[4, 12], [10, 30], [11, 22]].every(([n, f]) => { const M = T({ answers: [String(n)] }); return +M.vars.fee === f && String(M.said.at(-1)).includes(String(f)); }) }] } },
    ] },
    { h: 'Loops', b: [
      { table: [['Loop', 'Use it when'], ['Repeat 10', 'You know how many times'], ['For index from 0 to 4', 'You also need the count itself. This one counts 0, 1, 2, 3, 4'], ['Forever', 'It should never stop by itself'], ['Repeat until', 'It should stop when something becomes **true**'], ['While', 'It should go on as long as something **stays true**']] },
      'Scratch has **repeat**, **forever** and **repeat until**. MakeCode, for the micro:bit, has **repeat**, **forever**, **for** and **while**. When a block is missing, you can build the same idea: in Scratch, a variable that changes by 1 inside **repeat** does the job of **for**.',
      { use: 'match', title: 'Choose the loop', intro: 'Match each job to the best loop.', d: { hint: 'Do you know the number of times? If not, what ends it?', pairs: [['Play a drum beat exactly 8 times', 'Repeat', 'The number is known.'], ['Show 0, 1, 2, 3 and 4 in turn on a micro:bit', 'For', 'The loop counts for you.'], ['Make clouds drift for the whole game', 'Forever', 'It never ends by itself.'], ['Walk until you touch the gate', 'Repeat until', 'It stops when the condition becomes true.']] } },
      { use: 'blocks', title: 'Fly the kite', intro: 'A windy afternoon at Marina Barrage. The stage is 480 wide and 360 high, with (0, 0) in the middle. The sun is a sprite too, so the kite can touch it.', d: { id: 'kite', backdrop: 'sky', axes: true, sprites: { kite: { x: -180, y: -100, r: 24, fixed: true } }, zones: { sun: [120, 60, 200, 140, '#ffd23f', 'round'] }, vars: { count: 0 }, watch: ['count'], palette: ['flag', 'goto', 'addx', 'addy', 'say', 'wait', 'repeat', 'until', 'forever', 'if', 'set', 'change'], start: { kite: [['flag', [['goto', -180, -100]]]] }, presets: { until: [['touch', 'sun']], if: [['touch', 'edge']] }, goals: [
        { q: 'Make the kite rise. **Repeat 20** times: change y by 10.', hint: 'Add "repeat", set it to 20, and put "change y by 10" inside.', why: '20 steps of 10 is 200, so y went from −100 to 100.', a: { kite: [['flag', [['goto', -180, -100], ['repeat', 20, [['addy', 10]]]]]] }, test: (T) => Math.abs(T({ secs: 4 }).sprites.kite.y - 100) < 1 },
        { q: 'Now make it drift to the right **until** it touches the **sun**, and then say "Whoosh!"', hint: 'After the first loop, add "repeat until touching sun" with "change x by 5" inside. The "say" block goes after the loop.', why: 'You did not need to work out the number of steps. The condition decided when to stop.', a: { kite: [['flag', [['goto', -180, -100], ['repeat', 20, [['addy', 10]]], ['until', ['touch', 'sun'], [['addx', 5]]], ['say', 'Whoosh!']]]] }, test: (T) => { const M = T({ secs: 8 }); return M.touching('kite', 'sun') && M.said.length > 0 && M.sprites.kite.x < 160; } },
        { q: 'Count the steps to the sun. Set `count` to 0 at the start, and change it by 1 each time the kite drifts.', hint: 'Put "set count to 0" near the top, and "change count by 1" inside the "repeat until" loop.', why: 'A counter starts at 0 and grows inside the loop. You will use this pattern again and again.', a: { kite: [['flag', [['set', 'count', 0], ['goto', -180, -100], ['repeat', 20, [['addy', 10]]], ['until', ['touch', 'sun'], [['addx', 5], ['change', 'count', 1]]], ['say', 'Whoosh!']]]] }, test: (T, P) => { const M = T({ secs: 8 }); return M.vars.count > 5 && M.touching('kite', 'sun') && JSON.stringify(P).includes('["set","count",0]'); } }] } },
    ] },
    { h: 'Finding errors', b: [
      'An error in a program is called a **bug**. The best tool for finding one is a clear question: what did I expect, and what happened?',
      { blocks: ['flag', [['repeat', 5, [['set', 'score', 0], ['change', 'score', 2]]], ['say', 'score']]] },
      { ex: { q: 'The programmer expected this script to say 10, but it says 2. Why?', steps: ['Follow the script by hand. On the first pass, score becomes 0 and then 2.', 'On the second pass, score is set to 0 again.', 'The last pass leaves 2.'], a: 'The "set" block is inside the loop. Move it above the loop, so that it runs only once.' } },
      { use: 'order', title: 'A method for debugging', intro: 'Put the steps in order.', d: { items: ['Make the fault happen again', 'Say what you expected and what happened instead', 'Follow the blocks by hand, watching the variables', 'Change one thing', 'Run the same test again'], hint: 'You cannot fix what you cannot repeat. Change something only after you have a reason.', why: 'If you change five things at once, you will not know which one worked.' } },
    ] },
  ],
  drill: ['readblocks'],
  quick: [
    ['What does it mean to initialise a variable?', ['Give it a starting value', 'Give it a name for the first time', 'Show its value on the stage', 'Add 1 to its value'], 'Without it, an old value may remain.', ['Making the variable gives it a name. Initialising gives it a value.', 'That is a "show variable" block.', 'That is a change to a value that is already there.']],
    ['Which loop should be used to play a sound exactly 6 times?', ['Repeat', 'Forever', 'Repeat until', 'Wait until'], 'The number is known.', ['Forever does not stop at 6.', 'This waits for a condition, but here you know the number.', 'Wait until only pauses the script once.']],
    ['A variable starts at 4. "Change by 3" runs twice. What is its value?', ['10', '7', '6', '12'], '4 + 3 + 3 = 10.', ['That is after one change. There are two.', 'Two changes of 3 make 6, but the variable started at 4.', '"Change by" adds. It does not multiply.']],
    ['When does "repeat until touching wall" stop?', ['When the sprite touches the wall', 'When the sprite stops touching the wall', 'Just before the sprite touches the wall', 'After the sprite has tried 10 times'], 'The loop ends when the condition becomes true.', ['The loop stops when the condition becomes true, not when it ends.', 'The sprite must touch the wall for the condition to be true.', 'No number is given. The loop waits for the condition.']],
    ['x = 10. Which condition is true?', ['x = 10 or x > 20', 'x > 10', 'x < 10', 'x > 5 and x > 10'], 'With "or", one true part is enough.', ['10 is not greater than 10.', '10 is not less than 10.', 'Both parts must be true, and x > 10 is false.']],
  ],
  exam: [
    { q: 'State the value of `total` when this script ends, and show your working.', blocks: ['flag', [['set', 'total', 2], ['repeat', 4, [['change', 'total', 3]]]]], s: ['4 × 3 = 12 is added.', '14'] },
    { q: 'Describe a script for an entrance gate that asks for an age and says "Free" if it is under 7, and "Please pay" otherwise.', s: ['Asks for the age and uses the answer.', 'Uses if-else with the condition answer < 7.', 'Says the right message in each part.'] },
    { q: 'Explain the difference between "repeat until" and "forever".', s: ['"Repeat until" stops when its condition becomes true.', '"Forever" does not stop by itself.'] },
  ],
  terms: [['Program', 'A sequence of instructions for a computer.'], ['Variable', 'A named place in memory that holds a value.'], ['Initialise', 'To give a variable its starting value.'], ['Selection', 'Choosing which instructions to run, using a condition.'], ['Iteration', 'Repeating instructions with a loop.'], ['Condition', 'A statement that is either true or false.'], ['Bug', 'An error in a program.']],
},
{
  id: 'lists', unit: 5, title: 'Lists and custom blocks', ref: '6.1.13, 6.1.14',
  intro: 'A list keeps many values under one name. A custom block keeps many instructions under one name. Both let you think bigger.',
  outcomes: ['Create a list, and add, insert, replace and delete items.', 'Check whether a list contains an item.', 'Create a custom block and use it more than once.'],
  body: [
    { h: 'Lists', b: [
      'A **list** (or array) holds items in order. Each item has a position, called its **index**. In Scratch the first index is 1. In many other languages, such as Python, it is 0.',
      { table: [['Block', 'If toys is: kite, drum, top'], ['add ball to toys', 'kite, drum, top, ball'], ['insert ball at 2 of toys', 'kite, ball, drum, top'], ['delete 1 of toys', 'drum, top'], ['replace item 3 of toys with ball', 'kite, drum, ball'], ['toys contains drum?', 'true']] },
      { key: 'When an item is deleted, everything after it moves up one place.' },
      { use: 'blocks', title: 'Performers\' line-up', intro: 'You run the show at a community arts evening. The list `acts` holds the running order.', d: { id: 'acts', backdrop: 'stagehall', sprites: { guide: { x: -150, y: -80, r: 30, fixed: true } }, lists: { acts: ['Lion dance', 'Ukulele', 'Magic'] }, vars: { n: 0, item: '' }, watch: ['acts'], palette: ['flag', 'say', 'sayfor', 'wait', 'repeat', 'if', 'ifelse', 'set', 'change', 'ladd', 'lins', 'ldel', 'lset', 'lget', 'llen'], conds: ['has', '>'], presets: { ladd: ['Poetry', 'acts'], lins: ['Poetry', 1, 'acts'], ldel: [1, 'acts'], lset: [1, 'acts', 'Poetry'], lget: ['item', 'n', 'acts'], llen: ['n', 'acts'], if: [['has', 'acts', 'Magic']], ifelse: [['has', 'acts', 'Magic']], sayfor: ['item', 1], repeat: [4] }, start: { guide: [['flag', []]] }, goals: [
        { q: 'A poet wants to perform **last**. Add "Poetry" to the end. Then the ukulele player is ill: replace **item 2** with "Drums".', hint: 'Use "add Poetry to acts", then "replace item 2 of acts with Drums".', why: 'The order is now Lion dance, Drums, Magic, Poetry.', a: { guide: [['flag', [['ladd', 'Poetry', 'acts'], ['lset', 2, 'acts', 'Drums']]]] }, test: (T) => T({ secs: 2 }).lists.acts.join().toLowerCase() === 'lion dance,drums,magic,poetry' },
        { q: 'Announce every act in order. **Set** `n` to 1. Then **repeat 4** times: set `item` to item n of acts, say `item` for 1 second, and change `n` by 1.', hint: 'Put "set n to 1" before the loop. Inside "repeat 4", put three blocks: "set item to (item n of acts)", "say item for 1 seconds" and "change n by 1".', why: 'The counter `n` became the index. This is the usual way to visit every item in a list.', a: { guide: [['flag', [['ladd', 'Poetry', 'acts'], ['lset', 2, 'acts', 'Drums'], ['set', 'n', 1], ['repeat', 4, [['lget', 'item', 'n', 'acts'], ['sayfor', 'item', 1], ['change', 'n', 1]]]]]] }, test: (T) => T({ secs: 9 }).said.join().toLowerCase().includes('lion dance,drums,magic,poetry') },
        { q: 'The number of acts will change every year. Set `n` to the **length** of acts, and say "There are ", then `n`, then " acts", using **join**.', hint: 'Add "set n to length of acts" and then the "say" block, after the loop. A join has two spaces, so put a second join inside the first one.', why: 'The program counts for itself, so nobody has to remember to update a number.', a: { guide: [['flag', [['ladd', 'Poetry', 'acts'], ['lset', 2, 'acts', 'Drums'], ['set', 'n', 1], ['repeat', 4, [['lget', 'item', 'n', 'acts'], ['sayfor', 'item', 1], ['change', 'n', 1]]], ['llen', 'n', 'acts'], ['say', 'There are [n] acts']]]] }, test: (T, P) => /there are 4 acts/i.test(T({ secs: 9 }).said.join()) && JSON.stringify(P).includes('"llen"') }] } },
      'Lists can also be joined: go through the second list with a loop, and add each item to the first.',
    ] },
    { h: 'Custom blocks', b: [
      'When the same blocks appear more than once, give them a name. A **custom block** (or function) is defined once and used many times.',
      { use: 'blocks', title: 'Drum pattern', intro: 'A drum troupe repeats one pattern through the whole song.', d: { id: 'drum', backdrop: 'stagehall', sprites: { drum: { x: 0, y: -60, r: 26, size: 220, fixed: true } }, mine: ['pattern'], costumes: ['drum', 'drumlit'], palette: ['flag', 'define', 'call', 'sound', 'costume', 'wait', 'repeat', 'say'], presets: { sound: ['drum'], wait: [0.2] }, start: { drum: [['flag', []], ['define', 'pattern', [['sound', 'drum'], ['wait', 0.2]]]] }, goals: [
        { q: 'The block **pattern** plays one drum beat. Use it **three times** in the main script, with a loop.', hint: 'Press the gap under "when green flag clicked". Add "repeat 3" and put the "pattern" block inside.', why: 'The main script now says what happens. The definition says how.', a: { drum: [['flag', [['repeat', 3, [['call', 'pattern']]]]], ['define', 'pattern', [['sound', 'drum'], ['wait', 0.2]]]] }, test: (T, P) => T({ secs: 6 }).sounds.join() === 'drum,drum,drum' && JSON.stringify(P).includes('["call","pattern"]') },
        { q: 'Change the pattern to **drum, drum, bell**. Edit only the definition.', hint: 'In the "define pattern" script, add another "start sound drum" and then "start sound bell", with short waits between them.', why: 'You changed one place, and all three uses changed. That is the power of a custom block.', a: { drum: [['flag', [['repeat', 3, [['call', 'pattern']]]]], ['define', 'pattern', [['sound', 'drum'], ['wait', 0.2], ['sound', 'drum'], ['wait', 0.2], ['sound', 'bell'], ['wait', 0.2]]]] }, test: (T) => T({ secs: 9 }).sounds.join() === Array(3).fill('drum,drum,bell').join() }] } },
      { ex: { q: 'Give two reasons to use a custom block.', steps: ['Think about reading the program.', 'Think about changing it.'], a: 'The main script is shorter and easier to read, and a change is made in only one place.' } },
    ] },
  ],
  drill: ['blocklist', 'readblocks'],
  quick: [
    ['A list holds red, blue, green. What is item 2 in Scratch?', ['blue', 'green', 'red', '2'], 'Scratch counts from 1.', ['Scratch starts to count at 1, so green is item 3.', 'Red is item 1 in Scratch. It would be index 0 in Python.', '2 is the position, not the item.']],
    ['A list holds a, b, c. Item 1 is deleted. What is item 1 now?', ['b', 'a', 'c', 'nothing: item 1 stays empty'], 'The other items move up.', ['The value a has been deleted.', 'b comes before c, so b moves into the first place.', 'Scratch leaves no gap. The other items move up.']],
    ['Which block checks whether a name is in a list?', ['contains', 'insert', 'length', 'replace'], 'It is true or false.', ['Insert puts a new item into the list.', 'Length counts the items.', 'Replace changes one item.']],
    ['Why use a list instead of 30 variables?', ['One loop can work through every item', 'A list always takes up less memory', 'A variable cannot hold a name', 'A list sorts its items by itself'], 'The index can come from the loop.', ['It still stores all 30 values.', 'A variable can hold text, but only one value at a time.', 'Items stay in the order in which you add them.']],
    ['What is the benefit of a custom block used five times?', ['A change is made in one place', 'The program runs five times as fast', 'Other blocks cannot use the same variables', 'The code inside it cannot have a mistake'], 'All five uses follow the definition.', ['The same steps still run each time.', 'Variables made for all sprites can still be used.', 'A mistake can still happen, but you only fix it once.']],
  ],
  exam: [
    { q: 'The list `queue` holds Ana, Ben, Chen. State the list after each step, in order.\n(a) add Dev to queue\n(b) delete 1 of queue\n(c) insert Eli at 2 of queue', s: ['(a) Ana, Ben, Chen, Dev', '(b) Ben, Chen, Dev', '(c) Ben, Eli, Chen, Dev'] },
    { q: 'Describe a script that says every item in a list called `songs`, however long the list is.', s: ['Uses a loop that runs as many times as the length of the list.', 'Uses a counter as the index, increasing by 1 each time.', 'Says the item at that index.'] },
  ],
  terms: [['List', 'An ordered collection of values under one name.'], ['Index', 'The position of an item in a list.'], ['Custom block', 'A block that you define yourself from other blocks.'], ['Function', 'A named set of instructions that can be used many times.']],
},
{
  id: 'games', unit: 5, title: 'Making games', ref: '6.2',
  intro: 'A game brings everything together: coordinates, events, decisions, variables and many scripts at once. It also asks a design question. What makes it fun, and fair?',
  outcomes: ['Place and move sprites with coordinates and directions.', 'Respond to keys and clicks.', 'Detect when sprites touch.', 'Send messages between sprites.', 'Improve a game by testing it with people.'],
  body: [
    { h: 'The stage', b: [
      'The **stage** is 480 steps wide and 360 high. The centre is (0, 0). Moving right makes x larger, and moving up makes y larger. **Direction** 0 is up, 90 is right, 180 is down and −90 is left.',
      { table: [['Position', 'x', 'y'], ['Centre', '0', '0'], ['Top right corner', '240', '180'], ['Bottom left corner', '−240', '−180']] },
      'Code belongs to a **sprite** or to the stage. Many scripts can run **at the same time**, each started by its own **event**: the flag, a key, a click or a message.',
    ] },
    { h: 'A chapteh game', b: [
      'Chapteh is a feathered shuttlecock that players keep in the air with their feet. The plan has two sprites:',
      { table: [['Sprite', 'What it does'], ['foot', 'Moves left and right with the arrow keys'], ['chapteh', 'Falls. If it touches the foot, it bounces up and scores a point. If it reaches the ground, the game is over']] },
      { use: 'blocks', title: 'Keep it up!', intro: 'Choose a sprite at the top of the script area, and build its code. The ground is a sprite too, so the chapteh can touch it. Use the arrow buttons or your keyboard to play.', d: { id: 'chapteh', backdrop: 'court', sprites: { foot: { x: 0, y: -100, r: 30, fixed: true }, chapteh: { x: 0, y: 140, r: 16, fixed: true } }, zones: { ground: [-240, -180, 240, -135, '#8a5a2b33'] }, vars: { score: 0, speed: 0 }, watch: ['score'], pads: ['left', 'right'], messages: ['game over'], edit: 'foot', palette: ['flag', 'key', 'msg', 'goto', 'addx', 'addy', 'say', 'show', 'hide', 'sound', 'forever', 'repeat', 'until', 'if', 'ifelse', 'wait', 'stop', 'send', 'set', 'change', 'random'], presets: { key: ['left'], random: ['speed', 6, 10], if: [['touch', 'foot']], until: [['touch', 'ground']], addx: [20], goto: [0, 140] }, start: { foot: [['flag', [['goto', 0, -100]]], ['key', 'right', [['addx', 20]]]], chapteh: [['flag', [['goto', 0, 140], ['set', 'score', 0], ['set', 'speed', 0], ['forever', [['addy', 'speed'], ['change', 'speed', -0.3]]]]]] }, goals: [
        { q: 'The **foot** can move right but not left. Add a script for the **left** key.', hint: 'Add "when left arrow key pressed", then "change x by" with a negative number.', why: 'Each key has its own event and its own script.', a: { foot: [['flag', [['goto', 0, -100]]], ['key', 'right', [['addx', 20]]], ['key', 'left', [['addx', -20]]]] }, test: (T) => T({ secs: 1, keys: [[0.3, 0.4, 'left']] }).sprites.foot.x < 0 && T({ secs: 1, keys: [[0.3, 0.4, 'right']] }).sprites.foot.x > 0 },
        { q: 'Choose the **chapteh**. Inside its forever loop: **if** it touches the foot, set `speed` to 9 and change `score` by 1.', hint: 'The chapteh already falls faster and faster, because `speed` drops a little in each loop. Add "if touching foot" at the end of the forever loop, with "set speed to 9" and "change score by 1" inside.', why: 'A positive speed sends it up, and then gravity slows it again. You have built simple physics from two blocks.', a: { foot: [['flag', [['goto', 0, -100]]], ['key', 'right', [['addx', 20]]], ['key', 'left', [['addx', -20]]]], chapteh: [['flag', [['goto', 0, 140], ['set', 'score', 0], ['set', 'speed', 0], ['forever', [['addy', 'speed'], ['change', 'speed', -0.3], ['if', ['touch', 'foot'], [['set', 'speed', 9], ['change', 'score', 1]]]]]]]] }, test: (T) => { let top = -200; const M = T({ secs: 6, each: (m) => { if (m.vars.score > 0) top = Math.max(top, m.sprites.chapteh.y); } }); return M.vars.score >= 2 && M.vars.score < 12 && top > -20; } },
        { q: 'End the game. In the same loop: **if** the chapteh touches the **ground**, broadcast "game over". Then make the **foot** say "Good try!" when it receives the message.', hint: 'On the chapteh, add "if touching ground" with "broadcast game over" inside. On the foot, add "when I receive game over" with "say Good try!".', why: 'One sprite noticed, and another responded. Messages let sprites work together without knowing about each other\'s code.', a: { foot: [['flag', [['goto', 0, -100]]], ['key', 'right', [['addx', 20]]], ['key', 'left', [['addx', -20]]], ['msg', 'game over', [['say', 'Good try!']]]], chapteh: [['flag', [['goto', 0, 140], ['set', 'score', 0], ['set', 'speed', 0], ['forever', [['addy', 'speed'], ['change', 'speed', -0.3], ['if', ['touch', 'foot'], [['set', 'speed', 9], ['change', 'score', 1]]], ['if', ['touch', 'ground'], [['send', 'game over']]]]]]]] }, test: (T) => { const out = T({ secs: 5, keys: [0, 1, 2, 3, 4, 5].map((k) => [0.1 + k / 10, 0.15 + k / 10, 'right']).map(([a, b, k]) => [Math.round(a * 30) / 30, Math.round(b * 30) / 30, k]) }); const ok = T({ secs: 5 }); return out.sent.includes('game over') && out.said.length > 0 && !ok.sent.includes('game over'); } }], next: 'Make it yours: a random sideways drift, a sound for each kick, or a harder level after 10 points.' } },
    ] },
    { h: 'Design it well', b: [
      { ul: ['**Costumes** change how a sprite looks. Switching between two costumes makes it seem to move.', '**Backdrops** change the scene, for example between the start screen and the game.', '**Sounds** can come from the library, or you can record, trim and adjust your own.', '**Speech bubbles** and **ask** let the game talk with the player.'] },
      { use: 'bins', title: 'Is it a good game?', intro: 'Three friends tested the game. Sort their comments.', d: { bins: ['Fix the code', 'Improve the design'], sub: ['it does something wrong', 'it works, but could be better'], end: 'Testers tell you what they felt. You decide what to change.', items: [
        { t: '"The score did not go back to 0 when I played again."', b: 0, why: 'The variable is not initialised.' },
        { t: '"I did not know which keys to use."', b: 1, why: 'Show instructions at the start.' },
        { t: '"My little brother found it too fast and gave up."', b: 1, why: 'An easy level lets more people play.' },
        { t: '"The foot went off the screen and never came back."', b: 0, why: 'The movement needs a limit.' },
        { t: '"Red and green look the same to me."', b: 1, why: 'Use shapes as well as colours, so that everyone can play.' }] } },
    ] },
  ],
  drill: ['coords', 'readblocks'],
  quick: [
    ['Where is the point (0, 180) on the stage?', ['Top centre', 'Centre', 'Right edge', 'Bottom centre'], 'x is 0, and y is as large as it can be.', ['The centre is (0, 0).', 'The right edge has x = 240.', 'The bottom is y = −180.']],
    ['Which event should move a sprite when a player uses the keyboard?', ['When key pressed', 'When flag clicked', 'When this sprite clicked', 'When I receive message1'], 'The key press starts the script.', ['This runs once, when the game starts.', 'This needs a click on the sprite.', 'This waits for a message from a script, not a key.']],
    ['What does "broadcast" do?', ['Sends a message that can start other scripts', 'Shows a speech bubble next to the sprite', 'Moves every sprite to the same place', 'Stops all of the other scripts'], 'Any sprite can listen for it.', ['That is the "say" block.', 'Broadcast moves nothing. A script that receives it might.', 'That is "stop other scripts in sprite".']],
    ['How do two costumes make a bird seem to flap?', ['By switching between them quickly', 'By showing both at the same time', 'By moving the sprite up and down', 'By using one costume for each player'], 'It works like the frames of a video.', ['A sprite can show only one costume at a time.', 'That makes it rise and fall, but its wings stay still.', 'Both costumes belong to the same bird.']],
    ['A sprite points in direction 180. Which way will it move?', ['Down', 'Up', 'Left', 'Right'], '0 is up, 90 is right and 180 is down.', ['Up is 0.', 'Left is −90.', 'Right is 90.']],
  ],
  exam: [
    { q: 'A sprite starts at (−50, 20). Its x changes by 30, and then its y changes by −60. State its new position.', s: ['x = −20', 'y = −40'] },
    { q: 'In a game, a player must catch falling mangoes in a basket. Describe the scripts needed for the **mango**.', s: ['Start at the top, at a random x position.', 'Repeat: change y by a negative number.', 'If touching the basket, increase the score and return to the top.'] },
    { q: 'Explain why messages are useful in a game with several sprites.', s: ['One sprite can tell others that something has happened.', 'Each sprite can respond with its own script.'] },
  ],
  terms: [['Sprite', 'An object on the stage that has its own code.'], ['Stage', 'The area where the program is shown.'], ['Event', 'Something that starts a script, such as a key press.'], ['Costume', 'One of the pictures that a sprite can wear.'], ['Backdrop', 'A picture shown on the stage behind the sprites.'], ['Broadcast', 'To send a message that can start scripts in any sprite.']],
},
{
  id: 'micro', unit: 5, title: 'Microcontrollers', ref: '6.3',
  intro: 'A microcontroller is a tiny computer that can feel light, heat and movement, and act on the world. This is where code leaves the screen.',
  outcomes: ['Describe how a program is loaded onto a microcontroller.', 'Read built-in inputs and control built-in outputs.', 'Use pins for external inputs and outputs.', 'Design a prototype that helps someone.'],
  body: [
    { h: 'A computer that senses', b: [
      { table: [['', 'Built in', 'Connected to pins'], ['Inputs', 'Buttons, light, temperature, accelerometer, compass, timer, radio', 'Push buttons, potentiometers, ultrasonic, motion and infrared sensors'], ['Outputs', 'LED display, radio', 'LEDs, LED strips, motors, buzzers']] },
      { use: 'order', title: 'From screen to board', intro: 'Put the steps in order.', d: { items: ['Write the program in MakeCode', 'Test it in the simulator', 'Connect the board to the computer with a USB cable', 'Download the program to the board', 'Unplug the cable and use a battery'], hint: 'Test before you download.', why: 'Once it is loaded, the program stays on the board and starts whenever there is power.' } },
      { key: 'Most microcontroller programs repeat the same three steps forever: sense, decide, act.' },
    ] },
    { h: 'A light for the ride home', b: [
      'Cycling at East Coast Park after sunset is safer with a light. Build one that knows when it is dark. The sliders below stand in for the real sensors.',
      { use: 'blocks', title: 'Bicycle light', intro: 'Press Run, then move the sliders and watch the board.', d: { id: 'bike', kind: 'board', dials: { 'light level': [0, 255, 120], tilt: [-90, 90, 0] }, parts: { P0: 'rear LED', P1: 'buzzer' }, pads: ['A', 'B'], vars: { rides: 0 }, sensors: ['light level', 'tilt', 'rides'], palette: ['start', 'always', 'button', 'icon', 'num', 'clear', 'pin', 'pause', 'if', 'ifelse', 'repeat', 'set', 'change'], conds: ['>', 'held'], presets: { ifelse: [['<', 'light level', 50]], if: [['>', 'tilt', 40]], pin: ['P0', 1], num: ['rides'], change: ['rides', 1] }, start: { board: [['always', []]] }, goals: [
        { q: 'Inside **forever**: if `light level` is **less than 50**, turn on **P0** (write 1). Otherwise, turn it off (write 0).', hint: 'Add "if then else" and compare light level < 50. Put "digital write pin P0 to 1" in the first part, and "to 0" in the else part.', why: 'Sense, decide, act. Without the else part, the light would never go off again.', a: { board: [['always', [['ifelse', ['<', 'light level', 50], [['pin', 'P0', 1]], [['pin', 'P0', 0]]]]]] }, test: (T) => T({ secs: 1, sensors: { 'light level': 20 } }).pins.P0 > 0 && !(T({ secs: 1, sensors: { 'light level': 200 } }).pins.P0 > 0) && T({ secs: 2, sensors: { 'light level': 20 }, each: (m, t) => { if (t > 1) m.sensors['light level'] = 200; } }).pins.P0 === 0 },
        { q: 'Turn signal: **if** the **rotation (°) roll** is **greater than 40**, **show arrow North**. Otherwise, clear the screen.', hint: 'Add a second "if then else" after the first one, inside forever. Compare rotation (°) roll > 40, and put "show arrow North" in the first part and "clear screen" in the else part. Here, you get "show arrow" by adding "show icon" and choosing North.', why: 'The accelerometer senses how the board is tilted. A lean of the wrist becomes a signal.', a: { board: [['always', [['ifelse', ['<', 'light level', 50], [['pin', 'P0', 1]], [['pin', 'P0', 0]]], ['ifelse', ['>', 'tilt', 40], [['icon', 'arrow']], [['clear']]]]]] }, test: (T) => T({ secs: 1, sensors: { tilt: 60 } }).leds === ICONS.arrow && T({ secs: 1, sensors: { tilt: 0 } }).leds !== ICONS.arrow && T({ secs: 1, sensors: { 'light level': 20 } }).pins.P0 > 0 },
        { q: 'Count your rides. When **button A** is pressed, change `rides` by 1 and show `rides`.', hint: 'Add a new event, "on button A pressed". Put "change rides by 1" and "show number rides" in it.', why: 'A button starts its own script while the forever loop carries on.', a: { board: [['always', [['ifelse', ['<', 'light level', 50], [['pin', 'P0', 1]], [['pin', 'P0', 0]]], ['ifelse', ['>', 'tilt', 40], [['icon', 'arrow']], [['clear']]]]], ['button', 'A', [['change', 'rides', 1], ['num', 'rides']]]] }, test: (T) => { const M = T({ secs: 3, keys: [[0.5, 0.6, 'A'], [1.5, 1.6, 'A']] }); return +M.vars.rides === 2 && M.shownLeds.includes('2'); } }], next: 'The count vanishes quickly, because the forever loop clears the screen. How could you keep it visible for a second? You could also make the light blink.' } },
    ] },
    { h: 'Design for a person', b: [
      'A **prototype** is a first version that you make in order to learn. Start with a person, not with a sensor.',
      { use: 'match', title: 'Which sensor?', intro: 'Four neighbours, four problems. Match each to an input.', d: { hint: 'What has to be measured: distance, movement, temperature or a turn of the hand?', pairs: [['A lamp that a man with weak hands can dim by turning a large knob', 'Potentiometer', 'It gives a value that changes as it is turned.'], ['A stick that warns a blind woman of a low branch', 'Ultrasonic sensor', 'It measures distance with sound.'], ['A corridor light that comes on when someone walks by at night', 'Motion sensor', 'It notices movement.'], ['An alert when a baby\'s room is too warm', 'Temperature sensor', 'It is built into the board.']] } },
      { ex: { q: 'Plan the sense, decide and act steps for a device that reminds a family to close the fridge.', steps: ['Sense: which input shows that the door is open? A light sensor inside the fridge.', 'Decide: is it bright for more than 30 seconds?', 'Act: sound a buzzer.'], a: 'Light sensor; if the light level stays high for 30 seconds; play a tone until it is dark again.' } },
      'Test it with the person it is for. Watch quietly. The moment when they hesitate will teach you the most.',
    ] },
  ],
  drill: ['readblocks'],
  quick: [
    ['Which is an output?', ['A buzzer', 'A light sensor', 'A button', 'A compass'], 'It acts on the world.', ['A light sensor measures, so it is an input.', 'A button tells the board that it was pressed, so it is an input.', 'A compass measures direction, so it is an input.']],
    ['What are the three repeating steps of most microcontroller programs?', ['Sense, decide, act', 'Start, wait, stop', 'Input, output, power', 'Test, fix, download'], 'They usually run in a forever loop.', ['Waiting is not deciding. The program must read a sensor and choose.', 'Power is needed, but it is not a step in the program.', 'Those are steps for the programmer, not for the program.']],
    ['Which built-in sensor detects tilting?', ['Accelerometer', 'Compass', 'Light sensor', 'Microphone'], 'It senses movement and the direction of gravity.', ['A compass senses direction, such as north.', 'It measures brightness.', 'It measures sound.']],
    ['Why test in the simulator first?', ['Mistakes are quick to find and nothing is damaged', 'The simulator corrects the mistakes in the program', 'A program cannot be downloaded without a simulator', 'It proves that the wires are connected correctly'], 'You can try extreme values with a slider.', ['It shows you what happens. You must correct the mistakes.', 'You can download without testing, but it is a risk.', 'It cannot see your real wires.']],
    ['What are pins used for?', ['Connecting external parts', 'Charging the battery', 'Storing the program', 'Joining the board to Wi-Fi'], 'LEDs, motors and sensors can be attached.', ['The battery has its own connector.', 'The program is kept in the memory of the board.', 'Pins send signals to parts such as LEDs.']],
  ],
  exam: [
    { q: 'A device waters a plant when the soil is dry. Identify a suitable input, the decision and a suitable output.', s: ['Input: a soil moisture sensor.', 'Decision: is the moisture below a set level?', 'Output: a pump (or motor).'] },
    { q: 'Describe how a program written on a computer is placed on a microcontroller.', s: ['Connect the board, for example with a USB cable.', 'Download (transfer) the program to the board.'] },
    { q: 'A program turns on a fan when the temperature is above 30, but the fan never turns off. Explain the likely error and how to correct it.', s: ['There is no instruction for when the temperature is 30 or below.', 'Add an else part that turns the fan off, inside the forever loop.'] },
  ],
  terms: [['Microcontroller', 'A small computer on one chip, used to control a device.'], ['Sensor', 'An input that measures something in the surroundings.'], ['Actuator', 'An output that acts on the world, such as a motor.'], ['Accelerometer', 'A sensor that detects movement and tilt.'], ['Pin', 'A connection point for external parts.'], ['Prototype', 'An early version made for testing ideas.'], ['Simulator', 'A program that imitates a device so that code can be tested.']],
},
];
const CASES = {
  parts: { t: 'Two laptops, one budget', alt: 'Kaya compares two opened laptops on a table in a school film club room, with cameras and a clapperboard beside her.', p: 'The film club has saved enough for one new laptop. A shop offers two. Both are silver, both have a 14-inch screen, and one costs twice as much. The seller says that the expensive one is "just better".', q: 'Which questions would you ask before spending the club\'s money?', a: 'What will it be used for? Then ask about the parts that matter for that work: the CPU, GPU, memory and storage. "Better" means nothing until you know what it is for.' },
  io: { t: 'Thirty seconds in a photo booth', alt: 'Kaya and two friends squeeze into a colourful photo booth, with a cutaway showing the camera, the computer and the printer inside.', p: 'Three friends squeeze into a booth, drop in some coins and press a button. Lights flash four times. Thirty seconds later, a strip of photos falls into the tray, with a frame of stars around each one.', q: 'What did the machine need to be told, and what did it work out for itself?', a: 'It was told the number of coins, the button you pressed and the image from the camera. It worked out whether you had paid enough and how to crop, brighten and frame the pictures.' },
  networks: { t: 'Gold in lane four', alt: 'Kaya stands beside a running track with a tablet while results travel along glowing lines to a big stadium screen.', p: 'It is sports day for thirty schools. A runner crosses the line, and two seconds later her name is on the big screen. Her grandmother, watching on a phone in Ipoh, cheers at the same moment as the crowd.', q: 'What path did the result take?', a: 'From the finish-line camera to a server at the stadium, from there to the big screen on the same network, and across the internet to a phone in another country.' },
  home: { t: 'Twelve cousins, one chalet', alt: 'Kaya kneels by a wireless router in a seaside chalet while many cousins hold up phones with no signal.', p: 'Three families have booked a chalet by the beach for the holidays. Twelve cousins arrive with fourteen devices. There is a socket on the wall, a box with a cable, another box with two aerials, and no instructions.', q: 'Which box goes where, and how will each video find the right phone?', a: 'The modem connects to the wall, and the router connects to the modem. The router gives each device its own IP address, so that data can be sent to the right one.' },
  cloud: { t: 'poster_final_v2_REAL_final', alt: 'Kaya sorts five almost identical posters pinned to a board while files float up to a cloud drawn as a building full of servers.', p: 'The charity walk is on Saturday. Five people have been editing the poster, and there are now five files, each called "final". The one that went to the print shop has the wrong date.', q: 'How could the team have worked so that this could not happen?', a: 'With one shared file in the cloud, there is only one latest version, and everyone can see it. Most cloud tools also keep a history, so that an earlier version can be brought back.' },
  change: { t: 'The robot in the lift lobby', alt: 'Kaya watches a friendly delivery robot wait at a ramp in a housing estate while a man in a wheelchair and a delivery worker look on.', p: 'A small robot rolls through an estate in Punggol with parcels inside. Children wave at it. A man in a wheelchair is glad of the help. A delivery worker watches it pass and says nothing.', q: 'Who should be asked before the trial becomes permanent?', a: 'Everyone it affects: residents, people who cannot use stairs, parents, delivery workers and the people who must repair it. Those who are quiet may have the most to lose.' },
  safe: { t: 'The last two tickets', alt: 'Kaya gently stops a friend from pressing pay on a phone, with a fishing hook hidden behind two glittering concert tickets on the screen.', p: 'The concert sold out in nine minutes. That evening, your friend finds two tickets online at half price. The seller is kind, but in a hurry: pay in five minutes, and please do not use the website\'s payment system.', q: 'What would you say to your friend, who is very excited?', a: 'Be kind first. Then slow things down: a real seller can wait five minutes. Point out the hurry, the low price and the request to pay outside the website.' },
  tidy: { t: 'Which bicycle is not safe?', alt: 'Kaya checks a notebook beside a row of rental bicycles at a village shop on a green island, one with a worn brake.', p: 'A bicycle shop on Pulau Ubin has forty bikes and one long notebook. Somewhere in its pages is the bike that has gone the longest without a check. A family with two small children is waiting to rent.', q: 'How would you find that bike quickly, today and every day?', a: 'Put the records in a table. Sort by the distance since the last check, or let conditional formatting colour the ones that are overdue.' },
  formulas: { t: 'Thirty-two riders and a boat', alt: 'Kaya and classmates with bicycle helmets plan a trip at a jetty beside a small wooden boat, with a checklist and coins.', p: 'Your class is going cycling on an island. Each boat takes 12 people, and there are 32 of you. The teacher divides, gets 2.67 and looks at you.', q: 'How many boats do you need, and what would change your answer?', a: 'Three. You must round up, because nobody can be left behind. If four more people came, three boats would still be enough. A fifth would need a fourth boat.' },
  charts: { t: 'Fewer walkers in December', alt: 'Kaya looks over a misty reservoir from a wooden walkway, holding a clipboard with coloured columns, as monkeys sit on the railing.', p: 'A walking group meets every week at MacRitchie Reservoir. The leader feels that fewer people come at the end of the year, but nobody is sure. The records fill eleven pages.', q: 'What picture would settle the argument?', a: 'A line chart of the number of walkers each month. If the line falls every year at the same time, the feeling was right. Then you can ask why.' },
  vector: { t: 'One crest, two sizes', alt: 'Kaya sketches a crest with circles and stars while a dragon boat crew carries paddles behind her on a sunny bay.', p: 'The dragon boat crew loves its new crest. It looks perfect on a cap. Then it is printed on a banner four metres wide, and the edges look like a staircase.', q: 'Why did the same picture go wrong?', a: 'It was stored as pixels. Enlarging it only made the pixels bigger. If it had been drawn as a vector graphic, it would have been redrawn sharply at the new size.' },
  raster: { t: 'The only photograph', alt: 'Kaya holds a small framed old photograph beside a huge blurred print of the same face on a wall, with a scanner on the table.', p: 'There is only one photograph of your great-grandfather, and it is the size of a playing card. For his hundredth birthday, the family wants to hang it above the sofa, half a metre wide.', q: 'How large can it be before his face disappears into squares?', a: 'It depends on how many pixels the scan holds, and on how far away people will stand. A new scan at a higher resolution would capture more detail from the original.' },
  video: { t: 'One minute of batik', alt: 'Kaya films an artist waxing a colourful batik cloth, with storyboard sketches pinned on a line.', p: 'An artist has made batik for forty years. You have one minute to make a stranger care about it. On the first day, your team films two hours of clips and cannot agree on what the story is.', q: 'What should the team have done before picking up the camera?', a: 'Decide on the one thing that a viewer should remember, then sketch a storyboard. The clips can then be filmed to fit the plan.' },
  blocks: { t: 'The guide who never gets tired', alt: 'Kaya snaps together large colourful code blocks beside a cheerful trail guide at a heritage trail signpost.', p: 'Forty groups visit the heritage trail every Saturday. The guide greets each one, counts the visitors and works out the fee. By the fortieth group, there are mistakes, and the voice is gone.', q: 'Which parts of the job could a program do, and which should stay with the guide?', a: 'Counting and working out the fee follow exact rules, so they suit a program. The stories, and noticing the shy child at the back, belong to the guide.' },
  lists: { t: 'The show must go on', alt: 'Kaya rearranges large cards of performers backstage as a lion dancer, a poet and a drummer wait.', p: 'Ten minutes before the arts evening, the ukulele player falls ill. A poet offers to help, and the lion dancers want to go first. The running order is on paper, and it has already been crossed out four times.', q: 'What would you want a program to be able to do with the running order?', a: 'Add, insert, replace and delete acts, and read them out in the right order. These are the main operations on a list.' },
  games: { t: 'Keep it off the ground', alt: 'Kaya kicks a feathered chapteh in a neighbourhood court while a game stage with the same scene glows on a laptop.', p: 'Your grandfather can keep a chapteh in the air for fifty kicks. You can manage four. He has never played a computer game, and you would like to make one that he will understand at once.', q: 'What are the rules, if you had to explain them to a computer?', a: 'The chapteh falls. If it touches a foot, it goes up and the score grows. If it touches the ground, the game ends. Three rules are enough.' },
  micro: { t: 'The ride home', alt: 'Kaya fixes a small glowing circuit board to a bicycle by the sea at dusk, with ships on the horizon.', p: 'Every evening, your uncle cycles home along East Coast Park. He often forgets to switch on his light until a driver sounds the horn. He does not want another thing to remember.', q: 'What would the light need to know in order to switch itself on?', a: 'How dark it is. A light sensor gives a number, and a program compares it with a limit. Then the light comes on without anyone remembering.' },
};
const PICS = ['tidy', 'safe', 'cloud', 'change', 'home', 'networks', 'io', 'parts', 'formulas', 'micro', 'lists', 'games', 'video', 'blocks', 'raster', 'vector', 'charts'];
